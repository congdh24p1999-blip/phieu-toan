/* ================================================================
   Vật lí 6 (phần Vật lí của Khoa học tự nhiên 6): Chương VIII Lực trong đời sống (Bài 40 – 45)
   Hình: hinhBDL (biểu diễn lực), hinhLXo (lò xo treo vật) ở ly-nen.js. Hệ thức P = 10m cho sẵn trong đề như SGK (gần đúng).
   ================================================================ */
LY_G=6;
{
const duoi=(n,L,r)=>r.shuffle(L).slice(0,n);
const DM=(r,L,n6=6,m=4)=>{const n=r.int(1,m),A=r.shuffle(r.shuffle(L.filter(x=>x[1])).slice(0,n).concat(r.shuffle(L.filter(x=>!x[1])).slice(0,n6-n)));return{n,ds:A.map(x=>x[0]).join('; '),dg:A.filter(x=>x[1]).map(x=>x[0]).join('; ')}};
/* ---------------- Bài 40. Lực là gì? ---------------- */
const LG=[
  ['Lực là sự đẩy hoặc sự kéo của vật này lên vật khác.','Lực là khối lượng của một vật.','Tác dụng đẩy hoặc kéo của vật này lên vật khác gọi là lực.'],
  ['Lực tác dụng lên vật có thể làm thay đổi tốc độ của vật.','Lực không bao giờ làm thay đổi tốc độ của vật.','Ví dụ đạp phanh làm xe chạy chậm lại.'],
  ['Lực tác dụng lên vật có thể làm đổi hướng chuyển động của vật.','Lực không thể làm đổi hướng chuyển động của vật.','Ví dụ dùng vợt đánh trả quả bóng bàn.'],
  ['Lực tác dụng lên vật có thể làm vật bị biến dạng.','Lực không thể làm vật bị biến dạng.','Ví dụ bóp quả bóng cao su thì bóng bị bẹp.'],
  ['Lực có thể vừa làm vật biến dạng vừa làm thay đổi chuyển động của vật.','Lực chỉ làm vật biến dạng, không làm thay đổi chuyển động của vật.','Ví dụ dùng chân sút mạnh quả bóng.'],
  ['Khi nâng một thùng hàng lên, tay ta đã tác dụng lực vào thùng hàng.','Khi nâng một thùng hàng lên, tay ta không tác dụng lực vào thùng hàng.','Tay đẩy (hoặc kéo) thùng hàng lên trên.']];
const TX=[
  ['Lực tiếp xúc xuất hiện khi vật gây ra lực chạm vào vật chịu tác dụng của lực.','Lực tiếp xúc xuất hiện khi hai vật ở xa nhau.','Hai vật không chạm nhau mà vẫn có lực là lực không tiếp xúc.'],
  ['Lực của nam châm hút đinh sắt khi chưa chạm vào đinh là lực không tiếp xúc.','Lực của nam châm hút đinh sắt khi chưa chạm vào đinh là lực tiếp xúc.','Nam châm hút đinh từ xa, không cần chạm vào.'],
  ['Lực của tay đẩy cánh cửa là lực tiếp xúc.','Lực của tay đẩy cánh cửa là lực không tiếp xúc.','Tay chạm vào cánh cửa.'],
  ['Lực hút của Trái Đất lên quả táo đang rơi là lực không tiếp xúc.','Lực hút của Trái Đất lên quả táo đang rơi là lực tiếp xúc.','Quả táo đang rơi không chạm vào Trái Đất.'],
  ['Lực của chân sút vào quả bóng là lực tiếp xúc.','Lực của chân sút vào quả bóng là lực không tiếp xúc.','Chân chạm vào bóng.'],
  ['Hai nam châm có thể đẩy nhau khi chưa chạm vào nhau.','Hai nam châm chỉ đẩy nhau khi chạm vào nhau.','Lực giữa hai nam châm là lực không tiếp xúc.']];
LT(40,'lg','NB','lực và tác dụng của lực',LG);
LT(40,'tx','TH','lực tiếp xúc và lực không tiếp xúc',TX);
HD(40,{
  kn:['NB','Tác dụng đẩy hoặc kéo của vật này lên vật khác gọi là','lực.',['khối lượng.','thể tích.','nhiệt độ.'],'Lực là sự đẩy hoặc sự kéo.'],
  bung:['TH','Khi dùng tay đè lên miếng xốp, lực của tay làm miếng xốp','bị biến dạng.',['nặng hơn.','nóng chảy.','đổi màu.'],'Miếng xốp bị lõm xuống, tức là bị biến dạng.'],
  ph:['TH','Khi đạp phanh xe đạp đang chạy, lực của má phanh làm','xe chạy chậm lại.',['xe chạy nhanh lên.','xe nặng thêm.','xe nhẹ đi.'],'Lực làm thay đổi tốc độ của xe.'],
  dong:['TH','Quả bóng bàn bay tới đập vào vợt rồi bật trở lại. Lực của vợt đã làm quả bóng','thay đổi hướng chuyển động.',['đứng yên mãi mãi.','tăng khối lượng.','mất hết khối lượng.'],'Bóng bật trở lại nên hướng chuyển động thay đổi.'],
  dk:['NB','Động tác nào sau đây tác dụng lực <b>kéo</b>?','Dùng dây lôi xe trượt về phía mình.',['Dùng tay ấn nút chuông.','Dùng chân sút bóng.','Dùng vai đẩy tủ.'],'Lôi vật về phía mình là tác dụng lực kéo.'],
  kt:['TH','Lực nào sau đây là lực không tiếp xúc?','Lực nam châm hút viên bi sắt đặt cách nó 2 cm.',['Lực của tay bóp quả bóng.','Lực của búa đóng đinh.','Lực của gió đẩy cánh buồm.'],'Nam châm và viên bi không chạm vào nhau.'],
  ca2:['VD','Dùng chân sút mạnh vào quả bóng đang nằm yên trên sân. Lực của chân làm quả bóng','vừa bị biến dạng, vừa chuyển động.',['chỉ bị biến dạng.','chỉ thay đổi khối lượng.','không thay đổi gì.'],'Lúc chạm chân bóng bị bẹp đi, đồng thời bắt đầu chuyển động.']
});
const TDL=[['Kéo dãn dây cao su','biến dạng'],['Bóp méo hộp giấy','biến dạng'],['Uốn cong chiếc thước nhựa','biến dạng'],['Đạp phanh khi xe đang chạy','thay đổi tốc độ'],['Đẩy chiếc xe đang đứng yên cho nó chạy','thay đổi tốc độ'],['Bẻ lái cho xe rẽ sang phải','thay đổi hướng chuyển động'],['Dùng vợt đánh trả quả cầu lông','thay đổi hướng chuyển động']];
const TXL=[['tay đẩy cánh cửa',1],['chân sút quả bóng',1],['búa đóng vào đinh',1],['gió thổi vào cánh buồm',1],['người kéo xe bằng dây',1],['nam châm hút đinh từ xa',0],['Trái Đất hút quả táo đang rơi',0],['hai nam châm đẩy nhau khi chưa chạm nhau',0],['Trái Đất hút Mặt Trăng',0],['thước nhựa đã cọ xát hút vụn giấy ở gần',0]];
NX(40,{
  td:['TH',r=>{const x=r.pick(TDL),k=x[1];return{q:`“${x[0]}” cho thấy rõ nhất tác dụng nào của lực?`,a:`Làm vật ${k}.`,w:['biến dạng','thay đổi tốc độ','thay đổi hướng chuyển động'].filter(y=>y!==k).map(y=>`Làm vật ${y}.`).concat('Làm vật thay đổi khối lượng.'),s:`${x[0]}: lực làm vật ${k}.`}}],
  tl:['TH',r=>{const y=r.int(0,1),a=r.pick(TXL.filter(x=>x[1]===y)),W=duoi(3,TXL.filter(x=>x[1]!==y),r);return{q:`Trường hợp nào sau đây xuất hiện lực ${y?'':'không '}tiếp xúc?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`${hoa1(a[0])}: hai vật ${y?'chạm vào nhau':'không chạm vào nhau'}.`}}]
});
BT(40,{
  dem:['TH',r=>{const {n,ds,dg}=DM(r,TXL,5,4);return{d:`Cho các trường hợp: ${ds}.`,h:'số trường hợp xuất hiện lực tiếp xúc',a:n,u:'trường hợp',w:[],s:`Lực tiếp xúc: ${dg}.`}},'tln'],
  dbd:['NB',r=>{const {n,ds,dg}=DM(r,TDL.map(x=>[x[0].charAt(0).toLowerCase()+x[0].slice(1),+(x[1]==='biến dạng')]),5,3);return{d:`Cho các việc làm: ${ds}.`,h:'số việc làm cho thấy rõ nhất lực làm vật biến dạng',a:n,u:'việc',w:[],s:`Lực làm vật biến dạng: ${dg}.`}},'tln']
});
DEM(40,'dem1','TH','lực và tác dụng của lực',LG);
DEM(40,'dem2','VD','lực tiếp xúc và lực không tiếp xúc',TX);
DB(40,{
  d1:['TH',()=>({d:'Một thủ môn dùng tay bắt quả bóng đang bay về phía khung thành.',i:[
    ['Tay thủ môn đã tác dụng lực lên quả bóng.','Tay thủ môn không tác dụng lực lên quả bóng.','Muốn bóng dừng lại phải có lực tác dụng.'],
    ['Lực của tay làm quả bóng dừng lại.','Lực của tay làm quả bóng bay nhanh hơn.','Tốc độ của bóng giảm về 0.'],
    ['Lực của tay lên bóng là lực tiếp xúc.','Lực của tay lên bóng là lực không tiếp xúc.','Tay chạm vào bóng.'],
    ['Khi bị giữ chặt, quả bóng có thể bị biến dạng.','Khi bị giữ chặt, quả bóng tăng khối lượng.','Lực có thể làm vật biến dạng, không làm thay đổi khối lượng của bóng.']]})],
  d2:['VD',()=>({d:'Đặt một viên bi sắt trên mặt bàn nhẵn rồi đưa từ từ một thanh nam châm lại gần, viên bi lăn về phía nam châm và dính vào nam châm.',i:[
    ['Khi viên bi chưa chạm nam châm, lực hút của nam châm là lực không tiếp xúc.','Khi viên bi chưa chạm nam châm, nam châm không tác dụng lực lên viên bi.','Viên bi lăn được là do nam châm hút từ xa.'],
    ['Lực hút của nam châm làm viên bi thay đổi tốc độ.','Lực hút của nam châm không làm thay đổi tốc độ của viên bi.','Viên bi đang đứng yên thì chuyển động.'],
    ['Thay viên bi sắt bằng viên bi thuỷ tinh thì viên bi không bị hút.','Thay viên bi sắt bằng viên bi thuỷ tinh thì viên bi vẫn bị hút.','Nam châm không hút thuỷ tinh.'],
    ['Trái Đất cũng đang hút viên bi.','Trái Đất chỉ hút các vật đang rơi.','Mọi vật trên mặt đất đều chịu lực hút của Trái Đất.']]})]
});
TA(40,{
  t1:['TH',()=>({d:'',p:[
    ['Lực là gì? Nêu một ví dụ về lực đẩy.',[['Lực là sự đẩy hoặc sự kéo của vật này lên vật khác',.25],['Nêu đúng một ví dụ, chẳng hạn tay đẩy xe hàng',.25]]],
    ['Nêu một ví dụ lực làm vật biến dạng và một ví dụ lực làm vật thay đổi hướng chuyển động.',[['Nêu đúng ví dụ làm vật biến dạng, chẳng hạn bóp quả bóng cao su',.25],['Nêu đúng ví dụ làm vật đổi hướng, chẳng hạn vợt đánh trả quả bóng bàn',.25]]]]})],
  t2:['VD',()=>({d:'Quả táo chín rời khỏi cành và rơi xuống bãi cỏ, đè bẹp ngọn cỏ.',p:[
    ['Lực nào làm quả táo rơi? Đó là lực tiếp xúc hay lực không tiếp xúc?',[['Lực hút của Trái Đất',.25],['Lực không tiếp xúc, vì khi rơi quả táo không chạm vào Trái Đất',.25]]],
    ['Lực của quả táo làm ngọn cỏ bị bẹp là loại lực gì? Lực này gây ra tác dụng gì lên ngọn cỏ?',[['Lực tiếp xúc, vì quả táo chạm vào ngọn cỏ',.25],['Làm ngọn cỏ bị biến dạng',.25]]]]})]
});

/* ---------------- Bài 41. Biểu diễn lực ---------------- */
const BDL=[
  ['Mũi tên biểu diễn lực có gốc đặt tại điểm vật chịu lực tác dụng.','Mũi tên biểu diễn lực có gốc đặt ở vị trí tuỳ ý.','Gốc mũi tên là điểm đặt của lực.'],
  ['Hướng của mũi tên cho biết phương và chiều của lực.','Hướng của mũi tên cho biết khối lượng của vật.','Mũi tên chỉ phương, chiều kéo hoặc đẩy.'],
  ['Chiều dài của mũi tên biểu diễn độ lớn của lực theo tỉ xích.','Chiều dài của mũi tên biểu diễn khối lượng của vật.','Lực càng lớn thì mũi tên càng dài.'],
  ['Đơn vị đo lực là niutơn (N).','Đơn vị đo lực là kilôgam (kg).','Kilôgam là đơn vị khối lượng.'],
  ['Dụng cụ đo lực là lực kế.','Dụng cụ đo lực là nhiệt kế.','Nhiệt kế đo nhiệt độ.'],
  ['Mỗi lực có điểm đặt, phương, chiều và độ lớn xác định.','Mỗi lực chỉ có độ lớn, không có phương, chiều.','Lực có bốn đặc trưng.']];
LT(41,'bd','NB','các đặc trưng và cách biểu diễn lực',BDL);
const LK=[
  ['Trước khi đo bằng lực kế phải điều chỉnh cho kim chỉ vạch số 0.','Trước khi đo bằng lực kế không cần điều chỉnh kim.','Kim lệch khỏi vạch 0 thì kết quả sai.'],
  ['Khi kéo vật theo phương ngang, phải đặt lực kế nằm ngang, dọc theo phương của lực.','Khi kéo vật theo phương ngang, phải đặt lực kế thẳng đứng.','Lò xo của lực kế phải nằm dọc theo phương của lực cần đo.'],
  ['Không được đo lực lớn hơn giới hạn đo của lực kế.','Có thể đo lực lớn hơn giới hạn đo của lực kế.','Lò xo sẽ bị hỏng.'],
  ['Độ mạnh, yếu của lực gọi là độ lớn của lực.','Độ mạnh, yếu của lực gọi là phương của lực.','Phương cho biết lực tác dụng theo đường nào.'],
  ['Lực kéo gàu nước từ dưới giếng lên có chiều từ dưới lên trên.','Lực kéo gàu nước từ dưới giếng lên có chiều từ trên xuống dưới.','Gàu đi lên nên lực kéo hướng lên.'],
  ['Lực đẩy thùng hàng trên sàn sang phải có phương nằm ngang.','Lực đẩy thùng hàng trên sàn sang phải có phương thẳng đứng.','Thùng hàng được đẩy dọc theo mặt sàn nằm ngang.']];
LT(41,'lk','TH','phương, chiều của lực và cách dùng lực kế',LK);
HD(41,{
  dvi:['NB','Đơn vị đo lực là','niutơn (N).',['kilôgam (kg).','mét (m).','giây (s).'],'Đơn vị lực được đặt theo tên nhà bác học Newton.'],
  dc:['NB','Dụng cụ dùng để đo lực là','lực kế.',['cân.','nhiệt kế.','bình chia độ.'],'Lực kế lò xo là loại thường gặp.'],
  dt:['NB','Một lực được xác định đầy đủ khi biết','điểm đặt, phương, chiều và độ lớn.',['chỉ độ lớn.','chỉ phương và chiều.','khối lượng và thể tích.'],'Đó là bốn đặc trưng của lực.'],
  tr:['TH','Lực của tay nâng quyển sách lên khỏi mặt bàn có','phương thẳng đứng, chiều từ dưới lên trên.',['phương thẳng đứng, chiều từ trên xuống dưới.','phương nằm ngang, chiều từ trái sang phải.','phương nằm ngang, chiều từ phải sang trái.'],'Sách đi lên nên lực nâng hướng lên.'],
  da:['TH','Khi dùng lực kế để đo lực kéo khối gỗ trên mặt bàn nằm ngang, phải đặt lực kế','nằm ngang, dọc theo phương của lực kéo.',['thẳng đứng.','nghiêng 45° so với mặt bàn.','ở vị trí tuỳ ý.'],'Lò xo của lực kế phải dọc theo phương của lực.'],
  ss:['TH','Trên cùng một hình với cùng tỉ xích, mũi tên biểu diễn lực F₁ dài gấp đôi mũi tên biểu diễn lực F₂. Kết luận nào đúng?','Độ lớn của F₁ gấp đôi độ lớn của F₂.',['Độ lớn của F₂ gấp đôi độ lớn của F₁.','Hai lực có độ lớn bằng nhau.','Không so sánh được.'],'Độ dài mũi tên tỉ lệ với độ lớn của lực.'],
  keo:['TH','Hai đội kéo co, dây đứng yên. Lực của hai đội tác dụng vào dây có','chiều ngược nhau.',['cùng chiều.','phương vuông góc với nhau.','phương thẳng đứng.'],'Hai đội kéo về hai phía ngược nhau dọc theo dây.']
});
const HG=[[0,'nằm ngang','từ trái sang phải'],[180,'nằm ngang','từ phải sang trái'],[90,'thẳng đứng','từ dưới lên trên'],[270,'thẳng đứng','từ trên xuống dưới']];
const moT=(h,F)=>`Phương ${h[1]}, chiều ${h[2]}, độ lớn ${F} N.`;
NX(41,{
  mt:['TH',r=>{const h=r.pick(HG),n=r.int(2,4),k=r.pick([1,2,5,10]),F=n*k,W=[moT(HG[HG.indexOf(h)^1],F),moT(h,k===1?n+2:n),moT(HG[(HG.indexOf(h)+2)%4],F)];return{q:`Lực F tác dụng lên vật được biểu diễn như hình vẽ. Các đặc trưng của lực F là${hinhBDL([[h[0],n,'F']],k+' N')}`,a:moT(h,F),w:W,s:`Mũi tên dài ${n} đoạn, mỗi đoạn ứng với ${k} N nên độ lớn là ${n}·${k} = ${F} N; phương ${h[1]}, chiều ${h[2]}.`}}],
  max:['TH',r=>{const L=r.shuffle([1,2,3,4]),D=[0,90,180,270],to=r.chance(.5),i=L.indexOf(to?4:1);return{q:`Bốn lực tác dụng lên một vật được biểu diễn cùng tỉ xích như hình vẽ. Lực nào có độ lớn ${to?'lớn':'nhỏ'} nhất?${hinhBDL(D.map((d,j)=>[d,L[j],['F₁','F₂','F₃','F₄'][j]]),'5 N')}`,a:['F₁','F₂','F₃','F₄'][i]+'.',w:['F₁','F₂','F₃','F₄'].filter((_,j)=>j!==i).map(x=>x+'.'),s:`Mũi tên ${to?'dài':'ngắn'} nhất ứng với lực có độ lớn ${to?'lớn':'nhỏ'} nhất.`}}]
});
BT(41,{
  dl:['NB',r=>{const n=r.int(2,5),k=r.pick([1,2,5,10,20,50]),h=r.pick([0,180]);return{d:`Lực F được biểu diễn bằng mũi tên như hình vẽ, mỗi đoạn trên mũi tên ứng với ${k} N.${hinhBDL([[h,n,'F']],k+' N')}`,h:'độ lớn của lực F',a:n*k,u:'N',w:[k===1?n+1:n,(n+1)*k,(n-1)*k],s:`${n}·${k} = ${n*k} N.`}}],
  dai:['TH',r=>{const k=r.pick([5,10,20,25,50]),n=r.int(2,8);return{d:`Biểu diễn một lực có độ lớn ${n*k} N bằng mũi tên theo tỉ xích 1 cm ứng với ${k} N.`,h:'chiều dài của mũi tên',a:n,u:'cm',w:[n*k,k,n+2],s:`${n*k}/${k} = ${n} cm.`}}],
  tx:['TH',r=>{const k=r.pick([5,10,20,50]),n=r.pick([2,2.5,3,3.5,4,1.5]);return{d:`Trên hình vẽ theo tỉ xích 1 cm ứng với ${k} N, mũi tên biểu diễn một lực dài ${so(n)} cm.`,h:'độ lớn của lực đó',a:n*k,u:'N',w:[k/n,k,n*k*2],s:`${so(n)}·${k} = ${so(n*k)} N.`}}],
  tnl:['TH',r=>{const g=r.pick([5,10]),c=g===5?.1:.2,n=r.int(8,40);return{d:`Một lực kế có độ chia nhỏ nhất ${so(c)} N. Khi kéo vật, kim lực kế chỉ đúng vạch thứ ${n} kể từ vạch số 0.`,h:'độ lớn của lực kéo',a:+(n*c).toFixed(1),u:'N',w:[n,n*c*10,n*c/2],s:`${n}·${so(c)} = ${so(n*c)} N.`}}],
  sl:['VD',r=>{const a=r.pick([2,3,4]),m=r.pick([1.5,2,2.5,3]),k=r.pick([5,10]);return{d:`Trên cùng một hình với tỉ xích 1 cm ứng với ${k} N, mũi tên biểu diễn lực F₁ dài ${a} cm, mũi tên biểu diễn lực F₂ dài ${so(a*m)} cm.`,h:'hiệu độ lớn giữa hai lực F₂ và F₁',a:a*m*k-a*k,u:'N',w:[a*k,a*m*k,a*m-a],s:`F₁ = ${a*k} N; F₂ = ${so(a*m*k)} N; hiệu ${so(a*m*k-a*k)} N.`}}],
  hd:['VDC',r=>{const a=r.pick([100,120,150]),b=r.pick([80,90,110]),c=r.pick([10,20,30]);return{d:`Hai người cùng đẩy một xe hàng theo một chiều với các lực ${a} N và ${b} N. Một người thứ ba kéo xe theo chiều ngược lại với lực ${c} N, cả ba lực cùng nằm trên một đường thẳng nằm ngang.`,h:'phần lực đẩy lớn hơn lực kéo ngược lại',a:a+b-c,u:'N',w:[a+b+c,a+b,a-b+c],s:`Lực đẩy: ${a} + ${b} = ${a+b} N; lớn hơn lực kéo ngược ${a+b} − ${c} = ${a+b-c} N.`}}]
});
DEM(41,'dem1','TH','biểu diễn lực',BDL);
DB(41,{
  d1:['TH',r=>{const n=r.int(2,4),m=r.pick([1,2,3,4].filter(x=>x!==n)),k=r.pick([5,10,20]);return{d:`Hai lực F₁ và F₂ cùng tác dụng lên một vật, được biểu diễn như hình vẽ. Mỗi đoạn ứng với ${k} N.${hinhBDL([[0,n,'F₁'],[180,m,'F₂']],k+' N')}`,i:[
    [`Lực F₁ có độ lớn ${n*k} N.`,`Lực F₁ có độ lớn ${(n+1)*k} N.`,`${n}·${k} = ${n*k} N.`],
    ['Lực F₂ có chiều từ phải sang trái.','Lực F₂ có chiều từ trái sang phải.','Mũi tên F₂ hướng sang trái.'],
    [`Lực F₁ ${n>m?'mạnh':'yếu'} hơn lực F₂.`,`Lực F₁ ${n>m?'yếu':'mạnh'} hơn lực F₂.`,`F₂ = ${m}·${k} = ${m*k} N.`],
    ['Hai lực có cùng phương nằm ngang.','Hai lực có phương vuông góc với nhau.','Hai mũi tên cùng nằm trên đường nằm ngang.']]}}],
  tn1:['VD',r=>{const L=r.pick([[2.4,2.5,2.6],[1.8,2,2.2],[3.1,3.2,3.3]]);return{d:`Dùng lực kế có GHĐ 5 N kéo khối gỗ trên mặt bàn nằm ngang, ba lần đo được ${L.map(x=>so(x)+' N').join('; ')}.`,i:[
    [`Giá trị trung bình của lực kéo là ${so(L[1])} N.`,`Giá trị trung bình của lực kéo là ${so(L[2])} N.`,`(${L.map(so).join(' + ')})/3 = ${so(L[1])} N.`],
    ['Khi đo phải đặt lực kế nằm ngang, dọc theo phương kéo.','Khi đo phải đặt lực kế thẳng đứng.','Lực kế đặt dọc theo phương của lực.'],
    ['Không dùng lực kế này để đo lực 8 N.','Có thể dùng lực kế này để đo lực 8 N.','8 N lớn hơn giới hạn đo 5 N.'],
    ['Trước khi đo phải chỉnh kim lực kế về vạch số 0.','Không cần chỉnh kim lực kế về vạch số 0.','Kim lệch khỏi vạch 0 làm kết quả sai.']]}}]
});
TA(41,{
  t1:['TH',r=>{const F=r.pick([20,30,40]),h=r.pick(HG);return{d:`Một lực có phương ${h[1]}, chiều ${h[2]}, độ lớn ${F} N tác dụng lên một thùng hàng tại điểm A.`,p:[
    ['Nêu các đặc trưng cần thể hiện khi biểu diễn lực bằng mũi tên.',[['Gốc mũi tên là điểm đặt của lực; hướng mũi tên là phương và chiều của lực',.25],['Chiều dài mũi tên biểu diễn độ lớn theo tỉ xích',.25]]],
    ['Biểu diễn lực đó theo tỉ xích 1 cm ứng với 10 N.',[[`Vẽ mũi tên gốc A, phương ${h[1]}, chiều ${h[2]}`,.25],[`Mũi tên dài ${F/10} cm`,.25]]]]}}],
  t2:['VD',r=>{const k=r.pick([10,20,50]),a=r.pick([2,3]),b=r.pick([4,5]);return{d:`Trên hình vẽ theo tỉ xích 1 cm ứng với ${k} N, lực kéo của An được biểu diễn bằng mũi tên dài ${a} cm, lực kéo của Bình bằng mũi tên dài ${b} cm.`,p:[
    ['Tính độ lớn lực kéo của mỗi bạn.',[[`An: ${a}·${k} = ${a*k} N`,.25],[`Bình: ${b}·${k} = ${b*k} N`,.25]]],
    ['Hai bạn kéo co với nhau, dây sẽ dịch chuyển về phía ai? Vì sao?',[['Về phía Bình',.25],['Vì lực kéo của Bình lớn hơn và hai lực ngược chiều nhau',.25]]]]}}]
});

/* ---------------- Bài 42. Biến dạng của lò xo ---------------- */
const LX=[
  ['Lò xo bị kéo dãn vừa phải rồi buông ra sẽ trở lại hình dạng ban đầu.','Lò xo bị kéo dãn vừa phải rồi buông ra sẽ giữ nguyên chiều dài lúc bị kéo.','Lò xo có tính đàn hồi.'],
  ['Độ dãn của lò xo bằng chiều dài khi bị dãn trừ đi chiều dài tự nhiên.','Độ dãn của lò xo bằng tổng chiều dài khi bị dãn và chiều dài tự nhiên.','Δl = l − l₀.'],
  ['Độ dãn của lò xo treo thẳng đứng tỉ lệ với khối lượng vật treo.','Độ dãn của lò xo treo thẳng đứng không phụ thuộc khối lượng vật treo.','Khối lượng vật treo tăng bao nhiêu lần thì độ dãn tăng bấy nhiêu lần.'],
  ['Chiều dài tự nhiên của lò xo là chiều dài khi chưa bị kéo hoặc nén.','Chiều dài tự nhiên của lò xo là chiều dài khi treo vật nặng nhất.','Khi chưa có lực tác dụng, lò xo có chiều dài tự nhiên l₀.'],
  ['Lực kế lò xo được chế tạo dựa trên sự biến dạng của lò xo.','Lực kế lò xo được chế tạo dựa trên sự nở vì nhiệt của lò xo.','Lực càng lớn lò xo càng dãn nhiều.'],
  ['Treo vật quá nặng có thể làm lò xo hỏng, không trở lại hình dạng ban đầu.','Treo vật nặng bao nhiêu lò xo cũng trở lại hình dạng ban đầu.','Mỗi lò xo chỉ chịu được lực trong giới hạn nhất định.']];
LT(42,'lx','NB','biến dạng của lò xo',LX);
LT(42,'dh','TH','vật có tính chất như lò xo và ứng dụng',[
  ['Dây cao su, đệm mút có biến dạng giống biến dạng của lò xo.','Đất nặn có biến dạng giống biến dạng của lò xo.','Thôi tác dụng lực, đất nặn không trở lại hình dạng cũ.'],
  ['Quả bóng cao su khi bị bóp nhẹ rồi buông ra trở lại hình dạng cũ.','Quả bóng cao su khi bị bóp nhẹ rồi buông ra vẫn bị bẹp.','Cao su có tính đàn hồi.'],
  ['Bút bi bấm có dùng lò xo.','Bút chì gỗ có dùng lò xo.','Lò xo trong bút bi giúp đẩy ruột bút vào khi bấm.'],
  ['Giảm xóc xe máy dùng lò xo để đi êm hơn.','Giảm xóc xe máy dùng lò xo để xe nặng thêm.','Lò xo co dãn làm giảm rung lắc.'],
  ['Khi treo cùng một vật, lò xo cứng dãn ít hơn lò xo mềm.','Khi treo cùng một vật, lò xo cứng dãn nhiều hơn lò xo mềm.','Lò xo càng cứng càng khó kéo dãn.'],
  ['Cân đồng hồ có bộ phận chính là lò xo.','Cân đồng hồ hoạt động nhờ nam châm vĩnh cửu.','Lò xo biến dạng làm kim quay.']]);
HD(42,{
  dgi:['NB','Độ dãn của lò xo được tính bằng','chiều dài khi bị dãn trừ đi chiều dài tự nhiên.',['chiều dài tự nhiên trừ đi khối lượng vật treo.','chiều dài khi bị dãn cộng chiều dài tự nhiên.','chiều dài khi bị dãn chia cho chiều dài tự nhiên.'],'Δl = l − l₀.'],
  gg:['NB','Biến dạng của vật nào sau đây giống biến dạng của lò xo?','Dây cao su.',['Cục đất nặn.','Tờ giấy bị vò nhàu.','Hòn phấn bị bẻ gãy.'],'Dây cao su trở lại hình dạng ban đầu khi thôi kéo.'],
  tl:['NB','Khi treo vật nặng vào lò xo thẳng đứng, nếu khối lượng vật treo tăng 3 lần thì độ dãn của lò xo','tăng 3 lần.',['giảm 3 lần.','không đổi.','tăng 9 lần.'],'Độ dãn tỉ lệ với khối lượng vật treo.'],
  kc:['TH','Vật dụng nào sau đây hoạt động nhờ lò xo?','Kẹp quần áo.',['Thước kẻ.','Cốc nước.','Quyển vở.'],'Lò xo trong kẹp giúp kẹp giữ chặt quần áo.'],
  hon:['TH','Lò xo thứ nhất dãn 2 cm, lò xo thứ hai dãn 5 cm khi treo cùng một vật. Kết luận nào đúng?','Lò xo thứ nhất cứng hơn lò xo thứ hai.',['Lò xo thứ hai cứng hơn lò xo thứ nhất.','Hai lò xo cứng như nhau.','Lò xo thứ nhất dài hơn lò xo thứ hai.'],'Cùng vật treo, lò xo dãn ít hơn thì cứng hơn.'],
  hu:['TH','Vì sao không được treo vật quá nặng vào lực kế?','Lò xo bị dãn quá mức, không trở lại chiều dài ban đầu nữa.',['Vật nặng làm lực kế nóng lên.','Vật nặng làm lực kế nhẹ đi.','Kim lực kế sẽ chỉ số 0.'],'Mỗi lực kế có giới hạn đo.']
});
/* [chiều dài tự nhiên, độ dãn khi treo 1 quả cân, khối lượng 1 quả cân] */
const LXO=[[10,1,50],[12,2,100],[15,.5,10],[20,1.5,50],[25,.5,10],[8,2,50],[18,3,100],[16,1,20]];
NX(42,{
  dh:['NB',r=>{const T=[['lò xo bút bi',1],['dây cao su',1],['đệm mút',1],['cành cây non bị uốn nhẹ',1],['cục đất nặn',0],['viên gạch',0],['tờ giấy bị vò',0],['cốc thuỷ tinh',0],['que diêm bị gãy',0]],a=r.pick(T.filter(x=>x[1])),W=duoi(3,T.filter(x=>!x[1]),r);return{q:'Vật nào sau đây trở lại hình dạng ban đầu khi thôi tác dụng lực?',a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`${hoa1(a[0])} có tính đàn hồi như lò xo.`}}],
  cu:['VD',r=>{const L=r.shuffle([1,2,3,4]),to=r.chance(.5),i=L.indexOf(to?1:4);return{q:`Bốn lò xo có cùng chiều dài tự nhiên. Khi lần lượt treo cùng một vật thì độ dãn là: ${L.map((x,j)=>`lò xo ${j+1}: ${x} cm`).join('; ')}. Lò xo nào ${to?'cứng':'mềm'} nhất?`,a:`Lò xo ${i+1}.`,w:[1,2,3,4].filter(x=>x!==i+1).map(x=>`Lò xo ${x}.`),s:`Cùng một vật treo, lò xo dãn ${to?'ít':'nhiều'} nhất là lò xo ${to?'cứng':'mềm'} nhất.`}}]
});
BT(42,{
  dan:['NB',r=>{const [l0,k]=r.pick(LXO),n=r.int(2,4);return{d:`Một lò xo có chiều dài tự nhiên ${l0} cm. Khi treo một vật nặng, chiều dài của lò xo là ${so(l0+n*k)} cm.`,h:'độ dãn của lò xo',a:n*k,u:'cm',w:[l0+n*k,2*l0+n*k,l0],s:`Δl = ${so(l0+n*k)} − ${l0} = ${so(n*k)} cm.`}}],
  tnh:['NB',r=>{const l0=r.pick([3,4,5]),d=r.pick([1.5,2,2.5,3]);return{d:`Hình vẽ mô tả một lò xo khi chưa treo vật và khi treo vật nặng, bên cạnh có thước chia theo cm.${hinhLXo([[l0,'Chưa treo',0],[l0+d,'Có treo',1]])}`,h:'độ dãn của lò xo',a:d,u:'cm',w:[l0+d,l0,d+1],s:`Δl = ${so(l0+d)} − ${l0} = ${so(d)} cm.`}}],
  dai:['TH',r=>{const [l0,k,m]=r.pick(LXO),n=r.int(2,4);return{d:`Một lò xo dài tự nhiên ${l0} cm. Khi treo vật ${m} g thì lò xo dãn ${so(k)} cm. Độ dãn của lò xo tỉ lệ với khối lượng vật treo.`,h:`chiều dài của lò xo khi treo vật ${n*m} g`,a:l0+n*k,u:'cm',w:[n*k,l0+k,l0+n*k+k],s:`Khối lượng gấp ${n} lần nên độ dãn ${n}·${so(k)} = ${so(n*k)} cm; chiều dài ${l0} + ${so(n*k)} = ${so(l0+n*k)} cm.`}}],
  kl:['VD',r=>{const [l0,k,m]=r.pick(LXO),n=r.int(2,5);return{d:`Một lò xo treo thẳng đứng, khi treo vật ${m} g thì dãn ${so(k)} cm. Độ dãn của lò xo tỉ lệ với khối lượng vật treo.`,h:`khối lượng vật cần treo để lò xo dãn ${so(n*k)} cm`,a:n*m,u:'g',w:[m,(n+1)*m,n*k*10],s:`Độ dãn gấp ${so(n*k)}/${so(k)} = ${n} lần nên khối lượng gấp ${n} lần: ${n}·${m} = ${n*m} g.`}}],
  tu:['VDC',r=>{const [l0,k,m]=r.pick(LXO);return{d:`Một lò xo treo thẳng đứng có chiều dài ${so(l0+k)} cm khi treo vật ${m} g và ${so(l0+3*k)} cm khi treo vật ${3*m} g. Độ dãn của lò xo tỉ lệ với khối lượng vật treo.`,h:'chiều dài tự nhiên của lò xo',a:l0,u:'cm',w:[l0+k,l0-k,l0+2*k],s:`Thêm ${2*m} g thì dãn thêm ${so(2*k)} cm, vậy ${m} g làm lò xo dãn ${so(k)} cm; chiều dài tự nhiên: ${so(l0+k)} − ${so(k)} = ${l0} cm.`}}],
  nen:['TH',r=>{const l0=r.pick([10,12,15,20]),d=r.pick([1,2,3,4]);return{d:`Một lò xo dài tự nhiên ${l0} cm bị nén lại còn ${l0-d} cm.`,h:'độ nén của lò xo',a:d,u:'cm',w:[l0-d,l0,2*l0-d],s:`${l0} − ${l0-d} = ${d} cm.`}}]
});
DEM(42,'dem1','TH','biến dạng của lò xo',LX);
DB(42,{
  tn1:['VD',r=>{const [l0,k,m]=r.pick(LXO);return{d:`Treo lần lượt 1, 2, 3 quả cân giống nhau, mỗi quả ${m} g, vào một lò xo thẳng đứng. Chiều dài lò xo khi chưa treo vật là ${l0} cm, khi treo vật lần lượt là ${so(l0+k)} cm; ${so(l0+2*k)} cm; ${so(l0+3*k)} cm.`,i:[
    [`Khi treo 1 quả cân, lò xo dãn ${so(k)} cm.`,`Khi treo 1 quả cân, lò xo dãn ${so(l0+k)} cm.`,`${so(l0+k)} − ${l0} = ${so(k)} cm.`],
    ['Độ dãn khi treo 3 quả cân gấp 3 lần khi treo 1 quả cân.','Độ dãn khi treo 3 quả cân gấp 2 lần khi treo 1 quả cân.',`${so(3*k)}/${so(k)} = 3 lần.`],
    [`Nếu treo 4 quả cân thì chiều dài lò xo là ${so(l0+4*k)} cm (lò xo chưa hỏng).`,`Nếu treo 4 quả cân thì chiều dài lò xo là ${so(4*k)} cm (lò xo chưa hỏng).`,`${l0} + 4·${so(k)} = ${so(l0+4*k)} cm.`],
    [`Bỏ hết quả cân ra, lò xo trở lại chiều dài ${l0} cm.`,`Bỏ hết quả cân ra, lò xo vẫn dài ${so(l0+3*k)} cm.`,'Lò xo có tính đàn hồi.']]}}],
  d1:['TH',r=>{const a=r.pick([1,2]),b=r.pick([4,5]);return{d:`Treo cùng một vật lần lượt vào hai lò xo có cùng chiều dài tự nhiên, lò xo A dãn ${a} cm, lò xo B dãn ${b} cm.`,i:[
    ['Lò xo A cứng hơn lò xo B.','Lò xo B cứng hơn lò xo A.','Cùng vật treo, lò xo dãn ít hơn thì cứng hơn.'],
    [`Khi treo vật, lò xo B dài hơn lò xo A ${b-a} cm.`,`Khi treo vật, lò xo B dài hơn lò xo A ${b+a} cm.`,`${b} − ${a} = ${b-a} cm.`],
    [`Nếu treo vật có khối lượng gấp đôi thì lò xo A dãn ${2*a} cm.`,`Nếu treo vật có khối lượng gấp đôi thì lò xo A dãn ${so(a/2)} cm.`,'Độ dãn tỉ lệ với khối lượng vật treo.'],
    ['Khi bỏ vật ra, hai lò xo lại dài bằng nhau.','Khi bỏ vật ra, lò xo B vẫn dài hơn lò xo A.','Hai lò xo trở lại chiều dài tự nhiên ban đầu.']]}}]
});
TA(42,{
  t1:['TH',r=>{const [l0,k,m]=r.pick(LXO);return{d:`Một lò xo có chiều dài tự nhiên ${l0} cm. Khi treo vật ${m} g, lò xo dài ${so(l0+k)} cm.`,p:[
    ['Tính độ dãn của lò xo.',[['Δl = l − l₀',.25],[`Δl = ${so(l0+k)} − ${l0} = ${so(k)} cm`,.25]]],
    [`Biết độ dãn tỉ lệ với khối lượng vật treo, tính chiều dài lò xo khi treo vật ${3*m} g.`,[[`Độ dãn: 3·${so(k)} = ${so(3*k)} cm`,.25],[`Chiều dài: ${l0} + ${so(3*k)} = ${so(l0+3*k)} cm`,.25]]]]}}],
  t2:['VD',r=>{const l0=r.pick([20,25]);return{d:`Bảng kết quả treo vật vào lò xo dài tự nhiên ${l0} cm: 20 g: ${l0+1} cm; 40 g: ${l0+2} cm; 60 g: ${l0+3} cm.`,p:[
    ['Tính độ dãn ứng với mỗi lần treo và nhận xét.',[['Độ dãn lần lượt là 1 cm; 2 cm; 3 cm',.25],['Độ dãn tỉ lệ với khối lượng vật treo',.25]]],
    [`Treo một túi hạt vào thì lò xo dài ${so(l0+2.5)} cm. Tính khối lượng túi hạt.`,[['Độ dãn 2,5 cm, gấp 2,5 lần khi treo 20 g',.25],['Khối lượng: 2,5·20 = 50 g',.25]]]]}}]
});

/* ---------------- Bài 43. Trọng lượng, lực hấp dẫn ---------------- */
const TLG=[
  ['Trọng lượng của vật là độ lớn lực hút của Trái Đất tác dụng lên vật.','Trọng lượng của vật là số đo lượng chất của vật.','Số đo lượng chất là khối lượng.'],
  ['Đơn vị của trọng lượng là niutơn (N).','Đơn vị của trọng lượng là kilôgam (kg).','Trọng lượng là độ lớn của lực nên đo bằng niutơn.'],
  ['Lực hút của Trái Đất có phương thẳng đứng, chiều từ trên xuống dưới.','Lực hút của Trái Đất có phương nằm ngang.','Buông tay, vật rơi thẳng xuống đất.'],
  ['Mọi vật có khối lượng đều hút lẫn nhau, lực này gọi là lực hấp dẫn.','Chỉ Trái Đất mới có lực hấp dẫn.','Lực hấp dẫn có giữa mọi vật có khối lượng.'],
  ['Vật có khối lượng 1 kg ở gần mặt đất có trọng lượng gần bằng 10 N.','Vật có khối lượng 1 kg ở gần mặt đất có trọng lượng gần bằng 1 N.','P gần bằng 10·m, với m đo bằng kg.'],
  ['Khi đưa một vật từ Trái Đất lên Mặt Trăng thì khối lượng của vật không đổi.','Khi đưa một vật từ Trái Đất lên Mặt Trăng thì khối lượng của vật giảm đi.','Lượng chất của vật không đổi, chỉ có trọng lượng thay đổi.']];
LT(43,'tl','NB','trọng lượng và lực hấp dẫn',TLG);
LT(43,'ss','TH','khối lượng và trọng lượng',[
  ['Trên Mặt Trăng, trọng lượng của một vật nhỏ hơn trên Trái Đất.','Trên Mặt Trăng, trọng lượng của một vật lớn hơn trên Trái Đất.','Lực hút của Mặt Trăng yếu hơn, khoảng 1/6 của Trái Đất.'],
  ['Khối lượng đo bằng cân, trọng lượng đo bằng lực kế.','Khối lượng đo bằng lực kế, trọng lượng đo bằng cân.','Trọng lượng là độ lớn của lực.'],
  ['Vật có khối lượng lớn hơn thì trọng lượng lớn hơn khi ở cùng một nơi.','Vật có khối lượng lớn hơn thì trọng lượng nhỏ hơn khi ở cùng một nơi.','Trọng lượng tỉ lệ với khối lượng.'],
  ['Quả cân 100 g có trọng lượng gần bằng 1 N.','Quả cân 100 g có trọng lượng gần bằng 100 N.','0,1 kg có trọng lượng gần bằng 1 N.'],
  ['Trái Đất hút quyển sách đang nằm yên trên bàn.','Trái Đất chỉ hút quyển sách khi sách rơi.','Lực hút của Trái Đất luôn tác dụng lên mọi vật.'],
  ['Lực hút giữa hai quyển sách trên bàn rất nhỏ nên ta không nhận thấy.','Lực hút giữa hai quyển sách trên bàn bằng 0.','Mọi vật có khối lượng đều hút nhau, vật nhỏ thì lực rất yếu.']]);
HD(43,{
  dn:['NB','Độ lớn lực hút của Trái Đất tác dụng lên một vật gọi là','trọng lượng của vật.',['khối lượng của vật.','thể tích của vật.','nhiệt độ của vật.'],'Trọng lượng kí hiệu là P, đơn vị N.'],
  hd:['NB','Lực hút giữa các vật có khối lượng gọi là','lực hấp dẫn.',['lực ma sát.','lực đàn hồi.','lực cản.'],'Mọi vật có khối lượng đều hút nhau.'],
  ch:['TH','Lực hút của Trái Đất tác dụng lên quả táo trên cành có','phương thẳng đứng, chiều từ trên xuống dưới.',['phương thẳng đứng, chiều từ dưới lên trên.','phương nằm ngang, chiều từ trái sang phải.','phương nằm ngang, chiều từ phải sang trái.'],'Lực hút của Trái Đất hướng xuống mặt đất.'],
  dhv:['TH','Một nhà du hành có khối lượng 60 kg khi lên Mặt Trăng thì','khối lượng vẫn là 60 kg nhưng trọng lượng giảm.',['khối lượng giảm còn 10 kg.','cả khối lượng và trọng lượng đều không đổi.','khối lượng tăng, trọng lượng giảm.'],'Khối lượng không đổi, lực hút của Mặt Trăng nhỏ hơn.'],
  ta:['TH','Trên vỏ hộp bánh ghi 450 g. Số này chỉ','khối lượng của bánh.',['trọng lượng của bánh.','thể tích của hộp.','lực hút của Trái Đất lên hộp.'],'g là đơn vị khối lượng.'],
  tr:['NB','Lực nào làm cho các vật được thả ra đều rơi xuống đất?','Lực hút của Trái Đất.',['Lực ma sát.','Lực đẩy của không khí.','Lực của lò xo.'],'Trái Đất hút mọi vật về phía nó.'],
  le:['VD','Người ta dùng dây dọi (dây treo quả nặng) để kiểm tra bức tường có thẳng đứng không vì','lực hút của Trái Đất làm dây dọi có phương thẳng đứng.',['quả nặng làm dây dọi nằm ngang.','dây dọi luôn song song với mặt đất.','quả nặng hút bức tường.'],'Lực hút của Trái Đất có phương thẳng đứng.']
});
const P10='Lấy trọng lượng của vật 1 kg bằng 10 N. ';
NX(43,{
  ss:['TH',r=>{const T=r.shuffle([['túi gạo 5 kg',5],['quả dưa 3 kg',3],['hộp sữa 400 g',.4],['quyển sách 300 g',.3],['bao xi măng 50 kg',50]]).slice(0,4),to=r.chance(.5),x=T.slice().sort((a,b)=>a[1]-b[1])[to?3:0];return{q:`Vật nào sau đây có trọng lượng ${to?'lớn':'nhỏ'} nhất (ở cùng một nơi trên mặt đất)?`,a:hoa1(x[0])+'.',w:T.filter(y=>y!==x).map(y=>hoa1(y[0])+'.'),s:`Khối lượng càng ${to?'lớn':'nhỏ'} thì trọng lượng càng ${to?'lớn':'nhỏ'}.`}}],
  dv:['NB',r=>{const m=r.pick([2,3,4,5,8]);return{q:`${P10}Cách viết nào sau đây đúng cho một vật nặng ${m} kg?`,a:`Khối lượng ${m} kg, trọng lượng ${10*m} N.`,w:[`Khối lượng ${m} N, trọng lượng ${10*m} kg.`,`Khối lượng ${10*m} kg, trọng lượng ${m} N.`,`Khối lượng ${m} kg, trọng lượng ${m} N.`],s:`Khối lượng đo bằng kg, trọng lượng đo bằng N: 10·${m} = ${10*m} N.`}}]
});
BT(43,{
  p:['NB',r=>{const m=r.pick([.5,1.5,2,2.5,3,4,5,8,12,20,35]);return{d:`${P10}Một vật có khối lượng ${so(m)} kg.`,h:'trọng lượng của vật',a:10*m,u:'N',w:[m,100*m,m+10],s:`P = 10·${so(m)} = ${so(10*m)} N.`}}],
  pg:['TH',r=>{const m=r.pick([50,100,150,200,250,300,400,600,800]);return{d:`${P10}Một vật có khối lượng ${m} g.`,h:'trọng lượng của vật',a:m/100,u:'N',w:[10*m,m,m/10],s:`${m} g = ${so(m/1000)} kg; P = 10·${so(m/1000)} = ${so(m/100)} N.`}}],
  m:['TH',r=>{const P=r.pick([5,15,20,25,30,45,60,80,120,350]);return{d:`${P10}Một vật có trọng lượng ${P} N.`,h:'khối lượng của vật',a:P/10,u:'kg',w:[P,10*P,P/100],s:`m = ${P}/10 = ${so(P/10)} kg.`}}],
  hanh:['VD',r=>{const m=r.pick([10,20,30,40,50]),[t,g]=r.pick([['Mặt Trăng',1.7],['Hoả tinh',3.6]]);return{d:`Trên ${t}, vật có khối lượng 1 kg có trọng lượng ${so(g)} N. Một vật có khối lượng ${m} kg.`,h:`trọng lượng của vật đó trên ${t}`,a:+(m*g).toFixed(1),u:'N',w:[10*m,m,m*g/10],s:`${m}·${so(g)} = ${so(m*g)} N.`}}],
  xe:['VD',r=>{const n=r.pick([10,20,30,40]),b=r.pick([10,25,50]);return{d:`${P10}Một xe chở ${n} bao gạo, mỗi bao ${b} kg.`,h:'tổng trọng lượng của các bao gạo',a:10*n*b,u:'N',w:[n*b,10*b,100*n*b],s:`m = ${n}·${b} = ${so(n*b)} kg; P = 10·${so(n*b)} = ${so(10*n*b)} N.`}}],
  tnl:['VDC',r=>{const n=r.pick([4,5,8,10]),m=r.pick([50,100,150,200]);return{d:`${P10}Treo ${n} quả cân giống nhau vào lực kế thì lực kế chỉ ${so(n*m/100)} N.`,h:'khối lượng của mỗi quả cân',a:m,u:'g',w:[n*m,m*2,m/10],s:`Khối lượng ${n} quả: ${so(n*m/100)}/10 = ${so(n*m/1000)} kg = ${so(n*m)} g; mỗi quả ${so(n*m)}/${n} = ${m} g.`}}]
});
DEM(43,'dem1','TH','trọng lượng và lực hấp dẫn',TLG);
DB(43,{
  d1:['TH',r=>{const m=r.pick([2,3,4,5]);return{d:`${P10}Một túi khoai có khối lượng ${m} kg được treo vào lực kế.`,i:[
    [`Trọng lượng của túi khoai là ${10*m} N.`,`Trọng lượng của túi khoai là ${m} N.`,`10·${m} = ${10*m} N.`],
    ['Lực hút của Trái Đất lên túi khoai hướng thẳng đứng xuống dưới.','Lực hút của Trái Đất lên túi khoai hướng thẳng đứng lên trên.','Trái Đất hút vật về phía nó.'],
    [`Lực kế chỉ khoảng ${10*m} N khi túi khoai đứng yên.`,`Lực kế chỉ khoảng ${so(m/10)} N khi túi khoai đứng yên.`,'Lực kế chỉ độ lớn trọng lượng của vật treo.'],
    ['Nếu mang túi khoai lên Mặt Trăng thì khối lượng của nó không đổi.','Nếu mang túi khoai lên Mặt Trăng thì khối lượng của nó giảm đi.','Khối lượng là lượng chất, không phụ thuộc vị trí.']]}}],
  d2:['VD',r=>{const m=r.pick([60,70,80]);return{d:`Một nhà du hành có khối lượng ${m} kg. Trọng lượng của vật 1 kg trên Trái Đất là 9,8 N, trên Mặt Trăng là 1,7 N.`,i:[
    [`Trên Trái Đất, trọng lượng của người đó là ${so(9.8*m)} N.`,`Trên Trái Đất, trọng lượng của người đó là ${m} N.`,`9,8·${m} = ${so(9.8*m)} N.`],
    [`Trên Mặt Trăng, trọng lượng của người đó là ${so(1.7*m)} N.`,`Trên Mặt Trăng, trọng lượng của người đó là ${so(9.8*m-100)} N.`,`1,7·${m} = ${so(1.7*m)} N.`],
    [`Trên Mặt Trăng, khối lượng của người đó vẫn là ${m} kg.`,`Trên Mặt Trăng, khối lượng của người đó là ${m/10} kg.`,'Khối lượng không đổi.'],
    ['Người đó nhảy lên được cao hơn khi ở trên Mặt Trăng.','Người đó nhảy lên được thấp hơn khi ở trên Mặt Trăng.','Lực hút của Mặt Trăng yếu hơn.']]}}]
});
TA(43,{
  t1:['TH',r=>{const m=r.pick([3,4,6]),g=r.pick([200,300,500]);return{d:P10,p:[
    [`Tính trọng lượng của túi gạo ${m} kg và của hộp bánh ${g} g.`,[[`Túi gạo: 10·${m} = ${10*m} N`,.25],[`Hộp bánh: 10·${so(g/1000)} = ${g/100} N`,.25]]],
    ['Khối lượng và trọng lượng khác nhau thế nào?',[['Khối lượng là số đo lượng chất của vật, đơn vị kg',.25],['Trọng lượng là độ lớn lực hút của Trái Đất lên vật, đơn vị N',.25]]]]}}],
  t2:['VD',r=>{const m=r.pick([20,30,40]);return{d:`Trọng lượng của vật 1 kg trên Trái Đất lấy gần đúng 10 N, trên Mặt Trăng là 1,7 N. Một thiết bị có khối lượng ${m} kg được đưa lên Mặt Trăng.`,p:[
    ['Tính trọng lượng của thiết bị trên Trái Đất và trên Mặt Trăng.',[[`Trên Trái Đất: ${m}·10 = ${10*m} N`,.25],[`Trên Mặt Trăng: ${m}·1,7 = ${so(1.7*m)} N`,.25]]],
    ['Khối lượng của thiết bị có thay đổi không? Vì sao?',[['Không thay đổi',.25],['Khối lượng là lượng chất của vật, không phụ thuộc nơi đặt vật',.25]]]]}}]
});

/* ---------------- Bài 44. Lực ma sát ---------------- */
const MS=[
  ['Lực ma sát là lực tiếp xúc xuất hiện ở bề mặt tiếp xúc giữa hai vật.','Lực ma sát là lực không tiếp xúc giữa hai vật ở xa nhau.','Ma sát chỉ có khi hai vật chạm vào nhau.'],
  ['Lực ma sát trượt xuất hiện khi một vật trượt trên bề mặt vật khác.','Lực ma sát trượt xuất hiện khi hai vật đứng yên, cách xa nhau.','Có sự trượt trên bề mặt mới có ma sát trượt.'],
  ['Lực ma sát nghỉ giữ cho vật đứng yên khi vật bị kéo hoặc đẩy.','Lực ma sát nghỉ xuất hiện khi vật đang trượt nhanh.','Vật đang trượt thì có ma sát trượt.'],
  ['Bề mặt càng nhám thì lực ma sát càng lớn.','Bề mặt càng nhám thì lực ma sát càng nhỏ.','Mặt gồ ghề cản trở chuyển động nhiều hơn mặt nhẵn.'],
  ['Lực ma sát có thể cản trở chuyển động.','Lực ma sát không bao giờ cản trở chuyển động.','Ví dụ kéo thùng hàng trên sàn nhám rất nặng.'],
  ['Lực ma sát có thể thúc đẩy chuyển động.','Lực ma sát chỉ có tác dụng cản trở chuyển động.','Ví dụ ma sát giữa bàn chân và mặt đường giúp ta bước đi.']];
LT(44,'ms','NB','lực ma sát',MS);
const TG=[
  ['Bôi dầu mỡ vào ổ trục giúp giảm ma sát.','Bôi dầu mỡ vào ổ trục giúp tăng ma sát.','Dầu mỡ làm bề mặt tiếp xúc trơn hơn.'],
  ['Lốp xe có khía rãnh để tăng ma sát với mặt đường.','Lốp xe có khía rãnh để giảm ma sát với mặt đường.','Rãnh giúp xe bám đường, không bị trượt.'],
  ['Rắc cát lên đường trơn giúp xe không bị trượt.','Đổ dầu lên đường giúp xe không bị trượt.','Dầu làm giảm ma sát, xe càng dễ trượt.'],
  ['Thay kéo lê bằng xe có bánh giúp di chuyển vật nặng dễ hơn.','Kéo lê vật nặng trên sàn nhám dễ hơn dùng xe có bánh.','Bánh xe lăn nên lực ma sát nhỏ hơn.'],
  ['Đi trên sàn vừa lau ướt dễ ngã vì ma sát giảm.','Đi trên sàn vừa lau ướt dễ ngã vì ma sát tăng.','Nước làm sàn trơn.'],
  ['Phấn viết được lên bảng là nhờ có ma sát.','Phấn viết được lên bảng khi không có ma sát.','Ma sát làm phấn bám vào bảng.']];
LT(44,'tg','TH','cách làm tăng, giảm lực ma sát',TG);
HD(44,{
  tr:['NB','Lực xuất hiện khi khối gỗ trượt trên mặt bàn, cản trở chuyển động của khối gỗ là','lực ma sát trượt.',['lực hấp dẫn.','lực ma sát nghỉ.','lực từ.'],'Khối gỗ trượt trên mặt bàn nên có ma sát trượt.'],
  ng:['TH','Đẩy nhẹ chiếc tủ nhưng tủ vẫn đứng yên. Lực giữ cho tủ đứng yên là','lực ma sát nghỉ.',['lực ma sát trượt.','lực hút của nam châm.','lực đàn hồi của lò xo.'],'Vật chưa trượt nên có ma sát nghỉ cân bằng với lực đẩy.'],
  loi:['TH','Trường hợp nào sau đây ma sát có <b>lợi</b>?','Ma sát giữa bàn chân và mặt đường khi đi bộ.',['Ma sát làm mòn xích xe đạp.','Ma sát làm nóng ổ trục quạt điện.','Ma sát làm mòn đế giày.'],'Nhờ ma sát bàn chân không bị trượt, ta bước tới được.'],
  hai:['TH','Trường hợp nào sau đây ma sát có <b>hại</b>?','Ma sát làm mòn ổ trục của máy.',['Ma sát giữa phanh và vành xe khi phanh.','Ma sát giữa tay và vật khi cầm nắm.','Ma sát giữa phấn và bảng khi viết.'],'Ma sát làm mòn, nóng chi tiết máy.'],
  gi:['TH','Muốn giảm ma sát ở xích xe đạp, ta cần','tra dầu vào xích.',['rắc cát vào xích.','rửa xích bằng nước rồi để gỉ.','buộc chặt xích lại.'],'Dầu làm bề mặt trơn, ma sát nhỏ.'],
  gay:['VD','Vận động viên thể dục dụng cụ xoa phấn vào tay trước khi thi đấu để','tăng ma sát giữa tay và dụng cụ.',['giảm ma sát giữa tay và dụng cụ.','tay trắng hơn.','giảm khối lượng cơ thể.'],'Phấn hút mồ hôi, tay không bị trơn trượt.'],
  bi:['TH','Trong quạt điện, xe đạp thường có ổ bi để','giảm ma sát giữa trục quay và ổ trục.',['tăng ma sát giữa trục quay và ổ trục.','làm cho máy nặng hơn.','phát ra ánh sáng.'],'Các viên bi lăn làm ma sát nhỏ đi.']
});
const TAG=[['rắc cát lên mặt đường trơn',1],['khía rãnh trên lốp xe',1],['làm đế giày có gai',1],['xoa phấn vào tay trước khi cử tạ',1],['quấn vải nhám quanh cán vợt',1],['tra dầu vào xích xe đạp',0],['lắp bánh xe vào va li',0],['đánh bóng mặt sàn',0],['lắp ổ bi vào trục quạt',0],['bôi sáp vào ván trượt',0]];
const LMS=[['kéo lê thùng hàng trên sàn nhà','ma sát trượt'],['phanh gấp làm bánh xe trượt trên đường','ma sát trượt'],['vẽ bút chì lên giấy','ma sát trượt'],['quyển sách nằm yên trên mặt bàn nghiêng','ma sát nghỉ'],['đẩy tủ mà tủ chưa dịch chuyển','ma sát nghỉ'],['giữ chai nước trong tay không bị rơi','ma sát nghỉ']];
NX(44,{
  tg:['NB',r=>{const y=r.int(0,1),a=r.pick(TAG.filter(x=>x[1]===y)),W=duoi(3,TAG.filter(x=>x[1]!==y),r);return{q:`Cách làm nào sau đây làm ${y?'<b>tăng</b>':'<b>giảm</b>'} lực ma sát?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`${hoa1(a[0])} làm ma sát ${y?'tăng':'giảm'}.`}}],
  lo:['TH',r=>{const n=r.chance(.5)?'ma sát trượt':'ma sát nghỉ',a=r.pick(LMS.filter(x=>x[1]===n)),W=LMS.filter(x=>x[1]!==n);return{q:`Trường hợp nào sau đây xuất hiện lực ${n}?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:n==='ma sát trượt'?'Vật trượt trên bề mặt vật khác thì xuất hiện lực ma sát trượt.':'Vật có xu hướng chuyển động nhưng vẫn đứng yên thì xuất hiện lực ma sát nghỉ.'}}]
});
BT(44,{
  dem:['TH',r=>{const {n,ds,dg}=DM(r,TAG,5,4);return{d:`Cho các việc làm: ${ds}.`,h:'số việc làm nhằm tăng ma sát',a:n,u:'việc',w:[],s:`Tăng ma sát: ${dg}.`}},'tln'],
  tnk:['TH',r=>{const a=r.pick([1.2,1.5,2,2.5]),b=a+r.pick([.8,1.2,1.5,2]);return{d:`Dùng lực kế kéo đều một khối gỗ, lực kế chỉ ${so(a)} N khi kéo trên mặt bàn nhẵn và ${so(b)} N khi kéo trên mặt giấy nhám. Khi kéo đều, số chỉ lực kế bằng độ lớn lực ma sát trượt.`,h:'phần lực ma sát trên giấy nhám lớn hơn trên mặt bàn',a:+(b-a).toFixed(1),u:'N',w:[a+b,b,a],s:`${so(b)} − ${so(a)} = ${so(b-a)} N.`}}],
  tntb:['VD',r=>{const m=r.pick([1.5,2,2.4,3]),L=r.shuffle([m-.2,m,m+.2]).map(x=>+x.toFixed(1));return{d:`Kéo đều khối gỗ trên mặt bàn ba lần, lực kế chỉ ${L.map(x=>so(x)+' N').join('; ')}. Khi kéo đều, số chỉ lực kế bằng độ lớn lực ma sát trượt.`,h:'độ lớn trung bình của lực ma sát trượt',a:m,u:'N',w:[3*m,m/3,m+1],s:`(${L.map(so).join(' + ')})/3 = ${so(m)} N.`}}],
  lan:['VD',r=>{const a=r.pick([50,60,80,100,120]),n=r.pick([4,5,8,10]);return{d:`Kéo lê một thùng hàng trên sàn cần lực ${a*n} N. Đặt thùng hàng lên xe có bánh thì chỉ cần lực ${a} N.`,h:'số lần lực kéo giảm khi dùng xe có bánh',a:n,u:'lần',w:[a*n-a,a,n+2],s:`${a*n}/${a} = ${n} lần.`}}]
});
DEM(44,'dem1','TH','lực ma sát',MS);
DEM(44,'dem2','VD','cách làm tăng, giảm lực ma sát',TG);
DB(44,{
  d1:['TH',()=>({d:'Một người đẩy thùng hàng trên sàn nhà. Lúc đầu đẩy nhẹ, thùng hàng không dịch chuyển; khi đẩy mạnh hơn, thùng hàng trượt trên sàn.',i:[
    ['Khi thùng hàng chưa dịch chuyển, giữa thùng và sàn có lực ma sát nghỉ.','Khi thùng hàng chưa dịch chuyển, giữa thùng và sàn không có ma sát.','Lực ma sát nghỉ giữ cho thùng đứng yên.'],
    ['Khi thùng hàng trượt, giữa thùng và sàn có lực ma sát trượt.','Khi thùng hàng trượt, giữa thùng và sàn có lực ma sát nghỉ.','Vật trượt trên bề mặt thì có ma sát trượt.'],
    ['Lực ma sát trượt cản trở chuyển động của thùng hàng.','Lực ma sát trượt đẩy thùng hàng đi nhanh hơn.','Lực ma sát trượt ngược chiều chuyển động của thùng.'],
    ['Lót con lăn dưới thùng sẽ đẩy dễ hơn.','Lót tấm cao su nhám dưới thùng sẽ đẩy dễ hơn.','Con lăn làm giảm ma sát, cao su nhám làm tăng ma sát.']]})],
  d2:['VD',()=>({d:'Lốp ô tô mới có nhiều khía rãnh sâu, sau một thời gian sử dụng các rãnh bị mòn nhẵn.',i:[
    ['Khía rãnh giúp tăng ma sát giữa lốp và mặt đường.','Khía rãnh giúp giảm ma sát giữa lốp và mặt đường.','Bề mặt gồ ghề bám đường tốt hơn.'],
    ['Lốp bị mòn là do ma sát với mặt đường.','Lốp bị mòn là do lực hút của Trái Đất.','Ma sát làm mòn bề mặt tiếp xúc.'],
    ['Đi xe có lốp mòn trên đường ướt dễ bị trượt.','Đi xe có lốp mòn trên đường ướt an toàn hơn.','Ma sát giảm nên xe khó dừng, dễ trượt.'],
    ['Cần thay lốp khi các rãnh đã mòn nhẵn.','Lốp càng nhẵn càng nên dùng tiếp.','Lốp nhẵn không bảo đảm an toàn.']]})]
});
TA(44,{
  t1:['TH',()=>({d:'',p:[
    ['Lực ma sát trượt, lực ma sát nghỉ xuất hiện khi nào?',[['Ma sát trượt: khi vật trượt trên bề mặt của vật khác',.25],['Ma sát nghỉ: khi vật có xu hướng chuyển động nhưng vẫn đứng yên trên bề mặt vật khác',.25]]],
    ['Nêu một ví dụ ma sát có lợi và một ví dụ ma sát có hại.',[['Có lợi: ví dụ ma sát giúp cầm nắm đồ vật, phanh xe',.25],['Có hại: ví dụ ma sát làm mòn xích xe, nóng ổ trục',.25]]]]})],
  t2:['VD',()=>({d:'Một chiếc xe bị sa lầy, bánh xe quay tại chỗ mà xe không tiến lên được.',p:[
    ['Vì sao bánh xe quay mà xe không tiến lên được?',[['Bùn làm mặt đường trơn',.25],['Lực ma sát giữa bánh xe và mặt đường quá nhỏ, không đẩy được xe đi',.25]]],
    ['Nêu một cách khắc phục và giải thích.',[['Rải gạch vụn, cát hoặc lót ván dưới bánh xe',.25],['Làm tăng ma sát để bánh xe bám được vào mặt đường',.25]]]]})]
});

/* ---------------- Bài 45. Lực cản của nước ---------------- */
const CN=[
  ['Vật chuyển động trong nước chịu lực cản của nước.','Vật chuyển động trong nước không chịu lực cản nào.','Nước cản trở chuyển động của vật trong nó.'],
  ['Diện tích mặt cản càng lớn thì lực cản của nước càng lớn.','Diện tích mặt cản càng lớn thì lực cản của nước càng nhỏ.','Tấm cản to phải dùng lực kéo lớn hơn.'],
  ['Lực cản của nước ngược chiều chuyển động của vật.','Lực cản của nước cùng chiều chuyển động của vật.','Lực cản làm vật chuyển động chậm lại.'],
  ['Vật chuyển động trong không khí cũng chịu lực cản.','Không khí không gây ra lực cản.','Ví dụ tờ giấy rơi chậm vì lực cản của không khí.'],
  ['Lực cản của không khí nhỏ hơn lực cản của nước khi vật chuyển động như nhau.','Lực cản của không khí lớn hơn lực cản của nước khi vật chuyển động như nhau.','Đi bộ dưới nước khó hơn đi bộ trên cạn.'],
  ['Tàu ngầm, cá có thân thuôn để giảm lực cản của nước.','Tàu ngầm, cá có thân thuôn để tăng lực cản của nước.','Hình dạng thuôn giúp nước dễ lướt qua.']];
LT(45,'cn','NB','lực cản của nước',CN);
LT(45,'ud','TH','lực cản trong đời sống',[
  ['Người đi trên cạn dễ hơn đi trong nước ngập đến ngực.','Người đi trong nước ngập đến ngực dễ hơn đi trên cạn.','Lực cản của nước lớn hơn lực cản của không khí.'],
  ['Nhảy dù phải mở dù để tăng lực cản của không khí.','Nhảy dù phải mở dù để giảm lực cản của không khí.','Dù có diện tích lớn làm người rơi chậm lại.'],
  ['Tay vận động viên bơi duỗi thẳng về phía trước giúp giảm lực cản của nước.','Tay vận động viên bơi dang rộng khi lướt nước giúp giảm lực cản của nước.','Dang rộng làm tăng diện tích mặt cản.'],
  ['Tờ giấy vo tròn rơi nhanh hơn tờ giấy để phẳng.','Tờ giấy để phẳng rơi nhanh hơn tờ giấy vo tròn.','Tờ giấy phẳng có diện tích mặt cản lớn hơn.'],
  ['Mái chèo có bản rộng để đẩy được nhiều nước.','Mái chèo làm bằng que nhỏ thì chèo khoẻ hơn.','Bản rộng chịu lực cản của nước lớn, nhờ đó đẩy thuyền đi.'],
  ['Người đua xe đạp cúi rạp người để giảm lực cản của không khí.','Người đua xe đạp cúi rạp người để tăng lực cản của không khí.','Cúi người làm giảm diện tích mặt cản.']]);
HD(45,{
  lon:['NB','Lực cản của nước càng lớn khi','diện tích mặt cản càng lớn.',['diện tích mặt cản càng nhỏ.','vật đứng yên.','vật được đưa ra khỏi nước.'],'Tấm cản lớn chịu lực cản lớn hơn.'],
  ch:['NB','Lực cản của nước tác dụng lên con tàu đang chạy có chiều','ngược chiều chuyển động của tàu.',['cùng chiều chuyển động của tàu.','luôn hướng thẳng lên trên.','luôn hướng sang phải.'],'Lực cản cản trở chuyển động.'],
  ca:['TH','Thân cá có hình thuôn dài giúp cá bơi nhanh vì','lực cản của nước nhỏ.',['lực cản của nước lớn.','cá nhẹ hơn.','nước đẩy cá về phía sau.'],'Hình thuôn làm nước dễ chảy qua thân cá.'],
  du:['TH','Khi nhảy dù, người ta mở dù ra để','tăng lực cản của không khí, rơi chậm lại.',['giảm lực cản của không khí, rơi nhanh hơn.','tăng khối lượng của người.','giảm lực hút của Trái Đất.'],'Dù có diện tích mặt cản lớn.'],
  di:['TH','Đi bộ dưới nước khó hơn đi bộ trên cạn vì','lực cản của nước lớn hơn lực cản của không khí.',['dưới nước không có ma sát.','dưới nước người nặng hơn.','không khí không có trong nước.'],'Nước cản trở chuyển động mạnh hơn không khí.'],
  gi:['VD','Thả cùng độ cao một tờ giấy để phẳng và một tờ giấy giống hệt được vo tròn. Tờ giấy vo tròn rơi nhanh hơn vì','lực cản của không khí lên nó nhỏ hơn.',['nó nặng hơn.','lực hút của Trái Đất lên nó lớn hơn.','nó không chịu lực cản của không khí.'],'Hai tờ có khối lượng bằng nhau, tờ vo tròn có diện tích mặt cản nhỏ hơn.']
});
const GL=[['làm mũi tàu nhọn, thân tàu thuôn',1],['vận động viên bơi mặc đồ bơi bó sát',1],['người đua xe đạp cúi rạp người',1],['máy bay có thân thuôn dài',1],['tàu ngầm có hình như con cá',1],['mở dù khi nhảy từ máy bay',0],['chân vịt dùng khi bơi có bản rộng',0],['mái chèo có bản rộng',0],['diều có mặt giấy rộng',0]];
NX(45,{
  gl:['TH',r=>{const a=r.pick(GL.filter(x=>x[1])),W=duoi(3,GL.filter(x=>!x[1]),r);return{q:'Trường hợp nào sau đây nhằm <b>giảm</b> lực cản của nước hoặc không khí?',a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:'Hình thuôn, diện tích mặt cản nhỏ thì lực cản nhỏ; bề mặt rộng thì lực cản lớn.'}}],
  ss:['TH',r=>{const S=r.shuffle([20,40,60,80]),to=r.chance(.5),x=to?80:20,i=S.indexOf(x);return{q:`Kéo bốn tấm cản phẳng trong nước với tốc độ như nhau, mặt tấm vuông góc với hướng kéo. Diện tích các tấm: ${S.map((s,j)=>`tấm ${j+1}: ${s} cm²`).join('; ')}. Tấm nào chịu lực cản ${to?'lớn':'nhỏ'} nhất?`,a:`Tấm ${i+1}.`,w:[1,2,3,4].filter(j=>j!==i+1).map(j=>`Tấm ${j}.`),s:`Diện tích mặt cản càng ${to?'lớn':'nhỏ'} thì lực cản càng ${to?'lớn':'nhỏ'}.`}}]
});
BT(45,{
  dem:['TH',r=>{const {n,ds,dg}=DM(r,GL,5,4);return{d:`Cho các trường hợp: ${ds}.`,h:'số trường hợp nhằm giảm lực cản của nước hoặc không khí',a:n,u:'trường hợp',w:[],s:`Giảm lực cản: ${dg}.`}},'tln'],
  tnk:['TH',r=>{const a=r.pick([.4,.5,.6,.8]),b=a+r.pick([.4,.6,.8,1]);return{d:`Kéo xe lắp tấm cản trong hộp thuỷ tinh. Lực kế chỉ ${so(a)} N khi hộp chưa có nước và ${so(b)} N khi hộp có nước, tốc độ kéo như nhau.`,h:'phần lực kéo tăng thêm do lực cản của nước',a:+(b-a).toFixed(1),u:'N',w:[a+b,b,a],s:`${so(b)} − ${so(a)} = ${so(b-a)} N.`}}],
  tnd:['VD',r=>{const a=r.pick([.4,.5,.6]),n=r.pick([1.5,2,2.5,3]);return{d:`Kéo xe lắp tấm cản trong nước, lực kế chỉ ${so(a)} N khi dùng tấm cản nhỏ và ${so(+(a*n).toFixed(2))} N khi dùng tấm cản lớn.`,h:'số lần lực kéo tăng khi thay tấm cản nhỏ bằng tấm cản lớn',a:n,u:'lần',w:[a*n,a*n-a,n+1],s:`${so(+(a*n).toFixed(2))}/${so(a)} = ${so(n)} lần.`}}],
  tntb:['NB',r=>{const m=r.pick([.6,.8,1.2,1.5]),L=r.shuffle([m-.1,m,m+.1]).map(x=>+x.toFixed(1));return{d:`Ba lần đo lực kéo xe có tấm cản trong nước được: ${L.map(x=>so(x)+' N').join('; ')}.`,h:'giá trị trung bình của lực kéo',a:m,u:'N',w:[3*m,m/3,m+1],s:`(${L.map(so).join(' + ')})/3 = ${so(m)} N.`}}],
  bo:['VDC',r=>{const s=r.pick([40,60,80]),a=r.pick([.5,1]),b=r.pick([1.5,2]);return{d:`Một bạn đi bộ hết đoạn đường ${s} m. Trên cạn bạn đi được ${so(b)} m mỗi giây, khi lội dưới nước chỉ đi được ${so(a)} m mỗi giây vì lực cản của nước lớn.`,h:'thời gian đi dưới nước nhiều hơn đi trên cạn',a:+(s/a-s/b).toFixed(4),u:'s',...(tk(s/a-s/b)?{}:{tr:1}),w:[s/a,s/b,s/a+s/b],s:`Dưới nước: ${s}/${so(a)} = ${so(s/a)} s; trên cạn: ${s}/${so(b)} = ${tk(s/b)?so(s/b):'khoảng '+so(lam(s/b,1))} s; nhiều hơn ${tk(s/a-s/b)?so(s/a-s/b):'khoảng '+so(lam(s/a-s/b,1))} s.`}}]
});
DEM(45,'dem1','TH','lực cản của nước, của không khí',CN);
DB(45,{
  tn1:['VD',r=>{const a=r.pick([.4,.5]),b=r.pick([.8,.9]),c=r.pick([1.4,1.5]);return{d:`Trong thí nghiệm, học sinh kéo đều một xe lắp tấm cản trong hộp với tốc độ như nhau. Số chỉ lực kế: hộp không có nước, tấm cản nhỏ: ${so(a)} N; hộp có nước, tấm cản nhỏ: ${so(b)} N; hộp có nước, tấm cản lớn: ${so(c)} N.`,i:[
    ['Nước đã gây ra lực cản lên tấm cản.','Nước không gây ra lực cản lên tấm cản.',`Số chỉ lực kế tăng từ ${so(a)} N lên ${so(b)} N khi có nước.`],
    ['Tấm cản lớn chịu lực cản của nước lớn hơn tấm cản nhỏ.','Tấm cản lớn chịu lực cản của nước nhỏ hơn tấm cản nhỏ.',`${so(c)} N > ${so(b)} N.`],
    [`Khi thay tấm cản nhỏ bằng tấm cản lớn trong nước, lực kéo tăng thêm ${so(c-b)} N.`,`Khi thay tấm cản nhỏ bằng tấm cản lớn trong nước, lực kéo tăng thêm ${so(c+b)} N.`,`${so(c)} − ${so(b)} = ${so(c-b)} N.`],
    ['Để so sánh được, phải kéo xe với tốc độ như nhau trong các lần đo.','Trong các lần đo, có thể kéo xe nhanh, chậm tuỳ ý.','Chỉ thay đổi một yếu tố, giữ nguyên các yếu tố khác.']]}}],
  d1:['TH',()=>({d:'Thả rơi cùng lúc, cùng độ cao hai tờ giấy giống hệt nhau, một tờ để phẳng, một tờ vo tròn.',i:[
    ['Tờ giấy vo tròn chạm đất trước.','Tờ giấy để phẳng chạm đất trước.','Tờ vo tròn chịu lực cản của không khí nhỏ hơn.'],
    ['Hai tờ giấy có khối lượng bằng nhau.','Tờ giấy vo tròn có khối lượng lớn hơn.','Vo tròn không làm thay đổi lượng giấy.'],
    ['Cả hai tờ giấy đều chịu lực hút của Trái Đất.','Chỉ tờ giấy vo tròn chịu lực hút của Trái Đất.','Trái Đất hút mọi vật.'],
    ['Diện tích mặt cản của tờ giấy để phẳng lớn hơn.','Diện tích mặt cản của tờ giấy để phẳng nhỏ hơn.','Tờ giấy phẳng trải rộng ra.']]})]
});
TA(45,{
  t1:['TH',()=>({d:'',p:[
    ['Lực cản của nước lên vật phụ thuộc thế nào vào diện tích mặt cản? Nêu một ví dụ.',[['Diện tích mặt cản càng lớn thì lực cản càng lớn',.25],['Nêu đúng một ví dụ, chẳng hạn mái chèo bản rộng đẩy được nhiều nước',.25]]],
    ['Vì sao tàu ngầm được chế tạo có hình dạng thuôn như con cá?',[['Hình thuôn làm lực cản của nước nhỏ',.25],['Tàu chạy nhanh hơn, tốn ít nhiên liệu hơn',.25]]]]})],
  t2:['VD',()=>({d:'Hai người thi đi bộ, một người đi trên bờ, một người đi dưới nước ngập đến ngực.',p:[
    ['Ai đi nhanh hơn khi cả hai cùng cố gắng như nhau? Vì sao?',[['Người đi trên bờ đi nhanh hơn',.25],['Lực cản của không khí nhỏ hơn lực cản của nước',.25]]],
    ['Người đi dưới nước nên làm thế nào để đi nhanh hơn? Giải thích.',[['Nghiêng người, khép tay sát người hoặc chuyển sang bơi (nêu được một cách)',.25],['Làm giảm diện tích mặt cản nên lực cản của nước nhỏ hơn',.25]]]]})]
});
}
