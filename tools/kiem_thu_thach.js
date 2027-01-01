// Sinh mỗi dạng nhiều lần và kiểm đáp án: node tools/kiem_thu_thach.js
require('../js/thu-thach-puzzles.js');
const { TYPES, TOPICS } = globalThis.HCM_PUZZLES;

let seed = 1;
const r = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const RUNS = 2000;
const errors = new Set();

// Giải lại lưới 4×4 bằng cách thử hết, để chắc chỉ có một đáp án
function solutions(g) {
  const i = g.indexOf(0);
  if (i < 0) return 1;
  let n = 0;
  for (let v = 1; v <= 4; v++) {
    const clash = g.some((w, j) => w === v && (j % 4 === i % 4 || Math.floor(j / 4) === Math.floor(i / 4)));
    if (!clash) { g[i] = v; n += solutions(g); g[i] = 0; }
  }
  return n;
}

for (const t of TYPES) {
  const bad = msg => errors.add(`${t.id}: ${msg}`);
  if (!TOPICS[t.topic]) bad('mảng lạ');
  for (let k = 0; k < RUNS; k++) {
    let p;
    try { p = t.make(r); } catch (e) { bad(e.message); break; }
    if (!p.q || !p.en || !p.hint || !p.steps.length) bad('thiếu chữ hoặc lời giải');
    const all = p.figure + JSON.stringify(p.options || '') + p.steps.map(s => s.say + s.draw).join('');
    if (/undefined|NaN|\[object/.test(all)) bad('hình hoặc lời có giá trị hỏng');
    if (p.kind === 'choice') {
      if (!(p.answer >= 0 && p.answer < p.options.length)) bad('đáp án ngoài danh sách');
      if (new Set(p.options).size !== p.options.length) bad('phương án trùng nhau');
      if (p.options.length < 3) bad(`chỉ có ${p.options.length} phương án`);
    } else if (p.kind === 'number') {
      if (!Number.isInteger(p.answer) || p.answer < 0 || p.answer > 999) bad(`đáp số lạ ${p.answer}`);
    } else if (solutions(p.given.slice()) !== 1) bad('lưới không đúng một đáp án');
  }
}

console.log(`${TYPES.length} dạng × ${RUNS} lần`);
if (errors.size) { console.log([...errors].join('\n')); process.exit(1); }
console.log('Không lỗi');
