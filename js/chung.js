/* =========================================================
   Học Cùng Mây — Phần dùng chung giữa các môn:
   danh sách sticker, pháo giấy, báo sticker mới, nút quay lại
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  // page: trang trong Sổ Sticker. advanced: chỉ hiện khi ba mẹ bật Thử thách nâng cao.
  const STICKERS = [
    { page: 'common', id: 'first_play', name: 'Bước Đầu Tiên', desc: 'Hoàn thành 1 lượt chơi đầu tiên', color: '#38bdf8', icon: 'cloud' },
    { page: 'common', id: 'stars_10', name: 'Sao Nhỏ Chăm Chỉ', desc: 'Tích lũy được 10 ngôi sao', color: '#fbbf24', icon: 'star' },
    { page: 'common', id: 'stars_30', name: 'Mây Tỏa Sáng', desc: 'Tích lũy được 30 ngôi sao', color: '#f59e0b', icon: 'sun' },
    { page: 'common', id: 'stars_60', name: 'Cầu Vồng Rực Rỡ', desc: 'Tích lũy được 60 ngôi sao', color: '#ec4899', icon: 'rainbow' },
    { page: 'common', id: 'stars_100', name: 'Công Chúa Ngôi Sao', desc: 'Tích lũy được 100 ngôi sao', color: '#8b5cf6', icon: 'crown' },
    { page: 'english', id: 'listen_pro', name: 'Tai Thính Siêu Phàm', desc: 'Hoàn thành đủ 3 game Nghe', color: '#06b6d4', icon: 'headphones' },
    { page: 'english', id: 'circle_star', name: 'Thánh Khoanh Tròn', desc: 'Hoàn thành Look, Read & Circle', color: '#db2777', icon: 'target' },
    { page: 'english', id: 'match_master', name: 'Bậc Thầy Nối Dây', desc: 'Hoàn thành Read & Match', color: '#eab308', icon: 'heart' },
    { page: 'english', id: 'spelling_star', name: 'Phù Thủy Chữ Cái', desc: 'Hoàn thành Fill Missing Letter', color: '#f43f5e', icon: 'sparkle' },
    { page: 'english', id: 'word_bank_wiz', name: 'Bút Chì Thông Thái', desc: 'Hoàn thành Look, Read & Complete', color: '#2563eb', icon: 'pencil' },
    { page: 'english', id: 'all_modes', name: 'Nhà Thám Hiểm', desc: 'Thử đủ cả 8 trò chơi ôn tập', color: '#10b981', icon: 'rocket' },
    { page: 'english', id: 'exam_champ', name: 'Quán Quân Thi Thử', desc: 'Đạt từ 9.0 trở lên bài Thi Thử', color: '#f97316', icon: 'trophy' },
    { page: 'math', id: 'math_practice_3', name: 'Bàn Tính Nhanh Tay', desc: 'Làm xong 3 dạng Ôn tập Toán', color: '#1a78bf', icon: 'target' },
    { page: 'math', id: 'math_practice_all', name: 'Kho Báu Con Số', desc: 'Làm xong cả 11 dạng Ôn tập Toán', color: '#8b5cf6', icon: 'crown' },
    { page: 'math', id: 'math_exam', name: 'Bút Chì Dũng Cảm', desc: 'Làm xong 1 đề Thi thử Toán', color: '#2563eb', icon: 'pencil' },
    { page: 'math', id: 'math_exam_9', name: 'Cúp Vàng Toán Học', desc: 'Đạt từ 9 điểm một đề Thi thử Toán', color: '#f97316', icon: 'trophy' },
    { page: 'math', id: 'math_challenge', name: 'Tên Lửa Tư Duy', desc: 'Làm trọn 1 lượt Thử thách', color: '#10b981', icon: 'rocket', advanced: true },
    { page: 'math', id: 'math_areas', name: 'Cầu Vồng Trí Tuệ', desc: 'Giải đúng ở đủ 7 mảng Thử thách', color: '#ec4899', icon: 'rainbow', advanced: true },
    { page: 'vietnamese', id: 'viet_practice_3', name: 'Chữ Đẹp Chăm Chỉ', desc: 'Làm xong 3 dạng Ôn tập Tiếng Việt', color: '#a83a6c', icon: 'pencil' },
    { page: 'vietnamese', id: 'viet_practice_all', name: 'Kho Báu Vần Hay', desc: 'Làm xong cả 12 dạng Ôn tập Tiếng Việt', color: '#db2777', icon: 'heart' },
    { page: 'vietnamese', id: 'viet_exam', name: 'Bé Đọc Tự Tin', desc: 'Làm xong 1 đề Thi thử Tiếng Việt', color: '#f43f5e', icon: 'sparkle' },
    { page: 'vietnamese', id: 'viet_exam_9', name: 'Cúp Vàng Tiếng Việt', desc: 'Đạt từ 9 điểm một đề Thi thử Tiếng Việt', color: '#f97316', icon: 'trophy' }
  ];

  const BACK_PAGES = {
    'mon': 'index.html',
    'toan': 'toan.html',
    'tieng-viet': 'tieng-viet.html',
    'tieng-anh': 'tieng-anh.html'
  };

  let confettiFrame = 0;

  // Sticker đã mở thì luôn hiện, kể cả khi ba mẹ tắt phần nâng cao
  function visibleStickers() {
    const st = HCM.STORAGE.getState();
    return STICKERS.filter(s => !s.advanced || st.settings.advancedMath || st.unlockedStickers.includes(s.id));
  }

  function stickerCount() {
    const unlocked = HCM.STORAGE.getState().unlockedStickers;
    const list = visibleStickers();
    return `${list.filter(s => unlocked.includes(s.id)).length}/${list.length}`;
  }

  // Trang cần quay lại, lấy từ ?ve=. Chỉ nhận tên có trong danh sách.
  function backPage() {
    const from = new URLSearchParams(window.location.search).get('ve');
    return Object.prototype.hasOwnProperty.call(BACK_PAGES, from) ? BACK_PAGES[from] : BACK_PAGES.mon;
  }

  function toastStickers(ids) {
    ids.forEach(id => {
      const st = HCM.STICKERS.find(x => x.id === id);
      if (!st) return;
      const el = document.createElement('div');
      el.className = 'toast-item';
      el.innerHTML = `<span style="width:36px;height:36px;display:inline-flex;">${HCM.getStickerSvg(st.icon, st.color)}</span>
        <div><div style="font-size:0.78rem;opacity:0.8;">🎉 Mở khóa Sticker mới!</div><div>${st.name}</div></div>`;
      document.getElementById('toast-container').appendChild(el);
      setTimeout(() => el.remove(), 4200);
    });
  }

  function launchConfetti(count) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#f43f5e', '#f59e0b', '#22c55e', '#38bdf8', '#a855f7', '#fbbf24'];
    cancelAnimationFrame(confettiFrame);
    const particles = Array.from({ length: typeof count === 'number' ? count : 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 8,
      h: 5 + Math.random() * 6,
      vx: -2 + Math.random() * 4,
      vy: 3 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vr: -0.15 + Math.random() * 0.3,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames += 1;
      if (frames < 140) confettiFrame = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    confettiFrame = requestAnimationFrame(tick);
  }

  Object.assign(HCM, { STICKERS, visibleStickers, stickerCount, backPage, toastStickers, launchConfetti });
})();
