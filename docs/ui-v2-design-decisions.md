# Quyết định thiết kế UI v2 (ADR) — Học Cùng Mây ☁️

Tài liệu này ghi lại toàn bộ các quyết định thiết kế đã được chốt sau 7 vòng thử nghiệm mockup (v1 → v7), cùng lý do lựa chọn và các hướng đã loại bỏ để tránh lặp lại sai lầm khi triển khai.

---

## 1. Bối cảnh & Mục tiêu sản phẩm

- **Đối tượng chính:** Học sinh lớp 1 (6 tuổi) tự học/ôn nhanh theo chương trình SGK **Global Success (Kết nối tri thức với cuộc sống)** — thay thế việc mở sách giấy/phiếu bài tập — **không phải** app học tiếng Anh chung chung.
- **Thiết bị sử dụng nhiều:** **iPad (dọc & ngang)** và **điện thoại thông minh**, ngoài ra vẫn hỗ trợ máy tính.
- **Thẩm mỹ bắt buộc giữ nguyên:** Bản sắc đồ họa mây trời pastel 3D của bản GitHub Pages hiện tại (`#dcf1ff → #eef8ff → #fff9ee`, đám mây trôi, sao lấp lánh `✦ ✧`, viền trắng dày, bóng đổ 3D 2 lớp, font `Baloo 2` + `Nunito`, SVG tự vẽ 100%).
- **Hướng mở rộng tương lai:**
  - Học kỳ 2 (Unit 9–16) và nhiều hơn 8 Unit.
  - Nhiều môn học lớp 1 khác (Toán 1, Tiếng Việt 1…).

---

## 2. Các quyết định thiết kế đã chốt

### ADR-01: Header quen thuộc + 3 Bottom Tab thuần học tập (KHÔNG có Tab Phụ huynh)

- **Quyết định:**
  - **Header (trên cùng):** Giữ nguyên đúng các thành phần quen thuộc của bản GitHub Pages hiện tại:
    - Trái: Logo Bé Mây + `Học Cùng Mây` (subtitle `Tiếng Anh 1 • HK1` chỉ hiện từ `>= 640px`).
    - Phải: `⭐ <sao>` | `🌟 <mở/12>` (mở Sổ Sticker) | `🐢 Chậm / 🐇 Vừa` | `🔊 / 🔇` | **`⚙️`** (mở Trang Phụ Huynh & Cài đặt nâng cao).
  - **Bottom Tab Bar (neo cố định đáy màn hình, `position: fixed` + `env(safe-area-inset-bottom)`):** Chỉ gồm **3 tab thuần cho việc học**:
    1. **`🏠 Tổng quan`**: Lời chào Bé Mây, nút 1 chạm *Học tiếp Unit đang học dở*, lộ trình tiến độ các Unit, tóm tắt sao/từ quen/Sticker.
    2. **`📚 Học bài`**: Thanh chọn Unit to cuộn ngang + Thẻ từ vựng + 3 kỹ năng Nghe + 5 dạng Đọc & Viết của Unit đang chọn.
    3. **`🏆 Ôn & Thi`**: Thi thử học kỳ mặc định + Nhóm mặc định (Nửa đầu / Nửa cuối) + Nhóm ôn tập Custom của ba mẹ.
  - **Auto-hide Bottom Bar:** Tự động ẩn Bottom Tab khi vào màn hình con (`game`, `flashcards`, `stickers`, `parent`) để nhường toàn bộ không gian cho nội dung.
- **Lý do:**
  - Phiên bản trước tách 2 tab `Học bài` và `Chơi` bị trùng nhau (cả hai đều có thanh chọn Unit).
  - Đưa `Phụ huynh` lên nút `⚙️` trên Header giúp Bottom Tab cực thoáng (3 nút to dễ bấm cho bé), không chiếm chỗ của việc học, vẫn giữ `Sticker` và `Đọc chậm/vừa` ở vị trí quen thuộc như bản live.

---

### ADR-02: Màn `📚 Học bài` mặc định chế độ `Đầy đủ`, hỗ trợ gạt `Cho bé` + 9 SVG động

- **Quyết định:**
  - **Mặc định** khi mở trang `📚 Học bài` là chế độ **`👨‍👩‍👧 Đầy đủ`** (hiện tên bài, tag `Nghe / Phonics / Dạng 1..5`, mô tả ngắn, số câu, số lần hoàn thành) — vẫn có công tắc gạt nhanh sang **`🧒 Cho bé`** (chỉ giữ hình minh họa + tên tiếng Việt 2–3 chữ ngắn) nếu phụ huynh muốn tối giản hơn nữa.
  - Thay toàn bộ emoji đơn điệu (`👂`, `🧵`, `🧩`…) trên thẻ *Thẻ từ vựng + 8 trò chơi* bằng **9 khung minh họa SVG tự vẽ có CSS animation nhẹ** (loa phát sóng, bút khoanh tròn chữ cái, dây nối màu chạy nét, chữ `a` nhảy vào ô trống, thẻ từ thả vào câu…).
  - **Thanh chọn Unit to & cuộn ngang mượt (`.unit-rail`):** Kích thước thẻ lớn (~84–92px × 78–82px), hiển thị `Unit X` + icon + `Chữ Y`, có `scroll-snap-type: x proximity`, 2 nút mũi tên `◀ ▶` và chip nhảy nhanh học kỳ khi dữ liệu > 8 Unit.
- **Lý do:**
  - Người dùng đánh giá chế độ `Đầy đủ` trên `Học bài` đã khá rõ ràng cho bé lớp 1 khi kết hợp với hình minh họa SVG động trực quan.
  - Thanh Unit cuộn ngang giải quyết bài toán mở rộng lên 16 Unit (HK1 + HK2) mà không làm phình chiều cao trang.

---

### ADR-03: Mục `🏆 Ôn & Thi` — Bỏ nhãn cứng `Review 1/2`, hỗ trợ HK1 / HK2 động & Nhóm Custom

- **Quyết định:**
  - Bỏ các nhãn hardcode `Review 1`, `Review 2` trong UI.
  - Khai báo dữ liệu **`SEMESTERS`** trong `js/data.js` (mỗi học kỳ gắn với `id`, `label`, `unitRange`, `defaultGroups`).
  - **Hiển thị động theo dữ liệu thực tế:**
    - *Hiện tại (mới có HK1 U1–8):* Highlight luôn **Thi Thử Học Kỳ 1 (U1–8)** + 2 nhóm mặc định dễ hiểu (*Nửa đầu HK1: U1–4*, *Nửa cuối HK1: U5–8*).
    - *Tương lai (khi bổ sung dữ liệu HK2 U9–16):* Tự động hiển thị thanh chọn **`HK1 (U1–8) | HK2 (U9–16) | Cả năm`**.
    - **Thuật toán tự highlight học kỳ mặc định:**
      1. Ưu tiên `settings.activeSemester` người dùng đã chọn gần nhất trong `localStorage` (nếu học kỳ đó có Unit dữ liệu).
      2. Nếu mở lần đầu: gợi ý theo lịch năm học Việt Nam (`tháng 9–12` và `tháng 1` → `hk1`; `tháng 2–8` → `hk2`, **chỉ khi `hk2` đã có dữ liệu Unit**, ngược lại fallback `hk1`).
  - **Nhóm Custom của Ba Mẹ:** Ba mẹ tick chọn bất kỳ tổ hợp Unit nào (xuyên suốt mọi học kỳ hiện có), đặt tên (VD: *"Ôn tuần này"*, *"Bài hay sai"*) và bấm **`💾 Lưu nhóm`** vào `localStorage` để bé bấm 1 chạm vào ôn/thi ở những lần sau (có nút Thi, Luyện, Xóa).

---

### ADR-04: Sổ Sticker có Animation & Modal Phóng To tương tác

- **Quyết định:**
  - **Trên lưới Sổ Sticker:** Sticker đã mở có hiệu ứng ánh kim lướt nhẹ (`shimmer`) định kỳ; chạm/hover lắc nhún nhẹ.
  - **Khi bấm vào Sticker đã mở:** Mở **Modal Phóng To (~180px)**:
    - Nền hào quang tia nắng (`sunburst`) xoay chậm + sao lấp lánh `✦ ✧`.
    - Bắn mini confetti + phát âm thanh chúc mừng nhẹ.
    - Chạm vào hình Sticker lớn → hiệu ứng **nhảy cẫng / xoay vui nhộn** + âm pop.
    - Có nút **`◀ ▶`** lướt qua lại giữa các Sticker trong bộ sưu tập.
  - **Khi bấm vào Sticker chưa mở (`???`):** Hiệu ứng lắc nhẹ (`gentleShake`) + hiện lời nhắn động viên ngắn của Bé Mây hướng dẫn cách mở khóa (VD: số sao còn thiếu hoặc game cần thử).

---

### ADR-05: Hỗ trợ 2 Layout UI để A/B test & GA4 Tracking ẩn danh

- **Quyết định:**
  - Giữ **2 layout dùng chung 100% Data + Game Engine + Storage + Illustrations**:
    1. `tab` *(mặc định)*: Kiến trúc App 3 Bottom Tab mới (`Tổng quan` / `Học bài` / `Ôn & Thi`).
    2. `classic`: Kiến trúc 1 trang tổng quan kiểu GitHub Pages cũ (đã tối ưu responsive & bỏ vỡ mobile).
  - Cho phép chuyển layout trong **Trang Phụ Huynh (`⚙️`)** hoặc qua URL param **`?ui=tab` / `?ui=classic`**.
  - Gắn **Google Analytics 4 (`js/analytics.js`)** đo lường ẩn danh:
    - **KHÔNG BAO GIỜ gửi tên bé (`childName`) hay thông tin định danh cá nhân (PII)** lên GA4.
    - Track `ui_layout`, `study_ui_mode`, `device_type` (`phone`/`tablet`/`desktop`) để biết layout nào giúp bé hoàn thành nhiều bài nhất trên từng thiết bị.
    - Khi chưa cấu hình `GA_MEASUREMENT_ID`, module tự no-op an toàn không gây lỗi console hay lỗi `file://`.

---

### ADR-06: Tầm nhìn Đa Môn (Tách app/module độc lập thay vì ép chung 1 layout)

- **Quyết định:** Áp dụng mô hình **"1 Cổng chọn môn chung + Mỗi môn 1 app/module riêng"**.
- **Lý do:**
  - *Tiếng Anh 1* xoay quanh Unit → Từ vựng / Nghe / Phonics / Ghép chữ.
  - *Toán 1* cần đếm hình, đặt tính, so sánh, đồng hồ, hình khối.
  - *Tiếng Việt 1* cần ghép vần, thanh điệu, tập đọc, nghe viết.
  - Không nên bó mọi môn vào 1 layout cố định.
- **Lộ trình:** Hiện tại mới có 1 môn nên vào thẳng app Tiếng Anh (không thêm màn chọn môn thừa). Khi làm môn thứ 2, tách một cổng chọn môn nhẹ ở root và chia thư mục theo môn (`/english/`, `/math/`, `/vietnamese/`), dùng chung hồ sơ bé (`localStorage`), tổng sao/sticker, theme mây pastel và tracking GA4.

---

## 3. Lịch sử vòng lặp thiết kế & Bài học rút ra

| Phiên bản | Ý tưởng chính | Kết luận |
|---|---|---|
| `v1` | So sánh Bản Đồ Mây (A) vs Phòng Chơi Ô Lớn (B) + Focus Mode | Người dùng chuộng hướng chọn trực tiếp **Mẫu B** hơn bản đồ phiêu lưu |
| `v2` | Gộp chọn Unit 3 chế độ + thẻ học + 8 game + thi thử lên 1 trang | **Loại:** Quá rối vì nhồi 4 tầng dày viền đậm màu & chữ phụ |
| `v3` | Tách bước siêu thoáng nền trắng phẳng | **Loại:** Quá đơn sơ, mất chất mây pastel 3D đẹp mắt của bản GitHub Pages |
| `v4` | Giữ trang hiện tại + công tắc `Đơn giản / Đầy đủ` | Rất gần ý, nhưng trang đơn vẫn hơi dài trên điện thoại |
| `v5` | Khôi phục đồ họa bản GitHub Pages + 4 Bottom Tab (`Học bài`, `Chơi`, `Thi thử`, `Sticker`) | Đồ họa đạt chuẩn, nhưng tab `Học bài` & `Chơi` bị trùng cảm giác |
| `v6` | Mở rộng thanh Unit to & cuộn ngang mượt (mô phỏng 12 Unit) | Chốt kiểu thanh Unit cuộn ngang + `◀ ▶` |
| **`v7` (Chốt)** | Header giữ nguyên + nút `⚙️` Phụ huynh; 3 Bottom Tab (`Tổng quan`, `Học bài`, `Ôn & Thi`); 9 SVG động; `@container` chống vỡ card mobile; Nhóm Custom; Modal phóng to Sticker | **CHỐT THIẾT KẾ** — lưu tại [`mockups/kid_ui_mockup_v7.html`](./mockups/kid_ui_mockup_v7.html) |

### 2 lỗi responsive thực tế đã phát hiện cần tránh tuyệt đối khi code thật
1. **Không dùng cờ JS để quyết định layout theo thiết bị:** Ở mockup v7 cũ, Header và Hero dựa vào biến `viewportMode` nên khi khung preview hẹp hơn `760px` ở chế độ `iPad Dọc`, chữ `Học Cùng Mây` bị cắt thành `Học …` và Hero bị ép thành 3 cột hẹp (`Chào / bé / Mây!`). **Giải pháp:** Dùng 100% CSS `@media` / `@container` theo **chiều rộng thực tế**!
2. **Không bao giờ ép 3 cột card trên điện thoại `< 560px`:** Chế độ `Đầy đủ` trên điện thoại bắt buộc là **1 cột thẻ ngang** (ảnh trái, chữ phải); chế độ `Cho bé` là **2 cột ô lớn**. Ngoài ra trong màn chơi, **bỏ rule `.ab-pic-grid { grid-template-columns: 1fr; }` ở `styles.css:2152`** để 2 tranh A/B luôn đứng cạnh nhau trên điện thoại `375px`.
