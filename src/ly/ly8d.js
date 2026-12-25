/* ================================================================
   Vật lí 8 – Chương V. Điện: Bài 20 Hiện tượng nhiễm điện do cọ xát, Bài 21 Dòng điện, nguồn điện, Bài 22 Mạch điện đơn giản,
   Bài 23 Tác dụng của dòng điện, Bài 24 Cường độ dòng điện và hiệu điện thế, Bài 25 Thực hành đo cường độ dòng điện và hiệu điện thế
   ================================================================ */
{
/* ---------------- Bài 20. Hiện tượng nhiễm điện do cọ xát ---------------- */
LT(20,'cx','NB','sự nhiễm điện do cọ xát',[
  ['Có thể làm nhiễm điện một vật cách điện bằng cách cọ xát.','Không thể làm nhiễm điện một vật bằng cách cọ xát.','Ví dụ: cọ xát thước nhựa vào vải len.'],
  ['Vật nhiễm điện có thể hút các vật nhẹ như vụn giấy.','Vật nhiễm điện chỉ hút được vật bằng sắt.','Hút sắt là tính chất của nam châm.'],
  ['Đũa thuỷ tinh cọ xát vào lụa thì nhiễm điện dương.','Đũa thuỷ tinh cọ xát vào lụa thì nhiễm điện âm.','Theo quy ước, điện tích của thuỷ tinh cọ vào lụa là điện tích dương.'],
  ['Đũa nhựa cọ xát vào vải len thì nhiễm điện âm.','Đũa nhựa cọ xát vào vải len thì nhiễm điện dương.','Theo quy ước, điện tích của nhựa cọ vào len là điện tích âm.'],
  ['Hai vật nhiễm điện cùng dấu thì đẩy nhau.','Hai vật nhiễm điện cùng dấu thì hút nhau.','Cùng dấu đẩy, khác dấu hút.'],
  ['Hai vật nhiễm điện khác dấu thì hút nhau.','Hai vật nhiễm điện khác dấu thì đẩy nhau.','Cùng dấu đẩy, khác dấu hút.']]);
LT(20,'e','TH','giải thích sự nhiễm điện',[
  ['Khi cọ xát, electron có thể dịch chuyển từ vật này sang vật kia.','Khi cọ xát, proton dịch chuyển từ vật này sang vật kia.','Proton nằm trong hạt nhân, không dịch chuyển khi cọ xát.'],
  ['Vật mất bớt electron thì nhiễm điện dương.','Vật mất bớt electron thì nhiễm điện âm.','Electron mang điện tích âm; mất electron thì thừa điện tích dương.'],
  ['Vật nhận thêm electron thì nhiễm điện âm.','Vật nhận thêm electron thì nhiễm điện dương.','Electron mang điện tích âm.'],
  ['Sau khi cọ xát với nhau, hai vật nhiễm điện khác dấu.','Sau khi cọ xát với nhau, hai vật nhiễm điện cùng dấu.','Vật này mất electron thì vật kia nhận electron.'],
  ['Khi cọ xát đũa nhựa vào len, electron từ len chuyển sang đũa nhựa.','Khi cọ xát đũa nhựa vào len, electron từ đũa nhựa chuyển sang len.','Đũa nhựa nhiễm điện âm nên đã nhận thêm electron.'],
  ['Khi cọ xát đũa thuỷ tinh vào lụa, electron từ thuỷ tinh chuyển sang lụa.','Khi cọ xát đũa thuỷ tinh vào lụa, electron từ lụa chuyển sang thuỷ tinh.','Thuỷ tinh nhiễm điện dương nên đã mất bớt electron.']]);
HD(20,{
  toc:['TH','Vào ngày hanh khô, chải tóc bằng lược nhựa thì nhiều sợi tóc bị lược hút kéo thẳng ra vì','lược nhựa và tóc cọ xát vào nhau nên nhiễm điện khác dấu và hút nhau.',['lược nhựa có từ tính.','tóc bị dính vào keo trên lược.','lược nhựa và tóc nhiễm điện cùng dấu.'],'Cọ xát làm lược và tóc nhiễm điện khác dấu.'],
  dung:['TH','Sau khi chải khô, tóc bị dựng lên và xoè ra vì','các sợi tóc nhiễm điện cùng dấu nên đẩy nhau.',['các sợi tóc nhiễm điện khác dấu nên đẩy nhau.','tóc nhẹ hơn trước.','các sợi tóc không nhiễm điện.'],'Các sợi tóc cùng bị mất hoặc nhận electron như nhau.'],
  bui:['TH','Cánh quạt điện quay lâu ngày bám nhiều bụi vì','cánh quạt cọ xát với không khí nên nhiễm điện và hút bụi.',['cánh quạt bị nóng lên nên hút bụi.','gió đẩy bụi dính chặt vào cánh quạt.','cánh quạt có từ tính.'],'Vật nhiễm điện hút được các vật nhẹ.'],
  set:['TH','Hiện tượng nào sau đây có liên quan đến sự nhiễm điện?','Sấm sét trong cơn dông.',['Cầu vồng sau cơn mưa.','Nước đóng băng trong ngăn đá.','Bóng của cây trên mặt đất.'],'Các đám mây tích điện phóng điện gây ra sét.'],
  tranh:['TH','Khi đang ở ngoài trời mà có dông sét, việc nào <b>không</b> nên làm?','Trú dưới gốc cây cao đứng một mình.',['Vào trong nhà kín.','Tránh xa các vật kim loại cao.','Rời khỏi ruộng, bãi trống, mặt nước.'],'Sét dễ đánh vào vật cao; người đứng dưới gốc cây dễ bị sét đánh.'],
  xich:['TH','Xe chở xăng dầu thường có dây xích sắt kéo lê trên mặt đường để','truyền điện tích xuất hiện do cọ xát xuống đất, tránh phát tia lửa điện.',['làm xe chạy chậm lại.','báo hiệu cho các xe phía sau.','giảm khối lượng của xe.'],'Xăng cọ xát với thành bồn sinh ra điện tích, có thể gây cháy nổ nếu không truyền xuống đất.'],
  trunghoa:['NB','Bình thường, nguyên tử trung hoà về điện vì','tổng điện tích âm của electron có độ lớn bằng điện tích dương của hạt nhân.',['nguyên tử không chứa điện tích.','nguyên tử chỉ có electron.','hạt nhân không mang điện.'],'Điện tích dương và âm cân bằng nhau.'],
  dm:['TH','Trong các nhà máy dệt, người ta treo những tấm kim loại nhiễm điện ở trên cao để','hút bụi bông, làm sạch không khí.',['chiếu sáng nhà máy.','làm mát không khí.','giảm tiếng ồn.'],'Vật nhiễm điện hút các bụi bông nhẹ.'],
  tndn:['TH','Đưa một vật nhiễm điện chạm vào núm kim loại của điện nghiệm thì hai lá kim loại xoè ra vì','hai lá nhiễm điện cùng dấu nên đẩy nhau.',['hai lá nhiễm điện khác dấu nên hút nhau.','hai lá bị nóng lên.','không khí trong bình đẩy hai lá ra.'],'Điện tích truyền từ núm tới cả hai lá.']
});
const COX=[['đũa thuỷ tinh','lụa',1],['thước nhựa','vải len',-1]];
NX(20,{
  dau:['TH',r=>{const a=r.chance(.5),b=r.chance(.5),d=x=>x?'dương':'âm';return{q:`Quả cầu A nhiễm điện ${d(a)}, quả cầu B nhiễm điện ${d(b)}. Đưa hai quả cầu lại gần nhau thì chúng`,a:a===b?'đẩy nhau.':'hút nhau.',w:[a===b?'hút nhau.':'đẩy nhau.','không tác dụng lên nhau.','lúc đầu hút, sau đó đẩy nhau.'],s:a===b?'Hai vật nhiễm điện cùng dấu thì đẩy nhau.':'Hai vật nhiễm điện khác dấu thì hút nhau.'}}],
  hv:['TH',r=>{const day=r.chance(.5),t=r.chance(.5),d=x=>x?'dương':'âm';const b=day?t:!t;return{q:`Hai quả cầu nhẹ nhiễm điện được treo gần nhau, khi cân bằng có vị trí như hình vẽ. Biết quả cầu A nhiễm điện ${d(t)}. Quả cầu B nhiễm điện gì?${hinhCau(day?'day':'hut','A','B')}`,a:`Nhiễm điện ${d(b)}.`,w:[`Nhiễm điện ${d(!b)}.`,'Không nhiễm điện.','Không xác định được.'],s:day?'Hai quả cầu đẩy nhau nên nhiễm điện cùng dấu.':'Hai quả cầu đều nhiễm điện và hút nhau nên nhiễm điện khác dấu.'}}],
  chuoi:['VD',r=>{const x=r.shuffle(['hút','đẩy']),y=r.shuffle(['hút','đẩy']),d0=r.chance(.5),d=v=>v?'dương':'âm',b=x[0]==='đẩy'?d0:!d0,c=y[0]==='đẩy'?b:!b;return{q:`Có ba vật A, B, C đều nhiễm điện. Vật A ${x[0]} vật B, vật B ${y[0]} vật C. Biết vật A nhiễm điện ${d(d0)}. Kết luận nào đúng?`,a:`B nhiễm điện ${d(b)}, C nhiễm điện ${d(c)}.`,w:[[!b,c],[b,!c],[!b,!c]].map(z=>`B nhiễm điện ${d(z[0])}, C nhiễm điện ${d(z[1])}.`),s:`A ${x[0]} B nên A, B ${x[0]==='đẩy'?'cùng':'khác'} dấu; B ${y[0]} C nên B, C ${y[0]==='đẩy'?'cùng':'khác'} dấu.`}}],
  cos:['TH',r=>{const [v,m,k]=r.pick(COX),h=r.chance(.5);return h?{q:`Cọ xát ${v} vào ${m}. Sau khi cọ xát, ${m} nhiễm điện gì?`,a:k>0?'Nhiễm điện âm vì đã nhận thêm electron.':'Nhiễm điện dương vì đã mất bớt electron.',w:k>0?['Nhiễm điện dương vì đã mất bớt electron.','Nhiễm điện âm vì đã mất bớt electron.','Không nhiễm điện.']:['Nhiễm điện âm vì đã nhận thêm electron.','Nhiễm điện dương vì đã nhận thêm electron.','Không nhiễm điện.'],s:`${v[0].toUpperCase()+v.slice(1)} nhiễm điện ${k>0?'dương':'âm'} nên ${m} nhiễm điện ${k>0?'âm':'dương'}.`}:{q:`Cọ xát ${v} vào ${m} thì ${v} nhiễm điện ${k>0?'dương':'âm'}. Giải thích nào đúng?`,a:k>0?`Electron từ ${v} chuyển sang ${m}.`:`Electron từ ${m} chuyển sang ${v}.`,w:[k>0?`Electron từ ${m} chuyển sang ${v}.`:`Electron từ ${v} chuyển sang ${m}.`,`Điện tích dương từ ${k>0?m:v} chuyển sang ${k>0?v:m}.`,'Cọ xát tạo ra thêm electron mới.'],s:'Khi cọ xát chỉ có electron dịch chuyển giữa hai vật.'}}],
  gan:['VD',r=>{const [v,m,k]=r.pick(COX),h=r.chance(.5);return{q:`Một quả cầu nhẹ treo trên sợi chỉ đã nhiễm điện. Đưa ${v} đã cọ xát vào ${m} lại gần thì quả cầu bị ${h?'đẩy ra xa':'hút lại gần'}. Quả cầu nhiễm điện gì?`,a:(k>0)===h?'Dương.':'Âm.',w:[(k>0)===h?'Âm.':'Dương.','Cả dương và âm như nhau.','Không xác định được.'],s:`${v[0].toUpperCase()+v.slice(1)} nhiễm điện ${k>0?'dương':'âm'}; ${h?'đẩy nhau nên cùng dấu':'hút nhau nên khác dấu'}.`}}]
});
DB(20,{
  d1:['TH',()=>({d:'Cọ xát một thước nhựa vào vải len rồi đưa thước lại gần các vụn giấy nhỏ.',i:[
    ['Thước nhựa hút các vụn giấy.','Thước nhựa đẩy các vụn giấy ra xa.','Vật nhiễm điện hút các vật nhẹ.'],
    ['Thước nhựa nhiễm điện âm.','Thước nhựa nhiễm điện dương.','Nhựa cọ vào len thì nhiễm điện âm.'],
    ['Vải len bị mất bớt electron.','Vải len nhận thêm electron.','Electron chuyển từ len sang thước nhựa.'],
    ['Vải len nhiễm điện dương.','Vải len không nhiễm điện.','Hai vật cọ xát vào nhau nhiễm điện khác dấu.']]})],
  d2:['VD',r=>{const t=r.chance(.5),d=x=>x?'dương':'âm';return{d:`Hai quả cầu nhẹ A, B treo cạnh nhau, đều đã nhiễm điện và có vị trí như hình vẽ. Quả cầu A nhiễm điện ${d(t)}.${hinhCau('day','A','B')}`,i:[
    ['Hai quả cầu nhiễm điện cùng dấu.','Hai quả cầu nhiễm điện khác dấu.','Hai quả cầu đẩy nhau.'],
    [`Quả cầu B nhiễm điện ${d(t)}.`,`Quả cầu B nhiễm điện ${d(!t)}.`,'B cùng dấu với A.'],
    [`Đưa ${t?'đũa thuỷ tinh đã cọ xát vào lụa':'thước nhựa đã cọ xát vào len'} lại gần A thì A bị đẩy.`,`Đưa ${t?'đũa thuỷ tinh đã cọ xát vào lụa':'thước nhựa đã cọ xát vào len'} lại gần A thì A bị hút.`,`Vật đó nhiễm điện ${d(t)}, cùng dấu với A.`],
    [`Quả cầu A đã ${t?'mất bớt':'nhận thêm'} electron.`,`Quả cầu A đã ${t?'nhận thêm':'mất bớt'} electron.`,`Nhiễm điện ${d(t)} là do ${t?'mất':'nhận thêm'} electron.`]]}}],
  d3:['TH',()=>({d:'Trong cơn dông, các đám mây cọ xát với không khí và với nhau nên bị nhiễm điện.',i:[
    ['Sét là sự phóng điện giữa đám mây và mặt đất hoặc giữa các đám mây.','Sét là ánh sáng Mặt Trời phản xạ từ đám mây.','Tia lửa điện khổng lồ kèm theo tiếng nổ.'],
    ['Cột thu lôi giúp bảo vệ các công trình xây dựng khỏi bị sét đánh.','Cột thu lôi giúp ngăn mưa rơi xuống công trình.','Dòng điện của sét được dẫn xuống đất.'],
    ['Khi có dông không nên đứng dưới cây cao.','Khi có dông nên đứng dưới cây cao để tránh sét.','Sét dễ đánh vào các vật nhô cao.'],
    ['Khi có dông nên rời khỏi mặt nước, bãi đất trống.','Khi có dông nên bơi lội để tránh sét.','Người ở nơi trống trải dễ bị sét đánh.']]})]
});
DEM(20,'dem','TH','sự nhiễm điện',[
  ['Thước nhựa sau khi cọ xát vào len hút được vụn giấy.','Thước nhựa sau khi cọ xát vào len hút được cả vụn giấy và thỏi sắt nặng.','Chỉ hút được vật nhẹ.'],
  ['Màn hình ti vi thường bám bụi vì bị nhiễm điện.','Màn hình ti vi thường bám bụi vì có từ tính.','Vật nhiễm điện hút bụi.'],
  ['Cọ xát hai vật với nhau thì cả hai đều có thể nhiễm điện.','Cọ xát hai vật với nhau thì chỉ một vật nhiễm điện.','Một vật mất, vật kia nhận electron.'],
  ['Electron mang điện tích âm.','Electron mang điện tích dương.','Hạt nhân mang điện tích dương.'],
  ['Vật nhiễm điện dương và vật nhiễm điện âm hút nhau.','Vật nhiễm điện dương và vật nhiễm điện âm đẩy nhau.','Khác dấu thì hút.'],
  ['Cởi áo len vào ngày hanh khô có thể nghe tiếng lách tách nhỏ do phóng điện.','Cởi áo len vào ngày hanh khô nghe tiếng lách tách vì sợi len bị đứt.','Áo cọ xát với áo trong hoặc tóc nên nhiễm điện.']]);
TA(20,{
  t1:['TH',()=>({d:'Khi lau kính cửa sổ hay màn hình ti vi bằng khăn khô vào ngày hanh khô, ta thấy vẫn có bụi vải bám vào.',p:[
    ['Giải thích hiện tượng trên.',[['Khăn khô cọ xát với kính làm kính bị nhiễm điện',.25],['Kính nhiễm điện hút các bụi vải nhẹ',.25]]],
    ['Nêu cách lau để hạn chế hiện tượng này.',[['Lau bằng khăn ẩm (hoặc nước lau chuyên dụng)',.25],['Khi ẩm, kính khó bị nhiễm điện nên ít hút bụi',.25]]]]})],
  t2:['VD',()=>({d:'Cọ xát đũa thuỷ tinh vào lụa rồi đưa lại gần quả cầu nhẹ đã nhiễm điện treo trên sợi chỉ thì quả cầu bị đẩy ra xa.',p:[
    ['Quả cầu nhiễm điện gì? Vì sao?',[['Đũa thuỷ tinh cọ xát vào lụa nhiễm điện dương',.25],['Quả cầu bị đẩy nên nhiễm điện cùng dấu với đũa: dương',.25]]],
    ['Đưa mảnh lụa lại gần quả cầu thì có hiện tượng gì? Giải thích.',[['Lụa đã nhận thêm electron nên nhiễm điện âm',.25],['Lụa và quả cầu nhiễm điện khác dấu nên quả cầu bị hút',.25]]]]})],
  t3:['VDC',()=>({d:'Có một quả cầu nhẹ A treo trên sợi chỉ. Đưa thước nhựa đã cọ xát vào vải len lại gần thì A bị hút về phía thước.',p:[
    ['Có thể kết luận chắc chắn A nhiễm điện dương không? Vì sao?',[['Không thể kết luận chắc chắn',.25],['A có thể nhiễm điện dương, cũng có thể không nhiễm điện vì vật nhiễm điện hút được cả vật nhẹ không nhiễm điện',.25]]],
    ['Nêu một cách kiểm tra xem A có nhiễm điện dương hay không.',[['Đưa đũa thuỷ tinh đã cọ xát vào lụa (nhiễm điện dương) lại gần A',.25],['Nếu A bị đẩy thì A nhiễm điện dương; nếu A vẫn bị hút thì A không nhiễm điện dương',.25]]]]})]
});

/* ---------------- Bài 21. Dòng điện, nguồn điện ---------------- */
LT(21,'dd','NB','dòng điện và nguồn điện',[
  ['Dòng điện là dòng các hạt mang điện chuyển dời có hướng.','Dòng điện là dòng các hạt mang điện chuyển động hỗn loạn.','Các hạt mang điện phải chuyển động theo một hướng xác định.'],
  ['Nguồn điện có khả năng cung cấp dòng điện để các dụng cụ điện hoạt động.','Nguồn điện là vật tiêu thụ điện năng của mạch.','Ví dụ: pin, acquy, máy phát điện.'],
  ['Mỗi nguồn điện một chiều có hai cực là cực dương và cực âm.','Mỗi nguồn điện một chiều chỉ có một cực.','Kí hiệu + và −.'],
  ['Pin Mặt Trời là một nguồn điện.','Bóng đèn LED là một nguồn điện.','Bóng đèn là thiết bị tiêu thụ điện.'],
  ['Vật dẫn điện là vật cho dòng điện đi qua.','Vật dẫn điện là vật không cho dòng điện đi qua.','Vật không cho dòng điện đi qua là vật cách điện.'],
  ['Dòng điện trong kim loại là dòng electron chuyển dời có hướng.','Dòng điện trong kim loại là dòng proton chuyển dời có hướng.','Trong kim loại có nhiều electron tự do.']]);
LT(21,'cd','TH','vật dẫn điện, vật cách điện',[
  ['Lõi dây điện làm bằng đồng vì đồng dẫn điện tốt.','Lõi dây điện làm bằng nhựa vì nhựa dẫn điện tốt.','Kim loại dẫn điện, nhựa cách điện.'],
  ['Vỏ dây điện làm bằng nhựa để cách điện, tránh bị điện giật.','Vỏ dây điện làm bằng nhựa để dẫn điện tốt hơn.','Nhựa là chất cách điện.'],
  ['Ruột bút chì dẫn được điện.','Ruột bút chì là vật cách điện tốt.','Than chì trong ruột bút chì dẫn điện.'],
  ['Sứ được dùng làm vật đỡ dây điện trên cột điện vì sứ cách điện.','Sứ được dùng làm vật đỡ dây điện trên cột điện vì sứ dẫn điện.','Sứ ngăn dòng điện truyền xuống cột.'],
  ['Nước máy và cơ thể người đều có thể dẫn điện.','Nước máy và cơ thể người đều không dẫn điện.','Vì vậy không chạm vào thiết bị điện khi tay ướt.'],
  ['Tay cầm của kìm điện được bọc cao su để cách điện.','Tay cầm của kìm điện được bọc cao su để dẫn điện.','Cao su là chất cách điện.']]);
HD(21,{
  nguon:['NB','Vật nào sau đây <b>không</b> phải là nguồn điện?','Dây dẫn điện.',['Pin con thỏ.','Acquy xe máy.','Máy phát điện.'],'Dây dẫn chỉ cho dòng điện đi qua.'],
  sang:['TH','Lắp bóng đèn pin vào pin nhưng đèn không sáng. Nguyên nhân nào sau đây <b>không</b> hợp lí?','Vỏ dây dẫn được bọc nhựa.',['Pin đã hết điện.','Dây tóc bóng đèn bị đứt.','Dây dẫn tiếp xúc không tốt với cực của pin.'],'Vỏ nhựa cách điện không ngăn dòng điện trong lõi dây.'],
  volta:['TH','Pin Volta đơn giản gồm một thanh đồng, một thanh kẽm nhúng trong dung dịch acid loãng. Trong pin này','thanh đồng là cực dương, thanh kẽm là cực âm.',['thanh đồng là cực âm, thanh kẽm là cực dương.','cả hai thanh là cực dương.','dung dịch acid là cực âm.'],'Cực dương bằng đồng, cực âm bằng kẽm.'],
  chanh:['TH','Cắm một thanh đồng và một thanh kẽm vào quả chanh rồi nối với đồng hồ điện nhỏ thì đồng hồ có thể chạy vì','quả chanh cùng hai thanh kim loại tạo thành một nguồn điện.',['quả chanh có sẵn dòng điện.','thanh đồng tự sinh ra dòng điện khi để ngoài không khí.','đồng hồ không cần dòng điện.'],'Nước chanh có tính acid, hai kim loại khác nhau tạo thành hai cực của pin.'],
  tay:['TH','Không được chạm vào ổ điện khi tay ướt vì','nước dẫn điện, dễ làm dòng điện đi qua người.',['nước làm ổ điện mất điện.','nước cách điện.','nước làm tay lạnh.'],'Nước thường dẫn điện nên dễ gây điện giật.'],
  ch:['NB','Dụng cụ nào sau đây hoạt động nhờ dòng điện do pin cung cấp?','Đèn pin.',['Đèn dầu.','Bếp gas.','Cối xay gió.'],'Đèn pin dùng nguồn điện là pin.'],
  kk:['TH','Bình thường không khí là chất cách điện. Bằng chứng nào cho thấy điều đó?','Hai lỗ của ổ cắm điện để hở mà không có dòng điện chạy giữa hai lỗ.',['Sét đánh trong cơn dông.','Không khí có trọng lượng.','Đèn sáng khi đóng công tắc.'],'Nếu không khí dẫn điện thì luôn có dòng điện qua hai cực ổ cắm.']
});
const DAN=['đồng','nhôm','sắt','bạc','ruột bút chì','nước muối'],CACH=['nhựa','thuỷ tinh','sứ','cao su','gỗ khô','giấy khô'];
const hoaD=s=>s[0].toUpperCase()+s.slice(1);
NX(21,{
  chon:['NB',r=>{const k=r.chance(.5),A=k?DAN:CACH,B=k?CACH:DAN;return{q:`Vật (chất) nào sau đây ${k?'dẫn điện':'cách điện'} ở điều kiện thường?`,a:hoaD(r.pick(A))+'.',w:r.shuffle(B).slice(0,3).map(x=>hoaD(x)+'.'),s:k?'Kim loại, than chì, nước muối dẫn điện.':'Nhựa, thuỷ tinh, sứ, cao su, gỗ khô, giấy khô là chất cách điện.'}}],
  nhom:['TH',r=>{const k=r.chance(.5),A=k?DAN:CACH,B=k?CACH:DAN,a=r.shuffle(A),b=r.shuffle(B),g=L=>hoaD(L.join(', '))+'.';return{q:`Nhóm nào sau đây gồm toàn vật (chất) ${k?'dẫn điện':'cách điện'}?`,a:g(a.slice(0,3)),w:[g([a[3],a[4],b[0]]),g([a[5],b[1],b[2]]),g(b.slice(3,6))],s:`${hoaD(a.slice(0,3).join(', '))} đều ${k?'dẫn điện':'cách điện'}.`}}],
  hv:['TH',r=>{const v=r.pick([...DAN.slice(0,5).map(x=>[x,1]),...CACH.map(x=>[x,0])]);return{q:`Mắc mạch điện gồm pin, bóng đèn và một khoảng hở giữa hai điểm M, N. Nối M và N bằng một ${v[0]==='ruột bút chì'?'đoạn ruột bút chì':'thanh '+(v[0]==='giấy khô'?'giấy cuộn khô':v[0])} thì bóng đèn`,a:v[1]?'sáng vì vật nối dẫn điện.':'không sáng vì vật nối cách điện.',w:[v[1]?'không sáng vì vật nối cách điện.':'sáng vì vật nối dẫn điện.','sáng vì mạch điện luôn kín.','không sáng vì pin không có hai cực.'],s:`${hoaD(v[0])} ${v[1]?'dẫn điện nên mạch kín':'cách điện nên mạch hở'}.`}}]
});
DB(21,{
  d1:['TH',()=>({d:'Quan sát một đoạn dây điện trong gia đình: lõi bằng đồng, vỏ bọc bằng nhựa.',i:[
    ['Lõi đồng là phần cho dòng điện đi qua.','Vỏ nhựa là phần cho dòng điện đi qua.','Đồng dẫn điện, nhựa cách điện.'],
    ['Vỏ nhựa giúp người dùng tránh bị điện giật.','Vỏ nhựa giúp dòng điện mạnh lên.','Nhựa cách điện.'],
    ['Khi dây có dòng điện, các electron trong lõi đồng chuyển dời có hướng.','Khi dây có dòng điện, các nguyên tử đồng chạy dọc theo dây.','Dòng điện trong kim loại là dòng electron.'],
    ['Có thể thay lõi đồng bằng lõi nhôm.','Có thể thay lõi đồng bằng sợi thuỷ tinh.','Nhôm là kim loại dẫn điện.']]})],
  d2:['VD',()=>({d:'Một nhóm học sinh cắm một lá đồng và một lá kẽm vào quả chanh, nối hai lá với hai đầu một đồng hồ điện tử nhỏ (đã tháo pin). Đồng hồ hoạt động.',i:[
    ['Quả chanh cùng hai lá kim loại đóng vai trò nguồn điện.','Đồng hồ điện tử đóng vai trò nguồn điện.','Hệ này là một pin đơn giản.'],
    ['Lá đồng là cực dương của pin.','Lá kẽm là cực dương của pin.','Cực dương bằng đồng, cực âm bằng kẽm.'],
    ['Nếu ghép nối tiếp nhiều quả chanh như vậy thì có thể dùng cho dụng cụ cần nguồn mạnh hơn.','Ghép nối tiếp nhiều quả chanh như vậy thì không còn dòng điện.','Nhiều pin ghép nối tiếp cho nguồn điện mạnh hơn.'],
    ['Nếu thay hai lá kim loại bằng hai thanh nhựa thì đồng hồ không chạy.','Nếu thay hai lá kim loại bằng hai thanh nhựa thì đồng hồ vẫn chạy.','Nhựa cách điện, không thể làm cực của pin.']]})]
});
DEM(21,'dem','TH','dòng điện, nguồn điện, vật dẫn và vật cách điện',[
  ['Acquy là nguồn điện có hai cực.','Acquy là nguồn điện chỉ có một cực.','Cực dương và cực âm.'],
  ['Thanh sắt là vật dẫn điện.','Thanh thuỷ tinh là vật dẫn điện.','Thuỷ tinh là chất cách điện.'],
  ['Đèn điện sáng khi có dòng điện chạy qua.','Đèn điện sáng ngay cả khi không có dòng điện chạy qua.','Dòng điện là điều kiện để đèn sáng.'],
  ['Dòng điện là dòng các hạt mang điện chuyển dời có hướng.','Dòng điện là dòng các nguyên tử chuyển dời có hướng.','Hạt chuyển dời phải mang điện.'],
  ['Gỗ khô cách điện, gỗ ẩm có thể dẫn điện.','Gỗ khô dẫn điện tốt, gỗ ẩm cách điện.','Nước trong gỗ ẩm làm gỗ dẫn được điện.'],
  ['Pin sau khi dùng hết cần bỏ đúng nơi quy định vì chứa chất độc hại.','Pin sau khi dùng hết có thể vứt xuống ao hồ.','Pin chứa hoá chất, kim loại nặng.']]);
TA(21,{
  t1:['NB',()=>({d:'Cho các vật: dây đồng, thước nhựa, ruột bút chì, cốc thuỷ tinh, thìa nhôm, găng tay cao su.',p:[
    ['Chỉ ra các vật dẫn điện, các vật cách điện.',[['Dẫn điện: dây đồng, ruột bút chì, thìa nhôm',.25],['Cách điện: thước nhựa, cốc thuỷ tinh, găng tay cao su',.25]]],
    ['Vì sao người thợ điện thường đeo găng tay cao su khi sửa điện?',[['Cao su là chất cách điện',.25],['Găng tay ngăn dòng điện đi qua cơ thể, tránh bị điện giật',.25]]]]})],
  t2:['VD',()=>({d:'Muốn kiểm tra một vật là vật dẫn điện hay cách điện, có các dụng cụ: pin, bóng đèn phù hợp, dây nối, hai mỏ kẹp.',p:[
    ['Trình bày cách tiến hành.',[['Mắc nối tiếp pin, bóng đèn, để hở một đoạn mạch giữa hai mỏ kẹp',.25],['Kẹp vật cần kiểm tra vào giữa hai mỏ kẹp, quan sát bóng đèn',.25]]],
    ['Nêu cách rút ra kết luận.',[['Đèn sáng: vật dẫn điện',.25],['Đèn không sáng: vật cách điện (với nguồn điện đang dùng)',.25]]]]})]
});

/* ---------------- Bài 22. Mạch điện đơn giản ---------------- */
const KHT={den:'bóng đèn',A:'ampe kế',V:'vôn kế',R:'điện trở',bt:'biến trở',diot:'điôt',led:'điôt phát quang',kd:'công tắc đóng',kmo:'công tắc mở',chuong:'chuông điện',nguon:'pin (nguồn điện)'};
LT(22,'md','NB','mạch điện',[
  ['Mạch điện gồm nguồn điện, dây nối và các thiết bị điện nối với nhau.','Mạch điện chỉ cần có bóng đèn và dây nối.','Mạch điện phải có nguồn điện.'],
  ['Đèn chỉ sáng khi mạch điện kín.','Đèn chỉ sáng khi mạch điện hở.','Mạch hở thì không có dòng điện.'],
  ['Chiều dòng điện là chiều từ cực dương qua dây nối và các dụng cụ điện tới cực âm của nguồn điện.','Chiều dòng điện là chiều từ cực âm qua dây nối và các dụng cụ điện tới cực dương của nguồn điện.','Đây là quy ước về chiều dòng điện.'],
  ['Sơ đồ mạch điện dùng các kí hiệu để biểu diễn các bộ phận của mạch.','Sơ đồ mạch điện phải vẽ giống hệt hình dạng thật của các thiết bị.','Mỗi thiết bị có một kí hiệu quy ước.'],
  ['Công tắc dùng để đóng, ngắt mạch điện.','Công tắc dùng để cung cấp dòng điện.','Cung cấp dòng điện là nhiệm vụ của nguồn điện.'],
  ['Cầu chì tự ngắt mạch khi dòng điện tăng quá mức.','Cầu chì làm dòng điện trong mạch tăng lên.','Dây chì nóng chảy và đứt khi dòng điện quá lớn.']]);
LT(22,'bv','TH','thiết bị bảo vệ và chuông điện',[
  ['Cầu dao tự động (aptômat) có thể đóng lại để dùng tiếp sau khi khắc phục sự cố.','Cầu dao tự động (aptômat) chỉ dùng được một lần rồi phải thay.','Khác với cầu chì, cầu dao tự động không bị đứt.'],
  ['Khi dây chì của cầu chì bị đứt, mạch điện bị ngắt.','Khi dây chì của cầu chì bị đứt, mạch điện vẫn kín.','Dây chì mắc nối tiếp với các thiết bị cần bảo vệ.'],
  ['Rơle có tác dụng điều khiển đóng, ngắt mạch điện.','Rơle có tác dụng cung cấp điện cho mạch.','Rơle hoạt động như một công tắc điều khiển bằng điện.'],
  ['Chuông điện phát ra tiếng kêu khi có dòng điện chạy qua.','Chuông điện phát ra tiếng kêu khi mạch điện hở.','Nam châm điện trong chuông hút búa gõ vào chuông.'],
  ['Không được thay dây chì bằng dây đồng to vì khi sự cố mạch sẽ không tự ngắt.','Nên thay dây chì bằng dây đồng to để cầu chì bền hơn.','Dây đồng khó nóng chảy nên không bảo vệ được mạch.'],
  ['Cầu chì được mắc nối tiếp với thiết bị cần bảo vệ.','Cầu chì được mắc song song với thiết bị cần bảo vệ.','Khi cầu chì đứt thì dòng điện qua thiết bị bị ngắt.']]);
HD(22,{
  kin:['TH','Trong mạch điện gồm pin, công tắc và bóng đèn mắc nối tiếp, khi mở công tắc thì','đèn tắt vì mạch điện hở.',['đèn vẫn sáng vì pin còn điện.','đèn sáng mạnh hơn.','đèn tắt vì pin hết điện.'],'Mở công tắc làm hở mạch, không có dòng điện qua đèn.'],
  sut:['TH','Khi thiết bị điện bị chập, dòng điện tăng quá mức, bộ phận nào giúp ngắt mạch để tránh cháy nổ?','Cầu chì hoặc cầu dao tự động.',['Công tắc đèn.','Chuông điện.','Bóng đèn LED.'],'Đây là các thiết bị bảo vệ mạch điện.'],
  chi:['TH','Dây chì trong cầu chì đứt khi dòng điện quá lớn vì','dòng điện làm dây nóng lên đến nhiệt độ nóng chảy.',['dòng điện kéo căng dây.','dây chì bị nam châm hút.','dây chì bị lạnh đi.'],'Cầu chì hoạt động nhờ tác dụng nhiệt của dòng điện.'],
  sodo:['NB','Sơ đồ mạch điện là','hình vẽ dùng các kí hiệu để biểu diễn cách mắc các bộ phận của mạch điện.',['ảnh chụp mạch điện thật.','bảng ghi giá trị của các thiết bị điện.','hình vẽ kích thước thật của các thiết bị.'],'Nhờ sơ đồ có thể lắp hoặc sửa mạch điện.'],
  tn:['TH','Khi lắp mạch điện trong phòng thí nghiệm, trình tự nào hợp lí?','Vẽ sơ đồ, lắp mạch khi công tắc mở, kiểm tra rồi đóng công tắc.',['Đóng công tắc, lắp mạch rồi vẽ sơ đồ.','Lắp mạch khi công tắc đóng rồi kiểm tra.','Nối hai cực của pin bằng dây dẫn để thử pin rồi lắp mạch.'],'Lắp mạch khi công tắc mở để tránh hỏng thiết bị; không nối tắt hai cực của pin.']
});
NX(22,{
  kh:['NB',r=>{const k=r.pick(Object.keys(KHT)),kh=['den','A','V','R','bt','diot','led','kd','kmo','chuong','nguon'];return{q:`Kí hiệu sau đây biểu diễn bộ phận nào trong sơ đồ mạch điện?${hinhKH(k)}`,a:hoaD(KHT[k])+'.',w:r.shuffle(kh.filter(x=>x!==k)).slice(0,3).map(x=>hoaD(KHT[x])+'.'),s:`Đây là kí hiệu của ${KHT[k]}.`}}],
  sang:['TH',r=>{const a=r.chance(.5),b=r.chance(.5);return{q:`Cho mạch điện có sơ đồ như hình vẽ, các bộ phận đều hoạt động tốt. Nhận xét nào đúng?${hinhMD([['nguon'],[a?'kd':'kmo','K₁']],[['den','Đ'],[b?'kd':'kmo','K₂']])}`,a:a&&b?'Đèn Đ sáng vì mạch điện kín.':'Đèn Đ không sáng vì mạch điện hở.',w:[a&&b?'Đèn Đ không sáng vì mạch điện hở.':'Đèn Đ sáng vì mạch điện kín.','Đèn Đ sáng khi cả hai công tắc đều mở.','Đèn Đ không sáng vì trong mạch thiếu nguồn điện.'],s:a&&b?'Cả hai công tắc đều đóng nên mạch kín.':'Có công tắc đang mở nên không có dòng điện trong mạch.'}}],
  chieu:['TH',r=>{const k=r.chance(.5);return{q:`Trong sơ đồ mạch điện sau, công tắc đóng. Dòng điện chạy qua bóng đèn theo chiều nào?${hinhMD([[k?'nguon':'nguonN'],['kd','K']],[['den','Đ']])}`,a:k?'Từ trái sang phải.':'Từ phải sang trái.',w:[k?'Từ phải sang trái.':'Từ trái sang phải.','Lúc sang trái, lúc sang phải.','Không có dòng điện qua đèn.'],s:`Dòng điện đi từ cực dương của nguồn qua dây nối và đèn về cực âm. Cực dương ở phía ${k?'trái':'phải'} nên ở cạnh dưới dòng điện chạy ${k?'từ trái sang phải':'từ phải sang trái'}.`}}],
  bp:['TH',r=>{const L=r.shuffle([['den','bóng đèn'],['R','điện trở'],['A','ampe kế'],['chuong','chuông điện'],['bt','biến trở']]).slice(0,2),w=r.shuffle([['den','bóng đèn'],['R','điện trở'],['A','ampe kế'],['chuong','chuông điện'],['bt','biến trở']].filter(x=>!L.some(y=>y[0]===x[0]))).map(x=>x[1]);const T=(a,b)=>`Nguồn điện, công tắc, ${a}, ${b}.`;return{q:`Mạch điện có sơ đồ như hình vẽ gồm những bộ phận nào (không kể dây nối)?${hinhMD([['nguon'],['kd']],L.map(x=>[x[0]]))}`,a:T(L[0][1],L[1][1]),w:[T(L[0][1],w[0]),T(w[0],w[1]),T(w[1],L[1][1])],s:`Đọc kí hiệu trên sơ đồ: ${L[0][1]} và ${L[1][1]}.`}}]
});
DB(22,{
  d1:['TH',r=>{const k=r.chance(.5);return{d:`Cho mạch điện có sơ đồ như hình vẽ, công tắc K đang ${k?'đóng':'mở'}.${hinhMD([['nguon'],[k?'kd':'kmo','K']],[['den','Đ₁'],['den','Đ₂']])}`,i:[
    ['Mạch điện có hai bóng đèn mắc nối tiếp.','Mạch điện có hai bóng đèn mắc song song.','Hai đèn mắc liên tiếp trên cùng một dây.'],
    [`Hai đèn ${k?'sáng':'không sáng'}.`,`Hai đèn ${k?'không sáng':'sáng'}.`,k?'Công tắc đóng, mạch kín.':'Công tắc mở, mạch hở.'],
    ['Khi mạch kín, nếu tháo đèn Đ₁ ra thì đèn Đ₂ tắt.','Khi mạch kín, nếu tháo đèn Đ₁ ra thì đèn Đ₂ vẫn sáng.','Hai đèn mắc nối tiếp, tháo một đèn thì mạch hở.'],
    ['Khi mạch kín, dòng điện đi từ cực dương của nguồn qua hai đèn về cực âm.','Khi mạch kín, dòng điện đi từ cực âm của nguồn qua hai đèn về cực dương.','Theo quy ước về chiều dòng điện.']]}}],
  d2:['TH',()=>({d:'Trong mạch điện gia đình có lắp cầu chì và cầu dao tự động.',i:[
    ['Cầu chì được mắc nối tiếp với các thiết bị cần bảo vệ.','Cầu chì được mắc song song với các thiết bị cần bảo vệ.','Dòng điện qua thiết bị phải đi qua cầu chì.'],
    ['Khi dòng điện quá lớn, dây chì nóng chảy và ngắt mạch.','Khi dòng điện quá lớn, dây chì cứng lại và giữ mạch kín.','Tác dụng nhiệt của dòng điện làm dây chì đứt.'],
    ['Khi cầu dao tự động ngắt, cần tìm và khắc phục sự cố trước khi đóng lại.','Khi cầu dao tự động ngắt, cứ đóng lại ngay nhiều lần cho đến khi có điện.','Đóng lại khi còn sự cố rất nguy hiểm.'],
    ['Thay dây chì bằng dây đồng lớn có thể gây cháy khi xảy ra chập điện.','Thay dây chì bằng dây đồng lớn giúp mạch điện an toàn hơn.','Dây đồng lớn không nóng chảy kịp nên mạch không bị ngắt.']]})],
  d3:['VD',()=>({d:`Cho mạch điện như hình vẽ, công tắc K đóng.${hinhMD([['nguon'],['kd','K']],[['led'],['den','Đ']])}Biết điôt và điôt phát quang chỉ cho dòng điện đi qua theo chiều mũi tên của kí hiệu.`,i:[
    ['Mạch có một điôt phát quang và một bóng đèn mắc nối tiếp.','Mạch có hai bóng đèn dây tóc mắc nối tiếp.','Kí hiệu tam giác có hai mũi tên là điôt phát quang.'],
    ['Dòng điện ở cạnh dưới của sơ đồ đi từ trái sang phải.','Dòng điện ở cạnh dưới của sơ đồ đi từ phải sang trái.','Cực dương của nguồn ở bên trái.'],
    ['Điôt phát quang cho dòng điện đi qua nên đèn Đ có thể sáng.','Điôt phát quang chặn dòng điện nên đèn Đ không sáng.','Chiều dòng điện trùng với chiều mũi tên của kí hiệu.'],
    ['Nếu đảo hai cực của nguồn thì đèn Đ tắt.','Nếu đảo hai cực của nguồn thì đèn Đ vẫn sáng như cũ.','Dòng điện ngược chiều không qua được điôt phát quang.']]})]
});
DEM(22,'dem','TH','mạch điện',[
  ['Trong mạch kín có dòng điện chạy qua các thiết bị.','Trong mạch hở có dòng điện chạy qua các thiết bị.','Mạch hở thì không có dòng điện.'],
  ['Bên ngoài nguồn điện, dòng điện đi từ cực dương sang cực âm.','Bên ngoài nguồn điện, dòng điện đi từ cực âm sang cực dương.','Quy ước về chiều dòng điện.'],
  ['Cầu chì là thiết bị bảo vệ mạch điện.','Cầu chì là thiết bị cung cấp điện.','Cầu chì ngắt mạch khi quá tải.'],
  ['Hai cực của pin không được nối trực tiếp với nhau bằng dây dẫn.','Nên nối trực tiếp hai cực của pin để tiết kiệm pin.','Nối tắt làm pin nhanh hỏng, nóng lên.'],
  ['Chuông điện có nam châm điện ở bên trong.','Chuông điện hoạt động nhờ sự nở vì nhiệt.','Nam châm điện hút búa gõ.'],
  ['Công tắc mắc nối tiếp với đèn thì điều khiển được đèn.','Công tắc phải mắc song song với đèn mới điều khiển được đèn sáng, tắt bình thường.','Mắc song song thì khi đóng sẽ nối tắt đèn.']]);
TA(22,{
  t1:['TH',()=>({d:'Cho các bộ phận: một nguồn điện (pin), một công tắc, hai bóng đèn và dây nối.',p:[
    ['Vẽ sơ đồ mạch điện gồm các bộ phận trên mắc nối tiếp, công tắc đóng.',[[`Vẽ đúng kí hiệu các bộ phận${hinhMD([['nguon'],['kd','K']],[['den','Đ₁'],['den','Đ₂']])}`,.25],['Nối thành mạch kín, các bộ phận mắc nối tiếp',.25]]],
    ['Nêu chiều dòng điện trong mạch và cho biết hiện tượng khi một bóng đèn bị cháy.',[['Dòng điện đi từ cực dương của nguồn qua công tắc, hai đèn về cực âm',.25],['Một đèn cháy thì mạch hở, đèn còn lại cũng tắt',.25]]]]})],
  t2:['VD',()=>({d:'Trong gia đình, mỗi khi các thiết bị điện có công suất lớn hoạt động cùng lúc, cầu dao tự động thường bị ngắt.',p:[
    ['Giải thích vì sao cầu dao tự động ngắt.',[['Dùng nhiều thiết bị cùng lúc làm dòng điện trong mạch tăng quá mức cho phép',.25],['Cầu dao tự động ngắt mạch để bảo vệ, tránh nóng dây gây cháy',.25]]],
    ['Nêu hai việc nên làm khi xảy ra tình trạng này.',[['Tắt bớt các thiết bị công suất lớn, không dùng cùng lúc',.25],['Kiểm tra thiết bị, dây dẫn; khắc phục sự cố rồi mới đóng lại cầu dao',.25]]]]})],
  t3:['VDC',()=>({d:'Một cầu thang cần hai công tắc K₁, K₂; bóng đèn chỉ sáng khi cả hai công tắc cùng đóng. Có một pin và một bóng đèn phù hợp.',p:[
    ['Vẽ sơ đồ mạch điện đáp ứng yêu cầu.',[[`Hai công tắc mắc nối tiếp với đèn và nguồn${hinhMD([['nguon'],['kmo','K₁']],[['den','Đ'],['kmo','K₂']])}`,.25],['Vẽ đúng kí hiệu, mạch chỉ kín khi cả hai công tắc đóng',.25]]],
    ['Nếu hai công tắc được mắc song song với nhau rồi nối tiếp với đèn thì đèn sáng khi nào? Giải thích.',[['Đèn sáng khi có ít nhất một công tắc đóng',.25],['Chỉ cần một công tắc đóng là mạch đã kín',.25]]]]})]
});

/* ---------------- Bài 23. Tác dụng của dòng điện ---------------- */
LT(23,'td','NB','các tác dụng của dòng điện',[
  ['Bàn là, bếp điện hoạt động dựa trên tác dụng nhiệt của dòng điện.','Bàn là, bếp điện hoạt động dựa trên tác dụng hoá học của dòng điện.','Dòng điện làm nóng dây dẫn trong bàn là, bếp điện.'],
  ['Đèn LED sáng là do tác dụng phát sáng của dòng điện.','Đèn LED sáng là do tác dụng sinh lí của dòng điện.','Dòng điện chạy qua LED làm LED phát sáng.'],
  ['Mạ điện dựa trên tác dụng hoá học của dòng điện.','Mạ điện dựa trên tác dụng phát sáng của dòng điện.','Dòng điện tách kim loại ra khỏi dung dịch muối.'],
  ['Dòng điện đi qua cơ thể người có thể làm co giật các cơ.','Dòng điện đi qua cơ thể người không gây ảnh hưởng gì.','Đây là tác dụng sinh lí.'],
  ['Dòng điện chạy qua vật dẫn thông thường đều làm vật dẫn nóng lên.','Dòng điện chạy qua dây dẫn làm dây dẫn lạnh đi.','Đây là tác dụng nhiệt.'],
  ['Đèn LED chỉ sáng khi mắc đúng chiều.','Đèn LED sáng dù mắc theo chiều nào.','LED chỉ cho dòng điện đi qua theo một chiều.']]);
LT(23,'ud','TH','ứng dụng các tác dụng của dòng điện',[
  ['Máy sốc tim hoạt động dựa trên tác dụng sinh lí của dòng điện.','Máy sốc tim hoạt động dựa trên tác dụng nhiệt của dòng điện.','Dòng điện kích thích cơ tim co lại.'],
  ['Cầu chì hoạt động dựa trên tác dụng nhiệt của dòng điện.','Cầu chì hoạt động dựa trên tác dụng hoá học của dòng điện.','Dây chì nóng chảy khi dòng điện quá lớn.'],
  ['Khi điện phân dung dịch copper(II) sulfate, đồng bám vào thỏi than nối với cực âm.','Khi điện phân dung dịch copper(II) sulfate, đồng bám vào thỏi than nối với cực dương.','Đồng tách ra khỏi dung dịch ở cực âm.'],
  ['Muốn mạ bạc cho một chiếc thìa, thìa phải được nối với cực âm của nguồn điện.','Muốn mạ bạc cho một chiếc thìa, thìa phải được nối với cực dương của nguồn điện.','Vật cần mạ nối với cực âm, kim loại dùng để mạ nối với cực dương.'],
  ['Đèn dây tóc sáng là do dây tóc bị dòng điện đốt nóng đến nhiệt độ rất cao.','Đèn dây tóc sáng là do phản ứng cháy của dây tóc với oxygen.','Trong bóng đèn không có oxygen, dây tóc sáng do tác dụng nhiệt.'],
  ['Đèn LED tiết kiệm điện hơn đèn dây tóc vì toả nhiệt ít hơn.','Đèn LED tiết kiệm điện hơn đèn dây tóc vì toả nhiệt nhiều hơn.','Đèn dây tóc biến phần lớn điện năng thành nhiệt.']]);
HD(23,{
  dt:['TH','Mắc đèn LED vào nguồn điện thường phải mắc nối tiếp thêm một điện trở để','hạn chế dòng điện qua LED, tránh làm hỏng LED.',['tăng dòng điện qua LED.','LED phát ra nhiều nhiệt hơn.','đổi chiều dòng điện.'],'Dòng điện quá lớn làm LED bị cháy.'],
  dun:['TH','Bóng đèn dây tóc sáng lâu bị nóng, còn đèn LED ít nóng hơn. Điều này cho thấy','ở đèn dây tóc, phần lớn điện năng biến thành nhiệt.',['đèn LED không cần dòng điện.','đèn dây tóc không có tác dụng phát sáng.','đèn LED có tác dụng hoá học.'],'Đèn dây tóc sáng nhờ tác dụng nhiệt nên hao phí nhiều.'],
  cm:['TH','Khi có người bị điện giật, việc đầu tiên cần làm là','ngắt nguồn điện hoặc dùng vật cách điện tách người đó khỏi nguồn điện.',['chạm vào kéo người đó ra ngay bằng tay không.','đổ nước lên người đó.','bỏ đi gọi người khác mà không báo ngắt điện.'],'Phải ngắt nguồn điện trước để tránh người cứu cũng bị điện giật.'],
  chu:['NB','Tác dụng nào của dòng điện được ứng dụng trong châm cứu bằng điện (điện châm)?','Tác dụng sinh lí.',['Tác dụng nhiệt.','Tác dụng phát sáng.','Tác dụng hoá học.'],'Dòng điện nhỏ kích thích các cơ, dây thần kinh.'],
  ap:['NB','Dụng cụ nào sau đây hoạt động chủ yếu dựa vào tác dụng nhiệt của dòng điện?','Ấm điện.',['Quạt điện.','Máy tính bỏ túi.','Đèn LED.'],'Dây đốt trong ấm nóng lên khi có dòng điện chạy qua.'],
  cu:['TH','Nhúng hai thỏi than nối với hai cực của nguồn điện vào dung dịch copper(II) sulfate. Sau vài phút, thỏi than nối với cực âm','được phủ một lớp đồng màu đỏ gạch.',['tan dần trong dung dịch.','không thay đổi gì.','bị phủ một lớp than đen hơn.'],'Dòng điện tách đồng ra khỏi dung dịch, bám vào thỏi than nối với cực âm.'],
  mt:['TH','Mạ điện dùng để','phủ một lớp kim loại lên bề mặt vật để trang trí hoặc chống gỉ.',['làm nóng chảy vật bằng kim loại.','biến nhựa thành kim loại.','tăng nhiệt độ của vật.'],'Ứng dụng tác dụng hoá học của dòng điện.']
});
const TDD=[['nhiệt',['bàn là','bếp điện','ấm điện','máy sấy tóc (bộ phận sấy nóng)','cầu chì','nồi cơm điện','mỏ hàn điện']],['phát sáng',['đèn LED','đèn báo của ti vi','bóng đèn bút thử điện','màn hình LED']],['hoá học',['mạ vàng đồ trang sức','mạ crôm vành xe đạp','điện phân dung dịch copper(II) sulfate','nạp điện cho acquy']],['sinh lí',['máy sốc tim','điện châm','máy kích thích cơ']]];
NX(23,{
  tdung:['NB',r=>{const g=r.pick(TDD),x=r.pick(g[1]);return{q:`${hoaD(x)} là ứng dụng (hiện tượng) dựa chủ yếu trên tác dụng nào của dòng điện?`,a:`Tác dụng ${g[0]}.`,w:TDD.filter(y=>y!==g).map(y=>`Tác dụng ${y[0]}.`),s:`${hoaD(x)} dựa trên tác dụng ${g[0]} của dòng điện.`}}],
  ma:['TH',r=>{const [k,v]=r.pick(tich(['bạc','vàng','đồng','kẽm','nickel'],['chiếc thìa sắt','chiếc nhẫn thép','vỏ đồng hồ bằng thép','chìa khoá sắt']));return{q:`Muốn mạ ${k} cho ${v} bằng dòng điện một chiều, cách làm nào đúng?`,a:`Nối ${v} với cực âm, thỏi ${k} với cực dương, nhúng trong dung dịch muối của ${k}.`,w:[`Nối ${v} với cực dương, thỏi ${k} với cực âm, nhúng trong dung dịch muối của ${k}.`,`Nối cả ${v} và thỏi ${k} với cực âm, nhúng trong dung dịch muối của ${k}.`,`Nối ${v} với cực âm, thỏi ${k} với cực dương, để trong không khí khô.`],s:'Vật cần mạ nối với cực âm, kim loại dùng để mạ nối với cực dương, dung dịch là muối của kim loại mạ.'}}],
  led:['TH',r=>{const a=r.chance(.5),b=r.chance(.5),s=a===b;return{q:`Cho mạch điện như hình vẽ, công tắc đóng, LED còn tốt và nguồn điện phù hợp. Đèn LED có sáng không?${hinhMD([[a?'nguon':'nguonN'],['kd']],[[b?'led':'ledN'],['R','R']])}`,a:s?'Có, vì LED được mắc đúng chiều dòng điện.':'Không, vì LED bị mắc ngược chiều dòng điện.',w:[s?'Không, vì LED bị mắc ngược chiều dòng điện.':'Có, vì LED được mắc đúng chiều dòng điện.','Không, vì điện trở R ngăn hoàn toàn dòng điện.','Có, vì LED sáng dù mắc theo chiều nào.'],s:`Ở cạnh dưới, dòng điện chạy từ ${a?'trái sang phải':'phải sang trái'}; mũi tên của kí hiệu LED chỉ ${b?'sang phải':'sang trái'}.`}}],
  nhom:['TH',r=>{const g=r.pick(TDD.filter(y=>y[1].length>=2)),o=TDD.filter(y=>y!==g),h=L=>hoaD(L.join('; '))+'.',p=r.shuffle(g[1]);return{q:`Cặp nào sau đây đều dựa chủ yếu trên tác dụng ${g[0]} của dòng điện?`,a:h(p.slice(0,2)),w:o.map(y=>h(r.shuffle([r.pick(y[1]),g[1][r.int(0,g[1].length-1)]]))),s:`Cả hai đều dựa trên tác dụng ${g[0]}.`}}]
});
DB(23,{
  d1:['TH',()=>({d:'Nhúng hai thỏi than vào dung dịch copper(II) sulfate, nối thỏi (1) với cực dương, thỏi (2) với cực âm của nguồn điện rồi đóng công tắc.',i:[
    ['Dung dịch copper(II) sulfate dẫn điện.','Dung dịch copper(II) sulfate là chất cách điện.','Nếu nối thêm đèn vào mạch thì đèn sáng.'],
    ['Sau một thời gian, thỏi (2) được phủ một lớp đồng.','Sau một thời gian, thỏi (1) được phủ một lớp đồng.','Đồng bám vào thỏi than nối với cực âm.'],
    ['Thí nghiệm thể hiện tác dụng hoá học của dòng điện.','Thí nghiệm thể hiện tác dụng sinh lí của dòng điện.','Dòng điện tách đồng khỏi dung dịch muối.'],
    ['Tác dụng này được ứng dụng trong mạ kim loại.','Tác dụng này được ứng dụng trong bàn là điện.','Mạ kim loại: cho dòng điện qua dung dịch muối để kim loại bám vào vật nối với cực âm.','Bàn là dựa trên tác dụng nhiệt, không phải tác dụng hoá học.']]})],
  d2:['VD',()=>({d:'So sánh đèn dây tóc và đèn LED có độ sáng như nhau dùng trong gia đình.',i:[
    ['Đèn LED tiêu thụ ít điện năng hơn.','Đèn dây tóc tiêu thụ ít điện năng hơn.','Đèn LED ít hao phí do toả nhiệt.'],
    ['Đèn dây tóc khi sáng nóng hơn đèn LED.','Đèn LED khi sáng nóng hơn đèn dây tóc.','Dây tóc phải nóng tới hàng nghìn độ mới phát sáng.'],
    ['Thay đèn dây tóc bằng đèn LED là một cách tiết kiệm điện.','Thay đèn LED bằng đèn dây tóc là một cách tiết kiệm điện.','Đèn LED tiết kiệm điện hơn.'],
    ['Cả hai loại đèn đều cần có dòng điện mới sáng.','Đèn LED sáng mà không cần dòng điện.','LED sáng khi có dòng điện chạy qua đúng chiều.']]})],
  d3:['TH',()=>({d:'Dòng điện có thể gây nguy hiểm cho người nhưng cũng được dùng trong y học.',i:[
    ['Dòng điện qua cơ thể có thể làm các cơ co giật.','Dòng điện qua cơ thể chỉ làm da sáng lên.','Tác dụng sinh lí của dòng điện.'],
    ['Máy sốc tim dùng dòng điện trong thời gian rất ngắn để kích thích tim.','Máy sốc tim dùng dòng điện chạy liên tục nhiều giờ qua tim.','Mỗi lần sốc chỉ kéo dài phần nhỏ của giây.'],
    ['Khi thấy người bị điện giật phải ngắt nguồn điện trước.','Khi thấy người bị điện giật phải chạm tay kéo ra ngay.','Nếu chạm tay thì người cứu cũng có thể bị điện giật.'],
    ['Khi sửa chữa điện cần ngắt nguồn điện và dùng dụng cụ cách điện.','Khi sửa chữa điện chỉ cần đứng trên nền nước là an toàn.','Ngắt nguồn và cách điện thì không có dòng điện đi qua cơ thể.','Nước dẫn điện nên đứng trên nền nước càng nguy hiểm.']]})]
});
DEM(23,'dem','TH','tác dụng của dòng điện',[
  ['Nồi cơm điện hoạt động dựa trên tác dụng nhiệt.','Nồi cơm điện hoạt động dựa trên tác dụng hoá học.','Dây đốt toả nhiệt.'],
  ['Tác dụng nhiệt của dòng điện có thể gây cháy nếu dây dẫn quá nóng.','Tác dụng nhiệt của dòng điện luôn có ích.','Dây quá tải, chập điện dễ gây cháy.'],
  ['LED là chữ viết tắt của điôt phát quang.','LED là một loại nguồn điện.','LED phát sáng khi có dòng điện qua đúng chiều.'],
  ['Khi mạ kẽm cho vật, vật nối với cực âm.','Khi mạ kẽm cho vật, vật nối với cực dương.','Kim loại dùng để mạ nối với cực dương.'],
  ['Không dùng điện để đánh bắt cá vì nguy hiểm và phá hoại môi trường.','Dùng điện đánh bắt cá là an toàn vì nước cách điện.','Dòng điện gây tử vong cho người và sinh vật.'],
  ['Quạt điện khi chạy lâu cũng nóng lên do tác dụng nhiệt.','Quạt điện khi chạy lâu không bao giờ nóng lên.','Dòng điện làm nóng dây quấn trong động cơ.']]);
TA(23,{
  t1:['TH',()=>({d:'Cho các thiết bị, ứng dụng: ấm điện, đèn LED, mạ bạc, máy sốc tim.',p:[
    ['Mỗi thiết bị, ứng dụng trên dựa vào tác dụng nào của dòng điện?',[['Ấm điện: tác dụng nhiệt; đèn LED: tác dụng phát sáng',.25],['Mạ bạc: tác dụng hoá học; máy sốc tim: tác dụng sinh lí',.25]]],
    ['Nêu một trường hợp tác dụng nhiệt của dòng điện là có hại và cách hạn chế.',[['Dây dẫn, ổ cắm bị nóng khi quá tải, dễ gây cháy',.25],['Không cắm nhiều thiết bị công suất lớn vào một ổ, dùng dây đủ lớn, lắp cầu chì hoặc cầu dao tự động',.25]]]]})],
  t2:['VD',()=>({d:'Người ta muốn mạ một lớp bạc lên chiếc thìa bằng thép.',p:[
    ['Nêu cách bố trí thí nghiệm để mạ bạc cho thìa.',[['Thìa nối với cực âm, thỏi bạc nối với cực dương của nguồn điện một chiều',.25],['Nhúng cả hai vào dung dịch muối bạc rồi cho dòng điện chạy qua',.25]]],
    ['Quá trình trên dựa vào tác dụng nào của dòng điện? Nêu hai lợi ích của việc mạ kim loại.',[['Tác dụng hoá học',.25],['Chống gỉ và làm đẹp bề mặt vật',.25]]]]})]
});

/* ---------------- Bài 24. Cường độ dòng điện và hiệu điện thế ---------------- */
LT(24,'dl','NB','cường độ dòng điện và hiệu điện thế',[
  ['Số chỉ của ampe kế cho biết mức độ mạnh, yếu của dòng điện.','Số chỉ của ampe kế cho biết mức độ nóng, lạnh của dây dẫn.','Đó là giá trị của cường độ dòng điện.'],
  ['Cường độ dòng điện có đơn vị là ampe (A).','Cường độ dòng điện có đơn vị là vôn (V).','Vôn là đơn vị của hiệu điện thế.'],
  ['Hiệu điện thế được đo bằng vôn kế.','Hiệu điện thế được đo bằng ampe kế.','Ampe kế đo cường độ dòng điện.'],
  ['Nguồn điện tạo ra giữa hai cực của nó một hiệu điện thế.','Bóng đèn tạo ra giữa hai cực của nguồn một hiệu điện thế.','Nhờ hiệu điện thế giữa hai cực mà có dòng điện trong mạch kín.'],
  ['Dòng điện càng mạnh thì số chỉ của ampe kế càng lớn.','Dòng điện càng mạnh thì số chỉ của ampe kế càng nhỏ.','Ampe kế đo độ mạnh, yếu của dòng điện.'],
  ['Số vôn ghi trên pin cho biết hiệu điện thế giữa hai cực khi pin chưa mắc vào mạch.','Số vôn ghi trên pin cho biết cường độ dòng điện lớn nhất qua pin.','Ví dụ pin ghi 1,5 V.']]);
LT(24,'an','TH','sử dụng ampe kế, vôn kế và an toàn điện',[
  ['Ampe kế được mắc nối tiếp với thiết bị cần đo.','Ampe kế được mắc song song với thiết bị cần đo.','Để dòng điện qua thiết bị cũng đi qua ampe kế.'],
  ['Vôn kế được mắc song song với thiết bị cần đo.','Vôn kế được mắc nối tiếp với thiết bị cần đo.','Đo hiệu điện thế giữa hai đầu thiết bị.'],
  ['Không được mắc trực tiếp hai đầu ampe kế vào hai cực của nguồn điện.','Có thể mắc trực tiếp hai đầu ampe kế vào hai cực của nguồn điện.','Dòng điện qua ampe kế rất lớn sẽ làm hỏng ampe kế và nguồn.'],
  ['Chốt dương của ampe kế và vôn kế phải nối về phía cực dương của nguồn điện.','Chốt dương của ampe kế và vôn kế phải nối về phía cực âm của nguồn điện.','Nối ngược thì kim quay ngược, có thể hỏng dụng cụ.'],
  ['Khi thực hành ở trường chỉ dùng nguồn điện có hiệu điện thế dưới 40 V.','Khi thực hành ở trường có thể dùng trực tiếp mạng điện 220 V.','Hiệu điện thế từ 40 V trở lên có thể gây nguy hiểm.'],
  ['Đèn ghi 6 V hoạt động bình thường khi mắc vào hiệu điện thế 6 V.','Đèn ghi 6 V hoạt động bình thường khi mắc vào hiệu điện thế 12 V.','Quá hiệu điện thế ghi trên đèn thì đèn dễ hỏng.']]);
HD(24,{
  kh:['NB','Kí hiệu của cường độ dòng điện và hiệu điện thế lần lượt là',`${I_} và ${U_}.`,[`${U_} và ${I_}.`,`${R_} và ${I_}.`,`${U_} và ${R_}.`],'Cường độ dòng điện: I; hiệu điện thế: U.'],
  dc:['NB','Để đo hiệu điện thế giữa hai đầu bóng đèn, ta dùng','vôn kế mắc song song với bóng đèn.',['vôn kế mắc nối tiếp với bóng đèn.','ampe kế mắc song song với bóng đèn.','ampe kế mắc nối tiếp với bóng đèn.'],'Vôn kế đo hiệu điện thế, mắc song song.'],
  dct:['NB','Để đo cường độ dòng điện qua bóng đèn, ta dùng','ampe kế mắc nối tiếp với bóng đèn.',['ampe kế mắc song song với bóng đèn.','vôn kế mắc nối tiếp với bóng đèn.','vôn kế mắc song song với bóng đèn.'],'Ampe kế đo cường độ dòng điện, mắc nối tiếp.'],
  hpin:['TH','Trên vỏ một viên pin có ghi 1,5 V. Con số này cho biết','hiệu điện thế giữa hai cực của pin khi chưa mắc vào mạch là 1,5 V.',['cường độ dòng điện qua pin luôn là 1,5 A.','pin dùng được trong 1,5 giờ.','khối lượng của pin là 1,5 g.'],'V (vôn) là đơn vị của hiệu điện thế.'],
  manh:['TH','Cùng một bóng đèn dây tóc, khi cường độ dòng điện qua đèn tăng (không quá mức cho phép) thì đèn','sáng mạnh hơn.',['sáng yếu đi.','sáng như cũ.','tắt.'],'Dòng điện càng mạnh thì đèn càng sáng.'],
  anto:['TH','Cách làm nào sau đây <b>không</b> an toàn?','Cắm phích điện khi tay đang ướt.',['Ngắt cầu dao trước khi thay bóng đèn.','Dùng dây dẫn có vỏ bọc cách điện.','Thực hành với nguồn pin 3 V.'],'Tay ướt dễ dẫn điện vào cơ thể.'],
  ng:['TH','Dòng điện qua cơ thể người có cường độ từ khoảng 70 mA trở lên đi qua tim thì','rất nguy hiểm, có thể làm tim ngừng đập.',['không gây ảnh hưởng gì.','chỉ làm nóng nhẹ bàn tay.','giúp cơ thể khoẻ hơn.'],'Tác dụng sinh lí của dòng điện mạnh rất nguy hiểm.']
});
const MA=[.05,.12,.15,.2,.25,.35,.4,.5,.6,.75,.8,1.2,1.5,2.5];
BT(24,{
  ma:['NB',r=>{const x=r.pick(MA);return{d:`Một dòng điện có cường độ ${so(x)} A.`,h:'cường độ dòng điện đó tính theo mA',a:x*1000,u:'mA',w:[x*100,x*10,x*500],s:`${so(x)} A = ${so(x)}·1 000 = ${so(x*1000)} mA.`}}],
  am:['NB',r=>{const x=r.pick(MA);return{d:`Một dòng điện có cường độ ${so(x*1000)} mA.`,h:'cường độ dòng điện đó tính theo A',a:x,u:'A',w:[x*10,x/10,x*100],s:`${so(x*1000)} mA = ${so(x*1000)}/1 000 = ${so(x)} A.`}}],
  mv:['NB',r=>{const [x,k]=r.pick(tich([.15,.2,.35,.5,.75,1.2,1.5,2.4],[0]).map(([x])=>[x,1]).concat([[6,2],[10,2],[22,2],[1.5,2],[35,2]]));return k===1?{d:`Một hiệu điện thế có giá trị ${so(x*1000)} mV.`,h:'hiệu điện thế đó tính theo V',a:x,u:'V',w:[x*10,x*100,x/10],s:`${so(x*1000)} mV = ${so(x)} V.`}:{d:`Một đường dây có hiệu điện thế ${so(x*1000)} V.`,h:'hiệu điện thế đó tính theo kV',a:x,u:'kV',w:[x*10,x/10,x*100],s:`1 kV = 1 000 V nên ${so(x*1000)} V = ${so(x)} kV.`}}],
  pin:['TH',r=>{const n=r.int(2,8),u=r.pick([1.5,1.5,1.2,3]);return{d:`Ghép nối tiếp ${n} viên pin giống nhau, mỗi viên ${so(u)} V thành bộ pin. Biết hiệu điện thế của bộ pin bằng tổng hiệu điện thế của các pin.`,h:'hiệu điện thế giữa hai cực của bộ pin',a:n*u,u:'V',w:[u,n*u/2,(n+1)*u],s:`U = ${n}·${so(u)} = ${so(n*u)} V.`}}],
  soPin:['VD',r=>{const [u,n]=r.pick(tich([1.5,1.2,3],[2,3,4,5,6,8]).filter(([u,n])=>tk(u*n)));return{d:`Một bóng đèn ghi ${so(u*n)} V. Biết hiệu điện thế của bộ pin ghép nối tiếp bằng tổng hiệu điện thế của các pin.`,h:`số viên pin loại ${so(u)} V cần ghép nối tiếp để đèn sáng bình thường`,a:n,u:'viên',w:[n+1,n-1,2*n],s:`n = ${so(u*n)}/${so(u)} = ${n} viên.`}}],
  kim:['VD',r=>{const [G,N]=r.pick([[3,30],[5,25],[6,30],[1,20],[3,15],[10,50]]),k=r.int(3,N-3),q=G/N,a=lam(k*q,2);return{d:`Một vôn kế có GHĐ ${G} V, thang đo từ 0 đến ${G} V được chia thành ${N} khoảng bằng nhau. Kim chỉ ở vạch thứ ${k} (không tính vạch số 0).`,h:'hiệu điện thế đo được',a,u:'V',w:[lam((k+1)*q,2),k,lam(a*2,2)],s:`ĐCNN = ${G}/${N} = ${so(q)} V; U = ${k}·${so(q)} = ${so(a)} V.`}}]
});
NX(24,{
  sang:['TH',r=>{const U=r.pick([3,6,9,12]),k=r.pick([0,1,2]),V=k===0?U:k===1?U/2:U*2;return{q:`Một bóng đèn ghi ${U} V được mắc vào nguồn điện có hiệu điện thế ${so(V)} V. Đèn sẽ`,a:['sáng bình thường.','sáng yếu hơn bình thường.','sáng rất mạnh và dễ bị hỏng.'][k],w:['sáng bình thường.','sáng yếu hơn bình thường.','sáng rất mạnh và dễ bị hỏng.','không cho dòng điện nào đi qua.'].filter((_,i)=>i!==k),s:k===0?'Hiệu điện thế đúng bằng giá trị ghi trên đèn.':`Hiệu điện thế ${k===1?'nhỏ':'lớn'} hơn giá trị ghi trên đèn.`}}],
  sd:['TH',r=>{const k=r.chance(.5),n=k?'A':'V';return{q:`Trong sơ đồ mạch điện sau, dụng cụ ghi chữ ${n} dùng để đo${k?hinhMD([['nguon'],['kd','K']],[['A'],['den','Đ']]):hinhMD([['nguon'],['kd','K']],[['R','R'],['den','Đ']],{V:[1]})}`,a:k?'cường độ dòng điện qua đèn.':'hiệu điện thế giữa hai đầu đèn.',w:[k?'hiệu điện thế giữa hai đầu đèn.':'cường độ dòng điện qua đèn.','hiệu điện thế giữa hai đầu công tắc.','thời gian đèn sáng.'],s:k?'A là ampe kế, mắc nối tiếp với đèn.':'V là vôn kế, mắc song song với đèn.'}}],
  chon:['VD',r=>{const x=r.pick([[.35,'A',['1 A','50 mA','100 mA','10 A']],[.02,'A',['50 mA','10 mA','3 A','10 A']],[1.4,'A',['3 A','1 A','500 mA','50 A']]]);return{q:`Cường độ dòng điện qua một thiết bị vào khoảng ${so(x[0])} A. Nên chọn ampe kế có giới hạn đo nào để đo cho phù hợp?`,a:x[2][0]+'.',w:x[2].slice(1).map(y=>y+'.'),s:`Chọn GHĐ lớn hơn ${so(x[0])} A nhưng gần giá trị cần đo để sai số nhỏ.`}}]
});
DB(24,{
  d1:['TH',r=>{const U=r.pick([3,4.5,6,9]),I=r.pick([.2,.3,.25,.4]);return{d:`Cho mạch điện như hình vẽ, công tắc đóng. Ampe kế chỉ ${so(I)} A, vôn kế chỉ ${so(U)} V.${hinhMD([['nguon'],['kd','K']],[['A'],['den','Đ']],{V:[1]})}`,i:[
    [`Cường độ dòng điện qua đèn là ${so(I*1000)} mA.`,`Cường độ dòng điện qua đèn là ${so(I*100)} mA.`,`${so(I)} A = ${so(I*1000)} mA.`],
    [`Hiệu điện thế giữa hai đầu đèn là ${so(U)} V.`,`Hiệu điện thế giữa hai đầu ampe kế là ${so(U)} V.`,'Vôn kế mắc song song với đèn.'],
    ['Ampe kế được mắc nối tiếp với đèn.','Ampe kế được mắc song song với đèn.','Dòng điện qua đèn cũng đi qua ampe kế.'],
    ['Khi mở công tắc thì ampe kế chỉ 0 A.',`Khi mở công tắc thì ampe kế vẫn chỉ ${so(I)} A.`,'Mạch hở thì không có dòng điện.']]}}],
  d2:['TH',()=>({d:'Trên một viên pin có ghi 1,5 V.',i:[
    ['1,5 V là hiệu điện thế giữa hai cực của pin khi chưa mắc vào mạch.','1,5 V là cường độ dòng điện do pin cung cấp.','Vôn là đơn vị của hiệu điện thế.'],
    ['Có thể dùng vôn kế để kiểm tra giá trị này.','Có thể dùng ampe kế mắc trực tiếp vào hai cực để kiểm tra giá trị này.','Mắc hai chốt vôn kế vào hai cực của pin, số chỉ là hiệu điện thế giữa hai cực.','Mắc ampe kế trực tiếp vào nguồn sẽ làm hỏng ampe kế.'],
    ['Viên pin này an toàn khi dùng cho học sinh thực hành.','Viên pin này gây điện giật chết người khi cầm trên tay.','1,5 V nhỏ hơn nhiều so với 40 V.'],
    ['Dùng hai pin như thế ghép nối tiếp thì đèn 3 V có thể sáng bình thường.','Dùng một pin như thế thì đèn 3 V sáng bình thường.','Hai pin nối tiếp có hiệu điện thế 3 V.']]})],
  d3:['VD',r=>{const [G,N,k]=r.pick([[3,30,12],[3,30,15],[1,20,8],[5,25,14],[6,30,21]]),q=G/N;return{d:`Một ampe kế có thang đo từ 0 đến ${G} A được chia thành ${N} khoảng bằng nhau. Kim ampe kế chỉ ở vạch thứ ${k} (không tính vạch 0).`,i:[
    [`Giới hạn đo của ampe kế là ${G} A.`,`Giới hạn đo của ampe kế là ${N} A.`,'GHĐ là giá trị lớn nhất ghi trên thang đo.'],
    [`Độ chia nhỏ nhất của ampe kế là ${so(q)} A.`,`Độ chia nhỏ nhất của ampe kế là ${so(q*10)} A.`,`${G}/${N} = ${so(q)} A.`],
    [`Số chỉ của ampe kế là ${so(k*q)} A.`,`Số chỉ của ampe kế là ${k} A.`,`${k}·${so(q)} = ${so(k*q)} A.`],
    [`Không nên dùng ampe kế này để đo dòng điện ${G+2} A.`,`Có thể dùng ampe kế này để đo dòng điện ${G+2} A.`,'Dòng điện vượt quá giới hạn đo sẽ làm hỏng ampe kế.']]}}]
});
DEM(24,'dem','TH','cường độ dòng điện, hiệu điện thế',[
  ['Một ampe bằng 1 000 miliampe.','Một ampe bằng 100 miliampe.','Đổi đơn vị cường độ dòng điện.'],
  ['Một kilôvôn bằng 1 000 vôn.','Một kilôvôn bằng 100 vôn.','Đổi đơn vị hiệu điện thế.'],
  ['Mạng điện gia đình ở nước ta có hiệu điện thế 220 V.','Mạng điện gia đình ở nước ta có hiệu điện thế 12 V.','Hiệu điện thế này rất nguy hiểm với người.'],
  ['Chưa mắc vào mạch, giữa hai cực của pin còn tốt vẫn có hiệu điện thế.','Chưa mắc vào mạch, giữa hai cực của pin còn tốt có dòng điện chạy qua không khí.','Có hiệu điện thế nhưng mạch hở nên chưa có dòng điện.'],
  ['Trước khi đo cần chọn dụng cụ có giới hạn đo lớn hơn giá trị cần đo.','Trước khi đo nên chọn dụng cụ có giới hạn đo nhỏ hơn giá trị cần đo.','Để tránh hỏng dụng cụ đo.'],
  ['Trước khi đo cần điều chỉnh kim về đúng vạch 0 của thang đo.','Trước khi đo không cần quan tâm kim chỉ ở vạch nào.','Để kết quả đo chính xác.']]);
TA(24,{
  t1:['TH',r=>{const U=r.pick([3,6]),n=U/1.5;return{d:`Có một bóng đèn ghi ${U} V và các viên pin loại 1,5 V. Biết hiệu điện thế của bộ pin ghép nối tiếp bằng tổng hiệu điện thế của các pin.`,p:[
    ['Cần ghép nối tiếp bao nhiêu pin để đèn sáng bình thường?',[['Hiệu điện thế của bộ pin phải bằng hiệu điện thế ghi trên đèn',.25],[`n = ${U}/1,5 = ${n} pin`,.25]]],
    ['Nếu chỉ dùng một pin thì đèn sáng thế nào? Vì sao?',[['Đèn sáng yếu hoặc không sáng',.25],[`Hiệu điện thế 1,5 V nhỏ hơn ${U} V nên dòng điện qua đèn yếu`,.25]]]]}}],
  t2:['VD',()=>({d:'Có các dụng cụ: pin, công tắc, bóng đèn, ampe kế, vôn kế, dây nối.',p:[
    ['Vẽ sơ đồ mạch điện để đo cường độ dòng điện qua đèn và hiệu điện thế giữa hai đầu đèn (công tắc đóng).',[['Ampe kế mắc nối tiếp với đèn, đúng kí hiệu',.25],[`Vôn kế mắc song song với đèn, mạch kín${hinhMD([['nguon'],['kd','K']],[['A'],['den','Đ']],{V:[1]})}`,.25]]],
    ['Vì sao không được mắc ampe kế trực tiếp vào hai cực của nguồn điện?',[['Khi đó dòng điện qua ampe kế rất lớn',.25],['Ampe kế và nguồn điện dễ bị hỏng, có thể gây cháy',.25]]]]})],
  t3:['TH',()=>({d:'Về an toàn khi sử dụng điện trong gia đình.',p:[
    ['Vì sao không được chạm trực tiếp vào mạng điện 220 V?',[['Hiệu điện thế 220 V lớn hơn nhiều so với mức an toàn 40 V',.25],['Dòng điện qua cơ thể có thể gây co giật, ngừng tim, tử vong',.25]]],
    ['Nêu hai biện pháp sử dụng điện an toàn.',[['Biện pháp đúng thứ nhất (dùng dây có vỏ bọc cách điện, không chạm vào ổ điện khi tay ướt…)',.25],['Biện pháp đúng thứ hai (ngắt nguồn trước khi sửa chữa, lắp cầu dao tự động…)',.25]]]]})]
});

/* ---------------- Bài 25. Thực hành đo cường độ dòng điện và hiệu điện thế ---------------- */
LT(25,'qt','NB','cách đo cường độ dòng điện và hiệu điện thế',[
  ['Khi mắc ampe kế phải mắc nối tiếp với vật dẫn cần đo.','Khi mắc ampe kế phải mắc song song với vật dẫn cần đo.','Dòng điện qua vật dẫn phải đi qua ampe kế.'],
  ['Khi mắc vôn kế phải mắc song song với vật dẫn cần đo.','Khi mắc vôn kế phải mắc nối tiếp với vật dẫn cần đo.','Hai đầu vôn kế nối với hai đầu vật dẫn.'],
  ['Trong mạch gồm các bộ phận mắc nối tiếp, cường độ dòng điện tại các vị trí khác nhau có giá trị bằng nhau.','Trong mạch gồm các bộ phận mắc nối tiếp, cường độ dòng điện sau khi qua đèn nhỏ hơn trước khi qua đèn.','Dòng điện không bị tiêu hao khi đi qua đèn.'],
  ['Khi đo, chốt dương của dụng cụ đo phải nối về phía cực dương của nguồn.','Khi đo, chốt dương của dụng cụ đo phải nối về phía cực âm của nguồn.','Nếu nối ngược thì kim quay ngược chiều.'],
  ['Nên mắc mạch khi công tắc mở, kiểm tra xong mới đóng công tắc.','Nên đóng công tắc trước rồi mới mắc mạch.','Tránh làm hỏng dụng cụ và đảm bảo an toàn.'],
  ['Nên đo nhiều lần rồi lấy giá trị trung bình để kết quả chính xác hơn.','Chỉ cần đo một lần rồi ghi số bất kì.','Giảm sai số ngẫu nhiên.']]);
LT(25,'tnl','TH','thao tác thực hành với mạch điện',[
  ['Nếu kim ampe kế vượt quá thang đo thì phải ngắt mạch ngay và chọn thang đo lớn hơn.','Nếu kim ampe kế vượt quá thang đo thì cứ tiếp tục đọc số liệu.','Dòng điện quá giới hạn đo làm hỏng dụng cụ.'],
  ['Nếu kim quay ngược về phía trái vạch 0 thì phải đổi lại hai chốt nối dây.','Nếu kim quay ngược về phía trái vạch 0 thì dụng cụ đo đã hỏng.','Do mắc ngược chốt dương và chốt âm.'],
  ['Khi đọc số chỉ, mắt nhìn vuông góc với mặt số.','Khi đọc số chỉ, mắt nhìn nghiêng từ một bên.','Nhìn nghiêng gây sai số.'],
  ['Trước khi mắc ampe kế cần xem giới hạn đo và độ chia nhỏ nhất.','Trước khi mắc ampe kế không cần xem giới hạn đo.','Để chọn đúng thang và ghi đúng kết quả.'],
  ['Khi tăng hiệu điện thế giữa hai đầu đèn trong mức cho phép, cường độ dòng điện qua đèn tăng.','Khi tăng hiệu điện thế giữa hai đầu đèn trong mức cho phép, cường độ dòng điện qua đèn giảm.','Hiệu điện thế càng lớn, dòng điện càng mạnh.'],
  ['Sau khi đo xong cần mở công tắc rồi mới tháo mạch.','Sau khi đo xong tháo dây nối khi công tắc vẫn đóng.','Ngắt điện trước khi tháo để an toàn.']]);
HD(25,{
  tndc:['NB','Dụng cụ nào sau đây <b>không</b> cần cho thí nghiệm đo cường độ dòng điện qua bóng đèn?','Nhiệt kế.',['Nguồn điện.','Ampe kế.','Công tắc.'],'Đo cường độ dòng điện dùng ampe kế, không cần đo nhiệt độ.'],
  tnsai:['TH','Khi đóng công tắc, đèn sáng nhưng kim ampe kế quay ngược về phía trái vạch 0. Cần làm gì?','Mở công tắc, đổi lại hai dây nối vào hai chốt của ampe kế.',['Thay bóng đèn khác.','Mắc ampe kế song song với đèn.','Tăng số pin.'],'Ampe kế bị mắc ngược chốt dương và chốt âm.'],
  tnkhong:['TH','Đóng công tắc nhưng đèn không sáng và ampe kế chỉ 0. Nguyên nhân có thể là','mạch bị hở do một dây nối tiếp xúc không tốt.',['ampe kế có giới hạn đo quá lớn.','dòng điện trong mạch quá mạnh.','đèn được mắc nối tiếp với ampe kế.'],'Không có dòng điện nghĩa là mạch hở hoặc nguồn hết điện.'],
  tnhai:['TH','Lần lượt mắc ampe kế ở trước và sau bóng đèn trong mạch nối tiếp, số chỉ của ampe kế ở hai vị trí','bằng nhau.',['ở trước đèn lớn hơn.','ở sau đèn lớn hơn.','ở sau đèn bằng 0.'],'Dòng điện trong mạch nối tiếp có cường độ như nhau tại mọi vị trí.'],
  tncn:['TH','Một ampe kế có độ chia nhỏ nhất 0,02 A. Cách ghi kết quả nào sau đây đúng?','0,24 A.',['0,245 A.','0,2 A.','0,23 A.'],'Kết quả phải là bội của 0,02 A và ghi đến hàng phần trăm.'],
  tnna:['TH','Vì sao khi thực hành phải bắt đầu với hiệu điện thế nguồn nhỏ rồi mới tăng dần?','Để tránh dòng điện quá lớn làm hỏng đèn và dụng cụ đo.',['Để đèn sáng mạnh ngay từ đầu.','Để kim ampe kế luôn chỉ 0.','Để pin nhanh hết điện.'],'Tăng dần giúp kiểm soát giá trị đo.']
});
const TBL=[[[1.5,.2],[3,.4],[4.5,.6]],[[3,.25],[6,.5],[9,.75]],[[1.5,.15],[3,.3],[6,.6]],[[2,.1],[4,.2],[6,.3]]];
BT(25,{
  tb:['TH',r=>{const c=r.pick([.2,.25,.3,.35,.4,.5]),e=r.pick([[-.01,0,.01],[-.02,.01,.01],[-.01,-.01,.02]]).map(x=>lam(c+x,2)),L=r.shuffle(e);return{d:`Đo cường độ dòng điện qua một bóng đèn ba lần được các giá trị ${L.map(x=>so(x)+' A').join('; ')}.`,h:'giá trị trung bình của cường độ dòng điện',a:c,u:'A',w:[lam(c*3,2),Math.max(...L),Math.min(...L)],s:`(${L.map(x=>so(x)).join(' + ')})/3 = ${so(c)} A.`}}],
  tnkim:['VD',r=>{const [G,N]=r.pick([[3,30],[1,20],[.6,30],[1,50],[3,60]]),k=r.int(4,N-4),q=G/N,a=lam(k*q,2);return{d:`Trong bài thực hành, ampe kế được đặt ở thang ${so(G)} A, thang này có ${N} khoảng chia bằng nhau. Kim lệch ${k} khoảng chia.`,h:'cường độ dòng điện đo được',a,u:'A',w:[lam((k+1)*q,2),lam(a*10,2),lam(a*2,2)],s:`ĐCNN = ${so(G)}/${N} = ${so(q)} A; I = ${k}·${so(q)} = ${so(a)} A.`}}],
  tnhd:['VD',r=>{const [T,k]=r.pick([[TBL[0],7.5],[TBL[1],4.5],[TBL[2],4.5],[TBL[3],5]]),q=T[0][1]/T[0][0],a=lam(k*q,3);return{d:`Kết quả đo của một điện trở cho trong bảng, trong đó cường độ dòng điện tỉ lệ thuận với hiệu điện thế.${tableHTML(['U (V)',...T.map(x=>so(x[0]))],[['I (A)',...T.map(x=>so(x[1]))]])}`,h:`cường độ dòng điện khi hiệu điện thế là ${so(k)} V`,a,u:'A',w:[lam(a*2,3),lam(a/2,3),lam(a+T[0][1],3)],s:`I/U = ${so(T[0][1])}/${so(T[0][0])}; I = ${so(k)}·${so(T[0][1])}/${so(T[0][0])} = ${so(a)} A.`}}]
});
NX(25,{
  tnsd:['TH',r=>{const k=r.chance(.5),n=r.pick(['Đ','R']),t=n==='Đ'?'den':'R',o=n==='Đ'?'đèn Đ':'điện trở R';return k?{q:`Trong sơ đồ mạch điện sau, vôn kế đo hiệu điện thế nào?${hinhMD([['nguon'],['kd','K']],[['A'],[t,n]],{V:[1]})}`,a:`Giữa hai đầu ${o}.`,w:['Giữa hai đầu ampe kế.','Giữa hai đầu công tắc K.','Giữa hai cực của nguồn khi mạch hở.'],s:`Vôn kế mắc song song với ${o}.`}:{q:`Trong sơ đồ mạch điện sau, vôn kế đo hiệu điện thế nào?${hinhMD([['nguon'],['kd','K']],[['den','Đ₁'],['den','Đ₂']],{V:[n==='Đ'?0:1]})}`,a:`Giữa hai đầu đèn Đ${n==='Đ'?'₁':'₂'}.`,w:[`Giữa hai đầu đèn Đ${n==='Đ'?'₂':'₁'}.`,'Giữa hai đầu đoạn mạch gồm cả hai đèn.','Giữa hai đầu công tắc K.'],s:'Xem vôn kế mắc song song với đèn nào.'}}],
  tntt:['VD',r=>{const L=['Vẽ sơ đồ mạch điện','Mắc mạch theo sơ đồ khi công tắc mở','Kiểm tra mạch rồi đóng công tắc','Đọc và ghi số chỉ ampe kế, vôn kế'],p=r.shuffle([0,1,2,3]),t=p.map((x,i)=>`(${i+1}) ${L[x]}`).join('; '),v=[0,1,2,3].map(x=>p.indexOf(x)+1),f=a=>a.map(x=>`(${x})`).join(' → ')+'.',sw=(i,j)=>{const b=v.slice();[b[i],b[j]]=[b[j],b[i]];return b};return{q:`Các bước thực hành đo cường độ dòng điện và hiệu điện thế của bóng đèn được ghi chưa đúng thứ tự: ${t}. Thứ tự đúng là`,a:f(v),w:[f(sw(0,1)),f(sw(1,2)),f(sw(2,3))],s:'Vẽ sơ đồ, mắc mạch khi công tắc mở, kiểm tra rồi đóng công tắc, đọc và ghi số liệu.'}}]
});
DB(25,{
  tnd1:['VD',r=>{const T=r.pick([[[1.5,.18],[3,.3],[4.5,.38],[6,.46]],[[1.5,.15],[3,.26],[4.5,.35],[6,.42]]]);return{d:`Một nhóm học sinh thay đổi hiệu điện thế giữa hai đầu bóng đèn ghi 6 V và đo cường độ dòng điện qua đèn, được bảng số liệu sau.${tableHTML(['U (V)',...T.map(x=>so(x[0]))],[['I (A)',...T.map(x=>so(x[1]))]])}`,i:[
    ['Khi hiệu điện thế tăng thì cường độ dòng điện qua đèn tăng.','Khi hiệu điện thế tăng thì cường độ dòng điện qua đèn giảm.','Đọc số liệu trong bảng.'],
    [`Khi U = 3 V thì cường độ dòng điện qua đèn là ${so(T[1][1]*1000)} mA.`,`Khi U = 3 V thì cường độ dòng điện qua đèn là ${so(T[1][1]*100)} mA.`,`${so(T[1][1])} A = ${so(T[1][1]*1000)} mA.`],
    ['Đèn sáng mạnh nhất ở lần đo có U = 6 V.','Đèn sáng mạnh nhất ở lần đo có U = 1,5 V.','Dòng điện lớn nhất thì đèn sáng nhất.'],
    ['Để đo các giá trị trên, ampe kế phải mắc nối tiếp với đèn.','Để đo các giá trị trên, vôn kế phải mắc nối tiếp với đèn.','Vôn kế mắc song song với đèn.']]}}],
  tnd2:['TH',()=>({d:`Cho sơ đồ mạch điện dùng trong bài thực hành như hình vẽ.${hinhMD([['nguon'],['kd','K']],[['A'],['den','Đ']],{V:[1]})}`,i:[
    ['Ampe kế đo cường độ dòng điện qua đèn.','Ampe kế đo hiệu điện thế giữa hai đầu đèn.','Ampe kế mắc nối tiếp với đèn.'],
    ['Nếu đổi chỗ ampe kế sang bên kia của đèn thì số chỉ không đổi.','Nếu đổi chỗ ampe kế sang bên kia của đèn thì số chỉ giảm.','Cường độ dòng điện trong mạch nối tiếp như nhau tại mọi vị trí.'],
    ['Chốt dương của ampe kế phải nối về phía cực dương của nguồn.','Chốt dương của ampe kế có thể nối về phía nào cũng được.','Nối ngược thì kim quay ngược.'],
    ['Trước khi thay đổi cách mắc mạch phải mở công tắc.','Có thể thay đổi cách mắc mạch khi công tắc đang đóng.','Đảm bảo an toàn cho người và dụng cụ.']]})],
  tnd3:['VD',r=>{const [a,b,c]=r.pick([[.24,.25,.26],[.31,.3,.32],[.4,.41,.42],[.19,.2,.21]]),t=lam((a+b+c)/3,2);return{d:`Dùng ampe kế có độ chia nhỏ nhất 0,01 A đo cường độ dòng điện qua một đèn ba lần, được ${so(a)} A; ${so(b)} A; ${so(c)} A.`,i:[
    [`Giá trị trung bình của ba lần đo là ${so(t)} A.`,`Giá trị trung bình của ba lần đo là ${so(lam(t*3,2))} A.`,`(${so(a)} + ${so(b)} + ${so(c)})/3 = ${so(t)} A.`],
    ['Các kết quả đo được ghi phù hợp với độ chia nhỏ nhất.','Các kết quả đo phải ghi đến ba chữ số ở phần thập phân.','ĐCNN 0,01 A nên ghi đến hàng phần trăm.'],
    ['Các lần đo khác nhau một chút là do sai số khi đo.','Các lần đo khác nhau chứng tỏ ampe kế bị hỏng.','Sai số do cách đọc, do nguồn, do tiếp xúc.'],
    [`Giá trị trung bình đó bằng ${so(t*1000)} mA.`,`Giá trị trung bình đó bằng ${so(t*100)} mA.`,`${so(t)} A = ${so(t*1000)} mA.`]]}}]
});
DEM(25,'tndem','TH','thực hành với mạch điện',[
  ['Ampe kế đo cường độ dòng điện, vôn kế đo hiệu điện thế.','Ampe kế đo hiệu điện thế, vôn kế đo cường độ dòng điện.','Tên dụng cụ gắn với đơn vị ampe, vôn.'],
  ['Kiểm tra kim chỉ đúng vạch 0 trước khi đo.','Kim lệch khỏi vạch 0 trước khi đo thì không cần chỉnh.','Để tránh sai số.'],
  ['Không để dòng điện vượt quá giới hạn đo của ampe kế.','Ampe kế đo được mọi giá trị của dòng điện.','Vượt giới hạn đo thì dụng cụ hỏng.'],
  ['Vôn kế có thể mắc trực tiếp vào hai cực của pin để đo hiệu điện thế của pin.','Ampe kế có thể mắc trực tiếp vào hai cực của pin để đo dòng điện.','Mắc ampe kế trực tiếp vào pin sẽ làm hỏng ampe kế.'],
  ['Đọc số chỉ khi kim đã đứng yên.','Đọc số chỉ khi kim đang dao động mạnh.','Để kết quả chính xác.'],
  ['Mở công tắc sau mỗi lần đo để đèn và pin không bị nóng.','Đóng công tắc suốt buổi thực hành để đèn luôn sáng.','Tránh hao pin, hỏng dụng cụ.']]);
TA(25,{
  tnt1:['VD',r=>{const U=r.pick([3,6]);return{d:`Cho nguồn điện ${U} V, công tắc, bóng đèn ghi ${U} V, ampe kế, vôn kế và dây nối.`,p:[
    ['Vẽ sơ đồ mạch điện để đo cường độ dòng điện qua đèn và hiệu điện thế giữa hai đầu đèn (công tắc đóng).',[['Ampe kế nối tiếp với đèn, đúng kí hiệu',.25],[`Vôn kế song song với đèn, mạch kín${hinhMD([['nguon'],['kd','K']],[['A'],['den','Đ']],{V:[1]})}`,.25]]],
    ['Nêu các bước tiến hành đo.',[['Mắc mạch theo sơ đồ khi công tắc mở, kiểm tra các chốt dương, âm',.25],['Đóng công tắc, đọc và ghi số chỉ ampe kế, vôn kế; lặp lại vài lần rồi lấy trung bình',.25]]]]}}],
  tnt2:['VD',r=>{const [a,b,c]=r.pick([[.24,.25,.26],[.31,.3,.32],[.4,.41,.42],[.19,.2,.21],[.34,.35,.36]]),t=lam((a+b+c)/3,2);return{d:`Một học sinh đo cường độ dòng điện qua đèn ba lần được ${so(a)} A; ${so(b)} A; ${so(c)} A.`,p:[
    ['Tính giá trị trung bình và đổi ra miliampe.',[[`I = (${so(a)} + ${so(b)} + ${so(c)})/3 = ${so(t)} A`,.25],[`${so(t)} A = ${so(t*1000)} mA`,.25]]],
    ['Nêu hai nguyên nhân làm các lần đo khác nhau.',[['Đọc số chỉ chưa chính xác (nhìn nghiêng, kim còn dao động)',.25],['Các chỗ nối tiếp xúc chưa tốt, pin yếu dần hoặc đèn nóng lên',.25]]]]}}]
});
}
