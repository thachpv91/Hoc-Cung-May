# Báo cáo: bộ đề và bài luyện bổ sung (Toán, Tiếng Việt)

Đêm 30/12/2026, nhánh `claude/gracious-herschel-8d09dc`. Đã commit trên nhánh; chưa gộp vào `main`, chưa đẩy lên GitHub.

## Đã có: 47 bộ, 470 câu, học kì 1

| Nhóm | Toán | Tiếng Việt |
|---|---|---|
| Đề giữa kì 1 | 3 | 3 |
| Đề cuối kì 1 | 8 | 8 |
| Luyện theo dạng, gắn với số bài trong sách | 11 | 12 |
| Thử thách thêm | 2 | chưa có |

Đề cuối kì 6, 7, 8 của mỗi môn bám cấu trúc hai file mẫu năm học 2026–2027 (`10 ĐỀ TOÁN 1.pdf`, `10 ĐỀ TIẾNG VIỆT 1.pdf`).

Trang [`on-tap.html`](../on-tap.html), Toán vào từ `toan.html`; Tiếng Việt chưa có lối vào, mở thẳng trang này:

- Chọn môn, chọn bài lớp đang học đến; trang chỉ hiện bộ vừa sức, bộ ôn đúng bài đó đứng đầu.
- Đề thì chọn thi (làm hết rồi chấm điểm 10, xem lại câu sai) hoặc luyện. Khi luyện, sai lần đầu được thử lại, sai lần hai thì hiện đáp án và cách làm.
- Sáu dạng trả lời: chọn, đúng/sai, điền số, điền dấu, nối, xếp thứ tự.
- Điểm cao nhất lưu trên máy của bé.

## Cách chọn lọc

- Câu được soạn mới theo dạng bài và độ khó của tài liệu trong `De-Thi-HocCungMay`, không chép nguyên câu, vì đó là tài liệu của người khác.
- Bỏ phần vượt chương trình học kì 1 (số trên 10, xem giờ), phần viết tay và câu cần tranh phức tạp.
- Tiếng Việt chỉ dùng tiếng có âm vần đã học tới bài ghi ở đầu bộ.

## Đã kiểm tra

- Công cụ kiểm phép tính, số hình trong tranh, phạm vi số, âm vần đã học, câu trùng: đúng hết.
- Một lượt đọc duyệt đủ 470 câu, sửa khoảng 15 chỗ.
- Tự động làm cả 47 bộ trong trình duyệt, đúng hết và sai hết, ở cả hai chế độ: chấm đúng, không tràn khung ở cỡ điện thoại.

## Chưa kiểm tra, chưa làm

1. **Chưa có giọng đọc đề.** Bé chưa đọc thạo cần người lớn đọc giúp. Cần tạo bằng giọng Mỹ Duyên sau khi nội dung được duyệt.
2. **Chưa có học kì 2.** Tài liệu gửi gần như toàn học kì 1.
3. Chưa khai thác kĩ các file quét ảnh: 7 chuyên đề Toán nâng cao, `264 CÂU TRẮC NGHIỆM`, `BT TĂNG CƯỜNG (CẢ NĂM)`, các vở BTCT, phiếu BTHN. Đã có công cụ trích chữ: `swift tools/trich_chu.swift <thư mục PDF> <thư mục ra>`.
4. Chưa thử trên iPad, iPhone thật; hình là emoji nên mỗi máy vẽ hơi khác.
5. Chưa có giáo viên hay phụ huynh duyệt độ khó.
6. Chưa nối vào sao, sticker của app Tiếng Anh. Cách chọn môn chung cho cả app vẫn chưa chốt, nên trang này tạm đứng riêng.

## Sửa hoặc thêm câu

Sửa file `.txt` trong [`noi-dung-bo-sung/`](../noi-dung-bo-sung/) theo [`HUONG-DAN-SOAN.md`](../noi-dung-bo-sung/HUONG-DAN-SOAN.md), rồi chạy `python3 tools/soan_bo_sung.py`. Có lỗi thì công cụ báo và không ghi gì.
