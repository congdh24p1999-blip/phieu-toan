/* ================================================================
   Vật lí 6 (phần Vật lí của Khoa học tự nhiên 6): Chương IX Năng lượng (Bài 46 – 51)
   Quy ước J, kJ, cal; công suất tiêu thụ điện, giá điện đều cho sẵn trong đề (SGK chỉ giới thiệu ở phần đọc thêm và phần hoạt động).
   ================================================================ */
LY_G=6;
{
const duoi=(n,L,r)=>r.shuffle(L).slice(0,n);
const DM=(r,L,n6=6,m=4)=>{const n=r.int(1,m),A=r.shuffle(r.shuffle(L.filter(x=>x[1])).slice(0,n).concat(r.shuffle(L.filter(x=>!x[1])).slice(0,n6-n)));return{n,ds:A.map(x=>x[0]).join('; '),dg:A.filter(x=>x[1]).map(x=>x[0]).join('; ')}};
/* chọn vật có dạng năng lượng y; ba vật nhiễu lấy từ các dạng khác */
const CL=(r,L,ys)=>{const y=r.pick(ys),a=r.pick(L.filter(x=>x[1]===y)),W=duoi(3,L.filter(x=>x[1]!==y),r);return{y,a,W}};
/* ---------------- Bài 46. Năng lượng và sự truyền năng lượng ---------------- */
const NL=[
  ['Năng lượng đặc trưng cho khả năng tác dụng lực.','Năng lượng đặc trưng cho khối lượng của vật.','Vật có năng lượng thì có khả năng tác dụng lực lên vật khác.'],
  ['Năng lượng càng nhiều thì lực tác dụng có thể càng mạnh.','Năng lượng càng nhiều thì lực tác dụng càng yếu.','Ví dụ gió mạnh làm quay được cánh quạt của tua-bin.'],
  ['Năng lượng càng nhiều thì thời gian tác dụng của lực có thể càng dài.','Năng lượng càng nhiều thì thời gian tác dụng của lực càng ngắn.','Ví dụ gió thổi càng lâu thì chong chóng quay càng lâu.'],
  ['Mọi biến đổi trong tự nhiên đều cần năng lượng.','Cây cối lớn lên không cần năng lượng.','Cây cần năng lượng của ánh sáng mặt trời để lớn lên.'],
  ['Năng lượng có thể truyền từ vật này sang vật khác.','Năng lượng của một vật không thể truyền sang vật khác.','Ví dụ bếp truyền năng lượng cho ấm nước.'],
  ['Trong hệ SI, đơn vị của năng lượng là jun (J).','Trong hệ SI, đơn vị của năng lượng là niutơn (N).','Niutơn là đơn vị của lực.']];
LT(46,'nl','NB','năng lượng',NL);
const TNL=[
  ['Gió truyền năng lượng cho cánh quạt thông qua tác dụng lực.','Gió truyền năng lượng cho cánh quạt nhờ đốt cháy nhiên liệu.','Gió đẩy cánh quạt làm cánh quạt quay.'],
  ['Bếp truyền năng lượng cho ấm nước thông qua truyền nhiệt.','Ấm nước lạnh truyền năng lượng cho bếp đang cháy.','Nhiệt truyền từ bếp nóng sang ấm nước.'],
  ['Khi đá bóng, chân truyền năng lượng cho quả bóng thông qua tác dụng lực.','Khi đá bóng, quả bóng tự có năng lượng mà không cần chân tác dụng.','Lực của chân làm quả bóng chuyển động.'],
  ['Xăng, dầu, than, gỗ là nhiên liệu.','Đá, cát, nước là nhiên liệu.','Nhiên liệu cháy được, toả nhiệt và phát sáng.'],
  ['Nhiên liệu giải phóng năng lượng khi bị đốt cháy.','Nhiên liệu chỉ giải phóng năng lượng khi được làm lạnh.','Khi cháy, nhiên liệu tạo ra nhiệt và ánh sáng.'],
  ['Thức ăn cung cấp năng lượng cho hoạt động hằng ngày của con người.','Cơ thể người hoạt động mà không cần năng lượng.','Năng lượng của cơ thể lấy từ thức ăn.']];
LT(46,'tn1','TH','sự truyền năng lượng và nhiên liệu',TNL);
HD(46,{
  dt:['NB','Năng lượng đặc trưng cho','khả năng tác dụng lực.',['khối lượng của vật.','độ dài của vật.','màu sắc của vật.'],'Năng lượng càng nhiều thì lực tác dụng có thể càng mạnh, càng lâu.'],
  nlu:['NB','Vật liệu khi bị đốt cháy giải phóng năng lượng, tạo ra nhiệt và ánh sáng được gọi là','nhiên liệu.',['nguyên liệu.','phế liệu.','vật liệu cách điện.'],'Ví dụ xăng, dầu, than, gỗ.'],
  dv:['NB','Trong hệ SI, đơn vị đo năng lượng là','jun (J).',['niutơn (N).','kilôgam (kg).','mét trên giây (m/s).'],'Kí hiệu J lấy theo tên nhà bác học Joule.'],
  cay:['TH','Cây xanh lớn lên, ra hoa, kết trái nhờ hấp thụ năng lượng của','ánh sáng mặt trời.',['ánh sáng Mặt Trăng.','gió thổi qua lá cây.','âm thanh xung quanh.'],'Lá cây hấp thụ ánh sáng mặt trời để cây sống và phát triển.'],
  gio:['TH','Gió thổi làm quay chong chóng. Năng lượng của gió đã truyền cho chong chóng nhờ','tác dụng lực.',['truyền nhiệt.','đốt cháy nhiên liệu.','ánh sáng.'],'Gió đẩy vào cánh chong chóng.'],
  am:['TH','Đặt ấm nước lên bếp đang cháy, nước nóng dần lên. Năng lượng đã truyền từ bếp sang ấm nước nhờ','truyền nhiệt.',['lực đẩy của bếp.','lực hút của Trái Đất.','lực ma sát.'],'Bếp nóng hơn ấm nước nên nhiệt truyền từ bếp sang ấm.'],
  ns:['VD','Muốn xe đồ chơi chạy nhanh hơn và xa hơn khi thổi hơi qua ống hút, ta cần','thổi mạnh hơn và lâu hơn.',['thổi nhẹ hơn và nhanh ngừng.','đặt thêm vật nặng lên xe.','thổi vào phía trước xe.'],'Truyền cho xe nhiều năng lượng hơn thì lực mạnh hơn, tác dụng lâu hơn.']
});
const NLU=[['xăng',1],['dầu hoả',1],['than đá',1],['gỗ khô',1],['khí gas',1],['cồn',1],['nước',0],['cát',0],['đá vôi',0],['không khí',0],['thuỷ tinh',0],['sắt',0]];
const TRU=[['gió làm quay chong chóng','tác dụng lực'],['chân đá quả bóng lăn đi','tác dụng lực'],['tay đẩy xe hàng chạy','tác dụng lực'],['búa đóng đinh vào gỗ','tác dụng lực'],['bếp làm nóng nồi canh','truyền nhiệt'],['bàn là làm nóng quần áo','truyền nhiệt'],['cốc nước nóng làm ấm bàn tay','truyền nhiệt'],['lò sưởi làm ấm không khí trong phòng','truyền nhiệt']];
NX(46,{
  nl:['NB',r=>{const y=r.chance(.5)?1:0,a=r.pick(NLU.filter(x=>x[1]===y)),W=duoi(3,NLU.filter(x=>x[1]!==y),r);return{q:`Chất nào sau đây ${y?'':'<b>không</b> phải '}là nhiên liệu?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:y?`${hoa1(a[0])} cháy được, khi cháy toả nhiệt và phát sáng.`:`${hoa1(a[0])} không dùng để đốt cháy lấy năng lượng.`}}],
  ca:['TH',r=>{const {y,a,W}=CL(r,TRU,['tác dụng lực','truyền nhiệt']);return{q:`Trường hợp nào sau đây năng lượng được truyền từ vật này sang vật khác nhờ ${y}?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:y==='truyền nhiệt'?'Vật nóng truyền nhiệt sang vật lạnh hơn.':'Vật này đẩy hoặc kéo vật kia, làm vật kia chuyển động.'}}],
  ss:['TH',r=>{const T=r.shuffle(r.pick([['gió nhẹ','gió mạnh','bão'],['quả bóng lăn chậm','quả bóng lăn nhanh','quả bóng bị sút rất mạnh']]).map((x,i)=>[x,i])),to=r.chance(.5),x=T.find(y=>y[1]===(to?2:0));return{q:`Trong các trường hợp ${T.map(y=>y[0]).join(', ')}, trường hợp nào có năng lượng ${to?'lớn':'nhỏ'} nhất?`,a:hoa1(x[0])+'.',w:T.filter(y=>y!==x).map(y=>hoa1(y[0])+'.').concat('Ba trường hợp có năng lượng như nhau.'),s:'Chuyển động càng nhanh, càng mạnh thì năng lượng càng lớn.'}}]
});
const N1='Biết 1 J là năng lượng cần để nâng một vật nặng 1 N lên cao 1 m. ';
BT(46,{
  kj:['NB',r=>{const a=r.pick([.5,1.2,1.5,2.4,3.6,4.5,6,8.4]);return{d:'Biết 1 kJ = 1000 J.',h:`số jun ứng với ${so(a)} kJ`,a:1000*a,u:'J',w:[100*a,a/1000,10*a],s:`${so(a)}·1000 = ${so(1000*a)} J.`}},'nlc'],
  jk:['NB',r=>{const a=r.pick([450,800,1200,1500,2400,3600,7500,9000]);return{d:'Biết 1 kJ = 1000 J.',h:`số kilôjun ứng với ${so(a)} J`,a:a/1000,u:'kJ',w:[a*1000,a/100,a/10],s:`${so(a)}/1000 = ${so(a/1000)} kJ.`}}],
  cal:['TH',r=>{const c=r.pick([10,20,30,50,100,200,500]);return{d:'Biết 1 cal = 4,2 J.',h:`số jun ứng với ${c} cal`,a:+(4.2*c).toFixed(1),u:'J',w:[c,4.2+c,42*c],s:`4,2·${c} = ${so(4.2*c)} J.`}}],
  nang:['VD',r=>{const P=r.pick([5,10,20,30,40]),h=r.pick([2,3,4,5]);return{d:`${N1}Nâng vật có trọng lượng gấp bao nhiêu lần, lên cao gấp bao nhiêu lần thì cần năng lượng gấp bấy nhiêu lần. Một vật có trọng lượng ${P} N được nâng lên cao ${h} m.`,h:'năng lượng cần dùng',a:P*h,u:'J',w:[P+h,P,10*P*h],s:`${P}·${h} = ${P*h} J.`}}],
  an:['VD',r=>{const a=r.pick([400,500,600,800]),b=r.pick([20,25,40]);return{d:`Một bạn chạy bộ mỗi phút tiêu thụ ${b} kJ năng lượng. Bữa sáng của bạn cung cấp ${a} kJ.`,h:'thời gian chạy bộ để dùng hết năng lượng của bữa sáng',a:a/b,u:'phút',w:[a-b,a*b,a/b+5],s:`${a}/${b} = ${so(a/b)} phút.`}}],
  dem:['TH',r=>{const {n,ds,dg}=DM(r,NLU,6,4);return{d:`Cho các chất: ${ds}.`,h:'số chất là nhiên liệu',a:n,u:'chất',w:[],s:`Nhiên liệu: ${dg}.`}},'tln']
});
DEM(46,'dem1','TH','năng lượng',NL);
DEM(46,'dem2','TH','sự truyền năng lượng và nhiên liệu',TNL);
DB(46,{
  d1:['TH',()=>({d:'Một tua-bin gió dùng gió để làm quay cánh quạt, nhờ đó máy phát điện hoạt động.',i:[
    ['Gió truyền năng lượng cho cánh quạt.','Cánh quạt truyền năng lượng cho gió làm gió mạnh lên.','Gió đẩy cánh quạt quay.'],
    ['Năng lượng được truyền từ gió sang cánh quạt nhờ tác dụng lực.','Năng lượng được truyền từ gió sang cánh quạt nhờ truyền nhiệt.','Gió tác dụng lực đẩy lên cánh quạt.'],
    ['Gió mạnh thì cánh quạt có thể quay nhanh hơn khi gió nhẹ.','Gió nhẹ làm cánh quạt quay nhanh hơn gió mạnh.','Gió mạnh có nhiều năng lượng hơn, tác dụng lực mạnh hơn.'],
    ['Khi ngừng gió, cánh quạt quay chậm dần rồi dừng.','Khi ngừng gió, cánh quạt quay ngày càng nhanh.','Không còn được gió truyền năng lượng.']]})],
  d2:['TH',()=>({d:'Bác An dùng bếp gas để đun một ấm nước.',i:[
    ['Gas là nhiên liệu.','Nước là nhiên liệu.','Gas cháy, toả nhiệt và phát sáng.'],
    ['Khi cháy, gas giải phóng năng lượng.','Khi cháy, gas thu thêm năng lượng từ ấm nước.','Nhiên liệu giải phóng năng lượng khi cháy.'],
    ['Năng lượng truyền từ bếp sang ấm nước nhờ truyền nhiệt.','Năng lượng truyền từ ấm nước sang ngọn lửa.','Nhiệt truyền từ vật nóng sang vật lạnh hơn.'],
    ['Nhiệt độ của nước tăng vì nước nhận thêm năng lượng.','Nhiệt độ của nước tăng vì nước mất bớt năng lượng.','Nước nhận nhiệt từ bếp.']]})]
});
TA(46,{
  t1:['TH',()=>({d:'Năng lượng có thể truyền từ vật này sang vật khác.',p:[
    ['Nêu một ví dụ truyền năng lượng nhờ tác dụng lực và một ví dụ truyền năng lượng nhờ truyền nhiệt.',[['Nêu đúng ví dụ nhờ tác dụng lực, chẳng hạn gió làm quay chong chóng',.25],['Nêu đúng ví dụ nhờ truyền nhiệt, chẳng hạn bếp làm nóng nồi nước',.25]]],
    ['Nhiên liệu là gì? Kể tên hai nhiên liệu.',[['Là vật liệu khi bị đốt cháy giải phóng năng lượng, tạo ra nhiệt và ánh sáng',.25],['Kể đúng hai nhiên liệu, chẳng hạn xăng, than',.25]]]]})],
  t2:['VD',r=>{const P=r.pick([20,30,40]),h=r.pick([2,3,5]);return{d:`${N1}Một người nâng thùng hàng có trọng lượng ${P} N lên cao ${h} m.`,p:[
    ['Tính năng lượng cần để nâng thùng hàng lên cao 1 m.',[[`Nâng 1 N lên 1 m cần 1 J nên nâng ${P} N lên 1 m cần ${P} J`,.5]]],
    [`Tính năng lượng cần để nâng thùng hàng lên cao ${h} m. Người đó lấy năng lượng từ đâu?`,[[`${P}·${h} = ${P*h} J`,.25],['Từ năng lượng dự trữ trong thức ăn',.25]]]]}}]
});

/* ---------------- Bài 47. Một số dạng năng lượng ---------------- */
const DN=[
  ['Mọi vật chuyển động đều có động năng.','Vật đang chuyển động không có năng lượng.','Động năng là năng lượng do chuyển động của vật.'],
  ['Vật ở trên cao so với mặt đất có thế năng hấp dẫn.','Vật đứng yên ở trên cao không có năng lượng.','Ngay cả khi đứng yên, vật ở trên cao vẫn có thế năng hấp dẫn.'],
  ['Năng lượng lưu trữ trong thức ăn, xăng, dầu là hoá năng.','Năng lượng lưu trữ trong thức ăn, xăng, dầu là năng lượng âm.','Hoá năng được giải phóng khi có phản ứng hoá học.'],
  ['Điện năng được tạo ra bởi dòng điện.','Điện năng được tạo ra bởi các nguồn âm.','Máy phát điện, pin cung cấp dòng điện.'],
  ['Các nguồn sáng phát ra năng lượng ánh sáng.','Các nguồn sáng chỉ phát ra năng lượng âm.','Ví dụ Mặt Trời, bóng đèn đang sáng.'],
  ['Năng lượng âm lan truyền từ các vật dao động phát ra âm.','Năng lượng âm sinh ra từ vật đứng yên, không dao động.','Ví dụ chuông, loa, dây đàn.'],
  ['Các nguồn nhiệt sinh ra năng lượng nhiệt.','Các nguồn nhiệt chỉ sinh ra năng lượng âm.','Ví dụ Mặt Trời, bếp gas, bóng đèn sợi đốt.']];
LT(47,'dn','NB','các dạng năng lượng',DN.slice(0,6));
const DTV=[
  ['Nước trong hồ chứa ở trên cao của nhà máy thuỷ điện có thế năng hấp dẫn.','Nước trong hồ chứa ở trên cao của nhà máy thuỷ điện không có năng lượng.','Nước ở cao hơn mặt đất.'],
  ['Pin chưa dùng có dự trữ hoá năng.','Pin chưa dùng có dự trữ năng lượng âm.','Hoá chất trong pin dự trữ hoá năng.'],
  ['Máy bay đang bay trên trời có cả động năng và thế năng hấp dẫn.','Máy bay đang bay trên trời chỉ có thế năng hấp dẫn.','Máy bay vừa chuyển động vừa ở trên cao.'],
  ['Que diêm chưa cháy có hoá năng.','Que diêm chỉ có năng lượng khi đang cháy.','Hoá năng được lưu trữ sẵn trong que diêm.'],
  ['Ngọn nến đang cháy phát ra năng lượng nhiệt và năng lượng ánh sáng.','Ngọn nến đang cháy chỉ phát ra năng lượng âm.','Ngọn nến vừa nóng vừa sáng.'],
  ['Khi gõ trống, mặt trống phát ra năng lượng âm.','Khi gõ trống, mặt trống phát ra điện năng.','Mặt trống dao động tạo ra âm.']];
LT(47,'vd','TH','dạng năng lượng của các vật trong thực tế',DTV);
HD(47,{
  dng:['NB','Năng lượng mà vật có được do chuyển động gọi là','động năng.',['thế năng hấp dẫn.','hoá năng.','điện năng.'],'Mọi vật chuyển động đều có động năng.'],
  tng:['NB','Năng lượng mà vật có được do ở trên cao so với mặt đất gọi là','thế năng hấp dẫn.',['động năng.','năng lượng âm.','năng lượng ánh sáng.'],'Vật càng ở cao thì thế năng hấp dẫn càng lớn.'],
  hng:['NB','Năng lượng lưu trữ trong thực phẩm, pin, xăng, dầu là','hoá năng.',['động năng.','năng lượng âm.','thế năng hấp dẫn.'],'Hoá năng sinh ra do phản ứng hoá học của các hoá chất.'],
  dg:['TH','Quyển sách nằm yên trên giá sách cao có dạng năng lượng nào?','Thế năng hấp dẫn.',['Động năng.','Năng lượng âm.','Năng lượng ánh sáng.'],'Sách đứng yên nên không có động năng, ở trên cao nên có thế năng hấp dẫn.'],
  chim:['TH','Con chim đang bay trên trời có những dạng năng lượng nào sau đây?','Động năng và thế năng hấp dẫn.',['Chỉ có động năng.','Chỉ có thế năng hấp dẫn.','Chỉ có điện năng.'],'Chim vừa chuyển động vừa ở trên cao.'],
  mt:['NB','Mặt Trời cung cấp cho Trái Đất chủ yếu năng lượng','ánh sáng và nhiệt.',['âm và điện.','điện và động năng của gió.','âm và hoá năng.'],'Mặt Trời là nguồn sáng và là nguồn nhiệt.'],
  loa:['TH','Đặt cốc nước gần chiếc loa đang phát nhạc to, mặt nước trong cốc rung động. Hiện tượng này là biểu hiện của','năng lượng âm.',['năng lượng ánh sáng.','hoá năng.','thế năng hấp dẫn.'],'Âm truyền năng lượng đến làm mặt nước rung.']
});
const VN=[['quả bóng đang lăn trên sân','động năng'],['ô tô đang chạy trên đường','động năng'],['cánh quạt đang quay','động năng'],['dòng sông đang chảy','động năng'],['lọ hoa đặt trên bàn','thế năng hấp dẫn'],['đồng hồ treo trên tường','thế năng hấp dẫn'],['quả dừa ở trên cây','thế năng hấp dẫn'],['xăng trong bình xe máy','hoá năng'],['bát cơm','hoá năng'],['pin chưa sử dụng','hoá năng'],['que diêm chưa cháy','hoá năng']];
const NP=[['tiếng chuông','năng lượng âm'],['tiếng trống trường','năng lượng âm'],['dòng điện chạy trong máy bơm nước','điện năng'],['dòng điện chạy trong tủ lạnh','điện năng'],['ánh sáng của đom đóm','năng lượng ánh sáng'],['tia sáng của đèn pin','năng lượng ánh sáng'],['hơi nóng toả ra từ bếp than','năng lượng nhiệt'],['hơi ấm toả ra từ lò sưởi','năng lượng nhiệt']];
NX(47,{
  dv:['TH',r=>{const {y,a,W}=CL(r,VN,['động năng','hoá năng']);const w=y==='động năng'?W:duoi(3,VN.filter(x=>x[1]!=='hoá năng'&&x[0]!=='quả dừa ở trên cây'),r);return{q:y==='động năng'?'Vật nào sau đây có động năng?':'Vật nào sau đây chủ yếu dùng để cung cấp hoá năng?',a:hoa1(a[0])+'.',w:w.map(x=>hoa1(x[0])+'.'),s:y==='động năng'?`${hoa1(a[0])} thì có động năng, các vật khác đứng yên.`:`${hoa1(a[0])} có lưu trữ hoá năng.`}}],
  ph:['NB',r=>{const a=r.pick(NP),K=['năng lượng âm','điện năng','năng lượng ánh sáng','năng lượng nhiệt'];return{q:`${hoa1(a[0])} là biểu hiện của dạng năng lượng nào sau đây?`,a:hoa1(a[1])+'.',w:K.filter(x=>x!==a[1]).map(x=>hoa1(x)+'.'),s:`${hoa1(a[0])} ứng với ${a[1]}.`}}],
  cao:['TH',r=>{const A=r.pick([['chậu hoa','ban công'],['túi đồ','kệ'],['cục gạch','tầng nhà']]),H=r.shuffle([1,2,3,4,6]).slice(0,4),to=r.chance(.5),x=to?Math.max(...H):Math.min(...H);return{q:`Bốn ${A[0]} giống hệt nhau đặt ở các độ cao khác nhau so với mặt đất. Vật ở độ cao nào có thế năng hấp dẫn ${to?'lớn':'nhỏ'} nhất?`,a:x+' m.',w:H.filter(h=>h!==x).map(h=>h+' m.'),s:`Vật càng ở ${to?'cao thì thế năng hấp dẫn càng lớn':'thấp thì thế năng hấp dẫn càng nhỏ'}.`}}],
  nh:['TH',r=>{const V=r.shuffle([10,15,20,25,30,40,50]).slice(0,4),to=r.chance(.5),x=to?Math.max(...V):Math.min(...V);return{q:`Bốn ô tô giống hệt nhau chạy với các tốc độ khác nhau. Ô tô chạy với tốc độ nào có động năng ${to?'lớn':'nhỏ'} nhất?`,a:x+' km/h.',w:V.filter(v=>v!==x).map(v=>v+' km/h.'),s:`Ô tô chạy càng ${to?'nhanh thì động năng càng lớn':'chậm thì động năng càng nhỏ'}.`}}]
});
BT(47,{
  ddn:['TH',r=>{const {n,ds,dg}=DM(r,VN.map(x=>[x[0],x[1]==='động năng']),6,4);return{d:`Cho các vật: ${ds}.`,h:'số vật có động năng',a:n,u:'vật',w:[],s:`Vật đang chuyển động: ${dg}.`}},'tln'],
  dhn:['TH',r=>{const L=[['xăng',1],['dầu hoả',1],['pin',1],['thức ăn',1],['que diêm',1],['cánh quạt đang quay',0],['quả tạ đặt trên giá',0],['tiếng loa',0],['tia sáng đèn pin',0],['nước trong hồ trên cao',0]],{n,ds,dg}=DM(r,L,6,4);return{d:`Cho các đối tượng: ${ds}.`,h:'số đối tượng cung cấp hoá năng',a:n,u:'đối tượng',w:[],s:`Cung cấp hoá năng: ${dg}.`}},'tln'],
  kcal:['TH',r=>{const e=r.pick([200,250,300,350,400]),m=r.pick([2,3,4,5]);return{d:`Cứ 100 g một loại bánh cung cấp ${e} kcal. Một bạn ăn hết ${m*50} g bánh đó.`,h:'năng lượng bạn đó nhận được từ bánh',a:e*m/2,u:'kcal',w:[e*m,e+m*50,e*m/4],s:`${e}·${m*50}/100 = ${so(e*m/2)} kcal.`}}],
  tong:['TH',r=>{const a=r.pick([300,350,400]),b=r.pick([600,650,700]),c=r.pick([500,550,650]);return{d:`Một học sinh nhận năng lượng từ bữa sáng ${a} kcal, bữa trưa ${b} kcal và bữa tối ${c} kcal.`,h:'tổng năng lượng nhận được từ ba bữa ăn',a:a+b+c,u:'kcal',w:[a+b,b+c,(a+b+c)/10],s:`${a} + ${b} + ${c} = ${so(a+b+c)} kcal.`}}],
  gap:['VD',r=>{const h=r.pick([2,3]),k=r.pick([2,3,4]),E=r.pick([20,30,50]);return{d:`Với cùng một vật, độ cao gấp bao nhiêu lần thì thế năng hấp dẫn (so với mặt đất) gấp bấy nhiêu lần. Một vật ở độ cao ${h} m có thế năng hấp dẫn ${E} J.`,h:`thế năng hấp dẫn của vật khi ở độ cao ${h*k} m`,a:E*k,u:'J',w:[E,E+k,E*h*k],s:`Độ cao gấp ${h*k}/${h} = ${k} lần nên thế năng hấp dẫn là ${k}·${E} = ${k*E} J.`}}]
});
DEM(47,'dem1','TH','các dạng năng lượng',DN);
DEM(47,'dem2','TH','dạng năng lượng của các vật trong thực tế',DTV);
DB(47,{
  d1:['TH',()=>({d:'Trong phòng khách, một chiếc quạt treo tường đang quay, một bình hoa đặt trên bàn và một chiếc tivi đang bật.',i:[
    ['Cánh quạt đang quay có động năng.','Cánh quạt đang quay không có động năng.','Cánh quạt đang chuyển động.'],
    ['Bình hoa trên bàn có thế năng hấp dẫn.','Bình hoa trên bàn đứng yên nên không có năng lượng.','Bình hoa ở cao hơn mặt đất.'],
    ['Tivi phát ra năng lượng ánh sáng và năng lượng âm.','Tivi chỉ phát ra năng lượng âm.','Tivi vừa có hình ảnh vừa có tiếng.'],
    ['Quạt và tivi đều sử dụng điện năng.','Quạt và tivi đều sử dụng hoá năng của xăng.','Hai thiết bị đều chạy bằng điện.']]})],
  d2:['VD',()=>({d:'Một quả mít treo trên cành cao. Sau đó cuống bị đứt, quả mít rơi xuống đất.',i:[
    ['Khi còn trên cành, quả mít có thế năng hấp dẫn.','Khi còn trên cành, quả mít không có năng lượng.','Quả mít ở trên cao so với mặt đất.'],
    ['Khi đang rơi, quả mít có cả động năng và thế năng hấp dẫn.','Khi đang rơi, quả mít chỉ có thế năng hấp dẫn.','Quả mít vừa chuyển động vừa còn ở trên cao.'],
    ['Càng rơi xuống thấp, thế năng hấp dẫn của quả mít càng giảm.','Càng rơi xuống thấp, thế năng hấp dẫn của quả mít càng tăng.','Độ cao giảm thì thế năng hấp dẫn giảm.'],
    ['Quả mít lưu trữ hoá năng, người ăn sẽ nhận được năng lượng này.','Quả mít không cung cấp năng lượng cho người ăn.','Thực phẩm có lưu trữ hoá năng.']]})]
});
TA(47,{
  t1:['TH',r=>{const A=r.pick([['quả bóng đang lăn trên sân','Động năng'],['quạt trần đang quay','Động năng']]),B=r.pick([['quyển sách trên giá cao','Thế năng hấp dẫn'],['quả dừa trên cây','Thế năng hấp dẫn']]),C=r.pick([['pin chưa sử dụng','Hoá năng'],['xăng trong bình chứa','Hoá năng']]);return{d:'Mỗi vật có thể có một hay nhiều dạng năng lượng.',p:[
    [`Nêu dạng năng lượng chủ yếu của: ${A[0]}; ${B[0]}.`,[[`${hoa1(A[0])}: ${A[1].toLowerCase()}`,.25],[`${hoa1(B[0])}: ${B[1].toLowerCase()}`,.25]]],
    [`Nêu dạng năng lượng được lưu trữ trong ${C[0]}. Khi nào năng lượng này được giải phóng?`,[[C[1],.25],['Khi có phản ứng hoá học xảy ra',.25]]]]}}],
  t2:['TH',()=>({d:'Một người thổi còi khi đang chạy trên sân bóng.',p:[
    ['Người đó có dạng năng lượng nào do đang chạy? Tiếng còi là biểu hiện của dạng năng lượng nào?',[['Động năng',.25],['Năng lượng âm',.25]]],
    ['Năng lượng giúp người đó chạy và thổi còi lấy từ đâu, thuộc dạng nào?',[['Lấy từ thức ăn',.25],['Hoá năng',.25]]]]})]
});

/* ---------------- Bài 48. Sự chuyển hoá năng lượng ---------------- */
const CH=[
  ['Năng lượng có thể chuyển từ dạng này sang dạng khác.','Mỗi dạng năng lượng không thể chuyển thành dạng khác.','Ví dụ trong bóng đèn, điện năng chuyển thành năng lượng ánh sáng và nhiệt.'],
  ['Năng lượng không tự sinh ra.','Năng lượng có thể tự sinh ra từ hư không.','Đó là một ý của định luật bảo toàn năng lượng.'],
  ['Năng lượng không tự mất đi.','Năng lượng có thể tự mất đi hoàn toàn.','Năng lượng chỉ chuyển hoá hoặc truyền sang vật khác.'],
  ['Khi quả bóng rơi, thế năng hấp dẫn chuyển hoá thành động năng.','Khi quả bóng rơi, động năng chuyển hoá thành thế năng hấp dẫn.','Độ cao giảm, tốc độ tăng.'],
  ['Khi quả bóng đi lên cao, động năng chuyển hoá thành thế năng hấp dẫn.','Khi quả bóng đi lên cao, thế năng hấp dẫn chuyển hoá thành động năng.','Độ cao tăng, tốc độ giảm.'],
  ['Trong đèn pin đang sáng, hoá năng của pin chuyển hoá thành điện năng.','Trong đèn pin đang sáng, ánh sáng chuyển hoá thành hoá năng của pin.','Sau đó bóng đèn chuyển điện năng thành ánh sáng và nhiệt.']];
LT(48,'ch','NB','chuyển hoá và bảo toàn năng lượng',CH);
const CTB=[
  ['Máy sấy tóc chuyển hoá điện năng thành nhiệt năng, động năng và năng lượng âm.','Máy sấy tóc chuyển hoá động năng thành điện năng.','Máy thổi ra luồng khí nóng và phát ra tiếng ồn.'],
  ['Khi xoa hai bàn tay vào nhau, động năng chuyển hoá thành nhiệt năng.','Khi xoa hai bàn tay vào nhau, nhiệt năng chuyển hoá thành điện năng.','Tay nóng lên khi xoa vào nhau.'],
  ['Khi ta đạp xe, hoá năng của thức ăn chuyển hoá thành động năng.','Khi ta đạp xe, điện năng chuyển hoá thành hoá năng của thức ăn.','Cơ thể lấy năng lượng từ thức ăn để hoạt động.'],
  ['Quạt điện chuyển hoá điện năng chủ yếu thành động năng của cánh quạt.','Quạt điện chuyển hoá điện năng chủ yếu thành năng lượng ánh sáng.','Cánh quạt quay tạo ra gió.'],
  ['Quả bóng nảy lên không cao bằng ban đầu vì một phần năng lượng chuyển thành nhiệt và âm.','Quả bóng nảy lên không cao bằng ban đầu vì một phần năng lượng đã tự mất đi.','Năng lượng không mất đi mà chuyển thành dạng khác.'],
  ['Khi đốt que diêm, hoá năng chuyển hoá thành nhiệt năng và năng lượng ánh sáng.','Khi đốt que diêm, nhiệt năng chuyển hoá thành hoá năng.','Que diêm cháy toả nhiệt và phát sáng.']];
LT(48,'tb','TH','sự chuyển hoá năng lượng trong đời sống',CTB);
HD(48,{
  dl:['NB','Theo định luật bảo toàn năng lượng, năng lượng','không tự sinh ra hoặc tự mất đi mà chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.',['có thể tự sinh ra nhưng không tự mất đi.','có thể tự mất đi nhưng không tự sinh ra.','chỉ truyền từ vật này sang vật khác, không đổi dạng.'],'Đây là nội dung định luật bảo toàn năng lượng.'],
  xoa:['TH','Khi trời lạnh, ta xoa hai bàn tay vào nhau và thấy tay nóng lên vì','động năng chuyển hoá thành nhiệt năng.',['nhiệt năng chuyển hoá thành động năng.','hoá năng chuyển hoá thành điện năng.','điện năng chuyển hoá thành nhiệt năng.'],'Ma sát giữa hai tay sinh ra nhiệt.'],
  vo:['TH','Khi vỗ hai tay vào nhau ta nghe được tiếng vỗ tay. Động năng của tay đã chuyển hoá thành','năng lượng âm và nhiệt năng.',['điện năng và hoá năng.','năng lượng ánh sáng.','thế năng hấp dẫn.'],'Có tiếng vỗ tay và tay ấm lên.'],
  xich:['VD','Thỉnh thoảng người mẹ phải đẩy vào xích đu để xích đu luôn lên tới độ cao ban đầu vì','một phần năng lượng của xích đu chuyển thành nhiệt do ma sát, lực cản.',['năng lượng của xích đu tự mất đi.','khối lượng của em bé tăng lên.','Trái Đất ngừng hút xích đu.'],'Mẹ truyền thêm năng lượng để bù phần đã chuyển thành dạng khác.'],
  tren:['TH','Khi quả bóng được ném lên, ở điểm cao nhất thì','thế năng hấp dẫn của quả bóng lớn nhất.',['động năng của quả bóng lớn nhất.','thế năng hấp dẫn của quả bóng nhỏ nhất.','quả bóng không có năng lượng.'],'Ở điểm cao nhất, độ cao lớn nhất.'],
  tdn:['VD','Trong nhà máy thuỷ điện, nước từ hồ trên cao chảy xuống làm quay tua-bin. Thứ tự chuyển hoá năng lượng là','thế năng hấp dẫn → động năng → điện năng.',['động năng → thế năng hấp dẫn → điện năng.','điện năng → động năng → thế năng hấp dẫn.','hoá năng → nhiệt năng → điện năng.'],'Nước chảy xuống làm quay tua-bin và máy phát điện.'],
  dc:['TH','Khi ô tô chạy bằng xăng, hoá năng của xăng chuyển hoá thành','động năng, nhiệt năng và năng lượng âm.',['chỉ động năng.','chỉ năng lượng ánh sáng.','hoá năng của không khí.'],'Xe chuyển động, máy nóng lên và phát ra tiếng ồn.']
});
const TB=[['Bóng đèn điện','điện năng','năng lượng ánh sáng'],['Bàn là điện','điện năng','nhiệt năng'],['Quạt điện','điện năng','động năng'],['Loa điện','điện năng','năng lượng âm'],['Chuông điện','điện năng','năng lượng âm'],['Nồi cơm điện','điện năng','nhiệt năng'],['Pin mặt trời','năng lượng ánh sáng','điện năng'],['Máy phát điện gió','động năng','điện năng'],['Bếp gas','hoá năng','nhiệt năng'],['Pin đang cấp điện cho đồ chơi','hoá năng','điện năng']];
NX(48,{
  tb:['TH',r=>{const a=r.pick(TB),K=['nhiệt năng','động năng','điện năng','hoá năng','năng lượng ánh sáng','năng lượng âm'],W=[`${a[2]} thành ${a[1]}`].concat(duoi(2,K.filter(x=>x!==a[1]&&x!==a[2]&&!(a[0]==='Bóng đèn điện'&&x==='nhiệt năng')&&!(a[0]==='Bếp gas'&&x==='năng lượng ánh sáng')),r).map((x,i)=>i?`${a[1]} thành ${x}`:`${x} thành ${a[1]}`));return{q:`${a[0]} được dùng để chuyển hoá`,a:`${a[1]} thành ${a[2]}.`,w:W.map(x=>x+'.'),s:`${a[0]} dùng ${a[1]} để tạo ra ${a[2]}.`}}],
  ng:['TH',r=>{const {a,W}=(()=>{const y=r.pick(['nhiệt năng','năng lượng âm','điện năng']),a=r.pick(TB.filter(x=>x[2]===y)),W=duoi(3,TB.filter(x=>x[2]!==y&&!(y==='nhiệt năng'&&x[0]==='Bóng đèn điện')),r);return{a,W}})();return{q:`Thiết bị nào sau đây được chế tạo để chuyển hoá ${a[1]} thành ${a[2]}?`,a:a[0]+'.',w:W.map(x=>x[0]+'.'),s:`${a[0]} dùng ${a[1]} để tạo ra ${a[2]}.`}}],
  bg:['TH',r=>{const len=r.chance(.5);return{q:`Khi quả bóng đang ${len?'đi lên':'rơi xuống'} (bỏ qua lực cản của không khí) thì`,a:len?'động năng giảm, thế năng hấp dẫn tăng.':'động năng tăng, thế năng hấp dẫn giảm.',w:[len?'động năng tăng, thế năng hấp dẫn giảm.':'động năng giảm, thế năng hấp dẫn tăng.','cả động năng và thế năng hấp dẫn đều tăng.','cả động năng và thế năng hấp dẫn đều giảm.'],s:len?'Động năng chuyển hoá thành thế năng hấp dẫn.':'Thế năng hấp dẫn chuyển hoá thành động năng.'}}]
});
BT(48,{
  den:['TH',r=>{const T=r.pick([50,100,200,400]),p=r.pick([10,20,30,40,60]),n=T*p/100;return{d:`Một bóng đèn được cung cấp ${T} J điện năng, trong đó ${so(n)} J chuyển hoá thành nhiệt, phần còn lại chuyển hoá thành năng lượng ánh sáng.`,h:'phần năng lượng ánh sáng',a:T-n,u:'J',w:[T+n,n,T],s:`${T} − ${so(n)} = ${so(T-n)} J.`}}],
  roi:['VD',r=>{const E=r.pick([20,30,40,50,60]),d=r.pick([5,8,12,15]);return{d:`Một vật ở trên cao có thế năng hấp dẫn ${E} J. Thả vật rơi, bỏ qua lực cản của không khí.`,h:`động năng của vật khi thế năng hấp dẫn còn ${d} J`,a:E-d,u:'J',w:[E+d,d,E],s:`Năng lượng được bảo toàn: ${E} − ${d} = ${E-d} J.`}}],
  nay:['VD',r=>{const E=r.pick([10,12,15,20]),p=r.pick([2,3,4]);return{d:`Quả bóng ở độ cao ban đầu có thế năng hấp dẫn ${E} J. Sau khi rơi và nảy lên, ở điểm cao nhất quả bóng có thế năng hấp dẫn ${E-p} J.`,h:'phần năng lượng đã chuyển thành nhiệt và âm',a:p,u:'J',w:[2*E-p,E-p,E],s:`${E} − ${E-p} = ${p} J.`}}],
  say:['VD',r=>{const a=r.pick([600,700,800]),b=r.pick([100,150]),c=r.pick([20,30,50]);return{d:`Trong mỗi giây, máy sấy tóc chuyển điện năng thành ${a} J nhiệt năng, ${b} J động năng của luồng khí và ${c} J năng lượng âm.`,h:'điện năng máy dùng trong mỗi giây',a:a+b+c,u:'J',w:[a,a+b,a-b-c],s:`${a} + ${b} + ${c} = ${so(a+b+c)} J.`}}],
  pt:['VD',r=>{const h=r.pick([1,2]),k=r.pick([60,70,75,80]);return{d:`Thả quả bóng từ độ cao ${h} m, bóng nảy lên cao nhất ${so(h*k/100)} m.`,h:'tỉ số phần trăm giữa độ cao nảy lên và độ cao ban đầu',a:k,u:'%',w:[100-k,k/10,k+15],s:`${so(h*k/100)}/${h}·100% = ${k}%.`}}],
  tncl:['TH',r=>{const h=r.pick([10,12,15,20]);return{d:`Hai quả cầu giống hệt nhau treo cạnh nhau bằng hai dây dài bằng nhau. Kéo quả cầu thứ hai lên cao ${h} cm rồi thả cho va chạm vào quả cầu thứ nhất. Coi như không có hao phí năng lượng.`,h:'độ cao lớn nhất mà quả cầu thứ nhất lên được',a:h,u:'cm',w:[2*h,h/2,h+5],s:`Năng lượng được bảo toàn và truyền hết sang quả cầu thứ nhất nên nó lên tới độ cao ${h} cm.`}}]
});
DEM(48,'dem1','TH','chuyển hoá và bảo toàn năng lượng',CH);
DEM(48,'dem2','VD','sự chuyển hoá năng lượng trong đời sống',CTB);
DB(48,{
  d1:['VD',r=>{const h=r.pick([100,120,150]),k=r.pick([60,70]);return{d:`Bạn Minh thả quả bóng tennis từ độ cao ${h} cm. Sau lần nảy đầu tiên, bóng lên cao nhất ${h*k/100} cm.`,i:[
    ['Khi bóng rơi, thế năng hấp dẫn chuyển hoá thành động năng.','Khi bóng rơi, động năng chuyển hoá thành thế năng hấp dẫn.','Bóng xuống thấp dần và nhanh dần.'],
    ['Một phần năng lượng của bóng đã chuyển hoá thành nhiệt và âm.','Một phần năng lượng của bóng đã tự mất đi.','Năng lượng không tự mất đi.'],
    ['Thí nghiệm này vẫn tuân theo định luật bảo toàn năng lượng.','Thí nghiệm này chứng tỏ định luật bảo toàn năng lượng không đúng.','Năng lượng toàn phần không đổi, chỉ đổi dạng.'],
    ['Lần nảy thứ hai, bóng lên thấp hơn lần nảy đầu tiên.','Lần nảy thứ hai, bóng lên cao hơn lần nảy đầu tiên.','Mỗi lần va chạm lại có một phần năng lượng chuyển thành nhiệt và âm.']]}}],
  d2:['TH',()=>({d:'Một chiếc đèn pin gồm pin, dây dẫn và bóng đèn đang được bật sáng.',i:[
    ['Pin cung cấp năng lượng cho bóng đèn.','Bóng đèn cung cấp năng lượng cho pin.','Dòng điện từ pin làm bóng đèn sáng.'],
    ['Hoá năng của pin chuyển hoá thành điện năng.','Động năng của pin chuyển hoá thành điện năng.','Pin dự trữ hoá năng.'],
    ['Bóng đèn chuyển hoá điện năng thành năng lượng ánh sáng và nhiệt.','Bóng đèn chuyển hoá năng lượng ánh sáng thành điện năng.','Bóng đèn sáng và nóng lên.'],
    ['Dùng lâu thì đèn mờ dần vì hoá năng dự trữ trong pin giảm.','Dùng lâu thì hoá năng dự trữ trong pin tăng lên.','Hoá năng đã chuyển thành điện năng.']]})]
});
TA(48,{
  t1:['TH',()=>({d:'Trong đời sống có nhiều thiết bị chuyển hoá năng lượng.',p:[
    ['Phát biểu định luật bảo toàn năng lượng.',[['Năng lượng không tự sinh ra hoặc tự mất đi',.25],['Năng lượng chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác',.25]]],
    ['Máy sấy tóc đang hoạt động chuyển hoá điện năng thành những dạng năng lượng nào?',[['Nhiệt năng, động năng',.25],['Năng lượng âm',.25]]]]})],
  t2:['VD',r=>{const E=r.pick([20,30,40]),p=r.pick([4,6,8]);return{d:`Một quả bóng ở trên cao có thế năng hấp dẫn ${E} J được thả rơi, chạm đất rồi nảy lên. Ở điểm cao nhất sau khi nảy, thế năng hấp dẫn của bóng là ${E-p} J.`,p:[
    ['Nêu sự chuyển hoá năng lượng khi bóng rơi xuống và khi bóng nảy lên.',[['Khi rơi: thế năng hấp dẫn chuyển hoá thành động năng',.25],['Khi nảy lên: động năng chuyển hoá thành thế năng hấp dẫn',.25]]],
    ['Tính phần năng lượng đã chuyển thành dạng khác. Đó là những dạng nào?',[[`${E} − ${E-p} = ${p} J`,.25],['Nhiệt năng và năng lượng âm',.25]]]]}}]
});

/* ---------------- Bài 49. Năng lượng hao phí ---------------- */
const HP=[
  ['Khi sử dụng năng lượng luôn có một phần năng lượng hao phí.','Khi sử dụng năng lượng, có thể không có chút hao phí nào.','Năng lượng hao phí luôn xuất hiện khi năng lượng chuyển hoá hoặc truyền đi.'],
  ['Năng lượng hao phí thường ở dạng nhiệt.','Năng lượng hao phí luôn ở dạng hoá năng.','Đôi khi hao phí còn ở dạng âm thanh hoặc ánh sáng.'],
  ['Năng lượng hữu ích là phần năng lượng dùng đúng mục đích sử dụng.','Năng lượng hữu ích là phần năng lượng toả ra môi trường vô ích.','Phần còn lại là năng lượng hao phí.'],
  ['Năng lượng ban đầu bằng tổng năng lượng hữu ích và năng lượng hao phí.','Năng lượng hữu ích lớn hơn năng lượng ban đầu.','Theo định luật bảo toàn năng lượng.'],
  ['Năng lượng hao phí có thể gây ô nhiễm nhiệt, tiếng ồn cho môi trường.','Năng lượng hao phí luôn làm môi trường tốt hơn.','Ví dụ ô tô toả nhiệt và gây tiếng ồn.'],
  ['Phần năng lượng hao phí không tự mất đi mà chuyển thành dạng khác.','Phần năng lượng hao phí tự mất đi hoàn toàn.','Năng lượng luôn được bảo toàn.']];
LT(49,'hp','NB','năng lượng hữu ích và năng lượng hao phí',HP);
const HTB=[
  ['Với bóng đèn, phần nhiệt toả ra là năng lượng hao phí.','Với bóng đèn, phần nhiệt toả ra là năng lượng hữu ích.','Dùng đèn để chiếu sáng, không phải để sưởi.'],
  ['Với bàn là, phần nhiệt làm nóng quần áo là năng lượng hữu ích.','Với bàn là, phần nhiệt làm nóng quần áo là năng lượng hao phí.','Dùng bàn là để làm nóng, làm phẳng quần áo.'],
  ['Với quạt điện, phần nhiệt làm nóng động cơ là năng lượng hao phí.','Với quạt điện, phần nhiệt làm nóng động cơ là năng lượng hữu ích.','Dùng quạt để tạo gió.'],
  ['Khi đun nước, nhiệt làm nóng không khí xung quanh là hao phí.','Khi đun nước, nhiệt làm nóng không khí xung quanh là hữu ích.','Mục đích là làm nóng nước.'],
  ['Khi đi xe đạp, ma sát ở xích và ổ trục gây hao phí năng lượng.','Khi đi xe đạp, ma sát ở xích làm tăng năng lượng của xe.','Ma sát chuyển một phần động năng thành nhiệt.'],
  ['Tiếng ồn của động cơ ô tô là năng lượng hao phí.','Tiếng ồn của động cơ ô tô là năng lượng hữu ích.','Mục đích là làm xe chuyển động.']];
LT(49,'tb','TH','năng lượng hao phí khi dùng các thiết bị',HTB);
HD(49,{
  dg:['NB','Năng lượng hao phí thường xuất hiện dưới dạng','nhiệt năng.',['hoá năng.','thế năng hấp dẫn.','động năng của Trái Đất.'],'Đôi khi có cả âm thanh hoặc ánh sáng.'],
  den:['TH','Khi dùng đèn điện để học bài, năng lượng hữu ích là','năng lượng ánh sáng.',['năng lượng nhiệt.','năng lượng âm.','hoá năng.'],'Mục đích dùng đèn là chiếu sáng.'],
  qu:['TH','Khi quạt điện hoạt động, phần năng lượng nào là hao phí?','Nhiệt năng làm nóng động cơ và năng lượng âm.',['Động năng của cánh quạt.','Động năng của luồng gió.','Toàn bộ điện năng.'],'Mục đích dùng quạt là tạo ra gió.'],
  dun:['VD','Trong ba cách đun nước: dùng nồi treo trên bếp củi, dùng ấm đặt trên bếp than, dùng ấm điện, cách nào ít hao phí năng lượng nhất?','Dùng ấm điện.',['Dùng nồi treo trên bếp củi.','Dùng ấm đặt trên bếp than.','Ba cách hao phí như nhau.'],'Bộ phận đun của ấm điện tiếp xúc với nước trong ấm nên ít nhiệt toả ra ngoài.'],
  led:['TH','Cùng độ sáng, đèn LED tiết kiệm điện hơn đèn sợi đốt vì đèn LED','toả ít nhiệt hao phí hơn.',['phát ra nhiều âm hơn.','có khối lượng lớn hơn.','không cần điện năng.'],'Phần lớn điện năng của đèn sợi đốt chuyển thành nhiệt.'],
  xd:['VD','Để giảm hao phí năng lượng khi đi xe đạp, ta nên','tra dầu vào xích, bơm lốp đủ căng.',['để xích khô, gỉ.','để lốp non hơi.','bóp nhẹ phanh khi đạp.'],'Các cách này làm giảm ma sát.'],
  nap:['VD','Để giảm hao phí nhiệt khi đun nấu trên bếp, ta nên','đậy nắp nồi.',['mở nắp nồi.','để lửa to trùm ra ngoài đáy nồi.','đặt bếp ở nơi gió lùa.'],'Đậy nắp nồi thì nhiệt ít toả ra môi trường.']
});
const HHP=[['bóng đèn','năng lượng ánh sáng','nhiệt năng'],['quạt điện','động năng','nhiệt năng'],['loa','năng lượng âm','nhiệt năng'],['máy bơm nước','động năng','nhiệt năng'],['ô tô đang chạy','động năng','nhiệt năng']];
NX(49,{
  hi:['TH',r=>{const a=r.pick(HHP),K=['nhiệt năng','động năng','năng lượng ánh sáng','năng lượng âm','hoá năng','thế năng hấp dẫn'];return{q:`Đối với ${a[0]}, dạng năng lượng hữu ích là`,a:a[1]+'.',w:['nhiệt năng.'].concat(duoi(2,K.filter(x=>x!=='nhiệt năng'&&x!==a[1]&&!(a[0]==='máy bơm nước'&&x==='thế năng hấp dẫn')),r).map(x=>x+'.')),s:`Mục đích sử dụng ứng với ${a[1]}; phần nhiệt năng là hao phí.`}}],
  nh:['TH',r=>{const a=r.pick(['nồi cơm điện','bàn là điện','ấm điện','lò sưởi điện']),W=duoi(3,['bóng đèn','quạt điện','tivi','máy bơm nước','loa'],r);return{q:'Với thiết bị nào sau đây, nhiệt năng là năng lượng hữu ích?',a:hoa1(a)+'.',w:W.map(x=>hoa1(x)+'.'),s:`${hoa1(a)} được dùng để tạo ra nhiệt.`}}],
  sl:['TH',r=>{const T=r.shuffle([['sợi đốt',95],['compact',80],['LED',20]]),to=r.chance(.5),x=to?'LED':'sợi đốt';return{q:`Ba bóng đèn cùng được cung cấp 100 J điện năng. Phần nhiệt toả ra của đèn ${T.map(t=>`${t[0]} là ${t[1]} J`).join(', của đèn ')}. Đèn nào ${to?'ít':'nhiều'} hao phí nhất?`,a:`Đèn ${x}.`,w:T.filter(t=>t[0]!==x).map(t=>`Đèn ${t[0]}.`).concat('Ba đèn hao phí như nhau.'),s:`Với bóng đèn, nhiệt là phần hao phí; đèn ${x} toả ${to?'ít':'nhiều'} nhiệt nhất.`}}]
});
BT(49,{
  hp:['TH',r=>{const T=r.pick([200,300,400,500,800]),p=r.pick([60,70,75,80,90]),h=T*p/100;return{d:`Một thiết bị nhận ${T} J điện năng, phần năng lượng hữu ích là ${so(h)} J.`,h:'năng lượng hao phí',a:T-h,u:'J',w:[T+h,h,T],s:`${T} − ${so(h)} = ${so(T-h)} J.`}}],
  sang:['VD',r=>{const E=r.pick([200,300,400,500]);return{d:`Cứ 100 J điện năng cung cấp cho đèn LED thì có 20 J chuyển thành nhiệt, còn lại chuyển thành ánh sáng. Đèn được cung cấp ${E} J điện năng.`,h:'năng lượng ánh sáng đèn phát ra',a:E*.8,u:'J',w:[E*.2,E-20,E],s:`Cứ 100 J có 100 − 20 = 80 J ánh sáng; ${E}/100·80 = ${so(E*.8)} J.`}}],
  soi:['VD',r=>{const E=r.pick([200,400,600,800]);return{d:`Cứ 100 J điện năng cung cấp cho đèn sợi đốt thì có 95 J chuyển thành nhiệt. Đèn được cung cấp ${E} J điện năng.`,h:'năng lượng hao phí ở dạng nhiệt',a:E*.95,u:'J',w:[E*.05,E-95+5,E],s:`${E}/100·95 = ${so(E*.95)} J.`}}],
  pt:['VD',r=>{const T=r.pick([200,400,500]),p=r.pick([20,25,30,40]),x=T*p/100;return{d:`Một bếp cung cấp ${T} kJ nhiệt để đun nước, trong đó ${so(x)} kJ toả ra môi trường.`,h:'số phần trăm năng lượng hao phí',a:p,u:'%',w:[100-p,p/2,p+15],s:`${so(x)}/${T}·100% = ${p}%.`}}],
  ss:['VD',r=>{const [a,b]=r.pick([[95,20],[95,80],[80,20]]),n={95:'sợi đốt',80:'compact',20:'LED'};return{d:`Cùng nhận 100 J điện năng, đèn ${n[a]} toả ra ${a} J nhiệt, đèn ${n[b]} toả ra ${b} J nhiệt.`,h:`phần năng lượng hao phí mà đèn ${n[b]} giảm được so với đèn ${n[a]}`,a:a-b,u:'J',w:[a+b,a,b===a-b?b+5:b],s:`${a} − ${b} = ${a-b} J.`}}],
  dem:['TH',r=>{const L=[['nhiệt làm nóng vỏ máy bơm',1],['tiếng ồn của ô tô',1],['nhiệt toả ra từ bóng đèn',1],['nhiệt làm nóng tivi',1],['nhiệt làm nóng không khí quanh ấm nước đang đun',1],['ánh sáng của đèn học',0],['gió do quạt tạo ra',0],['nhiệt làm chín cơm trong nồi',0],['âm thanh phát ra từ loa',0],['nhiệt làm nóng nước trong ấm',0]],{n,ds,dg}=DM(r,L,6,4);return{d:`Cho các phần năng lượng: ${ds}.`,h:'số phần năng lượng là hao phí',a:n,u:'phần',w:[],s:`Hao phí: ${dg}.`}},'tln']
});
DEM(49,'dem1','TH','năng lượng hữu ích và năng lượng hao phí',HP);
DEM(49,'dem2','TH','năng lượng hao phí khi dùng các thiết bị',HTB);
DB(49,{
  d1:['VD',r=>{const E=r.pick([200,300,500]);return{d:`Cứ 100 J điện năng cung cấp thì đèn LED chuyển 80 J thành năng lượng ánh sáng, phần còn lại thành nhiệt. Một đèn LED được cung cấp ${E} J điện năng.`,i:[
    ['Năng lượng ánh sáng là phần năng lượng hữu ích.','Năng lượng ánh sáng là phần năng lượng hao phí.','Dùng đèn để chiếu sáng.'],
    [`Năng lượng ánh sáng đèn phát ra là ${so(E*.8)} J.`,`Năng lượng ánh sáng đèn phát ra là ${so(E*.2)} J.`,`${E}/100·80 = ${so(E*.8)} J.`],
    [`Phần năng lượng hao phí là ${so(E*.2)} J.`,`Phần năng lượng hao phí là ${so(E*.8)} J.`,`${E} − ${so(E*.8)} = ${so(E*.2)} J.`],
    ['Phần hao phí làm bóng đèn và không khí xung quanh nóng lên.','Phần hao phí tự mất đi, không chuyển thành dạng nào.','Hao phí ở dạng nhiệt.']]}}],
  d2:['TH',()=>({d:'Một ô tô chạy bằng xăng đang đi trên đường.',i:[
    ['Động năng của ô tô là năng lượng hữu ích.','Động năng của ô tô là năng lượng hao phí.','Mục đích là làm xe chuyển động.'],
    ['Nhiệt làm nóng động cơ là năng lượng hao phí.','Nhiệt làm nóng động cơ là năng lượng hữu ích.','Phần nhiệt này không giúp xe chuyển động.'],
    ['Lốp xe cọ xát với mặt đường làm một phần năng lượng chuyển thành nhiệt.','Lốp xe cọ xát với mặt đường làm xe có thêm năng lượng.','Ma sát sinh ra nhiệt.'],
    ['Tiếng ồn của xe ảnh hưởng xấu đến môi trường.','Tiếng ồn của xe là năng lượng hữu ích.','Tiếng ồn là một dạng hao phí năng lượng.']]})]
});
TA(49,{
  t1:['VD',r=>{const E=r.pick([200,400,600]);return{d:`Cứ 100 J điện năng cung cấp thì đèn sợi đốt toả 95 J nhiệt, đèn LED toả 20 J nhiệt, phần còn lại là ánh sáng. Mỗi đèn được cung cấp ${E} J điện năng.`,p:[
    ['Tính năng lượng ánh sáng mỗi đèn phát ra.',[[`Đèn sợi đốt: ${E}/100·5 = ${so(E*.05)} J`,.25],[`Đèn LED: ${E}/100·80 = ${so(E*.8)} J`,.25]]],
    ['Nên dùng loại đèn nào để thắp sáng? Vì sao?',[['Nên dùng đèn LED',.25],['Vì đèn LED ít hao phí năng lượng ở dạng nhiệt hơn',.25]]]]}}],
  t2:['TH',r=>{const a=r.pick([['quạt điện','Động năng của cánh quạt (tạo gió)','Nhiệt năng làm nóng động cơ, năng lượng âm','Lau sạch bụi, tra dầu ổ trục'],['ô tô','Động năng của xe','Nhiệt năng, năng lượng âm','Bơm lốp đủ căng, tra dầu mỡ vào các ổ trục']]);return{d:`Xét một ${a[0]==='ô tô'?'chiếc ô tô đang chạy':'chiếc quạt điện đang hoạt động'}.`.replace('một chiếc','chiếc'),p:[
    ['Chỉ ra phần năng lượng hữu ích và phần năng lượng hao phí.',[['Hữu ích: '+a[1].charAt(0).toLowerCase()+a[1].slice(1),.25],['Hao phí: '+a[2].charAt(0).toLowerCase()+a[2].slice(1),.25]]],
    ['Nêu hai cách làm giảm năng lượng hao phí.',[[a[3].split(', ')[0],.25],[hoa1(a[3].split(', ')[1]),.25]]]]}}]
});

/* ---------------- Bài 50. Năng lượng tái tạo ---------------- */
const TT=[
  ['Nguồn năng lượng tái tạo có sẵn trong thiên nhiên và liên tục được bổ sung.','Nguồn năng lượng tái tạo sẽ cạn kiệt trong tương lai gần.','Nguồn này được bổ sung qua các quá trình tự nhiên.'],
  ['Nguồn năng lượng không tái tạo phải mất hàng triệu năm để hình thành.','Nguồn năng lượng không tái tạo hình thành chỉ trong vài ngày.','Vì vậy không thể bổ sung nhanh.'],
  ['Gió, ánh sáng mặt trời là nguồn năng lượng tái tạo.','Than đá, dầu mỏ là nguồn năng lượng tái tạo.','Than đá, dầu mỏ là nguồn năng lượng không tái tạo.'],
  ['Than đá, dầu mỏ, khí tự nhiên là nguồn năng lượng không tái tạo.','Gió, sóng biển là nguồn năng lượng không tái tạo.','Gió, sóng biển liên tục được bổ sung.'],
  ['Năng lượng địa nhiệt lấy từ sức nóng bên trong Trái Đất.','Năng lượng địa nhiệt lấy từ sức gió.','Địa nhiệt là nhiệt từ lòng đất.'],
  ['Năng lượng sinh khối lấy từ thực vật, gỗ, rơm, rác và chất thải.','Năng lượng sinh khối lấy từ quặng urani.','Sinh khối là vật chất có nguồn gốc từ sinh vật.']];
LT(50,'tt','NB','nguồn năng lượng tái tạo và không tái tạo',TT);
const UN=[
  ['Pin mặt trời chuyển hoá năng lượng ánh sáng thành điện năng.','Pin mặt trời chuyển hoá điện năng thành năng lượng ánh sáng.','Pin mặt trời tạo ra điện từ ánh sáng.'],
  ['Tua-bin gió dùng năng lượng của gió để phát điện.','Tua-bin gió dùng điện để tạo ra gió.','Gió làm quay cánh tua-bin.'],
  ['Pin mặt trời tạo ra ít điện vào những ngày nhiều mây.','Pin mặt trời tạo ra nhiều điện nhất vào ban đêm.','Pin mặt trời cần ánh sáng.'],
  ['Dùng năng lượng tái tạo giúp giảm ô nhiễm không khí so với đốt than.','Đốt than ít gây ô nhiễm không khí hơn dùng năng lượng gió.','Đốt than thải ra nhiều khói bụi và khí thải.'],
  ['Nhà máy thuỷ điện dùng năng lượng của dòng nước.','Nhà máy thuỷ điện dùng năng lượng từ đốt than.','Nước chảy làm quay tua-bin.'],
  ['Năng lượng gió phụ thuộc vào thời tiết.','Năng lượng gió luôn như nhau vào mọi lúc, mọi nơi.','Lúc lặng gió, tua-bin không hoạt động.']];
LT(50,'ud','TH','sử dụng năng lượng tái tạo',UN);
HD(50,{
  kn:['NB','Nguồn năng lượng có sẵn trong thiên nhiên, liên tục được bổ sung qua các quá trình tự nhiên là','nguồn năng lượng tái tạo.',['nguồn năng lượng không tái tạo.','nhiên liệu hoá thạch.','năng lượng hao phí.'],'Ví dụ Mặt Trời, gió, nước.'],
  kt:['NB','Than đá, dầu mỏ, khí tự nhiên được xếp vào nguồn năng lượng không tái tạo vì','hình thành trong hàng triệu năm và không thể bổ sung nhanh.',['không thể đốt cháy được.','có ở mọi nơi trên Trái Đất.','được bổ sung mỗi ngày.'],'Khai thác nhiều thì sẽ cạn kiệt.'],
  goc:['TH','Nguồn cung cấp năng lượng lớn nhất cho Trái Đất là','Mặt Trời.',['Mặt Trăng.','than đá.','gió.'],'Ánh sáng và nhiệt từ Mặt Trời chiếu xuống Trái Đất liên tục.'],
  dia:['TH','Dùng hơi nước nóng từ lòng đất để làm quay tua-bin phát điện là sử dụng','năng lượng địa nhiệt.',['năng lượng gió.','năng lượng mặt trời.','năng lượng sinh khối.'],'Địa nhiệt là nhiệt từ bên trong Trái Đất.'],
  bio:['TH','Ủ chất thải chăn nuôi để lấy khí biogas đun nấu là sử dụng','năng lượng sinh khối.',['năng lượng địa nhiệt.','năng lượng gió.','năng lượng hạt nhân.'],'Chất thải chăn nuôi có nguồn gốc từ sinh vật.'],
  uu:['VD','Ưu điểm của năng lượng tái tạo so với nhiên liệu hoá thạch là','không cạn kiệt và ít gây ô nhiễm môi trường.',['luôn ổn định, không phụ thuộc thời tiết.','không cần xây dựng thiết bị.','có thể đốt cháy ở mọi nơi.'],'Nhiên liệu hoá thạch như than, dầu thải nhiều khí độc khi cháy.'],
  nh:['VD','Nhược điểm của điện mặt trời là','phụ thuộc vào thời tiết và không hoạt động vào ban đêm.',['làm cạn kiệt ánh sáng mặt trời.','thải ra nhiều khói bụi khi phát điện.','phải dùng than để chiếu sáng tấm pin.'],'Tấm pin cần ánh sáng mặt trời.']
});
const NG=[['năng lượng mặt trời',1],['năng lượng gió',1],['năng lượng nước chảy',1],['năng lượng sóng biển',1],['năng lượng địa nhiệt',1],['năng lượng sinh khối',1],['than đá',0],['dầu mỏ',0],['khí tự nhiên',0],['than bùn',0],['urani',0]];
const NMD=[['nhà máy điện gió',1],['nhà máy điện mặt trời',1],['nhà máy thuỷ điện',1],['nhà máy điện địa nhiệt',1],['nhà máy nhiệt điện than',0],['nhà máy nhiệt điện dầu',0],['nhà máy nhiệt điện khí',0],['nhà máy điện hạt nhân',0]];
NX(50,{
  pl:['NB',r=>{const y=r.chance(.5)?1:0,a=r.pick(NG.filter(x=>x[1]===y)),W=duoi(3,NG.filter(x=>x[1]!==y),r);return{q:`Nguồn năng lượng nào sau đây là nguồn năng lượng ${y?'<b>tái tạo</b>':'<b>không tái tạo</b>'}?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:y?`${hoa1(a[0])} liên tục được bổ sung trong tự nhiên.`:`${hoa1(a[0])} mất rất lâu mới hình thành, dùng nhiều sẽ cạn kiệt.`}}],
  nm:['TH',r=>{const y=r.chance(.5)?1:0,a=r.pick(NMD.filter(x=>x[1]===y)),W=duoi(3,NMD.filter(x=>x[1]!==y),r);return{q:`Nhà máy điện nào sau đây sử dụng nguồn năng lượng ${y?'<b>tái tạo</b>':'<b>không tái tạo</b>'}?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:y?'Gió, ánh sáng mặt trời, nước chảy, địa nhiệt là các nguồn năng lượng tái tạo.':'Than, dầu, khí tự nhiên, urani là các nguồn năng lượng không tái tạo.'}}],
  vt:['VD',r=>{const a=r.pick([['ven biển có gió mạnh quanh năm','điện gió'],['nắng nhiều quanh năm, ít mưa','điện mặt trời'],['miền núi có sông lớn, độ dốc cao','thuỷ điện'],['có nhiều suối nước nóng, nước ngầm rất nóng','điện địa nhiệt']]),K=['điện gió','điện mặt trời','thuỷ điện','điện địa nhiệt'];return{q:`Một địa phương ${a[0]}. Nguồn điện tái tạo phù hợp nhất với đặc điểm này là`,a:a[1]+'.',w:K.filter(x=>x!==a[1]).map(x=>x+'.'),s:`Đặc điểm của địa phương phù hợp để phát triển ${a[1]}.`}}]
});
BT(50,{
  dem:['TH',r=>{const {n,ds,dg}=DM(r,NG,6,4);return{d:`Cho các nguồn năng lượng: ${ds}.`,h:'số nguồn năng lượng tái tạo',a:n,u:'nguồn',w:[],s:`Tái tạo: ${dg}.`}},'tln'],
  dem0:['TH',r=>{const {n,ds,dg}=DM(r,NMD.map(x=>[x[0],!x[1]]),6,4);return{d:`Cho các nhà máy điện: ${ds}.`,h:'số nhà máy dùng nguồn năng lượng không tái tạo',a:n,u:'nhà máy',w:[],s:`Không tái tạo: ${dg}.`}},'tln'],
  ty:['TH',r=>{const a=r.pick([30,35,40]),b=r.pick([15,20,25]),c=r.pick([3,5,8]);return{d:`Ở một địa phương, điện than chiếm ${100-a-b-c}%, thuỷ điện chiếm ${a}%, điện mặt trời chiếm ${b}%, còn lại ${c}% là điện gió.`,h:'tỉ lệ điện từ các nguồn năng lượng tái tạo',a:a+b+c,u:'%',w:[a+b,b+c,100-a-b-c===a+b+c?a:100-a-b-c],s:`${a} + ${b} + ${c} = ${a+b+c}%.`}}],
  pin:['VD',r=>{const n=r.pick([5,6,8,10]),k=r.pick([1.2,1.5,2]);return{d:`Một gia đình lắp ${n} tấm pin mặt trời, mỗi tấm tạo ra trung bình ${so(k)} kWh điện năng mỗi ngày.`,h:'điện năng các tấm pin tạo ra trong một ngày',a:n*k,u:'kWh',w:[n+k,n*k*10,n],s:`${n}·${so(k)} = ${so(n*k)} kWh.`}}],
  tl:['VD',r=>{const a=r.pick([4,5,6,8]),b=a+r.pick([2,3,4]);return{d:`Mỗi ngày một gia đình dùng ${b} kWh điện năng, trong đó tấm pin mặt trời cung cấp ${a} kWh, phần còn lại lấy từ lưới điện.`,h:'điện năng lấy từ lưới điện trong 30 ngày',a:30*(b-a),u:'kWh',w:[30*a,30*b,b-a],s:`(${b} − ${a})·30 = ${30*(b-a)} kWh.`}}],
  than:['VD',r=>{const k=r.pick([2,4,5]),n=r.pick([100,200,300,500]);return{d:`Để tạo ra ${k} kWh điện năng, nhà máy nhiệt điện phải đốt 2 kg than. Một khu dân cư thay ${n} kWh điện than bằng điện mặt trời.`,h:'khối lượng than không phải đốt',a:2*n/k,u:'kg',w:[2*n*k,n/k/2,n/k*2+n],s:`${n}/${k}·2 = ${so(2*n/k)} kg.`}}]
});
DEM(50,'dem1','TH','nguồn năng lượng tái tạo và không tái tạo',TT);
DEM(50,'dem2','TH','sử dụng năng lượng tái tạo',UN);
DB(50,{
  d1:['TH',()=>({d:'Trên mái nhà bạn Lan có lắp các tấm pin mặt trời để cung cấp điện cho gia đình.',i:[
    ['Ánh sáng mặt trời là nguồn năng lượng tái tạo.','Ánh sáng mặt trời là nguồn năng lượng không tái tạo.','Mặt Trời chiếu sáng Trái Đất liên tục.'],
    ['Tấm pin chuyển hoá năng lượng ánh sáng thành điện năng.','Tấm pin chuyển hoá điện năng thành năng lượng ánh sáng.','Tấm pin nhận ánh sáng, tạo ra điện.'],
    ['Vào ban đêm, tấm pin hầu như không tạo ra điện.','Vào ban đêm, tấm pin tạo ra nhiều điện hơn ban ngày.','Ban đêm không có ánh sáng mặt trời.'],
    ['Dùng tấm pin giúp gia đình giảm lượng điện lấy từ lưới điện.','Dùng tấm pin làm gia đình phải lấy nhiều điện hơn từ lưới điện.','Một phần điện đã được tấm pin cung cấp.']]})],
  d2:['VD',r=>{const a=r.pick([30,35,40]),b=r.pick([20,25]);return{d:`Ở một địa phương, điện sản xuất từ thuỷ điện chiếm ${a}%, từ gió và ánh sáng mặt trời chiếm ${b}%, còn lại là nhiệt điện than.`,i:[
    [`Nhiệt điện than chiếm ${100-a-b}%.`,`Nhiệt điện than chiếm ${a+b-5}%.`,`100 − ${a} − ${b} = ${100-a-b}%.`],
    [`Điện từ nguồn năng lượng tái tạo chiếm ${a+b}%.`,`Điện từ nguồn năng lượng tái tạo chiếm ${b}%.`,`Thuỷ điện cũng là năng lượng tái tạo: ${a} + ${b} = ${a+b}%.`],
    ['Than là nguồn năng lượng không tái tạo.','Than là nguồn năng lượng tái tạo.','Than hình thành trong hàng triệu năm.'],
    ['Tăng điện gió, điện mặt trời thay cho điện than giúp giảm khí thải.','Tăng điện than thay cho điện gió giúp giảm khí thải.','Đốt than thải ra nhiều khói bụi, khí thải.']]}}]
});
TA(50,{
  t1:['NB',()=>({d:'Nguồn năng lượng trong tự nhiên gồm nguồn năng lượng tái tạo và không tái tạo.',p:[
    ['Thế nào là nguồn năng lượng tái tạo? Kể tên hai nguồn.',[['Là nguồn có sẵn trong thiên nhiên, liên tục được bổ sung qua các quá trình tự nhiên',.25],['Kể đúng hai nguồn, chẳng hạn Mặt Trời, gió',.25]]],
    ['Vì sao than đá là nguồn năng lượng không tái tạo? Kể thêm một nguồn khác.',[['Vì mất hàng triệu năm để hình thành, không thể bổ sung nhanh',.25],['Kể đúng một nguồn, chẳng hạn dầu mỏ',.25]]]]})],
  t2:['VD',()=>({d:'Nhiều gia đình lắp tấm pin mặt trời trên mái nhà.',p:[
    ['Nêu một ưu điểm và một nhược điểm của điện mặt trời.',[['Ưu điểm: không cạn kiệt, hoặc ít gây ô nhiễm',.25],['Nhược điểm: phụ thuộc thời tiết, hoặc không phát điện ban đêm',.25]]],
    ['Vì sao cần tăng sử dụng năng lượng tái tạo thay cho than, dầu?',[['Vì than, dầu sẽ cạn kiệt',.25],['Vì đốt than, dầu gây ô nhiễm môi trường',.25]]]]})]
});

/* ---------------- Bài 51. Tiết kiệm năng lượng ---------------- */
const TK=[
  ['Tiết kiệm năng lượng giúp tiết kiệm chi phí.','Tiết kiệm năng lượng làm tăng chi phí tiền điện.','Dùng ít điện hơn thì trả ít tiền hơn.'],
  ['Tiết kiệm năng lượng giúp bảo tồn các nguồn năng lượng không tái tạo.','Tiết kiệm năng lượng làm than, dầu cạn kiệt nhanh hơn.','Dùng ít hơn thì nguồn năng lượng lâu cạn kiệt hơn.'],
  ['Tiết kiệm năng lượng góp phần giảm ô nhiễm môi trường.','Tiết kiệm năng lượng làm tăng ô nhiễm môi trường.','Đốt ít nhiên liệu hơn thì ít khí thải hơn.'],
  ['Nên tắt các thiết bị điện khi không sử dụng.','Nên để các thiết bị điện hoạt động cả khi không sử dụng.','Tắt thiết bị thì không tốn điện vô ích.'],
  ['Nên dùng đèn LED thay cho đèn sợi đốt.','Nên dùng đèn sợi đốt thay cho đèn LED.','Đèn LED ít hao phí nhiệt hơn.'],
  ['Đi xe đạp, đi bộ thay cho đi xe máy ở quãng đường ngắn giúp tiết kiệm xăng.','Đi xe máy ở quãng đường ngắn giúp tiết kiệm xăng hơn đi xe đạp.','Đi xe đạp, đi bộ không dùng xăng.']];
LT(51,'tk','NB','tiết kiệm năng lượng',TK);
const BP=[
  ['Chỉ đun lượng nước vừa đủ dùng.','Luôn đun ấm nước thật đầy dù chỉ dùng một cốc.','Đun nước thừa làm tốn năng lượng.'],
  ['Mở cửa sổ để tận dụng ánh sáng tự nhiên vào ban ngày.','Đóng kín cửa và bật đèn cả ban ngày.','Ánh sáng tự nhiên không tốn điện.'],
  ['Đóng cửa phòng khi bật điều hoà.','Mở cửa phòng khi bật điều hoà.','Mở cửa làm nhiệt từ ngoài vào, máy tốn điện hơn.'],
  ['Đóng tủ lạnh ngay sau khi lấy đồ.','Mở cửa tủ lạnh thật lâu để làm mát phòng.','Mở tủ lâu làm tủ lạnh hoạt động nhiều, tốn điện.'],
  ['Đi chung xe hoặc dùng phương tiện công cộng để tiết kiệm nhiên liệu.','Mỗi người đi một ô tô riêng để tiết kiệm nhiên liệu.','Dùng ít xe hơn thì tốn ít xăng dầu hơn.'],
  ['Đậy nắp nồi khi đun nấu.','Mở nắp nồi trong suốt thời gian đun nấu.','Đậy nắp giúp giảm nhiệt toả ra ngoài.']];
LT(51,'bp','TH','biện pháp tiết kiệm năng lượng',BP);
HD(51,{
  vs:['NB','Lí do nào sau đây <b>không</b> phải là lí do cần tiết kiệm năng lượng?','Làm cho các thiết bị điện nhanh hỏng.',['Tiết kiệm chi phí.','Bảo tồn các nguồn năng lượng không tái tạo.','Góp phần giảm ô nhiễm môi trường.'],'Tiết kiệm năng lượng đem lại lợi ích cho gia đình và môi trường.'],
  led:['TH','Để tiết kiệm điện khi thắp sáng, nên dùng loại đèn nào sau đây?','Đèn LED.',['Đèn sợi đốt.','Đèn compact.','Đèn dầu.'],'Đèn LED ít hao phí năng lượng nhất trong các đèn điện trên; đèn dầu tốn nhiên liệu.'],
  dh:['TH','Để tiết kiệm điện khi dùng điều hoà vào mùa hè, nên','để nhiệt độ khoảng 26 °C đến 28 °C và đóng kín cửa.',['để nhiệt độ thấp nhất và mở cửa.','để nhiệt độ thấp nhất và bật cả ngày.','mở hết các cửa sổ khi máy chạy.'],'Chênh lệch nhiệt độ trong và ngoài phòng nhỏ thì máy ít tốn điện.'],
  tl:['TH','Cách dùng tủ lạnh nào sau đây tiết kiệm điện?','Hạn chế mở cửa và đóng cửa ngay sau khi lấy đồ.',['Cho thức ăn còn nóng vào tủ.','Mở cửa tủ thường xuyên cho thoáng.','Đặt tủ cạnh bếp nấu.'],'Nhiệt vào tủ càng ít thì tủ càng ít tốn điện.'],
  gt:['TH','Biện pháp nào sau đây giúp tiết kiệm nhiên liệu trong giao thông?','Sử dụng phương tiện giao thông công cộng.',['Để động cơ nổ máy khi dừng xe lâu.','Đi ô tô riêng ở mọi quãng đường.','Để lốp xe non hơi khi đi đường.'],'Một xe chở nhiều người thì tốn ít nhiên liệu cho mỗi người.'],
  nl:['NB','Chọn mua thiết bị điện có dán nhãn năng lượng nhiều sao hơn để','tiết kiệm điện năng.',['thiết bị nặng hơn.','thiết bị phát ra nhiều tiếng ồn hơn.','dùng được cả khi không có điện.'],'Nhãn càng nhiều sao thì thiết bị càng tiết kiệm điện.'],
  bc:['VD','Trong lớp học, việc làm nào sau đây <b>lãng phí</b> năng lượng?','Bật hết đèn khi trời nắng, phòng đủ sáng.',['Tắt quạt khi ra khỏi lớp.','Mở cửa sổ để lấy ánh sáng.','Phân công bạn trực nhật tắt điện cuối giờ.'],'Phòng đã đủ sáng thì không cần bật đèn.']
});
const TKL=[['tắt đèn khi ra khỏi phòng',1],['dùng đèn LED thay đèn sợi đốt',1],['đậy nắp nồi khi đun nấu',1],['đi xe đạp đến trường',1],['tận dụng ánh sáng tự nhiên',1],['rút sạc khi điện thoại đã đầy pin',1],['bật tivi khi không có người xem',0],['mở cửa phòng khi bật điều hoà',0],['để vòi nước chảy khi đánh răng',0],['đun ấm nước đầy khi chỉ cần một cốc',0],['mở cửa tủ lạnh thật lâu',0]];
NX(51,{
  tk:['NB',r=>{const y=r.chance(.5)?1:0,a=r.pick(TKL.filter(x=>x[1]===y)),W=duoi(3,TKL.filter(x=>x[1]!==y),r);return{q:`Việc làm nào sau đây ${y?'<b>tiết kiệm</b>':'<b>lãng phí</b>'} năng lượng?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:y?`${hoa1(a[0])} giúp dùng ít năng lượng hơn.`:`${hoa1(a[0])} làm tốn năng lượng vô ích.`}}],
  cs:['TH',r=>{const T=r.shuffle([['Quạt điện',.05],['Tivi',.1],['Nồi cơm điện',.7],['Điều hoà',1],['Ấm điện',1.5],['Bóng đèn LED',.01]]).slice(0,4),to=r.chance(.5),S=T.slice().sort((a,b)=>a[1]-b[1]),x=S[to?3:0];return{q:`Trong mỗi giờ sử dụng, các thiết bị tiêu thụ điện năng như sau: ${T.map(t=>`${t[0].charAt(0).toLowerCase()+t[0].slice(1)} ${so(t[1])} kWh`).join('; ')}. Thiết bị nào tốn ${to?'nhiều':'ít'} điện nhất trong cùng thời gian?`,a:x[0]+'.',w:T.filter(t=>t!==x).map(t=>t[0]+'.'),s:`So sánh điện năng tiêu thụ mỗi giờ: ${so(x[1])} kWh là ${to?'lớn':'nhỏ'} nhất.`}}]
});
BT(51,{
  kwh:['TH',r=>{const p=r.pick([.05,.1,.5,.8,1.2]),t=r.pick([2,4,5,10]);return{d:`Một thiết bị điện tiêu thụ ${so(p)} kWh trong mỗi giờ.`,h:`điện năng thiết bị tiêu thụ trong ${t} giờ`,a:+(p*t).toFixed(2),u:'kWh',w:[p+t,p*t*10,t],s:`${so(p)}·${t} = ${so(p*t)} kWh.`}}],
  tien:['TH',r=>{const A=r.pick([5,8,10,12,20]),g=r.pick([1500,2000,2500]);return{d:`Một gia đình dùng ${A} kWh điện năng, giá mỗi kWh là ${so(g)} đồng.`,h:'số tiền điện phải trả',a:A*g,u:'đồng',w:[A*g/10,g,g+A],s:`${A}·${so(g)} = ${so(A*g)} đồng.`}},'nlc'],
  dt:['VD',r=>{const n=r.pick([2,4,5]),t=r.pick([4,5,10]);return{d:`Trong mỗi giờ, một đèn sợi đốt tiêu thụ 0,075 kWh, một đèn compact có độ sáng tương đương tiêu thụ 0,02 kWh. Một gia đình thay ${n} đèn sợi đốt bằng đèn compact, mỗi ngày thắp ${t} giờ.`,h:'điện năng tiết kiệm được trong 10 ngày',a:+(.055*n*t*10).toFixed(2),u:'kWh',w:[.075*n*t*10,.02*n*t*10,.055*n*t],s:`(0,075 − 0,02)·${n}·${t}·10 = ${so(.55*n*t)} kWh.`}}],
  tam:['VD',r=>{const a=r.pick([.5,1,1.5,2]),g=2,n=30;return{d:`Nhờ tắt các thiết bị khi không dùng, mỗi ngày một gia đình tiết kiệm ${so(a)} kWh. Giá mỗi kWh là ${g} nghìn đồng.`,h:`số tiền tiết kiệm trong ${n} ngày`,a:a*g*n,u:'nghìn đồng',w:[a*n,g*n===a*g*n?g*n+30:g*n,a*g],s:`${so(a)}·${n}·${g} = ${so(a*g*n)} nghìn đồng.`}}],
  tho:['VDC',()=>({d:'Đèn sợi đốt có thời gian thắp sáng tối đa 1 000 giờ, giá 5 nghìn đồng một chiếc. Đèn compact có thời gian thắp sáng tối đa 5 000 giờ, giá 40 nghìn đồng một chiếc.',h:'số đèn sợi đốt cần dùng để thắp sáng 5 000 giờ',a:5,u:'đèn',w:[1,8,25],s:'5 000/1 000 = 5 đèn.'}),'nlc'],
  ptx:['VD',r=>{const a=r.pick([200,250,300,400]),p=r.pick([10,20,30,40]),b=a*(100-p)/100;return{d:`Tháng trước một gia đình dùng ${a} kWh điện năng, tháng này nhờ tiết kiệm chỉ dùng ${so(b)} kWh.`,h:'số phần trăm điện năng giảm so với tháng trước',a:p,u:'%',w:[100-p,p/2,p+5],s:`(${a} − ${so(b)})/${a}·100% = ${p}%.`}}],
  dem:['TH',r=>{const {n,ds,dg}=DM(r,TKL,6,4);return{d:`Cho các việc làm: ${ds}.`,h:'số việc làm tiết kiệm năng lượng',a:n,u:'việc',w:[],s:`Tiết kiệm: ${dg}.`}},'tln']
});
DEM(51,'dem1','TH','tiết kiệm năng lượng',TK);
DB(51,{
  d1:['VD',r=>{const n=r.pick([2,4,6]);return{d:`Một gia đình thay ${n} bóng đèn sợi đốt (mỗi bóng tiêu thụ 0,075 kWh trong một giờ) bằng ${n} bóng đèn compact (mỗi bóng tiêu thụ 0,02 kWh trong một giờ). Hai loại đèn có độ sáng tương đương.`,i:[
    [`Trong 10 giờ, ${n} bóng đèn sợi đốt tiêu thụ ${so(.75*n)} kWh.`,`Trong 10 giờ, ${n} bóng đèn sợi đốt tiêu thụ ${so(.075*n)} kWh.`,`0,075·${n}·10 = ${so(.75*n)} kWh.`],
    [`Trong 10 giờ, ${n} bóng đèn compact tiêu thụ ${so(.2*n)} kWh.`,`Trong 10 giờ, ${n} bóng đèn compact tiêu thụ ${so(2*n)} kWh.`,`0,02·${n}·10 = ${so(.2*n)} kWh.`],
    ['Thay đèn như vậy giúp gia đình giảm tiền điện.','Thay đèn như vậy làm gia đình tốn thêm tiền điện.','Đèn compact tiêu thụ ít điện hơn với cùng độ sáng.'],
    ['Đèn sợi đốt tốn điện hơn vì phần lớn điện năng chuyển thành nhiệt.','Đèn sợi đốt tốn điện hơn vì phần lớn điện năng chuyển thành ánh sáng.','Phần nhiệt toả ra là hao phí.']]}}],
  d2:['TH',()=>({d:'Lớp 6A thảo luận về việc tiết kiệm năng lượng ở trường.',i:[
    ['Tắt đèn, quạt khi cả lớp ra sân là việc làm tiết kiệm điện.','Để đèn, quạt chạy khi cả lớp ra sân là việc làm tiết kiệm điện.','Thiết bị không dùng thì nên tắt.'],
    ['Tiết kiệm điện góp phần giảm lượng than phải đốt ở nhà máy nhiệt điện.','Tiết kiệm điện làm tăng lượng than phải đốt ở nhà máy nhiệt điện.','Cần ít điện hơn thì đốt ít than hơn.'],
    ['Trồng cây quanh lớp học giúp phòng mát hơn, giảm thời gian dùng quạt.','Trồng cây quanh lớp học làm phòng nóng hơn.','Cây che bớt nắng.'],
    ['Mọi người đều cần có ý thức tiết kiệm năng lượng.','Chỉ người lớn mới cần tiết kiệm năng lượng.','Ai cũng sử dụng năng lượng hằng ngày.']]})]
});
TA(51,{
  t1:['TH',()=>({d:'Tiết kiệm năng lượng là việc làm cần thiết.',p:[
    ['Nêu hai lí do cần tiết kiệm năng lượng.',[['Tiết kiệm chi phí, hoặc bảo tồn các nguồn năng lượng không tái tạo',.25],['Góp phần giảm ô nhiễm môi trường',.25]]],
    ['Nêu hai việc em có thể làm ở nhà để tiết kiệm điện.',[['Nêu đúng việc thứ nhất, chẳng hạn tắt đèn khi ra khỏi phòng',.25],['Nêu đúng việc thứ hai, chẳng hạn dùng đèn LED thay đèn sợi đốt',.25]]]]})],
  t2:['VD',r=>{const n=r.pick([4,5,8]),t=r.pick([4,5]),A=+(.055*n*t*30).toFixed(1),B=A*2000;return{d:`Trong mỗi giờ, một đèn sợi đốt tiêu thụ 0,075 kWh, một đèn compact có độ sáng tương đương tiêu thụ 0,02 kWh. Một gia đình thay ${n} đèn sợi đốt bằng đèn compact, mỗi ngày thắp ${t} giờ. Giá mỗi kWh là 2 000 đồng.`,p:[
    ['Tính điện năng tiết kiệm được trong 30 ngày.',[[`Mỗi giờ tiết kiệm (0,075 − 0,02)·${n} = ${so(.055*n)} kWh`,.25],[`30 ngày: ${so(.055*n)}·${t}·30 = ${so(A)} kWh`,.25]]],
    ['Tính số tiền tiết kiệm được trong 30 ngày.',[[`${so(A)}·2 000 = ${so(B)} đồng`,.5]]]]}}]
});
}
