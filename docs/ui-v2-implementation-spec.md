# Đặc tả kỹ thuật triển khai UI v2 — Học Cùng Mây ☁️

Tài liệu này cung cấp đầy đủ hợp đồng API, cấu trúc DOM, quy tắc CSS responsive, sự kiện analytics và phân chia công việc song song để lập trình viên hoặc AI Agent khác có thể triển khai UI v2 trực tiếp lên repo **Học Cùng Mây**.

- Tài liệu quyết định thiết kế: [`ui-v2-design-decisions.md`](./ui-v2-design-decisions.md)
- Mockup tham chiếu chốt cuối: [`mockups/kid_ui_mockup_v7.html`](./mockups/kid_ui_mockup_v7.html)

---

## 1. Ràng buộc kiến trúc bắt buộc

1. **Zero build step:** Thuần HTML / CSS / JS tĩnh, tải bằng `<script defer src="...">`, chạy tốt cả qua **GitHub Pages** lẫn mở trực tiếp `file://`.
2. **Namespace duy nhất:** Dùng `window.HCM` (IIFE pattern như các file hiện có).
3. **Tương thích ngược `localStorage`:** Giữ nguyên key `hoc_cung_may_v1`. Không làm mất `stars`, `gamesPlayed`, `bestExamScore`, `perfectExams`, `unlockedStickers`, `modesCompleted`, `wordStats`, `childName`, `slowSpeech`, `muted` của người dùng hiện tại.
4. **Giữ trọn nội dung học tập hiện có:** 32 từ vựng Unit 1–8, 8 mini-game, Flashcards, 5 bộ Word Bank, Đề thi thử 16 câu, 12 Sticker, `?ten=` shareable link, toàn bộ SVG tự vẽ trong `js/illustrations.js`.
5. **Accessibility & Motion:** Tôn trọng `@media (prefers-reduced-motion: reduce)` cho mọi animation mới (SVG động, sticker shimmer/sunburst, confetti).

---

## 2. Cấu trúc file & thứ tự nạp script

```text
index.html
styles.css
js/
  data.js          # Cập nhật: SEMESTERS, unit icons, multi-unit filter helpers
  illustrations.js # Cập nhật: HCM.getActivityArt(key) — 9 SVG động
  audio.js         # Giữ nguyên (có thể tái dùng playPop / playFanfare cho Sticker modal)
  storage.js       # Cập nhật: settings mới, customReviewGroups, ?ui=, getUnitProgress
  analytics.js     # MỚI: GA4 wrapper ẩn danh (no-op an toàn nếu chưa có ID)
  games.js         # Cập nhật: hỗ trợ filter nhiều Unit + Flashcards 2 chế độ (grid / big)
  app.js           # Cập nhật: 3 Bottom Tab + Classic layout switch + Sticker modal + Parent view
```

Thứ tự `<script defer>` trong `index.html`:
```html
<script defer src="js/data.js"></script>
<script defer src="js/illustrations.js"></script>
<script defer src="js/audio.js"></script>
<script defer src="js/storage.js"></script>
<script defer src="js/analytics.js"></script>
<script defer src="js/games.js"></script>
<script defer src="js/app.js"></script>
```

---

## 3. Hợp đồng API chi tiết từng module

### 3.1. `js/data.js`

- **Bổ sung metadata cho từng phần tử trong `UNITS`:**
  - `icon`: emoji/biểu tượng đại diện (`ball→⚽`, `cake→🎂`, `apple→🍎`, `dog→🐶`, `fish→🐟`, `pencil→✏️`, `goat→🐐`, `horse→🐴`).
  - `semester`: `'hk1'` (cho Unit 1–8; sau này thêm Unit 9–16 gắn `'hk2'`).
- **Thêm cấu hình `SEMESTERS`:**
  ```js
  const SEMESTERS = [
    {
      id: 'hk1',
      label: 'Học kỳ 1',
      shortLabel: 'HK1',
      unitRange: [1, 8],
      defaultGroups: [
        { id: 'hk1_first', label: 'Nửa đầu HK1', desc: 'Unit 1 – Unit 4', icon: '📘', color: 'violet', units: [1, 2, 3, 4] },
        { id: 'hk1_second', label: 'Nửa cuối HK1', desc: 'Unit 5 – Unit 8', icon: '📗', color: 'green', units: [5, 6, 7, 8] }
      ]
    }
    // Khi có dữ liệu HK2 (Unit 9–16), chỉ cần thêm entry { id: 'hk2', label: 'Học kỳ 2', shortLabel: 'HK2', unitRange: [9, 16], defaultGroups: [...] }
  ];
  ```
- **Chuẩn hóa `filterSpec` (tương thích ngược chuỗi cũ + hỗ trợ mảng nhiều Unit):**
  - Hợp lệ: `'all'`, `'r1'`, `'r2'`, `'u1'..'u16'`, `'units:1,2,3'`, hoặc mảng số `[1, 2, 3]`.
  - Helper nội bộ `parseFilterUnits(filterSpec)`: trả về `number[]` đã lọc trùng và sort tăng dần (hoặc `null` nếu `'all'`).
  - Cập nhật `getWordsByFilter(filterSpec)`, `getMatchItemsByFilter(filterSpec)`, `getFilterLabel(filterSpec)`.
    - Ví dụ `getFilterLabel([1, 2, 3])` → `'U1, U2, U3 (12 từ)'` (hoặc tên tương đương).
    - `getFilterLabel('r1')` → `'Nửa đầu HK1 (U1–4)'`.
    - `getFilterLabel('r2')` → `'Nửa cuối HK1 (U5–8)'`.
- **Hàm mới export trên `HCM.DATA`:**
  - `SEMESTERS`
  - `getUnitsBySemester(semesterId)` → danh sách `UNITS` thực sự tồn tại trong học kỳ đó.
  - `getAvailableSemesters()` → chỉ trả về học kỳ có ít nhất 1 Unit dữ liệu.
  - `getDefaultSemesterId(savedSemesterId)`:
    - Nếu `savedSemesterId` thuộc `getAvailableSemesters()` → trả về `savedSemesterId`.
    - Ngược lại lấy `month = new Date().getMonth() + 1`: nếu `(month >= 2 && month <= 8)` và `'hk2'` có dữ liệu → trả về `'hk2'`; ngược lại trả về `'hk1'`.
  - `normalizeUnits(units)` → sort tăng dần, bỏ trùng, chỉ giữ Unit tồn tại trong `UNITS`.

---

### 3.2. `js/storage.js`

- **Mở rộng `defaultState()` (merge an toàn khi load state cũ):**
  ```js
  settings: {
    slowSpeech: true,
    muted: false,
    childName: DEFAULT_CHILD_NAME,
    uiLayout: 'tab',       // 'tab' | 'classic'
    studyUiMode: 'full',   // 'full' | 'kid'  (DEFAULT: 'full')
    lastUnit: 1,           // Unit học gần nhất (số nguyên)
    activeSemester: null   // null | 'hk1' | 'hk2' | 'all'
  },
  customReviewGroups: []   // Array<{ id: string, name: string, units: number[], createdAt: number }>
  ```
- **Xử lý URL param `?ui=tab` / `?ui=classic` (tương tự `applyNameFromUrl()`):**
  - Chạy khi khởi động; nếu `?ui=` hợp lệ (`'tab'` hoặc `'classic'`), lưu vào `settings.uiLayout` (không xóa các field khác).
- **Validate dữ liệu `customReviewGroups`:**
  - Tên nhóm: sanitize control chars, trim, tối đa 24 ký tự.
  - `units`: dùng `HCM.DATA.normalizeUnits(units)` (hoặc lọc số hợp lệ nếu `HCM.DATA` chưa load), bắt buộc `>= 1` Unit.
  - Giới hạn hợp lý (VD tối đa 20 nhóm).
- **Các hàm mới export trên `HCM.STORAGE`:**
  - `getCustomGroups()` → trả về bản copy mảng `customReviewGroups`.
  - `addCustomGroup(name, units)` → tạo `{ id: 'cg_' + Date.now(), name, units, createdAt: Date.now() }`, lưu và trả về item mới.
  - `removeCustomGroup(id)` → xóa theo `id`, lưu lại.
  - `getUnitProgress(unitNum)` → trả về `{ unitNum, totalWords, masteredWords, stars }` với quy ước `stars` (0..3):
    - `0`: chưa trả lời đúng từ nào trong Unit
    - `1`: đúng `>= 1` từ
    - `2`: đúng `>= Math.ceil(totalWords / 2)` từ
    - `3`: đúng toàn bộ `totalWords` từ trong Unit
- **Lưu ý `resetAll()`:** Giữ nguyên `state.settings` (tên bé, tốc độ, âm thanh, layout ưa thích) và hỏi rõ có reset `customReviewGroups` hay không (mặc định nên giữ `customReviewGroups` hoặc reset — đề xuất **giữ `customReviewGroups`** vì đây là cấu hình bài học của ba mẹ).

---

### 3.3. `js/analytics.js` *(file mới)*

- **Cấu hình duy nhất ở đầu file:**
  ```js
  const GA_MEASUREMENT_ID = ''; // VD: 'G-XXXXXXXXXX' (để rỗng sẽ tự no-op)
  ```
- **Yêu cầu bảo mật & quyền riêng tư:**
  - **TUYỆT ĐỐI KHÔNG** gửi `childName`, query string `?ten=`, hay bất kỳ PII nào.
  - Nếu `GA_MEASUREMENT_ID` rỗng, protocol là `file:`, hoặc `navigator.doNotTrack === '1'` → chỉ no-op (không chèn `<script>` ngoài).
- **API export `window.HCM.TRACK`:**
  - `init()`: nạp async `https://www.googletagmanager.com/gtag/js?id=...`, cấu hình `send_page_view: true`, `anonymize_ip: true`.
  - `getDeviceType()`: `< 640px` → `'phone'`, `640–1024px` → `'tablet'`, `> 1024px` → `'desktop'`.
  - `event(name, params)`: tự đính kèm metadata chuẩn `{ ui_layout, study_ui_mode, device_type, subject: 'english_1' }` trước khi gọi `gtag('event', name, payload)`.
- **Danh sách sự kiện đề xuất:**
  | Event | Thời điểm | Params bổ sung |
  |---|---|---|
  | `tab_view` | Đổi Bottom Tab | `tab_name`: `'overview' \| 'study' \| 'exam'` |
  | `layout_switch` | Đổi giữa `tab` ↔ `classic` | `from_layout`, `to_layout` |
  | `study_mode_switch` | Đổi giữa `full` ↔ `kid` | `from_mode`, `to_mode` |
  | `activity_start` | Bắt đầu chơi game / thi thử / flashcard | `mode_id`, `unit_count`, `source`: `'study' \| 'exam' \| 'classic' \| 'custom_group'` |
  | `activity_complete` | Kết thúc 1 game | `mode_id`, `stars_earned`, `accuracy_pct` |
  | `exam_complete` | Kết thúc bài thi thử | `score_10`, `semester_id`, `unit_count` |
  | `sticker_inspect` | Mở modal phóng to 1 sticker | `sticker_id`, `unlocked` |
  | `custom_group_save` | Lưu nhóm ôn tập mới | `unit_count` |

---

### 3.4. `js/illustrations.js`

- **Thêm hàm `HCM.getActivityArt(key)`** trả về inline SVG `viewBox="0 0 120 76"` có animation CSS nhẹ cho đủ **9 key**:
  1. `flashcard` — 2 thẻ xếp xòe + bánh ngọt mini + sóng loa
  2. `listen-tick` — loa phát sóng âm → 2 khung `A`/`B` với ô `A` bật dấu `✓`
  3. `listen-circle` — 3 bóng `a b c` + vòng bút khoanh `b`
  4. `listen-tf` — tranh + sóng loa + 2 nút `✓` / `✗`
  5. `read-circle` — quả bóng + `a. ball` / `b. bell` với nét khoanh `a`
  6. `read-match` — 2 thẻ chữ nối dây cong chạy nét (`stroke-dashoffset`) sang 2 thẻ tranh
  7. `missing-letter` — `c [ ? ] t` với ô chữ `a` nhảy nhẹ vào ô trống
  8. `read-tf` — tranh mèo + `cat` + dấu `✓` / `✗`
  9. `word-bank` — khay 2 từ phía trên + câu có ô trống phía dưới + thẻ thả xuống
- Reference SVG mẫu đã có sẵn trong [`mockups/kid_ui_mockup_v7.html`](./mockups/kid_ui_mockup_v7.html) (hàm `getGameArtSvg(key)`).
- Có fallback an toàn về `flashcard` nếu key không khớp.

---

### 3.5. `index.html`

- **Header (`.topbar`):**
  - Trái: `#btn-brand` (Mascot + `Học Cùng Mây` + subtitle `Tiếng Anh 1 • HK1`).
  - Phải: `#header-stars-pill`, `#btn-open-stickers`, `#btn-toggle-speed`, `#btn-toggle-mute`, và **mới: `#btn-open-parent`** (`⚙️`, aria-label `"Cài đặt và Góc Bố Mẹ"`).
- **Main Views (chỉ 1 view có class `.active` tại một thời điểm):**
  - **Layout `tab`:**
    - `#view-overview` — Hero Bé Mây + nút `#btn-ov-continue` (*Học tiếp Unit X*), 3 thẻ thống kê (Sao / Từ quen / Sticker), lộ trình tiến độ Unit cuộn ngang (`#ov-unit-rail`).
    - `#view-study` — Hộp thanh chọn Unit to cuộn ngang (`#study-unit-rail`, nút `◀ ▶`, nút `☐ Chọn nhiều`, nút nhảy học kỳ khi >8 Unit) + công tắc **`#study-mode-toggle`** (`Đầy đủ` mặc định / `Cho bé`), banner `#btn-study-flashcards` (SVG động `flashcard`), 2 nhóm `#study-listen-grid` (3 trò) và `#study-read-grid` (5 dạng).
    - `#view-exam` — Thanh chọn học kỳ (`#exam-semester-bar`, **tự ẩn nếu mới có 1 học kỳ có dữ liệu**), banner Thi Thử học kỳ mặc định (`#btn-start-exam`), lưới nhóm mặc định (`#exam-default-groups`), danh sách nhóm Custom ba mẹ đã lưu (`#exam-custom-groups`), khung tạo nhóm ôn tập mới (`#exam-builder-rail` + `#cg-name-input` + `#btn-save-cg` + `#btn-start-builder-exam`).
  - **Layout `classic`:**
    - `#view-home` — Giữ nguyên DOM trang chủ cũ (đã tối ưu responsive + sửa `.ab-pic-grid`) để chạy chế độ `Cổ điển 1 trang` khi ba mẹ chuyển trong `⚙️` hoặc mở `?ui=classic`.
  - **Shared Sub-views (ẩn Bottom Tab Bar khi active):**
    - `#view-flashcards` — Thêm nút chuyển kiểu xem **`⊞ Dạng lưới` ↔ `🃏 Thẻ lớn`**.
    - `#view-game` — Giữ nguyên cơ chế chơi & thanh tiến trình.
    - `#view-stickers` — Lưới 12 huy hiệu tương tác (tách phần `Góc Bố Mẹ` ra khỏi đây chuyển sang `#view-parent` để sạch sẽ!).
    - `#view-parent` *(mới)* — Chứa: Hồ sơ bé (`Đổi tên`), Chia sẻ link (`?ten=...`), Cài đặt giao diện (`Đầy đủ / Cho bé` mặc định, `3 Bottom Tab / Cổ điển 1 trang`), Tốc độ đọc, Tiến độ chi tiết từng Unit & từ hay sai, nút `Xóa dữ liệu học tập`.
- **Floating Bottom Tab Bar (`#bottom-dock`):**
  - 3 nút: `data-tab="overview"` (`🏠 Tổng quan`), `data-tab="study"` (`📚 Học bài`), `data-tab="exam"` (`🏆 Ôn & Thi`).
- **Modal mới — Phóng To Sticker (`#sticker-overlay`):**
  - Nền backdrop tối mờ, container chứa: tia sáng sunburst xoay chậm, hình Sticker SVG lớn (~180px) bấm vào để nhảy/xoay, tên Sticker, mô tả/tiến độ mở khóa, nút `◀` / `▶` lướt bộ sưu tập, nút đóng `✕` (hỗ trợ phím `Escape`, `ArrowLeft`, `ArrowRight` và click outside).

---

### 3.6. `styles.css` — Quy tắc Responsive & Chống vỡ (BẮT BUỘC dùng CSS `@media` thật)

> **Quan trọng:** Không dùng cờ JS để quyết định breakpoint! Mọi layout responsive phải chạy bằng `@media` theo độ rộng viewport thực tế.

1. **Header (`< 640px`):**
   - Ẩn `.brand-text small`, ẩn text nhãn nút `Sticker` và `Chậm` (`Chậm/Vừa` chỉ còn icon `🐢/🐇`).
   - Giảm padding ngang vừa phải để `Học Cùng Mây` **không bị cắt chữ `Học …`** ở `375px`.
2. **Hero & Banners (`< 640px`):**
   - `.hero-card`, `.overview-hero`, `.exam-banner`, `.flashcard-banner`: chuyển sang `flex-direction: column; align-items: stretch` khi `< 640px`, nút CTA `width: 100%` nằm bên dưới.
3. **Lưới thẻ trò chơi trong `📚 Học bài`:**
   - **Chế độ `Đầy đủ` (`.cards-full-grid`):**
     - `< 560px`: **1 cột thẻ ngang** (`flex-direction: row`, `.gc-art` cố định `92×70px` bên trái, `.gc-body` `flex: 1; min-width: 0` bên phải).
     - `560px – 899px`: **2 cột** (`.gc-art` phía trên rộng `100%`).
     - `>= 900px`: **3 cột**.
   - **Chế độ `Cho bé` (`.cards-kid-grid`):**
     - `< 560px`: **2 cột** ô vuông lớn (tuyệt đối không ép 3 cột hẹp).
     - `560px – 899px`: **3 cột**.
     - `>= 900px`: **4 cột**.
4. **Bottom Tab Bar (`.bottom-dock-wrap`):**
   - `position: fixed; left: 0; right: 0; bottom: 0; z-index: 120;`
   - `padding: 8px 12px calc(10px + env(safe-area-inset-bottom));`
   - `.app-main` cộng thêm đệm đáy `padding-bottom: calc(104px + env(safe-area-inset-bottom))` khi Bottom Bar đang hiện (`body:not(.in-subview):not(.layout-classic)`).
   - Ẩn hoàn toàn khi `body.in-subview` hoặc `body.layout-classic`.
5. **Thanh Unit cuộn ngang (`.unit-rail`):**
   - `display: flex; overflow-x: auto; scroll-snap-type: x proximity; scroll-behavior: smooth; -webkit-overflow-scrolling: touch;`
   - Mask mờ nhẹ mép phải để gợi ý có thể cuộn tiếp; nút `.rail-arrow` `◀ ▶` ở hai bên.
6. **Sửa responsive các màn chơi hiện có:**
   - **XÓA dòng `.ab-pic-grid { grid-template-columns: 1fr; }` ở `styles.css:2152`** → thay bằng `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px;` để 2 tranh A/B luôn đứng cạnh nhau trên điện thoại `375px`!
   - `.word-bank-tray`: trên `< 720px` đặt `position: sticky; top: 6px; z-index: 10;` để không mất khay từ khi cuộn xuống câu 3–4.
   - Thêm `touch-action: manipulation;` cho các nút bấm chính/game để chặn double-tap zoom trên iOS Safari.
   - Tối ưu **iPad Ngang** (`@media (min-width: 760px) and (max-height: 760px)`): giảm nhẹ padding dọc & kích thước `.illu-box.lg` để câu hỏi + nút `Câu tiếp theo` vừa khít 1 màn hình không cuộn.
7. **Animation cho 9 SVG động & Sticker Showcase:**
   - Class animation: `.svg-wave`, `.svg-wave-d2`, `.svg-float-tile`, `.svg-dash-line`, `.svg-dash-line-2`, `.svg-ring-pop`, `.svg-card-fan`, `.svg-drop-word`.
   - Sticker lưới đã mở: `.sticker-card.unlocked::after` shimmer nhẹ định kỳ.
   - Sticker modal: `.sticker-sunburst` xoay chậm (`20s linear infinite`), `.sticker-big-bounce` khi mở và `.sticker-spin-jump` khi chạm vào sticker lớn.

---

### 3.7. `js/games.js`

- Cập nhật `renderFlashcards(gridEl, bannerEl, filterSpec, showVi, viewMode)` hỗ trợ tham số `viewMode`: `'grid' | 'big'` (giữ mặc định `'grid'` nếu không truyền để tương thích ngược).
  - Chế độ `'big'`: hiển thị 1 thẻ tranh khổ lớn + Phonics + IPA + nghĩa Việt + nút nghe từ + nút nghe mẫu câu + dãy chấm/thumbnail `◀ ▶` chuyển thẻ (bố cục 2 cột trái/phải trên màn rộng / iPad Ngang).
- Đảm bảo `startGame(ui, modeId, filterSpec)` hoạt động mượt với cả `'units:1,2,3'`, mảng `[1, 2, 3]` và chuỗi cũ (`'all'`, `'u2'`, `'r1'`, `'r2'`).
- Trong `buildMockExamQuestions(filterSpec)`, đảm bảo khi chọn ít Unit (VD 1 Unit = 4 từ) vẫn lặp phân bố đều 16 câu mà không lỗi.

---

### 3.8. `js/app.js`

- Quản lý trạng thái điều hướng rõ ràng:
  - `activeLayout` (`'tab'` | `'classic'`), đồng bộ class `body.layout-tab` / `body.layout-classic`.
  - `activeTab` (`'overview'` | `'study'` | `'exam'`), mặc định `'overview'` (hoặc `'study'` nếu muốn — cấu hình 1 hằng số dễ đổi).
  - `subView` (`null` | `'flashcards'` | `'game'` | `'stickers'` | `'parent'`), đồng bộ class `body.in-subview` để ẩn Bottom Tab và giữ `previousReturnTarget` cho nút `← Quay lại`.
- Đảm bảo **giữ nguyên `scrollLeft` của `.unit-rail`** khi re-render và tự cuộn mượt tới Unit mới chọn.
- Kết nối đầy đủ:
  - Nút `⚙️` Header → `view-parent` (gồm đổi tên, chia sẻ link `?ten=...`, chuyển layout `tab / classic`, chọn mặc định `full / kid`, tiến độ Unit, từ hay sai, xóa dữ liệu).
  - Nút `🌟` Header & thẻ Sticker ở Tổng quan → `view-stickers`.
  - Bấm từng Sticker trên lưới → mở `#sticker-overlay` (sunburst + âm thanh + mini confetti khi đã mở; lắc nhẹ + gợi ý Bé Mây khi chưa mở).
  - Trong `view-exam`: tự hiện/ẩn thanh học kỳ dựa trên `HCM.DATA.getAvailableSemesters().length > 1`; tạo/lưu/xóa/chạy nhóm Custom.
  - Gọi `HCM.TRACK.event(...)` ở các điểm chuyển tab, đổi layout, đổi mode, bắt đầu/hoàn thành game & thi thử, mở sticker, lưu nhóm custom.

---

## 4. Phân chia luồng triển khai song song (cho nhiều AI Agent)

Các luồng dưới đây chạm **tập file tách biệt hoàn toàn** để có thể giao song song dựa trên hợp đồng ở Mục 3:

| Track | File phụ trách | Ghi chú |
|---|---|---|
| **Track A — Data, Storage & Analytics** | `js/data.js`, `js/storage.js`, `js/analytics.js` | Độc lập 100%, không chạm DOM/CSS |
| **Track B — Visuals & CSS** | `js/illustrations.js`, `styles.css` | Độc lập 100%, tham chiếu SVG từ `docs/mockups/kid_ui_mockup_v7.html` |
| **Track C — DOM, App Wiring & Games** | `index.html`, `js/games.js`, `js/app.js` | Chạy song song hoặc ngay sau Track A & B, dùng đúng contract Mục 3 |

---

## 5. Checklist kiểm thử nghiệm thu (Acceptance Criteria)

- [ ] **Cú pháp JS:** `node --check` pass cho toàn bộ file trong `js/*.js`.
- [ ] **Tương thích `localStorage` cũ:** Seed dữ liệu `hoc_cung_may_v1` dạng cũ (thiếu `uiLayout`, `studyUiMode`, `customReviewGroups`) → mở app không lỗi, giữ nguyên sao, sticker, tên bé, từ yếu.
- [ ] **Responsive trên 3 viewport chuẩn:**
  - **Điện thoại `375×667`:** Header hiện đủ `Học Cùng Mây` (không bị `Học …`), Hero xếp dọc nút full-width, Bottom Tab neo đáy không che nội dung cuối, chế độ `Đầy đủ` hiển thị 1 cột thẻ ngang rõ đẹp, chế độ `Cho bé` hiển thị 2 cột, `Listen & Tick` giữ **2 tranh A/B cạnh nhau**, `Word Bank` khay từ `sticky`.
  - **iPad Dọc `768×1024`:** Đầy đủ 2 cột / Cho bé 3 cột, thanh Unit cuộn mượt.
  - **iPad Ngang `1024×768`:** Đầy đủ 3 cột / Cho bé 4 cột, màn chơi vừa khung hạn chế tối đa cuộn dọc.
- [ ] **Đầy đủ tính năng mới:**
  - Default `📚 Học bài` ở chế độ **`Đầy đủ`**, gạt sang `Cho bé` mượt và nhớ trong `localStorage`.
  - Cả 9 khung minh họa SVG động hiển thị sắc nét, không lỗi console.
  - Nhóm Custom: tạo mới, reload trang vẫn còn, bấm Thi/Luyện lọc đúng bộ Unit, xóa được.
  - Modal phóng to Sticker: sunburst xoay chậm, chạm vào nhảy/xoay, nút `◀ ▶` chuyển sticker, phím `Escape` đóng modal; sticker khóa lắc nhẹ + hiện gợi ý.
  - Chuyển đổi qua lại `3 Bottom Tab` ↔ `Cổ điển 1 trang` (cả qua `⚙️` lẫn `?ui=classic` / `?ui=tab`).
  - `analytics.js` no-op an toàn khi `GA_MEASUREMENT_ID` rỗng, và không gửi tên bé trong bất kỳ payload nào.
- [ ] **Tất cả 8 mini-game + Flashcards (grid & big) + Thi thử 16 câu** hoạt động bình thường trên cả `file://` và HTTP server.
