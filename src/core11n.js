/* ================================================================
   LỚP 11 – bổ sung dạng câu theo đề kiểm tra thật của các trường (02/12/2026)
   Đối chiếu: đề học kì I Toán 11 năm học 2025–2026 Trường THCS & THPT Lương Thế Vinh (Hà Nội);
   đề giữa học kì I 2024–2025 Trường THPT Hiệp Hoà số 2 (Bắc Giang), Trường THPT Nguyễn Trân (Bình Định);
   đề giữa học kì II, đáp án cuối học kì II 2025–2026 Trường THPT số 1 Ngô Gia Tự (Đắk Lắk);
   đề tham khảo cuối học kì II Trường THPT Trương Vĩnh Ký (Bến Tre); bộ đề tập huấn giữa học kì II Sở GDĐT Lâm Đồng.
   Chỉ lấy dạng toán, số liệu đều sinh ngẫu nhiên.
   ================================================================ */
const mk11n=kind=>(id,ch,lv,les,gen,sec,role)=>reg(kind,id,ch,lv,gen,{g:11,hk:ch<=5?1:2,les,sec,role});
const N11n=mk11n('nlc'),DS11n=mk11n('ds'),TLN11n=mk11n('tln'),TL11n=mk11n('tl');
const cmb11=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return Math.round(v)};
const X11=I('x');
/* k·(p/q)π, ví dụ kπ/2, k2π/3 */
const kpi11=q=>{const [n,d]=Q(q[0],q[1]),top=`${K}${n===1?'':n}π`;return d===1?top:fr(top,d)};
/* kx với k = 1 viết là x */
const kx11=k=>k===1?X11:k+X11;
/* x^k (k = 0: không viết, k = 1: x) */
const xp11=k=>k===0?'':k===1?X11:X11+sup(k);
/* đường thẳng y = kx + m với k, m hữu tỉ */
const line11=(k,m)=>{const Y=I('y');let s=`${Y} = `;
  if(k[0]===0)return s+qh(m);
  s+=(k[0]===k[1]?'':(k[0]===-k[1]?MINUS:qh(k)))+X11;
  if(m[0])s+=` ${m[0]<0?MINUS:'+'} ${qh(Q(Math.abs(m[0]),m[1]))}`;return s};

/* ===================== Bài 2: Công thức lượng giác ===================== */
N11n('k11y-2-sumprod',1,'TH',[2],r=>{
  const t=r.int(0,4);
  if(t===0)return mkTxt(r,{stem:`Rút gọn biểu thức ${I('P')} = sin(${I('α')} + ${fr('π',4)}) ${MINUS} sin(${I('α')} ${MINUS} ${fr('π',4)}), ta được`,correct:`${I('P')} = ${rt(2)} cos ${I('α')}`,
    wrongs:[`${I('P')} = ${rt(2)} sin ${I('α')}`,`${I('P')} = 2 cos ${I('α')}`,`${I('P')} = ${MINUS}${rt(2)} cos ${I('α')}`],
    sol:`Dùng sin a − sin b = 2cos${fr('a + b',2)}sin${fr('a − b',2)}: P = 2cos α · sin${fr('π',4)} = 2 cos α · ${fr(rt(2),2)} = ${rt(2)} cos α.`,chk:()=>{const a=0.7;return near(Math.sin(a+Math.PI/4)-Math.sin(a-Math.PI/4),Math.SQRT2*Math.cos(a))}});
  if(t===1)return mkTxt(r,{stem:`Rút gọn biểu thức ${I('P')} = cos(${I('α')} + ${fr('π',3)}) + cos(${I('α')} ${MINUS} ${fr('π',3)}), ta được`,correct:`${I('P')} = cos ${I('α')}`,
    wrongs:[`${I('P')} = 2 cos ${I('α')}`,`${I('P')} = ${rt(3)} cos ${I('α')}`,`${I('P')} = ${MINUS}${rt(3)} sin ${I('α')}`],
    sol:`Dùng cos a + cos b = 2cos${fr('a + b',2)}cos${fr('a − b',2)}: P = 2cos α · cos${fr('π',3)} = 2 cos α · ${fr(1,2)} = cos α.`,chk:()=>{const a=0.7;return near(Math.cos(a+Math.PI/3)+Math.cos(a-Math.PI/3),Math.cos(a))}});
  /* tổng/hiệu thành tích rồi chia: (cos(a+b)x + cos(a−b)x)/cos ax = 2cos bx, ... */
  for(;;){const a=r.int(2,4),b=r.int(1,a-1),v=r.int(0,3);
    const A=kx11(a+b),B=kx11(a-b),ax=kx11(a),bx=kx11(b);
    const C=[[`cos ${A} + cos ${B}`,`cos ${ax}`,'cos','cos a + cos b = 2cos'+fr('a + b',2)+'cos'+fr('a − b',2),x=>(Math.cos((a+b)*x)+Math.cos((a-b)*x))/Math.cos(a*x),x=>2*Math.cos(b*x)],
      [`sin ${A} + sin ${B}`,`sin ${ax}`,'cos','sin a + sin b = 2sin'+fr('a + b',2)+'cos'+fr('a − b',2),x=>(Math.sin((a+b)*x)+Math.sin((a-b)*x))/Math.sin(a*x),x=>2*Math.cos(b*x)],
      [`sin ${A} ${MINUS} sin ${B}`,`cos ${ax}`,'sin','sin a − sin b = 2cos'+fr('a + b',2)+'sin'+fr('a − b',2),x=>(Math.sin((a+b)*x)-Math.sin((a-b)*x))/Math.cos(a*x),x=>2*Math.sin(b*x)],
      [`cos ${B} ${MINUS} cos ${A}`,`sin ${ax}`,'sin','cos a − cos b = −2sin'+fr('a + b',2)+'sin'+fr('a − b',2),x=>(Math.cos((a-b)*x)-Math.cos((a+b)*x))/Math.sin(a*x),x=>2*Math.sin(b*x)]][v];
    const other=C[2]==='cos'?'sin':'cos',ok=`2 ${C[2]} ${bx}`;
    return mkTxt(r,{stem:`Với các giá trị của ${X11} làm biểu thức có nghĩa, rút gọn ${I('P')} = ${fr(C[0],C[1])}, ta được`,correct:`${I('P')} = ${ok}`,
      wrongs:[`${I('P')} = ${C[2]} ${bx}`,`${I('P')} = 2 ${other} ${bx}`,`${I('P')} = 2 ${C[2]} ${ax}`,`${I('P')} = ${MINUS}2 ${C[2]} ${bx}`],
      sol:`Dùng công thức biến đổi tổng thành tích ${C[3]}: tử số bằng 2 ${C[1]} · ${C[2]} ${bx}. Chia cho ${C[1]} được P = ${ok}.`,
      chk:()=>[0.3,0.55,1.1].every(x=>near(C[4](x),C[5](x),1e-7))})}
});

/* ===================== Bài 4: Phương trình lượng giác cơ bản ===================== */
N11n('k11y-4-same',1,'TH',[4],r=>{
  for(;;){const p=r.int(2,5),q=r.int(1,p-1),fn=r.pick(['sin','cos']);
    const s=Q(2,p-q),u=Q(2,p+q),px=kx11(p),qx=kx11(q);
    const fam1=`${X11} = ${kpi11(s)}`,fam2=fn==='sin'?`${X11} = ${radH(Q(1,p+q))} + ${kpi11(u)}`:`${X11} = ${kpi11(u)}`;
    const half=z=>Q(z[0],z[1]*2);
    const w1=`${X11} = ${kpi11(half(s))} hoặc ${fn==='sin'?`${X11} = ${radH(Q(1,p+q))} + ${kpi11(half(u))}`:`${X11} = ${kpi11(half(u))}`}`;
    const w2=fn==='sin'?`${X11} = ${kpi11(u)} hoặc ${X11} = ${radH(Q(1,p-q))} + ${kpi11(s)}`:`${X11} = ${radH(Q(1,p-q))} + ${kpi11(s)} hoặc ${X11} = ${kpi11(u)}`;
    const w3=fn==='sin'?`${X11} = ${kpi11(s)} hoặc ${X11} = ${MINUS}${radH(Q(1,p+q))} + ${kpi11(u)}`:`${X11} = ${kpi11(s)}`;
    const corr=`${fam1} hoặc ${fam2}`;
    if(new Set([corr,w1,w2,w3]).size<4)continue;if(fn==='cos'&&(p+q)%(p-q)===0)continue;
    const sol=fn==='sin'?`sin ${px} = sin ${qx} ⟺ ${px} = ${qx} + ${K}2π hoặc ${px} = π − ${qx} + ${K}2π ⟺ ${fam1} hoặc ${fam2} (k ∈ ℤ).`
      :`cos ${px} = cos ${qx} ⟺ ${px} = ${qx} + ${K}2π hoặc ${px} = −${qx} + ${K}2π ⟺ ${fam1} hoặc ${fam2} (k ∈ ℤ).`;
    const f=fn==='sin'?Math.sin:Math.cos;
    return mkTxt(r,{stem:`Nghiệm của phương trình ${fn} ${px} = ${fn} ${qx} là (với ${K} ∈ ℤ)`,correct:corr,wrongs:[w1,w2,w3],sol,
      chk:()=>{for(let k=-3;k<=3;k++){const x1=k*qv(s)*Math.PI;if(!near(f(p*x1),f(q*x1),1e-9))return false;const x2=(fn==='sin'?Math.PI/(p+q):0)+k*qv(u)*Math.PI;if(!near(f(p*x2),f(q*x2),1e-9))return false}return true}})}
});
TLN11n('t11y-3-pulse',1,'VD',[3,4],r=>{
  for(;;){const a=r.pick([4,5,7,8]),b=r.pick([3,4,5]),T=r.pick([6,8,10,12]),mode=r.int(0,1);if(gcd(a,b)!==1)continue;
    const P0=r.pick([90,100,110]),A=r.pick([15,20,25]),w=a*Math.PI/b,eps=1e-9;let n=0;
    const arg=fr(`${a}π${I('t')}`,b);
    if(mode===0){for(let k=1;k*b/a<=T+eps;k++)n++;
      return{kind:'tln',stem:`Huyết áp (đơn vị: mmHg) của một người tại thời điểm ${I('t')} giây được mô hình hoá bởi ${I('P')}(${I('t')}) = ${P0} + ${A} sin(${arg}). Trong khoảng thời gian 0 &lt; ${I('t')} ≤ ${T}, có bao nhiêu thời điểm huyết áp của người đó bằng ${P0} mmHg?`,ans:n,unit:'',
        sol:`P(t) = ${P0} ⟺ sin(${arg}) = 0 ⟺ ${arg} = ${K}π ⟺ t = ${fr(`${b}${K}`,a)}. Điều kiện 0 &lt; ${fr(`${b}k`,a)} ≤ ${T} ⟺ 0 < k ≤ ${fmt(Math.round(T*a/b*100)/100)}, k nguyên nên k ∈ {1; …; ${n}}: có ${n} thời điểm.`,
        chk:()=>{let c=0;for(let k=1;k<500;k++){const t=k*Math.PI/w;if(t<=T+eps)c++}return c===n}}}
    for(let k=0;b*(1+4*k)/(2*a)<=T+eps;k++)n++;
    if(n<2)continue;
    return{kind:'tln',stem:`Huyết áp (đơn vị: mmHg) của một người tại thời điểm ${I('t')} giây được mô hình hoá bởi ${I('P')}(${I('t')}) = ${P0} + ${A} sin(${arg}). Trong khoảng thời gian 0 ≤ ${I('t')} ≤ ${T}, có bao nhiêu thời điểm huyết áp đạt giá trị lớn nhất (${P0+A} mmHg)?`,ans:n,unit:'',
      sol:`P(t) = ${P0+A} ⟺ sin(${arg}) = 1 ⟺ ${arg} = ${fr('π',2)} + ${K}2π ⟺ t = ${fr(b,2*a)} + ${((g)=>a/g===1?`${2*b/g}${K}`:fr(`${2*b/g}${K}`,a/g))(gcd(2*b,a))}. Điều kiện 0 ≤ t ≤ ${T} cho k ∈ {0; …; ${n-1}}: có ${n} thời điểm.`,
      chk:()=>{let c=0;for(let k=0;k<500;k++){const t=(Math.PI/2+2*k*Math.PI)/w;if(t<=T+eps)c++}return c===n}}}
});

/* ===================== Chương II: Dãy số, cấp số ===================== */
TLN11n('t11y-5-intterm',2,'VD',[5],r=>{
  for(;;){const a=r.int(1,5),m=r.pick([6,8,10,12,14,15,18,20,24]),s=r.chance(.5)?1:-1,c=a+s*m,U=I('u')+sub(I('n'));
    const ds=[];for(let d=2;d<=m;d++)if(m%d===0)ds.push(d);
    const terms=ds.map(d=>`n = ${d-1}`);
    return{kind:'tln',stem:`Cho dãy số (${U}) với ${U} = ${fr(`${a===1?'':a}${I('n')} ${c<0?MINUS:'+'} ${Math.abs(c)}`,`${I('n')} + 1`)}, ${I('n')} ≥ 1. Dãy số có bao nhiêu số hạng là số nguyên?`,ans:ds.length,unit:'',
      sol:`${U} = ${a} ${s>0?'+':MINUS} ${fr(m,`${I('n')} + 1`)}. ${U} nguyên ⟺ (n + 1) là ước của ${m}, mà n + 1 ≥ 2 nên n + 1 ∈ {${ds.join('; ')}}, tức ${terms.join(', ')}: có ${ds.length} số hạng nguyên.`,
      chk:()=>{let cnt=0;for(let n=1;n<=200;n++){const v=(a*n+c)/(n+1);if(Number.isInteger(v))cnt++}return cnt===ds.length}}}
});
TLN11n('t11y-6-tower',2,'VD',[6],r=>{
  for(;;){const a=r.int(31,61),d=r.pick([2,3,4]),n=Math.floor((a-1)/d)+1,last=a-(n-1)*d,S=n*(a+last)/2;if(last<1||S>9999)continue;
    return{kind:'tln',stem:`Người ta xếp các khối gỗ thành một cái tháp: tầng dưới cùng có ${a} khối, mỗi tầng phía trên ít hơn tầng ngay dưới nó ${d} khối, xếp cho đến khi không xếp thêm được tầng nào nữa. Hỏi cái tháp có tất cả bao nhiêu khối gỗ?`,ans:S,unit:'khối',
      sol:`Số khối mỗi tầng (từ dưới lên) lập thành cấp số cộng u₁ = ${a}, d = −${d}. Tầng cao nhất là số hạng dương cuối cùng: u${sub('n')} = ${a} − ${d}(n − 1) ≥ 1 ⟺ n ≤ ${fmt(Math.round(((a-1)/d+1)*100)/100)}, nên có ${n} tầng, tầng trên cùng có ${last} khối. Tổng: S = ${fr(`${n}(${a} + ${last})`,2)} = ${S} (khối).`,
      chk:()=>{let s=0;for(let x=a;x>0;x-=d)s+=x;return s===S}}}
});
TLN11n('t11y-7-squares',2,'VD',[7],r=>{
  const s=r.pick([4,8,16]),maxN={4:5,8:7,16:9}[s],N=r.int(4,maxN),S=2*s*s*(1-Math.pow(2,-N));
  return{kind:'tln',stem:`Cho hình vuông thứ nhất có cạnh ${s} cm. Nối trung điểm các cạnh của hình vuông thứ nhất được hình vuông thứ hai; nối trung điểm các cạnh của hình vuông thứ hai được hình vuông thứ ba; cứ tiếp tục như vậy. Tính tổng diện tích của ${N} hình vuông đầu tiên (đơn vị: cm²).`,ans:S,unit:'cm²',
    sol:`Cạnh hình vuông sau bằng ${fr(rt(2),2)} cạnh hình vuông trước, nên diện tích bằng ${fr(1,2)} diện tích hình vuông trước. Các diện tích lập thành cấp số nhân u₁ = ${s*s}, q = ${fr(1,2)}. Tổng ${N} số hạng đầu: S = ${s*s}·${fr(`1 − (${fr(1,2)})${sup(N)}`,`1 − ${fr(1,2)}`)} = ${2*s*s}·(1 − ${fr(1,Math.pow(2,N))}) = ${S} (cm²).`,
    chk:()=>{let t=0,A=s*s;for(let i=0;i<N;i++){t+=A;A/=2}return near(t,S)}};
},'csn');
TLN11n('t11y-7-halfplus',2,'VD',[5,7],r=>{
  const n=r.int(4,8),x0=Math.pow(2,n+1)-2,ord=['thứ nhất','thứ hai','thứ ba'];
  return{kind:'tln',stem:`Một người nông dân mang sầu riêng ra chợ bán. Người mua ${ord[0]} mua một nửa số quả và được biếu thêm 1 quả; người mua ${ord[1]} mua một nửa số quả còn lại và được biếu thêm 1 quả; cứ tiếp tục như vậy, đến người mua thứ ${n} thì vừa hết sầu riêng. Hỏi lúc đầu người nông dân có bao nhiêu quả sầu riêng?`,ans:x0,unit:'quả',
    sol:`Gọi u${sub('k')} là số quả còn lại sau người mua thứ k (u₀ là số quả lúc đầu): u${sub('k')} = u${sub('k − 1')} − (${fr(`u${sub('k − 1')}`,2)} + 1) = ${fr(`u${sub('k − 1')}`,2)} − 1, suy ra u${sub('k')} + 2 = ${fr(1,2)}(u${sub('k − 1')} + 2). Dãy (u${sub('k')} + 2) là cấp số nhân công bội ${fr(1,2)}: u${sub(n)} + 2 = (u₀ + 2)·(${fr(1,2)})${sup(n)}. Vì u${sub(n)} = 0 nên u₀ + 2 = 2·2${sup(n)} = ${x0+2}, u₀ = ${x0}.`,
    chk:()=>{let x=x0;for(let i=0;i<n;i++)x=x-(x/2+1);return x===0}};
},'csn');

/* ===================== Bài 9: Tứ phân vị trong bài toán thực tế ===================== */
const CTX11Q=[{lab:'Lượng nước (m³)',a:[0,4,6],h:[4,5,6],who:'hộ gia đình',what:'lượng nước tiêu thụ trong một tháng của',hi:'Công ty cấp nước gửi thông báo nhắc tiết kiệm cho 25% số hộ dùng nhiều nước nhất. Dựa vào tứ phân vị thứ ba, hãy ước lượng lượng nước tối thiểu (m³) của các hộ nhận thông báo',lo:'Công ty cấp nước tặng quà cho 25% số hộ dùng ít nước nhất. Dựa vào tứ phân vị thứ nhất, hãy ước lượng lượng nước tối đa (m³) của các hộ được tặng quà'},
  {lab:'Điểm',a:[10,12,15],h:[3,3,3],who:'thí sinh',what:'tổng điểm ba môn thi của',hi:'Nhà trường lấy 25% số thí sinh có điểm cao nhất. Dựa vào tứ phân vị thứ ba, hãy ước lượng điểm chuẩn',lo:'Nhà trường mở lớp bồi dưỡng cho 25% số thí sinh có điểm thấp nhất. Dựa vào tứ phân vị thứ nhất, hãy ước lượng mức điểm cao nhất của nhóm này'},
  {lab:'Thời gian (phút)',a:[0,10,20],h:[10,15,20],who:'học sinh',what:'thời gian sử dụng mạng xã hội mỗi ngày của',hi:'Nhà trường tư vấn riêng cho 25% số học sinh dùng mạng xã hội nhiều nhất. Dựa vào tứ phân vị thứ ba, hãy ước lượng thời gian tối thiểu (phút) của nhóm học sinh này',lo:'Nhà trường khen 25% số học sinh dùng mạng xã hội ít nhất. Dựa vào tứ phân vị thứ nhất, hãy ước lượng thời gian tối đa (phút) của nhóm học sinh này'}];
TLN11n('t11y-9-quart',3,'VD',[9],r=>{
  for(;;){const C=r.pick(CTX11Q),j=r.int(0,2),a=C.a[j],h=C.h[j],k=5,f=Array.from({length:k},()=>r.int(3,30)),n=f.reduce((s,x)=>s+x,0),top=r.chance(.5);if(n%4)continue;
    const D={k,f,n,h,lo:i=>a+i*h};const pos=top?3*n/4:n/4,{i,before}=cumIdx(D,pos);if(pos===before)continue;const v=quantile(D,pos),ans=r1(v);if(Math.abs(v*10-Math.floor(v*10)-0.5)<1e-6)continue;
    const tb=tableHTML([C.lab,...f.map((_,t)=>`[${D.lo(t)}; ${D.lo(t+1)})`)],[['Số '+C.who,...f]]);
    return{kind:'tln',stem:`Bảng sau cho biết ${C.what} ${n} ${C.who}.<div class="figure">${tb}</div>${top?C.hi:C.lo} (làm tròn kết quả đến hàng phần mười).`,ans,unit:'',
      sol:`n = ${n}; ${top?'Q₃':'Q₁'} là giá trị ở vị trí ${fmt(pos)}, thuộc nhóm [${D.lo(i)}; ${D.lo(i+1)}) (tần số tích luỹ trước nhóm là ${before}). ${top?'Q₃':'Q₁'} = ${D.lo(i)} + ${fr(`${fmt(pos)} − ${before}`,f[i])}·${h} ≈ ${fmt(ans)}.`,
      chk:()=>Math.abs(ans-v)<0.051}}
});

/* ===================== Bài 12: thiết diện hình thoi ===================== */
TLN11n('t11y-4-rhombus',4,'VD',[12],r=>{
  const [p,q]=r.pick([[4,6],[3,6],[6,12],[4,12],[5,20],[2,8],[10,15],[6,9],[3,12],[8,12]]),sw=r.chance(.5),a=sw?q:p,b=sw?p:q,P=4*a*b/(a+b),ans=r1(P);
  const frg=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):fr(n/g,d/g)};   /* phân số tối giản */
  return{kind:'tln',stem:`Cho tứ diện ${I('ABCD')} có ${I('AB')} = ${a} cm, ${I('CD')} = ${b} cm. Mặt phẳng (α) song song với cả ${I('AB')} và ${I('CD')}, cắt tứ diện theo thiết diện là một hình thoi. Tính chu vi của hình thoi đó (đơn vị: cm${Number.isInteger(P*10)?'':', làm tròn đến hàng phần mười'}).`,ans,unit:'cm',
    sol:`Giả sử (α) cắt AC, BC, BD, AD lần lượt tại M, N, P, Q. Vì (α) ∥ AB nên MN ∥ AB, PQ ∥ AB; vì (α) ∥ CD nên MQ ∥ CD, NP ∥ CD, thiết diện MNPQ là hình bình hành. Đặt ${fr('CM','CA')} = t (0 &lt; t &lt; 1): MN = t·AB = ${a}t, MQ = (1 − t)·CD = ${b}(1 − t). Hình thoi ⟺ ${a}t = ${b}(1 − t) ⟺ t = ${frg(b,a+b)}, cạnh hình thoi bằng ${frg(a*b,a+b)} (cm). Chu vi: 4·${frg(a*b,a+b)} = ${frg(4*a*b,a+b)}${near(P,ans,1e-9)?(Number.isInteger(P)?'':' = '+fmt(ans)):' ≈ '+fmt(ans)} (cm).`,
    chk:()=>{const t=b/(a+b);return near(a*t,b*(1-t))&&Math.abs(4*a*t-ans)<0.051}};
});

/* ===================== Bài 16: giới hạn dạng 0/0 chứa căn ===================== */
TLN11n('t11y-5-radlim',5,'TH',[16],r=>{
  for(;;){const R=r.int(1,4),p=r.int(1,6),x0=r.nz(-3,5),q=R*R-p*x0;if(q===0)continue;const v=p/(2*R),ans=r2(v);if(Math.abs(v*100-Math.floor(v*100)-0.5)<1e-6)continue;
    const inner=`${p===1?'':p}${X11} ${q<0?MINUS:'+'} ${Math.abs(q)}`,den=`${X11} ${x0<0?'+':MINUS} ${Math.abs(x0)}`;
    return{kind:'tln',stem:`Tính ${lim(X11,sg(x0))} ${fr(`${rt(inner)} ${MINUS} ${R}`,den)}${Number.isInteger(v*100)?'':' (làm tròn kết quả đến hàng phần trăm)'}.`,ans,unit:'',
      sol:`Nhân cả tử và mẫu với biểu thức liên hợp ${rt(inner)} + ${R}: ${fr(`${rt(inner)} − ${R}`,den)} = ${fr(`${inner} − ${R*R}`,`(${den})(${rt(inner)} + ${R})`)} = ${fr(p,`${rt(inner)} + ${R}`)}. Khi x → ${sg(x0)}: ${rt(inner)} → ${R}, nên giới hạn bằng ${fr(p,2*R)} ≈ ${fmt(ans)}.`,
      chk:()=>{const x=x0+1e-6;return Math.abs((Math.sqrt(p*x+q)-R)/(x-x0)-v)<1e-4}}}
});

/* ===================== Chương VI: Hàm số mũ, lôgarit ===================== */
N11n('m11y-6-sym',6,'VD',[18],r=>{
  const a=r.pick([2,3,5]),m=r.int(3,7),b=a*a,c=m*m-2;
  return mkNum(r,{stem:`Cho số thực ${X11} thoả mãn ${b}${sup(X11)} + ${b}${sup(MINUS+X11)} = ${c}. Giá trị của biểu thức ${a}${sup(X11)} + ${a}${sup(MINUS+X11)} bằng`,correct:m,cands:[m-1,m+1,c-2,m*m,2*m],
    sol:`Đặt t = ${a}${sup('x')} + ${a}${sup('−x')} > 0. Khi đó t² = ${b}${sup('x')} + 2 + ${b}${sup('−x')} = ${c} + 2 = ${m*m}, nên t = ${m}.`,chk:()=>{const t=Math.sqrt(c+2);return near(t,m)}});
});
/* 12/2026: q = 0,905 trước đây hiện thành 0,91 (fmt làm tròn) nên đáp số lệch đề */
TLN11n('t11y-6-depr',6,'VD',[21],r=>{
  for(;;){const P0=r.pick([500,600,750,800,900,1000]),q=r.pick([0.88,0.9,0.905,0.92,0.85]),P1=r.pick([200,250,300,350,400]);if(P1>=P0*0.7)continue;
    const L=Math.log(P1/P0)/Math.log(q),t=Math.ceil(L-1e-12);if(Math.abs(L-Math.round(L))<1e-6||t<3||t>30)continue;
    return{kind:'tln',stem:`Giá trị còn lại của một chiếc ô tô sau ${I('t')} năm sử dụng được ước tính bởi ${I('P')}(${I('t')}) = ${P0}·(${String(q).replace('.',',')})${sup(I('t'))} (triệu đồng). Sau ít nhất bao nhiêu năm thì giá trị của chiếc ô tô không vượt quá ${P1} triệu đồng?`,ans:t,unit:'năm',
      sol:`P(t) ≤ ${P1} ⟺ (${String(q).replace('.',',')})${sup('t')} ≤ ${fr(P1,P0)} ⟺ t ≥ log${sub(fmtAns(q))}${fr(P1,P0)} ≈ ${fmt(Math.round(L*100)/100)} (đổi chiều vì cơ số nhỏ hơn 1). Số năm nguyên nhỏ nhất là ${t}.`,
      chk:()=>P0*Math.pow(q,t)<=P1&&P0*Math.pow(q,t-1)>P1}}
});

/* ===================== Chương VII: Quan hệ vuông góc ===================== */
TLN11n('t11y-7-screen',7,'VD',[25],r=>{
  if(r.chance(.5)){const L=r.pick([25,28,30,32,35]),[th,bc,bh]=r.pick([[60,L,`${L}`],[90,L*Math.SQRT2,`${L}${rt(2)}`],[120,L*Math.sqrt(3),`${L}${rt(3)}`]]);
    return{kind:'tln',stem:`Một chiếc máy tính xách tay đang mở, màn hình và bàn phím tạo thành một góc nhị diện có cạnh là bản lề. Lấy điểm ${I('A')} trên bản lề, các điểm ${I('B')} trên mép màn hình và ${I('C')} trên mép bàn phím sao cho ${I('AB')} và ${I('AC')} cùng vuông góc với bản lề. Biết ${I('AB')} = ${I('AC')} = ${L} cm và ${I('BC')} = ${bh} cm. Tính số đo của góc nhị diện đó (đơn vị: độ).`,ans:th,unit:'°',
      sol:`Vì AB, AC cùng vuông góc với cạnh của góc nhị diện tại A nên ∠BAC là góc phẳng nhị diện. Theo định lí côsin: cos∠BAC = ${fr('AB² + AC² − BC²','2·AB·AC')} = ${fr(`${L*L} + ${L*L} − ${Math.round(bc*bc)}`,`2·${L}·${L}`)} = ${qh(Q(2*L*L-Math.round(bc*bc),2*L*L))}, nên góc nhị diện bằng ${th}°.`,
      chk:()=>near(Math.acos((2*L*L-bc*bc)/(2*L*L))*180/Math.PI,th,1e-6)}}
  for(;;){const b=r.int(24,32),c=r.int(24,32),d=r.int(30,55),cs=(b*b+c*c-d*d)/(2*b*c);if(cs<=-0.95||cs>=0.6)continue;const th=Math.acos(cs)*180/Math.PI,ans=Math.round(th);if(Math.abs(th-Math.floor(th)-0.5)<0.02)continue;
    return{kind:'tln',stem:`Một chiếc máy tính xách tay đang mở, màn hình và bàn phím tạo thành một góc nhị diện có cạnh là bản lề. Lấy điểm ${I('A')} trên bản lề, các điểm ${I('B')} trên mép màn hình và ${I('C')} trên mép bàn phím sao cho ${I('AB')} và ${I('AC')} cùng vuông góc với bản lề. Biết ${I('AB')} = ${b} cm, ${I('AC')} = ${c} cm và ${I('BC')} = ${d} cm. Tính số đo của góc nhị diện đó (đơn vị: độ, làm tròn đến hàng đơn vị).`,ans,unit:'°',
      sol:`∠BAC là góc phẳng nhị diện. cos∠BAC = ${fr('AB² + AC² − BC²','2·AB·AC')} = ${fr(`${b*b} + ${c*c} − ${d*d}`,`2·${b}·${c}`)} ≈ ${fmtAns(Math.round(cs*10000)/10000)}, nên góc nhị diện ≈ ${ans}°.`,
      chk:()=>Math.abs(th-ans)<=0.5}}
},'goc');
TLN11n('t11y-7-box3',7,'TH',[27],r=>{
  for(;;){const a=r.int(2,9),b=r.int(2,9),c=r.int(2,9);if(new Set([a,b,c]).size<3)continue;
    const S=[a*b,b*c,c*a].sort((x,y)=>x-y);
    return{kind:'tln',stem:`Một hình hộp chữ nhật có diện tích ba mặt chung một đỉnh lần lượt là ${S[0]} cm², ${S[1]} cm² và ${S[2]} cm². Tính thể tích của khối hộp chữ nhật đó (đơn vị: cm³).`,ans:a*b*c,unit:'cm³',
      sol:`Gọi ba kích thước là x, y, z: xy·yz·zx = ${S[0]}·${S[1]}·${S[2]} = ${S[0]*S[1]*S[2]}, tức (xyz)² = ${S[0]*S[1]*S[2]}. Thể tích V = xyz = ${rt(S[0]*S[1]*S[2])} = ${a*b*c} (cm³).`,
      chk:()=>a*b*c*a*b*c===S[0]*S[1]*S[2]}}
},'tt');
N11n('m11y-7-regpyr',7,'VD',[27],r=>{
  const a=I('a'),A3=`${a}${sup(3)}`;
  /* [cạnh bên, chiều cao (theo a), thể tích (theo a³), phương án nhiễu] */
  const C=r.pick([
    {s2:1,sa:a,h:`${fr(`${a}${rt(2)}`,2)}`,hv:Math.SQRT2/2,v:fr(`${rt(2)}${A3}`,6),vv:Math.SQRT2/6,w:[fr(`${rt(2)}${A3}`,2),fr(`${rt(2)}${A3}`,3),fr(A3,3)]},
    {s2:1.5,sa:fr(`${a}${rt(6)}`,2),h:a,hv:1,v:fr(A3,3),vv:1/3,w:[A3,fr(A3,6),fr(`${rt(6)}${A3}`,6)]},
    {s2:4.5,sa:fr(`3${a}${rt(2)}`,2),h:`2${a}`,hv:2,v:fr(`2${A3}`,3),vv:2/3,w:[`2${A3}`,fr(A3,3),fr(`4${A3}`,3)]},
    {s2:5,sa:`${a}${rt(5)}`,h:fr(`3${a}${rt(2)}`,2),hv:3*Math.SQRT2/2,v:fr(`${rt(2)}${A3}`,2),vv:Math.SQRT2/2,w:[fr(`${rt(2)}${A3}`,6),fr(`3${rt(2)}${A3}`,2),fr(`${rt(5)}${A3}`,3)]}]);
  return mkTxt(r,{stem:`Cho hình chóp tứ giác đều ${I('S.ABCD')} có cạnh đáy bằng ${a}, cạnh bên bằng ${C.sa}. Thể tích của khối chóp ${I('S.ABCD')} bằng`,correct:C.v,wrongs:C.w,
    sol:`Gọi O là tâm hình vuông ABCD thì SO ⊥ (ABCD), OA = ${fr(`${a}${rt(2)}`,2)}. SO = ${rt('SA² − OA²')} = ${C.h}. Thể tích V = ${fr(1,3)}·${a}${sup(2)}·SO = ${C.v}.`,
    chk:()=>{const h=Math.sqrt(C.s2-0.5);return near(h,C.hv)&&near(h/3,C.vv)}});
},'tt');
N11n('m11y-7-cubeang',7,'NB',[24],r=>{
  const C=r.pick([
    [`${I('A′D')}`,`(${I('ABCD')})`,45,`Hình chiếu của A′ lên (ABCD) là A, nên góc cần tìm là ∠A′DA; tam giác A′AD vuông cân tại A nên góc bằng 45°.`],
    [`${I('BC′')}`,`(${I('ABCD')})`,45,`Hình chiếu của C′ lên (ABCD) là C, nên góc cần tìm là ∠C′BC; tam giác C′CB vuông cân tại C nên góc bằng 45°.`],
    [`${I('AB′')}`,`(${I('BCC′B′')})`,45,`AB ⊥ (BCC′B′) nên hình chiếu của A lên (BCC′B′) là B; góc cần tìm là ∠AB′B = 45° (tam giác ABB′ vuông cân tại B).`],
    [`${I('AA′')}`,`(${I('ABCD')})`,90,`AA′ ⊥ (ABCD) nên góc giữa AA′ và (ABCD) bằng 90°.`],
    [`${I('A′C′')}`,`(${I('ABCD')})`,0,`A′C′ ∥ AC ⊂ (ABCD) nên A′C′ ∥ (ABCD), góc bằng 0°.`]]);
  return mkTxt(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')}. Góc giữa đường thẳng ${C[0]} và mặt phẳng ${C[1]} bằng`,correct:`${C[2]}°`,wrongs:[0,30,45,60,90].filter(x=>x!==C[2]).map(x=>`${x}°`),sol:C[3],chk:()=>true});
},'goc');
N11n('m11y-7-right',7,'TH',[23],r=>{
  const sq=r.chance(.5),base=sq?'hình vuông':'hình chữ nhật',t=r.int(0,2),st=`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là ${base}, ${I('SA')} ⊥ (${I('ABCD')}).`;
  if(t===0)return mkTxt(r,{stem:`${st} Tam giác nào sau đây không phải là tam giác vuông?`,correct:`Tam giác ${I('SBD')}`,wrongs:r.shuffle(['SAB','SAC','SBC','SCD']).map(x=>`Tam giác ${I(x)}`),
    sol:`SA ⊥ (ABCD) nên SAB, SAC, SAD vuông tại A. BC ⊥ AB, BC ⊥ SA nên BC ⊥ (SAB), suy ra SBC vuông tại B; tương tự CD ⊥ (SAD) nên SCD vuông tại D. Tam giác SBD không vuông (SB, SD đều lớn hơn SA và BD không vuông góc với SB, SD).`,chk:()=>true});
  const [tri,at,wh]=t===1?['SBC','B',`BC ⊥ AB và BC ⊥ SA nên BC ⊥ (SAB), suy ra BC ⊥ SB`]:['SCD','D',`CD ⊥ AD và CD ⊥ SA nên CD ⊥ (SAD), suy ra CD ⊥ SD`];
  return mkTxt(r,{stem:`${st} Tam giác ${I(tri)} là tam giác vuông tại đỉnh nào?`,correct:I(at),wrongs:[...tri].filter(x=>x!==at).map(I).concat([I('A')]),sol:`${wh}: tam giác ${tri} vuông tại ${at}.`,chk:()=>true});
},'vg');
N11n('m11y-7-foot',7,'TH',[24],r=>{
  const C=r.pick([['tam giác vuông tại '+I('B'),'trung điểm của '+I('AC'),['trung điểm của '+I('BC'),'trung điểm của '+I('AB'),'điểm '+I('B'),'trọng tâm tam giác '+I('ABC')],'tâm đường tròn ngoại tiếp tam giác vuông ABC là trung điểm cạnh huyền AC'],
    ['tam giác vuông tại '+I('A'),'trung điểm của '+I('BC'),['trung điểm của '+I('AC'),'trung điểm của '+I('AB'),'điểm '+I('A'),'trọng tâm tam giác '+I('ABC')],'tâm đường tròn ngoại tiếp tam giác vuông ABC là trung điểm cạnh huyền BC'],
    ['tam giác đều','trọng tâm tam giác '+I('ABC'),['trung điểm của '+I('BC'),'điểm '+I('A'),'trung điểm của '+I('AB')],'tam giác đều có tâm đường tròn ngoại tiếp trùng trọng tâm']]);
  return mkTxt(r,{stem:`Cho hình chóp ${I('S.ABC')} có ${I('SA')} = ${I('SB')} = ${I('SC')} và đáy ${I('ABC')} là ${C[0]}. Hình chiếu vuông góc ${I('H')} của ${I('S')} lên mặt phẳng (${I('ABC')}) là`,correct:C[1],wrongs:C[2],
    sol:`Các tam giác vuông SHA, SHB, SHC có chung cạnh SH và SA = SB = SC nên HA = HB = HC, tức H là tâm đường tròn ngoại tiếp tam giác ABC; ${C[3]}.`,chk:()=>true});
},'vg');
TLN11n('t11y-7-findsa',7,'VD',[24],r=>{
  for(;;){const c=r.int(2,6),phi=r.pick([30,45,60]),L=r.pick(['SB','SC']),base=L==='SC'?c*Math.SQRT2:c,v=base*Math.tan(phi*Math.PI/180),ans=r1(v);if(Math.abs(v*10-Math.floor(v*10)-0.5)<1e-6)continue;
    const exact=Number.isInteger(Math.round(v*1e6)/1e6*10);
    return{kind:'tln',stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông cạnh ${c}, ${I('SA')} ⊥ (${I('ABCD')}) và góc giữa đường thẳng ${I(L)} và mặt phẳng (${I('ABCD')}) bằng ${phi}°. Tính độ dài đoạn ${I('SA')}${exact?'':' (làm tròn đến hàng phần mười)'}.`,ans,unit:'',
      sol:`Hình chiếu của ${L} lên (ABCD) là ${L==='SC'?'AC':'AB'} nên ∠${L==='SC'?'SCA':'SBA'} = ${phi}°. ${L==='SC'?`AC = ${c}${rt(2)}`:`AB = ${c}`}; SA = ${L==='SC'?'AC':'AB'}·tan${phi}° ≈ ${fmt(ans)}.`,
      chk:()=>Math.abs(v-ans)<0.051}}
},'goc');
TLN11n('t11y-7-skew',7,'TH',[22],r=>{
  const c=r.int(2,6),[k,th,kh,tn]=r.pick([[Math.sqrt(3),60,`${c}${rt(3)}`,rt(3)],[1,45,`${c}`,'1'],[1/Math.sqrt(3),30,c%3?fr(`${c}${rt(3)}`,3):`${c===3?'':c/3}${rt(3)}`,fr(rt(3),3)]]),other=r.pick(['CD','AB']);
  return{kind:'tln',stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông cạnh ${c}, ${I('SA')} ⊥ (${I('ABCD')}) và ${I('SA')} = ${kh}. Tính số đo góc giữa hai đường thẳng ${I('SB')} và ${I(other)} (đơn vị: độ).`,ans:th,unit:'°',
    sol:`${other==='CD'?'CD ∥ AB nên góc giữa SB và CD bằng góc giữa SB và AB, tức ∠SBA':'Góc giữa SB và AB là ∠SBA'} (tam giác SAB vuông tại A). tan∠SBA = ${fr('SA','AB')} = ${tn}, nên góc bằng ${th}°.`,
    chk:()=>near(Math.atan(k)*180/Math.PI,th,1e-9)};
},'goc');
DS11n('ds11y-7-cube',7,'VD',[22,26,27],r=>{
  const a=I('a');
  return mkDS(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')} có cạnh bằng ${a}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A′C')} = ${a}${rt(3)}.`,f:`${I('A′C')} = ${a}${rt(2)}.`,why:`A′C là đường chéo của hình lập phương: A′C = ${rt(`${a}² + ${a}² + ${a}²`)} = ${a}${rt(3)}.`},
    {t:`Góc giữa hai đường thẳng ${I('AC')} và ${I('A′D′')} bằng 45°.`,f:`Góc giữa hai đường thẳng ${I('AC')} và ${I('A′D′')} bằng 60°.`,why:`A′D′ ∥ AD nên góc cần tìm bằng ∠CAD = 45° (ACD là tam giác vuông cân tại D).`},
    {t:`Khoảng cách từ ${I('A')} đến mặt phẳng (${I('A′BD')}) bằng ${fr(`${a}${rt(3)}`,3)}.`,f:`Khoảng cách từ ${I('A')} đến mặt phẳng (${I('A′BD')}) bằng ${fr(`${a}${rt(2)}`,2)}.`,why:`AA′, AB, AD đôi một vuông góc nên ${fr(1,'d²')} = ${fr(1,`${a}²`)} + ${fr(1,`${a}²`)} + ${fr(1,`${a}²`)} = ${fr(3,`${a}²`)}, d = ${fr(`${a}${rt(3)}`,3)}.`},
    {t:`Thể tích khối tứ diện ${I('AA′BD')} bằng ${fr(`${a}${sup(3)}`,6)}.`,f:`Thể tích khối tứ diện ${I('AA′BD')} bằng ${fr(`${a}${sup(3)}`,3)}.`,why:`V = ${fr(1,3)}·AA′·S${sub('ABD')} = ${fr(1,3)}·${a}·${fr(`${a}²`,2)} = ${fr(`${a}${sup(3)}`,6)}.`}],
    chk:()=>near(1/Math.sqrt(3),Math.sqrt(3)/3)});
},'kc');

/* ===================== Chương VIII: Các quy tắc tính xác suất ===================== */
const COL11=[['trắng','đen'],['đỏ','xanh'],['xanh','vàng']];
N11n('m11y-8-atleast',8,'TH',[29],r=>{
  for(;;){const [c1,c2]=r.pick(COL11),w=r.int(3,7),b=r.int(3,7),k=r.int(2,Math.min(4,b)),n=w+b;if(w===b)continue;
    const tot=cmb11(n,k),none=cmb11(b,k),v=Q(tot-none,tot);
    return mkF(r,{stem:`Một hộp chứa ${w} quả cầu ${c1} và ${b} quả cầu ${c2} (cùng kích thước, khối lượng). Lấy ngẫu nhiên đồng thời ${k} quả cầu. Xác suất để trong ${k} quả lấy ra có ít nhất một quả cầu ${c1} bằng`,correct:v,
      cands:[Q(none,tot),Q(w*cmb11(b,k-1),tot),Q(w,n),Q(tot-cmb11(w,k),tot)],
      sol:`n(Ω) = C${sup(k)}${sub(n)} = ${tot}. Biến cố đối “không có quả cầu ${c1} nào” (cả ${k} quả đều ${c2}) có C${sup(k)}${sub(b)} = ${none} kết quả. Xác suất cần tìm: 1 − ${fr(none,tot)} = ${qh(v)}.`,
      chk:()=>near(qv(v),1-none/tot)})}
});
TLN11n('t11y-8-mixed',8,'VD',[29],r=>{
  for(;;){const ctx=r.int(0,1),x=r.int(4,8),y=r.int(4,8),n=x+y;if(x===y)continue;
    const tot=cmb11(n,3),same=cmb11(x,3)+cmb11(y,3),v=1-same/tot,ans=r2(v);if(Math.abs(v*100-Math.floor(v*100)-0.5)<1e-6)continue;
    const [A,B,what,ev]=ctx?['nam','nữ',`Một nhóm có ${x} học sinh nam và ${y} học sinh nữ. Chọn ngẫu nhiên 3 học sinh.`,'3 học sinh được chọn có cả nam và nữ']:['xanh','đỏ',`Một hộp có ${x} quả bóng xanh và ${y} quả bóng đỏ. Lấy ngẫu nhiên đồng thời 3 quả bóng.`,'3 quả bóng lấy ra không cùng màu'];
    return{kind:'tln',stem:`${what} Tính xác suất để ${ev} (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`n(Ω) = C³${sub(n)} = ${tot}. Biến cố đối: cả 3 cùng ${A} (C³${sub(x)} = ${cmb11(x,3)} cách) hoặc cùng ${B} (C³${sub(y)} = ${cmb11(y,3)} cách). P = 1 − ${fr(same,tot)} ≈ ${fmt(ans)}.`,
      chk:()=>Math.abs(ans-v)<0.0051}}
});
N11n('m11y-8-cards',8,'TH',[29],r=>{
  for(;;){const [p,q]=r.pick([[2,3],[3,5],[2,5],[3,4],[4,5]]),N=r.int(12,30),A=Math.floor(N/p),B=Math.floor(N/q),AB=Math.floor(N/(p*q/gcd(p,q)));if(!AB)continue;
    const v=Q(A+B-AB,N);
    return mkF(r,{stem:`Một hộp có ${N} tấm thẻ được đánh số từ 1 đến ${N}. Rút ngẫu nhiên một tấm thẻ. Gọi ${I('A')} là biến cố “số trên thẻ chia hết cho ${p}”, ${I('B')} là biến cố “số trên thẻ chia hết cho ${q}”. Xác suất P(${I('A')} ∪ ${I('B')}) bằng`,correct:v,cands:[Q(A+B,N),Q(A,N),Q(AB,N),Q(A+B-2*AB,N)],
      sol:`Có ${A} số chia hết cho ${p}, ${B} số chia hết cho ${q} và ${AB} số chia hết cho cả hai (bội của ${p*q/gcd(p,q)}). P(A ∪ B) = P(A) + P(B) − P(AB) = ${fr(A,N)} + ${fr(B,N)} − ${fr(AB,N)} = ${qh(v)}.`,
      chk:()=>{let c=0;for(let i=1;i<=N;i++)if(i%p===0||i%q===0)c++;return near(c/N,qv(v))}})}
});
TLN11n('t11y-8-noreplace',8,'VD',[29],r=>{
  for(;;){const d=r.int(3,8),y=r.int(3,8),n=d+y;if(d===y)continue;const v=d*y/(n*(n-1)),ans=r2(v);if(Math.abs(v*100-Math.floor(v*100)-0.5)<1e-6)continue;
    return{kind:'tln',stem:`Một hộp có ${d} viên bi đỏ và ${y} viên bi vàng. Bạn An lấy ngẫu nhiên một viên bi (không trả lại vào hộp), sau đó bạn Bình lấy ngẫu nhiên một viên bi trong số bi còn lại. Tính xác suất để An lấy được bi đỏ và Bình lấy được bi vàng (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`Số cách lấy (theo thứ tự An rồi Bình): n(Ω) = ${n}·${n-1} = ${n*(n-1)}. Số kết quả thuận lợi: ${d}·${y} = ${d*y}. P = ${fr(d*y,n*(n-1))} ≈ ${fmt(ans)}.`,chk:()=>Math.abs(ans-v)<0.0051}}
});

/* ===================== Chương IX: Đạo hàm ===================== */
N11n('m11y-9-prodtrig',9,'TH',[32],r=>{
  const n=r.int(1,3),fn=r.pick(['sin','cos']),g=fn==='sin'?'cos':'sin',c=n===1?'':n,pw=xp11(n-1),xn=xp11(n);
  const d1=`${c}${pw}${pw?' ':''}`;
  const corr=fn==='cos'?`${I('y′')} = ${d1}cos ${X11} ${MINUS} ${xn} sin ${X11}`:`${I('y′')} = ${d1}sin ${X11} + ${xn} cos ${X11}`;
  const w=fn==='cos'?[`${I('y′')} = ${d1}cos ${X11} + ${xn} sin ${X11}`,`${I('y′')} = ${MINUS}${d1}sin ${X11}`,`${I('y′')} = ${d1}sin ${X11} ${MINUS} ${xn} cos ${X11}`]
    :[`${I('y′')} = ${d1}sin ${X11} ${MINUS} ${xn} cos ${X11}`,`${I('y′')} = ${d1}cos ${X11}`,`${I('y′')} = ${d1}cos ${X11} + ${xn} sin ${X11}`];
  return mkTxt(r,{stem:`Đạo hàm của hàm số ${I('y')} = ${xn} ${fn} ${X11} là`,correct:corr,wrongs:w,
    sol:`(uv)′ = u′v + uv′ với u = ${xn}, v = ${fn} x: u′ = ${n===1?'1':`${c}${pw}`}, v′ = ${fn==='cos'?'−sin x':'cos x'}. Vậy ${corr}.`,
    chk:()=>{const x=0.8,h=1e-6,f=t=>Math.pow(t,n)*(fn==='sin'?Math.sin(t):Math.cos(t)),d=(f(x+h)-f(x-h))/(2*h),ex=n*Math.pow(x,n-1)*(fn==='sin'?Math.sin(x):Math.cos(x))+Math.pow(x,n)*(fn==='sin'?Math.cos(x):-Math.sin(x));return Math.abs(d-ex)<1e-5}});
});
TLN11n('t11y-9-tanpar',9,'VD',[31,32],r=>{
  for(;;){const b=r.nz(-5,5),c=r.nz(-6,6),x0=r.nz(-3,3),y0=x0*x0+b*x0+c,m=2*x0+b,nn=y0-m*x0,ask=r.int(0,1);if(m===0)continue;
    const L=line11(Q(m),Q(nn)),ans=ask?b+2*c:b*c;
    return{kind:'tln',stem:`Biết đường thẳng ${L} là tiếp tuyến của parabol ${I('y')} = ${X11}${sup(2)} + ${I('b')}${X11} + ${I('c')} tại điểm ${I('M')}(${sg(x0)}; ${sg(y0)}). Tính ${ask?`${I('b')} + 2${I('c')}`:`${I('b')}·${I('c')}`}.`,ans,unit:'',
      sol:`y′ = 2x + b. Hệ số góc tiếp tuyến tại M: 2·(${sg(x0)}) + b = ${m} ⟹ b = ${b}. M thuộc parabol: (${sg(x0)})² + (${sg(b)})·(${sg(x0)}) + c = ${y0} ⟹ c = ${c}. Vậy ${ask?`b + 2c = ${ans}`:`b·c = ${ans}`}.`,
      chk:()=>2*x0+b===m&&x0*x0+b*x0+c===m*x0+nn}}
});
TLN11n('t11y-9-deflim',9,'TH',[31],r=>{
  for(;;){const a=r.int(-4,5),b=r.int(-4,5),c=r.int(-4,5);if(new Set([a,b,c]).size<3)continue;
    const fac=t=>t===0?X11:`(${X11} ${t<0?'+':MINUS} ${Math.abs(t)})`,ans=(b-a)*(b-c);
    return{kind:'tln',stem:`Cho hàm số ${I('f')}(${X11}) = ${fac(a)}${fac(b)}${fac(c)}. Tính ${lim(X11,sg(b))} ${fr(`${I('f')}(${X11}) ${MINUS} ${I('f')}(${sg(b)})`,b===0?X11:`${X11} ${b<0?'+':MINUS} ${Math.abs(b)}`)}.`,ans,unit:'',
      sol:`f(${sg(b)}) = 0 nên ${fr(`f(x) − f(${sg(b)})`,b===0?'x':`x ${b<0?'+':'−'} ${Math.abs(b)}`)} = ${fac(a)}${fac(c)} (x ≠ ${sg(b)}). Giới hạn bằng (${sg(b)} − ${a<0?`(${sg(a)})`:a})(${sg(b)} − ${c<0?`(${sg(c)})`:c}) = ${ans} (chính là f′(${sg(b)})).`,
      chk:()=>{const f=x=>(x-a)*(x-b)*(x-c),x=b+1e-6;return Math.abs((f(x)-f(b))/(x-b)-ans)<1e-4}}}
});
DS11n('ds11y-9-rat',9,'VD',[32,33],r=>{
  for(;;){const a=r.nz(-4,4),b=r.nz(-9,9),d=r.pick([-2,-1,1,2]),D=a*d-b;if(D===0||Math.abs(D)>12)continue;
    const nm=`${a===1?'':a===-1?MINUS:a}${X11} ${b<0?MINUS:'+'} ${Math.abs(b)}`,dn=`${X11} ${d<0?MINUS:'+'} ${Math.abs(d)}`,F=`${I('f')}(${X11}) = ${fr(nm,dn)}`;
    const k=Q(D,d*d),m=Q(b,d),kw=Q(-D,d*d);
    const sgn=D<0?'&lt;':'&gt;',sgw=D<0?'&gt;':'&lt;';
    return mkDS(r,{stem:`Cho hàm số ${F}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Tập xác định của hàm số là ℝ \\ {${sg(-d)}}.`,f:`Tập xác định của hàm số là ℝ \\ {${sg(d)}}.`,why:`Điều kiện x ${d<0?'−':'+'} ${Math.abs(d)} ≠ 0 ⟺ x ≠ ${sg(-d)}.`},
      {t:`${I('f′')}(${X11}) ${sgn} 0 với mọi ${X11} ≠ ${sg(-d)}.`,f:`${I('f′')}(${X11}) ${sgw} 0 với mọi ${X11} ≠ ${sg(-d)}.`,why:`f′(x) = ${fr(`${a<0?`(${sg(a)})`:a}·${d<0?`(${sg(d)})`:d} − ${b<0?`(${sg(b)})`:b}`,`(${dn})²`)} = ${fr(sg(D),`(${dn})²`)}, cùng dấu với ${sg(D)}.`},
      {t:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${X11} = 0 là ${line11(k,m)}.`,f:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${X11} = 0 là ${line11(kw,m)}.`,why:`f(0) = ${qh(m)}, f′(0) = ${d*d===1||gcd(D,d*d)===1?qh(k):`${fr(sg(D),d*d)} = ${qh(k)}`}; tiếp tuyến: y = f′(0)·x + f(0).`},
      {t:`${I('f″')}(${X11}) = ${fr(sg(-2*D),`(${dn})${sup(3)}`)}.`,f:`${I('f″')}(${X11}) = ${fr(sg(2*D),`(${dn})${sup(3)}`)}.`,why:`f′(x) = ${D===1?'':D===-1?MINUS:sg(D)+'·'}(x ${d<0?'−':'+'} ${Math.abs(d)})${sup('−2')} nên f″(x) = ${sg(-2*D)}·(x ${d<0?'−':'+'} ${Math.abs(d)})${sup('−3')}.`}],
      chk:()=>{const f=x=>(a*x+b)/(x+d),h=1e-5,x=0;return Math.abs((f(x+h)-f(x-h))/(2*h)-qv(k))<1e-6&&near(f(0),qv(m))}})}
});
TL11n('tl11y-9-xsin',9,'VD',[32,33],r=>{
  const fn=r.pick(['sin','cos']),[mh,mv,famHtml]=r.pick([['1',1,`${X11} = ±${fr('π',3)} + ${K}2π`],[rt(2),Math.SQRT2,`${X11} = ±${fr('π',4)} + ${K}2π`],[rt(3),Math.sqrt(3),`${X11} = ±${fr('π',6)} + ${K}2π`],['0',0,`${X11} = ${fr('π',2)} + ${K}π`],[MINUS+'1',-1,`${X11} = ±${fr('2π',3)} + ${K}2π`]]);
  const Y=I('y');
  const d1=fn==='sin'?`sin ${X11} + ${X11} cos ${X11}`:`cos ${X11} ${MINUS} ${X11} sin ${X11}`;
  const d2=fn==='sin'?`2cos ${X11} ${MINUS} ${X11} sin ${X11}`:`${MINUS}2sin ${X11} ${MINUS} ${X11} cos ${X11}`;
  const lhs=fn==='sin'?`2cos ${X11}`:`${MINUS}2sin ${X11}`;
  const fam=fn==='sin'?famHtml:({1:`${X11} = ${MINUS}${fr('π',6)} + ${K}2π hoặc ${X11} = ${fr('7π',6)} + ${K}2π`,[Math.SQRT2]:`${X11} = ${MINUS}${fr('π',4)} + ${K}2π hoặc ${X11} = ${fr('5π',4)} + ${K}2π`,[Math.sqrt(3)]:`${X11} = ${MINUS}${fr('π',3)} + ${K}2π hoặc ${X11} = ${fr('4π',3)} + ${K}2π`,0:`${X11} = ${K}π`,[-1]:`${X11} = ${fr('π',6)} + ${K}2π hoặc ${X11} = ${fr('5π',6)} + ${K}2π`})[mv];
  const half=mv===-1?fr(1,2):fr(mh,2),rhs=mv===0?'0':fn==='sin'?(mv<0?MINUS+half:half):(mv<0?half:MINUS+half);
  return{kind:'tl',title:'Đạo hàm cấp hai',parts:[
    {pts:.5,html:`Cho hàm số ${Y} = ${X11} ${fn} ${X11}. Tính ${I('y′')} và ${I('y″')}.`},
    {pts:.5,html:`Giải phương trình ${I('y″')} + ${Y} = ${mh}.`}],
    sol:[ptxt([[`y′ = (x)′·${fn} x + x·(${fn} x)′ = ${d1}.`,.25],[`y″ = ${d2}.`,.25]]),
      ptxt([[`y″ + y = ${lhs} = ${mh} ⟺ ${fn==='sin'?'cos':'sin'} x = ${rhs}.`,.25],[`⟺ ${fam} (k ∈ ℤ).`,.25]])],
    chk:()=>{const x=0.9,h=1e-4,f=t=>t*(fn==='sin'?Math.sin(t):Math.cos(t)),d2n=(f(x+h)-2*f(x)+f(x-h))/(h*h),ex=fn==='sin'?2*Math.cos(x)-x*Math.sin(x):-2*Math.sin(x)-x*Math.cos(x);return Math.abs(d2n-ex)<1e-3}};
},undefined,'b');
