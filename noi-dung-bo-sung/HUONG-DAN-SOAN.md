# Cách soạn bộ đề và dạng bài bổ sung

File `.txt` là bản gốc. Sửa xong chạy `python3 tools/soan_bo_sung.py`; công cụ kiểm tra rồi mới ghi `bo-sung.js` cho app. Đừng sửa tay `bo-sung.js`.

```
== toan-gk1-1 | Giữa kì 1 · Đề 1 | toan | gk1 | 13
? Có mấy quả táo?
hinh: 🍎*4
kt: hinh
a: 3 | *4 | 5
! Chỉ vào từng quả và đếm: một, hai, ba, bốn.
```

Dòng `==`: mã | tên | môn (`toan`, `tv`) | nhóm (`gk1`, `ck1`, `dang`, `nangcao`) | bài SGK xa nhất cần học trước.
Bộ nhóm `dang`, `nangcao` ghi thêm cột 6: các bài SGK bộ đó ôn, ví dụ `3,4,6`.

Mỗi câu bắt đầu bằng `?` (đề, ngắn, nói với bé), kết thúc bằng `!` (lời giải thích BẮT BUỘC, 1–2 câu ngắn, nói cách nghĩ chứ không chỉ nhắc đáp án). Ở giữa có đúng MỘT dòng trả lời:

| Dòng | Nghĩa |
|---|---|
| `a: 3 \| *4 \| 5` | chọn; `*` là đáp án đúng. Có 2 dấu `*` trở lên là "chọn tất cả". 2–6 phương án, không trùng nhau |
| `dien: 3 + [2] = 5 ; 6 - [1] = 5` | điền số (chỉ Toán). Mỗi ô `[ ]` là một số. Cũng dùng cho dãy số: `dien: 1, [2], 3, [4]` |
| `dau: 3 + 2 [>] 4 ; 5 [=] 5` | điền dấu > < = |
| `ds: Đ` hoặc `ds: S` | phát biểu trong đề đúng hay sai |
| `noi: 3 + 1 = 4 ; 2 + 5 = 7` | nối; vế trái và vế phải cách nhau bởi dấu `=` CUỐI CÙNG; 3–4 cặp, vế phải không trùng |
| `xep: 1 ; 3 ; 5 ; 8` | xếp thứ tự; ghi theo thứ tự ĐÚNG, app tự xáo |

Dòng phụ, không bắt buộc:

- `hinh: 🍎*4 + 🍏*2` nhóm hình, `+` tách nhóm; `🍎*5-2` là 5 quả gạch đi 2. Hình phẳng/khối viết `[tron] [vuong] [tamgiac] [chunhat] [lapphuong] [hop]`, ví dụ `[tron]*3 + [vuong]*2`.
- `doc: Câu hoặc đoạn bé tự đọc.` (Tiếng Việt)
- `kt: 3 + 4 - 2` phép tính cho ra đáp án đúng để máy kiểm tra; `kt: hinh` = tổng số hình (đã trừ phần gạch). Câu Toán dạng `a:` có đáp án là số thì BẮT BUỘC có `kt`.

Quy tắc nội dung:

- Viết mới, không chép nguyên câu, nguyên đề từ tài liệu gốc. Chỉ lấy dạng bài, độ khó, cách hỏi. Đổi số, đổi đồ vật, đổi ngữ cảnh.
- Toán học kì 1: số từ 0 đến 10, kể cả kết quả trung gian. Phép cộng từ Bài 10, phép trừ từ Bài 11.
- Tiếng Việt: `doc:`, phương án, `noi:`, `xep:` chỉ dùng tiếng có âm, vần đã học tới bài ở dòng `==` (xem `am-van-theo-bai.txt`). Trong `?` thì viết bình thường vì app đọc đề cho bé. Chỗ trống ghi `…`; tiếng chứa `…` không bị kiểm.
- Câu chỉ có MỘT đáp án đúng. Cẩn thận chỗ hai phương án cùng ra từ có nghĩa: thêm tranh hoặc câu để chỉ còn một.
- Câu cần nhìn hình thì phải có `hinh:`. Bỏ câu cần tranh phức tạp, cần viết tay.
- Câu tự nhiên, đúng chính tả, gần gũi trẻ 6 tuổi. Trong một bộ, trộn 4 dạng trả lời trở lên, không lặp câu.
