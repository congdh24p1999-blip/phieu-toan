/* ================================================================
   LỚP 12 – phiếu bài tập theo bài: bổ sung dạng theo SGK Toán 12 Kết nối tri thức
   (Ví dụ, Luyện tập, Vận dụng, Bài tập của từng bài). Chỉ lấy dạng toán; số liệu sinh ngẫu nhiên.
   ================================================================ */
const X12=I('x');
const fth12=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const dec12=v=>sg(Math.round(v*1e6)/1e6).replace('.',',');
const nearHalf12=(v,d)=>{const t=v*10**d;return Math.abs(t-Math.floor(t)-.5)<.03};

/* ---------------- Bài 1, 3: mô hình dân số N(t) = (at + b)/(t + c) ---------------- */
TLN12('t12k-1-pop',1,'VD',[1,3],r=>{
  for(;;){const a=r.pick([20,25,30,40]),c=r.pick([4,5,8,10]),b=r.int(1,a*c/2-1);if(a*c<=b)continue;const ask=r.int(0,2),t=r.pick([10,15,20]);
    const N=x=>(a*x+b)/(x+c),v=ask===0?N(t):a,ans=ask===0?r2(v):v;if(ask===0&&nearHalf12(v,2))continue;
    const q=ask===0?`Tính số dân của thị trấn vào năm ${2000+t} (đơn vị: nghìn người, làm tròn kết quả đến hàng phần trăm).`:`Số dân của thị trấn luôn tăng nhưng không vượt quá một ngưỡng nào đó. Tìm ngưỡng đó (đơn vị: nghìn người).`;
    return{kind:'tln',stem:`Giả sử số dân (nghìn người) của một thị trấn sau ${I('t')} năm kể từ năm 2000 được mô tả bởi hàm số ${I('N')}(${I('t')}) = ${fr(`${a}${I('t')} + ${b}`,`${I('t')} + ${c}`)}, ${I('t')} ≥ 0. ${q}`,ans,unit:'nghìn người',
      sol:ask===0?`N(${t}) = ${fr(`${a}·${t} + ${b}`,`${t} + ${c}`)} ≈ ${fmt(ans)} (nghìn người).`:`N′(t) = ${fr(`${a*c-b}`,`(t + ${c})²`)} &gt; 0 nên N(t) tăng; ${lim('t','+∞')} N(t) = ${a} và N(t) &lt; ${a} với mọi t. Ngưỡng là ${a} nghìn người (y = ${a} là tiệm cận ngang).`,
      chk:()=>a*c-b>0&&near(N(1e9),a,1e-6)&&(ask!==0||Math.abs(ans-v)<=.005)}}
});

/* ---------------- Bài 2: Giá trị lớn nhất, giá trị nhỏ nhất ---------------- */
TLN12('t12k-2-rect',1,'TH',[2],r=>{
  if(r.chance(.5)){const P=r.pick([12,16,20,24,28,32,36,40]),s=P/4;
    return{kind:'tln',stem:`Trong các hình chữ nhật có chu vi ${P} cm, hình chữ nhật có diện tích lớn nhất có diện tích bằng bao nhiêu cm²?`,ans:s*s,unit:'cm²',
      sol:`Gọi một cạnh là x (0 &lt; x &lt; ${P/2}) thì cạnh kia là ${P/2} − x, S(x) = x(${P/2} − x). S′(x) = ${P/2} − 2x = 0 ⟺ x = ${s}; S đạt lớn nhất bằng ${s*s} khi hình chữ nhật là hình vuông cạnh ${s} cm.`,chk:()=>{let b=0;for(let i=1;i<P*50;i++){const x=i/100;b=Math.max(b,x*(P/2-x))}return near(b,s*s,1e-3)}}}
  const k=r.int(2,9),S=k*k;
  return{kind:'tln',stem:`Một mảnh vườn hình chữ nhật có diện tích ${S} m². Chu vi nhỏ nhất của mảnh vườn bằng bao nhiêu mét?`,ans:4*k,unit:'m',
    sol:`Với cạnh x &gt; 0, cạnh kia là ${fr(S,'x')}: P(x) = 2(x + ${fr(S,'x')}). P′(x) = 2(1 − ${fr(S,'x²')}) = 0 ⟺ x = ${k}; P nhỏ nhất bằng P(${k}) = ${4*k} (m).`,chk:()=>{let b=1e9;for(let i=1;i<4000;i++){const x=i*k/1000;b=Math.min(b,2*(x+S/x))}return near(b,4*k,1e-4)}};
});
TLN12('t12k-2-box',1,'VD',[2,5],r=>{
  const k=r.pick([2,3,4,5,6,8,10]),S=3*k*k,ask=r.chance(.5),V=k**3/2;
  return{kind:'tln',stem:`Một chiếc hộp hình hộp chữ nhật không có nắp, đáy là hình vuông và diện tích bề mặt (đáy và bốn mặt bên) bằng ${S} cm². ${ask?'Tìm thể tích lớn nhất của chiếc hộp (đơn vị: cm³).':'Tìm độ dài cạnh đáy (cm) để thể tích của hộp lớn nhất.'}`,ans:ask?V:k,unit:ask?'cm³':'cm',
    sol:`Cạnh đáy x, chiều cao h: x² + 4xh = ${S} ⟹ h = ${fr(`${S} − x²`,'4x')}. V(x) = x²h = ${fr(`${S}x − x³`,4)}, 0 &lt; x &lt; ${rt(S)}. V′(x) = ${fr(`${S} − 3x²`,4)} = 0 ⟺ x = ${k}. V lớn nhất = V(${k}) = ${fmt(V)} (cm³).`,
    chk:()=>{let b=0,bx=0;for(let i=1;i<Math.sqrt(S)*1000;i++){const x=i/1000,v=(S*x-x**3)/4;if(v>b){b=v;bx=x}}return near(b,V,1e-4)&&Math.abs(bx-k)<2e-3}};
});
TLN12('t12k-2-can',1,'VD',[2,5],r=>{
  for(;;){const V=r.pick([500,1000,1500,2000]),a=r.pick([1.2,1.5,2,0.8]),b=r.pick([0.75,0.5,1,0.6]),R=Math.cbrt(b*V/(2*Math.PI*a)),ask=r.chance(.5),h=V/(Math.PI*R*R),val=ask?R:h,ans=r2(val);
    if(nearHalf12(val,2))continue;
    return{kind:'tln',stem:`Một nhà sản xuất cần làm những chiếc bình hình trụ có dung tích ${fth12(V)} cm³. Mặt trên và mặt dưới làm bằng vật liệu giá ${dec12(a)} nghìn đồng/cm², mặt bên làm bằng vật liệu giá ${dec12(b)} nghìn đồng/cm². Tìm ${ask?'bán kính đáy':'chiều cao'} của bình (đơn vị: cm, làm tròn kết quả đến hàng phần trăm) để chi phí vật liệu nhỏ nhất.`,ans,unit:'cm',
      sol:`Bán kính r, chiều cao h = ${fr(V,'πr²')}. Chi phí C(r) = ${dec12(a)}·2πr² + ${dec12(b)}·2πrh = ${dec12(2*a)}πr² + ${fr(dec12(2*b*V),'r')}. C′(r) = 0 ⟺ r³ = ${fr(`${dec12(b)}·${V}`,`2π·${dec12(a)}`)} ⟹ r ≈ ${fmt(r2(R))} cm, h = ${fr(V,'πr²')} ≈ ${fmt(r2(h))} cm.`,
      chk:()=>{const C=x=>2*Math.PI*a*x*x+2*b*V/x,e=1e-4;return C(R)<C(R+e)&&C(R)<C(R-e)&&Math.abs(ans-val)<=.005}}}
});
N12('k12k-2-exp',1,'TH',[2],r=>{
  const v=r.int(0,2);
  if(v<2){const xe=v===0;return mkTxt(r,{stem:`Giá trị nhỏ nhất của hàm số ${I('y')} = ${xe?`${X12}e${sup(X12)}`:`${X12} ln ${X12}`}${xe?'':' trên khoảng (0; +∞)'} bằng`,correct:`${MINUS}${fr(1,'e')}`,wrongs:[fr(1,'e'),'0',`${MINUS}e`,'−1'],
    sol:xe?`y′ = (x + 1)e${sup('x')} = 0 ⟺ x = −1; y′ đổi dấu từ âm sang dương tại x = −1 nên min y = y(−1) = −${fr(1,'e')}.`:`y′ = ln x + 1 = 0 ⟺ x = ${fr(1,'e')}; y′ đổi dấu từ âm sang dương nên min y = y(${fr(1,'e')}) = −${fr(1,'e')}.`,
    chk:()=>{let b=1e9;for(let i=1;i<20000;i++){const x=xe?-8+i*0.001:i*0.0005;b=Math.min(b,xe?x*Math.exp(x):x*Math.log(x))}return near(b,-1/Math.E,1e-6)}})}
  const a=r.int(-3,3),k=r.int(1,4),d=2*k*k,b=a+d;
  return mkTxt(r,{stem:`Giá trị lớn nhất của hàm số ${I('y')} = ${rt(`${X12} ${a<0?'+':MINUS} ${Math.abs(a)}`.replace(' − 0','').replace(' + 0',''))} + ${rt(`${b} ${MINUS} ${X12}`)} bằng`,correct:String(2*k),wrongs:[rt(d),String(k),String(2*k*k),`${k}${rt(2)}`],
    sol:`Tập xác định [${a}; ${b}]. y′ = ${fr(1,`2${rt('x − '+a)}`)} − ${fr(1,`2${rt(b+' − x')}`)} = 0 ⟺ x = ${fmt((a+b)/2)}. So sánh y(${a}) = y(${b}) = ${rt(d)}, y(${fmt((a+b)/2)}) = 2${rt(k*k)} = ${2*k}: max y = ${2*k}.`,
    chk:()=>{let m=0;for(let i=0;i<=4000;i++){const x=a+i*d/4000;m=Math.max(m,Math.sqrt(Math.max(0,x-a))+Math.sqrt(Math.max(0,b-x)))}return near(m,2*k,1e-6)}});
});

/* ---------------- Bài 3: Đường tiệm cận ---------------- */
N12('k12k-3-real',1,'TH',[3],r=>{
  if(r.chance(.5)){const a=r.int(2,9),b=r.pick([20,30,50,80,100]);
    return mkTxt(r,{stem:`Chi phí sản xuất ${X12} sản phẩm của một công ty là ${I('C')}(${X12}) = ${a}${X12} + ${b} (triệu đồng). Chi phí trung bình cho mỗi sản phẩm là ${I('f')}(${X12}) = ${fr(I('C')+'('+X12+')',X12)}. Tiệm cận ngang của đồ thị hàm số ${I('y')} = ${I('f')}(${X12}) là đường thẳng`,
      correct:`${I('y')} = ${a}`,wrongs:[`${I('y')} = ${b}`,`${X12} = 0`,`${I('y')} = ${a+b}`,`${I('y')} = ${fr(b,a)}`],
      sol:`f(x) = ${a} + ${fr(b,'x')}; ${lim('x','+∞')} f(x) = ${a} nên tiệm cận ngang là y = ${a}: khi sản xuất rất nhiều, chi phí trung bình mỗi sản phẩm tiến dần tới ${a} triệu đồng.`,chk:()=>near(a+b/1e9,a,1e-6)})}
  const S=r.pick([64,100,144,196,225]);
  return mkTxt(r,{stem:`Một mảnh vườn hình chữ nhật có diện tích ${S} m², một cạnh dài ${X12} (m). Chu vi mảnh vườn là ${I('P')}(${X12}) = 2${X12} + ${fr(2*S,X12)}. Tiệm cận xiên của đồ thị hàm số ${I('y')} = ${I('P')}(${X12}) là đường thẳng`,
    correct:`${I('y')} = 2${X12}`,wrongs:[`${I('y')} = ${X12}`,`${X12} = 0`,`${I('y')} = 2${X12} + ${2*S}`,`${I('y')} = ${2*S}`],
    sol:`${lim('x','+∞')} [P(x) − 2x] = ${lim('x','+∞')} ${fr(2*S,'x')} = 0 nên y = 2x là tiệm cận xiên (ngoài ra x = 0 là tiệm cận đứng).`,chk:()=>near(2*S/1e9,0,1e-6)});
});
N12('k12k-3-hole',1,'TH',[3],r=>{
  let a,b;do{a=r.nz(-4,4);b=r.nz(-4,4)}while(a===b);
  const top=`${X12}${sup(2)}${-(a+b)?` ${-(a+b)<0?MINUS:'+'} ${Math.abs(a+b)===1?'':Math.abs(a+b)}${X12}`:''} ${a*b<0?MINUS:'+'} ${Math.abs(a*b)}`,den=`${X12} ${a<0?'+':MINUS} ${Math.abs(a)}`;
  return mkTxt(r,{stem:`Đồ thị hàm số ${I('y')} = ${fr(top,den)} có bao nhiêu đường tiệm cận đứng?`,correct:'0',wrongs:['1','2','3'],
    sol:`Với x ≠ ${sg(a)}: y = ${fr(`(x ${a<0?'+':'−'} ${Math.abs(a)})(x ${b<0?'+':'−'} ${Math.abs(b)})`,den)} = x ${b<0?'+':'−'} ${Math.abs(b)}, nên ${lim('x',sg(a))} y = ${sg(a-b)} (hữu hạn). Đường thẳng x = ${sg(a)} không phải tiệm cận đứng; đồ thị không có tiệm cận đứng.`,
    chk:()=>{const x=a+1e-7;return near((x-a)*(x-b)/(x-a),a-b,1e-5)}});
});

/* ---------------- Bài 4: Khảo sát sự biến thiên và vẽ đồ thị ---------------- */
TLN12('t12k-4-mix',1,'VD',[4,3],r=>{
  for(;;){const V=r.pick([20,30,40,50]),c0=r.pick([80,100,120]),c1=r.pick([5,8,10,12]),ask=r.chance(.5),x=r.pick([10,20,25,40,60]);
    const C=t=>(V*c0+c1*t)/(V+t),v=ask?C(x):c1,ans=ask?r2(v):v;if(ask&&nearHalf12(v,2))continue;
    return{kind:'tln',stem:`Một cốc chứa ${V} ml dung dịch KOH nồng độ ${c0} mg/ml. Trộn vào cốc ${X12} ml dung dịch KOH nồng độ ${c1} mg/ml. ${ask?`Tính nồng độ KOH (mg/ml) trong cốc sau khi trộn ${x} ml (làm tròn kết quả đến hàng phần trăm).`:`Khi ${X12} tăng, nồng độ KOH trong cốc giảm nhưng luôn lớn hơn một số cố định. Tìm số đó (đơn vị: mg/ml).`}`,ans,unit:'mg/ml',
      sol:`Lượng KOH: ${V}·${c0} + ${c1}x (mg), thể tích ${V} + x (ml) ⟹ C(x) = ${fr(`${V*c0} + ${c1}x`,`${V} + x`)}. ${ask?`C(${x}) = ${fr(V*c0+c1*x,V+x)} ≈ ${fmt(ans)} (mg/ml).`:`C′(x) = ${fr(`${V*c1-V*c0}`,`(${V} + x)²`)} &lt; 0 và ${lim('x','+∞')} C(x) = ${c1}; C(x) − ${c1} = ${fr(V*(c0-c1),`${V} + x`)} &gt; 0. Số cần tìm là ${c1}.`}`,
      chk:()=>near(C(1e9),c1,1e-5)&&C(10)<C(5)&&(!ask||Math.abs(ans-v)<=.005)}}
});
N12('k12k-4-res',1,'TH',[4,3],r=>{
  const R=r.pick([4,6,8,10,12,15]),ask=r.chance(.5);
  return mkTxt(r,{stem:`Mắc song song một điện trở ${R} Ω với một biến trở ${X12} (Ω). Điện trở tương đương của mạch là ${I('R')}(${X12}) = ${fr(`${R}${X12}`,`${R} + ${X12}`)}, ${X12} &gt; 0. ${ask?'Khẳng định nào sau đây đúng?':`Tiệm cận ngang của đồ thị hàm số ${I('y')} = ${I('R')}(${X12}) là`}`,
    correct:ask?`${I('R')}(${X12}) tăng khi ${X12} tăng và luôn nhỏ hơn ${R} Ω`:`${I('y')} = ${R}`,
    wrongs:ask?[`${I('R')}(${X12}) giảm khi ${X12} tăng`,`${I('R')}(${X12}) tăng và có thể lớn hơn ${R} Ω khi ${X12} đủ lớn`,`${I('R')}(${X12}) không đổi`]:[`${X12} = ${MINUS}${R}`,`${I('y')} = ${R*2}`,`${I('y')} = 1`],
    sol:`R′(x) = ${fr(R*R,`(${R} + x)²`)} &gt; 0 nên R(x) tăng; R(x) = ${R} − ${fr(R*R,`${R} + x`)} &lt; ${R} và ${lim('x','+∞')} R(x) = ${R}, tiệm cận ngang y = ${R}.`,chk:()=>near(R*1e9/(R+1e9),R,1e-6)&&R*5/(R+5)<R});
});
DS12('ds12k-4-cub',1,'TH',[4],r=>{
  const p=r.int(1,3),c=r.int(-4,4),a=r.pick([1,-1]),f=x=>a*(x**3-3*p*p*x)+c;
  const yh=`${I('y')} = ${a<0?MINUS:''}${X12}${sup(3)} ${a<0?'+':MINUS} ${3*p*p}${X12}${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''}`;
  const xcd=a>0?-p:p,xct=-xcd;
  return mkDS(r,{stem:`Cho hàm số ${yh}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Hàm số đạt cực đại tại ${X12} = ${sg(xcd)}.`,f:`Hàm số đạt cực đại tại ${X12} = ${sg(xct)}.`,why:`y′ = ${3*a}(x² − ${p*p}) đổi dấu từ ${a>0?'dương sang âm tại x = −'+p:'dương sang âm tại x = '+p}.`},
    {t:`Giá trị cực tiểu của hàm số bằng ${sg(f(xct))}.`,f:`Giá trị cực tiểu của hàm số bằng ${sg(f(xcd))}.`,why:`y(${sg(xct)}) = ${sg(f(xct))}.`},
    {t:`Đồ thị hàm số có tâm đối xứng là điểm (0; ${sg(c)}).`,f:`Đồ thị hàm số có tâm đối xứng là điểm (${sg(p)}; ${sg(c)}).`,why:`y″ = ${6*a}x = 0 ⟺ x = 0; tâm đối xứng (0; ${sg(c)}).`},
    {t:`Phương trình ${yh.slice(yh.indexOf('= ')+2)} = ${sg(c)} có ba nghiệm phân biệt.`,f:`Phương trình ${yh.slice(yh.indexOf('= ')+2)} = ${sg(f(xcd)+(a>0?1:-1))} có ba nghiệm phân biệt.`,why:`Đường thẳng y = ${sg(c)} nằm giữa hai giá trị cực trị ${sg(f(-p))} và ${sg(f(p))} nên cắt đồ thị tại ba điểm; đường thẳng y = ${sg(f(xcd)+(a>0?1:-1))} nằm ngoài khoảng đó nên chỉ cắt tại một điểm.`}],
    chk:()=>{const e=1e-4;return f(xcd)>f(xcd+e)&&f(xcd)>f(xcd-e)&&f(xct)<f(xct+e)&&f(xct)<f(xct-e)&&near(f(1)+f(-1),2*c)}});
});
TLN12('t12k-4-center',1,'TH',[4],r=>{
  const h=r.nz(-3,3),a=r.pick([1,-1,2]),p=r.int(-5,5),k=r.int(-6,6);
  /* y = a(x − h)³ + p(x − h) + k, khai triển */
  const b=-3*a*h,c=3*a*h*h+p,d=-a*h**3-p*h+k,ask=r.chance(.5);
  const t=(co,v,first)=>co===0?'':(first?(co<0?MINUS:''):(co<0?` ${MINUS} `:' + '))+(Math.abs(co)===1&&v?'':Math.abs(co))+v;
  const yh=`${t(a,X12+sup(3),true)}${t(b,X12+sup(2))}${t(c,X12)}${t(d,'')}`;
  return{kind:'tln',stem:`Đồ thị hàm số ${I('y')} = ${yh} có tâm đối xứng là điểm ${I('I')}(${I('a')}; ${I('b')}). Tính ${ask?`${I('a')} + ${I('b')}`:I('b')}.`,ans:ask?h+k:k,unit:'',
    sol:`y′ = ${3*a}x² ${b*2<0?'−':'+'} ${Math.abs(2*b)}x ${c<0?'−':'+'} ${Math.abs(c)}; y″ = ${6*a}x ${2*b<0?'−':'+'} ${Math.abs(2*b)} = 0 ⟺ x = ${sg(h)}; y(${sg(h)}) = ${sg(k)}. Tâm đối xứng I(${sg(h)}; ${sg(k)})${ask?`, a + b = ${sg(h+k)}`:''}.`,
    chk:()=>{const f=x=>a*x**3+b*x**2+c*x+d;return near(f(h),k)&&near(f(h+1.3)+f(h-1.3),2*k,1e-9)}};
});
TL12('tl12k-4-mix',1,'VD','b',[4],r=>{
  const V=r.pick([20,30,40]),c0=r.pick([80,100]),c1=r.pick([5,8,10]);
  return{kind:'tl',title:'Ứng dụng khảo sát hàm số',parts:[
    {pts:.5,html:`Một cốc chứa ${V} ml dung dịch KOH nồng độ ${c0} mg/ml. Trộn vào cốc ${X12} ml dung dịch KOH nồng độ ${c1} mg/ml. Viết công thức tính nồng độ ${I('C')}(${X12}) của KOH trong cốc sau khi trộn và tìm các tiệm cận của đồ thị hàm số ${I('y')} = ${I('C')}(${X12}).`},
    {pts:.5,html:`Xét tính đơn điệu của ${I('C')}(${X12}) trên (0; +∞). Giải thích vì sao nồng độ KOH trong cốc giảm theo ${X12} nhưng luôn lớn hơn ${c1} mg/ml.`}],
    sol:[ptxt([[`C(x) = ${fr(`${V}·${c0} + ${c1}x`,`${V} + x`)} = ${fr(`${c1}x + ${V*c0}`,`x + ${V}`)}.`,.25],[`Tiệm cận đứng x = −${V}, tiệm cận ngang y = ${c1}.`,.25]]),
      ptxt([[`C′(x) = ${fr(`${c1}·${V} − ${V*c0}`,`(x + ${V})²`)} = ${fr(sg(V*c1-V*c0),`(x + ${V})²`)} &lt; 0: C(x) nghịch biến trên (0; +∞).`,.25],[`C(x) = ${c1} + ${fr(V*(c0-c1),`x + ${V}`)} &gt; ${c1} và ${lim('x','+∞')} C(x) = ${c1}: nồng độ giảm dần, tiến về ${c1} nhưng luôn lớn hơn ${c1} mg/ml.`,.25]])],
    chk:()=>{const C=x=>(V*c0+c1*x)/(V+x);return C(20)<C(10)&&C(1e6)>c1&&near(C(1e9),c1,1e-5)}};
});

/* ---------------- Bài 5: Ứng dụng đạo hàm vào bài toán thực tế ---------------- */
TLN12('t12k-5-part',1,'VD',[5],r=>{
  const p=r.int(1,3),c=r.int(1,9),T=r.int(p+1,p+3),ask=r.int(0,2),f=t=>t**3-3*p*p*t+c;
  const ans=ask===0?Math.abs(f(p)-f(0))+Math.abs(f(T)-f(p)):ask===1?6*T:p;
  const q=[`Tính quãng đường (mét) hạt đi được trong khoảng thời gian 0 ≤ ${I('t')} ≤ ${T}.`,`Tính gia tốc của hạt (m/s²) tại thời điểm ${I('t')} = ${T} giây.`,`Hạt đổi hướng chuyển động (từ đi xuống sang đi lên) tại thời điểm nào (đơn vị: giây)?`][ask];
  return{kind:'tln',stem:`Một hạt chuyển động trên trục thẳng đứng, chiều dương hướng lên trên; toạ độ của hạt (mét) tại thời điểm ${I('t')} (giây) là ${I('y')} = ${I('t')}${sup(3)} ${MINUS} ${3*p*p}${I('t')} + ${c}, ${I('t')} ≥ 0. ${q}`,ans,unit:ask===1?'m/s²':ask===0?'m':'s',
    sol:`v(t) = y′ = 3t² − ${3*p*p}, a(t) = 6t. v(t) &lt; 0 khi 0 ≤ t &lt; ${p} (hạt đi xuống), v(t) &gt; 0 khi t &gt; ${p} (hạt đi lên). ${ask===0?`Quãng đường = |y(${p}) − y(0)| + |y(${T}) − y(${p})| = ${Math.abs(f(p)-f(0))} + ${Math.abs(f(T)-f(p))} = ${ans} (m).`:ask===1?`a(${T}) = ${6*T} (m/s²).`:`Hạt đổi hướng tại t = ${p} (s).`}`,
    chk:()=>{let s=0;for(let i=0;i<10000;i++){const t=i*T/10000;s+=Math.abs(f(t+T/10000)-f(t))}return ask!==0||near(s,ans,1e-6)}};
});

/* ---------------- Bài 7: Hệ trục toạ độ trong không gian ---------------- */
TLN12('t12k-7-radar',2,'TH',[7,8],r=>{
  for(;;){const P=[r.nz(-30,30),r.nz(-30,30),-r.int(1,15)],R=r.pick([25,30,35,40]),d=Math.sqrt(vlen2(P)),ans=r2(d);if(nearHalf12(d,2))continue;
    return{kind:'tln',stem:`Trong không gian Oxyz, gốc O trùng với vị trí một giàn khoan trên biển, mặt phẳng (Oxy) trùng với mặt biển, trục Oz hướng thẳng đứng lên trời, đơn vị đo là kilômét. Một chiếc radar đặt tại giàn khoan có phạm vi theo dõi ${R} km. Một tàu thám hiểm ở vị trí có toạ độ ${tup(P)}. Tính khoảng cách (km) từ giàn khoan đến tàu (làm tròn kết quả đến hàng phần trăm). Từ đó cho biết radar có phát hiện được tàu không.`,ans,unit:'km',
      sol:`OM = ${rt(P.map(x=>x<0?`(${fmt(x)})²`:`${fmt(x)}²`).join(' + '))} = ${rt(vlen2(P))} ≈ ${fmt(ans)} (km) ${d<=R?'≤':'&gt;'} ${R} nên radar ${d<=R?'phát hiện được':'không phát hiện được'} tàu.`,chk:()=>Math.abs(ans-d)<=.005}}
});

/* ---------------- Bài 9, 10: số đặc trưng đo mức độ phân tán ---------------- */
const TWO12=[
  {col:'Thu nhập (triệu đồng)',ctx:'Thu nhập theo tháng của người lao động ở hai nhà máy',rows:['Số người của nhà máy A','Số người của nhà máy B'],nm:['nhà máy A','nhà máy B'],a:5,h:3,u:'triệu đồng'},
  {col:'Chiều cao (cm)',ctx:'Chiều cao của học sinh hai lớp 12A và 12B',rows:['Số học sinh lớp 12A','Số học sinh lớp 12B'],nm:['lớp 12A','lớp 12B'],a:150,h:5,u:'cm'},
  {col:'Tuổi thọ (năm)',ctx:'Tuổi thọ của linh kiện điện tử do hai phân xưởng sản xuất',rows:['Số linh kiện của phân xưởng 1','Số linh kiện của phân xưởng 2'],nm:['phân xưởng 1','phân xưởng 2'],a:1.5,h:.5,u:'năm'},
  {col:'Tiền lãi (triệu đồng)',ctx:'Tiền lãi của các nhà đầu tư (cùng số vốn) khi đầu tư vào hai lĩnh vực A và B',rows:['Số nhà đầu tư lĩnh vực A','Số nhà đầu tư lĩnh vực B'],nm:['lĩnh vực A','lĩnh vực B'],a:5,h:5,u:'triệu đồng'},
  {col:'Thời gian (giây)',ctx:'Thời gian chạy 100 m trong các buổi tập của hai vận động viên A và B',rows:['Số lần chạy của A','Số lần chạy của B'],nm:['vận động viên A','vận động viên B'],a:10,h:.3,u:'giây'}];
function two12(r){
  for(;;){const T=r.pick(TWO12),k=5,F=[0,1].map(()=>Array.from({length:k},()=>r.int(2,14))),n=F.map(f=>f.reduce((s,x)=>s+x,0));
    const lo=i=>Math.round((T.a+i*T.h)*100)/100,mid=i=>Math.round((lo(i)+T.h/2)*1000)/1000,lab=i=>`[${fmt(lo(i))}; ${fmt(lo(i+1))})`;
    const st=F.map((f,j)=>{const N=n[j],qu=pos=>{let c=0;for(let i=0;i<k;i++){if(c+f[i]>=pos)return lo(i)+(pos-c)/f[i]*T.h;c+=f[i]}},m=f.reduce((s,x,i)=>s+x*mid(i),0)/N,v=f.reduce((s,x,i)=>s+x*mid(i)**2,0)/N-m*m;
      return{N,m,v,sd:Math.sqrt(v),Q1:qu(N/4),Q3:qu(3*N/4),dq:qu(3*N/4)-qu(N/4)}});
    if(Math.abs(st[0].dq-st[1].dq)<.05||Math.abs(st[0].sd-st[1].sd)<.05)continue;
    return{T,F,st,lab,mid,lo,k,table:tableHTML([T.col,...F[0].map((_,i)=>lab(i))],[[T.rows[0],...F[0]],[T.rows[1],...F[1]]])}}
}
TLN12('t12k-9-two',3,'VD',[9],r=>{
  for(;;){const D=two12(r),d=Math.abs(D.st[0].dq-D.st[1].dq),ans=r2(d);if(nearHalf12(d,2))continue;const big=D.st[0].dq>D.st[1].dq?0:1;
    return{kind:'tln',stem:`${D.T.ctx} được cho trong bảng sau:${D.table}Tính hiệu giữa khoảng tứ phân vị lớn hơn và khoảng tứ phân vị nhỏ hơn của hai mẫu số liệu ghép nhóm (làm tròn kết quả đến hàng phần trăm).`,ans,unit:D.T.u,
      sol:`${D.T.nm[0]}: Q₁ ≈ ${fmt(r2(D.st[0].Q1))}, Q₃ ≈ ${fmt(r2(D.st[0].Q3))}, ΔQ ≈ ${fmt(r2(D.st[0].dq))}; ${D.T.nm[1]}: Q₁ ≈ ${fmt(r2(D.st[1].Q1))}, Q₃ ≈ ${fmt(r2(D.st[1].Q3))}, ΔQ ≈ ${fmt(r2(D.st[1].dq))}. Hiệu ≈ ${fmt(ans)}; số liệu của ${D.T.nm[big]} phân tán (biến động) nhiều hơn.`,
      chk:()=>Math.abs(ans-d)<=.005&&D.st.every(s=>s.Q1<=s.Q3)}}
});
N12('k12k-9-prop',3,'NB',[9,10],r=>{
  const v=r.int(0,2);
  if(v===0)return mkTxt(r,{stem:'Đối với mẫu số liệu ghép nhóm, số đặc trưng nào sau đây thường không sử dụng thông tin của nhóm số liệu đầu tiên và nhóm số liệu cuối cùng?',correct:'Khoảng tứ phân vị',wrongs:['Khoảng biến thiên','Phương sai','Độ lệch chuẩn'],
    sol:'Khoảng tứ phân vị chỉ phụ thuộc vào các nhóm chứa Q₁ và Q₃ (thường là các nhóm ở giữa); các số còn lại dùng mọi nhóm.',chk:()=>true});
  if(v===1)return mkTxt(r,{stem:'Nếu thay tất cả các tần số trong một mẫu số liệu ghép nhóm (có các nhóm cố định) bằng cùng một số dương thì số đặc trưng nào sau đây chắc chắn không thay đổi?',correct:'Khoảng biến thiên',wrongs:['Khoảng tứ phân vị','Phương sai','Số trung bình cộng nhân với tần số'],
    sol:'Khoảng biến thiên R = đầu mút phải của nhóm cuối − đầu mút trái của nhóm đầu, không phụ thuộc tần số.',chk:()=>true});
  return mkTxt(r,{stem:'Để so sánh mức độ ổn định (độ rủi ro) của hai mẫu số liệu ghép nhóm có số trung bình xấp xỉ nhau, người ta thường so sánh',correct:'độ lệch chuẩn của hai mẫu',wrongs:['số trung bình của hai mẫu','mốt của hai mẫu','cỡ mẫu của hai mẫu'],
    sol:'Độ lệch chuẩn càng nhỏ thì số liệu càng tập trung quanh số trung bình, tức là ổn định hơn (ít rủi ro hơn).',chk:()=>true});
});
DS12('ds12k-10-two',3,'VD',[10],r=>{
  const D=two12(r),[A,B]=D.st,lowA=A.sd<B.sd;
  return mkDS(r,{stem:`${D.T.ctx} được cho trong bảng sau:${D.table}Xét tính đúng sai của các khẳng định sau (các số làm tròn đến hàng phần trăm):`,items:[
    {t:`Số trung bình của mẫu số liệu ${D.T.nm[0]} xấp xỉ ${fmt(r2(A.m))}.`,f:`Số trung bình của mẫu số liệu ${D.T.nm[0]} xấp xỉ ${fmt(r2(A.m+D.T.h/2))}.`,why:`x̄ = ${fr(D.F[0].map((x,i)=>`${x}·${fmt(D.mid(i))}`).join(' + '),A.N)} ≈ ${fmt(r2(A.m))}.`},
    {t:`Phương sai của mẫu số liệu ${D.T.nm[1]} xấp xỉ ${fmt(r2(B.v))}.`,f:`Phương sai của mẫu số liệu ${D.T.nm[1]} xấp xỉ ${fmt(r2(B.sd))}.`,why:`s² = ${fr('1','n')}Σn${sub('i')}x${sub('i')}² − x̄² ≈ ${fmt(r2(B.v))}.`},
    {t:`Độ lệch chuẩn của mẫu số liệu ${D.T.nm[0]} xấp xỉ ${fmt(r2(A.sd))}.`,f:`Độ lệch chuẩn của mẫu số liệu ${D.T.nm[0]} xấp xỉ ${fmt(r2(A.v))}.`,why:`s = ${rt('s²')} ≈ ${fmt(r2(A.sd))}.`},
    {t:`Số liệu của ${D.T.nm[lowA?0:1]} ổn định (ít phân tán) hơn.`,f:`Số liệu của ${D.T.nm[lowA?1:0]} ổn định (ít phân tán) hơn.`,why:`Độ lệch chuẩn: ${fmt(r2(A.sd))} và ${fmt(r2(B.sd))}; mẫu có độ lệch chuẩn nhỏ hơn ít phân tán hơn.`}],
    chk:()=>Math.abs(r2(A.v)-r2(A.sd))>.004&&Math.abs(r2(B.v)-r2(B.sd))>.004&&near(A.sd*A.sd,A.v)});
});

/* ---------------- Bài 13: Ứng dụng hình học của tích phân ---------------- */
const simp12=(f,a,b,n=2000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3};
TLN12('t12k-13-two',4,'TH',[13],r=>{
  for(;;){const p=r.pick([4,9,16]),q=r.int(1,3),k=Math.sqrt(p),f=x=>Math.abs(p-x*x-q*x*x),S=simp12(f,-k,k,6000),ans=r2(S);if(nearHalf12(S,2))continue;
    return{kind:'tln',stem:`Tính diện tích hình phẳng giới hạn bởi các đường ${I('y')} = ${p} ${MINUS} ${X12}${sup(2)}, ${I('y')} = ${q===1?'':q}${X12}${sup(2)}, ${X12} = ${MINUS}${k}, ${X12} = ${k} (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`S = ∫ từ −${k} đến ${k} của |${p} − ${q+1}x²| dx. ${p} − ${q+1}x² = 0 ⟺ x = ±${Number.isInteger(Math.sqrt(p/(q+1)))?Math.sqrt(p/(q+1)):rt(fmt(p/(q+1)))}; chia đoạn theo các nghiệm và tính tích phân trên từng đoạn ⟹ S ≈ ${fmt(ans)}.`,chk:()=>Math.abs(simp12(f,-k,k,12000)-S)<1e-4&&Math.abs(ans-S)<=.005}}
});
TLN12('t12k-13-rot',4,'VD',[13],r=>{
  for(;;){const v=r.int(0,2);let V,st,sol;
    if(v===0){const a=r.int(1,3);V=Math.PI*a**5/30;st=`Tính thể tích khối tròn xoay sinh ra khi quay hình phẳng giới hạn bởi các đường ${I('y')} = ${a===1?'':a}${X12} ${MINUS} ${X12}${sup(2)}, ${I('y')} = 0, ${X12} = 0, ${X12} = ${a} quanh trục Ox (làm tròn kết quả đến hàng phần trăm).`;
      sol=`V = π∫₀${sup(a)} (${a===1?'':a}x − x²)² dx = ${fr(`${a**5}π`,30)} ≈ `;}
    else if(v===1){const R=r.int(3,10),h=r.int(1,R-1);V=Math.PI*h*h*(R-h/3);st=`Khối chỏm cầu có bán kính ${R} cm và chiều cao ${h} cm sinh ra khi quay hình phẳng giới hạn bởi cung tròn ${I('y')} = ${rt(`${R*R} − ${X12}${sup(2)}`)}, trục hoành và hai đường thẳng ${X12} = ${R-h}, ${X12} = ${R} quanh trục Ox. Tính thể tích khối chỏm cầu (đơn vị: cm³, làm tròn kết quả đến hàng phần trăm).`;
      sol=`V = π∫ từ ${R-h} đến ${R} của (${R*R} − x²) dx = πh²(R − ${fr('h',3)}) = π·${h*h}·(${R} − ${fr(h,3)}) ≈ `;}
    else{const a=r.int(2,6),al=r.pick([30,45,60]),t=Math.tan(al*Math.PI/180);V=Math.PI*a**3*t*t/3;st=`Cho tam giác OAB vuông tại A có OA = ${a} nằm trên trục Ox và góc AOB = ${al}°. Tính thể tích khối tròn xoay sinh ra khi quay miền tam giác OAB quanh trục Ox (làm tròn kết quả đến hàng phần trăm).`;
      sol=`Cạnh OB nằm trên đường thẳng y = x·tan ${al}°. V = π∫₀${sup(a)} x²tan²${al}° dx = ${fr('πa³tan²α',3)} ≈ `;}
    if(nearHalf12(V,2))continue;const ans=r2(V);
    return{kind:'tln',stem:st,ans,unit:'',sol:sol+fmt(ans)+'.',chk:()=>Math.abs(ans-V)<=.005&&V>0}}
});

/* ---------------- Bài 15: Phương trình đường thẳng trong không gian ---------------- */
N12('k12k-15-par',5,'TH',[15],r=>{
  let A,B,u;do{A=pt3(r);B=pt3(r);u=nz3(r)}while(propV(vsub(A,B),u));
  const ok=lineP(A,u),wr=[lineP(B,u),lineP(A,[u[1],u[0],u[2]]),lineP(A,[u[0],-u[1],u[2]]),lineP(A,[-u[0],u[1],u[2]]),lineP(u,A)];
  return mkTxt(r,{stem:`Trong không gian Oxyz, đường thẳng đi qua điểm ${I('A')}${tup(A)} và song song với đường thẳng ${I('d')}: ${lineP(B,u)} có phương trình tham số là`,correct:ok,wrongs:wr,
    sol:`Đường thẳng cần tìm song song với d nên nhận u = ${tup(u)} làm vectơ chỉ phương; đi qua A${tup(A)}: ${ok}.`,chk:()=>!propV(vsub(A,B),u)});
});
TLN12('t12k-15-bullet',5,'TH',[15],r=>{
  const A=pt3(r).map(Math.abs),v=nz3(r),t=r.int(1,3),P=vadd(A,vmul(v,t)),ask=r.chance(.5);
  return{kind:'tln',stem:`Trong không gian Oxyz, một viên đạn được bắn ra từ điểm ${I('A')}${tup(A)}; trong 3 giây đầu, đầu đạn chuyển động thẳng đều với vectơ vận tốc (trên giây) là ${vc(I('v'))} = ${tup(v)}. Gọi (${I('a')}; ${I('b')}; ${I('c')}) là toạ độ đầu đạn sau ${t} giây. Tính ${ask?`${I('a')} + ${I('b')} + ${I('c')}`:`${I('a')} ${MINUS} ${I('b')} + ${I('c')}`}.`,ans:ask?P[0]+P[1]+P[2]:P[0]-P[1]+P[2],unit:'',
    sol:`Đầu đạn chuyển động trên đường thẳng ${lineP(A,v)}; sau ${t} giây ứng với t = ${t}: ${tup(P)}. Vậy kết quả là ${sg(ask?P[0]+P[1]+P[2]:P[0]-P[1]+P[2])}.`,chk:()=>veq(P,A.map((x,i)=>x+t*v[i]))};
});
DS12('ds12k-15-cut',5,'VD',[15],r=>{
  for(;;){const M=pt3(r),u=nz3(r),v=nz3(r);if(propV(u,v))continue;const t0=r.nz(-2,2),s0=r.nz(-2,2),A=vsub(M,vmul(u,t0)),B=vsub(M,vmul(v,s0)),n=normV(cross(u,v)),perp=vdot(u,v)===0,M2=vadd(M,u);
    return mkDS(r,{stem:`Trong không gian Oxyz, cho hai đường thẳng Δ₁: ${lineP(A,u)} và Δ₂: ${lineP(B,v,'s')}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Hai vectơ chỉ phương ${tup(u)} và ${tup(v)} của Δ₁, Δ₂ không cùng phương.`,f:`Hai đường thẳng Δ₁ và Δ₂ song song với nhau.`,why:`[u, v] = ${tup(cross(u,v))} ≠ 0 nên u, v không cùng phương.`},
      {t:`Δ₁ và Δ₂ cắt nhau tại điểm ${tup(M)}.`,f:`Δ₁ và Δ₂ cắt nhau tại điểm ${tup(M2)}.`,why:`Với t = ${t0}, s = ${s0} hai đường cùng đi qua điểm ${tup(M)}.`},
      {t:`Δ₁ ${perp?'vuông góc':'không vuông góc'} với Δ₂.`,f:`Δ₁ ${perp?'không vuông góc':'vuông góc'} với Δ₂.`,why:`u·v = ${vdot(u,v)}.`},
      {t:`Mặt phẳng chứa Δ₁ và Δ₂ có một vectơ pháp tuyến là ${tup(n)}.`,f:`Mặt phẳng chứa Δ₁ và Δ₂ có một vectơ pháp tuyến là ${tup(normV(vadd(u,v)).some(x=>x)?normV(vadd(u,v)):[1,0,0])}.`,why:`n = [u, v] = ${tup(cross(u,v))}, cùng phương với ${tup(n)}.`}],
      chk:()=>veq(vadd(A,vmul(u,t0)),M)&&veq(vadd(B,vmul(v,s0)),M)&&!propV(n,normV(vadd(u,v)).some(x=>x)?normV(vadd(u,v)):[1,0,0])&&!onLineChk12(M2,B,v)})}
});
const onLineChk12=(P,B,v)=>propV(vsub(P,B),v);

/* ---------------- Bài 16: Công thức tính góc trong không gian ---------------- */
TLN12('t12k-16-axis',5,'TH',[16],r=>{
  for(;;){const n=nz3(r),k=r.int(0,2),c=r.int(-5,5);if(!n[k])continue;const s=Math.abs(n[k])/Math.sqrt(vlen2(n)),ang=Math.asin(s)*180/Math.PI,ans=Math.round(ang);if(Math.abs(ang-Math.floor(ang)-.5)<.05||ans===90)continue;
    const ax=['Ox','Oy','Oz'][k];
    return{kind:'tln',stem:`Trong không gian Oxyz, tính góc giữa trục ${ax} và mặt phẳng ${plN('P',[...n,c])} (đơn vị: độ, làm tròn kết quả đến hàng đơn vị).`,ans,unit:'°',
      sol:`Trục ${ax} có vectơ chỉ phương ${['i','j','k'][k]} = ${tup([0,1,2].map(i=>i===k?1:0))}, (P) có n = ${tup(n)}. sin φ = ${fr(`|${sg(n[k])}|`,rt(vlen2(n)))} ⟹ φ ≈ ${ans}°.`,chk:()=>Math.abs(ans-ang)<=.5}}
});
TLN12('t12k-16-pyr',5,'VD',[16],r=>{
  for(;;){const a=r.pick([230,200,180,150,120]),b=r.pick([219,190,170,160,140,130]);const h2=b*b-a*a/2;if(h2<=0)continue;const h=Math.sqrt(h2);
    /* mặt (SAD) và (SBC): đối xứng qua mặt phẳng trung trực, góc = 2·arctan((a/2)/h) */
    const ang=2*Math.atan(a/2/h)*180/Math.PI,ans=Math.round(ang>90?180-ang:ang);if(Math.abs((ang>90?180-ang:ang)%1-.5)<.05)continue;
    return{kind:'tln',stem:`Một kim tự tháp có dạng hình chóp tứ giác đều S.ABCD với cạnh đáy dài ${a} m, các cạnh bên dài ${b} m. Tính góc giữa hai mặt phẳng (SAD) và (SBC) (đơn vị: độ, làm tròn kết quả đến hàng đơn vị).`,ans,unit:'°',
      sol:`Chọn hệ trục với O là tâm đáy, S(0; 0; h), h = ${rt(`${b}² − ${fr(a+'²',2)}`)} ≈ ${fmt(r2(h))}. Gọi M, N là trung điểm AD, BC: góc giữa hai mặt phẳng bằng góc giữa SM và SN (hoặc bù của nó). tan ${fr('MSN',2)} = ${fr(fmt(a/2),'h')} ⟹ MSN ≈ ${fmt(Math.round(ang*100)/100)}°; góc cần tìm ≈ ${ans}°.`,
      chk:()=>{const S=[0,0,h],Mv=[-a/2,0,0],Nv=[a/2,0,0],u=vsub(Mv,S),w=vsub(Nv,S),c=Math.abs(vdot(u,w))/Math.sqrt(vlen2(u)*vlen2(w));return Math.abs(Math.acos(c)*180/Math.PI-(ang>90?180-ang:ang))<1e-6}}}
});

/* ---------------- Bài 17: Phương trình mặt cầu ---------------- */
N12('k12k-17-tan',5,'TH',[17],r=>{
  const N=r.pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,1,2,3],[4,4,7,9]]),n=N.slice(0,3).map(x=>x*r.pick([1,-1])),L=N[3],Ic=pt3(r),R=r.int(1,4),d0=vdot(n,Ic),c=-d0+R*L*r.pick([1,-1]);
  const sp=R2=>sphH(Ic,R2);
  return mkTxt(r,{stem:`Trong không gian Oxyz, mặt cầu tâm ${I('I')}${tup(Ic)} tiếp xúc với mặt phẳng ${plN('P',[...n,c])} có phương trình là`,correct:sp(R*R),wrongs:[sp(R),sp(R*R+1),sphH(Ic.map(x=>-x),R*R),sp(R*R+2)],
    sol:`R = d(I, (P)) = ${fr(`|${vdot(n,Ic)+c}|`,rt(L*L))} = ${R}. Phương trình mặt cầu: ${sp(R*R)}.`,chk:()=>near(pdist([...n,c],Ic),R)});
});
TLN12('t12k-17-near',5,'VD',[17],r=>{
  for(;;){const Ic=pt3(r),R=r.int(1,4),M=vadd(Ic,nz3(r).map(x=>x*r.int(1,2))),d=Math.sqrt(vlen2(vsub(M,Ic)));if(d<=R+.5)continue;const ask=r.chance(.5),v=ask?d-R:d+R,ans=r2(v);if(nearHalf12(v,2))continue;
    return{kind:'tln',stem:`Trong không gian Oxyz, một thiết bị phát sóng đặt tại ${I('I')}${tup(Ic)}, vùng phủ sóng là khối cầu tâm ${I('I')} bán kính ${R}. Điểm ${I('M')}${tup(M)} nằm ngoài vùng phủ sóng. Tính khoảng cách ${ask?'ngắn nhất':'lớn nhất'} từ ${I('M')} đến một điểm trên mặt cầu biên của vùng phủ sóng (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`IM = ${rt(vlen2(vsub(M,Ic)))} ≈ ${fmt(r2(d))} &gt; ${R} nên M nằm ngoài mặt cầu. Khoảng cách ${ask?'ngắn nhất là IM − R':'lớn nhất là IM + R'} ≈ ${fmt(ans)}.`,chk:()=>Math.abs(ans-v)<=.005}}
});

/* ---------------- Bài 19: Công thức xác suất toàn phần và công thức Bayes ---------------- */
TLN12('t12k-19-plane',6,'VD',[19],r=>{
  for(;;){const p=r.pick([.4,.45,.55,.6,.7]),q=r.pick([.7,.75,.8,.85]),m=r.pick([2,3]),v=p*(1-(1-q)**m)+(1-p)*q,ans=r2(v);if(nearHalf12(v,2))continue;
    return{kind:'tln',stem:`Một máy bay của đối phương có thể xuất hiện ở vị trí X với xác suất ${dec12(p)}; nếu không xuất hiện ở X thì nó xuất hiện ở vị trí Y. Phương án tác chiến: nếu máy bay xuất hiện tại X thì bắn ${m} quả tên lửa, nếu xuất hiện tại Y thì bắn 1 quả. Mỗi quả tên lửa trúng máy bay với xác suất ${dec12(q)}, các quả bắn độc lập; máy bay bị hạ nếu trúng ít nhất 1 quả. Tính xác suất bắn hạ máy bay (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`P(H | X) = 1 − ${dec12(1-q)}${sup(m)} = ${dec12(1-(1-q)**m)}; P(H | Y) = ${dec12(q)}. Theo công thức xác suất toàn phần: P(H) = ${dec12(p)}·${dec12(1-(1-q)**m)} + ${dec12(1-p)}·${dec12(q)} ≈ ${fmt(ans)}.`,chk:()=>Math.abs(ans-v)<=.005}}
});
TLN12('t12k-19-move',6,'VD',[19],r=>{
  for(;;){const b1=r.int(2,8),w1=r.int(3,10),b2=r.int(2,8),w2=r.int(2,8),n1=b1+w1+1,v=(b2/(b2+w2))*w1/n1+(w2/(b2+w2))*(w1+1)/n1,ans=r2(v);if(nearHalf12(v,2))continue;
    return{kind:'tln',stem:`Chuồng I có ${b1} con thỏ đen và ${w1} con thỏ trắng; chuồng II có ${b2} con thỏ đen và ${w2} con thỏ trắng. Lấy ngẫu nhiên 1 con thỏ từ chuồng II cho vào chuồng I, sau đó lấy ngẫu nhiên 1 con thỏ từ chuồng I. Tính xác suất để con thỏ lấy ra lần sau là thỏ trắng (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`Gọi A: “con thỏ chuyển sang là thỏ đen”, P(A) = ${fr(b2,b2+w2)}. P(B | A) = ${fr(w1,n1)}, P(B | Ā) = ${fr(w1+1,n1)}. P(B) = ${fr(b2,b2+w2)}·${fr(w1,n1)} + ${fr(w2,b2+w2)}·${fr(w1+1,n1)} ≈ ${fmt(ans)}.`,
      chk:()=>{let c=0,t=0;for(let i=0;i<b2+w2;i++){const wMove=i>=b2;for(let j=0;j<n1;j++){t++;if(j<w1+(wMove?1:0))c++}}return near(c/t,v)}}}
});
TLN12('t12k-19-otk',6,'VD',[19],r=>{
  for(;;){const p=r.pick([.8,.85,.9,.75]),a=r.pick([.99,.98,.97]),b=r.pick([.95,.9,.92]),ask=r.chance(.5),PO=p*a+(1-p)*(1-b),v=ask?PO:p*a/PO,ans=r2(v);if(nearHalf12(v,2))continue;
    return{kind:'tln',stem:`Tại một nhà máy, tỉ lệ linh kiện đạt tiêu chuẩn là ${Math.round(p*100)}%. Linh kiện đạt tiêu chuẩn được đóng dấu OTK với xác suất ${dec12(a)}; linh kiện không đạt tiêu chuẩn không được đóng dấu OTK với xác suất ${dec12(b)}. Chọn ngẫu nhiên một linh kiện của nhà máy trên thị trường. ${ask?'Tính xác suất để linh kiện đó được đóng dấu OTK':'Biết linh kiện đó được đóng dấu OTK, tính xác suất để nó đạt tiêu chuẩn'} (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`P(OTK) = ${dec12(p)}·${dec12(a)} + ${dec12(1-p)}·${dec12(1-b)} = ${dec12(PO)}.${ask?'':` Theo công thức Bayes: P(đạt | OTK) = ${fr(`${dec12(p)}·${dec12(a)}`,dec12(PO))} ≈ ${fmt(ans)}.`}`,chk:()=>Math.abs(ans-v)<=.005}}
});

/* ---------------- Bổ sung cho các bài còn lặp nhiều (7, 9, 10, 16, 17) ---------------- */
N12('k12k-7-axis',2,'NB',[7],r=>{
  const M=pt3(r),k=r.int(0,2),ax=['Ox','Oy','Oz'][k],P=[0,1,2].map(i=>i===k?M[i]:0);
  return mkTxt(r,{stem:`Trong không gian Oxyz, hình chiếu vuông góc của điểm ${I('M')}${tup(M)} trên trục ${ax} là điểm có toạ độ`,correct:tup(P),
    wrongs:[tup([0,1,2].map(i=>i===k?0:M[i])),tup([0,1,2].map(i=>i===k?-M[i]:0)),tup([0,1,2].map(i=>i===(k+1)%3?M[i]:0)),tup(M.map(x=>-x))],
    sol:`Hình chiếu của M trên trục ${ax} giữ lại toạ độ thứ ${k+1}, hai toạ độ còn lại bằng 0: ${tup(P)}.`,chk:()=>P.filter(x=>x).length===1});
});
N12('k12k-9-which',3,'TH',[9],r=>{
  const D=two12(r),big=D.st[0].dq>D.st[1].dq?0:1;
  return mkTxt(r,{stem:`${D.T.ctx} được cho trong bảng sau:${D.table}Dựa vào khoảng tứ phân vị, khẳng định nào sau đây đúng?`,
    correct:`Số liệu của ${D.T.nm[big]} phân tán nhiều hơn`,wrongs:[`Số liệu của ${D.T.nm[1-big]} phân tán nhiều hơn`,'Hai mẫu số liệu có độ phân tán như nhau','Không thể so sánh độ phân tán của hai mẫu số liệu'],
    sol:`ΔQ của ${D.T.nm[0]} ≈ ${fmt(r2(D.st[0].dq))}, của ${D.T.nm[1]} ≈ ${fmt(r2(D.st[1].dq))}; khoảng tứ phân vị lớn hơn ứng với mức độ phân tán nhiều hơn.`,chk:()=>Math.abs(D.st[0].dq-D.st[1].dq)>=.05});
});
TL12('tl12k-9-two',3,'TH','a',[9,10],r=>{
  const D=two12(r),[A,B]=D.st,big=A.dq>B.dq?0:1,lo=A.sd<B.sd?0:1;
  return{kind:'tl',title:'Mức độ phân tán của mẫu số liệu ghép nhóm',parts:[
    {pts:.5,html:`${D.T.ctx} được cho trong bảng sau:${D.table}Tính số trung bình của mỗi mẫu số liệu và khoảng tứ phân vị của mỗi mẫu (làm tròn đến hàng phần trăm). Dựa vào khoảng tứ phân vị, mẫu nào phân tán nhiều hơn?`},
    {pts:.5,html:`Tính độ lệch chuẩn của mỗi mẫu số liệu (làm tròn đến hàng phần trăm). Dựa vào độ lệch chuẩn, số liệu của ${D.T.nm[0]} hay ${D.T.nm[1]} ổn định hơn?`}],
    sol:[ptxt([[`x̄ (${D.T.nm[0]}) ≈ ${fmt(r2(A.m))}; x̄ (${D.T.nm[1]}) ≈ ${fmt(r2(B.m))}.`,.25],[`ΔQ: ${fmt(r2(A.dq))} và ${fmt(r2(B.dq))} ⟹ ${D.T.nm[big]} phân tán nhiều hơn.`,.25]]),
      ptxt([[`s² = ${fr(1,'n')}Σn${sub('i')}x${sub('i')}² − x̄²: s (${D.T.nm[0]}) ≈ ${fmt(r2(A.sd))}; s (${D.T.nm[1]}) ≈ ${fmt(r2(B.sd))}.`,.25],[`Độ lệch chuẩn của ${D.T.nm[lo]} nhỏ hơn nên số liệu của ${D.T.nm[lo]} ổn định hơn.`,.25]])],
    chk:()=>near(A.sd**2,A.v)&&A.Q1<=A.Q3};
});
N12('k12k-10-std',3,'TH',[10],r=>{
  for(;;){const D=two12(r),k=r.int(0,1),S=D.st[k],ans=r2(S.sd);if(Math.abs(r2(S.v)-ans)<=.004)continue;
  return mkNum(r,{stem:`${D.T.ctx} được cho trong bảng sau:${D.table}Độ lệch chuẩn của mẫu số liệu ghép nhóm của ${D.T.nm[k]} (làm tròn đến hàng phần trăm) là`,correct:ans,ok:c=>c>0,cands:[r2(S.v),r2(D.st[1-k].sd),r2(S.sd+D.T.h/2),r2(S.sd*1.5)],
    sol:`x̄ ≈ ${fmt(r2(S.m))}; s² = ${fr(1,S.N)}Σn${sub('i')}x${sub('i')}² − x̄² ≈ ${fmt(r2(S.v))}; s ≈ ${fmt(ans)}.`,chk:()=>Math.abs(ans-S.sd)<=.0051&&Math.abs(r2(S.v)-ans)>.004})}
});
N12('k12k-16-cos',5,'TH',[16],r=>{
  for(;;){const u=nz3(r),v=nz3(r),d=Math.abs(vdot(u,v));if(!d||propV(u,v))continue;const L=vlen2(u)*vlen2(v),sq=Math.round(Math.sqrt(L));
    const ch=sq*sq===L?qh(Q(d,sq)):fr(d,rt(L)),M1=pt3(r),M2=pt3(r);
    const wr=[sq*sq===L?qh(Q(Math.max(1,d-1),sq)):fr(d+1,rt(L)),sq*sq===L?qh(Q(sq,d+sq)):fr(d,rt(L+1)),fr(d,vlen2(u)+vlen2(v)),fr(Math.abs(vdot(u,v.map((x,i)=>i?x:-x)))||d+2,sq*sq===L?sq:rt(L)),fr(d+2,sq*sq===L?sq:rt(L)),fr(d,rt(L+3))];
    return mkTxt(r,{stem:`Trong không gian Oxyz, côsin của góc giữa hai đường thẳng ${I('d')}${sub(1)}: ${lineP(M1,u)} và ${I('d')}${sub(2)}: ${lineP(M2,v,'s')} bằng`,correct:ch,wrongs:wr,
      sol:`cos(d₁, d₂) = ${fr('|u₁·u₂|','|u₁|·|u₂|')} = ${fr(`|${vdot(u,v)}|`,`${sqH(vlen2(u))}·${sqH(vlen2(v))}`)} = ${ch}.`,chk:()=>near(d/Math.sqrt(L),sq*sq===L?d/sq:d/Math.sqrt(L))})}
});
TL12('tl12k-16-ang',5,'VD','b',[16],r=>{
  for(;;){const u=nz3(r),n=nz3(r),m=nz3(r),M=pt3(r),c1=r.int(-5,5),c2=r.int(-5,5);if(!vdot(u,n)||!vdot(n,m)||propV(n,m))continue;
    const s=Math.abs(vdot(u,n))/Math.sqrt(vlen2(u)*vlen2(n)),a1=Math.asin(s)*180/Math.PI,c=Math.abs(vdot(n,m))/Math.sqrt(vlen2(n)*vlen2(m)),a2=Math.acos(c)*180/Math.PI;
    if(Math.abs(a1%1-.5)<.05||Math.abs(a2%1-.5)<.05)continue;
    return{kind:'tl',title:'Công thức tính góc trong không gian',parts:[
      {pts:.5,html:`Trong không gian Oxyz, cho đường thẳng ${I('d')}: ${lineP(M,u)} và mặt phẳng ${plN('P',[...n,c1])}. Tính góc giữa ${I('d')} và (${I('P')}) (làm tròn đến hàng đơn vị của độ).`},
      {pts:.5,html:`Cho thêm mặt phẳng ${plN('Q',[...m,c2])}. Tính góc giữa hai mặt phẳng (${I('P')}) và (${I('Q')}) (làm tròn đến hàng đơn vị của độ).`}],
      sol:[ptxt([[`u = ${tup(u)}, n = ${tup(n)}: sin(d, (P)) = ${fr(`|${vdot(u,n)}|`,`${rt(vlen2(u))}·${rt(vlen2(n))}`)}.`,.25],[`(d, (P)) ≈ ${Math.round(a1)}°.`,.25]]),
        ptxt([[`n${sub('P')} = ${tup(n)}, n${sub('Q')} = ${tup(m)}: cos((P), (Q)) = ${fr(`|${vdot(n,m)}|`,`${rt(vlen2(n))}·${rt(vlen2(m))}`)}.`,.25],[`((P), (Q)) ≈ ${Math.round(a2)}°.`,.25]])],
      chk:()=>a1>0&&a1<=90&&a2>=0&&a2<=90}}
});
N12('k12k-17-in',5,'TH',[17],r=>{
  for(;;){const Ic=pt3(r),R=r.int(2,5),pts=[];
    const mk=(k)=>{for(let t=0;t<50;t++){const P=vadd(Ic,[r.int(-R-1,R+1),r.int(-R-1,R+1),r.int(-R-1,R+1)]),d2=vlen2(vsub(P,Ic));if(k==='in'?d2<R*R:k==='on'?d2===R*R:d2>R*R)return P}return null};
    const pin=mk('in'),o=[mk('out'),mk('out'),mk('on')];if(!pin||o.some(x=>!x))continue;const want=r.chance(.5);
    const good=want?pin:o[0],bad=want?o:[pin,o[2],mk('in')];if(bad.some(x=>!x))continue;
    const H=bad.map(tup);if(new Set([tup(good),...H]).size<4)continue;
    return mkTxt(r,{stem:`Trong không gian Oxyz, cho mặt cầu (${I('S')}): ${sphH(Ic,R*R)}. Điểm nào sau đây nằm ${want?'bên trong':'bên ngoài'} mặt cầu (${I('S')})?`,correct:tup(good),wrongs:H,
      sol:`Tâm I${tup(Ic)}, R = ${R}. Điểm M nằm trong mặt cầu khi IM &lt; R, nằm ngoài khi IM &gt; R. Với ${tup(good)}: IM² = ${vlen2(vsub(good,Ic))} ${want?'&lt;':'&gt;'} ${R*R}.`,
      chk:()=>(want?vlen2(vsub(good,Ic))<R*R:vlen2(vsub(good,Ic))>R*R)&&bad.every(P=>want?vlen2(vsub(P,Ic))>=R*R:vlen2(vsub(P,Ic))<=R*R)})}
});
DS12('ds12k-17-ab',5,'TH',[17],r=>{
  for(;;){const A=pt3(r),d=[r.nz(-3,3)*2,r.nz(-3,3)*2,r.nz(-3,3)*2],B=vadd(A,d),Ic=vadd(A,d.map(x=>x/2)),R2=vlen2(d)/4,P=vadd(Ic,[0,0,0].map(()=>r.int(-3,3)));
    if(veq(P,Ic)||vlen2(vsub(P,Ic))===R2)continue;const inside=vlen2(vsub(P,Ic))<R2;
    return mkDS(r,{stem:`Trong không gian Oxyz, cho hai điểm ${I('A')}${tup(A)} và ${I('B')}${tup(B)}. Gọi (${I('S')}) là mặt cầu đường kính ${I('AB')}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Tâm của (${I('S')}) là điểm ${tup(Ic)}.`,f:`Tâm của (${I('S')}) là điểm ${tup(vadd(A,d))}.`,why:`Tâm là trung điểm AB: ${tup(Ic)}.`},
      {t:`Bán kính của (${I('S')}) bằng ${sqH(R2)}.`,f:`Bán kính của (${I('S')}) bằng ${sqH(4*R2)}.`,why:`R = ${fr('AB',2)} = ${fr(sqH(4*R2),2)} = ${sqH(R2)}.`},
      {t:`Phương trình của (${I('S')}) là ${sphH(Ic,R2)}.`,f:`Phương trình của (${I('S')}) là ${sphH(Ic,4*R2)}.`,why:`(S): ${sphH(Ic,R2)}.`},
      {t:`Điểm ${I('M')}${tup(P)} nằm ${inside?'bên trong':'bên ngoài'} (${I('S')}).`,f:`Điểm ${I('M')}${tup(P)} nằm ${inside?'bên ngoài':'bên trong'} (${I('S')}).`,why:`IM² = ${vlen2(vsub(P,Ic))} ${inside?'&lt;':'&gt;'} R² = ${R2}.`}],
      chk:()=>near(vlen2(vsub(A,Ic)),R2)&&near(vlen2(vsub(B,Ic)),R2)&&vlen2(vsub(P,Ic))!==R2})}
});
