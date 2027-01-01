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
      <button type="button" class="cua viet cho" id="viet" aria-label="Tiếng Việt, sắp có"><div class="tranh">${H.viet}</div><div class="nhan">Sắp có</div><div class="ten">Tiếng Việt</div></button>
    </main>`;

  const viet = document.getElementById('viet');
  viet.addEventListener('click', () => {
    viet.classList.remove('lac');
    void viet.offsetWidth;
    viet.classList.add('lac');
  });
})();
