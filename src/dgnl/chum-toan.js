/* Chùm câu hỏi Toán (ba câu chung một ngữ liệu) cho HSA, V-ACT. */
const {CHUM,f,fx,tron,i_,ps,mu,duoi,M,MS,N,D,S,K,bang}=require('./nen.js');
const V=(...a)=>`(${a.map(x=>f(x)).join('; ')})`;

CHUM('toan','mu','Hai quần thể chim','toan-11/21',r=>{
  const A=r.pick([1200,1500,2000]),a=r.pick([6,8]),B=r.pick([6000,8000]),b=r.pick([4,5]),n=r.pick([5,10]),PA=t=>A*(1+a/100)**t,PB=t=>B*(1-b/100)**t;
  let t2=0;while(PA(t2)<2*A)t2++;let g=0;while(PA(g)<=PB(g))g++;const kA=f(1+a/100),kB=f(1-b/100);
  return{nl:`<p>Theo mô hình của một khu bảo tồn, số cá thể loài A sau ${i_('t')} năm kể từ đầu năm 2026 là ${i_('A')}(${i_('t')}) = ${f(A)}·${kA}${'<sup><i>t</i></sup>'}, số cá thể loài B là ${i_('B')}(${i_('t')}) = ${f(B)}·${kB}${'<sup><i>t</i></sup>'}.</p>`,
  q:[
    MS(r,`Sau ${n} năm, số cá thể loài A gần nhất với`,Math.round(PA(n)),[Math.round(A*(1+a*n/100)),Math.round(PA(n+2)),Math.round(PA(n-2)),Math.round(PB(n))],`${f(A)}·${kA}<sup>${n}</sup> ≈ ${f(PA(n),0)}.`,{k:0}),
    S('Sau ít nhất bao nhiêu năm (số nguyên) thì số cá thể loài A gấp đôi ban đầu?',t2,`${kA}<sup>t</sup> ≥ 2 ⇔ t ≥ ln 2/ln ${kA} ≈ ${f(Math.log(2)/Math.log(1+a/100))}, nên t = ${t2}.`),
    MS(r,'Số cá thể loài A vượt số cá thể loài B lần đầu vào đầu năm nào?',2026+g,[2026+g-3,2026+g+4,2026+g+8],`${f(A)}·${kA}<sup>t</sup> > ${f(B)}·${kB}<sup>t</sup> ⇔ (${kA}/${kB})<sup>t</sup> > ${f(B/A)} ⇔ t > ln ${f(B/A)}/ln(${kA}/${kB}) ≈ ${f(Math.log(B/A)/Math.log((1+a/100)/(1-b/100)))}. Vậy t = ${g}, đầu năm ${2026+g}.`,{k:0}),
    M(r,'Mỗi năm số cá thể loài B thay đổi như thế nào?',`Giảm ${b}% so với đầu năm đó.`,[`Giảm ${b} cá thể.`,`Giảm ${100-b}% so với đầu năm đó.`,`Giảm ${f(B*b/100)} cá thể.`],`B(t + 1)/B(t) = ${kB} nên mỗi năm còn ${100-b}%, tức giảm ${b}%. Số cá thể giảm mỗi năm không cố định.`)]}});

CHUM('toan','bacba','Hàm số bậc ba chứa tham số','toan-12/1',r=>{
  const a=r.pick([1,2]),k=3*a*a,x=i_('x'),m=i_('m'),T=r.pick([10,15,20]);
  return{nl:`<p>Cho hàm số ${i_('y')} = ${mu(x,3)} − ${k}${x} + ${m}, với ${m} là tham số thực.</p>`,
  q:[
    M(r,'Hàm số nghịch biến trên khoảng nào?',V(-a,a),[V(-a*3,-a),V(a,a*3),`(0; +∞)`],`y′ = 3x² − ${k} = 3(x² − ${a*a}) < 0 ⇔ −${a} < x < ${a}.`),
    MS(r,`Giá trị lớn nhất của hàm số trên đoạn [0; ${2*a}] bằng ${T}. Giá trị của ${m} là`,T-2*a**3,[T+2*a**3,T,T-4*a**3],`y(0) = m, y(${a}) = m − ${2*a**3}, y(${2*a}) = m + ${2*a**3}. Giá trị lớn nhất là m + ${2*a**3} = ${T} nên m = ${f(T-2*a**3)}.`),
    S(`Có bao nhiêu số nguyên ${m} để phương trình ${mu(x,3)} − ${k}${x} + ${m} = 0 có ba nghiệm thực phân biệt?`,4*a**3-1,`Giá trị cực đại m + ${2*a**3}, cực tiểu m − ${2*a**3}. Ba nghiệm phân biệt khi m − ${2*a**3} < 0 < m + ${2*a**3} ⇔ −${2*a**3} < m < ${2*a**3}: có ${4*a**3-1} số nguyên.`),
    MS(r,'Khoảng cách giữa hai điểm cực trị của đồ thị hàm số là',Math.hypot(2*a,4*a**3),[2*a,4*a**3,Math.hypot(a,2*a**3)],`Hai điểm cực trị (−${a}; m + ${2*a**3}) và (${a}; m − ${2*a**3}). Khoảng cách √(${2*a}² + ${4*a**3}²) ≈ ${f(Math.hypot(2*a,4*a**3))}.`)]}});

CHUM('toan','qhtt','Lập kế hoạch sản xuất','toan-10/4',r=>{
  /* x bánh loại A, y bánh loại B (chục hộp): bột a1x + b1y ≤ c1, đường a2x + b2y ≤ c2; lãi pA, pB */
  const [a1,b1,c1,a2,b2,c2,pA,pB]=r.pick([[2,1,10,1,2,8,5,4],[3,2,24,1,2,16,6,5],[2,3,24,2,1,16,4,5],[1,2,14,3,2,18,5,6]]),d=a1*b2-a2*b1,X=(c1*b2-c2*b1)/d,Y=(a1*c2-a2*c1)/d,ok=(x,y)=>a1*x+b1*y<=c1+1e-9&&a2*x+b2*y<=c2+1e-9;
  const D_=[[0,0],[Math.min(c1/a1,c2/a2),0],[0,Math.min(c1/b1,c2/b2)],[X,Y]].filter(p=>ok(...p)),L=p=>pA*p[0]+pB*p[1],max=Math.max(...D_.map(L)),tt=D_.find(p=>L(p)===max),x=i_('x'),y=i_('y'),he=(u,v)=>(u===1?'':u)+x+' + '+(v===1?'':v)+y;
  return{nl:`<p>Một xưởng làm hai loại bánh. Nguyên liệu dự trữ và lượng dùng cho mỗi chục hộp như bảng. Mỗi chục hộp bánh A lãi ${pA} trăm nghìn đồng, mỗi chục hộp bánh B lãi ${pB} trăm nghìn đồng. Gọi ${x}, ${y} lần lượt là số chục hộp bánh A, bánh B.</p>`+bang(['Nguyên liệu','1 chục hộp A','1 chục hộp B','Dự trữ'],[['Bột (kg)',a1,b1,c1],['Đường (kg)',a2,b2,c2]]),
  q:[
    M(r,`Ngoài ${x} ≥ 0, ${y} ≥ 0, hệ điều kiện của ${x}, ${y} còn có`,`${he(a1,b1)} ≤ ${c1} và ${he(a2,b2)} ≤ ${c2}.`,[`${he(a1,b1)} ≥ ${c1} và ${he(a2,b2)} ≥ ${c2}.`,...(a1===b2&&b1===a2?[`${he(b1,a1)} ≤ ${c1} và ${he(b2,a2)} ≤ ${c2}.`]:[`${he(a1,a2)} ≤ ${c1} và ${he(b1,b2)} ≤ ${c2}.`]),`${he(a1,b1)} ≤ ${c2} và ${he(a2,b2)} ≤ ${c1}.`],'Lượng bột và đường dùng không vượt quá lượng dự trữ.'),
    MS(r,'Tiền lãi lớn nhất xưởng có thể thu được là (đơn vị: trăm nghìn đồng)',max,[...D_.filter(p=>L(p)!==max&&L(p)>0).map(L),max+pA,max-1],`Miền nghiệm có các đỉnh ${D_.map(p=>V(...p)).join(', ')}. Tính lãi ${pA}x + ${pB}y tại từng đỉnh được ${D_.map(p=>f(L(p))).join('; ')}. Lớn nhất là ${f(max)}.`,{k:1}),
    S('Để lãi lớn nhất, xưởng cần làm bao nhiêu chục hộp bánh B?',tt[1],`Lãi lớn nhất tại đỉnh ${V(...tt)} của miền nghiệm nên y = ${f(tt[1])}.`),
    MS(r,'Nếu xưởng chỉ làm bánh A thì làm được nhiều nhất bao nhiêu chục hộp?',Math.min(c1/a1,c2/a2),[Math.max(c1/a1,c2/a2),c1/b1,c2/b2,Math.min(c1/a1,c2/a2)+1],`x ≤ ${f(c1/a1)} và x ≤ ${f(c2/a2)} nên nhiều nhất ${f(Math.min(c1/a1,c2/a2))}.`,{k:1})]}});

CHUM('toan','luong','So sánh hai mức lương','toan-11/7',r=>{
  const a=r.pick([120,132]),d=r.pick([12,15]),b=r.pick([100,108]),k=r.pick([15,20]),A=n=>a+(n-1)*d,B=n=>b*(1+k/100)**(n-1),SA=5*a+10*d,SB=b*((1+k/100)**5-1)/(k/100);let g=1;while(B(g)<=A(g))g++;
  return{nl:`<p>Một người được mời làm việc ở hai công ty. Công ty A trả ${a} triệu đồng cho năm đầu, mỗi năm sau tăng thêm ${d} triệu đồng so với năm trước. Công ty B trả ${b} triệu đồng cho năm đầu, mỗi năm sau tăng ${k}% so với năm trước.</p>`,
  q:[
    MS(r,'Lương năm thứ 5 ở công ty A là',A(5),[A(5)+d,A(4),5*a],`Cấp số cộng: ${a} + 4·${d} = ${A(5)} triệu đồng.`,{dv:'triệu đồng',k:0}),
    MS(r,'Tổng lương 5 năm đầu ở công ty B gần nhất với',Math.round(SB),[5*b,Math.round(B(5)*5),Math.round(SB*.9),Math.round(5*b*(1+k/100))],`Cấp số nhân: S₅ = ${b}·(${f(1+k/100)}<sup>5</sup> − 1)/${f(k/100)} ≈ ${f(SB,0)} triệu đồng.`,{dv:'triệu đồng',k:0}),
    S('Từ năm thứ mấy thì lương năm ở công ty B cao hơn ở công ty A?',g,`Năm ${g-1}: A ${f(A(g-1))}, B ${f(B(g-1),1)}. Năm ${g}: A ${f(A(g))}, B ${f(B(g),1)} (triệu đồng). Vậy từ năm thứ ${g}.`),
    MS(r,'Tổng lương 5 năm đầu ở công ty A là',SA,[5*A(5),SA+5*d,SA-5*d],`S₅ = 5·(${a} + ${A(5)})/2 = ${SA} triệu đồng.`,{dv:'triệu đồng',k:0})]}});

CHUM('toan','xacsuat','Hai dây chuyền sản xuất','toan-12/19',r=>{
  const [p,a,b]=r.pick([[60,2,4],[70,1,3],[40,3,2],[75,2,6]]),q=100-p,t=(p*a+q*b)/100,bay=p*a/(p*a+q*b),hai=(1-t/100)**2;
  return{nl:`<p>Một nhà máy có hai dây chuyền. Dây chuyền I làm ${p}% số sản phẩm với tỉ lệ lỗi ${a}%; dây chuyền II làm số còn lại với tỉ lệ lỗi ${b}%. Lấy ngẫu nhiên một sản phẩm của nhà máy.</p>`,
  q:[
    MS(r,'Xác suất lấy được sản phẩm lỗi là',t/100,[(a+b)/200,p*a/1e4,(a+b)/100],`P = ${f(p/100)}·${f(a/100)} + ${f(q/100)}·${f(b/100)} = ${f(t/100,4)}.`,{k:4}),
    MS(r,'Biết sản phẩm lấy ra bị lỗi, xác suất nó do dây chuyền I làm gần nhất với',bay,[1-bay,p/100,a/(a+b)],`P = ${f(p/100)}·${f(a/100)}/${f(t/100,4)} ≈ ${f(bay,3)}.`,{k:3}),
    MS(r,'Lấy ngẫu nhiên một sản phẩm của dây chuyền I và một sản phẩm của dây chuyền II. Xác suất cả hai đều không lỗi gần nhất với',(1-a/100)*(1-b/100),[1-(a+b)/50,hai-.04,1-a*b/1e4],`(1 − ${f(a/100)})(1 − ${f(b/100)}) ≈ ${f((1-a/100)*(1-b/100),4)}.`,{k:4}),
    S('Trong 10 000 sản phẩm của nhà máy, dự kiến có bao nhiêu sản phẩm lỗi?',t*100,`10 000·${f(t/100,4)} = ${f(t*100)}.`)]}});

CHUM('toan','tragop','Vay tiền trả góp','toan-11/21',r=>{
  const A=r.pick([200,300,500]),s=r.pick([.8,1]),n=r.pick([24,36]),q=1+s/100,x=A*q**n*(s/100)/(q**n-1),y=Math.ceil(x);
  const sau=(t,m)=>A*q**t-m*(q**t-1)/(s/100);
  return{nl:`<p>Chị Hà vay ngân hàng ${A} triệu đồng với lãi suất ${f(s)}% mỗi tháng tính trên số tiền còn nợ. Cuối mỗi tháng kể từ khi vay, chị trả cùng một số tiền ${i_('m')} (triệu đồng) và trả hết nợ sau đúng ${n} tháng.</p>`,
  q:[
    MS(r,'Nếu chưa trả đồng nào, số tiền chị nợ vào cuối tháng đầu tiên là',A*q,[A+s,A*(1+s/10),A*q*q],`${A}·${f(q,3)} = ${f(A*q)} triệu đồng.`,{dv:'triệu đồng'}),
    M(r,`Số tiền còn nợ sau khi trả lần thứ hai là (triệu đồng)`,`${A}·${f(q,3)}² − ${i_('m')}·${f(q,3)} − ${i_('m')}.`,[`${A}·${f(q,3)}² − 2${i_('m')}.`,`${A}·${f(q,3)}² − ${i_('m')}·${f(q,3)}².`,`(${A} − 2${i_('m')})·${f(q,3)}².`],`Sau tháng 1: ${A}·${f(q,3)} − m. Sau tháng 2: (${A}·${f(q,3)} − m)·${f(q,3)} − m.`),
    MS(r,`Mỗi tháng chị Hà phải trả khoảng`,x,[A/n,A*q**n/n,x*1.15],`m = ${A}·${f(q,3)}<sup>${n}</sup>·${f(s/100,3)}/(${f(q,3)}<sup>${n}</sup> − 1) ≈ ${f(x)} triệu đồng.`,{dv:'triệu đồng'}),
    S('Tổng số tiền lãi chị Hà phải trả là bao nhiêu triệu đồng (làm tròn đến hàng đơn vị)?',Math.round(x*n-A),`Tổng tiền trả ≈ ${f(x,4)}·${n} ≈ ${f(x*n,1)}; tiền lãi ≈ ${f(x*n,1)} − ${A} ≈ ${f(x*n-A,0)} triệu đồng.`)]}});

CHUM('toan','chop','Hình chóp có cạnh bên vuông góc với đáy','toan-11/26',r=>{
  const [a,h]=r.pick([[3,4],[6,8],[8,6],[4,3]]),s=Math.hypot(a,h),d=a*h/s,dd=1/Math.sqrt(1/h**2+2/a**2);
  return{nl:`<p>Cho hình chóp ${i_('S.ABCD')} có đáy ${i_('ABCD')} là hình vuông cạnh ${a}, cạnh bên ${i_('SA')} vuông góc với mặt đáy và ${i_('SA')} = ${h}.</p>`,
  q:[
    MS(r,`Thể tích khối chóp ${i_('S.ABCD')} bằng`,a*a*h/3,[a*a*h,a*a*h/2,a*a*h/6],`V = (1/3)·${a}²·${h} = ${f(a*a*h/3)}.`),
    MS(r,`Khoảng cách từ ${i_('A')} đến mặt phẳng (${i_('SBC')}) bằng`,d,[s,h*.9,dd],`Kẻ AH ⊥ SB. Vì BC ⊥ (SAB) nên AH ⊥ (SBC). AH = SA·AB/SB = ${h}·${a}/${f(s)} = ${f(d)}.`),
    MS(r,`Diện tích xung quanh của hình chóp bằng`,a*h+a*s,[2*a*h,2*a*s,a*h+a*s+a*a],`Tam giác SAB, SAD vuông tại A: mỗi tam giác ${f(a*h/2)}. SBC vuông tại B, SCD vuông tại D: mỗi tam giác ${a}·${f(s)}/2 = ${f(a*s/2)}. Tổng ${f(a*h+a*s)}.`),
    S(`Gọi φ là góc giữa hai mặt phẳng (${i_('SBC')}) và (${i_('ABCD')}). Giá trị cos φ bằng bao nhiêu?`,a/s,`BC ⊥ (SAB) nên φ là góc SBA. cos φ = AB/SB = ${a}/${f(s)} = ${f(a/s)}.`),
    MS(r,`Khoảng cách từ ${i_('A')} đến mặt phẳng (${i_('SBD')}) gần nhất với`,dd,[d,a/Math.SQRT2,dd*1.3],`1/d² = 1/SA² + 1/AB² + 1/AD² = 1/${h**2} + 2/${a**2} nên d ≈ ${f(dd)}.`)]}});

CHUM('toan','oxyz','Máy bay không người lái','toan-12/15',r=>{
  const v=r.pick([[3,4,0],[4,3,0],[6,8,0]]),t0=r.pick([3,4,5]),h=r.pick([12,5]),p=r.pick([1,2]),H=[-v[1]*p,v[0]*p,h],A=H.map((x,i)=>x-v[i]*t0),sp=Math.hypot(...v),mi=Math.hypot(...H),T=2,P=A.map((x,i)=>x+v[i]*T);
  return{nl:`<p>Chọn hệ trục ${i_('Oxyz')} với gốc ${i_('O')} là trạm điều khiển, mặt phẳng (${i_('Oxy')}) là mặt đất, đơn vị trên mỗi trục là 10 m. Một máy bay không người lái bay thẳng đều từ điểm ${i_('A')}${V(...A)} với vectơ vận tốc <span class="vc"><i>v</i></span> = ${V(...v)} (đơn vị trên trục trong mỗi giây).</p>`,
  q:[
    M(r,`Sau ${T} giây, máy bay ở điểm có toạ độ`,V(...P),[V(...A.map((x,i)=>x-v[i]*T)),V(...A.map((x,i)=>x+v[i])),V(...v.map(x=>x*T))],`${V(...A)} + ${T}·${V(...v)} = ${V(...P)}.`),
    MS(r,'Tốc độ của máy bay là',sp*10,[sp,(v[0]+v[1])*10,sp*100],`|v| = √(${v[0]}² + ${v[1]}²) = ${sp} đơn vị mỗi giây, tức ${sp*10} m/s.`,{dv:'m/s',k:0}),
    S('Sau bao nhiêu giây thì máy bay gần trạm điều khiển nhất?',t0,`M(t) = A + t·v. OM nhỏ nhất khi OM ⊥ v: ${v.map((x,i)=>`${x}·(${f(A[i])} + ${x}t)`).slice(0,2).join(' + ')} = 0 ⇔ t = ${t0}.`),
    MS(r,'Khoảng cách nhỏ nhất từ máy bay đến trạm điều khiển gần nhất với',mi*10,[h*10,Math.hypot(...A)*10,mi*10+30],`Tại t = ${t0}, M${V(...H)}, OM = √(${H.map(x=>x*x).join(' + ')}) ≈ ${f(mi)} đơn vị, tức khoảng ${f(mi*10,0)} m.`,{dv:'m',k:0})]}});
