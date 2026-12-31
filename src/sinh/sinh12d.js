/* ================================================================
   Sinh học 12 – Chương 7. Quần xã, hệ sinh thái, sinh quyển (Bài 26 – 32), Chương 8. Sinh thái học phục hồi, bảo tồn và phát triển bền vững (Bài 33 – 35), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=12;
{
/* ---------------- Bài 26. Quần xã sinh vật ---------------- */
KP(26,'p','NB','quần xã sinh vật',[
  ['Quần xã là tập hợp các quần thể thuộc nhiều loài, cùng sống trong một không gian, thời gian xác định và có quan hệ với nhau.','Quần xã là tập hợp các cá thể cùng một loài.','Các cá thể cùng loài tạo thành quần thể.'],
  ['Loài ưu thế có số lượng nhiều, sinh khối lớn, ảnh hưởng quyết định đến quần xã.','Loài ưu thế là loài chỉ có một vài cá thể trong quần xã.','Ví dụ: cây thông ở rừng thông.'],
  ['Loài chủ chốt có số lượng ít nhưng có vai trò kiểm soát, duy trì cấu trúc quần xã.','Loài chủ chốt luôn có số lượng nhiều nhất trong quần xã.','Ví dụ: sao biển ở vùng triều, sói xám ở Yellowstone.'],
  ['Quan hệ cộng sinh là quan hệ chặt chẽ, cả hai loài cùng có lợi.','Quan hệ cộng sinh là một loài có lợi, một loài bị hại.','Ví dụ: vi khuẩn nốt sần và cây họ Đậu.'],
  ['Quần xã có độ đa dạng càng cao thì thường càng ổn định.','Quần xã có độ đa dạng càng thấp thì càng ổn định.','Lưới thức ăn phức tạp hơn.'],
  ['Phân li ổ sinh thái làm giảm cạnh tranh giữa các loài.','Các loài có ổ sinh thái trùng nhau hoàn toàn không cạnh tranh.','Ổ sinh thái trùng nhiều thì cạnh tranh gay gắt.'],
  ['Loài ngoại lai xâm hại có thể làm suy giảm các loài bản địa.','Loài ngoại lai luôn làm tăng ổn định của quần xã.','Ví dụ: ốc bươu vàng, cây mai dương, bèo lục bình.']]);
BG(26,'b',['NB','TH'],{a:'Ví dụ # thể hiện quan hệ',b:'Ví dụ nào sau đây thể hiện quan hệ #?',c:'quan hệ giữa các loài trong quần xã',p:'Ví dụ # thể hiện quan hệ @'},[
  ['vi khuẩn nốt sần sống trong rễ cây họ Đậu','cộng sinh'],['chim sáo đậu trên lưng trâu bắt ve','hợp tác'],['phong lan bám trên thân cây gỗ lớn','hội sinh'],['giun đũa sống trong ruột người','kí sinh'],['tảo nở hoa tiết độc tố làm chết cá, tôm','ức chế – cảm nhiễm'],['lúa và cỏ dại cùng mọc trên ruộng','cạnh tranh'],['mèo bắt chuột','sinh vật ăn sinh vật']]);
PL(26,'l',['TH','TH'],{n:'Ví dụ',p:'là quan hệ hỗ trợ giữa các loài',kp:'là quan hệ đối kháng giữa các loài',g:'Hỗ trợ: ít nhất một loài có lợi, không loài nào bị hại'},['nấm và tảo trong địa y','cá ép bám vào cá lớn','hải quỳ và cua','kiến và cây kiến'],['tơ hồng sống trên cây bụi','cây tỏi tiết chất ức chế vi sinh vật','hổ bắt nai','trâu và bò cùng ăn cỏ trên đồng']);
CH(26,{
  q1:['VD',[
    ['Trong ao nuôi ghép cá trắm cỏ, cá mè trắng, cá mè hoa, cá trắm đen. Mục đích chính là','tận dụng nguồn thức ăn ở các tầng nước, giảm cạnh tranh',['tăng cạnh tranh giữa các loài','để các loài cá ăn thịt lẫn nhau','giảm lượng O2 trong nước'],'Mỗi loài có ổ sinh thái dinh dưỡng riêng.'],
    ['Khi loại bỏ sao biển khỏi vùng bãi đá ven biển, trai phát triển quá mức làm nhiều loài khác biến mất. Sao biển là','loài chủ chốt',['loài ưu thế','loài đặc trưng','loài ngoại lai'],'Số lượng ít nhưng kiểm soát số lượng các loài khác.'],
    ['Thả ong mắt đỏ để diệt sâu đục thân lúa là ứng dụng của','khống chế sinh học',['cộng sinh','diễn thế sinh thái','hội sinh'],'Ong mắt đỏ đẻ trứng vào trứng sâu.'],
    ['Ốc bươu vàng nhập vào Việt Nam phát triển mạnh, phá hại lúa vì','ít kẻ thù tự nhiên, sinh sản nhanh',['bị nhiều loài ăn thịt','không thích nghi khí hậu nóng ẩm','chỉ ăn cỏ dại'],'Đây là loài ngoại lai xâm hại.']]],
  q2:['TH',[
    ['Sự phân tầng của thực vật trong rừng nhiệt đới có ý nghĩa','giảm cạnh tranh, tận dụng ánh sáng',['tăng cạnh tranh ánh sáng','làm giảm số loài','làm rừng thưa hơn'],'Mỗi tầng có nhu cầu ánh sáng khác nhau.'],
    ['Đặc trưng nào là đặc trưng của quần xã mà quần thể không có?','độ đa dạng (thành phần loài)',['mật độ','tỉ lệ giới tính','nhóm tuổi'],'Quần thể chỉ gồm một loài.'],
    ['Hai loài chim cùng ăn hạt sống trên một đảo thường có kích thước mỏ khác nhau hơn so với khi sống riêng. Đây là hiện tượng','phân li ổ sinh thái',['cộng sinh','kí sinh','hội tụ'],'Chúng ăn hạt có kích thước khác nhau, giảm cạnh tranh.']]]});
BT(26,{n1:[['TH','VD'],r=>{const x=r.pick([[60,240],[45,180],[90,360],[50,250],[80,200]]);return{d:`Khảo sát một quần xã rừng ngập mặn đếm được ${x[1]} cây gỗ, trong đó có ${x[0]} cây đước.`,h:'độ phong phú tương đối của loài đước',a:lam(100*x[0]/x[1],1),u:'%',w:[lam(100-100*x[0]/x[1],1),lam(100*x[0]/(x[0]+x[1]),1),x[0]===50?50:x[0]],s:`${x[0]} : ${x[1]} · 100% = ${so(lam(100*x[0]/x[1],1))}%.`}}]});
DB(26,{d1:['VD',r=>({d:`Số cá thể đếm được của các loài cây ở hai khu rừng có diện tích bằng nhau:${hinhBangS([['Loài','A','B','C','D','E'],['Khu rừng 1',42,38,41,39,40],['Khu rừng 2',180,12,8,0,0]])}`,i:[
  ['Khu rừng 1 có độ đa dạng cao hơn khu rừng 2.','Khu rừng 2 có độ đa dạng cao hơn khu rừng 1.','Khu rừng 1 có nhiều loài hơn, số lượng đồng đều hơn.'],
  ['Loài A là loài ưu thế ở khu rừng 2.','Loài A là loài ưu thế ở cả hai khu rừng.','Loài A chiếm 90% số cây ở khu rừng 2.'],
  ['Khu rừng 1 có khả năng ổn định hơn trước sâu bệnh.','Khu rừng 2 có khả năng ổn định hơn trước sâu bệnh.','Quần xã đa dạng thì khó bùng phát dịch.'],
  ['Hai khu rừng có tổng số cây bằng nhau.','Khu rừng 2 có ít cây hơn khu rừng 1.','Đều là 200 cây.']]})],
 d2:['VD',r=>({d:`Nuôi hai loài trùng cỏ A và B riêng rẽ và nuôi chung trong cùng điều kiện. Đồ thị là số lượng khi nuôi chung.${hinhDuong({x:['0','4','8','12','16','20','24'],y:[120,20],xl:'Thời gian (ngày)',yl:'Số cá thể/mL',d:[['Loài A',[5,30,65,85,95,100,100]],['Loài B',[5,28,45,35,20,8,0]]],tron:true})}`,i:[
  ['Hai loài có ổ sinh thái dinh dưỡng trùng nhau nhiều.','Hai loài có ổ sinh thái dinh dưỡng hoàn toàn khác nhau.','Chúng cạnh tranh gay gắt cùng một nguồn thức ăn.'],
  ['Loài A có khả năng cạnh tranh mạnh hơn loài B.','Loài B có khả năng cạnh tranh mạnh hơn loài A.','Loài B bị loại trừ sau 24 ngày.'],
  ['Quan hệ giữa hai loài là cạnh tranh.','Quan hệ giữa hai loài là cộng sinh.','Loài B giảm dần khi loài A tăng.'],
  ['Nếu nguồn thức ăn hai loài khác nhau thì chúng có thể cùng tồn tại.','Dù nguồn thức ăn khác nhau, hai loài vẫn không thể cùng tồn tại.','Phân li ổ sinh thái làm giảm cạnh tranh.']]})]});
CTL(26,{t1:['VD','Các loài trong quần xã có quan hệ hỗ trợ hoặc đối kháng với nhau.',[
  ['Phân biệt quan hệ cộng sinh và hội sinh, mỗi loại cho một ví dụ.',[['Cộng sinh: hai loài đều có lợi, gắn bó chặt chẽ; ví dụ nấm và tảo trong địa y.',.25],['Hội sinh: một loài có lợi, loài kia không lợi cũng không hại; ví dụ phong lan và cây gỗ.',.25]]],
  ['Vì sao dùng thiên địch để diệt sâu hại có ưu điểm hơn thuốc hoá học?',[['Không gây ô nhiễm môi trường, không để lại dư lượng độc trong nông sản, an toàn cho người.',.25],['Duy trì cân bằng sinh học, sâu khó hình thành khả năng kháng thuốc.',.25]]]]]});
/* ---------------- Bài 27. Thực hành: Tìm hiểu cấu trúc dinh dưỡng của quần xã trong tự nhiên ---------------- */
KP(27,'p','NB','thực hành tìm hiểu cấu trúc dinh dưỡng của quần xã',[
  ['Cấu trúc dinh dưỡng của quần xã thể hiện qua chuỗi và lưới thức ăn.','Cấu trúc dinh dưỡng của quần xã thể hiện qua tháp tuổi.','Tháp tuổi là đặc trưng của quần thể.'],
  ['Khi điều tra cần ghi lại tên loài, số lượng, thức ăn của mỗi loài.','Khi điều tra chỉ cần ghi tên loài lớn nhất.','Để xác định quan hệ dinh dưỡng.'],
  ['Sinh vật sản xuất là mắt xích đầu tiên của chuỗi thức ăn bắt đầu từ sinh vật tự dưỡng.','Sinh vật tiêu thụ bậc 1 là mắt xích đầu tiên của mọi chuỗi thức ăn.','Ví dụ: cỏ → châu chấu → ếch.'],
  ['Có thể dùng vợt, ống nhòm, kính lúp để quan sát động vật.','Phải bắt hết mọi động vật mang về lớp.','Không làm hại sinh vật, thả lại sau khi quan sát.'],
  ['Khi thực địa cần mang trang phục phù hợp, đi theo nhóm.','Khi thực địa có thể tự tách nhóm để tìm được nhiều loài hơn.','Bảo đảm an toàn.']]);
BG(27,'b',['TH','VD'],{a:'Trong một ruộng lúa, # thuộc nhóm',b:'Trong một ruộng lúa, sinh vật nào thuộc nhóm #?',c:'thành phần dinh dưỡng của quần xã ruộng lúa',p:'Trong ruộng lúa, # thuộc nhóm @'},[
  ['cây lúa','sinh vật sản xuất'],['châu chấu ăn lá lúa','sinh vật tiêu thụ bậc 1'],['ếch ăn châu chấu','sinh vật tiêu thụ bậc 2'],['rắn ăn ếch','sinh vật tiêu thụ bậc 3'],['vi khuẩn, nấm hoại sinh trong đất','sinh vật phân giải']]);
CH(27,{
  q1:['VD',[
    ['Khảo sát vườn cây thấy: lá cây, sâu ăn lá, chim sâu, mèo, chuột ăn hạt. Chuỗi thức ăn đúng là','lá cây → sâu ăn lá → chim sâu → mèo',['chim sâu → sâu ăn lá → lá cây → mèo','lá cây → chuột → sâu ăn lá → mèo','mèo → chim sâu → sâu ăn lá'],'Mũi tên đi từ thức ăn đến sinh vật ăn nó.'],
    ['Để xác định thức ăn của một loài chim mà không làm hại chim, nên','quan sát bằng ống nhòm, phân tích phân, thức ăn rơi vãi',['bắt chim mổ dạ dày','đốt tổ chim','nhốt chim không cho ăn'],'Bảo đảm nguyên tắc bảo vệ động vật.'],
    ['Trong ao có tảo, giáp xác nhỏ, cá mè hoa, cá quả. Nếu cá quả bị bắt hết, trước hết','số lượng cá mè hoa tăng',['số lượng tảo giảm','giáp xác tăng','cá mè hoa giảm'],'Mất vật ăn thịt.']]],
  q2:['TH',[
    ['Khi vẽ lưới thức ăn, mắt xích chung là','loài tham gia nhiều chuỗi thức ăn',['loài có kích thước lớn nhất','loài chỉ có ở một chuỗi','loài phân giải'],'Lưới thức ăn gồm nhiều chuỗi có mắt xích chung.'],
    ['Bước đầu tiên khi tìm hiểu cấu trúc dinh dưỡng của quần xã là','xác định thành phần loài của quần xã',['vẽ lưới thức ăn','tính hiệu suất sinh thái','viết báo cáo'],'Có danh sách loài mới xác định được quan hệ thức ăn.'],
    ['Chọn quần xã ao hồ nhỏ để thực hành thuận lợi vì','ranh giới rõ, dễ quan sát, thành phần loài không quá phức tạp',['không có sinh vật sản xuất','chỉ có một loài','có diện tích lớn nhất'],'Phù hợp với thời gian thực hành.']]],
  q3:['NB',[
    ['Dụng cụ dùng để thu sinh vật nổi trong ao là','lưới vớt sinh vật phù du',['ống nhòm','bẫy ảnh','thước dây'],'Lưới có mắt rất nhỏ.'],
    ['Sinh vật nào sau đây là sinh vật sản xuất?','tảo lục',['nấm rơm','giun đất','cá chép'],'Tảo lục có khả năng quang hợp.'],
    ['Sinh vật nào sau đây là sinh vật phân giải?','nấm mốc trên lá mục',['cỏ','bọ ngựa','cá rô'],'Phân giải chất hữu cơ thành chất vô cơ.']]]});
{
const LU=hinhLuoiTA({n:{A:[0,1],B:[1,0],C:[1,2],D:[2,0],E:[2,2],F:[3,1]},c:['AB','AC','BD','CD','CE','DF','EF']});
DB(27,{d1:['VD',r=>({d:`Nhóm học sinh khảo sát một đồng cỏ và vẽ lưới thức ăn, trong đó A là cỏ.${LU}`,i:[
  ['Lưới thức ăn trên có 3 chuỗi thức ăn.','Lưới thức ăn trên có 4 chuỗi thức ăn.','Gồm A–B–D–F, A–C–D–F và A–C–E–F.'],
  ['Loài C là thức ăn của hai loài.','Loài C là thức ăn của một loài.','C bị D và E ăn.'],
  ['Loài F thuộc bậc dinh dưỡng cấp 4.','Loài F thuộc bậc dinh dưỡng cấp 3.','A cấp 1, B, C cấp 2, D, E cấp 3, F cấp 4.'],
  ['Nếu loài B bị diệt, loài D vẫn còn nguồn thức ăn.','Nếu loài B bị diệt, loài D mất hết nguồn thức ăn.','D còn ăn C.']]})]});
BT(27,{n1:[['VD','VD'],r=>{const T=r.pick([[{n:{A:[0,1],B:[1,0],C:[1,2],D:[2,0],E:[2,2],F:[3,1]},c:['AB','AC','BD','CD','CE','DF','EF']},3],[{n:{A:[0,1],B:[1,0],C:[1,1],D:[1,2],E:[2,0],F:[2,2],G:[3,1]},c:['AB','AC','AD','BE','CE','CF','DF','EG','FG']},4],[{n:{A:[0,1],B:[1,0],C:[1,2],D:[2,0],E:[2,2],F:[3,1]},c:['AB','AC','BD','BE','CD','CE','DF','EF']},4],[{n:{A:[0,1],B:[1,0],C:[1,1],D:[1,2],E:[2,0],F:[2,2],G:[3,1]},c:['AB','AC','AD','BE','CE','DF','EG','FG']},3]]);return{d:`Một quần xã có lưới thức ăn như hình, A là sinh vật sản xuất, mỗi chuỗi kết thúc ở mắt xích cuối cùng.${hinhLuoiTA(T[0])}`,h:'số chuỗi thức ăn trong lưới thức ăn này',a:T[1],u:'chuỗi',w:[T[1]+1,T[1]-1,T[1]+2],s:`Đếm các đường đi từ A đến mắt xích cuối: ${T[1]} chuỗi.`}}]});
}
HD(27,{h1:['TH','Vì sao khi khảo sát quần xã nên chia nhóm quan sát ở nhiều thời điểm trong ngày?','Vì các loài hoạt động ở những thời điểm khác nhau.',['Vì cây xanh chỉ có vào buổi sáng.','Vì ban đêm quần xã không có sinh vật.','Vì số loài tăng gấp đôi mỗi giờ.'],'Có loài hoạt động ban ngày, có loài hoạt động ban đêm.'],
 h2:['VD','Nhóm vẽ mũi tên từ “ếch” đến “châu chấu” trong chuỗi thức ăn. Cần sửa thế nào?','Vẽ mũi tên từ châu chấu đến ếch.',['Giữ nguyên.','Bỏ châu chấu khỏi chuỗi.','Vẽ mũi tên hai chiều.'],'Mũi tên chỉ hướng truyền vật chất, năng lượng từ thức ăn đến sinh vật tiêu thụ.']});
CTL(27,{t1:['VD','Trong một ao có: thực vật phù du, động vật phù du, cá mè hoa (ăn động vật phù du), cá mè trắng (ăn thực vật phù du), cá quả (ăn cá mè).',[
  ['Viết hai chuỗi thức ăn có trong ao.',[['Thực vật phù du → động vật phù du → cá mè hoa → cá quả.',.25],['Thực vật phù du → cá mè trắng → cá quả.',.25]]],
  ['Muốn tăng sản lượng cá mè hoa cần làm gì? Giải thích.',[['Hạn chế số lượng cá quả (vật ăn thịt cá mè).',.25],['Tạo điều kiện cho phù du phát triển, giảm cá mè trắng để tăng thức ăn cho động vật phù du.',.25]]]]]});
/* ---------------- Bài 28. Hệ sinh thái ---------------- */
KP(28,'p','NB','hệ sinh thái',[
  ['Hệ sinh thái gồm quần xã sinh vật và môi trường vô sinh của quần xã.','Hệ sinh thái chỉ gồm các loài động vật trong một khu vực.','Có trao đổi vật chất và năng lượng giữa các thành phần.'],
  ['Thành phần hữu sinh gồm sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân giải.','Thành phần hữu sinh gồm ánh sáng, nhiệt độ, nước.','Ánh sáng, nhiệt độ là thành phần vô sinh.'],
  ['Hệ sinh thái là hệ mở, luôn trao đổi vật chất và năng lượng với bên ngoài.','Hệ sinh thái là hệ kín, không trao đổi với bên ngoài.','Nhận năng lượng ánh sáng, vật chất từ môi trường.'],
  ['Hệ sinh thái nhân tạo thường có độ đa dạng thấp hơn hệ sinh thái tự nhiên.','Hệ sinh thái nhân tạo thường có độ đa dạng cao hơn hệ sinh thái tự nhiên.','Ví dụ: đồng ruộng chỉ trồng một loại cây.'],
  ['Hệ sinh thái nhân tạo cần con người bổ sung vật chất, năng lượng để duy trì.','Hệ sinh thái nhân tạo tự duy trì tốt hơn hệ sinh thái tự nhiên.','Tưới nước, bón phân, làm cỏ.'],
  ['Vi khuẩn lam, tảo là sinh vật sản xuất ở hệ sinh thái nước.','Cá ăn tảo là sinh vật sản xuất ở hệ sinh thái nước.','Chúng tự tổng hợp chất hữu cơ nhờ quang hợp.']]);
BG(28,'b',['NB','TH'],{a:'Trong hệ sinh thái, # là',b:'Trong hệ sinh thái, thành phần nào sau đây là #?',c:'các thành phần của hệ sinh thái',p:'Trong hệ sinh thái, # là @'},[
  ['cây xanh','sinh vật sản xuất'],['vi khuẩn hoại sinh, nấm','sinh vật phân giải'],['trâu, bò, thỏ','sinh vật tiêu thụ bậc 1 (ăn thực vật)'],['hổ, đại bàng','sinh vật tiêu thụ bậc cao (ăn thịt)'],['khí hậu, đất, nước','thành phần vô sinh']]);
PL(28,'l',['NB','TH'],{n:'Hệ sinh thái',p:'là hệ sinh thái tự nhiên',kp:'là hệ sinh thái nhân tạo',g:'Hệ sinh thái nhân tạo do con người tạo ra, chăm sóc'},['rừng nhiệt đới','rạn san hô','thảo nguyên','rừng ngập mặn nguyên sinh'],['đồng lúa','ao nuôi tôm','bể cá cảnh','công viên trong thành phố']);
CH(28,{
  q1:['VD',[
    ['Một bể cá cảnh muốn trở thành hệ sinh thái tương đối ổn định cần có thêm','cây thuỷ sinh và vi sinh vật phân giải',['nhiều cá ăn thịt hơn','nước cất','thật nhiều thức ăn cho cá'],'Bổ sung sinh vật sản xuất, sinh vật phân giải.'],
    ['Hệ sinh thái nào sau đây có khả năng tự điều chỉnh cao nhất?','rừng mưa nhiệt đới',['ruộng lúa','ao nuôi cá tra','vườn hoa hồng'],'Thành phần loài đa dạng, lưới thức ăn phức tạp.'],
    ['Nếu không có sinh vật phân giải, hệ sinh thái sẽ','tích tụ xác sinh vật và thiếu chất dinh dưỡng cho cây',['phát triển nhanh hơn','không thay đổi','có nhiều khoáng chất hơn'],'Vật chất không được tuần hoàn.']]],
  q2:['TH',[
    ['Nguồn năng lượng chủ yếu cung cấp cho phần lớn hệ sinh thái trên cạn là','ánh sáng mặt trời',['nhiệt từ lòng đất','năng lượng gió','phân bón'],'Sinh vật sản xuất chuyển quang năng thành hoá năng.'],
    ['Hệ sinh thái đáy biển sâu quanh miệng phun nhiệt có sinh vật sản xuất là','vi khuẩn hoá tổng hợp',['tảo lục','thực vật có hoa','động vật phù du'],'Ở đó không có ánh sáng.'],
    ['Ruộng lúa cần được bón phân thường xuyên vì','một lượng lớn chất dinh dưỡng bị lấy đi theo sản phẩm thu hoạch',['cây lúa không hấp thụ khoáng','đất không có vi sinh vật','lúa không quang hợp'],'Vật chất không được trả lại hết cho đất.']]],
  q3:['NB',[
    ['Kích thước của một hệ sinh thái','rất đa dạng, từ một giọt nước ao đến cả Trái Đất',['luôn lớn hơn 1 km^2','luôn bằng một khu rừng','không vượt quá 1 ha'],'Miễn là có đủ các thành phần và sự trao đổi giữa chúng.'],
    ['Sinh vật nào sau đây thuộc nhóm sinh vật tiêu thụ?','châu chấu',['cây ngô','nấm hoại sinh','vi khuẩn lam'],'Châu chấu ăn thực vật.'],
    ['Thành phần nào sau đây là chất hữu cơ trong môi trường của hệ sinh thái?','mùn bã',['nước','O2','ánh sáng'],'Xác, chất thải sinh vật đang phân huỷ.']]]});
DT(28,{d1:['VD','Bể thuỷ sinh kín đặt gần cửa sổ gồm: nước, sỏi, rong, ốc nhỏ, tép và vi khuẩn. Bể tồn tại được nhiều tháng mà không cần cho ăn.',[
  ['Rong là sinh vật sản xuất của hệ sinh thái này.','Tép là sinh vật sản xuất của hệ sinh thái này.','Rong quang hợp tạo chất hữu cơ và O2.'],
  ['Vi khuẩn phân giải chất thải thành chất khoáng cho rong.','Vi khuẩn làm bể mất hết chất khoáng.','Nhờ đó vật chất được quay vòng.'],
  ['Nếu đặt bể vào phòng tối hoàn toàn, tép sẽ chết dần.','Nếu đặt bể vào phòng tối hoàn toàn, bể vẫn ổn định như cũ.','Rong không quang hợp, thiếu O2 và thức ăn.'],
  ['Bể vẫn cần nguồn năng lượng ánh sáng từ bên ngoài.','Bể không cần nhận năng lượng từ bên ngoài.','Hệ sinh thái là hệ mở về năng lượng.']]]});
DB(28,{d2:['TH',r=>({d:`So sánh hai hệ sinh thái:${hinhBangS([['Đặc điểm','Hệ sinh thái X','Hệ sinh thái Y'],['Số loài','Rất nhiều','Ít'],['Nguồn bổ sung','Không cần','Phân bón, nước tưới'],['Lưới thức ăn','Phức tạp','Đơn giản']])}`,i:[
  ['Hệ sinh thái Y là hệ sinh thái nhân tạo.','Hệ sinh thái X là hệ sinh thái nhân tạo.','Y cần con người bổ sung phân bón, nước.'],
  ['Hệ sinh thái X ổn định hơn hệ sinh thái Y.','Hệ sinh thái Y ổn định hơn hệ sinh thái X.','X có nhiều loài, lưới thức ăn phức tạp.'],
  ['Hệ sinh thái Y dễ bị sâu bệnh bùng phát.','Hệ sinh thái Y không bao giờ có sâu bệnh.','Độ đa dạng thấp, ít thiên địch.'],
  ['Cả hai hệ sinh thái đều có sinh vật sản xuất.','Chỉ hệ sinh thái X có sinh vật sản xuất.','Cây trồng là sinh vật sản xuất của Y.']]})]});
BT(28,{n1:[['NB','TH'],r=>{const L=r.pick([[['cỏ','cây bụi','tảo'],['thỏ','châu chấu','cáo','rắn'],['nấm','vi khuẩn hoại sinh']],[['lúa','cỏ lồng vực'],['sâu cuốn lá','ếch','rắn'],['vi khuẩn hoại sinh','nấm mốc']],[['rong','tảo lục','bèo'],['ốc','cá rô'],['vi khuẩn hoại sinh']]]),k=r.int(0,2),A=r.shuffle(L.flat());return{d:`Trong một hệ sinh thái có các sinh vật: ${A.join(', ')}.`,h:`số loài/nhóm thuộc ${['sinh vật sản xuất','sinh vật tiêu thụ','sinh vật phân giải'][k]}`,a:L[k].length,u:'nhóm',w:[1,2,3,4,5].filter(x=>x!==L[k].length).slice(0,4),s:`Gồm ${L[k].length} nhóm: ${L[k].join(', ')}.`}}]});
CTL(28,{t1:['VD','Gia đình em có một vườn rau và một ao cá.',[
  ['Nêu các thành phần của hệ sinh thái ao cá.',[['Vô sinh: nước, ánh sáng, nhiệt độ, O2, bùn, chất hữu cơ.',.25],['Hữu sinh: tảo, rong (sản xuất); cá, tôm, ốc (tiêu thụ); vi khuẩn, nấm (phân giải).',.25]]],
  ['Đề xuất cách kết hợp vườn và ao để tận dụng vật chất.',[['Dùng bùn ao, nước ao tưới, bón cho rau.',.25],['Dùng rau già, cỏ, lá làm thức ăn cho cá; hạn chế thuốc bảo vệ thực vật để không gây độc cho ao.',.25]]]]]});
/* ---------------- Bài 29. Trao đổi vật chất và chuyển hoá năng lượng trong hệ sinh thái ---------------- */
KP(29,'p','NB','trao đổi vật chất và chuyển hoá năng lượng trong hệ sinh thái',[
  ['Năng lượng truyền một chiều qua các bậc dinh dưỡng và không được tái sử dụng.','Năng lượng được quay vòng, tái sử dụng nhiều lần trong hệ sinh thái.','Vật chất mới được tuần hoàn.'],
  ['Càng lên bậc dinh dưỡng cao, năng lượng càng giảm.','Càng lên bậc dinh dưỡng cao, năng lượng càng tăng.','Do mất mát qua hô hấp, chất thải, phần rơi rụng.'],
  ['Hiệu suất sinh thái giữa hai bậc dinh dưỡng liền kề trung bình khoảng 10%.','Hiệu suất sinh thái giữa hai bậc dinh dưỡng liền kề khoảng 90%.','Phần lớn năng lượng bị thất thoát.'],
  ['Bậc dinh dưỡng cấp 1 là sinh vật sản xuất.','Bậc dinh dưỡng cấp 1 là động vật ăn thực vật.','Động vật ăn thực vật thuộc bậc dinh dưỡng cấp 2.'],
  ['Tháp năng lượng luôn có dạng đáy lớn, đỉnh nhỏ.','Tháp số lượng luôn có dạng đáy lớn, đỉnh nhỏ.','Tháp số lượng, tháp sinh khối có thể đảo ngược.'],
  ['Lưới thức ăn gồm nhiều chuỗi thức ăn có mắt xích chung.','Lưới thức ăn chỉ gồm một chuỗi thức ăn duy nhất.','Quần xã càng đa dạng thì lưới càng phức tạp.'],
  ['Chuỗi thức ăn có thể bắt đầu bằng mùn bã hữu cơ.','Mọi chuỗi thức ăn đều bắt đầu bằng cây xanh.','Ví dụ: mùn bã → giun đất → gà → cáo.']]);
BG(29,'b',['TH','VD'],{a:'Trong chuỗi: lúa → chuột → rắn → đại bàng, # là',b:'Trong chuỗi: lúa → chuột → rắn → đại bàng, sinh vật nào là #?',c:'bậc dinh dưỡng trong chuỗi thức ăn',p:'Trong chuỗi lúa → chuột → rắn → đại bàng, # là @'},[
  ['lúa','sinh vật thuộc bậc dinh dưỡng cấp 1'],['chuột','sinh vật tiêu thụ bậc 1'],['rắn','sinh vật tiêu thụ bậc 2'],['đại bàng','sinh vật thuộc bậc dinh dưỡng cấp 4']]);
CH(29,{
  q1:['TH',[
    ['Chuỗi thức ăn trong tự nhiên thường ngắn (ít hơn 6 mắt xích) vì','năng lượng mất mát lớn qua mỗi bậc dinh dưỡng',['số loài trong tự nhiên rất ít','sinh vật sản xuất không đủ ánh sáng','sinh vật phân giải ăn hết'],'Bậc cao không còn đủ năng lượng để duy trì quần thể.'],
    ['Phần lớn năng lượng ở mỗi bậc dinh dưỡng bị mất do','hô hấp, toả nhiệt',['tích luỹ trong cơ thể','chuyển lên bậc trên','quay về Mặt Trời'],'Khoảng 70% năng lượng mất qua hô hấp.'],
    ['Tháp sinh khối ở hệ sinh thái nước có thể đảo ngược vì','thực vật phù du có sinh khối nhỏ nhưng sinh sản rất nhanh',['cá không ăn phù du','nước không có ánh sáng','động vật phù du quang hợp được'],'Vòng đời ngắn, liên tục được thay thế.']]],
  q2:['VD',[
    ['Để nuôi được nhiều người nhất trên cùng một diện tích, nên','dùng ngũ cốc làm thức ăn trực tiếp cho người',['dùng ngũ cốc nuôi bò rồi lấy thịt','dùng cỏ nuôi bò rồi lấy sữa','dùng cá lớn ăn cá bé'],'Chuỗi thức ăn càng ngắn thì thất thoát năng lượng càng ít.'],
    ['Chất độc khó phân huỷ như DDT tích luỹ nhiều nhất ở','sinh vật thuộc bậc dinh dưỡng cao nhất',['sinh vật sản xuất','sinh vật tiêu thụ bậc 1','sinh vật phân giải'],'Hiện tượng khuếch đại sinh học.'],
    ['Trong chuỗi: tảo → giáp xác → cá mòi → cá mập, nếu tảo bị nhiễm độc thuỷ ngân thì người ăn loài nào nguy hiểm nhất?','cá mập',['tảo','giáp xác','cá mòi'],'Chất độc tích luỹ tăng dần qua các bậc.'],
    ['Trong một ao, để cá mè trắng (ăn thực vật phù du) đạt sản lượng cao hơn cá quả (ăn cá con) là do','cá mè trắng ở bậc dinh dưỡng thấp hơn',['cá mè trắng ở bậc dinh dưỡng cao hơn','cá quả không hô hấp','cá mè trắng sống lâu hơn'],'Càng gần sinh vật sản xuất, năng lượng nhận được càng lớn.']]]});
BT(29,{
  n1:[['TH','TH'],r=>{const H=r.pick([5,8,10,12,15,20]),A=r.pick([1000,2000,5000,10000,20000]),B=A*H/100;return{d:`Trong một hệ sinh thái, năng lượng ở bậc dinh dưỡng cấp 2 là ${so(A)} kcal/m^2/năm, ở bậc dinh dưỡng cấp 3 là ${so(B)} kcal/m^2/năm.`,h:'hiệu suất sinh thái giữa bậc dinh dưỡng cấp 3 và cấp 2',a:H,u:'%',w:[100-H,H/10,H+5,H*2],s:`${so(B)} : ${so(A)} · 100% = ${H}%.`}}],
  n2:[['VD','VD'],r=>{const S=r.pick([1,2,3,4,5])*1e6,h1=.01,a=S*r.pick([.01]),k=r.int(1,2),v=a*.1**k;return{d:`Một đồng cỏ nhận ${so(S)} kcal/m^2/năm từ ánh sáng. Sinh vật sản xuất tích luỹ được 1% năng lượng này; hiệu suất sinh thái ở các bậc tiếp theo đều là 10%.`,h:`năng lượng tích luỹ ở sinh vật tiêu thụ bậc ${k}`,a:v,u:'kcal/m^2/năm',w:[v*10,v/10,v*5,v*2],s:`${so(S)} · 1% = ${so(a)}; ${so(a)} ${Array(k).fill('· 10%').join(' ')} = ${so(v)} kcal/m^2/năm.`}}],
  n3:['VDC',r=>{const a=r.pick([2,3,4,5])*1e6,h=[r.pick([.8,.9,1.2]),r.pick([10,12,15]),r.pick([10,8])];const p=a*h[0]/100,c1=p*h[1]/100,c2=c1*h[2]/100;return{d:`Năng lượng ánh sáng chiếu xuống một hệ sinh thái là ${so(a)} kcal/m^2/ngày. Hiệu suất quang hợp tích luỹ của sinh vật sản xuất là ${so(h[0])}%, hiệu suất sinh thái ở sinh vật tiêu thụ bậc 1 là ${h[1]}%, bậc 2 là ${h[2]}%.`,h:'năng lượng ở sinh vật tiêu thụ bậc 2',a:lam(c2,0),u:'kcal/m^2/ngày',w:[lam(c1,0),lam(c2/10,1),lam(c2*2,0)],s:`${so(a)} · ${so(h[0])}% · ${h[1]}% · ${h[2]}% = ${so(lam(c2,1))} kcal/m^2/ngày.`}}],
  n4:['VDC',r=>{const m=r.pick([1,2,3,5]),H=r.pick([10,20]);return{d:`Trong chuỗi thức ăn: cỏ → thỏ → cáo, hiệu suất chuyển hoá sinh khối giữa các bậc là ${H}%.`,h:`khối lượng cỏ cần để tạo ra ${m} kg sinh khối cáo`,a:m*(100/H)**2,u:'kg',w:[m*100/H,m*(100/H)**3,2*m*100/H],s:`${m} : ${H}% : ${H}% = ${m*(100/H)**2} kg.`}}]});
{
const LU=hinhLuoiTA({n:{A:[0,1],B:[1,0],C:[1,1],D:[1,2],E:[2,0],F:[2,2],G:[3,1]},c:['AB','AC','AD','BE','CE','CF','DF','EG','FG']});
DB(29,{d1:['VD',r=>({d:`Sơ đồ lưới thức ăn của một quần xã trên cạn, A là sinh vật sản xuất.${LU}`,i:[
  ['Lưới thức ăn có 4 chuỗi thức ăn.','Lưới thức ăn có 3 chuỗi thức ăn.','ABEG, ACEG, ACFG, ADFG.'],
  ['Mỗi chuỗi thức ăn đều có 4 mắt xích.','Có chuỗi thức ăn gồm 5 mắt xích.','A → tiêu thụ bậc 1 → tiêu thụ bậc 2 → G.'],
  ['Loài G thuộc bậc dinh dưỡng có tổng năng lượng thấp nhất.','Loài G thuộc bậc dinh dưỡng có tổng năng lượng cao nhất.','Năng lượng giảm dần qua các bậc.'],
  ['Nếu loài C bị tuyệt diệt, loài E và F vẫn còn thức ăn.','Nếu loài C bị tuyệt diệt, loài E và F đều mất hết thức ăn.','E còn B, F còn D.']]})],
 d2:['VD',r=>{const A=r.pick([20000,24000,30000]),B=A/10,C=r.pick([200,300,240]),D=C/10;return{d:`Năng lượng (kcal/m²/năm) ở các bậc dinh dưỡng của một hệ sinh thái:${hinhBangS([['Bậc dinh dưỡng','Cấp 1','Cấp 2','Cấp 3','Cấp 4'],['Năng lượng',so(A),so(B),so(C),so(D)]])}`,i:[
  ['Hiệu suất sinh thái giữa cấp 2 và cấp 1 là 10%.','Hiệu suất sinh thái giữa cấp 2 và cấp 1 là 90%.',`${so(B)} : ${so(A)} = 10%.`],
  ['Phần lớn năng lượng ở mỗi bậc không chuyển được lên bậc trên.','Toàn bộ năng lượng ở mỗi bậc được chuyển lên bậc trên.','Mất qua hô hấp, chất thải, phần không được ăn.'],
  ['Tháp năng lượng của hệ sinh thái này có đáy lớn, đỉnh nhỏ.','Tháp năng lượng của hệ sinh thái này bị đảo ngược.','Năng lượng giảm dần từ cấp 1 đến cấp 4.'],
  ['Khó có thêm bậc dinh dưỡng cấp 6, cấp 7 vì năng lượng còn lại quá ít.','Có thể có thêm nhiều bậc dinh dưỡng vì năng lượng tăng dần.',`Ở cấp 4 chỉ còn ${so(D)} kcal/m²/năm.`]]}}]});
}
CTL(29,{t1:['VD','Trên một cánh đồng có chuỗi thức ăn: lúa → châu chấu → ếch → rắn.',[
  ['Vì sao số lượng rắn ít hơn nhiều so với châu chấu?',[['Năng lượng giảm dần qua mỗi bậc dinh dưỡng do hô hấp, bài tiết, phần không được sử dụng.',.25],['Rắn ở bậc cao nhất nhận được ít năng lượng nhất nên chỉ duy trì được số lượng ít.',.25]]],
  ['Nếu ếch bị bắt quá nhiều, điều gì xảy ra với lúa? Giải thích.',[['Châu chấu tăng mạnh do mất vật ăn thịt.',.25],['Lúa bị phá hại nhiều hơn, năng suất giảm; rắn thiếu thức ăn nên giảm.',.25]]]]]});
/* ---------------- Bài 30. Diễn thế sinh thái ---------------- */
KP(30,'p','NB','diễn thế sinh thái',[
  ['Diễn thế sinh thái là quá trình biến đổi tuần tự của quần xã qua các giai đoạn, tương ứng với biến đổi của môi trường.','Diễn thế sinh thái là sự thay đổi số lượng cá thể của một quần thể.','Quần xã này thay thế quần xã khác.'],
  ['Diễn thế nguyên sinh bắt đầu từ môi trường chưa có sinh vật.','Diễn thế nguyên sinh bắt đầu từ môi trường đã có quần xã sinh vật.','Ví dụ: đảo núi lửa mới hình thành.'],
  ['Diễn thế thứ sinh xuất hiện ở môi trường đã có quần xã sinh vật từng sống.','Diễn thế thứ sinh xuất hiện ở môi trường hoàn toàn trống trơn.','Ví dụ: rừng bị cháy, nương rẫy bỏ hoang.'],
  ['Nguyên nhân bên trong của diễn thế là cạnh tranh gay gắt giữa các loài.','Nguyên nhân bên trong của diễn thế là bão, lũ lụt, cháy rừng.','Bão, lũ, cháy là nguyên nhân bên ngoài.'],
  ['Giai đoạn cuối của diễn thế nguyên sinh thường là quần xã tương đối ổn định (đỉnh cực).','Giai đoạn cuối của diễn thế nguyên sinh luôn là quần xã tiên phong.','Quần xã tiên phong là giai đoạn đầu.'],
  ['Hoạt động khai thác quá mức của con người có thể gây diễn thế suy thoái.','Hoạt động của con người không ảnh hưởng đến diễn thế.','Con người có thể điều khiển diễn thế theo hướng có lợi hoặc có hại.']]);
BG(30,'b',['TH','VD'],{a:'Quá trình # là',b:'Quá trình nào sau đây là #?',c:'các loại diễn thế sinh thái',p:'Quá trình # là @'},[
  ['quần xã hình thành trên đảo núi lửa mới','diễn thế nguyên sinh'],['nương rẫy bỏ hoang mọc cỏ, cây bụi rồi thành rừng','diễn thế thứ sinh theo hướng phục hồi'],['rừng lim bị chặt trụi dần thành trảng cỏ','diễn thế thứ sinh theo hướng suy thoái'],['số lượng ếch tăng vào mùa mưa','biến động số lượng cá thể, không phải diễn thế']]);
CH(30,{
  q1:['VD',[
    ['Trình tự diễn thế ở một đảo núi lửa mới là','địa y, rêu → cỏ → cây bụi → cây gỗ',['cây gỗ → cây bụi → cỏ → địa y','cỏ → cây gỗ → địa y → cây bụi','cây bụi → rêu → cây gỗ → cỏ'],'Sinh vật tiên phong tạo đất cho sinh vật đến sau.'],
    ['Một hồ nước cạn dần do bồi lắng, thành phần loài thay đổi từ sinh vật nước sang cây thân cỏ, cây gỗ. Đây là','diễn thế sinh thái',['biến động theo chu kì','thường biến','tiến hoá lớn'],'Môi trường và quần xã cùng biến đổi.'],
    ['Để phục hồi nhanh rừng trên đất trống, đồi trọc ở Việt Nam, nên trồng trước loài','keo, thông: ưa sáng, chịu hạn',['lim, sến: ưa bóng khi non','cây ưa ẩm dưới tán','rong, bèo'],'Cây tiên phong cải tạo đất, tạo bóng cho cây sau.'],
    ['Đốt nương làm rẫy nhiều lần trên cùng một khu đất dẫn đến','đất bạc màu, quần xã bị suy thoái',['rừng phục hồi nhanh hơn','số loài tăng lên','độ ẩm đất tăng'],'Diễn thế thứ sinh theo hướng suy thoái.']]],
  q2:['TH',[
    ['Trong diễn thế nguyên sinh, xu hướng thường thấy là','độ đa dạng tăng, lưới thức ăn phức tạp dần',['độ đa dạng giảm, lưới thức ăn đơn giản dần','sinh khối giảm dần','chỉ còn một loài'],'Quần xã ngày càng ổn định.'],
    ['Nhóm loài được ví là “tự đào huyệt chôn mình” trong diễn thế là','loài ưu thế',['loài ngẫu nhiên','loài phân giải','loài kí sinh'],'Loài ưu thế làm biến đổi môi trường, tạo điều kiện cho loài khác thay thế.'],
    ['Ý nghĩa của nghiên cứu diễn thế sinh thái là','dự đoán quần xã trong tương lai để khai thác, bảo vệ hợp lí',['tạo ra loài mới','tính tuổi của Trái Đất','xác định kiểu gene'],'Chủ động khắc phục biến đổi bất lợi.']]],
  q3:['NB',[
    ['Quần xã xuất hiện đầu tiên trong diễn thế nguyên sinh gọi là','quần xã tiên phong',['quần xã đỉnh cực','quần xã suy thoái','quần xã nhân tạo'],'Thường gồm địa y, rêu, vi khuẩn lam.'],
    ['Nguyên nhân bên ngoài gây ra diễn thế sinh thái là','cháy rừng, bão, lũ, khai thác của con người',['cạnh tranh giữa các loài','sự sinh sản của loài ưu thế','quan hệ hỗ trợ cùng loài'],'Cạnh tranh giữa các loài là nguyên nhân bên trong.'],
    ['Diễn thế sinh thái là sự thay thế lần lượt của','các quần xã',['các cá thể trong đàn','các kiểu gene trong quần thể','các tế bào trong cơ thể'],'Tương ứng với sự biến đổi của môi trường.']]]});
BT(30,{n1:[['TH','VD'],r=>{const a=r.int(2,5),b=r.int(5,12),c=r.int(20,40);return{d:`Trên một nương rẫy bỏ hoang, giai đoạn cỏ kéo dài ${a} năm, giai đoạn cây bụi ${b} năm, giai đoạn cây gỗ ưa sáng ${c} năm, sau đó bắt đầu hình thành rừng nhiều tầng.`,h:'thời gian từ khi bỏ hoang đến khi bắt đầu có rừng nhiều tầng',a:a+b+c,u:'năm',w:[b+c,a+c,a+b],s:`${a} + ${b} + ${c} = ${a+b+c} năm.`}}]});
DB(30,{d1:['VD',r=>{return{d:`Số loài thực vật và độ che phủ trên một khu đất sau khi rừng bị cháy hoàn toàn:${hinhBangS([['Thời gian (năm)','1','5','15','40','60'],['Số loài thực vật',4,9,18,37,38],['Độ che phủ (%)',15,40,65,90,92]])}`,i:[
  ['Đây là diễn thế thứ sinh.','Đây là diễn thế nguyên sinh.','Khu đất đã từng có rừng.'],
  ['Độ đa dạng của quần xã tăng dần.','Độ đa dạng của quần xã giảm dần.','Số loài tăng từ 4 lên 38.'],
  ['Từ năm 40 đến năm 60, quần xã tương đối ổn định.','Từ năm 40 đến năm 60, quần xã thay đổi mạnh nhất.','Số loài và độ che phủ gần như không đổi.'],
  ['Các loài cỏ ưa sáng chiếm ưu thế ở những năm đầu.','Các loài cây ưa bóng chiếm ưu thế ở những năm đầu.','Khi đó đất trống, nhiều ánh sáng.']]}}],
 d2:['TH',r=>({d:'Sau khi núi lửa phun trào, một hòn đảo bị phủ dung nham, không còn sinh vật nào. Các năm sau, vi khuẩn lam, địa y xuất hiện, rồi đến rêu, dương xỉ, cây bụi và cây gỗ; chim, côn trùng cũng dần đến sống.',i:[
  ['Vi khuẩn lam, địa y là sinh vật tiên phong.','Cây gỗ là sinh vật tiên phong.','Chúng sống được trên đá, tạo lớp đất đầu tiên.'],
  ['Quá trình trên là diễn thế nguyên sinh.','Quá trình trên là diễn thế thứ sinh.','Bắt đầu từ môi trường không có sinh vật.'],
  ['Hoạt động của sinh vật giai đoạn trước làm đất dày và giàu mùn hơn.','Sinh vật giai đoạn trước không ảnh hưởng đến môi trường đất.','Tạo điều kiện cho loài đến sau.'],
  ['Các mầm sinh vật đến đảo nhờ gió, nước, chim.','Các loài sinh vật tự phát sinh từ dung nham.','Bào tử, hạt được phát tán từ nơi khác.']]})]});
CTL(30,{t1:['VD','Một khu rừng ở địa phương bị cháy, sau đó được khoanh nuôi, bảo vệ.',[
  ['Dự đoán các giai đoạn biến đổi của quần xã thực vật ở khu rừng này.',[['Đầu tiên là trảng cỏ, sau đó là cây bụi.',.25],['Tiếp theo là cây gỗ nhỏ ưa sáng, cuối cùng là rừng nhiều tầng tương đối ổn định.',.25]]],
  ['Con người cần làm gì để rừng phục hồi nhanh?',[['Cấm chặt phá, chăn thả, phòng cháy; làm giàu rừng bằng trồng bổ sung cây bản địa.',.25],['Chống xói mòn, giữ độ ẩm cho đất.',.25]]]]]});
/* ---------------- Bài 31. Sinh quyển, khu sinh học và chu trình sinh – địa – hoá ---------------- */
KP(31,'p','NB','sinh quyển, khu sinh học và chu trình sinh – địa – hoá',[
  ['Sinh quyển gồm toàn bộ sinh vật và môi trường vô sinh nơi chúng sống trên Trái Đất.','Sinh quyển chỉ gồm thực vật trên cạn.','Gồm một phần khí quyển, thuỷ quyển, thạch quyển.'],
  ['Khu sinh học trên cạn được phân chia chủ yếu dựa vào khí hậu và thảm thực vật.','Khu sinh học trên cạn được phân chia theo biên giới quốc gia.','Nhiệt độ và lượng mưa quyết định thảm thực vật.'],
  ['Chu trình sinh – địa – hoá là vòng tuần hoàn vật chất giữa quần xã và môi trường.','Chu trình sinh – địa – hoá là vòng tuần hoàn năng lượng.','Năng lượng chỉ truyền một chiều.'],
  ['Carbon đi vào quần xã chủ yếu dưới dạng CO2 qua quang hợp.','Carbon đi vào quần xã chủ yếu dưới dạng CO qua hô hấp.','CO2 trở lại khí quyển qua hô hấp, phân giải, đốt nhiên liệu.'],
  ['Thực vật hấp thụ nitrogen chủ yếu ở dạng NH4^+ và NO3^-.','Thực vật hấp thụ trực tiếp N2 từ không khí.','N2 phải được vi khuẩn cố định thành NH4^+.'],
  ['Vi khuẩn phản nitrate hoá chuyển NO3^- thành N2.','Vi khuẩn cố định đạm chuyển NO3^- thành N2.','Quá trình này trả N2 về khí quyển, làm đất mất đạm.'],
  ['Một phần carbon tách khỏi chu trình, lắng đọng thành than đá, dầu mỏ.','Toàn bộ carbon luôn ở trong khí quyển.','Khi đốt nhiên liệu, CO2 được trả lại nhanh.']]);
BG(31,'b',['NB','TH'],{a:'Khu sinh học # có đặc điểm',b:'Khu sinh học nào có đặc điểm: #?',c:'các khu sinh học trên cạn',p:'Khu sinh học # có đặc điểm @'},[
  ['rừng mưa nhiệt đới','nóng ẩm quanh năm, thực vật nhiều tầng, đa dạng sinh học cao nhất'],['sa mạc','lượng mưa rất thấp, cây có lá biến thành gai'],['đồng rêu hàn đới','lạnh giá quanh năm, chủ yếu có rêu, địa y'],['rừng lá kim phương bắc (taiga)','mùa đông dài, lạnh; cây lá kim chiếm ưu thế'],['savan','có mùa khô kéo dài; cỏ cao xen cây gỗ rải rác']]);
BG(31,'c',['TH','VD'],{a:'Trong chu trình nitrogen, vi khuẩn # có vai trò',b:'Trong chu trình nitrogen, nhóm vi khuẩn nào có vai trò #?',c:'vai trò của vi khuẩn trong chu trình nitrogen',p:'Vi khuẩn # có vai trò @'},[
  ['cố định đạm','chuyển N2 thành NH4^+'],['nitrate hoá','chuyển NH4^+ thành NO3^-'],['phản nitrate hoá','chuyển NO3^- thành N2'],['amôn hoá','phân giải protein, xác sinh vật thành NH4^+']]);
CH(31,{
  q1:['VD',[
    ['Nồng độ CO2 trong khí quyển tăng mạnh từ sau cách mạng công nghiệp chủ yếu do','đốt nhiên liệu hoá thạch và phá rừng',['thực vật quang hợp mạnh hơn','động vật hô hấp nhiều hơn','núi lửa phun liên tục'],'Góp phần gây hiệu ứng nhà kính.'],
    ['Trồng cây họ Đậu xen với cây lương thực có tác dụng','tăng lượng đạm trong đất',['làm mất đạm trong đất','diệt vi khuẩn đất','tăng CO2 không khí'],'Vi khuẩn nốt sần cố định N2.'],
    ['Đất ngập úng lâu ngày thường nghèo đạm vì','thiếu O2 nên vi khuẩn phản nitrate hoá hoạt động mạnh',['vi khuẩn cố định đạm quá nhiều','cây hút quá nhiều đạm','nước chứa nhiều nitrogen'],'Cần làm đất thoáng khí.'],
    ['Để bảo vệ chu trình nước ở đầu nguồn sông, biện pháp quan trọng là','bảo vệ và trồng rừng đầu nguồn',['xây nhà trên đồi','san lấp ao hồ','chặt cây cho nước chảy nhanh'],'Rừng giữ nước, hạn chế lũ, bổ sung nước ngầm.']]],
  q2:['TH',[
    ['Đại dương được coi là “bể chứa” carbon quan trọng vì','hoà tan CO2 và có sinh vật phù du quang hợp',['không có sinh vật','không trao đổi khí với khí quyển','chỉ chứa nước mặn'],'Đại dương hấp thụ một phần lớn CO2 do con người thải ra.'],
    ['Khu sinh học nước ngọt gồm','sông, suối, hồ, ao',['rừng, savan','bãi triều, rạn san hô','sa mạc, đồng cỏ'],'Bãi triều, rạn san hô thuộc khu sinh học nước mặn.'],
    ['Khi đi từ xích đạo về hai cực, độ đa dạng sinh học thường','giảm dần',['tăng dần','không đổi','chỉ tăng ở sa mạc'],'Nhiệt độ, lượng mưa giảm dần.']]]});
BT(31,{n1:[['TH','VD'],r=>{const a=r.pick([280,300,315]),b=a+r.pick([42,56,70,84,105]);const p=lam((b-a)/a*100,1);return{d:`Nồng độ CO2 trong khí quyển tăng từ ${a} ppm lên ${b} ppm.`,h:'phần trăm tăng của nồng độ CO2 (làm tròn đến hàng phần mười)',a:p,u:'%',w:[lam((b-a)/b*100,1),b-a,lam(p*2,1)],s:`(${b} − ${a}) : ${a} · 100% ${ganS((b-a)/a*100,1)}%.`}}]});
DB(31,{d1:['VD',r=>({d:`Lượng CO2 trao đổi hằng năm giữa khí quyển và các nguồn (tỉ tấn carbon, số liệu gần đúng):${hinhBangS([['Quá trình','Thải vào khí quyển','Lấy khỏi khí quyển'],['Sinh vật trên cạn','119','122'],['Đại dương','90','92'],['Đốt nhiên liệu, công nghiệp','9','0']])}`,i:[
  ['Tổng lượng thải vào khí quyển lớn hơn tổng lượng lấy ra.','Tổng lượng thải vào khí quyển nhỏ hơn tổng lượng lấy ra.','218 so với 214 tỉ tấn.'],
  ['Mỗi năm khí quyển tích thêm khoảng 4 tỉ tấn carbon.','Mỗi năm khí quyển mất đi khoảng 4 tỉ tấn carbon.','218 − 214 = 4.'],
  ['Sinh vật trên cạn và đại dương đang giúp hấp thụ bớt CO2 do con người thải ra.','Sinh vật trên cạn là nguyên nhân chính làm CO2 khí quyển tăng.','Lượng lấy ra lớn hơn lượng thải ra ở hai nguồn này.'],
  ['Giảm đốt nhiên liệu hoá thạch giúp hạn chế hiệu ứng nhà kính.','Tăng đốt nhiên liệu hoá thạch giúp cân bằng chu trình carbon.','Đây là nguồn chỉ thải mà không hấp thụ.']]})],
 d2:['TH',r=>({d:'Trong chu trình nitrogen: vi khuẩn X chuyển N2 thành NH4^+; vi khuẩn Y chuyển NH4^+ thành NO3^-; vi khuẩn Z chuyển NO3^- thành N2.',i:[
  ['Vi khuẩn X có thể sống cộng sinh trong rễ cây họ Đậu.','Vi khuẩn Z có thể sống cộng sinh trong rễ cây họ Đậu để cố định đạm.','X là vi khuẩn cố định đạm.'],
  ['Vi khuẩn Y là vi khuẩn nitrate hoá.','Vi khuẩn Y là vi khuẩn phản nitrate hoá.','NH4^+ thành NO3^-.'],
  ['Hoạt động của vi khuẩn Z làm đất mất đạm.','Hoạt động của vi khuẩn Z làm đất giàu đạm.','NO3^- bị chuyển thành N2 bay đi.'],
  ['Xới đất cho thoáng khí giúp hạn chế vi khuẩn Z.','Để đất ngập úng giúp hạn chế vi khuẩn Z.','Z hoạt động mạnh khi thiếu O2.']]})]});
CTL(31,{t1:['VD','Trái Đất đang nóng lên, một nguyên nhân là chu trình carbon bị mất cân bằng.',[
  ['Trình bày con đường carbon đi vào và ra khỏi quần xã sinh vật.',[['Vào: CO2 được thực vật, tảo, vi khuẩn lam hấp thụ qua quang hợp, truyền qua chuỗi thức ăn.',.25],['Ra: CO2 trở lại môi trường qua hô hấp, phân giải xác, đốt cháy chất hữu cơ.',.25]]],
  ['Nêu hai việc học sinh có thể làm để giảm phát thải CO2.',[['Tiết kiệm điện, đi xe đạp, phương tiện công cộng.',.25],['Trồng và chăm sóc cây, phân loại rác, tái sử dụng đồ dùng.',.25]]]]]});
/* ---------------- Bài 32. Thực hành: Thiết kế một hệ sinh thái nhân tạo ---------------- */
KP(32,'p','NB','thực hành thiết kế hệ sinh thái nhân tạo',[
  ['Bể cá có cây thuỷ sinh, cá, ốc và vi khuẩn là một hệ sinh thái nhân tạo.','Một bể nước cất không có sinh vật là một hệ sinh thái.','Hệ sinh thái phải có quần xã sinh vật.'],
  ['Hệ sinh thái nhân tạo cần có đủ sinh vật sản xuất, tiêu thụ và phân giải để vật chất tuần hoàn.','Hệ sinh thái nhân tạo chỉ cần động vật là đủ.','Thiếu một nhóm thì vật chất không tuần hoàn được.'],
  ['Số lượng sinh vật phải phù hợp với thể tích bể.','Càng nhiều cá trong bể thì hệ sinh thái càng ổn định.','Quá nhiều cá gây thiếu O2, dư chất thải.'],
  ['Đặt bể ở nơi có ánh sáng vừa phải để cây quang hợp.','Đặt bể trong tủ kín để cây quang hợp tốt.','Ánh sáng là nguồn năng lượng của hệ.'],
  ['Cần theo dõi và ghi chép sự thay đổi của các sinh vật trong hệ sinh thái.','Sau khi thiết kế xong không cần theo dõi.','Để điều chỉnh các thành phần.'],
  ['Lớp sỏi, bùn đáy bể là nơi sống của vi sinh vật phân giải.','Lớp sỏi, bùn đáy bể chỉ có tác dụng trang trí.','Vi sinh vật phân giải chất thải thành chất khoáng.']]);
BG(32,'b',['TH','VD'],{a:'Trong bể thuỷ sinh, # có vai trò',b:'Trong bể thuỷ sinh, thành phần nào có vai trò #?',c:'vai trò các thành phần trong bể thuỷ sinh',p:'Trong bể thuỷ sinh, # có vai trò @'},[
  ['rong đuôi chó','quang hợp, cung cấp O2 và chất hữu cơ'],['ốc','ăn rêu tảo bám, làm sạch thành bể'],['vi khuẩn dưới lớp sỏi','phân giải chất thải thành chất khoáng'],['đèn chiếu sáng','cung cấp năng lượng cho cây']]);
CH(32,{
  q1:['VD',[
    ['Bể thuỷ sinh có nước đục, mùi hôi, cá nổi đầu. Cách xử lí hợp lí là','giảm số cá và thức ăn thừa, thay một phần nước, bổ sung cây',['cho thêm thức ăn','bỏ hết cây ra','thêm nhiều cá'],'Chất thải quá nhiều, thiếu O2.'],
    ['Rêu tảo mọc quá nhiều trong bể thường do','thừa ánh sáng và chất dinh dưỡng',['thiếu ánh sáng','quá nhiều ốc','nước quá lạnh'],'Giảm thời gian chiếu sáng, thả thêm ốc.'],
    ['Trong hệ sinh thái trên cạn thu nhỏ đặt trong lọ kín, nước quay vòng nhờ','bay hơi, thoát hơi nước rồi ngưng tụ trên thành lọ',['cây tạo ra nước từ đất','ánh sáng biến thành nước','vi khuẩn uống nước'],'Chu trình nước thu nhỏ.']]],
  q2:['TH',[
    ['Thứ tự làm bể thuỷ sinh hợp lí là','rải sỏi, đất nền → trồng cây, cho nước → chờ ổn định → thả cá, ốc',['thả cá → cho nước → trồng cây → rải sỏi','cho nước → thả cá → rải sỏi → trồng cây','trồng cây → thả cá → rải sỏi → cho nước'],'Cần thời gian để vi sinh vật phát triển.'],
    ['Khi dùng nước máy cho bể, cần','để nước vài ngày cho bay hết chlorine',['đun sôi rồi thả cá ngay','cho thêm muối thật nhiều','thêm xà phòng'],'Chlorine diệt vi sinh vật và gây hại cho cá.'],
    ['Dấu hiệu cho thấy hệ sinh thái trong bể ổn định là','nước trong, cây xanh, cá khoẻ trong thời gian dài',['cá nổi đầu vào buổi sáng','cây vàng lá','nước có mùi hôi'],'Các thành phần cân bằng với nhau.']]],
  q3:['NB',[
    ['Sinh vật nào sau đây nên chọn làm sinh vật sản xuất trong bể thuỷ sinh?','rong đuôi chó',['cá bảy màu','ốc','tép cảnh'],'Rong có diệp lục, quang hợp được.'],
    ['Thành phần vô sinh của bể thuỷ sinh là','nước, sỏi, ánh sáng',['rong, bèo','cá, tép','vi khuẩn, nấm'],'Không phải sinh vật.'],
    ['Nên chọn loài cá nào cho bể thuỷ sinh nhỏ?','cá bảy màu',['cá trắm cỏ','cá mập','cá tra'],'Kích thước nhỏ, ít chất thải.']]]});
BT(32,{n1:[['TH','VD'],r=>{const d=r.pick([40,50,60]),w=r.pick([20,30]),h=r.pick([25,30,40]),V=d*w*h/1000,k=r.pick([2,3,5]);if(V%k)return{d:'Bể cá có chiều dài 50 cm, rộng 30 cm, mực nước cao 40 cm. Mỗi con cá nhỏ cần ít nhất 3 lít nước.',h:'số cá tối đa nên thả',a:20,u:'con',w:[60,18,30],s:'V = 50 · 30 · 40 = 60 000 cm^3 = 60 lít. Số cá: 60 : 3 = 20 con.'};return{d:`Bể cá có chiều dài ${d} cm, rộng ${w} cm, mực nước cao ${h} cm. Mỗi con cá nhỏ cần ít nhất ${k} lít nước.`,h:'số cá tối đa nên thả',a:V/k,u:'con',w:[V,V/k+2,V/k*2],s:`V = ${d} · ${w} · ${h} = ${so(d*w*h)} cm^3 = ${so(V)} lít. Số cá: ${so(V)} : ${k} = ${so(V/k)} con.`}}]});
DB(32,{d1:['VD',r=>({d:`Ba nhóm làm bể thuỷ sinh cùng kích thước, đặt cạnh nhau, không cho ăn. Kết quả sau 4 tuần:${hinhBangS([['Bể','Thành phần','Kết quả'],['1','Rong, tép, ốc, bùn đáy','Tép sống khoẻ, nước trong'],['2','Tép, ốc, bùn đáy','Tép chết hết sau 1 tuần'],['3','Rong, 40 con tép, ốc, bùn đáy','Nước đục, nhiều tép chết']])}`,i:[
  ['Bể 2 thiếu sinh vật sản xuất.','Bể 2 thiếu sinh vật tiêu thụ.','Không có rong tạo O2, chất hữu cơ.'],
  ['Kết quả bể 3 cho thấy mật độ tép quá cao làm hệ mất cân bằng.','Kết quả bể 3 cho thấy càng nhiều tép hệ càng ổn định.','Thiếu O2, dư chất thải.'],
  ['Bùn đáy cung cấp vi sinh vật phân giải.','Bùn đáy cung cấp sinh vật sản xuất chính.','Phân giải chất hữu cơ thành chất khoáng cho rong.'],
  ['Bể 1 có đủ ba nhóm sinh vật sản xuất, tiêu thụ, phân giải.','Bể 1 chỉ có sinh vật sản xuất và tiêu thụ.','Rong; tép, ốc; vi sinh vật trong bùn.']]})]});
HD(32,{h1:['TH','Vì sao nên đặt bể thuỷ sinh ở nơi tránh nắng gắt trực tiếp?','Để nước không quá nóng và tảo không phát triển quá mức.',['Để cây không quang hợp.','Để cá không nhìn thấy nhau.','Để nước không bị ngọt.'],'Nhiệt độ cao còn làm giảm O2 hoà tan.'],
 h2:['VD','Muốn biết ánh sáng ảnh hưởng thế nào đến bể thuỷ sinh, cần bố trí thí nghiệm ra sao?','Làm hai bể giống nhau, chỉ khác thời gian chiếu sáng.',['Làm một bể, thay đổi cùng lúc ánh sáng và số cá.','Làm hai bể khác nhau về mọi thành phần.','Làm một bể đặt trong tối.'],'Chỉ thay đổi yếu tố cần nghiên cứu.']});
CTL(32,{t1:['VD','Lớp em được giao thiết kế một bể thuỷ sinh mini đặt trong lớp học.',[
  ['Nêu các thành phần cần có và vai trò của chúng.',[['Rong, cây thuỷ sinh: tạo chất hữu cơ, O2; cá nhỏ, ốc, tép: sinh vật tiêu thụ.',.25],['Sỏi, bùn có vi sinh vật: phân giải chất thải; nước, ánh sáng: môi trường, năng lượng.',.25]]],
  ['Nêu hai việc cần làm để bể duy trì lâu dài.',[['Giữ số lượng cá, tép phù hợp, không cho ăn thừa.',.25],['Chiếu sáng vừa đủ, thay một phần nước định kì, cắt tỉa cây.',.25]]]]]});
/* ---------------- Bài 33. Sinh thái học phục hồi và bảo tồn đa dạng sinh vật ---------------- */
KP(33,'p','NB','sinh thái học phục hồi và bảo tồn đa dạng sinh vật',[
  ['Sinh thái học phục hồi nghiên cứu cách đưa hệ sinh thái bị suy thoái về gần trạng thái tự nhiên ban đầu.','Sinh thái học phục hồi nghiên cứu cách thay rừng bằng khu công nghiệp.','Mục tiêu là phục hồi chức năng của hệ sinh thái.'],
  ['Cải tạo sinh học là dùng sinh vật để loại bỏ, làm giảm chất gây ô nhiễm.','Cải tạo sinh học là dùng hoá chất để diệt hết vi sinh vật.','Ví dụ: vi khuẩn phân huỷ dầu loang.'],
  ['Gia tăng sinh học là dùng sinh vật để bổ sung chất thiết yếu cho hệ sinh thái suy thoái.','Gia tăng sinh học là tăng lượng thuốc trừ sâu.','Ví dụ: trồng cây họ Đậu làm giàu đạm cho đất.'],
  ['Bảo tồn tại chỗ là bảo vệ loài trong môi trường sống tự nhiên của chúng.','Bảo tồn tại chỗ là đưa loài vào vườn thú, vườn thực vật.','Vườn thú là bảo tồn chuyển vị.'],
  ['Vườn quốc gia, khu bảo tồn thiên nhiên là hình thức bảo tồn tại chỗ.','Vườn quốc gia, khu bảo tồn thiên nhiên là hình thức bảo tồn chuyển vị.','Bảo vệ cả loài và môi trường sống.'],
  ['Ngân hàng gene, ngân hàng hạt giống là hình thức bảo tồn chuyển vị.','Ngân hàng gene, ngân hàng hạt giống là hình thức bảo tồn tại chỗ.','Lưu giữ nguồn gene ngoài tự nhiên.'],
  ['Mất môi trường sống là nguyên nhân hàng đầu làm suy giảm đa dạng sinh vật.','Trồng rừng là nguyên nhân hàng đầu làm suy giảm đa dạng sinh vật.','Do phá rừng, đô thị hoá, ô nhiễm.']]);
BG(33,'b',['TH','VD'],{a:'Hoạt động # là ví dụ về',b:'Hoạt động nào sau đây là ví dụ về #?',c:'các biện pháp phục hồi và bảo tồn',p:'Hoạt động # là ví dụ về @'},[
  ['dùng vi khuẩn phân huỷ dầu tràn trên biển','cải tạo sinh học'],['trồng cây họ Đậu trên đất bạc màu','gia tăng sinh học'],['thành lập Vườn quốc gia Cúc Phương','bảo tồn tại chỗ'],['lưu giữ hạt giống lúa địa phương trong kho lạnh','bảo tồn chuyển vị'],['xây hành lang nối hai khu rừng bị chia cắt','khắc phục phân mảnh môi trường sống']]);
PL(33,'l',['NB','TH'],{n:'Hình thức',p:'là bảo tồn tại chỗ',kp:'là bảo tồn chuyển vị',g:'Bảo tồn tại chỗ giữ loài trong môi trường sống tự nhiên'},['vườn quốc gia','khu dự trữ thiên nhiên','khu bảo tồn biển','khu bảo tồn loài và sinh cảnh trong rừng'],['vườn thú','vườn thực vật','ngân hàng hạt giống','trung tâm cứu hộ động vật hoang dã']);
CH(33,{
  q1:['VD',[
    ['Đất ở một khu mỏ cũ nhiễm kim loại nặng. Biện pháp cải tạo sinh học phù hợp là','trồng loài cây có khả năng hấp thụ, tích luỹ kim loại nặng rồi thu gom',['trồng rau để ăn','phun thuốc diệt cỏ','đổ thêm đất thải'],'Không dùng cây này làm thức ăn.'],
    ['Hai khu rừng nhỏ bị chia cắt bởi đường cao tốc, quần thể thú trong mỗi khu có nguy cơ','giao phối gần, giảm đa dạng di truyền',['tăng dòng gene','tăng kích thước nhanh','không bị ảnh hưởng'],'Cần xây cầu, hầm cho động vật qua lại.'],
    ['Loài sao la chỉ có ở dãy Trường Sơn và số lượng rất ít. Biện pháp ưu tiên là','bảo vệ rừng nơi sao la sống, chống săn bắt, nhân nuôi bảo tồn',['mở tour săn sao la','đưa tất cả vào nhà dân nuôi','phá rừng để dễ tìm sao la'],'Kết hợp bảo tồn tại chỗ và chuyển vị.'],
    ['Sau khi dọn dầu loang, người ta bổ sung nitrogen, phosphorus vào vùng biển nhằm','giúp vi khuẩn phân huỷ dầu sinh trưởng nhanh',['diệt vi khuẩn','làm dầu nổi lên','tăng độ mặn'],'Vi khuẩn cần khoáng để phát triển.']]],
  q2:['TH',[
    ['Đa dạng sinh vật thể hiện ở ba mức độ là','đa dạng di truyền, đa dạng loài, đa dạng hệ sinh thái',['đa dạng màu sắc, kích thước, tiếng kêu','đa dạng thực vật, động vật, nấm','đa dạng đất, nước, không khí'],'Cần bảo vệ cả ba mức độ.'],
    ['Trước khi phục hồi một khu rừng, bước nào cần làm trước tiên?','khảo sát, xác định nguyên nhân gây suy thoái',['trồng ngay thật nhiều cây ngoại nhập','thả thú ăn thịt','xây khu du lịch'],'Phải loại bỏ nguyên nhân thì phục hồi mới hiệu quả.'],
    ['Nên trồng cây bản địa khi phục hồi rừng vì','cây thích nghi với khí hậu, đất và hỗ trợ các loài địa phương',['cây bản địa không cần nước','cây ngoại lai luôn chết','cây bản địa không có sâu bệnh'],'Tránh nguy cơ loài ngoại lai xâm hại.']]]});
BT(33,{n1:[['TH','VD'],r=>{const S=r.pick([200,400,500,800]),p=r.pick([20,30,40,60]),k=r.pick([5,8,10]);const a=S*p/100;return{d:`Một xã có ${S} ha rừng ngập mặn bị suy thoái, dự kiến phục hồi ${p}% diện tích trong ${k} năm, mỗi năm diện tích như nhau.`,h:'diện tích rừng cần phục hồi mỗi năm',a:a/k,u:'ha',w:[a,S/k,lam((S-a)/k,1)],s:`${S} · ${p}% : ${k} = ${so(a/k)} ha/năm.`}}]});
DB(33,{d1:['VD',r=>({d:`Số lượng cá thể của một loài linh trưởng quý hiếm ở một khu bảo tồn sau khi áp dụng các biện pháp bảo vệ rừng, chống săn bắt.${hinhCot({x:['2000','2005','2010','2015','2020'],y:[250,50],xl:'Năm',yl:'Số cá thể',v:[42,58,90,145,210],so:true})}`,i:[
  ['Số lượng cá thể tăng qua các năm.','Số lượng cá thể giảm qua các năm.','Từ 42 lên 210 cá thể.'],
  ['Từ năm 2000 đến năm 2020, số lượng tăng gấp 5 lần.','Từ năm 2000 đến năm 2020, số lượng tăng gấp 2 lần.','210 : 42 = 5.'],
  ['Khu bảo tồn này là hình thức bảo tồn tại chỗ.','Khu bảo tồn này là hình thức bảo tồn chuyển vị.','Loài sống trong rừng tự nhiên.'],
  ['Dù số lượng tăng, vẫn cần theo dõi đa dạng di truyền của quần thể.','Số lượng tăng thì không cần bảo vệ nữa.','Quần thể từng có rất ít cá thể nên dễ nghèo về di truyền.']]})],
 d2:['VD',r=>({d:'Trong chiến tranh, rừng ngập mặn Cần Giờ (Thành phố Hồ Chí Minh) bị chất độc hoá học phá huỷ gần hết. Từ năm 1978, người dân trồng lại đước, đến năm 2000 Cần Giờ được công nhận là Khu dự trữ sinh quyển thế giới.',i:[
  ['Đây là ví dụ thành công về phục hồi hệ sinh thái.','Đây là ví dụ về diễn thế nguyên sinh.','Trồng lại rừng đã mất.'],
  ['Rừng ngập mặn phục hồi tạo nơi sống cho nhiều loài tôm, cá, chim.','Rừng ngập mặn phục hồi làm giảm số loài động vật.','Rừng là nơi sinh sản, kiếm ăn của nhiều loài.'],
  ['Trồng đước là loài bản địa phù hợp với đất ngập mặn.','Trồng đước là đưa loài ngoại lai xâm hại vào.','Đước là cây phổ biến ở rừng ngập mặn Nam Bộ.'],
  ['Rừng ngập mặn còn giúp chắn sóng, chống xói lở bờ biển.','Rừng ngập mặn làm tăng xói lở bờ biển.','Rễ cây giữ đất, giảm năng lượng sóng.']]})]});
CTL(33,{t1:['VD','Đa dạng sinh vật ở Việt Nam đang bị suy giảm.',[
  ['Phân biệt bảo tồn tại chỗ và bảo tồn chuyển vị, cho ví dụ.',[['Tại chỗ: bảo vệ loài trong môi trường sống tự nhiên; ví dụ Vườn quốc gia Cát Tiên.',.25],['Chuyển vị: đưa loài ra khỏi nơi sống tự nhiên để bảo vệ; ví dụ vườn thú, ngân hàng gene.',.25]]],
  ['Nêu hai việc em có thể làm để bảo vệ đa dạng sinh vật.',[['Không săn bắt, mua bán, sử dụng sản phẩm từ động vật hoang dã; báo cơ quan chức năng khi phát hiện vi phạm.',.25],['Trồng cây, giữ sạch môi trường, tuyên truyền cho người thân.',.25]]]]]});
/* ---------------- Bài 34. Phát triển bền vững ---------------- */
KP(34,'p','NB','phát triển bền vững',[
  ['Phát triển bền vững đáp ứng nhu cầu hiện tại mà không làm tổn hại khả năng đáp ứng nhu cầu của thế hệ tương lai.','Phát triển bền vững là khai thác hết tài nguyên để tăng trưởng nhanh nhất.','Cần nghĩ đến thế hệ sau.'],
  ['Phát triển bền vững kết hợp hài hoà kinh tế, xã hội và bảo vệ môi trường.','Phát triển bền vững chỉ quan tâm đến kinh tế.','Ba trụ cột có quan hệ với nhau.'],
  ['Đất, nước, sinh vật là tài nguyên tái sinh nếu sử dụng hợp lí.','Than đá, dầu mỏ là tài nguyên tái sinh.','Than đá, dầu mỏ hình thành qua hàng triệu năm.'],
  ['Năng lượng mặt trời, gió là nguồn năng lượng sạch, tái tạo.','Năng lượng từ than đá là nguồn năng lượng sạch, tái tạo.','Đốt than thải nhiều CO2, bụi, SO2.'],
  ['Hạn chế gia tăng dân số quá nhanh góp phần phát triển bền vững.','Tăng dân số càng nhanh thì phát triển càng bền vững.','Giảm sức ép lên tài nguyên, môi trường.'],
  ['Nông nghiệp bền vững giảm dùng phân bón, thuốc trừ sâu hoá học.','Nông nghiệp bền vững tăng tối đa thuốc trừ sâu hoá học.','Dùng phân hữu cơ, thiên địch, luân canh.'],
  ['Giáo dục bảo vệ môi trường nhằm nâng cao nhận thức, thay đổi hành vi của mọi người.','Bảo vệ môi trường chỉ là trách nhiệm của cơ quan nhà nước.','Mỗi người dân đều có trách nhiệm.']]);
BG(34,'b',['TH','VD'],{a:'Việc # góp phần',b:'Việc làm nào sau đây góp phần #?',c:'các biện pháp phát triển bền vững',p:'Việc # góp phần @'},[
  ['thay túi nylon bằng túi vải','giảm rác thải nhựa'],['lắp pin mặt trời','giảm phát thải CO2 do đốt nhiên liệu'],['trồng luân canh cây họ Đậu','bảo vệ độ phì nhiêu của đất'],['tưới nhỏ giọt','tiết kiệm nước'],['quy định kích thước mắt lưới khi đánh cá','bảo vệ nguồn lợi thuỷ sản']]);
PL(34,'l',['NB','TH'],{n:'Tài nguyên',p:'là tài nguyên không tái sinh',kp:'là tài nguyên tái sinh hoặc năng lượng vĩnh cửu',g:'Tài nguyên không tái sinh cạn dần sau khi sử dụng'},['than đá','dầu mỏ','khí thiên nhiên','quặng sắt'],['rừng','nước','đất trồng','năng lượng gió']);
CH(34,{
  q1:['VD',[
    ['Một địa phương muốn khai thác gỗ bền vững nên','khai thác lượng gỗ không vượt quá lượng tăng trưởng, trồng bù cây',['chặt trắng để bán ngay','cấm người dân vào rừng mãi mãi','thay rừng bằng đồng cỏ'],'Rừng tiếp tục cung cấp gỗ cho thế hệ sau.'],
    ['Mô hình nào sau đây là kinh tế tuần hoàn trong nông nghiệp?','dùng phân bò làm biogas, bã thải làm phân bón cho cây',['đốt rơm rạ ngoài đồng','đổ chất thải chăn nuôi ra sông','dùng nhiều thuốc trừ cỏ'],'Chất thải của khâu này là nguyên liệu của khâu khác.'],
    ['Để hạn chế rác thải nhựa, thứ tự ưu tiên là','từ chối, giảm dùng → tái sử dụng → tái chế',['đốt → chôn lấp → tái chế','chôn lấp → đốt → giảm dùng','tái chế → vứt bỏ → đốt'],'Giảm ngay từ nguồn là hiệu quả nhất.'],
    ['Đồng bằng sông Cửu Long bị xâm nhập mặn. Giải pháp phù hợp với phát triển bền vững là','chuyển đổi mô hình tôm – lúa, chọn giống chịu mặn, giữ rừng ngập mặn',['khai thác thật nhiều nước ngầm','phá rừng ngập mặn nuôi tôm','bỏ hoang toàn bộ đất'],'Thích ứng với biến đổi khí hậu.']]],
  q2:['TH',[
    ['Hậu quả của ô nhiễm môi trường đối với hệ sinh thái là','giảm đa dạng loài, chuỗi thức ăn bị phá vỡ',['tăng số loài quý hiếm','tăng năng suất sinh học lâu dài','ổn định khí hậu'],'Ví dụ: cá chết hàng loạt do nước thải.'],
    ['Vì sao cần bảo vệ rừng khi phát triển kinh tế?','rừng điều hoà khí hậu, giữ đất, giữ nước, bảo vệ đa dạng sinh vật',['rừng chỉ dùng để lấy gỗ','rừng làm tăng CO2','rừng chiếm đất ở'],'Mất rừng gây thiệt hại lớn về lâu dài.'],
    ['Chỉ số cho biết tổng lượng khí nhà kính do hoạt động của một người, tổ chức thải ra là','dấu chân carbon',['độ đa dạng','hiệu suất sinh thái','mật độ dân số'],'Thường quy ra khối lượng CO2 tương đương.']]]});
BT(34,{n1:[['TH','TH'],r=>{const n=r.pick([30,35,40]),k=r.int(2,5),d=r.pick([30,100,200]);return{d:`Một lớp có ${n} học sinh, mỗi em bớt dùng ${k} túi nylon mỗi ngày.`,h:`số túi nylon lớp giảm được trong ${d} ngày`,a:n*k*d,u:'túi',w:[n*d,k*d,n*k*d/10],s:`${n} · ${k} · ${d} = ${so(n*k*d)} túi.`}},'nlc'],
 n2:[['VD','VD'],r=>{const e=r.pick([5,8,10,12,20]),f=r.pick([.6,.7,.8]);return{d:`Một gia đình tiết kiệm được ${e} kWh điện mỗi tháng. Sản xuất 1 kWh điện thải ra khoảng ${so(f)} kg CO2.`,h:'khối lượng CO2 giảm được trong một năm',a:lam(e*f*12,1),u:'kg',w:[lam(e*f,1),e*12,lam(e*f*6,1)],s:`${e} · 12 · ${so(f)} = ${so(lam(e*f*12,1))} kg.`}}]});
DB(34,{d1:['VD',r=>({d:`Sản lượng khai thác và trữ lượng cá ở một vùng biển qua các năm:${hinhBangS([['Năm','2000','2005','2010','2015','2020'],['Trữ lượng (nghìn tấn)',900,820,650,430,280],['Sản lượng khai thác (nghìn tấn)',150,220,260,210,140]])}`,i:[
  ['Trữ lượng cá giảm liên tục.','Trữ lượng cá tăng liên tục.','Từ 900 xuống 280 nghìn tấn.'],
  ['Từ năm 2010, sản lượng giảm do nguồn cá cạn kiệt dần.','Từ năm 2010, sản lượng giảm vì trữ lượng tăng.','Đánh bắt quá mức làm trữ lượng giảm.'],
  ['Cách khai thác này không bền vững.','Cách khai thác này là phát triển bền vững.','Vượt quá khả năng phục hồi của quần thể.'],
  ['Nên quy định mùa cấm đánh bắt trong mùa sinh sản.','Nên dùng lưới mắt nhỏ hơn để tăng sản lượng.','Giúp quần thể cá phục hồi.']]})],
 d2:['TH',r=>({d:'Một trang trại thu gom phân bò đưa vào hầm biogas. Khí sinh ra dùng để đun nấu, phát điện; bã thải ủ làm phân bón cho cỏ; cỏ lại dùng nuôi bò.',i:[
  ['Mô hình này tận dụng chất thải làm nguyên liệu.','Mô hình này làm tăng lượng chất thải ra môi trường.','Phân bò trở thành khí đốt và phân bón.'],
  ['Khí biogas có thành phần chính là methane.','Khí biogas có thành phần chính là O2.','Tạo ra nhờ vi sinh vật kị khí.'],
  ['Mô hình này giúp giảm ô nhiễm nguồn nước.','Mô hình này làm nguồn nước ô nhiễm hơn so với thải phân trực tiếp.','Phân được xử lí trước khi dùng.'],
  ['Mô hình này phù hợp với phát triển bền vững.','Mô hình này đi ngược với phát triển bền vững.','Vừa có lợi kinh tế, vừa bảo vệ môi trường.']]})]});
CTL(34,{t1:['VD','Gia đình bác Tư ở nông thôn chăn nuôi lợn và trồng rau.',[
  ['Đề xuất hai biện pháp giúp gia đình bác sản xuất theo hướng bền vững.',[['Xử lí chất thải bằng hầm biogas, ủ phân hữu cơ bón cho rau.',.25],['Dùng thiên địch, luân canh cây trồng, giảm thuốc bảo vệ thực vật hoá học.',.25]]],
  ['Giải thích lợi ích của các biện pháp đó về kinh tế, môi trường.',[['Kinh tế: tiết kiệm chất đốt, phân bón; sản phẩm an toàn, dễ bán.',.25],['Môi trường: giảm ô nhiễm đất, nước, không khí; giảm phát thải khí nhà kính.',.25]]]]]});
/* ---------------- Bài 35. Dự án: Tìm hiểu thực trạng bảo tồn hệ sinh thái ở địa phương và đề xuất giải pháp bảo tồn ---------------- */
KP(35,'p','NB','dự án tìm hiểu thực trạng bảo tồn hệ sinh thái ở địa phương',[
  ['Dự án cần bắt đầu bằng việc xác định hệ sinh thái và mục tiêu khảo sát.','Dự án nên bắt đầu bằng viết kết luận.','Có mục tiêu mới lập được kế hoạch.'],
  ['Thông tin có thể thu thập qua quan sát thực địa, phỏng vấn, tài liệu.','Chỉ được lấy thông tin từ mạng xã hội.','Kết hợp nhiều nguồn để kiểm chứng.'],
  ['Cần ghi rõ nguồn của số liệu trong báo cáo.','Không cần ghi nguồn số liệu nếu số liệu đẹp.','Bảo đảm tính trung thực.'],
  ['Giải pháp đề xuất phải dựa trên nguyên nhân gây suy thoái.','Giải pháp đề xuất không cần liên quan đến nguyên nhân.','Loại bỏ nguyên nhân mới phục hồi được.'],
  ['Phiếu phỏng vấn cần câu hỏi rõ ràng, dễ trả lời.','Phiếu phỏng vấn nên gợi ý sẵn câu trả lời mình muốn.','Gợi ý sẵn làm kết quả sai lệch.'],
  ['Khi khảo sát phải bảo đảm an toàn và không làm hại sinh vật.','Khi khảo sát nên bắt nhiều sinh vật quý mang về làm mẫu.','Tôn trọng pháp luật về bảo vệ động vật, thực vật.']]);
BG(35,'b',['TH','VD'],{a:'Để biết #, nhóm dự án nên',b:'Nhóm dự án nên # để biết được điều gì?',c:'phương pháp thu thập thông tin trong dự án',p:'Để biết #, nên @'},[
  ['mức hiểu biết của người dân về bảo vệ rừng','phát phiếu điều tra, phỏng vấn'],['thành phần loài thực vật hiện có','khảo sát thực địa, chụp ảnh, lập danh sách'],['diện tích rừng 20 năm trước','tra cứu tài liệu, bản đồ, số liệu thống kê'],['nước hồ có bị ô nhiễm không','lấy mẫu nước đo pH, độ đục, O2 hoà tan']]);
CH(35,{
  q1:['VD',[
    ['Khảo sát cho thấy rừng ngập mặn ở xã giảm do người dân phá để nuôi tôm. Giải pháp phù hợp là','phát triển mô hình nuôi tôm dưới tán rừng, giao khoán bảo vệ rừng',['cấm mọi hoạt động nuôi tôm ngay lập tức','lấp hết đầm tôm xây nhà','không cần can thiệp'],'Vừa giữ rừng, vừa giữ sinh kế.'],
    ['Nhóm phỏng vấn 10 người đều là cán bộ kiểm lâm để kết luận về nhận thức của người dân. Hạn chế là','mẫu không đại diện cho người dân',['mẫu quá nhiều','phỏng vấn không phải là phương pháp nghiên cứu','kết quả luôn đúng'],'Cần phỏng vấn nhiều nhóm người.'],
    ['Nước hồ ở địa phương có nhiều tảo, cá chết, nhiều cống thải sinh hoạt đổ vào. Nguyên nhân có khả năng cao là','phú dưỡng do nước thải giàu nitrogen, phosphorus',['nước hồ quá sạch','thiếu ánh sáng','quá ít chất dinh dưỡng'],'Tảo nở hoa làm giảm O2.']]],
  q2:['TH',[
    ['Trình tự thực hiện dự án hợp lí là','lập kế hoạch → thu thập thông tin → xử lí số liệu → viết báo cáo, đề xuất giải pháp',['viết báo cáo → lập kế hoạch → thu thập thông tin','xử lí số liệu → thu thập thông tin → lập kế hoạch','đề xuất giải pháp → viết báo cáo → khảo sát'],'Giải pháp dựa trên kết quả khảo sát.'],
    ['Sản phẩm nào phù hợp để tuyên truyền kết quả dự án tới người dân?','tờ rơi, video ngắn, buổi nói chuyện',['bản số liệu thô','công thức hoá học','bài kiểm tra'],'Ngắn gọn, dễ hiểu.'],
    ['Tiêu chí quan trọng khi đánh giá một giải pháp bảo tồn là','tính khả thi và hiệu quả lâu dài',['chi phí càng cao càng tốt','làm nhanh trong một ngày','không cần người dân tham gia'],'Có sự tham gia của cộng đồng thì bền vững.']]],
  q3:['NB',[
    ['Hệ sinh thái nào sau đây là hệ sinh thái tự nhiên có thể chọn để khảo sát?','rừng ngập mặn ven biển',['siêu thị','nhà máy','bãi đỗ xe'],'Các lựa chọn khác không phải hệ sinh thái tự nhiên.'],
    ['Công cụ xác định vị trí điểm khảo sát là','GPS trên điện thoại',['nhiệt kế','kính lúp','cân điện tử'],'Ghi toạ độ các điểm lấy mẫu.'],
    ['Vườn quốc gia Tràm Chim (Đồng Tháp) bảo vệ hệ sinh thái','đất ngập nước',['sa mạc','rừng lá kim','rạn san hô'],'Nơi có sếu đầu đỏ, nhiều loài chim nước.']]]});
BT(35,{n1:[['TH','VD'],r=>{const N=r.pick([50,80,100,120,200]),p=r.pick([20,30,40,60,70]);return{d:`Nhóm phát phiếu điều tra cho ${N} người dân, có ${N*p/100} người biết các loài trong khu bảo tồn được pháp luật bảo vệ.`,h:'tỉ lệ người chưa biết điều này',a:100-p,u:'%',w:[p,N-N*p/100===100-p?p/2:N-N*p/100,(100-p)/2],s:`(${N} − ${N*p/100}) : ${N} · 100% = ${100-p}%.`}}],
 n2:[['VD','VD'],r=>{const A=r.pick([200,400,500,800]),p=r.pick([10,20,25,40,60]);return{d:`Diện tích rừng của một xã năm 2005 là ${A} ha, đến năm 2025 còn ${A*(100-p)/100} ha.`,h:'phần trăm diện tích rừng đã mất',a:p,u:'%',w:[100-p,lam(100*p/(100-p),1),p/2],s:`(${A} − ${A*(100-p)/100}) : ${A} · 100% = ${p}%.`}}]});
DB(35,{d1:['VD',r=>({d:`Kết quả khảo sát hồ nước ở một phường:${hinhBangS([['Chỉ tiêu','Năm 2015','Năm 2025'],['Diện tích hồ (ha)','12','7,5'],['Số loài cá','18','6'],['O2 hoà tan (mg/L)','6,2','2,8']])}`,i:[
  ['Hệ sinh thái hồ đang bị suy thoái.','Hệ sinh thái hồ đang được phục hồi.','Diện tích, số loài, O2 đều giảm.'],
  ['Số loài cá giảm còn một phần ba.','Số loài cá giảm còn một nửa.','6 : 18 = 1/3.'],
  ['Nguyên nhân có thể là lấn chiếm và nước thải sinh hoạt.','Nguyên nhân chắc chắn là do trồng nhiều cây quanh hồ.','Lấn chiếm làm giảm diện tích, nước thải làm giảm O2.'],
  ['Nên xử lí nước thải trước khi đổ vào hồ.','Nên lấp nốt hồ để tránh ô nhiễm.','Loại bỏ nguyên nhân gây ô nhiễm.']]})]});
CTL(35,{t1:['VD','Nhóm em thực hiện dự án tìm hiểu một khu rừng (hoặc hồ nước, bãi biển) ở địa phương.',[
  ['Nêu hai nội dung cần khảo sát và cách thu thập thông tin.',[['Thành phần loài, diện tích: khảo sát thực địa, chụp ảnh, tra tài liệu.',.25],['Tác động của con người: phỏng vấn người dân, quan sát rác thải, khai thác.',.25]]],
  ['Đề xuất hai giải pháp bảo tồn có sự tham gia của người dân.',[['Tuyên truyền, kí cam kết không săn bắt, xả rác; lập đội tình nguyện dọn rác, trồng cây.',.25],['Phát triển sinh kế phù hợp như du lịch sinh thái, nuôi trồng dưới tán rừng.',.25]]]]]});
}
