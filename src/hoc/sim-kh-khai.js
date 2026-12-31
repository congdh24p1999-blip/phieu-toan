/* Lời khai các mô phỏng Khoa học tự nhiên 6 – 9, cùng dạng với sim-ly-khai.js. Bài nào hợp thì dùng lại mô phỏng của Vật lí, Hoá học, Sinh học. */
const L='Làm lại từ đầu';
module.exports={
  'kh-khucxa':['Tia sáng đi từ không khí vào một môi trường trong suốt. Đổi góc tới và chiết suất, xem tia khúc xạ lại gần pháp tuyến bao nhiêu.','Tia sáng khúc xạ từ không khí vào môi trường trong suốt','Góc tới','0,80,5','Chiết suất','1,2.4,0.1',L,'simA'],
  'kh-ptx':['Tia sáng đi từ môi trường trong suốt ở dưới ra không khí ở trên. Tăng dần góc tới, tìm lúc tia khúc xạ biến mất.','Tia sáng từ môi trường trong suốt ra không khí','Góc tới','0,80,2','Chiết suất','1.3,2.4,0.1',L,'simA'],
  'kh-langkinh':['Chùm sáng trắng hẹp đi qua lăng kính thuỷ tinh. Độ tách màu được vẽ phóng đại cho dễ nhìn. Kính lọc màu 0 là không dùng kính lọc.','Chùm sáng trắng qua lăng kính tách thành dải màu','Góc chiết quang','20,50,5','Kính lọc màu','0,7,1',L],
  'kh-thaukinh':['Vật AB cao 2 cm đặt trước thấu kính. Tiêu cự dương là thấu kính hội tụ, âm là thấu kính phân kì. Dời vật để xem ảnh.','Vật và ảnh qua thấu kính cùng hai tia đặc biệt','Tiêu cự','-20,20,5','Khoảng cách từ vật đến thấu kính','5,60,5',L,'simX'],
  'kh-kinhlup':['Nhìn chữ a qua kính lúp. Đổi số bội giác ghi trên kính rồi dời kính ra xa chữ.','Chữ nhìn qua kính lúp','Số ghi trên kính (x)','2,10,1','Kính cách vật','1,15,0.5',L,'simX'],
  'kh-ntss':['Điện trở R₁ = 12 Ω và R₂ nối vào nguồn 12 V. Đổi cách mắc và đổi R₂, so sánh dòng điện, hiệu điện thế.','Mạch hai điện trở nối tiếp hoặc song song và các cột cường độ dòng điện','Cách mắc','0,1,1','Điện trở R₂','4,36,2',L,'simX'],
  'kh-camung':['Nam châm đi từ trái sang phải xuyên qua vòng dây kín. Xem kim điện kế và số đường sức từ qua vòng dây. Số đo chỉ có tính minh hoạ.','Nam châm, vòng dây nối điện kế và đồ thị số đường sức từ theo vị trí','Tốc độ nam châm','0,20,5','Vị trí nam châm','-15,15,1',L,'simX'],
  'kh-dayhd':['Chọn kim loại và dung dịch. Xem có phản ứng không rồi so vị trí của chúng trong dãy hoạt động hoá học.','Thanh kim loại nhúng trong cốc và dãy hoạt động hoá học','Kim loại','0,6,1','Nhúng vào','0,4,1',L],
  /* Khoa học tự nhiên 8 */
  'kh-nongdo':['Hoà tan muối ăn vào nước ở 25 °C. Độ tan của muối ăn là 36 g trong 100 g nước.','Cốc nước muối và thanh nồng độ phần trăm','Khối lượng muối','0,60,5','Khối lượng nước','50,200,5',L],
  'kh-ph':['Chọn một chất lỏng quen thuộc rồi thử bằng chất chỉ thị. So màu với thang pH. Độ pH là giá trị thường gặp.','Cốc chất lỏng, chất chỉ thị và thang pH','Chất lỏng','0,7,1','Thử bằng','0,2,1',L],
  'kh-noichim':['Thả vật đặc có thể tích 500 cm³ vào chất lỏng. Đổi khối lượng riêng của vật và đổi chất lỏng, so lực đẩy với trọng lượng.','Vật trong chất lỏng cùng trọng lực và lực đẩy Archimedes','Khối lượng riêng của vật','200,1500,100','Chất lỏng','0,3,1',L],
  'kh-nonhiet':['Mỗi chất đều có 1 000 cm³ lúc đầu. Đun nóng rồi so phần thể tích tăng thêm. Coi độ tăng thể tích tỉ lệ với độ tăng nhiệt độ.','Cột so sánh độ nở vì nhiệt của sáu chất','Chất','0,5,1','Nhiệt độ tăng thêm','0,50,5',L,'simX'],
};
