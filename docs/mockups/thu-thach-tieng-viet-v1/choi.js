(function () {
  const { H, MAY, theChu } = HCM.HINH, D = window.DL, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const xao = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const bat = a => a[Math.floor(Math.random() * a.length)];
  const tu = ma => D.TU.find(t => t[0] === ma);
  const GIAM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const svg = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`;
  const I = '#1f2d3d', chu = (x, y, t, s, f = I) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${s}" fill="${f}">${t}</text>`;
  const LOA = svg(40, 40, `<path d="M5 15H13L23 6V34L13 25H5Z" fill="${I}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/><path d="M28 14Q32 20 28 26M33 9Q40 20 33 31" fill="none" stroke="${I}" stroke-width="3.500" stroke-linecap="round"/>`);

  /* ---------- Tiếng ---------- */
  let tieng = null, luot = 0;
  function dung() { luot++; if (tieng) { tieng.pause(); tieng = null; } $$('.dangdoc').forEach(e => e.classList.remove('dangdoc')); }
  async function doc(mas, khi) {   // đọc lần lượt; khi(i): việc làm lúc bắt đầu đoạn i
    dung(); const toi = luot;
    for (let i = 0; i < mas.length; i++) {
      if (toi !== luot) return false;
      if (khi) khi(i);
      tieng = new Audio(`audio/${mas[i]}.mp3`);
      await new Promise(r => { const a = tieng; a.onended = a.onerror = a.onpause = r; a.play().catch(r); });
    }
    return toi === luot;
  }

  /* ---------- Trang chủ ---------- */
  const MANG = [
    ['van', 'Vần', theChu(['an', 'am'])],
    ['', 'Chính tả', svg(160, 92, chu(62, 62, 'ng?', 52, '#a83a6c') + `<circle cx="112" cy="40" r="24" fill="#dff0fc" fill-opacity=".75" stroke="${I}" stroke-width="5"/><path d="M129 58L146 78" stroke="${I}" stroke-width="9" stroke-linecap="round"/>`)],
    ['xep', 'Xếp chữ', svg(160, 92, [['m', 18, 30, -8, '#a83a6c'], ['è', 60, 14, 5, '#1a78bf'], ['o', 102, 32, 9, '#2c9a57']].map(([t, x, y, g, f]) => `<g transform="rotate(${g} ${x + 20} ${y + 20})"><rect x="${x}" y="${y}" width="42" height="42" rx="9" fill="${f}" stroke="${I}" stroke-width="2.500"/>${chu(x + 21, y + 31, t, 32, '#fff')}</g>`).join(''))],
    ['', 'Từ', svg(160, 92, `<ellipse cx="62" cy="46" rx="54" ry="38" fill="#e3f6ea" stroke="#2c9a57" stroke-width="4"/><text x="28" y="58" font-size="32">🐱</text><text x="64" y="58" font-size="32">🐶</text><text x="121" y="58" font-size="32">⚽</text>`)],
    ['', 'Tranh', svg(160, 92, `<rect x="30" y="8" width="100" height="76" rx="6" fill="#cfe9fb" stroke="#a9701a" stroke-width="7"/><path d="M34 80V64Q60 46 86 62T126 58V80Z" fill="#7cc88f"/><circle cx="106" cy="30" r="10" fill="#ffc83d"/>`)],
    ['', 'Đọc', H.doc],
    ['do', 'Câu đố', svg(160, 92, `<path d="M50 44Q40 4 56 6Q70 8 68 36M110 44Q120 4 104 6Q90 8 92 36" fill="#8fa3b8" stroke="${I}" stroke-width="3"/><circle cx="80" cy="56" r="33" fill="#8fa3b8" stroke="${I}" stroke-width="3"/>${chu(80, 74, '?', 52, '#fff')}`)]
  ];
  function trangChu() {
    dung(); document.body.dataset.man = 'chu';
    $('#app').innerHTML = `<header><button class="tron" aria-label="Đổi môn">${MAY}</button><h1>Tiếng Việt</h1><span class="sao">${H.sao}<span>67</span></span><button class="tron" aria-label="Góc Ba Mẹ">${H.bame}</button></header>
      <main class="ban"><section class="thach"><h2>Thử thách</h2><div class="o9">
        <button class="choi" data-di="tron" aria-label="Chơi trộn"><div class="hinh">${svg(200, 120, `<text x="8" y="86" font-size="64">🐿️</text><rect x="92" y="18" width="48" height="48" rx="10" fill="#a83a6c" stroke="${I}" stroke-width="3"/>${chu(116, 54, 'ă', 36, '#fff')}<rect x="116" y="62" width="48" height="48" rx="10" fill="#1a78bf" stroke="${I}" stroke-width="3"/>${chu(140, 98, '?', 36, '#fff')}`)}</div><span class="nut">${H.choi}</span></button>
        ${MANG.map(([di, ten, h]) => `<button class="manh${di ? '' : ' chua'}" ${di ? `data-di="${di}"` : 'data-chua'} aria-label="${ten}${di ? '' : ', chưa có trong mockup'}"><div class="hinh">${h}</div><div class="ten">${ten}</div><div class="cham"><i></i><i></i><i></i></div></button>`).join('')}
      </div></section><section class="lop"><h2>Bài trên lớp</h2><div class="vat3"><div class="vat"><div class="hinh">${H.onviet}</div><div class="ten">Ôn tập</div></div><div class="vat"><div class="hinh">${H.thi}</div><div class="ten">Thi thử</div></div></div></section></main>`;
  }

  /* ---------- Ba dạng. Mỗi dạng: de(), ve(o, c), doc(c), giai(c) ---------- */
  const DANG = {
    van: {
      hoi: 'h_van', lai: 'lai_van', so: D.VAN.length,
      de: k => { const [v, khac] = D.VAN[k % D.VAN.length], ba = xao(D.TU.filter(t => t[5] === v)).slice(0, 3), le = bat(D.TU.filter(t => khac.includes(t[5]))); return { the: xao([...ba, le]), le }; },
      ve(o, c) {
        o.innerHTML = `<div class="the4">${c.the.map((t, i) => `<div class="the" data-i="${i}"><button class="chonthe" aria-label="Chọn ${t[1]}"><span class="emo">${t[2]}</span><span class="tu"><b class="am">${t[3]}</b><b class="van">${t[4]}</b></span></button><button class="loanho" aria-label="Nghe ${t[1]}">${LOA}</button></div>`).join('')}</div>`;
        $$('.chonthe').forEach((b, i) => b.onclick = () => { if (C.xong || b.parentNode.classList.contains('sai')) return; const ok = c.the[i] === c.le; b.parentNode.classList.add(ok ? 'dung' : 'sai'); cham(ok); });
        $$('.loanho').forEach((b, i) => b.onclick = () => doc(['t_' + c.the[i][0]], () => b.parentNode.classList.add('dangdoc')));
      },
      doc: c => doc(['h_van', ...c.the.map(t => 't_' + t[0])], i => { $$('.dangdoc').forEach(e => e.classList.remove('dangdoc')); if (i) $$('.the')[i - 1].classList.add('dangdoc'); }).then(x => x && dung()),
      lo: c => $$('.the')[c.the.indexOf(c.le)].classList.add('dung'),
      giai: c => [
        ['Tách mỗi tiếng ra: âm đầu và vần.', () => $('.the4').classList.add('tach')],
        [`Ba tiếng này cùng vần <b>${c.the.find(t => t !== c.le)[5]}</b>.`, () => $$('.the').forEach((e, i) => c.the[i] !== c.le && e.classList.add('cung'))],
        [`<b>${c.le[1]}</b> có vần <b>${c.le[5]}</b>, nên khác các bạn.`, () => { $$('.the')[c.the.indexOf(c.le)].classList.add('le'); doc(['t_' + c.le[0]]); }]
      ]
    },

    xep: {
      hoi: 'h_xep', lai: 'lai_xep', so: D.XEP.length,
      de: k => { const [ma, dap] = D.XEP[k % D.XEP.length]; let kho = xao(dap); while (kho.join() === dap.join()) kho = xao(dap); return { t: tu(ma), dap, kho, lay: [] }; },
      ve(o, c) {
        o.innerHTML = `<div class="xep"><button class="tranhto" aria-label="Nghe tên của hình"><span class="emo">${c.t[2]}</span><span class="loanho">${LOA}</span></button><div class="khay"></div><div class="kho"></div></div>`;
        $('.tranhto').onclick = () => doc(['t_' + c.t[0]]);
        const ve = () => {
          $('.khay').innerHTML = c.dap.map((_, i) => c.lay[i] == null ? '<span class="o"></span>' : `<button class="chu" data-o="${i}">${c.kho[c.lay[i]]}</button>`).join('');
          $('.kho').innerHTML = c.kho.map((x, j) => c.lay.includes(j) ? '<span class="o an2"></span>' : `<button class="chu" data-k="${j}">${x}</button>`).join('');
          $$('.khay .chu').forEach(b => b.onclick = () => { if (!C.xong) { c.lay[+b.dataset.o] = null; ve(); } });
          $$('.kho .chu').forEach(b => b.onclick = () => {
            if (C.xong) return;
            let t = c.dap.findIndex((_, i) => c.lay[i] == null); c.lay[t] = +b.dataset.k; ve();
            if (c.dap.every((_, i) => c.lay[i] != null)) {
              const sai = c.dap.map((x, i) => c.kho[c.lay[i]] !== x), ok = !sai.includes(true);
              $$('.khay .chu').forEach((e, i) => e.classList.add(sai[i] ? 'sai' : 'dung'));
              if (ok) $('.khay').classList.add('lien');
              else C.xong = 'cho', setTimeout(() => { if (C.xong !== 'cho') return; C.xong = false; c.lay = c.lay.map((x, i) => sai[i] ? null : x); ve(); }, 1100);   // chữ đúng ở lại, chữ sai rơi về
              cham(ok);
            }
          });
        };
        c.ve = ve; ve();
      },
      doc: c => doc(['h_xep', 't_' + c.t[0]]),
      lo: c => { c.lay = c.dap.map(x => c.kho.indexOf(x)); c.ve(); $$('.khay .chu').forEach(e => e.classList.add('dung')); },
      giai: c => [
        [`Đọc tên hình: <b>${c.t[1]}</b>.`, () => { $('.khay').classList.remove('lien'); $$('.khay .chu').forEach(e => e.classList.add('mo')); doc(['t_' + c.t[0]]); }],
        [`Nghe âm đầu: <b>${c.t[3]}</b>.`, () => $$('.khay .chu')[0].classList.remove('mo')],
        [`Rồi đến vần: <b>${c.t[4]}</b>.`, () => $$('.khay .chu').forEach(e => e.classList.remove('mo'))],
        [`Ghép lại: <b>${c.t[3]}</b> và <b>${c.t[4]}</b> là <b>${c.t[1]}</b>.`, () => { $('.khay').classList.add('lien'); doc(['t_' + c.t[0]]); }]
      ]
    },

    do: {
      hoi: 'h_do', lai: 'lai_do', so: D.DO.length,
      de: k => { const c = D.DO[k % D.DO.length]; return { c, tt: xao([0, 1, 2, 3]) }; },
      ve(o, { c, tt }) {
        o.innerHTML = `<div class="do"><ol class="goi">${c.goi.map((g, i) => `<li><button data-g="${i}"><span class="loanho">${LOA}</span><span>${g[0]}</span></button></li>`).join('')}</ol><div class="the4">${tt.map(i => `<div class="the" data-p="${i}"><button class="chonthe"><span class="emo">${c.chon[i][1]}</span><span class="tu">${c.chon[i][0]}</span></button></div>`).join('')}</div></div>`;
        $$('.goi button').forEach((b, i) => b.onclick = () => doc([`d_${c.ma}${i}`], () => b.classList.add('dangdoc')).then(x => x && dung()));
        $$('.chonthe').forEach(b => b.onclick = () => { const e = b.parentNode; if (C.xong || e.classList.contains('sai')) return; const ok = e.dataset.p === '0'; e.classList.add(ok ? 'dung' : 'sai'); cham(ok); });
      },
      doc: ({ c }) => doc(['h_do', ...c.goi.map((_, i) => `d_${c.ma}${i}`)], i => { $$('.dangdoc').forEach(e => e.classList.remove('dangdoc')); if (i) $$('.goi button')[i - 1].classList.add('dangdoc'); }).then(x => x && dung()),
      lo: () => $('.the[data-p="0"]').classList.add('dung'),
      giai: ({ c }) => [
        ...c.goi.map(([g, loai], i) => [loai.length ? `“${g}”: bỏ ${loai.map(j => `<b>${c.chon[j][0]}</b>`).join(' và ')}.` : `“${g}”: đúng là <b>${c.chon[0][0]}</b>!`, () => {
          if (!i) $$('.the').forEach(e => e.classList.remove('sai', 'dung'));
          $$('.goi button').forEach((b, j) => b.classList.toggle('sang', j === i));
          loai.forEach(j => $(`.the[data-p="${j}"]`).classList.add('bo'));
          if (!loai.length) $('.the[data-p="0"]').classList.add('dung');
          doc(loai.length ? [`d_${c.ma}${i}`] : [`d_${c.ma}${i}`, 'a_' + c.ma]);
        }])
      ]
    }
  };
  const TEN = { h_van: D.LOI.h_van, h_xep: D.LOI.h_xep, h_do: D.LOI.h_do };

  /* ---------- Một lượt 6 câu ---------- */
  let L = null, C = null;
  function batDau(di) {
    const ds = di === 'tron' ? xao(['van', 'xep', 'do', 'van', 'xep', 'do']) : Array(6).fill(di), dem = {};
    const goc = { van: Math.floor(Math.random() * 9), xep: Math.floor(Math.random() * 9), do: Math.floor(Math.random() * 9) };
    L = { di, ds, i: 0, kq: [], k: ds.map(d => goc[d] + (dem[d] = (dem[d] || 0) + 1)) };
    cau();
  }
  function cau() {
    const g = DANG[L.ds[L.i]]; C = { g, lan: 0, xong: false, c: g.de(L.k[L.i]) };
    document.body.dataset.man = 'cau'; document.body.dataset.dang = L.ds[L.i];
    $('#app').innerHTML = `<header><button class="tron" data-ve aria-label="Dừng, về trang chủ">${H.lui}</button><div class="tien" role="img" aria-label="Câu ${L.i + 1} trên ${L.ds.length}">${L.ds.map((_, j) => `<i class="${j < L.i ? (L.kq[j] ? 'co' : 'roi') : j === L.i ? 'nay' : ''}"></i>`).join('')}</div></header>
      <main class="cauhoi"><div class="hoi"><button class="tron loa" data-nghe aria-label="Nghe lại câu hỏi">${LOA}</button><h1>${TEN[g.hoi]}</h1></div><div class="than"></div><div class="duoi" role="status"></div></main>`;
    g.ve($('.than'), C.c); scrollTo(0, 0); g.doc(C.c);
  }
  function cham(ok) {
    C.lan++;
    if (!ok && C.lan < 2) { $('.duoi').innerHTML = `<p class="nhac">${D.LOI[C.g.lai]}</p>`; doc([C.g.lai]); return; }
    C.xong = true; L.kq[L.i] = ok && C.lan === 1;
    if (!ok) C.g.lo(C.c);
    $('.duoi').innerHTML = `<p class="nhac kq ${ok ? 'tot' : ''}">${ok ? 'Đúng rồi!' : 'Đáp án đây rồi.'}</p><button class="nutxem" data-xem>Xem cách làm</button><button class="nuttiep" data-tiep aria-label="Câu tiếp">${H.choi}</button>`;
    doc([ok ? 'dung' : 'xem']);
  }
  function xem() {
    const b = C.g.giai(C.c); let n = -1;
    document.body.classList.add('dangxem');
    const buoc = () => {
      n++; dung();
      if (n >= b.length) { document.body.classList.remove('dangxem'); tiep(); return; }
      $('.duoi').innerHTML = `<div class="buoc">${b.map((_, j) => `<i class="${j <= n ? 'co' : ''}"></i>`).join('')}</div><p class="nhac">${b[n][0]}</p><button class="nuttiep" data-buoc aria-label="${n === b.length - 1 ? 'Câu tiếp' : 'Bước tiếp'}">${H.choi}</button>`;
      b[n][1](); $('[data-buoc]').onclick = buoc;
    };
    buoc();
  }
  function tiep() {
    L.i++; if (L.i < L.ds.length) return cau();
    dung(); const d = L.kq.filter(Boolean).length; document.body.dataset.man = 'het';
    $('#app').innerHTML = `<header><button class="tron" data-ve aria-label="Về trang chủ">${H.lui}</button></header><main class="het">${MAY}<div class="tien to2">${L.kq.map(x => `<i class="${x ? 'co' : 'roi'}"></i>`).join('')}</div><p class="duoc">+${Math.max(2, d)} ${H.sao}</p><div class="hai2"><button class="nutxem" data-ve>Xong</button><button class="nuttiep" data-lai aria-label="Chơi lượt nữa">${H.choi}</button></div></main>`;
  }

  document.addEventListener('click', e => {
    const t = s => e.target.closest(s); let x;
    if ((x = t('[data-di]'))) batDau(x.dataset.di);
    else if ((x = t('[data-chua]'))) { x.classList.remove('lac'); void x.offsetWidth; x.classList.add('lac'); }
    else if (t('[data-ve]')) { document.body.classList.remove('dangxem'); trangChu(); }
    else if (t('[data-nghe]')) C.g.doc(C.c);
    else if (t('[data-xem]')) xem();
    else if (t('[data-tiep]')) tiep();
    else if (t('[data-lai]')) batDau(L.di);
  });
  window.MK = { get C() { return C; }, get L() { return L; }, batDau, DANG };
  trangChu();
  const h = location.hash.slice(1); if (DANG[h] || h === 'tron') batDau(h);
})();
