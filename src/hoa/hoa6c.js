/* ================================================================
   Khoa học tự nhiên 6 (phần Hoá học) – Bài 16 Hỗn hợp các chất, Bài 17 Tách chất khỏi hỗn hợp, SGK Kết nối tri thức
   ================================================================ */
LY_G=6;
{
/* ---------------- Bài 16. Hỗn hợp các chất ---------------- */
const P16=[
  ['Chất tinh khiết chỉ có một chất duy nhất.','Chất tinh khiết gồm hai chất trở lên.','Ví dụ: nước cất, bạc nguyên chất, bình khí oxygen.'],
  ['Hỗn hợp chứa từ hai chất trở lên.','Hỗn hợp chỉ chứa một chất duy nhất.','Ví dụ: nước đường, nước biển, không khí.'],
  ['Chất tinh khiết có những tính chất xác định.','Hỗn hợp luôn có tính chất xác định, không phụ thuộc thành phần.','Tính chất của hỗn hợp thay đổi theo thành phần các chất.'],
  ['Dung dịch là hỗn hợp đồng nhất của dung môi và chất tan.','Dung dịch là hỗn hợp không đồng nhất của dung môi và chất tan.','Ví dụ: nước đường, nước muối.'],
  ['Huyền phù gồm các hạt chất rắn lơ lửng trong chất lỏng.','Huyền phù gồm các giọt chất lỏng lơ lửng trong chất lỏng khác.','Chất lỏng lơ lửng trong chất lỏng khác là nhũ tương.'],
  ['Nhũ tương gồm các giọt chất lỏng lơ lửng trong một chất lỏng khác.','Nhũ tương gồm các hạt chất rắn tan hết trong chất lỏng.','Ví dụ: sữa, dầu ăn lắc với nước.'],
  ['Huyền phù và nhũ tương là hỗn hợp không đồng nhất.','Huyền phù và nhũ tương là hỗn hợp đồng nhất.','Dung dịch mới là hỗn hợp đồng nhất.']];
const P16t=[
  ['Thông thường, chất rắn tan nhiều hơn trong nước nóng.','Thông thường, chất rắn tan ít hơn trong nước nóng.','Ví dụ: đường tan nhiều hơn khi đun nóng nước.'],
  ['Chất khí tan trong nước nóng ít hơn trong nước lạnh.','Chất khí tan trong nước nóng nhiều hơn trong nước lạnh.','Khi đun nước, ta thấy bọt khí thoát ra.'],
  ['Khuấy, nghiền nhỏ giúp chất rắn tan nhanh hơn.','Khuấy, nghiền nhỏ làm chất rắn tan chậm hơn.','Chất rắn tiếp xúc nhiều hơn với nước.'],
  ['Đá vôi hầu như không tan trong nước.','Đá vôi tan rất nhiều trong nước.','Đường, muối ăn tan nhiều trong nước.'],
  ['Cá sống được trong nước nhờ có oxygen hoà tan trong nước.','Cá sống được trong nước nhờ có nitrogen hoà tan trong nước.','Oxygen hoà tan cần cho cá hô hấp.'],
  ['Bọt khí thoát ra khi mở chai nước ngọt là carbon dioxide.','Bọt khí thoát ra khi mở chai nước ngọt là oxygen.','Khí carbon dioxide được nén vào nước ngọt.']];
LT(16,'hh','NB','hỗn hợp, chất tinh khiết',P16);
LT(16,'tan','TH','sự hoà tan các chất',P16t);
DEM(16,'dem','NB','hỗn hợp, chất tinh khiết',P16);
DEM(16,'demt','TH','sự hoà tan các chất',P16t);
PL(16,'tk','NB',{n:'Chất (vật liệu)',p:'là chất tinh khiết',g:'Chất tinh khiết chỉ gồm một chất duy nhất.'},['Nước cất','Khí oxygen nguyên chất','Bạc nguyên chất','Kim cương'],['Nước biển','Nước cam','Không khí','Sữa tươi','Nước khoáng']);
PL(16,'ddg','TH',{n:'Hỗn hợp',p:'là dung dịch',g:'Dung dịch là hỗn hợp đồng nhất, trong suốt.'},['Nước đường','Nước muối','Giấm ăn','Cồn y tế 70°'],['Nước phù sa','Sữa tươi','Nước bột sắn dây','Dầu ăn lắc với nước','Nước cam ép có tép cam']);
PL(16,'hp','TH',{n:'Hỗn hợp',p:'là huyền phù',g:'Huyền phù gồm các hạt rắn lơ lửng trong chất lỏng.'},['Nước phù sa','Nước bột sắn dây vừa khuấy','Nước vôi sữa'],['Nước đường','Giấm ăn','Nước muối','Dầu ăn lắc với nước']);
NX(16,{
  dm:['TH',r=>{const L=[['nước đường','đường','nước'],['nước muối','muối ăn','nước'],['giấm ăn','acetic acid','nước'],['nước ngọt có gas','khí carbon dioxide và đường','nước'],['nước biển đã lọc trong','muối ăn và một số muối khác','nước']],[t,ct,d]=r.pick(L),k=r.int(0,1);return{q:`Trong ${t}, ${k?'dung môi':'chất tan chính'} là`,a:(k?d:ct)+'.',w:k?[ct+'.','không khí.','cốc đựng.']:[d+'.','không khí.',ct==='đường'?'muối ăn.':'dầu ăn.'],s:`${t.charAt(0).toUpperCase()+t.slice(1)}: dung môi là ${d}, chất tan chính là ${ct}.`}}],
  loai:['TH',r=>{const L=[['nước đường','Dung dịch.'],['nước muối','Dung dịch.'],['nước phù sa','Huyền phù.'],['bột mì khuấy trong nước','Huyền phù.'],['dầu ăn lắc với nước','Nhũ tương.'],['sữa tươi','Nhũ tương.']],[t,a]=r.pick(L);return{q:`Hỗn hợp ${t} thuộc loại nào sau đây?`,a,w:['Dung dịch.','Huyền phù.','Nhũ tương.','Chất tinh khiết.'].filter(x=>x!==a),s:{'Dung dịch.':'Chất tan phân bố đều trong nước tạo hỗn hợp đồng nhất, trong suốt.','Huyền phù.':'Các hạt rắn lơ lửng trong chất lỏng.','Nhũ tương.':'Các giọt chất lỏng lơ lửng trong chất lỏng khác.'}[a]}}]
});
CH(16,{
  tnh:['TH',[
    ['Cho 1 thìa đường vào cốc (1), 1 thìa bột sắn dây vào cốc (2) đều chứa nước, khuấy đều rồi để yên. Hiện tượng quan sát được là','cốc (1) trong suốt, cốc (2) đục và lắng cặn sau một thời gian.',['cả hai cốc đều trong suốt.','cốc (1) đục, cốc (2) trong suốt.','cả hai cốc đều có cặn ngay.'],'Nước đường là dung dịch, nước bột sắn dây là huyền phù.'],
    ['Cho vào ba ống nghiệm chứa nước lần lượt muối ăn, đường, bột đá vôi rồi lắc đều. Chất không tan là','bột đá vôi.',['muối ăn.','đường.','muối ăn và đường.'],'Đá vôi hầu như không tan trong nước.'],
    ['Khi hoà tan đường vào nước, đường','không biến đổi thành chất khác.',['biến thành nước.','biến thành muối.','biến thành chất khí.'],'Đường tách thành các hạt vô cùng nhỏ phân bố đều trong nước.'],
    ['Hơ vài giọt nước muối trên thìa inox đến khi nước bay hơi hết. Chất còn lại trên thìa là','muối ăn.',['đường.','nước.','cát.'],'Muối ăn không bay hơi.']]],
  ung:['VD',[
    ['Trên hộp sữa có ghi “Lắc đều trước khi sử dụng” vì sữa là','hỗn hợp không đồng nhất, một số thành phần có thể lắng xuống.',['chất tinh khiết.','dung dịch đồng nhất.','chất khí nén.'],'Lắc đều để các thành phần phân bố đều.'],
    ['Muốn pha nhanh nước chanh đường có đá, nên','cho đường vào nước, khuấy tan rồi mới cho đá.',['cho đá vào trước rồi mới cho đường.','cho đường và đá cùng lúc.','không cần khuấy.'],'Nước có đá lạnh làm đường tan chậm.'],
    ['Để biết một mẫu nước có phải nước tinh khiết không, có thể','đo nhiệt độ sôi xem có đúng 100 °C (ở áp suất khí quyển thông thường) không.',['nhìn màu sắc của nước.','nếm thử nước.','cân một cốc nước bất kì.'],'Chất tinh khiết có tính chất xác định.'],
    ['Khi trời nắng nóng, cá trong ao thường ngoi lên mặt nước vì','oxygen tan trong nước nóng ít hơn.',['oxygen tan trong nước nóng nhiều hơn.','cá thích ánh nắng.','nước trong ao lạnh đi.'],'Chất khí tan ít hơn khi nhiệt độ tăng.']]]
});
BT(16,{
  tyle:['TH',r=>{const a=r.pick([5,10,20,15]),b=r.pick([95,90,180,85,200]);return{d:`Hoà tan hết ${a} g muối ăn vào ${b} g nước.`,h:'khối lượng nước muối thu được',a:a+b,u:'g',w:[b-a,b,a+b+10],s:`${a} + ${b} = ${a+b} g.`}}],
  dg:['VD',r=>{const [t,m]=r.pick([[20,204],[100,487]]),V=r.pick([50,200,25,300]);return{d:`Ở ${t} °C, 100 mL nước hoà tan được tối đa ${m} g đường.`,h:`khối lượng đường tối đa hoà tan được trong ${V} mL nước ở ${t} °C`,a:m*V/100,u:'g',tr:1,w:[m*V/50,m*V/200===m?m/4:m*V/200,m+V],s:`${V} : 100·${m} = ${so(m*V/100)} g.`}}],
  duk:['VD',r=>{const V=r.pick([100,200,50]),x=r.pick([5,10,14]);const mx=36*V/100;return{d:`Ở 20 °C, 100 mL nước hoà tan được tối đa khoảng 36 g muối ăn. Cho ${so(mx+x)} g muối ăn vào ${V} mL nước ở 20 °C, khuấy kĩ.`,h:'khối lượng muối ăn không tan',a:x,u:'g',w:[mx,mx+x,2*x],s:`Muối tan tối đa: ${V} : 100·36 = ${so(mx)} g; không tan: ${so(mx+x)} − ${so(mx)} = ${x} g.`}}],
  ptr:['VDC',r=>{const [a,b]=r.pick([[9,991],[20,180],[25,225],[15,285],[30,270]]);return{d:`Pha ${a} g muối ăn với ${b} g nước được nước muối.`,h:'phần trăm khối lượng muối ăn trong nước muối',a:lam(a/(a+b)*100,3),u:'%',w:[lam(a/b*100,2)===lam(a/(a+b)*100,2)?a/2:lam(a/b*100,2),a/(a+b)*200,b/(a+b)*100],s:`${a} : (${a} + ${b})·100% = ${so(lam(a/(a+b)*100,3))}%.`}}],
  lanh:['VDC',r=>{const V=r.pick([100,200,50]);return{d:`100 mL nước hoà tan tối đa 487 g đường ở 100 °C và 204 g đường ở 20 °C. Hoà tan đường vào ${V} mL nước ở 100 °C đến khi không tan được nữa, rồi để nguội về 20 °C (coi lượng nước không đổi).`,h:'khối lượng đường tách ra khỏi dung dịch',a:283*V/100,u:'g',tr:1,w:[487*V/100,204*V/100,691*V/100],s:`(487 − 204)·${V}/100 = ${so(283*V/100)} g.`}}]
});
DB(16,{
  hai:['TH',r=>({d:'Cốc (1) chứa nước cất, cốc (2) chứa nước đường, cốc (3) chứa nước lẫn bột mì vừa khuấy.',i:[['Cốc (1) chứa chất tinh khiết.','Cốc (2) chứa chất tinh khiết.','Nước cất chỉ gồm một chất; nước đường, nước lẫn bột mì là hỗn hợp.'],['Cốc (2) chứa dung dịch.','Cốc (3) chứa dung dịch.','Nước đường là hỗn hợp đồng nhất.'],['Hỗn hợp trong cốc (3) là huyền phù.','Hỗn hợp trong cốc (3) là nhũ tương.','Các hạt bột mì (chất rắn) lơ lửng trong nước.'],['Để yên một thời gian, trong cốc (3) có lớp bột lắng xuống đáy.','Để yên một thời gian, trong cốc (2) có lớp đường lắng xuống đáy.','Hạt bột mì nặng hơn nước, lắng dần xuống.']]})],
  hoa:['TH',r=>({d:'Cho hai viên đường giống nhau: viên (1) vào cốc nước lạnh, viên (2) vào cốc nước nóng có cùng thể tích nước.',i:[['Viên đường (2) tan nhanh hơn.','Viên đường (1) tan nhanh hơn.','Nhiệt độ cao giúp đường tan nhanh.'],['Khuấy cốc (1) sẽ làm viên đường tan nhanh hơn.','Khuấy cốc (1) sẽ làm viên đường tan chậm hơn.','Khuấy giúp đường tiếp xúc nhiều hơn với nước.'],['Sau khi đường tan hết, nước đường ở hai cốc đều là dung dịch.','Sau khi đường tan hết, nước đường ở hai cốc đều là huyền phù.','Đường tan tạo hỗn hợp đồng nhất.'],['Lượng đường hoà tan tối đa ở cốc (2) nhiều hơn ở cốc (1).','Lượng đường hoà tan tối đa ở cốc (1) nhiều hơn ở cốc (2).','Đường tan nhiều hơn trong nước nóng.']]})],
  dgi:['VD',r=>{const V=r.pick([50,100,200]),mx=36*V/100;return{d:`Ở 20 °C, 100 mL nước hoà tan tối đa khoảng 36 g muối ăn. Một bạn cho ${so(mx+4)} g muối ăn vào ${V} mL nước ở 20 °C rồi khuấy kĩ.`,i:[[`Lượng muối tan tối đa là ${so(mx)} g.`,`Lượng muối tan tối đa là ${so(mx+4)} g.`,`${V} : 100·36 = ${so(mx)} g.`],['Có 4 g muối không tan.',`Toàn bộ ${so(mx+4)} g muối tan hết.`,`Muối tan tối đa ${so(mx)} g; không tan ${so(mx+4)} − ${so(mx)} = 4 g.`],['Thêm nước vào cốc thì phần muối còn lại có thể tan tiếp.','Thêm nước vào cốc thì muối tách ra nhiều hơn.','Nhiều nước hơn hoà tan được nhiều muối hơn.'],['Phần nước trong phía trên là dung dịch muối ăn.','Phần nước trong phía trên là nước tinh khiết.','Nước đã hoà tan muối.']]}}]
});
TA(16,{
  t1:['TH',r=>({d:'Cho các hỗn hợp: nước muối, nước phù sa, dầu ăn lắc với nước.',p:[['Mỗi hỗn hợp thuộc loại nào: dung dịch, huyền phù hay nhũ tương?',[['Nước muối: dung dịch',.25],['Nước phù sa: huyền phù; dầu ăn lắc với nước: nhũ tương',.25]]],['Hỗn hợp nào là hỗn hợp đồng nhất?',[['Nước muối',.25]]],['Chỉ ra dung môi và chất tan trong nước muối.',[['Dung môi: nước; chất tan: muối ăn',.25]]]]})],
  t2:['VD',r=>{const V=r.pick([200,300,50]);return{d:'Ở 20 °C, 100 mL nước hoà tan được tối đa 204 g đường; ở 100 °C hoà tan được tối đa 487 g đường.',p:[[`Tính khối lượng đường tối đa hoà tan được trong ${V} mL nước ở 20 °C.`,[[`${V} : 100·204 = ${so(V*2.04)} g`,.25]]],['Nhiệt độ ảnh hưởng thế nào đến khả năng hoà tan của đường?',[['Nhiệt độ càng cao, đường tan càng nhiều',.25]]],['Nêu hai cách khác giúp đường tan nhanh hơn trong nước.',[['Khuấy',.25],['Nghiền nhỏ đường',.25]]]]}}],
  t3:['VDC',r=>{const m=r.pick([500,1000,200]);return{d:`Nước muối sinh lí chứa 0,9% muối ăn về khối lượng. Một bạn cần pha ${so(m)} g nước muối sinh lí.`,p:[['Tính khối lượng muối ăn cần dùng.',[[`${so(m)}·0,9% = ${so(m*.009)} g`,.25]]],['Tính khối lượng nước cần dùng.',[[`${so(m)} − ${so(m*.009)} = ${so(m-m*.009)} g`,.25]]],['Nêu các bước pha.',[['Cân muối ăn và lượng nước đã tính',.25],['Cho muối vào nước, khuấy đều đến khi tan hết',.25]]]]}}]
});
/* ---------------- Bài 17. Tách chất khỏi hỗn hợp ---------------- */
const P17=[
  ['Có thể tách các chất ra khỏi hỗn hợp dựa trên sự khác nhau về tính chất của chúng.','Có thể tách các chất ra khỏi hỗn hợp khi các chất có tính chất giống hệt nhau.','Ví dụ: khác nhau về tính tan, khả năng bay hơi, nặng nhẹ.'],
  ['Phương pháp lọc dùng để tách chất rắn không tan ra khỏi chất lỏng.','Phương pháp lọc dùng để tách muối ăn đã tan ra khỏi nước muối.','Muối đã tan đi qua được giấy lọc.'],
  ['Phương pháp cô cạn dùng để tách chất rắn tan, khó bay hơi ra khỏi dung dịch.','Phương pháp cô cạn dùng để tách hai chất lỏng không tan vào nhau.','Đun cho nước bay hơi hết, còn lại chất rắn.'],
  ['Phương pháp chiết dùng để tách các chất lỏng không tan vào nhau.','Phương pháp chiết dùng để tách đường ra khỏi nước đường.','Ví dụ: tách dầu ăn khỏi nước bằng phễu chiết.'],
  ['Các hạt bùn, đất nặng hơn nước nên lắng xuống khi để yên nước đục.','Các hạt bùn, đất nhẹ hơn nước nên nổi lên khi để yên nước đục.','Đó là phương pháp lắng.'],
  ['Giấy lọc giữ lại các hạt rắn có kích thước lớn hơn lỗ của giấy lọc.','Giấy lọc giữ lại nước và cho các hạt rắn đi qua.','Nước và chất tan đi qua lỗ nhỏ của giấy lọc.'],
  ['Trong phễu chiết chứa dầu ăn và nước, dầu ăn nổi ở phía trên.','Trong phễu chiết chứa dầu ăn và nước, nước nổi ở phía trên.','Dầu ăn nhẹ hơn nước.']];
LT(17,'tc','NB','tách chất khỏi hỗn hợp',P17);
DEM(17,'dem','TH','tách chất khỏi hỗn hợp',P17);
LT(17,'ud','TH','ứng dụng của các cách tách chất',[
  ['Làm muối từ nước biển là quá trình làm bay hơi nước.','Làm muối từ nước biển là quá trình lọc nước.','Nước bay hơi, muối ăn còn lại.'],
  ['Khẩu trang ngăn bụi hoạt động tương tự như lọc.','Khẩu trang ngăn bụi hoạt động tương tự như cô cạn.','Lớp vải giữ lại các hạt bụi.'],
  ['Phù sa trong nước sông lắng xuống là hiện tượng tách chất trong tự nhiên.','Phù sa trong nước sông lắng xuống là quá trình cô cạn.','Hạt phù sa nặng hơn nước.'],
  ['Pha trà bằng túi lọc giúp giữ lại bã trà.','Pha trà bằng túi lọc giúp nước bay hơi nhanh.','Túi lọc giữ bã trà, nước trà đi qua.'],
  ['Có thể dùng nam châm để tách bột sắt ra khỏi bột lưu huỳnh.','Có thể dùng nam châm để tách đường ra khỏi muối ăn.','Sắt bị nam châm hút.']]);
const PP=['Lọc','Cô cạn','Chiết','Dùng nam châm'];
const HH=[['cát lẫn trong nước',0,'cát không tan trong nước'],['muối ăn đã tan trong nước',1,'nước bay hơi khi đun nóng, muối ăn thì không'],['dầu ăn lẫn nước',2,'dầu ăn và nước không tan vào nhau, tách thành hai lớp'],['mạt sắt lẫn trong cát',3,'sắt bị nam châm hút, cát thì không'],['đất lẫn trong nước',0,'đất không tan trong nước'],['xăng lẫn nước',2,'xăng và nước không tan vào nhau, tách thành hai lớp'],['muối ăn trong nước biển đã lọc trong',1,'nước bay hơi, muối ăn thì không'],['vụn sắt lẫn trong mùn cưa',3,'sắt bị nam châm hút, mùn cưa thì không'],['bột đá vôi lẫn trong nước',0,'bột đá vôi không tan trong nước']];
NX(17,{
  ppt:['TH',r=>{const [t,i,g]=r.pick(HH);return{q:`Cách nào sau đây phù hợp nhất để tách riêng các chất trong hỗn hợp ${t}?`,a:PP[i]+'.',w:PP.filter((x,j)=>j!==i).map(x=>x+'.'),s:`Vì ${g} nên dùng cách: ${PP[i].charAt(0).toLowerCase()+PP[i].slice(1)}.`}}],
  coso:['TH',r=>{const L=[['lọc','tính tan trong nước (kích thước hạt)'],['cô cạn','khả năng bay hơi'],['chiết','khả năng tan vào nhau của hai chất lỏng'],['dùng nam châm','khả năng bị nam châm hút']],i=r.int(0,3),h=x=>x.charAt(0).toUpperCase()+x.slice(1)+'.';return{q:`Cách ${L[i][0]} dựa vào sự khác nhau về tính chất nào của các chất trong hỗn hợp?`,a:h(L[i][1]),w:L.filter((x,j)=>j!==i).map(x=>h(x[1])),s:`Cách ${L[i][0]} dựa vào sự khác nhau về ${L[i][1]}.`}}]
});
PL(17,'loc','TH',{n:'Hỗn hợp',p:'có thể tách chất bằng cách lọc',g:'Lọc dùng để tách chất rắn không tan ra khỏi chất lỏng.'},['Nước lẫn cát','Nước lẫn đất','Nước lẫn bột đá vôi','Nước lẫn bã cà phê'],['Nước muối','Nước đường','Cồn lẫn nước','Dầu ăn lẫn nước']);
CH(17,{
  dcu:['NB',[
    ['Dụng cụ nào sau đây dùng để tách hai chất lỏng không tan vào nhau?','Phễu chiết.',['Giấy lọc.','Nam châm.','Đèn cồn.'],'Mở khoá phễu chiết để chất lỏng nặng hơn chảy xuống trước.'],
    ['Để lọc đất ra khỏi nước trong phòng thí nghiệm, cần có','phễu và giấy lọc.',['phễu chiết và nam châm.','đèn cồn và bát sứ.','nhiệt kế và cân.'],'Giấy lọc giữ lại đất.'],
    ['Để tách muối ăn khỏi nước muối bằng cách cô cạn, cần có','đèn cồn, bát sứ.',['phễu chiết.','giấy lọc, phễu.','nam châm.'],'Đun nóng cho nước bay hơi hết.'],
    ['Quá trình làm muối ở các ruộng muối dựa trên phương pháp','cho nước bay hơi.',['lọc.','chiết.','dùng nam châm.'],'Nắng và gió làm nước biển bay hơi.']]],
  tnl:['TH',[
    ['Khi mở khoá phễu chiết chứa hỗn hợp dầu ăn và nước đã tách lớp, chất chảy ra trước là','nước.',['dầu ăn.','cả hai cùng chảy ra.','không khí.'],'Nước nặng hơn nên ở lớp dưới.'],
    ['Khi chiết dầu ăn khỏi nước, cần mở khoá phễu chiết từ từ để','dễ dừng lại đúng lúc hết nước, dầu ăn không lẫn vào.',['nước bay hơi hết.','dầu ăn tan trong nước.','phễu không bị nóng.'],'Khi mặt phân cách chạm khoá thì vặn khoá lại.'],
    ['Rót nước lẫn đất qua phễu có giấy lọc, chất lỏng thu được ở cốc hứng','trong hơn nước ban đầu.',['đục hơn nước ban đầu.','có nhiều đất hơn.','chuyển sang màu đỏ.'],'Đất bị giữ lại trên giấy lọc.'],
    ['Nước sau khi lọc qua giấy lọc có chắc chắn là nước tinh khiết không?','Không, vì có thể còn các chất đã tan trong nước.',['Có, vì giấy lọc giữ lại mọi chất.','Có, vì nước đã trong suốt.','Không, vì giấy lọc làm bẩn nước.'],'Các chất tan đi qua được giấy lọc.']]],
  qtr:['VD',[
    ['Trình tự nào sau đây đúng để tách riêng muối ăn từ hỗn hợp muối ăn và cát?','Hoà tan vào nước, lọc, cô cạn nước lọc.',['Cô cạn, lọc, hoà tan vào nước.','Lọc, hoà tan vào nước, chiết.','Dùng nam châm, hoà tan, chiết.'],'Muối tan, cát không tan: lọc bỏ cát rồi cô cạn nước lọc thu được muối.'],
    ['Để tách riêng ba chất trong hỗn hợp bột sắt, muối ăn, cát, trình tự hợp lí là','dùng nam châm, hoà tan vào nước, lọc, cô cạn.',['chiết, lọc, cô cạn, dùng nam châm.','cô cạn, chiết, lọc, dùng nam châm.','lọc, chiết, cô cạn, hoà tan vào nước.'],'Nam châm hút sắt; hoà tan, lọc tách cát; cô cạn thu muối.'],
    ['Dầu tràn trên mặt biển được thu gom bằng phao quây và máy hút vì dầu','nhẹ hơn nước và không tan trong nước.',['nặng hơn nước.','tan tốt trong nước biển.','bay hơi ngay lập tức.'],'Dầu nổi thành lớp trên mặt nước.'],
    ['Máy lọc không khí giúp giảm bụi trong phòng nhờ','màng lọc giữ lại các hạt bụi.',['làm bay hơi các hạt bụi.','hoà tan bụi vào nước.','dùng nam châm hút bụi.'],'Các hạt bụi lớn hơn lỗ màng lọc bị giữ lại.']]]
});
BT(17,{
  muoib:['TH',r=>{const V=r.pick([2,5,10,20]),c=r.pick([35,30]);return{d:`Mỗi lít nước biển chứa khoảng ${c} g muối ăn.`,h:`khối lượng muối ăn thu được khi làm bay hơi hết nước của ${V} L nước biển`,a:c*V,u:'g',w:[c+V,c*V*2,c*V/2],s:`${c}·${V} = ${c*V} g.`}}],
  cat:['TH',r=>{const m=r.pick([50,80,100]),c=r.pick([12,18,20,35]);return{d:`Cho ${m} g hỗn hợp muối ăn và cát vào nước dư, khuấy kĩ, lọc, rửa và sấy khô phần rắn trên giấy lọc được ${c} g.`,h:'khối lượng muối ăn trong hỗn hợp',a:m-c,u:'g',w:[c,m+c,m-c-5],s:`Phần rắn không tan là cát (${c} g); muối ăn: ${m} − ${c} = ${m-c} g.`}}],
  ptc:['VD',r=>{const [m,c]=r.pick([[50,10],[80,20],[40,10],[25,5],[200,50]]);return{d:`Hoà tan ${m} g muối lẫn cát vào nước, lọc và cô cạn nước lọc thu được ${m-c} g muối ăn khan.`,h:'phần trăm khối lượng muối ăn trong hỗn hợp ban đầu',a:(m-c)/m*100,u:'%',w:[c/m*100,(m-c)/m*50,(m-c)/m*100-10],s:`${m-c} : ${m}·100% = ${so((m-c)/m*100)}%.`}}],
  ruong:['VDC',r=>{const a=r.pick([20,30]),b=r.pick([10,20]),h=r.pick([10,20]),c=r.pick([25,30]);const V=a*b*h/100;return{d:`Một ruộng muối hình chữ nhật dài ${a} m, rộng ${b} m chứa lớp nước biển dày ${h} cm. Mỗi mét khối nước biển chứa ${c} kg muối ăn, thu hồi được 90% lượng muối.`,h:'khối lượng muối ăn thu được',a:lam(V*c*.9,3),u:'kg',w:[V*c,V*c*.1,V*c*9],s:`Thể tích nước biển: ${a}·${b}·${so(h/100)} = ${so(V)} m^{3}; muối: ${so(V)}·${c}·90% = ${so(lam(V*c*.9,3))} kg.`}}],
  hh3:['VDC',r=>{const a=r.pick([5,8,12]),b=r.pick([10,15]),c=r.pick([20,25]);return{d:`Có ${a+b+c} g hỗn hợp gồm bột sắt, cát và muối ăn. Dùng nam châm hút được ${a} g bột sắt. Hoà tan phần còn lại vào nước, lọc và sấy khô phần không tan được ${b} g.`,h:'khối lượng muối ăn thu được khi cô cạn nước lọc',a:c,u:'g',w:[b+c,a+c,a+b],s:`Muối ăn: ${a+b+c} − ${a} − ${b} = ${c} g.`}}]
});
DB(17,{
  mc:['TH',r=>({d:'Một học sinh tách muối ăn ra khỏi hỗn hợp muối ăn và cát theo các bước: (1) cho hỗn hợp vào nước, khuấy kĩ; (2) lọc hỗn hợp; (3) đun nóng nước lọc đến khi nước bay hơi hết.',i:[['Ở bước (1), muối ăn tan còn cát không tan.','Ở bước (1), cát tan còn muối ăn không tan.','Muối ăn tan trong nước, cát không tan trong nước.'],['Ở bước (2), cát bị giữ lại trên giấy lọc.','Ở bước (2), muối ăn bị giữ lại trên giấy lọc.','Muối đã tan nên đi qua giấy lọc.'],['Bước (3) là phương pháp cô cạn.','Bước (3) là phương pháp chiết.','Làm bay hơi nước để thu muối.'],['Chất rắn thu được sau bước (3) là muối ăn.','Chất rắn thu được sau bước (3) là cát.','Muối ăn không bay hơi khi đun nước.']]})],
  chiet:['TH',r=>({d:'Rót hỗn hợp dầu ăn và nước đã lắc mạnh vào phễu chiết, để yên vài phút rồi mở khoá phễu.',i:[['Sau khi để yên, hỗn hợp tách thành hai lớp.','Sau khi để yên, dầu ăn tan hết vào nước.','Dầu ăn và nước không tan vào nhau.'],['Dầu ăn ở lớp trên.','Dầu ăn ở lớp dưới.','Dầu ăn nhẹ hơn nước.'],['Nước chảy xuống cốc trước.','Dầu ăn chảy xuống cốc trước.','Lớp dưới chảy ra trước.'],['Có thể dùng cách này để tách xăng ra khỏi nước.','Có thể dùng cách này để tách cồn ra khỏi nước.','Xăng không tan trong nước, cồn tan trong nước.']]})],
  locn:['VD',r=>({d:'Ở vùng lũ, người dân làm nước đục trong hơn bằng cách để lắng rồi cho nước chảy qua các lớp cát, sỏi, than hoạt tính.',i:[['Để lắng giúp các hạt đất, bùn nặng hơn nước chìm xuống đáy.','Để lắng giúp các hạt đất, bùn tan hết vào nước.','Hạt nặng hơn nước lắng xuống.'],['Các lớp cát, sỏi giữ lại những hạt rắn nhỏ còn lơ lửng.','Các lớp cát, sỏi làm nước bay hơi.','Đây là quá trình lọc.'],['Nước thu được vẫn cần đun sôi trước khi uống.','Nước thu được là nước tinh khiết, uống được ngay.','Vi khuẩn và chất tan có thể vẫn còn.'],['Lắng và lọc là hai cách tách chất khỏi hỗn hợp.','Lắng và lọc là hai cách tạo ra chất mới.','Các chất không biến đổi thành chất khác.']]})]
});
TA(17,{
  t1:['TH',r=>{const L=r.shuffle(HH).slice(0,4);return{d:'Nêu cách phù hợp để tách các chất trong mỗi hỗn hợp sau và giải thích ngắn gọn:',p:L.map(([t,i,g])=>[`${t.charAt(0).toUpperCase()+t.slice(1)}.`,[[`${PP[i]}, vì ${g}`,.25]]])}}],
  t2:['VD',r=>({d:'Muối ăn bị lẫn cát.',p:[['Trình bày các bước để thu được muối ăn sạch.',[['Hoà tan hỗn hợp vào nước, khuấy kĩ',.25],['Lọc để tách cát',.25],['Cô cạn nước lọc, thu được muối ăn',.25]]],['Cách tách trên dựa vào sự khác nhau nào giữa muối ăn và cát?',[['Muối ăn tan trong nước, cát không tan',.25]]]]})],
  t3:['VDC',r=>{const V=r.pick([10,20,50]),c=r.pick([25,30,35]);return{d:`Mỗi mét khối nước biển chứa khoảng ${c} kg muối ăn. Người ta đưa ${V} m^{3} nước biển vào ruộng muối, thu hồi được 80% lượng muối.`,p:[['Tính khối lượng muối ăn có trong lượng nước biển trên.',[[`${V}·${c} = ${V*c} kg`,.25]]],['Tính khối lượng muối ăn thu được.',[[`${V*c}·80% = ${so(V*c*.8)} kg`,.25]]],['Vì sao người ta thường làm muối vào những ngày nắng, có gió?',[['Nắng và gió làm nước bay hơi nhanh hơn',.25]]],['Muối thu được có phải là chất tinh khiết không? Vì sao?',[['Không, vì còn lẫn các muối khác và tạp chất',.25]]]]}}]
});
}
