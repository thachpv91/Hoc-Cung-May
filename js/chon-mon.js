/* Màn chọn môn (index.html). Nhận link ?ten= và ?nangcao=1 qua js/storage.js. */
(function () {
  const { H, MAY, escapeHtml, gocPhai } = HCM.HINH;
  const last = HCM.STORAGE.getSettings().lastSubject;
  // Bé Mây ngồi trên môn học gần nhất
  const cua = (id, mau, trang, ten) => `<a class="cua ${mau}" href="${trang}">${last === id ? MAY : ''}<div class="tranh">${H[mau]}</div><div class="ten">${ten}</div></a>`;

  document.getElementById('app').innerHTML = `<header><span style="flex:1"></span>${gocPhai('mon')}</header>
    <div class="chao">${last ? '' : MAY}<h1>Chào ${escapeHtml(HCM.STORAGE.getChildName())}!</h1></div>
    <main class="mon">
      ${cua('english', 'anh', 'tieng-anh.html', 'Tiếng Anh')}
      ${cua('math', 'toan', 'toan.html', 'Toán')}
      ${cua('vietnamese', 'viet', 'tieng-viet.html', 'Tiếng Việt')}
    </main>`;
})();
