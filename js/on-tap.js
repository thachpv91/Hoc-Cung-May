/* Trang ôn tập bổ sung: đề giữa kì, cuối kì và bài luyện theo dạng.
   Vào từ trang môn bằng ?bo=<mã bộ>&kieu=thi|luyen thì làm ngay bộ đó, xong về lại trang môn.
   Mở thẳng on-tap.html thì có danh sách đủ cả Toán và Tiếng Việt.
   Dữ liệu: noi-dung-bo-sung/bo-sung.js (do tools/soan_bo_sung.py sinh ra). */
(function () {
  const DS = window.BO_SUNG || [];
  const KHOA = 'hcm_bo_sung_v1';
  const goc = document.getElementById('ot');
  const NHOM = [['dang', 'Luyện theo dạng bài'], ['gk1', 'Đề giữa học kì 1'], ['ck1', 'Đề cuối học kì 1'], ['nangcao', 'Thử thách thêm']];
  const MON = { toan: 'Toán', tv: 'Tiếng Việt' };
  const TRANG = { toan: 'toan.html', tv: 'tieng-viet.html' };
  const HO_SO = { toan: 'math', tv: 'vietnamese' };
  const BAI_CUOI = { toan: 20, tv: 83 };
  const HINH = {
    tron: '<circle cx="24" cy="24" r="19"/>', vuong: '<rect x="6" y="6" width="36" height="36"/>',
    tamgiac: '<path d="M24 5 44 42H4Z"/>', chunhat: '<rect x="2" y="12" width="44" height="24"/>',
    lapphuong: '<path d="M6 16h26v26H6Zl10-10h26L32 16M32 42l10-10V6"/>',
    hop: '<path d="M2 22h34v18H2Zl9-9h35l-10 9M36 40l10-9V13"/>'
  };
  const TEN_HINH = { tron: 'hình tròn', vuong: 'hình vuông', tamgiac: 'hình tam giác', chunhat: 'hình chữ nhật', lapphuong: 'khối lập phương', hop: 'khối hộp chữ nhật' };

  const thamSo = new URLSearchParams(location.search);
  const boVao = DS.find((b) => b.ma === thamSo.get('bo')) || null;
  const laDe = (b) => b.nhom === 'gk1' || b.nhom === 'ck1';

  let luu = {};
  try { luu = JSON.parse(localStorage.getItem(KHOA)) || {}; } catch (_e) { /* không lưu được thì vẫn làm bài */ }
  luu.diem = luu.diem || {}; luu.bai = luu.bai || {};
  if (!MON[luu.mon]) luu.mon = 'toan';
  const ghi = () => { try { localStorage.setItem(KHOA, JSON.stringify(luu)); } catch (_e) { /* như trên */ } };

  const el = (the, lop, chu) => { const x = document.createElement(the); if (lop) x.className = lop; if (chu != null) x.textContent = chu; return x; };
  const nut = (lop, chu, bam) => { const x = el('button', lop, chu); x.type = 'button'; x.onclick = bam; return x; };
  const xao = (ds) => { const a = ds.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const xaoKhac = (ds) => { let a = xao(ds); for (let n = 0; n < 9 && a.every((x, i) => x === ds[i]); n++) a = xao(ds); return a; };
  const giong = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

  const svg = (ten) => '<svg viewBox="0 0 48 48" role="img" aria-label="' + TEN_HINH[ten] + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round">' + HINH[ten] + '</svg>';
  // Chữ có thể lẫn tên hình, ví dụ "Khối lập phương [lapphuong]"
  const chuHinh = (o, chu) => chu.split(/(\[[a-z]+\])/).forEach((p) => {
    const ten = p.slice(1, -1);
    if (p[0] === '[' && HINH[ten]) { const s = el('span', 'ot-hinhnho'); s.innerHTML = svg(ten); o.append(s); } else if (p) o.append(p);
  });

  /* ---------- Chọn bộ ---------- */
  function trangChon() {
    if (boVao) { location.replace(TRANG[boVao.mon] + '#' + (laDe(boVao) ? 'thi' : 'on')); return; }
    const m = luu.mon;
    goc.replaceChildren();
    const dau = el('div', 'ot-top');
    const ve = el('a', 'ot-back', '← Trang chủ'); ve.href = 'index.html';
    dau.append(ve, el('h1', '', 'Ôn tập cùng Mây'));
    const mon = el('div', 'ot-mon');
    Object.keys(MON).forEach((k) => {
      const b = nut('', MON[k], () => { luu.mon = k; ghi(); trangChon(); });
      b.setAttribute('aria-pressed', k === m); mon.append(b);
    });
    const loc = el('label', 'ot-loc', 'Ở lớp đang học đến');
    const chon = el('select');
    chon.append(new Option('Hiện tất cả', 0));
    for (let i = 1; i <= BAI_CUOI[m]; i++) chon.append(new Option('Bài ' + i, i));
    chon.value = luu.bai[m] || 0;
    chon.onchange = () => { luu.bai[m] = +chon.value; ghi(); trangChon(); };
    loc.append(chon);
    goc.append(dau, mon, loc);

    const toi = luu.bai[m] || 0;
    const hop = DS.filter((b) => b.mon === m && (!toi || b.bai <= toi));
    NHOM.forEach(([ma, ten]) => {
      let ds = hop.filter((b) => b.nhom === ma);
      if (!ds.length) return;
      // Bộ ôn đúng bài đang học lên đầu
      if (toi) ds = ds.slice().sort((a, b) => ((b.on || []).includes(toi) - (a.on || []).includes(toi)));
      goc.append(el('h2', '', ten));
      const luoi = el('div', 'ot-ds');
      ds.forEach((b) => {
        const t = nut('ot-bo', null, () => moBo(b));
        t.append(el('strong', '', b.ten), el('span', '', b.cau.length + ' câu' + (b.on ? ' · Bài ' + b.on.join(', ') : '')));
        if (luu.diem[b.ma] != null) t.append(el('span', 'ot-diem', 'Cao nhất: ' + luu.diem[b.ma] + '/10'));
        luoi.append(t);
      });
      goc.append(luoi);
    });
    if (!hop.length) goc.append(el('p', 'ot-trong', 'Chưa có bộ nào vừa với bài này. Chọn bài xa hơn hoặc "Hiện tất cả".'));
    scrollTo(0, 0);
  }

  function moBo(b) {
    if (b.nhom === 'dang' || b.nhom === 'nangcao') return lamBai(b, b.cau, false);
    goc.replaceChildren();
    const dau = el('div', 'ot-top'); dau.append(nut('ot-back', '← Chọn đề', trangChon), el('h1', '', b.ten));
    const the = el('div', 'ot-the ot-kq');
    the.append(el('p', 'ot-de', 'Bé muốn làm thế nào?'));
    const n = el('div', 'ot-nut');
    n.append(nut('ot-chinh', 'Thi, làm hết rồi chấm', () => lamBai(b, b.cau, true)), nut('ot-phu', 'Luyện, xem giải từng câu', () => lamBai(b, b.cau, false)));
    the.append(n); goc.append(dau, the);
  }

  /* ---------- Hình ---------- */
  function veHinh(hinh) {
    const k = el('div', 'ot-hinh');
    hinh.forEach((nhom) => {
      const g = el('div', 'ot-nhom');
      nhom.forEach(([v, n, bo]) => {
        for (let i = 0; i < n; i++) {
          const s = el('span', i >= n - bo ? 'ot-gach' : '');
          if (v[0] === '[') {
            const ten = v.slice(1, -1);
            s.innerHTML = svg(ten);
          } else s.textContent = v;
          g.append(s);
        }
      });
      k.append(g);
    });
    return k;
  }

  /* ---------- Từng dạng trả lời: trả về { du(), dung(), khoa(hiện đáp án) } ---------- */
  const DANG = {
    a(c, o, doi) {
      const nhieu = c.dung.length > 1, chon = new Set(), luoi = el('div', 'ot-chon');
      const nutDs = c.chon.map((t, i) => {
        const b = nut('ot-o', null, () => {
          if (nhieu) chon.has(i) ? chon.delete(i) : chon.add(i); else { chon.clear(); chon.add(i); }
          nutDs.forEach((x, j) => x.setAttribute('aria-pressed', chon.has(j))); doi();
        });
        chuHinh(b, t); b.setAttribute('aria-pressed', false); return b;
      });
      // Số và Đúng/Sai giữ thứ tự; phương án chữ thì xáo để đáp án không luôn đứng một chỗ
      luoi.append(...(c.giu || c.chon.every((t) => /^\d+$/.test(t)) ? nutDs : xao(nutDs)));
      if (nhieu) o.append(el('p', 'ot-trong', 'Có nhiều hơn một đáp án đúng.'));
      o.append(luoi);
      return {
        du: () => chon.size > 0, dung: () => chon.size === c.dung.length && c.dung.every((i) => chon.has(i)),
        khoa: () => nutDs.forEach((b, i) => { b.disabled = true; b.classList.add(c.dung.includes(i) ? 'dung' : chon.has(i) ? 'sai' : 'x'); })
      };
    },
    ds(c, o, doi) { return DANG.a({ chon: ['Đúng', 'Sai'], dung: [c.dung ? 0 : 1], giu: true }, o, doi); },
    dien(c, o, doi) { return oTrong(c, o, doi, Array.from({ length: 10 }, (_, i) => String(i))); },
    dau(c, o, doi) { return oTrong(c, o, doi, ['>', '<', '=']); },
    noi(c, o, doi) {
      const trai = c.cap.map((x) => x[0]), phai = xaoKhac(c.cap.map((x) => x[1])), ghep = {};
      const k = el('div', 'ot-noi'), cotT = el('div'), cotP = el('div'); let dang = null;
      const ve = () => {
        bT.forEach((b, i) => { b.replaceChildren(); if (i in ghep) b.append(el('small', '', i + 1)); chuHinh(b, trai[i]); b.classList.toggle('dang', dang === i); });
        bP.forEach((b, j) => { const i = Object.keys(ghep).find((x) => ghep[x] === j); b.replaceChildren(); if (i != null) b.append(el('small', '', +i + 1)); chuHinh(b, phai[j]); });
      };
      const bT = trai.map((_, i) => nut('ot-o', '', () => { dang = i; delete ghep[i]; ve(); doi(); }));
      const bP = phai.map((_, j) => nut('ot-o', '', () => {
        if (dang == null) return;
        Object.keys(ghep).forEach((x) => { if (ghep[x] === j) delete ghep[x]; });
        ghep[dang] = j; dang = trai.findIndex((_t, i) => !(i in ghep)); if (dang < 0) dang = null; ve(); doi();
      }));
      cotT.append(...bT); cotP.append(...bP); k.append(cotT, cotP);
      o.append(el('p', 'ot-trong', 'Bấm một ô bên trái, rồi bấm ô hợp với nó ở bên phải.'), k);
      dang = 0; ve();
      const ok = (i) => phai[ghep[i]] === c.cap[i][1];
      return {
        du: () => Object.keys(ghep).length === trai.length, dung: () => trai.every((_, i) => ok(i)),
        khoa: () => {
          dang = null; const truoc = trai.map((_, i) => ok(i));
          trai.forEach((_, i) => { ghep[i] = phai.indexOf(c.cap[i][1]); }); ve();
          bT.forEach((b, i) => { b.disabled = true; b.classList.add(truoc[i] ? 'dung' : 'sai'); });
          bP.forEach((b) => { b.disabled = true; b.classList.add('dung'); });
        }
      };
    },
    xep(c, o, doi) {
      const kho = xaoKhac(c.day), lay = [], khay = el('div', 'ot-khay'), duoi = el('div', 'ot-kho');
      const ve = () => {
        khay.replaceChildren(...lay.map((x) => nut('ot-o dang', x, () => { lay.splice(lay.indexOf(x), 1); ve(); doi(); })));
        duoi.replaceChildren(...kho.filter((x) => !lay.includes(x)).map((x) => nut('ot-o', x, () => { lay.push(x); ve(); doi(); })));
      };
      o.append(el('p', 'ot-trong', 'Bấm lần lượt theo thứ tự đúng. Bấm lại để bỏ ra.'), khay, duoi); ve();
      return {
        du: () => lay.length === c.day.length, dung: () => giong(lay, c.day),
        khoa: () => {
          const l = lay.slice();
          khay.replaceChildren(...c.day.map((x, i) => { const b = nut('ot-o ' + (l[i] === x ? 'dung' : 'sai'), x); b.disabled = true; return b; })); duoi.replaceChildren();
        }
      };
    }
  };

  function oTrong(c, o, doi, phim) {
    const k = el('div', 'ot-dong'), oDs = [], dap = []; let i = 0;
    const tro = (n) => { i = n; oDs.forEach((b, j) => b.classList.toggle('dang', j === n)); };
    c.dong.forEach((d) => {
      const h = el('div');
      d.split(/(\[[^\]]+\])/).forEach((p) => {
        if (p[0] !== '[') { if (p.trim()) h.append(el('span', '', p.trim())); return; }
        const n = oDs.length, b = nut('ot-o', '', () => tro(n));
        b.setAttribute('aria-label', 'Ô trống ' + (n + 1)); dap.push(p.slice(1, -1)); oDs.push(b); h.append(b);
      });
      k.append(h);
    });
    const so = phim.length > 3, pp = el('div', 'ot-phim');
    const sangO = () => { const t = oDs.findIndex((b) => !b.textContent); if (t >= 0) tro(t); };
    phim.forEach((p) => pp.append(nut('', p, () => {
      const b = oDs[i], cu = b.textContent;
      // Số hai chữ số: gõ tiếp vào ô còn dở
      b.textContent = so && cu && cu.length < dap[i].length && cu !== '0' ? cu + p : p;
      if (b.textContent.length >= dap[i].length) sangO();
      doi();
    })));
    pp.append(nut('', '⌫', () => { oDs[i].textContent = ''; doi(); }));
    pp.lastChild.setAttribute('aria-label', 'Xoá');
    o.append(k, pp); tro(0);
    return {
      du: () => oDs.every((b) => b.textContent), dung: () => oDs.every((b, j) => b.textContent === dap[j]),
      khoa: () => { pp.remove(); oDs.forEach((b, j) => { b.disabled = true; b.classList.remove('dang'); b.classList.add(b.textContent === dap[j] ? 'dung' : 'sai'); b.textContent = dap[j]; }); }
    };
  }

  /* ---------- Làm bài ---------- */
  function theCau(c, so) {
    const the = el('section', 'ot-the');
    the.append(el('p', 'ot-de', (so ? 'Câu ' + so + '. ' : '') + c.de));
    if (c.doc) the.append(el('p', 'ot-doc', c.doc));
    if (c.hinh) the.append(veHinh(c.hinh));
    return the;
  }

  function hopLoi(lop, tieuDe, giai) {
    const h = el('div', 'ot-loi ' + lop); h.setAttribute('role', 'status');
    h.append(el('strong', '', tieuDe)); if (giai) h.append(el('p', '', giai));
    return h;
  }

  function lamBai(b, cau, thi) {
    let n = 0; const kq = [];
    function hien() {
      const c = cau[n]; let sai = 0, loi = null;
      goc.replaceChildren();
      const dau = el('div', 'ot-top'), tien = el('div', 'ot-tien'), i = el('i');
      i.style.width = (n / cau.length * 100) + '%'; tien.append(i);
      dau.append(nut('ot-back', '✕ Thoát', () => { if (!n || confirm('Bé muốn dừng làm bài? Bài đang làm sẽ không được lưu.')) trangChon(); }), tien, el('strong', '', (n + 1) + '/' + cau.length));
      const the = theCau(c), vung = el('div'), chan = el('div', 'ot-nut');
      the.append(vung); goc.append(dau, the, chan);
      const cuoi = n === cau.length - 1;
      const sang = () => { if (cuoi) ketQua(b, cau, kq, thi); else { n++; hien(); } };
      const chinh = nut('ot-chinh', thi ? (cuoi ? 'Nộp bài' : 'Câu tiếp') : 'Kiểm tra', () => {
        const dung = d.dung();
        if (thi) { kq[n] = dung; return sang(); }
        if (loi) loi.remove();
        if (!dung && ++sai < 2) { the.append(loi = hopLoi('lai', 'Chưa đúng, bé thử lại nhé!')); return; }
        kq[n] = dung && !sai;
        d.khoa(); the.append(hopLoi(dung ? 'tot' : 'sai', dung ? 'Đúng rồi!' : 'Cùng xem cách làm nhé', c.giai));
        chan.replaceChildren(nut('ot-chinh', cuoi ? 'Xem kết quả' : 'Câu tiếp', sang)); chan.firstChild.focus();
      });
      chinh.disabled = true;
      const d = DANG[c.loai](c, vung, () => { chinh.disabled = !d.du(); if (loi) { loi.remove(); loi = null; } });
      chan.append(chinh); scrollTo(0, 0);
    }
    hien();
  }

  function ketQua(b, cau, kq, thi) {
    const dung = kq.filter(Boolean).length, diem = Math.round(dung / cau.length * 10);
    // Điểm của đề chỉ tính khi làm ở chế độ thi
    const tron = cau === b.cau;
    if (tron && (thi || !laDe(b))) { luu.diem[b.ma] = Math.max(luu.diem[b.ma] || 0, diem); ghi(); }
    goc.replaceChildren();
    const dau = el('div', 'ot-top'); dau.append(nut('ot-back', '← Chọn bộ khác', trangChon), el('h1', '', b.ten));
    const the = el('div', 'ot-the ot-kq');
    the.append(el('b', '', diem + '/10'), el('p', 'ot-de', dung === cau.length ? 'Đúng hết! Giỏi quá!' : 'Bé làm đúng ngay ' + dung + ' trong ' + cau.length + ' câu.'));
    const kind = !tron ? 'partial' : thi ? 'exam' : laDe(b) ? 'partial' : 'practice';
    const thuong = HCM.STORAGE.completeRound(HO_SO[b.mon], { kind, id: b.ma, stars: dung, score10: diem });
    if (thuong.earned) the.append(el('p', 'ot-sao', '+' + thuong.earned + ' ⭐'));
    HCM.toastStickers(thuong.newlyUnlocked);
    if (dung === cau.length) HCM.launchConfetti();
    const saiDs = cau.filter((_, i) => !kq[i]), n = el('div', 'ot-nut');
    if (saiDs.length) n.append(nut('ot-chinh', 'Luyện lại câu sai', () => lamBai(b, saiDs, false)));
    n.append(nut('ot-phu', 'Làm lại cả bộ', () => moBo(b)));
    the.append(n); goc.append(dau, the);
    if (saiDs.length) {
      goc.append(el('h2', '', 'Các câu cần xem lại'));
      cau.forEach((c, i) => {
        if (kq[i]) return;
        const t = theCau(c, i + 1), v = el('div'); t.classList.add('ot-xem'); t.append(v);
        const lam = DANG[c.loai](c, v, () => {}); lam.khoa();
        v.querySelectorAll('.sai').forEach((x) => x.classList.replace('sai', 'dung'));
        v.querySelectorAll('p.ot-trong').forEach((x) => x.remove());
        t.append(hopLoi('lai', 'Cách làm', c.giai)); goc.append(t);
      });
    }
    scrollTo(0, 0);
  }

  if (!boVao) trangChon();
  else {
    HCM.STORAGE.updateSettings({ lastSubject: HO_SO[boVao.mon] });
    if (laDe(boVao) && thamSo.get('kieu')) lamBai(boVao, boVao.cau, thamSo.get('kieu') === 'thi');
    else moBo(boVao);
  }
})();
