/* Giao diện trang Thử thách: lọc, ra bộ câu, chấm, chiếu lời giải từng bước. */
(() => {
  const P = window.HCM_PUZZLES;
  const KEY = 'hcm_thuthach_v1';
  const SESSION_SIZE = 20;
  // Ba mẹ tắt/bật ở Góc Ba Mẹ (js/thu-thach-ba-me.js). Đọc lại mỗi lần để đổi là ăn ngay.
  const canExplain = () => {
    try { return localStorage.getItem('hcm_thuthach_giai') !== 'off'; } catch { return true; }
  };
  const $ = id => document.getElementById(id);

  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* chế độ riêng tư: bỏ qua */ }
  };
  const store = Object.assign({ source: 'all', topics: [], stats: {} }, load());

  // Vào từ trang Toán: ?mang=tron hoặc ?mang=can. Chơi ngay, xong thì về lại trang Toán.
  // Mở thẳng thu-thach.html thì có màn lọc đầy đủ và bảng độ phủ.
  const wanted = new URLSearchParams(location.search).get('mang');
  const direct = wanted === 'tron' || Object.prototype.hasOwnProperty.call(P.TOPICS, wanted) ? wanted : null;
  const topics = () => direct ? (direct === 'tron' ? [] : [direct]) : store.topics;
  const leave = () => {
    if (direct) { location.replace('toan.html'); return; }
    renderHome();
    show('tt-home');
  };

  let queue = [], index = 0, puzzle = null, tries = 0, done = false, results = [];
  let steps = [], step = 0;

  const matching = () => P.TYPES.filter(t =>
    (store.source === 'all' || t.sources.includes(store.source)) &&
    (!topics().length || topics().includes(t.topic)));

  function chips(box, items, isOn, toggle) {
    box.innerHTML = '';
    items.forEach(([id, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tt-chip';
      b.textContent = label;
      b.setAttribute('aria-pressed', isOn(id));
      b.addEventListener('click', () => { toggle(id); save(); renderHome(); });
      box.appendChild(b);
    });
  }

  function renderHome() {
    chips($('tt-sources'), [['all', 'Tất cả'], ['mfk', 'Math for Kindergarten'], ['timo', 'TIMO']],
      id => store.source === id, id => { store.source = id; });
    chips($('tt-topics'), [['', 'Mọi mảng'], ...Object.entries(P.TOPICS)],
      id => id ? store.topics.includes(id) : !store.topics.length,
      id => {
        if (!id) store.topics = [];
        else if (store.topics.includes(id)) store.topics = store.topics.filter(t => t !== id);
        else store.topics.push(id);
      });
    const n = matching().length;
    $('tt-start').disabled = !n;
    $('tt-count').textContent = n ? `${n} dạng bài · mỗi lượt ${SESSION_SIZE} câu, số và hình đổi mỗi lần` : 'Chưa có dạng nào khớp, bạn chọn thêm mảng nhé.';
    // Độ phủ: số dạng trong mỗi mảng đã từng làm đúng
    $('tt-coverage').innerHTML = Object.entries(P.TOPICS).map(([id, label]) => {
      const types = P.TYPES.filter(t => t.topic === id && (store.source === 'all' || t.sources.includes(store.source)));
      if (!types.length) return '';
      const ok = types.filter(t => store.stats[t.id]?.right).length;
      return `<div class="tt-cover"><span>${label}</span><span class="tt-bar"><i style="width:${100 * ok / types.length}%"></i></span><span>${ok}/${types.length} dạng</span></div>`;
    }).join('');
  }

  function show(id) {
    ['tt-home', 'tt-play', 'tt-done'].forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }

  // Dạng ít làm nhất được xếp trước để phủ đều kiến thức.
  function buildQueue() {
    const types = matching()
      .map(t => ({ t, k: (store.stats[t.id]?.done || 0) + Math.random() }))
      .sort((a, b) => a.k - b.k).map(x => x.t);
    return Array.from({ length: SESSION_SIZE }, (_, i) => types[i % types.length]);
  }

  function start() {
    queue = buildQueue();
    index = 0;
    results = [];
    show('tt-play');
    ask();
  }

  function ask() {
    const type = queue[index];
    puzzle = type.make(P.random);
    tries = 0;
    done = false;
    $('tt-pos').textContent = `Câu ${index + 1}/${queue.length}`;
    $('tt-tags').textContent = P.TOPICS[type.topic];
    $('tt-q').textContent = puzzle.q;
    $('tt-en').textContent = puzzle.en;
    $('tt-fig').innerHTML = puzzle.figure;
    $('tt-msg').textContent = '';
    $('tt-actions').innerHTML = '';
    closeExplain();
    ({ choice: askChoice, number: askNumber, grid: askGrid })[puzzle.kind]($('tt-answer'));
    window.scrollTo(0, 0);
  }

  function button(label, cls, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.innerHTML = label;
    b.addEventListener('click', onClick);
    return b;
  }

  const LETTERS = 'ABCDE';
  const answerName = () => {
    if (puzzle.kind === 'number') return puzzle.answer;
    if (puzzle.kind === 'grid') return '';
    const opt = puzzle.options[puzzle.answer];
    return opt.startsWith('<svg') ? LETTERS[puzzle.answer] : opt;
  };

  function askChoice(box) {
    box.innerHTML = '<div class="tt-options"></div>';
    puzzle.options.forEach((opt, i) => {
      const b = button(opt, 'tt-option', () => {
        if (done || b.classList.contains('wrong')) return;
        const ok = i === puzzle.answer;
        b.classList.add(ok ? 'right' : 'wrong');
        judge(ok, () => box.querySelectorAll('.tt-option')[puzzle.answer].classList.add('right'));
      });
      // phương án bằng hình được gắn chữ A, B, C để gọi tên đáp án
      if (opt.startsWith('<svg')) b.insertAdjacentHTML('afterbegin', `<span class="tt-letter">${LETTERS[i]}</span>`);
      box.firstChild.appendChild(b);
    });
  }

  function askNumber(box) {
    box.innerHTML = '<div class="tt-typed" id="tt-typed"></div><div class="tt-pad"></div>';
    const typed = $('tt-typed');
    const pad = box.querySelector('.tt-pad');
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(d => pad.appendChild(button(String(d), '', () => {
      if (!done && typed.textContent.length < 3) typed.textContent += d;
    })));
    pad.appendChild(button('⌫', '', () => { if (!done) typed.textContent = typed.textContent.slice(0, -1); }));
    const ok = button('Xong ✓', 'tt-btn', () => {
      if (done || !typed.textContent) return;
      const right = Number(typed.textContent) === puzzle.answer;
      judge(right, () => { typed.textContent = puzzle.answer; });
      if (!right && !done) typed.textContent = '';
    });
    $('tt-actions').appendChild(ok);
  }

  function askGrid(box) {
    const values = puzzle.given.slice();
    let selected = values.indexOf(0);
    box.innerHTML = '<div class="tt-grid"></div><div class="tt-pad"></div>';
    const grid = box.querySelector('.tt-grid');
    const cells = values.map((v, i) => {
      const c = button(v || '', '', () => { selected = i; paint(); });
      c.disabled = !!puzzle.given[i];
      grid.appendChild(c);
      return c;
    });
    const paint = () => cells.forEach((c, i) => {
      c.textContent = values[i] || '';
      c.classList.toggle('sel', i === selected && !done);
    });
    [1, 2, 3, 4].forEach(d => box.querySelector('.tt-pad').appendChild(button(String(d), '', () => {
      if (done) return;
      values[selected] = d;
      const next = values.indexOf(0);
      if (next >= 0) selected = next;
      paint();
    })));
    $('tt-actions').appendChild(button('Xong ✓', 'tt-btn', () => {
      if (done) return;
      if (values.includes(0)) { $('tt-msg').textContent = 'Còn ô trống kìa!'; return; }
      judge(values.every((v, i) => v === puzzle.answer[i]), () => {
        puzzle.answer.forEach((v, i) => { values[i] = v; });
        paint();
      });
    }));
    paint();
  }

  function judge(ok, reveal) {
    tries++;
    if (!ok && tries < 2) {
      $('tt-msg').textContent = `💡 ${puzzle.hint} Thử lại nhé!`;
      return;
    }
    done = true;
    if (!ok) reveal();
    const pad = $('tt-answer').querySelector('.tt-pad');
    if (pad) pad.hidden = true;
    const type = queue[index];
    const s = store.stats[type.id] || (store.stats[type.id] = { done: 0, right: 0 });
    const first = ok && tries === 1;
    s.done++;
    if (ok) s.right++;
    save();
    results.push({ first, ok, topic: type.topic });
    $('tt-msg').textContent = ok ? (first ? '🌟 Đúng rồi!' : '👏 Đúng rồi, giỏi lắm!')
      : canExplain() ? 'Chưa đúng. Bấm “Xem cách làm” nhé.' : 'Chưa đúng. Câu sau mình cố lên nhé!';
    const actions = $('tt-actions');
    actions.innerHTML = '';
    const typed = $('tt-typed');
    if (typed) typed.textContent = puzzle.answer;
    if (canExplain()) actions.appendChild(button('🔍 Xem cách làm', 'tt-btn soft', explain));
    actions.appendChild(button(index + 1 < queue.length ? 'Câu tiếp ›' : 'Xem kết quả', 'tt-btn', next));
  }

  function next() {
    index++;
    if (index < queue.length) { ask(); return; }
    const stars = results.filter(r => r.first).length;
    const reward = give('challenge');
    const weak = [...new Set(results.filter(r => !r.first).map(r => P.TOPICS[r.topic]))];
    $('tt-result').textContent = `🎉 Đúng ngay lần đầu: ${stars}/${results.length}`;
    $('tt-stars').textContent = `+${reward.earned} ⭐`;
    $('tt-review').textContent = weak.length ? `Lần sau luyện thêm: ${weak.join(', ')}.` : 'Tất cả đều đúng ngay!';
    show('tt-done');
    HCM.toastStickers(reward.newlyUnlocked);
    HCM.launchConfetti();
  }

  // Cộng vào túi sao chung: 1 sao cho mỗi câu đúng ngay lần đầu
  function give(kind) {
    return HCM.STORAGE.completeRound('math', {
      kind,
      stars: results.filter(r => r.first).length,
      areas: [...new Set(results.filter(r => r.ok).map(r => r.topic))]
    });
  }

  /* ---- Lời giải chiếu ngay trên hình đề. Bé tự bấm Tiếp, xem kịp rồi mới sang bước sau. ---- */
  // Dạng nhiều bước suy luận: giữ hình các bước trước (đứng yên) để bé đối chiếu.
  // Kiểu thu nhỏ: hình cũ co lại thành ô nhỏ ở góc trên, chạm vào thì phóng to.
  function drawStage() {
    const compact = store.compact !== false;
    const old = puzzle.keep ? steps.slice(0, step) : [];
    let before = '';
    if (old.length && compact) {
      before = `<div class="tt-thumbs">${old.map((s, i) => `<button type="button" class="tt-thumb${i === step - 1 ? ' new' : ''}" aria-label="Xem lại hình ${i + 1}"><span class="tt-still">${s.draw}</span></button>`).join('')}</div>`;
    } else if (old.length) {
      before = old.map(s => `<div class="tt-frame tt-still">${s.draw}</div><div class="tt-down">⬇</div>`).join('');
    }
    const stage = $('tt-stage');
    stage.innerHTML = `${before}<div class="tt-frame">${steps[step].draw}</div>`;
    stage.querySelectorAll('.tt-thumb').forEach(t => t.addEventListener('click', e => {
      e.stopPropagation();
      t.classList.remove('new');
      t.classList.toggle('open');
    }));
    $('tt-compact').hidden = !puzzle.keep;
    $('tt-compact').setAttribute('aria-pressed', compact);
  }

  function frame(i) {
    step = Math.max(0, Math.min(steps.length - 1, i));
    const last = step === steps.length - 1;
    drawStage();
    $('tt-say').textContent = steps[step].say;
    // Chấm tiến độ: đi hết thì thành ngôi sao
    $('tt-dots').innerHTML = steps.length > 8
      ? `<b>${step + 1}/${steps.length}</b>${last ? ' ⭐' : ''}`
      : steps.map((_, k) => `<i class="tt-dot${k <= step ? ' on' : ''}"></i>`).join('') + (last ? ' ⭐' : '');
    $('tt-prev').disabled = step === 0;
    $('tt-fwd').disabled = last;
    $('tt-fwd').classList.toggle('pulse', !last);
    if (last) finish();
  }

  // Giải xong: báo sao và nhắc lại đáp án đúng
  function finish() {
    const name = answerName();
    const verdict = $('tt-verdict');
    verdict.hidden = false;
    verdict.innerHTML = `⭐ Xong! ${name === '' ? '' : `Đáp án đúng: <b>${name}</b>`}`;
    // đáp án là hình thì vẽ lại ngay đây, khỏi cuộn lên tìm chữ A, B, C
    const pic = puzzle.kind === 'choice' && puzzle.options[puzzle.answer];
    if (pic && pic.startsWith('<svg')) verdict.insertAdjacentHTML('beforeend', `<span class="tt-verdict-pic">${pic}</span>`);
    const right = $('tt-answer').querySelectorAll('.tt-option')[puzzle.answer];
    if (puzzle.kind === 'choice' && right && !right.querySelector('.tt-star')) right.insertAdjacentHTML('beforeend', '<span class="tt-star">⭐</span>');
  }

  function closeExplain() {
    $('tt-explain').hidden = true;
    $('tt-verdict').hidden = true;
    document.querySelector('.tt-main').classList.remove('explaining');
  }

  function explain() {
    steps = puzzle.steps;
    // Bản sao của đề nằm trên đầu khung lời giải (màn rộng thì đề đã ở bên trái)
    $('tt-de-q').textContent = puzzle.q;
    $('tt-de-fig').innerHTML = `<div class="tt-frame tt-still">${puzzle.de || puzzle.figure}</div>`;
    $('tt-de').classList.remove('open');
    $('tt-explain').hidden = false;
    document.querySelector('.tt-main').classList.add('explaining');
    $('tt-verdict').hidden = true;
    frame(0);
    const wide = matchMedia('(min-width: 760px)').matches;
    (wide ? $('tt-board') : $('tt-explain')).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('tt-start').addEventListener('click', start);
  $('tt-again').addEventListener('click', leave);
  // Dừng giữa chừng vẫn được giữ số sao đã làm
  $('tt-quit').addEventListener('click', () => {
    if (results.length) give('partial');
    leave();
  });
  $('tt-prev').addEventListener('click', () => frame(step - 1));
  $('tt-fwd').addEventListener('click', () => frame(step + 1));
  $('tt-compact').addEventListener('click', () => {
    store.compact = store.compact === false;
    save();
    frame(step);
  });
  $('tt-close').addEventListener('click', () => { closeExplain(); $('tt-q').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('tt-de').addEventListener('click', () => $('tt-de').classList.toggle('open'));
  $('tt-replay').addEventListener('click', () => frame(step));
  $('tt-stage').addEventListener('click', () => frame(step)); // chạm vào hình để xem lại bước này
  HCM.STORAGE.updateSettings({ lastSubject: 'math' });
  renderHome();
  if (direct && matching().length) start();

  // Để kiểm thử: mở một dạng cụ thể.
  window.HCM_TT = { open(id) { queue = [P.TYPES.find(t => t.id === id)]; index = 0; results = []; show('tt-play'); ask(); return puzzle; }, explain, frame, count: () => steps.length };
})();
