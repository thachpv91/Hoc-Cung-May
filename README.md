# Học Cùng Mây ☁️ — Học và ôn tập lớp 1

Mở `index.html` để chọn môn.

| Trang | Là gì |
|---|---|
| `index.html` | Chọn môn. Nhận `?ten=` (tên bé) và `?nangcao=1` (bật Thử thách nâng cao) |
| `tieng-anh.html` | Tiếng Anh, mô tả bên dưới |
| `toan.html` | Toán: Thử thách tư duy, 11 dạng ôn tập, 11 đề thi thử học kỳ 1 |
| `tieng-viet.html` | Tiếng Việt: 12 dạng ôn tập, 11 đề thi thử học kỳ 1 |
| `ba-me.html` | Góc Ba Mẹ chung: tên, học kỳ, cài đặt từng môn, link chia sẻ |
| `sticker.html` | Sổ Sticker chung |

Thiết kế và kế hoạch: [`docs/thiet-ke-tong-quan.md`](docs/thiet-ke-tong-quan.md).

## Tiếng Anh

Web game HTML5 ôn tập **Tiếng Anh 1 – Global Success (Kết nối tri thức với cuộc sống)** từ **Unit 1 đến Unit 16** (HK1 + HK2) dành cho bé Mây, mô phỏng đầy đủ các dạng bài kiểm tra học kỳ.

## Nội dung & Trò chơi
- **Flashcards (Unit 1–16):** 64 từ vựng cốt lõi + mẫu câu + phát âm tiếng Anh (chậm/vừa) + nổi bật chữ cái Phonics.
- **Kỹ năng Nghe (Listening):**
  1. **Listen & Tick** (Nghe và chọn tranh A/B)
  2. **Listen & Circle** (Nghe và khoanh chữ cái trọng tâm)
  3. **Listen & Tick or Cross** (Nghe và chọn ✓ Đúng / ✗ Sai)
- **Kỹ năng Đọc & Viết (Reading & Writing — bám sát phiếu ôn tập):**
  1. **Look, Read & Circle** (Nhìn tranh khoanh a / b với cặp dễ nhầm)
  2. **Read & Match** (Đọc câu mẫu và nối dây màu với tranh)
  3. **Fill the Missing Letter** (Điền chữ cái còn thiếu: `_pple`, `_ook`, `f_sh`, `ch_ck_n`, `_ar_en`…)
  4. **Read & Tick or Cross** (Đọc từ và đối chiếu tranh ✓ / ✗)
  5. **Look, Read & Complete** (Điền từ trong khung Word Bank — gồm 9 bộ phiếu)
- **Thi Thử Học Kỳ 1 / Học Kỳ 2 (16 câu):** Chấm thang điểm 10, cấp giấy khen ảo cho bé và **Báo cáo cho Bố Mẹ** liệt kê các câu cần ôn lại.
- **Sổ Sticker (22 huy hiệu, chung mọi môn)** lưu tiến trình trên trình duyệt (`localStorage`).

## Giao diện
- **3 Bottom Tab** (mặc định): `Tổng quan` / `Học bài` (chế độ `Đầy đủ` hoặc `Cho bé`) / `Ôn & Thi` (kèm nhóm ôn tập ba mẹ tự lưu).
- **Cổ điển 1 trang:** chuyển trong `⚙️` hoặc mở với `?ui=classic` (quay lại bằng `?ui=tab`).
- **Google Analytics 4 (tùy chọn):** điền `GA_MEASUREMENT_ID` trong `js/analytics.js`. Để trống thì không tải script ngoài; không gửi tên bé hay query string.

## Đặc điểm kỹ thuật
- Thuần HTML / CSS / JavaScript tĩnh — **không cần build step**, mở trực tiếp `index.html` hoặc host trên GitHub Pages đều chạy mượt.
- Toàn bộ hình minh họa là **SVG tự vẽ** trong repo (không dùng ảnh bản quyền SGK, không lo lỗi link).
- Âm thanh phát âm sử dụng **Web Speech API** + hiệu ứng **Web Audio API**.

## Cách đưa lên GitHub Pages
1. Push toàn bộ thư mục này lên nhánh `main` của repo [thachpv91/Hoc-Cung-May](https://github.com/thachpv91/Hoc-Cung-May):
   ```bash
   git init -b main
   git add .
   git commit -m "Initial release: Học Cùng Mây — Tiếng Anh lớp 1 (HK1)"
   git remote add origin https://github.com/thachpv91/Hoc-Cung-May.git
   git push -u origin main
   ```
2. Trên GitHub vào **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → nhấn **Save**.
3. Chờ ~1 phút rồi mở đường dẫn **https://thachpv91.github.io/Hoc-Cung-May/** cho bé Mây học trên máy tính, iPad hoặc điện thoại!
