/* Hình vẽ SVG của màn chọn môn, trang Toán và Tiếng Việt. Nguồn: docs/mockups/chon-mon-toan-v1. */
window.HCM = window.HCM || {};

(function () {
  const svg = (w, h, b) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${b}</svg>`;
  const I = '#1f2d3d', B = '#1a78bf', Y = '#ffc83d', R = '#d8412f', G = '#2c9a57';
  const chu = (x, y, t, s = 30, f = I, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="${s}" fill="${f}">${t}</text>`;
  // Bé Mây: lấy đúng nét vẽ trong js/illustrations.js
  const MAY = `<span class="may">${svg(160, 140, `<path d="M40 114C20 114 10 98 14 82C16 70 26 62 38 62C40 42 58 28 80 28C102 28 120 42 122 62C134 62 144 72 146 84C148 100 136 114 118 114Z" fill="#fff" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/><ellipse cx="48" cy="88" rx="9" ry="5.500" fill="#fda4af" opacity=".72"/><ellipse cx="112" cy="88" rx="9" ry="5.500" fill="#fda4af" opacity=".72"/><path d="M54 80Q62 70 70 80M90 80Q98 70 106 80" fill="none" stroke="#1e293b" stroke-width="4.500" stroke-linecap="round"/><path d="M68 88Q80 106 92 88Z" fill="#fb7185" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>`)}</span>`;
  // Khối lập phương nhìn nghiêng
  const khoi = (x, y, s, m) => { const k = { b: ['#8cc8f2', '#1a78bf', '#4c9fdb'], y: ['#ffe28a', '#dea31c', '#ffc83d'], r: ['#f5a093', '#b53222', '#e2604f'], g: ['#94d9ae', '#21794a', '#3fb06d'] }[m], w = s * .87, h = s / 2;
    const p = (pts, f) => `<path d="M${pts.map(a => a.join(' ')).join('L')}Z" fill="${f}" stroke="${I}" stroke-width="2.500" stroke-linejoin="round"/>`;
    return p([[x, y - h], [x + w, y], [x, y + h], [x - w, y]], k[0]) + p([[x - w, y], [x, y + h], [x, y + h + s], [x - w, y + s]], k[2]) + p([[x + w, y], [x, y + h], [x, y + h + s], [x + w, y + s]], k[1]); };
  const sao = `<path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="${Y}" stroke="#c98a06" stroke-width="2.500" stroke-linejoin="round"/>`;
  const vuong = (x, y, s, f, t, tf = '#fff') => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .2}" fill="${f}" stroke="${I}" stroke-width="2.500"/>${t != null ? chu(x + s / 2, y + s * .73, t, s * .64, tf) : ''}`;
  const hoi = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .2}" fill="#fff" stroke="${B}" stroke-width="3" stroke-dasharray="6 5"/>${chu(x + s / 2, y + s * .74, '?', s * .66, B)}`;
  const cham = (n, x, y, f, s = 9, cot = 3) => Array.from({ length: n }, (_, i) => `<circle cx="${x + (i % cot) * s * 2.5}" cy="${y + Math.floor(i / cot) * s * 2.5}" r="${s}" fill="${f}" stroke="${I}" stroke-width="2"/>`).join('');

  const H = {
    // Ba môn
    anh: svg(240, 200, `<path d="M26 22H214Q232 22 232 40V118Q232 136 214 136H112L74 172L78 136H26Q8 136 8 118V40Q8 22 26 22Z" fill="#fff" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>${chu(76, 110, 'Aa', 82, '#23a05a')}<path d="M180 58Q164 46 150 58Q134 76 150 102Q164 118 180 110Q196 118 210 102Q226 76 210 58Q196 46 180 58Z" fill="${R}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M180 58Q178 44 186 34" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M186 44Q204 28 214 40Q202 54 186 44Z" fill="#5fc587" stroke="${I}" stroke-width="3"/>`),
    toan: svg(240, 200, khoi(66, 134, 36, 'b') + khoi(128, 98, 36, 'y') + khoi(128, 134, 36, 'y') + khoi(190, 62, 36, 'r') + khoi(190, 98, 36, 'r') + khoi(190, 134, 36, 'r') + chu(66, 106, '1', 44, B) + chu(128, 70, '2', 44, '#b97f04') + chu(190, 34, '3', 44, R)),
    viet: svg(240, 200, `<path d="M120 62Q70 34 12 50V168Q70 152 120 180Q170 152 228 168V50Q170 34 120 62Z" fill="#fff" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M120 62V180" stroke="${I}" stroke-width="4"/>${chu(66, 128, 'ă', 74, '#a83a6c')}${chu(174, 128, 'ê', 74, '#a83a6c')}`),
    // Bảy mảng của Thử thách
    quyluat: svg(160, 80, `<circle cx="20" cy="42" r="15" fill="${R}" stroke="${I}" stroke-width="2.500"/><rect x="44" y="27" width="30" height="30" rx="4" fill="${Y}" stroke="${I}" stroke-width="2.500"/><circle cx="98" cy="42" r="15" fill="${R}" stroke="${I}" stroke-width="2.500"/>${hoi(122, 26, 33)}`),
    khonggian: svg(160, 92, khoi(80, 22, 20, 'y') + khoi(62.6, 52, 20, 'b') + khoi(97.4, 52, 20, 'b') .concat(khoi(80, 62, 20, 'b'))),
    can: svg(160, 92, `<path d="M80 18V76M54 84H106L96 74H64Z" fill="${B}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M26 22L134 22" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M8 52H52Q46 66 30 66Q14 66 8 52ZM108 52H152Q146 66 130 66Q114 66 108 52Z" fill="#8cc8f2" stroke="${I}" stroke-width="2.500"/><path d="M30 22L10 52M30 22L50 52M130 22L110 52M130 22L150 52" stroke="${I}" stroke-width="2"/><circle cx="30" cy="41" r="11" fill="${R}" stroke="${I}" stroke-width="2.500"/>${vuong(112, 34, 17, Y)}${vuong(131, 34, 17, Y)}`),
    so: svg(160, 92, vuong(34, 46, 42, '#4c9fdb', '2') + vuong(84, 46, 42, '#4c9fdb', '3') + hoi(60, 2, 40)),
    suyluan: svg(160, 92, [[30, 40, '#5fc587'], [80, 18, Y], [130, 52, '#f5a093']].map(([x, y, f]) => `<rect x="${x - 18}" y="${y}" width="36" height="${84 - y}" rx="17" fill="${f}" stroke="${I}" stroke-width="2.500"/><circle cx="${x - 6}" cy="${y + 15}" r="2.600" fill="${I}"/><circle cx="${x + 6}" cy="${y + 15}" r="2.600" fill="${I}"/><path d="M${x - 5} ${y + 21}q5 5 10 0" fill="none" stroke="${I}" stroke-width="2.500" stroke-linecap="round"/>`).join('') + `<path d="M4 86H156" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`),
    dem: svg(160, 92, `<rect x="42" y="8" width="76" height="76" rx="3" fill="#ffe9a8" stroke="${I}" stroke-width="5"/><path d="M80 8V84M42 46H118" stroke="${I}" stroke-width="5"/><rect x="42" y="8" width="38" height="38" fill="${R}" opacity=".55"/>`),
    thoigian: svg(160, 92, `<rect x="40" y="14" width="80" height="72" rx="10" fill="#fff" stroke="${I}" stroke-width="3"/><path d="M40 34V24Q40 14 50 14H110Q120 14 120 24V34Z" fill="${R}" stroke="${I}" stroke-width="3"/><path d="M60 6V20M100 6V20" stroke="${I}" stroke-width="5" stroke-linecap="round"/>${chu(80, 74, '12', 38, I)}`),
    tron: svg(200, 120, `<g transform="rotate(-9 60 62)"><path d="M18 24H50Q44 6 60 6Q76 6 70 24H102V54Q84 48 84 64Q84 80 102 74V106H18Z" fill="${B}" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>${chu(50, 82, '?', 46, '#fff')}</g><g transform="translate(108 20) rotate(8 40 40)">${khoi(40, 22, 30, 'r')}</g>`),
    choi: svg(40, 40, `<path d="M6 3V37L37 20Z" fill="${R}" stroke="${R}" stroke-width="5" stroke-linejoin="round"/>`),
    // Ba vật trên lớp
    on: svg(160, 120, `<rect x="14" y="10" width="132" height="100" rx="12" fill="#fff3cf" stroke="#a9701a" stroke-width="7"/>${[34, 60, 86].map((y, r) => `<path d="M18 ${y}H142" stroke="#a9701a" stroke-width="3"/>` + Array.from({ length: 5 }, (_, i) => `<circle cx="${i < [3, 2, 4][r] ? 32 + i * 19 : 128 - (4 - i) * 19}" cy="${y}" r="9.500" fill="${[R, B, G][r]}" stroke="${I}" stroke-width="2"/>`).join('')).join('')}`),
    thi: svg(160, 120, `<path d="M34 6H106L128 28V114H34Z" fill="#fff" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M106 6V28H128" fill="#cfe6f7" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M48 32H88M48 48H74" stroke="#9cc9ea" stroke-width="6" stroke-linecap="round"/><g transform="rotate(-10 88 80)"><circle cx="88" cy="78" r="27" fill="none" stroke="${R}" stroke-width="4.500"/>${chu(88, 92, '10', 36, R)}</g>`),
    hieu: svg(160, 120, `<path d="M80 10Q46 10 44 44Q44 60 58 72Q64 78 64 88H96Q96 78 102 72Q116 60 116 44Q114 10 80 10Z" fill="${Y}" stroke="${I}" stroke-width="4"/><path d="M66 98H94M71 108H89" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M66 48L76 58L95 37" fill="none" stroke="${I}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
    on10: svg(56, 46, `<g transform="translate(5 0)">${sao}</g>`),
    onviet: svg(160, 120, vuong(53, 6, 52, '#a83a6c', 'ă') + vuong(25, 62, 52, B, 'b') + vuong(81, 62, 52, G, 'c')),
    doc: svg(160, 92, `<path d="M80 20Q50 6 16 14V80Q50 72 80 86Q110 72 144 80V14Q110 6 80 20Z" fill="#fff" stroke="${I}" stroke-width="4" stroke-linejoin="round"/><path d="M80 20V86" stroke="${I}" stroke-width="4"/><path d="M30 30Q48 27 66 33M30 44Q48 41 66 47M30 58Q48 55 66 61M94 33Q112 27 130 30M94 47Q112 41 130 44M94 61Q112 55 130 58" fill="none" stroke="#c9799c" stroke-width="5" stroke-linecap="round"/>`),
    dau: svg(28, 28, `<circle cx="14" cy="14" r="13" fill="${G}"/><path d="M8 15l4 4 8-9" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`),
    sao: svg(48, 48, sao),
    lui: svg(40, 40, `<path d="M25 7L11 20L25 33" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`),
    bame: svg(40, 40, `<circle cx="14" cy="12" r="7" fill="${I}"/><path d="M2 36Q2 22 14 22Q26 22 26 36Z" fill="${I}"/><circle cx="30" cy="20" r="5" fill="${B}"/><path d="M21 36Q21 27 30 27Q39 27 39 36Z" fill="${B}" stroke="#fff" stroke-width="2"/>`)
  };
  // Thẻ chữ cho các dạng Tiếng Việt: mỗi thẻ một âm hoặc vần
  const theChu = ds => { const w = ds.length > 2 ? 48 : 66, x0 = 80 - (ds.length * (w + 6) - 6) / 2;
    return svg(160, 92, ds.map((t, i) => `<rect x="${x0 + i * (w + 6)}" y="18" width="${w}" height="56" rx="11" fill="${['#a83a6c', B, G][i]}" stroke="${I}" stroke-width="2.500"/>${chu(x0 + i * (w + 6) + w / 2, 58, t, ds.length > 2 ? 29 : t.length > 2 ? 32 : 40, '#fff')}`).join('')); };
  const ca = (x, y, f) => `<path d="M${x - 10} ${y}Q${x} ${y - 11} ${x + 9} ${y}L${x + 17} ${y - 7}V${y + 7}L${x + 9} ${y}Q${x} ${y + 11} ${x - 10} ${y}Z" fill="${f}" stroke="${I}" stroke-width="1.500" stroke-linejoin="round"/><circle cx="${x - 4}" cy="${y - 2}" r="1.600" fill="${I}"/>`;

  // Mã bộ trong noi-dung-bo-sung/bo-sung.js, tên ngắn cho bé, hình
  const phep = (a, d, b) => svg(160, 92, vuong(6, 24, 42, B, a) + chu(80, 60, d, 42, I) + vuong(112, 24, 42, R, b));
  const DANG = [
    ['toan-dang-dem', 'Đếm', svg(160, 92, cham(5, 44, 30, R, 13, 3))], ['toan-dang-sosanh', 'So sánh', phep(5, '&gt;', 3)],
    ['toan-dang-thutu', 'Thứ tự số', svg(160, 92, vuong(2, 28, 35, B, 1) + vuong(42, 28, 35, B, 2) + hoi(82, 28, 35) + vuong(122, 28, 35, B, 4))],
    ['toan-dang-tachgop', 'Mấy và mấy', svg(160, 92, `<path d="M80 26L42 62M80 26L118 62" stroke="${I}" stroke-width="4"/>` + vuong(62, 4, 36, Y, 5, I) + vuong(24, 52, 36, B, 3) + hoi(100, 52, 36))],
    ['toan-dang-hinh', 'Hình phẳng', svg(160, 92, `<circle cx="32" cy="46" r="23" fill="${R}" stroke="${I}" stroke-width="3"/><path d="M82 20L108 69H56Z" fill="${G}" stroke="${I}" stroke-width="3" stroke-linejoin="round"/><rect x="114" y="24" width="42" height="42" fill="${Y}" stroke="${I}" stroke-width="3"/>`)],
    ['toan-dang-cong', 'Cộng', phep(4, '+', 2)], ['toan-dang-tru', 'Trừ', phep(7, '−', 3)],
    ['toan-dang-dienso', 'Số còn thiếu', svg(160, 92, vuong(4, 26, 38, B, 2) + chu(55, 58, '+', 32) + hoi(68, 26, 38) + chu(118, 58, '=', 30) + chu(144, 60, '6', 38, B))],
    ['toan-dang-sosanhpt', 'So sánh phép tính', svg(160, 92, chu(36, 58, '3+2', 32, B) + hoi(66, 30, 30) + chu(128, 58, '4+4', 32, R))],
    ['toan-dang-loivan', 'Kể chuyện tính', svg(160, 92, ca(30, 30, R) + ca(66, 34, R) + ca(40, 62, R) + `<path d="M92 46H112M104 38L112 46L104 54" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + ca(138, 46, B))],
    ['toan-dang-khoi', 'Hình khối', svg(160, 92, khoi(48, 26, 30, 'b') + `<path d="M94 38H140V68H94ZM94 38L106 24H152L140 38M152 24V54L140 68" fill="${Y}" stroke="${I}" stroke-width="2.500" stroke-linejoin="round"/>`)]];

  const escapeHtml = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Cụm góc phải: túi sao và Góc Ba Mẹ. ve: trang để quay lại
  const gocPhai = ve => `<a class="sao" href="sticker.html?ve=${ve}" aria-label="${HCM.STORAGE.getState().stars} sao, mở Sổ Sticker">${H.sao}<span>${HCM.STORAGE.getState().stars}</span></a>
    <a class="tron" href="ba-me.html?ve=${ve}" aria-label="Góc Ba Mẹ">${H.bame}</a>`;

  HCM.HINH = { H, MAY, DANG, theChu, escapeHtml, gocPhai };
})();
