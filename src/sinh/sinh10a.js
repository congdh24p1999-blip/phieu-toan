/* ================================================================
   Sinh học 10 – Phần mở đầu; Chương 1 Thành phần hoá học của tế bào; Chương 2 Cấu trúc tế bào (Bài 1 – 9), SGK Kết nối tri thức
   ================================================================ */
LY_G=10;
{
/* ---------------- Bài 1. Giới thiệu khái quát môn Sinh học ---------------- */
KP(1,'sh','NB','môn Sinh học và phát triển bền vững',[
  ['Đối tượng nghiên cứu của sinh học là thế giới sống ở mọi cấp độ, từ phân tử, tế bào đến hệ sinh thái.','Đối tượng nghiên cứu của sinh học chỉ gồm các sinh vật nhìn thấy được bằng mắt thường.','Sinh học nghiên cứu sự sống ở tất cả các cấp độ.'],
  ['Phát triển bền vững đáp ứng nhu cầu của hiện tại mà không làm tổn hại đến khả năng đáp ứng nhu cầu của thế hệ tương lai.','Phát triển bền vững là khai thác tối đa tài nguyên để đáp ứng nhu cầu của thế hệ hiện tại.','Đây là định nghĩa của Uỷ ban Môi trường và Phát triển Thế giới (1987).'],
  ['Ứng dụng sinh học vào đời sống không được vi phạm các chuẩn mực đạo đức xã hội.','Nghiên cứu sinh học không cần quan tâm đến vấn đề đạo đức xã hội.','Ví dụ: nhân bản vô tính người là vấn đề bị phản đối về mặt đạo đức.'],
  ['Kiến thức sinh học giúp xây dựng các biện pháp bảo vệ môi trường và đa dạng sinh học.','Sinh học không có vai trò gì trong bảo vệ môi trường.','Ví dụ: dùng vi sinh vật xử lí chất thải, bảo tồn các loài quý hiếm.'],
  ['Sinh học kết hợp với công nghệ thông tin tạo nên ngành tin sinh học.','Sinh học phát triển độc lập, không kết hợp với các ngành khoa học khác.','Sinh học ngày càng kết hợp nhiều với tin học, vật lí, hoá học, toán học.'],
  ['Các ngành y học, dược học, nông nghiệp đều ứng dụng kiến thức sinh học.','Kiến thức sinh học chỉ được ứng dụng trong ngành y học.','Sinh học còn được ứng dụng trong nông, lâm, ngư nghiệp, công nghệ thực phẩm, pháp y.']]);
BG(1,'lv',['NB','TH'],{a:'Lĩnh vực # chủ yếu nghiên cứu về',b:'Lĩnh vực sinh học nào sau đây chủ yếu nghiên cứu về #?',c:'các lĩnh vực nghiên cứu của sinh học',p:'# nghiên cứu về @'},[
  ['di truyền học','tính di truyền và biến dị của sinh vật'],['sinh học tế bào','cấu trúc và chức năng của tế bào'],['vi sinh vật học','các sinh vật có kích thước hiển vi như vi khuẩn, vi nấm'],['sinh thái học','mối quan hệ giữa sinh vật với sinh vật và với môi trường'],['động vật học','hình thái, giải phẫu, sinh lí, phân loại động vật'],['sinh học phân tử','cơ sở phân tử của các quá trình sống']]);
PL(1,'bv',['TH','VD'],{n:'Hoạt động',p:'góp phần vào phát triển bền vững',g:'Phát triển bền vững đòi hỏi vừa phát triển kinh tế vừa giữ gìn tài nguyên, môi trường'},['sử dụng năng lượng mặt trời thay cho than đá','dùng thiên địch để diệt sâu hại','trồng rừng, bảo vệ rừng đầu nguồn','phân loại và tái chế rác thải','dùng vi sinh vật xử lí nước thải'],['đánh bắt cá bằng kích điện','lạm dụng thuốc trừ sâu hoá học','xả nước thải chưa xử lí ra sông','khai thác rừng nguyên sinh lấy gỗ','buôn bán động vật hoang dã']);
CH(1,{
  ng:['TH',[
    ['Nghề nào sau đây ứng dụng trực tiếp kiến thức sinh học để xác định danh tính, quan hệ huyết thống từ mẫu tóc, máu?','giám định pháp y',['kiến trúc sư','kĩ sư xây dựng','lập trình viên trò chơi'],'Phân tích DNA là một công việc của ngành pháp y.'],
    ['Người nghiên cứu tạo giống lúa chịu mặn thuộc nhóm ngành nghề nào?','nông nghiệp',['du lịch','tài chính','xây dựng'],'Chọn, tạo giống cây trồng là ứng dụng của sinh học trong nông nghiệp.'],
    ['Sản xuất vaccine là ứng dụng của sinh học trong lĩnh vực nào?','y – dược học',['khai khoáng','giao thông vận tải','xây dựng'],'Vaccine dùng để phòng bệnh cho người và vật nuôi.']]],
  dd:['VD',[
    ['Việc làm nào sau đây vi phạm đạo đức trong nghiên cứu, ứng dụng sinh học?','thử nghiệm thuốc mới trên người khi chưa được người đó đồng ý',['dùng vi khuẩn để sản xuất insulin chữa bệnh','xét nghiệm DNA để tìm người thân thất lạc','nuôi cấy mô để nhân giống cây lan'],'Người tham gia thử nghiệm phải được biết thông tin và tự nguyện.'],
    ['Vì sao nhiều quốc gia cấm nhân bản vô tính người?','vì vi phạm các chuẩn mực đạo đức xã hội',['vì tế bào người không có nhân','vì tế bào người không phân chia được','vì làm tăng số lượng loài sinh vật'],'Mọi tiến bộ của sinh học áp dụng vào đời sống không được trái với đạo đức xã hội.'],
    ['Biện pháp nào sau đây vừa tăng năng suất cây trồng vừa hạn chế ô nhiễm môi trường?','dùng phân bón vi sinh thay thế một phần phân bón hoá học',['tăng gấp đôi lượng phân đạm hoá học','phun thuốc trừ sâu định kì dù không có sâu','đốt rừng làm nương rẫy'],'Phân bón vi sinh giúp đất tơi xốp, giảm dư lượng hoá chất.']]],
  vt:['NB',[
    ['Mục tiêu của môn Sinh học là gì?','hình thành năng lực sinh học và góp phần phát triển phẩm chất, năng lực chung của học sinh',['chỉ giúp học sinh ghi nhớ tên các loài','chỉ rèn kĩ năng tính toán','thay thế môn Hoá học và Vật lí'],'Môn Sinh học hình thành, phát triển ở học sinh năng lực sinh học.'],
    ['Vai trò nào sau đây <b>không</b> phải của sinh học?','dự báo tỉ giá ngoại tệ',['chăm sóc sức khoẻ con người','cung cấp lương thực, thực phẩm','bảo vệ môi trường'],'Dự báo tỉ giá thuộc lĩnh vực kinh tế.'],
    ['Vi khuẩn <i>Deinococcus radiodurans</i> chịu được phóng xạ nên có tiềm năng ứng dụng để','làm sạch nơi bị ô nhiễm phóng xạ',['sản xuất vật liệu xây dựng','tạo ra điện hạt nhân','làm thức ăn cho cá'],'Đây là ví dụ về ứng dụng vi sinh vật trong bảo vệ môi trường.']]]});
DT(1,{bv:['TH','Ở một địa phương, người dân thay thuốc trừ sâu hoá học bằng cách nuôi thả ong mắt đỏ kí sinh trứng sâu hại lúa.',[
  ['Đây là ứng dụng kiến thức sinh học vào nông nghiệp.','Đây là ứng dụng kiến thức vật lí vào nông nghiệp.','Dùng quan hệ kí sinh giữa các loài để diệt sâu hại.'],
  ['Biện pháp này góp phần phát triển bền vững.','Biện pháp này đi ngược lại phát triển bền vững.','Giảm hoá chất độc trong đất, nước và nông sản.'],
  ['Biện pháp này giảm dư lượng thuốc trừ sâu trong gạo.','Biện pháp này làm tăng dư lượng thuốc trừ sâu trong gạo.','Không phun hoặc phun ít thuốc hoá học hơn.'],
  ['Lĩnh vực nghiên cứu làm cơ sở cho biện pháp này là sinh thái học.','Lĩnh vực nghiên cứu làm cơ sở cho biện pháp này là giải phẫu người.','Sinh thái học nghiên cứu quan hệ giữa các loài.']]]});
CTL(1,{pt:['TH','Phát triển bền vững là mục tiêu của mọi quốc gia.',[
  ['Phát triển bền vững là gì?',[['Là sự phát triển đáp ứng nhu cầu của xã hội hiện tại.',.25],['Nhưng không làm tổn hại đến khả năng tiếp cận nhu cầu phát triển của các thế hệ tương lai.',.25]]],
  ['Nêu hai việc học sinh có thể làm để góp phần phát triển bền vững.',[['Tiết kiệm điện, nước; phân loại rác, hạn chế đồ nhựa dùng một lần.',.25],['Trồng và chăm sóc cây xanh; không mua bán, sử dụng động vật hoang dã.',.25]]]]]});
/* ---------------- Bài 2. Phương pháp nghiên cứu và học tập môn Sinh học ---------------- */
KP(2,'pp','NB','phương pháp nghiên cứu và học tập môn Sinh học',[
  ['Quan sát là bước khởi đầu của các nghiên cứu sinh học.','Rút ra kết luận là bước khởi đầu của các nghiên cứu sinh học.','Mọi nghiên cứu đều bắt đầu từ quan sát để thu thập dữ liệu.'],
  ['Giả thuyết khoa học phải kiểm chứng được bằng thực nghiệm.','Giả thuyết khoa học là điều đã được chứng minh là đúng, không cần kiểm chứng.','Kết quả thí nghiệm có thể ủng hộ hoặc bác bỏ giả thuyết.'],
  ['Lô đối chứng và lô thí nghiệm chỉ khác nhau ở yếu tố cần nghiên cứu.','Lô đối chứng và lô thí nghiệm phải khác nhau ở tất cả các yếu tố.','Chỉ khác một yếu tố mới kết luận được ảnh hưởng của yếu tố đó.'],
  ['Khi làm việc trong phòng thí nghiệm không được ăn uống, nếm hoặc ngửi hoá chất.','Khi làm việc trong phòng thí nghiệm có thể nếm hoá chất để nhận biết.','Đây là quy định an toàn phòng thí nghiệm.'],
  ['Tin sinh học dùng phần mềm, thuật toán để lưu trữ, phân tích dữ liệu sinh học ở quy mô lớn.','Tin sinh học là phương pháp quan sát tế bào bằng kính lúp.','Ví dụ: so sánh trình tự DNA của các loài.'],
  ['Số liệu quan sát phải khách quan và được lặp lại nhiều lần.','Số liệu quan sát chỉ cần lấy một lần duy nhất.','Số liệu đủ lớn mới xử lí được bằng thống kê.'],
  ['Giả thuyết bị bác bỏ khi kết quả thí nghiệm không phù hợp với dự đoán.','Giả thuyết luôn được chấp nhận dù kết quả thí nghiệm thế nào.','Khi đó cần đặt giả thuyết mới và kiểm chứng lại.']]);
BG(2,'tb',['NB','TH'],{a:'Trong nghiên cứu sinh học, # được dùng để',b:'Thiết bị nào sau đây được dùng để #?',c:'các thiết bị nghiên cứu sinh học',p:'# được dùng để @'},[
  ['kính hiển vi quang học','quan sát hình dạng tế bào nhờ ánh sáng'],['kính hiển vi điện tử','quan sát cấu trúc siêu hiển vi nhờ chùm electron'],['máy li tâm','tách các bào quan có khối lượng khác nhau'],['kính lúp','quan sát các vật nhỏ với độ phóng đại vài lần đến vài chục lần'],['tủ cấy vô trùng','thao tác nuôi cấy vi sinh vật tránh bị nhiễm khuẩn']]);
CH(2,{
  tt:['NB',[
    ['Trong tiến trình nghiên cứu khoa học, bước ngay sau khi quan sát là','đặt câu hỏi',['rút ra kết luận','tiến hành thí nghiệm','phân tích kết quả'],'Trình tự: quan sát → đặt câu hỏi → hình thành giả thuyết → thí nghiệm kiểm chứng → phân tích kết quả → kết luận.'],
    ['Trong tiến trình nghiên cứu khoa học, bước ngay sau khi hình thành giả thuyết là','thiết kế và tiến hành thí nghiệm kiểm chứng',['đặt câu hỏi','quan sát','rút ra kết luận'],'Giả thuyết phải được kiểm chứng bằng thực nghiệm.'],
    ['Bước cuối cùng trong tiến trình nghiên cứu khoa học là','rút ra kết luận chấp nhận hoặc bác bỏ giả thuyết',['đặt câu hỏi','hình thành giả thuyết','thiết kế thí nghiệm'],'Kết luận dựa trên phân tích kết quả thí nghiệm.']]],
  bc:['TH',[
    ['Bạn Lan cho rằng “Nếu cây đậu thiếu ánh sáng thì lá sẽ bị vàng”. Đây là bước nào của tiến trình nghiên cứu?','hình thành giả thuyết',['quan sát','phân tích kết quả','rút ra kết luận'],'Giả thuyết, dự đoán thường có dạng “nếu … thì …”.'],
    ['Bạn Nam nhìn thấy các cây trồng gần cửa sổ đều cong về phía ánh sáng. Đây là bước nào của tiến trình nghiên cứu?','quan sát',['hình thành giả thuyết','thí nghiệm kiểm chứng','rút ra kết luận'],'Nam mới thu thập dữ liệu ban đầu.'],
    ['Bạn Hoa trồng 20 cây đậu ngoài sáng và 20 cây đậu trong tối rồi ghi lại màu lá mỗi ngày. Đây là bước nào của tiến trình nghiên cứu?','tiến hành thí nghiệm kiểm chứng',['đặt câu hỏi','hình thành giả thuyết','rút ra kết luận'],'Hoa đang bố trí lô thí nghiệm, lô đối chứng và thu số liệu.'],
    ['Câu nào sau đây là một câu hỏi nghiên cứu?','nhiệt độ ảnh hưởng thế nào đến sự nảy mầm của hạt lúa?',['hạt lúa nảy mầm tốt nhất ở 30 °C.','nếu tăng nhiệt độ thì hạt nảy mầm nhanh hơn.','đếm số hạt lúa nảy mầm mỗi ngày.'],'Hai câu còn lại là giả thuyết, kết luận; câu cuối là thao tác thu số liệu.']]],
  dc:['VD',[
    ['Để kiểm tra ảnh hưởng của phân đạm đến chiều cao cây ngô, lô đối chứng cần','không bón đạm, các điều kiện khác giống lô thí nghiệm',['không bón đạm và không tưới nước','bón gấp đôi lượng đạm và để trong tối','trồng loại cây khác, không bón đạm'],'Chỉ được thay đổi một yếu tố là lượng đạm.'],
    ['Để kiểm tra ảnh hưởng của ánh sáng đến sự nảy mầm, cần giữ giống nhau giữa hai lô các yếu tố, <b>trừ</b>','ánh sáng',['nhiệt độ','độ ẩm','loại hạt và số hạt'],'Yếu tố nghiên cứu phải khác nhau, các yếu tố còn lại giống nhau.'],
    ['Một nhóm chỉ trồng 1 cây ở lô thí nghiệm và 1 cây ở lô đối chứng. Hạn chế lớn nhất của thí nghiệm là','số lượng mẫu quá ít nên kết quả thiếu tin cậy',['tốn quá nhiều đất','không có lô đối chứng','thay đổi nhiều yếu tố cùng lúc'],'Cần nhiều cây ở mỗi lô và lặp lại thí nghiệm.']]]});
BT(2,{
  pd:[['TH','TH'],r=>{const v=r.pick([4,10,40,100]),t=r.pick([5,10,15]);return{d:`Một kính hiển vi quang học có thị kính ${t}× đang dùng với vật kính ${v}×.`,h:'độ phóng đại của kính',a:v*t,u:'lần',w:[v+t,v*t*10,v*t/2],s:`Độ phóng đại bằng độ phóng đại của thị kính nhân với độ phóng đại của vật kính: ${t} · ${v} = ${so(v*t)} lần.`}}],
  kt:[['VD','VD'],r=>{const a=r.pick([20,25,40,50,80]),M=r.pick([100,200,400]),L=a*M/1000;return{d:`Dưới kính hiển vi có độ phóng đại ${M} lần, ảnh của một tế bào dài ${so(L)} mm. Biết 1 mm = 1&nbsp;000 μm.`,h:'chiều dài thật của tế bào',a,u:'μm',w:[a/10,a*10,L],s:`Chiều dài thật: ${so(L)} : ${M} = ${so(a/1000)} mm = ${a} μm.`}}]});
DT(2,{tn:['VD','Để tìm hiểu ảnh hưởng của nước đến sự nảy mầm, một nhóm đặt 50 hạt đậu trên bông ẩm (đĩa 1) và 50 hạt đậu trên bông khô (đĩa 2), cả hai đĩa để cùng nơi, cùng nhiệt độ. Sau 3 ngày, đĩa 1 có 46 hạt nảy mầm, đĩa 2 không có hạt nào nảy mầm.',[
  ['Yếu tố được nghiên cứu trong thí nghiệm là nước.','Yếu tố được nghiên cứu trong thí nghiệm là nhiệt độ.','Hai đĩa chỉ khác nhau về nước.'],
  ['Tỉ lệ nảy mầm của đĩa 1 là 92%.','Tỉ lệ nảy mầm của đĩa 1 là 46%.','46 : 50 · 100% = 92%.'],
  ['Có thể kết luận nước cần cho sự nảy mầm của hạt đậu.','Có thể kết luận ánh sáng cần cho sự nảy mầm của hạt đậu.','Thí nghiệm không thay đổi ánh sáng nên không kết luận được về ánh sáng.'],
  ['Hai đĩa để cùng nhiệt độ nhằm loại trừ ảnh hưởng của nhiệt độ đến kết quả.','Hai đĩa để cùng nhiệt độ là sai sót khi bố trí thí nghiệm.','Các yếu tố không nghiên cứu phải giữ như nhau.']]]});
CTL(2,{tk:['VD','Bạn An cho rằng “Nước vo gạo giúp cây rau cải lớn nhanh hơn nước máy”.',[
  ['Nêu cách bố trí thí nghiệm để kiểm tra ý kiến trên.',[['Chia các cây cải cùng giống, cùng tuổi, cùng kích thước thành hai lô: lô đối chứng tưới nước máy, lô thí nghiệm tưới nước vo gạo với lượng bằng nhau.',.25],['Các điều kiện khác (đất, ánh sáng, nhiệt độ) giống nhau; mỗi lô nhiều cây.',.25],['Đo chiều cao, số lá sau những khoảng thời gian bằng nhau và ghi lại.',.25]]],
  ['Khi nào thì bác bỏ ý kiến của An?',[['Khi cây ở lô tưới nước vo gạo không lớn nhanh hơn cây ở lô đối chứng.',.25]]]]]});
/* ---------------- Bài 3. Các cấp độ tổ chức của thế giới sống ---------------- */
KP(3,'cd','NB','các cấp độ tổ chức của thế giới sống',[
  ['Tế bào là cấp độ tổ chức sống cơ bản nhỏ nhất, là đơn vị cấu tạo nên mọi sinh vật.','Phân tử là cấp độ tổ chức nhỏ nhất có đầy đủ đặc điểm của sự sống.','Phân tử, bào quan chưa thể sống độc lập.'],
  ['Các cấp độ tổ chức sống cơ bản gồm tế bào, cơ thể, quần thể, quần xã, hệ sinh thái.','Các cấp độ tổ chức sống cơ bản gồm nguyên tử, phân tử, bào quan, mô, cơ quan.','Nguyên tử, phân tử, bào quan, mô, cơ quan là các cấp tổ chức trung gian.'],
  ['Thế giới sống được tổ chức theo nguyên tắc thứ bậc, cấp dưới làm nền tảng cấu thành cấp trên.','Các cấp độ tổ chức sống tồn tại riêng rẽ, không liên quan với nhau.','Ví dụ: nhiều cá thể cùng loài tạo nên quần thể.'],
  ['Mỗi cấp độ tổ chức sống có những đặc tính nổi trội mà cấp dưới không có.','Đặc tính của cấp trên chỉ là tổng đặc tính của các cấp dưới.','Đặc tính nổi trội có được do sự tương tác giữa các bộ phận cấu thành.'],
  ['Các cấp độ tổ chức sống là những hệ mở, luôn trao đổi vật chất và năng lượng với môi trường.','Các cấp độ tổ chức sống là những hệ kín, không trao đổi chất với môi trường.','Nếu không trao đổi chất thì cấp độ tổ chức sống không tồn tại được.'],
  ['Các cấp độ tổ chức sống có khả năng tự điều chỉnh để duy trì trạng thái cân bằng.','Các cấp độ tổ chức sống không thể tự điều chỉnh khi môi trường thay đổi.','Ví dụ: cơ thể người điều chỉnh để giữ ổn định thân nhiệt.'],
  ['Thế giới sống liên tục tiến hoá, vừa thống nhất vừa đa dạng.','Các loài sinh vật xuất hiện cùng một lúc và không thay đổi.','Sự sống tiếp diễn nhờ truyền thông tin di truyền và luôn phát sinh biến dị.']]);
BG(3,'kn',['NB','TH'],{a:'Trong các cấp độ tổ chức sống, # là',b:'Cấp độ tổ chức sống nào sau đây là #?',c:'các cấp độ tổ chức sống',p:'# là @'},[
  ['quần thể','tập hợp các cá thể cùng loài sống trong một khu vực, cùng một thời gian'],['quần xã','tập hợp các quần thể khác loài cùng sống trong một khu vực'],['hệ sinh thái','quần xã sinh vật cùng với môi trường sống của nó'],['cơ thể','một cá thể sinh vật cấu tạo từ một hoặc nhiều tế bào'],['tế bào','đơn vị cấu trúc và chức năng của mọi sinh vật']]);
PL(3,'vd',['TH','VD'],{n:'Tập hợp',p:'là quần thể sinh vật',g:'Quần thể gồm các cá thể cùng loài, cùng sống trong một khu vực, cùng một thời gian'},['đàn voi châu Phi trong một khu bảo tồn','các cây thông nhựa trên một quả đồi','các con cá chép cùng sống trong một cái hồ','đàn chim cánh cụt hoàng đế trên một hòn đảo'],['các con cá trong một cái ao','các cây trong một khu rừng','các loài chim trong một công viên','các con côn trùng trong một ruộng lúa','các cây cỏ ven đường']);
PL(3,'cb',['NB','TH'],{n:'Cấp độ tổ chức',p:'là cấp độ tổ chức sống cơ bản',g:'Các cấp độ tổ chức sống cơ bản: tế bào, cơ thể, quần thể, quần xã, hệ sinh thái'},['tế bào','cơ thể','quần thể','quần xã','hệ sinh thái'],['phân tử','bào quan','mô','cơ quan','hệ cơ quan']);
CH(3,{
  tt:['TH',[
    ['Trình tự nào sau đây sắp xếp đúng các cấp độ tổ chức sống từ thấp đến cao?','tế bào → cơ thể → quần thể → quần xã → hệ sinh thái',['cơ thể → tế bào → quần thể → hệ sinh thái → quần xã','tế bào → quần thể → cơ thể → quần xã → hệ sinh thái','quần xã → quần thể → hệ sinh thái → cơ thể → tế bào'],'Cấp dưới làm đơn vị cấu tạo nên cấp trên.'],
    ['Ở cơ thể đa bào, trình tự nào sau đây sắp xếp đúng từ thấp đến cao?','tế bào → mô → cơ quan → hệ cơ quan → cơ thể',['mô → tế bào → cơ quan → hệ cơ quan → cơ thể','tế bào → cơ quan → mô → hệ cơ quan → cơ thể','cơ quan → tế bào → mô → cơ thể → hệ cơ quan'],'Nhiều tế bào giống nhau tạo thành mô, nhiều mô tạo thành cơ quan.']]],
  gt:['VD',[
    ['Khi trời nóng, cơ thể người toát mồ hôi để giữ thân nhiệt ổn định. Ví dụ này thể hiện đặc điểm nào của các cấp độ tổ chức sống?','khả năng tự điều chỉnh',['nguyên tắc thứ bậc','sự tiến hoá liên tục','đặc tính nổi trội'],'Cơ thể điều chỉnh để duy trì cân bằng.'],
    ['Từng tế bào thần kinh riêng lẻ không có khả năng tư duy nhưng bộ não người thì có. Ví dụ này thể hiện','đặc tính nổi trội',['hệ mở','sự trao đổi chất','sự tiến hoá liên tục'],'Đặc tính nổi trội có được nhờ sự tương tác giữa các bộ phận.'],
    ['Cây xanh lấy nước, CO2 và thải O2 ra môi trường. Ví dụ này thể hiện đặc điểm nào của các cấp độ tổ chức sống?','hệ thống mở',['nguyên tắc thứ bậc','đặc tính nổi trội','sự tiến hoá liên tục'],'Hệ mở luôn trao đổi vật chất, năng lượng với môi trường.'],
    ['Dùng một loại thuốc trừ sâu liên tục nhiều năm thì tỉ lệ sâu kháng thuốc tăng lên. Ví dụ này thể hiện','thế giới sống liên tục tiến hoá',['các cấp độ tổ chức sống là hệ kín','nguyên tắc thứ bậc','sâu hại không có biến dị'],'Chọn lọc giữ lại những cá thể có biến dị kháng thuốc.']]]});
DT(3,{ho:['VD','Trong một hồ nước tự nhiên có cá trắm cỏ, cá mè, cá chép, ốc, rong, tảo và nhiều loài vi sinh vật.',[
  ['Tập hợp các con cá chép trong hồ là một quần thể.','Tập hợp tất cả các con cá trong hồ là một quần thể.','Các con cá trong hồ thuộc nhiều loài khác nhau.'],
  ['Toàn bộ sinh vật trong hồ tạo thành một quần xã.','Toàn bộ sinh vật trong hồ tạo thành một quần thể.','Quần xã gồm nhiều quần thể khác loài.'],
  ['Toàn bộ sinh vật và môi trường nước, đáy hồ tạo thành một hệ sinh thái.','Chỉ riêng nước và đáy hồ đã tạo thành một hệ sinh thái.','Hệ sinh thái gồm quần xã và môi trường sống của nó.'],
  ['Nguồn năng lượng cung cấp cho các sinh vật trong hồ chủ yếu bắt nguồn từ ánh sáng mặt trời.','Nguồn năng lượng cung cấp cho các sinh vật trong hồ chủ yếu do vi sinh vật tự tạo ra.','Rong, tảo quang hợp rồi năng lượng truyền qua các loài khác.']]]});
CTL(3,{gt:['TH','Tế bào được coi là đơn vị cơ bản của sự sống.',[
  ['Giải thích nhận định trên.',[['Mọi sinh vật đều được cấu tạo từ một hoặc nhiều tế bào.',.25],['Tế bào có đầy đủ các đặc điểm của sự sống: chuyển hoá vật chất và năng lượng, sinh trưởng, sinh sản, cảm ứng.',.25],['Các cấp thấp hơn tế bào (phân tử, bào quan) không thể tồn tại độc lập như một sinh vật.',.25]]],
  ['Virus có phải là một cấp độ tổ chức sống cơ bản không? Vì sao?',[['Không, vì virus chưa có cấu tạo tế bào, chỉ nhân lên được khi ở trong tế bào chủ.',.25]]]]]});
/* ---------------- Bài 4. Các nguyên tố hoá học và nước ---------------- */
KP(4,'nt','NB','các nguyên tố hoá học và nước trong tế bào',[
  ['Bốn nguyên tố C, H, O, N chiếm khoảng 96% khối lượng cơ thể người.','Bốn nguyên tố Fe, Zn, Cu, I chiếm khoảng 96% khối lượng cơ thể người.','Fe, Zn, Cu, I là các nguyên tố vi lượng.'],
  ['Carbon có thể tạo tối đa bốn liên kết cộng hoá trị nên tạo được nhiều loại hợp chất hữu cơ.','Carbon chỉ tạo được một liên kết cộng hoá trị với nguyên tử khác.','Nhờ vậy carbon tạo nên bộ khung đa dạng của các phân tử sinh học.'],
  ['Nguyên tố vi lượng chiếm tỉ lệ rất nhỏ nhưng không thể thiếu đối với tế bào.','Nguyên tố vi lượng chiếm tỉ lệ rất nhỏ nên tế bào không cần đến.','Nhiều nguyên tố vi lượng là thành phần hoạt hoá enzyme.'],
  ['Phân tử nước có tính phân cực do các đôi electron dùng chung lệch về phía oxygen.','Phân tử nước không phân cực do hydrogen và oxygen hút electron như nhau.','Đầu oxygen mang điện tích âm, đầu hydrogen mang điện tích dương.'],
  ['Các phân tử nước liên kết với nhau bằng liên kết hydrogen.','Các phân tử nước liên kết với nhau bằng liên kết peptide.','Liên kết peptide nối các amino acid trong protein.'],
  ['Nước là dung môi hoà tan nhiều chất và là môi trường cho các phản ứng trong tế bào.','Nước chỉ hoà tan được các chất không phân cực như dầu, mỡ.','Nước phân cực nên hoà tan tốt các chất phân cực, chất mang điện.'],
  ['Theo học thuyết tế bào, tế bào chỉ được sinh ra từ sự phân chia của tế bào có trước.','Theo học thuyết tế bào, tế bào được hình thành ngẫu nhiên từ chất vô cơ trong cơ thể.','Đây là một trong các nội dung chính của học thuyết tế bào hiện đại.']]);
PL(4,'dl',['NB','TH'],{n:'Nguyên tố',p:'là nguyên tố đa lượng đối với cơ thể sinh vật',g:'Nguyên tố đa lượng chiếm tỉ lệ lớn: C, H, O, N, P, K, S, Ca, Na, Mg…'},['carbon','nitrogen','oxygen','calcium','phosphorus','hydrogen'],['iron (sắt)','zinc (kẽm)','iodine','copper (đồng)','manganese']);
BG(4,'tn',['TH','VD'],{a:'Tính chất, hiện tượng “#” của nước giúp',b:'Hiện tượng, tính chất nào của nước giúp #?',c:'vai trò của nước đối với sự sống',p:'Đặc điểm “#” giúp @'},[
  ['nhiệt dung riêng cao','sinh vật và môi trường nước ổn định nhiệt độ'],['nhiệt bay hơi cao','cơ thể hạ nhiệt khi toát mồ hôi'],['sức căng bề mặt lớn','con nhện nước đi được trên mặt nước'],['tính phân cực, hoà tan nhiều chất','vận chuyển các chất dinh dưỡng trong cơ thể'],['nước đá nhẹ hơn nước lỏng','sinh vật dưới lớp băng vẫn sống được qua mùa đông']]);
CH(4,{
  bn:['VD',[
    ['Người thiếu iodine lâu ngày dễ mắc bệnh nào sau đây?','bướu cổ',['còi xương','quáng gà','thiếu máu hồng cầu hình liềm'],'Iodine là thành phần của hormone tuyến giáp.'],
    ['Chế độ ăn thiếu sắt (Fe) kéo dài dễ gây bệnh','thiếu máu',['bướu cổ','loãng xương','béo phì'],'Sắt là thành phần của hemoglobin trong hồng cầu.'],
    ['Trẻ em thiếu calcium kéo dài dễ mắc bệnh','còi xương',['bướu cổ','thiếu máu','cận thị'],'Calcium là thành phần cấu tạo xương, răng.'],
    ['Khi bón phân cho cây cần bổ sung magnesium vì magnesium là thành phần của','chlorophyll (diệp lục)',['cellulose','tinh bột','lipid dự trữ'],'Thiếu magnesium lá bị vàng, quang hợp giảm.']]],
  nc:['TH',[
    ['Vì sao rau, củ để trong ngăn đá rồi rã đông thường bị mềm, nhũn?','nước trong tế bào đóng băng, tăng thể tích làm vỡ tế bào',['nước trong tế bào bay hơi hết','protein trong rau chuyển thành lipid','rau tiếp tục quang hợp trong ngăn đá'],'Nước đá có thể tích lớn hơn nước lỏng cùng khối lượng.'],
    ['Khi tìm kiếm sự sống trên các hành tinh khác, các nhà khoa học trước hết tìm xem ở đó có','nước hay không',['vàng hay không','núi lửa hay không','khí hiếm hay không'],'Không có nước sẽ không có sự sống.'],
    ['Người bị sốt cao, tiêu chảy cần được bù nước và chất điện giải vì cơ thể','mất nhiều nước và ion khoáng',['thừa nước','thiếu tinh bột','thừa ion khoáng'],'Uống dung dịch oresol giúp bù nước và ion.']]],
  d4:['NB',[
    ['Nguyên tố nào sau đây tạo nên bộ khung của các phân tử sinh học?','carbon',['calcium','iron (sắt)','sodium'],'Các nguyên tử carbon liên kết với nhau tạo thành mạch thẳng, mạch nhánh, mạch vòng.'],
    ['Một phân tử nước được cấu tạo từ','hai nguyên tử hydrogen và một nguyên tử oxygen',['một nguyên tử hydrogen và hai nguyên tử oxygen','hai nguyên tử hydrogen và hai nguyên tử oxygen','một nguyên tử carbon và hai nguyên tử oxygen'],'Công thức của nước là H2O.'],
    ['Liên kết giữa nguyên tử O và nguyên tử H trong một phân tử nước là','liên kết cộng hoá trị',['liên kết hydrogen','liên kết ion','tương tác kị nước'],'Liên kết hydrogen là liên kết giữa các phân tử nước với nhau.']]]});
BT(4,{n1:[['TH','TH'],r=>{const m=r.int(8,16)*5,p=r.pick([60,65,70]);return{d:`Một người nặng ${m} kg, nước chiếm ${p}% khối lượng cơ thể.`,h:'khối lượng nước trong cơ thể người đó',a:m*p/100,u:'kg',tr:1,w:[m*(100-p)/100,m*p/1000,m-10],s:`${m} · ${p}% = ${so(m*p/100)} kg.`}}]});
DT(4,{np:['VD','Hình ảnh chụp cho thấy con nhện nước di chuyển nhẹ nhàng trên mặt hồ mà không bị chìm, đồng thời cốc nước đầy vẫn giữ được mặt nước hơi cong mà chưa tràn.',[
  ['Các phân tử nước ở bề mặt liên kết với nhau tạo nên sức căng bề mặt.','Các phân tử nước ở bề mặt đẩy nhau tạo nên sức căng bề mặt.','Nhờ liên kết hydrogen giữa các phân tử nước.'],
  ['Hiện tượng này có được do phân tử nước phân cực.','Hiện tượng này có được do phân tử nước không phân cực.','Tính phân cực giúp các phân tử nước hút nhau.'],
  ['Mỗi phân tử nước có đầu oxygen mang điện tích âm.','Mỗi phân tử nước có đầu oxygen mang điện tích dương.','Oxygen hút electron mạnh hơn hydrogen.'],
  ['Tính phân cực cũng giúp nước hoà tan được muối ăn.','Tính phân cực làm nước hoà tan được dầu ăn.','Chất phân cực, chất mang điện tan tốt trong nước; dầu ăn thì không.']]]});
CTL(4,{vc:['VD','Trong khẩu phần ăn, nhiều bạn chỉ thích ăn thịt và cơm, không ăn rau, củ, quả, hải sản.',[
  ['Nêu nguy cơ đối với sức khoẻ khi ăn như vậy lâu ngày.',[['Cơ thể thiếu các nguyên tố vi lượng và vitamin.',.25],['Dễ mắc bệnh như bướu cổ (thiếu iodine), sức đề kháng giảm, táo bón.',.25]]],
  ['Vì sao nguyên tố vi lượng chỉ cần lượng rất nhỏ nhưng không thể thiếu?',[['Nguyên tố vi lượng tham gia cấu tạo hoặc hoạt hoá enzyme, hormone, vitamin.',.25],['Enzyme, hormone chỉ cần lượng nhỏ nhưng điều hoà nhiều hoạt động sống của tế bào.',.25]]]]]});
/* ---------------- Bài 5. Các phân tử sinh học ---------------- */
KP(5,'ps','NB','các phân tử sinh học',[
  ['Carbohydrate, protein và nucleic acid có thể được cấu tạo theo nguyên tắc đa phân, lipid thì không.','Lipid được cấu tạo theo nguyên tắc đa phân từ các đơn phân là amino acid.','Lipid không có cấu trúc đa phân.'],
  ['Carbohydrate có chức năng chính là dự trữ, cung cấp năng lượng và tham gia cấu trúc tế bào.','Carbohydrate có chức năng chính là mang thông tin di truyền.','Mang thông tin di truyền là chức năng của nucleic acid.'],
  ['Lipid kị nước, tan trong dung môi hữu cơ.','Lipid tan tốt trong nước, không tan trong dung môi hữu cơ.','Lipid chứa nhiều liên kết C – H không phân cực.'],
  ['Trình tự amino acid trong chuỗi polypeptide là cấu trúc bậc một của protein.','Trình tự amino acid trong chuỗi polypeptide là cấu trúc bậc bốn của protein.','Cấu trúc bậc bốn gồm hai hay nhiều chuỗi polypeptide.'],
  ['Protein bị biến tính khi cấu trúc không gian bị phá vỡ do nhiệt độ cao, pH không phù hợp.','Protein không bị ảnh hưởng bởi nhiệt độ và độ pH.','Protein biến tính sẽ mất chức năng sinh học.'],
  ['DNA cấu tạo từ bốn loại nucleotide A, T, G, C; RNA có U thay cho T.','DNA và RNA đều có bốn loại nucleotide A, T, G, C.','U chỉ có ở RNA.'],
  ['Phospholipid có đầu ưa nước và đuôi kị nước nên tạo được lớp kép của màng tế bào.','Phospholipid hoàn toàn ưa nước nên không tham gia cấu tạo màng tế bào.','Tính lưỡng cực của phospholipid phù hợp với chức năng cấu tạo màng.']]);
BG(5,'dp',['NB','TH'],{a:'Đơn phân (thành phần cấu tạo) của # là',b:'Phân tử nào sau đây được cấu tạo từ #?',c:'thành phần cấu tạo của các phân tử sinh học',p:'# được cấu tạo từ @'},[
  ['protein','các amino acid'],['tinh bột','các phân tử glucose'],['nucleic acid','các nucleotide'],['triglyceride','glycerol và ba acid béo'],['phospholipid','glycerol, hai acid béo và một nhóm phosphate']]);
BG(5,'cn',['NB','TH'],{a:'Trong cơ thể sinh vật, # có vai trò chủ yếu là',b:'Chất nào sau đây có vai trò chủ yếu là #?',c:'vai trò của các phân tử sinh học',p:'# có vai trò @'},[
  ['cellulose','cấu tạo thành tế bào thực vật'],['glycogen','dự trữ năng lượng ở động vật và nấm'],['tinh bột','dự trữ năng lượng ở thực vật'],['chitin','cấu tạo bộ xương ngoài của côn trùng'],['hemoglobin','vận chuyển oxygen trong máu'],['enzyme','xúc tác cho các phản ứng hoá học trong tế bào']]);
PL(5,'dd',['NB','TH'],{n:'Loại đường',p:'là đường đa',g:'Đường đa gồm nhiều đường đơn liên kết với nhau; glucose, fructose, galactose là đường đơn; sucrose, lactose, maltose là đường đôi'},['tinh bột','cellulose','glycogen','chitin'],['glucose','fructose','sucrose','lactose','maltose','galactose']);
CH(5,{
  tt:['VD',[
    ['Vì sao luộc trứng thì lòng trắng trứng đông lại?','nhiệt độ cao làm protein bị biến tính',['nhiệt độ cao làm tinh bột bị thuỷ phân','lipid trong lòng trắng trứng bị đông đặc','nước trong trứng bay hơi hết'],'Protein mất cấu trúc không gian, các phân tử vón lại với nhau.'],
    ['Vì sao người không tiêu hoá được cellulose trong rau?','không có enzyme phân giải cellulose',['cellulose là chất độc với người','cellulose tan hoàn toàn trong nước bọt','cellulose được hấp thụ thẳng vào máu'],'Tuy vậy chất xơ giúp nhu động ruột tốt, tránh táo bón.'],
    ['Vì sao động vật dự trữ năng lượng dài hạn dưới dạng mỡ mà không phải dạng glycogen?','cùng khối lượng, mỡ dự trữ nhiều năng lượng hơn và gọn nhẹ hơn',['mỡ tan tốt trong nước','mỡ được phân giải nhanh hơn glucose','cơ thể không tổng hợp được glycogen'],'1 g lipid cho khoảng 9 kcal, 1 g carbohydrate cho khoảng 4 kcal.'],
    ['Cần ăn protein từ nhiều nguồn thức ăn khác nhau để','cung cấp đủ các amino acid không thay thế',['cung cấp đủ các loại đường đơn','tránh protein bị biến tính','giảm lượng nước trong cơ thể'],'Người không tự tổng hợp được 9 loại amino acid, phải lấy từ thức ăn.']]],
  lk:['TH',[
    ['Các amino acid trong chuỗi polypeptide nối với nhau bằng','liên kết peptide',['liên kết glycoside','liên kết phosphodiester','liên kết hydrogen'],'Liên kết glycoside nối các đường đơn; liên kết phosphodiester nối các nucleotide.'],
    ['Các nucleotide trên một mạch của DNA nối với nhau bằng','liên kết phosphodiester',['liên kết peptide','liên kết glycoside','liên kết hydrogen'],'Liên kết hydrogen nối hai mạch của DNA với nhau.'],
    ['Các phân tử glucose trong tinh bột nối với nhau bằng','liên kết glycoside',['liên kết peptide','liên kết phosphodiester','liên kết ion'],'Hai đường đơn nối với nhau và loại đi một phân tử nước.']]]});
BT(5,{
  hd:[['VD','VD'],r=>{const A=r.int(2,9)*100,G=r.int(2,9)*100;return{d:`Một đoạn phân tử DNA có ${A} nucleotide loại A và ${G} nucleotide loại G.`,h:'số liên kết hydrogen của đoạn DNA này',a:2*A+3*G,u:'',w:[3*A+2*G,2*(A+G),A+G],s:`A liên kết với T bằng 2 liên kết hydrogen, G liên kết với C bằng 3 liên kết hydrogen: 2 · ${A} + 3 · ${G} = ${so(2*A+3*G)}.`}}],
  nl:[['VD','VD'],r=>{const c=r.int(4,12)*5,p=r.int(2,6)*5,l=r.int(1,5)*5;return{d:`Một suất ăn có ${c} g carbohydrate, ${p} g protein và ${l} g lipid. Biết 1 g carbohydrate hoặc 1 g protein cung cấp khoảng 4 kcal, 1 g lipid cung cấp khoảng 9 kcal.`,h:'năng lượng của suất ăn',a:4*c+4*p+9*l,u:'kcal',w:[4*(c+p+l),9*(c+p)+4*l,4*c+9*l],s:`4 · ${c} + 4 · ${p} + 9 · ${l} = ${so(4*c+4*p+9*l)} kcal.`}}],
  gc:['TH',r=>{const a=r.pick([15,18,20,22,28,30,32,35]);return{d:`Một phân tử DNA mạch kép có nucleotide loại A chiếm ${a}% tổng số nucleotide.`,h:'tỉ lệ phần trăm nucleotide loại G',a:50-a,u:'%',w:[a,100-a,100-2*a].filter(x=>x!==50-a),s:`A = T, G = C nên %A + %G = 50%; %G = 50% − ${a}% = ${50-a}%.`}}]});
DT(5,{pr:['VD','Hemoglobin trong hồng cầu người gồm bốn chuỗi polypeptide liên kết với nhau. Ở người bệnh hồng cầu hình liềm, một amino acid ở mỗi chuỗi β bị thay bằng amino acid khác.',[
  ['Hemoglobin hoàn chỉnh có cấu trúc bậc bốn.','Hemoglobin hoàn chỉnh có cấu trúc bậc hai.','Cấu trúc bậc bốn gồm từ hai chuỗi polypeptide trở lên.'],
  ['Thay đổi ở người bệnh làm biến đổi cấu trúc bậc một của protein.','Thay đổi ở người bệnh không ảnh hưởng đến cấu trúc bậc một của protein.','Cấu trúc bậc một là trình tự các amino acid.'],
  ['Trình tự amino acid thay đổi có thể làm protein thay đổi chức năng.','Chức năng của protein không phụ thuộc vào trình tự amino acid.','Bậc một quy định cấu trúc không gian, từ đó quy định chức năng.'],
  ['Hemoglobin có chức năng vận chuyển oxygen.','Hemoglobin có chức năng xúc tác tiêu hoá tinh bột.','Enzyme tiêu hoá tinh bột là amylase.']]]});
CTL(5,{ss:['TH','DNA và protein đều là những phân tử được cấu tạo theo nguyên tắc đa phân.',[
  ['So sánh đơn phân của DNA và protein.',[['Đơn phân của DNA là nucleotide, có 4 loại: A, T, G, C.',.25],['Đơn phân của protein là amino acid, có 20 loại.',.25]]],
  ['Vì sao chỉ có 20 loại amino acid mà tạo ra được vô số loại protein?',[['Các protein khác nhau về số lượng, thành phần, trình tự sắp xếp các amino acid.',.25],['Các protein còn khác nhau về các bậc cấu trúc không gian.',.25]]]]]});
/* ---------------- Bài 6. Thực hành: Nhận biết một số phân tử sinh học ---------------- */
KP(6,'th','NB','các phép thử nhận biết phân tử sinh học',[
  ['Thuốc thử Benedict dùng để nhận biết đường khử như glucose.','Thuốc thử Benedict dùng để nhận biết protein.','Protein được nhận biết bằng phép thử Biuret.'],
  ['Trong phép thử Benedict, cần đun nóng ống nghiệm để xuất hiện kết tủa đỏ gạch.','Trong phép thử Benedict, cần làm lạnh ống nghiệm để xuất hiện màu xanh tím.','Đường khử phản ứng với Cu^2+ khi đun nóng tạo Cu<sub>2</sub>O màu đỏ gạch.'],
  ['Tinh bột chuyển màu xanh tím khi gặp dung dịch iodine.','Tinh bột chuyển màu đỏ gạch khi gặp dung dịch iodine.','Đỏ gạch là kết quả của phép thử Benedict.'],
  ['Phép thử Biuret cho màu tím khi có protein.','Phép thử Biuret cho màu tím khi có lipid.','Liên kết peptide tạo phức chất màu tím với Cu^2+ trong môi trường kiềm.'],
  ['Trong phép thử nhũ tương, lipid tạo huyền phù màu trắng sữa.','Trong phép thử nhũ tương, lipid tạo dung dịch trong suốt màu xanh.','Lipid hoà tan trong cồn, khi gặp nước tạo thành các giọt nhỏ.'],
  ['Khi đun ống nghiệm, phải hướng miệng ống nghiệm về phía không có người.','Khi đun ống nghiệm, phải hướng miệng ống nghiệm về phía mặt mình để dễ quan sát.','Tránh dung dịch sôi bắn vào người.']]);
BG(6,'mt',['NB','TH'],{a:'Dùng # để nhận biết chất nào sau đây?',b:'Phép thử nào sau đây dùng để nhận biết #?',c:'phép thử và chất cần nhận biết',p:'# dùng để nhận biết @'},[
  ['thuốc thử Benedict','glucose'],['dung dịch iodine','tinh bột'],['phép thử Biuret','protein'],['phép thử nhũ tương (cồn và nước)','lipid']]);
BG(6,'mau',['TH','VD'],{a:'Hiện tượng nào xảy ra khi cho #?',b:'Trường hợp nào sau đây cho kết quả “#”?',c:'kết quả các phép thử',p:'Khi cho # thì thấy @'},[
  ['dịch quả nho chín vào thuốc thử Benedict rồi đun nóng','kết tủa đỏ gạch'],['iodine lên lát khoai tây','màu xanh tím'],['lòng trắng trứng vào dung dịch NaOH và CuSO<sub>4</sub>','dung dịch màu tím đỏ'],['dầu ăn đã hoà tan trong cồn vào nước','huyền phù trắng sữa']]);
CH(6,{
  dd:['NB',[
    ['Trong phép thử nhũ tương, dầu ăn được hoà tan trong','cồn ethanol',['nước cất','dung dịch muối ăn','dung dịch đường'],'Lipid không tan trong nước nhưng tan trong cồn.'],
    ['Dung dịch nào sau đây thường dùng làm mẫu protein trong phép thử Biuret?','lòng trắng trứng (albumin)',['nước đường','hồ tinh bột','dầu ăn'],'Albumin là protein có nhiều trong lòng trắng trứng.'],
    ['Thuốc thử Benedict ban đầu có màu','xanh lam',['đỏ gạch','trắng sữa','không màu'],'Màu xanh do ion Cu^2+ trong dung dịch.']]],
  gt:['TH',[
    ['Ống nghiệm chứa nước cất và thuốc thử Benedict đun nóng cùng ống chứa glucose có vai trò','đối chứng',['làm mát ống thí nghiệm','cung cấp đường','làm tăng tốc độ phản ứng'],'So sánh với ống đối chứng để khẳng định màu đỏ gạch do glucose tạo ra.'],
    ['Nhỏ iodine vào nước cơm thấy màu xanh tím, chứng tỏ trong cơm có','tinh bột',['protein','lipid','DNA'],'Iodine tạo màu xanh tím với tinh bột.'],
    ['Phép thử Biuret phải thực hiện trong môi trường','kiềm',['acid mạnh','trung tính có cồn','dầu ăn'],'Vì vậy cần thêm dung dịch NaOH.']]],
  vd:['VD',[
    ['Một dung dịch không đổi màu với iodine, cho kết tủa đỏ gạch với Benedict khi đun nóng, không có màu tím với phép thử Biuret. Dung dịch đó chứa','glucose',['tinh bột','protein','tinh bột và protein'],'Chỉ phép thử Benedict cho kết quả dương tính.'],
    ['Một mẫu sữa đậu nành cho màu tím với phép thử Biuret và huyền phù trắng với phép thử nhũ tương. Mẫu này chắc chắn có','protein và lipid',['tinh bột và glucose','glucose và lipid','chỉ có protein'],'Biuret nhận biết protein, nhũ tương nhận biết lipid.'],
    ['Để kiểm tra một người có đường trong nước tiểu hay không, có thể dùng','thuốc thử Benedict',['dung dịch iodine','phép thử Biuret','phép thử nhũ tương'],'Glucose trong nước tiểu là đường khử.']]]});
DT(6,{bt:['VD','Ba ống nghiệm A, B, C chứa một trong ba dung dịch: hồ tinh bột, glucose, lòng trắng trứng. Kết quả: ống A chuyển xanh tím với iodine; ống B có màu tím với phép thử Biuret; ống C tạo kết tủa đỏ gạch khi đun nóng với thuốc thử Benedict.',[
  ['Ống A chứa hồ tinh bột.','Ống A chứa glucose.','Tinh bột cho màu xanh tím với iodine.'],
  ['Ống B chứa lòng trắng trứng.','Ống B chứa hồ tinh bột.','Protein cho màu tím với phép thử Biuret.'],
  ['Ống C chứa glucose.','Ống C chứa lòng trắng trứng.','Glucose là đường khử nên phản ứng với Benedict.'],
  ['Nếu thuỷ phân hoàn toàn chất trong ống A thì sản phẩm phản ứng được với Benedict.','Nếu thuỷ phân hoàn toàn chất trong ống A thì sản phẩm cho màu tím với phép thử Biuret.','Thuỷ phân tinh bột tạo thành glucose.']]]});
CTL(6,{nb:['VD','Có một cốc sữa tươi không đường và các hoá chất: thuốc thử Benedict, dung dịch NaOH, dung dịch CuSO<sub>4</sub>, cồn, nước cất.',[
  ['Trình bày cách chứng minh trong sữa có protein.',[['Lấy một ít sữa pha loãng vào ống nghiệm, thêm dung dịch NaOH rồi nhỏ vài giọt CuSO<sub>4</sub>, lắc đều.',.25],['Dung dịch chuyển màu tím chứng tỏ có protein.',.25]]],
  ['Trình bày cách chứng minh trong sữa có lipid.',[['Lắc mạnh sữa với cồn, để lắng rồi rót phần cồn sang ống nghiệm chứa nước.',.25],['Xuất hiện huyền phù trắng sữa chứng tỏ có lipid.',.25]]]]]});
/* ---------------- Bài 7. Tế bào nhân sơ ---------------- */
KP(7,'ns','NB','tế bào nhân sơ',[
  ['Tế bào nhân sơ có kích thước nhỏ, khoảng 1 – 5 μm.','Tế bào nhân sơ thường lớn hơn tế bào nhân thực khoảng 10 lần.','Tế bào nhân sơ chỉ bằng khoảng 1/10 tế bào nhân thực.'],
  ['Vùng nhân của tế bào nhân sơ chưa có màng bao bọc.','Nhân của tế bào nhân sơ có hai lớp màng bao bọc.','Vì vậy gọi là vùng nhân, chưa phải nhân hoàn chỉnh.'],
  ['Bào quan duy nhất trong tế bào chất của tế bào nhân sơ là ribosome.','Tế bào nhân sơ có ti thể, lục lạp và bộ máy Golgi.','Tế bào nhân sơ không có bào quan có màng bao bọc.'],
  ['Thành tế bào vi khuẩn được cấu tạo từ peptidoglycan.','Thành tế bào vi khuẩn được cấu tạo từ cellulose.','Cellulose cấu tạo thành tế bào thực vật.'],
  ['Hệ gene ở vùng nhân của vi khuẩn thường là một phân tử DNA mạch kép, dạng vòng.','Hệ gene ở vùng nhân của vi khuẩn gồm nhiều phân tử DNA dạng thẳng liên kết với histone.','DNA dạng thẳng liên kết với histone có ở tế bào nhân thực.'],
  ['Plasmid là phân tử DNA dạng vòng, nhỏ, nằm trong tế bào chất của nhiều vi khuẩn.','Plasmid là bào quan tổng hợp protein của vi khuẩn.','Tổng hợp protein là chức năng của ribosome.'],
  ['Vi khuẩn sinh sản nhanh một phần nhờ kích thước nhỏ, trao đổi chất với môi trường nhanh.','Vi khuẩn có kích thước nhỏ nên trao đổi chất chậm và sinh sản chậm.','Kích thước nhỏ thì tỉ lệ diện tích bề mặt trên thể tích lớn.']]);
BG(7,'cn',['NB','TH'],{a:'Ở tế bào vi khuẩn, # có chức năng',b:'Thành phần nào của tế bào vi khuẩn có chức năng #?',c:'chức năng các thành phần của tế bào vi khuẩn',p:'# có chức năng @'},[
  ['roi','giúp tế bào di chuyển'],['lông','giúp tế bào bám dính vào bề mặt'],['thành tế bào','giữ hình dạng và bảo vệ tế bào'],['màng tế bào','kiểm soát các chất ra vào tế bào'],['ribosome','tổng hợp protein'],['vùng nhân','mang thông tin di truyền điều khiển hoạt động của tế bào']]);
PL(7,'tp',['NB','TH'],{n:'Thành phần',p:'có ở tế bào vi khuẩn',g:'Tế bào vi khuẩn có thành tế bào, màng tế bào, tế bào chất với ribosome, vùng nhân, có thể có plasmid, lông, roi'},['ribosome','màng tế bào','thành peptidoglycan','vùng nhân','plasmid'],['ti thể','lục lạp','bộ máy Golgi','lưới nội chất','màng nhân']);
CH(7,{
  gr:['TH',[
    ['So với vi khuẩn Gram dương, vi khuẩn Gram âm có','thành peptidoglycan mỏng và có thêm màng ngoài',['thành peptidoglycan dày và không có màng ngoài','thành tế bào bằng cellulose','nhân có màng bao bọc'],'Dựa vào cấu tạo thành tế bào, nhuộm Gram phân biệt hai nhóm vi khuẩn.'],
    ['Khi nhuộm Gram, vi khuẩn Gram dương bắt màu','tím',['đỏ','xanh lá cây','không bắt màu'],'Vi khuẩn Gram âm bắt màu đỏ (hồng).'],
    ['Phân biệt vi khuẩn Gram dương và Gram âm có ý nghĩa gì?','chọn loại kháng sinh phù hợp để tiêu diệt vi khuẩn gây bệnh',['xác định tuổi của vi khuẩn','xác định số lượng ribosome','tạo ra vaccine cho mọi loại vi khuẩn'],'Nhiều loại kháng sinh chỉ tác dụng với một nhóm.']]],
  sv:['VD',[
    ['Tế bào A hình cầu đường kính 1 μm, tế bào B hình cầu đường kính 5 μm. Nhận định nào sau đây đúng?','tế bào A có tỉ lệ diện tích bề mặt trên thể tích lớn hơn nên trao đổi chất nhanh hơn',['tế bào B có tỉ lệ diện tích bề mặt trên thể tích lớn hơn nên trao đổi chất nhanh hơn','hai tế bào có tỉ lệ diện tích bề mặt trên thể tích bằng nhau','tế bào A sinh sản chậm hơn tế bào B'],'Tế bào càng nhỏ thì tỉ lệ S/V càng lớn.'],
    ['Một số vi khuẩn kháng thuốc kháng sinh vì mang gene kháng thuốc nằm trên','plasmid',['ti thể','màng nhân','roi'],'Plasmid có thể truyền từ tế bào này sang tế bào khác.'],
    ['Nếu loại bỏ thành tế bào của trực khuẩn rồi cho vào dung dịch có nồng độ chất tan bằng nồng độ trong tế bào thì tế bào có dạng','hình cầu',['hình que','hình xoắn','hình sao'],'Thành tế bào quy định hình dạng của tế bào vi khuẩn.']]]});
BT(7,{n1:[['TH','VD'],r=>{const d=r.pick([1,2,3,4,5,6]);return{d:`Một tế bào vi khuẩn coi là hình cầu có đường kính ${d} μm. Tỉ lệ diện tích bề mặt trên thể tích của hình cầu bán kính R là 3/R.`,h:'tỉ lệ diện tích bề mặt trên thể tích của tế bào này',a:6/d,u:'μm<sup>−1</sup>',tr:1,w:[3/d,12/d,d],s:`R = ${so(d/2)} μm nên S/V = 3 : ${so(d/2)} = ${/^\d+(\.\d)?$/.test(String(6/d))?'':'≈ '}${so(lam(6/d,2))} μm<sup>−1</sup>.`}}],
  np:[['VD','VD'],r=>{const g=r.pick([20,30]),n=r.int(3,7),a=r.pick([1,2,5,10]);return{d:`Trong điều kiện thuận lợi, một loài vi khuẩn cứ ${g} phút phân đôi một lần. Ban đầu có ${a} tế bào.`,h:`số tế bào sau ${n*g} phút`,a:a*2**n,u:'tế bào',w:[a*2*n,a*2**(n-1),a*2**(n+1)],s:`Số lần phân đôi: ${n*g} : ${g} = ${n}. Số tế bào: ${a} · 2${sup(n)} = ${so(a*2**n)}.`}}]});
DT(7,{pn:['VD','Penicillin là kháng sinh ức chế tổng hợp peptidoglycan. Khi dùng penicillin, vi khuẩn gây bệnh bị vỡ còn tế bào người không bị ảnh hưởng.',[
  ['Penicillin tác động đến sự hình thành thành tế bào vi khuẩn.','Penicillin tác động đến sự hình thành màng nhân của vi khuẩn.','Vi khuẩn không có màng nhân; thành tế bào cấu tạo từ peptidoglycan.'],
  ['Tế bào người không bị ảnh hưởng vì không có thành peptidoglycan.','Tế bào người không bị ảnh hưởng vì có thành peptidoglycan rất dày.','Tế bào động vật không có thành tế bào.'],
  ['Vi khuẩn mất thành tế bào dễ bị vỡ trong môi trường nhược trương.','Vi khuẩn mất thành tế bào dễ bị vỡ trong môi trường ưu trương.','Nước đi vào làm tế bào trương lên, không còn thành tế bào giữ nên vỡ.'],
  ['Penicillin không dùng để chữa bệnh do virus.','Penicillin dùng để chữa mọi bệnh do virus.','Virus không có thành tế bào.']]]});
CTL(7,{kt:['VD','Vi khuẩn <i>E. coli</i> có kích thước khoảng 2 μm, cứ 20 phút phân chia một lần.',[
  ['Kích thước nhỏ đem lại ưu thế gì cho vi khuẩn?',[['Tỉ lệ diện tích bề mặt trên thể tích lớn nên trao đổi chất với môi trường nhanh.',.25],['Chuyển hoá nhanh nên sinh trưởng, sinh sản nhanh, phân bố rộng.',.25]]],
  ['Tính số tế bào tạo thành từ một tế bào sau 2 giờ và nêu ứng dụng của tốc độ sinh sản này.',[['2 giờ = 120 phút, phân chia 6 lần, tạo 2<sup>6</sup> = 64 tế bào.',.25],['Dùng vi khuẩn để sản xuất nhanh các sản phẩm như insulin, enzyme, kháng sinh.',.25]]]]]});
/* ---------------- Bài 8. Tế bào nhân thực ---------------- */
KP(8,'nt','NB','cấu trúc của tế bào nhân thực',[
  ['Nhân tế bào có màng kép, trên màng có nhiều lỗ nhỏ.','Nhân tế bào có màng đơn, không có lỗ.','Lỗ màng nhân cho RNA, protein đi qua.'],
  ['Lưới nội chất hạt có đính ribosome, tham gia tổng hợp protein.','Lưới nội chất trơn có đính nhiều ribosome, tham gia tổng hợp protein.','Lưới nội chất trơn tổng hợp lipid, chuyển hoá đường, khử độc.'],
  ['Bộ máy Golgi là nơi chế biến, đóng gói và phân phối sản phẩm của tế bào.','Bộ máy Golgi là nơi tạo ra phần lớn ATP cho tế bào.','ATP chủ yếu được tạo ra ở ti thể.'],
  ['Ti thể và lục lạp đều có hai lớp màng, có DNA và ribosome riêng.','Ti thể và lục lạp chỉ có một lớp màng, không có DNA.','Vì vậy chúng tự tổng hợp được một số protein cho mình.'],
  ['Lysosome chứa enzyme thuỷ phân, phân huỷ các bào quan già và tế bào bị tổn thương.','Lysosome chứa diệp lục, tham gia quang hợp.','Diệp lục nằm trên màng thylakoid của lục lạp.'],
  ['Màng tế bào có cấu trúc khảm động gồm lớp kép phospholipid và các protein.','Màng tế bào có cấu trúc cứng chắc gồm cellulose và lignin.','Cellulose, lignin là thành phần của thành tế bào thực vật.'],
  ['Khung xương tế bào gồm vi ống, vi sợi và sợi trung gian.','Khung xương tế bào gồm các sợi cellulose và chitin.','Khung xương tế bào có bản chất protein.'],
  ['Thành tế bào nấm có thành phần chính là chitin.','Thành tế bào nấm có thành phần chính là peptidoglycan.','Peptidoglycan cấu tạo thành tế bào vi khuẩn.']]);
BG(8,'cn',['NB','TH'],{a:'Trong tế bào nhân thực, # có chức năng',b:'Bào quan nào sau đây có chức năng #?',c:'chức năng của các bào quan',p:'# có chức năng @'},[
  ['ti thể','hô hấp tế bào, tạo phần lớn ATP'],['lục lạp','quang hợp, tổng hợp carbohydrate'],['ribosome','tổng hợp protein'],['bộ máy Golgi','chế biến, đóng gói, phân phối sản phẩm'],['lysosome','phân huỷ các chất, các bào quan già'],['lưới nội chất trơn','tổng hợp lipid, khử độc'],['peroxysome','phân giải H2O2, chuyển hoá lipid']]);
PL(8,'mk',['NB','TH'],{n:'Cấu trúc',p:'có hai lớp màng bao bọc',kp:'<b>không</b> có hai lớp màng bao bọc',g:'Nhân, ti thể, lục lạp có màng kép'},['nhân','ti thể','lục lạp'],['lysosome','ribosome','không bào','peroxysome','bộ máy Golgi']);
PL(8,'tv',['TH','VD'],{n:'Cấu trúc',p:'có ở tế bào thực vật nhưng không có ở tế bào động vật',kp:'có ở cả tế bào thực vật và tế bào động vật',g:'Tế bào thực vật có thành cellulose, lục lạp, không bào trung tâm'},['lục lạp','thành cellulose','không bào trung tâm'],['ti thể','ribosome','màng tế bào','bộ máy Golgi','nhân']);
CH(8,{
  tb:['VD',[
    ['Loại tế bào nào sau đây của người có nhiều ti thể nhất?','tế bào cơ tim',['tế bào hồng cầu','tế bào biểu bì da','tế bào xương'],'Cơ tim co bóp liên tục suốt đời nên cần nhiều ATP.'],
    ['Loại tế bào nào sau đây có lưới nội chất hạt phát triển mạnh nhất?','tế bào bạch cầu tiết kháng thể',['tế bào hồng cầu','tế bào mỡ','tế bào biểu bì da'],'Kháng thể là protein được tổng hợp ở lưới nội chất hạt rồi tiết ra ngoài.'],
    ['Người uống nhiều rượu bia thì tế bào gan có bào quan nào phát triển mạnh?','lưới nội chất trơn',['lưới nội chất hạt','lục lạp','trung thể'],'Lưới nội chất trơn có chức năng khử độc.'],
    ['Đuôi của nòng nọc tiêu biến khi biến thái thành ếch chủ yếu nhờ hoạt động của','lysosome',['ribosome','ti thể','lưới nội chất trơn'],'Enzyme trong lysosome phân huỷ các tế bào đuôi.']]],
  dd:['TH',[
    ['Con đường nào sau đây mô tả đúng quá trình tổng hợp và tiết protein ra ngoài tế bào?','lưới nội chất hạt → túi vận chuyển → bộ máy Golgi → túi tiết → màng tế bào',['bộ máy Golgi → lưới nội chất hạt → túi tiết → màng tế bào','lưới nội chất trơn → ti thể → bộ máy Golgi → màng tế bào','ribosome → lysosome → ti thể → màng tế bào'],'Protein được tổng hợp ở ribosome trên lưới nội chất hạt rồi đưa qua Golgi hoàn thiện.'],
    ['Màng trong của ti thể gấp khúc tạo thành các mào có ý nghĩa gì?','tăng diện tích bề mặt chứa enzyme hô hấp',['giảm lượng ATP tạo ra','giúp ti thể hấp thụ ánh sáng','ngăn không cho oxygen vào ti thể'],'Chuỗi truyền electron nằm ở màng trong ti thể.'],
    ['Cholesterol trên màng tế bào động vật có vai trò','ổn định, điều chỉnh độ linh hoạt của màng',['vận chuyển oxygen','xúc tác tổng hợp ATP','nhận diện tế bào lạ'],'Cholesterol xen giữa các phân tử phospholipid.']]],
  ma:['TH',[
    ['Thành phần nào của màng tế bào giúp các tế bào cùng cơ thể nhận biết nhau và nhận biết tế bào lạ?','glycoprotein',['cholesterol','đuôi kị nước của phospholipid','kênh protein vận chuyển nước'],'Khi ghép tạng, cơ thể nhận ra glycoprotein lạ nên có thể đào thải.'],
    ['Các tế bào thực vật cạnh nhau trao đổi chất qua','cầu sinh chất',['mối nối kín','chất nền ngoại bào','lông rung'],'Cầu sinh chất xuyên qua thành tế bào.'],
    ['Cấu trúc nào giúp tế bào niêm mạc khí quản đẩy chất nhầy ra ngoài?','lông rung',['roi','không bào','thành tế bào'],'Khói thuốc lá làm liệt lông rung nên dễ viêm đường hô hấp.']]]});
DT(8,{ss:['TH','Quan sát hai tế bào dưới kính hiển vi điện tử: tế bào X có thành cellulose, lục lạp, một không bào lớn; tế bào Y không có thành tế bào, có trung thể, nhiều lysosome.',[
  ['Tế bào X là tế bào thực vật.','Tế bào X là tế bào động vật.','Thành cellulose và lục lạp đặc trưng cho tế bào thực vật.'],
  ['Cả hai tế bào đều là tế bào nhân thực.','Cả hai tế bào đều là tế bào nhân sơ.','Chúng đều có bào quan có màng bao bọc.'],
  ['Cả hai tế bào đều có ti thể.','Chỉ tế bào Y có ti thể.','Tế bào thực vật cũng hô hấp.'],
  ['Tế bào Y không quang hợp được.','Tế bào Y quang hợp được nhờ lysosome.','Tế bào Y không có lục lạp.']]],
  gt:['VD','Nhà khoa học cho tế bào tuyến tuỵ của chuột hấp thụ amino acid đánh dấu phóng xạ rồi theo dõi. Sau 3 phút, phóng xạ tập trung ở lưới nội chất hạt; sau 20 phút ở bộ máy Golgi; sau 90 phút ở túi tiết và bên ngoài tế bào.',[
  ['Amino acid được dùng để tổng hợp protein ở lưới nội chất hạt.','Amino acid được dùng để tổng hợp lipid ở lưới nội chất hạt.','Ribosome trên lưới nội chất hạt dùng amino acid để tổng hợp protein.'],
  ['Protein đi từ lưới nội chất hạt đến bộ máy Golgi.','Protein đi từ bộ máy Golgi đến lưới nội chất hạt.','Phóng xạ xuất hiện ở lưới nội chất trước, ở Golgi sau.'],
  ['Protein được đưa ra khỏi tế bào nhờ túi tiết.','Protein tự khuếch tán qua lớp kép phospholipid ra ngoài.','Phân tử protein lớn, phải ra ngoài bằng xuất bào.'],
  ['Các bào quan trong tế bào phối hợp với nhau để thực hiện chức năng.','Các bào quan trong tế bào hoạt động hoàn toàn độc lập.','Hệ thống nội màng liên hệ với nhau qua các túi vận chuyển.']]]});
CTL(8,{tl:['VD','Ti thể và lục lạp đều là bào quan chuyển hoá năng lượng.',[
  ['Nêu hai điểm giống nhau về cấu tạo của ti thể và lục lạp.',[['Đều có hai lớp màng bao bọc.',.25],['Đều có DNA dạng vòng và ribosome riêng.',.25]]],
  ['Nêu sự khác nhau về chức năng của hai bào quan.',[['Lục lạp thực hiện quang hợp, tổng hợp chất hữu cơ từ năng lượng ánh sáng.',.25],['Ti thể thực hiện hô hấp tế bào, phân giải chất hữu cơ tạo ATP cho các hoạt động sống.',.25]]]]]});
/* ---------------- Bài 9. Thực hành: Quan sát tế bào ---------------- */
KP(9,'th','NB','làm tiêu bản và quan sát tế bào',[
  ['Xanh methylene được dùng để nhuộm tế bào vi khuẩn cho dễ quan sát.','Dầu ăn được dùng để nhuộm tế bào vi khuẩn cho dễ quan sát.','Tế bào vi khuẩn gần như trong suốt nên cần nhuộm màu.'],
  ['Khi quan sát tiêu bản, dùng vật kính bội giác nhỏ trước rồi mới chuyển sang vật kính bội giác lớn.','Khi quan sát tiêu bản, phải dùng ngay vật kính 100× đầu tiên.','Vật kính nhỏ có vùng quan sát rộng nên dễ tìm mẫu.'],
  ['Lớp biểu bì vảy hành càng mỏng thì càng dễ quan sát tế bào.','Lớp biểu bì vảy hành càng dày thì càng dễ quan sát tế bào.','Nếu dày, các lớp tế bào chồng lên nhau.'],
  ['Khi đậy lamen cần hạ nghiêng 45° từ từ để tránh bọt khí.','Khi đậy lamen cần thả mạnh từ trên xuống để đẩy bọt khí.','Bọt khí che khuất tế bào, gây khó quan sát.'],
  ['Vi khuẩn lactic có thể lấy từ nước dưa muối hoặc sữa chua.','Vi khuẩn lactic có thể lấy từ nước cất đã khử trùng.','Nước đã khử trùng không còn vi khuẩn sống.'],
  ['Trước khi nhuộm vi khuẩn cần cố định vết bôi trên lam kính.','Trước khi nhuộm vi khuẩn cần rửa sạch vết bôi bằng xà phòng.','Cố định giúp vi khuẩn bám vào lam kính, không trôi khi rửa.']]);
BG(9,'mv',['NB','TH'],{a:'Dùng # làm mẫu để quan sát rõ nhất',b:'Mẫu vật nào sau đây thích hợp nhất để quan sát #?',c:'mẫu vật quan sát tế bào',p:'# thích hợp để quan sát @'},[
  ['nước dưa muối','tế bào vi khuẩn'],['lá thài lài tía','tế bào khí khổng có màu tím ở tế bào xung quanh'],['lá rong mái chèo','lục lạp di chuyển trong tế bào'],['niêm mạc miệng','tế bào động vật có nhân'],['củ khoai tây','hạt tinh bột trong tế bào']]);
CH(9,{
  tt:['TH',[
    ['Thứ tự đúng khi làm tiêu bản tế bào vi khuẩn là','tạo vết bôi → để khô, cố định → nhuộm → rửa → quan sát',['nhuộm → tạo vết bôi → rửa → quan sát → cố định','tạo vết bôi → quan sát → nhuộm → rửa','rửa → nhuộm → tạo vết bôi → cố định → quan sát'],'Phải cố định trước khi nhuộm để vi khuẩn không bị trôi.'],
    ['Thứ tự đúng khi làm tiêu bản tế bào biểu bì vảy hành là','tách lớp biểu bì → đặt lên giọt nước trên lam kính → đậy lamen → thấm nước thừa → quan sát',['đậy lamen → tách lớp biểu bì → nhỏ nước → quan sát','quan sát → tách lớp biểu bì → đậy lamen','nhỏ nước lên lamen → đặt cả củ hành lên lam kính → quan sát'],'Lamen giữ cho mẫu phẳng và bảo vệ vật kính.']]],
  sc:['VD',[
    ['Quan sát tiêu bản thấy nhiều hình tròn viền đen đậm, bên trong trống. Nguyên nhân thường gặp là','có bọt khí do đậy lamen sai cách',['tế bào đang phân chia','nhân tế bào bắt màu quá đậm','vật kính có bội giác quá nhỏ'],'Bọt khí tròn, viền đen, bên trong không có cấu trúc.'],
    ['Khi chuyển từ vật kính 10× sang 40×, ảnh bị mờ. Cần làm gì trước tiên?','chỉnh ốc vi cấp',['thay thị kính','nhuộm lại tiêu bản','tháo lamen ra'],'Ốc vi cấp dùng để chỉnh rõ nét khi dùng vật kính lớn.'],
    ['Tiêu bản vi khuẩn sau khi nhuộm có màu xanh đậm khắp lam kính, không phân biệt được tế bào. Nguyên nhân là','chưa rửa hết thuốc nhuộm thừa',['dùng quá ít vi khuẩn','đèn chiếu quá sáng','dùng vật kính 10×'],'Cần rửa nhẹ đến khi nước rửa không còn màu.']]],
  qs:['NB',[
    ['Trên tiêu bản biểu bì vảy hành nhuộm iodine, cấu trúc nào bắt màu đậm và dễ thấy nhất?','nhân',['ribosome','ti thể','lưới nội chất'],'Ribosome, ti thể, lưới nội chất quá nhỏ, khó thấy bằng kính quang học ở trường.'],
    ['Bào quan nào sau đây có thể quan sát được bằng kính hiển vi quang học ở trường phổ thông mà không cần nhuộm?','lục lạp',['ribosome','lysosome','lưới nội chất'],'Lục lạp có màu xanh và kích thước đủ lớn.'],
    ['Tấm kính mỏng dùng để đậy lên mẫu vật gọi là','lamen',['lam kính','thị kính','vật kính'],'Lam kính là tấm kính dày đặt mẫu.']]]});
HD(9,{ch:['TH','Vì sao khi soi tiêu bản tế bào sống, cần nhỏ một giọt nước trước khi đậy lamen?','Để tế bào không bị khô và ánh sáng truyền qua tốt hơn.',['Để làm chết tế bào.','Để tế bào phân chia nhanh hơn.','Để nhuộm màu nhân tế bào.'],'Tế bào khô sẽ biến dạng, khó quan sát.']});
BT(9,{dem:[['VD','VD'],r=>{const D=r.pick([400,450,500]),n=r.pick([4,5,8,10]);return{d:`Trường nhìn của kính hiển vi có đường kính ${D} μm. Theo đường kính đó đếm được ${n} tế bào vảy hành xếp sát nhau.`,h:'chiều dài trung bình của một tế bào',a:D/n,u:'μm',tr:1,w:[D/(n+2),D*n/100,D/(2*n)],s:`${D} : ${n} = ${so(D/n)} μm.`}}]});
DT(9,{ts:['TH','Một nhóm học sinh quan sát hai tiêu bản dưới kính hiển vi với cùng độ phóng đại 400 lần: tiêu bản 1 là vi khuẩn trong sữa chua đã nhuộm, tiêu bản 2 là biểu bì vảy hành.',[
  ['Tế bào ở tiêu bản 2 lớn hơn tế bào ở tiêu bản 1 rất nhiều.','Tế bào ở tiêu bản 1 lớn hơn tế bào ở tiêu bản 2 rất nhiều.','Tế bào nhân thực lớn hơn tế bào nhân sơ khoảng 10 lần hoặc hơn.'],
  ['Ở tiêu bản 2 nhìn thấy nhân tế bào.','Ở tiêu bản 1 nhìn thấy nhân có màng bao bọc.','Vi khuẩn chưa có nhân hoàn chỉnh.'],
  ['Tế bào vảy hành có thành tế bào.','Tế bào vảy hành không có thành tế bào.','Thành cellulose tạo nên hình đa giác đều đặn.'],
  ['Không thấy lục lạp ở tế bào vảy hành.','Tế bào vảy hành có rất nhiều lục lạp màu xanh.','Vảy hành nằm dưới đất, không quang hợp.']]]});
CTL(9,{bc:['TH','Khi làm tiêu bản quan sát tế bào thực vật, bạn Minh đậy lamen nhanh và quan sát ngay bằng vật kính 40×.',[
  ['Chỉ ra hai điểm chưa đúng trong thao tác của Minh.',[['Đậy lamen nhanh dễ tạo bọt khí.',.25],['Chưa quan sát bằng vật kính 10× trước để tìm mẫu.',.25]]],
  ['Nêu cách làm đúng.',[['Đặt một cạnh lamen chạm giọt nước, nghiêng khoảng 45° rồi hạ từ từ, dùng giấy thấm nước thừa.',.25],['Tìm vùng có tế bào rõ ở vật kính 10×, đưa vào giữa trường nhìn rồi chuyển sang vật kính 40×.',.25]]]]]});
}
