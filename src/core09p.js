/* ================================================================
   LỚP 9 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   cho các bài có tỉ lệ lặp dạng trên 15% (đợt 12/2026):
   Bài 1, 2, 4, 7, 8, 10, 15, 19, 22, 23, 24, 30
   ================================================================ */
const chP9=l=>l<=3?1:l<=6?2:l<=10?3:l<=12?4:l<=17?5:l<=21?6:l<=24?7:l<=26?8:l<=30?9:10;
const rtP9=gen=>r=>{for(let k=0;;k++){try{const q=gen(r);if(q)return q}catch(e){if(k>40)throw e}}};
const hkP9=les=>les[0]>=18?2:1;
const NP9=(id,lv,les,gen)=>reg('nlc',id,chP9(les[0]),lv,rtP9(gen),{g:9,hk:hkP9(les),les});
const DSP9=(id,lv,les,gen)=>reg('ds',id,chP9(les[0]),lv,rtP9(gen),{g:9,hk:hkP9(les),les});
const TLNP9=(id,lv,les,gen)=>reg('tln',id,chP9(les[0]),lv,rtP9(gen),{g:9,hk:hkP9(les),les});
const TLP9=(id,lv,role,les,gen)=>reg('tl',id,chP9(les[0]),lv,rtP9(gen),{role,g:9,hk:hkP9(les),les});
const eqP9=(a,b,c)=>`${lin3H([a,b],['x','y'])} = ${sg(c)}`;
const dP9=v=>fmt(v);/* số thập phân dấu phẩy */
const linP9=(a,b,v='x')=>lin3H([a,b],[v,'']);/* ax + b */
const sumP9=a=>a.reduce((s,x)=>s+x,0);
const decP9=c=>(c===0.1?'0,001':c===0.2?'0,008':'0,027');/* lập phương của 0,1; 0,2; 0,3 */

/* ===================== Bài 1: Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn ===================== */
NP9('k9p-1-gen','TH',[1],r=>{
  const a=r.nz(-4,4),c=r.int(-6,6);/* ax − y = c ⇒ y = ax − c */
  const cor=`(${I('x')}; ${linP9(a,-c)}) với ${I('x')} ∈ ℝ`;
  const W=[`(${I('x')}; ${linP9(-a,c)}) với ${I('x')} ∈ ℝ`,`(${I('x')}; ${linP9(a,c)}) với ${I('x')} ∈ ℝ`,`(${I('x')}; ${linP9(-a,-c)}) với ${I('x')} ∈ ℝ`,`(${linP9(a,-c,'y')}; ${I('y')}) với ${I('y')} ∈ ℝ`];
  return mkTxt(r,{stem:`Nghiệm tổng quát của phương trình ${eqP9(a,-1,c)} là`,correct:cor,wrongs:W,
    sol:`${eqP9(a,-1,c)} ⟺ y = ${linP9(a,-c)}. Vậy nghiệm tổng quát là (x; ${linP9(a,-c)}) với x ∈ ℝ tuỳ ý.`,chk:()=>[0,1,2].every(x=>a*x-(a*x-c)===c)});
});
NP9('k9p-1-axis','NB',[1],r=>{
  const b=r.nz(-4,4),k=r.nz(-4,4),c=b*k,hz=r.chance(.5);
  const E=hz?`0${I('x')} + ${lin3H([0,b],['x','y'])} = ${sg(c)}`:`${lin3H([b,0],['x','y'])} + 0${I('y')} = ${sg(c)}`;
  const cor=hz?`đường thẳng ${I('y')} = ${sg(k)}, song song với trục hoành`:`đường thẳng ${I('x')} = ${sg(k)}, song song với trục tung`;
  const W=hz?[`đường thẳng ${I('x')} = ${sg(k)}, song song với trục tung`,`đường thẳng ${I('y')} = ${sg(-k)}, song song với trục hoành`,`đường thẳng ${I('y')} = ${sg(k)}${I('x')}, đi qua gốc toạ độ`]
    :[`đường thẳng ${I('y')} = ${sg(k)}, song song với trục hoành`,`đường thẳng ${I('x')} = ${sg(-k)}, song song với trục tung`,`đường thẳng ${I('y')} = ${sg(k)}${I('x')}, đi qua gốc toạ độ`];
  return mkTxt(r,{stem:`Tập nghiệm của phương trình ${E} được biểu diễn trên mặt phẳng toạ độ bởi`,correct:cor,wrongs:W,
    sol:hz?`Phương trình ⟺ y = ${sg(k)}, nghiệm là (x; ${sg(k)}) với x tuỳ ý: đường thẳng song song với trục hoành, cắt trục tung tại (0; ${sg(k)}).`
      :`Phương trình ⟺ x = ${sg(k)}, nghiệm là (${sg(k)}; y) với y tuỳ ý: đường thẳng song song với trục tung, cắt trục hoành tại (${sg(k)}; 0).`,chk:()=>b*k===c});
});
const CTXP9_1=[
  {it:['quyển vở','bút bi'],u:'nghìn đồng',p:[[8,12],[6,10],[5,15],[7,9]]},
  {it:['vé người lớn','vé trẻ em'],u:'nghìn đồng',p:[[50,30],[60,40],[45,25],[80,50]]},
  {it:['gà','thỏ'],u:'',p:[[2,4]]}];
NP9('k9p-1-model','TH',[1],r=>{
  const C=r.pick(CTXP9_1),[p,q]=r.pick(C.p),x=r.int(3,15),y=r.int(3,15),n=x+y,T=p*x+q*y;
  const legs=C.it[0]==='gà';
  const stem=legs?`Vừa gà vừa thỏ có tất cả ${n} con, đếm được ${T} chân. Gọi ${I('x')} là số gà, ${I('y')} là số thỏ. Hệ phương trình biểu thị bài toán là`
    :`Mua ${n} sản phẩm gồm ${C.it[0]} giá ${p} ${C.u} mỗi chiếc và ${C.it[1]} giá ${q} ${C.u} mỗi chiếc, hết tất cả ${T} ${C.u}. Gọi ${I('x')} là số ${C.it[0]}, ${I('y')} là số ${C.it[1]}. Hệ phương trình biểu thị bài toán là`;
  const S=(e1,e2)=>cases(e1,e2);
  const cor=S(eqP9(1,1,n),eqP9(p,q,T));
  const W=[S(eqP9(1,1,n),eqP9(q,p,T)),S(eqP9(1,1,T),eqP9(p,q,n)),S(eqP9(1,-1,n),eqP9(p,q,T)),S(eqP9(p,q,n),eqP9(1,1,T))];
  return mkTxt(r,{stem,correct:cor,wrongs:W,sol:`Tổng số ${legs?'con':'sản phẩm'}: x + y = ${n}; tổng số ${legs?'chân':'tiền'}: ${p}x + ${q}y = ${T}.`,chk:()=>p*x+q*y===T&&p!==q});
});
DSP9('ds9p-1-sys','TH',[1],r=>{
  const a=r.nz(-4,4),x0=r.nz(-4,4),d=r.nz(-4,4),e=r.nz(-4,4),y0=r.int(-4,4),c=a*x0,f=d*x0+e*y0,yb=y0+r.nz(-2,2);
  return mkDS(r,{stem:`Cho hệ phương trình ${cases(`${lin3H([a],['x'])} = ${sg(c)}`,eqP9(d,e,f))}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Hệ đã cho là một hệ hai phương trình bậc nhất hai ẩn.`,f:`Hệ đã cho không phải là hệ hai phương trình bậc nhất hai ẩn vì phương trình thứ nhất thiếu ẩn ${I('y')}.`,why:`${lin3H([a],['x'])} = ${sg(c)} viết được thành ${a===1?'':a===-1?'−':sg(a)}x + 0y = ${sg(c)}, là phương trình bậc nhất hai ẩn.`},
    {t:`Cặp số (${sg(x0)}; ${sg(y0)}) là nghiệm của hệ.`,f:`Cặp số (${sg(x0)}; ${sg(yb)}) là nghiệm của hệ.`,why:`Thay (${sg(x0)}; ${sg(y0)}) vào hai phương trình đều đúng; (${sg(x0)}; ${sg(yb)}) không thoả mãn phương trình thứ hai.`},
    {t:`Tập nghiệm của phương trình thứ nhất được biểu diễn bởi đường thẳng song song với trục tung.`,f:`Tập nghiệm của phương trình thứ nhất được biểu diễn bởi đường thẳng song song với trục hoành.`,why:`Phương trình thứ nhất ⟺ x = ${sg(x0)}.`},
    {t:`Hệ có đúng một nghiệm.`,f:`Hệ có vô số nghiệm.`,why:`Từ x = ${sg(x0)} suy ra y = ${sg(y0)} duy nhất.`}],chk:()=>d*x0+e*yb!==f});
});
TLNP9('t9p-1-pts','TH',[1],r=>{
  const a=r.nz(-5,5),b=r.nz(-5,5),x0=r.int(-4,4),y0=r.int(-4,4),c=a*x0+b*y0;
  const pts=[[x0,y0],[x0+b,y0-a],[x0-b,y0+a],[x0+1,y0],[x0,y0+1],[x0-1,y0-1]].slice(0,6);
  const P=r.shuffle(pts).slice(0,5),cnt=P.filter(p=>a*p[0]+b*p[1]===c).length;
  return{kind:'tln',stem:`Cho các cặp số ${P.map(p=>`(${sg(p[0])}; ${sg(p[1])})`).join(', ')}. Có bao nhiêu cặp số trong đó là nghiệm của phương trình ${eqP9(a,b,c)}?`,ans:cnt,unit:'',
    sol:`Thay từng cặp vào vế trái: ${P.map(p=>`(${sg(p[0])}; ${sg(p[1])}) → ${sg(a*p[0]+b*p[1])}`).join('; ')}. Có ${cnt} cặp cho giá trị ${sg(c)}.`,chk:()=>cnt>=1};
});
TLP9('tl9p-1-pts','TH','alg',[1],r=>{
  for(;;){const S=sysR(r),{E1,E2,x0,y0}=S,on1=[];
    for(let t=-2;t<=2;t++){if(t===0)continue;const g=gcd(Math.abs(E1[0]),Math.abs(E1[1]))||1,p=[x0+t*E1[1]/g,y0-t*E1[0]/g];on1.push(p)}
    const P=uniqBy(r.shuffle([[x0,y0],on1[0],on1[2],[x0+1,y0+1],[x0-1,y0]]),p=>p.join()),ok1=p=>E1[0]*p[0]+E1[1]*p[1]===E1[2],ok2=p=>E2[0]*p[0]+E2[1]*p[1]===E2[2];
    const A=P.filter(ok1),B=P.filter(p=>ok1(p)&&ok2(p));if(A.length<2||B.length!==1)continue;
    const h=p=>`(${sg(p[0])}; ${sg(p[1])})`;
    return{kind:'tl',title:'Nghiệm của phương trình và hệ phương trình bậc nhất hai ẩn',parts:[
      {pts:.5,html:`Cho các cặp số ${P.map(h).join(', ')} và hai phương trình ${eqP9(...E1)} (1), ${eqP9(...E2)} (2). Những cặp số nào là nghiệm của phương trình (1)?`},
      {pts:.5,html:`Cặp số nào là nghiệm của hệ gồm phương trình (1) và phương trình (2)? Giải thích ý nghĩa hình học của kết quả.`}],
      sol:[ptxt([[`Thay lần lượt các cặp số vào (1): ${P.map(p=>`${h(p)} → ${sg(E1[0]*p[0]+E1[1]*p[1])}`).join('; ')}.`,.25],[`Các cặp số là nghiệm của (1): ${A.map(h).join(', ')}.`,.25]]),
        ptxt([[`Trong các cặp trên, chỉ ${h(B[0])} thoả mãn cả (2): ${sg(E2[0]*B[0][0]+E2[1]*B[0][1])} = ${sg(E2[2])}. Vậy ${h(B[0])} là nghiệm của hệ.`,.25],[`Hai đường thẳng ${eqP9(...E1)} và ${eqP9(...E2)} cắt nhau tại điểm ${h(B[0])}.`,.25]])],chk:()=>B.length===1}}
});

/* ===================== Bài 2: Giải hệ hai phương trình bậc nhất hai ẩn ===================== */
NP9('k9p-2-none','VD',[2],r=>{
  const a=r.nz(-4,4),b=r.nz(-4,4),c=r.int(-6,6),k=r.pick([2,3,-2,-1,-3]),d=k*c+r.nz(-4,4),m=k*a;
  return mkNum(r,{stem:`Hệ phương trình ${cases(eqP9(a,b,c),`${I('m')}${I('x')} ${k*b<0?MINUS:'+'} ${Math.abs(k*b)===1?'':Math.abs(k*b)}${I('y')} = ${sg(d)}`)} vô nghiệm khi ${I('m')} bằng`,correct:m,ok:()=>true,cands:[-m,a,m+k,k*b,m-1],
    sol:`Nhân hai vế phương trình thứ nhất với ${sg(k)} được ${eqP9(k*a,k*b,k*c)}. Với m = ${sg(m)}, hai phương trình có cùng vế trái nhưng vế phải ${sg(k*c)} ≠ ${sg(d)} nên hệ vô nghiệm. Với m ≠ ${sg(m)}, hai đường thẳng cắt nhau nên hệ có nghiệm duy nhất.`,chk:()=>d!==k*c});
});
TLNP9('t9p-2-dec','TH',[2],r=>{
  for(;;){const x0=r.int(-6,6),y0=r.int(-6,6),A=[r.nz(-6,6),r.nz(-6,6)],B=[r.nz(-6,6),r.nz(-6,6)];if(A[0]*B[1]===A[1]*B[0]||A.every(v=>v%2===0)||Math.abs(A[0])===2)continue;
    const a1=A[0]/2,b1=A[1]/2,c1=(A[0]*x0+A[1]*y0)/2,a2=B[0]/10,b2=B[1]/10,c2=(B[0]*x0+B[1]*y0)/10;
    const E=(a,b,c)=>`${dP9(a)}${I('x')} ${b<0?MINUS:'+'} ${dP9(Math.abs(b))}${I('y')} = ${dP9(c)}`;
    return{kind:'tln',stem:`Biết hệ phương trình ${cases(E(a1,b1,c1),E(a2,b2,c2))} có nghiệm (${I('x')}₀; ${I('y')}₀). Tính ${I('x')}₀ + ${I('y')}₀.`,ans:x0+y0,unit:'',
      sol:`Nhân hai vế phương trình thứ nhất với 2, phương trình thứ hai với 10: ${cases(eqP9(A[0],A[1],2*c1),eqP9(B[0],B[1],Math.round(10*c2)))}. Giải được x₀ = ${sg(x0)}, y₀ = ${sg(y0)}; x₀ + y₀ = ${sg(x0+y0)}.`,chk:()=>near(a1*x0+b1*y0,c1)&&near(a2*x0+b2*y0,c2)}}
});
DSP9('ds9p-2-add','TH',[2],r=>{
  for(;;){const x0=r.int(-5,5),y0=r.int(-5,5),a=r.nz(-4,4),b=r.nz(-4,4),d=r.nz(-4,4),k=r.pick([2,3,-2,-3]),e=-k*b;if(a*e===b*d||k*a+d===0)continue;
    const c=a*x0+b*y0,f=d*x0+e*y0,X=k*a+d,R=k*c+f;
    return mkDS(r,{stem:`Giải hệ phương trình ${cases(eqP9(a,b,c),eqP9(d,e,f))} bằng phương pháp cộng đại số. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Nhân hai vế phương trình thứ nhất với ${sg(k)} rồi cộng từng vế với phương trình thứ hai, ta được ${lin3H([X],['x'])} = ${sg(R)}.`,f:`Nhân hai vế phương trình thứ nhất với ${sg(k)} rồi cộng từng vế với phương trình thứ hai, ta được ${lin3H([X],['x'])} = ${sg(R+r.nz(-3,3)*X)}.`,why:`${sg(k)}(${eqP9(a,b,c)}) cho ${eqP9(k*a,k*b,k*c)}; cộng với ${eqP9(d,e,f)} được ${X}x = ${sg(R)}.`},
      {t:`${I('x')} = ${sg(x0)}.`,f:`${I('x')} = ${sg(-x0||1)}.`,why:`x = ${sg(R)} : ${sg(X)} = ${sg(x0)}.`},
      {t:`${I('y')} = ${sg(y0)}.`,f:`${I('y')} = ${sg(y0+1)}.`,why:`Thay x = ${sg(x0)} vào phương trình thứ nhất được y = ${sg(y0)}.`},
      {t:`${I('x')} ${MINUS} ${I('y')} = ${sg(x0-y0)}.`,f:`${I('x')} ${MINUS} ${I('y')} = ${sg(x0+y0===x0-y0?x0-y0+2:x0+y0)}.`,why:`x − y = ${sg(x0)} − (${sg(y0)}) = ${sg(x0-y0)}.`}],chk:()=>X*x0===R&&d*x0+e*y0===f})}
});
TLP9('tl9p-2-inf','VD','alg',[2],r=>{
  const a=r.nz(-3,3),b=r.pick([1,-1]),c=r.int(-6,6),k=r.pick([2,3,-2]),c2=k*c+r.nz(-3,3);
  const p=r.nz(-3,3),q=r.int(-5,5),m=r.pick([2,3,-2,-3]);/* y = px + q ⇒ −px + y = q */
  return{kind:'tl',title:'Hệ vô nghiệm, hệ có vô số nghiệm',parts:[
    {pts:.5,html:`Giải hệ phương trình ${cases(eqP9(a,b,c),eqP9(k*a,k*b,c2))}.`},
    {pts:.5,html:`Giải hệ phương trình ${cases(eqP9(-p,1,q),eqP9(-m*p,m,m*q))}.`}],
    sol:[ptxt([[`Từ phương trình thứ nhất: y = ${b===1?linP9(-a,c):linP9(a,-c)}. Thế vào phương trình thứ hai: ${k*a}x + ${sg(k*b)}(${b===1?linP9(-a,c):linP9(a,-c)}) = ${sg(c2)} ⟺ 0x = ${sg(c2-k*c)}.`,.25],[`Không có giá trị nào của x thoả mãn nên hệ vô nghiệm.`,.25]]),
      ptxt([[`Chia hai vế phương trình thứ hai cho ${sg(m)} được ${eqP9(-p,1,q)}, trùng với phương trình thứ nhất.`,.25],[`Hệ có vô số nghiệm (x; ${linP9(p,q)}) với x ∈ ℝ tuỳ ý.`,.25]])],chk:()=>c2!==k*c};
});

/* ===================== Bài 4: Phương trình quy về phương trình bậc nhất một ẩn ===================== */
NP9('k9p-4-sq','TH',[4],r=>{
  const p=r.int(1,4),q=r.nz(-5,5),s=r.int(1,5);if(s===p)return null;
  const R1=Q(-q,p-s),R2=Q(-q,p+s),cor=`{${qh(R1)}; ${qh(R2)}}`;
  const W=[`{${qh(Q(q,p-s))}; ${qh(Q(q,p+s))}}`,`{${qh(R1)}}`,`{${qh(Q(-q,p))}; ${qh(Q(q,s))}}`,`{${qh(R2)}; ${qh(Q(q,p-s))}}`];
  return mkTxt(r,{stem:`Tập nghiệm của phương trình (${linP9(p,q)})${sup(2)} ${MINUS} ${s*s===1?'':s*s}${I('x')}${sup(2)} = 0 là`,correct:cor,wrongs:W,
    sol:`Dùng hằng đẳng thức A² − B² = (A − B)(A + B): (${linP9(p-s,q)})(${linP9(p+s,q)}) = 0 ⟺ x = ${qh(R1)} hoặc x = ${qh(R2)}.`,chk:()=>[R1,R2].every(R=>near((p*R[0]/R[1]+q)**2,s*s*(R[0]/R[1])**2))});
});
TLNP9('t9p-4-sq2','TH',[4],r=>{
  const k=r.int(1,4),m=r.int(1,4),a=m*(1+k)*r.pick([1,-1]),b=-a/(1+k);
  return{kind:'tln',stem:`Tính tổng các nghiệm của phương trình (${I('x')}${sup(2)} ${MINUS} ${a*a}) + ${k===1?'':k}${I('x')}(${linP9(1,-a)}) = 0.`,ans:a+b,unit:'',
    sol:`Đưa về phương trình tích: (${linP9(1,-a)})(${linP9(1,a)}) + ${k===1?'':k}x(${linP9(1,-a)}) = 0 ⟺ (${linP9(1,-a)})(${linP9(1+k,a)}) = 0 ⟺ x = ${sg(a)} hoặc x = ${sg(b)}. Tổng các nghiệm: ${sg(a+b)}.`,chk:()=>[a,b].every(x=>x*x-a*a+k*x*(x-a)===0)};
});
TLNP9('t9p-4-house','TH',[4],r=>{
  const W=r.int(8,14),L=W+r.int(2,6),y=r.int(2,L-5),S=W*(L-y);
  return{kind:'tln',stem:`Một mảnh đất hình chữ nhật có chiều dài ${L} m, chiều rộng ${W} m. Người ta dành một dải đất hình chữ nhật rộng ${I('x')} m dọc theo chiều rộng của mảnh đất để làm sân vườn, phần còn lại là hình chữ nhật dùng để xây nhà có diện tích ${S} m². Tìm ${I('x')} (đơn vị: m).`,ans:y,unit:'m',
    sol:`Phần làm nhà có kích thước ${W} m và (${L} − x) m nên ${W}(${L} − x) = ${S} ⟺ ${L} − x = ${S/W} ⟺ x = ${y}.`,chk:()=>W*(L-y)===S};
});
const workP9=r=>{for(;;){const x=r.int(6,40),y=r.int(6,40),T=x*y/(x+y);if(x===y||!isInt(T)||T<3)continue;const a=r.int(1,T-1);if(((T-a)*y)%T)continue;const b=(T-a)*y/T;if(b<=0)continue;return{x,y,T,a,b}}};
TLNP9('t9p-4-work','VD',[4],r=>{
  const {x,y,T,a,b}=workP9(r);
  return{kind:'tln',stem:`Hai người cùng làm chung một công việc thì xong trong ${T} giờ. Hai người cùng làm được ${a} giờ thì người thứ nhất được điều đi làm việc khác, người thứ hai tiếp tục làm thêm ${b} giờ nữa thì xong công việc. Hỏi nếu làm một mình thì người thứ nhất làm xong công việc trong bao nhiêu giờ?`,ans:x,unit:'giờ',
    sol:`Gọi y (giờ) là thời gian người thứ hai làm một mình xong. Trong ${a} giờ hai người làm được ${fr(a,T)} công việc, phần còn lại ${fr(T-a,T)} do người thứ hai làm trong ${b} giờ: ${fr(b,'y')} = ${fr(T-a,T)} ⇒ y = ${y}. Khi đó ${fr(1,'x')} = ${fr(1,T)} − ${fr(1,y)} ⇒ x = ${x}.`,chk:()=>near(1/x+1/y,1/T)&&near(a/T+b/y,1)};
});
DSP9('ds9p-4-frac','VD',[4],r=>{
  for(;;){const p=r.int(1,5),A=r.int(1,5),B=r.int(1,5),x0=r.int(-6,6);if(A===B||Math.abs(x0)===p)continue;
    const C=(A-B)*x0+(A+B)*p,xb=x0+r.nz(-2,2);if(Math.abs(xb)===p)continue;
    return mkDS(r,{stem:`Cho phương trình ${fr(A,linP9(1,-p))} ${MINUS} ${fr(B,linP9(1,p))} = ${fr(sg(C),`${I('x')}${sup(2)} ${MINUS} ${p*p}`)} (1). Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Điều kiện xác định của phương trình (1) là ${I('x')} ≠ ${p} và ${I('x')} ≠ ${MINUS}${p}.`,f:`Điều kiện xác định của phương trình (1) là ${I('x')} ≠ ${p}.`,why:`Các mẫu x − ${p}, x + ${p}, x² − ${p*p} = (x − ${p})(x + ${p}) phải khác 0.`},
      {t:`Quy đồng mẫu và khử mẫu, ta được ${A}(${linP9(1,p)}) ${MINUS} ${B}(${linP9(1,-p)}) = ${sg(C)}.`,f:`Quy đồng mẫu và khử mẫu, ta được ${A}(${linP9(1,-p)}) ${MINUS} ${B}(${linP9(1,p)}) = ${sg(C)}.`,why:`Mẫu chung (x − ${p})(x + ${p}); nhân tử phụ của ${fr(A,`x − ${p}`)} là x + ${p}.`},
      {t:`Phương trình (1) có nghiệm ${I('x')} = ${sg(x0)}.`,f:`Phương trình (1) có nghiệm ${I('x')} = ${sg(xb)}.`,why:`${lin3H([A-B],['x'])} + ${sg((A+B)*p)} = ${sg(C)} ⟺ x = ${sg(x0)}, thoả mãn điều kiện xác định.`},
      {t:`Phương trình (1) có đúng một nghiệm.`,f:`Phương trình (1) có hai nghiệm phân biệt.`,why:`Phương trình sau khi khử mẫu là phương trình bậc nhất ${lin3H([A-B],['x'])} = ${sg(C-(A+B)*p)}.`}],chk:()=>near(A/(x0-p)-B/(x0+p),C/(x0*x0-p*p))})}
});
TLP9('tl9p-4-work','VD','real',[4],r=>{
  const {x,y,T,a,b}=workP9(r);
  return{kind:'tl',title:'Giải bài toán bằng cách lập phương trình chứa ẩn ở mẫu',parts:[
    {pts:.5,html:`Hai người cùng làm chung một công việc thì xong trong ${T} giờ. Hai người cùng làm được ${a} giờ thì người thứ nhất bị điều đi làm việc khác; người thứ hai làm tiếp ${b} giờ nữa thì xong. Gọi ${I('y')} (giờ) là thời gian người thứ hai làm một mình xong công việc (${I('y')} > 0). Biểu thị theo ${I('y')} khối lượng công việc người thứ hai làm được trong 1 giờ và lập phương trình theo ${I('y')}.`},
    {pts:.5,html:`Giải phương trình đó. Nếu làm một mình thì mỗi người phải làm trong bao lâu mới xong công việc?`}],
    sol:[ptxt([[`Trong 1 giờ người thứ hai làm được ${fr(1,'y')} công việc; hai người làm được ${fr(1,T)} công việc.`,.25],[`Sau ${a} giờ hai người làm được ${fr(a,T)} công việc nên ${fr(a,T)} + ${fr(b,'y')} = 1.`,.25]]),
      ptxt([[`${fr(b,'y')} = ${fr(T-a,T)} ⇒ y = ${y} (thoả mãn).`,.25],[`Người thứ nhất: ${fr(1,T)} − ${fr(1,y)} = ${fr(1,x)} nên làm một mình xong trong ${x} giờ; người thứ hai trong ${y} giờ.`,.25]])],chk:()=>near(1/x+1/y,1/T)};
});

/* ===================== Bài 7: Căn bậc hai và căn thức bậc hai ===================== */
NP9('k9p-7-approx','TH',[7],r=>{
  for(;;){const a=r.int(20,990)/10;if(isInt(Math.sqrt(a)))continue;const s=r2(Math.sqrt(a));
    return mkTxt(r,{stem:`Các căn bậc hai của ${dP9(a)} (làm tròn đến chữ số thập phân thứ hai) là`,correct:`${dP9(s)} và ${MINUS}${dP9(s)}`,wrongs:[`${dP9(s)}`,`${dP9(r2(a/2))} và ${MINUS}${dP9(r2(a/2))}`,`${dP9(r2(s+0.01))} và ${MINUS}${dP9(r2(s+0.01))}`,`${dP9(r2(a*a))} và ${MINUS}${dP9(r2(a*a))}`],
      sol:`Số dương ${dP9(a)} có hai căn bậc hai là ±√${dP9(a)} ≈ ±${dP9(s)}.`,chk:()=>s!==r2(s+0.01)})}
});
TLNP9('t9p-7-circle','TH',[7],r=>{
  const S=r.pick([1,1.5,2,2.5,3,4,5,6]),d=r2(2*Math.sqrt(S/Math.PI));
  return{kind:'tln',stem:`Để trồng cây trên vỉa hè, người ta để lại những ô đất hình tròn có diện tích ${dP9(S)} m². Tính đường kính của mỗi ô đất (đơn vị: m, làm tròn kết quả đến hàng phần trăm).`,ans:d,unit:'m',
    sol:`S = πR² ⇒ R = √(S : π) = √(${dP9(S)} : π); đường kính d = 2R ≈ ${dP9(d)} (m).`,chk:()=>d>0};
});
TLNP9('t9p-7-val','NB',[7],r=>{
  const a=r.nz(-6,6),v=r.int(-5,5),k=r.int(0,9),b=k*k-a*v;
  return{kind:'tln',stem:`Tính giá trị của căn thức √(${linP9(a,b)}) tại ${I('x')} = ${sg(v)}.`,ans:k,unit:'',
    sol:`Tại x = ${sg(v)}: ${sg(a)}·${v<0?`(${sg(v)})`:v} ${b<0?'−':'+'} ${Math.abs(b)} = ${k*k} ≥ 0 nên căn thức xác định và có giá trị √${k*k} = ${k}.`,chk:()=>a*v+b===k*k};
});
NP9('k9p-7-simp','TH',[7],r=>{
  const k=r.int(2,7),m=r.nz(-4,4),n=r.int(-6,6),neg=r.chance(.6),co=neg?m-k:m+k;
  if(co===0||m===k||m===-k)return null;
  const E=`√(${k*k}${I('x')}${sup(2)}) ${m<0?MINUS:'+'} ${Math.abs(m)===1?'':Math.abs(m)}${I('x')}${n?` ${n<0?MINUS:'+'} ${Math.abs(n)}`:''}`;
  return mkTxt(r,{stem:`Rút gọn biểu thức ${E} với ${I('x')} ${neg?'<':'>'} 0, ta được`,correct:linP9(co,n),wrongs:[linP9(neg?m+k:m-k,n),linP9(-co,n),linP9(co,-n),linP9(k*k+m,n)],
    sol:`√(${k*k}x²) = |${k}x| = ${neg?`−${k}x (vì x < 0)`:`${k}x (vì x > 0)`}. Do đó biểu thức bằng ${linP9(co,n)}.`,chk:()=>{const x=neg?-2:3;return Math.sqrt(k*k*x*x)+m*x+n===co*x+n}});
});
NP9('k9p-7-sq','TH',[7],r=>{
  const a=r.nz(-5,5),lt=r.chance(.5),plus=r.chance(.5);
  const E=`√(${xquad(1,-2*a,a*a)})${plus?` + ${I('x')}`:''}`,cor=lt?(plus?sg(a):linP9(-1,a)):(plus?linP9(2,-a):linP9(1,-a));
  const W=lt?(plus?[linP9(2,-a),sg(-a),linP9(-1,a)]:[linP9(1,-a),linP9(1,a),linP9(-1,-a)]):(plus?[sg(a),linP9(2,a),sg(-a)]:[linP9(-1,a),linP9(1,a),linP9(-1,-a)]);
  return mkTxt(r,{stem:`Với ${I('x')} ${lt?'<':'>'} ${sg(a)}, biểu thức ${E} bằng`,correct:cor,wrongs:W,
    sol:`√(${xquad(1,-2*a,a*a)}) = √((${linP9(1,-a)})²) = |${linP9(1,-a)}| = ${lt?linP9(-1,a):linP9(1,-a)} vì x ${lt?'<':'>'} ${sg(a)}.${plus?` Cộng thêm x được ${cor}.`:''}`,chk:()=>{const x=lt?a-3:a+3,v=Math.abs(x-a)+(plus?x:0);return v===(lt?(plus?a:a-x):(plus?2*x-a:x-a))}});
});
TLNP9('t9p-7-int','VD',[7],r=>{
  for(;;){const q=r.pick([2,3,5,6,7,8,10,11]),p=r.int(1,4),sq=Math.sqrt(q),plus=r.chance(.5);
    if(plus&&p<sq)continue;if(!plus&&p>sq)continue;
    const A=plus?2*p:2*p;/* cả hai trường hợp đều cho 2p */
    return{kind:'tln',stem:`Không dùng máy tính cầm tay, tính giá trị của biểu thức ${I('A')} = √((${p} + √${q})${sup(2)}) ${plus?'+':MINUS} √((${p} ${MINUS} √${q})${sup(2)}).`,ans:A,unit:'',
      sol:plus?`Vì ${p} > √${q} (do ${p*p} > ${q}) nên A = (${p} + √${q}) + (${p} − √${q}) = ${A}.`:`Vì ${p} < √${q} (do ${p*p} < ${q}) nên |${p} − √${q}| = √${q} − ${p}. A = (${p} + √${q}) − (√${q} − ${p}) = ${A}.`,
      chk:()=>near(Math.abs(p+sq)+(plus?1:-1)*Math.abs(p-sq),A)}}
});
DSP9('ds9p-7-abs','TH',[7],r=>{
  for(;;){const q=r.pick([2,3,5,6,7]),p=r.int(1,4),k=r.int(2,9);if(p*p===q)continue;const big=p*p>q;
    return mkDS(r,{stem:`Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`√((${p} ${MINUS} √${q})${sup(2)}) = ${big?`${p} ${MINUS} √${q}`:`√${q} ${MINUS} ${p}`}.`,f:`√((${p} ${MINUS} √${q})${sup(2)}) = ${big?`√${q} ${MINUS} ${p}`:`${p} ${MINUS} √${q}`}.`,why:`√(A²) = |A| và ${p} ${big?'>':'<'} √${q}.`},
      {t:`√((${MINUS}${k})${sup(2)}) = ${k}.`,f:`√((${MINUS}${k})${sup(2)}) = ${MINUS}${k}.`,why:`√((−${k})²) = |−${k}| = ${k}.`},
      {t:`Với ${I('x')} < 0 thì √(${I('x')}${sup(2)}) = ${MINUS}${I('x')}.`,f:`Với ${I('x')} < 0 thì √(${I('x')}${sup(2)}) = ${I('x')}.`,why:`√(x²) = |x| = −x khi x < 0.`},
      {t:`Căn thức √(${I('x')}${sup(2)} + ${k}) xác định với mọi số thực ${I('x')}.`,f:`Căn thức √(${I('x')}${sup(2)} ${MINUS} ${k*k}) xác định với mọi số thực ${I('x')}.`,why:`x² + ${k} > 0 với mọi x; còn x² − ${k*k} < 0 khi |x| < ${k}.`}],chk:()=>true})}
});

/* ===================== Bài 8: Khai căn bậc hai với phép nhân và phép chia ===================== */
NP9('k9p-8-tv','TH',[8],r=>{
  const d=r.pick([30,35,40,45,50,55,60,65]),w=3*d/5,l=4*d/5,wc=r1(w*2.54);
  return mkNum(r,{stem:`Màn hình ti vi hình chữ nhật có tỉ lệ hai cạnh là 4 : 3 và độ dài đường chéo ${d} inch. Chiều rộng của màn hình (theo centimét, biết 1 inch = 2,54 cm, làm tròn đến hàng phần mười) là`,correct:wc,cands:[r1(l*2.54),r1(d*2.54/2),w,r1(d*2.54*3/4)],ok:x=>x>0,step:2.5,f:v=>dP9(r1(v)),
    sol:`Gọi chiều rộng là x (inch) thì chiều dài là ${fr(4,3)}x; d = √(x² + ${fr(16,9)}x²) = ${fr(5,3)}x ⇒ x = ${fr(3,5)}·${d} = ${w} (inch) ≈ ${dP9(wc)} cm.`,chk:()=>near(Math.sqrt(w*w+l*l),d)});
});
TLNP9('t9p-8-speed','TH',[8],r=>{
  const m=r.pick([0.5,1,1.5,2,2.5,4,5]),v=r.int(3,20),E=m*v*v/2;
  return{kind:'tln',stem:`Vận tốc ${I('v')} (m/s) của một vật đang bay được cho bởi công thức ${I('v')} = √(${fr(`2${I('E')}`,I('m'))}), trong đó ${I('E')} (J) là động năng và ${I('m')} (kg) là khối lượng của vật. Tính vận tốc bay của một vật có khối lượng ${dP9(m)} kg và động năng ${dP9(E)} J (đơn vị: m/s).`,ans:v,unit:'m/s',
    sol:`v = √(2·${dP9(E)} : ${dP9(m)}) = √${v*v} = ${v} (m/s).`,chk:()=>near(Math.sqrt(2*E/m),v)};
});
NP9('k9p-8-pow','NB',[8],r=>{
  const p=r.int(1,5),q=r.pick([2,3,5,6,7]),s=r.chance(.5)?1:-1,c=p*p+q,mid=`${s>0?'+':MINUS} ${kr(2*p,q)}`;
  return mkTxt(r,{stem:`Khai triển (${p} ${s>0?'+':MINUS} √${q})${sup(2)} ta được`,correct:`${c} ${mid}`,wrongs:[`${sg(p*p-q)} ${mid}`,`${c} ${s>0?MINUS:'+'} ${kr(2*p,q)}`,`${c} ${mid.replace(kr(2*p,q),kr(p,q))}`,`${p*p+q*q} ${mid}`],
    sol:`(${p} ${s>0?'+':'−'} √${q})² = ${p*p} ${s>0?'+':'−'} 2·${p}·√${q} + ${q} = ${c} ${mid}.`,chk:()=>near((p+s*Math.sqrt(q))**2,c+s*2*p*Math.sqrt(q))});
});
TLNP9('t9p-8-ratio','VD',[8],r=>{
  const [k,m,t]=r.pick([[8,2,2],[2,8,0.5],[9,4,1.5],[18,2,3],[3,12,0.5],[12,3,2],[27,3,3],[5,20,0.5],[50,2,5]]);
  return{kind:'tln',stem:`Công suất ${I('P')} (W), hiệu điện thế ${I('U')} (V), điện trở ${I('R')} (Ω) trong đoạn mạch một chiều liên hệ với nhau theo công thức ${I('U')} = √(${I('P')}${I('R')}). Nếu công suất tăng gấp ${k} lần và điện trở giảm ${m} lần thì hiệu điện thế lúc đó gấp bao nhiêu lần hiệu điện thế ban đầu?`,ans:t,unit:'lần',
    sol:`U' = √(${k}P·${fr('R',m)}) = √(${fr(k,m)})·√(PR) = ${dP9(t)}U.`,chk:()=>near(Math.sqrt(k/m),t)};
});

/* ===================== Bài 10: Căn bậc ba và căn thức bậc ba ===================== */
NP9('k9p-10-approx','TH',[10],r=>{
  for(;;){const a=r.int(-400,400)/10;if(!a||isInt(Math.cbrt(a)))continue;const s=r2(Math.cbrt(a));
    return mkNum(r,{stem:`Dùng máy tính cầm tay, giá trị của ${cbrt(dP9(a))} (làm tròn đến chữ số thập phân thứ hai) là`,correct:s,cands:[-s,r2(Math.sqrt(Math.abs(a))),r2(a/3),r2(s+0.1)],ok:x=>x!==0,step:0.01,f:v=>dP9(r2(v)),
      sol:`${cbrt(dP9(a))} ≈ ${dP9(s)} (căn bậc ba của số ${a<0?'âm là số âm':'dương là số dương'}).`,chk:()=>near(Math.cbrt(a),s,0.006)})}
});
TLNP9('t9p-10-box','TH',[10],r=>{
  for(;;){const V=r.int(100,2000);if(isInt(Math.cbrt(V)))continue;const a=r1(Math.cbrt(V));
    return{kind:'tln',stem:`Một người thợ muốn làm một thùng tôn hình lập phương có thể tích bằng ${V} dm³. Tính độ dài cạnh của thùng (đơn vị: dm, làm tròn kết quả đến hàng phần mười).`,ans:a,unit:'dm',
      sol:`Gọi cạnh thùng là a (dm): a³ = ${V} ⇒ a = ${cbrt(V)} ≈ ${dP9(a)} (dm).`,chk:()=>a>0}}
});
TLNP9('t9p-10-poly','VD',[10],r=>{
  const p=r.int(1,4),q=r.nz(-3,3),v=r.int(-6,9),c=[p**3,3*p*p*q,3*p*q*q,q**3];
  return{kind:'tln',stem:`Rút gọn rồi tính giá trị của biểu thức ${cbrt(polyH(c))} tại ${I('x')} = ${sg(v)}.`,ans:p*v+q,unit:'',
    sol:`${polyH(c)} = (${linP9(p,q)})³ nên ${cbrt(polyH(c))} = ${linP9(p,q)}. Tại x = ${sg(v)}: ${p===1?'':p+'·'}${v<0?`(${sg(v)})`:v} ${q<0?'−':'+'} ${Math.abs(q)} = ${sg(p*v+q)}.`,chk:()=>near(Math.cbrt(c[0]*v**3+c[1]*v*v+c[2]*v+c[3]),p*v+q)};
});
NP9('k9p-10-cub','NB',[10],r=>{
  const p=r.int(1,4),q=r.pick([2,3,5,7]),s=r.chance(.5)?1:-1,A=`${p} ${s>0?'+':MINUS} √${q}`;
  return mkTxt(r,{stem:`Rút gọn ${cbrt(`(${A})${sup(3)}`)} ta được`,correct:A,wrongs:[`${p} ${s>0?MINUS:'+'} √${q}`,`${MINUS}${p} ${s>0?MINUS:'+'} √${q}`,`(${A})${sup(2)}`,`${p*p} ${s>0?'+':MINUS} ${q}`],
    sol:`Với mọi số thực A, ${cbrt('A³')} = A. Vậy ${cbrt(`(${A})³`)} = ${A}.`,chk:()=>true});
});
NP9('k9p-10-val','NB',[10],r=>{
  const k=r.int(-4,4),a=r.nz(-6,6),v=r.int(-5,5),b=k**3-a*v;
  return mkNum(r,{stem:`Giá trị của căn thức ${cbrt(linP9(a,b))} tại ${I('x')} = ${sg(v)} là`,correct:k,ok:()=>true,cands:[-k,k*k,k**3,k+2],
    sol:`Tại x = ${sg(v)}: ${sg(a)}·(${sg(v)}) + (${sg(b)}) = ${sg(k**3)}; ${cbrt(sg(k**3))} = ${sg(k)}.`,chk:()=>a*v+b===k**3});
});
DSP9('ds9p-10-prop','TH',[10],r=>{
  const a=r.int(2,6),b=r.int(2,5),n=a**3;
  return mkDS(r,{stem:`Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${cbrt(`${MINUS}${n}`)} = ${MINUS}${a}.`,f:`${cbrt(`${MINUS}${n}`)} không xác định vì ${MINUS}${n} < 0.`,why:`(−${a})³ = −${n}; mọi số thực đều có đúng một căn bậc ba.`},
    {t:`${cbrt(`(${MINUS}${b})${sup(3)}`)} = ${MINUS}${b}.`,f:`${cbrt(`(${MINUS}${b})${sup(3)}`)} = ${b}.`,why:`${cbrt('A³')} = A với mọi A.`},
    {t:`${cbrt(a*b)} < ${cbrt(a*b+1)}.`,f:`${cbrt(a*b)} > ${cbrt(a*b+1)}.`,why:`a < b ⟺ ${cbrt('a')} < ${cbrt('b')}.`},
    {t:`${cbrt(n*b**3)} = ${a*b}.`,f:`${cbrt(n*b**3)} = ${a*b*b}.`,why:`${cbrt(n*b**3)} = ${cbrt(n)}·${cbrt(b**3)} = ${a}·${b} = ${a*b}.`}],chk:()=>true});
});
TLP9('tl9p-10-calc','TH','rad',[10],r=>{
  const A=r.int(2,9),B=r.int(2,9),C=r.pick([0.1,0.2,0.3]),p=r.int(1,3),q=r.nz(-3,3),v=r.int(2,9),c=[p**3,3*p*p*q,3*p*q*q,q**3],T=A-B-C;
  return{kind:'tl',title:'Căn bậc ba và căn thức bậc ba',parts:[
    {pts:.5,html:`Tính ${I('M')} = ${cbrt(A**3)} + ${cbrt(sg(-(B**3)))} ${MINUS} ${cbrt(decP9(C))}.`},
    {pts:.5,html:`Rút gọn biểu thức ${I('N')} = ${cbrt(polyH(c))} rồi tính giá trị của ${I('N')} tại ${I('x')} = ${v}.`}],
    sol:[ptxt([[`${cbrt(A**3)} = ${A}; ${cbrt(sg(-(B**3)))} = −${B}; ${cbrt(decP9(C))} = ${dP9(C)}.`,.25],[`M = ${A} − ${B} − ${dP9(C)} = ${dP9(r1(T))}.`,.25]]),
      ptxt([[`${polyH(c)} = (${linP9(p,q)})³ nên N = ${linP9(p,q)}.`,.25],[`Tại x = ${v}: N = ${sg(p*v+q)}.`,.25]])],chk:()=>near(Math.cbrt(+decP9(C).replace(',','.')),C,1e-6)};
});

/* ===================== Bài 15: Độ dài cung tròn, diện tích hình quạt tròn, hình vành khuyên ===================== */
NP9('k9p-15-arcl','TH',[15],r=>{
  const R=r.int(2,12),n=r.pick([20,30,36,40,45,60,72,90,120,135,150]),l=Q(R*n,180);
  return mkTxt(r,{stem:`Độ dài cung ${n}° của đường tròn bán kính ${R} cm là`,correct:piH(l)+' (cm)',wrongs:[piH(Q(R*R*n,360))+' (cm)',piH(Q(n,180))+' (cm)',piH(Q(R*n,360))+' (cm)',piH(Q(2*R*n,180))+' (cm)',piH(Q(R*n,90))+' (cm)'],
    sol:`l = ${fr('πRn',180)} = ${fr(`π·${R}·${n}`,180)} = ${piH(l)} (cm).`,chk:()=>near(l[0]/l[1],R*n/180)});
});
TLNP9('t9p-15-bike','VD',[15],r=>{
  const D=r.pick([600,650,660,700]),k=r.pick([2.5,2.8,3,3.2,3.3]),n=r.int(5,30),s=r1(n*k*Math.PI*D/1000);
  return{kind:'tln',stem:`Bánh xe của một chiếc xe đạp có đường kính ${D} mm. Khi giò đĩa quay một vòng thì bánh xe quay được ${dP9(k)} vòng. Hỏi xe đạp di chuyển được quãng đường dài bao nhiêu mét sau khi người đi xe đạp ${n} vòng liên tục (làm tròn kết quả đến hàng phần mười)?`,ans:s,unit:'m',
    sol:`Chu vi bánh xe: π·${D} mm = ${dP9(D/1000)}π m. Số vòng bánh xe quay: ${n}·${dP9(k)} = ${dP9(n*k)}. Quãng đường ≈ ${dP9(n*k)}·${dP9(D/1000)}π ≈ ${dP9(s)} (m).`,chk:()=>s>0};
});
TLNP9('t9p-15-dart','VD',[15],r=>{
  const u=r.pick([3,4,5]),R=[1,2,3,4,6].map(k=>k*u),i=r.int(0,2),p=r2((R[i+1]**2-R[i]**2)/R[4]**2);
  return{kind:'tln',stem:`Một tấm bia tạo bởi năm đường tròn đồng tâm có bán kính lần lượt là ${R.join(' cm, ')} cm. Người chơi ném phi tiêu ngẫu nhiên và luôn trúng bia. Tính xác suất ném trúng hình vành khuyên nằm giữa đường tròn bán kính ${R[i]} cm và đường tròn bán kính ${R[i+1]} cm, biết xác suất đó bằng tỉ số giữa diện tích hình vành khuyên và diện tích hình tròn lớn nhất (làm tròn kết quả đến hàng phần trăm).`,ans:p,unit:'',
    sol:`P = ${fr(`π(${R[i+1]}² − ${R[i]}²)`,`π·${R[4]}²`)} = ${fr(R[i+1]**2-R[i]**2,R[4]**2)} ≈ ${dP9(p)}.`,chk:()=>p>0&&p<1};
});
NP9('k9p-15-pizza','VD',[15],r=>{
  for(;;){const d1=r.pick([16,18,20,22,24,26,28,30]),d2=r.pick([16,18,20,22,24,26,28,30]),n1=r.pick([4,6,8]),n2=r.pick([6,8,10,12]);if(d1===d2)continue;
    const s1=d1*d1/(4*n1),s2=d2*d2/(4*n2);if(near(s1,s2)||Math.abs(s1-s2)<1)continue;
    const big=s1>s2?'thứ nhất':'thứ hai';
    return mkTxt(r,{stem:`Có hai chiếc bánh pizza hình tròn. Chiếc thứ nhất có đường kính ${d1} cm được cắt thành ${n1} miếng hình quạt bằng nhau; chiếc thứ hai có đường kính ${d2} cm được cắt thành ${n2} miếng hình quạt bằng nhau. Khẳng định nào sau đây đúng?`,
      correct:`Mỗi miếng của bánh ${big} có diện tích lớn hơn`,wrongs:[`Mỗi miếng của bánh ${s1>s2?'thứ hai':'thứ nhất'} có diện tích lớn hơn`,`Hai miếng bánh có diện tích bằng nhau`,`Không so sánh được vì số miếng khác nhau`],
      sol:`Diện tích mỗi miếng: ${fr(`π·${d1/2}²`,n1)} ≈ ${dP9(r1(Math.PI*s1))} cm² và ${fr(`π·${d2/2}²`,n2)} ≈ ${dP9(r1(Math.PI*s2))} cm². Miếng của bánh ${big} lớn hơn.`,chk:()=>true})}
});

/* ===================== Bài 19: Phương trình bậc hai một ẩn ===================== */
NP9('k9p-19-std','TH',[19],r=>{
  const p=r.int(2,4),q=r.nz(-4,4),s=r.int(-5,5),a=p*p-1,b=2*p*q,c=q*q-s;
  return mkTxt(r,{stem:`Đưa phương trình (${linP9(p,q)})${sup(2)} = ${I('x')}${sup(2)}${s?` ${s<0?MINUS:'+'} ${Math.abs(s)}`:''} về dạng ${I('a')}${I('x')}${sup(2)} + ${I('b')}${I('x')} + ${I('c')} = 0, ta được`,correct:`${xquad(a,b,c)} = 0`,
    wrongs:[`${xquad(p*p,b,c)} = 0`,`${xquad(a,p*q,c)} = 0`,`${xquad(a,b,q*q+s)} = 0`,`${xquad(p*p+1,b,c)} = 0`],
    sol:`(${linP9(p,q)})² = ${xquad(p*p,b,q*q)}. Chuyển vế: ${xquad(p*p,b,q*q)} − x²${s?` ${s<0?'+':'−'} ${Math.abs(s)}`:''} = 0 ⟺ ${xquad(a,b,c)} = 0.`,giai:[`Khai triển vế trái: (${linP9(p,q)})² = ${xquad(p*p,b,q*q)}.`,`Chuyển vế phải sang trái, nhớ đổi dấu: ${xquad(p*p,b,q*q)} − x²${s?` ${s<0?'+':'−'} ${Math.abs(s)}`:''} = 0.`,`Thu gọn: ${xquad(a,b,c)} = 0.`],chk:()=>[0,1,-2].every(x=>(p*x+q)**2-x*x-s===a*x*x+b*x+c)});
});
TLNP9('t9p-19-throw','TH',[19],r=>{
  const k=r.int(2,6),v=r1(9.8*k/2);
  return{kind:'tln',stem:`Độ cao ${I('h')} (mét) so với mặt đất của một vật được phóng thẳng đứng lên trên từ mặt đất với vận tốc ban đầu ${dP9(v)} m/s cho bởi công thức ${I('h')} = ${dP9(v)}${I('t')} ${MINUS} 4,9${I('t')}${sup(2)}, trong đó ${I('t')} (giây) là thời gian kể từ khi phóng. Hỏi sau bao nhiêu giây kể từ khi phóng, vật rơi trở lại mặt đất?`,ans:k,unit:'giây',
    sol:`h = 0 ⟺ t(${dP9(v)} − 4,9t) = 0 ⟺ t = 0 (lúc phóng) hoặc t = ${dP9(v)} : 4,9 = ${k}. Vậy sau ${k} giây vật rơi trở lại mặt đất.`,giai:[`Vật ở mặt đất khi h = 0, tức là ${dP9(v)}t − 4,9t² = 0.`,`Phương trình không có hệ số tự do nên đặt nhân tử chung: t(${dP9(v)} − 4,9t) = 0.`,`t = 0 hoặc t = ${dP9(v)} : 4,9 = ${k}.`,`t = 0 là lúc phóng nên loại. Vật rơi trở lại mặt đất sau ${k} giây.`],chk:()=>near(v-4.9*k,0)};
});
TLNP9('t9p-19-garden','TH',[19],r=>{
  const w=r.int(8,25),d=r.int(2,9),L=w+d,S=w*L;
  return{kind:'tln',stem:`Một mảnh vườn hình chữ nhật có chiều rộng nhỏ hơn chiều dài ${d} m và có diện tích bằng ${S} m². Tính chiều dài của mảnh vườn (đơn vị: m).`,ans:L,unit:'m',
    sol:`Gọi chiều dài là x (m), x > ${d}: x(x − ${d}) = ${S} ⟺ ${xquad(1,-d,-S)} = 0 ⟺ x = ${L} (nhận) hoặc x = ${-w} (loại).`,giai:[`Gọi chiều dài là x (m), điều kiện x > ${d}. Chiều rộng là x − ${d} (m).`,`Diện tích bằng ${S} m² nên x(x − ${d}) = ${S}, tức là ${xquad(1,-d,-S)} = 0.`,`Δ = ${d}² + 4·${S} = ${d*d+4*S}, √Δ = ${2*w+d}. Hai nghiệm là x = ${L} và x = −${w}.`,`Vì x > ${d} nên nhận x = ${L}. Chiều dài mảnh vườn là ${L} m.`],chk:()=>L*(L-d)===S};
});
TLNP9('t9p-19-box','VD',[19],r=>{
  const c=r.int(2,8),m=r.int(3,12),V=c*m*m,x=m+2*c;
  return{kind:'tln',stem:`Từ một tấm tôn hình vuông, người ta cắt bỏ bốn hình vuông có cạnh ${c} cm ở bốn góc, sau đó gập thành một chiếc thùng dạng hình hộp chữ nhật không nắp có thể tích ${V} cm³. Tính độ dài cạnh của tấm tôn ban đầu (đơn vị: cm).`,ans:x,unit:'cm',
    sol:`Gọi cạnh tấm tôn là x (cm), x > ${2*c}. Đáy thùng là hình vuông cạnh x − ${2*c}, chiều cao ${c}: ${c}(x − ${2*c})² = ${V} ⟺ (x − ${2*c})² = ${m*m} ⟺ x − ${2*c} = ${m} (vì x − ${2*c} > 0) ⟺ x = ${x}.`,giai:[`Gọi cạnh tấm tôn là x (cm), điều kiện x > ${2*c} vì đã cắt mỗi bên ${c} cm.`,`Đáy thùng là hình vuông cạnh x − ${2*c}, chiều cao ${c} nên thể tích là ${c}(x − ${2*c})² = ${V}.`,`(x − ${2*c})² = ${V} : ${c} = ${m*m}, suy ra x − ${2*c} = ${m} hoặc x − ${2*c} = −${m}.`,`Cạnh đáy phải dương nên x − ${2*c} = ${m}, x = ${x}. Cạnh tấm tôn là ${x} cm.`],chk:()=>c*(x-2*c)**2===V};
});
NP9('k9p-19-pho','VD',[19],r=>{
  for(;;){const k=r.int(2,5),x1=r.int(20,35),x2=r.int(36,60),A=k*(x1+x2),R=k*x1*x2,lo=Math.ceil((x1+x2)/2/5)*5,hi=lo+20;
    const ok=[x1,x2].filter(x=>x>=lo&&x<=hi);if(ok.length!==1)continue;const ans=ok[0];
    return mkNum(r,{stem:`Doanh thu (nghìn đồng) trong một ngày của một cửa hàng bán phở được mô hình hoá bởi ${I('f')}(${I('x')}) = ${I('x')}(${A} ${MINUS} ${k}${I('x')}) với ${lo} ≤ ${I('x')} ≤ ${hi}, trong đó ${I('x')} (nghìn đồng) là giá bán một bát phở. Để doanh thu trong ngày đạt ${fth10(R)} nghìn đồng thì giá bán mỗi bát phở là`,correct:ans,cands:[x1+x2-ans,ans+5,ans-5,Math.round(A/k/2)],ok:x=>x>0,f:v=>`${v} nghìn đồng`,
      sol:`x(${A} − ${k}x) = ${R} ⟺ ${k}x² − ${A}x + ${R} = 0 ⟺ x² − ${x1+x2}x + ${x1*x2} = 0 ⟺ x = ${x1} hoặc x = ${x2}. Chỉ x = ${ans} thoả mãn ${lo} ≤ x ≤ ${hi}.`,giai:[`Doanh thu đạt ${fth10(R)} nghìn đồng nên x(${A} − ${k}x) = ${fth10(R)}.`,`Chuyển vế rồi chia cả hai vế cho ${k}: x² − ${x1+x2}x + ${fth10(x1*x2)} = 0.`,`Δ = ${x1+x2}² − 4·${fth10(x1*x2)} = ${(x2-x1)**2}, √Δ = ${x2-x1}. Hai nghiệm là x = ${x1} và x = ${x2}.`,`Đối chiếu điều kiện ${lo} ≤ x ≤ ${hi}: chỉ nhận x = ${ans}. Giá bán mỗi bát phở là ${ans} nghìn đồng.`],chk:()=>ans*(A-k*ans)===R})}
});

/* ===================== Bài 22: Bảng tần số và biểu đồ tần số ===================== */
const LVP9=['Tốt','Khá','Trung bình','Kém'];
const catDataP9=r=>{for(;;){const ns=[r.int(5,14),r.int(4,12),r.int(2,8),r.int(1,4)],mx=Math.max(...ns);if(ns.filter(v=>v===mx).length>1)continue;
  const xs=r.shuffle(ns.flatMap((n,i)=>Array(n).fill(LVP9[i])));return{ns,xs,N:sumP9(ns),im:ns.indexOf(mx)}}};
NP9('k9p-22-cat','TH',[22],r=>{
  const {ns,xs,im}=catDataP9(r);
  return mkTxt(r,{stem:`Một nhóm học sinh khảo sát ý kiến về ý thức giữ gìn vệ sinh công cộng của các bạn trong trường với các mức Tốt, Khá, Trung bình, Kém và thu được kết quả như sau:<br>${xs.join(', ')}.<br>Mức đánh giá chiếm ưu thế nhất là`,correct:LVP9[im],wrongs:LVP9.filter((_,i)=>i!==im),
    sol:`Bảng tần số: ${LVP9.map((l,i)=>`${l}: ${ns[i]}`).join('; ')}. Mức “${LVP9[im]}” có tần số lớn nhất.`,chk:()=>true});
});
TLNP9('t9p-22-catn','NB',[22],r=>{
  const {ns,xs}=catDataP9(r),i=r.int(0,3);
  return{kind:'tln',stem:`Kết quả đánh giá mức độ hài lòng về chất lượng phục vụ của căng tin trường được ghi lại như sau:<br>${xs.join(', ')}.<br>Tìm tần số của mức “${LVP9[i]}”.`,ans:ns[i],unit:'',
    sol:`Đếm số lần “${LVP9[i]}” xuất hiện: ${ns[i]} lần.`,chk:()=>xs.filter(x=>x===LVP9[i]).length===ns[i]};
});
NP9('k9p-22-pict','NB',[22],r=>{
  const names=r.pick([['Võ thuật','Tiếng Anh','Nghệ thuật'],['Bóng đá','Cờ vua','Âm nhạc'],['Đọc sách','Bơi lội','Mĩ thuật']]),u=r.pick([1,2,5]),cs=names.map(()=>r.int(2,8)),i=r.int(0,2),v=cs[i]*u;
  const tab=tableHTML(['Câu lạc bộ','Số học sinh đăng kí'],names.map((n,k)=>[n,'☺'.repeat(cs[k])]));
  return mkNum(r,{stem:`Biểu đồ tranh sau biểu diễn số học sinh đăng kí tham gia các câu lạc bộ (mỗi ☺ biểu diễn ${u} học sinh):<div class="figure">${tab}</div>Số học sinh đăng kí câu lạc bộ ${names[i]} là`,correct:v,cands:[cs[i],v+u,v-u,sumP9(cs)*u],ok:x=>x>0,
    sol:`Câu lạc bộ ${names[i]} có ${cs[i]} biểu tượng, mỗi biểu tượng ứng với ${u} học sinh: ${cs[i]}·${u} = ${v}.`,chk:()=>true});
});
TLNP9('t9p-22-miss','TH',[22],r=>{
  const C=r.pick(CTX9S),N=r.int(25,45),ns=nsOf(r,C.xs.length,N),i=r.int(0,C.xs.length-1);
  const shown=ns.map((n,k)=>k===i?I('m'):n);
  return{kind:'tln',stem:`Bảng tần số sau cho biết ${C.what} của ${N} ${C.who}:<div class="figure">${tableHTML([C.lx,...C.xs.map(fmt)],[['Tần số',...shown]])}</div>Tìm ${I('m')}.`,ans:ns[i],unit:'',
    sol:`Tổng các tần số bằng cỡ mẫu: m = ${N} − (${ns.filter((_,k)=>k!==i).join(' + ')}) = ${ns[i]}.`,chk:()=>sumP9(ns)===N};
});
DSP9('ds9p-22-car','TH',[22],r=>{
  for(;;){const cats=['4 chỗ','7 chỗ','9 chỗ','16 chỗ trở lên'],ns=[r.int(6,16),r.int(3,12),r.int(1,8),r.int(2,9)],N=sumP9(ns),mx=Math.max(...ns),im=ns.indexOf(mx),mn=Math.min(...ns);
    if(ns.filter(v=>v===mx).length>1||ns.filter(v=>v===mn).length>1||ns[0]<=ns[2])continue;const j=r.int(1,3),Nb=N+r.nz(-3,3);
    return mkDS(r,{stem:`Người ta thống kê các loại ô tô chạy qua một trạm thu phí trong 1 giờ và vẽ được biểu đồ tần số sau:<div class="figure">${barSVG(cats,ns)}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Có tất cả ${N} ô tô chạy qua trạm trong 1 giờ đó.`,f:`Có tất cả ${Nb} ô tô chạy qua trạm trong 1 giờ đó.`,why:`N = ${ns.join(' + ')} = ${N}.`},
      {t:`Loại xe ${cats[im]} đi qua trạm nhiều nhất.`,f:`Loại xe ${cats[(im+1)%4]} đi qua trạm nhiều nhất.`,why:`Cột cao nhất ứng với xe ${cats[im]} (${mx} xe).`},
      {t:`Tần số của loại xe ${cats[j]} là ${ns[j]}.`,f:`Tần số của loại xe ${cats[j]} là ${ns[j]+1}.`,why:`Đọc chiều cao cột ${cats[j]}: ${ns[j]}.`},
      {t:`Số xe 4 chỗ nhiều hơn số xe 9 chỗ là ${ns[0]-ns[2]} xe.`,f:`Số xe 4 chỗ nhiều hơn số xe 9 chỗ là ${ns[0]-ns[2]+2} xe.`,why:`${ns[0]} − ${ns[2]} = ${ns[0]-ns[2]}.`}],chk:()=>ns[0]>ns[2]})}
});
TLP9('tl9p-22-cat','TH','stat',[22],r=>{
  const {ns,xs,N,im}=catDataP9(r);
  return{kind:'tl',title:'Lập bảng tần số',parts:[
    {pts:.5,html:`Kết quả khảo sát ý thức giữ gìn vệ sinh công cộng của ${N} học sinh với các mức Tốt, Khá, Trung bình, Kém như sau:<br>${xs.join(', ')}.<br>Lập bảng tần số cho dãy dữ liệu trên.`},
    {pts:.5,html:`Từ bảng tần số, cho biết mức đánh giá nào chiếm ưu thế nhất và tính tỉ lệ phần trăm số học sinh được đánh giá ở mức đó (làm tròn đến hàng phần mười).`}],
    sol:[ptxt([[tableHTML(['Mức đánh giá',...LVP9],[['Tần số',...ns]]),.5]]),ptxt([[`Mức “${LVP9[im]}” có tần số lớn nhất (${ns[im]}) nên chiếm ưu thế nhất.`,.25],[`Tỉ lệ: ${fr(ns[im],N)}·100% ≈ ${dP9(r1(ns[im]*100/N))}%.`,.25]])],chk:()=>sumP9(ns)===xs.length};
});

/* ===================== Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối ===================== */
TLNP9('t9p-23-shirt','NB',[23],r=>{
  const N=r.pick([20,25,40,50]),a=r.int(3,N/2),b=r.int(2,N-a-2),c=N-a-b,sz=['M','S','L'],i=r.int(0,2),n=[a,b,c][i],v=n*100/N;
  return{kind:'tln',stem:`Lớp 9A có ${N} học sinh, trong đó ${a} bạn mặc áo cỡ M, ${b} bạn mặc áo cỡ S, ${c} bạn mặc áo cỡ L. Tính tần số tương đối (theo %) của cỡ áo ${sz[i]}.`,ans:v,unit:'%',
    sol:`f = ${fr(n,N)}·100% = ${dP9(v)}%.`,chk:()=>isInt(v*100)&&c>0};
});
NP9('k9p-23-spin','TH',[23],r=>{
  const n=r.pick([100,150,200,250]),col=['Xanh','Đỏ','Tím','Vàng'];
  for(;;){const ps=pctSet(r),ns=ps.map(p=>p*n/100);if(!ns.every(isInt))continue;const i=r.int(0,3),p=ps[i]/100;
    return mkNum(r,{stem:`Quay ${n} lần một tấm bìa hình tròn được chia thành bốn hình quạt với các màu xanh, đỏ, tím, vàng và ghi lại màu mà mũi tên chỉ vào:<div class="figure">${tableHTML(['Màu',...col],[['Số lần',...ns]])}</div>Ước lượng xác suất mũi tên chỉ vào hình quạt màu ${col[i].toLowerCase()} là`,correct:p,cands:[1-p,ps[(i+1)%4]/100,p/2],ok:x=>x>0&&x<1,step:0.05,f:v=>dP9(r2(v)),
      sol:`Xác suất được ước lượng bằng tần số tương đối: ${fr(ns[i],n)} = ${dP9(p)}.`,chk:()=>near(ns[i]/n,p)})}
});
TLNP9('t9p-23-labor','VD',[23],r=>{
  const a=r.int(100,180)/10,b=r.int(140,200)/10,c=r.int(170,230)/10,N=r1(a+b+c),v=r1((b+c)*100/N);
  return{kind:'tln',stem:`Trong số ${dP9(N)} triệu lao động của một quốc gia có ${dP9(a)} triệu người làm việc trong lĩnh vực nông nghiệp, lâm nghiệp và thuỷ sản; ${dP9(b)} triệu người trong lĩnh vực công nghiệp và xây dựng; ${dP9(c)} triệu người trong lĩnh vực dịch vụ. Tính tỉ lệ (%) lao động không làm việc trong lĩnh vực nông nghiệp, lâm nghiệp và thuỷ sản (làm tròn kết quả đến hàng phần mười).`,ans:v,unit:'%',
    sol:`Tỉ lệ cần tìm: ${fr(`${dP9(b)} + ${dP9(c)}`,dP9(N))}·100% ≈ ${dP9(v)}% (hoặc 100% trừ tỉ lệ lao động nông, lâm nghiệp và thuỷ sản).`,chk:()=>near(a+b+c,N,1e-6)};
});
DSP9('ds9p-23-pie','TH',[23],r=>{
  const set=r.pick(CAT_SETS),ps=pctSet(r),N=r.pick([40,60,80,120,200]),i=r.int(0,3),j=(i+1)%4;
  return mkDS(r,{stem:`Bảng tần số tương đối sau cho biết kết quả khảo sát ${set.what} của ${N} học sinh:<div class="figure">${tableHTML(['Lựa chọn',...set.names],[['Tần số tương đối',...ps.map(p=>p+'%')]])}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Có ${N*ps[i]/100} học sinh chọn “${set.names[i]}”.`,f:`Có ${ps[i]} học sinh chọn “${set.names[i]}”.`,why:`${N}·${ps[i]}% = ${N*ps[i]/100}.`},
    {t:`Trên biểu đồ hình quạt tròn, hình quạt ứng với “${set.names[j]}” có góc ở tâm bằng ${ps[j]*3.6}°.`,f:`Trên biểu đồ hình quạt tròn, hình quạt ứng với “${set.names[j]}” có góc ở tâm bằng ${ps[j]*1.8}°.`,why:`${ps[j]}%·360° = ${dP9(ps[j]*3.6)}°.`},
    {t:`Tổng các tần số tương đối bằng 100%.`,f:`Tổng các tần số tương đối bằng ${N}%.`,why:`${ps.join('% + ')}% = 100%.`},
    {t:`Ước lượng xác suất một học sinh được chọn ngẫu nhiên chọn “${set.names[i]}” là ${dP9(ps[i]/100)}.`,f:`Ước lượng xác suất một học sinh được chọn ngẫu nhiên chọn “${set.names[i]}” là ${dP9(1-ps[i]/100)}.`,why:`Xác suất được ước lượng bằng tần số tương đối ${ps[i]}%.`}],chk:()=>sumP9(ps)===100&&isInt(N*ps[i]/100)});
});
TLNP9('t9p-23-vote','NB',[23],r=>{
  const ps=pctSet(r),N=r.pick([200,300,400,500]),cls=['9A','9B','9C','9D'],i=r.int(0,3);
  return{kind:'tln',stem:`Tỉ lệ bình chọn tiết mục văn nghệ của các lớp tham gia hội diễn như sau:<div class="figure">${tableHTML(['Lớp',...cls],[['Tỉ lệ bình chọn',...ps.map(p=>p+'%')]])}</div>Biết có ${N} học sinh tham gia bình chọn, mỗi học sinh chọn đúng một tiết mục. Tính số học sinh bình chọn cho tiết mục của lớp ${cls[i]}.`,ans:N*ps[i]/100,unit:'học sinh',
    sol:`${N}·${ps[i]}% = ${N*ps[i]/100} (học sinh).`,chk:()=>isInt(N*ps[i]/100)};
});
NP9('k9p-23-rain','TH',[23],r=>{
  const n=r.pick([20,25,30,40,50]);
  for(;;){const a=r.int(3,n-4),b=r.int(2,n-a-2),c=n-a-b;if(c<1)continue;const p=(b+c)/n;if(!isInt(p*100))continue;
    return mkNum(r,{stem:`Theo dõi thời tiết tại một điểm du lịch trong ${n} ngày, người ta thu được bảng sau:<div class="figure">${tableHTML(['Thời tiết','Không mưa','Mưa nhỏ','Mưa to'],[['Số ngày',a,b,c]])}</div>Ước lượng xác suất để một ngày có mưa ở điểm du lịch này là`,correct:r2(p),cands:[a/n,b/n,c/n,1-c/n].map(r2),ok:x=>x>0&&x<1,step:1/n,f:v=>dP9(r2(v)),
      sol:`Số ngày có mưa: ${b} + ${c} = ${b+c}; xác suất ≈ ${fr(b+c,n)} ≈ ${dP9(r2(p))}.`,chk:()=>isInt(p*100)})}
});

/* ===================== Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ ===================== */
const NETP9={what:'thời gian dùng Internet trong ngày (giờ) của học sinh lớp 9',gs:['[0; 0,5)','[0,5; 1,0)','[1,0; 1,5)','[1,5; 2,0)','[2,0; 2,5)'],cut:[0,0.5,1,1.5,2,2.5]};
const pct5P9=r=>{for(;;){const a=[...Array(4)].map(()=>r.int(8,30)),s=sumP9(a);if(s>=70&&s<=92&&new Set([...a,100-s]).size===5)return[...a,100-s]}};
TLNP9('t9p-24-count','TH',[24],r=>{
  const ps=pct5P9(r),N=r.pick([200,400,500,1000,2000]),i=r.int(0,4);
  return{kind:'tln',stem:`Kết quả điều tra về ${NETP9.what} tại một thành phố như sau:<div class="figure">${tableHTML(['Thời gian (giờ)',...NETP9.gs],[['Tỉ lệ',...ps.map(p=>p+'%')]])}</div>Biết có tổng cộng ${N} phiếu trả lời hợp lệ. Tính tần số của nhóm ${NETP9.gs[i]}.`,ans:N*ps[i]/100,unit:'',
    sol:`Tần số = ${N}·${ps[i]}% = ${N*ps[i]/100}.`,chk:()=>isInt(N*ps[i]/100)};
});
NP9('k9p-24-hist','TH',[24],r=>{
  const ps=pct5P9(r),k=r.int(1,4),v=sumP9(ps.slice(k)),lo=NETP9.cut[k];
  return mkNum(r,{stem:`Biểu đồ tần số tương đối ghép nhóm (%) dưới đây biểu diễn ${NETP9.what}.<div class="figure">${barSVG(NETP9.gs,ps)}</div>Tỉ lệ học sinh dùng Internet từ ${dP9(lo)} giờ trở lên mỗi ngày là`,correct:v,cands:[100-v,v-ps[k],v+ps[k-1],ps[k]],ok:x=>x>0&&x<100,f:v=>v+'%',
    sol:`Cộng tần số tương đối của các nhóm từ ${dP9(lo)} giờ trở lên: ${ps.slice(k).join('% + ')}% = ${v}%.`,chk:()=>true});
});
DSP9('ds9p-24-palm','TH',[24],r=>{
  const lo=r.pick([20,30,40]),w=r.pick([4,5]),gs=[0,1,2,3].map(i=>`[${lo+w*i}; ${lo+w*(i+1)})`);
  for(;;){const ps=pctSet(r),mx=Math.max(...ps),im=ps.indexOf(mx),N=r.pick([40,60,80,200]);if(!ps.every(p=>isInt(N*p/100)))continue;
    return mkDS(r,{stem:`Bảng tần số tương đối ghép nhóm sau cho biết chiều cao của ${N} cây chà là giống 3 tháng tuổi:<div class="figure">${tableHTML(['Chiều cao (cm)',...gs],[['Tần số tương đối',...ps.map(p=>p+'%')]])}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Độ dài mỗi nhóm bằng ${w} cm.`,f:`Độ dài mỗi nhóm bằng ${w+1} cm.`,why:`${lo+w} − ${lo} = ${w}.`},
      {t:`Nhóm ${gs[im]} có tần số tương đối lớn nhất.`,f:`Nhóm ${gs[(im+1)%4]} có tần số tương đối lớn nhất.`,why:`Tần số tương đối lớn nhất là ${mx}%.`},
      {t:`Tỉ lệ cây có chiều cao từ ${lo+2*w} cm trở lên là ${ps[2]+ps[3]}%.`,f:`Tỉ lệ cây có chiều cao từ ${lo+2*w} cm trở lên là ${ps[3]}%.`,why:`${ps[2]}% + ${ps[3]}% = ${ps[2]+ps[3]}%.`},
      {t:`Số cây thuộc nhóm ${gs[1]} là ${N*ps[1]/100}.`,f:`Số cây thuộc nhóm ${gs[1]} là ${ps[1]}.`,why:`${N}·${ps[1]}% = ${N*ps[1]/100}.`}],chk:()=>ps.filter(p=>p===mx).length===1})}
});
TLNP9('t9p-24-under','TH',[24],r=>{
  const g=r.pick(GRP9),N=r.pick([20,25,40,50]),{ns}=grp9Data(r,g,N),k=r.int(1,g.k-1),v=sumP9(ns.slice(0,k))*100/N;
  return{kind:'tln',stem:`Bảng tần số ghép nhóm về ${g.what}:<div class="figure">${grpTab(g,ns)}</div>Tính tỉ lệ phần trăm số giá trị nhỏ hơn ${g.lo+g.w*k} ${g.unit}.`,ans:v,unit:'%',
    sol:`Số giá trị nhỏ hơn ${g.lo+g.w*k}: ${ns.slice(0,k).join(' + ')} = ${sumP9(ns.slice(0,k))}; tỉ lệ ${fr(sumP9(ns.slice(0,k)),N)}·100% = ${dP9(v)}%.`,chk:()=>isInt(v*100)};
});
TLP9('tl9p-24-net','VD','stat',[24],r=>{
  const ps=pct5P9(r),N=r.pick([400,500,1000,2000]),ns=ps.map(p=>N*p/100),v=ps[3]+ps[4];
  return{kind:'tl',title:'Bảng tần số và tần số tương đối ghép nhóm',parts:[
    {pts:.5,html:`Kết quả điều tra về ${NETP9.what} như sau:<div class="figure">${tableHTML(['Thời gian (giờ)',...NETP9.gs],[['Tỉ lệ',...ps.map(p=>p+'%')]])}</div>Biết có tổng cộng ${N} phiếu trả lời. Lập bảng tần số ghép nhóm cho kết quả trên.`},
    {pts:.5,html:`Nhóm nào có nhiều học sinh nhất? Tính tỉ lệ và số học sinh dùng Internet từ 1,5 giờ trở lên mỗi ngày.`}],
    sol:[ptxt([[`Tần số mỗi nhóm = ${N} × tỉ lệ:`,0],[tableHTML(['Thời gian (giờ)',...NETP9.gs],[['Tần số',...ns]]),.5]]),
      ptxt([[`Nhóm ${NETP9.gs[ps.indexOf(Math.max(...ps))]} có nhiều học sinh nhất (${Math.max(...ns)} học sinh).`,.25],[`Từ 1,5 giờ trở lên: ${ps[3]}% + ${ps[4]}% = ${v}%, tức ${ns[3]+ns[4]} học sinh.`,.25]])],chk:()=>ns.every(isInt)};
});

/* ===================== Bài 30: Đa giác đều ===================== */
const NGP9={3:'tam giác đều',4:'hình vuông',5:'ngũ giác đều',6:'lục giác đều',8:'bát giác đều',9:'cửu giác đều',10:'thập giác đều',12:'thập nhị giác đều'};
TLNP9('t9p-30-nrot','TH',[30],r=>{
  const n=r.pick([3,4,5,6,8,9,10,12]);
  return{kind:'tln',stem:`Có bao nhiêu phép quay thuận chiều tâm ${I('O')} với góc quay α (0° < α ≤ 360°) giữ nguyên ${NGP9[n]} nội tiếp đường tròn tâm ${I('O')}?`,ans:n,unit:'',
    sol:`Các phép quay giữ nguyên ${NGP9[n]} là phép quay thuận chiều α° với α = ${fr(360,n)}·k = ${360/n}°·k, k = 1, 2, ..., ${n}. Có ${n} phép quay.`,chk:()=>true};
});
TLNP9('t9p-30-wheel','TH',[30],r=>{
  const n=r.pick([6,8,10,12,16,18,20,24]),k=r.int(1,n-1),a=k*360/n;
  return{kind:'tln',stem:`Một vòng quay mặt trời có ${n} cabin được gắn đều trên một đường tròn. Cabin ${I('A')} đang ở vị trí cách vị trí cao nhất ${k} cabin theo chiều ngược chiều kim đồng hồ. Hỏi vòng quay phải quay thuận chiều kim đồng hồ quanh tâm một góc nhỏ nhất bằng bao nhiêu độ để cabin ${I('A')} đến vị trí cao nhất?`,ans:a,unit:'°',
    sol:`Hai cabin liền kề tạo với tâm góc 360° : ${n} = ${dP9(360/n)}°. Cần quay ${k}·${dP9(360/n)}° = ${dP9(a)}°.`,chk:()=>a<360};
});
NP9('k9p-30-insc','TH',[30],r=>{
  const n=r.pick([3,4,6]),R=r.int(2,9),cor=n===3?kr(R,3):n===4?kr(R,2):sg(R);
  const W=[kr(R,3),kr(R,2),sg(R),kr(2*R,3),sg(2*R),fr(kr(R,3),2)].filter(x=>x!==cor);
  return mkTxt(r,{stem:`Cho ${NGP9[n]} nội tiếp đường tròn (${I('O')}; ${R} cm). Độ dài mỗi cạnh của ${NGP9[n]} là`,correct:cor+' cm',wrongs:r.shuffle(W).map(x=>x+' cm'),
    sol:n===3?`Tâm O là trọng tâm nên R = ${fr(2,3)} đường cao = ${fr(2,3)}·${fr(`a${rt(3)}`,2)} ⇒ a = R√3 = ${kr(R,3)} cm.`:n===4?`Đường chéo hình vuông là đường kính: a√2 = ${2*R} ⇒ a = ${kr(R,2)} cm.`:`Mỗi tam giác OAB đều nên cạnh bằng R = ${R} cm.`,chk:()=>true});
});
TLNP9('t9p-30-sides','TH',[30],r=>{
  const n=r.pick([5,6,8,9,10,12,15,18,20,24,30,36]),a=180-360/n;
  return{kind:'tln',stem:`Một đa giác đều có mỗi góc bằng ${dP9(a)}°. Đa giác đó có bao nhiêu cạnh?`,ans:n,unit:'',
    sol:`Mỗi góc của n-giác đều bằng ${fr('(n − 2)·180°','n')} = ${dP9(a)}° ⟺ 360° : n = ${dP9(180-a)}° ⟺ n = ${n}.`,chk:()=>near((n-2)*180/n,a)};
});
DSP9('ds9p-30-penta','TH',[30],r=>{
  return mkDS(r,{stem:`Cho ngũ giác đều ${I('ABCDE')} nội tiếp đường tròn tâm ${I('O')}. Gọi ${I('M')}, ${I('N')}, ${I('P')}, ${I('Q')}, ${I('K')} lần lượt là trung điểm của ${I('AB')}, ${I('BC')}, ${I('CD')}, ${I('DE')}, ${I('EA')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Mỗi góc của ngũ giác ${I('ABCDE')} bằng 108°.`,f:`Mỗi góc của ngũ giác ${I('ABCDE')} bằng 120°.`,why:`(5 − 2)·180° : 5 = 108°.`},
    {t:`Số đo góc ${I('AOB')} bằng 72°.`,f:`Số đo góc ${I('AOB')} bằng 60°.`,why:`360° : 5 = 72°.`},
    {t:`${I('MNPQK')} là ngũ giác đều.`,f:`${I('MNPQK')} không phải là ngũ giác đều vì các cạnh của nó không bằng nhau.`,why:`Các tam giác MBN, NCP, … bằng nhau (c.g.c) nên MN = NP = … và các góc của MNPQK bằng nhau.`},
    {t:`Phép quay thuận chiều 144° tâm ${I('O')} giữ nguyên ngũ giác ${I('ABCDE')}.`,f:`Phép quay thuận chiều 90° tâm ${I('O')} giữ nguyên ngũ giác ${I('ABCDE')}.`,why:`Góc quay phải là bội của 72°; 144° = 2·72°, còn 90° không phải.`}],chk:()=>true});
});
TLP9('tl9p-30-rhomb','VD','geo',[30],r=>{
  const a=2*r.int(1,6),S=Math.round(3*a*a*Math.sqrt(3)/8*10)/10;
  return{kind:'tl',title:'Hình thoi và lục giác đều',parts:[
    {pts:.5,html:`Cho hình thoi ${I('ABCD')} cạnh ${a} cm có góc ${I('A')} bằng 60°. Gọi ${I('M')}, ${I('N')}, ${I('P')}, ${I('Q')} lần lượt là trung điểm của ${I('AB')}, ${I('BC')}, ${I('CD')}, ${I('DA')}. Chứng minh tam giác ${I('ABD')} đều và các đoạn ${I('MB')}, ${I('BN')}, ${I('NP')}, ${I('PD')}, ${I('DQ')}, ${I('QM')} cùng bằng ${a/2} cm.`},
    {pts:.5,html:`Chứng minh ${I('MBNPDQ')} là lục giác đều và tính diện tích của nó (làm tròn đến hàng phần mười).`}],
    sol:[ptxt([[`AB = AD và góc A = 60° nên tam giác ABD đều, BD = ${a}; tương tự tam giác CBD đều.`,.25],[`MB = BN = PD = DQ = ${fr(a,2)} = ${a/2}; MQ, NP là đường trung bình của các tam giác ABD, CBD nên MQ = NP = ${fr('BD',2)} = ${a/2} (cm).`,.25]]),
      ptxt([[`Góc ABC = góc ADC = 120°; MQ ∥ BD nên góc AMQ = góc ABD = 60°, suy ra góc QMB = 120°, tương tự các góc còn lại bằng 120°. Lục giác có các cạnh bằng nhau và các góc bằng nhau nên là lục giác đều.`,.25],[`S = 6·${fr(`${a/2}²${rt(3)}`,4)} = ${(q=>q[1]===1?kr(q[0],3):fr(kr(q[0],3),q[1]))(Q(3*a*a,8))} ≈ ${dP9(S)} (cm²).`,.25]])],chk:()=>S>0};
});
TLNP9('t9p-30-rad','TH',[30],r=>{
  const n=r.pick([3,4,6]),k=r.int(2,9),a=n===3?k*3:n===4?k*2:k,R=n===3?r1(a/Math.sqrt(3)):n===4?r1(a/Math.sqrt(2)):a;
  return{kind:'tln',stem:`Tính bán kính đường tròn ngoại tiếp ${NGP9[n]} cạnh ${a} cm (đơn vị: cm${n===6?'':', làm tròn kết quả đến hàng phần mười'}).`,ans:R,unit:'cm',
    sol:n===3?`R = ${fr(`a${rt(3)}`,3)} = ${fr(`${a}${rt(3)}`,3)} = ${kr(a/3,3)} ≈ ${dP9(R)} (cm).`:n===4?`R bằng nửa đường chéo: R = ${fr(`a${rt(2)}`,2)} = ${fr(`${a}${rt(2)}`,2)} ≈ ${dP9(R)} (cm).`:`Lục giác đều gồm 6 tam giác đều cạnh ${a} nên R = ${a} cm.`,chk:()=>R>0};
});
