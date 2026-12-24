/* ================================================================
   Vật lí 10 – Chương V. Động lượng (Bài 28 – 30), Chương VI. Chuyển động tròn đều (Bài 31, 32),
   Chương VII. Biến dạng của vật rắn. Áp suất chất lỏng (Bài 33, 34) (SGK Kết nối tri thức)
   ================================================================ */
const NS='N·s',KGMS='kg·m/s',RADS='rad/s',FHT=LF+sub('ht'),AHT=a_+sub('ht'),DL=`Δ${I('l')}`,NMk='N/m',KG3=`kg/m${sup(3)}`;
/* ---------------- Bài 28. Động lượng ---------------- */
LT(28,'dl','NB','động lượng',[
  ['Động lượng của vật là đại lượng vectơ, cùng hướng với vận tốc của vật.','Động lượng của vật là đại lượng vô hướng.','p = mv, m dương nên động lượng cùng hướng với vận tốc.'],
  ['Độ lớn động lượng bằng tích của khối lượng và tốc độ của vật.','Độ lớn động lượng bằng tích của khối lượng và gia tốc của vật.','Tích của khối lượng và gia tốc là hợp lực.'],
  ['Đơn vị của động lượng là kg·m/s.','Đơn vị của động lượng là kg·m/s².','kg·m/s² là đơn vị của lực (N).'],
  ['Động lượng đặc trưng cho khả năng truyền chuyển động của vật khi tương tác.','Động lượng đặc trưng cho mức quán tính của vật.','Mức quán tính được đặc trưng bởi khối lượng.'],
  ['Vật đứng yên thì động lượng bằng không.','Vật đứng yên vẫn có động lượng do có khối lượng.','v = 0 nên p = 0.'],
  ['Động lượng của vật phụ thuộc vào vật được chọn làm mốc.','Động lượng của vật có giá trị như nhau với mọi vật làm mốc.','Vận tốc có tính tương đối nên động lượng cũng vậy.']]);
LT(28,'xl','TH','xung lượng của lực',[
  ['Xung lượng của lực bằng tích của lực và thời gian tác dụng của lực.','Xung lượng của lực bằng thương của lực và thời gian tác dụng của lực.','Xung lượng là F·Δt.'],
  ['Xung lượng của hợp lực tác dụng lên vật bằng độ biến thiên động lượng của vật.','Xung lượng của hợp lực tác dụng lên vật bằng động lượng của vật.','F·Δt = Δp.'],
  ['Đơn vị N·s tương đương với đơn vị kg·m/s.','Đơn vị N·s tương đương với đơn vị kg·m/s².','1 N = 1 kg·m/s² nên 1 N·s = 1 kg·m/s.'],
  ['Kéo dài thời gian va chạm thì lực tác dụng trung bình nhỏ hơn với cùng độ biến thiên động lượng.','Kéo dài thời gian va chạm thì lực tác dụng trung bình lớn hơn với cùng độ biến thiên động lượng.','F = Δp/Δt.'],
  ['Túi khí ô tô làm tăng thời gian va chạm nên giảm lực tác dụng lên người.','Túi khí ô tô làm giảm thời gian va chạm nên giảm lực tác dụng lên người.','Thời gian dừng lại dài hơn thì lực nhỏ hơn.'],
  ['Khi chụp bóng, thủ môn thu tay về phía mình để giảm lực bóng tác dụng lên tay.','Khi chụp bóng, thủ môn thu tay về phía mình để làm tăng động lượng của bóng.','Thu tay làm thời gian bóng dừng lại dài hơn.']]);
HD(28,{
  ct:['NB','Biểu thức nào sau đây là biểu thức của động lượng?',`${vt('p')} = ${M_}${vt('v')}.`,[`${vt('p')} = ${M_}${vt('a')}.`,`${p_} = ${M_}${V_}${sup(2)}.`,`${p_} = ${fr(M_,V_)}.`],'Động lượng là vectơ cùng hướng với vận tốc, độ lớn p = mv.'],
  l2:['TH','Dạng tổng quát của định luật 2 Newton là',`${vt('F')} = ${fr('Δ'+vt('p'),'Δ'+t_)}.`,[`${vt('F')} = Δ${vt('p')}·Δ${t_}.`,`${vt('F')} = ${fr('Δ'+t_,'Δ'+vt('p'))}.`,`${vt('F')} = ${M_}Δ${vt('v')}.`],'Lực tổng hợp bằng tốc độ thay đổi của động lượng.'],
  nem:['TH','Khi nhảy từ trên cao xuống đất, người ta thường khuỵu gối khi chạm đất để','tăng thời gian va chạm, giảm lực tác dụng lên chân.',['giảm thời gian va chạm.','tăng độ biến thiên động lượng.','giảm trọng lượng của cơ thể.'],'Δp không đổi, Δt tăng thì F giảm.']
});
const P28=tich([.2,.5,1,2,4,5,50,60],[2,3,4,5,6,8,10,15]).map(([m,v])=>[m,v,m*v]).filter(x=>tk(x[2])&&x[0]!==x[1]);
BT(28,{
  p:['NB',r=>{const [m,v,p]=r.pick(P28);return{d:`Một vật khối lượng ${so(m)} kg chuyển động với tốc độ ${v} ${MS}.`,h:'độ lớn động lượng của vật',a:p,u:KGMS,w:[p/2,p*v/2===p?p*4:p*v/2,m/v],s:`p = mv = ${so(m)}·${v} = ${so(p)} kg·m/s.`}}],
  xe:['TH',r=>{const [m,v]=r.pick(tich([1,1.2,1.5,2,2.5,4],[36,54,72,90]).filter(([m,v])=>tk(m*v/3.6)));return{d:`Một ô tô khối lượng ${so(m)} tấn chạy với tốc độ ${v} ${KMH}.`,h:`độ lớn động lượng của ô tô theo đơn vị 10${sup(3)} kg·m/s`,nq:`Độ lớn động lượng của ô tô là`,a:m*v/3.6,u:`·10${sup(3)} kg·m/s`,w:[m*v,m*v/7.2,m*v*3.6],s:`v = ${so(v/3.6)} m/s; p = ${so(m)}·10³·${so(v/3.6)} = ${so(m*v/3.6)}·10³ kg·m/s.`}},'nlc'],
  v:['TH',r=>{const [m,v,p]=r.pick(P28);return{d:`Một vật khối lượng ${so(m)} kg có động lượng ${so(p)} ${KGMS}.`,h:'tốc độ của vật',a:v,u:MS,w:[p*m===v?3*v:p*m,v/2,2*v],s:`v = p/m = ${so(p)}/${so(m)} = ${v} m/s.`}}],
  xl:['TH',r=>{const [F,t]=r.pick(tich([50,80,100,200,400,500],[.01,.02,.05,.1]).filter(([F,t])=>tk(F*t)));return{d:`Một lực có độ lớn trung bình ${F} N tác dụng lên quả bóng trong ${so(t)} s.`,h:'độ lớn xung lượng của lực',a:F*t,u:NS,w:[F*t/2,F*t*10,F/t],s:`F·Δt = ${F}·${so(t)} = ${so(F*t)} N·s.`}}],
  F:['VD',r=>{const [m,v,t]=r.pick(tich([.4,.5,.2,.45,.15],[10,15,20,30],[.01,.02,.05,.1]).filter(([m,v,t])=>tk(m*v/t)&&m*v/t<=1000));return{d:`Một quả bóng khối lượng ${so(m*1000)} g đang nằm yên thì được đá, rời chân với tốc độ ${v} ${MS}. Thời gian bóng tiếp xúc với chân là ${so(t)} s.`,h:'độ lớn lực trung bình của chân tác dụng lên bóng',a:m*v/t,u:'N',w:[m*v,m*v/t/2,m*v*v/2/t],s:`F = Δp/Δt = ${so(m)}·${v}/${so(t)} = ${so(m*v/t)} N.`}}],
  bat:['VDC',r=>{const [m,v,u]=r.pick([[.2,10,8],[.5,6,4],[.4,10,5],[.1,20,15],[.05,30,20],[.25,8,8],[.4,15,10]]);return{d:`Một quả bóng khối lượng ${so(m*1000)} g bay vuông góc vào tường với tốc độ ${v} ${MS} rồi bật ngược trở lại với tốc độ ${u} ${MS}.`,h:'độ lớn độ biến thiên động lượng của bóng',a:m*(v+u),u:KGMS,w:[v===u?m*v/2:m*(v-u),m*v,m*u===m*v?m*v*4:m*u],s:`Chọn chiều dương là chiều bật ra: Δp = m(v′ + v) = ${so(m)}·(${u} + ${v}) = ${so(m*(v+u))} kg·m/s.`}}]
});
NX(28,{
  ld:['TH',r=>{const [k,n]=r.pick([[2,2],[3,2],[2,4],[2,3]]);return{q:`Khối lượng của vật tăng ${k} lần, tốc độ tăng ${n} lần thì độ lớn động lượng của vật`,a:`tăng ${k*n} lần.`,w:[`tăng ${k*n*n} lần.`,'không đổi.',`tăng ${k*n===4?3:k+n===k*n?k*n+1:k+n} lần.`],s:`p = mv tăng ${k}·${n} = ${k*n} lần.`}}],
  Wp:['VD',r=>{const [m,p]=r.pick([[2,8],[1,6],[.5,4],[4,12],[2,20]]);return{q:`Vật khối lượng ${so(m)} kg có động lượng ${p} kg·m/s. Động năng của vật là`,a:`${so(p*p/2/m)} J.`,w:[`${so(p*p/m)} J.`,`${so(p/2/m)} J.`,`${so(p*p/4/m)} J.`],s:`Wđ = p²/(2m) = ${p}²/(2·${so(m)}) = ${so(p*p/2/m)} J.`}}]
});
DB(28,{
  d1:['TH',r=>{const [a,v,b,u]=r.pick([[2,3,1,6],[4,2,2,4],[3,4,2,6],[5,2,1,10]]);return{d:`Vật A khối lượng ${a} kg chuyển động với tốc độ ${v} m/s, vật B khối lượng ${b} kg chuyển động với tốc độ ${u} m/s theo phương vuông góc với phương chuyển động của A.`,i:[
    [`Độ lớn động lượng của vật A là ${a*v} kg·m/s.`,`Độ lớn động lượng của vật A là ${a*v*v} kg·m/s.`,`p = ${a}·${v} = ${a*v} kg·m/s.`],
    ['Hai vật có độ lớn động lượng bằng nhau.','Hai vật có độ lớn động lượng khác nhau.',`${a}·${v} = ${b}·${u} = ${a*v} kg·m/s.`],
    ['Vectơ động lượng của hai vật khác nhau.','Vectơ động lượng của hai vật bằng nhau.','Hai vectơ cùng độ lớn nhưng khác hướng.'],
    ['Động năng của vật B lớn hơn động năng của vật A.','Động năng của hai vật bằng nhau.',`Wđ(A) = ${so(a*v*v/2)} J, Wđ(B) = ${so(b*u*u/2)} J.`]]}}],
  d2:['VD',r=>{const [m,v,t]=r.pick([[.4,20,.02],[.5,10,.05],[.45,20,.03],[.2,30,.02],[.15,40,.01]]);return{d:`Một quả bóng khối lượng ${so(m*1000)} g đang bay với tốc độ ${v} m/s thì được thủ môn bắt gọn, bóng dừng lại sau ${so(t)} s.`,i:[
    [`Độ lớn động lượng của bóng trước khi bị bắt là ${so(m*v)} kg·m/s.`,`Độ lớn động lượng của bóng trước khi bị bắt là ${so(m*v*1000)} kg·m/s.`,`p = ${so(m)}·${v} = ${so(m*v)} kg·m/s.`],
    [`Lực trung bình của tay tác dụng lên bóng có độ lớn ${so(m*v/t)} N.`,`Lực trung bình của tay tác dụng lên bóng có độ lớn ${so(m*v*t)} N.`,`F = ${so(m*v)}/${so(t)} = ${so(m*v/t)} N.`],
    ['Lực của tay tác dụng lên bóng ngược hướng với vận tốc ban đầu của bóng.','Lực của tay tác dụng lên bóng cùng hướng với vận tốc ban đầu của bóng.','Lực làm bóng dừng lại nên ngược hướng chuyển động.'],
    [`Nếu thu tay để thời gian dừng tăng gấp đôi thì lực trung bình còn ${so(m*v/t/2)} N.`,`Nếu thu tay để thời gian dừng tăng gấp đôi thì lực trung bình là ${so(m*v/t*2)} N.`,'F tỉ lệ nghịch với Δt khi Δp không đổi.']]}}]
});
TA(28,{
  t1:['TH',r=>{const [m,v,M,u]=r.pick([[60,5,50,4],[1200,15,2500,10],[.4,20,.5,12],[2,8,3,6]]);return{d:`Vật 1 có khối lượng ${so(m)} kg, tốc độ ${v} m/s; vật 2 có khối lượng ${so(M)} kg, tốc độ ${u} m/s.`,p:[
    ['Viết công thức và tính độ lớn động lượng của vật 1.',[['p = mv',.25],[`p₁ = ${so(m)}·${v} = ${so(m*v)} kg·m/s`,.25]]],
    ['Tính độ lớn động lượng của vật 2 và cho biết vật nào có động lượng lớn hơn.',[[`p₂ = ${so(M)}·${u} = ${so(M*u)} kg·m/s`,.25],[`Vật ${m*v>M*u?1:2} có động lượng lớn hơn`,.25]]]]}}],
  t2:['VD',r=>{const [m,v,t,T]=r.pick([[60,15,.05,.5],[50,20,.1,.5],[70,10,.05,.35],[65,20,.1,.65]]);return{d:`Một người khối lượng ${m} kg ngồi trong ô tô chạy với tốc độ ${v} m/s. Xe va chạm và dừng đột ngột. Nếu không có túi khí, người dừng lại sau ${so(t)} s; nếu có túi khí và dây an toàn, người dừng lại sau ${so(T)} s.`,p:[
    ['Tính lực trung bình tác dụng lên người trong hai trường hợp.',[[`Không có túi khí: F₁ = ${m}·${v}/${so(t)} = ${so(m*v/t)} N`,.25],[`Có túi khí: F₂ = ${m}·${v}/${so(T)} = ${so(m*v/T)} N`,.25]]],
    ['Từ kết quả trên, giải thích tác dụng của túi khí và dây an toàn.',[['Độ biến thiên động lượng của người như nhau trong hai trường hợp',.25],['Túi khí, dây an toàn kéo dài thời gian dừng nên lực tác dụng lên người nhỏ đi nhiều',.25]]]]}}]
});

/* ---------------- Bài 29. Định luật bảo toàn động lượng ---------------- */
LT(29,'bt','NB','hệ kín và định luật bảo toàn động lượng',[
  ['Hệ kín là hệ không có ngoại lực tác dụng hoặc các ngoại lực cân bằng nhau.','Hệ kín là hệ không có lực nào tác dụng giữa các vật trong hệ.','Các vật trong hệ kín vẫn tương tác với nhau bằng nội lực.'],
  ['Động lượng toàn phần của một hệ kín là đại lượng bảo toàn.','Động lượng của từng vật trong hệ kín luôn không đổi.','Chỉ tổng vectơ động lượng của hệ không đổi.'],
  ['Trong va chạm đàn hồi, động năng của hệ được bảo toàn.','Trong va chạm mềm, động năng của hệ được bảo toàn.','Va chạm mềm làm một phần động năng chuyển thành năng lượng khác.'],
  ['Sau va chạm mềm, các vật dính vào nhau và chuyển động với cùng vận tốc.','Sau va chạm đàn hồi, các vật dính vào nhau và chuyển động với cùng vận tốc.','Đó là đặc điểm của va chạm mềm.'],
  ['Động lượng của hệ được bảo toàn trong cả va chạm mềm và va chạm đàn hồi (hệ kín).','Động lượng của hệ chỉ được bảo toàn trong va chạm đàn hồi.','Định luật bảo toàn động lượng đúng cho mọi va chạm trong hệ kín.'],
  ['Trong va chạm mềm, một phần động năng chuyển thành nhiệt và năng lượng làm biến dạng vật.','Trong va chạm mềm, động năng của hệ tăng lên.','Động năng của hệ giảm.']]);
LT(29,'ud','TH','ứng dụng của định luật bảo toàn động lượng',[
  ['Tên lửa chuyển động nhờ phụt khí ra phía sau với tốc độ lớn.','Tên lửa chuyển động nhờ khí phụt ra đẩy vào không khí xung quanh.','Tên lửa bay được cả trong chân không.'],
  ['Khi bắn, súng giật lùi do động lượng của hệ súng và đạn được bảo toàn.','Khi bắn, súng giật lùi do trọng lượng của súng tăng.','Đạn bay về trước nên súng lùi về sau.'],
  ['Súng có khối lượng càng lớn thì tốc độ giật lùi càng nhỏ (cùng loại đạn).','Súng có khối lượng càng lớn thì tốc độ giật lùi càng lớn (cùng loại đạn).','MV = mv nên V = mv/M.'],
  ['Mực bơi được nhờ phun nước ra phía sau.','Mực bơi được nhờ hút nước vào làm tăng khối lượng.','Đây là chuyển động bằng phản lực.'],
  ['Người nhảy từ thuyền lên bờ làm thuyền lùi ra xa bờ.','Người nhảy từ thuyền lên bờ làm thuyền tiến sát vào bờ.','Động lượng của người và thuyền ngược chiều nhau.'],
  ['Khi pháo hoa nổ, động lượng của hệ gần như được bảo toàn do nội lực rất lớn so với ngoại lực.','Khi pháo hoa nổ, động lượng của hệ tăng lên rất nhiều.','Thời gian nổ rất ngắn, xung lượng của trọng lực không đáng kể.']]);
HD(29,{
  bth:['NB','Vật khối lượng m₁ chuyển động với vận tốc v₁ va chạm mềm với vật khối lượng m₂ đang đứng yên. Vận tốc của hai vật sau va chạm là',`${V_} = ${fr('m₁v₁','m₁ + m₂')}.`,[`${V_} = ${fr('m₁v₁','m₂')}.`,`${V_} = ${fr('(m₁ + m₂)v₁','m₁')}.`,`${V_} = ${fr('m₂v₁','m₁ + m₂')}.`],'m₁v₁ = (m₁ + m₂)v.'],
  he:['TH','Hệ nào sau đây có thể coi gần đúng là hệ kín theo phương ngang?','Hai viên bi va chạm trên mặt bàn nằm ngang rất nhẵn.',['Một viên bi lăn trên thảm rồi dừng lại.','Một ô tô đang tăng tốc trên đường.','Một chiếc xe đang phanh gấp.'],'Trọng lực và phản lực cân bằng, ma sát không đáng kể.'],
  hno:['TH','Một viên đạn đang nằm yên thì nổ thành hai mảnh. Ngay sau khi nổ, hai mảnh','bay theo hai hướng ngược nhau, có độ lớn động lượng bằng nhau.',['bay theo cùng một hướng.','luôn có tốc độ bằng nhau.','bay theo hai hướng vuông góc với nhau.'],'Tổng động lượng trước khi nổ bằng 0 nên p₁ + p₂ = 0.']
});
const VM29=tich([1,2,3,4,5,.5],[1,2,3,4,5,.5],[2,3,4,5,6,8,10]).map(([a,b,v])=>[a,b,v,a*v/(a+b)]).filter(x=>tk(x[3])&&x[0]!==x[1]);
BT(29,{
  mem:['TH',r=>{const [a,b,v,u]=r.pick(VM29);return{d:`Vật khối lượng ${so(a)} kg chuyển động với tốc độ ${v} ${MS} đến va chạm mềm với vật khối lượng ${so(b)} kg đang đứng yên trên mặt phẳng ngang nhẵn.`,h:'tốc độ của hai vật sau va chạm',a:u,u:MS,w:[v/2===u?v/3:v/2,b*v/(a+b),v],s:`v = m₁v₁/(m₁ + m₂) = ${so(a)}·${v}/${so(a+b)} = ${so(u)} m/s.`}}],
  sung:['TH',r=>{const [m,v,M]=r.pick([[10,800,4],[8,600,4],[5,800,2],[10,600,5],[20,400,5],[10,500,2.5],[50,400,10]]);return{d:`Một khẩu súng khối lượng ${so(M)} kg bắn viên đạn khối lượng ${m} g với tốc độ ${v} ${MS} theo phương ngang. Ban đầu súng đứng yên và không bị giữ chặt.`,h:'tốc độ giật lùi của súng',a:m*v/1000/M,u:MS,w:[m*v/M/100,m*v/2000/M,m*v/1000],s:`MV = mv nên V = ${so(m/1000)}·${v}/${so(M)} = ${so(m*v/1000/M)} m/s.`}}],
  cung:['VD',r=>{const [a,v,b,w,u]=r.pick(tich([1,2,3,4],[4,5,6,8],[1,2,3,4],[1,2,3]).map(([a,v,b,w])=>[a,v,b,w,(a*v+b*w)/(a+b)]).filter(x=>tk(x[4])&&x[4]!==(x[1]+x[3])/2));return{d:`Xe lăn 1 khối lượng ${a} kg chạy với tốc độ ${v} ${MS} đuổi theo và móc vào xe lăn 2 khối lượng ${b} kg đang chạy cùng chiều với tốc độ ${w} ${MS} trên đường ray nằm ngang nhẵn.`,h:'tốc độ của hai xe sau khi móc vào nhau',a:u,u:MS,w:[(v+w)/2,Math.abs(a*v-b*w)/(a+b),a*v/(a+b)],s:`v = (${a}·${v} + ${b}·${w})/(${a} + ${b}) = ${so(u)} m/s.`}}],
  nguoc:['VD',r=>{const [a,v,b,w,u]=r.pick(tich([2,3,4,5],[4,5,6,8],[1,2,3],[2,3,4]).map(([a,v,b,w])=>[a,v,b,w,(a*v-b*w)/(a+b)]).filter(x=>x[4]>0&&tk(x[4])));return{d:`Vật 1 khối lượng ${a} kg, tốc độ ${v} ${MS} và vật 2 khối lượng ${b} kg, tốc độ ${w} ${MS} chuyển động ngược chiều nhau trên cùng đường thẳng, va chạm mềm với nhau.`,h:'tốc độ của hai vật sau va chạm',a:u,u:MS,w:[(a*v+b*w)/(a+b),Math.abs(v-w)/2,a*v/(a+b)],s:`Chọn chiều dương là chiều chuyển động của vật 1: v = (${a}·${v} − ${b}·${w})/(${a} + ${b}) = ${so(u)} m/s.`}}],
  nang:['VDC',r=>{const [a,b,v]=r.pick(tich([1,2,3,4],[1,2,3,4],[2,4,5,6,10]).filter(([a,b,v])=>tk(a*b*v*v/2/(a+b))));const Q=a*b*v*v/2/(a+b);return{d:`Vật khối lượng ${a} kg chuyển động với tốc độ ${v} ${MS} đến va chạm mềm với vật khối lượng ${b} kg đang đứng yên.`,h:'phần động năng của hệ đã chuyển hoá thành năng lượng khác',a:Q,u:'J',w:[a*v*v/2,a*a*v*v/2/(a+b)===Q?Q/2:a*a*v*v/2/(a+b),2*Q],s:`Trước: ${so(a*v*v/2)} J; sau va chạm v′ = ${a}·${v}/${a+b} m/s, động năng ${so(+(a*a*v*v/2/(a+b)).toFixed(2))} J. Phần chuyển hoá: ${so(Q)} J.`}}],
  no:['VDC',r=>{const [a,x,b,y,c]=r.pick([[1,30,2,20,50],[3,10,1,40,50],[1,60,2,40,100],[2,20,1,30,50],[2,15,4,10,50],[3,20,4,20,100]]);return{d:`Một viên đạn khối lượng ${a+b+1} kg đang đứng yên thì nổ thành ba mảnh. Mảnh thứ nhất ${a} kg bay với tốc độ ${x} ${MS}, mảnh thứ hai ${b} kg bay với tốc độ ${y} ${MS} theo phương vuông góc với mảnh thứ nhất.`,h:'tốc độ của mảnh thứ ba',a:c,u:MS,w:[a*x+b*y,Math.abs(a*x-b*y),x+y===c?c/2:x+y],s:`p₃ = √(p₁² + p₂²) = √(${a*x}² + ${b*y}²) = ${c} kg·m/s; mảnh thứ ba nặng 1 kg nên v₃ = ${c} m/s.`}}]
});
DB(29,{
  d1:['TH',r=>{const [a,b,v,u]=r.pick(VM29);return{d:`Xe 1 khối lượng ${so(a)} kg chuyển động với tốc độ ${v} m/s trên đệm khí nằm ngang đến va chạm với xe 2 khối lượng ${so(b)} kg đang đứng yên. Sau va chạm hai xe dính vào nhau.`,i:[
    ['Đây là va chạm mềm.','Đây là va chạm đàn hồi.','Hai xe dính vào nhau sau va chạm.'],
    [`Động lượng của hệ trước va chạm là ${so(a*v)} kg·m/s.`,`Động lượng của hệ trước va chạm là ${so((a+b)*v)} kg·m/s.`,`p = ${so(a)}·${v} = ${so(a*v)} kg·m/s.`],
    [`Tốc độ của hai xe sau va chạm là ${so(u)} m/s.`,`Tốc độ của hai xe sau va chạm là ${so(v)} m/s.`,`${so(a*v)}/${so(a+b)} = ${so(u)} m/s.`],
    ['Động năng của hệ giảm sau va chạm.','Động năng của hệ không đổi sau va chạm.',`Trước: ${so(a*v*v/2)} J; sau: ${so(+((a+b)*u*u/2).toFixed(2))} J.`]]}}],
  d2:['VD',r=>{const [m,v,M]=r.pick([[10,800,4],[8,600,4],[5,800,2],[10,600,5],[20,400,5]]),V=m*v/1000/M;return{d:`Một khẩu súng khối lượng ${M} kg đang đứng yên, bắn ra viên đạn khối lượng ${m} g với tốc độ ${v} m/s theo phương ngang.`,i:[
    ['Tổng động lượng của hệ súng và đạn trước khi bắn bằng không.',`Tổng động lượng của hệ súng và đạn trước khi bắn là ${so(m*v/1000)} kg·m/s.`,'Trước khi bắn, súng và đạn đứng yên.'],
    [`Độ lớn động lượng của viên đạn khi rời súng là ${so(m*v/1000)} kg·m/s.`,`Độ lớn động lượng của viên đạn khi rời súng là ${so(m*v)} kg·m/s.`,`${so(m/1000)}·${v} = ${so(m*v/1000)} kg·m/s.`],
    [`Tốc độ giật lùi của súng là ${so(V)} m/s.`,`Tốc độ giật lùi của súng là ${so(V*2)} m/s.`,`V = ${so(m*v/1000)}/${M} = ${so(V)} m/s.`],
    ['Tì chặt báng súng vào vai làm giảm tốc độ giật lùi.','Tì chặt báng súng vào vai làm tăng tốc độ giật lùi.','Khi đó khối lượng giật lùi gồm cả súng và người.']]}}]
});
TA(29,{
  t1:['TH',r=>{const [a,b,v,u]=r.pick(VM29);return{d:`Viên bi A khối lượng ${so(a)} kg chuyển động với tốc độ ${v} m/s trên mặt phẳng ngang nhẵn đến va chạm mềm với viên bi B khối lượng ${so(b)} kg đang đứng yên.`,p:[
    ['Phát biểu định luật bảo toàn động lượng. Vì sao có thể áp dụng cho hệ hai viên bi?',[['Động lượng toàn phần của hệ kín là một đại lượng bảo toàn',.25],['Mặt phẳng nhẵn, trọng lực và phản lực cân bằng nên hệ là hệ kín',.25]]],
    ['Tính tốc độ của hai viên bi sau va chạm.',[['m₁v₁ = (m₁ + m₂)v',.25],[`v = ${so(a)}·${v}/${so(a+b)} = ${so(u)} m/s`,.25]]]]}}],
  t2:['VD',r=>{const [M,m,v]=r.pick([[60,120,3],[50,200,4],[60,150,2.5],[45,90,3]]);return{d:`Một người khối lượng ${M} kg đứng trên chiếc thuyền khối lượng ${m} kg đang đứng yên trên mặt nước. Người đó nhảy lên bờ với tốc độ ${so(v)} m/s so với bờ theo phương ngang. Bỏ qua lực cản của nước.`,p:[
    ['Tính tốc độ của thuyền ngay sau khi người nhảy.',[[`${M}·${so(v)} − ${m}·V = 0`,.25],[`V = ${so(M*v)}/${m} = ${so(M*v/m)} m/s`,.25]]],
    ['Thuyền chuyển động theo chiều nào? Nêu cách làm để người nhảy lên bờ an toàn hơn.',[['Thuyền lùi ra xa bờ, ngược chiều với người',.25],['Buộc thuyền vào bờ hoặc nhờ người giữ thuyền trước khi nhảy',.25]]]]}}]
});

/* ---------------- Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm ---------------- */
LT(30,'tn1','NB','thí nghiệm xác định động lượng của vật trước và sau va chạm',[
  ['Tốc độ của xe được tính bằng độ rộng tấm chắn sáng chia cho thời gian chắn cổng quang điện.','Tốc độ của xe được tính bằng khối lượng xe chia cho thời gian chắn cổng quang điện.','v = d/Δt.'],
  ['Đệm khí được dùng để giảm ma sát giữa xe trượt và đường ray.','Đệm khí được dùng để tăng tốc cho xe trượt.','Lớp khí mỏng nâng xe nên ma sát không đáng kể.'],
  ['Cần chỉnh giá đỡ để đường ray đệm khí nằm ngang trước khi đo.','Cần để đường ray đệm khí nghiêng để xe tự trượt nhanh hơn.','Đường ray nằm ngang thì hệ gần đúng là hệ kín.'],
  ['Khối lượng của xe được đo bằng cân điện tử.','Khối lượng của xe được đo bằng đồng hồ đo thời gian hiện số.','Đồng hồ dùng để đo thời gian chắn sáng.'],
  ['Hai cổng quang điện được đặt ở hai phía của vị trí va chạm.','Hai cổng quang điện được đặt sát nhau ở cuối đường ray.','Để đo tốc độ trước và sau va chạm.'],
  ['Để tạo va chạm mềm, gắn miếng dính (hoặc kim và đất nặn) vào đầu hai xe.','Để tạo va chạm mềm, gắn lò xo lá (nẹp đàn hồi) vào đầu hai xe.','Nẹp đàn hồi dùng cho va chạm đàn hồi.']]);
LT(30,'tn2','TH','kết quả thí nghiệm va chạm trên đệm khí',[
  ['Trong phạm vi sai số, tổng động lượng của hệ trước và sau va chạm bằng nhau.','Tổng động lượng của hệ sau va chạm luôn lớn hơn trước va chạm.','Hệ gần đúng là hệ kín.'],
  ['Trong va chạm mềm, tổng động năng của hệ sau va chạm nhỏ hơn trước va chạm.','Trong va chạm mềm, tổng động năng của hệ sau va chạm bằng trước va chạm.','Một phần động năng chuyển thành năng lượng khác.'],
  ['Nếu đường ray không nằm ngang, trọng lực làm động lượng của hệ thay đổi.','Nếu đường ray không nằm ngang, kết quả đo động lượng vẫn hoàn toàn chính xác.','Có thành phần trọng lực dọc đường ray.'],
  ['Dùng tấm chắn sáng hẹp thì tốc độ tính được gần với tốc độ tức thời hơn.','Dùng tấm chắn sáng càng rộng thì tốc độ tính được càng gần với tốc độ tức thời.','Thời gian chắn càng ngắn thì tốc độ trung bình càng gần tốc độ tức thời.'],
  ['Cần quy ước chiều dương để xét dấu của động lượng các xe.','Không cần xét dấu vì động lượng là đại lượng vô hướng.','Động lượng là đại lượng vectơ.'],
  ['Trong va chạm đàn hồi của hai xe giống nhau, xe đang chuyển động dừng lại, xe đứng yên chuyển động với tốc độ gần bằng tốc độ xe kia.','Trong va chạm đàn hồi của hai xe giống nhau, cả hai xe cùng dừng lại sau va chạm.','Hai xe trao đổi vận tốc cho nhau.']]);
HD(30,{
  dc:['NB','Dụng cụ nào dùng để đo thời gian xe đi qua cổng quang điện?','Đồng hồ đo thời gian hiện số.',['Thước đo góc.','Lực kế.','Cân điện tử.'],'Đồng hồ hiện số nối với cổng quang điện.'],
  can:['TH','Để xác định động lượng của xe trượt trong thí nghiệm, cần đo','khối lượng xe, độ rộng tấm chắn sáng và thời gian chắn sáng.',['khối lượng xe và độ cao của đường ray.','lực kéo xe và thời gian chắn sáng.','độ rộng tấm chắn sáng và lực ma sát.'],'p = m·d/Δt.'],
  ss:['TH','Nguyên nhân nào sau đây gây sai số trong thí nghiệm va chạm trên đệm khí?','Đường ray chưa thật sự nằm ngang.',['Hai xe có khối lượng khác nhau.','Tấm chắn sáng có màu đen.','Dùng hai cổng quang điện.'],'Đường ray nghiêng làm xe được tăng hoặc giảm tốc do trọng lực.']
});
const CQ30=[[10,.02,.5],[10,.025,.4],[10,.05,.2],[10,.04,.25],[10,.01,1],[10,.0125,.8],[5,.02,.25],[5,.0125,.4],[5,.01,.5],[20,.04,.5],[20,.05,.4],[20,.025,.8]];
BT(30,{
  v:['NB',r=>{const [d,t,v]=r.pick(CQ30);return{d:`Tấm chắn sáng gắn trên xe trượt rộng ${d} mm, thời gian chắn cổng quang điện là ${so(t)} s.`,h:'tốc độ của xe khi qua cổng quang điện',a:v,u:MS,w:[10*v,v/2,2*v],s:`v = d/Δt = ${so(d/1000)}/${so(t)} = ${so(v)} m/s.`}}],
  p:['TH',r=>{const [d,t,v,m]=r.pick(tich(CQ30,[200,250,400,500]).map(x=>[...x[0],x[1]]).filter(x=>tk(x[2]*x[3]/1000)));return{d:`Xe trượt khối lượng ${m} g gắn tấm chắn sáng rộng ${d} mm. Khi xe qua cổng quang điện, đồng hồ chỉ ${so(t)} s.`,h:'độ lớn động lượng của xe',a:m*v/1000,u:KGMS,w:[m*v/100,m*v/2000,2*m*v/1000],s:`v = ${so(d/1000)}/${so(t)} = ${so(v)} m/s; p = ${so(m/1000)}·${so(v)} = ${so(m*v/1000)} kg·m/s.`}}],
  mem:['VD',r=>{const [a,b,v,u]=r.pick(tich([200,300,400],[200,300,400,100],[.4,.5,.6,.8,1]).map(([a,b,v])=>[a,b,v,a*v/(a+b)]).filter(x=>tk(x[3])));return{d:`Trong thí nghiệm va chạm mềm, xe 1 khối lượng ${a} g chạy với tốc độ ${so(v)} ${MS} đến dính vào xe 2 khối lượng ${b} g đang đứng yên.`,h:'tốc độ của hai xe sau va chạm theo định luật bảo toàn động lượng',a:u,u:MS,w:[v,b*v/(a+b)===u?v/4:b*v/(a+b),2*u===v?v*1.5:2*u],s:`v′ = ${a}·${so(v)}/(${a} + ${b}) = ${so(u)} m/s.`}}],
  tl:['VD',r=>{const [p,q]=r.pick([[.2,.19],[.2,.196],[.25,.24],[.5,.48],[.4,.39],[.1,.095],[.25,.245]]);const e=lam((p-q)/p*100,3);return{d:`Trong một lần đo, tổng động lượng của hệ hai xe trước va chạm là ${so(p)} ${KGMS}, sau va chạm là ${so(q)} ${KGMS}.`,h:'độ giảm tương đối của tổng động lượng so với trước va chạm',a:e,u:'%',w:[2*e,e/2,10*e],s:`(${so(p)} − ${so(q)})/${so(p)}·100% = ${so(e)}%.`}}]
});
NX(30,{
  nx:['VD',r=>{const [p,q]=r.pick([[.2,.198],[.25,.247],[.15,.149],[.4,.396]]);return{q:`Tổng động lượng của hệ hai xe trên đệm khí đo được trước va chạm là ${so(p)} kg·m/s, sau va chạm là ${so(q)} kg·m/s. Sai số tỉ đối của phép đo khoảng 3%. Nhận xét nào sau đây hợp lí?`,a:'Trong phạm vi sai số, động lượng của hệ được bảo toàn.',w:['Động lượng của hệ không được bảo toàn vì hai số khác nhau.','Phép đo chắc chắn sai vì hai kết quả phải trùng khít.','Động lượng của hệ luôn giảm đi một nửa sau va chạm.'],s:`Độ lệch ${so(lam((p-q)/p*100,1))}% nhỏ hơn 3%.`}}]
});
DB(30,{
  ds1:['TH',r=>{const [d,t,v]=r.pick(CQ30.filter(x=>x[2]>=.4)),m=r.pick([200,250,400,500]);return{d:`Một nhóm học sinh dùng đệm khí, hai xe trượt và cổng quang điện để khảo sát va chạm. Xe 1 khối lượng ${m} g, tấm chắn sáng rộng ${d} mm, thời gian chắn cổng quang điện trước va chạm là ${so(t)} s.`,i:[
    [`Tốc độ của xe 1 trước va chạm là ${so(v)} m/s.`,`Tốc độ của xe 1 trước va chạm là ${so(10*v)} m/s.`,`${so(d/1000)}/${so(t)} = ${so(v)} m/s.`],
    [`Độ lớn động lượng của xe 1 trước va chạm là ${so(m*v/1000)} kg·m/s.`,`Độ lớn động lượng của xe 1 trước va chạm là ${so(m*v)} kg·m/s.`,`${so(m/1000)}·${so(v)} = ${so(m*v/1000)} kg·m/s.`],
    ['Đệm khí giúp giảm ma sát để hệ hai xe gần đúng là hệ kín.','Đệm khí tạo lực đẩy làm tăng động lượng của hệ hai xe.','Lớp khí nâng xe lên, ma sát rất nhỏ.'],
    ['Nếu tốc độ xe lớn hơn thì thời gian chắn cổng quang điện ngắn hơn.','Nếu tốc độ xe lớn hơn thì thời gian chắn cổng quang điện dài hơn.','Δt = d/v.']]}}],
  ds2:['VD',r=>{const [a,b,v,u]=r.pick(tich([200,300,400],[200,300,400,100],[.4,.5,.6,.8,1]).map(([a,b,v])=>[a,b,v,a*v/(a+b)]).filter(x=>tk(x[3])&&x[0]!==x[1]));return{d:`Trong thí nghiệm va chạm mềm trên đệm khí nằm ngang, xe 1 khối lượng ${a} g có tốc độ ${so(v)} m/s, xe 2 khối lượng ${b} g đứng yên. Sau va chạm hai xe dính vào nhau.`,i:[
    [`Tổng động lượng của hệ trước va chạm là ${so(a*v/1000)} kg·m/s.`,`Tổng động lượng của hệ trước va chạm là ${so((a+b)*v/1000)} kg·m/s.`,`${so(a/1000)}·${so(v)} = ${so(a*v/1000)} kg·m/s.`],
    [`Theo lí thuyết, tốc độ của hai xe sau va chạm là ${so(u)} m/s.`,`Theo lí thuyết, tốc độ của hai xe sau va chạm là ${so(v)} m/s.`,`${so(a*v/1000)}/${so((a+b)/1000)} = ${so(u)} m/s.`],
    ['Tổng động năng của hệ sau va chạm nhỏ hơn trước va chạm.','Tổng động năng của hệ sau va chạm bằng trước va chạm.','Va chạm mềm làm động năng của hệ giảm.'],
    ['Giá trị tốc độ đo được có thể lệch một chút so với lí thuyết do sai số.','Nếu giá trị tốc độ đo được lệch so với lí thuyết thì định luật bảo toàn động lượng sai.','Phép đo luôn có sai số.']]}}]
});
TA(30,{
  t1:['TH',r=>{const [d,t,v]=r.pick(CQ30.filter(x=>x[2]>=.4)),m=r.pick([200,250,400,500]);return{d:'Một nhóm học sinh xác định động lượng của xe trượt trên đệm khí bằng cổng quang điện nối với đồng hồ đo thời gian hiện số.',p:[
    ['Nêu các đại lượng cần đo và công thức tính tốc độ của xe.',[['Khối lượng m của xe, độ rộng d của tấm chắn sáng, thời gian chắn sáng Δt',.25],['v = d/Δt',.25]]],
    [`Biết m = ${m} g, d = ${d} mm, Δt = ${so(t)} s. Tính tốc độ và động lượng của xe.`,[[`v = ${so(d/1000)}/${so(t)} = ${so(v)} m/s`,.25],[`p = ${so(m/1000)}·${so(v)} = ${so(m*v/1000)} kg·m/s`,.25]]]]}}],
  t2:['VD',r=>{const [a,b,v,u,e]=r.pick([[200,200,.6,.29,.3],[300,200,.5,.29,.3],[400,100,.5,.39,.4],[300,100,.8,.58,.6]]);return{d:`Xe 1 khối lượng ${a} g chạy với tốc độ ${so(v)} m/s trên đệm khí đến va chạm và dính vào xe 2 khối lượng ${b} g đang đứng yên. Tốc độ hai xe đo được sau va chạm là ${so(u)} m/s.`,p:[
    ['Tính tổng động lượng của hệ trước và sau va chạm.',[[`Trước: ${so(a/1000)}·${so(v)} = ${so(a*v/1000)} kg·m/s`,.25],[`Sau: ${so((a+b)/1000)}·${so(u)} = ${so((a+b)*u/1000)} kg·m/s`,.25]]],
    ['Nhận xét kết quả và nêu một nguyên nhân gây sai lệch.',[['Hai giá trị xấp xỉ nhau, động lượng của hệ được bảo toàn trong phạm vi sai số',.25],['Ví dụ: còn ma sát, đường ray chưa thật ngang, sai số đo thời gian và bề rộng tấm chắn',.25]]]]}}]
});

/* ---------------- Bài 31. Động học của chuyển động tròn đều ---------------- */
LT(31,'td','NB','chuyển động tròn đều',[
  ['Chuyển động tròn đều có quỹ đạo là đường tròn và tốc độ không đổi.','Chuyển động tròn đều có vận tốc không đổi.','Hướng của vận tốc luôn thay đổi.'],
  ['Vectơ vận tốc trong chuyển động tròn đều có phương tiếp tuyến với quỹ đạo.','Vectơ vận tốc trong chuyển động tròn đều luôn hướng vào tâm quỹ đạo.','Vận tốc vuông góc với bán kính tại vị trí của vật.'],
  ['Chu kì là thời gian để vật đi hết một vòng.','Chu kì là số vòng vật đi được trong một giây.','Số vòng trong một giây là tần số.'],
  ['Tốc độ góc đo bằng góc quét được trong một đơn vị thời gian, đơn vị rad/s.','Tốc độ góc đo bằng quãng đường đi được trong một đơn vị thời gian.','ω = Δθ/Δt.'],
  ['Tần số là nghịch đảo của chu kì.','Tần số bằng bình phương của chu kì.','f = 1/T.'],
  ['Mọi điểm trên cánh quạt đang quay (trừ trục) có cùng tốc độ góc.','Mọi điểm trên cánh quạt đang quay có cùng tốc độ.','Điểm càng xa trục thì tốc độ càng lớn: v = ωr.']]);
LT(31,'rd','TH','độ dịch chuyển góc, tốc độ và tốc độ góc',[
  ['Góc 180° bằng π rad.','Góc 180° bằng 2π rad.','360° = 2π rad.'],
  ['Độ dài cung tròn bằng tích của góc chắn cung (tính bằng radian) và bán kính.','Độ dài cung tròn bằng thương của góc chắn cung (tính bằng radian) và bán kính.','s = θr.'],
  ['Tốc độ bằng tích của tốc độ góc và bán kính quỹ đạo.','Tốc độ bằng thương của tốc độ góc và bán kính quỹ đạo.','v = ωr.'],
  ['Kim giây đồng hồ có chu kì quay bằng 60 s.','Kim phút đồng hồ có chu kì quay bằng 60 s.','Kim phút có chu kì 1 giờ = 3&nbsp;600 s.'],
  ['Với cùng tốc độ góc, vật ở xa tâm quay hơn có tốc độ lớn hơn.','Với cùng tốc độ góc, vật ở xa tâm quay hơn có tốc độ nhỏ hơn.','v tỉ lệ thuận với r.'],
  ['Một radian là góc ở tâm chắn cung có độ dài bằng bán kính.','Một radian là góc ở tâm chắn cung có độ dài bằng đường kính.','θ = s/r = 1 khi s = r.']]);
HD(31,{
  hom:['NB','Hệ thức liên hệ giữa tốc độ góc và chu kì trong chuyển động tròn đều là',`${OM} = ${fr('2π',T_)}.`,[`${OM} = 2π${T_}.`,`${OM} = ${fr(T_,'2π')}.`,`${OM} = ${fr('π',T_)}.`],'Trong một chu kì vật quét góc 2π rad.'],
  vr:['NB','Hệ thức liên hệ giữa tốc độ và tốc độ góc trong chuyển động tròn đều là',`${V_} = ${OM}${r_}.`,[`${V_} = ${fr(OM,r_)}.`,`${V_} = ${OM}${r_}${sup(2)}.`,`${V_} = ${fr(r_,OM)}.`],'s = θr nên v = ωr.'],
  tw:['TH',`Vật M chuyển động tròn đều quanh tâm O như hình vẽ.${hinhTron(50,[[140,'(1)'],[230,'(2)'],[50,'(3)'],[185,'(4)']])}Mũi tên nào có thể biểu diễn vận tốc của vật?`,'Mũi tên (1).',['Mũi tên (2).','Mũi tên (3).','Mũi tên (4).'],'Vận tốc có phương tiếp tuyến, vuông góc với bán kính OM.']
});
BT(31,{
  om:['NB',r=>{const T=r.pick([.5,.2,2,4,5,10,.4,.8]);return{d:`Một vật chuyển động tròn đều với chu kì ${so(T)} s.`,nq:'Tốc độ góc của vật là',h:'tốc độ góc của vật',a:2*Math.PI/T,tr:2/T>=10?1:2,u:RADS,w:[2*Math.PI*T,Math.PI/T,4*Math.PI/T],s:`ω = 2π/T = 2π/${so(T)} ≈ ${so(lam(2*Math.PI/T,2/T>=10?1:2))} rad/s.`}}],
  v:['TH',r=>{const [w,R]=r.pick(tich([2,4,5,10,20,30,50],[.1,.2,.25,.3,.4,.5,.6]).filter(([w,R])=>tk(w*R)));return{d:`Một chất điểm chuyển động tròn đều trên đường tròn bán kính ${so(100*R)} cm với tốc độ góc ${w} ${RADS}.`,h:'tốc độ của chất điểm',a:w*R,u:MS,w:[w/R,w*R*2,100*w*R],s:`v = ωr = ${w}·${so(R)} = ${so(w*R)} m/s.`}}],
  f:['NB',r=>{const [n,t]=r.pick([[300,60],[120,60],[30,15],[50,10],[90,60],[150,60],[24,30],[45,30],[1200,60]]);return{d:`Một bánh xe quay đều được ${so(n)} vòng trong ${t} s.`,h:'tần số quay của bánh xe',a:n/t,u:'Hz',w:[t/n,2*n/t,n/t/2],s:`f = N/t = ${so(n)}/${t} = ${so(n/t)} Hz.`}}],
  T:['TH',r=>{const [n,t]=r.pick([[20,10],[5,20],[40,10],[10,25],[8,20],[50,20],[25,30],[4,30]]);return{d:`Một vật chuyển động tròn đều đi được ${n} vòng trong ${t} s.`,h:'chu kì của vật',a:t/n,u:'s',w:[n/t,2*t/n,t/n/2],s:`T = t/N = ${t}/${n} = ${so(t/n)} s.`}}],
  cung:['TH',r=>{const [a,R]=r.pick(tich([.5,.6,1.2,1.5,2,.8],[20,30,40,50,60]).filter(([a,R])=>tk(a*R)));return{d:`Một vật đi trên đường tròn bán kính ${R} cm, bán kính nối tâm với vật quét được góc ${so(a)} rad.`,h:'độ dài cung tròn vật đi được',a:a*R,u:'cm',w:[R/a,a*R/2,2*a*R],s:`s = θr = ${so(a)}·${R} = ${so(a*R)} cm.`}}],
  ot:['VD',r=>{const [v,D]=r.pick(tich([36,54,72,18],[50,60,40,80]));const w=v/3.6/(D/200);return{d:`Một ô tô chạy đều với tốc độ ${v} ${KMH}, bánh xe có đường kính ${D} cm lăn không trượt trên đường.`,h:'tốc độ góc của bánh xe quanh trục',a:w,u:RADS,tr:tk(w)?null:1,w:[w/2,w*3.6,2*w],s:`v = ${so(v/3.6)} m/s; ω = v/r = ${so(v/3.6)}/${so(D/200)} ${tk(w)?'=':'≈'} ${so(tk(w)?w:lam(w,1))} rad/s.`}}],
  kim:['VD',r=>{const L=r.pick([10,12,15,18,20,25]);const v=2*Math.PI*L/60;return{d:`Kim giây của một đồng hồ treo tường dài ${L} cm, quay đều.`,h:'tốc độ của đầu kim giây',a:v,tr:2,u:'cm/s',w:[v/2,L/60,2*Math.PI*L],s:`T = 60 s; v = 2πr/T = 2π·${L}/60 ≈ ${so(lam(v,2))} cm/s.`}}],
  td:['VDC',r=>{const [h,T]=r.pick([[400,92.5],[600,96.5],[500,94.5],[300,90.5]]);const v=2*Math.PI*(6400+h)/(T*60);return{d:`Một vệ tinh chuyển động tròn đều quanh Trái Đất ở độ cao ${h} km với chu kì ${so(T)} phút. Bán kính Trái Đất là ${so(6400)} km.`,h:'tốc độ của vệ tinh',a:v,tr:1,u:'km/s',w:[2*Math.PI*6400/(T*60)*.5,2*Math.PI*h/(T*60)*4,v*1.5],s:`r = ${so(6400+h)} km; v = 2πr/T = 2π·${so(6400+h)}/${so(T*60)} ≈ ${so(lam(v,1))} km/s.`}}]
});
NX(31,{
  dr:['NB',r=>{const [d,x]=r.pick([[30,'π/6'],[60,'π/3'],[90,'π/2'],[45,'π/4'],[120,'2π/3'],[270,'3π/2']]);return{q:`Góc ${d}° đổi ra radian bằng`,a:`${x} rad.`,w:['π/6','π/3','π/2','π/4','2π/3','3π/2'].filter(y=>y!==x).slice(0,4).map(y=>y+' rad.'),s:`${d}·π/180 = ${x} rad.`}}],
  ss:['TH',r=>{const k=r.pick([2,3,4]);return{q:`Hai điểm A và B trên một đĩa quay đều, khoảng cách từ A đến trục quay gấp ${k} lần khoảng cách từ B đến trục quay. Khi đó`,a:`tốc độ góc của A bằng của B, tốc độ của A gấp ${k} lần của B.`,w:[`tốc độ góc của A gấp ${k} lần của B, tốc độ của A bằng của B.`,`tốc độ góc và tốc độ của A đều gấp ${k} lần của B.`,`tốc độ góc của A bằng của B, tốc độ của B gấp ${k} lần của A.`],s:'Mọi điểm trên đĩa có cùng ω; v = ωr.'}}]
});
DB(31,{
  d1:['TH',r=>{const [n,R]=r.pick([[60,20],[30,40],[120,10],[90,20],[150,30]]),f=n/60;return{d:`Một cánh quạt quay đều ${n} vòng trong một phút. Điểm M ở đầu cánh cách trục quay ${R} cm.`,i:[
    [`Tần số quay của cánh quạt là ${so(f)} Hz.`,`Tần số quay của cánh quạt là ${n} Hz.`,`${n}/60 = ${so(f)} Hz.`],
    [`Tốc độ góc của cánh quạt là ${so(2*f)==='1'?'':so(2*f)}π rad/s.`,`Tốc độ góc của cánh quạt là ${so(4*f)}π rad/s.`,`ω = 2πf = ${so(2*f)==='1'?'':so(2*f)}π rad/s.`],
    [`Tốc độ của điểm M gấp đôi tốc độ của điểm cách trục ${R/2} cm.`,`Tốc độ của điểm M bằng tốc độ của điểm cách trục ${R/2} cm.`,'v = ωr, cùng ω.'],
    ['Vận tốc của điểm M luôn thay đổi hướng.','Vận tốc của điểm M không đổi.','Phương của vận tốc luôn tiếp tuyến với quỹ đạo.']]}}],
  d2:['VD',r=>{const [w,R]=r.pick([[10,.4],[5,.6],[20,.3],[4,.5],[8,.25]]);return{d:`Một chất điểm chuyển động tròn đều trên quỹ đạo bán kính ${so(100*R)} cm với tốc độ góc ${w} rad/s.`,i:[
    [`Tốc độ của chất điểm là ${so(w*R)} m/s.`,`Tốc độ của chất điểm là ${so(w*R*100)} m/s.`,`v = ${w}·${so(R)} = ${so(w*R)} m/s.`],
    [`Chu kì của chất điểm xấp xỉ ${so(lam(2*Math.PI/w,2))} s.`,`Chu kì của chất điểm xấp xỉ ${so(lam(Math.PI/w,2))} s.`,`T = 2π/${w} ≈ ${so(lam(2*Math.PI/w,2))} s.`],
    [`Trong 5 s, bán kính nối tâm với chất điểm quét được góc ${5*w} rad.`,`Trong 5 s, bán kính nối tâm với chất điểm quét được góc ${so(w/5)} rad.`,`θ = ωt = ${w}·5 = ${5*w} rad.`],
    [`Trong 5 s, chất điểm đi được quãng đường ${so(5*w*R)} m.`,`Trong 5 s, chất điểm đi được quãng đường ${so(10*w*R)} m.`,`s = vt = ${so(w*R)}·5 = ${so(5*w*R)} m.`]]}}]
});
TA(31,{
  t1:['TH',r=>{const [n,t,R]=r.pick([[20,10,25],[30,60,40],[50,20,20],[15,30,50]]),f=n/t,w=2*Math.PI*f;return{d:`Một bánh xe bán kính ${R} cm quay đều được ${n} vòng trong ${t} s. Lấy π ≈ 3,14.`,p:[
    ['Tính chu kì và tần số quay của bánh xe.',[[`T = ${t}/${n} = ${so(+(t/n).toFixed(2))} s`,.25],[`f = ${n}/${t} = ${so(f)} Hz`,.25]]],
    ['Tính tốc độ góc và tốc độ của một điểm trên vành bánh xe.',[[`ω = 2πf ≈ ${so(lam(6.28*f,2))} rad/s`,.25],[`v = ωr ≈ ${so(lam(6.28*f*R/100,2))} m/s`,.25]]]]}}],
  t2:['VD',r=>{const [v,D]=r.pick([[36,50],[54,60],[72,80],[18,40]]),w=v/3.6/(D/200);return{d:`Một ô tô chạy đều với tốc độ ${v} km/h. Bánh xe có đường kính ${D} cm, lăn không trượt.`,p:[
    ['Tính tốc độ góc của bánh xe.',[[`v = ${so(v/3.6)} m/s, r = ${so(D/200)} m`,.25],[`ω = v/r = ${so(w)} rad/s`,.25]]],
    ['Tính số vòng bánh xe quay được trong 1 phút (làm tròn đến hàng đơn vị). Nếu thay bánh xe có đường kính lớn hơn mà tốc độ góc như cũ thì tốc độ xe thay đổi thế nào?',[[`N = ω·60/(2π) ≈ ${so(lam(w*60/2/Math.PI,0))} vòng`,.25],['v = ωr nên tốc độ xe tăng',.25]]]]}}]
});

/* ---------------- Bài 32. Lực hướng tâm và gia tốc hướng tâm ---------------- */
LT(32,'ht','NB','gia tốc hướng tâm và lực hướng tâm',[
  ['Gia tốc trong chuyển động tròn đều luôn hướng vào tâm quỹ đạo.','Gia tốc trong chuyển động tròn đều bằng không vì tốc độ không đổi.','Hướng của vận tốc thay đổi nên có gia tốc.'],
  ['Gia tốc hướng tâm đặc trưng cho sự thay đổi về hướng của vận tốc.','Gia tốc hướng tâm đặc trưng cho sự thay đổi về độ lớn của vận tốc.','Tốc độ không đổi, chỉ có hướng thay đổi.'],
  ['Lực hướng tâm là hợp lực của các lực tác dụng lên vật chuyển động tròn đều.','Lực hướng tâm là một loại lực mới, tồn tại độc lập với các lực khác.','Lực hướng tâm có thể là lực căng, lực ma sát, lực hấp dẫn hoặc hợp lực của chúng.'],
  ['Gia tốc hướng tâm vuông góc với vận tốc của vật.','Gia tốc hướng tâm cùng hướng với vận tốc của vật.','Vận tốc theo phương tiếp tuyến, gia tốc theo phương bán kính.'],
  ['Với cùng bán kính, tốc độ tăng gấp đôi thì gia tốc hướng tâm tăng gấp bốn.','Với cùng bán kính, tốc độ tăng gấp đôi thì gia tốc hướng tâm tăng gấp đôi.','a = v²/r.'],
  ['Độ lớn gia tốc hướng tâm trong chuyển động tròn đều không đổi.','Vectơ gia tốc hướng tâm trong chuyển động tròn đều không đổi.','Hướng của gia tốc luôn thay đổi vì luôn hướng vào tâm.']]);
LT(32,'tt','TH','lực hướng tâm trong thực tế',[
  ['Lực hấp dẫn của Trái Đất đóng vai trò lực hướng tâm giữ Mặt Trăng chuyển động quanh Trái Đất.','Lực ma sát đóng vai trò lực hướng tâm giữ Mặt Trăng chuyển động quanh Trái Đất.','Trong vũ trụ không có mặt tiếp xúc để có ma sát.'],
  ['Khi ô tô vào khúc cua trên đường phẳng ngang, lực ma sát nghỉ giữa lốp xe và mặt đường đóng vai trò lực hướng tâm.','Khi ô tô vào khúc cua trên đường phẳng ngang, trọng lực đóng vai trò lực hướng tâm.','Trọng lực thẳng đứng, không hướng vào tâm khúc cua.'],
  ['Mặt đường ở khúc cua thường được làm nghiêng về phía tâm để xe vào cua an toàn hơn.','Mặt đường ở khúc cua thường được làm nghiêng ra phía ngoài để xe vào cua an toàn hơn.','Khi nghiêng vào tâm, phản lực của mặt đường góp phần tạo lực hướng tâm.'],
  ['Xe phải giảm tốc độ khi vào khúc cua có bán kính nhỏ.','Xe phải tăng tốc độ khi vào khúc cua có bán kính nhỏ.','F = mv²/r, r nhỏ thì lực cần thiết lớn.'],
  ['Khi buộc vật vào dây và quay trong mặt phẳng ngang nhẵn, lực căng dây là lực hướng tâm.','Khi buộc vật vào dây và quay trong mặt phẳng ngang nhẵn, trọng lực là lực hướng tâm.','Trọng lực cân bằng với phản lực của mặt phẳng.'],
  ['Khi dây đứt, vật đang chuyển động tròn sẽ văng theo phương tiếp tuyến.','Khi dây đứt, vật đang chuyển động tròn sẽ văng theo phương bán kính ra xa tâm.','Không còn lực hướng tâm, vật giữ nguyên vận tốc theo quán tính.']]);
HD(32,{
  hct:['NB','Công thức nào sau đây tính độ lớn gia tốc hướng tâm?',`${AHT} = ${fr(V_+sup(2),r_)}.`,[`${AHT} = ${fr(V_,r_)}.`,`${AHT} = ${V_}${sup(2)}${r_}.`,`${AHT} = ${fr(OM+sup(2),r_)}.`],'aht = v²/r = ω²r.'],
  hFht:['NB','Công thức nào sau đây tính độ lớn lực hướng tâm?',`${FHT} = ${M_}${OM}${sup(2)}${r_}.`,[`${FHT} = ${M_}${OM}${r_}.`,`${FHT} = ${M_}${V_}${r_}.`,`${FHT} = ${fr(M_+OM+sup(2),r_)}.`],'F = maht = mv²/r = mω²r.'],
  hv:['TH',`Vật M chuyển động tròn đều quanh tâm O theo chiều ngược kim đồng hồ.${hinhTron(50,[[140,'(1)'],[230,'(2)'],[50,'(3)'],[320,'(4)']])}Mũi tên biểu diễn gia tốc của vật là`,'mũi tên (2).',['mũi tên (1).','mũi tên (3).','mũi tên (4).'],'Gia tốc hướng vào tâm O.']
});
const HT32=tich([1,2,3,4,5,6,10,15,20],[.5,1,2,4,5,10,20,50,100]).map(([v,R])=>[v,R,v*v/R]).filter(x=>tk(x[2])&&x[2]>=.2&&x[2]<=40&&x[0]!==x[1]&&x[0]*2!==x[1]*1&&(x[1]>=10)===(x[0]>=5));
BT(32,{
  a:['NB',r=>{const [v,R,a]=r.pick(HT32);return{d:`Một vật chuyển động tròn đều với tốc độ ${v} ${MS} trên quỹ đạo bán kính ${so(R)} m.`,h:'độ lớn gia tốc hướng tâm',a,u:MS2,w:[v/R===a?2*a:v/R,2*a,a/2],s:`a = v²/r = ${v}²/${so(R)} = ${so(a)} m/s².`}}],
  om:['TH',r=>{const [w,R]=r.pick(tich([2,4,5,10,20],[.1,.2,.25,.4,.5]).filter(([w,R])=>tk(w*w*R)));return{d:`Một vật chuyển động tròn đều với tốc độ góc ${w} ${RADS} trên quỹ đạo bán kính ${so(100*R)} cm.`,h:'độ lớn gia tốc hướng tâm',a:w*w*R,u:MS2,w:[w*R,w*w*R/2,2*w*w*R],s:`a = ω²r = ${w}²·${so(R)} = ${so(w*w*R)} m/s².`}}],
  F:['TH',r=>{const [m,w,R]=r.pick(tich([.1,.2,.5,1,.3],[4,5,10,8],[.2,.4,.5,.25]).filter(([m,w,R])=>tk(m*w*w*R)));return{d:`Một vật nhỏ khối lượng ${so(m*1000)} g buộc vào dây, chuyển động tròn đều trên mặt bàn nằm ngang nhẵn với tốc độ góc ${w} ${RADS}. Bán kính quỹ đạo ${so(100*R)} cm.`,h:'độ lớn lực căng dây',a:m*w*w*R,u:'N',w:[m*w*R,2*m*w*w*R,10*m===m*w*w*R?5*m:10*m],s:`T = mω²r = ${so(m)}·${w}²·${so(R)} = ${so(m*w*w*R)} N.`}}],
  xe:['VD',r=>{const [m,v,R]=r.pick(tich([1000,1200,1500,2000],[10,15,20],[50,100,80,60,200]).filter(([m,v,R])=>tk(m*v*v/R/1000)&&v*v/R<=6));return{d:`Ô tô khối lượng ${so(m)} kg chạy đều với tốc độ ${v} ${MS} qua khúc cua nằm ngang có bán kính ${R} m.`,h:'độ lớn lực hướng tâm tác dụng lên ô tô',a:m*v*v/R/1000,u:'kN',w:[m*v/R/1000,m*v*v/R/2000,m/100],s:`F = mv²/r = ${so(m)}·${v}²/${R} = ${so(m*v*v/R)} N = ${so(m*v*v/R/1000)} kN.`}}],
  vmax:['VD',r=>{const [k,R,v]=r.pick([[.5,20,10],[.4,100,20],[.5,45,15],[.8,50,20],[.6,24,12],[.2,50,10],[.45,50,15],[.4,25,10]]);return{d:`Một ô tô chạy đều qua khúc cua nằm ngang bán kính ${R} m. Hệ số ma sát nghỉ cực đại giữa lốp xe và mặt đường là ${so(k)}. ${GT}`,h:'tốc độ lớn nhất để xe không bị trượt',a:v,u:MS,w:[v*v,v/2,v*1.5],s:`mv²/r ≤ μmg nên v ≤ √(μgr) = √(${so(k)}·10·${R}) = ${v} m/s.`}}],
  cau:['VDC',r=>{const [m,v,R]=r.pick(tich([1000,1500,2000,1200],[10,20,15],[50,100,80,90,60]).filter(([m,v,R])=>v*v/R<9&&tk(m*(10-v*v/R)/1000)));const N=m*(10-v*v/R)/1000;return{d:`Ô tô khối lượng ${so(m)} kg chạy qua điểm cao nhất của chiếc cầu vồng lên bán kính cong ${R} m với tốc độ ${v} ${MS}. ${GT}`,h:'độ lớn áp lực của ô tô lên cầu tại điểm đó',a:N,u:'kN',w:[m/100,m*(10+v*v/R)/1000,m*v*v/R/1000===N?N/2:m*v*v/R/1000],s:`P − N = mv²/r nên N = ${so(m)}·(10 − ${v}²/${R}) = ${so(N*1000)} N = ${so(N)} kN.`}}],
  day:['VDC',r=>{const [m,v,R,T]=r.pick(tich([.1,.2,.5,1],[2,3,4,5],[.5,.4,.8,1]).map(([m,v,R])=>[m,v,R,m*(10+v*v/R)]).filter(x=>tk(x[3])));return{d:`Quả cầu nhỏ khối lượng ${so(m*1000)} g treo ở đầu dây dài ${so(R*100)} cm. Khi quả cầu đi qua vị trí thấp nhất, tốc độ của nó là ${v} ${MS}. ${GT}`,h:'lực căng dây tại vị trí thấp nhất',a:T,u:'N',w:[10*m,m*v*v/R,Math.abs(m*(v*v/R-10))||T/2],s:`T − mg = mv²/r nên T = ${so(m)}·(10 + ${v}²/${so(R)}) = ${so(T)} N.`}}]
});
NX(32,{
  nd:['TH',r=>{const L=[['Vệ tinh nhân tạo chuyển động tròn đều quanh Trái Đất','Lực hấp dẫn của Trái Đất.'],['Vật nhỏ nằm yên so với đĩa nằm ngang đang quay đều','Lực ma sát nghỉ.'],['Hòn đá buộc vào dây quay đều trên mặt bàn ngang rất nhẵn','Lực căng của dây.']],x=r.pick(L);return{q:`${x[0]}. Lực nào đóng vai trò lực hướng tâm?`,a:x[1],w:['Lực hấp dẫn của Trái Đất.','Lực ma sát nghỉ.','Lực căng của dây.','Lực cản của không khí.'].filter(y=>y!==x[1]),s:'Lực hướng tâm là lực (hoặc hợp lực) hướng vào tâm quỹ đạo của vật.'}}]
});
DB(32,{
  d1:['TH',r=>{const [m,w,R]=r.pick([[.2,5,.4],[.5,4,.5],[.1,10,.5],[.4,5,.5],[.25,4,1]]);return{d:`Vật khối lượng ${so(m*1000)} g buộc vào đầu dây dài ${so(R*100)} cm, chuyển động tròn đều trên mặt phẳng ngang nhẵn với tốc độ góc ${w} rad/s, đầu kia của dây giữ cố định.`,i:[
    [`Gia tốc hướng tâm của vật có độ lớn ${so(w*w*R)} m/s².`,`Gia tốc hướng tâm của vật có độ lớn ${so(w*R)} m/s².`,`a = ${w}²·${so(R)} = ${so(w*w*R)} m/s².`],
    [`Lực căng dây có độ lớn ${so(m*w*w*R)} N.`,`Lực căng dây có độ lớn ${so(2*m*w*w*R)} N.`,`T = ma = ${so(m)}·${so(w*w*R)} = ${so(m*w*w*R)} N.`],
    ['Trọng lực và phản lực của mặt phẳng cân bằng nhau.','Trọng lực đóng vai trò lực hướng tâm.','Hai lực này theo phương thẳng đứng.'],
    ['Nếu dây đứt, vật chuyển động thẳng theo phương tiếp tuyến với quỹ đạo.','Nếu dây đứt, vật chuyển động thẳng về phía tâm quỹ đạo.','Vật giữ nguyên vận tốc lúc dây đứt.']]}}],
  d2:['VD',r=>{const [m,v,R,k]=r.pick([[1200,10,50,.5],[1000,15,75,.6],[1500,20,100,.8],[2000,10,40,.5]]),a=v*v/R;return{d:`Ô tô khối lượng ${so(m)} kg vào khúc cua nằm ngang bán kính ${R} m với tốc độ ${v} m/s. Hệ số ma sát nghỉ cực đại giữa lốp và mặt đường là ${so(k)}, lấy ${G_} = 10 m/s².`,i:[
    [`Gia tốc hướng tâm của xe là ${so(a)} m/s².`,`Gia tốc hướng tâm của xe là ${so(+(v/R).toFixed(2))} m/s².`,`${v}²/${R} = ${so(a)} m/s².`],
    [`Lực hướng tâm cần thiết là ${so(m*a)} N.`,`Lực hướng tâm cần thiết là ${so(m*10)} N.`,`${so(m)}·${so(a)} = ${so(m*a)} N.`],
    [`Lực ma sát nghỉ cực đại là ${so(k*m*10)} N nên xe không bị trượt.`,`Lực ma sát nghỉ cực đại là ${so(k*m*10)} N nên xe bị trượt ra ngoài.`,`${so(k*m*10)} N lớn hơn ${so(m*a)} N.`],
    ['Khi trời mưa, lái xe cần giảm tốc độ vì hệ số ma sát giảm.','Khi trời mưa, lái xe có thể giữ nguyên tốc độ vì lực hướng tâm cần thiết giảm.','Lực hướng tâm cần thiết không đổi nhưng lực ma sát cực đại giảm.']]}}]
});
TA(32,{
  t1:['TH',r=>{const [v,R,m]=r.pick([[4,2,.5],[6,4,2],[10,20,1000],[15,50,1200],[5,10,60]]),a=v*v/R;return{d:`Một vật khối lượng ${so(m)} kg chuyển động tròn đều với tốc độ ${v} m/s trên quỹ đạo bán kính ${R} m.`,p:[
    ['Nêu hướng và tính độ lớn gia tốc của vật.',[['Gia tốc hướng vào tâm quỹ đạo',.25],[`a = v²/r = ${v}²/${R} = ${so(a)} m/s²`,.25]]],
    ['Tính độ lớn lực hướng tâm. Lực này thay đổi thế nào nếu tốc độ tăng gấp đôi?',[[`F = ma = ${so(m)}·${so(a)} = ${so(m*a)} N`,.25],['F tỉ lệ với v² nên tăng gấp bốn',.25]]]]}}],
  t2:['VD',r=>{const [k,R,v]=r.pick([[.5,20,10],[.4,100,20],[.5,45,15],[.8,50,20]]);return{d:`Một khúc cua nằm ngang có bán kính ${R} m. Hệ số ma sát nghỉ cực đại giữa lốp xe và mặt đường khô là ${so(k)}, lấy ${G_} = 10 m/s².`,p:[
    ['Tính tốc độ lớn nhất để xe không bị trượt khỏi đường.',[['Lực ma sát nghỉ là lực hướng tâm: mv²/r ≤ μmg',.25],[`v ≤ √(${so(k)}·10·${R}) = ${v} m/s`,.25]]],
    ['Vì sao biển báo ở khúc cua thường yêu cầu giảm tốc độ, nhất là khi trời mưa? Nêu một cách làm đường để tăng an toàn.',[['Đường ướt làm hệ số ma sát giảm nên tốc độ lớn nhất cho phép giảm',.25],['Làm mặt đường nghiêng về phía tâm khúc cua',.25]]]]}}]
});

/* ---------------- Bài 33. Biến dạng của vật rắn ---------------- */
LT(33,'bd','NB','biến dạng của vật rắn',[
  ['Biến dạng đàn hồi là biến dạng mà vật trở lại hình dạng, kích thước ban đầu khi thôi tác dụng lực.','Biến dạng đàn hồi là biến dạng mà vật giữ nguyên hình dạng mới khi thôi tác dụng lực.','Giữ nguyên hình dạng mới là biến dạng dẻo.'],
  ['Biến dạng kéo làm vật dài ra theo phương của lực.','Biến dạng nén làm vật dài ra theo phương của lực.','Biến dạng nén làm vật ngắn lại.'],
  ['Giới hạn đàn hồi là giới hạn mà trong đó vật rắn còn giữ được tính đàn hồi.','Vật rắn giữ được tính đàn hồi với mọi lực tác dụng.','Vượt giới hạn đàn hồi, vật bị biến dạng vĩnh viễn.'],
  ['Lực đàn hồi của lò xo xuất hiện khi lò xo bị kéo dãn hoặc nén lại.','Lực đàn hồi của lò xo xuất hiện khi lò xo có chiều dài tự nhiên.','Không biến dạng thì không có lực đàn hồi.'],
  ['Lực đàn hồi của lò xo ngược chiều với biến dạng của lò xo.','Lực đàn hồi của lò xo cùng chiều với biến dạng của lò xo.','Lực đàn hồi có xu hướng đưa lò xo về chiều dài tự nhiên.'],
  ['Cột nhà chịu biến dạng nén, dây cáp treo cầu chịu biến dạng kéo.','Cột nhà chịu biến dạng kéo, dây cáp treo cầu chịu biến dạng nén.','Cột đỡ tải trọng đè xuống; dây cáp bị kéo căng.']]);
LT(33,'hk','TH','định luật Hooke và độ cứng của lò xo',[
  ['Trong giới hạn đàn hồi, độ lớn lực đàn hồi tỉ lệ thuận với độ biến dạng của lò xo.','Trong giới hạn đàn hồi, độ lớn lực đàn hồi tỉ lệ nghịch với độ biến dạng của lò xo.','F = k|Δl|.'],
  ['Độ cứng của lò xo có đơn vị N/m.','Độ cứng của lò xo có đơn vị N·m.','k = F/|Δl|.'],
  ['Cùng lực kéo, lò xo có độ cứng lớn hơn thì dãn ít hơn.','Cùng lực kéo, lò xo có độ cứng lớn hơn thì dãn nhiều hơn.','Δl = F/k.'],
  ['Độ cứng của lò xo phụ thuộc vào kích thước, hình dạng và vật liệu làm lò xo.','Độ cứng của lò xo phụ thuộc vào khối lượng vật treo.','Độ cứng là đặc trưng của lò xo.'],
  ['Đồ thị lực đàn hồi theo độ dãn trong giới hạn đàn hồi là đoạn thẳng đi qua gốc toạ độ.','Đồ thị lực đàn hồi theo độ dãn trong giới hạn đàn hồi là một đường cong.','F tỉ lệ thuận với Δl.'],
  ['Lực kế lò xo hoạt động dựa trên định luật Hooke.','Lực kế lò xo hoạt động dựa trên định luật bảo toàn động lượng.','Độ dãn của lò xo tỉ lệ với lực cần đo.']]);
HD(33,{
  ct:['NB','Biểu thức của định luật Hooke cho lò xo trong giới hạn đàn hồi là',`${LF}${sub('đh')} = ${K_}|${DL}|.`,[`${LF}${sub('đh')} = ${fr(K_,'|'+DL+'|')}.`,`${LF}${sub('đh')} = ${K_}|${DL}|${sup(2)}.`,`${LF}${sub('đh')} = ${fr('|'+DL+'|',K_)}.`],'Lực đàn hồi tỉ lệ thuận với độ biến dạng.'],
  vd:['TH','Trường hợp nào sau đây là biến dạng nén?','Trụ cầu chịu tải trọng của cầu.',['Dây cáp cần cẩu đang nâng hàng.','Dây chun được kéo căng.','Lò xo của lực kế khi đang đo trọng lượng vật.'],'Trụ cầu bị ép từ hai đầu; các trường hợp còn lại là biến dạng kéo.'],
  deo:['TH','Trường hợp nào sau đây là biến dạng dẻo?','Nặn đất sét thành hình con vật.',['Kéo nhẹ rồi thả lò xo bút bi.','Bóp nhẹ quả bóng cao su.','Uốn nhẹ thước nhựa rồi thả ra.'],'Đất sét không trở lại hình dạng ban đầu.']
});
const LX33=tich([20,25,40,50,80,100,200],[1,2,2.5,3,4,5,8,10]).map(([k,x])=>[k,x,k*x/100]).filter(x=>tk(x[2])&&x[2]>=.5);
BT(33,{
  F:['NB',r=>{const [k,x,F]=r.pick(LX33);return{d:`Một lò xo có độ cứng ${k} ${NMk} bị dãn ${so(x)} cm trong giới hạn đàn hồi.`,h:'độ lớn lực đàn hồi của lò xo',a:F,u:'N',w:[100*F,k/x===F?2*F:k/x,F/2],s:`F = k|Δl| = ${k}·${so(x/100)} = ${so(F)} N.`}}],
  k:['TH',r=>{const [k,x,F]=r.pick(LX33);return{d:`Tác dụng lực kéo ${so(F)} N vào lò xo thì lò xo dãn ${so(x)} cm (trong giới hạn đàn hồi).`,h:'độ cứng của lò xo',a:k,u:NMk,w:[k/100,k/2,2*k],s:`k = F/|Δl| = ${so(F)}/${so(x/100)} = ${k} N/m.`}}],
  l:['TH',r=>{const [k,m,l0]=r.pick(tich([50,100,40,25,200],[100,200,500,400,250],[20,25,30]).filter(([k,m,l0])=>tk(m/k,l0+m/k)&&m/k<=12));return{d:`Một lò xo có chiều dài tự nhiên ${l0} cm, độ cứng ${k} ${NMk} được treo thẳng đứng. Treo vật khối lượng ${m} g vào đầu dưới của lò xo. ${GT}`,h:'chiều dài của lò xo khi vật cân bằng',a:l0+m/k,u:'cm',w:[l0-m/k,m/k,l0+m/k/2],s:`Δl = mg/k = ${so(m/1000)}·10/${k} = ${so(m/k/100)} m = ${so(m/k)} cm; l = ${l0} + ${so(m/k)} = ${so(l0+m/k)} cm.`}}],
  dt:['TH',r=>{const [k,x]=r.pick([[50,8],[100,6],[40,10],[25,8],[200,5],[50,4]]);return{d:`Đồ thị dưới biểu diễn sự phụ thuộc của lực đàn hồi vào độ dãn của một lò xo.${dtQT({xm:x,ym:k*x/100,nx:'Δl (cm)',ny:'F (N)',giong:true,L:[{p:[[0,0],[x,k*x/100]]}],diem:[[x,k*x/100,'',5,-6]],tx:[[x,so(x)]],ty:[[k*x/100,so(k*x/100)]]})}`,h:'độ cứng của lò xo',a:k,u:NMk,w:[k/100,2*k,x*x/k*10===k?k/2:k*1.5],s:`k = F/Δl = ${so(k*x/100)}/${so(x/100)} = ${k} N/m.`}}],
  hai:['VD',r=>{const [F1,x1,F2]=r.pick(tich([2,3,4,5,6],[2,3,4,5],[1,8,9,10,12]).filter(([F1,x1,F2])=>F1!==F2&&tk(F2*x1/F1)&&F2*x1/F1<=15));return{d:`Khi treo vật có trọng lượng ${F1} N, lò xo dãn ${x1} cm. Trong giới hạn đàn hồi, thay bằng vật có trọng lượng ${F2} N.`,h:'độ dãn của lò xo',a:F2*x1/F1,u:'cm',w:[F1*x1/F2,x1+F2-F1>0?x1+F2-F1:F2,2*F2*x1/F1],s:`Δl₂ = Δl₁·F₂/F₁ = ${x1}·${F2}/${F1} = ${so(F2*x1/F1)} cm.`}}],
  l0:['VD',r=>{const [l0,a,b,k]=r.pick(tich([20,24,25,30],[1,2,3],[4,5,6],[1,2,.5]));const l1=l0+a*k,l2=l0+b*k;return{d:`Một lò xo treo thẳng đứng, chiều dài là ${so(l1)} cm khi chịu lực kéo ${a} N và ${so(l2)} cm khi chịu lực kéo ${b} N. Lò xo còn trong giới hạn đàn hồi.`,h:'chiều dài tự nhiên của lò xo',a:l0,u:'cm',w:[(l1+l2)/2,l1-a*k/2,l0-a*k],s:`Lực tăng ${b-a} N thì dài thêm ${so(l2-l1)} cm, tức ${so(k)} cm cho mỗi niutơn; l₀ = ${so(l1)} − ${so(a*k)} = ${l0} cm.`}}],
  ss:['VDC',r=>{const [a,b,F]=r.pick([[60,40,6],[100,100,5],[50,30,4],[80,120,10],[150,50,8],[40,40,4]]);return{d:`Hai lò xo nhẹ có cùng chiều dài tự nhiên, độ cứng ${a} N/m và ${b} N/m được ghép song song (cùng dãn như nhau). Kéo hệ bằng lực ${F} N.`,h:'độ dãn của mỗi lò xo',a:100*F/(a+b),u:'cm',w:[100*F/a,100*F/b===100*F/a?50*F/(a+b):100*F/b,200*F/(a+b)],s:`F = k₁Δl + k₂Δl nên Δl = ${F}/(${a} + ${b}) = ${so(F/(a+b))} m = ${so(100*F/(a+b))} cm.`}}]
});
DEM(33,'dem','TH','biến dạng của vật rắn và lực đàn hồi',[
  ['Khi bị nén, lò xo tác dụng lực đẩy lên vật nén nó.','Khi bị nén, lò xo tác dụng lực kéo lên vật nén nó.','Lực đàn hồi chống lại biến dạng.'],
  ['Kéo lò xo vượt quá giới hạn đàn hồi thì lò xo không trở lại chiều dài ban đầu.','Kéo lò xo với lực lớn bất kì, lò xo vẫn trở lại chiều dài ban đầu.','Có giới hạn đàn hồi.'],
  ['Lò xo giảm xóc của xe máy chịu biến dạng nén khi xe chở nặng.','Lò xo giảm xóc của xe máy không biến dạng khi xe chở nặng.','Trọng lượng người và hàng nén lò xo.'],
  ['Độ biến dạng của lò xo bằng hiệu của chiều dài khi biến dạng và chiều dài tự nhiên.','Độ biến dạng của lò xo bằng tổng của chiều dài khi biến dạng và chiều dài tự nhiên.','Δl = l − l₀.'],
  ['Hai lò xo khác nhau có thể có cùng độ cứng.','Lò xo dài hơn thì luôn có độ cứng lớn hơn.','Độ cứng phụ thuộc nhiều yếu tố.'],
  ['Khi treo vật nặng gấp đôi, độ dãn của lò xo tăng gấp đôi (trong giới hạn đàn hồi).','Khi treo vật nặng gấp đôi, độ dãn của lò xo tăng gấp bốn (trong giới hạn đàn hồi).','Độ dãn tỉ lệ thuận với lực.']]);
DB(33,{
  d1:['TH',r=>{const [l0,k,m]=r.pick([[20,100,200],[25,50,100],[30,50,200],[20,40,200],[15,100,500]]),x=m/k;return{d:`Lò xo nhẹ có chiều dài tự nhiên ${l0} cm, độ cứng ${k} N/m được treo thẳng đứng, đầu dưới gắn vật khối lượng ${m} g. Lấy ${G_} = 10 m/s², lò xo trong giới hạn đàn hồi.`,i:[
    ['Lò xo chịu biến dạng kéo.','Lò xo chịu biến dạng nén.','Vật kéo lò xo dài ra.'],
    [`Khi vật cân bằng, lực đàn hồi có độ lớn ${so(m/100)} N.`,`Khi vật cân bằng, lực đàn hồi có độ lớn ${so(m/10)} N.`,`F = P = ${so(m/1000)}·10 = ${so(m/100)} N.`],
    [`Độ dãn của lò xo khi vật cân bằng là ${so(x)} cm.`,`Độ dãn của lò xo khi vật cân bằng là ${so(2*x)} cm.`,`Δl = ${so(m/100)}/${k} = ${so(x/100)} m.`],
    [`Chiều dài của lò xo khi vật cân bằng là ${so(l0+x)} cm.`,`Chiều dài của lò xo khi vật cân bằng là ${so(l0-x)} cm.`,`${l0} + ${so(x)} = ${so(l0+x)} cm.`]]}}],
  d2:['VD',r=>{const [k,l0]=r.pick([[50,20],[25,18],[100,22],[40,15]]),P=[1,2,3,4],L=P.map(p=>l0+100*p/k);return{d:`Một nhóm học sinh treo các vật có trọng lượng khác nhau vào lò xo và đo chiều dài lò xo:${tableHTML(['Trọng lượng (N)',...P.map(String)],[['Chiều dài (cm)',...L.map(so)]])}Lò xo trong giới hạn đàn hồi.`,i:[
    [`Mỗi khi trọng lượng tăng 1 N, lò xo dài thêm ${so(100/k)} cm.`,`Mỗi khi trọng lượng tăng 1 N, lò xo dài thêm ${so(200/k)} cm.`,`${so(L[1])} − ${so(L[0])} = ${so(100/k)} cm.`],
    [`Chiều dài tự nhiên của lò xo là ${l0} cm.`,`Chiều dài tự nhiên của lò xo là ${so(L[0])} cm.`,`${so(L[0])} − ${so(100/k)} = ${l0} cm.`],
    [`Độ cứng của lò xo là ${k} N/m.`,`Độ cứng của lò xo là ${2*k} N/m.`,`k = 1/${so(1/k)} = ${k} N/m.`],
    [`Khi treo vật có trọng lượng 5 N, chiều dài lò xo là ${so(l0+500/k)} cm.`,`Khi treo vật có trọng lượng 5 N, chiều dài lò xo là ${so(500/k)} cm.`,`${l0} + 5·${so(100/k)} = ${so(l0+500/k)} cm.`]]}}]
});
TA(33,{
  t1:['TH',r=>{const [l0,k,m]=r.pick([[20,100,200],[25,50,100],[30,50,200],[20,40,200],[15,100,500]]),x=m/k;return{d:`Một lò xo có chiều dài tự nhiên ${l0} cm, khi treo vật khối lượng ${m} g thì lò xo dài ${so(l0+x)} cm. Lấy ${G_} = 10 m/s², lò xo trong giới hạn đàn hồi.`,p:[
    ['Phát biểu định luật Hooke và tính độ dãn của lò xo.',[['Trong giới hạn đàn hồi, độ lớn lực đàn hồi tỉ lệ thuận với độ biến dạng của lò xo',.25],[`Δl = ${so(l0+x)} − ${l0} = ${so(x)} cm`,.25]]],
    ['Tính độ cứng của lò xo.',[['Vật cân bằng: kΔl = mg',.25],[`k = ${so(m/100)}/${so(x/100)} = ${k} N/m`,.25]]]]}}],
  t2:['VD',r=>{const [k,l0,L]=r.pick([[50,20,30],[100,24,32],[25,18,30],[40,15,25]]);return{d:`Một lò xo có chiều dài tự nhiên ${l0} cm, độ cứng ${k} N/m, chiều dài lớn nhất trong giới hạn đàn hồi là ${L} cm. Lấy ${G_} = 10 m/s².`,p:[
    ['Tính lực kéo lớn nhất mà lò xo còn trong giới hạn đàn hồi.',[[`Δl<sub>max</sub> = ${L} − ${l0} = ${L-l0} cm = ${so((L-l0)/100)} m`,.25],[`F<sub>max</sub> = ${k}·${so((L-l0)/100)} = ${so(k*(L-l0)/100)} N`,.25]]],
    ['Dùng lò xo này làm lực kế thì đo được vật có khối lượng lớn nhất bao nhiêu? Vì sao không nên đo vật nặng hơn?',[[`m = F/g = ${so(k*(L-l0)/100)}/10 = ${so(k*(L-l0)/1000)} kg`,.25],['Vật nặng hơn làm lò xo vượt giới hạn đàn hồi, lực kế không còn đo đúng',.25]]]]}}]
});

/* ---------------- Bài 34. Khối lượng riêng. Áp suất chất lỏng ---------------- */
LT(34,'kl','NB','khối lượng riêng và áp suất',[
  ['Khối lượng riêng của một chất bằng khối lượng của một đơn vị thể tích chất đó.','Khối lượng riêng của một chất bằng thể tích của một đơn vị khối lượng chất đó.','ρ = m/V.'],
  ['Đơn vị của khối lượng riêng là kg/m³.','Đơn vị của khối lượng riêng là N/m³.','N/m³ là đơn vị của trọng lượng riêng.'],
  ['Áp suất đặc trưng cho tác dụng của áp lực lên một đơn vị diện tích.','Áp suất đặc trưng cho tác dụng của trọng lực lên một đơn vị thể tích.','p = F/S.'],
  ['Đơn vị của áp suất trong hệ SI là paxcan (Pa), 1 Pa = 1 N/m².','Đơn vị của áp suất trong hệ SI là niutơn (N).','Niutơn là đơn vị của lực.'],
  ['Cùng áp lực, diện tích bị ép càng nhỏ thì áp suất càng lớn.','Cùng áp lực, diện tích bị ép càng nhỏ thì áp suất càng nhỏ.','p = F/S tỉ lệ nghịch với S.'],
  ['Áp lực là lực ép có phương vuông góc với mặt bị ép.','Áp lực là lực ép có phương song song với mặt bị ép.','Áp lực vuông góc với mặt bị ép.']]);
LT(34,'cl','TH','áp suất chất lỏng',[
  ['Áp suất của chất lỏng tăng theo độ sâu.','Áp suất của chất lỏng giảm theo độ sâu.','p = pₐ + ρgh.'],
  ['Ở cùng một độ sâu trong cùng chất lỏng đứng yên, áp suất như nhau tại mọi điểm.','Ở cùng một độ sâu trong cùng chất lỏng đứng yên, áp suất ở giữa bình lớn hơn ở sát thành bình.','Áp suất chỉ phụ thuộc độ sâu và khối lượng riêng.'],
  ['Độ chênh lệch áp suất giữa hai điểm trong chất lỏng đứng yên là Δp = ρgΔh.','Độ chênh lệch áp suất giữa hai điểm trong chất lỏng đứng yên phụ thuộc vào hình dạng bình chứa.','Hình dạng bình không ảnh hưởng.'],
  ['Đê được đắp dày ở chân vì áp suất của nước ở dưới sâu lớn hơn.','Đê được đắp dày ở chân vì áp suất của nước ở mặt nước lớn hơn.','Càng sâu áp suất càng lớn.'],
  ['Cùng độ sâu, áp suất gây bởi cột nước biển lớn hơn cột nước ngọt.','Cùng độ sâu, áp suất gây bởi cột nước biển nhỏ hơn cột nước ngọt.','Nước biển có khối lượng riêng lớn hơn.'],
  ['Chất lỏng gây áp suất theo mọi hướng lên đáy bình, thành bình và các vật trong nó.','Chất lỏng chỉ gây áp suất lên đáy bình.','Thành bình có lỗ thì nước phun ra, chứng tỏ có áp suất lên thành bình.']]);
HD(34,{
  ct:['NB','Độ chênh lệch áp suất giữa hai điểm trong chất lỏng đứng yên, có độ sâu chênh nhau Δh, là',`Δ${p_} = ${RO}${G_}Δ${h_}.`,[`Δ${p_} = ${fr(RO+G_,'Δ'+h_)}.`,`Δ${p_} = ${RO}Δ${h_}.`,`Δ${p_} = ${fr(RO+'Δ'+h_,G_)}.`],'Phương trình cơ bản của chất lưu đứng yên.'],
  giam:['TH','Cách nào sau đây làm <b>giảm</b> áp suất của vật lên mặt đất?','Tăng diện tích tiếp xúc, giữ nguyên áp lực.',['Tăng áp lực, giữ nguyên diện tích tiếp xúc.','Giảm diện tích tiếp xúc, giữ nguyên áp lực.','Tăng áp lực và giảm diện tích tiếp xúc.'],'p = F/S.'],
  dinh:['TH','Mũi đinh được làm nhọn để','tăng áp suất lên vật bị đóng đinh.',['giảm áp suất lên vật bị đóng đinh.','tăng trọng lượng của đinh.','giảm khối lượng riêng của đinh.'],'Diện tích tiếp xúc nhỏ thì áp suất lớn.'],
  hv:['TH',`Ba điểm A, B, C trong một bình nước đứng yên như hình vẽ.${hinhBinh([[.25,.25,'A'],[.7,.6,'B'],[.3,.85,'C']])}Điểm có áp suất lớn nhất là`,'điểm C.',['điểm A.','điểm B.','cả ba điểm có áp suất bằng nhau.'],'Điểm C ở sâu nhất.']
});
const RO34=[['nhôm',2700],['sắt',7800],['đồng',8900],['chì',11300],['thuỷ tinh',2500],['nước đá',900]];
BT(34,{
  ro:['NB',r=>{const [m,V]=r.pick([[540,200],[780,100],[445,50],[250,100],[1130,100],[270,100],[180,200],[390,50]]);return{d:`Một vật đặc có khối lượng ${so(m)} g, thể tích ${V} cm³.`,h:'khối lượng riêng của vật',a:m/V,u:`g/cm${sup(3)}`,w:[V/m,m/V/2,10*m/V],s:`ρ = m/V = ${so(m)}/${V} = ${so(m/V)} g/cm³.`}}],
  m:['TH',r=>{const [n,D,V]=r.pick(tich(RO34,[2,3,4,5,10]).map(([x,V])=>[x[0],x[1],V]).filter(x=>tk(x[1]*x[2]/1000)));return{d:`Khối lượng riêng của ${n} là ${so(D)} ${KG3}. Một khối ${n} đặc có thể tích ${V} dm³.`,h:`khối lượng của khối ${n}`,a:D*V/1000,u:'kg',w:[D*V/100,D/V/1000,D*V/2000],s:`m = ρV = ${so(D)}·${so(V/1000)} = ${so(D*V/1000)} kg.`}}],
  p:['TH',r=>{const [m,S]=r.pick(tich([40,50,60,80,100],[.02,.04,.05,.1,.2,.25]).filter(([m,S])=>tk(m/S/100)));return{d:`Một vật khối lượng ${m} kg đặt trên mặt sàn nằm ngang, diện tích tiếp xúc là ${so(S)} m². ${GT}`,h:'áp suất của vật lên mặt sàn',a:m/S/100,u:'kPa',w:[m/S/1000,m*S,m/S/50],s:`p = F/S = ${m}·10/${so(S)} = ${so(10*m/S)} Pa = ${so(m/S/100)} kPa.`}}],
  dp:['TH',r=>{const [x,h]=r.pick(tich([['nước',1000],['nước biển',1030],['dầu',800],['thuỷ ngân',13600]],[.5,1,2,3,5]).filter(([x,h])=>tk(x[1]*h/100)));return{d:`Khối lượng riêng của ${x[0]} là ${so(x[1])} ${KG3}, lấy ${G_} = 10 ${MS2}.`,h:`độ chênh lệch áp suất giữa hai điểm trong ${x[0]} đứng yên có độ sâu chênh nhau ${so(h)} m`,a:x[1]*h/100,u:'kPa',w:[x[1]*h/1000,x[1]/h/100===x[1]*h/100?x[1]*h/200:x[1]/h/100,x[1]*h/50],s:`Δp = ρgΔh = ${so(x[1])}·10·${so(h)} = ${so(x[1]*h*10)} Pa = ${so(x[1]*h/100)} kPa.`}}],
  day:['VD',r=>{const [h,S]=r.pick(tich([.5,.8,1,1.2,1.5,2],[.5,1,2,4,.2]).filter(([h,S])=>tk(10*h*S)));return{d:`Bể nước hình hộp chữ nhật có diện tích đáy ${so(S)} m², chứa nước đến độ cao ${so(h)} m. Khối lượng riêng của nước là ${so(1000)} ${KG3}, lấy ${G_} = 10 ${MS2}.`,h:'áp lực do riêng cột nước tác dụng lên đáy bể',a:10*h*S,u:'kN',w:[h*S,10*h/S===10*h*S?5*h*S:10*h/S,20*h*S],s:`p = ρgh = ${so(1e4*h)} Pa; F = pS = ${so(1e4*h)}·${so(S)} = ${so(1e4*h*S)} N = ${so(10*h*S)} kN.`}}],
  lan:['VD',r=>{const h=r.pick([5,10,12,15,20,25,30,40]);return{d:`Một thợ lặn ở độ sâu ${h} m dưới mặt hồ. Áp suất khí quyển tại mặt hồ là 100 kPa, khối lượng riêng của nước là ${so(1000)} ${KG3}, lấy ${G_} = 10 ${MS2}.`,h:'áp suất tại vị trí người thợ lặn',a:100+10*h,u:'kPa',w:[10*h===100+10*h?50:10*h,100+h,Math.abs(10*h-100)||80],s:`p = pₐ + ρgh = 100 + ${so(10*h)} = ${so(100+10*h)} kPa.`}}],
  hk:['VDC',r=>{const [a,b,x,y]=r.pick([[2700,8900,2,1],[7800,2700,1,2],[1000,800,3,1],[8900,7100,1,1],[2700,7800,1,1],[1000,800,1,1]]);const D=(a*x+b*y)/(x+y)/1000;return{d:`Trộn (nấu chảy) hai chất có khối lượng riêng ${so(a)} ${KG3} và ${so(b)} ${KG3} theo tỉ lệ thể tích ${x} : ${y}. Coi thể tích tổng cộng không đổi.`,h:'khối lượng riêng của hỗn hợp',a:D,tr:tk(D)?null:2,u:`g/cm${sup(3)}`,w:[(a*y+b*x)/(x+y)/1000===D?D*1.2:(a*y+b*x)/(x+y)/1000,(a+b)/1000,D/2],s:`ρ = (${x}·${so(a)} + ${y}·${so(b)})/${x+y} ${tk(D)?'=':'≈'} ${so(tk(D)?D*1000:lam(D*1000,0))} kg/m³ ${tk(D)?'=':'≈'} ${so(tk(D)?D:lam(D,2))} g/cm³.`}}]
});
NX(34,{
  nn:['TH',r=>{const [a,b,S]=r.pick([[20,10,5],[30,20,10],[25,10,8]]);return{q:`Một viên gạch hình hộp chữ nhật có kích thước ${a} cm × ${b} cm × ${S} cm đặt trên mặt bàn nằm ngang. Áp suất của viên gạch lên mặt bàn lớn nhất khi viên gạch tiếp xúc với bàn bằng mặt`,a:`${b} cm × ${S} cm.`,w:[`${a} cm × ${b} cm.`,`${a} cm × ${S} cm.`,'bất kì, vì áp suất không đổi.'],s:'Áp lực bằng trọng lượng không đổi, diện tích nhỏ nhất thì áp suất lớn nhất.'}}],
  sau:['TH',r=>{const k=r.pick([2,3,4,5]);return{q:`Điểm M ở độ sâu gấp ${k} lần điểm N trong cùng một bể nước đứng yên. Áp suất do riêng cột nước gây ra tại M so với tại N`,a:`lớn gấp ${k} lần.`,w:['bằng nhau.',`nhỏ hơn ${k} lần.`,`lớn gấp ${k*k} lần.`],s:'p = ρgh tỉ lệ thuận với độ sâu.'}}]
});
DB(34,{
  d1:['TH',r=>{const [m,S,k]=r.pick([[50,.02,2],[60,.03,2],[45,.015,2],[40,.02,2]]);return{d:`Một người khối lượng ${m} kg đứng thẳng bằng hai chân trên sàn nằm ngang, diện tích tiếp xúc của mỗi bàn chân với sàn là ${so(S)} m². Lấy ${G_} = 10 m/s².`,i:[
    [`Áp lực của người lên sàn là ${10*m} N.`,`Áp lực của người lên sàn là ${m} N.`,`F = P = ${m}·10 = ${10*m} N.`],
    [`Khi đứng bằng hai chân, áp suất lên sàn là ${so(5*m/S)} Pa.`,`Khi đứng bằng hai chân, áp suất lên sàn là ${so(20*m/S)} Pa.`,`p = ${10*m}/${so(2*S)} = ${so(5*m/S)} Pa.`],
    ['Khi co một chân, áp suất lên sàn tăng gấp đôi.','Khi co một chân, áp suất lên sàn giảm một nửa.','Áp lực không đổi, diện tích giảm một nửa.'],
    ['Khi co một chân, áp lực lên sàn không đổi.','Khi co một chân, áp lực lên sàn giảm một nửa.','Áp lực vẫn bằng trọng lượng của người.']]}}],
  d2:['VD',r=>{const h=r.pick([10,15,20,25,30]);return{d:`Một tàu ngầm nhỏ lặn xuống độ sâu ${h} m trong nước có khối lượng riêng ${so(1000)} kg/m³. Áp suất khí quyển là 10⁵ Pa, lấy ${G_} = 10 m/s². Cửa quan sát của tàu có diện tích 0,1 m².`,i:[
    [`Áp suất do riêng cột nước gây ra ở độ sâu đó là ${so(h/10)}·10⁵ Pa.`,`Áp suất do riêng cột nước gây ra ở độ sâu đó là ${so(h/5)}·10⁵ Pa.`,`ρgh = 1&nbsp;000·10·${h} = ${so(h/10)}·10⁵ Pa.`],
    [`Áp suất tổng cộng tại đó là ${so(1+h/10)}·10⁵ Pa.`,`Áp suất tổng cộng tại đó là ${so(h/10)}·10⁵ Pa.`,`p = 10⁵ + ${so(h/10)}·10⁵ = ${so(1+h/10)}·10⁵ Pa.`],
    [`Áp lực của nước và khí quyển lên mặt ngoài cửa quan sát là ${so(1+h/10)}·10⁴ N.`,`Áp lực của nước và khí quyển lên mặt ngoài cửa quan sát là ${so(1+h/10)}·10⁶ N.`,`F = pS = ${so(1+h/10)}·10⁵·0,1 = ${so(1+h/10)}·10⁴ N.`],
    ['Nếu lặn trong nước biển ở cùng độ sâu thì áp suất lớn hơn.','Nếu lặn trong nước biển ở cùng độ sâu thì áp suất nhỏ hơn.','Nước biển có khối lượng riêng lớn hơn.']]}}]
});
TA(34,{
  t1:['TH',r=>{const [a,b,c,D,n]=r.pick([[20,10,5,2700,'nhôm'],[10,10,10,7800,'sắt'],[20,20,10,2500,'thuỷ tinh'],[10,5,4,8900,'đồng']]),V=a*b*c*1e-6,m=D*V;return{d:`Một khối ${n} đặc hình hộp chữ nhật kích thước ${a} cm × ${b} cm × ${c} cm, khối lượng riêng ${so(D)} kg/m³, đặt trên bàn nằm ngang. Lấy ${G_} = 10 m/s².`,p:[
    ['Tính thể tích và khối lượng của khối đó.',[[`V = ${a}·${b}·${c} = ${so(a*b*c)} cm³ = ${so(a*b*c/1000)}·10⁻³ m³`,.25],[`m = ρV = ${so(m)} kg`,.25]]],
    [`Tính áp suất của khối lên mặt bàn khi mặt ${a} cm × ${b} cm tiếp xúc với bàn.`,[[`F = mg = ${so(10*m)} N; S = ${so(a*b/1e4)} m²`,.25],[`p = F/S = ${so(10*m/(a*b/1e4))} Pa`,.25]]]]}}],
  t2:['VD',r=>{const [h,x]=r.pick([[2,.5],[3,1],[4,1.5],[5,2]]);return{d:`Một bể nước đứng yên sâu ${h} m. Khối lượng riêng của nước là ${so(1000)} kg/m³, áp suất khí quyển 10⁵ Pa, lấy ${G_} = 10 m/s².`,p:[
    ['Tính áp suất tại đáy bể.',[['p = pₐ + ρgh',.25],[`p = 10⁵ + 1&nbsp;000·10·${h} = ${so(1+h/10)}·10⁵ Pa`,.25]]],
    [`Tính độ chênh lệch áp suất giữa đáy bể và điểm M cách mặt nước ${so(x)} m. Vì sao thành bể ở gần đáy thường được xây dày hơn?`,[[`Δp = 1&nbsp;000·10·(${h} − ${so(x)}) = ${so(1e4*(h-x))} Pa`,.25],['Càng gần đáy áp suất của nước lên thành bể càng lớn',.25]]]]}}]
});
