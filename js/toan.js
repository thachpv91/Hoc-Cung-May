/* Trang chủ Toán: toan.html, #on (11 dạng ôn tập), #thi (các đề).
   Phần làm bài nằm ở thu-thach.html và on-tap.html. */
(function () {
  const { H, MAY, DANG, gocPhai } = HCM.HINH;
  const S = HCM.STORAGE;
  const P = window.HCM_PUZZLES;
  const SETS = window.BO_SUNG.filter(b => b.mon === 'toan');
  // Tên ngắn cho bé; thứ tự là thứ tự ô trên màn hình
  const MANG = [['quyluat', 'Quy luật'], ['khonggian', 'Khối hình'], ['can', 'Cân'], ['so', 'Số'], ['suyluan', 'Suy luận'], ['dem', 'Đếm'], ['thoigian', 'Lịch']];
  const DE = [['gk1', 'Giữa kì 1'], ['ck1', 'Cuối kì 1']];
  const $ = id => document.getElementById(id);

  S.updateSettings({ lastSubject: 'math' });

  const dau = (ten, conTrong) => `<header>${conTrong
    ? `<a class="tron" href="#" aria-label="Quay lại">${H.lui}</a>`
    : `<a class="tron" href="index.html" aria-label="Đổi môn">${MAY}</a>`}<h1>${ten}</h1>${gocPhai('toan')}</header>`;

  function oMang([id, ten]) {
    const source = S.getChallengeSource();
    const stats = S.getChallengeStats();
    const types = P.TYPES.filter(t => t.topic === id && (source === 'all' || t.sources.includes(source)));
    const right = types.filter(t => stats[t.id] && stats[t.id].right).length;
    const trong = `<div class="hinh">${H[id]}</div><div class="ten">${ten}</div><div class="cham">${types.map((_, i) => `<i${i < right ? ' class="co"' : ''}></i>`).join('')}</div>`;
    return types.length
      ? `<a class="manh" href="thu-thach.html?mang=${id}" aria-label="${ten}, đã giải được ${right} trên ${types.length} dạng">${trong}</a>`
      : `<div class="manh het" aria-label="${ten}, không có dạng nào ở nguồn đang chọn">${trong}</div>`;
  }

  const MAN = {
    '': () => {
      const nangCao = S.getSettings().advancedMath;
      return `${dau('Toán')}
      <main class="ban ${nangCao ? '' : 'mot'}">
        ${nangCao ? `<section class="thach"><h2>Thử thách</h2><div class="o9">
          <a class="choi" href="thu-thach.html?mang=tron" aria-label="Chơi trộn tất cả"><div class="hinh">${H.tron}</div><span class="nut">${H.choi}</span></a>
          ${MANG.map(oMang).join('')}
        </div></section>` : ''}
        <section class="lop"><h2>Bài trên lớp</h2><div class="vat3">
          <a class="vat" href="#on"><div class="hinh">${H.on}</div><div class="ten">Ôn tập</div></a>
          <a class="vat" href="#thi"><div class="hinh">${H.thi}</div><div class="ten">Thi thử</div></a>
        </div></section>
      </main>`;
    },

    on: () => {
      const hk1 = S.getSemester() === 'hk1';
      const bai = hk1 ? S.getSettings().mathLesson : 0;
      const xong = S.getState().math.practice;
      return `${dau('Ôn tập', true)}<main><section class="chude"><h2><span>${H.on10}</span>${hk1 ? 'Kì 1' : 'Ôn lại kì 1'}</h2><div class="luoi">
        ${DANG.map(([ma, ten, hinh]) => {
          const bo = SETS.find(b => b.ma === ma);
          const nay = bai && bo.on.includes(bai);
          return `<a class="dang${nay ? ' nay' : ''}" href="on-tap.html?bo=${ma}"><div class="hinh">${hinh}</div>${xong.includes(ma) ? `<span class="dau">${H.dau}</span><span class="an">Đã làm</span>` : ''}<div class="ten">${ten}</div></a>`;
        }).join('')}</div></section></main>`;
    },

    thi: () => {
      const diem = S.getPracticeScores();
      return `${dau('Thi thử', true)}<main>${DE.map(([nhom, ten]) => `<section class="chude"><h2>${ten}</h2><div class="luoi ba">
        ${SETS.filter(b => b.nhom === nhom).sort((a, b) => a.ma.localeCompare(b.ma)).map((b, i) => {
          const d = diem[b.ma];
          return `<button type="button" class="to" data-de="${b.ma}" data-ten="${ten}, đề ${i + 1}" aria-label="${ten}, đề ${i + 1}${d != null ? `, cao nhất ${d} điểm` : ''}"><span class="num">${i + 1}</span>${d != null ? `<span class="diem">${d}</span>` : '<span class="chua"></span>'}</button>`;
        }).join('')}</div></section>`).join('')}</main>`;
    }
  };

  function ve() {
    const ma = location.hash.slice(1);
    $('app').innerHTML = (MAN[ma] || MAN[''])();
    window.scrollTo(0, 0);
  }

  const hop = $('hop');
  document.addEventListener('click', e => {
    const de = e.target.closest('[data-de]');
    if (de) {
      const link = kieu => `on-tap.html?bo=${de.dataset.de}&kieu=${kieu}`;
      hop.innerHTML = `<h2 id="hop-ten">${de.dataset.ten}</h2><div class="hai">
        <a class="vat" href="${link('thi')}"><div class="hinh">${H.thi}</div><div class="ten">Thi</div></a>
        <a class="vat" href="${link('luyen')}"><div class="hinh">${H.hieu}</div><div class="ten">Luyện</div></a></div>
        <button type="button" class="dong2" data-dong>Quay lại</button>`;
      hop.showModal();
    } else if (e.target === hop || e.target.closest('[data-dong]')) hop.close();
  });
  window.addEventListener('hashchange', () => { if (hop.open) hop.close(); ve(); });
  ve();
})();
