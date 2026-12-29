/* =========================================================
   Học Cùng Mây — Điều hướng giao diện, Confetti & Góc Bố Mẹ
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  let activeFilter = 'all';
  let fcFilter = 'all';
  let fcShowVi = true;
  let nextHandler = null;

  // DOM refs
  const els = {};

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function cacheDom() {
    els.views = {
      home: document.getElementById('view-home'),
      flashcards: document.getElementById('view-flashcards'),
      game: document.getElementById('view-game'),
      stickers: document.getElementById('view-stickers')
    };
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
    els.heroWordsMastered = document.getElementById('hero-words-mastered');
    els.heroGamesPlayed = document.getElementById('hero-games-played');
    els.unitFilterBar = document.getElementById('unit-filter-bar');
    els.activeFilterHint = document.getElementById('active-filter-hint');

    els.fcUnitFilter = document.getElementById('fc-unit-filter');
    els.fcUnitBanner = document.getElementById('fc-unit-banner');
    els.fcGrid = document.getElementById('flashcards-grid');
    els.toggleViBtn = document.getElementById('btn-toggle-vi');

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
  }

  function showView(name) {
    HCM.AUDIO.stopSpeech();
    if (name !== 'game') HCM.GAMES.cleanup();
    Object.entries(els.views).forEach(([k, v]) => {
      v.classList.toggle('active', k === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'home') refreshHomeStats();
    if (name === 'stickers') renderStickersView();
    if (name === 'flashcards') {
      renderFilterPills(els.fcUnitFilter, fcFilter, (id) => {
        fcFilter = id;
        renderFlashcardView();
      });
      renderFlashcardView();
    }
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
  }

  function popStarBadge() {
    els.headerStarsPill.classList.remove('star-pop');
    void els.headerStarsPill.offsetWidth;
    els.headerStarsPill.classList.add('star-pop');
  }

  function refreshHomeStats() {
    const st = HCM.STORAGE.getState();
    const mastered = HCM.STORAGE.getMasteredWordCount();
    els.heroWordsMastered.textContent = `📚 ${mastered}/32 từ đã quen`;
    els.heroGamesPlayed.textContent = `🎮 ${st.gamesPlayed} lượt chơi`;

    document.querySelectorAll('[data-done-badge]').forEach(el => {
      const m = el.getAttribute('data-done-badge');
      const count = (st.modesCompleted && st.modesCompleted[m]) || 0;
      el.textContent = count > 0 ? `✓ ${count} lần` : '';
    });
  }

  function renderFilterPills(container, current, onSelect) {
    const pills = [
      { id: 'all', label: 'Tất cả U1–8', color: '#0284c7' },
      ...HCM.DATA.UNITS.map(u => ({ id: u.id, label: `U${u.num} (${u.letter})`, color: u.color })),
      { id: 'r1', label: 'Review 1 (U1–4)', color: '#7c3aed' },
      { id: 'r2', label: 'Review 2 (U5–8)', color: '#10b981' }
    ];
    container.innerHTML = pills.map(p => `
      <button type="button" role="tab" aria-selected="${p.id === current}" class="unit-pill${p.id === current ? ' active' : ''}" data-fid="${p.id}" style="--pill-color:${p.color}">
        <span class="u-dot" aria-hidden="true"></span>
        <span>${p.label}</span>
      </button>
    `).join('');

    container.querySelectorAll('.unit-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        HCM.AUDIO.playPop();
        const id = btn.getAttribute('data-fid');
        onSelect(id);
        renderFilterPills(container, id, onSelect);
      });
    });
  }

  function renderFlashcardView() {
    els.toggleViBtn.textContent = fcShowVi ? '👁️ Hiện nghĩa Việt' : '🙈 Ẩn nghĩa Việt';
    els.toggleViBtn.classList.toggle('active-on', fcShowVi);
    els.toggleViBtn.setAttribute('aria-pressed', String(fcShowVi));
    HCM.GAMES.renderFlashcards(els.fcGrid, els.fcUnitBanner, fcFilter, fcShowVi);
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
    const name = HCM.STORAGE.getChildName();
    els.stickersTotalStars.textContent = st.stars;
    if (els.parentCurrentName) els.parentCurrentName.textContent = name;
    updateShareLinkPreview();
    els.stickersGrid.innerHTML = HCM.DATA.STICKERS.map(s => {
      const unlocked = st.unlockedStickers.includes(s.id);
      return `
        <div class="sticker-card${unlocked ? ' unlocked' : ' locked'}">
          <div class="sticker-svg-wrap">${HCM.getStickerSvg(s.icon, s.color)}</div>
          <h4>${unlocked ? s.name : '???'}</h4>
          <p>${s.desc}</p>
        </div>
      `;
    }).join('');

    const mastered = HCM.STORAGE.getMasteredWordCount();
    const best = st.bestExamScore !== null ? `${st.bestExamScore.toFixed(1)}/10` : 'Chưa thi';
    els.parentStatsRow.innerHTML = `
      <span class="p-stat-chip">🎮 Lượt chơi: ${st.gamesPlayed}</span>
      <span class="p-stat-chip">📚 Từ đã trả lời đúng: ${mastered}/32</span>
      <span class="p-stat-chip">🏆 Điểm thi thử cao nhất: ${best}</span>
      <span class="p-stat-chip">🌟 Sticker: ${st.unlockedStickers.length}/${HCM.DATA.STICKERS.length}</span>
    `;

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
  function launchConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = els.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#f43f5e', '#f59e0b', '#22c55e', '#38bdf8', '#a855f7', '#fbbf24'];
    const particles = Array.from({ length: 90 }, () => ({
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
      if (frames < 140) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  // Build Game UI adapter passed into HCM.GAMES
  const gameUI = {
    get stage() { return els.gameStage; },
    setHeader(modeId, meta) {
      els.gameTitle.textContent = `${meta.icon} ${meta.title}`;
      els.gameSubtitle.textContent = `${meta.subtitle} • ${HCM.DATA.getFilterLabel(activeFilter)}`;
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
        ${opts.isExam ? `<div class="exam-cert-badge">🎓 GIẤY KHEN THI THỬ HK1 • BÉ ${escapeHtml(upperName)}</div>` : ''}
        <h2 id="result-title" style="margin:4px 0;font-family:var(--font-display);font-size:1.7rem;">${escapeHtml(opts.title)}</h2>
        <div class="result-score-big">${escapeHtml(opts.scoreText)}</div>
        ${opts.subText ? `<div style="font-weight:800;color:var(--ink-muted);">${escapeHtml(opts.subText)}</div>` : ''}
        <div class="result-stars-earned">+${escapeHtml(opts.starsEarned)} ⭐ vào bộ sưu tập!</div>
        ${wrongHtml}
        <div class="result-actions">
          ${opts.practiceWrong ? `<button type="button" class="btn-check-green" id="btn-res-fix">🎯 Ôn lại các từ sai</button>` : ''}
          <button type="button" class="btn-primary" id="btn-res-replay">🔄 Chơi lại</button>
          <button type="button" class="btn-soft-pill" id="btn-res-home">🏠 Về trang chủ</button>
        </div>
      `;
      els.resultOverlay.classList.remove('hidden');

      els.resultContent.querySelector('#btn-res-replay').addEventListener('click', () => {
        els.resultOverlay.classList.add('hidden');
        if (opts.replay) opts.replay();
      });
      els.resultContent.querySelector('#btn-res-home').addEventListener('click', () => {
        els.resultOverlay.classList.add('hidden');
        showView('home');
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

  function launchMode(modeId) {
    HCM.AUDIO.playPop();
    showView('game');
    HCM.GAMES.startGame(gameUI, modeId, activeFilter);
  }

  function init() {
    cacheDom();
    els.brandCloudIcon.innerHTML = HCM.getMascot('happy');
    els.homeMascot.innerHTML = HCM.getMascot('cheering');
    els.gameMascot.innerHTML = HCM.getMascot('idle');

    refreshHeader();
    refreshHomeStats();
    applyChildNameUI();

    renderFilterPills(els.unitFilterBar, activeFilter, (id) => {
      activeFilter = id;
      els.activeFilterHint.textContent = `Đang chọn: ${HCM.DATA.getFilterLabel(id)}`;
    });

    // Navigation bindings
    document.getElementById('btn-brand').addEventListener('click', () => showView('home'));
    document.querySelectorAll('[data-go-home]').forEach(b => b.addEventListener('click', () => showView('home')));
    document.getElementById('btn-open-stickers').addEventListener('click', () => showView('stickers'));
    document.getElementById('btn-open-flashcards').addEventListener('click', () => {
      fcFilter = activeFilter;
      showView('flashcards');
    });
    document.getElementById('btn-start-exam').addEventListener('click', () => launchMode('mock-exam'));

    document.querySelectorAll('[data-mode]').forEach(card => {
      card.addEventListener('click', () => {
        launchMode(card.getAttribute('data-mode'));
      });
    });

    els.btnNext.addEventListener('click', () => {
      HCM.AUDIO.playPop();
      if (typeof nextHandler === 'function') nextHandler();
    });

    els.toggleViBtn.addEventListener('click', () => {
      fcShowVi = !fcShowVi;
      HCM.AUDIO.playPop();
      renderFlashcardView();
    });

    els.speedBtn.addEventListener('click', () => {
      const cur = HCM.STORAGE.getSettings().slowSpeech !== false;
      HCM.STORAGE.updateSettings({ slowSpeech: !cur });
      refreshHeader();
      HCM.AUDIO.playPop();
      HCM.AUDIO.speak("Hello! Let's learn English!");
    });

    els.muteBtn.addEventListener('click', () => {
      const cur = !!HCM.STORAGE.getSettings().muted;
      HCM.STORAGE.updateSettings({ muted: !cur });
      refreshHeader();
      if (cur) HCM.AUDIO.playPop();
    });

    // Rename child modal
    els.btnOpenNameModal.addEventListener('click', openNameModal);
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
      els.confirmOverlay.classList.remove('hidden');
    });
    document.getElementById('btn-confirm-cancel').addEventListener('click', () => {
      els.confirmOverlay.classList.add('hidden');
    });
    document.getElementById('btn-confirm-yes').addEventListener('click', () => {
      HCM.STORAGE.resetAll();
      els.confirmOverlay.classList.add('hidden');
      refreshHeader();
      refreshHomeStats();
      renderStickersView();
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
