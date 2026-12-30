/* Lời khai các mô phỏng Vật lí dùng khung chung (cùng dạng với KEO trong tools/ghep-hoc.js):
   tên: [lời dẫn, mô tả hình, nhãn thanh 1, 'nhỏ nhất,lớn nhất,bước', nhãn thanh 2, 'nhỏ nhất,lớn nhất,bước', chữ nút làm lại, thanh tự chạy (có thì hiện nút Chạy)] */
const L='Làm lại từ đầu';
module.exports={
  'ly-dichchuyen':['Bạn An đi thẳng về phía Đông rồi rẽ về phía Bắc. So quãng đường đi được với độ dịch chuyển.','Đường đi gồm hai đoạn vuông góc và độ dịch chuyển nối điểm đầu với điểm cuối','Đi về phía Đông','0,80,10','Đi về phía Bắc','0,80,10',L],
  'ly-thuyen':['Thuyền luôn hướng mũi vuông góc với bờ, sông rộng 60 m. Đổi tốc độ thuyền và tốc độ dòng nước rồi xem thuyền sang tới đâu.','Thuyền sang sông bị nước đẩy trôi','Tốc độ thuyền so với nước','2,6,1','Tốc độ dòng nước','0,4,1',L],
  'ly-dt':['Xe xanh lá ở phía trước 40 m, luôn chạy 2 m/s. Đổi vận tốc xe đỏ, kéo thời gian và nhìn hai đồ thị.','Hai xe trên đường và đồ thị độ dịch chuyển theo thời gian của chúng','Vận tốc xe đỏ','-2,10,1','Thời gian','0,20,1',L,'simX'],
  'ly-vt':['Xe đang chạy 10 m/s thì bắt đầu tăng tốc hoặc phanh. Phần tô dưới đồ thị là độ dịch chuyển.','Đồ thị vận tốc theo thời gian, diện tích dưới đồ thị là độ dịch chuyển','Gia tốc','-5,3,0.5','Thời gian','0,10,0.5',L,'simX'],
  'ly-roi':['Thả viên bi không vận tốc đầu, lấy g = 10 m/s². Vết mờ ghi lại vị trí sau mỗi giây.','Viên bi rơi tự do, vị trí sau từng giây','Độ cao thả','5,80,5','Thời gian','0,4,0.1',L,'simX'],
  'ly-nem':['Ném vật từ mặt đất, lấy g = 10 m/s², bỏ qua lực cản. Đổi góc và tốc độ ném để xem tầm cao, tầm xa.','Quỹ đạo của vật ném xiên','Góc ném','10,90,5','Tốc độ ném','5,20,1',L,'simA'],
  'ly-luc':['Lực F₁ luôn bằng 6 N. Đổi góc giữa hai lực và độ lớn F₂, xem hợp lực F.','Hai lực và hợp lực theo quy tắc hình bình hành','Góc giữa hai lực','0,180,10','Độ lớn F₂','2,8,1',L],
  'ly-fma':['Xe chạy trên mặt phẳng nhẵn. Đổi lực kéo và khối lượng, xem gia tốc và đồ thị gia tốc theo lực.','Xe chịu lực kéo và đồ thị gia tốc theo lực','Lực kéo','0,10,1','Khối lượng xe','1,5,0.5',L,'simA'],
  'ly-ms':['Kéo thùng hàng trên sàn: hệ số ma sát nghỉ cực đại 0,4, ma sát trượt 0,3, g = 10 m/s². Tăng dần lực kéo để xem lúc nào thùng trượt.','Thùng hàng chịu lực kéo, lực ma sát và đồ thị lực ma sát theo lực kéo','Lực kéo','0,50,1','Khối lượng thùng','2,10,1',L,'simA'],
  'ly-nghieng':['Vật 1 kg đặt nhẹ lên mặt phẳng nghiêng, g = 10 m/s². Coi ma sát nghỉ cực đại bằng ma sát trượt.','Vật trên mặt phẳng nghiêng và các lực tác dụng','Góc nghiêng','0,60,5','Hệ số ma sát','0,0.6,0.1',L,'simA'],
  'ly-don':['Bên trái treo sẵn 6 N, cách trục 4 ô. Đổi trọng lượng và chỗ treo bên phải để thanh nằm ngang.','Đòn bẩy có hai vật treo hai bên trục quay','Trọng lượng bên phải','1,12,1','Khoảng cách tới trục','1,6,1',L],
  'ly-conang':['Con lắc dây dài 1 m, vật 1 kg, g = 10 m/s², không có lực cản. Chọn góc thả rồi cho vật đi qua các vị trí.','Con lắc và ba cột động năng, thế năng, cơ năng','Góc thả','10,90,10','Vị trí của vật','-90,90,10',L,'simX'],
  'ly-vacham':['Xe 1 nặng 2 kg chạy sang phải 6 m/s tới dính vào xe 2. Đổi khối lượng và vận tốc xe 2. Dấu trừ là chạy sang trái.','Hai xe trước và sau va chạm mềm','Khối lượng xe 2','1,5,1','Vận tốc xe 2','-6,4,1',L],
  'ly-tron':['Vật quay đều một vòng hết 4 s. Mũi tên xanh là vận tốc, mũi tên đỏ là gia tốc.','Vật chuyển động tròn đều, vectơ vận tốc và gia tốc','Bán kính','1,4,0.5','Thời gian','0,4,0.1',L,'simX'],
  'ly-cua':['Nhìn từ trên xuống: xe vào khúc cua phẳng bán kính 50 m, g = 10 m/s². Đường khô có hệ số ma sát lớn, đường ướt thì nhỏ.','Xe qua khúc cua nhìn từ trên xuống','Tốc độ xe','5,25,1','Hệ số ma sát','0.1,0.8,0.1',L,'simA'],
  'ly-loxo':['Lò xo dài tự nhiên 10 cm, g = 10 m/s². Đổi khối lượng vật treo và độ cứng.','Lò xo treo vật cạnh thước đo','Khối lượng vật','0,500,100','Độ cứng','20,100,10',L],
  'ly-apsuat':['Hạ đầu đo xuống chất lỏng. Áp suất khí quyển ở mặt thoáng là 100 kPa, g = 10 m/s².','Đầu đo áp suất trong bể chất lỏng','Độ sâu','0,20,0.5','Khối lượng riêng','800,1200,100',L,'simA'],
};
