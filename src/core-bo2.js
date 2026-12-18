/* ================================================================
   Dạng nhận biết bổ sung 12/2026 cho chỗ ngân hàng quá mỏng khi ra nhiều đề cuối học kì II cùng lúc
   (đề ôn học kì II: lớp 9 chương X chỉ có 2 dạng nhận biết cho 2 câu mỗi đề, lớp 10 chương IX có 3 dạng cho 3 câu,
   lớp 12 chương IV có 6 dạng cho 5 câu, chương VI có 2 dạng cho 3 câu).
   Đã đối chiếu SGK Kết nối tri thức: Toán 9 tập 2 Bài 31 (hình trụ sinh ra khi quay hình chữ nhật quanh một cạnh, hình nón
   khi quay tam giác vuông quanh một cạnh góc vuông; S_xq hình nón = πrl), Bài 32 (mặt cắt qua tâm của hình cầu là hình tròn
   bán kính R); Toán 10 tập 2 Bài 26 (biến cố là tập con của không gian mẫu, định nghĩa cổ điển P(A) = n(A)/n(Ω));
   Toán 12 tập 2 Bài 11 (tính chất của nguyên hàm), Bài 12 (định nghĩa tích phân qua nguyên hàm), Bài 18 (Ví dụ 2: A, B độc lập
   thì P(A | B) = P(A); HĐ1 bút bi lấy không trả lại), Bài 19 (công thức xác suất toàn phần).
   ================================================================ */

/* ---------- Lớp 9, Bài 31: Hình trụ và hình nón ---------- */
N9b('k9q-31-rot',10,'NB',[31],r=>{
  const a=r.int(3,9),b=r.pick([2,3,4,5,6,7,8].filter(x=>x!==a)),cyl=r.chance(.5);
  if(cyl){const axis=r.chance(.5),R=axis?b:a,h=axis?a:b;
    return mkTxt(r,{stem:`Quay hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a} cm, ${I('BC')} = ${b} cm một vòng quanh cạnh ${axis?I('AB'):I('BC')} cố định, ta được một hình trụ. Bán kính đáy và chiều cao của hình trụ đó lần lượt là`,
      correct:`${R} cm và ${h} cm`,wrongs:[`${h} cm và ${R} cm`,`${2*R} cm và ${h} cm`,`${h} cm và ${2*R} cm`,`${R} cm và ${R+h} cm`],
      sol:`Cạnh ${axis?'AB':'BC'} nằm trên trục nên chiều cao h = ${axis?'AB':'BC'} = ${h} cm; cạnh ${axis?'BC':'AB'} quét thành đáy nên bán kính đáy r = ${R} cm.`,chk:()=>a!==b});
  }
  /* tam giác ABC vuông tại A, quay quanh cạnh góc vuông AB: chiều cao AB, bán kính AC */
  const [p,q,l]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),sw=r.chance(.5),h=sw?q:p,R=sw?p:q;
  return mkTxt(r,{stem:`Quay tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${h} cm, ${I('AC')} = ${R} cm một vòng quanh cạnh ${I('AB')} cố định, ta được một hình nón. Bán kính đáy, chiều cao và độ dài đường sinh của hình nón đó lần lượt là`,
    correct:`${R} cm; ${h} cm; ${l} cm`,wrongs:[`${h} cm; ${R} cm; ${l} cm`,`${R} cm; ${l} cm; ${h} cm`,`${l} cm; ${h} cm; ${R} cm`],
    sol:`Cạnh AB nằm trên trục nên h = AB = ${h} cm; AC quét thành đáy nên r = AC = ${R} cm; đường sinh l = BC = √(${h}² + ${R}²) = ${l} cm.`,chk:()=>h*h+R*R===l*l});
});
N9b('k9q-31-coneS',10,'NB',[31],r=>{
  const R=r.int(2,9),l=R+r.int(1,8);
  return mkTxt(r,{stem:`Diện tích xung quanh của hình nón có bán kính đáy ${R} cm và độ dài đường sinh ${l} cm là`,correct:piH([R*l,1])+' cm²',
    wrongs:[piH([2*R*l,1]),piH([R*l+R*R,1]),piH(Q(R*l,3)),piH([R*R*l,1])].map(x=>x+' cm²'),
    sol:`S_xq = πrl = π·${R}·${l} = ${piH([R*l,1])} (cm²).`,chk:()=>l>R});
});

/* ---------- Lớp 9, Bài 32: Hình cầu ---------- */
N9b('k9q-32-cut',10,'NB',[32],r=>{
  const R=r.int(3,9),t=r.int(0,2);
  if(t===0)return mkTxt(r,{stem:`Cắt một hình cầu bán kính ${R} cm bởi một mặt phẳng đi qua tâm. Diện tích của mặt cắt là`,correct:piH([R*R,1])+' cm²',
    wrongs:[...new Set([4*R*R,2*R,2*R*R,4*R])].filter(x=>x!==R*R).slice(0,3).map(x=>piH([x,1])+' cm²'),sol:`Mặt cắt đi qua tâm là hình tròn có bán kính bằng bán kính hình cầu, R = ${R} cm. Diện tích: πR² = ${piH([R*R,1])} (cm²).`,chk:()=>true});
  if(t===1)return mkTxt(r,{stem:`Cắt một hình cầu bởi một mặt phẳng đi qua tâm, mặt cắt là hình tròn có diện tích ${piH([R*R,1])} cm². Bán kính của hình cầu là`,correct:`${R} cm`,
    wrongs:[...new Set([R*R,2*R,R+1,R+2,R+3])].filter(x=>x!==R).slice(0,3).map(x=>`${x} cm`),sol:`Mặt cắt qua tâm là hình tròn bán kính R: πR² = ${piH([R*R,1])} nên R = ${R} cm.`,chk:()=>true});
  return mkTxt(r,{stem:`Cắt một mặt cầu bán kính ${R} cm bởi một mặt phẳng đi qua tâm, ta được một đường tròn. Độ dài đường tròn đó là`,correct:piH([2*R,1])+' cm',
    wrongs:[...new Set([R,R*R,4*R,2*R*R,R+1])].filter(x=>x!==2*R).slice(0,3).map(x=>piH([x,1])+' cm'),sol:`Mặt phẳng qua tâm cắt mặt cầu theo đường tròn bán kính R = ${R} cm; độ dài 2πR = ${piH([2*R,1])} (cm).`,chk:()=>true});
});

/* ---------- Lớp 10, Bài 26: Biến cố và định nghĩa cổ điển của xác suất ---------- */
const BO2_DIE=[['số chấm là số nguyên tố',n=>[2,3,5].includes(n)],['số chấm là số chẵn',n=>n%2===0],['số chấm là số lẻ',n=>n%2===1],
  ['số chấm chia hết cho 3',n=>n%3===0],['số chấm lớn hơn 4',n=>n>4],['số chấm nhỏ hơn 3',n=>n<3],['số chấm là ước của 6',n=>6%n===0]];
N10b('k10q-26-fav',9,'NB',[26],r=>{
  const E=r.pick(BO2_DIE),A=[1,2,3,4,5,6].filter(E[1]),set=a=>`{${a.join('; ')}}`;
  const W=uniqBy(r.shuffle(BO2_DIE.filter(e=>e[0]!==E[0]).map(e=>[1,2,3,4,5,6].filter(e[1]))).concat([[1,2,3,4,5,6].filter(n=>!E[1](n))]),set).filter(a=>set(a)!==set(A));
  return mkTxt(r,{stem:`Gieo một con xúc xắc cân đối và đồng chất. Gọi ${I('A')} là biến cố "${E[0]}". Biến cố ${I('A')} là tập hợp nào sau đây?`,correct:`${I('A')} = ${set(A)}`,
    wrongs:W.map(a=>`${I('A')} = ${set(a)}`),sol:`Không gian mẫu Ω = {1; 2; 3; 4; 5; 6}. Các kết quả thuận lợi cho A: ${set(A)}.`,chk:()=>W.length>=3});
});
N10b('k10q-26-die',9,'NB',[26],r=>{
  const E=r.pick(BO2_DIE),k=[1,2,3,4,5,6].filter(E[1]).length,p=Q(k,6);
  return mkF(r,{stem:`Gieo một con xúc xắc cân đối và đồng chất. Xác suất của biến cố "${E[0]}" là`,correct:p,cands:[Q(6-k,6),Q(k,36),Q(1,6),Q(k+1,6),Q(k,5)].filter(x=>x[0]>0&&x[0]<x[1]),
    sol:`n(Ω) = 6, n(A) = ${k}. P(A) = ${fr(k,6)}${qh(p)!==fr(k,6)?` = ${qh(p)}`:''}.`,chk:()=>k>0&&k<6});
});
N10b('k10q-26-coins',9,'NB',[26],r=>{
  /* tung đồng xu hai lần: Ω = {SS; SN; NS; NN} */
  const L=[['có ít nhất một lần xuất hiện mặt sấp',['SS','SN','NS']],['hai lần xuất hiện hai mặt giống nhau',['SS','NN']],['lần đầu xuất hiện mặt ngửa',['NS','NN']],
    ['có đúng một lần xuất hiện mặt sấp',['SN','NS']],['không có lần nào xuất hiện mặt ngửa',['SS']]],E=r.pick(L),k=E[1].length;
  return mkNum(r,{stem:`Tung một đồng xu cân đối hai lần liên tiếp (S: mặt sấp, N: mặt ngửa). Số kết quả thuận lợi cho biến cố "${E[0]}" là`,correct:k,cands:[1,2,3,4].filter(x=>x!==k),
    sol:`Ω = {SS; SN; NS; NN}. Các kết quả thuận lợi: {${E[1].join('; ')}}, có ${k} kết quả.`,chk:()=>true});
});

/* ---------- Lớp 12, Bài 11: Nguyên hàm ---------- */
N12b('k12q-11-lin',4,'NB',[11],r=>{
  const k=r.pick([2,3,4,5,-2,-3]),F=`${I('F')}(${I('x')})`,C=I('C'),kh=k<0?MINUS+Math.abs(k):String(k);
  return mkTxt(r,{stem:`Cho ${ig(null,null,FX+DX)} = ${F} + ${C}. Khi đó ${ig(null,null,`${kh}${FX}${DX}`)} bằng`,correct:`${kh}${F} + ${C}`,
    wrongs:[`${F} + ${C}`,`${k<0?MINUS:''}${fr(1,Math.abs(k))}${F} + ${C}`,`${kh}${I('x')}${F} + ${C}`],
    sol:`Theo tính chất của nguyên hàm: ${ig(null,null,`${I('k')}${FX}${DX}`)} = ${I('k')}${ig(null,null,FX+DX)} (k ≠ 0). Vậy kết quả là ${kh}${F} + ${C}.`,chk:()=>k!==0&&Math.abs(k)!==1});
});

/* ---------- Lớp 12, Bài 12: Tích phân ---------- */
N12b('k12q-12-def',4,'NB',[12],r=>{
  const a=r.int(-2,2),b=a+r.int(1,4),m=r.nz(-6,6),n=r.nz(-6,8);if(m===n)return T.nlc['k12q-12-def'].gen(r);
  return mkNum(r,{stem:`Cho hàm số ${I('f')} liên tục trên đoạn [${sg(a)}; ${sg(b)}] và ${I('F')} là một nguyên hàm của ${I('f')} trên đoạn đó, ${I('F')}(${sg(a)}) = ${sg(m)}, ${I('F')}(${sg(b)}) = ${sg(n)}. Tích phân ${ig(a,b,FX+DX)} bằng`,
    correct:n-m,ok:()=>true,cands:[m-n,m+n,n,m*n].filter(v=>v!==n-m),sol:`${ig(a,b,FX+DX)} = ${I('F')}(${sg(b)}) − ${I('F')}(${sg(a)}) = ${sg(n)} − ${m<0?'('+sg(m)+')':m} = ${sg(n-m)}.`,chk:()=>true});
});
N12b('k12q-12-const',4,'NB',[12],r=>{
  const a=r.int(-3,2),b=a+r.int(1,5),k=r.nz(-5,7),v=k*(b-a);
  return mkNum(r,{stem:`Tích phân ${ig(a,b,`${k<0?'('+sg(k)+')':k}${DX}`)} bằng`,correct:v,ok:()=>true,cands:[k*(a-b),k*b,k*(b+a),b-a,v+k].filter(x=>x!==v),
    sol:`${ig(a,b,`${k<0?'('+sg(k)+')':k}${DX}`)} = ${k<0?'('+sg(k)+')':k}${I('x')} |${sub(sg(a))}${sup(sg(b))} = ${k<0?'('+sg(k)+')':k}·(${sg(b)} − ${a<0?'('+sg(a)+')':a}) = ${sg(v)}.`,chk:()=>b>a});
});

/* ---------- Lớp 12, Bài 18: Xác suất có điều kiện ---------- */
N12b('k12q-18-indep',6,'NB',[18],r=>{
  const pa=r.pick([0.2,0.3,0.4,0.6,0.7]),pb=r.pick([0.25,0.5,0.8,0.35,0.45].filter(x=>x!==pa)),ask=r.chance(.5),v=ask?pa:pb;
  return mkNum(r,{stem:`Cho hai biến cố độc lập ${I('A')}, ${I('B')} có ${PA(I('A'))} = ${fmt(pa)}, ${PA(I('B'))} = ${fmt(pb)}. Giá trị của ${ask?PAB(I('A'),I('B')):PAB(I('B'),I('A'))} bằng`,
    correct:v,ok:x=>x>0&&x<1,cands:[...new Set([ask?pb:pa,Math.round(pa*pb*10000)/10000,Math.round((1-v)*100)/100,Math.round(Math.abs(pa-pb)*100)/100,Math.round((v+0.1)*100)/100])].filter(x=>x!==v&&x>0&&x<1),
    sol:`Vì ${I('A')}, ${I('B')} độc lập nên ${ask?`P(A | B) = P(A) = ${fmt(pa)}`:`P(B | A) = P(B) = ${fmt(pb)}`}.`,chk:()=>true});
});
N12b('k12q-18-draw',6,'NB',[18],r=>{
  const x=r.int(4,9),y=r.int(3,8),blue=r.chance(.5),first=blue?'đen':'xanh',want=blue?'xanh':'đen',w=blue?x:y,n=x+y-1;
  const p=Q(w,n);
  return mkP(r,{stem:`Một hộp có ${x} bút bi xanh và ${y} bút bi đen có cùng kích thước và khối lượng. Bạn Sơn lấy ngẫu nhiên một chiếc bút, không trả lại; sau đó bạn Tùng lấy ngẫu nhiên một chiếc bút trong số còn lại. Biết rằng Sơn đã lấy được bút bi ${first}, xác suất để Tùng lấy được bút bi ${want} là`,
    correct:p,hf:qfr,cands:[Q(w,x+y),Q(w-1,n),Q(n-w,n),Q(w,n+2)].filter(c=>c[0]>0&&c[0]<c[1]),
    sol:`Sơn đã lấy được bút ${first} nên trong hộp còn ${n} chiếc bút, trong đó có ${w} bút ${want}. Xác suất cần tìm là ${fr(w,n)}${qfr(p)!==fr(w,n)?` = ${qfr(p)}`:''}.`,chk:()=>w<n});
});

/* ---------- Lớp 12, Bài 19: Công thức xác suất toàn phần ---------- */
N12b('k12q-19-expr',6,'NB',[19],r=>{
  const a=r.pick([0.2,0.3,0.4,0.6,0.7]),p=r.pick([0.8,0.9,0.6,0.5]),q=r.pick([0.1,0.2,0.3,0.4].filter(x=>x!==p)),f=fmt,b=Math.round((1-a)*10)/10;
  const Ab=`<span class="ol"><i>A</i></span>`;
  return mkTxt(r,{stem:`Cho hai biến cố ${I('A')}, ${I('B')} với ${PA(I('A'))} = ${f(a)}, ${PAB(I('B'),I('A'))} = ${f(p)}, ${PAB(I('B'),Ab)} = ${f(q)}. Theo công thức xác suất toàn phần, ${PA(I('B'))} bằng`,
    correct:`${f(a)}·${f(p)} + ${f(b)}·${f(q)}`,wrongs:[`${f(a)}·${f(p)} + ${f(a)}·${f(q)}`,`${f(a)}·${f(q)} + ${f(b)}·${f(p)}`,`${f(a)}·${f(p)} + ${f(b)}·${f(Math.round((1-q)*10)/10)}`],
    sol:`P(B) = P(A)·P(B | A) + P(Ā)·P(B | Ā), với P(Ā) = 1 − ${f(a)} = ${f(b)}. Vậy P(B) = ${f(a)}·${f(p)} + ${f(b)}·${f(q)}.`,chk:()=>Math.abs(a+b-1)<1e-9&&a!==b});
});

/* ---------- Lớp 12, Bài 11 – 12: đúng/sai nhận biết (đề ôn học kì II có 2 câu đúng/sai chương IV mỗi đề) ---------- */
DS12b('ds12q-12-prop',4,'NB',[12],r=>{
  const a=r.int(-1,1),b=a+r.int(1,3),c=b+r.int(1,3),p=r.nz(-5,6),q=r.nz(-4,5),s=r.nz(-4,5),k=r.pick([2,3,4,5]);
  if(k*p===k+p||p===-s)return T.ds['ds12q-12-prop'].gen(r);
  const F=FX,G=`${I('g')}(${I('x')})`,par=v=>v<0?`(${sg(v)})`:v;
  return mkDS(r,{stem:`Cho các hàm số ${I('f')}, ${I('g')} liên tục trên ℝ thoả mãn ${ig(a,b,F+DX)} = ${sg(p)}, ${ig(a,b,G+DX)} = ${sg(q)} và ${ig(b,c,F+DX)} = ${sg(s)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ig(a,b,`${k}${F}${DX}`)} = ${sg(k*p)}.`,f:`${ig(a,b,`${k}${F}${DX}`)} = ${sg(k+p)}.`,why:`${ig(a,b,`${k}${F}${DX}`)} = ${k}·${par(p)} = ${sg(k*p)}.`},
    {t:`${ig(a,b,`[${F} ${MINUS} ${G}]${DX}`)} = ${sg(p-q)}.`,f:`${ig(a,b,`[${F} ${MINUS} ${G}]${DX}`)} = ${sg(p+q)}.`,why:`${ig(a,b,`[${F} − ${G}]${DX}`)} = ${sg(p)} − ${par(q)} = ${sg(p-q)}.`},
    {t:`${ig(b,a,F+DX)} = ${sg(-p)}.`,f:`${ig(b,a,F+DX)} = ${sg(p)}.`,why:`Đổi cận thì tích phân đổi dấu: ${ig(b,a,F+DX)} = −${ig(a,b,F+DX)} = ${sg(-p)}.`},
    {t:`${ig(a,c,F+DX)} = ${sg(p+s)}.`,f:`${ig(a,c,F+DX)} = ${sg(p-s)}.`,why:`${ig(a,c,F+DX)} = ${ig(a,b,F+DX)} + ${ig(b,c,F+DX)} = ${sg(p)} + ${par(s)} = ${sg(p+s)}.`}],
    chk:()=>k*p!==k+p&&q!==0&&p!==0&&s!==0});
});
DS12b('ds12q-11-rule',4,'NB',[11],r=>{
  const a=r.pick([3,6,9,-3,-6]),b=r.nz(-5,5),C=PLUSC,X=I('x');
  return mkDS(r,{stem:`Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ig(null,null,`${a<0?MINUS+Math.abs(a):a}${X}${sup(2)}${DX}`)} = ${a<0?MINUS:''}${Math.abs(a)/3===1?'':Math.abs(a)/3}${X}${sup(3)}${C}.`,f:`${ig(null,null,`${a<0?MINUS+Math.abs(a):a}${X}${sup(2)}${DX}`)} = ${a<0?MINUS:''}${2*Math.abs(a)}${X}${C}.`,
      why:`${ig(null,null,`${X}${sup(2)}${DX}`)} = ${fr(`${X}${sup(3)}`,3)}${C} nên kết quả là ${sg(a/3)}x³ + C.`,whyF:`${a<0?'−':''}${2*Math.abs(a)}x là đạo hàm của ${sg(a)}x², không phải nguyên hàm. Đúng là ${sg(a/3)}x³ + C.`},
    {t:`${ig(null,null,`sin ${X}${DX}`)} = ${MINUS}cos ${X}${C}.`,f:`${ig(null,null,`sin ${X}${DX}`)} = cos ${X}${C}.`,why:`(−cos x)′ = sin x.`,whyF:`(cos x)′ = −sin x nên phải là −cos x + C.`},
    {t:`${ig(null,null,`${I('e')}${sup(X)}${DX}`)} = ${I('e')}${sup(X)}${C}.`,f:`${ig(null,null,`${I('e')}${sup(X)}${DX}`)} = ${X}${I('e')}${sup(`${X} − 1`)}${C}.`,why:`(eˣ)′ = eˣ.`,whyF:`(eˣ)′ = eˣ nên ∫eˣ dx = eˣ + C.`},
    {t:`${ig(null,null,`(${X} ${b<0?MINUS:'+'} ${Math.abs(b)})${DX}`)} = ${fr(`${X}${sup(2)}`,2)} ${b<0?MINUS:'+'} ${Math.abs(b)===1?'':Math.abs(b)}${X}${C}.`,f:`${ig(null,null,`(${X} ${b<0?MINUS:'+'} ${Math.abs(b)})${DX}`)} = ${fr(`${X}${sup(2)}`,2)}${C}.`,
      why:`Nguyên hàm của tổng bằng tổng các nguyên hàm: ${fr('x²',2)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}x + C.`,whyF:`Thiếu nguyên hàm của hằng số ${sg(b)}: đúng là ${fr('x²',2)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}x + C.`}],
    chk:()=>a%3===0&&b!==0});
});
