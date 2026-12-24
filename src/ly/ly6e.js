/* ================================================================
   Vật lí 6 (phần Vật lí của Khoa học tự nhiên 6): Chương X Trái Đất và bầu trời (Bài 52 – 55)
   Hình: hinhND (Trái Đất được chiếu sáng), hinhTrang (các pha Mặt Trăng), hinhHMT (tám hành tinh) ở ly-nen.js.
   Số liệu thiên văn lấy theo SGK KHTN 6 (Bài 53 – 55) và luôn cho sẵn trong đề khi phải tính.
   ================================================================ */
LY_G=6;
{
const duoi=(n,L,r)=>r.shuffle(L).slice(0,n);
const DM=(r,L,n6=6,m=4)=>{const n=r.int(1,m),A=r.shuffle(r.shuffle(L.filter(x=>x[1])).slice(0,n).concat(r.shuffle(L.filter(x=>!x[1])).slice(0,n6-n)));return{n,ds:A.map(x=>x[0]).join('; '),dg:A.filter(x=>x[1]).map(x=>x[0]).join('; ')}};
/* ---------------- Bài 52. Chuyển động nhìn thấy của Mặt Trời. Thiên thể ---------------- */
const TD=[
  ['Trái Đất tự quay quanh trục của nó từ tây sang đông.','Trái Đất tự quay quanh trục của nó từ đông sang tây.','Vì vậy ta thấy Mặt Trời đi theo chiều ngược lại.'],
  ['Từ Trái Đất, ta thấy Mặt Trời mọc ở hướng đông.','Từ Trái Đất, ta thấy Mặt Trời mọc ở hướng tây.','Mặt Trời mọc ở hướng đông, lặn ở hướng tây.'],
  ['Từ Trái Đất, ta thấy Mặt Trời lặn ở hướng tây.','Từ Trái Đất, ta thấy Mặt Trời lặn ở hướng bắc.','Mặt Trời mọc ở hướng đông, lặn ở hướng tây.'],
  ['Trái Đất quay một vòng quanh trục của nó hết 24 giờ.','Trái Đất quay một vòng quanh trục của nó hết 12 giờ.','Đó là một ngày – đêm.'],
  ['Chuyển động của Mặt Trời từ đông sang tây trong ngày là chuyển động nhìn thấy.','Chuyển động của Mặt Trời từ đông sang tây trong ngày là chuyển động thực.','Chuyển động thực là sự tự quay của Trái Đất.'],
  ['Có ngày và đêm liên tiếp là do Trái Đất tự quay quanh trục.','Có ngày và đêm liên tiếp là do Mặt Trời lúc sáng, lúc tắt.','Mặt Trời luôn chiếu sáng một nửa Trái Đất.']];
LT(52,'td','NB','chuyển động nhìn thấy của Mặt Trời',TD);
const TH=[
  ['Mặt Trời là một ngôi sao.','Mặt Trời là một hành tinh.','Mặt Trời tự phát sáng nên là sao.'],
  ['Trái Đất là hành tinh quay quanh Mặt Trời.','Trái Đất là vệ tinh của Mặt Trăng.','Mặt Trăng mới là vệ tinh của Trái Đất.'],
  ['Mặt Trăng là vệ tinh của Trái Đất.','Mặt Trăng là một ngôi sao.','Mặt Trăng không tự phát sáng, quay quanh Trái Đất.'],
  ['Hành tinh không tự phát sáng.','Hành tinh tự phát sáng như Mặt Trời.','Ta thấy hành tinh nhờ chúng được sao chiếu sáng.'],
  ['Sao là thiên thể tự phát sáng.','Sao là thiên thể không tự phát sáng.','Ví dụ Mặt Trời.'],
  ['Sao chổi được cấu tạo chủ yếu từ khối khí đóng băng và bụi vũ trụ.','Sao chổi là ngôi sao tự phát sáng như Mặt Trời.','Sao chổi phản xạ ánh sáng mặt trời.']];
LT(52,'th','TH','sao, hành tinh, vệ tinh',TH);
HD(52,{
  vs:['TH','Ta thấy Mặt Trời mọc ở hướng đông và lặn ở hướng tây là do','Trái Đất tự quay quanh trục từ tây sang đông.',['Trái Đất tự quay quanh trục từ đông sang tây.','Mặt Trời quay quanh Trái Đất.','Mặt Trăng quay quanh Trái Đất.'],'Chuyển động nhìn thấy của Mặt Trời ngược chiều tự quay của Trái Đất.'],
  tt:['NB','Thiên thể là tên gọi chung của','các vật thể tự nhiên tồn tại trong không gian vũ trụ.',['các vệ tinh nhân tạo do con người phóng lên.','các vật có trên mặt đất.','các đám mây trong khí quyển.'],'Ví dụ sao, hành tinh, vệ tinh, sao chổi.'],
  vtn:['TH','Vệ tinh nhân tạo Spút-nhích <b>không</b> phải là một thiên thể vì nó','do con người chế tạo.',['quay quanh Trái Đất.','không tự phát sáng.','bay ngoài khí quyển.'],'Thiên thể là vật thể tự nhiên.'],
  cs:['NB','Tập hợp các sao mà đường tưởng tượng nối chúng với nhau có dạng hình học xác định gọi là','chòm sao.',['sao chổi.','hành tinh.','hệ Mặt Trời.'],'Ví dụ chòm sao Gấu Lớn.'],
  xe:['TH','Ngồi trên xe đang chạy, ta thấy hàng cây bên đường chạy ngược lại. Chuyển động của hàng cây là','chuyển động nhìn thấy.',['chuyển động thực.','chuyển động tự quay của Trái Đất.','chuyển động quanh Mặt Trời.'],'Hàng cây đứng yên so với mặt đất, xe mới chuyển động.'],
  dem:['TH','Khi ở Việt Nam là ban đêm thì phần Trái Đất có Việt Nam','không được Mặt Trời chiếu sáng.',['đang quay về phía Mặt Trời.','ngừng quay quanh trục.','bị Mặt Trăng che khuất hoàn toàn.'],'Mặt Trời chỉ chiếu sáng một nửa Trái Đất tại mỗi thời điểm.'],
  sc:['NB','Thiên thể nào có dạng giống cái chổi, cấu tạo chủ yếu từ khối khí đóng băng và bụi vũ trụ?','Sao chổi.',['Mặt Trăng.','Hoả tinh.','Mặt Trời.'],'Sao chổi có phần đuôi sáng dài.']
});
const TTL=[['Mặt Trời','sao'],['Trái Đất','hành tinh'],['Hoả tinh','hành tinh'],['Kim tinh','hành tinh'],['Mộc tinh','hành tinh'],['Thổ tinh','hành tinh'],['Mặt Trăng','vệ tinh']];
const SG=[['Mặt Trời',1],['sao Bắc Cực',1],['các sao trong chòm sao Gấu Lớn',1],['sao Thiên Lang',1],['Mặt Trăng',0],['Trái Đất',0],['Kim tinh',0],['Hoả tinh',0],['sao chổi',0],['Mộc tinh',0]];
NX(52,{
  lo:['NB',r=>{const a=r.pick(TTL.filter((x,i)=>i===0||i===6||i===r.int(1,5)));return{q:`${a[0]} thuộc loại thiên thể nào?`,a:hoa1(a[1])+'.',w:['sao','hành tinh','vệ tinh','chòm sao'].filter(x=>x!==a[1]).map(x=>hoa1(x)+'.'),s:a[1]==='sao'?'Mặt Trời tự phát sáng nên là sao.':a[1]==='vệ tinh'?'Mặt Trăng quay quanh Trái Đất nên là vệ tinh.':`${a[0]} không tự phát sáng, quay quanh Mặt Trời nên là hành tinh.`}}],
  sa:['NB',r=>{const y=r.chance(.5)?1:0,a=r.pick(SG.filter(x=>x[1]===y)),W=duoi(3,SG.filter(x=>x[1]!==y),r);return{q:`Thiên thể nào sau đây ${y?'':'<b>không</b> '}tự phát sáng?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:y?'Mặt Trời và các sao tự phát sáng.':'Mặt Trăng, các hành tinh và sao chổi chỉ phản xạ ánh sáng mặt trời.'}}],
  hd:['TH',r=>{const N=['M','N','P','Q'],G=r.shuffle(r.chance(.5)?[180,60,0,-50]:[0,130,180,-130]),d=G.filter(g=>Math.abs(g)<90).length===1,L=G.map((g,i)=>[g,N[i]]),x=L.find(l=>(Math.abs(l[0])<90)===d);return{q:`Hình vẽ mô tả Trái Đất được Mặt Trời chiếu sáng. Điểm nào đang là ban ${d?'đêm':'ngày'}?${hinhND(L)}`,a:`Điểm ${x[1]}.`,w:N.filter(n=>n!==x[1]).map(n=>`Điểm ${n}.`),s:d?`Điểm ${x[1]} nằm ở nửa Trái Đất không được chiếu sáng.`:`Điểm ${x[1]} nằm ở nửa Trái Đất được chiếu sáng.`}}],
  bo:['TH',r=>{const s=r.chance(.5);return{q:`Vào ${s?'buổi sáng sớm':'cuối buổi chiều'}, bóng của cái cây trên mặt đất nằm về phía nào của cây?`,a:s?'Phía tây.':'Phía đông.',w:[s?'Phía đông.':'Phía tây.','Phía trên ngọn cây.','Cây không có bóng.'],s:s?'Buổi sáng Mặt Trời ở phía đông nên bóng cây ngả về phía tây.':'Buổi chiều Mặt Trời ở phía tây nên bóng cây ngả về phía đông.'}}]
});
const Q24='Trái Đất tự quay một vòng (360°) hết 24 giờ. ';
BT(52,{
  goc:['TH',r=>{const t=r.pick([2,3,4,5,6,8,10]);return{d:Q24.trim(),h:`góc Trái Đất quay được trong ${t} giờ`,a:15*t,u:'°',w:[360/t===15*t?20*t:Math.round(360/t),24*t===15*t?0:24*t,15*t/2],s:`Mỗi giờ quay 360/24 = 15 độ; ${t} giờ quay 15·${t} = ${15*t} độ.`}}],
  gio:['VD',r=>{const t=r.pick([2,3,4,5,6,8]);return{d:Q24.trim(),h:`thời gian để Trái Đất quay được một góc ${15*t}°`,a:t,u:'giờ',w:[2*t,t+1,24-t],s:`Mỗi giờ quay 360/24 = 15 độ; ${15*t}/15 = ${t} giờ.`}}],
  vong:['NB',r=>{const n=r.pick([2,3,5,7,10]);return{d:'Trái Đất tự quay một vòng quanh trục hết 24 giờ.',h:`số vòng Trái Đất tự quay được trong ${24*n} giờ`,a:n,u:'vòng',w:[2*n,24*n,n+1],s:`${24*n}/24 = ${n} vòng.`}}],
  moc:['TH',r=>{const a=r.pick([5,5.5,6]),L=r.pick([11,11.5,12,12.5,13]),gi=x=>`${Math.floor(x)} giờ${x%1?' 30 phút':''}`;return{d:`Một ngày, Mặt Trời mọc lúc ${gi(a)} và lặn lúc ${gi(a+L)}.`,h:'thời gian có ánh sáng ban ngày',a:L,u:'giờ',w:[a+L,24-L===L?L+1:24-L,L-2],s:`Từ ${gi(a)} đến ${gi(a+L)} là ${so(L)} giờ.`}}],
  tndh:['VD',r=>{const a=r.pick([7,8,9]),n=r.pick([2,3,4,5]);return{d:`Trên mặt đồng hồ mặt trời, mỗi giờ ứng với một góc 15°. Lúc ${a} giờ, bóng kim chỉ vạch ${a} giờ. Sau đó bóng kim quay thêm một góc ${15*n}°.`,h:'thời điểm lúc này',a:a+n,u:'giờ',w:[a+n+1,a+2*n===a+n+1?a+n+2:a+2*n,n],s:`${15*n}/15 = ${n} giờ; ${a} + ${n} = ${a+n} giờ.`}}],
  dem:['TH',r=>{const {n,ds,dg}=DM(r,SG.filter(x=>!/^các/.test(x[0])),6,3);return{d:`Cho các thiên thể: ${ds}.`,h:'số thiên thể tự phát sáng',a:n,u:'thiên thể',w:[],s:`Tự phát sáng: ${dg}.`}},'tln']
});
DEM(52,'dem1','TH','chuyển động nhìn thấy của Mặt Trời',TD);
DEM(52,'dem2','TH','sao, hành tinh, vệ tinh',TH);
DB(52,{
  d1:['TH',()=>({d:'Dùng quả địa cầu làm mô hình Trái Đất và đèn pin làm Mặt Trời. Chiếu đèn vào quả địa cầu rồi quay đều quả địa cầu quanh trục.',i:[
    ['Tại mỗi thời điểm, đèn chỉ chiếu sáng một nửa quả địa cầu.','Tại mỗi thời điểm, đèn chiếu sáng toàn bộ quả địa cầu.','Nửa còn lại ở phía sau, không nhận được ánh sáng.'],
    ['Nửa quả địa cầu được chiếu sáng ứng với ban ngày.','Nửa quả địa cầu được chiếu sáng ứng với ban đêm.','Nơi được Mặt Trời chiếu sáng là ban ngày.'],
    ['Khi quả địa cầu quay, một điểm trên đó lần lượt đi qua vùng sáng và vùng tối.','Khi quả địa cầu quay, một điểm trên đó luôn ở trong vùng sáng.','Vì vậy có ngày và đêm liên tiếp.'],
    ['Để mô tả đúng, phải quay quả địa cầu từ tây sang đông.','Để mô tả đúng, phải quay quả địa cầu từ đông sang tây.','Trái Đất tự quay từ tây sang đông.']]})],
  d2:['VD',r=>{const L=r.pick([[180,'M'],[150,'M'],[-155,'M']]),K=r.pick([[0,'N'],[30,'N'],[-25,'N']]);return{d:`Hình vẽ mô tả Trái Đất được Mặt Trời chiếu sáng, có hai điểm M và N trên Trái Đất.${hinhND([L,K])}`,i:[
    ['Ở điểm M đang là ban ngày.','Ở điểm M đang là ban đêm.','Điểm M ở nửa được chiếu sáng.'],
    ['Ở điểm N đang là ban đêm.','Ở điểm N đang là ban ngày.','Điểm N ở nửa không được chiếu sáng.'],
    ['Sau 24 giờ, điểm M lại trở về vị trí được chiếu sáng như lúc đầu.','Sau 12 giờ, điểm M quay được một vòng quanh trục Trái Đất.','Trái Đất tự quay một vòng hết 24 giờ.'],
    ['Nhờ Trái Đất tự quay, điểm N sẽ có lúc là ban ngày.','Điểm N sẽ luôn luôn là ban đêm.','Trái Đất tự quay nên các nơi lần lượt được chiếu sáng.']]}}]
});
TA(52,{
  t1:['TH',()=>({d:'Hằng ngày, từ Trái Đất ta thấy Mặt Trời mọc rồi lặn.',p:[
    ['Mặt Trời mọc, lặn ở hướng nào? Vì sao ta thấy như vậy?',[['Mọc ở hướng đông, lặn ở hướng tây',.25],['Vì Trái Đất tự quay quanh trục từ tây sang đông',.25]]],
    ['Vì sao trên Trái Đất có ngày và đêm liên tiếp?',[['Mặt Trời chỉ chiếu sáng một nửa Trái Đất tại mỗi thời điểm',.25],['Trái Đất tự quay nên các nơi lần lượt được chiếu sáng rồi khuất sáng',.25]]]]})],
  t2:['TH',r=>{const t=r.pick([3,4,5,6]);return{d:`${Q24}Mặt Trời, Trái Đất và Mặt Trăng là ba thiên thể quen thuộc.`,p:[
    ['Trong ba thiên thể trên, đâu là sao, hành tinh, vệ tinh?',[['Mặt Trời là sao',.25],['Trái Đất là hành tinh, Mặt Trăng là vệ tinh',.25]]],
    [`Tính góc Trái Đất quay được trong ${t} giờ.`,[['Mỗi giờ quay được 360/24 = 15 độ',.25],[`${t} giờ quay được 15·${t} = ${15*t} độ`,.25]]]]}}]
});

/* ---------------- Bài 53. Mặt Trăng ---------------- */
const TR=[
  ['Mặt Trăng là vệ tinh tự nhiên duy nhất của Trái Đất.','Mặt Trăng là một hành tinh quay quanh Mặt Trời như Hoả tinh.','Mặt Trăng quay quanh Trái Đất.'],
  ['Ta nhìn thấy Mặt Trăng vì nó phản chiếu ánh sáng mặt trời.','Ta nhìn thấy Mặt Trăng vì nó tự phát sáng.','Mặt Trăng không tự phát sáng.'],
  ['Phía Mặt Trăng hướng về Mặt Trời luôn được chiếu sáng.','Mặt Trời luôn chiếu sáng toàn bộ bề mặt Mặt Trăng.','Tại mỗi thời điểm chỉ một nửa Mặt Trăng được chiếu sáng.'],
  ['Mặt Trăng quay quanh Trái Đất hết khoảng một tháng.','Mặt Trăng quay quanh Trái Đất hết khoảng một ngày.','Khoảng 27 ngày để quay hết một vòng.'],
  ['Khi Trăng tròn, ta thấy toàn bộ phần Mặt Trăng được chiếu sáng.','Khi Trăng tròn, ta không thấy phần Mặt Trăng được chiếu sáng.','Khi đó nửa sáng hướng về phía Trái Đất.'],
  ['Hình dạng nhìn thấy của Mặt Trăng thay đổi theo từng ngày.','Hình dạng nhìn thấy của Mặt Trăng không bao giờ thay đổi.','Các hình dạng đó gọi là các pha của Mặt Trăng.']];
LT(53,'tr','NB','Mặt Trăng',TR);
LT(53,'ph','TH','sự thay đổi hình dạng nhìn thấy của Mặt Trăng',[
  ['Khi không Trăng, phần Mặt Trăng được chiếu sáng quay về phía ngược với Trái Đất.','Khi không Trăng, Mặt Trăng biến mất khỏi bầu trời.','Mặt Trăng vẫn còn, chỉ là ta không thấy phần sáng.'],
  ['Hình dạng nhìn thấy của Mặt Trăng thay đổi vì vị trí Mặt Trời, Trái Đất, Mặt Trăng thay đổi.','Hình dạng nhìn thấy của Mặt Trăng thay đổi vì mây che Mặt Trăng.','Ta nhìn phần được chiếu sáng ở các góc khác nhau.'],
  ['Mặt Trăng luôn là một khối gần hình cầu, dù ta thấy Trăng khuyết.','Khi Trăng khuyết, Mặt Trăng bị mất đi một phần.','Chỉ có phần sáng nhìn thấy được thay đổi.'],
  ['Khi thấy bán nguyệt, ta nhìn thấy một nửa hình tròn sáng.','Khi thấy bán nguyệt, ta nhìn thấy cả hình tròn sáng.','Bán nguyệt có nghĩa là nửa Trăng.'],
  ['Từ ngày không Trăng đến ngày Trăng tròn, phần sáng nhìn thấy tăng dần.','Từ ngày không Trăng đến ngày Trăng tròn, phần sáng nhìn thấy giảm dần.','Trăng khuyết, bán nguyệt, Trăng khuyết rồi Trăng tròn.'],
  ['Thời gian giữa hai lần Trăng tròn liên tiếp khoảng 29,5 ngày.','Thời gian giữa hai lần Trăng tròn liên tiếp khoảng 7 ngày.','Khoảng thời gian này gọi là Tuần Trăng.']]);
HD(53,{
  vt:['NB','Mặt Trăng là','vệ tinh tự nhiên của Trái Đất.',['hành tinh của hệ Mặt Trời.','ngôi sao gần Trái Đất nhất.','vệ tinh nhân tạo của Trái Đất.'],'Mặt Trăng quay quanh Trái Đất.'],
  as:['NB','Ánh sáng từ Mặt Trăng mà ta nhìn thấy là','ánh sáng mặt trời được Mặt Trăng phản chiếu.',['ánh sáng do Mặt Trăng tự phát ra.','ánh sáng từ Trái Đất phát ra.','ánh sáng của các sao ở gần Mặt Trăng.'],'Mặt Trăng không tự phát sáng.'],
  ng:['TH','Ta thấy Mặt Trăng có các hình dạng khác nhau là do','vị trí tương đối giữa Mặt Trời, Trái Đất và Mặt Trăng thay đổi.',['Mặt Trăng thay đổi kích thước.','Mặt Trời lúc sáng, lúc tắt.','mây che mất một phần Mặt Trăng.'],'Ta nhìn phần được chiếu sáng ở các góc nhìn khác nhau.'],
  kt:['TH','Vào đêm không Trăng, từ Trái Đất ta không nhìn thấy Mặt Trăng vì','phần được chiếu sáng của Mặt Trăng không quay về phía Trái Đất.',['Mặt Trời không chiếu sáng Mặt Trăng.','Mặt Trăng đã rời xa Trái Đất.','Mặt Trăng ngừng phát sáng.'],'Phần tối của Mặt Trăng quay về phía Trái Đất.'],
  rd:['TH','Ca dao, tục ngữ có câu: “Mười rằm trăng náu, mười sáu trăng treo”. Vào khoảng ngày 15, 16 âm lịch, ta nhìn thấy','Trăng tròn.',['không Trăng.','bán nguyệt đầu tháng.','Trăng khuyết hình lưỡi liềm.'],'Giữa tháng âm lịch là lúc Trăng tròn.'],
  mp:['VD','Từ Trái Đất, ta luôn chỉ quan sát được một phía của Mặt Trăng vì','thời gian Mặt Trăng tự quay một vòng bằng thời gian nó quay một vòng quanh Trái Đất.',['Mặt Trăng không quay quanh Trái Đất.','Mặt Trời chỉ chiếu sáng được phía đó.','Trái Đất không tự quay quanh trục.'],'Hai chuyển động quay có thời gian bằng nhau nên một phía luôn hướng về Trái Đất.']
});
const PHA=[[0,'Không Trăng'],[.25,'Trăng khuyết',1],[.5,'Bán nguyệt',1],[.75,'Trăng khuyết',1],[1,'Trăng tròn'],[.75,'Trăng khuyết',-1],[.5,'Bán nguyệt',-1],[.25,'Trăng khuyết',-1]];
NX(53,{
  ht:['NB',r=>{const N=['1','2','3','4'],P=r.shuffle([[0,'không Trăng'],[r.pick([.25,.75]),'Trăng khuyết'],[.5,'bán nguyệt'],[1,'Trăng tròn']]),i=r.int(0,3);return{q:`Hình nào mô tả Mặt Trăng vào ngày ${P[i][1]}? (Phần để trắng là phần sáng nhìn thấy được.)${hinhTrang(P.map((p,j)=>[p[0],'Hình '+N[j],1]))}`,a:`Hình ${N[i]}.`,w:N.filter((x,j)=>j!==i).map(x=>`Hình ${x}.`),s:`Ngày ${P[i][1]} ta thấy ${P[i][0]===0?'Mặt Trăng tối hoàn toàn':P[i][0]===1?'cả hình tròn sáng':P[i][0]===.5?'một nửa hình tròn sáng':'phần sáng khác nửa hình tròn'}.`}}],
  te:['NB',r=>{const p=r.pick([[0,'Không Trăng'],[.25,'Trăng khuyết'],[.5,'Bán nguyệt'],[.75,'Trăng khuyết'],[1,'Trăng tròn']]);return{q:`Hình vẽ mô tả hình dạng nhìn thấy của Mặt Trăng (phần để trắng là phần sáng). Pha này gọi là${hinhTrang([[p[0],'',r.pick([1,-1])]])}`,a:p[1].charAt(0).toLowerCase().replace('t','T')+p[1].slice(1)+'.',w:['không Trăng','Trăng khuyết','bán nguyệt','Trăng tròn'].filter(x=>x.toLowerCase()!==p[1].toLowerCase()).map(x=>x+'.'),s:p[0]===.5?'Bán nguyệt là nửa Trăng.':p[0]===0?'Không nhìn thấy phần nào được chiếu sáng.':p[0]===1?'Nhìn thấy toàn bộ phần được chiếu sáng.':'Phần sáng nhìn thấy không phải nửa hình tròn và cũng không phải cả hình tròn.'}}],
  st:['VD',r=>{const i=r.pick([0,2,4]),K=['Không Trăng','','Bán nguyệt đầu tháng','','Trăng tròn','','Bán nguyệt cuối tháng'],S={0:2,2:4,4:6}[i];return{q:`Nếu hôm nay là ngày ${K[i].charAt(0).toLowerCase().replace('t','T')+K[i].slice(1)} thì khoảng một tuần sau ta sẽ thấy`,a:K[S].charAt(0).toLowerCase().replace('t','T')+K[S].slice(1)+'.',w:[0,2,4,6].filter(x=>x!==S).map(x=>K[x].charAt(0).toLowerCase().replace('t','T')+K[x].slice(1)+'.'),s:'Thứ tự các pha, cách nhau khoảng một tuần: không Trăng, bán nguyệt đầu tháng, Trăng tròn, bán nguyệt cuối tháng.'}}],
  thu:['VD',r=>{const A=['không Trăng','Trăng khuyết','bán nguyệt','Trăng tròn'],g=r.chance(.5),f=L=>L.join(' → ')+'.',D=[A[0],A[1],A[2],A[3]],N=[A[3],A[2],A[1],A[0]];return{q:`Thứ tự hình dạng nhìn thấy của Mặt Trăng từ ngày ${g?'không Trăng đến ngày Trăng tròn':'Trăng tròn đến ngày không Trăng'} là`,a:f(g?D:N),w:[f(g?[A[0],A[2],A[1]+' hình lưỡi liềm',A[3]]:[A[3],A[1]+' hình lưỡi liềm',A[2],A[0]]),f(g?N:D),f([A[2],A[3],A[1],A[0]])],s:g?'Phần sáng nhìn thấy tăng dần: hình lưỡi liềm, nửa hình tròn rồi cả hình tròn.':'Phần sáng nhìn thấy giảm dần: cả hình tròn, nửa hình tròn, hình lưỡi liềm rồi không thấy.'}}]
});
const T29='Thời gian giữa hai lần Trăng tròn liên tiếp là 29,5 ngày. ';
BT(53,{
  tuan:['TH',r=>{const n=r.pick([2,3,4,6]);return{d:T29.trim(),h:`thời gian từ lần Trăng tròn thứ nhất đến lần Trăng tròn thứ ${n+1}`,a:29.5*n,u:'ngày',w:[29.5*(n+1),30*n+1,29.5+n],s:`Có ${n} khoảng thời gian: ${n}·29,5 = ${so(29.5*n)} ngày.`}}],
  nua:['TH',r=>{const k=r.pick([2,4]);return{d:'Từ không Trăng đến Trăng tròn là nửa Tuần Trăng. Coi một Tuần Trăng là 30 ngày.',h:k===2?'thời gian từ không Trăng đến Trăng tròn':'thời gian từ không Trăng đến bán nguyệt đầu tháng, biết đó là một phần tư Tuần Trăng',a:30/k,u:'ngày',w:[30,k===2?7.5:15,k===2?10:12],s:`30/${k} = ${so(30/k)} ngày.`}}],
  sau:['VD',r=>{const P=[['không Trăng',0],['bán nguyệt đầu tháng',8],['Trăng tròn',16],['bán nguyệt cuối tháng',23]],i=r.int(0,2),j=r.int(i+1,3),n=P[j][1]-P[i][1];return{d:`Tính từ ngày không Trăng, sau 8 ngày thấy bán nguyệt đầu tháng, sau 16 ngày thấy Trăng tròn, sau 23 ngày thấy bán nguyệt cuối tháng.`,h:`thời gian từ ${P[i][1]?P[i][0]:'ngày không Trăng'} đến ${P[j][0]}`,a:n,u:'ngày',w:[P[j][1]+P[i][1]===n?n+5:P[j][1]+P[i][1],n+3,Math.max(1,n-3)],s:`${P[j][1]} − ${P[i][1]} = ${n} ngày.`.replace(' − 0 = ',' = ').replace(/^(\d+) = \1 ngày/,'Theo đề bài, thời gian là $1 ngày')}}],
  nam:['VD',r=>{const n=r.pick([2,3,4]);return{d:'Mặt Trăng quay quanh Trái Đất một vòng hết 27,3 ngày.',h:`thời gian Mặt Trăng quay ${n} vòng quanh Trái Đất`,a:+(27.3*n).toFixed(1),u:'ngày',w:[27.3+n,29.5*n,27.3*(n+1)],s:`${n}·27,3 = ${so(27.3*n)} ngày.`}}],
  nhay:['VD',r=>{const h=r.pick([.3,.4,.5]);return{d:`Trên Mặt Trăng, một người nhảy lên được cao gấp 6 lần trên Trái Đất. Trên Trái Đất người đó nhảy cao ${so(h)} m.`,h:'độ cao người đó nhảy được trên Mặt Trăng',a:+(6*h).toFixed(1),u:'m',w:[6+h,+(h/5).toFixed(2),3*h],s:`6·${so(h)} = ${so(6*h)} m.`}}]
});
DEM(53,'dem1','TH','Mặt Trăng',TR);
DB(53,{
  d1:['TH',()=>({d:'Để quan sát các pha của Mặt Trăng, một nhóm học sinh treo quả bóng nhỏ trong hộp kín có các lỗ quan sát, dùng đèn pin chiếu sáng quả bóng.',i:[
    ['Quả bóng đóng vai trò Mặt Trăng.','Quả bóng đóng vai trò Mặt Trời.','Quả bóng được chiếu sáng giống như Mặt Trăng.'],
    ['Đèn pin đóng vai trò Mặt Trời.','Đèn pin đóng vai trò Trái Đất.','Đèn pin là nguồn sáng.'],
    ['Tại mỗi thời điểm, đèn chỉ chiếu sáng một nửa quả bóng.','Tại mỗi thời điểm, đèn chiếu sáng cả quả bóng.','Nửa còn lại không nhận được ánh sáng.'],
    ['Nhìn qua các lỗ khác nhau sẽ thấy phần sáng của quả bóng có hình dạng khác nhau.','Nhìn qua lỗ nào cũng thấy phần sáng của quả bóng như nhau.','Góc nhìn thay đổi nên hình dạng phần sáng nhìn thấy thay đổi.']]})],
  d2:['TH',()=>({d:`Hình vẽ mô tả bốn hình dạng nhìn thấy của Mặt Trăng (phần để trắng là phần sáng).${hinhTrang([[0,'Hình 1',1],[.25,'Hình 2',1],[.5,'Hình 3',1],[1,'Hình 4',1]])}`,i:[
    ['Hình 1 ứng với ngày không Trăng.','Hình 1 ứng với ngày Trăng tròn.','Không nhìn thấy phần sáng nào.'],
    ['Hình 3 là bán nguyệt.','Hình 2 là bán nguyệt.','Bán nguyệt là nửa hình tròn sáng.'],
    ['Hình 4 ứng với ngày Trăng tròn.','Hình 4 ứng với ngày Trăng khuyết.','Nhìn thấy cả hình tròn sáng.'],
    ['Ở cả bốn hình, Mặt Trăng đều được Mặt Trời chiếu sáng một nửa.','Ở Hình 1, Mặt Trăng không được Mặt Trời chiếu sáng.','Nửa hướng về Mặt Trời luôn được chiếu sáng, bỏ qua lúc có nguyệt thực.']]})]
});
TA(53,{
  t1:['TH',()=>({d:'Mặt Trăng là thiên thể gần Trái Đất nhất.',p:[
    ['Mặt Trăng có tự phát sáng không? Vì sao ta nhìn thấy Mặt Trăng?',[['Mặt Trăng không tự phát sáng',.25],['Ta thấy Mặt Trăng vì nó phản chiếu ánh sáng mặt trời',.25]]],
    ['Vì sao hình dạng nhìn thấy của Mặt Trăng thay đổi?',[['Mặt Trăng quay quanh Trái Đất, vị trí Mặt Trời, Trái Đất, Mặt Trăng thay đổi',.25],['Ta nhìn phần được chiếu sáng ở các góc khác nhau',.25]]]]})],
  t2:['VD',r=>{const n=r.pick([2,3,4]);return{d:T29.trim(),p:[
    ['Kể tên bốn hình dạng nhìn thấy của Mặt Trăng.',[['Không Trăng, Trăng khuyết',.25],['Bán nguyệt, Trăng tròn',.25]]],
    [`Tính thời gian từ một lần Trăng tròn đến lần Trăng tròn thứ ${n} tiếp theo.`,[[`Có ${n} khoảng thời gian, mỗi khoảng 29,5 ngày`,.25],[`${n}·29,5 = ${so(29.5*n)} ngày`,.25]]]]}}]
});

/* ---------------- Bài 54. Hệ Mặt Trời ---------------- */
/* [tên, khoảng cách AU, chu kì quay quanh Mặt Trời (ngày), chu kì tự quay (ngày)] theo SGK */
const HT=[['Thuỷ tinh',.39,88,58.9],['Kim tinh',.72,224.7,244],['Trái Đất',1,365.2,1],['Hoả tinh',1.52,687,1.03],['Mộc tinh',5.2,4343.5,.41],['Thổ tinh',9.54,10767.5,.43],['Thiên Vương tinh',19.2,30587,.72],['Hải Vương tinh',30.07,60152,.67]];
const HM=[
  ['Hệ Mặt Trời gồm Mặt Trời và các thiên thể chuyển động xung quanh Mặt Trời.','Hệ Mặt Trời chỉ gồm Mặt Trời và Trái Đất.','Ngoài các hành tinh còn có vệ tinh, sao chổi, tiểu hành tinh.'],
  ['Hệ Mặt Trời có tám hành tinh.','Hệ Mặt Trời có mười hai hành tinh.','Từ Thuỷ tinh đến Hải Vương tinh.'],
  ['Thuỷ tinh là hành tinh gần Mặt Trời nhất.','Trái Đất là hành tinh gần Mặt Trời nhất.','Trái Đất là hành tinh thứ ba tính từ Mặt Trời.'],
  ['Hải Vương tinh là hành tinh xa Mặt Trời nhất.','Hoả tinh là hành tinh xa Mặt Trời nhất.','Hải Vương tinh là hành tinh thứ tám.'],
  ['Các hành tinh vừa chuyển động quanh Mặt Trời vừa tự quay quanh trục.','Các hành tinh đứng yên, Mặt Trời quay quanh chúng.','Mặt Trời ở trung tâm của hệ.'],
  ['Các hành tinh không tự phát sáng.','Các hành tinh đều tự phát sáng như Mặt Trời.','Ta thấy các hành tinh nhờ chúng phản xạ ánh sáng mặt trời.']];
LT(54,'hm','NB','hệ Mặt Trời',HM);
LT(54,'sv','TH','các hành tinh trong hệ Mặt Trời',[
  ['Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh là các hành tinh vòng trong.','Mộc tinh, Thổ tinh là các hành tinh vòng trong.','Mộc tinh, Thổ tinh là hành tinh vòng ngoài.'],
  ['Các hành tinh vòng ngoài có thành phần chủ yếu là các hợp chất khí.','Các hành tinh vòng ngoài có thành phần chủ yếu là kim loại.','Chúng được gọi là các hành tinh khí khổng lồ.'],
  ['Hành tinh càng xa Mặt Trời thì thời gian quay một vòng quanh Mặt Trời càng dài.','Hành tinh càng xa Mặt Trời thì thời gian quay một vòng quanh Mặt Trời càng ngắn.','Thuỷ tinh hết 88 ngày, Hải Vương tinh hết hơn 60 000 ngày.'],
  ['Trái Đất nằm giữa Kim tinh và Hoả tinh.','Trái Đất nằm giữa Hoả tinh và Mộc tinh.','Thứ tự: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh.'],
  ['Các hành tinh vòng ngoài có nhiệt độ thấp vì ở xa Mặt Trời.','Các hành tinh vòng ngoài có nhiệt độ cao vì ở xa Mặt Trời.','Ở càng xa càng nhận được ít năng lượng từ Mặt Trời.'],
  ['Khoảng cách từ Trái Đất đến Mặt Trời khoảng 150 triệu km.','Khoảng cách từ Trái Đất đến Mặt Trời khoảng 150 km.','Khoảng cách này gọi là 1 AU.']]);
HD(54,{
  tm:['NB','Thiên thể ở trung tâm của hệ Mặt Trời là','Mặt Trời.',['Trái Đất.','Mặt Trăng.','Mộc tinh.'],'Các hành tinh quay quanh Mặt Trời.'],
  sh:['NB','Số hành tinh trong hệ Mặt Trời là','8.',['7.','9.','12.'],'Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh, Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh.'],
  au:['NB','1 AU (đơn vị thiên văn) bằng khoảng cách từ','Trái Đất đến Mặt Trời.',['Trái Đất đến Mặt Trăng.','Mặt Trời đến Hải Vương tinh.','Trái Đất đến Hoả tinh.'],'1 AU xấp xỉ bằng 150 triệu km.'],
  sk:['TH','Người ta hay gọi “sao Kim”, “sao Hoả”. Cách gọi này chưa chính xác vì chúng','là hành tinh, không tự phát sáng.',['là vệ tinh của Trái Đất.','không thuộc hệ Mặt Trời.','tự phát sáng mạnh hơn Mặt Trời.'],'Sao phải là thiên thể tự phát sáng.'],
  hv:['VD','Nếu đứng ở Hải Vương tinh nhìn về Mặt Trời, ta sẽ thấy Mặt Trời','nhỏ hơn so với khi nhìn từ Trái Đất.',['lớn hơn so với khi nhìn từ Trái Đất.','lớn bằng khi nhìn từ Trái Đất.','quay quanh Hải Vương tinh một vòng mỗi năm.'],'Hải Vương tinh ở xa Mặt Trời hơn Trái Đất rất nhiều.'],
  mt:['TH','Không được nhìn trực tiếp vào Mặt Trời vì','ánh sáng mặt trời quá mạnh có thể làm tổn thương mắt.',['Mặt Trời ở quá xa.','Mặt Trời sẽ bị che khuất.','ánh sáng mặt trời quá yếu nên phải căng mắt.'],'Phải dùng dụng cụ chuyên dụng để quan sát Mặt Trời.'],
  hd:['TH','Lực làm cho các hành tinh chuyển động quanh Mặt Trời mà không bay ra xa là','lực hấp dẫn của Mặt Trời.',['lực ma sát.','lực đàn hồi.','lực cản của không khí.'],'Mặt Trời có khối lượng rất lớn, hút các hành tinh.']
});
const bang=(L,c,ten)=>`${L.map(h=>`${h[0]} ${so(h[c])} ${ten}`).join('; ')}`;
NX(54,{
  tt:['TH',r=>{const i=r.int(0,7),W=duoi(3,HT.filter((h,j)=>j!==i),r);return{q:`Hình vẽ mô tả các hành tinh của hệ Mặt Trời theo thứ tự từ Mặt Trời (MT) ra xa. Hành tinh số ${i+1} là${hinhHMT()}`,a:HT[i][0]+'.',w:W.map(h=>h[0]+'.'),s:'Thứ tự: '+HT.map(h=>h[0]).join(', ')+'.'}}],
  ke:['TH',r=>{const i=r.int(1,6),t=r.chance(.5),x=HT[t?i-1:i+1],W=duoi(2,HT.filter((h,j)=>j<i-1||j>i+1),r);return{q:`Tính từ Mặt Trời ra xa, hành tinh nằm ngay ${t?'trước':'sau'} ${HT[i][0]} là`,a:x[0]+'.',w:[HT[t?i+1:i-1][0]+'.'].concat(W.map(h=>h[0]+'.')),s:'Thứ tự: '+HT.map(h=>h[0]).join(', ')+'.'}}],
  vg:['NB',r=>{const t=r.chance(.5),A=HT.slice(0,4),B=HT.slice(4),a=r.pick(t?A:B),W=duoi(3,t?B:A,r);return{q:`Hành tinh nào sau đây thuộc nhóm hành tinh vòng ${t?'trong':'ngoài'} của hệ Mặt Trời?`,a:a[0]+'.',w:W.map(h=>h[0]+'.'),s:`Vòng trong: ${A.map(h=>h[0]).join(', ')}; vòng ngoài: ${B.map(h=>h[0]).join(', ')}.`}}],
  xa:['TH',r=>{const L=r.shuffle(HT).slice(0,4),to=r.chance(.5),S=L.slice().sort((a,b)=>a[1]-b[1]),x=S[to?3:0];return{q:`Khoảng cách từ một số hành tinh đến Mặt Trời: ${bang(L,1,'AU')}. Hành tinh nào ${to?'xa':'gần'} Mặt Trời nhất trong bốn hành tinh trên?`,a:x[0]+'.',w:L.filter(h=>h!==x).map(h=>h[0]+'.'),s:`${so(x[1])} AU là khoảng cách ${to?'lớn':'nhỏ'} nhất.`}}],
  ck:['TH',r=>{const L=r.shuffle(HT.filter(h=>h[0]!=='Thiên Vương tinh')).slice(0,4),to=r.chance(.5),S=L.slice().sort((a,b)=>a[2]-b[2]),x=S[to?3:0];return{q:`Thời gian quay một vòng quanh Mặt Trời của một số hành tinh: ${bang(L,2,'ngày')}. Trong bốn hành tinh này, hành tinh nào có “một năm” ${to?'dài':'ngắn'} nhất?`,a:x[0]+'.',w:L.filter(h=>h!==x).map(h=>h[0]+'.'),s:`“Một năm” của hành tinh là thời gian nó quay một vòng quanh Mặt Trời; ${so(x[2])} ngày là ${to?'dài':'ngắn'} nhất.`}}],
  ng:['TH',r=>{const L=r.shuffle([['Kim tinh',244],['Thuỷ tinh',58.9],['Mộc tinh',.41],['Thiên Vương tinh',.72]]);return{q:`Thời gian tự quay một vòng của một số hành tinh: Hoả tinh 1,03 ngày; ${L.map(h=>`${h[0]} ${so(h[1])} ngày`).join('; ')}. “Một ngày” của hành tinh nào có thời gian gần bằng một ngày của Trái Đất nhất?`,a:'Hoả tinh.',w:duoi(3,L,r).map(h=>h[0]+'.'),s:'1,03 ngày gần bằng 1 ngày nhất.'}}]
});
const AU='Biết 1 AU = 150 triệu km. ';
BT(54,{
  km:['TH',r=>{const h=r.pick([HT[1],HT[3],HT[4],HT[6]]),a=+(h[1]*150).toFixed(1);return{d:`${AU}${h[0]} cách Mặt Trời ${so(h[1])} AU.`,h:`khoảng cách từ ${h[0]} đến Mặt Trời theo triệu kilômét`,a,u:'triệu km',w:[a/10,150/h[1]>200?210:+(150+h[1]).toFixed(2),a*2],s:`${so(h[1])}·150 = ${so(a)} triệu km.`}}],
  doau:['VD',r=>{const k=r.pick([.5,1.2,2,2.8,3,4.5,6]);return{d:`${AU}Một tiểu hành tinh cách Mặt Trời ${so(150*k)} triệu km.`,h:'khoảng cách đó theo đơn vị AU',a:k,u:'AU',w:[10*k,150*k,k+1.5],s:`${so(150*k)}/150 = ${so(k)} AU.`}}],
  hieu:['TH',r=>{const [i,j]=r.pick([[0,1],[0,2],[0,3],[1,2],[1,3],[2,3],[2,4],[3,4],[4,5]]),A=HT[i],B=HT[j],a=+(B[1]-A[1]).toFixed(2);return{d:`Khoảng cách đến Mặt Trời của ${A[0]} là ${so(A[1])} AU, của ${B[0]} là ${so(B[1])} AU.`,h:`độ chênh lệch khoảng cách đến Mặt Trời của hai hành tinh`,a,u:'AU',w:[A[1]+B[1],+(a*10).toFixed(1),a+1],s:`${so(B[1])} − ${so(A[1])} = ${so(a)} AU.`}}],
  as:['VD',r=>{const n=r.pick([2,3,4,5,6]);return{d:`Ánh sáng đi từ Mặt Trời đến Trái Đất hết 500 giây. Một thiên thể cách Mặt Trời xa gấp ${n} lần khoảng cách từ Mặt Trời đến Trái Đất.`,h:'thời gian ánh sáng đi từ Mặt Trời đến thiên thể đó',a:500*n,u:'s',w:[500+n,500/n===Math.round(500/n)?500/n:Math.round(500/n),50*n],s:`500·${n} = ${so(500*n)} s.`}}],
  bk:['VD',r=>{const h=r.pick([[88,'Thuỷ tinh'],[225,'Kim tinh'],[687,'Hoả tinh']]),n=r.pick([2,3,4]);return{d:`${h[1]} quay một vòng quanh Mặt Trời hết khoảng ${h[0]} ngày.`,h:`thời gian ${h[1]} quay ${n} vòng quanh Mặt Trời`,a:h[0]*n,u:'ngày',w:[h[0]+n,h[0]*(n+1),h[0]*n*10],s:`${h[0]}·${n} = ${so(h[0]*n)} ngày.`}}],
  tnso:['VD',r=>{const h=r.pick([HT[2],HT[4],HT[6]]),k=r.pick([2,5]);return{d:`Một nhóm học sinh vẽ sơ đồ hệ Mặt Trời theo tỉ lệ 1 AU ứng với ${k} cm. ${h[0]} cách Mặt Trời ${so(h[1])} AU.`,h:`khoảng cách từ Mặt Trời đến ${h[0]} trên sơ đồ`,a:+(h[1]*k).toFixed(1),u:'cm',w:[+(h[1]+k).toFixed(1),+(h[1]*k*10).toFixed(1),+(h[1]*k+3).toFixed(1)],s:`${so(h[1])}·${k} = ${so(h[1]*k)} cm.`}}],
  dem:['TH',r=>{const L=[['Thuỷ tinh',1],['Kim tinh',1],['Hoả tinh',1],['Mộc tinh',1],['Thổ tinh',1],['Mặt Trời',0],['Mặt Trăng',0],['sao chổi',0],['sao Bắc Cực',0],['chòm sao Gấu Lớn',0]],{n,ds,dg}=DM(r,L,6,4);return{d:`Cho các tên gọi: ${ds}.`,h:'số tên gọi chỉ hành tinh của hệ Mặt Trời',a:n,u:'',w:[],s:`Hành tinh: ${dg}.`}},'tln']
});
DEM(54,'dem1','TH','hệ Mặt Trời',HM);
DB(54,{
  d1:['VD',r=>{const [a,b]=r.pick([[1,3],[0,3],[1,4],[3,4]]),A=HT[a],B=HT[b];return{d:`Bảng số liệu của hai hành tinh: ${A[0]} cách Mặt Trời ${so(A[1])} AU, quay một vòng quanh Mặt Trời hết ${so(A[2])} ngày; ${B[0]} cách Mặt Trời ${so(B[1])} AU, quay một vòng quanh Mặt Trời hết ${so(B[2])} ngày. Trái Đất cách Mặt Trời 1 AU.`,i:[
    [`${A[0]} ở gần Mặt Trời hơn ${B[0]}.`,`${B[0]} ở gần Mặt Trời hơn ${A[0]}.`,`${so(A[1])} AU < ${so(B[1])} AU.`],
    [`${B[0]} ở xa Mặt Trời hơn Trái Đất.`,`${B[0]} ở gần Mặt Trời hơn Trái Đất.`,`${so(B[1])} AU > 1 AU.`],
    [`“Một năm” của ${B[0]} dài hơn “một năm” của ${A[0]}.`,`“Một năm” của ${B[0]} ngắn hơn “một năm” của ${A[0]}.`,`${so(B[2])} ngày > ${so(A[2])} ngày.`],
    ['Cả hai hành tinh đều không tự phát sáng.','Cả hai hành tinh đều tự phát sáng.','Hành tinh phản xạ ánh sáng mặt trời.']]}}],
  d2:['TH',()=>({d:`Hình vẽ mô tả tám hành tinh của hệ Mặt Trời theo thứ tự từ Mặt Trời (MT) ra xa.${hinhHMT()}`,i:[
    ['Hành tinh số 3 là Trái Đất.','Hành tinh số 4 là Trái Đất.','Thứ tự: Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh.'],
    ['Hành tinh số 5 là Mộc tinh.','Hành tinh số 5 là Hoả tinh.','Hoả tinh là hành tinh số 4.'],
    ['Các hành tinh số 1, 2, 3, 4 thuộc nhóm hành tinh vòng trong.','Các hành tinh số 5, 6, 7, 8 thuộc nhóm hành tinh vòng trong.','Các hành tinh 5, 6, 7, 8 thuộc vòng ngoài.'],
    ['Hành tinh số 8 quay một vòng quanh Mặt Trời lâu nhất.','Hành tinh số 1 quay một vòng quanh Mặt Trời lâu nhất.','Hành tinh càng xa Mặt Trời thì chu kì càng dài.']]})]
});
TA(54,{
  t1:['NB',()=>({d:'Hệ Mặt Trời có Mặt Trời ở trung tâm và các hành tinh quay xung quanh.',p:[
    ['Kể tên tám hành tinh theo thứ tự từ gần đến xa Mặt Trời.',[['Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh',.25],['Mộc tinh, Thổ tinh, Thiên Vương tinh, Hải Vương tinh',.25]]],
    ['Vì sao ta nhìn thấy được các hành tinh dù chúng không tự phát sáng?',[['Các hành tinh được Mặt Trời chiếu sáng',.25],['Chúng phản xạ ánh sáng mặt trời đến mắt ta',.25]]]]})],
  t2:['VD',r=>{const A=HT[r.pick([1,3])],B=HT[r.pick([4,6])];return{d:`${AU}${A[0]} cách Mặt Trời ${so(A[1])} AU, ${B[0]} cách Mặt Trời ${so(B[1])} AU.`,p:[
    ['Tính khoảng cách từ mỗi hành tinh đến Mặt Trời theo triệu kilômét.',[[`${A[0]}: ${so(A[1])}·150 = ${so(A[1]*150)} triệu km`,.25],[`${B[0]}: ${so(B[1])}·150 = ${so(B[1]*150)} triệu km`,.25]]],
    ['Hành tinh nào quay một vòng quanh Mặt Trời lâu hơn? Hành tinh nào nóng hơn? Giải thích.',[[`${B[0]} quay lâu hơn vì ở xa Mặt Trời hơn`,.25],[`${A[0]} nóng hơn vì ở gần Mặt Trời hơn`,.25]]]]}}]
});

/* ---------------- Bài 55. Ngân Hà ---------------- */
const NH=[
  ['Ngân Hà là tập hợp hàng trăm tỉ thiên thể liên kết với nhau bằng lực hấp dẫn.','Ngân Hà là tập hợp tám hành tinh quay quanh Mặt Trời.','Tám hành tinh thuộc hệ Mặt Trời.'],
  ['Hệ Mặt Trời là một phần rất nhỏ của Ngân Hà.','Ngân Hà là một phần rất nhỏ của hệ Mặt Trời.','Kích thước hệ Mặt Trời vô cùng nhỏ so với Ngân Hà.'],
  ['Ngân Hà có dạng hình xoắn ốc với bốn vòng xoắn chính.','Ngân Hà có dạng hình lập phương.','Nhìn từ trên xuống, Ngân Hà có hình xoắn ốc.'],
  ['Hệ Mặt Trời nằm ở gần rìa một vòng xoắn của Ngân Hà.','Hệ Mặt Trời nằm ở đúng tâm của Ngân Hà.','Hệ Mặt Trời cách tâm Ngân Hà khoảng 26 000 năm ánh sáng.'],
  ['Từ Trái Đất, ta chỉ nhìn thấy một phần của Ngân Hà.','Từ Trái Đất, ta nhìn thấy toàn bộ hình xoắn ốc của Ngân Hà.','Trái Đất nằm bên trong Ngân Hà.'],
  ['Năm ánh sáng là đơn vị đo khoảng cách.','Năm ánh sáng là đơn vị đo thời gian.','Đó là quãng đường ánh sáng truyền đi trong một năm.']];
LT(55,'nh','NB','Ngân Hà',NH);
LT(55,'cd','TH','chuyển động và kích thước của Ngân Hà',[
  ['Mặt Trời chuyển động quanh tâm Ngân Hà.','Mặt Trời đứng yên trong Ngân Hà.','Mặt Trời mất khoảng 230 triệu năm để quay hết một vòng.'],
  ['Đường kính của Ngân Hà khoảng 100 000 năm ánh sáng.','Đường kính của Ngân Hà khoảng 100 000 km.','100 000 km còn nhỏ hơn khoảng cách từ Trái Đất đến Mặt Trăng.'],
  ['Ngoài Ngân Hà còn có rất nhiều thiên hà khác.','Vũ trụ chỉ có một thiên hà là Ngân Hà.','Các hệ thống sao như Ngân Hà gọi chung là các thiên hà.'],
  ['Trong đêm trời quang, Ngân Hà trông như một dải sáng mờ vắt ngang bầu trời.','Trong đêm trời quang, Ngân Hà trông như một chấm sáng duy nhất.','Ta nhìn thấy một phần của một vòng xoắn.'],
  ['Mặt Trời là một trong rất nhiều ngôi sao của Ngân Hà.','Mặt Trời là ngôi sao duy nhất của Ngân Hà.','Ngân Hà có hàng trăm tỉ thiên thể.'],
  ['Trái Đất thuộc hệ Mặt Trời, hệ Mặt Trời thuộc Ngân Hà.','Ngân Hà thuộc hệ Mặt Trời, hệ Mặt Trời thuộc Trái Đất.','Kích thước tăng dần: Trái Đất, hệ Mặt Trời, Ngân Hà.']]);
HD(55,{
  lg:['NB','Ngân Hà là','tập hợp hàng trăm tỉ thiên thể liên kết với nhau bằng lực hấp dẫn.',['dòng sông lớn trên Mặt Trăng.','tập hợp tám hành tinh quay quanh Mặt Trời.','một đám mây trong khí quyển Trái Đất.'],'Trong Ngân Hà có hệ Mặt Trời của chúng ta.'],
  xo:['NB','Nhìn từ trên theo hướng vuông góc với mặt Ngân Hà, Ngân Hà có dạng','hình xoắn ốc.',['hình vuông.','hình tam giác.','đường thẳng.'],'Ngân Hà có bốn vòng xoắn chính.'],
  vt:['NB','Trong Ngân Hà, hệ Mặt Trời nằm ở','gần rìa của một vòng xoắn.',['đúng tâm của Ngân Hà.','bên ngoài Ngân Hà.','chính giữa bốn vòng xoắn.'],'Hệ Mặt Trời cách tâm Ngân Hà khoảng 26 000 năm ánh sáng.'],
  na:['TH','Một năm ánh sáng là','quãng đường ánh sáng truyền đi trong một năm.',['thời gian ánh sáng đi từ Mặt Trời đến Trái Đất.','thời gian Trái Đất quay một vòng quanh Mặt Trời.','tốc độ của ánh sáng.'],'Năm ánh sáng là đơn vị đo khoảng cách.'],
  dr:['TH','Từ Trái Đất, ta thấy Ngân Hà giống một dòng sông sáng mờ vì','ta ở bên trong Ngân Hà và chỉ nhìn thấy một phần của vòng xoắn.',['Ngân Hà có chứa nước.','Ngân Hà chỉ có một hàng sao.','Mặt Trăng chiếu sáng Ngân Hà.'],'Hệ Mặt Trời nằm ở gần rìa một vòng xoắn.'],
  qs:['TH','Điều kiện nào sau đây thuận lợi nhất để quan sát dải Ngân Hà bằng mắt thường?','Đêm không Trăng, trời quang, xa ánh đèn thành phố.',['Đêm Trăng tròn, trời nhiều mây.','Ban ngày, trời nắng.','Đêm ở trung tâm thành phố nhiều đèn.'],'Dải Ngân Hà rất mờ, dễ bị ánh sáng khác lấn át.'],
  ll:['TH','Lực liên kết các thiên thể trong Ngân Hà với nhau là','lực hấp dẫn.',['lực ma sát.','lực đàn hồi.','lực cản.'],'Mọi vật có khối lượng đều hút nhau.']
});
NX(55,{
  kt:['TH',r=>{const A=['Trái Đất','hệ Mặt Trời','Ngân Hà'],t=r.chance(.5),f=L=>(L.join(', ')+'.').replace(/^h/,'H'),B=t?A:A.slice().reverse();return{q:`Cách sắp xếp nào sau đây đúng theo thứ tự kích thước ${t?'tăng dần':'giảm dần'}?`,a:f(B),w:[f(B.slice().reverse()),f([B[1],B[0],B[2]]),f([B[0],B[2],B[1]])],s:'Trái Đất thuộc hệ Mặt Trời, hệ Mặt Trời là một phần nhỏ của Ngân Hà.'}}],
  dv:['TH',r=>{const a=r.pick([['khoảng cách từ hệ Mặt Trời đến tâm Ngân Hà','Năm ánh sáng'],['đường kính của Ngân Hà','Năm ánh sáng'],['khoảng cách từ nhà em đến trường','Kilômét'],['chiều dài một cây cầu','Mét']]),K=['Năm ánh sáng','Kilômét','Mét'],w=a[1]==='Năm ánh sáng'?['Mét.','Giờ.','Kilôgam.']:a[1]==='Kilômét'?['Năm ánh sáng.','Giờ.','Đơn vị thiên văn (AU).']:['Năm ánh sáng.','Giây.','Đơn vị thiên văn (AU).'];return{q:`Đơn vị nào sau đây thích hợp để đo ${a[0]}?`,a:a[1]+'.',w,s:a[1]==='Năm ánh sáng'?'Khoảng cách trong Ngân Hà rất lớn nên dùng đơn vị năm ánh sáng.':'Khoảng cách này nhỏ, không dùng các đơn vị thiên văn.'}}],
  th:['NB',r=>{const a=r.pick([['Mặt Trời','ngôi sao'],['Trái Đất','hành tinh'],['Mặt Trăng','vệ tinh']]);return{q:`Trong Ngân Hà, ${a[0]} là một`,a:a[1]+'.',w:['ngôi sao','hành tinh','vệ tinh','thiên hà'].filter(x=>x!==a[1]).map(x=>x+'.'),s:`${a[0]} là ${a[1]}, thuộc hệ Mặt Trời, nằm trong Ngân Hà.`}}]
});
const NAS='Biết 1 năm ánh sáng bằng 9,5 nghìn tỉ km. ';
BT(55,{
  nas:['TH',r=>{const n=r.pick([2,3,4,6,8,10]);return{d:`${NAS}Một ngôi sao cách Trái Đất ${n} năm ánh sáng.`,h:'khoảng cách đó theo nghìn tỉ kilômét',a:9.5*n,u:'nghìn tỉ km',w:[9.5+n,95*n,n],s:`${n}·9,5 = ${so(9.5*n)} nghìn tỉ km.`}}],
  tg:['TH',r=>{const n=r.pick([4,9,25,50,120,430]);return{d:`Một ngôi sao cách Trái Đất ${n} năm ánh sáng. Một năm ánh sáng là quãng đường ánh sáng truyền đi trong một năm.`,h:'thời gian ánh sáng truyền từ ngôi sao đó đến Trái Đất',a:n,u:'năm',w:[2*n,n/2===Math.round(n/2)?n/2:n+3,10*n],s:`Mỗi năm ánh sáng đi được 1 năm ánh sáng nên hết ${n} năm.`}}],
  ta:['VD',r=>{const R=r.pick([[100,26],[100,25],[90,26]]);return{d:`Coi Ngân Hà có đường kính ${R[0]} nghìn năm ánh sáng, hệ Mặt Trời cách tâm Ngân Hà ${R[1]} nghìn năm ánh sáng.`,h:'khoảng cách ngắn nhất từ hệ Mặt Trời đến mép ngoài của Ngân Hà',a:R[0]/2-R[1],u:'nghìn năm ánh sáng',w:[R[0]-R[1],R[0]/2+R[1],R[1]+2],s:`Bán kính ${R[0]}/2 = ${R[0]/2}; ${R[0]/2} − ${R[1]} = ${R[0]/2-R[1]} nghìn năm ánh sáng.`}}],
  vd:['TH',r=>{const t=r.pick([5,10,20,30,60]);return{d:'Mặt Trời chuyển động quanh tâm Ngân Hà, mỗi giây đi được 220 km.',h:`quãng đường Mặt Trời đi được trong ${t} giây`,a:220*t,u:'km',w:[220+t,22*t,220*t+1000],s:`220·${t} = ${so(220*t)} km.`}},'nlc'],
  vg:['VD',r=>{const n=r.pick([2,3,4,5,10,20]);return{d:'Mặt Trời quay một vòng quanh tâm Ngân Hà hết 230 triệu năm.',h:`thời gian Mặt Trời quay ${n} vòng quanh tâm Ngân Hà`,a:230*n,u:'triệu năm',w:[230+n,23*n,230*(n+1)],s:`230·${n} = ${so(230*n)} triệu năm.`}}],
  day:['VD',()=>({d:'Coi Ngân Hà có đường kính 100 000 năm ánh sáng và bề dày 300 năm ánh sáng. Một mô hình Ngân Hà có đường kính 100 cm.',h:'bề dày của mô hình',a:.3,u:'cm',w:[3,30,.03],s:'1 cm ứng với 100 000/100 = 1 000 năm ánh sáng; bề dày 300/1 000 = 0,3 cm.'})]
});
DEM(55,'dem1','TH','Ngân Hà',NH);
DB(55,{
  d1:['TH',()=>({d:'Vào một đêm trời quang không Trăng ở vùng núi, bạn Hoa nhìn thấy một dải sáng mờ vắt ngang bầu trời.',i:[
    ['Dải sáng đó là một phần của Ngân Hà.','Dải sáng đó là một đám mây được Mặt Trăng chiếu sáng.','Đêm không Trăng, dải sáng mờ là dải Ngân Hà.'],
    ['Dải sáng đó gồm rất nhiều ngôi sao ở rất xa.','Dải sáng đó gồm tám hành tinh của hệ Mặt Trời.','Ngân Hà có hàng trăm tỉ thiên thể.'],
    ['Bạn Hoa và Trái Đất cũng đang ở trong Ngân Hà.','Bạn Hoa và Trái Đất ở bên ngoài Ngân Hà.','Hệ Mặt Trời là một phần nhỏ của Ngân Hà.'],
    ['Ở thành phố nhiều ánh đèn sẽ khó nhìn thấy dải sáng này hơn.','Ở thành phố nhiều ánh đèn sẽ dễ nhìn thấy dải sáng này hơn.','Ánh đèn làm bầu trời sáng lên, che lấp dải sáng mờ.']]})],
  d2:['VD',()=>({d:'Ngân Hà có đường kính khoảng 100 000 năm ánh sáng, bề dày khoảng 300 năm ánh sáng. Hệ Mặt Trời cách tâm Ngân Hà khoảng 26 000 năm ánh sáng.',i:[
    ['Ánh sáng mất khoảng 100 000 năm để đi hết đường kính Ngân Hà.','Ánh sáng mất khoảng 1 năm để đi hết đường kính Ngân Hà.','Mỗi năm ánh sáng truyền đi được 1 năm ánh sáng.'],
    ['Hệ Mặt Trời không nằm ở tâm Ngân Hà.','Hệ Mặt Trời nằm ở tâm Ngân Hà.','Khoảng cách đến tâm là 26 000 năm ánh sáng.'],
    ['Bề dày của Ngân Hà nhỏ hơn nhiều so với đường kính của nó.','Bề dày của Ngân Hà lớn hơn đường kính của nó.','300 nhỏ hơn 100 000 rất nhiều.'],
    ['Bán kính của Ngân Hà khoảng 50 000 năm ánh sáng.','Bán kính của Ngân Hà khoảng 200 000 năm ánh sáng.','Bán kính bằng nửa đường kính.']]})]
});
TA(55,{
  t1:['NB',()=>({d:'Hệ Mặt Trời của chúng ta nằm trong Ngân Hà.',p:[
    ['Ngân Hà là gì? Ngân Hà có hình dạng như thế nào?',[['Là tập hợp hàng trăm tỉ thiên thể liên kết với nhau bằng lực hấp dẫn',.25],['Có hình xoắn ốc với bốn vòng xoắn chính',.25]]],
    ['Hệ Mặt Trời nằm ở đâu trong Ngân Hà? So sánh kích thước hệ Mặt Trời với Ngân Hà.',[['Nằm ở gần rìa của một vòng xoắn',.25],['Hệ Mặt Trời vô cùng nhỏ so với Ngân Hà',.25]]]]})],
  t2:['VD',r=>{const n=r.pick([4,6,8,10]);return{d:`${NAS}Một ngôi sao trong Ngân Hà cách Trái Đất ${n} năm ánh sáng.`,p:[
    ['Tính khoảng cách từ ngôi sao đó đến Trái Đất theo nghìn tỉ kilômét.',[[`${n}·9,5 = ${so(9.5*n)} nghìn tỉ km`,.5]]],
    ['Ánh sáng ta nhìn thấy đêm nay đã rời ngôi sao đó từ bao nhiêu năm trước? Vì sao?',[[`Khoảng ${n} năm trước`,.25],['Vì mỗi năm ánh sáng truyền đi được 1 năm ánh sáng',.25]]]]}}]
});
}
