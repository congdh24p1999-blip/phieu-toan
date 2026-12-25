/* ================================================================
   Vật lí 10 – Chương I. Mở đầu (Bài 1 – 3), Chương II. Động học (Bài 4 – 7) (SGK Kết nối tri thức)
   Ghép sau các file lớp 11, 12 (xem tools/ghep-ly.js) nên dùng được các kí hiệu đã khai báo ở đó: V_ là v, T_ là T, F_ là f (tần số), M_ là m…
   ================================================================ */
LY_G=10;
const LF=I('F'),h_=I('h'),s_=I('s'),v0_=V_+sub(0),VTB=V_+sub('tb'),MS='m/s',MS2=`m/s${sup(2)}`,GT=`Lấy ${G_} = 10 ${MS2}.`,KMH='km/h';
/* ---------------- Bài 1. Làm quen với Vật lí ---------------- */
LT(1,'dt','NB','đối tượng và mục tiêu của Vật lí',[
  ['Đối tượng nghiên cứu của Vật lí gồm các dạng vận động của vật chất và năng lượng.','Đối tượng nghiên cứu của Vật lí là sự sinh trưởng và phát triển của các loài sinh vật.','Sự sinh trưởng, phát triển của sinh vật là đối tượng của Sinh học.'],
  ['Vật chất mà Vật lí nghiên cứu gồm cả chất và trường.','Vật chất mà Vật lí nghiên cứu chỉ gồm các chất, không gồm trường.','Trường hấp dẫn, trường điện từ cũng là dạng vật chất.'],
  ['Mục tiêu của Vật lí là khám phá quy luật tổng quát nhất chi phối sự vận động của vật chất và năng lượng.','Mục tiêu của Vật lí là khám phá sự biến đổi từ chất này thành chất khác qua phản ứng.','Biến đổi chất qua phản ứng là đối tượng của Hoá học.'],
  ['Vật lí nghiên cứu tương tác giữa vật chất và năng lượng ở mọi cấp độ, từ vi mô đến vĩ mô.','Vật lí chỉ nghiên cứu các vật có kích thước nhìn thấy được bằng mắt.','Vật lí nghiên cứu cả thế giới vi mô (nguyên tử, hạt nhân) và vĩ mô (hành tinh, thiên hà).'],
  ['Cơ học, Nhiệt học, Điện học, Quang học đều là các lĩnh vực nghiên cứu của Vật lí.','Di truyền học, Tế bào học là các lĩnh vực nghiên cứu của Vật lí.','Di truyền học, Tế bào học thuộc Sinh học.'],
  ['Kiến thức vật lí là cơ sở của nhiều ngành kĩ thuật, công nghệ.','Kiến thức vật lí không có liên hệ với các ngành kĩ thuật, công nghệ.','Vật lí là cơ sở của khoa học tự nhiên và công nghệ.']]);
LT(1,'pp','TH','phương pháp nghiên cứu Vật lí',[
  ['Phương pháp thực nghiệm dùng thí nghiệm để phát hiện kết quả mới hoặc kiểm tra một dự đoán.','Phương pháp thực nghiệm chỉ dùng suy luận lí thuyết, không cần thí nghiệm.','Thí nghiệm là khâu quyết định của phương pháp thực nghiệm.'],
  ['Phương pháp mô hình dùng mô hình thay cho vật thật để nghiên cứu, giải thích tính chất của vật thật.','Phương pháp mô hình đòi hỏi luôn phải nghiên cứu trực tiếp trên vật thật.','Mô hình được dùng thay cho đối tượng thật, ví dụ quả địa cầu thay cho Trái Đất.'],
  ['Quả địa cầu là một mô hình vật chất của Trái Đất.','Quả địa cầu là một mô hình toán học của Trái Đất.','Quả địa cầu là vật thu nhỏ nên là mô hình vật chất.'],
  ['Khi khảo sát chuyển động của ô tô trên quãng đường rất dài, coi ô tô là chất điểm là dùng mô hình lí thuyết.','Khi khảo sát chuyển động của ô tô trên quãng đường rất dài, coi ô tô là chất điểm là dùng mô hình vật chất.','Chất điểm là khái niệm do con người đặt ra nên là mô hình lí thuyết.'],
  ['Sau khi đưa ra dự đoán, bước tiếp theo của phương pháp thực nghiệm là làm thí nghiệm kiểm tra.','Sau khi đưa ra dự đoán, bước tiếp theo của phương pháp thực nghiệm là rút ra ngay kết luận.','Dự đoán phải được thí nghiệm kiểm tra rồi mới rút ra kết luận.'],
  ['Kết quả của phương pháp lí thuyết cần được kiểm chứng bằng thực nghiệm.','Kết quả của phương pháp lí thuyết không bao giờ cần kiểm chứng bằng thực nghiệm.','Hai phương pháp hỗ trợ nhau, trong đó thực nghiệm có tính quyết định.']]);
HD(1,{
  gali:['NB','Nhà khoa học nào được coi là người mở đầu cho phương pháp thực nghiệm trong Vật lí?','Galilei.',['Aristotle.','Einstein.','Planck.','Bohr.'],'Galilei dùng thí nghiệm để kiểm tra ý kiến của Aristotle về sự rơi, mở đầu cho phương pháp thực nghiệm.'],
  ngoai:['NB','Lĩnh vực nào sau đây <b>không</b> thuộc nghiên cứu của Vật lí?','Sự trao đổi chất trong cơ thể sinh vật.',['Chuyển động của các hành tinh.','Sự truyền ánh sáng.','Dòng điện trong mạch điện.','Sự truyền nhiệt giữa các vật.'],'Trao đổi chất của sinh vật là đối tượng của Sinh học.'],
  hoinuoc:['NB','Cuộc cách mạng công nghiệp lần thứ nhất gắn với sự ra đời của','máy hơi nước.',['động cơ điện.','máy tính điện tử.','trí tuệ nhân tạo.','năng lượng hạt nhân.'],'Máy hơi nước, kết quả nghiên cứu về nhiệt, là đặc trưng của cuộc cách mạng công nghiệp lần thứ nhất.'],
  dien:['TH','Thành tựu vật lí nào sau đây là cơ sở của cuộc cách mạng công nghiệp lần thứ hai?','Nghiên cứu về điện từ, sử dụng các thiết bị điện.',['Nghiên cứu về nhiệt, chế tạo máy hơi nước.','Nghiên cứu về vật liệu bán dẫn, tự động hoá.','Nghiên cứu về robot và mạng Internet toàn cầu.'],'Cuộc cách mạng công nghiệp lần thứ hai gắn với máy phát điện, động cơ điện dựa trên hiện tượng cảm ứng điện từ.'],
  tubuoc:['TH','Trình tự nào sau đây đúng với tiến trình tìm hiểu tự nhiên bằng phương pháp thực nghiệm?','Xác định vấn đề, thu thập thông tin, đưa ra dự đoán, thí nghiệm kiểm tra, kết luận.',['Xác định vấn đề, kết luận, đưa ra dự đoán, thí nghiệm kiểm tra, thu thập thông tin.','Thí nghiệm kiểm tra, đưa ra dự đoán, xác định vấn đề, thu thập thông tin, kết luận.','Đưa ra dự đoán, kết luận, thí nghiệm kiểm tra, xác định vấn đề, thu thập thông tin.'],'Dự đoán được đưa ra sau khi có thông tin và phải qua thí nghiệm kiểm tra mới thành kết luận.'],
  toan:['TH','Dùng công thức, đồ thị để mô tả chuyển động của một vật là sử dụng','mô hình toán học.',['mô hình vật chất.','thí nghiệm kiểm tra.','phép đo gián tiếp.'],'Phương trình, công thức, đồ thị là các mô hình toán học.'],
  laser:['TH','Ứng dụng nào sau đây của Vật lí thuộc lĩnh vực y tế?','Chụp X quang để chẩn đoán gãy xương.',['Dùng tấm pin mặt trời để thắp sáng đèn đường.','Dùng cảm biến để tưới cây tự động.','Dùng cáp quang để truyền tín hiệu Internet.'],'Chụp X quang dùng tia X để chẩn đoán bệnh.']
});
const GD1=[['Tiền Vật lí','các nhà triết học dựa vào quan sát và suy luận chủ quan'],['Vật lí cổ điển','các nhà vật lí dùng phương pháp thực nghiệm để tìm hiểu thế giới tự nhiên'],['Vật lí hiện đại','các nhà vật lí tập trung vào các mô hình lí thuyết về thế giới vi mô và dùng thí nghiệm để kiểm chứng']];
const LV1=[['Cơ học','chuyển động của các vật và lực'],['Quang học','sự truyền ánh sáng, gương, thấu kính'],['Điện học','dòng điện, mạch điện'],['Nhiệt học','sự truyền nhiệt, nội năng'],['Âm học','sự truyền âm, độ cao, độ to của âm'],['Vật lí hạt nhân','cấu tạo và biến đổi của hạt nhân nguyên tử']];
NX(1,{
  gd:['TH',r=>{const L=r.shuffle(GD1),x=L[0];return{q:`Trong quá trình phát triển của Vật lí, giai đoạn mà ${x[1]} là giai đoạn`,a:`${x[0]}.`,w:[...L.slice(1).map(y=>y[0]+'.'),'Cách mạng công nghiệp lần thứ tư.'],s:`Đó là giai đoạn ${x[0]}.`}}],
  lv:['NB',r=>{const L=r.shuffle(LV1),x=L[0];return{q:`Lĩnh vực nào của Vật lí nghiên cứu về ${x[1]}?`,a:`${x[0]}.`,w:L.slice(1).map(y=>y[0]+'.'),s:`${x[0]} nghiên cứu về ${x[1]}.`}}],
  mh:['TH',r=>{const L=[['Quả địa cầu trong phòng học','mô hình vật chất'],['Mô hình hệ Mặt Trời bằng nhựa','mô hình vật chất'],['Chất điểm','mô hình lí thuyết'],['Tia sáng biểu diễn đường truyền của ánh sáng','mô hình lí thuyết'],['Phương trình <i>s</i> = <i>vt</i> mô tả chuyển động đều','mô hình toán học'],['Đồ thị nhiệt độ theo thời gian của cốc nước nguội dần','mô hình toán học']],x=r.pick(L);return{q:`${x[0]} là ví dụ về`,a:`${x[1]}.`,w:['mô hình vật chất.','mô hình lí thuyết.','mô hình toán học.','vật thật cần nghiên cứu.'].filter(y=>y!==x[1]+'.'),s:`${x[0]} là ${x[1]}.`}}]
});
DEM(1,'dem1','NB','đối tượng, mục tiêu và vai trò của Vật lí',[
  ['Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng.','Vật lí chỉ nghiên cứu các hiện tượng xảy ra trên Trái Đất.','Vật lí nghiên cứu cả các hiện tượng trong vũ trụ.'],
  ['Trường điện từ thuộc đối tượng nghiên cứu của Vật lí.','Trường điện từ không thuộc đối tượng nghiên cứu của Vật lí.','Trường là một dạng của vật chất.'],
  ['Vật lí là cơ sở của nhiều ngành công nghệ.','Sự phát triển của công nghệ không liên quan đến Vật lí.','Máy hơi nước, động cơ điện, laser đều dựa trên thành tựu vật lí.'],
  ['Ứng dụng vật lí có thể gây ô nhiễm môi trường nếu dùng không đúng cách.','Mọi ứng dụng của Vật lí đều không ảnh hưởng tới môi trường.','Khí thải, chất thải hạt nhân, tiếng ồn là các ảnh hưởng xấu cần hạn chế.'],
  ['Thiết bị GPS dùng kiến thức vật lí về sóng điện từ và chuyển động của vệ tinh.','Thiết bị GPS không dùng đến kiến thức vật lí.','GPS dùng tín hiệu sóng điện từ từ các vệ tinh.'],
  ['Thiên văn học có dùng kiến thức vật lí để nghiên cứu các thiên thể.','Thiên văn học không dùng đến kiến thức vật lí.','Vật lí thiên văn dùng các định luật vật lí để nghiên cứu các thiên thể.']]);
DEM(1,'dem2','TH','phương pháp nghiên cứu Vật lí',[
  ['Thí nghiệm có vai trò kiểm tra tính đúng đắn của dự đoán.','Dự đoán luôn đúng nên không cần thí nghiệm kiểm tra.','Dự đoán có thể sai nên phải kiểm tra.'],
  ['Nếu kết quả thí nghiệm trái với dự đoán thì phải xem xét lại dự đoán.','Nếu kết quả thí nghiệm trái với dự đoán thì cứ giữ nguyên dự đoán.','Phải đưa ra dự đoán mới hoặc kiểm tra lại thí nghiệm.'],
  ['Phương pháp mô hình có thể dùng mô hình vật chất, mô hình lí thuyết, mô hình toán học.','Phương pháp mô hình chỉ dùng mô hình vật chất.','Có ba loại mô hình thường dùng ở trường phổ thông.'],
  ['Galilei làm thí nghiệm về sự rơi để kiểm tra ý kiến của Aristotle.','Galilei chỉ dùng suy luận để bác bỏ ý kiến của Aristotle về sự rơi, không làm thí nghiệm.','Galilei là người đi đầu trong việc dùng thí nghiệm.'],
  ['Phương pháp lí thuyết dùng ngôn ngữ toán học và suy luận để phát hiện kết quả mới.','Phương pháp lí thuyết chỉ dựa vào quan sát bằng mắt.','Phương pháp lí thuyết dựa trên suy luận và toán học.'],
  ['Mô hình được chọn phải đơn giản hơn vật thật và phản ánh được đặc điểm cần nghiên cứu.','Mô hình được chọn phải giống hệt vật thật ở mọi đặc điểm.','Mô hình chỉ giữ lại các đặc điểm quan trọng cho việc nghiên cứu.']]);
DB(1,{
  d1:['TH',r=>{const [vd,dd,tn]=r.pick([['cánh hoa hồng khô nhanh hơn khi có gió','tốc độ bay hơi của nước phụ thuộc vào gió','dùng hai đĩa nước như nhau, một đĩa có quạt thổi, một đĩa không'],['con lắc dây dài dao động chậm hơn con lắc dây ngắn','chu kì dao động phụ thuộc vào chiều dài dây','đo chu kì của các con lắc có cùng vật nặng, khác chiều dài dây'],['đường trải nhựa màu đen nóng hơn đường lát gạch trắng','vật màu tối hấp thụ ánh sáng tốt hơn','phơi nắng hai tấm bìa như nhau, một tấm đen, một tấm trắng, rồi đo nhiệt độ']]);return{d:`Một học sinh quan sát thấy ${vd}. Bạn cho rằng ${dd}, sau đó ${tn}.`,i:[
    ['Quan sát ban đầu giúp học sinh xác định được vấn đề cần nghiên cứu.','Quan sát ban đầu đã đủ để rút ra kết luận.','Quan sát giúp nêu vấn đề; kết luận chỉ có sau khi kiểm tra.'],
    [`“${hoa1(dd)}” là dự đoán.`,`“${hoa1(dd)}” là kết luận đã được kiểm chứng.`,'Điều bạn cho rằng trước khi làm thí nghiệm là dự đoán.'],
    ['Học sinh đã dùng phương pháp thực nghiệm.','Học sinh đã chỉ dùng phương pháp lí thuyết.','Học sinh dùng thí nghiệm để kiểm tra dự đoán.'],
    ['Khi so sánh, cần giữ các điều kiện khác giống nhau.','Khi so sánh, nên thay đổi nhiều điều kiện cùng lúc.','Chỉ thay đổi yếu tố cần khảo sát thì mới kết luận được ảnh hưởng của yếu tố đó.']]}}]
});
TA(1,{
  t1:['TH',r=>{const x=r.pick([['giao thông','Động cơ điện, pin giúp chạy xe điện','Khí thải của động cơ đốt trong gây ô nhiễm không khí'],['y tế','Tia X, sóng siêu âm giúp chẩn đoán bệnh','Dùng tia X quá liều có hại cho cơ thể'],['năng lượng','Pin mặt trời, tua bin gió tạo ra điện năng','Đốt than để phát điện thải ra nhiều khí nhà kính'],['thông tin liên lạc','Cáp quang, sóng vô tuyến truyền tin nhanh, đi xa','Thiết bị điện tử hỏng trở thành rác thải khó xử lí']]);return{d:'Trả lời các câu hỏi sau.',p:[
    ['Nêu đối tượng nghiên cứu và mục tiêu của Vật lí.',[['Đối tượng: các dạng vận động của vật chất (chất, trường) và năng lượng',.25],['Mục tiêu: tìm ra quy luật tổng quát chi phối sự vận động của vật chất, năng lượng và tương tác giữa chúng ở mọi cấp độ',.25]]],
    [`Nêu một ứng dụng của Vật lí trong lĩnh vực ${x[0]} và một ảnh hưởng xấu cần hạn chế.`,[[`Ứng dụng, ví dụ: ${x[1]}`,.25],[`Ảnh hưởng xấu, ví dụ: ${x[2]}`,.25]]]]}}],
  t2:['VD',r=>{const x=r.pick([['độ dãn của lò xo phụ thuộc vào trọng lượng vật treo','Trọng lượng vật treo càng lớn thì lò xo dãn càng nhiều','Treo lần lượt các quả cân khác nhau vào cùng một lò xo, đo độ dãn'],['thời gian tan của viên nước đá phụ thuộc vào nhiệt độ của nước','Nước càng nóng thì nước đá tan càng nhanh','Thả các viên đá giống nhau vào các cốc nước có cùng lượng nước, khác nhiệt độ, đo thời gian tan'],['thời gian rơi của tờ giấy phụ thuộc vào hình dạng của nó','Giấy vo tròn rơi nhanh hơn giấy để phẳng','Thả hai tờ giấy như nhau từ cùng độ cao, một tờ vo tròn, một tờ để phẳng, đo thời gian rơi']]);return{d:`Một nhóm học sinh muốn tìm hiểu xem ${x[0]} như thế nào.`,p:[
    ['Nêu một dự đoán và phương án thí nghiệm kiểm tra dự đoán đó.',[[`Dự đoán: ${x[1]}`,.25],[`Thí nghiệm: ${x[2]}`,.25]]],
    ['Vì sao phải lặp lại thí nghiệm nhiều lần? Làm gì nếu kết quả trái với dự đoán?',[['Lặp lại để kết quả đáng tin cậy, giảm sai số ngẫu nhiên',.25],['Nếu trái dự đoán thì kiểm tra lại thí nghiệm, đưa ra dự đoán mới rồi kiểm tra tiếp',.25]]]]}}]
});

/* ---------------- Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí ---------------- */
LT(2,'qt','NB','quy tắc an toàn trong phòng thực hành Vật lí',[
  ['Đọc kĩ hướng dẫn sử dụng thiết bị và quan sát các chỉ dẫn, kí hiệu trên thiết bị trước khi dùng.','Chỉ cần đọc hướng dẫn sử dụng sau khi thiết bị gặp sự cố.','Phải đọc hướng dẫn và kí hiệu trước khi dùng thiết bị.'],
  ['Tắt công tắc nguồn điện trước khi cắm hoặc tháo thiết bị điện.','Cắm hoặc tháo thiết bị điện khi công tắc nguồn đang bật cho nhanh.','Làm vậy để tránh bị điện giật, tránh tia lửa điện.'],
  ['Chỉ cắm phích của thiết bị vào ổ khi hiệu điện thế của nguồn phù hợp với hiệu điện thế định mức của thiết bị.','Có thể cắm phích của thiết bị vào ổ điện có hiệu điện thế bất kì.','Hiệu điện thế không phù hợp làm hỏng thiết bị hoặc gây cháy nổ.'],
  ['Không để nước, dung dịch dễ cháy gần thiết bị điện.','Có thể để nước, dung dịch dễ cháy cạnh thiết bị điện nếu thiết bị đang chạy.','Nước gây chập điện, dung dịch dễ cháy có thể bắt lửa.'],
  ['Giữ khoảng cách an toàn khi làm thí nghiệm nung nóng hoặc có vật bắn ra, tia laser.','Có thể nhìn trực tiếp vào tia laser nếu chỉ nhìn trong thời gian ngắn.','Tia laser chiếu vào mắt rất nguy hiểm, kể cả trong thời gian ngắn.'],
  ['Sau khi làm thí nghiệm phải sắp xếp thiết bị gọn gàng, bỏ chất thải đúng nơi quy định.','Sau khi làm thí nghiệm có thể rời phòng ngay, để nguyên thiết bị đang bật.','Phải tắt nguồn, dọn dẹp thiết bị và chất thải trước khi rời phòng.']]);
LT(2,'nn','TH','nguy cơ mất an toàn trong phòng thực hành',[
  ['Cắm phích điện khi tay ướt có thể bị điện giật.','Cắm phích điện khi tay ướt vẫn an toàn vì vỏ phích bằng nhựa.','Nước dẫn điện, có thể chảy vào phần kim loại của phích.'],
  ['Dùng tay không cầm cốc thuỷ tinh vừa đun nóng có thể bị bỏng.','Cốc thuỷ tinh vừa đun nóng có thể cầm ngay bằng tay không.','Thuỷ tinh nguội chậm; cần dùng găng tay chịu nhiệt hoặc kẹp.'],
  ['Dùng ampe kế để đo dòng điện lớn hơn giới hạn đo có thể làm hỏng ampe kế.','Ampe kế đo được mọi dòng điện, kể cả lớn hơn giới hạn đo.','Phải chọn thang đo phù hợp trước khi đo.'],
  ['Khi có cháy do điện phải ngắt nguồn điện trước rồi mới dập lửa.','Khi có cháy do điện phải dội nước ngay vào thiết bị đang có điện.','Dội nước vào thiết bị đang có điện dễ gây điện giật.'],
  ['Dây điện bị sờn vỏ cách điện có nguy cơ gây giật, chập điện.','Dây điện bị sờn vỏ cách điện vẫn dùng được bình thường nếu dòng điện nhỏ.','Phải thay hoặc bọc lại dây trước khi dùng.'],
  ['Đèn cồn phải được tắt bằng cách đậy nắp, không thổi bằng miệng.','Đèn cồn nên được tắt bằng cách thổi mạnh bằng miệng.','Thổi có thể làm lửa bắt vào cồn trong đèn hoặc tạt vào mặt.']]);
HD(2,{
  ac:['NB','Trên thiết bị điện, kí hiệu “AC” hoặc dấu “~” cho biết','dòng điện xoay chiều.',['dòng điện một chiều.','cực dương của nguồn.','cực âm của nguồn.','đầu vào của thiết bị.'],'AC (~): dòng điện xoay chiều; DC (−): dòng điện một chiều.'],
  dc:['NB','Trên thiết bị điện, kí hiệu “DC” cho biết','dòng điện một chiều.',['dòng điện xoay chiều.','đầu ra của thiết bị.','thiết bị dễ vỡ.','thiết bị có tia laser.'],'DC: dòng điện một chiều; AC: dòng điện xoay chiều.'],
  inp:['NB','Trên máy biến áp dùng trong phòng thực hành, chữ “Input” ghi ở','đầu vào của máy.',['đầu ra của máy.','công tắc nguồn.','cầu chì.'],'Input (I) là đầu vào, Output là đầu ra.'],
  do:['NB','Trên thiết bị điện dùng dòng điện một chiều, chốt “+” thường có màu đỏ và là','cực dương.',['cực âm.','đầu nối đất.','công tắc.'],'Kí hiệu “+” hoặc màu đỏ là cực dương; “−” hoặc màu xanh là cực âm.'],
  chay:['TH','Việc làm nào sau đây <b>không</b> an toàn khi làm thí nghiệm với đèn cồn?','Rót thêm cồn vào đèn khi đèn đang cháy.',['Đậy nắp để tắt đèn.','Để đèn cồn xa vật dễ cháy.','Đeo găng tay chịu nhiệt khi cầm vật nóng.','Buộc gọn tóc trước khi làm thí nghiệm.'],'Rót cồn khi đèn đang cháy dễ làm lửa bùng lên.'],
  giat:['TH','Thấy bạn bị điện giật trong phòng thực hành, việc cần làm đầu tiên là','ngắt nguồn điện.',['dùng tay kéo bạn ra khỏi dây điện.','dội nước vào người bạn.','chạy đi tìm bông băng.'],'Phải ngắt nguồn điện (hoặc dùng vật cách điện tách nạn nhân) trước khi sơ cứu.'],
  ampe:['TH','Trước khi đo một dòng điện chưa biết độ lớn bằng đồng hồ đa năng, nên','chọn thang đo lớn nhất rồi giảm dần.',['chọn thang đo nhỏ nhất rồi tăng dần.','chọn thang đo bất kì vì không ảnh hưởng.','chọn thang đo điện trở.'],'Bắt đầu bằng thang lớn nhất để tránh quá giới hạn đo làm hỏng đồng hồ.']
});
const KH2=[['hình tia sét trong tam giác vàng','nơi nguy hiểm về điện'],['hình ngọn lửa bị gạch chéo trong vòng tròn đỏ','cấm lửa'],['hình đầu lâu và xương chéo','có chất độc'],['hình chùm tia laser trong tam giác vàng','có tia laser'],['hình chiếc cốc thuỷ tinh','vật dễ vỡ'],['hình chất lỏng nhỏ xuống ăn mòn bàn tay','có chất ăn mòn'],['hình chiếc ô','cần giữ khô, tránh nước mưa']];
NX(2,{
  bao:['NB',r=>{const L=r.shuffle(KH2),x=L[0];return{q:`Biển báo hoặc nhãn có ${x[0]} cho biết`,a:`${x[1]}.`,w:L.slice(1).map(y=>y[1]+'.'),s:`${hoa1(x[0])} là kí hiệu ${x[1]}.`}}],
  nen:['TH',r=>{const T=r.pick([0,1]),D=['Kiểm tra dây dẫn điện trước khi cắm điện.','Đeo kính bảo hộ khi làm thí nghiệm có mảnh vụn bắn ra.','Thông báo cho giáo viên khi thiết bị có mùi khét.','Buộc gọn tóc và quần áo khi dùng đèn cồn.','Rút phích điện khi không dùng thiết bị.'],K=['Cầm vào dây điện để kéo phích ra khỏi ổ.','Chiếu tia laser vào mắt bạn để kiểm tra.','Dùng tay ướt để bật công tắc điện.','Để dung dịch dễ cháy cạnh bếp điện đang bật.','Tự ý tháo vỏ thiết bị đang cắm điện.'];const [A,B]=T?[D,K]:[K,D];return{q:`Việc làm nào sau đây trong phòng thực hành là <b>${T?'an toàn':'không an toàn'}</b>?`,a:r.pick(A),w:r.shuffle(B),s:T?'Các việc còn lại đều có nguy cơ gây điện giật, cháy nổ hoặc tổn thương mắt.':'Các việc còn lại đều đúng quy tắc an toàn.'}}]
});
DEM(2,'dem1','NB','việc cần làm trong phòng thực hành',[
  ['Đọc kĩ hướng dẫn trước khi dùng thiết bị.','Dùng thử thiết bị trước, đọc hướng dẫn sau.','Phải đọc hướng dẫn trước khi dùng.'],
  ['Chỉ làm thí nghiệm khi được giáo viên cho phép.','Có thể tự làm thí nghiệm khi giáo viên vắng mặt.','Cần có sự hướng dẫn của giáo viên.'],
  ['Kiểm tra nguồn điện, dây nối trước khi bật công tắc.','Bật công tắc trước, kiểm tra dây nối sau.','Phải kiểm tra mạch điện trước khi cấp điện.'],
  ['Không ăn, uống trong phòng thực hành.','Có thể ăn, uống khi chờ kết quả thí nghiệm.','Thức ăn có thể nhiễm hoá chất, nước uống có thể đổ vào thiết bị điện.'],
  ['Khi xong việc phải tắt nguồn, xếp gọn thiết bị.','Khi xong việc cứ để thiết bị hoạt động cho lớp sau.','Để thiết bị hoạt động khi không có người trông dễ gây cháy.'],
  ['Biết vị trí bình chữa cháy và lối thoát hiểm.','Không cần biết vị trí bình chữa cháy vì đã có giáo viên.','Mọi người đều cần biết để xử lí khi có sự cố.']]);
DEM(2,'dem2','TH','sử dụng thiết bị điện, nhiệt trong phòng thực hành',[
  ['Vôn kế phải được chọn thang đo lớn hơn hiệu điện thế cần đo.','Vôn kế phải được chọn thang đo nhỏ hơn hiệu điện thế cần đo.','Thang đo nhỏ hơn làm quá giới hạn đo, hỏng vôn kế.'],
  ['Bếp điện vừa tắt vẫn có thể gây bỏng.','Bếp điện vừa tắt thì có thể chạm tay ngay.','Mặt bếp còn nóng trong một thời gian sau khi tắt.'],
  ['Cắm thiết bị 110 V vào nguồn 220 V có thể làm cháy thiết bị.','Cắm thiết bị 110 V vào nguồn 220 V chỉ làm thiết bị chạy chậm hơn.','Hiệu điện thế gấp đôi định mức làm dòng điện quá lớn.'],
  ['Khi thay cầu chì phải ngắt nguồn điện.','Khi thay cầu chì không cần ngắt nguồn điện.','Chạm vào phần dẫn điện khi còn nguồn sẽ bị điện giật.'],
  ['Không được nối tắt hai cực của nguồn điện bằng dây dẫn.','Có thể nối tắt hai cực của nguồn điện bằng dây dẫn để kiểm tra nguồn.','Nối tắt gây đoản mạch, dòng điện rất lớn làm cháy dây, hỏng nguồn.'],
  ['Không dùng nước để dập đám cháy khi thiết bị còn nối với nguồn điện.','Nên dùng nước để dập đám cháy khi thiết bị còn nối với nguồn điện.','Nước dẫn điện, người chữa cháy có thể bị giật.']]);
DB(2,{
  d1:['TH',r=>{const [U,v]=r.pick([[12,6],[24,12],[9,6],[12,9]]);return{d:`Một học sinh dùng biến áp nguồn để thắp sáng bóng đèn ghi ${v} V. Núm điều chỉnh của biến áp đang đặt ở mức ${U} V.`,i:[
    [`Cần chỉnh núm về mức ${v} V trước khi nối bóng đèn.`,`Nối ngay bóng đèn vào mức ${U} V để đèn sáng bình thường.`,`Đèn chỉ sáng bình thường ở hiệu điện thế định mức ${v} V.`],
    [`Nếu nối bóng đèn ở mức ${U} V thì đèn có thể bị cháy.`,`Nếu nối bóng đèn ở mức ${U} V thì đèn sáng yếu hơn bình thường.`,`${U} V lớn hơn hiệu điện thế định mức của đèn.`],
    ['Phải tắt công tắc của biến áp trước khi nối dây vào bóng đèn.','Nên bật công tắc của biến áp rồi mới nối dây vào bóng đèn.','Nối dây khi nguồn đang bật dễ gây chập điện.'],
    ['Chốt lấy điện ra của biến áp thường ghi chữ “Output”.','Chốt lấy điện ra của biến áp thường ghi chữ “Input”.','Output là đầu ra, Input là đầu vào.']]}}],
  d2:['TH',r=>{const v=r.pick(['đun nước bằng đèn cồn và cốc thuỷ tinh','nung nóng một thanh kim loại bằng đèn cồn']);return{d:`Một nhóm học sinh ${v}.`,i:[
    ['Cần để đèn cồn xa giấy, sách vở và các vật dễ cháy.','Có thể để đèn cồn cạnh sách vở để tiện ghi chép.','Vật dễ cháy ở gần có thể bắt lửa.'],
    ['Khi đèn đang cháy, không được nghiêng đèn hoặc rót thêm cồn.','Khi cồn trong đèn gần hết, rót thêm cồn ngay lúc đèn đang cháy.','Rót cồn khi đèn cháy làm lửa bùng lên.'],
    ['Tắt đèn cồn bằng cách đậy nắp.','Tắt đèn cồn bằng cách thổi mạnh.','Đậy nắp làm hết oxygen nên lửa tắt an toàn.'],
    ['Nếu bị bỏng nhẹ cần làm mát ngay vết bỏng dưới vòi nước sạch.','Nếu bị bỏng nhẹ cần bôi ngay kem đánh răng lên vết bỏng.','Làm mát bằng nước sạch giúp hạ nhiệt vùng bỏng.','Phải làm mát bằng nước sạch; kem đánh răng có thể gây nhiễm trùng.']]}}]
});
TA(2,{
  t1:['TH',r=>{const x=r.pick([['cắm phích điện khi tay còn ướt','Nước dẫn điện nên có thể bị điện giật','Lau khô tay trước khi chạm vào thiết bị điện'],['nhìn thẳng vào nguồn phát tia laser','Tia laser có thể làm hỏng mắt','Không chiếu laser vào mắt, đeo kính bảo hộ phù hợp'],['kéo dây điện để rút phích ra khỏi ổ','Dây có thể đứt, hở lõi gây điện giật, chập điện','Cầm vào phần vỏ nhựa của phích để rút'],['để cốc nước cạnh biến áp nguồn đang hoạt động','Nước đổ vào biến áp gây chập điện','Để nước, chất lỏng xa thiết bị điện']]);return{d:`Trong giờ thực hành, một bạn ${x[0]}.`,p:[
    ['Nêu nguy cơ mất an toàn của việc làm đó và cách làm đúng.',[[`Nguy cơ: ${x[1]}`,.25],[`Cách làm đúng: ${x[2]}`,.25]]],
    ['Nêu thêm hai quy tắc an toàn khác khi sử dụng thiết bị điện trong phòng thực hành.',[['Nêu đúng quy tắc thứ nhất, ví dụ: tắt công tắc nguồn trước khi cắm hoặc tháo thiết bị điện',.25],['Nêu đúng quy tắc thứ hai, ví dụ: chỉ dùng nguồn có hiệu điện thế phù hợp với thiết bị',.25]]]]}}],
  t2:['VD',r=>{const [I0,G]=r.pick([['2 A','thang 20 mA'],['0,5 A','thang 200 mA'],['5 A','thang 2 A']]);return{d:`Một học sinh định dùng đồng hồ đa năng ở ${G} để đo dòng điện khoảng ${I0}.`,p:[
    ['Việc làm này có nguy cơ gì? Vì sao?',[['Dòng điện cần đo lớn hơn giới hạn của thang đo',.25],['Đồng hồ có thể bị hỏng (cháy cầu chì, hỏng mạch đo)',.25]]],
    ['Nêu cách làm đúng khi chưa biết rõ độ lớn của dòng điện cần đo.',[['Chọn thang đo lớn nhất trước khi đóng mạch',.25],['Sau đó giảm dần thang đo cho phù hợp để đọc chính xác hơn',.25]]]]}}]
});

/* ---------------- Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo ---------------- */
const TBt=s=>`<span class="ol">${I(s)}</span>`,DA_=`Δ${A_}`,dA_=`δ${A_}`;
LT(3,'ss','NB','phép đo và sai số',[
  ['Phép đo trực tiếp là phép đo mà kết quả được đọc ngay trên dụng cụ đo.','Phép đo trực tiếp là phép đo mà kết quả được tính qua công thức từ các đại lượng khác.','Tính qua công thức là phép đo gián tiếp.'],
  ['Đo tốc độ qua quãng đường và thời gian là phép đo gián tiếp.','Đo chiều dài của bàn bằng thước là phép đo gián tiếp.','Đọc ngay trên thước là phép đo trực tiếp.'],
  ['Sai số ngẫu nhiên do nhiều nguyên nhân không rõ ràng, làm kết quả các lần đo khác nhau.','Sai số ngẫu nhiên luôn làm kết quả đo lệch về một phía như nhau.','Lệch về một phía như nhau là đặc điểm của sai số hệ thống.'],
  ['Đo nhiều lần rồi lấy giá trị trung bình làm giảm sai số ngẫu nhiên.','Đo nhiều lần rồi lấy giá trị trung bình loại bỏ được sai số dụng cụ.','Sai số dụng cụ là sai số hệ thống, không giảm khi đo nhiều lần.'],
  ['Sai số dụng cụ thường lấy bằng nửa hoặc một độ chia nhỏ nhất của dụng cụ.','Sai số dụng cụ thường lấy bằng giới hạn đo của dụng cụ.','Sai số dụng cụ liên quan tới độ chia nhỏ nhất.'],
  ['Sai số tỉ đối càng nhỏ thì phép đo càng chính xác.','Sai số tỉ đối càng lớn thì phép đo càng chính xác.','Sai số tỉ đối là tỉ số giữa sai số tuyệt đối và giá trị trung bình.']]);
LT(3,'ct','TH','cách tính sai số và ghi kết quả đo',[
  ['Sai số tuyệt đối của một tổng bằng tổng các sai số tuyệt đối.','Sai số tuyệt đối của một tổng bằng hiệu các sai số tuyệt đối.','Sai số luôn cộng lại, không trừ đi.'],
  ['Sai số tuyệt đối của một hiệu bằng tổng các sai số tuyệt đối.','Sai số tuyệt đối của một hiệu bằng hiệu các sai số tuyệt đối.','Kể cả với phép trừ, các sai số tuyệt đối vẫn được cộng lại.'],
  ['Sai số tỉ đối của một thương bằng tổng các sai số tỉ đối của tử và mẫu.','Sai số tỉ đối của một thương bằng thương các sai số tỉ đối của tử và mẫu.','Với tích và thương, cộng các sai số tỉ đối.'],
  [`Kết quả đo được viết dưới dạng ${A_} = ${TBt('A')} ± ${DA_}.`,`Kết quả đo được viết dưới dạng ${A_} = ${DA_} ± ${TBt('A')}.`,'Giá trị trung bình viết trước, sai số tuyệt đối viết sau dấu ±.'],
  ['Sai số tuyệt đối của phép đo bằng tổng sai số ngẫu nhiên trung bình và sai số dụng cụ.','Sai số tuyệt đối của phép đo bằng tích sai số ngẫu nhiên trung bình và sai số dụng cụ.',`${DA_} = Δ${TBt('A')} + ${DA_}<sub>dc</sub>.`],
  ['Sai số tỉ đối thường được viết dưới dạng phần trăm.','Sai số tỉ đối có cùng đơn vị với đại lượng cần đo.','Sai số tỉ đối là tỉ số nên không có đơn vị.']]);
HD(3,{
  gt:['NB','Phép đo nào sau đây là phép đo gián tiếp?','Đo khối lượng riêng của hòn đá qua khối lượng và thể tích.',['Đo chiều dài quyển sách bằng thước.','Đo thời gian chạy bằng đồng hồ bấm giây.','Đo nhiệt độ phòng bằng nhiệt kế.','Đo khối lượng quả táo bằng cân.'],'Khối lượng riêng được tính từ công thức ρ = m/V nên là phép đo gián tiếp.'],
  sstd:['NB','Công thức tính sai số tỉ đối của phép đo đại lượng <i>A</i> là',`${dA_} = ${fr(DA_,TBt('A'))}·100%.`,[`${dA_} = ${fr(TBt('A'),DA_)}·100%.`,`${dA_} = ${DA_}·${TBt('A')}·100%.`,`${dA_} = ${DA_} + ${TBt('A')}.`],'Sai số tỉ đối bằng tỉ số giữa sai số tuyệt đối và giá trị trung bình.'],
  ht:['TH','Kim của một chiếc cân lệch khỏi vạch 0 khi chưa đặt vật lên. Dùng cân này mà không chỉnh lại thì kết quả mắc','sai số hệ thống.',['sai số ngẫu nhiên.','sai số do người đọc phản xạ chậm.','không có sai số nào.'],'Cân lệch làm mọi lần đo đều lệch cùng một lượng: sai số hệ thống.'],
  v:['TH',`Tốc độ của vật được tính bằng ${V_} = ${fr(s_,t_)}. Sai số tỉ đối của ${V_} là`,`δ${V_} = δ${s_} + δ${t_}.`,[`δ${V_} = δ${s_} ${MINUS} δ${t_}.`,`δ${V_} = ${fr(`δ${s_}`,`δ${t_}`)}.`,`δ${V_} = δ${s_}·δ${t_}.`],'Sai số tỉ đối của thương bằng tổng các sai số tỉ đối.'],
  giam:['TH','Để giảm sai số ngẫu nhiên khi đo thời gian rơi của một vật bằng đồng hồ bấm giây, nên','đo nhiều lần rồi lấy giá trị trung bình.',['chỉ đo một lần thật cẩn thận.','dùng đồng hồ có vỏ to hơn.','bỏ các chữ số thập phân của kết quả.'],'Sai số ngẫu nhiên giảm khi lặp lại phép đo nhiều lần.']
});
/* bộ ba lần đo lệch đều quanh giá trị trung bình: [đại lượng, đơn vị, trung bình, độ lệch] */
const DO3=[['chiều dài của một chiếc bút','cm',14.5,.1],['thời gian rơi của một viên bi','s',.45,.01],['đường kính của một viên bi','mm',12.2,.2],['khối lượng của một hộp sữa','g',182,3],['chiều dài của một cuốn sách','cm',24.3,.3],['thời gian chạy 100 m','s',14.6,.3],['nhiệt độ của nước','°C',36.5,.3],['chu kì của một con lắc','s',1.62,.03],['khối lượng của một quả cân','g',50.1,.3]];
const la3=(r,m,d)=>r.shuffle([m-d,m,m+d]).map(x=>lam(x,2)),bang3=(L,u)=>tableHTML(['Lần đo','1','2','3'],[[`Kết quả (${u})`,...L.map(so)]]);
BT(3,{
  tb:['NB',r=>{const [n,u,m,d]=r.pick(DO3),L=la3(r,m,d);return{d:`Kết quả ba lần đo ${n} ghi trong bảng.${bang3(L,u)}`,h:'giá trị trung bình của phép đo',a:m,u,w:[lam(m+d,2),lam(m-d,2),lam(3*m,2)],s:`(${L.map(so).join(' + ')})/3 = ${so(m)} ${u}.`}},'tln'],
  nn:['TH',r=>{const [n,u,m,d0]=r.pick(DO3),d=d0>=3?3:d0>=.3?.3:lam(d0*3,2)>=.3?.3:.03,L=la3(r,m,d),a=lam(2*d/3,3);return{d:`Kết quả ba lần đo ${n} ghi trong bảng.${bang3(L,u)}`,h:'sai số ngẫu nhiên trung bình của phép đo',a,u,w:[d,2*d,d/3],s:`Giá trị trung bình ${so(m)} ${u}. Các sai số tuyệt đối từng lần đo: ${L.map(x=>so(lam(Math.abs(x-m),2))).join('; ')} ${u}. Trung bình: ${so(lam(2*d,2))}/3 = ${so(a)} ${u}.`}}],
  tuyet:['TH',r=>{const [x,dc,u,n]=r.pick([[.2,.05,'cm','chiều dài một vật'],[.02,.01,'s','thời gian rơi'],[.4,.5,'mm','đường kính ống'],[.15,.1,'s','thời gian chuyển động'],[2,1,'g','khối lượng một vật'],[.3,.1,'°C','nhiệt độ của nước']]);return{d:`Khi đo ${n}, một học sinh tính được sai số ngẫu nhiên trung bình là ${so(x)} ${u}. Sai số dụng cụ là ${so(dc)} ${u}.`,h:'sai số tuyệt đối của phép đo',a:x+dc,u,w:[Math.abs(x-dc),x*dc,x,dc],s:`${DA_} = ${so(x)} + ${so(dc)} = ${so(x+dc)} ${u}.`}}],
  tidoi:['TH',r=>{const [m,d,u,n]=r.pick(tich([[20,'cm','chiều dài'],[50,'cm','chiều dài'],[25,'s','thời gian'],[40,'g','khối lượng'],[80,'g','khối lượng'],[12.5,'cm','chiều rộng']],[.1,.2,.4,.5,1]).map(([a,d])=>[a[0],d,a[1],a[2]]).filter(([m,d])=>tk(d/m*100)));return{d:`Phép đo ${n} của một vật cho kết quả ${so(m)} ± ${so(d)} (${u}).`,h:'sai số tỉ đối của phép đo',a:d/m*100,u:'%',w:[d,d/m*10,d/m*200,m*d],s:`${so(d)}/${so(m)}·100% = ${so(d/m*100)}%.`}}],
  nguoc:['TH',r=>{const [m,p]=r.pick(tich([20,25,40,50,60,80,120,150,200],[1,2,2.5,4,5]).filter(([m,p])=>tk(m*p/100)));return{d:`Kết quả đo chiều dài của một vật có giá trị trung bình ${m} cm, sai số tỉ đối ${so(p)}%.`,h:'sai số tuyệt đối của phép đo',a:m*p/100,u:'cm',w:[m*p/10,p,m/p,m*p/50],s:`Sai số tuyệt đối = ${so(p)}%·${m} = ${so(m*p/100)} cm.`}}],
  tong:['TH',r=>{const [a,b]=r.pick([[.1,.2],[.2,.3],[.5,.1],[.05,.1],[.2,.5],[.1,.4]]),k=r.pick(['tổng','hiệu']);return{d:`Hai đoạn dây có chiều dài đo được là ${L_}${sub(1)} = 50,0 ± ${so(a)} (cm) và ${L_}${sub(2)} = 30,0 ± ${so(b)} (cm).`,h:`sai số tuyệt đối của ${k} chiều dài hai đoạn dây`,a:a+b,u:'cm',w:[Math.abs(a-b),a*b,a,b],s:`Sai số tuyệt đối của ${k} bằng tổng các sai số tuyệt đối: ${so(a)} + ${so(b)} = ${so(a+b)} cm.`}}],
  vel:['VD',r=>{const [s,t,ps,pt_]=r.pick(tich([1,1.2,1.5,2],[.4,.5,.8],[1,.5,2],[2,2.5,1,4]).filter(([s,t,a,b])=>tk(s/t)&&a!==b)),k=ps+pt_;return{d:`Đo quãng đường và thời gian chuyển động đều của một xe nhỏ được giá trị trung bình ${s_} = ${so(s)} m, ${t_} = ${so(t)} s với sai số tỉ đối lần lượt là ${so(ps)}% và ${so(pt_)}%. Tốc độ của xe tính theo ${V_} = ${s_}/${t_}.`,h:'sai số tỉ đối của tốc độ',a:k,u:'%',w:[Math.abs(ps-pt_),ps*pt_,ps/pt_,Math.max(ps,pt_)],s:`δv = δs + δt = ${so(ps)}% + ${so(pt_)}% = ${so(k)}%.`}}],
  dv:['VDC',r=>{const [s,t,ds,dt]=r.pick(tich([100,200,50],[2,4,5,2.5],[1,2,.5],[.02,.04,.05,.1]).filter(([s,t,a,b])=>tk((a/s+b/t)*s/t)&&a/s+b/t<.08)),v=s/t,e=ds/s+dt/t;return{d:`Để đo tốc độ của một vật chuyển động đều, học sinh đo được ${s_} = ${s} ± ${so(ds)} (cm) và ${t_} = ${so(t)} ± ${so(dt)} (s).`,h:'sai số tuyệt đối của tốc độ',a:e*v,u:'cm/s',w:[ds/dt,ds/s*v,dt/t*v,e*100],s:`v = ${s}/${so(t)} = ${so(v)} cm/s; δv = ${so(ds)}/${s} + ${so(dt)}/${so(t)} = ${so(e*100)}%; Δv = ${so(e*100)}%·${so(v)} = ${so(e*v)} cm/s.`}}],
  thuoc:['NB',r=>{const x=r.int(21,96)/10;return{d:`Dùng thước có độ chia nhỏ nhất 1 mm để đo chiều dài của một vật như hình dưới, một đầu vật trùng vạch 0.${hinhThuoc(x,1)}`,h:'chiều dài của vật',a:x,u:'cm',w:[x+1,x*10,x+.5,x-.4],s:`Đầu còn lại của vật trùng vạch ${so(x)} cm.`}}]
});
NX(3,{
  viet:['TH',r=>{const [n,u,m,d]=r.pick(DO3);return{q:`Đo ${n}, một nhóm học sinh tính được giá trị trung bình ${so(m)} ${u} và sai số tuyệt đối ${so(d)} ${u}. Kết quả phép đo được viết là`,a:`${so(m)} ± ${so(d)} (${u}).`,w:[`${so(d)} ± ${so(m)} (${u}).`,`${so(m)} ± ${so(lam(d*2,2))} (${u}).`,`${so(lam(m+d,2))} (${u}).`,`${so(lam(m-d,2))} (${u}).`],s:`Viết dạng giá trị trung bình ± sai số tuyệt đối: ${so(m)} ± ${so(d)} (${u}).`}}],
  cx:['VD',r=>{const L=r.shuffle([[100,1],[20,1],[50,2],[200,1],[10,.3],[80,2]]).slice(0,4).map(([m,d])=>[m,d,d/m]).sort((a,b)=>a[2]-b[2]);if(L[0][2]===L[1][2])L[0]=[400,1,.0025];return{q:'Bốn phép đo chiều dài cho các kết quả dưới đây. Phép đo nào chính xác nhất?',a:`${so(L[0][0])} ± ${so(L[0][1])} (cm).`,w:L.slice(1).map(x=>`${so(x[0])} ± ${so(x[1])} (cm).`),s:`So sánh sai số tỉ đối: ${L.map(x=>`${so(x[1])}/${so(x[0])} = ${so(lam(x[2]*100,2))}%`).join('; ')}. Sai số tỉ đối nhỏ nhất ứng với phép đo chính xác nhất.`}}]
});
DB(3,{
  d1:['TH',r=>{const [n,u,m,d]=r.pick([['đường kính của một ống trụ','mm',32.4,.3],['thời gian rơi của một vật','s',.62,.03],['chiều dài của một thanh gỗ','cm',45.5,.3],['khối lượng của một viên đá','g',85.5,.3]]),L=la3(r,m,d),a=lam(2*d/3,2),dc=u==='s'?.01:.1,D=lam(a+dc,2);return{d:`Bảng dưới ghi kết quả ba lần đo ${n}. Sai số dụng cụ là ${so(dc)} ${u}.${bang3(L,u)}`,i:[
    [`Giá trị trung bình của phép đo là ${so(m)} ${u}.`,`Giá trị trung bình của phép đo là ${so(lam(m+d,2))} ${u}.`,`(${L.map(so).join(' + ')})/3 = ${so(m)} ${u}.`],
    [`Sai số ngẫu nhiên trung bình là ${so(a)} ${u}.`,`Sai số ngẫu nhiên trung bình là ${so(d)} ${u}.`,`(${so(d)} + 0 + ${so(d)})/3 = ${so(a)} ${u}.`],
    [`Kết quả phép đo là ${so(m)} ± ${so(D)} (${u}).`,`Kết quả phép đo là ${so(m)} ± ${so(dc)} (${u}).`,`Sai số tuyệt đối: ${so(a)} + ${so(dc)} = ${so(D)} ${u}.`],
    ['Đo thêm nhiều lần nữa không làm giảm được sai số dụng cụ.','Đo thêm nhiều lần nữa sẽ làm sai số dụng cụ bằng 0.','Sai số dụng cụ phụ thuộc vào dụng cụ, không phụ thuộc số lần đo.']]}}],
  d2:['VD',r=>{const [s,t,ps,pt_]=r.pick([[100,2,1,2],[80,1.6,1.25,2.5],[200,4,.5,1],[50,2,2,1]]),v=s/t,k=ps+pt_,dv=lam(v*k/100,2);return{d:`Để xác định tốc độ của một vật chuyển động đều, học sinh đo được quãng đường ${s_} = ${s} ± ${so(ps*s/100)} (cm) và thời gian ${t_} = ${so(t)} ± ${so(pt_*t/100)} (s).`,i:[
    ['Phép đo tốc độ trong thí nghiệm này là phép đo gián tiếp.','Phép đo tốc độ trong thí nghiệm này là phép đo trực tiếp.','Tốc độ được tính qua công thức v = s/t.'],
    [`Giá trị trung bình của tốc độ là ${so(v)} cm/s.`,`Giá trị trung bình của tốc độ là ${so(s*t)} cm/s.`,`v = ${s}/${so(t)} = ${so(v)} cm/s.`],
    [`Sai số tỉ đối của tốc độ là ${so(k)}%.`,`Sai số tỉ đối của tốc độ là ${so(Math.abs(ps-pt_))}%.`,`δv = δs + δt = ${so(ps)}% + ${so(pt_)}% = ${so(k)}%.`],
    [`Sai số tuyệt đối của tốc độ là ${so(dv)} cm/s.`,`Sai số tuyệt đối của tốc độ là ${so(lam(dv*2,2))} cm/s.`,`Δv = ${so(k)}%·${so(v)} = ${so(dv)} cm/s.`]]}}]
});
TA(3,{
  t1:['TH',r=>{const [n,u,m,d]=r.pick([['chiều dài của một chiếc hộp','cm',18.6,.3],['đường kính của một viên bi','mm',15.3,.3],['thời gian chạy của một xe đồ chơi','s',2.46,.03]]),L=la3(r,m,d),a=lam(2*d/3,2),dc=u==='s'?.01:.1,D=lam(a+dc,2);return{d:`Bảng dưới ghi kết quả ba lần đo ${n}. Lấy sai số dụng cụ bằng ${so(dc)} ${u}.${bang3(L,u)}`,p:[
    ['Tính giá trị trung bình và sai số ngẫu nhiên trung bình.',[[`Giá trị trung bình: (${L.map(so).join(' + ')})/3 = ${so(m)} ${u}`,.25],[`Sai số ngẫu nhiên trung bình: (${so(d)} + 0 + ${so(d)})/3 = ${so(a)} ${u}`,.25]]],
    ['Tính sai số tuyệt đối và viết kết quả của phép đo.',[[`Sai số tuyệt đối: ${so(a)} + ${so(dc)} = ${so(D)} ${u}`,.25],[`Kết quả: ${so(m)} ± ${so(D)} (${u})`,.25]]]]}}],
  t2:['VD',r=>{const [m,dm,V,dV]=r.pick([[200,2,80,2],[270,2.7,100,2],[156,1.56,20,.4],[89,.89,10,.3]]),D=m/V,k=dm/m+dV/V;return{d:`Để xác định khối lượng riêng của một vật, học sinh đo được khối lượng ${M_} = ${m} ± ${so(dm)} (g) và thể tích ${Vt_} = ${V} ± ${so(dV)} (cm³). Khối lượng riêng ${RO} = ${M_}/${Vt_}.`,p:[
    ['Tính giá trị trung bình và sai số tỉ đối của khối lượng riêng.',[[`ρ = ${m}/${V} = ${so(D)} g/cm³`,.25],[`δρ = ${so(dm)}/${m} + ${so(dV)}/${V} = ${so(lam(k*100,2))}%`,.25]]],
    ['Tính sai số tuyệt đối (làm tròn đến hàng phần trăm) và viết kết quả.',[[`Δρ = ${so(lam(k*100,2))}%·${so(D)} ≈ ${so(lam(k*D,2))} g/cm³`,.25],[`ρ = ${so(D)} ± ${so(lam(k*D,2))} (g/cm³)`,.25]]]]}}]
});

/* ---------------- Bài 4. Độ dịch chuyển và quãng đường đi được ---------------- */
const PYT=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[9,12,15],[12,9,15],[8,15,17],[15,8,17]];
LT(4,'dd','NB','độ dịch chuyển và quãng đường đi được',[
  ['Độ dịch chuyển là đại lượng vectơ, cho biết độ dài và hướng của sự thay đổi vị trí của vật.','Độ dịch chuyển là đại lượng vô hướng, chỉ cho biết độ dài đường đi của vật.','Độ dài đường đi là quãng đường đi được, một đại lượng vô hướng.'],
  ['Quãng đường đi được là đại lượng vô hướng, không âm.','Quãng đường đi được là đại lượng vectơ, có hướng.','Quãng đường chỉ có độ lớn.'],
  ['Khi vật chuyển động thẳng, không đổi chiều thì độ lớn của độ dịch chuyển bằng quãng đường đi được.','Khi vật chuyển động thẳng, đổi chiều thì độ lớn của độ dịch chuyển bằng quãng đường đi được.','Chỉ bằng nhau khi vật đi thẳng và không đổi chiều.'],
  ['Khi vật trở về vị trí ban đầu thì độ dịch chuyển bằng 0.','Khi vật trở về vị trí ban đầu thì quãng đường đi được bằng 0.','Vị trí cuối trùng vị trí đầu nên độ dịch chuyển bằng 0, còn quãng đường khác 0.'],
  ['Độ lớn của độ dịch chuyển không lớn hơn quãng đường đi được.','Độ lớn của độ dịch chuyển luôn lớn hơn quãng đường đi được.','Đoạn thẳng nối hai điểm là đường ngắn nhất.'],
  ['Độ dịch chuyển có thể nhận giá trị âm, dương hoặc bằng 0 khi vật chuyển động trên trục toạ độ.','Độ dịch chuyển trên trục toạ độ chỉ có thể nhận giá trị dương.','Dấu của độ dịch chuyển cho biết chiều so với chiều dương đã chọn.']]);
LT(4,'vt','NB','vị trí của vật và hệ quy chiếu',[
  ['Hệ quy chiếu gồm hệ toạ độ gắn với vật mốc, gốc thời gian và đồng hồ.','Hệ quy chiếu chỉ gồm một vật mốc.','Cần có cả hệ toạ độ, gốc thời gian và đồng hồ.'],
  ['Một vật được coi là chất điểm nếu kích thước của nó rất nhỏ so với độ dài đường đi.','Một vật được coi là chất điểm nếu khối lượng của nó rất nhỏ.','Chất điểm xét theo kích thước so với đường đi, không theo khối lượng.'],
  ['Muốn xác định vị trí của vật phải chọn vật làm mốc.','Vị trí của vật có thể xác định mà không cần vật làm mốc.','Vị trí luôn được xác định so với một vật mốc.'],
  ['Thời điểm phụ thuộc vào cách chọn gốc thời gian.','Khoảng thời gian phụ thuộc vào cách chọn gốc thời gian.','Đổi gốc thời gian thì thời điểm đổi, còn khoảng thời gian không đổi.'],
  ['Khi tính quãng đường từ Hà Nội đến Vinh, ô tô có thể coi là chất điểm.','Khi ô tô đi vào chỗ đỗ xe chật, ô tô có thể coi là chất điểm.','Trong chỗ đỗ xe, kích thước ô tô đáng kể so với quãng đường di chuyển.'],
  ['Toạ độ của vật trên trục có thể âm, dương hoặc bằng 0.','Toạ độ của vật trên trục luôn dương.','Dấu của toạ độ tuỳ vị trí của vật so với gốc và chiều dương.']]);
HD(4,{
  bang:['NB','Độ lớn của độ dịch chuyển và quãng đường đi được bằng nhau khi vật','chuyển động thẳng và không đổi chiều.',['chuyển động tròn.','chuyển động thẳng và đổi chiều một lần.','chuyển động trên đường cong bất kì.'],'Khi đi thẳng, không đổi chiều, đường đi trùng với đoạn thẳng nối vị trí đầu và cuối.'],
  cd:['TH','Trong trường hợp nào sau đây <b>không</b> thể coi vật là chất điểm?','Trái Đất khi xét sự quay quanh trục của nó.',['Trái Đất khi xét chuyển động quanh Mặt Trời.','Máy bay khi bay từ Hà Nội đến Thành phố Hồ Chí Minh.','Viên đạn khi bay hàng trăm mét tới bia.'],'Khi quay quanh trục, các điểm khác nhau của Trái Đất chuyển động khác nhau nên không coi là chất điểm được.'],
  vong:['TH','Một vận động viên chạy đúng một vòng sân rồi về vị trí xuất phát. Khi đó','độ dịch chuyển bằng 0, quãng đường khác 0.',['độ dịch chuyển khác 0, quãng đường bằng 0.','độ dịch chuyển và quãng đường đều bằng 0.','độ dịch chuyển bằng quãng đường và khác 0.'],'Vị trí cuối trùng với vị trí đầu nên d = 0; quãng đường bằng chu vi sân.'],
  huong:['NB','Đại lượng nào sau đây cho biết cả khoảng cách và hướng giữa vị trí đầu và vị trí cuối của vật?','Độ dịch chuyển.',['Quãng đường đi được.','Tốc độ.','Thời gian chuyển động.','Khối lượng.'],'Độ dịch chuyển là đại lượng vectơ nối vị trí đầu với vị trí cuối.']
});
const NG4=['Một người','Một học sinh','Một xe đạp','Một xe máy','Một người giao hàng'];
BT(4,{
  qd:['NB',r=>{const a=r.int(3,20)*10,b=r.int(1,9)*10,k=a>b?[a,b]:[b,a+10];return{d:`Một học sinh đi thẳng ${k[0]} m theo hướng Đông rồi quay lại đi ${k[1]} m theo hướng Tây.`,h:'quãng đường học sinh đã đi',a:k[0]+k[1],u:'m',w:[k[0]-k[1]||k[0],k[0],k[1]],s:`s = ${k[0]} + ${k[1]} = ${k[0]+k[1]} m.`}}],
  dc:['TH',r=>{const [a,b]=r.pick(tich([80,100,120,150,200,250],[20,30,50,60,70,90]).filter(([a,b])=>a!==2*b&&a>b));return{d:`${r.pick(['Một học sinh','Một người'])} đi thẳng ${a} m theo hướng Bắc rồi quay lại đi ${b} m theo hướng Nam.`,h:'độ lớn của độ dịch chuyển',a:a-b,u:'m',w:[a+b,a,b],s:`Hai đoạn đường ngược chiều nên d = ${a} − ${b} = ${a-b} m (theo hướng Bắc).`}}],
  vg:['TH',r=>{const [a,b,c]=r.pick(PYT),[u,k]=r.pick([['km',1],['m',10],['m',100]]);return{d:`${r.pick(NG4)} đi ${so(a*k)} ${u} theo hướng ${r.pick(['Đông','Tây'])} rồi rẽ sang đi ${so(b*k)} ${u} theo hướng ${r.pick(['Bắc','Nam'])}.`,h:'độ lớn của độ dịch chuyển',a:c*k,u,w:[(a+b)*k,Math.abs(a-b)*k,Math.max(a,b)*k],s:`Hai đoạn vuông góc nên d = √(${so(a*k)}² + ${so(b*k)}²) = ${so(c*k)} ${u}.`}}],
  hieu:['VD',r=>{const [a,b,c]=r.pick(PYT),k=r.pick([10,20,5]);return{d:`Từ góc A của một mảnh vườn hình chữ nhật dài ${Math.max(a,b)*k} m, rộng ${Math.min(a,b)*k} m, một người đi dọc theo hai cạnh liên tiếp đến góc C đối diện.`,h:'hiệu giữa quãng đường và độ lớn độ dịch chuyển của người đó',a:(a+b-c)*k,u:'m',w:[c*k,(a+b)*k,Math.abs(a-b)*k],s:`s = ${so(a*k)} + ${so(b*k)} = ${so((a+b)*k)} m; d = AC = √(${so(a*k)}² + ${so(b*k)}²) = ${so(c*k)} m. Hiệu: ${so((a+b-c)*k)} m.`}}],
  ho:['TH',r=>{const L=r.pick([25,50]),n=r.pick([3,5,7,2,4,6]),d=n%2?L:0;return{d:`Một người bơi dọc theo bể bơi dài ${L} m, bơi được ${n} lượt (mỗi lượt là một chiều dài bể).`,h:'hiệu giữa quãng đường bơi và độ lớn độ dịch chuyển',a:n*L-d,u:'m',w:[n*L===n*L-d?(n-1)*L:n*L,L,(n+1)*L],s:`s = ${n}·${L} = ${n*L} m. ${n%2?`Sau ${n} lượt (số lẻ), người đó ở đầu bể bên kia: d = ${L} m`:`Sau ${n} lượt (số chẵn), người đó về chỗ cũ: d = 0`}. Hiệu: ${n*L-d} m.`}}],
  ba:['VD',r=>{const [a,b,c]=r.pick(PYT.filter(x=>x[0]!==x[1])),e=r.pick([2,3,4,5]),k=100;return{d:`Một người đi ${so((a+e)*k)} m theo hướng Đông, sau đó đi ${so(b*k)} m theo hướng Bắc rồi đi ${so(e*k)} m theo hướng Tây.`,h:'độ lớn của độ dịch chuyển',a:c*k,u:'m',w:[(a+b+2*e)*k,(a+e)*k,(a+b)*k],s:`Theo hướng Đông: ${so((a+e)*k)} − ${so(e*k)} = ${so(a*k)} m; theo hướng Bắc: ${so(b*k)} m. d = √(${so(a*k)}² + ${so(b*k)}²) = ${so(c*k)} m.`}}],
  thang:['VDC',r=>{const [a,b,c]=r.pick([[30,40,50],[40,30,50],[12,16,20],[24,32,40],[9,12,15],[60,80,100]]),n=r.pick([3,4,5]);return{d:`Một thang máy đưa người lên cao ${b} m, sau đó người này đi dọc hành lang thẳng dài ${a} m, quay lại nửa hành lang rồi lại đi tới cuối hành lang.`,h:'độ lớn của độ dịch chuyển của người này so với lúc bắt đầu đi',a:c,u:'m',w:[a+b,2*a+b,b,a*2],s:`Vị trí cuối cách vị trí đầu ${a} m theo phương ngang và ${b} m theo phương thẳng đứng: d = √(${a}² + ${b}²) = ${c} m.`}}]
});
NX(4,{
  xe:['TH',r=>{const a=r.int(3,9),b=r.int(1,a-1);return{q:`Nhà của An, trường học và siêu thị nằm trên một đường thẳng theo thứ tự đó. Trường cách nhà ${b} km, siêu thị cách nhà ${a} km. An đi từ nhà đến siêu thị rồi quay lại trường. Chọn chiều dương từ nhà đến siêu thị. Quãng đường đi được và độ dịch chuyển của An lần lượt là`,a:`${2*a-b} km và ${b} km.`,w:[`${b} km và ${2*a-b} km.`,`${a} km và ${b} km.`,`${2*a-b} km và ${a} km.`,`${2*a+b} km và ${a+b} km.`],s:`s = ${a} + (${a} − ${b}) = ${2*a-b} km; vị trí cuối là trường nên d = ${b} km.`}}],
  dau:['TH',r=>{const x1=r.pick([-6,-4,-2,2,3,5,7]),x2=r.pick([-8,-5,-3,1,4,8,10].filter(x=>x!==x1&&x+x1!==0)),d=x2-x1;return{q:`Một vật chuyển động dọc theo trục Ox từ vị trí có toạ độ ${so(x1)} m đến vị trí có toạ độ ${so(x2)} m. Độ dịch chuyển của vật là`,a:`${so(d)} m.`,w:[`${so(-d)} m.`,`${so(x1+x2)} m.`,`${so(x2)} m.`,`${so(-x1-x2)} m.`],s:`d = x₂ − x₁ = ${so(x2)} − ${x1<0?`(${so(x1)})`:so(x1)} = ${so(d)} m.`}}]
});
DB(4,{
  d1:['TH',r=>{const [a,b,c]=r.pick(PYT),k=r.pick([10,20,100]);return{d:`Một người đi xe đạp từ A đi ${so(a*k)} m theo hướng Đông đến B, sau đó đi ${so(b*k)} m theo hướng Bắc đến C.`,i:[
    [`Quãng đường người đó đi được là ${so((a+b)*k)} m.`,`Quãng đường người đó đi được là ${so(c*k)} m.`,`s = AB + BC = ${so((a+b)*k)} m.`],
    [`Độ lớn của độ dịch chuyển là ${so(c*k)} m.`,`Độ lớn của độ dịch chuyển là ${so((a+b)*k)} m.`,`d = AC = √(${so(a*k)}² + ${so(b*k)}²) = ${so(c*k)} m.`],
    ['Vectơ độ dịch chuyển có gốc tại A và ngọn tại C.','Vectơ độ dịch chuyển có gốc tại C và ngọn tại A.','Vectơ độ dịch chuyển hướng từ vị trí đầu đến vị trí cuối.'],
    ['Nếu người đó đi thẳng từ C về A thì độ dịch chuyển trong cả chuyến đi bằng 0.',`Nếu người đó đi thẳng từ C về A thì quãng đường trong cả chuyến đi bằng 0.`,`Về lại A thì d = 0, còn quãng đường là ${so((a+b+c)*k)} m.`]]}}],
  d2:['TH',r=>{const a=r.int(5,9)*100,b=r.int(1,4)*100;return{d:`Trên một đường thẳng, một học sinh đi từ nhà đến hiệu sách cách nhà ${a} m rồi quay lại quán nước cách hiệu sách ${b} m. Chọn chiều dương từ nhà đến hiệu sách.`,i:[
    [`Khi đến hiệu sách, độ dịch chuyển của học sinh là ${a} m.`,`Khi đến hiệu sách, độ dịch chuyển của học sinh là −${a} m.`,'Đi theo chiều dương nên độ dịch chuyển dương.'],
    [`Quãng đường đi trong cả quá trình là ${so(a+b)} m.`,`Quãng đường đi trong cả quá trình là ${so(a-b)} m.`,`s = ${a} + ${b} = ${so(a+b)} m.`],
    [`Độ dịch chuyển trong cả quá trình là ${a-b} m.`,`Độ dịch chuyển trong cả quá trình là ${so(a+b)} m.`,`d = ${a} − ${b} = ${a-b} m.`],
    [`Độ dịch chuyển khi đi từ hiệu sách đến quán nước là −${b} m.`,`Độ dịch chuyển khi đi từ hiệu sách đến quán nước là ${b} m.`,'Đi ngược chiều dương nên độ dịch chuyển âm.']]}}]
});
TA(4,{
  t1:['TH',r=>{const [a,b,c]=r.pick(PYT),k=r.pick([1,2]);return{d:`Một xe máy đi ${a*k} km theo hướng Đông rồi rẽ sang đi ${b*k} km theo hướng Nam.`,p:[
    ['Tính quãng đường đi được của xe.',[['Quãng đường bằng tổng độ dài hai đoạn đường',.25],[`s = ${a*k} + ${b*k} = ${(a+b)*k} km`,.25]]],
    ['Tính độ lớn của độ dịch chuyển của xe.',[['Hai độ dịch chuyển thành phần vuông góc với nhau',.25],[`d = √(${a*k}² + ${b*k}²) = ${c*k} km`,.25]]]]}}],
  t2:['VD',r=>{const x=r.pick([[1200,800],[900,300],[1500,600],[2000,500]]);return{d:`Trên một con đường thẳng, trường học cách nhà bạn Bình ${so(x[0])} m, hiệu sách ở giữa nhà và trường, cách nhà ${x[1]} m. Bình đi từ nhà đến trường, quay lại hiệu sách rồi về nhà.`,p:[
    ['Tính quãng đường và độ lớn độ dịch chuyển của Bình khi đi từ nhà đến trường rồi quay lại hiệu sách.',[[`s = ${so(x[0])} + (${so(x[0])} − ${x[1]}) = ${so(2*x[0]-x[1])} m`,.25],[`d = ${x[1]} m`,.25]]],
    ['Tính quãng đường và độ dịch chuyển của Bình trong cả chuyến đi.',[[`s = 2·${so(x[0])} = ${so(2*x[0])} m`,.25],['Bình về lại nhà nên d = 0',.25]]]]}}]
});

/* ---------------- Bài 5. Tốc độ và vận tốc ---------------- */
LT(5,'tv','NB','tốc độ và vận tốc',[
  ['Tốc độ trung bình bằng quãng đường đi được chia cho thời gian đi quãng đường đó.','Tốc độ trung bình bằng độ dịch chuyển chia cho thời gian dịch chuyển.','Độ dịch chuyển chia cho thời gian là vận tốc trung bình.'],
  ['Vận tốc là đại lượng vectơ, cho biết cả hướng và độ nhanh chậm của chuyển động.','Vận tốc là đại lượng vô hướng, chỉ cho biết độ nhanh chậm của chuyển động.','Đại lượng vô hướng cho biết độ nhanh chậm là tốc độ.'],
  ['Tốc độ tức thời là tốc độ tại một thời điểm xác định.','Tốc độ tức thời là tốc độ tính trên cả quãng đường dài.','Tốc độ trên cả quãng đường là tốc độ trung bình.'],
  ['Số chỉ của tốc kế trên xe máy là tốc độ tức thời.','Số chỉ của tốc kế trên xe máy là vận tốc trung bình.','Tốc kế cho biết tốc độ tại thời điểm đang xét, không cho biết hướng.'],
  ['Khi vật chuyển động thẳng không đổi chiều thì độ lớn vận tốc trung bình bằng tốc độ trung bình.','Khi vật chuyển động thẳng có đổi chiều thì độ lớn vận tốc trung bình bằng tốc độ trung bình.','Khi không đổi chiều, độ lớn độ dịch chuyển bằng quãng đường.'],
  ['Đơn vị của tốc độ trong hệ SI là m/s.','Đơn vị của tốc độ trong hệ SI là km/h.','km/h không phải đơn vị trong hệ SI; 1 m/s = 3,6 km/h.']]);
LT(5,'td','TH','vận tốc trong các hệ quy chiếu khác nhau',[
  ['Vận tốc của một vật phụ thuộc vào hệ quy chiếu.','Vận tốc của một vật như nhau trong mọi hệ quy chiếu.','Người ngồi trên xe đứng yên so với xe nhưng chuyển động so với đường.'],
  ['Vận tốc tổng hợp bằng tổng vectơ của các vận tốc thành phần.','Vận tốc tổng hợp luôn bằng tổng độ lớn của các vận tốc thành phần.','Chỉ khi hai vận tốc cùng hướng thì mới cộng độ lớn.'],
  ['Thuyền chạy xuôi dòng có tốc độ so với bờ lớn hơn tốc độ so với nước.','Thuyền chạy xuôi dòng có tốc độ so với bờ nhỏ hơn tốc độ so với nước.','Xuôi dòng: hai vận tốc cùng hướng nên cộng lại.'],
  ['Thuyền chạy ngược dòng có tốc độ so với bờ nhỏ hơn tốc độ so với nước.','Thuyền chạy ngược dòng có tốc độ so với bờ bằng tổng tốc độ của thuyền và của dòng nước.','Ngược dòng: hai vận tốc ngược hướng nên trừ nhau.'],
  ['Nếu hai vận tốc thành phần vuông góc thì độ lớn vận tốc tổng hợp tính theo định lí Pythagore.','Nếu hai vận tốc thành phần vuông góc thì độ lớn vận tốc tổng hợp bằng hiệu hai độ lớn.','v² = v₁² + v₂².'],
  ['Hai xe chạy song song, cùng chiều, cùng tốc độ thì đứng yên so với nhau.','Hai xe chạy song song, cùng chiều, cùng tốc độ thì chuyển động nhanh so với nhau.','Vận tốc tương đối của hai xe bằng 0.']]);
HD(5,{
  ctv:['NB','Vận tốc trung bình của vật được tính bằng công thức',`${vt('v')} = ${fr(vt('d'),t_)}.`,[`${vt('v')} = ${fr(s_,t_)}.`,`${vt('v')} = ${vt('d')}·${t_}.`,`${vt('v')} = ${fr(t_,vt('d'))}.`],'Vận tốc trung bình là thương số của độ dịch chuyển và thời gian dịch chuyển.'],
  camera:['TH','Biển báo giao thông ghi 60 km/h trên đường quy định giá trị tối đa của','tốc độ tức thời.',['tốc độ trung bình trong cả chuyến đi.','vận tốc trung bình trong cả chuyến đi.','quãng đường đi trong một giờ.'],'Tại mọi thời điểm, tốc độ của xe không được vượt quá giá trị ghi trên biển.'],
  khac:['TH','Tốc độ trung bình khác độ lớn vận tốc trung bình trong trường hợp nào sau đây?','Vận động viên bơi hết một chiều bể rồi bơi quay lại giữa bể.',['Ô tô chạy thẳng từ A đến B, không quay lại.','Viên bi lăn thẳng từ đỉnh đến chân máng.','Thang máy đi thẳng từ tầng 1 lên tầng 5.'],'Khi có đổi chiều, quãng đường lớn hơn độ lớn của độ dịch chuyển.'],
  dt:['NB','Phát biểu “xe chạy 40 km/h theo hướng Đông” cho biết','vận tốc của xe.',['tốc độ của xe, không cho biết hướng.','độ dịch chuyển của xe.','quãng đường xe đã đi.'],'Có cả độ lớn và hướng nên đó là vận tốc.']
});
const STB=tich([20,30,40,50,60],[20,30,40,60,80,120]).filter(([a,b])=>a!==b).map(([a,b])=>[a,b,2*a*b/(a+b)]);
BT(5,{
  tb:['NB',r=>{const [s,t]=r.pick(tich([100,150,200,240,300,400,600],[20,25,40,50,60,75,80,120]).filter(([s,t])=>tk(s/t)&&s/t>=1.5&&s/t<=8));return{d:`Một học sinh chạy ${s} m trong ${t} s.`,h:'tốc độ trung bình của học sinh',a:s/t,u:MS,w:[t/s*10,s/t*3.6,s/t/2,s/t+1],s:`v = s/t = ${s}/${t} = ${so(s/t)} m/s.`}}],
  doi:['NB',r=>{const v=r.pick([5,10,12,15,20,25,30,2.5,7.5,1.5]);return{d:`Một vật chuyển động với tốc độ ${so(v)} ${MS}.`,h:`giá trị của tốc độ này tính theo đơn vị ${KMH}`,a:v*3.6,u:KMH,w:[v/3.6,v*6,v*36,v*3],s:`1 m/s = 3,6 km/h nên ${so(v)} m/s = ${so(v*3.6)} km/h.`}}],
  vv:['TH',r=>{const [a,b,t]=r.pick(tich([60,80,100,120,150,200],[20,30,40,50,60],[10,20,25,40,50]).filter(([a,b,t])=>a>b&&tk((a-b)/t)&&(a+b)/t<=8&&(a-b)/t>=.4));return{d:`Một người chạy thẳng ${a} m theo hướng Bắc rồi quay lại chạy ${b} m theo hướng Nam, tổng thời gian là ${t} s.`,h:'độ lớn vận tốc trung bình của người đó',a:(a-b)/t,u:MS,w:[(a+b)/t,a/t,b/t],s:`d = ${a} − ${b} = ${a-b} m; v = d/t = ${a-b}/${t} = ${so((a-b)/t)} m/s.`}}],
  nua:['VD',r=>{const [a,b,v]=r.pick(STB.filter(x=>tk(x[2])));return{d:`Một xe đi nửa đầu quãng đường với tốc độ ${a} ${KMH} và nửa còn lại với tốc độ ${b} ${KMH}.`,h:'tốc độ trung bình của xe trên cả quãng đường',a:v,u:KMH,w:[(a+b)/2,a+b,Math.abs(a-b)],s:`Gọi quãng đường là 2s: t = s/${a} + s/${b}. v = 2s/t = 2·${a}·${b}/(${a} + ${b}) = ${so(v)} km/h.`}}],
  nuatg:['TH',r=>{const [a,b]=r.pick(tich([20,30,40,50,60],[36,45,48,54,70,80]).filter(([a,b])=>a!==b));return{d:`Một xe đi nửa đầu thời gian với tốc độ ${a} ${KMH} và nửa thời gian còn lại với tốc độ ${b} ${KMH}.`,h:'tốc độ trung bình của xe',a:(a+b)/2,u:KMH,w:[+(2*a*b/(a+b)).toPrecision(3),a+b,Math.abs(a-b)],s:`s = ${a}·t/2 + ${b}·t/2 nên v = (${a} + ${b})/2 = ${so((a+b)/2)} km/h.`}}],
  xuoi:['TH',r=>{const [v,u,x]=r.pick(tich([12,15,18,20,24,30],[2,3,4,5,6],[1,-1]));return{d:`Một ca nô chạy ${x>0?'xuôi':'ngược'} dòng sông. Tốc độ của ca nô so với nước là ${v} ${KMH}, tốc độ của nước so với bờ là ${u} ${KMH}.`,h:'tốc độ của ca nô so với bờ',a:v+x*u,u:KMH,w:[v-x*u,v,u*v/2],s:`${x>0?'Xuôi dòng, hai vận tốc cùng hướng':'Ngược dòng, hai vận tốc ngược hướng'}: ${v} ${x>0?'+':'−'} ${u} = ${v+x*u} km/h.`}}],
  ngang:['VD',r=>{const [a,b,c]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[1.5,2,2.5],[2,1.5,2.5],[.9,1.2,1.5],[1.2,.9,1.5]]);return{d:`Một người bơi vuông góc với dòng nước với tốc độ ${so(a)} ${KMH} so với nước. Nước chảy với tốc độ ${so(b)} ${KMH} so với bờ.`,h:'tốc độ của người đó so với bờ',a:c,u:KMH,w:[a+b,Math.abs(a-b),a*b],s:`v = √(${so(a)}² + ${so(b)}²) = ${so(c)} km/h.`}}],
  denh:['VDC',r=>{const [s,t1,t2]=r.pick(tich([24,30,36,40,48,60],[1,1.5,2,1.2],[2,3,4,2.5]).filter(([s,a,b])=>b>a&&tk((s/a-s/b)/2,(s/a+s/b)/2)));const x=s/t1,y=s/t2;return{d:`Một ca nô chạy xuôi dòng từ A đến B cách nhau ${s} km mất ${so(t1)} giờ, chạy ngược dòng từ B về A mất ${so(t2)} giờ. Tốc độ của ca nô so với nước và tốc độ dòng nước không đổi.`,h:'tốc độ của dòng nước so với bờ',a:(x-y)/2,u:KMH,w:[(x+y)/2,x-y,x+y],s:`v + u = ${s}/${so(t1)} = ${so(x)} km/h; v − u = ${s}/${so(t2)} = ${so(y)} km/h. u = (${so(x)} − ${so(y)})/2 = ${so((x-y)/2)} km/h.`}}]
});
NX(5,{
  hai:['TH',r=>{const [s,t,d]=r.pick([[400,80,0],[800,200,0],[400,100,0],[1200,300,0]]);return{q:`Một vận động viên chạy đúng ${s===400?'1':s===800?'2':'3'} vòng sân dài 400 m rồi về chỗ xuất phát, hết ${t} s. Tốc độ trung bình và độ lớn vận tốc trung bình của vận động viên lần lượt là`,a:`${so(s/t)} m/s và 0 m/s.`,w:[`0 m/s và ${so(s/t)} m/s.`,`${so(s/t)} m/s và ${so(s/t)} m/s.`,`${so(s/t*2)} m/s và 0 m/s.`],s:`Tốc độ trung bình: ${so(s)}/${t} = ${so(s/t)} m/s; độ dịch chuyển bằng 0 nên vận tốc trung bình bằng 0.`}}],
  tau:['TH',r=>{const [T,p]=r.pick(tich([10,12,15,20],[1,1.5,2])),x=r.pick([1,-1]);return{q:`Tàu hoả chạy thẳng với tốc độ ${T} m/s so với mặt đất. Một hành khách đi dọc toa tàu ${x>0?'về phía đầu tàu':'về phía cuối tàu'} với tốc độ ${so(p)} m/s so với tàu. Tốc độ của hành khách so với mặt đất là`,a:`${so(T+x*p)} m/s.`,w:[`${so(T-x*p)} m/s.`,`${T} m/s.`,`${so(p)} m/s.`],s:`${x>0?'Hai vận tốc cùng hướng':'Hai vận tốc ngược hướng'}: ${T} ${x>0?'+':'−'} ${so(p)} = ${so(T+x*p)} m/s.`}}]
});
DB(5,{
  d1:['TH',r=>{const [a,b,t]=r.pick([[100,40,20],[120,80,25],[90,30,30],[150,50,40]]);return{d:`Một người chạy trên đường thẳng từ A đến B cách nhau ${a} m, rồi quay lại C cách B ${b} m. Tổng thời gian là ${t} s.`,i:[
    [`Quãng đường người đó chạy là ${a+b} m.`,`Quãng đường người đó chạy là ${a-b} m.`,`s = ${a} + ${b} = ${a+b} m.`],
    [`Tốc độ trung bình là ${so((a+b)/t)} m/s.`,`Tốc độ trung bình là ${so((a-b)/t)} m/s.`,`${a+b}/${t} = ${so((a+b)/t)} m/s.`],
    [`Độ lớn vận tốc trung bình là ${so((a-b)/t)} m/s.`,`Độ lớn vận tốc trung bình là ${so((a+b)/t)} m/s.`,`d = ${a} − ${b} = ${a-b} m; v = ${a-b}/${t} = ${so((a-b)/t)} m/s.`],
    ['Vận tốc trung bình có hướng từ A đến B.','Vận tốc trung bình có hướng từ B đến A.','Vận tốc trung bình cùng hướng với độ dịch chuyển, từ A đến C, tức là theo hướng từ A đến B.']]}}],
  d2:['VD',r=>{const [v,u,b,k]=r.pick([[4,3,120,5],[6,8,300,10],[8,6,400,10],[3,4,150,5]]);return{d:`Một chiếc thuyền luôn hướng mũi vuông góc với bờ, chạy với tốc độ ${v} m/s so với nước để sang sông rộng ${b} m. Nước chảy với tốc độ ${u} m/s so với bờ.`,i:[
    [`Tốc độ của thuyền so với bờ là ${k} m/s.`,`Tốc độ của thuyền so với bờ là ${v+u} m/s.`,`√(${v}² + ${u}²) = ${k} m/s.`],
    [`Thời gian thuyền sang sông là ${so(b/v)} s.`,`Thời gian thuyền sang sông là ${so(b/k)} s.`,`Theo phương vuông góc với bờ: t = ${b}/${v} = ${so(b/v)} s.`],
    [`Khi sang tới bờ bên kia, thuyền bị trôi xuôi dòng ${so(b/v*u)} m.`,'Khi sang tới bờ bên kia, thuyền tới đúng điểm đối diện điểm xuất phát.',`Độ trôi: ${u}·${so(b/v)} = ${so(b/v*u)} m.`],
    ['Nếu nước chảy nhanh hơn thì thời gian sang sông không đổi.','Nếu nước chảy nhanh hơn thì thời gian sang sông tăng lên.','Vận tốc dòng nước song song với bờ, không ảnh hưởng tới chuyển động theo phương vuông góc với bờ.']]}}]
});
TA(5,{
  t1:['TH',r=>{const [a,b,t1,t2]=r.pick([[600,200,150,50],[900,300,200,100],[500,100,100,20],[800,400,160,80]]);return{d:`Một học sinh đi từ nhà đến trường cách nhà ${a} m trên đường thẳng hết ${t1} s, sau đó quay lại hiệu sách cách trường ${b} m hết ${t2} s.`,p:[
    ['Tính tốc độ trung bình trong cả quá trình.',[[`s = ${a} + ${b} = ${so(a+b)} m; t = ${t1+t2} s`,.25],[`Tốc độ trung bình: ${so(a+b)}/${t1+t2} = ${so((a+b)/(t1+t2))} m/s`,.25]]],
    ['Tính độ lớn vận tốc trung bình trong cả quá trình.',[[`d = ${a} − ${b} = ${a-b} m`,.25],[`Vận tốc trung bình: ${a-b}/${t1+t2} = ${so(lam((a-b)/(t1+t2),2))} m/s${gan((a-b)/(t1+t2),lam((a-b)/(t1+t2),2))?'':' (đã làm tròn)'}`,.25]]]]}}],
  t2:['VD',r=>{const [v,u,s]=r.pick([[18,2,40],[20,4,48],[15,3,36],[25,5,60]]);return{d:`Một ca nô chạy với tốc độ không đổi ${v} km/h so với nước, dòng nước chảy với tốc độ ${u} km/h so với bờ. Ca nô chạy xuôi dòng từ bến A đến bến B cách nhau ${s} km rồi quay ngay lại A.`,p:[
    ['Tính tốc độ của ca nô so với bờ khi xuôi dòng và khi ngược dòng.',[[`Xuôi dòng: ${v} + ${u} = ${v+u} km/h`,.25],[`Ngược dòng: ${v} − ${u} = ${v-u} km/h`,.25]]],
    ['Tính tổng thời gian cả đi và về.',[[`t = ${s}/${v+u} + ${s}/${v-u} = ${so(s/(v+u))} + ${so(s/(v-u))}`,.25],[`t = ${so(s/(v+u)+s/(v-u))} giờ`,.25]]]]}}]
});

/* ---------------- Bài 6. Thực hành: Đo tốc độ của vật chuyển động ---------------- */
LT(6,'dc','NB','dụng cụ đo tốc độ trong phòng thực hành',[
  ['Đồng hồ đo thời gian hiện số có thể đo đến phần nghìn giây.','Đồng hồ đo thời gian hiện số chỉ đo được đến từng giây.','Đồng hồ hiện số thường có độ chia nhỏ nhất 0,001 s.'],
  ['Cổng quang điện đóng vai trò như công tắc điều khiển đồng hồ đo thời gian.','Cổng quang điện dùng để đo khối lượng của vật.','Khi vật chắn tia sáng ở cổng quang, đồng hồ bắt đầu hoặc ngừng đo.'],
  ['Ở chế độ MODE A ↔ B, đồng hồ đo thời gian vật đi từ cổng quang A đến cổng quang B.','Ở chế độ MODE A ↔ B, đồng hồ đo thời gian vật chắn riêng cổng quang A.','Thời gian vật chắn một cổng đo bằng MODE A hoặc MODE B.'],
  ['Ở chế độ MODE A hoặc B, đồng hồ đo thời gian vật chắn cổng quang nối với ổ đó.','Ở chế độ MODE A hoặc B, đồng hồ đo tổng thời gian vật chuyển động trên máng.','MODE A đo thời gian vật chắn cổng A.'],
  ['Thời gian vật chắn cổng quang cùng với đường kính viên bi cho biết tốc độ tức thời.','Thời gian vật chắn cổng quang cùng với khoảng cách hai cổng cho biết tốc độ tức thời.','v = d/t với d là đường kính viên bi, t là thời gian chắn cổng.'],
  ['Trước mỗi lần đo cần nhấn nút RESET để đồng hồ về số 0.','Không cần đưa đồng hồ về số 0 trước mỗi lần đo.','Nếu không về 0, số đo bị cộng thêm giá trị cũ.']]);
LT(6,'pp','TH','cách đo tốc độ của vật chuyển động',[
  ['Dùng đồng hồ bấm giây thường mắc sai số do phản xạ của người bấm.','Dùng đồng hồ bấm giây không mắc sai số nào.','Người bấm luôn chậm một khoảng thời gian phản xạ.'],
  ['Tốc độ trung bình của viên bi trên đoạn AB bằng quãng đường AB chia cho thời gian đi từ A đến B.','Tốc độ trung bình của viên bi trên đoạn AB bằng đường kính viên bi chia cho thời gian đi từ A đến B.','Đường kính viên bi dùng để tính tốc độ tức thời.'],
  ['Súng bắn tốc độ của cảnh sát giao thông đo tốc độ tức thời của xe.','Súng bắn tốc độ của cảnh sát giao thông đo tốc độ trung bình của cả chuyến đi.','Phép đo diễn ra trong thời gian rất ngắn.'],
  ['Đo cùng một quãng đường nhiều lần giúp giảm sai số ngẫu nhiên của thời gian.','Đo cùng một quãng đường nhiều lần làm tăng sai số ngẫu nhiên của thời gian.','Lấy trung bình nhiều lần đo làm giảm sai số ngẫu nhiên.'],
  ['Đo quãng đường đủ dài giúp giảm sai số tỉ đối của phép đo tốc độ bằng đồng hồ bấm giây.','Nên đo quãng đường thật ngắn để giảm sai số tỉ đối của phép đo tốc độ bằng đồng hồ bấm giây.','Quãng đường dài thì thời gian lớn, sai số phản xạ chiếm tỉ lệ nhỏ.'],
  ['Phép đo tốc độ bằng thước và đồng hồ là phép đo gián tiếp.','Phép đo tốc độ bằng thước và đồng hồ là phép đo trực tiếp.','Tốc độ được tính qua s và t.']]);
HD(6,{
  dcu:['NB','Dụng cụ nào sau đây <b>không</b> cần dùng khi đo tốc độ của viên bi thép chuyển động trên máng nghiêng?','Lực kế.',['Đồng hồ đo thời gian hiện số.','Cổng quang điện.','Thước đo chiều dài.','Thước kẹp đo đường kính viên bi.'],'Chỉ cần đo chiều dài và thời gian.'],
  tthoi:['TH','Để đo tốc độ tức thời của viên bi khi qua cổng quang, cần biết','đường kính viên bi và thời gian viên bi chắn cổng quang.',['khối lượng viên bi và thời gian viên bi chắn cổng quang.','khoảng cách hai cổng quang và khối lượng viên bi.','chiều dài máng và góc nghiêng của máng.'],'v = d/t, trong đó d là đường kính viên bi.'],
  cbi:['TH','Cách nào sau đây làm phép đo tốc độ tức thời của viên bi tại một vị trí chính xác hơn?','Dùng vật chắn sáng có bề rộng nhỏ.',['Dùng vật chắn sáng có bề rộng lớn.','Đo thời gian đi hết cả máng.','Dùng đồng hồ có độ chia nhỏ nhất 1 s.'],'Bề rộng nhỏ thì thời gian chắn ngắn, tốc độ trung bình trong thời gian đó gần với tốc độ tức thời.'],
  uu:['TH','Ưu điểm của cách đo dùng cổng quang điện so với dùng đồng hồ bấm giây là','loại bỏ được sai số do phản xạ của người đo.',['không cần dùng thước đo chiều dài.','thiết bị rẻ tiền, dễ kiếm hơn.','đo được khối lượng của vật.'],'Cổng quang tự động đóng, ngắt đồng hồ.']
});
const KT6=tich([20,30,40,50,60],[.2,.25,.4,.5,.8,1.25]).filter(([s,t])=>tk(s/t/100)&&s/t<=250),DB6=tich([2,2.5,3,1.5],[.01,.02,.025,.03,.04,.05]).filter(([d,t])=>tk(d/100/t));
BT(6,{
  tb:['NB',r=>{const [s,t]=r.pick(KT6);return{d:`Hai cổng quang điện đặt cách nhau ${s} cm trên máng thẳng. Đồng hồ đo thời gian ở chế độ MODE A ↔ B chỉ ${so(t)} s khi viên bi đi qua hai cổng.`,h:'tốc độ trung bình của viên bi giữa hai cổng quang',a:s/t/100,u:MS,w:[s/t,s*t/100,s/t/10],s:`v = s/t = ${so(s/100)}/${so(t)} = ${so(s/t/100)} m/s.`}}],
  tt:['TH',r=>{const [d,t]=r.pick(DB6);return{d:`Viên bi thép có đường kính ${so(d)} cm chắn cổng quang điện trong thời gian ${so(t)} s.`,h:'tốc độ tức thời của viên bi khi qua cổng quang',a:d/100/t,u:MS,w:[d/t,d*t,d/t/10],s:`v = d/t = ${so(d/100)}/${so(t)} = ${so(d/100/t)} m/s.`}}],
  tbba:['TH',r=>{const [s,m,d]=r.pick([[50,.4,.003],[60,.5,.003],[40,.32,.006],[45,.36,.006],[75,.6,.009],[30,.25,.003]]),L=r.shuffle([m-d,m,m+d]).map(x=>lam(x,3));return{d:`Ba lần đo thời gian viên bi đi quãng đường ${s} cm giữa hai cổng quang điện được ghi trong bảng.${tableHTML(['Lần đo','1','2','3'],[[`${t_} (s)`,...L.map(so)]])}`,h:'tốc độ trung bình của viên bi',a:s/m/100,u:MS,w:[s*m/100,m/s*100,s/m/50],s:`Thời gian trung bình: (${L.map(so).join(' + ')})/3 = ${so(m)} s; v = ${so(s/100)}/${so(m)} = ${so(s/m/100)} m/s.`}}],
  sst:['TH',r=>{const [m,d]=r.pick([[.404,.003],[.512,.006],[.325,.003],[.618,.009]]),L=r.shuffle([m-d,m,m+d]).map(x=>lam(x,3)),a=lam(2*d/3*1000,3);return{d:`Ba lần đo thời gian viên bi đi giữa hai cổng quang điện cho kết quả ${L.map(so).join(' s; ')} s.`,h:'sai số ngẫu nhiên trung bình của phép đo thời gian (tính theo mili giây)',a,u:'ms',w:[d*1000,2*d*1000,a/4],s:`Thời gian trung bình ${so(m)} s; độ lệch của các lần đo: ${so(d*1000)} ms, 0, ${so(d*1000)} ms. Trung bình: ${so(2*d*1000)}/3 = ${so(a)} ms.`}}],
  px:['VD',r=>{const [s,t,p]=r.pick([[100,20,.2],[60,12,.3],[100,12.5,.25],[50,10,.2],[200,40,.2]]);return{d:`Một học sinh dùng đồng hồ bấm giây đo thời gian bạn chạy ${s} m được ${so(t)} s. Sai số của phép đo thời gian do phản xạ là ${so(p)} s, sai số của quãng đường không đáng kể.`,h:'sai số tỉ đối của tốc độ trung bình',a:p/t*100,u:'%',w:[p*100/2,p,p/s*100],s:`δv = δt = ${so(p)}/${so(t)}·100% = ${so(p/t*100)}%.`}}],
  ax:['VD',r=>{const [d,t1,t2]=r.pick([[2,.04,.02],[2,.05,.025],[3,.06,.03],[2.4,.04,.03],[1.5,.03,.02]]),a=d/100/t1,b=d/100/t2;return{d:`Viên bi có đường kính ${so(d)} cm lăn xuống máng nghiêng, lần lượt chắn hai cổng quang điện A, B trong ${so(t1)} s và ${so(t2)} s.`,h:'độ tăng tốc độ của viên bi từ A đến B',a:lam(b-a,4),u:MS,w:[a,b,a+b],s:`v<sub>A</sub> = ${so(d/100)}/${so(t1)} = ${so(a)} m/s; v<sub>B</sub> = ${so(d/100)}/${so(t2)} = ${so(b)} m/s. Độ tăng: ${so(b-a)} m/s.`}}],
  buoc:['VDC',r=>{const [b,n,t]=r.pick([[60,50,20],[50,60,25],[70,40,20],[65,40,20],[60,80,40],[75,40,25]]);return{d:`Để ước lượng tốc độ đi bộ, một học sinh đo được mỗi bước chân dài trung bình ${b} cm và đếm được ${n} bước trong ${t} s.`,h:`tốc độ đi bộ trung bình của học sinh theo đơn vị ${KMH}`,a:lam(b*n/100/t*3.6,3),u:KMH,w:[b*n/100/t,b*n/100/t*7.2,b*n/100/t*2.5],s:`s = ${n}·${so(b/100)} = ${so(b*n/100)} m; v = ${so(b*n/100)}/${t} = ${so(b*n/100/t)} m/s = ${so(b*n/100/t*3.6)} km/h.`}}]
});
DB(6,{
  d1:['TH',r=>{const [s,t,d,tb]=r.pick([[50,.5,2,.016],[40,.4,2,.016],[60,.5,2.4,.016],[50,.4,3,.02]]);return{d:`Viên bi thép đường kính ${so(d)} cm lăn trên máng qua hai cổng quang điện A và B cách nhau ${s} cm. Thời gian viên bi đi từ A đến B là ${so(t)} s, thời gian viên bi chắn cổng B là ${so(tb)} s.`,i:[
    [`Tốc độ trung bình trên đoạn AB là ${so(s/100/t)} m/s.`,`Tốc độ trung bình trên đoạn AB là ${so(lam(d/100/tb,3))} m/s.`,`${so(s/100)}/${so(t)} = ${so(s/100/t)} m/s.`],
    [`Tốc độ tức thời của viên bi tại B là ${so(lam(d/100/tb,3))} m/s.`,`Tốc độ tức thời của viên bi tại B là ${so(s/100/t)} m/s.`,`${so(d/100)}/${so(tb)} = ${so(lam(d/100/tb,3))} m/s.`],
    ['Thời gian đi từ A đến B được đo ở chế độ MODE A ↔ B.','Thời gian đi từ A đến B được đo ở chế độ MODE B.','MODE B chỉ đo thời gian vật chắn cổng B.'],
    ['Trước lần đo tiếp theo cần nhấn RESET để đồng hồ về 0.','Trước lần đo tiếp theo không cần chỉnh lại đồng hồ.','Đồng hồ phải về 0 trước mỗi lần đo.']]}}],
  d2:['VD',r=>{const [s,m,d]=r.pick([[60,.5,.003],[50,.4,.003],[45,.3,.006]]),L=r.shuffle([m-d,m,m+d]).map(x=>lam(x,3)),v=s/100/m;return{d:`Một nhóm đo thời gian viên bi đi quãng đường ${s} cm. Kết quả ghi trong bảng.${tableHTML(['Lần đo','1','2','3'],[[`${t_} (s)`,...L.map(so)]])}`,i:[
    [`Thời gian trung bình là ${so(m)} s.`,`Thời gian trung bình là ${so(lam(m+d,3))} s.`,`(${L.map(so).join(' + ')})/3 = ${so(m)} s.`],
    [`Tốc độ trung bình của viên bi là ${so(v)} m/s.`,`Tốc độ trung bình của viên bi là ${so(lam(s/100*m,3))} m/s.`,`${so(s/100)}/${so(m)} = ${so(v)} m/s.`],
    [`Sai số ngẫu nhiên trung bình của thời gian là ${so(lam(2*d/3,3))} s.`,`Sai số ngẫu nhiên trung bình của thời gian là ${so(d)} s.`,`(${so(d)} + 0 + ${so(d)})/3 = ${so(lam(2*d/3,3))} s.`],
    ['Tốc độ được xác định bằng phép đo gián tiếp.','Tốc độ được đọc trực tiếp trên đồng hồ hiện số.','Đồng hồ chỉ đo thời gian; tốc độ tính theo v = s/t.']]}}]
});
TA(6,{
  t1:['TH',r=>{const [s,t,d,tb]=r.pick([[50,.5,2,.016],[60,.4,2,.01],[40,.32,3,.02]]);return{d:`Trong thí nghiệm đo tốc độ, viên bi đường kính ${so(d)} cm đi giữa hai cổng quang điện cách nhau ${s} cm trong ${so(t)} s và chắn cổng thứ hai trong ${so(tb)} s.`,p:[
    ['Tính tốc độ trung bình của viên bi giữa hai cổng quang.',[['Tốc độ trung bình: v = s/t',.25],[`v = ${so(s/100)}/${so(t)} = ${so(s/100/t)} m/s`,.25]]],
    ['Tính tốc độ tức thời của viên bi tại cổng thứ hai.',[['Tốc độ tức thời: v = d/t với d là đường kính viên bi',.25],[`v = ${so(d/100)}/${so(tb)} = ${so(lam(d/100/tb,3))} m/s`,.25]]]]}}],
  t2:['VD',r=>{const s=r.pick([20,30,50]);return{d:`Em hãy lập phương án đo tốc độ đi xe đạp trung bình của bạn trên sân trường, dùng thước dây và đồng hồ bấm giây.`,p:[
    ['Nêu các bước tiến hành.',[[`Dùng thước dây đo và đánh dấu quãng đường (ví dụ ${s} m)`,.25],['Bấm đồng hồ khi xe qua vạch đầu và vạch cuối, đo ít nhất ba lần, tính v = s/t',.25]]],
    ['Nêu nguyên nhân gây sai số chính và một cách khắc phục.',[['Sai số do phản xạ của người bấm đồng hồ',.25],['Tăng quãng đường đo, đo nhiều lần lấy trung bình hoặc dùng cổng quang điện',.25]]]]}}]
});

/* ---------------- Bài 7. Đồ thị độ dịch chuyển – thời gian ---------------- */
const dtD=(P,o)=>dtGap(P,'d (m)',o);
LT(7,'dt','NB','đồ thị độ dịch chuyển – thời gian của chuyển động thẳng',[
  ['Đồ thị độ dịch chuyển – thời gian của chuyển động thẳng đều là một đường thẳng.','Đồ thị độ dịch chuyển – thời gian của chuyển động thẳng đều là một đường cong.','d = vt với v không đổi nên đồ thị là đường thẳng.'],
  ['Độ dốc của đồ thị độ dịch chuyển – thời gian cho biết vận tốc của vật.','Độ dốc của đồ thị độ dịch chuyển – thời gian cho biết gia tốc của vật.','Độ dốc Δd/Δt chính là vận tốc.'],
  ['Đoạn đồ thị song song với trục thời gian cho biết vật đứng yên.','Đoạn đồ thị song song với trục thời gian cho biết vật chuyển động đều.','Độ dịch chuyển không đổi nên vật đứng yên.'],
  ['Đồ thị dốc xuống cho biết vật chuyển động ngược chiều dương.','Đồ thị dốc xuống cho biết vật chuyển động chậm dần theo chiều dương.','Độ dốc âm nghĩa là vận tốc âm.'],
  ['Đồ thị càng dốc thì tốc độ của vật càng lớn.','Đồ thị càng dốc thì tốc độ của vật càng nhỏ.','Độ lớn của độ dốc bằng tốc độ.'],
  ['Trong chuyển động thẳng đều, vật đi được những quãng đường bằng nhau trong những khoảng thời gian bằng nhau bất kì.','Trong chuyển động thẳng đều, quãng đường đi được trong mỗi giây tăng dần.','Tốc độ không đổi nên quãng đường trong mỗi giây như nhau.']]);
LT(7,'gn','TH','ý nghĩa của đồ thị độ dịch chuyển – thời gian',[
  ['Giao điểm của hai đồ thị cho biết thời điểm và vị trí hai vật gặp nhau, nếu hai vật xuất phát từ cùng một gốc.','Giao điểm của hai đồ thị cho biết thời điểm hai vật có cùng vận tốc.','Tại giao điểm, hai vật có cùng độ dịch chuyển tại cùng thời điểm.'],
  ['Đồ thị độ dịch chuyển – thời gian không phải là hình dạng quỹ đạo của vật.','Đồ thị độ dịch chuyển – thời gian là hình dạng quỹ đạo của vật.','Vật vẫn chuyển động trên đường thẳng dù đồ thị là đường gấp khúc.'],
  ['Khi đồ thị cắt trục thời gian, vật đang ở vị trí xuất phát.','Khi đồ thị cắt trục thời gian, vật có vận tốc bằng 0.','Trên trục thời gian có d = 0: vật ở vị trí xuất phát.'],
  ['Hai đồ thị song song ứng với hai vật có cùng vận tốc.','Hai đồ thị song song ứng với hai vật đi được quãng đường như nhau từ lúc xuất phát.','Song song nghĩa là cùng độ dốc, cùng vận tốc.'],
  ['Từ đồ thị có thể tính được độ dịch chuyển của vật trong một khoảng thời gian.','Từ đồ thị có thể đọc được khối lượng của vật.','Đồ thị cho biết d theo t.'],
  ['Đồ thị là đường cong cho biết vận tốc của vật thay đổi.','Đồ thị là đường cong cho biết vật chuyển động thẳng đều.','Độ dốc thay đổi nên vận tốc thay đổi.']]);
HD(7,{
  pt:['NB','Trong chuyển động thẳng đều với vận tốc <i>v</i>, độ dịch chuyển của vật sau thời gian <i>t</i> là',`${d_} = ${V_}${t_}.`,[`${d_} = ${fr(V_,t_)}.`,`${d_} = ${V_}${t_}${sup(2)}.`,`${d_} = ${fr(1,2)}${V_}${t_}.`,`${d_} = ${V_} + ${t_}.`],'Chuyển động thẳng đều: d = vt.'],
  doc:['NB','Độ dốc của đường thẳng trong đồ thị độ dịch chuyển – thời gian được tính bằng',`${fr('Δ'+d_,'Δ'+t_)}.`,[`${fr('Δ'+t_,'Δ'+d_)}.`,`Δ${d_}·Δ${t_}.`,`Δ${d_} + Δ${t_}.`],'Độ dốc Δd/Δt bằng vận tốc của vật.'],
  am:['TH','Vận tốc của vật tính từ đồ thị độ dịch chuyển – thời gian có giá trị âm. Điều này cho biết vật','chuyển động ngược chiều dương đã chọn.',['đang đứng yên.','chuyển động rất chậm.','chuyển động chậm dần theo chiều dương.'],'Dấu của vận tốc cho biết chiều chuyển động.']
});
/* [t1, d1, t2, t3]: đi đều tới d1, đứng yên, quay về d2 */
const GK7=[[2,10,4,6,0],[2,8,5,7,4],[4,20,6,10,0],[5,20,8,12,8],[3,12,5,7,6],[4,30,6,9,15],[5,40,8,12,20],[2,12,4,8,0],[4,24,7,10,12],[5,30,7,9,20]].map(([a,d,b,c,e])=>({P:[[0,0],[a,d],[b,d],[c,e]],a,d,b,c,e,v1:d/a,v3:(d-e)/(c-b)}));
const deG7=g=>`Đồ thị dưới biểu diễn độ dịch chuyển theo thời gian của một vật chuyển động thẳng.${dtD(g.P,{ten:['O′','A','B','C'].map((x,i)=>i?x:'')})}`;
BT(7,{
  v:['TH',r=>{const g=r.pick(GK7);return{d:deG7(g),h:`vận tốc của vật trong ${g.a} giây đầu`,a:g.v1,u:MS,w:[g.d,g.a/g.d*10,g.d/g.b,g.v1*2],s:`v = Δd/Δt = ${g.d}/${g.a} = ${so(g.v1)} m/s.`}}],
  nghi:['NB',r=>{const g=r.pick(GK7);return{d:deG7(g),h:'thời gian vật đứng yên',a:g.b-g.a,u:'s',w:[g.b,g.a,g.c-g.b===g.b-g.a?g.c:g.c-g.b],s:`Đoạn AB song song với trục thời gian, từ ${g.a} s đến ${g.b} s: vật đứng yên ${g.b-g.a} s.`}}],
  ve:['TH',r=>{const g=r.pick(GK7);return{d:deG7(g),h:'tốc độ của vật trong giai đoạn chuyển động ngược chiều dương',a:g.v3,u:MS,w:[g.v1===g.v3?g.v1*2:g.v1,g.d/g.c,g.e/g.c],s:`Đoạn BC: Δd = ${g.e} − ${g.d} = −${g.d-g.e} m trong ${g.c-g.b} s. Tốc độ: ${so(g.v3)} m/s.`}}],
  s:['TH',r=>{const g=r.pick(GK7);return{d:deG7(g),h:`quãng đường vật đi được trong ${g.c} giây`,a:2*g.d-g.e,u:'m',w:[g.e||g.d,g.d,2*g.d+g.e],s:`Đi ${g.d} m rồi quay lại ${g.d-g.e} m: s = ${2*g.d-g.e} m.`}}],
  vtb:['VD',r=>{const g=r.pick(GK7.filter(g=>tk((2*g.d-g.e)/g.c)));return{d:deG7(g),h:`tốc độ trung bình của vật trong ${g.c} giây`,a:(2*g.d-g.e)/g.c,u:MS,w:[g.e/g.c||g.d/g.c,g.v1,(g.v1+g.v3)/2],s:`s = ${g.d} + ${g.d-g.e} = ${2*g.d-g.e} m; tốc độ trung bình = ${2*g.d-g.e}/${g.c} = ${so((2*g.d-g.e)/g.c)} m/s.`}}],
  duoi:['VD',r=>{const [u,v,d]=r.pick(tich([2,3,4,5,6],[1,2,3,4],[20,30,40,60,80,100]).filter(([u,v,d])=>u>v&&tk(d/(u-v)))),t=d/(u-v);return{d:`Hai người chuyển động thẳng đều cùng chiều trên một đường thẳng. Lúc đầu người A ở sau người B ${d} m. Tốc độ của A là ${u} ${MS}, của B là ${v} ${MS}.`,h:'thời gian để A đuổi kịp B',a:t,u:'s',w:[d/(u+v),d/u,d/v],s:`${u}t = ${d} + ${v}t nên t = ${d}/(${u} − ${v}) = ${so(t)} s.`}}],
  gap:['VDC',r=>{const [s,a,b,t0]=r.pick(tich([60,90,100,120,150],[30,40,50],[20,30,40,60],[.5,1]).filter(([s,a,b,t0])=>s-a*t0>0&&tk((s-a*t0)/(a+b)*a+a*t0,(s-a*t0)/(a+b)))),t=(s-a*t0)/(a+b),x=a*(t+t0);return{d:`Hai điểm A và B cách nhau ${s} km. Lúc 7 giờ, một xe máy đi từ A về phía B với tốc độ ${a} ${KMH}. Lúc ${t0===1?'8 giờ':'7 giờ 30 phút'}, một ô tô đi từ B về phía A với tốc độ ${b} ${KMH}. Hai xe chuyển động thẳng đều.`,h:'khoảng cách từ A đến chỗ hai xe gặp nhau',a:x,u:'km',w:[s-x,a*t,s/(a+b)*a],s:`Khi ô tô xuất phát, xe máy đã đi ${so(a*t0)} km, hai xe cách nhau ${so(s-a*t0)} km. Thời gian đến lúc gặp: ${so(s-a*t0)}/(${a} + ${b}) = ${so(t)} giờ. Khoảng cách từ A: ${so(a*t0)} + ${a}·${so(t)} = ${so(x)} km.`}}]
});
NX(7,{
  doan:['TH',r=>{const g=r.pick(GK7),k=r.pick([0,1,2]),L=['chuyển động thẳng đều theo chiều dương.','đứng yên.','chuyển động thẳng đều ngược chiều dương.'];return{q:`${deG7(g)}Trong khoảng thời gian từ ${[0,g.a,g.b][k]} s đến ${[g.a,g.b,g.c][k]} s, vật`,a:L[k],w:[...L.filter((_,i)=>i!==k),'chuyển động nhanh dần theo chiều dương.'],s:`Đoạn đồ thị ${['dốc lên','nằm ngang','dốc xuống'][k]} nên vật ${L[k]}`}}],
  ss:['TH',r=>{const [a,b]=r.pick([[4,2],[5,2],[6,3],[3,1],[5,3]]),o=r.pick([0,1]);return{q:`Đồ thị độ dịch chuyển – thời gian của hai xe 1 và 2 như hình dưới.${dtQT({xm:5,ym:a*5,nx:'t',ny:'d',L:[{p:[[0,0],[4.6,a*4.6]],ten:o?'(1)':'(2)'},{p:[[0,0],[4.6,b*4.6]],ten:o?'(2)':'(1)'}]})}Kết luận nào sau đây đúng?`,a:`Xe ${o?1:2} chuyển động nhanh hơn xe ${o?2:1}.`,w:[`Xe ${o?2:1} chuyển động nhanh hơn xe ${o?1:2}.`,'Hai xe chuyển động với cùng vận tốc.','Hai xe chuyển động ngược chiều nhau.'],s:'Đồ thị dốc hơn ứng với vận tốc lớn hơn; cả hai đều dốc lên nên hai xe đi cùng chiều.'}}]
});
DB(7,{
  d1:['TH',r=>{const g=r.pick(GK7);return{d:deG7(g),i:[
    [`Trong ${g.a} giây đầu, vật có vận tốc ${so(g.v1)} m/s.`,`Trong ${g.a} giây đầu, vật có vận tốc ${so(g.d)} m/s.`,`v = ${g.d}/${g.a} = ${so(g.v1)} m/s.`],
    [`Từ ${g.a} s đến ${g.b} s, vật đứng yên.`,`Từ ${g.a} s đến ${g.b} s, vật chuyển động thẳng đều với tốc độ khác 0.`,'Đồ thị nằm ngang: độ dịch chuyển không đổi.'],
    [`Từ ${g.b} s đến ${g.c} s, vật chuyển động ngược chiều dương.`,`Từ ${g.b} s đến ${g.c} s, vật vẫn chuyển động theo chiều dương nhưng chậm dần.`,'Đồ thị dốc xuống: vận tốc âm.'],
    [`Quãng đường vật đi trong ${g.c} giây là ${2*g.d-g.e} m.`,`Quãng đường vật đi trong ${g.c} giây là ${g.d} m.`,`s = ${g.d} + ${g.d-g.e} = ${2*g.d-g.e} m.`]]}}],
  d2:['VD',r=>{const [u,v,d]=r.pick([[4,2,20],[5,3,30],[6,4,40],[5,2,30],[3,1,20]]),t=d/(u-v);return{d:`Hai xe đồ chơi A và B chuyển động thẳng đều cùng chiều trên một đường thẳng. Lúc ${t_} = 0, xe A ở vị trí O, xe B ở phía trước, cách O ${d} m. Tốc độ của A là ${u} m/s, của B là ${v} m/s.`,i:[
    ['Đồ thị vị trí theo thời gian của xe A dốc hơn của xe B.','Đồ thị vị trí theo thời gian của xe B dốc hơn của xe A.','Xe A nhanh hơn nên đồ thị dốc hơn.'],
    [`Mỗi giây, khoảng cách giữa hai xe giảm ${u-v} m.`,`Mỗi giây, khoảng cách giữa hai xe giảm ${u+v} m.`,`Hai xe cùng chiều: ${u} − ${v} = ${u-v} m/s.`],
    [`Xe A đuổi kịp xe B lúc ${so(t)} s.`,`Xe A đuổi kịp xe B lúc ${so(lam(d/u,2))} s.`,`t = ${d}/${u-v} = ${so(t)} s.`],
    [`Khi gặp nhau, hai xe cách O ${so(u*t)} m.`,`Khi gặp nhau, hai xe cách O ${so(v*t)} m.`,`${u}·${so(t)} = ${so(u*t)} m.`]]}}]
});
TA(7,{
  t1:['TH',r=>{const g=r.pick(GK7);return{d:deG7(g),p:[
    ['Mô tả chuyển động của vật trong từng giai đoạn.',[[`Từ 0 đến ${g.a} s vật chuyển động đều theo chiều dương; từ ${g.a} s đến ${g.b} s vật đứng yên`,.25],[`Từ ${g.b} s đến ${g.c} s vật chuyển động đều ngược chiều dương`,.25]]],
    ['Tính vận tốc của vật trong hai giai đoạn vật chuyển động.',[[`Giai đoạn đầu: v = ${g.d}/${g.a} = ${so(g.v1)} m/s`,.25],[`Giai đoạn cuối: v = (${g.e} − ${g.d})/(${g.c} − ${g.b}) = −${so(g.v3)} m/s`,.25]]]]}}],
  t2:['VD',r=>{const [s,a,b]=r.pick([[100,30,20],[120,40,20],[90,50,40],[150,60,40],[140,40,30]]),t=s/(a+b);return{d:`Hai xe xuất phát cùng lúc từ hai điểm A và B cách nhau ${s} km, đi ngược chiều để gặp nhau với tốc độ không đổi lần lượt ${a} km/h và ${b} km/h. Chọn gốc toạ độ tại A, chiều dương từ A đến B.`,p:[
    ['Viết biểu thức vị trí của mỗi xe theo thời gian.',[[`Xe đi từ A: x₁ = ${a}t (km)`,.25],[`Xe đi từ B: x₂ = ${s} − ${b}t (km)`,.25]]],
    ['Tính thời gian đến lúc hai xe gặp nhau và vị trí gặp nhau.',[[`${a}t = ${s} − ${b}t, t = ${so(t)} giờ`,.25],[`x = ${a}·${so(t)} = ${so(a*t)} km (cách A)`,.25]]]]}}]
});
