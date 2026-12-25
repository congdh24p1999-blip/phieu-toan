/* ================================================================
   Vật lí 6 (phần Vật lí của Khoa học tự nhiên 6): Chương I Mở đầu về Khoa học tự nhiên, Bài 1 – 4
   Đối chiếu SGK Khoa học tự nhiên 6 (Kết nối tri thức, bản đọc trên taphuan.nxbgd.vn, 12/2026).
   ================================================================ */
LY_G=6;
{
const duoi=(n,L,r)=>r.shuffle(L).slice(0,n);
/* Đếm trong một danh sách: L [[tên, 1|0]] */
const DM=(r,L,n6=6,m=4)=>{const n=r.int(1,m),A=r.shuffle(r.shuffle(L.filter(x=>x[1])).slice(0,n).concat(r.shuffle(L.filter(x=>!x[1])).slice(0,n6-n)));return{n,ds:A.map(x=>x[0]).join('; '),dg:A.filter(x=>x[1]).map(x=>x[0]).join('; ')}};
/* ---------------- Bài 1. Giới thiệu về Khoa học tự nhiên ---------------- */
const KH=[
  ['Khoa học tự nhiên nghiên cứu các sự vật, hiện tượng của thế giới tự nhiên.','Khoa học tự nhiên nghiên cứu các tác phẩm văn học, nghệ thuật.','Khoa học tự nhiên tìm hiểu các sự vật, hiện tượng, quy luật của tự nhiên.'],
  ['Vật lí học nghiên cứu về chuyển động, lực và năng lượng.','Vật lí học nghiên cứu về thực vật và động vật.','Nghiên cứu về vật sống là Sinh học.'],
  ['Hoá học nghiên cứu về các chất và sự biến đổi của chúng.','Hoá học nghiên cứu về các hành tinh và các ngôi sao.','Nghiên cứu về các thiên thể là Thiên văn học.'],
  ['Sinh học nghiên cứu về các vật sống.','Sinh học nghiên cứu về cấu tạo của Trái Đất.','Nghiên cứu về cấu tạo Trái Đất là Khoa học Trái Đất.'],
  ['Thiên văn học nghiên cứu về các thiên thể.','Thiên văn học nghiên cứu về các chất và sự biến đổi của chúng.','Nghiên cứu về các chất là Hoá học.'],
  ['Khoa học Trái Đất nghiên cứu về cấu tạo của Trái Đất và bầu khí quyển bao quanh nó.','Khoa học Trái Đất nghiên cứu về sự hô hấp của con người.','Sự hô hấp của con người thuộc Sinh học.']];
const VS=[
  ['Vật sống có khả năng trao đổi chất với môi trường, lớn lên và sinh sản.','Vật không sống có khả năng lớn lên và sinh sản.','Trao đổi chất, lớn lên, sinh sản là đặc điểm của vật sống.'],
  ['Cây xanh là vật sống.','Hòn đá là vật sống.','Hòn đá không lớn lên, không sinh sản.'],
  ['Ô tô chuyển động được nhưng vẫn là vật không sống.','Ô tô là vật sống vì chuyển động được.','Ô tô không trao đổi chất để lớn lên, không sinh sản.'],
  ['Khoa học tự nhiên giúp nâng cao chất lượng cuộc sống con người.','Khoa học tự nhiên không có vai trò gì trong đời sống.','Nhờ khoa học, công nghệ mà con người có nhiều thiết bị, thuốc chữa bệnh, năng lượng mới.'],
  ['Nếu không sử dụng đúng, thành tựu khoa học có thể gây hại cho môi trường.','Mọi thành tựu khoa học dù dùng thế nào cũng không gây hại.','Ví dụ khí thải từ nhà máy, phương tiện giao thông gây ô nhiễm không khí.'],
  ['Con gà con vừa nở là vật sống.','Chiếc trống đồng là vật sống.','Trống đồng không lớn lên, không sinh sản.']];
LT(1,'kh','NB','các lĩnh vực của Khoa học tự nhiên',KH);
LT(1,'vs','TH','vật sống và vai trò của Khoa học tự nhiên',VS);
HD(1,{
  nc:['NB','Khoa học tự nhiên là một nhánh của khoa học, nghiên cứu','các hiện tượng tự nhiên, tìm ra tính chất, quy luật của chúng.',['các tác phẩm văn học và nghệ thuật.','luật pháp của các nước.','cách tổ chức các lễ hội.'],'Đối tượng của Khoa học tự nhiên là các sự vật, hiện tượng của thế giới tự nhiên.'],
  dd:['NB','Đặc điểm nào sau đây là của vật sống?','Lớn lên và sinh sản.',['Có màu sắc.','Có khối lượng.','Có hình dạng nhất định.'],'Vật sống trao đổi chất với môi trường, lớn lên, sinh sản.'],
  ht:['NB','Hiện tượng nào sau đây là hiện tượng tự nhiên?','Trời mưa.',['Viết một bài thơ.','Tổ chức hội thi kéo co.','Biểu diễn văn nghệ.'],'Mưa là hiện tượng xảy ra trong tự nhiên.'],
  ch:['TH','Hoạt động nào sau đây là hoạt động nghiên cứu khoa học?','Tìm hiểu nguyên nhân gây bệnh mới ở cây lúa.',['Chơi bóng đá cùng bạn.','Lái xe chở khách.','Hát trong một buổi hoà nhạc.'],'Nghiên cứu khoa học là tìm ra điều chưa biết về tự nhiên bằng cách tìm tòi, thí nghiệm.'],
  ro:['TH','Một rô-bốt có thể đi lại, nói chuyện nhưng vẫn là vật không sống vì rô-bốt','không trao đổi chất để lớn lên và không sinh sản.',['được làm bằng kim loại nên nặng.','không biết hát.','không có màu sắc.'],'Vật sống phải có trao đổi chất, lớn lên, sinh sản.'],
  loi:['TH','Việc nào sau đây cho thấy vai trò của Khoa học tự nhiên trong việc bảo vệ môi trường?','Dùng điện mặt trời thay cho đốt than.',['Xả nước thải chưa xử lí ra sông.','Đốt rác thải nhựa ngoài trời.','Chặt cây rừng để lấy củi.'],'Điện mặt trời không thải khói bụi như đốt than.'],
  gg:['NB','Người đầu tiên bay vào vũ trụ (năm 1961) là','Yuri Gagarin.',['Neil Armstrong.','Phạm Tuân.','Isaac Newton.'],'Gagarin bay vào vũ trụ ngày 12/4/1961.']
});
const LV=[['sự chuyển động của ô tô','Vật lí học'],['sự truyền ánh sáng qua thấu kính','Vật lí học'],['tác dụng của lực lên lò xo','Vật lí học'],['đốt cháy than tạo ra chất mới','Hoá học'],['đá vôi sủi bọt khi nhỏ giấm','Hoá học'],['sự nảy mầm của hạt đậu','Sinh học'],['sự hô hấp của cá','Sinh học'],['chuyển động của các hành tinh quanh Mặt Trời','Thiên văn học'],['sự hình thành núi lửa','Khoa học Trái Đất']],LVS=['Vật lí học','Hoá học','Sinh học','Thiên văn học','Khoa học Trái Đất'];
const SO=[['con cá',1],['cây hoa hồng',1],['con gà',1],['em bé',1],['cây nấm',1],['con kiến',1],['hòn đá',0],['chiếc ô tô',0],['cái bàn gỗ',0],['ngọn núi',0],['chiếc đồng hồ',0],['đám mây',0]];
NX(1,{
  lv:['TH',r=>{const x=r.pick(LV);return{q:`Nghiên cứu ${x[0]} thuộc lĩnh vực nào của Khoa học tự nhiên?`,a:x[1]+'.',w:duoi(3,LVS.filter(y=>y!==x[1]),r).map(y=>y+'.'),s:'Vật lí học: chuyển động, lực, năng lượng; Hoá học: các chất và sự biến đổi; Sinh học: vật sống; Thiên văn học: thiên thể; Khoa học Trái Đất: cấu tạo Trái Đất, khí quyển.'}}],
  so:['NB',r=>{const y=r.int(0,1),a=r.pick(SO.filter(x=>x[1]===y)),W=duoi(3,SO.filter(x=>x[1]!==y),r);return{q:`Vật nào sau đây là vật ${y?'sống':'không sống'}?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`${hoa1(a[0])} ${y?'có trao đổi chất, lớn lên, sinh sản nên là vật sống':'không trao đổi chất để lớn lên, không sinh sản nên là vật không sống'}.`}}]
});
BT(1,{
  dem:['NB',r=>{const {n,ds,dg}=DM(r,SO);return{d:`Cho các vật: ${ds}.`,h:'số vật sống',a:n,u:'vật',w:[],s:`Vật sống: ${dg}.`}},'tln'],
  dlv:['TH',r=>{const {n,ds,dg}=DM(r,LV.map(x=>[x[0],+(x[1]==='Vật lí học')]),5,3);return{d:`Cho các nội dung nghiên cứu: ${ds}.`,h:'số nội dung thuộc lĩnh vực Vật lí học',a:n,u:'nội dung',w:[],s:`Thuộc Vật lí học: ${dg}.`}},'tln']
});
DEM(1,'dem1','TH','các lĩnh vực của Khoa học tự nhiên',KH);
DEM(1,'dem2','TH','vật sống và vai trò của Khoa học tự nhiên',VS);
DB(1,{
  d1:['TH',()=>({d:'Bạn Minh trồng một chậu cây đậu, hằng ngày tưới nước, đặt chậu cây ở nơi có nắng và đo chiều cao của cây.',i:[
    ['Cây đậu là vật sống.','Cây đậu là vật không sống.','Cây đậu lớn lên, sinh sản được.'],
    ['Chiếc chậu là vật không sống.','Chiếc chậu là vật sống.','Chiếc chậu không lớn lên, không sinh sản.'],
    ['Tìm hiểu sự lớn lên của cây đậu thuộc lĩnh vực Sinh học.','Tìm hiểu sự lớn lên của cây đậu thuộc lĩnh vực Thiên văn học.','Sinh học nghiên cứu về vật sống.'],
    ['Đo chiều cao của cây mỗi ngày là hoạt động tìm hiểu tự nhiên.','Đo chiều cao của cây mỗi ngày không liên quan đến tìm hiểu tự nhiên.','Quan sát, đo đạc là cách thu thập thông tin về tự nhiên.']]})],
  d2:['VD',()=>({d:'Than được đốt trong nhà máy nhiệt điện để sản xuất điện.',i:[
    ['Sản xuất điện là ứng dụng của Khoa học tự nhiên vào đời sống.','Sản xuất điện không liên quan đến Khoa học tự nhiên.','Nhờ hiểu biết khoa học con người mới sản xuất được điện.'],
    ['Khói bụi từ nhà máy có thể gây ô nhiễm không khí.','Đốt than không ảnh hưởng gì đến môi trường.','Đốt than thải ra khói bụi, khí độc hại.'],
    ['Nghiên cứu quá trình đốt cháy than tạo thành chất mới thuộc Hoá học.','Nghiên cứu quá trình đốt cháy than tạo thành chất mới thuộc Thiên văn học.','Hoá học nghiên cứu các chất và sự biến đổi của chúng.'],
    ['Lắp thiết bị lọc khói là cách giảm tác hại cho môi trường.','Lắp thiết bị lọc khói làm ô nhiễm nặng hơn.','Thiết bị lọc giữ lại bụi, khí độc.']]})]
});
TA(1,{
  t1:['TH',r=>{const s=r.pick(['con mèo','cây bàng','con chim']),k=r.pick(['xe máy','rô-bốt','máy bay']);return{d:`Cho hai vật: ${s} và ${k}.`,p:[
    ['Vật nào là vật sống, vật nào là vật không sống?',[[`Vật sống: ${s}`,.25],[`Vật không sống: ${k}`,.25]]],
    ['Dựa vào đặc điểm nào để phân biệt vật sống với vật không sống?',[['Vật sống trao đổi chất với môi trường và lớn lên',.25],['Vật sống có khả năng sinh sản; vật không sống không có các khả năng đó',.25]]]]}}],
  t2:['VD',()=>({d:'Các phương tiện giao thông như ô tô, xe máy là thành tựu của khoa học, công nghệ.',p:[
    ['Nêu hai lợi ích của các phương tiện giao thông này.',[['Giúp con người đi lại nhanh, đỡ mất sức',.25],['Giúp vận chuyển được nhiều hàng hoá đi xa',.25]]],
    ['Nêu một tác hại đến môi trường và một cách khắc phục.',[['Khí thải, tiếng ồn gây ô nhiễm môi trường',.25],['Đi xe đạp, xe buýt hoặc dùng xe điện (nêu được một cách hợp lí)',.25]]]]})]
});

/* ---------------- Bài 2. An toàn trong phòng thực hành ---------------- */
const QD=[
  ['Chỉ làm thí nghiệm khi có sự hướng dẫn và giám sát của giáo viên.','Có thể tự ý làm thí nghiệm khi giáo viên chưa đến.','Tự ý làm thí nghiệm dễ xảy ra tai nạn.'],
  ['Không ăn uống, đùa nghịch trong phòng thực hành.','Được ăn uống trong phòng thực hành nếu giữ sạch bàn.','Hoá chất có thể dính vào thức ăn, gây ngộ độc.'],
  ['Phải đeo kính, găng tay bảo hộ khi làm thí nghiệm với hoá chất, lửa.','Không cần đeo kính bảo hộ khi làm thí nghiệm với hoá chất.','Kính, găng tay bảo vệ mắt, tay khỏi hoá chất.'],
  ['Phải rửa tay sạch bằng nước và xà phòng sau khi làm thí nghiệm.','Chỉ cần lau tay vào áo sau khi làm thí nghiệm.','Rửa tay để loại bỏ hoá chất còn dính trên da.'],
  ['Khi bị hoá chất bắn vào người phải báo ngay cho giáo viên.','Khi bị hoá chất bắn vào người thì giấu, không cần báo.','Báo ngay để được xử lí kịp thời.'],
  ['Không được nếm, ngửi trực tiếp hoá chất.','Có thể nếm hoá chất để nhận biết.','Nhiều hoá chất độc, có thể gây ngộ độc, bỏng.']];
LT(2,'qd','NB','các quy định an toàn trong phòng thực hành',QD);
const KHB=[
  ['Kí hiệu cảnh báo cấm thường có viền đỏ, nền trắng, hình vẽ màu đen.','Kí hiệu cảnh báo cấm thường có nền xanh, hình vẽ màu trắng.','Nền xanh, hình trắng là kí hiệu chỉ dẫn bắt buộc thực hiện.'],
  ['Kí hiệu cảnh báo nguy hiểm thường có dạng hình tam giác đều, viền đen hoặc đỏ, nền vàng.','Kí hiệu cảnh báo nguy hiểm thường có dạng hình tròn, nền xanh.','Tam giác nền vàng nhắc người dùng chú ý chỗ nguy hiểm.'],
  ['Kí hiệu hình tròn, nền xanh, hình vẽ trắng cho biết việc bắt buộc phải thực hiện.','Kí hiệu hình tròn, nền xanh, hình vẽ trắng cho biết việc bị cấm.','Kí hiệu cấm có viền đỏ.'],
  ['Kí hiệu ngọn lửa trong tam giác vàng cảnh báo chất dễ cháy.','Kí hiệu ngọn lửa trong tam giác vàng cho biết nơi được phép đốt lửa.','Đây là kí hiệu cảnh báo nguy hiểm.'],
  ['Kí hiệu tia sét trong tam giác vàng cảnh báo nguy hiểm về điện.','Kí hiệu tia sét trong tam giác vàng báo trời sắp mưa.','Tia sét chỉ dòng điện nguy hiểm.'],
  ['Kí hiệu đầu lâu và xương chéo cảnh báo chất độc.','Kí hiệu đầu lâu và xương chéo chỉ lối thoát hiểm.','Lối thoát hiểm có kí hiệu người chạy ra cửa, nền xanh lá.']];
LT(2,'kh','TH','các kí hiệu cảnh báo trong phòng thực hành',KHB);
HD(2,{
  cam:['NB','Kí hiệu cảnh báo cấm trong phòng thực hành thường có dạng','hình tròn, viền đỏ, nền trắng.',['hình tam giác, viền đen, nền vàng.','hình vuông, nền xanh.','hình chữ nhật, nền xanh lá.'],'Viền đỏ, nền trắng, hình vẽ màu đen là kí hiệu cấm.'],
  ngh:['NB','Kí hiệu cảnh báo khu vực nguy hiểm thường có dạng','hình tam giác, nền vàng.',['hình tròn, nền xanh.','hình chữ nhật, nền trắng.','hình tròn, viền xanh lá.'],'Tam giác nền vàng nhắc chú ý nguy hiểm.'],
  bon:['TH','Khi không may làm axit dính vào tay, việc cần làm đầu tiên là','rửa ngay dưới vòi nước chảy nhiều lần rồi báo giáo viên.',['lau bằng giấy khô rồi làm tiếp.','bôi kem đánh răng.','để khô tự nhiên.'],'Rửa bằng nhiều nước để làm trôi và pha loãng axit.'],
  dc:['TH','Khi đun chất lỏng trong ống nghiệm, cần hướng miệng ống nghiệm','về phía không có người.',['về phía mình để dễ quan sát.','về phía bạn bên cạnh.','lên sát mặt để ngửi.'],'Chất lỏng sôi có thể bắn ra gây bỏng.'],
  tat:['TH','Cách tắt đèn cồn đúng là','dùng nắp đậy đèn cồn lại.',['thổi tắt bằng miệng.','rót nước vào đèn.','dùng quạt để dập lửa.'],'Đậy nắp làm lửa tắt vì thiếu không khí; thổi có thể làm lửa bùng, cồn bắn ra.'],
  voi:['TH','Khi làm vỡ ống nghiệm thuỷ tinh, em cần','báo giáo viên, dùng chổi và hót rác thu dọn, không nhặt bằng tay trần.',['nhặt ngay mảnh vỡ bằng tay trần.','đá mảnh vỡ vào gầm bàn.','để nguyên rồi ra về.'],'Mảnh thuỷ tinh sắc, dễ gây đứt tay.'],
  toc:['NB','Khi làm thí nghiệm, học sinh có tóc dài cần','buộc tóc gọn gàng.',['xoã tóc ra phía trước.','đội mũ rộng vành.','cắt tóc ngay tại chỗ.'],'Tóc xoã dễ chạm vào lửa, hoá chất.'],
  ph:['NB','Vật dụng nào sau đây là đồ bảo hộ khi làm thí nghiệm?','Kính bảo vệ mắt.',['Ống nghiệm.','Đèn cồn.','Bình chia độ.'],'Kính, găng tay, áo choàng là đồ bảo hộ.']
});
const DN=[['đeo kính bảo hộ khi làm thí nghiệm',1],['rửa tay sau khi làm thí nghiệm',1],['thu gom chất thải đúng nơi quy định',1],['đọc kĩ nội quy phòng thực hành',1],['buộc gọn tóc khi làm thí nghiệm',1],['ăn quà vặt trong phòng thực hành',0],['nếm thử hoá chất',0],['chạy nhảy, đùa nghịch',0],['tự ý trộn các hoá chất',0],['đổ hoá chất thừa vào bồn rửa',0]];
const KK=[['ngọn lửa trong tam giác vàng','Chất dễ cháy'],['tia sét trong tam giác vàng','Nguy hiểm về điện'],['đầu lâu và xương chéo','Chất độc'],['cốc nước trong hình tròn viền đỏ có gạch chéo','Không được uống nước ở đây'],['ngọn lửa trong hình tròn viền đỏ có gạch chéo','Cấm lửa'],['kính mắt trên hình tròn nền xanh','Phải đeo kính bảo hộ'],['đôi găng tay trên hình tròn nền xanh','Phải đeo găng tay']];
NX(2,{
  dn:['NB',r=>{const y=r.int(0,1),a=r.pick(DN.filter(x=>x[1]===y)),W=duoi(3,DN.filter(x=>x[1]!==y),r);return{q:`Việc làm nào sau đây ${y?'<b>được</b> phép':'<b>không</b> được phép'} trong phòng thực hành?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`${hoa1(a[0])} ${y?'là việc nên làm để bảo đảm an toàn':'là việc gây mất an toàn'}.`}}],
  kk:['TH',r=>{const x=r.pick(KK);return{q:`Trong phòng thực hành, kí hiệu ${x[0]} có ý nghĩa gì?`,a:x[1]+'.',w:duoi(3,KK.filter(y=>y!==x),r).map(y=>y[1]+'.'),s:`Kí hiệu ${x[0]}: ${x[1].charAt(0).toLowerCase()+x[1].slice(1)}.`}}]
});
BT(2,{
  dem:['NB',r=>{const {n,ds,dg}=DM(r,DN);return{d:`Cho các việc làm: ${ds}.`,h:'số việc làm đúng quy định an toàn trong phòng thực hành',a:n,u:'việc',w:[],s:`Các việc đúng: ${dg}.`}},'tln']
});
DEM(2,'dem1','TH','an toàn trong phòng thực hành',QD);
DEM(2,'dem2','TH','các kí hiệu cảnh báo',KHB);
DEM(2,'dem3','VD','cách xử lí tình huống trong phòng thực hành',[
  ['Khi axit dính vào tay cần rửa ngay dưới vòi nước nhiều lần.','Khi axit dính vào tay chỉ cần lau bằng khăn khô.','phải rửa bằng nhiều nước để làm trôi axit.'],
  ['Khi có cháy nhỏ cần báo ngay giáo viên và tránh xa.','Khi có cháy nhỏ cần giấu để không bị phạt.','phải báo ngay để dập lửa kịp thời.'],
  ['Khi có người bị điện giật phải ngắt nguồn điện trước.','Khi có người bị điện giật phải dùng tay kéo người đó ra ngay.','chạm vào người đang bị điện giật thì mình cũng bị giật.'],
  ['Tắt đèn cồn bằng cách đậy nắp.','Tắt đèn cồn bằng cách thổi.','thổi có thể làm lửa bùng lên.'],
  ['Chất thải sau thí nghiệm phải bỏ đúng nơi quy định.','Chất thải sau thí nghiệm có thể đổ xuống bồn rửa.','hoá chất thải gây hại cho môi trường.']]);
DB(2,{
  d1:['TH',()=>({d:'Trong giờ thực hành, bạn Hà xoã tóc dài, không đeo kính bảo hộ và cúi sát đèn cồn đang cháy để quan sát.',i:[
    ['Bạn Hà cần buộc gọn tóc trước khi làm thí nghiệm.','Bạn Hà xoã tóc như vậy là an toàn.','Tóc xoã gần lửa rất dễ bắt cháy.'],
    ['Bạn Hà cần đeo kính bảo hộ.','Không cần đeo kính khi làm việc với lửa.','Kính bảo vệ mắt khỏi lửa, hoá chất bắn vào.'],
    ['Cúi sát ngọn lửa có thể gây bỏng.','Cúi sát ngọn lửa giúp quan sát an toàn hơn.','Phải giữ khoảng cách an toàn với nguồn nhiệt.'],
    ['Các bạn cùng nhóm nên nhắc Hà và báo giáo viên.','Các bạn cùng nhóm không cần quan tâm đến việc này.','Mọi người đều có trách nhiệm giữ an toàn chung.']]})],
  d2:['VD',()=>({d:'Trên một lọ hoá chất trong phòng thực hành có dán hai kí hiệu: ngọn lửa và đầu lâu xương chéo, trong tam giác nền vàng.',i:[
    ['Hoá chất trong lọ dễ cháy.','Hoá chất trong lọ dùng để dập lửa.','Kí hiệu ngọn lửa cảnh báo chất dễ cháy.'],
    ['Hoá chất trong lọ độc.','Hoá chất trong lọ có thể nếm được.','Đầu lâu xương chéo cảnh báo chất độc.'],
    ['Không được để lọ này gần đèn cồn đang cháy.','Nên để lọ này cạnh đèn cồn để giữ ấm.','Chất dễ cháy gặp lửa có thể gây hoả hoạn.'],
    ['Khi dùng xong phải đậy nắp và rửa sạch tay.','Khi dùng xong không cần đậy nắp.','Tránh hoá chất bay hơi, dính vào người.']]})]
});
TA(2,{
  t1:['TH',()=>({d:'Trong phòng thực hành có nhiều dụng cụ thuỷ tinh, hoá chất và nguồn lửa.',p:[
    ['Nêu hai việc cần làm trước khi làm thí nghiệm.',[['Đọc kĩ nội quy, nghe giáo viên hướng dẫn',.25],['Mặc gọn gàng, buộc tóc, đeo kính, găng tay bảo hộ',.25]]],
    ['Nêu hai việc không được làm trong phòng thực hành và giải thích một việc.',[['Nêu đúng hai việc, ví dụ ăn uống, tự ý trộn hoá chất',.25],['Giải thích đúng một việc, ví dụ ăn uống dễ bị hoá chất dính vào thức ăn gây ngộ độc',.25]]]]})],
  t2:['VD',()=>({d:'Một bạn làm đổ đèn cồn, lửa cháy lan trên một góc nhỏ của mặt bàn.',p:[
    ['Nêu việc cần làm ngay.',[['Báo ngay cho giáo viên, tránh xa đám cháy',.25],['Dùng khăn ướt phủ lên hoặc dùng bình chữa cháy để dập lửa (theo hướng dẫn của giáo viên)',.25]]],
    ['Vì sao không nên dùng miệng hoặc quạt để thổi?',[['Thổi làm lửa bùng to hơn, cháy lan nhanh hơn',.25],['Cồn cháy có thể bắn vào người gây bỏng',.25]]]]})]
});

/* ---------------- Bài 3. Sử dụng kính lúp ---------------- */
const KL=[
  ['Kính lúp giúp quan sát các vật nhỏ rõ hơn.','Kính lúp giúp quan sát các ngôi sao ở rất xa.','Quan sát sao dùng kính thiên văn.'],
  ['Phần kính của kính lúp mỏng ở rìa, dày ở giữa.','Phần kính của kính lúp dày ở rìa, mỏng ở giữa.','Kính lúp là tấm kính lồi, dày ở giữa.'],
  ['Kính lúp có thể phóng to ảnh của vật khoảng từ 3 đến 20 lần.','Kính lúp có thể phóng to ảnh của vật 3 000 lần.','Phóng to đến khoảng 3 000 lần phải dùng kính hiển vi quang học.'],
  ['Khi quan sát, đặt kính gần sát vật rồi dịch kính ra xa dần đến khi nhìn rõ vật.','Khi quan sát, phải đặt vật cách kính vài mét.','Vật ở quá xa kính thì không nhìn rõ được.'],
  ['Dùng khăn mềm hoặc giấy chuyên dụng để lau kính lúp.','Dùng giấy nhám để lau kính lúp cho sạch.','Giấy nhám làm xước mặt kính.'],
  ['Không được dùng kính lúp để nhìn trực tiếp Mặt Trời.','Nên dùng kính lúp để nhìn Mặt Trời cho rõ.','Kính lúp gom ánh sáng Mặt Trời, có thể làm hỏng mắt.']];
LT(3,'kl','NB','kính lúp',KL);
LT(3,'sd','TH','cách sử dụng và bảo quản kính lúp',[
  ['Kính lúp có ghi 5× cho ảnh phóng to khoảng 5 lần.','Kính lúp có ghi 5× cho ảnh nhỏ đi 5 lần.','Số ghi kèm dấu × cho biết khả năng phóng to.'],
  ['Kính lúp ghi 10× phóng to hơn kính lúp ghi 3×.','Kính lúp ghi 3× phóng to hơn kính lúp ghi 10×.','Số ghi càng lớn thì ảnh phóng càng to.'],
  ['Không để mặt kính lúp tiếp xúc với vật nhám, bẩn.','Nên úp mặt kính xuống bàn cát để kính không lăn.','Vật nhám làm xước kính.'],
  ['Kính lúp có loại cầm tay, loại để bàn, loại đeo mắt.','Kính lúp chỉ có một loại duy nhất là loại cầm tay.','Có nhiều loại kính lúp dùng cho các công việc khác nhau.'],
  ['Người thợ sửa đồng hồ thường dùng kính lúp đeo mắt.','Người thợ sửa đồng hồ không bao giờ cần kính lúp.','Chi tiết trong đồng hồ rất nhỏ.'],
  ['Để kính lúp ngoài nắng gần vật dễ cháy có thể gây cháy.','Để kính lúp ngoài nắng gần vật dễ cháy là an toàn.','Kính lúp gom ánh sáng Mặt Trời vào một điểm rất nóng.']]);
HD(3,{
  qs:['NB','Vật nào sau đây nên quan sát bằng kính lúp?','Gân của chiếc lá.',['Ngôi sao trên trời.','Con thuyền ngoài khơi.','Vi khuẩn.'],'Kính lúp dùng để quan sát vật nhỏ ở gần; vi khuẩn quá nhỏ, phải dùng kính hiển vi.'],
  ct:['NB','Bộ phận chính của kính lúp là','tấm kính lồi, dày ở giữa, mỏng ở rìa.',['tấm kính phẳng.','tấm gương phẳng.','tấm kính dày ở rìa, mỏng ở giữa.'],'Kính lúp gồm tấm kính lồi, khung kính và tay cầm (giá đỡ).'],
  th:['TH','Người nào sau đây thường dùng kính lúp trong công việc?','Thợ sửa đồng hồ.',['Người lái xe.','Người bán rau.','Người bơi lội.'],'Thợ sửa đồng hồ phải nhìn các chi tiết rất nhỏ.'],
  la:['TH','Sau khi dùng, cách lau kính lúp đúng là','dùng khăn mềm hoặc giấy chuyên dụng, nước sạch.',['dùng giấy nhám.','dùng bàn chải sắt.','để nguyên không lau.'],'Lau bằng vật mềm để tránh làm xước kính.'],
  mt:['TH','Không dùng kính lúp nhìn trực tiếp Mặt Trời vì','ánh sáng qua kính tập trung vào mắt, gây hỏng mắt.',['Mặt Trời ở quá gần.','kính lúp sẽ bị mờ.','ảnh Mặt Trời quá nhỏ.'],'Kính lúp gom ánh sáng vào một điểm rất nóng.'],
  dc:['TH','Khi dùng kính lúp đọc chữ nhỏ mà thấy chữ bị mờ, em cần','dịch kính lại gần hoặc ra xa trang sách đến khi thấy rõ.',['ấn mạnh kính vào mắt.','đọc nhanh hơn.','lật ngược kính.'],'Khoảng cách giữa kính và vật phải phù hợp mới nhìn rõ.']
});
const QS=[['vân tay',1],['gân lá cây',1],['con kiến',1],['dòng chữ rất nhỏ trên nhãn thuốc',1],['chi tiết trong đồng hồ đeo tay',1],['vi khuẩn',0],['ngôi sao',0],['chiếc máy bay đang bay',0],['tế bào vảy hành',0],['ngọn núi phía xa',0]];
NX(3,{
  so:['TH',r=>{const L=r.shuffle([2,3,5,8,10,15,20]).slice(0,4),x=r.chance(.5)?Math.max(...L):Math.min(...L),to=x===Math.max(...L);return{q:`Bốn kính lúp có ghi: ${L.map(k=>k+'×').join(', ')}. Kính nào cho ảnh ${to?'lớn':'nhỏ'} nhất khi quan sát cùng một vật?`,a:`Kính ${x}×.`,w:L.filter(y=>y!==x).map(y=>`Kính ${y}×.`),s:`Số ghi càng lớn thì kính phóng to càng nhiều, vậy là kính ${x}×.`}}],
  ch:['NB',r=>{const y=r.int(0,1),a=r.pick(QS.filter(x=>x[1]===y)),W=duoi(3,QS.filter(x=>x[1]!==y),r);return{q:`Trường hợp nào sau đây ${y?'<b>nên</b>':'<b>không</b>'} dùng kính lúp để quan sát?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:'Kính lúp dùng để quan sát vật nhỏ ở gần; vật quá nhỏ (vi khuẩn, tế bào) dùng kính hiển vi, vật ở xa dùng ống nhòm, kính thiên văn.'}}]
});
BT(3,{
  pt:['TH',r=>{const k=r.pick([3,5,8,10,15,20]),d=r.pick([.5,1,1.5,2,3]);return{d:`Dùng kính lúp phóng to ${k} lần để quan sát con côn trùng dài ${so(d)} mm.`,h:'chiều dài ảnh của con côn trùng nhìn thấy qua kính',a:k*d,u:'mm',w:[k,d/k*10,k+d],s:`${so(d)}·${k} = ${so(k*d)} mm.`}}],
  tl:['VD',r=>{const k=r.pick([3,5,8,10,15]),d=r.pick([.5,1,1.5,2,3]);return{d:`Nhìn qua kính lúp phóng to ${k} lần, ảnh của một hạt vừng dài ${so(k*d)} mm.`,h:'chiều dài thật của hạt vừng',a:d,u:'mm',w:[k*d,k*k*d,d*2],s:`${so(k*d)}/${k} = ${so(d)} mm.`}}],
  k:['VD',r=>{const k=r.pick([4,5,8,10,12,15]),d=r.pick([.5,1,2]);return{d:`Một vật nhỏ dài ${so(d)} mm, nhìn qua kính lúp thấy ảnh dài ${so(k*d)} mm.`,h:'số lần phóng to của kính lúp',a:k,u:'lần',w:[k*d*2,k*d-d===k?k+3:k*d-d,k/2],s:`${so(k*d)}/${so(d)} = ${k} lần.`}}],
  dem:['NB',r=>{const {n,ds,dg}=DM(r,QS);return{d:`Cho các đối tượng: ${ds}.`,h:'số đối tượng nên quan sát bằng kính lúp',a:n,u:'đối tượng',w:[],s:`Nên dùng kính lúp: ${dg}.`}},'tln']
});
DEM(3,'dem1','TH','kính lúp',KL);
DB(3,{
  d1:['TH',r=>{const k=r.pick([3,5,10]),d=r.pick([2,3,4]);return{d:`Bạn Nam dùng kính lúp phóng to ${k} lần để quan sát con kiến dài ${d} mm.`,i:[
    [`Ảnh con kiến nhìn qua kính dài ${k*d} mm.`,`Ảnh con kiến nhìn qua kính dài ${k+d} mm.`,`${d}·${k} = ${k*d} mm.`],
    ['Con kiến thật không thay đổi kích thước.','Con kiến thật to lên khi đặt dưới kính lúp.','Kính lúp chỉ phóng to ảnh.'],
    ['Nếu dùng kính phóng to 20 lần thì ảnh lớn hơn.','Nếu dùng kính phóng to 20 lần thì ảnh nhỏ hơn.','Số lần phóng to càng lớn thì ảnh càng lớn.'],
    ['Nam cần dịch kính để tìm vị trí nhìn rõ nhất.','Nam phải đặt kính cách con kiến đúng 1 m.','Đặt kính gần vật rồi dịch xa dần đến khi nhìn rõ.']]}}],
  d2:['VD',()=>({d:'Một bạn để quên chiếc kính lúp trên đống lá khô ngoài sân lúc trời nắng gắt.',i:[
    ['Kính lúp có thể gom ánh sáng Mặt Trời vào một điểm rất nóng.','Kính lúp làm ánh sáng Mặt Trời yếu đi.','Tấm kính lồi làm ánh sáng tập trung lại.'],
    ['Lá khô có thể bị bắt cháy.','Lá khô sẽ mát hơn nhờ kính lúp che nắng.','Điểm tập trung ánh sáng có nhiệt độ cao.'],
    ['Cần cất kính lúp vào hộp ở nơi khô ráo sau khi dùng.','Nên để kính lúp ngoài nắng để diệt khuẩn.','Bảo quản đúng cách giúp kính không hỏng, tránh nguy hiểm.'],
    ['Không nên dùng kính lúp nhìn thẳng vào Mặt Trời.','Có thể dùng kính lúp nhìn thẳng vào Mặt Trời.','Ánh sáng tập trung có thể làm hỏng mắt.']]})]
});
TA(3,{
  t1:['TH',()=>({d:'Em dùng kính lúp cầm tay để đọc dòng chữ nhỏ trên nhãn thuốc.',p:[
    ['Nêu cách dùng kính lúp để nhìn rõ dòng chữ.',[['Đặt kính lúp gần sát dòng chữ, mắt nhìn vào mặt kính',.25],['Dịch kính ra xa dần đến khi nhìn thấy rõ chữ',.25]]],
    ['Nêu hai việc cần làm để bảo quản kính lúp.',[['Lau kính bằng khăn mềm hoặc giấy chuyên dụng',.25],['Không để mặt kính tiếp xúc với vật nhám, bẩn; cất vào hộp nơi khô ráo',.25]]]]})],
  t2:['VD',r=>{const k=r.pick([5,8,10]),d=r.pick([.5,1.5,2]);return{d:`Một kính lúp phóng to ${k} lần.`,p:[
    [`Quan sát con mọt gạo dài ${so(d)} mm qua kính thì thấy ảnh dài bao nhiêu?`,[['Chiều dài ảnh = chiều dài vật × số lần phóng to',.25],[`${so(d)}·${k} = ${so(k*d)} mm`,.25]]],
    ['Có thể dùng kính này để quan sát vi khuẩn không? Vì sao?',[['Không',.25],['Vi khuẩn quá nhỏ, phải dùng kính hiển vi',.25]]]]}}]
});

/* ---------------- Bài 4. Sử dụng kính hiển vi quang học ---------------- */
const HV=[
  ['Kính hiển vi quang học có thể phóng to ảnh của vật khoảng từ 40 đến 3 000 lần.','Kính hiển vi quang học chỉ phóng to ảnh của vật khoảng 2 lần.','Kính hiển vi phóng to hơn kính lúp rất nhiều.'],
  ['Thị kính là bộ phận để mắt nhìn vào khi quan sát.','Vật kính là bộ phận để mắt nhìn vào khi quan sát.','Vật kính ở phía gần vật cần quan sát.'],
  ['Vật kính nằm ở phía gần vật mẫu.','Vật kính là nơi đặt tay để cầm kính.','Cầm kính ở thân kính và đỡ chân kính.'],
  ['Ốc to và ốc nhỏ dùng để điều chỉnh cho ảnh rõ nét.','Ốc to và ốc nhỏ dùng để bật, tắt đèn.','Vặn ốc to, ốc nhỏ để đưa vật kính, bàn kính về vị trí nhìn rõ.'],
  ['Mẫu vật (tiêu bản) được đặt trên bàn kính.','Mẫu vật (tiêu bản) được đặt trên thị kính.','Bàn kính có kẹp giữ tiêu bản.'],
  ['Đèn chiếu sáng giúp chiếu sáng mẫu vật.','Đèn chiếu sáng dùng để sấy khô mẫu vật.','Có đủ ánh sáng mới quan sát được mẫu vật.']];
LT(4,'hv','NB','kính hiển vi quang học',HV);
const BQ=[
  ['Khi di chuyển kính hiển vi, một tay cầm thân kính, tay kia đỡ chân kính.','Khi di chuyển kính hiển vi, chỉ cần cầm vào thị kính.','Cầm vào thị kính dễ làm rơi, hỏng kính.'],
  ['Lau vật kính và thị kính bằng giấy chuyên dụng trước và sau khi dùng.','Lau vật kính và thị kính bằng tay ướt.','Tay ướt, bẩn làm mờ, hỏng kính.'],
  ['Khi bắt đầu quan sát nên chọn vật kính có số phóng đại nhỏ trước.','Khi bắt đầu quan sát phải chọn ngay vật kính có số phóng đại lớn nhất.','Vật kính nhỏ cho vùng nhìn rộng, dễ tìm mẫu vật.'],
  ['Cần để kính hiển vi ở nơi khô ráo, tránh ẩm mốc.','Cần để kính hiển vi ở nơi ẩm ướt để kính không bị khô.','Độ ẩm làm mốc kính.'],
  ['Khi vặn ốc cần tránh để vật kính chạm vào tiêu bản.','Khi vặn ốc phải để vật kính ép chặt vào tiêu bản.','Chạm vào tiêu bản có thể làm vỡ tiêu bản, xước vật kính.'],
  ['Tế bào thực vật phải quan sát bằng kính hiển vi.','Tế bào thực vật có thể nhìn rõ bằng mắt thường.','Phần lớn tế bào rất nhỏ, mắt thường không nhìn thấy.']];
LT(4,'bq','TH','cách sử dụng và bảo quản kính hiển vi',BQ);
HD(4,{
  tk:['NB','Khi quan sát bằng kính hiển vi, mắt đặt vào','thị kính.',['vật kính.','bàn kính.','đèn chiếu sáng.'],'Thị kính là bộ phận để mắt nhìn vào.'],
  vki:['NB','Bộ phận của kính hiển vi ở gần vật mẫu nhất, giúp phóng to vật mẫu là','vật kính.',['thị kính.','chân kính.','ốc nhỏ.'],'Vật kính gắn trên đĩa quay, ở ngay phía trên vật mẫu.'],
  oc:['TH','Muốn làm cho ảnh rõ nét hơn khi đã nhìn thấy vật mẫu, ta vặn','ốc nhỏ.',['chân kính.','thị kính ra khỏi ống kính.','đèn chiếu sáng.'],'Ốc to để tìm ảnh, ốc nhỏ để chỉnh cho ảnh rõ nét.'],
  dq:['TH','Muốn chuyển từ vật kính 10× sang vật kính 40×, ta','xoay đĩa quay gắn các vật kính.',['vặn ốc nhỏ.','thay bóng đèn.','lật ngược tiêu bản.'],'Các vật kính được gắn trên đĩa quay.'],
  ch:['TH','Để quan sát tế bào vảy hành cần dùng','kính hiển vi quang học.',['kính lúp.','kính cận.','ống nhòm.'],'Tế bào vảy hành quá nhỏ, cần phóng to nhiều lần.'],
  cam:['TH','Cách di chuyển kính hiển vi đúng là','một tay cầm thân kính, một tay đỡ chân kính.',['một tay cầm thị kính.','kéo lê kính trên bàn.','cầm vào bàn kính.'],'Cách cầm này giữ kính chắc chắn, không làm lệch các bộ phận.'],
  b1:['TH','Bước nào sau đây thực hiện đầu tiên khi dùng kính hiển vi?','Chọn vật kính phù hợp.',['Vặn ốc nhỏ cho ảnh rõ nét.','Đặt tiêu bản rồi nhìn ngay.','Lau kính và cất kính.'],'Các bước: chọn vật kính; điều chỉnh ánh sáng; đặt tiêu bản; vặn ốc to; vặn ốc nhỏ.']
});
const BPK=[['Thị kính','để mắt nhìn vào khi quan sát'],['Bàn kính','đặt tiêu bản'],['Đĩa quay','gắn và đổi các vật kính'],['Ốc nhỏ','điều chỉnh cho ảnh rõ nét'],['Đèn chiếu sáng','chiếu sáng mẫu vật']];
const HVQ=[['tế bào vảy hành',1],['vi khuẩn trong nước dưa muối',1],['tế bào máu',1],['trùng giày trong nước ao',1],['tế bào lá cây',1],['quả bưởi',0],['con mèo',0],['chiếc bút chì',0],['ngôi sao',0],['cánh cửa',0]];
NX(4,{
  bp:['NB',r=>{const x=r.pick(BPK);return{q:`Bộ phận nào của kính hiển vi dùng để ${x[1]}?`,a:x[0]+'.',w:duoi(3,BPK.filter(y=>y!==x),r).map(y=>y[0]+'.'),s:`${x[0]} dùng để ${x[1]}.`}}],
  qs:['NB',r=>{const a=r.pick(HVQ.filter(x=>x[1])),W=duoi(3,HVQ.filter(x=>!x[1]),r);return{q:'Đối tượng nào sau đây cần quan sát bằng kính hiển vi quang học?',a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`${hoa1(a[0])} quá nhỏ, mắt thường và kính lúp không nhìn rõ.`}}]
});
const PDH='Độ phóng đại của kính hiển vi bằng tích số phóng đại của thị kính và số phóng đại của vật kính. ';
BT(4,{
  pd:['TH',r=>{const a=r.pick([5,10,15]),b=r.pick([4,10,40,100].filter(x=>a*x<=1500&&a*x>=40));return{d:`${PDH}Một kính hiển vi có thị kính ${a}×, đang dùng vật kính ${b}×.`,h:'độ phóng đại của kính',a:a*b,u:'lần',w:[a+b,b,a*b/4],s:`${a}·${b} = ${so(a*b)} lần.`}}],
  vk:['VD',r=>{const a=r.pick([5,10,15]),b=r.pick([4,10,40]);return{d:`${PDH}Một bạn dùng thị kính ${a}× và muốn kính hiển vi phóng to ${a*b} lần.`,h:'số phóng đại của vật kính cần chọn',a:b,u:'lần',w:[a*b,a*b-a,b*2],s:`${a*b}/${a} = ${b} lần.`}}],
  anh:['VD',r=>{const [k,d]=r.pick([[100,.05],[400,.05],[400,.02],[100,.02],[600,.05],[400,.03],[100,.08],[1000,.005],[600,.02]]);return{d:`Một tế bào dài ${so(d)} mm được quan sát bằng kính hiển vi phóng to ${so(k)} lần.`,h:'chiều dài ảnh của tế bào',a:k*d,u:'mm',w:[k*d*10,k*d/10,k*d+5],s:`${so(d)}·${so(k)} = ${so(k*d)} mm.`}}],
  dem:['NB',r=>{const {n,ds,dg}=DM(r,HVQ);return{d:`Cho các đối tượng: ${ds}.`,h:'số đối tượng cần quan sát bằng kính hiển vi',a:n,u:'đối tượng',w:[],s:`Cần dùng kính hiển vi: ${dg}.`}},'tln'],
  gap:['VDC',r=>{const [a,b1,b2]=r.pick([[10,4,40],[10,10,40],[10,10,100],[15,4,40],[5,10,40],[10,4,10]]);return{d:`${PDH}Dùng thị kính ${a}×, một bạn chuyển từ vật kính ${b1}× sang vật kính ${b2}×.`,h:'số lần tăng của độ phóng đại',a:b2/b1,u:'lần',w:[b2-b1,a*b2/b1,a],s:`Lúc đầu ${a}·${b1} = ${so(a*b1)} lần, sau đó ${a}·${b2} = ${so(a*b2)} lần; ${so(a*b2)}/${so(a*b1)} = ${so(b2/b1)} lần.`}}]
});
DEM(4,'dem1','TH','kính hiển vi quang học',HV);
DB(4,{
  d1:['TH',r=>{const a=r.pick([10,15]),b=r.pick([10,40]);return{d:`${PDH}Kính hiển vi trong phòng thực hành có thị kính ${a}×, bạn Lan đang dùng vật kính ${b}× để quan sát tế bào vảy hành.`,i:[
    [`Kính đang phóng to ${a*b} lần.`,`Kính đang phóng to ${a+b} lần.`,`${a}·${b} = ${a*b} lần.`],
    ['Lan phải đặt tiêu bản trên bàn kính.','Lan phải đặt tiêu bản lên thị kính.','Bàn kính là nơi đặt tiêu bản.'],
    ['Muốn đổi vật kính, Lan xoay đĩa quay.','Muốn đổi vật kính, Lan vặn ốc nhỏ.','Vật kính gắn trên đĩa quay.'],
    ['Không thể nhìn rõ tế bào vảy hành bằng mắt thường.','Có thể nhìn rõ tế bào vảy hành bằng mắt thường.','Tế bào vảy hành rất nhỏ.']]}}],
  d2:['VD',()=>({d:'Một bạn vừa quan sát xong tiêu bản, để nguyên tiêu bản trên bàn kính, dùng một tay xách vào ống kính mang kính hiển vi đi cất ở góc phòng ẩm.',i:[
    ['Bạn đó cần lấy tiêu bản ra khỏi bàn kính trước khi cất.','Để tiêu bản lại trên bàn kính là đúng.','Tiêu bản có thể rơi vỡ, làm xước vật kính.'],
    ['Bạn đó cần cầm thân kính bằng một tay, tay kia đỡ chân kính.','Bạn đó xách một tay vào ống kính là đúng.','Cầm như vậy chắc chắn, không làm lệch ống kính.'],
    ['Cất kính ở nơi ẩm có thể làm kính bị mốc.','Cất kính ở nơi ẩm giúp kính bền hơn.','Phải để kính nơi khô ráo.'],
    ['Nên lau thị kính, vật kính bằng giấy chuyên dụng trước khi cất.','Không cần lau thị kính, vật kính sau khi dùng.','Lau sạch để kính không bị mờ, mốc.']]})]
});
TA(4,{
  t1:['TH',()=>({d:'Em được giao quan sát tế bào vảy hành bằng kính hiển vi quang học.',p:[
    ['Nêu nhiệm vụ của thị kính, bàn kính.',[['Thị kính: để mắt nhìn vào quan sát, phóng to ảnh',.25],['Bàn kính: đặt tiêu bản',.25]]],
    ['Khi đã đặt tiêu bản, nêu cách điều chỉnh để thấy rõ mẫu vật.',[['Vặn ốc to để tìm được ảnh của mẫu vật',.25],['Vặn ốc nhỏ để ảnh rõ nét',.25]]]]})],
  t2:['VD',r=>{const a=r.pick([5,10,15]);return{d:`${PDH}Một kính hiển vi có thị kính ${a}× và ba vật kính 4×, 10×, 40×.`,p:[
    ['Tính độ phóng đại nhỏ nhất và lớn nhất của kính.',[[`Nhỏ nhất: ${a}·4 = ${a*4} lần`,.25],[`Lớn nhất: ${a}·40 = ${a*40} lần`,.25]]],
    ['Khi bắt đầu quan sát nên chọn vật kính nào? Vì sao?',[['Chọn vật kính 4×',.25],['Vùng nhìn thấy rộng hơn nên dễ tìm mẫu vật',.25]]]]}}]
});
}
