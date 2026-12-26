/* ================================================================
   LỚP 11 – phiếu bài tập theo bài: bổ sung dạng (đợt 2)
   Đối chiếu từng bài với Ví dụ, Luyện tập, Bài tập trong SGK Toán 11
   Kết nối tri thức (tập 1, tập 2). Chỉ lấy dạng toán; số liệu sinh ngẫu nhiên.
   ================================================================ */
const A11='α',AL11=I('α');
const QUADN=['','I','II','III','IV'];
/* góc phần tư của số đo độ d (d không là bội của 90) */
const quadDeg=d=>{const m=((d%360)+360)%360;return m<90?1:m<180?2:m<270?3:4};
const dec11=v=>sg(Math.round(v*1e6)/1e6).replace('.',',');
const hv11=v=>Number.isInteger(v)?sg(v):(v<0?MINUS:'')+fr(1,2);
const s2h=(f,a)=>`${f}${sup(2)}${a}`;

/* ======================= Bài 1: Giá trị lượng giác của góc lượng giác ======================= */
N11n('k11p-1-quad',1,'NB',[1],r=>{
  let h,deg,sol;
  if(r.chance(.5)){
    do{deg=r.int(-80,160)*10}while(deg%90===0||Math.abs(deg)<360);
    h=`${sg(deg)}°`;const k=Math.floor(deg/360),base=deg-360*k;sol=`${h} = ${base}° ${k<0?MINUS:'+'} ${Math.abs(k)}·360° nên điểm biểu diễn trùng với điểm biểu diễn góc ${base}°`;
  }else{
    let q;do{const d=r.pick([3,4,6]);q=Q(r.nz(-29,29),d)}while(q[1]<=2||Math.abs(qv(q))<2);
    deg=qv(q)*180;h=radH(q);const k=Math.floor(deg/360),base=Q(q[0]-2*k*q[1],q[1]);
    sol=`${h} = ${radH(base)} ${k<0?MINUS:'+'} ${Math.abs(k)}·2π nên điểm biểu diễn trùng với điểm biểu diễn góc ${radH(base)} (${Math.round(qv(base)*180)}°)`;
  }
  const qd=quadDeg(Math.round(deg)),opt=i=>`góc phần tư thứ ${QUADN[i]}`;
  return mkTxt(r,{stem:`Trên đường tròn lượng giác, điểm biểu diễn góc lượng giác có số đo ${h} nằm ở`,correct:opt(qd),wrongs:[1,2,3,4].filter(i=>i!==qd).map(opt),
    sol:`${sol}, thuộc ${opt(qd)}.`,chk:()=>{const x=deg*Math.PI/180;return Math.sign(Math.sin(x))===([1,1,-1,-1][qd-1])&&Math.sign(Math.cos(x))===([1,-1,-1,1][qd-1])}});
});
N11n('k11p-1-chasles',1,'TH',[1],r=>{
  let a,b;do{a=r.nz(-16,16)*15;b=r.nz(-16,16)*15}while(a===b||(b-a)%180===0||a%180===0);
  const c=b-a,show=r.chance(.5)?c:c+(c<0?360:-360);
  const ou=`(${I('Ou')}, ${I('Ov')})`,deg=v=>`${sg(v)}°`;
  return mkTxt(r,{stem:`Cho góc lượng giác (${I('Ox')}, ${I('Ou')}) có số đo ${deg(a)} và góc lượng giác (${I('Ox')}, ${I('Ov')}) có số đo ${deg(b)}. Một số đo của góc lượng giác ${ou} là`,
    correct:deg(show),wrongs:[deg(a-b),deg(a+b),deg(c+180),deg(c+90),deg(c-90)],
    sol:`Theo hệ thức Chasles: sđ${ou} = sđ(Ox, Ov) − sđ(Ox, Ou) + k360° = ${deg(b)} − (${deg(a)}) + k360° = ${deg(c)} + k360°. Với k = ${(show-c)/360} ta được ${deg(show)}.`,
    chk:()=>((show-c)%360===0)&&[a-b,a+b,c+180,c+90].every(v=>((v-c)%360+360)%360!==0)});
});
/* giá trị lượng giác của các góc có liên quan đặc biệt */
const ASSOC11=(()=>{const a=AL11,p2=fr('π',2);return[
  [`sin(π − ${a})`,x=>Math.sin(Math.PI-x),'s'],[`cos(π − ${a})`,x=>Math.cos(Math.PI-x),'-c'],[`tan(π − ${a})`,x=>Math.tan(Math.PI-x),'-t'],
  [`sin(π + ${a})`,x=>Math.sin(Math.PI+x),'-s'],[`cos(π + ${a})`,x=>Math.cos(Math.PI+x),'-c'],[`tan(π + ${a})`,x=>Math.tan(Math.PI+x),'t'],
  [`sin(${MINUS}${a})`,x=>Math.sin(-x),'-s'],[`cos(${MINUS}${a})`,x=>Math.cos(-x),'c'],[`cot(${MINUS}${a})`,x=>-1/Math.tan(x),'-ct'],
  [`sin(${p2} − ${a})`,x=>Math.sin(Math.PI/2-x),'c'],[`cos(${p2} − ${a})`,x=>Math.cos(Math.PI/2-x),'s'],[`tan(${p2} − ${a})`,x=>Math.tan(Math.PI/2-x),'ct'],
  [`cot(${p2} − ${a})`,x=>1/Math.tan(Math.PI/2-x),'t'],[`cos(${a} + ${p2})`,x=>Math.cos(x+Math.PI/2),'-s'],[`sin(${a} + ${p2})`,x=>Math.sin(x+Math.PI/2),'c']]})();
const AKEY11={s:[`sin ${AL11}`,Math.sin],'-s':[`${MINUS}sin ${AL11}`,x=>-Math.sin(x)],c:[`cos ${AL11}`,Math.cos],'-c':[`${MINUS}cos ${AL11}`,x=>-Math.cos(x)],
  t:[`tan ${AL11}`,Math.tan],'-t':[`${MINUS}tan ${AL11}`,x=>-Math.tan(x)],ct:[`cot ${AL11}`,x=>1/Math.tan(x)],'-ct':[`${MINUS}cot ${AL11}`,x=>-1/Math.tan(x)]};
N11n('k11p-1-assoc',1,'NB',[1],r=>{
  const [e,f,k]=r.pick(ASSOC11),fam=['s','-s','c','-c'].includes(k)?['s','-s','c','-c']:['t','-t','ct','-ct'];
  return mkTxt(r,{stem:`Với mọi góc lượng giác ${AL11} làm các biểu thức có nghĩa, ${e} bằng`,correct:AKEY11[k][0],wrongs:fam.filter(z=>z!==k).map(z=>AKEY11[z][0]),
    sol:`Giá trị lượng giác của các góc có liên quan đặc biệt: ${e} = ${AKEY11[k][0]}.`,
    chk:()=>[.4,1.1,2.5].every(x=>near(f(x),AKEY11[k][1](x),1e-9))&&fam.filter(z=>z!==k).every(z=>!near(f(.4),AKEY11[z][1](.4),1e-6))});
});
N11n('k11p-1-simp',1,'TH',[1],r=>{
  const a=AL11,S=s2h('sin',a),C=s2h('cos',a),T=s2h('tan',a),CT=s2h('cot',a);
  const L=[
    [`(1 − ${C})·${CT}`,x=>(1-Math.cos(x)**2)/Math.tan(x)**2,[C,x=>Math.cos(x)**2],[[S,x=>Math.sin(x)**2],['1',()=>1],[CT,x=>1/Math.tan(x)**2]],`1 − cos²α = sin²α nên A = sin²α·${fr('cos²α','sin²α')} = cos²α`],
    [`${S} + ${C} + ${T}`,x=>1+Math.tan(x)**2,[fr(1,C),x=>1/Math.cos(x)**2],[[fr(1,S),x=>1/Math.sin(x)**2],[`1 + tan ${a}`,x=>1+Math.tan(x)],[T,x=>Math.tan(x)**2]],`sin²α + cos²α = 1 nên A = 1 + tan²α = ${fr(1,'cos²α')}`],
    [`(sin ${a} + cos ${a})${sup(2)} + (sin ${a} − cos ${a})${sup(2)}`,x=>(Math.sin(x)+Math.cos(x))**2+(Math.sin(x)-Math.cos(x))**2,['2',()=>2],[['1',()=>1],[`4 sin ${a} cos ${a}`,x=>4*Math.sin(x)*Math.cos(x)],['0',()=>0]],`Khai triển: A = 2(sin²α + cos²α) = 2`],
    [`cos${sup(4)}${a} − sin${sup(4)}${a}`,x=>Math.cos(x)**4-Math.sin(x)**4,[`2${C} − 1`,x=>2*Math.cos(x)**2-1],[[`1 − 2${C}`,x=>1-2*Math.cos(x)**2],['1',()=>1],[`2${S} − 1`,x=>2*Math.sin(x)**2-1]],`A = (cos²α − sin²α)(cos²α + sin²α) = cos²α − sin²α = 2cos²α − 1`],
    [`tan ${a}·cot ${a} − ${C}`,x=>1-Math.cos(x)**2,[S,x=>Math.sin(x)**2],[[C,x=>Math.cos(x)**2],[`${MINUS}${C}`,x=>-(Math.cos(x)**2)],[`1 + ${S}`,x=>1+Math.sin(x)**2]],`tan α·cot α = 1 nên A = 1 − cos²α = sin²α`],
    [fr(`1 − ${S}`,`1 − ${C}`),x=>(1-Math.sin(x)**2)/(1-Math.cos(x)**2),[CT,x=>1/Math.tan(x)**2],[[T,x=>Math.tan(x)**2],['1',()=>1],[`${MINUS}1`,()=>-1]],`A = ${fr('cos²α','sin²α')} = cot²α`]];
  const [e,f,ok,wr,why]=r.pick(L);
  return mkTxt(r,{stem:`Rút gọn biểu thức ${I('A')} = ${e} (với ${a} làm biểu thức có nghĩa), ta được`,correct:ok[0],wrongs:wr.map(z=>z[0]),sol:`${why}.`,
    chk:()=>[.4,1.1,2.3].every(x=>near(f(x),ok[1](x),1e-9))&&wr.every(z=>!near(z[1](.4),ok[1](.4),1e-6))});
});
/* góc có giá trị đặc biệt, viết dạng (số đo cơ sở + k·2π) */
const BIGA11=(r,bases)=>{const [n,d,v]=r.pick(bases),k=r.pick([-2,-1,1,2,3]);return{q:Q(n+2*k*d,d),v}};
TLN11n('t11p-1-exact',1,'TH',[1],r=>{
  const A=BIGA11(r,[[1,6,.5],[5,6,.5],[7,6,-.5],[11,6,-.5],[1,2,1],[3,2,-1]]),B=BIGA11(r,[[1,3,.5],[2,3,-.5],[4,3,-.5],[5,3,.5],[0,1,1],[1,1,-1]]),
    C=BIGA11(r,[[1,4,1],[3,4,-1],[5,4,1],[7,4,-1]]),sgn=r.pick([1,-1]),ans=A.v+B.v+sgn*C.v;
  return{kind:'tln',stem:`Tính giá trị của biểu thức ${I('P')} = sin ${radH(A.q)} + cos ${radH(B.q)} ${sgn>0?'+':MINUS} tan ${radH(C.q)}.`,ans,unit:'',
    sol:`Bỏ đi các bội của 2π (với tan: bội của π): sin ${radH(A.q)} = ${hv11(A.v)}; cos ${radH(B.q)} = ${hv11(B.v)}; tan ${radH(C.q)} = ${hv11(C.v)}. Vậy P = ${fmt(ans)}.`,
    chk:()=>near(Math.sin(radV(A.q))+Math.cos(radV(B.q))+sgn*Math.tan(radV(C.q)),ans,1e-9)};
});
TLN11n('t11p-1-wheel',1,'VD',[1],r=>{
  for(;;){const n=r.int(5,15),t=r.int(3,8),d=r.pick([600,620,650,680,700]),ask=r.chance(.5);if(n%t===0)continue;
    const v=ask?n/t*60*Math.PI*d/1000:2*Math.PI*n/t,ans=ask?Math.round(v):r2(v),fr10=ask?v-Math.floor(v):v*100-Math.floor(v*100);if(Math.abs(fr10-.5)<.02)continue;
    return{kind:'tln',stem:`Một người đi xe đạp với vận tốc không đổi; bánh xe quay được ${n} vòng trong ${t} giây. ${ask?`Biết đường kính bánh xe là ${d} mm, tính quãng đường (đơn vị: mét) người đó đi được trong 1 phút (làm tròn kết quả đến hàng đơn vị).`:'Tính góc (đơn vị: radian) mà bánh xe quay được trong 1 giây (làm tròn kết quả đến hàng phần trăm).'}`,ans,unit:ask?'m':'rad',
      sol:ask?`Trong 1 phút bánh xe quay ${fr(n,t)}·60 vòng; mỗi vòng xe đi được πd = ${fmt(d/1000)}π (m). Quãng đường ≈ ${fr(n*60,t)}·${fmt(d/1000)}π ≈ ${fmt(ans)} (m).`:`Trong 1 giây bánh xe quay ${fr(n,t)} vòng, mỗi vòng ứng với 2π rad nên góc quay = ${fr(2*n+'π',t)} ≈ ${fmt(ans)} (rad).`,
      chk:()=>Math.abs(ans-v)<=(ask?.5:.005)}}
});
DS11n('ds11p-1-tan',1,'TH',[1],r=>{
  const [a,b,c]=r.pick([[3,4,5],[5,12,13],[8,15,17],[4,3,5]]),quad=r.pick([2,3,4]);
  const ss=quad===2?1:-1,cs=quad===4?1:-1,Tq=Q(ss*cs*a,b),S=Q(ss*a,c),Cq=Q(cs*b,c),CT=Q(ss*cs*b,a);
  const rng={2:`${fr('π',2)} &lt; ${AL11} &lt; π`,3:`π &lt; ${AL11} &lt; ${fr('3π',2)}`,4:`${fr('3π',2)} &lt; ${AL11} &lt; 2π`}[quad];
  const neg=q=>Q(-q[0],q[1]);
  return mkDS(r,{stem:`Cho tan ${AL11} = ${qh(Tq)} với ${rng}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`cot ${AL11} = ${qh(CT)}.`,f:`cot ${AL11} = ${qh(neg(CT))}.`,why:`cot α = ${fr(1,'tan α')} = ${qh(CT)}.`},
    {t:`cos${sup(2)}${AL11} = ${fr(b*b,c*c)}.`,f:`cos${sup(2)}${AL11} = ${fr(a*a,c*c)}.`,why:`1 + tan²α = ${fr(1,'cos²α')} ⟹ cos²α = ${fr(1,`1 + ${fr(a*a,b*b)}`)} = ${fr(b*b,c*c)}.`},
    {t:`cos ${AL11} = ${qh(Cq)}.`,f:`cos ${AL11} = ${qh(neg(Cq))}.`,why:`α thuộc góc phần tư thứ ${QUADN[quad]} nên cos α ${cs>0?'&gt;':'&lt;'} 0, do đó cos α = ${qh(Cq)}.`},
    {t:`sin ${AL11} = ${qh(S)}.`,f:`sin ${AL11} = ${qh(neg(S))}.`,why:`sin α = tan α·cos α = ${qh(Tq)}·${qh(Cq)} = ${qh(S)}.`}],
    chk:()=>{const al=quad===2?Math.PI-Math.atan(a/b):quad===3?Math.PI+Math.atan(a/b):2*Math.PI-Math.atan(a/b);return near(Math.tan(al),qv(Tq))&&near(Math.cos(al),qv(Cq))&&near(Math.sin(al),qv(S))&&near(1/Math.tan(al),qv(CT))}});
});
TL11n('tl11p-1-arc',1,'TH',[1],r=>{
  const R=r.pick([10,12,15,20,25]),deg=r.pick([35,40,50,70,80,100,140]),ra=r.pick([1.5,2,2.5,0.8]),l1=R*deg*Math.PI/180,l2=R*ra,pv=r.int(0,1);
  const P=pv?[`${s2h('tan',AL11)} − ${s2h('sin',AL11)} = ${s2h('tan',AL11)}·${s2h('sin',AL11)}`,[[`tan²α − sin²α = ${fr('sin²α','cos²α')} − sin²α = sin²α·${fr('1 − cos²α','cos²α')}`,.25],[`= sin²α·${fr('sin²α','cos²α')} = tan²α·sin²α.`,.25]]]
    :[`cos${sup(4)}${AL11} − sin${sup(4)}${AL11} = 2${s2h('cos',AL11)} − 1`,[[`cos⁴α − sin⁴α = (cos²α − sin²α)(cos²α + sin²α) = cos²α − sin²α`,.25],[`= cos²α − (1 − cos²α) = 2cos²α − 1.`,.25]]];
  return{kind:'tl',title:'Góc lượng giác, giá trị lượng giác',parts:[
    {pts:.5,html:`Một đường tròn có bán kính ${R} cm. Tính độ dài các cung trên đường tròn đó có số đo ${deg}° và ${fmt(ra)} rad (làm tròn đến hàng phần trăm).`},
    {pts:.5,html:`Chứng minh đẳng thức ${P[0]} (với ${AL11} làm các biểu thức có nghĩa).`}],
    sol:[ptxt([[`${deg}° = ${radH(Q(deg,180))} rad ⟹ ℓ = R·α = ${R}·${radH(Q(deg,180))} ≈ ${fmt(r2(l1))} (cm).`,.25],[`Cung ${fmt(ra)} rad: ℓ = ${R}·${fmt(ra)} = ${fmt(r2(l2))} (cm).`,.25]]),ptxt(P[1])],
    chk:()=>near(l1,R*radV(Q(deg,180)))&&[.5,1.2].every(x=>pv?near(Math.tan(x)**2-Math.sin(x)**2,Math.tan(x)**2*Math.sin(x)**2):near(Math.cos(x)**4-Math.sin(x)**4,2*Math.cos(x)**2-1))};
});

/* ======================= Bài 3: Hàm số lượng giác ======================= */
const PAR2_11=[
  [`${X11} sin ${X11}`,x=>x*Math.sin(x)],[`sin ${X11} cos 2${X11}`,x=>Math.sin(x)*Math.cos(2*x)],[`cos ${X11} + sin${sup(2)}${X11}`,x=>Math.cos(x)+Math.sin(x)**2],
  [`sin 2${X11} + tan 2${X11}`,x=>Math.sin(2*x)+Math.tan(2*x)],[`sin ${X11} + cos ${X11}`,x=>Math.sin(x)+Math.cos(x)],[`${X11}${sup(2)} cos ${X11}`,x=>x*x*Math.cos(x)],
  [`tan ${X11} − sin 3${X11}`,x=>Math.tan(x)-Math.sin(3*x)],[`sin ${X11} − cos 3${X11}`,x=>Math.sin(x)-Math.cos(3*x)],[`${fr('cos '+X11,X11)}`,x=>Math.cos(x)/x],
  [`|${X11}| + cos ${X11}`,x=>Math.abs(x)+Math.cos(x)],[`tan ${X11}·sin ${X11}`,x=>Math.tan(x)*Math.sin(x)],[`1 − sin ${X11}`,x=>1-Math.sin(x)]
].map(([h,f])=>({h:`${I('y')} = ${h}`,f,par:[.6,1.1,2.3].every(x=>near(f(-x),f(x),1e-9))?'chẵn':[.6,1.1,2.3].every(x=>near(f(-x),-f(x),1e-9))?'lẻ':'không chẵn, không lẻ'}));
N11n('k11p-3-par',1,'TH',[3],r=>{
  const f=r.pick(PAR2_11),all=['chẵn','lẻ','không chẵn, không lẻ'];
  return mkTxt(r,{stem:`Hàm số ${f.h} là hàm số`,correct:f.par==='không chẵn, không lẻ'?'không chẵn, không lẻ':f.par,
    wrongs:[...all.filter(z=>z!==f.par),'vừa chẵn, vừa lẻ'],
    sol:`Tập xác định đối xứng; tính f(−x): ${f.par==='chẵn'?'f(−x) = f(x) nên hàm số chẵn':f.par==='lẻ'?'f(−x) = −f(x) nên hàm số lẻ':'f(−x) khác cả f(x) và −f(x) (chẳng hạn tại một giá trị cụ thể) nên hàm số không chẵn, không lẻ'}.`,
    chk:()=>f.par==='chẵn'?[.3,.9].every(x=>near(f.f(-x),f.f(x))):f.par==='lẻ'?[.3,.9].every(x=>near(f.f(-x),-f.f(x))):!near(f.f(-.6),f.f(.6),1e-6)&&!near(f.f(-.6),-f.f(.6),1e-6)});
});
N11n('k11p-3-rng',1,'TH',[3],r=>{
  const a=r.nz(-4,4),b=r.int(-4,4),fn=r.pick(['sin','cos']),sh=r.pick([Q(1,3),Q(1,6),Q(1,4),Q(0)]),A=Math.abs(a);
  const arg=sh[0]?`(${X11} − ${radH(sh)})`:` ${X11}`,iv=(p,q)=>`[${sg(p)}; ${sg(q)}]`;
  const y=`${I('y')} = ${a===1?'':a===-1?MINUS:sg(a)}${fn}${arg}${b?(b>0?' + ':' '+MINUS+' ')+Math.abs(b):''}`;
  return mkTxt(r,{stem:`Tập giá trị của hàm số ${y} là`,correct:iv(b-A,b+A),wrongs:[iv(-A,A),iv(b-1,b+1),iv(-b-A,-b+A),iv(b,b+A),iv(b-2*A,b+2*A),iv(b-A,b)].filter(z=>z!==iv(b-A,b+A)),
    sol:`Vì −1 ≤ ${fn}${arg} ≤ 1 nên ${-A} ≤ ${a===1?'':a===-1?MINUS:sg(a)}${fn}${arg} ≤ ${A}, suy ra ${b-A} ≤ y ≤ ${b+A}. Tập giá trị là ${iv(b-A,b+A)}.`,
    chk:()=>{let mn=1e9,mx=-1e9;for(let i=0;i<=720;i++){const x=i*Math.PI/360,v=a*Math[fn](x-radV(sh))+b;mn=Math.min(mn,v);mx=Math.max(mx,v)}return near(mn,b-A,1e-6)&&near(mx,b+A,1e-6)}});
});
N11n('k11p-3-osc',1,'TH',[3],r=>{
  const A=r.int(2,8),w=r.pick([1,2,3,4,5]),neg=r.chance(.5),ask=r.pick(['T','A']),T=Q(2,w);
  const eq=`${I('x')}(${I('t')}) = ${neg?MINUS:''}${A}cos ${w===1?'':w}π${I('t')}`;
  const stem=`Một vật dao động điều hoà theo phương trình ${eq} (${I('x')} tính bằng cm, ${I('t')} tính bằng giây). ${ask==='T'?'Chu kì dao động của vật là':'Biên độ dao động của vật là'}`;
  return ask==='T'?mkF(r,{hf:q=>qh(q)+' s',stem,correct:T,cands:[Q(w,2),Q(1,w),Q(2*w),Q(w),Q(4,w)],sol:`Chu kì T = ${fr('2π','ω')} = ${fr('2π',(w===1?'':w)+'π')} = ${qh(T)} (s).`,chk:()=>near(Math.cos(w*Math.PI*(1.3+qv(T))),Math.cos(w*Math.PI*1.3))})
    :mkNum(r,{stem,correct:A,f:v=>`${fmt(v)} cm`,ok:c=>c>0,cands:[2*A,A/2,w,A+w].filter(z=>Number.isInteger(z)),sol:`Biên độ là |${neg?MINUS:''}${A}| = ${A} (cm) (biên độ luôn dương).`,chk:()=>A>0});
});
TLN11n('t11p-3-wave',1,'TH',[3],r=>{
  const H=r.pick([40,50,60,75,90,120]),p=r.pick([2,3,4,5,6,8,10]),ask=r.chance(.5);
  return{kind:'tln',stem:`Khi một cơn sóng biển đi qua một cái cọc ngoài khơi, chiều cao của mực nước được mô hình hoá bởi ${I('h')}(${I('t')}) = ${H} cos(${fr('π',p)}${I('t')}), trong đó ${I('h')}(${I('t')}) là độ cao (cm) so với mực nước biển trung bình tại thời điểm ${I('t')} giây. ${ask?'Tìm chu kì của sóng (đơn vị: giây).':'Tìm chiều cao của sóng (khoảng cách theo phương thẳng đứng giữa đáy và đỉnh sóng, đơn vị: cm).'}`,
    ans:ask?2*p:2*H,unit:ask?'s':'cm',sol:ask?`Chu kì T = ${fr('2π',fr('π',p))} = ${2*p} (s).`:`h(t) đạt lớn nhất ${H} (đỉnh) và nhỏ nhất −${H} (đáy) nên chiều cao sóng là ${H} − (−${H}) = ${2*H} (cm).`,
    chk:()=>ask?near(Math.cos(Math.PI/p*(1+2*p)),Math.cos(Math.PI/p)):H*2===2*H};
});
TLN11n('t11p-3-mm',1,'VD',[3],r=>{
  for(;;){const a=r.nz(-6,6),b=r.nz(-6,6),c=r.int(-5,5);if(a===b)continue;
    /* y = a sin²x + b cos²x + c = b + c + (a − b) sin²x */
    const M=Math.max(a,b)+c,m=Math.min(a,b)+c,ask=r.chance(.5),ans=ask?M+m:M-m;
    return{kind:'tln',stem:`Gọi ${I('M')}, ${I('m')} lần lượt là giá trị lớn nhất, giá trị nhỏ nhất của hàm số ${I('y')} = ${a===1?'':a===-1?MINUS:sg(a)}sin${sup(2)}${X11} ${b<0?MINUS:'+'} ${Math.abs(b)===1?'':Math.abs(b)}cos${sup(2)}${X11}${c?(c>0?' + ':' '+MINUS+' ')+Math.abs(c):''}. Tính ${ask?`${I('M')} + ${I('m')}`:`${I('M')} − ${I('m')}`}.`,ans,unit:'',
      sol:`y = ${sg(b)}(sin²x + cos²x) ${a-b<0?MINUS:'+'} ${Math.abs(a-b)}sin²x${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''} = ${sg(b+c)} ${a-b<0?MINUS:'+'} ${Math.abs(a-b)}sin²x. Vì 0 ≤ sin²x ≤ 1 nên M = ${sg(M)}, m = ${sg(m)}. Vậy ${ask?'M + m':'M − m'} = ${sg(ans)}.`,
      chk:()=>{let mn=1e9,mx=-1e9;for(let i=0;i<=360;i++){const x=i*Math.PI/180,v=a*Math.sin(x)**2+b*Math.cos(x)**2+c;mn=Math.min(mn,v);mx=Math.max(mx,v)}return near(mx,M,1e-9)&&near(mn,m,1e-9)}}}
});
DS11n('ds11p-3-tan',1,'NB',[3],r=>{
  const tan=r.chance(.5),f=tan?'tan':'cot',p2=fr('π',2);
  const it=tan?[
    [`Tập xác định của hàm số ${I('y')} = tan ${X11} là ℝ \\ {${p2} + ${K}π, ${K} ∈ ℤ}.`,`Tập xác định của hàm số ${I('y')} = tan ${X11} là ℝ \\ {${K}π, ${K} ∈ ℤ}.`,'tan x xác định khi cos x ≠ 0 ⟺ x ≠ π/2 + kπ.'],
    [`Hàm số ${I('y')} = tan ${X11} là hàm số lẻ.`,`Hàm số ${I('y')} = tan ${X11} là hàm số chẵn.`,'tan(−x) = −tan x.'],
    [`Hàm số ${I('y')} = tan ${X11} tuần hoàn với chu kì π.`,`Hàm số ${I('y')} = tan ${X11} tuần hoàn với chu kì 2π.`,'tan(x + π) = tan x và π là số dương nhỏ nhất có tính chất này.'],
    [`Hàm số ${I('y')} = tan ${X11} đồng biến trên khoảng (${MINUS}${p2}; ${p2}).`,`Hàm số ${I('y')} = tan ${X11} nghịch biến trên khoảng (${MINUS}${p2}; ${p2}).`,'Đồ thị y = tan x đi lên trên mỗi khoảng (−π/2 + kπ; π/2 + kπ).']]
   :[[`Tập xác định của hàm số ${I('y')} = cot ${X11} là ℝ \\ {${K}π, ${K} ∈ ℤ}.`,`Tập xác định của hàm số ${I('y')} = cot ${X11} là ℝ \\ {${p2} + ${K}π, ${K} ∈ ℤ}.`,'cot x xác định khi sin x ≠ 0 ⟺ x ≠ kπ.'],
    [`Hàm số ${I('y')} = cot ${X11} là hàm số lẻ.`,`Hàm số ${I('y')} = cot ${X11} là hàm số chẵn.`,'cot(−x) = −cot x.'],
    [`Hàm số ${I('y')} = cot ${X11} tuần hoàn với chu kì π.`,`Hàm số ${I('y')} = cot ${X11} tuần hoàn với chu kì 2π.`,'cot(x + π) = cot x và π là số dương nhỏ nhất có tính chất này.'],
    [`Hàm số ${I('y')} = cot ${X11} nghịch biến trên khoảng (0; π).`,`Hàm số ${I('y')} = cot ${X11} đồng biến trên khoảng (0; π).`,'Đồ thị y = cot x đi xuống trên mỗi khoảng (kπ; π + kπ).']];
  return mkDS(r,{stem:`Xét hàm số ${I('y')} = ${f} ${X11}. Xét tính đúng sai của các khẳng định sau:`,items:it.map(([t,ff,w])=>({t,f:ff,why:w})),
    chk:()=>{const g=tan?Math.tan:x=>1/Math.tan(x);return near(g(-.7),-g(.7))&&near(g(.7+Math.PI),g(.7),1e-9)&&(tan?g(.5)>g(.2):g(.5)<g(.2))}});
});
TL11n('tl11p-3-fun',1,'TH',[3],r=>{
  const f=r.pick(PAR2_11.filter(z=>z.par!=='không chẵn, không lẻ')),a=r.int(2,5),b=r.nz(-3,3),sh=r.pick([Q(1,3),Q(1,6),Q(1,4)]);
  return{kind:'tl',title:'Hàm số lượng giác',parts:[
    {pts:.5,html:`Xét tính chẵn, lẻ của hàm số ${f.h}.`},
    {pts:.5,html:`Tìm tập giá trị của hàm số ${I('y')} = ${a}sin(${X11} − ${radH(sh)}) ${b<0?MINUS:'+'} ${Math.abs(b)}.`}],
    sol:[ptxt([[`Tập xác định D đối xứng (x ∈ D ⟹ −x ∈ D).`,.25],[`f(−x) = ${f.par==='chẵn'?'f(x)':'−f(x)'} với mọi x ∈ D nên hàm số ${f.par}.`,.25]]),
      ptxt([[`Vì −1 ≤ sin(x − ${radH(sh)}) ≤ 1 nên ${-a} ≤ ${a}sin(x − ${radH(sh)}) ≤ ${a}.`,.25],[`Suy ra ${b-a} ≤ y ≤ ${b+a}; tập giá trị là [${sg(b-a)}; ${sg(b+a)}].`,.25]])],
    chk:()=>(f.par==='chẵn'?near(f.f(-.8),f.f(.8)):near(f.f(-.8),-f.f(.8)))&&near(a*Math.sin(Math.PI/2)+b,b+a)};
});

/* ======================= Bài 4: Phương trình lượng giác cơ bản ======================= */
/* a·f(x) = c với nghiệm đặc biệt; f ∈ {cos, tan, cot} */
N11n('k11p-4-lin',1,'TH',[4],r=>{
  const p2=fr('π',2);
  const C=r.pick([
    ['cos',`2cos ${X11} = ${MINUS}${rt(2)}`,`cos ${X11} = ${MINUS}${fr(rt(2),2)}`,`${X11} = ±${fr('3π',4)} + ${K}2π`,[`${X11} = ±${fr('π',4)} + ${K}2π`,`${X11} = ${fr('3π',4)} + ${K}π`,`${X11} = ±${fr('3π',4)} + ${K}π`],x=>2*Math.cos(x)+Math.SQRT2,[3*Math.PI/4,-3*Math.PI/4]],
    ['cos',`2cos ${X11} − 1 = 0`,`cos ${X11} = ${fr(1,2)}`,`${X11} = ±${fr('π',3)} + ${K}2π`,[`${X11} = ±${fr('π',6)} + ${K}2π`,`${X11} = ${fr('π',3)} + ${K}π`,`${X11} = ±${fr('2π',3)} + ${K}2π`],x=>2*Math.cos(x)-1,[Math.PI/3,-Math.PI/3]],
    ['tan',`${rt(3)} tan ${X11} = 1`,`tan ${X11} = ${fr(rt(3),3)}`,`${X11} = ${fr('π',6)} + ${K}π`,[`${X11} = ${fr('π',3)} + ${K}π`,`${X11} = ${fr('π',6)} + ${K}2π`,`${X11} = ±${fr('π',6)} + ${K}π`],x=>SQ3*Math.tan(x)-1,[Math.PI/6]],
    ['tan',`tan ${X11} + ${rt(3)} = 0`,`tan ${X11} = ${MINUS}${rt(3)}`,`${X11} = ${MINUS}${fr('π',3)} + ${K}π`,[`${X11} = ${fr('π',3)} + ${K}π`,`${X11} = ${MINUS}${fr('π',6)} + ${K}π`,`${X11} = ${MINUS}${fr('π',3)} + ${K}2π`],x=>Math.tan(x)+SQ3,[-Math.PI/3]],
    ['cot',`${rt(3)} cot ${X11} + 1 = 0`,`cot ${X11} = ${MINUS}${fr(rt(3),3)}`,`${X11} = ${MINUS}${fr('π',3)} + ${K}π`,[`${X11} = ${fr('π',3)} + ${K}π`,`${X11} = ${MINUS}${fr('π',6)} + ${K}π`,`${X11} = ${fr('2π',3)} + ${K}2π`],x=>SQ3/Math.tan(x)+1,[-Math.PI/3]],
    ['cot',`cot ${X11} = 1`,`cot ${X11} = 1`,`${X11} = ${fr('π',4)} + ${K}π`,[`${X11} = ${MINUS}${fr('π',4)} + ${K}π`,`${X11} = ${fr('π',4)} + ${K}2π`,`${X11} = ${p2} + ${K}π`],x=>1/Math.tan(x)-1,[Math.PI/4]]]);
  return mkTxt(r,{stem:`Nghiệm của phương trình ${C[1]} là (với ${K} ∈ ℤ)`,correct:C[3],wrongs:C[4],sol:`${C[1]} ⟺ ${C[2]} ⟺ ${C[3]} (${K} ∈ ℤ).`,
    chk:()=>C[6].every(x=>near(C[5](x),0,1e-9)&&near(C[5](x+(C[0]==='cos'?2:1)*Math.PI),0,1e-9))});
});
N11n('k11p-4-neg',1,'TH',[4],r=>{
  const fn=r.pick(['sin','cos']),a=r.int(2,7);let b;do{b=r.int(1,9)}while(b===a);
  const ax=`${a}${X11}`,bx=`${b===1?'':b}${X11}`;
  const ok=fn==='sin'?`sin ${ax} = sin(${MINUS}${bx})`:`cos ${ax} = cos(π − ${bx})`;
  const wr=fn==='sin'?[`sin ${ax} = sin(π − ${bx})`,`sin ${ax} = sin ${bx}`,`sin ${ax} = sin(${fr('π',2)} − ${bx})`]:[`cos ${ax} = cos ${bx}`,`cos ${ax} = cos(${MINUS}${bx})`,`cos ${ax} = cos(${fr('π',2)} − ${bx})`];
  const F=fn==='sin'?Math.sin:Math.cos;
  return mkTxt(r,{stem:`Phương trình ${fn} ${ax} = ${MINUS}${fn} ${bx} tương đương với phương trình nào sau đây?`,correct:ok,wrongs:wr,
    sol:fn==='sin'?`−sin u = sin(−u) nên phương trình ⟺ ${ok}.`:`−cos u = cos(π − u) nên phương trình ⟺ ${ok}.`,
    chk:()=>{const x=.37,ok1=fn==='sin'?near(-Math.sin(b*x),Math.sin(-b*x)):near(-Math.cos(b*x),Math.cos(Math.PI-b*x));return ok1&&!near(-F(b*x),fn==='sin'?Math.sin(Math.PI-b*x):Math.cos(b*x),1e-6)}});
});
TLN11n('t11p-4-pass',1,'VD',[4],r=>{
  for(;;){const A=r.int(2,6),w=r.pick([2,3,4,5]),ph=r.pick([Q(1,6),Q(1,3),Q(1,4),Q(1,2)]),T0=r.int(3,8);
    /* x = A cos(wt − φ) = 0 ⟺ wt − φ = π/2 + kπ */
    const ts=[];for(let k=-5;k<40;k++){const t=(Math.PI/2+radV(ph)+k*Math.PI)/w;if(t>=0&&t<=T0)ts.push(t)}
    if(ts.some(t=>Math.abs(t-T0)<.02||t<.02))continue;
    const ans=ts.length,kmin=Math.ceil(((0)*w-Math.PI/2-radV(ph))/Math.PI-1e-9),kmax=Math.floor((T0*w-Math.PI/2-radV(ph))/Math.PI+1e-9);
    return{kind:'tln',stem:`Một vật dao động điều hoà quanh vị trí cân bằng theo phương trình ${I('x')} = ${A}cos(${w}${I('t')} − ${radH(ph)}), trong đó ${I('t')} tính bằng giây, ${I('x')} tính bằng cm. Trong khoảng thời gian từ 0 đến ${T0} giây, vật đi qua vị trí cân bằng bao nhiêu lần?`,ans,unit:'lần',
      sol:`Vật qua vị trí cân bằng khi x = 0 ⟺ cos(${w}t − ${radH(ph)}) = 0 ⟺ ${w}t − ${radH(ph)} = ${fr('π',2)} + kπ ⟺ t = ${radH(qdiv(qadd(ph,Q(1,2)),Q(w)))} + ${fr('kπ',w)}. Điều kiện 0 ≤ t ≤ ${T0} cho ${kmin} ≤ k ≤ ${kmax} (k ∈ ℤ), có ${ans} giá trị. Vậy vật qua vị trí cân bằng ${ans} lần.`,
      chk:()=>kmax-kmin+1===ans&&ts.every(t=>near(A*Math.cos(w*t-radV(ph)),0,1e-9))}}
});
TLN11n('t11p-4-cannon',1,'VD',[4],r=>{
  for(;;){const v0=r.pick([400,450,500,550,600]),D=r.int(8,30)*1000,g=9.8,s=D*g/(v0*v0);if(s>=.98)continue;
    const al=Math.asin(s)/2*180/Math.PI,[ans,lt]=lam4(al,2,1);if(Math.abs(al*100-Math.floor(al*100)-.5)<.03)continue;
    return{kind:'tln',stem:`Một quả đạn pháo được bắn ra khỏi nòng với vận tốc ban đầu ${I('v')}₀ = ${v0} m/s, hợp với phương ngang góc ${AL11}. Bỏ qua sức cản không khí, tầm xa của quả đạn là ${I('d')} = ${fr(I('v')+'₀²·sin 2'+AL11,I('g'))} với ${I('g')} = 9,8 m/s². Tìm góc bắn ${AL11} (đơn vị: độ, 0° &lt; ${AL11} &lt; 45°) để quả đạn trúng mục tiêu cách vị trí đặt pháo ${fmtTh11(D)} m (làm tròn kết quả đến ${lt}).`,ans,unit:'°',
      sol:`sin 2α = ${fr('d·g','v₀²')} = ${fr(`${fmtTh11(D)}·9,8`,`${v0}²`)} ≈ ${fmtAns(Math.round(s*1e4)/1e4)}. Với 0° &lt; 2α &lt; 90°: 2α ≈ ${fmt(r2(2*al))}° ⟹ α ≈ ${fmt(ans)}°.`,
      chk:()=>near(v0*v0*Math.sin(2*al*Math.PI/180)/g,D,1e-6)}}
});
const fmtTh11=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
DS11n('ds11p-4-cos',1,'TH',[4],r=>{
  const C=r.pick([[Q(1,3),fr(1,2),.5],[Q(1,4),fr(rt(2),2),Math.SQRT2/2],[Q(1,6),fr(rt(3),2),SQ3/2],[Q(2,3),MINUS+fr(1,2),-.5],[Q(3,4),MINUS+fr(rt(2),2),-Math.SQRT2/2]]);
  const al=C[0],lo=r.pick([[0,'[0; 2π]',2*Math.PI],[-Math.PI,'[−π; π]',Math.PI]]),sols=solveTrig('cos',C[2],lo[0],lo[2]);
  const sum=sols.reduce((s,x)=>s+x,0),sumQ=Q(Math.round(sum/Math.PI*12),12);
  return mkDS(r,{stem:`Cho phương trình cos ${X11} = ${C[1]}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Phương trình tương đương với cos ${X11} = cos ${radH(al)}.`,f:`Phương trình tương đương với cos ${X11} = cos ${radH(qsub(Q(1),al))}.`,why:`cos ${radH(al)} = ${C[1]}.`},
    {t:`Nghiệm của phương trình là ${X11} = ±${radH(al)} + ${K}2π (${K} ∈ ℤ).`,f:`Nghiệm của phương trình là ${X11} = ±${radH(al)} + ${K}π (${K} ∈ ℤ).`,why:`cos x = cos α ⟺ x = ±α + k2π.`},
    {t:`Trên đoạn ${lo[1]}, phương trình có đúng ${sols.length} nghiệm.`,f:`Trên đoạn ${lo[1]}, phương trình có đúng ${sols.length+1} nghiệm.`,why:`Các nghiệm thuộc ${lo[1]}: ${sols.map(x=>radH(Q(Math.round(x/Math.PI*12),12))).join('; ')}.`},
    {t:`Tổng các nghiệm của phương trình trên đoạn ${lo[1]} bằng ${radH(sumQ)}.`,f:`Tổng các nghiệm của phương trình trên đoạn ${lo[1]} bằng ${radH(qadd(sumQ,Q(1)))}.`,why:`Tổng = ${sols.map(x=>radH(Q(Math.round(x/Math.PI*12),12))).join(' + ')} = ${radH(sumQ)}.`}],
    chk:()=>near(Math.cos(radV(al)),C[2])&&near(sum,radV(sumQ),1e-9)&&sols.every(x=>near(Math.cos(x),C[2]))});
});
TL11n('tl11p-4-eq',1,'TH',[4],r=>{
  const a=r.int(2,5);let b;do{b=r.int(2,9)}while(b===a);
  const C=r.pick([[`2cos ${X11} = ${MINUS}${rt(2)}`,`cos x = −${fr(rt(2),2)} = cos ${fr('3π',4)}`,`x = ±${fr('3π',4)} + k2π`],[`${rt(3)} tan ${X11} − 1 = 0`,`tan x = ${fr(rt(3),3)} = tan ${fr('π',6)}`,`x = ${fr('π',6)} + kπ`],[`2sin ${X11} + 1 = 0`,`sin x = −${fr(1,2)} = sin(−${fr('π',6)})`,`x = −${fr('π',6)} + k2π hoặc x = ${fr('7π',6)} + k2π`]]);
  const s=a+b,d=Math.abs(a-b);
  return{kind:'tl',title:'Phương trình lượng giác cơ bản',parts:[{pts:.5,html:`Giải phương trình ${C[0]}.`},{pts:.5,html:`Giải phương trình cos ${a}${X11} = ${MINUS}cos ${b}${X11}.`}],
    sol:[ptxt([[`${C[0]} ⟺ ${C[1]}`,.25],[`⟺ ${C[2]} (k ∈ ℤ).`,.25]]),
      ptxt([[`cos ${a}x = −cos ${b}x ⟺ cos ${a}x = cos(π − ${b}x)`,.25],[`⟺ ${a}x = π − ${b}x + k2π hoặc ${a}x = −π + ${b}x + k2π ⟺ x = ${fr('π',s)} + ${fr('k2π',s)} hoặc x = ${fr('π',d)} + ${fr('k2π',d)} (k ∈ ℤ).`,.25]])],
    chk:()=>{const x1=Math.PI/s,x2=Math.PI/d;return near(Math.cos(a*x1),-Math.cos(b*x1))&&near(Math.cos(a*x2),-Math.cos(b*x2))}};
});

/* ======================= Bài 5: Dãy số ======================= */
const UNn=U(I('n'));
N11n('k11p-5-gen',2,'TH',[5],r=>{
  const m=r.pick([3,4,5,6,7]),rem=r.int(1,m-1),kind=r.int(0,1);
  const desc=kind?`các số nguyên dương chia cho ${m} dư ${rem}, sắp xếp theo thứ tự tăng dần`:`các số nguyên dương chia hết cho ${m}, sắp xếp theo thứ tự tăng dần`;
  const ok=kind?`${UNn} = ${m}${I('n')} ${rem-m<0?MINUS:'+'} ${Math.abs(rem-m)}`:`${UNn} = ${m}${I('n')}`;
  const wr=kind?[`${UNn} = ${m}${I('n')} + ${rem}`,`${UNn} = ${rem}${I('n')} + ${m}`,`${UNn} = ${m}${I('n')} ${MINUS} ${rem}`,`${UNn} = ${m}${I('n')} + ${m-rem}`,`${UNn} = ${rem}${I('n')}`]:[`${UNn} = ${I('n')} + ${m}`,`${UNn} = ${m}${I('n')} ${MINUS} ${m}`,`${UNn} = ${m}${I('n')} + 1`];
  const f=n=>kind?m*n+rem-m:m*n;
  return mkTxt(r,{stem:`Dãy số tăng ${UN} gồm tất cả ${desc}. Số hạng tổng quát của dãy số là`,correct:ok,wrongs:wr,
    sol:`Các số hạng đầu: ${[1,2,3,4].map(f).join('; ')}; … Số hạng thứ n là ${ok.replace(UNn,'u<sub>n</sub>')}.`,
    chk:()=>[1,2,3,4,5].every(n=>f(n)>0&&(kind?f(n)%m===rem:f(n)%m===0))&&f(2)-f(1)===m&&(kind?f(1)===rem:f(1)===m)});
});
N11n('k11p-5-bound',2,'TH',[5],r=>{
  const n=I('n'),B=[[`${UNn} = sin ${n}`,'b'],[`${UNn} = ${fr(n+' + 1',n)}`,'b'],[`${UNn} = ${fr(1,n+sup(2)+' + 1')}`,'b'],[`${UNn} = (${MINUS}1)${sup(n)}`,'b'],[`${UNn} = ${fr('2'+n+' + 1',n+' + 3')}`,'b'],
    [`${UNn} = ${n} ${MINUS} 1`,'l'],[`${UNn} = ${n}${sup(2)} + 1`,'l'],[`${UNn} = 2${sup(n)}`,'l'],[`${UNn} = ${MINUS}3${n} + 2`,'u'],[`${UNn} = ${MINUS}${n}${sup(2)}`,'u'],[`${UNn} = (${MINUS}1)${sup(n)}·${n}${sup(2)}`,'n']];
  const want=r.pick(['b','l']),ok=r.pick(B.filter(z=>z[1]===want)),wr=r.shuffle(B.filter(z=>want==='b'?z[1]!=='b':(z[1]==='u'||z[1]==='n'))).slice(0,3);
  return mkTxt(r,{stem:want==='b'?'Trong các dãy số sau, dãy số nào bị chặn?':'Trong các dãy số sau, dãy số nào bị chặn dưới nhưng không bị chặn trên?',correct:ok[0],wrongs:wr.map(z=>z[0]),
    sol:want==='b'?`Dãy ${ok[0]} có mọi số hạng nằm giữa hai số cố định nên bị chặn; các dãy còn lại không bị chặn trên hoặc không bị chặn dưới.`:`Dãy ${ok[0]} có u<sub>n</sub> ≥ u<sub>1</sub> với mọi n nhưng tăng lên vô hạn; các dãy còn lại không bị chặn dưới.`,
    chk:()=>ok[1]===want&&wr.every(z=>want==='b'?z[1]!=='b':z[1]==='u'||z[1]==='n')});
});
TLN11n('t11p-5-rec',2,'TH',[5],r=>{
  const v=r.int(0,2);let u1,a,b,k,seq;
  if(v===0){u1=r.int(1,3);k=5;seq=[u1];for(let n=2;n<=k;n++)seq.push(n*seq[n-2])}
  else if(v===1){u1=r.nz(-3,3);a=r.pick([2,3]);b=r.nz(-4,4);k=r.int(4,5);seq=[u1];for(let n=2;n<=k;n++)seq.push(a*seq[n-2]+b)}
  else{u1=r.int(1,3);let u2=r.int(1,4);k=r.int(6,8);seq=[u1,u2];for(let n=3;n<=k;n++)seq.push(seq[n-2]+seq[n-3])}
  const sys=v===0?cases(`${U(1)} = ${u1}`,`${UNn} = ${I('n')}·${U(I('n')+' − 1')} với ${I('n')} ≥ 2`):v===1?cases(`${U(1)} = ${sg(u1)}`,`${UNn} = ${a}${U(I('n')+' − 1')} ${b<0?MINUS:'+'} ${Math.abs(b)} với ${I('n')} ≥ 2`):cases(`${U(1)} = ${seq[0]}, ${U(2)} = ${seq[1]}`,`${UNn} = ${U(I('n')+' − 1')} + ${U(I('n')+' − 2')} với ${I('n')} ≥ 3`);
  return{kind:'tln',stem:`Cho dãy số ${UN} xác định bởi ${sys}. Tính ${U(k)}.`,ans:seq[k-1],unit:'',
    sol:`Tính lần lượt: ${seq.map((x,i)=>`${U(i+1)} = ${sg(x)}`).join('; ')}. Vậy ${U(k)} = ${sg(seq[k-1])}.`,
    chk:()=>{let x=v===2?[seq[0],seq[1]]:[seq[0]];for(let n=x.length+1;n<=k;n++)x.push(v===0?n*x[n-2]:v===1?a*x[n-2]+b:x[n-2]+x[n-3]);return x[k-1]===seq[k-1]&&(v!==0||seq[k-1]===u1*120)}};
});
TLN11n('t11p-5-loan',2,'VD',[5],r=>{
  const P=r.pick([50,60,80,100,120]),pay=r.pick([2,3,4,5]),rt_=r.pick([0.5,0.6,0.8,1]),m=r.int(3,6);
  let A=P;const seq=[A];for(let i=1;i<=m;i++){A=A*(1+rt_/100)-pay;seq.push(A)}
  const [ans,lt]=lam4(A,2,1);
  return{kind:'tln',stem:`Chị Hương vay trả góp ${P} triệu đồng, mỗi tháng trả ${pay} triệu đồng; lãi suất ${fmt(rt_)}% mỗi tháng tính trên số tiền còn nợ. Gọi ${I('A')}${sub(I('n'))} là số tiền còn nợ (triệu đồng) sau ${I('n')} tháng (${I('A')}₀ = ${P}). Biết ${I('A')}${sub(I('n'))} = ${I('A')}${sub(I('n')+' − 1')}·${dec11(1+rt_/100)} − ${pay} với ${I('n')} ≥ 1. Tính ${I('A')}${sub(m)} (làm tròn kết quả đến ${lt}).`,ans,unit:'triệu đồng',
    sol:`Tính lần lượt: ${seq.map((x,i)=>`A${sub(i)} ≈ ${fmt(r2(x))}`).join('; ')}. Vậy A${sub(m)} ≈ ${fmt(ans)} (triệu đồng).`,
    chk:()=>{const q=1+rt_/100;return near(P*q**m-pay*(q**m-1)/(q-1),A,1e-7)}};
});
DS11n('ds11p-5-rec',2,'TH',[5],r=>{
  let u1,k;do{u1=r.nz(-4,8);k=r.nz(-4,4)}while(u1===k);
  const u=n=>(u1-k)*2**(n-1)+k,inc=u1>k;
  return mkDS(r,{stem:`Cho dãy số ${UN} xác định bởi ${U(1)} = ${sg(u1)} và ${U(I('n')+' + 1')} = 2${UNn} ${k<0?'+':MINUS} ${Math.abs(k)} với ${I('n')} ≥ 1. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${U(2)} = ${sg(u(2))}.`,f:`${U(2)} = ${sg(u(2)+r.pick([-2,2]))}.`,why:`u₂ = 2·(${sg(u1)}) ${k<0?'+':'−'} ${Math.abs(k)} = ${sg(u(2))}.`},
    {t:`${U(4)} = ${sg(u(4))}.`,f:`${U(4)} = ${sg(2*u(4))}.`,why:`u₃ = ${sg(u(3))}, u₄ = ${sg(u(4))}.`},
    {t:`Dãy số ${UN} là dãy số ${inc?'tăng':'giảm'}.`,f:`Dãy số ${UN} là dãy số ${inc?'giảm':'tăng'}.`,why:`Đặt v<sub>n</sub> = u<sub>n</sub> ${k<0?'+':'−'} ${Math.abs(k)} thì v<sub>n+1</sub> = 2v<sub>n</sub>, v₁ = ${sg(u1-k)} ${inc?'&gt;':'&lt;'} 0; u<sub>n+1</sub> − u<sub>n</sub> = v<sub>n</sub> ${inc?'&gt;':'&lt;'} 0.`},
    {t:`${UNn} = ${sg(u1-k)}·2${sup(I('n')+' − 1')} ${k<0?MINUS:'+'} ${Math.abs(k)} với mọi ${I('n')} ≥ 1.`,f:`${UNn} = ${sg(u1-k)}·2${sup(I('n'))} ${k<0?MINUS:'+'} ${Math.abs(k)} với mọi ${I('n')} ≥ 1.`,why:`v<sub>n</sub> = v₁·2<sup>n−1</sup> nên u<sub>n</sub> = ${sg(u1-k)}·2<sup>n−1</sup> ${k<0?'−':'+'} ${Math.abs(k)}.`}],
    chk:()=>{let x=u1;for(let n=1;n<6;n++){if(x!==u(n))return false;x=2*x-k}return (u(3)>u(2))===inc}});
});
TL11n('tl11p-5-mono',2,'TH',[5],r=>{
  let a,b,c;do{a=r.int(1,4);b=r.nz(-5,5);c=r.int(1,4)}while(a*c===b);
  const D=a*c-b,u=n=>(a*n+b)/(n+c),inc=D>0,Uq=n=>Q(a*n+b,n+c);
  const un=`${UNn} = ${fr(`${a===1?'':a}${I('n')} ${b<0?MINUS:'+'} ${Math.abs(b)}`,`${I('n')} + ${c}`)}`;
  return{kind:'tl',title:'Dãy số',parts:[{pts:.5,html:`Cho dãy số ${UN} với ${un}. Viết ba số hạng đầu và xét tính tăng, giảm của dãy số.`},{pts:.5,html:`Chứng minh dãy số ${UN} bị chặn.`}],
    sol:[ptxt([[`${U(1)} = ${qh(Uq(1))}; ${U(2)} = ${qh(Uq(2))}; ${U(3)} = ${qh(Uq(3))}.`,.25],[`u<sub>n</sub> = ${a} ${D<0?'+':'−'} ${fr(Math.abs(D),'n + '+c)} nên u<sub>n+1</sub> − u<sub>n</sub> = ${fr(sg(D),`(n + ${c+1})(n + ${c})`)} ${inc?'&gt;':'&lt;'} 0: dãy số ${inc?'tăng':'giảm'}.`,.25]]),
      ptxt([[`Dãy ${inc?'tăng':'giảm'} nên u<sub>n</sub> ${inc?'≥':'≤'} u₁ = ${qh(Uq(1))}.`,.25],[`Mặt khác u<sub>n</sub> = ${a} ${D<0?'+':'−'} ${fr(Math.abs(D),'n + '+c)} ${inc?'&lt;':'&gt;'} ${a}. Vậy ${inc?`${qh(Uq(1))} ≤ u<sub>n</sub> &lt; ${a}`:`${a} &lt; u<sub>n</sub> ≤ ${qh(Uq(1))}`}: dãy bị chặn.`,.25]])],
    chk:()=>[1,2,3,4,5,9].every(n=>inc?u(n+1)>u(n):u(n+1)<u(n))&&[1,5,40].every(n=>near(u(n),a-D/(n+c),1e-12))};
});

/* ======================= Bài 9: Số đặc trưng của mẫu số liệu ghép nhóm ======================= */
const GRP9P=[
  {col:'Thời gian (phút)',what:'thời gian (phút) truy cập Internet mỗi buổi tối của',who:'học sinh',a:9.5,h:3,u:'phút'},
  {col:'Tuổi thọ (năm)',what:'tuổi thọ (năm) của',who:'bình ắc quy ô tô',a:2,h:.5,u:'năm',cnt:'Số bình'},
  {col:'Thời gian ngủ (giờ)',what:'thời gian ngủ (giờ) một buổi tối của',who:'học sinh khối 11',a:4,h:1,u:'giờ'},
  {col:'Cân nặng (kg)',what:'cân nặng (kg) của',who:'học sinh lớp 11D',a:40.5,h:5,u:'kg'},
  {col:'Chiều cao (cm)',what:'chiều cao (cm) của',who:'học sinh lớp 11A',a:150,h:5,u:'cm'},
  {col:'Quãng đường (km)',what:'quãng đường (km) từ nhà đến nơi làm việc của',who:'công nhân',a:0,h:5,u:'km',cnt:'Số công nhân'}];
function grp9p(r,k){
  for(;;){const T=r.pick(GRP9P),f=Array.from({length:k||r.pick([5,6])},()=>r.int(2,15)),n=f.reduce((s,x)=>s+x,0),mx=Math.max(...f);
    if(f.filter(x=>x===mx).length>1||n%4)continue;
    const lo=i=>Math.round((T.a+i*T.h)*100)/100,hi=i=>lo(i+1);
    return{T,h:T.h,a:T.a,k:f.length,f,n,lo,hi,label:i=>`[${fmt(lo(i))}; ${fmt(hi(i))})`,
      table:()=>tableHTML([T.col,...f.map((_,i)=>`[${fmt(lo(i))}; ${fmt(hi(i))})`)],[[T.cnt||'Số '+(T.who.includes('học sinh')?'học sinh':'người'),...f]])}}
}
const grp9Stem=D=>`Bảng sau cho biết ${D.T.what} ${D.n} ${D.T.who}:${D.table()}`;
const cum9=D=>D.f.map((_,j)=>D.f.slice(0,j+1).reduce((s,x)=>s+x,0));
N11n('k11p-9-adj',3,'NB',[8,9],r=>{
  const w=r.pick([10,5,20]),start=r.pick([0,10,20,40]),i=r.int(1,3),lo=start+i*w,hi=lo+w-1;
  const ok=`[${fmt(lo-.5)}; ${fmt(hi+.5)})`;
  return mkTxt(r,{stem:`Điểm thi (thang điểm 100, làm tròn đến hàng đơn vị) của một nhóm thí sinh được ghép thành các nhóm ${start}–${start+w-1}; ${start+w}–${start+2*w-1}; … Sau khi hiệu chỉnh để được mẫu số liệu ghép nhóm dạng các nửa khoảng liên tiếp, nhóm ${lo}–${hi} trở thành`,
    correct:ok,wrongs:[`[${lo}; ${hi})`,`[${lo}; ${hi+1})`,`[${fmt(lo-.5)}; ${fmt(hi-.5)})`,`[${fmt(lo+.5)}; ${fmt(hi+.5)})`],
    sol:`Hai nhóm liên tiếp cách nhau 1 đơn vị nên ta lùi đầu mút trái 0,5 và tăng đầu mút phải 0,5: nhóm ${lo}–${hi} trở thành ${ok}.`,chk:()=>near(hi+.5-(lo-.5),w)});
});
TLN11n('t11p-9-q1',3,'VD',[9],r=>{
  const D=grp9p(r),ask=r.pick([['Q1',D.n/4,'tứ phân vị thứ nhất Q₁'],['Q3',3*D.n/4,'tứ phân vị thứ ba Q₃'],['Me',D.n/2,'trung vị']]),v=quantile(D,ask[1]),[ans,lt]=lam4(v,2,1),{i,before}=cumIdx(D,ask[1]);
  const q=ask[0]==='Q1'?`Hãy ước lượng: 75% số ${D.T.who} trong mẫu có ${D.T.what.split(' (')[0].replace(/ của$/,'')} ít nhất là bao nhiêu ${D.T.u}?`:ask[0]==='Q3'?`Hãy ước lượng: 25% số ${D.T.who} trong mẫu có ${D.T.what.split(' (')[0].replace(/ của$/,'')} từ bao nhiêu ${D.T.u} trở lên?`:`Tính trung vị của mẫu số liệu ghép nhóm.`;
  return{kind:'tln',stem:`${grp9Stem(D)}${q} (Làm tròn kết quả đến ${lt}.)`,ans,unit:D.T.u,
    sol:`Cỡ mẫu n = ${D.n}; cần tìm ${ask[2]} ứng với vị trí ${fmt(ask[1])}. Tần số tích luỹ: ${cum9(D).join('; ')} ⟹ nhóm chứa ${ask[2]} là ${D.label(i)}. Giá trị cần tìm = ${fmt(D.lo(i))} + ${fr(`${fmt(ask[1])} − ${before}`,D.f[i])}·${fmt(D.h)} ≈ ${fmt(ans)}.`,
    chk:()=>near(v,D.lo(i)+(ask[1]-before)/D.f[i]*D.h)&&v>=D.lo(i)-1e-9&&v<=D.hi(i)+1e-9};
});
TLN11n('t11p-9-cmp',3,'VD',[9],r=>{
  for(;;){const a=r.pick([4,5,40,150]),h=r.pick(a<10?[1]:[5]),k=5,f1=Array.from({length:k},()=>r.int(2,13)),f2=Array.from({length:k},()=>r.int(2,13));
    const mid=i=>a+i*h+h/2,mean=f=>f.reduce((s,x,i)=>s+x*mid(i),0)/f.reduce((s,x)=>s+x,0),d=mean(f1)-mean(f2),ans=r2(Math.abs(d));
    if(Math.abs(d)<.05||Math.abs(Math.abs(d)*100-Math.floor(Math.abs(d)*100)-.5)<.02)continue;
    const ctx=a<10?['Thời gian ngủ (giờ)','thời gian ngủ một buổi tối','giờ']:a===40?['Cân nặng (kg)','cân nặng','kg']:['Chiều cao (cm)','chiều cao','cm'];
    const lab=i=>`[${fmt(a+i*h)}; ${fmt(a+(i+1)*h)})`;
    const tb=tableHTML([ctx[0],'Số học sinh nam','Số học sinh nữ'],f1.map((x,i)=>[lab(i),x,f2[i]]));
    return{kind:'tln',stem:`Khảo sát ${ctx[1]} của một số học sinh khối 11, thu được bảng sau:${tb}Số trung bình của nhóm học sinh nam lớn hơn hay nhỏ hơn của nhóm học sinh nữ bao nhiêu ${ctx[2]}? Tính hiệu (số lớn trừ số nhỏ) của hai số trung bình (làm tròn kết quả đến hàng phần trăm).`,ans,unit:ctx[2],
      sol:`Giá trị đại diện các nhóm: ${f1.map((_,i)=>fmt(mid(i))).join('; ')}. Nam: x̄ = ${fr(f1.map((x,i)=>`${x}·${fmt(mid(i))}`).join(' + '),f1.reduce((s,x)=>s+x,0))} ≈ ${fmt(r2(mean(f1)))}; nữ: x̄ ≈ ${fmt(r2(mean(f2)))}. Hiệu (tính từ giá trị chưa làm tròn) ≈ ${fmt(ans)} (${d>0?'nam lớn hơn':'nữ lớn hơn'}).`,
      chk:()=>near(Math.abs(mean(f1)-mean(f2)),Math.abs(d))&&Math.abs(ans-Math.abs(d))<=.005}}
});
DS11n('ds11p-9-grp',3,'VD',[9],r=>{
  const D=grp9p(r,5),m=meanOf(D),M=modeOf(D),Me=quantile(D,D.n/2),Q1=quantile(D,D.n/4),{i:iQ3}=cumIdx(D,3*D.n/4);
  const alt=v=>r2(v+r.pick([-1,1])*D.h/2);
  return mkDS(r,{stem:`${grp9Stem(D)}Xét tính đúng sai của các khẳng định sau (các số làm tròn đến hàng phần trăm):`,items:[
    {t:`Số trung bình của mẫu số liệu xấp xỉ ${fmt(r2(m))}.`,f:`Số trung bình của mẫu số liệu xấp xỉ ${fmt(alt(m))}.`,why:`x̄ = ${fr(D.f.map((x,i)=>`${x}·${fmt(D.lo(i)+D.h/2)}`).join(' + '),D.n)} ≈ ${fmt(r2(m))}.`},
    {t:`Mốt của mẫu số liệu xấp xỉ ${fmt(r2(M.v))}.`,f:`Mốt của mẫu số liệu xấp xỉ ${fmt(alt(M.v))}.`,why:`Nhóm chứa mốt ${D.label(M.p)}; M₀ ≈ ${fmt(r2(M.v))}.`},
    {t:`Trung vị của mẫu số liệu xấp xỉ ${fmt(r2(Me))}.`,f:`Trung vị của mẫu số liệu xấp xỉ ${fmt(alt(Me))}.`,why:`Tần số tích luỹ ${cum9(D).join('; ')}; Mₑ ≈ ${fmt(r2(Me))}.`},
    {t:`Nhóm chứa tứ phân vị thứ ba là ${D.label(iQ3)}.`,f:`Nhóm chứa tứ phân vị thứ ba là ${D.label(iQ3===0?1:iQ3-1)}.`,why:`Vị trí ${fmt(3*D.n/4)} thuộc nhóm ${D.label(iQ3)} (Q₁ ≈ ${fmt(r2(Q1))}).`}],
    chk:()=>Q1<=Me+1e-9&&near(m,D.f.reduce((s,x,i)=>s+x*(D.lo(i)+D.h/2),0)/D.n)&&M.v>=D.lo(M.p)-1e-9&&M.v<=D.hi(M.p)+1e-9});
});
TL11n('tl11p-9-grp',3,'TH',[9],r=>{
  const D=grp9p(r,5),m=meanOf(D),M=modeOf(D),Q1=quantile(D,D.n/4),Q3=quantile(D,3*D.n/4),c1=cumIdx(D,D.n/4),c3=cumIdx(D,3*D.n/4);
  return{kind:'tl',title:'Mẫu số liệu ghép nhóm',parts:[{pts:.5,html:`${grp9Stem(D)}Tính số trung bình và mốt của mẫu số liệu (làm tròn đến hàng phần trăm).`},{pts:.5,html:`Tìm các tứ phân vị Q₁, Q₃ của mẫu số liệu và nêu ý nghĩa.`}],
    sol:[ptxt([[`x̄ = ${fr(D.f.map((x,i)=>`${x}·${fmt(D.lo(i)+D.h/2)}`).join(' + '),D.n)} ≈ ${fmt(r2(m))}.`,.25],[`Nhóm chứa mốt ${D.label(M.p)}: M₀ ≈ ${fmt(r2(M.v))}.`,.25]]),
      ptxt([[`Tần số tích luỹ: ${cum9(D).join('; ')}. Q₁ thuộc nhóm ${D.label(c1.i)}: Q₁ = ${fmt(D.lo(c1.i))} + ${fr(`${fmt(D.n/4)} − ${c1.before}`,D.f[c1.i])}·${fmt(D.h)} ≈ ${fmt(r2(Q1))}; Q₃ thuộc nhóm ${D.label(c3.i)}: Q₃ = ${fmt(D.lo(c3.i))} + ${fr(`${fmt(3*D.n/4)} − ${c3.before}`,D.f[c3.i])}·${fmt(D.h)} ≈ ${fmt(r2(Q3))}.`,.25],
        [`Ý nghĩa: khoảng 25% số ${D.T.who} có giá trị dưới ${fmt(r2(Q1))} ${D.T.u}, khoảng 25% có giá trị từ ${fmt(r2(Q3))} ${D.T.u} trở lên.`,.25]])],
    chk:()=>Q1<=Q3&&near(Q1,D.lo(c1.i)+(D.n/4-c1.before)/D.f[c1.i]*D.h)};
});

/* ======================= Bài 10: Đường thẳng và mặt phẳng trong không gian ======================= */
TLN11n('t11p-10-planes',4,'TH',[10],r=>{
  const v=r.int(0,2);
  if(v===0){const n=r.int(4,8);return{kind:'tln',stem:`Trong không gian cho ${n} điểm phân biệt, trong đó không có bốn điểm nào cùng thuộc một mặt phẳng. Có bao nhiêu mặt phẳng phân biệt đi qua ba trong số ${n} điểm đã cho?`,ans:cmb11(n,3),unit:'',
    sol:`Ba điểm không thẳng hàng xác định một mặt phẳng; bốn điểm bất kì không đồng phẳng nên mỗi bộ ba điểm cho một mặt phẳng khác nhau. Số mặt phẳng là C${sub(n)}${sup(3)} = ${cmb11(n,3)}.`,chk:()=>cmb11(n,3)===n*(n-1)*(n-2)/6}}
  const n=r.int(3,10),what=r.pick(['cạnh','mặt']),ans=v===1?(what==='cạnh'?2*n:n+1):(what==='cạnh'?3*n:n+2);
  return{kind:'tln',stem:`${v===1?`Một hình chóp có đáy là đa giác ${n} cạnh`:`Một hình lăng trụ có đáy là đa giác ${n} cạnh`}. Hình ${v===1?'chóp':'lăng trụ'} đó có bao nhiêu ${what}?`,ans,unit:'',
    sol:v===1?(what==='cạnh'?`Hình chóp có ${n} cạnh đáy và ${n} cạnh bên: ${2*n} cạnh.`:`Hình chóp có ${n} mặt bên và 1 mặt đáy: ${n+1} mặt.`):(what==='cạnh'?`Hình lăng trụ có 2·${n} cạnh đáy và ${n} cạnh bên: ${3*n} cạnh.`:`Hình lăng trụ có ${n} mặt bên và 2 mặt đáy: ${n+2} mặt.`),
    chk:()=>ans>0};
});
N11n('k11p-10-int',4,'TH',[10],r=>{
  const [A,B,C,D]=r.pick([['A','B','C','D'],['S','A','B','C']]),k=r.pick([2,3]);
  return mkTxt(r,{stem:`Cho tứ diện ${A}${B}${C}${D}. Gọi ${I('M')}, ${I('N')} lần lượt là trung điểm của ${A}${C}, ${B}${C}; ${I('P')} là điểm trên cạnh ${B}${D} sao cho ${B}${I('P')} = ${k}${I('P')}${D}. Giao điểm của đường thẳng ${C}${D} và mặt phẳng (${I('MNP')}) là giao điểm của ${C}${D} với đường thẳng`,
    correct:`${I('NP')}`,wrongs:[`${I('MN')}`,`${I('MP')}`,`${A}${B}`,`${B}${D}`],
    sol:`MN là đường trung bình của tam giác ${A}${B}${C}. NP và ${C}${D} cùng nằm trong mặt phẳng (${B}${C}${D}) và không song song (vì ${B}P : P${D} = ${k} ≠ 1 = ${B}N : N${C}) nên cắt nhau tại E. E ∈ NP ⊂ (MNP) và E ∈ ${C}${D}, vậy E là giao điểm cần tìm.`,chk:()=>k!==1});
});
DS11n('ds11p-10-gt',4,'TH',[10],r=>{
  const M=I('M'),N=I('N');
  return mkDS(r,{stem:`Cho hình chóp tứ giác S.ABCD có hai đường thẳng AB và CD cắt nhau tại ${N}; ${M} là một điểm thuộc cạnh SC (${M} khác S, C). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm ${N} thuộc mặt phẳng (SCD).`,f:`Điểm ${N} không thuộc mặt phẳng (SCD).`,why:`N ∈ CD ⊂ (SCD).`},
    {t:`Giao tuyến của hai mặt phẳng (SAB) và (SCD) là đường thẳng S${N}.`,f:`Giao tuyến của hai mặt phẳng (SAB) và (SCD) là đường thẳng SA.`,why:`S và N là hai điểm chung của (SAB) và (SCD).`},
    {t:`Giao tuyến của hai mặt phẳng (AB${M}) và (SCD) là đường thẳng ${M}${N}.`,f:`Giao tuyến của hai mặt phẳng (AB${M}) và (SCD) là đường thẳng ${M}D.`,why:`M và N (N ∈ AB) là hai điểm chung của (ABM) và (SCD).`},
    {t:`Đường thẳng A${M} nằm trong mặt phẳng (SAC).`,f:`Đường thẳng A${M} nằm trong mặt phẳng (SAB).`,why:`A, M đều thuộc (SAC) nên AM ⊂ (SAC); M ∉ (SAB).`}],chk:()=>true});
});
N11n('k11p-10-real',4,'NB',[10],r=>{
  const C=r.pick([['Vì sao các giá đỡ máy ảnh, giá treo tranh thường được thiết kế có ba chân?','Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng'],
    ['Vì sao khay đồ ăn cần được bưng bằng ít nhất ba ngón tay (đặt không thẳng hàng)?','Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng'],
    ['Vì sao đường cắt của bàn cắt giấy (dao có một đầu cố định vào mặt bàn) luôn là đường thẳng?','Hai mặt phẳng phân biệt có điểm chung thì giao nhau theo một đường thẳng'],
    ['Vì sao cánh cửa được giữ cố định khi hít cửa nam châm hút vào (cửa đã gắn với khung qua bản lề)?','Có duy nhất một mặt phẳng đi qua một đường thẳng và một điểm không thuộc đường thẳng đó']]);
  const all=['Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng','Hai mặt phẳng phân biệt có điểm chung thì giao nhau theo một đường thẳng','Có duy nhất một mặt phẳng đi qua một đường thẳng và một điểm không thuộc đường thẳng đó','Nếu một đường thẳng có hai điểm thuộc một mặt phẳng thì mọi điểm của nó đều thuộc mặt phẳng đó','Có bốn điểm không cùng thuộc một mặt phẳng'];
  return mkTxt(r,{stem:`${C[0]} Tính chất nào sau đây giải thích điều đó?`,correct:C[1],wrongs:r.shuffle(all.filter(z=>z!==C[1])),sol:`${C[1]}.`,chk:()=>all.includes(C[1])});
});

/* ======================= Bài 15: Giới hạn của dãy số ======================= */
N11n('k11p-15-conj',5,'TH',[15],r=>{
  const a=r.nz(-8,8),c=r.int(-5,5),v=Q(a,2);
  const inner=`${I('n')}${sup(2)} ${a<0?MINUS:'+'} ${Math.abs(a)===1?'':Math.abs(a)}${I('n')}${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''}`;
  return mkF(r,{stem:`${lim('n','+∞')} (${rt(inner)} ${MINUS} ${I('n')}) bằng`,correct:v,cands:[Q(a),Q(-a,2),Q(0),Q(a,4),Q(c,2)],
    sol:`Nhân liên hợp: ${rt(inner)} − n = ${fr(`${sg(a)}n${c?` ${c<0?'−':'+'} ${Math.abs(c)}`:''}`,`${rt(inner)} + n`)}; chia tử và mẫu cho n, giới hạn bằng ${fr(sg(a),'1 + 1')} = ${qh(v)}.`,
    chk:()=>near(Math.sqrt(1e12+a*1e6+c)-1e6,qv(v),1e-4)});
});
N11n('k11p-15-inf',5,'NB',[15],r=>{
  const a=r.nz(-4,4),k=r.pick([2,3]),b=r.nz(-6,6),c=r.int(-5,5);
  const ex=`${a===1?'':a===-1?MINUS:sg(a)}${I('n')}${sup(k)} ${b<0?MINUS:'+'} ${Math.abs(b)}${I('n')}${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''}`;
  const ok=a>0?'+∞':'−∞';
  return mkTxt(r,{stem:`${lim('n','+∞')} (${ex}) bằng`,correct:ok,wrongs:[a>0?'−∞':'+∞','0',sg(a)],
    sol:`${ex} = n${sup(k)}(${sg(a)} ${b<0?'−':'+'} ${fr(Math.abs(b),'n'+(k>2?sup(k-1):''))}${c?` ${c<0?'−':'+'} ${fr(Math.abs(c),'n'+sup(k))}`:''}); n${sup(k)} → +∞ và biểu thức trong ngoặc → ${sg(a)} ${a>0?'&gt;':'&lt;'} 0 nên giới hạn bằng ${ok}.`,
    chk:()=>Math.sign(a*1e6**k+b*1e6+c)===Math.sign(a)});
});
N11n('k11p-15-ops',5,'NB',[15],r=>{
  let a,b,p,q;do{a=r.int(1,6);b=r.int(1,6);p=r.nz(-3,3);q=r.nz(-3,3)}while(p*a+q*b===0);
  const num=p*a+q*b,den=a+b,v=Q(num,den),un=U(I('n')),vn=`${I('v')}${sub(I('n'))}`;
  return mkF(r,{stem:`Cho hai dãy số (${un}), (${vn}) với ${lim('n','+∞')} ${un} = ${a} và ${lim('n','+∞')} ${vn} = ${b}. Giá trị của ${lim('n','+∞')} ${fr(`${p===1?'':p===-1?MINUS:sg(p)}${un} ${q<0?MINUS:'+'} ${Math.abs(q)===1?'':Math.abs(q)}${vn}`,`${un} + ${vn}`)} bằng`,correct:v,
    cands:[Q(p+q,2),Q(num),Q(p*a-q*b,den),Q(num,a*b),Q(den,num||1)],sol:`Theo quy tắc tính giới hạn: ${fr(`${sg(p)}·${a} ${q<0?'−':'+'} ${Math.abs(q)}·${b}`,`${a} + ${b}`)} = ${qh(v)}.`,chk:()=>near(qv(v),(p*a+q*b)/(a+b))});
});
TLN11n('t11p-15-drug',5,'VD',[15],r=>{
  for(;;){const d=r.pick([100,120,150,200,250]),p=r.pick([5,10,15,20,25]),ask=r.chance(.5),k=r.int(4,7),q=p/100;
    const v=ask?d*(1-q**k)/(1-q):d/(1-q),[ans,lt]=lam4(v,2,0);if(Math.abs(v*100-Math.floor(v*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Một bệnh nhân hằng ngày uống một viên thuốc ${d} mg. Sau mỗi ngày, trước lần uống tiếp theo, lượng thuốc cũ trong cơ thể chỉ còn lại ${p}%. ${ask?`Tính lượng thuốc (mg) có trong cơ thể ngay sau khi uống viên thuốc của ngày thứ ${k}`:'Ước tính lượng thuốc (mg) có trong cơ thể ngay sau khi uống thuốc nếu bệnh nhân dùng thuốc trong một thời gian dài'} (làm tròn kết quả đến ${lt}).`,ans,unit:'mg',
      sol:ask?`Sau khi uống viên thứ n, lượng thuốc là ${d}(1 + ${fmt(q)} + ${fmt(q)}² + … + ${fmt(q)}${sup('n−1')}) — tổng n số hạng của cấp số nhân. Với n = ${k}: ${d}·${fr(`1 − ${fmt(q)}${sup(k)}`,`1 − ${fmt(q)}`)} ≈ ${fmt(ans)} (mg).`:`Lượng thuốc tiến tới tổng cấp số nhân lùi vô hạn ${d}(1 + ${fmt(q)} + ${fmt(q)}² + …) = ${fr(d,`1 − ${fmt(q)}`)} ≈ ${fmt(ans)} (mg).`,
      chk:()=>{let s=0;for(let i=0;i<(ask?k:400);i++)s=s*q+d;return near(s,v,1e-6)}}}
});
TLN11n('t11p-15-alt',5,'TH',[15],r=>{
  const q=r.pick([2,3,4,5]),a=r.pick([1,2,3,4,5,6,7,8,9].filter(x=>x%q)),sgn=r.chance(.6)?-1:1,S=Q(a*q,q-sgn),ans=r2(qv(S));
  const t=(i)=>i===0?String(a):`${fr(a,q**i)}`;
  return{kind:'tln',stem:`Tính tổng ${I('S')} = ${t(0)} ${sgn<0?MINUS:'+'} ${t(1)} + ${t(2)} ${sgn<0?MINUS:'+'} ${t(3)} + … ${sgn<0?`+ (${MINUS}1)${sup(I('n')+' − 1')}`:'+'}${fr(a,q+sup(I('n')+' − 1'))} + …${Number.isInteger(qv(S))?'':' (làm tròn kết quả đến hàng phần trăm)'}.`,ans,unit:'',
    sol:`S là tổng của cấp số nhân lùi vô hạn với u₁ = ${a}, công bội ${sgn<0?MINUS:''}${fr(1,q)} (|q| &lt; 1): S = ${fr(a,`1 ${sgn<0?'+':'−'} ${fr(1,q)}`)} = ${qh(S)}${Number.isInteger(qv(S))?'':` ≈ ${fmt(ans)}`}.`,
    chk:()=>{let s=0,t_=a;for(let i=0;i<200;i++){s+=t_;t_*=sgn/q}return near(s,qv(S),1e-9)&&Math.abs(ans-qv(S))<=.005}};
});
TL11n('tl11p-15-lim',5,'TH',[15],r=>{
  const a=r.nz(-6,6),c=r.int(1,6),d=r.int(1,9),e=r.int(1,9),k=r.int(2,3);
  const rep=k===2?`${d}${e}`:`${d}${e}${(d+e)%10}`,num=Number(rep),den=Number('9'.repeat(k)),fq=Q(num,den),w=r.int(1,4),tot=qadd(Q(w),fq);
  return{kind:'tl',title:'Giới hạn của dãy số',parts:[{pts:.5,html:`Tính ${lim('n','+∞')} (${rt(`${I('n')}${sup(2)} ${a<0?MINUS:'+'} ${Math.abs(a)}${I('n')} + ${c}`)} ${MINUS} ${I('n')}).`},{pts:.5,html:`Viết số thập phân vô hạn tuần hoàn ${w},(${rep}) = ${w},${rep}${rep}… dưới dạng phân số tối giản.`}],
    sol:[ptxt([[`${rt(`n² ${a<0?'−':'+'} ${Math.abs(a)}n + ${c}`)} − n = ${fr(`${sg(a)}n + ${c}`,`${rt(`n² ${a<0?'−':'+'} ${Math.abs(a)}n + ${c}`)} + n`)} = ${fr(`${sg(a)} + ${fr(c,'n')}`,`${rt(`1 ${a<0?'−':'+'} ${fr(Math.abs(a),'n')} + ${fr(c,'n²')}`)} + 1`)}.`,.25],[`Vậy giới hạn bằng ${fr(sg(a),'1 + 1')} = ${qh(Q(a,2))}.`,.25]]),
      ptxt([[`${w},(${rep}) = ${w} + ${fr(num,'10'+sup(k))} + ${fr(num,'10'+sup(2*k))} + … = ${w} + ${fr(fr(num,'10'+sup(k)),`1 − ${fr(1,'10'+sup(k))}`)} = ${w} + ${fr(num,den)}`,.25],[`= ${qh(tot)}.`,.25]])],
    chk:()=>near(qv(tot),w+num/den)&&near(Math.sqrt(1e12+a*1e6+c)-1e6,a/2,1e-4)};
});

/* ======================= Bài 16: Giới hạn của hàm số ======================= */
N11n('k11p-16-abs',5,'TH',[16],r=>{
  let a,b;do{a=r.nz(-4,5);b=r.nz(-4,5)}while(a===b);
  const side=r.pick(['+','−']),v=side==='+'?a-b:b-a;
  const top=`${X11}${sup(2)}${a+b?` ${a+b>0?MINUS:'+'} ${Math.abs(a+b)===1?'':Math.abs(a+b)}${X11}`:''} ${a*b<0?MINUS:'+'} ${Math.abs(a*b)}`;
  return mkNum(r,{stem:`Cho hàm số ${I('g')}(${X11}) = ${fr(top,`|${X11} ${a<0?'+':MINUS} ${Math.abs(a)}|`)}. Giá trị của ${lim(X11,`${sg(a)}<sup>${side}</sup>`)} ${I('g')}(${X11}) bằng`,correct:v,ok:()=>true,cands:[-v,0,a+b,a*b,v+1],
    sol:`${top} = (x ${a<0?'+':'−'} ${Math.abs(a)})(x ${b<0?'+':'−'} ${Math.abs(b)}). Khi x → ${sg(a)}${sup(side)} thì x ${a<0?'+':'−'} ${Math.abs(a)} ${side==='+'?'&gt;':'&lt;'} 0 nên |x ${a<0?'+':'−'} ${Math.abs(a)}| = ${side==='+'?'':'−('}x ${a<0?'+':'−'} ${Math.abs(a)}${side==='+'?'':')'}; g(x) = ${side==='+'?'':'−('}x ${b<0?'+':'−'} ${Math.abs(b)}${side==='+'?'':')'} → ${sg(v)}.`,
    chk:()=>{const x=a+(side==='+'?1e-7:-1e-7);return near((x-a)*(x-b)/Math.abs(x-a),v,1e-5)}});
});
N11n('k11p-16-oneinf',5,'TH',[16],r=>{
  const a=r.nz(-5,5),c=r.nz(-6,6),side=r.pick(['+','−']),pos=(c>0)===(side==='+');
  return mkTxt(r,{stem:`${lim(X11,`${sg(a)}<sup>${side}</sup>`)} ${fr(sg(c),`${X11} ${a<0?'+':MINUS} ${Math.abs(a)}`)} bằng`,correct:pos?'+∞':'−∞',wrongs:[pos?'−∞':'+∞','0',sg(c)],
    sol:`Khi x → ${sg(a)}${sup(side)} thì x ${a<0?'+':'−'} ${Math.abs(a)} → 0 và x ${a<0?'+':'−'} ${Math.abs(a)} ${side==='+'?'&gt;':'&lt;'} 0; tử bằng ${sg(c)} ${c>0?'&gt;':'&lt;'} 0 nên giới hạn bằng ${pos?'+∞':'−∞'}.`,
    chk:()=>Math.sign(c/((a+(side==='+'?1e-9:-1e-9))-a))===(pos?1:-1)});
});
TLN11n('t11p-16-inf',5,'TH',[16],r=>{
  const b=r.nz(-9,9),c=r.int(1,9),ans=b/2;
  return{kind:'tln',stem:`Tính ${lim(X11,'+∞')} (${rt(`${X11}${sup(2)} ${b<0?MINUS:'+'} ${Math.abs(b)===1?'':Math.abs(b)}${X11} + ${c}`)} ${MINUS} ${X11}).`,ans,unit:'',
    sol:`Nhân liên hợp: ${fr(`${sg(b)}x + ${c}`,`${rt(`x² ${b<0?'−':'+'} ${Math.abs(b)}x + ${c}`)} + x`)}; chia tử và mẫu cho x (x &gt; 0) được giới hạn ${fr(sg(b),2)} = ${fmt(ans)}.`,
    chk:()=>near(Math.sqrt(1e12+b*1e6+c)-1e6,ans,1e-4)};
});
TL11n('tl11p-16-side',5,'VD',[16],r=>{
  let a,b;do{a=r.nz(-4,5);b=r.nz(-4,5)}while(a===b);
  const s=a+b,p=a*b,top=`${X11}${sup(2)}${s?` ${s>0?MINUS:'+'} ${Math.abs(s)===1?'':Math.abs(s)}${X11}`:''} ${p<0?MINUS:'+'} ${Math.abs(p)}`,xa=`${X11} ${a<0?'+':MINUS} ${Math.abs(a)}`,xb=`x ${b<0?'+':'−'} ${Math.abs(b)}`;
  return{kind:'tl',title:'Giới hạn của hàm số',parts:[{pts:.5,html:`Tính ${lim(X11,sg(a))} ${fr(top,xa)}.`},{pts:.5,html:`Cho hàm số ${I('g')}(${X11}) = ${fr(top,`|${xa}|`)}. Tính ${lim(X11,`${sg(a)}<sup>+</sup>`)} ${I('g')}(${X11}) và ${lim(X11,`${sg(a)}<sup>−</sup>`)} ${I('g')}(${X11}). Hàm số ${I('g')}(${X11}) có giới hạn khi ${X11} → ${sg(a)} không?`}],
    sol:[ptxt([[`${fr(top,xa)} = ${fr(`(x ${a<0?'+':'−'} ${Math.abs(a)})(${xb})`,xa)} = ${xb} (x ≠ ${sg(a)}).`,.25],[`Giới hạn bằng ${sg(a)} ${b<0?'+':'−'} ${Math.abs(b)} = ${sg(a-b)}.`,.25]]),
      ptxt([[`x → ${sg(a)}⁺: |${xa}| = ${xa} nên g(x) = ${xb} → ${sg(a-b)}; x → ${sg(a)}⁻: |${xa}| = −(${xa}) nên g(x) = −(${xb}) → ${sg(b-a)}.`,.25],[`Hai giới hạn một bên khác nhau (${sg(a-b)} ≠ ${sg(b-a)}) nên g(x) không có giới hạn khi x → ${sg(a)}.`,.25]])],
    chk:()=>{const e=1e-7,g=x=>(x-a)*(x-b)/Math.abs(x-a);return near(g(a+e),a-b,1e-5)&&near(g(a-e),b-a,1e-5)&&a!==b}};
});

/* ======================= Bài 18: Luỹ thừa với số mũ thực ======================= */
TLN11n('t11p-18-expr',6,'TH',[18],r=>{
  const a=r.pick([2,3,4,5]),k=r.pick([2,3]),b=r.pick([8,27,64,125]),cb=Math.round(Math.cbrt(b)),m=r.pick([2,4]),c=r.pick([16,81,625]),qr=Math.round(c**.25),e=r.pick([1,3]),s=r.pick([1,-1]);
  const ans=a**k+s*cb**2-qr**e;
  return{kind:'tln',stem:`Tính giá trị của biểu thức ${I('A')} = (${fr(1,a)})${sup(MINUS+k)} ${s>0?'+':MINUS} ${b}${sup(fr(2,3))} ${MINUS} ${c}${sup(fr(e,4))}.`,ans,unit:'',
    sol:`(${fr(1,a)})${sup('−'+k)} = ${a}${sup(k)} = ${a**k}; ${b}${sup('2/3')} = (${rt(b).replace('√','∛')})² = ${cb}² = ${cb*cb}; ${c}${sup(e+'/4')} = ${qr}${sup(e)} = ${qr**e}. Vậy A = ${a**k} ${s>0?'+':'−'} ${cb*cb} − ${qr**e} = ${sg(ans)}.`,
    chk:()=>near(Math.pow(1/a,-k)+s*Math.pow(b,2/3)-Math.pow(c,e/4),ans,1e-9)};
});
N11n('k11p-18-sci',6,'NB',[18],r=>{
  const big=r.chance(.5),d=r.int(11,99),e=r.int(4,9),mant=(d/10).toFixed(1).replace('.',',');
  const num=big?`${d}${'0'.repeat(e-1)}`.replace(/\B(?=(\d{3})+(?!\d))/g,' '):`0,${'0'.repeat(e-1)}${d}`;
  const ex=big?e:-e,ok=`${mant}·10${sup(sg(ex))}`;
  return mkTxt(r,{stem:`Số ${num} được viết dưới dạng kí hiệu khoa học (${I('a')}·10${sup(I('m'))} với 1 ≤ ${I('a')} &lt; 10, ${I('m')} ∈ ℤ) là`,correct:ok,
    wrongs:[`${mant}·10${sup(sg(ex+(big?1:-1)))}`,`${mant}·10${sup(sg(ex-(big?1:-1)))}`,`${d}·10${sup(sg(ex-1))}`,`${mant}·10${sup(sg(-ex))}`],
    sol:`${num} = ${mant}·10${sup(sg(ex))}.`,chk:()=>near(d/10*Math.pow(10,ex),big?d*Math.pow(10,e-1):d*Math.pow(10,-e-1),1e-9*Math.pow(10,ex))});
});
N11n('k11p-18-root',6,'NB',[18],r=>{
  const C=r.pick([[3,-64,-4],[3,-27,-3],[3,-125,-5],[5,-32,-2],[3,-8,-2],[4,16,2],[4,81,3],[5,243,3],[3,216,6]]);
  const [n,a,v]=C,rad=`<span class="rt">${n===3?'∛':n===4?'∜':sup(n)+'√'}<span class="ov">${sg(a)}</span></span>`;
  return mkNum(r,{stem:`Giá trị của ${rad} bằng`,correct:v,ok:()=>true,cands:[-v,a/n,v*v,v+1,v-1],sol:`(${sg(v)})${sup(n)} = ${sg(a)} nên ${rad} = ${sg(v)}.`,chk:()=>v**n===a});
});
TLN11n('t11p-18-period',6,'VD',[18],r=>{
  for(;;){const P=r.pick([50,80,100,120,150,200]),rr=r.pick([4,4.5,5,5.5,6,6.5]),[n,kt]=r.pick([[2,'6 tháng'],[4,'3 tháng'],[12,'1 tháng']]),N=r.int(2,5);
    const v=P*(1+rr/100/n)**(n*N),[ans,lt]=lam4(v,2,0);if(Math.abs(v*100-Math.floor(v*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Nếu gửi số tiền gốc ${I('P')} với lãi suất năm ${I('r')}, tính lãi ${I('n')} lần trong một năm (lãi kép), thì sau ${I('N')} năm tổng số tiền nhận được là ${I('A')} = ${I('P')}(1 + ${fr(I('r'),I('n'))})${sup(I('nN'))}. Bác An gửi ${P} triệu đồng theo kì hạn ${kt} với lãi suất không đổi ${fmt(rr)}% một năm. Tính số tiền (triệu đồng) bác An nhận được sau ${N} năm (làm tròn kết quả đến ${lt}).`,ans,unit:'triệu đồng',
      sol:`n = ${n}, r = ${dec11(rr/100)}: A = ${P}(1 + ${fr(dec11(rr/100),n)})${sup(n*N)} ≈ ${fmt(ans)} (triệu đồng).`,chk:()=>{let A=P;for(let i=0;i<n*N;i++)A*=1+rr/100/n;return near(A,v,1e-7)}}}
});
TLN11n('t11p-18-pop',6,'VD',[18],r=>{
  for(;;){const P=r.int(8,40),T=r.pick([25,30,35,40]),t=r.int(10,30),v=P*2**(t/T),ans=r1(v);if(t%T===0||Math.abs(v*10-Math.floor(v*10)-.5)<.03)continue;
    return{kind:'tln',stem:`Năm 2021, dân số của một quốc gia khoảng ${P} triệu người. Người ta ước tính dân số này tăng gấp đôi sau mỗi ${T} năm, khi đó dân số sau ${I('t')} năm kể từ năm 2021 là ${I('A')} = ${P}·2${sup(fr(I('t'),T))} (triệu người). Ước tính dân số của quốc gia đó sau ${t} năm (đơn vị: triệu người, làm tròn kết quả đến hàng phần mười).`,ans,unit:'triệu người',
      sol:`A = ${P}·2${sup(fr(t,T))} ≈ ${fmt(ans)} (triệu người).`,chk:()=>near(P*Math.pow(2,t/T),v)}}
});

/* ======================= Bài 19: Lôgarit ======================= */
N11n('k11p-19-chg',6,'TH',[19],r=>{
  let p,m,n;do{p=r.pick([2,3,5]);m=r.int(2,4);n=r.nz(-5,6)}while(n%m===0);
  const a=p**m,xh=n>0?String(p**n):fr(1,p**(-n)),v=Q(n,m);
  return mkF(r,{stem:`Giá trị của ${lg(a,xh)} bằng`,correct:v,cands:[Q(m,n),Q(-n,m),Q(n*m),Q(n,m*2),Q(n+1,m)],
    sol:`${lg(a,xh)} = log${sub(`${p}${sup(m)}`)} ${p}${sup(sg(n))} = ${fr(sg(n),m)}·log${sub(p)} ${p} = ${qh(v)}.`,chk:()=>near(Math.log(n>0?p**n:1/p**(-n))/Math.log(a),qv(v),1e-9)});
});
TLN11n('t11p-19-chain',6,'TH',[19],r=>{
  const b=r.pick([2,3]),e=r.pick(b===2?[3,4]:[2]),end=b**e,terms=[];for(let k=b;k<end;k++)terms.push(lg(k,k+1));
  const show=terms.length>5?[...terms.slice(0,3),'…',terms[terms.length-1]]:terms;
  return{kind:'tln',stem:`Tính giá trị của biểu thức ${I('A')} = ${show.join(' · ')}.`,ans:e,unit:'',
    sol:`Dùng log${sub('a')} b · log${sub('b')} c = log${sub('a')} c liên tiếp: A = ${lg(b,end)} = ${lg(b,`${b}${sup(e)}`)} = ${e}.`,chk:()=>{let s=1;for(let k=b;k<end;k++)s*=Math.log(k+1)/Math.log(k);return near(s,e,1e-9)}};
});
TLN11n('t11p-19-app',6,'TH',[19],r=>{
  const v=r.int(0,2);
  if(v===0){for(;;){const a=r.pick([1.5,2,2.5,3,4,5,6,8]),k=r.int(3,9),ph=k-Math.log10(a),ans=r2(ph);if(Math.abs(ph*100-Math.floor(ph*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Độ pH của một dung dịch được tính theo công thức pH = ${MINUS}log[H${sup('+')}], trong đó [H${sup('+')}] là nồng độ ion hydrogen (mol/lít). Tính độ pH của dung dịch có [H${sup('+')}] = ${fmt(a)}·10${sup(MINUS+k)} mol/lít (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`pH = −log(${fmt(a)}·10${sup('−'+k)}) = ${k} − log ${fmt(a)} ≈ ${fmt(ans)}.`,chk:()=>near(-Math.log10(a*Math.pow(10,-k)),ph,1e-9)}}}
  if(v===1){const m=r.int(2,9),ans=10*(12-m);
    return{kind:'tln',stem:`Mức cường độ âm ${I('L')} (dB) của âm thanh có cường độ ${I('I')} (W/m²) được định nghĩa là ${I('L')} = 10 log${fr(I('I'),I('I')+'₀')}, trong đó ${I('I')}₀ = 10${sup('−12')} W/m². Tính mức cường độ âm của âm thanh có cường độ ${I('I')} = 10${sup(MINUS+m)} W/m².`,ans,unit:'dB',
      sol:`L = 10 log${fr(`10${sup('−'+m)}`,`10${sup('−12')}`)} = 10 log 10${sup(12-m)} = ${ans} (dB).`,chk:()=>near(10*Math.log10(Math.pow(10,-m)/1e-12),ans,1e-9)}}
  for(;;){const h=r.pick([1200,2500,3143,4000,5000,6000,8850]),p=Math.pow(10,5-h/15500),ans=Math.round(p);if(Math.abs(p-Math.floor(p)-.5)<.05)continue;
    return{kind:'tln',stem:`Độ cao ${I('a')} (mét) so với mực nước biển và áp suất không khí ${I('p')} (Pa) liên hệ theo công thức ${I('a')} = 15 500(5 ${MINUS} log ${I('p')}). Tính áp suất không khí tại độ cao ${fmtTh11(h)} m (làm tròn kết quả đến hàng đơn vị).`,ans,unit:'Pa',
      sol:`log p = 5 − ${fr(fmtTh11(h),'15 500')} ⟹ p = 10${sup(`5 − ${h}/15 500`)} ≈ ${fmtTh11(ans)} (Pa).`,chk:()=>near(15500*(5-Math.log10(p)),h,1e-6)}}
});
DS11n('ds11p-19-ab',6,'TH',[19],r=>{
  const [b,x,y]=r.pick([[2,3,5],[2,3,7],[3,2,5],[5,2,3]]),A=I('a'),B=I('b'),k=r.int(1,2);
  return mkDS(r,{stem:`Cho ${lg(b,x)} = ${A} và ${lg(b,y)} = ${B}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${lg(b,x*x*y)} = 2${A} + ${B}.`,f:`${lg(b,x*x*y)} = ${A}${sup(2)}${B}.`,why:`log(x²y) = 2log x + log y.`},
    {t:`${lg(b,x*y*b**k)} = ${k} + ${A} + ${B}.`,f:`${lg(b,x*y*b**k)} = ${k}${A}${B}.`,why:`${x*y*b**k} = ${b}${sup(k)}·${x}·${y} nên log${sub(b)} = ${k} + a + b.`},
    {t:`${lg(x,y)} = ${fr(B,A)}.`,f:`${lg(x,y)} = ${B} ${MINUS} ${A}.`,why:`Đổi cơ số: log${sub(x)} ${y} = ${fr(`log${sub(b)} ${y}`,`log${sub(b)} ${x}`)} = ${fr('b','a')}.`},
    {t:`${lg(b,fr(x,y))} = ${A} ${MINUS} ${B}.`,f:`${lg(b,fr(x,y))} = ${fr(A,B)}.`,why:`log(x/y) = log x − log y.`}],
    chk:()=>{const a=Math.log(x)/Math.log(b),bb=Math.log(y)/Math.log(b),L=t=>Math.log(t)/Math.log(b);return near(L(x*x*y),2*a+bb)&&near(L(x*y*b**k),k+a+bb)&&near(Math.log(y)/Math.log(x),bb/a)&&near(L(x/y),a-bb)}});
});
TL11n('tl11p-19-log',6,'TH',[19],r=>{
  const b=r.pick([2,3,5]),m=r.int(2,3),c=r.int(2,4),k=b**c,v1=r.int(1,3);
  const A=`2${lg(b,rt(X11))} + ${lg(b,`(${b**2}${X11}${sup(2)})`)} ${MINUS} ${lg(b,b**2)}`;
  return{kind:'tl',title:'Lôgarit',parts:[{pts:.5,html:`Tính ${I('P')} = ${lg(b,b**(c+v1))} + ${lg(b,fr(1,b**v1))} ${MINUS} ${lg(k,b)}.`},{pts:.5,html:`Với ${X11} &gt; 0, viết biểu thức ${I('B')} = ${A} thành lôgarit của một biểu thức, rồi tính ${I('B')} khi ${X11} = ${b**m}.`}],
    sol:[ptxt([[`${lg(b,b**(c+v1))} = ${c+v1}; ${lg(b,fr(1,b**v1))} = −${v1}; ${lg(k,b)} = ${fr(1,c)}.`,.25],[`P = ${c+v1} − ${v1} − ${fr(1,c)} = ${qh(qsub(Q(c),Q(1,c)))}.`,.25]]),
      ptxt([[`B = log${sub(b)} x + log${sub(b)} ${b**2} + 2log${sub(b)} x − log${sub(b)} ${b**2} = 3log${sub(b)} x = ${lg(b,'x'+sup(3))}.`,.25],[`Khi x = ${b**m}: B = 3·${m} = ${3*m}.`,.25]])],
    chk:()=>{const L=t=>Math.log(t)/Math.log(b),x=b**m;return near(L(b**(c+v1))+L(1/b**v1)-Math.log(b)/Math.log(k),qv(qsub(Q(c),Q(1,c))))&&near(2*L(Math.sqrt(x))+L(b*b*x*x)-L(b*b),3*m)}};
});

/* ======================= Bài 20: Hàm số mũ và hàm số lôgarit ======================= */
N11n('k11p-20-dom',6,'TH',[20],r=>{
  const a=r.int(1,5),v=r.int(0,2);
  if(v===0)return mkTxt(r,{stem:`Tập xác định của hàm số ${I('y')} = ln(${a*a} ${MINUS} ${X11}${sup(2)}) là`,correct:`(${MINUS}${a}; ${a})`,wrongs:[`[${MINUS}${a}; ${a}]`,`(${MINUS}∞; ${MINUS}${a}) ∪ (${a}; +∞)`,`(0; ${a})`,`(${MINUS}∞; ${a})`],
    sol:`Điều kiện ${a*a} − x² &gt; 0 ⟺ −${a} &lt; x &lt; ${a}.`,chk:()=>a*a-(a-.01)**2>0&&a*a-(a+.01)**2<0});
  if(v===1)return mkTxt(r,{stem:`Tập xác định của hàm số ${I('y')} = log|${X11} + ${a}| là`,correct:`ℝ \\ {${MINUS}${a}}`,wrongs:[`(${MINUS}${a}; +∞)`,`ℝ`,`[${MINUS}${a}; +∞)`,`ℝ \\ {${a}}`],
    sol:`Điều kiện |x + ${a}| &gt; 0 ⟺ x ≠ −${a}.`,chk:()=>Math.abs(-a+a)===0});
  let p,q;do{p=r.int(-4,3);q=r.int(p+1,6)}while(q===p);
  return mkTxt(r,{stem:`Tập xác định của hàm số ${I('y')} = log${sub(2)}(${X11}${sup(2)} ${-(p+q)<0?MINUS:'+'} ${Math.abs(p+q)===1?'':Math.abs(p+q)}${p+q?X11:''} ${p*q<0?MINUS:'+'} ${Math.abs(p*q)})`.replace(/ [+−]  ?\)/,')').replace(' + 0)',')').replace(/\+ (<i>x<\/i>)?\s(?=[+−])/,'')+` là`,
    correct:`(${MINUS}∞; ${sg(p)}) ∪ (${sg(q)}; +∞)`,wrongs:[`(${sg(p)}; ${sg(q)})`,`[${sg(p)}; ${sg(q)}]`,`(${sg(q)}; +∞)`,`ℝ \\ {${sg(p)}; ${sg(q)}}`],
    sol:`Điều kiện (x − ${p<0?`(${sg(p)})`:p})(x − ${q<0?`(${sg(q)})`:q}) &gt; 0 ⟺ x &lt; ${sg(p)} hoặc x &gt; ${sg(q)}.`,chk:()=>(p-1-p)*(p-1-q)>0&&((p+q)/2-p)*((p+q)/2-q)<0});
});
N11n('k11p-20-pt',6,'NB',[20],r=>{
  const exp=r.chance(.5),a=r.pick(['2','3',fr(1,2),'e',fr(1,3)]);
  const ok=exp?'(0; 1)':'(1; 0)';
  return mkTxt(r,{stem:`Đồ thị của hàm số ${I('y')} = ${exp?`(${a})${sup(X11)}`:`log${sub(a)} ${X11}`} luôn đi qua điểm nào sau đây?`,correct:ok,wrongs:[exp?'(1; 0)':'(0; 1)','(1; 1)',exp?'(0; 0)':'(0; 0)',exp?`(${a}; 1)`:`(1; ${a})`],
    sol:exp?`a${sup(0)} = 1 với mọi a &gt; 0 nên đồ thị đi qua (0; 1).`:`log${sub('a')} 1 = 0 nên đồ thị đi qua (1; 0).`,chk:()=>true});
});
TLN11n('t11p-20-app',6,'TH',[20],r=>{
  for(;;){const v=r.chance(.5);
    if(v){const A=r.pick([70,75,80,85]),B=r.pick([10,15,20,25]),t=r.int(2,11),val=A-B*Math.log(t+1),[ans,lt]=lam4(val,2,1);if(val<=0||Math.abs(val*100-Math.floor(val*100)-.5)<.02)continue;
      return{kind:'tln',stem:`Sau ${I('t')} tháng, khả năng nhớ trung bình của một nhóm học sinh được tính theo công thức ${I('M')}(${I('t')}) = ${A} ${MINUS} ${B}ln(${I('t')} + 1), 0 ≤ ${I('t')} ≤ 12 (đơn vị: %). Tính khả năng nhớ trung bình của nhóm học sinh đó sau ${t} tháng (làm tròn kết quả đến ${lt}).`,ans,unit:'%',
        sol:`M(${t}) = ${A} − ${B}ln ${t+1} ≈ ${fmt(ans)} (%).`,chk:()=>near(A-B*Math.log(t+1),val)}}
    const m0=r.int(8,20),k=r.pick([.01,.015,.02,.025,.03]),t=r.int(20,60),val=m0*Math.exp(-k*t),[ans,lt]=lam4(val,2,1);if(Math.abs(val*100-Math.floor(val*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Khối lượng (kg) còn lại của một chất phóng xạ sau ${I('t')} ngày được cho bởi ${I('m')}(${I('t')}) = ${m0}e${sup(`${MINUS}${dec11(k)}${I('t')}`)}. Tính khối lượng chất đó còn lại sau ${t} ngày (làm tròn kết quả đến ${lt}).`,ans,unit:'kg',
      sol:`m(${t}) = ${m0}e${sup(`−${dec11(k)}·${t}`)} ≈ ${fmt(ans)} (kg).`,chk:()=>near(m0*Math.exp(-k*t),val)}}
});
TL11n('tl11p-20-fn',6,'TH',[20],r=>{
  const a=r.int(1,4),b=r.pick([2,3,5]),m0=r.pick([10,12,13,15]),k=r.pick([.01,.015,.02]),t=r.pick([30,45,60]),val=r2(m0*Math.exp(-k*t));
  return{kind:'tl',title:'Hàm số mũ, hàm số lôgarit',parts:[{pts:.5,html:`Tìm tập xác định của các hàm số ${I('y')} = log${sub(b)}(${X11} + ${a}) và ${I('y')} = ln(${a*a} ${MINUS} ${X11}${sup(2)}).`},
    {pts:.5,html:`Khối lượng (kg) còn lại của một chất phóng xạ sau ${I('t')} ngày là ${I('m')}(${I('t')}) = ${m0}e${sup(`${MINUS}${dec11(k)}${I('t')}`)}. Tìm khối lượng ban đầu và khối lượng còn lại sau ${t} ngày (làm tròn đến hàng phần trăm).`}],
    sol:[ptxt([[`log${sub(b)}(x + ${a}) xác định ⟺ x &gt; −${a}: D = (−${a}; +∞).`,.25],[`ln(${a*a} − x²) xác định ⟺ ${a*a} − x² &gt; 0 ⟺ −${a} &lt; x &lt; ${a}: D = (−${a}; ${a}).`,.25]]),
      ptxt([[`Khối lượng ban đầu m(0) = ${m0} (kg).`,.25],[`m(${t}) = ${m0}e${sup(`−${dec11(k*t)}`)} ≈ ${fmt(val)} (kg).`,.25]])],chk:()=>near(m0*Math.exp(-k*t),val,.006)};
});

/* ======================= Bài 21: Phương trình, bất phương trình mũ và lôgarit ======================= */
N11n('k11p-21-loglog',6,'TH',[21],r=>{
  /* log(x² − (p+q)x + pq) = log(cx − d): nghiệm x thoả x² −(p+q+c)x + pq + d = 0; loại nghiệm làm cx − d ≤ 0 */
  for(;;){const x1=r.int(1,4),x2=r.int(x1+1,7),c=r.int(1,3),d=c*x1+r.int(0,1)*0;const S=x1+x2,P=x1*x2;
    /* chọn tam thức f(x)=x²+bx+e sao cho f(x)−(cx−d) có nghiệm x1, x2 */
    const b=-(S)+c,e=P-d;const L=x=>x*x+b*x+e,R_=x=>c*x-d;const ok=[x1,x2].filter(x=>L(x)>0&&R_(x)>0);if(!ok.length||ok.length===2)continue;
    const bs=r.pick([2,3,5]),fx=`${X11}${sup(2)}${b?` ${b<0?MINUS:'+'} ${Math.abs(b)===1?'':Math.abs(b)}${X11}`:''}${e?` ${e<0?MINUS:'+'} ${Math.abs(e)}`:''}`,gx=`${c===1?'':c}${X11}${d?` ${d<0?'+':MINUS} ${Math.abs(d)}`:''}`;
    const set=a=>a.length?`{${a.join('; ')}}`:'∅',bad=[x1,x2].find(x=>!ok.includes(x));
    return mkTxt(r,{stem:`Tập nghiệm của phương trình log${sub(bs)}(${fx}) = log${sub(bs)}(${gx}) là`,correct:set(ok),wrongs:[set([x1,x2]),set([bad]),'∅',set([ok[0]+1])],
      sol:`Phương trình ⟹ ${fx} = ${gx} ⟺ x² − ${S}x + ${P} = 0 ⟺ x = ${x1} hoặc x = ${x2}. Thử điều kiện ${gx} &gt; 0: x = ${bad} bị loại. Tập nghiệm ${set(ok)}.`,
      chk:()=>near(L(x1),R_(x1))&&near(L(x2),R_(x2))&&ok.every(x=>L(x)>0&&R_(x)>0)&&!(L(bad)>0&&R_(bad)>0)})}
});
TLN11n('t11p-21-app',6,'VD',[21],r=>{
  const v=r.int(0,2);
  if(v===0){const N0=r.pick([200,500,1000]),k=r.pick([.2,.3,.4,.5]),T=r.pick([40000,50000,80000,100000]),t=Math.log(T/N0)/k,ans=Math.ceil(t);
    return{kind:'tln',stem:`Số lượng vi khuẩn sau ${I('t')} giờ nuôi cấy được ước tính bởi ${I('N')}(${I('t')}) = ${N0}e${sup(`${dec11(k)}${I('t')}`)}. Hỏi sau ít nhất bao nhiêu giờ (số nguyên) thì số lượng vi khuẩn vượt mức ${fmtTh11(T)} con?`,ans,unit:'giờ',
      sol:`${N0}e${sup(dec11(k)+'t')} &gt; ${fmtTh11(T)} ⟺ t &gt; ${fr(`ln ${T/N0}`,dec11(k))} ≈ ${fmt(r2(t))}. Vậy cần ít nhất ${ans} giờ.`,chk:()=>N0*Math.exp(k*ans)>T&&N0*Math.exp(k*(ans-1))<=T}}
  if(v===1){const P=r.pick([200,300,500]),rr=r.pick([6,6.5,7,7.5,8]),T=r.pick([1.5,1.6,1.8,2]),n=Math.ceil(Math.log(T)/Math.log(1+rr/100));
    return{kind:'tln',stem:`Bác Minh gửi tiết kiệm ${P} triệu đồng với lãi suất không đổi ${fmt(rr)}% một năm theo thể thức lãi kép kì hạn 12 tháng; sau ${I('n')} năm số tiền nhận được là ${I('A')} = ${P}·${dec11(1+rr/100)}${sup(I('n'))} (triệu đồng). Tính số năm tối thiểu để bác Minh nhận được ít nhất ${fmt(P*T)} triệu đồng.`,ans:n,unit:'năm',
      sol:`${P}·${dec11(1+rr/100)}${sup('n')} ≥ ${fmt(P*T)} ⟺ n ≥ log${sub(dec11(1+rr/100))} ${fmt(T)} ≈ ${fmt(r2(Math.log(T)/Math.log(1+rr/100)))}. Vậy tối thiểu ${n} năm.`,chk:()=>P*(1+rr/100)**n>=P*T-1e-9&&P*(1+rr/100)**(n-1)<P*T}}
  for(;;){const T0=r.pick([20,25]),A=r.pick([60,70,75,80]),k=r.pick([.3,.4,.5]),Tg=T0+r.pick([5,10,15,20]),t=Math.log(A/(Tg-T0))/k,ans=r2(t);if(Math.abs(t*100-Math.floor(t*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Nhiệt độ ${I('T')} (°C) của một vật giảm dần theo thời gian ${I('t')} (phút) theo công thức ${I('T')} = ${T0} + ${A}e${sup(`${MINUS}${dec11(k)}${I('t')}`)}. Sau bao nhiêu phút nhiệt độ của vật còn ${Tg} °C (làm tròn kết quả đến hàng phần trăm)?`,ans,unit:'phút',
      sol:`${T0} + ${A}e${sup(`−${dec11(k)}t`)} = ${Tg} ⟺ e${sup(`−${dec11(k)}t`)} = ${fr(Tg-T0,A)} ⟺ t = ${fr(`ln ${fr(A,Tg-T0)}`,dec11(k))} ≈ ${fmt(ans)} (phút).`,chk:()=>near(T0+A*Math.exp(-k*t),Tg,1e-9)}}
});

/* ======================= Bài 23: Đường thẳng vuông góc với mặt phẳng ======================= */
N11n('k11p-23-perp',7,'TH',[23],r=>{
  const v=r.int(0,2);
  if(v===0)return mkTxt(r,{stem:`Cho hình chóp S.ABC có đáy là tam giác cân tại A và SA ⊥ (ABC). Gọi ${I('M')} là trung điểm của BC. Đường thẳng BC vuông góc với mặt phẳng nào sau đây?`,correct:`(SA${I('M')})`,wrongs:['(SAB)','(SAC)','(SBC)'],
    sol:`BC ⊥ AM (tam giác ABC cân tại A, AM là trung tuyến) và BC ⊥ SA (SA ⊥ (ABC)); AM, SA cắt nhau trong (SAM) nên BC ⊥ (SAM).`,chk:()=>true});
  const P=pyrPick(r,v===1),Mp=I('M'),Np=I('N'),ask=r.int(0,2),Q_=[[`A${Mp}`,'(SBC)',['(SCD)','(SAC)','(ABCD)']],[`A${Np}`,'(SCD)',['(SBC)','(SAB)','(ABCD)']],['SC',`(A${Mp}${Np})`,['(SAB)','(SBD)','(ABCD)']]][ask];
  return mkTxt(r,{stem:`Cho hình chóp S.ABCD có đáy ABCD là ${P.base}, SA ⊥ (ABCD). Gọi ${Mp}, ${Np} lần lượt là hình chiếu vuông góc của A trên SB, SD.${P.fig}Đường thẳng ${Q_[0]} vuông góc với mặt phẳng nào sau đây?`,correct:Q_[1],wrongs:Q_[2],
    sol:ask===0?`BC ⊥ AB, BC ⊥ SA ⟹ BC ⊥ (SAB) ⟹ BC ⊥ AM; lại có AM ⊥ SB nên AM ⊥ (SBC).`:ask===1?`CD ⊥ AD, CD ⊥ SA ⟹ CD ⊥ (SAD) ⟹ CD ⊥ AN; lại có AN ⊥ SD nên AN ⊥ (SCD).`:`AM ⊥ (SBC) ⟹ AM ⊥ SC; AN ⊥ (SCD) ⟹ AN ⊥ SC. Vậy SC ⊥ (AMN).`,chk:()=>P.g&&true});
});
TLN11n('t11p-23-len',7,'TH',[23],r=>{
  const v=r.chance(.5);
  if(v){const [a,b,h,d]=r.pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[2,10,11,15],[6,6,7,11],[3,4,12,13]]),u=r.pick(['cm','dm']);
    return{kind:'tln',stem:`Cho hình chóp S.ABCD có đáy ABCD là hình chữ nhật với AB = ${a} ${u}, AD = ${b} ${u}; SA ⊥ (ABCD) và SA = ${h} ${u}. Tính độ dài SC (đơn vị: ${u}).`,ans:d,unit:u,
      sol:`AC² = AB² + AD² = ${a*a+b*b}. SA ⊥ (ABCD) ⟹ SA ⊥ AC nên SC² = SA² + AC² = ${h*h} + ${a*a+b*b} = ${d*d} ⟹ SC = ${d} (${u}).`,chk:()=>a*a+b*b+h*h===d*d}}
  for(;;){const p=r.pick([.8,1,1.2,1.5]),q=r.pick([.8,1,1.2,1.5,2]),d=Math.hypot(p,q),ans=r2(d);if(Math.abs(d*100-Math.floor(d*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Một cột bóng rổ được dựng vuông góc với mặt sân phẳng. Điểm A trên sân cách chân cột ${fmt(p)} m, điểm B trên cột cách chân cột ${fmt(q)} m. Tính khoảng cách AB (đơn vị: mét, làm tròn kết quả đến hàng phần trăm).`,ans,unit:'m',
      sol:`Gọi O là chân cột. Cột vuông góc với sân nên OB ⊥ OA: AB = ${rt(`${fmt(p)}² + ${fmt(q)}²`)} ≈ ${fmt(ans)} (m).`,chk:()=>near(ans,d,.005)}}
});

/* ======================= Bài 25: Hai mặt phẳng vuông góc ======================= */
N11n('k11p-25-diag',7,'NB',[25],r=>{
  if(r.chance(.5)){const a=I('a');return mkTxt(r,{stem:`Độ dài đường chéo của hình lập phương cạnh ${a} bằng`,correct:`${a}${rt(3)}`,wrongs:[`${a}${rt(2)}`,`3${a}`,`2${a}`,`${a}${rt(6)}`],sol:`Đường chéo = ${rt(`a² + a² + a²`)} = a${rt(3)}.`,chk:()=>near(Math.sqrt(3),Math.hypot(1,1,1))})}
  const [a,b,c,d]=r.pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[3,4,12,13],[2,5,14,15]]);
  return mkNum(r,{stem:`Cho hình hộp chữ nhật ABCD.A′B′C′D′ có AB = ${a}, BC = ${b}, CC′ = ${c}. Độ dài đoạn thẳng AC′ bằng`,correct:d,ok:c_=>c_>0,cands:[a+b+c,Math.round(Math.hypot(a,b)*100)/100,d+1,d-1,c+1],
    sol:`AC′ = ${rt('AB² + BC² + CC′²')} = ${rt(a*a+b*b+c*c)} = ${d}.`,chk:()=>a*a+b*b+c*c===d*d});
});
N11n('k11p-25-mm',7,'TH',[25],r=>{
  const O=r.pick(['O','D','S']);
  return mkTxt(r,{stem:`Cho tứ diện ${O}ABC có ${O}A vuông góc với ${O}B và ${O}C. Mặt phẳng nào sau đây vuông góc với mặt phẳng (${O}BC)?`,correct:`(${O}AB)`,wrongs:['(ABC)',`Mặt phẳng đi qua BC và trung điểm của ${O}A`,`Mặt phẳng đi qua A và song song với (${O}BC)`],
    sol:`${O}A ⊥ ${O}B, ${O}A ⊥ ${O}C ⟹ ${O}A ⊥ (${O}BC). Mặt phẳng (${O}AB) chứa ${O}A nên (${O}AB) ⊥ (${O}BC) (tương tự (${O}AC) ⊥ (${O}BC)).`,chk:()=>true});
});
TLN11n('t11p-25-roof',7,'VD',[25],r=>{
  for(;;){const a=r.pick([2.4,2.8,3,3.2]),b=r.pick([3.5,4,4.2,4.5]),c=r.pick([4.2,4.8,5,5.5]);if(c>=a+b||c<=Math.abs(a-b))continue;
    const ang=Math.acos((a*a+b*b-c*c)/(2*a*b))*180/Math.PI,ans=Math.round(ang);if(Math.abs(ang-Math.floor(ang)-.5)<.05)continue;
    return{kind:'tln',stem:`Hai mái nhà là hai hình chữ nhật có chung cạnh nằm trên đường nóc nhà. Trong một mặt phẳng vuông góc với đường nóc, mặt cắt là tam giác OAB với O nằm trên đường nóc, OA = ${fmt(a)} m, OB = ${fmt(b)} m, AB = ${fmt(c)} m. Tính số đo góc nhị diện tạo bởi hai mái nhà (đơn vị: độ, làm tròn kết quả đến hàng đơn vị).`,ans,unit:'°',
      sol:`Mặt phẳng (OAB) vuông góc với cạnh nóc nên góc AOB là góc phẳng nhị diện. cos AOB = ${fr(`${fmt(a)}² + ${fmt(b)}² − ${fmt(c)}²`,`2·${fmt(a)}·${fmt(b)}`)} ≈ ${fmtAns(Math.round((a*a+b*b-c*c)/(2*a*b)*1e4)/1e4)} ⟹ AOB ≈ ${ans}°.`,chk:()=>Math.abs(ans-ang)<=.5}}
});
TLN11n('t11p-25-regtan',7,'VD',[25],r=>{
  const r3g=(n,d)=>{const g=gcd(n,d),k=n/g,m=d/g,s=(k===1?'':k)+rt(3);return m===1?s:fr(s,m)};   /* n√3/d tối giản */
  for(;;){const a=r.int(2,8),b=r.int(a,a+6),sq=r.chance(.5);
    const h2=sq?b*b-a*a/2:b*b-a*a/3;if(h2<=0)continue;const h=Math.sqrt(h2),ap=sq?a/2:a*Math.sqrt(3)/6,t=h/ap,ans=r2(t);if(Math.abs(t*100-Math.floor(t*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Cho hình chóp ${sq?'tứ giác':'tam giác'} đều có cạnh đáy bằng ${a}, cạnh bên bằng ${b}. Tính tang của góc giữa mặt bên và mặt đáy của hình chóp (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`Gọi O là tâm đáy, M là trung điểm một cạnh đáy: góc cần tìm là SMO. ${sq?`OA = ${half2(a)}, OM = ${fmt(a/2)}`:`OA = ${r3g(a,3)}, OM = ${r3g(a,6)}`}; SO = ${rt(`${b}² − OA²`)} = ${Number.isInteger(h2)?rtv(h2):rt(sq?fr(2*b*b-a*a,2):fr(3*b*b-a*a,3))}. tan SMO = ${fr('SO','OM')} ${Math.abs(ans-t)<1e-9?'=':'≈'} ${fmt(ans)}.`,
      chk:()=>near(h*h+(sq?a*a/2:a*a/3),b*b,1e-9)&&Math.abs(ans-t)<=.005}}
});

/* ======================= Bài 27: Thể tích ======================= */
TLN11n('t11p-27-tetra',7,'TH',[27],r=>{
  const a=r.int(2,9),b=r.int(2,9),c=r.int(2,9),ans=r2(a*b*c/6);
  return{kind:'tln',stem:`Cho khối tứ diện OABC có OA, OB, OC đôi một vuông góc và OA = ${a} cm, OB = ${b} cm, OC = ${c} cm. Tính thể tích của khối tứ diện (đơn vị: cm³${(a*b*c)%6?', làm tròn kết quả đến hàng phần trăm':''}).`,ans,unit:'cm³',
    sol:`OA ⊥ (OBC) nên V = ${fr(1,3)}·OA·S${sub('OBC')} = ${fr(1,3)}·${a}·${fr(`${b}·${c}`,2)} = ${qh(Q(a*b*c,6))}${(a*b*c)%6?` ≈ ${fmt(ans)}`:''} (cm³).`,chk:()=>Math.abs(ans-a*b*c/6)<=.005};
});
TLN11n('t11p-27-angle',7,'VD',[27],r=>{
  const a=r.pick([2,4,6,8]),v=r.int(0,2),h=v===0?a/Math.SQRT2*Math.sqrt(3):v===1?a/2:a/Math.SQRT2,V=a*a*h/3,[ans,lt,ss]=lam4(V,2,1);
  const cond=['cạnh bên tạo với mặt đáy một góc bằng 60°','mặt bên tạo với mặt đáy một góc bằng 45°','cạnh bên tạo với mặt đáy một góc bằng 45°'][v];
  return{kind:'tln',stem:`Cho khối chóp tứ giác đều S.ABCD có cạnh đáy bằng ${a} cm, ${cond}. Tính thể tích của khối chóp (đơn vị: cm³, làm tròn kết quả đến ${lt}).`,ans,unit:'cm³',
    sol:`Gọi O là tâm đáy: SO ⊥ (ABCD). ${v===1?`Với M là trung điểm BC, góc SMO = 45° nên SO = OM = ${fmt(a/2)}`:`OA = ${half2(a)}, góc SAO = ${v===0?'60°':'45°'} nên SO = OA·tan ${v===0?'60°':'45°'} = ${v===0?`${a/2===1?'':a/2}${rt(6)}`:half2(a)}`}. V = ${fr(1,3)}·${a}²·SO ≈ ${fmt(ans)} (cm³).`,
    chk:()=>Math.abs(ans-V)<ss};
});
TLN11n('t11p-27-frust',7,'VD',[27],r=>{
  const a=r.int(4,10),b=r.int(2,a-1),h=r.int(2,8),V=h/3*(a*a+a*b+b*b),[ans,lt]=lam4(V,2,1),u=r.pick(['dm','cm']);
  return{kind:'tln',stem:`Một chiếc sọt đựng đồ có dạng khối chóp cụt tứ giác đều, đáy lớn là hình vuông cạnh ${a} ${u}, đáy nhỏ là hình vuông cạnh ${b} ${u}, chiều cao ${h} ${u}. Tính thể tích của chiếc sọt (đơn vị: ${u}³${Number.isInteger(V)?'':`, làm tròn kết quả đến ${lt}`}).`,ans,unit:u+'³',
    sol:`V = ${fr('h',3)}(S + ${rt("SS′")} + S′) = ${fr(h,3)}(${a*a} + ${a*b} + ${b*b}) ${Math.abs(V-ans)<1e-9?'=':'≈'} ${fmt(ans)} (${u}³).`,chk:()=>near(V,h/3*(a*a+Math.sqrt(a*a*b*b)+b*b))};
});
N11n('k11p-27-prism',7,'TH',[27],r=>{
  const h=r.int(2,9),p=r.int(2,8),q=r.int(2,8),ang=r.pick([150,30]),V=Q(p*q*h,4);
  return mkF(r,{hf:z=>qh(z),stem:`Cho khối lăng trụ đứng ABC.A′B′C′ có AA′ = ${h}, AB = ${p}, BC = ${q} và góc ABC bằng ${ang}°. Thể tích của khối lăng trụ bằng`,correct:V,cands:[Q(p*q*h,2),Q(p*q*h,12),Q(p*q*h),Q(p*q*h,6)],
    sol:`S${sub('ABC')} = ${fr(1,2)}·AB·BC·sin ${ang}° = ${fr(1,2)}·${p}·${q}·${fr(1,2)} = ${qh(Q(p*q,4))}; V = S·AA′ = ${qh(V)}.`,chk:()=>near(.5*p*q*Math.sin(ang*Math.PI/180)*h,qv(V))});
});

/* ======================= Bài 30: Công thức nhân xác suất cho hai biến cố độc lập ======================= */
TLN11n('t11p-30-bags',8,'VD',[30],r=>{
  for(;;){const x1=r.int(2,9),d1=r.int(2,9),x2=r.int(2,12),d2=r.int(2,9),n1=x1+d1,n2=x2+d2,ask=r.int(0,3);
    const pX=x1/n1*x2/n2,pD=d1/n1*d2/n2,v=[pX,pD,pX+pD,1-pX-pD][ask],ans=r2(v);if(Math.abs(v*100-Math.floor(v*100)-.5)<.02)continue;
    const what=['hai viên bi lấy ra đều màu xanh','hai viên bi lấy ra đều màu đỏ','hai viên bi lấy ra cùng màu','hai viên bi lấy ra khác màu'][ask];
    return{kind:'tln',stem:`Túi I có ${x1} viên bi xanh và ${d1} viên bi đỏ; túi II có ${x2} viên bi xanh và ${d2} viên bi đỏ (các viên bi cùng kích thước, khối lượng). Từ mỗi túi lấy ngẫu nhiên một viên bi. Tính xác suất để ${what} (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`Hai lần lấy độc lập. P(cả hai xanh) = ${fr(x1,n1)}·${fr(x2,n2)} = ${qh(Q(x1*x2,n1*n2))}; P(cả hai đỏ) = ${fr(d1,n1)}·${fr(d2,n2)} = ${qh(Q(d1*d2,n1*n2))}. ${ask===2?`P(cùng màu) = tổng hai xác suất trên`:ask===3?`P(khác màu) = 1 − P(cùng màu)`:''} ⟹ xác suất cần tìm ≈ ${fmt(ans)}.`,
      chk:()=>{let c=0,t=0;for(let i=0;i<n1;i++)for(let j=0;j<n2;j++){t++;const a=i<x1,b=j<x2;if([a&&b,!a&&!b,a===b,a!==b][ask])c++}return near(c/t,v)}}}
});
DS11n('ds11p-30-two',8,'TH',[30],r=>{
  const p=r.pick([.8,.85,.87,.9,.93,.95]),q=r.pick([.7,.75,.8,.85,.9]),f=v=>fmt(Math.round(v*1e4)/1e4).replace(/(,\d\d)\d+$/,'$1');
  const P2=p*q,P0=(1-p)*(1-q),P1=p*(1-q)+(1-p)*q,PA=1-P0,d=v=>dec11(Math.round(v*1e4)/1e4);
  return mkDS(r,{stem:`Thống kê cho thấy ${Math.round(p*100)}% học sinh tỉnh X và ${Math.round(q*100)}% học sinh tỉnh Y đạt yêu cầu trong kì kiểm tra cuối học kì II. Chọn ngẫu nhiên một học sinh tỉnh X và một học sinh tỉnh Y (kết quả của hai em độc lập). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Xác suất để cả hai học sinh đều đạt yêu cầu là ${d(P2)}.`,f:`Xác suất để cả hai học sinh đều đạt yêu cầu là ${d(p+q-1)}.`,why:`P = ${dec11(p)}·${dec11(q)} = ${d(P2)}.`},
    {t:`Xác suất để cả hai học sinh đều không đạt yêu cầu là ${d(P0)}.`,f:`Xác suất để cả hai học sinh đều không đạt yêu cầu là ${d(1-P2)}.`,why:`P = ${dec11(1-p)}·${dec11(1-q)} = ${d(P0)}.`},
    {t:`Xác suất để chỉ có đúng một học sinh đạt yêu cầu là ${d(P1)}.`,f:`Xác suất để chỉ có đúng một học sinh đạt yêu cầu là ${d(p*(1-q))}.`,why:`P = ${dec11(p)}·${dec11(1-q)} + ${dec11(1-p)}·${dec11(q)} = ${d(P1)}.`},
    {t:`Xác suất để có ít nhất một học sinh đạt yêu cầu là ${d(PA)}.`,f:`Xác suất để có ít nhất một học sinh đạt yêu cầu là ${d(P2+P0)}.`,why:`P = 1 − P(cả hai không đạt) = ${d(PA)}.`}],
    chk:()=>near(P2+P0+P1,1)&&near(PA,P2+P1)&&!near(P2,p+q-1)&&!near(P1,p*(1-q))&&!near(PA,P2+P0)});
});
N11n('k11p-30-num',8,'TH',[30],r=>{
  const n=r.pick([8,10,12,20]),k=r.pick([1,2,3]),v=Q((n-k)**2,n*n);
  const nums=[1,5,7].slice(0,k).join(k===2?' hoặc ':', ').replace(/, (\d+)$/,' hoặc $1');
  return mkF(r,{stem:`Có hai túi, mỗi túi đựng ${n} quả cầu cùng kích thước được đánh số từ 1 đến ${n}. Từ mỗi túi lấy ngẫu nhiên một quả cầu. Xác suất để trong hai quả cầu lấy ra không có quả nào ghi số ${nums} là`,correct:v,cands:[Q(n-k,n),Q(2*(n-k),n*n),qsub(Q(1),Q(k*k,n*n)),Q((n-k)*(n-k-1),n*n)],
    sol:`Mỗi túi: P(quả cầu không ghi số ${nums}) = ${fr(n-k,n)}. Hai lần lấy độc lập nên P = (${fr(n-k,n)})² = ${qh(v)}.`,chk:()=>{let c=0;for(let i=1;i<=n;i++)for(let j=1;j<=n;j++)if(i>k&&j>k)c++;return qeq(Q(c,n*n),v)}});
});

/* ======================= Bài 33: Đạo hàm cấp hai ======================= */
TLN11n('t11p-33-ab',9,'TH',[33],r=>{
  const a=r.nz(-4,4),b=r.nz(-6,6),x0=r.nz(-2,2),p=2*a*x0+b,q=2*a,ask=r.pick(['a+b','a','b']),ans=ask==='a+b'?a+b:ask==='a'?a:b;
  return{kind:'tln',stem:`Cho hàm số ${I('P')}(${X11}) = ${I('a')}${X11}${sup(2)} + ${I('b')}${X11} + 3 (${I('a')}, ${I('b')} là hằng số). Biết ${I('P')}′(${sg(x0)}) = ${sg(p)} và ${I('P')}″(${sg(x0)}) = ${sg(q)}. Tính ${ask==='a+b'?`${I('a')} + ${I('b')}`:I(ask)}.`,ans,unit:'',
    sol:`P′(x) = 2ax + b, P″(x) = 2a. P″(${sg(x0)}) = 2a = ${sg(q)} ⟹ a = ${sg(a)}; P′(${sg(x0)}) = ${sg(2*x0)}a + b = ${sg(p)} ⟹ b = ${sg(b)}. ${ask==='a+b'?`a + b = ${sg(a+b)}.`:''}`,chk:()=>2*a*x0+b===p&&2*a===q};
});
N11n('k11p-33-form',9,'TH',[33],r=>{
  const k=r.int(2,5),m=r.nz(-3,3),a=r.int(2,4),b=r.int(1,5),v=r.int(0,3);
  const C=[[`${I('y')} = e${sup(`${k}${X11} ${m<0?MINUS:'+'} ${Math.abs(m)}`)}`,`${k*k}e${sup(`${k}${X11} ${m<0?MINUS:'+'} ${Math.abs(m)}`)}`,[`${k}e${sup(`${k}${X11} ${m<0?MINUS:'+'} ${Math.abs(m)}`)}`,`e${sup(`${k}${X11} ${m<0?MINUS:'+'} ${Math.abs(m)}`)}`,`${k*k*k}e${sup(`${k}${X11} ${m<0?MINUS:'+'} ${Math.abs(m)}`)}`],x=>Math.exp(k*x+m),x=>k*k*Math.exp(k*x+m)],
    [`${I('y')} = ln(${a}${X11} + ${b})`,`${MINUS}${fr(a*a,`(${a}${X11} + ${b})${sup(2)}`)}`,[fr(a*a,`(${a}${X11} + ${b})${sup(2)}`),`${MINUS}${fr(a,`(${a}${X11} + ${b})${sup(2)}`)}`,fr(a,`${a}${X11} + ${b}`)],x=>Math.log(a*x+b),x=>-a*a/(a*x+b)**2],
    [`${I('y')} = ${X11}e${sup(X11)}`,`(${X11} + 2)e${sup(X11)}`,[`(${X11} + 1)e${sup(X11)}`,`${X11}e${sup(X11)}`,`(${X11} + 3)e${sup(X11)}`],x=>x*Math.exp(x),x=>(x+2)*Math.exp(x)],
    [`${I('y')} = sin ${k}${X11}`,`${MINUS}${k*k}sin ${k}${X11}`,[`${k*k}sin ${k}${X11}`,`${MINUS}${k}sin ${k}${X11}`,`${MINUS}${k*k}cos ${k}${X11}`],x=>Math.sin(k*x),x=>-k*k*Math.sin(k*x)]][v];
  return mkTxt(r,{stem:`Đạo hàm cấp hai của hàm số ${C[0]} là`,correct:`${I('y')}″ = ${C[1]}`,wrongs:C[2].map(z=>`${I('y')}″ = ${z}`),
    sol:`Tính y′ rồi lấy đạo hàm một lần nữa: y″ = ${C[1]}.`,chk:()=>{const x=.3,e=1e-4,d2=(C[3](x+e)-2*C[3](x)+C[3](x-e))/(e*e);return near(d2,C[4](x),1e-3*Math.max(1,Math.abs(C[4](x))))}});
});
TLN11n('t11p-33-osc',9,'VD',[33],r=>{
  for(;;){const c=r.pick([5,10,12]),A=r.pick([.4,.5,.6,.8]),w=r.pick([1,2,3]),ph=r.pick([Q(1,6),Q(1,4),Q(1,3)]),t0=r.int(1,6);
    const acc=-A*(w*Math.PI)**2*Math.sin(w*Math.PI*t0+radV(ph)),ans=r1(acc);if(Math.abs(acc*10-Math.floor(acc*10)-.5)<.03)continue;
    return{kind:'tln',stem:`Phương trình chuyển động của một hạt là ${I('s')}(${I('t')}) = ${c} + ${dec11(A)}sin(${w===1?'':w}π${I('t')} + ${radH(ph)}), trong đó ${I('s')} tính bằng centimét, ${I('t')} tính bằng giây. Tính gia tốc của hạt tại thời điểm ${I('t')} = ${t0} giây (đơn vị: cm/s², làm tròn kết quả đến hàng phần mười).`,ans,unit:'cm/s²',
      sol:`v(t) = s′(t) = ${dec11(A)}·${w===1?'':w}π cos(${w===1?'':w}πt + ${radH(ph)}); a(t) = s″(t) = −${dec11(A)}·(${w===1?'':w}π)² sin(${w===1?'':w}πt + ${radH(ph)}). a(${t0}) ≈ ${fmt(ans)} (cm/s²).`,chk:()=>{const s=t=>c+A*Math.sin(w*Math.PI*t+radV(ph)),e=1e-4;return Math.abs((s(t0+e)-2*s(t0)+s(t0-e))/(e*e)-acc)<.01}}}
});
N11n('k11p-33-val',9,'NB',[33],r=>{
  const p=r.nz(-3,3),q=r.int(-4,4),k=r.int(1,3),v=2*q+k*k;
  return mkNum(r,{stem:`Cho hàm số ${I('f')}(${X11}) = ${p===1?'':p===-1?MINUS:sg(p)}${X11}${sup(3)}${q?` ${q<0?MINUS:'+'} ${Math.abs(q)===1?'':Math.abs(q)}${X11}${sup(2)}`:''} + e${sup(`${k===1?'':k}${X11}`)}. Giá trị của ${I('f')}″(0) bằng`,correct:v,ok:()=>true,cands:[2*q+k,q+k*k,v+6*p,k*k,2*q],
    sol:`f′(x) = ${3*p}x² ${q?`+ ${2*q}x `:''}+ ${k===1?'':k}e${sup(`${k===1?'':k}x`)}; f″(x) = ${6*p}x ${q?`+ ${2*q} `:''}+ ${k*k}e${sup(`${k===1?'':k}x`)}. f″(0) = ${2*q} + ${k*k} = ${sg(v)}.`,
    chk:()=>{const f=x=>p*x**3+q*x*x+Math.exp(k*x),e=1e-4;return Math.abs((f(e)-2*f(0)+f(-e))/(e*e)-v)<1e-3}});
});

/* ======================= Bổ sung theo SGK cho các bài của đợt 1 ======================= */
N11n('k11p-2-sum',1,'TH',[2],r=>{
  for(;;){const s=r.pick([30,45,60,90,120,135,150]),a=r.int(1,Math.floor(s/5)-1)*5,b=s-a;if(a===b||[30,45,60].includes(a))continue;
    const sin_=r.chance(.5);
    const e=sin_?`sin ${a}° cos ${b}° + cos ${a}° sin ${b}°`:`cos ${a}° cos ${b}° ${MINUS} sin ${a}° sin ${b}°`,v=sin_?Math.sin(s*Math.PI/180):Math.cos(s*Math.PI/180),c=svOf(v);if(!c)continue;
    return mkTxt(r,{stem:`Không dùng máy tính, giá trị của biểu thức ${I('A')} = ${e} bằng`,correct:c[0],wrongs:r.shuffle(SVALL.filter(z=>!near(z[1],v))).slice(0,3).map(z=>z[0]),
      sol:`Theo công thức cộng: A = ${sin_?'sin':'cos'}(${a}° + ${b}°) = ${sin_?'sin':'cos'} ${s}° = ${c[0]}.`,chk:()=>near(sin_?Math.sin(a*Math.PI/180)*Math.cos(b*Math.PI/180)+Math.cos(a*Math.PI/180)*Math.sin(b*Math.PI/180):Math.cos(a*Math.PI/180)*Math.cos(b*Math.PI/180)-Math.sin(a*Math.PI/180)*Math.sin(b*Math.PI/180),v)})}
});
TLN11n('t11p-2-shift',1,'VD',[2],r=>{
  for(;;){const [a,b,c]=r.pick([[3,4,5],[5,12,13],[8,15,17]]),quad=r.pick([2,3,4]),fn=r.pick(['cos','sin','tan']),sh=r.pick([Q(1,6),Q(1,3),Q(1,4)]),sgn=r.pick([1,-1]);
    const al=quad===2?Math.PI-Math.asin(a/c):quad===3?Math.PI+Math.asin(a/c):2*Math.PI-Math.asin(a/c),x=al+sgn*radV(sh),v=fn==='cos'?Math.cos(x):fn==='sin'?Math.sin(x):Math.tan(x),[ans,lt,ss]=lam4(v,2,1);
    if(Math.abs(v)>50||Math.abs(v*100-Math.floor(v*100)-.5)<.02)continue;
    const S=Q(Math.round(Math.sin(al)*c),c),rng={2:`${fr('π',2)} &lt; ${AL11} &lt; π`,3:`π &lt; ${AL11} &lt; ${fr('3π',2)}`,4:`${fr('3π',2)} &lt; ${AL11} &lt; 2π`}[quad];
    return{kind:'tln',stem:`Cho sin ${AL11} = ${qh(S)} với ${rng}. Tính ${fn}(${AL11} ${sgn>0?'+':MINUS} ${radH(sh)}) (làm tròn kết quả đến ${lt}).`,ans,unit:'',
      sol:`cos α = ${qh(Q(Math.round(Math.cos(al)*c),c))} (dấu theo góc phần tư thứ ${QUADN[quad]}). Với β = ${radH(sh)}: ${fn}(α ${sgn>0?'+':'−'} β) = ${fn==='cos'?`cos α cos β ${sgn>0?'−':'+'} sin α sin β`:fn==='sin'?`sin α cos β ${sgn>0?'+':'−'} cos α sin β`:fr(`tan α ${sgn>0?'+':'−'} tan β`,`1 ${sgn>0?'−':'+'} tan α tan β`)} ≈ ${fmt(ans)}.`,chk:()=>near(Math.sin(al),qv(S))&&Math.abs(ans-v)<ss}}
});
TLN11n('t11p-7-nsum',2,'TH',[7],r=>{
  const u1=r.int(1,6),q=r.pick([2,3]),n=r.int(4,8),S=u1*(q**n-1)/(q-1);
  return{kind:'tln',stem:`Cho cấp số nhân ${[0,1,2].map(i=>u1*q**i).join('; ')}; … Cần lấy tổng của bao nhiêu số hạng đầu của cấp số nhân này để được kết quả bằng ${fmtTh11(S)}?`,ans:n,unit:'',
    sol:`u₁ = ${u1}, q = ${q}: S${sub('n')} = ${u1}·${q===2?`(2${sup('n')} − 1)`:fr(`${q}${sup('n')} − 1`,q-1)} = ${fmtTh11(S)} ⟺ ${q}${sup('n')} = ${q**n} ⟺ n = ${n}.`,chk:()=>u1*(q**n-1)/(q-1)===S};
});
TLN11n('t11p-7-depr',2,'VD',[7],r=>{
  for(;;){const P=r.pick([2,3,4,5]),p=r.pick([10,15,20,25]),n=r.int(3,6),v=P*(1-p/100)**n,ans=r2(v),up=r.chance(.3);
    if(up){const P0=r.pick([90,97,100]),g=r.pick([.8,.91,1.1,1.2]),N=r.pick([5,8,10]),w=P0*(1+g/100)**N,a2=r1(w);if(Math.abs(w*10-Math.floor(w*10)-.5)<.03)continue;
      return{kind:'tln',stem:`Năm 2020, dân số của một quốc gia khoảng ${P0} triệu người và tốc độ tăng dân số là ${fmt(g)}% mỗi năm. Nếu tốc độ này giữ nguyên, ước tính dân số quốc gia đó sau ${N} năm (đơn vị: triệu người, làm tròn kết quả đến hàng phần mười).`,ans:a2,unit:'triệu người',
        sol:`Dân số các năm lập thành cấp số nhân với công bội q = 1 + ${dec11(g/100)}: dân số sau ${N} năm là ${P0}·${dec11(1+g/100)}${sup(N)} ≈ ${fmt(a2)} (triệu người).`,chk:()=>near(w,P0*Math.pow(1+g/100,N))}}
    if(Math.abs(v*100-Math.floor(v*100)-.5)<.02)continue;
    return{kind:'tln',stem:`Một công ty mua một chiếc máy ủi với giá ${P} tỉ đồng. Cứ sau mỗi năm sử dụng, giá trị của máy giảm ${p}% so với năm liền trước đó. Tính giá trị còn lại (tỉ đồng) của máy sau ${n} năm sử dụng (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'tỉ đồng',
      sol:`Giá trị máy sau mỗi năm lập thành cấp số nhân với công bội q = ${dec11(1-p/100)}: sau ${n} năm còn ${P}·${dec11(1-p/100)}${sup(n)} ≈ ${fmt(ans)} (tỉ đồng).`,chk:()=>near(v,P*Math.pow(1-p/100,n))}}
});
TLN11n('t11p-11-mid',4,'TH',[11],r=>{
  const v=r.chance(.5);
  if(v){const a=r.int(3,12),b=r.int(3,12),ans=a+b;
    return{kind:'tln',stem:`Cho hình chóp S.ABCD có đáy ABCD là hình bình hành với AB = ${a} cm, BC = ${b} cm. Gọi ${I('M')}, ${I('N')}, ${I('P')}, ${I('Q')} lần lượt là trung điểm của SA, SB, SC, SD. Tính chu vi của tứ giác ${I('MNPQ')} (đơn vị: cm).`,ans,unit:'cm',
      sol:`MN, NP, PQ, QM là các đường trung bình của các tam giác SAB, SBC, SCD, SDA nên MN = PQ = ${fr('AB',2)}, NP = QM = ${fr('BC',2)}. Chu vi = AB + BC = ${ans} (cm).`,chk:()=>ans===a+b}}
  const a=r.int(2,10)*2,c=r.int(2,12);
  return{kind:'tln',stem:`Cho hình chóp S.ABCD có đáy là hình thang ABCD (AB ∥ CD) với AB = ${a} cm, CD = ${c} cm. Gọi ${I('M')}, ${I('N')} lần lượt là trung điểm của SA, SB. Tính độ dài đoạn thẳng ${I('MN')} (đơn vị: cm).`,ans:a/2,unit:'cm',
    sol:`MN là đường trung bình của tam giác SAB nên MN ∥ AB và MN = ${fr('AB',2)} = ${a/2} (cm) (khi đó MN ∥ CD nên MNCD là hình thang).`,chk:()=>a%2===0};
});
TLN11n('t11p-11-skew',4,'TH',[11],r=>{
  const v=r.int(0,2),ans=[3,8,12][v];
  const st=['Cho tứ diện ABCD. Có bao nhiêu cặp cạnh (không tính thứ tự) của tứ diện nằm trên hai đường thẳng chéo nhau?','Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Có bao nhiêu cặp cạnh của hình chóp nằm trên hai đường thẳng chéo nhau?','Cho hình lăng trụ tam giác ABC.A′B′C′. Có bao nhiêu cặp cạnh của hình lăng trụ nằm trên hai đường thẳng chéo nhau?'][v];
  return{kind:'tln',stem:st,ans,unit:'cặp',
    sol:v===0?'Các cặp cạnh đối: (AB, CD), (AC, BD), (AD, BC) — 3 cặp chéo nhau.':v===1?'Mỗi cạnh bên (SA, SB, SC, SD) chéo với 2 cạnh đáy không đi qua chân của nó (ví dụ SA chéo BC, CD); hai cạnh đáy hoặc hai cạnh bên luôn cắt nhau hoặc song song. Có 4·2 = 8 cặp.':'Mỗi cạnh bên chéo với 2 cạnh đáy không chứa đầu mút của nó (ví dụ AA′ chéo BC, B′C′): 3·2 = 6 cặp; mỗi cạnh đáy dưới chéo với 2 cạnh đáy trên không song song với nó (ví dụ AB chéo B′C′, C′A′): 3·2 = 6 cặp. Tổng 12 cặp.',chk:()=>ans>0};
});
TLN11n('t11p-23-sc',7,'TH',[23],r=>{
  const [a,b,h,d]=r.pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[6,6,7,11],[3,4,12,13],[2,10,11,15]]),u=r.pick(['cm','m']);
  return{kind:'tln',stem:`Cho hình chóp S.ABC có đáy ABC là tam giác vuông tại B với AB = ${a} ${u}, BC = ${b} ${u}; SA ⊥ (ABC) và SA = ${h} ${u}. Tính độ dài SC (đơn vị: ${u}).`,ans:d,unit:u,
    sol:`AC² = AB² + BC² = ${a*a+b*b}; SA ⊥ AC nên SC = ${rt(`SA² + AC²`)} = ${rt(h*h+a*a+b*b)} = ${d} (${u}).`,chk:()=>a*a+b*b+h*h===d*d};
});
TLN11n('t11p-28-dice',8,'TH',[28],r=>{
  const k=r.int(2,5),cond=r.pick([['là số chẵn',x=>x%2===0],['là số lẻ',x=>x%2===1],['chia hết cho 3',x=>x%3===0],['lớn hơn 4',x=>x>4]]),op=r.pick(['∩','∪']);
  let cnt=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const A=i<=k,B=cond[1](j);if(op==='∩'?A&&B:A||B)cnt++}
  const nA=k*6,nB=6*[1,2,3,4,5,6].filter(cond[1]).length,nAB=k*[1,2,3,4,5,6].filter(cond[1]).length;
  return{kind:'tln',stem:`Gieo một con xúc xắc cân đối hai lần liên tiếp. Xét các biến cố A: “Số chấm xuất hiện ở lần gieo thứ nhất không vượt quá ${k}” và B: “Số chấm xuất hiện ở lần gieo thứ hai ${cond[0]}”. Tính số kết quả thuận lợi cho biến cố A ${op} B.`,ans:cnt,unit:'',
    sol:op==='∩'?`A ∩ B: lần một có ${k} khả năng, lần hai có ${nAB/k} khả năng ⟹ n(A ∩ B) = ${k}·${nAB/k} = ${cnt}.`:`n(A) = ${nA}, n(B) = ${nB}, n(A ∩ B) = ${nAB} ⟹ n(A ∪ B) = ${nA} + ${nB} − ${nAB} = ${cnt}.`,chk:()=>op==='∩'?cnt===nAB:cnt===nA+nB-nAB};
});
