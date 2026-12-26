/* ================================================================
   Sinh học 11 – Chương 1. Trao đổi chất và chuyển hoá năng lượng ở sinh vật (Bài 1 – 13), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=11;
{
/* ---------------- Bài 1. Khái quát về trao đổi chất và chuyển hoá năng lượng ---------------- */
KP(1,'p','NB','trao đổi chất và chuyển hoá năng lượng ở sinh vật',[
  ['Sinh vật lấy các chất từ môi trường để tạo chất sống và lấy năng lượng cho hoạt động sống.','Sinh vật có thể tồn tại lâu dài mà không cần trao đổi chất với môi trường.','Ngừng trao đổi chất thì sinh vật chết.'],
  ['Đồng hoá là quá trình tổng hợp chất hữu cơ phức tạp, kèm theo tích luỹ năng lượng.','Đồng hoá là quá trình phân giải chất hữu cơ, kèm theo giải phóng năng lượng.','Đó là dị hoá.'],
  ['Sinh vật tự dưỡng tổng hợp được chất hữu cơ từ chất vô cơ.','Sinh vật tự dưỡng phải lấy chất hữu cơ có sẵn từ sinh vật khác.','Đó là đặc điểm của sinh vật dị dưỡng.'],
  ['Ba giai đoạn chuyển hoá năng lượng trong sinh giới là tổng hợp, phân giải và huy động năng lượng.','Ba giai đoạn chuyển hoá năng lượng trong sinh giới là hấp thụ, vận chuyển và bài tiết.','Ở giai đoạn tổng hợp, quang năng chuyển thành hoá năng.'],
  ['Trong quá trình chuyển hoá, một phần năng lượng mất đi dưới dạng nhiệt.','Trong quá trình chuyển hoá, toàn bộ năng lượng được giữ lại trong cơ thể.','Nhiệt toả ra môi trường, sinh vật không dùng lại được.'],
  ['Trao đổi chất ở cấp tế bào là cơ sở cho trao đổi chất ở cấp cơ thể.','Trao đổi chất ở cấp tế bào không liên quan đến trao đổi chất ở cấp cơ thể.','Cơ thể lấy chất từ môi trường để cung cấp cho tế bào.'],
  ['Sinh vật quang tự dưỡng cung cấp O2 và chất hữu cơ cho sinh giới.','Động vật ăn thịt cung cấp O2 và chất hữu cơ cho sinh giới.','Thực vật, tảo, vi khuẩn lam quang hợp thải O2.']]);
BG(1,'b',['TH','VD'],{a:'Sự chuyển hoá năng lượng trong # là',b:'Hoạt động nào sau đây có sự chuyển hoá #?',c:'sự chuyển hoá năng lượng trong các hoạt động sống',p:'Trong #, có sự chuyển hoá @'},[
  ['quang hợp','quang năng thành hoá năng trong chất hữu cơ'],['hô hấp tế bào','hoá năng trong chất hữu cơ thành hoá năng trong ATP và nhiệt'],['co cơ','hoá năng trong ATP thành cơ năng và nhiệt'],['phát sáng ở đom đóm','hoá năng trong ATP thành quang năng']]);
BG(1,'c',['NB','TH'],{a:'Hệ cơ quan ở động vật có vai trò # là',b:'Ở động vật, “#” có vai trò nào sau đây trong trao đổi chất?',c:'hệ cơ quan tham gia trao đổi chất ở động vật',p:'Hệ cơ quan có vai trò # là @'},[
  ['tiếp nhận và biến đổi thức ăn','hệ tiêu hoá'],['trao đổi khí O2 và CO2 với môi trường','hệ hô hấp'],['vận chuyển các chất đến tế bào','hệ tuần hoàn'],['thải chất dư thừa, độc hại qua nước tiểu','hệ bài tiết']]);
PL(1,'l',['NB','TH'],{n:'Sinh vật',p:'là sinh vật tự dưỡng',kp:'là sinh vật dị dưỡng',g:'Tự dưỡng: thực vật, tảo, một số vi khuẩn'},['cây lúa','tảo lục','vi khuẩn lam','rong đuôi chó','vi khuẩn nitrate hoá'],['nấm rơm','con bò','trùng giày','vi khuẩn lactic','giun đất']);
CH(1,{
  q1:['TH',[
    ['Quá trình nào sau đây thuộc dị hoá?','phân giải glucose trong hô hấp tế bào',['tổng hợp protein từ amino acid','quang hợp ở lục lạp','tổng hợp glycogen ở gan'],'Dị hoá phân giải chất phức tạp thành chất đơn giản, giải phóng năng lượng.'],
    ['Ở thực vật, trao đổi chất và chuyển hoá năng lượng được điều hoà chủ yếu nhờ','hormone',['hệ thần kinh','hệ tuần hoàn','hệ bài tiết'],'Thực vật không có hệ thần kinh.'],
    ['Nguồn năng lượng khởi đầu của hầu hết sinh giới là','năng lượng ánh sáng mặt trời',['năng lượng nhiệt trong lòng đất','ATP có sẵn trong đất','năng lượng gió'],'Sinh vật quang tự dưỡng chuyển quang năng thành hoá năng.']]],
  q2:['VD',[
    ['Khi chạy bộ, cơ thể nóng lên và ra mồ hôi nhiều vì','cường độ chuyển hoá tăng nên sinh nhiều nhiệt',['cơ thể ngừng phân giải chất hữu cơ','cơ thể hấp thụ nhiệt từ mặt đất','quá trình đồng hoá tăng gấp nhiều lần dị hoá'],'Tế bào cơ phân giải mạnh chất hữu cơ, một phần năng lượng toả ra dưới dạng nhiệt.'],
    ['Nếu thực vật trên Trái Đất biến mất, hậu quả trực tiếp nhất là','các sinh vật dị dưỡng thiếu thức ăn và O2',['lượng CO2 trong khí quyển giảm nhanh','động vật ăn thịt chuyển sang tự dưỡng','năng lượng mặt trời không còn chiếu tới'],'Thực vật là nguồn cung cấp chất hữu cơ và O2.'],
    ['Người bị suy thận nặng phải chạy thận nhân tạo để','loại bỏ chất thải ra khỏi máu',['tăng lượng hồng cầu','cung cấp chất dinh dưỡng','cung cấp O2 cho tế bào'],'Chất thải ứ đọng gây rối loạn hoạt động sống.']]]});
DT(1,{d1:['VD','Sơ đồ chuyển hoá năng lượng: ánh sáng → chất hữu cơ ở thực vật → ATP → hoạt động sống (co cơ, vận chuyển các chất, tổng hợp chất).',[
  ['Bước thứ nhất diễn ra nhờ quang hợp.','Bước thứ nhất diễn ra nhờ hô hấp tế bào.','Quang hợp biến quang năng thành hoá năng.'],
  ['Bước chuyển từ chất hữu cơ sang ATP diễn ra cả ở thực vật và động vật.','Bước chuyển từ chất hữu cơ sang ATP chỉ diễn ra ở động vật.','Mọi sinh vật đều hô hấp tế bào.'],
  ['Ở mỗi bước đều có một phần năng lượng toả ra dưới dạng nhiệt.','Năng lượng được chuyển hoá hoàn toàn, không mất dưới dạng nhiệt.','Không quá trình chuyển hoá nào đạt hiệu suất 100%.'],
  ['ATP cung cấp năng lượng trực tiếp cho hoạt động sống.','Ánh sáng cung cấp năng lượng trực tiếp cho co cơ.','Co cơ dùng năng lượng từ ATP.']]]});
CTL(1,{t1:['TH','Trao đổi chất và chuyển hoá năng lượng là đặc trưng của sự sống.',[
  ['Nêu bốn dấu hiệu đặc trưng của trao đổi chất và chuyển hoá năng lượng ở sinh vật.',[['Tiếp nhận các chất từ môi trường và vận chuyển các chất; biến đổi các chất kèm theo chuyển hoá năng lượng ở tế bào.',.25],['Thải các chất vào môi trường; điều hoà.',.25]]],
  ['Phân biệt sinh vật tự dưỡng và sinh vật dị dưỡng, mỗi loại cho một ví dụ.',[['Tự dưỡng: tự tổng hợp chất hữu cơ từ chất vô cơ, ví dụ cây lúa.',.25],['Dị dưỡng: lấy chất hữu cơ có sẵn từ sinh vật khác, ví dụ con bò, nấm rơm.',.25]]]]]});
/* ---------------- Bài 2. Trao đổi nước và khoáng ở thực vật ---------------- */
KP(2,'p','NB','trao đổi nước và khoáng ở thực vật',[
  ['Rễ hấp thụ nước theo cơ chế thẩm thấu (thụ động).','Rễ hấp thụ nước theo cơ chế chủ động, tiêu tốn ATP.','Dịch tế bào lông hút ưu trương so với dịch đất.'],
  ['Rễ hấp thụ chất khoáng theo cả cơ chế thụ động và chủ động.','Rễ chỉ hấp thụ chất khoáng theo cơ chế thụ động.','Hấp thụ ngược chiều nồng độ cần năng lượng.'],
  ['Đai Caspary ở tế bào nội bì buộc nước và chất khoáng phải đi qua tế bào nội bì.','Đai Caspary ở tế bào nội bì giúp nước đi tự do theo gian bào vào mạch gỗ.','Nhờ vậy cây kiểm soát được lượng chất khoáng vào mạch gỗ.'],
  ['Mạch gỗ được cấu tạo từ các tế bào chết là quản bào và mạch ống.','Mạch gỗ được cấu tạo từ các tế bào sống là ống rây và tế bào kèm.','Ống rây và tế bào kèm tạo nên mạch rây.'],
  ['Thoát hơi nước chủ yếu diễn ra qua khí khổng.','Thoát hơi nước chủ yếu diễn ra qua lớp cutin.','Ở lá già, thoát hơi nước qua cutin rất ít.'],
  ['Khi tế bào khí khổng trương nước thì khí khổng mở.','Khi tế bào khí khổng mất nước thì khí khổng mở.','Mất nước thì khí khổng đóng.'],
  ['Cây hấp thụ nitrogen dưới dạng NH4^+ và NO3^-.','Cây hấp thụ nitrogen trực tiếp dưới dạng N2 từ không khí.','Chỉ một số vi khuẩn cố định được N2.'],
  ['Magnesium là thành phần cấu tạo của diệp lục.','Potassium là thành phần cấu tạo của diệp lục.','Potassium điều tiết áp suất thẩm thấu của tế bào.']]);
BG(2,'b',['NB','TH'],{a:'Ở thực vật, vai trò của nguyên tố # là',b:'Nguyên tố khoáng nào sau đây có vai trò #?',c:'vai trò của các nguyên tố khoáng',p:'Vai trò của nguyên tố # là @'},[
  ['magnesium','thành phần của diệp lục'],['nitrogen','thành phần của protein, nucleic acid, diệp lục'],['phosphorus','thành phần của nucleic acid, ATP, phospholipid'],['potassium','điều tiết áp suất thẩm thấu của tế bào, thúc đẩy vận chuyển sản phẩm quang hợp'],['calcium','thành phần của thành tế bào']]);
BG(2,'c',['TH','VD'],{a:'Trong cây, lực # là',b:'“#” có vai trò nào sau đây trong vận chuyển các chất ở cây?',c:'động lực vận chuyển các chất trong cây',p:'Trong cây, lực # là @'},[
  ['kéo dòng mạch gỗ từ phía trên','lực hút do thoát hơi nước ở lá'],['đẩy dòng mạch gỗ từ phía dưới','áp suất rễ'],['giữ cột nước trong mạch gỗ liên tục','lực liên kết giữa các phân tử nước và với thành mạch'],['đẩy dòng mạch rây','chênh lệch áp suất thẩm thấu giữa cơ quan nguồn và cơ quan chứa']]);
PL(2,'l',['NB','TH'],{n:'Đặc điểm',p:'là của dòng mạch gỗ',kp:'là của dòng mạch rây',g:'Mạch gỗ vận chuyển nước, khoáng từ rễ lên lá; mạch rây vận chuyển sản phẩm quang hợp'},['vận chuyển nước và ion khoáng từ rễ lên lá','cấu tạo từ quản bào và mạch ống','động lực chính là lực hút do thoát hơi nước','cấu tạo từ các tế bào chết'],['vận chuyển sucrose từ lá đến củ, quả, rễ','cấu tạo từ ống rây và tế bào kèm','cấu tạo từ các tế bào sống','động lực là chênh lệch áp suất thẩm thấu giữa cơ quan nguồn và cơ quan chứa']);
CH(2,{
  q1:['VD',[
    ['Bón quá nhiều phân hoá học một lúc làm cây bị héo vì','dịch đất trở nên ưu trương, rễ không hút được nước',['cây hút quá nhiều nước','khí khổng mở quá rộng','phân làm tắc mạch rây'],'Nước đi từ tế bào rễ ra đất.'],
    ['Cây trên cạn ngập úng lâu ngày bị chết vì','rễ thiếu O2, lông hút chết, cây không hút được nước',['cây hút quá nhiều nước nên bị vỡ','cây thoát hơi nước quá mạnh','đất thiếu ánh sáng'],'Rễ hô hấp kị khí, tích luỹ chất độc.'],
    ['Khi chuyển cây đi trồng nơi khác, người ta thường ngắt bớt lá để','giảm thoát hơi nước khi rễ chưa hút đủ nước',['tăng cường quang hợp','tăng thoát hơi nước','giảm hô hấp ở rễ'],'Rễ bị tổn thương nên khả năng hút nước giảm.'],
    ['Vào những đêm ẩm ướt, mép lá một số cây có giọt nước đọng. Hiện tượng này chứng tỏ có','áp suất rễ',['lực hút do thoát hơi nước','sự quang phân li nước','sự ngưng tụ sucrose'],'Hiện tượng ứ giọt: nước bị đẩy từ rễ lên và thoát ra ở mép lá.']]],
  q2:['TH',[
    ['Con đường di chuyển của nước từ đất vào mạch gỗ là','lông hút → vỏ → nội bì → trung trụ → mạch gỗ',['lông hút → nội bì → vỏ → mạch gỗ','vỏ → lông hút → mạch gỗ → nội bì','mạch gỗ → nội bì → vỏ → lông hút'],'Nước đi theo con đường gian bào và con đường tế bào chất.'],
    ['Hiện tượng lá cây vàng úa từ các lá già trước thường do cây thiếu','nitrogen',['chlorine','iron','calcium'],'Nitrogen được huy động từ lá già sang lá non; thiếu sắt thường vàng lá non trước.'],
    ['Quá trình khử nitrate trong cây là quá trình','chuyển NO3^- thành NH4^+',['chuyển NH4^+ thành NO3^-','chuyển N2 thành NH3','chuyển NO3^- thành N2'],'NH4^+ sau đó được đồng hoá thành amino acid.']]]});
BT(2,{n1:[['VD','VD'],r=>{const A=r.int(4,20)*100,p=r.pick([1,2]),h=A*(100-p)/100;return{d:`Trong một ngày, một cây ngô hấp thụ ${so(A)} g nước. Khoảng ${100-p}% lượng nước này thoát ra ngoài qua lá.`,h:'khối lượng nước cây giữ lại',a:A*p/100,u:'g',w:[h,A*p/10,A*p/200],s:`${so(A)} · ${p}% = ${so(A*p/100)} g.`}}]});
DT(2,{d1:['VD','Một bạn trồng hai chậu cây cùng loài. Chậu 1 tưới đủ nước; chậu 2 không tưới trong 5 ngày. Sau 5 ngày, cây ở chậu 2 bị héo, phần lớn khí khổng đóng.',[
  ['Khí khổng ở cây chậu 2 đóng làm giảm mất nước.','Khí khổng ở cây chậu 2 đóng làm tăng thoát hơi nước.','Khí khổng là con đường thoát hơi nước chủ yếu.'],
  ['Khí khổng đóng làm giảm lượng CO2 vào lá nên quang hợp giảm.','Khí khổng đóng làm quang hợp tăng mạnh.','CO2 vào lá chủ yếu qua khí khổng.'],
  ['Hàm lượng abscisic acid trong lá cây ở chậu 2 tăng.','Hàm lượng abscisic acid trong lá cây ở chậu 2 giảm về không.','Abscisic acid tăng khi hạn, gây đóng khí khổng.'],
  ['Nếu được tưới nước kịp thời, cây ở chậu 2 có thể tươi trở lại.','Khi đã héo thì cây ở chậu 2 chắc chắn chết dù được tưới nước.','Héo tạm thời có thể phục hồi.']]]});
CTL(2,{t1:['VD','Thoát hơi nước làm cây mất tới khoảng 98% lượng nước hấp thụ được.',[
  ['Vì sao nói thoát hơi nước là “tai hoạ tất yếu” của cây?',[['Là tai hoạ vì cây mất nhiều nước, dễ bị héo khi thiếu nước.',.25],['Là tất yếu vì thoát hơi nước tạo lực hút kéo dòng mạch gỗ, làm mát lá và giúp CO2 vào lá cho quang hợp.',.25]]],
  ['Nêu hai biện pháp tưới nước hợp lí cho cây trồng.',[['Tưới theo nhu cầu của từng loài cây, từng giai đoạn sinh trưởng.',.25],['Tưới đúng lúc, đúng cách (tưới nhỏ giọt, phun mưa, tránh tưới giữa trưa nắng).',.25]]]]]});
/* ---------------- Bài 3. Thực hành: Trao đổi nước và khoáng ở thực vật ---------------- */
KP(3,'p','NB','thí nghiệm trao đổi nước ở thực vật',[
  ['Giấy tẩm cobalt chloride khô có màu xanh, khi ẩm chuyển sang màu hồng.','Giấy tẩm cobalt chloride khô có màu hồng, khi ẩm chuyển sang màu xanh.','Dựa vào sự đổi màu để chứng minh lá thoát hơi nước.'],
  ['Nhỏ một lớp dầu lên mặt nước trong ống nghiệm để ngăn nước bay hơi từ mặt thoáng.','Nhỏ một lớp dầu lên mặt nước trong ống nghiệm để cung cấp dinh dưỡng cho cây.','Nhờ vậy lượng nước giảm chỉ do rễ hút.'],
  ['Cắm cành hoa trắng vào dung dịch màu để chứng minh sự vận chuyển nước ở thân.','Cắm cành hoa trắng vào dung dịch màu để chứng minh cây có quang hợp.','Dung dịch màu đi theo mạch gỗ.'],
  ['Mẫu biểu bì để quan sát khí khổng thường được bóc ở mặt dưới của lá.','Mẫu biểu bì để quan sát khí khổng phải lấy từ rễ cây.','Ở nhiều cây, khí khổng tập trung ở mặt dưới lá.'],
  ['Trong thuỷ canh, cây được cung cấp chất khoáng hoà tan trong dung dịch.','Trong thuỷ canh, cây được trồng trong đất và tưới nước cất.','Thuỷ canh không dùng đất.'],
  ['Trong khí canh, dung dịch dinh dưỡng được phun sương vào rễ.','Trong khí canh, rễ cây ngập hoàn toàn trong dung dịch dinh dưỡng.','Rễ lơ lửng trong không khí.']]);
BG(3,'b',['TH','VD'],{a:'Thí nghiệm # dùng để chứng minh',b:'Để chứng minh #, có thể dùng thí nghiệm nào sau đây?',c:'mục đích của các thí nghiệm',p:'Thí nghiệm # chứng minh @'},[
  ['đặt giấy tẩm cobalt chloride lên hai mặt lá','sự thoát hơi nước ở lá'],['cắm cành hoa trắng vào dung dịch màu đỏ','sự vận chuyển nước ở thân'],['theo dõi mực nước trong ống nghiệm có cây đã ngắt lá, có lớp dầu','sự hấp thụ nước ở rễ'],['trồng cây trong các dung dịch thiếu từng nguyên tố khoáng','vai trò của các nguyên tố khoáng']]);
CH(3,{
  q1:['VD',[
    ['Giấy tẩm cobalt chloride ở mặt dưới lá chuyển hồng nhanh hơn ở mặt trên. Điều này chứng tỏ','mặt dưới lá thoát hơi nước nhiều hơn, do có nhiều khí khổng hơn',['mặt dưới lá quang hợp mạnh hơn','mặt trên lá không có tế bào sống','mặt dưới lá có lớp cutin dày hơn'],'Phần lớn hơi nước thoát qua khí khổng.'],
    ['Cành hoa cúc trắng có cuống được chẻ đôi, một nửa cắm vào dung dịch màu đỏ, một nửa cắm vào dung dịch màu xanh. Sau một ngày','hoa có một phần màu đỏ, một phần màu xanh',['hoa có màu tím đều','hoa vẫn trắng','hoa rụng hết cánh'],'Mỗi phần cánh hoa nhận nước từ những bó mạch gỗ khác nhau.'],
    ['Cây trồng ở chậu được tưới lượng nước quá nhiều hai lần mỗi ngày có biểu hiện úng, thối rễ vì','đất thiếu O2, rễ hô hấp kém',['cây thiếu ánh sáng','cây quang hợp quá mạnh','rễ hút quá nhiều chất khoáng'],'Nước chiếm chỗ của không khí trong đất.']]],
  q2:['TH',[
    ['Trong thí nghiệm chứng minh rễ hút nước, ống nghiệm không có cây có vai trò','làm đối chứng',['cung cấp nước cho cây','giữ nhiệt độ ổn định','tăng tốc độ hút nước'],'So sánh để biết mực nước giảm là do cây.'],
    ['Khi làm tiêu bản khí khổng, cần đặt lớp biểu bì lên lam kính trong','một giọt nước cất',['một giọt dầu ăn','một giọt cồn 90°','một giọt nước vôi trong'],'Nước cất giữ tế bào không bị mất nước.'],
    ['Ưu điểm của trồng rau thuỷ canh là','tiết kiệm nước, ít sâu bệnh từ đất, trồng được ở nơi thiếu đất',['không cần chất khoáng','không cần ánh sáng','chi phí ban đầu luôn thấp nhất'],'Hạn chế là chi phí đầu tư ban đầu cao.']]],
  q3:['NB',[
    ['Quan sát lát cắt ngang cành hoa đã cắm vào dung dịch màu đỏ, phần bắt màu đỏ là','mạch gỗ',['mạch rây','biểu bì','lõi (ruột)'],'Nước và chất màu đi trong mạch gỗ.'],
    ['Hoá chất dùng để phát hiện hơi nước thoát ra từ lá là','cobalt chloride',['iodine','nước vôi trong','Benedict'],'Giấy khô màu xanh, ẩm màu hồng.'],
    ['Giá thể thường dùng khi trồng cây thuỷ canh là','xơ dừa, đất sét nung',['đất thịt','phân chuồng tươi','cát biển nhiễm mặn'],'Giá thể trơ, thoáng, giữ ẩm.']]]});
BT(3,{n1:[['VD','VD'],r=>{const t=r.pick([2,4,5]),a=r.int(3,9),b=r.pick([.5,1]);return{d:`Trong thí nghiệm hút nước, sau ${t} giờ mực nước ở ống có cây giảm ${so(a*t/2+b)} mL, ở ống đối chứng không có cây giảm ${so(b)} mL.`,h:'lượng nước trung bình cây hút trong 1 giờ',a:a/2,u:'mL',w:[(a*t/2+b)/t,a*t/2,a],s:`Cây hút: ${so(a*t/2+b)} − ${so(b)} = ${so(a*t/2)} mL. Mỗi giờ: ${so(a*t/2)} : ${t} = ${so(a/2)} mL.`}}]});
DT(3,{d1:['VD','Trồng 3 cây cùng loài, cùng tuổi vào 3 chậu giống nhau. Chậu 1 không tưới; chậu 2 tưới 100 mL mỗi buổi sáng; chậu 3 tưới 200 mL mỗi lần vào buổi sáng và chiều tối. Sau 5 ngày, cây ở chậu 1 héo, cây ở chậu 2 tươi tốt, cây ở chậu 3 vàng lá, rễ bị thối.',[
  ['Yếu tố được thay đổi giữa các chậu là chế độ tưới nước.','Yếu tố được thay đổi giữa các chậu là loài cây.','Các điều kiện khác được giữ giống nhau.'],
  ['Cây ở chậu 1 héo vì lượng nước thoát ra lớn hơn lượng nước hút vào.','Cây ở chậu 1 héo vì rễ bị ngập úng.','Chậu 1 không được tưới.'],
  ['Cây ở chậu 3 bị thối rễ do đất thừa nước, thiếu O2.','Cây ở chậu 3 bị thối rễ do đất quá khô.','Chậu 3 nhận 400 mL nước mỗi ngày.'],
  ['Thí nghiệm cho thấy tưới nước cần phù hợp với nhu cầu của cây.','Thí nghiệm cho thấy tưới càng nhiều nước cây càng tốt.','Chậu 2 có lượng nước phù hợp nhất.']]]});
HD(3,{h1:['VD','Để so sánh tốc độ thoát hơi nước của hai loài cây, việc nào sau đây cần làm?','Dùng số lá, diện tích lá, điều kiện ánh sáng và nhiệt độ như nhau.',['Đặt một cây ngoài nắng, một cây trong tối.','Dùng lá già của cây này và lá non của cây kia.','Chỉ đo ở một loài cây.'],'Chỉ yếu tố loài cây được khác nhau.']});
CTL(3,{t1:['TH','Một nhóm học sinh cắm cành hoa hồng trắng vào cốc nước màu đỏ, sau một đêm cánh hoa có màu đỏ.',[
  ['Giải thích kết quả thí nghiệm.',[['Nước mang theo chất màu được vận chuyển trong mạch gỗ từ cuống lên cánh hoa.',.25],['Nước thoát ra ở cánh hoa và lá, chất màu ở lại làm cánh hoa có màu đỏ.',.25]]],
  ['Nêu cách làm để cánh hoa đổi màu nhanh hơn và giải thích.',[['Đặt cành hoa ở nơi thoáng gió, có ánh sáng.',.25],['Thoát hơi nước mạnh hơn làm lực hút kéo dòng mạch gỗ tăng.',.25]]]]]});
/* ---------------- Bài 4. Quang hợp ở thực vật ---------------- */
KP(4,'p','NB','quang hợp ở thực vật',[
  ['Pha sáng của quang hợp diễn ra trên màng thylakoid.','Pha sáng của quang hợp diễn ra ở chất nền lục lạp.','Pha tối diễn ra ở chất nền lục lạp.'],
  ['Sản phẩm của pha sáng gồm ATP, NADPH và O2.','Sản phẩm của pha sáng gồm glucose và CO2.','ATP và NADPH được dùng trong pha tối.'],
  ['O2 thoát ra trong quang hợp có nguồn gốc từ nước.','O2 thoát ra trong quang hợp có nguồn gốc từ CO2.','Do phản ứng quang phân li nước.'],
  ['Ở thực vật C3, sản phẩm cố định CO2 đầu tiên là 3-PGA.','Ở thực vật C3, sản phẩm cố định CO2 đầu tiên là OAA.','OAA (hợp chất 4 carbon) là sản phẩm đầu tiên ở thực vật C4 và CAM.'],
  ['Thực vật CAM mở khí khổng vào ban đêm, đóng khí khổng vào ban ngày.','Thực vật CAM mở khí khổng vào ban ngày, đóng khí khổng vào ban đêm.','Thích nghi với điều kiện khô hạn: giảm mất nước.'],
  ['Điểm bù ánh sáng là cường độ ánh sáng mà tại đó cường độ quang hợp bằng cường độ hô hấp.','Điểm bù ánh sáng là cường độ ánh sáng mà tại đó cường độ quang hợp đạt cực đại.','Đó là điểm bão hoà ánh sáng.'],
  ['Quang hợp quyết định khoảng 90 – 95% năng suất cây trồng.','Quang hợp quyết định khoảng 5 – 10% năng suất cây trồng.','Phần còn lại do dinh dưỡng khoáng quyết định.'],
  ['Diệp lục a là sắc tố trực tiếp chuyển hoá quang năng thành hoá năng.','Carotenoid là sắc tố trực tiếp chuyển hoá quang năng thành hoá năng.','Các sắc tố khác hấp thụ rồi truyền năng lượng cho diệp lục a.']]);
BG(4,'b',['NB','TH'],{a:'# là',b:'Đại lượng nào sau đây là #?',c:'điểm bù và điểm bão hoà của quang hợp',p:'# là @'},[
  ['điểm bù ánh sáng','cường độ ánh sáng mà tại đó cường độ quang hợp bằng cường độ hô hấp'],['điểm bão hoà ánh sáng','cường độ ánh sáng mà tại đó cường độ quang hợp đạt cực đại'],['điểm bù CO2','nồng độ CO2 tối thiểu mà tại đó cường độ quang hợp bằng cường độ hô hấp'],['điểm bão hoà CO2','nồng độ CO2 mà tại đó cường độ quang hợp đạt cực đại']]);
BG(4,'c',['TH','TH'],{a:'Trong quang hợp, # là',b:'Trong quang hợp, “#” đóng vai trò nào sau đây?',c:'các chất tham gia quang hợp',p:'Trong quang hợp, # là @'},[
  ['chất nhận CO2 đầu tiên ở chu trình Calvin','RuBP'],['chất nhận CO2 đầu tiên ở con đường C4','PEP'],['sản phẩm ổn định đầu tiên của chu trình Calvin','3-PGA'],['sản phẩm đầu tiên của con đường C4','OAA'],['chất ra khỏi chu trình Calvin để tổng hợp glucose','G3P']]);
PL(4,'l',['TH','TH'],{n:'Đặc điểm',p:'là của pha sáng quang hợp',kp:'là của pha tối quang hợp',g:'Pha sáng cần ánh sáng, tạo ATP, NADPH, O2; pha tối đồng hoá CO2'},['giải phóng O2','diễn ra trên màng thylakoid','xảy ra quang phân li nước','tạo ra ATP và NADPH'],['cố định CO2','diễn ra ở chất nền lục lạp','sử dụng ATP và NADPH','tạo ra G3P','tái tạo RuBP']);
CH(4,{
  q1:['VD',[
    ['Trồng cây dưới ánh sáng màu nào cho hiệu quả quang hợp cao nhất, khi cùng cường độ?','đỏ',['xanh lục','vàng','da cam'],'Diệp lục hấp thụ mạnh ánh sáng đỏ và xanh tím, hiệu quả nhất là đỏ.'],
    ['Trồng cây với mật độ quá dày làm giảm năng suất chủ yếu vì','các lá che khuất nhau, thiếu ánh sáng cho quang hợp',['cây thiếu O2 để hô hấp','lượng CO2 trong không khí tăng quá cao','cây không thoát được hơi nước'],'Các lá ở dưới nhận ánh sáng dưới điểm bù.'],
    ['Trong nhà kính, để tăng năng suất rau người ta thường bổ sung khí','CO2 ở nồng độ thích hợp',['O2 ở nồng độ cao','N2','CO'],'Tăng CO2 trong giới hạn làm tăng cường độ quang hợp.'],
    ['Cây ngô (C4) cho năng suất cao hơn cây lúa (C3) trong điều kiện nắng nóng vì cây ngô','có hô hấp sáng rất yếu, điểm bù CO2 thấp hơn',['không cần ánh sáng','chỉ quang hợp vào ban đêm','không thực hiện chu trình Calvin'],'Thực vật C4 cố định CO2 hai lần ở hai loại tế bào.']]],
  q2:['TH',[
    ['Ở thực vật C4, chu trình Calvin diễn ra ở','tế bào bao bó mạch',['tế bào mô giậu','tế bào khí khổng','tế bào biểu bì'],'Tế bào mô giậu cố định CO2 lần đầu thành hợp chất 4 carbon.'],
    ['Thực vật CAM cố định CO2 lần đầu vào','ban đêm, khi khí khổng mở',['ban ngày, khi khí khổng mở','ban ngày, khi khí khổng đóng','cả ngày lẫn đêm như nhau'],'Ban ngày khí khổng đóng, CO2 được giải phóng từ hợp chất 4 carbon để vào chu trình Calvin.'],
    ['Nếu không có ánh sáng kéo dài, chu trình Calvin ngừng vì','thiếu ATP và NADPH',['thiếu CO2','thừa RuBP','thừa O2'],'ATP và NADPH do pha sáng cung cấp.']]],
  q3:['NB',[
    ['Loài nào sau đây là thực vật C4?','ngô',['lúa','dứa','xương rồng'],'Lúa là thực vật C3; dứa, xương rồng là thực vật CAM.'],
    ['Loài nào sau đây là thực vật CAM?','dứa',['mía','khoai lang','lúa'],'Mía là thực vật C4; khoai lang, lúa là thực vật C3.'],
    ['Loài nào sau đây là thực vật C3?','lúa',['mía','ngô','thuốc bỏng'],'Mía, ngô là thực vật C4; thuốc bỏng là thực vật CAM.']]]});
BT(4,{n1:[['VD','VD'],r=>{const n=r.int(2,15);return{d:'Phương trình quang hợp: 6CO2 + 12H2O → C6H12O6 + 6O2 + 6H2O.',h:`số phân tử nước bị phân li để tạo ra ${6*n} phân tử O2`,a:12*n,u:'phân tử',w:[6*n,24*n,3*n],s:`2H2O → 4H^+ + 4e + O2 nên cần ${6*n} · 2 = ${12*n} phân tử nước.`}}],
 n2:[['VDC','VDC'],r=>{const h=r.pick([2,3,4]),q=h+r.int(4,12),t=r.pick([10,12]);return{d:`Một lá cây trong tối thải ${h} mg CO2 mỗi giờ. Ngoài sáng, lá hấp thụ ${q-h} mg CO2 từ môi trường mỗi giờ. Coi cường độ hô hấp ngoài sáng và trong tối như nhau.`,h:`lượng CO2 lá đã dùng cho quang hợp trong ${t} giờ chiếu sáng`,a:q*t,u:'mg',w:[(q-h)*t,(q-2*h)*t,h*t],s:`Mỗi giờ quang hợp dùng: ${q-h} + ${h} = ${q} mg. Trong ${t} giờ: ${q} · ${t} = ${q*t} mg.`}}]});
DB(4,{d1:['VD',r=>{const A=[-4,0,8,16,20,21,21],B=[-1.5,1,6,9,10,10,10];return{d:`Bảng cho biết cường độ quang hợp (hiệu số giữa CO2 hấp thụ và CO2 thải ra, đơn vị quy ước) của hai loài cây ở các cường độ ánh sáng khác nhau.${hinhBangS([['Ánh sáng (đơn vị quy ước)',0,1,3,6,10,15,20],['Loài A',...A.map(so)],['Loài B',...B.map(so)]])}`,i:[
  ['Điểm bù ánh sáng của loài A là 1 đơn vị.','Điểm bù ánh sáng của loài A là 10 đơn vị.','Tại đó cường độ quang hợp bằng cường độ hô hấp, hiệu số bằng 0.'],
  ['Loài B là cây ưa bóng.','Loài B là cây ưa sáng.','Loài B có điểm bù và điểm bão hoà ánh sáng thấp hơn.'],
  ['Khi ánh sáng tăng từ 10 lên 20 đơn vị, quang hợp của loài B không tăng.','Khi ánh sáng tăng từ 10 lên 20 đơn vị, quang hợp của loài B tăng gấp đôi.','Loài B đã đạt điểm bão hoà ánh sáng.'],
  ['Trồng xen loài B dưới tán loài A là phù hợp.','Trồng xen loài A dưới tán loài B là phù hợp.','Loài ưa bóng sống được dưới tán cây khác.']]}}]});
CTL(4,{t1:['VD','Quang hợp là quá trình quyết định năng suất cây trồng.',[
  ['Nêu mối quan hệ giữa pha sáng và pha tối.',[['Pha sáng cung cấp ATP và NADPH cho pha tối để khử CO2.',.25],['Pha tối cung cấp ADP, NADP^+ trở lại cho pha sáng.',.25]]],
  ['Đề xuất hai biện pháp tăng năng suất cây trồng thông qua quang hợp.',[['Tăng diện tích lá: bón phân, tưới nước hợp lí, trồng với mật độ phù hợp.',.25],['Tăng cường độ và hiệu quả quang hợp: chọn giống tốt, trồng đúng thời vụ, chiếu sáng bổ sung, cung cấp CO2 trong nhà kính.',.25]]]]]});
/* ---------------- Bài 5. Thực hành: Quang hợp ở thực vật ---------------- */
KP(5,'p','NB','thí nghiệm quang hợp ở thực vật',[
  ['Dùng dung dịch iodine để nhận biết tinh bột tạo ra trong lá.','Dùng nước vôi trong để nhận biết tinh bột tạo ra trong lá.','Tinh bột gặp iodine chuyển màu xanh tím.'],
  ['Đun lá trong cồn 90° (cách thuỷ) để tẩy diệp lục.','Đun lá trong cồn 90° (cách thuỷ) để tạo thêm tinh bột.','Lá mất màu xanh thì dễ quan sát màu với iodine.'],
  ['Bịt một phần lá bằng băng giấy đen để phần lá đó không nhận được ánh sáng.','Bịt một phần lá bằng băng giấy đen để tăng cường quang hợp ở phần đó.','Phần bị bịt không tạo tinh bột.'],
  ['Khí O2 do rong đuôi chó thải ra làm que đóm còn tàn đỏ bùng cháy.','Khí O2 do rong đuôi chó thải ra làm que đóm đang cháy tắt ngay.','O2 duy trì sự cháy.'],
  ['Sắc tố trong lá được tách chiết bằng dung môi hữu cơ như acetone.','Sắc tố trong lá được tách chiết bằng nước cất lạnh.','Diệp lục, carotenoid không tan trong nước.'],
  ['Trong sắc kí giấy, các sắc tố tách nhau vì di chuyển với tốc độ khác nhau.','Trong sắc kí giấy, các sắc tố luôn đi cùng nhau thành một vạch.','Mỗi sắc tố có độ tan trong dung môi khác nhau.']]);
BG(5,'b',['NB','TH'],{a:'Trong thí nghiệm về quang hợp, # được dùng để',b:'Trong thí nghiệm về quang hợp, hoá chất, dụng cụ nào được dùng để #?',c:'vai trò của hoá chất, dụng cụ trong thí nghiệm quang hợp',p:'Trong thí nghiệm, # được dùng để @'},[
  ['dung dịch iodine','nhận biết tinh bột'],['cồn 90°','tẩy diệp lục khỏi lá'],['acetone 80%','tách chiết sắc tố từ lá cắt nhỏ'],['băng giấy đen','che ánh sáng ở một phần lá'],['que đóm còn tàn đỏ','nhận biết khí O2']]);
CH(5,{
  q1:['VD',[
    ['Trước khi thí nghiệm chứng minh quang hợp tạo tinh bột, phải để chậu cây trong tối 2 ngày nhằm','để cây sử dụng hết tinh bột có sẵn trong lá',['làm cây tích thêm tinh bột','làm lá mất diệp lục','kích thích rễ hút nước'],'Bảo đảm tinh bột phát hiện được là do quang hợp trong thí nghiệm tạo ra.'],
    ['Lá bị bịt giấy đen ở giữa, sau khi chiếu sáng, tẩy diệp lục và nhỏ iodine thì','phần bị bịt không có màu xanh tím, phần còn lại màu xanh tím',['cả lá có màu xanh tím','phần bị bịt màu xanh tím, phần còn lại không','cả lá màu đỏ gạch'],'Ánh sáng là điều kiện cần để tạo tinh bột.'],
    ['Đặt cốc rong đuôi chó gần đèn hơn thì bọt khí thoát ra nhiều hơn. Yếu tố ảnh hưởng đang khảo sát là','cường độ ánh sáng',['nồng độ O2','loài cây','độ pH của nước'],'Khoảng cách đến đèn càng gần, ánh sáng càng mạnh.']]],
  q2:['TH',[
    ['Trên bản sắc kí giấy sắc tố lá, vạch có màu xanh lục là','diệp lục',['carotene','xanthophyll','anthocyanin'],'Carotene màu vàng cam, xanthophyll màu vàng.'],
    ['Quan sát lục lạp nên chọn mẫu nào?','lá rong mái chèo, lá thài lài tía',['vảy hành tím','rễ hành','thịt củ khoai tây'],'Lá rong mỏng, tế bào chứa nhiều lục lạp.'],
    ['Khi chấm dịch sắc tố lên giấy sắc kí, vệt sắc tố không được chạm vào dung môi vì','sắc tố sẽ tan vào dung môi bên dưới',['giấy sẽ bị cháy','sắc tố sẽ chuyển thành tinh bột','dung môi sẽ bay hơi hết'],'Sắc tố phải được dung môi kéo lên theo giấy.']]],
  q3:['NB',[
    ['Trong thí nghiệm với rong đuôi chó, ống nghiệm úp ngược để thu khí','O2',['CO2','N2','H2'],'O2 đẩy nước ra khỏi ống nghiệm.'],
    ['Tinh bột trong lá gặp dung dịch iodine có màu','xanh tím',['đỏ gạch','vàng','hồng'],'Đây là phản ứng đặc trưng của tinh bột.'],
    ['Nhóm sắc tố có màu vàng, cam trong lá là','carotenoid',['diệp lục a','diệp lục b','hemoglobin'],'Carotenoid gồm carotene và xanthophyll.']]]});
BT(5,{n1:[['VD','VD'],r=>{const a=r.int(6,15),b=a+r.int(8,25),t=r.pick([3,4,5]);return{d:`Đếm số bọt khí thoát ra từ cành rong đuôi chó: khi đặt cách đèn 40 cm là ${a} bọt/phút, cách đèn 20 cm là ${b} bọt/phút.`,h:`số bọt khí chênh lệch giữa hai vị trí sau ${t} phút`,a:(b-a)*t,u:'bọt',w:[b-a,(a+b)*t,b*t],s:`(${b} − ${a}) · ${t} = ${(b-a)*t} bọt.`}}]});
DB(5,{d1:['VD',r=>{const V=[4,12,21,26,14,3];return{d:`Đếm số bọt khí thoát ra từ một cành rong đuôi chó trong 1 phút ở các nhiệt độ khác nhau, các điều kiện khác giữ nguyên.${hinhCot({x:['10','20','25','30','40','50'],y:[30,10],xl:'Nhiệt độ (°C)',yl:'Số bọt khí',v:V,so:true})}`,i:[
  ['Cường độ quang hợp cao nhất ở khoảng 30 °C.','Cường độ quang hợp cao nhất ở khoảng 50 °C.','Số bọt khí O2 lớn nhất ở 30 °C.'],
  ['Trên 30 °C, cường độ quang hợp giảm.','Trên 30 °C, cường độ quang hợp tiếp tục tăng.','Enzyme quang hợp giảm hoạt tính khi nhiệt độ quá cao.'],
  ['Phải giữ khoảng cách đến đèn như nhau ở các lần đo.','Nên thay đổi cả nhiệt độ và khoảng cách đến đèn trong mỗi lần đo.','Chỉ thay đổi một yếu tố thì kết luận mới tin cậy.'],
  ['Số bọt khí phản ánh lượng O2 thoát ra.','Số bọt khí phản ánh lượng tinh bột tạo ra trong rễ.','O2 là sản phẩm của pha sáng.']]}}]});
HD(5,{h1:['TH','Vì sao phải đun lá với cồn theo cách đun cách thuỷ?','Vì cồn dễ bắt lửa, đun trực tiếp dễ gây cháy.',['Vì cồn chỉ sôi ở trên 100 °C.','Vì đun cách thuỷ tạo thêm tinh bột.','Vì cồn không tan diệp lục.'],'Cồn sôi ở khoảng 78 °C và rất dễ cháy.']});
CTL(5,{t1:['VD','Bạn An chứng minh quang hợp cần CO2 bằng cách đặt hai chậu cây (đã để trong tối 2 ngày) vào hai chuông kín, chuông A có thêm cốc nước vôi trong, rồi để ngoài sáng.',[
  ['Dự đoán kết quả thử tinh bột ở lá cây hai chuông.',[['Lá ở chuông A không có màu xanh tím vì không tạo được tinh bột.',.25],['Lá ở chuông B có màu xanh tím vì tạo được tinh bột.',.25]]],
  ['Giải thích vai trò của cốc nước vôi trong và vì sao phải để cây trong tối 2 ngày.',[['Nước vôi trong hấp thụ CO2 trong chuông.',.25],['Để cây trong tối cho tinh bột có sẵn trong lá được dùng hết.',.25]]]]]});
/* ---------------- Bài 6. Hô hấp ở thực vật ---------------- */
KP(6,'p','NB','hô hấp ở thực vật',[
  ['Hô hấp ở thực vật phân giải chất hữu cơ, tạo ra ATP và nhiệt năng.','Hô hấp ở thực vật tổng hợp chất hữu cơ từ CO2 và nước.','Đó là quang hợp.'],
  ['Hô hấp hiếu khí gồm đường phân, chu trình Krebs và chuỗi truyền electron.','Hô hấp hiếu khí gồm pha sáng và pha tối.','Pha sáng, pha tối thuộc quang hợp.'],
  ['Phân giải hiếu khí 1 phân tử glucose thu được khoảng 30 – 32 ATP.','Phân giải hiếu khí 1 phân tử glucose thu được 2 ATP.','2 ATP là kết quả của lên men.'],
  ['Khi thiếu O2, tế bào rễ có thể lên men tạo ethanol hoặc lactate.','Khi thiếu O2, tế bào rễ thực hiện chu trình Krebs mạnh hơn.','Chu trình Krebs cần O2 (gián tiếp).'],
  ['Hạt đang nảy mầm có cường độ hô hấp cao.','Hạt khô có cường độ hô hấp cao hơn hạt đang nảy mầm.','Nảy mầm cần nhiều năng lượng.'],
  ['Trong giới hạn nhất định, nhiệt độ tăng thì cường độ hô hấp tăng.','Nhiệt độ không ảnh hưởng đến cường độ hô hấp.','Nhiệt độ ảnh hưởng đến hoạt tính enzyme.'],
  ['Nồng độ CO2 cao ức chế hô hấp.','Nồng độ CO2 cao thúc đẩy hô hấp.','Ứng dụng: bảo quản nông sản trong môi trường giàu CO2.']]);
BG(6,'b',['TH','VD'],{a:'Biện pháp bảo quản nông sản bằng cách # nhằm',b:'Biện pháp bảo quản nông sản nào sau đây nhằm #?',c:'cơ sở của các biện pháp bảo quản nông sản',p:'Bảo quản bằng cách # nhằm @'},[
  ['phơi, sấy khô','giảm hàm lượng nước, hạn chế hô hấp'],['giữ trong kho lạnh','giảm nhiệt độ, làm enzyme hô hấp hoạt động yếu'],['bơm khí CO2 vào kho kín','tăng nồng độ khí ức chế hô hấp'],['hút chân không','loại bỏ O2 khỏi bao bì']]);
PL(6,'l',['TH','TH'],{n:'Đặc điểm',p:'là của hô hấp hiếu khí',kp:'là của lên men',g:'Hô hấp hiếu khí cần O2, tạo nhiều ATP; lên men không cần O2'},['cần O2','tạo ra 30 – 32 ATP từ một phân tử glucose','có chuỗi truyền electron','sản phẩm cuối là CO2 và H2O'],['không cần O2','chỉ thu được 2 ATP từ một phân tử glucose','sản phẩm là ethanol hoặc lactate','chỉ diễn ra trong tế bào chất']);
CH(6,{
  q1:['VD',[
    ['Không nên để nhiều cây xanh trong phòng ngủ đóng kín cửa vào ban đêm vì','cây hô hấp lấy O2 và thải CO2',['cây quang hợp thải nhiều O2','cây thải ra khí độc CO','cây hút hết hơi nước trong phòng'],'Ban đêm không có ánh sáng, cây chỉ hô hấp.'],
    ['Sau khi ngâm, hạt thóc cần được ủ ấm và đảo trộn thường xuyên để','cung cấp đủ O2 và giữ nhiệt độ thích hợp cho hô hấp',['ngăn hạt hô hấp','làm khô hạt','loại bỏ enzyme trong hạt'],'Hạt nảy mầm hô hấp mạnh, toả nhiệt.'],
    ['Xới đất, làm cỏ sục bùn cho lúa có tác dụng','tăng lượng O2 cho rễ hô hấp',['giảm lượng O2 trong đất','tăng lượng CO2 trong đất','ngăn rễ hút khoáng'],'Rễ hô hấp tốt thì hút nước, khoáng tốt.'],
    ['Thóc chưa phơi khô đã đổ đống thường bị nóng lên và mọc mầm vì','hạt ẩm hô hấp mạnh, toả nhiệt',['hạt quang hợp mạnh','hạt hấp thụ nhiệt từ mặt đất','hạt không hô hấp'],'Nước là dung môi và nguyên liệu cho phản ứng hô hấp.']]],
  q2:['TH',[
    ['Mối quan hệ giữa quang hợp và hô hấp ở thực vật là','sản phẩm của quá trình này là nguyên liệu của quá trình kia',['hai quá trình diễn ra cùng một bào quan','hai quá trình không liên quan với nhau','cả hai đều giải phóng O2'],'Quang hợp tạo chất hữu cơ, O2; hô hấp tạo CO2, H2O.'],
    ['Giai đoạn chung của hô hấp hiếu khí và lên men là','đường phân',['chu trình Krebs','chuỗi truyền electron','chu trình Calvin'],'Đường phân diễn ra ở tế bào chất, không cần O2.'],
    ['Khi cây bị ngập úng, rễ chuyển sang','lên men, tạo ít năng lượng và tích luỹ chất độc',['quang hợp','hô hấp hiếu khí mạnh hơn','cố định CO2'],'Đất ngập nước thiếu O2.']]]});
BT(6,{n1:[['VD','VD'],r=>{const n=r.int(3,12);return{d:'Coi mỗi phân tử glucose phân giải hiếu khí tạo ra 32 ATP, lên men tạo ra 2 ATP.',h:`số ATP chênh lệch khi phân giải ${n} phân tử glucose theo hai con đường`,a:30*n,u:'ATP',w:[32*n,34*n,2*n],s:`(32 − 2) · ${n} = ${30*n} ATP.`}}],
 n2:[['VD','VD'],r=>{const n=r.int(2,9);return{d:'Phương trình hô hấp hiếu khí: C6H12O6 + 6O2 → 6CO2 + 6H2O. Khối lượng mol: glucose 180 g/mol, O2 32 g/mol, CO2 44 g/mol.',h:`khối lượng O2 cần để phân giải hoàn toàn ${18*n} g glucose`,a:19.2*n,u:'g',w:[3.2*n,26.4*n,18*n],s:`Số mol glucose: ${18*n} : 180 = ${so(n/10)} mol. O2: ${so(n/10)} · 6 · 32 = ${so(lam(19.2*n,1))} g.`}},'nlc']});
DT(6,{d1:['VD','Để bảo quản 100 kg khoai tây, người ta thử ba cách: để ở nhiệt độ phòng 30 °C; để ở kho lạnh 5 °C; để ở kho 5 °C có nồng độ CO2 cao. Sau 2 tháng, khối lượng hao hụt lần lượt là 18 kg, 5 kg, 3 kg.',[
  ['Khoai tây hao hụt khối lượng một phần do hô hấp phân giải chất hữu cơ.','Khoai tây hao hụt khối lượng do quang hợp.','Củ khoai trong kho không quang hợp.'],
  ['Nhiệt độ thấp làm giảm cường độ hô hấp của củ.','Nhiệt độ thấp làm tăng cường độ hô hấp của củ.','So sánh 18 kg và 5 kg hao hụt.'],
  ['Nồng độ CO2 cao ức chế hô hấp của củ.','Nồng độ CO2 cao thúc đẩy hô hấp của củ.','Hao hụt giảm từ 5 kg xuống 3 kg.'],
  ['Mục đích của bảo quản là giảm cường độ hô hấp đến mức tối thiểu.','Mục đích của bảo quản là làm củ ngừng hô hấp hoàn toàn.','Củ ngừng hô hấp thì chết và hỏng.']]]});
CTL(6,{t1:['VD','Hô hấp làm tiêu hao chất hữu cơ của nông sản.',[
  ['Vì sao vẫn phải duy trì hô hấp ở mức tối thiểu mà không dừng hẳn khi bảo quản hạt giống, củ, quả tươi?',[['Hô hấp cung cấp năng lượng duy trì sự sống của hạt, củ, quả.',.25],['Dừng hẳn hô hấp thì tế bào chết, nông sản hỏng, hạt mất khả năng nảy mầm.',.25]]],
  ['Nêu hai biện pháp bảo quản nông sản và cơ sở khoa học.',[['Bảo quản khô: giảm hàm lượng nước nên giảm hô hấp.',.25],['Bảo quản lạnh hoặc tăng nồng độ CO2: ức chế enzyme hô hấp.',.25]]]]]});
/* ---------------- Bài 7. Thực hành: Hô hấp ở thực vật ---------------- */
KP(7,'p','NB','thí nghiệm hô hấp ở thực vật',[
  ['Hạt nảy mầm thải CO2 làm nước vôi trong vẩn đục.','Hạt nảy mầm thải O2 làm nước vôi trong vẩn đục.','CO2 tạo kết tủa CaCO3.'],
  ['Dùng hạt đang nảy mầm vì hạt hô hấp mạnh, dễ quan sát kết quả.','Dùng hạt khô vì hạt khô hô hấp mạnh nhất.','Hạt khô hô hấp rất yếu.'],
  ['Hạt trước khi ủ cần được ngâm trong nước ấm khoảng 40 °C.','Hạt trước khi ủ cần được luộc chín.','Hạt luộc chín đã chết, không hô hấp.'],
  ['Cần dùng chuông thuỷ tinh kín để giữ khí do hạt thải ra.','Cần để hạt ở nơi thoáng gió để thu khí do hạt thải ra.','Khí sẽ khuếch tán ra ngoài nếu không đậy kín.'],
  ['Cốc nước vôi trong đặt cạnh chuông không có hạt là mẫu đối chứng.','Mẫu đối chứng là chuông có nhiều hạt nảy mầm nhất.','Đối chứng cho thấy kết tủa là do CO2 của hạt.'],
  ['Hạt đang nảy mầm trong bình kín làm nhiệt độ trong bình tăng.','Hạt đang nảy mầm trong bình kín làm nhiệt độ trong bình giảm.','Hô hấp toả nhiệt.']]);
BG(7,'b',['TH','VD'],{a:'Kết quả “#” chứng tỏ hô hấp ở hạt',b:'Kết quả nào sau đây chứng tỏ hô hấp ở hạt #?',c:'ý nghĩa của kết quả thí nghiệm hô hấp ở hạt',p:'Kết quả “#” chứng tỏ hô hấp @'},[
  ['nước vôi trong vẩn đục','thải ra khí CO2'],['nhiệt kế trong bình cách nhiệt tăng','toả nhiệt'],['que diêm đang cháy đưa vào bình thì tắt','lấy đi khí O2'],['khối lượng khô của hạt giảm','tiêu hao chất hữu cơ']]);
CH(7,{
  q1:['VD',[
    ['Một nhóm đặt hạt nảy mầm và cốc nước vôi trong ở nơi thoáng, không đậy chuông. Sau 2 giờ nước vôi hầu như không đục. Nguyên nhân là do','CO2 bị khuếch tán ra ngoài không khí',['hạt không hô hấp','nước vôi trong hấp thụ hết O2','hạt quang hợp'],'Phải đậy kín để CO2 tích tụ.'],
    ['Muốn so sánh cường độ hô hấp của hạt nảy mầm và hạt khô, cần','dùng cùng khối lượng hạt, cùng nhiệt độ, cùng thời gian',['dùng hạt nảy mầm nhiều hơn','đặt hạt khô ở nơi nóng hơn','chỉ đo ở hạt nảy mầm'],'Chỉ thay đổi trạng thái của hạt.'],
    ['Thay hạt nảy mầm bằng lá xanh đặt ngoài sáng, nước vôi trong ít bị đục vì','lá quang hợp hấp thụ CO2',['lá không hô hấp','lá thải ra nhiều CO2','lá hấp thụ hết nước vôi'],'Muốn chứng minh lá hô hấp phải đặt trong tối.']]],
  q2:['TH',[
    ['Lớp váng trắng đục trên mặt cốc nước vôi trong là','CaCO3',['Ca(OH)2','CO2','tinh bột'],'CO2 + Ca(OH)2 → CaCO3 + H2O.'],
    ['Để chứng minh hô hấp toả nhiệt, hạt nảy mầm được đặt trong','bình cách nhiệt có cắm nhiệt kế',['cốc thuỷ tinh hở','tủ lạnh','cốc nước vôi trong'],'Bình cách nhiệt giữ lại nhiệt do hạt toả ra.'],
    ['Nếu dùng hạt nảy mầm đã luộc chín, kết quả là','nước vôi trong không vẩn đục',['nước vôi trong đục nhanh hơn','nhiệt độ bình tăng cao','que đóm bùng cháy'],'Enzyme bị biến tính, hạt không hô hấp.']]],
  q3:['NB',[
    ['Hoá chất dùng để nhận biết CO2 do hạt thải ra là','nước vôi trong',['iodine','cobalt chloride','acetone'],'CO2 làm đục nước vôi trong.'],
    ['Loại hạt nào sau đây phù hợp để làm thí nghiệm hô hấp?','hạt đậu xanh nảy mầm',['hạt đậu rang chín','hạt đậu mốc hỏng','hạt nhựa'],'Hạt phải còn sống và hô hấp mạnh.'],
    ['Nhiệt độ thích hợp để ủ hạt nảy mầm là khoảng','30 – 35 °C',['0 – 5 °C','60 – 70 °C','90 – 100 °C'],'Enzyme trong hạt hoạt động tốt ở khoảng nhiệt độ này.']]]});
BT(7,{n1:[['VD','VD'],r=>{const m=r.pick([20,40,50]),k=r.int(3,9),t=r.pick([2,4,5]);return{d:`${m} g hạt đậu nảy mầm thải ra ${so(m*k*t/100)} mg CO2 trong ${t} giờ.`,h:'cường độ hô hấp tính theo mg CO2 mà 100 g hạt thải ra trong 1 giờ',a:k,u:'mg',w:[k*t,k*m/100,k*10],s:`1 giờ, ${m} g hạt thải: ${so(m*k*t/100)} : ${t} = ${so(m*k/100)} mg. Với 100 g hạt: ${so(m*k/100)} · ${so(100/m)} = ${k} mg.`}}]});
DT(7,{d1:['VD','Cho vào ba bình kín giống nhau, mỗi bình một cốc nước vôi trong. Bình 1 có 50 g hạt nảy mầm, bình 2 có 50 g hạt khô, bình 3 có 50 g hạt nảy mầm đã luộc chín. Để ở 30 °C trong 3 giờ.',[
  ['Nước vôi trong ở bình 1 đục nhiều nhất.','Nước vôi trong ở bình 3 đục nhiều nhất.','Hạt nảy mầm hô hấp mạnh, thải nhiều CO2.'],
  ['Nước vôi trong ở bình 3 hầu như không đục.','Nước vôi trong ở bình 3 đục như bình 1.','Hạt luộc chín đã chết.'],
  ['Hạt khô ở bình 2 vẫn hô hấp nhưng rất yếu.','Hạt khô ở bình 2 hô hấp mạnh hơn hạt nảy mầm.','Hàm lượng nước trong hạt khô thấp.'],
  ['Lượng O2 trong bình 1 giảm.','Lượng O2 trong bình 1 tăng.','Hô hấp hiếu khí lấy O2.']]]});
HD(7,{h1:['VD','Trong thí nghiệm hô hấp ở hạt, vì sao cần đặt thêm một chuông có cốc nước vôi trong nhưng không có hạt?','Để loại trừ khả năng nước vôi đục do CO2 có sẵn trong không khí.',['Để hạt có thêm O2.','Để nước vôi không bị khô.','Để tăng lượng CO2 trong chuông có hạt.'],'So sánh hai chuông mới kết luận được CO2 là do hạt thải ra.']});
CTL(7,{t1:['TH','Hạt đậu nảy mầm được đặt trong chuông kín cùng một cốc nước vôi trong.',[
  ['Nêu hiện tượng và giải thích.',[['Trên mặt cốc nước vôi trong xuất hiện váng trắng đục.',.25],['Hạt nảy mầm hô hấp thải CO2, CO2 tác dụng với nước vôi trong tạo CaCO3.',.25]]],
  ['Nếu cho thêm hạt vào chuông, hiện tượng thay đổi thế nào? Vì sao?',[['Nước vôi trong đục nhanh hơn, váng dày hơn.',.25],['Khối lượng hạt lớn hơn nên lượng CO2 thải ra nhiều hơn.',.25]]]]]});
/* ---------------- Bài 8. Dinh dưỡng và tiêu hoá ở động vật ---------------- */
KP(8,'p','NB','dinh dưỡng và tiêu hoá ở động vật',[
  ['Quá trình dinh dưỡng gồm lấy thức ăn, tiêu hoá, hấp thụ, đồng hoá các chất và thải bã.','Quá trình dinh dưỡng chỉ gồm lấy thức ăn và thải phân.','Các chất hấp thụ còn được đồng hoá thành chất sống.'],
  ['Tiêu hoá nội bào diễn ra bên trong tế bào nhờ enzyme của lysosome.','Tiêu hoá nội bào diễn ra trong lòng ống tiêu hoá.','Trong lòng ống tiêu hoá là tiêu hoá ngoại bào.'],
  ['Ở động vật có túi tiêu hoá, thức ăn được tiêu hoá ngoại bào và nội bào.','Ở động vật có túi tiêu hoá, thức ăn chỉ được tiêu hoá nội bào.','Ví dụ: thuỷ tức.'],
  ['Trong ống tiêu hoá, thức ăn đi theo một chiều từ miệng đến hậu môn.','Trong ống tiêu hoá, thức ăn và chất thải cùng đi qua lỗ miệng.','Đó là đặc điểm của túi tiêu hoá.'],
  ['Ruột non là nơi hấp thụ chủ yếu các chất dinh dưỡng.','Dạ dày là nơi hấp thụ chủ yếu các chất dinh dưỡng.','Nhờ nếp gấp, lông ruột, vi nhung mao, bề mặt hấp thụ của ruột non rất lớn.'],
  ['Mật do gan tiết ra giúp nhũ tương hoá lipid.','Mật do gan tiết ra giúp phân giải protein thành amino acid.','Mật không chứa enzyme tiêu hoá.'],
  ['Pepsin trong dịch vị phân giải protein.','Pepsin trong dịch vị phân giải tinh bột.','Tinh bột được phân giải nhờ amylase.']]);
BG(8,'b',['NB','TH'],{a:'Ở người, quá trình tiêu hoá diễn ra ở # là',b:'Ở người, “#” diễn ra ở cơ quan nào của ống tiêu hoá?',c:'tiêu hoá ở các bộ phận của ống tiêu hoá người',p:'Ở #, quá trình diễn ra là @'},[
  ['khoang miệng','nghiền nhỏ thức ăn, phân giải một phần tinh bột chín'],['dạ dày','co bóp trộn thức ăn, bước đầu phân giải protein nhờ pepsin'],['ruột non','phân giải hoàn toàn và hấp thụ phần lớn chất dinh dưỡng'],['ruột già','hấp thụ lại nước, tạo phân']]);
PL(8,'l',['NB','TH'],{n:'Động vật',p:'có ống tiêu hoá',g:'Thuỷ tức, sứa, sán lông có túi tiêu hoá; bọt biển, trùng giày tiêu hoá nội bào'},['giun đất','châu chấu','cá chép','chim bồ câu','thỏ'],['thuỷ tức','sán lông','sứa','bọt biển','san hô']);
CH(8,{
  q1:['TH',[
    ['Ưu điểm của ống tiêu hoá so với túi tiêu hoá là','thức ăn không bị trộn lẫn với chất thải, các bộ phận chuyên hoá',['thức ăn được tiêu hoá nội bào hoàn toàn','không cần enzyme tiêu hoá','thức ăn đi theo hai chiều'],'Dịch tiêu hoá không bị hoà loãng với nước.'],
    ['Sản phẩm cuối cùng của tiêu hoá protein là','amino acid',['glucose','acid béo và glycerol','nucleotide'],'Tinh bột → glucose; lipid → acid béo và glycerol.'],
    ['Ở thuỷ tức, thức ăn được phân giải dở dang trong túi tiêu hoá rồi tiếp tục được','tiêu hoá nội bào ở tế bào thành túi',['thải ra ngoài','tiêu hoá ở ruột non','hấp thụ vào mạch máu'],'Thức ăn được tiêu hoá ngoại bào trước, nội bào sau.']]],
  q2:['VD',[
    ['Người bị cắt bỏ túi mật cần hạn chế ăn','thức ăn nhiều mỡ',['thức ăn nhiều tinh bột','rau xanh','trái cây'],'Mật giúp nhũ tương hoá lipid, thiếu mật thì khó tiêu hoá mỡ.'],
    ['Nhai kĩ giúp tiêu hoá tốt hơn vì','tăng diện tích tiếp xúc của thức ăn với enzyme',['làm mất hoạt tính của enzyme','thức ăn đi nhanh qua dạ dày','giảm tiết nước bọt'],'Thức ăn nhỏ, trộn đều với nước bọt.'],
    ['Người bị viêm loét dạ dày do vi khuẩn HP nên','khám và dùng thuốc theo chỉ định, không dùng chung bát đũa, nước chấm',['tự mua thuốc giảm đau uống dài ngày','ăn nhiều đồ chua cay','nhịn ăn để dạ dày nghỉ'],'Vi khuẩn HP lây qua đường ăn uống.'],
    ['Người ăn ít rau xanh, uống ít nước dễ bị','táo bón',['tiêu chảy cấp','sâu răng','còi xương'],'Chất xơ và nước giúp phân mềm, tăng nhu động ruột.']]]});
BT(8,{n1:[['VD','VD'],r=>{const c=r.int(20,40)*10,p=r.int(5,12)*10,l=r.int(3,8)*10,a=4*c+4*p+9*l;return{d:`Một người trong ngày ăn ${c} g carbohydrate, ${p} g protein và ${l} g lipid. Coi 1 g carbohydrate hoặc protein cung cấp 4 kcal, 1 g lipid cung cấp 9 kcal.`,h:'năng lượng người đó nhận được từ khẩu phần',a,u:'kcal',w:[4*(c+p+l),4*c+9*(p+l),a-9*l],s:`4 · ${c} + 4 · ${p} + 9 · ${l} = ${so(a)} kcal.`}}]});
DT(8,{d1:['VD','Bảng thành phần dinh dưỡng của hai suất ăn trưa có cùng năng lượng: suất A gồm cơm, thịt nạc, rau xanh, trái cây; suất B gồm gà rán, khoai tây chiên, nước ngọt.',[
  ['Suất A cung cấp nhiều chất xơ và vitamin hơn.','Suất B cung cấp nhiều chất xơ và vitamin hơn.','Rau xanh, trái cây giàu chất xơ và vitamin.'],
  ['Ăn thường xuyên suất B làm tăng nguy cơ béo phì, bệnh tim mạch.','Ăn thường xuyên suất B giúp phòng bệnh tim mạch.','Suất B nhiều chất béo, đường và muối.'],
  ['Chế độ ăn hợp lí cần đủ chất và đủ lượng.','Chế độ ăn hợp lí chỉ cần đủ năng lượng.','Hai suất ăn cùng năng lượng nhưng chất lượng dinh dưỡng khác nhau.'],
  ['Học sinh cần năng lượng nhiều hơn khi hoạt động thể lực mạnh.','Nhu cầu năng lượng của học sinh không phụ thuộc vào mức hoạt động.','Nhu cầu phụ thuộc độ tuổi, giới tính, mức hoạt động.']]]});
CTL(8,{t1:['TH','Tiêu hoá thức ăn ở người diễn ra trong ống tiêu hoá.',[
  ['Nêu các đặc điểm của ruột non phù hợp với chức năng hấp thụ.',[['Ruột non dài; niêm mạc có nhiều nếp gấp, lông ruột và vi nhung mao làm tăng diện tích bề mặt.',.25],['Lông ruột có mạng lưới mao mạch và mạch bạch huyết dày đặc.',.25]]],
  ['Nêu hai biện pháp phòng bệnh về tiêu hoá.',[['Ăn uống hợp vệ sinh, ăn chín uống sôi, rửa tay trước khi ăn.',.25],['Ăn đủ chất, nhai kĩ, ăn đúng giờ, uống đủ nước, tập thể dục.',.25]]]]]});
/* ---------------- Bài 9. Hô hấp ở động vật ---------------- */
KP(9,'p','NB','hô hấp ở động vật',[
  ['Bề mặt trao đổi khí cần rộng, mỏng, ẩm ướt và có nhiều mao mạch.','Bề mặt trao đổi khí cần dày, khô và ít mao mạch.','Đặc điểm đó giúp O2 và CO2 khuếch tán nhanh.'],
  ['Khí trao đổi qua bề mặt hô hấp theo cơ chế khuếch tán.','Khí trao đổi qua bề mặt hô hấp theo cơ chế vận chuyển chủ động.','Khí đi từ nơi có phân áp cao đến nơi có phân áp thấp.'],
  ['Côn trùng trao đổi khí qua hệ thống ống khí.','Côn trùng trao đổi khí qua phổi.','Ống khí phân nhánh đến tận tế bào.'],
  ['Phổi chim có hệ thống túi khí nên không khí giàu O2 đi qua phổi cả khi hít vào và thở ra.','Phổi chim chỉ nhận không khí giàu O2 khi thở ra.','Vì vậy chim trao đổi khí rất hiệu quả.'],
  ['Ở cá xương, dòng nước chảy qua mang ngược chiều với dòng máu trong mao mạch mang.','Ở cá xương, dòng nước chảy qua mang cùng chiều với dòng máu trong mao mạch mang.','Dòng chảy ngược chiều làm tăng hiệu quả trao đổi khí.'],
  ['Khói thuốc lá làm tê liệt lông nhung ở đường dẫn khí và gây ung thư phổi.','Khói thuốc lá giúp làm sạch đường dẫn khí.','Khói thuốc lá chứa nhiều chất gây ung thư.'],
  ['Giun đất trao đổi khí qua bề mặt cơ thể.','Giun đất trao đổi khí qua mang.','Da giun đất mỏng, ẩm, có nhiều mao mạch.']]);
BG(9,'b',['NB','TH'],{a:'Hình thức trao đổi khí ở # là',b:'Nhóm động vật nào sau đây có hình thức #?',c:'các hình thức trao đổi khí ở động vật',p:'Ở #, hình thức trao đổi khí là @'},[
  ['giun đất, thuỷ tức','trao đổi khí qua bề mặt cơ thể'],['châu chấu, dế mèn','trao đổi khí qua hệ thống ống khí'],['cá, tôm, trai sông','trao đổi khí qua mang'],['thỏ, chim bồ câu, thằn lằn','trao đổi khí qua phổi']]);
CH(9,{
  q1:['VD',[
    ['Cá lên cạn một thời gian ngắn thì chết vì','các phiến mang dính lại, bề mặt trao đổi khí giảm và bị khô',['không khí có ít O2 hơn nước','cá không có hệ tuần hoàn','mang cá hấp thụ quá nhiều O2'],'Nồng độ O2 trong không khí cao hơn trong nước nhưng mang xẹp và khô.'],
    ['Khi bắt giun đất để lên mặt đất khô ráo, giun nhanh chết vì','da khô nên khí không khuếch tán được qua da',['giun bị chết đói','ánh sáng phá huỷ hệ thần kinh','giun hô hấp bằng mang'],'Khí phải hoà tan trong lớp ẩm trước khi khuếch tán qua da.'],
    ['Trong ao nuôi cá dày, người ta thường dùng máy sục khí, quạt nước để','tăng lượng O2 hoà tan trong nước',['tăng lượng CO2 hoà tan','làm giảm nhiệt độ cơ thể cá','ngăn cá ăn quá nhiều'],'Mật độ cá cao làm O2 trong nước giảm.'],
    ['Đốt than sưởi trong phòng kín rất nguy hiểm vì sinh ra','khí CO gắn chặt với hemoglobin',['khí O2 làm phổi giãn ra','khí N2 gây tắc mạch','hơi nước gây viêm phổi'],'Hemoglobin gắn CO không vận chuyển được O2.']]],
  q2:['TH',[
    ['Động vật có hình thức trao đổi khí hiệu quả nhất trên cạn là','chim',['ếch','bò sát','giun đất'],'Nhờ hệ thống túi khí và dòng khí một chiều qua phổi.'],
    ['Ở người, khi hít vào thì','cơ hoành và cơ liên sườn ngoài co, thể tích lồng ngực tăng',['cơ hoành dãn, thể tích lồng ngực giảm','áp suất trong phổi cao hơn khí quyển','phế nang xẹp lại'],'Áp suất trong phổi giảm xuống thấp hơn áp suất khí quyển nên không khí đi vào.'],
    ['Nguyên nhân hàng đầu gây bệnh hô hấp là','ô nhiễm không khí và khói thuốc lá',['ăn nhiều rau xanh','tập thể dục đều đặn','uống nhiều nước'],'Bụi mịn, khí độc, khói thuốc làm tổn thương đường hô hấp.']]],
  q3:['NB',[
    ['Đơn vị trao đổi khí của phổi người là','phế nang',['phế quản','khí quản','thanh quản'],'Khoảng 300 – 700 triệu phế nang tạo diện tích trao đổi khí rất lớn.'],
    ['Loài nào sau đây vừa trao đổi khí qua da vừa qua phổi?','ếch',['cá chép','thằn lằn','chim sẻ'],'Phổi ếch có ít phế nang, da ếch ẩm là nơi trao đổi khí quan trọng.'],
    ['Khí được máu mang từ phổi đến các tế bào là','O2',['CO2','N2','CO'],'Tế bào dùng O2 để hô hấp và thải CO2.']]]});
BT(9,{n1:[['VD','VD'],r=>{const n=r.int(12,20),v=r.pick([400,450,500,600]);return{d:`Một người thở ${n} nhịp mỗi phút, mỗi nhịp hít vào ${v} mL không khí, trong đó 150 mL nằm ở khí quản, phế quản, không tham gia trao đổi khí.`,h:'lượng khí đến được phế nang trong 1 phút',a:n*(v-150),u:'mL',w:[n*v,n*150,n*(v+150)],s:`(${v} − 150) · ${n} = ${so(n*(v-150))} mL.`}}],
 n2:[['VD','VD'],r=>{const n=r.int(4,8)*2.5,o=r.pick([4,5]);return{d:`Một người hít thở ${so(n)} lít không khí mỗi phút. Không khí hít vào có 21% O2, không khí thở ra có ${21-o}% O2. Coi thể tích khí hít vào và thở ra bằng nhau.`,h:'thể tích O2 cơ thể hấp thụ trong 1 phút',a:n*o*10,u:'mL',w:[n*o,n*210,n*(21-o)*10],s:`${so(n)} · ${o}% = ${so(n*o/100)} lít = ${so(n*o*10)} mL.`}}]});
DB(9,{d1:['VD',r=>{const a=r.int(13,15),b=r.int(26,32),c=r.int(17,19);return{d:`Nhịp thở của một học sinh được đếm ở ba trạng thái:${hinhBangS([['Trạng thái','Ngồi nghỉ','Ngay sau khi chạy 5 phút','Sau khi nghỉ 5 phút'],['Nhịp thở (lần/phút)',a,b,c]])}`,i:[
  ['Khi vận động, nhịp thở tăng để cung cấp thêm O2 cho cơ.','Khi vận động, nhịp thở tăng để giữ lại CO2 trong máu.','Cơ hoạt động mạnh cần nhiều O2 và thải nhiều CO2.'],
  ['Nồng độ CO2 trong máu tăng là tác nhân kích thích trung khu hô hấp.','Nồng độ CO2 trong máu không ảnh hưởng đến nhịp thở.','CO2 làm giảm pH máu, kích thích trung khu hô hấp ở hành não.'],
  ['Sau khi nghỉ 5 phút, nhịp thở chưa hẳn trở về như lúc ngồi nghỉ.','Sau khi nghỉ 5 phút, nhịp thở thấp hơn lúc ngồi nghỉ.',`${c} lần/phút vẫn cao hơn ${a} lần/phút.`],
  ['Người tập thể thao thường xuyên có nhịp thở lúc nghỉ thấp hơn người không tập.','Người tập thể thao thường xuyên có nhịp thở lúc nghỉ cao hơn người không tập.','Dung tích sống lớn nên mỗi nhịp thở trao đổi được nhiều khí hơn.']]}}]});
CTL(9,{t1:['VD','Hệ hô hấp giúp cơ thể lấy O2 và thải CO2.',[
  ['Nêu bốn đặc điểm của bề mặt trao đổi khí hiệu quả.',[['Diện tích bề mặt lớn; mỏng và ẩm ướt.',.25],['Có nhiều mao mạch, máu có sắc tố hô hấp; có sự lưu thông khí tạo chênh lệch nồng độ.',.25]]],
  ['Vì sao luyện tập thể dục, thể thao thường xuyên tốt cho hệ hô hấp?',[['Cơ hô hấp khoẻ, tăng dung tích sống, tăng lượng khí trao đổi mỗi lần thở.',.25],['Nhịp thở lúc nghỉ giảm, khả năng cung cấp O2 khi vận động tốt hơn.',.25]]]]]});
/* ---------------- Bài 10. Tuần hoàn ở động vật ---------------- */
KP(10,'p','NB','tuần hoàn ở động vật',[
  ['Ở hệ tuần hoàn hở, máu có đoạn đi ra khỏi mạch và trộn với dịch mô.','Ở hệ tuần hoàn hở, máu luôn chảy trong mạch kín.','Máu chảy trong mạch kín là hệ tuần hoàn kín.'],
  ['Cá có hệ tuần hoàn đơn, tim hai ngăn.','Cá có hệ tuần hoàn kép, tim bốn ngăn.','Chim, thú có hệ tuần hoàn kép, tim bốn ngăn.'],
  ['Tim co dãn tự động nhờ hệ dẫn truyền tim.','Tim chỉ co dãn khi có xung thần kinh từ não.','Nút xoang nhĩ tự phát xung điện.'],
  ['Thứ tự hoạt động của hệ dẫn truyền tim là nút xoang nhĩ → nút nhĩ thất → bó His → mạng Purkinje.','Thứ tự hoạt động của hệ dẫn truyền tim là nút nhĩ thất → nút xoang nhĩ → mạng Purkinje → bó His.','Nút xoang nhĩ là nơi phát xung.'],
  ['Huyết áp giảm dần từ động mạch đến mao mạch và tĩnh mạch.','Huyết áp tăng dần từ động mạch đến mao mạch và tĩnh mạch.','Do ma sát của máu với thành mạch và giữa các phân tử máu.'],
  ['Vận tốc máu nhỏ nhất ở mao mạch.','Vận tốc máu nhỏ nhất ở động mạch chủ.','Tổng tiết diện mao mạch lớn nhất nên máu chảy chậm nhất.'],
  ['Mao mạch chỉ có một lớp tế bào biểu mô dẹt.','Mao mạch có ba lớp dày, nhiều sợi đàn hồi.','Thành mỏng thuận lợi cho trao đổi chất.']]);
BG(10,'b',['TH','TH'],{a:'Đặc điểm hệ tuần hoàn của # là',b:'Động vật nào sau đây có #?',c:'hệ tuần hoàn của các nhóm động vật',p:'Hệ tuần hoàn của # là @'},[
  ['châu chấu, trai sông','hệ tuần hoàn hở'],['cá xương','hệ tuần hoàn đơn, tim hai ngăn'],['ếch nhái','hệ tuần hoàn kép, tim ba ngăn, máu pha nhiều'],['chim, thú','hệ tuần hoàn kép, tim bốn ngăn, máu không pha']]);
PL(10,'l',['NB','TH'],{n:'Động vật',p:'có hệ tuần hoàn kín',kp:'có hệ tuần hoàn hở',g:'Chân khớp và đa số thân mềm có hệ tuần hoàn hở'},['giun đất','mực ống','cá chép','ếch đồng','thỏ','chim bồ câu'],['châu chấu','tôm','trai sông','ốc sên','nhện']);
CH(10,{
  q1:['TH',[
    ['Trong một chu kì tim ở người, thứ tự các pha là','tâm nhĩ co → tâm thất co → dãn chung',['tâm thất co → tâm nhĩ co → dãn chung','dãn chung → tâm thất co → tâm nhĩ co','tâm nhĩ co → dãn chung → tâm thất co'],'Tâm nhĩ co 0,1 s, tâm thất co 0,3 s, dãn chung 0,4 s.'],
    ['Máu chảy một chiều trong tim nhờ','các van tim',['hệ dẫn truyền tim','thành cơ tim dày','máu có hemoglobin'],'Van nhĩ – thất và van bán nguyệt ngăn máu chảy ngược.'],
    ['Tim đập suốt đời mà không mệt mỏi vì trong mỗi chu kì tim','thời gian nghỉ của các ngăn tim dài hơn thời gian co',['tim chỉ co một nửa','tim không cần năng lượng','các ngăn tim co cùng lúc'],'Tâm nhĩ nghỉ 0,7 s, tâm thất nghỉ 0,5 s trong chu kì 0,8 s.']]],
  q2:['VD',[
    ['Người bị huyết áp cao nên hạn chế ăn','thức ăn mặn, nhiều mỡ động vật',['rau xanh','trái cây tươi','cá'],'Muối làm tăng giữ nước, mỡ gây xơ vữa động mạch.'],
    ['Khi đứng lâu một chỗ, chân dễ bị phù vì','máu ở tĩnh mạch chân khó trở về tim',['động mạch chân ngừng co bóp','máu không đến được chân','tim ngừng đập trong chốc lát'],'Cơ chân ít co nên không ép máu trong tĩnh mạch về tim.'],
    ['Khi mất máu nhiều, huyết áp của cơ thể','giảm do thể tích máu giảm',['tăng do tim đập nhanh','không đổi','tăng do mạch dãn'],'Huyết áp phụ thuộc lực co tim, lượng máu và sức cản của mạch.'],
    ['Khi lao động nặng, cơ thể điều chỉnh bằng cách','tăng nhịp tim và lực co tim',['giảm nhịp tim và lực co tim','giảm lượng máu đến cơ','ngừng hô hấp tế bào'],'Tăng cung cấp O2 và chất dinh dưỡng cho cơ.']]]});
BT(10,{n1:[['VD','VD'],r=>{const n=r.int(11,17)*5,v=r.pick([60,70,75,80]);return{d:`Một người có nhịp tim ${n} lần/phút, mỗi lần tâm thất trái co đẩy đi ${v} mL máu.`,h:'lưu lượng tim (lượng máu tâm thất trái bơm vào động mạch chủ trong 1 phút)',a:n*v,u:'mL',w:[n+v,n*v/2,n*v*2],s:`${n} · ${v} = ${so(n*v)} mL/phút.`}}],
 n2:[['VD','VD'],r=>{const T=r.pick([.6,.75,.8,1,.5,1.2]);return{d:`Một người có chu kì tim kéo dài ${so(T)} giây.`,h:'nhịp tim của người đó',a:60/T,u:'lần/phút',w:[60*T,60/T+15,30/T],s:`60 : ${so(T)} = ${60/T} lần/phút.`}}],
 n3:['VDC',r=>{const k=r.int(5,9),T=.8;return{d:'Trong một chu kì tim 0,8 giây ở người trưởng thành, tâm nhĩ co 0,1 giây, tâm thất co 0,3 giây, dãn chung 0,4 giây.',h:`tổng thời gian tâm thất được nghỉ trong ${k} phút`,a:k*75*.5,u:'giây',w:[k*75*.4,k*75*.3,k*75*.7],s:`Mỗi phút có 60 : 0,8 = 75 chu kì. Tâm thất nghỉ mỗi chu kì 0,8 − 0,3 = 0,5 giây. Tổng: ${k} · 75 · 0,5 = ${so(k*37.5)} giây.`}}]});
DB(10,{d1:['VD',r=>({d:`Bảng số liệu về hệ mạch của một người ở trạng thái nghỉ ngơi:${hinhBangS([['Loại mạch','Động mạch chủ','Động mạch nhỏ','Mao mạch','Tĩnh mạch chủ'],['Huyết áp (mmHg)','100 – 120','60 – 80','15 – 30','0 – 5'],['Vận tốc máu (cm/s)',50,5,.05,20].map((x,i)=>i?so(x):x)])}`,i:[
  ['Huyết áp giảm dần theo chiều máu chảy từ động mạch chủ đến tĩnh mạch chủ.','Huyết áp cao nhất ở mao mạch.','Huyết áp giảm từ khoảng 120 xuống gần 0 mmHg.'],
  ['Máu chảy chậm nhất ở mao mạch.','Máu chảy chậm nhất ở tĩnh mạch chủ.','Vận tốc ở mao mạch chỉ 0,05 cm/s.'],
  ['Máu chảy chậm ở mao mạch thuận lợi cho trao đổi chất với tế bào.','Máu chảy chậm ở mao mạch gây thiếu O2 cho tế bào.','Có đủ thời gian để các chất khuếch tán.'],
  ['Vận tốc máu ở tĩnh mạch chủ lớn hơn ở mao mạch vì tổng tiết diện nhỏ hơn.','Vận tốc máu ở tĩnh mạch chủ lớn hơn ở mao mạch vì huyết áp ở tĩnh mạch cao hơn.','Vận tốc máu tỉ lệ nghịch với tổng tiết diện mạch.']]})]});
CTL(10,{t1:['VD','Hệ tuần hoàn vận chuyển các chất trong cơ thể.',[
  ['Nêu hai ưu điểm của hệ tuần hoàn kép so với hệ tuần hoàn đơn.',[['Máu sau khi trao đổi khí trở về tim rồi mới được bơm đi nuôi cơ thể nên áp lực cao, máu chảy nhanh, đi xa.',.25],['Tăng hiệu quả cung cấp O2 và chất dinh dưỡng cho tế bào, đáp ứng nhu cầu chuyển hoá cao.',.25]]],
  ['Nêu hai biện pháp bảo vệ hệ tuần hoàn.',[['Ăn uống hợp lí: ít muối, ít mỡ động vật, nhiều rau quả; không hút thuốc lá, hạn chế rượu bia.',.25],['Tập thể dục đều đặn, giữ cân nặng hợp lí, khám sức khoẻ định kì.',.25]]]]]});
/* ---------------- Bài 11. Thực hành: Một số thí nghiệm về hệ tuần hoàn ---------------- */
KP(11,'p','NB','thực hành về hệ tuần hoàn',[
  ['Có thể đếm nhịp tim bằng cách bắt mạch ở cổ tay.','Chỉ đếm được nhịp tim khi phẫu thuật mở lồng ngực.','Mỗi lần tim co tạo một lần mạch đập.'],
  ['Trước khi đo huyết áp cần nghỉ ngơi vài phút, giữ tinh thần thoải mái.','Nên đo huyết áp ngay sau khi chạy để có kết quả đúng nhất.','Vận động, căng thẳng làm huyết áp tăng.'],
  ['Trên huyết áp kế điện tử, số lớn là huyết áp tâm thu, số nhỏ là huyết áp tâm trương.','Trên huyết áp kế điện tử, số lớn là huyết áp tâm trương, số nhỏ là huyết áp tâm thu.','Huyết áp tâm thu ứng với lúc tim co.'],
  ['Tim ếch tách rời vẫn co bóp một thời gian chứng tỏ tim có tính tự động.','Tim ếch tách rời ngừng co bóp ngay chứng tỏ tim không có tính tự động.','Nhờ hệ dẫn truyền tim tự phát xung.'],
  ['Nhỏ dung dịch adrenalin làm tim ếch đập nhanh và mạnh hơn.','Nhỏ dung dịch adrenalin làm tim ếch đập chậm và yếu hơn.','Adrenalin có tác dụng như thần kinh giao cảm.'],
  ['Kích thích dây thần kinh đối giao cảm làm tim đập chậm lại.','Kích thích dây thần kinh đối giao cảm làm tim đập nhanh hơn.','Dây giao cảm làm tim đập nhanh, mạnh.']]);
BG(11,'b',['TH','VD'],{a:'Khi # thì hoạt động của tim',b:'Hoạt động của tim # trong trường hợp nào sau đây?',c:'các yếu tố ảnh hưởng đến hoạt động của tim',p:'Khi # thì hoạt động của tim @'},[
  ['nhỏ dung dịch adrenalin 1/50&nbsp;000 vào tim ếch','tăng nhịp và lực co'],['kích thích dây thần kinh đối giao cảm','giảm nhịp, giảm lực co'],['rửa tim bằng dung dịch sinh lí để hết adrenalin','trở về mức ban đầu'],['cắt rời nút xoang nhĩ khỏi phần còn lại của tim','mất nhịp đều bình thường ở phần tim còn lại']]);
CH(11,{
  q1:['VD',[
    ['Kết quả đo huyết áp của một người là 150/95 mmHg qua nhiều lần đo lúc nghỉ. Người này có khả năng','bị tăng huyết áp, cần đi khám',['hoàn toàn bình thường','bị huyết áp thấp','bị thiếu máu'],'Huyết áp từ 140/90 mmHg trở lên được xem là tăng huyết áp.'],
    ['Nhịp tim tăng ngay sau khi chạy tại chỗ 2 phút vì','cơ cần nhiều O2 và chất dinh dưỡng hơn',['máu ít hồng cầu hơn','dây đối giao cảm hoạt động mạnh','huyết áp giảm về 0'],'Tim đập nhanh để tăng lượng máu đến cơ.'],
    ['Khi tim ếch lộ ra ngoài, phải thường xuyên nhỏ dung dịch sinh lí để','tim không bị khô, giữ môi trường phù hợp cho tế bào',['làm tim ngừng đập','cung cấp adrenalin','tăng nhiệt độ tim'],'Dung dịch sinh lí đẳng trương với tế bào ếch.']]],
  q2:['TH',[
    ['Đo huyết áp bằng huyết áp kế điện tử, muốn đo lại phải đợi khoảng','3 phút',['5 giây','60 phút','8 giờ'],'Để máu trong cánh tay lưu thông trở lại bình thường.'],
    ['Huỷ tuỷ sống ếch trước khi mổ nhằm','làm mất phản xạ, ếch không cử động và không đau',['làm tim ngừng đập','làm tim đập nhanh hơn','làm máu đông nhanh'],'Tim ếch vẫn đập nhờ tính tự động.'],
    ['Nhịp tim của một học sinh là 76 lần/phút, huyết áp 110/70 mmHg lúc nghỉ. Kết luận phù hợp là','các chỉ số ở mức bình thường',['tăng huyết áp','nhịp tim quá chậm','cần cấp cứu ngay'],'Nhịp tim lúc nghỉ bình thường khoảng 60 – 100 lần/phút.']]]});
BT(11,{n1:[['TH','TH'],r=>{const k=r.pick([15,30]),n=r.int(4,7)*5-(k===15?r.pick([12,15]):-15);return{d:`Một bạn bắt mạch ở cổ tay đếm được ${n} nhịp trong ${k} giây.`,h:'nhịp tim của bạn đó trong 1 phút',a:n*60/k,u:'nhịp',w:[n*2*(k===15?1:2),n*k/10*2,n+60],s:`${n} · ${60/k} = ${n*60/k} nhịp.`}}],
 n2:[['VD','VD'],r=>{const x=r.int(2,5),a=60+4*r.int(1,5),b=a+12*x,c=a+4*x;return{d:`Nhịp tim của một học sinh lúc nghỉ là ${a} lần/phút, ngay sau khi vận động là ${b} lần/phút, sau khi nghỉ 5 phút là ${c} lần/phút.`,h:'mức giảm nhịp tim trung bình mỗi phút trong 5 phút nghỉ',a:(b-c)/5,u:'lần/phút',w:[(b-a)/5,b-c,(c-a)/5],s:`(${b} − ${c}) : 5 = ${so((b-c)/5)} lần/phút.`}}]});
DB(11,{d1:['VD',r=>{const a=r.int(38,42),b=a+r.int(14,20),c=a-r.int(12,16);return{d:`Trong thí nghiệm trên tim ếch, nhịp tim được ghi lại như sau:${hinhBangS([['Điều kiện','Bình thường','Nhỏ adrenalin','Kích thích dây đối giao cảm'],['Nhịp tim (lần/phút)',a,b,c]])}`,i:[
  ['Adrenalin làm tim ếch đập nhanh hơn.','Adrenalin làm tim ếch đập chậm hơn.',`Nhịp tim tăng từ ${a} lên ${b} lần/phút.`],
  ['Dây thần kinh đối giao cảm có tác dụng ức chế hoạt động của tim.','Dây thần kinh đối giao cảm có tác dụng tăng cường hoạt động của tim.',`Nhịp tim giảm từ ${a} xuống ${c} lần/phút.`],
  ['Trước khi thử điều kiện mới, cần đợi nhịp tim trở lại bình thường.','Có thể thử liên tiếp các điều kiện mà không cần chờ.','Tránh tác động của lần thử trước ảnh hưởng đến kết quả.'],
  ['Hoạt động của tim chịu sự điều hoà của cả thần kinh và hormone.','Hoạt động của tim chỉ chịu sự điều hoà của hormone.','Adrenalin là hormone, dây đối giao cảm thuộc hệ thần kinh.']]}}]});
HD(11,{h1:['TH','Khi đo huyết áp ở tư thế ngồi, cánh tay quấn vòng bít nên đặt thế nào?','Để ngửa, thả lỏng trên bàn, ngang với tim.',['Giơ thẳng lên cao quá đầu.','Thõng xuống dưới ghế.','Nắm chặt và gồng cơ.'],'Đặt sai vị trí làm kết quả đo sai lệch.']});
CTL(11,{t1:['VD','Một nhóm học sinh đếm nhịp tim của mình lúc nghỉ và ngay sau khi nhảy dây 2 phút.',[
  ['Dự đoán và giải thích sự thay đổi nhịp tim.',[['Nhịp tim ngay sau khi nhảy dây tăng so với lúc nghỉ.',.25],['Cơ hoạt động mạnh cần nhiều O2 và thải nhiều CO2, tim đập nhanh để tăng lượng máu đến cơ.',.25]]],
  ['Vì sao người luyện tập thể thao thường xuyên có nhịp tim lúc nghỉ thấp hơn người bình thường?',[['Cơ tim khoẻ, mỗi lần co bơm được nhiều máu hơn.',.25],['Chỉ cần ít nhịp hơn vẫn đủ lượng máu cho cơ thể.',.25]]]]]});
/* ---------------- Bài 12. Miễn dịch ở người và động vật ---------------- */
KP(12,'p','NB','miễn dịch ở người và động vật',[
  ['Miễn dịch không đặc hiệu có sẵn từ khi sinh ra.','Miễn dịch không đặc hiệu chỉ hình thành sau khi tiêm vaccine.','Miễn dịch đặc hiệu mới hình thành khi tiếp xúc kháng nguyên.'],
  ['Da, niêm mạc, dịch dạ dày thuộc hàng rào bảo vệ không đặc hiệu.','Da, niêm mạc, dịch dạ dày thuộc miễn dịch đặc hiệu.','Chúng ngăn mọi loại mầm bệnh.'],
  ['Miễn dịch dịch thể là miễn dịch nhờ kháng thể do tương bào tiết ra.','Miễn dịch dịch thể là miễn dịch nhờ tế bào T độc tiêu diệt tế bào nhiễm bệnh.','Đó là miễn dịch tế bào.'],
  ['Tế bào nhớ giúp cơ thể đáp ứng nhanh và mạnh hơn khi gặp lại kháng nguyên.','Tế bào nhớ làm cơ thể không phản ứng khi gặp lại kháng nguyên.','Đó là cơ sở của tiêm chủng.'],
  ['Vaccine chứa kháng nguyên đã được làm suy yếu hoặc bất hoạt.','Vaccine chứa thuốc kháng sinh tiêu diệt mầm bệnh.','Kháng nguyên kích thích cơ thể tạo miễn dịch.'],
  ['Dị ứng là phản ứng quá mức của cơ thể đối với kháng nguyên nhất định.','Dị ứng là tình trạng cơ thể không có khả năng miễn dịch.','Ví dụ: dị ứng phấn hoa, hải sản.'],
  ['Trong bệnh tự miễn, hệ miễn dịch tấn công nhầm tế bào của cơ thể.','Trong bệnh tự miễn, hệ miễn dịch chỉ tấn công vi khuẩn lạ.','Ví dụ: đái tháo đường type 1, lupus ban đỏ.']]);
BG(12,'b',['NB','TH'],{a:'Trong đáp ứng miễn dịch, # có vai trò',b:'Trong đáp ứng miễn dịch, tế bào nào có vai trò #?',c:'vai trò của các tế bào miễn dịch',p:'Vai trò của # là @'},[
  ['tế bào T hỗ trợ','hoạt hoá tế bào B và tế bào T độc'],['tương bào','sản sinh kháng thể'],['tế bào T độc hoạt hoá','tiêu diệt tế bào nhiễm virus, tế bào ung thư'],['đại thực bào','thực bào và trình diện kháng nguyên'],['tế bào nhớ','ghi nhớ kháng nguyên, đáp ứng nhanh khi gặp lại']]);
PL(12,'l',['NB','TH'],{n:'Thành phần, phản ứng',p:'thuộc miễn dịch không đặc hiệu',kp:'thuộc miễn dịch đặc hiệu',g:'Miễn dịch đặc hiệu gồm miễn dịch dịch thể và miễn dịch tế bào'},['da và niêm mạc','phản ứng viêm','sốt','đại thực bào nuốt vi khuẩn','acid trong dịch dạ dày'],['kháng thể do tương bào tiết ra','tế bào T độc hoạt hoá','tế bào B nhớ','tế bào T hỗ trợ hoạt hoá']);
CH(12,{
  q1:['VD',[
    ['Người đã mắc bệnh thuỷ đậu rất hiếm khi mắc lại vì','trong cơ thể có các tế bào nhớ đặc hiệu với virus thuỷ đậu',['virus thuỷ đậu không còn tồn tại','cơ thể không còn thụ thể nào','da trở nên dày hơn'],'Đáp ứng miễn dịch lần hai nhanh và mạnh hơn.'],
    ['Khi bị rắn độc cắn, bệnh nhân được tiêm huyết thanh kháng nọc vì huyết thanh','chứa sẵn kháng thể trung hoà nọc độc',['chứa nọc độc đã làm yếu','chứa vi khuẩn sống','kích thích tạo tế bào nhớ lâu dài'],'Đó là miễn dịch thụ động, có tác dụng ngay.'],
    ['Khi ghép thận, bệnh nhân phải dùng thuốc ức chế miễn dịch để','hạn chế thải loại cơ quan ghép',['tăng số lượng kháng thể','diệt vi khuẩn trong thận','làm thận lớn nhanh'],'Hệ miễn dịch coi thận ghép là vật lạ.'],
    ['Sốt nhẹ có lợi cho cơ thể vì','ức chế sự sinh sản của vi khuẩn, tăng hoạt động thực bào',['làm chết mọi tế bào của cơ thể','làm giảm lượng bạch cầu','làm giảm trao đổi chất'],'Sốt trên 39 °C kéo dài lại nguy hiểm, cần hạ sốt.']]],
  q2:['TH',[
    ['Trình tự của phản ứng viêm là','mạch máu dãn, tăng tính thấm → bạch cầu đến ổ viêm → thực bào mầm bệnh',['thực bào mầm bệnh → mạch máu co lại → sốt','bạch cầu bị diệt → mạch máu dãn → tạo vết thương','tạo kháng thể → da dày lên → mạch máu co'],'Vùng viêm có biểu hiện sưng, nóng, đỏ, đau.'],
    ['HIV gây suy giảm miễn dịch vì phá huỷ','tế bào T hỗ trợ',['hồng cầu','tiểu cầu','tế bào biểu bì'],'Thiếu tế bào T hỗ trợ thì cả miễn dịch dịch thể và tế bào đều suy giảm.'],
    ['Phân tử nào sau đây gắn đặc hiệu với kháng nguyên?','kháng thể',['hemoglobin','insulin','cellulose'],'Mỗi kháng thể chỉ nhận diện một quyết định kháng nguyên.']]]});
DB(12,{d1:['VD',r=>({d:`Đồ thị cho biết nồng độ kháng thể trong máu một người sau hai lần tiếp xúc với cùng một kháng nguyên (lần 1 vào ngày 0, lần 2 vào ngày 28).${hinhDuong({x:['0','7','14','21','28','35','42','49'],y:[10,2],xl:'Ngày',yl:'Nồng độ kháng thể',d:[['',[0,.6,2,1.4,1,8.6,9.4,8.2]]]})}`,i:[
  ['Đáp ứng miễn dịch lần 2 mạnh hơn lần 1.','Đáp ứng miễn dịch lần 2 yếu hơn lần 1.','Nồng độ kháng thể cực đại lần 2 cao hơn nhiều.'],
  ['Đáp ứng miễn dịch lần 2 nhanh hơn nhờ có tế bào nhớ.','Đáp ứng miễn dịch lần 2 nhanh hơn do không cần tế bào B.','Tế bào nhớ hình thành sau lần tiếp xúc thứ nhất.'],
  ['Đồ thị giải thích vì sao một số vaccine cần tiêm nhắc lại.','Đồ thị cho thấy tiêm nhắc lại làm mất miễn dịch.','Tiêm nhắc lại làm tăng lượng kháng thể và tế bào nhớ.'],
  ['Kháng thể do tương bào tạo ra.','Kháng thể do hồng cầu tạo ra.','Tương bào biệt hoá từ tế bào B.']]})]});
BT(12,{n1:[['VD','VD'],r=>{const N=r.int(3,9)*100,p=r.pick([80,85,90,95]),h=r.pick([90,95,80]);return{d:`Một xã có ${so(N)} trẻ em, ${p}% số trẻ được tiêm vaccine sởi. Trong số trẻ được tiêm, ${h}% có miễn dịch.`,h:'số trẻ có miễn dịch với bệnh sởi nhờ vaccine',a:Math.round(N*p*h/10000),u:'trẻ',w:[N*p/100,N*h/100,N*(100-p)/100],s:`${so(N)} · ${p}% · ${h}% ${N*p*h%10000?'≈':'='} ${Math.round(N*p*h/10000)} trẻ.`}}]});
CTL(12,{t1:['VD','Tiêm chủng vaccine là biện pháp phòng bệnh hiệu quả.',[
  ['Giải thích cơ chế phòng bệnh của vaccine.',[['Vaccine chứa kháng nguyên bất hoạt hoặc suy yếu, kích thích cơ thể tạo kháng thể và tế bào nhớ.',.25],['Khi mầm bệnh thật xâm nhập, tế bào nhớ giúp đáp ứng nhanh, mạnh nên không mắc bệnh hoặc bệnh nhẹ.',.25]]],
  ['Vì sao cần nhiều người trong cộng đồng cùng tiêm vaccine?',[['Khi tỉ lệ người có miễn dịch cao, mầm bệnh khó lây lan.',.25],['Nhờ đó bảo vệ được cả những người không thể tiêm vaccine (trẻ sơ sinh, người suy giảm miễn dịch).',.25]]]]]});
/* ---------------- Bài 13. Bài tiết và cân bằng nội môi ---------------- */
KP(13,'p','NB','bài tiết và cân bằng nội môi',[
  ['Bài tiết là quá trình loại bỏ chất thải sinh ra từ chuyển hoá, chất độc và chất dư thừa.','Bài tiết là quá trình thải thức ăn không tiêu hoá được ra khỏi ruột.','Thải phân không phải là bài tiết các sản phẩm chuyển hoá.'],
  ['Nước tiểu đầu được tạo ra nhờ quá trình lọc máu ở cầu thận.','Nước tiểu đầu được tạo ra nhờ quá trình tiết ở bàng quang.','Bàng quang chỉ chứa nước tiểu.'],
  ['Phần lớn nước và chất dinh dưỡng trong nước tiểu đầu được tái hấp thụ ở ống thận.','Toàn bộ nước tiểu đầu được thải ra ngoài.','Mỗi ngày lọc khoảng 180 lít nước tiểu đầu nhưng chỉ thải 1 – 2 lít nước tiểu.'],
  ['Cân bằng nội môi là duy trì ổn định các điều kiện lí, hoá của môi trường trong cơ thể.','Cân bằng nội môi là giữ cho môi trường ngoài cơ thể không đổi.','Ví dụ: duy trì glucose máu, pH máu, thân nhiệt.'],
  ['Một hệ thống điều hoà nội môi gồm bộ phận tiếp nhận, bộ phận điều khiển và bộ phận thực hiện.','Một hệ thống điều hoà nội môi chỉ gồm bộ phận thực hiện.','Cơ chế chủ yếu là liên hệ ngược âm tính.'],
  ['Insulin làm giảm nồng độ glucose trong máu.','Insulin làm tăng nồng độ glucose trong máu.','Glucagon làm tăng nồng độ glucose trong máu.'],
  ['ADH làm tăng tái hấp thụ nước ở ống thận.','ADH làm giảm tái hấp thụ nước ở ống thận.','Uống ít nước thì ADH tăng, nước tiểu ít và đặc.']]);
BG(13,'b',['NB','TH'],{a:'Sản phẩm bài tiết chủ yếu của # là',b:'“#” là sản phẩm bài tiết chủ yếu của cơ quan nào?',c:'sản phẩm bài tiết của các cơ quan',p:'Sản phẩm bài tiết chủ yếu của # là @'},[
  ['thận','nước tiểu chứa urea, chất dư thừa'],['phổi','khí CO2'],['da','mồ hôi chứa nước, muối, ít urea'],['hệ tiêu hoá','bilirubin thải theo phân']]);
BG(13,'c',['TH','VD'],{a:'Khi #, cơ chế điều hoà diễn ra là',b:'Cơ chế điều hoà “#” diễn ra trong trường hợp nào sau đây?',c:'cơ chế cân bằng nội môi',p:'Khi #, cơ chế điều hoà diễn ra là @'},[
  ['nồng độ glucose trong máu tăng sau bữa ăn','tuyến tuỵ tăng tiết insulin'],['nồng độ glucose trong máu giảm khi đói','tuyến tuỵ tăng tiết glucagon'],['mất nhiều nước do ra mồ hôi','tuyến yên tăng giải phóng ADH, gây cảm giác khát'],['nồng độ CO2 trong máu tăng','trung khu hô hấp bị kích thích, làm tăng nhịp thở']]);
CH(13,{
  q1:['VD',[
    ['Trong nước tiểu của người bị bệnh đái tháo đường thường có','glucose',['protein huyết tương','hồng cầu','tinh bột'],'Glucose trong máu quá cao, ống thận không tái hấp thụ hết.'],
    ['Uống nhiều rượu bia làm đi tiểu nhiều vì ethanol','ức chế giải phóng ADH',['kích thích giải phóng ADH','làm thận ngừng lọc máu','tăng tái hấp thụ nước'],'Tái hấp thụ nước giảm nên lượng nước tiểu tăng.'],
    ['Người ăn quá mặn trong thời gian dài dễ bị','tăng huyết áp, tăng gánh nặng cho thận',['hạ huyết áp','thiếu máu','còi xương'],'Na^+ cao làm tăng áp suất thẩm thấu, cơ thể giữ nước.'],
    ['Xét nghiệm máu cho kết quả glucose lúc đói 8,5 mmol/L (bình thường khoảng 3,9 – 6,4 mmol/L). Người này có nguy cơ mắc bệnh','đái tháo đường',['gout','viêm gan','hen suyễn'],'Cần khám và xét nghiệm lại để chẩn đoán.']]],
  q2:['TH',[
    ['Thứ tự các quá trình tạo nước tiểu là','lọc ở cầu thận → tái hấp thụ → tiết ở ống thận',['tái hấp thụ → lọc → tiết','tiết → lọc ở cầu thận → tái hấp thụ','lọc ở ống góp → tiết ở cầu thận → tái hấp thụ'],'Nước tiểu chính thức đổ vào ống góp, bể thận.'],
    ['Khi nồng độ glucose trong máu giảm, glucagon tác động đến gan làm','phân giải glycogen thành glucose',['tổng hợp glycogen từ glucose','tổng hợp insulin','giữ glucose trong tế bào gan'],'Glucose được đưa vào máu.'],
    ['Đơn vị chức năng của thận là','nephron',['neuron','phế nang','lông ruột'],'Mỗi thận có khoảng 1 triệu nephron.']]]});
BT(13,{n1:[['VD','VD'],r=>{const h=r.int(2,12)*2;return{d:'Mỗi phút hai thận của một người lọc được 125 mL nước tiểu đầu.',h:`thể tích nước tiểu đầu tạo thành trong ${h} giờ`,a:7.5*h,u:'lít',w:[.125*h,.75*h,15*h],s:`125 · 60 · ${h} = ${so(7500*h)} mL = ${so(7.5*h)} lít.`}}],
 n2:[['VDC','VDC'],r=>{const u=r.pick([1.2,1.5,1.8,2.1]);return{d:`Mỗi ngày thận của một người lọc ra 180 lít nước tiểu đầu và thải ${so(u)} lít nước tiểu.`,h:'tỉ lệ nước tiểu đầu được tái hấp thụ (làm tròn đến hàng phần mười)',a:lam((180-u)/1.8,1),u:'%',w:[lam(u/1.8,1),lam((180-10*u)/1.8,1),lam((180-4*u)/1.8,1)],s:`(180 − ${so(u)}) : 180 · 100% ≈ ${so(lam((180-u)/1.8,1))}%.`}}]});
DB(13,{d1:['VD',r=>({d:`Đồ thị cho biết nồng độ glucose trong máu của hai người sau khi cùng uống 75 g glucose.${hinhDuong({x:['0','30','60','90','120','180'],y:[16,4],xl:'Thời gian (phút)',yl:'Glucose (mmol/L)',d:[['Người A',[5,8,7.2,6.2,5.4,5]],['Người B',[8.4,12.5,14.6,14.2,13,11]]]})}`,i:[
  ['Người B có dấu hiệu của bệnh đái tháo đường.','Người A có dấu hiệu của bệnh đái tháo đường.','Glucose của người B cao lúc đói và chậm giảm.'],
  ['Ở người A, nồng độ glucose giảm sau 30 phút nhờ tác dụng của insulin.','Ở người A, nồng độ glucose giảm sau 30 phút nhờ tác dụng của glucagon.','Insulin làm tế bào tăng nhận glucose, gan tăng tạo glycogen.'],
  ['Ở người B, có thể tuyến tuỵ tiết không đủ insulin hoặc tế bào kém đáp ứng với insulin.','Ở người B, tuyến tuỵ tiết quá nhiều insulin nên glucose tăng.','Đó là nguyên nhân của đái tháo đường type 1 và type 2.'],
  ['Sau 180 phút, nồng độ glucose của người A trở về gần mức ban đầu.','Sau 180 phút, nồng độ glucose của người A vẫn cao gấp đôi ban đầu.','Đó là kết quả của cân bằng nội môi.']]})]});
CTL(13,{t1:['VD','Cơ thể người luôn duy trì nồng độ glucose trong máu tương đối ổn định.',[
  ['Trình bày cơ chế điều hoà khi nồng độ glucose trong máu tăng sau bữa ăn.',[['Tuyến tuỵ nhận biết glucose máu tăng và tiết insulin.',.25],['Insulin làm gan, cơ nhận glucose để tổng hợp glycogen, các tế bào tăng sử dụng glucose; glucose máu trở lại bình thường.',.25]]],
  ['Nêu hai việc nên làm để bảo vệ thận.',[['Uống đủ nước, không ăn quá mặn, quá nhiều đạm.',.25],['Không nhịn tiểu lâu, không lạm dụng thuốc và rượu bia, khám sức khoẻ định kì.',.25]]]]]});
}
