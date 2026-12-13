/* ================================================================
   Toán 9 (học kì I) – bổ sung dạng cho các ô còn ít dạng khi làm đề theo ma trận
   cuối học kì I của Trường THCS P.Bắc NT (nhiều lựa chọn mức Biết bài 5, 6, 8, 11, 13, 14;
   Đúng – Sai mức Hiểu bài 8, 14; trả lời ngắn mức Biết bài 2, 6 và Vận dụng bài 12, 13;
   tự luận mức Hiểu bài 5, Vận dụng bài 13). Số liệu sinh ngẫu nhiên.
   ================================================================ */
const X9o=I('x'),Y9o=I('y');
/* ax + b viết gọn (a ≠ 0) */
const lin9o=(a,b,v=X9o)=>`${a===1?'':a===-1?MINUS:sg(a)}${v}${b?` ${b<0?MINUS:'+'} ${Math.abs(b)}`:''}`;

/* ---------- Bài 5: Bất đẳng thức và tính chất ---------- */
N9('k9o-5-read',2,'NB',[5],r=>{
  const W=[['không lớn hơn','≤'],['không nhỏ hơn','≥'],['lớn hơn','>'],['nhỏ hơn','<']],[w,s]=r.pick(W),v=r.int(-9,12),xv=r.pick(['x','y','a','m']);
  return mkTxt(r,{stem:`Khẳng định “${I(xv)} ${w} ${sg(v)}” được viết là`,correct:`${I(xv)} ${s} ${sg(v)}`,wrongs:W.filter(z=>z[1]!==s).map(z=>`${I(xv)} ${z[1]} ${sg(v)}`),
    sol:`“${w}” được kí hiệu là “${s}”, nên viết ${xv} ${s} ${sg(v)}.`,chk:()=>true});
});
N9('k9o-5-true',2,'NB',[5],r=>{
  for(;;){
    const mk=()=>{const t=r.int(0,2),a=r.int(-9,9),b=r.int(2,9),c=r.int(-12,12);
      const [lhs,lv]=t===0?[`${sg(a)} + ${b}`,a+b]:t===1?[`(${sg(-b)})${sup(2)}`,b*b]:[`${b}·(${sg(a)})`,b*a];
      const op=r.pick(['>','<','≥','≤']),tr={'>':lv>c,'<':lv<c,'≥':lv>=c,'≤':lv<=c}[op];
      return{h:`${lhs} ${op} ${sg(c)}`,tr,lv,c,op}};
    const L=[mk(),mk(),mk(),mk()];if(L.filter(x=>x.tr).length!==1||new Set(L.map(x=>x.h)).size<4)continue;
    const ok=L.find(x=>x.tr);
    return mkTxt(r,{stem:'Bất đẳng thức nào sau đây đúng?',correct:ok.h,wrongs:L.filter(x=>!x.tr).map(x=>x.h),
      sol:`Tính vế trái rồi so sánh với vế phải: ${ok.h.replace(/ [<>≤≥] .*/,'')} = ${sg(ok.lv)}, và ${sg(ok.lv)} ${ok.op} ${sg(ok.c)} đúng. Các khẳng định còn lại sai.`,chk:()=>L.filter(x=>x.tr).length===1}) }
});

/* ---------- Bài 6: Bất phương trình bậc nhất một ẩn ---------- */
N9('k9o-6-solset',2,'NB',[6],r=>{
  let a,b;do{a=r.nz(-9,9);b=r.int(-9,12)}while(a===b||a===-b||b===0);const op=r.pick(['>','<','≥','≤']),m=b-a,flip={'>':'<','<':'>','≥':'≤','≤':'≥'}[op];
  const left=`${X9o} ${a<0?MINUS:'+'} ${Math.abs(a)}`;
  return mkTxt(r,{stem:`Nghiệm của bất phương trình ${left} ${op} ${sg(b)} là`,correct:`${X9o} ${op} ${sg(m)}`,wrongs:[`${X9o} ${flip} ${sg(m)}`,`${X9o} ${op} ${sg(a+b)}`,`${X9o} ${op} ${sg(a-b)}`],
    sol:`Chuyển ${sg(a)} sang vế phải và đổi dấu: x ${op} ${sg(b)} ${a<0?'+':MINUS} ${Math.abs(a)} = ${sg(m)}.`,
    chk:()=>{const f=x=>({'>':x+a>b,'<':x+a<b,'≥':x+a>=b,'≤':x+a<=b})[op],g=x=>({'>':x>m,'<':x<m,'≥':x>=m,'≤':x<=m})[op];for(let x=-30;x<=30;x+=0.5)if(f(x)!==g(x))return false;return a+b!==m&&a-b!==m}});
});
N9('k9o-6-issol',2,'NB',[6],r=>{
  for(;;){const a=r.nz(-5,5),b=r.int(-10,10),op=r.pick(['>','<']),f=x=>op==='>'?a*x+b>0:a*x+b<0;
    const cand=r.shuffle([-4,-3,-2,-1,0,1,2,3,4,5]),good=cand.filter(f),bad=cand.filter(x=>!f(x));if(!good.length||bad.length<3)continue;
    const g=good[0],w=bad.slice(0,3);
    return mkTxt(r,{stem:`Số nào sau đây là nghiệm của bất phương trình ${lin9o(a,b)} ${op} 0?`,correct:sg(g),wrongs:w.map(sg),
      sol:`Thay từng số vào vế trái: với x = ${sg(g)} ta được ${sg(a*g+b)} ${op} 0 (đúng); các số còn lại cho kết quả sai.`,chk:()=>f(g)&&w.every(x=>!f(x))})}
});

/* ---------- Bài 8: Khai căn bậc hai với phép nhân và phép chia ---------- */
N9('k9o-8-prod',3,'NB',[8],r=>{
  for(;;){const p=r.pick([2,3,5,6,7]),q=r.int(2,5),A=p*q*q,B=p,ans=Math.sqrt(A*B);if(!Number.isInteger(ans)||A===B)continue;
    return mkNum(r,{stem:`Kết quả của phép tính ${rt(A)}·${rt(B)} là`,correct:ans,cands:[A*B,A+B,ans*2,ans+1,ans-1].filter(x=>x>0&&x!==ans),
      sol:`${rt(A)}·${rt(B)} = ${rt(`${A}·${B}`)} = ${rt(A*B)} = ${ans}.`,chk:()=>ans*ans===A*B})}
});
N9('k9o-8-quot',3,'NB',[8],r=>{
  for(;;){const p=r.pick([2,3,5,6,7]),q=r.int(2,7),A=p*q*q,B=p,ans=q;if(A>200)continue;
    return mkNum(r,{stem:`Kết quả của phép tính ${fr(rt(A),rt(B))} là`,correct:ans,cands:[q*q,A/B*2,q+1,q-1,A-B].filter(x=>x>0&&x!==ans),
      sol:`${fr(rt(A),rt(B))} = ${rt(fr(A,B))} = ${rt(q*q)} = ${ans}.`,chk:()=>ans*ans*B===A})}
});

/* ---------- Bài 11: Tỉ số lượng giác của góc nhọn ---------- */
N9('k9o-11-ratio',4,'NB',[11],r=>{
  /* tam giác ABC vuông tại A: cạnh đối, kề với góc B, C */
  const ang=r.pick(['B','C']),fn=r.pick(['sin','cos','tan','cot']),op=ang==='B'?'AC':'AB',adj=ang==='B'?'AB':'AC',hyp='BC';
  const R={sin:[op,hyp],cos:[adj,hyp],tan:[op,adj],cot:[adj,op]}[fn];
  const all=[[op,hyp],[adj,hyp],[op,adj],[adj,op]].map(([u,v])=>fr(I(u),I(v)));
  return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')}. Khi đó ${fn} ${I(ang)} bằng`,correct:fr(I(R[0]),I(R[1])),wrongs:all.filter(x=>x!==fr(I(R[0]),I(R[1]))),
    sol:`Với góc ${ang}: cạnh đối là ${op}, cạnh kề là ${adj}, cạnh huyền là BC. ${fn} ${ang} = ${fn==='sin'?'cạnh đối : cạnh huyền':fn==='cos'?'cạnh kề : cạnh huyền':fn==='tan'?'cạnh đối : cạnh kề':'cạnh kề : cạnh đối'} = ${R[0]}/${R[1]}.`,chk:()=>true});
});
N9('k9o-11-num',4,'NB',[11],r=>{
  const [p,q,h]=r.pick(PYT9),k=r.int(1,3),AB=p*k,AC=q*k,BC=h*k,ang=r.pick(['B','C']),fn=r.pick(['sin','cos','tan']);
  const op=ang==='B'?AC:AB,adj=ang==='B'?AB:AC,num={sin:op,cos:adj,tan:op}[fn],den={sin:BC,cos:BC,tan:adj}[fn],v=Q(num,den);
  const c2=[Q(adj,BC),Q(op,BC),Q(op,adj),Q(adj,op)].filter(z=>qh(z)!==qh(v));
  return mkF(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${AB} cm, ${I('AC')} = ${AC} cm, ${I('BC')} = ${BC} cm. Giá trị của ${fn} ${I(ang)} bằng`,correct:v,cands:c2,
    sol:`${fn} ${ang} = ${fn==='sin'?'cạnh đối : cạnh huyền':fn==='cos'?'cạnh kề : cạnh huyền':'cạnh đối : cạnh kề'} = ${fr(num,den)} = ${qh(v)}.`,chk:()=>AB*AB+AC*AC===BC*BC});
});

/* ---------- Bài 13: Mở đầu về đường tròn ---------- */
N9('k9o-13-def',5,'NB',[13],r=>{
  const R=r.int(2,9);
  return mkTxt(r,{stem:`Đường tròn tâm ${I('O')} bán kính ${R} cm là hình gồm`,correct:`các điểm cách ${I('O')} một khoảng bằng ${R} cm`,
    wrongs:[`các điểm cách ${I('O')} một khoảng nhỏ hơn ${R} cm`,`các điểm cách ${I('O')} một khoảng không lớn hơn ${R} cm`,`các điểm cách ${I('O')} một khoảng bằng ${2*R} cm`],
    sol:`Đường tròn (O; R) là hình gồm các điểm cách O một khoảng bằng R. Các điểm cách O nhỏ hơn R nằm bên trong đường tròn.`,chk:()=>true});
});
N9('k9o-13-symm',5,'NB',[13],r=>{
  const t=r.int(0,1);
  if(t===0)return mkTxt(r,{stem:`Cho đường tròn (${I('O')}) và điểm ${I('A')} thuộc đường tròn. Gọi ${I('A′')} là điểm đối xứng với ${I('A')} qua ${I('O')}. Khẳng định nào sau đây đúng?`,correct:`${I('A′')} thuộc đường tròn (${I('O')}) và ${I('AA′')} là một đường kính.`,
    wrongs:[`${I('A′')} nằm bên trong đường tròn (${I('O')}).`,`${I('A′')} nằm bên ngoài đường tròn (${I('O')}).`,`${I('A′')} thuộc đường tròn (${I('O')}) và ${I('OA′')} là một đường kính.`],
    sol:`OA′ = OA = R nên A′ thuộc đường tròn; A, O, A′ thẳng hàng nên AA′ là đường kính. Đường tròn có tâm đối xứng là tâm O.`,chk:()=>true});
  return mkTxt(r,{stem:`Cho đường tròn (${I('O')}), đường thẳng ${I('d')} đi qua ${I('O')} và điểm ${I('M')} thuộc đường tròn. Gọi ${I('M′')} là điểm đối xứng với ${I('M')} qua ${I('d')}. Khẳng định nào sau đây đúng?`,correct:`${I('M′')} thuộc đường tròn (${I('O')}).`,
    wrongs:[`${I('M′')} nằm bên trong đường tròn (${I('O')}).`,`${I('M′')} nằm bên ngoài đường tròn (${I('O')}).`,`${I('M′')} trùng với tâm ${I('O')}.`],
    sol:`Mỗi đường thẳng đi qua tâm là một trục đối xứng của đường tròn, nên điểm đối xứng của M qua d cũng thuộc đường tròn (OM′ = OM = R).`,chk:()=>true});
});

/* ---------- Bài 14: Cung và dây ---------- */
N9('k9o-14-diam',5,'NB',[14],r=>{
  const R=r.int(3,12);
  return mkNum(r,{stem:`Cho đường tròn (${I('O')}; ${R} cm). Dây lớn nhất của đường tròn có độ dài bằng (đơn vị: cm)`,correct:2*R,cands:[R,R*R,R+2,4*R,2*R+1],
    sol:`Trong các dây của một đường tròn, dây lớn nhất là đường kính: 2R = ${2*R} cm.`,chk:()=>true});
});
N9('k9o-14-central',5,'NB',[14],r=>{
  const n=r.pick([40,50,60,70,80,100,110,120,130,140]),big=r.chance(.35);
  return mkTxt(r,{stem:`Cho đường tròn (${I('O')}) và góc ở tâm ${I('AOB')} = ${n}°. Số đo cung ${big?'lớn':'nhỏ'} ${I('AB')} bằng`,correct:`${big?360-n:n}°`,
    wrongs:[...new Set([big?n:360-n,n/2,2*n,180-n,180+n,90+n].filter(x=>x!==(big?360-n:n)&&x>0&&x<360))].slice(0,3).map(x=>`${x}°`),
    sol:big?`Số đo cung nhỏ bằng số đo góc ở tâm (${n}°); số đo cung lớn bằng 360° − ${n}° = ${360-n}°.`:`Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó: ${n}°.`,chk:()=>true});
});
DS9('ds9o-14-chord',5,'TH',[14],r=>{
  const R=r.int(2,12),eq=r.chance(.5),n=eq?60:90,ABh=eq?`${R}`:`${R}${rt(2)}`,dh=eq?fr(`${R}${rt(3)}`,2):fr(`${R}${rt(2)}`,2),dw=eq?fr(`${R}${rt(2)}`,2):R%2?fr(R,2):String(R/2);
  return mkDS(r,{stem:`Cho đường tròn (${I('O')}; ${R} cm) và dây ${I('AB')} = ${ABh} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:eq?`Tam giác ${I('OAB')} là tam giác đều.`:`Tam giác ${I('OAB')} vuông cân tại ${I('O')}.`,f:eq?`Tam giác ${I('OAB')} vuông cân tại ${I('O')}.`:`Tam giác ${I('OAB')} là tam giác đều.`,why:eq?`OA = OB = AB = ${R} cm.`:`OA² + OB² = ${2*R*R} = AB² và OA = OB nên tam giác OAB vuông cân tại O.`},
    {t:`Số đo cung nhỏ ${I('AB')} bằng ${n}°.`,f:`Số đo cung nhỏ ${I('AB')} bằng ${n/2}°.`,why:`Góc ở tâm AOB = ${n}° nên cung nhỏ AB có số đo ${n}°.`},
    {t:`Số đo cung lớn ${I('AB')} bằng ${360-n}°.`,f:`Số đo cung lớn ${I('AB')} bằng ${180-n}°.`,why:`360° − ${n}° = ${360-n}°.`},
    {t:`Khoảng cách từ ${I('O')} đến dây ${I('AB')} bằng ${dh} cm.`,f:`Khoảng cách từ ${I('O')} đến dây ${I('AB')} bằng ${dw} cm.`,why:`Kẻ OH ⊥ AB thì H là trung điểm AB; OH = ${rt(`R² − AH²`)} = ${dh} cm.`}],
    chk:()=>{const ab=eq?R:R*Math.SQRT2,d=Math.sqrt(R*R-ab*ab/4);return Math.abs(d-(eq?R*Math.sqrt(3)/2:R*Math.SQRT2/2))<1e-9&&Math.abs(2*Math.asin(ab/(2*R))*180/Math.PI-n)<1e-9}});
});

/* ---------- Bài 8: Đúng – Sai mức Hiểu ---------- */
DS9('ds9o-8-calc',3,'TH',[8],r=>{
  for(;;){const p=r.pick([2,3,5]),q=r.int(2,5),s=r.int(2,5),a=r.int(2,6);if(q===s)continue;
    const A=p*q*q,B=p*s*s;/* √A = q√p, √B = s√p */
    return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
      {t:`${rt(A)}·${rt(p)} = ${p*q}.`,f:`${rt(A)}·${rt(p)} = ${p*q*q}.`,why:`${rt(A)}·${rt(p)} = ${rt(A*p)} = ${rt(`${p*q}²`)} = ${p*q}.`},
      {t:`${fr(rt(B),rt(p))} = ${s}.`,f:`${fr(rt(B),rt(p))} = ${s*s}.`,why:`${fr(rt(B),rt(p))} = ${rt(fr(B,p))} = ${rt(s*s)} = ${s}.`},
      {t:`${rt(`${a*a}${I('x')}${sup(2)}`)} = ${a}|${I('x')}| với mọi số thực ${I('x')}.`,f:`${rt(`${a*a}${I('x')}${sup(2)}`)} = ${a}${I('x')} với mọi số thực ${I('x')}.`,why:`${rt(`${a*a}x²`)} = ${rt(a*a)}·${rt('x²')} = ${a}|x|; với x &lt; 0 thì ${a}x &lt; 0 nên không bằng.`},
      {t:`${rt(A)} ${MINUS} ${rt(B)} = ${q-s<0?MINUS:''}${Math.abs(q-s)===1?'':Math.abs(q-s)}${rt(p)}.`,f:`${rt(A)} ${MINUS} ${rt(B)} = ${rt(Math.abs(A-B))}.`,why:`${rt(A)} = ${q}${rt(p)}, ${rt(B)} = ${s}${rt(p)}, hiệu bằng ${q-s<0?'−':''}${Math.abs(q-s)===1?'':Math.abs(q-s)}${rt(p)}.`}],
      chk:()=>near(Math.sqrt(A)*Math.sqrt(p),p*q)&&near(Math.sqrt(B)/Math.sqrt(p),s)&&near(Math.sqrt(A)-Math.sqrt(B),(q-s)*Math.sqrt(p))&&!near(Math.sqrt(Math.abs(A-B)),Math.abs(q-s)*Math.sqrt(p))})}
});

/* ---------- Bài 2: trả lời ngắn mức Biết ---------- */
TLN9('t9o-2-sys',1,'NB',[2],r=>{
  const x=r.int(-6,9),y=r.int(-6,9),ask=r.int(0,2),s=x+y,d=x-y,val=[x,y,x*y][ask],nm=['x₀','y₀','x₀·y₀'][ask];
  return{kind:'tln',stem:`Biết hệ phương trình ${sys9([1,1,s],[1,-1,d])} có nghiệm (${I('x')}₀; ${I('y')}₀). Tính ${nm}.`,ans:val,unit:'',
    sol:`Cộng vế theo vế: 2x = ${sg(s+d)} ⟹ x = ${sg(x)}; suy ra y = ${sg(s)} − ${x<0?`(${sg(x)})`:x} = ${sg(y)}. Vậy ${nm} = ${sg(val)}.`,chk:()=>x+y===s&&x-y===d}
});
TLN9('t9o-2-sub',1,'NB',[2],r=>{
  for(;;){const x0=r.nz(-5,6),a=r.nz(-5,6),b=r.nz(-4,5),y=r.int(-9,9),c=a*x0+b*y;if(Math.abs(b)===1&&r.chance(.3))continue;
    return{kind:'tln',stem:`Giải hệ phương trình ${cases(`${X9o} = ${sg(x0)}`,eq2(a,b,c))} ta được nghiệm (${I('x')}; ${I('y')}). Tính ${I('y')}.`,ans:y,unit:'',
      sol:`Thay x = ${sg(x0)} vào phương trình thứ hai: ${sg(a*x0)} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}y = ${sg(c)} ⟹ ${Math.abs(b)===1?'':Math.abs(b)}y = ${sg(b<0?a*x0-c:c-a*x0)} ⟹ y = ${sg(y)}.`,chk:()=>a*x0+b*y===c}}
});

/* ---------- Bài 6: trả lời ngắn mức Biết ---------- */
TLN9('t9o-6-bound',2,'NB',[6],r=>{
  for(;;){const a=r.nz(-6,6),m=r.int(-8,9),b=-a*m,op=r.pick(['>','<','≥','≤']);
    const res=a>0?op:{'>':'<','<':'>','≥':'≤','≤':'≥'}[op];
    return{kind:'tln',stem:`Nghiệm của bất phương trình ${lin9o(a,b)} ${op} 0 có dạng ${X9o} ${res} ${I('m')}. Tìm ${I('m')}.`,ans:m,unit:'',
      sol:`${lin9o(a,b)} ${op} 0 ⟺ ${lin9o(a,0)} ${op} ${sg(-b)}${a===1?'':` ⟺ x ${res} ${fr(sg(-b),sg(a))}${a<0?` (chia hai vế cho ${sg(a)} &lt; 0 nên đổi chiều)`:''}`} ⟺ x ${res} ${sg(m)}. Vậy m = ${sg(m)}.`,chk:()=>a*m+b===0}}
});
TLN9('t9o-6-maxint',2,'NB',[6],r=>{
  const c=r.nz(-6,6),d=r.int(-5,12),big=r.chance(.5);
  /* x + c ≤ d ⟹ x ≤ d − c (lớn nhất d − c); x + c ≥ d ⟹ nhỏ nhất d − c; dùng dấu chặt thì lệch 1 */
  const strict=r.chance(.4),op=big?(strict?'<':'≤'):(strict?'>':'≥'),bound=d-c,ans=big?(strict?bound-1:bound):(strict?bound+1:bound);
  return{kind:'tln',stem:`Tìm số nguyên ${big?'lớn':'nhỏ'} nhất thoả mãn bất phương trình ${X9o} ${c<0?MINUS:'+'} ${Math.abs(c)} ${op} ${sg(d)}.`,ans,unit:'',
    sol:`${X9o} ${op} ${sg(d)} ${c<0?'+':'−'} ${Math.abs(c)} = ${sg(bound)}. Số nguyên ${big?'lớn':'nhỏ'} nhất thoả mãn là ${sg(ans)}.`,
    chk:()=>{const f=x=>({'<':x+c<d,'≤':x+c<=d,'>':x+c>d,'≥':x+c>=d})[op];return f(ans)&&!f(big?ans+1:ans-1)}};
});

/* ---------- Bài 12: trả lời ngắn mức Vận dụng ---------- */
TLN9('t9o-12-slope',4,'VD',[12],r=>{
  for(;;){const L=r.int(20,120),a=r.int(5,35),t=r.int(0,1),H=t?L*Math.sin(a*Math.PI/180):L*Math.cos(a*Math.PI/180),v=Math.round(H*10)/10;if(Math.abs(H*10-Math.floor(H*10)-0.5)<0.02)continue;
    return{kind:'tln',stem:t?`Một con dốc thẳng dài ${L} m, mặt dốc tạo với phương nằm ngang một góc ${a}°. Một người đi hết con dốc thì lên cao thêm bao nhiêu mét (làm tròn kết quả đến hàng phần mười)?`
      :`Một băng chuyền thẳng dài ${L} m, nghiêng một góc ${a}° so với mặt sàn. Hình chiếu của băng chuyền trên mặt sàn dài bao nhiêu mét (làm tròn kết quả đến hàng phần mười)?`,ans:v,unit:'m',
      sol:t?`Độ cao là cạnh góc vuông đối diện với góc ${a}°: h = ${L}·sin ${a}° ≈ ${fmt(v)} (m).`:`Hình chiếu là cạnh góc vuông kề với góc ${a}°: d = ${L}·cos ${a}° ≈ ${fmt(v)} (m).`,chk:()=>Math.abs(H-v)<0.051}}
});

/* ---------- Bài 13: trả lời ngắn mức Vận dụng ---------- */
TLN9('t9o-13-signal',5,'VD',[13],r=>{
  for(;;){const R=r.int(4,9),pts=[];const used=new Set();
    while(pts.length<5){const x=r.int(-R-3,R+3),y=r.int(-R-3,R+3),k=x+','+y;if(used.has(k)||(x===0&&y===0))continue;const d2=x*x+y*y;if(d2===R*R)continue;used.add(k);pts.push([x,y,d2])}
    const inside=pts.filter(p=>p[2]<R*R).length;if(inside<1||inside>4)continue;
    const nm=['A','B','C','D','E'];
    return{kind:'tln',stem:`Trên một bản đồ có lưới ô vuông (mỗi ô cạnh 1 km), một trạm phát sóng đặt tại gốc ${I('O')}(0; 0) và phủ sóng trong phạm vi bán kính ${R} km (các điểm cách trạm dưới ${R} km nhận được sóng). Năm ngôi nhà có toạ độ ${pts.map((p,i)=>`${I(nm[i])}(${sg(p[0])}; ${sg(p[1])})`).join(', ')}. Có bao nhiêu ngôi nhà nhận được sóng?`,ans:inside,unit:'',
      sol:`Khoảng cách đến trạm: d² = x² + y². ${pts.map((p,i)=>`${nm[i]}: ${p[2]}`).join('; ')}. So sánh với R² = ${R*R}: có ${inside} nhà có d² &lt; ${R*R}, tức nằm bên trong đường tròn (O; ${R}).`,chk:()=>pts.filter(p=>Math.hypot(p[0],p[1])<R).length===inside}}
});
TLN9('t9o-13-spray',5,'VD',[13],r=>{
  for(;;){const a=r.int(4,16),b=r.int(3,12);if(a===b)continue;const R=Math.hypot(a,b)/2,v=Math.round(R*10)/10;if(Math.abs(R*10-Math.floor(R*10)-0.5)<0.02)continue;
    return{kind:'tln',stem:`Một vòi tưới tự động đặt tại tâm của một mảnh vườn hình chữ nhật kích thước ${a} m × ${b} m, tưới được mọi điểm cách vòi không quá ${I('R')} mét. Tìm giá trị nhỏ nhất của ${I('R')} để vòi tưới được toàn bộ mảnh vườn (đơn vị: mét, làm tròn kết quả đến hàng phần mười).`,ans:v,unit:'m',
      sol:`Tâm hình chữ nhật cách đều bốn đỉnh; bốn đỉnh là các điểm xa vòi nhất. R nhỏ nhất bằng nửa đường chéo: R = ${fr(rt(`${a}² + ${b}²`),2)} = ${fr(rt(a*a+b*b),2)} ≈ ${fmt(v)} (m).`,chk:()=>Math.abs(R-v)<0.051}}
});

/* ---------- Bài 5: tự luận mức Hiểu ---------- */
TL9('tl9o-5-prop',2,'TH','alg',[5],r=>{
  const p=r.int(1,9),q=r.int(2,6),k=r.int(2,7),s=r.int(1,9);
  return{kind:'tl',title:'Bất đẳng thức',parts:[
    {pts:.5,html:`Cho ${I('a')} &lt; ${I('b')}. Chứng minh ${p} ${MINUS} ${q}${I('a')} &gt; ${p} ${MINUS} ${q}${I('b')}.`},
    {pts:.5,html:`Chứng minh rằng với mọi số thực ${I('x')}, ${I('y')} ta có ${I('x')}${sup(2)} + ${k*k}${I('y')}${sup(2)} ≥ ${2*k}${I('x')}${I('y')}.`}],
    sol:[ptxt([[`Từ a &lt; b, nhân hai vế với −${q} &lt; 0 (đổi chiều): −${q}a &gt; −${q}b.`,.25],[`Cộng ${p} vào hai vế: ${p} − ${q}a &gt; ${p} − ${q}b.`,.25]]),
      ptxt([[`Xét hiệu: x² + ${k*k}y² − ${2*k}xy = (x − ${k}y)².`,.25],[`Vì (x − ${k}y)² ≥ 0 với mọi x, y nên x² + ${k*k}y² ≥ ${2*k}xy; dấu “=” xảy ra khi x = ${k}y.`,.25]])],
    chk:()=>{for(const [x,y] of [[1,2],[3,-1],[k,1],[0,5]])if(x*x+k*k*y*y-2*k*x*y!==(x-k*y)**2)return false;return s>0}};
});

/* ---------- Bài 13: tự luận mức Vận dụng ---------- */
TL9('tl9o-13-rect',5,'VD','geo',[13],r=>{
  const [p,q,h]=r.pick(PYT9),k=r.pick([1,2]),a=p*k,b=q*k,d=h*k,R=Q(d,2),m=r.int(1,a-1),OM2=(a/2-m)**2+(b/2)**2,R2=d*d/4,pos=OM2<R2?'bên trong':OM2>R2?'bên ngoài':'trên';
  return{kind:'tl',title:'Đường tròn',parts:[
    {pts:.5,html:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a} cm, ${I('BC')} = ${b} cm. Chứng minh bốn điểm ${I('A')}, ${I('B')}, ${I('C')}, ${I('D')} cùng thuộc một đường tròn. Xác định tâm và tính bán kính của đường tròn đó.`},
    {pts:.5,html:`Lấy điểm ${I('M')} trên cạnh ${I('AB')} sao cho ${I('AM')} = ${m} cm. Điểm ${I('M')} nằm bên trong, nằm trên hay nằm bên ngoài đường tròn ở câu a? Vì sao?`}],
    sol:[ptxt([[`Gọi O là giao điểm hai đường chéo. Trong hình chữ nhật, hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường nên OA = OB = OC = OD = ${fr('AC',2)}. Vậy A, B, C, D cùng thuộc đường tròn tâm O.`,.25],[`AC = ${rt(`${a}² + ${b}²`)} = ${d} (cm), bán kính R = ${qh(R)} cm.`,.25]]),
      ptxt([[`Gọi H là trung điểm AB thì OH ⊥ AB, OH = ${fmt(b/2)} cm, HM = |${fmt(a/2)} − ${m}| = ${fmt(Math.abs(a/2-m))} cm. OM² = OH² + HM² = ${fmt(OM2)}.`,.25],[`R² = ${fmt(R2)}; vì OM² ${OM2<R2?'&lt;':OM2>R2?'&gt;':'='} R² nên M nằm ${pos} đường tròn${m>0&&m<a?' (mọi điểm nằm giữa A và B đều ở bên trong)':''}.`,.25]])],
    chk:()=>a*a+b*b===d*d&&OM2<R2};
});
TL9('tl9o-13-right',5,'VD','geo',[13],r=>{
  const [p,q,h]=r.pick(PYT9),k=r.pick([1,2]),AB=p*k,AC=q*k,BC=h*k,R=Q(BC,2);
  return{kind:'tl',title:'Đường tròn',parts:[
    {pts:.5,html:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${AB} cm, ${I('AC')} = ${AC} cm. Gọi ${I('M')} là trung điểm của ${I('BC')}. Chứng minh ba điểm ${I('A')}, ${I('B')}, ${I('C')} cùng thuộc đường tròn tâm ${I('M')}; tính bán kính của đường tròn đó.`},
    {pts:.5,html:`Gọi ${I('D')} là điểm đối xứng với ${I('A')} qua ${I('M')}. Chứng minh ${I('D')} thuộc đường tròn tâm ${I('M')} ở câu a và tứ giác ${I('ABDC')} là hình chữ nhật.`}],
    sol:[ptxt([[`Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: MA = MB = MC = ${fr('BC',2)}. Vậy A, B, C thuộc đường tròn tâm M.`,.25],[`BC = ${rt(`${AB}² + ${AC}²`)} = ${BC} (cm), bán kính R = ${qh(R)} cm.`,.25]]),
      ptxt([[`D đối xứng với A qua M nên MD = MA = R, do đó D thuộc đường tròn (M) và AD là đường kính.`,.25],[`Tứ giác ABDC có hai đường chéo AD, BC cắt nhau tại trung điểm M của mỗi đường nên là hình bình hành; lại có góc BAC = 90° nên ABDC là hình chữ nhật.`,.25]])],
    chk:()=>AB*AB+AC*AC===BC*BC};
});
