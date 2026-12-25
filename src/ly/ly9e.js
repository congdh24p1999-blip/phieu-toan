/* ================================================================
   Vật lí 9 – Chương IV. Điện từ (Bài 14, 15), Chương V. Năng lượng với cuộc sống (Bài 16, 17)
   ================================================================ */
{
/* ---------------- Bài 14. Cảm ứng điện từ. Nguyên tắc tạo ra dòng điện xoay chiều ---------------- */
LT(14,'cu','NB','hiện tượng cảm ứng điện từ',[
  ['Dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua tiết diện của cuộn dây dẫn kín biến thiên.','Dòng điện cảm ứng xuất hiện khi số đường sức từ xuyên qua tiết diện của cuộn dây dẫn kín không đổi.','Số đường sức từ không đổi thì không có dòng điện cảm ứng.'],
  ['Đưa cực của nam châm lại gần cuộn dây dẫn kín thì trong cuộn dây có dòng điện cảm ứng.','Đặt nam châm đứng yên trong cuộn dây dẫn kín thì trong cuộn dây có dòng điện cảm ứng.','Nam châm và cuộn dây đứng yên thì số đường sức từ qua cuộn dây không đổi.'],
  ['Hiện tượng xuất hiện dòng điện cảm ứng gọi là hiện tượng cảm ứng điện từ.','Hiện tượng xuất hiện dòng điện cảm ứng gọi là hiện tượng tán sắc.','Tán sắc là hiện tượng của ánh sáng.'],
  ['Khi đóng hoặc ngắt mạch điện của nam châm điện đặt gần cuộn dây dẫn kín, trong cuộn dây có dòng điện cảm ứng.','Khi dòng điện qua nam châm điện đã ổn định, cuộn dây dẫn kín đứng yên gần đó vẫn có dòng điện cảm ứng.','Dòng điện ổn định thì từ trường không đổi, số đường sức từ qua cuộn dây không đổi.'],
  ['Cuộn dây hở thì không có dòng điện cảm ứng chạy trong cuộn dây.','Cuộn dây hở vẫn có dòng điện cảm ứng chạy trong cuộn dây khi nam châm lại gần.','Phải là cuộn dây dẫn kín mới có dòng điện.'],
  ['Quay nam châm trước cuộn dây dẫn kín có thể tạo ra dòng điện cảm ứng.','Chỉ có thể tạo ra dòng điện cảm ứng bằng pin.','Khi nam châm quay, số đường sức từ xuyên qua cuộn dây biến thiên.']]);
LT(14,'xc','TH','dòng điện xoay chiều',[
  ['Dòng điện xoay chiều có chiều luân phiên thay đổi theo thời gian.','Dòng điện xoay chiều có chiều không đổi theo thời gian.','Dòng điện có chiều không đổi là dòng điện một chiều.'],
  ['Khi số đường sức từ xuyên qua cuộn dây kín đang tăng chuyển sang giảm thì dòng điện cảm ứng đổi chiều.','Khi số đường sức từ xuyên qua cuộn dây kín đang tăng chuyển sang giảm thì chiều dòng điện cảm ứng không đổi.','Hai trường hợp tăng và giảm cho dòng điện cảm ứng có chiều ngược nhau.'],
  ['Có thể tạo ra dòng điện xoay chiều bằng cách cho nam châm quay trước cuộn dây dẫn kín.','Không thể tạo ra dòng điện xoay chiều bằng nam châm và cuộn dây.','Nam châm quay làm số đường sức từ qua cuộn dây luân phiên tăng, giảm.'],
  ['Có thể tạo ra dòng điện xoay chiều bằng cách cho cuộn dây dẫn kín quay trong từ trường.','Cuộn dây dẫn kín quay trong từ trường chỉ tạo ra dòng điện một chiều.','Số đường sức từ qua cuộn dây quay luân phiên tăng, giảm.'],
  ['Máy phát điện xoay chiều hoạt động dựa trên hiện tượng cảm ứng điện từ.','Máy phát điện xoay chiều hoạt động dựa trên hiện tượng khúc xạ ánh sáng.','Máy phát điện gồm nam châm và cuộn dây chuyển động tương đối với nhau.'],
  ['Dòng điện trong mạng điện gia đình ở Việt Nam là dòng điện xoay chiều có tần số 50 Hz.','Dòng điện trong mạng điện gia đình ở Việt Nam là dòng điện một chiều.','Mạng điện gia đình là 220 V – 50 Hz.']]);
HD(14,{
  khong:['TH','Trường hợp nào sau đây <b>không</b> làm xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín?','Nam châm và cuộn dây chuyển động cùng vận tốc, cùng hướng, giữ nguyên vị trí so với nhau.',['Đưa nam châm lại gần cuộn dây.','Đưa cuộn dây ra xa nam châm.','Quay nam châm quanh trục thẳng đứng trước cuộn dây.'],'Vị trí tương đối không đổi nên số đường sức từ qua cuộn dây không đổi.'],
  tnled:['TH','Hai đèn LED mắc song song, ngược cực vào hai đầu một cuộn dây. Khi đưa nam châm lại gần rồi ra xa cuộn dây thì hai đèn','luân phiên sáng.',['cùng sáng liên tục.','không đèn nào sáng.','chỉ một đèn luôn sáng.'],'Dòng điện cảm ứng đổi chiều nên hai đèn LED lần lượt sáng.'],
  tnkim:['TH','Nối cuộn dây với điện kế. Khi nam châm đứng yên trong lòng cuộn dây thì kim điện kế','chỉ vạch 0.',['lệch sang phải.','lệch sang trái.','dao động liên tục hai bên vạch 0.'],'Không có dòng điện cảm ứng vì số đường sức từ không biến thiên.'],
  mp:['NB','Bộ phận chính của máy phát điện xoay chiều là','nam châm và cuộn dây dẫn.',['pin và bóng đèn.','ampe kế và vôn kế.','biến trở và công tắc.'],'Một bộ phận quay, một bộ phận đứng yên; hoạt động nhờ cảm ứng điện từ.'],
  ch:['TH','Trong máy phát điện xoay chiều có khung dây quay, vành khuyên và chổi quét có tác dụng','đưa dòng điện từ khung dây đang quay ra mạch ngoài.',['tạo ra từ trường.','làm khung dây quay nhanh hơn.','đo cường độ dòng điện.'],'Vành khuyên quay cùng khung dây, luôn tiếp xúc với chổi quét đứng yên.'],
  bop:['TH','Đặt vòng dây dẫn kín, mềm trong từ trường của nam châm rồi bóp cho vòng dây dẹt lại. Trong lúc bóp, vòng dây có dòng điện cảm ứng vì','diện tích vòng dây thay đổi làm số đường sức từ xuyên qua nó thay đổi.',['vòng dây nóng lên do tay người.','từ trường của nam châm biến mất.','điện trở của vòng dây bằng không.'],'Số đường sức từ xuyên qua tiết diện vòng dây biến thiên.'],
  den:['TH','Đèn xe đạp dùng đinamô sáng khi bánh xe quay vì trong đinamô có','nam châm quay làm số đường sức từ qua cuộn dây biến thiên, sinh ra dòng điện cảm ứng.',['pin được nạp sẵn điện.','ma sát làm dây tóc bóng đèn nóng sáng.','ánh sáng mặt trời chuyển hoá thành điện.'],'Đinamô xe đạp là một máy phát điện nhỏ.']
});
NX(14,{
  hinh:['TH',r=>{const c=r.pick(['N','S']),l=r.chance(.5);return{q:`Nam châm thẳng chuyển động ${l?'lại gần':'ra xa'} một vòng dây dẫn kín đứng yên như hình vẽ.${hinhNC(c,l)}Nhận xét nào sau đây đúng?`,a:`Số đường sức từ xuyên qua vòng dây ${l?'tăng':'giảm'}, trong vòng dây có dòng điện cảm ứng.`,w:[`Số đường sức từ xuyên qua vòng dây ${l?'giảm':'tăng'}, trong vòng dây có dòng điện cảm ứng.`,'Số đường sức từ xuyên qua vòng dây không đổi, không có dòng điện cảm ứng.',`Số đường sức từ xuyên qua vòng dây ${l?'tăng':'giảm'} nhưng không có dòng điện cảm ứng.`],s:`Nam châm ${l?'lại gần':'ra xa'} thì số đường sức từ qua vòng dây ${l?'tăng':'giảm'}, tức là biến thiên, nên có dòng điện cảm ứng.`}}],
  dao:['TH',r=>{const a=r.pick(['Bắc','Nam']),b=a==='Bắc'?'Nam':'Bắc';return{q:`Đưa cực ${a} của nam châm lại gần một đầu cuộn dây nối với điện kế thì kim điện kế lệch sang phải. Thao tác nào sau đây cũng làm kim lệch sang phải?`,a:`Đưa cực ${b} ra xa đầu cuộn dây đó.`,w:[`Đưa cực ${a} ra xa đầu cuộn dây đó.`,`Đưa cực ${b} lại gần đầu cuộn dây đó.`,`Giữ cực ${a} đứng yên sát đầu cuộn dây.`],s:'Đổi cực nam châm thì dòng điện cảm ứng đổi chiều; đổi chiều chuyển động cũng làm dòng điện đổi chiều. Đổi cả hai thì chiều dòng điện như cũ.'}}]
});
BT(14,{
  dc:['TH',r=>{const f=r.pick([50,60,25,40]),t=r.pick([1,2,3,5,10]);return{d:`Dòng điện xoay chiều có tần số ${f} Hz, trong mỗi chu kì dòng điện đổi chiều 2 lần.`,h:`số lần dòng điện đổi chiều trong ${t} giây`,a:2*f*t,u:'lần',w:[f*t,4*f*t,f*t/2],s:`Mỗi giây có ${f} chu kì, đổi chiều ${2*f} lần; trong ${t} s: ${so(2*f*t)} lần.`}}],
  f:['TH',r=>{const f=r.pick([50,60,25,20,40]);return{d:`Một dòng điện xoay chiều đổi chiều ${2*f} lần trong một giây, mỗi chu kì đổi chiều 2 lần.`,h:'tần số của dòng điện',a:f,u:'Hz',w:[2*f,4*f,f/2],s:`f = ${2*f}/2 = ${f} Hz.`}}]
});
DEM(14,'dem','TH','cảm ứng điện từ và dòng điện xoay chiều',[
  ['Khi đưa nam châm ra xa cuộn dây dẫn kín, trong cuộn dây có dòng điện cảm ứng.','Chỉ khi đưa nam châm lại gần cuộn dây dẫn kín, trong cuộn dây mới có dòng điện cảm ứng.','Lại gần hay ra xa đều làm số đường sức từ biến thiên.'],
  ['Dòng điện cảm ứng chỉ tồn tại trong thời gian số đường sức từ qua cuộn dây biến thiên.','Dòng điện cảm ứng vẫn tiếp tục chạy mãi sau khi nam châm dừng lại.','Hết biến thiên thì hết dòng điện cảm ứng.'],
  ['Ở nhà máy thuỷ điện, năng lượng của dòng nước làm quay tua bin và máy phát điện.','Ở nhà máy thuỷ điện, nước được đun nóng để trực tiếp tạo ra dòng điện một chiều.','Tua bin quay làm rôto của máy phát điện quay.'],
  ['Ắc quy và pin cung cấp dòng điện một chiều.','Ắc quy và pin cung cấp dòng điện xoay chiều.','Dòng điện từ pin, ắc quy có chiều không đổi.'],
  ['Trong máy phát điện xoay chiều có thể cho nam châm quay, cuộn dây đứng yên.','Trong máy phát điện xoay chiều cả nam châm và cuộn dây đều phải đứng yên.','Cần có chuyển động tương đối để số đường sức từ biến thiên.'],
  ['Cuộn dây quay đều trong từ trường tạo ra dòng điện có chiều luân phiên thay đổi.','Cuộn dây quay đều trong từ trường tạo ra dòng điện có chiều không đổi trong cuộn dây.','Số đường sức từ luân phiên tăng, giảm.']]);
DB(14,{
  d1:['TH',r=>{const c=r.pick(['N','S']),l=r.chance(.5);return{d:`Một nam châm thẳng chuyển động ${l?'lại gần':'ra xa'} một vòng dây dẫn kín đứng yên như hình vẽ.${hinhNC(c,l)}`,i:[
    [`Số đường sức từ xuyên qua vòng dây ${l?'tăng':'giảm'}.`,`Số đường sức từ xuyên qua vòng dây ${l?'giảm':'tăng'}.`,'Càng gần nam châm từ trường càng mạnh, đường sức từ càng dày.'],
    ['Trong vòng dây có dòng điện cảm ứng.','Trong vòng dây không có dòng điện cảm ứng.','Số đường sức từ xuyên qua vòng dây kín biến thiên.'],
    [`Nếu cho nam châm chuyển động ${l?'ra xa':'lại gần'} vòng dây thì dòng điện cảm ứng có chiều ngược lại.`,`Nếu cho nam châm chuyển động ${l?'ra xa':'lại gần'} vòng dây thì chiều dòng điện cảm ứng vẫn như cũ.`,'Số đường sức từ tăng và giảm cho hai dòng điện ngược chiều nhau.'],
    ['Khi nam châm dừng lại thì dòng điện cảm ứng mất đi.','Khi nam châm dừng lại thì dòng điện cảm ứng vẫn được duy trì.','Số đường sức từ không còn biến thiên.']]}}],
  d2:['VD',()=>({d:'Một máy phát điện xoay chiều gồm khung dây dẫn quay giữa hai cực của nam châm, hai vành khuyên và hai chổi quét nối với bóng đèn.',i:[
    ['Khi khung dây quay, số đường sức từ xuyên qua khung luân phiên tăng, giảm.','Khi khung dây quay, số đường sức từ xuyên qua khung không thay đổi.','Hướng của khung so với từ trường thay đổi liên tục.'],
    ['Dòng điện qua bóng đèn là dòng điện xoay chiều.','Dòng điện qua bóng đèn là dòng điện một chiều.','Dòng điện trong khung đổi chiều luân phiên, vành khuyên giữ nguyên sự đổi chiều đó.'],
    ['Máy phát điện chuyển hoá cơ năng thành năng lượng điện.','Máy phát điện chuyển hoá năng lượng điện thành cơ năng.','Động cơ điện mới chuyển hoá năng lượng điện thành cơ năng.'],
    ['Khi khung dây ngừng quay thì đèn tắt.','Khi khung dây ngừng quay thì đèn vẫn sáng.','Không còn dòng điện cảm ứng.']]})]
});
TA(14,{
  t1:['TH',()=>({d:'Một cuộn dây dẫn kín nối với điện kế và một nam châm thẳng.',p:[
    ['Nêu điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín.',[['Số đường sức từ xuyên qua tiết diện của cuộn dây dẫn kín',.25],['phải biến thiên (tăng hoặc giảm)',.25]]],
    ['Nêu hai cách dùng nam châm trên để làm kim điện kế lệch khỏi vạch 0.',[['Cách 1: đưa nam châm lại gần (hoặc ra xa) cuộn dây, hoặc di chuyển cuộn dây so với nam châm',.25],['Cách 2: quay nam châm trước đầu cuộn dây',.25]]]]})],
  t2:['VD',()=>({d:'Một nam châm quay đều quanh trục thẳng đứng trước một cuộn dây dẫn kín.',p:[
    ['Vì sao dòng điện trong cuộn dây là dòng điện xoay chiều?',[['Khi nam châm quay, số đường sức từ xuyên qua cuộn dây luân phiên tăng, giảm',.25],['Dòng điện cảm ứng vì thế luân phiên đổi chiều, đó là dòng điện xoay chiều',.25]]],
    ['Kể tên thiết bị hoạt động theo nguyên tắc này và cho biết sự chuyển hoá năng lượng trong thiết bị đó.',[['Máy phát điện xoay chiều (đinamô xe đạp, máy phát điện ở nhà máy điện)',.25],['Cơ năng chuyển hoá thành năng lượng điện',.25]]]]})]
});

/* ---------------- Bài 15. Tác dụng của dòng điện xoay chiều ---------------- */
LT(15,'td','NB','các tác dụng của dòng điện xoay chiều',[
  ['Dòng điện xoay chiều có tác dụng nhiệt, tác dụng phát sáng, tác dụng từ và tác dụng sinh lí.','Dòng điện xoay chiều chỉ có tác dụng nhiệt.','Ngoài tác dụng nhiệt còn có tác dụng phát sáng, từ, sinh lí.'],
  ['Dòng điện xoay chiều chạy qua dây dẫn có điện trở làm dây nóng lên.','Dòng điện xoay chiều chạy qua dây dẫn có điện trở làm dây lạnh đi.','Đó là tác dụng nhiệt.'],
  ['Dòng điện xoay chiều chạy qua cuộn dây có lõi sắt làm lõi sắt hút được các vật bằng sắt.','Dòng điện xoay chiều chạy qua cuộn dây có lõi sắt không tạo ra từ trường.','Dòng điện xoay chiều có tác dụng từ.'],
  ['Dòng điện xoay chiều chạy qua cơ thể người có thể gây co giật, nguy hiểm đến tính mạng.','Dòng điện xoay chiều chạy qua cơ thể người luôn vô hại.','Đó là tác dụng sinh lí của dòng điện.'],
  ['Khi dòng điện xoay chiều đổi chiều thì cực từ của nam châm điện cũng đổi.','Khi dòng điện xoay chiều đổi chiều thì cực từ của nam châm điện không đổi.','Chiều từ trường của cuộn dây phụ thuộc chiều dòng điện.'],
  ['Tác dụng nhiệt của dòng điện không phụ thuộc vào chiều dòng điện.','Tác dụng nhiệt chỉ có khi dòng điện có chiều không đổi.','Dòng điện xoay chiều vẫn làm nóng bàn là, ấm điện.']]);
LT(15,'at','TH','an toàn khi sử dụng điện',[
  ['Không chạm vào ổ điện, dây điện bị hở khi tay ướt.','Có thể cắm phích điện khi tay ướt vì nước không dẫn điện.','Nước thường dẫn điện, dễ bị điện giật.'],
  ['Khi thấy người bị điện giật phải ngắt nguồn điện trước khi cứu.','Khi thấy người bị điện giật phải nắm ngay tay người đó để kéo ra.','Chạm trực tiếp vào người bị nạn khi chưa ngắt điện thì người cứu cũng bị điện giật.'],
  ['Dùng cầu chì hoặc aptomat để tự ngắt mạch khi dòng điện quá lớn.','Dùng dây đồng to thay cho cầu chì để mạch không bao giờ bị ngắt.','Dây đồng không đứt khi có sự cố, dễ gây cháy.'],
  ['Cần ngắt điện trước khi thay bóng đèn hoặc sửa chữa thiết bị điện.','Có thể sửa thiết bị điện khi vẫn cắm điện nếu làm nhanh.','Phải ngắt nguồn điện để tránh bị điện giật.'],
  ['Không cắm quá nhiều thiết bị công suất lớn vào cùng một ổ điện.','Nên cắm tất cả các thiết bị công suất lớn vào cùng một ổ điện cho gọn.','Dòng điện quá lớn làm nóng dây dẫn, có thể gây cháy.'],
  ['Không thả diều gần đường dây điện cao thế.','Có thể thả diều gần đường dây điện cao thế nếu dây diều khô.','Rất nguy hiểm, có thể bị phóng điện.']]);
const TDUNG={'tác dụng nhiệt':['bàn là điện','ấm điện','nồi cơm điện','bếp điện','máy sấy tóc (phần sinh nhiệt)'],'tác dụng phát sáng':['đèn LED','đèn huỳnh quang','bút thử điện khi chạm vào dây có điện'],'tác dụng từ':['nam châm điện ở cần cẩu','chuông điện','rơ le điện từ','động cơ quạt điện'],'tác dụng sinh lí':['máy khử rung tim','máy kích thích cơ bằng xung điện','máy châm cứu điện']};
NX(15,{
  loai:['NB',r=>{const k=r.pick(Object.keys(TDUNG)),v=r.pick(TDUNG[k]);return{q:`Hoạt động của ${v} chủ yếu dựa trên tác dụng nào của dòng điện?`,a:hoa1(k)+'.',w:Object.keys(TDUNG).filter(x=>x!==k).map(x=>hoa1(x)+'.'),s:`${hoa1(v)} là ứng dụng của ${k} của dòng điện.`}}],
  chon:['NB',r=>{const K=Object.keys(TDUNG),k=r.pick(K);return{q:`Thiết bị nào sau đây hoạt động chủ yếu dựa trên ${k} của dòng điện?`,a:hoa1(r.pick(TDUNG[k]))+'.',w:r.shuffle(K.filter(x=>x!==k)).map(x=>hoa1(r.pick(TDUNG[x]))+'.'),s:`Đó là ứng dụng của ${k}.`}}]
});
HD(15,{
  tnnc:['TH','Đặt một nam châm vĩnh cửu gần đầu ống dây có lõi sắt, cho dòng điện xoay chiều chạy qua ống dây thì nam châm','lần lượt bị hút, bị đẩy.',['luôn bị hút.','luôn bị đẩy.','không chịu tác dụng lực nào.'],'Dòng điện đổi chiều làm cực từ của ống dây đổi, nên nam châm luân phiên bị hút, bị đẩy.'],
  giat:['TH','Khi phát hiện có người bị điện giật, việc cần làm đầu tiên là','ngắt nguồn điện hoặc dùng vật cách điện tách nguồn điện khỏi người đó.',['cầm tay người đó kéo ra ngay.','dội nước vào người đó.','chờ dòng điện tự ngắt.'],'Phải tách người bị nạn khỏi nguồn điện một cách an toàn trước khi sơ cứu.'],
  mri:['TH','Tàu đệm từ và máy chụp cộng hưởng từ (MRI) là ứng dụng của','tác dụng từ của dòng điện.',['tác dụng nhiệt của dòng điện.','tác dụng sinh lí của dòng điện.','tác dụng phát sáng của dòng điện.'],'Cả hai đều dùng từ trường rất mạnh do dòng điện tạo ra.'],
  tim:['TH','Máy khử rung tim dùng dòng điện để','kích thích tim đập trở lại bình thường, dựa trên tác dụng sinh lí.',['sưởi ấm cơ thể, dựa trên tác dụng nhiệt.','chiếu sáng lồng ngực, dựa trên tác dụng phát sáng.','hút kim loại ra khỏi cơ thể, dựa trên tác dụng từ.'],'Dòng điện có tác dụng lên cơ thể sống gọi là tác dụng sinh lí.'],
  den:['TH','So với bóng đèn sợi đốt có cùng độ sáng, bóng đèn LED','tiêu thụ ít năng lượng điện hơn vì ít hao phí thành nhiệt.',['tiêu thụ nhiều năng lượng điện hơn.','có nhiệt độ dây tóc cao hơn.','không cần dòng điện.'],'Đèn sợi đốt phát sáng nhờ dây tóc nóng đỏ nên hao phí nhiệt lớn.'],
  ampe:['NB','Kí hiệu AC (~) trên các dụng cụ đo điện cho biết dụng cụ dùng để đo với dòng điện','xoay chiều.',['một chiều.','cảm ứng của pin.','có chiều không đổi.'],'AC: dòng điện xoay chiều; DC: dòng điện một chiều.']
});
DEM(15,'dem','TH','tác dụng của dòng điện xoay chiều và an toàn điện',[
  ['Ấm điện hoạt động dựa trên tác dụng nhiệt của dòng điện.','Ấm điện hoạt động dựa trên tác dụng sinh lí của dòng điện.','Dây điện trở trong ấm nóng lên làm nóng nước.'],
  ['Chuông điện hoạt động dựa trên tác dụng từ của dòng điện.','Chuông điện hoạt động dựa trên tác dụng phát sáng của dòng điện.','Nam châm điện hút, nhả búa gõ chuông.'],
  ['Dòng điện xoay chiều có thể làm bóng đèn LED phát sáng.','Dòng điện xoay chiều không thể làm đèn nào phát sáng.','Đó là tác dụng phát sáng.'],
  ['Nồi cơm điện có vỏ kim loại cần được nối đất để an toàn.','Nối đất cho vỏ kim loại của thiết bị làm tăng nguy cơ bị điện giật.','Nối đất giúp dòng điện rò truyền xuống đất.'],
  ['Khi điện giật, dòng điện đi qua cơ thể gây ra tác dụng sinh lí.','Khi điện giật, dòng điện không đi qua cơ thể người.','Dòng điện đi qua cơ thể làm cơ co giật.'],
  ['Trong nồi cơm điện, phần năng lượng điện chủ yếu chuyển hoá thành nhiệt năng.','Trong nồi cơm điện, phần năng lượng điện chủ yếu chuyển hoá thành cơ năng.','Nồi cơm điện dùng tác dụng nhiệt.']]);
BT(15,{
  Q:['TH',r=>{const [P,p]=r.pick(tich([500,600,800,1000,1200,1500,2000],[1,2,3,4,5,10,15]).filter(([P,p])=>tk(P*p*60/1000)));return{d:`Một ấm điện hoạt động bình thường với công suất ${so(P)} W trong ${p} phút. Coi toàn bộ năng lượng điện chuyển hoá thành nhiệt.`,h:'nhiệt lượng ấm toả ra',a:P*p*60/1000,u:'kJ',w:[P*p/1000,P*60/p/1000,P*p*6/1000],s:`Q = ${so(P)}·${p*60} = ${so(P*p*60)} J = ${so(P*p*60/1000)} kJ.`}}],
  RI:['VD',r=>{const [R,J,t]=r.pick(tich([10,20,22,40,44,50,80,100],[.5,1,2,3,5],[1,2,5,10]).filter(([R,J,t])=>tk(J*J*R*t*60/1000)&&J*R<=230));return{d:`Dòng điện có cường độ ${so(J)} A chạy qua một dây điện trở ${R} Ω trong ${t} phút. Coi toàn bộ năng lượng điện chuyển hoá thành nhiệt.`,h:'nhiệt lượng toả ra trên dây',a:J*J*R*t*60/1000,u:'kJ',w:[J===1?R*t/1000*30:J*R*t*60/1000,J*J*R*t/1000,J*R*R*t*60/1e3>9999?J*J*R*t*120/1000:J*R*R*t*60/1e3],s:`U = IR = ${so(J*R)} V; Q = UIt = ${so(J*R)}·${so(J)}·${t*60} = ${so(J*J*R*t*60)} J = ${so(J*J*R*t*60/1000)} kJ.`}}]
});
DB(15,{
  d1:['TH',()=>({d:'Máy sấy tóc có dây điện trở, một động cơ làm quay cánh quạt và một đèn báo, dùng với nguồn điện xoay chiều 220 V.',i:[
    ['Dây điện trở nóng lên là nhờ tác dụng nhiệt của dòng điện.','Dây điện trở nóng lên là nhờ tác dụng sinh lí của dòng điện.','Dòng điện qua điện trở làm nó nóng lên.'],
    ['Động cơ quay được là nhờ tác dụng từ của dòng điện.','Động cơ quay được là nhờ tác dụng phát sáng của dòng điện.','Từ trường tác dụng lực lên cuộn dây có dòng điện.'],
    ['Đèn báo sáng là nhờ tác dụng phát sáng của dòng điện.','Đèn báo sáng là nhờ tác dụng từ của dòng điện.','Dòng điện làm đèn phát sáng.'],
    ['Không nên dùng máy sấy tóc khi đang ở trong bồn tắm có nước.','Dùng máy sấy tóc trong bồn tắm có nước vẫn an toàn.','Nước làm tăng nguy cơ bị điện giật.']]})],
  d2:['TH',()=>({d:'Cuộn dây có lõi sắt được nối với nguồn điện xoay chiều, phía dưới có một số đinh sắt nhỏ.',i:[
    ['Khi có dòng điện chạy qua cuộn dây, các đinh sắt bị hút.','Khi có dòng điện chạy qua cuộn dây, các đinh sắt bị đẩy ra xa.','Cuộn dây có lõi sắt trở thành nam châm điện, hút các vật bằng sắt.'],
    ['Khi ngắt dòng điện, các đinh sắt rơi xuống.','Khi ngắt dòng điện, các đinh sắt vẫn bị hút chặt.','Lõi sắt non mất từ tính khi ngắt điện.'],
    ['Cực từ của nam châm điện này luân phiên thay đổi.','Cực từ của nam châm điện này không thay đổi.','Dòng điện đổi chiều làm từ trường đổi chiều.'],
    ['Thí nghiệm chứng tỏ dòng điện xoay chiều có tác dụng từ.','Thí nghiệm chứng tỏ dòng điện xoay chiều có tác dụng sinh lí.','Dòng điện tạo ra từ trường hút đinh sắt.']]})]
});
TA(15,{
  t1:['TH',()=>({d:'Dòng điện xoay chiều được dùng rất rộng rãi trong đời sống.',p:[
    ['Kể tên bốn tác dụng của dòng điện xoay chiều.',[['Tác dụng nhiệt, tác dụng phát sáng',.25],['Tác dụng từ, tác dụng sinh lí',.25]]],
    ['Nêu một thiết bị ứng dụng tác dụng nhiệt và một thiết bị ứng dụng tác dụng từ.',[['Tác dụng nhiệt: bàn là, ấm điện, bếp điện, nồi cơm điện…',.25],['Tác dụng từ: chuông điện, cần cẩu dùng nam châm điện, động cơ điện…',.25]]]]})],
  t2:['VD',()=>({d:'Một học sinh thấy bạn mình bị điện giật khi chạm vào dây điện bị hở.',p:[
    ['Dòng điện đã gây ra tác dụng gì với cơ thể người bị nạn? Vì sao không được chạm trực tiếp vào người đó?',[['Tác dụng sinh lí, làm co giật các cơ, có thể gây ngừng tim',.25],['Cơ thể người dẫn điện nên người cứu cũng sẽ bị điện giật',.25]]],
    ['Nêu các bước nên làm để cứu người bị nạn.',[['Ngắt cầu dao, rút phích cắm hoặc dùng vật cách điện khô (gậy gỗ, nhựa) tách dây điện ra',.25],['Gọi người lớn, gọi cấp cứu 115 và sơ cứu nếu biết cách',.25]]]]})]
});

/* ---------------- Bài 16. Vòng năng lượng trên Trái Đất. Năng lượng hoá thạch ---------------- */
LT(16,'vong','NB','vòng năng lượng trên Trái Đất',[
  ['Phần lớn năng lượng trên Trái Đất có nguồn gốc từ năng lượng ánh sáng mặt trời.','Phần lớn năng lượng trên Trái Đất có nguồn gốc từ Mặt Trăng.','Mặt Trời cung cấp ánh sáng và nhiệt cho Trái Đất.'],
  ['Cây xanh chuyển hoá năng lượng ánh sáng thành hoá năng nhờ quang hợp.','Cây xanh chuyển hoá hoá năng thành năng lượng ánh sáng nhờ quang hợp.','Quang hợp tích trữ năng lượng ánh sáng trong chất hữu cơ.'],
  ['Năng lượng được truyền từ thực vật sang động vật qua thức ăn.','Động vật tự tạo ra năng lượng mà không cần thức ăn.','Động vật lấy hoá năng dự trữ trong thức ăn.'],
  ['Trong vòng tuần hoàn của nước, năng lượng mặt trời làm nước bay hơi.','Trong vòng tuần hoàn của nước, nước tự bay hơi mà không cần năng lượng.','Nước nhận năng lượng nhiệt từ Mặt Trời để bay hơi.'],
  ['Năng lượng của dòng nước chảy trên sông có nguồn gốc từ năng lượng mặt trời.','Năng lượng của dòng nước chảy trên sông có nguồn gốc từ năng lượng hạt nhân trong nước.','Mặt Trời làm nước bay hơi, tạo mây, mưa ở vùng cao rồi chảy xuống thấp.'],
  ['Gió hình thành do Mặt Trời làm nóng bề mặt Trái Đất không đều.','Gió hình thành do cây cối lay động.','Không khí nóng lên, chuyển động tạo thành gió.']]);
LT(16,'ht','NB','năng lượng hoá thạch',[
  ['Than, dầu mỏ, khí thiên nhiên là nhiên liệu hoá thạch.','Gỗ, rơm rạ, bã mía là nhiên liệu hoá thạch.','Gỗ, rơm rạ, bã mía là sinh khối.'],
  ['Nhiên liệu hoá thạch được hình thành từ xác sinh vật bị chôn vùi qua hàng triệu năm.','Nhiên liệu hoá thạch được hình thành trong vài chục năm.','Quá trình hình thành kéo dài hàng triệu năm.'],
  ['Nhiên liệu hoá thạch có thể bị cạn kiệt.','Nhiên liệu hoá thạch là nguồn năng lượng vô hạn.','Tốc độ khai thác nhanh hơn rất nhiều tốc độ hình thành.'],
  ['Đốt nhiên liệu hoá thạch thải ra khí carbon dioxide gây hiệu ứng nhà kính.','Đốt nhiên liệu hoá thạch không thải ra khí nào.','Đốt than, dầu, khí sinh ra CO₂.'],
  ['Đốt nhiên liệu hoá thạch có thể sinh ra khí sulfur dioxide gây mưa acid.','Đốt nhiên liệu hoá thạch làm không khí sạch hơn.','SO₂ và NO₂ gây mưa acid.'],
  ['Giá nhiên liệu hoá thạch phụ thuộc vào chi phí khai thác, vận chuyển, chế biến.','Giá nhiên liệu hoá thạch không phụ thuộc vào chi phí khai thác.','Chi phí thăm dò, khoan, vận chuyển, lưu kho, xử lí môi trường đều tính vào giá.']]);
HD(16,{
  khi:['NB','Khí thải nào sau đây sinh ra khi đốt nhiên liệu hoá thạch là nguyên nhân chính làm tăng hiệu ứng nhà kính?','Carbon dioxide.',['Oxygen.','Nitrogen.','Hydrogen.'],'CO₂ giữ nhiệt trong khí quyển.'],
  uu:['TH','Ưu điểm nào sau đây khiến nhiên liệu hoá thạch vẫn được sử dụng rộng rãi?','Toả nhiều nhiệt khi cháy, dễ vận chuyển và lưu trữ, sẵn có công nghệ khai thác.',['Không bao giờ cạn kiệt.','Không gây ô nhiễm môi trường.','Chỉ mất vài năm để hình thành lại.'],'Các ưu điểm này đi kèm nhược điểm là cạn kiệt và gây ô nhiễm.'],
  gia:['TH','Khi các mỏ dầu dễ khai thác cạn dần, phải khoan ở vùng biển sâu hơn thì chi phí khai thác','tăng, làm giá dầu có xu hướng tăng.',['giảm, làm giá dầu có xu hướng giảm.','không đổi.','bằng không.'],'Khoan ở vùng biển sâu tốn kém hơn.'],
  dien:['TH','Trong nhà máy nhiệt điện chạy than, chuỗi chuyển hoá năng lượng chính là','hoá năng → nhiệt năng → cơ năng → điện năng.',['quang năng → điện năng → hoá năng → cơ năng.','cơ năng → hoá năng → nhiệt năng → điện năng.','điện năng → nhiệt năng → cơ năng → hoá năng.'],'Than cháy làm hoá hơi nước, hơi nước quay tua bin, tua bin quay máy phát điện.'],
  mua:['TH','Mưa acid làm hỏng công trình xây dựng, hại cây trồng chủ yếu do các khí','sulfur dioxide và nitrogen dioxide.',['oxygen và nitrogen.','hydrogen và helium.','oxygen và hơi nước.'],'Các khí này hoà tan trong nước mưa tạo thành acid.'],
  mt:['NB','Nguồn năng lượng chủ yếu cung cấp cho các vật sống trên Trái Đất là','Mặt Trời.',['than đá.','gió.','lõi Trái Đất.'],'Năng lượng ánh sáng mặt trời đi vào vật sống qua quang hợp.']
});
DEM(16,'dem','TH','năng lượng hoá thạch',[
  ['Dầu mỏ được dùng để sản xuất xăng, dầu diesel.','Dầu mỏ không dùng để sản xuất xăng.','Xăng, dầu diesel là sản phẩm chế biến từ dầu mỏ.'],
  ['Năng lượng trong nhiên liệu hoá thạch có nguồn gốc từ năng lượng mặt trời.','Năng lượng trong nhiên liệu hoá thạch không liên quan đến Mặt Trời.','Sinh vật thời xưa tích trữ năng lượng mặt trời.'],
  ['Khai thác than có thể làm ô nhiễm đất và nguồn nước.','Khai thác than không ảnh hưởng đến môi trường.','Khai thác mỏ làm biến đổi cảnh quan, gây ô nhiễm đất, nước, bụi.'],
  ['Cần hạn chế sử dụng nhiên liệu hoá thạch để bảo vệ môi trường.','Nên tăng cường sử dụng nhiên liệu hoá thạch để bảo vệ môi trường.','Đốt nhiên liệu hoá thạch gây ô nhiễm, hiệu ứng nhà kính.'],
  ['Khí carbon monoxide sinh ra khi nhiên liệu cháy thiếu oxygen rất độc.','Khí carbon monoxide sinh ra khi nhiên liệu cháy thiếu oxygen có lợi cho hô hấp.','CO rất độc, vì vậy không đốt than trong phòng kín.'],
  ['Chi phí xử lí môi trường làm tăng giá thành nhiên liệu.','Chi phí xử lí môi trường làm giảm giá thành nhiên liệu.','Mọi chi phí thêm đều làm tăng giá thành.']]);
BT(16,{
  Q:['TH',r=>{const [n,q,m]=r.pick(tich([['than đá',27],['dầu hoả',44],['xăng',46],['khí thiên nhiên',44],['than bùn',14]],[.5,1,1.5,2,2.5,5,10,20]).map(([[a,b],m])=>[a,b,m]).filter(([a,b,m])=>tk(b*m)));return{d:`Đốt cháy hoàn toàn 1 kg ${n} toả ra nhiệt lượng ${q} MJ.`,h:`nhiệt lượng toả ra khi đốt cháy hoàn toàn ${so(m)} kg ${n}`,a:q*m,u:'MJ',w:[q/m,q+m,q*m*2],s:`${q}·${so(m)} = ${so(q*m)} MJ.`}}],
  co2:['VD',r=>{const [a,b,h]=r.pick(tich([60,75,100],[9,10,15,20],[2,4,5,10]).filter(([a,b,h])=>a>b));const E=(a-b)*h*30/1000,c=r.pick([.7,.8]);return{d:`Thay bóng đèn ${a} W bằng bóng đèn ${b} W có cùng độ sáng, mỗi ngày dùng ${h} giờ. Giả sử để sản xuất 1 kWh điện từ than, khí CO₂ thải ra là ${so(c)} kg.`,h:'khối lượng khí CO₂ giảm được trong 30 ngày',a:E*c,u:'kg',tr:tk(E*c)?null:1,w:[E,(a+b)*h*30/1000*c,E*c/30],s:`Điện năng tiết kiệm: (${a} − ${b})/1&nbsp;000·${h}·30 = ${so(E)} kWh; CO₂ giảm: ${so(E)}·${so(c)} ${tk(E*c)?'=':'≈'} ${so(tk(E*c)?E*c:lam(E*c,1))} kg.`}}]
});
DB(16,{
  d1:['TH',()=>({d:'Một nhà máy nhiệt điện dùng than đá làm nhiên liệu.',i:[
    ['Than đá là nhiên liệu hoá thạch.','Than đá là nguồn năng lượng tái tạo.','Than đá hình thành qua hàng triệu năm, khai thác sẽ cạn dần.'],
    ['Khi than cháy, hoá năng chuyển hoá thành nhiệt năng.','Khi than cháy, nhiệt năng chuyển hoá thành hoá năng.','Đốt cháy nhiên liệu toả nhiệt.'],
    ['Khói thải của nhà máy có thể chứa khí sulfur dioxide.','Khói thải của nhà máy chỉ gồm khí oxygen.','Than thường chứa sulfur nên khi cháy sinh ra SO₂.'],
    ['Lắp thiết bị xử lí khí thải làm giảm ô nhiễm nhưng làm tăng chi phí sản xuất điện.','Lắp thiết bị xử lí khí thải làm giảm chi phí sản xuất điện.','Chi phí xử lí môi trường được tính vào giá thành.']]})],
  d2:['TH',()=>({d:'Xét chuỗi: ánh sáng mặt trời → cỏ → bò → người.',i:[
    ['Cỏ tích trữ năng lượng nhờ quá trình quang hợp.','Cỏ tích trữ năng lượng nhờ ăn chất hữu cơ có sẵn trong đất.','Quang hợp chuyển hoá quang năng thành hoá năng.'],
    ['Năng lượng truyền từ cỏ sang bò dưới dạng hoá năng trong thức ăn.','Năng lượng truyền từ cỏ sang bò dưới dạng năng lượng điện.','Chất hữu cơ trong cỏ chứa hoá năng.'],
    ['Một phần năng lượng bò nhận được toả ra môi trường dưới dạng nhiệt.','Toàn bộ năng lượng bò nhận được được tích trữ lại trong cơ thể bò.','Năng lượng dùng cho vận động, giữ ấm cơ thể và toả nhiệt.'],
    ['Nguồn gốc năng lượng của cả chuỗi là Mặt Trời.','Nguồn gốc năng lượng của cả chuỗi là phân bón.','Mặt Trời cung cấp năng lượng ánh sáng cho cỏ.']]})]
});
TA(16,{
  t1:['TH',()=>({d:'Than, dầu mỏ, khí thiên nhiên hiện vẫn là các nguồn năng lượng quan trọng.',p:[
    ['Nêu hai ưu điểm của nhiên liệu hoá thạch.',[['Toả nhiều nhiệt khi cháy, khai thác được với khối lượng lớn',.25],['Dễ vận chuyển, lưu trữ và sử dụng; công nghệ khai thác, sử dụng đã phổ biến',.25]]],
    ['Nêu hai nhược điểm của nhiên liệu hoá thạch.',[['Trữ lượng có hạn, hình thành mất hàng triệu năm nên sẽ cạn kiệt',.25],['Khi đốt thải ra CO₂, SO₂, NO₂, bụi gây hiệu ứng nhà kính, mưa acid, ô nhiễm không khí',.25]]]]})],
  t2:['TH',()=>({d:'Xét vòng tuần hoàn của nước trên Trái Đất.',p:[
    ['Năng lượng mặt trời có vai trò gì trong vòng tuần hoàn của nước?',[['Mặt Trời cung cấp nhiệt làm nước ở sông, hồ, biển bay hơi',.25],['Hơi nước lên cao, gặp lạnh ngưng tụ thành mây rồi mưa xuống',.25]]],
    ['Vì sao nói năng lượng của nhà máy thuỷ điện có nguồn gốc từ Mặt Trời?',[['Nhờ Mặt Trời, nước được đưa lên cao và mưa xuống vùng cao nên có thế năng',.25],['Nước chảy từ cao xuống thấp, thế năng chuyển hoá thành động năng làm quay tua bin phát điện',.25]]]]})]
});

/* ---------------- Bài 17. Một số dạng năng lượng tái tạo ---------------- */
const NLTT=[['năng lượng mặt trời','pin mặt trời'],['năng lượng gió','tua bin gió'],['năng lượng từ dòng sông','đập thuỷ điện'],['năng lượng từ sóng biển','máy phát điện dùng phao nổi trên mặt biển'],['năng lượng sinh khối','hầm biogas']];
LT(17,'tt','NB','năng lượng tái tạo',[
  ['Năng lượng tái tạo có sẵn trong thiên nhiên và liên tục được bổ sung.','Năng lượng tái tạo dùng hết thì phải mất hàng triệu năm mới có lại.','Phải mất hàng triệu năm mới hình thành là nhiên liệu hoá thạch.'],
  ['Năng lượng mặt trời, gió, sóng biển, dòng sông là các dạng năng lượng tái tạo.','Than, dầu mỏ, khí thiên nhiên là các dạng năng lượng tái tạo.','Than, dầu mỏ, khí thiên nhiên là năng lượng hoá thạch.'],
  ['Pin mặt trời chuyển hoá trực tiếp năng lượng ánh sáng thành năng lượng điện.','Pin mặt trời chuyển hoá hoá năng của nhiên liệu thành năng lượng điện.','Pin mặt trời không cần đốt nhiên liệu.'],
  ['Tua bin gió chuyển hoá động năng của gió thành năng lượng điện.','Tua bin gió chuyển hoá nhiệt năng của gió thành hoá năng.','Gió làm quay cánh quạt, quay máy phát điện.'],
  ['Phân, rác hữu cơ, phụ phẩm nông nghiệp có thể dùng để sản xuất khí biogas.','Khí biogas được khai thác từ các mỏ dầu dưới đáy biển.','Biogas sinh ra khi phân huỷ sinh khối.'],
  ['Khi hoạt động, pin mặt trời không phát thải khí gây hiệu ứng nhà kính.','Khi hoạt động, pin mặt trời thải ra nhiều khí carbon dioxide.','Pin mặt trời không đốt nhiên liệu.']]);
LT(17,'uunh','TH','ưu điểm và nhược điểm của các dạng năng lượng tái tạo',[
  ['Điện mặt trời phụ thuộc vào thời tiết và thời gian trong ngày.','Điện mặt trời có công suất không đổi suốt ngày đêm.','Ban đêm và trời nhiều mây thì pin phát điện rất ít.'],
  ['Pin mặt trời hết hạn sử dụng cần được thu gom, xử lí để không gây ô nhiễm.','Pin mặt trời hết hạn sử dụng tự phân huỷ, không ảnh hưởng đến môi trường.','Tấm pin cũ là rác thải điện tử.'],
  ['Tua bin gió có thể gây tiếng ồn và ảnh hưởng đến các loài chim.','Tua bin gió hoạt động không gây ra ảnh hưởng nào tới xung quanh.','Đó là các nhược điểm của điện gió.'],
  ['Xây đập thuỷ điện lớn có thể làm thay đổi hệ sinh thái và phải di dời dân cư.','Xây đập thuỷ điện lớn không ảnh hưởng tới hệ sinh thái.','Hồ chứa làm ngập diện tích đất lớn.'],
  ['Chi phí đầu tư ban đầu cho điện mặt trời, điện gió còn cao.','Điện mặt trời, điện gió không cần chi phí đầu tư ban đầu.','Thiết bị và lắp đặt tốn nhiều chi phí.'],
  ['Dùng năng lượng tái tạo giúp giảm phụ thuộc vào nhiên liệu hoá thạch.','Dùng năng lượng tái tạo làm nhiên liệu hoá thạch cạn kiệt nhanh hơn.','Năng lượng tái tạo thay thế một phần nhiên liệu hoá thạch.']]);
LT(17,'tk','TH','sử dụng hiệu quả năng lượng và bảo vệ môi trường',[
  ['Dùng đèn LED thay cho đèn sợi đốt giúp tiết kiệm năng lượng.','Dùng đèn sợi đốt thay cho đèn LED giúp tiết kiệm năng lượng.','Đèn sợi đốt hao phí nhiều nhiệt.'],
  ['Đặt điều hoà ở khoảng 26 °C trở lên vào mùa hè giúp tiết kiệm điện.','Đặt điều hoà ở nhiệt độ càng thấp vào mùa hè càng tiết kiệm điện.','Nhiệt độ đặt càng thấp thì máy càng tiêu thụ nhiều điện.'],
  ['Tắt các thiết bị điện khi không sử dụng.','Nên để tất cả các thiết bị điện hoạt động cả khi không sử dụng.','Tắt thiết bị tránh lãng phí điện.'],
  ['Đi lại bằng phương tiện công cộng giúp giảm lượng khí thải.','Mỗi người đi một ô tô riêng giúp giảm lượng khí thải.','Phương tiện công cộng chở được nhiều người với cùng lượng nhiên liệu.'],
  ['Tận dụng ánh sáng tự nhiên giúp giảm thời gian bật đèn.','Đóng kín cửa sổ, bật đèn cả ban ngày giúp tiết kiệm điện.','Ánh sáng tự nhiên không tốn năng lượng điện.'],
  ['Chọn thiết bị có nhãn năng lượng nhiều sao giúp tiết kiệm điện.','Thiết bị có nhãn năng lượng càng nhiều sao thì càng tốn điện.','Nhãn càng nhiều sao thì hiệu suất năng lượng càng cao.']]);
NX(17,{
  tb:['NB',r=>{const L=r.shuffle(NLTT);return{q:`${hoa1(L[0][1])} dùng để khai thác`,a:L[0][0]+'.',w:L.slice(1,4).map(x=>x[0]+'.'),s:`${hoa1(L[0][1])} khai thác ${L[0][0]}.`}}],
  nao:['NB',r=>{const t=r.chance(.5),A=['Năng lượng gió.','Năng lượng mặt trời.','Năng lượng từ sóng biển.','Năng lượng từ dòng sông.','Năng lượng sinh khối.'],B=['Than đá.','Dầu mỏ.','Khí thiên nhiên.','Khí mỏ dầu.'];return{q:`Nguồn năng lượng nào sau đây ${t?'là':'<b>không</b> phải là'} năng lượng tái tạo?`,a:r.pick(t?A:B),w:r.shuffle(t?B:A).slice(0,3),s:'Than, dầu mỏ, khí mỏ dầu, khí thiên nhiên là năng lượng hoá thạch; mặt trời, gió, sóng biển, dòng sông, sinh khối là năng lượng tái tạo.'}}]
});
HD(17,{
  vung:['TH','Ở nước ta, vùng nào sau đây thuận lợi để phát triển cả điện mặt trời và điện gió?','Vùng ven biển Nam Trung Bộ, nhiều nắng và gió.',['Vùng thung lũng khuất gió, nhiều sương mù.','Vùng rừng rậm ít ánh nắng.','Trong các hang động.'],'Cần nơi có nhiều nắng, gió mạnh và ổn định.'],
  thuy:['TH','Trong nhà máy thuỷ điện, chuỗi chuyển hoá năng lượng chính là','thế năng của nước → động năng → điện năng.',['hoá năng của nước → nhiệt năng → điện năng.','điện năng → động năng → thế năng của nước.','quang năng → hoá năng → điện năng.'],'Nước chảy từ trên cao xuống làm quay tua bin.'],
  mat:['TH','Nhược điểm nào sau đây là của điện mặt trời?','Không phát điện vào ban đêm và giảm mạnh khi trời nhiều mây.',['Thải ra nhiều khí carbon dioxide khi hoạt động.','Nguồn năng lượng sẽ cạn kiệt trong vài chục năm.','Gây tiếng ồn lớn khi hoạt động.'],'Điện mặt trời phụ thuộc vào cường độ ánh sáng.'],
  sinh:['TH','Cách sử dụng sinh khối nào sau đây ít gây ô nhiễm nhất?','Ủ phân, phụ phẩm nông nghiệp trong hầm kín để lấy khí biogas đun nấu.',['Đốt rơm rạ ngoài đồng.','Vứt rác hữu cơ xuống sông.','Đốt củi trong phòng kín.'],'Hầm biogas tận dụng chất thải, tạo khí đốt và phân bón.'],
  viec:['TH','Việc làm nào sau đây <b>không</b> phải là sử dụng hiệu quả năng lượng?','Bật quạt và đèn cả khi không có người trong phòng.',['Rút phích cắm sạc điện thoại khi đã đầy pin.','Đi xe đạp khi đi quãng đường ngắn.','Dùng máy nước nóng năng lượng mặt trời.'],'Thiết bị hoạt động khi không cần là lãng phí năng lượng.']
});
BT(17,{
  P:['TH',r=>{const [E,S,H]=r.pick(tich([800,900,1000],[2,5,10,20,30],[15,20]).filter(([E,S,H])=>tk(E*S*H/1e5)));return{d:`Tấm pin mặt trời có tổng diện tích ${S} m². Mỗi giây, mỗi mét vuông pin nhận được ${so(E)} J năng lượng ánh sáng, trong đó ${H}% chuyển hoá thành năng lượng điện.`,h:'công suất điện của tấm pin',a:E*S*H/1e5,u:'kW',w:[E*S/1e3,E*H/1e5,E*S*H/2e5],s:`Mỗi giây nhận ${so(E)}·${S} = ${so(E*S)} J; phần thành điện: ${so(E*S)}·${so(H/100)} = ${so(E*S*H/100)} J, tức là ${so(E*S*H/100)} W = ${so(E*S*H/1e5)} kW.`}}],
  W:['TH',r=>{const [P,h,n]=r.pick(tich([1,2,3,5,10],[4,5],[1,7,30]).filter(([P,h,n])=>tk(P*h*n)&&P*h*n<=2000));return{d:`Hệ thống pin mặt trời trên mái nhà có công suất phát điện trung bình ${P} kW trong ${h} giờ nắng mỗi ngày.`,h:`năng lượng điện hệ thống tạo ra trong ${n} ngày`,a:P*h*n,u:'kWh',w:[P*n===P*h*n?1:P*n,P*h*n/2,P*h*n*3.6],s:`W = ${P}·${h}${n>1?'·'+n:''} = ${so(P*h*n)} kWh.`}}],
  gio:['TH',r=>{const [P,H]=r.pick(tich([2,3,4,5,6,8],[25,30,40,45,50]).filter(([P,H])=>tk(P*H/100)));return{d:`Động năng của gió truyền tới cánh quạt của một tua bin gió mỗi giây là ${P} MJ. Tua bin chuyển hoá được ${H}% năng lượng này thành năng lượng điện.`,h:'công suất điện của tua bin',a:P*H/100,u:'MW',w:[P,P*(100-H)/100===P*H/100?P*2:P*(100-H)/100,P*H/10],s:`${P}·${so(H/100)} = ${so(P*H/100)} MJ mỗi giây, tức là ${so(P*H/100)} MW.`}}],
  nam:['VD',r=>{const [C,k,g]=r.pick([[60,400,2500],[45,300,2500],[80,500,2000],[90,500,3000],[36,300,2000],[54,300,3000],[48,400,2000]]);return{d:`Một gia đình lắp hệ thống điện mặt trời hết ${C} triệu đồng, mỗi tháng tạo ra ${k} kWh. Giả sử mỗi kWh giúp tiết kiệm ${so(g)} đồng.`,h:'số tháng để số tiền tiết kiệm bằng chi phí lắp đặt',a:C*1e6/(k*g),u:'tháng',w:[C*1e6/(k*g)/12,C*1e6/(k*g)*2,C*1e6/(k*g)+12],s:`Mỗi tháng tiết kiệm ${k}·${so(g)} = ${so(k*g)} đồng; số tháng: ${so(C*1e6)}/${so(k*g)} = ${so(C*1e6/(k*g))}.`}}]
});
DEM(17,'dem','TH','năng lượng tái tạo và sử dụng năng lượng',[
  ['Năng lượng gió có nguồn gốc từ năng lượng mặt trời.','Năng lượng gió có nguồn gốc từ năng lượng hoá thạch.','Mặt Trời làm nóng không khí không đều, tạo ra gió.'],
  ['Thuỷ điện có thể tích trữ nước để phát điện khi cần.','Thuỷ điện chỉ phát điện được khi có nắng.','Hồ chứa giúp điều tiết nước.'],
  ['Tuổi thọ của tấm pin mặt trời khoảng vài chục năm.','Tấm pin mặt trời dùng được mãi mãi.','Pin mặt trời thường dùng được khoảng 25 năm.'],
  ['Đun nấu bằng khí biogas giúp giảm lượng chất thải chăn nuôi ra môi trường.','Đun nấu bằng khí biogas làm tăng lượng chất thải chăn nuôi ra môi trường.','Chất thải được ủ trong hầm kín.'],
  ['Sơn tường màu sáng giúp phòng sáng hơn, giảm số đèn cần dùng.','Sơn tường màu đen giúp phòng sáng hơn, giảm số đèn cần dùng.','Màu sáng phản xạ ánh sáng tốt hơn.'],
  ['Năng lượng từ sóng biển là năng lượng tái tạo.','Năng lượng từ sóng biển sẽ cạn kiệt sau vài chục năm.','Sóng biển hình thành liên tục nhờ gió.']]);
DB(17,{
  d1:['VD',r=>{const [P,h,g]=r.pick([[3,4,2500],[5,4,2000],[2,5,3000],[4,5,2500]]);return{d:`Một gia đình lắp hệ thống điện mặt trời có công suất phát trung bình ${P} kW trong ${h} giờ nắng mỗi ngày. Giả sử giá điện là ${so(g)} đồng/kWh.`,i:[
    ['Hệ thống này khai thác một dạng năng lượng tái tạo.','Hệ thống này khai thác một dạng năng lượng hoá thạch.','Năng lượng mặt trời là năng lượng tái tạo.'],
    [`Mỗi ngày hệ thống tạo ra ${P*h} kWh.`,`Mỗi ngày hệ thống tạo ra ${P*24} kWh.`,`${P}·${h} = ${P*h} kWh; ban đêm pin không phát điện.`],
    [`Trong 30 ngày, lượng điện tạo ra có giá trị ${so(P*h*30*g)} đồng.`,`Trong 30 ngày, lượng điện tạo ra có giá trị ${so(P*h*3*g)} đồng.`,`${P*h}·30·${so(g)} = ${so(P*h*30*g)} đồng.`],
    ['Các tấm pin hết hạn cần được thu gom, xử lí đúng cách.','Các tấm pin hết hạn có thể vứt cùng rác sinh hoạt.','Tấm pin cũ là rác thải điện tử, có thể gây ô nhiễm.']]}}],
  d2:['TH',()=>({d:'So sánh nhà máy nhiệt điện than và nhà máy điện gió.',i:[
    ['Nhà máy điện gió dùng nguồn năng lượng tái tạo.','Nhà máy nhiệt điện than dùng nguồn năng lượng tái tạo.','Gió là năng lượng tái tạo, than là năng lượng hoá thạch.'],
    ['Nhà máy nhiệt điện than thải ra nhiều khí CO₂ hơn khi hoạt động.','Nhà máy điện gió thải ra nhiều khí CO₂ hơn khi hoạt động.','Đốt than sinh ra CO₂.'],
    ['Sản lượng điện của nhà máy điện gió phụ thuộc vào thời tiết.','Sản lượng điện của nhà máy điện gió không phụ thuộc vào thời tiết.','Không có gió hoặc gió yếu thì phát điện ít.'],
    ['Cả hai nhà máy đều có máy phát điện hoạt động dựa trên hiện tượng cảm ứng điện từ.','Cả hai nhà máy đều phát điện dựa trên tác dụng nhiệt của dòng điện.','Tua bin quay làm quay máy phát điện.']]})]
});
TA(17,{
  t1:['TH',r=>{const x=r.pick([['năng lượng mặt trời','Có ở khắp nơi, liên tục được bổ sung, không phát thải khí nhà kính khi hoạt động','Phụ thuộc thời tiết, chi phí đầu tư cao, tấm pin cũ là rác thải cần xử lí'],['năng lượng gió','Liên tục được bổ sung, không phát thải khí nhà kính khi hoạt động','Phụ thuộc thời tiết, gây tiếng ồn, ảnh hưởng đến các loài chim'],['năng lượng từ dòng sông (thuỷ điện)','Không phải đốt nhiên liệu, chủ động phát điện nhờ hồ chứa','Làm thay đổi hệ sinh thái, phải di dời dân cư vùng lòng hồ']]);return{d:`Xét ${x[0]}.`,p:[
    [`Nêu một ưu điểm và một nhược điểm của ${x[0]}.`,[[`Ưu điểm: ${x[1]} (nêu được một ý)`,.25],[`Nhược điểm: ${x[2]} (nêu được một ý)`,.25]]],
    ['Vì sao cần tăng cường sử dụng năng lượng tái tạo thay cho nhiên liệu hoá thạch?',[['Nhiên liệu hoá thạch có hạn, sẽ cạn kiệt',.25],['Đốt nhiên liệu hoá thạch gây ô nhiễm, tăng hiệu ứng nhà kính',.25]]]]}}],
  t2:['VD',r=>{const [a,b,n,h]=r.pick([[60,10,5,4],[60,9,4,5],[75,15,5,4],[100,20,5,5]]);return{d:`Một gia đình có ${n} bóng đèn sợi đốt ${a} W, mỗi ngày mỗi bóng dùng ${h} giờ.`,p:[
    [`Tính năng lượng điện tiết kiệm được trong 30 ngày nếu thay tất cả bằng đèn LED ${b} W.`,[[`Mỗi bóng giảm ${a} − ${b} = ${a-b} W, ${n} bóng giảm ${n*(a-b)} W = ${so(n*(a-b)/1000)} kW`,.25],[`Tiết kiệm: ${so(n*(a-b)/1000)}·${h}·30 = ${so(n*(a-b)*h*30/1000)} kWh`,.25]]],
    ['Nêu hai biện pháp khác để sử dụng hiệu quả năng lượng trong gia đình.',[['Tắt thiết bị khi không dùng, tận dụng ánh sáng tự nhiên, đặt điều hoà từ 26 °C trở lên… (mỗi biện pháp đúng được 0,25 điểm)',.25],['Nêu được biện pháp thứ hai',.25]]]]}}]
});
}
