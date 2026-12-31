/* ================================================================
   Xưởng đề Khoa học tự nhiên 6 – 9: phần nền, ghép ngay sau core1.js, core2.js, mon-nen.js (xem tools/ghep-khtn.js).
   Trang dùng lại ngân hàng câu của trang Vật lí (src/ly/ly6 – 9), Hoá học (src/hoa/hoa6 – 9) và phần Sinh học riêng (src/sinh/).
   Mỗi phân môn nằm trong một khối hàm riêng vì các file đó khai báo trùng tên (LY_G, CH, PL…); khối nào cũng đăng kí dạng qua khReg.
   ================================================================ */
/* Tên bài phần Sinh học lấy từ sinh/sinh-bai.js (ghép trước file này); phần Lí, Hoá lấy từ ly-nen.js, hoa-nen.js khi ghép */
const LESSON_TITLES=Object.fromEntries([6,7,8,9].map(g=>[g,{...SINH_BAI[g]}]));
/* Phân môn của từng bài. Bài 1 – 8 lớp 6 (Chương I Mở đầu: an toàn, kính lúp, kính hiển vi, các phép đo) xếp vào phần Lí; bài Mở đầu lớp 7, 8 đứng trước chương Hoá học nên xếp vào phần Hoá */
const KH_TEN={L:'Lí',H:'Hoá',S:'Sinh'};
const khPM=(g,l)=>g===6?(l<=8||l>=40?'L':l<=17?'H':'S'):g===7?(l<=7?'H':l<=20?'L':'S'):g===8?(l<=12?'H':l<=29?'L':'S'):l<=17?'L':l<=35?'H':'S';
/* Nhóm bài: [bài cuối, tên chương theo SGK]; chương dài chia nhiều nhóm để đề phủ đều. Tên nhóm hiện ở ma trận có ghi thêm các bài */
const KH_NHOM={
 6:[[4,'Chương I. Mở đầu về Khoa học tự nhiên'],[8,'Chương I. Mở đầu về Khoa học tự nhiên'],[11,'Chương II. Chất quanh ta'],[15,'Chương III. Một số vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm thông dụng'],[17,'Chương IV. Hỗn hợp. Tách chất ra khỏi hỗn hợp'],
  [21,'Chương V. Tế bào'],[24,'Chương VI. Từ tế bào đến cơ thể'],[29,'Chương VII. Đa dạng thế giới sống'],[33,'Chương VII. Đa dạng thế giới sống'],[39,'Chương VII. Đa dạng thế giới sống'],[42,'Chương VIII. Lực trong đời sống'],[45,'Chương VIII. Lực trong đời sống'],[48,'Chương IX. Năng lượng'],[51,'Chương IX. Năng lượng'],[55,'Chương X. Trái Đất và bầu trời']],
 7:[[1,'Mở đầu'],[4,'Chương I. Nguyên tử. Sơ lược về bảng tuần hoàn các nguyên tố hoá học'],[7,'Chương II. Phân tử. Liên kết hoá học'],[11,'Chương III. Tốc độ'],[14,'Chương IV. Âm thanh'],[17,'Chương V. Ánh sáng'],[20,'Chương VI. Từ'],
  [24,'Chương VII. Trao đổi chất và chuyển hoá năng lượng ở sinh vật'],[28,'Chương VII. Trao đổi chất và chuyển hoá năng lượng ở sinh vật'],[32,'Chương VII. Trao đổi chất và chuyển hoá năng lượng ở sinh vật'],[35,'Chương VIII. Cảm ứng ở sinh vật'],[38,'Chương IX. Sinh trưởng và phát triển ở sinh vật'],[42,'Chương X. Sinh sản ở sinh vật']],
 8:[[1,'Mở đầu'],[4,'Chương I. Phản ứng hoá học'],[7,'Chương I. Phản ứng hoá học'],[10,'Chương II. Một số hợp chất thông dụng'],[12,'Chương II. Một số hợp chất thông dụng'],[14,'Chương III. Khối lượng riêng và áp suất'],[17,'Chương III. Khối lượng riêng và áp suất'],[19,'Chương IV. Tác dụng làm quay của lực'],[22,'Chương V. Điện'],[25,'Chương V. Điện'],[29,'Chương VI. Nhiệt'],
  [33,'Chương VII. Sinh học cơ thể người'],[36,'Chương VII. Sinh học cơ thể người'],[40,'Chương VII. Sinh học cơ thể người'],[43,'Chương VIII. Sinh vật và môi trường'],[47,'Chương VIII. Sinh vật và môi trường']],
 9:[[1,'Mở đầu'],[4,'Chương I. Năng lượng cơ học'],[6,'Chương II. Ánh sáng'],[10,'Chương II. Ánh sáng'],[13,'Chương III. Điện'],[15,'Chương IV. Điện từ'],[17,'Chương V. Năng lượng với cuộc sống'],
  [21,'Chương VI. Kim loại. Sự khác nhau cơ bản giữa phi kim và kim loại'],[25,'Chương VII. Giới thiệu về chất hữu cơ. Hydrocarbon và nguồn nhiên liệu'],[27,'Chương VIII. Ethylic alcohol và acetic acid'],[30,'Chương IX. Lipid. Carbohydrate. Protein. Polymer'],[32,'Chương IX. Lipid. Carbohydrate. Protein. Polymer'],[35,'Chương X. Khai thác tài nguyên từ vỏ Trái Đất'],
  [38,'Chương XI. Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền'],[41,'Chương XI. Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền'],[44,'Chương XII. Di truyền nhiễm sắc thể'],[46,'Chương XII. Di truyền nhiễm sắc thể'],[48,'Chương XIII. Di truyền học với con người và đời sống'],[51,'Chương XIV. Tiến hoá']]};
const khNhom=(g,l)=>KH_NHOM[g].findIndex(x=>l<=x[0])+1;
/* Đăng kí dạng của ba phân môn: nhóm bài tính lại theo bài chính, bỏ học kì của trang riêng (mỗi trường dạy một thứ tự) */
/* bộ làm sạch chữ ở core1.js giữ số 1 của phần Hoá (1p, 1e) nếu MA_MON là 'h': ghi lại phân môn của câu đang ra */
let MA_MON='';
function khReg(kind,id,ch,lv,gen,o){const {hk,...x}=o;reg(kind,id,khNhom(o.g,o.les[0]),lv,(...a)=>{MA_MON=id[0];return gen(...a)},x)}
