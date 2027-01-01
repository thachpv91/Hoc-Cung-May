/* Góc Ba Mẹ chung cho mọi môn (ba-me.html). ?ve= là trang để quay lại. */
(function () {
  const S = HCM.STORAGE;
  const { H, escapeHtml } = HCM.HINH;
  const $ = id => document.getElementById(id);
  const GIAI = 'hcm_thuthach_giai'; // js/thu-thach.js đọc khóa này, 'off' là tắt
  const BAI_HK1 = 20;
  const link = { trang: '', nangCao: '' };

  // Lựa chọn không nằm trong settings của hồ sơ
  const RIENG = {
    giai: {
      doc: () => { try { return localStorage.getItem(GIAI) === 'off' ? 'off' : 'on'; } catch (_e) { return 'on'; } },
      ghi: v => { try { localStorage.setItem(GIAI, v); } catch (_e) { /* chế độ riêng tư */ } }
    },
    nguon: { doc: S.getChallengeSource, ghi: S.setChallengeSource },
    activeSemester: { doc: S.getSemester, ghi: v => S.updateSettings({ activeSemester: v }) }
  };
  const doc = khoa => RIENG[khoa] ? RIENG[khoa].doc() : S.getSettings()[khoa];
  const ghi = (khoa, v) => RIENG[khoa] ? RIENG[khoa].ghi(v) : S.updateSettings({ [khoa]: v === 'true' ? true : v === 'false' ? false : v });

  function diaChi() {
    // Trên web, trang chọn môn là thư mục gốc; mở bằng file:// thì cần tên file
    const goc = location.href.split(/[?#]/)[0].replace(/[^/]*$/, '');
    const trang = link.trang || (location.protocol === 'file:' ? 'index.html' : '');
    const q = new URLSearchParams();
    const ten = $('tang').value.replace(/\s+/g, ' ').trim();
    if (ten) q.set('ten', ten);
    if (link.nangCao) q.set('nangcao', '1');
    return goc + trang + (q.toString() ? '?' + q : '');
  }

  function veTiengAnh() {
    const st = S.getState();
    const hk = S.getSemester();
    const units = HCM.DATA.UNITS.filter(u => hk === 'all' || u.semester === hk).map(u => ({ u, p: S.getUnitProgress(u.num) }));
    const tong = k => units.reduce((n, x) => n + x.p[k], 0);
    $('so-lieu').innerHTML = `<span>Từ đã quen: ${tong('masteredWords')}/${tong('totalWords')}</span><span>Thi thử cao nhất: ${st.bestExamScore === null ? 'chưa thi' : st.bestExamScore.toFixed(1)}</span>`;
    $('unit').innerHTML = units.map(({ u, p }) => `<span>Unit ${u.num}: ${p.masteredWords}/${p.totalWords}</span>`).join('');
    const sai = S.getWeakWords();
    $('tu-sai').innerHTML = sai.length
      ? `<p>Các từ hay sai:</p><div class="chip">${sai.map(x => `<span class="sai">${escapeHtml(x.vocab.word)} (${escapeHtml(x.vocab.vi)}), sai ${x.wrong} lần</span>`).join('')}</div>`
      : '<p>Chưa có từ nào sai nhiều.</p>';
  }

  function ve() {
    document.querySelectorAll('[data-dat]').forEach(b => b.setAttribute('aria-pressed', String(String(doc(b.dataset.dat)) === b.dataset.v)));
    document.querySelectorAll('[data-link]').forEach(b => b.setAttribute('aria-pressed', String(link[b.dataset.link] === b.dataset.v)));
    document.querySelectorAll('[data-nang-cao]').forEach(e => { e.hidden = !S.getSettings().advancedMath; });
    // Ôn tập Toán mới có học kỳ 1
    $('dong-bai').hidden = S.getSemester() !== 'hk1';
    $('lk').value = diaChi();
    veTiengAnh();
  }

  $('lui').innerHTML = H.lui;
  $('lui').href = HCM.backPage();
  $('ten').value = S.getChildName();
  $('bai').innerHTML = '<option value="0">Chưa chọn</option>' + Array.from({ length: BAI_HK1 }, (_, i) => `<option value="${i + 1}">Bài ${i + 1}</option>`).join('');
  $('bai').value = S.getSettings().mathLesson <= BAI_HK1 ? S.getSettings().mathLesson : 0;

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.dat) { ghi(b.dataset.dat, b.dataset.v); ve(); }
    if (b.dataset.link) { link[b.dataset.link] = b.dataset.v; $('bao').textContent = ''; ve(); }
  });
  $('ten').addEventListener('change', () => { $('ten').value = S.setChildName($('ten').value); });
  $('bai').addEventListener('change', () => S.updateSettings({ mathLesson: Number($('bai').value) }));
  $('tang').addEventListener('input', () => { $('bao').textContent = ''; ve(); });

  $('lk').addEventListener('focus', () => $('lk').select());
  $('chep').addEventListener('click', () => {
    const xong = () => { $('bao').textContent = 'Đã sao chép.'; };
    const tay = () => {
      $('lk').select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_e) { /* trình duyệt chặn */ }
      if (ok) xong(); else $('bao').textContent = 'Giữ vào ô link để sao chép.';
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText($('lk').value).then(xong, tay);
    else tay();
  });

  const hop = $('hop');
  $('xoa').addEventListener('click', () => { $('xoa-nhom').checked = false; hop.showModal(); });
  $('thoi').addEventListener('click', () => hop.close());
  hop.addEventListener('click', e => { if (e.target === hop) hop.close(); });
  $('xoa-that').addEventListener('click', () => {
    S.resetAll({ clearCustomGroups: $('xoa-nhom').checked });
    hop.close();
    ve();
  });
  ve();
})();
