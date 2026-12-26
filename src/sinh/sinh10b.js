/* ================================================================
   Sinh học 10 – Chương 3 Trao đổi chất qua màng và truyền tin tế bào; Chương 4 Chuyển hoá năng lượng trong tế bào; Chương 5 Chu kì tế bào và phân bào (Bài 10 – 18), SGK Kết nối tri thức
   Hậu tố: p kho phát biểu, b bảng ghép, l phân loại, q câu hỏi, d đúng/sai có tình huống, n bài tính, t tự luận
   ================================================================ */
LY_G=10;
{
/* ---------------- Bài 10. Trao đổi chất qua màng tế bào ---------------- */
KP(10,'p','NB','trao đổi chất qua màng tế bào',[
  ['Vận chuyển thụ động là sự khuếch tán các chất từ nơi có nồng độ cao đến nơi có nồng độ thấp, không tiêu tốn năng lượng.','Vận chuyển thụ động là sự vận chuyển các chất từ nơi có nồng độ thấp đến nơi có nồng độ cao, tiêu tốn ATP.','Ngược chiều gradient nồng độ, tốn ATP là vận chuyển chủ động.'],
  ['Các phân tử nhỏ, không phân cực như O2, CO2 khuếch tán trực tiếp qua lớp kép phospholipid.','Các phân tử nhỏ, không phân cực như O2, CO2 chỉ đi qua màng nhờ xuất bào.','Đây là khuếch tán đơn giản.'],
  ['Khuếch tán tăng cường cần có protein vận chuyển trên màng.','Khuếch tán tăng cường diễn ra trực tiếp qua lớp kép phospholipid.','Các ion, phân tử phân cực đi qua kênh protein hoặc protein mang.'],
  ['Thẩm thấu là sự khuếch tán của các phân tử nước qua màng tế bào.','Thẩm thấu là sự vận chuyển các phân tử protein lớn qua màng tế bào.','Nước đi từ nơi có nồng độ chất tan thấp đến nơi có nồng độ chất tan cao.'],
  ['Vận chuyển chủ động cần năng lượng ATP và protein vận chuyển đặc hiệu.','Vận chuyển chủ động không cần năng lượng ATP.','Ví dụ: bơm sodium – potassium (Na – K).'],
  ['Các phân tử lớn, vi khuẩn được đưa vào tế bào bằng thực bào, ẩm bào.','Các phân tử lớn, vi khuẩn được đưa vào tế bào bằng khuếch tán đơn giản.','Thực bào, ẩm bào, xuất bào cần sự biến dạng của màng và tiêu tốn năng lượng.'],
  ['Trong dung dịch ưu trương, tế bào thực vật bị mất nước, co nguyên sinh.','Trong dung dịch ưu trương, tế bào thực vật hút nước, trương lên.','Nồng độ chất tan bên ngoài cao hơn nên nước đi ra.']]);
BG(10,'b',['NB','TH'],{a:'Hình thức # là hình thức vận chuyển',b:'Hình thức vận chuyển nào sau đây là hình thức vận chuyển #?',c:'các hình thức vận chuyển qua màng',p:'# là hình thức vận chuyển @'},[
  ['khuếch tán đơn giản','trực tiếp qua lớp kép phospholipid, theo chiều gradient nồng độ'],['khuếch tán tăng cường','qua kênh protein hoặc protein mang, theo chiều gradient nồng độ'],['vận chuyển chủ động','ngược chiều gradient nồng độ, tiêu tốn ATP'],['thực bào','đưa tế bào, vật thể rắn vào trong tế bào nhờ màng lõm vào'],['ẩm bào','đưa giọt dịch lỏng vào trong tế bào nhờ màng lõm vào'],['xuất bào','đưa các chất trong túi tiết ra ngoài tế bào']]);
PL(10,'l',['TH','TH'],{n:'Chất',p:'khuếch tán được trực tiếp qua lớp kép phospholipid',g:'Phân tử nhỏ, không phân cực hoặc tan trong lipid đi trực tiếp qua lớp kép phospholipid'},['khí O2','khí CO2','hormone estrogen (steroid)','vitamin A'],['glucose','ion Na^+','ion K^+','amino acid','protein']);
CH(10,{
  q1:['VD',[
    ['Vì sao khi muối dưa, rau cải bị teo và quắt lại?','nước trong tế bào rau đi ra dung dịch muối ưu trương',['muối phá huỷ thành cellulose','tế bào rau hút nước từ dung dịch muối','tế bào rau phân chia liên tục'],'Nồng độ chất tan bên ngoài cao hơn bên trong tế bào.'],
    ['Vì sao rau ngâm vào nước sạch thì tươi trở lại?','tế bào rau hút nước, trương lên',['tế bào rau mất nước','tế bào rau tăng số lượng','rau quang hợp mạnh trong nước'],'Nước sạch là môi trường nhược trương so với tế bào.'],
    ['Vì sao ngâm quả mơ với đường, sau một thời gian nước quả tiết ra ngoài?','đường tạo môi trường ưu trương làm nước trong quả thẩm thấu ra ngoài',['đường làm nóng quả mơ','vi khuẩn tiết ra nước','quả mơ hô hấp tạo nước'],'Đồng thời đường khuếch tán vào trong quả.'],
    ['Vì sao bón quá nhiều phân hoá học có thể làm cây bị héo, chết?','dung dịch đất trở nên ưu trương, rễ không hút được nước',['phân hoá học làm tăng quang hợp quá mức','dung dịch đất trở nên nhược trương, rễ bị vỡ','phân hoá học làm lá mọc quá nhiều'],'Nước đi từ tế bào rễ ra đất.']]],
  q2:['TH',[
    ['Cho tế bào hồng cầu người vào nước cất, hiện tượng xảy ra là','tế bào hút nước, trương lên rồi vỡ',['tế bào mất nước, nhăn nheo','tế bào giữ nguyên hình dạng','tế bào co nguyên sinh'],'Hồng cầu không có thành tế bào nên bị vỡ trong môi trường nhược trương.'],
    ['Cho tế bào thực vật vào nước cất, tế bào không bị vỡ vì','có thành tế bào vững chắc',['không hút nước','có màng nhân kép','có nhiều lục lạp'],'Thành tế bào tạo áp lực chống lại sự trương nước.'],
    ['Dung dịch truyền tĩnh mạch cho người bệnh thường là dung dịch NaCl 0,9% vì dung dịch này','đẳng trương so với máu',['ưu trương so với máu','nhược trương so với máu','không chứa chất tan'],'Hồng cầu giữ nguyên hình dạng trong dung dịch đẳng trương.']]],
  q3:['TH',[
    ['Khi tăng dần nồng độ chất tan bên ngoài, tốc độ khuếch tán tăng cường tăng đến một mức rồi không tăng nữa vì','tất cả các protein vận chuyển đã hoạt động tối đa',['tế bào hết ATP','lớp kép phospholipid bị phá huỷ','chất tan bị phân giải'],'Khác với khuếch tán đơn giản, khuếch tán tăng cường phụ thuộc số lượng protein vận chuyển.'],
    ['Tế bào rễ cây hấp thụ K^+ từ dung dịch đất có nồng độ K^+ thấp hơn trong tế bào bằng cách','vận chuyển chủ động',['khuếch tán đơn giản','thẩm thấu','ẩm bào'],'Ngược chiều gradient nồng độ nên phải tốn ATP.'],
    ['Bạch cầu tiêu diệt vi khuẩn bằng cách','thực bào',['ẩm bào','thẩm thấu','khuếch tán tăng cường'],'Màng tế bào bạch cầu bao lấy vi khuẩn tạo thành túi thực bào.']]]});
DT(10,{d1:['VD','Ba tế bào thực vật cùng loại được đặt vào ba cốc dung dịch A, B, C. Sau 10 phút: tế bào ở cốc A có nguyên sinh chất tách khỏi thành; tế bào ở cốc B trương nước tối đa; tế bào ở cốc C không thay đổi.',[
  ['Dung dịch A ưu trương so với tế bào.','Dung dịch A nhược trương so với tế bào.','Tế bào mất nước nên co nguyên sinh.'],
  ['Dung dịch B nhược trương so với tế bào.','Dung dịch B ưu trương so với tế bào.','Tế bào hút nước nên trương lên.'],
  ['Trong cốc C, lượng nước đi vào bằng lượng nước đi ra khỏi tế bào.','Trong cốc C, các phân tử nước ngừng di chuyển qua màng.','Dung dịch đẳng trương: nước vẫn di chuyển nhưng cân bằng.'],
  ['Nồng độ chất tan của ba dung dịch xếp theo thứ tự A lớn hơn C, C lớn hơn B.','Nồng độ chất tan của ba dung dịch xếp theo thứ tự B lớn hơn C, C lớn hơn A.','Ưu trương > đẳng trương > nhược trương.']]],
 d2:['VD','Người ta đo tốc độ hấp thụ chất X và chất Y của tế bào khi tăng dần nồng độ của chúng ở bên ngoài. Tốc độ hấp thụ chất X tăng đều theo nồng độ. Tốc độ hấp thụ chất Y tăng đến một mức rồi giữ nguyên. Khi thêm chất ức chế tạo ATP, tốc độ hấp thụ cả hai chất không đổi.',[
  ['Chất X khuếch tán trực tiếp qua lớp kép phospholipid.','Chất X được vận chuyển chủ động qua màng.','Tốc độ tăng đều theo nồng độ, không cần ATP.'],
  ['Chất Y đi qua màng nhờ protein vận chuyển.','Chất Y đi trực tiếp qua lớp kép phospholipid.','Tốc độ đạt ngưỡng khi mọi protein vận chuyển đã hoạt động tối đa.'],
  ['Sự hấp thụ cả hai chất đều là vận chuyển thụ động.','Sự hấp thụ cả hai chất đều là vận chuyển chủ động.','Không có ATP vẫn vận chuyển được.'],
  ['Chất X có thể là khí O2.','Chất X có thể là ion Na^+.','Ion Na^+ mang điện, không đi trực tiếp qua lớp kép phospholipid.']]]});
CTL(10,{t1:['VD','So sánh khuếch tán tăng cường và vận chuyển chủ động.',[
  ['Nêu điểm giống nhau và khác nhau của hai hình thức.',[['Giống nhau: đều cần protein vận chuyển trên màng.',.25],['Khuếch tán tăng cường: theo chiều gradient nồng độ, không tốn ATP; vận chuyển chủ động: ngược chiều gradient nồng độ, tốn ATP.',.25]]],
  ['Vì sao vận chuyển chủ động cần thiết cho tế bào? Nêu ví dụ.',[['Giúp tế bào lấy được các chất cần thiết ngay cả khi nồng độ bên ngoài thấp hơn bên trong.',.25],['Ví dụ: tế bào rễ hấp thụ ion khoáng, tế bào ống thận tái hấp thu glucose.',.25]]]]]});
/* ---------------- Bài 11. Thực hành: Thí nghiệm co và phản co nguyên sinh ---------------- */
KP(11,'p','NB','thí nghiệm co và phản co nguyên sinh',[
  ['Dung dịch muối NaCl được nhỏ vào tiêu bản để gây co nguyên sinh.','Nước cất được nhỏ vào tiêu bản để gây co nguyên sinh.','Nước cất dùng để gây phản co nguyên sinh.'],
  ['Khi co nguyên sinh, khối nguyên sinh chất co lại và tách khỏi thành tế bào.','Khi co nguyên sinh, thành tế bào co lại và tách khỏi màng tế bào.','Thành tế bào vững chắc, gần như không co.'],
  ['Phản co nguyên sinh xảy ra khi tế bào đang co nguyên sinh hút nước trở lại.','Phản co nguyên sinh xảy ra khi tế bào tiếp tục mất nước.','Khối nguyên sinh chất trở lại sát thành tế bào.'],
  ['Lá thài lài tía được chọn vì tế bào lớn, có sắc tố nên dễ quan sát.','Lá thài lài tía được chọn vì tế bào không có thành.','Sắc tố làm rõ ranh giới khối nguyên sinh chất.'],
  ['Dung dịch muối có nồng độ càng cao thì co nguyên sinh xảy ra càng nhanh.','Dung dịch muối có nồng độ càng thấp thì co nguyên sinh xảy ra càng nhanh.','Chênh lệch nồng độ càng lớn, nước đi ra càng nhanh.'],
  ['Chỉ tế bào sống mới co nguyên sinh.','Tế bào đã chết vẫn co nguyên sinh bình thường.','Màng tế bào chết mất tính thấm chọn lọc.']]);
CH(11,{
  q1:['NB',[
    ['Khi thay dung dịch muối trong tiêu bản bằng nước cất, người ta nhỏ nước cất ở một phía của lamen và','dùng giấy thấm hút ở phía đối diện',['nhấc lamen lên lau khô','đun nóng lam kính','lắc mạnh lam kính'],'Nước được kéo qua dưới lamen, thay thế dung dịch muối.'],
    ['Mẫu vật thường dùng trong thí nghiệm co nguyên sinh là','lớp biểu bì lá thài lài tía',['niêm mạc miệng','tế bào máu người','sợi nấm mốc đã sấy khô'],'Tế bào thực vật sống, có thành tế bào và có sắc tố.'],
    ['Hoá chất gây co nguyên sinh trong thí nghiệm là','dung dịch NaCl',['nước cất','dung dịch iodine','cồn tuyệt đối'],'Dung dịch NaCl tạo môi trường ưu trương.']]],
  q2:['TH',[
    ['Sau khi nhỏ dung dịch muối, các khí khổng trên tiêu bản thường đóng lại vì','tế bào khí khổng mất nước',['tế bào khí khổng hút nước','tế bào khí khổng phân chia','tế bào khí khổng quang hợp mạnh'],'Tế bào khí khổng mất nước thì xẹp xuống, lỗ khí đóng.'],
    ['Sau khi nhỏ nước cất, các khí khổng trên tiêu bản mở ra vì','tế bào khí khổng hút nước, trương lên',['tế bào khí khổng mất nước','tế bào khí khổng bị vỡ','muối đi vào tế bào khí khổng'],'Thành phía trong dày hơn nên khi trương nước, tế bào cong lại làm lỗ khí mở.'],
    ['Khoảng trống giữa thành tế bào và khối nguyên sinh chất khi co nguyên sinh chứa','dung dịch muối từ bên ngoài',['không khí','dịch nhân','chất nền lục lạp'],'Thành tế bào thấm tự do nên dung dịch bên ngoài đi qua được.']]],
  q3:['VD',[
    ['Đun sôi lát biểu bì lá trong 5 phút rồi nhỏ dung dịch muối đậm đặc, kết quả là','không xảy ra co nguyên sinh',['co nguyên sinh nhanh hơn','phản co nguyên sinh','tế bào vỡ thành tế bào'],'Tế bào đã chết, màng mất tính thấm chọn lọc.'],
    ['Để tiêu bản trong dung dịch muối đậm đặc quá lâu rồi mới nhỏ nước cất thì tế bào không phản co nguyên sinh được vì','tế bào đã chết',['nước cất là môi trường ưu trương','thành tế bào bị hoà tan','muối đã bay hơi hết'],'Mất nước quá lâu làm tế bào chết.'],
    ['Có thể xác định một mô thực vật còn sống hay đã chết bằng cách','cho vào dung dịch ưu trương và quan sát có co nguyên sinh hay không',['nhuộm iodine và quan sát màu xanh tím','đo chiều dài tế bào','cân khối lượng mô'],'Chỉ tế bào sống mới co nguyên sinh.']]],
  q4:['TH',[
    ['Trong thí nghiệm, quan sát tế bào ở trạng thái bình thường trước khi nhỏ dung dịch muối nhằm mục đích','làm đối chứng để so sánh',['làm tế bào chết','làm tế bào mất sắc tố','tăng nồng độ muối'],'Có đối chứng mới nhận ra sự thay đổi.'],
    ['Nếu nhỏ dung dịch NaCl quá loãng, không thấy co nguyên sinh vì','dung dịch chưa ưu trương so với tế bào',['muối đi vào làm vỡ tế bào','tế bào không có màng','dung dịch loãng làm tế bào chết'],'Cần nồng độ chất tan bên ngoài cao hơn trong tế bào.']]]});
HD(11,{h1:['TH','Thứ tự nào sau đây đúng với các bước quan sát co nguyên sinh?','Tách biểu bì → làm tiêu bản với nước → quan sát → nhỏ dung dịch muối → quan sát.',['Nhỏ dung dịch muối → tách biểu bì → sấy khô → quan sát.','Tách biểu bì → đun sôi → nhỏ dung dịch muối → quan sát.','Nhỏ nước cất → quan sát phản co nguyên sinh → tách biểu bì.'],'Cần quan sát tế bào bình thường trước để so sánh.']});
DB(11,{d1:['VD',r=>{const a=r.pick([2,3,4]),b=a*r.pick([2,3]),t=r.int(6,10),u=r.int(2,4);return{d:`Một nhóm làm hai tiêu bản biểu bì lá thài lài tía. Tiêu bản 1 nhỏ dung dịch NaCl ${a}%, tế bào co nguyên sinh rõ sau ${t} phút. Tiêu bản 2 nhỏ dung dịch NaCl ${b}%, tế bào co nguyên sinh rõ sau ${u} phút.`,i:[
  ['Cả hai dung dịch muối đều ưu trương so với tế bào.','Cả hai dung dịch muối đều nhược trương so với tế bào.','Tế bào ở cả hai tiêu bản đều mất nước.'],
  ['Nồng độ muối càng cao thì co nguyên sinh diễn ra càng nhanh.','Nồng độ muối càng cao thì co nguyên sinh diễn ra càng chậm.',`${b}% chỉ mất ${u} phút, ${a}% mất ${t} phút.`],
  ['Ở tiêu bản 2, nước đi ra khỏi tế bào nhanh hơn ở tiêu bản 1.','Ở tiêu bản 2, muối đẩy nước đi vào tế bào.','Chênh lệch nồng độ lớn hơn nên nước đi ra nhanh hơn.'],
  ['Thay dung dịch muối bằng nước cất, các tế bào còn sống sẽ phản co nguyên sinh.','Thay dung dịch muối bằng nước cất, các tế bào còn sống sẽ co nguyên sinh mạnh hơn.','Nước cất nhược trương so với tế bào.']]}}]});
BG(11,'b',['TH','VD'],{a:'Khi đặt tế bào # thì',b:'Tế bào ở trường hợp nào sau đây sẽ #?',c:'hiện tượng xảy ra với tế bào trong các dung dịch',p:'Khi đặt tế bào # thì tế bào @'},[
  ['thực vật vào dung dịch NaCl đậm đặc','mất nước, co nguyên sinh'],['thực vật vào nước cất','hút nước, trương lên nhưng không vỡ'],['hồng cầu vào nước cất','hút nước, trương lên và vỡ'],['hồng cầu vào dung dịch NaCl đậm đặc','mất nước, nhăn nheo'],['hồng cầu vào dung dịch NaCl 0,9%','giữ nguyên hình dạng']]);
DT(11,{d2:['VD','Một học sinh làm tiêu bản biểu bì lá thài lài tía, quan sát theo ba bước: (1) nhỏ nước cất; (2) thay bằng dung dịch NaCl 5%; (3) thay lại bằng nước cất.',[
  ['Ở bước 2, khối nguyên sinh chất tách dần khỏi thành tế bào.','Ở bước 2, khối nguyên sinh chất ép sát vào thành tế bào.','Tế bào mất nước trong dung dịch ưu trương.'],
  ['Ở bước 3 xảy ra hiện tượng phản co nguyên sinh.','Ở bước 3 xảy ra hiện tượng co nguyên sinh.','Tế bào hút nước trở lại.'],
  ['Ở bước 2, khí khổng đóng.','Ở bước 2, khí khổng mở rộng nhất.','Tế bào khí khổng mất nước nên lỗ khí đóng.'],
  ['Thí nghiệm chứng tỏ màng tế bào sống có tính thấm chọn lọc.','Thí nghiệm chứng tỏ thành tế bào có tính thấm chọn lọc.','Nước đi qua nhanh, chất tan khó đi qua màng.']]]});
CTL(11,{t1:['TH','Một học sinh cho lát biểu bì hành tím vào dung dịch đường đậm đặc rồi quan sát dưới kính hiển vi.',[
  ['Mô tả và giải thích hiện tượng quan sát được.',[['Khối nguyên sinh chất màu tím co lại, tách khỏi thành tế bào (co nguyên sinh).',.25],['Dung dịch đường ưu trương nên nước trong tế bào thẩm thấu ra ngoài.',.25]]],
  ['Làm thế nào để tế bào trở lại trạng thái ban đầu? Giải thích.',[['Thay dung dịch đường bằng nước cất (nhỏ nước ở một phía, dùng giấy thấm hút ở phía đối diện).',.25],['Nước đi vào tế bào làm khối nguyên sinh chất trương lên, trở lại sát thành tế bào (phản co nguyên sinh).',.25]]]]]});
/* ---------------- Bài 12. Truyền tin tế bào ---------------- */
KP(12,'p','NB','truyền tin tế bào',[
  ['Truyền tin trong tế bào gồm ba giai đoạn: tiếp nhận, truyền tín hiệu và đáp ứng.','Truyền tin trong tế bào chỉ có một giai đoạn là đáp ứng.','Đáp ứng là giai đoạn cuối của quá trình.'],
  ['Tế bào tiếp nhận tín hiệu nhờ các protein thụ thể.','Tế bào tiếp nhận tín hiệu nhờ các phân tử cellulose.','Thụ thể có thể ở trên màng hoặc trong tế bào chất.'],
  ['Mỗi loại thụ thể chỉ liên kết với tín hiệu phù hợp.','Một thụ thể liên kết được với mọi loại tín hiệu.','Thụ thể và tín hiệu khớp nhau như ổ khoá và chìa khoá.'],
  ['Hormone tan trong lipid như steroid có thụ thể nằm bên trong tế bào.','Hormone tan trong lipid như steroid luôn có thụ thể nằm trên thành tế bào.','Steroid đi qua được lớp kép phospholipid vào trong tế bào.'],
  ['Cùng một tín hiệu có thể gây ra các đáp ứng khác nhau ở các loại tế bào khác nhau.','Cùng một tín hiệu luôn gây ra đáp ứng như nhau ở mọi tế bào.','Các loại tế bào khác nhau về thụ thể, con đường truyền tín hiệu và protein đáp ứng.'],
  ['Đáp ứng của tế bào có thể là đóng, mở gene hoặc thay đổi hoạt động chuyển hoá.','Đáp ứng của tế bào chỉ có thể là phân chia tế bào.','Đáp ứng rất đa dạng: đóng mở gene, vận động, phân bào, chuyển hoá.'],
  ['Hormone truyền tin đến tế bào đích ở xa nhờ dòng máu.','Hormone chỉ truyền tin cho tế bào nằm sát bên cạnh.','Đây là kiểu truyền tin nội tiết.']]);
BG(12,'b',['NB','TH'],{a:'Trong truyền tin giữa các tế bào, # là kiểu',b:'Kiểu truyền tin nào sau đây là kiểu #?',c:'các kiểu truyền tin giữa các tế bào',p:'# là kiểu @'},[
  ['truyền tin nội tiết','tín hiệu là hormone được máu đưa đến tế bào đích ở xa'],['truyền tin cận tiết','tín hiệu tiết ra dịch ngoại bào, tác động đến các tế bào lân cận'],['truyền tin qua synapse','tế bào thần kinh giải phóng chất trung gian hoá học vào khe synapse'],['truyền tin trực tiếp','tín hiệu đi qua mối nối giữa hai tế bào tiếp giáp hoặc qua tiếp xúc bề mặt']]);
CH(12,{
  q1:['NB',[
    ['Trong truyền tin nội bào, giai đoạn tín hiệu liên kết với thụ thể gọi là giai đoạn','tiếp nhận tín hiệu',['truyền tín hiệu','đáp ứng tín hiệu','phân giải tín hiệu'],'Tiếp nhận là giai đoạn đầu tiên.'],
    ['Phân tử nào sau đây <b>không</b> đóng vai trò là tín hiệu giữa các tế bào?','cellulose',['hormone','chất trung gian hoá học','khí NO'],'Cellulose cấu tạo thành tế bào thực vật.'],
    ['Thụ thể tế bào có bản chất chủ yếu là','protein',['lipid','carbohydrate','nucleic acid'],'Protein có cấu trúc không gian đặc trưng để liên kết với tín hiệu.']]],
  q2:['TH',[
    ['Vì sao insulin có thụ thể nằm trên màng tế bào?','insulin là protein, không đi qua được màng tế bào',['insulin tan trong lipid','insulin là steroid','insulin chỉ có ở ngoài cơ thể'],'Phân tử lớn, tan trong nước phải có thụ thể ở màng.'],
    ['Vì sao testosterone có thụ thể nằm trong tế bào chất?','testosterone là steroid, đi qua được lớp kép phospholipid',['testosterone là protein lớn','testosterone mang điện tích','testosterone không tan trong lipid'],'Phức hợp hormone – thụ thể đi vào nhân hoạt hoá gene.'],
    ['Trong tế bào, tín hiệu được khuếch đại nhờ','chuỗi các phân tử truyền tin, mỗi phân tử hoạt hoá nhiều phân tử tiếp theo',['số lượng thụ thể giảm dần','tín hiệu tự nhân đôi','tín hiệu bị phân giải ngay'],'Nhờ vậy một lượng nhỏ tín hiệu gây ra đáp ứng lớn.']]],
  q3:['VD',[
    ['Một người có lượng insulin trong máu bình thường nhưng thụ thể insulin trên tế bào gan, cơ bị hỏng. Hậu quả là','nồng độ glucose trong máu tăng cao',['nồng độ glucose trong máu giảm thấp','cơ thể ngừng tiết insulin','tế bào gan hấp thụ glucose nhanh hơn'],'Tế bào không nhận được tín hiệu nên không tăng hấp thụ glucose (đái tháo đường type 2).'],
    ['Một loại thuốc liên kết với thụ thể của chất trung gian gây đau nhưng không hoạt hoá thụ thể. Tác dụng của thuốc là','giảm đau do ngăn tín hiệu đến tế bào',['tăng cảm giác đau','làm tăng số tế bào thần kinh','phá huỷ chất trung gian'],'Thuốc chiếm chỗ của tín hiệu trên thụ thể.'],
    ['Adrenaline làm tim đập nhanh nhưng lại làm tế bào gan phân giải glycogen. Nguyên nhân là hai loại tế bào khác nhau về','con đường truyền tin và protein đáp ứng',['bộ nhiễm sắc thể','loại đường trong DNA','loại hormone nhận được'],'Cùng tín hiệu nhưng các protein bên trong tế bào khác nhau.']]]});
HD(12,{h1:['TH','Trình tự nào sau đây đúng với quá trình truyền tin của hormone tan trong nước?','Hormone → thụ thể trên màng → chuỗi truyền tin nội bào → đáp ứng.',['Hormone → nhân tế bào → thụ thể trên màng → đáp ứng.','Đáp ứng → thụ thể trên màng → hormone → chuỗi truyền tin nội bào.','Hormone → chuỗi truyền tin nội bào → thụ thể trên màng → đáp ứng.'],'Hormone tan trong nước không qua được màng nên thụ thể nằm trên màng.']});
PL(12,'l',['TH','VD'],{n:'Hormone',p:'có thụ thể nằm bên trong tế bào',g:'Hormone steroid tan trong lipid nên đi qua màng và gặp thụ thể ở bên trong tế bào; hormone protein, peptide, adrenaline có thụ thể trên màng'},['testosterone','estrogen','progesterone','cortisol'],['insulin','glucagon','adrenaline','hormone sinh trưởng GH']);
DT(12,{d1:['VD','Khi vận động mạnh, tuyến trên thận tiết adrenaline vào máu. Adrenaline gắn vào thụ thể trên màng tế bào gan, hoạt hoá một chuỗi protein, cuối cùng enzyme phân giải glycogen thành glucose được hoạt hoá.',[
  ['Đây là kiểu truyền tin nội tiết.','Đây là kiểu truyền tin qua synapse.','Tín hiệu là hormone được máu vận chuyển.'],
  ['Adrenaline gắn vào thụ thể là giai đoạn tiếp nhận tín hiệu.','Adrenaline gắn vào thụ thể là giai đoạn đáp ứng.','Đáp ứng là glycogen bị phân giải.'],
  ['Đáp ứng của tế bào gan là tăng phân giải glycogen thành glucose.','Đáp ứng của tế bào gan là tăng tổng hợp glycogen.','Glucose đi vào máu cung cấp năng lượng cho cơ.'],
  ['Tế bào không có thụ thể với adrenaline thì không đáp ứng với tín hiệu này.','Mọi tế bào trong cơ thể đều đáp ứng như nhau với adrenaline.','Cần có thụ thể phù hợp mới tiếp nhận được tín hiệu.']]]});
CTL(12,{t1:['TH','Các tế bào trong cơ thể đa bào thường xuyên truyền tin cho nhau.',[
  ['Nêu ba giai đoạn của quá trình truyền tin trong tế bào.',[['Tiếp nhận tín hiệu: tín hiệu liên kết với thụ thể đặc hiệu.',.25],['Truyền tín hiệu: tín hiệu được chuyển qua chuỗi các phân tử truyền tin trong tế bào; sau đó là đáp ứng: tế bào thay đổi hoạt động.',.25]]],
  ['Vì sao cùng một hormone lại gây ra đáp ứng khác nhau ở các loại tế bào khác nhau?',[['Các loại tế bào có thụ thể, con đường truyền tín hiệu khác nhau.',.25],['Các protein đáp ứng trong từng loại tế bào khác nhau.',.25]]]]]});
/* ---------------- Bài 13. Khái quát về chuyển hoá vật chất và năng lượng ---------------- */
KP(13,'p','NB','chuyển hoá năng lượng, ATP và enzyme',[
  ['ATP gồm adenine, đường ribose và ba gốc phosphate.','ATP gồm adenine, đường deoxyribose và hai gốc phosphate.','Phân tử có hai gốc phosphate là ADP.'],
  ['ATP được coi là “đồng tiền” năng lượng của tế bào.','Lipid được coi là “đồng tiền” năng lượng của tế bào.','ATP cung cấp năng lượng cho mọi hoạt động sống ngay khi cần.'],
  ['Dạng năng lượng chính được tích luỹ và sử dụng trong tế bào là hoá năng.','Dạng năng lượng chính được tích luỹ và sử dụng trong tế bào là điện năng.','Hoá năng nằm trong các liên kết hoá học.'],
  ['Enzyme làm giảm năng lượng hoạt hoá của phản ứng.','Enzyme làm tăng năng lượng hoạt hoá của phản ứng.','Nhờ đó phản ứng xảy ra nhanh ở điều kiện bình thường của cơ thể.'],
  ['Mỗi enzyme thường chỉ xúc tác cho một hoặc một nhóm phản ứng nhất định.','Mỗi enzyme xúc tác được cho mọi phản ứng trong tế bào.','Trung tâm hoạt động chỉ khớp với cơ chất tương ứng.'],
  ['Enzyme không bị biến đổi sau phản ứng.','Enzyme bị tiêu hao hết sau mỗi phản ứng.','Enzyme được giải phóng và tiếp tục xúc tác cho phản ứng khác.'],
  ['Trong ức chế ngược, sản phẩm cuối của chuỗi chuyển hoá ức chế enzyme ở đầu chuỗi.','Trong ức chế ngược, cơ chất đầu tiên ức chế enzyme ở cuối chuỗi.','Nhờ vậy tế bào không tạo ra thừa sản phẩm.']]);
BG(13,'b',['NB','TH'],{a:'Cơ chất của enzyme # là',b:'Enzyme nào sau đây có cơ chất là #?',c:'enzyme và cơ chất',p:'Cơ chất của enzyme # là @'},[
  ['amylase','tinh bột'],['pepsin','protein'],['lipase','lipid'],['cellulase','cellulose'],['lactase','lactose'],['catalase','H2O2']]);
PL(13,'l',['TH','VD'],{n:'Hoạt động',p:'cần sử dụng năng lượng từ ATP',g:'ATP dùng cho tổng hợp các chất, vận chuyển chủ động, sinh công cơ học'},['co cơ','tổng hợp protein','vận chuyển Na^+ ngược chiều gradient nồng độ','nhân đôi DNA','thực bào vi khuẩn'],['khuếch tán O2 qua màng','thẩm thấu nước qua màng','khuếch tán CO2 từ máu ra phế nang','khuếch tán K^+ qua kênh theo chiều gradient nồng độ']);
CH(13,{
  q1:['TH',[
    ['ATP giải phóng năng lượng bằng cách','phá vỡ liên kết giữa các gốc phosphate',['phá vỡ liên kết trong phân tử adenine','phá vỡ vòng đường ribose','kết hợp thêm một gốc phosphate'],'ATP → ADP + P<sub>i</sub> + năng lượng.'],
    ['Khi nhiệt độ tăng cao quá mức tối ưu, hoạt tính enzyme giảm nhanh vì','enzyme bị biến tính',['cơ chất bay hơi hết','enzyme chuyển thành lipid','năng lượng hoạt hoá giảm'],'Enzyme là protein, mất cấu trúc không gian ở nhiệt độ cao.'],
    ['Khi lượng enzyme không đổi, tăng nồng độ cơ chất đến một mức nào đó thì tốc độ phản ứng không tăng nữa vì','tất cả trung tâm hoạt động của enzyme đã bão hoà cơ chất',['enzyme bị tiêu hao hết','cơ chất làm biến tính enzyme','sản phẩm biến lại thành cơ chất'],'Muốn tăng tiếp phải tăng lượng enzyme.']]],
  q2:['VD',[
    ['Nhai kĩ cơm trong miệng thấy có vị ngọt vì','amylase trong nước bọt phân giải tinh bột thành đường',['pepsin phân giải protein','lipase phân giải lipid','cơm tan trong nước bọt'],'Sản phẩm là đường maltose.'],
    ['Khi hầm thịt cho thêm vài lát đu đủ xanh hoặc dứa thì thịt nhanh mềm vì trong các quả này có','enzyme phân giải protein',['enzyme phân giải tinh bột','nhiều nước','nhiều chất béo'],'Papain ở đu đủ, bromelain ở dứa là enzyme phân giải protein.'],
    ['Một số người uống sữa bị đau bụng, tiêu chảy vì cơ thể thiếu enzyme','lactase',['pepsin','amylase','catalase'],'Lactose không được phân giải sẽ bị vi khuẩn đường ruột lên men.'],
    ['Pepsin hoạt động mạnh nhất ở dạ dày vì','pH dạ dày thấp, phù hợp với pH tối ưu của pepsin',['dạ dày có nhiệt độ cao hơn ruột','dạ dày có nhiều tinh bột','pepsin là lipid nên tan trong acid'],'pH tối ưu của pepsin khoảng 2.']]],
  q3:['NB',[
    ['Phần của enzyme liên kết với cơ chất gọi là','trung tâm hoạt động',['trung tâm điều hoà gene','nhóm phosphate','gốc đường'],'Cấu hình không gian của trung tâm hoạt động khớp với cơ chất.'],
    ['Bản chất hoá học của phần lớn enzyme là','protein',['lipid','carbohydrate','steroid'],'Một số enzyme còn có thêm cofactor.'],
    ['Năng lượng tồn tại trong các liên kết hoá học là','thế năng',['động năng','nhiệt năng','cơ năng'],'Hoá năng là một dạng thế năng.']]]});
{
const dt=(ten,xl,xs,v)=>hinhDuong({x:xs,y:[100,20],xl,yl:'Hoạt tính (%)',d:[[ten,v]]});
DB(13,{d1:['VD',r=>{const [T,V]=r.pick([[[0,10,20,30,40,50,60],[5,18,40,75,100,45,3]],[[0,10,20,30,40,50,60],[8,20,45,85,96,35,2]]]),m=V.indexOf(Math.max(...V));return{d:`Đồ thị cho biết hoạt tính của một enzyme ở người theo nhiệt độ.${dt('E','Nhiệt độ (°C)',T,V)}`,i:[
  [`Trong các nhiệt độ đã đo, enzyme hoạt động mạnh nhất ở ${T[m]} °C.`,`Trong các nhiệt độ đã đo, enzyme hoạt động mạnh nhất ở ${T[m]-20} °C.`,`Hoạt tính cao nhất (${V[m]}%) ở ${T[m]} °C.`],
  ['Từ 0 °C đến 40 °C, hoạt tính enzyme tăng theo nhiệt độ.','Từ 0 °C đến 40 °C, hoạt tính enzyme giảm theo nhiệt độ.','Đường biểu diễn đi lên.'],
  ['Ở 60 °C, enzyme gần như mất hoạt tính do bị biến tính.','Ở 60 °C, enzyme gần như mất hoạt tính do hết cơ chất.','Nhiệt độ cao phá vỡ cấu trúc không gian của protein.'],
  ['Người sốt cao kéo dài nguy hiểm một phần vì hoạt tính của enzyme bị giảm.','Người sốt càng cao thì mọi enzyme hoạt động càng tốt.','Quá nhiệt độ tối ưu, hoạt tính enzyme giảm nhanh.']]}}],
 d2:['VD',r=>{const X=[1,2,3,4,5,6,7,8,9],A=[50,100,60,20,5,0,0,0,0],B=[0,0,0,5,30,75,100,70,25];return{d:`Đồ thị cho biết hoạt tính của pepsin (nét liền) và amylase nước bọt (nét đứt) theo độ pH.${hinhDuong({x:X,y:[100,20],xl:'pH',yl:'Hoạt tính (%)',d:[['pepsin',A],['amylase',B]]})}`,i:[
  ['pH tối ưu của pepsin khoảng 2.'.replace('khoảng 2.','nằm trong vùng acid.'),'pH tối ưu của pepsin nằm trong vùng kiềm.','Pepsin hoạt động mạnh nhất ở pH = 2.'],
  ['Amylase nước bọt hoạt động mạnh nhất ở môi trường trung tính.','Amylase nước bọt hoạt động mạnh nhất ở môi trường acid mạnh.','pH tối ưu của amylase nước bọt khoảng 7.'],
  ['Khi thức ăn xuống dạ dày, amylase nước bọt ngừng hoạt động.','Khi thức ăn xuống dạ dày, amylase nước bọt hoạt động mạnh hơn.','pH của dạ dày khoảng 2, amylase mất hoạt tính.'],
  ['Mỗi enzyme có khoảng pH phù hợp riêng.','Mọi enzyme đều có cùng một pH tối ưu.','Hai đường biểu diễn có đỉnh ở hai vị trí khác nhau.']]}}]});
}
BT(13,{n1:[['VD','VD'],r=>{const n=r.pick([2,4,5,8]),e=r.pick([200,500,600]),t=r.int(2,6);return{d:`Mỗi phân tử enzyme X phân giải được ${e} phân tử cơ chất trong 1 giây.`,h:`số phân tử cơ chất mà ${n} phân tử enzyme X phân giải được trong ${t} giây, khi cơ chất luôn dư`,a:n*e*t,u:'phân tử',w:[n*e,e*t,n*e*t*10],s:`${n} · ${e} · ${t} = ${so(n*e*t)} phân tử. Enzyme không bị mất đi sau phản ứng nên tiếp tục xúc tác.`}},'nlc']});
CTL(13,{t1:['VD','Một nhóm cho cùng lượng amylase vào ba ống nghiệm chứa hồ tinh bột, đặt ở 0 °C, 37 °C và 90 °C. Sau 15 phút nhỏ iodine vào từng ống.',[
  ['Dự đoán màu ở mỗi ống và giải thích.',[['Ống 37 °C không có màu xanh tím vì tinh bột đã bị amylase phân giải.',.25],['Ống 0 °C có màu xanh tím vì enzyme hoạt động rất yếu ở nhiệt độ thấp.',.25],['Ống 90 °C có màu xanh tím vì enzyme bị biến tính.',.25]]],
  ['Nếu đưa ống 0 °C và ống 90 °C về 37 °C thì ống nào enzyme hoạt động trở lại?',[['Ống 0 °C, vì nhiệt độ thấp chỉ làm enzyme giảm hoạt động chứ không làm biến tính.',.25]]]]]});
/* ---------------- Bài 14. Phân giải và tổng hợp các chất trong tế bào ---------------- */
KP(14,'p','NB','phân giải và tổng hợp các chất trong tế bào',[
  ['Hô hấp tế bào gồm ba giai đoạn: đường phân, chu trình Krebs và chuỗi truyền electron.','Hô hấp tế bào gồm hai giai đoạn: pha sáng và pha tối.','Pha sáng, pha tối là hai pha của quang hợp.'],
  ['Đường phân diễn ra ở tế bào chất và không cần oxygen.','Đường phân diễn ra ở màng trong ti thể và cần oxygen.','Chuỗi truyền electron diễn ra ở màng trong ti thể, cần oxygen.'],
  ['Chuỗi truyền electron là giai đoạn tạo ra nhiều ATP nhất.','Đường phân là giai đoạn tạo ra nhiều ATP nhất.','Đường phân chỉ thu được 2 ATP từ một phân tử glucose.'],
  ['Lên men không có chuỗi truyền electron nên tạo ít ATP hơn hô hấp hiếu khí.','Lên men tạo nhiều ATP hơn hô hấp hiếu khí.','Một glucose lên men chỉ thu được 2 ATP.'],
  ['Pha sáng của quang hợp diễn ra ở màng thylakoid, tạo ATP, NADPH và O2.','Pha sáng của quang hợp diễn ra ở chất nền lục lạp, tạo glucose.','Glucose được tổng hợp ở pha tối (chu trình Calvin).'],
  ['Pha tối của quang hợp sử dụng ATP, NADPH để cố định CO2 thành đường.','Pha tối của quang hợp phân li nước, giải phóng O2.','Quang phân li nước diễn ra ở pha sáng.'],
  ['Tổng hợp các chất là quá trình tiêu tốn năng lượng.','Tổng hợp các chất là quá trình giải phóng năng lượng.','Phân giải các chất mới giải phóng năng lượng.'],
  ['Oxygen thải ra trong quang hợp ở thực vật có nguồn gốc từ nước.','Oxygen thải ra trong quang hợp ở thực vật có nguồn gốc từ CO2.','Oxygen được tạo ra khi quang phân li nước.']]);
BG(14,'b',['NB','TH'],{a:'Trong tế bào nhân thực, # diễn ra ở',b:'Giai đoạn nào sau đây diễn ra ở #?',c:'nơi diễn ra các giai đoạn chuyển hoá',p:'# diễn ra ở @'},[
  ['đường phân','tế bào chất (bào tương)'],['chu trình Krebs','chất nền ti thể'],['chuỗi truyền electron hô hấp','màng trong ti thể'],['pha sáng của quang hợp','màng thylakoid'],['chu trình Calvin','chất nền lục lạp']]);
BG(14,'c',['TH','VD'],{a:'Sản phẩm của # là',b:'Quá trình nào sau đây tạo ra #?',c:'sản phẩm của các quá trình chuyển hoá',p:'Sản phẩm của # là @'},[
  ['đường phân','pyruvate, ATP, NADH'],['lên men ethanol','ethanol và CO2'],['lên men lactate','lactate (lactic acid)'],['pha sáng của quang hợp','O2, ATP, NADPH'],['chu trình Calvin','đường (G3P, từ đó tạo glucose)']]);
CH(14,{
  q1:['VD',[
    ['Khi chạy nhanh trong thời gian dài, cơ bắp bị mỏi do','tế bào cơ thiếu O2 nên lên men tạo lactate',['tế bào cơ thừa O2','tế bào cơ lên men tạo ethanol','tế bào cơ quang hợp'],'Lactate tích tụ gây mỏi cơ.'],
    ['Khi làm bánh mì, bột nở phồng lên nhờ','nấm men lên men tạo CO2',['nấm men tạo O2','vi khuẩn tạo lactic acid','tinh bột hút nước'],'Bọt khí CO2 làm bột nở, ethanol bay hơi khi nướng.'],
    ['Khi ủ rượu, cần đậy kín bình ủ để','nấm men lên men trong điều kiện không có O2',['nấm men hô hấp hiếu khí mạnh hơn','ngăn CO2 thoát ra gây độc','nấm men quang hợp'],'Có O2 thì nấm men hô hấp hiếu khí, không tạo ethanol.'],
    ['Muốn bảo quản hạt giống lâu, người ta phơi khô hạt nhằm','giảm cường độ hô hấp của hạt',['tăng cường độ hô hấp của hạt','giúp hạt nảy mầm nhanh','giúp hạt quang hợp'],'Hàm lượng nước thấp thì enzyme hô hấp hoạt động yếu.']]],
  q2:['TH',[
    ['Hoá tổng hợp khác quang hợp ở điểm nào?','sử dụng năng lượng từ phản ứng oxi hoá các chất vô cơ',['không tạo ra chất hữu cơ','chỉ có ở thực vật','sử dụng năng lượng ánh sáng mạnh hơn'],'Ví dụ: vi khuẩn nitrate hoá, vi khuẩn oxi hoá sulfur.'],
    ['Quang khử ở vi khuẩn khác quang hợp ở thực vật ở điểm nào?','không giải phóng O2',['không dùng ánh sáng','không tạo chất hữu cơ','không dùng CO2'],'Vi khuẩn dùng H2S hoặc chất hữu cơ thay cho nước.'],
    ['Quan hệ giữa phân giải và tổng hợp trong tế bào là','phân giải cung cấp năng lượng và nguyên liệu cho tổng hợp, tổng hợp cung cấp chất hữu cơ cho phân giải',['hai quá trình hoàn toàn độc lập','phân giải dùng năng lượng của tổng hợp','tổng hợp chỉ xảy ra khi phân giải dừng hẳn'],'Hai quá trình trái ngược nhưng thống nhất với nhau.']]]});
PL(14,'l',['TH','TH'],{n:'Quá trình',p:'là quá trình tổng hợp các chất',kp:'là quá trình phân giải các chất',g:'Tổng hợp tạo chất phức tạp từ chất đơn giản và tích luỹ năng lượng'},['quang hợp','tổng hợp protein từ amino acid','nhân đôi DNA','tạo glycogen từ glucose'],['hô hấp tế bào','lên men rượu','đường phân','thuỷ phân tinh bột thành glucose']);
BT(14,{
  n1:[['VD','VD'],r=>{const n=r.int(2,20)*5,k=r.int(0,1);return{d:`Một tế bào nấm men lên men hoàn toàn ${n} phân tử glucose thành ethanol và CO2.`,h:k?'số phân tử CO2 tạo ra':'số phân tử ATP thu được',a:2*n,u:'phân tử',w:[n,32*n,6*n],s:k?`Mỗi glucose lên men tạo 2 ethanol và 2 CO2: 2 · ${n} = ${2*n}.`:`Mỗi glucose lên men thu được 2 ATP: 2 · ${n} = ${2*n}.`}}],
  n2:[['VD','VD'],r=>{const n=r.int(2,12)*3;return{d:`Quang hợp theo phương trình: 6CO2 + 6H2O → C6H12O6 + 6O2. Một lá cây hấp thụ ${n*6} mmol CO2.`,h:'số mmol glucose tạo thành theo lí thuyết',a:n,u:'mmol',w:[6*n,n*3,n*36],s:`Cứ 6 phân tử CO2 tạo 1 phân tử glucose: ${n*6} : 6 = ${n} mmol.`}}],
  n3:['VDC',r=>{const n=r.int(1,9)*10;return{d:`Khi có đủ O2, một tế bào nấm men thu được 32 ATP từ một phân tử glucose; khi không có O2 chỉ thu được 2 ATP. Tế bào này cần ${so(n*32)} ATP.`,h:'số phân tử glucose cần dùng khi lên men nhiều hơn khi hô hấp hiếu khí',a:n*16-n,u:'phân tử',w:[n*16,n,n*30],s:`Hiếu khí: ${so(n*32)} : 32 = ${n} glucose; lên men: ${so(n*32)} : 2 = ${n*16} glucose. Chênh lệch: ${n*16} − ${n} = ${n*15}.`}}]});
DT(14,{d1:['VD','Một nhóm cho nấm men vào hai bình chứa cùng lượng dung dịch glucose: bình 1 sục không khí liên tục, bình 2 đậy kín. Sau 24 giờ, bình 1 có nhiều tế bào nấm men hơn, bình 2 có mùi rượu.',[
  ['Ở bình 1, nấm men chủ yếu hô hấp hiếu khí.','Ở bình 1, nấm men chủ yếu lên men.','Bình 1 được cung cấp O2.'],
  ['Ở bình 2, nấm men lên men tạo ethanol.','Ở bình 2, nấm men lên men tạo lactic acid.','Mùi rượu là do ethanol.'],
  ['Từ một phân tử glucose, nấm men ở bình 1 thu được nhiều ATP hơn ở bình 2.','Từ một phân tử glucose, nấm men ở bình 2 thu được nhiều ATP hơn ở bình 1.','Hô hấp hiếu khí tạo khoảng 30 – 32 ATP, lên men chỉ tạo 2 ATP.'],
  ['Cả hai bình đều có khí CO2 sinh ra.','Chỉ bình 1 có khí CO2 sinh ra.','Hô hấp hiếu khí và lên men ethanol đều thải CO2.']]]});
CTL(14,{t1:['VD','Hô hấp tế bào và lên men đều phân giải glucose.',[
  ['So sánh hai quá trình về điều kiện oxygen, sản phẩm cuối và số ATP thu được từ một phân tử glucose.',[['Hô hấp tế bào cần O2, sản phẩm là CO2 và H2O, thu được khoảng 30 – 32 ATP.',.25],['Lên men không cần O2, sản phẩm là ethanol và CO2 hoặc lactate, thu được 2 ATP.',.25]]],
  ['Vì sao người tập thể dục nên khởi động kĩ, hít thở đều và sâu?',[['Cung cấp đủ O2 để tế bào cơ hô hấp hiếu khí, tạo nhiều ATP.',.25],['Hạn chế lên men tạo lactate gây mỏi cơ, chuột rút.',.25]]]]]});
/* ---------------- Bài 15. Thực hành: Ảnh hưởng của một số yếu tố đến hoạt tính của enzyme ---------------- */
KP(15,'p','NB','thí nghiệm về hoạt tính enzyme',[
  ['Amylase trong mầm lúa phân giải tinh bột thành đường.','Amylase trong mầm lúa phân giải protein thành amino acid.','Amylase có cơ chất là tinh bột.'],
  ['Dùng dung dịch iodine để phát hiện vùng tinh bột chưa bị phân giải.','Dùng dung dịch iodine để phát hiện lipid chưa bị phân giải.','Tinh bột gặp iodine cho màu xanh tím.'],
  ['Dịch ép quả dứa có enzyme phân giải protein trong lòng trắng trứng.','Dịch ép quả dứa có enzyme phân giải cellulose trong lòng trắng trứng.','Lòng trắng trứng là dung dịch protein.'],
  ['Đun sôi dịch chiết làm enzyme mất hoạt tính.','Đun sôi dịch chiết làm enzyme tăng hoạt tính.','Nhiệt độ cao làm enzyme biến tính.'],
  ['Thêm giấm hoặc nước vôi trong vào dịch enzyme là để thay đổi độ pH.','Thêm giấm hoặc nước vôi trong vào dịch enzyme là để thay đổi nhiệt độ.','Giấm có tính acid, nước vôi trong có tính kiềm.'],
  ['Ống để ở nhiệt độ phòng, chỉ thêm nước cất là ống đối chứng.','Ống nhúng vào nước sôi là ống đối chứng.','Ống nhúng nước sôi dùng để kiểm tra ảnh hưởng của nhiệt độ.']]);
CH(15,{
  q1:['TH',[
    ['Đĩa tinh bột sau khi nhỏ dịch mầm lúa và tráng iodine có một vòng không màu quanh chỗ nhỏ. Vòng này chứng tỏ','tinh bột ở đó đã bị phân giải',['tinh bột ở đó nhiều hơn chỗ khác','iodine không tan trong nước','mầm lúa không có enzyme'],'Vùng không màu càng rộng thì hoạt tính amylase càng mạnh.'],
    ['Ống nghiệm chứa dịch mầm lúa đã đun sôi, sau khi nhỏ lên đĩa tinh bột và tráng iodine thì','cả đĩa đều có màu xanh tím',['xuất hiện vòng không màu rất rộng','đĩa có màu đỏ gạch','đĩa có màu tím đỏ'],'Amylase đã biến tính, tinh bột không bị phân giải.'],
    ['Ngâm ống dịch dứa trong nước đá rồi trộn với lòng trắng trứng thì phản ứng xảy ra chậm vì','nhiệt độ thấp làm giảm hoạt tính enzyme',['enzyme bị biến tính vĩnh viễn','lòng trắng trứng đã đông đặc','dứa không có enzyme'],'Đưa về nhiệt độ thích hợp, enzyme hoạt động trở lại.']]],
  q2:['VD',[
    ['Vì sao món gỏi dứa trộn thịt để lâu thì thịt bị nhũn?','bromelain trong dứa phân giải protein của thịt',['amylase trong dứa phân giải tinh bột của thịt','đường trong dứa làm thịt mất nước','acid trong dứa tạo thêm protein'],'Bromelain là enzyme phân giải protein.'],
    ['Khi làm thạch từ gelatin (một loại protein), nếu cho dứa tươi vào thì thạch không đông. Cách khắc phục là','đun chín dứa trước khi cho vào',['dùng dứa xanh hơn','cho thêm đường','cho thêm dứa tươi'],'Đun chín làm biến tính enzyme phân giải protein.'],
    ['Để hạt lúa nảy mầm rồi mới lấy dịch chiết amylase vì khi nảy mầm','hạt tổng hợp nhiều amylase để phân giải tinh bột dự trữ',['hạt không còn tinh bột','hạt ngừng hô hấp','hạt bắt đầu quang hợp'],'Đường tạo ra cung cấp năng lượng cho phôi phát triển.']]],
  q3:['NB',[
    ['Trong thí nghiệm với enzyme của quả dứa, cơ chất là','lòng trắng trứng',['bột sắn','dầu ăn','nước vôi trong'],'Lòng trắng trứng chứa protein albumin.'],
    ['Trong thí nghiệm với amylase, cơ chất là','tinh bột',['protein','lipid','đường glucose'],'Dùng bột sắn hoặc bột đao nấu thành hồ.'],
    ['Để giảm độ pH của dịch enzyme, người ta thêm','giấm',['nước vôi trong','nước cất','đường'],'Giấm chứa acetic acid.']]]});
BG(15,'b',['TH','VD'],{a:'Ống nghiệm chứa dịch enzyme # dùng để kiểm tra ảnh hưởng của',b:'Để kiểm tra ảnh hưởng của #, người ta dùng ống nghiệm chứa dịch enzyme',c:'cách bố trí các ống nghiệm',p:'Ống chứa dịch enzyme # dùng để kiểm tra ảnh hưởng của @'},[
  ['thêm nước vôi trong, để ở nhiệt độ phòng','môi trường kiềm'],['thêm giấm, để ở nhiệt độ phòng','môi trường acid'],['thêm nước cất, nhúng trong nước sôi','nhiệt độ cao'],['thêm nước cất, đặt trong nước đá','nhiệt độ thấp']]);
{
DB(15,{d1:['VD',r=>{const a=r.int(20,26),b=r.int(5,9),d=r.int(8,12);return{d:`Bốn giọt dịch mầm lúa được nhỏ lên đĩa hồ tinh bột, sau 30 phút tráng iodine rồi đo đường kính vòng không màu:${hinhBangS([['Ống','1 (đối chứng)','2 (thêm nước vôi trong)','3 (nhúng nước sôi)','4 (đặt trong nước đá)'],['Đường kính (mm)',a,b,0,d]])}`,i:[
  ['Enzyme ở ống 1 hoạt động mạnh nhất.','Enzyme ở ống 3 hoạt động mạnh nhất.',`Vòng không màu ở ống 1 rộng nhất (${a} mm).`],
  ['Enzyme ở ống 3 đã mất hoạt tính.','Enzyme ở ống 3 có hoạt tính như ống 1.','Không có vòng không màu nên tinh bột không bị phân giải.'],
  ['Môi trường kiềm làm giảm hoạt tính của amylase này.','Môi trường kiềm làm tăng hoạt tính của amylase này.',`Đường kính ở ống 2 chỉ còn ${b} mm.`],
  ['Vòng không màu là vùng tinh bột đã bị phân giải.','Vòng không màu là vùng có nhiều tinh bột nhất.','Nơi còn tinh bột sẽ có màu xanh tím.']]}}]});
}
HD(15,{h1:['TH','Khi so sánh hoạt tính amylase ở các ống nghiệm, yếu tố nào sau đây phải giữ giống nhau?','Lượng dịch enzyme và lượng tinh bột ở mỗi ống.',['Nhiệt độ của ống đối chứng và ống nhúng nước sôi.','Độ pH của ống thêm giấm và ống thêm nước vôi trong.','Màu của các ống sau khi thử iodine.'],'Chỉ yếu tố đang nghiên cứu (nhiệt độ hoặc pH) được khác nhau.']});
BT(15,{n1:[['VD','VD'],r=>{const v=r.int(2,9)*5,t=r.pick([5,10,15,20]);return{d:`Một ống nghiệm có enzyme phân giải hết ${v*t} mg tinh bột trong ${t} phút.`,h:'tốc độ phân giải trung bình của enzyme trong ống',a:v,u:'mg/phút',w:[v*2,v*10,v+t],s:`${v*t} : ${t} = ${v} mg/phút.`}}]});
CTL(15,{t1:['VD','Bạn Hà muốn kiểm tra ảnh hưởng của nhiệt độ đến hoạt tính amylase nước bọt.',[
  ['Trình bày cách bố trí thí nghiệm.',[['Chuẩn bị ba ống nghiệm chứa cùng lượng hồ tinh bột và nước bọt pha loãng.',.25],['Đặt ở ba nhiệt độ: nước đá, khoảng 37 °C và nước sôi, trong cùng thời gian; sau đó nhỏ iodine vào mỗi ống.',.25]]],
  ['Nêu kết quả dự đoán và kết luận.',[['Ống 37 °C không có màu xanh tím hoặc màu rất nhạt; hai ống còn lại có màu xanh tím.',.25],['Amylase hoạt động tốt ở khoảng 37 °C, giảm hoạt tính ở nhiệt độ thấp và bị biến tính ở nhiệt độ cao.',.25]]]]]});
/* ---------------- Bài 16. Chu kì tế bào và nguyên phân ---------------- */
KP(16,'p','NB','chu kì tế bào và nguyên phân',[
  ['Kì trung gian gồm ba pha G<sub>1</sub>, S và G<sub>2</sub>.','Kì trung gian gồm bốn kì: kì đầu, kì giữa, kì sau, kì cuối.','Bốn kì đó thuộc giai đoạn phân chia nhân.'],
  ['DNA và nhiễm sắc thể nhân đôi ở pha S.','DNA và nhiễm sắc thể nhân đôi ở kì giữa.','Ở kì giữa, nhiễm sắc thể kép xếp một hàng ở mặt phẳng xích đạo.'],
  ['Ở kì giữa, nhiễm sắc thể co xoắn cực đại, xếp một hàng trên mặt phẳng xích đạo.','Ở kì giữa, nhiễm sắc thể dãn xoắn và nằm trong nhân.','Màng nhân đã tiêu biến từ kì đầu.'],
  ['Ở kì sau, hai chromatid của mỗi nhiễm sắc thể kép tách nhau và đi về hai cực.','Ở kì sau, các nhiễm sắc thể kép nhân đôi thêm một lần.','Sau khi tách, mỗi chromatid trở thành một nhiễm sắc thể đơn.'],
  ['Kết quả của nguyên phân là hai tế bào con có bộ nhiễm sắc thể giống nhau và giống tế bào mẹ.','Kết quả của nguyên phân là bốn tế bào con có bộ nhiễm sắc thể giảm một nửa.','Bốn tế bào con với bộ nhiễm sắc thể giảm một nửa là kết quả của giảm phân.'],
  ['Ung thư phát sinh khi tế bào phân chia không kiểm soát được.','Ung thư phát sinh khi tế bào ngừng phân chia hoàn toàn.','Tế bào ung thư tích luỹ nhiều đột biến, vượt qua các điểm kiểm soát.'],
  ['Tế bào động vật phân chia tế bào chất bằng cách co thắt ở giữa, tế bào thực vật tạo vách ngăn.','Tế bào động vật tạo vách ngăn, tế bào thực vật co thắt ở giữa.','Tế bào thực vật có thành cứng nên không co thắt được.']]);
BG(16,'b',['NB','TH'],{a:'Trong nguyên phân, sự kiện diễn ra ở # là',b:'Trong nguyên phân, “#” là sự kiện của kì nào?',c:'diễn biến các kì của nguyên phân',p:'Ở #, @'},[
  ['kì đầu','nhiễm sắc thể kép bắt đầu co xoắn, màng nhân dần tiêu biến'],['kì giữa','nhiễm sắc thể kép co xoắn cực đại, xếp một hàng ở mặt phẳng xích đạo'],['kì sau','hai chromatid tách nhau, đi về hai cực tế bào'],['kì cuối','nhiễm sắc thể dãn xoắn, màng nhân xuất hiện trở lại']]);
CH(16,{
  q1:['TH',[
    ['Colchicine ức chế hình thành thoi phân bào. Xử lí tế bào 2n đang phân chia bằng colchicine có thể tạo ra tế bào','4n',['n','2n − 1','3n'],'Nhiễm sắc thể đã nhân đôi nhưng không phân li.'],
    ['Điểm kiểm soát G<sub>1</sub>/S quyết định tế bào','có nhân đôi DNA hay không',['có phân li nhiễm sắc thể hay không','có phân chia tế bào chất hay không','có dãn xoắn nhiễm sắc thể hay không'],'Nếu không đủ điều kiện, tế bào dừng lại ở pha G<sub>0</sub>.'],
    ['Ý nghĩa của việc nhiễm sắc thể co xoắn cực đại ở kì giữa là','giúp nhiễm sắc thể phân li dễ dàng, không bị rối, đứt',['giúp DNA nhân đôi','giúp tổng hợp nhiều protein hơn','giúp màng nhân hình thành'],'Nhiễm sắc thể ngắn, gọn thì di chuyển về hai cực dễ dàng.']]],
  q2:['VD',[
    ['Thạch sùng đứt đuôi sau một thời gian mọc lại đuôi mới nhờ','nguyên phân',['giảm phân','thụ tinh','lên men'],'Nguyên phân tạo tế bào mới, tái sinh phần bị mất.'],
    ['Biện pháp nào sau đây giúp phòng tránh ung thư?','không hút thuốc lá, ăn uống lành mạnh, khám sức khoẻ định kì',['uống thuốc kháng sinh hằng ngày','tăng cường chụp X-quang','ăn nhiều thực phẩm hun khói'],'Khói thuốc, tia X, thực phẩm hun khói chứa tác nhân gây ung thư.'],
    ['Khối u ác tính khác khối u lành tính ở điểm nào?','tế bào u ác tính có thể di căn đến nơi khác trong cơ thể',['tế bào u ác tính không phân chia','khối u lành tính luôn gây chết người','khối u ác tính chỉ gồm tế bào chết'],'Di căn làm bệnh khó chữa.']]]});
const NSTL=[['ruồi giấm',8],['người',46],['lúa nước',24],['ngô',20],['đậu Hà Lan',14],['gà',78],['cà chua',24],['tinh tinh',48]];
{
BT(16,{
  n1:[['VD','VD'],r=>{const [l,n]=r.pick(NSTL),k=r.int(2,6);return{d:`Một tế bào sinh dưỡng của ${l} (2n = ${n}) nguyên phân liên tiếp ${k} lần.`,h:'tổng số nhiễm sắc thể trong các tế bào con tạo thành',a:n*2**k,u:'nhiễm sắc thể',w:[2**k,n*k,n*2**(k-1)],s:`Số tế bào con: 2${sup(k)} = ${2**k}. Tổng số nhiễm sắc thể: ${2**k} · ${n} = ${so(n*2**k)}.`}}],
  n2:[['VD','VD'],r=>{const [l,n]=r.pick(NSTL),[k,a,g]=r.pick([['kì giữa','số chromatid',2],['kì sau','số nhiễm sắc thể đơn',2],['kì giữa','số nhiễm sắc thể kép',1],['kì sau','số tâm động',2],['kì giữa','số tâm động',1]]);return{d:`Ở ${l} có bộ nhiễm sắc thể 2n = ${n}.`,h:`${a} trong một tế bào đang ở ${k} của nguyên phân`,a:n*g,u:'',w:[n/2,n*4,g===1?2*n:n],s:k==='kì giữa'?`Ở kì giữa có ${n} nhiễm sắc thể kép, ${n} tâm động, ${2*n} chromatid.`:`Ở kì sau, chromatid tách nhau thành ${2*n} nhiễm sắc thể đơn, có ${2*n} tâm động.`}}],
  n3:[['TH','TH'],r=>{const a=r.pick([1,2,3,5,10]),k=r.int(3,7);return{d:`Có ${a} tế bào cùng loại nguyên phân liên tiếp ${k} lần.`,h:'tổng số tế bào con tạo thành',a:a*2**k,u:'tế bào',w:[a*2*k,a*2**(k-1),a*2**(k+1)],s:`${a} · 2${sup(k)} = ${so(a*2**k)} tế bào.`}}],
  n4:['VDC',r=>{const [l,n]=r.pick(NSTL.slice(0,5)),k=r.int(3,5);return{d:`Một tế bào của ${l} (2n = ${n}) nguyên phân liên tiếp ${k} lần.`,h:'số nhiễm sắc thể đơn môi trường nội bào phải cung cấp cho quá trình này',a:n*(2**k-1),u:'nhiễm sắc thể',w:[n*2**k,n*(2**(k-1)),(2**k-1)*n/2],s:`Tổng số nhiễm sắc thể ở các tế bào con: ${n} · 2${sup(k)}; trừ đi ${n} nhiễm sắc thể ban đầu: ${n} · (2${sup(k)} − 1) = ${so(n*(2**k-1))}.`}}]});
DB(16,{d1:['VD',r=>{const g1=r.pick([8,9,10,11]),s=r.pick([6,7,8]),g2=r.pick([3,4]),m=1,T=g1+s+g2+m;return{d:`Một dòng tế bào người nuôi cấy có thời gian các pha: G<sub>1</sub> ${g1} giờ, S ${s} giờ, G<sub>2</sub> ${g2} giờ, phân bào ${m} giờ.`,i:[
  [`Chu kì tế bào của dòng này dài ${T} giờ.`,`Chu kì tế bào của dòng này dài ${T-m} giờ.`,`${g1} + ${s} + ${g2} + ${m} = ${T} giờ.`],
  ['Kì trung gian chiếm phần lớn thời gian của chu kì.','Giai đoạn phân bào chiếm phần lớn thời gian của chu kì.',`Kì trung gian dài ${T-m} giờ.`],
  [`DNA được nhân đôi trong khoảng ${s} giờ.`,`DNA được nhân đôi trong khoảng ${g1} giờ.`,'DNA nhân đôi ở pha S.'],
  ['Tế bào ở pha G<sub>2</sub> có lượng DNA gấp đôi tế bào ở pha G<sub>1</sub>.','Tế bào ở pha G<sub>2</sub> có lượng DNA bằng tế bào ở pha G<sub>1</sub>.','DNA đã nhân đôi xong ở pha S.']]}}]});
}
CTL(16,{t1:['VD','Nguyên phân có vai trò quan trọng với sinh vật và đời sống con người.',[
  ['Nêu ý nghĩa của nguyên phân đối với sinh vật nhân thực.',[['Sinh vật đơn bào: là hình thức sinh sản tạo cá thể mới.',.25],['Sinh vật đa bào: tăng số lượng tế bào giúp cơ thể lớn lên, thay thế tế bào già, tái sinh bộ phận bị tổn thương.',.25]]],
  ['Vì sao các tế bào con tạo ra qua nguyên phân có bộ nhiễm sắc thể giống hệt tế bào mẹ?',[['Nhiễm sắc thể nhân đôi chính xác ở pha S của kì trung gian.',.25],['Các chromatid phân li đồng đều về hai cực ở kì sau.',.25]]]]]});
/* ---------------- Bài 17. Giảm phân ---------------- */
KP(17,'p','NB','giảm phân',[
  ['Giảm phân gồm hai lần phân bào liên tiếp nhưng DNA chỉ nhân đôi một lần.','Giảm phân gồm hai lần phân bào và DNA nhân đôi hai lần.','Vì vậy số nhiễm sắc thể giảm một nửa.'],
  ['Trao đổi chéo giữa các nhiễm sắc thể tương đồng xảy ra ở kì đầu I.','Trao đổi chéo giữa các nhiễm sắc thể tương đồng xảy ra ở kì cuối II.','Các nhiễm sắc thể tương đồng tiếp hợp ở kì đầu I.'],
  ['Ở kì giữa I, các nhiễm sắc thể kép xếp thành hai hàng trên mặt phẳng xích đạo.','Ở kì giữa I, các nhiễm sắc thể kép xếp thành một hàng trên mặt phẳng xích đạo.','Xếp một hàng là đặc điểm của kì giữa II và kì giữa nguyên phân.'],
  ['Ở kì sau I, mỗi nhiễm sắc thể kép trong cặp tương đồng đi về một cực.','Ở kì sau I, các chromatid tách nhau ở tâm động.','Chromatid tách nhau ở kì sau II.'],
  ['Từ một tế bào 2n, giảm phân tạo ra bốn tế bào có bộ nhiễm sắc thể n.','Từ một tế bào 2n, giảm phân tạo ra hai tế bào có bộ nhiễm sắc thể 2n.','Hai tế bào 2n là kết quả của nguyên phân.'],
  ['Giảm phân kết hợp với thụ tinh và nguyên phân giúp duy trì bộ nhiễm sắc thể 2n của loài sinh sản hữu tính.','Chỉ riêng giảm phân đã duy trì bộ nhiễm sắc thể 2n của loài.','Giảm phân tạo n, thụ tinh khôi phục 2n, nguyên phân giúp cơ thể lớn lên.'],
  ['Giảm phân chỉ xảy ra ở tế bào sinh dục chín (tế bào mẹ giao tử).','Giảm phân xảy ra ở mọi tế bào sinh dưỡng.','Tế bào sinh dưỡng phân chia bằng nguyên phân.']]);
BG(17,'b',['TH','VD'],{a:'Trong giảm phân, sự kiện diễn ra ở # là',b:'Trong giảm phân, “#” diễn ra ở kì nào sau đây?',c:'diễn biến các kì của giảm phân',p:'Ở #, @'},[
  ['kì đầu I','các nhiễm sắc thể tương đồng tiếp hợp và có thể trao đổi chéo'],['kì giữa I','các nhiễm sắc thể kép xếp hai hàng ở mặt phẳng xích đạo'],['kì sau I','các nhiễm sắc thể kép trong cặp tương đồng tách nhau về hai cực'],['kì giữa II','các nhiễm sắc thể kép xếp một hàng ở mặt phẳng xích đạo'],['kì sau II','các chromatid tách nhau thành nhiễm sắc thể đơn']]);
PL(17,'l',['TH','VD'],{n:'Đặc điểm',p:'có ở giảm phân nhưng không có ở nguyên phân',kp:'có ở cả nguyên phân và giảm phân',g:'So sánh diễn biến hai kiểu phân bào'},['hai lần phân bào liên tiếp','các nhiễm sắc thể tương đồng tiếp hợp','nhiễm sắc thể kép xếp hai hàng ở mặt phẳng xích đạo','tạo ra tế bào có bộ nhiễm sắc thể n từ tế bào 2n'],['có thoi phân bào','DNA nhân đôi một lần ở kì trung gian','nhiễm sắc thể co xoắn rồi dãn xoắn','màng nhân tiêu biến rồi xuất hiện lại']);
CH(17,{
  q1:['TH',[
    ['Nguyên nhân làm các tế bào con sinh ra từ giảm phân khác nhau về tổ hợp nhiễm sắc thể là','trao đổi chéo và sự phân li độc lập của các nhiễm sắc thể tương đồng',['DNA nhân đôi hai lần','tế bào chất phân chia không đều','màng nhân không tiêu biến'],'Tạo ra nhiều loại giao tử khác nhau.'],
    ['Một tế bào sinh tinh giảm phân tạo ra','bốn tinh trùng',['một tinh trùng và ba thể cực','hai tinh trùng','tám tinh trùng'],'Một tế bào sinh trứng chỉ tạo ra một trứng và ba thể cực.'],
    ['Một tế bào sinh trứng giảm phân tạo ra','một trứng và ba thể cực',['bốn trứng','hai trứng và hai thể cực','một trứng và một thể cực'],'Trứng nhận gần như toàn bộ tế bào chất.']]],
  q2:['VD',[
    ['Người nông dân thắp đèn vào ban đêm cho cây thanh long nhằm','kích thích cây ra hoa trái vụ',['tăng thoát hơi nước','ngăn cây giảm phân','diệt cỏ dại'],'Chế độ chiếu sáng ảnh hưởng đến ra hoa, từ đó đến giảm phân tạo giao tử.'],
    ['Phụ nữ mang thai khi trên 35 tuổi nên làm xét nghiệm trước sinh vì','tỉ lệ rối loạn phân li nhiễm sắc thể trong giảm phân tăng',['cơ thể ngừng giảm phân từ tuổi 20','thai nhi luôn bị bệnh','trứng không còn nhiễm sắc thể'],'Ví dụ: tăng tỉ lệ sinh con mắc hội chứng Down.'],
    ['Con la (con lai giữa lừa và ngựa) thường bất thụ vì','bộ nhiễm sắc thể không có các cặp tương đồng nên giảm phân bị rối loạn',['con la không có tế bào sinh dục','con la có bộ nhiễm sắc thể n','con la không có nguyên phân'],'Các nhiễm sắc thể không tiếp hợp, phân li bình thường được.']]]});
BT(17,{
  n1:[['VD','VD'],r=>{const [l,n]=r.pick(NSTL),[k,a,g]=r.pick([['kì giữa I','số nhiễm sắc thể kép',1],['kì sau I','số chromatid',2],['kì giữa II','số nhiễm sắc thể kép',.5],['kì sau II','số nhiễm sắc thể đơn',1],['kì giữa II','số chromatid',1]]);return{d:`Ở ${l} có bộ nhiễm sắc thể 2n = ${n}.`,h:`${a} trong một tế bào đang ở ${k} của giảm phân`,a:n*g,u:'',w:[n/2,n,2*n,n*4].filter(x=>x!==n*g),s:/ I$/.test(k)?`Ở giảm phân I, tế bào có ${n} nhiễm sắc thể kép, gồm ${2*n} chromatid.`:k==='kì giữa II'?`Sau giảm phân I, mỗi tế bào có ${n/2} nhiễm sắc thể kép, gồm ${n} chromatid.`:`Ở kì sau II, ${n/2} nhiễm sắc thể kép tách thành ${n} nhiễm sắc thể đơn.`}}],
  n2:[['VD','VD'],r=>{const a=r.int(2,30),k=r.int(0,1);return{d:`Có ${a} tế bào ${k?'sinh trứng':'sinh tinh'} giảm phân bình thường.`,h:`số ${k?'trứng':'tinh trùng'} được tạo ra`,a:k?a:4*a,u:'',w:k?[4*a,2*a,3*a]:[a,2*a,8*a],s:k?`Mỗi tế bào sinh trứng tạo 1 trứng và 3 thể cực nên có ${a} trứng.`:`Mỗi tế bào sinh tinh tạo 4 tinh trùng: 4 · ${a} = ${4*a}.`}}],
  n3:['VDC',r=>{const h=r.pick([5,10,20,25]),z=r.int(2,8)*2,a=z*100/h;return{d:`Trong một lần thụ tinh nhân tạo, tinh trùng có hiệu suất thụ tinh ${h}% và tạo ra ${z} hợp tử.`,h:'số tế bào sinh tinh đã tham gia tạo số tinh trùng này',a:a/4,u:'tế bào',w:[a,a/2,z],s:`Số tinh trùng: ${z} : ${h}% = ${so(a)}. Số tế bào sinh tinh: ${so(a)} : 4 = ${so(a/4)}.`,k:()=>Number.isInteger(a/4)||'lẻ'}}].map((f,i)=>i?r=>{let q;do q=f(r);while(q.k()!==true);return q}:f)});
DB(17,{d1:['VD',r=>{const [l,n]=r.pick(NSTL.slice(0,5));return{d:`Quan sát một tế bào của ${l} (2n = ${n}) đang phân chia, thấy ${n/2} nhiễm sắc thể kép xếp thành một hàng ở mặt phẳng xích đạo của thoi phân bào.`,i:[
  ['Tế bào này đang ở kì giữa của giảm phân II.','Tế bào này đang ở kì giữa của nguyên phân.',`Nguyên phân sẽ có ${n} nhiễm sắc thể kép; ở đây chỉ có n = ${n/2}.`],
  [`Tế bào này có ${n} chromatid.`,`Tế bào này có ${n/2} chromatid.`,'Mỗi nhiễm sắc thể kép có hai chromatid.'],
  [`Khi kết thúc phân chia, mỗi tế bào con có ${n/2} nhiễm sắc thể đơn.`,`Khi kết thúc phân chia, mỗi tế bào con có ${n} nhiễm sắc thể đơn.`,'Kết quả của giảm phân II là các tế bào có n nhiễm sắc thể đơn.'],
  ['Tế bào này nằm trong cơ quan sinh dục.','Tế bào này nằm ở mô sinh dưỡng.','Giảm phân chỉ xảy ra ở tế bào sinh dục chín.']]}}]});
CTL(17,{t1:['VD','Bộ nhiễm sắc thể đặc trưng của loài sinh sản hữu tính được duy trì ổn định qua các thế hệ.',[
  ['Trình bày vai trò của nguyên phân, giảm phân, thụ tinh trong cơ chế đó.',[['Giảm phân tạo giao tử có bộ nhiễm sắc thể n.',.25],['Thụ tinh kết hợp hai giao tử tạo hợp tử có bộ nhiễm sắc thể 2n; nguyên phân giúp hợp tử phát triển thành cơ thể với các tế bào 2n.',.25]]],
  ['Vì sao loài sinh sản hữu tính có đời con đa dạng?',[['Trao đổi chéo và phân li độc lập của nhiễm sắc thể trong giảm phân tạo nhiều loại giao tử.',.25],['Các giao tử kết hợp ngẫu nhiên trong thụ tinh tạo nhiều tổ hợp gene.',.25]]]]]});
/* ---------------- Bài 18. Thực hành: Làm và quan sát tiêu bản nguyên phân, giảm phân ---------------- */
KP(18,'p','NB','làm tiêu bản quan sát các kì phân bào',[
  ['Đầu rễ hành được dùng để quan sát nguyên phân vì có nhiều tế bào đang phân chia.','Lá hành già được dùng để quan sát nguyên phân vì có nhiều tế bào đang phân chia.','Mô phân sinh đầu rễ phân chia mạnh.'],
  ['Tinh hoàn châu chấu đực được dùng để quan sát giảm phân.','Cánh châu chấu được dùng để quan sát giảm phân.','Giảm phân diễn ra ở tế bào sinh dục chín trong tinh hoàn.'],
  ['Dung dịch cố định giữ tế bào ở nguyên trạng thái đang phân chia.','Dung dịch cố định giúp tế bào tiếp tục phân chia nhanh hơn.','Dung dịch cố định gồm ethanol và acetic acid.'],
  ['Acetocarmine nhuộm màu nhiễm sắc thể.','Acetocarmine làm tan nhiễm sắc thể.','Nhiễm sắc thể bắt màu đỏ, dễ quan sát.'],
  ['Cần gõ và ép nhẹ lên lamen để các tế bào dàn thành lớp mỏng.','Cần giữ nguyên khối mô dày để nhiễm sắc thể hiện rõ hơn.','Tế bào chồng lên nhau thì không quan sát được nhiễm sắc thể.'],
  ['Dễ quan sát hình dạng, đếm số lượng nhiễm sắc thể nhất ở kì giữa.','Dễ quan sát hình dạng, đếm số lượng nhiễm sắc thể nhất ở kì trung gian.','Kì giữa nhiễm sắc thể co xoắn cực đại và tách biệt.']]);
BG(18,'b',['NB','TH'],{a:'Khi làm tiêu bản nhiễm sắc thể, # được dùng để',b:'Khi làm tiêu bản nhiễm sắc thể, hoá chất, dụng cụ nào được dùng để #?',c:'vai trò của hoá chất, dụng cụ',p:'# được dùng để @'},[
  ['dung dịch carnoy (ethanol và acetic acid)','cố định mẫu ở trạng thái đang phân chia'],['acetocarmine','nhuộm màu nhiễm sắc thể'],['dung dịch KCl nhược trương','làm tế bào trương lên, nhiễm sắc thể tách xa nhau'],['đèn cồn','làm nóng nhẹ giúp mẫu ngấm thuốc nhuộm'],['lamen','đậy và ép mỏng mẫu']]);
CH(18,{
  q1:['TH',[
    ['Trong tiêu bản rễ hành, số tế bào ở kì trung gian nhiều nhất vì','kì trung gian chiếm phần lớn thời gian của chu kì tế bào',['kì trung gian ngắn nhất','tế bào ở kì trung gian bắt màu đậm nhất','tế bào kì trung gian lớn nhất'],'Số tế bào ở mỗi kì tỉ lệ với thời gian của kì đó.'],
    ['Tế bào có nhân tròn, thấy rõ màng nhân, không thấy rõ từng nhiễm sắc thể đang ở','kì trung gian',['kì giữa','kì sau','kì đầu của nguyên phân ở cuối giai đoạn'],'Nhiễm sắc thể ở dạng sợi mảnh trong nhân.'],
    ['Tế bào có hai nhóm nhiễm sắc thể đang di chuyển về hai cực đang ở','kì sau',['kì giữa','kì trung gian','kì đầu'],'Các chromatid đã tách nhau và phân li.']]],
  q2:['VD',[
    ['Quan sát tiêu bản chỉ thấy các tế bào dài, không có tế bào nào đang phân chia. Nguyên nhân có thể là','lấy đoạn rễ quá xa đầu chóp rễ',['nhuộm acetocarmine','dùng dung dịch cố định','ép lamen quá mỏng'],'Phần xa chóp rễ là miền kéo dài, tế bào không phân chia.'],
    ['Nhiễm sắc thể bắt màu rất nhạt, khó quan sát. Cách khắc phục là','kéo dài thời gian nhuộm hoặc hơ nóng nhẹ khi nhuộm',['bỏ bước nhuộm','rửa mẫu bằng xà phòng','thay rễ hành bằng lá hành'],'Đun nóng nhẹ giúp thuốc nhuộm ngấm vào nhiễm sắc thể.'],
    ['Khi quan sát tế bào tinh hoàn châu chấu, thấy các nhiễm sắc thể kép xếp hai hàng. Tế bào đang ở','kì giữa I của giảm phân',['kì giữa của nguyên phân','kì giữa II của giảm phân','kì cuối II của giảm phân'],'Chỉ kì giữa I mới có hai hàng nhiễm sắc thể kép.']]],
  q3:['NB',[
    ['Mẫu vật nào sau đây <b>không</b> phù hợp để quan sát nguyên phân?','hạt đậu khô',['đầu rễ hành','đầu rễ tỏi','đầu rễ khoai môn'],'Tế bào hạt khô không phân chia.'],
    ['Khi làm tiêu bản rễ hành, cần lấy phần','đầu rễ',['giữa rễ','gốc rễ','lông hút'],'Mô phân sinh nằm ở đầu rễ.'],
    ['Đầu tiên nên quan sát tiêu bản bằng vật kính','10×',['40×','100×','không cần vật kính'],'Tìm vùng có nhiều tế bào phân chia rồi chuyển sang 40×.']]]});
BT(18,{n1:[['VD','VD'],r=>{const N=r.pick([200,250,400,500]),p=r.pick([4,6,8,10,12]);return{d:`Đếm ${N} tế bào ở đầu rễ hành thấy có ${N*p/100} tế bào đang phân chia. Chỉ số phân bào là tỉ lệ phần trăm số tế bào đang phân chia trên tổng số tế bào.`,h:'chỉ số phân bào của mẫu',a:p,u:'%',w:[N*p/100,100-p,p/2],s:`${N*p/100} : ${N} · 100% = ${p}%.`}}],
 n2:['VDC',r=>{const N=r.pick([200,400,500]),T=r.pick([20,24]),p=r.pick([5,10,15,20]);return{d:`Chu kì tế bào ở đầu rễ hành dài ${T} giờ. Đếm ngẫu nhiên ${N} tế bào thấy có ${N*p/100} tế bào ở kì đầu. Coi số tế bào ở mỗi kì tỉ lệ với thời gian của kì đó.`,h:'thời gian của kì đầu',a:T*p/100,u:'giờ',w:[T*p/50,T*(100-p)/100,T/p],s:`Kì đầu chiếm ${N*p/100} : ${N} = ${p}% chu kì: ${T} · ${p}% = ${so(T*p/100)} giờ.`}}]});
DB(18,{d1:['VD',r=>{const a=r.int(85,92),b=r.int(4,6),c=2,d=1,e=100-a-b-c-d;return{d:`Đếm 100 tế bào ở đầu rễ hành thu được kết quả:${hinhBangS([['Giai đoạn','Kì trung gian','Kì đầu','Kì giữa','Kì sau','Kì cuối'],['Số tế bào',a,b,c,d,e]])}`,i:[
  ['Kì trung gian chiếm thời gian dài nhất trong chu kì tế bào.','Kì sau chiếm thời gian dài nhất trong chu kì tế bào.',`${a} trên 100 tế bào ở kì trung gian.`],
  [`Có ${100-a} tế bào đang phân chia.`,`Có ${a} tế bào đang phân chia.`,`100 − ${a} = ${100-a}.`],
  ['Các tế bào này phân chia bằng nguyên phân.','Các tế bào này phân chia bằng giảm phân.','Đầu rễ là mô phân sinh gồm các tế bào sinh dưỡng.'],
  ['Kì sau diễn ra nhanh nên ít gặp trên tiêu bản.','Kì sau ít gặp vì nhiễm sắc thể không bắt màu.','Số tế bào ở mỗi kì tỉ lệ với thời gian của kì đó.']]}}]});
CTL(18,{t1:['TH','Một nhóm học sinh làm tiêu bản quan sát nguyên phân từ củ hành ta.',[
  ['Vì sao phải lấy đầu rễ và phải cố định mẫu?',[['Đầu rễ có mô phân sinh, nhiều tế bào đang phân chia.',.25],['Cố định giữ các tế bào dừng ở đúng kì đang phân chia.',.25]]],
  ['Nêu dấu hiệu nhận biết tế bào ở kì giữa và kì sau.',[['Kì giữa: nhiễm sắc thể kép co ngắn, xếp một hàng ở giữa tế bào.',.25],['Kì sau: hai nhóm nhiễm sắc thể đơn tách nhau, di chuyển về hai cực.',.25]]]]]});
}
