/* =========================================================
   Học Cùng Mây — Điều hướng giao diện, Confetti & Góc Bố Mẹ
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  const DEFAULT_TAB = 'overview'; // 'overview' | 'study' | 'exam'
  const SUB_VIEWS = ['flashcards', 'game', 'stickers', 'parent'];

  const LISTEN_CARDS = [
    { mode: 'listen-tick', kid: 'Nghe chọn', title: 'Listen & Tick', tag: 'Nghe', desc: 'Nghe từ hoặc câu rồi chọn đúng tranh A hoặc B.', count: '8 câu', accent: 'accent-sky' },
    { mode: 'listen-circle', kid: 'Tìm chữ cái', title: 'Listen & Circle', tag: 'Phonics', desc: 'Nghe từ và khoanh tròn chữ cái âm trọng tâm.', count: '8 câu', accent: 'accent-violet' },
    { mode: 'listen-tf', kid: 'Nghe Đ/S', title: 'Listen & Tick / Cross', tag: 'Nghe', desc: 'Nghe và đối chiếu tranh: ✓ Đúng hay ✗ Sai.', count: '8 câu', accent: 'accent-teal' }
  ];
  const READ_CARDS = [
    { mode: 'read-circle', kid: 'Khoanh từ', title: 'Look, Read & Circle', tag: 'Dạng 1', desc: 'Nhìn tranh, khoanh đáp án đúng a / b.', count: '8 câu', accent: 'accent-pink' },
    { mode: 'read-match', kid: 'Nối tranh', title: 'Read & Match', tag: 'Dạng 2', desc: 'Đọc câu mẫu và nối đường màu với đúng tranh.', count: '2 vòng • 8 cặp', accent: 'accent-amber' },
    { mode: 'missing-letter', kid: 'Điền chữ', title: 'Fill Missing Letter', tag: 'Dạng 3', desc: 'Chạm thẻ điền chữ cái còn thiếu vào từ.', count: '8 câu', accent: 'accent-coral' },
    { mode: 'read-tf', kid: 'Đọc Đ/S', title: 'Read & Tick / Cross', tag: 'Dạng 4', desc: 'Nhìn tranh và từ: chọn ✓ Đúng hay ✗ Sai.', count: '8 câu', accent: 'accent-green' },
    { mode: 'word-bank', kid: 'Điền câu', title: 'Look, Read & Complete', tag: 'Dạng 5', desc: 'Chọn từ trong khung điền vào câu theo tranh.', count: 'Phiếu điền từ', accent: 'accent-blue' }
  ];

  let classicFilter = 'all'; // bộ lọc của giao diện cổ điển
  let gameFilter = 'all';    // bộ lọc của lượt chơi đang diễn ra
  let gameSource = 'study';
  let fcFilter = 'all';
  let fcShowVi = true;
  let fcMode = 'grid';
  let nextHandler = null;

  let activeTab = DEFAULT_TAB;
  let subView = null;

  let studyUnits = [1];
  let studyMulti = false;
  let builderUnits = [1];
  let stickerIdx = null;
  let stickerOpener = null;
  let confettiFrame = 0;

  // DOM refs
  const els = {};

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function cacheDom() {
    els.views = {};
    ['home', 'overview', 'study', 'exam', 'flashcards', 'game', 'stickers', 'parent'].forEach(k => {
      els.views[k] = document.getElementById(`view-${k}`);
    });
    els.brandCloudIcon = document.getElementById('brand-cloud-icon');
    els.homeMascot = document.getElementById('home-mascot');
    els.headerStars = document.getElementById('header-stars');
    els.headerStarsPill = document.getElementById('header-stars-pill');
    els.btnOpenStickers = document.getElementById('btn-open-stickers');
    els.headerStickerCount = document.getElementById('header-sticker-count');
    els.speedBtn = document.getElementById('btn-toggle-speed');
    els.speedIcon = document.getElementById('speed-icon');
    els.speedLabel = document.getElementById('speed-label');
    els.muteBtn = document.getElementById('btn-toggle-mute');
    els.muteIcon = document.getElementById('mute-icon');

    els.heroChildName = document.getElementById('hero-child-name');
    els.btnOpenNameModal = document.getElementById('btn-open-name-modal');
    els.rwSectionNote = document.getElementById('rw-section-note');
    els.heroUnitRange = document.getElementById('hero-unit-range');
    els.heroWordsMastered = document.getElementById('hero-words-mastered');
    els.heroGamesPlayed = document.getElementById('hero-games-played');
    els.unitFilterBar = document.getElementById('unit-filter-bar');
    els.activeFilterHint = document.getElementById('active-filter-hint');

    els.fcUnitFilter = document.getElementById('fc-unit-filter');
    els.fcUnitBanner = document.getElementById('fc-unit-banner');
    els.fcGrid = document.getElementById('flashcards-grid');
    els.toggleViBtn = document.getElementById('btn-toggle-vi');
    els.fcModeBtn = document.getElementById('btn-fc-mode');

    els.gameTitle = document.getElementById('game-title');
    els.gameSubtitle = document.getElementById('game-subtitle');
    els.gameCounter = document.getElementById('game-counter');
    els.gameProgressBar = document.getElementById('game-progressbar');
    els.gameProgressFill = document.getElementById('game-progress-fill');
    els.gameMascot = document.getElementById('game-mascot');
    els.mascotBubble = document.getElementById('mascot-bubble');
    els.gameStage = document.getElementById('game-stage');
    els.gameFeedback = document.getElementById('game-feedback');
    els.btnNext = document.getElementById('btn-next-question');

    els.stickersViewTitle = document.getElementById('stickers-view-title');
    els.stickersGrid = document.getElementById('stickers-grid');
    els.stickersTotalStars = document.getElementById('stickers-total-stars');
    els.parentCurrentName = document.getElementById('parent-current-name');
    els.btnParentEditName = document.getElementById('btn-parent-edit-name');
    els.shareNameInput = document.getElementById('share-name-input');
    els.btnCopyShareLink = document.getElementById('btn-copy-share-link');
    els.shareLinkPreview = document.getElementById('share-link-preview');
    els.shareLinkFeedback = document.getElementById('share-link-feedback');
    els.parentStatsRow = document.getElementById('parent-stats-row');
    els.parentWeakWords = document.getElementById('parent-weak-words');

    els.resultOverlay = document.getElementById('result-overlay');
    els.resultContent = document.getElementById('result-modal-content');
    els.confirmOverlay = document.getElementById('confirm-overlay');
    els.confirmResetDesc = document.getElementById('confirm-reset-desc');
    els.nameOverlay = document.getElementById('name-overlay');
    els.nameForm = document.getElementById('name-form');
    els.childNameInput = document.getElementById('child-name-input');
    els.btnNameDefault = document.getElementById('btn-name-default');
    els.btnNameCancel = document.getElementById('btn-name-cancel');
    els.toastContainer = document.getElementById('toast-container');
    els.confettiCanvas = document.getElementById('confetti-canvas');

    const byId = (id) => document.getElementById(id);
    els.ovContinue = byId('btn-ov-continue');
    els.ovStars = byId('ov-stars');
    els.ovWords = byId('ov-words');
    els.ovStickers = byId('ov-stickers');
    els.ovRail = byId('ov-unit-rail');
    els.studyScope = byId('study-scope');
    els.studyMultiBtn = byId('btn-study-multi');
    els.studyJump = byId('study-semester-jump');
    els.studyRail = byId('study-unit-rail');
    els.studyFcTitle = byId('study-fc-title');
    els.studyFcDesc = byId('study-fc-desc');
    els.studyListenTitle = byId('study-listen-title');
    els.studyListenGrid = byId('study-listen-grid');
    els.studyReadTitle = byId('study-read-title');
    els.studyReadGrid = byId('study-read-grid');
    els.examMainTitle = byId('exam-main-title');
    els.examDefaultGroups = byId('exam-default-groups');
    els.examCustomGroups = byId('exam-custom-groups');
    els.builderRail = byId('exam-builder-rail');
    els.cgName = byId('cg-name-input');
    els.builderExamBtn = byId('btn-start-builder-exam');
    els.parentUnitProgress = byId('parent-unit-progress');
    els.confirmClearGroups = byId('confirm-clear-groups');
    els.stickerOverlay = byId('sticker-overlay');
    els.stickerBig = byId('sticker-big');
    els.stickerSunburst = byId('sticker-sunburst');
    els.stickerName = byId('sticker-modal-name');
    els.stickerDesc = byId('sticker-modal-desc');
    els.stickerPos = byId('sticker-modal-pos');
  }

  function layout() {
    return HCM.STORAGE.getSettings().uiLayout;
  }

  function mainViewName() {
    return layout() === 'classic' ? 'home' : activeTab;
  }

  function showView(name) {
    HCM.AUDIO.stopSpeech();
    if (name !== 'game') HCM.GAMES.cleanup();
    subView = SUB_VIEWS.includes(name) ? name : null;
    Object.entries(els.views).forEach(([k, v]) => {
      v.classList.toggle('active', k === name);
    });
    document.body.classList.toggle('in-subview', !!subView);
    document.body.classList.toggle('layout-tab', layout() !== 'classic');
    document.body.classList.toggle('layout-classic', layout() === 'classic');
    document.querySelectorAll('.dock-item').forEach(b => {
      const on = b.getAttribute('data-tab') === name;
      b.classList.toggle('active', on);
      if (on) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'home') refreshHomeStats();
    if (name === 'overview') renderOverview();
    if (name === 'study') {
      renderStudy();
      scrollRailTo(els.studyRail, studyUnits[0]);
    }
    if (name === 'exam') renderExam();
    if (name === 'stickers') renderStickersView();
    if (name === 'parent') renderParentView();
    if (name === 'flashcards') {
      renderFcPills();
      renderFlashcardView();
    }
  }

  function goTab(tab) {
    activeTab = tab;
    showView(tab);
    HCM.TRACK.event('tab_view', { tab_name: tab });
  }

  function goBack() {
    showView(mainViewName());
  }

  function openSubView(name) {
    showView(name);
  }

  // -------------------- Thanh Unit cuộn ngang --------------------
  function renderRail(rail, activeNums, options) {
    const opts = options || {};
    const scroll = rail.scrollLeft;
    const scope = examSemesterUnits();
    const units = HCM.DATA.UNITS.filter(u => scope.includes(u.num) || activeNums.includes(u.num));
    const multiSemester = new Set(units.map(u => u.semester)).size > 1;
    rail.innerHTML = units.map(u => {
      const active = activeNums.includes(u.num);
      const progress = opts.stars ? HCM.STORAGE.getUnitProgress(u.num) : null;
      const semester = HCM.DATA.SEMESTERS.find(x => x.id === u.semester);
      return `
        <button type="button" class="unit-tile${active ? ' active' : ''}${progress && progress.stars ? ' started' : ''}" data-unit="${u.num}" ${opts.stars ? '' : `aria-pressed="${active}"`}
          style="--u-color:${u.color};--u-soft:${u.soft};--u-dark:${u.dark}">
          ${opts.check && active ? '<span class="u-check" aria-hidden="true">✓</span>' : ''}
          <span>Unit ${u.num}</span>
          <span class="u-icon" aria-hidden="true">${u.icon}</span>
          ${progress
            ? `<span class="u-stars" aria-label="${progress.stars} trên 3 sao">${[1, 2, 3].map(i => `<span${i > progress.stars ? ' class="off"' : ''}>⭐</span>`).join('')}</span>`
            : `<span class="u-letter">Chữ ${u.letter}</span>`}
          ${multiSemester && semester ? `<span class="u-letter">${semester.shortLabel}</span>` : ''}
        </button>
      `;
    }).join('');
    rail.scrollLeft = scroll;
  }

  function scrollRailTo(rail, unitNum) {
    const tile = rail.querySelector(`[data-unit="${unitNum}"]`);
    if (!tile) return;
    rail.scrollTo({ left: Math.max(0, tile.offsetLeft - rail.clientWidth / 2 + tile.clientWidth / 2), behavior: 'smooth' });
  }

  function onRailClick(rail, handler) {
    rail.addEventListener('click', (e) => {
      const tile = e.target.closest('[data-unit]');
      if (!tile) return;
      HCM.AUDIO.playPop();
      const num = Number(tile.getAttribute('data-unit'));
      handler(num);
      const next = rail.querySelector(`[data-unit="${num}"]`);
      if (next) next.focus({ preventScroll: true });
    });
  }

  // Bật/tắt một Unit trong danh sách, luôn giữ lại ít nhất 1
  function toggleUnit(list, num) {
    if (!list.includes(num)) return HCM.DATA.normalizeUnits(list.concat(num));
    return list.length > 1 ? list.filter(n => n !== num) : list;
  }

  function selectSingleUnit(num) {
    studyMulti = false;
    studyUnits = [num];
    HCM.STORAGE.updateSettings({ lastUnit: num });
  }

  // Số từ đã quen trong học kỳ đang học, dạng "x/y"
  function scopeWordProgress() {
    let mastered = 0;
    let total = 0;
    examSemesterUnits().forEach(num => {
      const p = HCM.STORAGE.getUnitProgress(num);
      mastered += p.masteredWords;
      total += p.totalWords;
    });
    return `${mastered}/${total}`;
  }

  // Đặt lại các lựa chọn Unit theo học kỳ đang học
  function applySemesterScope() {
    const num = lastUnitObj().num;
    studyUnits = [num];
    studyMulti = false;
    builderUnits = [num];
    classicFilter = examSemesterId();
    els.activeFilterHint.textContent = `Đang chọn: ${HCM.DATA.getFilterLabel(classicFilter)}`;
    const units = examSemesterUnits();
    els.heroUnitRange.textContent = `Unit ${units[0]} → Unit ${units[units.length - 1]}`;
    renderClassicPills();
    refreshHomeStats();
    const semesterId = examSemesterId();
    const semester = HCM.DATA.SEMESTERS.find(s => s.id === semesterId);
    document.querySelectorAll('[data-semester-label]').forEach(el => {
      el.textContent = semester ? semester.label : 'Cả năm';
    });
  }

  function renderClassicPills() {
    renderFilterPills(els.unitFilterBar, classicFilter, (id) => {
      classicFilter = id;
      els.activeFilterHint.textContent = `Đang chọn: ${HCM.DATA.getFilterLabel(id)}`;
    });
  }

  function openSemesterModal() {
    HCM.AUDIO.playPop();
    syncSegmented();
    document.getElementById('semester-overlay').classList.remove('hidden');
    document.querySelector('#semester-overlay [aria-pressed="true"]').focus();
  }

  function closeSemesterModal() {
    document.getElementById('semester-overlay').classList.add('hidden');
  }

  function setSemester(id) {
    closeSemesterModal();
    if (examSemesterId() === id && HCM.STORAGE.getSettings().activeSemester === id) return;
    HCM.STORAGE.updateSettings({ activeSemester: id });
    HCM.AUDIO.playPop();
    applySemesterScope();
    // Vẽ lại màn hình đang xem theo học kỳ mới
    showView(Object.keys(els.views).find(k => els.views[k].classList.contains('active')));
  }

  // -------------------- Tổng quan --------------------
  function lastUnitObj() {
    const scope = examSemesterUnits();
    const last = HCM.STORAGE.getSettings().lastUnit;
    const num = scope.includes(last) ? last : scope[0];
    return HCM.DATA.UNITS.find(u => u.num === num) || HCM.DATA.UNITS[0];
  }

  function renderOverview() {
    const st = HCM.STORAGE.getState();
    const u = lastUnitObj();
    els.ovContinue.textContent = `▶ Học tiếp Unit ${u.num} (${u.letter})`;
    els.ovStars.textContent = st.stars;
    els.ovWords.textContent = scopeWordProgress();
    els.ovStickers.textContent = `${st.unlockedStickers.length}/${HCM.DATA.STICKERS.length}`;
    renderRail(els.ovRail, [], { stars: true });
  }

  // -------------------- Học bài --------------------
  function studyFilter() {
    return studyUnits.slice();
  }

  function activityCardHtml(card, kid) {
    const count = (HCM.STORAGE.getState().modesCompleted || {})[card.mode] || 0;
    const art = `<span class="activity-art" aria-hidden="true">${HCM.getActivityArt(card.mode)}</span>`;
    const body = kid
      ? `<span class="activity-title">${card.kid}</span>`
      : `<span class="activity-body">
          <span class="activity-head"><span class="activity-title">${escapeHtml(card.title)}</span><span class="gc-tag">${card.tag}</span></span>
          <span class="activity-desc">${escapeHtml(card.desc)}</span>
          <span class="activity-foot"><span class="gc-count">${card.count}</span><span class="gc-done">${count > 0 ? `✓ ${count} lần` : ''}</span></span>
        </span>`;
    return `<button type="button" class="activity-card ${card.accent}" data-study-play="${card.mode}">${art}${body}</button>`;
  }

  function syncSegmented() {
    const settings = HCM.STORAGE.getSettings();
    const current = {
      'data-study-mode': settings.studyUiMode,
      'data-layout': settings.uiLayout,
      'data-speed': settings.slowSpeech !== false ? 'slow' : 'normal',
      'data-semester': examSemesterId()
    };
    Object.entries(current).forEach(([attr, value]) => {
      document.querySelectorAll(`[${attr}]`).forEach(b => {
        b.setAttribute('aria-pressed', String(b.getAttribute(attr) === value));
      });
    });
  }

  function renderStudy() {
    const kid = HCM.STORAGE.getSettings().studyUiMode === 'kid';
    const single = studyUnits.length === 1 ? HCM.DATA.UNITS.find(u => u.num === studyUnits[0]) : null;
    const scope = single ? `Unit ${single.num} (${single.letter})` : studyUnits.map(n => `U${n}`).join(', ');

    els.studyScope.textContent = `📖 ${scope}`;
    els.studyMultiBtn.textContent = studyMulti ? '☑️ Đang ghép' : '☐ Chọn nhiều';
    els.studyMultiBtn.setAttribute('aria-pressed', String(studyMulti));

    const semesters = examSemesterId() === 'all' ? HCM.DATA.getAvailableSemesters() : [];
    els.studyJump.innerHTML = semesters.length > 1
      ? semesters.map(s => `<button type="button" class="chip-btn" data-jump="${HCM.DATA.getUnitsBySemester(s.id)[0].num}">${s.shortLabel} ▸</button>`).join(' ')
      : '';

    renderRail(els.studyRail, studyUnits, { check: studyMulti });

    const wordCount = HCM.DATA.getWordsByFilter(studyUnits).length;
    els.studyFcTitle.textContent = kid ? 'Thẻ từ vựng' : `Thẻ Từ Vựng & Mẫu Câu • ${scope}`;
    els.studyFcDesc.textContent = kid
      ? `Nghe & nhìn hình ${wordCount} từ`
      : `${single ? `${single.vi} • ` : ''}Nghe phát âm chuẩn & nổi bật Phonics`;

    els.studyListenTitle.textContent = kid ? '🎧 Nghe' : '🎧 Kỹ Năng Nghe (3 trò)';
    els.studyReadTitle.textContent = kid ? '✏️ Đọc & Viết' : '✏️ Kỹ Năng Đọc & Viết (5 dạng)';
    const gridClass = kid ? 'cards-kid-grid' : 'cards-full-grid';
    els.studyListenGrid.className = gridClass;
    els.studyReadGrid.className = gridClass;
    els.studyListenGrid.innerHTML = LISTEN_CARDS.map(c => activityCardHtml(c, kid)).join('');
    els.studyReadGrid.innerHTML = READ_CARDS.map(c => activityCardHtml(c, kid)).join('');
    syncSegmented();
  }

  function setStudyMode(mode) {
    const from = HCM.STORAGE.getSettings().studyUiMode;
    if (from === mode) return;
    HCM.STORAGE.updateSettings({ studyUiMode: mode });
    HCM.AUDIO.playPop();
    syncSegmented();
    if (els.views.study.classList.contains('active')) renderStudy();
    HCM.TRACK.event('study_mode_switch', { from_mode: from, to_mode: mode });
  }

  // -------------------- Ôn & Thi --------------------
  function examSemesterId() {
    return HCM.DATA.getDefaultSemesterId(HCM.STORAGE.getSettings().activeSemester);
  }

  function examSemesterUnits() {
    const id = examSemesterId();
    const units = id === 'all' ? HCM.DATA.UNITS : HCM.DATA.getUnitsBySemester(id);
    return units.map(u => u.num);
  }

  function renderExam() {
    const semesters = HCM.DATA.getAvailableSemesters();
    const id = examSemesterId();
    const semester = semesters.find(s => s.id === id);

    const units = examSemesterUnits();
    els.examMainTitle.textContent = `${semester ? `Thi Thử ${semester.label}` : 'Ôn Thi Cả Năm'} (U${units[0]}–${units[units.length - 1]})`;

    const groups = (semester ? [semester] : semesters).flatMap(s => s.defaultGroups)
      .filter(g => HCM.DATA.normalizeUnits(g.units).length);
    els.examDefaultGroups.innerHTML = groups.map(g => `
      <button type="button" class="group-card accent-${g.color}" data-group-units="${g.units.join(',')}">
        <span>
          <strong>${g.icon} ${escapeHtml(g.label)}</strong>
          <small>${escapeHtml(g.desc)} • ${HCM.DATA.getWordsByFilter(g.units).length} từ</small>
        </span>
        <span class="group-go">Ôn ➜</span>
      </button>
    `).join('');

    renderCustomGroups();
    renderBuilder();
  }

  function renderCustomGroups() {
    const groups = HCM.STORAGE.getCustomGroups();
    els.examCustomGroups.innerHTML = groups.length ? groups.map(g => `
      <div class="cg-item">
        <div class="cg-info">
          <strong>${escapeHtml(g.name)}</strong>
          <small>${g.units.map(n => `U${n}`).join(', ')} (${HCM.DATA.getWordsByFilter(g.units).length} từ)</small>
        </div>
        <div class="cg-actions">
          <button type="button" class="btn-soft-pill" data-cg-exam="${escapeHtml(g.id)}">🏆 Thi</button>
          <button type="button" class="btn-soft-pill" data-cg-practice="${escapeHtml(g.id)}">📚 Luyện</button>
          <button type="button" class="btn-soft-pill" data-cg-delete="${escapeHtml(g.id)}" aria-label="Xóa nhóm ${escapeHtml(g.name)}">✕</button>
        </div>
      </div>
    `).join('') : '<p class="parent-note">Chưa có nhóm nào — hãy tạo bên dưới nhé!</p>';
  }

  function renderBuilder() {
    renderRail(els.builderRail, builderUnits, { check: true });
    els.builderExamBtn.textContent = `▶ Thi (${builderUnits.length} Unit)`;
  }

  // Luyện một nhóm: chọn sẵn các Unit đó ở trang Học bài
  function practiceUnits(units) {
    const list = HCM.DATA.normalizeUnits(units);
    if (!list.length) return;
    HCM.AUDIO.playPop();
    studyUnits = list;
    studyMulti = list.length > 1;
    goTab('study');
  }

  function refreshHeader() {
    const st = HCM.STORAGE.getState();
    els.headerStars.textContent = st.stars;
    els.headerStickerCount.textContent = `${st.unlockedStickers.length}/${HCM.DATA.STICKERS.length}`;
    if (els.stickersTotalStars) els.stickersTotalStars.textContent = st.stars;

    const slow = st.settings.slowSpeech !== false;
    els.speedIcon.textContent = slow ? '🐢' : '🐇';
    els.speedLabel.textContent = slow ? 'Chậm' : 'Vừa';
    els.speedBtn.setAttribute('aria-pressed', String(slow));

    const muted = !!st.settings.muted;
    els.muteIcon.textContent = muted ? '🔇' : '🔊';
    els.muteBtn.setAttribute('aria-pressed', String(muted));
    syncSegmented();
  }

  function popStarBadge() {
    els.headerStarsPill.classList.remove('star-pop');
    void els.headerStarsPill.offsetWidth;
    els.headerStarsPill.classList.add('star-pop');
  }

  function refreshHomeStats() {
    const st = HCM.STORAGE.getState();
    els.heroWordsMastered.textContent = `📚 ${scopeWordProgress()} từ đã quen`;
    els.heroGamesPlayed.textContent = `🎮 ${st.gamesPlayed} lượt chơi`;

    document.querySelectorAll('[data-done-badge]').forEach(el => {
      const m = el.getAttribute('data-done-badge');
      const count = (st.modesCompleted && st.modesCompleted[m]) || 0;
      el.textContent = count > 0 ? `✓ ${count} lần` : '';
    });
  }

  function renderFilterPills(container, current, onSelect) {
    const semesterId = examSemesterId();
    const scope = examSemesterUnits();
    const semesters = HCM.DATA.getAvailableSemesters()
      .filter(s => semesterId === 'all' || s.id === semesterId);
    const pills = [
      ...(semesterId === 'all' ? [{ id: 'all', label: 'Cả năm', color: '#0284c7' }] : []),
      ...semesters.map(s => ({
        id: s.id, label: `${s.label} (U${s.unitRange[0]}–${s.unitRange[1]})`, color: '#0369a1'
      })),
      ...HCM.DATA.UNITS.filter(u => scope.includes(u.num))
        .map(u => ({ id: u.id, label: `U${u.num} (${u.letter})`, color: u.color })),
      ...semesters.flatMap(s => s.defaultGroups)
        .map(g => ({ id: `units:${g.units.join(',')}`, label: `${g.label} (U${g.units[0]}–${g.units[g.units.length - 1]})`, color: '#7c3aed' }))
    ];
    if (Array.isArray(current)) {
      pills.unshift({ id: current, label: `Đang chọn: ${current.map(n => `U${n}`).join(', ')}`, color: '#0284c7' });
    }
    container.innerHTML = pills.map(p => `
      <button type="button" role="tab" aria-selected="${p.id === current}" class="unit-pill${p.id === current ? ' active' : ''}" data-fid="${p.id}" style="--pill-color:${p.color}">
        <span class="u-dot" aria-hidden="true"></span>
        <span>${p.label}</span>
      </button>
    `).join('');

    container.querySelectorAll('.unit-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        HCM.AUDIO.playPop();
        const raw = btn.getAttribute('data-fid');
        const id = Array.isArray(current) && raw === String(current) ? current : raw;
        onSelect(id);
        renderFilterPills(container, id, onSelect);
      });
    });
  }

  function renderFcPills() {
    renderFilterPills(els.fcUnitFilter, fcFilter, (id) => {
      fcFilter = id;
      renderFlashcardView();
    });
  }

  function openFlashcards(filter, source) {
    HCM.AUDIO.playPop();
    const units = HCM.DATA.parseFilterUnits(filter);
    // 1 Unit thì dùng id 'uN' để thanh lọc sáng đúng ô
    fcFilter = Array.isArray(filter) && units && units.length === 1 ? `u${units[0]}` : filter;
    openSubView('flashcards');
    HCM.TRACK.event('activity_start', { mode_id: 'flashcards', unit_count: unitCount(filter), source });
  }

  function renderFlashcardView() {
    els.fcModeBtn.textContent = fcMode === 'grid' ? '🃏 Thẻ lớn' : '⊞ Dạng lưới';
    els.toggleViBtn.textContent = fcShowVi ? '👁️ Hiện nghĩa Việt' : '🙈 Ẩn nghĩa Việt';
    els.toggleViBtn.classList.toggle('active-on', fcShowVi);
    els.toggleViBtn.setAttribute('aria-pressed', String(fcShowVi));
    HCM.GAMES.renderFlashcards(els.fcGrid, els.fcUnitBanner, fcFilter, fcShowVi, fcMode);
  }

  function buildShareUrl(rawName) {
    const base = window.location.href.split('?')[0].split('#')[0];
    const clean = (rawName || '').replace(/\s+/g, ' ').trim().slice(0, 20);
    if (!clean || clean === HCM.STORAGE.DEFAULT_CHILD_NAME) return base;
    return `${base}?ten=${encodeURIComponent(clean)}`;
  }

  function updateShareLinkPreview() {
    if (!els.shareLinkPreview) return;
    els.shareLinkPreview.value = buildShareUrl(els.shareNameInput ? els.shareNameInput.value : '');
  }

  function applyChildNameUI() {
    const name = HCM.STORAGE.getChildName();
    if (els.heroChildName) els.heroChildName.textContent = name;
    if (els.headerStarsPill) els.headerStarsPill.title = `Số sao của ${name}`;
    if (els.btnOpenStickers) els.btnOpenStickers.title = `Sổ Sticker của ${name}`;
    if (els.rwSectionNote) els.rwSectionNote.textContent = `5 dạng bám sát phiếu ôn tập của ${name}`;
    if (els.stickersViewTitle) els.stickersViewTitle.textContent = `🌟 Sổ Sticker Của ${name}`;
    if (els.confirmResetDesc) {
      els.confirmResetDesc.textContent = `Tất cả số sao, sticker và thống kê ôn tập của bé ${name} trên thiết bị này sẽ được đặt lại từ đầu.`;
    }
    if (els.parentCurrentName) els.parentCurrentName.textContent = name;
    document.querySelectorAll('[data-child-name]').forEach(el => { el.textContent = name; });
    if (els.mascotBubble && els.views.game && !els.views.game.classList.contains('active')) {
      els.mascotBubble.textContent = `${name} cố lên nhé!`;
    }
    if (els.views.stickers && els.views.stickers.classList.contains('active')) {
      renderStickersView();
    }
    updateShareLinkPreview();
  }

  function showToast(icon, title, subtitle) {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.innerHTML = `<span style="font-size:1.5rem;line-height:1;" aria-hidden="true">${escapeHtml(icon)}</span>
      <div><div style="font-size:0.9rem;">${escapeHtml(title)}</div>${subtitle ? `<div style="font-size:0.78rem;opacity:0.85;">${escapeHtml(subtitle)}</div>` : ''}</div>`;
    els.toastContainer.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  function openStarsModal() {
    const stars = HCM.STORAGE.getState().stars;
    const name = HCM.STORAGE.getChildName();
    const next = HCM.DATA.STICKERS
      .map(s => ({ name: s.name, need: Number((/^stars_(\d+)$/.exec(s.id) || [])[1]) }))
      .find(s => s.need > stars);
    document.getElementById('stars-title').textContent = `⭐ Bé ${name} có ${stars} sao`;
    document.getElementById('stars-next').textContent = next
      ? `Còn ${next.need - stars} sao nữa để mở sticker “${next.name}”.`
      : 'Bé đã mở hết các sticker tặng theo số sao. Giỏi quá! 🎉';
    document.getElementById('stars-overlay').classList.remove('hidden');
    document.getElementById('btn-stars-close').focus();
  }

  function closeStarsModal() {
    document.getElementById('stars-overlay').classList.add('hidden');
  }

  function openNameModal() {
    els.childNameInput.value = HCM.STORAGE.getChildName();
    els.nameOverlay.classList.remove('hidden');
    setTimeout(() => {
      els.childNameInput.focus();
      els.childNameInput.select();
    }, 30);
  }

  function renderStickersView() {
    const st = HCM.STORAGE.getState();
    els.stickersTotalStars.textContent = st.stars;
    els.stickersGrid.innerHTML = HCM.DATA.STICKERS.map((s, idx) => {
      const unlocked = st.unlockedStickers.includes(s.id);
      return `
        <button type="button" class="sticker-card${unlocked ? ' unlocked' : ' locked'}" data-sticker="${idx}">
          <span class="sticker-svg-wrap">${HCM.getStickerSvg(s.icon, s.color)}</span>
          <h4>${unlocked ? s.name : '???'}</h4>
          <p>${s.desc}</p>
        </button>
      `;
    }).join('');
  }

  function stickerHint(sticker) {
    const need = /^stars_(\d+)$/.exec(sticker.id);
    if (need) {
      const left = Number(need[1]) - HCM.STORAGE.getState().stars;
      if (left > 0) return `Cần thêm ${left} sao nữa nhé!`;
    }
    return `${sticker.desc} để mở khóa nhé!`;
  }

  function restartAnimation(el, className) {
    el.classList.remove('sticker-big-bounce', 'sticker-spin-jump', 'sticker-shake');
    void el.offsetWidth;
    el.classList.add(className);
  }

  function showSticker(idx) {
    const list = HCM.DATA.STICKERS;
    stickerIdx = (idx + list.length) % list.length;
    const s = list[stickerIdx];
    const unlocked = HCM.STORAGE.getState().unlockedStickers.includes(s.id);
    els.stickerBig.innerHTML = HCM.getStickerSvg(s.icon, s.color);
    els.stickerBig.classList.toggle('locked', !unlocked);
    els.stickerBig.setAttribute('aria-label', unlocked ? `Chạm để sticker ${s.name} nhảy` : 'Sticker chưa mở khóa');
    els.stickerSunburst.classList.toggle('hidden', !unlocked);
    els.stickerName.textContent = unlocked ? s.name : 'Chưa mở khóa';
    els.stickerDesc.textContent = unlocked ? s.desc : `☁️ Bé Mây nhắn: ${stickerHint(s)}`;
    els.stickerPos.textContent = `${stickerIdx + 1} / ${list.length}`;
    restartAnimation(els.stickerBig, unlocked ? 'sticker-big-bounce' : 'sticker-shake');
    if (unlocked) {
      HCM.AUDIO.playFanfare();
      launchConfetti(36);
    } else {
      HCM.AUDIO.playWrong();
    }
    HCM.TRACK.event('sticker_inspect', { sticker_id: s.id, unlocked });
  }

  function openSticker(idx, opener) {
    stickerOpener = opener;
    els.stickerOverlay.classList.remove('hidden');
    showSticker(idx);
    document.getElementById('btn-sticker-close').focus();
  }

  function closeSticker() {
    stickerIdx = null;
    els.stickerOverlay.classList.add('hidden');
    if (stickerOpener) stickerOpener.focus();
  }

  function renderParentView() {
    const st = HCM.STORAGE.getState();
    const name = HCM.STORAGE.getChildName();
    els.parentCurrentName.textContent = name;
    updateShareLinkPreview();
    syncSegmented();

    const best = st.bestExamScore !== null ? `${st.bestExamScore.toFixed(1)}/10` : 'Chưa thi';
    els.parentStatsRow.innerHTML = `
      <span class="p-stat-chip">🎮 Lượt chơi: ${st.gamesPlayed}</span>
      <span class="p-stat-chip">📚 Từ đã trả lời đúng: ${scopeWordProgress()}</span>
      <span class="p-stat-chip">🏆 Điểm thi thử cao nhất: ${best}</span>
      <span class="p-stat-chip">🌟 Sticker: ${st.unlockedStickers.length}/${HCM.DATA.STICKERS.length}</span>
    `;

    const scope = examSemesterUnits();
    els.parentUnitProgress.innerHTML = HCM.DATA.UNITS.filter(u => scope.includes(u.num)).map(u => {
      const p = HCM.STORAGE.getUnitProgress(u.num);
      return `<div class="unit-progress-item"><span>${u.icon} Unit ${u.num}</span><span>${p.masteredWords}/${p.totalWords} từ ${'⭐'.repeat(p.stars)}</span></div>`;
    }).join('');

    const weak = HCM.STORAGE.getWeakWords();
    if (weak.length === 0) {
      els.parentWeakWords.innerHTML = `<p class="parent-note" style="color:#15803d;margin-bottom:0;">🎉 Hiện chưa có từ nào bị sai nhiều — bé ${escapeHtml(name)} đang học rất tốt!</p>`;
    } else {
      els.parentWeakWords.innerHTML = `
        <strong style="font-size:0.94rem;">Các từ ${escapeHtml(name)} cần ôn kỹ thêm:</strong>
        <div class="weak-words-list">
          ${weak.map(item => `<span class="weak-pill">${escapeHtml(item.vocab.word)} (${escapeHtml(item.vocab.vi)}) • sai ${item.wrong} lần</span>`).join('')}
        </div>
      `;
    }
  }

  function toastStickers(ids) {
    ids.forEach(id => {
      const st = HCM.DATA.STICKERS.find(x => x.id === id);
      if (!st) return;
      const el = document.createElement('div');
      el.className = 'toast-item';
      el.innerHTML = `<span style="width:36px;height:36px;display:inline-flex;">${HCM.getStickerSvg(st.icon, st.color)}</span>
        <div><div style="font-size:0.78rem;opacity:0.8;">🎉 Mở khóa Sticker mới!</div><div>${st.name}</div></div>`;
      els.toastContainer.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    });
  }

  // Confetti celebration
  function launchConfetti(count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = els.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#f43f5e', '#f59e0b', '#22c55e', '#38bdf8', '#a855f7', '#fbbf24'];
    cancelAnimationFrame(confettiFrame);
    const particles = Array.from({ length: typeof count === 'number' ? count : 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 8,
      h: 5 + Math.random() * 6,
      vx: -2 + Math.random() * 4,
      vy: 3 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vr: -0.15 + Math.random() * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames += 1;
      if (frames < 140) confettiFrame = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    confettiFrame = requestAnimationFrame(tick);
  }

  // Build Game UI adapter passed into HCM.GAMES
  const gameUI = {
    get stage() { return els.gameStage; },
    setHeader(modeId, meta) {
      let title = meta.title;
      if (modeId === 'mock-exam') {
        const semester = fullSemester(gameFilter);
        title = semester ? `Thi Thử ${semester.label}` : 'Bài Thi Ôn Tập';
      }
      els.gameTitle.textContent = `${meta.icon} ${title}`;
      els.gameSubtitle.textContent = `${meta.subtitle} • ${HCM.DATA.getFilterLabel(gameFilter)}`;
    },
    onStart(modeId) {
      HCM.TRACK.event('activity_start', { mode_id: modeId, unit_count: unitCount(gameFilter), source: gameSource });
    },
    onComplete(result) {
      HCM.TRACK.event('activity_complete', {
        mode_id: result.modeId,
        stars_earned: result.starsEarned,
        accuracy_pct: result.accuracyPct
      });
      if (result.modeId === 'mock-exam') {
        const semester = fullSemester(gameFilter);
        HCM.TRACK.event('exam_complete', {
          score_10: result.examScore10,
          semester_id: semester ? semester.id : 'custom',
          unit_count: unitCount(gameFilter)
        });
      }
    },
    setCounter(text) {
      els.gameCounter.textContent = text;
    },
    setProgress(pct) {
      const clamped = Math.max(0, Math.min(100, Math.round(pct)));
      els.gameProgressFill.style.width = `${clamped}%`;
      els.gameProgressBar.setAttribute('aria-valuenow', String(clamped));
    },
    setMascot(mood, message) {
      els.gameMascot.innerHTML = HCM.getMascot(mood);
      els.mascotBubble.textContent = message;
    },
    setFeedback(text, kind) {
      els.gameFeedback.textContent = text;
      els.gameFeedback.className = `feedback-text${kind ? ' ' + kind : ''}`;
    },
    showNext(label, handler) {
      nextHandler = handler;
      els.btnNext.textContent = label || 'Câu tiếp theo ➜';
      els.btnNext.classList.remove('hidden');
    },
    hideNext() {
      nextHandler = null;
      els.btnNext.classList.add('hidden');
    },
    refreshHeader,
    confetti: launchConfetti,
    toastStickers,
    showSummary(opts) {
      HCM.AUDIO.playFanfare();
      launchConfetti();
      refreshHeader();
      popStarBadge();
      if (opts.newlyUnlocked && opts.newlyUnlocked.length) {
        toastStickers(opts.newlyUnlocked);
      }

      const name = HCM.STORAGE.getChildName();
      const upperName = name.toLocaleUpperCase('vi-VN');

      const wrongHtml = (opts.wrongList && opts.wrongList.length > 0) ? `
        <div class="review-table-wrap">
          <h4>📋 Báo cáo cho Bố Mẹ — Các câu cần ôn lại (${opts.wrongList.length} câu)</h4>
          ${opts.wrongList.map(item => `
            <div class="review-item">
              <span>${escapeHtml(item.part)}</span>
              <span style="text-align:right;">
                <span class="rev-wrong">${escapeHtml(item.userAnswer)}</span>
                ➜ <span class="rev-right">${escapeHtml(item.expected)}</span>
              </span>
            </div>
          `).join('')}
        </div>
      ` : (opts.isExam
        ? `<div class="review-table-wrap" style="text-align:center;color:#15803d;font-weight:800;">🎉 Tuyệt vời! Bé ${escapeHtml(name)} không sai câu nào trong bài thi thử này!</div>`
        : '');

      els.resultContent.innerHTML = `
        <div class="result-mascot">${HCM.getMascot('cheering')}</div>
        ${opts.isExam ? `<div class="exam-cert-badge">🎓 GIẤY KHEN ${fullSemester(gameFilter) ? `THI THỬ ${fullSemester(gameFilter).shortLabel}` : 'ÔN TẬP'} • BÉ ${escapeHtml(upperName)}</div>` : ''}
        <h2 id="result-title" style="margin:4px 0;font-family:var(--font-display);font-size:1.7rem;">${escapeHtml(opts.title)}</h2>
        <div class="result-score-big">${escapeHtml(opts.scoreText)}</div>
        ${opts.subText ? `<div style="font-weight:800;color:var(--ink-muted);">${escapeHtml(opts.subText)}</div>` : ''}
        <div class="result-stars-earned">+${escapeHtml(opts.starsEarned)} ⭐ vào bộ sưu tập!</div>
        ${wrongHtml}
        <div class="result-actions">
          ${opts.practiceWrong ? `<button type="button" class="btn-check-green" id="btn-res-fix">🎯 Ôn lại các từ sai</button>` : ''}
          <button type="button" class="btn-primary" id="btn-res-replay">🔄 Chơi lại</button>
          <button type="button" class="btn-soft-pill" id="btn-res-home">← Quay lại</button>
        </div>
      `;
      els.resultOverlay.classList.remove('hidden');

      els.resultContent.querySelector('#btn-res-replay').addEventListener('click', () => {
        els.resultOverlay.classList.add('hidden');
        if (opts.replay) opts.replay();
      });
      els.resultContent.querySelector('#btn-res-home').addEventListener('click', () => {
        els.resultOverlay.classList.add('hidden');
        goBack();
      });
      const fixBtn = els.resultContent.querySelector('#btn-res-fix');
      if (fixBtn) {
        fixBtn.addEventListener('click', () => {
          els.resultOverlay.classList.add('hidden');
          opts.practiceWrong();
        });
      }
    }
  };

  function unitCount(filter) {
    const units = HCM.DATA.parseFilterUnits(filter);
    return units ? units.length : HCM.DATA.UNITS.length;
  }

  // Học kỳ mà bộ lọc bao trọn, hoặc null nếu chỉ là một phần
  function fullSemester(filter) {
    const units = HCM.DATA.parseFilterUnits(filter) || HCM.DATA.UNITS.map(u => u.num);
    return HCM.DATA.getAvailableSemesters().find(s =>
      HCM.DATA.getUnitsBySemester(s.id).map(u => u.num).join(',') === units.join(',')) || null;
  }

  function launchMode(modeId, filter, source) {
    HCM.AUDIO.playPop();
    gameFilter = Array.isArray(filter) ? filter.slice() : filter;
    gameSource = source;
    openSubView('game');
    HCM.GAMES.startGame(gameUI, modeId, gameFilter);
  }

  function changeLayout(next) {
    const from = layout();
    if (from === next) return;
    HCM.STORAGE.updateSettings({ uiLayout: next });
    HCM.AUDIO.playPop();
    showView('parent');
    HCM.TRACK.event('layout_switch', { from_layout: from, to_layout: next });
  }

  function setSlowSpeech(slow) {
    HCM.STORAGE.updateSettings({ slowSpeech: slow });
    refreshHeader();
    HCM.AUDIO.playPop();
    HCM.AUDIO.speak("Hello! Let's learn English!");
  }

  function bindTabViews() {
    document.querySelectorAll('.dock-item').forEach(b => {
      b.addEventListener('click', () => {
        HCM.AUDIO.playPop();
        goTab(b.getAttribute('data-tab'));
      });
    });

    document.querySelectorAll('[data-scroll-rail]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rail = document.getElementById(btn.getAttribute('data-scroll-rail'));
        rail.scrollBy({ left: Number(btn.getAttribute('data-dir')) * 240, behavior: 'smooth' });
      });
    });

    // Tổng quan
    els.ovContinue.addEventListener('click', () => {
      HCM.AUDIO.playPop();
      selectSingleUnit(lastUnitObj().num);
      goTab('study');
    });
    onRailClick(els.ovRail, (num) => {
      selectSingleUnit(num);
      goTab('study');
    });
    document.getElementById('btn-ov-stickers').addEventListener('click', () => openSubView('stickers'));

    // Học bài
    onRailClick(els.studyRail, (num) => {
      if (studyMulti) studyUnits = toggleUnit(studyUnits, num);
      else selectSingleUnit(num);
      renderStudy();
      scrollRailTo(els.studyRail, num);
    });
    els.studyMultiBtn.addEventListener('click', () => {
      HCM.AUDIO.playPop();
      studyMulti = !studyMulti;
      if (!studyMulti) selectSingleUnit(studyUnits[0]);
      renderStudy();
    });
    els.studyJump.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump]');
      if (btn) scrollRailTo(els.studyRail, Number(btn.getAttribute('data-jump')));
    });
    document.getElementById('study-fc-art').innerHTML = HCM.getActivityArt('flashcard');
    document.getElementById('btn-study-flashcards').addEventListener('click', () => openFlashcards(studyFilter(), 'study'));
    els.views.study.addEventListener('click', (e) => {
      const card = e.target.closest('[data-study-play]');
      if (!card) return;
      if (studyUnits.length === 1) HCM.STORAGE.updateSettings({ lastUnit: studyUnits[0] });
      launchMode(card.getAttribute('data-study-play'), studyFilter(), 'study');
    });

    // Ôn & Thi
    document.getElementById('btn-exam-default').addEventListener('click', () => launchMode('mock-exam', examSemesterUnits(), 'exam'));
    els.examDefaultGroups.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-group-units]');
      if (btn) practiceUnits(btn.getAttribute('data-group-units').split(','));
    });
    els.examCustomGroups.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const id = btn.getAttribute('data-cg-exam') || btn.getAttribute('data-cg-practice') || btn.getAttribute('data-cg-delete');
      const group = HCM.STORAGE.getCustomGroups().find(g => g.id === id);
      if (!group) return;
      if (btn.hasAttribute('data-cg-exam')) launchMode('mock-exam', group.units, 'custom_group');
      else if (btn.hasAttribute('data-cg-practice')) practiceUnits(group.units);
      else if (window.confirm(`Xóa nhóm "${group.name}"?`)) {
        HCM.STORAGE.removeCustomGroup(id);
        renderCustomGroups();
      }
    });
    onRailClick(els.builderRail, (num) => {
      builderUnits = toggleUnit(builderUnits, num);
      renderBuilder();
    });
    document.getElementById('btn-save-cg').addEventListener('click', () => {
      const group = HCM.STORAGE.addCustomGroup(els.cgName.value, builderUnits);
      if (!group) {
        showToast('☁️', 'Chưa lưu được', 'Đã đủ 20 nhóm, ba mẹ xóa bớt nhé!');
        return;
      }
      els.cgName.value = '';
      HCM.AUDIO.playPop();
      renderCustomGroups();
      showToast('💾', 'Đã lưu nhóm ôn tập', group.name);
      HCM.TRACK.event('custom_group_save', { unit_count: group.units.length });
    });
    els.builderExamBtn.addEventListener('click', () => launchMode('mock-exam', builderUnits, 'custom_group'));

    // Sticker
    els.stickersGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-sticker]');
      if (card) openSticker(Number(card.getAttribute('data-sticker')), card);
    });
    els.stickerBig.addEventListener('click', () => {
      const unlocked = !els.stickerBig.classList.contains('locked');
      restartAnimation(els.stickerBig, unlocked ? 'sticker-spin-jump' : 'sticker-shake');
      HCM.AUDIO.playPop();
    });
    document.getElementById('btn-sticker-prev').addEventListener('click', () => showSticker(stickerIdx - 1));
    document.getElementById('btn-sticker-next').addEventListener('click', () => showSticker(stickerIdx + 1));
    document.getElementById('btn-sticker-close').addEventListener('click', closeSticker);
    els.stickerOverlay.addEventListener('click', (e) => {
      if (e.target === els.stickerOverlay) closeSticker();
    });
    document.addEventListener('keydown', (e) => {
      if (stickerIdx === null) return;
      if (e.key === 'Escape') closeSticker();
      else if (e.key === 'ArrowLeft') showSticker(stickerIdx - 1);
      else if (e.key === 'ArrowRight') showSticker(stickerIdx + 1);
    });

    // Phụ huynh & cài đặt
    document.getElementById('btn-open-parent').addEventListener('click', () => openSubView('parent'));
    document.querySelectorAll('[data-study-mode]').forEach(b => {
      b.addEventListener('click', () => setStudyMode(b.getAttribute('data-study-mode')));
    });
    document.querySelectorAll('[data-layout]').forEach(b => {
      b.addEventListener('click', () => changeLayout(b.getAttribute('data-layout')));
    });
    document.querySelectorAll('[data-open-semester]').forEach(b => b.addEventListener('click', openSemesterModal));
    document.getElementById('btn-semester-close').addEventListener('click', closeSemesterModal);
    document.getElementById('semester-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeSemesterModal();
    });
    document.querySelectorAll('[data-semester]').forEach(b => {
      b.addEventListener('click', () => setSemester(b.getAttribute('data-semester')));
    });
    document.querySelectorAll('[data-speed]').forEach(b => {
      b.addEventListener('click', () => setSlowSpeech(b.getAttribute('data-speed') === 'slow'));
    });
  }

  function init() {
    cacheDom();
    HCM.TRACK.init();
    els.brandCloudIcon.innerHTML = HCM.getMascot('happy');
    els.homeMascot.innerHTML = HCM.getMascot('cheering');
    document.getElementById('overview-mascot').innerHTML = HCM.getMascot('cheering');
    els.gameMascot.innerHTML = HCM.getMascot('idle');

    applySemesterScope();
    refreshHeader();
    applyChildNameUI();

    // Navigation bindings
    document.getElementById('btn-brand').addEventListener('click', () => {
      if (layout() === 'classic') showView('home');
      else goTab('overview');
    });
    document.querySelectorAll('[data-go-back]').forEach(b => b.addEventListener('click', goBack));
    document.getElementById('btn-open-stickers').addEventListener('click', () => openSubView('stickers'));
    document.getElementById('btn-open-flashcards').addEventListener('click', () => openFlashcards(classicFilter, 'classic'));
    document.getElementById('btn-start-exam').addEventListener('click', () => launchMode('mock-exam', classicFilter, 'classic'));

    document.querySelectorAll('[data-mode]').forEach(card => {
      card.addEventListener('click', () => {
        launchMode(card.getAttribute('data-mode'), classicFilter, 'classic');
      });
    });

    bindTabViews();

    els.btnNext.addEventListener('click', () => {
      HCM.AUDIO.playPop();
      if (typeof nextHandler === 'function') nextHandler();
    });

    els.toggleViBtn.addEventListener('click', () => {
      fcShowVi = !fcShowVi;
      HCM.AUDIO.playPop();
      renderFlashcardView();
    });

    els.fcModeBtn.addEventListener('click', () => {
      fcMode = fcMode === 'grid' ? 'big' : 'grid';
      HCM.AUDIO.playPop();
      renderFlashcardView();
    });

    els.speedBtn.addEventListener('click', () => {
      setSlowSpeech(HCM.STORAGE.getSettings().slowSpeech === false);
    });

    els.muteBtn.addEventListener('click', () => {
      const cur = !!HCM.STORAGE.getSettings().muted;
      HCM.STORAGE.updateSettings({ muted: !cur });
      refreshHeader();
      if (cur) HCM.AUDIO.playPop();
    });

    // Rename child modal
    els.btnOpenNameModal.addEventListener('click', openNameModal);
    document.getElementById('btn-ov-edit-name').addEventListener('click', openNameModal);

    // Giải thích số sao
    els.headerStarsPill.addEventListener('click', openStarsModal);
    document.getElementById('btn-ov-stars').addEventListener('click', openStarsModal);
    document.getElementById('btn-stars-close').addEventListener('click', closeStarsModal);
    document.getElementById('btn-stars-stickers').addEventListener('click', () => {
      closeStarsModal();
      openSubView('stickers');
    });
    document.getElementById('stars-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeStarsModal();
    });
    els.btnParentEditName.addEventListener('click', openNameModal);
    els.nameForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const saved = HCM.STORAGE.setChildName(els.childNameInput.value);
      els.nameOverlay.classList.add('hidden');
      applyChildNameUI();
      HCM.AUDIO.playPop();
      showToast('✨', `Chào bé ${saved}!`, 'Tiến độ học vẫn được giữ nguyên.');
    });
    els.btnNameDefault.addEventListener('click', () => {
      const saved = HCM.STORAGE.setChildName(HCM.STORAGE.DEFAULT_CHILD_NAME);
      els.nameOverlay.classList.add('hidden');
      applyChildNameUI();
      HCM.AUDIO.playPop();
      showToast('☁️', `Đã về mặc định: ${saved}`, 'Tiến độ học vẫn được giữ nguyên.');
    });
    els.btnNameCancel.addEventListener('click', () => {
      els.nameOverlay.classList.add('hidden');
    });
    els.nameOverlay.addEventListener('click', (e) => {
      if (e.target === els.nameOverlay) els.nameOverlay.classList.add('hidden');
    });
    els.confirmOverlay.addEventListener('click', (e) => {
      if (e.target === els.confirmOverlay) els.confirmOverlay.classList.add('hidden');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeStarsModal();
        closeSemesterModal();
        if (!els.nameOverlay.classList.contains('hidden')) els.nameOverlay.classList.add('hidden');
        if (!els.confirmOverlay.classList.contains('hidden')) els.confirmOverlay.classList.add('hidden');
      }
    });

    // Share link generator
    els.shareNameInput.addEventListener('input', () => {
      updateShareLinkPreview();
      els.shareLinkFeedback.textContent = '';
    });
    els.shareLinkPreview.addEventListener('click', () => els.shareLinkPreview.select());
    els.shareLinkPreview.addEventListener('focus', () => els.shareLinkPreview.select());
    els.btnCopyShareLink.addEventListener('click', () => {
      const url = els.shareLinkPreview.value;
      const done = () => {
        HCM.AUDIO.playPop();
        els.shareLinkFeedback.textContent = '✓ Đã sao chép link chia sẻ!';
      };
      const fallbackCopy = () => {
        els.shareLinkPreview.focus();
        els.shareLinkPreview.select();
        let ok = false;
        try {
          ok = document.execCommand('copy');
        } catch (_e) {}
        if (ok) {
          done();
        } else {
          els.shareLinkFeedback.textContent = 'Hãy bấm Ctrl+C (hoặc giữ vào ô link) để sao chép nhé!';
        }
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(url).then(done).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });

    // Reset progress confirmation
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      els.confirmClearGroups.checked = false;
      els.confirmOverlay.classList.remove('hidden');
    });
    document.getElementById('btn-confirm-cancel').addEventListener('click', () => {
      els.confirmOverlay.classList.add('hidden');
    });
    document.getElementById('btn-confirm-yes').addEventListener('click', () => {
      HCM.STORAGE.resetAll({ clearCustomGroups: els.confirmClearGroups.checked });
      els.confirmOverlay.classList.add('hidden');
      refreshHeader();
      refreshHomeStats();
      renderParentView();
    });

    showView(mainViewName());
    if (layout() !== 'classic') HCM.TRACK.event('tab_view', { tab_name: activeTab });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
