/* Lời dẫn, khoảng kéo của mô phỏng lớp 1 – 5: tên hình@biến thể: [lời dẫn, tên hình, nhãn A, 'min,max,bước', nhãn X, 'min,max,bước', chữ nút, thanh kéo tự chạy?] */
const L='Làm lại từ đầu';
module.exports={
  /* lớp 5 */
  'th-honso':['Mỗi băng giấy là 1 đơn vị, chia thành các phần bằng nhau. Tô dần từng phần, xem lúc nào phân số viết được thành hỗn số.','Các băng giấy chia phần bằng nhau, tô màu dần','Mỗi băng giấy chia thành','2,8,1','Số phần tô màu','1,24,1',L],
  'th-luoi@stp':['Hình vuông là 1 đơn vị, chia thành 100 ô. Một cột là 1 phần mười, một ô là 1 phần trăm.','Hình vuông 100 ô tô màu theo cột và theo ô','Số cột tô màu','0,9,1','Số ô lẻ tô thêm','0,9,1',L],
  'th-lamtron@1':['Kéo số cần làm tròn trên tia số. Nó gần số tự nhiên nào hơn?','Tia số với số cần làm tròn','Phần nguyên','2,8,1','Chữ số hàng phần mười','0,9,1',L],
  'th-phay':['Chọn số lần nhân hoặc chia cho 10, xem dấu phẩy chạy đi đâu.','Dấu phẩy của số 12,345 chuyển chỗ khi nhân, chia với 10, 100, 1 000','Nhân với 10 (số lần)','0,3,1','Chia cho 10 (số lần)','0,3,1',L],
  'th-tamgiac':['Kéo đỉnh A sang trái, sang phải rồi đổi chiều cao. Diện tích hình tam giác luôn bằng nửa hình chữ nhật có cùng đáy và chiều cao.','Hình tam giác ABC có đáy 10 cm nằm trong hình chữ nhật','Vị trí của đỉnh A','0,10,1','Chiều cao','2,10,1',L],
  'th-hinhthang':['Ghép thêm một hình thang y hệt, lộn ngược. Hai hình tạo thành hình có đáy bằng tổng hai đáy.','Hai hình thang bằng nhau ghép lại','Đáy bé','1,8,1','Chiều cao','2,8,1',L],
  'th-lan':['Cho hình tròn lăn đúng một vòng trên thước. Quãng đường lăn được chính là chu vi.','Hình tròn lăn một vòng trên thước kẻ','Đường kính','2,8,1','Đã lăn (phần trăm của một vòng)','0,100,5',L,'simX'],
  'th-luoi@pt':['Có 100 ô, mỗi ô là 1%. Tô màu rồi đọc tỉ số phần trăm.','Lưới 100 ô, mỗi ô ứng với 1%','Số cột tô màu','0,9,1','Số ô lẻ tô thêm','0,9,1',L],
  'th-bando':['Đổi độ dài đo được trên bản đồ và tỉ lệ bản đồ, xem độ dài thật thay đổi ra sao.','Quãng đường trên bản đồ và độ dài thật','Độ dài trên bản đồ','1,10,1','Tỉ lệ 1 : … (nghìn)','100,1000,100',L],
  'th-phan@tong':['Tổng của hai số luôn là 120. Đổi số phần của mỗi số, xem mỗi phần bằng bao nhiêu.','Sơ đồ đoạn thẳng của hai số có tổng 120','Số bé gồm','1,5,1','Số lớn gồm','2,7,1',L],
  'th-phan@hieu':['Số lớn luôn hơn số bé 60. Đổi số phần của mỗi số, xem mỗi phần bằng bao nhiêu.','Sơ đồ đoạn thẳng của hai số có hiệu 60','Số bé gồm','1,5,1','Số lớn gồm','2,7,1',L],
  'th-giam':['Một món hàng được giảm giá. Đổi giá ban đầu và số phần trăm được giảm.','Thanh giá tiền chia thành phần được giảm và phần phải trả','Giá ban đầu (nghìn đồng)','100,500,50','Giảm','0,50,5',L],
  'th-xep@hop':['Xếp các khối lập phương 1 cm³ vào hộp. Mỗi lớp có bao nhiêu khối, có mấy lớp?','Hình hộp chữ nhật xếp từ các khối lập phương nhỏ','Chiều dài (chiều rộng 3 cm)','1,6,1','Số lớp','1,5,1',L],
  'th-xep@lp':['Xếp khối lập phương lớn từ các khối 1 cm³. Đổi cạnh, rồi xếp dần từng lớp cho đầy.','Khối lập phương lớn xếp từ các khối nhỏ','Cạnh khối lớn','1,5,1','Số lớp đã xếp','1,5,1',L],
  'th-mohop':['Mở bốn mặt bên của chiếc hộp dài 5 cm, rộng 3 cm trải ra thành một hình chữ nhật.','Bốn mặt bên của hình hộp chữ nhật trải ra','Chiều cao','2,8,1','Mở ra','0,100,5',L,'simX'],
  'th-xe':['Ô tô đi đều. Đổi vận tốc rồi bấm Chạy, xem sau mỗi giờ xe đi thêm được bao nhiêu.','Ô tô chạy trên đường có ghi ki-lô-mét','Vận tốc','30,70,10','Thời gian đã đi','0,5,0.5',L,'simX'],
  'th-quat':['Hai trăm học sinh chọn môn thể thao. Đổi phần trăm chọn bóng đá và bơi, phần còn lại là cầu lông.','Biểu đồ hình quạt tròn gồm ba phần','Bóng đá','5,60,5','Bơi','5,40,5',L],
  'th-tungxu':['Máy tung đồng xu và đếm số lần mặt sấp. Tăng số lần tung, xem tỉ số thay đổi ra sao.','Kết quả tung đồng xu nhiều lần','Số lần tung','10,200,10','Lượt thử thứ','1,20,1',L],
};
