# Thiết kế tổng quan: chọn môn, môn Toán, kế hoạch gộp ba nhánh

Viết ngày 2027-01-02, sau khi người dùng duyệt mockup [`mockups/chon-mon-toan-v1/`](mockups/chon-mon-toan-v1/xem.html) (mở `xem.html`).

**Trạng thái:** đợt 1 lên `main` ngày 2027-01-02 theo yêu cầu người dùng. Chưa thử trên iPad và điện thoại thật. Thêm theo yêu cầu "ưu tiên ôn tập thi kỳ 1": `tieng-viet.html` có Ôn tập và Thi thử kì 1, môn Tiếng Việt không còn "Sắp có".

Mỗi quyết định ghi rõ mức chốt:
- **Đã duyệt**: có trong mockup người dùng đã xem và đồng ý.
- **Đề xuất**: người dùng chưa trả lời riêng, cần xác nhận trước khi làm tới phần đó.

## 1. Cấu trúc và luồng đi (đã duyệt)

```
Chọn môn ─┬─ Tiếng Anh      (app hiện có, giữ 3 tab)
          ├─ Toán ─┬─ Thử thách   trộn 20 câu, hoặc chọn 1 trong 7 mảng
          │        ├─ Sách        chọn bài theo chủ đề, Kì 1 | Kì 2
          │        ├─ Ôn tập      11 dạng
          │        └─ Thi thử     3 đề giữa kì, 8 đề cuối kì → Thi hoặc Luyện
          └─ Tiếng Việt    "Sắp có"
Góc Ba Mẹ và túi sao: vào được từ màn chọn môn và trang chủ Toán
```

Trang chủ Toán là một mặt bàn hai khu: **Thử thách** (khu lớn) và **Bài trên lớp** (Sách, Ôn tập, Thi thử). Không dùng tab đáy.

Đã cân nhắc và không chọn:
- Dùng 3 tab như Tiếng Anh, thêm tab Thử thách: phần Mây dùng chính bị ngang hàng với các tab khác.
- Đi theo từng bài (mỗi bài có sách, luyện, thi): phụ thuộc phần Sách là phần xa xong nhất, và Thử thách không có chỗ.

### Hành vi

| Việc | Quyết định |
|---|---|
| Mở trang chính | Luôn hiện màn chọn môn. Bé Mây ngồi trên môn học gần nhất, các ô không đổi chỗ |
| Tải lại trang, đánh dấu trang | Ở nguyên trong môn, vì mỗi môn có địa chỉ riêng |
| Link `?ten=` | Mặc định vào màn chọn môn. Ba mẹ chọn được link vào thẳng một môn |
| Phần nâng cao | Mặc định **tắt**. Bật ở Góc Ba Mẹ hoặc mở link có `nangcao=1`. Tắt thì trang Toán chỉ còn ba vật, xếp to ra |
| Lọc TIMO / Math for Kindergarten | Ở Góc Ba Mẹ, mục Toán, như mockup |
| Học kỳ 2 | Sách mở ở Bài 21. Ôn tập ghi "Ôn lại kì 1", Thi thử vẫn là đề kì 1, cho tới khi có bộ kì 2 |
| Nút về | Bé Mây ở góc trái: về chọn môn. Mũi tên: về trang chủ của môn |

Không dựa vào tên để bật phần nâng cao: `childName` mặc định là "Mây" nên ai mở trang cũng mang tên đó. Tắt chỉ là **ẩn**, không phải khóa: trang công khai, ai biết địa chỉ `thu-thach.html` vẫn mở được.

### Cách nhìn

- Màu theo môn: Tiếng Anh xanh lá, Toán xanh dương `#1a78bf`, Tiếng Việt hồng mận `#a83a6c` (hai màu sau lấy từ mockup sách đã duyệt). Nút chính màu vàng `#ffc83d`.
- Mỗi ô là một hình vẽ SVG cùng một nhãn ngắn, không có câu mô tả.
- Chấm dưới mỗi mảng Thử thách: mỗi chấm là một dạng, xanh là đã từng làm đúng (từ `stats[id].right`). Thay bảng "Độ phủ kiến thức" ở phía bé.
- Bố cục theo bề rộng thật bằng CSS, không đoán thiết bị bằng JS. Mốc 900px và 700px như mockup.

## 2. Thống nhất giữa các phần

### Cách chấm (đề xuất)

| Chế độ | Sai lần 1 | Sai lần 2 |
|---|---|---|
| Luyện (Ôn tập, Thử thách) | Gợi ý, làm lại | Hiện đáp án, bé tự bấm "Xem cách làm" |
| Thi | Không báo, làm hết rồi chấm điểm 10 | |
| Sách | Hình tự đếm lại phần sai, làm lại tới khi đúng | |
| Tiếng Anh | Giữ nguyên | |

Còn thiếu: Ôn tập chưa có gợi ý ở lần sai đầu, và lời giải chỉ có chữ. Khi các khối hình của Sách xong thì dùng lại cho Ôn tập, làm trước các dạng đếm, gộp, tách, cộng, trừ.

2 bộ `toan-nc-*` ("Thử thách thêm") trùng với Thử thách: không hiện ở trang Toán, giữ nguyên trong dữ liệu.

### Dữ liệu dùng chung

Dùng `hoc_cung_may_v1` đang có làm hồ sơ chung, chỉ thêm trường nên tiến độ cũ không mất.

| Dữ liệu | Ở đâu |
|---|---|
| Tên, học kỳ, sao, sticker | `hoc_cung_may_v1`, như hiện nay, dùng chung mọi môn |
| Môn gần nhất | thêm `settings.lastSubject` |
| Bật nâng cao | thêm `settings.advancedMath`, mặc định `false` |
| Bài Toán đang học | thêm `settings.mathLesson`, thay `hcm_bo_sung_v1.bai.toan`; Sách và Ôn tập cùng đọc |
| Điểm đề, bộ ôn | giữ `hcm_bo_sung_v1` |
| Kết quả Thử thách, nguồn đang lọc | giữ `hcm_thuthach_v1` |
| Được xem cách làm | giữ `hcm_thuthach_giai` |
| Bài sách đã xong | khóa mới `hcm_sach_v1` |

- Máy đã có `hcm_thuthach_v1` thì lần đầu tự bật `advancedMath`.
- "Xóa dữ liệu học tập" hiện chỉ xóa `hoc_cung_may_v1`. Phải xóa cả ba khóa `hcm_bo_sung_v1`, `hcm_thuthach_v1`, `hcm_sach_v1`, nhưng giữ các lựa chọn của ba mẹ.
- `studyUiMode`, `uiLayout`, từ vựng vẫn là riêng của Tiếng Anh.

### Sao và sticker (đề xuất)

- Một túi sao cho mọi môn. Toán: 1 sao cho mỗi câu đúng **ngay lần đầu**.
- Sổ sticker một quyển: trang Chung (5 sticker mốc sao và lượt đầu đang có), trang Tiếng Anh (7 sticker còn lại), trang Toán (sticker mới).
- Sticker đã mở không bị khóa lại.
- Thử thách đang hiện "⭐ Xong!" cả khi bé làm sai rồi xem giải. Khi sao là điểm chung thì nên đổi thành dấu ✓, để bé không hiểu là được cộng sao. Người dùng đã ưng chi tiết này, **hỏi lại trước khi đổi**.

### Giọng đọc

Tiếng Việt dùng giọng tạo sẵn Mỹ Duyên, không dùng giọng của máy. Ôn tập và Thử thách chưa có tiếng. Thử thách tự sinh số nên phải ghép từ câu mẫu và số đọc rời. Việc này không chặn bản đầu, nhưng trước khi có tiếng thì người lớn phải đọc đề giúp bé.

## 3. Các file trong app

| Địa chỉ | Là gì | Thay đổi |
|---|---|---|
| `index.html` | Chọn môn | Mới. Nhận `?ten=`, `?nangcao=1` |
| `tieng-anh.html` | App Tiếng Anh | `index.html` cũ đổi tên, thêm nút về chọn môn |
| `toan.html` | Trang chủ Toán, danh sách bài, dạng, đề | Mới |
| `thu-thach.html` | Làm Thử thách | Thêm `?mang=` để vào thẳng; nút về trỏ sang `toan.html` |
| `on-tap.html` | Làm bộ ôn, đề | Thêm `?bo=` và `?kieu=thi\|luyen` để vào thẳng, xong về `toan.html`. Mở không tham số thì vẫn có danh sách hai môn |
| `sach.html` | Sách bấm được | Mới, làm sau |
| `ba-me.html` | Góc Ba Mẹ chung | Mới; mục Tiếng Anh dời từ app cũ |
| `tieng-viet.html` | Trang chủ Tiếng Việt | Mới, hiện có Ôn tập và Thi thử kì 1 |
| `js/bai-lop.js` | Ôn tập, Thi thử | Dùng chung cho Toán và Tiếng Việt |
| `sticker.html` | Sổ Sticker chung | Mới, bốn phần: Chung, Tiếng Anh, Toán, Tiếng Việt |
| `js/storage.js` | Hồ sơ chung | Giữ tên file. Chạy được khi không có `js/data.js`, nên không cần tách `js/ho-so.js` như dự tính |
| `js/chung.js` | Danh sách sticker, pháo giấy, báo sticker mới | Tách từ `js/app.js`, `js/data.js` |
| `js/hinh.js`, `giao-dien.css` | Hình và giao diện trang mới | Lấy từ mockup |

Chỗ dễ vỡ khi đổi `index.html`:
- Link cũ `?ui=tab`, `?ui=classic` phải chuyển tiếp sang `tieng-anh.html`.
- `buildShareUrl` trong `js/app.js` lấy địa chỉ trang hiện tại; sau khi đổi tên sẽ ra link `tieng-anh.html`, cần sửa theo lựa chọn "Link mở vào".
- `js/storage.js` cần `HCM.DATA` ở phần từ vựng. Trang chọn môn và Toán không nên tải `data.js`, nên phải tách phần hồ sơ. Hàm chọn học kỳ mặc định (`getDefaultSemesterId`) cũng đang nằm trong `data.js`.
- Mở trực tiếp bằng `file://` vẫn phải chạy, nên dùng thẻ `<script>` thường, không dùng `fetch` hay module.

## 4. Kế hoạch gộp

### Tình trạng (thử gộp ngày 2027-01-02, không ghi gì)

| Nhánh | So với `main` | Đụng nhau |
|---|---|---|
| `claude/happy-robinson-4e0bc0` (Thử thách) | 1 commit | Không |
| `claude/gracious-herschel-8d09dc` (Ôn và thi) | 5 commit | Không. Cùng sửa `index.html` với nhánh trên, khác chỗ |
| `claude/busy-fermi-8edc98` (Sách) | Chậm hơn `main` 1 commit, **toàn bộ việc chưa commit** | Chỉ sửa `docs/README.md`, còn lại là file mới |

### Cần quyết trước khi đẩy nhánh Sách

Repo công khai, và GitHub Pages phục vụ cả thư mục `docs/`. Hai phần này **chưa nên lên GitHub**:
- `docs/noi-dung-sgk/` (khoảng 210 KB): bản tóm lược từng bài của bốn cuốn SGK, kể cả mục lục. Không chép nguyên văn bài đọc, nhưng rất sát sách.
- Các truyện trong `noi-dung/tieng-viet-1-tap-1.txt` ghi `nguon: sách`: cốt truyện lấy từ sách, tài liệu bàn giao cũng ghi là cần hỏi về bản quyền.

**Người dùng chốt 2027-01-02: chỉ giữ ở máy.** Bản đầu không cần tới chúng. Commit rồi mới xóa thì vẫn còn trong lịch sử, nên phải loại ra **trước** khi commit vào nhánh sẽ đẩy.

### Các bước

Làm trên nhánh `claude/cranky-grothendieck-02bfbb`, tách từ `main`. Mỗi bước là một commit chạy được.

**Đợt 1: đưa Toán lên, chưa có Sách**
1. Gộp nhánh Thử thách, rồi nhánh Ôn và thi.
   *Xong khi:* `node tools/kiem_thu_thach.js` và `python3 tools/soan_bo_sung.py` đều qua, Tiếng Anh vẫn chạy.
2. Tách hồ sơ chung, thêm các trường mới, sửa nút xóa dữ liệu.
   *Xong khi:* máy có dữ liệu cũ vẫn còn đủ sao, sticker, từ đã quen.
3. Đổi `index.html` cũ thành `tieng-anh.html`, dựng màn chọn môn, chuyển tiếp link cũ.
   *Xong khi:* `?ten=Sóc`, `?ui=classic` và mở bằng `file://` đều đúng.
4. Dựng `toan.html` theo mockup; nối Thử thách, Ôn tập, Thi thử; gỡ hai lối vào tạm (ở Góc Ba Mẹ và tab Ôn & Thi).
   *Xong khi:* đủ 7 mảng, 11 dạng, 11 đề mở đúng chỗ và quay về đúng chỗ.
5. Góc Ba Mẹ chung, gồm link chia sẻ.
6. Sao chung và trang sticker Toán.

   Bước 1–6 đã xong. Đã kiểm trên trình duyệt máy tính: dữ liệu cũ, link cũ, cả luồng Toán, xóa dữ liệu, 7 cỡ màn.
7. Thử trên iPad và điện thoại thật, cho Mây dùng. Người dùng đồng ý rồi mới gộp vào `main`.

Trong đợt 1, ô Sách phải xử lý vì chưa có bài nào. **Đề xuất:** ẩn ô Sách, để Ôn tập và Thi thử chiếm chỗ.

**Đợt 2: Sách, mở dần từng bài**
1. Người dùng duyệt nội dung Toán trong `noi-dung/`.
2. Phiên đang giữ nhánh Sách commit phần được phép đưa lên.
3. Dựng `sach.html` đọc từ dữ liệu, bắt đầu từ các khối đã có trong mockup (đếm, gộp, tách, nhà tách số).
4. Làm các bài học kỳ 2 trước hay đi từ Bài 1: **hỏi người dùng**. Mây đang ở học kỳ 2, còn khối tương tác đã có lại thuộc học kỳ 1.
5. Chỉ hiện bài đã xong; bài chưa xong thì không hiện.

**Việc riêng, không chặn hai đợt trên**
- Bộ ôn và đề Toán học kỳ 2.
- Giọng Mỹ Duyên cho Ôn tập và Thử thách.
- Lời giải bằng hình cho Ôn tập.
- Thêm dạng TIMO: hiện 10 dạng, 5 trong 7 mảng chỉ có một dạng. Math for Kindergarten có 13 dạng, không có dạng nào ở mảng Đếm và Lịch. 3 dạng thuộc cả hai nguồn.

## 5. Chưa kiểm chứng

- Mockup đã kiểm bố cục ở 9 cỡ màn hình trên trình duyệt máy tính, chưa thử iPad hay điện thoại thật.
- Chưa cho Mây dùng thử: chưa biết bé có nhận ra các hình, nhất là bàn tính (Ôn tập) và ô vuông (Đếm).

## 6. Cần người dùng trả lời

1. ~~`docs/noi-dung-sgk/` và các truyện lấy từ sách~~: đã chốt, chỉ giữ ở máy.
2. Đợt 1 ẩn ô Sách, được không? (đang làm theo đề xuất: ẩn)
3. Đổi "⭐ Xong!" thành ✓ khi bé làm sai rồi xem giải?
4. Sách làm từ Bài 1 hay từ Bài 21?

## 7. Thử thách Tiếng Việt (mockup v1, chờ duyệt)

Nghiên cứu: [`nghien-cuu-trang-nguyen-tieng-viet.md`](nghien-cuu-trang-nguyen-tieng-viet.md). Mockup: [`mockups/thu-thach-tieng-viet-v1/`](mockups/thu-thach-tieng-viet-v1/xem.html) (mở `xem.html` bằng Chrome).

- Trang chủ cùng khung với Toán: 7 mảng và nút trộn bên trái, bài trên lớp bên phải. Công tắc nâng cao riêng, mặc định tắt.
- Ba dạng chơi được: tiếng khác vần, xếp chữ thành từ, câu đố. Sai lần 1 được nhắc, sai lần 2 hiện đáp án, bé tự bấm "Xem cách làm".
- Cách giải bằng hình: tách âm đầu và vần rồi tô màu; ghép chữ theo âm đầu, vần; câu đố loại dần từng con vật sau mỗi ý.
- **Đã chốt sau mockup:** chỗ lớn nhất trên trang chủ Tiếng Việt là Bài hôm nay, Thử thách là ô nhỏ hơn bên cạnh. Mockup v1 đang đặt ngược lại, khi làm vào app thì đổi.
- Làm vào app sau phần bài trên lớp. Ôn tập và thi kì 1 được ưu tiên trước.

## 8. Giao diện làm bài trên lớp (áp dụng 2027-01-02)

Người dùng thấy phần Ôn tập, Thi thử sơ sài so với mockup Thử thách, nên làm lại theo cùng phong cách. Câu hỏi, cách chấm và cách lưu điểm giữ nguyên.

- **Màn làm bài** (`js/on-tap.js`, `on-tap.css`): màu theo môn, mười chấm tiến độ, thẻ to, nút và lời của Bé Mây luôn ở chân màn.
- **Luyện:** câu chọn một đáp án thì chạm là chấm. Dạng khác có nút ✓. Sai lần đầu thì phần đúng ở lại, phần sai trả về. **Thi:** chọn rồi bấm ▶, làm hết mới chấm.
- **Nối** có dây màu. **Xếp** có ô trống. Chỗ trống trong đề tự điền đáp án sau khi chấm.
- **Hình minh họa cách làm** do máy dựng, chỉ hiện khi khớp đáp án: đánh số từng vật khi đếm, viên bi cho phép cộng trừ và so sánh, cột cao thấp cho thứ tự số.
- **Trang Ôn tập:** khung đậm, ô ▶ mở bài nên làm tiếp (bài đang học, rồi bài chưa làm, rồi bài ít chấm nhất). Ba chấm theo điểm cao nhất: dưới 5, từ 5, từ 8.
