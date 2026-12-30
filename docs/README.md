# Tài liệu thiết kế UI v2 — Học Cùng Mây ☁️

Thư mục này lưu toàn bộ **quyết định thiết kế (ADR)**, **đặc tả kỹ thuật triển khai** và **mockup tương tác chốt cuối (v7)** cho đợt nâng cấp giao diện **Học Cùng Mây — Tiếng Anh lớp 1**.

> **Lưu ý:** App chính tại `index.html` trên nhánh `main` **chưa áp dụng** các thay đổi này. Tài liệu này được viết đầy đủ để bất kỳ lập trình viên hoặc AI Agent nào cũng có thể đọc và triển khai chính xác (kể cả chia luồng song song).

## Danh mục tài liệu

| File | Nội dung |
|---|---|
| [`ui-v2-design-decisions.md`](./ui-v2-design-decisions.md) | Bối cảnh, mục tiêu sản phẩm, 6 quyết định thiết kế đã chốt (kèm lý do), bài học từ các vòng mockup v1–v7 và lỗi cần tránh |
| [`ui-v2-implementation-spec.md`](./ui-v2-implementation-spec.md) | Đặc tả kỹ thuật chi tiết từng file (`data.js`, `storage.js`, `analytics.js`, `illustrations.js`, `index.html`, `styles.css`, `app.js`, `games.js`), hợp đồng API, quy tắc responsive, phân chia luồng song song cho nhiều AI Agent và checklist kiểm thử |
| [`mockups/kid_ui_mockup_v7.html`](./mockups/kid_ui_mockup_v7.html) | Bản mockup tương tác chốt cuối (chạy độc lập trực tiếp trên trình duyệt hoặc qua GitHub Pages) |

## Xem nhanh Mockup trực tiếp

- Trên local: mở trực tiếp `docs/mockups/kid_ui_mockup_v7.html` bằng trình duyệt.
- Trên GitHub Pages (sau khi push): `https://thachpv91.github.io/Hoc-Cung-May/docs/mockups/kid_ui_mockup_v7.html`
