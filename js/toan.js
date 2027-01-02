/* Trang chủ Toán. Ôn tập và Thi thử ở js/bai-lop.js, làm Thử thách ở thu-thach.html. */
(function () {
  const { H, DANG } = HCM.HINH;
  const S = HCM.STORAGE;
  const P = window.HCM_PUZZLES;
  // Tên ngắn cho bé; thứ tự là thứ tự ô trên màn hình
  const MANG = [['quyluat', 'Quy luật'], ['khonggian', 'Khối hình'], ['can', 'Cân'], ['so', 'Số'], ['suyluan', 'Suy luận'], ['dem', 'Đếm'], ['thoigian', 'Lịch']];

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

  HCM.moTrangMon({
    mon: 'toan', hoSo: 'math', trang: 'toan', ten: 'Toán', dang: DANG,
    baiLop: () => S.getSettings().mathLesson,
    trangChu: khuLop => {
      const nangCao = S.getSettings().advancedMath;
      return `<main class="ban ${nangCao ? '' : 'mot'}">
        ${nangCao ? `<section class="thach"><h2>Thử thách</h2><div class="o9">
          <a class="choi" href="thu-thach.html?mang=tron" aria-label="Chơi trộn tất cả"><div class="hinh">${H.tron}</div><span class="nut">${H.choi}</span></a>
          ${MANG.map(oMang).join('')}
        </div></section>` : ''}${khuLop}
      </main>`;
    }
  });
})();
