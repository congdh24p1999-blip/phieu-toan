/* ================================================================
   Vật lí 8 – Chương IV. Tác dụng làm quay của lực: Bài 18 Tác dụng làm quay của lực. Moment lực, Bài 19 Đòn bẩy và ứng dụng
   Công thức M = Fd và hệ thức F₁d₁ = F₂d₂ không có trong SGK Khoa học tự nhiên 8 nên câu nào dùng đều cho sẵn trong đề.
   ================================================================ */
{
const F1=LF+sub(1),F2=LF+sub(2),d1=d_+sub(1),d2=d_+sub(2),NMe='N·m';
/* ---------------- Bài 18. Tác dụng làm quay của lực. Moment lực ---------------- */
const CTM=`Biết moment của lực đối với trục quay được tính bằng ${ML} = ${LF}${d_}, trong đó d là khoảng cách từ trục quay đến giá của lực.`;
LT(18,'q','NB','tác dụng làm quay của lực',[
  ['Lực tác dụng lên vật có thể làm quay vật quanh một trục.','Lực tác dụng lên vật không bao giờ làm quay được vật.','Ví dụ: tay đẩy cửa làm cánh cửa quay quanh bản lề.'],
  ['Lực có giá cắt trục quay thì không làm quay vật quanh trục đó.','Lực có giá cắt trục quay thì làm vật quay nhanh nhất.','Khi đó khoảng cách từ trục quay đến giá của lực bằng 0.'],
  ['Lực có giá song song với trục quay thì không làm quay vật quanh trục đó.','Lực có giá song song với trục quay làm quay vật mạnh nhất.','Lực chỉ có tác dụng làm quay khi giá không song song và không cắt trục quay.'],
  ['Moment lực đặc trưng cho tác dụng làm quay của lực.','Moment lực đặc trưng cho khối lượng của vật.','Moment lực càng lớn, tác dụng làm quay càng lớn.'],
  ['Cùng một điểm đặt và hướng, lực càng lớn thì tác dụng làm quay càng lớn.','Cùng một điểm đặt và hướng, lực càng lớn thì tác dụng làm quay càng nhỏ.','Moment lực tăng khi độ lớn của lực tăng.'],
  ['Giá của lực càng xa trục quay thì moment lực càng lớn.','Giá của lực càng xa trục quay thì moment lực càng nhỏ.','Cùng độ lớn lực, khoảng cách lớn thì tác dụng làm quay lớn.']]);
LT(18,'ud','TH','tác dụng làm quay trong đời sống',[
  ['Tay nắm cửa được lắp xa bản lề để mở cửa dễ dàng hơn.','Tay nắm cửa được lắp gần bản lề để mở cửa dễ dàng hơn.','Giá của lực xa trục quay nên moment lực lớn.'],
  ['Dùng cờ lê cán dài vặn ốc dễ hơn dùng cờ lê cán ngắn.','Dùng cờ lê cán ngắn vặn ốc dễ hơn dùng cờ lê cán dài.','Cán dài cho phép đặt lực xa trục quay.'],
  ['Đẩy cửa ở vị trí sát bản lề phải dùng lực lớn hơn so với đẩy ở mép cửa.','Đẩy cửa ở vị trí sát bản lề dùng lực nhỏ hơn so với đẩy ở mép cửa.','Gần trục quay thì cần lực lớn mới có đủ moment lực.'],
  ['Khi khó tháo ốc, có thể nối thêm một đoạn ống thép vào cán cờ lê.','Khi khó tháo ốc, nên cầm cờ lê sát vào con ốc.','Nối dài cán làm tăng khoảng cách từ trục quay đến giá của lực.'],
  ['Vô lăng ô tô quay được khi tay lái tác dụng lực vào vành vô lăng.','Vô lăng ô tô quay được khi ấn vào đúng tâm vô lăng theo hướng trục quay.','Lực ở vành có giá không cắt trục quay.'],
  ['Kéo cánh cửa theo phương song song với bản lề thì cửa không quay.','Kéo cánh cửa theo phương song song với bản lề thì cửa quay rất nhanh.','Lực song song với trục quay không có tác dụng làm quay.']]);
HD(18,{
  dl:['NB','Đại lượng đặc trưng cho tác dụng làm quay của lực là','moment lực.',['áp suất.','khối lượng riêng.','trọng lượng riêng.'],'Theo định nghĩa của moment lực.'],
  yt:['NB','Tác dụng làm quay của lực lên một vật quanh một trục cố định phụ thuộc vào','độ lớn của lực và khoảng cách từ trục quay đến giá của lực.',['chỉ độ lớn của lực.','chỉ khối lượng của vật.','chỉ thời gian tác dụng của lực.'],'Lực càng lớn, giá của lực càng xa trục quay thì tác dụng làm quay càng mạnh.'],
  qv:['TH','Trường hợp nào sau đây lực làm quay vật?','Dùng tay đẩy vuông góc vào mép cánh cửa đang khép hờ.',['Dùng tay ấn vào bản lề, vuông góc với trục bản lề.','Kéo cánh cửa lên theo phương thẳng đứng.','Dùng tay ép cánh cửa theo hướng về phía bản lề.'],'Giá của lực không song song và không cắt trục quay.'],
  tn:['TH','Trong các vị trí đặt tay để đẩy cửa sau, vị trí nào cần lực nhỏ nhất?','Mép cửa, xa bản lề nhất.',['Chính giữa cánh cửa.','Cách bản lề một phần tư bề rộng cửa.','Sát bản lề.'],'Khoảng cách từ trục quay đến giá của lực lớn nhất thì cần lực nhỏ nhất.'],
  co:['TH','Để tháo một con ốc bị chặt bằng cờ lê, cách nào sau đây hiệu quả nhất?','Cầm ở cuối cán cờ lê, tác dụng lực vuông góc với cán.',['Cầm sát con ốc, tác dụng lực vuông góc với cán.','Cầm ở cuối cán, kéo dọc theo cán cờ lê.','Cầm ở giữa cán, kéo dọc theo cán cờ lê.'],'Đặt lực xa trục quay, vuông góc với cán thì moment lực lớn nhất.'],
  xd:['TH','Khi đi xe đạp, chân đạp lên bàn đạp làm quay đĩa xe. Tác dụng làm quay mạnh nhất khi','đùi đĩa nằm ngang, chân đạp thẳng đứng xuống.',['đùi đĩa thẳng đứng, chân đạp thẳng đứng xuống.','chân đặt vào đúng trục giữa.','chân kéo bàn đạp ra xa theo phương song song với trục giữa.'],'Khi đùi đĩa nằm ngang, khoảng cách từ trục quay đến giá của lực là lớn nhất.'],
  kc:['NB','Khi giá của lực đi qua trục quay thì lực','không có tác dụng làm quay vật.',['làm vật quay nhanh nhất.','làm vật quay chậm dần.','làm vật quay theo chiều kim đồng hồ.'],'Khoảng cách từ trục quay đến giá của lực bằng 0.'],
  bv:['TH','Vật nào sau đây khi sử dụng có liên quan đến tác dụng làm quay của lực?','Vòi nước kiểu tay gạt.',['Sợi dây treo đèn.','Viên gạch nằm yên trên sàn.','Tấm kính cửa sổ cố định.'],'Tay gạt quay quanh trục khi chịu tác dụng của lực.']
});
const MO=tich([5,10,12,15,20,25,30,40,50,60,80],[.1,.15,.2,.25,.3,.4,.5,.6,.8]).filter(([F,d])=>tk(F*d));
BT(18,{
  M:['TH',r=>{const [F,d]=r.pick(MO);return{d:`${CTM} Một lực ${F} N tác dụng lên cờ lê, giá của lực cách trục quay ${so(d*100)} cm.`,h:'moment của lực đối với trục quay',a:F*d,u:NMe,w:[F*d*100,F*d/10,F*d*2],s:`d = ${so(d)} m; M = Fd = ${F}·${so(d)} = ${so(F*d)} N·m.`}}],
  F:['VD',r=>{const [F,d]=r.pick(MO);return{d:`${CTM} Để vặn được một con ốc cần moment lực ít nhất ${so(F*d)} N·m. Người thợ dùng cờ lê, đặt tay cách trục quay ${so(d*100)} cm và tác dụng lực vuông góc với cán.`,h:'lực nhỏ nhất người thợ cần dùng',a:F,u:'N',w:[F*2,lam(F*d*d,3),F/2],s:`F = M/d = ${so(F*d)}/${so(d)} = ${F} N.`}}],
  d:['VD',r=>{const [F,d]=r.pick(MO);return{d:`${CTM} Một lực ${F} N tạo ra moment ${so(F*d)} N·m đối với trục quay của một vật.`,h:'khoảng cách từ trục quay đến giá của lực',a:d*100,u:'cm',w:[d*10,d*200,d*50],s:`d = M/F = ${so(F*d)}/${F} = ${so(d)} m = ${so(d*100)} cm.`}}],
  cua:['VD',r=>{const [F,a,b]=r.pick(tich([6,8,10,12,15,20],[80,60,90],[20,30,40]).filter(([F,a,b])=>a>b&&tk(F*a/b)));return{d:`${CTM} Muốn mở một cánh cửa, đẩy vuông góc tại điểm cách bản lề ${a} cm cần lực ${F} N.`,h:`lực cần dùng nếu đẩy vuông góc tại điểm cách bản lề ${b} cm`,a:F*a/b,u:'N',w:[F*b/a,F,F*a/b*2],s:`Moment lực không đổi: F′ = ${F}·${a}/${b} = ${so(F*a/b)} N.`}}],
  noi:['VDC',r=>{const [l,k,F]=r.pick(tich([15,20,25,30],[15,20,25,30,45,60],[60,80,100,120,150,200]).filter(([l,k,F])=>tk(F*l/(l+k))&&F*l%(l+k)===0));const f=F*l/(l+k);return{d:`${CTM} Dùng cờ lê, đặt tay cách trục quay ${l} cm, phải dùng lực ${F} N vuông góc với cán mới tháo được ốc. Người thợ lồng thêm ống thép vào cán để đặt tay xa thêm ${k} cm.`,h:'lực vuông góc cần dùng khi đó',a:f,u:'N',w:[f===F*l/k?F/4:lam(F*l/k,1),F-f,f/2],s:`M = ${F}·${so(l/100)} = ${so(F*l/100)} N·m; F′ = ${so(F*l/100)}/${so((l+k)/100)} = ${so(f)} N.`}}]
});
NX(18,{
  vt:['TH',r=>{const L=r.shuffle(['A','B','C']),x=[.35,.6,.92],to=r.chance(.5),k=to?2:0;return{q:`Một thanh cứng có thể quay quanh trục đi qua đầu O, vuông góc với mặt phẳng hình vẽ. Lần lượt tác dụng cùng một lực F vuông góc với thanh tại A, B, C. Tác dụng làm quay của lực ${to?'lớn':'nhỏ'} nhất khi lực đặt tại${hinhDon({O:.04,L:[],ten:x.map((v,i)=>[v,L[i],1])})}`,a:`điểm ${L[k]}.`,w:[...L.filter((_,i)=>i!==k).map(n=>`điểm ${n}.`),'điểm nào cũng như nhau.'],s:`Lực như nhau, điểm ${L[k]} ${to?'xa':'gần'} trục quay nhất nên moment lực ${to?'lớn':'nhỏ'} nhất.`}}],
  tl:['TH',r=>{const a=r.pick([2,3,4,5]),k=r.pick([0,1,2]);return k===0?{q:`Giữ nguyên độ lớn của lực, tăng khoảng cách từ trục quay đến giá của lực thì moment lực`,a:'tăng.',w:['giảm.','không đổi.','bằng 0.'],s:'Giá của lực càng xa trục quay, moment lực càng lớn.'}:k===1?{q:`${CTM} Nếu lực tăng ${a} lần, khoảng cách từ trục quay đến giá của lực giảm ${a} lần thì moment lực`,a:'không đổi.',w:[`tăng ${a} lần.`,`giảm ${a} lần.`,`tăng ${a*a} lần.`],s:`M = Fd: ${a}F·d/${a} = Fd.`}:{q:`${CTM} Nếu lực giảm ${a} lần, khoảng cách từ trục quay đến giá của lực không đổi thì moment lực`,a:`giảm ${a} lần.`,w:[`tăng ${a} lần.`,`giảm ${a*a} lần.`,'không đổi.'],s:'M = Fd: M tỉ lệ thuận với F.'}}],
  ss:['VD',r=>{const L=r.shuffle(r.pick([[[10,60],[20,20],[15,30]],[[8,50],[20,10],[10,30]],[[12,50],[25,20],[30,15]],[[20,40],[50,10],[30,20]]])),M=L.map(([F,d])=>F*d/100),to=r.chance(.5),k=M.indexOf(to?Math.max(...M):Math.min(...M)),n=['(1)','(2)','(3)'];return{q:`${CTM} Tác dụng lần lượt ba lực vuông góc với một thanh cứng: ${L.map(([F,d],i)=>`${n[i]} lực ${F} N, cách trục quay ${d} cm`).join('; ')}. Trường hợp nào moment lực ${to?'lớn':'nhỏ'} nhất?`,a:`Trường hợp ${n[k]}.`,w:[...n.filter((_,i)=>i!==k).map(x=>`Trường hợp ${x}.`),'Ba trường hợp như nhau.'],s:`Moment lực lần lượt là ${M.map(x=>so(x)).join('; ')} N·m.`}}]
});
DB(18,{
  d1:['TH',()=>({d:'Một cánh cửa có thể quay quanh các bản lề. Một bạn lần lượt đẩy cửa bằng lực vuông góc với cánh cửa ở sát bản lề, ở giữa cánh cửa và ở mép cửa.',i:[
    ['Trục quay của cửa là đường thẳng đi qua các bản lề.','Trục quay của cửa là đường thẳng đi qua tay nắm cửa.','Cánh cửa quay quanh bản lề.'],
    ['Đẩy ở mép cửa cần lực nhỏ nhất.','Đẩy ở sát bản lề cần lực nhỏ nhất.','Mép cửa xa trục quay nhất.'],
    ['Cùng một lực, đẩy ở giữa cánh cửa có tác dụng làm quay lớn hơn đẩy sát bản lề.','Cùng một lực, đẩy ở đâu thì tác dụng làm quay cũng như nhau.','Tác dụng làm quay phụ thuộc khoảng cách từ trục quay đến giá của lực.'],
    ['Nếu ép tay vào mép cửa theo hướng về phía bản lề thì cửa không quay.','Nếu ép tay vào mép cửa theo hướng về phía bản lề thì cửa quay nhanh hơn.','Giá của lực cắt trục quay.']]})],
  d2:['VD',r=>{const [F,l,k]=r.pick([[60,20,10],[50,30,10],[80,25,15],[100,20,20],[40,30,20]]);return{d:`${CTM} Một người dùng cờ lê vặn ốc với lực ${F} N vuông góc với cán, điểm đặt lực cách trục quay ${l} cm.`,i:[
    [`Moment của lực là ${so(F*l/100)} N·m.`,`Moment của lực là ${so(F*l)} N·m.`,`M = ${F}·${so(l/100)} = ${so(F*l/100)} N·m.`],
    [`Nếu đặt tay cách trục quay ${l+k} cm thì với lực đó moment lực là ${so(F*(l+k)/100)} N·m.`,`Nếu đặt tay cách trục quay ${l+k} cm thì với lực đó moment lực vẫn là ${so(F*l/100)} N·m.`,`M = ${F}·${so((l+k)/100)} = ${so(F*(l+k)/100)} N·m.`],
    ['Cán cờ lê càng dài thì càng dễ vặn ốc.','Cán cờ lê càng ngắn thì càng dễ vặn ốc.','Cán dài thì giá của lực xa trục quay hơn.'],
    ['Nếu kéo dọc theo cán, giá của lực đi qua trục quay thì ốc không quay.','Nếu kéo dọc theo cán, giá của lực đi qua trục quay thì ốc quay dễ hơn.','Khoảng cách từ trục quay đến giá của lực bằng 0 nên moment lực bằng 0.']]}}],
  d3:['TH',()=>({d:'Xét tác dụng làm quay của lực trong một số trường hợp.',i:[
    ['Lực của tay khi xoay vô lăng có tác dụng làm quay vô lăng.','Lực của tay khi xoay vô lăng không có tác dụng làm quay.','Lực đặt ở vành, giá không cắt trục quay.'],
    ['Lực của chân lên bàn đạp làm quay đĩa xe đạp.','Lực của chân lên bàn đạp không tạo ra moment lực.','Đùi đĩa giúp đặt lực xa trục giữa.'],
    ['Trọng lực của cánh cửa có giá song song với trục bản lề thẳng đứng nên không làm cửa quay.','Trọng lực của cánh cửa làm cửa tự quay quanh trục bản lề thẳng đứng.','Lực song song với trục quay không làm quay vật.'],
    ['Lực của tay vặn vòi nước có tác dụng làm quay vòi.','Lực của tay vặn vòi nước chỉ làm vòi biến dạng.','Tay gạt quay quanh trục của vòi.']]})]
});
DEM(18,'dem','TH','tác dụng làm quay của lực',[
  ['Đẩy cửa ở gần bản lề khó hơn ở xa bản lề.','Đẩy cửa ở gần bản lề dễ hơn ở xa bản lề.','Gần trục quay thì cần lực lớn.'],
  ['Moment lực phụ thuộc vào khoảng cách từ trục quay đến giá của lực.','Moment lực chỉ phụ thuộc vào độ lớn của lực.','Phụ thuộc cả hai yếu tố.'],
  ['Tua vít có cán to giúp vặn vít dễ hơn.','Tua vít có cán càng nhỏ càng dễ vặn vít.','Tay đặt xa trục quay hơn nên moment lực lớn hơn.'],
  ['Lực có giá cắt trục quay không làm vật quay.','Lực có giá cắt trục quay luôn làm vật quay.','Khoảng cách từ trục đến giá bằng 0.'],
  ['Bẻ một chiếc đũa, đặt tay ở hai đầu dễ hơn đặt tay ở gần giữa.','Bẻ một chiếc đũa, đặt tay gần giữa dễ hơn đặt ở hai đầu.','Đặt lực xa thì tác dụng làm quay lớn.'],
  ['Người lái xe tải dùng vô lăng lớn để đỡ tốn lực.','Người lái xe tải dùng vô lăng nhỏ để đỡ tốn lực.','Vô lăng lớn thì lực đặt xa trục quay.']]);
TA(18,{
  t1:['TH',()=>({d:'Quan sát một cánh cửa ra vào.',p:[
    ['Vì sao tay nắm cửa được lắp ở xa bản lề?',[['Đặt lực xa trục quay thì moment lực lớn',.25],['Chỉ cần lực nhỏ cũng mở được cửa',.25]]],
    ['Nêu hai trường hợp tác dụng lực vào cánh cửa mà cửa không quay.',[['Lực có giá cắt trục bản lề (ấn vào bản lề, ép cửa về phía bản lề)',.25],['Lực có giá song song với trục bản lề (nâng cửa theo phương thẳng đứng)',.25]]]]})],
  t2:['VD',r=>{const [F,l,L]=r.pick([[60,20,30],[90,20,30],[80,15,30],[100,20,40],[120,25,50]]);return{d:`${CTM} Để tháo một con ốc, người thợ phải tác dụng lực ${F} N vuông góc với cán cờ lê tại điểm cách trục quay ${l} cm.`,p:[
    ['Tính moment lực cần thiết để tháo ốc.',[[`d = ${l} cm = ${so(l/100)} m`,.25],[`M = ${F}·${so(l/100)} = ${so(F*l/100)} N·m`,.25]]],
    [`Nếu đặt tay cách trục quay ${L} cm thì cần lực bao nhiêu? Rút ra nhận xét.`,[[`F′ = M/d′ = ${so(F*l/100)}/${so(L/100)} = ${so(F*l/L)} N`,.25],['Đặt lực càng xa trục quay thì lực cần dùng càng nhỏ',.25]]]]}}],
  t3:['VD',()=>({d:'Khi tháo bánh xe ô tô, người thợ thường nối thêm một đoạn ống thép vào cán của dụng cụ vặn ốc.',p:[
    ['Giải thích cách làm này.',[['Nối thêm ống làm tăng khoảng cách từ trục quay đến giá của lực',.25],['Với cùng một lực, moment lực lớn hơn nên ốc dễ quay hơn',.25]]],
    ['Nêu hai ví dụ khác trong đời sống có áp dụng cách làm tăng tác dụng làm quay như trên.',[['Ví dụ đúng thứ nhất (tay nắm cửa xa bản lề, vô lăng xe tải lớn, tay quay giếng dài…)',.25],['Ví dụ đúng thứ hai',.25]]]]})]
});

/* ---------------- Bài 19. Đòn bẩy và ứng dụng ---------------- */
const CTD=`Biết khi đòn bẩy cân bằng thì ${F1}·${d1} = ${F2}·${d2} (${d1}, ${d2} là các cánh tay đòn, bỏ qua trọng lượng của đòn bẩy).`;
LT(19,'cb','NB','đòn bẩy',[
  ['Đòn bẩy là một thanh cứng có thể quay quanh một trục xác định, gọi là điểm tựa.','Đòn bẩy là một sợi dây mềm vắt qua ròng rọc.','Đòn bẩy cần có điểm tựa và phải cứng.'],
  ['Khoảng cách từ giá của lực tới điểm tựa gọi là cánh tay đòn.','Chiều dài của cả thanh cứng gọi là cánh tay đòn.','Mỗi lực có một cánh tay đòn riêng.'],
  ['Đòn bẩy có thể làm đổi hướng tác dụng của lực.','Đòn bẩy không bao giờ đổi được hướng của lực.','Ấn một đầu xuống, đầu kia nâng vật lên.'],
  ['Đòn bẩy loại 1 có điểm tựa nằm trong khoảng giữa điểm đặt của hai lực.','Đòn bẩy loại 1 có điểm tựa nằm ở một đầu, hai lực ở cùng một phía.','Ví dụ: kéo, bập bênh.'],
  ['Đòn bẩy loại 2 có điểm tựa nằm ngoài khoảng giữa điểm đặt của hai lực.','Đòn bẩy loại 2 có điểm tựa nằm chính giữa điểm đặt của hai lực.','Ví dụ: xe cút kít, cái bật nắp chai.'],
  ['Lực tác dụng càng xa điểm tựa thì càng lợi về lực.','Lực tác dụng càng gần điểm tựa thì càng lợi về lực.','Cánh tay đòn dài thì cần lực nhỏ.']]);
LT(19,'ud','TH','ứng dụng của đòn bẩy',[
  ['Chiếc bập bênh là đòn bẩy loại 1.','Chiếc bập bênh là đòn bẩy loại 2.','Điểm tựa nằm giữa hai người chơi.'],
  ['Xe cút kít là đòn bẩy loại 2 cho lợi về lực.','Xe cút kít là đòn bẩy loại 1.','Điểm tựa là trục bánh xe, hàng nằm giữa điểm tựa và tay nâng.'],
  ['Khi dùng đũa gắp thức ăn, đũa là đòn bẩy loại 2 không cho lợi về lực.','Khi dùng đũa gắp thức ăn, đũa là đòn bẩy cho lợi về lực.','Tay tác dụng lực gần điểm tựa hơn thức ăn.'],
  ['Cánh tay người khi nâng vật hoạt động như một đòn bẩy có điểm tựa ở khuỷu tay.','Cánh tay người khi nâng vật hoạt động như một đòn bẩy có điểm tựa ở bàn tay.','Cơ bắp tay kéo cẳng tay quay quanh khớp khuỷu.'],
  ['Kéo cắt kim loại có tay cầm dài hơn lưỡi kéo để lợi về lực.','Kéo cắt kim loại có tay cầm ngắn hơn lưỡi kéo để lợi về lực.','Tay cầm dài làm cánh tay đòn của lực tay lớn.'],
  ['Mái chèo khi chèo thuyền là đòn bẩy có điểm tựa ở cọc chèo.','Mái chèo khi chèo thuyền là đòn bẩy có điểm tựa ở tay người chèo.','Mái chèo quay quanh cọc chèo gắn trên thuyền.']]);
HD(19,{
  ph:['NB','Bộ phận nào <b>không</b> cần có ở một đòn bẩy đang dùng để nâng vật?','Dây treo.',['Điểm tựa.','Điểm đặt của lực tác dụng lên đòn bẩy.','Thanh cứng.'],'Đòn bẩy gồm thanh cứng, điểm tựa và các điểm đặt lực.'],
  bua:['TH','Dùng búa nhổ đinh, để đỡ tốn lực nên','cầm ở đầu cán búa, xa đầu búa.',['cầm sát đầu búa.','cầm ở giữa cán búa.','ấn mạnh vào đầu búa.'],'Lực tay càng xa điểm tựa thì càng lợi về lực.'],
  nc:['TH','Khi dùng cái bật nắp chai để mở nắp, lực của tay đặt ở xa điểm tựa hơn lực của nắp chai. Đây là đòn bẩy','loại 2, cho lợi về lực.',['loại 1, cho lợi về lực.','loại 2, không cho lợi về lực.','loại 1, không đổi hướng lực.'],'Điểm tựa ở một đầu, hai lực ở cùng một phía.'],
  dau:['TH','Đầu người giữ thăng bằng trên cổ là một ví dụ về đòn bẩy loại 1. Điểm tựa của đòn bẩy này là','đốt sống trên cùng.',['cằm.','đỉnh đầu.','vai.'],'Trọng lượng của đầu ở phía trước, lực của cơ cổ ở phía sau đốt sống trên cùng.'],
  tay:['TH','Khi tay cầm quả tạ và gập khuỷu, cánh tay hoạt động như đòn bẩy','loại 2, không cho lợi về lực.',['loại 1, cho lợi về lực.','loại 2, cho lợi về lực.','loại 1, không cho lợi về lực.'],'Cơ bám gần khuỷu tay (điểm tựa) hơn so với quả tạ.'],
  cau:['TH','Dùng cần câu để câu cá, tay cầm gần đầu tựa, cá ở đầu xa. Cách dùng này','không lợi về lực nhưng lợi về quãng đường di chuyển.',['lợi về lực.','vừa lợi về lực vừa lợi về quãng đường.','không phải là đòn bẩy.'],'Tay tác dụng lực gần điểm tựa, dịch chuyển ít nhưng đầu cần dịch chuyển nhiều.'],
  nang:['TH','Dùng xà beng bẩy một tảng đá, cách nào sau đây tốn ít lực nhất?','Đặt điểm tựa gần tảng đá, tay ấn ở đầu xa.',['Đặt điểm tựa ở chính giữa xà beng.','Đặt điểm tựa gần tay ấn.','Đặt tay ấn sát điểm tựa.'],'Cánh tay đòn của lực tay dài, cánh tay đòn của tảng đá ngắn.']
});
const DBL=tich([20,30,40,50,60,80,100,120],[2,3,4,5,6],[10,15,20,25,30]).filter(([F,k,d])=>k*d<=120);
BT(19,{
  F:['VD',r=>{const [F,k,d]=r.pick(DBL);return{d:`Dùng đòn bẩy để nâng một vật có trọng lượng ${so(F*k)} N. Vật tác dụng lực lên đòn bẩy cách điểm tựa ${d} cm, tay tác dụng lực cách điểm tựa ${k*d} cm. ${CTD}`,h:'lực của tay để đòn bẩy cân bằng',a:F,u:'N',w:[F*k,F*k*k>9999?F*2:F*k*k,F/2],s:`F₂ = F₁d₁/d₂ = ${so(F*k)}·${d}/${k*d} = ${F} N.`}}],
  P:['VD',r=>{const [F,k,d]=r.pick(DBL);return{d:`Tác dụng lực ${F} N vào một đầu đòn bẩy, cách điểm tựa ${k*d} cm thì nâng được vật đặt cách điểm tựa ${d} cm. ${CTD}`,h:'trọng lượng lớn nhất của vật nâng được',a:F*k,u:'N',w:[F/k,F,F*(k+1)],s:`F₁ = F₂d₂/d₁ = ${F}·${k*d}/${d} = ${so(F*k)} N.`}}],
  d:['VD',r=>{const [F,k,d]=r.pick(DBL);return{d:`Một vật trọng lượng ${so(F*k)} N đặt cách điểm tựa của đòn bẩy ${d} cm. Tay chỉ tác dụng được lực ${F} N. ${CTD}`,h:'khoảng cách từ điểm đặt lực của tay đến điểm tựa để đòn bẩy cân bằng',a:k*d,u:'cm',w:[lam(d/k,2),d,(k+1)*d],s:`d₂ = F₁d₁/F₂ = ${so(F*k)}·${d}/${F} = ${k*d} cm.`}}],
  bb:['VD',r=>{const [a,b,x]=r.pick(tich([25,30,32,36,40,45],[30,36,40,45,48,50],[1.2,1.5,1.6,1.8,2,2.4]).filter(([a,b,x])=>a!==b&&a*x/b<=2.5&&tk(a*x/b)&&lam(a*x/b,2)===a*x/b));return{d:`Hai bạn ngồi trên bập bênh. Bạn An nặng ${a} kg ngồi cách trục quay ${so(x)} m, bạn Bình nặng ${b} kg. ${CTD} Trọng lượng P = 10m.`,h:'khoảng cách từ chỗ Bình ngồi đến trục quay để bập bênh cân bằng',a:a*x/b,u:'m',w:[b*x/a,x,a*x/b/2],s:`d₂ = ${10*a}·${so(x)}/${10*b} = ${so(a*x/b)} m.`}}],
  xe:['VD',r=>{const [m,d,D]=r.pick(tich([30,40,50,60,80,100],[.4,.5,.6],[1.2,1.5,1.6,2]).filter(([m,d,D])=>tk(m*10*d/D)&&Number.isInteger(lam(m*10*d/D,6))));return{d:`Một xe cút kít chở hàng, tổng khối lượng hàng và xe là ${m} kg, trọng tâm cách trục bánh xe ${so(d)} m theo phương ngang. Tay cầm cách trục bánh xe ${so(D)} m. ${CTD} Trọng lượng P = 10m.`,h:'lực nâng thẳng đứng ở tay cầm để giữ xe cân bằng',a:m*10*d/D,u:'N',w:[m*10,m*d/D,m*10*d/(D-d)>9999?m:lam(m*10*d/(D-d),0)],s:`F₂ = ${so(m*10)}·${so(d)}/${so(D)} = ${so(m*10*d/D)} N.`}}],
  thanh:['VDC',r=>{const [k,L]=r.pick(tich([2,3,4,5,9],[120,150,180,200,240,300]).filter(([k,L])=>L%(k+1)===0));const F=r.pick([40,50,60,80,100]);return{d:`Một đòn bẩy loại 1 dài ${so(L)} cm, dùng để nâng vật trọng lượng ${so(F*k)} N đặt ở một đầu bằng lực ${F} N thẳng đứng đặt ở đầu kia. ${CTD}`,h:'khoảng cách từ điểm tựa đến đầu đặt vật',a:L/(k+1),u:'cm',w:[L*k/(k+1),L/k,L/2],s:`d₂ = ${k}d₁ và d₁ + d₂ = ${so(L)} cm nên d₁ = ${so(L)}/${k+1} = ${so(L/(k+1))} cm.`}}]
});
const LOAI=[['kéo cắt giấy',1],['bập bênh',1],['búa nhổ đinh',1],['mái chèo',1],['cái bật nắp chai',2],['xe cút kít',2],['kẹp làm vỡ hạt',2],['đũa gắp thức ăn',3],['cần câu',3],['nhíp gắp',3]];
NX(19,{
  loai:['TH',r=>{const g=r.pick([1,2,3]),x=r.pick(LOAI.filter(y=>y[1]===g)),n=['loại 1.','loại 2, cho lợi về lực.','loại 2, không cho lợi về lực.'];return{q:`Khi sử dụng, ${x[0]} hoạt động như đòn bẩy`,a:n[g-1],w:[...n.filter((_,i)=>i!==g-1),'không có điểm tựa.'],s:g===1?'Điểm tựa nằm giữa điểm đặt của hai lực.':g===2?'Điểm tựa ở ngoài, lực tay đặt xa điểm tựa hơn.':'Điểm tựa ở ngoài, lực tay đặt gần điểm tựa hơn vật.'}}],
  chon:['TH',r=>{const g=r.pick([1,2,3]),x=r.pick(LOAI.filter(y=>y[1]===g)),w=r.shuffle(LOAI.filter(y=>y[1]!==g)).slice(0,3),h=s=>s[0].toUpperCase()+s.slice(1)+'.';return{q:`Dụng cụ nào sau đây khi sử dụng là đòn bẩy ${['loại 1','loại 2 cho lợi về lực','loại 2 không cho lợi về lực'][g-1]}?`,a:h(x[0]),w:w.map(y=>h(y[0])),s:g===1?'Điểm tựa nằm giữa điểm đặt của hai lực.':g===2?'Điểm tựa ở ngoài hai lực, lực tay đặt xa điểm tựa hơn.':'Điểm tựa ở ngoài hai lực, lực tay đặt gần điểm tựa hơn vật.'}}],
  hv:['TH',r=>{const g=r.pick([1,2,3]),o=g===1?{O:r.pick([.3,.4,.6]),L:[[.05,'F₁',-1],[.95,'F₂',-1]]}:g===2?{O:.05,L:[[.4,'F₁',-1],[.92,'F₂',1]]}:{O:.05,L:[[.92,'F₁',-1],[.35,'F₂',1]]},n=['Đòn bẩy loại 1.','Đòn bẩy loại 2, cho lợi về lực.','Đòn bẩy loại 2, không cho lợi về lực.'];return{q:`Hình vẽ mô tả một đòn bẩy có điểm tựa O, ${F1} là lực của vật, ${F2} là lực của tay tác dụng lên đòn bẩy. Đây là loại đòn bẩy nào?${hinhDon(o)}`,a:n[g-1],w:[...n.filter((_,i)=>i!==g-1),'Không phải là đòn bẩy.'],s:g===1?'O nằm giữa điểm đặt của hai lực.':`O nằm ngoài khoảng giữa hai lực, F₂ đặt ${g===2?'xa':'gần'} O hơn F₁.`}}],
  loi:['TH',r=>{const k=r.pick([2,3,4,5]);return{q:`${CTD} Nếu cánh tay đòn của lực do tay tác dụng dài gấp ${k} lần cánh tay đòn của lực do vật tác dụng thì lực của tay`,a:`nhỏ hơn trọng lượng của vật ${k} lần.`,w:[`lớn hơn trọng lượng của vật ${k} lần.`,'bằng trọng lượng của vật.',`nhỏ hơn trọng lượng của vật ${k*k} lần.`],s:`F₂ = F₁d₁/d₂ = F₁/${k}.`}}]
});
DB(19,{
  d1:['VD',r=>{const [P,a,k]=r.pick([[600,20,5],[400,25,4],[900,30,3],[500,20,4],[800,15,8]]);return{d:`Dùng một thanh cứng làm đòn bẩy để nâng tảng đá có trọng lượng ${P} N như hình vẽ. ${CTD}${hinhDB(1/(k+1)*.9+.05,[[.05,'F₁',-1],[.95,'F₂',-1]],[[.05,1/(k+1)*.9+.05,a+' cm'],[1/(k+1)*.9+.05,.95,a*k+' cm']])}`,i:[
    ['Đây là đòn bẩy loại 1.','Đây là đòn bẩy loại 2.','Điểm tựa O nằm giữa điểm đặt của hai lực.'],
    [`Lực cần tác dụng ở đầu kia để đòn bẩy cân bằng là ${P/k} N.`,`Lực cần tác dụng ở đầu kia để đòn bẩy cân bằng là ${P} N.`,`F₂ = ${P}·${a}/${a*k} = ${P/k} N.`],
    ['Dùng đòn bẩy này được lợi về lực.','Dùng đòn bẩy này không được lợi về lực.','Lực của tay nhỏ hơn trọng lượng của tảng đá.'],
    ['Nếu dịch điểm tựa lại gần tảng đá hơn thì lực của tay càng nhỏ.','Nếu dịch điểm tựa lại gần tảng đá hơn thì lực của tay càng lớn.','Cánh tay đòn của vật ngắn lại, của lực tay dài ra.']]}}],
  d2:['TH',()=>({d:'Khi tay nâng một quả tạ, cẳng tay quay quanh khớp khuỷu. Cơ bắp tay bám vào cẳng tay ở gần khuỷu, quả tạ đặt ở bàn tay.',i:[
    ['Khớp khuỷu tay là điểm tựa.','Bàn tay là điểm tựa.','Cẳng tay quay quanh khớp khuỷu.'],
    ['Lực của cơ bắp tay lớn hơn trọng lượng của quả tạ.','Lực của cơ bắp tay nhỏ hơn trọng lượng của quả tạ.','Cánh tay đòn của lực cơ ngắn hơn.'],
    ['Đây là đòn bẩy loại 2 không cho lợi về lực.','Đây là đòn bẩy loại 1 cho lợi về lực.','Hai lực ở cùng phía so với điểm tựa, lực cơ gần điểm tựa hơn.'],
    ['Cơ co một đoạn ngắn thì bàn tay di chuyển được một đoạn dài.','Cơ co một đoạn ngắn thì bàn tay di chuyển đoạn ngắn hơn.','Không lợi về lực nhưng lợi về quãng đường.']]})],
  d3:['VD',r=>{const [a,b,x]=r.pick([[30,40,2],[40,50,2],[36,45,1.5],[30,50,2],[32,40,2]]);const y=a*x/b;return{d:`Hai bạn ngồi hai bên của một bập bênh: An nặng ${a} kg ngồi cách trục quay ${so(x)} m, Bình nặng ${b} kg. ${CTD} Trọng lượng P = 10m.`,i:[
    ['Trục quay của bập bênh là điểm tựa của đòn bẩy.','Chỗ ngồi của An là điểm tựa của đòn bẩy.','Bập bênh quay quanh trục ở giữa.'],
    [`Nếu Bình cũng ngồi cách trục quay ${so(x)} m thì bập bênh nghiêng về phía Bình.`,`Nếu Bình cũng ngồi cách trục quay ${so(x)} m thì bập bênh cân bằng.`,'Cùng cánh tay đòn, bên nặng hơn đi xuống.'],
    [`Để bập bênh cân bằng, Bình phải ngồi cách trục quay ${so(y)} m.`,`Để bập bênh cân bằng, Bình phải ngồi cách trục quay ${so(lam(b*x/a,2))} m.`,`d₂ = ${10*a}·${so(x)}/${10*b} = ${so(y)} m.`],
    ['Khi An dịch ra xa trục quay thì phía An dễ đi xuống hơn.','Khi An dịch ra xa trục quay thì phía An càng dễ bị nâng lên.','Cánh tay đòn tăng nên tác dụng làm quay tăng.']]}}]
});
DEM(19,'dem','TH','đòn bẩy',[
  ['Dùng đòn bẩy có thể nâng được vật nặng bằng lực nhỏ.','Dùng đòn bẩy luôn phải dùng lực lớn hơn trọng lượng của vật.','Khi cánh tay đòn của lực tay dài hơn.'],
  ['Có đòn bẩy không cho lợi về lực.','Mọi đòn bẩy đều cho lợi về lực.','Ví dụ: đũa, cần câu, cánh tay.'],
  ['Búa nhổ đinh là một ứng dụng của đòn bẩy.','Búa nhổ đinh là một ứng dụng của lực đẩy Archimedes.','Cán búa quay quanh điểm tựa ở đầu búa.'],
  ['Kìm cắt có tay cầm dài để lợi về lực.','Kìm cắt có tay cầm dài để tăng trọng lượng.','Cánh tay đòn của lực tay lớn.'],
  ['Ở kẹp làm vỡ hạt, điểm tựa nằm ở đầu nối của hai càng.','Ở kẹp làm vỡ hạt, điểm tựa nằm ở chỗ đặt hạt.','Hai càng quay quanh chốt nối.'],
  ['Đòn bẩy loại 1 có thể làm đổi hướng của lực.','Đòn bẩy loại 1 không thể làm đổi hướng của lực.','Ấn xuống để nâng vật lên.']]);
TA(19,{
  t1:['TH',()=>({d:'Cho các dụng cụ: kéo cắt giấy, xe cút kít, đũa gắp thức ăn, bập bênh.',p:[
    ['Dụng cụ nào là đòn bẩy loại 1, dụng cụ nào là đòn bẩy loại 2?',[['Loại 1: kéo cắt giấy, bập bênh',.25],['Loại 2: xe cút kít, đũa gắp thức ăn',.25]]],
    ['Trong các đòn bẩy loại 2 ở trên, dụng cụ nào cho lợi về lực? Vì sao?',[['Xe cút kít',.25],['Tay nâng đặt lực xa điểm tựa (trục bánh xe) hơn so với hàng trên xe',.25]]]]})],
  t2:['VD',r=>{const [P,a,k]=r.pick([[600,20,4],[800,25,4],[500,20,5],[900,30,3],[1000,20,5]]);return{d:`Một người dùng xà beng để bẩy một tảng đá. Tảng đá đè lên một đầu xà beng lực ${so(P)} N, cách điểm tựa ${a} cm. Người đó ấn vào đầu kia, cách điểm tựa ${a*k} cm. ${CTD}`,p:[
    ['Tính lực của tay để đòn bẩy cân bằng.',[[`F₂ = F₁d₁/d₂ = ${so(P)}·${a}/${a*k}`,.25],[`F₂ = ${so(P/k)} N`,.25]]],
    ['Muốn giảm lực của tay hơn nữa mà vẫn dùng xà beng đó thì làm thế nào? Giải thích.',[['Dịch điểm tựa lại gần tảng đá hơn',.25],['Cánh tay đòn của lực do đá giảm, của lực tay tăng nên lực tay giảm',.25]]]]}}],
  t3:['VDC',r=>{const [k,L,F]=r.pick([[3,160,100],[4,150,80],[5,180,60],[4,200,100],[3,120,150]]);return{d:`Một thanh cứng dài ${L} cm dùng làm đòn bẩy loại 1 để nâng vật có trọng lượng ${so(F*k)} N đặt ở một đầu. Lực tay đặt ở đầu còn lại có độ lớn ${F} N. ${CTD}`,p:[
    ['Tính tỉ số giữa hai cánh tay đòn khi đòn bẩy cân bằng.',[['d₂/d₁ = F₁/F₂',.25],[`d₂/d₁ = ${so(F*k)}/${F} = ${k}`,.25]]],
    ['Điểm tựa phải đặt cách đầu có vật bao nhiêu?',[[`d₁ + d₂ = ${L} cm nên ${k+1}d₁ = ${L} cm`,.25],[`d₁ = ${L/(k+1)} cm`,.25]]]]}}]
});
}
