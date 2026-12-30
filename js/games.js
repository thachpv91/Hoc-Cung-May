/* =========================================================
   Học Cùng Mây — Toàn bộ 8 Mini-game, Flashcards & Đề Thi Thử
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  const PAIR_COLORS = [
    { stroke: '#ec4899', bg: '#fce7f3' },
    { stroke: '#3b82f6', bg: '#dbeafe' },
    { stroke: '#10b981', bg: '#d1fae5' },
    { stroke: '#f59e0b', bg: '#fef3c7' }
  ];

  function getChildName() {
    return (HCM.STORAGE && HCM.STORAGE.getChildName) ? HCM.STORAGE.getChildName() : 'Mây';
  }

  function formatChildMsg(tpl) {
    return tpl.replace(/\{name\}/g, getChildName());
  }

  const PRAISE = [
    'Giỏi quá {name} ơi! 🎉',
    'Chuẩn không cần chỉnh luôn! ⭐',
    'Tuyệt vời ông mặt trời! 🌈',
    'Bé {name} siêu đỉnh quá! 👏',
    'Đúng rồi, {name} giỏi lắm! 💖'
  ];

  const ENCOURAGE = [
    'Gần đúng rồi, {name} cố lên nhé! 💪',
    'Không sao đâu, thử chú ý kỹ hơn nha! 🌸',
    'Suýt đúng rồi đó, xem đáp án nhé! ☁️'
  ];

  const MODE_META = {
    'listen-tick':    { title: 'Listen & Tick', subtitle: 'Nghe và chọn đúng tranh A hoặc B', icon: '👂' },
    'listen-circle':  { title: 'Listen & Circle', subtitle: 'Nghe và khoanh chữ cái âm trọng tâm', icon: '🔤' },
    'listen-tf':      { title: 'Listen & Tick / Cross', subtitle: 'Nghe và đối chiếu tranh: Đúng ✓ hay Sai ✗', icon: '🎧' },
    'read-circle':    { title: 'Look, Read & Circle', subtitle: 'Nhìn tranh và khoanh đáp án đúng a / b', icon: '⭕' },
    'read-match':     { title: 'Read & Match', subtitle: 'Đọc câu và nối với hình minh họa tương ứng', icon: '🧵' },
    'missing-letter': { title: 'Fill Missing Letter', subtitle: 'Nhìn tranh và điền chữ cái còn thiếu', icon: '🧩' },
    'read-tf':        { title: 'Read & Tick / Cross', subtitle: 'Đọc từ đối chiếu tranh: Đúng ✓ hay Sai ✗', icon: '✅' },
    'word-bank':      { title: 'Look, Read & Complete', subtitle: 'Chọn từ trong khung để hoàn thành câu', icon: '📝' },
    'mock-exam':      { title: 'Thi Thử', subtitle: 'Đề 16 câu đủ kỹ năng • Chấm thang điểm 10', icon: '🏆' }
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Highlight first occurrence of target phonics letter in a word
  function highlightPhonics(word, letter) {
    if (!letter) return escapeHtml(word);
    const idx = word.toLowerCase().indexOf(letter.toLowerCase());
    if (idx === -1) return escapeHtml(word);
    return (
      escapeHtml(word.slice(0, idx)) +
      `<span class="phonics-hl">${escapeHtml(word[idx])}</span>` +
      escapeHtml(word.slice(idx + 1))
    );
  }

  function getDistractorWord(wordObj) {
    const vocab = HCM.DATA.VOCAB;
    const candidates = (wordObj.confusables || [])
      .map(id => vocab[id])
      .filter(Boolean);
    if (candidates.length > 0) return pick(candidates);
    const others = Object.values(vocab).filter(w => w.id !== wordObj.id);
    return pick(others);
  }

  function sampleWords(filterId, count, customWordIds) {
    const vocab = HCM.DATA.VOCAB;
    let pool = [];
    if (customWordIds && customWordIds.length > 0) {
      pool = customWordIds.map(id => vocab[id]).filter(Boolean);
    } else {
      pool = HCM.DATA.getWordsByFilter(filterId);
    }
    if (!pool.length) pool = Object.values(vocab);
    const out = [];
    while (out.length < count) {
      const batch = shuffle(pool);
      for (const item of batch) {
        if (out.length < count) out.push(item);
      }
    }
    return out.slice(0, count);
  }

  // Active runtime cleanup (keydown / resize listeners)
  let activeCleanup = null;
  function clearActiveCleanup() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  // -------------------- QUESTION BUILDERS --------------------
  function buildListenTickQ(w) {
    const d = getDistractorWord(w);
    // Câu đếm số lượng không đi với tranh chỉ có một đồ vật
    const useSentence = !w.sentenceImg && Math.random() < 0.35;
    const options = shuffle([w, d]);
    return {
      type: 'listen-tick',
      partLabel: 'Listening • Listen & Tick',
      word: w,
      speechText: useSentence ? w.sentence : w.word,
      displayHint: useSentence ? 'Nghe câu và chọn đúng tranh!' : 'Nghe từ và chọn đúng tranh!',
      options,
      answerId: w.id,
      expectedLabel: useSentence ? w.sentence : w.word
    };
  }

  function buildListenCircleQ(w) {
    const target = w.letter.toLowerCase();
    const pool = HCM.DATA.PHONICS_POOL.filter(l => l !== target);
    const distractors = shuffle(pool).slice(0, 2);
    return {
      type: 'listen-circle',
      partLabel: 'Listening • Listen & Circle',
      word: w,
      speechText: w.word,
      options: shuffle([target].concat(distractors)),
      answerLetter: target,
      expectedLabel: `${w.word} (âm "${target}")`
    };
  }

  function buildTFQuestion(type, w) {
    const isTrue = Math.random() < 0.5;
    const spokenWord = isTrue ? w : getDistractorWord(w);
    return {
      type,
      partLabel: type === 'listen-tf' ? 'Listening • Tick or Cross' : 'Reading • Tick or Cross',
      word: w,
      shownWordObj: spokenWord,
      speechText: spokenWord.word,
      isTrue,
      expectedLabel: isTrue ? `✓ Đúng (${w.word})` : `✗ Sai — tranh là "${w.word}", không phải "${spokenWord.word}"`
    };
  }

  function buildReadCircleQ(w) {
    const d = getDistractorWord(w);
    const options = shuffle([
      { id: w.id, text: w.phrase },
      { id: d.id, text: d.phrase }
    ]);
    return {
      type: 'read-circle',
      partLabel: 'Reading • Look, Read & Circle',
      word: w,
      options,
      answerId: w.id,
      expectedLabel: w.phrase
    };
  }

  function buildMissingLetterQ(w, preferClassic) {
    const templates = w.missing && w.missing.length ? w.missing : [{ pattern: w.word, blanks: [0] }];
    const tpl = preferClassic ? templates[0] : pick(templates);
    const pattern = tpl.pattern;
    const blanks = tpl.blanks.slice().sort((a, b) => a - b);
    const needed = blanks.map(idx => pattern[idx].toLowerCase());
    const alphaPool = 'abcdefghijklmnopqrstuvwxyz'.split('').filter(ch => !needed.includes(ch));
    const preferredDistractors = shuffle(['a', 'e', 'i', 'o', 'u', 'b', 'c', 'd', 'g', 'h', 'p', 't', 'k', 'n', 'r'].filter(ch => !needed.includes(ch)));
    const distractors = [];
    while (distractors.length < 4) {
      const next = preferredDistractors.shift() || pick(alphaPool);
      if (!distractors.includes(next)) distractors.push(next);
    }
    const tiles = shuffle(needed.concat(distractors)).map((ch, i) => ({ id: `${ch}_${i}`, ch, used: false }));
    return {
      type: 'missing-letter',
      partLabel: 'Writing • Fill Missing Letter',
      word: w,
      pattern,
      blanks,
      needed,
      tiles,
      expectedLabel: w.word
    };
  }

  function buildExamSentenceChoiceQ(w) {
    // Strip word from textbook sentence if possible
    const cleanWord = w.sentenceWord || w.word;
    const re = new RegExp(`\\b${cleanWord}\\b`, 'i');
    let before = 'This is ';
    let after = '.';
    let imgId = w.sentenceImg || w.id;
    let answer = cleanWord;

    if (w.id === 'bill') {
      const hi = Math.random() < 0.5;
      imgId = hi ? 'bill_hi' : 'bill_bye';
      before = '';
      after = hi ? ", I'm Bill." : ', Bill.';
      answer = hi ? 'Hi' : 'Bye';
    } else if (re.test(w.sentence)) {
      const idx = w.sentence.search(re);
      before = w.sentence.slice(0, idx);
      after = w.sentence.slice(idx + cleanWord.length);
    }

    const d = getDistractorWord(w);
    const alt = w.id === 'bill' ? (answer === 'Hi' ? 'Bye' : 'Hi') : (w.sentenceWord && d.sentenceWord) || d.word;
    const options = shuffle([answer, alt]);
    return {
      type: 'exam-word-choice',
      partLabel: 'Writing • Look, Read & Complete',
      word: w,
      imgId,
      before,
      after,
      options,
      answer,
      expectedLabel: `${before}${answer}${after}`
    };
  }

  function buildMockExamQuestions(filterId) {
    // 16 questions matching the full Semester 1 paper blueprint
    const words = sampleWords(filterId, 16);
    // Mỗi lần thi xáo thứ tự câu trong từng phần, vẫn giữ phần Nghe trước, Đọc & Viết sau
    const listening = [
      buildListenTickQ(words[0]),
      buildListenTickQ(words[1]),
      buildListenTickQ(words[2]),
      buildListenCircleQ(words[3]),
      buildListenCircleQ(words[4]),
      buildTFQuestion('listen-tf', words[5]),
      buildTFQuestion('listen-tf', words[6])
    ];
    const readingWriting = [
      buildReadCircleQ(words[7]),
      buildReadCircleQ(words[8]),
      buildReadCircleQ(words[9]),
      buildTFQuestion('read-tf', words[10]),
      buildTFQuestion('read-tf', words[11]),
      buildMissingLetterQ(words[12], true),
      buildMissingLetterQ(words[13], true),
      buildExamSentenceChoiceQ(words[14]),
      buildExamSentenceChoiceQ(words[15])
    ];
    return shuffle(listening).concat(shuffle(readingWriting));
  }

  // -------------------- QUESTION RENDERERS --------------------
  function renderSpeakBtn(text, label, small) {
    return `<button type="button" class="speak-btn${small ? ' small' : ''}" data-speak="${escapeHtml(text)}">
      <span aria-hidden="true">🔊</span>
      <span>${escapeHtml(label || 'Nghe')}</span>
    </button>`;
  }

  function bindSpeakButtons(container) {
    container.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => {
        const txt = btn.getAttribute('data-speak');
        btn.classList.add('speaking');
        HCM.AUDIO.speak(txt, {
          onEnd: () => btn.classList.remove('speaking')
        });
      });
    });
  }

  function renderSingleQuestion(session, q) {
    const stage = session.ui.stage;
    const isExam = session.mode === 'mock-exam';
    let answered = false;

    clearActiveCleanup();
    session.ui.setFeedback('', '');
    session.ui.hideNext();
    session.ui.setMascot('thinking', isExam ? `Bé ${getChildName()} bình tĩnh làm bài nhé!` : `${getChildName()} chọn đáp án đúng nha!`);

    if (q.type === 'listen-tick') {
      stage.innerHTML = `
        <h3 class="q-instruction">
          <span class="q-part-badge">${escapeHtml(q.partLabel)}</span>
          ${escapeHtml(q.displayHint)}
        </h3>
        <div class="audio-center">
          ${renderSpeakBtn(q.speechText, 'Nghe lại')}
        </div>
        <div class="ab-pic-grid">
          ${q.options.map((opt, idx) => `
            <button type="button" class="ab-pic-card" data-opt-id="${opt.id}">
              <span class="ab-label">${idx === 0 ? 'A' : 'B'}</span>
              <div class="illu-box">${HCM.getIllustration(opt.id)}</div>
              <span class="reveal-word"></span>
            </button>
          `).join('')}
        </div>
      `;
      bindSpeakButtons(stage);
      const speakBtn = stage.querySelector('.speak-btn');
      setTimeout(() => {
        if (speakBtn && document.body.contains(speakBtn)) {
          speakBtn.classList.add('speaking');
          HCM.AUDIO.speak(q.speechText, { onEnd: () => speakBtn.classList.remove('speaking') });
        }
      }, 220);

      stage.querySelectorAll('.ab-pic-card').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const chosenId = btn.getAttribute('data-opt-id');
          const ok = chosenId === q.answerId;
          if (!isExam && !ok) {
            btn.classList.add('wrong');
            HCM.AUDIO.playWrong();
            session.ui.setMascot('oops', formatChildMsg(pick(ENCOURAGE)));
            session.ui.setFeedback('Chưa đúng rồi! Nghe lại và thử tranh còn lại nhé.', 'err');
            if (!q._missedOnce) {
              q._missedOnce = true;
              HCM.STORAGE.recordWord(q.word.id, false);
            }
            setTimeout(() => btn.classList.remove('wrong'), 600);
            return;
          }
          answered = true;
          stage.querySelectorAll('.ab-pic-card').forEach(b => {
            b.disabled = true;
            const id = b.getAttribute('data-opt-id');
            const wObj = HCM.DATA.VOCAB[id];
            if (wObj) b.querySelector('.reveal-word').textContent = wObj.word;
            if (id === q.answerId) {
              b.classList.add('correct');
              b.insertAdjacentHTML('beforeend', '<span class="tick-badge" aria-hidden="true">✓</span>');
            }
          });
          if (!ok) btn.classList.add('wrong');
          session.onAnswer(q, ok, ok ? q.expectedLabel : (HCM.DATA.VOCAB[chosenId] || {}).word || chosenId);
        });
      });
      return;
    }

    if (q.type === 'listen-circle') {
      stage.innerHTML = `
        <h3 class="q-instruction">
          <span class="q-part-badge">${escapeHtml(q.partLabel)}</span>
          Nghe từ và khoanh tròn chữ cái đúng!
        </h3>
        <div class="audio-center">
          ${renderSpeakBtn(q.speechText, 'Nghe từ')}
          ${isExam ? '' : `<button type="button" class="btn-soft-pill" id="btn-show-hint">💡 Xem gợi ý tranh</button>`}
        </div>
        <div class="letter-choice-row">
          ${q.options.map(l => `
            <button type="button" class="letter-circle-btn" data-letter="${l}">${l}</button>
          `).join('')}
        </div>
        <div class="hint-reveal-box hidden" id="lc-reveal">
          <div class="illu-box sm">${HCM.getIllustration(q.word.id)}</div>
          <div class="revealed-word-big hidden" id="lc-word">${highlightPhonics(q.word.word, q.answerLetter)}</div>
        </div>
      `;
      bindSpeakButtons(stage);
      const hintBtn = stage.querySelector('#btn-show-hint');
      const revealBox = stage.querySelector('#lc-reveal');
      const revealWord = stage.querySelector('#lc-word');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          revealBox.classList.remove('hidden');
          hintBtn.disabled = true;
          HCM.AUDIO.playPop();
        });
      }
      const speakBtn = stage.querySelector('.speak-btn');
      setTimeout(() => {
        if (speakBtn && document.body.contains(speakBtn)) {
          speakBtn.classList.add('speaking');
          HCM.AUDIO.speakPhonics(q.answerLetter, q.speechText, { onEnd: () => speakBtn.classList.remove('speaking') });
        }
      }, 220);

      stage.querySelectorAll('.letter-circle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const chosen = btn.getAttribute('data-letter');
          const ok = chosen === q.answerLetter;
          if (!isExam && !ok) {
            btn.classList.add('wrong');
            HCM.AUDIO.playWrong();
            session.ui.setMascot('oops', 'Chưa đúng âm này rồi, nghe lại nha!');
            session.ui.setFeedback(`Không phải chữ "${chosen}" rồi, ${getChildName()} nghe lại nhé!`, 'err');
            if (!q._missedOnce) {
              q._missedOnce = true;
              HCM.STORAGE.recordWord(q.word.id, false);
            }
            setTimeout(() => btn.classList.remove('wrong'), 550);
            return;
          }
          answered = true;
          revealBox.classList.remove('hidden');
          revealWord.classList.remove('hidden');
          stage.querySelectorAll('.letter-circle-btn').forEach(b => {
            b.disabled = true;
            if (b.getAttribute('data-letter') === q.answerLetter) b.classList.add('correct');
          });
          if (!ok) btn.classList.add('wrong');
          session.onAnswer(q, ok, ok ? q.answerLetter : chosen);
        });
      });
      return;
    }

    if (q.type === 'listen-tf' || q.type === 'read-tf') {
      const isListen = q.type === 'listen-tf';
      stage.innerHTML = `
        <h3 class="q-instruction">
          <span class="q-part-badge">${escapeHtml(q.partLabel)}</span>
          ${isListen ? 'Nghe và chọn Đúng (✓) hay Sai (✗)!' : 'Nhìn tranh và từ, chọn Đúng (✓) hay Sai (✗)!'}
        </h3>
        <div class="tf-stage">
          <div class="illu-box lg">${HCM.getIllustration(q.word.id)}</div>
          ${isListen
            ? `${renderSpeakBtn(q.speechText, 'Nghe lại')}
               <div class="tf-word-card hidden" id="tf-spoken-reveal"></div>`
            : `<div class="tf-word-card">${escapeHtml(q.shownWordObj.word)}</div>`
          }
          <div class="tf-buttons">
            <button type="button" class="tf-btn tick" data-tf="true">✓ Đúng</button>
            <button type="button" class="tf-btn cross" data-tf="false">✗ Sai</button>
          </div>
        </div>
      `;
      if (isListen) {
        bindSpeakButtons(stage);
        const speakBtn = stage.querySelector('.speak-btn');
        setTimeout(() => {
          if (speakBtn && document.body.contains(speakBtn)) {
            speakBtn.classList.add('speaking');
            HCM.AUDIO.speak(q.speechText, { onEnd: () => speakBtn.classList.remove('speaking') });
          }
        }, 220);
      }

      stage.querySelectorAll('.tf-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const userSaysTrue = btn.getAttribute('data-tf') === 'true';
          const ok = userSaysTrue === q.isTrue;
          stage.querySelectorAll('.tf-btn').forEach(b => b.disabled = true);
          btn.classList.add(ok ? 'selected-correct' : 'selected-wrong');
          const revealEl = stage.querySelector('#tf-spoken-reveal');
          if (revealEl) {
            revealEl.textContent = `Audio: "${q.shownWordObj.word}"  •  Tranh: "${q.word.word}"`;
            revealEl.classList.remove('hidden');
          }
          session.onAnswer(q, ok, userSaysTrue ? '✓ Đúng' : '✗ Sai');
        });
      });
      return;
    }

    if (q.type === 'read-circle') {
      stage.innerHTML = `
        <h3 class="q-instruction">
          <span class="q-part-badge">${escapeHtml(q.partLabel)}</span>
          Nhìn tranh và khoanh tròn đáp án đúng!
        </h3>
        <div class="read-circle-layout">
          <div class="illu-box lg">${HCM.getIllustration(q.word.id)}</div>
          <div class="rc-options-row">
            ${q.options.map((opt, idx) => `
              <button type="button" class="rc-option-btn" data-opt-id="${opt.id}">
                <span class="rc-letter">${idx === 0 ? 'a.' : 'b.'}</span>
                <span>${escapeHtml(opt.text)}</span>
              </button>
            `).join('')}
          </div>
          <div id="rc-after-audio" class="hidden">
            ${renderSpeakBtn(q.word.word, `Nghe: ${q.word.word}`, true)}
          </div>
        </div>
      `;
      bindSpeakButtons(stage);

      stage.querySelectorAll('.rc-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const chosenId = btn.getAttribute('data-opt-id');
          const ok = chosenId === q.answerId;
          btn.classList.add('circled');
          if (!isExam && !ok) {
            btn.classList.add('wrong');
            HCM.AUDIO.playWrong();
            session.ui.setMascot('oops', `Ôi nhầm chút xíu, ${getChildName()} nhìn kỹ tranh rồi chọn lại nhé!`);
            session.ui.setFeedback('Chưa đúng rồi, thử đáp án kia nha!', 'err');
            if (!q._missedOnce) {
              q._missedOnce = true;
              HCM.STORAGE.recordWord(q.word.id, false);
            }
            setTimeout(() => btn.classList.remove('wrong', 'circled'), 650);
            return;
          }
          answered = true;
          stage.querySelectorAll('.rc-option-btn').forEach(b => {
            b.disabled = true;
            if (b.getAttribute('data-opt-id') === q.answerId) {
              b.classList.add('correct', 'circled');
            }
          });
          if (!ok) btn.classList.add('wrong');
          stage.querySelector('#rc-after-audio').classList.remove('hidden');
          HCM.AUDIO.speak(q.word.word);
          session.onAnswer(q, ok, ok ? q.expectedLabel : (HCM.DATA.VOCAB[chosenId] || {}).phrase || chosenId);
        });
      });
      return;
    }

    if (q.type === 'missing-letter') {
      const filled = q.blanks.map(() => null); // stores tile object or null
      let activeSlotIdx = 0;

      const renderMissingContent = () => {
        const charsHtml = q.pattern.split('').map((ch, i) => {
          const bPos = q.blanks.indexOf(i);
          if (bPos === -1) {
            return `<span class="letter-static">${escapeHtml(ch)}</span>`;
          }
          const val = filled[bPos];
          const isActive = !answered && bPos === activeSlotIdx;
          return `<button type="button" class="letter-slot${isActive ? ' active' : ''}${val ? ' filled' : ''}" data-slot="${bPos}" aria-label="Ô chữ cái còn thiếu ${bPos + 1}">${val ? escapeHtml(val.ch) : '_'}</button>`;
        }).join('');

        stage.innerHTML = `
          <h3 class="q-instruction">
            <span class="q-part-badge">${escapeHtml(q.partLabel)}</span>
            Chạm thẻ chữ cái để hoàn thành từ nhé!
          </h3>
          <div class="missing-stage">
            <div class="illu-box lg">${HCM.getIllustration(q.word.id)}</div>
            <div class="missing-word-row">${charsHtml}</div>
            <div class="letter-bank">
              ${q.tiles.map((t, ti) => `
                <button type="button" class="letter-tile${t.used ? ' used' : ''}" data-tile-idx="${ti}" ${t.used || answered ? 'disabled' : ''}>${escapeHtml(t.ch)}</button>
              `).join('')}
            </div>
            <div class="hidden" id="ml-speak-wrap">
              ${renderSpeakBtn(q.word.word, `Nghe: ${q.word.word}`, true)}
            </div>
          </div>
        `;
        bindSpeakButtons(stage);

        stage.querySelectorAll('.letter-slot').forEach(slotBtn => {
          slotBtn.addEventListener('click', () => {
            if (answered) return;
            const sIdx = parseInt(slotBtn.getAttribute('data-slot'), 10);
            if (filled[sIdx]) {
              filled[sIdx].used = false;
              filled[sIdx] = null;
              HCM.AUDIO.playPop();
            }
            activeSlotIdx = sIdx;
            renderMissingContent();
          });
        });

        stage.querySelectorAll('.letter-tile').forEach(tileBtn => {
          tileBtn.addEventListener('click', () => {
            if (answered) return;
            const ti = parseInt(tileBtn.getAttribute('data-tile-idx'), 10);
            placeTile(q.tiles[ti]);
          });
        });
      };

      const checkCompleted = () => {
        if (filled.some(f => !f)) return;
        const attempt = filled.map(f => f.ch.toLowerCase());
        const ok = attempt.every((ch, i) => ch === q.needed[i]);
        if (!isExam && !ok) {
          HCM.AUDIO.playWrong();
          session.ui.setMascot('oops', `Ôi chữ cái chưa đúng thứ tự rồi, ${getChildName()} thử lại nhé!`);
          session.ui.setFeedback(`Gợi ý: từ này là "${q.word.word}" — thử bấm vào ô sai để đổi chữ nha!`, 'err');
          if (!q._missedOnce) {
            q._missedOnce = true;
            HCM.STORAGE.recordWord(q.word.id, false);
          }
          stage.querySelectorAll('.letter-slot').forEach((sb, i) => {
            if (attempt[i] !== q.needed[i]) sb.classList.add('wrong');
            else sb.classList.add('correct');
          });
          setTimeout(() => {
            if (answered) return;
            filled.forEach((t, i) => {
              if (t && attempt[i] !== q.needed[i]) {
                t.used = false;
                filled[i] = null;
              }
            });
            activeSlotIdx = Math.max(0, filled.findIndex(x => x === null));
            renderMissingContent();
          }, 800);
          return;
        }
        answered = true;
        stage.querySelectorAll('.letter-slot').forEach(sb => {
          sb.classList.add(ok ? 'correct' : 'wrong');
          sb.disabled = true;
        });
        stage.querySelectorAll('.letter-tile').forEach(tb => tb.disabled = true);
        const sw = stage.querySelector('#ml-speak-wrap');
        if (sw) sw.classList.remove('hidden');
        HCM.AUDIO.speak(q.word.word);
        const userBuilt = q.pattern.split('').map((ch, i) => {
          const bp = q.blanks.indexOf(i);
          return bp === -1 ? ch : filled[bp].ch;
        }).join('');
        session.onAnswer(q, ok, userBuilt);
      };

      const placeTile = (tileObj) => {
        if (!tileObj || tileObj.used || answered) return;
        HCM.AUDIO.playPop();
        if (filled[activeSlotIdx]) filled[activeSlotIdx].used = false;
        tileObj.used = true;
        filled[activeSlotIdx] = tileObj;
        const nextEmpty = filled.findIndex(x => x === null);
        if (nextEmpty !== -1) activeSlotIdx = nextEmpty;
        renderMissingContent();
        if (nextEmpty === -1) checkCompleted();
      };

      const onKey = (e) => {
        if (answered || !e.key || e.key.length !== 1) return;
        const k = e.key.toLowerCase();
        const avail = q.tiles.find(t => !t.used && t.ch.toLowerCase() === k);
        if (avail) placeTile(avail);
      };
      document.addEventListener('keydown', onKey);
      activeCleanup = () => document.removeEventListener('keydown', onKey);

      renderMissingContent();
      return;
    }

    if (q.type === 'exam-word-choice') {
      stage.innerHTML = `
        <h3 class="q-instruction">
          <span class="q-part-badge">${escapeHtml(q.partLabel)}</span>
          Chọn từ thích hợp điền vào chỗ trống!
        </h3>
        <div class="read-circle-layout">
          <div class="illu-box lg">${HCM.getIllustration(q.imgId)}</div>
          <div class="tf-word-card">${escapeHtml(q.before)}<span class="sentence-blank active">___</span>${escapeHtml(q.after)}</div>
          <div class="rc-options-row">
            ${q.options.map((opt, idx) => `
              <button type="button" class="rc-option-btn" data-ans="${escapeHtml(opt)}">
                <span class="rc-letter">${idx === 0 ? 'a.' : 'b.'}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;

      stage.querySelectorAll('.rc-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = btn.getAttribute('data-ans');
          const ok = chosen === q.answer;
          const blank = stage.querySelector('.sentence-blank');
          if (blank) {
            blank.textContent = q.answer;
            blank.classList.remove('active');
            blank.classList.add('filled');
          }
          stage.querySelectorAll('.rc-option-btn').forEach(b => {
            b.disabled = true;
            if (b.getAttribute('data-ans') === q.answer) b.classList.add('correct', 'circled');
          });
          if (!ok) btn.classList.add('wrong');
          HCM.AUDIO.speak(`${q.before}${q.answer}${q.after}`);
          session.onAnswer(q, ok, `${q.before}${chosen}${q.after}`);
        });
      });
    }
  }

  // -------------------- READ & MATCH (2 rounds x 4 pairs) --------------------
  function startReadMatch(ui, filterId) {
    clearActiveCleanup();
    const pool = shuffle(HCM.DATA.getMatchItemsByFilter(filterId));
    // Prefer classic worksheet items on Round 1 when viewing all
    let round1Items;
    const matchUnits = HCM.DATA.parseFilterUnits(filterId);
    if (!matchUnits || matchUnits.join(',') === '1,2,3,4,5,6,7,8') {
      const classicIds = ['m_chicken', 'm_chips', 'm_goat', 'm_bell'];
      round1Items = classicIds.map(id => HCM.DATA.MATCH_ITEMS.find(x => x.id === id)).filter(Boolean);
    } else {
      round1Items = pool.slice(0, 4);
    }
    const usedIds = new Set(round1Items.map(x => x.id));
    const round2Pool = shuffle(pool.filter(x => !usedIds.has(x.id)));
    const allFallback = shuffle(HCM.DATA.MATCH_ITEMS.filter(x => !usedIds.has(x.id)));
    const round2Items = round2Pool.concat(allFallback).slice(0, 4);
    const rounds = [round1Items, round2Items];

    let roundIdx = 0;
    let totalMistakes = 0;
    let totalMatched = 0;

    ui.setHeader('read-match', MODE_META['read-match']);
    ui.onStart('read-match');

    function renderRound() {
      clearActiveCleanup();
      const items = rounds[roundIdx];
      const leftItems = shuffle(items);
      const rightItems = shuffle(items);
      let selLeft = null;
      let selRight = null;
      let matches = []; // { id, colorIdx }
      let locked = false;

      ui.setCounter(`Vòng ${roundIdx + 1} / 2`);
      ui.setProgress((roundIdx / 2) * 100);
      ui.setFeedback('', '');
      ui.hideNext();
      ui.setMascot('idle', 'Chạm 1 câu bên trái rồi chạm 1 tranh bên phải để nối nhé!');

      ui.stage.innerHTML = `
        <h3 class="q-instruction">
          <span class="q-part-badge">Reading • Read & Match</span>
          Nối câu mẫu với đúng hình minh họa!
        </h3>
        <div class="match-wrapper" id="match-wrapper">
          <svg class="match-lines-svg" id="match-lines-svg" aria-hidden="true"></svg>
          <div class="match-col" id="match-left">
            ${leftItems.map(it => `
              <button type="button" class="match-sentence-btn" data-left-id="${it.id}" data-sentence="${escapeHtml(it.sentence)}">
                <span>${escapeHtml(it.sentence)}</span>
                <span class="match-dot" aria-hidden="true"></span>
              </button>
            `).join('')}
          </div>
          <div class="match-gap" aria-hidden="true"></div>
          <div class="match-col" id="match-right">
            ${rightItems.map(it => `
              <button type="button" class="match-pic-btn" data-right-id="${it.id}" aria-label="Hình minh họa">
                <span class="match-dot" aria-hidden="true"></span>
                ${HCM.getIllustration(it.imgId)}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      const wrapper = ui.stage.querySelector('#match-wrapper');
      const svg = ui.stage.querySelector('#match-lines-svg');

      function drawLines() {
        if (!wrapper || !svg) return;
        const wr = wrapper.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${wr.width} ${wr.height}`);
        svg.innerHTML = matches.map(m => {
          const lEl = wrapper.querySelector(`[data-left-id="${m.id}"] .match-dot`);
          const rEl = wrapper.querySelector(`[data-right-id="${m.id}"] .match-dot`);
          if (!lEl || !rEl) return '';
          const lr = lEl.getBoundingClientRect();
          const rr = rEl.getBoundingClientRect();
          const x1 = lr.left + lr.width / 2 - wr.left;
          const y1 = lr.top + lr.height / 2 - wr.top;
          const x2 = rr.left + rr.width / 2 - wr.left;
          const y2 = rr.top + rr.height / 2 - wr.top;
          const cx = (x1 + x2) / 2;
          const color = PAIR_COLORS[m.colorIdx % PAIR_COLORS.length].stroke;
          return `<path d="M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;
        }).join('');
      }

      const onResize = () => drawLines();
      window.addEventListener('resize', onResize);
      activeCleanup = () => window.removeEventListener('resize', onResize);

      function clearSelectionVisuals() {
        wrapper.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
      }

      function tryPair() {
        if (!selLeft || !selRight || locked) return;
        const lBtn = wrapper.querySelector(`[data-left-id="${selLeft}"]`);
        const rBtn = wrapper.querySelector(`[data-right-id="${selRight}"]`);
        if (selLeft === selRight) {
          const pairColorIdx = matches.length;
          const col = PAIR_COLORS[pairColorIdx % PAIR_COLORS.length];
          matches.push({ id: selLeft, colorIdx: pairColorIdx });
          totalMatched += 1;
          lBtn.classList.remove('selected');
          rBtn.classList.remove('selected');
          lBtn.classList.add('matched');
          rBtn.classList.add('matched');
          lBtn.style.setProperty('--pair-color', col.stroke);
          lBtn.style.setProperty('--pair-bg', col.bg);
          rBtn.style.setProperty('--pair-color', col.stroke);
          rBtn.style.setProperty('--pair-bg', col.bg);
          lBtn.disabled = true;
          rBtn.disabled = true;
          const matchedItem = items.find(x => x.id === selLeft);
          if (matchedItem) {
            HCM.AUDIO.speak(matchedItem.sentence);
            const wordId = matchedItem.wordId || matchedItem.imgId;
          if (HCM.DATA.VOCAB[wordId]) HCM.STORAGE.recordWord(wordId, true);
          }
          HCM.AUDIO.playMatch();
          drawLines();
          ui.setMascot('happy', formatChildMsg(pick(PRAISE)));
          ui.setFeedback('Nối chính xác rồi! ✨', 'ok');
          ui.setProgress(((roundIdx * 4 + matches.length) / 8) * 100);
          selLeft = null;
          selRight = null;

          if (matches.length === items.length) {
            if (roundIdx === 0) {
              ui.showNext('Vòng 2 ➜', () => {
                roundIdx += 1;
                renderRound();
              });
            } else {
              ui.showNext('Xem kết quả 🎉', () => {
                const stars = Math.max(4, 8 - Math.min(4, totalMistakes));
                const res = HCM.STORAGE.completeMode('read-match', stars);
                ui.onComplete({
                  modeId: 'read-match',
                  starsEarned: stars,
                  accuracyPct: Math.round((totalMatched / (totalMatched + totalMistakes)) * 100)
                });
                ui.showSummary({
                  title: `Tuyệt vời! Bé ${getChildName()} nối hết rồi!`,
                  scoreText: `${totalMatched} / 8 cặp`,
                  starsEarned: stars,
                  newlyUnlocked: res.newlyUnlocked,
                  replay: () => startReadMatch(ui, filterId)
                });
              });
            }
          }
        } else {
          locked = true;
          totalMistakes += 1;
          HCM.AUDIO.playWrong();
          lBtn.classList.add('wrong-flash');
          rBtn.classList.add('wrong-flash');
          ui.setMascot('oops', `Cặp này chưa khớp rồi, ${getChildName()} thử lại nha!`);
          ui.setFeedback('Chưa khớp rồi, hãy đọc lại câu và nhìn kỹ hình nhé!', 'err');
          setTimeout(() => {
            lBtn.classList.remove('wrong-flash', 'selected');
            rBtn.classList.remove('wrong-flash', 'selected');
            selLeft = null;
            selRight = null;
            locked = false;
          }, 520);
        }
      }

      wrapper.querySelectorAll('.match-sentence-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled || locked) return;
          HCM.AUDIO.playPop();
          const sent = btn.getAttribute('data-sentence');
          HCM.AUDIO.speak(sent);
          wrapper.querySelectorAll('.match-sentence-btn.selected').forEach(x => x.classList.remove('selected'));
          selLeft = btn.getAttribute('data-left-id');
          btn.classList.add('selected');
          tryPair();
        });
      });

      wrapper.querySelectorAll('.match-pic-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled || locked) return;
          HCM.AUDIO.playPop();
          wrapper.querySelectorAll('.match-pic-btn.selected').forEach(x => x.classList.remove('selected'));
          selRight = btn.getAttribute('data-right-id');
          btn.classList.add('selected');
          tryPair();
        });
      });

      // Slight delay to ensure layout settled before drawing
      setTimeout(drawLines, 60);
    }

    renderRound();
  }

  // -------------------- WORD BANK (Photo 4 Bottom Style) --------------------
  function startWordBank(ui, filterId) {
    clearActiveCleanup();
    let sets = HCM.DATA.WORD_BANK_SETS.slice();
    // Khi đang lọc theo Unit, thêm một bộ riêng (tối đa 6 câu) lên đầu
    const filterUnits = HCM.DATA.parseFilterUnits(filterId);
    // Chỉ hiện phiếu của học kỳ đang lọc
    const semesterOf = (num) => (HCM.DATA.UNITS.find(u => u.num === num) || {}).semester;
    if (filterUnits) {
      const semesters = new Set(filterUnits.map(semesterOf));
      sets = sets.filter(s => semesters.has(s.semester || 'hk1'));
    }
    const isWholeSemester = !!filterUnits && HCM.DATA.getAvailableSemesters().some(s =>
      HCM.DATA.getUnitsBySemester(s.id).map(u => u.num).join(',') === filterUnits.join(','));
    if (filterUnits && !isWholeSemester && filterUnits.length < HCM.DATA.UNITS.length) {
      const allUnitWords = HCM.DATA.getWordsByFilter(filterId);
      const unitWords = allUnitWords.length > 6 ? shuffle(allUnitWords).slice(0, 6) : allUnitWords;
      const customItems = unitWords.map(w => {
        if (w.id === 'bill') {
          return { imgId: 'bill_hi', before: '', after: ", I'm Bill.", answer: 'Hi', unit: 1 };
        }
        const re = new RegExp(`\\b${w.word}\\b`, 'i');
        let before = 'This is ';
        let after = '.';
        if (w.sentenceWord) {
          const at = w.sentence.indexOf(w.sentenceWord);
          return {
            imgId: w.sentenceImg, wordId: w.id, before: w.sentence.slice(0, at),
            after: w.sentence.slice(at + w.sentenceWord.length), answer: w.sentenceWord, unit: w.unit
          };
        }
        if (re.test(w.sentence)) {
          const idx = w.sentence.search(re);
          before = w.sentence.slice(0, idx);
          after = w.sentence.slice(idx + w.word.length);
        }
        return { imgId: w.id, before, after, answer: w.word, unit: w.unit };
      });
      sets = [{
        id: `custom_${filterUnits.join('_')}`,
        name: `Luyện riêng ${filterUnits.length > 2 ? `${filterUnits.length} Unit` : filterUnits.map(n => `Unit ${n}`).join(' + ')}`,
        words: shuffle(customItems.map(x => x.answer)),
        items: customItems
      }].concat(sets);
    }

    let currentSetIdx = 0;
    let filled = [];
    let selectedChipIdx = null;
    let activeBlankIdx = 0;
    let checked = false;

    ui.setHeader('word-bank', MODE_META['word-bank']);

    function loadSet(idx) {
      currentSetIdx = idx;
      const set = sets[idx];
      filled = set.items.map(() => null); // { chipIdx, word }
      selectedChipIdx = null;
      activeBlankIdx = 0;
      checked = false;
      ui.setCounter(`${set.items.length} câu`);
      ui.setProgress(0);
      ui.setFeedback('', '');
      ui.hideNext();
      ui.setMascot('idle', 'Chạm 1 từ trong khung xanh rồi chạm ô trống để điền nhé!');
      ui.onStart('word-bank');
      render();
    }

    function isChipUsed(chipIdx) {
      return filled.some(f => f && f.chipIdx === chipIdx);
    }

    function render() {
      const set = sets[currentSetIdx];
      const usedCount = filled.filter(Boolean).length;
      ui.setProgress((usedCount / set.items.length) * 100);

      ui.stage.innerHTML = `
        <div class="wb-set-tabs" role="tablist" aria-label="Chọn bộ phiếu Word Bank">
          ${sets.map((s, idx) => `
            <button type="button" class="wb-set-tab${idx === currentSetIdx ? ' active' : ''}" data-set-idx="${idx}">${escapeHtml(s.name)}</button>
          `).join('')}
        </div>
        <h3 class="q-instruction">
          <span class="q-part-badge">Writing • Word Bank</span>
          Chọn từ trong khung điền vào câu theo tranh!
        </h3>
        <div class="word-bank-tray">
          <span class="wb-tray-label">Khung từ:</span>
          ${set.words.map((w, ci) => {
            const used = isChipUsed(ci);
            const sel = selectedChipIdx === ci && !used;
            return `<button type="button" class="wb-chip${used ? ' used' : ''}${sel ? ' selected-chip' : ''}" data-chip-idx="${ci}" ${used || checked ? 'disabled' : ''}>${escapeHtml(w)}</button>`;
          }).join('')}
        </div>
        <div class="wb-grid">
          ${set.items.map((it, ii) => {
            const f = filled[ii];
            const isCorrect = checked && f && f.word === it.answer;
            const isWrong = checked && (!f || f.word !== it.answer);
            const isActive = !checked && activeBlankIdx === ii;
            return `
              <div class="wb-card${isCorrect ? ' correct' : ''}${isWrong ? ' wrong' : ''}">
                <div class="illu-box sm">${HCM.getIllustration(it.imgId)}</div>
                <div class="wb-sentence">
                  <span>${ii + 1}.</span>
                  ${escapeHtml(it.before)}<button type="button" class="sentence-blank${isActive ? ' active' : ''}${f ? ' filled' : ''}" data-blank-idx="${ii}" ${checked ? 'disabled' : ''}>${f ? escapeHtml(f.word) : '_____'}</button>${escapeHtml(it.after)}
                </div>
                ${isWrong ? `<div class="wb-correct-hint">Đáp án đúng: <strong>${escapeHtml(it.answer)}</strong></div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
        <div class="wb-actions-row">
          ${checked
            ? `<button type="button" class="btn-soft-pill" id="btn-wb-retry">🔄 Làm lại bộ này</button>`
            : `<button type="button" class="btn-check-green" id="btn-wb-check">✅ Kiểm tra bài làm</button>`
          }
        </div>
      `;

      ui.stage.querySelectorAll('.wb-set-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          HCM.AUDIO.playPop();
          loadSet(parseInt(tab.getAttribute('data-set-idx'), 10));
        });
      });

      ui.stage.querySelectorAll('.wb-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          if (checked) return;
          const ci = parseInt(chip.getAttribute('data-chip-idx'), 10);
          if (isChipUsed(ci)) return;
          HCM.AUDIO.playPop();
          const word = set.words[ci];
          HCM.AUDIO.speak(word);
          // Place directly into active empty blank, or select chip
          if (activeBlankIdx !== null && !filled[activeBlankIdx]) {
            filled[activeBlankIdx] = { chipIdx: ci, word };
            const nextEmpty = filled.findIndex(x => x === null);
            activeBlankIdx = nextEmpty === -1 ? null : nextEmpty;
            selectedChipIdx = null;
          } else {
            selectedChipIdx = selectedChipIdx === ci ? null : ci;
          }
          render();
        });
      });

      ui.stage.querySelectorAll('.sentence-blank').forEach(blank => {
        blank.addEventListener('click', () => {
          if (checked) return;
          const ii = parseInt(blank.getAttribute('data-blank-idx'), 10);
          HCM.AUDIO.playPop();
          if (selectedChipIdx !== null) {
            filled[ii] = { chipIdx: selectedChipIdx, word: set.words[selectedChipIdx] };
            selectedChipIdx = null;
            const nextEmpty = filled.findIndex(x => x === null);
            activeBlankIdx = nextEmpty === -1 ? null : nextEmpty;
          } else if (filled[ii]) {
            // Return word to tray
            filled[ii] = null;
            activeBlankIdx = ii;
          } else {
            activeBlankIdx = ii;
          }
          render();
        });
      });

      const checkBtn = ui.stage.querySelector('#btn-wb-check');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          if (filled.some(f => !f)) {
            ui.setMascot('thinking', `${getChildName()} điền nốt các ô trống còn lại rồi bấm Kiểm tra nha!`);
            ui.setFeedback(`Còn ô trống chưa điền kìa ${getChildName()} ơi!`, 'err');
            HCM.AUDIO.playWrong();
            return;
          }
          checked = true;
          let rightCount = 0;
          set.items.forEach((it, idx) => {
            const ok = filled[idx] && filled[idx].word === it.answer;
            if (ok) rightCount += 1;
            const wordId = it.wordId || it.imgId;
            if (HCM.DATA.VOCAB[wordId]) HCM.STORAGE.recordWord(wordId, ok);
          });
          const stars = Math.max(2, rightCount);
          const res = HCM.STORAGE.completeMode('word-bank', stars);
          ui.onComplete({
            modeId: 'word-bank',
            starsEarned: stars,
            accuracyPct: Math.round((rightCount / set.items.length) * 100)
          });
          if (rightCount === set.items.length) {
            HCM.AUDIO.playFanfare();
            ui.confetti();
            ui.setMascot('cheering', `Xuất sắc! ${getChildName()} điền đúng hết cả bộ phiếu rồi! 🏆`);
            ui.setFeedback(`Đúng ${rightCount}/${set.items.length} câu! (+${stars} ⭐)`, 'ok');
          } else {
            HCM.AUDIO.playCorrect();
            ui.setMascot('happy', 'Cố gắng lắm rồi! Xem lại mấy câu tô đỏ nhé!');
            ui.setFeedback(`Đúng ${rightCount}/${set.items.length} câu! (+${stars} ⭐)`, 'ok');
          }
          ui.refreshHeader();
          if (res.newlyUnlocked.length) ui.toastStickers(res.newlyUnlocked);
          render();
        });
      }

      const retryBtn = ui.stage.querySelector('#btn-wb-retry');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => loadSet(currentSetIdx));
      }
    }

    loadSet(0);
  }

  // -------------------- SEQUENTIAL QUIZ & MOCK EXAM RUNNER --------------------
  function startSequentialGame(ui, modeId, filterId, customWordIds) {
    clearActiveCleanup();
    let questions = [];
    if (modeId === 'mock-exam') {
      questions = buildMockExamQuestions(filterId);
    } else {
      const words = sampleWords(filterId, 8, customWordIds);
      if (modeId === 'listen-tick') questions = words.map(buildListenTickQ);
      else if (modeId === 'listen-circle') questions = words.map(buildListenCircleQ);
      else if (modeId === 'listen-tf') questions = words.map(w => buildTFQuestion('listen-tf', w));
      else if (modeId === 'read-circle') questions = words.map(buildReadCircleQ);
      else if (modeId === 'missing-letter') questions = words.map(w => buildMissingLetterQ(w, false));
      else if (modeId === 'read-tf') questions = words.map(w => buildTFQuestion('read-tf', w));
    }

    const isExam = modeId === 'mock-exam';
    let idx = 0;
    let correctCount = 0;
    const wrongList = [];

    ui.setHeader(modeId, MODE_META[modeId] || MODE_META['listen-tick']);
    ui.onStart(modeId);

    const session = {
      mode: modeId,
      ui,
      onAnswer(q, ok, userAnswerText) {
        const recordId = q.word && q.word.id;
        if (ok) {
          correctCount += 1;
          HCM.AUDIO.playCorrect();
          ui.setMascot('happy', formatChildMsg(pick(PRAISE)));
          ui.setFeedback(`Đúng rồi! ⭐ ${q.expectedLabel}`, 'ok');
          if (!q._missedOnce && recordId) HCM.STORAGE.recordWord(recordId, true);
        } else {
          HCM.AUDIO.playWrong();
          ui.setMascot('oops', `Không sao đâu, sang câu tiếp ${getChildName()} sẽ làm tốt hơn!`);
          ui.setFeedback(`Đáp án đúng: ${q.expectedLabel}`, 'err');
          wrongList.push({
            wordId: recordId,
            part: q.partLabel,
            userAnswer: userAnswerText,
            expected: q.expectedLabel
          });
          if (recordId) HCM.STORAGE.recordWord(recordId, false);
        }

        const isLast = idx >= questions.length - 1;
        ui.setProgress(((idx + 1) / questions.length) * 100);
        ui.showNext(isLast ? (isExam ? 'Nộp bài & Xem điểm 🏆' : 'Xem kết quả 🎉') : 'Câu tiếp theo ➜', () => {
          if (isLast) {
            clearActiveCleanup();
            const total = questions.length;
            const stars = isExam ? Math.max(3, correctCount) : Math.max(2, correctCount);
            const examScore10 = isExam ? Number(((correctCount / total) * 10).toFixed(1)) : undefined;
            const res = HCM.STORAGE.completeMode(isExam ? 'mock-exam' : modeId, stars, examScore10);
            ui.onComplete({
              modeId,
              starsEarned: stars,
              accuracyPct: Math.round((correctCount / total) * 100),
              examScore10
            });
            ui.showSummary({
              isExam,
              examScore10,
              title: isExam
                ? (examScore10 >= 9 ? `Xuất Sắc! Bé ${getChildName()} Đạt Điểm Cao!` : 'Hoàn Thành Bài Thi Thử!')
                : `Bé ${getChildName()} Hoàn Thành Rồi!`,
              scoreText: isExam ? `${examScore10.toFixed(1)} / 10 điểm` : `${correctCount} / ${total} câu đúng`,
              subText: isExam ? `(Trả lời đúng ${correctCount} / ${total} câu)` : '',
              starsEarned: stars,
              wrongList,
              newlyUnlocked: res.newlyUnlocked,
              replay: () => startSequentialGame(ui, modeId, filterId, customWordIds),
              practiceWrong: wrongList.length > 0
                ? () => startSequentialGame(ui, 'read-circle', 'all', [...new Set(wrongList.map(w => w.wordId).filter(Boolean))])
                : null
            });
          } else {
            idx += 1;
            showCurrent();
          }
        });
      }
    };

    function showCurrent() {
      ui.setCounter(`${idx + 1} / ${questions.length}`);
      ui.setProgress((idx / questions.length) * 100);
      renderSingleQuestion(session, questions[idx]);
    }

    showCurrent();
  }

  // -------------------- FLASHCARDS --------------------
  let bigIndex = 0;
  let bigKey = '';

  function unitOfWord(w) {
    return HCM.DATA.UNITS.find(x => x.num === w.unit) || HCM.DATA.UNITS[0];
  }

  function fcStyle(u) {
    return `--unit-color:${u.color};--unit-soft:${u.soft};--unit-dark:${u.dark}`;
  }

  function fcSentenceBtn(w) {
    return `<button type="button" class="fc-sentence-btn" data-fc-speak="${escapeHtml(w.sentence)}">
      ${w.sentenceImg ? `<span class="fc-count-art">${HCM.getIllustration(w.sentenceImg)}</span>` : ''}
      🔊 "${escapeHtml(w.sentence)}"
    </button>`;
  }

  function bindFlashcardSpeak(container) {
    container.querySelectorAll('[data-fc-speak]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = el.closest('.fc-card');
        const txt = el.getAttribute('data-fc-speak');
        document.querySelectorAll('.fc-card.playing').forEach(c => c.classList.remove('playing'));
        if (card) card.classList.add('playing');
        HCM.AUDIO.speak(txt, {
          onEnd: () => { if (card) card.classList.remove('playing'); }
        });
      });
    });
  }

  function renderBigCard(container, words, showVi) {
    bigIndex = (bigIndex + words.length) % words.length;
    const w = words[bigIndex];
    const u = unitOfWord(w);
    container.innerHTML = `
      <article class="fc-card fc-big" style="${fcStyle(u)}">
        <span class="fc-unit-tag">U${w.unit} • ${u.letter}</span>
        <div class="illu-box" data-fc-speak="${escapeHtml(w.word)}">${HCM.getIllustration(w.id)}</div>
        <div class="fc-big-info">
          <div class="fc-word">${highlightPhonics(w.word, w.letter)}</div>
          <div class="fc-ipa">Âm ${escapeHtml(u.phonetic)} • ${escapeHtml(w.ipa)}</div>
          <div class="fc-vi">${showVi ? escapeHtml(w.vi) : '• • •'}</div>
          <button type="button" class="speak-btn" data-fc-speak="${escapeHtml(w.word)}">🔊 Nghe từ</button>
          ${fcSentenceBtn(w)}
          <div class="fc-big-nav">
            <button type="button" class="btn-soft-pill btn-sm" data-fc-step="-1" aria-label="Thẻ trước">◀</button>
            <div class="fc-dots">
              ${words.map((x, i) => `<button type="button" class="fc-dot${i === bigIndex ? ' active' : ''}" data-fc-go="${i}" aria-label="Thẻ ${i + 1}: ${escapeHtml(x.word)}"></button>`).join('')}
            </div>
            <button type="button" class="btn-soft-pill btn-sm" data-fc-step="1" aria-label="Thẻ sau">▶</button>
          </div>
          <div class="fc-ipa">${bigIndex + 1} / ${words.length}</div>
        </div>
      </article>
    `;
    bindFlashcardSpeak(container);
    const go = (i) => {
      bigIndex = i;
      HCM.AUDIO.playPop();
      renderBigCard(container, words, showVi);
    };
    container.querySelectorAll('[data-fc-step]').forEach(b => {
      b.addEventListener('click', () => go(bigIndex + Number(b.getAttribute('data-fc-step'))));
    });
    container.querySelectorAll('[data-fc-go]').forEach(b => {
      b.addEventListener('click', () => go(Number(b.getAttribute('data-fc-go'))));
    });
  }

  function renderFlashcards(container, bannerEl, filterId, showVi, viewMode) {
    const words = HCM.DATA.getWordsByFilter(filterId);
    const units = HCM.DATA.parseFilterUnits(filterId);
    const unitObj = units && units.length === 1 ? HCM.DATA.UNITS.find(u => u.num === units[0]) : null;

    if (unitObj) {
      bannerEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:14px;">
          <span class="fc-letter-badge" style="background:${unitObj.color}">${unitObj.letter}${unitObj.lower}</span>
          <div>
            <h3>Unit ${unitObj.num}: ${escapeHtml(unitObj.title)}</h3>
            <p>${escapeHtml(unitObj.vi)} • Âm <strong>${escapeHtml(unitObj.phonetic)}</strong> • Mẫu câu: <strong>${escapeHtml(unitObj.pattern)}</strong></p>
          </div>
        </div>
      `;
    } else {
      bannerEl.innerHTML = `
        <div>
          <h3>${escapeHtml(HCM.DATA.getFilterLabel(filterId))}</h3>
          <p>Chạm vào thẻ để nghe phát âm tiếng Anh • Chạm vào câu mẫu ở dưới để nghe cả câu!</p>
        </div>
      `;
    }

    const big = viewMode === 'big';
    container.classList.toggle('is-big', big);
    const key = JSON.stringify(filterId);
    if (key !== bigKey) {
      bigKey = key;
      bigIndex = 0;
    }
    if (big) {
      renderBigCard(container, words, showVi);
      return;
    }

    container.innerHTML = words.map(w => {
      const u = unitOfWord(w);
      return `
        <article class="fc-card" style="${fcStyle(u)}">
          <span class="fc-unit-tag">U${w.unit} • ${u.letter}</span>
          <button type="button" class="fc-sound-btn" data-fc-speak="${escapeHtml(w.word)}" aria-label="Nghe từ ${escapeHtml(w.word)}">🔊</button>
          <div class="illu-box sm" data-fc-speak="${escapeHtml(w.word)}" style="cursor:pointer;margin-top:16px;">${HCM.getIllustration(w.id)}</div>
          <div class="fc-word">${highlightPhonics(w.word, w.letter)}</div>
          <div class="fc-ipa">${escapeHtml(w.ipa)}</div>
          <div class="fc-vi">${showVi ? escapeHtml(w.vi) : '• • •'}</div>
          ${fcSentenceBtn(w)}
        </article>
      `;
    }).join('');
    bindFlashcardSpeak(container);
  }

  HCM.GAMES = {
    MODE_META,
    startGame(ui, modeId, filterId) {
      if (modeId === 'read-match') return startReadMatch(ui, filterId);
      if (modeId === 'word-bank') return startWordBank(ui, filterId);
      return startSequentialGame(ui, modeId, filterId);
    },
    renderFlashcards,
    cleanup: clearActiveCleanup
  };
})();
