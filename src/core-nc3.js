/* ================================================================
   Đề mức Nâng cao, đợt 3 (12/2026): lớp 9 – 12.
   Thêm dạng cho các vị trí câu khó trước chỉ có 0 – 1 dạng (đề nào cũng ra cùng một bài),
   và câu đúng/sai mức vận dụng cho lớp 10 học kì I (trước đó phần II Nâng cao luôn ở mức Hiểu).
   Ghép sau core-nc2.js.
   ================================================================ */
const r3=v=>Math.round(v*1000)/1000;
const q3=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;const t=`${n===1?'':n}${rt(3)}`;return d===1?t:fr(t,d)};
const half10=v=>{const t=Math.abs(v*100);return Math.abs(t-Math.floor(t)-.5)<1e-6};

/* ============================ LỚP 10 ============================ */
/* ---- Đúng/sai mức vận dụng, học kì I ---- */
NCq('ds','ds10n2-2-param',10,1,1,'VD',[2],r=>{
  const L=r.int(-3,2),w=r.int(4,7),U=L+w,k=r.int(2,3);/* A = (m; m + k), B = [L; U] */
  const lo=L,hi=U-k,nInt=hi-lo+1,m0=L+r.int(0,1),i0=[Math.max(m0,L),Math.min(m0+k,U)];
  return mkDS(r,{stem:`Cho hai tập hợp ${I('A')} = (${I('m')}; ${I('m')} + ${k}) và ${I('B')} = [${sg(L)}; ${sg(U)}] (${I('m')} là tham số). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Khi ${I('m')} = ${sg(m0)} thì ${I('A')} ∩ ${I('B')} = (${sg(i0[0])}; ${sg(i0[1])}).`,f:`Khi ${I('m')} = ${sg(m0)} thì ${I('A')} ∩ ${I('B')} = [${sg(i0[0])}; ${sg(i0[1])}].`,why:`${I('A')} = (${sg(m0)}; ${sg(m0+k)}) nằm trong ${I('B')} nên ${I('A')} ∩ ${I('B')} = ${I('A')}.`},
    {t:`${I('A')} ⊂ ${I('B')} khi và chỉ khi ${sg(lo)} ≤ ${I('m')} ≤ ${sg(hi)}.`,f:`${I('A')} ⊂ ${I('B')} khi và chỉ khi ${sg(lo)} < ${I('m')} < ${sg(hi)}.`,why:`${I('A')} ⊂ ${I('B')} ⟺ ${I('m')} ≥ ${sg(L)} và ${I('m')} + ${k} ≤ ${sg(U)} ⟺ ${sg(lo)} ≤ ${I('m')} ≤ ${sg(hi)} (đầu mút của ${I('A')} không thuộc ${I('A')} nên được phép bằng đầu mút của ${I('B')}).`},
    {t:`${I('A')} ∩ ${I('B')} = ∅ khi và chỉ khi ${I('m')} ≤ ${sg(L-k)} hoặc ${I('m')} ≥ ${sg(U)}.`,f:`${I('A')} ∩ ${I('B')} = ∅ khi và chỉ khi ${I('m')} < ${sg(L-k)} hoặc ${I('m')} > ${sg(U)}.`,why:`${I('A')} ∩ ${I('B')} = ∅ ⟺ ${I('m')} + ${k} ≤ ${sg(L)} hoặc ${I('m')} ≥ ${sg(U)}.`},
    {t:`Có đúng ${nInt} giá trị nguyên của ${I('m')} để ${I('A')} ⊂ ${I('B')}.`,f:`Có đúng ${nInt+2} giá trị nguyên của ${I('m')} để ${I('A')} ⊂ ${I('B')}.`,why:`${I('m')} ∈ {${Array.from({length:nInt},(_,i)=>sg(lo+i)).join('; ')}}.`}],
    chk:()=>m0>=L&&m0+k<=U&&hi>=lo});
});
NCq('ds','ds10n2-6-tri',10,1,3,'VD',[5,6],r=>{
  const T=r.pick([[60,8,5,7],[60,8,3,7],[60,15,8,13],[60,16,6,14],[120,3,5,7],[120,7,8,13],[120,6,10,14],[120,5,16,19]]),[A,b,c,a]=T,p=(a+b+c)/2;
  const S=q3(b*c,4),Rr=q3(a,3),rr=q3(b*c,2*(a+b+c));
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AC')} = ${b}, ${I('AB')} = ${c} và ${ANG('BAC')} = ${A}${DEG}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('BC')} = ${a}.`,f:`${I('BC')} = ${A===60?Math.round(Math.sqrt(b*b+c*c+b*c)*100)/100:Math.round(Math.sqrt(b*b+c*c-b*c)*100)/100}.`.replace('.',',').replace(/,$/,'.').replace(/,(\d+)\.$/,',$1.'),why:`${I('BC')}${sup(2)} = ${b}${sup(2)} + ${c}${sup(2)} ${MINUS} 2·${b}·${c}·cos ${A}${DEG} = ${a*a}.`},
    {t:`Diện tích tam giác ${I('ABC')} bằng ${S}.`,f:`Diện tích tam giác ${I('ABC')} bằng ${q3(b*c,2)}.`,why:`${I('S')} = ${fr(1,2)}·${b}·${c}·sin ${A}${DEG} = ${S}.`},
    {t:`Bán kính đường tròn ngoại tiếp tam giác bằng ${Rr}.`,f:`Bán kính đường tròn ngoại tiếp tam giác bằng ${q3(a,2)}.`,why:`${I('R')} = ${fr(I('BC'),`2 sin ${A}${DEG}`)} = ${fr(a,rt(3))} = ${Rr}.`},
    {t:`Bán kính đường tròn nội tiếp tam giác bằng ${rr}.`,f:`Bán kính đường tròn nội tiếp tam giác bằng ${q3(b*c,a+b+c)}.`,why:`${I('p')} = ${fmt(p)}, ${I('r')} = ${fr(I('S'),I('p'))} = ${rr}.`}],
    chk:()=>a*a===b*b+c*c-2*b*c*(A===60?.5:-.5)});
});
NCq('ds','ds10n2-8-vec',10,1,4,'VD',[8,9],r=>{
  const [p,q]=r.pick([[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]),t=Q(p,q),u=Q(q-p,q);/* BM = t·BC */
  const cm=Q(q-p,q),gm1=Q(3*(q-p)-q,3*q),gm2=Q(3*p-q,3*q);/* GM = AM − AG */
  /* hệ số 0 thì bỏ hẳn số hạng đó */
  const hs=c=>{const h=qh([Math.abs(c[0]),c[1]]);return h==='1'?'':h},dau=c=>c[0]<0?MINUS:'';
  const vv=(c1,c2)=>!c1[0]?dau(c2)+hs(c2)+Vv('AC'):!c2[0]?dau(c1)+hs(c1)+Vv('AB'):`${dau(c1)}${hs(c1)}${Vv('AB')} ${c2[0]<0?MINUS:'+'} ${hs(c2)}${Vv('AC')}`;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có trọng tâm ${I('G')}. Điểm ${I('M')} thuộc cạnh ${I('BC')} sao cho ${I('BM')} = ${fr(p,q)}${I('BC')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${Vv('AM')} = ${vv(u,t)}.`,f:`${Vv('AM')} = ${vv(t,u)}.`,why:`${Vv('AM')} = ${Vv('AB')} + ${Vv('BM')} = ${Vv('AB')} + ${fr(p,q)}(${Vv('AC')} ${MINUS} ${Vv('AB')}) = ${vv(u,t)}.`},
    {t:`${Vv('MB')} = ${MINUS}${fr(p,q)}${Vv('BC')}.`,f:`${Vv('MB')} = ${fr(p,q)}${Vv('BC')}.`,why:`${Vv('BM')} và ${Vv('BC')} cùng hướng, ${I('BM')} = ${fr(p,q)}${I('BC')}, nên ${Vv('MB')} = ${MINUS}${fr(p,q)}${Vv('BC')}.`},
    {t:`${Vv('AG')} = ${fr(1,3)}${Vv('AB')} + ${fr(1,3)}${Vv('AC')}.`,f:`${Vv('AG')} = ${fr(1,2)}${Vv('AB')} + ${fr(1,2)}${Vv('AC')}.`,why:`${Vv('AG')} = ${fr(2,3)}${Vv('AN')} với ${I('N')} là trung điểm ${I('BC')}, ${Vv('AN')} = ${fr(1,2)}(${Vv('AB')} + ${Vv('AC')}).`},
    {t:`${Vv('GM')} = ${vv(gm1,gm2)}.`,f:`${Vv('GM')} = ${vv(gm2,gm1)}.`,why:`${Vv('GM')} = ${Vv('AM')} ${MINUS} ${Vv('AG')} = (${qh(u)} ${MINUS} ${fr(1,3)})${Vv('AB')} + (${qh(t)} ${MINUS} ${fr(1,3)})${Vv('AC')}.`}],
    chk:()=>gm1[0]*3*q===(3*(q-p)-q)*gm1[1]&&cm[0]===u[0]&&(gm1[0]!==gm2[0]||gm1[1]!==gm2[1])});
});
NCq('ds','ds10n2-13-miss',10,1,5,'VD',[12,13,14],r=>{
  for(;;){const n=r.pick([5,6,7,8]),base=Array.from({length:n-1},()=>r.int(2,10)),mu=r.int(4,8),x=mu*n-base.reduce((a,b)=>a+b,0);if(x<1||x>12)continue;
    const data=[...base,x],md=med10(data),R=Math.max(...data)-Math.min(...data),v=var10(data);if(!isInt(v*100)&&half10(v))continue;const vr=Math.round(v*100)/100;
    return mkDS(r,{stem:`Mẫu số liệu gồm ${n} giá trị: ${base.join('; ')}; ${I('x')}. Biết số trung bình của mẫu bằng ${mu}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('x')} = ${x}.`,f:`${I('x')} = ${x+1}.`,why:`${I('x')} = ${mu}·${n} ${MINUS} (${base.join(' + ')}) = ${x}.`},
      {t:`Trung vị của mẫu số liệu bằng ${fmt(md)}.`,f:`Trung vị của mẫu số liệu bằng ${fmt(md===mu?md+0.5:mu)}.`,why:`Sắp xếp: ${srt(data).join('; ')}; trung vị ${fmt(md)}.`},
      {t:`Khoảng biến thiên của mẫu số liệu bằng ${R}.`,f:`Khoảng biến thiên của mẫu số liệu bằng ${R+1}.`,why:`${Math.max(...data)} ${MINUS} ${Math.min(...data)} = ${R}.`},
      {t:`Phương sai của mẫu số liệu ${isInt(v*100)?'bằng':'xấp xỉ'} ${fmt(vr)}.`,f:`Phương sai của mẫu số liệu ${isInt(v*100)?'bằng':'xấp xỉ'} ${fmt(Math.round(v*n/(n-1)*100)/100===vr?vr+1:Math.round(v*n/(n-1)*100)/100)}.`,why:`${I('s')}${sup(2)} = ${fr(1,n)}Σ(${I('x')}${sub('i')} ${MINUS} ${mu})${sup(2)} ≈ ${fmt(vr)}.`}],
      chk:()=>mean10(data)===mu})}
});
/* ---- Tự luận ---- */
NCq('tl','tl10n2-5-tan',10,1,3,'VD',[5],r=>{
  for(;;){const [p,q,h]=r.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),obt=r.chance(.5),tn=obt?-p/q:p/q,k=r.int(1,3),m=r.nz(-3,3);if(m===0)continue;
    /* P = (k sin + cos)/(sin − m cos) = (k tan + 1)/(tan − m) */
    const num=Q(k*(obt?-p:p)+q,q),den=Q((obt?-p:p)-m*q,q);if(den[0]===0)continue;const P=Q(num[0]*den[1],num[1]*den[0]);
    return{kind:'tl',title:'Giá trị lượng giác',parts:[
      {pts:.5,html:`Cho góc ${I('α')} (0${DEG} < ${I('α')} < 180${DEG}) thoả mãn tan ${I('α')} = ${obt?MINUS:''}${fr(p,q)}. Tính sin ${I('α')} và cos ${I('α')}.`},
      {pts:.5,html:`Tính giá trị của biểu thức ${I('P')} = ${fr(`${k===1?'':k}sin ${I('α')} + cos ${I('α')}`,`sin ${I('α')} ${m<0?'+':MINUS} ${Math.abs(m)===1?'':Math.abs(m)}cos ${I('α')}`)}.`}],
      sol:[ptxt([[`1 + tan${sup(2)}${I('α')} = ${fr(1,`cos${sup(2)}${I('α')}`)} ⟹ cos${sup(2)}${I('α')} = ${fr(q*q,h*h)}; tan ${I('α')} ${obt?'< 0 nên 90° < α < 180°, cos α < 0':'> 0 nên 0° < α < 90°, cos α > 0'}.`,.25],[`cos ${I('α')} = ${obt?MINUS:''}${fr(q,h)}, sin ${I('α')} = tan ${I('α')}·cos ${I('α')} = ${fr(p,h)}.`,.25]]),
        ptxt([[`Chia cả tử và mẫu cho cos ${I('α')} ≠ 0: ${I('P')} = ${fr(`${k===1?'':k}tan ${I('α')} + 1`,`tan ${I('α')} ${m<0?'+':MINUS} ${Math.abs(m)}`)}.`,.25],[`${I('P')} = ${qh(P)}.`,.25]])],
      chk:()=>{const s=p/h,c=(obt?-1:1)*q/h;return near((k*s+c)/(s-m*c),P[0]/P[1])}}}
},{role:'a'});
NCq('tl','tl10n2-4-sens',10,1,2,'VDC',[3,4],r=>{
  for(;;){const S=lpSys(r),p=r.int(2,6),q=r.int(2,6),q2=r.int(2,9);if(p===q||q2===q)continue;
    const F=(pp,qq)=>S.V.map(([x,y])=>pp*x+qq*y),v1=F(p,q),v2=F(p,q2),M1=Math.max(...v1),M2=Math.max(...v2),i1=v1.indexOf(M1),i2=v2.indexOf(M2);
    if(v1.filter(v=>v===M1).length>1||v2.filter(v=>v===M2).length>1||i1===i2)continue;
    const pt=i=>`(${S.V[i].join('; ')})`;
    return{kind:'tl',title:'Bài toán tối ưu',parts:[
      {pts:.5,html:`Một xưởng sản xuất hai loại sản phẩm I và II. Mỗi sản phẩm loại I cần ${S.I1[0]} giờ trên máy A và ${S.I2[0]} giờ trên máy B; mỗi sản phẩm loại II cần ${S.I1[1]} giờ trên máy A và ${S.I2[1]} giờ trên máy B. Mỗi tuần máy A làm việc không quá ${S.I1[2]} giờ, máy B không quá ${S.I2[2]} giờ. Mỗi sản phẩm loại I lãi ${p} triệu đồng, loại II lãi ${q} triệu đồng. Hỏi mỗi tuần nên sản xuất bao nhiêu sản phẩm mỗi loại để tiền lãi lớn nhất?`},
      {pts:.5,html:`Do giá nguyên liệu thay đổi, tiền lãi mỗi sản phẩm loại II thành ${q2} triệu đồng (loại I giữ nguyên). Phương án sản xuất ở câu a còn tối ưu không? Tìm phương án mới và tiền lãi lớn nhất.`}],
      sol:[ptxt([[`Gọi ${I('x')}, ${I('y')} là số sản phẩm loại I, II (${I('x')}, ${I('y')} ≥ 0): ${lin3H([S.I1[0],S.I1[1]],['x','y'])} ≤ ${S.I1[2]}, ${lin3H([S.I2[0],S.I2[1]],['x','y'])} ≤ ${S.I2[2]}. Miền nghiệm là tứ giác có các đỉnh ${S.V.map((v,i)=>pt(i)).join(', ')}.`,.25],[`${I('F')} = ${p}${I('x')} + ${q}${I('y')} tại các đỉnh: ${v1.join('; ')}. Lãi lớn nhất ${M1} triệu đồng khi sản xuất ${S.V[i1][0]} sản phẩm loại I và ${S.V[i1][1]} sản phẩm loại II.`,.25]]),
        ptxt([[`${I('G')} = ${p}${I('x')} + ${q2}${I('y')} tại các đỉnh: ${v2.join('; ')}.`,.25],[`Phương án ở câu a không còn tối ưu (${I('G')}${pt(i1)} = ${v2[i1]} < ${M2}). Phương án mới: ${S.V[i2][0]} sản phẩm loại I, ${S.V[i2][1]} sản phẩm loại II, lãi lớn nhất ${M2} triệu đồng.`,.25]])],
      chk:()=>S.V.every(([x,y])=>S.I1[0]*x+S.I1[1]*y<=S.I1[2]&&S.I2[0]*x+S.I2[1]*y<=S.I2[2])}}
},{role:'b'});
NCq('tl','tl10n2-6-tri',10,1,3,'VDC',[5,6],r=>{
  const [A,b,c,a]=r.pick([[60,8,5,7],[60,8,3,7],[60,15,8,13],[60,16,6,14],[120,3,5,7],[120,7,8,13],[120,6,10,14],[120,5,16,19]]),p=(a+b+c)/2,ma2=(2*b*b+2*c*c-a*a)/4;
  return{kind:'tl',title:'Hệ thức lượng trong tam giác',parts:[
    {pts:.5,html:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm và ${ANG('BAC')} = ${A}${DEG}. Tính độ dài cạnh ${I('BC')} và diện tích tam giác ${I('ABC')}.`},
    {pts:.5,html:`Tính bán kính ${I('r')} của đường tròn nội tiếp tam giác ${I('ABC')} và độ dài đường trung tuyến ${I('AM')} (làm tròn kết quả đến hàng phần trăm).`}],
    sol:[ptxt([[`${I('BC')}${sup(2)} = ${c}${sup(2)} + ${b}${sup(2)} ${MINUS} 2·${c}·${b}·cos ${A}${DEG} = ${a*a} ⟹ ${I('BC')} = ${a} cm.`,.25],[`${I('S')} = ${fr(1,2)}·${c}·${b}·sin ${A}${DEG} = ${ncQ(b*c,4)}${rt(3)} ≈ ${fmt(ncR2(b*c*Math.sqrt(3)/4))} (cm²).`,.25]]),
      ptxt([[`${I('p')} = ${fmt(p)}; ${I('r')} = ${fr(I('S'),I('p'))} ≈ ${fmt(ncR2(b*c*Math.sqrt(3)/4/p))} cm.`,.25],[`${I('AM')}${sup(2)} = ${fr(`2(${I('AB')}${sup(2)} + ${I('AC')}${sup(2)}) ${MINUS} ${I('BC')}${sup(2)}`,4)} = ${fmt(ma2)} ⟹ ${I('AM')} ≈ ${fmt(ncR2(Math.sqrt(ma2)))} cm.`,.25]])],
    chk:()=>a*a===b*b+c*c-2*b*c*(A===60?.5:-.5)&&!half10(Math.sqrt(ma2))};
},{role:'c'});
NCq('tl','tl10n2-9-locus',10,1,4,'VDC',[8,9,10],r=>{
  const [a,b,c]=r.pick([[1,2,3],[2,1,1],[1,1,2],[3,1,2],[1,3,2],[2,3,1]]),s=a+b+c,BC=r.int(3,12)*s;
  return{kind:'tl',title:'Vectơ',parts:[
    {pts:.5,html:`Cho tam giác ${I('ABC')}. Chứng minh rằng có duy nhất điểm ${I('I')} thoả mãn ${a===1?'':a}${Vv('IA')} + ${b===1?'':b}${Vv('IB')} + ${c===1?'':c}${Vv('IC')} = ${V0} và biểu thị ${Vv('AI')} theo ${Vv('AB')}, ${Vv('AC')}.`},
    {pts:.5,html:`Biết ${I('BC')} = ${BC} cm. Tìm tập hợp các điểm ${I('M')} thoả mãn |${a===1?'':a}${Vv('MA')} + ${b===1?'':b}${Vv('MB')} + ${c===1?'':c}${Vv('MC')}| = |${Vv('MB')} ${MINUS} ${Vv('MC')}|.`}],
    sol:[ptxt([[`${a===1?'':a}${Vv('IA')} + ${b===1?'':b}(${Vv('IA')} + ${Vv('AB')}) + ${c===1?'':c}(${Vv('IA')} + ${Vv('AC')}) = ${V0} ⟺ ${s}${Vv('IA')} + ${b===1?'':b}${Vv('AB')} + ${c===1?'':c}${Vv('AC')} = ${V0}.`,.25],[`Vậy ${Vv('AI')} = ${ncQ(b,s)}${Vv('AB')} + ${ncQ(c,s)}${Vv('AC')}: điểm ${I('I')} xác định duy nhất.`,.25]]),
      ptxt([[`${a===1?'':a}${Vv('MA')} + ${b===1?'':b}${Vv('MB')} + ${c===1?'':c}${Vv('MC')} = ${s}${Vv('MI')} + (${a===1?'':a}${Vv('IA')} + ${b===1?'':b}${Vv('IB')} + ${c===1?'':c}${Vv('IC')}) = ${s}${Vv('MI')}; ${Vv('MB')} ${MINUS} ${Vv('MC')} = ${Vv('CB')}.`,.25],[`Đẳng thức ⟺ ${s}${I('MI')} = ${I('BC')} ⟺ ${I('MI')} = ${BC/s} cm. Tập hợp các điểm ${I('M')} là đường tròn tâm ${I('I')}, bán kính ${BC/s} cm.`,.25]])],
    chk:()=>isInt(BC/s)};
},{role:'b'});
NCq('tl','tl10n2-14-out',10,1,5,'VDC',[13,14],r=>{
  for(;;){const n=r.pick([9,10,11]),data=Array.from({length:n-1},()=>r.int(20,40)),out=r.int(70,95),all=srt([...data,out]),[q1,q2,q3]=quart10(all),dq=q3-q1,up=q3+1.5*dq,lo=q1-1.5*dq;
    if(!(out>up)||all.some(v=>v!==out&&(v>up||v<lo))||dq===0)continue;const rest=data,mu=mean10(rest),sd=Math.sqrt(var10(rest));if(half10(mu)||half10(sd))continue;
    return{kind:'tl',title:'Số đặc trưng của mẫu số liệu',parts:[
      {pts:.5,html:`Thời gian (phút) hoàn thành bài kiểm tra của ${n} học sinh: ${r.shuffle([...data,out]).join('; ')}. Tìm các tứ phân vị và khoảng tứ phân vị của mẫu số liệu; chỉ ra giá trị bất thường (nếu có).`},
      {pts:.5,html:`Loại bỏ giá trị bất thường, tính số trung bình và độ lệch chuẩn của mẫu số liệu còn lại (làm tròn kết quả đến hàng phần trăm).`}],
      sol:[ptxt([[`Sắp xếp: ${all.join('; ')}. ${I('Q')}${sub(1)} = ${fmt(q1)}, ${I('Q')}${sub(2)} = ${fmt(q2)}, ${I('Q')}${sub(3)} = ${fmt(q3)}; Δ${sub('Q')} = ${fmt(dq)}.`,.25],[`${I('Q')}${sub(3)} + 1,5Δ${sub('Q')} = ${fmt(up)}; ${I('Q')}${sub(1)} ${MINUS} 1,5Δ${sub('Q')} = ${fmt(lo)}. Giá trị ${out} > ${fmt(up)} là giá trị bất thường.`,.25]]),
        ptxt([[`Mẫu còn ${n-1} giá trị, số trung bình ${I('x̄')} = ${fr(rest.reduce((a,b)=>a+b,0),n-1)} ≈ ${fmt(ncR2(mu))}.`,.25],[`${I('s')}${sup(2)} = ${fr(1,n-1)}Σ${I('x')}${sub('i')}${sup(2)} ${MINUS} ${I('x̄')}${sup(2)} ≈ ${fmt(ncR2(var10(rest)))}, ${I('s')} ≈ ${fmt(ncR2(sd))}.`,.25]])],
      chk:()=>out>up}}
},{role:'c'});
NCq('tl','tl10n2-20-tan',10,2,7,'VDC',[20,21],r=>{
  for(;;){const a=r.int(-4,4),b=r.int(-4,4),R=r.pick([5,10]),[u,v]=r.pick([[3,4],[4,3],[3,-4],[4,-3]]),c0=r.int(-30,30);
    const d0=(u*a+v*b+c0)/5;if(Math.abs(d0)<=R||!isInt(d0))continue;/* d: ux + vy + c0 = 0, không cắt (C) */
    const t1=-(u*a+v*b)+5*R,t2=-(u*a+v*b)-5*R,sgn=d0>0?1:-1,far=[a+sgn*u*R/5,b+sgn*v*R/5],dmax=Math.abs(d0)+R;
    const circ=`(${I('x')} ${a<0?'+':MINUS} ${Math.abs(a)})${sup(2)} + (${I('y')} ${b<0?'+':MINUS} ${Math.abs(b)})${sup(2)} = ${R*R}`.replace(`(${I('x')} ${MINUS} 0)`,I('x')).replace(`(${I('y')} ${MINUS} 0)`,I('y'));
    const L=c=>`${lin3H([u,v],['x','y'])} ${c<0?MINUS:'+'} ${Math.abs(c)} = 0`;
    if(!isInt(far[0])||!isInt(far[1]))continue;
    return{kind:'tl',title:'Đường tròn',parts:[
      {pts:.5,html:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho đường tròn (${I('C')}): ${circ} và đường thẳng ${I('d')}: ${L(c0)}. Viết phương trình các tiếp tuyến của (${I('C')}) song song với ${I('d')}.`},
      {pts:.5,html:`Tìm điểm ${I('M')} thuộc (${I('C')}) sao cho khoảng cách từ ${I('M')} đến ${I('d')} lớn nhất và tính khoảng cách lớn nhất đó.`}],
      sol:[ptxt([[`(${I('C')}) có tâm ${I('I')}(${sg(a)}; ${sg(b)}), bán kính ${R}. Tiếp tuyến song song với ${I('d')} có dạng ${lin3H([u,v],['x','y'])} + ${I('c')} = 0 (${I('c')} ≠ ${sg(c0)}); điều kiện ${fr(`|${sg(u*a+v*b)} + ${I('c')}|`,5)} = ${R}.`,.25],[`${I('c')} = ${sg(t1)} hoặc ${I('c')} = ${sg(t2)}: hai tiếp tuyến ${L(t1)} và ${L(t2)}.`,.25]]),
        ptxt([[`${I('d')}(${I('I')}, ${I('d')}) = ${fr(`|${sg(u*a+v*b+c0)}|`,5)} = ${Math.abs(d0)} > ${R} nên ${I('d')} không cắt (${I('C')}). ${I('M')} xa ${I('d')} nhất là giao điểm của (${I('C')}) với đường thẳng qua ${I('I')} vuông góc với ${I('d')}, nằm khác phía ${I('d')} so với hình chiếu của ${I('I')}.`,.25],[`${I('M')}(${sg(far[0])}; ${sg(far[1])}), khoảng cách lớn nhất bằng ${Math.abs(d0)} + ${R} = ${dmax}.`,.25]])],
      chk:()=>near(Math.abs(u*far[0]+v*far[1]+c0)/5,dmax)&&near((far[0]-a)**2+(far[1]-b)**2,R*R)&&t1!==c0&&t2!==c0}}
},{role:'b'});
NCq('tl','tl10n2-25-team',10,2,8,'VDC',[23,24,25],r=>{
  for(;;){const nm=r.int(5,9),nf=r.int(4,8),k=r.pick([4,5]);if(nm+nf<k+3)continue;
    const all=ncC(nm+nf,k),noF=ncC(nm,k),atl=all-noF,mix=Array.from({length:k-1},(_,i)=>i+1).filter(f=>k-f>f).reduce((s,f)=>s+ncC(nf,f)*ncC(nm,k-f),0);
    return{kind:'tl',title:'Đại số tổ hợp',parts:[
      {pts:.5,html:`Một tổ có ${nm} học sinh nam và ${nf} học sinh nữ. Có bao nhiêu cách chọn ${k} học sinh để tham gia đội tình nguyện sao cho có ít nhất một học sinh nữ?`},
      {pts:.5,html:`Có bao nhiêu cách chọn ${k} học sinh sao cho có cả nam và nữ, đồng thời số học sinh nam nhiều hơn số học sinh nữ?`}],
      sol:[ptxt([[`Số cách chọn ${k} học sinh bất kì: ${CH(nm+nf,k)} = ${all}; chọn toàn nam: ${CH(nm,k)} = ${noF}.`,.25],[`Có ít nhất một nữ: ${all} ${MINUS} ${noF} = ${atl} cách.`,.25]]),
        ptxt([[`Số nữ ${I('f')} thoả mãn 1 ≤ ${I('f')} và ${k} ${MINUS} ${I('f')} > ${I('f')}: ${I('f')} ∈ {${Array.from({length:k-1},(_,i)=>i+1).filter(f=>k-f>f).join('; ')}}.`,.25],[`Số cách: ${Array.from({length:k-1},(_,i)=>i+1).filter(f=>k-f>f).map(f=>`${CH(nf,f)}·${CH(nm,k-f)}`).join(' + ')} = ${mix}.`,.25]])],
      chk:()=>{let c=0;for(let f=1;f<k;f++)if(k-f>f)c+=ncC(nf,f)*ncC(nm,k-f);return c===mix&&atl>0}}}
},{role:'a'});

/* ---------- Lớp 11: câu tự luận vận dụng cao chương II (dãy số, cấp số) và chương V (giới hạn) ---------- */
NCq('tl','tl11n3-7-ball',11,1,2,'VDC',[7],r=>{
  for(;;){const [p,d,h]=r.pick([[1,2,16],[1,2,32],[2,3,27],[2,3,54],[1,3,27],[1,3,81],[3,4,64]]),q=p/d;
    const S=[h];for(let k=2;k<=8;k++)S.push(S[k-2]+2*h*q**(k-1));
    const k=r.int(3,5);if(!isInt(S[k-1])||!isInt(S[k-2])||S[k-1]-S[k-2]<2)continue;
    const L=r.int(S[k-2]+1,S[k-1]-1),u3=h*q**3;if(!isInt(u3*100))continue;
    return{kind:'tl',title:'Cấp số nhân',parts:[
      {pts:.5,html:`Một quả bóng được thả rơi từ độ cao ${h} m. Mỗi lần chạm đất, quả bóng nảy lên đến độ cao bằng ${fr(p,d)} độ cao lần rơi ngay trước đó. Gọi ${I('u')}${sub(I('n'))} là độ cao quả bóng đạt được sau lần chạm đất thứ ${I('n')}. Chứng minh (${I('u')}${sub(I('n'))}) là cấp số nhân và tính ${I('u')}${sub(3)}.`},
      {pts:.5,html:`Tính tổng quãng đường quả bóng đã di chuyển từ lúc thả đến lúc chạm đất lần thứ ${I('n')}. Quả bóng chạm đất lần thứ mấy thì tổng quãng đường lần đầu tiên vượt quá ${L} m?`}],
      sol:[ptxt([[`${I('u')}${sub(I('n')+' + 1')} = ${fr(p,d)}${I('u')}${sub(I('n'))} nên (${I('u')}${sub(I('n'))}) là cấp số nhân có ${I('u')}${sub(1)} = ${fmt(h*q)}, công bội ${fr(p,d)}.`,.25],[`${I('u')}${sub(3)} = ${fmt(h*q)}·(${fr(p,d)})${sup(2)} = ${fmt(u3)} (m).`,.25]]),
        ptxt([[`Đến lần chạm đất thứ ${I('n')}: ${I('S')}${sub(I('n'))} = ${h} + 2(${I('u')}${sub(1)} + … + ${I('u')}${sub(I('n')+' '+MINUS+' 1')}) = ${h} + ${fmt(2*h*q/(1-q))}[1 ${MINUS} (${fr(p,d)})${sup(I('n')+' '+MINUS+' 1')}].`,.25],[`${I('S')}${sub(k-1)} = ${fmt(S[k-2])} &lt; ${L} &lt; ${I('S')}${sub(k)} = ${fmt(S[k-1])} (và ${I('S')}${sub(I('n'))} tăng), nên lần chạm đất thứ ${k}.`,.25]])],
      chk:()=>S[k-2]<L&&L<S[k-1]&&near(S[k-1],h+2*h*q/(1-q)*(1-q**(k-1)))}}
},{role:'b'});
NCq('tl','tl11n3-6-three',11,1,2,'VDC',[6,7],r=>{
  for(;;){const g=r.int(1,4),rr=r.pick([2,3]),be=r.int(0,4),al=r.int(0,5),ga=g*(rr-1)**2-al+2*be;if(ga<0||ga>15)continue;
    const m=g*rr-be,d1=m-g+al-m;/* a = g − α = m − d ⟹ d = m − g + α */
    const d=m-(g-al),d2=(al-ga)-d;if(d<=0||d2>0||m<=0)continue;
    const A2=m-d2+al,C2=m+d2+ga;if(A2===0||C2===0)continue;
    const a=m-d,c=m+d,N=r.pick([100,200,500,1000]);let n=1;while(g*(rr**n-1)/(rr-1)<=N)n++;
    const t2=[m-d2,m,m+d2];
    return{kind:'tl',title:'Cấp số cộng – cấp số nhân',parts:[
      {pts:.5,html:`Ba số có tổng bằng ${3*m} theo thứ tự lập thành một cấp số cộng có công sai dương. Nếu cộng thêm lần lượt ${al}, ${be}, ${ga} vào ba số đó thì được ba số lập thành một cấp số nhân. Tìm ba số đã cho.`},
      {pts:.5,html:`Gọi (${I('v')}${sub(I('n'))}) là cấp số nhân có ba số hạng đầu là ba số nhận được ở trên. Tìm số nguyên dương ${I('n')} nhỏ nhất sao cho ${I('v')}${sub(1)} + ${I('v')}${sub(2)} + … + ${I('v')}${sub(I('n'))} > ${N}.`}],
      sol:[ptxt([[`Số giữa bằng ${m}; ba số là ${m} ${MINUS} ${I('d')}, ${m}, ${m} + ${I('d')} (${I('d')} > 0). Ta có (${sg(m+al)} ${MINUS} ${I('d')})(${m+ga} + ${I('d')}) = ${(m+be)**2}.`,.25],[`⟺ ${I('d')}${sup(2)} ${ga-al<0?MINUS:'+'} ${Math.abs(ga-al)===1?'':Math.abs(ga-al)}${ga-al===0?'':I('d')} ${(m+be)**2-(m+al)*(m+ga)<0?MINUS:'+'} ${Math.abs((m+be)**2-(m+al)*(m+ga))} = 0 ⟺ ${I('d')} = ${d} hoặc ${I('d')} = ${sg(d2)} (loại). Ba số: ${a}; ${m}; ${c}.`.replace(` ${MINUS} 0${I('d')}`,'').replace(` + 0 = 0`,' = 0'),.25]]),
        ptxt([[`Cấp số nhân: ${g}; ${g*rr}; ${g*rr*rr}; công bội ${rr}, ${I('S')}${sub(I('n'))} = ${(()=>{const cf=Q(g,rr-1),e=`${cf[0]===1?'':cf[0]}(${rr}${sup(I('n'))} ${MINUS} 1)`;return cf[1]===1?e:fr(e,cf[1])})()}.`,.25],[`${I('S')}${sub(n-1)} = ${g*(rr**(n-1)-1)/(rr-1)} ≤ ${N} &lt; ${I('S')}${sub(n)} = ${g*(rr**n-1)/(rr-1)}, nên ${I('n')} = ${n}.`,.25]])],
      chk:()=>a+m+c===3*m&&(a+al)*(c+ga)===(m+be)**2&&(a+al)===g&&g*(rr**(n-1)-1)/(rr-1)<=N&&g*(rr**n-1)/(rr-1)>N&&(m-d2+al)*(m+d2+ga)===(m+be)**2}}
},{role:'b'});
NCq('tl','tl11n3-15-nest',11,1,5,'VDC',[15],r=>{
  const a=r.pick([2,4,6,8,10]);
  if(r.chance(.5))return{kind:'tl',title:'Cấp số nhân lùi vô hạn',parts:[
    {pts:.5,html:`Cho hình vuông thứ nhất có cạnh ${a} cm. Nối trung điểm các cạnh của nó được hình vuông thứ hai; nối trung điểm các cạnh của hình vuông thứ hai được hình vuông thứ ba; cứ tiếp tục như vậy. Tính cạnh và diện tích của hình vuông thứ ${I('n')}.`},
    {pts:.5,html:`Tính tổng diện tích và tổng chu vi của tất cả các hình vuông được tạo thành.`}],
    sol:[ptxt([[`Cạnh hình vuông sau bằng ${fr(1,rt(2))} cạnh hình vuông trước: cạnh hình thứ ${I('n')} là ${I('a')}${sub(I('n'))} = ${a}·(${fr(1,rt(2))})${sup(I('n')+' '+MINUS+' 1')} (cm).`,.25],[`Diện tích ${I('S')}${sub(I('n'))} = ${a*a}·(${fr(1,2)})${sup(I('n')+' '+MINUS+' 1')} (cm²).`,.25]]),
      ptxt([[`Tổng diện tích là tổng cấp số nhân lùi vô hạn: ${fr(a*a,`1 ${MINUS} ${fr(1,2)}`)} = ${2*a*a} (cm²).`,.25],[`Tổng chu vi: ${fr(4*a,`1 ${MINUS} ${fr(1,rt(2))}`)} = ${fr(`${4*a}${rt(2)}`,`${rt(2)} ${MINUS} 1`)} = ${4*a}(2 + ${rt(2)}) (cm).`,.25]])],
    chk:()=>near(a*a/(1-.5),2*a*a)&&near(4*a/(1-1/Math.SQRT2),4*a*(2+Math.SQRT2))};
  return{kind:'tl',title:'Cấp số nhân lùi vô hạn',parts:[
    {pts:.5,html:`Cho tam giác đều thứ nhất có cạnh ${a} cm. Nối trung điểm ba cạnh của nó được tam giác đều thứ hai; nối trung điểm ba cạnh của tam giác thứ hai được tam giác đều thứ ba; cứ tiếp tục như vậy. Tính chu vi và diện tích của tam giác thứ ${I('n')}.`},
    {pts:.5,html:`Tính tổng chu vi và tổng diện tích của tất cả các tam giác được tạo thành.`}],
    sol:[ptxt([[`Cạnh tam giác sau bằng ${fr(1,2)} cạnh tam giác trước: chu vi tam giác thứ ${I('n')} là ${I('p')}${sub(I('n'))} = ${3*a}·(${fr(1,2)})${sup(I('n')+' '+MINUS+' 1')} (cm).`,.25],[`Diện tích ${I('S')}${sub(I('n'))} = ${q3(a*a,4)}·(${fr(1,4)})${sup(I('n')+' '+MINUS+' 1')} (cm²).`,.25]]),
      ptxt([[`Tổng chu vi: ${fr(3*a,`1 ${MINUS} ${fr(1,2)}`)} = ${6*a} (cm).`,.25],[`Tổng diện tích: ${fr(q3(a*a,4),`1 ${MINUS} ${fr(1,4)}`)} = ${q3(a*a,3)} (cm²).`,.25]])],
    chk:()=>near(a*a*Math.sqrt(3)/4/(3/4),a*a*Math.sqrt(3)/3)};
},{role:'b'});

/* ---------- Lớp 12: câu tự luận vận dụng cao chương I (ứng dụng đạo hàm) ---------- */
NCq('tl','tl12n3-1-roots',12,1,1,'VDC',[1,4],r=>{
  for(;;){const k=r.pick([2,3]),c=r.int(-3,8),t=r.pick([-1,-2]),ft=t**3-3*k*t*t+c,lo=Math.max(ft,c-4*k**3),cnt=c-lo-1;if(cnt<2||ft<=c-4*k**3)continue;
    const f=`${I('x')}${sup(3)} ${MINUS} ${3*k===1?'':3*k}${I('x')}${sup(2)}${c===0?'':` ${c<0?MINUS:'+'} ${Math.abs(c)}`}`;
    return{kind:'tl',title:'Ứng dụng đạo hàm',parts:[
      {pts:.5,html:`Cho hàm số ${I('y')} = ${I('f')}(${I('x')}) = ${f}. Tìm các khoảng đơn điệu và cực trị của hàm số.`},
      {pts:.5,html:`Có bao nhiêu giá trị nguyên của tham số ${I('m')} để phương trình ${I('f')}(${I('x')}) = ${I('m')} có ba nghiệm phân biệt đều lớn hơn ${sg(t)}?`}],
      sol:[ptxt([[`${I('f')}'(${I('x')}) = 3${I('x')}${sup(2)} ${MINUS} ${6*k}${I('x')} = 0 ⟺ ${I('x')} = 0 hoặc ${I('x')} = ${2*k}. Hàm số đồng biến trên (${MINUS}∞; 0) và (${2*k}; +∞), nghịch biến trên (0; ${2*k}).`,.25],[`Cực đại ${I('f')}(0) = ${sg(c)}, cực tiểu ${I('f')}(${2*k}) = ${sg(c-4*k**3)}.`,.25]]),
        ptxt([[`Số nghiệm là số giao điểm của đồ thị với đường thẳng ${I('y')} = ${I('m')}. Ba nghiệm phân biệt ⟺ ${sg(c-4*k**3)} &lt; ${I('m')} &lt; ${sg(c)}; khi đó có một nghiệm trên (${MINUS}∞; 0), hàm đồng biến trên đó nên nghiệm này lớn hơn ${sg(t)} ⟺ ${I('m')} > ${I('f')}(${sg(t)}) = ${sg(ft)}.`,.25],[`Vậy ${sg(lo)} &lt; ${I('m')} &lt; ${sg(c)}: có ${cnt} giá trị nguyên.`,.25]])],
      chk:()=>{const nr=m=>{let n=0,prev=null;for(let x=t+1e-9;x<=2*k+12;x+=.002){const v=x**3-3*k*x*x+c-m;if(prev!==null&&Math.sign(v)!==Math.sign(prev))n++;prev=v}return n};return nr(lo+.5)===3&&nr(lo-.5)<3&&nr(c-.5)===3&&cnt===c-ft-1}}}
},{role:'b'});
NCq('tl','tl12n3-5-pipe',12,1,1,'VDC',[5],r=>{
  for(;;){const [p,q,u,v]=r.pick([[5,3,3,4],[5,4,4,3],[13,12,12,5],[13,5,5,12]]),s=r.int(1,3),w=v*s,x=u*s,L=x+r.int(1,6);/* x* = qw/√(p²−q²) */
    const cAll=p*w+q*L,cMin=p*Math.hypot(x,w)+q*(L-x);if(!isInt(cMin))continue;
    return{kind:'tl',title:'Bài toán tối ưu',parts:[
      {pts:.5,html:`Một nhà máy ở vị trí ${I('A')} bên bờ một con sông thẳng rộng ${w} km. Cần đặt đường ống dẫn nước từ ${I('A')} đến điểm ${I('B')} ở bờ bên kia; ${I('B')} cách điểm ${I('H')} đối diện với ${I('A')} một khoảng ${L} km dọc theo bờ. Đường ống đi dưới nước từ ${I('A')} đến điểm ${I('M')} ở bờ bên kia (${I('M')} nằm giữa ${I('H')} và ${I('B')}, ${I('HM')} = ${I('x')} km), rồi đi trên bờ từ ${I('M')} đến ${I('B')}. Chi phí 1 km ống dưới nước là ${p} trăm triệu đồng, trên bờ là ${q} trăm triệu đồng. Viết hàm chi phí ${I('C')}(${I('x')}) và tính chi phí khi ${I('M')} trùng ${I('H')}.`},
      {pts:.5,html:`Tìm ${I('x')} để chi phí đặt ống nhỏ nhất và tính chi phí nhỏ nhất đó.`}],
      sol:[ptxt([[`${I('C')}(${I('x')}) = ${p}${rt(`${I('x')}${sup(2)} + ${w*w}`)} + ${q}(${L} ${MINUS} ${I('x')}), 0 ≤ ${I('x')} ≤ ${L}.`,.25],[`${I('C')}(0) = ${p}·${w} + ${q}·${L} = ${cAll} (trăm triệu đồng).`,.25]]),
        ptxt([[`${I('C')}'(${I('x')}) = ${fr(`${p}${I('x')}`,rt(`${I('x')}${sup(2)} + ${w*w}`))} ${MINUS} ${q} = 0 ⟺ ${p}${I('x')} = ${q}${rt(`${I('x')}${sup(2)} + ${w*w}`)} ⟺ ${I('x')} = ${x} (${I('x')} ≥ 0).`,.25],[`${I('C')}'(${I('x')}) đổi dấu từ âm sang dương qua ${I('x')} = ${x}; so sánh ${I('C')}(0) = ${cAll}, ${I('C')}(${L}) = ${fmt(Math.round(p*Math.hypot(L,w)*100)/100)}: chi phí nhỏ nhất là ${I('C')}(${x}) = ${cMin} trăm triệu đồng khi ${I('x')} = ${x} km.`,.25]])],
      chk:()=>{let best=1e9,bx=0;for(let t=0;t<=L+1e-9;t+=.001){const C=p*Math.hypot(t,w)+q*(L-t);if(C<best){best=C;bx=t}}return near(best,cMin)&&Math.abs(bx-x)<.01&&cMin<cAll}}}
},{role:'b'});
