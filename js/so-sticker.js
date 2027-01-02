/* Sổ Sticker chung (sticker.html), mỗi môn một phần. ?ve= là trang để quay lại. */
(function () {
  const PAGES = [['common', 'Chung'], ['english', 'Tiếng Anh'], ['math', 'Toán'], ['vietnamese', 'Tiếng Việt']];
  const { H } = HCM.HINH;
  const $ = id => document.getElementById(id);
  const st = HCM.STORAGE.getState();
  const list = HCM.visibleStickers();
  const isOpen = s => st.unlockedStickers.includes(s.id);
  const big = $('sticker-big');
  let current = null;
  let opener = null;

  HCM.TRACK.init();
  $('lui').innerHTML = H.lui;
  $('lui').href = HCM.backPage();
  $('tieu-de').textContent = `Sticker của ${HCM.STORAGE.getChildName()}`;
  $('sao').innerHTML = `${H.sao}<span>${st.stars}</span>`;
  $('so').innerHTML = PAGES.map(([id, label]) => `<h2>${label}</h2><div class="stickers-grid">${list.map((s, i) => s.page !== id ? '' : `
    <button type="button" class="sticker-card ${isOpen(s) ? 'unlocked' : 'locked'}" data-sticker="${i}">
      <span class="sticker-svg-wrap">${HCM.getStickerSvg(s.icon, s.color)}</span>
      <h4>${isOpen(s) ? s.name : '???'}</h4>
      <p>${s.desc}</p>
    </button>`).join('')}</div>`).join('');

  function hint(s) {
    const need = /^stars_(\d+)$/.exec(s.id);
    const left = need ? Number(need[1]) - st.stars : 0;
    return left > 0 ? `Cần thêm ${left} sao nữa nhé!` : `${s.desc} để mở khóa nhé!`;
  }

  function animate(name) {
    big.classList.remove('sticker-big-bounce', 'sticker-spin-jump', 'sticker-shake');
    void big.offsetWidth;
    big.classList.add(name);
  }

  function show(index) {
    current = (index + list.length) % list.length;
    const s = list[current];
    const open = isOpen(s);
    big.innerHTML = HCM.getStickerSvg(s.icon, s.color);
    big.classList.toggle('locked', !open);
    big.setAttribute('aria-label', open ? `Chạm để sticker ${s.name} nhảy` : 'Sticker chưa mở khóa');
    $('sticker-sunburst').classList.toggle('hidden', !open);
    $('sticker-modal-name').textContent = open ? s.name : 'Chưa mở khóa';
    $('sticker-modal-desc').textContent = open ? s.desc : `Bé Mây nhắn: ${hint(s)}`;
    $('sticker-modal-pos').textContent = `${current + 1} / ${list.length}`;
    animate(open ? 'sticker-big-bounce' : 'sticker-shake');
    if (open) {
      HCM.AUDIO.playFanfare();
      HCM.launchConfetti(36);
    } else HCM.AUDIO.playWrong();
    HCM.TRACK.event('sticker_inspect', { sticker_id: s.id, unlocked: open });
  }

  function close() {
    current = null;
    $('sticker-overlay').classList.add('hidden');
    if (opener) opener.focus();
  }

  $('so').addEventListener('click', e => {
    const card = e.target.closest('[data-sticker]');
    if (!card) return;
    opener = card;
    $('sticker-overlay').classList.remove('hidden');
    show(Number(card.dataset.sticker));
    $('btn-sticker-close').focus();
  });
  big.addEventListener('click', () => {
    animate(big.classList.contains('locked') ? 'sticker-shake' : 'sticker-spin-jump');
    HCM.AUDIO.playPop();
  });
  $('btn-sticker-prev').addEventListener('click', () => show(current - 1));
  $('btn-sticker-next').addEventListener('click', () => show(current + 1));
  $('btn-sticker-close').addEventListener('click', close);
  $('sticker-overlay').addEventListener('click', e => { if (e.target === e.currentTarget) close(); });
  document.addEventListener('keydown', e => {
    if (current === null) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });
})();
