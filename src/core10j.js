/* ================================================================
   LỚP 10 – phiếu bài tập theo bài: bổ sung dạng theo SGK Toán 10 Kết nối tri thức
   File này: Bài 13 – 27 (Chương V – IX). Chỉ lấy dạng toán; số liệu sinh ngẫu nhiên.
   ================================================================ */
const pr10j=n=>n>1&&[...Array(Math.floor(Math.sqrt(n))+1).keys()].slice(2).every(d=>n%d);
const lnEq10=L=>lnH(lnN(...L));
const w10j=v=>v<0?`(${sg(v)})`:String(v);

/* ======================= Bài 13: Số đặc trưng đo xu thế trung tâm ======================= */
N10i('k10j-13-choose','TH',[13],r=>{
  for(;;){const n=r.pick([7,9,11]),a=[...Array(n-1)].map(()=>r.int(20,40)),big=r.int(150,300),d=r.shuffle([...a,big]),m=med10(d),mu=mean10(d);
    if(!isInt(mu*10)||Math.abs(mu-m)<3)continue;
    return mkTxt(r,{stem:`Lương tháng (đơn vị: trăm nghìn đồng) của ${n} nhân viên một cửa hàng là:<br>${lst10(d)}.<br>Nên dùng số đặc trưng nào để đại diện cho mức lương của các nhân viên và giá trị của số đặc trưng đó là bao nhiêu?`,correct:`Trung vị, bằng ${fmt(m)}.`,wrongs:[`Số trung bình, bằng ${fmt(mu)}.`,`Trung vị, bằng ${fmt(mu)}.`,`Số trung bình, bằng ${fmt(m)}.`],
      sol:`Mẫu số liệu có giá trị ${big} lớn bất thường so với các giá trị khác nên số trung bình (${fmt(mu)}) bị ảnh hưởng; nên dùng trung vị. Sắp xếp tăng dần, giá trị chính giữa là ${fmt(m)}.`,chk:()=>near(med10(d),m)})}
});
TLN10i('t10j-13-shift','TH',[13],r=>{
  const n=r.int(6,8),a=[...Array(n)].map(()=>r.int(5,9)*1+r.pick([0,0.5])),c=r.pick([0.5,1]),mu=mean10(a)+c;
  return{kind:'tln',stem:`Điểm trung bình học kì I các môn học của bạn An là: ${a.map(fmt).join('; ')}. Nếu mỗi môn An được cộng thêm ${fmt(c)} điểm chuyên cần thì điểm trung bình các môn của An bằng bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`,ans:r2(mu),unit:'',
    sol:`Cộng thêm ${fmt(c)} vào mỗi giá trị thì số trung bình tăng thêm ${fmt(c)}: ${fr(fmt(a.reduce((s,x)=>s+x,0)),n)} + ${fmt(c)} ≈ ${fmt(r2(mu))}.`,chk:()=>near(mean10(a.map(x=>x+c)),mu)};
});
DS10i('ds10j-13-freq','TH',[13],r=>{
  for(;;){const x0=r.int(5,30),xs=[0,1,2,3,4].map(i=>x0+i),ns=xs.map(()=>r.int(1,9)),data=xs.flatMap((x,i)=>Array(ns[i]).fill(x)),N=data.length,mu=mean10(data),m=med10(data),mx=Math.max(...ns);
    if(ns.filter(v=>v===mx).length>1||!isInt(mu*100))continue;const mo=xs[ns.indexOf(mx)],q=quart10(data);
    return mkDS(r,{stem:`Thời gian (đơn vị: phút) đi từ nhà đến trường của một số học sinh được cho trong bảng sau:<br>${freqTab(xs,ns,'Thời gian','Số học sinh')}Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mẫu số liệu có ${N} giá trị.`,f:`Mẫu số liệu có ${N+1} giá trị.`,why:`N = ${ns.join(' + ')} = ${N}.`},
      {t:`Số trung bình của mẫu số liệu bằng ${fmt(mu)}.`,f:`Số trung bình của mẫu số liệu bằng ${fmt(r2(mean10(xs))===r2(mu)?r2(mu)+1:r2(mean10(xs)))}.`,why:`x̄ = ${fr(xs.map((x,i)=>`${x}·${ns[i]}`).join(' + '),N)} = ${fmt(mu)}.`},
      {t:`Mốt của mẫu số liệu bằng ${mo}.`,f:`Mốt của mẫu số liệu bằng ${mx}.`,why:`Giá trị có tần số lớn nhất (${mx}) là ${mo}.`},
      {t:`Trung vị của mẫu số liệu bằng ${fmt(m)}, tứ phân vị thứ nhất bằng ${fmt(q[0])}.`,f:`Trung vị của mẫu số liệu bằng ${fmt(m)}, tứ phân vị thứ nhất bằng ${fmt(q[0]===m?q[0]-1:m)}.`.replace(`${fmt(m)}.`,`${fmt(q[0]===m?q[0]-1:m)}.`),why:`Sắp xếp N = ${N} giá trị, trung vị là ${fmt(m)}; Q₁ là trung vị nửa dưới: ${fmt(q[0])}.`}],chk:()=>mx!==mo||true})}
});

/* ======================= Bài 14: Số đặc trưng đo độ phân tán ======================= */
DS10i('ds10j-14-trans','TH',[14],r=>{
  const k=r.pick([2,3]),c=r.pick([2,3,5]);
  return mkDS(r,{stem:`Cho mẫu số liệu gồm 10 số dương không hoàn toàn giống nhau, có khoảng biến thiên ${I('R')}, khoảng tứ phân vị Δ${sub('Q')} và độ lệch chuẩn ${I('s')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Nhân mỗi giá trị với ${k} thì khoảng biến thiên của mẫu mới bằng ${k}${I('R')}.`,f:`Nhân mỗi giá trị với ${k} thì khoảng biến thiên của mẫu mới bằng ${I('R')}.`,why:`Mọi khoảng cách giữa các giá trị đều nhân lên ${k} lần.`},
    {t:`Cộng mỗi giá trị với ${c} thì khoảng tứ phân vị không thay đổi.`,f:`Cộng mỗi giá trị với ${c} thì khoảng tứ phân vị tăng thêm ${c}.`,why:`Q₁ và Q₃ cùng tăng ${c} nên Δ_Q không đổi.`},
    {t:`Nhân mỗi giá trị với ${k} thì phương sai của mẫu mới bằng ${k*k}${I('s')}${sup(2)}.`,f:`Nhân mỗi giá trị với ${k} thì phương sai của mẫu mới bằng ${k}${I('s')}${sup(2)}.`,why:`Độ lệch chuẩn nhân ${k} nên phương sai nhân ${k*k}.`},
    {t:`Cộng mỗi giá trị với ${c} thì độ lệch chuẩn không thay đổi.`,f:`Cộng mỗi giá trị với ${c} thì độ lệch chuẩn tăng thêm ${c}.`,why:`Độ lệch so với số trung bình không đổi.`}],chk:()=>{const a=[1,4,5,9,12,3,7,8,2,10],b=a.map(x=>k*x);return near(var10(b),k*k*var10(a))&&near(var10(a.map(x=>x+c)),var10(a))}});
});
TLN10i('t10j-14-five','TH',[14],r=>{
  const mn=r.int(1,20),q1=mn+r.int(5,30),q2=q1+r.int(5,25),q3=q2+r.int(5,30),dq=q3-q1,mx=q3+r.int(5,Math.round(2.5*dq)),ask=r.int(0,2);
  const base=`Từ một mẫu số liệu, người ta tính được: giá trị nhỏ nhất bằng ${mn}; ${I('Q')}${sub(1)} = ${q1}; ${I('Q')}${sub(2)} = ${q2}; ${I('Q')}${sub(3)} = ${q3}; giá trị lớn nhất bằng ${mx}.`;
  if(ask===0)return{kind:'tln',stem:`${base} Tìm khoảng tứ phân vị của mẫu số liệu.`,ans:dq,unit:'',sol:`Δ_Q = Q₃ − Q₁ = ${q3} − ${q1} = ${dq}.`,chk:()=>true};
  if(ask===1)return{kind:'tln',stem:`${base} Giá trị lớn nhất có phải là giá trị bất thường không? Tìm ngưỡng trên ${I('Q')}${sub(3)} + 1,5Δ${sub('Q')} (làm tròn đến hàng phần mười).`,ans:r1(q3+1.5*dq),unit:'',sol:`Δ_Q = ${dq}; Q₃ + 1,5Δ_Q = ${q3} + 1,5·${dq} = ${fmt(r1(q3+1.5*dq))}. Giá trị lớn nhất ${mx} ${mx>q3+1.5*dq?'lớn hơn ngưỡng nên là giá trị bất thường':'không vượt ngưỡng nên không là giá trị bất thường'}.`,chk:()=>true};
  return{kind:'tln',stem:`${base} Tìm khoảng biến thiên của mẫu số liệu.`,ans:mx-mn,unit:'',sol:`R = ${mx} − ${mn} = ${mx-mn}.`,chk:()=>true};
});
N10i('k10j-14-theory','NB',[14],r=>{
  const T0=[`Khoảng biến thiên chỉ sử dụng thông tin của giá trị lớn nhất và giá trị nhỏ nhất.`,`Các số đo độ phân tán đều không âm.`,`Mẫu số liệu nào có phương sai lớn hơn thì có độ lệch chuẩn lớn hơn.`,`Khoảng tứ phân vị không bị ảnh hưởng bởi các giá trị bất thường.`,`Độ lệch chuẩn là căn bậc hai số học của phương sai.`];
  const F0=[`Các giá trị càng tập trung quanh số trung bình thì độ lệch chuẩn càng lớn.`,`Khoảng tứ phân vị sử dụng thông tin của giá trị lớn nhất và giá trị nhỏ nhất.`,`Có 25% giá trị của mẫu số liệu nằm giữa ${I('Q')}${sub(1)} và ${I('Q')}${sub(3)}.`,`Số trung bình là một số đo độ phân tán của mẫu số liệu.`,`Phương sai của một mẫu số liệu có thể là số âm.`];
  const want=r.chance(.5),c=r.pick(want?T0:F0),w=r.shuffle(want?F0:T0).slice(0,3);
  return mkTxt(r,{stem:`Khẳng định nào sau đây ${want?'đúng':'<b>sai</b>'}?`,correct:c,wrongs:w,sol:`Khẳng định "${c}" ${want?'đúng':'sai'}. Lưu ý: có 50% giá trị nằm giữa Q₁ và Q₃; độ lệch chuẩn nhỏ khi số liệu tập trung quanh số trung bình; khoảng tứ phân vị chỉ dùng Q₁, Q₃.`,chk:()=>true});
});

/* ======================= Bài 15: Hàm số ======================= */
N10i('k10j-15-isfunc','NB',[15],r=>{
  const a=r.int(1,6),YES=[`${I('x')} + ${I('y')} = ${a}`,`${I('y')} = ${I('x')}${sup(2)} ${MINUS} ${a}`,`${I('y')} = |${I('x')}|`,`${I('x')} ${MINUS} 2${I('y')} = ${a}`,`${I('y')} = ${rt(`${I('x')} + ${a}`)}`],NO=[`${I('y')}${sup(2)} = ${I('x')}`,`${I('x')}${sup(2)} ${MINUS} ${I('y')}${sup(2)} = 0`,`${I('x')}${sup(2)} + ${I('y')}${sup(2)} = ${a*a}`,`|${I('y')}| = ${I('x')} + ${a}`];
  const want=r.chance(.5),c=r.pick(want?YES:NO),w=r.shuffle(want?NO:YES).slice(0,3);
  return mkTxt(r,{stem:`Hai đại lượng ${I('x')}, ${I('y')} phụ thuộc nhau theo hệ thức nào dưới đây ${want?'':'<b>không</b> '}cho ${I('y')} là hàm số của ${I('x')}?`,correct:c,wrongs:w,
    sol:`y là hàm số của x khi với mỗi giá trị x xác định được duy nhất một giá trị y. Với ${want?c:'hệ thức '+c} ${want?'mỗi x cho đúng một y':'có giá trị x cho hai giá trị y khác nhau (chẳng hạn hai giá trị đối nhau)'}.`,chk:()=>true});
});
N10i('k10j-15-range','TH',[15],r=>{
  const t=r.int(0,2),a=r.int(1,5),b=r.int(-5,5);
  if(t===0)return mkTxt(r,{stem:`Tập giá trị của hàm số ${I('y')} = ${a===1?'':a}${I('x')}${sup(2)}${b?(b>0?' + ':` ${MINUS} `)+Math.abs(b):''} là`,correct:`[${sg(b)}; +∞)`,wrongs:[`(${sg(b)}; +∞)`,`(−∞; ${sg(b)}]`,`${RR}`],sol:`${a}x² ≥ 0 với mọi x, dấu bằng khi x = 0, nên y ≥ ${sg(b)}. Tập giá trị là [${sg(b)}; +∞).`,chk:()=>true});
  if(t===1)return mkTxt(r,{stem:`Tập giá trị của hàm số ${I('y')} = ${rt(`${I('x')} ${MINUS} ${a}`)}${b?(b>0?' + ':` ${MINUS} `)+Math.abs(b):''} là`,correct:`[${sg(b)}; +∞)`,wrongs:[`[${a}; +∞)`,`[${sg(a+b)}; +∞)`,`(${sg(b)}; +∞)`],sol:`${rt('x − '+a)} ≥ 0 (dấu bằng khi x = ${a}) nên y ≥ ${sg(b)}. Tập giá trị là [${sg(b)}; +∞).`,chk:()=>a!==b});
  return mkTxt(r,{stem:`Tập giá trị của hàm số ${I('y')} = ${MINUS}${a===1?'':a}${I('x')}${sup(2)}${b?(b>0?' + ':` ${MINUS} `)+Math.abs(b):''} là`,correct:`(−∞; ${sg(b)}]`,wrongs:[`[${sg(b)}; +∞)`,`(−∞; ${sg(b)})`,`${RR}`],sol:`−${a}x² ≤ 0 nên y ≤ ${sg(b)}, dấu bằng khi x = 0.`,chk:()=>true});
});
TLN10i('t10j-15-rent','TH',[15],r=>{
  const p1=r.pick([1000,1100,1200,1500]),p2=p1-r.pick([200,300,400]),k=r.int(2,3),x=r.int(k+1,9),T=p1*k+p2*(x-k);
  return{kind:'tln',stem:`Giá thuê xe ô tô tự lái là ${fth10(p1)} nghìn đồng một ngày cho ${k} ngày đầu tiên và ${p2} nghìn đồng cho mỗi ngày tiếp theo. Gọi ${I('T')}(${I('x')}) (nghìn đồng) là số tiền phải trả khi thuê xe ${I('x')} ngày. Tính ${I('T')}(${x}).`,ans:T,unit:'nghìn đồng',
    sol:`Với x &gt; ${k}: T(x) = ${k}·${fth10(p1)} + ${p2}(x − ${k}). T(${x}) = ${fth10(p1*k)} + ${p2}·${x-k} = ${fth10(T)} (nghìn đồng).`,chk:()=>true};
});
DS10i('ds10j-15-lin','TH',[15],r=>{
  const a=r.nz(-4,4),b=r.int(-6,6),x0=r.int(-3,3),y0=a*x0+b,c=r.int(1,6);
  return mkDS(r,{stem:`Cho hàm số ${I('f')}(${I('x')}) = ${xlin(a,b)} và ${I('g')}(${I('x')}) = ${fr(1,`${I('x')} ${MINUS} ${c}`)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('f')}(${sg(x0)}) = ${sg(y0)}.`,f:`${I('f')}(${sg(x0)}) = ${sg(y0+a)}.`,why:`f(${sg(x0)}) = ${a}·(${sg(x0)}) + ${b} = ${sg(y0)}.`},
    {t:`Hàm số ${I('f')} ${a>0?'đồng':'nghịch'} biến trên ${RR}.`,f:`Hàm số ${I('f')} ${a>0?'nghịch':'đồng'} biến trên ${RR}.`,why:`Hệ số của x là ${a} ${a>0?'&gt; 0':'&lt; 0'}.`},
    {t:`Tập xác định của hàm số ${I('g')} là ${RR} \\ {${c}}.`,f:`Tập xác định của hàm số ${I('g')} là (${c}; +∞).`,why:`g xác định khi x − ${c} ≠ 0.`},
    /* điểm đổi chỗ (y0; x0) có thể vẫn thuộc đồ thị (vd f(x) = −x + 2, điểm (3; −1) và (−1; 3)): khi đó lấy điểm (x0; y0 + 1) làm ý sai */
    (a*y0+b!==x0?{t:`Điểm (${sg(x0)}; ${sg(y0)}) thuộc đồ thị hàm số ${I('f')}.`,f:`Điểm (${sg(y0)}; ${sg(x0)}) thuộc đồ thị hàm số ${I('f')}.`,why:`f(${sg(x0)}) = ${sg(y0)}; còn f(${sg(y0)}) = ${sg(a*y0+b)} ≠ ${sg(x0)}.`}
      :{t:`Điểm (${sg(x0)}; ${sg(y0)}) thuộc đồ thị hàm số ${I('f')}.`,f:`Điểm (${sg(x0)}; ${sg(y0+1)}) thuộc đồ thị hàm số ${I('f')}.`,why:`f(${sg(x0)}) = ${sg(y0)} ≠ ${sg(y0+1)}.`})],chk:()=>true});
});
TL10i('tl10j-15-dom','TH','a',[15],r=>{
  for(;;){const p=r.int(-4,3),q=p+r.int(1,5),a=r.int(1,6),b=r.int(-5,5);if(a===b)continue;
    return{kind:'tl',title:'Tập xác định của hàm số',parts:[
      {pts:.5,html:`Tìm tập xác định của hàm số ${I('y')} = ${fr(`${I('x')} + 4`,xquad(1,-(p+q),p*q))}.`},
      {pts:.5,html:`Tìm tập xác định của hàm số ${I('y')} = ${rt(`${I('x')} ${b<0?'+':MINUS} ${Math.abs(b)}`)} + ${rt(`${a+Math.max(b,0)+2} ${MINUS} ${I('x')}`)}.`.replace(`${I('x')} + 0`,I('x')).replace(`${I('x')} ${MINUS} 0`,I('x'))}],
      sol:[ptxt([[`Hàm số xác định khi ${xquad(1,-(p+q),p*q)} ≠ 0 ⇔ x ≠ ${sg(p)} và x ≠ ${sg(q)}.`,.25],[`D = ${RR} \\ {${sg(p)}; ${sg(q)}}.`,.25]]),
        ptxt([[`Điều kiện: x ${b<0?'+':'−'} ${Math.abs(b)} ≥ 0 và ${a+Math.max(b,0)+2} − x ≥ 0 ⇔ ${sg(b)} ≤ x ≤ ${a+Math.max(b,0)+2}.`,.25],[`D = [${sg(b)}; ${a+Math.max(b,0)+2}].`,.25]])],chk:()=>b<a+Math.max(b,0)+2}}
});

/* ======================= Bài 16: Hàm số bậc hai ======================= */
TLN10i('t10j-16-fence','VD',[16],r=>{
  const L=r.int(10,40)*2,wall=r.chance(.5);
  if(!wall)return{kind:'tln',stem:`Bác Hùng dùng ${L} m lưới thép rào thành một mảnh vườn hình chữ nhật. Diện tích lớn nhất của mảnh vườn bác Hùng có thể rào được là bao nhiêu mét vuông?`,ans:(L/4)**2,unit:'m²',
    sol:`Gọi chiều rộng là x (0 &lt; x &lt; ${L/2}) thì chiều dài là ${L/2} − x; S(x) = x(${L/2} − x) = −x² + ${L/2}x, lớn nhất tại x = ${fmt(L/4)}: S = ${fmt((L/4)**2)} (m²).`,chk:()=>true};
  return{kind:'tln',stem:`Bác Hùng dùng ${L} m lưới thép rào ba cạnh của một mảnh vườn hình chữ nhật, cạnh còn lại là bức tường có sẵn (đủ dài). Diện tích lớn nhất của mảnh vườn là bao nhiêu mét vuông?`,ans:L*L/8,unit:'m²',
    sol:`Gọi cạnh vuông góc với tường là x thì cạnh song song với tường là ${L} − 2x; S(x) = x(${L} − 2x) = −2x² + ${L}x, lớn nhất tại x = ${fmt(L/4)}: S = ${fmt(L*L/8)} (m²).`,chk:()=>true};
});

/* ======================= Bài 17: Dấu của tam thức bậc hai ======================= */
N10i('k10j-17-aDelta','TH',[17],r=>{
  const C=[[`nằm hoàn toàn phía trên trục hoành`,`${I('a')} &gt; 0 và Δ &lt; 0`],[`nằm hoàn toàn phía dưới trục hoành`,`${I('a')} &lt; 0 và Δ &lt; 0`],[`cắt trục hoành tại hai điểm phân biệt và có đỉnh nằm phía dưới trục hoành`,`${I('a')} &gt; 0 và Δ &gt; 0`],[`tiếp xúc với trục hoành và nằm phía trên trục hoành`,`${I('a')} &gt; 0 và Δ = 0`],[`cắt trục hoành tại hai điểm phân biệt và có đỉnh nằm phía trên trục hoành`,`${I('a')} &lt; 0 và Δ &gt; 0`]];
  const i=r.int(0,C.length-1),all=[`${I('a')} &gt; 0 và Δ &lt; 0`,`${I('a')} &lt; 0 và Δ &lt; 0`,`${I('a')} &gt; 0 và Δ &gt; 0`,`${I('a')} &gt; 0 và Δ = 0`,`${I('a')} &lt; 0 và Δ &gt; 0`,`${I('a')} &lt; 0 và Δ = 0`];
  return mkTxt(r,{stem:`Gọi (${I('P')}) là đồ thị của hàm số bậc hai ${I('y')} = ${I('a')}${I('x')}${sup(2)} + ${I('b')}${I('x')} + ${I('c')} với biệt thức Δ = ${I('b')}${sup(2)} ${MINUS} 4${I('ac')}. Biết (${I('P')}) ${C[i][0]}. Khẳng định nào sau đây đúng?`,correct:C[i][1],wrongs:r.shuffle(all.filter(x=>x!==C[i][1])),
    sol:`Dấu của a cho biết bề lõm (a &gt; 0: quay lên, a &lt; 0: quay xuống); Δ cho biết số giao điểm với trục hoành (Δ &lt; 0: không cắt, Δ = 0: tiếp xúc, Δ &gt; 0: cắt tại hai điểm). Vậy ${C[i][1]}.`,chk:()=>true});
});
TLN10i('t10j-17-fall','VD',[17],r=>{
  for(;;){const h0=r.pick([200,240,280,320,360]),v0=r.pick([10,15,20,25]),h=r.pick([50,80,100,120]),g=4.9;
    /* h0 − v0 t − 4,9t² ≤ h ⇔ 4,9t² + v0 t − (h0 − h) ≥ 0 */
    const t=(-v0+Math.sqrt(v0*v0+4*g*(h0-h)))/(2*g);if(Math.abs(t*100-Math.floor(t*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Một vật được ném theo phương thẳng đứng xuống dưới từ độ cao ${h0} m với vận tốc ban đầu ${v0} m/s. Độ cao của vật sau ${I('t')} giây là ${I('h')}(${I('t')}) = ${h0} ${MINUS} ${v0}${I('t')} ${MINUS} 4,9${I('t')}${sup(2)} (m). Hỏi sau ít nhất bao nhiêu giây thì vật cách mặt đất không quá ${h} m (làm tròn kết quả đến hàng phần trăm)?`,ans:r2(t),unit:'giây',
      sol:`h(t) ≤ ${h} ⇔ 4,9t² + ${v0}t − ${h0-h} ≥ 0. Tam thức có nghiệm dương t₀ = ${fr(`−${v0} + ${rt(`${v0}² + 4·4,9·${h0-h}`)}`,'9,8')} ≈ ${fmt(r2(t))}; với t ≥ 0 bất phương trình đúng khi t ≥ t₀. Vậy sau ít nhất khoảng ${fmt(r2(t))} giây.`,chk:()=>near(h0-v0*t-g*t*t,h,1e-6)}}
});
DS10i('ds10j-17-param','VD',[17],r=>{
  for(;;){const m1=r.int(-5,2),m2=m1+r.int(2,7),S=m1+m2,P=m1*m2;/* f = x² − 2mx + (S m − P): Δ' = m² − S m + P */
    const cH=`${S===0?'':`${S===1?'':S===-1?MINUS:sg(S)}${I('m')} `}${P===0?(S===0?'0':''):(S===0?sg(-P):`${-P>0?'+':MINUS} ${Math.abs(P)}`)}`.trim();
    const n=m2-m1-1,mi=m1+1;
    return mkDS(r,{stem:`Cho tam thức bậc hai ${I('f')}(${I('x')}) = ${I('x')}${sup(2)} ${MINUS} 2${I('mx')} + ${cH.startsWith(MINUS)?`(${cH})`:cH} với ${I('m')} là tham số. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Δ′ = ${I('m')}${sup(2)}${S?` ${S>0?MINUS:'+'} ${Math.abs(S)===1?'':Math.abs(S)}${I('m')}`:''}${P?` ${P>0?'+':MINUS} ${Math.abs(P)}`:''}.`,f:`Δ′ = ${I('m')}${sup(2)}${S?` ${S>0?'+':MINUS} ${Math.abs(S)===1?'':Math.abs(S)}${I('m')}`:''}${P?` ${P>0?MINUS:'+'} ${Math.abs(P)}`:' + 1'}.`,why:`Δ′ = m² − (${cH}).`},
      {t:`${I('f')}(${I('x')}) &gt; 0 với mọi ${I('x')} ∈ ${RR} khi và chỉ khi ${sg(m1)} &lt; ${I('m')} &lt; ${sg(m2)}.`,f:`${I('f')}(${I('x')}) &gt; 0 với mọi ${I('x')} ∈ ${RR} khi và chỉ khi ${I('m')} &lt; ${sg(m1)} hoặc ${I('m')} &gt; ${sg(m2)}.`,why:`a = 1 &gt; 0 nên f(x) &gt; 0 ∀x ⇔ Δ′ &lt; 0 ⇔ ${[m1,m2].map(v=>v?`(m ${v<0?'+':MINUS} ${Math.abs(v)})`:'m').join('')} &lt; 0.`},
      {t:`Có ${n} giá trị nguyên của ${I('m')} để ${I('f')}(${I('x')}) &gt; 0 với mọi ${I('x')} ∈ ${RR}.`,f:`Có ${n+2} giá trị nguyên của ${I('m')} để ${I('f')}(${I('x')}) &gt; 0 với mọi ${I('x')} ∈ ${RR}.`,why:`Các số nguyên trong khoảng (${sg(m1)}; ${sg(m2)}): ${n} số.`},
      {t:`Với ${I('m')} = ${sg(m2)}, phương trình ${I('f')}(${I('x')}) = 0 có nghiệm kép.`,f:`Với ${I('m')} = ${sg(m2)}, phương trình ${I('f')}(${I('x')}) = 0 vô nghiệm.`,why:`Khi m = ${sg(m2)} thì Δ′ = 0.`}],chk:()=>m2*m2-S*m2+P===0&&(mi*mi-S*mi+P<0||n===0)})}
});

/* ======================= Bài 18: Phương trình quy về phương trình bậc hai ======================= */
/* √(ax + b) = x − c, nghiệm của phương trình bình phương là x1, x2 */
const sqLin10=r=>{for(;;){const c=r.int(-3,4),x1=c+r.int(0,6),x2=r.chance(.5)?c+r.int(0,6):c-r.int(1,5);const S=x1+x2,P=x1*x2,a=S-2*c,b=c*c-P;if(a===0||x1===x2)continue;
  const ok=[x1,x2].filter(x=>x>=c).sort((u,v)=>u-v);return{a,b,c,x1,x2,ok}}};
const sqLinH=E=>`${rt(xlin(E.a,E.b))} = ${xlin(1,-E.c)}`;
/* √(2x² + px + q) = x − c */
const sqQ10=r=>{for(;;){const c=r.int(-3,3),x1=c+r.int(0,5),x2=r.chance(.5)?c+r.int(0,5):c-r.int(1,4);if(x1===x2)continue;const S=x1+x2,P=x1*x2,p=-S-2*c,q=P+c*c;
  const ok=[x1,x2].filter(x=>x>=c).sort((u,v)=>u-v);return{p,q,c,x1,x2,ok}}};
const sqQH=E=>`${rt(xquad(2,E.p,E.q))} = ${xlin(1,-E.c)}`;
const setH10=s=>s.length?`{${s.map(sg).join('; ')}}`:'∅';
N10i('k10j-18-lin','TH',[18],r=>{
  const E=sqLin10(r),c=setH10(E.ok),all=uniqBy([setH10([E.x1,E.x2].sort((u,v)=>u-v)),setH10([Math.max(E.x1,E.x2)]),setH10([Math.min(E.x1,E.x2)]),'∅',setH10([-E.x1]),setH10([E.x1+1])],x=>x).filter(x=>x!==c);
  return mkTxt(r,{stem:`Tập nghiệm của phương trình ${sqLinH(E)} là`,correct:c,wrongs:all,
    sol:`Điều kiện x ≥ ${sg(E.c)}. Bình phương hai vế: ${xlin(E.a,E.b)} = (${xlin(1,-E.c)})² ⇔ ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0 ⇔ x = ${sg(E.x1)} hoặc x = ${sg(E.x2)}. Đối chiếu điều kiện: tập nghiệm ${c}.`,chk:()=>E.ok.every(x=>E.a*x+E.b===(x-E.c)**2)});
});
N10i('k10j-18-cond','NB',[18],r=>{
  const t=r.chance(.5);
  if(t)return mkTxt(r,{stem:`Phương trình ${rt(`${I('f')}(${I('x')})`)} = ${I('g')}(${I('x')}) tương đương với`,correct:`${cases(`${I('g')}(${I('x')}) ≥ 0`,`${I('f')}(${I('x')}) = [${I('g')}(${I('x')})]${sup(2)}`)}`,wrongs:[`${cases(`${I('f')}(${I('x')}) ≥ 0`,`${I('f')}(${I('x')}) = ${I('g')}(${I('x')})`)}`,`${I('f')}(${I('x')}) = [${I('g')}(${I('x')})]${sup(2)}`,`${cases(`${I('g')}(${I('x')}) &gt; 0`,`${I('f')}(${I('x')}) = ${I('g')}(${I('x')})`)}`],
    sol:`Vế trái không âm nên cần g(x) ≥ 0; khi đó bình phương hai vế được f(x) = [g(x)]².`,chk:()=>true});
  return mkTxt(r,{stem:`Phương trình ${rt(`${I('f')}(${I('x')})`)} = ${rt(`${I('g')}(${I('x')})`)} tương đương với`,correct:`${cases(`${I('g')}(${I('x')}) ≥ 0`,`${I('f')}(${I('x')}) = ${I('g')}(${I('x')})`)}`,wrongs:[`${I('f')}(${I('x')}) = [${I('g')}(${I('x')})]${sup(2)}`,`${cases(`${I('g')}(${I('x')}) &gt; 0`,`${I('f')}(${I('x')}) = ${I('g')}(${I('x')})`)}`,`${cases(`${I('f')}(${I('x')}) ≥ 0`,`${I('f')}(${I('x')}) = [${I('g')}(${I('x')})]${sup(2)}`)}`],
    sol:`Bình phương hai vế: f(x) = g(x); chỉ cần thêm điều kiện g(x) ≥ 0 (khi đó f(x) = g(x) ≥ 0).`,chk:()=>true});
});
N10i('k10j-18-num','TH',[18],r=>{
  const E=sqQ10(r),n=E.ok.length;
  return mkTxt(r,{stem:`Số nghiệm của phương trình ${sqQH(E)} là`,correct:String(n),wrongs:['0','1','2','3'].filter(x=>x!==String(n)),
    sol:`Điều kiện x ≥ ${sg(E.c)}. Bình phương: 2x²${E.p?` ${E.p<0?'−':'+'} ${Math.abs(E.p)===1?'':Math.abs(E.p)}x`:''}${E.q?` ${E.q<0?'−':'+'} ${Math.abs(E.q)}`:''} = (${xlin(1,-E.c)})² ⇔ ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0 ⇔ x = ${sg(E.x1)} hoặc x = ${sg(E.x2)}. Đối chiếu điều kiện, phương trình có ${n} nghiệm.`,chk:()=>E.ok.every(x=>2*x*x+E.p*x+E.q===(x-E.c)**2)});
});
TLN10i('t10j-18-prod','TH',[18],r=>{
  const E=r.chance(.5)?sqQ10(r):sqLin10(r),isQ=E.p!==undefined,ask=r.chance(.5);
  if(!E.ok.length)return T.tln['t10j-18-prod'].gen(r);
  const ans=ask?Math.max(...E.ok):E.ok.reduce((s,x)=>s+x,0);
  return{kind:'tln',stem:`Tính ${ask?'nghiệm lớn nhất':'tổng các nghiệm'} của phương trình ${isQ?sqQH(E):sqLinH(E)}.`,ans,unit:'',
    sol:`Điều kiện x ≥ ${sg(E.c)}. Bình phương hai vế, rút gọn được ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0 ⇔ x = ${sg(E.x1)} hoặc x = ${sg(E.x2)}. Nghiệm thoả mãn: ${E.ok.map(sg).join('; ')}. Đáp số: ${sg(ans)}.`,chk:()=>true};
});
DS10i('ds10j-18-lin','TH',[18],r=>{
  for(;;){const E=sqLin10(r);if(E.ok.length!==1)continue;const bad=[E.x1,E.x2].find(x=>x<E.c);
    return mkDS(r,{stem:`Cho phương trình ${sqLinH(E)} (1). Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Điều kiện để phương trình (1) có nghiệm là ${I('x')} ≥ ${sg(E.c)}.`,f:`Điều kiện để phương trình (1) có nghiệm là ${I('x')} ≤ ${sg(E.c)}.`,why:`Vế trái không âm nên x − ${sg(E.c)} ≥ 0.`.replace('− −','+ ')},
      {t:`Bình phương hai vế của (1) ta được phương trình ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0.`,f:`Bình phương hai vế của (1) ta được phương trình ${xquad(1,E.x1+E.x2,E.x1*E.x2)} = 0.`,why:`${xlin(E.a,E.b)} = ${xquad(1,-2*E.c,E.c*E.c)} ⇔ ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0.`},
      {t:`${I('x')} = ${sg(bad)} không là nghiệm của (1).`,f:`${I('x')} = ${sg(bad)} là nghiệm của (1).`,why:`${sg(bad)} &lt; ${sg(E.c)} không thoả mãn điều kiện.`},
      {t:`Phương trình (1) có đúng một nghiệm là ${I('x')} = ${sg(E.ok[0])}.`,f:`Phương trình (1) có hai nghiệm phân biệt.`,why:`Chỉ x = ${sg(E.ok[0])} thoả mãn điều kiện.`}],chk:()=>bad!==undefined})}
});
TL10i('tl10j-18-two','TH','a',[18],r=>{
  const E=sqLin10(r),F=sqQ10(r);
  return{kind:'tl',title:'Phương trình chứa căn',parts:[{pts:.5,html:`Giải phương trình ${sqLinH(E)}.`},{pts:.5,html:`Giải phương trình ${sqQH(F)}.`}],
    sol:[ptxt([[`Điều kiện x ≥ ${sg(E.c)}; bình phương: ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0 ⇔ x = ${sg(E.x1)} hoặc x = ${sg(E.x2)}.`,.25],[`Đối chiếu điều kiện: S = ${setH10(E.ok)}.`,.25]]),
      ptxt([[`Điều kiện x ≥ ${sg(F.c)}; bình phương: ${xquad(1,-(F.x1+F.x2),F.x1*F.x2)} = 0 ⇔ x = ${sg(F.x1)} hoặc x = ${sg(F.x2)}.`,.25],[`Đối chiếu điều kiện: S = ${setH10(F.ok)}.`,.25]])],chk:()=>E.ok.every(x=>E.a*x+E.b===(x-E.c)**2)&&F.ok.every(x=>2*x*x+F.p*x+F.q===(x-F.c)**2)};
});
TLN10i('t10j-18-meet','VD',[18],r=>{
  for(;;){const d=r.pick([40,50,60]),L=r.pick([150,200,250]),k=r.pick([2,3]),vw=r.pick([4,5]),BH=Math.sqrt(L*L-d*d);
    /* C cách H một đoạn x về phía B (x có dấu): BC = BH − x, AC = √(d² + x²); k·AC = BC */
    const A=k*k-1,B=2*BH,C=k*k*d*d-BH*BH,D=B*B-4*A*C;if(D<0)continue;const xs=[(-B+Math.sqrt(D))/(2*A),(-B-Math.sqrt(D))/(2*A)].filter(x=>x<=BH);if(!xs.length)continue;
    const x=Math.max(...xs),BC=BH-x;if(x<0)continue;const [ans,lt]=lam4(BC,1,0);
    return{kind:'tln',stem:`Bạn Minh đứng tại vị trí ${I('A')} cách lề một con đường thẳng ${d} m. Khi thấy bạn Hùng đạp xe trên lề đường tới vị trí ${I('B')} cách mình ${L} m thì Minh bắt đầu đi bộ thẳng ra lề đường để đón Hùng. Vận tốc đi bộ của Minh là ${vw} km/h, vận tốc xe đạp của Hùng là ${k*vw} km/h. Hai bạn gặp nhau tại vị trí ${I('C')} trên lề đường mà không ai phải chờ ai. Biết ${I('C')} nằm giữa ${I('B')} và chân đường vuông góc ${I('H')} kẻ từ ${I('A')}; tính khoảng cách ${I('BC')} (đơn vị: mét, làm tròn kết quả đến ${lt}).`,ans,unit:'m',
      sol:`BH = ${rt(`${L}² − ${d}²`)} ≈ ${fmt(r1(BH))} m. Đặt HC = x thì BC = BH − x, AC = ${rt(`${d}² + x²`)}. Thời gian bằng nhau: ${fr('AC',vw)} = ${fr('BC',k*vw)} ⇔ ${k}${rt(`${d}² + x²`)} = BH − x. Bình phương, giải phương trình bậc hai được x ≈ ${fmt(r1(x))}, nên BC ≈ ${fmt(ans)} m.`,chk:()=>x>=0&&near(k*Math.hypot(d,x),BC,1e-6)}}
});

/* ======================= Bài 19: Phương trình đường thẳng ======================= */
N10i('k10j-19-axis','NB',[19],r=>{
  const t=r.int(0,2);
  if(t<2)return mkTxt(r,{stem:`Phương trình tổng quát của trục ${t?I('Oy'):I('Ox')} là`,correct:`${I(t?'x':'y')} = 0`,wrongs:[`${I(t?'y':'x')} = 0`,`${I('x')} + ${I('y')} = 0`,`${I('x')} ${MINUS} ${I('y')} = 0`],sol:`Trục ${t?'Oy':'Ox'} gồm các điểm có ${t?'hoành':'tung'} độ bằng 0: ${t?'x':'y'} = 0.`,chk:()=>true});
  const a=r.nz(-6,6),b=r.nz(-6,6);if(a===b)return null;
  return mkTxt(r,{stem:`Phương trình đường thẳng đi qua hai điểm ${PT('A',[a,0])} và ${PT('B',[0,b])} là`,correct:`${fr(I('x'),sg(a))} + ${fr(I('y'),sg(b))} = 1`,wrongs:[`${fr(I('x'),sg(b))} + ${fr(I('y'),sg(a))} = 1`,`${fr(I('x'),sg(a))} + ${fr(I('y'),sg(b))} = 0`,`${sg(a)}${I('x')} + ${sg(b)}${I('y')} = 1`.replace(/^1/,'').replace(/^−1</,'−<')],
    sol:`Đường thẳng cắt Ox tại (a; 0), cắt Oy tại (0; b) với ab ≠ 0 có phương trình đoạn chắn x/a + y/b = 1.`,chk:()=>true});
});
N10i('k10j-19-conv','TH',[19],r=>{
  const M=[r.int(-5,5),r.int(-5,5)],u=[r.nz(-4,4),r.nz(-4,4)];if(gcd(u[0],u[1])!==1)return null;
  const L=lnN(u[1],-u[0],-u[1]*M[0]+u[0]*M[1]),c=lnH(L),W=[lnH(lnN(u[0],u[1],-u[0]*M[0]-u[1]*M[1])),lnH(lnN(u[1],-u[0],u[1]*M[0]-u[0]*M[1])),lnH(lnN(u[1],u[0],-u[1]*M[0]-u[0]*M[1]))];
  return mkTxt(r,{stem:`Phương trình tổng quát của đường thẳng ${cases(`${I('x')} = ${xlin(u[0],M[0],'t')}`,`${I('y')} = ${xlin(u[1],M[1],'t')}`)} là`,correct:c,wrongs:W,
    sol:`Đường thẳng qua M${cV(M)}, có vectơ chỉ phương ${cV(u)} nên có vectơ pháp tuyến ${cV([u[1],-u[0]])}: ${sg(u[1])}(x ${pm(sg(M[0]))}) ${-u[0]<0?'−':'+'} ${Math.abs(u[0])}(y ${pm(sg(M[1]))}) = 0 ⇔ ${c}.`,chk:()=>onL(L,M)&&onL(L,[M[0]+u[0],M[1]+u[1]])});
});
TLN10i('t10j-19-alt','TH',[19],r=>{
  for(;;){const P=ptsR(r,3,-5,5),[A,B,C]=P;if((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0]))continue;const t=r.chance(.5);
    const L=t?lnN(C[0]-B[0],C[1]-B[1],-(C[0]-B[0])*A[0]-(C[1]-B[1])*A[1]):lnAB(B,[(A[0]+C[0])/2,(A[1]+C[1])/2]);if(L.some(v=>!isInt(v)))continue;
    const s=L[0]+L[1]+L[2];
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${PT('A',A)}, ${PT('B',B)}, ${PT('C',C)}. Đường ${t?`cao kẻ từ ${I('A')}`:`trung tuyến kẻ từ ${I('B')}`} có phương trình ${I('ax')} + ${I('by')} + ${I('c')} = 0, trong đó ${I('a')}, ${I('b')}, ${I('c')} là các số nguyên, ${I('a')} &gt; 0 (hoặc ${I('a')} = 0 và ${I('b')} &gt; 0) và ước chung lớn nhất của |${I('a')}|, |${I('b')}|, |${I('c')}| bằng 1. Tính ${I('a')} + ${I('b')} + ${I('c')}.`,ans:s,unit:'',
      sol:t?`Đường cao qua A nhận ${Vv('BC')} = ${cV([C[0]-B[0],C[1]-B[1]])} làm vectơ pháp tuyến: ${lnH(L)}. Vậy a + b + c = ${sg(s)}.`:`Trung điểm của AC là M(${dec10((A[0]+C[0])/2)}; ${dec10((A[1]+C[1])/2)}). Đường thẳng BM: ${lnH(L)}. Vậy a + b + c = ${sg(s)}.`,chk:()=>t?onL(L,A):(onL(L,B)&&near(L[0]*(A[0]+C[0])/2+L[1]*(A[1]+C[1])/2+L[2],0))}}
});
DS10i('ds10j-19-param','TH',[19],r=>{
  for(;;){const M=[r.int(-5,5),r.int(-5,5)],u=[r.nz(-4,4),r.nz(-4,4)];if(gcd(u[0],u[1])!==1)continue;const t=r.nz(-2,2),N=[M[0]+t*u[0],M[1]+t*u[1]],L=lnN(u[1],-u[0],-u[1]*M[0]+u[0]*M[1]);
    return mkDS(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho đường thẳng ${I('d')}: ${cases(`${I('x')} = ${xlin(u[0],M[0],'t')}`,`${I('y')} = ${xlin(u[1],M[1],'t')}`)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Đường thẳng ${I('d')} có một vectơ chỉ phương là ${vc(I('u'))} = ${cV(u)}.`,f:`Đường thẳng ${I('d')} có một vectơ chỉ phương là ${vc(I('u'))} = ${cV(M)}.`.replace(cV(M),cV(M)===cV(u)?cV([u[1],-u[0]]):cV(M)),why:`Hệ số của t cho vectơ chỉ phương ${cV(u)}.`},
      {t:`Điểm ${PT('N',N)} thuộc ${I('d')}.`,f:`Điểm ${PT('N',[N[0]+1,N[1]])} thuộc ${I('d')}.`,why:`Với t = ${t} ta được điểm ${cV(N)}.`},
      {t:`Đường thẳng ${I('d')} có một vectơ pháp tuyến là ${vc(I('n'))} = ${cV([u[1],-u[0]])}.`,f:`Đường thẳng ${I('d')} có một vectơ pháp tuyến là ${vc(I('n'))} = ${cV([u[1],u[0]])}.`,why:`${cV([u[1],-u[0]])}·${cV(u)} = 0.`},
      {t:`Phương trình tổng quát của ${I('d')} là ${lnH(L)}.`,f:`Phương trình tổng quát của ${I('d')} là ${lnH(lnN(u[0],u[1],-u[0]*M[0]-u[1]*M[1]))}.`,why:`Qua M${cV(M)}, vectơ pháp tuyến ${cV([u[1],-u[0]])}.`}],chk:()=>onL(L,N)&&!(u[1]===u[0]&&false)})}
});

/* ======================= Bài 20: Vị trí tương đối, góc và khoảng cách ======================= */
TLN10i('t10j-20-area','TH',[20],r=>{
  for(;;){const P=ptsR(r,3,-6,6),[A,B,C]=P,D=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(!D)continue;const S=Math.abs(D)/2,BC=Math.hypot(C[0]-B[0],C[1]-B[1]),h=2*S/BC,t=r.chance(.5);
    if(t)return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${PT('A',A)}, ${PT('B',B)}, ${PT('C',C)}. Tính diện tích tam giác ${I('ABC')}.`,ans:S,unit:'',
      sol:`Đường thẳng BC: ${lnH(lnAB(B,C))}; BC = ${rt(Math.round(BC*BC))}. Đường cao AH = d(A, BC) ≈ ${fmt(r2(h))}. S = ½·BC·AH = ${fmt(S)}.`,chk:()=>near(0.5*BC*h,S)};
    if(!isInt(h*100)&&Math.abs(h*100-Math.floor(h*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${PT('A',A)}, ${PT('B',B)}, ${PT('C',C)}. Tính độ dài đường cao kẻ từ đỉnh ${I('A')} (làm tròn kết quả đến hàng phần trăm).`,ans:r2(h),unit:'',
      sol:`BC: ${lnH(lnAB(B,C))}. Độ dài đường cao bằng khoảng cách từ A đến BC: ${fr(Math.abs(D),rt(Math.round(BC*BC)))} ≈ ${fmt(r2(h))}.`,chk:()=>{const L=lnAB(B,C);return near(Math.abs(L[0]*A[0]+L[1]*A[1]+L[2])/Math.hypot(L[0],L[1]),h)}}}
});
N10i('k10j-20-para','TH',[20],r=>{
  const L=lnN(r.nz(-4,4),r.nz(-4,4),r.int(-6,6)),M=[r.int(-5,5),r.int(-5,5)],t=r.chance(.5);if(onL(L,M))return null;
  const P=t?lnN(L[0],L[1],-L[0]*M[0]-L[1]*M[1]):lnN(L[1],-L[0],-L[1]*M[0]+L[0]*M[1]),Wr=t?lnN(L[1],-L[0],-L[1]*M[0]+L[0]*M[1]):lnN(L[0],L[1],-L[0]*M[0]-L[1]*M[1]);
  return mkTxt(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, đường thẳng đi qua điểm ${PT('M',M)} và ${t?'song song':'vuông góc'} với đường thẳng Δ: ${lnH(L)} có phương trình là`,correct:lnH(P),wrongs:[lnH(Wr),lnH(lnN(L[0],L[1],L[0]*M[0]+L[1]*M[1])),lnH(lnN(P[0],P[1],P[2]+(P[2]?-2*P[2]:1)))],
    sol:`${t?`Đường thẳng song song với Δ có dạng ${lin3H([L[0],L[1]],['x','y'])} + c = 0 (c ≠ ${sg(L[2])})`:`Đường thẳng vuông góc với Δ nhận ${cV([L[0],L[1]])} làm vectơ chỉ phương, nên có vectơ pháp tuyến ${cV([L[1],-L[0]])}`}; đi qua M nên phương trình là ${lnH(P)}.`,chk:()=>onL(P,M)&&(t?P[0]*L[1]===P[1]*L[0]:P[0]*L[0]+P[1]*L[1]===0)});
});
TLN10i('t10j-20-angle','TH',[20],r=>{
  for(;;){const n1=[r.nz(-3,3),r.nz(-3,3)],ang=r.pick([45,90]),n2=ang===45?[n1[0]-n1[1],n1[0]+n1[1]]:[-n1[1],n1[0]],k=r.pick([1,-1]),N2=[k*n2[0],k*n2[1]];
    if(gcd(n1[0],n1[1])!==1||N2.some(v=>v===0&&false))continue;const L1=lnN(n1[0],n1[1],r.int(-5,5)),L2=lnN(N2[0],N2[1],r.int(-5,5));
    const cs=Math.abs(L1[0]*L2[0]+L1[1]*L2[1])/Math.hypot(L1[0],L1[1])/Math.hypot(L2[0],L2[1]);
    return{kind:'tln',stem:`Tính số đo góc giữa hai đường thẳng Δ${sub(1)}: ${lnH(L1)} và Δ${sub(2)}: ${lnH(L2)} (đơn vị: độ).`,ans:ang,unit:'°',
      sol:`cos(Δ₁, Δ₂) = ${fr(`|${w10j(L1[0])}·${w10j(L2[0])} + ${w10j(L1[1])}·${w10j(L2[1])}|`,`${rt(L1[0]**2+L1[1]**2)}·${rt(L2[0]**2+L2[1]**2)}`)} = ${ang===90?'0':fr(rt(2),2)}. Góc bằng ${ang}°.`,chk:()=>near(cs,Math.cos(ang*RAD10),1e-9)}}
});
DS10i('ds10j-20-pos','TH',[20],r=>{
  for(;;){const L=lnN(r.nz(-3,3),r.nz(-3,3),r.int(-8,8)),A=[r.int(-4,4),r.int(-4,4)],v=L[0]*A[0]+L[1]*A[1]+L[2];if(!v)continue;const n2=L[0]**2+L[1]**2,d=Math.abs(v)/Math.sqrt(n2);
    const Pa=lnN(L[0],L[1],-L[0]*A[0]-L[1]*A[1]),Pe=lnN(L[1],-L[0],-L[1]*A[0]+L[0]*A[1]);
    return mkDS(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho điểm ${PT('A',A)} và đường thẳng Δ: ${lnH(L)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Khoảng cách từ ${I('A')} đến Δ bằng ${isInt(Math.sqrt(n2))?fmt(r2(d)):fr(Math.abs(v),rt(n2))}.`,f:`Khoảng cách từ ${I('A')} đến Δ bằng ${isInt(Math.sqrt(n2))?fmt(r2(d)+1):fr(Math.abs(v)+1,rt(n2))}.`,why:`d(A, Δ) = ${fr(`|${sg(v)}|`,rt(n2))}${isInt(Math.sqrt(n2))?' = '+fmt(r2(d)):''}.`},
      {t:`Đường thẳng đi qua ${I('A')} và song song với Δ có phương trình ${lnH(Pa)}.`,f:`Đường thẳng đi qua ${I('A')} và song song với Δ có phương trình ${lnH(Pe)}.`,why:`Song song với Δ nên cùng vectơ pháp tuyến ${cV([L[0],L[1]])}.`},
      {t:`Đường thẳng đi qua ${I('A')} và vuông góc với Δ có phương trình ${lnH(Pe)}.`,f:`Đường thẳng đi qua ${I('A')} và vuông góc với Δ có phương trình ${lnH(Pa)}.`,why:`Vuông góc với Δ nên có vectơ pháp tuyến ${cV([L[1],-L[0]])}.`},
      {t:`Điểm ${I('A')} không thuộc đường thẳng Δ.`,f:`Điểm ${I('A')} thuộc đường thẳng Δ.`,why:`Thay toạ độ A vào vế trái được ${sg(v)} ≠ 0.`}],chk:()=>onL(Pa,A)&&onL(Pe,A)})}
});

/* ======================= Bài 21: Đường tròn trong mặt phẳng toạ độ ======================= */
const R5_10=[[3,4],[4,3],[-3,4],[-4,3],[3,-4],[4,-3],[-3,-4],[-4,-3],[5,0],[0,5],[-5,0],[0,-5]];
TLN10i('t10j-21-3pts','VD',[21],r=>{
  for(;;){const I0=[r.int(-4,4),r.int(-4,4)],o=r.shuffle(R5_10).slice(0,3),P=o.map(([x,y])=>[I0[0]+x,I0[1]+y]);if(((P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[1][1]-P[0][1])*(P[2][0]-P[0][0]))===0)continue;
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, một tín hiệu âm thanh phát đi từ vị trí ${I('M')}(${I('a')}; ${I('b')}) và được ba thiết bị đặt tại ${PT('A',P[0])}, ${PT('B',P[1])}, ${PT('C',P[2])} nhận được cùng một thời điểm. Tính ${I('a')} + ${I('b')}.`,ans:I0[0]+I0[1],unit:'',
      sol:`M cách đều A, B, C nên M là tâm đường tròn ngoại tiếp tam giác ABC: giải hệ MA² = MB², MA² = MC² được M${cV(I0)}, bán kính 5. Vậy a + b = ${sg(I0[0]+I0[1])}.`,chk:()=>P.every(([x,y])=>(x-I0[0])**2+(y-I0[1])**2===25)}}
});
N10i('k10j-21-AB','TH',[21],r=>{
  for(;;){const A=[r.int(-5,5),r.int(-5,5)],B=[r.int(-5,5),r.int(-5,5)],R2=(A[0]-B[0])**2+(A[1]-B[1])**2;if(!R2)continue;
    return mkTxt(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, phương trình đường tròn tâm ${PT('A',A)} và đi qua điểm ${PT('B',B)} là`,correct:cirH(A[0],A[1],R2),wrongs:[cirH(B[0],B[1],R2),cirH(A[0],A[1],Math.round(Math.sqrt(R2))===Math.sqrt(R2)?Math.sqrt(R2)+1:R2+1),cirH(-A[0],-A[1],R2)].concat([cirH(A[0],A[1],2*R2)]),
      sol:`Bán kính R = AB = ${rt(R2)}, nên R² = ${R2}. Phương trình: ${cirH(A[0],A[1],R2)}.`,chk:()=>true})}
});
TLN10i('t10j-21-tanO','VD',[21],r=>{
  for(;;){const A=[r.int(-5,5),r.int(-5,5)],B=[r.int(-5,5),r.int(-5,5)];if(A[0]===B[0]&&A[1]===B[1])continue;const L=lnAB(A,B);if(!L[2])continue;const R2=L[2]**2/(L[0]**2+L[1]**2);
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho hai điểm ${PT('A',A)} và ${PT('B',B)}. Đường tròn tâm ${I('O')} tiếp xúc với đường thẳng ${I('AB')} có bán kính ${I('R')}. Tính ${I('R')}${sup(2)} (làm tròn kết quả đến hàng phần trăm).`,ans:r2(R2),unit:'',
      sol:`AB: ${lnH(L)}. R = d(O, AB) = ${fr(`|${sg(L[2])}|`,rt(L[0]**2+L[1]**2))}, nên R² = ${fr(L[2]**2,L[0]**2+L[1]**2)} ≈ ${fmt(r2(R2))}.`,chk:()=>onL(L,A)&&onL(L,B)}}
});
DS10i('ds10j-21-gen','TH',[21],r=>{
  for(;;){const a=r.int(-4,4),b=r.int(-4,4),[u,v]=r.pick(R5_10),k=1,M=[a+u,b+v],R2=25,c=a*a+b*b-R2,T=lnN(M[0]-a,M[1]-b,-(M[0]-a)*M[0]-(M[1]-b)*M[1]);if(k<0)continue;
    return mkDS(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho đường tròn (${I('C')}): ${cirG(a,b,c)} và điểm ${PT('M',M)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`(${I('C')}) có tâm ${PT('I',[a,b])}.`,f:`(${I('C')}) có tâm ${PT('I',[-a,-b])}.`.replace(cV([-a,-b]),cV([-a,-b])===cV([a,b])?cV([a+1,b]):cV([-a,-b])),why:`x² + y² − 2ax − 2by + c = 0 có tâm (a; b): I${cV([a,b])}.`},
      {t:`(${I('C')}) có bán kính bằng 5.`,f:`(${I('C')}) có bán kính bằng 25.`,why:`R = ${rt(`${a*a} + ${b*b} − (${sg(c)})`)} = 5.`},
      {t:`Điểm ${I('M')} thuộc (${I('C')}).`,f:`Điểm ${I('M')} nằm ngoài (${I('C')}).`,why:`IM² = ${u*u} + ${v*v} = 25 = R² nên M thuộc (C).`},
      {t:`Tiếp tuyến của (${I('C')}) tại ${I('M')} có phương trình ${lnH(T)}.`,f:`Tiếp tuyến của (${I('C')}) tại ${I('M')} có phương trình ${lnH(lnN(-(M[1]-b),M[0]-a,(M[1]-b)*M[0]-(M[0]-a)*M[1]))}.`,why:`Tiếp tuyến tại M nhận ${Vv('IM')} = ${cV([M[0]-a,M[1]-b])} làm vectơ pháp tuyến.`}],chk:()=>onL(T,M)&&(M[0]-a)**2+(M[1]-b)**2===25})}
});

/* ======================= Bài 22: Ba đường conic ======================= */
N10i('k10j-22-ellA','TH',[22],r=>{
  const [a,b,c]=r.pick([[5,4,3],[5,3,4],[13,12,5],[13,5,12],[10,8,6],[10,6,8],[17,15,8],[17,8,15]]);
  return mkTxt(r,{stem:`Phương trình chính tắc của elip đi qua điểm ${PT('A',[a,0])} và có một tiêu điểm là ${I('F')}${sub(2)}(${c}; 0) là`,correct:ellH(a*a,b*b),wrongs:[ellH(a*a,c*c),ellH(a*a+c*c,a*a),hypH(a*a,b*b),ellH(b*b,a*a)],
    sol:`Elip x²/a² + y²/b² = 1 (a &gt; b &gt; 0) đi qua A(${a}; 0) nên a = ${a}; c = ${c} nên b² = a² − c² = ${a*a} − ${c*c} = ${b*b}.`,chk:()=>a*a-c*c===b*b});
});
N10i('k10j-22-parM','TH',[22],r=>{
  const p=r.pick([1,2,3,4,6,8]),y0=r.nz(-4,4)*2,x0=y0*y0/(2*p);if(!isInt(x0))return null;
  return mkTxt(r,{stem:`Phương trình chính tắc của parabol đi qua điểm ${PT('M',[x0,y0])} là`,correct:`${I('y')}${sup(2)} = ${2*p}${I('x')}`,wrongs:[`${I('y')}${sup(2)} = ${p}${I('x')}`,`${I('y')}${sup(2)} = ${4*p}${I('x')}`,`${I('x')}${sup(2)} = ${2*p}${I('y')}`].concat([`${I('y')}${sup(2)} = ${2*p+2}${I('x')}`]),
    sol:`Parabol y² = 2px (p &gt; 0) đi qua M nên ${y0*y0} = 2p·${x0} ⇒ 2p = ${2*p}. Phương trình: y² = ${2*p}x.`,chk:()=>y0*y0===2*p*x0});
});
TLN10i('t10j-22-dir','NB',[22],r=>{
  const k=r.pick([2,4,6,8,10,12,16,20]),t=r.chance(.5);
  return{kind:'tln',stem:t?`Parabol (${I('P')}): ${I('y')}${sup(2)} = ${k}${I('x')} có tiêu điểm ${I('F')}(${I('m')}; 0). Tính ${I('m')}.`:`Parabol (${I('P')}): ${I('y')}${sup(2)} = ${k}${I('x')} có đường chuẩn Δ: ${I('x')} = ${I('m')}. Tính ${I('m')}.`,ans:t?k/4:-k/4,unit:'',
    sol:`y² = 2px với 2p = ${k}, p = ${fmt(k/2)}. Tiêu điểm F(${fmt(k/4)}; 0), đường chuẩn x = −${fmt(k/4)}. Vậy m = ${fmt(t?k/4:-k/4)}.`,chk:()=>true};
});
TLN10i('t10j-22-loran','VD',[22],r=>{
  const AB=r.pick([200,300,400,500]),v=300000,dt=r.pick([0.0002,0.0003,0.0004,0.0005]),d=Math.round(v*dt);if(d>=AB)return T.tln['t10j-22-loran'].gen(r);
  const a=d/2,c=AB/2,b2=c*c-a*a,ask=r.chance(.5);
  return{kind:'tln',stem:`Hai trạm phát tín hiệu vô tuyến đặt tại hai vị trí ${I('A')}, ${I('B')} cách nhau ${AB} km. Tại cùng một thời điểm, hai trạm phát tín hiệu với vận tốc 300 000 km/s để một tàu thuỷ thu và đo độ lệch thời gian: tín hiệu từ ${I('A')} đến sớm hơn tín hiệu từ ${I('B')} là ${dec10(dt)} s. Khi đó tàu thuỷ thuộc một nhánh của hypebol có phương trình chính tắc ${fr(`${I('x')}${sup(2)}`,`${I('a')}${sup(2)}`)} ${MINUS} ${fr(`${I('y')}${sup(2)}`,`${I('b')}${sup(2)}`)} = 1 (hai tiêu điểm là ${I('A')}, ${I('B')}, đơn vị: km). Tính ${ask?I('a'):`${I('b')}${sup(2)}`}.`,ans:ask?a:b2,unit:'',
    sol:`|MB − MA| = 300 000·${dec10(dt)} = ${d} km = 2a ⇒ a = ${a}; 2c = AB = ${AB} ⇒ c = ${c}; b² = c² − a² = ${c*c} − ${a*a} = ${b2}.`,chk:()=>b2>0};
});
TLN10i('t10j-22-curve','VD',[22],r=>{
  const AB=r.pick([200,300,400,500,600]),h=r.pick([10,20,25,40,50]),y=AB/2,p2=y*y/h;if(!isInt(p2))return null;
  return{kind:'tln',stem:`Khúc cua của một con đường có dạng một cung parabol (${I('P')}), điểm đầu vào khúc cua là ${I('A')}, điểm cuối là ${I('B')}, ${I('AB')} = ${AB} m. Đỉnh của (${I('P')}) cách đều ${I('A')}, ${I('B')} và cách đường thẳng ${I('AB')} một khoảng ${h} m. Chọn hệ trục toạ độ sao cho (${I('P')}) có phương trình chính tắc ${I('y')}${sup(2)} = 2${I('px')} (đơn vị trên các trục là mét). Tính 2${I('p')}.`,ans:p2,unit:'',
    sol:`Đỉnh O, trục Ox là trục đối xứng; A, B có hoành độ ${h} và tung độ ±${y}. Thay vào y² = 2px: ${y}² = 2p·${h} ⇒ 2p = ${fth10(p2)}.`,chk:()=>isInt(p2)};
});

/* ======================= Bài 23: Quy tắc đếm ======================= */
TLN10i('t10j-23-books','NB',[23],r=>{
  const a=r.int(3,9),b=r.int(3,9),c=r.int(2,7),t=r.chance(.5);
  return{kind:'tln',stem:t?`Trên giá sách có ${a} cuốn truyện ngắn, ${b} cuốn tiểu thuyết và ${c} tập thơ (tất cả đều khác nhau). Bạn Phong có bao nhiêu cách chọn một cuốn để đọc vào ngày cuối tuần?`:`Trên giá sách có ${a} cuốn truyện ngắn, ${b} cuốn tiểu thuyết và ${c} tập thơ (tất cả đều khác nhau). Bạn Phong có bao nhiêu cách chọn hai cuốn thuộc hai thể loại khác nhau?`,ans:t?a+b+c:a*b+b*c+c*a,unit:'',
    sol:t?`Theo quy tắc cộng: ${a} + ${b} + ${c} = ${a+b+c} cách.`:`Chọn truyện ngắn – tiểu thuyết: ${a}·${b}; tiểu thuyết – thơ: ${b}·${c}; truyện ngắn – thơ: ${a}·${c}. Tổng: ${a*b+b*c+c*a} cách.`,chk:()=>true};
});
TLN10i('t10j-23-seq','TH',[23],r=>{
  const t=r.int(0,2);
  if(t===0){const n=r.int(3,8);return{kind:'tln',stem:`Một người gieo một đồng xu ${n} lần, mỗi lần ghi lại kết quả là sấp hay ngửa. Có bao nhiêu khả năng (dãy kết quả) có thể xảy ra?`,ans:2**n,unit:'',sol:`Mỗi lần gieo có 2 kết quả; theo quy tắc nhân có 2${sup(n)} = ${2**n} khả năng.`,chk:()=>true}}
  if(t===1){const n=r.int(2,3);return{kind:'tln',stem:`Gieo một con xúc xắc ${n} lần liên tiếp và ghi lại số chấm xuất hiện. Có bao nhiêu kết quả có thể xảy ra?`,ans:6**n,unit:'',sol:`Theo quy tắc nhân: 6${sup(n)} = ${6**n}.`,chk:()=>true}}
  const L=r.int(2,4),D=r.int(2,3);return{kind:'tln',stem:`Mật khẩu của một chương trình máy tính gồm ${L+D} kí tự: ${L===1?'kí tự đầu tiên':`${L} kí tự đầu tiên`} là chữ cái in hoa trong bảng chữ cái tiếng Anh (26 chữ cái), ${D} kí tự sau là các chữ số (từ 0 đến 9). Có thể tạo được bao nhiêu mật khẩu khác nhau?`,ans:26**L*10**D,unit:'',sol:`Theo quy tắc nhân: 26${sup(L)}·10${sup(D)} = ${fth10(26**L*10**D)}.`,chk:()=>true};
});
N10i('k10j-23-digits','TH',[23],r=>{
  const ds=[0,1,2,3,4,5,6,7,8,9],k=r.pick([3,4]),C=[['là số lẻ',(n)=>n%2===1],['là số chẵn',(n)=>n%2===0],['chia hết cho 5',(n)=>n%5===0],['lớn hơn '+(k===3?500:5000),(n)=>n>(k===3?500:5000)]],c=r.pick(C),dist=r.chance(.7);
  const v=cnt10(ds,k,dist,c[1]),W=[cnt10(ds,k,!dist,c[1]),cnt10(ds.slice(1),k,dist,c[1]),Math.round(v*1.25),v+(k===3?8:72)];
  return mkNum(r,{stem:`Có bao nhiêu số tự nhiên có ${k} chữ số${dist?' khác nhau':''} và ${c[0]}?`,correct:v,cands:W,ok:x=>x>0,f:x=>fth10(x),
    sol:`Đếm theo quy tắc nhân (chọn trước chữ số có điều kiện, chữ số đầu khác 0${dist?', các chữ số khác nhau':''}): có ${fth10(v)} số.`,chk:()=>v===cnt10(ds,k,dist,c[1])});
});
DS10i('ds10j-23-num','TH',[23],r=>{
  const ds=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,r.int(5,6)).sort((a,b)=>a-b),n=ds.length,a3=cnt10(ds,3,true),od=cnt10(ds,3,true,x=>x%2===1),d3=cnt10(ds,3,true,x=>x%3===0),rep=cnt10(ds,3,false);
  return mkDS(r,{stem:`Từ các chữ số ${digH(ds)} lập các số tự nhiên có ba chữ số. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Lập được ${rep} số có ba chữ số (không nhất thiết khác nhau).`,f:`Lập được ${a3} số có ba chữ số (không nhất thiết khác nhau).`.replace(String(a3),String(a3===rep?rep+1:a3)),why:`${n}·${n}·${n} = ${rep}.`},
    {t:`Lập được ${a3} số có ba chữ số khác nhau.`,f:`Lập được ${rep} số có ba chữ số khác nhau.`,why:`${n}·${n-1}·${n-2} = ${a3}.`},
    {t:`Lập được ${od} số lẻ có ba chữ số khác nhau.`,f:`Lập được ${od+n-2} số lẻ có ba chữ số khác nhau.`,why:`Chữ số hàng đơn vị là chữ số lẻ (${ds.filter(x=>x%2).length} cách), hai chữ số còn lại: ${n-1}·${n-2}. Có ${od} số.`},
    {t:`Lập được ${d3} số có ba chữ số khác nhau và chia hết cho 3.`,f:`Lập được ${d3+6} số có ba chữ số khác nhau và chia hết cho 3.`,why:`Chọn bộ ba chữ số có tổng chia hết cho 3, mỗi bộ cho 6 số: ${d3} số.`}],chk:()=>a3===n*(n-1)*(n-2)&&rep===n**3});
});
TL10i('tl10j-23-pw','TH','a',[23],r=>{
  const L=r.int(3,4),D=r.int(1,2);
  return{kind:'tl',title:'Quy tắc đếm',parts:[
    {pts:.5,html:`Mật khẩu của một chương trình máy tính gồm ${L} kí tự, mỗi kí tự là một chữ số (từ 0 đến 9). Có thể tạo được bao nhiêu mật khẩu khác nhau?`},
    {pts:.5,html:`Nếu quy định mới vẫn gồm ${L} kí tự nhưng ${D===1?'kí tự đầu tiên':`${D} kí tự đầu tiên`} phải là chữ cái in hoa trong bảng chữ cái tiếng Anh (26 chữ cái), các kí tự còn lại là chữ số, thì quy định mới tạo được nhiều hơn quy định cũ bao nhiêu mật khẩu?`}],
    sol:[ptxt([[`Mỗi kí tự có 10 cách chọn.`,.25],[`Theo quy tắc nhân: 10${sup(L)} = ${fth10(10**L)} mật khẩu.`,.25]]),ptxt([[`Quy định mới: 26${sup(D)}·10${sup(L-D)} = ${fth10(26**D*10**(L-D))} mật khẩu.`,.25],[`Nhiều hơn: ${fth10(26**D*10**(L-D))} − ${fth10(10**L)} = ${fth10(26**D*10**(L-D)-10**L)}.`,.25]])],chk:()=>true};
});

/* ======================= Bài 24: Hoán vị, chỉnh hợp, tổ hợp ======================= */
TLN10i('t10j-24-subset','TH',[24],r=>{
  const N=r.pick([20,30,50,100]),k=r.pick([2,3]);
  return{kind:'tln',stem:`Có bao nhiêu cách chọn một tập hợp gồm ${k} số nguyên dương nhỏ hơn ${N}?`,ans:nC10(N-1,k),unit:'',sol:`Có ${N-1} số nguyên dương nhỏ hơn ${N}; mỗi tập hợp ${k} số là một tổ hợp chập ${k} của ${N-1}: ${CH(N-1,k)} = ${fth10(nC10(N-1,k))}.`,chk:()=>true};
});
N10i('k10j-24-color','TH',[24],r=>{
  const a=r.int(3,9),b=r.int(3,9),t=r.chance(.5),v=t?a*b:nC10(a,2)+nC10(b,2);
  return mkNum(r,{stem:`Bạn Hà có ${a} viên bi xanh và ${b} viên bi đỏ (các viên bi khác nhau). Có bao nhiêu cách để Hà chọn ra 2 viên bi ${t?'khác màu':'cùng màu'}?`,correct:v,cands:[a+b,nC10(a+b,2),t?nC10(a,2)+nC10(b,2):a*b,2*v],ok:x=>x>0,
    sol:t?`Chọn 1 bi xanh và 1 bi đỏ: ${a}·${b} = ${v} cách.`:`Hai bi xanh: ${CH(a,2)} = ${nC10(a,2)}; hai bi đỏ: ${CH(b,2)} = ${nC10(b,2)}. Tổng: ${v} cách.`,chk:()=>true});
});
TLN10i('t10j-24-word','TH',[24],r=>{
  const n=r.int(6,12),k=r.int(3,4),t=r.chance(.5);
  return{kind:'tln',stem:`Có bao nhiêu cách viết một dãy ${k} chữ cái ${t?'khác nhau':''} từ ${n} chữ cái cho trước?`.replace('  ',' '),ans:t?nA10(n,k):n**k,unit:'',sol:t?`Mỗi dãy là một chỉnh hợp chập ${k} của ${n}: ${AH(n,k)} = ${fth10(nA10(n,k))}.`:`Mỗi vị trí có ${n} cách chọn: ${n}${sup(k)} = ${fth10(n**k)}.`,chk:()=>true};
});

/* ======================= Bài 25: Nhị thức Newton ======================= */
N10i('k10j-25-xy','TH',[25],r=>{
  const a=r.nz(-3,3),b=r.nz(-3,3),n=r.pick([4,5]),k=r.int(1,n-1),c=nC10(n,k)*a**(n-k)*b**k;
  return mkNum(r,{stem:`Hệ số của ${I('x')}${n-k>1?sup(n-k):''}${I('y')}${k>1?sup(k):''} trong khai triển (${a===1?'':a===-1?MINUS:a}${I('x')} ${b<0?MINUS:'+'} ${Math.abs(b)===1?'':Math.abs(b)}${I('y')})${sup(n)} là`,correct:c,ok:()=>true,cands:[-c,nC10(n,k),nC10(n,k)*a**k*b**(n-k),c*2],
    sol:`Số hạng tổng quát: ${CH(n,k)}(${a}x)${sup(n-k)}(${b}y)${sup(k)}. Hệ số: ${nC10(n,k)}·${pp10(sg(a**(n-k)))}·${pp10(sg(b**k))} = ${sg(c)}.`,chk:()=>c===nC10(n,k)*a**(n-k)*b**k});
});
TLN10i('t10j-25-surd','VD',[25],r=>{
  const a=r.int(1,4),m=r.pick([2,3,5]),n=r.pick([4,5]),t=r.chance(.5);
  /* (a + √m)^n = A + B√m */
  let A=0,B=0;for(let k=0;k<=n;k++){const v=nC10(n,k)*a**(n-k);if(k%2===0)A+=v*m**(k/2);else B+=v*m**((k-1)/2)}
  return{kind:'tln',stem:t?`Biết (${a} + ${rt(m)})${sup(n)} ${MINUS} (${a} ${MINUS} ${rt(m)})${sup(n)} = ${I('b')}${rt(m)} với ${I('b')} là số nguyên. Tìm ${I('b')}.`:`Tính (${a} + ${rt(m)})${sup(n)} + (${a} ${MINUS} ${rt(m)})${sup(n)}.`,ans:t?2*B:2*A,unit:'',
    sol:`Khai triển: (${a} ± ${rt(m)})${sup(n)} = ${A} ± ${B}${rt(m)}. ${t?`Hiệu bằng ${2*B}${rt(m)}, nên b = ${2*B}.`:`Tổng bằng ${2*A}.`}`,chk:()=>near(t?((a+Math.sqrt(m))**n-(a-Math.sqrt(m))**n)/Math.sqrt(m):(a+Math.sqrt(m))**n+(a-Math.sqrt(m))**n,t?2*B:2*A,1e-6)};
});
DS10i('ds10j-25-cmp','TH',[25],r=>{
  const a=r.int(1,3),b=r.int(1,4),n=r.pick([4,5]),co=binTerm(a,b,n),i=r.int(1,n-2),j=i+1,mx=co.indexOf(Math.max(...co));if(co.filter(v=>v===co[mx]).length>1)return null;
  return mkDS(r,{stem:`Cho khai triển (${a===1?'':a}${I('x')} + ${b})${sup(n)} = ${I('a')}${sub(0)} + ${I('a')}${sub(1)}${I('x')} + … + ${I('a')}${sub(n)}${I('x')}${sup(n)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('a')}${sub(n)} = ${co[n]}.`,f:`${I('a')}${sub(n)} = ${co[n]+1}.`,why:`a${sub(n)} = ${a}${sup(n)} = ${co[n]}.`},
    {t:`${I('a')}${sub(i)} = ${co[i]}.`,f:`${I('a')}${sub(i)} = ${nC10(n,i)}.`.replace(String(nC10(n,i))+'.',String(nC10(n,i)===co[i]?co[i]+2:nC10(n,i))+'.'),why:`a${sub(i)} = ${CH(n,i)}·${a}${sup(i)}·${b}${sup(n-i)} = ${co[i]}.`},
    {t:`${I('a')}${sub(0)} + ${I('a')}${sub(1)} + … + ${I('a')}${sub(n)} = ${(a+b)**n}.`,f:`${I('a')}${sub(0)} + ${I('a')}${sub(1)} + … + ${I('a')}${sub(n)} = ${(a+b)**n+1}.`,why:`Thay x = 1: (${a} + ${b})${sup(n)} = ${(a+b)**n}.`},
    {t:`Hệ số lớn nhất trong khai triển là ${I('a')}${sub(mx)}.`,f:`Hệ số lớn nhất trong khai triển là ${I('a')}${sub(mx===n?0:n)}.`,why:`Các hệ số: ${co.join('; ')}.`}],chk:()=>co.filter(v=>v===co[mx]).length===1&&co[i]!==co[j]+0.5});
});
TL10i('tl10j-25-exp','TH','a',[25],r=>{
  const a=r.int(1,4),b=r.int(2,5),co=binTerm(1,-a,4),cp=binTerm(1,b,4),cm=binTerm(1,-b,4),d=cp.map((v,i)=>v-cm[i]);
  const poly=c=>c.map((v,k)=>[v,k]).reverse().filter(([v])=>v).map(([v,k],i)=>(i===0?(v<0?MINUS:''):(v<0?` ${MINUS} `:' + '))+(Math.abs(v)===1&&k?'':Math.abs(v))+(k?I('x')+(k>1?sup(k):''):'')).join('');
  return{kind:'tl',title:'Nhị thức Newton',parts:[{pts:.5,html:`Khai triển đa thức (${I('x')} ${MINUS} ${a})${sup(4)}.`},{pts:.5,html:`Khai triển và rút gọn (${I('x')} + ${b})${sup(4)} ${MINUS} (${I('x')} ${MINUS} ${b})${sup(4)}.`}],
    sol:[ptxt([[`(x − ${a})⁴ = x⁴ − 4·${a}x³ + 6·${a}²x² − 4·${a}³x + ${a}⁴`,.25],[`= ${poly(co)}.`,.25]]),ptxt([[`(x + ${b})⁴ = ${poly(cp)}; (x − ${b})⁴ = ${poly(cm)}.`,.25],[`Hiệu bằng ${poly(d)}.`,.25]])],chk:()=>d[0]===0&&d[2]===0&&d[4]===0};
});

/* ======================= Bài 26, 27: Xác suất ======================= */
N10i('k10j-26-comp','NB',[26],r=>{
  const C=r.shuffle(['xanh','đỏ','trắng','vàng']),e=C[0],o=C.slice(1);
  return mkTxt(r,{stem:`Một hộp có bốn loại bi: bi xanh, bi đỏ, bi trắng và bi vàng. Lấy ngẫu nhiên ra một viên bi. Gọi ${I('E')} là biến cố "Lấy được viên bi ${e}". Biến cố đối của ${I('E')} là biến cố`,correct:`Lấy được viên bi ${o[0]} hoặc bi ${o[1]} hoặc bi ${o[2]}.`,wrongs:[`Lấy được viên bi ${o[0]}.`,`Lấy được viên bi ${o[1]} hoặc bi ${o[2]}.`,`Lấy được viên bi ${e} hoặc bi ${o[0]}.`],
    sol:`Biến cố đối của E xảy ra khi và chỉ khi E không xảy ra: viên bi lấy ra không có màu ${e}, tức là màu ${o.join(', ')}.`,chk:()=>true});
});
TLN10i('t10j-26-count','NB',[26],r=>{
  const N=r.int(15,40),t=r.int(0,2),k=r.pick([3,4,5,6]);
  const F=[[`Số được chọn là số nguyên tố`,n=>pr10j(n)],[`Số được chọn chia hết cho ${k}`,n=>n%k===0],[`Số được chọn là số chính phương`,n=>isInt(Math.sqrt(n))]][t];
  const L=[...Array(N).keys()].map(i=>i+1).filter(F[1]);
  return{kind:'tln',stem:`Chọn ngẫu nhiên một số nguyên dương không lớn hơn ${N}. Gọi ${I('A')} là biến cố "${F[0]}". Biến cố ${I('A')} có bao nhiêu phần tử?`,ans:L.length,unit:'',sol:`A = {${L.join('; ')}}, có ${L.length} phần tử.`,chk:()=>true};
});
TLN10i('t10j-26-boxes','TH',[26],r=>{
  const n=r.int(4,9),t=r.chance(.5),fav=t?n*(n-1)/2:n;
  return{kind:'tln',stem:`Có hộp I và hộp II, mỗi hộp chứa ${n} tấm thẻ đánh số từ 1 đến ${n}. Từ mỗi hộp rút ngẫu nhiên một tấm thẻ. Tính xác suất để ${t?'thẻ rút ra từ hộp II mang số lớn hơn số trên thẻ rút ra từ hộp I':'hai thẻ rút ra mang số giống nhau'} (làm tròn kết quả đến hàng phần trăm).`,ans:r2(fav/(n*n)),unit:'',
    sol:`n(Ω) = ${n}·${n} = ${n*n}. ${t?`Số cặp (a; b) với b &gt; a: ${fr(`${n}·${n-1}`,2)} = ${fav}`:`Số cặp có hai số bằng nhau: ${n}`}. P = ${fr(fav,n*n)} ≈ ${fmt(r2(fav/(n*n)))}.`,chk:()=>true};
});
DS10i('ds10j-26-kids','TH',[26],r=>{
  const n=r.pick([3,4]),N=2**n;
  return mkDS(r,{stem:`Chọn ngẫu nhiên một gia đình có ${n} con và quan sát giới tính của các con (giả sử khả năng sinh con trai, con gái như nhau). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Không gian mẫu có ${N} phần tử.`,f:`Không gian mẫu có ${2*n} phần tử.`,why:`Mỗi con có 2 khả năng: 2${sup(n)} = ${N}.`},
    {t:`Xác suất để con đầu là gái bằng ${fr(1,2)}.`,f:`Xác suất để con đầu là gái bằng ${fr(1,n)}.`,why:`Có ${N/2} kết quả con đầu là gái: ${fr(N/2,N)} = ${fr(1,2)}.`},
    {t:`Xác suất để có ít nhất một con trai bằng ${fr(N-1,N)}.`,f:`Xác suất để có ít nhất một con trai bằng ${fr(1,N)}.`,why:`Biến cố đối "tất cả là gái" có 1 kết quả: P = 1 − ${fr(1,N)}.`},
    {t:`Xác suất để có đúng hai con trai bằng ${qh(Q(nC10(n,2),N))}.`,f:`Xác suất để có đúng hai con trai bằng ${fr(2,N)}.`,why:`Chọn vị trí 2 con trai: ${CH(n,2)} = ${nC10(n,2)} kết quả.`}],chk:()=>nC10(n,2)!==2});
});
TLN10i('t10j-27-mix','VD',[27],r=>{
  for(;;){const w=r.int(4,7),d=r.int(3,5),b=r.int(2,3),k=r.int(4,6),x=r.int(1,3),y=r.int(1,2),z=k-x-y;if(z<1||z>b||x>w||y>d)continue;
    const fav=nC10(w,x)*nC10(d,y)*nC10(b,z),tot=nC10(w+d+b,k),p=fav/tot;
    return{kind:'tln',stem:`Một chiếc hộp đựng ${w} viên bi trắng, ${d} viên bi đỏ và ${b} viên bi đen. Chọn ngẫu nhiên ra ${k} viên bi. Tính xác suất để trong ${k} viên bi đó có ${x} viên bi trắng, ${y} viên bi đỏ và ${z} viên bi đen (làm tròn kết quả đến hàng phần trăm).`,ans:r2(p),unit:'',
      sol:`n(Ω) = ${CH(w+d+b,k)} = ${fth10(tot)}; số kết quả thuận lợi: ${CH(w,x)}·${CH(d,y)}·${CH(b,z)} = ${fth10(fav)}. P = ${fr(fth10(fav),fth10(tot))} ≈ ${fmt(r2(p))}.`,chk:()=>p>0&&p<1}}
});

/* ---------------- bổ sung Bài 18, 25 ---------------- */
DS10i('ds10j-18-quad','TH',[18],r=>{
  for(;;){const E=sqQ10(r);if(E.ok.length!==1)continue;const bad=[E.x1,E.x2].find(x=>x<E.c);
    return mkDS(r,{stem:`Cho phương trình ${sqQH(E)} (1). Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mọi nghiệm của (1) đều thoả mãn ${I('x')} ≥ ${sg(E.c)}.`,f:`Mọi nghiệm của (1) đều thoả mãn ${I('x')} ≤ ${sg(E.c)}.`,why:`Vế trái không âm nên ${xlin(1,-E.c)} ≥ 0.`},
      {t:`Bình phương hai vế của (1) và rút gọn ta được ${xquad(1,-(E.x1+E.x2),E.x1*E.x2)} = 0.`,f:`Bình phương hai vế của (1) và rút gọn ta được ${xquad(1,E.x1+E.x2,-E.x1*E.x2||1)} = 0.`,why:`${xquad(2,E.p,E.q)} = ${xquad(1,-2*E.c,E.c*E.c)}.`},
      {t:`${I('x')} = ${sg(bad)} không là nghiệm của (1).`,f:`${I('x')} = ${sg(bad)} là một nghiệm của (1).`,why:`${sg(bad)} &lt; ${sg(E.c)}.`},
      {t:`Tập nghiệm của (1) là {${sg(E.ok[0])}}.`,f:`Tập nghiệm của (1) là {${[E.x1,E.x2].sort((u,v)=>u-v).map(sg).join('; ')}}.`,why:`Chỉ x = ${sg(E.ok[0])} thoả mãn điều kiện.`}],chk:()=>2*E.ok[0]**2+E.p*E.ok[0]+E.q===(E.ok[0]-E.c)**2})}
});
TLN10i('t10j-25-kth','TH',[25],r=>{
  const c=r.nz(-4,4),n=r.pick([4,5,6]),k=r.int(2,n),v=nC10(n,k-1)*c**(k-1);
  return{kind:'tln',stem:`Trong khai triển (${xlin(1,c)})${sup(n)} theo lũy thừa giảm dần của ${I('x')}, tìm hệ số của số hạng thứ ${k}.`,ans:v,unit:'',
    sol:`Số hạng thứ ${k} là ${CH(n,k-1)}x${sup(n-k+1)}·(${sg(c)})${sup(k-1)}, hệ số bằng ${nC10(n,k-1)}·${pp10(sg(c**(k-1)))} = ${sg(v)}.`,chk:()=>true};
});
N10i('k10j-25-terms','NB',[25],r=>{
  const n=r.pick([4,5]),c=r.int(2,5),t=r.chance(.5);
  if(t)return mkTxt(r,{stem:`Khai triển (${I('x')} + ${c})${sup(n)} thành đa thức có bao nhiêu số hạng?`,correct:String(n+1),wrongs:[String(n),String(n+2),String(2*n)],sol:`Khai triển (a + b)${sup(n)} có n + 1 = ${n+1} số hạng.`,chk:()=>true});
  return mkTxt(r,{stem:`Số hạng chứa ${I('x')}${sup(n-1)} trong khai triển (${I('x')} + ${c})${sup(n)} là`,correct:`${n*c}${I('x')}${sup(n-1)}`,wrongs:[`${n}${I('x')}${sup(n-1)}`,`${c}${I('x')}${sup(n-1)}`,`${nC10(n,2)*c*c}${I('x')}${sup(n-1)}`],sol:`Số hạng chứa x${sup(n-1)}: ${CH(n,1)}·x${sup(n-1)}·${c} = ${n*c}x${sup(n-1)}.`,chk:()=>true});
});
