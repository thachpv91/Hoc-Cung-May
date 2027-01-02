/* Trang ôn tập bổ sung: đề giữa kì, cuối kì và bài luyện theo dạng.
   Vào từ trang môn bằng ?bo=<mã bộ>&kieu=thi|luyen thì làm ngay bộ đó, xong về lại trang môn.
   Mở thẳng on-tap.html thì có danh sách đủ cả Toán và Tiếng Việt.
   Dữ liệu: noi-dung-bo-sung/bo-sung.js (do tools/soan_bo_sung.py sinh ra). */
(function () {
  const DS = window.BO_SUNG || [];
  const KHOA = 'hcm_bo_sung_v1';
  const goc = document.getElementById('app');
  const NHOM = [['dang', 'Luyện theo dạng bài'], ['gk1', 'Đề giữa học kì 1'], ['ck1', 'Đề cuối học kì 1'], ['nangcao', 'Thử thách thêm']];
  const MON = { toan: 'Toán', tv: 'Tiếng Việt' };
  const TRANG = { toan: 'toan.html', tv: 'tieng-viet.html' };
  const MAU_MON = { toan: 'toan', tv: 'viet' };
  const HO_SO = { toan: 'math', tv: 'vietnamese' };
  const BAI_CUOI = { toan: 20, tv: 83 };
  // Hình to, mỗi loại một màu, nét giống các ô ở trang môn
  const HINH = {
    tron: '<circle cx="24" cy="24" r="20" fill="#e2604f"/>', vuong: '<rect x="6" y="6" width="36" height="36" rx="2" fill="#ffc83d"/>',
    tamgiac: '<path d="M24 5 45 43H3Z" fill="#3fb06d"/>', chunhat: '<rect x="2" y="12" width="44" height="25" rx="2" fill="#4c9fdb"/>',
    lapphuong: '<path d="M5 16h27v27H5Z" fill="#4c9fdb"/><path d="M5 16 16 5h27L32 16Z" fill="#a9d6f5"/><path d="M32 43 43 32V5L32 16Z" fill="#1a78bf"/>',
    hop: '<path d="M2 21h34v19H2Z" fill="#ffc83d"/><path d="M2 21 11 12h35l-10 9Z" fill="#ffe9a8"/><path d="M36 40 46 31V12l-10 9Z" fill="#dea31c"/>'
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

  const { H, MAY } = HCM.HINH;
  const DAU_KIEM = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 21 16 31 34 9" fill="none" stroke="#1f2d3d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const DAU_XOA = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 8H36V32H13L3 20Z" fill="none" stroke="#1f2d3d" stroke-width="3.500" stroke-linejoin="round"/><path d="M19 15 29 25M29 15 19 25" stroke="#1f2d3d" stroke-width="3.500" stroke-linecap="round"/></svg>';
  const MAU = ['#1a78bf', '#d9822b', '#2c9a57', '#a83a6c', '#6b57c8'];

  const el = (the, lop, chu) => { const x = document.createElement(the); if (lop) x.className = lop; if (chu != null) x.textContent = chu; return x; };
  const ve = (the, lop, html) => { const x = el(the, lop); x.innerHTML = html; return x; };
  const nut = (lop, chu, bam) => { const x = el('button', lop, chu); x.type = 'button'; x.onclick = bam; return x; };
  const nutHinh = (lop, hinh, ten, bam) => { const x = nut(lop, null, bam); x.innerHTML = hinh; x.setAttribute('aria-label', ten); return x; };
  const xao = (ds) => { const a = ds.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const xaoKhac = (ds) => { let a = xao(ds); for (let n = 0; n < 9 && a.every((x, i) => x === ds[i]); n++) a = xao(ds); return a; };
  const rung = (x) => { x.classList.remove('rung'); void x.offsetWidth; x.classList.add('rung'); };

  const svg = (ten) => '<svg viewBox="0 0 48 48" role="img" aria-label="' + TEN_HINH[ten] + '" stroke="#1f2d3d" stroke-width="2.500" stroke-linejoin="round">' + HINH[ten] + '</svg>';
  // Chữ có thể lẫn tên hình "[lapphuong]" và chỗ trống "…"
  const chuHinh = (o, chu) => { chu.split(/(\[[a-z]+\]|…)/).forEach((p) => {
    const ten = p.slice(1, -1);
    if (p === '…') o.append(ve('span', 'trong', '&nbsp;<span class="an">chỗ trống</span>'));
    else if (p[0] === '[' && HINH[ten]) o.append(ve('span', 'hinhnho', svg(ten))); else if (p) o.append(p);
  }); return o; };
  const doDai = (t) => [...t.replace(/\[[a-z]+\]/g, 'x')].length;

  const khung = (...ruot) => { goc.replaceChildren(...ruot); scrollTo(0, 0); };
  const thanhTren = (ve, giua) => { const h = el('header'); h.append(nutHinh('tron', H.lui, 'Quay lại', ve), giua); return h; };

  /* ---------- Chọn bộ ---------- */
  function trangChon() {
    if (boVao) { location.replace(TRANG[boVao.mon] + '#' + (laDe(boVao) ? 'thi' : 'on')); return; }
    const m = luu.mon; document.body.className = MAU_MON[m];
    const than = el('main'), loc = el('div', 'loc');
    Object.keys(MON).forEach((k) => {
      const b = nut('', MON[k], () => { luu.mon = k; ghi(); trangChon(); });
      b.setAttribute('aria-pressed', k === m); loc.append(b);
    });
    const nhan = el('label', '', 'Ở lớp đang học đến'), chon = el('select');
    chon.append(new Option('Hiện tất cả', 0));
    for (let i = 1; i <= BAI_CUOI[m]; i++) chon.append(new Option('Bài ' + i, i));
    chon.value = luu.bai[m] || 0;
    chon.onchange = () => { luu.bai[m] = +chon.value; ghi(); trangChon(); };
    nhan.append(chon); loc.append(nhan); than.append(loc);

    const toi = luu.bai[m] || 0;
    const hop = DS.filter((b) => b.mon === m && (!toi || b.bai <= toi));
    NHOM.forEach(([ma, ten]) => {
      let ds = hop.filter((b) => b.nhom === ma);
      if (!ds.length) return;
      // Bộ ôn đúng bài đang học lên đầu
      if (toi) ds = ds.slice().sort((a, b) => ((b.on || []).includes(toi) - (a.on || []).includes(toi)));
      const muc = el('section', 'chude'), luoi = el('div', 'bods');
      ds.forEach((b) => {
        const t = nut('', b.ten, () => moBo(b));
        t.append(el('small', '', b.cau.length + ' câu' + (b.on ? ' · Bài ' + b.on.join(', ') : '') + (luu.diem[b.ma] != null ? ' · Cao nhất ' + luu.diem[b.ma] + '/10' : '')));
        luoi.append(t);
      });
      muc.append(el('h2', '', ten), luoi); than.append(muc);
    });
    if (!hop.length) than.append(el('p', 'nho', 'Chưa có bộ nào vừa với bài này. Chọn bài xa hơn hoặc "Hiện tất cả".'));
    khung(thanhTren(() => { location.href = 'index.html'; }, el('h1', '', 'Ôn tập cùng Mây')), than);
  }

  function moBo(b) {
    document.body.className = MAU_MON[b.mon];
    if (!laDe(b)) return lamBai(b, b.cau, false);
    const k = el('main', 'cachlam');
    [['Thi', H.thi, 'Làm hết rồi chấm', true], ['Luyện', H.hieu, 'Xem giải từng câu', false]].forEach(([ten, hinh, phu, thi]) => {
      const n = nut('vat', null, () => lamBai(b, b.cau, thi));
      n.innerHTML = '<span class="hinh">' + hinh + '</span><span class="ten">' + ten + '</span><small>' + phu + '</small>'; k.append(n);
    });
    khung(thanhTren(trangChon, el('h1', '', b.ten)), k);
  }

  /* ---------- Hình ---------- */
  function veHinh(hinh) {
    const k = el('div', 'tranhve'), tong = hinh.reduce((s, g) => s + g.reduce((t, x) => t + x[1], 0), 0);
    k.style.setProperty('--co', tong === 1 ? 'clamp(6rem,23vh,13rem)' : tong <= 4 ? 'clamp(3.3rem,min(13vh,15vw),7.5rem)' : tong <= 10 ? 'clamp(2.4rem,min(8.5vh,9vw),5rem)' : 'clamp(2.1rem,5.6vh,3.1rem)');
    hinh.forEach((nhom) => {
      const g = el('div', 'nhom' + (nhom.reduce((t, x) => t + x[1], 0) > 5 ? ' nam' : ''));
      nhom.forEach(([v, n, bo]) => {
        for (let i = 0; i < n; i++) {
          const s = el('span', i >= n - bo ? 'gach' : '');
          if (v[0] === '[') s.innerHTML = svg(v.slice(1, -1)); else s.textContent = v;
          s.dataset.v = v; g.append(s);
        }
      });
      k.append(g);
    });
    return k;
  }

  /* ---------- Từng dạng trả lời. Trả về:
     du(): trả lời đủ chưa; dung(); lai(): sau lần sai đầu, giữ chỗ đúng, trả chỗ sai; khoa(): hiện đáp án ---------- */
  const DANG = {
    a(c, o, doi) {
      const nhieu = c.dung.length > 1, chon = new Set(), dai = Math.max(...c.chon.map(doDai)), n = c.chon.length;
      const kieu = dai <= 6 ? 'ngan' : dai <= 16 ? 'vua' : 'dai', luoi = el('div', 'chonds ' + kieu);
      luoi.style.setProperty('--cot', kieu === 'dai' ? (dai > 34 || n === 3 ? 1 : 2) : n > 4 ? 3 : n);
      luoi.style.setProperty('--n', n);
      luoi.style.setProperty('--cotnho', kieu === 'dai' ? 1 : n === 3 || n > 4 ? (dai <= 3 ? 3 : kieu === 'ngan' && n > 3 ? 2 : n === 3 ? 1 : 2) : 2);
      const nutDs = c.chon.map((t, i) => {
        const b = nut('the', null, () => {
          if (nhieu) chon.has(i) ? chon.delete(i) : chon.add(i); else { chon.clear(); chon.add(i); }
          nutDs.forEach((x, j) => x.setAttribute('aria-pressed', chon.has(j))); doi(!nhieu);
        });
        chuHinh(b, t); b.setAttribute('aria-pressed', false); return b;
      });
      // Số và Đúng/Sai giữ thứ tự; phương án chữ thì xáo để đáp án không luôn đứng một chỗ
      luoi.append(...(c.giu || c.chon.every((t) => /^\d+$/.test(t)) ? nutDs : xao(nutDs)));
      if (nhieu) o.append(el('p', 'nho', 'Có nhiều hơn một đáp án đúng.'));
      o.append(luoi);
      return {
        du: () => chon.size > 0, dung: () => chon.size === c.dung.length && c.dung.every((i) => chon.has(i)),
        lai: () => { [...chon].filter((i) => !c.dung.includes(i)).forEach((i) => { const b = nutDs[i]; b.setAttribute('aria-pressed', false); b.classList.add('sai'); rung(b); b.disabled = true; chon.delete(i); }); },
        khoa: () => nutDs.forEach((b, i) => { b.disabled = true; b.setAttribute('aria-pressed', false); b.classList.remove('sai'); b.classList.add(c.dung.includes(i) ? 'dung' : chon.has(i) ? 'sai' : 'x'); })
      };
    },
    ds(c, o, doi) { return DANG.a({ chon: ['Đúng', 'Sai'], dung: [c.dung ? 0 : 1], giu: true }, o, doi); },
    dien(c, o, doi) { return oTrong(c, o, doi, Array.from({ length: 10 }, (_, i) => String(i))); },
    dau(c, o, doi) { return oTrong(c, o, doi, ['>', '<', '=']); },
    noi(c, o, doi) {
      const trai = c.cap.map((x) => x[0]), phai = xaoKhac(c.cap.map((x) => x[1])), ghep = {};
      const k = el('div', 'noi' + (Math.max(...c.cap.flat().map(doDai)) <= 7 ? ' to1' : '')), cotT = el('div'), cotP = el('div'), day = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); let dang = 0;
      const mau = (b, i) => { b.classList.toggle('noiroi', i != null); if (i != null) b.style.setProperty('--m', MAU[i]); };
      const keDay = () => {
        const g = k.getBoundingClientRect();
        day.innerHTML = Object.keys(ghep).map((i) => {
          const a = bT[i].getBoundingClientRect(), b = bP[ghep[i]].getBoundingClientRect();
          const x1 = a.right - g.left, y1 = a.top + a.height / 2 - g.top, x2 = b.left - g.left, y2 = b.top + b.height / 2 - g.top, m = (x2 - x1) / 2;
          return '<path d="M' + x1 + ' ' + y1 + 'C' + (x1 + m) + ' ' + y1 + ' ' + (x2 - m) + ' ' + y2 + ' ' + x2 + ' ' + y2 + '" stroke="' + MAU[i] + '"/>';
        }).join('');
      };
      const capNhat = () => {
        bT.forEach((b, i) => { mau(b, i in ghep ? i : null); b.classList.toggle('dang', dang === i); });
        bP.forEach((b, j) => { const i = Object.keys(ghep).find((x) => ghep[x] === j); mau(b, i); });
        keDay();
      };
      const sangO = () => { dang = trai.findIndex((_t, i) => !(i in ghep)); if (dang < 0) dang = null; };
      const bT = trai.map((t, i) => chuHinh(nut('the', null, () => { dang = i; delete ghep[i]; capNhat(); doi(); }), t));
      const bP = phai.map((t, j) => chuHinh(nut('the', null, () => {
        if (dang == null) return;
        Object.keys(ghep).forEach((x) => { if (ghep[x] === j) delete ghep[x]; });
        ghep[dang] = j; sangO(); capNhat(); doi();
      }), t));
      cotT.append(...bT); cotP.append(...bP); k.append(cotT, cotP, day); o.append(k);
      new ResizeObserver(keDay).observe(k); capNhat();
      const ok = (i) => phai[ghep[i]] === c.cap[i][1];
      return {
        du: () => Object.keys(ghep).length === trai.length, dung: () => trai.every((_, i) => ok(i)),
        lai: () => { trai.forEach((_, i) => { if (!ok(i)) { rung(bT[i]); rung(bP[ghep[i]]); delete ghep[i]; } }); sangO(); capNhat(); },
        khoa: () => {
          dang = null;
          trai.forEach((_, i) => { ghep[i] = phai.indexOf(c.cap[i][1]); }); capNhat();
          [...bT, ...bP].forEach((b) => { b.disabled = true; });
        }
      };
    },
    xep(c, o, doi) {
      const kho = xaoKhac(c.day), lay = c.day.map(() => null), khay = el('div', 'khay'), duoi = el('div', 'kho');
      const rong = Math.min(9, Math.max(2.4, Math.max(...c.day.map((t) => t.length)) * .62 + 1)) + 'em';
      [khay, duoi].forEach((x) => x.style.setProperty('--rong', rong));
      const capNhat = () => {
        khay.replaceChildren(...lay.map((x, i) => x == null ? el('span', 'cho') : nut('manhghep', kho[x], () => { lay[i] = null; capNhat(); doi(); })));
        duoi.replaceChildren(...kho.map((x, j) => lay.includes(j) ? el('span', 'cho an2', x) : nut('manhghep', x, () => { lay[lay.indexOf(null)] = j; capNhat(); doi(); })));
      };
      const ok = (i) => kho[lay[i]] === c.day[i];
      o.append(khay, duoi); capNhat();
      return {
        du: () => !lay.includes(null), dung: () => c.day.every((_, i) => ok(i)),
        lai: () => { lay.forEach((_, i) => { if (!ok(i)) lay[i] = null; }); capNhat(); [...khay.querySelectorAll('.cho')].forEach(rung); },
        khoa: () => {
          khay.replaceChildren(...c.day.map((x) => { const b = nut('manhghep dung', x); b.disabled = true; return b; })); duoi.remove();
        }
      };
    }
  };

  function oTrong(c, o, doi, phim) {
    const k = el('div', 'cacdong'), oDs = [], dap = []; let i = 0;
    const tro = (n) => { i = n; oDs.forEach((b, j) => b.classList.toggle('dang', j === n)); };
    c.dong.forEach((d) => {
      const h = el('div');
      d.split(/(\[[^\]]+\])/).forEach((p) => {
        if (p[0] !== '[') { if (p.trim()) h.append(el('span', '', p.trim())); return; }
        const n = oDs.length, b = nut('otrong', '', () => tro(n));
        b.setAttribute('aria-label', 'Ô trống ' + (n + 1)); dap.push(p.slice(1, -1)); oDs.push(b); h.append(b);
      });
      k.append(h);
    });
    const so = phim.length > 3, pp = el('div', 'phim' + (so ? '' : ' ba'));
    const sangO = () => { const t = oDs.findIndex((b) => !b.textContent); if (t >= 0) tro(t); };
    phim.forEach((p) => pp.append(nut('', p, () => {
      const b = oDs[i], cu = b.textContent;
      // Số hai chữ số: gõ tiếp vào ô còn dở
      b.textContent = so && cu && cu.length < dap[i].length && cu !== '0' ? cu + p : p;
      if (b.textContent.length >= dap[i].length) sangO();
      doi();
    })));
    pp.append(nutHinh('xoa', DAU_XOA, 'Xoá', () => { oDs[i].textContent = ''; doi(); }));
    o.append(k, pp); tro(0);
    const ok = (b, j) => b.textContent === dap[j];
    return {
      du: () => oDs.every((b) => b.textContent), dung: () => oDs.every(ok),
      lai: () => { oDs.forEach((b, j) => { if (!ok(b, j)) { b.textContent = ''; rung(b); } }); sangO(); },
      khoa: () => { pp.remove(); oDs.forEach((b, j) => { b.disabled = true; b.classList.remove('dang'); b.classList.add('dung'); b.textContent = dap[j]; }); }
    };
  }

  /* ---------- Hình minh họa cách làm: máy tự dựng, chỉ khi chắc chắn khớp đáp án ---------- */
  const tinh = (s) => { const t = s.replace(/\s/g, ''); return /^\d+([+-]\d+)*$/.test(t) ? t.match(/[+-]?\d+/g).reduce((a, x) => a + +x, 0) : NaN; };
  const bi = (n, lop) => Array.from({ length: n }, () => '<i class="bi ' + lop + '"></i>').join('');
  function hangPhep(chu) {   // 5 + 3: năm viên xanh, ba viên vàng; 7 - 2: gạch hai viên cuối
    const m = chu.replace(/\s/g, '').match(/^(\d+)(?:([+-])(\d+))?$/); if (!m || +m[1] > 10) return null;
    const a = +m[1], b = +(m[3] || 0); if (m[2] === '-' && b > a) return null;
    return '<div><span>' + chu + '</span>' + (m[2] === '-' ? bi(a - b, '') + bi(b, 'bot') : bi(a, '') + bi(b, 'b')) + '</div>';
  }
  function minhHoa(c, the) {
    const dapSo = c.loai === 'a' && c.dung.length === 1 && /^\d+$/.test(c.chon[c.dung[0]]) ? +c.chon[c.dung[0]] : c.loai === 'dien' && c.dong.length === 1 && /^\[\d+\]$/.test(c.dong[0]) ? +c.dong[0].slice(1, -1) : null;
    // Đếm: đánh số lần lượt lên từng hình
    if (c.hinh && dapSo != null) {
      const con = [...the.querySelectorAll('.nhom>span:not(.gach)')];
      const ten = Object.keys(TEN_HINH).filter((t) => c.de.toLowerCase().includes(TEN_HINH[t].replace('khối hộp chữ nhật', 'hộp chữ nhật')));
      const dem = ten.length === 1 ? con.filter((s) => s.dataset.v === '[' + ten[0] + ']') : con;
      if (dem.length === dapSo && dapSo <= 12) dem.forEach((s, i) => { const b = el('b', '', i + 1); b.style.setProperty('--i', i); s.append(b); });
      return null;
    }
    if (c.hinh) return null;
    let html = '', lop = 'hang';
    if (c.loai === 'dau') html = c.dong.map((d) => { const v = d.split(/\[[^\]]+\]/).map((x) => hangPhep(x.trim())); return v.length === 2 && v[0] && v[1] ? v.join('') : ''; }).slice(0, 2).join('<hr style="width:100%;border:0;border-top:3px dotted var(--sh);margin:3px 0">');
    else if (c.loai === 'dien' && c.dong.length <= 2) html = c.dong.map((d) => { const p = d.replace(/[[\]]/g, '').split('='); return p.length === 2 && /[+-]/.test(p[0]) && tinh(p[0]) === +p[1] ? hangPhep(p[0].trim()) || '' : ''; }).join('');
    else if (c.loai === 'xep' && c.day.every((x) => /^\d+$/.test(x))) { lop = 'thapds'; html = thapDs(c.day.map(Number)); }
    else if (c.loai === 'a' && dapSo != null) {
      const so = (c.de.match(/\d+/g) || []).map(Number), phep = c.de.match(/\d+ [+-] \d+/g);
      if (/(lớn|bé) nhất/.test(c.de) && so.length > 2 && so.includes(dapSo) && !phep) { lop = 'thapds'; html = thapDs(so, dapSo); }
      else if (phep && phep.length === 1 && so.length === 2 && tinh(phep[0]) === dapSo) html = hangPhep(phep[0]) || '';
    }
    return html ? ve('div', 'minhhoa', lop === 'hang' ? '<div class="hang">' + html + '</div>' : html) : null;
  }
  const thapDs = (so, dap) => so.every((n) => n <= 10) ? so.map((n) => '<div class="thap' + (n === dap ? ' nhat' : '') + '">' + '<i></i>'.repeat(n) + '<span>' + n + '</span></div>').join('') : '';

  /* ---------- Làm bài ---------- */
  function theCau(c, so) {
    const t = [chuHinh(el('p', 'de', so ? 'Câu ' + so + '. ' : ''), c.de)], bai = el('div', 'bai');
    if (c.doc) bai.append(chuHinh(el('p', 'doan-doc'), c.doc));
    if (c.hinh) bai.append(veHinh(c.hinh));
    t.push(bai); return t;
  }
  // Tiếng Việt: điền luôn đáp án vào chỗ trống trong đề để bé thấy cả từ
  function dienDe(c, goc2) {
    const o = [...goc2.querySelectorAll('.de .trong,.doan-doc .trong')];
    if (o.length === 1 && c.loai === 'a' && c.dung.length === 1) { o[0].textContent = c.chon[c.dung[0]]; o[0].classList.add('day'); }
  }
  function mayNoi(lop, tieuDe, loi) {
    const h = ve('div', 'noiloi ' + lop, MAY), b = el('div', 'bong'); h.setAttribute('role', 'status');
    b.append(el('strong', '', tieuDe)); if (loi) b.append(el('span', '', loi)); h.append(b); return h;
  }
  const chamTien = (cau, kq, n, thi) => { const t = el('div', 'tien'); t.setAttribute('role', 'img'); t.setAttribute('aria-label', n < cau.length ? 'Câu ' + (n + 1) + ' trên ' + cau.length : 'Đúng ngay ' + kq.filter(Boolean).length + ' trên ' + cau.length + ' câu');
    cau.forEach((_, j) => t.append(el('i', j === n ? 'nay' : j > n ? '' : thi ? 'qua' : kq[j] ? 'co' : 'roi'))); return t; };

  function hoiDung(tiep) {
    const hop = document.getElementById('hop');
    hop.innerHTML = '<h2 id="hop-ten">Dừng làm bài?</h2><p>Bài đang làm sẽ không được lưu.</p><div class="nutds" style="margin-top:20px"></div>';
    hop.lastChild.append(nut('chinh', 'Làm tiếp', () => hop.close()), nut('', 'Dừng', () => { hop.close(); tiep(); }));
    hop.showModal();
  }

  function lamBai(b, cau, thi) {
    let n = 0; const kq = [];
    function hien() {
      const c = cau[n]; let sai = 0, xong = false;
      const cuoi = n === cau.length - 1, than = el('main', 'lam'), chan = el('div', 'chan');
      than.append(...theCau(c), chan);
      const bai = than.querySelector('.bai'), vung = el('div', 'bai'); vung.style.flex = 'none'; bai.append(vung);
      const sang = () => { if (cuoi) ketQua(b, cau, kq, thi); else { n++; hien(); } };
      const tiep = (bam) => nutHinh('tieptuc', H.choi.replace('<svg', '<svg class="di"'), cuoi ? 'Xem kết quả' : 'Câu tiếp', bam);
      const cham = () => {
        if (xong) return;
        const dung = d.dung();
        if (thi) { kq[n] = dung; return sang(); }
        if (!dung && ++sai < 2) { d.lai(); chinh.disabled = !d.du(); chan.replaceChildren(mayNoi('', 'Chưa đúng, bé thử lại nhé!'), ...(chamNgay ? [] : [chinh])); return; }
        xong = true; kq[n] = dung && !sai; d.khoa(); dienDe(c, than);
        goc.querySelector('.tien').replaceWith(chamTien(cau, kq, n, thi)); goc.querySelector('.tien .nay').className = kq[n] ? 'co' : 'roi';
        const mh = minhHoa(c, than); if (mh) vung.append(mh);
        const t = tiep(sang); chan.replaceChildren(mayNoi(dung ? 'tot' : 'hong', dung ? 'Đúng rồi!' : 'Đáp án đây rồi', c.giai), t); t.focus({ preventScroll: true });
      };
      // Luyện mà chỉ chọn một ô: chạm là chấm, khỏi bấm thêm
      const chamNgay = !thi && ((c.loai === 'a' && c.dung.length === 1) || c.loai === 'ds');
      const chinh = thi ? tiep(cham) : nutHinh('tieptuc kiem', DAU_KIEM, 'Kiểm tra', cham);
      chinh.disabled = true;
      const d = DANG[c.loai](c, vung, (chonXong) => { chinh.disabled = !d.du(); if (chonXong && chamNgay) cham(); });
      if (!chamNgay) chan.append(chinh);
      khung(thanhTren(() => { if (n || sai || xong) hoiDung(trangChon); else trangChon(); }, chamTien(cau, kq, n, thi)), than);
    }
    hien();
  }

  function ketQua(b, cau, kq, thi) {
    const dung = kq.filter(Boolean).length, diem = Math.round(dung / cau.length * 10);
    // Điểm của đề chỉ tính khi làm ở chế độ thi
    const tron = cau === b.cau;
    if (tron && (thi || !laDe(b))) { luu.diem[b.ma] = Math.max(luu.diem[b.ma] || 0, diem); ghi(); }
    const kind = !tron ? 'partial' : thi ? 'exam' : laDe(b) ? 'partial' : 'practice';
    const thuong = HCM.STORAGE.completeRound(HO_SO[b.mon], { kind, id: b.ma, stars: dung, score10: diem });
    const het = ve('main', 'het', MAY), hang = el('div', 'hangdiem'), nutDs = el('div', 'nutds');
    het.append(chamTien(cau, kq, cau.length, false));
    const o = el('div', 'diemto', diem); o.setAttribute('aria-label', diem + ' điểm'); hang.append(o);
    if (thuong.earned) hang.append(ve('p', 'duoc', '+' + thuong.earned + ' ' + H.sao));
    const saiDs = cau.filter((_, i) => !kq[i]);
    if (saiDs.length) nutDs.append(nut('chinh', 'Luyện lại câu sai', () => lamBai(b, saiDs, false)));
    nutDs.append(nut('', 'Làm lại cả bộ', () => moBo(b)), nut(saiDs.length ? '' : 'chinh', 'Xong', trangChon));
    het.append(hang, el('p', 'de', dung === cau.length ? 'Đúng hết! Giỏi quá!' : 'Bé làm đúng ngay ' + dung + ' trong ' + cau.length + ' câu.'), nutDs);
    const ruot = [thanhTren(trangChon, el('h1', '', b.ten)), het];
    if (saiDs.length) {
      const xem = el('div', 'xemlai'); xem.append(el('h2', '', 'Các câu cần xem lại'));
      cau.forEach((c, i) => {
        if (kq[i]) return;
        const t = el('section'), v = el('div', 'bai'); t.append(...theCau(c, i + 1)); t.querySelector('.bai').append(v);
        DANG[c.loai](c, v, () => {}).khoa(); dienDe(c, t);
        v.querySelectorAll('.sai').forEach((x) => x.classList.replace('sai', 'dung'));
        v.querySelectorAll('.nho').forEach((x) => x.remove());
        t.append(mayNoi('', 'Cách làm', c.giai)); xem.append(t);
      });
      ruot.push(xem);
    }
    khung(...ruot);
    HCM.toastStickers(thuong.newlyUnlocked);
    if (dung === cau.length) HCM.launchConfetti();
  }

  if (!boVao) trangChon();
  else {
    HCM.STORAGE.updateSettings({ lastSubject: HO_SO[boVao.mon] });
    document.body.className = MAU_MON[boVao.mon];
    if (laDe(boVao) && thamSo.get('kieu')) lamBai(boVao, boVao.cau, thamSo.get('kieu') === 'thi');
    else moBo(boVao);
  }
})();
