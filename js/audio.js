/* =========================================================
   Học Cùng Mây — Web Speech API (Phát âm) & Web Audio SFX
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  let audioCtx = null;
  let cachedVoice = null;

  function pickEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const preferredNames = ['Samantha', 'Karen', 'Daniel', 'Google UK English Female', 'Google US English', 'Moira', 'Tessa', 'Aria', 'Libby'];
    for (const name of preferredNames) {
      const found = voices.find(v => v.name.includes(name) && v.lang.startsWith('en'));
      if (found) return found;
    }
    return voices.find(v => v.lang === 'en-GB')
      || voices.find(v => v.lang === 'en-US')
      || voices.find(v => v.lang.startsWith('en'))
      || null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () {
      cachedVoice = pickEnglishVoice();
    };
  }

  function ensureAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function isMuted() {
    return !!(HCM.STORAGE && HCM.STORAGE.getSettings().muted);
  }

  function getSpeechRate() {
    if (HCM.STORAGE && HCM.STORAGE.getSettings().slowSpeech === false) {
      return 0.96;
    }
    return 0.78;
  }

  function speak(text, opts) {
    const options = opts || {};
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      if (options.onEnd) options.onEnd();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text));
      if (!cachedVoice) cachedVoice = pickEnglishVoice();
      if (cachedVoice) utter.voice = cachedVoice;
      utter.lang = (cachedVoice && cachedVoice.lang) || 'en-GB';
      utter.rate = options.rate || getSpeechRate();
      utter.pitch = options.pitch || 1.06;
      utter.onstart = () => { if (options.onStart) options.onStart(); };
      utter.onend = () => { if (options.onEnd) options.onEnd(); };
      utter.onerror = () => { if (options.onEnd) options.onEnd(); };
      window.speechSynthesis.speak(utter);
    } catch (_e) {
      if (options.onEnd) options.onEnd();
    }
  }

  function stopSpeech() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (_e) {}
  }

  function speakPhonics(letter, word, opts) {
    speak(word, opts);
  }

  function playTone(freq, duration, type, startDelay, volume) {
    if (isMuted()) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime + (startDelay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_e) {}
  }

  function playPop() {
    playTone(520, 0.08, 'sine', 0, 0.1);
  }

  function playCorrect() {
    playTone(523.25, 0.14, 'triangle', 0, 0.16);    // C5
    playTone(659.25, 0.14, 'triangle', 0.09, 0.16); // E5
    playTone(783.99, 0.24, 'triangle', 0.18, 0.18); // G5
  }

  function playMatch() {
    playTone(587.33, 0.12, 'sine', 0, 0.14);    // D5
    playTone(880.0, 0.22, 'triangle', 0.08, 0.16); // A5
  }

  function playWrong() {
    playTone(300, 0.16, 'sine', 0, 0.14);
    playTone(235, 0.22, 'sine', 0.12, 0.13);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delays = [0, 0.1, 0.2, 0.3, 0.45, 0.56];
    const durs = [0.12, 0.12, 0.12, 0.2, 0.12, 0.38];
    notes.forEach((n, i) => playTone(n, durs[i], 'triangle', delays[i], 0.16));
  }

  HCM.AUDIO = {
    speak,
    stopSpeech,
    speakPhonics,
    playPop,
    playCorrect,
    playMatch,
    playWrong,
    playFanfare
  };
})();
