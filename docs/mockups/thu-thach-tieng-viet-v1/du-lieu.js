/* Dữ liệu mẫu của mockup. Câu đố tự viết, không lấy từ đề hay sách. */
window.DL = {
  // mã, từ, hình, âm đầu, vần (kèm dấu), tên vần
  TU: [
    ['meo', 'mèo', '🐱', 'm', 'èo', 'eo'], ['keo', 'kẹo', '🍬', 'k', 'ẹo', 'eo'], ['cai_keo', 'kéo', '✂️', 'k', 'éo', 'eo'],
    ['cua', 'cua', '🦀', 'c', 'ua', 'ua'], ['rua', 'rùa', '🐢', 'r', 'ùa', 'ua'], ['bua', 'búa', '🔨', 'b', 'úa', 'ua'],
    ['cay', 'cây', '🌳', 'c', 'ây', 'ây'], ['may', 'mây', '☁️', 'm', 'ây', 'ây'], ['day', 'dây', '🪢', 'd', 'ây', 'ây'],
    ['chanh', 'chanh', '🍋', 'ch', 'anh', 'anh'], ['banh', 'bánh', '🍰', 'b', 'ánh', 'anh'], ['tranh', 'tranh', '🖼️', 'tr', 'anh', 'anh'],
    ['trau', 'trâu', '🐃', 'tr', 'âu', 'âu'], ['gau', 'gấu', '🐻', 'g', 'ấu', 'âu'], ['dau', 'dâu', '🍓', 'd', 'âu', 'âu'],
    ['sao', 'sao', '⭐', 's', 'ao', 'ao'], ['tao', 'táo', '🍎', 't', 'áo', 'ao'], ['ngua', 'ngựa', '🐴', 'ng', 'ựa', 'ưa'],
    ['tay', 'tay', '✋', 't', 'ay', 'ay'], ['sach', 'sách', '📖', 's', 'ách', 'ach'], ['cuu', 'cừu', '🐑', 'c', 'ừu', 'ưu'],
    ['voi', 'voi', '🐘', 'v', 'oi', 'oi'], ['vit', 'vịt', '🦆', 'v', 'ịt', 'it'], ['bong', 'bóng', '⚽', 'b', 'óng', 'ong'],
    ['trong', 'trống', '🥁', 'tr', 'ống', 'ông'], ['chuoi', 'chuối', '🍌', 'ch', 'uối', 'uôi']
  ],
  // Vần đem so, và vần dễ lẫn để lấy tiếng khác vần
  VAN: [['eo', ['ao']], ['ua', ['ưa']], ['ây', ['ay']], ['anh', ['ach']], ['âu', ['ưu']]],
  // Thẻ chữ của từng từ, bé xếp theo thứ tự này
  XEP: [['meo', ['m', 'è', 'o']], ['voi', ['v', 'o', 'i']], ['vit', ['v', 'ị', 't']], ['bong', ['b', 'ó', 'ng']], ['ngua', ['ng', 'ự', 'a']], ['trong', ['tr', 'ố', 'ng']], ['chanh', ['ch', 'a', 'nh']], ['chuoi', ['ch', 'u', 'ố', 'i']]],
  // 4 phương án, đáp án đứng đầu. Mỗi manh mối: câu, các phương án bị loại sau manh mối đó
  DO: [
    { ma: 'voi', chon: [['voi', '🐘'], ['ngựa', '🐴'], ['hươu', '🦌'], ['trâu', '🐃']], goi: [['Chân to như cột nhà', [1, 2]], ['Tai to như cái quạt', [3]], ['Có cái vòi thật dài', []]] },
    { ma: 'soc', chon: [['sóc', '🐿️'], ['nhím', '🦔'], ['khỉ', '🐒'], ['mèo', '🐱']], goi: [['Leo cây rất giỏi', [1]], ['Đuôi to và xù', [2, 3]], ['Thích ăn hạt dẻ', []]] },
    { ma: 'rua', chon: [['rùa', '🐢'], ['ếch', '🐸'], ['ốc sên', '🐌'], ['thỏ', '🐰']], goi: [['Đi rất chậm', [1, 3]], ['Có bốn chân', [2]], ['Lưng đeo cái mai', []]] },
    { ma: 'dua', chon: [['dưa hấu', '🍉'], ['chuối', '🍌'], ['cam', '🍊'], ['dâu', '🍓']], goi: [['Quả to và tròn', [1, 3]], ['Vỏ màu xanh', [2]], ['Ruột đỏ, hạt đen', []]] },
    { ma: 'dongho', chon: [['đồng hồ', '⏰'], ['bút chì', '✏️'], ['chuông', '🔔'], ['cái ô', '☂️']], goi: [['Kêu được thành tiếng', [1, 3]], ['Có kim mà không khâu', [2]], ['Sáng sáng gọi bé dậy', []]] }
  ],
  LOI: {
    h_van: 'Tiếng nào khác vần?', h_xep: 'Xếp chữ thành tên của hình.', h_do: 'Đố bé, là gì?',
    lai_van: 'Chưa đúng. Bé đọc to, nghe phần cuối nhé!', lai_xep: 'Chưa đúng. Bé đánh vần lại nhé!', lai_do: 'Chưa đúng. Bé nghe lại từng ý nhé!',
    dung: 'Đúng rồi!', xem: 'Cùng xem cách làm nhé!'
  }
};
