/* ================================================================
   Vật lí 7 (phần Vật lí của Khoa học tự nhiên 7): Chương VI Từ (Bài 18 – 20)
   Hình: hinhTNC, hinhST, hinhNCD ở ly-nen.js.
   ================================================================ */
LY_G=7;
{
/* ---------------- Bài 18. Nam châm ---------------- */
LT(18,'nc','NB','tính chất từ của nam châm',[
  ['Nam châm hút được các vật bằng sắt, thép, cobalt, nickel.','Nam châm hút được mọi vật bằng kim loại.','Nam châm không hút đồng, nhôm, vàng, bạc.'],
  ['Nam châm hút sắt mạnh nhất ở hai đầu cực.','Nam châm hút sắt mạnh nhất ở chính giữa thanh.','Hai đầu cực hút được nhiều mạt sắt nhất.'],
  ['Mỗi nam châm luôn có hai cực là cực Bắc và cực Nam.','Có nam châm chỉ có một cực Bắc.','Nam châm nào cũng có đủ hai cực.'],
  ['Kim nam châm đặt tự do luôn chỉ hướng Bắc – Nam.','Kim nam châm đặt tự do luôn chỉ hướng Đông – Tây.','Cực Bắc của kim chỉ hướng bắc, cực Nam chỉ hướng nam.'],
  ['Cực Bắc của nam châm kí hiệu là N, cực Nam kí hiệu là S.','Cực Bắc của nam châm kí hiệu là S, cực Nam kí hiệu là N.','N: North (bắc), S: South (nam).'],
  ['Nam châm vĩnh cửu là vật giữ được từ tính lâu dài.','Nam châm vĩnh cửu chỉ có từ tính khi có dòng điện chạy qua.','Chỉ có từ tính khi có dòng điện là nam châm điện.']]);
const TT=[
  ['Hai cực cùng tên của hai nam châm đẩy nhau.','Hai cực cùng tên của hai nam châm hút nhau.','Cùng tên đẩy nhau, khác tên hút nhau.'],
  ['Hai cực khác tên của hai nam châm hút nhau.','Hai cực khác tên của hai nam châm đẩy nhau.','Khác tên hút nhau, cùng tên đẩy nhau.'],
  ['Hai thanh kim loại luôn hút nhau dù đổi đầu thì có một thanh không phải là nam châm.','Hai thanh kim loại luôn hút nhau dù đổi đầu thì cả hai đều là nam châm.','Nếu cả hai là nam châm thì khi đổi đầu chúng sẽ đẩy nhau.'],
  ['Cưa đôi một thanh nam châm ta được hai nam châm, mỗi nam châm có hai cực.','Cưa đôi một thanh nam châm ta được một cực Bắc và một cực Nam tách rời nhau.','Không tách riêng được một cực của nam châm.'],
  ['Hai thanh nam châm đẩy nhau thì hai đầu gần nhau là hai cực cùng tên.','Hai thanh nam châm đẩy nhau thì hai đầu gần nhau là hai cực khác tên.','Khác tên thì hút nhau.'],
  ['Đưa cực Nam của thanh nam châm lại gần thì cực Bắc của kim nam châm bị hút.','Đưa cực Nam của thanh nam châm lại gần thì cực Bắc của kim nam châm bị đẩy.','Hai cực khác tên hút nhau.']];
LT(18,'tt','TH','tương tác giữa hai nam châm',TT);
HD(18,{
  hu:['NB','Nam châm hút được vật nào sau đây?','Đinh sắt.',['Dây đồng.','Thìa nhôm.','Thước nhựa.'],'Nam châm hút các vật liệu từ như sắt, thép, cobalt, nickel.'],
  ho:['NB','Để tự do, khi đã cân bằng, kim nam châm luôn chỉ theo hướng','Bắc – Nam.',['Đông – Tây.','Đông Bắc – Tây Nam.','bất kì.'],'Kim nam châm định hướng Bắc – Nam.'],
  gu:['TH','Muốn nhận biết một thanh thép có phải là nam châm không, cách làm nào đúng?','Đưa thanh thép lại gần vụn sắt xem có hút vụn sắt không.',['Cân thanh thép.','Nhúng thanh thép vào nước.','Đo chiều dài thanh thép.'],'Nam châm hút được vụn sắt.'],
  ch:['TH','Có hai thanh thép giống hệt nhau, luôn hút nhau dù đổi đầu thế nào. Kết luận nào đúng?','Một thanh là nam châm, thanh kia là thép thường.',['Cả hai thanh là nam châm.','Cả hai thanh đều là thép thường.','Không thanh nào có từ tính.'],'Hai nam châm khi đổi đầu sẽ có lúc đẩy nhau.'],
  mau:['NB','Theo quy ước thường dùng, cực Bắc của thanh nam châm được sơn màu','đỏ.',['xanh.','vàng.','trắng.'],'Cực Bắc (N) thường sơn đỏ, cực Nam (S) thường sơn xanh.'],
  tac:['TH','Trộn lẫn vụn đồng và vụn sắt. Cách đơn giản để tách vụn sắt ra là','dùng nam châm hút vụn sắt.',['nhặt bằng tay từng vụn.','thổi mạnh vào hỗn hợp.','đổ hỗn hợp vào nước.'],'Nam châm hút sắt mà không hút đồng.'],
  la:['TH','Vật nào sau đây có bộ phận là nam châm?','La bàn.',['Kính lúp.','Thước nhựa.','Bút chì.'],'Kim la bàn là kim nam châm.']
});
const HUT=[['đinh sắt',1],['kẹp giấy bằng thép',1],['đồng xu nickel',1],['lõi cobalt',1],['kéo thép',1],['dây đồng',0],['lá nhôm',0],['thước gỗ',0],['cốc nhựa',0],['nhẫn vàng',0],['cục tẩy',0]];
const cu=(a,b)=>a===b?'đẩy nhau':'hút nhau';
NX(18,{
  hut:['NB',r=>{const y=r.int(0,1),a=r.pick(HUT.filter(x=>x[1]===y)),W=r.shuffle(HUT.filter(x=>x[1]!==y)).slice(0,3);return{q:`Vật nào sau đây ${y?'bị nam châm hút':'<b>không</b> bị nam châm hút'}?`,a:hoa1(a[0])+'.',w:W.map(x=>hoa1(x[0])+'.'),s:`Nam châm hút sắt, thép, cobalt, nickel; không hút đồng, nhôm, vàng, gỗ, nhựa, cao su.`}}],
  ha:['TH',r=>{const a=r.pick([['N','S'],['S','N']]),b=r.pick([['N','S'],['S','N']]),k=cu(a[1],b[0]);return{q:`Hai thanh nam châm đặt gần nhau như hình vẽ. Chúng tương tác với nhau thế nào?${hinhTNC([a,b])}`,a:hoa1(k)+'.',w:[hoa1(k==='hút nhau'?'đẩy nhau':'hút nhau')+'.','Không hút cũng không đẩy nhau.','Lúc hút, lúc đẩy nhau.'],s:`Hai đầu gần nhau là cực ${a[1]} và cực ${b[0]}, ${a[1]===b[0]?'cùng tên nên đẩy nhau':'khác tên nên hút nhau'}.`}}],
  ten:['VD',r=>{const a=r.pick([['N','S'],['S','N']]),h=r.chance(.5),x=h?(a[1]==='N'?'S':'N'):a[1],t=c=>c==='N'?'cực Bắc':'cực Nam';return{q:`Hai thanh nam châm trong hình vẽ ${h?'hút':'đẩy'} nhau. Đầu A và đầu B lần lượt là${hinhTNC([a,['A','B']])}`,a:`${t(x)} và ${t(x==='N'?'S':'N')}.`,w:[`${t(x==='N'?'S':'N')} và ${t(x)}.`,'cực Bắc và cực Bắc.','cực Nam và cực Nam.'],s:`Đầu A ${h?'bị hút nên khác tên':'bị đẩy nên cùng tên'} với cực ${a[1]} ở cạnh nó: A là ${t(x)}, B là ${t(x==='N'?'S':'N')}.`}}]
});
const demHut=r=>{const n=r.int(1,4),L=r.shuffle(r.shuffle(HUT.filter(x=>x[1])).slice(0,n).concat(r.shuffle(HUT.filter(x=>!x[1])).slice(0,6-n)));return{n,L}};
BT(18,{
  dh:['NB',r=>{const {n,L}=demHut(r);return{d:`Cho các vật: ${L.map(x=>x[0]).join('; ')}.`,h:'số vật bị nam châm hút',a:n,u:'vật',w:[],s:`Các vật bị hút: ${L.filter(x=>x[1]).map(x=>x[0]).join(', ')}.`}},'tln'],
  cua:['TH',r=>{const n=r.int(2,8);return{d:`Cưa một thanh nam châm thẳng thành ${n} đoạn.`,h:'tổng số cực từ của các đoạn nam châm thu được',a:2*n,u:'cực',w:[2,n,n+1],s:`Mỗi đoạn là một nam châm có 2 cực: 2·${n} = ${2*n} cực.`}}],
  ghi:['TH',r=>{const a=r.int(8,20),b=r.int(1,4);return{d:`Đưa một thanh nam châm vào hộp ghim giấy bằng thép. Mỗi đầu cực hút được ${a} chiếc ghim, phần giữa thanh hút được ${b} chiếc.`,h:'tổng số ghim nam châm hút được',a:2*a+b,u:'chiếc',w:[a+b,2*a,a+2*b],s:`2·${a} + ${b} = ${2*a+b} chiếc.`}}],
  ta:['VD',r=>{const m=r.pick([200,250,300,400,500]),x=r.pick([80,90,120,150]);return{d:`Trộn vụn sắt và vụn nhôm được ${m} g hỗn hợp. Dùng nam châm hút hết vụn sắt thì phần còn lại nặng ${x} g.`,h:'khối lượng vụn sắt trong hỗn hợp',a:m-x,u:'g',w:[x,m+x,m],s:`Nam châm chỉ hút sắt: ${m} − ${x} = ${m-x} g.`}}]
});
DEM(18,'dem1','TH','tương tác giữa hai nam châm',TT);
DEM(18,'dem2','NB','nam châm',[
  ['Nam châm hút được sắt.','Nam châm hút được đồng.','đồng không phải vật liệu từ.'],
  ['Nam châm có hai cực.','Nam châm chỉ có một cực.','nam châm nào cũng có hai cực.'],
  ['Hai đầu nam châm hút sắt mạnh hơn phần giữa.','Phần giữa nam châm hút sắt mạnh hơn hai đầu.','từ tính mạnh nhất ở hai đầu cực.'],
  ['Kim la bàn là một nam châm nhỏ.','Kim la bàn làm bằng gỗ.','kim la bàn là kim nam châm.'],
  ['Kí hiệu N chỉ cực Bắc.','Kí hiệu N chỉ cực Nam.','cực Nam kí hiệu là S.']]);
DB(18,{
  d1:['TH',r=>{const a=r.pick([['N','S'],['S','N']]),b=r.pick([['N','S'],['S','N']]),h=a[1]!==b[0];return{d:`Hai thanh nam châm 1 (bên trái) và 2 (bên phải) đặt gần nhau như hình vẽ.${hinhTNC([a,b])}`,i:[
    [`Hai thanh nam châm ${h?'hút':'đẩy'} nhau.`,`Hai thanh nam châm ${h?'đẩy':'hút'} nhau.`,`Hai đầu gần nhau là ${a[1]} và ${b[0]}, ${h?'khác tên nên hút nhau':'cùng tên nên đẩy nhau'}.`],
    [`Nếu đảo đầu thanh nam châm 2 thì hai thanh ${h?'đẩy':'hút'} nhau.`,`Nếu đảo đầu thanh nam châm 2 thì hai thanh vẫn ${h?'hút':'đẩy'} nhau.`,'Đảo đầu một thanh thì đổi từ hút sang đẩy hoặc ngược lại.'],
    ['Nếu thay thanh nam châm 2 bằng thanh sắt thì thanh nam châm 1 hút thanh sắt.','Nếu thay thanh nam châm 2 bằng thanh sắt thì thanh nam châm 1 đẩy thanh sắt.','Nam châm luôn hút sắt.'],
    ['Đầu ghi chữ S là cực Nam.','Đầu ghi chữ S là cực Bắc.','S: South (nam).']]}}],
  d2:['VD',()=>({d:'Có ba thanh kim loại giống hệt nhau X, Y, Z. Khi thử, một đầu của X đẩy một đầu của Y; thanh Z bị cả hai đầu của X hút.',i:[
    ['Thanh X và thanh Y đều là nam châm.','Thanh X và thanh Y đều không phải nam châm.','Hai vật chỉ đẩy nhau khi cả hai là nam châm.'],
    ['Thanh Z không phải là nam châm.','Thanh Z là nam châm.','Nếu Z là nam châm thì sẽ có đầu của X đẩy nó.'],
    ['Thanh Z được làm bằng vật liệu từ như sắt, thép.','Thanh Z được làm bằng đồng.','Nam châm không hút đồng.'],
    ['Thanh Y cũng hút được thanh Z.','Thanh Y đẩy thanh Z.','Y là nam châm nên hút sắt, thép.']]})]
});
TA(18,{
  t1:['TH',()=>({d:'Một thanh nam châm thẳng bị mất màu sơn và mất chữ ở hai đầu.',p:[
    ['Nêu cách xác định cực của thanh nam châm khi có một sợi dây chỉ.',[['Treo thanh nam châm nằm ngang bằng sợi chỉ ở chính giữa, để tự do cho đến khi đứng yên',.25],['Đầu chỉ hướng bắc là cực Bắc, đầu chỉ hướng nam là cực Nam',.25]]],
    ['Nêu một cách khác khi có thêm một nam châm đã biết rõ cực.',[['Đưa cực Bắc của nam châm đã biết lại gần một đầu của thanh',.25],['Nếu đẩy nhau thì đầu đó là cực Bắc, nếu hút nhau thì đầu đó là cực Nam',.25]]]]})],
  t2:['VD',()=>({d:'Có một thanh thép và một thanh nam châm giống hệt nhau về hình dạng, màu sắc. Không được dùng thêm vật nào khác.',p:[
    ['Đưa một đầu của thanh 1 lần lượt chạm vào đầu và phần giữa của thanh 2. Nếu thanh 1 là nam châm thì hiện tượng thế nào?',[['Đầu của thanh 1 hút thanh 2 ở mọi chỗ',.25],['Lực hút ở đầu và ở phần giữa thanh 2 gần như nhau, vì thanh 2 là thép',.25]]],
    ['Nếu thanh 1 là thép thì hiện tượng thế nào? Giải thích.',[['Hút mạnh ở đầu, hút rất yếu ở phần giữa thanh 2',.25],['Vì thanh 2 là nam châm, từ tính mạnh ở hai đầu và yếu ở giữa',.25]]]]})],
  t3:['VDC',()=>({d:'Hai nam châm hình vành khăn được lồng vào một cọc nhựa thẳng đứng, nam châm phía trên lơ lửng cách nam châm phía dưới một khoảng.',p:[
    ['Vì sao nam châm phía trên lơ lửng được?',[['Hai mặt đối diện là hai cực cùng tên nên đẩy nhau',.25],['Lực đẩy này cân bằng với trọng lượng của nam châm phía trên',.25]]],
    ['Nếu lật ngược nam châm phía trên rồi lồng lại thì hiện tượng thế nào? Vì sao?',[['Nam châm phía trên bị hút xuống, dính vào nam châm phía dưới',.25],['Hai mặt đối diện lúc này là hai cực khác tên nên hút nhau',.25]]]]})]
});

/* ---------------- Bài 19. Từ trường ---------------- */
LT(19,'tr','NB','từ trường',[
  ['Từ trường tồn tại xung quanh nam châm và xung quanh dây dẫn có dòng điện.','Từ trường chỉ tồn tại bên trong nam châm.','Kim nam châm đặt gần nam châm hoặc gần dòng điện đều bị lệch.'],
  ['Có thể nhận biết từ trường bằng kim nam châm.','Có thể nhận biết từ trường bằng nhiệt kế.','Ở nơi có từ trường, kim nam châm bị tác dụng lực từ.'],
  ['Từ trường tác dụng lực từ lên vật liệu từ đặt trong nó.','Từ trường tác dụng lực từ lên thanh gỗ đặt trong nó.','Gỗ không phải vật liệu từ.'],
  ['Trái Đất có từ trường.','Trái Đất không có từ trường.','Kim la bàn luôn định hướng Bắc – Nam nhờ từ trường của Trái Đất.'],
  ['Hình ảnh các đường mạt sắt sắp xếp quanh nam châm gọi là từ phổ.','Hình ảnh các đường mạt sắt sắp xếp quanh nam châm gọi là la bàn.','Từ phổ cho ta hình ảnh trực quan về từ trường.'],
  ['Chỗ nào mạt sắt dày thì từ trường mạnh.','Chỗ nào mạt sắt dày thì từ trường yếu.','Mạt sắt tập trung nhiều ở nơi từ trường mạnh, như gần hai cực.']]);
const DS_=[
  ['Bên ngoài thanh nam châm, đường sức từ đi ra từ cực Bắc, đi vào cực Nam.','Bên ngoài thanh nam châm, đường sức từ đi ra từ cực Nam, đi vào cực Bắc.','Quy ước chiều đường sức từ: ra Bắc, vào Nam.'],
  ['Đường sức từ càng dày thì từ trường càng mạnh.','Đường sức từ càng dày thì từ trường càng yếu.','Độ dày thưa của đường sức từ cho biết độ mạnh yếu của từ trường.'],
  ['Kim nam châm đặt trên đường sức từ có trục nằm dọc theo đường sức tại điểm đó.','Kim nam châm đặt trên đường sức từ luôn nằm vuông góc với đường sức.','Kim nam châm định hướng theo đường sức từ.'],
  ['Quanh dây dẫn có dòng điện chạy qua có từ trường.','Quanh dây dẫn có dòng điện chạy qua không có từ trường.','Thí nghiệm của Oersted cho thấy kim nam châm gần dây có dòng điện bị lệch.'],
  ['Cực Bắc địa từ và cực Bắc địa lí không trùng nhau.','Cực Bắc địa từ trùng khít với cực Bắc địa lí.','Hai cực này lệch nhau một khoảng.'],
  ['Khi dùng la bàn cần để xa nam châm và các vật bằng sắt.','Khi dùng la bàn nên đặt sát nam châm để kim chỉ đúng hơn.','Nam châm, vật bằng sắt ở gần làm kim la bàn chỉ sai.']];
LT(19,'ds','TH','đường sức từ, từ trường Trái Đất và la bàn',DS_);
HD(19,{
  nb:['NB','Dụng cụ nào dùng để nhận biết từ trường?','Kim nam châm.',['Nhiệt kế.','Lực kế.','Đồng hồ bấm giây.'],'Kim nam châm lệch khỏi hướng Bắc – Nam khi có từ trường khác ở gần.'],
  oe:['TH','Trong thí nghiệm của Oersted, khi đóng mạch cho dòng điện chạy qua dây dẫn đặt gần kim nam châm thì','kim nam châm lệch khỏi hướng ban đầu.',['kim nam châm nóng chảy.','dây dẫn hút mạt đồng.','không có hiện tượng gì.'],'Xung quanh dòng điện có từ trường, tác dụng lực từ lên kim nam châm.'],
  ra:['NB','Theo quy ước, ở bên ngoài thanh nam châm, đường sức từ có chiều','đi ra từ cực Bắc, đi vào cực Nam.',['đi ra từ cực Nam, đi vào cực Bắc.','đi ra từ cả hai cực.','đi vào cả hai cực.'],'Ra Bắc, vào Nam.'],
  ph:['NB','Từ phổ là','hình ảnh các đường mạt sắt sắp xếp xung quanh nam châm.',['lực hút của nam châm.','hai cực của nam châm.','màu sơn của nam châm.'],'Rắc mạt sắt lên tấm nhựa đặt trên nam châm rồi gõ nhẹ sẽ thu được từ phổ.'],
  la:['TH','Kim la bàn luôn chỉ hướng Bắc – Nam vì','Trái Đất có từ trường.',['Mặt Trời có ánh sáng.','la bàn có mặt kính.','kim la bàn rất nhẹ.'],'Từ trường Trái Đất tác dụng lực từ lên kim nam châm.'],
  dl:['TH','Khi dùng la bàn, việc làm nào sau đây <b>không</b> đúng?','Đặt la bàn cạnh điện thoại, nam châm.',['Đặt la bàn nằm ngang.','Đợi kim la bàn đứng yên rồi mới đọc.','Xoay la bàn để đầu kim chỉ bắc trùng với chữ N.'],'Nam châm, thiết bị điện ở gần làm kim la bàn chỉ sai hướng.'],
  mn:['TH','Quan sát từ phổ của thanh nam châm thẳng, nơi có từ trường mạnh nhất là','gần hai cực, chỗ mạt sắt dày nhất.',['chính giữa thanh.','ở rất xa thanh nam châm.','chỗ không có mạt sắt.'],'Mạt sắt càng dày thì từ trường càng mạnh.']
});
const HG=[['bắc','N',0],['đông bắc','NE',45],['đông','E',90],['đông nam','SE',135],['nam','S',180],['tây nam','SW',225],['tây','W',270],['tây bắc','NW',315]];
NX(19,{
  cuc:['TH',r=>{const p=r.int(0,1);return{q:`Hình vẽ là các đường sức từ của một thanh nam châm. Hai đầu A và B lần lượt là cực gì?${hinhST('A','B',p)}`,a:p?'Cực Nam và cực Bắc.':'Cực Bắc và cực Nam.',w:[p?'Cực Bắc và cực Nam.':'Cực Nam và cực Bắc.','Cực Bắc và cực Bắc.','Cực Nam và cực Nam.'],s:`Đường sức từ đi ra từ đầu ${p?'B':'A'} nên ${p?'B':'A'} là cực Bắc, đi vào đầu ${p?'A':'B'} nên ${p?'A':'B'} là cực Nam.`}}],
  kh:['NB',r=>{const x=r.pick(HG);return{q:`Trên la bàn, kí hiệu ${x[1]} chỉ hướng nào?`,a:`Hướng ${x[0]}.`,w:r.shuffle(HG.filter(y=>y!==x)).slice(0,3).map(y=>`Hướng ${y[0]}.`),s:'N: bắc; E: đông; S: nam; W: tây; hai chữ ghép chỉ hướng nằm giữa, ví dụ NE là đông bắc.'}}],
  man:['TH',r=>{const P=r.shuffle([[206,68,2],[150,18,0],[262,120,0]]),n=['P','Q','R'],k=P.findIndex(x=>x[2]);return{q:`Hình vẽ là các đường sức từ của một thanh nam châm và ba điểm P, Q, R. Từ trường mạnh nhất ở điểm nào?${hinhST('N','S',0,{diem:P.map((x,i)=>[x[0],x[1],n[i]])})}`,a:`Điểm ${n[k]}.`,w:n.filter((_,i)=>i!==k).map(x=>`Điểm ${x}.`).concat('Ba điểm có từ trường mạnh như nhau.'),s:`Điểm ${n[k]} ở sát cực của nam châm, nơi đường sức từ dày nhất.`}}]
});
BT(19,{
  gc:['TH',r=>{const a=r.pick(HG),b=r.pick(HG.filter(y=>{const d=Math.abs(y[2]-a[2]);return y!==a&&d!==0})),d0=Math.abs(a[2]-b[2]),d=Math.min(d0,360-d0);return{d:`Trên mặt la bàn, hai hướng liền nhau trong các hướng N, NE, E, SE, S, SW, W, NW lệch nhau 45°.`,h:`góc nhỏ nhất tạo bởi hướng ${a[0]} (${a[1]}) và hướng ${b[0]} (${b[1]})`,a:d,u:'°',w:[45,90,135,180],s:`Từ ${a[1]} đến ${b[1]} có ${d/45} khoảng 45°: ${d/45}·45° = ${d}°.`}}],
  tsl:['VD',r=>{const a=r.pick([5,6,8,10]),n=r.pick([2,3,4]);return{d:`Trên hình vẽ đường sức từ của một nam châm, ở vùng X có ${a*n} đường sức đi qua một ô vuông, ở vùng Y có ${a} đường sức đi qua một ô vuông bằng ô đó. Vùng nào có số đường sức qua một ô nhiều gấp bao nhiêu lần thì từ trường mạnh gấp bấy nhiêu lần.`,h:'số lần từ trường ở vùng X mạnh hơn từ trường ở vùng Y',a:n,u:'lần',w:[a*n,a,a*n-a],s:`${a*n}/${a} = ${n} lần.`}}],
  hd:['VDC',r=>{const s=r.pick([[300,400,500],[600,800,1000],[30,40,50],[60,80,100],[90,120,150]]);return{d:`Dùng la bàn định hướng, một bạn đi thẳng ${s[0]} m về hướng đông rồi đi thẳng ${s[1]} m về hướng bắc. Biết tam giác vuông có hai cạnh góc vuông ${s[0]} m và ${s[1]} m thì cạnh dài nhất là ${s[2]} m.`,h:'quãng đường bạn đó đi thêm so với đi thẳng từ điểm đầu đến điểm cuối',a:s[0]+s[1]-s[2],u:'m',w:[s[2],s[0]+s[1],s[1]-s[0]===s[0]+s[1]-s[2]?s[0]:s[1]-s[0]],s:`${s[0]} + ${s[1]} − ${s[2]} = ${s[0]+s[1]-s[2]} m.`}}]
});
DEM(19,'dem1','TH','đường sức từ, từ trường Trái Đất và la bàn',DS_);
DEM(19,'dem2','NB','từ trường',[
  ['Xung quanh nam châm có từ trường.','Xung quanh thanh gỗ có từ trường.','gỗ không tạo ra từ trường.'],
  ['Xung quanh dòng điện có từ trường.','Xung quanh dòng điện không có từ trường.','thí nghiệm Oersted cho thấy có từ trường.'],
  ['Xung quanh Trái Đất có từ trường.','Xung quanh Trái Đất không có từ trường.','kim la bàn định hướng được nhờ từ trường Trái Đất.'],
  ['Có thể dùng mạt sắt để quan sát từ phổ.','Có thể dùng mạt gỗ để quan sát từ phổ.','mạt gỗ không bị từ trường tác dụng.'],
  ['Kim nam châm dùng để nhận biết từ trường.','Đồng hồ bấm giây dùng để nhận biết từ trường.','đồng hồ bấm giây dùng để đo thời gian.']]);
DB(19,{
  d1:['TH',r=>{const p=r.int(0,1);return{d:`Hình vẽ là các đường sức từ của một thanh nam châm có hai đầu A, B.${hinhST('A','B',p)}`,i:[
    [`Đầu ${p?'B':'A'} là cực Bắc.`,`Đầu ${p?'A':'B'} là cực Bắc.`,'Đường sức từ đi ra từ cực Bắc.'],
    ['Từ trường ở sát hai đầu mạnh hơn ở xa nam châm.','Từ trường ở xa nam châm mạnh hơn ở sát hai đầu.','Gần hai đầu các đường sức từ dày hơn.'],
    ['Đặt kim nam châm nhỏ vào vùng này, kim bị tác dụng lực từ.','Đặt kim nam châm nhỏ vào vùng này, kim không bị tác dụng lực nào của nam châm.','Từ trường tác dụng lực từ lên kim nam châm.'],
    [`Đưa cực Nam của một nam châm khác lại gần đầu ${p?'B':'A'} thì chúng hút nhau.`,`Đưa cực Nam của một nam châm khác lại gần đầu ${p?'B':'A'} thì chúng đẩy nhau.`,`Đầu ${p?'B':'A'} là cực Bắc, khác tên với cực Nam nên hút nhau.`]]}}],
  tn1:['VD',()=>({d:'Đặt một dây dẫn thẳng song song và ở phía trên một kim nam châm đang đứng yên, dây nối với pin và công tắc.',i:[
    ['Khi chưa đóng công tắc, kim nam châm chỉ hướng Bắc – Nam.','Khi chưa đóng công tắc, kim nam châm chỉ hướng Đông – Tây.','Kim nam châm chịu tác dụng của từ trường Trái Đất.'],
    ['Khi đóng công tắc, kim nam châm bị lệch đi.','Khi đóng công tắc, kim nam châm vẫn giữ nguyên hướng.','Dòng điện tạo ra từ trường.'],
    ['Khi ngắt công tắc, kim nam châm trở về hướng ban đầu.','Khi ngắt công tắc, kim nam châm vẫn lệch như cũ.','Không còn dòng điện thì từ trường của dòng điện mất.'],
    ['Thí nghiệm chứng tỏ xung quanh dòng điện có từ trường.','Thí nghiệm chứng tỏ dây dẫn là nam châm vĩnh cửu.','Dây chỉ có từ trường khi có dòng điện chạy qua.']]})],
  d2:['VD',()=>({d:'Một nhóm học sinh dùng la bàn để xác định hướng cửa lớp học.',i:[
    ['Cần đặt la bàn nằm ngang và đợi kim đứng yên.','Có thể đọc ngay khi kim còn đang quay.','Kim đứng yên thì mới chỉ đúng hướng Bắc – Nam.'],
    ['Cần để la bàn xa bàn ghế bằng sắt và nam châm.','Đặt la bàn trên mặt bàn sắt cho chắc chắn.','Vật bằng sắt ở gần làm kim la bàn chỉ sai.'],
    ['Nếu cửa lớp ở phía chữ E thì cửa lớp ở hướng đông.','Nếu cửa lớp ở phía chữ E thì cửa lớp ở hướng tây.','E: East (đông), W: West (tây).'],
    ['La bàn hoạt động được nhờ từ trường của Trái Đất.','La bàn hoạt động được nhờ ánh sáng Mặt Trời.','Kim la bàn là kim nam châm, chịu tác dụng của từ trường Trái Đất.']]})]
});
TA(19,{
  t1:['TH',()=>({d:'Cho một thanh nam châm thẳng, một tấm nhựa trong và một ít mạt sắt.',p:[
    ['Nêu cách làm để quan sát được từ phổ của thanh nam châm.',[['Rắc đều mạt sắt lên tấm nhựa rồi đặt tấm nhựa lên trên nam châm',.25],['Gõ nhẹ tấm nhựa, quan sát các đường mạt sắt',.25]]],
    ['Dựa vào từ phổ, cho biết từ trường mạnh nhất ở đâu. Vì sao biết?',[['Mạnh nhất ở gần hai cực',.25],['Vì ở đó mạt sắt dày nhất',.25]]]]})],
  t2:['VD',()=>({d:'Có một kim nam châm đặt trên mũi nhọn và một đoạn dây dẫn nối với pin.',p:[
    ['Nêu cách kiểm tra trong dây dẫn có dòng điện hay không.',[['Đưa đoạn dây lại gần, song song với kim nam châm đang đứng yên',.25],['Nếu kim nam châm lệch khỏi hướng Bắc – Nam thì trong dây có dòng điện',.25]]],
    ['Vì sao làm được như vậy?',[['Xung quanh dòng điện có từ trường',.25],['Từ trường tác dụng lực từ làm kim nam châm lệch',.25]]]]})],
  t3:['VDC',()=>({d:'Một bạn đi trong rừng dùng la bàn. Bạn cầm la bàn sát chiếc dao thép và thấy kim chỉ một hướng, đưa ra xa dao thì kim chỉ hướng khác.',p:[
    ['Nên tin kết quả nào? Vì sao?',[['Tin kết quả khi để la bàn xa con dao',.25],['Dao thép là vật liệu từ, làm kim la bàn bị hút lệch khỏi hướng Bắc – Nam',.25]]],
    ['Bạn muốn đi về hướng tây. Nêu cách dùng la bàn để xác định hướng đó.',[['Đặt la bàn nằm ngang, xoay sao cho đầu kim chỉ bắc trùng với chữ N',.25],['Đi theo hướng chữ W trên mặt la bàn',.25]]]]})]
});

/* ---------------- Bài 20. Chế tạo nam châm điện đơn giản ---------------- */
const NCD=[
  ['Nam châm điện gồm ống dây dẫn có lõi sắt non và nguồn điện.','Nam châm điện gồm một thanh nam châm vĩnh cửu và nguồn điện.','Nam châm điện không cần nam châm vĩnh cửu.'],
  ['Khi ngắt dòng điện, nam châm điện mất từ tính.','Khi ngắt dòng điện, nam châm điện hút sắt mạnh hơn.','Từ trường của nam châm điện chỉ có khi có dòng điện.'],
  ['Tăng số pin (dòng điện mạnh hơn) thì nam châm điện hút sắt mạnh hơn.','Tăng số pin (dòng điện mạnh hơn) thì nam châm điện hút sắt yếu hơn.','Dòng điện càng mạnh thì từ trường càng mạnh.'],
  ['Đổi cực của nguồn điện thì hai cực từ của nam châm điện đổi chỗ cho nhau.','Đổi cực của nguồn điện thì hai cực từ của nam châm điện giữ nguyên.','Dòng điện đổi chiều thì từ trường đổi chiều.'],
  ['Lõi sắt non làm từ trường của ống dây mạnh lên nhiều.','Lõi sắt non làm từ trường của ống dây yếu đi.','Vì vậy nam châm điện thường có lõi sắt non.'],
  ['Cần cẩu dọn phế liệu sắt thường dùng nam châm điện.','Cần cẩu dọn phế liệu sắt không thể dùng nam châm điện.','Nam châm điện hút được sắt khi có dòng điện và thả ra khi ngắt điện.']];
LT(20,'nd','NB','nam châm điện',NCD);
LT(20,'ss','TH','nam châm điện và nam châm vĩnh cửu',[
  ['Có thể thay đổi lực hút của nam châm điện bằng cách thay đổi dòng điện.','Không thể thay đổi lực hút của nam châm điện.','Tăng hoặc giảm dòng điện thì lực hút thay đổi.'],
  ['Nam châm vĩnh cửu có từ tính mà không cần dòng điện.','Nam châm vĩnh cửu chỉ có từ tính khi có dòng điện.','Đó là đặc điểm của nam châm điện.'],
  ['Nam châm điện có thể bật, tắt từ tính dễ dàng bằng công tắc.','Nam châm vĩnh cửu có thể bật, tắt từ tính bằng công tắc.','Chỉ nam châm điện mới điều khiển được bằng dòng điện.'],
  ['Cả nam châm điện và nam châm vĩnh cửu đều có hai cực.','Nam châm điện chỉ có một cực.','Hai đầu ống dây có dòng điện là hai cực từ.'],
  ['Muốn đổi cực của nam châm điện chỉ cần đổi chiều dòng điện.','Muốn đổi cực của nam châm điện phải thay lõi sắt.','Đổi chiều dòng điện thì cực từ đổi.'],
  ['Chuông điện có bộ phận là nam châm điện.','Chuông điện hoạt động mà không cần nam châm điện.','Nam châm điện hút, nhả làm búa gõ vào chuông.']]);
HD(20,{
  ct:['NB','Bộ phận chính của nam châm điện đơn giản là','ống dây dẫn quấn quanh lõi sắt non.',['thanh nam châm vĩnh cửu.','lõi gỗ quấn chỉ.','kim la bàn.'],'Khi có dòng điện chạy qua, ống dây có lõi sắt trở thành nam châm.'],
  ng:['NB','Khi ngắt dòng điện qua nam châm điện đang hút các kẹp giấy thì','các kẹp giấy rơi ra.',['các kẹp giấy bị hút chặt hơn.','các kẹp giấy bị đẩy bắn lên.','không có gì thay đổi.'],'Không có dòng điện thì lõi sắt non mất từ tính.'],
  ta:['TH','Muốn nam châm điện hút mạnh hơn, có thể','tăng số pin của nguồn điện.',['giảm số pin của nguồn điện.','thay lõi sắt bằng lõi gỗ.','ngắt công tắc.'],'Dòng điện mạnh hơn thì từ trường mạnh hơn.'],
  do:['TH','Khi đổi hai cực của nguồn điện nối với ống dây, kim nam châm đặt gần đầu ống dây','quay ngược lại, chỉ hướng ngược với lúc trước.',['đứng yên như cũ.','rơi khỏi giá đỡ.','mất từ tính.'],'Dòng điện đổi chiều thì cực từ của ống dây đổi.'],
  ld:['TH','Vì sao cần cẩu dọn rác sắt dùng nam châm điện mà không dùng nam châm vĩnh cửu?','Vì có thể ngắt điện để thả sắt xuống đúng chỗ.',['Vì nam châm vĩnh cửu không hút được sắt.','Vì nam châm điện không cần nguồn điện.','Vì nam châm điện nhẹ hơn không khí.'],'Nam châm điện mất từ tính khi ngắt điện.'],
  li:['TH','Lõi của nam châm điện được làm bằng sắt non vì khi ngắt điện, sắt non','mất từ tính ngay.',['giữ từ tính rất lâu.','trở thành nam châm vĩnh cửu.','phát ra ánh sáng.'],'Nhờ vậy có thể điều khiển nam châm điện bằng công tắc.'],
  ap:['NB','Thiết bị nào sau đây có dùng nam châm điện?','Chuông điện.',['Kính lúp.','Bóng đèn sợi đốt.','Nhiệt kế thuỷ ngân.'],'Chuông điện, cần cẩu từ, khoá từ đều dùng nam châm điện.']
});
const BPH=['Ống dây','Lõi sắt','Nguồn điện','Công tắc'];
const BPIN=[[2,1],[4,1],[5,1],[6,1],[8,1]];
NX(20,{
  bph:['NB',r=>{const k=r.int(1,4);return{q:`Hình vẽ mô tả một nam châm điện đơn giản. Bộ phận số ${k} là gì?${hinhNCD(1)}`,a:BPH[k-1]+'.',w:BPH.filter((_,i)=>i!==k-1).map(x=>x+'.'),s:'(1) ống dây; (2) lõi sắt; (3) nguồn điện; (4) công tắc.'}}],
  tv:['TH',r=>{const T=[['tăng số pin','hút được nhiều kẹp giấy hơn'],['ngắt công tắc','không hút được kẹp giấy'],['bớt số pin','hút được ít kẹp giấy hơn'],['đổi cực của pin','vẫn hút được kẹp giấy nhưng hai cực từ đổi chỗ']],x=r.pick(T);return{q:`Một nam châm điện đơn giản đang hút các kẹp giấy bằng thép. Nếu ${x[0]} thì nam châm điện sẽ`,a:x[1]+'.',w:T.filter(y=>y!==x).map(y=>y[1]+'.'),s:({0:'Dòng điện mạnh hơn thì lực hút mạnh hơn.',1:'Không có dòng điện thì nam châm điện mất từ tính.',2:'Dòng điện yếu hơn thì lực hút yếu hơn.',3:'Đổi chiều dòng điện chỉ làm đổi cực từ, nam châm vẫn hút thép.'})[T.indexOf(x)]}}]
});
BT(20,{
  tb:['NB',r=>{const m=r.int(8,20),e=r.int(1,3),L=r.shuffle([m-e,m,m+e]);return{d:`Dùng nam châm điện hút kẹp giấy ba lần, số kẹp giấy hút được lần lượt là ${L.join('; ')}.`,h:'số kẹp giấy trung bình hút được trong mỗi lần',a:m,u:'chiếc',w:[3*m,m+e+1,m/2],s:`(${L.join(' + ')})/3 = ${m} chiếc.`}}],
  pin:['TH',r=>{const a=r.int(4,9),b=a+r.int(3,8),c=b+r.int(3,7);return{d:`Khi dùng 1 pin, 2 pin, 3 pin, một nam châm điện hút được lần lượt ${a}, ${b}, ${c} chiếc ghim thép.`,h:'số ghim hút được thêm khi tăng từ 1 pin lên 3 pin',a:c-a,u:'chiếc',w:[c-b,b-a,c+a],s:`${c} − ${a} = ${c-a} chiếc.`}}],
  lan:['VD',r=>{const a=r.pick([4,5,6,8]),n=r.pick([2,2.5,3,4]);return{d:`Khi dùng 1 pin, nam châm điện hút được ${a} chiếc ghim thép; khi dùng 3 pin, nam châm điện hút được ${so(a*n)} chiếc.`,h:'số lần tăng của số ghim hút được khi dùng 3 pin so với khi dùng 1 pin',a:n,u:'lần',w:[a*n,a*n-a,a],s:`${so(a*n)}/${a} = ${so(n)} lần.`}}],
  cau:['VDC',r=>{const m=r.pick([200,250,400,500]),n=r.pick([8,10,12,20]),t=r.pick([2,3]);return{d:`Một cần cẩu dùng nam châm điện, mỗi lượt nâng được ${m} kg sắt vụn và mất ${t} phút.`,h:`thời gian để cần cẩu chuyển hết ${so(m*n/1000)} tấn sắt vụn`,a:n*t,u:'phút',w:[n,n+t,n*t/2],s:`Số lượt: ${so(m*n)}/${m} = ${n}; thời gian: ${n}·${t} = ${n*t} phút.`}}],
  day:['TH',r=>{const d=r.pick([.1,.12,.15,.2]),n=r.pick([50,100,150]);return{d:`Quấn dây đồng thành ${n} vòng quanh một chiếc đinh sắt, mỗi vòng dài ${so(d*10)} cm.`,h:'chiều dài đoạn dây đồng đã quấn',a:d*10*n/100,u:'m',w:[d*10*n,d*n,n/(d*10)],s:`${n}·${so(d*10)} = ${so(d*10*n)} cm = ${so(d*10*n/100)} m.`}}]
});
DEM(20,'dem1','TH','nam châm điện',NCD);
DB(20,{
  tn1:['TH',()=>({d:`Một học sinh quấn dây đồng có vỏ cách điện quanh một đinh sắt non rồi nối với pin và công tắc như hình vẽ, sau đó đưa đầu đinh lại gần các kẹp giấy bằng thép.${hinhNCD(1)}`,i:[
    ['Khi đóng công tắc, đinh sắt hút được kẹp giấy.','Khi đóng công tắc, đinh sắt đẩy kẹp giấy ra xa.','Đinh sắt trong ống dây có dòng điện trở thành nam châm.'],
    ['Khi ngắt công tắc, các kẹp giấy rơi ra.','Khi ngắt công tắc, các kẹp giấy vẫn bị hút chặt.','Sắt non mất từ tính khi không có dòng điện.'],
    ['Dùng thêm pin thì hút được nhiều kẹp giấy hơn.','Dùng thêm pin thì hút được ít kẹp giấy hơn.','Dòng điện mạnh hơn thì từ trường mạnh hơn.'],
    ['Thay đinh sắt bằng que gỗ thì lực hút yếu đi nhiều.','Thay đinh sắt bằng que gỗ thì lực hút mạnh hơn.','Lõi sắt làm từ trường của ống dây mạnh lên.']]})],
  d1:['VD',r=>{const a=r.int(4,8),b=a+r.int(3,6),c=b+r.int(3,6);return{d:`Bảng kết quả thí nghiệm với một nam châm điện: 1 pin hút được ${a} chiếc ghim thép, 2 pin hút được ${b} chiếc, 3 pin hút được ${c} chiếc.`,i:[
    ['Số pin càng nhiều thì nam châm điện hút càng mạnh.','Số pin càng nhiều thì nam châm điện hút càng yếu.','Số ghim hút được tăng khi tăng số pin.'],
    [`Dùng 3 pin hút được nhiều hơn dùng 1 pin là ${c-a} chiếc.`,`Dùng 3 pin hút được nhiều hơn dùng 1 pin là ${c-b} chiếc.`,`${c} − ${a} = ${c-a} chiếc.`],
    ['Nếu đổi cực của pin, nam châm điện vẫn hút được ghim thép.','Nếu đổi cực của pin, nam châm điện không hút được ghim thép nữa.','Đổi chiều dòng điện chỉ làm đổi cực từ, hai cực đều hút thép.'],
    ['Để so sánh được, trong ba lần đo phải dùng cùng một ống dây và lõi sắt.','Trong ba lần đo nên dùng ba ống dây khác nhau.','Chỉ thay đổi số pin, giữ nguyên các yếu tố khác.']]}}]
});
TA(20,{
  t1:['TH',()=>({d:'Cho các dụng cụ: đinh sắt non, dây đồng có vỏ cách điện, pin, công tắc, các kẹp giấy bằng thép.',p:[
    ['Nêu cách chế tạo một nam châm điện đơn giản từ các dụng cụ trên.',[['Quấn dây đồng nhiều vòng quanh đinh sắt',.25],['Nối hai đầu dây với pin qua công tắc',.25]]],
    ['Làm thế nào để kiểm tra nam châm điện hoạt động và làm cho nó hút mạnh hơn?',[['Đóng công tắc, đưa đầu đinh lại gần kẹp giấy, thấy kẹp giấy bị hút',.25],['Tăng số pin để dòng điện mạnh hơn',.25]]]]})],
  t2:['VD',()=>({d:'Cần cẩu ở bãi phế liệu dùng nam châm điện để di chuyển sắt vụn.',p:[
    ['Mô tả hoạt động của cần cẩu khi nhấc và thả sắt vụn.',[['Đóng mạch điện, nam châm điện có từ tính và hút sắt vụn để nhấc lên',.25],['Đưa đến nơi cần đổ rồi ngắt điện, nam châm điện mất từ tính, sắt rơi xuống',.25]]],
    ['Cần cẩu này có nhấc được các mảnh nhôm, đồng không? Vì sao?',[['Không nhấc được',.25],['Nam châm không hút nhôm, đồng vì chúng không phải vật liệu từ',.25]]]]})],
  t3:['VDC',()=>({d:'Đặt một kim nam châm gần một đầu của ống dây có lõi sắt. Khi đóng công tắc, cực Bắc của kim bị hút về phía đầu ống dây.',p:[
    ['Đầu ống dây đó là cực gì? Vì sao?',[['Là cực Nam',.25],['Vì hút cực Bắc của kim nam châm, hai cực khác tên hút nhau',.25]]],
    ['Nếu đổi cực của pin thì kim nam châm thế nào? Giải thích.',[['Kim quay, cực Nam của kim hướng về phía đầu ống dây',.25],['Dòng điện đổi chiều nên đầu ống dây trở thành cực Bắc',.25]]]]})]
});
}
