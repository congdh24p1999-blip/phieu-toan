/* ================================================================
   LỚP 6 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   (đối chiếu bản quét SGK Toán 6 tập 2) cho các bài lặp dạng trên 15%
   (đợt 12/2026), học kì II: Bài 23 – 25, 27 – 30, 32 – 43.
   Ghép sau core06f.js (dùng N6x, frN, qAdd, qSub, qMul, qDiv, mix6, qhx, fq6, dec).
   ================================================================ */
const dz6=(v,k)=>dec(v,k);                       /* số thập phân dấu phẩy, k chữ số sau dấu phẩy */
const d6=c=>{const k=c%100===0?0:(c%10===0?1:2);return dz6(c/100,k)};   /* c: số nguyên phần trăm (đơn vị 0,01) */
const fz6=(a,b)=>b<0?`${fr(a,MINUS+(-b))}`:(a<0?MINUS+fr(-a,b):fr(a,b));

/* ===================== Bài 23: Mở rộng khái niệm phân số. Phân số bằng nhau ===================== */
N6x('m6g-23-div',6,'NB',[23],r=>{
  const a=r.nz(-9,9),b=r.nz(-9,9);if(Math.abs(b)===1||Math.abs(a)===Math.abs(b))return T.nlc['m6g-23-div'].gen(r);
  return mkTxt(r,{stem:`Kết quả của phép chia ${pz(a)} : ${pz(b)} được viết dưới dạng phân số là`,correct:fr(sg(a),sg(b)),wrongs:[fr(sg(b),sg(a)),fr(sg(-a),sg(b)),fr(sg(a),sg(-b))].filter(x=>x!==fr(sg(a),sg(b))),
    sol:`Phép chia ${sg(a)} cho ${sg(b)} được viết là ${fr(sg(a),sg(b))}.`,chk:()=>Math.abs(a)!==Math.abs(b)});
});
N6x('m6g-23-x',6,'TH',[23],r=>{
  for(;;){const a=r.nz(-9,9),b=r.int(2,9),k=r.nz(-5,5);if(Math.abs(k)===1||gcd(Math.abs(a),b)!==1)continue;const c=a*k,d=b*k;
    return mkNum(r,{stem:`Số nguyên ${I('x')} thoả mãn ${fr(sg(a),b)} = ${fr(sg(c),I('x'))} là`,correct:d,cands:[-d,b,c,d+b],ok:()=>true,f:sg,sol:`${sg(a)}·x = ${b}·${pz(c)} nên x = ${sg(b*c)} : ${pz(a)} = ${sg(d)}.`,chk:()=>a*d===b*c})}
});
N6x('m6g-23-pos',6,'NB',[23],r=>{
  const a=r.nz(-9,9),b=r.int(2,9);if(gcd(Math.abs(a),b)!==1)return T.nlc['m6g-23-pos'].gen(r);
  return mkTxt(r,{stem:`Phân số ${fr(sg(a),sg(-b))} bằng phân số nào sau đây?`,correct:fr(sg(-a),b),wrongs:[fr(sg(a),b),fr(b,sg(-a)),fr(sg(-b),sg(a))],sol:`Nhân cả tử và mẫu với −1: ${fr(sg(a),sg(-b))} = ${fr(sg(-a),b)}.`,chk:()=>true});
});
N6x('m6g-23-part',6,'NB',[23],r=>{
  const b=r.int(4,12),a=r.int(1,b-1),k=r.chance(.5)?'hình chữ nhật':'hình tròn';if(2*a===b)return T.nlc['m6g-23-part'].gen(r);
  return mkTxt(r,{stem:`Một ${k} được chia thành ${b} phần bằng nhau, tô màu ${a} phần. Phân số biểu thị phần đã tô màu là`,correct:fr(a,b),wrongs:[fr(b,a),fr(b-a,b),fr(a,b-a)].filter(x=>x!==fr(a,b)),sol:`Tô ${a} trong ${b} phần bằng nhau: ${fr(a,b)}.`,chk:()=>2*a!==b});
});
DS6x('ds6g-23-prop',6,'TH',[23],r=>{
  for(;;){const a=r.int(1,9),b=r.int(2,9),k=r.int(2,6),n=r.nz(-9,9);if(gcd(a,b)!==1||a===b)continue;
    return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
      {t:`${fr(a,b)} = ${fr(a*k,b*k)}.`,f:`${fr(a,b)} = ${fr(a+k,b+k)}.`,why:`Nhân cả tử và mẫu với ${k}.`},
      {t:`${fr(sg(-a*k),b*k)} rút gọn được ${fr(sg(-a),b)}.`,f:`${fr(sg(-a*k),b*k)} rút gọn được ${fr(a,b)}.`,why:`Chia cả tử và mẫu cho ${k}.`},
      {t:`Số nguyên ${sg(n)} viết được dưới dạng phân số ${fr(sg(n),1)}.`,f:`Số nguyên ${sg(n)} không viết được dưới dạng phân số.`,why:'Mọi số nguyên n đều viết được là n/1.'},
      {t:`${fr(a,b)} = ${fr(a*k,b*k)} vì ${a}·${b*k} = ${b}·${a*k}.`,f:`${fr(a,b)} = ${fr(b,a)} vì ${a}·${a} = ${b}·${b}.`,why:'a/b = c/d khi a·d = b·c.'}],chk:()=>true})}
});
TLN6x('t6g-23-simp',6,'TH',[23],r=>{
  for(;;){const a=r.int(1,12),b=r.int(2,15),k=r.int(3,12);if(gcd(a,b)!==1||a===b)continue;
    return{kind:'tln',stem:`Rút gọn phân số ${fr(a*k,b*k)} về phân số tối giản ${fr(I('a'),I('b'))} (${I('a')}, ${I('b')} > 0). Tính ${I('a')} + ${I('b')}.`,ans:a+b,unit:'',
      sol:`ƯCLN(${a*k}, ${b*k}) = ${k}: ${fr(a*k,b*k)} = ${fr(a,b)}. Vậy a + b = ${a+b}.`,chk:()=>true}}
});
TL6x('tl6g-23-eq',6,'TH','alg',[23],r=>{
  for(;;){const a=r.int(2,9),d=r.int(2,9),b=r.int(2,9),c=a*d/b;if(!Number.isInteger(c)||a===b||a===c||new Set([a,b,c,d]).size<4)continue;const m=r.int(2,6),n=r.int(2,9),p=r.int(2,12);if(gcd(n,p)!==1)continue;
    return{kind:'tl',title:'Phân số bằng nhau',parts:[{pts:.5,html:`Từ đẳng thức ${a}·${d} = ${b}·${c}, hãy lập hai cặp phân số bằng nhau.`},{pts:.5,html:`Rút gọn phân số ${fr(sg(-n*m),p*m)} và tìm số nguyên ${I('x')} để ${fr(I('x'),p*2)} = ${fr(sg(-n),p)}.`}],
      sol:[ptxt([[`${fr(a,b)} = ${fr(c,d)}.`,.25],[`${fr(a,c)} = ${fr(b,d)}.`,.25]]),ptxt([[`${fr(sg(-n*m),p*m)} = ${fr(sg(-n),p)}.`,.25],[`x = ${sg(-2*n)}.`,.25]])],chk:()=>a*d===b*c}}
});

/* ===================== Bài 24: So sánh phân số. Hỗn số dương ===================== */
N6x('m6g-24-lcm',6,'TH',[24],r=>{
  const m=r.pick([4,6,8,9,10,12,15]),n=r.pick([3,4,6,8,10,14,15,18].filter(x=>x!==m)),L=lcm6(m,n);
  return mkNum(r,{stem:`Mẫu chung nhỏ nhất khi quy đồng mẫu hai phân số ${fr(1,m)} và ${fr(sg(-1),n)} là`,correct:L,cands:[m*n,m+n,Math.max(m,n),2*L].filter(x=>x!==L),sol:`BCNN(${m}, ${n}) = ${L}.`,chk:()=>true});
});
N6x('m6g-24-sport',6,'TH',[24],r=>{
  for(;;){const qs=[fq6(r,{ds:[3,4,5,6,8,9]}),fq6(r,{ds:[3,4,5,6,8,9]}),fq6(r,{ds:[3,4,5,6,8,9]})];const v=qs.map(qv6);if(new Set(v).size<3||v.reduce((a,b)=>a+b,0)>1)continue;
    const S=['bóng bàn','bóng đá','bóng chuyền'],k=v.indexOf(Math.max(...v));
    return mkTxt(r,{stem:`Lớp 6A có ${fr(qs[0][0],qs[0][1])} số học sinh thích bóng bàn, ${fr(qs[1][0],qs[1][1])} số học sinh thích bóng đá và ${fr(qs[2][0],qs[2][1])} số học sinh thích bóng chuyền. Môn được yêu thích nhất là`,correct:S[k],wrongs:[...S.filter((_,i)=>i!==k),'cả ba môn như nhau'],
      sol:`Quy đồng mẫu rồi so sánh: phân số lớn nhất là ${fr(qs[k][0],qs[k][1])}.`,chk:()=>true})}
});
N6x('m6g-24-mass',6,'TH',[24],r=>{
  for(;;){const p=fq6(r,{ds:[5,7,9,11,13,15],big:true}),q=fq6(r,{ds:[4,6,8,10,12],big:true});if(qv6(p)===qv6(q))continue;const t=r.chance(.5),big=qv6(p)>qv6(q);
    const A=`${fr(p[0],p[1])} kg`,B=`${fr(q[0],q[1])} kg`,ok=t?(big?A:B):(big?B:A);
    return mkTxt(r,{stem:`Khối lượng nào ${t?'lớn':'nhỏ'} hơn: ${A} hay ${B}?`,correct:ok,wrongs:[ok===A?B:A,'Hai khối lượng bằng nhau','Không so sánh được'],sol:`Quy đồng: ${fr(p[0]*q[1],p[1]*q[1])} và ${fr(q[0]*p[1],p[1]*q[1])}.`,chk:()=>true})}
});
TLN6x('t6g-24-mix',6,'NB',[24],r=>{
  const n=r.int(1,9),b=r.int(2,9),a=r.int(1,b-1);if(gcd(a,b)!==1)return T.tln['t6g-24-mix'].gen(r);
  return{kind:'tln',stem:`Viết hỗn số ${mix6(n,a,b)} dưới dạng phân số ${fr(I('m'),b)}. Tìm ${I('m')}.`,ans:n*b+a,unit:'',sol:`${mix6(n,a,b)} = ${fr(`${n}·${b} + ${a}`,b)} = ${fr(n*b+a,b)}.`,chk:()=>true};
});
TLN6x('t6g-24-between',6,'VD',[24],r=>{
  const m=r.pick([12,24,36]),p=[1,r.int(2,3)],q=[r.int(2,3),4];const lo=p[0]/p[1],hi=q[0]/q[1];if(hi<=lo)return T.tln['t6g-24-between'].gen(r);
  const xs=[...Array(m).keys()].filter(x=>x/m>lo&&x/m<hi);
  return{kind:'tln',stem:`Có bao nhiêu phân số có mẫu bằng ${m}, tử là số tự nhiên, lớn hơn ${fr(p[0],p[1])} và nhỏ hơn ${fr(q[0],q[1])}?`,ans:xs.length,unit:'',
    sol:`Quy đồng: ${fr(p[0],p[1])} = ${fr(m*p[0]/p[1],m)}, ${fr(q[0],q[1])} = ${fr(m*q[0]/q[1],m)}. Tử số x thoả mãn ${m*p[0]/p[1]} < x < ${m*q[0]/q[1]}: có ${xs.length} phân số.`,chk:()=>Number.isInteger(m*p[0]/p[1])&&Number.isInteger(m*q[0]/q[1])};
});
DS6x('ds6g-24-qd',6,'TH',[24],r=>{
  for(;;){const p=fq6(r,{ds:[3,4,5,6,8,9],neg:true}),q=fq6(r,{ds:[3,4,5,6,8,9],neg:true});if(p[1]===q[1]||qv6(p)===qv6(q))continue;const L=lcm6(p[1],q[1]);
    return mkDS(r,{stem:`Cho hai phân số ${qh(p)} và ${qh(q)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mẫu chung nhỏ nhất là ${L}.`,f:`Mẫu chung nhỏ nhất là ${p[1]*q[1]===L?L*2:p[1]*q[1]}.`,why:`BCNN(${p[1]}, ${q[1]}) = ${L}.`},
      {t:`${qh(p)} = ${frN(p[0]*L/p[1],L)}.`,f:`${qh(p)} = ${frN(p[0]*L/p[1]+1,L)}.`,why:`Nhân cả tử và mẫu với ${L/p[1]}.`},
      {t:`${qh(p)} ${qv6(p)>qv6(q)?'>':'<'} ${qh(q)}.`,f:`${qh(p)} ${qv6(p)>qv6(q)?'<':'>'} ${qh(q)}.`,why:'So sánh hai tử sau khi quy đồng.'},
      {t:`${qh(Q(-p[0],p[1]))} là số đối của ${qh(p)}.`,f:`${qh(Q(p[1],p[0]))} là số đối của ${qh(p)}.`,why:'Hai số đối nhau có tổng bằng 0.'}],chk:()=>true})}
});
TL6x('tl6g-24-order',6,'TH','alg',[24],r=>{
  for(;;){const qs=[fq6(r,{neg:true}),fq6(r,{neg:true}),fq6(r,{neg:true}),fq6(r,{neg:true})];if(new Set(qs.map(qv6)).size<4)continue;const s=[...qs].sort((a,b)=>qv6(a)-qv6(b)),L=qs.reduce((m,q)=>lcm6(m,q[1]),1);if(L>120)continue;
    return{kind:'tl',title:'So sánh phân số',parts:[{pts:.5,html:`Quy đồng mẫu các phân số: ${qs.map(qh).join('; ')}.`},{pts:.5,html:'Sắp xếp các phân số đó theo thứ tự tăng dần.'}],
      sol:[ptxt([[`Mẫu chung: ${L}.`,.25],[qs.map(q=>`${qh(q)} = ${frN(q[0]*L/q[1],L)}`).join('; ')+'.',.25]]),ptxt([[`So sánh các tử số: ${s.map(q=>sg(q[0]*L/q[1])).join(' < ')}.`,.25],[`${s.map(qh).join(' < ')}.`,.25]])],chk:()=>true}}
});

/* ===================== Bài 25, 27: Cộng, trừ phân số; hai bài toán về phân số ===================== */
N6x('m6g-25-rest',6,'TH',[25],r=>{
  for(;;){const p=fq6(r,{ds:[2,3,4,5,6]}),q=fq6(r,{ds:[3,4,6,8,10,12]}),s=qAdd(p,q);if(qv6(s)>=1)continue;const rest=qSub(Q(1),s);
    return mkTxt(r,{stem:`Chị Chi dùng ${qh(p)} tháng lương để chi tiêu và ${qh(q)} tháng lương để mua quà biếu bố mẹ. Phần tiền lương còn lại chiếm`,correct:qh(rest),wrongs:uq6([s,qSub(Q(1),p),qSub(Q(1),q),Q(rest[0]+1,rest[1]),Q(rest[0],rest[1]+1),qAdd(rest,Q(1,rest[1]*2))],qh,rest).slice(0,3).map(qh),
      sol:`1 − ${qh(p)} − ${qh(q)} = ${qh(rest)}.`,chk:()=>true})}
});
TLN6x('t6g-25-day',6,'TH',[25],r=>{
  for(;;){const a=r.pick([[1,3],[1,4],[1,6]]),b=r.pick([[1,8],[1,12],[1,24]]),c=r.pick([[3,8],[1,2],[5,12]]);const h=24*(1-a[0]/a[1]-b[0]/b[1]-c[0]/c[1]);if(h<=0||!Number.isInteger(Math.round(h*1e9)/1e9))continue;
    return{kind:'tln',stem:`Mai thấy trong một ngày: ${fr(a[0],a[1])} thời gian dành cho việc học ở trường, ${fr(b[0],b[1])} thời gian cho hoạt động ngoại khoá, ${fr(c[0],c[1])} thời gian cho ăn, ngủ. Thời gian còn lại là bao nhiêu giờ?`,ans:Math.round(h),unit:'giờ',
      sol:`Phần còn lại: 1 − ${fr(a[0],a[1])} − ${fr(b[0],b[1])} − ${fr(c[0],c[1])}; số giờ: 24·(phần còn lại) = ${Math.round(h)} giờ.`,chk:()=>Math.abs(h-Math.round(h))<1e-9}}
});
N6x('m6g-25-opp',6,'NB',[25],r=>{
  const a=r.int(1,9),b=r.int(2,13),t=r.chance(.5);if(gcd(a,b)!==1)return T.nlc['m6g-25-opp'].gen(r);
  const q=t?fr(a,sg(-b)):fr(sg(-a),b);
  return mkTxt(r,{stem:`Số đối của phân số ${q} là`,correct:fr(a,b),wrongs:[fr(sg(-a),b),fr(b,a),fr(sg(-b),a)],sol:`${q} = ${frN(-a,b)} nên số đối là ${fr(a,b)}.`,chk:()=>true});
});
DS6x('ds6g-25-sum',6,'TH',[25],r=>{
  for(;;){const p=fq6(r,{neg:true}),q=fq6(r,{neg:true});if(p[1]===q[1])continue;const S=qAdd(p,q),D=qSub(p,q);if(S[0]===0||D[0]===0)continue;
    return mkDS(r,{stem:`Cho ${I('a')} = ${qh(p)} và ${I('b')} = ${qh(q)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('a')} + ${I('b')} = ${qhx(S)}.`,f:`${I('a')} + ${I('b')} = ${qhx(Q(p[0]+q[0],p[1]+q[1]))}.`,why:'Quy đồng mẫu rồi cộng các tử.'},
      {t:`${I('a')} − ${I('b')} = ${qhx(D)}.`,f:`${I('a')} − ${I('b')} = ${qhx(qSub(q,p))}.`,why:`a − b = a + (−b).`},
      {t:`${I('a')} + ${I('b')} + (${MINUS}${I('a')}) = ${qhx(q)}.`,f:`${I('a')} + ${I('b')} + (${MINUS}${I('a')}) = 0.`,why:'a + (−a) = 0.'},
      {t:`${I('b')} − ${I('a')} là số đối của ${I('a')} − ${I('b')}.`,f:`${I('b')} − ${I('a')} = ${I('a')} − ${I('b')}.`,why:'b − a = −(a − b).'}],chk:()=>!(S[0]===p[0]+q[0]&&S[1]===p[1]+q[1])&&qv6(Q(p[0]+q[0],p[1]+q[1]))!==qv6(S)})}
});
N6x('m6g-27-whole',6,'TH',[27],r=>{
  for(;;){const m=r.int(1,5),n=r.int(m+1,9);if(gcd(m,n)!==1)continue;const N=n*r.int(2,12),a=N/n*m;
    return mkNum(r,{stem:`Biết ${fr(m,n)} của một số bằng ${a}. Số đó là`,correct:N,cands:[a*m/n,a*n,a+n,N+n].filter(x=>Number.isInteger(x)&&x!==N),sol:`Số đó là ${a} : ${fr(m,n)} = ${a}·${fr(n,m)} = ${N}.`,chk:()=>N*m===a*n})}
});
TLN6x('t6g-27-bean',6,'VD',[27],r=>{
  for(;;){const p=r.pick([[1,4],[1,3],[2,5],[1,5]]),q=r.pick([[5,4],[3,2],[5,3],[2,1]]),G=r.int(3,12)*10;const B=G*p[0]/p[1],M=B*q[1]/q[0];if(!Number.isInteger(B)||!Number.isInteger(M))continue;const t=r.chance(.5);
    return{kind:'tln',stem:`Để gói bánh chưng, khối lượng đậu xanh bằng ${fr(p[0],p[1])} khối lượng gạo nếp và gấp ${q[1]===1?q[0]:fr(q[0],q[1])} lần khối lượng thịt ba chỉ. Nếu có ${B} gam đậu xanh thì cần bao nhiêu gam ${t?'gạo nếp':'thịt ba chỉ'}?`,ans:t?G:M,unit:'g',
      sol:t?`Gạo nếp: ${B} : ${fr(p[0],p[1])} = ${G} (g).`:`Thịt: ${B} : ${q[1]===1?q[0]:fr(q[0],q[1])} = ${M} (g).`,chk:()=>true}}
});
DS6x('ds6g-27-book',6,'TH',[27],r=>{
  for(;;){const N=r.int(6,20)*12,p=r.pick([[1,3],[1,4],[1,6],[1,2]]),q=r.pick([[1,2],[2,3],[1,3],[3,4]]);const d1=N*p[0]/p[1],rem=N-d1,d2=rem*q[0]/q[1],d3=rem-d2;if(!Number.isInteger(d2))continue;
    return mkDS(r,{stem:`Một quyển sách dày ${N} trang. Ngày thứ nhất An đọc ${fr(p[0],p[1])} số trang, ngày thứ hai đọc ${fr(q[0],q[1])} số trang còn lại, ngày thứ ba đọc hết phần còn lại. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Ngày thứ nhất An đọc ${d1} trang.`,f:`Ngày thứ nhất An đọc ${d1+p[1]} trang.`,why:`${N}·${fr(p[0],p[1])} = ${d1}.`},
      {t:`Ngày thứ hai An đọc ${d2} trang.`,f:`Ngày thứ hai An đọc ${N*q[0]/q[1]} trang.`,why:`${fr(q[0],q[1])} của ${rem} trang còn lại.`},
      {t:`Ngày thứ ba An đọc ${d3} trang.`,f:`Ngày thứ ba An đọc ${d3+2} trang.`,why:`${rem} − ${d2} = ${d3}.`},
      {t:`Số trang đọc ngày thứ ba bằng ${qh(Q(d3,N))} quyển sách.`,f:`Số trang đọc ngày thứ ba bằng ${qh(Q(d3+N/12,N))} quyển sách.`,why:`${d3} : ${N}.`}],chk:()=>N*q[0]/q[1]!==d2&&d3>0})}
});
TLN6x('t6g-27-salary',6,'TH',[27],r=>{
  const S=r.int(6,15)*1000,p=r.pick([[2,5],[3,5],[1,4],[3,4],[2,3]]),v=S*p[0]/p[1];if(!Number.isInteger(v)||v>9999)return T.tln['t6g-27-salary'].gen(r);
  return{kind:'tln',stem:`Lương tháng của chị Lan là ${nv(S)} nghìn đồng. Chị dùng ${fr(p[0],p[1])} số tiền đó để chi tiêu. Số tiền chị dùng để chi tiêu là bao nhiêu nghìn đồng?`,ans:v,unit:'nghìn đồng',sol:`${nv(S)}·${fr(p[0],p[1])} = ${nv(v)} (nghìn đồng).`,chk:()=>String(v).length<=5};
});

/* ===================== Bài 28 – 30: Số thập phân, tính toán, làm tròn ===================== */
N6x('m6g-28-frac',7,'NB',[28],r=>{
  const k=r.pick([10,100,1000]),a=r.nz(-999,999);if(a%10===0)return T.nlc['m6g-28-frac'].gen(r);const p=String(k).length-1,v=a/k;
  return mkTxt(r,{stem:`Phân số thập phân ${fr(sg(a),nv(k))} được viết dưới dạng số thập phân là`,correct:dz6(v,p),wrongs:[dz6(-v,p),dz6(v*10,Math.max(p-1,0)),dz6(v/10,p+1)],sol:`${fr(sg(a),nv(k))} = ${dz6(v,p)}.`,chk:()=>true});
});
N6x('m6g-28-tofr',7,'NB',[28],r=>{
  const p=r.int(1,3),k=10**p,a=r.nz(-999,999);if(a%10===0||Math.abs(a)<k/10)return T.nlc['m6g-28-tofr'].gen(r);const v=a/k;
  return mkTxt(r,{stem:`Số thập phân ${dz6(v,p)} viết dưới dạng phân số thập phân là`,correct:fr(sg(a),nv(k)),wrongs:[fr(sg(a),nv(k*10)),fr(sg(a),nv(k/10||1)),fr(sg(-a),nv(k))].filter((x,i,s)=>s.indexOf(x)===i&&x!==fr(sg(a),nv(k))).concat([fr(nv(k),sg(a))]),
    sol:`${dz6(v,p)} có ${p} chữ số ở phần thập phân nên bằng ${fr(sg(a),nv(k))}.`,chk:()=>true});
});
N6x('m6g-28-freeze',7,'TH',[28],r=>{
  const v=[[-117,'rượu'],[0,'nước'],[-38.83,'thuỷ ngân'],[-114.2,'ê-te'],[-63.5,'chloroform']];const L=r.shuffle(v).slice(0,3),s=[...L].sort((a,b)=>a[0]-b[0]);
  const sh=x=>x[1],ok=s.map(sh).join('; ');const perms=[[0,2,1],[1,0,2],[2,1,0],[1,2,0]].map(p=>p.map(i=>sh(s[i])).join('; '));
  return mkTxt(r,{stem:`Nhiệt độ đông đặc của ${L.map(x=>`${x[1]} là ${dz6(x[0],String(x[0]).includes('.')?String(x[0]).split('.')[1].length:0)} °C`).join('; ')}. Thứ tự các chất theo nhiệt độ đông đặc từ thấp đến cao là`,correct:ok,wrongs:perms,
    sol:`${s.map(x=>dz6(x[0],String(x[0]).includes('.')?String(x[0]).split('.')[1].length:0)).join(' < ')}.`,chk:()=>true});
});
N6x('m6g-28-cmp',7,'TH',[28],r=>{
  const a=r.int(100,999),b=a+r.int(1,30),A=-a/100,B=-(Math.floor(b/10))/10;if(A===B)return T.nlc['m6g-28-cmp'].gen(r);
  const s1=dz6(A,2),s2=dz6(B,1),big=A>B;
  return mkTxt(r,{stem:'Khẳng định nào sau đây đúng?',correct:big?`${s1} > ${s2}`:`${s1} < ${s2}`,wrongs:[big?`${s1} < ${s2}`:`${s1} > ${s2}`,`${s1} = ${s2}`,`${dz6(-A,2)} ${big?'>':'<'} ${dz6(-B,1)}`],
    sol:`So sánh hai số đối: ${dz6(-A,2)} và ${dz6(-B,1)}; số nào có số đối lớn hơn thì nhỏ hơn.`,chk:()=>true});
});
TLN6x('t6g-28-ints',7,'TH',[28],r=>{
  const a=r.int(11,99)/10,b=r.int(11,99)/10;if(Number.isInteger(a)||Number.isInteger(b))return T.tln['t6g-28-ints'].gen(r);
  const c=Math.floor(b)-Math.ceil(-a)+1;
  return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('x')} thoả mãn ${dz6(-a,1)} < ${I('x')} < ${dz6(b,1)}?`,ans:c,unit:'',sol:`Các số nguyên từ ${sg(Math.ceil(-a))} đến ${Math.floor(b)}: có ${c} số.`,chk:()=>true};
});
DS6x('ds6g-28-part',7,'NB',[28],r=>{
  const n=r.int(1,99),d=r.int(101,999),v=n+d/1000,s=dz6(v,3),D=String(d);if(D[0]===D[1]||d%10===0)return T.ds['ds6g-28-part'].gen(r);
  return mkDS(r,{stem:`Cho số thập phân ${s}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Phần số nguyên là ${n}.`,f:`Phần số nguyên là ${D}.`,why:'Phần đứng trước dấu phẩy.'},
    {t:`Chữ số hàng phần trăm là ${D[1]}.`,f:`Chữ số hàng phần trăm là ${D[0]===D[1]?D[2]:D[0]}.`,why:'Chữ số thứ hai sau dấu phẩy.'},
    {t:`Số đối của ${s} là ${dz6(-v,3)}.`,f:`Số đối của ${s} là ${s}.`,why:'Đổi dấu.'},
    {t:`${s} = ${fr(nv(n*1000+d),nv(1000))}.`,f:`${s} = ${fr(nv(n*1000+d),100)}.`,why:'Ba chữ số ở phần thập phân.'}],chk:()=>D[0]!==D[1]||D[1]!==D[2]});
});
TL6x('tl6g-28-order',7,'TH','alg',[28],r=>{
  const xs=distinctInts(r,5,-999,999).map(x=>x/100);const s=[...xs].sort((a,b)=>a-b);
  return{kind:'tl',title:'Số thập phân',parts:[{pts:.5,html:`Tìm số đối của các số thập phân: ${xs.map(x=>dz6(x,2)).join('; ')}.`},{pts:.5,html:'Sắp xếp các số đã cho theo thứ tự từ bé đến lớn.'}],
    sol:[ptxt([[xs.slice(0,3).map(x=>`${dz6(x,2)} → ${dz6(-x,2)}`).join('; ')+';',.25],[xs.slice(3).map(x=>`${dz6(x,2)} → ${dz6(-x,2)}`).join('; ')+'.',.25]]),ptxt([[`Số âm nhỏ hơn số dương; so sánh số âm qua số đối.`,.25],[`${s.map(x=>dz6(x,2)).join(' < ')}.`,.25]])],chk:()=>true};
});
N6x('m6g-29-mul',7,'TH',[29],r=>{
  const a=r.nz(-99,99),b=r.nz(-9,9),p=a*b;if(a%10===0)return T.nlc['m6g-29-mul'].gen(r);
  return mkTxt(r,{stem:`Kết quả của phép tính ${a<0?'('+dz6(a/10,1)+')':dz6(a/10,1)} · ${b<0?'('+sg(b)+')':b} là`,correct:dz6(p/10,1),wrongs:[dz6(-p/10,1),dz6(p/100,2),dz6(p,0)],sol:`${dz6(Math.abs(a)/10,1)}·${Math.abs(b)} = ${dz6(Math.abs(p)/10,1)}; ${a*b<0?'hai số khác dấu nên kết quả âm':'hai số cùng dấu nên kết quả dương'}.`,chk:()=>true});
});
N6x('m6g-29-add',7,'NB',[29],r=>{
  const a=r.int(101,999),b=r.int(11,99),t=r.chance(.5),v=t?-a+b*10:a-b*10;if(a%10===0||b%10===0||v===0)return T.nlc['m6g-29-add'].gen(r);
  return mkTxt(r,{stem:`Kết quả của phép tính ${t?dz6(-a/100,2)+' + '+dz6(b/10,1):dz6(a/100,2)+' − '+dz6(b/10,1)} là`,correct:dz6(v/100,2),wrongs:[dz6(-v/100,2),dz6((t?-a-b*10:a+b*10)/100,2),dz6((t?-a+b:a-b)/100,2),dz6((v+10)/100,2)].filter((x,i,s)=>s.indexOf(x)===i&&x!==dz6(v/100,2)),
    sol:`= ${dz6(v/100,2)}.`,chk:()=>v!==0&&b*10!==b});
});
TLN6x('t6g-29-temp',7,'TH',[29],r=>{
  const a=r.int(-80,-5),b=r.int(5,80),v=b-a;
  return{kind:'tln',stem:`Nhiệt độ lúc 5 giờ sáng là ${dz6(a/10,1)} °C, lúc 13 giờ là ${dz6(b/10,1)} °C. Nhiệt độ lúc 13 giờ cao hơn lúc 5 giờ bao nhiêu độ C?`,ans:v/10,unit:'°C',sol:`${dz6(b/10,1)} − (${dz6(a/10,1)}) = ${dz6(v/10,1)} (°C).`,chk:()=>String(v/10).length<=4};
});
TLN6x('t6g-29-avg',7,'VD',[29],r=>{
  for(;;){const xs=[r.int(60,95),r.int(60,95),r.int(60,95),r.int(60,95)],S=xs.reduce((a,b)=>a+b,0);if(S%4)continue;const v=S/40;
    return{kind:'tln',stem:`Điểm trung bình các môn của bốn bạn lần lượt là ${xs.map(x=>dz6(x/10,1)).join('; ')}. Tính trung bình cộng điểm của bốn bạn (viết dưới dạng số thập phân).`,ans:v,unit:'',sol:`(${xs.map(x=>dz6(x/10,1)).join(' + ')}) : 4 = ${dz6(S/10,1)} : 4 = ${String(v).replace('.',',')}.`,chk:()=>String(v).length<=4}}
});
DS6x('ds6g-29-ops',7,'TH',[29],r=>{
  const a=r.int(11,99),b=r.int(11,99),c=r.int(2,9);if(a===b||a%10===0||b%10===0)return T.ds['ds6g-29-ops'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${dz6(a/10,1)} + ${dz6(-b/10,1).replace(MINUS,'('+MINUS)}) = ${dz6((a-b)/10,1)}.`,f:`${dz6(a/10,1)} + ${dz6(-b/10,1).replace(MINUS,'('+MINUS)}) = ${dz6((a+b)/10,1)}.`,why:'Cộng hai số khác dấu.'},
    {t:`${dz6(a/10,1)}·10 = ${a}.`,f:`${dz6(a/10,1)}·10 = ${dz6(a/100,2)}.`,why:'Nhân với 10: dời dấu phẩy sang phải một chữ số.'},
    {t:`(${dz6(-a/10,1)})·(${sg(-c)}) = ${dz6(a*c/10,1)}.`,f:`(${dz6(-a/10,1)})·(${sg(-c)}) = ${dz6(-a*c/10,1)}.`,why:'Hai số cùng dấu nên tích dương.'},
    {t:`${dz6(a*c/10,1)} : ${c} = ${dz6(a/10,1)}.`,f:`${dz6(a*c/10,1)} : ${c} = ${dz6(a/100,2)}.`,why:`${dz6(a/10,1)}·${c} = ${dz6(a*c/10,1)}.`}],chk:()=>a!==b});
});
TL6x('tl6g-29-quick',7,'TH','alg',[29],r=>{
  const a=r.int(11,99),b=r.int(11,89),c=100-b,d=r.int(101,999),e=r.int(11,99);
  return{kind:'tl',title:'Tính toán với số thập phân',parts:[{pts:.5,html:`Tính hợp lí: ${dz6(a/10,1)}·${dz6(b/10,1)} + ${dz6(a/10,1)}·${dz6(c/10,1)}.`},{pts:.5,html:`Tính: ${dz6(d/100,2)} − ${dz6(e/10,1)} + ${dz6(-d/100,2).replace(MINUS,'('+MINUS)}).`}],
    sol:[ptxt([[`= ${dz6(a/10,1)}·(${dz6(b/10,1)} + ${dz6(c/10,1)}) = ${dz6(a/10,1)}·10.`,.25],[`= ${a}.`,.25]]),ptxt([[`= (${dz6(d/100,2)} − ${dz6(d/100,2)}) − ${dz6(e/10,1)}.`,.25],[`= ${dz6(-e/10,1)}.`,.25]])],chk:()=>true};
});
N6x('m6g-30-dec',7,'NB',[30],r=>{
  const v=r.int(1000,9999)*10+r.int(1,9),k=r.int(1,2),x=v/1000,t=Math.round(v/10**(3-k)),ok=dz6(t/10**k,k);
  return mkTxt(r,{stem:`Làm tròn số ${dz6(x,3)} đến hàng ${k===1?'phần mười':'phần trăm'}, ta được`,correct:ok,wrongs:[dz6(Math.floor(v/10**(3-k))/10**k,k)===ok?dz6((Math.floor(v/10**(3-k))+1)/10**k,k):dz6(Math.floor(v/10**(3-k))/10**k,k),dz6(Math.round(x),0),dz6(Math.round(v/10**(2-k))/10**(k+1),k+1)],
    sol:`Xét chữ số ngay sau hàng làm tròn để làm tròn lên hoặc xuống: ${ok}.`,chk:()=>v%10!==0});
});
N6x('m6g-30-int',7,'NB',[30],r=>{
  const n=r.int(10000,999999),k=r.pick([10,100,1000]),v=Math.round(n/k)*k;if(n%k===0||n%(k/10)===0&&k>10)return T.nlc['m6g-30-int'].gen(r);
  return mkTxt(r,{stem:`Làm tròn số ${nv(n)} đến hàng ${k===10?'chục':k===100?'trăm':'nghìn'}, ta được`,correct:nv(v),wrongs:[nv(Math.floor(n/k)*k===v?v+k:Math.floor(n/k)*k),nv(Math.round(n/(k*10))*k*10),nv(Math.round(n/(k/10||1))*(k/10||1))].concat([nv(v+2*k),nv(v-2*k)]).filter((x,i,s)=>x!==nv(v)&&s.indexOf(x)===i),
    sol:`Chữ số ngay sau hàng làm tròn là ${Math.floor(n/(k/10))%10}, ${Math.floor(n/(k/10))%10>=5?'làm tròn lên':'giữ nguyên'}: ${nv(v)}.`,chk:()=>n%k!==0});
});
N6x('m6g-30-est',7,'TH',[30],r=>{
  const a=r.int(101,999),b=r.int(101,999),t=r.chance(.5),A=a/10,B=b/10,ra=Math.round(A),rb=Math.round(B),v=t?ra+rb:ra*rb;
  return mkNum(r,{stem:`Làm tròn hai số ${dz6(A,1)} và ${dz6(B,1)} đến hàng đơn vị rồi ước lượng ${t?'tổng':'tích'} của chúng. Kết quả ước lượng là`,correct:v,cands:t?[v+1,v-1,v+10]:[v+ra,v-rb,Math.floor(A)*Math.floor(B)].filter(x=>x!==v),f:nv,
    sol:`${dz6(A,1)} ≈ ${ra}; ${dz6(B,1)} ≈ ${rb}. ${t?'Tổng':'Tích'} ≈ ${nv(v)}.`,chk:()=>true});
});
TLN6x('t6g-30-div',7,'TH',[30],r=>{
  const a=r.int(101,999),b=r.int(3,9),v=Math.round(a/b)/100;if(a%b===0||String(v).length>4)return T.tln['t6g-30-div'].gen(r);
  return{kind:'tln',stem:`Thực hiện phép chia ${dz6(a/100,2)} : ${b} rồi làm tròn kết quả đến hàng phần trăm.`,ans:v,unit:'',sol:`${dz6(a/100,2)} : ${b} = ${dz6(a/b/100,4)}… ≈ ${dz6(v,2)}.`,chk:()=>a%b!==0&&String(v).length<=4};
});
DS6x('ds6g-30-pop',7,'TH',[30],r=>{
  const n=r.int(90000000,99999999),m=Math.round(n/1e6),t=Math.round(n/1e5);
  return mkDS(r,{stem:`Dân số một quốc gia khoảng ${nv(n)} người. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Làm tròn đến hàng triệu được ${nv(m*1e6)}.`,f:`Làm tròn đến hàng triệu được ${nv((m===Math.floor(n/1e6)?m+1:m-1)*1e6)}.`,why:`Chữ số hàng trăm nghìn là ${Math.floor(n/1e5)%10}.`},
    {t:`Làm tròn đến hàng trăm nghìn được ${nv(t*1e5)}.`,f:`Làm tròn đến hàng trăm nghìn được ${nv((t===Math.floor(n/1e5)?t+1:t-1)*1e5)}.`,why:`Chữ số hàng chục nghìn là ${Math.floor(n/1e4)%10}.`},
    {t:`Có thể nói dân số khoảng ${m} triệu người.`,f:`Có thể nói dân số khoảng ${m+10} triệu người.`,why:'Dùng số làm tròn đến hàng triệu.'},
    {t:'Làm tròn một số đến hàng nào thì các chữ số sau hàng đó được thay bằng chữ số 0.',f:'Khi làm tròn số tự nhiên, ta bỏ đi các chữ số sau hàng làm tròn và không thay bằng chữ số 0.',why:'Quy tắc làm tròn số tự nhiên.'}],chk:()=>true});
});
TL6x('tl6g-30-shop',7,'TH','real',[30],r=>{
  const P=[r.int(105,495),r.int(105,495),r.int(105,495)].map(x=>x/10),n=[r.int(1,4),r.int(1,4),r.int(1,4)],est=P.reduce((s,p,i)=>s+Math.round(p)*n[i],0),ex=Math.round(P.reduce((s,p,i)=>s+p*10*n[i],0))/10;
  const L=['bút bi','vở','thước kẻ'];
  return{kind:'tl',title:'Làm tròn và ước lượng',parts:[{pts:.5,html:`Bạn Hà mua ${L.map((x,i)=>`${n[i]} ${x} giá ${dz6(P[i],1)} nghìn đồng/chiếc`).join(', ')}. Làm tròn giá mỗi loại đến hàng đơn vị rồi ước lượng tổng số tiền.`},{pts:.5,html:'Tính số tiền chính xác Hà phải trả và so sánh với số tiền ước lượng.'}],
    sol:[ptxt([[`Giá làm tròn: ${P.map(p=>Math.round(p)).join('; ')} (nghìn đồng).`,.25],[`Ước lượng: ${P.map((p,i)=>`${n[i]}·${Math.round(p)}`).join(' + ')} = ${est} (nghìn đồng).`,.25]]),ptxt([[`Chính xác: ${P.map((p,i)=>`${n[i]}·${dz6(p,1)}`).join(' + ')} = ${dz6(ex,1)} (nghìn đồng).`,.25],[`Chênh lệch ${dz6(Math.abs(est-ex),1)} nghìn đồng.`,.25]])],chk:()=>true};
});

/* ===================== Bài 32 – 35: Điểm, đường thẳng, tia, đoạn thẳng, trung điểm ===================== */
N6x('m6g-32-sym',8,'NB',[32],r=>{
  const P=r.pick(['A','M','K']),d=r.pick(['d','a','m']),t=r.chance(.5);
  return mkTxt(r,{stem:`Điểm ${I(P)} ${t?'thuộc':'không thuộc'} đường thẳng ${I(d)} được kí hiệu là`,correct:`${I(P)} ${t?'∈':'∉'} ${I(d)}`,wrongs:[`${I(P)} ${t?'∉':'∈'} ${I(d)}`,`${I(d)} ${t?'∈':'∉'} ${I(P)}`,`${I(P)} ⊂ ${I(d)}`],sol:`Dùng kí hiệu ${t?'∈':'∉'}.`,chk:()=>true});
});
N6x('m6g-32-three',8,'VD',[32],r=>{
  const n=r.int(5,10),k=r.int(3,4),v=n*(n-1)/2-k*(k-1)/2+1;
  return mkNum(r,{stem:`Cho ${n} điểm, trong đó có đúng ${k} điểm thẳng hàng, ngoài ra không có ba điểm nào khác thẳng hàng. Số đường thẳng đi qua ít nhất hai trong các điểm đó là`,correct:v,cands:[n*(n-1)/2,n*(n-1)/2-k,v+1,n*(n-1)].filter(x=>x!==v),
    sol:`Nếu không có ba điểm thẳng hàng thì có ${n*(n-1)/2} đường thẳng. ${k} điểm thẳng hàng chỉ tạo 1 đường thay cho ${k*(k-1)/2} đường: ${n*(n-1)/2} − ${k*(k-1)/2} + 1 = ${v}.`,chk:()=>true});
});
N6x('m6g-32-par',8,'NB',[32],r=>{
  const t=r.int(0,2),D=[['không có điểm chung nào','song song'],['có đúng một điểm chung','cắt nhau'],['có vô số điểm chung (trùng nhau)','trùng nhau']];
  return mkTxt(r,{stem:`Hai đường thẳng ${D[t][0].replace(' (trùng nhau)','')} được gọi là hai đường thẳng`,correct:D[t][1],wrongs:[...D.filter((_,i)=>i!==t).map(x=>x[1]),'thẳng hàng'],sol:`Hai đường thẳng ${D[t][1]} khi chúng ${D[t][0]}.`,chk:()=>true});
});
TLN6x('t6g-32-inter',8,'TH',[32],r=>{
  const n=r.int(3,12),v=n*(n-1)/2;
  return{kind:'tln',stem:`Vẽ ${n} đường thẳng sao cho hai đường thẳng bất kì đều cắt nhau và không có ba đường thẳng nào cùng đi qua một điểm. Có tất cả bao nhiêu giao điểm?`,ans:v,unit:'',sol:`Mỗi cặp đường thẳng cho một giao điểm: ${n}·${n-1} : 2 = ${v}.`,chk:()=>true};
});
DS6x('ds6g-32-rel',8,'TH',[32],r=>{
  const [A,B,C]=r.shuffle(['A','B','C','M','N']).slice(0,3),d=r.pick(['d','a']);
  return mkDS(r,{stem:`Cho đường thẳng ${I(d)} và ba điểm ${I(A)}, ${I(B)}, ${I(C)}, trong đó ${I(A)}, ${I(B)} thuộc ${I(d)} còn ${I(C)} không thuộc ${I(d)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I(A)} ∈ ${I(d)} và ${I(C)} ∉ ${I(d)}.`,f:`${I(C)} ∈ ${I(d)}.`,why:'Theo giả thiết.'},
    {t:`Ba điểm ${I(A)}, ${I(B)}, ${I(C)} không thẳng hàng.`,f:`Ba điểm ${I(A)}, ${I(B)}, ${I(C)} thẳng hàng.`,why:`Đường thẳng duy nhất qua ${A}, ${B} là ${d}, mà ${C} ∉ ${d}.`},
    {t:`Đường thẳng ${I(A+B)} trùng với đường thẳng ${I(d)}.`,f:`Đường thẳng ${I(A+B)} cắt đường thẳng ${I(d)} tại đúng một điểm.`,why:'Qua hai điểm phân biệt có một và chỉ một đường thẳng.'},
    {t:`Vẽ được đúng 3 đường thẳng đi qua hai trong ba điểm ${I(A)}, ${I(B)}, ${I(C)}.`,f:`Vẽ được đúng 1 đường thẳng đi qua hai trong ba điểm ${I(A)}, ${I(B)}, ${I(C)}.`,why:'Ba điểm không thẳng hàng cho 3 đường thẳng.'}],chk:()=>true});
});
TL6x('tl6g-32-pts',8,'VD','geo',[32],r=>{
  const n=r.int(4,8),v=n*(n-1)/2;
  return{kind:'tl',title:'Điểm và đường thẳng',parts:[{pts:.5,html:`Cho ${n} điểm, không có ba điểm nào thẳng hàng. Vẽ các đường thẳng đi qua từng cặp điểm. Có tất cả bao nhiêu đường thẳng?`},{pts:.5,html:`Vẽ thêm một điểm mới không thẳng hàng với hai điểm bất kì trong ${n} điểm đó. Số đường thẳng tăng thêm bao nhiêu?`}],
    sol:[ptxt([[`Mỗi điểm nối với ${n-1} điểm còn lại; mỗi đường thẳng được tính hai lần.`,.25],[`Số đường thẳng: ${n}·${n-1} : 2 = ${v}.`,.25]]),ptxt([[`Điểm mới nối với mỗi điểm trong ${n} điểm cho một đường thẳng mới.`,.25],[`Tăng thêm ${n} đường thẳng (tổng ${v+n}).`,.25]])],chk:()=>true};
});
N6x('m6g-33-opp',8,'NB',[33],r=>{
  const [A,M,B]=r.shuffle(['A','B','M','N','P']).slice(0,3);
  return mkTxt(r,{stem:`Điểm ${I(M)} nằm giữa hai điểm ${I(A)} và ${I(B)}. Hai tia nào sau đây đối nhau?`,correct:`${I(M+A)} và ${I(M+B)}`,wrongs:[`${I(A+M)} và ${I(A+B)}`,`${I(B+M)} và ${I(B+A)}`,`${I(A+M)} và ${I(B+M)}`],sol:`Hai tia ${M}${A} và ${M}${B} chung gốc ${M} và tạo thành đường thẳng ${A}${B}.`,chk:()=>true});
});
N6x('m6g-33-order',8,'TH',[33],r=>{
  const L=r.shuffle(['A','B','C','D']),i=r.int(0,1),j=r.int(i+2,3),mid=L[r.int(i+1,j-1)];
  const outside=L.filter((_,k)=>k<i||k>j);
  return mkTxt(r,{stem:`Bốn điểm ${L.map(I).join(', ')} nằm trên đường thẳng ${I('xy')} theo đúng thứ tự đó (từ ${I('x')} đến ${I('y')}). Điểm nào nằm giữa hai điểm ${I(L[i])} và ${I(L[j])}?`,correct:I(mid),wrongs:[I(L[i]),I(L[j]),...outside.map(I),'Không có điểm nào'].slice(0,4),sol:`Theo thứ tự trên đường thẳng, ${mid} nằm giữa ${L[i]} và ${L[j]}.`,chk:()=>true});
});
TLN6x('t6g-33-rays',8,'TH',[33],r=>{
  const n=r.int(2,9),t=r.chance(.5);
  return{kind:'tln',stem:t?`Trên đường thẳng ${I('xy')} lấy ${n} điểm phân biệt. Có bao nhiêu tia gốc là một trong các điểm đó và nằm trên ${I('xy')}?`:`Trên đường thẳng ${I('xy')} lấy ${n} điểm phân biệt. Có bao nhiêu cặp tia đối nhau có gốc là một trong các điểm đó?`,ans:t?2*n:n,unit:'',
    sol:`Mỗi điểm là gốc của hai tia đối nhau (về phía x và phía y): ${t?`${2*n} tia`:`${n} cặp`}.`,chk:()=>true};
});
DS6x('ds6g-33-four',8,'TH',[33],r=>{
  const L=r.shuffle(['A','B','C','D']),[a,b,c,d]=L;
  return mkDS(r,{stem:`Bốn điểm ${L.map(I).join(', ')} nằm trên đường thẳng ${I('xy')} theo đúng thứ tự đó. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm ${I(b)} nằm giữa hai điểm ${I(a)} và ${I(d)}.`,f:`Điểm ${I(a)} nằm giữa hai điểm ${I(b)} và ${I(d)}.`,why:'Theo thứ tự các điểm.'},
    {t:`Hai điểm ${I(a)} và ${I(c)} nằm cùng phía đối với điểm ${I(d)}.`,f:`Hai điểm ${I(a)} và ${I(c)} nằm khác phía đối với điểm ${I(d)}.`,why:`${d} ở đầu mút, ${a}, ${c} đều nằm một bên.`},
    {t:`Hai điểm ${I(a)} và ${I(d)} nằm khác phía đối với điểm ${I(c)}.`,f:`Hai điểm ${I(a)} và ${I(d)} nằm cùng phía đối với điểm ${I(c)}.`,why:`${c} nằm giữa ${a} và ${d}.`},
    {t:`Hai tia ${I(b+a)} và ${I(b+c)} là hai tia đối nhau.`,f:`Hai tia ${I(b+a)} và ${I(b+d)} trùng nhau.`,why:`${b} nằm giữa ${a} và ${c}; tia ${b}${d} trùng tia ${b}${c}.`}],chk:()=>true});
});
TLN6x('t6g-34-ruler',8,'TH',[34],r=>{
  const a=r.int(1,8)*10+r.pick([0,5]),L=r.int(20,150),b=a+L;
  return{kind:'tln',stem:`Do thước bị gãy, Việt đặt thước sao cho điểm ${I('A')} trùng với vạch ${dz6(a/10,a%10?1:0)} cm, khi đó điểm ${I('B')} trùng với vạch ${dz6(b/10,b%10?1:0)} cm. Tính độ dài đoạn thẳng ${I('AB')} (đơn vị: cm).`,ans:L/10,unit:'cm',sol:`AB = ${dz6(b/10,b%10?1:0)} − ${dz6(a/10,a%10?1:0)} = ${dz6(L/10,L%10?1:0)} (cm).`,chk:()=>String(L/10).length<=4};
});
TLN6x('t6g-34-steps',8,'TH',[34],r=>{
  const n=r.int(12,30),s=r.pick([5,6,7]),v=n*s/10;
  return{kind:'tln',stem:`Nam bước từ mép tường đầu lớp đến mép tường cuối lớp được đúng ${n} bước chân. Mỗi bước chân dài khoảng 0,${s} m. Lớp học dài khoảng bao nhiêu mét?`,ans:v,unit:'m',sol:`${n}·0,${s} = ${dz6(v,v%1?1:0)} (m).`,chk:()=>String(v).length<=4};
});
N6x('m6g-34-cmp',8,'NB',[34],r=>{
  const a=r.int(20,90),b=a+r.pick([-3,-2,-1,1,2,3]),t=r.chance(.5),A=dz6(a/10,a%10?1:0)+' cm',B=b+' mm',big=a*1>b?'AB':'CD';
  return mkTxt(r,{stem:`Cho ${I('AB')} = ${A} và ${I('CD')} = ${B}. Khẳng định nào sau đây đúng?`,correct:big==='AB'?`${I('AB')} > ${I('CD')}`:`${I('AB')} < ${I('CD')}`,wrongs:[big==='AB'?`${I('AB')} < ${I('CD')}`:`${I('AB')} > ${I('CD')}`,`${I('AB')} = ${I('CD')}`,'Không so sánh được vì khác đơn vị'],sol:`${A} = ${a} mm; so sánh ${a} mm và ${b} mm.`,chk:()=>a!==b&&t!==null});
});
DS6x('ds6g-34-circ',8,'NB',[34],r=>{
  const R=r.int(2,9),a=r.int(1,R-1);
  return mkDS(r,{stem:`Vẽ đường tròn tâm ${I('O')} bán kính ${R} cm; ${I('M')}, ${I('N')} là hai điểm trên đường tròn; điểm ${I('K')} nằm giữa ${I('O')} và ${I('M')} với ${I('OK')} = ${a} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('OM')} = ${I('ON')} = ${R} cm.`,f:`${I('OM')} = ${R} cm, ${I('ON')} = ${R+1} cm.`,why:'Đều là bán kính.'},
    {t:`${I('KM')} = ${R-a} cm.`,f:`${I('KM')} = ${R+a} cm.`,why:`OK + KM = OM nên KM = ${R} − ${a}.`},
    {t:`Hai đoạn thẳng ${I('OM')} và ${I('ON')} bằng nhau.`,f:`${I('OM')} > ${I('ON')}.`,why:'Cùng bằng bán kính.'},
    {t:`Điểm ${I('K')} nằm trên tia ${I('OM')}.`,f:`Điểm ${I('K')} nằm trên tia đối của tia ${I('OM')}.`,why:'K nằm giữa O và M.'}],chk:()=>true});
});
N6x('m6g-34-sum',8,'TH',[34,35],r=>{
  const a=r.int(2,15),b=r.int(2,15),t=r.chance(.5);
  return t?mkNum(r,{stem:`Điểm ${I('M')} nằm giữa hai điểm ${I('A')} và ${I('B')}, ${I('AM')} = ${a} cm, ${I('AB')} = ${a+b} cm. Độ dài đoạn ${I('MB')} là`,correct:b,cands:[a+b,2*a+b,Math.abs(a-b)||a+1,b+1],f:x=>x+' cm',sol:`MB = AB − AM = ${a+b} − ${a} = ${b} (cm).`,chk:()=>true})
    :mkNum(r,{stem:`Trên tia ${I('Ox')} lấy hai điểm ${I('A')}, ${I('B')} sao cho ${I('OA')} = ${a} cm, ${I('OB')} = ${a+b} cm. Độ dài đoạn ${I('AB')} là`,correct:b,cands:[2*a+b,a,b+1,a+b],f:x=>x+' cm',sol:`A nằm giữa O và B: AB = ${a+b} − ${a} = ${b} (cm).`,chk:()=>true});
});
TLN6x('t6g-35-half',8,'TH',[35],r=>{
  const a=r.int(11,99),t=r.chance(.5);
  return{kind:'tln',stem:t?`Trung điểm ${I('I')} của đoạn thẳng ${I('AB')} cách mút ${I('A')} một khoảng ${dz6(a/10,a%10?1:0)} cm. Tính độ dài đoạn thẳng ${I('AB')} (đơn vị: cm).`:`Cho đoạn thẳng ${I('AB')} = ${dz6(a/5,a%5?1:0)} cm, ${I('I')} là trung điểm của ${I('AB')}. Tính ${I('IA')} (đơn vị: cm).`,ans:t?a/5:a/10,unit:'cm',
    sol:t?`AB = 2·IA = ${dz6(a/5,a%5?1:0)} cm.`:`IA = AB : 2 = ${dz6(a/10,a%10?1:0)} cm.`,chk:()=>String(t?a/5:a/10).length<=4};
});
TLN6x('t6g-35-chain',8,'VD',[35],r=>{
  const x=r.int(1,9),t=r.chance(.5);
  return{kind:'tln',stem:`Cho ${I('C')} là trung điểm của đoạn thẳng ${I('AB')}, ${I('D')} là trung điểm của đoạn thẳng ${I('AC')}. Biết ${t?I('CD'):I('DB')} = ${t?x:3*x} cm. Tính độ dài đoạn thẳng ${I('AB')} (đơn vị: cm).`,ans:4*x,unit:'cm',
    sol:`AD = DC = ${x} cm nên AC = ${2*x} cm${t?'':` (DB = DC + CB = ${x} + ${2*x} = ${3*x})`}; AB = 2·AC = ${4*x} cm.`,chk:()=>true};
});
N6x('m6g-35-def',8,'NB',[35],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:`Điểm ${I('M')} là trung điểm của đoạn thẳng ${I('AB')} khi`,correct:`${I('M')} nằm giữa ${I('A')}, ${I('B')} và ${I('MA')} = ${I('MB')}`,wrongs:[`${I('MA')} = ${I('MB')}`,`${I('M')} nằm giữa ${I('A')} và ${I('B')}`,`${I('MA')} + ${I('MB')} = ${I('AB')}`],sol:'Trung điểm nằm giữa hai mút và cách đều hai mút.',chk:()=>t!==null});
});
N6x('m6g-35-om',8,'TH',[35],r=>{
  const a=r.int(1,8),b=a+2*r.int(1,6),m=(a+b)/2;
  return mkNum(r,{stem:`Trên tia ${I('Ox')} lấy hai điểm ${I('A')}, ${I('B')} với ${I('OA')} = ${a} cm, ${I('OB')} = ${b} cm. Gọi ${I('M')} là trung điểm của ${I('AB')}. Độ dài ${I('OM')} là`,correct:m,cands:[(b-a)/2,b-a,a+b,m+1],f:x=>x+' cm',sol:`AB = ${b-a} cm, AM = ${(b-a)/2} cm, OM = OA + AM = ${a} + ${(b-a)/2} = ${m} (cm).`,chk:()=>true});
});
DS6x('ds6g-35-seg',8,'TH',[35],r=>{
  const a=r.int(2,9)*2;
  return mkDS(r,{stem:`Cho đoạn thẳng ${I('AB')} = ${a} cm, ${I('M')} là trung điểm của ${I('AB')}, ${I('N')} là trung điểm của ${I('MB')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AM')} = ${a/2} cm.`,f:`${I('AM')} = ${a} cm.`,why:'AM = AB : 2.'},
    {t:`${I('MN')} = ${a/4} cm.`,f:`${I('MN')} = ${a/2} cm.`,why:'MN = MB : 2.'},
    {t:`${I('AN')} = ${3*a/4} cm.`,f:`${I('AN')} = ${a/4} cm.`,why:`AN = AM + MN.`},
    {t:`${I('M')} nằm giữa ${I('A')} và ${I('N')}.`,f:`${I('N')} nằm giữa ${I('A')} và ${I('M')}.`,why:'Thứ tự trên đoạn: A, M, N, B.'}],chk:()=>true});
});
TL6x('tl6g-35-two',8,'VD','geo',[34,35],r=>{
  const a=r.int(2,8),b=r.int(2,8),AB=a+b,t=a===b;
  return{kind:'tl',title:'Đoạn thẳng và trung điểm',parts:[{pts:.5,html:`Vẽ hai tia đối nhau ${I('Ox')} và ${I('Oy')}. Trên tia ${I('Ox')} lấy điểm ${I('A')} với ${I('OA')} = ${a} cm, trên tia ${I('Oy')} lấy điểm ${I('B')} với ${I('OB')} = ${b} cm. Tính ${I('AB')}.`},{pts:.5,html:`Gọi ${I('M')} là trung điểm của ${I('AB')}. Tính ${I('AM')} và cho biết ${I('O')} có là trung điểm của ${I('AB')} không.`}],
    sol:[ptxt([[`O nằm giữa A và B (hai tia đối nhau).`,.25],[`AB = OA + OB = ${AB} cm.`,.25]]),ptxt([[`AM = ${AB} : 2 = ${dz6(AB/2,AB%2?1:0)} cm.`,.25],[t?`OA = OB và O nằm giữa A, B nên O là trung điểm của AB.`:`OA ≠ OB nên O không là trung điểm của AB.`,.25]])],chk:()=>true};
});

N6x('m6g-33-mid',8,'NB',[33],r=>{
  const L=r.shuffle(['A','B','C','D','E','M','N']).slice(0,4),xs=[0,r.int(2,3),r.int(5,6),r.int(8,9)],i=r.int(0,1),t=r.chance(.5);
  const stem=`Cho bốn điểm ${L.map(I).join(', ')} cùng nằm trên một đường thẳng theo thứ tự như hình vẽ.${fig6Line(L.map((n,k)=>[n,xs[k]]))}`;
  if(t)return mkTxt(r,{stem:stem+`Điểm nằm giữa hai điểm ${I(L[i])} và ${I(L[i+2])} là`,correct:`Điểm ${I(L[i+1])}`,wrongs:[`Điểm ${I(L[i+2])}`,`Điểm ${I(L[i===0?3:0])}`,'Không có điểm nào'],sol:`${L[i+1]} nằm giữa ${L[i]} và ${L[i+2]}.`,chk:()=>true});
  return mkTxt(r,{stem:stem+`Khẳng định nào sau đây đúng?`,correct:`Hai tia ${I(L[1]+L[0])} và ${I(L[1]+L[3])} đối nhau.`,wrongs:[`Hai tia ${I(L[1]+L[0])} và ${I(L[1]+L[2])} trùng nhau.`,`Hai tia ${I(L[0]+L[1])} và ${I(L[3]+L[2])} trùng nhau.`,`Điểm ${I(L[3])} nằm giữa ${I(L[1])} và ${I(L[2])}.`],sol:`${L[1]} nằm giữa ${L[0]} và ${L[3]} nên hai tia ${L[1]}${L[0]} và ${L[1]}${L[3]} đối nhau.`,chk:()=>true});
});
/* ===================== Bài 36, 37: Góc, số đo góc ===================== */
N6x('m6g-36-vertex',8,'NB',[36],r=>{
  const [P,V,Q]=r.shuffle(['M','A','N','E','F']).slice(0,3);
  return mkTxt(r,{stem:`Góc ${I(P+V+Q)} có đỉnh là`,correct:`điểm ${I(V)}`,wrongs:[`điểm ${I(P)}`,`điểm ${I(Q)}`,`đoạn thẳng ${I(P+Q)}`],sol:`Chữ cái ở giữa chỉ đỉnh của góc: đỉnh ${V}, hai cạnh ${V}${P} và ${V}${Q}.`,chk:()=>true});
});
TLN6x('t6g-36-cnt',8,'TH',[36],r=>{
  const n=r.int(3,8),v=n*(n-1)/2;
  return{kind:'tln',stem:`Cho ${n} tia chung gốc ${I('O')}, trong đó không có hai tia nào trùng nhau hoặc đối nhau. Có bao nhiêu góc có hai cạnh là hai trong ${n} tia đó?`,ans:v,unit:'',sol:`Mỗi cặp tia tạo một góc: ${n}·${n-1} : 2 = ${v}.`,chk:()=>true};
});
N6x('m6g-36-flat',8,'NB',[36],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?'Góc bẹt là góc có hai cạnh là':'Trên đường thẳng xy lấy điểm O. Góc xOy là',correct:t?'hai tia đối nhau':'góc bẹt',wrongs:t?['hai tia trùng nhau','hai tia vuông góc','hai đoạn thẳng bằng nhau']:['góc vuông','góc nhọn','góc tù'],sol:'Góc bẹt có hai cạnh là hai tia đối nhau, số đo 180°.',chk:()=>true});
});
const clk6=(h,m)=>{const H=(30*h+m/2)%360,M=6*m;let d=Math.abs(H-M);if(d>180)d=360-d;return{H,M,d}};
TLN6x('t6g-36-clock',8,'VD',[36],r=>{
  for(;;){const h=r.int(1,11),m=r.pick([0,15,30,45]),{H,M,d}=clk6(h,m);if(d===0||d===180)continue;
    const lo=Math.min(H,M),hi=Math.max(H,M),inside=k=>{const a=(k%12)*30;return hi-lo<=180?a>lo&&a<hi:(a>hi||a<lo)};
    if([1,2,3,4,5,6,7,8,9,10,11,12].some(k=>(k%12)*30===H||(k%12)*30===M&&false))continue;
    const c=[1,2,3,4,5,6,7,8,9,10,11,12].filter(k=>inside(k)&&(k%12)*30!==M&&(k%12)*30!==H).length;
    return{kind:'tln',stem:`Lúc ${h} giờ ${m?m+' phút':'đúng'}, có bao nhiêu vạch chỉ số (1, 2, …, 12) trên mặt đồng hồ nằm trong góc tạo bởi kim giờ và kim phút (góc không lớn hơn 180°), không kể vạch trùng với kim?`,ans:c,unit:'',
      sol:`Kim giờ ở vị trí ${dz6(H/30,H%30?1:0)} (tính theo vạch số), kim phút ở vạch ${m/5||12}. Các vạch nằm giữa hai kim (phía góc nhỏ): ${c} vạch.`,chk:()=>true}}
});
DS6x('ds6g-36-ang',8,'TH',[36],r=>{
  const [x,y,z]=r.shuffle(['x','y','z','t']).slice(0,3);
  return mkDS(r,{stem:`Cho góc ${I(x+'O'+y)} khác góc bẹt và tia ${I('O'+z)} nằm trong góc đó; điểm ${I('M')} thuộc tia ${I('O'+z)} (${I('M')} ≠ ${I('O')}). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm ${I('M')} nằm trong góc ${I(x+'O'+y)}.`,f:`Điểm ${I('M')} nằm ngoài góc ${I(x+'O'+y)}.`,why:`Tia O${z} nằm trong góc.`},
    {t:`Góc ${I(x+'O'+y)} có đỉnh ${I('O')}, hai cạnh ${I('O'+x)} và ${I('O'+y)}.`,f:`Góc ${I(x+'O'+y)} có đỉnh ${I(x)}.`,why:'Đỉnh là gốc chung của hai tia.'},
    {t:`Có đúng 3 góc có đỉnh ${I('O')} và hai cạnh là hai trong ba tia ${I('O'+x)}, ${I('O'+y)}, ${I('O'+z)}.`,f:`Có đúng 2 góc có đỉnh ${I('O')} và hai cạnh là hai trong ba tia ${I('O'+x)}, ${I('O'+y)}, ${I('O'+z)}.`,why:`Các góc ${x}O${y}, ${x}O${z}, ${z}O${y}.`},
    {t:`Góc ${I(y+'O'+x)} và góc ${I(x+'O'+y)} là một.`,f:`Góc ${I(y+'O'+x)} khác góc ${I(x+'O'+y)}.`,why:'Đổi thứ tự hai cạnh vẫn là cùng một góc.'}],chk:()=>true});
});
N6x('m6g-37-clockt',8,'TH',[37],r=>{
  const h=r.int(1,11),d=Math.min(30*h,360-30*h),tp=d<90?'góc nhọn':d===90?'góc vuông':d<180?'góc tù':'góc bẹt';
  return mkTxt(r,{stem:`Lúc ${h} giờ đúng, góc tạo bởi kim giờ và kim phút (góc không lớn hơn 180°) là`,correct:tp,wrongs:['góc nhọn','góc vuông','góc tù','góc bẹt'].filter(x=>x!==tp),sol:`Mỗi khoảng giữa hai số liền nhau ứng với 30°; góc là ${d}°, đó là ${tp}.`,chk:()=>true});
});
TLN6x('t6g-37-count',8,'TH',[37],r=>{
  const xs=distinctInts(r,6,5,179);if(xs.includes(90))return T.tln['t6g-37-count'].gen(r);const t=r.chance(.5),c=xs.filter(x=>t?x>90:x<90).length;
  return{kind:'tln',stem:`Cho các góc có số đo: ${xs.map(x=>x+'°').join('; ')}. Có bao nhiêu góc ${t?'tù':'nhọn'}?`,ans:c,unit:'',sol:`Góc ${t?'tù có số đo lớn hơn 90° và nhỏ hơn 180°':'nhọn có số đo lớn hơn 0° và nhỏ hơn 90°'}: ${xs.filter(x=>t?x>90:x<90).map(x=>x+'°').join('; ')||'không có'}.`,chk:()=>!xs.includes(90)};
});
N6x('m6g-37-order',8,'NB',[37],r=>{
  const v=distinctInts(r,3,10,175),N=r.shuffle(['A','B','C','M','N']).slice(0,3),s=[0,1,2].sort((i,j)=>v[i]-v[j]),A=i=>ANG(N[i]);
  const ok=s.map(A).join(' < '),W=[[s[1],s[0],s[2]],[s[2],s[1],s[0]],[s[0],s[2],s[1]]].map(p=>p.map(A).join(' < '));
  return mkTxt(r,{stem:`Cho ${N.map((n,i)=>`${ANG(n)} = ${v[i]}°`).join('; ')}. Khẳng định nào sau đây đúng?`,correct:ok,wrongs:W,sol:`${s.map(i=>v[i]+'°').join(' < ')}.`,chk:()=>true});
});
DS6x('ds6g-37-meas',8,'TH',[37],r=>{
  const a=r.int(10,85),b=r.int(95,175);
  return mkDS(r,{stem:`Cho ${ANG('A')} = ${a}°, ${ANG('B')} = ${b}°, ${ANG('C')} = 90°. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('A')} là góc nhọn.`,f:`${ANG('A')} là góc tù.`,why:`0° < ${a}° < 90°.`},
    {t:`${ANG('B')} là góc tù.`,f:`${ANG('B')} là góc bẹt.`,why:`90° < ${b}° < 180°.`},
    {t:`${ANG('A')} < ${ANG('C')} < ${ANG('B')}.`,f:`${ANG('B')} < ${ANG('C')}.`,why:'So sánh số đo.'},
    {t:'Lúc 3 giờ đúng, kim giờ và kim phút tạo thành một góc bằng góc C.',f:'Lúc 3 giờ đúng, kim giờ và kim phút tạo thành góc bẹt.',why:'3·30° = 90°.'}],chk:()=>true});
});
TL6x('tl6g-37-clock',8,'TH','geo',[36,37],r=>{
  const [h1,h2]=distinctInts(r,2,1,11),d=h=>Math.min(30*h,360-30*h),tp=x=>x<90?'góc nhọn':x===90?'góc vuông':x<180?'góc tù':'góc bẹt';
  return{kind:'tl',title:'Góc trên mặt đồng hồ',parts:[{pts:.5,html:`Lúc ${h1} giờ đúng, kim giờ và kim phút tạo thành góc (không lớn hơn 180°) có số đo bao nhiêu độ? Đó là góc gì?`},{pts:.5,html:`Trả lời câu hỏi tương tự lúc ${h2} giờ đúng. Góc nào lớn hơn?`}],
    sol:[ptxt([[`Hai số liền nhau trên mặt đồng hồ cách nhau 30°.`,.25],[`Lúc ${h1} giờ: ${d(h1)}°, là ${tp(d(h1))}.`,.25]]),ptxt([[`Lúc ${h2} giờ: ${d(h2)}°, là ${tp(d(h2))}.`,.25],[d(h1)===d(h2)?'Hai góc bằng nhau.':`Góc lúc ${d(h1)>d(h2)?h1:h2} giờ lớn hơn.`,.25]])],chk:()=>true};
});

N6x('m6g-37-cmp',8,'NB',[37],r=>{
  const a=r.int(30,150),b=Math.min(179,a+r.int(5,25)),w=distinctInts(r,3,10,a-1);
  return mkNum(r,{stem:`Cho ${ANG('xOy')} = ${a}°. Góc có số đo nào sau đây lớn hơn ${ANG('xOy')}?`,correct:b,f:v=>v+'°',cands:w,ok:x=>x<a,sol:`Góc lớn hơn khi có số đo lớn hơn: ${b}° > ${a}°.`,chk:()=>true});
});
/* ===================== Bài 38: Dữ liệu và thu thập dữ liệu ===================== */
N6x('m6g-38-bad',9,'NB',[38],r=>{
  const S=[['thủ đô của một số nước Đông Nam Á',['Hà Nội','Viêng Chăn','Băng Cốc','Phnôm Pênh','Gia-các-ta','Ma-ni-la'],['Tô-ky-ô','Bắc Kinh','Pa-ri','Luân Đôn']],
    ['các tháng trong năm có 31 ngày',['Tháng Một','Tháng Ba','Tháng Năm','Tháng Bảy','Tháng Tám','Tháng Mười','Tháng Mười hai'],['Tháng Hai','Tháng Tư','Tháng Sáu','Tháng Chín','Tháng Mười một']],
    ['các số nguyên tố nhỏ hơn 30',['2','3','5','7','11','13','17','19','23','29'],['9','15','21','27','1']],
    ['các loại quả có múi',['cam','bưởi','quýt','chanh'],['xoài','táo','nhãn','vải']]];
  const [what,ok,bad]=r.pick(S),xs=r.shuffle(ok).slice(0,4),b=r.pick(bad),all=r.shuffle([...xs,b]);
  return mkTxt(r,{stem:`Dãy dữ liệu sau ghi lại ${what}: ${all.join('; ')}. Dữ liệu không hợp lí trong dãy là`,correct:b,wrongs:xs.slice(0,3),sol:`“${b}” không thuộc nhóm ${what} nên không hợp lí.`,chk:()=>true});
});
N6x('m6g-38-method',9,'NB',[38],r=>{
  const M=['Quan sát','Làm thí nghiệm','Lập phiếu hỏi','Thu thập từ nguồn có sẵn (sách, báo, Internet)'];
  const S=[['số lượng các loại xe đi qua cổng trường trong 15 phút',0],['nhiệt độ của cốc nước sau mỗi 5 phút đun',1],['thời gian tự học ở nhà mỗi ngày của các bạn trong lớp',2],['dân số các tỉnh, thành phố của Việt Nam năm 2023',3],['số học sinh đi học muộn của trường trong một tuần (đứng ở cổng trường)',0],['chiều cao cây đậu sau mỗi ngày gieo hạt',1],['món ăn sáng yêu thích của các bạn trong khối 6',2],['diện tích các châu lục trên thế giới',3]];
  const [s,k]=r.pick(S);
  return mkTxt(r,{stem:`Để thu thập dữ liệu về ${s}, cách nào sau đây phù hợp nhất?`,correct:M[k],wrongs:M.filter((_,i)=>i!==k),sol:`Dữ liệu về ${s} thu được hợp lí nhất bằng cách: ${M[k].toLowerCase()}.`,chk:()=>true});
});
TLN6x('t6g-38-news',9,'TH',[38],r=>{
  const P=r.shuffle(['Hà Nội','Bình Thuận','Thành phố Hồ Chí Minh','Đà Nẵng']).slice(0,3),a=r.int(8,25),b=r.int(3,15),c=r.int(3,15),S=a+b+c;
  return{kind:'tln',stem:`Một bản tin cho biết: “Trong 12 ngày, ba địa phương ${P.join(', ')} ghi nhận tổng cộng ${S} ca mắc mới, trong đó ${P[0]} có ${a} ca, ${P[1]} có ${b} ca”. Để lập bảng thống kê số ca mắc mới của ba địa phương, em điền số nào vào ô của ${P[2]}?`,ans:c,unit:'ca',
    sol:`Số ca tại ${P[2]}: ${S} − ${a} − ${b} = ${c}.`,chk:()=>true};
});
const tally6=n=>`<span style="font-family:monospace;letter-spacing:1px">${[...Array(Math.floor(n/5))].map(()=>'<s>||||</s>').concat(n%5?['|'.repeat(n%5)]:[]).join(' ')}</span>`;
const sum6=a=>a.reduce((x,y)=>x+y,0);
DS6x('ds6g-38-sib',9,'TH',[38],r=>{for(;;){
  const ns=[r.int(2,8),r.int(8,15),r.int(6,14),r.int(1,6),r.int(0,3)],T=sum6(ns),N=T+r.pick([-3,-2,-1,1,2,3]);if(ns[0]===ns[1])continue;
  return mkDS(r,{stem:`Bảng sau cho biết số anh chị em ruột của ${N} học sinh lớp 6A.<div class="figure">${tableHTML(['Số anh chị em ruột',0,1,2,3,4],[['Số học sinh',...ns]])}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Dữ liệu “số anh chị em ruột” là số liệu.`,f:`Dữ liệu “số anh chị em ruột” không phải là số liệu.`,why:'Dữ liệu được biểu diễn bằng số.'},
    {t:`Có ${ns[0]} học sinh không có anh chị em ruột.`,f:`Có ${ns[1]} học sinh không có anh chị em ruột.`,why:`Cột ứng với 0 anh chị em ruột ghi ${ns[0]}.`},
    {t:`Tổng số học sinh trong bảng là ${T}.`,f:`Tổng số học sinh trong bảng là ${N}.`,why:`${ns.join(' + ')} = ${T}.`},
    {t:`Bảng thống kê không hợp lí.`,f:`Bảng thống kê hoàn toàn hợp lí.`,why:`Tổng ${T} khác sĩ số ${N} của lớp.`}]})}
});
TLN6x('t6g-38-miss',9,'TH',[38],r=>{
  const C=r.pick([['Giỏi','Khá','Đạt','Chưa đạt'],['Đi bộ','Xe đạp','Xe máy (bố mẹ đưa)','Xe buýt']]),ns=C.map(()=>r.int(2,16)),i=r.int(0,3),N=sum6(ns);
  return{kind:'tln',stem:`Lớp 6B có ${N} học sinh. Bảng thống kê sau bị mất một số liệu:<div class="figure">${tableHTML(['Loại',...C],[['Số học sinh',...ns.map((v,k)=>k===i?'?':v)]])}</div>Số cần điền vào dấu “?” là bao nhiêu?`,ans:ns[i],unit:'',
    sol:`${N} − ${ns.filter((_,k)=>k!==i).join(' − ')} = ${ns[i]}.`,chk:()=>true};
});

/* ===================== Bài 39: Bảng thống kê và biểu đồ tranh ===================== */
TLN6x('t6g-39-letters',9,'TH',[38,39],r=>{for(;;){
  const n=r.int(26,36),xs=[...Array(n)].map(()=>r.pick(['A','B','C'])),L=r.pick(['A','B','C']),v=xs.filter(x=>x===L).length,nm={A:'Tiếng Anh',B:'Tiếng Pháp',C:'Tiếng Nga'};if(v<3)continue;
  return{kind:'tln',stem:`Lớp 6A hỏi ý kiến các bạn về câu lạc bộ ngoại ngữ muốn tham gia với ba lựa chọn: A. Tiếng Anh; B. Tiếng Pháp; C. Tiếng Nga (mỗi bạn chọn một). Kết quả:<div style="font-family:monospace;letter-spacing:2px;word-break:break-all">${xs.join('')}</div>Có bao nhiêu bạn chọn câu lạc bộ ${nm[L]}?`,ans:v,unit:'',sol:`Đếm số chữ ${L} trong dãy: ${v}.`,chk:()=>true}}
});
N6x('m6g-39-icons',9,'NB',[39],r=>{
  const k=r.pick([2,3,4,5,10]),m=r.int(3,9),v=m*k,P=r.pick(PICT6);
  return mkNum(r,{stem:`Vẽ biểu đồ tranh biểu diễn ${P.what}, mỗi biểu tượng ★ ứng với ${k}. Để biểu diễn số lượng ${v} cần vẽ bao nhiêu biểu tượng ★?`,correct:m,cands:[m+1,m-1,v,v-k,m+2].filter(x=>x>0),ok:x=>x>0,sol:`${v} : ${k} = ${m} biểu tượng.`,chk:()=>true});
});
N6x('m6g-39-key',9,'TH',[39],r=>{for(;;){
  const P=r.pick(PICT6),k=r.pick([2,4,5,10]),ns=P.cats.map(()=>r.int(2,7)*k),i=r.int(0,P.cats.length-1),j=r.int(0,P.cats.length-1);if(i===j||ns[i]===ns[j])continue;
  const stem=`Biểu đồ tranh dưới đây cho biết ${P.what}, nhưng phần chú thích bị mờ.<div class="figure">${pict6(P.cats,ns,k,P.lab).replace(/★ = \d+/,'★ = ?')}</div>Biết “${P.cats[i]}” có số lượng ${ns[i]}. Số lượng của “${P.cats[j]}” là`;
  return mkNum(r,{stem,correct:ns[j],cands:[ns[j]/k,ns[i],ns[j]+k,ns[j]-k].filter(x=>x>0),ok:x=>x>0,sol:`“${P.cats[i]}” có ${ns[i]/k} biểu tượng ứng với ${ns[i]} nên mỗi biểu tượng ứng với ${k}. “${P.cats[j]}” có ${ns[j]/k} biểu tượng: ${ns[j]/k}·${k} = ${ns[j]}.`,chk:()=>true})}
});
DS6x('ds6g-39-msg',9,'TH',[39],r=>{for(;;){
  const D=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu'],ns=D.map(()=>r.int(3,20)),mx=Math.max(...ns),mn=Math.min(...ns),im=ns.indexOf(mx),in_=ns.indexOf(mn),S=sum6(ns);
  if(ns.filter(v=>v===mx).length>1||ns.filter(v=>v===mn).length>1)continue;const i=r.int(0,3);if(ns[i]===ns[i+1])continue;
  return mkDS(r,{stem:`Bảng thống kê sau cho biết số tin nhắn một người nhận được vào các ngày làm việc trong tuần.<div class="figure">${tableHTML(['Ngày',...D],[['Số tin nhắn',...ns]])}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Ngày ${D[im]} người đó nhận được nhiều tin nhắn nhất.`,f:`Ngày ${D[in_]} người đó nhận được nhiều tin nhắn nhất.`,why:`Nhiều nhất là ${mx} tin vào ${D[im]}.`},
    {t:`Cả năm ngày người đó nhận được ${S} tin nhắn.`,f:`Cả năm ngày người đó nhận được ${S+r.pick([-2,-1,1,2])} tin nhắn.`,why:`${ns.join(' + ')} = ${S}.`},
    {t:`${D[i]} nhận ${ns[i]>ns[i+1]?'nhiều':'ít'} hơn ${D[i+1]} ${Math.abs(ns[i]-ns[i+1])} tin nhắn.`,f:`${D[i]} nhận ${ns[i]>ns[i+1]?'ít':'nhiều'} hơn ${D[i+1]} ${Math.abs(ns[i]-ns[i+1])} tin nhắn.`,why:`${ns[i]} và ${ns[i+1]}.`},
    {t:`Ngày ${D[in_]} nhận được ít tin nhắn nhất.`,f:`Ngày ${D[im]} nhận được ít tin nhắn nhất.`,why:`Ít nhất là ${mn} tin.`}]})}
});
TL6x('tl6g-39-club',9,'TH','real',[38,39],r=>{for(;;){
  const ns=[r.int(4,9)*2,r.int(2,7)*2,r.int(1,5)*2],xs=r.shuffle(['A','B','C'].flatMap((c,i)=>Array(ns[i]).fill(c))),n=xs.length;if(new Set(ns).size<3)continue;
  return{kind:'tl',title:'Bảng thống kê và biểu đồ tranh',parts:[{pts:.5,html:`Lớp 6A hỏi ${n} bạn về câu lạc bộ ngoại ngữ muốn tham gia (A. Tiếng Anh; B. Tiếng Pháp; C. Tiếng Nga), kết quả: <span style="font-family:monospace;word-break:break-all">${xs.join('')}</span>. Lập bảng thống kê số bạn đăng kí mỗi câu lạc bộ.`},{pts:.5,html:`Vẽ biểu đồ tranh cho bảng thống kê, mỗi biểu tượng ☺ ứng với 2 bạn. Mỗi câu lạc bộ cần vẽ bao nhiêu biểu tượng?`}],
    sol:[ptxt([[`Đếm số chữ A, B, C.`,.25],[`<div class="figure">${tableHTML(['Câu lạc bộ','Tiếng Anh','Tiếng Pháp','Tiếng Nga'],[['Số bạn',...ns]])}</div>`,.25]]),ptxt([[`Tiếng Anh: ${ns[0]/2}; Tiếng Pháp: ${ns[1]/2}; Tiếng Nga: ${ns[2]/2} biểu tượng.`,.25],[`<div class="figure">${tableHTML(['Câu lạc bộ',''],[['Tiếng Anh','☺'.repeat(ns[0]/2)],['Tiếng Pháp','☺'.repeat(ns[1]/2)],['Tiếng Nga','☺'.repeat(ns[2]/2)]])}</div>(☺ = 2 bạn)`,.25]])],chk:()=>true}}
});

/* ===================== Bài 40: Biểu đồ cột ===================== */
const WK6=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
N6x('m6g-40-zero',9,'NB',[40],r=>{
  const z=r.int(0,6),ns=WK6.map((_,i)=>i===z?0:r.int(2,12)*10);
  return mkTxt(r,{stem:`Biểu đồ cột dưới đây cho biết thời gian tự học ở nhà (phút) của An trong một tuần.<div class="figure">${barSVG(WK6.map(d=>d.replace('Thứ ','T.')),ns,{w:340})}</div>Ngày nào An không tự học ở nhà?`,correct:WK6[z],wrongs:r.shuffle(WK6.filter((_,i)=>i!==z)).slice(0,3),sol:`Cột ${WK6[z]} có chiều cao 0 nên hôm đó An không tự học.`,chk:()=>true});
});
TLN6x('t6g-40-week',9,'TH',[40],r=>{
  const ns=WK6.map(()=>r.int(2,12)*10),t=r.chance(.5),sub=t?ns.slice(0,5):ns.slice(5),S=sum6(sub);
  return{kind:'tln',stem:`Biểu đồ cột dưới đây cho biết thời gian tự học ở nhà (phút) của An trong một tuần.<div class="figure">${barSVG(WK6.map(d=>d.replace('Thứ ','T.')),ns,{w:340})}</div>Tổng thời gian An tự học ${t?'từ Thứ Hai đến Thứ Sáu':'trong hai ngày cuối tuần (Thứ Bảy, Chủ nhật)'} là bao nhiêu phút?`,ans:S,unit:'phút',sol:`${sub.join(' + ')} = ${S} phút.`,chk:()=>true};
});
TLN6x('t6g-40-miss',9,'TH',[40],r=>{
  const ns=WK6.map(()=>r.int(2,12)*10),S=sum6(ns);
  return{kind:'tln',stem:`Biểu đồ cột dưới đây cho biết thời gian tự học ở nhà (phút) của Bình từ Thứ Hai đến Thứ Bảy.<div class="figure">${barSVG(WK6.slice(0,6).map(d=>d.replace('Thứ ','T.')),ns.slice(0,6),{w:320})}</div>Biết cả tuần Bình tự học ${nv(S)} phút. Để hoàn thiện biểu đồ, cột Chủ nhật phải có chiều cao ứng với bao nhiêu phút?`,ans:ns[6],unit:'phút',
    sol:`${nv(S)} − (${ns.slice(0,6).join(' + ')}) = ${nv(S)} − ${S-ns[6]} = ${ns[6]} phút.`,chk:()=>true};
});
N6x('m6g-40-tally',9,'NB',[40],r=>{
  const C=r.pick([['Hà Nội FC','Thể Công','Hoàng Anh Gia Lai'],['Bóng đá','Bóng chuyền','Bóng rổ'],['Truyện tranh','Khoa học','Cổ tích']]),ns=distinctInts(r,3,4,17),i=r.int(0,2);
  return mkNum(r,{stem:`Bảng kiểm đếm sau cho biết số bạn lớp 6C yêu thích mỗi loại (mỗi gạch ứng với một bạn, <s>||||</s> ứng với 5 bạn).<div class="figure">${tableHTML(['Loại','Số bạn'],C.map((c,k)=>[c,tally6(ns[k])]))}</div>Khi vẽ biểu đồ cột, cột “${C[i]}” có chiều cao ứng với`,correct:ns[i],cands:[...ns.filter((_,k)=>k!==i),ns[i]+1,ns[i]-1,ns[i]+5],ok:x=>x>0,sol:`Đếm: ${Math.floor(ns[i]/5)} nhóm 5 gạch và ${ns[i]%5} gạch lẻ, được ${ns[i]} bạn.`,chk:()=>true});
});
DS6x('ds6g-40-study',9,'TH',[40],r=>{for(;;){
  const ns=WK6.map(()=>r.int(2,12)*10),mx=Math.max(...ns),im=ns.indexOf(mx),S=sum6(ns),i=r.int(0,5),j=r.int(i+1,6),c=ns.filter(v=>v>=60).length;
  if(ns.filter(v=>v===mx).length>1||ns[i]===ns[j])continue;const o=r.int(0,6);if(o===im)continue;
  return mkDS(r,{stem:`Biểu đồ cột dưới đây cho biết thời gian tự học ở nhà (phút) của Mai trong một tuần.<div class="figure">${barSVG(WK6.map(d=>d.replace('Thứ ','T.')),ns,{w:340})}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${WK6[im]} là ngày Mai tự học nhiều nhất.`,f:`${WK6[o]} là ngày Mai tự học nhiều nhất.`,why:`Cột cao nhất là ${WK6[im]} (${mx} phút).`},
    {t:`Cả tuần Mai tự học ${nv(S)} phút.`,f:`Cả tuần Mai tự học ${nv(S+10)} phút.`,why:`${ns.join(' + ')} = ${nv(S)}.`},
    {t:`${WK6[i]} Mai tự học ${ns[i]>ns[j]?'nhiều':'ít'} hơn ${WK6[j]} ${Math.abs(ns[i]-ns[j])} phút.`,f:`${WK6[i]} Mai tự học ${ns[i]>ns[j]?'ít':'nhiều'} hơn ${WK6[j]} ${Math.abs(ns[i]-ns[j])} phút.`,why:`${ns[i]} và ${ns[j]} phút.`},
    {t:`Có ${c} ngày Mai tự học từ 60 phút trở lên.`,f:`Có ${c===7?6:c+1} ngày Mai tự học từ 60 phút trở lên.`,why:`Đếm các cột từ 60 trở lên: ${c}.`}]})}
});
TLN6x('t6g-40-more',9,'TH',[40],r=>{for(;;){
  const B=r.pick(BAR6),ns=B.cats.map(()=>r.int(3,30)),[i,j]=distinctInts(r,2,0,B.cats.length-1);if(ns[i]<=ns[j])continue;
  return{kind:'tln',stem:`Biểu đồ cột dưới đây biểu diễn ${B.what}.<div class="figure">${barSVG(B.cats,ns)}</div>Số lượng ứng với “${B.cats[i]}” nhiều hơn số lượng ứng với “${B.cats[j]}” là bao nhiêu?`,ans:ns[i]-ns[j],unit:'',sol:`${ns[i]} − ${ns[j]} = ${ns[i]-ns[j]}.`,chk:()=>true}}
});

/* ===================== Bài 41: Biểu đồ cột kép ===================== */
const FAN6=['Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8'];
N6x('m6g-41-month',9,'NB',[41],r=>{for(;;){
  const v1=FAN6.map(()=>r.int(10,55)),v2=FAN6.map(()=>r.int(10,55)),t=r.chance(.5),v=t?v1:v2,mx=Math.max(...v);if(v.filter(x=>x===mx).length>1)continue;
  return mkTxt(r,{stem:`Biểu đồ cột kép dưới đây cho biết số quạt trần và quạt cây một cửa hàng bán được trong 5 tháng.<div class="figure">${bar2SVG(FAN6,v1,v2,['Quạt trần','Quạt cây'])}</div>Tháng nào cửa hàng bán được nhiều ${t?'quạt trần':'quạt cây'} nhất?`,correct:FAN6[v.indexOf(mx)],wrongs:FAN6.filter((_,i)=>i!==v.indexOf(mx)),sol:`Cột ${t?'quạt trần':'quạt cây'} cao nhất ở ${FAN6[v.indexOf(mx)]} (${mx} chiếc).`,chk:()=>true})}
});
TLN6x('t6g-41-sum',9,'TH',[41],r=>{
  const v1=FAN6.map(()=>r.int(10,55)),v2=FAN6.map(()=>r.int(10,55)),[i,j]=distinctInts(r,2,0,4).sort((a,b)=>a-b),S=v1[i]+v2[i]+v1[j]+v2[j];
  return{kind:'tln',stem:`Biểu đồ cột kép dưới đây cho biết số quạt trần và quạt cây một cửa hàng bán được trong 5 tháng.<div class="figure">${bar2SVG(FAN6,v1,v2,['Quạt trần','Quạt cây'])}</div>Tính tổng số quạt cả hai loại bán được trong ${FAN6[i]} và ${FAN6[j]}.`,ans:S,unit:'chiếc',
    sol:`${v1[i]} + ${v2[i]} + ${v1[j]} + ${v2[j]} = ${S} chiếc.`,chk:()=>true};
});
N6x('m6g-41-gap',9,'TH',[41],r=>{for(;;){
  const cats=['Bóng đá','Cầu lông','Bơi','Bóng rổ'],v1=cats.map(()=>r.int(2,15)),v2=cats.map(()=>r.int(2,15)),d=cats.map((_,i)=>Math.abs(v1[i]-v2[i])),mx=Math.max(...d);if(d.filter(x=>x===mx).length>1)continue;
  return mkTxt(r,{stem:`Biểu đồ cột kép dưới đây cho biết số bạn nam, nữ lớp 6A yêu thích mỗi môn thể thao.<div class="figure">${bar2SVG(cats,v1,v2,['Nam','Nữ'])}</div>Môn nào có chênh lệch giữa số bạn nam và số bạn nữ yêu thích là lớn nhất?`,correct:cats[d.indexOf(mx)],wrongs:cats.filter((_,i)=>i!==d.indexOf(mx)),sol:`Chênh lệch: ${cats.map((c,i)=>c+' '+d[i]).join('; ')}. Lớn nhất là ${cats[d.indexOf(mx)]}.`,chk:()=>true})}
});
DS6x('ds6g-41-grade',9,'TH',[41],r=>{for(;;){
  const cats=['6A','6B','6C','6D'],v1=cats.map(()=>r.int(5,20)),v2=cats.map(()=>r.int(5,20)),S1=sum6(v1),S2=sum6(v2),g=cats.filter((_,i)=>v2[i]>v1[i]),i=r.int(0,3);if(S1===S2||v1[i]===v2[i])continue;
  return mkDS(r,{stem:`Biểu đồ cột kép dưới đây cho biết số học sinh đạt điểm giỏi môn Ngữ văn và môn Toán của các lớp khối 6.<div class="figure">${bar2SVG(cats,v1,v2,['Ngữ văn','Toán'])}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Lớp ${cats[i]} có ${v1[i]} học sinh giỏi Ngữ văn.`,f:`Lớp ${cats[i]} có ${v2[i]} học sinh giỏi Ngữ văn.`,why:`Đọc cột Ngữ văn của lớp ${cats[i]}.`},
    {t:`Cả khối có ${S2} học sinh giỏi Toán.`,f:`Cả khối có ${S1===S2+1?S2-1:S2+1} học sinh giỏi Toán.`,why:`${v2.join(' + ')} = ${S2}.`},
    {t:`Số học sinh giỏi ${S1>S2?'Ngữ văn':'Toán'} của cả khối nhiều hơn.`,f:`Số học sinh giỏi ${S1>S2?'Toán':'Ngữ văn'} của cả khối nhiều hơn.`,why:`Ngữ văn ${S1}, Toán ${S2}.`},
    {t:`Có ${g.length} lớp có số học sinh giỏi Toán nhiều hơn số học sinh giỏi Ngữ văn.`,f:`Có ${g.length===4?3:g.length+1} lớp có số học sinh giỏi Toán nhiều hơn số học sinh giỏi Ngữ văn.`,why:g.length?`Đó là ${g.join(', ')}.`:'Không có lớp nào.'}]})}
});
TLN6x('t6g-41-miss',9,'TH',[41],r=>{
  const cats=['Bóng đá','Cầu lông','Bơi','Cờ vua'],v1=cats.map(()=>r.int(2,12)),v2=cats.map(()=>r.int(2,12)),i=r.int(0,3),t=r.chance(.5),v=t?v1:v2,S=sum6(v);
  return{kind:'tln',stem:`Bảng thống kê số bạn nam, nữ trong lớp yêu thích một số môn thể thao bị mất một số liệu:<div class="figure">${tableHTML(['Môn',...cats],[['Nam',...v1.map((x,k)=>t&&k===i?'?':x)],['Nữ',...v2.map((x,k)=>!t&&k===i?'?':x)]])}</div>Biết lớp có ${S} bạn ${t?'nam':'nữ'} (mỗi bạn chọn đúng một môn). Khi vẽ biểu đồ cột kép, cột ${t?'Nam':'Nữ'} của môn ${cats[i]} có chiều cao ứng với số nào?`,ans:v[i],unit:'',
    sol:`${S} − ${v.filter((_,k)=>k!==i).join(' − ')} = ${v[i]}.`,chk:()=>true};
});
TL6x('tl6g-41-fan',9,'VD','real',[41],r=>{for(;;){
  const M=['Tháng 1','Tháng 3','Tháng 5','Tháng 7','Tháng 9','Tháng 11'],v1=M.map(()=>r.int(5,55)),v2=M.map(()=>r.int(5,55)),t=M.map((_,i)=>v1[i]+v2[i]),A=t[1]+t[2]+t[3],B=t[0]+t[4]+t[5],mx=Math.max(...v1);if(A===B||v1.filter(x=>x===mx).length>1)continue;
  return{kind:'tl',title:'Biểu đồ cột kép',parts:[{pts:.5,html:`Biểu đồ cột kép dưới đây cho biết số quạt trần và quạt cây một cửa hàng bán được trong một số tháng năm 2023.<div class="figure">${bar2SVG(M.map(m=>m.replace('Tháng ','T')),v1,v2,['Quạt trần','Quạt cây'])}</div>Tháng nào cửa hàng bán được nhiều quạt trần nhất? Tháng đó bán được bao nhiêu quạt cả hai loại?`},{pts:.5,html:`Tính tổng số quạt bán được trong ba tháng 3, 5, 7 và trong ba tháng 1, 9, 11 rồi so sánh.`}],
    sol:[ptxt([[`Nhiều quạt trần nhất: ${M[v1.indexOf(mx)]} (${mx} chiếc).`,.25],[`Cả hai loại: ${mx} + ${v2[v1.indexOf(mx)]} = ${t[v1.indexOf(mx)]} chiếc.`,.25]]),ptxt([[`Tháng 3, 5, 7: ${t[1]} + ${t[2]} + ${t[3]} = ${A}; tháng 1, 9, 11: ${t[0]} + ${t[4]} + ${t[5]} = ${B}.`,.25],[`Ba tháng ${A>B?'3, 5, 7':'1, 9, 11'} bán được nhiều hơn ${Math.abs(A-B)} chiếc.`,.25]])],chk:()=>true}}
});

/* ===================== Bài 42: Kết quả có thể và sự kiện ===================== */
const EV6=[['là số nguyên tố','{2; 3; 5}',[2,3,5]],['chia hết cho 3','{3; 6}',[3,6]],['lớn hơn 4','{5; 6}',[5,6]],['là hợp số','{4; 6}',[4,6]],['là số lẻ','{1; 3; 5}',[1,3,5]],['nhỏ hơn 3','{1; 2}',[1,2]],['là ước của 6','{1; 2; 3; 6}',[1,2,3,6]]];
N6x('m6g-42-set',9,'NB',[42],r=>{
  const i=r.int(0,EV6.length-1),E=EV6[i],W=r.shuffle(EV6.filter((e,k)=>k!==i&&e[1]!==E[1])).slice(0,3).map(e=>e[1]);
  return mkTxt(r,{stem:`Gieo một con xúc xắc. Các kết quả có thể để sự kiện “Số chấm xuất hiện ${E[0]}” xảy ra là`,correct:E[1],wrongs:W,sol:`Trong các số 1; 2; 3; 4; 5; 6, các số ${E[0]} là ${E[2].join('; ')}.`,chk:()=>true});
});
DS6x('ds6g-42-occur',9,'TH',[42],r=>{
  const k=r.int(1,6),es=r.shuffle(EV6).slice(0,4);
  return mkDS(r,{stem:`Gieo một con xúc xắc, số chấm xuất hiện là ${k}. Xét tính đúng sai của các khẳng định sau:`,items:es.map(e=>{const y=e[2].includes(k);
    return{t:`Sự kiện “Số chấm xuất hiện ${e[0]}” ${y?'xảy ra':'không xảy ra'}.`,f:`Sự kiện “Số chấm xuất hiện ${e[0]}” ${y?'không xảy ra':'xảy ra'}.`,why:`${k} ${y?'':'không '}thuộc ${e[1]}.`}})});
});
N6x('m6g-42-spin',9,'NB',[42],r=>{
  const A=r.shuffle(['Hổ','Nai','Gấu','Thỏ','Cáo','Sóc']).slice(0,4),x=r.int(0,3),t=r.chance(.5),o=A.filter((_,i)=>i!==x),C=t?o:[A[x]];
  const W=t?[A,[A[x]],[A[x],o[0]]]:[o,A,[A[x],o[0]]];
  return mkTxt(r,{stem:`Tấm bìa tròn được chia thành 4 ô ghi ${A.join(', ')}. Quay tấm bìa và xem mũi tên chỉ vào ô nào khi tấm bìa dừng lại. Các kết quả có thể để sự kiện “Mũi tên ${t?'không ':''}chỉ vào ô ${A[x]}” xảy ra là`,correct:C.join('; '),wrongs:W.map(w=>w.join('; ')),sol:t?`Mũi tên chỉ vào một trong ba ô còn lại: ${o.join('; ')}.`:`Chỉ có một kết quả: ô ${A[x]}.`,chk:()=>true});
});
TLN6x('t6g-42-game',9,'TH',[42],r=>{
  const c=r.int(1,6),xs=[...Array(5)].map(()=>r.int(1,6)),h=xs.filter(x=>x===c).length,s=15*h-25;
  return{kind:'tln',stem:`Trò chơi: người chơi chọn một số từ 1 đến 6 rồi gieo xúc xắc 5 lần liên tiếp. Mỗi lần, nếu số chấm bằng số đã chọn thì được cộng 10 điểm, ngược lại bị trừ 5 điểm. An chọn số ${c} và gieo được: ${xs.join('; ')}. An được bao nhiêu điểm?`,ans:s,unit:'điểm',
    sol:`Có ${h} lần ra ${c}: ${h}·10 − ${5-h}·5 = ${sg(s)} điểm.`,chk:()=>true};
});
TLN6x('t6g-42-cards',9,'TH',[42],r=>{for(;;){
  const xs=distinctInts(r,8,1,30).sort((a,b)=>a-b),t=r.int(0,2),P=x=>x>1&&[...Array(x-2)].every((_,i)=>x%(i+2)),f=[P,x=>x%3===0,x=>x%2===1][t],nm=['là số nguyên tố','chia hết cho 3','là số lẻ'][t],v=xs.filter(f).length;if(!v)continue;
  return{kind:'tln',stem:`Trong hộp có 8 tấm thẻ ghi các số ${xs.join('; ')}. Rút ngẫu nhiên một tấm thẻ. Có bao nhiêu kết quả có thể để sự kiện “Số ghi trên thẻ ${nm}” xảy ra?`,ans:v,unit:'',sol:`Các số ${nm}: ${xs.filter(f).join('; ')}. Có ${v} kết quả.`,chk:()=>true}}
});
TL6x('tl6g-42-game',9,'VD','real',[42],r=>{for(;;){
  const [a,b]=distinctInts(r,2,1,6),xa=[...Array(5)].map(()=>r.int(1,6)),xb=[...Array(5)].map(()=>r.int(1,6)),ha=xa.filter(x=>x===a).length,hb=xb.filter(x=>x===b).length;if(ha===hb)continue;
  const sa=15*ha-25,sb=15*hb-25;
  return{kind:'tl',title:'Trò chơi gieo xúc xắc',parts:[{pts:.5,html:`Mỗi người chọn một số từ 1 đến 6 rồi gieo xúc xắc 5 lần. Mỗi lần ra đúng số đã chọn được 10 điểm, ngược lại bị trừ 5 điểm. An chọn số ${a}, Bình chọn số ${b}. Kết quả gieo của An: ${xa.join('; ')}; của Bình: ${xb.join('; ')}. Liệt kê các kết quả có thể của mỗi lần gieo và cho biết mỗi bạn gieo được đúng số đã chọn mấy lần.`},{pts:.5,html:`Tính điểm của mỗi bạn. Ai thắng?`}],
    sol:[ptxt([[`Các kết quả có thể: 1; 2; 3; 4; 5; 6.`,.25],[`An ra số ${a}: ${ha} lần; Bình ra số ${b}: ${hb} lần.`,.25]]),ptxt([[`An: ${ha}·10 − ${5-ha}·5 = ${sg(sa)}; Bình: ${hb}·10 − ${5-hb}·5 = ${sg(sb)}.`,.25],[`${sa>sb?'An':'Bình'} thắng.`,.25]])],chk:()=>true}}
});

/* ===================== Bài 43: Xác suất thực nghiệm ===================== */
const die6=r=>{for(;;){const c=[...Array(5)].map(()=>r.int(10,25)),l=100-sum6(c);if(l>=8&&l<=30)return[...c,l]}};
const dieT6=c=>tableHTML(['Số chấm',1,2,3,4,5,6],[['Số lần',...c]]);
TLN6x('t6g-43-even',9,'TH',[43],r=>{
  const c=die6(r),t=r.chance(.5),v=t?c[1]+c[3]+c[5]:c[0]+c[2]+c[4];
  return{kind:'tln',stem:`Minh gieo một con xúc xắc 100 lần và ghi lại kết quả:<div class="figure">${dieT6(c)}</div>Tính xác suất thực nghiệm của sự kiện “Số chấm xuất hiện là số ${t?'chẵn':'lẻ'}” (viết dưới dạng số thập phân).`,ans:v/100,unit:'',
    sol:`Số lần ra số ${t?'chẵn':'lẻ'}: ${(t?[c[1],c[3],c[5]]:[c[0],c[2],c[4]]).join(' + ')} = ${v}. Xác suất thực nghiệm ${fr(v,100)} = ${dz6(v/100,2)}.`,chk:()=>true};
});
N6x('m6g-43-gt',9,'TH',[43],r=>{
  const c=die6(r),k=r.int(1,4),v=sum6(c.slice(k));if(v===50)return T.nlc['m6g-43-gt'].gen(r);
  return mkF(r,{stem:`Minh gieo một con xúc xắc 100 lần và ghi lại kết quả:<div class="figure">${dieT6(c)}</div>Xác suất thực nghiệm của sự kiện “Số chấm xuất hiện lớn hơn ${k}” là`,correct:Q(v,100),cands:[Q(100-v,100),Q(v-c[k],100),Q(v+c[k-1],100),Q(6-k,6)],
    sol:`Số lần ra số chấm lớn hơn ${k}: ${c.slice(k).join(' + ')} = ${v}. Xác suất thực nghiệm ${fr(v,100)}${gcd(v,100)>1?' = '+qh(Q(v,100)):''}.`,chk:()=>v!==50});
});
TLN6x('t6g-43-spin',9,'NB',[43],r=>{
  const g=r.int(8,22),y=r.int(8,22),t=r.int(0,1);
  return{kind:'tln',stem:`An quay tấm bìa có hai ô màu xanh và màu vàng một số lần, kết quả được ghi lại (mỗi gạch ứng với một lần):<div class="figure">${tableHTML(['Màu','Số lần'],[['Xanh',tally6(g)],['Vàng',tally6(y)]])}</div>${t?'An đã quay tấm bìa bao nhiêu lần?':'Có bao nhiêu lần mũi tên chỉ vào ô màu xanh?'}`,ans:t?g+y:g,unit:'',sol:t?`${g} + ${y} = ${g+y} lần.`:`Đếm gạch ở dòng màu xanh: ${g}.`,chk:()=>true};
});
N6x('m6g-43-notred',9,'TH',[43],r=>{for(;;){
  const C=['xanh','đỏ','tím','vàng'],ns=C.map(()=>r.int(12,35)),n=sum6(ns);if(n!==100&&r.chance(.7))continue;const i=r.int(0,3),v=n-ns[i];if(2*v===n)continue;
  return mkF(r,{stem:`Một thùng kín có các quả bóng màu xanh, đỏ, tím, vàng. Bình lấy ngẫu nhiên một quả, ghi lại màu rồi trả lại thùng. Bình làm ${n} lần, được kết quả:<div class="figure">${tableHTML(['Màu',...C],[['Số lần',...ns]])}</div>Xác suất thực nghiệm của sự kiện “Quả bóng lấy ra không là màu ${C[i]}” là`,correct:Q(v,n),cands:[Q(ns[i],n),Q(v,100),Q(3,4),Q(n-ns[(i+1)%4],n)],
    sol:`Số lần không lấy được màu ${C[i]}: ${n} − ${ns[i]} = ${v}. Xác suất thực nghiệm ${fr(v,n)}${gcd(v,n)>1?' = '+qh(Q(v,n)):''}.`,chk:()=>true})}
});
DS6x('ds6g-43-seq',9,'TH',[43],r=>{for(;;){
  const xs=[...Array(20)].map(()=>r.pick(['S','N'])),s=xs.filter(x=>x==='S').length;if(s===10||s<5||s>15)continue;
  return mkDS(r,{stem:`Mai tung một đồng xu 20 lần, kết quả (S: sấp, N: ngửa): <span style="font-family:monospace;letter-spacing:1px">${xs.join('')}</span>. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Mặt sấp xuất hiện ${s} lần.`,f:`Mặt sấp xuất hiện ${20-s} lần.`,why:`Đếm chữ S: ${s}.`},
    {t:`Xác suất thực nghiệm xuất hiện mặt ngửa là ${qh(Q(20-s,20))}.`,f:`Xác suất thực nghiệm xuất hiện mặt ngửa là ${qh(Q(s,20))}.`,why:`${fr(20-s,20)}.`},
    {t:`Mặt ${s>10?'sấp':'ngửa'} xuất hiện nhiều hơn mặt ${s>10?'ngửa':'sấp'}.`,f:`Mặt ${s>10?'ngửa':'sấp'} xuất hiện nhiều hơn mặt ${s>10?'sấp':'ngửa'}.`,why:`Sấp ${s}, ngửa ${20-s}.`},
    {t:`Tổng hai xác suất thực nghiệm xuất hiện mặt sấp và mặt ngửa bằng 1.`,f:`Tổng hai xác suất thực nghiệm xuất hiện mặt sấp và mặt ngửa bằng ${qh(Q(1,2))}.`,why:`${fr(s,20)} + ${fr(20-s,20)} = 1.`}]})}
});
TLN6x('t6g-43-back',9,'TH',[43],r=>{for(;;){
  const n=r.pick([20,30,40,50,60]),k=r.int(3,n-3),g=gcd(k,n);if(g===1)continue;
  return{kind:'tln',stem:`Khoa lấy ngẫu nhiên một viên bi từ túi rồi trả lại, làm ${n} lần. Xác suất thực nghiệm của sự kiện “Lấy được viên bi màu đỏ” là ${qh(Q(k,n))}. Khoa lấy được viên bi màu đỏ bao nhiêu lần?`,ans:k,unit:'lần',sol:`${n}·${qh(Q(k,n))} = ${k} lần.`,chk:()=>true}}
});
TL6x('tl6g-43-two',9,'VD','real',[43],r=>{for(;;){
  const n=r.pick([20,25,40,50]),a=r.int(Math.ceil(n*.3),Math.floor(n*.7)),b=r.int(Math.ceil(n*.3),Math.floor(n*.7));if(a===b)continue;
  return{kind:'tl',title:'Xác suất thực nghiệm',parts:[{pts:.5,html:`Mai và Linh mỗi người tung một đồng xu ${n} lần. Mai được ${a} lần mặt sấp, Linh được ${b} lần mặt sấp. Tính xác suất thực nghiệm xuất hiện mặt sấp của mỗi bạn.`},{pts:.5,html:`Gộp kết quả của hai bạn, tính xác suất thực nghiệm xuất hiện mặt ngửa trong ${2*n} lần tung.`}],
    sol:[ptxt([[`Mai: ${fr(a,n)}${gcd(a,n)>1?' = '+qh(Q(a,n)):''}.`,.25],[`Linh: ${fr(b,n)}${gcd(b,n)>1?' = '+qh(Q(b,n)):''}.`,.25]]),ptxt([[`Số lần ngửa: ${2*n} − ${a} − ${b} = ${2*n-a-b}.`,.25],[`Xác suất thực nghiệm: ${fr(2*n-a-b,2*n)}${gcd(2*n-a-b,2*n)>1?' = '+qh(Q(2*n-a-b,2*n)):''}.`,.25]])],chk:()=>true}}
});
