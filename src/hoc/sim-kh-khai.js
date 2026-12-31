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
  /* Khoa học tự nhiên 7 */
  'kh-bohr':['Đổi số proton để dựng 20 nguyên tố đầu tiên. Xem electron xếp vào các lớp rồi suy ra chu kì, nhóm.','Mô hình nguyên tử theo Bo với các lớp electron','Số proton','1,20,1','Số neutron','0,22,1',L,'simA'],
  'kh-dothi':['Xe chạy 2 giờ, nghỉ 1 giờ rồi chạy tiếp với tốc độ 30 km/h. Kéo thời gian, nhìn xe và đồ thị cùng lúc.','Xe trên đường và đồ thị quãng đường theo thời gian','Tốc độ 2 giờ đầu','20,60,10','Thời gian','0,5,0.25',L,'simX'],
  'kh-am':['Đổi biên độ và tần số của âm, so với âm mẫu vẽ nét đứt (biên độ 3 ô, tần số 300 Hz).','Màn hình dao động kí với hai đường biểu diễn âm','Biên độ','1,5,1','Tần số','100,500,50',L],
  'kh-vang':['Đứng trước vách núi và hét to. Tốc độ âm trong không khí là 340 m/s. Theo dõi âm đi rồi dội về.','Người đứng trước vách núi và sóng âm đi, dội lại','Cách vách','5,170,5','Thời gian','0,1,0.05',L,'simX'],
  'kh-bongtoi':['Vật cản cao 6 cm, màn cách nguồn sáng 60 cm. Đổi bề rộng nguồn sáng, dời vật cản và xem bóng trên màn.','Nguồn sáng, vật cản và bóng trên màn chắn','Bề rộng nguồn sáng','0,8,2','Vật cản cách nguồn','20,50,5',L,'simX'],
  'kh-phanxa':['Đổi hướng tia tới, rồi giữ nguyên tia tới và quay gương. So góc tới với góc phản xạ.','Tia tới, tia phản xạ và pháp tuyến trên gương phẳng','Góc tới lúc chưa quay gương','0,60,5','Quay gương','0,15,5',L,'simA'],
  'kh-guong':['Vật cao 40 cm đặt trước gương phẳng thẳng đứng. Dời vật, dời mắt và xem ảnh.','Vật, gương phẳng, ảnh và hai tia sáng đến mắt','Vật cách gương','10,60,5','Mắt cao','10,90,10',L,'simA'],
  'kh-ncdien':['Ống dây quấn quanh lõi sắt non. Đổi số pin, đổi cực pin, đổi số vòng dây.','Nam châm điện hút ghim giấy','Pin','-3,3,1','Số vòng dây','10,50,10',L],
  'kh-rong':['Chiếu đèn vào rong đuôi chó trong cốc nước rồi đếm bọt khí. Đổi khoảng cách đèn và nhiệt độ nước.','Rong đuôi chó trong cốc nước, đèn chiếu và đồ thị số bọt khí','Đèn cách cốc','10,60,5','Nhiệt độ nước','5,50,5',L,'simX'],
  /* Khoa học tự nhiên 6 */
  'kh-hienvi':['Ghép thị kính với vật kính rồi nhìn tiêu bản vảy hành. Xem số tế bào trong vùng nhìn thay đổi thế nào.','Vùng nhìn tròn của kính hiển vi với các tế bào vảy hành','Thị kính','5,15,5','Vật kính','0,2,1',L],
  'kh-bcd':['Bình chia độ chứa sẵn 40 mL nước. Thả các viên bi giống nhau, đọc mực nước rồi tính thể tích.','Bình chia độ có nước và các viên bi chìm','Số viên bi','0,10,1','Thể tích mỗi viên','1,6,1',L,'simA'],
  'kh-nhietke':['Đổi nhiệt độ, đọc trên thang °C và thang °F. Đổi loại nhiệt kế để xem loại nào đo được.','Nhiệt kế với thang độ C và thang độ F','Nhiệt độ','-20,110,10','Nhiệt kế','0,2,1',L],
  'kh-chuyenthe':['Đun nước đá lấy từ ngăn đông. Kéo thời gian, xem nhiệt độ và các hạt nước.','Các hạt nước và đồ thị nhiệt độ theo thời gian khi đun','Lửa','1,3,1','Thời gian','0,20,0.5',L,'simX'],
  'kh-phanchia':['Mỗi tế bào phân chia thành hai. Đổi số tế bào ban đầu và số lần phân chia.','Các tế bào con sau nhiều lần phân chia','Ban đầu','1,4,1','Phân chia','0,6,1',L,'simX'],
  'kh-bdluc':['Đổi độ lớn và hướng của lực. Đọc phương, chiều, độ lớn từ mũi tên.','Vật và mũi tên biểu diễn lực trên lưới ô vuông 1 cm','Độ lớn','5,40,5','Hướng','0,315,45',L],
  'kh-loxo':['Lò xo dài tự nhiên 10 cm. Đổi khối lượng vật treo, rồi đổi sang lò xo cứng hơn hoặc mềm hơn.','Lò xo treo vật cạnh thước đo','Khối lượng vật','0,250,50','Cứ 50 g dãn','1,3,0.5',L,'simA'],
  'kh-masat':['Kéo thùng 10 kg trên ba mặt sàn. Tăng dần lực kéo để xem lúc nào thùng trượt.','Thùng hàng bị kéo, lực ma sát và hai cột so sánh','Lực kéo','0,55,5','Mặt sàn','0,2,1',L,'simA'],
  'kh-ngaydem':['Trái Đất tự quay từ tây sang đông. Đổi giờ ở nơi A, rồi đặt thêm nơi B ở phía đông hoặc phía tây của A. Coi ngày và đêm dài bằng nhau.','Trái Đất nửa sáng nửa tối và vị trí Mặt Trời trên bầu trời','Giờ ở nơi A','0,24,1','Nơi B','-12,12,1',L,'simA'],
  'kh-trang':['Đổi ngày âm lịch để xem Mặt Trăng ở đâu quanh Trái Đất và ta thấy hình gì. Đổi giờ để xem Trăng trên bầu trời. Giờ mọc, lặn là gần đúng.','Vị trí Mặt Trăng quanh Trái Đất và hình dạng nhìn thấy','Âm lịch','1,30,1','Lúc','18,30,1',L,'simA'],
  'kh-hmt':['Chọn một hành tinh rồi cho thời gian trôi. So xem hành tinh nào đi nhanh, hành tinh nào đi chậm.','Tám hành tinh trên quỹ đạo quanh Mặt Trời','Hành tinh','1,8,1','Thời gian','0,12,0.25',L,'simX'],
};
