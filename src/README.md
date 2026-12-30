# Mã nguồn Xưởng đề Toán

`index.html`, `vat-li.html`, `hoa-hoc.html`, `sinh-hoc.html`, `khoa-hoc-tu-nhien.html`, thư mục `mon/` và `lop/` ở thư mục gốc được **ghép tự động** từ các file trong thư mục này. Không sửa trực tiếp; sửa file nguồn rồi chạy lại `build.sh`.

## Ghép trang

```bash
cd src
./build.sh        # tạo core*.js, ../index.html và trang từng môn, ../mon/*.js, ../lop/*.js, kiểm tra cú pháp
```

Cần Node.js (≥ 18), Python 3, gói `acorn` và `esbuild` (`npm install --no-save acorn esbuild`).

**Một trang cho mọi môn (12/2026).** `../tools/ghep-trang.js` dựng một khung chung từ `head.html`; ngân hàng câu hỏi từng môn ở `../mon/<toan|ly|hoa|sinh|khtn>.js`, giao diện và bộ máy ra đề ở `../mon/chung.js`. `mon-chon.js` (ngay sau phần đầu trang) quyết định môn: `?mon=` → trang riêng của môn → link Toán cũ → môn dùng lần trước → Toán, rồi trang chỉ tải file của môn đó. `mon-dung.js` chỉnh ô chọn lớp, phạm vi bài theo môn và mang lớp, kì, tên trường sang khi đổi môn. Thử bằng `node ../tools/thu-chon-mon.js`. Thêm môn mới: viết `../tools/ghep-<môn>.js`, thêm vào `MON` trong `ghep-trang.js` và thêm nút ở `#monBar` trong `head.html`.

**Tách theo lớp (12/2026).** Trang không chứa sẵn mọi dạng câu: `../tools/tach-lop.js` đọc `core.js`, đưa các lệnh đăng kí dạng của từng lớp sang `../lop/<lớp>.js` (1…12, `tn` = ôn thi tốt nghiệp), phần còn lại thành `core-chung.js`, ghép vào `../mon/toan.js`. Lúc mở trang, đoạn `lop-nap.js` tải sẵn lớp đang chọn (theo lựa chọn lần trước hoặc đường dẫn `?lam=1&g=…`, `?tuluyen=1`, `?moingay=…`); đổi lớp thì trang tải thêm (lớp 12 tải kèm 10, 11, `tn`). Các vòng lặp chỉnh dạng sau đăng kí (`core9les.js`, `core9ext.js`, `les-fix.js`, đầu `core-les.js`) không chạy trên trang mà kết quả của chúng được ghi thành bảng sửa ở cuối mỗi file lớp. Vì vậy dạng mới cứ viết như cũ trong `core*.js`; `node ../tools/kiem-tra-tach.js` kiểm tra đề, phiếu của bản tách giống hệt bản một file (`core.js`, các bộ kiểm tra khác vẫn dùng file này). Thư mục `../lop/` phải được commit cùng `index.html`.

## Đề ôn thi cuối học kì I (`../de-on-hk1/`)

Trang `de-on-hk1.html` do `sitegen.py` dựng từ `../de-on-hk1/ds.json`. Đề số 1, 2 lớp 6 – 9 soạn tay; các đề còn lại (10 đề mỗi lớp 1 – 12, lớp 12 thêm 3 đề theo ma trận Quỳnh Lưu 1 `ql1`) do `node ../tools/xuat-de-on.js [lớp,...]` xuất từ bộ sinh đề của trang (chạy sau `build.sh`): in PDF đề và đáp án, tải Word, đóng gói `Toan<lớp>_HK1_tron-bo.zip` (mọi đề của lớp, PDF và Word), ghi lại `ds.json`. Thư mục chỉ giữ PDF từng đề và file nén; Word chỉ nằm trong file nén. Mã đề, độ khó cố định trong công cụ (`DF`, `MA`) nên chạy lại cho đúng các đề cũ trừ khi dạng câu đổi. Mỗi lần chạy thêm khoảng 30 MB vào lịch sử git, chỉ chạy khi cần làm mới bộ đề.

Lớp 10 – 12 của hai bộ học kì I, học kì II (26/12/2026): đề giữ câu và mức độ như lần phát hành đầu (`DE_BO.cu` trong `core3.js`), chỉ câu trả lời ngắn có đáp số dài quá 4 ô hoặc số liệu vô lí được thay; vì vậy tỉ lệ mức độ của bộ này khác đề mới ra trên trang (Chuẩn 40 – 30 – 30). Chỉ các đề có câu thay mới có file mới.

Hai trang đề ôn học kì chỉ hiện đề của lớp đang chọn ở ô “Chọn lớp” (`chon_lop`, `LOP_JS`, `LOP_CSS` trong `sitegen.py`); link `#lop-9` mở thẳng lớp 9, `#cau-truc` mở phần cấu trúc đề. HTML vẫn chứa đủ 12 lớp, tắt JavaScript thì hiện hết.

Trang đề tốt nghiệp và đề vào lớp 10 dùng chung khung `trang_bo` (`sitegen.py`): đầu trang có hai nút tải cả bộ, ô chọn mở từng mức đề hoặc phần đọc đề trên trang; link `#muc-chuan`, `#xem-de`, `#cau-5` mở đúng phần, `#cau-truc` mở phần cấu trúc đề.

Trang bán phiếu làm cùng kiểu: ô “Chọn bộ phiếu” chỉ hiện bộ đang chọn. Dữ liệu từng bộ nằm trong `BAN_BO` (`sitegen.py`), khung một bộ dựng ở `_bo_sec`; link `#toan-9` (và link cũ `#gia`) mở thẳng bộ Toán 9, `#cach-mua` tới phần Cách mua.

## Đề đọc ngay trên trang (`de-xem/`)

Mười hai trang `de-thi-hoc-ki-2-toan-<lớp>.html` (mỗi lớp một trang, cho người tìm trên Google), mục “Đọc ngay” ở `de-on-tn.html`, `de-on-vao-10.html` do `sitegen.py` dựng (`de_xem`, `_hk2_lop`) từ `de-xem/<bộ>.json`. Dữ liệu do `node ../tools/xuat-de-xem.js [bộ,...]` xuất: lấy một đề mức Chuẩn trong bộ đề tải sẵn, in lại rồi so từng chữ với file PDF đang đăng, không khớp thì không ghi. **Xuất lại hoặc sửa một bộ đề PDF thì chạy lại công cụ này cho bộ đó.** Kiểm tra: `node ../tools/thu-de-doc.js`.

Lời mời xem bộ phiếu sau khi tải: `GC_ON` trong `sitegen.py` (trang đề ôn) và cuối `site.js` (trang tạo đề); thêm bộ phiếu cho lớp mới thì thêm vào `MOI_BO` và `BO`.

## Đề ôn thi cuối học kì II (`../de-on-hk2/`)

Trang `de-on-hk2.html` do `sitegen.py` dựng từ `../de-on-hk2/ds.json`: 10 đề mỗi lớp 1 – 12 (3 Cơ bản, 5 Chuẩn, 2 Nâng cao; lớp 1 – 5 theo khung đề tiểu học `TH_DE`, lớp 6 – 9 cấu trúc `chuan`, lớp 10 – 12 `tn`), xuất bằng `node ../tools/xuat-de-on-hk2.js [lớp,...]` (sau `build.sh`) theo chế độ bộ đề `DE_BO` như học kì I. Tên file `Toan<lớp>_HK2_De<n>.pdf`, file nén `Toan<lớp>_HK2_tron-bo.zip`. Mỗi lớp 76 – 144 dạng khác nhau trên 10 đề, một dạng có mặt tối đa 3 – 7 đề.

## Đề ôn thi tốt nghiệp THPT (`../de-on-tn/`)

Trang `de-on-tn.html` do `sitegen.py` dựng từ `../de-on-tn/ds.json`: 15 đề `12tn` (mã 101, 130, 302, 403 Cơ bản; 235, 339, 190, 298, 126, 467, 390, 620 Chuẩn; 472, 418, 275 Nâng cao), chọn để ít trùng dạng (228 dạng khác nhau, không câu nào trùng nguyên văn). Đề xuất bằng Playwright từ trang tạo đề, đầu đề đổi thành "BỘ 15 ĐỀ ÔN THI / TỐT NGHIỆP THPT 2027", "ĐỀ SỐ n". Thư mục có PDF từng đề và đáp án, sách ghép `Bo-15-de-on-thi-TN-THPT-2027.pdf` (bìa, mục lục, 15 đề, lời giải, bảng đáp án nhanh, bảng theo dõi điểm; số trang ghi ở `TN_TRANG_SACH` trong `sitegen.py`) và `Toan12_TN_tron-bo.zip` (PDF và Word). Công cụ xuất và ghép sách nằm ngoài repo.

## Đề ôn thi vào lớp 10 (`../de-on-vao-10/`)

Trang `de-on-vao-10.html` do `sitegen.py` dựng từ `../de-on-vao-10/ds.json`: 15 đề `9tn`, cấu trúc `tn37` (12 câu nhiều lựa chọn 3 đ + tự luận 7 đ: câu 13 – 17 mỗi câu 1 đ, câu 18 hình học 2 đ; 120 phút), mã 100, 329, 467, 403 Cơ bản; 166, 153, 865, 795, 730, 538, 397, 815 Chuẩn; 880, 355, 724 Nâng cao, chọn để ít trùng dạng (113 dạng khác nhau, không câu nào trùng nguyên văn). Đề xuất bằng Playwright, đầu đề đổi thành "BỘ 15 ĐỀ ÔN THI / VÀO LỚP 10 NĂM 2027", "ĐỀ SỐ n". Thư mục có PDF từng đề và đáp án, sách ghép `Bo-15-de-on-thi-vao-10-2027.pdf` (số trang ghi ở `V10_TRANG_SACH` trong `sitegen.py`) và `Toan9_V10_tron-bo.zip` (PDF và Word). Công cụ xuất và ghép sách nằm ngoài repo. Đề xuất từ mã nguồn ở commit 2bd7b1b (21/12/2026); sau đó lớp 9 có thêm dạng câu nên cùng mã đề trên trang bây giờ ra câu khác, muốn xuất lại phải rà lại từng đề.

## Phiếu học Khoa học tự nhiên 7 (`../phieu-khtn-7/`)

Trang `phieu-khtn-7.html` do `sitegen.py` dựng từ danh sách `KHTN7`. Thư mục chỉ có PDF phiếu học sinh; bản dạy có đáp án KHÔNG đưa vào kho (kho công khai). Phiếu chưa so với SGK: khi đã so xong thì sửa `KHTN7_CHUA_SO`. Thêm phiếu: chép PDF vào thư mục, thêm một mục vào `KHTN7`.

## Các file nguồn

| File | Nội dung |
|---|---|
| `head.html` | Giao diện, CSS (in A4), bảng chọn |
| `ui.js` | Điều khiển giao diện, trang đề, trang đáp án, ma trận |
| `ly/ly-nen.js` | Trang Vật lí (`../vat-li.html`): tên bài, hàm viết số và biểu thức, hình (đồ thị, sóng dừng, đường sức, bản phẳng, mạch điện), cách khai báo dạng câu `LT/HD/NX/BT/DB/DEM/TA` (mô tả ở đầu file) |
| `ly/ly11a.js`, `ly/ly11b.js` | Vật lí 11 học kì I: Chương I Dao động (Bài 1 – 7), Chương II Sóng (Bài 8 – 15), mã dạng `l11-<bài>-…` |
| `ly/ly11c.js`, `ly/ly11d.js` | Vật lí 11 học kì II: Chương III Điện trường (Bài 16 – 21), Chương IV Dòng điện, mạch điện (Bài 22 – 26) |
| `ly/ly12a.js`, `ly/ly12b.js` | Vật lí 12 học kì I: Chương I Vật lí nhiệt (Bài 1 – 7), Chương II Khí lí tưởng (Bài 8 – 13), mã dạng `l12-<bài>-…`; hậu tố bắt đầu bằng `tn` là câu về thí nghiệm, thực hành (năng lực TH trong ma trận) |
| `ly/ly12c.js`, `ly/ly12d.js` | Vật lí 12 học kì II: Chương III Từ trường (Bài 14 – 20), Chương IV Vật lí hạt nhân (Bài 21 – 25) |
| `ly/ly10a.js`, `ly/ly10b.js`, `ly/ly10c.js` | Vật lí 10 học kì I: Chương I Mở đầu (Bài 1 – 3), Chương II Động học (Bài 4 – 12), Chương III Động lực học (Bài 13 – 20), mã dạng `l10-<bài>-…`; ghép sau các file lớp 11, 12 để dùng chung kí hiệu |
| `ly/ly10d.js`, `ly/ly10e.js` | Vật lí 10 học kì II: Bài 21, 22, Chương IV Năng lượng (Bài 23 – 27), Chương V Động lượng (Bài 28 – 30), Chương VI Chuyển động tròn đều (Bài 31, 32), Chương VII Biến dạng, áp suất chất lỏng (Bài 33, 34) |
| `ly/ly6a.js` … `ly/ly6e.js` | Phần Vật lí của Khoa học tự nhiên 6: Chương I Mở đầu (`a`, `b`, Bài 1 – 8), Chương VIII Lực trong đời sống (`c`, Bài 40 – 45), Chương IX Năng lượng (`d`, Bài 46 – 51), Chương X Trái Đất và bầu trời (`e`, Bài 52 – 55), mã dạng `l6-<bài>-…` |
| `ly/ly7a.js` … `ly/ly7d.js` | Phần Vật lí của Khoa học tự nhiên 7: Bài 1, Chương III Tốc độ (`a`, Bài 8 – 11), Chương IV Âm thanh (`b`, Bài 12 – 14), Chương V Ánh sáng (`c`, Bài 15 – 17), Chương VI Từ (`d`, Bài 18 – 20), mã dạng `l7-<bài>-…` |
| `ly/ly8a.js` … `ly/ly8e.js` | Phần Vật lí của Khoa học tự nhiên 8: Bài 1, Chương III Khối lượng riêng và áp suất (`a`, `b`, Bài 13 – 17), Chương IV Tác dụng làm quay của lực (`c`, Bài 18, 19), Chương V Điện (`d`, Bài 20 – 25), Chương VI Nhiệt (`e`, Bài 26 – 29), mã dạng `l8-<bài>-…`; khoá đề lớp 8 không có số lớp (`gk1`, `ck1`, `gk2`, `ck2`), khung có `d11:true` để dùng thang độ khó của môn Lí |
| `ly/ly9a.js` … `ly/ly9e.js` | Phần Vật lí của Khoa học tự nhiên 9: mở đầu, Chương I Năng lượng cơ học (`a`, Bài 1 – 4), Chương II Ánh sáng (`b`, `c`, Bài 5 – 10), Chương III Điện (`d`, Bài 11 – 13), Chương IV Điện từ, Chương V Năng lượng với cuộc sống (`e`, Bài 14 – 17), mã dạng `l9-<bài>-…`; tên môn in trên đề khai báo ở `monLop` trong `ghep-ly.js` |
| `ly/ly10f.js`, `ly/ly11e.js`, `ly/ly12e.js` | Dạng bù sau lần rà soát 12/2026: vật nổi, tàu lượn (`hinhTau`), con lắc, kim đồng hồ; mạch hai nhánh song song (`hinhNhanh`); đổi thang nhiệt độ, viên đạn nóng lên, kì nén động cơ diesel |
| `ly/ly-khung.js`, `ly/ly-yccd.js` | Khung đề Vật lí (`gk1`, `ck1`, `gk2`, `ck2` của lớp 6, 7, 9, 10, 11, 12, kiểu thi tốt nghiệp 18 + 4 + 6) và yêu cầu cần đạt theo bài |
| `../tools/ghep-ly.js` | Ghép trang Vật lí: lấy phần hàm chung của `core1.js`, `core2.js`, `core3.js`, `core9ws.js` (bỏ dạng Toán), thêm `ly/`. Ra `core-ly.js` và `../mon/ly.js`. Các bộ kiểm tra dùng cho Vật lí bằng biến môi trường `CORE=core-ly.js`. File dùng chung (`ui.js`, `mx.js`, `docx.js`, `online.js`, `site.js`) đọc khác biệt giữa hai môn ở `MON` (đầu `mx.js`) |
| `mon-nen.js`, `../tools/ghep-mon.js` | Phần dùng chung của trang Vật lí và Hoá học: cách khai báo dạng câu `LT/DEM/CH/PL/NX/BT/DB/TA` (mô tả ở đầu file), viết số, sinh phương án nhiễu; và cách ghép một trang môn. Các file `ghep-<môn>.js` do `ghep-trang.js` gọi |
| `hoa/hoa-nen.js` | Trang Hoá học (`../hoa-hoc.html`): tên bài, viết công thức và phương trình (`H2SO4`, `SO4^2-`, `->{t°}`), nguyên tử khối, hình (sơ đồ enthalpy, ô orbital, biểu đồ cột, đồ thị nồng độ, vòng benzene, pin Galvani) |
| `hoa/hoa6*.js`, `hoa/hoa7*.js`, `hoa/hoa8*.js` | Phần Hoá học của Khoa học tự nhiên 6 (Bài 9 – 17), 7 (Bài 2 – 7), 8 (Bài 1 – 12), mã dạng `h<lớp>-<bài>-…`; lớp 6, 7 chỉ có đề học kì I; khoá đề lớp 8 không có số lớp (`gk1` … `ck2`) |
| `hoa/hoa9*.js`, `hoa/hoa10*.js`, `hoa/hoa11*.js`, `hoa/hoa12*.js` | Dạng câu phần Hoá học của Khoa học tự nhiên 9 (Bài 18 – 35), Hoá học 10 (Bài 1 – 23), 11 (Bài 1 – 25), 12 (Bài 1 – 30), mã dạng `h<lớp>-<bài>-…`; hậu tố bắt đầu bằng `tn` là câu về thí nghiệm. Bài ôn tập lấy câu của các bài trong chương |
| `hoa/hoa8f.js`, `hoa/hoa10d.js`, `hoa/hoa11d.js`, `hoa/hoa12e.js` | Dạng bù sau lần rà soát 12/2026: Hoá 10 có công thức Lewis (`hinhLewis`), đồ thị nồng độ, bộ dụng cụ điều chế Cl2 (`hinhCl`), thêm tự luận; Hoá 8, 11, 12 mỗi lớp vài dạng |
| `mon-pham-vi.js`, `../tools/kiem-tra-pham-vi.js` | Trang Vật lí, Hoá học: đề theo phạm vi bài tự chọn (từ Bài a đến Bài b). Mỗi phạm vi là một mã kì riêng, ví dụ `11gk1@1-6`; trong link ghi `bk=1-6`. Bộ kiểm tra chạy với `CORE=core-ly.js`, `CORE=core-hoa.js` hoặc `CORE=core-sinh.js` |
| `hoa/hoa-khung.js`, `hoa/hoa-yccd.js` | Khung đề Hoá học (`6gk1` … `12ck2`) và yêu cầu cần đạt theo bài |
| `../tools/kiem-tra-hoa.js` | Kiểm tra riêng cho Hoá: phương trình cân bằng nguyên tố và điện tích (phương trình viết bằng `-->` thì bỏ qua), số dạng tối thiểu mỗi bài. Các bộ kiểm tra chung chạy với `CORE=core-hoa.js` |
| `sinh/sinh-nen.js`, `sinh/sinh6*.js` … `sinh/sinh9*.js`, `sinh/sinh-yccd.js` | Phần Sinh học của Khoa học tự nhiên 6 (Bài 18 – 39), 7 (Bài 21 – 42), 8 (Bài 30 – 47), 9 (Bài 36 – 51): dạng câu mã `s<lớp>-<bài>-…`, cách khai báo như `mon-nen.js`, và yêu cầu cần đạt. Dùng ở cả trang Khoa học tự nhiên và trang Sinh học |
| `sinh/sinh10*.js`, `sinh/sinh11*.js`, `sinh/sinh12*.js` | Dạng câu Sinh học 10 (Bài 1 – 26), 11 (Bài 1 – 29), 12 (Bài 1 – 35), mã dạng `s<lớp>-<bài>-…`; cách đặt hậu tố ghi ở đầu `sinh10b.js`. Viết theo SGK Kết nối tri thức, chưa có giáo viên Sinh duyệt |
| `sinh/sinh-bai.js`, `sinh/sinh-hinh.js` | Tên bài, nhóm bài theo chương lớp 6 – 12; hình: phả hệ, đồ thị, biểu đồ cột, lưới thức ăn, bảng số liệu, điện thế hoạt động |
| `sinh/sinh-khung.js`, `sinh/sinh-yccd2.js` | Khung đề Sinh học (`6gk1` … `12ck2`), khung đề ôn tốt nghiệp 12, yêu cầu cần đạt lớp 10 – 12 |
| `../tools/ghep-sinh.js`, `../tools/thu-sinh-hoc.js` | Ghép trang Sinh học (`core-sinh.js`, `../mon/sinh.js`) và thử qua trình duyệt |
| `khtn/khtn-nen.js`, `khtn/khtn-khung.js`, `khtn/khtn-ui.js` | Trang Khoa học tự nhiên 6 – 9 (`../khoa-hoc-tu-nhien.html`): bài nào thuộc phân môn nào (`khPM`), phạm vi từng kì khi dạy song song, nối tiếp (`KH_KI`), chia số câu và điểm theo số bài của mỗi phân môn (`pvBp`), cấu trúc `ds3`, ô “Phạm vi bài”. Mã phạm vi: `L8-14.H1-4.S21-33` |
| `../tools/ghep-khtn.js` | Ghép trang Khoa học tự nhiên từ `ly/`, `hoa/` (lớp 6 – 9) và `sinh/`; ra `core-khtn.js`. Mỗi phân môn nằm trong một hàm riêng nên tên trùng nhau không va chạm; kí hiệu Lí, Hoá khai báo ở file lớp 10 – 12 được tự kéo sang |
| `../tools/kiem-tra-khtn.js`, `../tools/thu-khtn.js` | `kiem-tra-khtn.js [N] [lớp]`: đề ở mọi phạm vi có đúng bài, đủ điểm, điểm mỗi phân môn sát tỉ lệ số bài; phiếu từng bài. `thu-khtn.js [lớp]`: thử giao diện, in, Word, làm online |
| `core1.js`, `core2.js` | Hàm dùng chung (số, đa thức, định dạng), Toán 8 học kì I |
| `core11*.js` | Toán 11 (`core11k.js`: câu vận dụng cao bổ sung) |
| `core12a.js` … `core12e.js` | Toán 12 học kì I (a: Bài 1–2 và hàm vẽ đồ thị, bảng biến thiên; b: Bài 3–5; c: Chương II vectơ, toạ độ; d: Chương III; e: dạng bổ sung) |
| `core12l.js` | Dạng cho đề theo ma trận của Trường THPT Quỳnh Lưu 1 (Toán 12 cuối học kì I, `SCHOOL_MX.ql1` trong `core3.js`, 12/2026): 13 câu đúng/sai có mức độ từng ý (`lvs`, ví dụ a, b Biết – c Hiểu – d Vận dụng), chỉ dùng trong đề theo ma trận trường (`mxo`); 5 câu trả lời ngắn dùng chung (Hiểu chương III; vận dụng thực tế chương II: flycam, công của lực, cáp treo camera, gắn `mh` – mô hình hoá). Ma trận trường kiểu mới ghi mỗi câu `{ch, les, lv, nl}`, câu đúng/sai `{ch, les, lvs, nls}`; `phan: true` đánh số lại từ câu 1 ở mỗi phần như đề tốt nghiệp. Thêm ma trận trường khác: thêm một mục vào `SCHOOL_MX` và một dòng `STRUCTS.<mã>`, chạy `node ../tools/kiem-tra-ma-tran-truong.js`. |
| `core09i.js` | Toán 9: 16 bài hình học hoàn chỉnh một hình, ba ý a, b, c (2 điểm: 0,75 + 0,75 + 0,5) như phần hình trong đề vào 10: hai tiếp tuyến; hai đường cao và tứ giác nội tiếp; đường kính và tiếp tuyến; tiếp tuyến và cát tuyến; nửa đường tròn với Ax, By; đường tròn đường kính là đường cao; đường kính vuông góc với dây; tia phân giác và điểm chính giữa cung (DB = DI); đường tròn đường kính cạnh góc vuông; hình vuông (∠AHD = 45°); trực tâm và hình bình hành BHCK; OA = 2R, tam giác đều, diện tích phần giới hạn; hai cát tuyến; tam giác cân nội tiếp; đường tròn đường kính MC; tam giác đều nội tiếp (MA = MB + MC). Vai trò `geo3`, chỉ đề ôn thi vào 10 dùng; hình vẽ ở hướng dẫn chấm. |
| `v10.js` | Đề ôn thi vào lớp 10 (lớp 9, chọn "Ôn thi vào 10"). Mục Cấu trúc đề chọn được: 100% tự luận 6 bài (file này); hoặc các cấu trúc có trắc nghiệm như các tỉnh năm 2026 (Khánh Hòa 12+2+4+3, Hải Phòng 12+4+6, Quảng Ninh 12 + 7 tự luận, Cần Thơ 20+2+4) dùng khung `BLUEPRINT['9tn']` (cả năm lớp 9) trong core3.js. |
| `yccd9.js` | Yêu cầu cần đạt Toán 9 theo từng bài (32 bài, mỗi bài ba mức Biết / Hiểu / Vận dụng), dựa trên yêu cầu cần đạt lớp 9 của Chương trình môn Toán 2018; dùng cho cột Yêu cầu cần đạt của bản đặc tả. |
| `mx.js` | Thẻ "Ma trận": ma trận và bản đặc tả đề kiểm tra theo mẫu Phụ lục Công văn 7991/BGDĐT-GDTrH (17/12/2024): chương → bài học, 4 dạng câu × 3 mức Biết/Hiểu/Vận dụng, số câu kèm số thứ tự câu, tổng điểm và tỉ lệ; in khổ ngang và tải Word khổ ngang (bảng có ô gộp). |
| `bai_7991.py` | Bài viết `../ma-tran-dac-ta-7991.html` (ma trận, bản đặc tả theo Công văn 7991, ví dụ Toán 8). `sitegen.py` gọi file này. Các câu của đề ví dụ khai báo ở `CAU`; ma trận, bản đặc tả, bảng điểm tính từ đó, tổng lệch khung thì dừng dựng trang. |
| `minify.mjs` | Bước cuối của build.sh: nén mã JavaScript trong ../index.html (bỏ chú thích, khoảng trắng, đổi tên biến cục bộ) bằng esbuild, thêm dòng bản quyền. Tên hàm cấp ngoài giữ nguyên nên các bộ kiểm tra vẫn chạy. |
| `site.js` | Nút "Báo lỗi đề này" và link nhỏ "Báo lỗi câu này" cạnh từng câu (hiện khi rê chuột, không in, không vào Word; gửi thêm số câu, mã đề của câu và mã dạng) qua Google Form (tự điền hoặc chép sẵn lớp, kì, độ khó, mã đề, cấu trúc) và thống kê lượt in, tải Word bằng GoatCounter (không dùng cookie). Chỉ bật khi điền `SITE_CFG` ở đầu file. |
| `core09h.js` | Toán 9: bổ sung dạng câu cho các bài còn ít dạng (Bài 5, 7, 10, 13, 14, 15, 17, 21, 22, 23, 24, 28, 30, 32), để mỗi bài có ít nhất 8 dạng và đủ cả 4 loại câu. |
| `core09g.js` | Hình vẽ lớp 9: `fig9()` (điểm, đoạn, đường tròn, cung, góc vuông, cung đánh dấu góc, elip cho hình khối) và các hình dùng sẵn: tam giác vuông, góc nội tiếp, tiếp tuyến, dây cung, tứ giác nội tiếp, cột – bóng nắng, tháp quan sát hai lần, hình trụ, nón, cầu, kem ốc quế, parabol y = ax². Thêm dạng đọc đồ thị `k9-18-graph`, `t9-18-graph`. |
| `core09d.js` … `core09f.js` | Toán 9 học kì II (d: Chương VI hàm số y = ax², phương trình bậc hai, Viète, bài toán lập phương trình; e: Chương VII tần số, tần số tương đối, ghép nhóm và Chương VIII phép thử, xác suất; f: Chương IX góc nội tiếp, đường tròn ngoại tiếp – nội tiếp, tứ giác nội tiếp, đa giác đều và Chương X hình trụ, hình nón, hình cầu). Đề `9gk2` (Chương VI – VIII), `9ck2` (Chương VI – X) |
| `core06a.js`, `core06b.js` | Toán 6 học kì I (a: Chương I tập hợp các số tự nhiên, Chương II tính chia hết; b: Chương III số nguyên, Chương IV hình phẳng trong thực tiễn, Chương V tính đối xứng). Đề `6gk1` (Chương I – II), `6ck1` (Chương I – V) |
| `core06c.js`, `core06d.js` | Toán 6 học kì II (c: Chương VI phân số, Chương VII số thập phân; d: Chương VIII những hình hình học cơ bản, Chương IX dữ liệu và xác suất thực nghiệm, kèm hình đường thẳng – tia, góc, biểu đồ tranh, biểu đồ cột kép `bar2SVG`). Đề `6gk2` (Chương VI – VII), `6ck2` (Chương VI – IX) |
| `core09a.js` … `core09c.js` | Toán 9 học kì I (a: Chương I hệ hai phương trình bậc nhất hai ẩn, Chương II phương trình và bất phương trình bậc nhất một ẩn; b: Chương III căn bậc hai, căn bậc ba, Chương IV hệ thức lượng trong tam giác vuông, Chương V đường tròn; c: bổ sung dạng đúng/sai, trả lời ngắn, tự luận để mỗi vị trí câu có ít nhất 2 dạng). Đề `9gk1` (Chương I – III), `9ck1` (Chương I – V) |
| `core10a.js` … `core10c.js` | Toán 10 học kì I (a: Chương I mệnh đề, tập hợp và Chương II bất phương trình bậc nhất hai ẩn, hình miền nghiệm `hpFig()` gạch phần bỏ đi; b: Chương III hệ thức lượng, Chương IV vectơ; c: Chương V số đặc trưng của mẫu số liệu không ghép nhóm) |
| `core10d.js` … `core10f.js` | Toán 10 học kì II (d: Chương VI hàm số, hàm số bậc hai, dấu tam thức, phương trình chứa căn, bảng biến thiên `bbtQ10()`; e: Chương VII toạ độ phẳng: đường thẳng, đường tròn, ba đường conic; f: Chương VIII đại số tổ hợp, kí hiệu chỉnh hợp/tổ hợp `AH()`, `CH()`, và Chương IX xác suất cổ điển) |
| `core10i.js`, `core10j.js` | Toán 10, phiếu bài tập theo bài: dạng bổ sung theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức (i: Bài 1 – 12; j: Bài 13 – 27). Ghép sau `core8l.js` vì dùng các hàm của lớp 9, 10 (`ANG`, `lpSys`, `HEX10`…). |
| `core09p.js` | Toán 9, phiếu bài tập theo bài: 67 dạng bổ sung theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức cho các bài lặp dạng trên 15% (Bài 1, 2, 4, 7, 8, 10, 15, 19, 22, 23, 24, 30). Ghép sau `core10j.js` vì dùng `fth10`, `pctSet`, `GRP9`… |
| `core12i.js` | Dạng câu riêng cho đề ôn thi tốt nghiệp (`g:'tn'`): máy bay và ra-đa trong Oxyz, mô hình số lượng cá, tối ưu lợi nhuận, thể tích chiếc bát, khoảng cách trong phòng học, xếp sách, cấp số cộng. Đề `12tn` trong `core3.js` gom mẫu câu lớp 10, 11, 12 theo 10 chủ đề (`CHTN`, `TN_MIX`), đáp án trả lời ngắn tối đa 4 kí tự. Các dạng bám sát 22 câu của đề chính thức 2025 (mã 0101–0104: thuốc y′ = ky, vật chuyển động theo vectơ đơn vị, mật thư cấp số cộng, lợi nhuận vượt ngưỡng, bán hai thực đơn, khoảng cách AC – SD, xếp sách vào ngăn, chân đế chóp cụt khoét chỏm cầu) được ưu tiên ở từng vị trí Phần II, III qua `prefer`. Bảy câu xác suất vận dụng cao `tn-v-*` (Bayes chuyển bi, xét nghiệm hai lần, có điều kiện, cặp vợ chồng, số có 4 chữ số, trò chơi gieo xúc xắc, châu chấu nhảy) dùng cho câu cuối Phần III (mức Chuẩn) và hai câu cuối (mức Nâng cao). Phiếu ôn thi theo chuyên đề (lớp 12, mục 101 – 112 trong danh sách bài): `tnWsPool()` trong `core9ws.js` |
| `core12f.js` … `core12h.js` | Toán 12 học kì II (f: Chương IV nguyên hàm, tích phân, kí hiệu tích phân `ig()`; g: Chương V toạ độ không gian; h: Chương VI xác suất có điều kiện và tự luận thực tiễn) |
| `core7*.js` | Toán 7 (`core7d.js`: dạng bổ sung theo bài tập SGK) |
| `core-ds.js` | Câu đúng sai lớp 7 |
| `core8a.js` … `core8i.js` | Toán 8 học kì II theo chương (a: VI, b: VII, c: VIII, d: IX, e: X); f–i: bổ sung, bài hình |
| `core8m.js`, `core8n.js` | Toán 8, phiếu bài tập theo bài: 127 dạng bổ sung theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức cho các bài lặp dạng trên 15% (m: học kì I, Bài 1, 2, 3, 5, 7, 8, 9, 10, 11, 17, 18; n: học kì II, Bài 24, 26, 27, 29, 30, 32, 33, 37). Ghép sau `core8l.js` vì dùng `N8x`, `mo8`, `D8`, `rP8`. |
| `core7h.js`, `core7i.js` | Toán 7, phiếu bài tập theo bài: 181 dạng bổ sung theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức cho các bài lặp dạng trên 15% (h: học kì I, Bài 1, 3, 5, 6, 8, 9, 11 – 19; i: học kì II, Bài 20, 22, 24, 26 – 29, 31 – 35, 37). Ghép sau `core8n.js` vì dùng `N7x`, `poly7`, `P1`, `LINE_SETS`, `pieSVG`. |
| `core06f.js`, `core06g.js` | Toán 6, phiếu bài tập theo bài: 216 dạng bổ sung theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức (đối chiếu bản quét) cho các bài lặp dạng trên 15% (f: học kì I, Bài 1 – 4, 6 – 10, 13 – 19, 21, 22; g: học kì II, Bài 23 – 25, 27 – 30, 32 – 43). Ghép sau `core7i.js` vì dùng `N6x`, `frN`, `qAdd`, `pict6`, `PICT6`, `BAR6`, `bar2SVG`. |
| `core-nc.js` | Dạng cho đề mức Nâng cao (12/2026): 37 dạng vận dụng cao lớp 6 – 12 và 21 câu vận dụng (nhiều lựa chọn, đúng/sai) lớp 6 – 8. Lớp 9 – 12: giá trị nguyên, giá trị nhỏ nhất của biểu thức căn; Viète có loại nghiệm; cổng parabol; tiếp tuyến và hình quạt; đường phân giác; khoảng cách hai điểm không đến được; tham số trong tam thức; MA + MB nhỏ nhất; phương sai hai lớp gộp; xác suất chọn nhóm; lương cấp số cộng – cấp số nhân; gửi tiết kiệm hằng tháng; cường độ âm; góc nhị diện; cắt dây; chi phí cổng parabol; nhiệt độ cao nhất; quy hoạch tuyến tính, thẳng hàng theo tham số, dây cung, đếm chữ số, cấp số kết hợp, giới hạn có tham số. Lớp 6 – 8: xếp hàng, đánh số trang, giảm giá hai lần, pha loãng; tỉ lệ nghịch, dãy tỉ số, vòi nước, tổng giá trị tuyệt đối; giá trị nhỏ nhất hai biến, vườn, hình thang cân. Ghép sau `core09p.js`. |
| `core-nc2.js` | Đề Nâng cao lớp 8 học kì I (12/2026): 35 dạng vận dụng, vận dụng cao (nhiều lựa chọn, đúng/sai, trả lời ngắn, tự luận) trong phạm vi chương I – V. Ghép sau `core-nc.js`. |
| `core-nc3.js` | Đề Nâng cao lớp 10 – 12 (12/2026): 4 dạng đúng/sai vận dụng lớp 10 học kì I; câu tự luận vận dụng cao lớp 10 (quy hoạch tuyến tính, giải tam giác, tập hợp điểm, giá trị bất thường, tiếp tuyến, tổ hợp), lớp 11 (bóng nảy, cấp số cộng – nhân, cấp số nhân lùi vô hạn), lớp 12 (số nghiệm theo tham số, bài toán đặt ống tối ưu). |
| `core-nc4.js` | Đề Nâng cao lớp 6, 7, 8 (học kì II), 9 (12/2026): câu tự luận thực tế và hình học vận dụng cao, câu trả lời ngắn vận dụng cao cho các vị trí trước chỉ có 0 – 1 dạng. |
| `core-nc5.js` | Đề Nâng cao, đợt 5 (12/2026): 61 dạng vận dụng, vận dụng cao lớp 6 – 12 cho các vị trí câu khó mà 100 mã đề vẫn ra cùng một bài, và cho các câu đúng/sai, nhiều lựa chọn trước phải lùi về mức thông hiểu (lớp 10 tập hợp, chi phí nhỏ nhất, giải tam giác, nhị thức Newton; lớp 11 lượng giác, cấp số, mẫu ghép nhóm, giới hạn, mũ – lôgarit, hình lập phương, góc nhị diện; lớp 12 tiệm cận, toạ độ, tích phân, ra-đa, Bayes…). Ghép sau `core-nc4.js`. |
| `core9ext.js` | Danh sách câu mở rộng (ngoài SGK) và ghi chú |
| `core9les.js` | Đối chiếu mỗi dạng câu với bài học SGK Kết nối tri thức |
| `les-fix.js` | Chỉnh bài học cho dạng gắn nhiều bài (12/2026): phiếu 1 bài chỉ lấy dạng làm được với kiến thức đến bài đó. `LES_FIX` ghi bài đúng của từng dạng (303 dạng lớp 6–12). Từ 07/12/2026 còn chuyển `m8-9-area`, `t8-9-area` (tỉ số diện tích tam giác đồng dạng) sang lớp 8 Bài 36. Ghép ngay sau `core9les.js`. |
| `core-les.js` | 153 dạng bù cho 46 bài mất dạng sau khi chạy `les-fix.js` (lớp 6: 40, 7: 10, 8: 37, 9: 21, 10: 1, 11: 42, 12: 2), mỗi dạng gắn đúng một bài và chỉ dùng kiến thức đến bài đó. Ghép ngay sau `les-fix.js`. 07/12/2026: 42 dạng lớp 11 đã đối chiếu với bản quét SGK Toán 11 (text ở thư mục dự án `sgk-ocr/lop11/`), sửa 6 dạng; `m11l-11-box` thay bằng `m11l-11-pyr`, `m11l-23-proj` đổi thành `m11l-24-proj` (gắn Bài 24). |
| `core-les2.js` | 192 dạng cho 64 bài chỉ có 12 dạng (lớp 6: 66, 7: 51, 8: 24, 9: 24, 10: 6, 11: 12, 12: 9; id `*6m-*`, `*7m-*`, `*8p-*`, `*9p-*`, `*10p-*`, `*11q-*`, `*12q-*`), mỗi bài thêm 3 dạng để phiếu 15 câu không lặp dạng. Mỗi dạng gắn đúng một bài, chỉ dùng kiến thức đến bài đó. Ghép ngay sau `core-les.js`. |
| `core-les3.js` | 105 dạng cho 68 bài còn 13–14 dạng (lớp 6: 30, 7: 23, 8: 16, 9: 9, 10: 8, 11: 17, 12: 2; id `*6r-*`, `*7r-*`, `*8r-*`, `*9r-*`, `*10r-*`, `*11r-*`, `*12r-*`), để mọi bài lớp 6–12 có ít nhất 15 dạng và phiếu 15 câu không lặp dạng. Mỗi dạng gắn đúng một bài, chỉ dùng kiến thức đến bài đó. Ghép ngay sau `core-les2.js`. Ba dạng lớp 7 Bài 9 (`m7r-9-count`, `t7r-9-supp`, `tl7r-9-sign`) thêm 12/2026 thay cho ba dạng chuyển sang Bài 10 vì dùng tính chất hai đường thẳng song song. |
| `core-bo.js` | 6 dạng nhận biết thêm 12/2026 cho chỗ ngân hàng mỏng khi ra 10 đề cuối học kì I cùng lớp: lớp 9 Bài 11 (`k9q-11-inv` tìm góc đặc biệt, `k9q-11-prop` tính chất tỉ số lượng giác), Bài 12 (`k9q-12-rel` hệ thức cạnh – góc); lớp 12 Bài 1 (`k12q-1-sign`, `k12q-1-ext`), Bài 2 (`k12q-2-end`). Ghép sau `core-les3.js`. Chế độ bộ đề `DE_BO` (core3.js, dùng trong `tools/xuat-de-on.js`): đề sau ưu tiên dạng ít dùng ở các đề trước, mức Biết/Hiểu/Vận dụng đổi chỗ trong từng phần; trang tạo đề không bật nên mã đề trên trang không đổi. |
| `core-bo2.js` | 14 dạng nhận biết thêm 12/2026 cho chỗ ngân hàng mỏng khi ra 10 đề cuối học kì II cùng lớp: lớp 9 Bài 31, 32 (`k9q-31-rot` quay hình chữ nhật, tam giác vuông; `k9q-31-coneS` diện tích xung quanh hình nón; `k9q-32-cut` mặt cắt qua tâm hình cầu), lớp 10 Bài 26 (`k10q-26-fav`, `k10q-26-die`, `k10q-26-coins`), lớp 12 Bài 11, 12 (`k12q-11-lin`, `k12q-12-def`, `k12q-12-const`, đúng/sai `ds12q-11-rule`, `ds12q-12-prop`), Bài 18, 19 (`k12q-18-indep`, `k12q-18-draw`, `k12q-19-expr`) |
| `core-th.js` | Tiểu học (lớp 1 – 5): tên bài SGK Kết nối tri thức (`LESSON_TITLES[1]` … `[5]`), chủ đề, học kì, bài luyện tập chung/ôn tập nhận thêm dạng (`TH_ADD`), hàm đọc số, hình vẽ (đồ vật, đồng hồ, que tính, khối, thước, tia số, băng giấy, bảng), bài toán có lời văn và các bộ dạng dùng chung (`thAri` cộng trừ, `thSS` so sánh, `thDocSo` đọc viết số, `thBangNC` bảng nhân chia) |
| `core01.js` | 252 dạng lớp 1 (id `th1-<bài>-*`), 41 bài; cùng `core-th-bs.js` mỗi bài ít nhất 15 dạng |
| `core01de.js` | Đề kiểm tra lớp 1: các dạng tự luận chỉ dùng cho đề (`de1-*` cuối học kì I, `de2-*` cuối năm, `mxo:true` nên không vào phiếu), 12 vị trí câu của mỗi đề và danh sách dạng theo độ khó (`TH_DE`: `ids` dùng chung, `cb`, `nc` thêm hoặc thay ở Cơ bản, Nâng cao), yêu cầu cần đạt (`TH_YC`, `TH_YCQ`), mạch kiến thức (`TH_MACH`). `buildTH` ở `core3.js` ghép đề |
| `thde.js` | Trang đề, đáp án, ma trận và bản đặc tả lớp 1 – 5 (3 mức theo Thông tư 27/2020); ghép trước `ui.js` |
| `core02.js` | 499 dạng lớp 2 (id `th2-<bài>-*`), 75 bài; cùng `core-th-bs.js` mỗi bài ít nhất 15 dạng |
| `core-th2.js` | Bộ dựng dạng cho lớp 3 – 5: `TB(lớp, bài, {hậu tố:[mức, r=>{q,a,u,w,s,b}]})` đăng kí một bài toán gốc thành nhiều loại câu (trắc nghiệm, trả lời ngắn, tự luận, đúng/sai) và lưu ở `TH_P['th<lớp>-<bài>-<hậu tố>']`; `thPT` tính lại mọi phép tính trong lời giải; hình vẽ (góc, thước đo góc, hình phẳng, khối hộp, biểu đồ cột, quạt tròn) |
| `core03.js`, `core04.js`, `core05.js` | Dạng lớp 3 (81 bài), lớp 4 (73 bài), lớp 5 (75 bài), id `th<lớp>-<bài>-*`; cùng `core-th-bs.js` mỗi bài ít nhất 15 dạng |
| `core-th-bs.js` | Dạng bổ sung lớp 1 – 5 (23/12/2026, id `th<lớp>-<bài>-x*`) cho các bài dưới 15 dạng, soạn sau khi đối chiếu SGK. `TX(lớp, bài, {hậu tố:[mức, r=>({q,a,u,w,s})]})`: một bài toán gốc ra câu nhiều lựa chọn `<hậu tố>` và câu trả lời ngắn `<hậu tố>t` (đáp số là chữ thì chỉ có nhiều lựa chọn); `f` trả về rỗng thì sinh lại. Ghép sau `core01.js` … `core05.js`, trước `core01de.js` |
| `core25de.js` | Đề kiểm tra lớp 2 – 5: phạm vi và nhóm bài từng kì (`TH_KI`), vị trí câu và mức theo độ khó (`TH_VT`), yêu cầu cần đạt theo bài (`TH_YCB`), câu tự luận ráp từ `TH_P` (`thDeTL`, `deC7`; lớp 2 dùng `thDe2`), id `de-<kì>-<câu>-<mức>-<bài>-<hậu tố>`, `mxo:true` |
| `docx.js` | Xuất file Word (.docx): chuyển trang đề/đáp án sang Word, công thức thành công thức Word, hình vẽ thành ảnh |
| `core9ws.js` | Phiếu bài tập: chọn dạng câu theo bài học, chia loại câu, hạn chế lặp (ghép sau `core3.js`) |
| `core3.js` | Cấu trúc đề, ma trận, mức độ, cách chọn dạng câu — **phải đứng cuối** |

Mỗi dạng câu đăng kí bằng `reg(kind, id, ch, lv, gen, extra)` (qua các hàm `NLC`, `TL`, `N8`, `TL8`, `N7b`, `TL11`…). `gen(r)` nhận bộ sinh số ngẫu nhiên và trả về câu hỏi kèm lời giải; `chk()` tự kiểm tra đáp án.

## Kiểm tra trước khi đẩy lên

Lưu ý: `fmt(n)` làm tròn 2 chữ số thập phân. Số có từ 3 chữ số thập phân trở lên (xác suất 0,405; hệ số 0,025; 3,142) mà đưa vào đề, phương án đúng hay ý Đúng bằng `fmt` thì sẽ bị ghi sai (0,41; 0,03; 3,14). Dùng hàm hiện đủ chữ số (ví dụ `fmtAns` trong `core1.js`) hoặc ghi "xấp xỉ"; `kiem-tra-dap-an.js` bắt lỗi này. Trong lời giải, giá trị đã làm tròn phải đi với "≈" (`soBang(v, k, e)` tự chọn dấu), thương không chẵn thì giữ phân số (`soThuong(p, q)`), không viết `fmt(Math.round(x*1000)/1000)` vì làm tròn hai lần; `kiem-tra-lam-tron.js` bắt lỗi này.

```bash
node sweep.js '.' [N]             # sinh N lần mỗi dạng (mặc định 3000), kiểm tra đáp án, phương án trùng, kí tự lỗi; thoát mã 1 nếu có lỗi
node sweep.js 'tl8-9'             # chỉ các dạng có id khớp
node ../tools/kiem-tra-tat-ca.js vat-li   # chạy đúng nhóm kiểm tra như trên GitHub, nhiều lệnh cùng lúc (không ghi nhóm: liệt kê các nhóm); thêm bài kiểm tra thì thêm lệnh vào file này
node test.js 300 chuan gk2,ck2    # sinh đề theo cấu trúc, kiểm tra ma trận, mức độ
node exttest.js                   # câu mở rộng bật/tắt
node rep.js 'gk1|ck1'             # vị trí câu nào chỉ có 1 dạng (đề nào cũng giống)
node show.js tl:tl8-9-perp        # xem nhanh một câu (kind:id)
node lst.js '^m7-'                # liệt kê các dạng
node ../tools/kiem-tra-ma-tran-truong.js 150  # đề theo ma trận của trường: đúng chương, bài, mức độ, năng lực từng câu; khớp số liệu bản gốc
node ../tools/kiem-tra-chuong-ma-tran.js 5 [lớp]   # thẻ Ma trận, bảng tóm tắt: mỗi bài đúng chương SGK (LES_CH_END trong les-fix.js), không câu nào bị rơi
node ../tools/kiem-tra-kieu-tot-nghiep.js 60   # đề Toán 10, 11, 12 kiểu tốt nghiệp và bộ đề đóng gói sẵn: đáp số Phần III vừa 4 ô (genO4 trong core3.js), tỉ lệ mức độ khớp gợi ý trên trang (DIFFS12TN, DIFF_HINT12TN)
node ../tools/kiem-tra-tach.js     # bản tách theo lớp sinh đề, phiếu giống hệt bản một file
node ../tools/kiem-tra-dap-an.js 150 [lớp]  # đáp án trắc nghiệm: phương án nhiễu trùng giá trị đáp án, cùng đề mà khác đáp án, số làm tròn 2 chữ số bị ghi như số đúng, số thập phân kiểu máy (5.625, 0,30000000000000004)
node ../tools/kiem-tra-hop-ly.js 40 [lớp]   # độ hợp lí: “x = 16 = 16”, dấu trừ “-”, “4/4”, “1x”, “lớp 7a”, “+ (5)”, “(x)(x + 1)”, tam giác không tồn tại, “6x²/2”, “có 0 số”, “x − (−3)” trong lời giải, tỉ số “4 : 2”, diện tích tam giác đều sai, chiều cao chóp ≥ trung đoạn, vận tốc phi thực tế; CHO_SUA rỗng (đã rà tay lớp 6–12)
node ../tools/kiem-tra-lam-tron.js 60 [lớp|mã dạng] # làm tròn trong lời giải: tính lại hai vế của mọi dấu "=", dấu "≈" có làm tròn đúng không, số bị `fmt` cắt mà vẫn ghi "="; NGHI=1 in thêm chỗ đáng ngờ, PHAN=i/n để chia phần
node ../tools/kiem-tra-de-lop-1.js 300      # đề lớp 1: số câu, điểm theo mức và mạch, phạm vi số (10 / 100), không nhớ, không lẫn kiến thức lớp 2, hướng dẫn chấm cộng đúng điểm
node ../tools/kiem-tra-de-tieu-hoc.js 200 # đề lớp 2 – 5: số câu, điểm theo mức, phạm vi bài của kì, phép tính trong lời giải, hướng dẫn chấm cộng đúng điểm
node ../tools/thu-giao-dien.js     # thử qua Chromium (Playwright): đề, đáp án, ma trận mọi lớp và kì; phiếu mọi bài; tải Word; in A4; điện thoại (ảnh, file ở out/)
node test.js 150 chuan 12tn tn    # kiểm tra đề ôn thi tốt nghiệp (luôn dùng cấu trúc 12 + 4 + 6)
node hyph.js '12'                 # tìm dấu trừ ASCII "-" lọt vào nội dung
node lv11.js 12gk1,12ck1          # tỉ lệ mức độ nhận thức theo độ khó
```

`tcmp.js` so sánh với bản trước: tạo `core_prev.js` từ `git show HEAD:index.html` (phần script trước `const LS_KEY=`) rồi chạy `node tcmp.js`.

## Trang ôn thi tốt nghiệp môn Toán (`../on-thi-tot-nghiep.html`)

`on_thi_tn.py` (nội dung, kiểu, mã), `sitegen.py` dựng. Vòng ôn: làm đề thử → `online.js` (`qzTNLuu`) ghi điểm từng chủ đề vào localStorage `xdt-tn` (12 đề gần nhất; làm lại đúng đề cũ thì giữ kết quả lần đầu) → trang cộng 3 đề gần nhất làm từ nửa đề trở lên, gợi ý tối đa 3 chủ đề mất nhiều điểm nhất → bài học, luyện 10 câu chủ đề. Đổi số câu mỗi chủ đề ở `BLUEPRINT['12tn']` thì sửa `CHU_DE` trong `on_thi_tn.py`; `../tools/thu-on-thi.js` so hai bên, lệch là báo lỗi.

## Trang bài học (`../hoc/`)

`node ../tools/ghep-hoc.js` (bước cuối của `build.sh`) dựng mỗi file `hoc/<môn>-<lớp>-bai-<n>.js` thành `../hoc/<môn>-<lớp>/bai-<n>.html` (lý thuyết, mô phỏng, các dạng có cách giải, tự luyện chấm ngay) và trang mục lục `../hoc/<môn>-<lớp>/index.html` có tiến độ. Lối vào: trang Tự luyện, lớp có tên trong `TU_HOC` (`tuluyen.js`, chỉ ghi lớp đã có đủ bài): mục lục bài kèm tiến độ là phần chính, khung tạo phiếu ôn, đề kiểm tra gập ở dưới; lớp khác hiện thẳng khung tạo phiếu. Thử bằng `node ../tools/thu-tu-luyen.js`.

- **Thêm bài:** viết file khai báo theo mẫu `hoc/toan-9-bai-19.js`; công cụ dừng khi còn dạng của bài chưa xếp vào nhóm nào. Mô phỏng chỉ làm khi bài cần hình (`hoc/sim-*.js`). Người dạy môn đọc lý thuyết, cách giải trước khi đưa lên.
- **Bố cục:** thanh trên (các phần) và cột trái (bài trong chương, mục trong phần) đứng yên, chỉ nội dung cuộn; mỗi lần hiện một phần, một dạng, quay lại thì về chỗ đang đọc. Màn hẹp: cột trái thành hàng số dưới thanh trên. Không thêm khối nào vào vùng đứng yên có chiều cao đổi theo nội dung; `thu-hoc.js` báo lỗi nếu vùng này xê dịch.
- **Lời giải từng bước:** mọi dạng trắc nghiệm, trả lời ngắn của bài phải có. Hai chỗ khai: `giai:[…]` trong dạng câu (khi cần số liệu của câu), hoặc mục `giai` của file bài, `'*'` là chỗ chèn `sol` sẵn có (`hoc/buoc-giai.js`). Đề in, PDF vẫn chỉ dùng `sol`.
- **Hình:** hình tĩnh gọi từ `hoc/hinh.js` (hình tròn, tam giác có vectơ, mặt phẳng toạ độ `doThi`, miền giữa hai đồ thị `mienGiua`, bảng biến thiên `bbt`, hệ trục không gian `oxyz`, sơ đồ hình cây `cay`, trục số `trucSo`, biểu đồ, bảng, khối tròn xoay; hình không gian `chop`, `chopVg`, `chopDeu`, `tuDien`, `hop`, `langTru`, đường tô màu bị che khai ở `dut` để vẽ nét đứt), dùng màu của trang nên hợp cả nền tối. Góc viết `∠ABC`, lúc dựng tự đổi thành dấu mũ như trong đề.
- **Mô phỏng hai thanh kéo:** khung chung `hoc/sim-chung.js`, chữ và khoảng kéo khai ở `KEO` (`ghep-hoc.js`); `dap` là lời giải các thử thách để `thu-hoc.js` bấm thử.
- **Dạng chỉ dùng ở trang bài học:** `hoc/cau-toan-6.js`, `hoc/cau-toan-7.js`, `hoc/cau-toan-8.js`, `hoc/cau-toan-9.js`, `hoc/cau-toan-10.js`, `hoc/cau-toan-11.js`, `hoc/cau-toan-12.js`, không vào ngân hàng chung để đề, phiếu theo mã cũ không đổi. `themGiai(loại, mã, hàm)` trong file này thêm lời giải có số liệu cho dạng của ngân hàng, cũng chỉ ở trang bài học.
- **Viết công thức nhanh (`hoc/ki-hieu.js`):** bọc cả bài bằng `bai({…})`, công thức viết giữa hai dấu `$`: `$3x^2y - [a|b]$`, `S_{xq}`, `*` là dấu nhân. Số mũ là một chữ đứng trước biến khác thì đặt trong ngoặc: `x^(n)y^6`. Mẫu: `hoc/toan-8-bai-5.js`.
- **Vật lí (`hoc/ly-<lớp>-bai-<n>.js`, lớp ghi ở tham số thứ ba của `bai`, bỏ trống là 10):** `../tools/hoc-kho.js` lấy ngân hàng của từng môn (thêm môn, lớp ở đây). Công thức viết trong `$…$` theo `hoc/ki-hieu-ly.js`; hình gọi hàm vẽ của ngân hàng: `hinh:'@hinhNem("v₀","h","L")'`. Khoá của `giai` là mã ngắn của dạng (`ph` cho `l10-8-ph`, gồm cả các mức cùng dạng). Mô phỏng: chữ và khoảng kéo ở `hoc/sim-ly-khai.js`, hàm vẽ chung ở `hoc/sim-ly-chung.js`; mục có tham số cuối thì có nút Chạy. Lối vào: `TU_HOC_MON` (`tuluyen.js`) và `hoc` trong khai báo môn (`../tools/ghep-ly.js`).
- **`'**'` trong `giai`:** chèn `sol` của ngân hàng, tách mỗi vế sau dấu chấm phẩy thành một bước, tự thêm bước làm tròn khi đáp số đã làm tròn.
- **`'=>'` trong `giai`:** bước cuối ghi lại phương án đúng, dùng khi `sol` mới nêu quy tắc.
- **`bo`:** mã dạng của ngân hàng cố ý không đưa vào bài (ví dụ cần kiến thức của bài sau); không khai thì công cụ báo còn thiếu.
- **`thi`:** số đề vào 10 có gặp dạng đó, đếm trên các đề ghi ở `THI` (`ghep-hoc.js`). Chưa đếm thì bỏ trống, không đoán. Đang tắt hiện (`HIEN_THI=false`) cho tới khi so được với đề gốc của Sở.
- **Bảng trong câu (`.dt`):** trên điện thoại, bảng có tiêu đề từ 5 cột tự xoay dọc (`hoc.css`). `thu-hoc.js` sinh 25 câu mỗi dạng ở khổ điện thoại, câu nào rộng hơn khung thì báo mã dạng.
- **Kiểm tra:** `node ../tools/kiem-tra-hoc.js [số câu] [môn-lớp]` (câu hỏi, lời giải ra đúng đáp số; môn mới thì thêm lệnh vào nhóm của môn trong `kiem-tra-tat-ca.js`), `node ../tools/thu-hoc.js` (trình duyệt). Xem thử không cần ngân hàng trên mạng: `node ../tools/ghep-hoc.js --xem <thư mục>`.
