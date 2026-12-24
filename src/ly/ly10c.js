/* ================================================================
   Vật lí 10 – Chương III. Động lực học (Bài 13 – 20, SGK Kết nối tri thức)
   ================================================================ */
const F1_=LF+sub(1),F2_=LF+sub(2),F3_=LF+sub(3),Fms=LF+sub('ms'),TG_=I('T');
/* ---------------- Bài 13. Tổng hợp và phân tích lực. Cân bằng lực ---------------- */
LT(13,'th','NB','tổng hợp lực, phân tích lực',[
  ['Tổng hợp lực là thay thế các lực tác dụng đồng thời vào một vật bằng một lực có tác dụng giống hệt các lực ấy.','Tổng hợp lực là thay thế một lực bằng hai lực thành phần có tác dụng giống hệt lực đó.','Thay một lực bằng hai lực thành phần là phân tích lực.'],
  ['Lực là đại lượng vectơ, có điểm đặt, phương, chiều và độ lớn.','Lực là đại lượng vô hướng, chỉ có độ lớn.','Tác dụng của lực phụ thuộc cả vào hướng của lực.'],
  ['Hợp lực của hai lực đồng quy được xác định bằng quy tắc hình bình hành.','Hợp lực của hai lực đồng quy luôn có độ lớn bằng tổng độ lớn hai lực.','Chỉ khi hai lực cùng chiều thì hợp lực mới bằng tổng độ lớn.'],
  ['Hai lực cùng phương, cùng chiều có hợp lực với độ lớn bằng tổng độ lớn hai lực.','Hai lực cùng phương, ngược chiều có hợp lực với độ lớn bằng tổng độ lớn hai lực.','Hai lực ngược chiều có hợp lực bằng hiệu độ lớn hai lực.'],
  ['Vật chịu tác dụng của các lực cân bằng thì hợp lực tác dụng lên vật bằng 0.','Vật chịu tác dụng của các lực cân bằng thì không có lực nào tác dụng lên vật.','Các lực vẫn tồn tại nhưng triệt tiêu tác dụng của nhau.'],
  ['Phân tích lực là phép làm ngược lại với tổng hợp lực.','Phân tích lực và tổng hợp lực là cùng một phép làm.','Hai phép làm này ngược nhau, cùng tuân theo quy tắc hình bình hành.']]);
LT(13,'cb','TH','cân bằng lực và hợp lực',[
  ['Hai lực cân bằng có cùng giá, cùng độ lớn, ngược chiều và cùng đặt vào một vật.','Hai lực cân bằng có cùng giá, cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau.','Hai lực đặt vào hai vật khác nhau không cân bằng nhau.'],
  ['Độ lớn hợp lực của hai lực F₁, F₂ nằm trong khoảng từ |F₁ − F₂| đến F₁ + F₂.','Độ lớn hợp lực của hai lực F₁, F₂ luôn lớn hơn mỗi lực thành phần.','Hợp lực có thể nhỏ hơn cả hai lực thành phần.'],
  ['Hai lực vuông góc có hợp lực tính theo F² = F₁² + F₂².','Hai lực vuông góc có hợp lực tính theo F = F₁ + F₂.','Dùng định lí Pythagore trong hình chữ nhật lực.'],
  ['Góc giữa hai lực tăng từ 0° đến 180° thì độ lớn hợp lực giảm dần.','Góc giữa hai lực tăng từ 0° đến 180° thì độ lớn hợp lực tăng dần.','F² = F₁² + F₂² + 2F₁F₂cosα, cosα giảm khi α tăng từ 0° đến 180°.'],
  ['Vật đứng yên trên mặt bàn nằm ngang có trọng lực cân bằng với lực đỡ của mặt bàn.','Vật đứng yên trên mặt bàn nằm ngang chỉ chịu tác dụng của trọng lực.','Nếu chỉ có trọng lực thì vật phải rơi xuống.'],
  ['Khi ba lực cân bằng, hợp lực của hai lực bất kì cân bằng với lực thứ ba.','Khi ba lực cân bằng, tổng độ lớn của hai lực bất kì luôn bằng độ lớn lực thứ ba.','Hợp lực (tổng vectơ) mới cân bằng với lực thứ ba.']]);
HD(13,{
  cbang:['NB','Hai lực cân bằng là hai lực','cùng đặt vào một vật, cùng giá, ngược chiều, cùng độ lớn.',['đặt vào hai vật, cùng giá, ngược chiều, cùng độ lớn.','cùng đặt vào một vật, cùng giá, cùng chiều, cùng độ lớn.','cùng đặt vào một vật, có giá song song, cùng độ lớn.'],'Đó là đặc điểm của hai lực cân bằng.'],
  ctg:['TH',`Hai lực ${F1_}, ${F2_} đồng quy, hợp với nhau góc α. Độ lớn hợp lực được tính bằng`,`${LF}${sup(2)} = ${F1_}${sup(2)} + ${F2_}${sup(2)} + 2${F1_}${F2_}cosα.`,[`${LF}${sup(2)} = ${F1_}${sup(2)} + ${F2_}${sup(2)} ${MINUS} 2${F1_}${F2_}cosα.`,`${LF} = ${F1_} + ${F2_} + 2${F1_}${F2_}cosα.`,`${LF}${sup(2)} = ${F1_}${sup(2)} + ${F2_}${sup(2)} + ${F1_}${F2_}cosα.`],'Suy ra từ quy tắc hình bình hành và định lí cosin.'],
  nghieng:['TH','Vật đặt trên mặt phẳng nghiêng, trọng lực thường được phân tích thành hai thành phần','song song và vuông góc với mặt phẳng nghiêng.',['nằm ngang và thẳng đứng.','cùng song song với mặt phẳng nghiêng.','cùng vuông góc với mặt phẳng nghiêng.'],'Mỗi thành phần gây ra một tác dụng: kéo vật trượt xuống và ép vật vào mặt phẳng nghiêng.'],
  ng:['TH','Hai người cùng đẩy một chiếc xe theo cùng một hướng thì dễ hơn đẩy theo hai hướng vuông góc vì','hợp lực khi hai lực cùng hướng lớn hơn.',['hợp lực khi hai lực vuông góc bằng 0.','trọng lượng của xe giảm đi.','lực của mỗi người tăng lên.'],'Cùng hướng: F = F₁ + F₂, lớn hơn √(F₁² + F₂²).']
});
const VG13=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[15,20,25],[30,40,50],[60,80,100],[7,24,25]];
BT(13,{
  cung:['NB',r=>{const a=r.pick([10,15,20,25,30,40,50]),b=r.pick([5,8,12,16,18,35].filter(x=>x!==a)),x=r.pick([1,-1]);return{d:`Một vật chịu tác dụng của hai lực cùng phương, ${x>0?'cùng chiều':'ngược chiều'} có độ lớn ${a} N và ${b} N.`,h:'độ lớn hợp lực tác dụng lên vật',a:Math.abs(a+x*b),u:'N',w:[Math.abs(a-x*b),a,b],s:`${x>0?`Cùng chiều: F = ${a} + ${b}`:`Ngược chiều: F = |${a} − ${b}|`} = ${Math.abs(a+x*b)} N.`}}],
  vg:['TH',r=>{const [a,b,c]=r.pick(VG13);return{d:`Hai lực có độ lớn ${a} N và ${b} N cùng tác dụng vào một điểm, có phương vuông góc với nhau.${hinhLuc([[0,64,'F₁'],[90,48,'F₂']])}`,h:'độ lớn hợp lực',a:c,u:'N',w:[a+b,Math.abs(a-b),a*b/10],s:`F = √(${a}² + ${b}²) = ${c} N.`}}],
  tim:['TH',r=>{const [a,b,c]=r.pick(VG13);return{d:`Hợp lực của hai lực vuông góc có độ lớn ${c} N. Một trong hai lực có độ lớn ${a} N.`,h:'độ lớn của lực còn lại',a:b,u:'N',w:[c-a,c+a,c],s:`F₂ = √(${c}² − ${a}²) = ${b} N.`}}],
  g120:['VD',r=>{const F=r.pick([10,20,30,40,50,60,100]);return{d:`Hai lực có cùng độ lớn ${F} N, đồng quy và hợp với nhau góc 120°.`,h:'độ lớn hợp lực',a:F,u:'N',w:[2*F,F/2,F*1.73],s:`F² = ${F}² + ${F}² + 2·${F}·${F}·cos120° = ${F}² nên F = ${F} N.`}}],
  g60:['VD',r=>{const [a,b,c]=r.pick([[3,5,7],[5,3,7],[6,10,14],[7,8,13],[8,7,13],[30,50,70],[15,9,21],[16,14,26]]);return{d:`Hai lực đồng quy có độ lớn ${a} N và ${b} N, hợp với nhau góc 60°.`,h:'độ lớn hợp lực',a:c,u:'N',w:[a+b,Math.abs(a-b),c/2],s:`F = √(${a}² + ${b}² + 2·${a}·${b}·cos60°) = ${c} N.`,k:()=>a*a+b*b+a*b===c*c}}],
  ba:['VD',r=>{const [a,b,c]=r.pick(VG13);return{d:`Một vật đứng yên dưới tác dụng của ba lực đồng quy. Hai lực vuông góc với nhau có độ lớn ${a} N và ${b} N.`,h:'độ lớn của lực thứ ba',a:c,u:'N',w:[a+b,Math.abs(a-b),c/2],s:`Lực thứ ba cân bằng với hợp lực của hai lực đã cho: F₃ = √(${a}² + ${b}²) = ${c} N.`}}],
  pt:['TH',r=>{const [F,a]=r.pick(tich([10,20,40,50,60,100,200],[30,60])),x=r.pick([0,1]);/* 0: thành phần theo phương ngang với góc 60; 1: theo phương thẳng đứng với góc 30 */const g=x?30:60;return{d:`Một người kéo vali bằng lực ${F} N theo phương hợp với phương ngang góc ${g}°.${hinhLuc([[g,62,'F']],{nen:1,goc:[0,g,g+'°']})}`,h:`độ lớn thành phần của lực kéo theo phương ${x?'thẳng đứng':'nằm ngang'}`,a:F/2,u:'N',w:[F*.866,F,F/4],s:`${x?`F·sin30° = ${F}·0,5`:`F·cos60° = ${F}·0,5`} = ${F/2} N.`}}],
  treo:['VDC',r=>{const [P,a]=r.pick(tich([10,20,30,40,50,60],[60]));return{d:`Một vật có trọng lượng ${P} N được treo vào điểm giữa của một sợi dây nhẹ. Hai nửa dây hợp với nhau góc 120°, vật nằm cân bằng.`,h:'độ lớn lực căng của mỗi nửa dây',a:P,u:'N',w:[P/2,2*P,P*1.73],s:`Hợp lực của hai lực căng cân bằng với trọng lực: 2Tcos60° = P nên T = P = ${P} N.`}}]
});
NX(13,{
  kh:['TH',r=>{const [a,b]=r.pick([[6,8],[5,12],[4,9],[10,7],[15,6],[3,8]]),lo=Math.abs(a-b),hi=a+b;return{q:`Hai lực đồng quy có độ lớn ${a} N và ${b} N. Độ lớn hợp lực của chúng <b>không thể</b> là`,a:`${hi+r.pick([1,2,3])} N.`,w:r.shuffle([lo,hi,Math.round((lo+hi)/2),lo+1]).slice(0,3).map(x=>`${x} N.`),s:`|F₁ − F₂| ≤ F ≤ F₁ + F₂ nên ${lo} N ≤ F ≤ ${hi} N.`}}],
  huong:['NB',r=>{const [a,b]=r.pick([[20,12],[30,18],[25,40],[15,28]]);return{q:`Hai bạn kéo một chiếc hộp về hai phía ngược nhau: bạn thứ nhất kéo sang trái với lực ${a} N, bạn thứ hai kéo sang phải với lực ${b} N. Hợp lực của hai lực kéo`,a:`hướng sang ${a>b?'trái':'phải'}, độ lớn ${Math.abs(a-b)} N.`,w:[`hướng sang ${a>b?'phải':'trái'}, độ lớn ${Math.abs(a-b)} N.`,`hướng sang ${a>b?'trái':'phải'}, độ lớn ${a+b} N.`,`hướng sang ${a>b?'phải':'trái'}, độ lớn ${a+b} N.`],s:`Hợp lực cùng chiều với lực lớn hơn, độ lớn |${a} − ${b}| = ${Math.abs(a-b)} N.`}}]
});
DB(13,{
  d1:['TH',r=>{const [a,b,c]=r.pick(VG13);return{d:`Hai lực ${F1_} = ${a} N và ${F2_} = ${b} N cùng đặt vào một vật, có phương vuông góc với nhau.`,i:[
    [`Độ lớn hợp lực là ${c} N.`,`Độ lớn hợp lực là ${a+b} N.`,`√(${a}² + ${b}²) = ${c} N.`],
    ['Hợp lực có phương trùng với đường chéo của hình chữ nhật dựng trên hai lực.','Hợp lực có phương trùng với phương của lực lớn hơn.','Theo quy tắc hình bình hành.'],
    [`Nếu hai lực cùng chiều thì hợp lực là ${a+b} N.`,`Nếu hai lực cùng chiều thì hợp lực là ${c} N.`,`Cùng chiều: ${a} + ${b} = ${a+b} N.`],
    [`Muốn vật cân bằng cần thêm một lực có độ lớn ${c} N ngược chiều hợp lực.`,`Muốn vật cân bằng cần thêm một lực có độ lớn ${c} N cùng chiều hợp lực.`,'Lực thứ ba phải cân bằng với hợp lực của hai lực kia.']]}}],
  d2:['VD',r=>{const P=r.pick([20,30,40,60]);return{d:`Một bóng đèn có trọng lượng ${P} N được treo cân bằng bởi hai dây nhẹ như nhau, hai dây hợp với nhau góc 120°.`,i:[
    ['Hợp lực tác dụng lên bóng đèn bằng 0.',`Hợp lực tác dụng lên bóng đèn bằng ${P} N.`,'Đèn nằm cân bằng.'],
    [`Hợp lực của hai lực căng dây có độ lớn ${P} N.`,`Hợp lực của hai lực căng dây có độ lớn ${P/2} N.`,'Hợp lực của hai lực căng cân bằng với trọng lực.'],
    [`Lực căng của mỗi dây là ${P} N.`,`Lực căng của mỗi dây là ${P/2} N.`,'2Tcos60° = P nên T = P.'],
    ['Nếu góc giữa hai dây giảm thì lực căng của mỗi dây giảm.','Nếu góc giữa hai dây giảm thì lực căng của mỗi dây tăng.','T = P/(2cos(α/2)): α giảm thì cos(α/2) tăng, T giảm.']]}}]
});
TA(13,{
  t1:['TH',r=>{const [a,b,c]=r.pick(VG13);return{d:`Hai lực đồng quy ${F1_} = ${a} N và ${F2_} = ${b} N.`,p:[
    ['Tính độ lớn hợp lực khi hai lực cùng chiều và khi hai lực ngược chiều.',[[`Cùng chiều: F = ${a} + ${b} = ${a+b} N`,.25],[`Ngược chiều: F = |${a} − ${b}| = ${Math.abs(a-b)} N`,.25]]],
    ['Tính độ lớn hợp lực khi hai lực vuông góc.',[['F = √(F₁² + F₂²)',.25],[`F = √(${a}² + ${b}²) = ${c} N`,.25]]]]}}],
  t2:['VD',r=>{const P=r.pick([20,30,40,50,60]);return{d:`Một vật có trọng lượng ${P} N treo ở đầu sợi dây. Dùng lực ${LF} nằm ngang kéo vật sang một bên cho đến khi dây hợp với phương thẳng đứng góc 45° thì vật nằm cân bằng.`,p:[
    ['Nêu các lực tác dụng lên vật và điều kiện cân bằng.',[['Vật chịu trọng lực, lực căng dây và lực kéo F',.25],['Hợp lực của ba lực bằng 0',.25]]],
    ['Tính độ lớn lực kéo và lực căng dây (làm tròn đến hàng phần mười).',[[`F = P·tan45° = ${P} N`,.25],[`T = P/cos45° ≈ ${so(lam(P*Math.SQRT2,1))} N`,.25]]]]}}]
});

/* ---------------- Bài 14. Định luật 1 Newton ---------------- */
LT(14,'dl','NB','định luật 1 Newton',[
  ['Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang đứng yên sẽ tiếp tục đứng yên.','Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang chuyển động sẽ dừng lại ngay.','Vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều.'],
  ['Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều.','Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang chuyển động sẽ chuyển động nhanh dần.','Hợp lực bằng 0 thì vận tốc không đổi.'],
  ['Lực không phải là nguyên nhân duy trì chuyển động của vật.','Lực là nguyên nhân duy trì chuyển động của vật.','Lực là nguyên nhân làm thay đổi chuyển động.'],
  ['Định luật 1 Newton còn gọi là định luật quán tính.','Định luật 1 Newton còn gọi là định luật vạn vật hấp dẫn.','Chuyển động thẳng đều khi không có lực tác dụng gọi là chuyển động theo quán tính.'],
  ['Quán tính là tính chất bảo toàn trạng thái đứng yên hay chuyển động của vật.','Quán tính là lực giữ cho vật đứng yên hay chuyển động.','Quán tính là tính chất của vật, không phải là lực.'],
  ['Vật có khối lượng càng lớn thì quán tính càng lớn.','Vật có khối lượng càng lớn thì quán tính càng nhỏ.','Khối lượng là đại lượng đặc trưng cho mức quán tính.']]);
LT(14,'qt','TH','các hiện tượng do quán tính',[
  ['Khi xe buýt đang chạy phanh gấp, hành khách ngả người về phía trước.','Khi xe buýt đang chạy phanh gấp, hành khách ngả người về phía sau.','Phần thân trên có xu hướng tiếp tục chuyển động về phía trước.'],
  ['Khi xe đột ngột rẽ trái, hành khách bị nghiêng về bên phải.','Khi xe đột ngột rẽ trái, hành khách bị nghiêng về bên trái.','Người có xu hướng giữ nguyên hướng chuyển động cũ.'],
  ['Dây an toàn giữ người không bị lao về phía trước khi xe dừng đột ngột.','Dây an toàn làm mất quán tính của người ngồi trên xe.','Quán tính không mất đi; dây tạo lực giữ người lại.'],
  ['Khi rũ mạnh quần áo, bụi rời ra do quán tính.','Khi rũ mạnh quần áo, bụi rời ra vì bụi không có quán tính.','Áo dừng đột ngột còn bụi vẫn tiếp tục chuyển động.'],
  ['Tàu thuỷ khối lượng lớn cần thời gian dài để dừng lại sau khi tắt máy.','Tàu thuỷ khối lượng lớn dừng lại ngay sau khi tắt máy.','Khối lượng lớn, quán tính lớn nên vận tốc khó thay đổi.'],
  ['Khi xe đột ngột tăng tốc, người ngồi trên xe bị ngả về phía sau.','Khi xe đột ngột tăng tốc, người ngồi trên xe bị ngả về phía trước.','Người có xu hướng giữ vận tốc cũ nhỏ hơn vận tốc xe.']]);
HD(14,{
  gali:['NB','Vật chuyển động thẳng đều trên mặt phẳng nằm ngang có ma sát là do','lực kéo cân bằng với lực ma sát.',['lực kéo lớn hơn lực ma sát.','lực kéo nhỏ hơn lực ma sát.','không có lực nào tác dụng lên vật.'],'Chuyển động thẳng đều nên hợp lực bằng 0.'],
  bua:['TH','Khi cán búa bị lỏng, người ta gõ mạnh đuôi cán xuống nền cứng để đầu búa ngập chặt vào cán. Cách làm này dựa vào','quán tính của đầu búa.',['trọng lượng của cán búa.','lực ma sát giữa cán búa và nền.','tính đàn hồi của nền cứng.'],'Cán dừng đột ngột, đầu búa tiếp tục chuyển động xuống nên ngập chặt vào cán.'],
  bong:['TH','Một vật đang chuyển động thẳng với tốc độ 3 m/s. Nếu bỗng nhiên các lực tác dụng lên vật mất đi thì vật','tiếp tục chuyển động thẳng với tốc độ 3 m/s.',['dừng lại ngay.','chuyển động chậm dần rồi dừng lại.','đổi hướng chuyển động.'],'Theo định luật 1 Newton, không có lực tác dụng thì vận tốc không đổi.'],
  khoiluong:['NB','Đại lượng đặc trưng cho mức quán tính của một vật là','khối lượng.',['trọng lượng.','vận tốc.','lực tác dụng lên vật.','thể tích.'],'Khối lượng càng lớn thì mức quán tính càng lớn.'],
  coc:['TH','Đặt cốc nước lên tờ giấy trên bàn rồi giật thật nhanh tờ giấy theo phương ngang. Cốc nước gần như đứng yên vì','cốc có quán tính nên chưa kịp thay đổi vận tốc.',['giữa cốc và giấy không có lực ma sát.','trọng lực của cốc bằng 0.','tờ giấy không tác dụng lực lên cốc.'],'Lực ma sát tác dụng trong thời gian rất ngắn nên vận tốc của cốc thay đổi không đáng kể.']
});
BT(14,{
  keo:['NB',r=>{const F=r.pick([15,20,25,40,60,80,120,150]);return{d:`Một thùng hàng được kéo trượt thẳng đều trên sàn nằm ngang bằng lực ${F} N theo phương ngang.`,h:'độ lớn lực ma sát tác dụng lên thùng hàng',a:F,u:'N',w:[F/2,2*F,1.5*F],s:`Thùng chuyển động thẳng đều nên hợp lực bằng 0: lực ma sát cân bằng với lực kéo, bằng ${F} N.`}}],
  treo:['NB',r=>{const m=r.pick([.2,.5,1,1.5,2,3,5]);return{d:`Một vật khối lượng ${so(m)} kg được treo đứng yên ở đầu một sợi dây. ${GT}`,h:'độ lớn lực căng dây tác dụng lên vật',a:10*m,u:'N',w:[m,20*m,5*m],s:`Vật đứng yên nên lực căng cân bằng với trọng lực: T = mg = ${so(m)}·10 = ${so(10*m)} N.`}}],
  bl:['TH',r=>{const [a,b]=r.pick([[50,30],[80,45],[60,20],[100,65],[120,70],[40,15]]);return{d:`Một vật chuyển động thẳng đều dưới tác dụng của ba lực nằm ngang. Lực thứ nhất ${a} N hướng sang phải, lực thứ hai ${b} N hướng sang trái.`,h:'độ lớn của lực thứ ba',a:a-b,u:'N',w:[a+b,a,b],s:`Hợp lực bằng 0 nên lực thứ ba hướng sang trái, độ lớn ${a} − ${b} = ${a-b} N.`}}],
  qd:['TH',r=>{const v=r.pick([2,3,4,5,6,8,12,15]),t=r.pick([5,8,10,20,30]);return{d:`Một vật đang chuyển động với tốc độ ${v} ${MS} trên mặt phẳng nằm ngang rất nhẵn, hợp lực tác dụng lên vật bằng 0.`,h:`quãng đường vật đi được trong ${t} s tiếp theo`,a:v*t,u:'m',w:[v*t/2,2*v*t,v+t],s:`Hợp lực bằng 0 nên vật chuyển động thẳng đều: s = ${v}·${t} = ${v*t} m.`}}],
  dg:['VD',r=>{const [a,b,c]=r.pick(VG13);return{d:`Một vật chuyển động thẳng đều dưới tác dụng của ba lực đồng quy. Hai lực vuông góc với nhau có độ lớn ${a} N và ${b} N.`,h:'độ lớn của lực thứ ba',a:c,u:'N',w:[a+b,Math.abs(a-b),c*1.5],s:`Hợp lực bằng 0: F₃ = √(${a}² + ${b}²) = ${c} N.`}}],
  xe:['VD',r=>{const [k,P]=r.pick(tich([.02,.03,.04,.05,.06,.08],[8000,10000,12000,15000,20000])),x=k*P;return{d:`Một ô tô có trọng lượng ${so(P)} N chạy thẳng đều trên đường nằm ngang. Tổng các lực cản bằng ${so(k)} lần trọng lượng của xe.`,h:'độ lớn lực kéo của động cơ',a:x,u:'N',w:[P,x/2,x*10],s:`Xe chạy thẳng đều nên lực kéo cân bằng lực cản: F = ${so(k)}·${so(P)} = ${so(x)} N.`}}]
});
NX(14,{
  nga:['TH',r=>{const L=[['phanh gấp','ngả về phía trước.'],['tăng tốc đột ngột','ngả về phía sau.'],['rẽ gấp sang trái','nghiêng về bên phải.'],['rẽ gấp sang phải','nghiêng về bên trái.']],x=r.pick(L);return{q:`Ô tô đang chạy thẳng đều thì ${x[0]}. So với xe, người ngồi trên xe bị`,a:x[1],w:L.filter(y=>y!==x).map(y=>y[1]),s:'Do quán tính, người có xu hướng giữ nguyên vận tốc cũ cả về hướng và độ lớn.'}}],
  hl:['TH',r=>{const T=['Vật đứng yên trên mặt bàn.','Xe chạy thẳng với tốc độ không đổi.','Thang máy đi lên đều.','Người nhảy dù rơi thẳng với tốc độ không đổi.'],S=['Viên bi rơi tự do.','Xe chạy đều trên đường vòng tròn.','Xe đang hãm phanh.','Quả bóng bị ném xiên đang bay.','Xe đang tăng tốc khi rời bến.'],k=r.pick([0,1]),[A,B]=k?[T,S]:[S,T];return{q:`Trường hợp nào sau đây hợp lực tác dụng lên vật <b>${k?'bằng 0':'khác 0'}</b>?`,a:r.pick(A),w:r.shuffle(B),s:'Hợp lực bằng 0 khi vận tốc của vật không đổi cả về hướng và độ lớn.'}}]
});
DEM(14,'dem','TH','định luật 1 Newton và quán tính',[
  ['Mọi vật đều có quán tính.','Chỉ những vật đang chuyển động mới có quán tính.','Quán tính là tính chất của mọi vật.'],
  ['Vật đứng yên có thể đang chịu tác dụng của nhiều lực.','Vật đứng yên thì không chịu tác dụng của lực nào.','Vật đứng yên khi các lực cân bằng.'],
  ['Xe tải chở đầy hàng khó dừng hơn xe tải không chở hàng.','Xe tải chở đầy hàng dễ dừng hơn xe tải không chở hàng.','Khối lượng lớn hơn, quán tính lớn hơn.'],
  ['Vật có vận tốc thay đổi thì đang chịu hợp lực khác 0 tác dụng.','Hợp lực bằng 0 vẫn có thể làm vận tốc của vật thay đổi.','Hợp lực bằng 0 thì vận tốc không đổi.'],
  ['Vận động viên chạy tới đích không thể dừng lại ngay do quán tính.','Vận động viên chạy tới đích có thể dừng lại ngay vì hết lực đẩy.','Cơ thể có xu hướng giữ nguyên vận tốc.'],
  ['Khi ngừng đạp, xe đạp vẫn đi thêm một đoạn do quán tính.','Khi ngừng đạp, xe đạp đi thêm một đoạn do lực đạp vẫn còn.','Không còn lực đạp, xe tiếp tục chuyển động do quán tính rồi chậm dần do lực cản.']]);
DB(14,{
  d1:['TH',r=>{const v=r.pick([36,45,54,60]);return{d:`Một xe buýt đang chạy thẳng đều với tốc độ ${v} km/h thì phanh gấp. Một hành khách đang đứng trên xe.`,i:[
    ['Khi xe chạy thẳng đều, hợp lực tác dụng lên xe bằng 0.','Khi xe chạy thẳng đều, hợp lực tác dụng lên xe cùng chiều chuyển động.','Vận tốc không đổi nên hợp lực bằng 0.'],
    ['Khi xe phanh gấp, hành khách ngả về phía trước.','Khi xe phanh gấp, hành khách ngả về phía sau.','Phần thân trên tiếp tục chuyển động theo quán tính.'],
    ['Hiện tượng trên là do hành khách có quán tính.','Hiện tượng trên là do có lực quán tính của xe đẩy hành khách về phía trước.','Không có vật nào đẩy người về phía trước; người chỉ giữ vận tốc cũ.'],
    ['Hành khách nên nắm tay vịn để có lực giữ người khi xe thay đổi vận tốc.','Hành khách nắm tay vịn để làm mất quán tính của mình.','Quán tính không mất đi, tay vịn tạo lực làm thay đổi vận tốc của người.']]}}],
  d2:['VD',r=>{const m=r.pick([20,30,40,50]),F=r.pick([60,80,100,120]);return{d:`Một thùng hàng khối lượng ${m} kg được đẩy trượt thẳng đều trên sàn nằm ngang bằng lực ${F} N theo phương ngang. Lấy ${G_} = 10 m/s².`,i:[
    ['Hợp lực tác dụng lên thùng hàng bằng 0.',`Hợp lực tác dụng lên thùng hàng bằng ${F} N.`,'Thùng chuyển động thẳng đều.'],
    [`Lực ma sát tác dụng lên thùng có độ lớn ${F} N.`,`Lực ma sát tác dụng lên thùng có độ lớn nhỏ hơn ${F} N.`,'Lực ma sát cân bằng với lực đẩy.'],
    [`Lực nâng của sàn lên thùng có độ lớn ${so(10*m)} N.`,`Lực nâng của sàn lên thùng có độ lớn ${so(m)} N.`,`N = P = ${m}·10 = ${so(10*m)} N.`],
    ['Nếu ngừng đẩy, thùng chuyển động chậm dần rồi dừng do có lực ma sát.','Nếu ngừng đẩy, thùng tiếp tục chuyển động thẳng đều mãi.','Khi ngừng đẩy, hợp lực bằng lực ma sát, khác 0.']]}}]
});
TA(14,{
  t1:['TH',r=>{const x=r.pick([['Vì sao khi xe đang chạy nhanh mà phanh gấp thì người ngồi trên xe bị lao về phía trước?','Khi xe phanh, vận tốc xe giảm đột ngột','Do quán tính, người vẫn giữ vận tốc cũ nên lao về phía trước so với xe'],['Vì sao rũ mạnh chiếc áo mưa thì các giọt nước văng ra?','Khi rũ, áo chuyển động rồi dừng đột ngột','Do quán tính, các giọt nước tiếp tục chuyển động nên rời khỏi áo'],['Vì sao bút bi tắc mực, vẩy mạnh thì mực lại chảy ra?','Khi vẩy, bút chuyển động nhanh rồi dừng đột ngột','Do quán tính, mực trong ống tiếp tục chuyển động về phía đầu bút']]);return{d:'Trả lời các câu hỏi sau.',p:[
    ['Phát biểu định luật 1 Newton.',[['Nếu vật không chịu lực nào hoặc chịu các lực có hợp lực bằng 0',.25],['thì vật đang đứng yên tiếp tục đứng yên, đang chuyển động tiếp tục chuyển động thẳng đều',.25]]],
    [x[0],[[x[1],.25],[x[2],.25]]]]}}],
  t2:['VD',r=>{const m=r.pick([2,3,4,5,6]);return{d:`Một vật khối lượng ${m} kg đặt trên sàn nằm ngang, được kéo trượt thẳng đều bằng lực ${3*m} N theo phương ngang. Lấy ${G_} = 10 m/s².`,p:[
    ['Kể tên các lực tác dụng lên vật và nêu các cặp lực cân bằng.',[['Trọng lực và lực nâng của sàn cân bằng nhau',.25],['Lực kéo và lực ma sát cân bằng nhau',.25]]],
    ['Tính độ lớn lực nâng của sàn và lực ma sát.',[[`N = P = ${m}·10 = ${10*m} N`,.25],[`Lực ma sát bằng lực kéo: ${3*m} N`,.25]]]]}}]
});

/* ---------------- Bài 15. Định luật 2 Newton ---------------- */
LT(15,'dl','NB','định luật 2 Newton',[
  ['Gia tốc của vật cùng hướng với hợp lực tác dụng lên vật.','Gia tốc của vật luôn cùng hướng với vận tốc của vật.','Khi vật chậm dần, gia tốc ngược hướng vận tốc nhưng vẫn cùng hướng hợp lực.'],
  ['Độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực tác dụng lên vật.','Độ lớn gia tốc tỉ lệ nghịch với độ lớn hợp lực tác dụng lên vật.','a = F/m.'],
  ['Độ lớn gia tốc tỉ lệ nghịch với khối lượng của vật.','Độ lớn gia tốc tỉ lệ thuận với khối lượng của vật.','a = F/m.'],
  ['Đơn vị của lực trong hệ SI là niutơn, 1 N = 1 kg·m/s².','Đơn vị của lực trong hệ SI là kilôgam.','Kilôgam là đơn vị khối lượng.'],
  ['Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.','Trọng lượng là đại lượng đặc trưng cho mức quán tính của vật.','Khối lượng lớn thì khó thay đổi vận tốc.'],
  ['Khối lượng là đại lượng vô hướng, dương và không đổi đối với mỗi vật.','Khối lượng là đại lượng vectơ, thay đổi theo vị trí của vật.','Đại lượng vectơ, thay đổi theo vị trí là trọng lực.']]);
LT(15,'vd','TH','mối liên hệ giữa lực, khối lượng và gia tốc',[
  ['Cùng một lực tác dụng, vật có khối lượng lớn hơn thu gia tốc nhỏ hơn.','Cùng một lực tác dụng, vật có khối lượng lớn hơn thu gia tốc lớn hơn.','a tỉ lệ nghịch với m.'],
  ['Khi hợp lực tác dụng lên vật không đổi thì gia tốc của vật không đổi.','Khi hợp lực tác dụng lên vật không đổi thì vận tốc của vật không đổi.','Hợp lực không đổi, khác 0 thì vật chuyển động biến đổi đều.'],
  ['Khi hợp lực ngược chiều với vận tốc thì vật chuyển động chậm dần.','Khi hợp lực ngược chiều với vận tốc thì vật lập tức đổi chiều chuyển động.','Gia tốc ngược chiều vận tốc nên vật chậm dần trước.'],
  ['Xe đua thường có khối lượng nhỏ và động cơ mạnh để có gia tốc lớn.','Xe đua cần có khối lượng thật lớn để có gia tốc lớn.','a = F/m: F lớn, m nhỏ thì a lớn.'],
  ['Hợp lực bằng 0 thì gia tốc của vật bằng 0.','Hợp lực bằng 0 thì vận tốc của vật bằng 0.','Khi gia tốc bằng 0 vật có thể chuyển động thẳng đều.'],
  ['Tăng hợp lực lên gấp đôi và giữ nguyên khối lượng thì gia tốc tăng gấp đôi.','Tăng cả hợp lực và khối lượng lên gấp đôi thì gia tốc tăng gấp 4 lần.','Tăng cả F và m gấp đôi thì a không đổi.']]);
HD(15,{
  bt:['NB','Biểu thức của định luật 2 Newton là',`${vt('a')} = ${fr(vt('F'),M_)}.`,[`${vt('a')} = ${fr(M_,vt('F'))}.`,`${vt('a')} = ${M_}${vt('F')}.`,`${vt('F')} = ${fr(vt('a'),M_)}.`],'Gia tốc cùng hướng với lực, tỉ lệ thuận với lực và tỉ lệ nghịch với khối lượng.'],
  dv:['NB','Một niutơn là độ lớn của lực truyền cho vật khối lượng','1 kg gia tốc 1 m/s².',['1 g gia tốc 1 m/s².','1 kg vận tốc 1 m/s.','10 kg gia tốc 10 m/s².'],'1 N = 1 kg·m/s².'],
  dg:['TH','Trong thí nghiệm khảo sát mối liên hệ giữa gia tốc và lực tác dụng, cần','giữ nguyên khối lượng của hệ, thay đổi lực kéo.',['giữ nguyên lực kéo, thay đổi khối lượng của hệ.','thay đổi đồng thời lực kéo và khối lượng của hệ.','giữ nguyên cả lực kéo và khối lượng của hệ.'],'Chỉ thay đổi yếu tố cần khảo sát.'],
  dth:['TH','Đồ thị gia tốc theo hợp lực tác dụng lên một vật có khối lượng không đổi là','đường thẳng đi qua gốc toạ độ.',['đường thẳng song song với trục lực.','một nhánh của đường hypebol.','một nhánh của đường parabol.'],'a = F/m: a tỉ lệ thuận với F.']
});
const FMA=tich([.2,.5,1,2,2.5,4,5,10,20,50],[.5,1,1.5,2,2.5,3,4,5]).map(([m,a])=>[m,a,m*a]).filter(x=>tk(x[2]));
BT(15,{
  a:['NB',r=>{const [m,a,F]=r.pick(FMA);return{d:`Một vật khối lượng ${so(m)} kg chịu tác dụng của hợp lực có độ lớn ${so(F)} N.`,h:'gia tốc của vật',a,u:MS2,w:[F*m,m/F,a*2],s:`a = F/m = ${so(F)}/${so(m)} = ${so(a)} m/s².`}}],
  F:['NB',r=>{const [m,a,F]=r.pick(FMA);return{d:`Một vật khối lượng ${so(m)} kg chuyển động thẳng với gia tốc ${so(a)} ${MS2}.`,h:'độ lớn hợp lực tác dụng lên vật',a:F,u:'N',w:[m/a,a/m,m+a],s:`F = ma = ${so(m)}·${so(a)} = ${so(F)} N.`}}],
  tl:['TH',r=>{const [m1,a1,m2]=r.pick(tich([1,2,3,4,6],[2,3,4,6,1.5],[1,2,3,4,5,6,8]).filter(([m,a,n])=>m!==n&&tk(m*a/n)));return{d:`Dưới tác dụng của lực ${LF}, vật khối lượng ${m1} kg thu gia tốc ${so(a1)} ${MS2}. Cũng lực đó tác dụng lên vật khối lượng ${m2} kg.`,h:'gia tốc của vật thứ hai',a:m1*a1/m2,u:MS2,w:[a1*m2/m1,a1,m1*a1],s:`F = ${m1}·${so(a1)} = ${so(m1*a1)} N; a₂ = ${so(m1*a1)}/${m2} = ${so(m1*a1/m2)} m/s².`}}],
  vt:['TH',r=>{const [m,F,t,v]=r.pick(tich([.5,1,2,4,5,10],[2,4,5,8,10,20],[2,3,4,5]).map(([m,F,t])=>[m,F,t,F/m*t]).filter(x=>tk(x[3],x[1]/x[0])&&x[3]<=60));return{d:`Một vật khối lượng ${so(m)} kg đang đứng yên thì chịu tác dụng của hợp lực không đổi ${F} N.`,h:`tốc độ của vật sau ${t} s`,a:v,u:MS,w:[F*t,F/m,v*t/2],s:`a = ${F}/${so(m)} = ${so(F/m)} m/s²; v = at = ${so(F/m)}·${t} = ${so(v)} m/s.`}}],
  ph:['VD',r=>{const [m,v,s]=r.pick(tich([1000,1200,1500,2000,800],[10,15,20],[20,25,40,50]).filter(([m,v,s])=>tk(v*v/2/s,m*v*v/2/s))),a=v*v/2/s;return{d:`Một ô tô khối lượng ${so(m)} kg đang chạy với tốc độ ${v} ${MS} thì hãm phanh, đi thêm ${s} m thì dừng lại. Coi chuyển động là chậm dần đều.`,h:'độ lớn lực hãm tác dụng lên ô tô',a:m*a,u:'N',w:[2*m*a,m*v/s,m*a/2],s:`a = ${v}²/(2·${s}) = ${so(a)} m/s²; F = ma = ${so(m)}·${so(a)} = ${so(m*a)} N.`}}],
  sf:['VD',r=>{const [m,F,t]=r.pick(tich([2,4,5,10],[4,8,10,20],[2,3,4,5]).filter(([m,F,t])=>tk(F/m*t*t/2))),a=F/m;return{d:`Tác dụng lực ${F} N theo phương ngang vào vật khối lượng ${m} kg đang đứng yên trên mặt phẳng nằm ngang rất nhẵn.`,h:`quãng đường vật đi được trong ${t} s`,a:a*t*t/2,u:'m',w:[a*t*t,a*t,F*t*t/2],s:`a = ${F}/${m} = ${so(a)} m/s²; s = at²/2 = ${so(a)}·${t}²/2 = ${so(a*t*t/2)} m.`}}],
  hop:['VDC',r=>{const [a1,a2]=r.pick([[2,3],[3,6],[4,6],[6,12],[4,12],[1.5,3],[6,3]]);return{d:`Lực ${LF} truyền cho vật khối lượng ${M_}${sub(1)} gia tốc ${so(a1)} ${MS2}, truyền cho vật khối lượng ${M_}${sub(2)} gia tốc ${so(a2)} ${MS2}.`,h:`gia tốc mà lực ${LF} truyền cho vật khối lượng ${M_}${sub(1)} + ${M_}${sub(2)}`,a:lam(a1*a2/(a1+a2),4),u:MS2,w:[a1+a2,(a1+a2)/2,Math.abs(a1-a2)],s:`m₁ = F/a₁, m₂ = F/a₂ nên a = F/(m₁ + m₂) = a₁a₂/(a₁ + a₂) = ${so(a1)}·${so(a2)}/${so(a1+a2)} = ${so(lam(a1*a2/(a1+a2),4))} m/s².`}}]
});
NX(15,{
  ss:['TH',r=>{const k=r.pick([2,3,4]),n=r.pick([2,3,4].filter(x=>x!==k));return{q:`Nếu hợp lực tác dụng lên vật tăng ${k} lần và khối lượng của vật tăng ${n} lần thì gia tốc của vật`,a:k>n?(k%n?`bằng ${k}/${n} lần gia tốc ban đầu.`:`tăng ${k/n} lần.`):(n%k?`bằng ${k}/${n} lần gia tốc ban đầu.`:`giảm ${n/k} lần.`),w:[`tăng ${k*n} lần.`,'không đổi.',`giảm ${k*n} lần.`],s:`a′ = ${k}F/(${n}m) = (${k}/${n})·a.`}}],
  dt:['TH',r=>{const [m,F]=r.pick([[2,8],[.5,4],[4,8],[5,10],[2.5,10],[2,6]]);return{q:`Đồ thị dưới biểu diễn gia tốc theo hợp lực tác dụng lên một vật.${dtGap([[0,0],[F,F/m]],'a (m/s²)',{nx:'F (N)'})}Khối lượng của vật là`,a:`${so(m)} kg.`,w:[`${so(1/m)} kg.`,`${so(m*2)} kg.`,`${so(F)} kg.`].filter(x=>x!==`${so(m)} kg.`).concat([`${so(m*F)} kg.`]),s:`m = F/a = ${F}/${so(F/m)} = ${so(m)} kg.`}}]
});
DB(15,{
  d1:['TH',r=>{const [m,F,t]=r.pick([[2,6,4],[4,10,2],[5,20,3],[10,15,4],[.5,2,5],[2,5,4]]),a=F/m;return{d:`Vật khối lượng ${so(m)} kg đang đứng yên trên mặt phẳng nằm ngang rất nhẵn thì chịu tác dụng của lực không đổi ${F} N theo phương ngang trong ${t} s.`,i:[
    [`Gia tốc của vật là ${so(a)} m/s².`,`Gia tốc của vật là ${so(m*F)} m/s².`,`a = ${F}/${so(m)} = ${so(a)} m/s².`],
    ['Vật chuyển động thẳng nhanh dần đều theo hướng của lực.','Vật chuyển động thẳng đều theo hướng của lực.','Lực không đổi, khác 0 nên gia tốc không đổi.'],
    [`Tốc độ của vật sau ${t} s là ${so(a*t)} m/s.`,`Tốc độ của vật sau ${t} s là ${so(a*t*2)} m/s.`,`v = ${so(a)}·${t} = ${so(a*t)} m/s.`],
    ['Khi lực thôi tác dụng, vật chuyển động thẳng đều.','Khi lực thôi tác dụng, vật dừng lại ngay.','Hợp lực bằng 0 thì vật giữ nguyên vận tốc.']]}}],
  d2:['VD',r=>{const [m,v,t]=r.pick([[1000,20,5],[1200,15,5],[1500,20,8],[800,10,4],[2000,10,5]]),a=v/t;return{d:`Ô tô khối lượng ${so(m)} kg đang chạy thẳng với tốc độ ${v} m/s thì hãm phanh và dừng lại sau ${t} s. Coi lực hãm không đổi.`,i:[
    [`Độ lớn gia tốc của ô tô khi phanh là ${so(a)} m/s².`,`Độ lớn gia tốc của ô tô khi phanh là ${so(v*t)} m/s².`,`a = ${v}/${t} = ${so(a)} m/s².`],
    [`Độ lớn lực hãm là ${so(m*a)} N.`,`Độ lớn lực hãm là ${so(m*a/2)} N.`,`F = ${so(m)}·${so(a)} = ${so(m*a)} N.`],
    [`Quãng đường phanh là ${so(v*t/2)} m.`,`Quãng đường phanh là ${so(v*t)} m.`,`s = ${v}·${t}/2 = ${so(v*t/2)} m.`],
    ['Nếu ô tô chở thêm hàng, lực hãm không đổi thì quãng đường phanh dài hơn.','Nếu ô tô chở thêm hàng, lực hãm không đổi thì quãng đường phanh ngắn hơn.','Khối lượng tăng nên độ lớn gia tốc giảm, quãng đường phanh tăng.']]}}]
});
TA(15,{
  t1:['TH',r=>{const [m,a,F]=r.pick(FMA.filter(x=>x[0]>=1)),t=r.pick([2,4]);return{d:`Một vật khối lượng ${so(m)} kg đang đứng yên thì chịu tác dụng của hợp lực không đổi ${so(F)} N.`,p:[
    ['Tính gia tốc của vật.',[['a = F/m',.25],[`a = ${so(F)}/${so(m)} = ${so(a)} m/s²`,.25]]],
    [`Tính tốc độ và quãng đường đi được của vật sau ${t} s.`,[[`v = at = ${so(a)}·${t} = ${so(a*t)} m/s`,.25],[`s = at²/2 = ${so(a)}·${t}²/2 = ${so(a*t*t/2)} m`,.25]]]]}}],
  t2:['VD',r=>{const [m,v,s,f]=r.pick([[1500,15,75,300],[1000,20,100,400],[2000,10,50,500],[1200,20,200,360]]),a=v*v/2/s;return{d:`Một ô tô khối lượng ${so(m)} kg bắt đầu chuyển động thẳng nhanh dần đều trên đường nằm ngang, sau khi đi ${s} m đạt tốc độ ${v} m/s. Tổng các lực cản là ${f} N.`,p:[
    ['Tính gia tốc của ô tô.',[['v² − v₀² = 2as nên a = v²/(2s)',.25],[`a = ${v}²/(2·${s}) = ${so(a)} m/s²`,.25]]],
    ['Tính lực kéo của động cơ.',[['F − F<sub>c</sub> = ma nên F = F<sub>c</sub> + ma',.25],[`F = ${f} + ${so(m)}·${so(a)} = ${so(f+m*a)} N`,.25]]]]}}]
});

/* ---------------- Bài 16. Định luật 3 Newton ---------------- */
LT(16,'dl','NB','lực và phản lực',[
  ['Lực và phản lực luôn xuất hiện và mất đi đồng thời.','Phản lực xuất hiện sau lực một khoảng thời gian ngắn.','Hai lực của tương tác xuất hiện cùng lúc.'],
  ['Lực và phản lực có cùng độ lớn, cùng giá, ngược chiều.','Lực và phản lực có cùng độ lớn, cùng giá, cùng chiều.','F₁₂ = −F₂₁ (dạng vectơ).'],
  ['Lực và phản lực đặt vào hai vật khác nhau.','Lực và phản lực cùng đặt vào một vật.','A tác dụng lên B, B tác dụng lại lên A.'],
  ['Lực và phản lực không cân bằng nhau.','Lực và phản lực là hai lực cân bằng.','Chúng đặt vào hai vật khác nhau nên không triệt tiêu.'],
  ['Lực và phản lực là hai lực cùng loại.','Lực và phản lực luôn là hai lực khác loại.','Ví dụ cùng là lực hấp dẫn, cùng là lực ma sát.'],
  ['Trong tự nhiên, các vật luôn tác dụng lẫn nhau, không có lực chỉ tác dụng một chiều.','Trong tự nhiên có thể có lực chỉ tác dụng một chiều, không có phản lực.','Lực luôn xuất hiện thành từng cặp.']]);
LT(16,'vd','TH','vận dụng định luật 3 Newton',[
  ['Khi đi bộ, chân đẩy đất về phía sau và đất đẩy chân về phía trước.','Khi đi bộ, chân đẩy đất về phía trước và đất đẩy chân về phía sau.','Phản lực của đất làm người tiến về phía trước.'],
  ['Khi búa đóng đinh, lực búa tác dụng lên đinh bằng lực đinh tác dụng lên búa về độ lớn.','Khi búa đóng đinh, lực búa tác dụng lên đinh lớn hơn lực đinh tác dụng lên búa.','Đinh cắm vào gỗ vì khối lượng nhỏ và lực cản của gỗ nhỏ hơn lực của búa.'],
  ['Trái Đất hút quả táo bằng lực có độ lớn bằng lực quả táo hút Trái Đất.','Trái Đất hút quả táo bằng lực lớn hơn lực quả táo hút Trái Đất.','Hai lực này là lực và phản lực.'],
  ['Tên lửa bay lên nhờ phản lực của khí phụt ra phía sau.','Tên lửa bay lên nhờ khí phụt ra đẩy vào không khí xung quanh.','Khí phụt ra tác dụng lại lên tên lửa, kể cả trong chân không.'],
  ['Ô tô tải va chạm với xe máy thì hai xe tác dụng lên nhau lực có độ lớn bằng nhau.','Ô tô tải va chạm với xe máy thì lực do ô tô tác dụng lên xe máy lớn hơn.','Xe máy hỏng nặng hơn vì khối lượng nhỏ, gia tốc lớn.'],
  ['Trọng lực và lực đỡ của mặt bàn tác dụng lên quyển sách không phải là cặp lực và phản lực.','Trọng lực và lực đỡ của mặt bàn tác dụng lên quyển sách là cặp lực và phản lực.','Hai lực này cùng đặt vào quyển sách nên là hai lực cân bằng.']]);
HD(16,{
  bt:['NB','Vật A tác dụng lên vật B một lực thì vật B','tác dụng trở lại vật A một lực cùng giá, cùng độ lớn, ngược chiều.',['tác dụng trở lại vật A một lực cùng giá, cùng độ lớn, cùng chiều.','tác dụng trở lại vật A một lực nhỏ hơn.','không tác dụng lực lên vật A.'],'Đó là nội dung định luật 3 Newton.'],
  sach:['TH','Quyển sách nằm yên trên bàn. Phản lực của lực do sách ép lên bàn là','lực do bàn đẩy lên quyển sách.',['trọng lực tác dụng lên quyển sách.','lực do Trái Đất hút cái bàn.','lực do sàn nhà đẩy lên cái bàn.'],'Sách tác dụng lên bàn thì bàn tác dụng lại lên sách.'],
  trong:['TH','Trái Đất hút một vật bằng trọng lực. Phản lực của lực này là','lực hấp dẫn do vật hút Trái Đất, đặt tại Trái Đất.',['lực đỡ của mặt đất lên vật.','lực vật ép lên mặt đất.','lực cản của không khí lên vật.'],'Lực và phản lực cùng loại, đặt vào hai vật tương tác.'],
  boi:['TH','Khi chèo thuyền, thuyền tiến về phía trước là nhờ','lực của nước đẩy mái chèo về phía trước.',['lực của mái chèo đẩy nước về phía sau.','lực của người đẩy vào thuyền.','trọng lực của thuyền.'],'Mái chèo đẩy nước về phía sau, nước đẩy lại mái chèo về phía trước.'],
  nhay:['TH','Khi vận động viên nhảy cao giậm chân xuống đất, lực làm người bật lên là','lực do mặt đất tác dụng lên chân.',['lực do chân tác dụng lên mặt đất.','trọng lực của người.','lực do cơ chân tác dụng lên bàn chân.'],'Phản lực của mặt đất lớn hơn trọng lượng nên người bật lên.']
});
BT(16,{
  dl:['NB',r=>{const F=r.pick([20,35,50,80,120,150,200,300]);return{d:`Một người đẩy vào tường một lực ${F} N theo phương ngang.`,h:'độ lớn lực do tường tác dụng lên người',a:F,u:'N',w:[F/2,2*F,F*1.5],s:`Theo định luật 3 Newton, hai lực có độ lớn bằng nhau: ${F} N.`}}],
  keoco:['TH',r=>{const F=r.pick([150,200,250,300,400,500]);return{d:`Hai người kéo hai đầu một sợi dây nhẹ, mỗi người kéo bằng lực ${F} N, dây đứng yên.`,h:'lực căng của dây',a:F,u:'N',w:[2*F,F/2,4*F],s:`Mỗi đầu dây chịu lực ${F} N, lực căng của dây bằng ${F} N.`}}],
  gt:['TH',r=>{const [m1,m2,a1]=r.pick(tich([40,50,60,30],[20,25,40,50,60,75],[.5,.6,.8,1,1.2,1.5]).filter(([m,n,a])=>m!==n&&tk(m*a/n)));return{d:`Hai người đứng yên trên sân băng rất trơn, khối lượng ${m1} kg và ${m2} kg, đẩy nhau. Trong lúc đẩy, người thứ nhất thu gia tốc ${so(a1)} ${MS2}.`,h:'độ lớn gia tốc của người thứ hai',a:m1*a1/m2,u:MS2,w:[a1,a1*m2/m1,m1*a1/10],s:`m₁a₁ = m₂a₂ nên a₂ = ${m1}·${so(a1)}/${m2} = ${so(m1*a1/m2)} m/s².`}}],
  kl:['VD',r=>{const [m1,v1,v2]=r.pick(tich([1,2,3,4,.5],[1,2,3,4,1.5],[1,2,3,4,6,.5]).filter(([m,a,b])=>a!==b&&tk(m*a/b)));return{d:`Hai xe lăn đang đứng yên trên mặt phẳng nhẵn, giữa hai xe có lò xo nhẹ bị nén. Khi buông ra, trong thời gian lò xo bung, xe thứ nhất (khối lượng ${so(m1)} kg) thu gia tốc trung bình ${so(v1)} ${MS2}, xe thứ hai thu gia tốc trung bình ${so(v2)} ${MS2}.`,h:'khối lượng của xe thứ hai',a:m1*v1/v2,u:'kg',w:[m1*v2/v1,m1,m1*v1*v2],s:`Lực hai xe chịu có độ lớn bằng nhau: m₁a₁ = m₂a₂ nên m₂ = ${so(m1)}·${so(v1)}/${so(v2)} = ${so(m1*v1/v2)} kg.`}}],
  vc:['VD',r=>{const [m1,v,v1,m2]=r.pick([[1,4,1,2],[2,5,2,3],[1,6,2,4],[3,4,2,2],[2,6,3,1.5],[4,3,1,2]]),v2=m1*(v-v1)/m2;return{d:`Xe A khối lượng ${m1} kg đang chạy với tốc độ ${v} ${MS} đến va chạm vào xe B khối lượng ${so(m2)} kg đang đứng yên. Sau va chạm, xe A tiếp tục chuyển động theo hướng cũ với tốc độ ${v1} ${MS}. Bỏ qua ma sát.`,h:'tốc độ của xe B sau va chạm',a:v2,u:MS,w:[v-v1,m1*(v+v1)/m2,m2*(v-v1)/m1],s:`Hai lực tương tác bằng nhau về độ lớn, tác dụng trong cùng thời gian: m₁|Δv₁| = m₂|Δv₂| nên v₂ = ${m1}·(${v} − ${v1})/${so(m2)} = ${so(v2)} m/s.`}}],
  bat:['VDC',r=>{const [m,v,u,t]=r.pick([[.2,10,8,.1],[.5,12,8,.1],[.4,15,10,.05],[.1,20,15,.05],[.25,20,16,.05],[.6,10,5,.1]]),F=m*(v+u)/t;return{d:`Quả bóng khối lượng ${so(m)} kg bay với tốc độ ${v} ${MS} đến đập vuông góc vào tường rồi bật ngược lại với tốc độ ${u} ${MS}. Thời gian va chạm là ${so(t)} s.`,h:'độ lớn lực trung bình do bóng tác dụng lên tường',a:F,u:'N',w:[m*(v-u)/t,m*v/t,F/2],s:`Gia tốc của bóng: (${v} + ${u})/${so(t)} = ${so((v+u)/t)} m/s². Lực tường tác dụng lên bóng: ${so(m)}·${so((v+u)/t)} = ${so(F)} N. Theo định luật 3 Newton, bóng tác dụng lên tường lực cùng độ lớn ${so(F)} N.`}}]
});
NX(16,{
  cap:['TH',r=>{const L=[['Lực của tay đẩy cửa','lực của cửa đẩy lại tay.'],['Lực của bánh xe đẩy mặt đường về phía sau','lực ma sát của mặt đường đẩy bánh xe về phía trước.'],['Lực hút của nam châm lên thanh sắt','lực hút của thanh sắt lên nam châm.'],['Lực của chân cầu thủ đá vào bóng','lực của bóng tác dụng lại lên chân.'],['Lực hút của Trái Đất lên Mặt Trăng','lực hút của Mặt Trăng lên Trái Đất.']],K=r.shuffle(L),x=K[0];return{q:`${x[0]} có phản lực là`,a:x[1],w:K.slice(1).map(y=>y[1]),s:'Lực và phản lực xuất hiện giữa đúng hai vật tương tác, ngược chiều nhau.'}}]
});
DB(16,{
  d1:['TH',r=>{const m=r.pick([.5,.8,1,1.2,2]);return{d:`Một quyển sách khối lượng ${so(m)} kg nằm yên trên mặt bàn nằm ngang. Lấy ${G_} = 10 m/s².`,i:[
    [`Mặt bàn tác dụng lên sách lực ${so(10*m)} N hướng lên.`,`Mặt bàn tác dụng lên sách lực ${so(10*m)} N hướng xuống.`,'Lực đỡ của bàn cân bằng với trọng lực.'],
    [`Sách ép lên bàn lực ${so(10*m)} N hướng xuống.`,'Sách không tác dụng lực lên bàn vì đang nằm yên.','Theo định luật 3 Newton, sách tác dụng lại lên bàn lực cùng độ lớn, ngược chiều.'],
    ['Trọng lực của sách và lực đỡ của bàn là hai lực cân bằng.','Trọng lực của sách và lực đỡ của bàn là cặp lực và phản lực.','Hai lực cùng đặt vào sách nên là hai lực cân bằng.'],
    ['Phản lực của trọng lực tác dụng lên sách đặt tại Trái Đất.','Phản lực của trọng lực tác dụng lên sách đặt tại mặt bàn.','Trái Đất hút sách, sách hút lại Trái Đất.']]}}],
  d2:['VD',r=>{const [m1,m2,F]=r.pick([[60,40,120],[50,75,150],[50,40,100],[80,50,200]]);return{d:`Hai bạn A (${m1} kg) và B (${m2} kg) đi giày trượt, đứng yên đối diện nhau trên sân băng nằm ngang rất trơn. Bạn A đẩy bạn B bằng lực ${F} N theo phương ngang.`,i:[
    [`Bạn B tác dụng lại lên A lực ${F} N.`,`Bạn B không tác dụng lực lên A vì chỉ có A đẩy.`,'Định luật 3 Newton.'],
    [`Gia tốc của bạn B khi được đẩy là ${so(F/m2)} m/s².`,`Gia tốc của bạn B khi được đẩy là ${so(F/m2/2)} m/s².`,`a = ${F}/${m2} = ${so(F/m2)} m/s².`],
    [`Gia tốc của bạn A có độ lớn ${so(F/m1)} m/s².`,'Gia tốc của bạn A bằng 0 vì A là người đẩy.',`a = ${F}/${m1} = ${so(+(F/m1).toFixed(3))} m/s².`],
    ['Hai bạn chuyển động về hai phía ngược nhau.','Hai bạn chuyển động về cùng một phía.','Hai lực ngược chiều nên hai gia tốc ngược chiều.']]}}]
});
TA(16,{
  t1:['TH',r=>{const x=r.pick([['Vì sao khi đi bộ người ta tiến được về phía trước?','Chân đạp vào mặt đất một lực hướng về phía sau','Mặt đất tác dụng lại lên chân một lực hướng về phía trước làm người tiến lên'],['Vì sao người ngồi trên thuyền dùng sào đẩy vào bờ thì thuyền rời ra xa bờ?','Sào tác dụng lên bờ một lực','Bờ tác dụng lại một lực ngược chiều đẩy thuyền và người ra xa bờ'],['Vì sao khi đấm tay vào bao cát ta thấy đau tay?','Tay tác dụng lên bao cát một lực','Bao cát tác dụng lại lên tay một lực cùng độ lớn, ngược chiều']]);return{d:'Trả lời các câu hỏi sau.',p:[
    ['Nêu hai đặc điểm của lực và phản lực.',[['Xuất hiện, mất đi đồng thời; cùng giá, cùng độ lớn, ngược chiều',.25],['Đặt vào hai vật khác nhau nên không cân bằng nhau',.25]]],
    [x[0],[[x[1],.25],[x[2],.25]]]]}}],
  t2:['VD',r=>{const [m1,m2,F]=r.pick([[50,40,60],[60,40,48],[40,50,80],[60,50,90]]);return{d:`Hai học sinh khối lượng ${m1} kg và ${m2} kg đứng trên hai ván trượt, cùng kéo hai đầu một sợi dây nhẹ bằng lực ${F} N. Bỏ qua ma sát và khối lượng ván.`,p:[
    ['So sánh lực dây tác dụng lên hai học sinh.',[['Hai lực có độ lớn bằng nhau',.25],[`Mỗi lực bằng ${F} N, hướng về phía người kia`,.25]]],
    ['Tính gia tốc của mỗi học sinh.',[[`a₁ = ${F}/${m1} = ${so(F/m1)} m/s²`,.25],[`a₂ = ${F}/${m2} = ${so(F/m2)} m/s²`,.25]]]]}}]
});

/* ---------------- Bài 17. Trọng lực và lực căng ---------------- */
LT(17,'tl','NB','trọng lực và trọng lượng',[
  ['Trọng lực là lực hấp dẫn do Trái Đất tác dụng lên vật.','Trọng lực là lực do mặt đất đẩy lên vật.','Lực do mặt đất đẩy lên vật là lực nâng (phản lực).'],
  ['Trọng lực có phương thẳng đứng, chiều từ trên xuống.','Trọng lực luôn có phương vuông góc với mặt đỡ vật.','Trên mặt phẳng nghiêng, trọng lực vẫn thẳng đứng.'],
  ['Trọng lượng của vật là độ lớn của trọng lực tác dụng lên vật.','Trọng lượng của vật là lượng chất chứa trong vật.','Lượng chất chứa trong vật gắn với khối lượng.'],
  ['Trọng lượng của vật thay đổi khi đưa vật từ Trái Đất lên Mặt Trăng.','Khối lượng của vật thay đổi khi đưa vật từ Trái Đất lên Mặt Trăng.','P = mg, g khác nhau; khối lượng m không đổi.'],
  ['Trọng tâm là điểm đặt của trọng lực tác dụng lên vật.','Trọng tâm luôn nằm ở phần vật chất của vật.','Trọng tâm của chiếc nhẫn nằm ở tâm vòng, ngoài phần vật chất.'],
  ['Trọng tâm của vật phẳng, đồng chất, có dạng hình học đối xứng nằm ở tâm đối xứng của vật.','Trọng tâm của vật phẳng, đồng chất luôn nằm ở mép của vật.','Ví dụ trọng tâm của tấm bìa tròn nằm ở tâm hình tròn.']]);
LT(17,'ct','TH','lực căng dây',[
  ['Lực căng xuất hiện khi dây bị kéo căng.','Lực căng xuất hiện cả khi dây bị chùng.','Dây chùng thì không có lực căng.'],
  ['Lực căng do dây tác dụng lên vật có phương dọc theo dây.','Lực căng do dây tác dụng lên vật có phương vuông góc với dây.','Lực căng luôn có phương trùng với sợi dây.'],
  ['Lực căng tác dụng lên hai đầu dây có chiều hướng vào phần giữa của dây.','Lực căng tác dụng lên hai đầu dây có chiều hướng ra xa phần giữa của dây.','Dây kéo các vật ở hai đầu về phía mình.'],
  ['Vật treo đứng yên có lực căng dây cân bằng với trọng lực.','Vật treo đứng yên có lực căng dây lớn hơn trọng lượng của vật.','Hợp lực bằng 0 nên T = P.'],
  ['Khi kéo vật đi lên nhanh dần theo phương thẳng đứng, lực căng dây lớn hơn trọng lượng của vật.','Khi kéo vật đi lên nhanh dần theo phương thẳng đứng, lực căng dây nhỏ hơn trọng lượng của vật.','T − P = ma > 0.'],
  ['Mỗi sợi dây chỉ chịu được một lực căng tối đa nhất định.','Mọi sợi dây đều chịu được lực căng lớn tuỳ ý.','Vượt quá giới hạn thì dây đứt.']]);
HD(17,{
  bt:['NB','Hệ thức liên hệ giữa trọng lượng và khối lượng của vật là',`${P_} = ${M_}${G_}.`,[`${P_} = ${fr(M_,G_)}.`,`${P_} = ${fr(G_,M_)}.`,`${M_} = ${P_}${G_}.`],'Trọng lượng bằng tích của khối lượng và gia tốc rơi tự do.'],
  lk:['NB','Dụng cụ dùng để đo trọng lượng của vật là','lực kế.',['nhiệt kế.','tốc kế.','thước kẹp.','áp kế.'],'Lực kế đo độ lớn của lực, trong đó có trọng lượng.'],
  tamh:['TH','Để xác định trọng tâm của một tấm bìa phẳng có hình dạng bất kì, có thể','treo tấm bìa ở hai điểm khác nhau, giao điểm của hai đường thẳng đứng qua điểm treo là trọng tâm.',['cân tấm bìa rồi lấy điểm ở mép nặng nhất.','đo chu vi tấm bìa rồi chia đôi.','treo tấm bìa ở một điểm, điểm treo chính là trọng tâm.'],'Khi treo cân bằng, trọng tâm nằm trên đường thẳng đứng qua điểm treo.'],
  hmt:['TH','Một nhà du hành mang theo hòn đá từ Mặt Trăng về Trái Đất. So với khi ở trên Mặt Trăng, hòn đá có','khối lượng không đổi, trọng lượng tăng.',['khối lượng tăng, trọng lượng không đổi.','khối lượng và trọng lượng đều tăng.','khối lượng và trọng lượng đều không đổi.'],'Gia tốc rơi tự do trên Trái Đất lớn hơn trên Mặt Trăng.']
});
BT(17,{
  P:['NB',r=>{const m=r.pick([.2,.5,1.5,2.5,4,12,25,45,50,60]);return{d:`Một vật có khối lượng ${so(m)} kg. Lấy ${G_} = 9,8 ${MS2}.`,h:'trọng lượng của vật',a:9.8*m,u:'N',tr:tk(9.8*m)?null:0,w:[m,m/9.8,98*m],s:`P = mg = ${so(m)}·9,8 = ${so(9.8*m)} N.`}}],
  m:['NB',r=>{const m=r.pick([.3,.5,2,3.5,6,15,40,70]);return{d:`Dùng lực kế đo được trọng lượng của một vật là ${so(10*m)} N. ${GT}`,h:'khối lượng của vật',a:m,u:'kg',w:[100*m,10*m,m/10],s:`m = P/g = ${so(10*m)}/10 = ${so(m)} kg.`}}],
  mt:['TH',r=>{const m=r.pick([30,45,50,60,75,80]);return{d:`Một nhà du hành có khối lượng ${m} kg. Gia tốc rơi tự do trên Mặt Trăng là 1,6 ${MS2}.`,h:'trọng lượng của nhà du hành trên Mặt Trăng',a:1.6*m,u:'N',w:[10*m,m/1.6,m],s:`P = mg = ${m}·1,6 = ${so(1.6*m)} N.`}}],
  hai:['TH',r=>{const [a,b]=r.pick([[2,3],[1,2],[.5,1.5],[1.5,2.5],[4,1],[3,2]]);return{d:`Vật A khối lượng ${so(a)} kg được treo vào trần bằng dây 1, vật B khối lượng ${so(b)} kg được treo dưới vật A bằng dây 2. Hai vật đứng yên, bỏ qua khối lượng dây. ${GT}`,h:'lực căng của dây 1',a:10*(a+b),u:'N',w:[10*a,10*b,10*Math.abs(a-b)],s:`Dây 1 giữ cả hai vật: T₁ = (${so(a)} + ${so(b)})·10 = ${so(10*(a+b))} N.`}}],
  len:['VD',r=>{const [m,a,x]=r.pick(tich([2,4,5,10,20,50,100],[.5,1,1.5,2,2.5],[1,-1]).filter(([m,a,x])=>tk(m*(10+x*a))));return{d:`Dùng dây kéo một vật khối lượng ${m} kg theo phương thẳng đứng, vật đi ${x>0?'lên nhanh dần đều':'xuống nhanh dần đều'} với gia tốc ${so(a)} ${MS2}. ${GT}`,h:'lực căng của dây',a:m*(10+x*a),u:'N',w:[m*(10-x*a),10*m,m*a],s:`${x>0?'T − P = ma':'P − T = ma'} nên T = m(g ${x>0?'+':'−'} a) = ${m}·(10 ${x>0?'+':'−'} ${so(a)}) = ${so(m*(10+x*a))} N.`}}],
  ha:['VD',r=>{const [m,T]=r.pick([[4,50],[5,60],[10,125],[20,230],[8,100],[2,25],[50,600]]);return{d:`Một sợi dây chịu được lực căng tối đa ${T} N được dùng để kéo vật khối lượng ${m} kg lên theo phương thẳng đứng. ${GT}`,h:'gia tốc lớn nhất của vật để dây không bị đứt',a:T/m-10,u:MS2,w:[T/m,T/m+10,(T/m-10)/2],s:`T − mg = ma nên a = ${T}/${m} − 10 = ${so(T/m-10)} m/s².`}}],
  xe:['VDC',r=>{const [M,m,a]=r.pick(tich([1500,2000,3000],[500,800,1000],[.5,1,1.5]).filter(([M,m,a])=>tk(m*a)));return{d:`Một ô tô khối lượng ${so(M)} kg kéo một rơ moóc khối lượng ${so(m)} kg bằng dây cáp nằm ngang, cả hai chuyển động thẳng nhanh dần đều với gia tốc ${so(a)} ${MS2}. Bỏ qua ma sát lên rơ moóc và khối lượng dây.`,h:'lực căng của dây cáp',a:m*a,u:'N',w:[M*a,(M+m)*a,m*10],s:`Rơ moóc chuyển động nhờ lực căng: T = ma = ${so(m)}·${so(a)} = ${so(m*a)} N.`}}]
});
NX(17,{
  g:['VD',r=>{const [m,P,n]=r.pick([[50,80,'Mặt Trăng'],[50,185,'Sao Hoả'],[60,96,'Mặt Trăng'],[40,148,'Sao Hoả']]);return{q:`Một thiết bị khối lượng ${m} kg có trọng lượng ${P} N khi ở trên bề mặt ${n}. Gia tốc rơi tự do ở đó là`,a:`${so(P/m)} m/s².`,w:[`${so(+(m/P).toPrecision(2))} m/s².`,'9,8 m/s².',`${so(2*P/m)} m/s².`],s:`g = P/m = ${P}/${m} = ${so(P/m)} m/s².`}}],
  tt:['TH',r=>{const L=[['đứng yên','bằng'],['đi lên đều','bằng'],['đi lên nhanh dần','lớn hơn'],['đi xuống nhanh dần','nhỏ hơn'],['đi lên chậm dần','nhỏ hơn'],['đi xuống chậm dần','lớn hơn']],x=r.pick(L);return{q:`Một vật được treo bằng dây trong thang máy. Khi thang máy ${x[0]}, lực căng của dây`,a:`${x[1]} trọng lượng của vật.`,w:['bằng','lớn hơn','nhỏ hơn'].filter(y=>y!==x[1]).map(y=>`${y} trọng lượng của vật.`).concat(['bằng 0.']),s:`${x[1]==='bằng'?'Gia tốc bằng 0 nên T = P':x[1]==='lớn hơn'?'Gia tốc hướng lên nên T > P':'Gia tốc hướng xuống nên T &lt; P'}.`}}]
});
DB(17,{
  d1:['TH',r=>{const m=r.pick([.5,1,2,3,4]);return{d:`Một vật khối lượng ${so(m)} kg treo đứng yên ở đầu dưới của một sợi dây nhẹ, đầu trên của dây buộc vào trần nhà. Lấy ${G_} = 10 m/s².`,i:[
    [`Trọng lượng của vật là ${so(10*m)} N.`,`Trọng lượng của vật là ${so(m)} N.`,`P = ${so(m)}·10 = ${so(10*m)} N.`],
    ['Lực căng dây tác dụng lên vật hướng lên trên.','Lực căng dây tác dụng lên vật hướng xuống dưới.','Dây kéo vật về phía điểm treo.'],
    [`Lực căng dây tác dụng lên vật có độ lớn ${so(10*m)} N.`,`Lực căng dây tác dụng lên vật có độ lớn ${so(20*m)} N.`,'Vật đứng yên nên T = P.'],
    [`Nếu cắt dây thì vật rơi với gia tốc 10 m/s² (bỏ qua lực cản).`,'Nếu cắt dây thì vật rơi thẳng đều (bỏ qua lực cản).','Khi đó vật chỉ chịu trọng lực.']]}}],
  d2:['VD',r=>{const [m,a]=r.pick([[50,2],[60,1],[40,1.5],[70,2],[65,1]]);return{d:`Một người khối lượng ${m} kg đứng trên cân lò xo đặt trong thang máy. Lấy ${G_} = 10 m/s².`,i:[
    [`Khi thang máy đứng yên, lực người ép lên cân là ${so(10*m)} N.`,`Khi thang máy đứng yên, lực người ép lên cân là ${m} N.`,`N = P = ${so(10*m)} N.`],
    [`Khi thang máy đi lên nhanh dần với gia tốc ${so(a)} m/s², lực người ép lên cân là ${so(m*(10+a))} N.`,`Khi thang máy đi lên nhanh dần với gia tốc ${so(a)} m/s², lực người ép lên cân là ${so(m*(10-a))} N.`,`N − P = ma nên N = ${m}·(10 + ${so(a)}) = ${so(m*(10+a))} N.`],
    ['Khi thang máy đi lên đều, số chỉ của cân như khi thang máy đứng yên.','Khi thang máy đi lên đều, số chỉ của cân lớn hơn khi thang máy đứng yên.','Đi đều thì gia tốc bằng 0.'],
    ['Khối lượng của người không đổi trong mọi trường hợp.','Khối lượng của người tăng khi thang máy đi lên nhanh dần.','Chỉ có lực ép lên cân thay đổi.']]}}]
});
TA(17,{
  t1:['TH',r=>{const m=r.pick([1.5,2,3,5,8]);return{d:`Một vật khối lượng ${so(m)} kg được treo bằng một sợi dây nhẹ. Lấy ${G_} = 10 m/s².`,p:[
    ['Nêu phương, chiều của các lực tác dụng lên vật khi vật đứng yên.',[['Trọng lực: phương thẳng đứng, chiều từ trên xuống',.25],['Lực căng dây: phương dọc theo dây (thẳng đứng), chiều từ dưới lên',.25]]],
    ['Tính độ lớn của lực căng dây.',[['Vật cân bằng nên T = P = mg',.25],[`T = ${so(m)}·10 = ${so(10*m)} N`,.25]]]]}}],
  t2:['VD',r=>{const [m,T,a]=r.pick([[20,250,2],[10,130,2],[50,560,1],[40,450,1.5]]);return{d:`Dùng dây cáp chịu được lực căng tối đa ${T} N để kéo thẳng đứng một kiện hàng khối lượng ${m} kg lên cao. Lấy ${G_} = 10 m/s².`,p:[
    [`Tính lực căng dây khi kiện hàng đi lên nhanh dần đều với gia tốc ${so(a)} m/s².`,[['T − P = ma nên T = m(g + a)',.25],[`T = ${m}·(10 + ${so(a)}) = ${so(m*(10+a))} N`,.25]]],
    ['Tính gia tốc lớn nhất có thể kéo để dây không đứt.',[['a = T<sub>max</sub>/m − g',.25],[`a = ${T}/${m} − 10 = ${so(T/m-10)} m/s²`,.25]]]]}}]
});

/* ---------------- Bài 18. Lực ma sát ---------------- */
LT(18,'ms','NB','lực ma sát trượt',[
  ['Lực ma sát trượt xuất hiện ở mặt tiếp xúc khi vật trượt trên một bề mặt.','Lực ma sát trượt xuất hiện cả khi vật đứng yên, không chịu lực kéo.','Khi vật đứng yên, không có xu hướng trượt thì không có lực ma sát.'],
  ['Lực ma sát trượt có hướng ngược với hướng chuyển động của vật trên bề mặt.','Lực ma sát trượt có hướng cùng với hướng chuyển động của vật trên bề mặt.','Lực ma sát trượt cản trở chuyển động.'],
  ['Độ lớn lực ma sát trượt tỉ lệ với độ lớn của áp lực giữa hai mặt tiếp xúc.','Độ lớn lực ma sát trượt không phụ thuộc vào áp lực giữa hai mặt tiếp xúc.','F = μN.'],
  ['Độ lớn lực ma sát trượt phụ thuộc vào vật liệu và tình trạng của hai mặt tiếp xúc.','Độ lớn lực ma sát trượt phụ thuộc vào diện tích tiếp xúc.','Thí nghiệm cho thấy lực ma sát trượt không phụ thuộc diện tích tiếp xúc.'],
  ['Độ lớn lực ma sát trượt không phụ thuộc vào tốc độ của vật.','Độ lớn lực ma sát trượt tăng gấp đôi khi tốc độ của vật tăng gấp đôi.','Lực ma sát trượt phụ thuộc áp lực, vật liệu và tình trạng bề mặt.'],
  ['Hệ số ma sát trượt không có đơn vị.','Hệ số ma sát trượt có đơn vị là niutơn.','μ = F/N là tỉ số của hai lực.']]);
LT(18,'ng','TH','lực ma sát nghỉ và vai trò của ma sát',[
  ['Lực ma sát nghỉ xuất hiện khi vật có xu hướng trượt nhưng chưa trượt.','Lực ma sát nghỉ xuất hiện khi vật đang trượt đều.','Vật đang trượt thì có lực ma sát trượt.'],
  ['Khi vật chưa trượt, độ lớn lực ma sát nghỉ bằng độ lớn lực kéo song song với mặt tiếp xúc.','Khi vật chưa trượt, độ lớn lực ma sát nghỉ luôn lớn hơn lực kéo song song với mặt tiếp xúc.','Vật đứng yên nên hai lực cân bằng.'],
  ['Lực ma sát nghỉ cực đại thường lớn hơn lực ma sát trượt.','Lực ma sát nghỉ cực đại thường nhỏ hơn lực ma sát trượt.','Vì vậy đẩy cho vật bắt đầu trượt khó hơn giữ cho vật trượt đều.'],
  ['Lực ma sát nghỉ giữa bàn chân và mặt đất giúp người đi được về phía trước.','Lực ma sát giữa bàn chân và mặt đất luôn cản trở người đi về phía trước.','Chân đẩy đất về sau, lực ma sát nghỉ của đất hướng về phía trước.'],
  ['Bôi dầu mỡ vào ổ trục là để giảm ma sát.','Bôi dầu mỡ vào ổ trục là để tăng ma sát.','Lớp dầu làm hai mặt kim loại ít tiếp xúc trực tiếp.'],
  ['Lốp xe có khía rãnh để tăng ma sát với mặt đường.','Lốp xe có khía rãnh để giảm ma sát với mặt đường.','Rãnh giúp thoát nước và bám đường tốt hơn.']]);
HD(18,{
  ct:['NB','Công thức tính độ lớn lực ma sát trượt là',`${Fms} = ${MU}${N_}.`,[`${Fms} = ${fr(MU,N_)}.`,`${vt('F')} = ${MU}${vt('N')}.`,`${Fms} = ${MU} + ${N_}.`],'Độ lớn lực ma sát trượt bằng hệ số ma sát trượt nhân với áp lực (lực pháp tuyến).'],
  loi:['TH','Trường hợp nào sau đây ma sát có lợi?','Ma sát giữa má phanh và vành bánh xe khi phanh.',['Ma sát giữa trục và ổ trục quạt điện.','Ma sát giữa xích và đĩa xe đạp.','Ma sát giữa pit-tông và xilanh của động cơ.'],'Khi phanh cần ma sát lớn để xe dừng lại; các trường hợp khác ma sát làm mòn và nóng máy.'],
  giam:['TH','Cách nào sau đây làm <b>giảm</b> lực ma sát khi di chuyển một thùng hàng nặng trên sàn?','Kê thùng hàng lên các con lăn.',['Chất thêm hàng lên thùng.','Rải cát lên sàn.','Ấn thùng hàng xuống khi đẩy.'],'Dùng con lăn thay ma sát trượt bằng ma sát lăn nhỏ hơn nhiều.'],
  tich:['TH','Một viên gạch hình hộp chữ nhật trượt trên sàn. Nếu lật viên gạch sang mặt có diện tích nhỏ hơn (cùng chất liệu, cùng độ nhám) thì lực ma sát trượt','không đổi.',['giảm đi.','tăng lên.','bằng 0.'],'Áp lực không đổi, vật liệu và tình trạng bề mặt không đổi.']
});
const MS18=tich([2,4,5,8,10,20,30,50],[.1,.15,.2,.25,.3,.4,.5]).map(([m,k])=>[m,k,10*m*k]).filter(x=>tk(x[2]));
const deM=(m,k)=>`Một vật khối lượng ${so(m)} kg trượt trên mặt phẳng nằm ngang. Hệ số ma sát trượt giữa vật và mặt phẳng là ${so(k)}. ${GT}`;
BT(18,{
  F:['NB',r=>{const [m,k,F]=r.pick(MS18);return{d:deM(m,k),h:'độ lớn lực ma sát trượt tác dụng lên vật',a:F,u:'N',w:[m*k,10*m,10*m/k/10],s:`F = μN = μmg = ${so(k)}·${m}·10 = ${so(F)} N.`}}],
  mu:['TH',r=>{const [m,k,F]=r.pick(MS18);return{d:`Kéo một vật khối lượng ${m} kg trượt thẳng đều trên mặt sàn nằm ngang bằng lực ${so(F)} N theo phương ngang. ${GT}`,h:'hệ số ma sát trượt giữa vật và mặt sàn',a:k,u:'',w:[F/m,k/2,2*k],s:`Vật trượt đều: F = μmg nên μ = ${so(F)}/(${m}·10) = ${so(k)}.`}}],
  nghi:['TH',r=>{const [F,M]=r.pick(tich([10,20,30,40,50],[60,80,100,120]));return{d:`Tác dụng lực ${F} N theo phương ngang vào một chiếc tủ đặt trên sàn nằm ngang nhưng tủ vẫn đứng yên. Biết lực ma sát nghỉ cực đại là ${M} N.`,h:'độ lớn lực ma sát nghỉ tác dụng lên tủ',a:F,u:'N',w:[M,M-F===F?M+F:M-F,M+F],s:`Tủ đứng yên nên lực ma sát nghỉ cân bằng với lực đẩy: ${F} N.`}}],
  a:['VD',r=>{const [m,k,F,a]=r.pick(tich([2,4,5,10,20],[.1,.2,.25,.3],[10,15,20,30,40,50,80]).map(([m,k,F])=>[m,k,F,(F-10*m*k)/m]).filter(x=>x[3]>0&&tk(x[3])&&x[3]<=6));return{d:`Kéo một vật khối lượng ${m} kg đang đứng yên trên mặt phẳng nằm ngang bằng lực ${F} N theo phương ngang làm vật trượt. Hệ số ma sát trượt là ${so(k)}. ${GT}`,h:'gia tốc của vật',a,u:MS2,w:[F/m,(F+10*m*k)/m,10*k],s:`Lực ma sát: ${so(k)}·${m}·10 = ${so(10*m*k)} N; a = (${F} − ${so(10*m*k)})/${m} = ${so(a)} m/s².`}}],
  dung:['VD',r=>{const [v,k]=r.pick(tich([2,4,5,6,8,10,12,20],[.1,.2,.25,.4,.5,.8]).filter(([v,k])=>tk(v*v/20/k)));return{d:`Một vật được truyền tốc độ ${v} ${MS} để trượt trên mặt phẳng nằm ngang. Hệ số ma sát trượt giữa vật và mặt phẳng là ${so(k)}. ${GT}`,h:'quãng đường vật trượt được cho đến khi dừng',a:v*v/20/k,u:'m',w:[v*v/10/k,v/10/k,v*v*k/2],s:`a = −μg = −${so(10*k)} m/s²; s = v₀²/(2μg) = ${v}²/(2·${so(10*k)}) = ${so(v*v/20/k)} m.`}}],
  tuong:['VDC',r=>{const [m,k]=r.pick(tich([.5,1,2,3,.4],[.2,.25,.4,.5]).filter(([m,k])=>tk(10*m/k)));return{d:`Ép một vật khối lượng ${so(m)} kg vào bức tường thẳng đứng bằng lực vuông góc với tường. Hệ số ma sát nghỉ cực đại giữa vật và tường là ${so(k)}. ${GT}`,h:'độ lớn nhỏ nhất của lực ép để vật không rơi',a:10*m/k,u:'N',w:[10*m*k,10*m,20*m/k],s:`Lực ma sát nghỉ cân bằng với trọng lực: μF ≥ mg nên F ≥ ${so(10*m)}/${so(k)} = ${so(10*m/k)} N.`}}]
});
NX(18,{
  loai:['TH',r=>{const L=[['Thùng hàng nằm yên trên băng chuyền đang chạy nghiêng lên cao','Lực ma sát nghỉ.'],['Bánh xe bị bó cứng khi phanh gấp, để lại vệt trên đường','Lực ma sát trượt.'],['Viên bi lăn trên sàn nhà','Lực ma sát lăn.'],['Quyển sách nằm yên trên mặt bàn hơi nghiêng','Lực ma sát nghỉ.'],['Tẩy chà trên giấy','Lực ma sát trượt.']],x=r.pick(L);return{q:`${x[0]}. Lực ma sát tác dụng lên vật trong trường hợp này là`,a:x[1].toLowerCase(),w:['lực ma sát nghỉ.','lực ma sát trượt.','lực ma sát lăn.','lực cản của không khí.'].filter(y=>y!==x[1].toLowerCase()),s:'Xét chuyển động của vật so với mặt tiếp xúc: đứng yên, trượt hay lăn.'}}],
  tang:['TH',r=>{const k=r.pick([2,3,4]);return{q:`Một thùng hàng trượt trên sàn nằm ngang. Nếu chất thêm hàng để tổng khối lượng tăng ${k} lần thì`,a:`lực ma sát trượt tăng ${k} lần, hệ số ma sát trượt không đổi.`,w:[`hệ số ma sát trượt tăng ${k} lần, lực ma sát trượt không đổi.`,`cả lực ma sát trượt và hệ số ma sát trượt đều tăng ${k} lần.`,'cả lực ma sát trượt và hệ số ma sát trượt đều không đổi.'],s:`N = mg tăng ${k} lần nên F = μN tăng ${k} lần; μ phụ thuộc vật liệu và tình trạng bề mặt.`}}]
});
DB(18,{
  d1:['TH',r=>{const [m,k]=r.pick([[10,.3],[20,.2],[5,.4],[50,.2],[30,.3]]),F=10*m*k,f=F*.5;return{d:`Một thùng gỗ khối lượng ${m} kg đặt trên sàn nằm ngang. Hệ số ma sát trượt là ${so(k)}, lực ma sát nghỉ cực đại lớn hơn lực ma sát trượt một chút. Lấy ${G_} = 10 m/s².`,i:[
    [`Khi thùng trượt, lực ma sát trượt có độ lớn ${so(F)} N.`,`Khi thùng trượt, lực ma sát trượt có độ lớn ${so(10*m)} N.`,`F = ${so(k)}·${m}·10 = ${so(F)} N.`],
    [`Khi đẩy ngang bằng lực ${so(f)} N, thùng đứng yên và lực ma sát nghỉ bằng ${so(f)} N.`,`Khi đẩy ngang bằng lực ${so(f)} N, thùng đứng yên và lực ma sát nghỉ bằng ${so(F)} N.`,'Khi vật chưa trượt, lực ma sát nghỉ bằng lực đẩy.'],
    [`Muốn thùng trượt đều cần đẩy ngang lực ${so(F)} N.`,`Muốn thùng trượt đều cần đẩy ngang lực lớn hơn hẳn ${so(F)} N.`,'Trượt đều thì lực đẩy cân bằng với lực ma sát trượt.'],
    ['Nếu đặt thêm vật nặng lên thùng thì lực ma sát trượt tăng.','Nếu đặt thêm vật nặng lên thùng thì hệ số ma sát trượt tăng.','Áp lực tăng nên lực ma sát tăng; hệ số ma sát không đổi.']]}}],
  d2:['VD',r=>{const [m,k,F]=r.pick([[4,.25,14],[5,.2,20],[10,.1,25],[2,.3,10],[8,.25,36]]),fm=10*m*k,a=(F-fm)/m;return{d:`Một vật khối lượng ${m} kg đang đứng yên trên mặt phẳng nằm ngang được kéo bằng lực ${F} N theo phương ngang trong 2 s, vật trượt nhanh dần. Hệ số ma sát trượt là ${so(k)}, lấy ${G_} = 10 m/s².`,i:[
    [`Lực ma sát trượt có độ lớn ${so(fm)} N.`,`Lực ma sát trượt có độ lớn ${so(F)} N.`,`${so(k)}·${m}·10 = ${so(fm)} N.`],
    [`Gia tốc của vật là ${so(a)} m/s².`,`Gia tốc của vật là ${so(F/m)} m/s².`,`a = (${F} − ${so(fm)})/${m} = ${so(a)} m/s².`],
    [`Tốc độ của vật sau 2 s là ${so(2*a)} m/s.`,`Tốc độ của vật sau 2 s là ${so(2*F/m)} m/s.`,`v = ${so(a)}·2 = ${so(2*a)} m/s.`],
    ['Khi thôi kéo, vật chuyển động chậm dần đều.','Khi thôi kéo, vật chuyển động thẳng đều.','Khi đó vật còn chịu lực ma sát ngược chiều chuyển động.']]}}]
});
TA(18,{
  t1:['TH',r=>{const [m,k,F]=r.pick(MS18);return{d:`Một thùng hàng khối lượng ${m} kg được kéo trượt trên sàn nằm ngang bằng lực kéo theo phương ngang. Hệ số ma sát trượt là ${so(k)}, lấy ${G_} = 10 m/s².`,p:[
    ['Tính áp lực của thùng lên sàn và lực ma sát trượt.',[[`N = P = ${m}·10 = ${so(10*m)} N`,.25],[`F<sub>ms</sub> = ${so(k)}·${so(10*m)} = ${so(F)} N`,.25]]],
    ['Tính lực kéo để thùng trượt thẳng đều. Nêu một cách làm giảm lực kéo.',[[`Trượt đều: F = F<sub>ms</sub> = ${so(F)} N`,.25],['Ví dụ: đặt thùng lên con lăn hoặc xe đẩy, làm nhẵn mặt sàn',.25]]]]}}],
  t2:['VD',r=>{const [m,v,k]=r.pick([[1200,20,.5],[1000,15,.5],[1500,10,.4],[800,20,.8]]);return{d:`Ô tô khối lượng ${so(m)} kg đang chạy với tốc độ ${v} m/s thì phanh gấp, bánh xe bị bó cứng và trượt trên đường. Hệ số ma sát trượt là ${so(k)}, lấy ${G_} = 10 m/s².`,p:[
    ['Tính lực ma sát trượt và gia tốc của xe.',[[`F<sub>ms</sub> = ${so(k)}·${so(m)}·10 = ${so(10*k*m)} N`,.25],[`a = −F<sub>ms</sub>/m = −${so(10*k)} m/s²`,.25]]],
    ['Tính quãng đường xe trượt đến khi dừng và cho biết điều gì xảy ra nếu đường trơn hơn.',[[`s = ${v}²/(2·${so(10*k)}) = ${so(v*v/20/k)} m`,.25],['Đường trơn hơn thì hệ số ma sát nhỏ hơn, quãng đường trượt dài hơn',.25]]]]}}]
});

/* ---------------- Bài 19. Lực cản và lực nâng ---------------- */
LT(19,'can','NB','lực cản của chất lưu',[
  ['Chất lưu là tên gọi chung của chất lỏng và chất khí.','Chất lưu là tên gọi chung của chất rắn và chất lỏng.','Chất lưu gồm chất lỏng và chất khí, có thể chảy được.'],
  ['Lực cản của chất lưu cản trở chuyển động của vật trong nó.','Lực cản của chất lưu cùng chiều chuyển động của vật trong nó.','Lực cản ngược chiều chuyển động.'],
  ['Lực cản của chất lưu phụ thuộc vào hình dạng của vật.','Lực cản của chất lưu không phụ thuộc vào hình dạng của vật.','Vật có dạng khí động học (thuôn dài) chịu lực cản nhỏ.'],
  ['Tốc độ của vật càng lớn thì lực cản của chất lưu càng lớn.','Tốc độ của vật càng lớn thì lực cản của chất lưu càng nhỏ.','Đi xe đạp càng nhanh càng thấy gió cản mạnh.'],
  ['Vật chuyển động trong nước chịu lực cản lớn hơn trong không khí với cùng tốc độ.','Vật chuyển động trong nước chịu lực cản nhỏ hơn trong không khí với cùng tốc độ.','Nước có khối lượng riêng lớn hơn không khí nhiều lần.'],
  ['Người đi xe đạp đua cúi thấp người để giảm lực cản của không khí.','Người đi xe đạp đua cúi thấp người để tăng lực cản của không khí.','Tư thế cúi giảm diện tích cản gió.']]);
LT(19,'nang','TH','lực nâng của chất lưu',[
  ['Lực nâng của chất lưu cho phép khí cầu lơ lửng trên không trung.','Khí cầu lơ lửng trên không trung vì không chịu tác dụng của trọng lực.','Lực nâng cân bằng với trọng lực.'],
  ['Khi máy bay bay ngang đều, lực nâng cân bằng với trọng lực của máy bay.','Khi máy bay bay ngang đều, lực nâng lớn hơn trọng lực của máy bay.','Không có gia tốc theo phương thẳng đứng nên hai lực cân bằng.'],
  ['Khi máy bay bay ngang đều, lực đẩy của động cơ cân bằng với lực cản của không khí.','Khi máy bay bay ngang đều, lực đẩy của động cơ lớn hơn lực cản của không khí.','Vận tốc không đổi nên hợp lực bằng 0.'],
  ['Lực đẩy Archimedes là một loại lực nâng của chất lưu.','Lực đẩy Archimedes luôn hướng từ trên xuống dưới.','Lực đẩy Archimedes hướng từ dưới lên.'],
  ['Cánh máy bay có hình dạng làm xuất hiện lực nâng khi máy bay chuyển động.','Máy bay có lực nâng ngay cả khi đứng yên trên đường băng.','Lực nâng cánh chỉ xuất hiện khi có dòng khí chuyển động qua cánh.'],
  ['Người nhảy dù rơi đều khi lực cản không khí cân bằng với trọng lực.','Người nhảy dù rơi đều khi không còn trọng lực tác dụng.','Hợp lực bằng 0 thì người rơi thẳng đều.']]);
HD(19,{
  dang:['NB','Tàu ngầm, cá heo có dạng thuôn dài để','giảm lực cản của nước.',['tăng lực cản của nước.','tăng trọng lượng.','giảm quán tính.'],'Dạng khí động học làm giảm lực cản của chất lưu.'],
  hdu:['TH','Khi mở dù, tốc độ rơi của người nhảy dù giảm vì','lực cản của không khí tăng lên lớn hơn trọng lực.',['trọng lực của người giảm đi.','khối lượng của người và dù giảm đi.','lực cản của không khí mất đi.'],'Dù có diện tích lớn làm lực cản tăng mạnh, gia tốc hướng lên nên người rơi chậm dần.'],
  gh:['TH','Viên bi thép rơi trong ống đựng dầu, sau một lúc rơi với tốc độ không đổi. Khi đó','trọng lực cân bằng với tổng lực cản và lực đẩy của dầu.',['viên bi không còn chịu tác dụng của trọng lực.','lực cản của dầu bằng 0.','trọng lực lớn hơn tổng lực cản và lực đẩy của dầu.'],'Tốc độ không đổi nên hợp lực bằng 0.'],
  cap:['TH','Bộ phận nào của xe tải dưới đây dùng để giảm lực cản của không khí?','Tấm hướng gió lắp trên nóc cabin.',['Lốp xe có rãnh sâu.','Thùng xe hình hộp cao.','Gương chiếu hậu to.'],'Tấm hướng gió làm dòng không khí đi qua thùng xe êm hơn.']
});
BT(19,{
  mb:['NB',r=>{const m=r.pick([1.2,1.5,2,2.5,4,50,75,160]);return{d:`Một máy bay khối lượng ${so(m)} tấn bay ngang với tốc độ không đổi. ${GT}`,h:'độ lớn lực nâng của không khí tác dụng lên máy bay',a:10*m,u:'kN',w:[m,20*m,5*m],s:`Lực nâng cân bằng với trọng lực: F = mg = ${so(m)}·10³·10 N = ${so(10*m)} kN.`}}],
  du:['TH',r=>{const m=r.pick([60,65,70,75,80,85,90]);return{d:`Một người nhảy dù có tổng khối lượng cả người và dù là ${m} kg đang rơi thẳng đứng với tốc độ không đổi. ${GT}`,h:'độ lớn lực cản của không khí tác dụng lên người và dù',a:10*m,u:'N',w:[m,5*m,20*m],s:`Rơi đều nên lực cản cân bằng với trọng lực: F = ${m}·10 = ${10*m} N.`}}],
  acs:['TH',r=>{const [V,D,n]=r.pick(tich([50,100,200,250,400,500],[[1000,'nước'],[800,'dầu hoả']]).map(([V,x])=>[V,x[0],x[1]]));return{d:`Một vật có thể tích ${V} cm³ chìm hoàn toàn trong ${n}. Khối lượng riêng của ${n} là ${so(D)} kg/m³, lấy ${G_} = 10 ${MS2}.`,h:'độ lớn lực đẩy Archimedes tác dụng lên vật',a:V*D*1e-5,u:'N',w:[V*D*1e-4,V*D*1e-6,V*D*2e-5],s:`F = ρVg = ${so(D)}·${V}·10⁻⁶·10 = ${so(V*D*1e-5)} N.`}}],
  roi:['VD',r=>{const [m,F]=r.pick([[60,240],[70,350],[80,200],[50,400],[75,300],[80,560],[60,150]]);return{d:`Một người khối lượng ${m} kg (kể cả dù) đang rơi thẳng đứng, chịu lực cản của không khí ${F} N. ${GT}`,h:'độ lớn gia tốc của người đó',a:(10*m-F)/m,u:MS2,w:[F/m,(10*m+F)/m,10],s:`a = (P − F)/m = (${10*m} − ${F})/${m} = ${so((10*m-F)/m)} m/s².`}}],
  kc:['VD',r=>{const [V,M]=r.pick([[500,450],[800,700],[1000,1000],[600,500],[1200,1100],[400,300]]);return{d:`Một khinh khí cầu có thể tích ${so(V)} m³, tổng khối lượng (kể cả khí nóng bên trong) là ${so(M)} kg. Khối lượng riêng của không khí bên ngoài là 1,2 kg/m³, lấy ${G_} = 10 ${MS2}.`,h:'độ lớn hợp lực của lực đẩy Archimedes và trọng lực tác dụng lên khí cầu',a:12*V-10*M,u:'N',w:[12*V,10*M,12*V+10*M],s:`Lực đẩy: 1,2·${so(V)}·10 = ${so(12*V)} N; trọng lực: ${so(10*M)} N. Hợp lực: ${so(12*V-10*M)} N, hướng lên.`}}],
  chim:['VDC',r=>{const [m,V]=r.pick([[2.7,1000],[7.8,1000],[.54,200],[1.35,500],[1.78,200],[2.5,1000],[3.9,500]]);const P=10*m,F=V*.01;return{d:`Một vật khối lượng ${so(m)} kg, thể tích ${so(V)} cm³ được treo vào lực kế rồi nhúng chìm hoàn toàn trong nước. Khối lượng riêng của nước là ${so(1000)} kg/m³, lấy ${G_} = 10 ${MS2}.`,h:'số chỉ của lực kế',a:P-F,u:'N',w:[P,P+F,F],s:`P = ${so(P)} N; lực đẩy Archimedes: 1&nbsp;000·${so(V)}·10⁻⁶·10 = ${so(F)} N. Số chỉ: ${so(P)} − ${so(F)} = ${so(P-F)} N.`}}]
});
NX(19,{
  ss:['TH',r=>{const L=[['Thả rơi trong không khí hai tờ giấy giống nhau, một tờ để phẳng, một tờ vo tròn','Tờ để phẳng chịu lực cản lớn hơn.',['Tờ vo tròn chịu lực cản lớn hơn.','Hai tờ luôn chịu lực cản như nhau.','Cả hai tờ không chịu lực cản.']],['Hai xe giống nhau chạy cùng đường, xe thứ nhất nhanh hơn xe thứ hai','Xe thứ nhất chịu lực cản của không khí lớn hơn.',['Xe thứ hai chịu lực cản của không khí lớn hơn.','Hai xe chịu lực cản của không khí như nhau.','Cả hai xe không chịu lực cản của không khí.']]],x=r.pick(L);return{q:`${x[0]}. Kết luận nào sau đây đúng?`,a:x[1],w:x[2],s:'Lực cản của chất lưu phụ thuộc vào hình dạng và tốc độ của vật.'}}],
  luc:['TH',r=>{const L=[['lực nâng','trọng lực'],['lực đẩy của động cơ','lực cản của không khí']],[a,b]=r.pick(L);return{q:`Máy bay đang bay ngang với vận tốc không đổi. Lực cân bằng với ${a} là`,a:`${b}.`,w:['trọng lực','lực cản của không khí','lực đẩy của động cơ','lực nâng'].filter(x=>x!==a&&x!==b).concat(['lực ma sát với mặt đất']).map(x=>x+'.'),s:'Theo phương thẳng đứng: lực nâng cân bằng trọng lực; theo phương ngang: lực đẩy cân bằng lực cản.'}}]
});
DEM(19,'dem','TH','lực cản và lực nâng của chất lưu',[
  ['Lực cản của không khí tác dụng lên ô tô tăng khi tốc độ ô tô tăng.','Lực cản của không khí tác dụng lên ô tô không phụ thuộc tốc độ ô tô.','Tốc độ càng lớn, lực cản càng lớn.'],
  ['Vật có dạng thuôn dài chịu lực cản nhỏ hơn vật có mặt trước phẳng, cùng tiết diện.','Vật có mặt trước phẳng chịu lực cản nhỏ hơn vật có dạng thuôn dài, cùng tiết diện.','Dạng khí động học làm giảm lực cản.'],
  ['Mái chèo được làm bản to để tăng lực đẩy của nước.','Mái chèo được làm bản to để giảm lực đẩy của nước.','Bản to thì lực tương tác với nước lớn.'],
  ['Dù làm tăng lực cản của không khí khi rơi.','Dù làm giảm lực cản của không khí khi rơi.','Nhờ lực cản lớn mà người rơi chậm.'],
  ['Khí cầu bay lên khi lực đẩy của không khí lớn hơn trọng lực.','Khí cầu bay lên khi lực đẩy của không khí nhỏ hơn trọng lực.','Hợp lực phải hướng lên.'],
  ['Đi bộ dưới nước khó hơn đi trên cạn do nước có lực cản lớn hơn không khí.','Đi bộ dưới nước khó hơn đi trên cạn do trọng lượng người tăng lên.','Trọng lượng không đổi; lực cản của nước lớn hơn nhiều.']]);
DB(19,{
  d1:['TH',r=>{const m=r.pick([60,70,80,90]);return{d:`Một người nhảy dù có tổng khối lượng ${m} kg nhảy ra khỏi máy bay, một lúc sau thì mở dù. Lấy ${G_} = 10 m/s².`,i:[
    [`Trọng lượng của người và dù là ${10*m} N.`,`Trọng lượng của người và dù là ${m} N.`,`P = ${m}·10 = ${10*m} N.`],
    ['Khi chưa mở dù, tốc độ rơi càng lớn thì lực cản của không khí càng lớn.','Khi chưa mở dù, lực cản của không khí không đổi.','Lực cản phụ thuộc vào tốc độ.'],
    [`Khi người rơi đều, lực cản của không khí là ${10*m} N.`,'Khi người rơi đều, lực cản của không khí bằng 0.','Rơi đều thì lực cản cân bằng với trọng lực.'],
    ['Ngay sau khi mở dù, gia tốc của người hướng lên trên.','Ngay sau khi mở dù, gia tốc của người hướng xuống dưới.','Lực cản lớn hơn trọng lực nên hợp lực hướng lên, người rơi chậm dần.']]}}],
  d2:['VD',r=>{const [m,V]=r.pick([[2.7,1000],[1.35,500],[.54,200],[1.6,500]]),P=10*m,F=V*.01;return{d:`Một vật bằng kim loại khối lượng ${so(m)} kg, thể tích ${so(V)} cm³ được thả vào bể nước. Khối lượng riêng của nước là ${so(1000)} kg/m³, lấy ${G_} = 10 m/s².`,i:[
    [`Trọng lượng của vật là ${so(P)} N.`,`Trọng lượng của vật là ${so(m)} N.`,`P = ${so(m)}·10 = ${so(P)} N.`],
    [`Lực đẩy Archimedes khi vật chìm hoàn toàn là ${so(F)} N.`,`Lực đẩy Archimedes khi vật chìm hoàn toàn là ${so(P)} N.`,`F = 1&nbsp;000·${so(V)}·10⁻⁶·10 = ${so(F)} N.`],
    ['Vật chìm xuống đáy bể.','Vật nổi trên mặt nước.',`Trọng lượng ${so(P)} N lớn hơn lực đẩy ${so(F)} N.`],
    ['Khi đang chìm xuống, vật còn chịu lực cản của nước hướng lên.','Khi đang chìm xuống, vật chịu lực cản của nước hướng xuống.','Lực cản ngược chiều chuyển động.']]}}]
});
TA(19,{
  t1:['TH',r=>{const [m,T]=r.pick([[50,120],[75,180],[160,400],[60,150]]);return{d:`Một máy bay khối lượng ${m} tấn bay ngang với tốc độ không đổi. Lực đẩy của động cơ là ${so(T)} kN. Lấy ${G_} = 10 m/s².`,p:[
    ['Kể tên bốn lực tác dụng lên máy bay và nêu các cặp lực cân bằng.',[['Lực nâng cân bằng với trọng lực',.25],['Lực đẩy của động cơ cân bằng với lực cản của không khí',.25]]],
    ['Tính lực nâng và lực cản của không khí tác dụng lên máy bay.',[[`Lực nâng = P = ${m}·10³·10 N = ${so(10*m)} kN`,.25],[`Lực cản = ${T} kN`,.25]]]]}}],
  t2:['VD',r=>{const [m,F]=r.pick([[80,320],[70,280],[60,300],[90,360]]);return{d:`Một người nhảy dù có tổng khối lượng ${m} kg đang rơi thẳng đứng khi chưa mở dù, lực cản của không khí lúc đó là ${F} N. Lấy ${G_} = 10 m/s².`,p:[
    ['Tính gia tốc của người lúc đó.',[[`P − F<sub>c</sub> = ma`,.25],[`a = (${10*m} − ${F})/${m} = ${so((10*m-F)/m)} m/s²`,.25]]],
    ['Vì sao sau khi rơi một thời gian, tốc độ của người không tăng nữa?',[['Tốc độ tăng làm lực cản của không khí tăng',.25],['Khi lực cản cân bằng với trọng lực thì hợp lực bằng 0, người rơi đều',.25]]]]}}]
});

/* ---------------- Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học ---------------- */
LT(20,'cg','NB','phương pháp giải bài toán động lực học',[
  ['Bước đầu tiên là chọn vật khảo sát và biểu diễn các lực tác dụng lên vật.','Bước đầu tiên là thay số vào định luật 2 Newton.','Phải xác định vật và phân tích lực trước.'],
  ['Phương trình cơ bản là tổng vectơ các lực tác dụng lên vật bằng khối lượng nhân gia tốc.','Phương trình cơ bản là tổng độ lớn các lực tác dụng lên vật bằng khối lượng nhân gia tốc.','Các lực phải cộng theo quy tắc vectơ.'],
  ['Thường chọn một trục toạ độ theo hướng chuyển động của vật.','Trục toạ độ luôn phải chọn theo phương thẳng đứng.','Chọn trục theo hướng chuyển động để việc chiếu lực đơn giản.'],
  ['Khi chiếu lên trục, lực cùng chiều dương mang dấu cộng, ngược chiều dương mang dấu trừ.','Khi chiếu lên trục, mọi lực đều mang dấu cộng.','Dấu của hình chiếu tuỳ chiều của lực so với chiều dương.'],
  ['Khi vật trượt trên mặt phẳng ngang và lực kéo nằm ngang, lực pháp tuyến bằng trọng lượng của vật.','Khi vật trượt trên mặt phẳng ngang, lực pháp tuyến luôn bằng lực kéo.','Theo phương thẳng đứng: N = P.'],
  ['Hai vật nối với nhau bằng dây không dãn chuyển động với gia tốc có độ lớn bằng nhau.','Hai vật nối với nhau bằng dây không dãn luôn chuyển động với gia tốc khác nhau.','Dây không dãn nên trong cùng thời gian hai vật đi được quãng đường bằng nhau.']]);
LT(20,'ng','TH','vật trên mặt phẳng nghiêng góc α so với phương ngang',[
  ['Thành phần của trọng lực song song với mặt phẳng nghiêng có độ lớn mgsinα.','Thành phần của trọng lực song song với mặt phẳng nghiêng có độ lớn mgcosα.','mgcosα là thành phần vuông góc với mặt phẳng nghiêng.'],
  ['Lực pháp tuyến của mặt phẳng nghiêng tác dụng lên vật có độ lớn mgcosα (không có lực kéo khác).','Lực pháp tuyến của mặt phẳng nghiêng tác dụng lên vật luôn có độ lớn mg.','N cân bằng với thành phần vuông góc mgcosα.'],
  ['Nếu bỏ qua ma sát, gia tốc của vật trượt xuống là gsinα.','Nếu bỏ qua ma sát, gia tốc của vật trượt xuống phụ thuộc vào khối lượng của vật.','a = mgsinα/m = gsinα, không phụ thuộc m.'],
  ['Góc nghiêng càng lớn thì gia tốc trượt xuống càng lớn.','Góc nghiêng càng lớn thì gia tốc trượt xuống càng nhỏ.','sinα tăng khi α tăng từ 0° đến 90°.'],
  ['Khi vật trượt xuống, lực ma sát hướng dọc theo mặt phẳng nghiêng lên trên.','Khi vật trượt xuống, lực ma sát hướng dọc theo mặt phẳng nghiêng xuống dưới.','Lực ma sát trượt ngược chiều chuyển động.'],
  ['Khi có ma sát, gia tốc trượt xuống là a = g(sinα − μcosα).','Khi có ma sát, gia tốc trượt xuống là a = g(sinα + μcosα).','mgsinα − μmgcosα = ma.']]);
HD(20,{
  tt:['TH','Một vật được kéo lên dốc bằng lực song song với mặt dốc. Các lực tác dụng lên vật (có ma sát) gồm','trọng lực, lực pháp tuyến, lực kéo, lực ma sát.',['trọng lực, lực kéo.','lực pháp tuyến, lực kéo, lực ma sát.','trọng lực, lực pháp tuyến, lực kéo, lực quán tính.'],'Phải kể đủ trọng lực, lực do mặt dốc (pháp tuyến, ma sát) và lực kéo.'],
  hxien:['TH','Kéo vật trượt trên sàn ngang bằng lực F hướng chếch lên trên hợp với phương ngang góc α. Lực pháp tuyến do sàn tác dụng lên vật là',`${N_} = ${M_}${G_} ${MINUS} ${LF}sinα.`,[`${N_} = ${M_}${G_}.`,`${N_} = ${M_}${G_} + ${LF}sinα.`,`${N_} = ${M_}${G_} ${MINUS} ${LF}cosα.`],'Theo phương thẳng đứng: N + Fsinα = mg.'],
  ns:['NB','Vật trượt không ma sát trên mặt phẳng nghiêng góc α so với phương ngang có gia tốc',`${a_} = ${G_}sinα.`,[`${a_} = ${G_}cosα.`,`${a_} = ${G_}.`,`${a_} = ${G_}tanα.`],'mgsinα = ma.']
});
const HE20=tich([1,2,3,4,5,6],[1,2,3,4,5,6,8],[10,12,15,20,24,30,36,40]).map(([a,b,F])=>[a,b,F,F/(a+b)]).filter(x=>tk(x[3],x[1]*x[3])&&x[3]<=8);
BT(20,{
  keo:['TH',r=>{const [m,F,f,a]=r.pick(tich([2,4,5,10,20,50],[10,20,30,50,100,150],[4,5,8,10,20,30]).map(([m,F,f])=>[m,F,f,(F-f)/m]).filter(x=>x[3]>0&&x[3]<=6&&tk(x[3])));return{d:`Một vật khối lượng ${m} kg được kéo trên mặt phẳng nằm ngang bằng lực ${F} N theo phương ngang. Lực ma sát trượt tác dụng lên vật là ${f} N.${hinhLuc([[0,66,'F'],[180,46,'F<tspan dy="3" font-size="9">ms</tspan>'],[90,52,'N'],[270,52,'P']],{nen:1})}`,h:'gia tốc của vật',a,u:MS2,w:[F/m,(F+f)/m,f/m],s:`a = (F − F<sub>ms</sub>)/m = (${F} − ${f})/${m} = ${so(a)} m/s².`}}],
  F:['TH',r=>{const [m,k,a]=r.pick(tich([2,5,10,20,50],[.1,.2,.3,.25],[.5,1,2,1.5]).filter(([m,k,a])=>tk(m*a+10*m*k)));return{d:`Kéo một vật khối lượng ${m} kg trượt trên mặt phẳng nằm ngang bằng lực theo phương ngang, vật chuyển động với gia tốc ${so(a)} ${MS2}. Hệ số ma sát trượt là ${so(k)}. ${GT}`,h:'độ lớn lực kéo',a:m*a+10*m*k,u:'N',w:[m*a,10*m*k,Math.abs(m*a-10*m*k)||2*m*a],s:`F = ma + μmg = ${m}·${so(a)} + ${so(k)}·${m}·10 = ${so(m*a+10*m*k)} N.`}}],
  doc:['TH',r=>{const [t,m]=r.pick(tich([2,3,4,5,1.5],[1,2,5,10]));return{d:`Một vật khối lượng ${m} kg trượt không ma sát từ trạng thái nghỉ trên mặt phẳng nghiêng góc 30° so với phương ngang.${hinhNghieng(30,'30°')}${GT}`,h:`tốc độ của vật sau ${so(t)} s`,a:5*t,u:MS,w:[10*t,8.7*t,2.5*t],s:`a = gsin30° = 5 m/s²; v = at = 5·${so(t)} = ${so(5*t)} m/s.`}}],
  chan:['VD',r=>{const [L,v]=r.pick([[10,10],[2.5,5],[3.6,6],[4.9,7],[6.4,8],[1.6,4],[8.1,9],[14.4,12]]);return{d:`Một vật trượt không ma sát, không vận tốc ban đầu từ đỉnh mặt phẳng nghiêng dài ${so(L)} m, nghiêng góc 30° so với phương ngang.${hinhNghieng(30,'30°',{l:so(L)+' m'})}${GT}`,h:'tốc độ của vật ở chân mặt phẳng nghiêng',a:v,u:MS,w:[2*v,v*1.41,v/2],s:`a = 10·sin30° = 5 m/s²; v = √(2aL) = √(2·5·${so(L)}) = ${v} m/s.`}}],
  he:['VD',r=>{const [a,b,F,g]=r.pick(HE20);return{d:`Hai vật khối lượng ${M_}${sub(1)} = ${a} kg và ${M_}${sub(2)} = ${b} kg nối với nhau bằng dây nhẹ không dãn, đặt trên mặt phẳng nằm ngang rất nhẵn. Kéo vật thứ nhất bằng lực ${F} N theo phương ngang.`,h:'lực căng của dây nối hai vật',a:b*g,u:'N',w:[F,a*g===b*g?F/4:a*g,F/2===b*g?F*2:F/2],s:`a = ${F}/(${a} + ${b}) = ${so(g)} m/s²; vật thứ hai chuyển động nhờ lực căng: T = ${b}·${so(g)} = ${so(b*g)} N.`}}],
  rr:['VD',r=>{const [a,b]=r.pick([[3,2],[3,1],[6,4],[2.5,1.5],[5.5,4.5],[1.5,1],[4,1]]),g=10*(a-b)/(a+b);return{d:`Hai vật khối lượng ${so(a)} kg và ${so(b)} kg được nối bằng dây nhẹ, không dãn, vắt qua ròng rọc cố định nhẹ, không ma sát. Thả cho hai vật chuyển động. ${GT}`,h:'độ lớn gia tốc của mỗi vật',a:g,u:MS2,w:[10*b/a,10,g/2],s:`a = (m₁ − m₂)g/(m₁ + m₂) = (${so(a)} − ${so(b)})·10/${so(a+b)} = ${so(g)} m/s².`}}],
  xien:['VDC',r=>{const [m,F,k]=r.pick(tich([2,4,5,10],[10,20,30,40],[.1,.2,.25]).filter(([m,F,k])=>F/2<10*m&&F/2*1&&(F*.5-k*(10*m-F*.866))/m>.2));const a=(F*.5-k*(10*m-F*Math.sqrt(3)/2))/m;return{d:`Kéo vật khối lượng ${m} kg trượt trên sàn nằm ngang bằng lực ${F} N hướng chếch lên trên, hợp với phương ngang góc 60°. Hệ số ma sát trượt là ${so(k)}. ${GT}`,h:'gia tốc của vật',a,tr:1,u:MS2,w:[F*.5/m,(F*.5-k*10*m)/m,F/m],s:`N = mg − Fsin60° ≈ ${so(lam(10*m-F*Math.sqrt(3)/2,1))} N; a = (Fcos60° − μN)/m ≈ ${so(lam(a,1))} m/s².`}}],
  phms:['VDC',r=>{const [k,a]=r.pick([[.1,4.1],[.2,3.3],[.3,2.4],[.25,2.8],[.4,1.5]]);const x=10*(.5-k*Math.sqrt(3)/2);return{d:`Một vật trượt xuống mặt phẳng nghiêng góc 30° so với phương ngang. Hệ số ma sát trượt là ${so(k)}. ${GT}`,h:'gia tốc của vật',a:x,tr:1,u:MS2,w:[5,10*(.5-k),10*(.5+k*.866)],s:`a = g(sin30° − μcos30°) = 10·(0,5 − ${so(k)}·√3/2) ≈ ${so(lam(x,1))} m/s².`}}]
});
DB(20,{
  d1:['TH',r=>{const [m,F,k]=r.pick([[10,40,.2],[5,20,.2],[20,80,.25],[4,18,.25],[8,40,.3]]),f=10*m*k,a=(F-f)/m;return{d:`Kéo một thùng hàng khối lượng ${m} kg đang đứng yên trên sàn nằm ngang bằng lực ${F} N theo phương ngang, thùng trượt nhanh dần đều. Hệ số ma sát trượt là ${so(k)}, lấy ${G_} = 10 m/s².`,i:[
    [`Lực pháp tuyến do sàn tác dụng lên thùng là ${so(10*m)} N.`,`Lực pháp tuyến do sàn tác dụng lên thùng là ${so(F)} N.`,`N = P = ${so(10*m)} N.`],
    [`Lực ma sát trượt có độ lớn ${so(f)} N.`,`Lực ma sát trượt có độ lớn ${so(k*m)} N.`,`${so(k)}·${so(10*m)} = ${so(f)} N.`],
    [`Gia tốc của thùng là ${so(a)} m/s².`,`Gia tốc của thùng là ${so(F/m)} m/s².`,`(${F} − ${so(f)})/${m} = ${so(a)} m/s².`],
    [`Sau 4 s kể từ lúc bắt đầu kéo, thùng đi được ${so(8*a)} m.`,`Sau 4 s kể từ lúc bắt đầu kéo, thùng đi được ${so(16*a)} m.`,`s = ${so(a)}·4²/2 = ${so(8*a)} m.`]]}}],
  d2:['VD',r=>{const m=r.pick([1,2,4,5]),[L,v]=r.pick([[10,10],[2.5,5],[3.6,6],[6.4,8]]);return{d:`Một vật khối lượng ${m} kg được thả trượt không ma sát từ đỉnh mặt phẳng nghiêng dài ${so(L)} m, góc nghiêng 30°.${hinhNghieng(30,'30°')}Lấy ${G_} = 10 m/s².`,i:[
    [`Thành phần trọng lực song song với mặt phẳng nghiêng là ${5*m} N.`,`Thành phần trọng lực song song với mặt phẳng nghiêng là ${10*m} N.`,`mgsin30° = ${m}·10·0,5 = ${5*m} N.`],
    ['Gia tốc của vật là 5 m/s².','Gia tốc của vật là 10 m/s².','a = gsin30° = 5 m/s².'],
    [`Tốc độ của vật ở chân mặt phẳng nghiêng là ${v} m/s.`,`Tốc độ của vật ở chân mặt phẳng nghiêng là ${2*v} m/s.`,`v = √(2·5·${so(L)}) = ${v} m/s.`],
    ['Nếu dùng vật nặng hơn thì tốc độ ở chân mặt phẳng nghiêng không đổi.','Nếu dùng vật nặng hơn thì tốc độ ở chân mặt phẳng nghiêng lớn hơn.','Gia tốc gsinα không phụ thuộc khối lượng.']]}}]
});
TA(20,{
  t1:['TH',r=>{const [m,F,k]=r.pick([[10,40,.2],[5,20,.2],[20,80,.25],[4,18,.25],[8,40,.3]]),f=10*m*k,a=(F-f)/m;return{d:`Một vật khối lượng ${m} kg đang đứng yên trên sàn nằm ngang thì được kéo bằng lực ${F} N theo phương ngang. Hệ số ma sát trượt giữa vật và sàn là ${so(k)}, lấy ${G_} = 10 m/s².`,p:[
    ['Kể tên các lực tác dụng lên vật và tính lực ma sát trượt.',[['Trọng lực, lực pháp tuyến, lực kéo, lực ma sát trượt',.25],[`F<sub>ms</sub> = μmg = ${so(k)}·${m}·10 = ${so(f)} N`,.25]]],
    ['Tính gia tốc của vật và quãng đường vật đi trong 2 s đầu.',[[`a = (${F} − ${so(f)})/${m} = ${so(a)} m/s²`,.25],[`s = at²/2 = ${so(a)}·2²/2 = ${so(2*a)} m`,.25]]]]}}],
  t2:['VD',r=>{const [a,b,F,g]=r.pick(HE20.filter(x=>x[0]!==x[1]));return{d:`Hai xe lăn khối lượng ${a} kg và ${b} kg nối với nhau bằng dây nhẹ, không dãn, đặt trên mặt phẳng nằm ngang nhẵn. Kéo xe thứ nhất (${a} kg) bằng lực ${F} N theo phương ngang.`,p:[
    ['Tính gia tốc của hai xe.',[['Hai xe chuyển động cùng gia tốc: F = (m₁ + m₂)a',.25],[`a = ${F}/(${a} + ${b}) = ${so(g)} m/s²`,.25]]],
    ['Tính lực căng dây. Nếu dây chỉ chịu được lực căng bằng nửa giá trị này thì lực kéo lớn nhất là bao nhiêu?',[[`T = m₂a = ${b}·${so(g)} = ${so(b*g)} N`,.25],[`T tỉ lệ thuận với F nên lực kéo lớn nhất là ${so(F/2)} N`,.25]]]]}}]
});
