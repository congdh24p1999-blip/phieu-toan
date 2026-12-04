/* ================================================================
   Câu vận dụng cao bổ sung cho đề mức Nâng cao, lớp 9 – 12 (12/2026)
   Góp ý của thầy cô: đề Nâng cao còn dễ. Các dạng dưới đây là bài nhiều bước, có bẫy điều kiện
   hoặc kết hợp hai mảng kiến thức, vẫn trong phạm vi SGK Kết nối tri thức của từng lớp.
   Ghép sau core09p.js (dùng x12, eqQ, CH, ANG, DEG, RAD10…).
   ================================================================ */
const NCq=(kind,id,g,hk,ch,lv,les,gen,x)=>reg(kind,id,ch,lv,gen,Object.assign({g,hk,les},x||{}));
const ncR1=v=>Math.round(v*10)/10,ncR2=v=>Math.round(v*100)/100;
const ncDiv=n=>{const d=[];for(let i=1;i<=Math.abs(n);i++)if(n%i===0)d.push(i);return d};
const ncC=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-k+i)/i;return Math.round(v)};
const ncQ=(a,b)=>{const q=Q(a,b);return q[1]===1?String(q[0]):fr(q[0],q[1])};

/* ============================ LỚP 9 ============================ */
/* Bài 9: giá trị nguyên của biểu thức chứa căn (bẫy: phải chứng minh x là số chính phương, xét cả ước âm) */
NCq('tln','t9nc-9-int',9,1,3,'VDC',[9],r=>{
  const b=r.int(1,3),a=r.int(2,12),N=a+b,ds=ncDiv(N),ks=[];
  for(const d of [...ds,...ds.map(v=>-v)])if(d>=-b)ks.push(d+b);
  const xs=[...new Set(ks)].map(k=>k*k).sort((u,v)=>u-v);
  return{kind:'tln',stem:`Cho biểu thức ${I('P')} = ${fr(`${rt(I('x'))} + ${a}`,`${rt(I('x'))} ${MINUS} ${b}`)} với ${I('x')} ≥ 0, ${I('x')} ≠ ${b*b}. Có bao nhiêu số nguyên ${I('x')} để ${I('P')} nhận giá trị nguyên?`,ans:xs.length,unit:'',
    sol:`${I('P')} = 1 + ${fr(N,`${rt(I('x'))} ${MINUS} ${b}`)}. Nếu ${I('P')} nguyên thì ${rt(I('x'))} = ${b} + ${fr(N,`${I('P')} ${MINUS} 1`)} là số hữu tỉ nên ${I('x')} là số chính phương, ${I('x')} = ${I('k')}${sup(2)} (${I('k')} ∈ ℕ). Khi đó ${I('k')} ${MINUS} ${b} là ước của ${N} và ${I('k')} ${MINUS} ${b} ≥ ${MINUS}${b}: ${I('k')} ${MINUS} ${b} ∈ {${[...new Set(ks)].map(k=>sg(k-b)).join('; ')}}. Suy ra ${I('x')} ∈ {${xs.join('; ')}}: có ${xs.length} giá trị.`,
    chk:()=>{let c=0;for(let x=0;x<=(N+b)*(N+b)+5;x++){if(x===b*b)continue;const P=(Math.sqrt(x)+a)/(Math.sqrt(x)-b);if(Math.abs(P-Math.round(P))<1e-9)c++}return c===xs.length}};
});
/* Bài 9: giá trị nhỏ nhất bằng cách tách và đánh giá bình phương */
NCq('tln','t9nc-9-min',9,1,3,'VDC',[9],r=>{
  const k=r.int(2,6),c=k*k-1,askX=r.chance(.4),xm=(k-1)*(k-1),vm=2*k-2;
  return{kind:'tln',stem:`Cho biểu thức ${I('P')} = ${fr(`${I('x')} + ${c}`,`${rt(I('x'))} + 1`)} với ${I('x')} ≥ 0. ${askX?`Giá trị nhỏ nhất của ${I('P')} đạt được khi ${I('x')} bằng bao nhiêu?`:`Tìm giá trị nhỏ nhất của ${I('P')}.`}`,ans:askX?xm:vm,unit:'',
    sol:`Đặt ${I('t')} = ${rt(I('x'))} ≥ 0. ${I('P')} = ${fr(`${I('t')}${sup(2)} ${MINUS} 1 + ${k*k}`,`${I('t')} + 1`)} = (${I('t')} + 1) + ${fr(k*k,`${I('t')} + 1`)} ${MINUS} 2. Mà (${I('t')} + 1) + ${fr(k*k,`${I('t')} + 1`)} ${MINUS} ${2*k} = ${fr(`(${I('t')} + 1 ${MINUS} ${k})${sup(2)}`,`${I('t')} + 1`)} ≥ 0 nên ${I('P')} ≥ ${2*k} ${MINUS} 2 = ${vm}. Dấu "=" khi ${I('t')} + 1 = ${k}, tức ${I('x')} = ${xm}. ${askX?`Vậy ${I('x')} = ${xm}.`:`Giá trị nhỏ nhất của ${I('P')} là ${vm}.`}`,
    chk:()=>{const P=x=>(x+c)/(Math.sqrt(x)+1);let mn=1e9,am=0;for(let x=0;x<=60;x+=0.01){const v=P(x);if(v<mn){mn=v;am=x}}return Math.abs(mn-vm)<1e-3&&Math.abs(am-xm)<0.05}};
});
/* Bài 20: tìm tham số theo hệ thức Viète, phải loại giá trị làm Δ′ < 0 */
NCq('tln','t9nc-20-vi',9,2,6,'VDC',[20],r=>{
  for(;;){const p=r.int(1,3),q=p*p+r.int(1,8),th=(q-p*p)/(2*p),m1=Math.ceil(th)+r.int(0,3),m2=-4*p-m1;
    const T=2*m1*m1+8*p*m1+4*p*p-2*q;if(m2>=th||m2===m1||T<=0||T>200)continue;
    const D=m=>2*p*m+p*p-q;
    return{kind:'tln',stem:`Cho phương trình ${I('x')}${sup(2)} ${MINUS} 2(${I('m')} + ${p})${I('x')} + ${I('m')}${sup(2)} + ${q} = 0 (${I('m')} là tham số). Tìm ${I('m')} để phương trình có hai nghiệm ${x12(1)}, ${x12(2)} thoả mãn ${x12(1)}${sup(2)} + ${x12(2)}${sup(2)} = ${T}.`,ans:m1,unit:'',
      sol:`Δ′ = (${I('m')} + ${p})${sup(2)} ${MINUS} (${I('m')}${sup(2)} + ${q}) = ${2*p}${I('m')} ${p*p-q<0?MINUS:'+'} ${Math.abs(p*p-q)} ≥ 0 ⟺ ${I('m')} ≥ ${ncQ(q-p*p,2*p)}. Viète: ${x12(1)} + ${x12(2)} = 2(${I('m')} + ${p}), ${x12(1)}${x12(2)} = ${I('m')}${sup(2)} + ${q}. ${x12(1)}${sup(2)} + ${x12(2)}${sup(2)} = 4(${I('m')} + ${p})${sup(2)} ${MINUS} 2(${I('m')}${sup(2)} + ${q}) = 2${I('m')}${sup(2)} + ${8*p}${I('m')} ${4*p*p-2*q<0?MINUS:'+'} ${Math.abs(4*p*p-2*q)} = ${T} ⟺ ${I('m')} = ${sg(m1)} hoặc ${I('m')} = ${sg(m2)}. Đối chiếu điều kiện, chỉ ${I('m')} = ${sg(m1)} thoả mãn (với ${I('m')} = ${sg(m2)} thì Δ′ = ${sg(D(m2))} < 0).`,
      chk:()=>D(m1)>=0&&D(m2)<0&&2*m2*m2+8*p*m2+4*p*p-2*q===T}}
});
/* Bài 20: số giá trị nguyên của tham số để phương trình có hai nghiệm dương phân biệt */
NCq('tln','t9nc-20-pos',9,2,6,'VDC',[20],r=>{
  for(;;){const a=r.int(1,3),b=r.int(a,4),N=r.pick([10,15,20]);
    const ok=m=>{const D=2*a*m+a*a+b*b;return D>0&&m+a>0&&m*m-b*b>0};
    const ms=[];for(let m=-N;m<=N;m++)if(ok(m))ms.push(m);if(!ms.length)continue;
    return{kind:'tln',stem:`Cho phương trình ${I('x')}${sup(2)} ${MINUS} 2(${I('m')} + ${a})${I('x')} + ${I('m')}${sup(2)} ${MINUS} ${b*b} = 0 (${I('m')} là tham số). Có bao nhiêu số nguyên ${I('m')} thuộc đoạn [${MINUS}${N}; ${N}] để phương trình có hai nghiệm dương phân biệt?`,ans:ms.length,unit:'',
      sol:`Cần Δ′ > 0, ${I('S')} > 0, ${I('P')} > 0. Δ′ = (${I('m')} + ${a})${sup(2)} ${MINUS} ${I('m')}${sup(2)} + ${b*b} = ${2*a}${I('m')} + ${a*a+b*b} > 0 ⟺ ${I('m')} > ${MINUS}${ncQ(a*a+b*b,2*a)}; ${I('S')} = 2(${I('m')} + ${a}) > 0 ⟺ ${I('m')} > ${MINUS}${a}; ${I('P')} = ${I('m')}${sup(2)} ${MINUS} ${b*b} > 0 ⟺ ${I('m')} > ${b} hoặc ${I('m')} < ${MINUS}${b}. Vì ${I('m')} > ${MINUS}${a} ≥ ${MINUS}${b} nên loại trường hợp ${I('m')} < ${MINUS}${b}; kết hợp lại: ${I('m')} > ${b}. Các số nguyên thoả mãn trong [${MINUS}${N}; ${N}]: từ ${ms[0]} đến ${ms[ms.length-1]}, có ${ms.length} số.`,
      chk:()=>ms.every((m,i)=>i===0||m===ms[i-1]+1)&&ms[0]===b+1}}
});
/* Bài 18, 21: cổng hình parabol, xe tải đi qua */
NCq('tl','tl9nc-18-arch',9,2,6,'VDC',[18,21],r=>{
  for(;;){const W=r.pick([4,6,8,10]),H=r.pick([4,5,6,8,9]),w=r.pick([2,2.4,2.5,3,3.2,4]);if(w>=W*0.8)continue;
    const hmax=H*(1-w*w/(W*W)),h=ncR1(hmax+r.pick([-0.6,-0.4,0.3,0.5]));if(h<=1||Math.abs(h-hmax)<0.15)continue;
    const pass=h<hmax,a=Q(-4*H,W*W);
    return{kind:'tl',title:'Hàm số y = ax² trong thực tế',parts:[
      {pts:.5,html:`Một cổng có dạng parabol, khoảng cách giữa hai chân cổng là ${W} m, chiều cao của cổng (từ đỉnh xuống mặt đất) là ${H} m. Chọn hệ trục toạ độ ${I('Oxy')} có gốc ${I('O')} là đỉnh cổng, trục ${I('Oy')} là trục đối xứng của cổng, chiều dương hướng lên trên. Tìm hệ số ${I('a')} của parabol ${I('y')} = ${I('a')}${I('x')}${sup(2)} biểu diễn cổng.`},
      {pts:.5,html:`Một xe tải có thùng xe dạng hình hộp chữ nhật, chiều rộng ${fmt(w)} m, chiều cao ${fmt(h)} m (tính từ mặt đất) đi vào chính giữa cổng. Xe có đi qua được cổng không? Vì sao? Xe tải rộng ${fmt(w)} m thì thùng xe cao tối đa bao nhiêu mét để đi qua được cổng (làm tròn đến hàng phần trăm)?`}],
      sol:[ptxt([[`Mặt đất ứng với ${I('y')} = ${MINUS}${H}; hai chân cổng là các điểm (${MINUS}${fmt(W/2)}; ${MINUS}${H}) và (${fmt(W/2)}; ${MINUS}${H}).`,.25],[`Thay vào ${I('y')} = ${I('a')}${I('x')}${sup(2)}: ${MINUS}${H} = ${I('a')}·${fmt(W*W/4)} ⟹ ${I('a')} = ${qh(a)}.`,.25]]),
        ptxt([[`Thành thùng xe ở ${I('x')} = ±${fmt(w/2)}; tại đó cổng có ${I('y')} = ${qh(a)}·${fmt(w*w/4)} ≈ ${fmt(ncR2(-4*H/(W*W)*w*w/4))}, tức cao hơn mặt đất ${H} ${MINUS} ${fmt(ncR2(4*H/(W*W)*w*w/4))} ≈ ${fmt(ncR2(hmax))} (m).`,.25],[`Vì ${fmt(h)} ${pass?'<':'>'} ${fmt(ncR2(hmax))} nên xe ${pass?'đi qua được':'không đi qua được'} cổng. Chiều cao tối đa của thùng xe là khoảng ${fmt(ncR2(hmax))} m.`,.25]])],
      chk:()=>Math.abs(H*(1-w*w/(W*W))-hmax)<1e-9&&pass===(h<hmax)}}
},{role:'real'});
/* Bài 15, 16: diện tích phần giới hạn bởi hai tiếp tuyến và cung nhỏ */
NCq('tl','tl9nc-15-tan',9,1,5,'VDC',[15,16],r=>{
  const R=r.pick([3,4,5,6,8,10]),t=r.chance(.5);/* t: OM = 2R (∠AOB = 120°); ngược lại OM = R√2 (∠AOB = 90°) */
  const ang=t?120:90,S=t?R*R*(Math.sqrt(3)-Math.PI/3):R*R*(1-Math.PI/4),MA=t?`${R}${rt(3)}`:`${R}`;
  return{kind:'tl',title:'Tiếp tuyến, độ dài cung và diện tích hình quạt',parts:[
    {pts:.5,html:`Cho đường tròn (${I('O')}; ${R} cm) và điểm ${I('M')} với ${I('OM')} = ${t?2*R:`${R}${rt(2)}`} cm. Kẻ hai tiếp tuyến ${I('MA')}, ${I('MB')} của đường tròn (${I('A')}, ${I('B')} là các tiếp điểm). Tính độ dài ${I('MA')} và số đo góc ${I('AOB')}.`},
    {pts:.5,html:`Tính diện tích phần mặt phẳng giới hạn bởi hai đoạn thẳng ${I('MA')}, ${I('MB')} và cung nhỏ ${I('AB')} (làm tròn đến hàng phần trăm của cm²).`}],
    sol:[ptxt([[`${I('OA')} ⊥ ${I('MA')} nên ${I('MA')} = ${rt(`${I('OM')}${sup(2)} ${MINUS} ${I('OA')}${sup(2)}`)} = ${MA} (cm).`,.25],[`cos ${ANG('AOM')} = ${fr('OA','OM')} = ${t?fr(1,2):fr(1,rt(2))} ⟹ ${ANG('AOM')} = ${ang/2}${DEG}; ${I('OM')} là phân giác góc ${I('AOB')} nên ${ANG('AOB')} = ${ang}${DEG}.`,.25]]),
      ptxt([[`Diện tích tứ giác ${I('OAMB')}: 2·${fr(1,2)}·${I('OA')}·${I('MA')} = ${t?`${R*R}${rt(3)}`:R*R} (cm²). Diện tích hình quạt ${I('OAB')} (cung nhỏ ${ang}${DEG}): ${fr(`π·${R}${sup(2)}·${ang}`,360)} = ${fr(`${R*R}π`,t?3:4)} (cm²).`,.25],[`Diện tích cần tìm: ${t?`${R*R}${rt(3)}`:R*R} ${MINUS} ${fr(`${R*R}π`,t?3:4)} ≈ ${fmt(ncR2(S))} (cm²).`,.25]])],
    chk:()=>S>0&&Math.abs((t?R*Math.sqrt(3):R)**2+R*R-(t?4*R*R:2*R*R))<1e-9};
},{role:'geo'});

/* ============================ LỚP 10 ============================ */
/* Bài 6: độ dài đường phân giác (chia diện tích) */
NCq('tln','t10nc-6-bis',10,1,3,'VDC',[6],r=>{
  for(;;){const b=r.int(3,9),c=r.int(3,9),A=r.pick([60,90,120]);if(b===c)continue;
    const AD=2*b*c*Math.cos(A/2*RAD10)/(b+c),ans=ncR2(AD);
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c}, ${I('AC')} = ${b} và ${ANG('BAC')} = ${A}${DEG}. Đường phân giác trong của góc ${I('A')} cắt cạnh ${I('BC')} tại ${I('D')}. Tính độ dài ${I('AD')} (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`${I('S')}${sub('ABC')} = ${I('S')}${sub('ABD')} + ${I('S')}${sub('ACD')} ⟺ ${fr(1,2)}·${c}·${b}·sin ${A}${DEG} = ${fr(1,2)}·${c}·${I('AD')}·sin ${A/2}${DEG} + ${fr(1,2)}·${b}·${I('AD')}·sin ${A/2}${DEG}. Suy ra ${I('AD')} = ${fr(`${b*c}·sin ${A}${DEG}`,`${b+c}·sin ${A/2}${DEG}`)} = ${fr(`${2*b*c}·cos ${A/2}${DEG}`,b+c)} ≈ ${fmt(ans)}.`,
      chk:()=>{const S=.5*b*c*Math.sin(A*RAD10);return Math.abs(.5*(b+c)*AD*Math.sin(A/2*RAD10)-S)<1e-9}}}
});
/* Bài 6: khoảng cách giữa hai điểm không đến được (hai lần định lí sin, một lần định lí côsin) */
NCq('tln','t10nc-6-cd',10,1,3,'VDC',[6],r=>{
  for(;;){const d=r.int(4,12)*10,a1=r.int(50,80),b1=r.int(30,60),a2=r.int(25,45),b2=r.int(60,95);
    if(a1+b1>=150||a2+b2>=150||a1-a2<15)continue;
    const AC=d*Math.sin(b1*RAD10)/Math.sin((a1+b1)*RAD10),AD=d*Math.sin(b2*RAD10)/Math.sin((a2+b2)*RAD10),CD=Math.sqrt(AC*AC+AD*AD-2*AC*AD*Math.cos((a1-a2)*RAD10)),ans=ncR1(CD);
    if(CD<10)continue;
    return{kind:'tln',stem:`Hai điểm ${I('C')}, ${I('D')} ở bờ bên kia một con sông. Ở bờ bên này, người ta chọn hai điểm ${I('A')}, ${I('B')} với ${I('AB')} = ${d} m và đo được ${ANG('CAB')} = ${a1}${DEG}, ${ANG('CBA')} = ${b1}${DEG}, ${ANG('DAB')} = ${a2}${DEG}, ${ANG('DBA')} = ${b2}${DEG} (hai điểm ${I('C')}, ${I('D')} cùng phía đối với đường thẳng ${I('AB')}). Tính khoảng cách ${I('CD')} (đơn vị: mét, làm tròn kết quả đến hàng phần mười).`,ans,unit:'m',
      sol:`Tam giác ${I('ABC')}: ${ANG('ACB')} = ${180-a1-b1}${DEG}, ${I('AC')} = ${fr(`${d}·sin ${b1}${DEG}`,`sin ${180-a1-b1}${DEG}`)} ≈ ${fmt(ncR2(AC))} (m). Tam giác ${I('ABD')}: ${ANG('ADB')} = ${180-a2-b2}${DEG}, ${I('AD')} = ${fr(`${d}·sin ${b2}${DEG}`,`sin ${180-a2-b2}${DEG}`)} ≈ ${fmt(ncR2(AD))} (m). Tam giác ${I('ACD')}: ${ANG('CAD')} = ${a1}${DEG} ${MINUS} ${a2}${DEG} = ${a1-a2}${DEG}, ${I('CD')}${sup(2)} = ${I('AC')}${sup(2)} + ${I('AD')}${sup(2)} ${MINUS} 2·${I('AC')}·${I('AD')}·cos ${a1-a2}${DEG} ⟹ ${I('CD')} ≈ ${fmt(ans)} (m).`,
      chk:()=>CD>0&&Number.isFinite(CD)}}
});
/* Bài 17: bất phương trình nghiệm đúng với mọi x, có trường hợp hệ số a = 0 */
NCq('tln','t10nc-17-all',10,2,6,'VDC',[17],r=>{
  for(;;){const p=r.nz(-4,4),s=r.int(-6,8),N=r.pick([10,15,20]);
    const ok=m=>{if(m===p)return 2*m-s>0;const a=m-p;return a>0&&a*a-a*(2*m-s)<0};
    const ms=[];for(let m=-N;m<=N;m++)if(ok(m))ms.push(m);
    const lo=Math.max(p,s-p);if(ms.length<3||lo>=N-1)continue;
    const mp=`(${I('m')} ${p<0?'+':MINUS} ${Math.abs(p)})`,c2=`2${I('m')} ${s<0?'+':MINUS} ${Math.abs(s)}`.replace(/ [−+] 0$/,''),pOK=2*p-s>0;
    return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('m')} thuộc đoạn [${MINUS}${N}; ${N}] để bất phương trình ${mp}${I('x')}${sup(2)} ${MINUS} 2${mp}${I('x')} + ${c2} > 0 nghiệm đúng với mọi ${I('x')} ∈ ℝ?`,ans:ms.length,unit:'',
      sol:`• ${I('m')} = ${sg(p)}: bất phương trình thành ${sg(2*p-s)} > 0, ${pOK?`đúng với mọi ${I('x')}; nhận ${I('m')} = ${sg(p)}`:`vô nghiệm; loại ${I('m')} = ${sg(p)}`}. • ${I('m')} ≠ ${sg(p)}: cần hệ số ${I('m')} ${p<0?'+':MINUS} ${Math.abs(p)} > 0 và Δ′ = ${mp}${sup(2)} ${MINUS} ${mp}(${c2}) = ${mp}(${sg(s-p)} ${MINUS} ${I('m')}) < 0, tức ${I('m')} > ${sg(p)} và ${I('m')} > ${sg(s-p)}, hay ${I('m')} > ${sg(lo)}. Các số nguyên ${I('m')} thoả mãn trong [${MINUS}${N}; ${N}]: ${pOK?`${I('m')} = ${sg(p)} và `:''}${I('m')} = ${sg(lo+1)}, …, ${N}; có ${ms.length} số.`,
      chk:()=>ms.length===(pOK?1:0)+(N-lo)}}
});
/* Bài 19, 20: điểm trên trục hoành làm tổng khoảng cách nhỏ nhất (lấy đối xứng) */
NCq('tln','t10nc-19-ref',10,2,7,'VDC',[19,20],r=>{
  for(;;){const a1=r.nz(-6,4),a2=r.int(1,6),b2=r.int(1,6),b1=a1+r.int(2,10);const num=(b1-a1)*a2,den=a2+b2;if(num%den)continue;
    const xm=a1+num/den,mn=Math.sqrt((b1-a1)**2+(a2+b2)**2),askMin=r.chance(.35);
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho hai điểm ${I('A')}(${sg(a1)}; ${a2}) và ${I('B')}(${sg(b1)}; ${b2}). Điểm ${I('M')} thuộc trục hoành sao cho ${I('MA')} + ${I('MB')} nhỏ nhất. ${askMin?`Tính giá trị nhỏ nhất của ${I('MA')} + ${I('MB')} (làm tròn kết quả đến hàng phần trăm).`:`Tìm hoành độ của điểm ${I('M')}.`}`,ans:askMin?ncR2(mn):xm,unit:'',
      sol:`${I('A')}, ${I('B')} cùng phía với trục hoành. Gọi ${I('A′')}(${sg(a1)}; ${MINUS}${a2}) đối xứng với ${I('A')} qua ${I('Ox')}; ${I('MA')} + ${I('MB')} = ${I('MA′')} + ${I('MB')} ≥ ${I('A′B')}, dấu "=" khi ${I('M')} là giao điểm của ${I('A′B')} với ${I('Ox')}. ${vc(I('A′B'))} = (${b1-a1}; ${a2+b2}); ${I('M')}(${I('x')}; 0) thuộc ${I('A′B')} ⟺ ${fr(`${I('x')} ${a1<0?'+':MINUS} ${Math.abs(a1)}`,b1-a1)} = ${fr(a2,a2+b2)} ⟺ ${I('x')} = ${sg(xm)}. ${askMin?`Giá trị nhỏ nhất: ${I('A′B')} = ${rt((b1-a1)**2+(a2+b2)**2)} ≈ ${fmt(ncR2(mn))}.`:''}`,
      chk:()=>{const f=x=>Math.hypot(x-a1,a2)+Math.hypot(x-b1,b2);return f(xm)<=f(xm+0.01)&&f(xm)<=f(xm-0.01)&&Math.abs(f(xm)-mn)<1e-9}}}
});
/* Bài 13, 14: gộp hai mẫu số liệu – số trung bình và phương sai chung */
NCq('tl','tl10nc-14-pool',10,1,5,'VDC',[13,14],r=>{
  for(;;){const n1=r.int(30,45),n2=r.int(30,45),x1=r.int(60,85)/10,x2=r.int(60,85)/10,v1=r.int(8,30)/10,v2=r.int(8,30)/10;if(Math.abs(x1-x2)<0.5)continue;
    const N=n1+n2,m=(n1*x1+n2*x2)/N,Sq=n1*(v1+x1*x1)+n2*(v2+x2*x2),v=Sq/N-m*m;
    return{kind:'tl',title:'Số trung bình và phương sai của hai nhóm gộp lại',parts:[
      {pts:.5,html:`Lớp 10A có ${n1} học sinh, điểm trung bình môn Toán là ${fmt(x1)} và phương sai là ${fmt(v1)}. Lớp 10B có ${n2} học sinh, điểm trung bình môn Toán là ${fmt(x2)} và phương sai là ${fmt(v2)}. Tính điểm trung bình môn Toán của học sinh cả hai lớp (làm tròn đến hàng phần trăm).`},
      {pts:.5,html:`Tính phương sai và độ lệch chuẩn điểm môn Toán của học sinh cả hai lớp (làm tròn đến hàng phần trăm).`}],
      sol:[ptxt([[`Tổng điểm lớp 10A: ${n1}·${fmt(x1)} = ${fmt(n1*x1)}; lớp 10B: ${n2}·${fmt(x2)} = ${fmt(n2*x2)}.`,.25],[`Điểm trung bình cả hai lớp: ${fr(`${fmt(n1*x1)} + ${fmt(n2*x2)}`,N)} ≈ ${fmt(ncR2(m))}.`,.25]]),
        ptxt([[`Từ ${I('s')}${sup(2)} = ${fr(`${I('x')}${sub(1)}${sup(2)} + … + ${I('x')}${sub('n')}${sup(2)}`,I('n'))} ${MINUS} ${I('x̄')}${sup(2)}, tổng bình phương các điểm: lớp 10A là ${n1}(${fmt(v1)} + ${fmt(x1)}${sup(2)}) = ${fmt(ncR2(n1*(v1+x1*x1)))}; lớp 10B là ${n2}(${fmt(v2)} + ${fmt(x2)}${sup(2)}) = ${fmt(ncR2(n2*(v2+x2*x2)))}.`,.25],[`Phương sai chung: ${I('s')}${sup(2)} = ${fr(fmt(ncR2(Sq)),N)} ${MINUS} (${fr(fmt(ncR2(n1*x1+n2*x2)),N)})${sup(2)} ≈ ${fmt(ncR2(v))}; độ lệch chuẩn ${I('s')} ≈ ${fmt(ncR2(Math.sqrt(v)))}.`,.25]])],
      chk:()=>v>Math.min(v1,v2)-1e-9}}
},{role:'c'});
/* Bài 26, 27: xác suất chọn nhóm có điều kiện, phải chia trường hợp hoặc dùng biến cố đối */
NCq('tl','tl10nc-27-team',10,2,9,'VDC',[26,27],r=>{
  for(;;){const b=r.int(5,9),g=r.int(4,8),k=4,n=b+g,T=ncC(n,k);
    const pA=T-ncC(b,k)-ncC(g,k),pB=ncC(g,3)*ncC(b,1)+ncC(g,4);if(pB<=0)continue;
    return{kind:'tl',title:'Xác suất khi chọn nhóm',parts:[
      {pts:.5,html:`Một tổ có ${b} học sinh nam và ${g} học sinh nữ. Chọn ngẫu nhiên ${k} học sinh để tham gia đội văn nghệ. Tính xác suất để ${k} học sinh được chọn có cả nam và nữ.`},
      {pts:.5,html:`Tính xác suất để trong ${k} học sinh được chọn, số học sinh nữ nhiều hơn số học sinh nam.`}],
      sol:[ptxt([[`${I('n')}(Ω) = ${CH(n,k)} = ${T}. Biến cố đối: ${k} học sinh cùng giới, có ${CH(b,k)} + ${CH(g,k)} = ${ncC(b,k)+ncC(g,k)} cách.`,.25],[`Xác suất cần tìm: 1 ${MINUS} ${fr(ncC(b,k)+ncC(g,k),T)} = ${ncQ(pA,T)}.`,.25]]),
        ptxt([[`Nữ nhiều hơn nam: 3 nữ và 1 nam (${CH(g,3)}·${CH(b,1)} = ${ncC(g,3)*b} cách) hoặc 4 nữ (${CH(g,4)} = ${ncC(g,4)} cách).`,.25],[`Xác suất: ${fr(pB,T)} = ${ncQ(pB,T)}.`,.25]])],
      chk:()=>{let a=0,c=0;for(let x=0;x<=k;x++){const w=ncC(g,x)*ncC(b,k-x);if(x>0&&x<k)a+=w;if(x>k-x)c+=w}return a===pA&&c===pB}}}
},{role:'c'});

/* ============================ LỚP 11 ============================ */
/* Bài 6, 7: so sánh hai phương án tăng lương (cấp số cộng và cấp số nhân) */
NCq('tln','t11nc-7-salary',11,1,2,'VDC',[6,7],r=>{
  for(;;){const L=r.pick([100,120,150,180,200]),d=r.pick([6,8,10,12,15]),p=r.pick([4,5,6,7,8]);
    let n=0,gap=0;for(let k=2;k<=40;k++){const A=L+(k-1)*d,B=L*(1+p/100)**(k-1);if(B>A){n=k;gap=(B-A)/A;break}}
    if(n<6||n>25||gap<0.003)continue;
    return{kind:'tln',stem:`Một công ty đưa ra hai phương án trả lương cho kĩ sư. Phương án 1: năm thứ nhất lương ${L} triệu đồng, mỗi năm sau tăng thêm ${d} triệu đồng so với năm trước. Phương án 2: năm thứ nhất lương ${L} triệu đồng, mỗi năm sau tăng thêm ${p}% so với năm trước. Hỏi kể từ năm thứ mấy thì lương năm theo phương án 2 bắt đầu cao hơn phương án 1?`,ans:n,unit:'',
      sol:`Lương năm thứ ${I('n')}: phương án 1 là cấp số cộng ${I('u')}${sub('n')} = ${L} + (${I('n')} ${MINUS} 1)·${d}; phương án 2 là cấp số nhân ${I('v')}${sub('n')} = ${L}·${fmt(1+p/100)}${sup(`${I('n')} ${MINUS} 1`)}. Thử lần lượt: ${I('n')} = ${n-1}: ${I('u')} = ${L+(n-2)*d}, ${I('v')} ≈ ${fmt(ncR2(L*(1+p/100)**(n-2)))} (chưa cao hơn); ${I('n')} = ${n}: ${I('u')} = ${L+(n-1)*d}, ${I('v')} ≈ ${fmt(ncR2(L*(1+p/100)**(n-1)))} (cao hơn). Vì ${I('v')}${sub('n')} ${MINUS} ${I('u')}${sub('n')} tăng dần từ đó trở đi nên từ năm thứ ${n}.`,
      chk:()=>L*(1+p/100)**(n-1)>L+(n-1)*d&&L*(1+p/100)**(n-2)<=L+(n-2)*d}}
});
/* Bài 6, 7: ba số lập cấp số cộng, thêm vào thì được cấp số nhân */
NCq('tln','t11nc-7-three',11,1,2,'VDC',[6,7],r=>{
  for(;;){const u=r.int(2,8),k=r.int(2,4),G=[u,u*k,u*k*k],b=r.int(Math.ceil(G[0]/1)+1,G[1]),d=r.int(1,b-1);
    const C=[b-d,b,b+d],add=G.map((g,i)=>g-C[i]);if(add.some(x=>x<1||x>30)||C[0]<=0)continue;
    const [p,q,s]=add,oth=-(s-p)-d;/* nghiệm còn lại của d² + (s − p)d − [(b+p)(b+s) − (b+q)²] = 0 */
    if(oth>0||s===p)continue;
    return{kind:'tln',stem:`Ba số dương có tổng bằng ${3*b} lập thành một cấp số cộng tăng. Nếu thêm lần lượt ${p}, ${q}, ${s} vào ba số đó thì được ba số lập thành một cấp số nhân. Tìm số lớn nhất trong ba số ban đầu.`,ans:b+d,unit:'',
      sol:`Gọi ba số là ${I('b')} ${MINUS} ${I('d')}, ${I('b')}, ${I('b')} + ${I('d')} (${I('d')} > 0). Tổng bằng ${3*b} nên ${I('b')} = ${b}. Ba số ${b+p} ${MINUS} ${I('d')}, ${b+q}, ${b+s} + ${I('d')} lập cấp số nhân: (${b+p} ${MINUS} ${I('d')})(${b+s} + ${I('d')}) = ${b+q}${sup(2)} ⟺ ${I('d')}${sup(2)} ${s-p<0?MINUS:'+'} ${Math.abs(s-p)}${I('d')} ${MINUS} ${(b+p)*(b+s)-(b+q)**2} = 0 ⟺ ${I('d')} = ${d} hoặc ${I('d')} = ${sg(oth)} (loại). Ba số là ${C.join('; ')}; số lớn nhất là ${b+d}.`,
      chk:()=>(b+p-d)*(b+s+d)===(b+q)**2&&d*d+(s-p)*d-((b+p)*(b+s)-(b+q)**2)===0}}
});
/* Bài 18, 20, 21 (kết hợp cấp số nhân): gửi tiết kiệm đều đặn hằng tháng */
NCq('tln','t11nc-6-save',11,2,6,'VDC',[18,21],r=>{
  for(;;){const a=r.pick([2,3,4,5,6]),rp=r.pick([0.5,0.6,0.7,0.8]),X=r.pick([50,60,80,100,120,150]),q=1+rp/100;
    const T=n=>a*q*(q**n-1)/(q-1);let n=1;while(T(n)<X)n++;if(n<8||n>60||T(n)-X<0.05||X-T(n-1)<0.05)continue;
    return{kind:'tln',stem:`Đầu mỗi tháng, chị Lan gửi vào ngân hàng ${a} triệu đồng theo thể thức lãi kép với lãi suất ${fmt(rp)}%/tháng (tiền lãi mỗi tháng được nhập vào gốc, không rút tiền). Hỏi sau ít nhất bao nhiêu tháng thì tổng số tiền chị Lan có trong tài khoản (cả gốc và lãi) đạt từ ${X} triệu đồng trở lên?`,ans:n,unit:'tháng',
      sol:`Đặt ${I('q')} = ${fmt(q)}. Sau ${I('n')} tháng, khoản gửi ở tháng thứ ${I('k')} trở thành ${a}${I('q')}${sup(`${I('n')} ${MINUS} ${I('k')} + 1`)}, nên tổng là ${I('T')}${sub('n')} = ${a}(${I('q')} + ${I('q')}${sup(2)} + … + ${I('q')}${sup(I('n'))}) = ${fr(`${a}${I('q')}(${I('q')}${sup(I('n'))} ${MINUS} 1)`,`${I('q')} ${MINUS} 1`)}. ${I('T')}${sub('n')} ≥ ${X} ⟺ ${I('q')}${sup(I('n'))} ≥ 1 + ${fr(`${X}·${fmt(rp/100)}`,`${a}·${fmt(q)}`)} ⟺ ${I('n')} ≥ log${sub(fmt(q))}(1 + ${fr(`${X}·${fmt(rp/100)}`,`${a}·${fmt(q)}`)}) ≈ ${fmt(ncR2(Math.log(1+X*(q-1)/(a*q))/Math.log(q)))}. Vậy ít nhất ${n} tháng.`,
      chk:()=>T(n)>=X&&T(n-1)<X}}
});
/* Bài 19, 20: mức cường độ âm L = 10 log(I/I₀), cộng nhiều nguồn âm giống nhau */
NCq('tln','t11nc-6-sound',11,2,6,'VDC',[19,20],r=>{
  for(;;){const L1=r.int(55,80),dL=r.int(7,16),L2=L1+dL,need=10**(dL/10),n=Math.ceil(need-1e-9);if(n-need<0.05||n>40)continue;
    return{kind:'tln',stem:`Mức cường độ âm được tính theo công thức ${I('L')} = 10 log ${fr(I('I'),`${I('I')}${sub(0)}`)} (dB), trong đó ${I('I')} là cường độ âm và ${I('I')}${sub(0)} là cường độ âm chuẩn. Tại một điểm, một chiếc loa tạo ra mức cường độ âm ${L1} dB. Khi đặt nhiều chiếc loa giống hệt nhau tại cùng vị trí thì cường độ âm tại điểm đó bằng tổng cường độ âm do từng loa tạo ra. Cần ít nhất bao nhiêu chiếc loa để mức cường độ âm tại điểm đó đạt ít nhất ${L2} dB?`,ans:n,unit:'',
      sol:`Một loa: ${I('I')} = ${I('I')}${sub(0)}·10${sup(L1/10)}. ${I('n')} loa: cường độ ${I('n')}${I('I')}, mức cường độ âm ${I('L')} = 10 log ${fr(`${I('n')}${I('I')}`,`${I('I')}${sub(0)}`)} = ${L1} + 10 log ${I('n')}. Cần ${L1} + 10 log ${I('n')} ≥ ${L2} ⟺ log ${I('n')} ≥ ${fmt(dL/10)} ⟺ ${I('n')} ≥ 10${sup(fmt(dL/10))} ≈ ${fmt(ncR2(need))}. Vậy cần ít nhất ${n} chiếc loa.`,
      chk:()=>L1+10*Math.log10(n)>=L2&&L1+10*Math.log10(n-1)<L2}}
});
/* Bài 23, 25: hai mặt phẳng vuông góc, góc nhị diện */
NCq('tl','tl11nc-25-dihed',11,2,7,'VDC',[23,25],r=>{
  const [kH,ang,tanH]=r.pick([[`${fr(`${I('a')}${rt(6)}`,2)}`,60,rt(3)],[`${fr(`${I('a')}${rt(2)}`,2)}`,45,'1'],[`${fr(`${I('a')}${rt(6)}`,6)}`,30,fr(rt(3),3)]]);
  return{kind:'tl',title:'Hai mặt phẳng vuông góc, góc nhị diện',parts:[
    {pts:.5,html:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông cạnh ${I('a')}, tâm ${I('O')}; ${I('SA')} vuông góc với mặt phẳng (${I('ABCD')}) và ${I('SA')} = ${kH}. Chứng minh ${I('BD')} ⊥ (${I('SAC')}) và (${I('SBD')}) ⊥ (${I('SAC')}).`},
    {pts:.5,html:`Tính số đo của góc nhị diện [${I('S')}, ${I('BD')}, ${I('A')}].`}],
    sol:[ptxt([[`${I('BD')} ⊥ ${I('AC')} (hai đường chéo hình vuông) và ${I('BD')} ⊥ ${I('SA')} (vì ${I('SA')} ⊥ (${I('ABCD')})), mà ${I('AC')}, ${I('SA')} cắt nhau trong (${I('SAC')}) nên ${I('BD')} ⊥ (${I('SAC')}).`,.25],[`(${I('SBD')}) chứa ${I('BD')} ⊥ (${I('SAC')}) nên (${I('SBD')}) ⊥ (${I('SAC')}).`,.25]]),
      ptxt([[`${I('AO')} ⊥ ${I('BD')}, ${I('SO')} ⊥ ${I('BD')} (vì ${I('BD')} ⊥ (${I('SAO')})) nên ${ANG('SOA')} là góc phẳng nhị diện của góc nhị diện [${I('S')}, ${I('BD')}, ${I('A')}].`,.25],[`${I('AO')} = ${fr(`${I('a')}${rt(2)}`,2)}; tan ${ANG('SOA')} = ${fr('SA','AO')} = ${tanH} ⟹ ${ANG('SOA')} = ${ang}${DEG}.`,.25]])],
    chk:()=>{const sa={60:Math.sqrt(6)/2,45:Math.sqrt(2)/2,30:Math.sqrt(6)/6}[ang];return Math.abs(Math.atan(sa/(Math.SQRT2/2))/RAD10-ang)<1e-9}};
},{role:'c'});

/* ============================ LỚP 12 ============================ */
/* Bài 5: cắt dây làm hình vuông và tam giác đều, tổng diện tích nhỏ nhất */
NCq('tln','t12nc-5-wire',12,1,1,'VDC',[5],r=>{
  const L=r.pick([40,60,80,100,120]),x=4*Math.sqrt(3)*L/(9+4*Math.sqrt(3)),ans=ncR1(x);
  return{kind:'tln',stem:`Một sợi dây dài ${L} cm được cắt thành hai đoạn. Đoạn thứ nhất uốn thành một hình vuông, đoạn thứ hai uốn thành một tam giác đều. Độ dài đoạn thứ nhất bằng bao nhiêu xentimét để tổng diện tích của hình vuông và tam giác đều là nhỏ nhất? (Làm tròn kết quả đến hàng phần mười.)`,ans,unit:'cm',
    sol:`Gọi ${I('x')} (cm) là độ dài đoạn thứ nhất, 0 < ${I('x')} < ${L}. Tổng diện tích ${I('S')}(${I('x')}) = ${fr(`${I('x')}${sup(2)}`,16)} + ${fr(rt(3),4)}·(${fr(`${L} ${MINUS} ${I('x')}`,3)})${sup(2)}. ${I('S′')}(${I('x')}) = ${fr(I('x'),8)} ${MINUS} ${fr(`${rt(3)}(${L} ${MINUS} ${I('x')})`,18)} = 0 ⟺ ${I('x')} = ${fr(`${4*L}${rt(3)}`,`9 + 4${rt(3)}`)} ≈ ${fmt(ans)}. ${I('S′')} đổi dấu từ âm sang dương qua điểm này nên ${I('S')} nhỏ nhất tại ${I('x')} ≈ ${fmt(ans)} cm.`,
    chk:()=>{const S=t=>t*t/16+Math.sqrt(3)/4*((L-t)/3)**2;return S(x)<=S(x+0.05)&&S(x)<=S(x-0.05)}};
});
/* Bài 13: cổng parabol – diện tích bằng tích phân, tính chi phí */
NCq('tln','t12nc-13-gate',12,2,4,'VDC',[13],r=>{
  for(;;){const W=r.pick([4,5,6,8]),H=r.pick([3,4,5,6]),w=r.pick([1.6,2,2.4,3]),h=r.pick([1.8,2,2.2,2.5]),c1=r.pick([800,1000,1200,1500]),c2=r.pick([200,300,400,500]);
    if(w>=W||h>=H*(1-w*w/(W*W))-0.1)continue;const Sg=2*W*H/3,Sd=w*h,cost=(c1*Sd+c2*(Sg-Sd))/1000,ans=ncR2(cost);if(ans>=100)continue;
    return{kind:'tln',stem:`Một cổng có dạng hình parabol, khoảng cách giữa hai chân cổng là ${W} m, chiều cao của cổng là ${H} m. Ở chính giữa cổng là một cửa hình chữ nhật rộng ${fmt(w)} m, cao ${fmt(h)} m (cạnh dưới nằm trên mặt đất), làm bằng kính với giá ${c1} nghìn đồng/m². Phần còn lại của cổng được trang trí với giá ${c2} nghìn đồng/m². Tính tổng chi phí làm cửa kính và trang trí (đơn vị: triệu đồng, làm tròn kết quả đến hàng phần trăm).`,ans,unit:'triệu đồng',
      sol:`Chọn hệ trục với ${I('Ox')} là mặt đất, ${I('Oy')} là trục đối xứng của cổng: parabol ${I('y')} = ${H} ${MINUS} ${fr(4*H,W*W)}${I('x')}${sup(2)}. Diện tích cổng ${I('S')} = ${ig(`${MINUS}${fmt(W/2)}`,fmt(W/2),`(${H} ${MINUS} ${fr(4*H,W*W)}${I('x')}${sup(2)})d${I('x')}`)} = ${fr(`2·${W}·${H}`,3)} = ${fmt(ncR2(Sg))} (m²). Cửa kính: ${fmt(w)}·${fmt(h)} = ${fmt(ncR2(Sd))} (m²); phần trang trí: ${fmt(ncR2(Sg-Sd))} m². Chi phí: ${c1}·${fmt(ncR2(Sd))} + ${c2}·${fmt(ncR2(Sg-Sd))} ≈ ${fmt(Math.round(cost*1000))} (nghìn đồng) ≈ ${fmt(ans)} triệu đồng.`,
      chk:()=>{let s=0;const n=2000,dx=W/n;for(let i=0;i<n;i++){const x=-W/2+(i+.5)*dx;s+=(H-4*H/(W*W)*x*x)*dx}return Math.abs(s-Sg)<1e-3}}}
});
/* Bài 11, 12: biết tốc độ thay đổi nhiệt độ, tìm nhiệt độ cao nhất trong ngày (nguyên hàm + xét dấu) */
NCq('tln','t12nc-12-temp',12,2,4,'VDC',[11,12],r=>{
  for(;;){const p=r.int(2,5),q=r.int(3*p+1,18),k=r.pick([0.02,0.025,0.03,0.04,0.05]),T0=r.int(18,26);
    const F=t=>k*(-(t**3)/3+(p+q)*t*t/2-p*q*t),Tq=T0+F(q),Tmax=Math.max(T0,Tq,T0+F(24)),ans=ncR1(Tmax);if(Tq-T0<1||Tq>45||Tmax!==Tq)continue;
    return{kind:'tln',stem:`Nhiệt độ ${I('T')} (°C) ở một địa phương trong một ngày thay đổi với tốc độ ${I('T′')}(${I('t')}) = ${fmt(k)}(${I('t')} ${MINUS} ${p})(${q} ${MINUS} ${I('t')}) (°C/giờ), trong đó ${I('t')} là thời gian tính bằng giờ kể từ 0 giờ, 0 ≤ ${I('t')} ≤ 24. Lúc 0 giờ nhiệt độ là ${T0} °C. Tính nhiệt độ cao nhất trong ngày (làm tròn kết quả đến hàng phần mười).`,ans,unit:'°C',
      sol:`${I('T′')}(${I('t')}) < 0 trên (0; ${p}), > 0 trên (${p}; ${q}), < 0 trên (${q}; 24) nên nhiệt độ lớn nhất là ${I('T')}(0) hoặc ${I('T')}(${q}). ${I('T')}(${I('t')}) = ${T0} + ${fmt(k)}(${MINUS}${fr(`${I('t')}${sup(3)}`,3)} + ${fr(p+q,2)}${I('t')}${sup(2)} ${MINUS} ${p*q}${I('t')}). ${I('T')}(${q}) = ${T0} + ${fmt(k)}·${fr(`${q}${sup(2)}(${q} ${MINUS} 3·${p})`,6)} ≈ ${fmt(ans)} > ${T0}. Nhiệt độ cao nhất khoảng ${fmt(ans)} °C (lúc ${q} giờ).`,
      chk:()=>Math.abs(Tq-(T0+k*q*q*(q-3*p)/6))<1e-9}}
});
