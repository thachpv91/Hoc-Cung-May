# Ghi nhận thiết kế: nhiều môn, môn Toán, Thử thách tư duy

Viết ngày 2027-01-01 để phiên làm việc mới thiết kế **tổng quan layout**. Phiên mới đọc file này trước.

## 1. Yêu cầu của người dùng

- Trang hiện là app ôn Tiếng Anh lớp 1. Cần **bước chọn môn** trước khi vào.
- Thiết kế **tổng quan giao diện môn Toán**. Không bắt buộc giống Tiếng Anh: tùy tính chất môn học.
- Toán có hai phần:
  1. **Chủ đạo, học sinh nào cũng cần:** sách giáo khoa, ôn tập, thi thử học kỳ.
  2. **Nâng cao, dành riêng cho Mây:** Thử thách tư duy. Mây học Toán rất tốt nên phần lớn thời gian vào đây.
- Phiên thiết kế: người dùng định dùng Opus. Việc của phiên đó là thiết kế; chưa được yêu cầu viết code ngay.

## 2. Thử thách tư duy: đã làm, người dùng đã ưng

Trang `thu-thach.html` (kèm `thu-thach.css`, `js/thu-thach.js`, `js/thu-thach-puzzles.js`).

- 20 dạng tự sinh số và hình, 7 mảng kiến thức.
- Lọc theo nguồn: Tất cả / Math for Kindergarten / TIMO; lọc theo mảng. Mỗi lượt 20 câu, dạng ít làm được xếp trước. Có bảng độ phủ.
- Nhãn TIMO và MfK là dạng tương tự, câu do app tự tạo, không chép đề hay sách.
- Sai lần 1: gợi ý, làm lại. Sai lần 2: hiện đáp án, bé **tự bấm** "Xem cách làm".
- Công tắc "bé được xem cách làm" ở Góc Ba Mẹ (`index.html`), mặc định **bật**. Khóa `hcm_thuthach_giai`, giá trị `off` là tắt.
- Dữ liệu: `hcm_thuthach_v1` trong `localStorage`, riêng từng máy.
- Kiểm đáp án: `node tools/kiem_thu_thach.js`.

### Nguyên tắc lời giải (rút từ phản hồi, áp dụng cho mọi phần làm cho Mây)

- Bé chưa đọc nhanh: **hiểu được chỉ bằng hình**, chữ là phụ.
- Biến đổi từ hình đề theo quy luật, từng bước, **bé tự bấm Tiếp**.
- Lời giải ở **khung riêng** (điện thoại: bên dưới; màn rộng: bên phải), **ghim đề ở đầu khung**, có nút "Về đề".
- Suy ra được gì thì **gắn ngay lên hình** (số 3 trên con vịt, khung "vịt = 3").
- Bài suy luận nhiều bước giữ hình các bước trước, thu nhỏ được. Bài đơn giản không cần.
- Khối bị che thì làm mờ khối phía trước, đánh số từng viên.
- Giải xong: hiện ⭐, đáp án đúng, và hình đáp án.

Đang để ngỏ: giọng đọc đề (giọng chính thức là Mỹ Duyên), mức độ khó, thử trên iPad và iPhone thật.

## 3. Phần sách giáo khoa và ôn thi: đang nằm ở nhánh khác

Chưa gộp vào `main`. Đọc trước khi thiết kế. Đường dẫn tính từ thư mục gốc dự án.

| Ở đâu | Có gì |
|---|---|
| `.claude/worktrees/gracious-herschel-8d09dc` (nhánh `claude/gracious-herschel-8d09dc`, đã commit) | `on-tap.html`: 47 bộ, 470 câu Toán và Tiếng Việt học kỳ 1, có thi và luyện. `docs/bao-cao-bo-de-bo-sung.md` |
| `.claude/worktrees/busy-fermi-8edc98` (nhánh `claude/busy-fermi-8edc98`, **chưa commit**) | `docs/ban-giao-toan-tieng-viet.md`, `docs/sach-tuong-tac.md`, `docs/noi-dung-sgk/`, `noi-dung/`, các mockup trong `docs/mockups/` |

Đã chốt trước đó (2026-12-30): làm nội dung sách giáo khoa trước, bám từng trang, tương tác và có hình động; mục lục chọn theo bài. SGK trong `tai-lieu/` có bản quyền, không commit.

Giao diện Tiếng Anh hiện tại: `docs/ui-v2-design-decisions.md`.

## 4. Câu hỏi phiên thiết kế cần giải quyết

- Màn chọn môn: lần nào cũng hiện hay nhớ môn trước? Link `?ten=` chia sẻ cho bé khác đi vào đâu?
- Bé khác có thấy phần nâng cao không? Hiện trang công khai, ai có link đều vào được.
- Một Góc Ba Mẹ chung cho các môn, tên bé và học kỳ dùng chung?
- Sao và sticker có dùng chung giữa các môn không?
- Tiếng Việt xếp chỗ trong màn chọn môn thế nào?

## 5. Đưa lên web

- Repo công khai `thachpv91/Hoc-Cung-May`. GitHub Pages lấy thẳng nhánh `main`, thư mục gốc: **đẩy lên `main` là lên trang**.
- Địa chỉ: https://thachpv91.github.io/Hoc-Cung-May/
- `phien-ban/` là bản lưu để đối chiếu giao diện. Không nằm trong nhánh làm việc; được commit riêng ở nhánh `claude/thu-thach-ban-cu` (chỉ ở máy), không đưa lên.
- Phần Thử thách đã commit ở nhánh `claude/happy-robinson-4e0bc0`, chưa gộp vào `main`, chưa đẩy lên GitHub. Phiên mới nên bắt đầu từ nhánh này.
