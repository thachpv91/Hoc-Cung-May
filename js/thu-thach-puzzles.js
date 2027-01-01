/* Các dạng câu của trang Thử thách. Mỗi dạng tự sinh số, hình, đáp án và lời giải.
   Không chạm DOM, để chạy kiểm tra được bằng node. */
(root => {
  const TOPICS = {
    quyluat: 'Quy luật', khonggian: 'Hình không gian', can: 'Cân và đổi ngang',
    so: 'Số và phép tính', suyluan: 'Suy luận, thứ tự', dem: 'Đếm và liệt kê', thoigian: 'Lịch và tuổi'
  };

  /* ---------- tiện ích ---------- */
  const random = Math.random;
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, list) => list[Math.floor(r() * list.length)];
  const shuffle = (r, list) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  // Trộn đáp án đúng với các đáp án nhiễu khác nhau
  const choices = (r, right, wrong, count = 4) => {
    const others = shuffle(r, [...new Set(wrong)].filter(w => w !== right)).slice(0, count - 1);
    const options = shuffle(r, [right, ...others]);
    return { options, answer: options.indexOf(right) };
  };

  /* ---------- vẽ ---------- */
  const COL = { blue: '#2563eb', red: '#e11d48', gold: '#f59e0b', green: '#16a34a', violet: '#7c3aed', teal: '#0d9488', ink: '#243b53', line: '#94a3b8', soft: '#dbeafe' };
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" role="img">${body}</svg>`;
  const rect = (x, y, w, h, fill = 'none', extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const circle = (x, y, rad, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" ${extra}/>`;
  const line = (x1, y1, x2, y2, color = COL.ink, width = 3, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
  const poly = (pts, fill, extra = '') => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
  const text = (x, y, value, size = 22, fill = COL.ink, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="${fill}" ${extra}>${value}</text>`;
  const group = (body, extra = '') => `<g ${extra}>${body}</g>`;
  const pop = (body, delay = 0) => group(body, `class="tt-pop" style="animation-delay:${delay}s"`);
  const spin = (body, cx, cy, to, delay = 0.3, from = 0) => group(body, `class="tt-spin" style="transform-origin:${cx}px ${cy}px;--from:${from}deg;--to:${to}deg;animation-delay:${delay}s"`);
  const box = (x, y, s, extra = '') => rect(x, y, s, s, '#fff', `stroke="${COL.ink}" stroke-width="2.5" rx="6" ${extra}`);

  function shape(kind, x, y, s, fill) {
    const h = s / 2;
    if (kind === 'circle') return circle(x, y, h, fill);
    if (kind === 'square') return rect(x - h * 0.9, y - h * 0.9, s * 0.9, s * 0.9, fill);
    if (kind === 'triangle') return poly([[x, y - h], [x + h * 1.1, y + h * 0.8], [x - h * 1.1, y + h * 0.8]], fill);
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const a = Math.PI * i / 8;
      const rad = i % 2 ? h * 0.5 : h * 1.1;
      pts.push([(x + rad * Math.sin(a)).toFixed(1), (y - rad * Math.cos(a)).toFixed(1)]);
    }
    return poly(pts, fill);
  }

  /* ---------- chuyển động: bé không cần đọc, nhìn hình là hiểu ---------- */
  // Bay từ chỗ lệch (dx, dy) về đúng vị trí đang vẽ
  const fly = (body, dx, dy, delay = 0) => group(body, `class="tt-in" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s"`);
  const show = (body, delay) => group(body, `class="tt-show" style="animation-delay:${delay}s"`);
  const hide = (body, delay) => group(body, `class="tt-hide" style="animation-delay:${delay}s"`);
  // Nhảy từng nấc qua các vị trí, dừng ở vị trí cuối
  const hop = (frames, delay, gap = 0.55) => {
    const last = frames.length - 1;
    return hide(frames[0], delay) +
      frames.slice(1, last).map((f, i) => group(f, `class="tt-blip" style="animation-delay:${(delay + i * gap).toFixed(2)}s;animation-duration:${gap}s"`)).join('') +
      show(frames[last], (delay + (last - 1) * gap).toFixed(2));
  };
  const yes = (x, y, delay = 0, size = 34) => pop(circle(x, y, size * 0.55, COL.green) + text(x, y, '✓', size * 0.75, '#fff'), delay);
  const no = (x, y, delay = 0, size = 34) => pop(text(x, y, '✗', size, COL.red), delay);
  const halo = (x, y, w, h, extra = '') => rect(x, y, w, h, 'none', `stroke="${COL.gold}" stroke-width="6" rx="8" ${extra}`);
  // Dãy hình 1 ➜ 2 ➜ 3 ➜ 4: hình mới là BẢN SAO của hình trước, trượt sang rồi biến đổi theo quy luật
  const chain = ({ frame, move, icon }, k, done = false) => svg(440, 140, [0, 1, 2, 3].map(j => {
    const cx = 55 + j * 110, cy = 85;
    const arrow = j && j <= k ? text(cx - 55, cy, '➜', 16, COL.green) + (icon ? icon(j - 1, cx - 55, 18) : '') : '';
    if (j === k && k && !done) return arrow + fly(move(j - 1, cx, cy), -110, 0);
    if (j <= k) return arrow + frame(j, cx, cy) + (done && j === 3 ? halo(cx - 52, cy - 52, 104, 104) + yes(cx + 44, cy - 50, 0.3, 28) : '');
    return j === 3 ? text(cx, cy, '?', 40, COL.red) : group(frame(j, cx, cy), k ? 'opacity="0.35"' : '');
  }).join(''));

  const q = (kind, question, en, hint, figure, extra, steps) => ({ kind, q: question, en, hint, figure, steps, ...extra });

  /* ========== 1. Khung ký hiệu xoay ========== */
  function rotSymbols(r) {
    const set = shuffle(r, [['circle', COL.red], ['circle', COL.red], ['star', COL.violet], ['square', COL.blue]]);
    const dir = pick(r, [1, -1]); // 1: theo chiều kim đồng hồ
    const at = (base, k) => base.map((_, i) => base[(i - dir * k + 8) % 4]); // vị trí: trên, phải, dưới, trái
    const pos = [[0, -38], [38, 0], [0, 38], [-38, 0]];
    const wheel = (items, cx, cy) => rect(cx - 20, cy - 20, 40, 40, '#fff', `stroke="${COL.ink}" stroke-width="3"`) +
      items.map(([s, c], i) => shape(s, cx + pos[i][0], cy + pos[i][1], 22, c)).join('');
    const key = items => items.map(i => i.join()).join('|');
    const right = key(at(set, 3));
    const perms = [];
    for (let i = 0; i < 12; i++) perms.push(key(shuffle(r, set)));
    const c = choices(r, right, [key(at(set, 2)), key(at(set, 1)), ...perms]);
    const draw = k => svg(100, 100, wheel(k.split('|').map(s => s.split(',')), 50, 50));
    const way = dir === 1 ? 'theo chiều kim đồng hồ' : 'ngược chiều kim đồng hồ';
    const marked = (items, cx, cy) => items.map(([s], i) => s === 'star' ? circle(cx + pos[i][0], cy + pos[i][1], 16, '#fde68a') : '').join('') + wheel(items, cx, cy);
    const small = (body, cx, cy) => group(body, `transform="translate(${cx} ${cy}) scale(0.76) translate(${-cx} ${-cy})"`);
    const film = {
      frame: (k, cx, cy) => small(marked(at(set, k), cx, cy), cx, cy),
      move: (k, cx, cy) => small(spin(marked(at(set, k), cx, cy), cx, cy, dir * 90, 1), cx, cy),
      icon: (k, x, y) => text(x, y, dir === 1 ? '↻' : '↺', 30, COL.green)
    };
    return q('choice', 'Hình tiếp theo là hình nào?', 'What comes next?', 'Nhìn một ký hiệu thôi, xem nó đi đâu.', chain(film, 0),
      { options: c.options.map(draw), answer: c.answer },
      [
        { say: `Quay một nấc ${way}.`, draw: chain(film, 1) },
        { say: 'Quay thêm một nấc.', draw: chain(film, 2) },
        { say: 'Quay nấc nữa là ra!', draw: chain(film, 3) },
        { say: 'Đây là đáp án.', draw: chain(film, 3, true) }
      ]);
  }

  /* ========== 2. Ô tô màu chạy vòng ========== */
  function wheelShade(r) {
    const jump = pick(r, [1, 2, 3]);
    const dotJump = pick(r, [-1, -2]);
    const a = int(r, 0, 7), b = (a + 4) % 8;
    const corner = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
    const tri = (cx, cy, i, fill, extra = '') => {
      const p = corner[i], n = corner[(i + 1) % 8];
      return poly([[cx, cy], [cx + p[0] * 40, cy + p[1] * 40], [cx + n[0] * 40, cy + n[1] * 40]], fill, extra);
    };
    const mid = (cx, cy, i) => {
      const p = corner[i], n = corner[(i + 1) % 8];
      return [cx + (p[0] + n[0]) * 40 / 2.6, cy + (p[1] + n[1]) * 40 / 2.6];
    };
    const frameSq = (cx, cy) => Array.from({ length: 8 }, (_, i) => tri(cx, cy, i, 'none', `stroke="${COL.ink}" stroke-width="1.5"`)).join('');
    const pic = (s, d, cx, cy) => tri(cx, cy, s, COL.blue) + frameSq(cx, cy) + circle(...mid(cx, cy, d), 6, COL.red);
    const state = k => [((a + jump * k) % 8 + 8) % 8, ((b + dotJump * k) % 8 + 8) % 8];
    const [s3, d3] = state(3);
    const right = `${s3},${d3}`;
    const wrong = [`${(s3 + 1) % 8},${d3}`, `${s3},${(d3 + 1) % 8}`, `${(s3 + 7) % 8},${d3}`, `${s3},${(d3 + 7) % 8}`, state(2).join()];
    const c = choices(r, right, wrong);
    const wrap = i => ((i % 8) + 8) % 8;
    const film = {
      frame: (k, cx, cy) => pic(...state(k), cx, cy),
      move: (k, cx, cy) => {
        const [s0, d0] = state(k);
        const blue = Array.from({ length: jump + 1 }, (_, i) => tri(cx, cy, wrap(s0 + i), COL.blue));
        const red = Array.from({ length: 1 - dotJump }, (_, i) => circle(...mid(cx, cy, wrap(d0 - i)), 6, COL.red));
        return hop(blue, 1) + frameSq(cx, cy) + hop(red, 1 + jump * 0.55 + 0.2);
      },
      icon: (k, x, y) => poly([[x - 26, y - 8], [x - 12, y - 8], [x - 12, y + 8]], COL.blue) + text(x - 2, y, jump, 16, COL.blue) +
        circle(x + 12, y, 5, COL.red) + text(x + 23, y, -dotJump, 16, COL.red)
    };
    return q('choice', 'Hình tiếp theo là hình nào?', 'What comes next?', 'Đếm xem ô xanh nhảy mấy ô, rồi đến chấm đỏ.', chain(film, 0),
      { options: c.options.map(o => svg(100, 100, pic(...o.split(',').map(Number), 50, 50))), answer: c.answer },
      [
        { say: `Ô xanh nhảy ${jump}, chấm đỏ lùi ${-dotJump}.`, draw: chain(film, 1) },
        { say: 'Nhảy y như thế.', draw: chain(film, 2) },
        { say: 'Thêm lần nữa là ra!', draw: chain(film, 3) },
        { say: 'Đây là đáp án.', draw: chain(film, 3, true) }
      ]);
  }

  /* ========== 3. Ma trận hình ========== */
  function matrix(r) {
    const S = shuffle(r, ['circle', 'square', 'triangle']);
    const T = shuffle(r, S);
    const cell = (row, col) => [S[col], T[(col + row) % 3]]; // [hình ngoài, hình trong]
    const mr = int(r, 1, 2), mc = int(r, 1, 2);
    const piece = (o, i, x, y) => shape(o, x, y, 50, '#60a5fa') + shape(i, x, y + (o === 'triangle' ? 6 : 0), 22, '#1e3a8a');
    const grid = (hole, marks = '') => svg(220, 220, [0, 1, 2].map(y => [0, 1, 2].map(x => {
      const gx = 20 + x * 60, gy = 20 + y * 60;
      const empty = hole && y === mr && x === mc;
      return box(gx, gy, 60) + (empty ? text(gx + 30, gy + 30, '?', 34) : piece(...cell(y, x), gx + 30, gy + 30));
    }).join('')).join('') + marks);
    const right = cell(mr, mc).join();
    const c = choices(r, right, S.flatMap(o => S.map(i => `${o},${i}`)));
    const mark = (x, y, w, h) => rect(x, y, w, h, 'none', `stroke="${COL.gold}" stroke-width="7" rx="8" class="tt-blink"`);
    const [o, i] = cell(mr, mc);
    const hx = 50 + mc * 60, hy = 50 + mr * 60;
    const outer = () => shape(o, hx, hy, 50, '#60a5fa');
    const inner = () => shape(i, hx, hy + (o === 'triangle' ? 6 : 0), 22, '#1e3a8a');
    const tray = (body) => svg(220, 280, grid(true).replace(/^<svg[^>]*>|<\/svg>$/g, '') + body);
    const src = mr === 0 ? 1 : 0;
    const used = [0, 1, 2].filter(x => x !== mc).map(x => cell(mr, x)[1]);
    const trayX = k => 50 + k * 60;
    const picker = S.map((k, n) => shape(k, trayX(n), 250, 30, '#1e3a8a') + (used.includes(k) ? no(trayX(n), 250, 0.6 + used.indexOf(k) * 0.6, 40) : '')).join('');
    return q('choice', 'Ô dấu hỏi là mảnh nào?', 'Find the missing piece.', 'Xem hình bên ngoài theo cột, hình bên trong theo hàng.', grid(true),
      { options: c.options.map(k => svg(70, 70, piece(...k.split(','), 35, 35))), answer: c.answer },
      [
        { say: 'Cả cột giống hình ngoài.', draw: tray(mark(20 + mc * 60, 20, 60, 180) + fly(outer(), 0, (src - mr) * 60, 0.8)) },
        { say: 'Hàng này: hình trong không được trùng.', draw: tray(mark(20, 20 + mr * 60, 180, 60) + outer() + picker + fly(inner(), trayX(S.indexOf(i)) - hx, 250 - hy, 2.2)) },
        { say: 'Đây là mảnh còn thiếu.', draw: grid(false, halo(20 + mc * 60, 20 + mr * 60, 60, 60) + yes(hx + 28, hy - 28, 0.4, 26)) }
      ]);
  }

  /* ========== 4, 5. Xoay hình và soi gương ========== */
  const SHAPES = [
    [[0, 0], [0, 1], [0, 2], [1, 2]],
    [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2], [2, 1]],
    [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2]],
    [[0, 0], [0, 1], [1, 1], [1, 2]],
    [[1, 0], [0, 1], [1, 1], [1, 2], [2, 2]]
  ];
  // Một hình gồm các ô và một chấm nằm ở ô đầu tiên
  const turnCells = (cells, k) => {
    let out = cells;
    for (let i = 0; i < k; i++) out = out.map(([x, y]) => [2 - y, x]);
    return out;
  };
  const mirrorCells = cells => cells.map(([x, y]) => [2 - x, y]);
  const cellKey = cells => `${cells[0]}/${cells.map(String).sort().join(';')}`;
  const drawCells = (cells, ox, oy, s = 30, color = '#93c5fd') => cells.map(([x, y]) => rect(ox + x * s, oy + y * s, s, s, color, `stroke="${COL.ink}" stroke-width="2.5"`)).join('') +
    circle(ox + cells[0][0] * s + s / 2, oy + cells[0][1] * s + s / 2, s / 4.5, COL.red);
  const option = cells => svg(100, 100, drawCells(cells, 5, 5));

  function pickShape(r) {
    for (;;) {
      const base = turnCells(shuffle(r, pick(r, SHAPES)), int(r, 0, 3));
      const all = [0, 1, 2, 3].flatMap(k => [cellKey(turnCells(base, k)), cellKey(turnCells(mirrorCells(base), k))]);
      if (new Set(all).size === 8) return base; // hình không đối xứng
    }
  }

  const original = base => svg(130, 130, drawCells(base, 20, 20));
  // Bản sao trượt sang phải rồi xoay thêm một nấc; các ↻ phía trên đếm số nấc
  const turnFrame = (base, k, extra = '') => svg(260, 180,
    Array.from({ length: k }, (_, n) => pop(text(130 + (n - (k - 1) / 2) * 36, 18, '↻', 32, COL.green), n === k - 1 ? 1 : 0)).join('') +
    drawCells(base, 20, 60, 28, '#e2e8f0') + text(140, 102, '➜', 30, COL.green) +
    (k === 1 ? fly(spin(drawCells(base, 165, 60, 28), 207, 102, 90, 1), -145, 0) : spin(drawCells(base, 165, 60, 28), 207, 102, k * 90, 0.6, (k - 1) * 90)) + extra);

  function rotate(r) {
    const base = pickShape(r);
    const k = int(r, 1, 3);
    const keys = new Map();
    const add = cells => { keys.set(cellKey(cells), cells); return cellKey(cells); };
    const right = add(turnCells(base, k));
    const wrong = [0, 1, 2, 3].map(i => add(turnCells(mirrorCells(base), i)));
    const c = choices(r, right, wrong);
    const bad = turnCells(base, k);
    return q('choice', 'Xoay hình này đi (không được lật) thì ra hình nào?', 'Turn the shape. Which one is it?', 'Tìm chấm đỏ, rồi xem ô nào đứng cạnh nó.', original(base),
      { options: c.options.map(key => option(keys.get(key))), answer: c.answer },
      [
        ...Array.from({ length: k }, (_, n) => ({ say: `Xoay ${n + 1} nấc.`, draw: turnFrame(base, n + 1) })),
        { say: 'Đúng hình này!', draw: svg(130, 130, drawCells(bad, 20, 20) + yes(112, 18, 0.3)) },
        { say: 'Hình bị LẬT thì không được.', draw: svg(260, 150,
          drawCells(bad, 20, 30) + text(130, 75, '⇋', 34, COL.red) +
          group(drawCells(bad, 150, 30, 30, '#fecdd3'), 'class="tt-flip" style="transform-origin:195px 75px"') + no(195, 75, 1.8, 90)) }
      ]);
  }

  function mirror(r) {
    const base = pickShape(r);
    const keys = new Map();
    const add = cells => { keys.set(cellKey(cells), cells); return cellKey(cells); };
    const right = add(mirrorCells(base));
    const c = choices(r, right, [0, 1, 2, 3].map(i => add(turnCells(base, i))));
    const glass = line(130, 10, 130, 140, COL.teal, 6);
    const pairs = (extra) => svg(260, 150, drawCells(base, 20, 30) + glass + extra);
    const image = mirrorCells(base);
    const dot = (cells, ox) => [ox + cells[0][0] * 30 + 15, 30 + cells[0][1] * 30 + 15];
    const [ax, ay] = dot(base, 20), [bx] = dot(image, 150);
    return q('choice', 'Soi hình vào gương thì thấy hình nào?', 'Which is the mirror image?', 'Ô nào gần gương thì trong gương cũng gần gương.', pairs(text(195, 75, '?', 46)),
      { options: c.options.map(key => option(keys.get(key))), answer: c.answer },
      [
        { say: 'Lật qua gương như lật trang sách.', draw: svg(260, 150, drawCells(base, 20, 30, 30, '#e2e8f0') + glass + group(drawCells(base, 20, 30), 'class="tt-flip" style="transform-origin:130px 75px"')) },
        { say: 'Chấm đỏ cách gương bằng nhau.', draw: pairs(drawCells(image, 150, 30, 30, '#e2e8f0') +
          line(ax, ay, 130, ay, COL.gold, 4, 'stroke-dasharray="6 6"') + show(line(130, ay, bx, ay, COL.gold, 4, 'stroke-dasharray="6 6"'), 1) +
          fly(circle(bx, ay, 7, COL.red), ax - bx, 0, 0.5)) },
        { say: 'Đây là hình trong gương.', draw: pairs(pop(drawCells(image, 150, 30)) + yes(242, 18, 0.5, 30)) }
      ]);
  }

  /* ========== 6. Đếm khối ========== */
  function cubes(r) {
    let h;
    let total;
    do {
      h = [0, 1, 2].map(() => [0, 0, 0]);
      // càng ra phía trước càng thấp, để không cột nào bị che mất
      for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) {
        const max = Math.min(x ? h[x - 1][y] : 3, y ? h[x][y - 1] : 3);
        h[x][y] = int(r, Math.max(0, max - 2), max);
      }
      total = h.flat().reduce((a, b) => a + b, 0);
    } while (total < 6 || total > 18);
    const W = 30, D = 17, H = 32;
    const P = (x, y, z) => [150 + (x - y) * W, 120 + (x + y) * D - z * H];
    const cube = (x, y, z, c) => [
      poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], c[0]),
      poly([P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)], c[1]),
      poly([P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)], c[2])
    ].join('').replace(/\/>/g, ` stroke="${COL.ink}" stroke-width="1.5" stroke-linejoin="round"/>`);
    const columns = [];
    for (let s = 0; s <= 4; s++) for (let x = 0; x < 3; x++) { const y = s - x; if (y >= 0 && y < 3 && h[x][y]) columns.push([x, y]); }
    const blue = ['#bfdbfe', '#3b82f6', '#1d4ed8'], gold = ['#fef08a', '#fbbf24', '#d97706'], grey = ['#f1f5f9', '#cbd5e1', '#94a3b8'];
    const scene = (counted, sumText = '') => {
      let body = '', labels = '', front = '';
      columns.forEach(([x, y], i) => {
        const col = counted < 0 ? blue : i === counted ? gold : i < counted ? blue : grey;
        let stack = '';
        for (let z = 0; z < h[x][y]; z++) stack += cube(x, y, z, col);
        // cột đứng trước che cột đang đếm thì mờ đi, để bé thấy đủ từng viên
        const now = columns[counted];
        const blocks = now && x + y > now[0] + now[1] && Math.abs(x - y - (now[0] - now[1])) <= 1;
        body += blocks ? group(stack, 'class="tt-ghost"') : stack;
        if (i === counted) {
          // đánh số từng viên 1, 2, 3 ngay trên mặt khối
          for (let z = 0; z < h[x][y]; z++) {
            const [tx, ty] = P(x + 0.5, y + 1, z + 0.5);
            front += pop(circle(tx, ty, 10, '#fff', `stroke="${COL.ink}" stroke-width="1.5"`) + text(tx, ty, z + 1, 14), 0.7 + z * 0.5);
          }
        } else if (counted >= 0 && i < counted) {
          const [tx, ty] = P(x + 0.5, y + 0.5, h[x][y]);
          labels += pop(text(tx, ty, h[x][y], 18));
        }
      });
      return svg(300, 275, body + labels + front + (sumText ? pop(text(150, 255, sumText, 30, COL.gold), 0.4) : ''));
    };
    let sum = 0;
    const counting = columns.map(([x, y], i) => {
      const before = sum;
      sum += h[x][y];
      return { say: i ? `Cột này ${h[x][y]} khối: ${before} + ${h[x][y]} = ${sum}.` : `Đếm từng cột, từ phía sau ra. Cột đầu: ${sum} khối.`, draw: scene(i, i ? `${before} + ${h[x][y]} = ${sum}` : `${sum}`) };
    });
    return q('number', 'Có tất cả bao nhiêu khối lập phương?', 'How many cubes?', 'Đếm từng cột, nhớ cả khối bị che ở dưới.', scene(-1), { answer: total },
      [...counting, { say: `Tất cả có ${total} khối.`, draw: scene(columns.length, `= ${total}`) }]);
  }

  /* ========== 7. Thước xếp chồng ========== */
  // Điểm (x, y) có nằm trên thước i không (khớp với hình vẽ trong layers)
  function onStrip(i, x, y) {
    const a = -(i * 36 - 90) * Math.PI / 180;
    const u = 150 + (x - 150) * Math.cos(a) - (y - 150) * Math.sin(a);
    const v = 150 + (x - 150) * Math.sin(a) + (y - 150) * Math.cos(a);
    return u >= 60 && u <= 270 && v >= 166 && v <= 186;
  }
  // Đọc được thứ tự: mỗi cặp lớp liền nhau phải có chỗ đè lên nhau nhìn thấy được, và số thước không bị che
  function stackReadable(order) {
    return order.every((i, k) => {
      const a = (i * 36 - 90) * Math.PI / 180;
      const lx = 150 + 102 * Math.cos(a) - 26 * Math.sin(a), ly = 150 + 102 * Math.sin(a) + 26 * Math.cos(a);
      if (order.slice(k + 1).some(j => onStrip(j, lx, ly))) return false;
      if (k === order.length - 1) return true;
      let seen = 0;
      for (let x = 30; x < 270; x += 3) for (let y = 30; y < 270; y += 3) {
        if (onStrip(i, x, y) && onStrip(order[k + 1], x, y) && !order.slice(k + 2).some(j => onStrip(j, x, y))) seen++;
      }
      return seen >= 12;
    });
  }

  function layers(r) {
    const colors = [COL.red, COL.blue, COL.green, COL.gold, COL.violet];
    let order; // từ dưới lên trên
    do order = shuffle(r, [0, 1, 2, 3, 4]); while (!stackReadable(order));
    const ask = pick(r, [['ở lớp GIỮA', 2], ['ở lớp DƯỚI CÙNG', 0], ['ở lớp GIỮA', 2], ['nằm ngay DƯỚI thước trên cùng', 3]]);
    const angle = i => i * 36 - 90;
    const strip = i => group(
      rect(60, 166, 210, 20, colors[i], `stroke="${COL.ink}" stroke-width="2" rx="4"`) +
      circle(252, 176, 9.5, '#fff') + text(252, 176, i + 1, 14),
      `transform="rotate(${angle(i)} 150 150)"`);
    const top = order.slice().reverse();
    const askAt = 4 - ask[1]; // vị trí được hỏi, tính từ trên xuống
    const slotY = n => 55 + n * 48;
    const chip = (i, n) => rect(315, slotY(n) - 15, 90, 30, colors[i], `stroke="${COL.ink}" stroke-width="2" rx="6"`) + circle(390, slotY(n), 11, '#fff') + text(390, slotY(n), i + 1, 15);
    // Khay bên phải: xếp thước đã nhấc ra theo thứ tự trên xuống dưới
    const tray = (filled, fresh = -1, mark = '') => text(360, 20, '⬆', 22, COL.ink) + text(360, 285, '⬇', 22, COL.ink) +
      [0, 1, 2, 3, 4].map(n => {
        if (n < filled) return n === fresh ? fly(chip(top[n], n), -165, 150 - slotY(n), 0.7) : chip(top[n], n);
        return rect(315, slotY(n) - 15, 90, 30, 'none', `stroke="${COL.line}" stroke-width="2" stroke-dasharray="6 6" rx="6"`) + (n === askAt ? text(360, slotY(n), '?', 24, COL.red) : '');
      }).join('') + mark;
    const pile = (gone, away = -1, side = '') => svg(420, 300, order.filter(i => !gone.includes(i)).map(i => {
      if (i !== away) return strip(i);
      const a = angle(i) * Math.PI / 180;
      return group(strip(i), `class="tt-away" style="--dx:${(Math.cos(a) * 170).toFixed(0)}px;--dy:${(Math.sin(a) * 170).toFixed(0)}px"`);
    }).join('') + side);
    const target = order[ask[1]];
    const peel = top.slice(0, askAt + 1).map((i, n) => ({
      say: 'Nhấc thước trên cùng ra.',
      draw: pile(top.slice(0, n), i, tray(n + 1, n))
    }));
    return q('choice', `Thước số mấy ${ask[0]}?`, 'Which ruler is it?', 'Thước trên cùng là thước không bị ai đè. Nhấc nó ra rồi xem tiếp.', pile([], -1, tray(0)),
      { options: [1, 2, 3, 4, 5].map(n => `Số ${n}`), answer: target },
      [
        ...peel,
        { say: `Đáp án: số ${target + 1}.`, draw: pile(top.slice(0, askAt + 1), -1, tray(askAt + 1, -1, halo(309, slotY(askAt) - 21, 102, 42, 'class="tt-blink"') + yes(300, slotY(askAt), 0.4, 26))) }
      ]);
  }

  /* ========== 8, 9. Cân ========== */
  const FRUIT = ['🍎', '🍊', '🥭', '🍍', '🍐', '🍋'];
  const many = (e, n, cx, y, size = 24, delay = null) => {
    const per = 4;
    return Array.from({ length: n }, (_, i) => {
      const row = Math.floor(i / per), inRow = Math.min(per, n - row * per);
      const t = text(cx + (i % per - (inRow - 1) / 2) * (size + 3), y - row * (size + 3), e, size);
      return delay === null ? t : pop(t, delay + i * 0.15);
    }).join('');
  };
  const scale = (y, left, right) => line(40, y, 320, y, COL.ink, 6) + poly([[180, y], [160, y + 24], [200, y + 24]], COL.ink) + left + right;

  function balanceChain(r) {
    const [A, B, C] = shuffle(r, FRUIT);
    const a = int(r, 2, 3), b = int(r, 2, 4);
    const s1 = scale(70, many(B, 1, 100, 52, 30), many(A, a, 260, 52));
    const s2 = scale(190, many(C, 1, 100, 172, 30), many(B, b, 260, 172));
    const fig = svg(360, 220, s1 + s2);
    const wide = (left, right) => svg(420, 120, line(15, 80, 405, 80, COL.ink, 6) + poly([[200, 80], [180, 104], [220, 104]], COL.ink) + left + right);
    const px = i => 270 + (i - (b - 1) / 2) * 76;
    const bunch = i => many(A, a, px(i), 62, 20);
    const swap = wide(many(C, 1, 70, 60, 34), Array.from({ length: b }, (_, i) =>
      hide(text(px(i), 60, B, 32), 0.8 + i * 0.9) + pop(bunch(i), 0.9 + i * 0.9)).join(''));
    const counted = wide(many(C, 1, 70, 60, 34), Array.from({ length: b }, (_, i) => bunch(i) +
      Array.from({ length: a }, (_, j) => pop(text(px(i) + (j - (a - 1) / 2) * 23, 36, i * a + j + 1, 17, COL.red), (i * a + j) * 0.3)).join('')).join(''));
    return q('number', `1 ${C} nặng bằng mấy ${A}?`, 'Fill in the number.', `Đổi mỗi ${B} thành ${A}.`, fig, { answer: a * b, keep: true },
      [
        { say: `1 ${B} = ${a} ${A}`, draw: wide(many(B, 1, 70, 60, 34), pop(many(A, a, 270, 62, 24), 0.5)) },
        { say: `1 ${C} = ${b} ${B}`, draw: wide(many(C, 1, 70, 60, 34), pop(many(B, b, 270, 60, 28), 0.5)) },
        { say: `Đổi từng ${B} thành ${A}.`, draw: swap },
        { say: `Đếm: ${a * b}.`, draw: counted }
      ]);
  }

  function balanceShapes(r) {
    const [s1, s2, s3] = shuffle(r, ['circle', 'square', 'triangle', 'star']);
    const t = int(r, 2, 4), sum = int(r, 5, 9);
    const S = (k, x, y) => shape(k, x, y, 30, { circle: COL.teal, square: COL.blue, triangle: COL.violet, star: COL.gold }[k]);
    const first = y => scale(y, S(s1, 80, y - 20) + S(s2, 120, y - 20), text(260, y - 22, sum, 30));
    const second = (y, cover) => scale(y, S(s1, 60, y - 20) + S(s2, 100, y - 20) + S(s3, 140, y - 20) + (cover ? pop(rect(42, y - 40, 76, 40, COL.soft, 'rx="10"') + text(80, y - 20, sum, 26), 0.4) : ''), text(260, y - 22, sum + t, 30));
    const third = y => scale(y, S(s3, 80, y - 20) + S(s3, 120, y - 20), text(260, y - 22, '?', 30));
    const badge = n => circle(16, 20, 13, COL.blue) + text(16, 20, n, 16, '#fff');
    const deduce = (y, body) => rect(70, y - 24, 220, 48, '#fef9c3', `stroke="${COL.gold}" stroke-width="2" rx="14"`) + body;
    return q('number', 'Dấu ? là số mấy?', 'Find the number.', 'Hai hình ở cân trên cũng có mặt ở cân giữa.', svg(360, 300, first(60) + second(160, false) + third(260)), { answer: 2 * t, keep: true },
      [
        // Điều rút ra từ cân 1 được đóng khung, rồi chính cái khung đó bay xuống cân 2
        { say: `Cân 1: hai hình này = ${sum}.`, draw: svg(360, 170, badge(1) + first(60) + deduce(135, S(s1, 130, 135) + text(160, 135, '+', 24) + S(s2, 190, 135) + text(225, 135, '=', 26) + text(260, 135, sum, 28))) },
        { say: `Cân 2: thay hai hình bằng ${sum}.`, draw: svg(360, 170, badge(2) + second(60, false) + halo(42, 22, 76, 36, 'class="tt-blink"') +
          fly(rect(42, 20, 76, 40, '#fde68a', `stroke="${COL.gold}" stroke-width="3" rx="10"`) + text(80, 40, sum, 26), 100, -95, 1.2) +
          show(deduce(135, text(115, 135, sum, 28) + text(145, 135, '+', 24) + S(s3, 180, 135) + text(215, 135, '=', 26) + text(250, 135, sum + t, 28)), 2.3)) },
        { say: `${sum} thêm ${t} thì được ${sum + t}.`, draw: svg(360, 170, badge(3) +
          Array.from({ length: sum + t }, (_, n) => pop(rect(12 + n * 26, 44, 22, 22, n < sum ? '#cbd5e1' : COL.gold, `stroke="${COL.ink}" rx="4"`), n * 0.15)).join('') +
          text(12 + sum * 13, 86, sum, 22) + Array.from({ length: t }, (_, n) => pop(text(23 + (sum + n) * 26, 55, n + 1, 15), 2 + n * 0.4)).join('') +
          show(deduce(135, S(s3, 150, 135) + text(185, 135, '=', 26) + text(220, 135, t, 30, COL.green)), 2.2 + t * 0.4)) },
        { say: `Hai hình: ${t} + ${t} = ${2 * t}.`, draw: svg(360, 170, badge(4) + third(60) + [80, 120].map((x, i) => pop(circle(x, 14, 12, COL.green) + text(x, 14, t, 16, '#fff'), 0.2 + i * 0.3)).join('') + [0, 1].map(g => Array.from({ length: t }, (_, n) => {
          const x = 80 + g * 40 - (t * 20) / 2 + n * 20 + (g ? 40 : -20);
          return pop(rect(x, 95, 18, 18, COL.gold, `stroke="${COL.ink}" rx="3"`) + text(x + 9, 104, g * t + n + 1, 13), 0.4 + (g * t + n) * 0.35);
        }).join('')).join('') + show(deduce(145, text(180, 145, `${t} + ${t} = ${2 * t}`, 28, COL.green)), 0.6 + 2 * t * 0.35)) }
      ]);
  }

  /* ========== 10. Phép tính bằng hình ========== */
  function picEq(r) {
    const [A, B, C] = shuffle(r, ['🐥', '🐑', '🐷', '🐸', '🐰']);
    const [a, b, c] = shuffle(r, [1, 2, 3, 4, 5]).slice(0, 3);
    const val = { [A]: a, [B]: b, [C]: c };
    const rows = [[[A, A, A], 3 * a], [[A, B, B], a + 2 * b], [[B, C, C], b + 2 * c]];
    const last = [C, A, B];
    const eq = (items, result, y, known, delay = 0) => items.map((e, i) => {
      const x = 50 + i * 80;
      const face = known.includes(e) ? pop(circle(x, y, 19, COL.soft) + text(x, y, val[e], 26), delay) : text(x, y, e, 34);
      return face + (i < 2 ? text(x + 40, y, '+', 26) : '');
    }).join('') + text(260, y, '=', 26) + text(310, y, result, 28);
    const all = (known, delay) => rows.map((row, i) => eq(row[0], row[1], 30 + i * 55, known, delay)).join('') +
      line(20, 180, 340, 180) + eq(last, '?', 210, known, delay);
    const total = a + b + c;
    const ax = i => 50 + i * 80;
    const dotAt = (cx, n) => [cx - 14 + (n % 3) * 14, 66 + Math.floor(n / 3) * 14];
    const tag = (x, e, delay) => pop(circle(x + 22, 13, 12, COL.green, 'stroke="#fff" stroke-width="2"') + text(x + 22, 13, val[e], 16, '#fff'), delay);
    // Khung kết luận: "🐥 = 3"
    const found = (e, delay) => pop(rect(110, 122, 140, 46, '#fef9c3', `stroke="${COL.gold}" stroke-width="3" rx="14"`) + text(145, 146, e, 30) + text(180, 145, '=', 26) + text(218, 145, val[e], 32, COL.green), delay);
    // Chia số bên phải thành từng nhóm chấm, mỗi nhóm bay về một con. Con đã biết mang sẵn số.
    const share = (items, result, known, fresh) => {
      let sent = 0;
      const dots = items.map((e, i) => Array.from({ length: val[e] }, (_, n) => {
        const [x, y] = dotAt(ax(i), n);
        if (known.includes(e)) return circle(x, y, 5.5, COL.line);
        return fly(circle(x, y, 5.5, COL.gold), 310 - x, 40 - y, 0.4 + sent++ * 0.25);
      }).join('')).join('');
      const done = 0.9 + sent * 0.25;
      return svg(360, 175, eq(items, result, 30, []) + dots +
        items.map((e, i) => known.includes(e) ? tag(ax(i), e, 0) : e === fresh ? tag(ax(i), e, done) : '').join('') + found(fresh, done + 0.4));
    };
    const gather = () => svg(360, 150, eq(last, '?', 30, []) + last.map((e, i) => tag(ax(i), e, i * 0.4) +
      Array.from({ length: val[e] }, (_, n) => circle(...dotAt(ax(i), n), 5.5, COL.line)).join('')).join('') +
      pop(rect(60, 100, 240, 46, '#fef9c3', `stroke="${COL.gold}" stroke-width="3" rx="14"`) + text(180, 123, `${c} + ${a} + ${b} = ${total}`, 28, COL.green), 1.6));
    return q('number', 'Dấu ? là số mấy?', 'What number?', 'Bắt đầu từ hàng chỉ có một con vật.', svg(360, 240, all([], 0)), { answer: total, keep: true },
      [
        { say: 'Ba con giống nhau: chia đều.', draw: share(rows[0][0], rows[0][1], [], A) },
        { say: `Biết ${A} rồi, chia phần còn lại.`, draw: share(rows[1][0], rows[1][1], [A], B) },
        { say: `Biết ${B} rồi, tìm ${C}.`, draw: share(rows[2][0], rows[2][1], [B], C) },
        { say: 'Gộp lại.', draw: gather() }
      ]);
  }

  /* ========== 11. Tháp số ========== */
  function pyramid(r) {
    const a = int(r, 1, 5), b = int(r, 1, 5), c = int(r, 1, 5);
    const pos = { a: [60, 160], b: [160, 160], c: [260, 160], d: [110, 95], e: [210, 95], f: [160, 30] };
    const val = { a, b, c, d: a + b, e: b + c, f: a + 2 * b + c };
    const draw = (shown, ask, hi = []) => svg(320, 200, Object.entries(pos).map(([k, [x, y]]) => {
      const pts = [[x - 45, y], [x - 24, y - 30], [x + 24, y - 30], [x + 45, y], [x + 24, y + 30], [x - 24, y + 30]];
      const body = shown.includes(k) ? text(x, y, val[k], 28) : k === ask ? text(x, y, '?', 32, COL.red) : '';
      return poly(pts, hi.includes(k) ? '#fde68a' : '#fef9c3', `stroke="${COL.ink}" stroke-width="2"`) + (hi.includes(k) && shown.includes(k) ? pop(body, 0.3) : body);
    }).join(''));
    const start = ['a', 'd', 'c'];
    const strip = tag => tag.replace(/^<svg[^>]*>|<\/svg>$/g, '');
    // Hai số bên dưới bay lên ô trên rồi thành tổng
    const up = (shown, low1, low2, high) => svg(320, 200, strip(draw(shown, high === 'f' ? '' : 'f', [low1, low2, high])) +
      [low1, low2].map((k, n) => hide(fly(text(pos[high][0] + (n ? 18 : -18), pos[high][1], val[k], 24, COL.blue), pos[k][0] - pos[high][0] - (n ? 18 : -18), pos[k][1] - pos[high][1], 0.3), 1.6)).join('') +
      hide(text(pos[high][0], pos[high][1], '+', 24, COL.green), 1.6) + show(pop(text(...pos[high], val[high], 30, COL.green), 1.7), 1.7));
    // Tìm số còn thiếu: lấy chấm của ô trên, bớt phần đã biết, phần còn lại rơi vào ô trống
    const missing = svg(320, 250, strip(draw(start, 'f', ['a', 'b', 'd'])) + Array.from({ length: val.d }, (_, n) => {
      const x = 160 + (n - (val.d - 1) / 2) * 26;
      return n < a ? circle(x, 225, 9, COL.blue) + no(x, 225, 0.6 + n * 0.15, 24)
        : circle(x, 225, 9, '#e2e8f0') + fly(circle(x, 225, 9, COL.gold), 0, 0) + hide(fly(circle(pos.b[0] + (n - a - (b - 1) / 2) * 13, pos.b[1] + 18, 5, COL.gold), x - pos.b[0] - (n - a - (b - 1) / 2) * 13, 225 - pos.b[1] - 18, 1.8), 9);
    }).join('') + pop(text(...pos.b, b, 28, COL.green), 2.8));
    return q('number', 'Ô trên bằng tổng hai ô ngay dưới nó. Ô ? là số mấy?', 'Fill in the blank.', 'Tìm ô còn trống ở hàng dưới trước.', draw(start, 'f'), { answer: val.f },
      [
        { say: 'Hai ô dưới gộp thành ô trên.', draw: up(['a', 'b', 'c'], 'a', 'b', 'd') },
        { say: `Ô trống: ${val.d} bớt ${a} còn ${b}.`, draw: missing },
        { say: `${b} + ${c} = ${val.e}`, draw: up(['a', 'b', 'c', 'd'], 'b', 'c', 'e') },
        { say: `${val.d} + ${val.e} = ${val.f}`, draw: up(['a', 'b', 'c', 'd', 'e'], 'd', 'e', 'f') }
      ]);
  }

  /* ========== 12. Số quanh tam giác ========== */
  function triSum(r) {
    const parts = [int(r, 0, 6), int(r, 1, 6), int(r, 1, 6)];
    const sum = parts[0] + parts[1] + parts[2];
    const hole = int(r, 0, 2);
    const at = [[108, 80], [192, 80], [150, 148]];
    const draw = (values, extra = '') => svg(300, 230,
      poly([[150, 15], [20, 190], [280, 190]], '#fff', `stroke="${COL.ink}" stroke-width="3"`) +
      [[150, 15], [20, 190], [280, 190]].map(([x, y]) => line(150, 115, x, y, COL.ink, 2)).join('') +
      values.map((v, i) => text(...at[i], v, 28)).join('') + text(150, 213, sum, 28, COL.blue) + extra);
    const shown = parts.map((v, i) => i === hole ? '?' : v);
    const known = parts.filter((_, i) => i !== hole);
    const both = known[0] + known[1];
    const holeAt = at[hole];
    const color = n => n < known[0] ? COL.blue : n < both ? COL.violet : COL.gold;
    const dx = n => 150 + (n - (sum - 1) / 2) * Math.min(22, 270 / sum);
    const board = (values, body) => svg(300, 270, draw(values).replace(/^<svg[^>]*>|<\/svg>$/g, '') + body);
    return q('number', 'Ba số trong tam giác cộng lại bằng số xanh. Số còn thiếu là mấy?', 'Write the missing number.', 'Cộng hai số đã biết trước.', draw(shown), { answer: parts[hole] },
      [
        { say: `Có ${sum} chấm.`, draw: board(shown, Array.from({ length: sum }, (_, n) => fly(circle(dx(n), 250, 8, COL.gold), 150 - dx(n), -37, 0.2 + n * 0.12)).join('')) },
        { say: 'Tô phần đã biết.', draw: board(shown, Array.from({ length: sum }, (_, n) => circle(dx(n), 250, 8, COL.gold) + (n < both ? show(circle(dx(n), 250, 8.5, color(n)), 0.5 + n * 0.25) : '')).join('')) },
        { say: `Còn lại ${parts[hole]}.`, draw: board(shown.map((v, i) => i === hole ? '' : v), Array.from({ length: sum }, (_, n) => n < both ? circle(dx(n), 250, 8, color(n))
          : hide(fly(circle(holeAt[0], holeAt[1], 6, COL.gold), dx(n) - holeAt[0], 250 - holeAt[1], 0.3 + (n - both) * 0.2), 2.2) ).join('') + pop(text(...holeAt, parts[hole], 32, COL.green), 2.3)) }
      ]);
  }

  /* ========== 13. Lưới 4×4 ========== */
  const units = [];
  for (let i = 0; i < 4; i++) units.push(['Hàng', [0, 1, 2, 3].map(j => i * 4 + j)], ['Cột', [0, 1, 2, 3].map(j => j * 4 + i)]);
  // Ô kế tiếp điền được ngay: một hàng hoặc cột chỉ còn đúng một chỗ trống
  function nextCell(g) {
    for (const [name, cells] of units) {
      const empty = cells.filter(i => !g[i]);
      if (empty.length === 1) return { i: empty[0], v: 10 - cells.reduce((s, i) => s + g[i], 0), name, cells };
    }
    return null;
  }

  function sudoku(r) {
    const row = shuffle(r, [1, 2, 3, 4]);
    const answer = [row, [row[2], row[3], row[0], row[1]], [row[1], row[0], row[3], row[2]], [row[3], row[2], row[1], row[0]]].flat();
    const given = answer.slice();
    let removed = 0;
    for (const i of shuffle(r, [...given.keys()])) {
      if (removed === 7) break;
      const old = given[i];
      given[i] = 0;
      const g = given.slice();
      let n;
      while ((n = nextCell(g))) g[n.i] = n.v;
      if (g.includes(0)) given[i] = old; else removed++;
    }
    const draw = (g, hi = [], fresh = -1) => svg(240, 240, g.map((v, i) => {
      const x = 20 + (i % 4) * 50, y = 20 + Math.floor(i / 4) * 50;
      return rect(x, y, 50, 50, i === fresh ? '#bbf7d0' : hi.includes(i) ? '#fef3c7' : '#fff', `stroke="${COL.ink}" stroke-width="2"`) +
        (v ? (i === fresh ? pop(text(x + 25, y + 25, v, 28, COL.green), 0.6) : text(x + 25, y + 25, v, 28)) : '');
    }).join(''));
    // Dưới lưới là bốn số 1-4: gạch số đã có, số còn lại bay vào ô trống
    const solveStep = (g, cells, fresh, v) => {
      const have = cells.filter(i => i !== fresh).map(i => g[i]);
      const tx = n => 45 + (n - 1) * 50;
      const fx = 45 + (fresh % 4) * 50, fy = 45 + Math.floor(fresh / 4) * 50;
      const empty = g.slice();
      empty[fresh] = 0;
      return svg(240, 300, draw(empty, cells).replace(/^<svg[^>]*>|<\/svg>$/g, '') + [1, 2, 3, 4].map(n =>
        circle(tx(n), 265, 20, '#fff', `stroke="${COL.ink}" stroke-width="2"`) + text(tx(n), 265, n, 24) +
        (have.includes(n) ? no(tx(n), 265, 0.4 + have.indexOf(n) * 0.5, 44) : '')).join('') +
        fly(text(fx, fy, v, 30, COL.green), tx(v) - fx, 265 - fy, 2.1));
    };
    const steps = [];
    const g = given.slice();
    let n;
    while ((n = nextCell(g))) {
      g[n.i] = n.v;
      steps.push({ say: `Còn thiếu số ${n.v}.`, draw: solveStep(g, n.cells, n.i, n.v) });
    }
    steps.push({ say: 'Xong!', draw: draw(g) });
    return q('grid', 'Điền 1, 2, 3, 4 sao cho mỗi hàng, mỗi cột có đủ cả bốn số.', 'Fill in 1, 2, 3, 4.', 'Tìm hàng hoặc cột chỉ còn thiếu một ô.', '', { given, answer, de: draw(given) }, steps);
  }

  /* ========== 14. Đếm hình vuông ========== */
  function countSquares(r) {
    const [w, h] = pick(r, [[2, 2], [3, 2], [4, 2], [3, 3]]);
    const s = 55, colors = [COL.gold, COL.red, COL.violet];
    const grid = (extra = '') => svg(w * s + 20, h * s + 20, Array.from({ length: w * h }, (_, i) => rect(10 + (i % w) * s, 10 + Math.floor(i / w) * s, s, s, '#fff', `stroke="${COL.ink}" stroke-width="2.5"`)).join('') + extra);
    const steps = [];
    let count = 0;
    for (let k = 1; k <= Math.min(w, h); k++) {
      for (let y = 0; y + k <= h; y++) for (let x = 0; x + k <= w; x++) {
        count++;
        steps.push({
          say: `${k === 1 ? 'Hình vuông nhỏ' : `Hình vuông to cạnh ${k} ô`}: đếm được ${count}.`,
          draw: grid(pop(rect(10 + x * s + 3, 10 + y * s + 3, k * s - 6, k * s - 6, colors[k - 1], 'opacity="0.55"')) + text(10 + (x + k / 2) * s, 10 + (y + k / 2) * s, count, 24))
        });
      }
    }
    const sizes = Array.from({ length: Math.min(w, h) }, (_, i) => [i + 1, (w - i) * (h - i)]);
    const H = h * s + 20;
    // Hàng tổng kết: "■ 4 + ■ 1 = 5", rộng đủ để không dính chữ
    const total = Math.max(w * s + 20, sizes.length * 90 + 80);
    const left = (total - (w * s + 20)) / 2;
    steps.push({ say: `Tất cả: ${count}.`, draw: svg(total, H + 70, group(grid().replace(/^<svg[^>]*>|<\/svg>$/g, ''), `transform="translate(${left} 0)"`) + sizes.map(([k, n], i) => {
      const x = 40 + i * 90;
      return pop(rect(x - 8 * k - 4, H + 35 - 5 * k, 10 * k, 10 * k, colors[k - 1]) + text(x + 18, H + 35, n, 24) + (i < sizes.length - 1 ? text(x + 48, H + 35, '+', 24) : ''), i * 0.5);
    }).join('') + pop(text(sizes.length * 90 + 35, H + 35, `= ${count}`, 28, COL.green), sizes.length * 0.5)) });
    return q('number', 'Có tất cả bao nhiêu hình vuông?', 'How many squares?', 'Đừng quên những hình vuông to ghép từ nhiều ô.', grid(), { answer: count }, steps);
  }

  /* ========== 15. Xếp hàng ========== */
  function queue(r) {
    const name = pick(r, ['Mây', 'Na', 'Bo', 'Lan']);
    const front = int(r, 3, 6), back = int(r, 3, 6), total = front + back - 1;
    const W = total * 34 + 20;
    const cx = i => 27 + i * 34;
    const kids = Array.from({ length: total }, (_, i) => text(cx(i), 55, i === front - 1 ? '👧' : '🧒', 24)).join('');
    const tag = (i, y, n, color, delay) => pop(circle(cx(i), y, 13, color) + text(cx(i), y, n, 15, '#fff'), delay);
    const row = body => svg(W, 125, kids + text(20, 118, '⬅ đầu', 13) + text(W - 24, 118, 'cuối ➡', 13) + body);
    const fromFront = d => Array.from({ length: front }, (_, i) => tag(i, 22, i + 1, COL.green, d ? i * 0.35 : 0)).join('');
    const fromBack = d => Array.from({ length: back }, (_, i) => tag(total - 1 - i, 90, i + 1, COL.red, d ? i * 0.35 : 0)).join('');
    return q('number', `${name} đứng thứ ${front} tính từ đầu hàng và thứ ${back} tính từ cuối hàng. Hàng có mấy bạn?`, 'How many children are in the line?', `Vẽ ra và nhớ: ${name} chỉ được đếm một lần.`, svg(300, 90, text(60, 45, '➜', 34, COL.green) + text(150, 45, '👧', 44) + text(240, 45, '⬅', 34, COL.red)), { answer: total },
      [
        { say: `Đếm từ đầu: ${front}.`, draw: row(fromFront(true)) },
        { say: `Đếm từ cuối: ${back}.`, draw: row(fromFront(false) + fromBack(true)) },
        { say: `${name} bị đếm 2 lần!`, draw: row(fromFront(false) + fromBack(false) + rect(cx(front - 1) - 17, 6, 34, 100, 'none', `stroke="${COL.gold}" stroke-width="5" rx="12" class="tt-blink"`)) },
        { say: `Có ${total} bạn.`, draw: row(Array.from({ length: total }, (_, i) => tag(i, 22, i + 1, COL.blue, i * 0.3)).join('')) }
      ]);
  }

  /* ========== 16, 17. Lịch và tuổi ========== */
  const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  function calendar(r) {
    const from = int(r, 0, 6), n = int(r, 3, 10);
    const to = (from + n) % 7;
    const dx = i => 34 + i * 62;
    const strip = (k) => svg(440, 130, DAYS.map((d, i) => {
      const x = 5 + i * 62;
      return rect(x, 45, 58, 44, i === (from + k) % 7 ? '#fde68a' : '#fff', `stroke="${COL.ink}" stroke-width="2" rx="8"`) + text(x + 29, 67, d.replace('Thứ ', 'T.').replace('Chủ nhật', 'CN'), 14);
    }).join('') + text(dx(from), 112, '🏁', 20) + Array.from({ length: k }, (_, j) => {
      const day = (from + j + 1) % 7, y = j < 7 ? 22 : 112;
      const badge = circle(dx(day), y, 13, COL.red) + text(dx(day), y, j + 1, 15, '#fff');
      return j === k - 1 ? pop(badge, 0.2) : badge;
    }).join(''));
    const c = choices(r, DAYS[to], [DAYS[(to + 1) % 7], DAYS[(to + 6) % 7], DAYS[(to + 2) % 7]]);
    return q('choice', `Hôm nay là ${DAYS[from]}. ${n} ngày nữa là thứ mấy?`, `What day is it in ${n} days?`, 'Đếm từng ngày. Hết Chủ nhật lại quay về Thứ Hai.', strip(0),
      { options: c.options, answer: c.answer },
      Array.from({ length: n + 1 }, (_, k) => ({ say: k === 0 ? `Bắt đầu ở ${DAYS[from]}.` : k === n ? `Nhảy đủ ${n} ngày: đến ${DAYS[to]}.` : `Ngày thứ ${k}: ${DAYS[(from + k) % 7]}.`, draw: strip(k) })));
  }

  function age(r) {
    const name = pick(r, ['An', 'Bin', 'Na']);
    const past = int(r, 2, 4), then = int(r, 2, 5), future = int(r, 2, 5);
    const now = then + past, last = now + future;
    const total = past + future, x = i => 30 + i * 380 / total;
    const time = (marks, jumps = '') => svg(440, 130, line(30, 80, 410, 80) + Array.from({ length: total + 1 }, (_, i) => line(x(i), 74, x(i), 86, COL.ink, 2)).join('') +
      marks.map(([i, top, value, color]) => circle(x(i), 80, 8, color) + text(x(i), 108, top, 14) + pop(text(x(i), 48, value, 22, color))).join('') + jumps);
    const past_ = [0, `${past} năm trước`, then, COL.violet], now_ = [past, 'bây giờ', now, COL.blue], next_ = [total, `${future} năm nữa`, last, COL.green];
    // mỗi năm trôi qua là một bước nhảy +1
    const years = (a0, a1, fresh) => Array.from({ length: a1 - a0 }, (_, n) => {
      const i = a0 + n;
      const arc = `<path d="M${x(i)} 74 Q${(x(i) + x(i + 1)) / 2} 44 ${x(i + 1)} 74" fill="none" stroke="${COL.red}" stroke-width="3"/>` + text((x(i) + x(i + 1)) / 2, 22, '+1', 14, COL.red);
      return fresh ? pop(arc, 0.3 + n * 0.5) : arc;
    }).join('');
    return q('number', `${past} năm trước ${name} ${then} tuổi. ${future} năm nữa ${name} mấy tuổi?`, `How old will ${name} be?`, 'Tìm tuổi bây giờ trước.', time([[0, `${past} năm trước`, then, COL.violet], [past, 'bây giờ', '?', COL.blue], [total, `${future} năm nữa`, '?', COL.green]]), { answer: last },
      [
        { say: `${past} năm trước ${name} ${then} tuổi.`, draw: time([past_]) },
        { say: `${then} + ${past} = ${now}`, draw: time([past_, now_], years(0, past, true)) },
        { say: `${now} + ${future} = ${last}`, draw: time([past_, now_, next_], years(0, past) + years(past, total, true)) }
      ]);
  }

  /* ========== 18. Đường đi ========== */
  function paths(r) {
    const n = int(r, 2, 3), m = int(r, 2, 3);
    const colors = [COL.red, COL.green, COL.violet];
    const curve = (x1, x2, k, count) => `M${x1} 100 Q${(x1 + x2) / 2} ${100 + (k - (count - 1) / 2) * 90} ${x2} 100`;
    const road = (d, color, width, extra = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" pathLength="100" ${extra}/>`;
    const map = (extra = '', count = 0) => svg(400, 245,
      Array.from({ length: n }, (_, i) => road(curve(40, 200, i, n), COL.line, 4)).join('') +
      Array.from({ length: m }, (_, i) => road(curve(200, 360, i, m), COL.line, 4)).join('') + extra +
      [['A', 40], ['B', 200], ['C', 360]].map(([t, x]) => circle(x, 100, 20, COL.soft, `stroke="${COL.ink}" stroke-width="2"`) + text(x, 100, t, 20)).join('') +
      Array.from({ length: count }, (_, k) => {
        const badge = circle(200 + (k - (n * m - 1) / 2) * 40, 222, 16, colors[Math.floor(k / m)]) + text(200 + (k - (n * m - 1) / 2) * 40, 222, k + 1, 17, '#fff');
        return k === count - 1 ? pop(badge, 1.9) : badge;
      }).join(''));
    const steps = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      steps.push({
        say: `Đường ${i + 1} rồi đường ${j + 1}: cách thứ ${steps.length + 1}.`,
        draw: map(road(curve(40, 200, i, n), colors[i], 8, 'class="tt-draw"') + road(curve(200, 360, j, m), colors[i], 8, 'class="tt-draw" style="animation-delay:1s"'), steps.length + 1)
      });
    }
    steps.push({ say: `Mỗi đường từ A có ${m} cách đi tiếp. ${Array(n).fill(m).join(' + ')} = ${n * m} cách.`, draw: map('', n * m) });
    return q('number', 'Đi từ A đến C, phải qua B. Có mấy cách đi khác nhau?', 'How many ways from A to C?', 'Chọn một đường đầu tiên rồi đếm hết các đường đi tiếp.', map(), { answer: n * m }, steps);
  }

  /* ========== 19. Lập số ========== */
  function digits(r) {
    const zero = r() < 0.5;
    const set = shuffle(r, zero ? [0, ...shuffle(r, [1, 2, 3, 4, 5, 6, 7]).slice(0, 2)] : shuffle(r, [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3)).sort();
    const list = set.flatMap(a => a ? set.filter(b => b !== a).map(b => `${a}${b}`) : []);
    const card = (d, x, y, off = false) => rect(x - 22, y - 28, 44, 56, off ? '#e2e8f0' : '#fff', `stroke="${COL.ink}" stroke-width="2.5" rx="8"`) + text(x, y, d, 30);
    const cards = set.map((d, i) => card(d, 130 + i * 60, 40)).join('');
    const home = d => 130 + set.indexOf(d) * 60;
    const slots = [150, 210].map(x => rect(x - 24, 92, 48, 62, 'none', `stroke="${COL.line}" stroke-width="3" stroke-dasharray="6 6" rx="8"`)).join('');
    const listed = n => list.slice(0, n).map((v, i) => {
      const t = text(60 + (i % 4) * 80, 190 + Math.floor(i / 4) * 40, v, 28, COL.green);
      return i === n - 1 ? pop(t, 1.7) : t;
    }).join('');
    const move = (d, x, delay) => fly(card(+d, x, 123), home(+d) - x, -83, delay);
    const board = body => svg(360, 300, cards + slots + body);
    const steps = zero ? [{ say: '0 không đứng đầu.', draw: board(move(0, 150, 0.4) + no(150, 123, 1.6, 80)) }] : [];
    list.forEach((v, i) => steps.push({ say: `Được số ${v}.`, draw: board(move(v[0], 150, 0.2) + move(v[1], 210, 0.9) + listed(i + 1)) }));
    steps.push({ say: `Lập được ${list.length} số.`, draw: board(list.map((v, i) => pop(text(60 + (i % 4) * 80, 190 + Math.floor(i / 4) * 40, v, 28, COL.green) + circle(34 + (i % 4) * 80, 190 + Math.floor(i / 4) * 40, 10, COL.blue) + text(34 + (i % 4) * 80, 190 + Math.floor(i / 4) * 40, i + 1, 12, '#fff'), i * 0.35)).join('')) });
    return q('number', `Dùng các thẻ ${set.join(', ')}, lập được mấy số có hai chữ số khác nhau?`, 'How many 2-digit numbers can you make?', 'Viết ra theo thứ tự: chọn chữ số đứng trước.', svg(360, 80, cards), { answer: list.length }, steps);
  }

  /* ========== 20. Dãy số ========== */
  function sequence(r) {
    const inter = r() < 0.5;
    let nums, jumps, rule;
    if (inter) {
      const a = int(r, 10, 20), b = int(r, 1, 4), da = pick(r, [-2, -1, 2]), db = pick(r, [1, 2]);
      nums = [0, 1, 2, 3, 4, 5, 6].map(i => i % 2 ? b + db * (i - 1) / 2 : a + da * i / 2);
      jumps = [0, 1, 2, 3, 4].map(i => { const d = i % 2 ? db : da; return [i, i + 2, `${d > 0 ? '+' : '−'}${Math.abs(d)}`, i % 2 ? COL.violet : COL.green]; });
      rule = 'Có hai dãy đan xen nhau. Nhảy cách một số mà xem.';
    } else {
      const a = int(r, 1, 6), k = int(r, 1, 2);
      nums = [a];
      for (let i = 0; i < 5; i++) nums.push(nums[i] + k + i);
      jumps = [0, 1, 2, 3, 4].map(i => [i, i + 1, `+${k + i}`, COL.green]);
      rule = 'Mỗi bước cộng nhiều hơn bước trước 1.';
    }
    const n = nums.length, x = i => 30 + i * 380 / (n - 1);
    const draw = (count, reveal) => svg(440, 150, (inter ? nums.map((_, i) => circle(x(i), 80, 17, i % 2 ? '#ede9fe' : '#dcfce7')).join('') : '') + nums.map((v, i) => text(x(i), 80, i === n - 1 && !reveal ? '?' : v, 24, i === n - 1 ? COL.red : COL.ink)).join('') +
      jumps.slice(0, count).map(([i, j, label, color], k) => {
        const up = !inter || i % 2 === 0, y = up ? 62 : 98, peak = up ? 20 : 140;
        return `<path d="M${x(i)} ${y} Q${(x(i) + x(j)) / 2} ${peak} ${x(j)} ${y}" fill="none" stroke="${color}" stroke-width="3" pathLength="100" ${k === count - 1 ? 'class="tt-draw"' : ''}/>` + text((x(i) + x(j)) / 2, up ? 28 : 136, label, 16, color);
      }).join(''));
    return q('number', 'Số tiếp theo trong dãy là số mấy?', 'What number comes next?', inter ? 'Thử nhìn cách một số.' : 'Xem mỗi bước tăng thêm bao nhiêu.', draw(0, false), { answer: nums[n - 1] },
      [
        { say: rule, draw: draw(0, false) },
        ...jumps.slice(0, -1).map((j, i) => ({ say: `Từ ${nums[j[0]]} đến ${nums[j[1]]}: ${j[2]}.`, draw: draw(i + 1, false) })),
        { say: `Bước cuối ${jumps[jumps.length - 1][2]}: được ${nums[n - 1]}.`, draw: draw(jumps.length, true) }
      ]);
  }

  const type = (id, topic, sources, make) => ({ id, topic, sources, make });
  const TYPES = [
    type('xoay-ky-hieu', 'quyluat', ['mfk'], rotSymbols),
    type('o-chay-vong', 'quyluat', ['mfk'], wheelShade),
    type('ma-tran', 'quyluat', ['mfk'], matrix),
    type('day-so', 'quyluat', ['timo'], sequence),
    type('xoay-hinh', 'khonggian', ['mfk'], rotate),
    type('soi-guong', 'khonggian', ['mfk'], mirror),
    type('dem-khoi', 'khonggian', ['mfk', 'timo'], cubes),
    type('thuoc-chong', 'khonggian', ['mfk'], layers),
    type('can-doi', 'can', ['mfk', 'timo'], balanceChain),
    type('can-hinh', 'can', ['mfk'], balanceShapes),
    type('phep-tinh-hinh', 'so', ['mfk', 'timo'], picEq),
    type('thap-so', 'so', ['mfk'], pyramid),
    type('tam-giac-so', 'so', ['mfk'], triSum),
    type('luoi-so', 'suyluan', ['mfk'], sudoku),
    type('xep-hang', 'suyluan', ['timo'], queue),
    type('dem-hinh-vuong', 'dem', ['timo'], countSquares),
    type('duong-di', 'dem', ['timo'], paths),
    type('lap-so', 'dem', ['timo'], digits),
    type('lich', 'thoigian', ['timo'], calendar),
    type('tuoi', 'thoigian', ['timo'], age)
  ];

  root.HCM_PUZZLES = { TOPICS, TYPES, random };
})(typeof window === 'undefined' ? globalThis : window);
