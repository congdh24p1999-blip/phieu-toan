/* ================================================================
   Vật lí 9 – Chương II. Ánh sáng: Bài 5 Khúc xạ ánh sáng, Bài 6 Phản xạ toàn phần, Bài 7 Lăng kính
   ================================================================ */
{
const ii=I('i'),rr=I('r'),nn=I('n'),c_=I('c'),N1=nn+sub(1),N2=nn+sub(2),N21=nn+sub(21),ITH=ii+sub('th'),C8=`3·${mu(8)} ${MS}`,DEG='°';
const CS=[['nước',1.33],['thuỷ tinh',1.5],['kim cương',2.42],['nước đá',1.31],['rượu etylic',1.36]];
/* ---------------- Bài 5. Khúc xạ ánh sáng ---------------- */
LT(5,'ht','NB','hiện tượng khúc xạ ánh sáng',[
  ['Khúc xạ ánh sáng là hiện tượng tia sáng bị gãy khúc tại mặt phân cách khi truyền từ môi trường trong suốt này sang môi trường trong suốt khác.','Khúc xạ ánh sáng là hiện tượng tia sáng bị hắt trở lại môi trường cũ khi gặp mặt phân cách.','Tia sáng bị hắt trở lại môi trường cũ là hiện tượng phản xạ.'],
  ['Tia khúc xạ nằm trong mặt phẳng tới.','Tia khúc xạ nằm trong mặt phẳng vuông góc với mặt phẳng tới.','Đó là một nội dung của định luật khúc xạ ánh sáng.'],
  ['Tia khúc xạ ở phía bên kia pháp tuyến so với tia tới.','Tia khúc xạ và tia tới ở cùng một phía của pháp tuyến.','Đó là một nội dung của định luật khúc xạ ánh sáng.'],
  ['Góc tới là góc hợp bởi tia tới và pháp tuyến tại điểm tới.','Góc tới là góc hợp bởi tia tới và mặt phân cách.','Các góc đều được tính so với pháp tuyến.'],
  ['Khi tia tới vuông góc với mặt phân cách thì tia sáng truyền thẳng.','Khi tia tới vuông góc với mặt phân cách thì góc khúc xạ bằng 90°.','Góc tới bằng 0° thì góc khúc xạ bằng 0°.'],
  ['Nguyên nhân của hiện tượng khúc xạ là sự thay đổi tốc độ truyền ánh sáng.','Nguyên nhân của hiện tượng khúc xạ là sự thay đổi màu của ánh sáng.','Tốc độ ánh sáng trong các môi trường khác nhau thì khác nhau.']]);
LT(5,'cs','TH','chiết suất và định luật khúc xạ ánh sáng',[
  ['Với hai môi trường trong suốt nhất định, tỉ số giữa sin góc tới và sin góc khúc xạ không đổi.','Với hai môi trường trong suốt nhất định, tỉ số giữa góc tới và góc khúc xạ không đổi.','sin i/sin r = hằng số; tỉ số của hai góc thì thay đổi.'],
  ['Khi ánh sáng truyền xiên góc từ không khí vào nước, góc khúc xạ nhỏ hơn góc tới.','Khi ánh sáng truyền xiên góc từ không khí vào nước, góc khúc xạ lớn hơn góc tới.','Chiết suất của nước lớn hơn không khí nên tia khúc xạ lệch lại gần pháp tuyến.'],
  ['Khi ánh sáng truyền xiên góc từ nước ra không khí, tia khúc xạ lệch xa pháp tuyến hơn tia tới.','Khi ánh sáng truyền xiên góc từ nước ra không khí, tia khúc xạ lệch gần pháp tuyến hơn tia tới.','Không khí có chiết suất nhỏ hơn nước nên r > i.'],
  ['Chiết suất của một môi trường bằng tỉ số giữa tốc độ ánh sáng trong chân không và tốc độ ánh sáng trong môi trường đó.','Chiết suất của một môi trường bằng tích của tốc độ ánh sáng trong chân không và tốc độ ánh sáng trong môi trường đó.','n = c/v.'],
  ['Môi trường có chiết suất càng lớn thì tốc độ ánh sáng trong môi trường đó càng nhỏ.','Môi trường có chiết suất càng lớn thì tốc độ ánh sáng trong môi trường đó càng lớn.','v = c/n.'],
  ['Chiết suất của không khí gần bằng chiết suất của chân không và thường được lấy bằng 1.','Chiết suất của không khí lớn hơn chiết suất của nước.','Chiết suất của không khí là 1,00029, của nước là 1,333.']]);
HD(5,{
  ct:['NB','Tốc độ ánh sáng trong chân không là c, trong môi trường trong suốt là v. Chiết suất của môi trường đó là',`${nn} = ${fr(c_,V_)}.`,[`${nn} = ${fr(V_,c_)}.`,`${nn} = ${c_}${V_}.`,`${nn} = ${c_} ${MINUS} ${V_}.`],'Chiết suất bằng tỉ số tốc độ ánh sáng trong chân không (hoặc không khí) với tốc độ ánh sáng trong môi trường.'],
  dl:['NB','Tia sáng truyền từ môi trường 1 sang môi trường 2 với góc tới i, góc khúc xạ r. Chiết suất tỉ đối của môi trường 2 đối với môi trường 1 được tính bằng',`${N21} = ${fr('sin '+ii,'sin '+rr)}.`,[`${N21} = ${fr('sin '+rr,'sin '+ii)}.`,`${N21} = ${fr(ii,rr)}.`,`${N21} = sin ${ii}·sin ${rr}.`],'Tỉ số sin i/sin r không đổi và bằng chiết suất tỉ đối n₂₁.'],
  xu:['TH','Rót nước vào cốc thì nhìn thấy đồng xu ở đáy cốc mà trước đó bị thành cốc che khuất. Hiện tượng này xảy ra do','ánh sáng từ đồng xu bị khúc xạ khi truyền từ nước ra không khí.',['ánh sáng từ đồng xu bị phản xạ trên mặt nước.','nước làm đồng xu nổi lên cao hơn đáy cốc.','nước phát ra ánh sáng chiếu vào đồng xu.'],'Tia sáng từ đồng xu ra không khí bị lệch xa pháp tuyến nên tới được mắt.'],
  dua:['TH','Cắm một chiếc đũa thẳng nghiêng vào cốc nước, nhìn từ phía trên thấy đũa như bị gãy tại mặt nước. Nguyên nhân là do hiện tượng','khúc xạ ánh sáng.',['phản xạ ánh sáng.','tán sắc ánh sáng.','truyền thẳng của ánh sáng.'],'Ánh sáng từ phần đũa trong nước bị khúc xạ khi ra không khí.'],
  ho:['TH','Nhìn từ trên bờ xuống, ta thấy đáy hồ nước trong','nông hơn thực tế.',['sâu hơn thực tế.','đúng bằng độ sâu thực tế.','phẳng hơn và sâu gấp đôi thực tế.'],'Do khúc xạ, ảnh của đáy hồ được nâng lên gần mặt nước.'],
  khong:['TH','Trường hợp nào sau đây tia sáng <b>không</b> bị gãy khúc khi truyền từ không khí vào nước?','Tia tới vuông góc với mặt nước.',['Tia tới hợp với mặt nước góc 30°.','Tia tới có góc tới 45°.','Tia tới có góc tới 60°.'],'Góc tới bằng 0° thì tia sáng truyền thẳng.'],
  nmax:['NB','Tốc độ ánh sáng trong chất nào sau đây là nhỏ nhất?','Kim cương (chiết suất 2,42).',['Nước (chiết suất 1,33).','Thuỷ tinh (chiết suất 1,5).','Không khí (chiết suất 1).'],'v = c/n, chiết suất càng lớn thì tốc độ càng nhỏ.']
});
const KX5=tich([30,40,45,50,60,70],[1.31,1.33,1.36,1.5,1.6]).map(([i,n])=>[i,n,asinD(sinD(i)/n)]);
const NR5=[[60,40],[45,28],[30,19],[50,31],[60,35],[40,25],[70,45],[45,32],[30,22],[80,41]];
BT(5,{
  n:['TH',r=>{const [i,rr2]=r.pick(NR5),a=sinD(i)/sinD(rr2);return{d:`Chiếu một tia sáng từ không khí vào một chất lỏng trong suốt với góc tới ${i}° thì góc khúc xạ là ${rr2}°.`,h:'chiết suất của chất lỏng',a,u:'',tr:2,w:[sinD(rr2)/sinD(i),i/rr2,a+.25],s:`n = sin ${i}°/sin ${rr2}° = ${so(lam(sinD(i),3))}/${so(lam(sinD(rr2),3))} ≈ ${so(lam(a,2))}.`}}],
  r:['TH',r=>{const [i,n,x]=r.pick(KX5);return{d:`Chiếu một tia sáng từ không khí (chiết suất 1) vào môi trường trong suốt có chiết suất ${so(n)} với góc tới ${i}°.`,h:'góc khúc xạ',a:x,u:DEG,tr:0,w:[i/n,i,90-x],s:`sin r = sin ${i}°/${so(n)} ≈ ${so(lam(sinD(i)/n,3))}, suy ra r ≈ ${so(lam(x,0))}°.`}}],
  i:['VD',r=>{const [n,x]=r.pick(tich([1.33,1.5,1.36],[20,25,30,35]));const a=asinD(n*sinD(x));return{d:`Tia sáng truyền từ không khí (chiết suất 1) vào môi trường có chiết suất ${so(n)} thì góc khúc xạ là ${x}°.`,h:'góc tới',a,u:DEG,tr:0,w:[n*x,asinD(sinD(x)/n),x],s:`sin i = ${so(n)}·sin ${x}° ≈ ${so(lam(n*sinD(x),3))}, suy ra i ≈ ${so(lam(a,0))}°.`}}],
  nv:['NB',r=>{const v=r.pick([1.2,1.25,1.5,1.6,2,2.4,2.5]);return{d:`Tốc độ ánh sáng trong một môi trường trong suốt là ${so(v)}·${mu(8)} ${MS}. Lấy tốc độ ánh sáng trong chân không là ${C8}.`,h:'chiết suất của môi trường đó',a:3/v,u:'',w:[v/3,3*v,3-v],tr:tk(3/v)?null:2,s:`n = c/v = 3/${so(v)} ${tk(3/v)?'=':'≈'} ${so(lam(3/v,2))}.`}}],
  vn:['TH',r=>{const [t,n]=r.pick(CS);return{d:`Chiết suất của ${t} là ${so(n)}. Lấy tốc độ ánh sáng trong chân không là ${C8}.`,h:`tốc độ ánh sáng trong ${t} (đơn vị: ${mu(8)} ${MS})`,nq:`Tốc độ ánh sáng trong ${t} xấp xỉ bằng`,a:3/n,u:'',tr:2,w:[3*n,n,3/n+.6],s:`v = c/n = 3·10⁸/${so(n)} ${gan(3/n,lam(3/n,2))?'=':'≈'} ${so(lam(3/n,2))}·10⁸ m/s.`}},'tln'],
  ra:['VD',r=>{const [n,i]=r.pick(tich([1.33,1.5,1.36],[15,20,25,30,35]).filter(([n,i])=>n*sinD(i)<.95));const a=asinD(n*sinD(i));return{d:`Một tia sáng truyền từ môi trường có chiết suất ${so(n)} ra không khí (chiết suất 1) với góc tới ${i}°.`,h:'góc khúc xạ',a,u:DEG,tr:0,w:[asinD(sinD(i)/n),i,n*i-3],s:`sin r = ${so(n)}·sin ${i}° ≈ ${so(lam(n*sinD(i),3))}, suy ra r ≈ ${so(lam(a,0))}°.`}}],
  lech:['VD',r=>{const [i,n,x]=r.pick(KX5.filter(([i])=>i>=45));const R0=lam(x,0);return{d:`Một tia sáng truyền từ không khí (chiết suất 1) vào môi trường có chiết suất ${so(n)} với góc tới ${i}°.`,h:'góc lệch giữa tia khúc xạ và phương của tia tới',a:i-x,u:DEG,tr:0,w:[x,i+x,90-x],s:`r ≈ ${so(lam(x,1))}°; góc lệch D = i − r ≈ ${so(lam(i-x,0))}°.`}}],
  hodo:['VDC',r=>{const [h,i,n]=r.pick(tich([1,1.2,1.5,2],[45,60,50],[1.33]));const x=asinD(sinD(i)/n),a=h*Math.tan(x*Math.PI/180);return{d:`Một bể nước phẳng, nước sâu ${so(h)} m. Một tia sáng chiếu tới mặt nước với góc tới ${i}°. Chiết suất của nước là ${so(n)}, của không khí là 1.`,h:'khoảng cách từ vệt sáng ở đáy bể đến chân đường vuông góc hạ từ điểm tới xuống đáy bể',a,u:'m',tr:2,w:[h*Math.tan(i*Math.PI/180),h*sinD(x),h/Math.tan(x*Math.PI/180)],s:`sin r = sin ${i}°/1,33 nên r ≈ ${so(lam(x,1))}°; khoảng cách = ${so(h)}·tan r ≈ ${so(lam(a,2))} m.`}}]
});
NX(5,{
  hinh:['NB',r=>{const x=r.pick([['tia tới','SI',['IK','NN′','KI']],['tia khúc xạ','IK',['SI','NN′','IN']],['pháp tuyến tại điểm tới','NN′',['SI','IK','SK']]]),[i,k]=r.pick([[50,31],[60,36],[45,28]]);return{q:`Hình vẽ biểu diễn tia sáng truyền từ không khí vào thuỷ tinh. Trong hình, ${x[0]} là${hinhKX(i,k,{tren:'Không khí',duoi:'Thuỷ tinh'})}`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:'SI là tia tới, IK là tia khúc xạ, NN′ là pháp tuyến, I là điểm tới.'}}],
  chon:['TH',r=>{const g=r.chance(.5),S=r.shuffle(['(1)','(2)','(3)']),i=g?50:32,D=g?[31,50,68]:[50,32,15];return{q:`Một tia sáng SI truyền xiên góc từ ${g?'không khí vào nước':'nước ra không khí'}. Trong các tia (1), (2), (3) ở hình vẽ, chỉ có một tia khúc xạ được vẽ đúng, đó là${hinhKX(i,0,{tren:g?'Không khí':'Nước',duoi:g?'Nước':'Không khí',so:D.map((x,k)=>[x,S[k]])})}`,a:`tia ${S[0]}.`,w:[`tia ${S[1]}.`,`tia ${S[2]}.`,'cả ba tia.'],s:g?'Từ không khí vào nước, góc khúc xạ nhỏ hơn góc tới, tia khúc xạ lệch lại gần pháp tuyến.':'Từ nước ra không khí, góc khúc xạ lớn hơn góc tới, tia khúc xạ lệch xa pháp tuyến.'}}],
  goc:['TH',r=>{const [i,k]=r.pick([[60,40],[45,32],[50,35],[70,45]]);return{q:`Tia sáng truyền từ môi trường 1 sang môi trường 2 với góc tới ${i}°, góc khúc xạ ${k}°. Kết luận nào sau đây đúng?`,a:'Chiết suất của môi trường 2 lớn hơn chiết suất của môi trường 1.',w:['Chiết suất của môi trường 2 nhỏ hơn chiết suất của môi trường 1.','Hai môi trường có chiết suất bằng nhau.','Tốc độ ánh sáng trong môi trường 2 lớn hơn trong môi trường 1.'],s:'r < i nên tia khúc xạ lệch lại gần pháp tuyến, môi trường 2 có chiết suất lớn hơn, tốc độ ánh sáng nhỏ hơn.'}}],
  mp:['TH',r=>{const g=r.pick([20,25,35,40,50,65]);return{q:`Tia sáng từ không khí chiếu tới mặt nước, tia tới hợp với mặt nước góc ${g}°. Góc tới bằng`,a:`${90-g}°.`,w:[`${g}°.`,`${180-g}°.`,`${2*g}°.`],s:`Góc tới tính so với pháp tuyến: 90° − ${g}° = ${90-g}°.`}}]
});
DB(5,{
  d1:['TH',r=>{const [i,k]=r.pick([[60,40],[45,32],[50,31],[60,35]]),n=sinD(i)/sinD(k);return{d:`Một tia sáng truyền từ không khí vào một khối chất trong suốt như hình vẽ, góc tới ${i}°, góc khúc xạ ${k}°. Chiết suất của không khí là 1.${hinhKX(i,k,{tren:'Không khí',duoi:'Chất trong suốt',goc:1})}`,i:[
    ['SI là tia tới, IK là tia khúc xạ.','IK là tia tới, SI là tia khúc xạ.','Ánh sáng truyền theo chiều mũi tên từ S đến I rồi đến K.'],
    ['Tia khúc xạ lệch lại gần pháp tuyến hơn so với tia tới.','Tia khúc xạ lệch xa pháp tuyến hơn so với tia tới.',`${k}° < ${i}°.`],
    [`Chiết suất của chất trong suốt xấp xỉ ${so(lam(n,2))}.`,`Chiết suất của chất trong suốt xấp xỉ ${so(lam(1/n,2))}.`,`n = sin ${i}°/sin ${k}° ≈ ${so(lam(n,2))}.`],
    ['Tăng góc tới thì góc khúc xạ cũng tăng.','Tăng góc tới thì góc khúc xạ giảm.','sin r = sin i/n nên r tăng khi i tăng.']]}}],
  d2:['VD',r=>{const [t,n]=r.pick(CS.slice(0,2)),i=r.pick([30,45,60]),x=asinD(sinD(i)/n);return{d:`Chiếu tia sáng từ không khí (chiết suất 1) vào ${t} có chiết suất ${so(n)} với góc tới ${i}°. Tốc độ ánh sáng trong không khí lấy bằng ${C8}.`,i:[
    [`Tốc độ ánh sáng trong ${t} nhỏ hơn trong không khí.`,`Tốc độ ánh sáng trong ${t} lớn hơn trong không khí.`,`v = c/n = c/${so(n)}.`],
    [`Góc khúc xạ xấp xỉ ${so(lam(x,0))}°.`,`Góc khúc xạ xấp xỉ ${so(lam(90-x,0))}°.`,`sin r = sin ${i}°/${so(n)} ≈ ${so(lam(sinD(i)/n,3))}.`],
    ['Tia khúc xạ và tia tới cùng nằm trong một mặt phẳng.','Tia khúc xạ và tia tới nằm trong hai mặt phẳng vuông góc với nhau.','Tia khúc xạ nằm trong mặt phẳng tới.'],
    [`Nếu chiếu tia sáng vuông góc với mặt phân cách thì tia sáng truyền thẳng vào ${t}.`,`Nếu chiếu tia sáng vuông góc với mặt phân cách thì tia sáng không truyền được vào ${t}.`,'i = 0° thì r = 0°.']]}}]
});
TA(5,{
  t1:['TH',r=>{const [i,k]=r.pick(NR5.slice(0,8)),n=sinD(i)/sinD(k);return{d:`Chiếu một tia sáng từ không khí vào một chất lỏng với góc tới ${i}° thì góc khúc xạ là ${k}°.`,p:[
    ['Tính chiết suất của chất lỏng.',[['n = sin i/sin r',.25],[`n = sin ${i}°/sin ${k}° ≈ ${so(lam(n,2))}`,.25]]],
    [`Tính tốc độ ánh sáng trong chất lỏng đó. Lấy c = 3·${mu(8)} m/s.`,[['v = c/n',.25],[`v ≈ 3·10⁸/${so(lam(n,2))} ≈ ${so(lam(3/lam(n,2),2))}·10⁸ m/s`,.25]]]]}}],
  t2:['VD',r=>{const [i,n,x]=r.pick(KX5.filter(([i,n])=>i>=40&&n!==1.31&&n!==1.6));return{d:`Một tia sáng truyền từ không khí (chiết suất 1) vào môi trường trong suốt có chiết suất ${so(n)} với góc tới ${i}°.`,p:[
    ['Tính góc khúc xạ (làm tròn đến độ).',[[`sin r = sin ${i}°/${so(n)} ≈ ${so(lam(sinD(i)/n,3))}`,.25],[`r ≈ ${so(lam(x,0))}°`,.25]]],
    ['Vẽ hình biểu diễn tia tới, pháp tuyến, tia khúc xạ; nhận xét tia khúc xạ lệch lại gần hay ra xa pháp tuyến.',[['Vẽ đúng tia tới, pháp tuyến, tia khúc xạ ở bên kia pháp tuyến, có mũi tên chỉ chiều',.25],['r < i nên tia khúc xạ lệch lại gần pháp tuyến',.25]]]]}}]
});

/* ---------------- Bài 6. Phản xạ toàn phần ---------------- */
LT(6,'ht','NB','hiện tượng phản xạ toàn phần',[
  ['Phản xạ toàn phần là hiện tượng toàn bộ tia tới bị phản xạ tại mặt phân cách giữa hai môi trường trong suốt.','Phản xạ toàn phần là hiện tượng toàn bộ tia tới truyền qua mặt phân cách giữa hai môi trường trong suốt.','Khi phản xạ toàn phần không có tia khúc xạ.'],
  ['Khi xảy ra phản xạ toàn phần thì không có tia khúc xạ.','Khi xảy ra phản xạ toàn phần thì vẫn có tia khúc xạ rất sáng.','Toàn bộ ánh sáng bị phản xạ trở lại.'],
  ['Phản xạ toàn phần chỉ xảy ra khi ánh sáng truyền từ môi trường có chiết suất lớn tới môi trường có chiết suất nhỏ hơn.','Phản xạ toàn phần chỉ xảy ra khi ánh sáng truyền từ môi trường có chiết suất nhỏ tới môi trường có chiết suất lớn hơn.','Điều kiện thứ nhất: n₁ > n₂.'],
  ['Phản xạ toàn phần chỉ xảy ra khi góc tới lớn hơn hoặc bằng góc tới hạn.','Phản xạ toàn phần chỉ xảy ra khi góc tới nhỏ hơn góc tới hạn.','Điều kiện thứ hai: i ≥ ith.'],
  ['Khi góc tới bằng góc tới hạn thì góc khúc xạ bằng 90°.','Khi góc tới bằng góc tới hạn thì góc khúc xạ bằng 0°.','Đó là cách xác định góc tới hạn.'],
  ['Sợi quang dẫn ánh sáng nhờ hiện tượng phản xạ toàn phần.','Sợi quang dẫn ánh sáng nhờ hiện tượng tán sắc ánh sáng.','Ánh sáng phản xạ toàn phần nhiều lần ở mặt tiếp xúc giữa lõi và vỏ.']]);
LT(6,'ud','TH','sự truyền ánh sáng từ thuỷ tinh ra không khí và ứng dụng của phản xạ toàn phần',[
  ['Khi tăng góc tới từ 0° đến góc tới hạn, tia khúc xạ mờ dần và tia phản xạ sáng dần.','Khi tăng góc tới từ 0° đến góc tới hạn, tia khúc xạ sáng dần và tia phản xạ mờ dần.','Kết quả thí nghiệm với bản bán trụ thuỷ tinh.'],
  ['Khi ánh sáng truyền xiên góc từ thuỷ tinh ra không khí mà có tia khúc xạ, góc khúc xạ lớn hơn góc tới.','Khi ánh sáng truyền xiên góc từ thuỷ tinh ra không khí mà có tia khúc xạ, góc khúc xạ nhỏ hơn góc tới.','Chiết suất của không khí nhỏ hơn của thuỷ tinh.'],
  ['Lõi của sợi quang có chiết suất lớn hơn lớp vỏ bao quanh.','Lõi của sợi quang có chiết suất nhỏ hơn lớp vỏ bao quanh.','Có như vậy mới xảy ra phản xạ toàn phần ở mặt tiếp xúc lõi – vỏ.'],
  ['Trên đường nhựa nóng, lớp không khí sát mặt đường có chiết suất nhỏ hơn lớp không khí phía trên.','Trên đường nhựa nóng, lớp không khí sát mặt đường có chiết suất lớn hơn lớp không khí phía trên.','Nhiệt độ càng cao thì chiết suất của không khí càng nhỏ.'],
  ['Hiện tượng thấy mặt đường nhựa như có nước khi trời nắng nóng có liên quan đến phản xạ toàn phần.','Hiện tượng thấy mặt đường nhựa như có nước khi trời nắng nóng là do nước ngầm dâng lên.','Đó là hiện tượng ảo ảnh do tia sáng bị phản xạ toàn phần ở lớp khí nóng sát mặt đường.'],
  ['Ánh sáng truyền từ không khí vào nước thì không thể xảy ra phản xạ toàn phần.','Ánh sáng truyền từ không khí vào nước với góc tới lớn sẽ bị phản xạ toàn phần.','Không khí có chiết suất nhỏ hơn nước nên không thoả mãn điều kiện n₁ > n₂.']]);
HD(6,{
  ct:['NB','Ánh sáng truyền từ môi trường có chiết suất n₁ tới môi trường có chiết suất n₂ nhỏ hơn. Góc tới hạn phản xạ toàn phần được tính bởi',`sin ${ITH} = ${fr(N2,N1)}.`,[`sin ${ITH} = ${fr(N1,N2)}.`,`sin ${ITH} = ${N1}${N2}.`,`sin ${ITH} = ${N1} ${MINUS} ${N2}.`],'Khi r = 90°: n₁sin ith = n₂.'],
  dk:['NB','Điều kiện để xảy ra phản xạ toàn phần khi ánh sáng truyền từ môi trường 1 (chiết suất n₁) tới môi trường 2 (chiết suất n₂) là',`${N1} > ${N2} và ${ii} ≥ ${ITH}.`,[`${N1} < ${N2} và ${ii} ≥ ${ITH}.`,`${N1} > ${N2} và ${ii} < ${ITH}.`,`${N1} < ${N2} và ${ii} < ${ITH}.`],'Cần đủ cả hai điều kiện về chiết suất và về góc tới.'],
  cap:['NB','Cáp quang dùng để truyền dữ liệu hoạt động dựa trên hiện tượng','phản xạ toàn phần.',['tán sắc ánh sáng.','cảm ứng điện từ.','khúc xạ ánh sáng qua lăng kính.'],'Ánh sáng phản xạ toàn phần nhiều lần trong lõi sợi quang.'],
  kc:['TH','Kim cương được mài thành nhiều mặt có thể sáng lấp lánh chủ yếu vì','kim cương có chiết suất lớn, góc tới hạn nhỏ nên ánh sáng dễ bị phản xạ toàn phần nhiều lần bên trong.',['kim cương tự phát ra ánh sáng.','kim cương hấp thụ hết ánh sáng chiếu tới.','kim cương có chiết suất nhỏ hơn không khí.'],'Góc tới hạn của kim cương so với không khí chỉ khoảng 24°.'],
  yte:['TH','Dụng cụ nào sau đây ứng dụng phản xạ toàn phần?','Ống nội soi dùng sợi quang trong y học.',['Gương phẳng soi hằng ngày.','Pin mặt trời.','Kính lúp.'],'Ống nội soi dùng sợi quang để dẫn ánh sáng và hình ảnh.'],
  khong:['TH','Ánh sáng truyền theo cách nào sau đây <b>không</b> thể xảy ra phản xạ toàn phần?','Từ không khí vào thuỷ tinh.',['Từ thuỷ tinh ra không khí.','Từ nước ra không khí.','Từ kim cương ra nước.'],'Không khí có chiết suất nhỏ hơn thuỷ tinh.'],
  tn41:['TH','Chiếu ánh sáng từ bản bán trụ thuỷ tinh ra không khí, góc tới hạn là 41°. Khi góc tới là 60° thì','chỉ có tia phản xạ, không có tia khúc xạ.',['chỉ có tia khúc xạ, không có tia phản xạ.','có cả tia khúc xạ và tia phản xạ.','không có tia phản xạ và tia khúc xạ.'],'60° > 41° và ánh sáng truyền từ thuỷ tinh ra không khí nên có phản xạ toàn phần.']
});
const TH6=[['thuỷ tinh',1.5],['nước',1.33],['kim cương',2.42],['thuỷ tinh flint',1.65],['nhựa trong suốt',1.49],['nước đá',1.31],['rượu etylic',1.36]];
BT(6,{
  th:['TH',r=>{const [t,n]=r.pick(TH6),a=asinD(1/n);return{d:`Một tia sáng truyền từ ${t} (chiết suất ${so(n)}) ra không khí (chiết suất 1).`,h:'góc tới hạn phản xạ toàn phần',a,u:DEG,tr:0,w:[90-a,90/n,45],s:`sin ith = 1/${so(n)} ≈ ${so(lam(1/n,3))}, suy ra ith ≈ ${so(lam(a,0))}°.`}}],
  th2:['VD',r=>{const [a1,n1,a2,n2]=r.pick([['thuỷ tinh',1.5,'nước',1.33],['kim cương',2.42,'nước',1.33],['thuỷ tinh flint',1.65,'nước',1.33],['kim cương',2.42,'thuỷ tinh',1.5],['lõi sợi quang',1.6,'lớp vỏ',1.4]]),a=asinD(n2/n1);return{d:`Một tia sáng truyền từ ${a1} (chiết suất ${so(n1)}) tới mặt phân cách với ${a2} (chiết suất ${so(n2)}).`,h:'góc tới hạn phản xạ toàn phần',a,u:DEG,tr:0,w:[90-a,asinD(1/n1),asinD(1/n2)],s:`sin ith = ${so(n2)}/${so(n1)} ≈ ${so(lam(n2/n1,3))}, suy ra ith ≈ ${so(lam(a,0))}°.`}}],
  n:['TH',r=>{const g=r.pick([24,30,35,38,40,42,45,48]),a=1/sinD(g);return{d:`Góc tới hạn phản xạ toàn phần khi ánh sáng truyền từ một chất trong suốt ra không khí (chiết suất 1) là ${g}°.`,h:'chiết suất của chất đó',a,u:'',tr:tk(a)?null:2,w:[sinD(g),1/Math.cos(g*Math.PI/180),a+.4],s:`n = 1/sin ${g}° ${tk(a)?'=':'≈'} ${so(lam(a,2))}.`}}],
  r:['TH',r=>{const [n,i]=r.pick([[1.33,30],[1.33,40],[1.5,30],[1.5,25],[1.33,45],[1.5,35],[1.36,30]]),a=asinD(n*sinD(i));return{d:`Chiếu một tia sáng từ môi trường trong suốt có chiết suất ${so(n)} tới mặt phân cách với không khí (chiết suất 1), góc tới ${i}°.`,h:'góc khúc xạ trong không khí',a,u:DEG,tr:0,w:[asinD(sinD(i)/n),i,90-a],s:`sin r = ${so(n)}·sin ${i}° ${i===30?'=':'≈'} ${so(lam(n*sinD(i),3))} < 1 nên có tia khúc xạ, r ≈ ${so(lam(a,0))}°.`}}],
  px:['TH',r=>{const [n,i]=r.pick(tich([1.5,1.6,1.65],[45,50,55,60,65,70]));return{d:`Một tia sáng truyền trong thuỷ tinh (chiết suất ${so(n)}) tới mặt phân cách với không khí (chiết suất 1) với góc tới ${i}°.`,h:'góc phản xạ',a:i,u:DEG,w:[90-i,asinD(sinD(i)/n),asinD(1/n)],s:`Góc tới hạn: ith ≈ ${so(lam(asinD(1/n),0))}° < ${i}° nên có phản xạ toàn phần; góc phản xạ bằng góc tới: ${i}°.`}}],
  den:['VDC',r=>{const h=r.pick([.5,.8,1,1.2,1.5,2,2.5,3]),a=h*Math.tan(asinD(1/1.33)*Math.PI/180);return{d:`Một bóng đèn nhỏ đặt ở đáy bể nước sâu ${so(h)} m. Chiết suất của nước là 1,33, của không khí là 1.`,h:'bán kính nhỏ nhất của tấm bìa tròn nổi trên mặt nước (tâm ở ngay trên đèn) để không có tia sáng nào từ đèn ló ra không khí',a,u:'m',tr:2,w:[h*sinD(asinD(1/1.33)),h,h/Math.tan(asinD(1/1.33)*Math.PI/180)],s:`sin ith = 1/1,33 nên ith ≈ 48,8°; R = h·tan ith = ${so(h)}·tan 48,8° ≈ ${so(lam(a,2))} m.`}}]
});
NX(6,{
  co:['TH',r=>{const [t,n]=r.pick(TH6),g=lam(asinD(1/n),0),co=r.chance(.5),i=co?g+r.int(5,20):g-r.int(5,15);return{q:`Góc tới hạn phản xạ toàn phần khi ánh sáng truyền từ ${t} ra không khí khoảng ${g}°. Chiếu một tia sáng từ ${t} ra không khí với góc tới ${i}° thì`,a:co?'tia sáng bị phản xạ toàn phần, không có tia khúc xạ.':'có cả tia khúc xạ và tia phản xạ.',w:[co?'có cả tia khúc xạ và tia phản xạ.':'tia sáng bị phản xạ toàn phần, không có tia khúc xạ.','tia sáng truyền thẳng, không đổi hướng.','góc khúc xạ nhỏ hơn góc tới.'],s:co?`${i}° > ${g}° nên có phản xạ toàn phần.`:`${i}° < ${g}° nên vẫn có tia khúc xạ, góc khúc xạ lớn hơn góc tới.`}}],
  hinh:['TH',r=>{const px=r.chance(.5);return{q:`Hình vẽ biểu diễn tia sáng SI truyền từ thuỷ tinh tới mặt phân cách với không khí. Nhận xét nào sau đây đúng?${px?hinhKX(56,0,{tren:'Thuỷ tinh',duoi:'Không khí',pxtp:1,goc:1}):hinhKX(28,45,{tren:'Thuỷ tinh',duoi:'Không khí',px:1,goc:1})}`,a:px?'Góc tới lớn hơn hoặc bằng góc tới hạn.':'Góc tới nhỏ hơn góc tới hạn.',w:[px?'Góc tới nhỏ hơn góc tới hạn.':'Góc tới lớn hơn góc tới hạn.','Chiết suất của thuỷ tinh nhỏ hơn của không khí.','Góc khúc xạ nhỏ hơn góc tới.'],s:px?'Chỉ có tia phản xạ nên xảy ra phản xạ toàn phần, i ≥ ith.':'Vẫn còn tia khúc xạ nên i < ith.'}}],
  xep:['VD',r=>{const L=r.shuffle(TH6.filter(x=>x[1]!==1.49)).slice(0,4).sort((a,b)=>b[1]-a[1]);return{q:`Cho chiết suất của một số chất: ${r.shuffle(L).map(x=>`${x[0]} ${so(x[1])}`).join('; ')}. Khi ánh sáng truyền từ chất đó ra không khí, chất nào có góc tới hạn nhỏ nhất?`,a:hoa1(L[0][0])+'.',w:L.slice(1).map(x=>hoa1(x[0])+'.'),s:`sin ith = 1/n nên chiết suất lớn nhất (${so(L[0][1])}) thì góc tới hạn nhỏ nhất.`}}]
});
DB(6,{
  d1:['TH',r=>{const [i,j]=r.pick([[30,60],[25,50],[35,45],[20,70]]);return{d:'Chiếu tia sáng từ thuỷ tinh (chiết suất 1,5) tới mặt phân cách với không khí (chiết suất 1).',i:[
    ['Góc tới hạn phản xạ toàn phần xấp xỉ 42°.','Góc tới hạn phản xạ toàn phần xấp xỉ 48°.','sin ith = 1/1,5 ≈ 0,667 nên ith ≈ 42°.'],
    [`Khi góc tới bằng ${i}° thì có tia khúc xạ ra không khí.`,`Khi góc tới bằng ${i}° thì không có tia khúc xạ ra không khí.`,`${i}° < 42°.`],
    [`Khi góc tới bằng ${i}° thì góc khúc xạ lớn hơn ${i}°.`,`Khi góc tới bằng ${i}° thì góc khúc xạ nhỏ hơn ${i}°.`,'Ánh sáng truyền sang môi trường có chiết suất nhỏ hơn.'],
    [`Khi góc tới bằng ${j}° thì xảy ra phản xạ toàn phần.`,`Khi góc tới bằng ${j}° thì tia sáng vẫn ló ra không khí.`,`${j}° > 42°.`]]}}],
  d2:['VD',r=>{const [a,b]=r.pick([[1.6,1.4],[1.5,1.4],[1.62,1.52],[1.48,1.46]]),g=asinD(b/a);return{d:`Một sợi quang có lõi chiết suất ${so(a)}, lớp vỏ chiết suất ${so(b)}.`,i:[
    ['Ánh sáng truyền trong lõi sợi quang nhờ phản xạ toàn phần nhiều lần.','Ánh sáng truyền trong lõi sợi quang nhờ khúc xạ ra ngoài lớp vỏ.','Đó là nguyên lí hoạt động của sợi quang.'],
    [`Góc tới hạn ở mặt tiếp xúc giữa lõi và vỏ xấp xỉ ${so(lam(g,0))}°.`,`Góc tới hạn ở mặt tiếp xúc giữa lõi và vỏ xấp xỉ ${so(lam(90-g,0))}°.`,`sin ith = ${so(b)}/${so(a)} ≈ ${so(lam(b/a,3))}.`],
    ['Nếu đổi chất làm lõi và chất làm vỏ cho nhau thì sợi quang không dẫn sáng bằng phản xạ toàn phần được nữa.','Nếu đổi chất làm lõi và chất làm vỏ cho nhau thì sợi quang vẫn dẫn sáng bằng phản xạ toàn phần như cũ.','Khi đó chiết suất của lõi nhỏ hơn của vỏ.'],
    ['Sợi quang được dùng trong truyền dữ liệu và trong ống nội soi.','Sợi quang được dùng để đốt nóng dây tóc bóng đèn.','Đó là các ứng dụng trong công nghệ thông tin và y học.']]}}]
});
TA(6,{
  t1:['TH',r=>{const [t,n,i]=r.pick([['nước',1.33,60],['thuỷ tinh',1.5,45],['thuỷ tinh',1.5,60],['nước',1.33,55],['rượu etylic',1.36,60]]),g=asinD(1/n);return{d:`Chiếu một tia sáng từ ${t} (chiết suất ${so(n)}) tới mặt phân cách với không khí (chiết suất 1).`,p:[
    ['Tính góc tới hạn phản xạ toàn phần (làm tròn đến độ).',[[`sin ith = 1/${so(n)} ≈ ${so(lam(1/n,3))}`,.25],[`ith ≈ ${so(lam(g,0))}°`,.25]]],
    [`Khi góc tới bằng ${i}° thì có tia khúc xạ không? Vì sao?`,[['Không có tia khúc xạ',.25],[`Ánh sáng truyền từ môi trường có chiết suất lớn sang nhỏ và ${i}° > ${so(lam(g,0))}° nên xảy ra phản xạ toàn phần`,.25]]]]}}],
  t2:['VD',()=>({d:'Khi đi trên đường nhựa vào ngày nắng nóng, ta thường thấy phía xa trên mặt đường như có vũng nước, nhưng khi đến gần thì mặt đường khô ráo.',p:[
    ['Chiết suất của lớp không khí sát mặt đường và lớp không khí phía trên khác nhau thế nào? Vì sao?',[['Lớp không khí sát mặt đường có nhiệt độ cao hơn',.25],['Nhiệt độ càng cao, chiết suất càng nhỏ nên lớp sát mặt đường có chiết suất nhỏ hơn',.25]]],
    ['Giải thích hiện tượng trên.',[['Tia sáng từ vật ở xa truyền xuống bị khúc xạ dần, góc tới tăng dần đến khi vượt góc tới hạn thì phản xạ toàn phần hắt lên tới mắt',.25],['Mắt thấy ảnh của vật (bầu trời, cây cối) như phản chiếu trên mặt nước nên có cảm giác mặt đường có nước',.25]]]]})]
});

/* ---------------- Bài 7. Lăng kính ---------------- */
LT(7,'lk','NB','lăng kính và sự truyền ánh sáng qua lăng kính',[
  ['Lăng kính là một khối trong suốt, đồng chất, thường có dạng lăng trụ tam giác.','Lăng kính là một tấm kính phẳng tráng bạc ở mặt sau.','Tấm kính phẳng tráng bạc là gương phẳng.'],
  ['Góc chiết quang là góc hợp bởi hai mặt bên của lăng kính.','Góc chiết quang là góc hợp bởi mặt bên và mặt đáy của lăng kính.','Góc chiết quang A là góc ở đỉnh của lăng kính.'],
  ['Lăng kính được đặc trưng bởi góc chiết quang và chiết suất của chất làm lăng kính.','Lăng kính được đặc trưng bởi khối lượng và trọng lượng của nó.','Về phương diện quang học chỉ cần A và n.'],
  ['Tia sáng truyền từ không khí qua lăng kính thuỷ tinh cho tia ló lệch về phía đáy so với tia tới.','Tia sáng truyền từ không khí qua lăng kính thuỷ tinh cho tia ló lệch về phía đỉnh so với tia tới.','Tia ló luôn lệch về phía đáy lăng kính khi lăng kính đặt trong không khí.'],
  ['Góc lệch là góc hợp bởi tia tới và tia ló.','Góc lệch là góc hợp bởi tia tới và mặt đáy.','Góc lệch D cho biết tia sáng bị lệch bao nhiêu so với phương ban đầu.'],
  ['Khi đi từ không khí vào lăng kính thuỷ tinh, tia khúc xạ lệch lại gần pháp tuyến hơn tia tới.','Khi đi từ không khí vào lăng kính thuỷ tinh, tia khúc xạ lệch xa pháp tuyến hơn tia tới.','Chiết suất của thuỷ tinh lớn hơn của không khí.']]);
LT(7,'ts','NB','hiện tượng tán sắc ánh sáng',[
  ['Khi chiếu chùm ánh sáng trắng hẹp qua lăng kính, ta thu được dải màu từ đỏ đến tím.','Khi chiếu chùm ánh sáng trắng hẹp qua lăng kính, ta chỉ thu được ánh sáng màu trắng.','Lăng kính tách các chùm sáng màu có sẵn trong ánh sáng trắng.'],
  ['Ánh sáng đơn sắc không bị tán sắc khi đi qua lăng kính.','Ánh sáng đơn sắc bị tách thành nhiều màu khi đi qua lăng kính.','Ánh sáng đơn sắc chỉ có một màu nhất định.'],
  ['Ánh sáng tím bị lệch nhiều hơn ánh sáng đỏ khi đi qua cùng một lăng kính.','Ánh sáng đỏ bị lệch nhiều hơn ánh sáng tím khi đi qua cùng một lăng kính.','Chiết suất của lăng kính đối với tia tím lớn nhất, đối với tia đỏ nhỏ nhất.'],
  ['Ánh sáng mặt trời là hỗn hợp của nhiều ánh sáng màu khác nhau.','Ánh sáng mặt trời là ánh sáng đơn sắc màu trắng.','Ánh sáng mặt trời bị tán sắc khi qua lăng kính.'],
  ['Cầu vồng được tạo ra do ánh sáng mặt trời bị khúc xạ, phản xạ và tán sắc trong các giọt nước.','Cầu vồng được tạo ra do các đám mây tự phát ra ánh sáng màu.','Các giọt nước mưa đóng vai trò như lăng kính.'],
  ['Lăng kính chỉ tách các màu có sẵn trong ánh sáng trắng.','Lăng kính nhuộm màu cho ánh sáng trắng.','Nếu lăng kính nhuộm màu thì ánh sáng đơn sắc qua lăng kính cũng phải đổi màu.']]);
LT(7,'mau','TH','màu sắc của vật',[
  ['Dưới ánh sáng trắng, vật có màu nào thì phản xạ mạnh ánh sáng màu đó.','Dưới ánh sáng trắng, vật có màu nào thì hấp thụ mạnh ánh sáng màu đó.','Vật hấp thụ các màu còn lại và phản xạ màu của nó vào mắt ta.'],
  ['Vật màu đen hấp thụ tất cả các ánh sáng màu.','Vật màu đen phản xạ tất cả các ánh sáng màu.','Vật màu đen không có ánh sáng phản xạ.'],
  ['Vật màu trắng phản xạ hầu hết các ánh sáng màu chiếu tới nó.','Vật màu trắng hấp thụ hầu hết các ánh sáng màu chiếu tới nó.','Vật màu trắng phản xạ tốt mọi màu nên ta thấy nó màu trắng.'],
  ['Tấm lọc màu đỏ cho ánh sáng đỏ truyền qua, hấp thụ mạnh các màu khác.','Tấm lọc màu đỏ hấp thụ mạnh ánh sáng đỏ, cho các màu khác truyền qua.','Tấm lọc màu nào thì hấp thụ ít ánh sáng màu đó.'],
  ['Trong phòng tối hoàn toàn, ta không nhìn thấy màu của các vật.','Trong phòng tối hoàn toàn, ta vẫn nhìn thấy đúng màu của các vật.','Không có ánh sáng từ vật truyền vào mắt.'],
  ['Lá cây có màu xanh lục vì phản xạ ánh sáng màu lục.','Lá cây có màu xanh lục vì hấp thụ hết ánh sáng màu lục.','Ánh sáng lục phản xạ từ lá truyền vào mắt ta.']]);
HD(7,{
  dai:['NB','Thứ tự các màu trong quang phổ của ánh sáng trắng là','đỏ, da cam, vàng, lục, lam, chàm, tím.',['đỏ, vàng, da cam, lục, chàm, lam, tím.','tím, đỏ, vàng, lục, lam, da cam, chàm.','đỏ, lục, vàng, da cam, tím, lam, chàm.'],'Dải màu biến đổi liên tục từ đỏ đến tím.'],
  tsan:['NB','Hiện tượng chùm ánh sáng trắng bị tách thành dải màu khi qua lăng kính gọi là hiện tượng','tán sắc ánh sáng.',['phản xạ toàn phần.','phản xạ ánh sáng.','cảm ứng điện từ.'],'Dải màu thu được là quang phổ của ánh sáng trắng.'],
  ntim:['TH','Chiết suất của lăng kính thuỷ tinh có giá trị lớn nhất đối với ánh sáng','tím.',['đỏ.','vàng.','lục.','da cam.'],'Chiết suất tăng dần từ đỏ đến tím.'],
  den:['TH','Ban ngày, ta nhìn thấy một vật có màu đen vì','vật hấp thụ tất cả các ánh sáng màu chiếu tới, ta nhận ra nó nhờ các vật khác xung quanh.',['vật phát ra ánh sáng màu đen truyền vào mắt ta.','vật phản xạ tất cả các ánh sáng màu chiếu tới.','vật cho mọi ánh sáng truyền qua.'],'Không có ánh sáng phản xạ từ vật màu đen vào mắt.'],
  loc:['TH','Chiếu ánh sáng trắng qua tấm lọc màu lục ta thu được ánh sáng màu','lục.',['trắng.','đỏ.','tím.','đen.'],'Tấm lọc màu lục hấp thụ ít ánh sáng lục, hấp thụ mạnh các màu khác.'],
  bia:['TH','Hiện tượng nào sau đây là hiện tượng tán sắc ánh sáng?','Cầu vồng xuất hiện sau cơn mưa.',['Ảnh của cây in trên mặt hồ phẳng lặng.','Đũa cắm trong cốc nước trông như bị gãy.','Bóng của cột cờ in trên sân.'],'Ánh sáng mặt trời bị tán sắc trong các giọt nước.'],
  tnloc:['TH','Dùng kính lọc sắc đỏ chắn chùm ánh sáng trắng rồi cho qua lăng kính thì trên màn thu được','một vệt sáng màu đỏ.',['dải màu từ đỏ đến tím.','một vệt sáng màu trắng.','một vệt sáng màu tím.'],'Qua kính lọc chỉ còn ánh sáng đỏ, là ánh sáng đơn sắc nên không bị tán sắc.']
});
const MAU=['đỏ','lục','lam','vàng','tím'];
BT(7,{
  r1:['TH',r=>{const [n,i]=r.pick(tich([1.41,1.5,1.52,1.6],[30,40,45,50,60])),a=asinD(sinD(i)/n);return{d:`Chiếu một tia sáng đơn sắc từ không khí (chiết suất 1) vào mặt bên của lăng kính có chiết suất ${so(n)} với góc tới ${i}°.`,h:'góc khúc xạ tại mặt bên đó',a,u:DEG,tr:0,w:[i/n,asinD(Math.min(.98,n*sinD(i))),i],s:`sin r = sin ${i}°/${so(n)} ≈ ${so(lam(sinD(i)/n,3))}, r ≈ ${so(lam(a,0))}°.`}}],
  ra:['VD',r=>{const [n,i]=r.pick([[1.5,20],[1.5,30],[1.5,35],[1.41,30],[1.41,40],[1.6,25],[1.6,30]]),a=asinD(n*sinD(i));return{d:`Một tia sáng đơn sắc truyền trong lăng kính có chiết suất ${so(n)} tới mặt bên với góc tới ${i}° rồi ló ra không khí (chiết suất 1).`,h:'góc khúc xạ của tia ló',a,u:DEG,tr:0,w:[asinD(sinD(i)/n),i,90-a],s:`sin r = ${so(n)}·sin ${i}° ≈ ${so(lam(n*sinD(i),3))}, r ≈ ${so(lam(a,0))}°.`}}],
  vg:['VDC',r=>{const [A,n]=r.pick([[30,1.5],[30,1.6],[30,1.41],[25,1.5],[35,1.5],[20,1.6],[40,1.41]]),a=asinD(n*sinD(A));return{d:`Lăng kính có góc chiết quang ${A}°, chiết suất ${so(n)}, đặt trong không khí. Chiếu tia sáng đơn sắc vuông góc với mặt bên thứ nhất, tia sáng tới mặt bên thứ hai rồi ló ra ngoài.`,h:'góc lệch của tia ló so với tia tới',a:a-A,u:DEG,tr:0,w:[a,A,a+A],s:`Tia sáng truyền thẳng qua mặt thứ nhất, tới mặt thứ hai với góc tới ${A}°; sin r = ${so(n)}·sin ${A}°, r ≈ ${so(lam(a,1))}°; góc lệch D = r − ${A}° ≈ ${so(lam(a-A,0))}°.`}}]
});
DEM(7,'dem1','NB','lăng kính và sự tán sắc ánh sáng',[
  ['Ánh sáng trắng là hỗn hợp của nhiều ánh sáng màu.','Ánh sáng trắng là ánh sáng đơn sắc.','Ánh sáng trắng bị tán sắc khi qua lăng kính.'],
  ['Ánh sáng đơn sắc có một màu nhất định.','Ánh sáng đơn sắc gồm nhiều màu trộn lẫn.','Theo định nghĩa ánh sáng đơn sắc.'],
  ['Tia đỏ bị lệch ít nhất trong quang phổ của ánh sáng trắng.','Tia đỏ bị lệch nhiều nhất trong quang phổ của ánh sáng trắng.','Chiết suất đối với tia đỏ nhỏ nhất.'],
  ['Tia ló qua lăng kính đặt trong không khí lệch về phía đáy.','Tia ló qua lăng kính đặt trong không khí lệch về phía đỉnh.','Đó là đặc điểm của lăng kính thuỷ tinh trong không khí.'],
  ['Cầu vồng là một ví dụ của hiện tượng tán sắc ánh sáng.','Cầu vồng là một ví dụ của hiện tượng truyền thẳng ánh sáng.','Ánh sáng mặt trời bị tán sắc trong giọt nước.'],
  ['Giao tuyến của hai mặt bên gọi là cạnh của lăng kính.','Giao tuyến của hai mặt bên gọi là đáy của lăng kính.','Đáy là mặt đối diện với cạnh.']]);
DEM(7,'dem2','TH','màu sắc của vật',[
  ['Dưới ánh sáng trắng, tờ giấy màu đỏ phản xạ mạnh ánh sáng đỏ.','Dưới ánh sáng trắng, tờ giấy màu đỏ hấp thụ mạnh nhất ánh sáng đỏ.','Vật có màu nào thì phản xạ mạnh màu đó.'],
  ['Vật màu đen không phản xạ ánh sáng màu nào.','Vật màu đen phản xạ mọi ánh sáng màu.','Vật màu đen hấp thụ mọi ánh sáng màu.'],
  ['Đặt vật màu lục dưới ánh sáng đỏ thì thấy vật gần như đen.','Đặt vật màu lục dưới ánh sáng đỏ thì vẫn thấy vật màu lục.','Vật màu lục hấp thụ ánh sáng đỏ.'],
  ['Đặt vật màu trắng dưới ánh sáng lam thì thấy vật màu lam.','Đặt vật màu trắng dưới ánh sáng lam thì thấy vật màu đen.','Vật màu trắng phản xạ tốt mọi màu.'],
  ['Mặc áo màu tối dưới trời nắng thường thấy nóng hơn mặc áo màu sáng.','Mặc áo màu tối dưới trời nắng thường thấy mát hơn mặc áo màu sáng.','Áo màu tối hấp thụ ánh sáng mạnh hơn.'],
  ['Tấm lọc màu lam cho ánh sáng lam truyền qua.','Tấm lọc màu lam chỉ cho ánh sáng đỏ truyền qua.','Tấm lọc màu nào thì hấp thụ ít ánh sáng màu đó.']]);
NX(7,{
  mau:['TH',r=>{const [a,b]=r.shuffle(['đỏ','lục','lam']),g=r.pick([0,1,2]);const x=[[`Đặt một tờ giấy màu ${a} dưới ánh sáng ${b} đơn sắc, ta thấy tờ giấy`,'gần như màu đen.',[`màu ${a}.`,`màu ${b}.`,'màu trắng.'],`Tờ giấy màu ${a} hấp thụ ánh sáng ${b} nên hầu như không có ánh sáng phản xạ vào mắt.`],[`Đặt một tờ giấy màu trắng dưới ánh sáng ${b} đơn sắc, ta thấy tờ giấy`,`màu ${b}.`,['màu trắng.','gần như màu đen.',`màu ${a}.`],`Tờ giấy trắng phản xạ tốt mọi ánh sáng màu nên phản xạ ánh sáng ${b}.`],[`Đặt một tờ giấy màu ${a} dưới ánh sáng ${a} đơn sắc, ta thấy tờ giấy`,`màu ${a}.`,['màu trắng.','gần như màu đen.',`màu ${b}.`],`Tờ giấy màu ${a} phản xạ mạnh ánh sáng ${a}.`]][g];return{q:x[0],a:x[1],w:x[2],s:x[3]}}],
  vat:['NB',r=>{const x=r.pick([['cánh hoa hướng dương','vàng'],['lá cây','lục'],['quả cà chua chín','đỏ'],['quả cam chín','da cam']]);return{q:`Dưới ánh sáng mặt trời, ta thấy ${x[0]} có màu ${x[1]} vì nó`,a:`phản xạ ánh sáng màu ${x[1]} và hấp thụ các ánh sáng màu còn lại.`,w:[`hấp thụ ánh sáng màu ${x[1]} và phản xạ các ánh sáng màu còn lại.`,`tự phát ra ánh sáng màu ${x[1]}.`,'hấp thụ tất cả các ánh sáng màu.'],s:'Vật có màu nào thì phản xạ ánh sáng màu đó vào mắt ta.'}}],
  hinh:['NB',r=>{const x=r.pick([['góc chiết quang','góc A',['góc B','góc C','góc SIB']],['tia ló','JR',['SI','IJ','AB']],['tia tới','SI',['IJ','JR','AC']],['đáy của lăng kính trong tiết diện chính','BC',['AB','AC','IJ']]]);return{q:`Hình vẽ biểu diễn đường truyền của một tia sáng đơn sắc qua lăng kính đặt trong không khí, tam giác ABC là tiết diện chính, A là đỉnh. Trong hình, ${x[0]} là${hinhLK()}`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:'SI là tia tới, IJ là tia khúc xạ trong lăng kính, JR là tia ló, A là góc chiết quang, BC là đáy.'}}],
  lech:['TH',r=>{const L=r.shuffle([0,1,2,3]).slice(0,3).sort(),C=['đỏ','vàng','lục','tím'],m=L.map(i=>C[i]),mx=r.chance(.5);return{q:`Chiếu chùm sáng hẹp gồm ba ánh sáng đơn sắc ${r.shuffle(m).join(', ')} qua lăng kính thuỷ tinh. Ánh sáng bị lệch ${mx?'nhiều':'ít'} nhất là ánh sáng`,a:(mx?m[2]:m[0])+'.',w:[(mx?m[0]:m[2])+'.',m[1]+'.','cả ba lệch như nhau.'],s:'Góc lệch tăng dần từ ánh sáng đỏ đến ánh sáng tím.'}}]
});
DB(7,{
  d1:['TH',r=>{const v=r.pick([1.2,1.5,2]);return{d:`Chiếu một chùm ánh sáng trắng hẹp qua lăng kính thuỷ tinh, trên màn đặt cách lăng kính ${so(v)} m thu được một dải màu như hình vẽ.${hinhLK({tan:1})}`,i:[
    ['Dải màu thu được là quang phổ của ánh sáng trắng.','Dải màu thu được là quang phổ của ánh sáng đơn sắc.','Ánh sáng trắng gồm nhiều ánh sáng đơn sắc.'],
    ['Tia tím bị lệch về phía đáy lăng kính nhiều hơn tia đỏ.','Tia đỏ bị lệch về phía đáy lăng kính nhiều hơn tia tím.','Chiết suất của lăng kính đối với tia tím lớn nhất.'],
    ['Chiết suất của lăng kính đối với các ánh sáng màu khác nhau thì khác nhau.','Chiết suất của lăng kính đối với mọi ánh sáng màu là như nhau.','Vì vậy các tia màu bị lệch khác nhau.'],
    ['Nếu đặt kính lọc màu đỏ trước lăng kính thì trên màn chỉ còn vệt sáng màu đỏ.','Nếu đặt kính lọc màu đỏ trước lăng kính thì trên màn vẫn có dải màu từ đỏ đến tím.','Qua kính lọc chỉ còn ánh sáng đỏ.']]}}],
  d2:['VD',r=>{const [a,b]=r.pick([['đỏ','lục'],['lục','đỏ'],['lam','đỏ'],['đỏ','lam']]);return{d:`Trong phòng tối, một học sinh dùng đèn chiếu ánh sáng đơn sắc màu ${a} vào ba tấm bìa: một tấm màu ${a}, một tấm màu ${b}, một tấm màu trắng (gọi theo màu nhìn thấy dưới ánh sáng trắng).`,i:[
    [`Tấm bìa màu ${a} có màu ${a}.`,`Tấm bìa màu ${a} gần như màu đen.`,`Tấm bìa màu ${a} phản xạ ánh sáng ${a}.`],
    [`Tấm bìa màu ${b} gần như màu đen.`,`Tấm bìa màu ${b} vẫn có màu ${b}.`,`Tấm bìa màu ${b} hấp thụ ánh sáng ${a}, và không có ánh sáng ${b} chiếu tới.`],
    [`Tấm bìa trắng có màu ${a}.`,'Tấm bìa trắng vẫn có màu trắng.','Tấm bìa trắng phản xạ mọi ánh sáng chiếu tới nó.'],
    ['Tắt đèn thì không nhìn thấy tấm bìa nào.','Tắt đèn thì vẫn nhìn thấy tấm bìa trắng.','Phòng tối, không có ánh sáng từ các tấm bìa truyền vào mắt.']]}}]
});
TA(7,{
  t1:['TH',()=>({d:'Chiếu một chùm ánh sáng trắng hẹp vào mặt bên của một lăng kính thuỷ tinh, phía sau lăng kính đặt màn chắn.',p:[
    ['Mô tả hiện tượng quan sát được trên màn. Hiện tượng đó gọi là gì?',[['Trên màn có dải màu biến đổi liên tục: đỏ, da cam, vàng, lục, lam, chàm, tím',.25],['Đó là hiện tượng tán sắc ánh sáng',.25]]],
    ['Giải thích hiện tượng.',[['Ánh sáng trắng gồm nhiều ánh sáng đơn sắc có màu khác nhau',.25],['Chiết suất của lăng kính khác nhau với mỗi màu (tím lớn nhất, đỏ nhỏ nhất) nên các tia màu lệch khác nhau và tách ra',.25]]]]})],
  t2:['VD',r=>{const [a,b,c]=r.pick([['bông hoa màu đỏ có lá màu lục','lục','đỏ'],['quả bóng màu đỏ có sọc màu lục','lục','đỏ']]);return{d:`Một ${a} được đặt trong phòng.`,p:[
    [`Dưới ánh sáng trắng, vì sao ta thấy phần màu ${c} có màu ${c}, phần màu ${b} có màu ${b}?`,[[`Phần màu ${c} phản xạ ánh sáng ${c}, hấp thụ các màu còn lại`,.25],[`Phần màu ${b} phản xạ ánh sáng ${b}, hấp thụ các màu còn lại`,.25]]],
    [`Nếu chỉ chiếu ánh sáng đơn sắc màu ${b} thì mỗi phần có màu gì? Vì sao?`,[[`Phần màu ${b} vẫn có màu ${b} vì phản xạ ánh sáng ${b}`,.25],[`Phần màu ${c} gần như màu đen vì hấp thụ ánh sáng ${b}`,.25]]]]}}]
});
}
