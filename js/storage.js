/* =========================================================
   Học Cùng Mây — Hồ sơ của bé (localStorage), dùng chung cho mọi môn.
   Trang chọn môn và Toán nạp file này mà không cần js/data.js;
   chỉ các hàm về từ vựng mới cần HCM.DATA.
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
  const SUBJECTS = ['english', 'math', 'vietnamese'];
  const SEMESTER_IDS = ['hk1', 'hk2', 'all'];
  const PRACTICE_KEY = 'hcm_bo_sung_v1';   // js/on-tap.js
  const CHALLENGE_KEY = 'hcm_thuthach_v1'; // js/thu-thach.js
  const MATH_LESSONS = 41;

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
        activeSemester: null,
        lastSubject: null,
        advancedMath: null, // null: ba mẹ chưa chọn, xem normalize()
        mathLesson: 0,      // bài Toán ở lớp đang học đến, 0 là chưa chọn
        linkName: '',       // tên và nâng cao đã nhận từ link, để không ghi đè lần sau
        linkAdvanced: false
      },
      math: { challenges: 0, areas: [], practice: [], exams: {} },
      vietnamese: { practice: [], exams: {} },
      customReviewGroups: []
    };
  }

  let state = load();
  applyLinkFromUrl();
  applyLayoutFromUrl();

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return normalize(defaultState());
      const parsed = JSON.parse(raw);
      return normalize(Object.assign(defaultState(), parsed, {
        settings: Object.assign(defaultState().settings, (parsed && parsed.settings) || {})
      }));
    } catch (_e) {
      return normalize(defaultState());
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

  function readJson(key) {
    try {
      const value = JSON.parse(window.localStorage.getItem(key));
      return value && typeof value === 'object' ? value : null;
    } catch (_e) {
      return null;
    }
  }

  function writeJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_e) {}
  }

  function normalize(next) {
    const s = next.settings;
    if (!SUBJECTS.includes(s.lastSubject)) s.lastSubject = null;
    // Máy đã từng chơi Thử thách thì bật sẵn, máy khác thì ẩn
    if (typeof s.advancedMath !== 'boolean') s.advancedMath = !!readJson(CHALLENGE_KEY);
    if (!Number.isInteger(s.mathLesson) || s.mathLesson < 0 || s.mathLesson > MATH_LESSONS) s.mathLesson = 0;
    const m = next.math && typeof next.math === 'object' ? next.math : {};
    next.math = {
      challenges: Number(m.challenges) || 0,
      areas: Array.isArray(m.areas) ? m.areas : [],
      practice: Array.isArray(m.practice) ? m.practice : [],
      exams: m.exams && typeof m.exams === 'object' ? m.exams : {}
    };
    const v = next.vietnamese && typeof next.vietnamese === 'object' ? next.vietnamese : {};
    next.vietnamese = {
      practice: Array.isArray(v.practice) ? v.practice : [],
      exams: v.exams && typeof v.exams === 'object' ? v.exams : {}
    };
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

  // ?ten=Sóc và ?nangcao=1. Mỗi giá trị chỉ nhận một lần: ba mẹ đổi lại ở Góc Ba Mẹ
  // rồi quay về trang còn tham số cũ thì không bị ghi đè.
  function applyLinkFromUrl() {
    try {
      if (!window.location || !window.location.search) return;
      const params = new URLSearchParams(window.location.search);
      const s = state.settings;
      const clean = sanitizeName(params.get('ten') || params.get('name'));
      if (clean && clean !== s.linkName) {
        s.childName = clean;
        s.linkName = clean;
      }
      if (params.get('nangcao') === '1' && !s.linkAdvanced) {
        s.advancedMath = true;
        s.linkAdvanced = true;
      }
      save();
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

  // Tháng 1–5 là học kỳ 2
  function getSemesterByDate() {
    return new Date().getMonth() + 1 <= 5 ? 'hk2' : 'hk1';
  }

  function getSemester() {
    const saved = state.settings.activeSemester;
    return SEMESTER_IDS.includes(saved) ? saved : getSemesterByDate();
  }

  function getChallengeSource() {
    const saved = readJson(CHALLENGE_KEY);
    return saved && ['mfk', 'timo'].includes(saved.source) ? saved.source : 'all';
  }

  function setChallengeSource(source) {
    writeJson(CHALLENGE_KEY, Object.assign({}, readJson(CHALLENGE_KEY), { source }));
  }

  function getChallengeStats() {
    const saved = readJson(CHALLENGE_KEY);
    return (saved && saved.stats) || {};
  }

  function getPracticeScores() {
    const saved = readJson(PRACTICE_KEY);
    return (saved && saved.diem) || {};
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

    const m = state.math;
    if (m.challenges >= 1) unlock('math_challenge');
    if (m.areas.length >= 7) unlock('math_areas');
    if (m.practice.length >= 3) unlock('math_practice_3');
    if (m.practice.length >= 11) unlock('math_practice_all');
    if (Object.keys(m.exams).length >= 1) unlock('math_exam');
    if (Object.values(m.exams).some(score => score >= 9)) unlock('math_exam_9');

    const v = state.vietnamese;
    if (v.practice.length >= 3) unlock('viet_practice_3');
    if (v.practice.length >= 12) unlock('viet_practice_all');
    if (Object.keys(v.exams).length >= 1) unlock('viet_exam');
    if (Object.values(v.exams).some(score => score >= 9)) unlock('viet_exam_9');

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

  // Kết thúc một lượt Toán hoặc Tiếng Việt. subject: 'math' | 'vietnamese'. result: { kind: 'challenge' | 'practice' | 'exam' | 'partial',
  // stars, id, score10, areas }. 'partial' chỉ cộng sao (dừng giữa chừng, luyện lại câu sai).
  function completeRound(subject, result) {
    const m = state[subject];
    const before = state.stars;
    const done = result.kind !== 'partial';
    // Làm trọn lượt thì có ít nhất 2 sao, như Tiếng Anh
    state.stars += Math.max(done ? 2 : 0, result.stars || 0);
    (result.areas || []).forEach(a => { if (!m.areas.includes(a)) m.areas.push(a); });
    if (done) state.gamesPlayed += 1;
    if (result.kind === 'challenge') m.challenges += 1;
    if (result.kind === 'practice' && !m.practice.includes(result.id)) m.practice.push(result.id);
    if (result.kind === 'exam') m.exams[result.id] = Math.max(m.exams[result.id] || 0, result.score10 || 0);
    const newly = checkStickers();
    save();
    return { stars: state.stars, earned: state.stars - before, newlyUnlocked: newly };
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
    // Toán, Tiếng Việt: xóa kết quả, giữ các lựa chọn (nguồn dạng bài, kiểu xem lời giải)
    const challenge = readJson(CHALLENGE_KEY);
    if (challenge) writeJson(CHALLENGE_KEY, Object.assign(challenge, { stats: {} }));
    const practice = readJson(PRACTICE_KEY);
    if (practice) writeJson(PRACTICE_KEY, Object.assign(practice, { diem: {} }));
    return state;
  }

  // Quay lại bằng nút của trình duyệt có thể trả về trang cũ còn giữ hồ sơ cũ trong bộ nhớ;
  // tải lại để không ghi đè kết quả vừa làm ở trang khác.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) window.location.reload();
  });

  HCM.STORAGE = {
    DEFAULT_CHILD_NAME,
    getChildName,
    setChildName,
    getState,
    getSettings,
    updateSettings,
    getSemesterByDate,
    getSemester,
    getChallengeSource,
    setChallengeSource,
    getChallengeStats,
    getPracticeScores,
    completeRound,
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
