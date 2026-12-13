/* ================================================================
   LỚP 7 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   cho các bài có tỉ lệ lặp dạng trên 15% (đợt 12/2026), học kì II:
   Bài 20, 22, 24, 26, 27, 28, 29, 31, 32, 33, 34, 35, 37.
   Ghép sau core7h.js (dùng N7x, poly7, P1, ev1, ANG).
   ================================================================ */
/* chia đa thức (hệ số từ bậc cao đến thấp) cho x − a: trả về [thương, dư] */
const dlin7=(cs,a)=>{const q=[];let c=0;for(const k of cs){c=c*a+k;q.push(c)}const rem=q.pop();return[q,rem]};
const pv7=(cs,x)=>cs.reduce((s,c)=>s*x+c,0);
const pmul7=(a,b)=>{const o=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>{o[i+j]+=x*y}));return o};
const padd7=(a,b,s=1)=>{const n=Math.max(a.length,b.length),A=[...Array(n-a.length).fill(0),...a],B=[...Array(n-b.length).fill(0),...b];const o=A.map((x,i)=>x+s*B[i]);while(o.length>1&&o[0]===0)o.shift();return o};
const pp7=cs=>`(${poly7(cs)})`;
const PX7=(n,cs)=>`${I(n)}(${I('x')}) = ${poly7(cs)}`;
const Px7=n=>`${I(n)}(${I('x')})`;

/* ===================== Bài 20: Tỉ lệ thức ===================== */
N7x('m7i-20-is',6,'NB',[20],r=>{
  for(;;){const a=r.int(1,9),b=r.int(2,9),k=r.int(2,5);if(gcd(a,b)!==1||a===b)continue;
    const ok=`${fr(a,b)} và ${fr(a*k,b*k)}`,W=[`${fr(a,b)} và ${fr(b*k,a*k)}`,`${fr(a,b)} và ${fr(a*k,b*k+1)}`,`${fr(a,b)} và ${fr(a+k,b+k)}`,`${fr(a,b)} và ${fr(a*k,b+k)}`];
    if(a*(b*k+1)===b*a*k||a*(b+k)===b*(a+k)||a*(b+k)===b*a*k)continue;
    return mkTxt(r,{stem:'Cặp tỉ số nào sau đây lập thành một tỉ lệ thức?',correct:ok,wrongs:W,
      sol:`${fr(a*k,b*k)} = ${fr(a*k+' : '+k,b*k+' : '+k)} = ${fr(a,b)} nên hai tỉ số này bằng nhau và lập thành tỉ lệ thức.`,chk:()=>true})}
});
N7x('m7i-20-from',6,'TH',[20],r=>{
  for(;;){const a=r.int(2,9),b=r.int(2,9),k=r.int(2,6),c=a*k,d=b*k;if(a===b||gcd(a,b)!==1)continue;
    const T=(p,q,s,t)=>`${fr(p,q)} = ${fr(s,t)}`,ok=r.pick([T(d,b,c,a),T(a,c,b,d),T(d,c,b,a)]);
    return mkTxt(r,{stem:`Từ tỉ lệ thức ${T(a,b,c,d)}, ta suy ra được tỉ lệ thức nào sau đây?`,correct:ok,wrongs:[T(a,d,b,c),T(b,a,c,d),T(a,c,d,b),T(c,a,b,d)],
      sol:`Từ ${T(a,b,c,d)} suy ra ${a}·${d} = ${b}·${c}. Đổi chỗ các ngoại tỉ hoặc trung tỉ ta được: ${T(a,c,b,d)}; ${T(d,b,c,a)}; ${T(d,c,b,a)}.`,chk:()=>true})}
});
N7x('m7i-20-flag',6,'TH',[20],r=>{
  const [p,q,sm,bg,ctx,un]=r.pick([[2,3,'chiều rộng','chiều dài','một lá cờ hình chữ nhật',' cm'],[3,4,'chiều rộng','chiều dài','một khung ảnh hình chữ nhật',' cm'],[9,16,'chiều cao','chiều rộng','một màn hình',' cm'],[3,5,'số học sinh nam','số học sinh nữ','một câu lạc bộ','']]);
  const k=r.int(3,15),big=q*k,v=p*k;
  return mkNum(r,{stem:`Tỉ số giữa ${sm} và ${bg} của ${ctx} là ${p} : ${q}. Biết ${bg} là ${big}${un}, ${sm} là`,correct:v,cands:[big-p,big+p,v+k,v-k,(p+q)*k].filter(x=>Number.isInteger(x)&&x!==big),f:x=>x+un,
    sol:`Gọi ${sm} là x, ta có tỉ lệ thức ${fr('x',big)} = ${fr(p,q)} nên x = ${fr(big+'·'+p,q)} = ${v}.`,chk:()=>v*q===big*p});
});
TLN7x('t7i-20-sq',6,'VD',[20],r=>{
  const x=r.int(2,15),f=[...Array(x*x).keys()].slice(1).filter(d=>(x*x)%d===0&&d<x&&d>1);if(!f.length)return T.tln['t7i-20-sq'].gen(r);
  const a=r.pick(f),b=x*x/a;
  return{kind:'tln',stem:`Tìm số dương ${I('x')}, biết ${fr(I('x'),a)} = ${fr(b,I('x'))}.`,ans:x,unit:'',
    sol:`Từ tỉ lệ thức suy ra x·x = ${a}·${b} = ${x*x}, mà x > 0 nên x = ${x}.`,chk:()=>x*x===a*b};
});
TLN7x('t7i-20-dec',6,'TH',[20],r=>{
  for(;;){const a=r.int(1,9),b=r.int(2,9),x=r.int(2,12);if(a===b||(b*x)%a)continue;const d=b*x/a;if(d>99)continue;
    return{kind:'tln',stem:`Tìm ${I('x')}, biết 0,${a} : ${I('x')} = ${dec(b/10,1)} : ${d}.`,ans:x,unit:'',
      sol:`0,${a} · ${d} = ${I('x')} · ${dec(b/10,1)} nên x = ${fr(`0,${a}·${d}`,dec(b/10,1))} = ${fr(a*d,b)} = ${x}.`,chk:()=>a*d===b*x}}
});
TLN7x('t7i-20-lin',6,'TH',[20],r=>{
  for(;;){const c=r.int(1,6),d=r.int(2,9),x=r.int(-9,15),a=r.int(-6,6);if(c===d||gcd(c,d)!==1)continue;
    const num=x+a;if(num%c||num===0)continue;const den=num/c*d,b=den-x;if(b===a||Math.abs(b)>30)continue;
    const L=s=>`${I('x')} ${s<0?MINUS:'+'} ${Math.abs(s)}`;if(a===0||b===0)continue;
    return{kind:'tln',stem:`Tìm ${I('x')}, biết ${fr(L(a),L(b))} = ${fr(c,d)}.`,ans:x,unit:'',
      sol:`${d}(${L(a)}) = ${c===1?'':c}(${L(b)}) ⇒ ${d}x ${a*d<0?MINUS:'+'} ${Math.abs(a*d)} = ${c===1?'':c}x ${b*c<0?MINUS:'+'} ${Math.abs(b*c)} ⇒ ${d-c===1?'':d-c===-1?MINUS:sg(d-c)}x = ${sg(b*c-a*d)}${Math.abs(d-c)===1&&d-c===1?'':` ⇒ x = ${sg(x)}`}.`,chk:()=>d*(x+a)===c*(x+b)}}
});
DS7x('ds7i-20-prop',6,'TH',[20],r=>{
  for(;;){const a=r.int(2,9),b=r.int(2,9),k=r.int(2,5);if(a===b||gcd(a,b)!==1)continue;const c=a*k,d=b*k;
    return mkDS(r,{stem:`Cho tỉ lệ thức ${fr(a,b)} = ${fr(c,I('x'))}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('x')} = ${d}.`,f:`${I('x')} = ${d+b}.`,why:`x = ${fr(b+'·'+c,a)} = ${d}.`},
      {t:`${a}·${I('x')} = ${b}·${c}.`,f:`${a}·${b} = ${c}·${I('x')}.`,why:'Tích các ngoại tỉ bằng tích các trung tỉ.'},
      {t:`${fr(a,c)} = ${fr(b,I('x'))}.`,f:`${fr(a,c)} = ${fr(I('x'),b)}.`,why:'Đổi chỗ hai trung tỉ.'},
      {t:`Các số ${a}; ${b}; ${c}; ${I('x')} lập thành tỉ lệ thức với tỉ số bằng ${fr(a,b)}.`,f:`Tỉ số của tỉ lệ thức bằng ${fr(b,a)}.`,why:`${fr(c,d)} = ${fr(a,b)}.`}],chk:()=>true})}
});
TL7x('tl7i-20-mix',6,'TH','real',[20],r=>{
  const [nm,u1,u2,p,q]=r.pick([['pha nước chanh','nước cốt chanh','nước lọc',1,4],['trộn bê tông','xi măng','cát',1,3],['pha sơn','sơn trắng','sơn xanh',3,2],['làm bánh','đường','bột mì',2,5]]);
  const k=r.int(3,12)*(u1==='xi măng'?10:50),a=p*k,b=q*k,un=nm.includes('bê tông')?'kg':(nm.includes('bánh')?'g':'ml');
  return{kind:'tl',title:'Tỉ lệ thức trong thực tế',parts:[{pts:.5,html:`Khi ${nm}, người ta dùng ${u1} và ${u2} theo tỉ lệ ${p} : ${q}. Nếu dùng ${a} ${un} ${u1} thì cần bao nhiêu ${un} ${u2}?`},{pts:.5,html:`Nếu muốn có tất cả ${(p+q)*k*2} ${un} hỗn hợp thì cần bao nhiêu ${un} ${u1}?`}],
    sol:[ptxt([[`Gọi lượng ${u2} cần dùng là x (${un}), ta có tỉ lệ thức ${fr(a,'x')} = ${fr(p,q)}.`,.25],[`x = ${fr(a+'·'+q,p)} = ${b} (${un}).`,.25]]),
      ptxt([[`Lượng ${u1} chiếm ${fr(p,p+q)} hỗn hợp.`,.25],[`Lượng ${u1} cần: ${(p+q)*k*2}·${fr(p,p+q)} = ${p*k*2} (${un}).`,.25]])],chk:()=>true};
});

/* ===================== Bài 22: Đại lượng tỉ lệ thuận ===================== */
N7x('m7i-22-table',6,'TH',[22],r=>{
  const k=r.nz(-6,6),xs=distinctInts(r,4,1,9).sort((a,b)=>a-b),j=r.int(1,3),v=k*xs[j];
  return mkNum(r,{stem:`Cho ${I('y')} tỉ lệ thuận với ${I('x')}; khi ${I('x')} = ${xs[0]} thì ${I('y')} = ${sg(k*xs[0])}. Khi ${I('x')} = ${xs[j]} thì ${I('y')} bằng`,correct:v,cands:[-v,xs[j]+k,k*xs[0]+xs[j],v+k],ok:()=>true,f:sg,
    sol:`Hệ số tỉ lệ k = ${fr(sg(k*xs[0]),xs[0])} = ${sg(k)}, nên y = ${sg(k)}·${xs[j]} = ${sg(v)}.`,chk:()=>v===k*xs[j]});
});
N7x('m7i-22-inv',6,'NB',[22],r=>{
  const a=r.pick([2,3,4,5,-2,-3,-5]),b=r.pick([1,2,3]);if(gcd(Math.abs(a),b)!==1)return T.nlc['m7i-22-inv'].gen(r);
  const k=Q(a,b),ki=Q(b,a);
  return mkTxt(r,{stem:`Nếu ${I('y')} tỉ lệ thuận với ${I('x')} theo hệ số tỉ lệ ${qh(k)} thì ${I('x')} tỉ lệ thuận với ${I('y')} theo hệ số tỉ lệ`,correct:qh(ki),wrongs:[qh(k),qh(qmul(k,Q(-1))),qh(qmul(ki,Q(-1)))],
    sol:`y = ${qh(k)}x nên x = ${qh(ki)}y.`,chk:()=>true});
});
TLN7x('t7i-22-share',6,'VD',[22],r=>{
  for(;;){const a=r.int(30,45),b=r.int(30,45),c=r.int(30,45),N=r.pick([2,3,4,5]),tot=(a+b+c)*N,j=r.int(0,2);if(new Set([a,b,c]).size<3)continue;
    const nm=['7A','7B','7C'],v=[a,b,c][j]*N;
    return{kind:'tln',stem:`Ba lớp 7A, 7B, 7C có lần lượt ${a}, ${b}, ${c} học sinh cùng tham gia trồng cây. Số cây mỗi lớp trồng tỉ lệ thuận với số học sinh. Cả ba lớp trồng được ${tot} cây. Lớp ${nm[j]} trồng được bao nhiêu cây?`,ans:v,unit:'cây',
      sol:`Gọi số cây ba lớp trồng là x, y, z: ${fr('x',a)} = ${fr('y',b)} = ${fr('z',c)} = ${fr('x + y + z',a+b+c)} = ${fr(tot,a+b+c)} = ${N}. Lớp ${nm[j]}: ${[a,b,c][j]}·${N} = ${v} cây.`,chk:()=>v<10000}}
});
DS7x('ds7i-22-mass',6,'TH',[22],r=>{
  const [m,nm]=r.pick([[7.8,'thép'],[2.7,'nhôm'],[8.9,'đồng'],[11.3,'chì']]),m10=Math.round(m*10),V=r.int(2,9)*10,M=m10*V/10;
  return mkDS(r,{stem:`Khối lượng ${I('m')} (g) của một thanh ${nm} tỉ lệ thuận với thể tích ${I('V')} (cm³) theo hệ số ${dec(m,1)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Công thức liên hệ là ${I('m')} = ${dec(m,1)}${I('V')}.`,f:`Công thức liên hệ là ${I('V')} = ${dec(m,1)}${I('m')}.`,why:'m tỉ lệ thuận với V theo hệ số k thì m = kV.'},
    {t:`Thanh ${nm} có thể tích ${V} cm³ nặng ${dec(M,0)} g.`,f:`Thanh ${nm} có thể tích ${V} cm³ nặng ${dec(M+10,0)} g.`,why:`${dec(m,1)}·${V} = ${dec(M,0)}.`},
    {t:'Thể tích tăng gấp đôi thì khối lượng tăng gấp đôi.',f:'Thể tích tăng gấp đôi thì khối lượng giảm một nửa.',why:'Hai đại lượng tỉ lệ thuận.'},
    {t:`Tỉ số ${fr(I('m'),I('V'))} luôn bằng ${dec(m,1)}.`,f:`Tích ${I('m')}·${I('V')} luôn không đổi.`,why:'Tỉ số hai giá trị tương ứng của hai đại lượng tỉ lệ thuận không đổi.'}],chk:()=>Number.isInteger(M)});
});
TL7x('tl7i-22-share',6,'VD','real',[22],r=>{
  for(;;){const a=r.int(2,9),b=r.int(2,9),c=r.int(2,9),u=r.int(1,4);if(new Set([a,b,c]).size<3)continue;const S=(a+b+c)*u;
    return{kind:'tl',title:'Đại lượng tỉ lệ thuận',parts:[{pts:.5,html:`Ba bạn An, Bình, Chi góp vốn lần lượt ${a*10}, ${b*10}, ${c*10} triệu đồng để kinh doanh. Tiền lãi được chia tỉ lệ thuận với số vốn góp. Tổng tiền lãi là ${S} triệu đồng. Tính tiền lãi mỗi bạn nhận được.`},{pts:.5,html:`Bạn nhận nhiều nhất hơn bạn nhận ít nhất bao nhiêu triệu đồng?`}],
      sol:[ptxt([[`Gọi tiền lãi ba bạn là x, y, z (triệu đồng): ${fr('x',a*10)} = ${fr('y',b*10)} = ${fr('z',c*10)} = ${fr('x + y + z',(a+b+c)*10)} = ${fr(S,(a+b+c)*10)}.`,.25],[`x = ${a*u}; y = ${b*u}; z = ${c*u} (triệu đồng).`,.25]]),
        ptxt([[`Nhiều nhất ${Math.max(a,b,c)*u}, ít nhất ${Math.min(a,b,c)*u} triệu đồng.`,.25],[`Chênh lệch: ${(Math.max(a,b,c)-Math.min(a,b,c))*u} triệu đồng.`,.25]])],chk:()=>true}}
});

/* ===================== Bài 24: Biểu thức đại số ===================== */
N7x('m7i-24-num',7,'NB',[24],r=>{
  const a=r.int(2,9),b=r.int(2,9),c=r.int(2,9),x=I('x'),y=I('y');
  const t=r.chance(.5),S=[`${a} + ${b}·${c}`,`(${a} ${MINUS} ${b})${sup(2)}`,`${a}·${b} : ${c}`],A=[`${a}${x} + ${b}`,`${x}${sup(2)} ${MINUS} ${c}`,`${a}(${x} + ${y})`,`${fr(x+' + '+b,c)}`];
  return mkTxt(r,{stem:`Biểu thức nào sau đây ${t?'là biểu thức số':'không phải là biểu thức số'}?`,correct:r.pick(t?S:A),wrongs:r.shuffle(t?A:S),
    sol:'Biểu thức số chỉ gồm các số nối với nhau bởi dấu phép tính; biểu thức có chứa chữ (biến) là biểu thức đại số.',chk:()=>true});
});
N7x('m7i-24-val',7,'TH',[24],r=>{
  const a=r.nz(-4,4),b=r.nz(-6,6),c=r.int(-9,9),x=r.nz(-3,3),v=a*x*x+b*x+c;
  return mkNum(r,{stem:`Giá trị của biểu thức ${poly7([a,b,c])} tại ${I('x')} = ${sg(x)} là`,correct:v,cands:[-a*x*x+b*x+c,a*x*x-b*x+c,a*2*x+b*x+c,v+2*c].filter(z=>z!==v),ok:()=>true,f:sg,
    sol:`Thay x = ${sg(x)}: ${a}·(${sg(x)})${sup(2)} ${b<0?MINUS:'+'} ${Math.abs(b)}·(${sg(x)}) ${c<0?MINUS:'+'} ${Math.abs(c)} = ${sg(v)}.`,chk:()=>v===pv7([a,b,c],x)});
});
N7x('m7i-24-word',7,'TH',[24],r=>{
  const k=r.pick([0,1,2,3]),a=r.int(3,9),b=r.int(2,6)*5,x=I('x'),y=I('y'),t=I('t');
  const D=[
    [`Quãng đường đi được trong ${t} giờ với vận tốc ${b} km/h, sau đó đi thêm ${a} km là`,`${b}${t} + ${a}`,[`${a}${t} + ${b}`,`${b} + ${a}${t}`,`${b}(${t} + ${a})`]],
    [`Giá của một chiếc áo là ${x} nghìn đồng, sau khi giảm giá ${b}% thì giá mới (nghìn đồng) là`,`${x} ${MINUS} ${fr(b,100)}${x}`,[`${x} ${MINUS} ${b}`,`${fr(b,100)}${x}`,`${x} + ${fr(b,100)}${x}`]],
    [`Diện tích hình chữ nhật có chiều dài ${x} (cm) và chiều rộng ngắn hơn chiều dài ${a} cm là`,`${x}(${x} ${MINUS} ${a})`,[`2(${x} + ${x} ${MINUS} ${a})`,`${x}(${x} + ${a})`,`${x} ${MINUS} ${a}`]],
    [`Tổng số tiền mua ${x} kg gạo giá ${b} nghìn đồng/kg và ${y} kg đường giá ${a*5} nghìn đồng/kg (nghìn đồng) là`,`${b}${x} + ${a*5}${y}`,[`${b}${y} + ${a*5}${x}`,`(${b} + ${a*5})${x}${y}`,`${b+a*5}(${x} + ${y})`]]][k];
  return mkTxt(r,{stem:D[0],correct:D[1],wrongs:D[2],sol:`Biểu thức cần tìm là ${D[1]}.`,chk:()=>true});
});
N7x('m7i-24-mean',7,'NB',[24],r=>{
  const D=r.pick([[`${fr(`(${I('a')} + ${I('b')})${I('h')}`,2)}`,'diện tích hình thang có hai đáy a, b và chiều cao h',['chu vi hình thang có hai đáy a, b và chiều cao h','diện tích hình chữ nhật có các cạnh a, b, h','diện tích tam giác có đáy a + b và chiều cao 2h']],
    [`2(${I('a')} + ${I('b')})`,'chu vi hình chữ nhật có hai cạnh a và b',['diện tích hình chữ nhật có hai cạnh a và b','chu vi hình vuông cạnh a + b','nửa chu vi hình chữ nhật có hai cạnh a và b']],
    [`${I('a')}${sup(3)}`,'thể tích hình lập phương cạnh a',['diện tích toàn phần của hình lập phương cạnh a','diện tích hình vuông cạnh a','chu vi hình vuông cạnh a']],
    [`${fr(`${I('a')}${I('h')}`,2)}`,'diện tích tam giác có một cạnh a và chiều cao tương ứng h',['diện tích hình chữ nhật có hai cạnh a và h','chu vi tam giác có cạnh a và chiều cao h','diện tích hình thang có đáy a và chiều cao h']]]);
  return mkTxt(r,{stem:`Biểu thức ${D[0]} biểu thị`,correct:D[1],wrongs:D[2],sol:`${D[0]} là công thức tính ${D[1]}.`,chk:()=>true});
});
TLN7x('t7i-24-walk',7,'TH',[24],r=>{
  const v1=r.int(4,6),v2=r.int(10,15),x=r.int(1,3),y=r.int(1,4),s=v1*x+v2*y;
  return{kind:'tln',stem:`Một người đi bộ ${I('x')} giờ với vận tốc ${v1} km/h rồi đi xe đạp ${I('y')} giờ với vận tốc ${v2} km/h. Biểu thức ${v1}${I('x')} + ${v2}${I('y')} biểu thị tổng quãng đường người đó đi được. Tính quãng đường đó khi ${I('x')} = ${x}, ${I('y')} = ${y} (đơn vị: km).`,ans:s,unit:'km',
    sol:`${v1}·${x} + ${v2}·${y} = ${s} (km).`,chk:()=>s<100};
});
TLN7x('t7i-24-sq',7,'TH',[24],r=>{
  const x=r.nz(-5,5),y=r.nz(-5,5),v=(x+y)**2-(x-y)**2;
  return{kind:'tln',stem:`Tính giá trị của biểu thức (${I('x')} + ${I('y')})${sup(2)} ${MINUS} (${I('x')} ${MINUS} ${I('y')})${sup(2)} tại ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}.`,ans:v,unit:'',
    sol:`x + y = ${sg(x+y)}, x − y = ${sg(x-y)}; giá trị là ${(x+y)**2} − ${(x-y)**2} = ${sg(v)}.`,chk:()=>String(v).length<=4};
});
DS7x('ds7i-24-shop',7,'TH',[24],r=>{
  const a=r.int(5,12),b=r.pick([3,4,6,7,9].filter(z=>z!==a)),x=r.int(2,8),y=r.int(2,6),v=a*x+b*y;
  return mkDS(r,{stem:`Bạn Lan mua ${I('x')} quyển vở, mỗi quyển giá ${a} nghìn đồng và ${I('y')} chiếc bút, mỗi chiếc giá ${b} nghìn đồng. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Số tiền Lan phải trả (nghìn đồng) là ${a}${I('x')} + ${b}${I('y')}.`,f:`Số tiền Lan phải trả (nghìn đồng) là ${a+b}${I('x')}${I('y')}.`,why:'Tiền vở cộng tiền bút.'},
    {t:`Với ${I('x')} = ${x}, ${I('y')} = ${y}, Lan phải trả ${v} nghìn đồng.`,f:`Với ${I('x')} = ${x}, ${I('y')} = ${y}, Lan phải trả ${a*y+b*x===v?v+a:a*y+b*x} nghìn đồng.`,why:`${a}·${x} + ${b}·${y} = ${v}.`},
    {t:`${a}${I('x')} + ${b}${I('y')} là một biểu thức đại số với hai biến ${I('x')}, ${I('y')}.`,f:`${a}${I('x')} + ${b}${I('y')} là một biểu thức số.`,why:'Biểu thức có chứa chữ.'},
    {t:`Nếu mua thêm 1 quyển vở thì số tiền tăng ${a} nghìn đồng.`,f:`Nếu mua thêm 1 quyển vở thì số tiền tăng ${a+b} nghìn đồng.`,why:`${a}(${I('x')} + 1) + ${b}${I('y')} − (${a}${I('x')} + ${b}${I('y')}) = ${a}.`}],chk:()=>true});
});
TL7x('tl7i-24-temp',7,'TH','alg',[24],r=>{
  const C=r.int(1,8)*5,F=1.8*C+32,F2=r.pick([50,59,68,77,86,95,104]),C2=(F2-32)/1.8;
  return{kind:'tl',title:'Giá trị của biểu thức đại số',parts:[{pts:.5,html:`Công thức đổi nhiệt độ từ độ C sang độ F là ${I('F')} = 1,8${I('C')} + 32. Tính nhiệt độ theo độ F khi ${I('C')} = ${C}.`},{pts:.5,html:`Nhiệt độ ${F2} °F ứng với bao nhiêu độ C?`}],
    sol:[ptxt([[`Thay C = ${C}: F = 1,8·${C} + 32.`,.25],[`F = ${dec(F,0)} (°F).`,.25]]),ptxt([[`${F2} = 1,8C + 32 ⇒ 1,8C = ${F2-32}.`,.25],[`C = ${dec(C2,0)} (°C).`,.25]])],chk:()=>Number.isInteger(Math.round(F*1e6)/1e6)&&Math.abs(C2-Math.round(C2))<1e-9};
});

/* ===================== Bài 26 – 28: Cộng, trừ, nhân, chia đa thức một biến ===================== */
const rc7=(r,n,lo=-9,hi=9)=>{const a=[r.nz(lo,hi)];for(let i=1;i<n;i++)a.push(r.int(lo,hi));return a};
N7x('m7i-26-collect',7,'NB',[26],r=>{
  for(;;){const a=r.nz(-6,6),b=r.nz(-6,6),c=r.nz(-6,6),d=r.nz(-6,6),e=r.nz(-9,9),f=r.nz(-9,9);if(a+b===0||c+d===0||e+f===0)continue;
    const raw=`${poly7([a,0,0])} ${c<0?MINUS:'+'} ${poly7([Math.abs(c),0])} ${e<0?MINUS:'+'} ${Math.abs(e)} ${b<0?MINUS:'+'} ${poly7([Math.abs(b),0,0])} ${d<0?MINUS:'+'} ${poly7([Math.abs(d),0])} ${f<0?MINUS:'+'} ${Math.abs(f)}`;
    const ok=[a+b,c+d,e+f];
    return mkTxt(r,{stem:`Thu gọn đa thức ${raw} ta được`,correct:poly7(ok),wrongs:[poly7([a-b,c+d,e+f]),poly7([a+b,c-d,e+f]),poly7([a+b,c+d,e-f]),poly7([a+b+c+d,0,e+f])].filter(w=>w!==poly7(ok)),
      sol:`Nhóm các hạng tử cùng bậc: (${a} + ${sg(b)})x${sup(2)} + (${c} + ${sg(d)})x + (${e} + ${sg(f)}) = ${poly7(ok)}.`,chk:()=>true})}
});
N7x('m7i-26-lead',7,'TH',[26],r=>{
  for(;;){const P=rc7(r,4),Qq=rc7(r,4),t=r.chance(.5),D=padd7(P,Qq,t?1:-1);if(D.length<2||D.length===4&&r.chance(.5))continue;
    const deg=D.length-1,lc=D[0];
    return mkNum(r,{stem:`Cho ${PX7('P',P)} và ${PX7('Q',Qq)}. Đa thức ${Px7('P')} ${t?'+':MINUS} ${Px7('Q')} có bậc là`,correct:deg,cands:[3,2,1,6,0].filter(x=>x!==deg),ok:x=>x>=0,f:String,
      sol:`${Px7('P')} ${t?'+':MINUS} ${Px7('Q')} = ${poly7(D)}, có bậc ${deg} (hệ số cao nhất ${sg(lc)}).`,chk:()=>true})}
});
TLN7x('t7i-26-val',7,'TH',[26],r=>{
  const P=rc7(r,3),Qq=rc7(r,3),x=r.nz(-3,3),t=r.chance(.5),v=pv7(P,x)+(t?1:-1)*pv7(Qq,x);
  return{kind:'tln',stem:`Cho ${PX7('P',P)} và ${PX7('Q',Qq)}. Tính giá trị của ${Px7('P')} ${t?'+':MINUS} ${Px7('Q')} tại ${I('x')} = ${sg(x)}.`,ans:v,unit:'',
    sol:`${Px7('P')} ${t?'+':MINUS} ${Px7('Q')} = ${poly7(padd7(P,Qq,t?1:-1))}; thay x = ${sg(x)} được ${sg(v)}.`,chk:()=>String(v).length<=4};
});
TLN7x('t7i-26-free',7,'TH',[26],r=>{
  const P=rc7(r,3),Qq=rc7(r,3),k=r.int(2,3),v=P[2]-k*Qq[2];
  return{kind:'tln',stem:`Cho ${PX7('P',P)} và ${PX7('Q',Qq)}. Tìm hệ số tự do của đa thức ${Px7('P')} ${MINUS} ${k}${Px7('Q')}.`,ans:v,unit:'',
    sol:`Hệ số tự do: ${sg(P[2])} − ${k}·(${sg(Qq[2])}) = ${sg(v)}.`,chk:()=>true};
});
N7x('m7i-26-perim',7,'TH',[26],r=>{
  for(;;){const a=r.int(1,5),b=r.int(-4,6),c=r.int(1,5),d=r.int(-4,6),e=r.int(1,4),f=r.int(1,8);if(!b||!d)continue;const S=[a+c+e,b+d+f];if(!S[1])continue;
    const L=(p,q)=>poly7([p,q]);
    return mkTxt(r,{stem:`Một tam giác có độ dài ba cạnh là ${L(a,b)} (cm), ${L(c,d)} (cm) và ${L(e,f)} (cm). Đa thức biểu thị chu vi của tam giác là`,correct:poly7(S),wrongs:[poly7([a+c+e,b+d-f]),poly7([a+c-e,b+d+f]),poly7([a*c*e,b+d+f]),poly7([a+c+e+b+d+f])].filter(w=>w!==poly7(S)),
      sol:`Chu vi: (${L(a,b)}) + (${L(c,d)}) + (${L(e,f)}) = ${poly7(S)} (cm).`,chk:()=>true})}
});
DS7x('ds7i-26-three',7,'TH',[26],r=>{
  for(;;){const A=rc7(r,3,-6,6),B=rc7(r,3,-6,6),C=rc7(r,3,-6,6),S=padd7(padd7(A,B),C,-1),D=padd7(A,B,-1);if(S.length<3||D.length<2)continue;
    const x0=r.pick([1,-1,2]),v=pv7(S,x0);
    return mkDS(r,{stem:`Cho ${PX7('A',A)}, ${PX7('B',B)}, ${PX7('C',C)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${Px7('A')} + ${Px7('B')} ${MINUS} ${Px7('C')} = ${poly7(S)}.`,f:`${Px7('A')} + ${Px7('B')} ${MINUS} ${Px7('C')} = ${poly7(padd7(padd7(A,B),C))}.`,why:'Cộng A và B rồi trừ từng hạng tử của C.'},
      {t:`${Px7('A')} ${MINUS} ${Px7('B')} = ${poly7(D)}.`,f:`${Px7('A')} ${MINUS} ${Px7('B')} = ${poly7(padd7(A,B))}.`,why:'Trừ các hạng tử cùng bậc.'},
      {t:`Giá trị của ${Px7('A')} + ${Px7('B')} ${MINUS} ${Px7('C')} tại ${I('x')} = ${sg(x0)} bằng ${sg(v)}.`,f:`Giá trị của ${Px7('A')} + ${Px7('B')} ${MINUS} ${Px7('C')} tại ${I('x')} = ${sg(x0)} bằng ${sg(v+2)}.`,why:`Thay x = ${sg(x0)} vào đa thức thu gọn.`},
      {t:`${Px7('B')} + ${Px7('A')} = ${Px7('A')} + ${Px7('B')}.`,f:`${Px7('B')} ${MINUS} ${Px7('A')} = ${Px7('A')} ${MINUS} ${Px7('B')}.`,why:'Phép cộng đa thức có tính giao hoán; B − A là đa thức đối của A − B.'}],chk:()=>!(D.every(z=>z===0))})}
});
TL7x('tl7i-26-find',7,'TH','alg',[26],r=>{
  for(;;){const P=rc7(r,4,-6,6),Qq=rc7(r,4,-6,6),R=padd7(Qq,P,-1);if(R.length<3)continue;const v=pv7(R,1);
    return{kind:'tl',title:'Cộng, trừ đa thức một biến',parts:[{pts:.5,html:`Cho ${PX7('P',P)} và ${PX7('Q',Qq)}. Tìm đa thức ${Px7('R')} sao cho ${Px7('R')} + ${Px7('P')} = ${Px7('Q')}.`},{pts:.5,html:`Tính ${I('R')}(1) và cho biết bậc, hệ số tự do của ${Px7('R')}.`}],
      sol:[ptxt([[`${Px7('R')} = ${Px7('Q')} ${MINUS} ${Px7('P')} = ${pp7(Qq)} ${MINUS} ${pp7(P)}.`,.25],[`${Px7('R')} = ${poly7(R)}.`,.25]]),
        ptxt([[`R(1) = ${sg(v)}.`,.25],[`Bậc ${R.length-1}, hệ số tự do ${sg(R[R.length-1])}.`,.25]])],chk:()=>true}}
});
N7x('m7i-27-mono',7,'TH',[27],r=>{
  const a=r.nz(-5,5),m=r.int(1,2),B=rc7(r,3,-6,6),ok=pmul7([a,...Array(m).fill(0)],B);
  const mono=poly7([a,...Array(m).fill(0)]);
  return mkTxt(r,{stem:`Kết quả của phép nhân ${mono} · ${pp7(B)} là`,correct:poly7(ok),wrongs:[poly7(pmul7([a,...Array(m-1).fill(0)],B)),poly7(padd7(pmul7([a,...Array(m).fill(0)],[B[0],0,0]),[B[1],B[2]])),poly7(pmul7([-a,...Array(m).fill(0)],B)),poly7(pmul7([a,...Array(m+1).fill(0)],B))],
    sol:`Nhân ${mono} với từng hạng tử: ${poly7(ok)}.`,chk:()=>true});
});
N7x('m7i-27-deg',7,'NB',[27],r=>{
  const m=r.int(1,4),n=r.int(1,4),A=rc7(r,m+1),B=rc7(r,n+1),d=m+n;
  return mkNum(r,{stem:`Cho ${PX7('A',A)} và ${PX7('B',B)}. Bậc của đa thức ${Px7('A')}·${Px7('B')} là`,correct:d,cands:[m*n,Math.max(m,n),d+1,d-1].filter(x=>x!==d),ok:x=>x>0,f:String,
    sol:`Bậc của tích bằng tổng các bậc: ${m} + ${n} = ${d}.`,chk:()=>pmul7(A,B).length-1===d});
});
TLN7x('t7i-27-coef',7,'TH',[27],r=>{
  const A=rc7(r,2,-6,6),B=rc7(r,3,-6,6),P=pmul7(A,B),k=r.int(1,2),v=P[3-k];
  return{kind:'tln',stem:`Tìm hệ số của ${k===1?I('x'):I('x')+sup(2)} trong đa thức tích ${pp7(A)}${pp7(B)}.`,ans:v,unit:'',
    sol:`${pp7(A)}${pp7(B)} = ${poly7(P)}; hệ số của ${k===1?'x':'x²'} là ${sg(v)}.`,chk:()=>true};
});
N7x('m7i-27-sq',7,'TH',[27],r=>{
  const a=r.int(1,3),b=r.nz(-6,6),ok=pmul7([a,b],[a,b]);
  return mkTxt(r,{stem:`Kết quả của phép nhân ${pp7([a,b])}${pp7([a,b])} là`,correct:poly7(ok),wrongs:[poly7([a*a,0,b*b]),poly7([a*a,a*b,b*b]),poly7([a*a,-2*a*b,b*b]),poly7([a*a,2*a*b,-b*b])],
    sol:`Nhân từng hạng tử: ${a*a===1?'':a*a}x${sup(2)} ${a*b<0?MINUS:'+'} ${Math.abs(a*b)}x ${a*b<0?MINUS:'+'} ${Math.abs(a*b)}x + ${b*b} = ${poly7(ok)}.`,chk:()=>true});
});
DS7x('ds7i-27-mul',7,'TH',[27],r=>{
  const a=r.nz(-6,6),b=r.nz(-6,6).valueOf(),c=r.nz(-4,4),P=pmul7([1,a],[1,b]),M=pmul7([c,0],[1,a]),x0=r.pick([-1,1,2]);if(a+b===0)return T.ds['ds7i-27-mul'].gen(r);
  return mkDS(r,{stem:`Cho ${PX7('A',[1,a])}, ${PX7('B',[1,b])}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${Px7('A')}·${Px7('B')} = ${poly7(P)}.`,f:`${Px7('A')}·${Px7('B')} = ${poly7([1,0,a*b])}.`,why:'Nhân từng hạng tử của A với từng hạng tử của B.'},
    {t:`${poly7([c,0])}·${Px7('A')} = ${poly7(M)}.`,f:`${poly7([c,0])}·${Px7('A')} = ${poly7([c,0,a])}.`,why:'Nhân đơn thức với từng hạng tử.'},
    {t:`Đa thức ${Px7('A')}·${Px7('B')} có bậc 2.`,f:`Đa thức ${Px7('A')}·${Px7('B')} có bậc 1.`,why:'1 + 1 = 2.'},
    {t:`Giá trị của ${Px7('A')}·${Px7('B')} tại ${I('x')} = ${sg(x0)} bằng ${sg((x0+a)*(x0+b))}.`,f:`Giá trị của ${Px7('A')}·${Px7('B')} tại ${I('x')} = ${sg(x0)} bằng ${sg((x0+a)*(x0+b)+x0+3)}.`,why:`(${sg(x0+a)})·(${sg(x0+b)}) = ${sg((x0+a)*(x0+b))}.`}],chk:()=>x0+3!==0&&P[1]!==0});
});
TL7x('tl7i-27-const',7,'VD','alg',[27],r=>{
  for(;;){const a=r.nz(-5,5),b=r.nz(-5,5);if(a===b)continue;/* x(x+a) − (x+b)(x+a−b) = ab − ... */
    const E=padd7(pmul7([1,0],[1,a]),pmul7([1,b],[1,a-b]),-1);if(E.length!==1)continue;
    return{kind:'tl',title:'Nhân đa thức một biến',parts:[{pts:.5,html:`Thu gọn biểu thức ${I('M')} = ${I('x')}${pp7([1,a])} ${MINUS} ${pp7([1,b])}${pp7([1,a-b])}.`},{pts:.5,html:`Chứng tỏ giá trị của ${I('M')} không phụ thuộc vào giá trị của biến ${I('x')}.`}],
      sol:[ptxt([[`x${pp7([1,a])} = ${poly7([1,a,0])}; ${pp7([1,b])}${pp7([1,a-b])} = ${poly7(pmul7([1,b],[1,a-b]))}.`,.25],[`M = ${sg(E[0])}.`,.25]]),
        ptxt([[`Sau khi thu gọn, M là hằng số ${sg(E[0])} (không còn chứa x).`,.25],[`Vậy giá trị của M không phụ thuộc vào x.`,.25]])],chk:()=>[0,1,2,-3].every(x=>x*(x+a)-(x+b)*(x+a-b)===E[0])}}
});
TLN7x('t7i-27-area',7,'TH',[27],r=>{
  const a=r.int(1,6),b=r.int(1,6),x=r.int(2,9),P=pmul7([2,a],[1,b]),v=pv7(P,x);
  return{kind:'tln',stem:`Một hình chữ nhật có chiều dài ${pp7([2,a])} cm và chiều rộng ${pp7([1,b])} cm. Diện tích hình chữ nhật được biểu thị bởi đa thức ${poly7(P)}. Tính diện tích khi ${I('x')} = ${x} (đơn vị: cm²).`,ans:v,unit:'cm²',
    sol:`Thay x = ${x}: ${2*x+a}·${x+b} = ${v} (cm²).`,chk:()=>v===(2*x+a)*(x+b)&&v<10000};
});
N7x('m7i-28-mono',7,'NB',[28],r=>{
  const a=r.nz(-6,6),k=r.nz(-4,4),m=r.int(3,6),n=r.int(1,m-1),A=a*k;
  return mkTxt(r,{stem:`Kết quả của phép chia ${poly7([A,...Array(m).fill(0)])} : ${k<0?pp7([k,...Array(n).fill(0)]):poly7([k,...Array(n).fill(0)])} là`,correct:poly7([a,...Array(m-n).fill(0)]),wrongs:[poly7([-a,...Array(m-n).fill(0)]),poly7([a,...Array(m+n).fill(0)]),poly7([A-k,...Array(m-n).fill(0)]),poly7([a*2,...Array(Math.max(m-n-1,0)).fill(0)])],
    sol:`Chia hệ số cho hệ số, luỹ thừa của x cho luỹ thừa của x: ${sg(A)} : ${sg(k)} = ${sg(a)}; x${sup(m)} : x${n>1?sup(n):''} = x${m-n>1?sup(m-n):''}.`,chk:()=>true});
});
TLN7x('t7i-28-rem',7,'TH',[28],r=>{
  const P=rc7(r,4,-5,5),a=r.nz(-3,3),[q,rem]=dlin7(P,a);
  return{kind:'tln',stem:`Tìm số dư khi chia đa thức ${poly7(P)} cho ${poly7([1,-a])}.`,ans:rem,unit:'',
    sol:`Thực hiện phép chia được thương ${poly7(q)} và dư ${sg(rem)}.`,chk:()=>rem===pv7(P,a)&&String(rem).length<=4};
});
N7x('m7i-28-quot',7,'TH',[28],r=>{
  const p=r.nz(-4,4),q=r.nz(-5,5),c=r.nz(-4,4),d=r.nz(-6,6),A=pmul7([1,p,q],[c,d]);
  return mkTxt(r,{stem:`Thương của phép chia ${pp7(A)} : ${pp7([1,p,q])} là`,correct:poly7([c,d]),wrongs:[poly7([c,-d]),poly7([-c,d]),poly7([c,d+p]),poly7([c,0,d])],
    sol:`Chia hạng tử bậc cao nhất: ${poly7([A[0],0,0,0])} : x${sup(2)} = ${poly7([c,0])}; tiếp tục chia được thương ${poly7([c,d])}, dư 0.`,chk:()=>pmul7([1,p,q],[c,d]).every((z,i)=>z===A[i])});
});
TLN7x('t7i-28-m',7,'VD',[28],r=>{
  const P=rc7(r,3,-6,6),a=r.nz(-3,3),m=-pv7([...P,0],a);
  return{kind:'tln',stem:`Tìm ${I('m')} để đa thức ${poly7([...P,0])} + ${I('m')} chia hết cho ${poly7([1,-a])}.`,ans:m,unit:'',
    sol:`Chia ${poly7([...P,0])} cho ${poly7([1,-a])} được dư ${sg(-m)}; đa thức đã cho có dư ${sg(-m)} + m. Chia hết khi m = ${sg(m)}.`,chk:()=>pv7([...P,m],a)===0&&String(m).length<=4};
});
DS7x('ds7i-28-div',7,'TH',[28],r=>{
  for(;;){const a=r.nz(-3,3),Qq=rc7(r,3,-4,4),rem=r.int(-5,5),P=padd7(pmul7(Qq,[1,-a]),[rem]);if(P.length!==4)continue;
    return mkDS(r,{stem:`Cho ${PX7('P',P)}. Thực hiện phép chia ${Px7('P')} cho ${poly7([1,-a])}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Thương của phép chia là ${poly7(Qq)}.`,f:`Thương của phép chia là ${poly7(padd7(Qq,[0,1,0]))}.`,why:'Chia theo cột dọc.'},
      {t:`Dư của phép chia là ${sg(rem)}.`,f:`Dư của phép chia là ${sg(rem+1)}.`,why:`Chia theo cột dọc được P(x) = (${poly7([1,-a])})(${poly7(Qq)})${rem?` ${rem<0?MINUS:'+'} ${Math.abs(rem)}`:''}, nên dư là ${sg(rem)}.`},
      {t:`${rem===0?'P(x) chia hết':'P(x) không chia hết'} cho ${poly7([1,-a])}.`,f:`${rem===0?'P(x) không chia hết':'P(x) chia hết'} cho ${poly7([1,-a])}.`,why:'Phép chia hết khi dư bằng 0.'},
      {t:`Bậc của thương là 2.`,f:`Bậc của thương là 3.`,why:'Bậc của thương = 3 − 1 = 2.'}],chk:()=>pv7(P,a)===rem})}
});
N7x('m7i-28-check',7,'VD',[28],r=>{
  for(;;){const a=r.nz(-5,5),b=r.int(-6,6),c=r.nz(-6,6),ok=[a,b,c,-(a+b+c)];if(ok[3]===0)continue;
    const W=[...new Set([[a,b,c,-(a+b+c)+1],[a,b,c,(a+b+c)],[a,-b,c,-(a+b+c)-2],[a,b,-c,-(a+b+c)],[a,b,c,-(a+b+c)-1]].filter(w=>pv7(w,1)!==0).map(poly7))];if(W.length<3)continue;
    return mkTxt(r,{stem:`Đa thức nào sau đây chia hết cho ${I('x')} ${MINUS} 1?`,correct:poly7(ok),wrongs:W,
      sol:`Chia P(x) cho x − 1 được P(x) = (x − 1)·Q(x) + R với R là một số. Thay x = 1 được P(1) = R. Vậy P(x) chia hết cho x − 1 khi P(1) = 0, mà P(1) là tổng các hệ số: ${poly7(ok)} có tổng hệ số ${a} + ${sg(b)} + ${sg(c)} + ${sg(ok[3])} = 0.`,chk:()=>pv7(ok,1)===0})}
});
TL7x('tl7i-28-div2',7,'VD','alg',[28],r=>{
  const p=r.nz(-3,3),q=r.nz(-4,4),c=r.int(1,3),d=r.nz(-5,5),re=[r.int(-3,3),r.int(-5,5)],A=padd7(pmul7([1,p,q],[c,d]),re);
  const has=re[0]||re[1],R=[...re];while(R.length>1&&R[0]===0)R.shift();
  return{kind:'tl',title:'Chia đa thức một biến',parts:[{pts:.5,html:`Thực hiện phép chia ${pp7(A)} : ${pp7([1,p,q])}.`},{pts:.5,html:`Viết ${pp7(A)} dưới dạng (${poly7([1,p,q])})·${I('Q')}(${I('x')}) + ${I('R')}(${I('x')}) và tính ${I('R')}(2).`}],
    sol:[ptxt([[`Chia ${poly7([A[0],0,0,0])} cho x${sup(2)} được ${poly7([c,0])}, nhân rồi trừ; chia tiếp được ${sg(d)}.`,.25],[`Thương ${poly7([c,d])}, dư ${poly7(R)}.`,.25]]),
      ptxt([[`${poly7(A)} = (${poly7([1,p,q])})(${poly7([c,d])})${has?(R.length>1?` + ${pp7(R)}`:` ${R[0]<0?MINUS:'+'} ${Math.abs(R[0])}`):''}.`,.25],[`R(2) = ${sg(pv7(R,2))}.`,.25]])],chk:()=>A.length===4};
});

/* ===================== Bài 29: Làm quen với biến cố ===================== */
N7x('m7i-29-imp',8,'NB',[29],r=>{
  const n=r.int(10,30),t=r.chance(.5);
  const IMP=[`“Rút được thẻ ghi số ${n+r.int(1,9)}”`,`“Rút được thẻ ghi số 0”`,`“Rút được thẻ ghi số lớn hơn ${n}”`],SURE=[`“Rút được thẻ ghi số nhỏ hơn ${n+1}”`,`“Rút được thẻ ghi số khác 0”`,`“Rút được thẻ ghi số không vượt quá ${n}”`];
  const RND=[`“Rút được thẻ ghi số chẵn”`,`“Rút được thẻ ghi số chia hết cho 5”`,`“Rút được thẻ ghi số nhỏ hơn ${r.int(3,n-2)}”`,`“Rút được thẻ ghi số nguyên tố”`];
  return mkTxt(r,{stem:`Một hộp có ${n} tấm thẻ được đánh số 1, 2, …, ${n}. Rút ngẫu nhiên một tấm thẻ. Biến cố nào sau đây là biến cố ${t?'không thể':'chắc chắn'}?`,correct:r.pick(t?IMP:SURE),wrongs:[...r.shuffle(RND).slice(0,2),r.pick(t?SURE:IMP)],
    sol:t?'Biến cố không thể là biến cố không bao giờ xảy ra.':'Biến cố chắc chắn là biến cố luôn xảy ra.',chk:()=>true});
});
N7x('m7i-29-dice2',8,'NB',[29],r=>{
  const k=r.pick(['sure','imp','rnd']);
  const S={sure:['“Tổng số chấm trên hai con xúc xắc lớn hơn 1”','“Tổng số chấm không vượt quá 12”','“Tổng số chấm ít nhất bằng 2”'],imp:['“Tổng số chấm bằng 13”','“Tổng số chấm bằng 1”','“Tổng số chấm lớn hơn 12”'],rnd:['“Tổng số chấm bằng 7”','“Tổng số chấm là số chẵn”','“Hai con xúc xắc xuất hiện cùng số chấm”','“Tổng số chấm lớn hơn 10”']};
  const nm={sure:'biến cố chắc chắn',imp:'biến cố không thể',rnd:'biến cố ngẫu nhiên'};
  const others=Object.keys(S).filter(z=>z!==k);
  return mkTxt(r,{stem:`Gieo đồng thời hai con xúc xắc cân đối. Biến cố nào sau đây là ${nm[k]}?`,correct:r.pick(S[k]),wrongs:[...r.shuffle(S[others[0]]).slice(0,2),r.pick(S[others[1]])],
    sol:'Tổng số chấm của hai con xúc xắc nhận các giá trị từ 2 đến 12.',chk:()=>true});
});
N7x('m7i-29-ball',8,'TH',[29],r=>{
  const d=r.int(3,8),x=r.int(2,8),k=r.int(1,Math.min(6,d+x));
  const kind=k>x?'chắc chắn':(k>d+x?'':'ngẫu nhiên');
  return mkTxt(r,{stem:`Một hộp có ${d} viên bi đỏ và ${x} viên bi xanh có cùng kích thước. Lấy ngẫu nhiên đồng thời ${k} viên bi. Biến cố “Trong ${k} viên bi lấy ra có ít nhất một viên bi đỏ” là`,correct:`biến cố ${kind}`,wrongs:[`biến cố ${kind==='chắc chắn'?'ngẫu nhiên':'chắc chắn'}`,'biến cố không thể',`biến cố không xác định được`],
    sol:k>x?`Số bi xanh chỉ có ${x} < ${k} nên trong ${k} viên luôn có ít nhất một viên bi đỏ.`:`Có thể lấy được ${k} viên đều màu xanh (vì có ${x} viên xanh), cũng có thể lấy được bi đỏ.`,chk:()=>k<=d+x});
});
TLN7x('t7i-29-least',8,'VD',[29],r=>{
  const d=r.int(3,12),x=r.int(3,12),v=r.int(4,10),t=r.chance(.5),ans=t?x+v+1:d+v+1;
  return{kind:'tln',stem:`Một hộp có ${d} viên bi đỏ, ${x} viên bi xanh và ${v} viên bi vàng. Phải lấy ra ít nhất bao nhiêu viên bi (không nhìn vào hộp) để biến cố “Có ít nhất một viên bi ${t?'đỏ':'xanh'}” là biến cố chắc chắn?`,ans,unit:'viên',
    sol:`Trường hợp xấu nhất là lấy hết ${t?x+v:d+v} viên không phải màu ${t?'đỏ':'xanh'}. Lấy thêm 1 viên nữa thì chắc chắn có bi ${t?'đỏ':'xanh'}: ${ans} viên.`,chk:()=>true};
});
TLN7x('t7i-29-count',8,'TH',[29],r=>{
  const n=r.int(12,30),m=r.pick([3,4,5,6]),c=Math.floor(n/m);
  return{kind:'tln',stem:`Một hộp có ${n} tấm thẻ đánh số 1, 2, …, ${n}. Rút ngẫu nhiên một tấm thẻ. Có bao nhiêu kết quả làm cho biến cố “Số ghi trên thẻ chia hết cho ${m}” xảy ra?`,ans:c,unit:'',
    sol:`Các số chia hết cho ${m} từ 1 đến ${n}: ${m}, ${2*m}, …, ${c*m}; có ${c} số.`,chk:()=>c>0};
});
DS7x('ds7i-29-coin',8,'NB',[29],r=>{
  const n=r.int(2,3);
  return mkDS(r,{stem:`Tung ${n} đồng xu cân đối và quan sát mặt xuất hiện (sấp hoặc ngửa). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`“Có ít nhất một đồng xu xuất hiện mặt sấp” là biến cố ngẫu nhiên.`,f:`“Có ít nhất một đồng xu xuất hiện mặt sấp” là biến cố chắc chắn.`,why:'Có thể tất cả đều ngửa.'},
    {t:`“Số đồng xu xuất hiện mặt ngửa không vượt quá ${n}” là biến cố chắc chắn.`,f:`“Số đồng xu xuất hiện mặt ngửa không vượt quá ${n}” là biến cố ngẫu nhiên.`,why:`Chỉ có ${n} đồng xu.`},
    {t:`“Có ${n+1} đồng xu xuất hiện mặt ngửa” là biến cố không thể.`,f:`“Có ${n+1} đồng xu xuất hiện mặt ngửa” là biến cố ngẫu nhiên.`,why:`Chỉ tung ${n} đồng xu.`},
    {t:'“Tất cả các đồng xu xuất hiện cùng một mặt” là biến cố ngẫu nhiên.',f:'“Tất cả các đồng xu xuất hiện cùng một mặt” là biến cố không thể.',why:'Có thể cùng sấp hoặc cùng ngửa, cũng có thể khác nhau.'}],chk:()=>true});
});
TL7x('tl7i-29-class',8,'TH','stat',[29],r=>{
  const n=r.int(15,30),a=r.int(2,n-3);
  const E=[[`A: “Rút được thẻ ghi số nhỏ hơn ${n+1}”`,'chắc chắn'],[`B: “Rút được thẻ ghi số lớn hơn ${n}”`,'không thể'],[`C: “Rút được thẻ ghi số nhỏ hơn ${a}”`,'ngẫu nhiên'],[`D: “Rút được thẻ ghi số có hai chữ số”`,'ngẫu nhiên']];
  return{kind:'tl',title:'Làm quen với biến cố',parts:[{pts:.5,html:`Một hộp có ${n} tấm thẻ được đánh số 1, 2, …, ${n}. Rút ngẫu nhiên một tấm thẻ. Trong các biến cố sau, biến cố nào là biến cố chắc chắn, biến cố không thể, biến cố ngẫu nhiên? ${E.map(e=>e[0]).join('; ')}.`},{pts:.5,html:`Liệt kê các kết quả làm cho biến cố C xảy ra.`}],
    sol:[ptxt([[`A là biến cố chắc chắn; B là biến cố không thể.`,.25],[`C và D là các biến cố ngẫu nhiên.`,.25]]),ptxt([[`Các số nhỏ hơn ${a}: ${a>4?`1, 2, …, ${a-1}`:[...Array(a-1)].map((_,i)=>i+1).join(', ')}.`,.25],[`Có ${a-1} kết quả làm cho C xảy ra.`,.25]])],chk:()=>a>=2};
});
N7x('m7i-29-many',8,'TH',[29],r=>{
  const L=r.shuffle([['Ngày mai trời mưa',0],['Mặt trời mọc ở hướng đông',1],['Gieo xúc xắc được 7 chấm',2],['Gieo xúc xắc được số chấm lẻ',0],['Một năm có 12 tháng',1],['Bạn An đạt điểm 10 trong bài kiểm tra tới',0],['Nước sôi ở 20 °C trong điều kiện bình thường',2],['Tung đồng xu được mặt ngửa',0]]).slice(0,5);
  const t=r.int(0,2),nm=['ngẫu nhiên','chắc chắn','không thể'][t],c=L.filter(e=>e[1]===t).length;
  return mkNum(r,{stem:`Cho các biến cố: ${L.map((e,i)=>`(${i+1}) “${e[0]}”`).join('; ')}. Có bao nhiêu biến cố ${nm}?`,correct:c,cands:[0,1,2,3,4,5].filter(x=>x!==c),ok:x=>x>=0,f:String,
    sol:`Các biến cố ${nm}: ${L.map((e,i)=>e[1]===t?`(${i+1})`:'').filter(Boolean).join(', ')||'không có'}.`,chk:()=>true});
});

/* ===================== Bài 31 – 33: Quan hệ góc – cạnh, đường vuông góc – đường xiên, bất đẳng thức tam giác ===================== */
N7x('m7i-31-big',9,'NB',[31],r=>{
  const s=distinctInts(r,3,3,12).sort((a,b)=>a-b);if(s[0]+s[1]<=s[2])return T.nlc['m7i-31-big'].gen(r);
  const nm=r.shuffle(['AB','BC','CA']),opp={AB:'C',BC:'A',CA:'B'},t=r.chance(.5),k=t?2:0;
  return mkTxt(r,{stem:`Tam giác ${I('ABC')} có ${I(nm[0])} = ${s[0]} cm, ${I(nm[1])} = ${s[1]} cm, ${I(nm[2])} = ${s[2]} cm. Góc ${t?'lớn':'nhỏ'} nhất của tam giác là`,correct:ANG(opp[nm[k]]),wrongs:['A','B','C'].filter(v=>v!==opp[nm[k]]).map(ANG).concat(['Không xác định được']),
    sol:`Trong một tam giác, góc đối diện với cạnh ${t?'lớn':'nhỏ'} hơn thì ${t?'lớn':'nhỏ'} hơn. Cạnh ${t?'lớn':'nhỏ'} nhất là ${nm[k]} nên góc ${t?'lớn':'nhỏ'} nhất là ${ANG(opp[nm[k]])}.`,chk:()=>true});
});
N7x('m7i-31-side',9,'TH',[31],r=>{
  for(;;){const A=r.int(6,20)*5,B=r.int(6,20)*5,C=180-A-B;if(C<=10||new Set([A,B,C]).size<3)continue;
    const ord=[['BC',A],['CA',B],['AB',C]].sort((x,y)=>x[1]-y[1]).map(x=>I(x[0]));
    const t=r.chance(.5),ok=t?ord.join(' < '):ord.slice().reverse().join(' > ');
    return mkTxt(r,{stem:`Tam giác ${I('ABC')} có ${ANG('A')} = ${A}°, ${ANG('B')} = ${B}°. Khẳng định nào sau đây đúng?`,correct:ok,wrongs:[[ord[1],ord[0],ord[2]],[ord[0],ord[2],ord[1]],[ord[2],ord[1],ord[0]]].map(o=>t?o.join(' < '):o.slice().reverse().join(' > ')),
      sol:`${ANG('C')} = 180° − ${A}° − ${B}° = ${C}°. Cạnh đối diện góc lớn hơn thì lớn hơn nên ${ord.join(' < ')}.`,chk:()=>true})}
});
DS7x('ds7i-31-tri',9,'TH',[31],r=>{
  for(;;){const B=r.int(5,14)*5,C=r.int(5,14)*5,A=180-B-C;if(A<=0||B===C||A===B||A===C||A===90||B>=90||C>=90)continue;
    const mx=[['BC',A],['CA',B],['AB',C]].sort((x,y)=>y[1]-x[1]);
    return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${ANG('B')} = ${B}°, ${ANG('C')} = ${C}°. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${ANG('A')} = ${A}°.`,f:`${ANG('A')} = ${A+10}°.`,why:`180° − ${B}° − ${C}° = ${A}°.`},
      {t:`${I(B>C?'AC':'AB')} > ${I(B>C?'AB':'AC')}.`,f:`${I(B>C?'AB':'AC')} > ${I(B>C?'AC':'AB')}.`,why:`${ANG(B>C?'B':'C')} > ${ANG(B>C?'C':'B')} nên cạnh đối diện lớn hơn.`},
      {t:`Cạnh lớn nhất của tam giác là ${I(mx[0][0])}.`,f:`Cạnh lớn nhất của tam giác là ${I(mx[2][0])}.`,why:`Đối diện với góc lớn nhất (${mx[0][1]}°).`},
      {t:`Tam giác ${I('ABC')} là tam giác ${A>90?'tù':(A===90?'vuông':'nhọn')}${A<90&&(B>=90||C>=90)?'':''}.`,f:`Tam giác ${I('ABC')} là tam giác ${A>90?'nhọn':'tù'}.`,why:`Góc lớn nhất bằng ${Math.max(A,B,C)}°.`}],chk:()=>Math.max(A,B,C)!==90&&B<90&&C<90})}
});
TL7x('tl7i-31-cmp',9,'TH','geo',[31],r=>{
  for(;;){const A=r.int(4,10)*10,B=r.int(6,14)*5,C=180-A-B;if(C<=0||new Set([A,B,C]).size<3)continue;
    const ord=[['BC',A],['CA',B],['AB',C]].sort((x,y)=>x[1]-y[1]);
    return{kind:'tl',title:'Quan hệ giữa góc và cạnh đối diện',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')} có ${ANG('A')} = ${A}°, ${ANG('B')} = ${B}°. So sánh ba cạnh của tam giác ${I('ABC')}.`},{pts:.5,html:`Tia phân giác của ${ANG('A')} cắt ${I('BC')} tại ${I('D')}. So sánh ${I('AD')} và ${I('DC')}.`}],
      sol:[ptxt([[`${ANG('C')} = 180° − ${A}° − ${B}° = ${C}°.`,.25],[`Vì ${ord.map(o=>o[1]+'°').join(' < ')} nên ${ord.map(o=>o[0]).join(' < ')}.`,.25]]),
        ptxt([[`${ANG('DAC')} = ${A}° : 2 = ${A/2}°.`,.25],[`Trong tam giác ADC: ${C>A/2?`${ANG('C')} = ${C}° > ${ANG('DAC')} nên AD > DC`:(C<A/2?`${ANG('C')} = ${C}° < ${ANG('DAC')} nên AD < DC`:'hai góc bằng nhau nên AD = DC')}.`,.25]])],chk:()=>A%2===0}}
});
N7x('m7i-31-obt',9,'NB',[31],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?`Trong tam giác tù, cạnh lớn nhất là`:'Trong tam giác vuông, cạnh lớn nhất là',correct:t?'cạnh đối diện với góc tù':'cạnh huyền',wrongs:t?['cạnh kề với góc tù','cạnh đối diện với góc nhỏ nhất','không xác định được']:['cạnh góc vuông lớn hơn','cạnh đối diện với góc nhọn lớn hơn','không xác định được'],
    sol:`Góc ${t?'tù':'vuông'} là góc lớn nhất của tam giác nên cạnh đối diện với nó là cạnh lớn nhất.`,chk:()=>true});
});
N7x('m7i-32-short',9,'NB',[32],r=>{
  const P=r.pick(['A','M','S']),t=r.chance(.5);
  return mkTxt(r,{stem:`Cho điểm ${I(P)} nằm ngoài đường thẳng ${I('d')}, ${I(P+'H')} ⊥ ${I('d')} tại ${I('H')}, các điểm ${I('B')}, ${I('C')} thuộc ${I('d')} và khác ${I('H')}. ${t?'Khẳng định nào sau đây đúng?':'Đoạn thẳng nào ngắn nhất?'}`,correct:t?`${I(P+'H')} < ${I(P+'B')}`:I(P+'H'),wrongs:t?[`${I(P+'H')} > ${I(P+'B')}`,`${I(P+'H')} = ${I(P+'C')}`,`${I(P+'B')} < ${I(P+'H')}`]:[I(P+'B'),I(P+'C'),I('BC')],
    sol:`${P}H là đường vuông góc, ${P}B, ${P}C là các đường xiên; đường vuông góc ngắn hơn mọi đường xiên.`,chk:()=>true});
});
N7x('m7i-32-proj',9,'TH',[32],r=>{
  const b=r.int(2,9),c=r.int(2,9);if(b===c)return T.nlc['m7i-32-proj'].gen(r);
  const big=b>c?'AB':'AC',sm=b>c?'AC':'AB';
  return mkTxt(r,{stem:`Cho điểm ${I('A')} nằm ngoài đường thẳng ${I('d')}, ${I('AH')} ⊥ ${I('d')} (${I('H')} ∈ ${I('d')}). Lấy ${I('B')}, ${I('C')} thuộc ${I('d')} nằm khác phía đối với ${I('H')} sao cho ${I('HB')} = ${b} cm, ${I('HC')} = ${c} cm. Khẳng định nào sau đây đúng?`,correct:`${I(big)} > ${I(sm)}`,wrongs:[`${I(big)} < ${I(sm)}`,`${I('AB')} = ${I('AC')}`,`${I('AH')} > ${I(sm)}`],
    sol:`Hai đường xiên ${I('AB')}, ${I('AC')} có hình chiếu ${I('HB')}, ${I('HC')}; hình chiếu lớn hơn thì đường xiên lớn hơn: ${big} > ${sm}.`,chk:()=>true});
});
N7x('m7i-32-mid',9,'TH',[32],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')}, điểm ${I('M')} nằm giữa ${I('A')} và ${I('C')}. Khẳng định nào sau đây đúng?`,correct:t?`${I('BA')} < ${I('BM')} < ${I('BC')}`:`${I('BC')} > ${I('BM')} > ${I('BA')}`,wrongs:t?[`${I('BM')} < ${I('BA')} < ${I('BC')}`,`${I('BA')} < ${I('BC')} < ${I('BM')}`,`${I('BM')} = ${I('BC')}`]:[`${I('BM')} > ${I('BC')} > ${I('BA')}`,`${I('BC')} > ${I('BA')} > ${I('BM')}`,`${I('BA')} = ${I('BM')}`],
    sol:'BA ⊥ AC nên BA là đường vuông góc; BM, BC là đường xiên có hình chiếu AM < AC. Do đó BA < BM < BC.',chk:()=>true});
});
DS7x('ds7i-32-river',9,'TH',[32],r=>{
  const h=r.int(30,80),b=h+r.int(5,30),c=b+r.int(5,40);
  return mkDS(r,{stem:`Bạn Minh đứng ở điểm ${I('A')} cách bờ sông (xem như đường thẳng ${I('d')}). Kẻ ${I('AH')} ⊥ ${I('d')} (${I('H')} ∈ ${I('d')}); ${I('B')}, ${I('C')} là hai điểm trên ${I('d')} cùng phía đối với ${I('H')} và ${I('HB')} < ${I('HC')}. Biết ${I('AH')} = ${h} m. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AB')} < ${I('AC')}.`,f:`${I('AB')} > ${I('AC')}.`,why:'Hình chiếu HB < HC.'},
    {t:`Đường đi ngắn nhất từ ${I('A')} ra bờ sông dài ${h} m.`,f:`Đường đi ngắn nhất từ ${I('A')} ra bờ sông dài hơn ${h} m.`,why:'Đường vuông góc ngắn nhất.'},
    {t:`Có thể ${I('AB')} = ${b} m.`,f:`Có thể ${I('AB')} = ${h-r.int(3,9)} m.`,why:`Đường xiên AB phải lớn hơn AH = ${h} m.`},
    {t:`Khoảng cách từ ${I('A')} đến đường thẳng ${I('d')} bằng độ dài ${I('AH')}.`,f:`Khoảng cách từ ${I('A')} đến đường thẳng ${I('d')} bằng độ dài ${I('AB')}.`,why:'Khoảng cách từ một điểm đến đường thẳng là độ dài đường vuông góc.'}],chk:()=>c>b});
});
TLN7x('t7i-32-dist',9,'TH',[32],r=>{
  for(;;){const [a,b,c]=r.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]),t=r.chance(.5);
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${a} cm, ${I('AC')} = ${b} cm, ${I('BC')} = ${c} cm. Tính khoảng cách từ điểm ${t?I('B'):I('C')} đến đường thẳng ${t?I('AC'):I('AB')} (đơn vị: cm).`,ans:t?a:b,unit:'cm',
      sol:`${t?'BA ⊥ AC':'CA ⊥ AB'} nên khoảng cách cần tìm là ${t?'BA':'CA'} = ${t?a:b} cm (đường vuông góc, không phải đường xiên ${t?'BC':'CB'}).`,chk:()=>true}}
});
TL7x('tl7i-32-prove',9,'VD','geo',[32],r=>{
  const P=r.pick([['ABC','A','C','M'],['DEF','D','F','K']]),[t,a,c,m]=P,b=t.replace(a,'').replace(c,'');
  return{kind:'tl',title:'Đường vuông góc và đường xiên',parts:[{pts:.5,html:`Cho tam giác ${I(t)} vuông tại ${I(a)}, điểm ${I(m)} nằm giữa ${I(a)} và ${I(c)}. Chứng minh ${I(b+m)} < ${I(b+c)}.`},{pts:.5,html:`Kẻ ${I(m+'H')} ⊥ ${I(b+c)} (${I('H')} ∈ ${I(b+c)}). Chứng minh ${I(m+'H')} < ${I(m+c)} và ${I(m+'H')} < ${I(b+m)}.`}],
    sol:[ptxt([[`${b}${a} ⊥ ${a}${c}; ${b}${m}, ${b}${c} là hai đường xiên kẻ từ ${b} đến đường thẳng ${a}${c}, có hình chiếu ${a}${m} < ${a}${c}.`,.25],[`Nên ${b}${m} < ${b}${c}.`,.25]]),
      ptxt([[`${m}H là đường vuông góc, ${m}${c} là đường xiên kẻ từ ${m} đến ${b}${c} nên ${m}H < ${m}${c}.`,.25],[`Tương tự, ${m}${b} là đường xiên kẻ từ ${m} đến ${b}${c} nên ${m}H < ${b}${m}.`,.25]])],chk:()=>b.length===1};
});
N7x('m7i-33-range',9,'TH',[33],r=>{
  const a=r.int(4,15),b=r.int(2,a-1);
  return mkTxt(r,{stem:`Tam giác ${I('ABC')} có ${I('AB')} = ${a} cm, ${I('AC')} = ${b} cm. Độ dài cạnh ${I('BC')} thoả mãn`,correct:`${a-b} < ${I('BC')} < ${a+b}`,wrongs:[`${b} < ${I('BC')} < ${a}`,`${a-b} ≤ ${I('BC')} ≤ ${a+b}`,`${I('BC')} > ${a+b}`,`0 < ${I('BC')} < ${a}`],
    sol:`Bất đẳng thức tam giác: AB − AC < BC < AB + AC, tức ${a-b} < BC < ${a+b}.`,chk:()=>true});
});
DS7x('ds7i-33-city',9,'VD',[33],r=>{
  for(;;){const ab=r.int(3,9)*10,ac=r.int(3,12)*10,R=r.int(2,10)*10;if(ab===ac)continue;const lo=Math.abs(ab-ac),hi=ab+ac;
    if(R>=hi)continue;const sure=R<=lo,never=false;
    return mkDS(r,{stem:`Ba địa điểm ${I('A')}, ${I('B')}, ${I('C')} không thẳng hàng; ${I('AB')} = ${ab} km, ${I('AC')} = ${ac} km. Đặt tại ${I('C')} một trạm phát sóng có bán kính hoạt động ${R} km. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${lo} km < ${I('BC')} < ${hi} km.`,f:`${I('BC')} có thể bằng ${hi} km.`,why:'Bất đẳng thức tam giác (A, B, C không thẳng hàng).'},
      {t:`Ở ${I('A')} ${ac<=R?'nhận được':'không nhận được'} tín hiệu.`,f:`Ở ${I('A')} ${ac<=R?'không nhận được':'nhận được'} tín hiệu.`,why:`AC = ${ac} km ${ac<=R?'≤':'>'} ${R} km.`},
      {t:sure?`Ở ${I('B')} chắc chắn không nhận được tín hiệu.`:`Chưa đủ dữ kiện để khẳng định ${I('B')} không nhận được tín hiệu.`,f:sure?`Ở ${I('B')} có thể nhận được tín hiệu.`:`Ở ${I('B')} chắc chắn không nhận được tín hiệu.`,why:sure?`BC > ${lo} ≥ ${R}.`:`BC chỉ biết nằm trong khoảng (${lo}; ${hi}) km, có thể nhỏ hơn ${R} km.`},
      {t:`Nếu bán kính hoạt động là ${hi} km thì ở ${I('B')} nhận được tín hiệu.`,f:`Nếu bán kính hoạt động là ${hi} km thì ở ${I('B')} vẫn có thể không nhận được tín hiệu.`,why:`BC < ${hi} km.`}],chk:()=>!never&&R<hi})}
});
N7x('m7i-33-odd',9,'VD',[33],r=>{
  for(;;){const a=r.int(1,4),b=r.int(5,12);const cands=[];for(let c=b-a+1;c<b+a;c++)cands.push(c);const t=r.chance(.5)?'lẻ':'chẵn';const ok=cands.filter(c=>c%2===(t==='lẻ'?1:0));if(ok.length!==1)continue;const c=ok[0],P=a+b+c;
    return mkNum(r,{stem:`Một tam giác có hai cạnh dài ${a} cm và ${b} cm, độ dài cạnh thứ ba là một số nguyên ${t} (cm). Chu vi của tam giác là`,correct:P,cands:[a+b+c+1,a+b+c-1,a+b+c+2,a+b+b-a,a+b+b+a].filter(x=>x!==P),f:x=>x+' cm',
      sol:`Cạnh thứ ba x thoả mãn ${b-a} < x < ${b+a}${cands.length>1?`, x ∈ {${cands.join('; ')}}`:''}; x là số ${t} nên x = ${c}. Chu vi: ${a} + ${b} + ${c} = ${P} (cm).`,chk:()=>true})}
});

/* ===================== Bài 34, 35: Sự đồng quy của các đường trong tam giác ===================== */
TLN7x('t7i-34-gm',9,'TH',[34],r=>{
  const g=r.int(2,12),k=r.int(0,2),M=['AM','AG','GM'],vals=[3*g,2*g,g],[i,j]=r.pick([[2,0],[1,0],[0,2],[2,1],[0,1]]);
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có đường trung tuyến ${I('AM')} và trọng tâm ${I('G')}. Biết ${I(M[i])} = ${vals[i]} cm. Tính ${I(M[j])} (đơn vị: cm).`,ans:vals[j],unit:'cm',
    sol:`AG = ${fr(2,3)}AM, GM = ${fr(1,3)}AM nên AM = 3GM, AG = 2GM. Với ${M[i]} = ${vals[i]} cm: ${M[j]} = ${vals[j]} cm.`,chk:()=>k>=0};
});
N7x('m7i-34-ratio',9,'NB',[34],r=>{
  const D=r.pick([[`${fr('GM','AM')}`,fr(1,3)],[`${fr('AG','AM')}`,fr(2,3)],[`${fr('AG','GM')}`,'2'],[`${fr('GM','AG')}`,fr(1,2)]]);
  return mkTxt(r,{stem:`Cho ${I('G')} là trọng tâm của tam giác ${I('ABC')}, ${I('AM')} là đường trung tuyến. Tỉ số ${D[0]} bằng`,correct:D[1],wrongs:[fr(1,3),fr(2,3),'2',fr(1,2),'3'].filter(x=>x!==D[1]),
    sol:`Trọng tâm nằm trên trung tuyến và AG = ${fr(2,3)}AM, GM = ${fr(1,3)}AM.`,chk:()=>true});
});
N7x('m7i-34-bis',9,'NB',[34],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?`Giao điểm ${I('I')} của ba đường phân giác của tam giác ${I('ABC')} có tính chất`:`Điểm nằm trong tam giác và cách đều ba cạnh của tam giác là`,correct:t?'cách đều ba cạnh của tam giác':'giao điểm của ba đường phân giác',wrongs:t?['cách đều ba đỉnh của tam giác','là trung điểm của một cạnh','nằm trên mỗi đường trung tuyến']:['giao điểm của ba đường trung tuyến','giao điểm của ba đường cao','giao điểm của ba đường trung trực'],
    sol:'Ba đường phân giác của tam giác cùng đi qua một điểm; điểm này cách đều ba cạnh của tam giác.',chk:()=>true});
});
TLN7x('t7i-34-bic',9,'VD',[34],r=>{
  const A=r.int(5,16)*10,v=90+A/2;
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${ANG('A')} = ${A}°. Hai tia phân giác của ${ANG('B')} và ${ANG('C')} cắt nhau tại ${I('I')}. Tính số đo ${ANG('BIC')} (đơn vị: độ).`,ans:v,unit:'°',
    sol:`${ANG('B')} + ${ANG('C')} = 180° − ${A}° = ${180-A}°, nên ${ANG('IBC')} + ${ANG('ICB')} = ${(180-A)/2}°. Vậy ${ANG('BIC')} = 180° − ${(180-A)/2}° = ${v}°.`,chk:()=>Number.isInteger(v)};
});
DS7x('ds7i-34-g',9,'TH',[34],r=>{
  const m=r.int(2,8)*3,g=m/3;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')}, hai đường trung tuyến ${I('AM')} và ${I('BN')} cắt nhau tại ${I('G')}. Biết ${I('AM')} = ${m} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('G')} là trọng tâm của tam giác ${I('ABC')}.`,f:`${I('G')} là trực tâm của tam giác ${I('ABC')}.`,why:'Giao điểm của hai đường trung tuyến là trọng tâm.'},
    {t:`${I('AG')} = ${2*g} cm.`,f:`${I('AG')} = ${g} cm.`,why:`AG = ${fr(2,3)}·${m}.`},
    {t:`Đường thẳng ${I('CG')} đi qua trung điểm của ${I('AB')}.`,f:`Đường thẳng ${I('CG')} vuông góc với ${I('AB')}.`,why:'Ba đường trung tuyến đồng quy tại G.'},
    {t:`${I('GN')} = ${fr(1,2)}${I('BG')}.`,f:`${I('GN')} = ${I('BG')}.`,why:'BG = 2GN.'}],chk:()=>true});
});
TL7x('tl7i-34-iso',9,'VD','geo',[34],r=>{
  const b=r.int(4,9)*3,B=r.int(9,15)*5;
  return{kind:'tl',title:'Trung tuyến, phân giác của tam giác',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')} cân tại ${I('A')}, ${I('M')} là trung điểm của ${I('BC')}, ${I('G')} là trọng tâm. Chứng minh ba điểm ${I('A')}, ${I('G')}, ${I('M')} thẳng hàng và ${I('AM')} là tia phân giác của ${ANG('BAC')}.`},{pts:.5,html:`Biết ${I('AM')} = ${b} cm và ${ANG('ABC')} = ${B}°. Tính ${I('AG')} và số đo ${ANG('BAG')}.`}],
    sol:[ptxt([[`G là trọng tâm nên G thuộc trung tuyến AM: A, G, M thẳng hàng.`,.25],[`ΔABM = ΔACM (c.c.c) nên ${ANG('BAM')} = ${ANG('CAM')}: AM là tia phân giác của ${ANG('BAC')}.`,.25]]),
      ptxt([[`AG = ${fr(2,3)}AM = ${2*b/3} cm.`,.25],[`${ANG('BAC')} = 180° − 2·${B}° = ${180-2*B}°, ${ANG('BAG')} = ${90-B}°.`,.25]])],chk:()=>B<90};
});
N7x('m7i-35-o',9,'NB',[35],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?`Giao điểm ${I('O')} của ba đường trung trực của tam giác ${I('ABC')} có tính chất`:`Điểm cách đều ba đỉnh của tam giác là`,correct:t?`${I('OA')} = ${I('OB')} = ${I('OC')}`:'giao điểm của ba đường trung trực',wrongs:t?['cách đều ba cạnh của tam giác',`${I('OA')} = 2${I('OM')} với ${I('M')} là trung điểm ${I('BC')}`,`${I('AO')} ⊥ ${I('BC')}`]:['giao điểm của ba đường phân giác','giao điểm của ba đường trung tuyến','giao điểm của ba đường cao'],
    sol:'Mỗi điểm trên đường trung trực của một đoạn thẳng cách đều hai đầu mút; giao điểm ba đường trung trực cách đều ba đỉnh.',chk:()=>true});
});
N7x('m7i-35-hpos',9,'NB',[35],r=>{
  const k=r.int(0,2),T7=['nhọn','vuông tại A','tù tại A'],ok=['nằm bên trong tam giác','trùng với đỉnh A','nằm bên ngoài tam giác'][k];
  return mkTxt(r,{stem:`Trực tâm ${I('H')} của tam giác ${I('ABC')} ${T7[k]} thì`,correct:ok,wrongs:['nằm bên trong tam giác','trùng với đỉnh A','nằm bên ngoài tam giác','là trung điểm cạnh BC'].filter(x=>x!==ok),
    sol:'Tam giác nhọn: trực tâm nằm trong tam giác; tam giác vuông: trực tâm là đỉnh góc vuông; tam giác tù: trực tâm nằm ngoài tam giác.',chk:()=>true});
});
N7x('m7i-35-alt',9,'NB',[35],r=>{
  const v=r.pick(['A','B','C']),opp={A:'BC',B:'CA',C:'AB'}[v];
  return mkTxt(r,{stem:`Đường cao xuất phát từ đỉnh ${I(v)} của tam giác ${I('ABC')} là`,correct:`đoạn vuông góc kẻ từ ${I(v)} đến đường thẳng ${I(opp)}`,wrongs:[`đoạn thẳng nối ${I(v)} với trung điểm của ${I(opp)}`,`đường thẳng vuông góc với ${I(opp)} tại trung điểm của ${I(opp)}`,`đoạn thẳng nối ${I(v)} với giao điểm của tia phân giác góc ${I(v)} và ${I(opp)}`],
    sol:`Đường cao từ ${v} là đoạn vuông góc kẻ từ ${v} đến đường thẳng chứa cạnh đối diện ${opp}.`,chk:()=>true});
});
TLN7x('t7i-35-bhc',9,'VD',[35],r=>{
  const A=r.int(8,17)*5,v=180-A;
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} nhọn có ${ANG('A')} = ${A}°, hai đường cao ${I('BD')} và ${I('CE')} cắt nhau tại ${I('H')}. Tính số đo ${ANG('BHC')} (đơn vị: độ).`,ans:v,unit:'°',
    sol:`Trong tứ giác ADHE: ${ANG('ADH')} = ${ANG('AEH')} = 90° nên ${ANG('DHE')} = 360° − 180° − ${A}° = ${v}°. ${ANG('BHC')} = ${ANG('DHE')} (đối đỉnh) = ${v}°.`,chk:()=>A<90};
});
TLN7x('t7i-35-aob',9,'TH',[35],r=>{
  const x=r.int(3,15)*5,v=180-2*x;
  return{kind:'tln',stem:`Cho ${I('O')} là giao điểm ba đường trung trực của tam giác ${I('ABC')}. Biết ${ANG('OAB')} = ${x}°. Tính số đo ${ANG('AOB')} (đơn vị: độ).`,ans:v,unit:'°',
    sol:`OA = OB nên tam giác OAB cân tại O, ${ANG('OBA')} = ${ANG('OAB')} = ${x}°. ${ANG('AOB')} = 180° − 2·${x}° = ${v}°.`,chk:()=>v>0};
});
DS7x('ds7i-35-iso',9,'TH',[35,34],r=>{
  const B=r.int(9,16)*5,a=r.int(3,9)*2;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} cân tại ${I('A')} có ${ANG('B')} = ${B}°, ${I('BC')} = ${a} cm. Kẻ đường cao ${I('AH')} (${I('H')} ∈ ${I('BC')}). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AH')} đồng thời là đường trung tuyến của tam giác ${I('ABC')}.`,f:`${I('AH')} không phải là đường trung tuyến của tam giác ${I('ABC')}.`,why:'ΔAHB = ΔAHC nên HB = HC.'},
    {t:`${I('BH')} = ${a/2} cm.`,f:`${I('BH')} = ${a} cm.`,why:'H là trung điểm BC.'},
    {t:`Đường thẳng ${I('AH')} là đường trung trực của ${I('BC')}.`,f:`Đường thẳng ${I('AH')} không đi qua trọng tâm của tam giác ${I('ABC')}.`,why:'AH ⊥ BC tại trung điểm H; trọng tâm thuộc trung tuyến AH.'},
    {t:`${ANG('BAH')} = ${90-B}°.`,f:`${ANG('BAH')} = ${180-2*B}°.`,why:`Tam giác ABH vuông tại H: 90° − ${B}°.`}],chk:()=>90-B!==180-2*B});
});
TL7x('tl7i-35-circ',9,'TH','geo',[35],r=>{
  const R=r.int(3,12),x=r.int(4,14)*5;
  return{kind:'tl',title:'Sự đồng quy của ba đường trung trực',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')}. Đường trung trực của ${I('AB')} và đường trung trực của ${I('AC')} cắt nhau tại ${I('O')}. Chứng minh ${I('OB')} = ${I('OC')} và ${I('O')} thuộc đường trung trực của ${I('BC')}.`},{pts:.5,html:`Biết ${I('OA')} = ${R} cm và ${ANG('OBC')} = ${x}°. Tính ${I('OB')} + ${I('OC')} và số đo ${ANG('BOC')}.`}],
    sol:[ptxt([[`O thuộc trung trực của AB nên OA = OB; O thuộc trung trực của AC nên OA = OC.`,.25],[`Suy ra OB = OC, do đó O thuộc đường trung trực của BC.`,.25]]),
      ptxt([[`OB + OC = 2OA = ${2*R} cm.`,.25],[`Tam giác OBC cân tại O: ${ANG('BOC')} = 180° − 2·${x}° = ${180-2*x}°.`,.25]])],chk:()=>x<90};
});

/* ===================== Bài 37: Hình lăng trụ đứng tam giác, tứ giác ===================== */
N7x('m7i-37-count',10,'NB',[37],r=>{
  const n=r.pick([3,4]),k=r.int(0,2),nm=['đỉnh','cạnh','mặt'][k],v=[2*n,3*n,n+2][k];
  return mkNum(r,{stem:`Hình lăng trụ đứng ${n===3?'tam giác':'tứ giác'} có bao nhiêu ${nm}?`,correct:v,cands:[2*n,3*n,n+2,n,2*n+2,4*n].filter(x=>x!==v),f:String,
    sol:`Lăng trụ đứng ${n===3?'tam giác':'tứ giác'} có ${2*n} đỉnh, ${3*n} cạnh, ${n+2} mặt (${n} mặt bên và 2 mặt đáy).`,chk:()=>true});
});
N7x('m7i-37-face',10,'NB',[37],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?'Các mặt bên của hình lăng trụ đứng là':'Các cạnh bên của hình lăng trụ đứng',correct:t?'các hình chữ nhật':'song song và bằng nhau',wrongs:t?['các hình tam giác','các hình thang cân','các hình bình hành không phải hình chữ nhật']:['cắt nhau tại một điểm','vuông góc với nhau','có độ dài khác nhau'],
    sol:'Hình lăng trụ đứng có hai đáy song song; các mặt bên là hình chữ nhật; các cạnh bên song song và bằng nhau.',chk:()=>true});
});
TLN7x('t7i-37-sxq',10,'TH',[37],r=>{
  const t=r.chance(.5),s=t?[r.int(3,9),r.int(3,9),r.int(3,9)]:[r.int(3,9),r.int(3,9),r.int(3,9),r.int(3,9)],h=r.int(4,15);
  const ok=s.every(x=>s.reduce((a,b)=>a+b,0)-x>x);if(!ok)return T.tln['t7i-37-sxq'].gen(r);
  const p=s.reduce((a,b)=>a+b,0),v=p*h;
  return{kind:'tln',stem:`Một hình lăng trụ đứng có đáy là ${t?'tam giác':'tứ giác'} với độ dài các cạnh là ${s.join(' cm, ')} cm; chiều cao ${h} cm. Tính diện tích xung quanh của hình lăng trụ (đơn vị: cm²).`,ans:v,unit:'cm²',
    sol:`S_xq = chu vi đáy × chiều cao = ${p}·${h} = ${v} (cm²).`,chk:()=>v<10000};
});
TLN7x('t7i-37-trap',10,'TH',[37],r=>{
  for(;;){const a=r.int(2,10),b=r.int(a+1,16),hh=r.int(2,8),h=r.int(3,15);if((a+b)*hh%2)continue;const S=(a+b)*hh/2,V=S*h;if(V>9999)continue;
    return{kind:'tln',stem:`Một hình lăng trụ đứng có đáy là hình thang với hai đáy ${a} cm, ${b} cm và chiều cao hình thang ${hh} cm; chiều cao của lăng trụ là ${h} cm. Tính thể tích của hình lăng trụ (đơn vị: cm³).`,ans:V,unit:'cm³',
      sol:`S_đáy = ${fr(`(${a} + ${b})·${hh}`,2)} = ${S} (cm²); V = S_đáy·h = ${S}·${h} = ${V} (cm³).`,chk:()=>true}}
});
N7x('m7i-37-vol',10,'TH',[37],r=>{
  for(;;){const a=r.int(3,12),ha=r.int(2,10),h=r.int(3,15);if(a*ha%2)continue;const S=a*ha/2,V=S*h;
    return mkNum(r,{stem:`Một hình lăng trụ đứng có đáy là tam giác với một cạnh ${a} cm và chiều cao tương ứng ${ha} cm; chiều cao lăng trụ ${h} cm. Thể tích của hình lăng trụ là`,correct:V,cands:[2*V,a*ha*h+a,V/2,V+S].filter(Number.isInteger),f:x=>nv(x)+' cm³',
      sol:`S_đáy = ${fr(`${a}·${ha}`,2)} = ${S} (cm²); V = ${S}·${h} = ${V} (cm³).`,chk:()=>true})}
});
TLN7x('t7i-37-h',10,'VD',[37],r=>{
  for(;;){const a=r.int(3,12),b=r.int(3,12),h=r.int(2,20),S=a*b/2,V=S*h;if(a*b%2||V>9999)continue;
    return{kind:'tln',stem:`Một hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ${a} cm và ${b} cm. Biết thể tích của lăng trụ là ${V} cm³. Tính chiều cao của lăng trụ (đơn vị: cm).`,ans:h,unit:'cm',
      sol:`S_đáy = ${fr(`${a}·${b}`,2)} = ${S} (cm²); h = V : S_đáy = ${V} : ${S} = ${h} (cm).`,chk:()=>true}}
});
DS7x('ds7i-37-quad',10,'TH',[37],r=>{
  const a=r.int(3,10),b=r.int(3,10),h=r.int(4,12),Sxq=2*(a+b)*h,V=a*b*h;
  return mkDS(r,{stem:`Một hình lăng trụ đứng tứ giác có đáy là hình chữ nhật với các cạnh ${a} cm và ${b} cm, chiều cao lăng trụ ${h} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Diện tích xung quanh bằng ${Sxq} cm².`,f:`Diện tích xung quanh bằng ${(a+b)*h} cm².`,why:`2(${a} + ${b})·${h} = ${Sxq}.`},
    {t:`Thể tích bằng ${V} cm³.`,f:`Thể tích bằng ${V/2} cm³.`,why:`${a}·${b}·${h} = ${V}.`},
    {t:`Diện tích toàn phần bằng ${Sxq+2*a*b} cm².`,f:`Diện tích toàn phần bằng ${Sxq+a*b} cm².`,why:`S_tp = S_xq + 2S_đáy = ${Sxq} + ${2*a*b}.`},
    {t:'Hình lăng trụ này có 8 đỉnh và 12 cạnh.',f:'Hình lăng trụ này có 6 đỉnh và 9 cạnh.',why:'Lăng trụ đứng tứ giác có 8 đỉnh, 12 cạnh.'}],chk:()=>true});
});
TL7x('tl7i-37-tent',10,'VD','real',[37],r=>{
  for(;;){const [a,b,c]=r.pick([[3,4,5],[6,8,10],[5,12,13]]),k=r.int(1,2),L=r.int(3,8)*(k===1?2:1);const A=a*k,B=b*k,C=c*k;const S=A*B/2,V=S*L;const sxq=(A+B+C)*L;if(!Number.isInteger(S))continue;
    return{kind:'tl',title:'Hình lăng trụ đứng tam giác',parts:[{pts:.5,html:`Một khối bê tông có dạng hình lăng trụ đứng, đáy là tam giác vuông có hai cạnh góc vuông ${A} dm, ${B} dm, cạnh huyền ${C} dm; chiều dài khối bê tông (chiều cao lăng trụ) là ${L} dm. Tính thể tích khối bê tông.`},{pts:.5,html:`Người ta sơn tất cả các mặt bên của khối bê tông. Tính diện tích cần sơn.`}],
      sol:[ptxt([[`S_đáy = ${fr(`${A}·${B}`,2)} = ${S} (dm²).`,.25],[`V = ${S}·${L} = ${V} (dm³).`,.25]]),ptxt([[`Chu vi đáy: ${A} + ${B} + ${C} = ${A+B+C} (dm).`,.25],[`S_xq = ${A+B+C}·${L} = ${sxq} (dm²).`,.25]])],chk:()=>true}}
});
