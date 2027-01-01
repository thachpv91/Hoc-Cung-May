# Tài liệu thiết kế UI v2 — Học Cùng Mây ☁️

Thư mục này lưu toàn bộ **quyết định thiết kế (ADR)**, **đặc tả kỹ thuật triển khai** và **mockup tương tác chốt cuối (v7)** cho đợt nâng cấp giao diện **Học Cùng Mây — Tiếng Anh lớp 1**.

> **Trạng thái:** UI v2 đã được triển khai trên `tieng-anh.html` (trước là `index.html`). Tài liệu dưới đây giữ lại để tham chiếu quyết định và hợp đồng API.

## Danh mục tài liệu

| File | Nội dung |
|---|---|
| [`ui-v2-design-decisions.md`](./ui-v2-design-decisions.md) | Bối cảnh, mục tiêu sản phẩm, 6 quyết định thiết kế đã chốt (kèm lý do), bài học từ các vòng mockup v1–v7 và lỗi cần tránh |
| [`ui-v2-implementation-spec.md`](./ui-v2-implementation-spec.md) | Đặc tả kỹ thuật chi tiết từng file (`data.js`, `storage.js`, `analytics.js`, `illustrations.js`, `index.html`, `styles.css`, `app.js`, `games.js`), hợp đồng API, quy tắc responsive, phân chia luồng song song cho nhiều AI Agent và checklist kiểm thử |
| [`thiet-ke-tong-quan.md`](./thiet-ke-tong-quan.md) | **Đang làm:** chọn môn, trang chủ Toán, dữ liệu dùng chung, kế hoạch gộp ba nhánh. Mockup đã duyệt: [`chon-mon-toan-v1`](./mockups/chon-mon-toan-v1/xem.html) |
| [`mockups/kid_ui_mockup_v7.html`](./mockups/kid_ui_mockup_v7.html) | Bản mockup tương tác chốt cuối (chạy độc lập trực tiếp trên trình duyệt hoặc qua GitHub Pages) |

## Xem nhanh Mockup trực tiếp

- Trên local: mở trực tiếp `docs/mockups/kid_ui_mockup_v7.html` bằng trình duyệt.
- Trên GitHub Pages (sau khi push): `https://thachpv91.github.io/Hoc-Cung-May/docs/mockups/kid_ui_mockup_v7.html`
