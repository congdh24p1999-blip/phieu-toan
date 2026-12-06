/* ================================================================
   LỚP 8 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   cho các bài có tỉ lệ lặp dạng trên 15% (đợt 12/2026), học kì II:
   Bài 24, 26, 27, 29, 30, 32, 33, 37. Ghép sau core8m.js.
   ================================================================ */
/* phân thức một hạng tử (p/q)·xᵉˣ·yᵉʸ, số mũ âm nằm ở mẫu; tự rút gọn */
const mq8=(p,q,ex,ey)=>{const g=gcd(Math.abs(p),Math.abs(q));p/=g;q/=g;if(q<0){p=-p;q=-q}
  const nx=Math.max(ex,0),ny=Math.max(ey,0),dx=Math.max(-ex,0),dy=Math.max(-ey,0);
  if(q===1&&!dx&&!dy)return mo8(p,nx,ny);return (p<0?MINUS:'')+fr(mo8(Math.abs(p),nx,ny),mo8(q,dx,dy))};
const lx8=(a,b)=>ph(lin(a,b));/* ax + b */
const frl8=(n,d)=>fr(n,d);
const rq8=(p,q)=>{const g=gcd(Math.abs(p),Math.abs(q));return q/g===1?sg(p/g):(p<0?MINUS:'')+fr(Math.abs(p)/g,q/g)};/* số hữu tỉ p/q */

/* ===================== Bài 24: Phép nhân và phép chia phân thức ===================== */
const mp8=r=>{for(;;){const a=r.nz(-6,6),b=r.int(2,6),c=r.int(1,6),d=r.int(2,6),m=r.int(1,3),n=r.int(1,3),p=r.int(1,3),q=r.int(1,3);
  if(gcd(Math.abs(a),b)!==1||gcd(c,d)!==1)continue;return{a,b,c,d,m,n,p,q,A:mq8(a,b,m,-n),B:mq8(c,d,-q,p)}}};
N8x('m8n-24-mul',6,'NB',[24],r=>{
  const {a,b,c,d,m,n,p,q,A,B}=mp8(r),ok=mq8(a*c,b*d,m-q,p-n);
  return mkTxt(r,{stem:`Kết quả của phép nhân ${A} · ${B} là`,correct:ok,wrongs:[mq8(a*d,b*c,m+q,-n-p),mq8(-a*c,b*d,m-q,p-n),mq8(a*c,b*d,m+q,p+n),mq8(a+c,b+d,m-q,p-n),mq8(a*c,b*d,m-q,n-p)],
    sol:`Nhân các tử với nhau, các mẫu với nhau rồi rút gọn: ${fr(`${pz(a)}·${c}·${monoHTML(m,p)}`,`${b}·${d}·${monoHTML(q,n)}`)} = ${ok}.`,chk:()=>true});
});
N8x('m8n-24-inv',6,'NB',[24],r=>{
  for(;;){const a=r.nz(-7,7),b=r.nz(-7,7);if(a===-b||a===b)continue;const N=lx8(1,-a),D=lx8(1,b);
    return mkTxt(r,{stem:`Phân thức nghịch đảo của phân thức ${fr(N,D)} là`,correct:fr(D,N),wrongs:[`${MINUS}${fr(N,D)}`,fr(lx8(1,-b),lx8(1,a)),fr(lx8(-1,a),D),`${MINUS}${fr(D,N)}`],
      sol:`Phân thức nghịch đảo của ${fr('A','B')} (A, B khác 0) là ${fr('B','A')}: ${fr(D,N)}.`,chk:()=>true})}
});
N8x('m8n-24-div',6,'TH',[24],r=>{
  const a=r.int(1,6),k=r.int(2,5),t=r.int(1,4),m=k*t,X=I('x'),T=t===1?'':t;
  const ok=`${T}${X}(${lx8(1,-a)})`;
  return mkTxt(r,{stem:`Kết quả của phép chia ${fr(`${X}${sup(2)} ${MINUS} ${a*a}`,`${k}${X}`)} : ${fr(lx8(1,a),`${m}${X}${sup(2)}`)} là`,correct:ok,wrongs:[`${T}${X}(${lx8(1,a)})`,fr(lx8(1,-a),`${T}${X}`),`${t*k*k}${X}(${lx8(1,-a)})`,fr(`${X}(${lx8(1,-a)})`,t*k*k)],
    sol:`${fr(`x² − ${a*a}`,`${k}x`)} · ${fr(`${m}x²`,`x + ${a}`)} = ${fr(`(x − ${a})(x + ${a})·${m}x²`,`${k}x·(x + ${a})`)} = ${ok}.`,chk:()=>m%k===0});
});
N8x('m8n-24-mulpoly',6,'TH',[24],r=>{
  for(;;){const a=r.int(1,6),b=r.int(1,6);if(a===b)continue;const X=I('x');
    return mkTxt(r,{stem:`Kết quả của phép nhân ${fr(lx8(1,a),lx8(1,-b))} · ${fr(`${X}${sup(2)} ${MINUS} ${b*b}`,`${X}${sup(2)} + ${a}${X}`)} là`,correct:fr(lx8(1,b),X),wrongs:[fr(lx8(1,-b),X),fr(lx8(1,b),lx8(1,a)),fr(X,lx8(1,b)),lx8(1,b)],
      sol:`${fr('x + '+a,'x − '+b)} · ${fr(`(x − ${b})(x + ${b})`,`x(x + ${a})`)} = ${fr('x + '+b,'x')} (rút gọn x + ${a} và x − ${b}).`,chk:()=>true})}
});
DS8x('ds8n-24-ops',6,'TH',[24],r=>{
  const {a,b,c,d,m,n,p,q,A,B}=mp8(r);
  return mkDS(r,{stem:`Cho hai phân thức ${I('A')} = ${A} và ${I('B')} = ${B}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} · ${I('B')} = ${mq8(a*c,b*d,m-q,p-n)}.`,f:`${I('A')} · ${I('B')} = ${mq8(a*c,b*d,m+q,p+n)}.`,why:'Nhân tử với tử, mẫu với mẫu rồi rút gọn.'},
    {t:`${I('A')} : ${I('B')} = ${mq8(a*d,b*c,m+q,-n-p)}.`,f:`${I('A')} : ${I('B')} = ${mq8(a*c,b*d,m-q,p-n+1)}.`,why:`A : B = A · ${fr(1,'B')}, nhân A với phân thức nghịch đảo của B.`},
    {t:`Phân thức nghịch đảo của ${I('A')} là ${mq8(b,a,-m,n)}.`,f:`Phân thức nghịch đảo của ${I('A')} là ${mq8(-a,b,m,-n)}.`,why:`Đổi chỗ tử và mẫu của A; ${mq8(-a,b,m,-n)} là phân thức đối của A.`},
    {t:`${I('A')} · ${mq8(b,a,-m,n)} = 1.`,f:`${I('A')} · ${mq8(b,a,-m,n)} = ${MINUS}1.`,why:'Tích của một phân thức với phân thức nghịch đảo của nó bằng 1.'}],chk:()=>true});
});
TLN8x('t8n-24-mono',6,'TH',[24],r=>{
  for(;;){const b=r.int(2,5),u=r.nz(-4,4),x=r.nz(-3,3),y=r.nz(-3,3),v=u*x*x*y;if(Math.abs(v)>999)continue;
    return{kind:'tln',stem:`Rút gọn biểu thức ${I('P')} = ${mq8(b*u,1,3,-2)} · ${mq8(1,b,-1,3)} rồi tính giá trị của ${I('P')} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`,ans:v,unit:'',
      sol:`P = ${fr(`${sg(b*u)}x³·y³`,`y²·${b}x`)} = ${mo8(u,2,1)}. Tại x = ${sg(x)}, y = ${sg(y)}: P = ${sg(u)}·${x*x}·${pz(y)} = ${sg(v)}.`,chk:()=>v===b*u*x**3/y**2*y**3/(b*x)}}
});
TLN8x('t8n-24-chain',6,'VD',[24],r=>{
  for(;;){const n=r.int(4,12),x0=r.int(1,n);if(n%x0)continue;const v=(n+x0)/x0,X=I('x'),f=k=>fr(k?`${X} + ${k}`:X,k>1?`${X} + ${k-1}`:X);
    const L=n<=4?[1,2,3,4].slice(0,n).map(k=>fr(`${X} + ${k}`,k>1?`${X} + ${k-1}`:X)).join(' · '):`${f(1)} · ${f(2)} · ${f(3)} · … · ${f(n)}`;
    return{kind:'tln',stem:`Cho ${I('P')} = ${L} (gồm ${n} phân thức). Rút gọn ${I('P')} rồi tính giá trị của ${I('P')} tại ${I('x')} = ${x0}.`,ans:v,unit:'',
      sol:`Tử của phân thức trước rút gọn với mẫu của phân thức sau: P = ${fr(`x + ${n}`,'x')}. Tại x = ${x0}: P = ${fr(x0+n,x0)} = ${v}.`,chk:()=>v*x0===x0+n}}
});
TL8x('tl8n-24-simpl',6,'TH','alg',[24],r=>{
  for(;;){const a=r.int(1,5),k=r.int(2,4),t=r.int(1,3),c=r.nz(-5,5),d=r.int(1,5);if(c===d)continue;const m=k*t,X=I('x');
    return{kind:'tl',title:'Nhân, chia phân thức',parts:[{pts:.5,html:`Thực hiện phép nhân ${fr(`${X}${sup(2)} ${MINUS} ${a*a}`,`${k}${X} + ${k*a}`)} · ${fr(`${m}${X}`,lx8(1,-a))}.`},{pts:.5,html:`Thực hiện phép chia ${fr(`${X}${sup(2)} ${c<0?MINUS:'+'} ${Math.abs(c)}${X}`,lx8(1,-d))} : ${fr(X,`${X}${sup(2)} ${MINUS} ${d*d}`)}.`}],
      sol:[ptxt([[`= ${fr(`(x − ${a})(x + ${a})·${m}x`,`${k}(x + ${a})(x − ${a})`)}`,.25],[`= ${t===1?'':t}x.`,.25]]),
        ptxt([[`= ${fr(`x(x ${c<0?'−':'+'} ${Math.abs(c)})`,`x − ${d}`)} · ${fr(`(x − ${d})(x + ${d})`,'x')}`,.25],[`= (x ${c<0?'−':'+'} ${Math.abs(c)})(x + ${d}) = ${ph(Pl.mul(lin(1,c),lin(1,d)))}.`,.25]])],chk:()=>true}}
});
TL8x('tl8n-24-trip',6,'VD','real',[24],r=>{
  for(;;){const s=r.pick([60,90,120,150,180]),a=r.pick([5,10,15]),v=r.int(4,12)*5;if(v-a<20)continue;const g=gcd(v,v-a);
    return{kind:'tl',title:'Phân thức trong thực tiễn',parts:[{pts:.5,html:`Một người đi xe máy từ ${I('A')} đến ${I('B')} dài ${s} km với vận tốc ${I('x')} (km/h), lúc về đi với vận tốc nhỏ hơn lúc đi ${a} km/h. Viết các phân thức biểu thị thời gian lúc đi và thời gian lúc về.`},{pts:.5,html:`Tính tỉ số giữa thời gian lúc về và thời gian lúc đi (dạng phân thức), rồi tính tỉ số đó khi ${I('x')} = ${v}.`}],
      sol:[ptxt([[`Thời gian lúc đi: ${fr(s,'x')} (giờ).`,.25],[`Thời gian lúc về: ${fr(s,`x − ${a}`)} (giờ).`,.25]]),
        ptxt([[`${fr(s,`x − ${a}`)} : ${fr(s,'x')} = ${fr(s,`x − ${a}`)} · ${fr('x',s)} = ${fr('x',`x − ${a}`)}.`,.25],[`Khi x = ${v}: ${fr(v,v-a)} = ${rq8(v,v-a)}.`,.25]])],chk:()=>g>0}}
});

/* ===================== Bài 26: Giải bài toán bằng cách lập phương trình ===================== */
N8x('m8n-26-model',7,'NB',[26],r=>{
  const k=r.int(3,5),x=r.int(6,12),n=r.int(2,10),S=(k+1)*x+2*n,X=I('x');
  return mkTxt(r,{stem:`Hiện nay tuổi bố gấp ${k} lần tuổi con. Sau ${n} năm nữa, tổng số tuổi của hai bố con là ${S}. Gọi ${X} là tuổi con hiện nay. Phương trình biểu thị bài toán là`,correct:`(${k}${X} + ${n}) + (${X} + ${n}) = ${S}`,
    wrongs:[`${k}${X} + ${X} + ${n} = ${S}`,`(${k}${X} + ${n}) + ${X} = ${S}`,`${k}(${X} + ${n}) + (${X} + ${n}) = ${S}`,`(${k}${X} ${MINUS} ${n}) + (${X} ${MINUS} ${n}) = ${S}`],
    sol:`Tuổi bố hiện nay là ${k}x; sau ${n} năm, bố ${k}x + ${n} tuổi, con x + ${n} tuổi. Phương trình: (${k}x + ${n}) + (x + ${n}) = ${S}.`,chk:()=>k*x+n+x+n===S});
});
N8x('m8n-26-motion',7,'TH',[26],r=>{
  for(;;){const v=r.int(8,14)*5,k=r.int(1,4)*5,t=r.pick([1.5,2,2.5,3]),d=t*(2*v-k);if(!Number.isInteger(d)||d>400)continue;
    return mkNum(r,{stem:`Hai xe máy khởi hành cùng lúc từ hai địa điểm ${I('A')} và ${I('B')} cách nhau ${d} km, đi ngược chiều nhau và gặp nhau sau ${fmt(t)} giờ. Biết vận tốc xe đi từ ${I('A')} lớn hơn vận tốc xe đi từ ${I('B')} là ${k} km/h. Vận tốc của xe đi từ ${I('A')} là`,correct:v,f:x=>`${fmt(x)} km/h`,cands:[v-k,v+k,d/t,(d/t)/2],ok:x=>x>0&&Number.isInteger(x*2),step:5,
      sol:`Gọi x (km/h) là vận tốc xe đi từ A thì xe đi từ B có vận tốc x − ${k}. Ta có ${fmt(t)}·(x + x − ${k}) = ${d}, 2x − ${k} = ${d/t}, x = ${v}.`,chk:()=>t*(2*v-k)===d})}
});
N8x('m8n-26-percent',7,'TH',[26],r=>{
  for(;;){const a=r.pick([10,15,20,25,30,40]),G=r.int(4,40)*50,P=G*(100-a)/100;if(!Number.isInteger(P))continue;
    return mkNum(r,{stem:`Một chiếc áo được giảm giá ${a}% so với giá niêm yết nên chỉ còn ${nv(P)} nghìn đồng. Giá niêm yết của chiếc áo là`,correct:G,f:x=>`${nv(x)} nghìn đồng`,cands:[P+P*a/100,P+a,P*(100+a)/100,G+50].filter(x=>Number.isInteger(x)&&x!==G),ok:x=>x>0,step:10,
      sol:`Gọi x (nghìn đồng) là giá niêm yết: x − ${a}%·x = ${nv(P)}, tức ${fmt((100-a)/100)}x = ${nv(P)}, x = ${nv(G)}.`,chk:()=>G*(100-a)===100*P})}
});
TLN8x('t8n-26-age',7,'TH',[26],r=>{
  for(;;){const x=r.int(5,15),k=r.int(2,3),n=r.int(2,15),d=(k-1)*x+k*n-n;if(d<20||d>35)continue;
    return{kind:'tln',stem:`Mẹ hơn con ${d} tuổi. Sau ${n} năm nữa, tuổi mẹ gấp ${k} lần tuổi con. Tính tuổi con hiện nay.`,ans:x,unit:'tuổi',
      sol:`Gọi x là tuổi con hiện nay. Sau ${n} năm: con x + ${n}, mẹ x + ${d+n}. Ta có x + ${d+n} = ${k}(x + ${n}), suy ra ${k-1===1?'':k-1}x = ${d+n-k*n}, x = ${x}.`,chk:()=>x+d+n===k*(x+n)}}
});
TLN8x('t8n-26-num',7,'TH',[26],r=>{
  for(;;){const b=r.int(10,99),k=r.int(2,5),m=r.int(1,20),a=k*b+m,S=a+b;if(S>999)continue;
    return{kind:'tln',stem:`Tổng của hai số tự nhiên bằng ${S}. Số lớn bằng ${k} lần số bé cộng thêm ${m}. Tìm số bé.`,ans:b,unit:'',
      sol:`Gọi x là số bé thì số lớn là ${k}x + ${m}. Ta có x + ${k}x + ${m} = ${S}, ${k+1}x = ${S-m}, x = ${b}.`,chk:()=>b+k*b+m===S}}
});
TLN8x('t8n-26-work',7,'VD',[26],r=>{
  for(;;){const a=r.int(4,12)*5,b=r.int(1,4)*5,c=r.int(1,4),d=r.int(1,6)*10,N=a*(((a+b)*c+d)/b);if(!Number.isInteger(N)||N>9999||N%a)continue;
    const p=N/a;if(p-c<=0||(N+d)!==(a+b)*(p-c))continue;
    return{kind:'tln',stem:`Theo kế hoạch, một tổ sản xuất mỗi ngày làm ${a} sản phẩm. Thực tế mỗi ngày tổ làm được ${a+b} sản phẩm nên đã hoàn thành sớm ${c} ngày và còn làm thêm được ${d} sản phẩm. Hỏi theo kế hoạch tổ phải làm bao nhiêu sản phẩm?`,ans:N,unit:'sản phẩm',
      sol:`Gọi x là số sản phẩm theo kế hoạch: thời gian dự định ${fr('x',a)} ngày, thực tế ${fr(`x + ${d}`,a+b)} ngày. Ta có ${fr('x',a)} − ${fr(`x + ${d}`,a+b)} = ${c}, giải được x = ${N}.`,chk:()=>N/a-(N+d)/(a+b)===c}}
});
DS8x('ds8n-26-trip',7,'VD',[26],r=>{
  for(;;){const v1=r.int(6,12)*5,v2=v1-r.int(1,3)*5,L=v1*v2/gcd(v1,v2),x=L*r.int(1,3);if(x>240||v2<20)continue;const t1=x/v1,t2=x/v2,T=t1+t2;if(!Number.isInteger(T*2))continue;
    return mkDS(r,{stem:`Một người đi xe máy từ ${I('A')} đến ${I('B')} với vận tốc ${v1} km/h, rồi quay về ${I('A')} với vận tốc ${v2} km/h. Tổng thời gian cả đi và về là ${fmt(T)} giờ. Gọi ${I('x')} (km) là quãng đường ${I('AB')}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Thời gian lúc đi là ${fr(I('x'),v1)} giờ.`,f:`Thời gian lúc đi là ${fr(v1,I('x'))} giờ.`,why:'Thời gian = quãng đường : vận tốc.'},
      {t:`Phương trình của bài toán là ${fr(I('x'),v1)} + ${fr(I('x'),v2)} = ${fmt(T)}.`,f:`Phương trình của bài toán là ${fr(I('x'),v2)} ${MINUS} ${fr(I('x'),v1)} = ${fmt(T)}.`,why:'Tổng thời gian đi và về bằng thời gian đã cho.'},
      {t:`Quãng đường ${I('AB')} dài ${x} km.`,f:`Quãng đường ${I('AB')} dài ${x+10} km.`,why:`Giải phương trình được x = ${x}.`},
      {t:`Thời gian lúc về nhiều hơn thời gian lúc đi ${fmt(t2-t1)} giờ.`,f:`Thời gian lúc về ít hơn thời gian lúc đi ${fmt(t2-t1)} giờ.`,why:`Lúc đi ${fmt(t1)} giờ, lúc về ${fmt(t2)} giờ.`}],chk:()=>Number.isInteger((t2-t1)*100)})}
});

/* ===================== Bài 27: Khái niệm hàm số và đồ thị của hàm số ===================== */
TLN8x('t8n-27-fval',7,'TH',[27],r=>{
  for(;;){const a=r.nz(-4,4),b=r.nz(-9,9),m=r.nz(-5,5),n=r.nz(-5,5),k=r.int(2,3),t=r.chance(.5),f=x=>t?a*x*x+b:a*x+b,v=f(m)+k*f(n);if(m===n||Math.abs(v)>999)continue;
    const F=t?`${a===1?'':a===-1?MINUS:sg(a)}${I('x')}${sup(2)} ${b<0?MINUS:'+'} ${Math.abs(b)}`:lx8(a,b);
    return{kind:'tln',stem:`Cho hàm số ${I('y')} = ${I('f')}(${I('x')}) = ${F}. Tính ${I('f')}(${sg(m)}) + ${k}${I('f')}(${sg(n)}).`,ans:v,unit:'',
      sol:`f(${sg(m)}) = ${sg(f(m))}; f(${sg(n)}) = ${sg(f(n))}. Vậy f(${sg(m)}) + ${k}f(${sg(n)}) = ${sg(f(m))} + ${k}·${pz(f(n))} = ${sg(v)}.`,chk:()=>true}}
});
TLN8x('t8n-27-area',7,'TH',[27],r=>{
  for(;;){const a=r.nz(-8,8),b=r.nz(-8,8),t=r.chance(.5);if((a*b)%2&&!t)continue;
    if(t){const c=r.nz(-6,6);if(Math.abs(c)===Math.abs(a))continue;const S=Math.abs(a-c)*Math.abs(b)/2;if(!Number.isInteger(S))continue;
      return{kind:'tln',stem:`Trên mặt phẳng toạ độ ${I('Oxy')}, cho ba điểm ${I('A')}(${sg(a)}; 0), ${I('B')}(${sg(c)}; 0), ${I('C')}(0; ${sg(b)}). Tính diện tích tam giác ${I('ABC')} (đơn vị đo trên các trục toạ độ là xentimét, đơn vị: cm²).`,ans:S,unit:'cm²',
        sol:`A, B nằm trên trục hoành nên AB = |${sg(a)} − ${pz(c)}| = ${Math.abs(a-c)} (cm); chiều cao từ C là |${sg(b)}| = ${Math.abs(b)} (cm). S = ${Math.abs(a-c)}·${Math.abs(b)} : 2 = ${S} (cm²).`,chk:()=>2*S===Math.abs((a-c)*b)}}
    const S=Math.abs(a*b)/2;
    return{kind:'tln',stem:`Trên mặt phẳng toạ độ ${I('Oxy')}, cho hai điểm ${I('A')}(${sg(a)}; 0) và ${I('B')}(0; ${sg(b)}). Tính diện tích tam giác ${I('OAB')} (đơn vị đo trên các trục toạ độ là xentimét, đơn vị: cm²).`,ans:S,unit:'cm²',
      sol:`Tam giác OAB vuông tại O có OA = ${Math.abs(a)} cm, OB = ${Math.abs(b)} cm. S = ${Math.abs(a)}·${Math.abs(b)} : 2 = ${S} (cm²).`,chk:()=>2*S===Math.abs(a*b)}
  }
});
DS8x('ds8n-27-points',7,'NB',[27],r=>{
  const p=r.nz(-6,6),m=r.int(1,6),n=r.nz(-6,6),k=r.nz(-3,3),c=r.nz(-4,4),u=r.nz(-5,5),w=r.nz(-5,5);
  return mkDS(r,{stem:`Trên mặt phẳng toạ độ ${I('Oxy')}, cho các điểm ${I('A')}(${sg(p)}; 0), ${I('B')}(${sg(-m)}; ${sg(n)}), ${I('C')}(${sg(c)}; ${sg(k*c)}). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm ${I('A')} nằm trên trục hoành.`,f:`Điểm ${I('A')} nằm trên trục tung.`,why:`A có tung độ bằng 0.`},
    {t:`Điểm ${I('B')} có hoành độ là ${sg(-m)}.`,f:`Điểm ${I('B')} có hoành độ là ${sg(n)}.`,why:`Trong cặp số (${sg(-m)}; ${sg(n)}), số thứ nhất là hoành độ.`},
    {t:`Điểm ${I('C')} thuộc đồ thị của hàm số ${I('y')} = ${k===1?'':k===-1?MINUS:sg(k)}${I('x')}.`,f:`Điểm ${I('C')} thuộc đồ thị của hàm số ${I('y')} = ${k===-1?'':k===1?MINUS:sg(-k)}${I('x')}.`,why:`Với x = ${sg(c)} thì y = ${sg(k)}·${pz(c)} = ${sg(k*c)}.`},
    {t:`Hai điểm (${sg(u)}; ${sg(w)}) và (${sg(u)}; ${sg(-w)}) có cùng hoành độ.`,f:`Hai điểm (${sg(u)}; ${sg(w)}) và (${sg(u)}; ${sg(-w)}) có cùng tung độ.`,why:`Hai điểm cùng có hoành độ ${sg(u)}, tung độ khác nhau.`}],chk:()=>true});
});
N8x('m8n-27-table',7,'TH',[27],r=>{
  const xs=r.shuffle([-2,-1,0,1,2,3,4]).slice(0,4).sort((a,b)=>a-b),ys=()=>xs.map(()=>r.int(-5,5));
  const tb=(X,Y)=>`${I('x')}: ${X.map(sg).join('; ')} – ${I('y')}: ${Y.map(sg).join('; ')}`;
  const Y0=ys();Y0[1]=Y0[2];const ok=tb(xs,Y0);
  const bad=()=>{const X=xs.slice(),Y=ys(),i=r.int(0,2);X[i+1]=X[i];if(Y[i+1]===Y[i])Y[i+1]=Y[i]+r.pick([-1,1]);return tb(X,Y)};
  return mkTxt(r,{stem:`Bảng giá trị nào sau đây cho biết ${I('y')} là hàm số của ${I('x')}? (mỗi bảng ghi các giá trị tương ứng theo thứ tự)`,correct:ok,wrongs:[bad(),bad(),bad(),bad()],
    sol:'y là hàm số của x khi mỗi giá trị của x chỉ ứng với đúng một giá trị của y. Hai giá trị x khác nhau có thể ứng với cùng một giá trị y; nhưng một giá trị x ứng với hai giá trị y khác nhau thì y không phải là hàm số của x.',chk:()=>new Set(xs).size===4});
});

/* ===================== Bài 29: Hệ số góc của đường thẳng ===================== */
TLN8x('t8n-29-slope',7,'NB',[29],r=>{
  const a=r.nz(-6,6),b=r.nz(-9,9),t=r.int(0,2),k=r.int(2,4),X=I('x'),Y=I('y');
  const E=t===0?`${Y} = ${sg(b)} ${a<0?MINUS:'+'} ${Math.abs(a)===1?'':Math.abs(a)}${X}`:t===1?`${k}${Y} = ${lx8(k*a,k*b)}`:`${Y} ${MINUS} ${lx8(a,b)} = 0`.replace(`${MINUS} ${MINUS}`,'+');
  return{kind:'tln',stem:`Tìm hệ số góc của đường thẳng ${t===2?`${Y} = ${lx8(a,b)}`:E}.`,ans:a,unit:'',
    sol:`Viết về dạng y = ax + b: ${Y} = ${lx8(a,b)}. Hệ số góc là a = ${sg(a)}.`,chk:()=>true};
});
TLN8x('t8n-29-par',7,'TH',[29],r=>{
  for(;;){const a=r.nz(-5,5),k=r.nz(-5,5),b1=r.nz(-9,9),b2=r.nz(-9,9),m=k+a;if(b1===b2||m===a)continue;
    return{kind:'tln',stem:`Tìm giá trị của ${I('m')} để đường thẳng ${I('y')} = (${I('m')} ${a<0?'+':MINUS} ${Math.abs(a)})${I('x')} ${b1<0?MINUS:'+'} ${Math.abs(b1)} song song với đường thẳng ${I('y')} = ${lx8(k,b2)}.`,ans:m,unit:'',
      sol:`Hai đường thẳng song song khi có cùng hệ số góc và tung độ gốc khác nhau (${sg(b1)} ≠ ${sg(b2)}): m ${a<0?'+':'−'} ${Math.abs(a)} = ${sg(k)}, m = ${sg(m)}.`,chk:()=>m-a===k}}
});
TLN8x('t8n-29-pass',7,'TH',[29],r=>{
  const a=r.nz(-5,5),x0=r.nz(-4,4),y0=r.int(-9,9),b=y0-a*x0;
  return{kind:'tln',stem:`Đường thẳng ${I('y')} = ${a===1?'':a===-1?MINUS:sg(a)}${I('x')} + ${I('b')} (có hệ số góc ${sg(a)}) đi qua điểm ${I('M')}(${sg(x0)}; ${sg(y0)}). Tìm ${I('b')}.`,ans:b,unit:'',
    sol:`Thay x = ${sg(x0)}, y = ${sg(y0)}: ${sg(y0)} = ${sg(a)}·${pz(x0)} + b, suy ra b = ${sg(y0)} ${a*x0<0?'+':'−'} ${Math.abs(a*x0)} = ${sg(b)}.`,chk:()=>a*x0+b===y0};
});
TLN8x('t8n-29-inter',7,'VD',[29],r=>{
  for(;;){const a=r.nz(-5,5),c=r.nz(-5,5),x0=r.nz(-5,5),y0=r.int(-9,9),b=y0-a*x0,d=y0-c*x0,t=r.chance(.5);if(a===c||Math.abs(b)>15||Math.abs(d)>15)continue;
    return{kind:'tln',stem:`Tìm ${t?'hoành độ':'tung độ'} giao điểm của hai đường thẳng ${I('y')} = ${lx8(a,b)} và ${I('y')} = ${lx8(c,d)}.`,ans:t?x0:y0,unit:'',
      sol:`Hoành độ giao điểm thoả mãn ${lx8(a,b)} = ${lx8(c,d)}, ${sg(a-c)}x = ${sg(d-b)}, x = ${sg(x0)}; khi đó y = ${sg(y0)}.`,chk:()=>a*x0+b===c*x0+d}}
});
DS8x('ds8n-29-two',7,'TH',[29],r=>{
  for(;;){const a=r.nz(-5,5),b=r.nz(-9,9),b2=r.nz(-9,9),c=r.nz(-5,5);if(b===b2||a===c)continue;const nh=a>0;
    return mkDS(r,{stem:`Cho ba đường thẳng ${I('d')}${sup(1)}: ${I('y')} = ${lx8(a,b)}; ${I('d')}${sup(2)}: ${I('y')} = ${lx8(a,b2)}; ${I('d')}${sup(3)}: ${I('y')} = ${lx8(c,b)}. Xét tính đúng sai của các khẳng định sau:`.replace(/<sup>(\d)<\/sup>/g,'<sub>$1</sub>'),items:[
      {t:`${I('d')}<sub>1</sub> song song với ${I('d')}<sub>2</sub>.`,f:`${I('d')}<sub>1</sub> cắt ${I('d')}<sub>2</sub>.`,why:`Cùng hệ số góc ${sg(a)}, tung độ gốc khác nhau.`},
      {t:`${I('d')}<sub>1</sub> và ${I('d')}<sub>3</sub> cắt nhau tại một điểm nằm trên trục tung.`,f:`${I('d')}<sub>1</sub> và ${I('d')}<sub>3</sub> song song với nhau.`,why:`Hệ số góc khác nhau, cùng tung độ gốc ${sg(b)}: cắt nhau tại (0; ${sg(b)}).`},
      {t:`Hệ số góc của ${I('d')}<sub>3</sub> là ${sg(c)}.`,f:`Hệ số góc của ${I('d')}<sub>3</sub> là ${sg(b)}.`,why:`d₃ có dạng y = ax + b với a = ${sg(c)}.`},
      {t:`Góc tạo bởi ${I('d')}<sub>1</sub> và trục ${I('Ox')} là góc ${nh?'nhọn':'tù'}.`,f:`Góc tạo bởi ${I('d')}<sub>1</sub> và trục ${I('Ox')} là góc ${nh?'tù':'nhọn'}.`,why:`Hệ số góc ${sg(a)} ${nh?'> 0':'< 0'}.`}],chk:()=>a!==c})}
});
TL8x('tl8n-29-line',7,'VD','alg',[29],r=>{
  for(;;){const a=r.nz(-4,4),bk=r.nz(-9,9),x0=r.nz(-4,4),y0=r.int(-9,9),b=y0-a*x0;if(b===bk||!b||b%a||Math.abs(b)>20)continue;const xi=-b/a;
    return{kind:'tl',title:'Hệ số góc của đường thẳng',parts:[{pts:.5,html:`Xác định hàm số bậc nhất ${I('y')} = ${I('ax')} + ${I('b')}, biết đồ thị của nó song song với đường thẳng ${I('y')} = ${lx8(a,bk)} và đi qua điểm ${I('M')}(${sg(x0)}; ${sg(y0)}).`},{pts:.5,html:`Tìm toạ độ giao điểm của đồ thị hàm số vừa tìm được với trục hoành và với trục tung.`}],
      sol:[ptxt([[`Song song với y = ${lx8(a,bk)} nên a = ${sg(a)} (b ≠ ${sg(bk)}).`,.25],[`Đi qua M: ${sg(y0)} = ${sg(a)}·${pz(x0)} + b, b = ${sg(b)}. Vậy y = ${lx8(a,b)}.`,.25]]),
        ptxt([[`Cho y = 0: ${lx8(a,b)} = 0, x = ${sg(xi)}; giao với trục hoành tại (${sg(xi)}; 0).`,.25],[`Cho x = 0: y = ${sg(b)}; giao với trục tung tại (0; ${sg(b)}).`,.25]])],chk:()=>a*xi+b===0}}
});
N8x('m8n-29-same',7,'TH',[29],r=>{
  for(;;){const a=r.nz(-5,5),b=r.nz(-8,8),c=r.nz(-5,5),c2=r.nz(-5,5),b1=r.nz(-8,8),b2=r.nz(-8,8);if(c===a||c2===a||c2===c||b1===b||b2===b||b1===b2)continue;const L=(p,q)=>`${I('y')} = ${lx8(p,q)}`;
    return mkTxt(r,{stem:`Đường thẳng nào sau đây cắt đường thẳng ${L(a,b)} tại một điểm nằm trên trục tung?`,correct:L(c,b),wrongs:[L(a,b1),L(c,b1),L(c2,b2),L(a,-b)],
      sol:`Hai đường thẳng y = ax + b và y = a′x + b′ cắt nhau tại một điểm trên trục tung khi a ≠ a′ và b = b′. Đường thẳng cần tìm có hệ số góc khác ${sg(a)} và tung độ gốc ${sg(b)}.`,chk:()=>true})}
});

/* ===================== Bài 30: Kết quả có thể và kết quả thuận lợi ===================== */
N8x('m8n-30-count',8,'NB',[30],r=>{
  const t=r.int(0,3);
  if(t===0){const m=r.int(10,30),n=m+r.int(10,40);return mkNum(r,{stem:`Chọn ngẫu nhiên một số tự nhiên từ ${m} đến ${n}. Số kết quả có thể của hành động trên là`,correct:n-m+1,cands:[n-m,n-m+2,n],sol:`Các số từ ${m} đến ${n} có ${n} − ${m} + 1 = ${n-m+1} số.`,chk:()=>true})}
  if(t===1){const a=r.int(10,22),b=r.int(10,22);return mkNum(r,{stem:`Lớp 8A có ${a} bạn nam và ${b} bạn nữ. Chọn ngẫu nhiên một bạn để làm lớp trưởng. Số kết quả có thể là`,correct:a+b,cands:[a,b,a*b,2],sol:`Mỗi bạn trong lớp là một kết quả có thể: ${a} + ${b} = ${a+b}.`,chk:()=>true})}
  if(t===2){const n=r.int(12,40);return mkNum(r,{stem:`Một hộp có ${n} tấm thẻ cùng loại được đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Số kết quả có thể là`,correct:n,cands:[n-1,n+1,1,2*n],sol:`Mỗi tấm thẻ là một kết quả có thể: có ${n} kết quả.`,chk:()=>true})}
  const L=r.pick(['TOÁN HỌC','HÌNH HỌC','THỐNG KÊ','XÁC SUẤT']),ch=L.replace(/ /g,''),n=ch.length,d=new Set(ch).size;
  return mkNum(r,{stem:`Viết ${n} chữ cái của cụm từ “${L}” lên ${n} tấm thẻ giống nhau (mỗi thẻ một chữ cái), rồi rút ngẫu nhiên một thẻ. Số kết quả có thể là`,correct:n,cands:[d===n?n+2:d,n-1,n+1,2*n],sol:`Mỗi tấm thẻ là một kết quả có thể: có ${n} kết quả (kể cả các thẻ ghi cùng một chữ cái).`,chk:()=>true});
});
N8x('m8n-30-fav',8,'TH',[30],r=>{
  const m=r.int(10,30),n=m+r.int(15,50),k=r.int(3,9),v=Math.floor(n/k)-Math.floor((m-1)/k);
  return mkNum(r,{stem:`Chọn ngẫu nhiên một số tự nhiên từ ${m} đến ${n}. Số kết quả thuận lợi cho biến cố “Số được chọn chia hết cho ${k}” là`,correct:v,cands:[v+1,v-1,Math.floor((n-m)/k),Math.floor(n/k)].filter(x=>x>0),ok:x=>x>0,
    sol:`Các số chia hết cho ${k} từ ${m} đến ${n} là ${Math.ceil(m/k)*k}; ${Math.ceil(m/k)*k+k}; …; ${Math.floor(n/k)*k}, có ${v} số.`,chk:()=>Array.from({length:n-m+1},(_,i)=>m+i).filter(x=>x%k===0).length===v});
});
const isPr8=n=>n>1&&[...Array(n).keys()].slice(2).every(d=>n%d);
N8x('m8n-30-list',8,'NB',[30],r=>{
  const n=r.int(9,16),t=r.int(0,2),all=[...Array(n).keys()].map(i=>i+1),E=[['là số nguyên tố',isPr8],['chia hết cho 3',x=>x%3===0],['là số chính phương',x=>Number.isInteger(Math.sqrt(x))]][t],S=all.filter(E[1]),N=all.filter(x=>!E[1](x));
  const st=a=>`{${a.slice().sort((x,y)=>x-y).join('; ')}}`,W=[];
  W.push(st(S.slice(1)),st(S.slice(0,-1)),st([...S,r.pick(N)]),st([...S.slice(1),r.pick(N)]),st([...S,...r.shuffle(N).slice(0,2)]));
  return mkTxt(r,{stem:`Một hộp có ${n} tấm thẻ được đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Tập hợp các kết quả thuận lợi cho biến cố “Số ghi trên thẻ ${E[0]}” là`,correct:st(S),wrongs:W,
    sol:`Trong các số từ 1 đến ${n}, các số ${E[0]} là ${S.join('; ')}.`,chk:()=>S.length>=2});
});
DS8x('ds8n-30-class',8,'TH',[30],r=>{
  const a=r.int(4,8),b=r.int(3,8);
  return mkDS(r,{stem:`Tổ 1 của lớp 8B có ${a} bạn nam và ${b} bạn nữ. Cô giáo chọn ngẫu nhiên một bạn trong tổ để trực nhật. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Có ${a+b} kết quả có thể.`,f:`Có ${a*b} kết quả có thể.`,why:`Mỗi bạn trong tổ là một kết quả có thể.`},
    {t:'Các kết quả có thể là đồng khả năng.',f:'Các kết quả có thể không đồng khả năng vì số bạn nam khác số bạn nữ.',why:'Mỗi bạn đều có khả năng được chọn như nhau.'},
    {t:`Có ${b} kết quả thuận lợi cho biến cố “Bạn được chọn là bạn nữ”.`,f:`Có ${a} kết quả thuận lợi cho biến cố “Bạn được chọn là bạn nữ”.`,why:`Mỗi bạn nữ là một kết quả thuận lợi.`},
    {t:`Biến cố “Bạn được chọn là bạn nam hoặc bạn nữ” có ${a+b} kết quả thuận lợi.`,f:`Biến cố “Bạn được chọn là bạn nam hoặc bạn nữ” có 2 kết quả thuận lợi.`,why:'Mọi kết quả có thể đều thuận lợi cho biến cố này.'}],chk:()=>a!==b||true});
});
TLN8x('t8n-30-digits',8,'TH',[30],r=>{
  const t=r.int(0,3),N=[...Array(90).keys()].map(i=>i+10),dg=x=>[Math.floor(x/10),x%10];let E,f;
  if(t===0){const s=r.int(3,15);E=`Tổng hai chữ số của số đó bằng ${s}`;f=x=>dg(x)[0]+dg(x)[1]===s}
  else if(t===1){const k=r.int(6,15);E=`Số đó chia hết cho ${k}`;f=x=>x%k===0}
  else if(t===2){const d=r.int(1,4);E=`Chữ số hàng chục lớn hơn chữ số hàng đơn vị ${d} đơn vị`;f=x=>dg(x)[0]-dg(x)[1]===d}
  else{const k=r.int(2,4);E=`Chữ số hàng chục gấp ${k} lần chữ số hàng đơn vị`;f=x=>dg(x)[1]>0&&dg(x)[0]===k*dg(x)[1]}
  const S=N.filter(f);
  return{kind:'tln',stem:`Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Có bao nhiêu kết quả thuận lợi cho biến cố “${E}”?`,ans:S.length,unit:'',
    sol:`Các kết quả thuận lợi: ${S.join('; ')}. Có ${S.length} kết quả.`,chk:()=>S.length>0};
});
TLN8x('t8n-30-coin',8,'TH',[30],r=>{
  const c=r.pick(['sấp','ngửa']),E=r.pick([['là số chẵn',x=>x%2===0],['là số lẻ',x=>x%2===1],['lớn hơn 4',x=>x>4],['là số nguyên tố',isPr8],['chia hết cho 3',x=>x%3===0],['nhỏ hơn 3',x=>x<3]]),t=r.chance(.5);
  const D=[1,2,3,4,5,6].filter(E[1]),v=t?D.length:6+D.length;
  return{kind:'tln',stem:`Tung một đồng xu và gieo một con xúc xắc cân đối, đồng chất. Có bao nhiêu kết quả thuận lợi cho biến cố “Đồng xu xuất hiện mặt ${c} ${t?'và':'hoặc'} số chấm xuất hiện trên xúc xắc ${E[0]}”?`,ans:v,unit:'',
    sol:t?`Đồng xu mặt ${c}, xúc xắc ra ${D.join('; ')} chấm: có ${v} kết quả.`:`Có 6 kết quả với đồng xu mặt ${c}, và ${D.length} kết quả với đồng xu mặt ${c==='sấp'?'ngửa':'sấp'}, xúc xắc ra ${D.join('; ')} chấm: tổng ${v} kết quả.`,chk:()=>D.length>0};
});
TLN8x('t8n-30-sunday',8,'TH',[30],r=>{
  const mo=r.int(1,12),d0=new Date(Date.UTC(2026,mo-1,1)).getUTCDay(),days=new Date(Date.UTC(2026,mo,0)).getUTCDate(),wd=r.int(0,6);
  const WN=['Chủ nhật','thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy'],L=[];for(let d=1;d<=days;d++)if((d0+d-1)%7===wd)L.push(d);
  return{kind:'tln',stem:`Biết ngày 1 tháng ${mo} năm 2026 là ${WN[d0]} và tháng này có ${days} ngày. Chọn ngẫu nhiên một ngày trong tháng ${mo} năm 2026. Có bao nhiêu kết quả thuận lợi cho biến cố “Ngày được chọn là ${WN[wd]}”?`,ans:L.length,unit:'',
    sol:`Các ngày ${WN[wd]} trong tháng là ngày ${L.join('; ')}: có ${L.length} kết quả.`,chk:()=>L.length>=4};
});
TL8x('tl8n-30-cards',8,'TH','real',[30],r=>{
  const n=r.int(12,20),k=r.int(3,6),E=all=>all.filter(x=>x%k===0),all=[...Array(n).keys()].map(i=>i+1),P=all.filter(isPr8);
  return{kind:'tl',title:'Kết quả có thể và kết quả thuận lợi',parts:[{pts:.5,html:`Một hộp có ${n} tấm thẻ cùng loại được đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Có bao nhiêu kết quả có thể? Các kết quả có thể có đồng khả năng không?`},{pts:.5,html:`Liệt kê các kết quả thuận lợi cho mỗi biến cố: ${I('A')}: “Số ghi trên thẻ chia hết cho ${k}”; ${I('B')}: “Số ghi trên thẻ là số nguyên tố”.`}],
    sol:[ptxt([[`Có ${n} kết quả có thể (mỗi thẻ là một kết quả).`,.25],[`Các thẻ cùng loại, rút ngẫu nhiên nên các kết quả đồng khả năng.`,.25]]),ptxt([[`Kết quả thuận lợi cho A: ${E(all).join('; ')}.`,.25],[`Kết quả thuận lợi cho B: ${P.join('; ')}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 32: Mối liên hệ giữa xác suất thực nghiệm với xác suất ===================== */
N8x('m8n-32-freq',8,'NB',[32],r=>{
  for(;;){const n=r.pick([20,25,30,40,50,60,80,100]),k=r.int(Math.round(n*.3),Math.round(n*.7));if(2*k===n)continue;
    return mkTxt(r,{stem:`Tung một đồng xu ${n} lần thì có ${k} lần xuất hiện mặt sấp. Xác suất thực nghiệm của biến cố “Xuất hiện mặt sấp” là`,correct:rq8(k,n),wrongs:[rq8(n-k,n),rq8(k,n-k),fr(1,2),rq8(k,n+k)],
      sol:`Xác suất thực nghiệm = số lần xuất hiện mặt sấp : tổng số lần tung = ${fr(k,n)} = ${rq8(k,n)}.`,chk:()=>true})}
});
N8x('m8n-32-est',8,'TH',[32],r=>{
  for(;;){const n=r.pick([100,200,250,500]),k=r.int(2,15),N=r.pick([1000,2000,2500,5000,10000]),v=N*k/n;if(!Number.isInteger(v))continue;
    return mkNum(r,{stem:`Kiểm tra ngẫu nhiên ${n} sản phẩm của một nhà máy thì thấy có ${k} sản phẩm bị lỗi. Trong một lô hàng gồm ${nv(N)} sản phẩm của nhà máy, số sản phẩm bị lỗi ước lượng khoảng`,correct:v,f:nv,cands:[N-v,v*2,v/2,k*N/1000].filter(x=>Number.isInteger(x)&&x>0),ok:x=>x>0,step:Math.max(1,Math.round(v/10)),
      sol:`Xác suất thực nghiệm sản phẩm lỗi: ${fr(k,n)}. Số sản phẩm lỗi ước lượng: ${nv(N)}·${fr(k,n)} = ${nv(v)}.`,chk:()=>v*n===N*k})}
});
TLN8x('t8n-32-fish',8,'VD',[32],r=>{
  for(;;){const a=r.int(4,20)*10,b=r.int(4,15)*10,c=r.int(2,15),N=a*b/c;if(!Number.isInteger(N)||N>9999||c>=b||N<a+b)continue;
    return{kind:'tln',stem:`Để ước lượng số cá trong một hồ, người ta bắt ${a} con cá, đánh dấu rồi thả lại xuống hồ. Vài ngày sau, người ta bắt ngẫu nhiên ${b} con cá thì thấy có ${c} con được đánh dấu. Ước lượng số cá trong hồ.`,ans:N,unit:'con',
      sol:`Xác suất thực nghiệm bắt được cá có đánh dấu là ${fr(c,b)}, xấp xỉ tỉ lệ ${fr(a,'N')} (N là số cá trong hồ). Do đó N ≈ ${a}·${b} : ${c} = ${N} (con).`,chk:()=>N*c===a*b}}
});
DS8x('ds8n-32-shoot',8,'TH',[32],r=>{
  for(;;){const n=r.pick([20,25,40,50]),k=r.int(Math.round(n*.4),Math.round(n*.9)),p=100*k/n,N=r.pick([100,200,300]);if(!Number.isInteger(p)||p===50)continue;
    return mkDS(r,{stem:`Một vận động viên ném bóng vào rổ ${n} lần thì có ${k} lần bóng vào rổ. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Xác suất thực nghiệm của biến cố “Bóng vào rổ” là ${p}%.`,f:`Xác suất thực nghiệm của biến cố “Bóng vào rổ” là ${100-p}%.`,why:`${k} : ${n} = ${fmt(k/n)} = ${p}%.`},
      {t:`Số lần ném trượt là ${n-k}.`,f:`Số lần ném trượt là ${k}.`,why:`${n} − ${k} = ${n-k}.`},
      {t:`Xác suất thực nghiệm của biến cố “Bóng không vào rổ” là ${100-p}%.`,f:`Xác suất thực nghiệm của biến cố “Bóng không vào rổ” là ${p}%.`,why:`${n-k} : ${n} = ${100-p}%.`},
      {t:`Nếu vận động viên ném ${N} lần thì có thể dự đoán khoảng ${N*p/100} lần bóng vào rổ.`,f:`Nếu vận động viên ném ${N} lần thì có thể dự đoán khoảng ${N*(100-p)/100} lần bóng vào rổ.`,why:`${N}·${p}% = ${N*p/100}.`}],chk:()=>Number.isInteger(N*p/100)})}
});
TLN8x('t8n-32-pct',8,'TH',[32],r=>{
  for(;;){const n=r.pick([200,250,400,500]),k=r.int(20,n-20),N=r.pick([2000,4000,5000,8000,10000]),v=N*k/n;if(!Number.isInteger(v)||v>9999)continue;
    return{kind:'tln',stem:`Khảo sát ngẫu nhiên ${n} hộ gia đình ở một phường thì có ${k} hộ sử dụng điện mặt trời. Phường đó có ${nv(N)} hộ gia đình. Hãy ước lượng số hộ sử dụng điện mặt trời của phường.`,ans:v,unit:'hộ',
      sol:`Xác suất thực nghiệm: ${fr(k,n)}. Số hộ ước lượng: ${nv(N)}·${fr(k,n)} = ${nv(v)} (hộ).`,chk:()=>v*n===N*k}}
});
TL8x('tl8n-32-box',8,'VD','real',[32],r=>{
  for(;;){const N=r.pick([10,12,15,20,24,30]),n=r.pick([50,60,100,120,150,200]),k=r.int(Math.round(n*.2),Math.round(n*.8)),R=N*k/n;if(!Number.isInteger(R)||R<1||R>=N)continue;
    return{kind:'tl',title:'Xác suất thực nghiệm',parts:[{pts:.5,html:`Một hộp có ${N} viên bi gồm bi đỏ và bi xanh có cùng kích thước. Bạn Nam lấy ngẫu nhiên một viên, ghi lại màu rồi trả lại hộp; lặp lại ${n} lần thì có ${k} lần lấy được bi đỏ. Tính xác suất thực nghiệm của biến cố “Lấy được bi đỏ”.`},{pts:.5,html:`Hãy ước lượng số bi đỏ và số bi xanh trong hộp.`}],
      sol:[ptxt([[`Số lần lấy được bi đỏ là ${k} trong ${n} lần.`,.25],[`Xác suất thực nghiệm: ${fr(k,n)} = ${rq8(k,n)}.`,.25]]),ptxt([[`Xác suất lấy được bi đỏ xấp xỉ ${rq8(k,n)}, nên số bi đỏ ≈ ${N}·${rq8(k,n)} = ${R}.`,.25],[`Số bi xanh ≈ ${N} − ${R} = ${N-R}.`,.25]])],chk:()=>R*n===N*k}}
});

/* ===================== Bài 33: Hai tam giác đồng dạng ===================== */
const tri8s=r=>{for(;;){const a=r.int(3,12),b=r.int(3,12),c=r.int(3,12);if(a+b>c&&b+c>a&&a+c>b&&new Set([a,b,c]).size===3)return[a,b,c]}};
TLN8x('t8n-33-side',9,'TH',[33],r=>{
  for(;;){const [a,b,c]=tri8s(r),k=r.pick([2,3,4,1.5,2.5]),t=r.chance(.5),u=t?b*k:a*k;if(!Number.isInteger(c*k)||!Number.isInteger(u))continue;
    return{kind:'tln',stem:`Cho ${I('ΔA′B′C′')} ∽ ${I('ΔABC')}, biết ${I('AB')} = ${c} cm, ${I('BC')} = ${a} cm, ${I('CA')} = ${b} cm và ${I('A′B′')} = ${fmt(c*k)} cm. Tính độ dài ${t?I('C′A′'):I('B′C′')} (đơn vị: cm).`,ans:u,unit:'cm',
      sol:`Tỉ số đồng dạng k = ${fr("A′B′",'AB')} = ${fmt(c*k)} : ${c} = ${fmt(k)}. ${t?`C′A′ = ${fmt(k)}·${b}`:`B′C′ = ${fmt(k)}·${a}`} = ${u} (cm).`,chk:()=>true}}
});
TLN8x('t8n-33-chain',9,'TH',[33],r=>{
  for(;;){const k1=r.pick([2,3,4]),k2=r.pick([2,3,1.5,2.5]),m=r.int(2,9),t=r.chance(.5),v=t?k1*k2*m:k1*k2;if(!Number.isInteger(v)||v>99)continue;
    return t?{kind:'tln',stem:`Cho ${I('ΔABC')} ∽ ${I('ΔDEF')} theo tỉ số ${k1} và ${I('ΔDEF')} ∽ ${I('ΔMNP')} theo tỉ số ${fmt(k2)}. Biết ${I('MN')} = ${m} cm, tính độ dài ${I('AB')} (đơn vị: cm).`,ans:v,unit:'cm',
      sol:`DE = ${fmt(k2)}·MN = ${fmt(k2*m)} (cm); AB = ${k1}·DE = ${v} (cm). (ΔABC ∽ ΔMNP theo tỉ số ${k1}·${fmt(k2)} = ${fmt(k1*k2)}.)`,chk:()=>true}
      :{kind:'tln',stem:`Cho ${I('ΔABC')} ∽ ${I('ΔDEF')} theo tỉ số ${k1} và ${I('ΔDEF')} ∽ ${I('ΔMNP')} theo tỉ số ${fmt(k2)}. Tam giác ${I('ABC')} đồng dạng với tam giác ${I('MNP')} theo tỉ số bằng bao nhiêu?`,ans:v,unit:'',
      sol:`${fr('AB','MN')} = ${fr('AB','DE')}·${fr('DE','MN')} = ${k1}·${fmt(k2)} = ${v}.`,chk:()=>true}}
});
TL8x('tl8n-33-par',9,'VD','geo',[33],r=>{
  for(;;){const AB=r.int(6,15),AM=r.int(2,AB-2),AC=r.int(6,15),BC=r.int(6,15);if(AB+AC<=BC||AB+BC<=AC||AC+BC<=AB)continue;const k=AM/AB,MN=BC*k,AN=AC*k;if(!Number.isInteger(MN*10)||!Number.isInteger(AN*10)||String(fmt(MN)).length>4)continue;
    return{kind:'tl',title:'Hai tam giác đồng dạng',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${AB} cm, ${I('AC')} = ${AC} cm, ${I('BC')} = ${BC} cm. Trên cạnh ${I('AB')} lấy điểm ${I('M')} sao cho ${I('AM')} = ${AM} cm; qua ${I('M')} kẻ đường thẳng song song với ${I('BC')}, cắt ${I('AC')} tại ${I('N')}. Chứng minh ${I('ΔAMN')} ∽ ${I('ΔABC')} và tìm tỉ số đồng dạng.`},{pts:.5,html:`Tính độ dài ${I('MN')}, ${I('AN')} và chu vi tam giác ${I('AMN')}.`}],
      sol:[ptxt([[`MN ∥ BC (M ∈ AB, N ∈ AC) nên ΔAMN ∽ ΔABC (định lí về đường thẳng song song với một cạnh của tam giác).`,.25],[`Tỉ số đồng dạng: ${fr('AM','AB')} = ${rq8(AM,AB)}.`,.25]]),
        ptxt([[`MN = ${BC}·${rq8(AM,AB)} = ${fmt(MN)} (cm); AN = ${AC}·${rq8(AM,AB)} = ${fmt(AN)} (cm).`,.25],[`Chu vi tam giác AMN: ${AM} + ${fmt(MN)} + ${fmt(AN)} = ${fmt(AM+MN+AN)} (cm).`,.25]])],chk:()=>Number.isInteger(Math.round((AM+MN+AN)*10)/10*10)}}
});
TL8x('tl8n-33-perim',9,'TH','geo',[33],r=>{
  for(;;){const [a,b,c]=tri8s(r),k=r.pick([2,3,1.5,2.5]),A=a*k,B=b*k,C=c*k;if(![A,B,C].every(Number.isInteger))continue;
    return{kind:'tl',title:'Hai tam giác đồng dạng',parts:[{pts:.5,html:`Cho ${I('ΔDEF')} ∽ ${I('ΔABC')}, biết ${I('AB')} = ${c} cm, ${I('BC')} = ${a} cm, ${I('CA')} = ${b} cm và ${I('DE')} = ${C} cm. Tìm tỉ số đồng dạng và tính độ dài ${I('EF')}, ${I('FD')}.`},{pts:.5,html:`Tính tỉ số chu vi của tam giác ${I('DEF')} và tam giác ${I('ABC')}.`}],
      sol:[ptxt([[`Tỉ số đồng dạng: k = ${fr('DE','AB')} = ${C} : ${c} = ${fmt(k)}.`,.25],[`EF = ${fmt(k)}·${a} = ${A} (cm); FD = ${fmt(k)}·${b} = ${B} (cm).`,.25]]),
        ptxt([[`Chu vi ΔDEF: ${C} + ${A} + ${B} = ${A+B+C} (cm); chu vi ΔABC: ${a+b+c} (cm).`,.25],[`Tỉ số chu vi: ${A+B+C} : ${a+b+c} = ${fmt(k)}, bằng tỉ số đồng dạng.`,.25]])],chk:()=>(A+B+C)===k*(a+b+c)}}
});

/* ===================== Bài 37: Hình đồng dạng ===================== */
N8x('m8n-37-homo',9,'NB',[37],r=>{
  const k=r.pick([2,3,4,5]),t=r.chance(.5),X=t?`${I('OA′')} = ${k}${I('OA')}`:`${I('A′B′')} = ${k}${I('AB')}`;
  return mkTxt(r,{stem:`Hình ${I('H′')} là hình đồng dạng phối cảnh của hình ${I('H')} với tâm ${I('O')}, tỉ số ${k}. Điểm ${I('A′')}, ${I('B′')} của ${I('H′')} lần lượt tương ứng với điểm ${I('A')}, ${I('B')} của ${I('H')}. Khẳng định nào sau đây đúng?`,correct:X,
    wrongs:t?[`${I('OA')} = ${k}${I('OA′')}`,`${I('OA′')} = ${k*k}${I('OA')}`,`${I('AA′')} = ${k}${I('OA')}`]:[`${I('AB')} = ${k}${I('A′B′')}`,`${I('A′B′')} = ${k*k}${I('AB')}`,`${I('A′B′')} = ${I('AB')} + ${k}`],
    sol:`Trong phép đồng dạng phối cảnh tâm O, tỉ số k: A′ nằm trên tia OA với OA′ = k·OA, và mỗi đoạn thẳng của H′ bằng k lần đoạn tương ứng của H.`,chk:()=>true});
});
N8x('m8n-37-scale',9,'TH',[37],r=>{
  for(;;){const n=r.pick([50,100,200,250,500]),h=r.int(10,80),v=h*100/n;if(!Number.isInteger(v*10))continue;
    return mkNum(r,{stem:`Một mô hình toà nhà được làm theo tỉ lệ 1 : ${n} (mô hình đồng dạng với toà nhà thật). Toà nhà thật cao ${h} m. Chiều cao của mô hình là`,correct:v,f:x=>`${fmt(x)} cm`,cands:[h*n/100,v*10,v/10,h/n*1000].filter(x=>x>0&&Number.isInteger(x*10)),ok:x=>x>0,
      sol:`${h} m = ${h*100} cm. Chiều cao mô hình: ${h*100} : ${n} = ${fmt(v)} (cm).`,chk:()=>Math.abs(v*n-h*100)<1e-9})}
});
N8x('m8n-37-perim',9,'TH',[37],r=>{
  const k=r.pick([2,3,4,5]),a=r.int(2,9),b=r.int(2,9),c=r.int(Math.abs(a-b)+1,a+b-1),P=a+b+c,t=r.chance(.5);
  return mkNum(r,{stem:t?`Tam giác ${I('A′B′C′')} đồng dạng với tam giác ${I('ABC')} theo tỉ số ${k}. Biết ${I('AB')} = ${a} cm, ${I('BC')} = ${b} cm, ${I('CA')} = ${c} cm. Chu vi tam giác ${I('A′B′C′')} là`:`Tam giác ${I('A′B′C′')} đồng dạng với tam giác ${I('ABC')} theo tỉ số ${k}. Biết ${I('A′B′')} = ${k*a} cm, ${I('B′C′')} = ${k*b} cm, ${I('C′A′')} = ${k*c} cm. Chu vi tam giác ${I('ABC')} là`,correct:t?k*P:P,f:x=>`${fmt(x)} cm`,cands:t?[P,k*k*P,P+k,k*P+k]:[k*P,P*k*k,P+k,2*P],ok:x=>x>0,
    sol:t?`Mỗi cạnh của tam giác ${I('A′B′C′')} bằng ${k} lần cạnh tương ứng: ${k*a} + ${k*b} + ${k*c} = ${k*P} (cm).`:`Mỗi cạnh của tam giác ${I('ABC')} bằng ${fr(1,k)} cạnh tương ứng: ${a} + ${b} + ${c} = ${P} (cm).`,chk:()=>true});
});
N8x('m8n-37-which',9,'NB',[37],r=>{
  const TR=['Hai tam giác đều','Hai hình vuông','Hai hình tròn','Hai lục giác đều'],FA=['Hai hình chữ nhật','Hai hình thoi','Hai tam giác cân','Hai hình bình hành','Hai hình thang cân'];
  const t=r.chance(.6);
  return mkTxt(r,{stem:t?'Cặp hình nào sau đây luôn đồng dạng với nhau?':'Cặp hình nào sau đây không phải lúc nào cũng đồng dạng với nhau?',correct:r.pick(t?TR:FA),wrongs:r.shuffle(t?FA:TR),
    sol:'Hai tam giác đều, hai hình vuông, hai hình tròn, hai lục giác đều luôn có cùng hình dạng (chỉ khác kích thước) nên luôn đồng dạng. Hai hình chữ nhật, hai hình thoi, hai tam giác cân… có thể có tỉ số các cạnh hoặc các góc khác nhau.',chk:()=>true});
});
TLN8x('t8n-37-dist',9,'TH',[37],r=>{
  const k=r.pick([2,3,4,1.5,2.5]),a=r.int(2,12)*2,t=r.int(0,2),OA2=a*k,v=[OA2,OA2-a,a][t];
  const q=[`độ dài ${I('OA′')}`,`độ dài ${I('AA′')}`,`độ dài ${I('OA')}`][t];
  return{kind:'tln',stem:t<2?`Hình ${I('H′')} là hình đồng dạng phối cảnh của hình ${I('H')} với tâm ${I('O')}, tỉ số ${fmt(k)}; điểm ${I('A′')} tương ứng với điểm ${I('A')}. Biết ${I('OA')} = ${a} cm, tính ${q} (đơn vị: cm).`:`Hình ${I('H′')} là hình đồng dạng phối cảnh của hình ${I('H')} với tâm ${I('O')}, tỉ số ${fmt(k)}; điểm ${I('A′')} tương ứng với điểm ${I('A')}. Biết ${I('OA′')} = ${fmt(OA2)} cm, tính ${q} (đơn vị: cm).`,ans:v,unit:'cm',
    sol:t===0?`OA′ = ${fmt(k)}·${a} = ${fmt(OA2)} (cm).`:t===1?`OA′ = ${fmt(k)}·${a} = ${fmt(OA2)} (cm); A′ nằm trên tia OA nên AA′ = OA′ − OA = ${fmt(OA2-a)} (cm).`:`OA = OA′ : ${fmt(k)} = ${a} (cm).`,chk:()=>Number.isInteger(v*10)};
});
TLN8x('t8n-37-model',9,'TH',[37],r=>{
  for(;;){const n=r.pick([100,200,250,400,500]),h=r.int(5,40),v=h*n/100;if(!Number.isInteger(v)||v>999)continue;
    return{kind:'tln',stem:`Một mô hình con tàu được làm đồng dạng với con tàu thật theo tỉ lệ 1 : ${n}. Mô hình dài ${h} cm. Con tàu thật dài bao nhiêu mét?`,ans:v,unit:'m',
      sol:`Chiều dài tàu thật: ${h}·${n} = ${h*n} (cm) = ${v} m.`,chk:()=>v*100===h*n}}
});
DS8x('ds8n-37-homo',9,'TH',[37],r=>{
  const k=r.pick([2,3]),a=r.int(2,8),S=r.int(3,12);
  return mkDS(r,{stem:`Tam giác ${I('A′B′C′')} là hình đồng dạng phối cảnh của tam giác ${I('ABC')} với tâm ${I('O')}, tỉ số ${k}. Biết ${I('OA')} = ${a} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('OA′')} = ${k*a} cm.`,f:`${I('OA′')} = ${a+k} cm.`,why:`OA′ = ${k}·OA = ${k*a} (cm).`},
    {t:`${I('A′B′')} = ${k}${I('AB')}.`,f:`${I('AB')} = ${k}${I('A′B′')}.`,why:'Mỗi đoạn thẳng của hình mới bằng k lần đoạn tương ứng.'},
    {t:`${ANG('B′A′C′')} = ${ANG('BAC')}.`,f:`${ANG('B′A′C′')} = ${k}${ANG('BAC')}.`,why:'Phép đồng dạng phối cảnh giữ nguyên số đo góc.'},
    {t:`Nếu ${I('BC')} = ${S} cm thì ${I('B′C′')} = ${S*k} cm.`,f:`Nếu ${I('BC')} = ${S} cm thì ${I('B′C′')} = ${S+k} cm.`,why:`B′C′ = ${k}·BC = ${S*k} (cm).`}],chk:()=>true});
});
TL8x('tl8n-37-map',9,'TH','real',[37],r=>{
  for(;;){const n=r.pick([1000,2000,5000,10000]),a=r.int(2,12),b=r.int(2,12),A=a*n/100,B=b*n/100,S=A*B;if(a===b||S>1e7)continue;
    return{kind:'tl',title:'Hình đồng dạng trong thực tiễn',parts:[{pts:.5,html:`Trên bản đồ tỉ lệ 1 : ${nv(n)}, một khu đất hình chữ nhật có kích thước ${a} cm × ${b} cm. Tính các kích thước thật của khu đất (đơn vị: m).`},{pts:.5,html:`Tính diện tích thật của khu đất và cho biết diện tích thật gấp bao nhiêu lần diện tích trên bản đồ.`}],
      sol:[ptxt([[`Chiều thứ nhất: ${a}·${nv(n)} = ${nv(a*n)} (cm) = ${nv(A)} m.`,.25],[`Chiều thứ hai: ${b}·${nv(n)} = ${nv(b*n)} (cm) = ${nv(B)} m.`,.25]]),
        ptxt([[`Diện tích thật: ${nv(A)}·${nv(B)} = ${nv(S)} (m²).`,.25],[`Diện tích trên bản đồ: ${a}·${b} = ${a*b} (cm²); diện tích thật: ${nv(a*n)}·${nv(b*n)} (cm²), gấp ${nv(n)}·${nv(n)} = ${nv(n*n)} lần.`,.25]])],chk:()=>true}}
});
TLN8x('t8n-37-photo',9,'VD',[37],r=>{
  for(;;){const k=r.pick([2,3,4,5]),a=r.int(4,15),b=r.int(4,15),t=r.chance(.5);if(a>=b)continue;
  return t?{kind:'tln',stem:`Một bức ảnh hình chữ nhật kích thước ${a} cm × ${b} cm được phóng to thành bức ảnh đồng dạng với nó, chiều rộng bức ảnh mới là ${k*a} cm. Tính chiều dài bức ảnh mới (đơn vị: cm).`,ans:k*b,unit:'cm',sol:`Tỉ số đồng dạng: ${k*a} : ${a} = ${k}. Chiều dài mới: ${b}·${k} = ${k*b} (cm).`,chk:()=>true}
    :{kind:'tln',stem:`Hình chữ nhật ${I('A′B′C′D′')} đồng dạng với hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${b} cm, ${I('BC')} = ${a} cm. Biết ${I('A′B′')} = ${k*b} cm, tính chu vi hình chữ nhật ${I('A′B′C′D′')} (đơn vị: cm).`,ans:2*k*(a+b),unit:'cm',sol:`Tỉ số đồng dạng: ${k*b} : ${b} = ${k}; ${I('B′C′')} = ${k*a} cm. Chu vi: 2·(${k*b} + ${k*a}) = ${2*k*(a+b)} (cm).`,chk:()=>true}}
});
