/* Góc Ba Mẹ: cho hay không cho bé xem cách làm ở trang Thử thách. Mặc định là cho. */
(() => {
  const KEY = 'hcm_thuthach_giai';
  const buttons = document.querySelectorAll('[data-tt-giai]');
  const read = () => {
    try { return localStorage.getItem(KEY) === 'off' ? 'off' : 'on'; } catch { return 'on'; }
  };
  const paint = value => buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ttGiai === value)));
  buttons.forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem(KEY, b.dataset.ttGiai); } catch { /* chế độ riêng tư: bỏ qua */ }
    paint(b.dataset.ttGiai);
  }));
  paint(read());
})();
