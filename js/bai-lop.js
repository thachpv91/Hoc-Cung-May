/* Phần "Bài trên lớp" dùng chung cho toan.html và tieng-viet.html:
   thanh trên, #on (các dạng ôn tập), #thi (các đề), hộp Thi hay Luyện.
   Phần làm bài nằm ở on-tap.html. */
window.HCM = window.HCM || {};

HCM.moTrangMon = function (cauHinh) {
  // mon: mã trong bo-sung.js; hoSo: tên môn trong hồ sơ; trang: tên dùng ở ?ve=
  const { mon, hoSo, trang, ten, dang, baiLop, trangChu, hinhOn } = cauHinh;
  const { H, MAY, gocPhai } = HCM.HINH;
  const S = HCM.STORAGE;
  const SETS = window.BO_SUNG.filter(b => b.mon === mon);
  const DE = [['ck1', 'Cuối kì 1'], ['gk1', 'Giữa kì 1']];
  const $ = id => document.getElementById(id);

  S.updateSettings({ lastSubject: hoSo });

  const dau = (chu, conTrong) => `<header>${conTrong
    ? `<a class="tron" href="#" aria-label="Quay lại">${H.lui}</a>`
    : `<a class="tron" href="index.html" aria-label="Đổi môn">${MAY}</a>`}<h1>${chu}</h1>${gocPhai(trang)}</header>`;

  const khuLop = `<section class="lop"><h2>Bài trên lớp</h2><div class="vat3">
      <a class="vat" href="#on"><div class="hinh">${hinhOn || H.on}</div><div class="ten">Ôn tập</div></a>
      <a class="vat" href="#thi"><div class="hinh">${H.thi}</div><div class="ten">Thi thử</div></a>
    </div></section>`;

  const MAN = {
    '': () => dau(ten) + trangChu(khuLop),

    on: () => {
      const hk1 = S.getSemester() === 'hk1';
      const bai = hk1 && baiLop ? baiLop() : 0;
      const xong = S.getState()[hoSo].practice, diem = S.getPracticeScores();
      // Ba chấm theo điểm cao nhất: dưới 5, từ 5, từ 8
      const cham = ma => xong.includes(ma) ? (diem[ma] >= 8 ? 3 : diem[ma] >= 5 ? 2 : 1) : 0;
      const on = ma => SETS.find(b => b.ma === ma).on || [];
      // Nút ▶: bài đang học ở lớp, rồi bài chưa làm, rồi bài ít chấm nhất
      const tiep = dang.find(d => bai && on(d[0]).includes(bai) && !cham(d[0])) || dang.slice().sort((a, b) => cham(a[0]) - cham(b[0]))[0];
      return `${dau('Ôn tập', true)}<main class="giua"><section class="thach"><h2>${hk1 ? 'Kì 1' : 'Ôn lại kì 1'}</h2><div class="onds${dang.length % 2 ? ' le' : ''}">
        <a class="choi" href="on-tap.html?bo=${tiep[0]}" aria-label="Học tiếp: ${tiep[1]}"><div class="hinh">${tiep[2]}</div><span class="nut">${H.choi}</span><span class="ten">${tiep[1]}</span></a>
        ${dang.map(([ma, tenDang, hinh]) => `<a class="manh${bai && on(ma).includes(bai) ? ' nay' : ''}" href="on-tap.html?bo=${ma}"><div class="hinh">${hinh}</div><div class="ten">${tenDang}</div><div class="cham" aria-hidden="true">${[1, 2, 3].map(i => `<i${i <= cham(ma) ? ' class="co"' : ''}></i>`).join('')}</div>${xong.includes(ma) ? '<span class="an">Đã làm</span>' : ''}</a>`).join('')}
      </div></section></main>`;
    },

    thi: () => {
      const diem = S.getPracticeScores();
      return `${dau('Thi thử', true)}<main class="giua hai-de">${DE.map(([nhom, tenNhom]) => { const ds = SETS.filter(b => b.nhom === nhom).sort((a, b) => a.ma.localeCompare(b.ma));
        return `<section class="thach" style="--so:${ds.length}"><h2>${tenNhom}</h2><div class="deds">
        ${ds.map((b, i) => {
          const d = diem[b.ma];
          return `<button type="button" class="to" data-de="${b.ma}" data-ten="${tenNhom}, đề ${i + 1}" aria-label="${tenNhom}, đề ${i + 1}${d != null ? `, cao nhất ${d} điểm` : ''}"><span class="num">${i + 1}</span>${d != null ? `<span class="diem">${d}</span>` : '<span class="chua"></span>'}</button>`;
        }).join('')}</div></section>`; }).join('')}</main>`;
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
};
