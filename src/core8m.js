/* ================================================================
   LỚP 8 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   cho các bài có tỉ lệ lặp dạng trên 15% (đợt 12/2026), học kì I:
   Bài 1, 2, 3, 5, 7, 8, 9, 10, 11, 17, 18. Ghép sau core8l.js (dùng N8x, mo8, D8, rP8…).
   ================================================================ */
const zM8=e=>e?I('z')+(e>1?sup(e):''):'';
const degP8=P=>Math.max(-1,...Object.keys(P).map(k=>k.split(',').map(Number).reduce((a,b)=>a+b)));
const pM8=(c,ex,ey)=>c<0?`(${mo8(c,ex,ey)})`:mo8(c,ex,ey);/* đơn thức âm đặt trong ngoặc */
const SH8=[[2,0],[1,1],[0,2],[1,0],[0,1],[0,0]];

/* ===================== Bài 1: Đơn thức ===================== */
N8x('m8m-1-isMono',1,'NB',[1],r=>{
  const a=r.int(2,4),b=r.int(1,3),c=r.nz(-7,7),X=I('x'),Y=I('y');
  const MO=[mo8(c,a,b),`${fr(1,2)}${monoHTML(a,b)}`,`${sg(r.nz(-9,9))}`,`${mo8(r.nz(-5,5),a,0)}${I('z')}`,`${MINUS}${monoHTML(1,b)}`];
  const NO=[`${X} + ${Y}`,`${mo8(c,a,0)} ${MINUS} ${Y}`,`${fr(r.int(2,9),X)}`,`${X}(${Y} + 1)`,`${fr(`${X} + 1`,Y)}`];
  const t=r.chance(.5);
  return mkTxt(r,{stem:`Biểu thức nào sau đây ${t?'là':'không phải là'} đơn thức?`,correct:r.pick(t?MO:NO),wrongs:r.shuffle(t?NO:MO),
    sol:'Đơn thức là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc một tích giữa các số và các biến. Biểu thức có phép cộng, phép trừ hoặc chia cho biến không phải là đơn thức.',chk:()=>true});
});
N8x('m8m-1-deg',1,'NB',[1],r=>{
  const a=r.int(1,4),b=r.int(1,3),d=r.int(0,3),c=r.nz(-9,9),deg=a+b+d;
  return mkNum(r,{stem:`Bậc của đơn thức ${mo8(c,a,b)}${zM8(d)} là`,correct:deg,cands:[deg+1,deg-1,Math.max(a,b,d),a*b*(d||1),Math.abs(c)],
    sol:`Bậc của đơn thức (có hệ số khác 0) là tổng số mũ của các biến: ${[a,b,d].filter(e=>e).join(' + ')} = ${deg}.`,chk:()=>deg===a+b+d});
});
N8x('m8m-1-collapse',1,'TH',[1],r=>{
  for(;;){const p=r.nz(-5,5),q=r.nz(-5,5),a=r.int(1,3),b=r.int(1,3),c=r.int(1,3),d=r.int(1,3);if(Math.abs(p)===1||Math.abs(q)===1)continue;
    const ok=mo8(p*q,a+c,b+d),W=[mo8(-p*q,a+c,b+d),mo8(p*q,a*c,b*d),mo8(p*q,a+c,b),mo8(p+q||p-q,a+c,b+d),mo8(p*q,a+c+1,b+d)];
    return mkTxt(r,{stem:`Thu gọn đơn thức ${mo8(p,a,0)}·${monoHTML(0,b)}·${pM8(q,c,d)} ta được`,correct:ok,wrongs:W,
      sol:`Nhân các hệ số với nhau: ${sg(p)}·${pz(q)} = ${sg(p*q)}; nhân các luỹ thừa cùng cơ số: ${monoHTML(a,0)}·${monoHTML(c,0)} = ${monoHTML(a+c,0)}, ${monoHTML(0,b)}·${monoHTML(0,d)} = ${monoHTML(0,b+d)}. Kết quả: ${ok}.`,chk:()=>Pl.eq(Pl.mul(Pl.m(p,a,b),Pl.m(q,c,d)),Pl.m(p*q,a+c,b+d))})}
});
N8x('m8m-1-sumlike',1,'TH',[1],r=>{
  for(;;){const ex=r.int(1,3),ey=r.int(1,3),a=r.nz(-9,9),b=r.nz(-9,9),c=r.nz(-9,9),s=a+b+c;if(!s||a===b)continue;
    const L=[{c:a,ex,ey},{c:b,ex,ey},{c:c,ex,ey}];
    return mkPoly(r,{stem:`Thu gọn biểu thức ${termsHTML(L)} ta được`,correct:Pl.m(s,ex,ey),wrongs:[Pl.m(a+b-c,ex,ey),Pl.m(Math.abs(a)+Math.abs(b)+Math.abs(c),ex,ey),Pl.m(s,3*ex,3*ey),Pl.m(-s,ex,ey)],
      sol:`Các đơn thức đồng dạng: cộng (trừ) các hệ số và giữ nguyên phần biến: (${sg(a)} ${b<0?'−':'+'} ${Math.abs(b)} ${c<0?'−':'+'} ${Math.abs(c)})${monoHTML(ex,ey)} = ${mo8(s,ex,ey)}.`,chk:()=>Pl.eq(Pl.from(L),Pl.m(s,ex,ey))})}
});
DS8x('ds8m-1-mono',1,'TH',[1],r=>{
  for(;;){const p=r.nz(-5,5),q=r.nz(-5,5),a=r.int(1,3),b=r.int(1,3),c=r.int(1,3),d=r.int(1,3),k=r.nz(-9,9);if(Math.abs(p*q)===1||k===p*q)continue;
    const A=mo8(p*q,a+c,b+d),deg=a+b+c+d,sw=a+c===b+d?[a+c,b+d+1]:[b+d,a+c];
    return mkDS(r,{stem:`Cho đơn thức ${I('A')} = ${pM8(p,a,b)}·${pM8(q,c,d)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Thu gọn được ${I('A')} = ${A}.`,f:`Thu gọn được ${I('A')} = ${mo8(-p*q,a+c,b+d)}.`,why:`${sg(p)}·${pz(q)} = ${sg(p*q)}; ${monoHTML(a,b)}·${monoHTML(c,d)} = ${monoHTML(a+c,b+d)}.`},
      {t:`Hệ số của ${I('A')} là ${sg(p*q)}.`,f:`Hệ số của ${I('A')} là ${sg(-p*q)}.`,why:`${I('A')} = ${A} có hệ số ${sg(p*q)}.`},
      {t:`Bậc của ${I('A')} là ${deg}.`,f:`Bậc của ${I('A')} là ${a+c}.`,why:`Bậc bằng tổng số mũ: ${a+c} + ${b+d} = ${deg}.`},
      {t:`${I('A')} đồng dạng với đơn thức ${mo8(k,a+c,b+d)}.`,f:`${I('A')} đồng dạng với đơn thức ${mo8(k,sw[0],sw[1])}.`,why:`Hai đơn thức đồng dạng khi có cùng phần biến ${monoHTML(a+c,b+d)}.`}],chk:()=>true})}
});
TLN8x('t8m-1-val',1,'TH',[1],r=>{
  for(;;){const c=r.nz(-9,9),a=r.int(1,3),b=r.int(1,3),x=r.nz(-3,3),y=r.nz(-3,3),v=c*x**a*y**b;if(Math.abs(v)>999||Math.abs(x)===1&&Math.abs(y)===1)continue;
    return{kind:'tln',stem:`Tính giá trị của đơn thức ${mo8(c,a,b)} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`,ans:v,unit:'',
      sol:`Thay x = ${sg(x)}, y = ${sg(y)}: ${sg(c)}·(${sg(x)})${sup(a)}·(${sg(y)})${sup(b)} = ${sg(c)}·${pz(x**a)}·${pz(y**b)} = ${sg(v)}.`,chk:()=>Pl.ev(Pl.m(c,a,b),x,y)===v}}
});
TLN8x('t8m-1-sum',1,'TH',[1],r=>{
  for(;;){const ex=r.int(1,2),ey=r.int(1,2),a=r.nz(-9,9),b=r.nz(-9,9),c=r.nz(-9,9),s=a+b+c,x=r.nz(-3,3),y=r.nz(-3,3),v=s*x**ex*y**ey;if(!s||Math.abs(v)>999||a===b)continue;
    const L=[{c:a,ex,ey},{c:b,ex,ey},{c:c,ex,ey}];
    return{kind:'tln',stem:`Cho ${I('S')} = ${termsHTML(L)}. Tính giá trị của ${I('S')} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`,ans:v,unit:'',
      sol:`Thu gọn: S = ${mo8(s,ex,ey)}. Tại x = ${sg(x)}, y = ${sg(y)}: S = ${sg(s)}·${pz(x**ex)}·${pz(y**ey)} = ${sg(v)}.`,chk:()=>Pl.ev(Pl.from(L),x,y)===v}}
});
TLN8x('t8m-1-box',1,'VD',[1],r=>{
  for(;;){const p=r.int(2,5),q=r.int(2,4),x=r.int(2,5),y=r.int(1,4),V=p*q*x*x*y;if(V>999)continue;
    return{kind:'tln',stem:`Một bể chứa nước dạng hình hộp chữ nhật có chiều dài ${p}${I('x')} (m), chiều rộng ${I('x')} (m) và chiều cao ${q}${I('y')} (m). Viết đơn thức biểu thị thể tích của bể rồi tính thể tích đó khi ${I('x')} = ${x}, ${I('y')} = ${y} (đơn vị: m³).`,ans:V,unit:'m³',
      sol:`V = ${p}x·x·${q}y = ${mo8(p*q,2,1)} (m³). Khi x = ${x}, y = ${y}: V = ${p*q}·${x}²·${y} = ${V} (m³).`,chk:()=>Pl.ev(Pl.m(p*q,2,1),x,y)===V}}
});
TL8x('tl8m-1-like',1,'TH','alg',[1],r=>{
  for(;;){const ex=r.int(1,3),ey=r.int(1,2),a=r.nz(-6,6),b=r.nz(-6,6),c=r.nz(-6,6),s=a+b+c,x=r.nz(-2,2),y=r.nz(-2,2),v=s*x**ex*y**ey;if(!s||a===b||Math.abs(v)>500||ex===ey)continue;
    const odd=mo8(r.nz(-6,6),ey,ex),L=r.shuffle([mo8(a,ex,ey),mo8(b,ex,ey),odd,mo8(c,ex,ey)]);
    return{kind:'tl',title:'Đơn thức đồng dạng',parts:[{pts:.5,html:`Cho các đơn thức: ${L.join('; ')}. Tìm các đơn thức đồng dạng với nhau trong các đơn thức trên.`},{pts:.5,html:`Tính tổng ${I('S')} của các đơn thức đồng dạng tìm được ở câu a, rồi tính giá trị của ${I('S')} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`}],
      sol:[ptxt([[`Các đơn thức ${mo8(a,ex,ey)}; ${mo8(b,ex,ey)}; ${mo8(c,ex,ey)} có cùng phần biến ${monoHTML(ex,ey)}.`,.25],[`Nên chúng đồng dạng với nhau (đơn thức ${odd} có phần biến khác).`,.25]]),
        ptxt([[`S = (${sg(a)} ${b<0?'−':'+'} ${Math.abs(b)} ${c<0?'−':'+'} ${Math.abs(c)})${monoHTML(ex,ey)} = ${mo8(s,ex,ey)}.`,.25],[`Tại x = ${sg(x)}, y = ${sg(y)}: S = ${sg(s)}·${pz(x**ex)}·${pz(y**ey)} = ${sg(v)}.`,.25]])],chk:()=>true}}
});

/* ===================== Bài 2: Đa thức ===================== */
/* đa thức chưa thu gọn: 3 dạng hạng tử, một dạng tách đôi */
const uP8=r=>{for(;;){const sh=r.shuffle([[2,1],[1,2],[2,0],[1,1],[0,2],[1,0],[0,0]]).slice(0,3),cs=sh.map(()=>r.nz(-6,6)),k=r.int(0,2),c1=r.nz(-7,7),c2=cs[k]-c1;if(!c2)continue;
  const L=sh.map(([ex,ey],i)=>({c:i===k?c1:cs[i],ex,ey}));L.push({c:c2,ex:sh[k][0],ey:sh[k][1]});return{L:r.shuffle(L),P:Pl.from(L),sh,k,c1,c2}}};
N8x('m8m-2-isPoly',1,'NB',[2],r=>{
  const X=I('x'),Y=I('y'),t=r.chance(.5);
  const PO=[`${fr(1,2)}${X}${sup(2)} ${MINUS} 3${Y}`,`${sg(r.nz(-9,9))}`,mo8(r.nz(-6,6),2,1),`${X}${sup(2)}${Y} + ${X}${Y}${sup(2)} ${MINUS} 1`,`${X}${sup(3)} ${MINUS} ${fr(X,3)}`];
  const NO=[`${X}${sup(2)} + ${fr(1,X)}`,`${fr(`${X} + 1`,Y)}`,`${X}${Y} ${MINUS} ${fr(2,`${X}${Y}`)}`,`${fr(3,`${X} ${MINUS} 1`)}`];
  return mkTxt(r,{stem:`Biểu thức nào sau đây ${t?'là':'không phải là'} đa thức?`,correct:r.pick(t?PO:NO),wrongs:r.shuffle(t?NO:PO),
    sol:'Đa thức là một tổng của những đơn thức; mỗi đơn thức (kể cả một số) cũng là một đa thức. Biểu thức có phép chia cho biểu thức chứa biến không phải là đa thức.',chk:()=>true});
});
N8x('m8m-2-collapse',1,'TH',[2],r=>{
  const {L,P,sh,k,c1,c2}=uP8(r),W=Pl.add(P,Pl.m(-2*c2,sh[k][0],sh[k][1]));
  return mkPoly(r,{stem:`Thu gọn đa thức ${termsHTML(L)} ta được`,correct:P,wrongs:[W,Pl.neg(P)],sol:`Cộng các hạng tử đồng dạng: ${termsHTML([{c:c1,ex:sh[k][0],ey:sh[k][1]},{c:c2,ex:sh[k][0],ey:sh[k][1]}])} = ${mo8(c1+c2,sh[k][0],sh[k][1])}. Kết quả: ${ph(P)}.`,chk:()=>Pl.eq(Pl.from(L),P)});
});
N8x('m8m-2-terms',1,'NB',[2],r=>{
  for(;;){const sh=r.shuffle([[3,1],[2,2],[2,1],[1,2],[2,0],[1,1],[0,2],[0,0]]).slice(0,4),cs=sh.map(()=>r.nz(-6,6)),z=r.int(0,3);
    const L=sh.map(([ex,ey],i)=>({c:cs[i],ex,ey}));L.push({c:-cs[z],ex:sh[z][0],ey:sh[z][1]});const P=Pl.from(L),n=Object.keys(P).length;
    return mkNum(r,{stem:`Sau khi thu gọn, đa thức ${termsHTML(r.shuffle(L))} có bao nhiêu hạng tử?`,correct:n,cands:[5,4,2,n+1],ok:c=>c>0,
      sol:`Hai hạng tử ${termsHTML([{c:cs[z],ex:sh[z][0],ey:sh[z][1]}])} và ${termsHTML([{c:-cs[z],ex:sh[z][0],ey:sh[z][1]}])} đối nhau nên triệt tiêu. Đa thức thu gọn là ${ph(P)}, có ${n} hạng tử.`,chk:()=>n===3})}
});
N8x('m8m-2-top',1,'TH',[2],r=>{
  for(;;){const sh=r.shuffle([[3,1],[2,2],[1,3],[3,0],[2,1],[1,1],[0,2],[1,0]]),hi=sh.slice(0,2).sort((a,b)=>(b[0]+b[1])-(a[0]+a[1]));const top=hi[0],lo=[sh[2],sh[3]];
    if(top[0]+top[1]===hi[1][0]+hi[1][1]||lo.some(s=>s[0]+s[1]>=hi[1][0]+hi[1][1]))continue;
    const c=r.nz(-6,6),e=r.nz(-6,6),L=r.shuffle([{c,ex:top[0],ey:top[1]},{c:-c,ex:top[0],ey:top[1]},{c:e,ex:hi[1][0],ey:hi[1][1]},...lo.map(([ex,ey])=>({c:r.nz(-6,6),ex,ey}))]);
    const P=Pl.from(L),ok=mo8(e,hi[1][0],hi[1][1]);
    return mkTxt(r,{stem:`Hạng tử có bậc cao nhất của dạng thu gọn của đa thức ${termsHTML(L)} là`,correct:ok,wrongs:[mo8(c,top[0],top[1]),mo8(-c,top[0],top[1]),...lo.map(([ex,ey])=>mo8(P[ex+','+ey],ex,ey))],
      sol:`Hai hạng tử ${mo8(c,top[0],top[1])} và ${mo8(-c,top[0],top[1])} triệt tiêu. Thu gọn: ${ph(P)}; hạng tử bậc cao nhất là ${ok} (bậc ${hi[1][0]+hi[1][1]}).`,chk:()=>degP8(P)===hi[1][0]+hi[1][1]})}
});
DS8x('ds8m-2-poly',1,'TH',[2],r=>{
  for(;;){const {L,P}=uP8(r),d=degP8(P),n=Object.keys(P).length,v=Pl.ev(P,1,-1);if(d<1)continue;
    const W=mutants(r,P).find(w=>!Pl.eq(w,P)&&!Pl.isZero(w));if(!W)continue;
    return mkDS(r,{stem:`Cho đa thức ${I('P')} = ${termsHTML(L)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Dạng thu gọn của ${I('P')} là ${ph(P)}.`,f:`Dạng thu gọn của ${I('P')} là ${ph(W)}.`,why:`Cộng các hạng tử đồng dạng được ${I('P')} = ${ph(P)}.`},
      {t:`Đa thức ${I('P')} có bậc ${d}.`,f:`Đa thức ${I('P')} có bậc ${d+1}.`,why:`Hạng tử có bậc cao nhất trong dạng thu gọn có bậc ${d}.`},
      {t:`Dạng thu gọn của ${I('P')} có ${n} hạng tử.`,f:`Dạng thu gọn của ${I('P')} có ${L.length} hạng tử.`,why:`${ph(P)} có ${n} hạng tử.`},
      {t:`Giá trị của ${I('P')} tại ${I('x')} = 1, ${I('y')} = ${MINUS}1 bằng ${sg(v)}.`,f:`Giá trị của ${I('P')} tại ${I('x')} = 1, ${I('y')} = ${MINUS}1 bằng ${sg(v+r.pick([-2,2]))}.`,why:`Thay x = 1, y = −1 vào dạng thu gọn được ${sg(v)}.`}],chk:()=>n<L.length})}
});
DS8x('ds8m-2-concept',1,'NB',[2],r=>{
  const {L,P}=uP8(r),d=degP8(P),Q=Pl.from([{c:r.nz(-5,5),ex:3,ey:1},{c:r.nz(-5,5),ex:1,ey:1},{c:r.nz(-9,9),ex:0,ey:0}]);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:'Mỗi đơn thức cũng là một đa thức.',f:'Một đơn thức không được coi là một đa thức.',why:'Đơn thức là đa thức chỉ có một hạng tử.'},
    {t:'Số 0 cũng là một đa thức, gọi là đa thức không.',f:'Số 0 không phải là một đa thức.',why:'Đa thức không là đa thức không có bậc xác định.'},
    {t:`Đa thức ${ph(Q)} có bậc 4.`,f:`Đa thức ${ph(Q)} có bậc 3.`,why:`Hạng tử bậc cao nhất là ${mo8(Q['3,1'],3,1)}, có bậc 3 + 1 = 4.`},
    {t:`Đa thức ${ph(P)} là đa thức thu gọn.`,f:`Đa thức ${termsHTML(L)} là đa thức thu gọn.`,why:`Đa thức thu gọn không còn hai hạng tử nào đồng dạng; đa thức ${termsHTML(L)} còn hai hạng tử đồng dạng (bậc ${d}).`}],chk:()=>true});
});
TLN8x('t8m-2-coef',1,'TH',[2],r=>{
  const {L,P,sh,k}=uP8(r),[ex,ey]=sh[k],v=P[ex+','+ey];
  return{kind:'tln',stem:`Thu gọn đa thức ${I('P')} = ${termsHTML(L)} rồi cho biết hệ số của hạng tử ${ex+ey?monoHTML(ex,ey):'tự do (không chứa biến)'} trong dạng thu gọn.`,ans:v,unit:'',
    sol:`Thu gọn: P = ${ph(P)}. Hệ số cần tìm là ${sg(v)}.`,chk:()=>v===Pl.from(L)[ex+','+ey]};
});
TLN8x('t8m-2-garden',1,'VD',[2],r=>{
  for(;;){const a=r.int(2,4),w=r.int(1,2),x=r.int(4,12),y=r.int(3,10),S=x*x+a*x*y-w*y;if(S>999)continue;
    return{kind:'tln',stem:`Một mảnh đất gồm một phần hình vuông cạnh ${I('x')} (m) và một phần hình chữ nhật có kích thước ${a}${I('x')} (m) × ${I('y')} (m) ghép lại. Trên phần hình chữ nhật, người ta làm một lối đi rộng ${w} m, dài ${I('y')} (m). Viết đa thức biểu thị diện tích phần đất còn lại rồi tính diện tích đó khi ${I('x')} = ${x}, ${I('y')} = ${y} (đơn vị: m²).`,ans:S,unit:'m²',
      sol:`S = x² + ${a}xy − ${w===1?'':w}y (m²). Khi x = ${x}, y = ${y}: S = ${x*x} + ${a*x*y} − ${w*y} = ${S} (m²).`,chk:()=>Pl.ev(Pl.from([{c:1,ex:2,ey:0},{c:a,ex:1,ey:1},{c:-w,ex:0,ey:1}]),x,y)===S}}
});
TL8x('tl8m-2-poly',1,'TH','alg',[2],r=>{
  for(;;){const {L,P}=uP8(r),d=degP8(P),x=r.nz(-2,2),y=r.nz(-2,2),v=Pl.ev(P,x,y);if(d<1)continue;
    return{kind:'tl',title:'Đa thức',parts:[{pts:.5,html:`Thu gọn đa thức ${I('P')} = ${termsHTML(L)} và tìm bậc của ${I('P')}.`},{pts:.5,html:`Tính giá trị của ${I('P')} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`}],
      sol:[ptxt([[`Cộng các hạng tử đồng dạng: P = ${ph(P)}.`,.25],[`Bậc của P là ${d}.`,.25]]),ptxt([[`Thay x = ${sg(x)}, y = ${sg(y)} vào dạng thu gọn.`,.25],[`P = ${sg(v)}.`,.25]])],chk:()=>true}}
});

/* ===================== Bài 3: Phép cộng, phép trừ đa thức ===================== */
N8x('m8m-3-add',1,'NB',[3],r=>{
  for(;;){const P=rP8(r),Q=rP8(r),S=Pl.add(P,Q);if(Object.keys(S).length<3)continue;
    return mkPoly(r,{stem:`Cho ${I('P')} = ${ph(P)} và ${I('Q')} = ${ph(Q)}. Đa thức ${I('P')} + ${I('Q')} là`,correct:S,wrongs:[Pl.sub(P,Q),Pl.sub(Q,P)],sol:`Bỏ ngoặc rồi cộng các hạng tử đồng dạng: P + Q = ${ph(S)}.`,chk:()=>Pl.eq(Pl.sub(S,Q),P)})}
});
N8x('m8m-3-findQ',1,'TH',[3],r=>{
  for(;;){const P=rP8(r),R=rP8(r),Q=Pl.sub(R,P),t=r.chance(.5);if(Object.keys(Q).length<3)continue;
    return mkPoly(r,{stem:t?`Đa thức ${I('Q')} thoả mãn ${I('Q')} + (${ph(P)}) = ${ph(R)} là`:`Đa thức ${I('Q')} thoả mãn (${ph(P)}) + ${I('Q')} = ${ph(R)} là`,correct:Q,wrongs:[Pl.add(R,P),Pl.sub(P,R)],
      sol:`Q = (${ph(R)}) − (${ph(P)}) = ${ph(Q)}.`,chk:()=>Pl.eq(Pl.add(Q,P),R)})}
});
N8x('m8m-3-deg',1,'TH',[3],r=>{
  for(;;){const top=r.pick([[3,1],[2,2],[1,3],[3,0]]),c=r.nz(-6,6),P=Pl.add(Pl.m(c,top[0],top[1]),rP8(r)),Q=Pl.add(Pl.m(c,top[0],top[1]),rP8(r)),D=Pl.sub(P,Q),d=degP8(D);if(d<1)continue;
    return mkNum(r,{stem:`Cho ${I('P')} = ${ph(P)} và ${I('Q')} = ${ph(Q)}. Bậc của đa thức ${I('P')} ${MINUS} ${I('Q')} là`,correct:d,cands:[4,d+1,d-1,top[0]+top[1]+1].filter(x=>x>=0),ok:x=>x>=0,
      sol:`P − Q = ${ph(D)} (hai hạng tử ${mo8(c,top[0],top[1])} triệt tiêu), có bậc ${d}.`,chk:()=>degP8(Pl.sub(P,Q))===d})}
});
DS8x('ds8m-3-ops',1,'TH',[3],r=>{
  for(;;){const P=rP8(r),Q=rP8(r),S=Pl.add(P,Q),D=Pl.sub(P,Q),dS=degP8(S);if(Object.keys(S).length<2||Object.keys(D).length<2||dS<1)continue;
    return mkDS(r,{stem:`Cho hai đa thức ${I('P')} = ${ph(P)} và ${I('Q')} = ${ph(Q)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('P')} + ${I('Q')} = ${ph(S)}.`,f:`${I('P')} + ${I('Q')} = ${ph(D)}.`,why:`Cộng các hạng tử đồng dạng: P + Q = ${ph(S)}.`},
      {t:`${I('P')} ${MINUS} ${I('Q')} = ${ph(D)}.`,f:`${I('P')} ${MINUS} ${I('Q')} = ${ph(Pl.neg(D))}.`,why:`Đổi dấu các hạng tử của Q rồi cộng: P − Q = ${ph(D)}.`},
      {t:`(${I('P')} + ${I('Q')}) + (${I('P')} ${MINUS} ${I('Q')}) = 2${I('P')}.`,f:`(${I('P')} + ${I('Q')}) + (${I('P')} ${MINUS} ${I('Q')}) = 2${I('Q')}.`,why:'Các hạng tử của Q triệt tiêu nhau.'},
      {t:`Đa thức ${I('P')} + ${I('Q')} có bậc ${dS}.`,f:`Đa thức ${I('P')} + ${I('Q')} có bậc ${dS+2}.`,why:`P + Q = ${ph(S)} có bậc ${dS}.`}],chk:()=>Pl.eq(Pl.add(S,D),Pl.sc(P,2))})}
});
TLN8x('t8m-3-coef',1,'TH',[3],r=>{
  for(;;){const P=rP8(r),Q=rP8(r),R=rP8(r),k=r.pick(['2,0','1,1','0,2','0,0']),E=Pl.add(Pl.sub(P,Q),R),v=E[k]||0;if(!v)continue;
    const nm=k==='0,0'?'hạng tử tự do (không chứa biến)':`hạng tử ${monoHTML(...k.split(',').map(Number))}`;
    return{kind:'tln',stem:`Cho ${I('A')} = ${ph(P)}, ${I('B')} = ${ph(Q)}, ${I('C')} = ${ph(R)}. Tìm hệ số của ${nm} trong đa thức ${I('A')} ${MINUS} ${I('B')} + ${I('C')}.`,ans:v,unit:'',
      sol:`A − B + C = ${ph(E)}. Hệ số cần tìm là ${sg(v)}.`,chk:()=>(P[k]||0)-(Q[k]||0)+(R[k]||0)===v}}
});
TLN8x('t8m-3-perim',1,'VD',[3],r=>{
  for(;;){const s=[[r.int(1,3),r.int(1,3),0],[r.int(1,3),r.int(-2,2),r.int(-3,3)],[r.int(1,3),r.nz(-2,2),r.int(0,4)]],x=r.int(3,9),y=r.int(1,6);
    const len=s.map(([a,b,c])=>a*x+b*y+c);if(len.some(l=>l<=0))continue;const [p,q,t]=len.sort((a,b)=>a-b);if(p+q<=t)continue;
    const L=s.map(([a,b,c])=>ph(Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1},{c,ex:0,ey:0}]))),Pm=s.reduce((A,[a,b,c])=>Pl.add(A,Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1},{c,ex:0,ey:0}])),{}),v=Pl.ev(Pm,x,y);
    return{kind:'tln',stem:`Một tam giác có độ dài ba cạnh là ${L[0]} (cm), ${L[1]} (cm) và ${L[2]} (cm). Viết đa thức biểu thị chu vi tam giác rồi tính chu vi khi ${I('x')} = ${x}, ${I('y')} = ${y} (đơn vị: cm).`,ans:v,unit:'cm',
      sol:`Chu vi: (${L[0]}) + (${L[1]}) + (${L[2]}) = ${ph(Pm)} (cm). Khi x = ${x}, y = ${y}: chu vi bằng ${v} cm.`,chk:()=>v===p+q+t}}
});
TL8x('tl8m-3-findM',1,'TH','alg',[3],r=>{
  for(;;){const P=rP8(r),Q=rP8(r),t=r.chance(.5),M=t?Pl.add(P,Q):Pl.sub(P,Q),x=r.nz(-2,2),y=r.nz(-2,2),v=Pl.ev(M,x,y);if(Object.keys(M).length<3)continue;
    return{kind:'tl',title:'Cộng, trừ đa thức',parts:[{pts:.5,html:`Tìm đa thức ${I('M')} biết ${t?`${I('M')} ${MINUS} (${ph(P)}) = ${ph(Q)}`:`(${ph(P)}) ${MINUS} ${I('M')} = ${ph(Q)}`}.`},{pts:.5,html:`Tính giá trị của ${I('M')} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`}],
      sol:[ptxt([[t?`M = (${ph(Q)}) + (${ph(P)})`:`M = (${ph(P)}) − (${ph(Q)})`,.25],[`= ${ph(M)}.`,.25]]),ptxt([[`Thay x = ${sg(x)}, y = ${sg(y)} vào M.`,.25],[`M = ${sg(v)}.`,.25]])],chk:()=>true}}
});
TL8x('tl8m-3-indep',1,'VD','alg',[3],r=>{
  for(;;){const A=rP8(r),B=rP8(r),k=r.nz(-9,9),C=Pl.add(Pl.sub(B,A),Pl.C(k)),S=Pl.add(A,B);if(Object.keys(C).length<3||Object.keys(S).length<3)continue;
    return{kind:'tl',title:'Cộng, trừ đa thức',parts:[{pts:.5,html:`Cho ba đa thức ${I('A')} = ${ph(A)}, ${I('B')} = ${ph(B)}, ${I('C')} = ${ph(C)}. Tính ${I('A')} + ${I('B')}.`},{pts:.5,html:`Chứng tỏ rằng giá trị của biểu thức ${I('A')} ${MINUS} ${I('B')} + ${I('C')} không phụ thuộc vào giá trị của các biến ${I('x')}, ${I('y')}.`}],
      sol:[ptxt([[`A + B = (${ph(A)}) + (${ph(B)})`,.25],[`= ${ph(S)}.`,.25]]),ptxt([[`A − B + C = (${ph(A)}) − (${ph(B)}) + (${ph(C)}), các hạng tử chứa biến triệt tiêu hết.`,.25],[`A − B + C = ${sg(k)}, là hằng số nên không phụ thuộc vào x, y.`,.25]])],chk:()=>Pl.eq(Pl.add(Pl.sub(A,B),C),Pl.C(k))}}
});

/* ===================== Bài 5: Phép chia đa thức cho đơn thức ===================== */
N8x('m8m-5-monodiv',1,'NB',[5],r=>{
  for(;;){const q=r.nz(-6,6),m=r.nz(-4,4),c=r.int(1,3),d=r.int(0,2),a=c+r.int(1,3),b=d+r.int(0,2);if(Math.abs(m)===1||(a===c&&b===d))continue;
    const ok=mo8(q,a-c,b-d);
    return mkTxt(r,{stem:`Kết quả của phép chia ${mo8(q*m,a,b)} : ${pM8(m,c,d)} là`,correct:ok,wrongs:[mo8(q,a+c,b+d),mo8(-q,a-c,b-d),mo8(q*m*m,a-c,b-d),mo8(q,a-c+1,b-d)],
      sol:`Chia hệ số cho hệ số: ${sg(q*m)} : ${pz(m)} = ${sg(q)}; chia luỹ thừa của từng biến: ${monoHTML(a,b)} : ${monoHTML(c,d)||'1'} = ${monoHTML(a-c,b-d)||'1'}. Kết quả: ${ok}.`,chk:()=>Pl.eq(Pl.mul(Pl.m(q,a-c,b-d),Pl.m(m,c,d)),Pl.m(q*m,a,b))})}
});
N8x('m8m-5-polydiv',1,'TH',[5],r=>{
  const sh=r.shuffle([[2,0],[1,0],[0,1],[1,1],[0,0],[2,1]]).slice(0,3),Q=Pl.from(sh.map(([ex,ey])=>({c:r.nz(-5,5),ex,ey}))),mc=r.pick([2,3,-2,-3,4,-4]),mx=r.int(1,2),my=r.int(1,2),m=Pl.m(mc,mx,my),P=Pl.mul(Q,m);
  return mkPoly(r,{stem:`Kết quả của phép chia (${ph(P)}) : ${pM8(mc,mx,my)} là`,correct:Q,wrongs:[Pl.neg(Q),Pl.mul(Q,Pl.m(1,1,0))],
    sol:`Chia từng hạng tử của đa thức cho đơn thức ${ph(m)} rồi cộng các kết quả: ${ph(Q)}.`,chk:()=>Pl.eq(Pl.mul(Q,m),P)});
});
N8x('m8m-5-cond',1,'TH',[5],r=>{
  const a=r.int(2,5),b=r.int(2,5),p=r.int(Math.max(a,b),6),q=r.int(Math.max(a,b),6),n=Math.max(a,b),N=`<sup>${I('n')}</sup>`,c=r.nz(-7,7);
  return mkNum(r,{stem:`Số tự nhiên ${I('n')} nhỏ nhất để đa thức ${I('x')}${N}${I('y')}${sup(p)} ${c<0?MINUS:'+'} ${Math.abs(c)}${I('x')}${sup(q)}${I('y')}${N} chia hết cho đơn thức ${mo8(r.pick([2,3,5]),a,b)} là`,correct:n,cands:[a,b,a+b,n+1,Math.min(a,b)],ok:x=>x>=0,
    sol:`Mỗi hạng tử phải chia hết cho ${monoHTML(a,b)}: cần n ≥ ${a} (hạng tử thứ nhất, số mũ của x) và n ≥ ${b} (hạng tử thứ hai, số mũ của y). Vậy n nhỏ nhất là ${n}.`,chk:()=>n>=a&&n>=b&&p>=b&&q>=a});
});
DS8x('ds8m-5-calc',1,'TH',[5],r=>{
  const k=r.pick([2,3,4]),a=r.nz(-4,4),b=r.nz(-4,4),c=r.nz(-4,4),Q=Pl.from([{c:a,ex:2,ey:0},{c:b,ex:1,ey:1},{c,ex:0,ey:0}]),m=Pl.m(k,1,2),P=Pl.mul(Q,m),x=r.nz(-2,2),y=r.nz(-2,2),v=Pl.ev(Q,x,y);
  return mkDS(r,{stem:`Cho đa thức ${I('A')} = ${ph(P)} và đơn thức ${I('B')} = ${ph(m)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Đa thức ${I('A')} chia hết cho đơn thức ${I('B')}.`,f:`Đa thức ${I('A')} không chia hết cho đơn thức ${I('B')}.`,why:`Mỗi hạng tử của A đều chứa ${monoHTML(1,2)} và có hệ số chia hết cho ${k}.`},
    {t:`${I('A')} : ${I('B')} = ${ph(Q)}.`,f:`${I('A')} : ${I('B')} = ${ph(Pl.from([{c:a,ex:3,ey:2},{c:b,ex:2,ey:3},{c,ex:1,ey:2}]))}.`,why:`Chia từng hạng tử của A cho ${ph(m)}.`},
    {t:`Thương của phép chia ${I('A')} : ${I('B')} có bậc 2.`,f:`Thương của phép chia ${I('A')} : ${I('B')} có bậc 5.`,why:`Thương ${ph(Q)} có bậc 2.`},
    {t:`Giá trị của thương tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)} bằng ${sg(v)}.`,f:`Giá trị của thương tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)} bằng ${sg(v+r.pick([-2,-1,1,2]))}.`,why:`Thay vào ${ph(Q)} được ${sg(v)}.`}],chk:()=>Pl.eq(Pl.mul(Q,m),P)});
});
TLN8x('t8m-5-sumcoef',1,'TH',[5],r=>{
  for(;;){const sh=r.shuffle([[2,1],[1,2],[1,1],[2,0],[0,2],[1,0],[0,0]]).slice(0,3),Q=Pl.from(sh.map(([ex,ey])=>({c:r.nz(-6,6),ex,ey}))),m=Pl.m(r.pick([2,3,-2,-3,5]),r.int(1,3),r.int(1,2)),P=Pl.mul(Q,m),v=Pl.ev(Q,1,1);if(!v)continue;
    return{kind:'tln',stem:`Gọi ${I('Q')} là thương của phép chia (${ph(P)}) : ${pM8(m[Object.keys(m)[0]],...Object.keys(m)[0].split(',').map(Number))}. Tính tổng các hệ số của ${I('Q')}.`,ans:v,unit:'',
      sol:`Q = ${ph(Q)}. Tổng các hệ số của Q bằng ${sg(v)}.`,chk:()=>Pl.eq(Pl.mul(Q,m),P)}}
});
TL8x('tl8m-5-div',1,'TH','alg',[5],r=>{
  const k=r.pick([2,3,-2,-3]),Q=Pl.from([{c:r.nz(-4,4),ex:2,ey:1},{c:r.nz(-4,4),ex:1,ey:2},{c:r.nz(-4,4),ex:1,ey:0}]),m=Pl.m(k,1,1),P=Pl.mul(Q,m);
  const j=r.pick([2,4,5,-4]),R=Pl.from([{c:r.nz(-3,3),ex:3,ey:0},{c:r.nz(-3,3),ex:2,ey:1},{c:r.nz(-3,3),ex:1,ey:0}]),n=Pl.m(j,2,0),U=Pl.mul(R,n);
  return{kind:'tl',title:'Chia đa thức cho đơn thức',parts:[{pts:.5,html:`Thực hiện phép chia (${ph(P)}) : ${pM8(k,1,1)}.`},{pts:.5,html:`Thực hiện phép chia (${ph(U)}) : ${pM8(j,2,0)}.`}],
    sol:[ptxt([[`Chia từng hạng tử cho ${ph(m)}.`,.25],[`Kết quả: ${ph(Q)}.`,.25]]),ptxt([[`Chia từng hạng tử cho ${ph(n)}.`,.25],[`Kết quả: ${ph(R)}.`,.25]])],chk:()=>Pl.eq(Pl.mul(R,n),U)&&Pl.eq(Pl.mul(Q,m),P)};
});
TL8x('tl8m-5-rect',1,'VD','real',[5],r=>{
  for(;;){const k=r.int(2,4),a=r.int(2,5),b=r.int(1,4),x=r.int(2,8),y=r.int(1,6);if(a*x<=k*y)continue;
    const S=Pl.from([{c:k*a,ex:1,ey:1},{c:k*b,ex:0,ey:2}]),L=Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1}]),P=2*(a*x+b*y+k*y);
    return{kind:'tl',title:'Chia đa thức cho đơn thức',parts:[{pts:.5,html:`Một mảnh vườn hình chữ nhật có diện tích ${ph(S)} (m²) và chiều rộng ${k}${I('y')} (m). Tìm đa thức biểu thị chiều dài của mảnh vườn.`},{pts:.5,html:`Tính chu vi mảnh vườn khi ${I('x')} = ${x}, ${I('y')} = ${y}.`}],
      sol:[ptxt([[`Chiều dài = diện tích : chiều rộng = (${ph(S)}) : ${k}y`,.25],[`= ${ph(L)} (m).`,.25]]),ptxt([[`Chu vi: 2(${ph(L)} + ${k}y) = ${ph(Pl.sc(Pl.add(L,Pl.m(k,0,1)),2))} (m).`,.25],[`Khi x = ${x}, y = ${y}: chu vi bằng ${P} m.`,.25]])],chk:()=>Pl.eq(Pl.mul(L,Pl.m(k,0,1)),S)}}
});

/* ===================== Bài 7, 8: Lập phương của tổng, hiệu; tổng, hiệu hai lập phương ===================== */
N8x('m8m-7-xy',2,'NB',[7],r=>{
  for(;;){const a=r.int(1,3),b=r.int(1,3),s=r.chance(.5)?1:-1;if(a===1&&b===1)continue;
    const A=Pl.m(a,1,0),B=Pl.m(s*b,0,1),ok=Pl.pow(Pl.add(A,B),3);
    const W=[Pl.add(Pl.pow(A,3),Pl.pow(B,3)),Pl.add(ok,Pl.m(-2*3*a*a*s*b,2,1)),Pl.from([{c:a**3,ex:3},{c:a*a*s*b,ex:2,ey:1},{c:a*b*b,ex:1,ey:2},{c:s*b**3,ex:0,ey:3}]),Pl.pow(Pl.sub(A,B),3)];
    return mkPoly(r,{stem:`Khai triển (${ph(Pl.add(A,B))})${sup(3)} ta được`,correct:ok,wrongs:W,sol:`(A ${s>0?'+':'−'} B)³ = A³ ${s>0?'+':'−'} 3A²B + 3AB² ${s>0?'+':'−'} B³ với A = ${ph(A)}, B = ${ph(Pl.m(b,0,1))}: ${ph(ok)}.`,chk:()=>Pl.eq(ok,Pl.mul(Pl.add(A,B),Pl.pow(Pl.add(A,B),2)))})}
});
N8x('m8m-7-back',2,'TH',[7],r=>{
  const a=r.int(1,2),k=r.int(1,5),s=r.chance(.5)?1:-1,X=Pl.m(a,1,0),P=Pl.pow(Pl.add(X,Pl.C(s*k)),3),cu=(m,t)=>`(${ph(Pl.add(Pl.m(m,1,0),Pl.C(t)))})${sup(3)}`;
  return mkTxt(r,{stem:`Viết đa thức ${ph(P)} dưới dạng lập phương của một ${s>0?'tổng':'hiệu'}, ta được`,correct:cu(a,s*k),wrongs:[cu(a,-s*k),cu(a,s*k*3),cu(a,s*k*k),cu(a*a,s*k),cu(a,s*(k+1)),cu(a+1,s*k)],
    sol:`${ph(P)} = (${ph(X)})³ ${s>0?'+':'−'} 3·(${ph(X)})²·${k} + 3·${ph(X)}·${k}² ${s>0?'+':'−'} ${k}³ = ${cu(a,s*k)}.`,chk:()=>true});
});
TLN8x('t8m-7-simpl',2,'TH',[7],r=>{
  for(;;){const a=r.int(1,4),n=r.nz(-9,9),t=r.chance(.5),v=t?6*a*n*n+2*a**3:6*a*a*n;if(Math.abs(v)>9999)continue;
    const E=t?Pl.sub(Pl.pow(lin(1,a),3),Pl.pow(lin(1,-a),3)):Pl.sub(Pl.add(Pl.pow(lin(1,a),3),Pl.pow(lin(1,-a),3)),Pl.m(2,3,0));
    return{kind:'tln',stem:`Rút gọn biểu thức ${I('A')} = (${I('x')} + ${a})${sup(3)} ${t?MINUS:'+'} (${I('x')} ${MINUS} ${a})${sup(3)}${t?'':` ${MINUS} 2${I('x')}${sup(3)}`} rồi tính giá trị của ${I('A')} tại ${I('x')} = ${sg(n)}.`,ans:v,unit:'',
      sol:`Khai triển hai lập phương: A = ${ph(E)}. Tại x = ${sg(n)}: A = ${sg(v)}.`,chk:()=>Pl.ev(E,n,0)===v}}
});
TL8x('tl8m-7-simpl',2,'VD','alg',[7],r=>{
  const a=r.int(1,3),m=r.nz(-5,5),E=Pl.sub(Pl.add(Pl.pow(lin(1,a),3),Pl.pow(lin(1,-a),3)),Pl.m(2,3,0)),v=6*a*a*m;
  return{kind:'tl',title:'Lập phương của một tổng, một hiệu',parts:[{pts:.5,html:`Rút gọn biểu thức ${I('A')} = (${I('x')} + ${a})${sup(3)} + (${I('x')} ${MINUS} ${a})${sup(3)} ${MINUS} 2${I('x')}${sup(3)}.`},{pts:.5,html:`Tìm ${I('x')} biết ${I('A')} = ${sg(v)}.`}],
    sol:[ptxt([[`(x + ${a})³ + (x − ${a})³ = (x³ + ${3*a}x² + ${3*a*a}x + ${a**3}) + (x³ − ${3*a}x² + ${3*a*a}x − ${a**3}) = 2x³ + ${6*a*a}x.`,.25],[`A = ${ph(E)}.`,.25]]),ptxt([[`${ph(E)} = ${sg(v)}.`,.25],[`x = ${sg(v)} : ${6*a*a} = ${sg(m)}.`,.25]])],chk:()=>Pl.eq(E,Pl.m(6*a*a,1,0))};
});
const tri8=(b,c,k=1)=>ph(Pl.from([{c:k*k,ex:2},{c:b,ex:1},{c:c,ex:0}]));
N8x('m8m-8-which',2,'NB',[8],r=>{
  const k=r.int(1,3),m=r.int(1,5),s=r.chance(.5)?1:-1,X=ph(Pl.m(k,1,0)),S=s>0?'+':MINUS;
  if(k===1&&m===1)return T.nlc['m8m-8-which'].gen(r);
  const ok=`(${X} ${S} ${m})(${tri8(-s*k*m,m*m,k)})`;
  return mkTxt(r,{stem:`Đa thức ${ph(Pl.add(Pl.m(k**3,3,0),Pl.C(s*m**3)))} được viết dưới dạng tích là`,correct:ok,wrongs:[`(${X} ${S} ${m})(${tri8(s*k*m,m*m,k)})`,`(${X} ${S} ${m})(${tri8(-2*s*k*m,m*m,k)})`,`(${X} ${s>0?MINUS:'+'} ${m})(${tri8(-s*k*m,m*m,k)})`,`(${X} ${S} ${m})${sup(3)}`],
    sol:`A³ ${s>0?'+':'−'} B³ = (A ${s>0?'+':'−'} B)(A² ${s>0?'−':'+'} AB + B²) với A = ${X}, B = ${m}.`,chk:()=>Pl.eq(Pl.mul(Pl.add(Pl.m(k,1,0),Pl.C(s*m)),Pl.from([{c:k*k,ex:2},{c:-s*k*m,ex:1},{c:m*m,ex:0}])),Pl.add(Pl.m(k**3,3,0),Pl.C(s*m**3)))});
});
TLN8x('t8m-8-fast',2,'TH',[8],r=>{
  for(;;){const s=r.nz(-9,9),p=r.int(-12,12),v=s**3-3*p*s;if(s*s<4*p||String(v).length>4)continue;
    return{kind:'tln',stem:`Cho hai số ${I('x')}, ${I('y')} thoả mãn ${I('x')} + ${I('y')} = ${sg(s)} và ${I('x')}${I('y')} = ${sg(p)}. Tính ${I('x')}${sup(3)} + ${I('y')}${sup(3)}.`,ans:v,unit:'',
      sol:`x³ + y³ = (x + y)³ − 3xy(x + y) = ${pz(s)}³ − 3·${pz(p)}·${pz(s)} = ${sg(s**3)} ${-3*p*s<0?'−':'+'} ${Math.abs(3*p*s)} = ${sg(v)}.`,chk:()=>v===s*(s*s-2*p)-p*s}}
});
DS8x('ds8m-78-hdt',2,'TH',[7,8],r=>{
  const a=r.int(1,4),b=r.int(1,5),c=r.int(1,5),d=r.int(1,4),X=I('x');
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`(${X} + ${a})${sup(3)} = ${ph(Pl.pow(lin(1,a),3))}.`,f:`(${X} + ${a})${sup(3)} = ${ph(Pl.from([{c:1,ex:3},{c:a,ex:2},{c:a*a,ex:1},{c:a**3,ex:0}]))}.`,why:`(A + B)³ = A³ + 3A²B + 3AB² + B³.`},
    {t:`${X}${sup(3)} ${MINUS} ${b**3} = (${X} ${MINUS} ${b})(${tri8(b,b*b)}).`,f:`${X}${sup(3)} ${MINUS} ${b**3} = (${X} ${MINUS} ${b})(${tri8(-b,b*b)}).`,why:`A³ − B³ = (A − B)(A² + AB + B²).`},
    {t:`(${X} ${MINUS} ${c})${sup(3)} = ${MINUS}(${c} ${MINUS} ${X})${sup(3)}.`,f:`(${X} ${MINUS} ${c})${sup(3)} = (${c} ${MINUS} ${X})${sup(3)}.`,why:`x − ${c} = −(${c} − x) nên (x − ${c})³ = −(${c} − x)³.`},
    {t:`${ph(Pl.add(Pl.m(8,3,0),Pl.C(d**3)))} = (2${X} + ${d})(${tri8(-2*d,d*d,2)}).`,f:`${ph(Pl.add(Pl.m(8,3,0),Pl.C(d**3)))} = (2${X} + ${d})(${tri8(2*d,d*d,2)}).`,why:`A³ + B³ = (A + B)(A² − AB + B²) với A = 2x, B = ${d}.`}],chk:()=>true});
});
TLN8x('t8m-78-diff',2,'VD',[7,8],r=>{
  for(;;){const s=r.nz(-8,8),p=r.int(-10,15),v=s**3+3*p*s;if(s*s+4*p<0||Math.abs(v)>9999)continue;
    return{kind:'tln',stem:`Cho hai số ${I('x')}, ${I('y')} thoả mãn ${I('x')} ${MINUS} ${I('y')} = ${sg(s)} và ${I('x')}${I('y')} = ${sg(p)}. Tính ${I('x')}${sup(3)} ${MINUS} ${I('y')}${sup(3)}.`,ans:v,unit:'',
      sol:`(x − y)³ = x³ − y³ − 3xy(x − y) nên x³ − y³ = (x − y)³ + 3xy(x − y) = ${pz(s)}³ + 3·${pz(p)}·${pz(s)} = ${sg(v)}.`,chk:()=>v===s*(s*s+3*p)}}
});
TL8x('tl8m-78-simpl',2,'VD','alg',[7,8],r=>{
  for(;;){const a=r.int(1,4),n=r.nz(-6,6),E=Pl.sub(Pl.pow(lin(1,-a),3),Pl.mul(lin(1,-a),Pl.from([{c:1,ex:2},{c:a,ex:1},{c:a*a,ex:0}]))),v=Pl.ev(E,n,0);if(Math.abs(v)>9999||n===a)continue;
    return{kind:'tl',title:'Hằng đẳng thức',parts:[{pts:.5,html:`Rút gọn biểu thức ${I('A')} = (${I('x')} ${MINUS} ${a})${sup(3)} ${MINUS} (${I('x')} ${MINUS} ${a})(${tri8(a,a*a)}).`},{pts:.5,html:`Tính giá trị của ${I('A')} tại ${I('x')} = ${sg(n)}.`}],
      sol:[ptxt([[`(x − ${a})³ = ${ph(Pl.pow(lin(1,-a),3))}; (x − ${a})(${tri8(a,a*a)}) = x³ − ${a**3}.`,.25],[`A = ${ph(E)}.`,.25]]),ptxt([[`Thay x = ${sg(n)}: A = ${sg(-3*a)}·${pz(n*n)} + ${3*a*a}·${pz(n)}.`,.25],[`A = ${sg(v)}.`,.25]])],chk:()=>Pl.eq(E,Pl.from([{c:-3*a,ex:2},{c:3*a*a,ex:1}]))}}
});

/* ===================== Bài 9: Phân tích đa thức thành nhân tử ===================== */
N8x('m8m-9-common',2,'NB',[9],r=>{
  for(;;){const g=r.int(2,6),a=r.int(1,5),b=r.nz(-5,5);if(gcd(a,Math.abs(b))!==1||Math.abs(a)===Math.abs(b))continue;
    const P=Pl.from([{c:g*a,ex:2,ey:1},{c:g*b,ex:1,ey:2}]),in1=ph(Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1}]));
    const ok=`${mo8(g,1,1)}(${in1})`;
    return mkTxt(r,{stem:`Phân tích đa thức ${ph(P)} thành nhân tử ta được`,correct:ok,wrongs:[`${mo8(g,1,0)}(${in1})`,`${mo8(g,1,1)}(${ph(Pl.from([{c:a,ex:1,ey:0},{c:-b,ex:0,ey:1}]))})`,`${mo8(g,2,2)}(${in1})`,`${mo8(g,1,1)}(${ph(Pl.from([{c:b,ex:1,ey:0},{c:a,ex:0,ey:1}]))})`],
      sol:`Nhân tử chung là ${mo8(g,1,1)}: ${ph(P)} = ${mo8(g,1,1)}·${a<0?'(':''}${mo8(a,1,0)}${a<0?')':''} + ${mo8(g,1,1)}·${b<0?'(':''}${mo8(b,0,1)}${b<0?')':''} = ${ok}.`,chk:()=>Pl.eq(Pl.mul(Pl.m(g,1,1),Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1}])),P)})}
});
N8x('m8m-9-group',2,'TH',[9],r=>{
  const k=r.nz(-6,6),m=r.nz(-6,6),t=r.chance(.5),X=I('x'),Y=I('y'),f=(u,v)=>`(${u} ${v<0?MINUS:'+'} ${Math.abs(v)})`;
  if(t){/* x² − xy + kx − ky = (x − y)(x + k) */
    const P=Pl.from([{c:1,ex:2,ey:0},{c:-1,ex:1,ey:1},{c:k,ex:1,ey:0},{c:-k,ex:0,ey:1}]);
    return mkTxt(r,{stem:`Phân tích đa thức ${ph(P)} thành nhân tử ta được`,correct:`(${X} ${MINUS} ${Y})${f(X,k)}`,wrongs:[`(${X} + ${Y})${f(X,k)}`,`(${X} ${MINUS} ${Y})${f(X,-k)}`,`(${X} ${MINUS} ${Y})${f(Y,k)}`,`${X}(${X} ${MINUS} ${Y}) ${k<0?MINUS:'+'} ${Math.abs(k)}`],
      sol:`Nhóm: (x² − xy) + (${sg(k)}x ${k<0?'+':'−'} ${Math.abs(k)}y) = x(x − y) ${k<0?'−':'+'} ${Math.abs(k)}(x − y) = (x − y)(x ${k<0?'−':'+'} ${Math.abs(k)}).`,chk:()=>Pl.eq(Pl.mul(Pl.from([{c:1,ex:1},{c:-1,ex:0,ey:1}]),lin(1,k)),P)})}
  const P=Pl.from([{c:1,ex:1,ey:1},{c:k,ex:1,ey:0},{c:m,ex:0,ey:1},{c:k*m,ex:0,ey:0}]);
  return mkTxt(r,{stem:`Phân tích đa thức ${ph(P)} thành nhân tử ta được`,correct:`${f(X,m)}${f(Y,k)}`,wrongs:[`${f(X,k)}${f(Y,m)}`,`${f(X,-m)}${f(Y,-k)}`,`${f(X,m)}${f(Y,-k)}`,`${f(X,-m)}${f(Y,k)}`],
    sol:`Nhóm: (xy ${k<0?'−':'+'} ${Math.abs(k)}x) + (${sg(m)}y ${k*m<0?'−':'+'} ${Math.abs(k*m)}) = x(y ${k<0?'−':'+'} ${Math.abs(k)}) ${m<0?'−':'+'} ${Math.abs(m)}(y ${k<0?'−':'+'} ${Math.abs(k)}) = (x ${m<0?'−':'+'} ${Math.abs(m)})(y ${k<0?'−':'+'} ${Math.abs(k)}).`,chk:()=>Pl.eq(Pl.mul(lin(1,m),Pl.from([{c:1,ex:0,ey:1},{c:k,ex:0,ey:0}])),P)});
});
TLN8x('t8m-9-solve',2,'TH',[9],r=>{
  for(;;){const a=r.nz(-9,9),b=r.nz(-9,9),t=r.chance(.5);if(a===-b)continue;const X=I('x'),v=t?a-b:Math.max(a,-b);
    return{kind:'tln',stem:`Tìm ${X} biết ${X}(${X} ${a<0?'+':MINUS} ${Math.abs(a)}) ${b<0?MINUS:'+'} ${Math.abs(b)}(${X} ${a<0?'+':MINUS} ${Math.abs(a)}) = 0. ${t?'Tính tổng các giá trị của '+X+' tìm được.':'Giá trị lớn nhất của '+X+' tìm được là bao nhiêu?'}`,ans:v,unit:'',
      sol:`Đặt nhân tử chung: (x ${a<0?'+':'−'} ${Math.abs(a)})(x ${b<0?'−':'+'} ${Math.abs(b)}) = 0, nên x = ${sg(a)} hoặc x = ${sg(-b)}. ${t?`Tổng: ${sg(a)} + ${pz(-b)} = ${sg(v)}.`:`Giá trị lớn nhất là ${sg(v)}.`}`,chk:()=>a*(a-a)+b*(a-a)===0&&(-b)*(-b-a)+b*(-b-a)===0}}
});
TLN8x('t8m-9-calc',2,'TH',[9],r=>{
  const t=r.int(0,2);
  if(t===0){const m=r.int(51,99),n=100-m,v=100*(m-n);return{kind:'tln',stem:`Tính nhanh: ${m}${sup(2)} ${MINUS} ${n}${sup(2)}.`,ans:v,unit:'',sol:`${m}² − ${n}² = (${m} − ${n})(${m} + ${n}) = ${m-n}·100 = ${v}.`,chk:()=>m*m-n*n===v}}
  if(t===1){const k=r.int(11,99),a=r.int(11,89),b=100-a,v=100*k;return{kind:'tln',stem:`Tính nhanh: ${k}·${a} + ${k}·${b}.`,ans:v,unit:'',sol:`${k}·${a} + ${k}·${b} = ${k}·(${a} + ${b}) = ${k}·100 = ${v}.`,chk:()=>k*a+k*b===v}}
  const a=r.int(2,9)*10,b=r.int(1,3),m=a+b,n=a-b,v=a*a;
  return{kind:'tln',stem:`Tính nhanh: ${m}·${n} + ${b*b}.`,ans:v,unit:'',sol:`${m}·${n} + ${b*b} = (${a} + ${b})(${a} − ${b}) + ${b}² = ${a}² − ${b}² + ${b}² = ${v}.`,chk:()=>m*n+b*b===v};
});
TL8x('tl8m-9-fac',2,'TH','alg',[9],r=>{
  const k=r.int(2,5),a=r.int(1,6),b=r.int(1,6),X=I('x'),Y=I('y'),P=Pl.from([{c:k,ex:3},{c:-k*a*a,ex:1}]),Q=Pl.add(Pl.pow(Pl.from([{c:1,ex:1},{c:-1,ex:0,ey:1}]),2),Pl.C(-b*b));
  return{kind:'tl',title:'Phân tích đa thức thành nhân tử',parts:[{pts:.5,html:`Phân tích đa thức ${ph(P)} thành nhân tử.`},{pts:.5,html:`Phân tích đa thức ${ph(Q)} thành nhân tử.`}],
    sol:[ptxt([[`${ph(P)} = ${k}x(x² − ${a*a})`,.25],[`= ${k}x(x − ${a})(x + ${a}).`,.25]]),ptxt([[`${ph(Q)} = (x − y)² − ${b}²`,.25],[`= (x − y − ${b})(x − y + ${b}).`,.25]])],
    chk:()=>Pl.eq(Pl.mul(Pl.from([{c:1,ex:1},{c:-1,ex:0,ey:1},{c:-b,ex:0}]),Pl.from([{c:1,ex:1},{c:-1,ex:0,ey:1},{c:b,ex:0}])),Q)};
});

/* ===================== Bài 10: Tứ giác ===================== */
N8x('m8m-10-ext',3,'TH',[10],r=>{
  for(;;){const A=r.int(10,26)*5,B=r.int(10,26)*5,C=r.int(10,26)*5,D=360-A-B-C;if(D<40||D>170)continue;const e=180-D;
    return mkNum(r,{stem:`Tứ giác ${I('ABCD')} có ${ANG('A')} = ${A}°, ${ANG('B')} = ${B}°, ${ANG('C')} = ${C}°. Số đo góc ngoài tại đỉnh ${I('D')} là`,correct:e,f:x=>x+'°',cands:[D,e+10,e-10,360-e].filter(x=>x>0&&x<360),ok:x=>x>0&&x<360,step:5,
      sol:`${ANG('D')} = 360° − (${A}° + ${B}° + ${C}°) = ${D}°. Góc ngoài tại đỉnh D kề bù với ${ANG('D')}: 180° − ${D}° = ${e}°.`,chk:()=>A+B+C+D===360&&e+D===180})}
});
N8x('m8m-10-concept',3,'NB',[10],r=>{
  const TR=['Tổng các góc của một tứ giác bằng 360°.','Mỗi tứ giác có hai đường chéo.','Tứ giác lồi là tứ giác luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào của tứ giác đó.','Một tứ giác có nhiều nhất ba góc nhọn.'];
  const FA=['Tổng các góc của một tứ giác bằng 180°.','Một tứ giác có thể có bốn góc nhọn.','Mỗi tứ giác có bốn đường chéo.','Tứ giác có ba góc vuông thì góc còn lại là góc nhọn.','Một tứ giác có thể có bốn góc tù.'];
  const t=r.chance(.6);
  return mkTxt(r,{stem:`Khẳng định nào sau đây ${t?'đúng':'sai'}?`,correct:r.pick(t?TR:FA),wrongs:r.shuffle(t?FA:TR),
    sol:'Tổng các góc của tứ giác là 360°, nên tứ giác không thể có bốn góc nhọn (tổng nhỏ hơn 360°) hay bốn góc tù (tổng lớn hơn 360°); tứ giác có ba góc vuông thì góc còn lại cũng vuông. Mỗi tứ giác có hai đường chéo. Tứ giác lồi nằm về một phía của đường thẳng chứa bất kì cạnh nào.',chk:()=>true});
});
DS8x('ds8m-10-angles',3,'TH',[10],r=>{
  for(;;){const A=r.int(14,26)*5,B=r.int(10,26)*5,C=(360-A-B)/2;if(!Number.isInteger(C)||C<50||C>=180||C===90||A+C===180)continue;
    const tu=[A,B,C,C].filter(x=>x>90).length;
    return mkDS(r,{stem:`Tứ giác ${I('ABCD')} có ${ANG('A')} = ${A}°, ${ANG('B')} = ${B}° và ${ANG('C')} = ${ANG('D')}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${ANG('C')} = ${C}°.`,f:`${ANG('C')} = ${C+10}°.`,why:`${ANG('C')} + ${ANG('D')} = 360° − ${A}° − ${B}° = ${2*C}°, nên ${ANG('C')} = ${ANG('D')} = ${C}°.`},
      {t:`${ANG('A')} + ${ANG('C')} = ${A+C}°.`,f:`${ANG('A')} + ${ANG('C')} = 180°.`,why:`${A}° + ${C}° = ${A+C}°.`},
      {t:`Góc ngoài tại đỉnh ${I('A')} có số đo ${180-A}°.`,f:`Góc ngoài tại đỉnh ${I('A')} có số đo ${A}°.`,why:`Góc ngoài kề bù với ${ANG('A')}: 180° − ${A}° = ${180-A}°.`},
      {t:`Tứ giác ${I('ABCD')} có đúng ${tu} góc tù.`,f:`Tứ giác ${I('ABCD')} có đúng ${tu===3?1:tu+1} góc tù.`,why:`Các góc là ${A}°, ${B}°, ${C}°, ${C}°.`}],chk:()=>A+B+2*C===360&&A+C!==180})}
});
TLN8x('t8m-10-kite',3,'VD',[10],r=>{
  for(;;){const A=r.int(10,30)*4,C=r.int(10,30)*4,B=(360-A-C)/2;if(B<=20||B>=170||A+C>=320)continue;
    return{kind:'tln',stem:`Tứ giác ${I('ABCD')} có ${I('AB')} = ${I('AD')}, ${I('CB')} = ${I('CD')}, ${ANG('A')} = ${A}° và ${ANG('C')} = ${C}°. Tính số đo ${ANG('B')} (đơn vị: độ).`,ans:B,unit:'°',
      sol:`ΔABC = ΔADC (c.c.c: AB = AD, CB = CD, AC chung) nên ${ANG('B')} = ${ANG('D')}. Do đó ${ANG('B')} = (360° − ${A}° − ${C}°) : 2 = ${B}°.`,chk:()=>A+C+2*B===360}}
});
TL8x('tl8m-10-bis',3,'VD','geo',[10],r=>{
  for(;;){const A=r.int(14,26)*5,B=r.int(14,26)*5,C=r.int(6,12)*10,D=360-A-B-C;if(D<50||D>=170||(A+B)%2||D%2)continue;const E=(A+B)/2;
    return{kind:'tl',title:'Tứ giác',parts:[{pts:.5,html:`Cho tứ giác ${I('ABCD')} có ${ANG('A')} = ${A}°, ${ANG('B')} = ${B}°, ${ANG('C')} = ${C}°. Tính số đo ${ANG('D')}.`},{pts:.5,html:`Các tia phân giác của ${ANG('C')} và ${ANG('D')} cắt nhau tại ${I('E')}. Tính số đo ${ANG('CED')}.`}],
      sol:[ptxt([[`Tổng các góc của tứ giác bằng 360°.`,.25],[`${ANG('D')} = 360° − ${A}° − ${B}° − ${C}° = ${D}°.`,.25]]),
        ptxt([[`${ANG('ECD')} = ${C}° : 2 = ${C/2}°; ${ANG('EDC')} = ${D}° : 2 = ${D/2}°.`,.25],[`Trong tam giác ECD: ${ANG('CED')} = 180° − ${C/2}° − ${D/2}° = ${E}°.`,.25]])],chk:()=>180-C/2-D/2===E}}
});

/* ===================== Bài 11: Hình thang cân ===================== */
N8x('m8m-11-angle',3,'NB',[11],r=>{
  const d=r.int(9,17)*5,t=r.chance(.5);
  return mkNum(r,{stem:t?`Hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${ANG('C')} = ${d}°. Số đo ${ANG('A')} là`:`Hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${ANG('A')} = ${180-d}°. Số đo ${ANG('D')} là`,correct:t?180-d:d,f:x=>x+'°',cands:t?[d,90,180-d+10,2*d]:[180-d,90,d+10,d-10],ok:x=>x>0&&x<180,step:5,
    sol:t?`Hình thang cân có ${ANG('D')} = ${ANG('C')} = ${d}°; AB ∥ CD nên ${ANG('A')} + ${ANG('D')} = 180°, suy ra ${ANG('A')} = ${180-d}°.`:`AB ∥ CD nên ${ANG('A')} + ${ANG('D')} = 180°, suy ra ${ANG('D')} = ${d}°.`,chk:()=>true});
});
N8x('m8m-11-sign',3,'NB',[11],r=>{
  const TR=['Hình thang có hai đường chéo bằng nhau là hình thang cân.','Hình thang có hai góc kề một đáy bằng nhau là hình thang cân.','Trong hình thang cân, hai cạnh bên bằng nhau.','Trong hình thang cân, hai đường chéo bằng nhau.'];
  const FA=['Hình thang có hai cạnh bên bằng nhau là hình thang cân.','Trong hình thang cân, hai đường chéo vuông góc với nhau.','Tứ giác có hai đường chéo bằng nhau là hình thang cân.','Hình thang cân có hai góc đối bằng nhau.'];
  const t=r.chance(.6);
  return mkTxt(r,{stem:`Khẳng định nào sau đây ${t?'đúng':'sai'}?`,correct:r.pick(t?TR:FA),wrongs:r.shuffle(t?FA:TR),
    sol:'Hình thang cân có hai cạnh bên bằng nhau, hai đường chéo bằng nhau. Dấu hiệu: hình thang có hai góc kề một đáy bằng nhau hoặc hai đường chéo bằng nhau là hình thang cân. Hình thang có hai cạnh bên bằng nhau có thể là hình bình hành. Hai góc đối của hình thang cân bù nhau. Tứ giác có hai đường chéo bằng nhau chưa chắc là hình thang.',chk:()=>true});
});
N8x('m8m-11-side',3,'TH',[11],r=>{
  for(;;){const a=r.int(3,12),b=a+2*r.int(1,6),c=r.int(3,15);if(2*c<=b-a)continue;const P=a+b+2*c;
    return mkNum(r,{stem:`Hình thang cân có hai đáy dài ${a} cm và ${b} cm, chu vi bằng ${P} cm. Độ dài mỗi cạnh bên là`,correct:c,f:x=>`${fmt(x)} cm`,cands:[P-a-b,(P-a)/2,(P-b)/2,c+1].filter(x=>Number.isInteger(x)),ok:x=>x>0,
      sol:`Hai cạnh bên bằng nhau nên mỗi cạnh bên dài (${P} − ${a} − ${b}) : 2 = ${c} (cm).`,chk:()=>a+b+2*c===P})}
});
DS8x('ds8m-11-props',3,'TH',[11],r=>{
  const m=r.int(5,14),d=r.int(10,16)*5;
  return mkDS(r,{stem:`Cho hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}, ${I('AB')} < ${I('CD')}) có ${I('AC')} = ${m} cm và ${ANG('ADC')} = ${d}°. Gọi ${I('O')} là giao điểm của ${I('AC')} và ${I('BD')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('BD')} = ${m} cm.`,f:`${I('BD')} = ${fmt(m/2)} cm.`,why:'Hai đường chéo của hình thang cân bằng nhau.'},
    {t:`${ANG('BCD')} = ${d}°.`,f:`${ANG('BCD')} = ${180-d}°.`,why:'Hai góc kề đáy CD của hình thang cân bằng nhau.'},
    {t:`${ANG('DAB')} = ${180-d}°.`,f:`${ANG('DAB')} = ${d}°.`,why:`AB ∥ CD nên ${ANG('DAB')} + ${ANG('ADC')} = 180°.`},
    {t:`${I('OA')} = ${I('OB')}.`,f:`${I('OA')} = ${I('OC')}.`,why:`ΔADC = ΔBCD (c.g.c) nên ${ANG('ACD')} = ${ANG('BDC')}, tam giác OCD cân tại O, OC = OD; mà AC = BD nên OA = OB. OA < OC vì AB < CD.`}],chk:()=>true});
});
TLN8x('t8m-11-ang',3,'TH',[11],r=>{
  const t=r.chance(.5);
  if(t){const k=r.pick([2,3,4,5,8,9]),D=180/(k+1);return{kind:'tln',stem:`Hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${ANG('A')} = ${k}${ANG('D')}. Tính số đo ${ANG('C')} (đơn vị: độ).`,ans:D,unit:'°',
    sol:`AB ∥ CD nên ${ANG('A')} + ${ANG('D')} = 180°, tức ${k+1}${ANG('D')} = 180°, ${ANG('D')} = ${D}°. Hình thang cân nên ${ANG('C')} = ${ANG('D')} = ${D}°.`,chk:()=>(k+1)*D===180}}
  const d=r.int(2,14)*10,D=(180-d)/2;
  return{kind:'tln',stem:`Hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${ANG('A')} ${MINUS} ${ANG('D')} = ${d}°. Tính số đo ${ANG('B')} (đơn vị: độ).`,ans:180-D,unit:'°',
    sol:`${ANG('A')} + ${ANG('D')} = 180° và ${ANG('A')} − ${ANG('D')} = ${d}° nên ${ANG('A')} = ${180-D}°. Hình thang cân nên ${ANG('B')} = ${ANG('A')} = ${180-D}°.`,chk:()=>2*D+d===180};
});
TLN8x('t8m-11-bis',3,'VD',[11],r=>{
  const d=r.int(20,40)*2;
  return{kind:'tln',stem:`Hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${I('AB')} = ${I('AD')} và ${ANG('ADC')} = ${d}°. Tính số đo ${ANG('BDC')} (đơn vị: độ).`,ans:d/2,unit:'°',
    sol:`AB = AD nên tam giác ABD cân tại A: ${ANG('ABD')} = ${ANG('ADB')}. AB ∥ CD nên ${ANG('ABD')} = ${ANG('BDC')} (so le trong). Do đó DB là tia phân giác của ${ANG('ADC')}: ${ANG('BDC')} = ${d}° : 2 = ${d/2}°.`,chk:()=>true};
});
TL8x('tl8m-11-iso',3,'VD','geo',[11],r=>{
  const A=r.int(10,40)*2,B=(180-A)/2;
  return{kind:'tl',title:'Hình thang cân',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')} cân tại ${I('A')}. Trên các cạnh ${I('AB')}, ${I('AC')} lấy lần lượt các điểm ${I('M')}, ${I('N')} sao cho ${I('AM')} = ${I('AN')}. Chứng minh tứ giác ${I('BMNC')} là hình thang cân.`},{pts:.5,html:`Biết ${ANG('A')} = ${A}°, tính số đo các góc của tứ giác ${I('BMNC')}.`}],
    sol:[ptxt([[`Tam giác AMN cân tại A nên ${ANG('AMN')} = (180° − ${ANG('A')}) : 2 = ${ANG('ABC')}; hai góc đồng vị bằng nhau nên MN ∥ BC.`,.25],[`Tứ giác BMNC là hình thang (MN ∥ BC) có ${ANG('MBC')} = ${ANG('NCB')} nên là hình thang cân.`,.25]]),
      ptxt([[`${ANG('B')} = ${ANG('C')} = (180° − ${A}°) : 2 = ${B}°.`,.25],[`${ANG('BMN')} = ${ANG('CNM')} = 180° − ${B}° = ${180-B}°.`,.25]])],chk:()=>2*B+A===180};
});
TL8x('tl8m-11-diag',3,'VD','geo',[11],r=>{
  const d=r.int(4,14)*5;
  return{kind:'tl',title:'Hình thang cân',parts:[{pts:.5,html:`Cho hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}). Gọi ${I('O')} là giao điểm của hai đường chéo ${I('AC')} và ${I('BD')}. Chứng minh ${I('OC')} = ${I('OD')} và ${I('OA')} = ${I('OB')}.`},{pts:.5,html:`Biết ${ANG('ACD')} = ${d}°, tính số đo ${ANG('AOB')}.`}],
    sol:[ptxt([[`ΔADC = ΔBCD (c.g.c: AD = BC, ${ANG('ADC')} = ${ANG('BCD')}, DC chung) nên ${ANG('ACD')} = ${ANG('BDC')}, tam giác OCD cân tại O: OC = OD.`,.25],[`Mà AC = BD nên OA = AC − OC = BD − OD = OB.`,.25]]),
      ptxt([[`Tam giác OCD cân tại O có ${ANG('OCD')} = ${ANG('ODC')} = ${d}° nên ${ANG('COD')} = 180° − 2·${d}° = ${180-2*d}°.`,.25],[`${ANG('AOB')} = ${ANG('COD')} (đối đỉnh) = ${180-2*d}°.`,.25]])],chk:()=>true};
});

/* ===================== Bài 17: Tính chất đường phân giác của tam giác ===================== */
N8x('m8m-17-ratio',4,'NB',[17],r=>{
  for(;;){const b=r.int(3,15),c=r.int(3,15),a=r.int(Math.abs(b-c)+1,b+c-1);if(b===c||a===b||a===c)continue;
    return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm, ${I('BC')} = ${a} cm. Đường phân giác của ${ANG('BAC')} cắt ${I('BC')} tại ${I('D')}. Tỉ số ${fr(I('DB'),I('DC'))} bằng`,correct:fr(c,b),wrongs:[[b,c],[c,a],[b,a],[a,b+c]].filter(([x,y])=>x*b!==c*y).map(([x,y])=>fr(x,y)), /* bỏ phương án cùng giá trị với c/b (vd 6/4 = 9/6) */
      sol:`Theo tính chất đường phân giác: ${fr('DB','DC')} = ${fr('AB','AC')} = ${fr(c,b)}.`,chk:()=>true})}
});
N8x('m8m-17-len',4,'TH',[17],r=>{
  for(;;){const g=r.int(1,4),p=r.int(2,7),q=r.int(2,7),k=r.int(1,3);if(p===q||gcd(p,q)!==1)continue;const c=g*p,b=g*q,db=k*p,dc=k*q,a=db+dc;if(a>=b+c||a<=Math.abs(b-c))continue;
    return mkNum(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm. Đường phân giác ${I('AD')} (${I('D')} ∈ ${I('BC')}) chia ${I('BC')} thành hai đoạn, trong đó ${I('DB')} = ${db} cm. Độ dài ${I('DC')} là`,correct:dc,f:x=>`${fmt(x)} cm`,cands:[db*c/b,a,dc+1,dc-1].filter(x=>x>0&&Number.isInteger(x*2)),ok:x=>x>0,
      sol:`${fr('DB','DC')} = ${fr('AB','AC')} nên DC = DB·AC : AB = ${db}·${b} : ${c} = ${dc} (cm).`,chk:()=>db*b===dc*c})}
});
TLN8x('t8m-17-side',4,'TH',[17],r=>{
  for(;;){const p=r.int(2,9),q=r.int(2,9),k=r.int(1,4);if(p===q)continue;const c=k*p,b=k*q,a=p+q;if(a>=b+c||a<=Math.abs(b-c)||b>99)continue;
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm. Đường phân giác ${I('AD')} (${I('D')} ∈ ${I('BC')}) có ${I('DB')} = ${p} cm, ${I('DC')} = ${q} cm. Tính độ dài ${I('AC')} (đơn vị: cm).`,ans:b,unit:'cm',
      sol:`${fr('AB','AC')} = ${fr('DB','DC')} = ${fr(p,q)} nên AC = AB·DC : DB = ${c}·${q} : ${p} = ${b} (cm).`,chk:()=>c*q===b*p}}
});
TLN8x('t8m-17-diff',4,'VD',[17],r=>{
  for(;;){const c=r.int(4,15),b=r.int(4,15),d=r.int(1,6);if(b<=c)continue;const t=d/(b-c),a=(b+c)*t;if(!Number.isInteger(a)||a>=b+c||a<=b-c)continue;
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm. Đường phân giác ${I('AD')} (${I('D')} ∈ ${I('BC')}) thoả mãn ${I('DC')} ${MINUS} ${I('DB')} = ${d} cm. Tính độ dài ${I('BC')} (đơn vị: cm).`,ans:a,unit:'cm',
      sol:`${fr('DB',c)} = ${fr('DC',b)} = ${fr('DC − DB',b-c)} = ${fr(d,b-c)}. Do đó BC = DB + DC = (${c} + ${b})·${fr(d,b-c)} = ${a} (cm).`,chk:()=>a*(b-c)===d*(b+c)}}
});

/* ===================== Bài 18: Thu thập và phân loại dữ liệu ===================== */
const MT8={src:'Thu thập từ nguồn có sẵn (sách, báo, trang web)',obs:'Quan sát, đếm trực tiếp',ask:'Lập phiếu hỏi hoặc phỏng vấn',exp:'Làm thí nghiệm'};
const SC8=[['Để biết nhiệt độ cao nhất hằng ngày ở Hà Nội trong tháng 6 năm 2025','src'],['Để biết dân số của các tỉnh, thành phố năm 2024','src'],['Để biết số xe máy đi qua cổng trường từ 6 giờ 30 phút đến 7 giờ sáng','obs'],['Để biết số học sinh đi xe đạp đến trường trong một buổi sáng','obs'],['Để biết món ăn sáng yêu thích của các bạn trong lớp','ask'],['Để biết thời gian tự học ở nhà mỗi ngày của các bạn trong lớp','ask'],['Để biết hạt đậu xanh nảy mầm sau bao nhiêu ngày','exp'],['Để biết số lần xuất hiện mặt sấp khi tung một đồng xu 50 lần','exp']];
N8x('m8m-18-method',5,'NB',[18],r=>{
  const [q,k]=r.pick(SC8);
  return mkTxt(r,{stem:`${q}, cách thu thập dữ liệu nào sau đây phù hợp nhất?`,correct:MT8[k],wrongs:r.shuffle(Object.keys(MT8).filter(x=>x!==k).map(x=>MT8[x])),
    sol:'Dữ liệu có sẵn (thời tiết, dân số…) lấy từ sách, báo, trang web; số lượng sự vật lấy bằng quan sát, đếm; ý kiến, thói quen lấy bằng phiếu hỏi, phỏng vấn; kết quả thí nghiệm lấy bằng làm thí nghiệm.',chk:()=>true});
});
const TP8=[['môn thể thao yêu thích','câu lạc bộ bóng đá','bóng đá'],['thể loại sách yêu thích','câu lạc bộ đọc truyện tranh','truyện tranh'],['loại nhạc yêu thích','câu lạc bộ nhạc rock','nhạc rock'],['môn học yêu thích','đội tuyển học sinh giỏi Toán','môn Toán']];
N8x('m8m-18-rep',5,'TH',[18],r=>{
  const [tp,club]=r.pick(TP8);
  return mkTxt(r,{stem:`Để tìm hiểu về ${tp} của học sinh toàn trường (từ khối 6 đến khối 9), cách chọn các bạn để hỏi nào sau đây bảo đảm tính đại diện nhất?`,correct:'Chọn ngẫu nhiên một số bạn ở mỗi lớp của trường',wrongs:r.shuffle([`Chỉ hỏi các bạn trong ${club} của trường`,'Chỉ hỏi các bạn lớp 8A','Chỉ hỏi các bạn nữ của khối 9','Chỉ hỏi các bạn ngồi gần mình']),
    sol:'Dữ liệu chỉ đại diện được cho toàn trường khi các bạn được hỏi có mặt ở mọi khối, mọi lớp và được chọn ngẫu nhiên.',chk:()=>true});
});
N8x('m8m-18-sample',5,'TH',[18],r=>{
  const [tp,club,x]=r.pick(TP8),n=r.int(15,30),k=r.int(Math.ceil(n*.6),n);
  return mkTxt(r,{stem:`Bạn An hỏi ${n} bạn trong ${club} của trường về ${tp} thì có ${k} bạn trả lời là ${x}. An kết luận: “Phần lớn học sinh trường em thích ${x}”. Nhận xét nào sau đây đúng?`,correct:'Kết luận không hợp lí vì các bạn được hỏi không đại diện cho học sinh toàn trường',
    wrongs:[`Kết luận hợp lí vì hơn một nửa số bạn được hỏi chọn ${x}`,'Kết luận hợp lí vì An đã hỏi trực tiếp từng bạn',`Kết luận không hợp lí vì An hỏi quá nhiều bạn`],sol:`Các bạn trong ${club} thường đã yêu thích ${x}, nên mẫu không đại diện cho toàn trường; kết luận rút ra không đáng tin cậy.`,chk:()=>k>n/2});
});
const NM8=['An','Bình','Chi','Dũng','Hà','Khánh','Linh','Minh','Nam','Phương'];
N8x('m8m-18-bad',5,'TH',[18],r=>{
  const t=r.int(0,2),ns=r.shuffle(NM8).slice(0,5),j=r.int(0,4);
  const C=[{nm:'điểm kiểm tra môn Toán (thang điểm 10)',ok:()=>r.int(4,10),bad:()=>r.pick([11,12,15,-2]),u:''},{nm:'chiều cao (cm)',ok:()=>r.int(145,170),bad:()=>r.pick([15,250,1600,17]),u:' cm'},{nm:'cân nặng (kg)',ok:()=>r.int(35,60),bad:()=>r.pick([4,450,0,600]),u:' kg'}][t];
  const v=ns.map((_,i)=>i===j?C.bad():C.ok());
  return mkTxt(r,{stem:`Bảng sau ghi ${C.nm} của năm bạn học sinh lớp 8: ${ns.map((n,i)=>`${n}: ${sg(v[i])}`).join('; ')}. Giá trị nào trong bảng là không hợp lí?`,correct:`Giá trị của bạn ${ns[j]}`,wrongs:ns.filter((_,i)=>i!==j).map(n=>`Giá trị của bạn ${n}`),
    sol:`${sg(v[j])}${C.u} không thể là ${C.nm.replace(/ \(.*\)/,'')} của một học sinh lớp 8.`,chk:()=>true});
});
DS8x('ds8m-18-survey',5,'TH',[18],r=>{
  const n=r.int(30,45);
  return mkDS(r,{stem:`Để tìm hiểu thời gian tự học ở nhà mỗi ngày (phút) của học sinh khối 8 một trường, bạn Mai phát phiếu hỏi cho ${n} bạn lớp 8A và thu được dữ liệu. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:'Thời gian tự học mỗi ngày là dữ liệu định lượng.',f:'Thời gian tự học mỗi ngày là dữ liệu định tính.',why:'Dữ liệu được biểu diễn bằng số (phút).'},
    {t:'Mai thu thập dữ liệu bằng cách lập phiếu hỏi.',f:'Mai thu thập dữ liệu từ nguồn có sẵn trên internet.',why:'Mai phát phiếu hỏi cho các bạn.'},
    {t:'Dữ liệu Mai thu được chưa đại diện cho học sinh cả khối 8.',f:'Dữ liệu Mai thu được đại diện cho học sinh cả khối 8.',why:'Mai chỉ hỏi các bạn lớp 8A, không hỏi các lớp khác trong khối.'},
    {t:`Nếu có bạn ghi thời gian tự học là ${r.pick([1500,2000,1800])} phút mỗi ngày thì đó là dữ liệu không hợp lí.`,f:`Nếu có bạn ghi thời gian tự học là ${r.pick([1500,2000,1800])} phút mỗi ngày thì đó vẫn là dữ liệu hợp lí.`,why:'Một ngày chỉ có 1.440 phút.'}],chk:()=>true});
});
DS8x('ds8m-18-table',5,'TH',[18],r=>{
  const MV=['Đi bộ','Xe đạp','Xe buýt','Bố mẹ đưa đón'],ok=r.chance(.5);let p;
  for(;;){p=[r.int(5,35),r.int(10,40),r.int(5,25)];p.push(100-p[0]-p[1]-p[2]);if(p[3]<5||new Set(p).size<4)continue;break}
  if(!ok)p[3]+=r.pick([5,10]);const S=p.reduce((a,b)=>a+b,0),mx=MV[p.indexOf(Math.max(...p))],mn=MV[p.indexOf(Math.min(...p))];
  return mkDS(r,{stem:`Kết quả khảo sát phương tiện đến trường của học sinh lớp 8B được ghi lại (tỉ lệ phần trăm số học sinh): ${MV.map((m,i)=>`${m}: ${p[i]}%`).join('; ')}. Mỗi bạn chỉ chọn một phương tiện. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:'Dữ liệu về phương tiện đến trường là dữ liệu định tính.',f:'Dữ liệu về phương tiện đến trường là dữ liệu định lượng.',why:'Phương tiện không được biểu diễn bằng số.'},
    {t:'Các tỉ lệ phần trăm trong bảng là dữ liệu định lượng.',f:'Các tỉ lệ phần trăm trong bảng là dữ liệu định tính.',why:'Tỉ lệ phần trăm là các số.'},
    ok?{t:'Các tỉ lệ trong bảng là hợp lí.',f:'Các tỉ lệ trong bảng không hợp lí vì tổng khác 100%.',why:`Tổng các tỉ lệ bằng ${S}%.`}:{t:'Các tỉ lệ trong bảng không hợp lí.',f:'Các tỉ lệ trong bảng là hợp lí.',why:`Tổng các tỉ lệ bằng ${S}% ≠ 100% trong khi mỗi bạn chỉ chọn một phương tiện.`},
    {t:`Phương tiện có tỉ lệ học sinh chọn cao nhất là: ${mx.toLowerCase()}.`,f:`Phương tiện có tỉ lệ học sinh chọn cao nhất là: ${mn.toLowerCase()}.`,why:`Tỉ lệ lớn nhất là ${Math.max(...p)}%.`}],chk:()=>(S===100)===ok});
});
TLN8x('t8m-18-cont',5,'TH',[18],r=>{
  const xs=r.shuffle([...r.shuffle(D8.dt).slice(0,r.int(1,2)),...r.shuffle(D8.rr).slice(0,r.int(1,3)),...r.shuffle(D8.lt).slice(0,r.int(1,3))]),t=r.chance(.5),K=t?D8.lt:D8.rr,v=xs.filter(x=>K.includes(x)).length;
  return{kind:'tln',stem:`Cho các dữ liệu sau: ${xs.map((x,i)=>`(${i+1}) ${x.charAt(0).toLowerCase()+x.slice(1)}`).join('; ')}. Có bao nhiêu dữ liệu là số liệu ${t?'liên tục':'rời rạc'}?`,ans:v,unit:'',
    sol:`Số liệu ${t?'liên tục (số đo, có thể nhận giá trị tuỳ ý trong một khoảng)':'rời rạc (không phải số liệu liên tục, thường là số đếm)'}: ${xs.filter(x=>K.includes(x)).map(x=>x.charAt(0).toLowerCase()+x.slice(1)).join('; ')} – có ${v} dữ liệu.`,chk:()=>v>0};
});
TLN8x('t8m-18-badcount',5,'TH',[18],r=>{
  const n=r.int(8,10),k=r.int(1,3),bad=r.shuffle([4,450,0,600,500,3]).slice(0,k),v=r.shuffle([...Array.from({length:n-k},()=>r.int(35,62)),...bad]);
  return{kind:'tln',stem:`Bạn Hùng ghi lại cân nặng (kg) của ${n} bạn học sinh lớp 8 như sau: ${v.join('; ')}. Có bao nhiêu giá trị không hợp lí trong dãy dữ liệu trên?`,ans:k,unit:'',
    sol:`Cân nặng của học sinh lớp 8 không thể là ${bad.sort((a,b)=>a-b).join('; ')} (kg). Có ${k} giá trị không hợp lí.`,chk:()=>v.filter(x=>x<20||x>200).length===k};
});
TLN8x('t8m-18-missing',5,'TH',[18],r=>{
  for(;;){const p=[r.int(10,40),r.int(10,35),r.int(5,25)],m=100-p[0]-p[1]-p[2];if(m<5)continue;const MV=['Bóng đá','Cầu lông','Bơi lội','Bóng rổ'];
    return{kind:'tln',stem:`Khảo sát môn thể thao yêu thích nhất của học sinh lớp 8C (mỗi bạn chọn đúng một môn trong bốn môn) cho kết quả: ${MV[0]}: ${p[0]}%; ${MV[1]}: ${p[1]}%; ${MV[2]}: ${p[2]}%; ${MV[3]}: ?%. Tỉ lệ học sinh chọn ${MV[3].toLowerCase()} là bao nhiêu phần trăm?`,ans:m,unit:'%',
      sol:`Tổng các tỉ lệ bằng 100% nên tỉ lệ cần tìm là 100% − ${p[0]}% − ${p[1]}% − ${p[2]}% = ${m}%.`,chk:()=>p[0]+p[1]+p[2]+m===100}}
});
