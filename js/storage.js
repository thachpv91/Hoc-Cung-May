/* =========================================================
   Học Cùng Mây — Lưu tiến trình học tập (localStorage)
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  const STORAGE_KEY = 'hoc_cung_may_v1';
  const DEFAULT_CHILD_NAME = 'Mây';
  const MAX_NAME_LENGTH = 20;
  const MAX_GROUP_NAME_LENGTH = 24;
  const MAX_GROUPS = 20;
  const LAYOUTS = ['tab', 'classic'];
  const STUDY_MODES = ['full', 'kid'];

  function sanitizeName(raw) {
    if (typeof raw !== 'string') return '';
    return raw
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_NAME_LENGTH);
  }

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
        muted: false,
        childName: DEFAULT_CHILD_NAME,
        uiLayout: 'tab',
        studyUiMode: 'full',
        lastUnit: 1,
        activeSemester: null
      },
      customReviewGroups: []
    };
  }

  let state = load();
  applyNameFromUrl();
  applyLayoutFromUrl();

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return normalize(Object.assign(defaultState(), parsed, {
        settings: Object.assign(defaultState().settings, (parsed && parsed.settings) || {})
      }));
    } catch (_e) {
      return defaultState();
    }
  }

  function sanitizeGroupName(raw) {
    if (typeof raw !== 'string') return '';
    return raw
      .replace(/[\u0000-\u001f\u007f]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, MAX_GROUP_NAME_LENGTH);
  }

  function cleanUnits(units) {
    if (HCM.DATA && HCM.DATA.normalizeUnits) return HCM.DATA.normalizeUnits(units);
    return [...new Set((Array.isArray(units) ? units : []).map(Number))]
      .filter(n => Number.isInteger(n) && n > 0)
      .sort((a, b) => a - b);
  }

  function normalize(next) {
    const s = next.settings;
    if (!LAYOUTS.includes(s.uiLayout)) s.uiLayout = 'tab';
    if (!STUDY_MODES.includes(s.studyUiMode)) s.studyUiMode = 'full';
    if (!Number.isInteger(s.lastUnit) || s.lastUnit < 1) s.lastUnit = 1;
    next.customReviewGroups = (Array.isArray(next.customReviewGroups) ? next.customReviewGroups : [])
      .map(g => g && {
        id: String(g.id || ''),
        name: sanitizeGroupName(g.name),
        units: cleanUnits(g.units),
        createdAt: Number(g.createdAt) || 0
      })
      .filter(g => g && g.id && g.name && g.units.length)
      .slice(0, MAX_GROUPS);
    return next;
  }

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {}
  }

  function applyNameFromUrl() {
    try {
      if (!window.location || !window.location.search) return;
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get('ten') || params.get('name');
      const clean = sanitizeName(fromUrl);
      if (clean) {
        state.settings.childName = clean;
        save();
      }
    } catch (_e) {}
  }

  function applyLayoutFromUrl() {
    try {
      if (!window.location || !window.location.search) return;
      const ui = new URLSearchParams(window.location.search).get('ui');
      if (LAYOUTS.includes(ui)) {
        state.settings.uiLayout = ui;
        save();
      }
    } catch (_e) {}
  }

  // Bỏ tham số URL đã được thay bằng lựa chọn trong app, để tải lại không ghi đè
  function dropUrlParams(names) {
    try {
      if (window.history && typeof window.history.replaceState === 'function' && window.location.search) {
        const url = new URL(window.location.href);
        if (names.some(n => url.searchParams.has(n))) {
          names.forEach(n => url.searchParams.delete(n));
          window.history.replaceState({}, '', url.pathname + url.search + url.hash);
        }
      }
    } catch (_e) {}
  }

  function getChildName() {
    return sanitizeName(state.settings && state.settings.childName) || DEFAULT_CHILD_NAME;
  }

  function setChildName(rawName) {
    const next = sanitizeName(rawName) || DEFAULT_CHILD_NAME;
    state.settings.childName = next;
    save();
    dropUrlParams(['ten', 'name']);
    return next;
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
    if (patch && patch.uiLayout) dropUrlParams(['ui']);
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

  function getCustomGroups() {
    return state.customReviewGroups.map(g => Object.assign({}, g, { units: g.units.slice() }));
  }

  // Trả về null nếu không có Unit hợp lệ hoặc đã đủ số nhóm tối đa
  function addCustomGroup(name, units) {
    const list = cleanUnits(units);
    if (!list.length || state.customReviewGroups.length >= MAX_GROUPS) return null;
    const now = Date.now();
    const group = {
      id: 'cg_' + now,
      name: sanitizeGroupName(name) || sanitizeGroupName(`Bộ ${list.map(n => `U${n}`).join(' ')}`),
      units: list,
      createdAt: now
    };
    state.customReviewGroups.push(group);
    save();
    return Object.assign({}, group, { units: list.slice() });
  }

  function removeCustomGroup(id) {
    state.customReviewGroups = state.customReviewGroups.filter(g => g.id !== id);
    save();
  }

  function getUnitProgress(unitNum) {
    const ids = Object.keys(HCM.DATA.VOCAB).filter(id => HCM.DATA.VOCAB[id].unit === unitNum);
    const mastered = ids.filter(id => state.wordStats[id] && state.wordStats[id].right >= 1).length;
    let stars = 0;
    if (mastered >= 1) stars = 1;
    if (mastered >= 1 && mastered >= Math.ceil(ids.length / 2)) stars = 2;
    if (ids.length && mastered === ids.length) stars = 3;
    return { unitNum, totalWords: ids.length, masteredWords: mastered, stars };
  }

  function resetAll(options) {
    const keptSettings = Object.assign({}, state.settings);
    const keptGroups = (options && options.clearCustomGroups) ? [] : state.customReviewGroups;
    state = defaultState();
    state.settings = keptSettings;
    state.customReviewGroups = keptGroups;
    save();
    return state;
  }

  HCM.STORAGE = {
    DEFAULT_CHILD_NAME,
    getChildName,
    setChildName,
    getState,
    getSettings,
    updateSettings,
    recordWord,
    addStars,
    completeMode,
    getMasteredWordCount,
    getWeakWords,
    getCustomGroups,
    addCustomGroup,
    removeCustomGroup,
    getUnitProgress,
    resetAll
  };
})();
