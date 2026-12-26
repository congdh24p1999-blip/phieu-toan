/* ================================================================
   Khoa học tự nhiên 6 (phần Sinh học) – Chương VII Đa dạng thế giới sống, Bài 25 – 33 (phân loại, vi khuẩn, virus, nguyên sinh vật, nấm), SGK Kết nối tri thức
   ================================================================ */
LY_G=6;
{
/* ---------------- Bài 25. Hệ thống phân loại sinh vật ---------------- */
KP(25,'pl','NB','phân loại sinh vật',[
  ['Loài là bậc phân loại cơ bản (thấp nhất).','Giới là bậc phân loại thấp nhất.','Các bậc từ thấp đến cao: loài, chi (giống), họ, bộ, lớp, ngành, giới.'],
  ['Phân loại giúp việc gọi tên, tìm kiếm và nghiên cứu sinh vật thuận lợi hơn.','Phân loại sinh vật chỉ dựa vào kích thước của chúng.','Phân loại dựa vào nhiều đặc điểm như cấu tạo, dinh dưỡng, môi trường sống…'],
  ['Theo Whittaker (1969), thế giới sinh vật được chia thành năm giới.','Theo Whittaker (1969), thế giới sinh vật được chia thành hai giới.','Năm giới: Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.'],
  ['Giới Khởi sinh gồm các sinh vật có tế bào nhân sơ.','Giới Khởi sinh gồm các sinh vật đa bào phức tạp.','Đại diện của giới Khởi sinh là vi khuẩn.'],
  ['Tên khoa học của loài được viết gồm tên chi (giống) đứng trước, tên loài đứng sau.','Tên khoa học của loài gồm tên ngành đứng trước, tên lớp đứng sau.','Ví dụ: <i>Apis cerana</i> có tên chi là <i>Apis</i>.'],
  ['Các sinh vật cùng loài có nhiều đặc điểm giống nhau hơn các sinh vật khác loài.','Các sinh vật khác giới giống nhau nhiều hơn các sinh vật cùng loài.','Bậc phân loại càng thấp thì sự giống nhau càng nhiều.']]);
BG(25,'gi',['NB','TH'],{a:'# thuộc giới nào sau đây?',b:'Sinh vật nào sau đây thuộc #?',c:'các giới sinh vật',p:'# thuộc @'},[
  ['Vi khuẩn lam','giới Khởi sinh'],['Trùng roi xanh','giới Nguyên sinh'],['Nấm hương','giới Nấm'],['Cây dương xỉ','giới Thực vật'],['Con ong mật','giới Động vật']]);
CH(25,{
  bac:['TH',[
    ['Sắp xếp các bậc phân loại từ thấp đến cao, thứ tự nào sau đây đúng?','loài → chi → họ → bộ → lớp → ngành → giới',['chi → loài → họ → bộ → lớp → ngành → giới','loài → họ → chi → bộ → ngành → lớp → giới','giới → ngành → lớp → bộ → họ → chi → loài'],'Loài là bậc thấp nhất, giới là bậc cao nhất.'],
    ['Bậc phân loại nằm ngay trên bậc họ là','bộ',['chi','lớp','ngành'],'Thứ tự: loài, chi, họ, bộ, lớp, ngành, giới.'],
    ['Bậc phân loại nằm ngay dưới bậc họ là','chi (giống)',['bộ','loài','lớp'],'Thứ tự: loài, chi, họ, bộ, lớp, ngành, giới.'],
    ['Trong các bậc phân loại sau, bậc nào chứa nhiều loài nhất?','ngành',['họ','bộ','chi'],'Bậc càng cao thì càng gồm nhiều loài.']]],
  ten:['VD',[
    ['Ong mật châu Á có tên khoa học <i>Apis cerana</i>. Tên chi (giống) của loài này là','<i>Apis</i>',['<i>cerana</i>','<i>Apis cerana</i>','ong mật'],'Từ đầu tiên là tên chi (giống), từ thứ hai là tên loài.'],
    ['Lúa có tên khoa học <i>Oryza sativa</i>. Trong tên này, từ <i>sativa</i> chỉ','tên loài',['tên chi (giống)','tên họ','tên bộ'],'Từ thứ hai là tên loài.'],
    ['Hai loài <i>Panthera tigris</i> (hổ) và <i>Panthera leo</i> (sư tử) có tên khoa học cho biết chúng','cùng chi (giống)',['cùng loài','khác ngành','khác giới'],'Hai tên có cùng từ đầu là <i>Panthera</i> nên cùng chi.']]]
});
CTL(25,{g5:['TH','Thế giới sinh vật được chia thành năm giới.',[
  ['Kể tên năm giới sinh vật.',[['Giới Khởi sinh, giới Nguyên sinh, giới Nấm.',.25],['Giới Thực vật, giới Động vật.',.25]]],
  ['Xếp các sinh vật sau vào các giới tương ứng: vi khuẩn lactic, nấm mốc, cây xoài, con chim sẻ.',[['Vi khuẩn lactic: giới Khởi sinh; nấm mốc: giới Nấm.',.25],['Cây xoài: giới Thực vật; con chim sẻ: giới Động vật.',.25]]]]]});
/* ---------------- Bài 26. Khoá lưỡng phân ---------------- */
KP(26,'kl','NB','khoá lưỡng phân',[
  ['Khoá lưỡng phân dùng để phân chia các sinh vật thành từng nhóm.','Khoá lưỡng phân dùng để đo kích thước sinh vật.','Đây là công cụ phân loại sinh vật.'],
  ['Nguyên tắc của khoá lưỡng phân là mỗi bước tách tập hợp thành hai nhóm có đặc điểm đối lập nhau.','Nguyên tắc của khoá lưỡng phân là mỗi bước tách tập hợp thành năm nhóm bất kì.','“Lưỡng phân” nghĩa là chia đôi.'],
  ['Khi xây dựng khoá lưỡng phân, cần tìm các đặc điểm đối lập của sinh vật.','Khi xây dựng khoá lưỡng phân, chỉ cần dựa vào tên gọi của sinh vật.','Ví dụ: có cánh – không có cánh.'],
  ['Thực hiện khoá lưỡng phân đến khi mỗi nhóm chỉ còn một sinh vật.','Khoá lưỡng phân luôn dừng lại sau bước đầu tiên.','Tiếp tục tách cho đến khi xác định được từng sinh vật.'],
  ['Các đặc điểm dùng trong khoá lưỡng phân thường là đặc điểm dễ quan sát như số chân, có hay không có cánh.','Khoá lưỡng phân chỉ dùng được cho thực vật.','Khoá dùng được cho mọi nhóm sinh vật.']]);
{
const KV=[['cá rô','sống dưới nước, có vây, không có chân'],['chuồn chuồn','có 2 đôi cánh, 3 đôi chân'],['nhện','không có cánh, có 4 đôi chân'],['chim sẻ','có 1 đôi cánh, 1 đôi chân'],['mèo','không có cánh, có 2 đôi chân'],['giun đất','sống trong đất, không có chân, không có vây']];
NX(26,{
  tra:['TH',r=>{const L=r.shuffle(KV),c=L[0];return{q:`Dùng khoá lưỡng phân để phân biệt ${L.slice(0,4).sort().map(x=>x[0]).join(', ')}. Con vật ${c[1]} là`,a:c[0]+'.',w:L.slice(1,4).map(x=>x[0]+'.'),s:`${hoa1(c[0])}: ${c[1]}.`}}],
  dd:['VD',r=>{const [A,B,a,w]=r.pick([['chuồn chuồn, chim sẻ','nhện, mèo','có cánh hay không có cánh',['sống dưới nước hay trên cạn','có chân hay không có chân','có vây hay không có vây']],['cá rô, giun đất','nhện, mèo','không có chân hay có chân',['có cánh hay không có cánh','có lông vũ hay không có lông vũ','biết bay hay không biết bay']],['cây rau muống, cây đậu','con mèo, con cá','là thực vật hay động vật',['có 2 chân hay 4 chân','có cánh hay không có cánh','sống về đêm hay ban ngày']]]);return{q:`Cặp đặc điểm nào sau đây dùng để tách các sinh vật thành hai nhóm: (${A}) và (${B})?`,a:hoa1(a)+'.',w:w.map(x=>hoa1(x)+'.'),s:`Hai nhóm khác nhau ở đặc điểm: ${a}.`}}]
});
}
BT(26,{buoc:['VD',r=>{const n=r.int(4,9);return{d:`Dùng khoá lưỡng phân để phân biệt ${n} loài sinh vật, mỗi bước tách một nhóm thành hai nhóm cho đến khi mỗi nhóm chỉ còn một loài.`,h:'tổng số lần tách cần thực hiện',a:n-1,u:'',w:[n,2*n,n+1],s:`Mỗi lần tách làm số nhóm tăng thêm 1. Từ 1 nhóm thành ${n} nhóm cần ${n} − 1 = ${n-1} lần tách.`}}]});
CTL(26,{xd:['VD','Cho các con vật: cá chép, chim bồ câu, con mèo, con giun đất.',[
  ['Nêu nguyên tắc xây dựng khoá lưỡng phân.',[['Từ tập hợp ban đầu, mỗi lần tách thành hai nhóm có đặc điểm đối lập nhau, cho đến khi mỗi nhóm chỉ còn một sinh vật.',.25]]],
  ['Xây dựng một khoá lưỡng phân để phân loại bốn con vật trên.',[['Bước 1: Có chân (chim bồ câu, mèo) – Không có chân (cá chép, giun đất).',.25],['Bước 2: Trong nhóm có chân: có cánh – chim bồ câu; không có cánh – mèo.',.25],['Bước 3: Trong nhóm không có chân: có vây – cá chép; không có vây – giun đất. (Chọn đặc điểm khác hợp lí vẫn cho điểm.)',.25]]]]]});
/* ---------------- Bài 27. Vi khuẩn ---------------- */
KP(27,'vk','NB','vi khuẩn',[
  ['Vi khuẩn có cấu tạo đơn giản, chỉ gồm một tế bào nhân sơ.','Vi khuẩn là cơ thể đa bào có tế bào nhân thực.','Vi khuẩn thuộc giới Khởi sinh.'],
  ['Vi khuẩn có nhiều hình dạng như hình que, hình xoắn, hình cầu.','Mọi vi khuẩn đều có hình cầu.','Ví dụ: trực khuẩn lị hình que, tụ cầu hình cầu.'],
  ['Vi khuẩn có ở khắp nơi: trong đất, nước, không khí và trong cơ thể sinh vật.','Vi khuẩn chỉ sống được trong cơ thể người.','Vi khuẩn phân bố rất rộng.'],
  ['Nhiều vi khuẩn có lợi, ví dụ vi khuẩn lactic dùng để làm sữa chua.','Mọi vi khuẩn đều gây bệnh cho người.','Chỉ một số vi khuẩn gây bệnh.'],
  ['Vi khuẩn phân giải xác sinh vật, góp phần làm sạch môi trường.','Vi khuẩn không có vai trò gì trong tự nhiên.','Vi khuẩn tham gia chu trình vật chất trong tự nhiên.'],
  ['Bệnh do vi khuẩn gây ra có thể điều trị bằng thuốc kháng sinh.','Bệnh do vi khuẩn gây ra chỉ có thể điều trị bằng vitamin.','Kháng sinh tiêu diệt hoặc kìm hãm vi khuẩn.'],
  ['Cần dùng thuốc kháng sinh đúng liều, đủ thời gian theo chỉ định của bác sĩ.','Khi thấy đỡ bệnh nên tự ngừng ngay thuốc kháng sinh.','Dùng sai cách dễ làm xuất hiện vi khuẩn kháng thuốc.']]);
PL(27,'bv',['NB','TH'],{n:'Bệnh',p:'do vi khuẩn gây ra',kp:'<b>không</b> do vi khuẩn gây ra',g:'Lao, tả, uốn ván, giang mai, phong là bệnh do vi khuẩn'},['bệnh lao phổi','bệnh tả','bệnh uốn ván','bệnh phong (hủi)'],['bệnh cúm','bệnh sởi','bệnh thuỷ đậu','bệnh sốt rét','bệnh sốt xuất huyết','bệnh hắc lào']);
CH(27,{
  vd:['TH',[
    ['Biện pháp nào sau đây giúp hạn chế vi khuẩn làm hỏng thực phẩm?','bảo quản thực phẩm trong tủ lạnh',['để thực phẩm nơi ẩm, ấm','mở nắp thức ăn suốt ngày','để thịt sống chung với rau sống'],'Nhiệt độ thấp làm vi khuẩn sinh sản chậm.'],
    ['Vì sao ăn thức ăn ôi thiu dễ bị đau bụng, tiêu chảy?','thức ăn ôi thiu chứa nhiều vi khuẩn có hại và độc tố của chúng',['thức ăn ôi thiu quá nhiều chất dinh dưỡng','thức ăn ôi thiu không còn vi khuẩn','thức ăn ôi thiu có nhiệt độ thấp'],'Vi khuẩn sinh sản nhanh trong thức ăn để lâu.'],
    ['Ứng dụng nào sau đây nhờ hoạt động của vi khuẩn có lợi?','muối dưa, làm sữa chua',['làm muối từ nước biển','sấy khô hoa quả','làm nước đá'],'Vi khuẩn lactic lên men tạo vị chua.'],
    ['Biện pháp nào sau đây <b>không</b> giúp phòng bệnh do vi khuẩn?','dùng chung khăn mặt, bàn chải đánh răng với người khác',['rửa tay bằng xà phòng trước khi ăn','ăn chín, uống sôi','tiêm vaccine theo lịch'],'Dùng chung đồ cá nhân làm lây lan vi khuẩn.']]]
});
BT(27,{ps:[['VD','VD'],r=>{const t=r.pick([20,30]),n=r.int(3,6);return{d:`Một vi khuẩn cứ ${t} phút phân đôi một lần, các điều kiện đều thuận lợi.`,h:`số vi khuẩn tạo thành từ 1 vi khuẩn ban đầu sau ${n*t} phút`,a:2**n,u:'',w:[2*n,2**(n+1),2**(n-1)],s:`Số lần phân đôi: ${n*t} : ${t} = ${n}. Số vi khuẩn: 2${sup(n)} = ${2**n}.`}}]});
DT(27,{ks:['VD','Bạn Hà bị viêm họng do vi khuẩn. Bác sĩ kê thuốc kháng sinh uống trong 7 ngày. Sau 3 ngày, Hà thấy đỡ đau và định ngừng thuốc.',[
  ['Hà nên uống thuốc đủ 7 ngày theo chỉ định của bác sĩ.','Hà nên ngừng thuốc ngay vì đã đỡ đau.','Ngừng sớm thì vi khuẩn chưa bị tiêu diệt hết.'],
  ['Ngừng thuốc quá sớm có thể tạo điều kiện cho vi khuẩn kháng thuốc phát triển.','Ngừng thuốc quá sớm giúp cơ thể tránh được mọi vi khuẩn kháng thuốc.','Vi khuẩn còn sót lại dễ trở nên kháng thuốc.'],
  ['Thuốc kháng sinh này không có tác dụng với bệnh cúm do virus.','Thuốc kháng sinh này chữa được cả bệnh cúm do virus.','Kháng sinh chỉ tác dụng với vi khuẩn.'],
  ['Hà không nên đưa thuốc của mình cho bạn khác uống.','Bạn nào đau họng cũng nên uống chung thuốc kháng sinh của Hà.','Kháng sinh phải dùng theo chỉ định của bác sĩ.']]]});
CTL(27,{vt:['VD','Vi khuẩn vừa có lợi vừa có hại đối với con người.',[
  ['Nêu hai lợi ích và hai tác hại của vi khuẩn.',[['Lợi ích: phân giải xác sinh vật; lên men làm sữa chua, muối dưa…',.25],['Tác hại: gây bệnh cho người, vật nuôi, cây trồng; làm hỏng thực phẩm…',.25]]],
  ['Nêu hai biện pháp phòng bệnh do vi khuẩn gây ra.',[['Giữ vệ sinh cá nhân, rửa tay bằng xà phòng, ăn chín, uống sôi.',.25],['Vệ sinh môi trường, tiêm vaccine, dùng kháng sinh đúng cách.',.25]]]]]});
/* ---------------- Bài 28. Thực hành: Làm sữa chua và quan sát vi khuẩn ---------------- */
KP(28,'sc','TH','cách làm sữa chua',[
  ['Sữa chua được tạo thành nhờ vi khuẩn lactic lên men.','Sữa chua được tạo thành nhờ virus.','Vi khuẩn lactic biến đường trong sữa thành lactic acid.'],
  ['Cần để hỗn hợp sữa nguội đến khoảng 50 °C rồi mới cho sữa chua mồi vào.','Cần cho sữa chua mồi vào khi sữa đang sôi.','Nhiệt độ quá cao làm chết vi khuẩn lactic.'],
  ['Hộp sữa chua cái đóng vai trò cung cấp vi khuẩn lactic.','Hộp sữa chua cái chỉ có vai trò làm nguội sữa.','Vi khuẩn lactic trong hộp sữa chua cái sinh sản và lên men sữa mới.'],
  ['Cần ủ ấm hỗn hợp để vi khuẩn lactic hoạt động tốt.','Cần cho hỗn hợp vào ngăn đá ngay để vi khuẩn lên men nhanh.','Nhiệt độ ấm thuận lợi cho vi khuẩn lactic.'],
  ['Sau khi lên men xong, bảo quản sữa chua trong ngăn mát để vi khuẩn hoạt động chậm lại.','Sau khi lên men xong nên để sữa chua ngoài nắng để giữ được lâu.','Nhiệt độ thấp làm quá trình lên men chậm lại, sữa không quá chua.']]);
HD(28,{
  vi:['TH','Sữa chua có vị chua là do vi khuẩn lactic tạo ra chất nào sau đây?','Lactic acid.',['Muối ăn.','Khí oxygen.','Tinh bột.'],'Vi khuẩn lactic chuyển đường thành lactic acid.'],
  qs:['TH','Để quan sát vi khuẩn trong sữa chua, cần dùng','kính hiển vi có độ phóng đại lớn.',['kính lúp cầm tay.','mắt thường.','ống nhòm.'],'Vi khuẩn rất nhỏ nên phải quan sát bằng kính hiển vi có độ phóng đại lớn.']
});
CTL(28,{lsc:['VD','Khi làm sữa chua, một nhóm học sinh cho sữa chua mồi vào ngay khi sữa vừa đun sôi. Sau 12 giờ ủ, sữa không đông.',[
  ['Giải thích vì sao sữa không đông.',[['Nước quá nóng làm vi khuẩn lactic bị chết.',.25],['Không có vi khuẩn lactic lên men nên sữa không chuyển thành sữa chua.',.25]]],
  ['Nhóm cần sửa bước làm như thế nào?',[['Để sữa nguội đến khoảng 50 °C rồi mới cho sữa chua mồi vào.',.25],['Ủ ấm hỗn hợp từ 10 đến 12 giờ rồi bảo quản trong ngăn mát tủ lạnh.',.25]]]]]});
/* ---------------- Bài 29. Virus ---------------- */
KP(29,'vr','NB','virus',[
  ['Virus chưa có cấu tạo tế bào.','Virus là cơ thể đơn bào có tế bào nhân thực.','Virus chỉ gồm lõi vật chất di truyền và vỏ protein, một số có thêm vỏ ngoài.'],
  ['Virus chỉ nhân lên được trong tế bào của sinh vật khác.','Virus tự nhân lên được trong nước cất.','Virus sống kí sinh bắt buộc trong tế bào vật chủ.'],
  ['Virus có kích thước nhỏ hơn vi khuẩn rất nhiều.','Virus có kích thước lớn hơn vi khuẩn rất nhiều.','Phải dùng kính hiển vi điện tử mới quan sát được virus.'],
  ['Thành phần cơ bản của virus gồm vỏ protein và lõi là vật chất di truyền.','Virus gồm màng tế bào, tế bào chất và nhân.','Virus không phải là tế bào.'],
  ['Virus có các dạng chính: dạng xoắn, dạng khối và dạng hỗn hợp.','Virus chỉ có một dạng duy nhất là hình que.','Ví dụ: virus cúm, virus bại liệt, thực khuẩn thể.'],
  ['Tiêm vaccine là biện pháp hiệu quả để phòng nhiều bệnh do virus.','Uống thuốc kháng sinh là cách phòng mọi bệnh do virus.','Kháng sinh không có tác dụng với virus.']]);
PL(29,'bv',['NB','TH'],{n:'Bệnh',p:'do virus gây ra',kp:'<b>không</b> do virus gây ra',g:'Cúm, sởi, thuỷ đậu, quai bị, sốt xuất huyết, dại là bệnh do virus'},['bệnh cúm','bệnh sởi','bệnh thuỷ đậu','bệnh quai bị','bệnh sốt xuất huyết','bệnh dại'],['bệnh lao phổi','bệnh tả','bệnh sốt rét','bệnh kiết lị','bệnh hắc lào','bệnh uốn ván']);
CH(29,{
  ss:['TH',[
    ['Điểm khác nhau cơ bản giữa virus và vi khuẩn là','virus chưa có cấu tạo tế bào, vi khuẩn có cấu tạo tế bào',['virus lớn hơn vi khuẩn','virus sống tự do, vi khuẩn chỉ sống kí sinh','virus có vật chất di truyền, vi khuẩn không có'],'Vi khuẩn có tế bào nhân sơ, virus chưa có cấu tạo tế bào.'],
    ['Virus chưa được coi là một cơ thể sống hoàn chỉnh vì','chưa có cấu tạo tế bào và không thể sống độc lập ngoài tế bào chủ',['có kích thước quá lớn','không có vật chất di truyền','luôn gây bệnh cho người'],'Ra khỏi tế bào chủ, virus không có biểu hiện sống.'],
    ['Không dùng thuốc kháng sinh để trị bệnh cúm vì','kháng sinh không có tác dụng với virus',['bệnh cúm không nguy hiểm','virus cúm có kích thước lớn','kháng sinh có vị đắng'],'Bệnh cúm do virus gây ra.']]],
  pb:['VD',[
    ['Để phòng bệnh sốt xuất huyết, biện pháp nào sau đây hiệu quả nhất?','diệt muỗi, diệt loăng quăng, ngủ màn',['uống thuốc kháng sinh hằng ngày','không ăn thịt lợn','chỉ uống nước đóng chai'],'Virus gây bệnh truyền qua muỗi vằn.'],
    ['Khi có dịch cúm, việc nào sau đây <b>không</b> nên làm?','tụ tập nơi đông người mà không đeo khẩu trang',['rửa tay thường xuyên bằng xà phòng','che miệng khi ho, hắt hơi','tiêm vaccine phòng cúm'],'Bệnh cúm lây qua đường hô hấp.'],
    ['Khi bị chó lạ cắn, việc cần làm trước tiên là','rửa vết cắn bằng xà phòng dưới vòi nước rồi đến cơ sở y tế để tiêm phòng dại',['băng kín vết cắn rồi chờ theo dõi một tháng','uống thuốc kháng sinh còn thừa ở nhà','đắp lá cây lên vết cắn'],'Bệnh dại do virus, khi đã phát bệnh thì hầu như không cứu được.']]]
});
DT(29,{dich:['VD','Ở một lớp học có 3 bạn bị cúm. Cô giáo nhắc cả lớp đeo khẩu trang, rửa tay thường xuyên và nhắc phụ huynh cho học sinh tiêm vaccine.',[
  ['Bệnh cúm do virus gây ra.','Bệnh cúm do nấm gây ra.','Virus cúm lây qua đường hô hấp.'],
  ['Đeo khẩu trang giúp hạn chế virus lây qua giọt bắn.','Đeo khẩu trang giúp tiêu diệt virus trong cơ thể.','Khẩu trang ngăn giọt bắn chứa virus.'],
  ['Vaccine giúp cơ thể chủ động phòng bệnh.','Vaccine là thuốc chữa khỏi bệnh cúm ngay lập tức.','Vaccine dùng để phòng bệnh, tiêm khi chưa mắc bệnh.'],
  ['Các bạn bị cúm nên nghỉ học để tránh lây cho người khác.','Các bạn bị cúm nên dùng chung cốc nước với bạn khác.','Hạn chế tiếp xúc giúp ngăn bệnh lây lan.']]]});
CTL(29,{ssv:['VDC','Bệnh lao do vi khuẩn gây ra, bệnh cúm do virus gây ra.',[
  ['Nêu hai điểm khác nhau giữa vi khuẩn và virus.',[['Vi khuẩn có cấu tạo tế bào (nhân sơ); virus chưa có cấu tạo tế bào.',.25],['Nhiều vi khuẩn sống tự do; virus chỉ nhân lên được trong tế bào vật chủ. (Hoặc: virus nhỏ hơn vi khuẩn rất nhiều.)',.25]]],
  ['Vì sao thuốc kháng sinh dùng được để điều trị bệnh lao mà không dùng để điều trị bệnh cúm?',[['Kháng sinh tác động lên tế bào vi khuẩn nên trị được bệnh lao.',.25],['Virus không có cấu tạo tế bào nên kháng sinh không có tác dụng.',.25]]]]],
  ph:['TH','Bệnh sốt xuất huyết do virus Dengue gây ra, lây truyền qua muỗi vằn.',[
  ['Nêu cấu tạo cơ bản của virus.',[['Gồm vỏ protein và lõi là vật chất di truyền; một số virus có thêm vỏ ngoài.',.25]]],
  ['Đề xuất ba biện pháp phòng bệnh sốt xuất huyết ở gia đình em.',[['Đậy kín hoặc thả cá vào dụng cụ chứa nước, lật úp vật đọng nước để diệt loăng quăng.',.25],['Ngủ màn kể cả ban ngày, mặc quần áo dài tay.',.25],['Dọn vệ sinh, phun thuốc diệt muỗi, dùng nhang hoặc kem xua muỗi.',.25]]]]]});
/* ---------------- Bài 30. Nguyên sinh vật ---------------- */
KP(30,'nsv','NB','nguyên sinh vật',[
  ['Đa số nguyên sinh vật là cơ thể đơn bào, có tế bào nhân thực.','Đa số nguyên sinh vật là cơ thể đa bào, có tế bào nhân sơ.','Nguyên sinh vật thuộc giới Nguyên sinh.'],
  ['Nguyên sinh vật thường sống ở nơi ẩm ướt, trong nước hoặc trong cơ thể sinh vật khác.','Nguyên sinh vật chỉ sống ở sa mạc khô nóng.','Ví dụ: trùng roi, trùng giày sống trong nước ao, hồ.'],
  ['Một số nguyên sinh vật như tảo lục, tảo silic có lục lạp và quang hợp được.','Mọi nguyên sinh vật đều không quang hợp được.','Tảo là thức ăn của nhiều động vật dưới nước.'],
  ['Trùng sốt rét sống kí sinh trong máu người.','Trùng sốt rét sống tự do trong nước biển.','Trùng sốt rét truyền từ người này sang người khác qua muỗi Anophen.'],
  ['Trùng kiết lị gây bệnh ở đường ruột của người.','Trùng kiết lị giúp cơ thể người tiêu hoá thức ăn.','Trùng kiết lị theo thức ăn, nước uống vào ruột.'],
  ['Nguyên sinh vật có hình dạng đa dạng.','Mọi nguyên sinh vật đều có hình cầu.','Trùng giày có dạng đế giày, trùng biến hình không có hình dạng cố định.']]);
CH(30,{dc:['NB',[
  ['Trùng roi di chuyển nhờ','roi bơi',['lông bơi','chân giả','vây bơi'],'Roi xoáy vào nước giúp cơ thể tiến về phía trước.'],
  ['Trùng giày di chuyển nhờ','lông bơi',['roi bơi','chân giả','chân bơi'],'Lông bơi phủ khắp cơ thể trùng giày.'],
  ['Trùng biến hình di chuyển nhờ','chân giả',['roi bơi','lông bơi','vây bơi'],'Chất tế bào dồn về một phía tạo thành chân giả.']]]});
CH(30,{
  bs:['TH',[
    ['Bệnh sốt rét lây truyền từ người bệnh sang người lành qua','muỗi Anophen',['không khí','thức ăn ôi thiu','tiếp xúc da'],'Muỗi Anophen hút máu người bệnh rồi truyền trùng sốt rét sang người khác.'],
    ['Biện pháp nào sau đây giúp phòng bệnh kiết lị?','ăn chín, uống sôi, rửa tay trước khi ăn',['ngủ màn','đeo khẩu trang khi ra đường','tiêm vaccine cúm'],'Trùng kiết lị xâm nhập qua đường ăn uống.'],
    ['Hiện tượng “tảo nở hoa” ở ao, hồ gây hại vì','làm nước thiếu oxygen, nhiều động vật dưới nước bị chết',['làm nước trong hơn','cung cấp quá nhiều oxygen vào ban đêm','làm nhiệt độ nước giảm xuống 0 °C'],'Tảo phát triển quá mức rồi chết, phân huỷ làm nước thiếu oxygen và ô nhiễm.'],
    ['Vai trò nào sau đây là của tảo trong môi trường nước?','cung cấp oxygen và thức ăn cho động vật dưới nước',['gây bệnh cho mọi loài cá','làm nước cạn đi','phân giải xác sinh vật thành đá'],'Tảo quang hợp thải ra oxygen, là thức ăn của nhiều loài.']]]
});
HD(30,{hd:['NB','Nguyên sinh vật nào sau đây có hình dạng không cố định?','Trùng biến hình.',['Trùng giày.','Trùng roi.','Tảo lục.'],'Trùng biến hình luôn thay đổi hình dạng nhờ chân giả.']});
DT(30,{sr:['VD','Ở một xã miền núi, số người mắc bệnh sốt rét tăng sau mùa mưa. Cán bộ y tế hướng dẫn người dân ngủ màn và khơi thông cống rãnh.',[
  ['Tác nhân gây bệnh sốt rét là trùng sốt rét, một loại nguyên sinh vật.','Tác nhân gây bệnh sốt rét là một loại vi khuẩn.','Trùng sốt rét kí sinh trong máu người.'],
  ['Muỗi Anophen là vật truyền bệnh sốt rét.','Ruồi nhà là vật truyền bệnh sốt rét.','Muỗi Anophen hút máu và truyền trùng sốt rét.'],
  ['Khơi thông cống rãnh làm giảm nơi sinh sản của muỗi.','Khơi thông cống rãnh làm muỗi sinh sản nhiều hơn.','Muỗi đẻ trứng ở nơi nước đọng.'],
  ['Ngủ màn giúp phòng bệnh sốt rét.','Ngủ màn không có tác dụng phòng bệnh sốt rét.','Màn ngăn muỗi đốt.']]]});
CTL(30,{pb:['VD','Bệnh sốt rét và bệnh kiết lị đều do nguyên sinh vật gây ra.',[
  ['Nêu con đường lây nhiễm của mỗi bệnh.',[['Bệnh sốt rét: lây qua vết đốt của muỗi Anophen.',.25],['Bệnh kiết lị: lây qua đường ăn uống (thức ăn, nước uống nhiễm trùng kiết lị).',.25]]],
  ['Nêu biện pháp phòng tránh mỗi bệnh.',[['Phòng sốt rét: diệt muỗi, diệt loăng quăng, ngủ màn, vệ sinh môi trường.',.25],['Phòng kiết lị: ăn chín, uống sôi, rửa tay sạch, vệ sinh thực phẩm.',.25]]]]]});
/* ---------------- Bài 31. Thực hành: Quan sát nguyên sinh vật ---------------- */
KP(31,'th','TH','thực hành quan sát nguyên sinh vật',[
  ['Mẫu nước dùng để quan sát trùng roi có thể lấy ở váng xanh ao, hồ.','Mẫu nước dùng để quan sát trùng roi phải là nước cất.','Trùng roi xanh sống nhiều ở váng xanh ao, hồ.'],
  ['Trùng roi có màu xanh do chứa chất diệp lục.','Trùng roi có màu xanh do ăn nhiều lá cây.','Trùng roi xanh có lục lạp.'],
  ['Có thể nuôi trùng giày bằng cách ngâm rơm khô trong nước vài ngày.','Có thể nuôi trùng giày bằng nước muối đặc.','Nước ngâm rơm có nhiều vi khuẩn làm thức ăn cho trùng giày.'],
  ['Khi quan sát cần thấm bớt nước thừa quanh lamen bằng giấy thấm.','Khi quan sát cần đổ thật nhiều nước quanh lamen.','Nước thừa làm mẫu trôi, bẩn kính.'],
  ['Trùng giày di chuyển vừa tiến vừa xoay nhờ lông bơi.','Trùng giày không tự di chuyển được.','Lông bơi phủ khắp cơ thể trùng giày.']]);
HD(31,{dc:['NB','Dụng cụ nào sau đây <b>không</b> cần khi quan sát nguyên sinh vật trong nước ao?','Nhiệt kế y tế.',['Kính hiển vi.','Lam kính, lamen.','Ống nhỏ giọt.'],'Cần kính hiển vi, lam kính, lamen, ống nhỏ giọt, giấy thấm.']});
/* ---------------- Bài 32. Nấm ---------------- */
KP(32,'na','NB','nấm',[
  ['Nấm là sinh vật nhân thực, sống dị dưỡng.','Nấm có diệp lục và tự quang hợp được.','Nấm lấy chất hữu cơ có sẵn từ xác sinh vật hoặc cơ thể sống khác.'],
  ['Nấm có thể là cơ thể đơn bào hoặc đa bào.','Mọi loại nấm đều là cơ thể đơn bào.','Nấm men là đơn bào, nấm rơm là đa bào.'],
  ['Nấm thường mọc ở nơi ẩm, ấm.','Nấm chỉ mọc ở nơi khô ráo, nhiều nắng.','Độ ẩm cao thuận lợi cho nấm phát triển.'],
  ['Nấm sinh sản bằng bào tử.','Nấm sinh sản bằng hạt.','Bào tử nhẹ, phát tán theo gió.'],
  ['Nấm tham gia phân giải xác sinh vật, làm sạch môi trường.','Nấm không có vai trò gì trong tự nhiên.','Nhiều loại nấm sống hoại sinh.'],
  ['Một số nấm gây bệnh ở người như hắc lào, lang ben.','Nấm không gây bệnh ở người.','Bệnh hắc lào, lang ben là bệnh da do nấm.'],
  ['Không nên ăn nấm lạ mọc trong rừng vì có thể bị ngộ độc.','Mọi loại nấm mọc trong rừng đều ăn được.','Nhiều loại nấm độc có màu sặc sỡ, có vòng cuống, bao gốc.']]);
CH(32,{ud:['NB',[
  ['Loại nấm nào sau đây được dùng để làm bánh mì, sản xuất rượu, bia?','nấm men',['nấm hương','nấm rơm','nấm linh chi'],'Nấm men lên men đường tạo ra khí carbon dioxide và ethanol.'],
  ['Loại nấm nào sau đây thường được dùng làm thức ăn?','nấm rơm',['nấm độc đỏ','nấm mốc','nấm da'],'Nấm rơm, nấm hương, nấm sò là các nấm ăn được.'],
  ['Loại nấm nào sau đây được dùng để sản xuất thuốc kháng sinh penicillin?','nấm mốc <i>Penicillium</i>',['nấm rơm','nấm men','nấm mộc nhĩ'],'Penicillin được chiết từ một loại nấm mốc xanh.'],
  ['Bệnh nào sau đây ở người do nấm gây ra?','bệnh hắc lào',['bệnh sốt rét','bệnh cúm','bệnh lao'],'Hắc lào, lang ben là bệnh ngoài da do nấm.']]]});
CH(32,{
  bq:['TH',[
    ['Để tránh nấm mốc trên quần áo, đồ dùng, cần','giữ đồ dùng khô ráo, thoáng, phơi nắng thường xuyên',['cất đồ dùng còn ẩm vào tủ kín','để đồ dùng ở nơi ẩm, tối','tưới nước lên đồ dùng'],'Nấm mốc phát triển mạnh ở nơi ẩm.'],
    ['Nấm khác thực vật ở điểm nào sau đây?','nấm không có diệp lục, không tự tổng hợp được chất hữu cơ',['nấm không có cấu tạo tế bào','nấm có nhiều lá hơn','nấm có rễ, thân, lá thật'],'Nấm sống dị dưỡng.'],
    ['Khi thấy bánh mì bị mốc ở một góc, nên','bỏ cả chiếc bánh vì sợi nấm và độc tố có thể đã lan khắp bánh',['cắt bỏ góc mốc rồi ăn phần còn lại','phơi nắng rồi ăn tiếp','cho vào tủ lạnh rồi ăn vào hôm sau'],'Phần nhìn thấy chỉ là một phần của nấm mốc.'],
    ['Địa y là dạng sống cộng sinh giữa','nấm và tảo (hoặc vi khuẩn lam)',['nấm và virus','rêu và dương xỉ','nấm và động vật'],'Nấm hút nước, muối khoáng; tảo quang hợp tạo chất hữu cơ.']]]
});
DT(32,{mr:['VD','Nhà bạn Nam trồng nấm rơm trên các luống rơm ẩm trong nhà trồng nấm, không chiếu nắng trực tiếp và tưới nước đều.',[
  ['Nấm rơm lấy chất dinh dưỡng từ rơm.','Nấm rơm tự tổng hợp chất hữu cơ từ ánh sáng.','Nấm rơm sống hoại sinh trên rơm.'],
  ['Nấm rơm không cần ánh sáng để quang hợp vì không có diệp lục.','Cần chiếu nắng mạnh để nấm rơm quang hợp.','Nấm sống dị dưỡng.'],
  ['Tưới nước nhằm tạo độ ẩm thích hợp cho nấm phát triển.','Tưới nước để hạn chế nấm rơm phát triển.','Nấm phát triển tốt ở nơi ẩm.'],
  ['Nấm rơm là cơ thể đa bào.','Nấm rơm là cơ thể đơn bào.','Phần mũ nấm nhìn thấy gồm rất nhiều tế bào.']]]});
CTL(32,{pn:['VD','Vào mùa mưa ẩm, tường nhà, quần áo và thực phẩm hay bị mốc; nhiều người cũng dễ mắc bệnh nấm da.',[
  ['Giải thích vì sao mùa mưa ẩm dễ bị nấm mốc.',[['Nấm phát triển mạnh khi có độ ẩm cao, nhiệt độ ấm.',.25],['Bào tử nấm có sẵn trong không khí, gặp điều kiện thuận lợi sẽ nảy mầm và phát triển.',.25]]],
  ['Nêu hai biện pháp phòng bệnh nấm da.',[['Giữ cơ thể sạch sẽ, khô ráo; quần áo giặt sạch, phơi nắng.',.25],['Không dùng chung khăn, quần áo với người bệnh; hạn chế tiếp xúc với nguồn bệnh.',.25]]]]]});
/* ---------------- Bài 33. Thực hành: Quan sát các loại nấm ---------------- */
KP(33,'th','TH','thực hành quan sát nấm',[
  ['Khi quan sát nấm mốc cần đeo khẩu trang, găng tay.','Khi quan sát nấm mốc nên đưa sát mũi để ngửi.','Bào tử nấm mốc có thể gây dị ứng, gây bệnh đường hô hấp.'],
  ['Có thể quan sát mũ nấm, cuống nấm của nấm rơm bằng mắt thường hoặc kính lúp.','Phải dùng kính hiển vi mới thấy được mũ nấm rơm.','Nấm rơm có kích thước lớn.'],
  ['Quan sát sợi nấm mốc rõ nhất khi dùng kính hiển vi hoặc kính lúp.','Sợi nấm mốc to như sợi chỉ, đếm được bằng mắt thường.','Sợi nấm mốc rất mảnh.'],
  ['Bào tử của nấm rơm nằm ở mặt dưới của mũ nấm.','Bào tử của nấm rơm nằm ở gốc rễ nấm.','Mặt dưới mũ nấm có các phiến mỏng chứa bào tử.'],
  ['Có thể tạo mẫu nấm mốc bằng cách để bánh mì ẩm vài ngày.','Có thể tạo mẫu nấm mốc bằng cách sấy khô bánh mì.','Nấm mốc mọc ở nơi ẩm.']]);
HD(33,{bp:['NB','Phần sợi nấm mọc sâu trong rơm, giúp nấm rơm hút chất dinh dưỡng được gọi là','sợi nấm.',['mũ nấm.','lá nấm.','hoa nấm.'],'Hệ sợi nấm hút nước và chất dinh dưỡng.']});
/* ---------------- Tự luận cho bài thực hành (để phạm vi một bài vẫn đủ loại câu) ---------------- */
CTL(31,{tl:['TH','Một nhóm học sinh dùng kính hiển vi quan sát trùng giày trong giọt nước nuôi cấy từ rơm.',[
  ['Nêu các bước chính để làm tiêu bản và quan sát.',[['Nhỏ một giọt nước nuôi cấy lên lam kính, đậy lamen, thấm bớt nước thừa.',.25],['Đặt lên bàn kính, quan sát ở vật kính 10x rồi chuyển sang 40x.',.25]]],
  ['Trùng giày di chuyển rất nhanh nên khó quan sát. Nêu một cách khắc phục và giải thích.',[['Đặt vài sợi bông lên lam kính trước khi nhỏ giọt nước.',.25],['Các sợi bông cản đường, làm trùng giày di chuyển chậm lại.',.25]]]]]});
CTL(33,{tl:['TH','Một nhóm học sinh quan sát nấm mốc mọc trên bánh mì để lâu ngày và quan sát nấm rơm.',[
  ['Vì sao phải đeo khẩu trang, găng tay khi làm việc với mẫu nấm mốc?',[['Bào tử nấm mốc rất nhỏ, dễ phát tán trong không khí.',.25],['Hít phải hoặc để dính vào da có thể gây dị ứng, gây bệnh.',.25]]],
  ['Kể tên hai bộ phận quan sát được ở nấm rơm và cho biết nấm rơm là nấm đơn bào hay đa bào.',[['Hai trong các bộ phận: mũ nấm, cuống nấm, phiến nấm, bao gốc, sợi nấm.',.25],['Nấm rơm là nấm đa bào.',.25]]]]]});
}
