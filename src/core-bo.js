/* ================================================================
   Dạng nhận biết bổ sung 12/2026 cho chỗ ngân hàng quá mỏng khi ra nhiều đề cuối học kì I cùng lúc
   (đề ôn học kì I: lớp 9 chương IV chỉ có 4 dạng nhận biết, lớp 12 chương I có 9 dạng nhận biết cho 5 câu mỗi đề).
   Đã đối chiếu SGK Kết nối tri thức: Toán 9 tập 1 Bài 11 (Chú ý sau định nghĩa: sin, côsin luôn dương và bé hơn 1,
   cot α = 1/tan α; bảng giá trị góc 30°, 45°, 60°), Bài 12 (Định lí 1, 2); Toán 12 tập 1 Bài 1 (định lí về tính đơn điệu,
   dấu hiệu cực trị theo dấu của đạo hàm), Bài 2 (giá trị lớn nhất, nhỏ nhất trên đoạn).
   ================================================================ */

/* ---------- Lớp 9, Bài 11: Tỉ số lượng giác của góc nhọn ---------- */
N9('k9q-11-inv',4,'NB',[11],r=>{
  const fn=r.pick(['sin','cos','tan','cot']),a=r.pick([30,45,60]),h=tvH(tv10(fn,a));
  return mkTxt(r,{stem:`Góc nhọn ${I('α')} thoả mãn ${fn} ${I('α')} = ${h}. Số đo của góc ${I('α')} là`,correct:`${a}°`,
    wrongs:r.shuffle([30,45,60,15].filter(x=>x!==a)).map(x=>`${x}°`),
    sol:`Theo bảng tỉ số lượng giác của các góc đặc biệt: ${fn} ${a}° = ${h}. Vậy ${I('α')} = ${a}°.`,
    chk:()=>[30,45,60].filter(x=>tvH(tv10(fn,x))===h).length===1});
});
N9('k9q-11-prop',4,'NB',[11],r=>{
  const al=I('α'),S=`sin ${al}`,C=`cos ${al}`,Tn=`tan ${al}`,Ct=`cot ${al}`;
  const T9=[`0 &lt; ${S} &lt; 1`,`0 &lt; ${C} &lt; 1`,`${Ct} = ${fr(1,Tn)}`,`${Tn} · ${Ct} = 1`];
  const F9=[`${S} &gt; 1`,`${C} &lt; 0`,`${Ct} = ${fr(1,S)}`,`${Tn} = ${fr(1,C)}`,`${S} · ${C} = 1`,`${Tn} + ${Ct} = 1`,`1 &lt; ${C} &lt; 2`];
  return mkTxt(r,{stem:`Cho ${al} là một góc nhọn. Khẳng định nào sau đây đúng?`,correct:r.pick(T9),wrongs:r.shuffle(F9),
    sol:`Trong tam giác vuông, cạnh huyền dài nhất nên sin, côsin của góc nhọn luôn dương và bé hơn 1; tan ${al} = cạnh đối : cạnh kề, cot ${al} = cạnh kề : cạnh đối nên ${Ct} = ${fr(1,Tn)}, tức ${Tn} · ${Ct} = 1.`,chk:()=>true});
});

/* ---------- Lớp 9, Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông ---------- */
N9('k9q-12-rel',4,'NB',[12],r=>{
  /* tam giác ABC vuông tại A, BC = a, CA = b, AB = c; kiểm tra đúng sai bằng số với góc B = 37° */
  const B=37*Math.PI/180,len={a:1,b:Math.sin(B),c:Math.cos(B)},ang={B,C:Math.PI/2-B};
  const f={sin:Math.sin,cos:Math.cos,tan:Math.tan,cot:x=>1/Math.tan(x)};
  const X=r.pick(['b','c']),all=[];
  for(const Y of ['a','b','c'])if(Y!==X)for(const fn of ['sin','cos','tan','cot'])for(const Z of ['B','C'])
    all.push({h:`${I(X)} = ${I(Y)} · ${fn} ${I(Z)}`,ok:Math.abs(len[X]-len[Y]*f[fn](ang[Z]))<1e-9});
  const tr=all.filter(s=>s.ok),fa=all.filter(s=>!s.ok);
  const s=X==='b'?`${I('b')} = ${I('a')} · sin ${I('B')} = ${I('a')} · cos ${I('C')} = ${I('c')} · tan ${I('B')} = ${I('c')} · cot ${I('C')}`
    :`${I('c')} = ${I('a')} · sin ${I('C')} = ${I('a')} · cos ${I('B')} = ${I('b')} · tan ${I('C')} = ${I('b')} · cot ${I('B')}`;
  return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('BC')} = ${I('a')}, ${I('CA')} = ${I('b')}, ${I('AB')} = ${I('c')}. Khẳng định nào sau đây đúng?`,
    correct:r.pick(tr).h,wrongs:r.shuffle(fa).map(z=>z.h),
    sol:`Mỗi cạnh góc vuông bằng cạnh huyền nhân với sin góc đối hoặc côsin góc kề; bằng cạnh góc vuông kia nhân với tang góc đối hoặc côtang góc kề: ${s}.`,
    chk:()=>tr.length===4});
});

/* ---------- Lớp 12, Bài 1: Tính đơn điệu và cực trị của hàm số ---------- */
N12('k12q-1-sign',1,'NB',[1],r=>{
  const a=r.int(-5,3),b=a+r.int(1,5),up=r.chance(.5),K=`(${sg(a)}; ${sg(b)})`;
  const D=`đồng biến trên khoảng ${K}.`,N=`nghịch biến trên khoảng ${K}.`;
  return mkTxt(r,{stem:`Cho hàm số ${YF} có đạo hàm ${FPX} ${up?'&gt;':'&lt;'} 0 với mọi ${I('x')} ∈ ${K}. Khẳng định nào sau đây đúng?`,
    correct:`Hàm số ${up?D:N}`,wrongs:r.shuffle([`Hàm số ${up?N:D}`,`Hàm số không đổi trên khoảng ${K}.`,`Hàm số có cực trị trên khoảng ${K}.`]),
    sol:`Theo định lí về tính đơn điệu: nếu ${FPX} ${up?'&gt;':'&lt;'} 0 với mọi ${I('x')} thuộc khoảng ${K} thì hàm số ${up?D:N} Khi đó hàm số không có cực trị trên khoảng này.`,chk:()=>a<b});
});
N12('k12q-1-ext',1,'NB',[1],r=>{
  const m=r.nz(-4,4),up=r.chance(.5),L=`(−∞; ${sg(m)})`,R=`(${sg(m)}; +∞)`,cd=up?'cực đại':'cực tiểu',ct=up?'cực tiểu':'cực đại';
  return mkTxt(r,{stem:`Cho hàm số ${YF} có đạo hàm trên ℝ, ${FPX} ${up?'&gt;':'&lt;'} 0 với mọi ${I('x')} ∈ ${L} và ${FPX} ${up?'&lt;':'&gt;'} 0 với mọi ${I('x')} ∈ ${R}. Khẳng định nào sau đây đúng?`,
    correct:`Hàm số đạt ${cd} tại ${I('x')} = ${sg(m)}.`,
    wrongs:r.shuffle([`Hàm số đạt ${ct} tại ${I('x')} = ${sg(m)}.`,`Hàm số đạt ${cd} tại ${I('x')} = ${sg(-m)}.`,`Hàm số không có cực trị.`,`Hàm số ${up?'đồng':'nghịch'} biến trên khoảng ${R}.`]),
    sol:`${FPX} đổi dấu từ ${up?'dương sang âm':'âm sang dương'} khi ${I('x')} đi qua ${sg(m)} nên ${I('x')} = ${sg(m)} là điểm ${cd} của hàm số.`,chk:()=>m!==0});
});

/* ---------- Lớp 12, Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số ---------- */
N12('k12q-2-end',1,'NB',[2],r=>{
  const a=r.int(-5,2),b=a+2*r.int(1,3),mid=(a+b)/2,up=r.chance(.5),mx=r.chance(.5);
  const end=(up===mx)?b:a,oth=end===a?b:a,F=x=>`${I('f')}(${sg(x)})`;
  return mkTxt(r,{stem:`Cho hàm số ${YF} liên tục và ${up?'đồng':'nghịch'} biến trên đoạn [${sg(a)}; ${sg(b)}]. Giá trị ${mx?'lớn nhất':'nhỏ nhất'} của hàm số trên đoạn [${sg(a)}; ${sg(b)}] bằng`,
    correct:F(end),wrongs:r.shuffle([F(oth),F(mid),`${F(b)} − ${F(a)}`]),
    sol:`Hàm số ${up?'đồng':'nghịch'} biến trên [${sg(a)}; ${sg(b)}] nên ${up?`${F(a)} ≤ ${FX} ≤ ${F(b)}`:`${F(b)} ≤ ${FX} ≤ ${F(a)}`} với mọi ${I('x')} thuộc đoạn. Giá trị ${mx?'lớn nhất':'nhỏ nhất'} là ${F(end)}.`,chk:()=>mid!==a&&mid!==b});
});
