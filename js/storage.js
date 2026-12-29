/* =========================================================
   Học Cùng Mây — Lưu tiến trình học tập (localStorage)
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  const STORAGE_KEY = 'hoc_cung_may_v1';

  function defaultState() {
    return {
      stars: 0,
      gamesPlayed: 0,
      bestExamScore: null,
      perfectExams: 0,
      unlockedStickers: [],
      modesCompleted: {},
      wordStats: {},
      settings: {
        slowSpeech: true,
        muted: false
      }
    };
  }

  let state = load();

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        settings: Object.assign(defaultState().settings, (parsed && parsed.settings) || {})
      });
    } catch (_e) {
      return defaultState();
    }
  }

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {}
  }

  function getState() {
    return state;
  }

  function getSettings() {
    return state.settings;
  }

  function updateSettings(patch) {
    state.settings = Object.assign({}, state.settings, patch);
    save();
    return state.settings;
  }

  function recordWord(wordId, isCorrect) {
    if (!wordId || !HCM.DATA.VOCAB[wordId]) return;
    if (!state.wordStats[wordId]) {
      state.wordStats[wordId] = { right: 0, wrong: 0 };
    }
    if (isCorrect) state.wordStats[wordId].right += 1;
    else state.wordStats[wordId].wrong += 1;
    save();
  }

  function checkStickers() {
    const newly = [];
    const unlock = (id) => {
      if (!state.unlockedStickers.includes(id)) {
        state.unlockedStickers.push(id);
        newly.push(id);
      }
    };

    const mc = state.modesCompleted || {};
    if (state.gamesPlayed >= 1) unlock('first_play');
    if (state.stars >= 10) unlock('stars_10');
    if (state.stars >= 30) unlock('stars_30');
    if (state.stars >= 60) unlock('stars_60');
    if (state.stars >= 100) unlock('stars_100');
    if (mc['listen-tick'] && mc['listen-circle'] && mc['listen-tf']) unlock('listen_pro');
    if (mc['read-circle']) unlock('circle_star');
    if (mc['read-match']) unlock('match_master');
    if (mc['missing-letter']) unlock('spelling_star');
    if (mc['word-bank']) unlock('word_bank_wiz');

    const coreModes = [
      'listen-tick', 'listen-circle', 'listen-tf',
      'read-circle', 'read-match', 'missing-letter', 'read-tf', 'word-bank'
    ];
    if (coreModes.every(m => !!mc[m])) unlock('all_modes');
    if (state.bestExamScore !== null && state.bestExamScore >= 9) unlock('exam_champ');

    return newly;
  }

  function addStars(amount) {
    state.stars = Math.max(0, (state.stars || 0) + amount);
    const newly = checkStickers();
    save();
    return { stars: state.stars, newlyUnlocked: newly };
  }

  function completeMode(modeId, starsEarned, examScore10) {
    state.gamesPlayed += 1;
    state.stars += Math.max(0, starsEarned || 0);
    if (modeId) {
      state.modesCompleted[modeId] = (state.modesCompleted[modeId] || 0) + 1;
    }
    if (typeof examScore10 === 'number') {
      if (state.bestExamScore === null || examScore10 > state.bestExamScore) {
        state.bestExamScore = examScore10;
      }
      if (examScore10 >= 10) {
        state.perfectExams += 1;
      }
    }
    const newly = checkStickers();
    save();
    return { stars: state.stars, newlyUnlocked: newly };
  }

  function getMasteredWordCount() {
    return Object.keys(HCM.DATA.VOCAB).filter(id => {
      const s = state.wordStats[id];
      return s && s.right >= 1;
    }).length;
  }

  function getWeakWords() {
    return Object.entries(state.wordStats)
      .filter(([id, s]) => HCM.DATA.VOCAB[id] && s.wrong > 0 && s.wrong >= s.right)
      .sort((a, b) => (b[1].wrong - b[1].right) - (a[1].wrong - a[1].right))
      .map(([id, s]) => ({ vocab: HCM.DATA.VOCAB[id], right: s.right, wrong: s.wrong }));
  }

  function resetAll() {
    const keptSettings = Object.assign({}, state.settings);
    state = defaultState();
    state.settings = keptSettings;
    save();
    return state;
  }

  HCM.STORAGE = {
    getState,
    getSettings,
    updateSettings,
    recordWord,
    addStars,
    completeMode,
    getMasteredWordCount,
    getWeakWords,
    resetAll
  };
})();
