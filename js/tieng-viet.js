/* Trang chủ Tiếng Việt: hiện có Ôn tập và Thi thử kì 1 (js/bai-lop.js).
   Bài học từng ngày và Thử thách sẽ thêm sau, xem docs/thiet-ke-tong-quan.md. */
(function () {
  const { theChu } = HCM.HINH;
  // Mã bộ trong bo-sung.js, tên ngắn, chữ trên thẻ
  const DANG = [
    ['tv-dang-1', 'c hay k', ['c', 'k']],
    ['tv-dang-2', 'g, gh, ng, ngh', ['gh', 'ngh']],
    ['tv-dang-3', 'ch hay tr', ['ch', 'tr']],
    ['tv-dang-4', 's hay x', ['s', 'x']],
    ['tv-dang-5', 'l hay n', ['l', 'n']],
    ['tv-dang-6', 'Vần có n, m', ['an', 'am']],
    ['tv-dang-7', 'Vần có i, y, o, u', ['ai', 'ao']],
    ['tv-dang-8', 'Vần có c, t, p', ['ac', 'at', 'ap']],
    ['tv-dang-9', 'Vần có nh, ch, ng', ['anh', 'ach']],
    ['tv-dang-10', 'Vần iê, uô, ươ', ['iê', 'uô', 'ươ']],
    ['tv-dang-11', 'Vần oa, oe, uy', ['oa', 'oe', 'uy']],
    ['tv-dang-12', 'Đọc đoạn ngắn', null]
  ].map(([ma, ten, chu]) => [ma, ten, chu ? theChu(chu) : HCM.HINH.H.doc]);

  HCM.moTrangMon({
    mon: 'tv', hoSo: 'vietnamese', trang: 'tieng-viet', ten: 'Tiếng Việt', dang: DANG, hinhOn: HCM.HINH.H.onviet,
    trangChu: khuLop => `<main class="ban mot">${khuLop}</main>`
  });
})();
