/* ================================================================
   Câu vận dụng cao bổ sung cho đề mức Nâng cao, lớp 9 – 12 (12/2026)
   Góp ý của thầy cô: đề Nâng cao còn dễ. Các dạng dưới đây là bài nhiều bước, có bẫy điều kiện
   hoặc kết hợp hai mảng kiến thức, vẫn trong phạm vi SGK Kết nối tri thức của từng lớp.
   Ghép sau core09p.js (dùng x12, eqQ, CH, ANG, DEG, RAD10…).
   ================================================================ */
const NCq=(kind,id,g,hk,ch,lv,les,gen,x)=>reg(kind,id,ch,lv,gen,Object.assign({g,hk,les},x||{}));
/* kπ/d rút gọn: 9π/3 → 3π, 4π/4 → π, 18π/4 → 9π/2 */
const ncPi=(k,d)=>{const g=gcd(k,d),a=k/g,b=d/g,s=(a===1?'':a)+'π';return b===1?s:fr(s,b)};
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
      giai:[`Điều kiện có hai nghiệm: Δ′ = (m + ${p})² − (m² + ${q}) = ${2*p}m ${p*p-q<0?'−':'+'} ${Math.abs(p*p-q)} ≥ 0, tức là m ≥ ${ncQ(q-p*p,2*p)}.`,`Theo Viète: ${x12(1)} + ${x12(2)} = 2(m + ${p}), ${x12(1)}${x12(2)} = m² + ${q}.`,`${x12(1)}² + ${x12(2)}² = 4(m + ${p})² − 2(m² + ${q}) = 2m² + ${8*p}m${4*p*p===2*q?'':` ${4*p*p-2*q<0?'−':'+'} ${Math.abs(4*p*p-2*q)}`}.`,`Cho bằng ${T}, chuyển vế và chia cho 2: ${xquad(1,4*p,2*p*p-q-T/2,'m')} = 0, được m = ${sg(m1)} hoặc m = ${sg(m2)}.`,`Đối chiếu điều kiện: loại m = ${sg(m2)}, nhận m = ${sg(m1)}.`],chk:()=>D(m1)>=0&&D(m2)<0&&2*m2*m2+8*p*m2+4*p*p-2*q===T}}
});
/* Bài 20: số giá trị nguyên của tham số để phương trình có hai nghiệm dương phân biệt */
NCq('tln','t9nc-20-pos',9,2,6,'VDC',[20],r=>{
  for(;;){const a=r.int(1,3),b=r.int(a,4),N=r.pick([10,15,20]);
    const ok=m=>{const D=2*a*m+a*a+b*b;return D>0&&m+a>0&&m*m-b*b>0};
    const ms=[];for(let m=-N;m<=N;m++)if(ok(m))ms.push(m);if(!ms.length)continue;
    return{kind:'tln',stem:`Cho phương trình ${I('x')}${sup(2)} ${MINUS} 2(${I('m')} + ${a})${I('x')} + ${I('m')}${sup(2)} ${MINUS} ${b*b} = 0 (${I('m')} là tham số). Có bao nhiêu số nguyên ${I('m')} thuộc đoạn [${MINUS}${N}; ${N}] để phương trình có hai nghiệm dương phân biệt?`,ans:ms.length,unit:'',
      sol:`Cần Δ′ > 0, ${I('S')} > 0, ${I('P')} > 0. Δ′ = (${I('m')} + ${a})${sup(2)} ${MINUS} ${I('m')}${sup(2)} + ${b*b} = ${2*a}${I('m')} + ${a*a+b*b} > 0 ⟺ ${I('m')} > ${MINUS}${ncQ(a*a+b*b,2*a)}; ${I('S')} = 2(${I('m')} + ${a}) > 0 ⟺ ${I('m')} > ${MINUS}${a}; ${I('P')} = ${I('m')}${sup(2)} ${MINUS} ${b*b} > 0 ⟺ ${I('m')} > ${b} hoặc ${I('m')} < ${MINUS}${b}. Vì ${I('m')} > ${MINUS}${a} ≥ ${MINUS}${b} nên loại trường hợp ${I('m')} < ${MINUS}${b}; kết hợp lại: ${I('m')} > ${b}. Các số nguyên thoả mãn trong [${MINUS}${N}; ${N}]: từ ${ms[0]} đến ${ms[ms.length-1]}, có ${ms.length} số.`,
      giai:[`Phương trình có hai nghiệm dương phân biệt khi Δ′ > 0, tổng S > 0 và tích P > 0.`,`Δ′ = (m + ${a})² − (m² − ${b*b}) = ${2*a}m + ${a*a+b*b} > 0 khi m > −${ncQ(a*a+b*b,2*a)}.`,`S = 2(m + ${a}) > 0 khi m > −${a}. P = m² − ${b*b} > 0 khi m > ${b} hoặc m &lt; −${b}.`,`Vì m > −${a} nên không thể có m &lt; −${b}. Kết hợp lại: m > ${b}, khi đó Δ′ > 0 cũng đúng.`,`Các số nguyên m từ ${ms[0]} đến ${ms[ms.length-1]}: có ${ms.length} số.`],chk:()=>ms.every((m,i)=>i===0||m===ms[i-1]+1)&&ms[0]===b+1}}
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
        ptxt([[`Thành thùng xe ở ${I('x')} = ±${fmt(w/2)}; tại đó cổng có ${I('y')} = ${qh(a)}·${fmtAns(w*w/4)} ${soBang(-H*w*w/(W*W),3,4)}, tức cao hơn mặt đất ${H} ${MINUS} ${soBang(H*w*w/(W*W),3,4).slice(2)} ${soBang(hmax)} (m).`,.25],[`Vì ${fmt(h)} ${pass?'<':'>'} ${fmt(ncR2(hmax))} nên xe ${pass?'đi qua được':'không đi qua được'} cổng. Chiều cao tối đa của thùng xe là khoảng ${fmt(ncR2(hmax))} m.`,.25]])],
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
      ptxt([[`Diện tích tứ giác ${I('OAMB')}: 2·${fr(1,2)}·${I('OA')}·${I('MA')} = ${t?`${R*R}${rt(3)}`:R*R} (cm²). Diện tích hình quạt ${I('OAB')} (cung nhỏ ${ang}${DEG}): ${fr(`π·${R}${sup(2)}·${ang}`,360)} = ${ncPi(R*R,t?3:4)} (cm²).`,.25],[`Diện tích cần tìm: ${t?`${R*R}${rt(3)}`:R*R} ${MINUS} ${ncPi(R*R,t?3:4)} ≈ ${fmt(ncR2(S))} (cm²).`,.25]])],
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
      sol:`Đặt ${I('q')} = ${fmtAns(q)}. Sau ${I('n')} tháng, khoản gửi ở tháng thứ ${I('k')} trở thành ${a}${I('q')}${sup(`${I('n')} ${MINUS} ${I('k')} + 1`)}, nên tổng là ${I('T')}${sub('n')} = ${a}(${I('q')} + ${I('q')}${sup(2)} + … + ${I('q')}${sup(I('n'))}) = ${fr(`${a}${I('q')}(${I('q')}${sup(I('n'))} ${MINUS} 1)`,`${I('q')} ${MINUS} 1`)}. ${I('T')}${sub('n')} ≥ ${X} ⟺ ${I('q')}${sup(I('n'))} ≥ 1 + ${fr(`${X}·${fmtAns(rp/100)}`,`${a}·${fmtAns(q)}`)} ⟺ ${I('n')} ≥ log${sub(fmtAns(q))}(1 + ${fr(`${X}·${fmtAns(rp/100)}`,`${a}·${fmtAns(q)}`)}) ≈ ${fmt(ncR2(Math.log(1+X*(q-1)/(a*q))/Math.log(q)))}. Vậy ít nhất ${n} tháng.`,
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
      sol:`Chọn hệ trục với ${I('Ox')} là mặt đất, ${I('Oy')} là trục đối xứng của cổng: parabol ${I('y')} = ${H} ${MINUS} ${fr(4*H,W*W)}${I('x')}${sup(2)}. Diện tích cổng ${I('S')} = ${ig(`${MINUS}${fmt(W/2)}`,fmt(W/2),`(${H} ${MINUS} ${fr(4*H,W*W)}${I('x')}${sup(2)})d${I('x')}`)} = ${fr(`2·${W}·${H}`,3)} = ${soThuong(2*W*H,3)} (m²). Cửa kính: ${fmt(w)}·${fmt(h)} = ${fmt(ncR2(Sd))} (m²); phần trang trí: ${soThuong(2*W*H,3)} ${MINUS} ${fmt(ncR2(Sd))} ${soBang(Sg-Sd)} (m²). Chi phí: ${c1}·${fmt(ncR2(Sd))} + ${c2}·(${soThuong(2*W*H,3)} ${MINUS} ${fmt(ncR2(Sd))}) ${soBang(cost*1000,0)} (nghìn đồng) ${soBang(cost)} triệu đồng.`,
      chk:()=>{let s=0;const n=2000,dx=W/n;for(let i=0;i<n;i++){const x=-W/2+(i+.5)*dx;s+=(H-4*H/(W*W)*x*x)*dx}return Math.abs(s-Sg)<1e-3}}}
});
/* Bài 11, 12: biết tốc độ thay đổi nhiệt độ, tìm nhiệt độ cao nhất trong ngày (nguyên hàm + xét dấu) */
/* 12/2026: hệ số k = 0,025 trước đây hiện thành 0,03 (fmt làm tròn 2 chữ số) nên đáp số không khớp đề */
NCq('tln','t12nc-12-temp',12,2,4,'VDC',[11,12],r=>{
  for(;;){const p=r.int(2,5),q=r.int(3*p+1,18),k=r.pick([0.02,0.025,0.03,0.04,0.05]),T0=r.int(18,26);
    const F=t=>k*(-(t**3)/3+(p+q)*t*t/2-p*q*t),Tq=T0+F(q),Tmax=Math.max(T0,Tq,T0+F(24)),ans=ncR1(Tmax);if(Tq-T0<1||Tq>45||Tmax!==Tq)continue;
    return{kind:'tln',stem:`Nhiệt độ ${I('T')} (°C) ở một địa phương trong một ngày thay đổi với tốc độ ${I('T′')}(${I('t')}) = ${String(k).replace('.',',')}(${I('t')} ${MINUS} ${p})(${q} ${MINUS} ${I('t')}) (°C/giờ), trong đó ${I('t')} là thời gian tính bằng giờ kể từ 0 giờ, 0 ≤ ${I('t')} ≤ 24. Lúc 0 giờ nhiệt độ là ${T0} °C. Tính nhiệt độ cao nhất trong ngày (làm tròn kết quả đến hàng phần mười).`,ans,unit:'°C',
      sol:`${I('T′')}(${I('t')}) < 0 trên (0; ${p}), > 0 trên (${p}; ${q}), < 0 trên (${q}; 24) nên nhiệt độ lớn nhất là ${I('T')}(0) hoặc ${I('T')}(${q}). ${I('T')}(${I('t')}) = ${T0} + ${String(k).replace('.',',')}(${MINUS}${fr(`${I('t')}${sup(3)}`,3)} + ${fr(p+q,2)}${I('t')}${sup(2)} ${MINUS} ${p*q}${I('t')}). ${I('T')}(${q}) = ${T0} + ${String(k).replace('.',',')}·${fr(`${q}${sup(2)}(${q} ${MINUS} 3·${p})`,6)} ≈ ${fmt(ans)} > ${T0}. Nhiệt độ cao nhất khoảng ${fmt(ans)} °C (lúc ${q} giờ).`,
      chk:()=>Math.abs(Tq-(T0+k*q*q*(q-3*p)/6))<1e-9}}
});

/* ===== Đợt 2: câu tự luận thứ hai (vai trò b, a) lớp 10, 11 và đề Nâng cao lớp 6, 7, 8 ===== */
const ncL=(...a)=>a.reduce((x,y)=>x*y/gcd(x,y));
const ncA=(n,k)=>{let v=1;for(let i=0;i<k;i++)v*=n-i;return v};

/* Lớp 10, Bài 4: bài toán tối ưu (hệ bất phương trình bậc nhất hai ẩn) */
NCq('tl','tl10nc-4-lp',10,1,2,'VD',[4],r=>{
  for(;;){const a1=r.int(1,3),a2=r.int(1,4),b1=r.int(1,4),b2=r.int(1,3),x0=r.int(2,8),y0=r.int(2,8),p1=r.pick([2,3,4,5]),p2=r.pick([2,3,4,5,6]);
    const MA=a1*x0+a2*y0,MB=b1*x0+b2*y0;if(a1*b2===a2*b1)continue;
    const xA=MA/a1,xB=MB/b1,yA=MA/a2,yB=MB/b2;if(!((xA<xB&&yA>yB)||(xA>xB&&yA<yB)))continue;
    const X=Math.min(xA,xB),Y=Math.min(yA,yB),V=[[0,0],[X,0],[x0,y0],[0,Y]],F=v=>p1*v[0]+p2*v[1],vals=V.map(F),best=Math.max(...vals);
    if(F([x0,y0])!==best||vals.filter(v=>Math.abs(v-best)<1e-9).length>1||!isInt(X*2)||!isInt(Y*2))continue;
    const q=v=>fmt(v);
    return{kind:'tl',title:'Bài toán tối ưu',parts:[
      {pts:.5,html:`Một xưởng sản xuất hai loại sản phẩm I và II. Mỗi sản phẩm loại I cần ${a1} giờ trên máy A và ${b1} giờ trên máy B; mỗi sản phẩm loại II cần ${a2} giờ trên máy A và ${b2} giờ trên máy B. Mỗi ngày máy A làm việc không quá ${MA} giờ, máy B không quá ${MB} giờ. Gọi ${I('x')}, ${I('y')} lần lượt là số sản phẩm loại I, loại II sản xuất trong một ngày. Lập hệ bất phương trình mô tả các điều kiện của ${I('x')}, ${I('y')} và xác định các đỉnh của miền nghiệm.`},
      {pts:.5,html:`Mỗi sản phẩm loại I lãi ${p1} trăm nghìn đồng, mỗi sản phẩm loại II lãi ${p2} trăm nghìn đồng. Mỗi ngày xưởng nên sản xuất bao nhiêu sản phẩm mỗi loại để tiền lãi lớn nhất? Tính tiền lãi lớn nhất đó.`}],
      sol:[ptxt([[`Hệ: ${I('x')} ≥ 0, ${I('y')} ≥ 0, ${a1===1?'':a1}${I('x')} + ${a2===1?'':a2}${I('y')} ≤ ${MA}, ${b1===1?'':b1}${I('x')} + ${b2===1?'':b2}${I('y')} ≤ ${MB}.`,.25],[`Miền nghiệm là tứ giác có các đỉnh ${I('O')}(0; 0), (${q(X)}; 0), (${x0}; ${y0}) (giao của hai đường thẳng), (0; ${q(Y)}).`,.25]]),
        ptxt([[`${I('F')} = ${p1}${I('x')} + ${p2}${I('y')}; tại các đỉnh: ${V.map((v,i)=>`${I('F')}(${q(v[0])}; ${q(v[1])}) = ${q(vals[i])}`).join('; ')}.`,.25],[`${I('F')} lớn nhất bằng ${best} tại (${x0}; ${y0}): sản xuất ${x0} sản phẩm loại I và ${y0} sản phẩm loại II, lãi ${best} trăm nghìn đồng.`,.25]])],
      chk:()=>{let m=-1;for(let x=0;x<=X+1e-9;x++)for(let y=0;y<=Y+1e-9;y++)if(a1*x+a2*y<=MA&&b1*x+b2*y<=MB)m=Math.max(m,p1*x+p2*y);return m===best}}}
},{role:'b'});
/* Lớp 10, Bài 9: chứng minh ba điểm thẳng hàng bằng vectơ */
NCq('tl','tl10nc-9-col',10,1,4,'VDC',[8,9],r=>{
  const [p,q]=r.pick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5]]),t=Q(p,q),sK=Q(p,p+q),k=Q(p+q,2*q);
  const fq=a=>a[1]===1?String(a[0]):fr(a[0],a[1]),half=Q(q-p,2*q),th=Q(p,2*q),v=s=>vc(I(s));
  return{kind:'tl',title:'Vectơ: ba điểm thẳng hàng',parts:[
    {pts:.5,html:`Cho tam giác ${I('ABC')}. Điểm ${I('M')} thuộc cạnh ${I('BC')} sao cho ${v('BM')} = ${fq(t)}${v('BC')}; ${I('I')} là trung điểm của ${I('AM')}. Biểu thị vectơ ${v('AI')} theo hai vectơ ${v('AB')} và ${v('AC')}.`},
    {pts:.5,html:`Điểm ${I('K')} thuộc cạnh ${I('AC')} sao cho ${v('AK')} = ${fq(sK)}${v('AC')}. Chứng minh ba điểm ${I('B')}, ${I('I')}, ${I('K')} thẳng hàng và tính tỉ số ${fr('BI','BK')}.`}],
    sol:[ptxt([[`${v('AM')} = ${v('AB')} + ${v('BM')} = ${v('AB')} + ${fq(t)}(${v('AC')} ${MINUS} ${v('AB')}) = ${fq(Q(q-p,q))}${v('AB')} + ${fq(t)}${v('AC')}.`,.25],[`${v('AI')} = ${fr(1,2)}${v('AM')} = ${fq(half)}${v('AB')} + ${fq(th)}${v('AC')}.`,.25]]),
      ptxt([[`${v('BI')} = ${v('AI')} ${MINUS} ${v('AB')} = ${MINUS}${fq(Q(q+p,2*q))}${v('AB')} + ${fq(th)}${v('AC')}; ${v('BK')} = ${v('AK')} ${MINUS} ${v('AB')} = ${MINUS}${v('AB')} + ${fq(sK)}${v('AC')}.`,.25],[`Suy ra ${v('BI')} = ${fq(k)}${v('BK')}, nên ${I('B')}, ${I('I')}, ${I('K')} thẳng hàng và ${fr('BI','BK')} = ${fq(k)}.`,.25]])],
    chk:()=>{const kk=(p+q)/(2*q);return Math.abs(kk*1-(q+p)/(2*q))<1e-12&&Math.abs(kk*p/(p+q)-p/(2*q))<1e-12}};
},{role:'b'});
/* Lớp 10, Bài 21: đường thẳng cắt đường tròn theo dây cung cho trước */
NCq('tl','tl10nc-21-chord',10,2,7,'VDC',[21],r=>{
  const [R,L,h]=r.pick([[5,8,3],[5,6,4],[10,16,6],[10,12,8],[13,24,5],[13,10,12]]),a=r.int(-4,4),b=r.int(-4,4),c=a*a+b*b-R*R,[u,w]=r.pick([[3,4],[4,3],[3,-4],[4,-3]]);
  const s=u*a+w*b,m1=-s+5*h,m2=-s-5*h,lin=`${u}${I('x')} ${w<0?MINUS:'+'} ${Math.abs(w)}${I('y')} + ${I('m')} = 0`,cir=`${I('x')}${sup(2)} + ${I('y')}${sup(2)}${a?` ${a>0?MINUS:'+'} ${Math.abs(2*a)}${I('x')}`:''}${b?` ${b>0?MINUS:'+'} ${Math.abs(2*b)}${I('y')}`:''}${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''} = 0`;
  return{kind:'tl',title:'Đường thẳng và đường tròn',parts:[
    {pts:.5,html:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho đường tròn (${I('C')}): ${cir}. Tìm toạ độ tâm ${I('I')} và bán kính ${I('R')} của (${I('C')}).`},
    {pts:.5,html:`Tìm ${I('m')} để đường thẳng Δ: ${lin} cắt (${I('C')}) tại hai điểm ${I('A')}, ${I('B')} sao cho ${I('AB')} = ${L}.`}],
    sol:[ptxt([[`(${I('C')}) có dạng ${I('x')}${sup(2)} + ${I('y')}${sup(2)} ${MINUS} 2${I('a')}${I('x')} ${MINUS} 2${I('b')}${I('y')} + ${I('c')} = 0 với ${I('a')} = ${sg(a)}, ${I('b')} = ${sg(b)}, ${I('c')} = ${sg(c)}.`,.25],[`Tâm ${I('I')}(${sg(a)}; ${sg(b)}), ${I('R')} = ${rt(`${a*a+b*b} ${c<0?'+':MINUS} ${Math.abs(c)}`)} = ${R}.`,.25]]),
      ptxt([[`Gọi ${I('H')} là trung điểm ${I('AB')}: ${I('IH')} ⊥ ${I('AB')}, ${I('IH')} = ${rt(`${R}${sup(2)} ${MINUS} ${L/2}${sup(2)}`)} = ${h}. Cần ${I('d')}(${I('I')}, Δ) = ${fr(`|${s<0?MINUS:''}${Math.abs(s)} + ${I('m')}|`,5)} = ${h}.`,.25],[`|${I('m')} ${s<0?MINUS:'+'} ${Math.abs(s)}| = ${5*h} ⟺ ${I('m')} = ${sg(m1)} hoặc ${I('m')} = ${sg(m2)}.`,.25]])],
    chk:()=>[m1,m2].every(m=>Math.abs(Math.abs(u*a+w*b+m)/5-h)<1e-9)&&h*h+L*L/4===R*R};
},{role:'b'});
/* Lớp 10, Bài 23, 24: đếm số có điều kiện (chia trường hợp, bẫy chữ số 0) */
NCq('tl','tl10nc-24-digit',10,2,8,'VDC',[23,24],r=>{
  const k=r.int(5,9),E=Math.floor(k/2),even=ncA(k,3)+E*(k-1)*ncA(k-1,2),inc=ncC(k,4);
  const ds=[...Array(k+1).keys()].join(', ');
  return{kind:'tl',title:'Đếm số tự nhiên có điều kiện',parts:[
    {pts:.5,html:`Từ các chữ số ${ds} lập được bao nhiêu số tự nhiên chẵn có bốn chữ số đôi một khác nhau?`},
    {pts:.5,html:`Từ các chữ số trên lập được bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau mà các chữ số tăng dần từ trái sang phải?`}],
    sol:[ptxt([[`Chữ số hàng đơn vị là 0: ba chữ số còn lại xếp từ ${k} chữ số: ${AH(k,3)} = ${ncA(k,3)} số. Chữ số hàng đơn vị chẵn khác 0 (${E} cách): chữ số hàng nghìn có ${k-1} cách (khác 0 và khác chữ số hàng đơn vị), hai chữ số giữa ${AH(k-1,2)} = ${ncA(k-1,2)} cách.`,.25],[`Tổng: ${ncA(k,3)} + ${E}·${k-1}·${ncA(k-1,2)} = ${even} số.`,.25]]),
      ptxt([[`Các chữ số tăng dần nên chữ số 0 (nếu có) phải đứng đầu, không được; vậy chọn 4 chữ số từ ${k} chữ số 1, …, ${k}.`,.25],[`Mỗi cách chọn cho đúng một số (xếp tăng dần): ${CH(k,4)} = ${inc} số.`,.25]])],
    chk:()=>{let e=0,c=0;for(let n=1000;n<=9999;n++){const d=String(n).split('').map(Number);if(d.some(x=>x>k)||new Set(d).size<4)continue;if(d[3]%2===0)e++;if(d[0]<d[1]&&d[1]<d[2]&&d[2]<d[3])c++}return e===even&&c===inc}};
},{role:'a'});

/* Lớp 11, Bài 6: cấp số cộng – tìm n nhỏ nhất để tổng vượt ngưỡng */
NCq('tl','tl11nc-6-csc',11,1,2,'VD',[5,6],r=>{
  for(;;){const u1=r.int(-20,5),d=r.int(2,6),p=r.int(2,4),q=r.int(6,10),X=r.pick([300,400,500,600,800,1000]);
    const S=n=>n*u1+n*(n-1)*d/2;let n=1;while(S(n)<=X)n++;if(n>60)continue;
    const disc=(2*u1-d)**2+8*d*X,root=(-(2*u1-d)+Math.sqrt(disc))/(2*d);if(Math.abs(root-Math.round(root))<0.02)continue;
    return{kind:'tl',title:'Cấp số cộng',parts:[
      {pts:.5,html:`Cho cấp số cộng (${I('u')}${sub('n')}) có ${I('u')}${sub(p)} = ${sg(u1+(p-1)*d)} và ${I('u')}${sub(q)} = ${sg(u1+(q-1)*d)}. Tìm số hạng đầu ${I('u')}${sub(1)} và công sai ${I('d')}.`},
      {pts:.5,html:`Gọi ${I('S')}${sub('n')} là tổng ${I('n')} số hạng đầu của cấp số cộng. Tìm số tự nhiên ${I('n')} nhỏ nhất để ${I('S')}${sub('n')} > ${X}.`}],
      sol:[ptxt([[`${I('u')}${sub(q)} ${MINUS} ${I('u')}${sub(p)} = ${q-p}${I('d')} = ${(q-p)*d} ⟹ ${I('d')} = ${d}.`,.25],[`${I('u')}${sub(1)} = ${I('u')}${sub(p)} ${MINUS} ${p-1}${I('d')} = ${sg(u1)}.`,.25]]),
        ptxt([[`${I('S')}${sub('n')} = ${fr(I('n'),2)}[2·(${sg(u1)}) + (${I('n')} ${MINUS} 1)·${d}] > ${X} ⟺ ${d}${I('n')}${sup(2)} ${2*u1-d<0?MINUS:'+'} ${Math.abs(2*u1-d)}${I('n')} ${MINUS} ${2*X} > 0.`,.25],[`Nghiệm dương của tam thức ≈ ${fmt(ncR2(root))}, nên ${I('n')} > ${fmt(ncR2(root))}. Vậy ${I('n')} nhỏ nhất bằng ${n} (${I('S')}${sub(n-1)} = ${S(n-1)}, ${I('S')}${sub(n)} = ${S(n)}).`,.25]])],
      chk:()=>S(n)>X&&S(n-1)<=X&&Math.ceil(root+1e-9)===n}}
},{role:'b'});
/* Lớp 11, Bài 15, 16: giới hạn chứa tham số */
NCq('tl','tl11nc-16-lim',11,1,5,'VDC',[15,16],r=>{
  for(;;){const x0=r.nz(-3,3),L=r.nz(-6,6),a=L-2*x0,b=-x0*x0-a*x0;if(a===0)continue;
    const xm=`${I('x')} ${x0<0?'+':MINUS} ${Math.abs(x0)}`,poly=`${I('x')}${sup(2)} ${a<0?MINUS:'+'} ${Math.abs(a)===1?'':Math.abs(a)}${I('x')}`;
    return{kind:'tl',title:'Giới hạn chứa tham số',parts:[
      {pts:.5,html:`Tìm các số thực ${I('a')}, ${I('b')} sao cho lim${sub(`${I('x')}→${sg(x0)}`)} ${fr(`${I('x')}${sup(2)} + ${I('a')}${I('x')} + ${I('b')}`,xm)} = ${sg(L)}.`},
      {pts:.5,html:`Với giá trị ${I('a')} tìm được, tính lim (${rt(`${I('n')}${sup(2)} + ${I('a')}${I('n')} + 1`)} ${MINUS} ${I('n')}).`}],
      sol:[ptxt([[`Mẫu dần tới 0 nên để giới hạn hữu hạn, tử phải có nghiệm ${I('x')} = ${sg(x0)}: ${x0*x0} ${x0<0?MINUS:'+'} ${Math.abs(x0)}${I('a')} + ${I('b')} = 0, khi đó tử = (${xm})(${I('x')} + ${I('a')} ${x0<0?MINUS:'+'} ${Math.abs(x0)}).`,.25],[`Giới hạn bằng ${sg(x0)} + ${I('a')} ${x0<0?MINUS:'+'} ${Math.abs(x0)} = ${2*x0} + ${I('a')} = ${sg(L)} ⟹ ${I('a')} = ${sg(a)}, ${I('b')} = ${sg(b)}.`,.25]]),
        ptxt([[`${rt(`${I('n')}${sup(2)} + ${I('a')}${I('n')} + 1`)} ${MINUS} ${I('n')} = ${fr(`${I('a')}${I('n')} + 1`,`${rt(`${I('n')}${sup(2)} + ${I('a')}${I('n')} + 1`)} + ${I('n')}`)} = ${fr(`${I('a')} + ${fr(1,I('n'))}`,`${rt(`1 + ${fr(I('a'),I('n'))} + ${fr(1,`${I('n')}${sup(2)}`)}`)} + 1`)}.`,.25],[`Giới hạn bằng ${fr(I('a'),2)} = ${qh(Q(a,2))}.`,.25]])],
      chk:()=>{const f=x=>(x*x+a*x+b)/(x-x0);return Math.abs(f(x0+1e-6)-L)<1e-4&&Math.abs(Math.sqrt(1e12+a*1e6+1)-1e6-a/2)<1e-3}}}
},{role:'b'});

/* ============================ LỚP 6 ============================ */
/* Bài 12: bội chung trong thực tế (xếp hàng đều dư) */
NCq('tl','tl6nc-12-row',6,1,2,'VDC',[12],r=>{
  for(;;){const [a,b,c]=r.pick([[10,12,15],[12,15,18],[8,10,12],[6,8,10],[10,15,20],[12,18,24],[9,12,15]]),M=ncL(a,b,c),rr=r.int(1,Math.min(a,b,c)-1),k=r.int(Math.ceil(150/M),Math.floor(900/M)),x=k*M+rr;
    const lo=Math.floor((x-r.int(5,M-5))/10)*10,hi=lo+Math.floor((M-1)/10)*10;if(lo<=0||x<lo||x>hi)continue;
    const all=[];for(let v=lo;v<=hi;v++)if(v%a===rr&&v%b===rr&&v%c===rr)all.push(v);if(all.length!==1)continue;
    return{kind:'tl',title:'Bội chung trong thực tế',parts:[
      {pts:.5,html:`Số học sinh khối 6 của một trường trong khoảng từ ${lo} đến ${hi} em. Khi xếp hàng ${a}, hàng ${b}, hàng ${c} đều thừa ${rr} em. Gọi ${I('x')} là số học sinh khối 6. Giải thích vì sao ${I('x')} ${MINUS} ${rr} là bội chung của ${a}, ${b}, ${c} và tìm BCNN(${a}, ${b}, ${c}).`},
      {pts:.5,html:`Tính số học sinh khối 6 của trường đó.`}],
      sol:[ptxt([[`Xếp hàng ${a}, ${b}, ${c} đều thừa ${rr} em nên ${I('x')} ${MINUS} ${rr} chia hết cho ${a}, ${b} và ${c}, tức ${I('x')} ${MINUS} ${rr} ∈ BC(${a}, ${b}, ${c}).`,.25],[`Phân tích ra thừa số nguyên tố và lấy các thừa số chung, riêng với số mũ lớn nhất: BCNN(${a}, ${b}, ${c}) = ${M}.`,.25]]),
        ptxt([[`${I('x')} ${MINUS} ${rr} ∈ B(${M}) = {0; ${M}; ${2*M}; ${3*M}; …}; với ${lo} ≤ ${I('x')} ≤ ${hi} thì ${lo-rr} ≤ ${I('x')} ${MINUS} ${rr} ≤ ${hi-rr}, chỉ có ${x-rr} thoả mãn.`,.25],[`Vậy ${I('x')} = ${x}: khối 6 có ${x} học sinh.`,.25]])],
      chk:()=>all[0]===x}}
},{role:'real'});
/* Bài 2: đếm chữ số dùng để đánh số trang */
NCq('tln','t6nc-2-pages',6,1,1,'VDC',[2],r=>{
  const N=r.int(120,980),D=9+180+3*(N-99),inv=r.chance(.5);
  return{kind:'tln',stem:inv?`Để đánh số trang một cuốn sách (bắt đầu từ trang 1) người ta dùng tất cả ${D} chữ số. Hỏi cuốn sách có bao nhiêu trang?`:`Để đánh số trang một cuốn sách có ${N} trang (bắt đầu từ trang 1) thì cần dùng tất cả bao nhiêu chữ số?`,ans:inv?N:D,unit:'',
    sol:`Trang 1 – 9: 9 chữ số; trang 10 – 99: 90 trang × 2 = 180 chữ số; từ trang 100 mỗi trang dùng 3 chữ số. ${inv?`Số chữ số cho các trang có ba chữ số: ${D} − 189 = ${D-189}, tức ${(D-189)/3} trang. Số trang: 99 + ${(D-189)/3} = ${N}.`:`Trang 100 – ${N}: ${N-99} trang × 3 = ${3*(N-99)} chữ số. Tổng: 9 + 180 + ${3*(N-99)} = ${D}.`}`,
    chk:()=>{let s=0;for(let p=1;p<=N;p++)s+=String(p).length;return s===D}};
});
/* Bài 31: hai lần giảm giá và tiền lãi theo giá vốn */
NCq('tl','tl6nc-31-shop',6,2,7,'VDC',[31],r=>{
  for(;;){const a=r.pick([10,20,25]),b=r.pick([10,20,25,50]),c=r.pick([10,20,25,50]),C=r.int(8,60)*10;
    const F=C*(100+c)/100,P=F*10000/((100-a)*(100-b));if(!isInt(F)||!isInt(P)||P>2000||a===b&&r.chance(.5))continue;
    return{kind:'tl',title:'Tỉ số phần trăm trong mua bán',parts:[
      {pts:.5,html:`Một chiếc áo được niêm yết giá ${P} nghìn đồng. Đợt khuyến mãi thứ nhất cửa hàng giảm ${a}% giá niêm yết; đợt thứ hai giảm tiếp ${b}% so với giá đã giảm ở đợt thứ nhất. Tính giá bán chiếc áo sau hai đợt giảm giá.`},
      {pts:.5,html:`Sau hai đợt giảm giá, cửa hàng vẫn lãi ${c}% so với giá vốn. Tính giá vốn của chiếc áo.`}],
      sol:[ptxt([[`Sau đợt thứ nhất: ${P} · ${100-a}% = ${P*(100-a)/100} (nghìn đồng).`,.25],[`Sau đợt thứ hai: ${P*(100-a)/100} · ${100-b}% = ${fmt(F)} (nghìn đồng).`,.25]]),
        ptxt([[`Giá bán bằng ${100+c}% giá vốn.`,.25],[`Giá vốn: ${fmt(F)} : ${100+c}% = ${C} (nghìn đồng).`,.25]])],
      chk:()=>Math.abs(P*(100-a)*(100-b)/10000-C*(100+c)/100)<1e-9}}
},{role:'real'});
/* Bài 31: pha loãng nước muối */
NCq('tln','t6nc-31-salt',6,2,7,'VD',[31],r=>{
  for(;;){const p=r.pick([4,5,6,8,10]),q=r.pick([1,2,3,4,5]),M=r.pick([20,30,40,50,60,80,100]);if(q>=p)continue;const add=M*(p-q)/q;if(!Number.isInteger(add))continue;
    return{kind:'tln',stem:`Nước biển chứa ${p}% muối (theo khối lượng). Cần đổ thêm bao nhiêu ki-lô-gam nước lọc vào ${M} kg nước biển để được loại nước chứa ${q}% muối?`,ans:add,unit:'kg',
      sol:`Lượng muối: ${M} · ${p}% = ${fmt(M*p/100)} (kg), không đổi khi thêm nước. Khối lượng nước muối mới: ${fmt(M*p/100)} : ${q}% = ${fmt(M*p/q)} (kg). Cần thêm ${fmt(M*p/q)} − ${M} = ${add} (kg) nước lọc.`,chk:()=>Math.abs(M*p/100/(M+add)-q/100)<1e-12}}
});

/* ============================ LỚP 7 ============================ */
/* Bài 23: đại lượng tỉ lệ nghịch, ba đội máy */
NCq('tl','tl7nc-23-team',7,2,6,'VDC',[21,23],r=>{
  for(;;){const [a,b,c]=r.pick([[2,3,4],[3,4,6],[4,5,10],[2,4,5],[3,5,6],[4,6,12],[3,4,12]]),s=r.int(1,3),W=ncL(a,b,c)*s,x=W/a,y=W/b,z=W/c,k=x-y;if(x+y+z>60||k<1)continue;
    return{kind:'tl',title:'Đại lượng tỉ lệ nghịch',parts:[
      {pts:.5,html:`Ba đội máy cày cày ba cánh đồng có diện tích như nhau. Đội thứ nhất cày xong trong ${a} ngày, đội thứ hai trong ${b} ngày, đội thứ ba trong ${c} ngày (năng suất các máy như nhau). Gọi ${I('x')}, ${I('y')}, ${I('z')} lần lượt là số máy của ba đội. Giải thích vì sao ${a}${I('x')} = ${b}${I('y')} = ${c}${I('z')}.`},
      {pts:.5,html:`Biết đội thứ nhất có nhiều hơn đội thứ hai ${k} máy. Tìm số máy của mỗi đội.`}],
      sol:[ptxt([[`Cùng một khối lượng công việc thì số máy và số ngày là hai đại lượng tỉ lệ nghịch.`,.25],[`Do đó ${a}${I('x')} = ${b}${I('y')} = ${c}${I('z')} (cùng bằng khối lượng công việc tính theo "máy·ngày").`,.25]]),
        ptxt([[`Chia cho BCNN(${a}, ${b}, ${c}) = ${ncL(a,b,c)}: ${fr(I('x'),ncL(a,b,c)/a)} = ${fr(I('y'),ncL(a,b,c)/b)} = ${fr(I('z'),ncL(a,b,c)/c)} = ${fr(`${I('x')} ${MINUS} ${I('y')}`,`${ncL(a,b,c)/a} ${MINUS} ${ncL(a,b,c)/b}`)} = ${fr(k,ncL(a,b,c)/a-ncL(a,b,c)/b)} = ${s}.`,.25],[`${I('x')} = ${ncL(a,b,c)/a}·${s} = ${x}, ${I('y')} = ${ncL(a,b,c)/b}·${s} = ${y}, ${I('z')} = ${ncL(a,b,c)/c}·${s} = ${z}.`,.25]])],
      chk:()=>a*x===b*y&&b*y===c*z&&x-y===k}}
},{role:'real'});
/* Bài 21: dãy tỉ số bằng nhau kết hợp tích */
NCq('tln','t7nc-21-xy',7,2,6,'VD',[20,21],r=>{
  for(;;){const a=r.int(2,7),b=r.int(2,9),t=r.int(2,6);if(gcd(a,b)!==1)continue;const K=a*b*t*t;
    return{kind:'tln',stem:`Cho hai số dương ${I('x')}, ${I('y')} thoả mãn ${fr(I('x'),a)} = ${fr(I('y'),b)} và ${I('x')}${I('y')} = ${K}. Tính ${I('x')} + ${I('y')}.`,ans:(a+b)*t,unit:'',
      sol:`Đặt ${fr(I('x'),a)} = ${fr(I('y'),b)} = ${I('k')} (${I('k')} > 0) thì ${I('x')} = ${a}${I('k')}, ${I('y')} = ${b}${I('k')}. ${I('x')}${I('y')} = ${a*b}${I('k')}${sup(2)} = ${K} ⟹ ${I('k')}${sup(2)} = ${t*t} ⟹ ${I('k')} = ${t}. Vậy ${I('x')} = ${a*t}, ${I('y')} = ${b*t}, ${I('x')} + ${I('y')} = ${(a+b)*t}.`,chk:()=>a*t*b*t===K}}
});
/* Bài 2: vòi chảy vào, vòi tháo ra (cộng, trừ, chia số hữu tỉ) */
NCq('tl','tl7nc-2-tank',7,1,1,'VDC',[2],r=>{
  for(;;){const a=r.int(2,6),b=r.int(a+1,12),[p,q]=r.pick([[1,2],[1,3],[1,4],[2,5],[1,5],[3,4]]);
    const net=Q(b-a,a*b),T=Q((q-p)*a*b,q*(b-a));if(T[1]>12)continue;
    const fq=x=>x[1]===1?String(x[0]):fr(x[0],x[1]);
    return{kind:'tl',title:'Bài toán vòi nước',parts:[
      {pts:.5,html:`Một bể nước có một vòi chảy vào và một vòi tháo ra. Nếu chỉ mở vòi chảy vào thì sau ${a} giờ bể đầy; nếu bể đầy mà chỉ mở vòi tháo ra thì sau ${b} giờ bể cạn. Khi mở cả hai vòi, mỗi giờ lượng nước trong bể tăng thêm bao nhiêu phần bể?`},
      {pts:.5,html:`Bể đang chứa ${fr(p,q)} bể nước, người ta mở cả hai vòi cùng lúc. Hỏi sau bao lâu thì bể đầy?`}],
      sol:[ptxt([[`Mỗi giờ vòi chảy vào được ${fr(1,a)} bể, vòi tháo ra hết ${fr(1,b)} bể.`,.25],[`Mở cả hai vòi, mỗi giờ nước tăng ${fr(1,a)} ${MINUS} ${fr(1,b)} = ${fq(net)} (bể).`,.25]]),
        ptxt([[`Lượng nước cần thêm: 1 ${MINUS} ${fr(p,q)} = ${fq(Q(q-p,q))} (bể).`,.25],[`Thời gian: ${fq(Q(q-p,q))} : ${fq(net)} = ${fq(T)} (giờ)${T[1]!==1?` ${60%T[1]?'≈':'='} ${Math.floor(T[0]/T[1])} giờ ${Math.round((T[0]/T[1]-Math.floor(T[0]/T[1]))*60)} phút`:''}.`,.25]])],
      chk:()=>Math.abs((1-p/q)/(1/a-1/b)-T[0]/T[1])<1e-9}}
},{role:'real'});
/* Bài 7: giá trị tuyệt đối – số nghiệm nguyên */
NCq('tln','t7nc-7-abs',7,1,2,'VDC',[7],r=>{
  const m=r.int(1,9),n=r.int(1,9);
  return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('x')} thoả mãn |${I('x')} + ${m}| + |${I('x')} ${MINUS} ${n}| = ${m+n}?`,ans:m+n+1,unit:'',
    sol:`Với mọi ${I('x')}: |${I('x')} + ${m}| + |${I('x')} ${MINUS} ${n}| = |${I('x')} + ${m}| + |${n} ${MINUS} ${I('x')}| ≥ |(${I('x')} + ${m}) + (${n} ${MINUS} ${I('x')})| = ${m+n}, dấu "=" khi ${I('x')} + ${m} và ${n} ${MINUS} ${I('x')} cùng không âm, tức ${MINUS}${m} ≤ ${I('x')} ≤ ${n}. Các số nguyên từ ${MINUS}${m} đến ${n}: có ${m+n+1} số.`,
    chk:()=>{let c=0;for(let x=-30;x<=30;x++)if(Math.abs(x+m)+Math.abs(x-n)===m+n)c++;return c===m+n+1}};
});

/* ============================ LỚP 8 ============================ */
/* Bài 6: giá trị nhỏ nhất bằng hằng đẳng thức */
NCq('tln','t8nc-6-min',8,1,2,'VD',[6],r=>{
  for(;;){const a=r.nz(-5,5),b=r.nz(-5,5),c=r.int(-10,40),mn=c-a*a-b*b,ask=r.chance(.5);if(Math.abs(mn)>30)continue;
    const ex=`${I('x')}${sup(2)} + ${I('y')}${sup(2)} ${a>0?MINUS:'+'} ${Math.abs(2*a)}${I('x')} ${b>0?'+':MINUS} ${Math.abs(2*b)}${I('y')}${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''}`;
    return{kind:'tln',stem:`Cho biểu thức ${I('A')} = ${ex}. ${ask?`Tìm giá trị nhỏ nhất của ${I('A')}.`:`Biết ${I('A')} đạt giá trị nhỏ nhất tại ${I('x')} = ${I('x')}${sub(0)}, ${I('y')} = ${I('y')}${sub(0)}. Tính ${I('x')}${sub(0)} + ${I('y')}${sub(0)}.`}`,ans:ask?mn:a-b,unit:'',
      sol:`${I('A')} = (${I('x')} ${a>0?MINUS:'+'} ${Math.abs(a)})${sup(2)} + (${I('y')} ${b>0?'+':MINUS} ${Math.abs(b)})${sup(2)}${mn?` ${mn<0?MINUS:'+'} ${Math.abs(mn)}`:''} ≥ ${sg(mn)}; dấu "=" khi ${I('x')} = ${sg(a)}, ${I('y')} = ${sg(-b)}. ${ask?`Giá trị nhỏ nhất của ${I('A')} là ${sg(mn)}.`:`${I('x')}${sub(0)} + ${I('y')}${sub(0)} = ${sg(a-b)}.`}`,
      chk:()=>{const A=(x,y)=>x*x+y*y-2*a*x+2*b*y+c;return A(a,-b)===mn&&A(a+1,-b)>mn&&A(a,-b+1)>mn}}}
});
/* Bài 3, 4: đa thức trong bài toán thực tế (mảnh vườn có lối đi) */
NCq('tl','tl8nc-4-garden',8,1,1,'VD',[3,4],r=>{
  for(;;){const a=r.int(3,9),b=r.int(3,9),w=1,x=r.int(4,15),P=2*(3*x+a+b);
    const A2=2,B1=2*(b-2*w)+(a-2*w),C0=(a-2*w)*(b-2*w),S=A2*x*x+B1*x+C0,Tot=(2*x+a)*(x+b);
    return{kind:'tl',title:'Đa thức trong thực tế',parts:[
      {pts:.5,html:`Một mảnh vườn hình chữ nhật có chiều dài (2${I('x')} + ${a}) m và chiều rộng (${I('x')} + ${b}) m (${I('x')} > 0). Người ta làm một lối đi rộng 1 m chạy sát bốn cạnh, phía trong mảnh vườn; phần còn lại để trồng rau. Viết đa thức thu gọn ${I('S')}(${I('x')}) biểu thị diện tích phần trồng rau.`},
      {pts:.5,html:`Biết chu vi mảnh vườn bằng ${P} m. Tính diện tích phần trồng rau và diện tích lối đi.`}],
      sol:[ptxt([[`Phần trồng rau là hình chữ nhật có chiều dài 2${I('x')} + ${a-2} (m), chiều rộng ${I('x')} + ${b-2} (m).`,.25],[`${I('S')}(${I('x')}) = (2${I('x')} + ${a-2})(${I('x')} + ${b-2}) = 2${I('x')}${sup(2)} + ${B1}${I('x')} + ${C0}.`,.25]]),
        ptxt([[`Chu vi: 2[(2${I('x')} + ${a}) + (${I('x')} + ${b})] = 6${I('x')} + ${2*(a+b)} = ${P} ⟹ ${I('x')} = ${x}.`,.25],[`${I('S')}(${x}) = ${S} (m²); diện tích mảnh vườn ${2*x+a}·${x+b} = ${Tot} (m²); diện tích lối đi ${Tot-S} m².`,.25]])],
      chk:()=>S===(2*x+a-2)*(x+b-2)&&Tot-S===2*(2*x+a)+2*(x+b)-4}}
},{role:'real'});
/* Bài 11: hình thang cân trong thực tế (kẻ đường cao, tam giác vuông cân) */
NCq('tl','tl8nc-11-trap',8,1,3,'VD',[10,11],r=>{
  for(;;){const a=r.int(4,20)*2,h=r.int(3,12),b=a+2*h,price=r.pick([20,25,30,40,50]),S=(a+b)*h/2;
    return{kind:'tl',title:'Hình thang cân trong thực tế',parts:[
      {pts:.5,html:`Một mảnh đất có dạng hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) với đáy nhỏ ${I('AB')} = ${a} m, đáy lớn ${I('CD')} = ${b} m và ${ANG('ADC')} = 45${DEG}. Kẻ ${I('AH')} ⊥ ${I('CD')}, ${I('BK')} ⊥ ${I('CD')} (${I('H')}, ${I('K')} thuộc ${I('CD')}). Chứng minh ${I('DH')} = ${I('CK')} và tính chiều cao ${I('AH')} của mảnh đất.`},
      {pts:.5,html:`Người ta trồng cỏ trên toàn bộ mảnh đất với chi phí ${price} nghìn đồng mỗi mét vuông. Tính tổng chi phí trồng cỏ.`}],
      sol:[ptxt([[`${I('ABKH')} là hình chữ nhật nên ${I('HK')} = ${I('AB')} = ${a} m; hai tam giác vuông ${I('ADH')}, ${I('BCK')} có ${I('AD')} = ${I('BC')}, ${ANG('D')} = ${ANG('C')} nên bằng nhau, suy ra ${I('DH')} = ${I('CK')} = ${fr(`${b} ${MINUS} ${a}`,2)} = ${h} (m).`,.25],[`Tam giác ${I('ADH')} vuông tại ${I('H')} có ${ANG('D')} = 45${DEG} nên vuông cân: ${I('AH')} = ${I('DH')} = ${h} m.`,.25]]),
        ptxt([[`Diện tích mảnh đất: ${fr(`(${a} + ${b})·${h}`,2)} = ${S} (m²).`,.25],[`Chi phí: ${S}·${price} = ${S*price} (nghìn đồng).`,.25]])],
      chk:()=>(b-a)/2===h&&S*2===(a+b)*h}}
},{role:'real'});

/* ===== Đợt 3: câu nhiều lựa chọn và đúng/sai mức vận dụng cho lớp 6, 7, 8
   (trước đó phần I lớp 6 – 8 gần như không có câu vận dụng, nên đề Nâng cao không lấy được) ===== */
const anyN={ok:()=>true};
/* ---- Lớp 6 ---- */
NCq('nlc','k6nc-4-odd',6,1,1,'VD',[4,5],r=>{
  const n=r.int(10,60),last=2*n-1;
  return mkNum(r,{stem:`Tổng 1 + 3 + 5 + … + ${last} (các số tự nhiên lẻ từ 1 đến ${last}) bằng`,correct:n*n,cands:[n*(n+1),n*(n-1),last*n,(n+1)*(n+1),n*n+n/2|0],
    sol:`Có ${fr(`${last} ${MINUS} 1`,2)} + 1 = ${n} số hạng. Tổng = ${fr(`(1 + ${last})·${n}`,2)} = ${n*n}.`,chk:()=>{let s=0;for(let k=1;k<=last;k+=2)s+=k;return s===n*n}});
});
NCq('nlc','k6nc-6-pow',6,1,1,'VD',[6],r=>{
  const a=r.pick([2,3]),k=r.int(2,6),d=r.pick([1,2]),c=a**d-1;
  return mkNum(r,{stem:`Số tự nhiên ${I('x')} thoả mãn ${a}${sup(`${I('x')} + ${d}`)} ${MINUS} ${a}${sup(I('x'))} = ${c===1?'':c+'·'}${a}${sup(k)} là`,correct:k,cands:[k+d,k-d,k+1,k-1,k+2].filter(v=>v>=0),ok:v=>v>=0,
    sol:`${a}${sup(`${I('x')} + ${d}`)} ${MINUS} ${a}${sup(I('x'))} = ${a}${sup(I('x'))}(${a}${sup(d)} ${MINUS} 1) = ${c}·${a}${sup(I('x'))} = ${c}·${a}${sup(k)} ⟹ ${I('x')} = ${k}.`,chk:()=>a**(k+d)-a**k===c*a**k});
});
NCq('nlc','k6nc-10-ndiv',6,1,2,'VD',[10,11],r=>{
  for(;;){const [p,q]=r.pick([[2,3],[2,5],[3,5],[2,7],[3,7]]),a=r.int(1,4),b=r.int(1,3),N=p**a*q**b;if(N>600)continue;
    return mkNum(r,{stem:`Số ${N} có tất cả bao nhiêu ước tự nhiên?`,correct:(a+1)*(b+1),cands:[a*b,a+b,a+b+1,(a+1)*(b+1)+1,(a+1)*b,a*(b+1)],
      sol:`${N} = ${p}${a>1?sup(a):''}·${q}${b>1?sup(b):''}. Mỗi ước có dạng ${p}${sup(I('i'))}·${q}${sup(I('j'))} với 0 ≤ ${I('i')} ≤ ${a}, 0 ≤ ${I('j')} ≤ ${b}: có (${a} + 1)(${b} + 1) = ${(a+1)*(b+1)} ước.`,chk:()=>{let c=0;for(let d=1;d<=N;d++)if(N%d===0)c++;return c===(a+1)*(b+1)}})}
});
NCq('nlc','k6nc-27-class',6,2,6,'VD',[27],r=>{
  for(;;){const n=r.pick([30,36,40,42,45,48]),[p1,q1]=r.pick([[1,3],[2,5],[1,4],[1,5],[1,6]]),[p2,q2]=r.pick([[1,2],[2,3],[3,4],[3,5],[1,3]]);
    const g=n*p1/q1,k=(n-g)*p2/q2;if(!isInt(g)||!isInt(k))continue;const tb=n-g-k;if(tb<=0)continue;
    return mkNum(r,{stem:`Lớp 6A có ${n} học sinh. Số học sinh giỏi bằng ${fr(p1,q1)} số học sinh cả lớp; số học sinh khá bằng ${fr(p2,q2)} số học sinh còn lại; còn lại là học sinh trung bình. Số học sinh trung bình của lớp là`,correct:tb,cands:[n-g-n*p2/q2,k,g,n-k,tb+1].filter(isInt),
      sol:`Học sinh giỏi: ${n}·${fr(p1,q1)} = ${g}. Còn lại ${n-g}; học sinh khá: ${n-g}·${fr(p2,q2)} = ${k}. Học sinh trung bình: ${n} ${MINUS} ${g} ${MINUS} ${k} = ${tb}.`,chk:()=>g+k+tb===n})}
});
NCq('nlc','k6nc-27-road',6,2,6,'VD',[27],r=>{
  for(;;){const [p1,q1]=r.pick([[1,3],[2,5],[1,4],[3,8]]),[p2,q2]=r.pick([[1,2],[2,3],[3,5],[1,3]]),S=r.int(4,30)*q1*q2,rest=S*(q1-p1)*(q2-p2)/(q1*q2);if(!Number.isInteger(rest)||S>600)continue;
    return mkNum(r,{stem:`Một người đi xe đạp trên một quãng đường. Ngày thứ nhất đi được ${fr(p1,q1)} quãng đường, ngày thứ hai đi được ${fr(p2,q2)} quãng đường còn lại, ngày thứ ba đi nốt ${rest} km. Quãng đường dài bao nhiêu ki-lô-mét?`,correct:S,cands:[rest/(1-p1/q1-p2/q2),rest*q1,rest*q2,S+q1*q2,S-q1*q2,S+2*q1*q2,rest/(1-p2/q2),rest/(1-p1/q1)].filter(v=>isInt(v)).map(Math.round).filter(v=>v>0&&v!==S),
      sol:`Sau ngày thứ nhất còn ${fr(q1-p1,q1)} quãng đường; ngày thứ hai đi ${fr(p2,q2)}·${fr(q1-p1,q1)} = ${ncQ(p2*(q1-p1),q2*q1)} quãng đường. Ngày thứ ba ứng với ${ncQ((q1-p1)*(q2-p2),q1*q2)} quãng đường = ${rest} km. Quãng đường: ${rest} : ${ncQ((q1-p1)*(q2-p2),q1*q2)} = ${S} (km).`,chk:()=>Math.abs(S*(q1-p1)*(q2-p2)/(q1*q2)-rest)<1e-9})}
});
NCq('nlc','k6nc-31-orig',6,2,7,'VD',[31],r=>{
  for(;;){const P=r.int(10,80)*10,p=r.pick([10,15,20,25,30,40]),F=P*(100-p)/100;if(!isInt(F))continue;
    return mkNum(r,{stem:`Sau khi giảm giá ${p}%, một chiếc cặp được bán với giá ${F} nghìn đồng. Giá ban đầu của chiếc cặp là bao nhiêu nghìn đồng?`,correct:P,cands:[F*(100+p)/100,F+p,F+F*p/100,P+10,P-10].filter(v=>isInt(v)&&v>0),
      sol:`Giá sau khi giảm bằng ${100-p}% giá ban đầu. Giá ban đầu: ${F} : ${100-p}% = ${P} (nghìn đồng).`,chk:()=>P*(100-p)===F*100})}
});
/* ---- Lớp 7 ---- */
NCq('nlc','k7nc-3-cmp',7,1,1,'VD',[3],r=>{
  const [a,p,b,q]=r.pick([[2,3,3,2],[5,3,3,5],[2,5,5,2],[3,4,4,3],[2,7,3,4],[7,2,5,3]]),k=r.pick([10,20,25,50,100]),A=a**p,B=b**q,lt=A<B;
  const L=`${a}${sup(p*k)}`,R=`${b}${sup(q*k)}`;
  return mkTxt(r,{stem:`So sánh hai số ${L} và ${R}.`,correct:lt?`${L} < ${R}`:`${L} > ${R}`,wrongs:[lt?`${L} > ${R}`:`${L} < ${R}`,`${L} = ${R}`,`Không so sánh được`],
    sol:`${L} = (${a}${sup(p)})${sup(k)} = ${A}${sup(k)}; ${R} = (${b}${sup(q)})${sup(k)} = ${B}${sup(k)}. Vì ${A} ${lt?'<':'>'} ${B} nên ${L} ${lt?'<':'>'} ${R}.`,chk:()=>A!==B});
});
NCq('nlc','k7nc-3-sq',7,1,1,'VD',[3,4],r=>{
  for(;;){const a=r.nz(-5,5),b=r.int(1,9),c=r.pick([2,3,4,5,7]);if(gcd(b,c)!==1)continue;const x1=Q(a*c+b,c),x2=Q(a*c-b,c),S=Q(2*a,1);
    const fq=q=>q[1]===1?sg(q[0]):(q[0]<0?MINUS:'')+fr(Math.abs(q[0]),q[1]);
    return mkTxt(r,{stem:`Tổng các giá trị của ${I('x')} thoả mãn (${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)})${sup(2)} = ${fr(b*b,c*c)} là`,correct:sg(2*a),wrongs:[fq(x1),fq(Q(2*b,c)),sg(2*a+1),sg(a),fq(Q(a*c+2*b,c))].filter(v=>v!==sg(2*a)),
      sol:`${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)} = ${fr(b,c)} hoặc ${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)} = ${MINUS}${fr(b,c)}, nên ${I('x')} = ${fq(x1)} hoặc ${I('x')} = ${fq(x2)}. Tổng bằng ${sg(2*a)}.`,chk:()=>x1[0]*x2[1]+x2[0]*x1[1]===2*a*x1[1]*x2[1]})}
});
NCq('nlc','k7nc-7-abs',7,1,2,'VD',[7],r=>{
  const a=r.int(-6,6),b=r.int(2,9);
  return mkNum(r,{stem:`Có bao nhiêu số nguyên ${I('x')} thoả mãn |${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)}| ≤ ${b}?`.replace(` ${MINUS} 0|`,'|'),correct:2*b+1,cands:[2*b,b+1,2*b-1,b,2*b+2],
    sol:`${a===0?`|${I('x')}| ≤ ${b} ⟺ ${MINUS}${b} ≤ ${I('x')} ≤ ${b}`:`|${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)}| ≤ ${b} ⟺ ${MINUS}${b} ≤ ${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)} ≤ ${b} ⟺ ${sg(a-b)} ≤ ${I('x')} ≤ ${sg(a+b)}`}: có ${2*b+1} số nguyên.`,chk:()=>{let c=0;for(let x=-40;x<=40;x++)if(Math.abs(x-a)<=b)c++;return c===2*b+1}});
});
NCq('nlc','k7nc-23-inv',7,2,6,'VD',[23],r=>{
  for(;;){const [a,b,c]=r.pick([[2,3,4],[3,4,6],[2,3,6],[2,4,5],[3,5,6]]),L=ncL(a,b,c),u=L/a,v=L/b,w=L/c,s=r.int(2,12),N=(u+v+w)*s;if(N>400)continue;
    return mkNum(r,{stem:`Chia số ${N} thành ba phần tỉ lệ nghịch với ${a}, ${b}, ${c}. Phần lớn nhất bằng`,correct:u*s,cands:[w*s*(u+v+w)/(a+b+c)|0,N*c/(a+b+c),N*a/(a+b+c),v*s,w*s].filter(v=>isInt(v)&&v>0),
      sol:`Ba phần ${I('x')}, ${I('y')}, ${I('z')} thoả mãn ${a}${I('x')} = ${b}${I('y')} = ${c}${I('z')} ⟹ ${fr(I('x'),u)} = ${fr(I('y'),v)} = ${fr(I('z'),w)} = ${fr(N,u+v+w)} = ${s}. Phần lớn nhất ${I('x')} = ${u*s}.`,chk:()=>a*u*s===b*v*s&&u*s+v*s+w*s===N})}
});
NCq('nlc','k7nc-21-eq',7,2,6,'VD',[21],r=>{
  for(;;){const [a,b,c]=r.pick([[2,3,4],[3,4,6],[2,3,6],[2,4,5],[3,5,6]]),L=ncL(a,b,c),u=L/a,v=L/b,w=L/c,s=r.int(1,8),K=(u+v-w)*s;if(u+v-w===0)continue;
    return mkNum(r,{stem:`Cho ${a}${I('x')} = ${b}${I('y')} = ${c}${I('z')} và ${I('x')} + ${I('y')} ${MINUS} ${I('z')} = ${K}. Giá trị của ${I('x')} là`,correct:u*s,cands:[a*s,K*a/(a+b-c),v*s,w*s,u*s+u],ok:()=>true,
      sol:`${a}${I('x')} = ${b}${I('y')} = ${c}${I('z')} ⟹ ${fr(I('x'),u)} = ${fr(I('y'),v)} = ${fr(I('z'),w)} = ${fr(`${I('x')} + ${I('y')} ${MINUS} ${I('z')}`,`${u} + ${v} ${MINUS} ${w}`)} = ${fr(K,u+v-w)} = ${s}. Vậy ${I('x')} = ${u*s}.`,chk:()=>a*u*s===c*w*s})}
});
/* ---- Lớp 8 ---- */
NCq('nlc','k8nc-4-solve',8,1,1,'TH',[4],r=>{
  for(;;){const a=r.nz(-6,6),k=r.int(2,5),x=r.nz(-6,6),b=-k*a*x;/* kx(x − a) − kx² = b ⟺ −kax = b */
    return mkNum(r,{stem:`Giá trị của ${I('x')} thoả mãn ${k}${I('x')}(${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)}) ${MINUS} ${k}${I('x')}${sup(2)} = ${sg(b)} là`,correct:x,cands:[-x,x+1,x-1,b/k,2*x].filter(v=>isInt(v)),ok:()=>true,
      sol:`${k}${I('x')}${sup(2)} ${a<0?'+':MINUS} ${Math.abs(k*a)}${I('x')} ${MINUS} ${k}${I('x')}${sup(2)} = ${sg(b)} ⟺ ${sg(-k*a)}${I('x')} = ${sg(b)} ⟺ ${I('x')} = ${sg(x)}.`,chk:()=>k*x*(x-a)-k*x*x===b})}
});
NCq('nlc','k8nc-10-ratio',8,1,3,'TH',[10],r=>{
  for(;;){const R=r.pick([[1,2,3,4],[2,3,3,4],[3,4,5,6],[1,3,5,3],[2,3,4,6],[4,5,4,5].map(x=>x)]),s=R.reduce((a,b)=>a+b,0);if(360%s)continue;const k=360/s,ang=R.map(x=>x*k),mx=Math.max(...ang);if(new Set(R).size<3)continue;
    return mkNum(r,{stem:`Tứ giác ${I('ABCD')} có ${ANG('A')} : ${ANG('B')} : ${ANG('C')} : ${ANG('D')} = ${R.join(' : ')}. Số đo góc lớn nhất của tứ giác là`,correct:mx,cands:[180*Math.max(...R)/s,mx-k,mx+k,Math.min(...ang),360/Math.max(...R)].filter(v=>isInt(v)&&v>0&&v<360),f:v=>v+DEG,
      sol:`Tổng bốn góc bằng 360${DEG}; mỗi phần ứng với 360${DEG} : ${s} = ${k}${DEG}. Góc lớn nhất: ${Math.max(...R)}·${k}${DEG} = ${mx}${DEG}.`,chk:()=>ang.reduce((a,b)=>a+b,0)===360})}
});
NCq('nlc','k8nc-28-par',8,2,7,'VD',[27,28],r=>{
  for(;;){const p=r.int(-4,4),q=r.int(-4,4),c=r.int(-5,5),d=r.int(-5,5);if(p===1||c===d)continue;/* (p)m + c = m + q ... hệ số góc pm − 1 và m + q */
    const m=(q+1)/(p-1);if(!isInt(m)||m===0)continue;
    const L1=`${I('y')} = (${p===0?'':p===-1?MINUS:p}${p===0?'':I('m')} ${MINUS} 1)${I('x')} ${c<0?MINUS:'+'} ${Math.abs(c)}`.replace('( − 1)','(−1)'),L2=`${I('y')} = (${I('m')} ${q<0?MINUS:'+'} ${Math.abs(q)})${I('x')} ${d<0?MINUS:'+'} ${Math.abs(d)}`;
    if(p===0)continue;
    return mkNum(r,{stem:`Giá trị của ${I('m')} để hai đường thẳng ${L1} và ${L2} song song với nhau là`,correct:m,cands:[-m,m+1,m-1,(q-1)/(p+1),q+1].filter(v=>isInt(v)),ok:()=>true,
      sol:`Hai đường thẳng song song khi hệ số góc bằng nhau và tung độ gốc khác nhau: ${p===-1?MINUS:p===1?'':p}${I('m')} ${MINUS} 1 = ${I('m')} ${q<0?MINUS:'+'} ${Math.abs(q)} ⟺ ${I('m')} = ${sg(m)}; ${sg(c)} ≠ ${sg(d)} (thoả mãn).`,chk:()=>p*m-1===m+q&&c!==d})}
});
NCq('nlc','k8nc-27-cut',8,2,7,'VD',[27],r=>{
  for(;;){const a=r.nz(-4,4),b=r.int(-6,6),c=r.nz(-4,4),x=r.nz(-5,5);if(a===c)continue;const d=(a-c)*x+b,y=a*x+b;
    const ln=(k,t)=>`${I('y')} = ${k===1?'':k===-1?MINUS:sg(k)}${I('x')}${t?` ${t<0?MINUS:'+'} ${Math.abs(t)}`:''}`;
    return mkNum(r,{stem:`Giao điểm của hai đường thẳng ${ln(a,b)} và ${ln(c,d)} có tung độ bằng`,correct:y,cands:[x,-y,y+a,y-c,b+d].filter(v=>v!==y),ok:()=>true,
      sol:`Hoành độ giao điểm: ${ln(a,b).split(' = ')[1]} = ${ln(c,d).split(' = ')[1]} ⟺ ${sg(a-c)}${I('x')} = ${sg(d-b)} ⟺ ${I('x')} = ${sg(x)}. Tung độ: ${I('y')} = ${sg(a)}·(${sg(x)})${b?` ${b<0?MINUS:'+'} ${Math.abs(b)}`:''} = ${sg(y)}.`,chk:()=>a*x+b===c*x+d})}
});

/* ---- Đúng/sai mức vận dụng, lớp 7, 8 ---- */
NCq('ds','ds7nc-3-pow',7,1,1,'VD',[3],r=>{
  const k=r.pick([10,20,50]),m=r.int(2,6);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`2${sup(3*k)} < 3${sup(2*k)}.`,f:`2${sup(3*k)} > 3${sup(2*k)}.`,why:`2${sup(3*k)} = 8${sup(k)} < 9${sup(k)} = 3${sup(2*k)}.`},
    {t:`4${sup(m)} · 8${sup(m)} = 2${sup(5*m)}.`,f:`4${sup(m)} · 8${sup(m)} = 32${sup(2*m)}.`,why:`4${sup(m)}·8${sup(m)} = 2${sup(2*m)}·2${sup(3*m)} = 2${sup(5*m)}.`},
    {t:`(${MINUS}${fr(1,2)})${sup(2*m)} · 2${sup(2*m)} = 1.`,f:`(${MINUS}${fr(1,2)})${sup(2*m)} · 2${sup(2*m)} = ${MINUS}1.`,why:`(${MINUS}${fr(1,2)}·2)${sup(2*m)} = (${MINUS}1)${sup(2*m)} = 1 (số mũ chẵn).`},
    {t:`(${fr(1,2)})${sup(2*k)} < (${fr(1,3)})${sup(k)}.`,f:`(${fr(1,2)})${sup(2*k)} > (${fr(1,3)})${sup(k)}.`,why:`(${fr(1,2)})${sup(2*k)} = (${fr(1,4)})${sup(k)} < (${fr(1,3)})${sup(k)}.`}],chk:()=>8<9&&1/4<1/3});
});
NCq('ds','ds7nc-10-par',7,1,3,'VD',[10],r=>{
  let a;do{a=r.int(35,145)}while(a===90);
  return mkDS(r,{stem:`Cho hai đường thẳng song song ${I('a')} và ${I('b')}. Đường thẳng ${I('c')} cắt ${I('a')}, ${I('b')} lần lượt tại ${I('A')}, ${I('B')}; hai góc trong cùng phía tại ${I('A')} và ${I('B')} là ${ANG('xAB')} và ${ANG('yBA')} với ${ANG('xAB')} = ${a}${DEG}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('yBA')} = ${180-a}${DEG}.`,f:`${ANG('yBA')} = ${a}${DEG}.`,why:`Hai góc trong cùng phía bù nhau: 180${DEG} − ${a}${DEG} = ${180-a}${DEG}.`},
    {t:`Góc so le trong với ${ANG('xAB')} có số đo ${a}${DEG}.`,f:`Góc so le trong với ${ANG('xAB')} có số đo ${180-a}${DEG}.`,why:`Hai góc so le trong bằng nhau.`},
    {t:`Góc kề bù với ${ANG('yBA')} có số đo ${a}${DEG}.`,f:`Góc kề bù với ${ANG('yBA')} có số đo ${180-a}${DEG}.`,why:`Góc kề bù với ${ANG('yBA')} bằng 180${DEG} − ${180-a}${DEG} = ${a}${DEG}.`},
    {t:`Đường thẳng vuông góc với ${I('a')} tại ${I('A')} cũng vuông góc với ${I('b')}.`,f:`Đường thẳng vuông góc với ${I('a')} tại ${I('A')} song song với ${I('b')}.`,why:`Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường còn lại.`}],chk:()=>true});
});
NCq('ds','ds7nc-16-iso',7,1,4,'VD',[14,16],r=>{
  const a=r.pick([30,40,50,70,80,100,110,120]),B=(180-a)/2;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} cân tại ${I('A')} có ${ANG('BAC')} = ${a}${DEG}, ${I('M')} là trung điểm của ${I('BC')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('ABC')} = ${B}${DEG}.`,f:`${ANG('ABC')} = ${180-a}${DEG}.`,why:`${ANG('B')} = ${ANG('C')} = ${fr(`180${DEG} ${MINUS} ${a}${DEG}`,2)} = ${B}${DEG}.`},
    {t:`Δ${I('ABM')} = Δ${I('ACM')} (c.c.c).`,f:`Δ${I('ABM')} = Δ${I('ACM')} (g.c.g) vì ${ANG('BAM')} = ${ANG('ABM')}.`,why:`${I('AB')} = ${I('AC')}, ${I('BM')} = ${I('CM')}, ${I('AM')} chung.`},
    {t:`${ANG('BAM')} = ${a/2}${DEG}.`,f:`${ANG('BAM')} = ${B}${DEG}.`,why:`Hai tam giác bằng nhau nên ${I('AM')} là phân giác góc ${I('A')}.`},
    {t:`${I('AM')} ⊥ ${I('BC')}.`,f:`${ANG('AMB')} = ${B}${DEG}.`,why:`${ANG('AMB')} = ${ANG('AMC')} và tổng bằng 180${DEG} nên mỗi góc bằng 90${DEG}.`}],chk:()=>2*B+a===180});
});
NCq('ds','ds7nc-23-inv',7,2,6,'VD',[22,23],r=>{
  const x0=r.int(2,6),y0=r.int(2,9),a=x0*y0,k=r.int(2,5);
  return mkDS(r,{stem:`Cho ${I('y')} tỉ lệ nghịch với ${I('x')}, khi ${I('x')} = ${x0} thì ${I('y')} = ${y0}; ${I('z')} tỉ lệ thuận với ${I('y')} theo hệ số tỉ lệ ${k}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('y')} = ${fr(a,I('x'))}.`,f:`${I('y')} = ${fr(I('x'),a)}.`,why:`Hệ số tỉ lệ ${I('a')} = ${x0}·${y0} = ${a}.`},
    {t:`Khi ${I('x')} = ${2*x0} thì ${I('y')} = ${fmt(y0/2)}.`,f:`Khi ${I('x')} = ${2*x0} thì ${I('y')} = ${2*y0}.`,why:`${I('x')} tăng 2 lần thì ${I('y')} giảm 2 lần.`},
    {t:`${I('z')} tỉ lệ nghịch với ${I('x')} theo hệ số tỉ lệ ${k*a}.`,f:`${I('z')} tỉ lệ thuận với ${I('x')} theo hệ số tỉ lệ ${k*a}.`,why:`${I('z')} = ${k}${I('y')} = ${fr(k*a,I('x'))}.`},
    {t:`Khi ${I('z')} = ${k*a} thì ${I('x')} = 1.`,f:`Khi ${I('z')} = ${k*a} thì ${I('x')} = ${k}.`,why:`${fr(k*a,I('x'))} = ${k*a} ⟺ ${I('x')} = 1.`}],chk:()=>true});
});
NCq('ds','ds8nc-12-pgram',8,1,3,'VD',[12],r=>{
  const b=r.int(3,8),a=b+r.int(2,6),A=r.pick([60,70,80,100,110,120]);
  return mkDS(r,{stem:`Cho hình bình hành ${I('ABCD')} có ${I('AB')} = ${a} cm, ${I('AD')} = ${b} cm và ${ANG('BAD')} = ${A}${DEG}. Tia phân giác của góc ${I('A')} cắt cạnh ${I('CD')} tại ${I('E')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('BCD')} = ${A}${DEG} và ${ANG('ABC')} = ${180-A}${DEG}.`,f:`${ANG('BCD')} = ${180-A}${DEG} và ${ANG('ABC')} = ${A}${DEG}.`,why:`Hai góc đối của hình bình hành bằng nhau, hai góc kề một cạnh bù nhau.`},
    {t:`Tam giác ${I('ADE')} cân tại ${I('D')}.`,f:`Tam giác ${I('ADE')} cân tại ${I('A')}.`,why:`${ANG('DEA')} = ${ANG('EAB')} (so le trong) = ${ANG('DAE')}.`},
    {t:`${I('CE')} = ${a-b} cm.`,f:`${I('CE')} = ${a-b===b?a:b} cm.`,why:`${I('DE')} = ${I('AD')} = ${b} cm nên ${I('CE')} = ${a} − ${b} = ${a-b} cm.`},
    {t:`Chu vi hình bình hành bằng ${2*(a+b)} cm.`,f:`Chu vi hình bình hành bằng ${a+b} cm.`,why:`2(${a} + ${b}) = ${2*(a+b)}.`}],chk:()=>a>b});
});
NCq('ds','ds8nc-20-data',8,1,5,'VD',[19,20],r=>{
  for(;;){const n=r.pick([40,50,80,100,200]),pc=r.shuffle([10,15,20,25,30,35,40]).slice(0,3),last=100-pc.reduce((a,b)=>a+b,0);if(last<=0||pc.includes(last))continue;
    const P=[...pc,last],N=P.map(p=>n*p/100),names=['Bóng đá','Cầu lông','Bơi lội','Cờ vua'],mx=P.indexOf(Math.max(...P)),mn=P.indexOf(Math.min(...P));if(!N.every(isInt)||P.filter(p=>p===P[mx]).length!==1||P.filter(p=>p===P[mn]).length!==1)continue;
    return mkDS(r,{stem:`Kết quả khảo sát môn thể thao yêu thích của ${n} học sinh (mỗi bạn chọn đúng một môn): ${names.slice(0,3).map((s,i)=>`${s} ${P[i]}%`).join(', ')}, còn lại chọn ${names[3]}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Có ${N[3]} học sinh chọn ${names[3]}.`,f:`Có ${N[3]+n/20} học sinh chọn ${names[3]}.`,why:`${names[3]}: 100% − ${pc.reduce((a,b)=>a+b,0)}% = ${last}%, ứng với ${N[3]} học sinh.`},
      {t:`Môn được chọn nhiều nhất là ${names[mx]}.`,f:`Môn được chọn nhiều nhất là ${names[mn]}.`,why:`${names[mx]} chiếm ${P[mx]}%, lớn nhất.`},
      {t:`Số học sinh chọn ${names[mx]} nhiều hơn số học sinh chọn ${names[mn]} là ${N[mx]-N[mn]} bạn.`,f:`Số học sinh chọn ${names[mx]} nhiều hơn số học sinh chọn ${names[mn]} là ${N[mx]-N[mn]+n/10} bạn.`,why:`${N[mx]} − ${N[mn]} = ${N[mx]-N[mn]}.`},
      {t:`Biểu đồ hình quạt tròn biểu diễn dữ liệu này có góc ở tâm ứng với ${names[0]} bằng ${fmt(P[0]*3.6)}${DEG}.`,f:`Biểu đồ hình quạt tròn biểu diễn dữ liệu này có góc ở tâm ứng với ${names[0]} bằng ${P[0]}${DEG}.`,why:`${P[0]}%·360${DEG} = ${fmt(P[0]*3.6)}${DEG}.`}],chk:()=>N.every(isInt)&&P[mx]!==P[mn]&&P.filter(p=>p===P[mx]).length===1&&P.filter(p=>p===P[mn]).length===1})}
});
