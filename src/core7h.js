/* ================================================================
   LỚP 7 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   cho các bài có tỉ lệ lặp dạng trên 15% (đợt 12/2026), học kì I:
   Bài 1, 3, 5, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19.
   Ghép sau core8n.js (dùng N7x, qh, REPS, lineSVG, pieSVG, MT8, SC8, TP8, D8).
   ================================================================ */
const pw7=(q,n)=>{let p=Q(1);for(let i=0;i<n;i++)p=qmul(p,q);return p};
const pqh7=q=>q[0]<0||q[1]>1?`(${qh(q)})`:qh(q);

/* ===================== Bài 1: Tập hợp các số hữu tỉ ===================== */
/* Theo tình huống mở đầu Bài 1 (SGK trang 5): chỉ số WHtR = vòng bụng : chiều cao, so với bảng ngưỡng */
const WHTR7=[[0.42,'Gầy'],[0.52,'Tốt'],[0.57,'Hơi béo'],[0.63,'Thừa cân'],[Infinity,'Béo phì']];
N7x('m7h-1-whtr',1,'TH',[1],r=>{
  const want=r.int(0,4);
  for(;;){const h=r.int(150,185),w=r.int(60,118),v=w/h;
    if(WHTR7.some(([b])=>Math.abs(v-b)<0.006))continue;
    const i=WHTR7.findIndex(([b])=>v<=b);if(i!==want)continue;const ok=WHTR7[i][1],ap=fmtAns(Math.round(v*1000)/1000);
    return mkTxt(r,{stem:`Chỉ số WHtR của một người đàn ông trưởng thành bằng tỉ số giữa số đo vòng bụng và số đo chiều cao. Theo bảng: Gầy (WHtR ≤ 0,42); Tốt (0,42 &lt; WHtR ≤ 0,52); Hơi béo (0,52 &lt; WHtR ≤ 0,57); Thừa cân (0,57 &lt; WHtR ≤ 0,63); Béo phì (WHtR > 0,63). Ông Bình cao ${h} cm, vòng bụng ${w} cm. Theo chỉ số WHtR, ông Bình thuộc nhóm`,
      correct:ok,wrongs:r.shuffle(WHTR7.map(x=>x[1]).filter(x=>x!==ok)).slice(0,3),
      sol:`WHtR = ${fr(w,h)} ≈ ${ap}. So sánh với các ngưỡng trong bảng: ${i?fmt(WHTR7[i-1][0])+' &lt; ':''}${ap}${i<4?' ≤ '+fmt(WHTR7[i][0]):''}, nên ông Bình thuộc nhóm ${ok}.`,chk:()=>i>=0})}
});
N7x('m7h-1-belong',1,'NB',[1],r=>{
  const a=r.int(1,9),b=r.pick([2,3,4,5,7]),n=r.int(2,9),t=r.chance(.6);if(gcd(a,b)!==1)return T.nlc['m7h-1-belong'].gen(r);
  const TR=[`${MINUS}${fr(a,b)} ∈ ℚ`,`${MINUS}${n} ∈ ℚ`,`0 ∈ ℚ`,`${fr(a,b)} ∉ ℤ`,`${n} ∈ ℤ`],FA=[`${MINUS}${fr(a,b)} ∈ ℤ`,`${MINUS}${n} ∉ ℚ`,`0 ∉ ℚ`,`${fr(a,b)} ∈ ℕ`,`${MINUS}${n} ∈ ℕ`];
  return mkTxt(r,{stem:`Khẳng định nào sau đây ${t?'đúng':'sai'}?`,correct:r.pick(t?TR:FA),wrongs:r.shuffle(t?FA:TR),
    sol:`ℕ ⊂ ℤ ⊂ ℚ: mọi số nguyên đều là số hữu tỉ; ${MINUS}${fr(a,b)} là số hữu tỉ nhưng không phải số nguyên.`,chk:()=>true});
});
N7x('m7h-1-axis',1,'TH',[1],r=>{
  for(;;){const b=r.pick([2,3,4,5,6,7]),a=r.nz(-4*b,4*b);if(a%b===0)continue;const lo=Math.floor(a/b),q=Q(a,b);
    const S=k=>`Giữa hai số nguyên ${sg(k)} và ${sg(k+1)}`;
    return mkTxt(r,{stem:`Trên trục số, điểm biểu diễn số hữu tỉ ${qh(q)} nằm`,correct:S(lo),wrongs:[...new Set([S(lo+1),S(lo-1),S(lo+2),S(lo-2),S(-lo-1)])].filter(x=>x!==S(lo)),
      sol:`${qh(q)} = ${fmt(Math.round(a/b*100)/100)}${Number.isInteger(a/b*100)?'':'…'}, nên ${sg(lo)} < ${qh(q)} < ${sg(lo+1)}.`,chk:()=>lo<a/b&&a/b<lo+1})}
});
N7x('m7h-1-neg',1,'NB',[1],r=>{
  const p=()=>{for(;;){const a=r.int(1,9),b=r.pick([2,3,4,5,7,8]);if(a%b)return[a,b]}},t=r.chance(.5);
  const neg=[([a,b])=>`${fr(MINUS+a,b)}`,([a,b])=>`${fr(a,MINUS+b)}`],pos=[([a,b])=>`${fr(MINUS+a,MINUS+b)}`,([a,b])=>fr(a,b)];
  const ok=r.pick(t?neg:pos)(p());
  const W2=t?[pos[0](p()),pos[1](p()),'0']:[neg[0](p()),neg[1](p()),'0'];
  return mkTxt(r,{stem:`Số hữu tỉ nào sau đây là số hữu tỉ ${t?'âm':'dương'}?`,correct:ok,wrongs:W2,
    sol:`Phân số có tử và mẫu cùng dấu là số hữu tỉ dương, khác dấu là số hữu tỉ âm; số 0 không là số hữu tỉ dương cũng không là số hữu tỉ âm.`,chk:()=>true});
});
N7x('m7h-1-max',1,'TH',[1],r=>{
  for(;;){const xs=[Q(r.nz(-9,9),r.pick([3,4,5,6,7])),Q(r.nz(-9,9),r.pick([2,3,4,8])),Q(r.int(-30,30),10),Q(r.nz(-5,5),1)];const v=xs.map(qv);if(new Set(v).size<4||xs.slice(0,2).some(q=>q[1]===1))continue;
    const t=r.chance(.5),k=v.indexOf(t?Math.max(...v):Math.min(...v)),sh=(q,i)=>i===2?dec(qv(q),1):qh(q);
    return mkTxt(r,{stem:`Số ${t?'lớn':'nhỏ'} nhất trong các số ${xs.map(sh).join('; ')} là`,correct:sh(xs[k],k),wrongs:xs.map(sh).filter((_,i)=>i!==k),
      sol:`Đưa về số thập phân: ${xs.map((q,i)=>`${sh(q,i)} ${Math.abs(qv(q)*100-Math.round(qv(q)*100))<1e-9?'=':'≈'} ${fmt(Math.round(qv(q)*100)/100)}`).join('; ')}. Số ${t?'lớn':'nhỏ'} nhất là ${sh(xs[k],k)}.`,chk:()=>true})}
});
DS7x('ds7h-1-q',1,'TH',[1],r=>{
  for(;;){const a=r.int(1,8),b=r.pick([3,5,7,9]),k=r.int(2,4),c=r.int(1,8),d=r.pick([4,6,10]);if(gcd(a,b)!==1||a*d===c*b||c%d===0)continue;
    const big=a*d>c*b;
    return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
      {t:`${fr(MINUS+a,b)} = ${fr(MINUS+a*k,b*k)}.`,f:`${fr(MINUS+a,b)} = ${fr(a*k,MINUS+b*k*k)}.`,why:`Nhân cả tử và mẫu với ${k}.`,whyF:`${fr(a*k,MINUS+b*k*k)} = ${fr(MINUS+a,b*k)} ≠ ${fr(MINUS+a,b)}.`},
      {t:`${fr(a,b)} ${big?'>':'<'} ${fr(c,d)}.`,f:`${fr(a,b)} ${big?'<':'>'} ${fr(c,d)}.`,why:`Quy đồng: ${fr(a*d,b*d)} và ${fr(c*b,b*d)}.`},
      {t:`Số đối của ${fr(MINUS+a,b)} là ${fr(a,b)}.`,f:`Số đối của ${fr(MINUS+a,b)} là ${fr(b,a)}.`,why:'Hai số đối nhau có tổng bằng 0.',whyF:`Số đối của ${fr(MINUS+a,b)} là ${fr(a,b)} (tổng hai số bằng 0); ${fr(b,a)} là số nghịch đảo của ${fr(a,b)}.`},
      {t:`Số ${dec(c/2,1)} là số hữu tỉ.`,f:`Số ${dec(c/2,1)} không phải là số hữu tỉ.`,why:`${dec(c/2,1)} = ${fr(c*5,10)} viết được dưới dạng phân số.`}],chk:()=>true})}
});
TLN7x('t7h-1-count',1,'TH',[1],r=>{
  for(;;){const b=r.pick([4,5,6,8,9,10,12]),p=Q(-r.int(1,3),1),c=r.int(1,5),d=r.pick([2,3,4]);if(c>=d||gcd(c,d)!==1)continue;
    const lo=p[0]*b,hi=c*b/d,cnt=[...Array(500).keys()].map(i=>i-250).filter(x=>x>lo&&x<hi).length;
    return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('x')} để số hữu tỉ ${fr(I('x'),b)} thoả mãn ${sg(p[0])} < ${fr(I('x'),b)} < ${fr(c,d)}?`,ans:cnt,unit:'',
      sol:`Nhân với ${b} > 0: ${sg(lo)} < x < ${Number.isInteger(hi)?hi:fr(c*b/gcd(c*b,d),d/gcd(c*b,d))}${Number.isInteger(hi)?'':`, mà ${Math.floor(hi)} < ${fr(c*b/gcd(c*b,d),d/gcd(c*b,d))} < ${Math.floor(hi)+1}`}; các số nguyên x từ ${sg(lo+1)} đến ${sg(Math.ceil(hi)-1)}: có ${cnt} số.`,chk:()=>cnt===Math.ceil(hi)-1-lo}}
});
TLN7x('t7h-1-temp',1,'VD',[2],r=>{
  const C=['Hà Nội','Sa Pa','Mộc Châu','Moscow','Seoul'],v=[r.int(5,15)*10+r.int(0,9),-r.int(1,8)*10-r.int(0,9),r.int(10,40),-r.int(50,150),r.int(-30,30)].map(x=>x/10),mx=Math.max(...v),mn=Math.min(...v),d=Math.round((mx-mn)*10)/10;
  return{kind:'tln',stem:`Nhiệt độ lúc 6 giờ sáng của một số nơi trong cùng một ngày: ${C.map((c,i)=>`${c}: ${dec(v[i],1)} °C`).join('; ')}. Nhiệt độ cao nhất hơn nhiệt độ thấp nhất bao nhiêu độ C?`,ans:d,unit:'°C',
    sol:`Cao nhất ${dec(mx,1)} °C, thấp nhất ${dec(mn,1)} °C. Hiệu: ${dec(mx,1)} − (${dec(mn,1)}) = ${dec(d,1)} (°C).`,chk:()=>Math.abs(d-(mx-mn))<1e-9&&String(d).length<=4};
});
TL7x('tl7h-1-cmp',1,'TH','alg',[1],r=>{
  for(;;){const a=r.int(2,9),b=a+r.int(1,5),c=r.int(3,9),d=c-r.int(1,c-2),e=r.int(1,9),f=r.pick([3,7,9,11]);if(gcd(a,b)!==1||gcd(c,d)!==1||gcd(e,f)!==1)continue;
    return{kind:'tl',title:'Số hữu tỉ',parts:[{pts:.5,html:`So sánh hai số hữu tỉ ${fr(a,b)} và ${fr(c,d)} (gợi ý: so sánh mỗi số với 1).`},{pts:.5,html:`Tìm số đối của các số hữu tỉ ${fr(MINUS+e,f)}; ${dec(-a/2,1)}; ${fr(c,d)} và sắp xếp ba số đối đó theo thứ tự tăng dần.`}],
      sol:[ptxt([[`${fr(a,b)} < 1 vì tử nhỏ hơn mẫu (cùng dương); ${fr(c,d)} > 1 vì tử lớn hơn mẫu.`,.25],[`Vậy ${fr(a,b)} < 1 < ${fr(c,d)}.`,.25]]),
        ptxt([[`Các số đối: ${fr(e,f)}; ${dec(a/2,1)}; ${MINUS}${fr(c,d)}.`,.25],[`Thứ tự tăng dần: ${[[e/f,fr(e,f)],[a/2,dec(a/2,1)],[-c/d,MINUS+fr(c,d)]].sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join('; ')}.`,.25]])],chk:()=>a/b<1&&c/d>1}}
});

/* ===================== Bài 3: Luỹ thừa với số mũ tự nhiên ===================== */
N7x('m7h-3-val',1,'NB',[3],r=>{
  for(;;){const a=r.int(1,5),b=r.pick([2,3,4,5]),n=r.int(2,4),s=r.chance(.6)?-1:1;if(gcd(a,b)!==1||(a**n>999)||(b**n>999))continue;const q=Q(s*a,b),v=pw7(q,n);
    return mkTxt(r,{stem:`Giá trị của ${pqh7(q)}${sup(n)} là`,correct:qh(v),wrongs:[qh(Q(-v[0],v[1])),qh(Q(s*a*n,b*n)),qh(Q(s**n*a**n,b)),qh(Q(s*a*n,b))],
      sol:`${pqh7(q)}${sup(n)} = ${fr((s<0?'(−'+a+')':a)+sup(n),b+sup(n))} = ${qh(v)}.`,chk:()=>qeq(v,Q((s*a)**n,b**n))})}
});
N7x('m7h-3-prod',1,'TH',[3],r=>{
  for(;;){const q=Q(r.nz(-5,5),r.pick([2,3,5,7])),m=r.int(2,7),n=r.int(2,7),t=r.int(0,2);if(q[1]===1||m===n||(t===1&&m<=n))continue;const B=pqh7(q);
    const C=[[`${B}${sup(m)} · ${B}${sup(n)}`,m+n,[m*n,Math.abs(m-n),m+n+1]],[`${B}${sup(m)} : ${B}${sup(n)}`,m-n,[m+n,m*n,m-n+1]],[`[${B}${sup(m)}]${sup(n)}`,m*n,[m+n,m**n,m*n+1]]][t];
    return mkTxt(r,{stem:`Viết ${C[0]} dưới dạng luỹ thừa của ${qh(q)}, ta được`,correct:`${B}${sup(C[1])}`,wrongs:C[2].filter(e=>e>0&&e!==C[1]).map(e=>`${B}${sup(e)}`).concat([`${B}${sup(C[1]+2)}`]),
      sol:['xᵐ·xⁿ = xᵐ⁺ⁿ','xᵐ : xⁿ = xᵐ⁻ⁿ (x ≠ 0, m ≥ n)','(xᵐ)ⁿ = xᵐ·ⁿ'][t]+`: kết quả ${B}${sup(C[1])}.`,chk:()=>true})}
});
TLN7x('t7h-3-findn',1,'TH',[3],r=>{
  const b=r.pick([2,3,5]),n=r.int(2,b===2?7:4),a=r.chance(.5),q=a?Q(1,b):Q(-1,b),v=pw7(q,n);
  return{kind:'tln',stem:`Tìm số tự nhiên ${I('n')} biết ${pqh7(q)}${`<sup>${I('n')}</sup>`} = ${qh(v)}.`,ans:n,unit:'',
    sol:`${qh(v)} = ${pqh7(q)}${sup(n)} nên n = ${n}.`,chk:()=>qeq(pw7(q,n),v)};
});
DS7x('ds7h-3-rules',1,'TH',[3],r=>{
  const q=Q(r.pick([1,2,4,-1,-2,-4]),r.pick([3,5,7])),m=r.int(2,5),n=r.int(2,4),B=pqh7(q),a=r.int(2,5);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${B}${sup(m)} · ${B}${sup(n)} = ${B}${sup(m+n)}.`,f:`${B}${sup(m)} · ${B}${sup(n)} = ${B}${sup(m*n)}.`,why:'Nhân hai luỹ thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ.'},
    {t:`[${B}${sup(m)}]${sup(n)} = ${B}${sup(m*n)}.`,f:`[${B}${sup(m)}]${sup(n)} = ${B}${sup(m+n)}.`,why:'Luỹ thừa của luỹ thừa: nhân các số mũ.'},
    {t:`(${MINUS}${a})${sup(2)} = ${a*a}.`,f:`(${MINUS}${a})${sup(2)} = ${MINUS}${a*a}.`,why:'Luỹ thừa bậc chẵn của số âm là số dương.'},
    {t:`${pqh7(Q(1,a))}${sup(0)} = 1.`,f:`${pqh7(Q(1,a))}${sup(0)} = 0.`,why:'Quy ước x⁰ = 1 với x ≠ 0.'}],chk:()=>true});
});
TLN7x('t7h-3-calc',1,'VD',[3],r=>{
  for(;;){const a=r.int(2,8),b=r.int(1,5),c=r.int(1,6),e=a+2*b-3*c;if(e<0||e>12)continue;const v=2**e;if(v>9999)continue;
    return{kind:'tln',stem:`Tính giá trị của biểu thức ${fr(`2${sup(a)} · 4${sup(b)}`,`8${sup(c)}`)}.`,ans:v,unit:'',
      sol:`Đưa về cùng cơ số 2: 4${sup(b)} = 2${sup(2*b)}, 8${sup(c)} = 2${sup(3*c)}. Biểu thức = 2${sup(`${a} + ${2*b} − ${3*c}`)} = 2${sup(e)} = ${v}.`,chk:()=>v*8**c===2**a*4**b}}
});

/* ===================== Bài 5: Số thập phân vô hạn tuần hoàn ===================== */
N7x('m7h-5-fin',2,'NB',[5],r=>{
  const t=r.chance(.5),F=[[1,4],[3,8],[7,20],[3,25],[9,40],[11,50],[7,16]],R=[[1,3],[5,6],[2,7],[4,9],[7,12],[1,15],[5,11]];
  const pick=L=>r.shuffle(L);const c=pick(t?F:R)[0],W=pick(t?R:F).slice(0,4);
  return mkTxt(r,{stem:`Phân số nào sau đây viết được dưới dạng số thập phân ${t?'hữu hạn':'vô hạn tuần hoàn'}?`,correct:fr(c[0],c[1]),wrongs:W.map(x=>fr(x[0],x[1])),
    sol:'Phân số tối giản với mẫu dương viết được dưới dạng số thập phân hữu hạn khi mẫu chỉ có ước nguyên tố 2 và 5; nếu mẫu có ước nguyên tố khác 2 và 5 thì viết được dưới dạng số thập phân vô hạn tuần hoàn.',chk:()=>finiteDec(Q(c[0],c[1]))===t});
});
/* Viết gọn số thập phân (p/q, 0 < p < q) bằng phép chia dài: trả về chuỗi dạng 0,3(18) */
const rep7=(p,q)=>{const seen=new Map(),ds=[];let rm=p%q,ip=Math.floor(p/q);
  while(rm&&!seen.has(rm)){seen.set(rm,ds.length);rm*=10;ds.push(Math.floor(rm/q));rm%=q}
  if(!rm)return{s:`${ip},${ds.join('')}`,fin:true};const k=seen.get(rm);
  return{s:`${ip},${ds.slice(0,k).join('')}(${ds.slice(k).join('')})`,pre:ds.slice(0,k),per:ds.slice(k),ip,fin:false}};
/* Giá trị đúng của chuỗi số thập phân "a,bc(de)" dưới dạng phân số [tử, mẫu] (để so sánh với p/q) */
const repVal7=w=>{const m=w.match(/^(\d+),(\d*)(?:\((\d+)\))?$/);const ip=+m[1],b=m[2]||'',c=m[3]||'';
  if(!c)return[ip*10**b.length+(+b||0),10**b.length];
  const den=10**b.length*(10**c.length-1),num=ip*den+(+b||0)*(10**c.length-1)+(+c);return[num,den]};
N7x('m7h-5-write',2,'TH',[5],r=>{
  for(;;){const q=r.pick([3,6,9,11,12,15,22,30,33,36,37,44,45,55]),p=r.int(1,q-1);if(gcd(p,q)!==1)continue;const R=rep7(p,q);if(R.fin)continue;
    const raw=[...R.pre,...R.per],per=R.per.join(''),pre=R.pre.join('');
    /* phương án nhiễu không được có cùng giá trị với p/q (vd 0,83(3) = 0,8(3) = 5/6 là hai phương án đúng) */
    const W=[`${R.ip},(${raw.join('')})`,`${R.ip},${raw.join('')}`,pre?`${R.ip},${pre}${per}(${per})`:`${R.ip},${per[0]}(${per.slice(1)||per})`,`${R.ip},${raw.join('')}(${per[per.length-1]})`,
      pre?`${R.ip},(${per})`:`${R.ip},${per}${per[0]}`,`${R.ip},${raw.join('')}${per}`].filter(w=>w!==R.s&&!(repVal7(w)[0]*q===repVal7(w)[1]*p));
    if(new Set(W).size<3)continue;
    return mkTxt(r,{stem:`Viết phân số ${fr(p,q)} dưới dạng số thập phân (viết gọn bằng chu kì), ta được`,correct:R.s,wrongs:[...new Set(W)],
      sol:`Đặt phép chia ${p} : ${q} = ${R.ip},${raw.join('')}${per}… Nhóm chữ số ${per} lặp lại mãi nên ${fr(p,q)} = ${R.s}.`,chk:()=>true})}
});
N7x('m7h-5-cmp',2,'TH',[5],r=>{
  const k=r.int(1,8),d=String(k),TR=[`0,(${d}) > 0,${d}${d}`,`0,(${d}) > 0,${d}`,`0,(${d}) < 0,${d}${d}${k+1}`,`0,(${d}) = ${qh(Q(k,9)).replace(/<[^>]+>/g,'')==='1'?'1':''}`].slice(0,3);
  const FA=[`0,(${d}) < 0,${d}${d}`,`0,(${d}) = 0,${d}${d}`,`0,(${d}) < 0,${d}`,`0,(${d}) > 0,${d}${d}${k+1}`];
  const t=r.chance(.6);
  return mkTxt(r,{stem:`Khẳng định nào sau đây ${t?'đúng':'sai'}?`,correct:r.pick(t?TR:FA),wrongs:r.shuffle(t?FA:TR),
    sol:`0,(${d}) = 0,${d}${d}${d}${d}… nên lớn hơn 0,${d} và 0,${d}${d} nhưng nhỏ hơn 0,${d}${d}${k+1}.`,chk:()=>true});
});
N7x('m7h-5-period',2,'NB',[5],r=>{
  const [a,b,s]=r.pick(REPS),m=s.match(/\((\d+)\)/)[1],dp=s.split(',')[1].replace(/[()]/g,''),W=[...new Set([dp,m+m,m[0]+'0',String((+m[0]+1)%10),dp.slice(0,1)])].filter(x=>x!==m);
  return mkTxt(r,{stem:`Ta có ${fr(a,b)} = ${s}. Chu kì của số thập phân vô hạn tuần hoàn này là`,correct:m,wrongs:W,
    sol:`Phần thập phân lặp lại mãi nhóm chữ số “${m}”, đó là chu kì (viết trong dấu ngoặc).`,chk:()=>true});
});
DS7x('ds7h-5-dec',2,'TH',[5],r=>{
  const [a,b,s]=r.pick(REPS.filter(x=>x[1]!==7)),f=r.pick([[3,8,'0,375'],[7,20,'0,35'],[9,25,'0,36'],[5,16,'0,3125']]),v=a/b,r2=Math.round(v*100)/100;
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${fr(a,b)} = ${s}.`,f:`${fr(a,b)} = ${s.replace(/[()]/g,'')}.`,why:`Chia ${a} cho ${b}, nhóm chữ số lặp lại mãi được viết trong ngoặc.`},
    {t:`${fr(f[0],f[1])} = ${f[2]} là số thập phân hữu hạn.`,f:`${fr(f[0],f[1])} viết được dưới dạng số thập phân vô hạn tuần hoàn.`,why:`Mẫu ${f[1]} chỉ có ước nguyên tố 2 và 5.`},
    {t:`Làm tròn ${fr(a,b)} đến hàng phần trăm được ${dec(r2,2)}.`,f:`Làm tròn ${fr(a,b)} đến hàng phần trăm được ${dec(Math.floor(v*100)/100===r2?r2+0.01:Math.floor(v*100)/100,2)}.`,why:`${fr(a,b)} = ${s} ≈ ${dec(r2,2)}.`},
    {t:'Mọi số hữu tỉ đều viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.',f:'Có số hữu tỉ không viết được dưới dạng số thập phân hữu hạn hay vô hạn tuần hoàn.',why:'Đây là kết luận trong bài học.'}],chk:()=>true});
});
TLN7x('t7h-5-round',2,'TH',[5],r=>{
  const [a,b,s]=r.pick(REPS),n=r.int(0,3),k=r.int(1,2),v=roundTo(n+a/b,k);
  return{kind:'tln',stem:`Làm tròn số ${n?n+' + ':''}${fr(a,b)}${n?` = ${n}${s.slice(1)}`:` = ${s}`} đến hàng ${k===1?'phần mười':'phần trăm'}.`,ans:v,unit:'',
    sol:`${n}${s.slice(1)} = ${dec(n+a/b,4)}… ≈ ${dec(v,k)}.`,chk:()=>String(v).length<=4};
});
TLN7x('t7h-5-digit',2,'TH',[5],r=>{
  for(;;){const a=r.int(0,9),per=[r.int(1,9),r.int(0,9),r.int(0,9)].slice(0,r.int(2,3)),n=r.int(5,20),ip=r.int(1,9);if(per.every(d=>d===per[0]))continue;
    const L=per.length,d=per[(n-2)%L];
    return{kind:'tln',stem:`Tìm chữ số thập phân thứ ${n} của số ${ip},${a}(${per.join('')}).`,ans:d,unit:'',
      sol:`${ip},${a}(${per.join('')}) = ${ip},${a}${per.join('')}${per.join('')}${per.join('')}…; sau chữ số ${a} là chu kì ${per.join('')} gồm ${L} chữ số. Chữ số thứ ${n} là chữ số thứ ${(n-2)%L+1} của chu kì: ${d}.`,chk:()=>n>=2}}
});
TL7x('tl7h-5-dec',2,'TH','alg',[5],r=>{
  const f=r.pick([[3,8],[7,20],[9,25],[11,40],[13,50],[7,16]]),[a,b,s]=r.pick(REPS),fv=f[0]/f[1],k=r.int(1,2);
  return{kind:'tl',title:'Số thập phân',parts:[{pts:.5,html:`Viết các phân số ${fr(f[0],f[1])} và ${fr(a,b)} dưới dạng số thập phân. Số nào là số thập phân hữu hạn, số nào là số thập phân vô hạn tuần hoàn?`},{pts:.5,html:`Làm tròn hai số thập phân vừa tìm được đến hàng ${k===1?'phần mười':'phần trăm'}.`}],
    sol:[ptxt([[`${fr(f[0],f[1])} = ${dec(fv,String(fv).split('.')[1].length)} (hữu hạn, vì mẫu ${f[1]} chỉ có ước nguyên tố 2 và 5).`,.25],[`${fr(a,b)} = ${s} (vô hạn tuần hoàn, vì mẫu ${b} có ước nguyên tố khác 2 và 5).`,.25]]),
      ptxt([[`${dec(fv,String(fv).split('.')[1].length)} ≈ ${dec(roundTo(fv,k),k)}.`,.25],[`${s} ≈ ${dec(roundTo(a/b,k),k)}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 6: Số vô tỉ. Căn bậc hai số học ===================== */
N7x('m7h-6-val',2,'NB',[6],r=>{
  const t=r.int(0,2),a=r.int(2,12);
  if(t===0)return mkTxt(r,{stem:`Giá trị của √${a*a} là`,correct:String(a),wrongs:[`${MINUS}${a}`,`±${a}`,String(a*a/2),String(2*a)],sol:`${a} ≥ 0 và ${a}² = ${a*a} nên √${a*a} = ${a}.`,chk:()=>true});
  if(t===1){const b=r.int(1,9);return mkTxt(r,{stem:`Giá trị của √${dec(b*b/100,2).replace(/0+$/,'').replace(/,$/,'')} là`,correct:dec(b/10,1),wrongs:[dec(b/100,2),dec(b*b/100,2),String(b),`${MINUS}${dec(b/10,1)}`],sol:`${dec(b/10,1)}² = ${dec(b*b/100,2)} nên căn bậc hai số học bằng ${dec(b/10,1)}.`,chk:()=>true})}
  const b=a+r.int(1,5);return mkTxt(r,{stem:`Giá trị của ${'√'}(${fr(a*a,b*b)}) là`,correct:qh(Q(a,b)),wrongs:[qh(Q(a*a,b)),qh(Q(a,b*b)),`${MINUS}${qh(Q(a,b))}`,qh(Q(2*a,2*b+1))],sol:`(${qh(Q(a,b))})² = ${fr(a*a,b*b)}.`,chk:()=>true});
});
N7x('m7h-6-irr',2,'TH',[6],r=>{
  const ns=[2,3,5,6,7,8,10,11,12,13,15],sq=r.int(2,9),t=r.chance(.5),ir=`√${r.pick(ns)}`,RA=[`√${sq*sq}`,`0,(${r.int(1,8)})`,fr(MINUS+r.int(1,7),r.pick([3,9,11])),dec(r.int(11,99)/10,1),`${MINUS}√${(sq+1)**2}`];
  return mkTxt(r,{stem:`Số nào sau đây là số ${t?'vô tỉ':'hữu tỉ'}?`,correct:t?ir:r.pick(RA),wrongs:t?r.shuffle(RA):[`√${r.pick(ns)}`,`${MINUS}√${r.pick([2,3,5,7])}`,`√${r.pick([10,11,13,14])}`,'π'],
    sol:`Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn, như √a với a là số tự nhiên không chính phương, hay π. Các số √${sq*sq} = ${sq}, ${MINUS}√${(sq+1)**2} = ${MINUS}${sq+1}, số thập phân hữu hạn, số thập phân vô hạn tuần hoàn, phân số đều là số hữu tỉ.`,chk:()=>true});
});
TLN7x('t7h-6-side',2,'TH',[6],r=>{
  const t=r.chance(.5);
  if(t){const a=r.int(5,40);return{kind:'tln',stem:`Một mảnh vườn hình vuông có diện tích ${a*a} m². Tính độ dài cạnh của mảnh vườn (đơn vị: m).`,ans:a,unit:'m',sol:`Cạnh = √${a*a} = ${a} (m).`,chk:()=>true}}
  for(;;){const S=r.int(10,99);if(Number.isInteger(Math.sqrt(S)))continue;const v=roundTo(Math.sqrt(S),1);
    return{kind:'tln',stem:`Một tấm bìa hình vuông có diện tích ${S} cm². Tính độ dài cạnh của tấm bìa, làm tròn đến hàng phần mười (đơn vị: cm).`,ans:v,unit:'cm',sol:`Cạnh = √${S} ≈ ${dec(Math.sqrt(S),4)}… ≈ ${dec(v,1)} (cm).`,chk:()=>String(v).length<=4}}
});
DS7x('ds7h-6-sqrt',2,'TH',[6],r=>{
  const a=r.int(3,9),b=r.int(2,6),c=r.int(1,9),m=r.pick([[3,4,5],[6,8,10],[5,12,13]]);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`√${a*a} = ${a}.`,f:`√${a*a} = ±${a}.`,why:'Căn bậc hai số học của một số không âm là số không âm.'},
    {t:`√${dec(c*c/100,2)} = ${dec(c/10,1)}.`,f:`√${dec(c*c/100,2)} = ${dec(c/100,2)}.`,why:`${dec(c/10,1)}² = ${dec(c*c/100,2)}.`},
    {t:`${MINUS}√${b*b} = ${MINUS}${b}.`,f:`√(${MINUS}${b*b}) = ${MINUS}${b}.`,why:'Số âm không có căn bậc hai số học.'},
    {t:`√(${m[0]**2} + ${m[1]**2}) = ${m[2]}.`,f:`√(${m[0]**2} + ${m[1]**2}) = ${m[0]} + ${m[1]}.`,why:`√(${m[0]**2} + ${m[1]**2}) = √${m[2]**2} = ${m[2]} ≠ ${m[0]+m[1]}.`}],chk:()=>true});
});
TLN7x('t7h-6-calc',2,'TH',[6],r=>{
  for(;;){const a=r.int(2,9),b=r.int(2,12),c=r.int(1,4),k=r.int(2,4),v=k*a-b+c*c;if(Math.abs(v)>999)continue;
    return{kind:'tln',stem:`Tính giá trị của biểu thức ${k}√${a*a} ${MINUS} √${b*b} + (√${c*c})${sup(2)}.`,ans:v,unit:'',sol:`= ${k}·${a} − ${b} + ${c}² = ${k*a} − ${b} + ${c*c} = ${sg(v)}.`,chk:()=>true}}
});

/* ===================== Bài 8: Góc ở vị trí đặc biệt, tia phân giác ===================== */
TLN7x('t7h-8-bis',3,'TH',[8],r=>{
  const a=r.int(10,34)*4;
  return{kind:'tln',stem:`Cho ${ANG('xOy')} = ${a}°, ${I('Oz')} là tia đối của tia ${I('Ox')}, ${I('Ot')} là tia phân giác của ${ANG('xOy')}. Tính số đo ${ANG('tOz')} (đơn vị: độ).`,ans:180-a/2,unit:'°',
    sol:`${ANG('xOt')} = ${a}° : 2 = ${a/2}°. Hai góc ${ANG('xOt')} và ${ANG('tOz')} kề bù nên ${ANG('tOz')} = 180° − ${a/2}° = ${180-a/2}°.`,chk:()=>true};
});
N7x('m7h-8-cross',3,'TH',[8],r=>{
  const a=r.int(5,17)*5,t=r.chance(.5);if(a===90)return T.nlc['m7h-8-cross'].gen(r);
  return mkNum(r,{stem:`Hai đường thẳng ${I('xx′')} và ${I('yy′')} cắt nhau tại ${I('O')}, ${ANG('xOy')} = ${a}°. Số đo ${t?ANG('x′Oy′'):ANG('xOy′')} là`,correct:t?a:180-a,f:x=>x+'°',cands:t?[180-a,90,2*a]:[a,90,360-a],ok:x=>x>0&&x<360,step:5,
    sol:t?`${ANG('x′Oy′')} và ${ANG('xOy')} là hai góc đối đỉnh nên bằng nhau: ${a}°.`:`${ANG('xOy′')} và ${ANG('xOy')} là hai góc kề bù: 180° − ${a}° = ${180-a}°.`,chk:()=>true});
});
DS7x('ds7h-8-ang',3,'TH',[8],r=>{
  const a=r.int(10,40)*4;if(a===90)return T.ds['ds7h-8-ang'].gen(r);
  return mkDS(r,{stem:`Cho ${ANG('AOB')} = ${a}°. Vẽ tia ${I('OC')} là tia đối của tia ${I('OA')} và tia ${I('OM')} là tia phân giác của ${ANG('AOB')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('BOC')} = ${180-a}°.`,f:`${ANG('BOC')} = ${a}°.`,why:`${ANG('AOB')} và ${ANG('BOC')} kề bù.`},
    {t:`${ANG('AOB')} và ${ANG('BOC')} là hai góc kề bù.`,f:`${ANG('AOB')} và ${ANG('BOC')} là hai góc đối đỉnh.`,why:'Hai góc có chung cạnh OB, hai cạnh còn lại là hai tia đối nhau.'},
    {t:`${ANG('MOB')} = ${a/2}°.`,f:`${ANG('MOB')} = ${a}°.`,why:'Tia phân giác chia góc thành hai góc bằng nhau.'},
    {t:`${ANG('MOC')} = ${180-a/2}°.`,f:`${ANG('MOC')} = ${180-a}°.`,why:`${ANG('AOM')} và ${ANG('MOC')} kề bù: 180° − ${a/2}°.`}],chk:()=>true});
});
TL7x('tl7h-8-cross',3,'TH','geo',[8],r=>{
  const a=r.int(8,32)*4;if(a===88||a===92)return T.tl['tl7h-8-cross'].gen(r);
  return{kind:'tl',title:'Góc đối đỉnh, kề bù',parts:[{pts:.5,html:`Hai đường thẳng ${I('xx′')} và ${I('yy′')} cắt nhau tại ${I('O')} sao cho ${ANG('xOy')} = ${a}°. Tính số đo các góc ${ANG('x′Oy′')}, ${ANG('xOy′')}, ${ANG('x′Oy')}.`},{pts:.5,html:`Vẽ tia ${I('Ot')} là tia phân giác của ${ANG('xOy')}. Tính số đo ${ANG('x′Ot')}.`}],
    sol:[ptxt([[`${ANG('x′Oy′')} = ${ANG('xOy')} = ${a}° (đối đỉnh).`,.25],[`${ANG('xOy′')} = 180° − ${a}° = ${180-a}° (kề bù); ${ANG('x′Oy')} = ${ANG('xOy′')} = ${180-a}° (đối đỉnh).`,.25]]),
      ptxt([[`${ANG('xOt')} = ${a}° : 2 = ${a/2}°.`,.25],[`${ANG('x′Ot')} = 180° − ${a/2}° = ${180-a/2}° (kề bù với ${ANG('xOt')}).`,.25]])],chk:()=>true};
});

/* ===================== Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết ===================== */
N7x('m7h-9-need',3,'TH',[9],r=>{
  const x=r.int(7,17)*5,t=r.int(0,2);if(x===90)return T.nlc['m7h-9-need'].gen(r);
  const K=['so le trong','đồng vị','trong cùng phía'][t],v=t===2?180-x:x;
  return mkNum(r,{stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} lần lượt tại ${I('A')}, ${I('B')}. Hai góc ${ANG('A')}${'<sub>1</sub>'} và ${ANG('B')}${'<sub>1</sub>'} là một cặp góc ${K}, ${ANG('A')}<sub>1</sub> = ${x}°. Để ${I('a')} ∥ ${I('b')} thì số đo ${ANG('B')}<sub>1</sub> phải bằng`,correct:v,f:z=>z+'°',cands:[180-v,90,x+10,2*x].filter(z=>z>0&&z<180),ok:z=>z>0&&z<180,step:5,
    sol:t===2?`Nếu một cặp góc trong cùng phía bù nhau thì a ∥ b: ${ANG('B')}₁ = 180° − ${x}° = ${v}°.`:`Nếu một cặp góc ${K} bằng nhau thì a ∥ b: ${ANG('B')}₁ = ${x}°.`,chk:()=>true});
});
N7x('m7h-9-perp',3,'NB',[9],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?`Hai đường thẳng phân biệt ${I('a')}, ${I('b')} cùng vuông góc với đường thẳng ${I('c')}. Khi đó`:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} và trong các góc tạo thành có một cặp góc so le trong bằng nhau. Khi đó`,correct:`${I('a')} ∥ ${I('b')}`,wrongs:[`${I('a')} ⊥ ${I('b')}`,`${I('a')} cắt ${I('b')}`,t?`${I('a')} ∥ ${I('c')}`:`${I('a')} ⊥ ${I('c')}`],
    sol:t?'Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau.':'Nếu đường thẳng c cắt hai đường thẳng a, b và trong các góc tạo thành có một cặp góc so le trong bằng nhau thì a ∥ b.',chk:()=>true});
});
TLN7x('t7h-9-x',3,'TH',[9],r=>{
  for(;;){const x=r.int(10,40),s=r.int(2,5),u=r.int(5,40),t=r.chance(.5);if(x+u>=180)continue;
    const left=`${I('x')} + ${u}`;
    if(t){const k=s*x-x-u;if(k<=0)continue;
      return{kind:'tln',stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')}. Một cặp góc so le trong có số đo là (${left})° và (${s}${I('x')} ${MINUS} ${k})°. Tìm ${I('x')} để ${I('a')} ∥ ${I('b')}.`,ans:x,unit:'',
        sol:`a ∥ b khi cặp góc so le trong bằng nhau: x + ${u} = ${s}x ${MINUS} ${k}, suy ra ${s===2?`x = ${x}`:`${s-1}x = ${u+k}, x = ${x}`}.`,chk:()=>x+u===s*x-k}}
    /* trong cùng phía: (x + u) + (s·x − k) = 180, góc thứ hai phải chứa x với hệ số khác 0 để phương trình có đúng một nghiệm */
    const k=(s+1)*x+u-180,w=s*x-k;if(k<=0||w<=0||w>=180)continue;
    return{kind:'tln',stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')}. Một cặp góc trong cùng phía có số đo là (${left})° và (${s}${I('x')} ${MINUS} ${k})°. Tìm ${I('x')} để ${I('a')} ∥ ${I('b')}.`,ans:x,unit:'',
      sol:`a ∥ b khi cặp góc trong cùng phía bù nhau: (x + ${u}) + (${s}x ${MINUS} ${k}) = 180, suy ra ${s+1}x = ${180-u+k}, x = ${x}.`,chk:()=>x+u+s*x-k===180}
  }
});
DS7x('ds7h-9-pair',3,'TH',[9],r=>{
  const a=r.int(7,17)*5;if(a===90)return T.ds['ds7h-9-pair'].gen(r);
  return mkDS(r,{stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} lần lượt tại ${I('A')}, ${I('B')}. Biết ${ANG('A')}<sub>1</sub> = ${ANG('B')}<sub>1</sub> = ${a}°, trong đó ${ANG('A')}<sub>1</sub> và ${ANG('B')}<sub>1</sub> là một cặp góc đồng vị; ${ANG('A')}<sub>2</sub> kề bù với ${ANG('A')}<sub>1</sub>. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('a')} ∥ ${I('b')}.`,f:`${I('a')} cắt ${I('b')}.`,why:'Có một cặp góc đồng vị bằng nhau.'},
    {t:`${ANG('A')}<sub>2</sub> = ${180-a}°.`,f:`${ANG('A')}<sub>2</sub> = ${a}°.`,why:'Hai góc kề bù có tổng 180°.'},
    {t:`${ANG('A')}<sub>2</sub> + ${ANG('B')}<sub>1</sub> = 180°.`,f:`${ANG('A')}<sub>2</sub> = ${ANG('B')}<sub>1</sub>.`,why:`${ANG('A')}<sub>2</sub> + ${ANG('B')}<sub>1</sub> = ${180-a}° + ${a}° = 180°.`,whyF:`${ANG('A')}<sub>2</sub> = ${180-a}° còn ${ANG('B')}<sub>1</sub> = ${a}°.`},
    {t:`Nếu thay ${ANG('B')}<sub>1</sub> = ${a+10}° thì ${I('a')} và ${I('b')} cắt nhau.`,f:`Nếu thay ${ANG('B')}<sub>1</sub> = ${a+10}° thì ${I('a')} vẫn song song với ${I('b')}.`,why:'Qua A chỉ có một đường thẳng song song với b, đó là đường thẳng tạo với c góc đồng vị bằng ∠B₁.'}],chk:()=>true});
});
TL7x('tl7h-9-prove',3,'TH','geo',[9],r=>{
  const a=r.int(7,17)*5;if(a===90)return T.tl['tl7h-9-prove'].gen(r);
  return{kind:'tl',title:'Dấu hiệu nhận biết hai đường thẳng song song',parts:[{pts:.5,html:`Cho hình vẽ: đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} lần lượt tại ${I('A')} và ${I('B')}, ${ANG('A')}<sub>1</sub> = ${a}° và ${ANG('B')}<sub>2</sub> = ${180-a}°, trong đó ${ANG('A')}<sub>1</sub> và ${ANG('B')}<sub>2</sub> là một cặp góc trong cùng phía. Chứng minh ${I('a')} ∥ ${I('b')}.`},{pts:.5,html:`Gọi ${ANG('B')}<sub>1</sub> là góc kề bù với ${ANG('B')}<sub>2</sub>. Tính ${ANG('B')}<sub>1</sub> và cho biết ${ANG('A')}<sub>1</sub>, ${ANG('B')}<sub>1</sub> là cặp góc gì.`}],
    sol:[ptxt([[`${ANG('A')}₁ + ${ANG('B')}₂ = ${a}° + ${180-a}° = 180°.`,.25],[`Một cặp góc trong cùng phía bù nhau nên a ∥ b.`,.25]]),ptxt([[`${ANG('B')}₁ = 180° − ${180-a}° = ${a}°.`,.25],[`${ANG('A')}₁ và ${ANG('B')}₁ là cặp góc so le trong, bằng nhau (${a}°).`,.25]])],chk:()=>true};
});
N7x('m7h-9-not',3,'NB',[9],r=>{
  const TR=['Có một cặp góc so le trong bằng nhau','Có một cặp góc đồng vị bằng nhau','Hai đường thẳng a, b phân biệt cùng vuông góc với c','Có một cặp góc trong cùng phía bù nhau'],FA=['Có một cặp góc so le trong bù nhau (khác 90°)','Có một cặp góc đồng vị bù nhau (khác 90°)','Có một cặp góc trong cùng phía bằng nhau (khác 90°)','Đường thẳng c cắt cả hai đường thẳng a và b'];
  return mkTxt(r,{stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')}. Điều kiện nào sau đây KHÔNG đủ để kết luận ${I('a')} ∥ ${I('b')}?`,correct:r.pick(FA),wrongs:r.shuffle(TR),
    sol:'a ∥ b nếu có một cặp góc so le trong (hoặc đồng vị) bằng nhau, hoặc một cặp góc trong cùng phía bù nhau, hoặc a, b phân biệt cùng vuông góc với c.',chk:()=>true});
});

/* ===================== Bài 11: Định lí và chứng minh định lí ===================== */
N7x('m7h-11-part',3,'NB',[11],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:`Trong định lí được phát biểu dưới dạng “Nếu … thì …”, phần nằm ${t?'giữa từ “Nếu” và từ “thì”':'sau từ “thì”'} gọi là`,correct:t?'giả thiết':'kết luận',wrongs:[t?'kết luận':'giả thiết','chứng minh','định nghĩa','tiên đề'],
    sol:'Định lí “Nếu A thì B”: A là giả thiết, B là kết luận.',chk:()=>true});
});
N7x('m7h-11-true',3,'NB',[11],r=>{
  const TR=['Hai góc đối đỉnh thì bằng nhau','Hai góc kề bù có tổng số đo bằng 180°','Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia','Tia phân giác của một góc chia góc đó thành hai góc bằng nhau'],
    FA=['Hai góc bằng nhau thì đối đỉnh','Hai góc có tổng bằng 180° thì kề bù','Hai góc chung đỉnh thì bằng nhau','Hai góc so le trong luôn bằng nhau'];
  const t=r.chance(.6);
  return mkTxt(r,{stem:`Phát biểu nào sau đây ${t?'là một định lí':'là sai (không phải định lí)'}?`,correct:r.pick(t?TR:FA),wrongs:r.shuffle(t?FA:TR),
    sol:'Định lí là khẳng định đúng được suy ra từ các khẳng định đúng đã biết. “Hai góc bằng nhau thì đối đỉnh”, “hai góc có tổng 180° thì kề bù” là sai; góc so le trong chỉ bằng nhau khi hai đường thẳng song song.',chk:()=>true});
});
N7x('m7h-11-counter',3,'TH',[11],r=>{
  const a=r.int(2,9),t=r.int(0,1);
  const C=[[`Nếu |${I('a')}| = |${I('b')}| thì ${I('a')} = ${I('b')}`,`${I('a')} = ${a}, ${I('b')} = ${MINUS}${a}`,[`${I('a')} = ${a}, ${I('b')} = ${a}`,`${I('a')} = ${MINUS}${a}, ${I('b')} = ${MINUS}${a}`,`${I('a')} = 0, ${I('b')} = 0`]],
    [`Nếu ${I('a')}${sup(2)} = ${I('b')}${sup(2)} thì ${I('a')} = ${I('b')}`,`${I('a')} = ${MINUS}${a}, ${I('b')} = ${a}`,[`${I('a')} = ${a}, ${I('b')} = ${a}`,`${I('a')} = ${a+1}, ${I('b')} = ${a+1}`,`${I('a')} = 0, ${I('b')} = 0`]]][t];
  return mkTxt(r,{stem:`Để chứng tỏ khẳng định “${C[0]}” là sai, ta có thể chọn ví dụ nào sau đây?`,correct:C[1],wrongs:C[2],
    sol:`Với ${C[1].replace(/<[^>]+>/g,'')}: giả thiết đúng nhưng kết luận sai, nên khẳng định không phải là định lí.`,chk:()=>true});
});
DS7x('ds7h-11-proof',3,'TH',[11],r=>{
  const a=r.int(8,32)*4;
  return mkDS(r,{stem:`Cho hai góc kề bù ${ANG('xOy')} và ${ANG('yOz')} với ${ANG('xOy')} = ${a}°. Gọi ${I('Om')}, ${I('On')} lần lượt là tia phân giác của ${ANG('xOy')} và ${ANG('yOz')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('yOz')} = ${180-a}°.`,f:`${ANG('yOz')} = ${a}°.`,why:'Hai góc kề bù có tổng 180°.'},
    {t:`${ANG('mOy')} = ${a/2}°.`,f:`${ANG('mOy')} = ${a}°.`,why:'Tia phân giác chia đôi góc.'},
    {t:`${ANG('mOn')} = 90°.`,f:`${ANG('mOn')} = ${a/2+10}°.`,why:`${ANG('mOn')} = ${ANG('mOy')} + ${ANG('yOn')} = ${a/2}° + ${90-a/2}° = 90°.`},
    {t:`Định lí “Hai tia phân giác của hai góc kề bù thì vuông góc với nhau” có giả thiết là “${ANG('xOy')} và ${ANG('yOz')} kề bù, ${I('Om')}, ${I('On')} là các tia phân giác”.`,f:`Định lí “Hai tia phân giác của hai góc kề bù thì vuông góc với nhau” có giả thiết là “${I('Om')} ⊥ ${I('On')}”.`,why:`${I('Om')} ⊥ ${I('On')} là kết luận.`}],chk:()=>a/2+(180-a)/2===90});
});
TLN7x('t7h-11-kb',3,'TH',[11],r=>{
  const k=r.pick([2,3,4,5,8,9]),t=r.chance(.5),y=180/(k+1);
  return{kind:'tln',stem:`Hai góc ${ANG('xOy')} và ${ANG('yOz')} kề bù, ${ANG('xOy')} = ${k}${ANG('yOz')}. Tính số đo ${t?ANG('xOy'):ANG('yOz')} (đơn vị: độ).`,ans:t?k*y:y,unit:'°',
    sol:`${ANG('xOy')} + ${ANG('yOz')} = 180° nên ${k+1}${ANG('yOz')} = 180°, ${ANG('yOz')} = ${y}°, ${ANG('xOy')} = ${k*y}°.`,chk:()=>(k+1)*y===180};
});
const THL7=[{s:'Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó cũng vuông góc với đường thẳng kia.',gt:`${I('a')} ∥ ${I('b')}, ${I('c')} ⊥ ${I('a')}`,kl:`${I('c')} ⊥ ${I('b')}`,pf:['c ⊥ a nên c cắt a, do đó c cũng cắt b (nếu không, qua giao điểm của c và a có hai đường thẳng song song với b, trái tiên đề Euclid).','a ∥ b nên góc đồng vị tạo bởi c và b bằng góc tạo bởi c và a, bằng 90°. Vậy c ⊥ b.']},
  {s:'Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chúng song song với nhau.',gt:`${I('a')} ∥ ${I('c')}, ${I('b')} ∥ ${I('c')}, ${I('a')} ≠ ${I('b')}`,kl:`${I('a')} ∥ ${I('b')}`,pf:['Giả sử a và b cắt nhau tại M. Khi đó qua M có hai đường thẳng a, b cùng song song với c.','Điều này trái với tiên đề Euclid. Vậy a ∥ b.']},
  {s:'Hai góc cùng bù với một góc thì bằng nhau.',gt:`${ANG('A')} + ${ANG('C')} = 180°, ${ANG('B')} + ${ANG('C')} = 180°`,kl:`${ANG('A')} = ${ANG('B')}`,pf:[`Từ giả thiết: ${ANG('A')} = 180° − ${ANG('C')} và ${ANG('B')} = 180° − ${ANG('C')}.`,`Suy ra ${ANG('A')} = ${ANG('B')}.`]}];
TL7x('tl7h-11-write',3,'TH','geo',[11],r=>{
  const P=r.pick(THL7);
  return{kind:'tl',title:'Định lí và chứng minh định lí',parts:[{pts:.5,html:`Cho định lí: “${P.s}” Viết giả thiết và kết luận của định lí bằng kí hiệu.`},{pts:.5,html:'Chứng minh định lí đó.'}],
    sol:[ptxt([[`GT: ${P.gt}.`,.25],[`KL: ${P.kl}.`,.25]]),ptxt([[P.pf[0],.25],[P.pf[1],.25]])],chk:()=>true};
});

/* ===================== Bài 12: Tổng các góc trong một tam giác ===================== */
N7x('m7h-12-ratio',4,'TH',[12],r=>{
  for(;;){const p=r.int(2,5),q=r.int(2,6),S=1+p+q;if(p===q||180%S)continue;const u=180/S,mx=Math.max(p,q)*u;
    return mkNum(r,{stem:`Tam giác ${I('ABC')} có ${ANG('A')} = ${p}${ANG('C')} và ${ANG('B')} = ${q}${ANG('C')}. Số đo góc lớn nhất của tam giác là`,correct:mx,f:x=>x+'°',cands:[u,Math.min(p,q)*u,90,180-mx].filter(x=>x>0&&x<180),ok:x=>x>0&&x<180,step:5,
      sol:`${ANG('A')} + ${ANG('B')} + ${ANG('C')} = 180° nên ${p}${ANG('C')} + ${q}${ANG('C')} + ${ANG('C')} = 180°, tức ${S}${ANG('C')} = 180°, ${ANG('C')} = ${u}°. Góc lớn nhất: ${Math.max(p,q)}·${u}° = ${mx}°.`,chk:()=>S*u===180})}
});
TLN7x('t7h-12-right',4,'TH',[12],r=>{
  const k=r.pick([2,4,5,9,14,17]),s=90/(k+1),t=r.chance(.5);
  return{kind:'tln',stem:`Tam giác ${I('ABC')} vuông tại ${I('A')} có ${ANG('B')} = ${k}${ANG('C')}. Tính số đo ${t?ANG('B'):ANG('C')} (đơn vị: độ).`,ans:t?k*s:s,unit:'°',
    sol:`Trong tam giác vuông, hai góc nhọn phụ nhau: ${ANG('B')} + ${ANG('C')} = 90°, nên ${k+1}${ANG('C')} = 90°, ${ANG('C')} = ${s}°, ${ANG('B')} = ${k*s}°.`,chk:()=>(k+1)*s===90};
});
TLN7x('t7h-12-adc',4,'VD',[12],r=>{
  for(;;){const B=r.int(8,20)*5,C=r.int(8,20)*5,A=180-B-C;if(A<20||A%2)continue;const v=180-C-A/2;
    return{kind:'tln',stem:`Tam giác ${I('ABC')} có ${ANG('B')} = ${B}°, ${ANG('C')} = ${C}°. Tia phân giác của ${ANG('BAC')} cắt ${I('BC')} tại ${I('D')}. Tính số đo ${ANG('ADC')} (đơn vị: độ).`,ans:v,unit:'°',
      sol:`${ANG('BAC')} = 180° − ${B}° − ${C}° = ${A}°, ${ANG('DAC')} = ${A/2}°. Trong tam giác ADC: ${ANG('ADC')} = 180° − ${C}° − ${A/2}° = ${v}°.`,chk:()=>v===B+A/2}}
});
DS7x('ds7h-12-tri',4,'TH',[12],r=>{
  for(;;){const A=r.int(6,26)*5,B=r.int(6,20)*5,C=180-A-B;if(C<15||A===90||B===90||C===90||A===B||B===C||A===C)continue;const ty=Math.max(A,B,C)>90?'tù':'nhọn';
    return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${ANG('A')} = ${A}°, ${ANG('B')} = ${B}°. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${ANG('C')} = ${C}°.`,f:`${ANG('C')} = ${C+10}°.`,why:`180° − ${A}° − ${B}° = ${C}°.`},
      {t:`Tam giác ${I('ABC')} là tam giác ${ty}.`,f:`Tam giác ${I('ABC')} là tam giác ${ty==='tù'?'nhọn':'tù'}.`,why:`Góc lớn nhất là ${Math.max(A,B,C)}°.`},
      {t:`Góc ngoài tại đỉnh ${I('C')} bằng ${A+B}°.`,f:`Góc ngoài tại đỉnh ${I('C')} bằng ${C}°.`,why:'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó.'},
      {t:`Góc lớn nhất của tam giác là góc ${['A','B','C'][[A,B,C].indexOf(Math.max(A,B,C))]}.`,f:`Góc lớn nhất của tam giác là góc ${['A','B','C'][[A,B,C].indexOf(Math.min(A,B,C))]}.`,why:`So sánh ${A}°, ${B}°, ${C}°.`}],chk:()=>A+B+C===180})}
});
TL7x('tl7h-12-diff',4,'VD','geo',[12],r=>{
  for(;;){const A=r.int(8,22)*5,d=r.int(1,8)*10,S=180-A;if((S-d)%2||S-d<=20)continue;const C=(S-d)/2,B=C+d;
    return{kind:'tl',title:'Tổng các góc trong một tam giác',parts:[{pts:.5,html:`Tam giác ${I('ABC')} có ${ANG('A')} = ${A}° và ${ANG('B')} ${MINUS} ${ANG('C')} = ${d}°. Tính số đo ${ANG('B')} và ${ANG('C')}.`},{pts:.5,html:`Tính số đo góc ngoài tại đỉnh ${I('B')} và góc ngoài tại đỉnh ${I('C')} của tam giác ${I('ABC')}.`}],
      sol:[ptxt([[`${ANG('B')} + ${ANG('C')} = 180° − ${A}° = ${S}°, ${ANG('B')} − ${ANG('C')} = ${d}°.`,.25],[`${ANG('B')} = (${S}° + ${d}°) : 2 = ${B}°; ${ANG('C')} = ${C}°.`,.25]]),
        ptxt([[`Góc ngoài tại B: 180° − ${B}° = ${180-B}° (= ${ANG('A')} + ${ANG('C')}).`,.25],[`Góc ngoài tại C: 180° − ${C}° = ${180-C}°.`,.25]])],chk:()=>A+B+C===180}}
});

/* ===================== Bài 13 – 15: Các trường hợp bằng nhau của tam giác ===================== */
N7x('m7h-13-corr',4,'NB',[13],r=>{
  const P=r.shuffle(['M','N','P']),k=r.int(0,2),S=['BC','CA','AB'][k],SD=[P[1]+P[2],P[2]+P[0],P[0]+P[1]],tgt=SD[k],j=r.int(0,2),V='ABC'[j];
  return mkTxt(r,{stem:`Cho ${I('ΔABC')} = ${I('Δ'+P.join(''))}. Khẳng định nào sau đây đúng?`,correct:`${I(S)} = ${I(tgt)}`,
    wrongs:[...[0,1,2].filter(i=>i!==k).map(i=>`${I(S)} = ${I(SD[i])}`),`${ANG(V)} = ${ANG(P[(j+1)%3])}`,`${ANG(V)} = ${ANG(P[(j+2)%3])}`],
    sol:`Thứ tự các đỉnh tương ứng: A ↔ ${P[0]}, B ↔ ${P[1]}, C ↔ ${P[2]}. Nên ${S} = ${tgt} và ${ANG(V)} = ${ANG(P[j])}.`,chk:()=>true});
});
N7x('m7h-13-angle',4,'TH',[13],r=>{
  for(;;){const a=r.int(6,22)*5,b=r.int(6,22)*5;if(a+b>=170)continue;const c=180-a-b;
    return mkNum(r,{stem:`Cho ${I('ΔABC')} = ${I('ΔDEF')}, biết ${ANG('A')} = ${a}°, ${ANG('E')} = ${b}°. Số đo ${ANG('F')} là`,correct:c,f:x=>x+'°',cands:[a,b,180-a,180-b,c+10].filter(x=>x>0&&x<180),ok:x=>x>0&&x<180,step:5,
      sol:`${ANG('D')} = ${ANG('A')} = ${a}°, nên ${ANG('F')} = 180° − ${a}° − ${b}° = ${c}°.`,chk:()=>true})}
});
TLN7x('t7h-13-x',4,'TH',[13],r=>{
  for(;;){const x=r.int(2,12),a=r.int(2,4),b=r.int(1,9),c=r.int(1,9),k=a*x+b-c;if(k<=x||k%x&&0)continue;const m=(a*x+b-c)/x;if(!Number.isInteger(m)||m===a)continue;
    return{kind:'tln',stem:`Cho ${I('ΔABC')} = ${I('ΔMNP')}, biết ${I('AB')} = ${a}${I('x')} + ${b} (cm) và ${I('MN')} = ${m}${I('x')} + ${c} (cm). Tìm ${I('x')}.`,ans:x,unit:'',
      sol:`Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau: AB = MN, ${a}x + ${b} = ${m}x + ${c}, x = ${x}.`,chk:()=>a*x+b===m*x+c}}
});
TLN7x('t7h-13-perim',4,'TH',[13],r=>{
  for(;;){const a=r.int(3,12),b=r.int(3,12),c=r.int(3,12);if(a+b<=c||a+c<=b||b+c<=a)continue;
    return{kind:'tln',stem:`Cho ${I('ΔABC')} = ${I('ΔDEF')}, biết ${I('AB')} = ${c} cm, ${I('BC')} = ${a} cm, ${I('DF')} = ${b} cm. Tính chu vi tam giác ${I('DEF')} (đơn vị: cm).`,ans:a+b+c,unit:'cm',
      sol:`DE = AB = ${c} cm, EF = BC = ${a} cm, DF = ${b} cm. Chu vi: ${c} + ${a} + ${b} = ${a+b+c} (cm).`,chk:()=>true}}
});
N7x('m7h-13-need',4,'TH',[13],r=>{
  const t=r.int(0,2),S=[['AB','MN'],['BC','NP'],['CA','PM']],k=S[t],o=S.filter((_,i)=>i!==t);
  return mkTxt(r,{stem:`Tam giác ${I('ABC')} và tam giác ${I('MNP')} có ${I(o[0][0])} = ${I(o[0][1])}, ${I(o[1][0])} = ${I(o[1][1])}. Cần thêm điều kiện nào để ${I('ΔABC')} = ${I('ΔMNP')} theo trường hợp cạnh – cạnh – cạnh?`,correct:`${I(k[0])} = ${I(k[1])}`,wrongs:[`${I(k[0])} = ${I(o[0][1])}`,`${ANG('A')} = ${ANG('M')}`,`${I(k[0])} = ${I(o[1][1])}`,`${ANG('B')} = ${ANG('N')}`],
    sol:`Trường hợp c.c.c cần ba cặp cạnh tương ứng bằng nhau; còn thiếu ${k[0]} = ${k[1]}.`,chk:()=>true});
});
DS7x('ds7h-13-ccc',4,'TH',[13],r=>{
  const a=r.int(5,12),b=r.int(3,10);
  return mkDS(r,{stem:`Cho hai điểm ${I('A')}, ${I('D')} nằm khác phía đối với đường thẳng ${I('BC')} sao cho ${I('AB')} = ${I('AC')} = ${a} cm và ${I('DB')} = ${I('DC')} = ${b} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('ΔABD')} = ${I('ΔACD')} (c.c.c).`,f:`${I('ΔABD')} = ${I('ΔADC')} (c.c.c).`,why:'AB = AC, DB = DC, AD chung; thứ tự đỉnh tương ứng A ↔ A, B ↔ C, D ↔ D.'},
    {t:`${ANG('BAD')} = ${ANG('CAD')}.`,f:`${ANG('BAD')} = ${ANG('ADC')}.`,why:'Hai góc tương ứng của hai tam giác bằng nhau.'},
    {t:`${ANG('ABD')} = ${ANG('ACD')}.`,f:`${ANG('ABD')} = ${ANG('BAD')}.`,why:'Hai góc tương ứng.'},
    {t:`Chu vi tứ giác ${I('ABDC')} bằng ${2*(a+b)} cm.`,f:`Chu vi tứ giác ${I('ABDC')} bằng ${a+b} cm.`,why:`AB + BD + DC + CA = 2·(${a} + ${b}).`}],chk:()=>true});
});
TL7x('tl7h-13-ccc',4,'VD','geo',[13],r=>{
  const a=r.int(5,15),B=r.int(10,16)*5;
  return{kind:'tl',title:'Trường hợp bằng nhau cạnh – cạnh – cạnh',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${I('AC')} = ${a} cm, ${I('M')} là trung điểm của ${I('BC')}. Chứng minh ${I('ΔAMB')} = ${I('ΔAMC')}.`},{pts:.5,html:`Biết ${ANG('ABC')} = ${B}°, tính số đo ${ANG('BAM')} và chứng minh ${I('AM')} ⊥ ${I('BC')}.`}],
    sol:[ptxt([[`Xét ΔAMB và ΔAMC: AB = AC, MB = MC (M là trung điểm BC), AM là cạnh chung.`,.25],[`Nên ΔAMB = ΔAMC (c.c.c).`,.25]]),
      ptxt([[`${ANG('AMB')} = ${ANG('AMC')} (góc tương ứng) và hai góc này kề bù nên mỗi góc bằng 90°, tức AM ⊥ BC.`,.25],[`Trong tam giác ABM vuông tại M: ${ANG('BAM')} = 90° − ${B}° = ${90-B}°.`,.25]])],chk:()=>true};
});
N7x('m7h-14-need',4,'TH',[14],r=>{
  const t=r.chance(.5);
  return t?mkTxt(r,{stem:`Tam giác ${I('ABC')} và tam giác ${I('DEF')} có ${I('AB')} = ${I('DE')}, ${ANG('B')} = ${ANG('E')}. Cần thêm điều kiện nào để ${I('ΔABC')} = ${I('ΔDEF')} theo trường hợp cạnh – góc – cạnh?`,correct:`${I('BC')} = ${I('EF')}`,wrongs:[`${I('AC')} = ${I('DF')}`,`${ANG('A')} = ${ANG('D')}`,`${ANG('C')} = ${ANG('F')}`],
      sol:'Trường hợp c.g.c cần góc xen giữa hai cạnh: góc B xen giữa AB và BC, nên cần BC = EF.',chk:()=>true})
    :mkTxt(r,{stem:`Tam giác ${I('ABC')} và tam giác ${I('DEF')} có ${I('AB')} = ${I('DE')}, ${ANG('A')} = ${ANG('D')}. Cần thêm điều kiện nào để ${I('ΔABC')} = ${I('ΔDEF')} theo trường hợp góc – cạnh – góc?`,correct:`${ANG('B')} = ${ANG('E')}`,wrongs:[`${ANG('C')} = ${ANG('F')}`,`${I('AC')} = ${I('DF')}`,`${I('BC')} = ${I('EF')}`],
      sol:'Trường hợp g.c.g cần cạnh AB và hai góc kề cạnh đó: ∠A và ∠B. Còn thiếu ∠B = ∠E.',chk:()=>true});
});
N7x('m7h-14-which',4,'NB',[13,14],r=>{
  const C=[[`${I('AB')} = ${I('DE')}, ${I('BC')} = ${I('EF')}, ${I('CA')} = ${I('FD')}`,'cạnh – cạnh – cạnh'],[`${I('AB')} = ${I('DE')}, ${ANG('B')} = ${ANG('E')}, ${I('BC')} = ${I('EF')}`,'cạnh – góc – cạnh'],[`${ANG('A')} = ${ANG('D')}, ${I('AB')} = ${I('DE')}, ${ANG('B')} = ${ANG('E')}`,'góc – cạnh – góc'],[`${I('AB')} = ${I('DE')}, ${I('AC')} = ${I('DF')}, ${ANG('B')} = ${ANG('E')}`,'Chưa đủ điều kiện để kết luận hai tam giác bằng nhau']],k=r.int(0,3);
  return mkTxt(r,{stem:`Tam giác ${I('ABC')} và tam giác ${I('DEF')} có ${C[k][0]}. Khẳng định nào sau đây đúng?`,correct:k<3?`${I('ΔABC')} = ${I('ΔDEF')} theo trường hợp ${C[k][1]}`:C[3][1],
    wrongs:[0,1,2].filter(i=>i!==k).map(i=>`${I('ΔABC')} = ${I('ΔDEF')} theo trường hợp ${C[i][1]}`).concat(k<3?[C[3][1]]:[]),
    sol:k<3?`Các yếu tố bằng nhau đúng với trường hợp ${C[k][1]}.`:'Hai cạnh và một góc không xen giữa hai cạnh đó chưa đủ để kết luận hai tam giác bằng nhau.',chk:()=>true});
});
TLN7x('t7h-14-mid',4,'TH',[14],r=>{
  const k=r.int(3,15),a=r.int(6,15)*5,t=r.chance(.5);
  return{kind:'tln',stem:`Hai đoạn thẳng ${I('AB')} và ${I('CD')} cắt nhau tại ${I('O')} là trung điểm của mỗi đoạn. Biết ${t?`${I('AC')} = ${k} cm. Tính độ dài ${I('BD')} (đơn vị: cm).`:`${ANG('OAC')} = ${a}°. Tính số đo ${ANG('OBD')} (đơn vị: độ).`}`,ans:t?k:a,unit:t?'cm':'°',
    sol:`ΔOAC = ΔOBD (c.g.c: OA = OB, ${ANG('AOC')} = ${ANG('BOD')} đối đỉnh, OC = OD) nên ${t?`BD = AC = ${k} cm`:`${ANG('OBD')} = ${ANG('OAC')} = ${a}°`}.`,chk:()=>true};
});
DS7x('ds7h-14-gcg',4,'TH',[14],r=>{
  for(;;){const m=r.int(4,12),a=r.int(6,16)*5,b=r.int(6,16)*5;if(a+b>=170||a===b)continue;
    return mkDS(r,{stem:`Tam giác ${I('ABC')} và tam giác ${I('DEF')} có ${I('AB')} = ${I('DE')} = ${m} cm, ${ANG('A')} = ${ANG('D')} = ${a}°, ${ANG('B')} = ${ANG('E')} = ${b}°. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('ΔABC')} = ${I('ΔDEF')} (g.c.g).`,f:`${I('ΔABC')} = ${I('ΔDEF')} (c.g.c).`,why:'Một cạnh và hai góc kề cạnh đó bằng nhau.'},
      {t:`${ANG('F')} = ${180-a-b}°.`,f:`${ANG('F')} = ${a+b}°.`,why:`${ANG('F')} = ${ANG('C')} = 180° − ${a}° − ${b}°.`},
      {t:`${I('BC')} = ${I('EF')}.`,f:`${I('BC')} = ${I('DF')}.`,why:'Hai cạnh tương ứng.'},
      {t:`${I('AC')} = ${I('DF')}.`,f:`${I('AC')} = ${I('EF')}.`,why:'Hai cạnh tương ứng.'}],chk:()=>true})}
});
TL7x('tl7h-14-mid',4,'VD','geo',[14],r=>{
  const k=r.int(3,12);
  return{kind:'tl',title:'Trường hợp bằng nhau cạnh – góc – cạnh',parts:[{pts:.5,html:`Hai đoạn thẳng ${I('AB')} và ${I('CD')} cắt nhau tại trung điểm ${I('O')} của mỗi đoạn. Chứng minh ${I('ΔOAC')} = ${I('ΔOBD')}.`},{pts:.5,html:`Chứng minh ${I('AC')} ∥ ${I('BD')}. Biết ${I('AC')} = ${k} cm, tính ${I('BD')}.`}],
    sol:[ptxt([[`Xét ΔOAC và ΔOBD: OA = OB, OC = OD (O là trung điểm), ${ANG('AOC')} = ${ANG('BOD')} (đối đỉnh).`,.25],[`Nên ΔOAC = ΔOBD (c.g.c).`,.25]]),
      ptxt([[`Suy ra ${ANG('OAC')} = ${ANG('OBD')}; hai góc này ở vị trí so le trong nên AC ∥ BD.`,.25],[`BD = AC = ${k} cm (cạnh tương ứng).`,.25]])],chk:()=>true};
});
TL7x('tl7h-14-bis',4,'VD','geo',[14],r=>{
  const a=r.int(10,40)*2;
  return{kind:'tl',title:'Các trường hợp bằng nhau của tam giác',parts:[{pts:.5,html:`Cho ${ANG('xOy')} = ${a}° và tia phân giác ${I('Ot')}. Lấy ${I('A')} ∈ ${I('Ox')}, ${I('B')} ∈ ${I('Oy')} sao cho ${I('OA')} = ${I('OB')}; lấy ${I('M')} trên tia ${I('Ot')}. Chứng minh ${I('ΔOAM')} = ${I('ΔOBM')}.`},{pts:.5,html:`Chứng minh ${I('MA')} = ${I('MB')} và tính số đo ${ANG('AOM')}.`}],
    sol:[ptxt([[`Xét ΔOAM và ΔOBM: OA = OB, ${ANG('AOM')} = ${ANG('BOM')} (Ot là tia phân giác), OM là cạnh chung.`,.25],[`Nên ΔOAM = ΔOBM (c.g.c).`,.25]]),ptxt([[`Suy ra MA = MB (cạnh tương ứng).`,.25],[`${ANG('AOM')} = ${a}° : 2 = ${a/2}°.`,.25]])],chk:()=>true};
});
N7x('m7h-15-which',4,'TH',[15],r=>{
  const C=[[`${I('AB')} = ${I('DE')}, ${I('AC')} = ${I('DF')}`,'hai cạnh góc vuông'],[`${I('BC')} = ${I('EF')}, ${ANG('B')} = ${ANG('E')}`,'cạnh huyền – góc nhọn'],[`${I('BC')} = ${I('EF')}, ${I('AB')} = ${I('DE')}`,'cạnh huyền – cạnh góc vuông'],[`${I('AB')} = ${I('DE')}, ${ANG('B')} = ${ANG('E')}`,'cạnh góc vuông – góc nhọn kề']],k=r.int(0,3);
  return mkTxt(r,{stem:`Tam giác ${I('ABC')} vuông tại ${I('A')} và tam giác ${I('DEF')} vuông tại ${I('D')} có ${C[k][0]}. Hai tam giác bằng nhau theo trường hợp nào?`,correct:C[k][1],wrongs:C.filter((_,i)=>i!==k).map(c=>c[1]),
    sol:`BC, EF là cạnh huyền; AB, AC, DE, DF là cạnh góc vuông. Các yếu tố đã cho ứng với trường hợp ${C[k][1]}.`,chk:()=>true});
});
N7x('m7h-15-need',4,'NB',[15],r=>{
  return mkTxt(r,{stem:`Tam giác ${I('ABC')} vuông tại ${I('A')} và tam giác ${I('DEF')} vuông tại ${I('D')} có ${I('BC')} = ${I('EF')}. Cần thêm điều kiện nào để hai tam giác bằng nhau theo trường hợp cạnh huyền – cạnh góc vuông?`,correct:`${I('AC')} = ${I('DF')}`,wrongs:[`${ANG('B')} = ${ANG('E')}`,`${I('AC')} = ${I('EF')}`,`${ANG('C')} = ${ANG('F')}`],
    sol:'Cạnh huyền BC = EF; cần thêm một cặp cạnh góc vuông tương ứng bằng nhau, chẳng hạn AC = DF.',chk:()=>true});
});
TLN7x('t7h-15-iso',4,'TH',[15,16],r=>{
  const t=r.chance(.5),k=r.int(3,15),a=r.int(10,40)*4;
  return{kind:'tln',stem:t?`Tam giác ${I('ABC')} cân tại ${I('A')}, kẻ ${I('AH')} ⊥ ${I('BC')} (${I('H')} ∈ ${I('BC')}). Biết ${I('BC')} = ${2*k} cm, tính ${I('BH')} (đơn vị: cm).`:`Tam giác ${I('ABC')} cân tại ${I('A')} có ${ANG('BAC')} = ${a}°, kẻ ${I('AH')} ⊥ ${I('BC')} (${I('H')} ∈ ${I('BC')}). Tính số đo ${ANG('BAH')} (đơn vị: độ).`,ans:t?k:a/2,unit:t?'cm':'°',
    sol:`ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông: AB = AC, AH chung) nên ${t?`HB = HC = ${2*k} : 2 = ${k} (cm)`:`${ANG('BAH')} = ${ANG('CAH')} = ${a}° : 2 = ${a/2}°`}.`,chk:()=>true};
});
TLN7x('t7h-15-perim',4,'TH',[15],r=>{
  const m=r.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);
  return{kind:'tln',stem:`Tam giác ${I('ABC')} vuông tại ${I('A')} và tam giác ${I('DEF')} vuông tại ${I('D')} có ${I('BC')} = ${I('EF')} = ${m[2]} cm, ${I('AB')} = ${I('DE')} = ${m[0]} cm. Biết ${I('AC')} = ${m[1]} cm, tính chu vi tam giác ${I('DEF')} (đơn vị: cm).`,ans:m[0]+m[1]+m[2],unit:'cm',
    sol:`ΔABC = ΔDEF (cạnh huyền – cạnh góc vuông) nên DF = AC = ${m[1]} cm. Chu vi: ${m[0]} + ${m[1]} + ${m[2]} = ${m[0]+m[1]+m[2]} (cm).`,chk:()=>m[0]**2+m[1]**2===m[2]**2};
});
DS7x('ds7h-15-iso',4,'TH',[15,16],r=>{
  const B=r.int(8,16)*5;
  return mkDS(r,{stem:`Tam giác ${I('ABC')} cân tại ${I('A')} có ${ANG('B')} = ${B}°. Kẻ ${I('AH')} ⊥ ${I('BC')} (${I('H')} ∈ ${I('BC')}). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('ΔAHB')} = ${I('ΔAHC')} (cạnh huyền – cạnh góc vuông).`,f:`${I('ΔAHB')} = ${I('ΔAHC')} (cạnh góc vuông – góc nhọn kề) vì có ${I('AH')} chung và ${ANG('B')} = ${ANG('C')}.`,why:'AB = AC (cạnh huyền), AH chung (cạnh góc vuông). Góc B không kề cạnh AH nên không dùng được trường hợp cạnh góc vuông – góc nhọn kề.'},
    {t:`${I('H')} là trung điểm của ${I('BC')}.`,f:`${I('H')} không phải là trung điểm của ${I('BC')}.`,why:'HB = HC (cạnh tương ứng).'},
    {t:`${I('AH')} là tia phân giác của ${ANG('BAC')}.`,f:`${ANG('BAH')} = 2${ANG('CAH')}.`,why:'Hai góc tương ứng bằng nhau.'},
    {t:`${ANG('BAH')} = ${90-B}°.`,f:`${ANG('BAH')} = ${180-2*B}°.`,why:`Tam giác ABH vuông tại H: 90° − ${B}°.`}],chk:()=>true});
});
TL7x('tl7h-15-dist',4,'VD','geo',[15],r=>{
  const a=r.int(10,40)*2,k=r.int(3,12);
  return{kind:'tl',title:'Các trường hợp bằng nhau của tam giác vuông',parts:[{pts:.5,html:`Cho ${ANG('xOy')} = ${a}°, ${I('M')} là một điểm trên tia phân giác ${I('Oz')} của góc đó. Kẻ ${I('MA')} ⊥ ${I('Ox')} (${I('A')} ∈ ${I('Ox')}), ${I('MB')} ⊥ ${I('Oy')} (${I('B')} ∈ ${I('Oy')}). Chứng minh ${I('ΔOAM')} = ${I('ΔOBM')}.`},{pts:.5,html:`Biết ${I('MA')} = ${k} cm, tính ${I('MB')} và số đo ${ANG('AMO')}.`}],
    sol:[ptxt([[`ΔOAM vuông tại A và ΔOBM vuông tại B có OM là cạnh huyền chung, ${ANG('AOM')} = ${ANG('BOM')} (Oz là tia phân giác).`,.25],[`Nên ΔOAM = ΔOBM (cạnh huyền – góc nhọn).`,.25]]),
      ptxt([[`MB = MA = ${k} cm (cạnh tương ứng).`,.25],[`${ANG('AOM')} = ${a/2}° nên ${ANG('AMO')} = 90° − ${a/2}° = ${90-a/2}°.`,.25]])],chk:()=>true};
});
TL7x('tl7h-15-mid',4,'VD','geo',[15],r=>({kind:'tl',title:'Các trường hợp bằng nhau của tam giác vuông',parts:[{pts:.5,html:`Cho tam giác ${I('ABC')}, ${I('M')} là trung điểm của ${I('BC')}. Kẻ ${I('BD')} và ${I('CE')} vuông góc với đường thẳng ${I('AM')} (${I('D')}, ${I('E')} thuộc đường thẳng ${I('AM')}). Chứng minh ${I('ΔBDM')} = ${I('ΔCEM')}.`},{pts:.5,html:`Chứng minh ${I('BD')} = ${I('CE')} và ${I('M')} là trung điểm của ${I('DE')}.`}],
  sol:[ptxt([[`ΔBDM vuông tại D và ΔCEM vuông tại E có MB = MC (cạnh huyền), ${ANG('BMD')} = ${ANG('CME')} (đối đỉnh).`,.25],[`Nên ΔBDM = ΔCEM (cạnh huyền – góc nhọn).`,.25]]),ptxt([[`Suy ra BD = CE (cạnh tương ứng).`,.25],[`MD = ME (cạnh tương ứng) và D, M, E thẳng hàng nên M là trung điểm DE.`,.25]])],chk:()=>true}));

/* ===================== Bài 16: Tam giác cân, đường trung trực ===================== */
TLN7x('t7h-16-ang',4,'TH',[16],r=>{
  const t=r.chance(.5);
  if(t){const B=r.int(8,17)*5;return{kind:'tln',stem:`Tam giác ${I('ABC')} cân tại ${I('A')} có ${ANG('B')} = ${B}°. Tính số đo ${ANG('A')} (đơn vị: độ).`,ans:180-2*B,unit:'°',sol:`${ANG('C')} = ${ANG('B')} = ${B}°, ${ANG('A')} = 180° − 2·${B}° = ${180-2*B}°.`,chk:()=>true}}
  const A=r.int(10,80)*2;return{kind:'tln',stem:`Tam giác ${I('ABC')} cân tại ${I('A')} có ${ANG('A')} = ${A}°. Tính số đo ${ANG('B')} (đơn vị: độ).`,ans:(180-A)/2,unit:'°',sol:`${ANG('B')} = ${ANG('C')} = (180° − ${A}°) : 2 = ${(180-A)/2}°.`,chk:()=>true};
});
TLN7x('t7h-16-perim',9,'VD',[33],r=>{
  for(;;){const a=r.int(2,10),b=r.int(2,25);if(2*a>b&&2*b>a||a===b)continue;const big=Math.max(a,b),sm=Math.min(a,b);if(2*sm>big)continue;
    return{kind:'tln',stem:`Một tam giác cân có độ dài hai cạnh là ${a} cm và ${b} cm. Tính chu vi tam giác đó (đơn vị: cm).`,ans:2*big+sm,unit:'cm',
      sol:`Nếu hai cạnh bên dài ${sm} cm thì ${sm} + ${sm} = ${2*sm} ≤ ${big}, không thoả mãn bất đẳng thức tam giác. Vậy hai cạnh bên dài ${big} cm, cạnh đáy ${sm} cm; chu vi ${2*big+sm} cm.`,chk:()=>2*sm<=big}}
});
N7x('m7h-16-perp',4,'NB',[16],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:t?`Điểm ${I('M')} nằm trên đường trung trực của đoạn thẳng ${I('AB')}. Khẳng định nào sau đây đúng?`:`Đường trung trực của đoạn thẳng ${I('AB')} là`,correct:t?`${I('MA')} = ${I('MB')}`:`đường thẳng vuông góc với ${I('AB')} tại trung điểm của ${I('AB')}`,
    wrongs:t?[`${I('MA')} = 2${I('MB')}`,`${I('MA')} ⊥ ${I('MB')}`,`${I('M')} là trung điểm của ${I('AB')}`]:[`đường thẳng đi qua trung điểm của ${I('AB')}`,`đường thẳng vuông góc với ${I('AB')} tại ${I('A')}`,`đường thẳng song song với ${I('AB')}`],
    sol:'Đường trung trực của đoạn thẳng là đường thẳng vuông góc với đoạn thẳng tại trung điểm của nó; mỗi điểm trên đường trung trực cách đều hai đầu mút.',chk:()=>true});
});
DS7x('ds7h-16-perp',4,'TH',[16],r=>{
  const k=r.int(2,9),m=r.int(k+1,15);
  return mkDS(r,{stem:`Cho đoạn thẳng ${I('AB')} = ${2*k} cm, ${I('d')} là đường trung trực của ${I('AB')}, cắt ${I('AB')} tại ${I('O')}. Lấy điểm ${I('M')} ∈ ${I('d')} (${I('M')} ≠ ${I('O')}) với ${I('MA')} = ${m} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('MB')} = ${m} cm.`,f:`${I('MB')} = ${2*m} cm.`,why:'Điểm trên đường trung trực cách đều hai đầu mút.'},
    {t:`${I('OA')} = ${k} cm.`,f:`${I('OA')} = ${2*k} cm.`,why:'O là trung điểm AB.'},
    {t:`Tam giác ${I('MAB')} cân tại ${I('M')}.`,f:`Tam giác ${I('MAB')} cân tại ${I('A')}.`,why:'MA = MB.'},
    {t:`Chu vi tam giác ${I('MAB')} bằng ${2*m+2*k} cm.`,f:`Chu vi tam giác ${I('MAB')} bằng ${m+2*k} cm.`,why:`${m} + ${m} + ${2*k}.`}],chk:()=>m>k});
});

/* ===================== Bài 17: Thu thập và phân loại dữ liệu ===================== */
N7x('m7h-17-method',5,'NB',[17],r=>{
  const [q,k]=r.pick(SC8);
  return mkTxt(r,{stem:`${q}, em nên thu thập dữ liệu bằng cách nào?`,correct:MT8[k],wrongs:r.shuffle(Object.keys(MT8).filter(x=>x!==k).map(x=>MT8[x])),
    sol:'Dữ liệu có sẵn lấy từ sách, báo, trang web; số lượng sự vật lấy bằng quan sát, đếm; ý kiến, thói quen lấy bằng phiếu hỏi, phỏng vấn; kết quả thí nghiệm lấy bằng làm thí nghiệm.',chk:()=>true});
});
const ORD7=['Mức độ hài lòng (Rất hài lòng, Hài lòng, Không hài lòng)','Xếp loại học tập (Tốt, Khá, Đạt, Chưa đạt)','Mức độ yêu thích (Rất thích, Thích, Không thích)','Cỡ áo (S, M, L, XL)'],NORD7=['Màu sắc yêu thích','Môn thể thao yêu thích','Nơi sinh của học sinh','Loại phương tiện đến trường'];
N7x('m7h-17-order',5,'TH',[17],r=>{
  const t=r.chance(.5);
  return mkTxt(r,{stem:`Dữ liệu nào sau đây là dữ liệu không là số ${t?'có thể sắp thứ tự':'không thể sắp thứ tự'}?`,correct:r.pick(t?ORD7:NORD7),wrongs:r.shuffle(t?NORD7:ORD7),
    sol:'Dữ liệu không là số có thể sắp thứ tự khi các giá trị có thứ bậc (mức độ, xếp loại, cỡ…); các tên gọi như màu sắc, môn thể thao, nơi sinh không sắp thứ tự được.',chk:()=>true});
});
N7x('m7h-17-rep',5,'TH',[17],r=>{
  const [tp,club]=r.pick(TP8);
  return mkTxt(r,{stem:`Để tìm hiểu về ${tp} của học sinh khối 7 một trường, cách chọn các bạn để hỏi nào sau đây bảo đảm tính đại diện nhất?`,correct:'Chọn ngẫu nhiên một số bạn ở mỗi lớp của khối 7',wrongs:r.shuffle([`Chỉ hỏi các bạn trong ${club}`,'Chỉ hỏi các bạn lớp 7A','Chỉ hỏi các bạn nam của khối 7','Chỉ hỏi các bạn cùng bàn']),
    sol:'Dữ liệu đại diện cho cả khối khi các bạn được hỏi có ở mọi lớp trong khối và được chọn ngẫu nhiên.',chk:()=>true});
});
DS7x('ds7h-17-survey',5,'TH',[17],r=>{
  const n=r.int(30,45),h=r.pick([30,26,40]);
  return mkDS(r,{stem:`Để tìm hiểu thời gian sử dụng điện thoại mỗi ngày (phút) và mức độ yêu thích môn Toán (Rất thích, Thích, Không thích) của học sinh khối 7, bạn Lan phát phiếu hỏi cho ${n} bạn lớp 7A. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:'Thời gian sử dụng điện thoại là dữ liệu số.',f:'Thời gian sử dụng điện thoại là dữ liệu không là số.',why:'Dữ liệu được biểu diễn bằng số (phút).'},
    {t:'Mức độ yêu thích môn Toán là dữ liệu không là số, có thể sắp thứ tự.',f:'Mức độ yêu thích môn Toán là dữ liệu số.',why:'Các mức Rất thích, Thích, Không thích có thứ bậc.'},
    {t:'Dữ liệu Lan thu được chưa đại diện cho học sinh cả khối 7.',f:'Dữ liệu Lan thu được đại diện cho học sinh cả khối 7.',why:'Lan chỉ hỏi các bạn lớp 7A.'},
    {t:`Nếu một bạn ghi thời gian sử dụng điện thoại là ${h} giờ mỗi ngày thì đó là dữ liệu không hợp lí.`,f:`Nếu một bạn ghi thời gian sử dụng điện thoại là ${h} giờ mỗi ngày thì đó vẫn là dữ liệu hợp lí.`,why:'Một ngày chỉ có 24 giờ.'}],chk:()=>true});
});
TLN7x('t7h-17-count',5,'TH',[17],r=>{
  const xs=r.shuffle([...r.shuffle(D8.dt).slice(0,r.int(1,3)),...r.shuffle(D8.rr).slice(0,r.int(1,2)),...r.shuffle(D8.lt).slice(0,r.int(1,2))]),t=r.chance(.5),v=xs.filter(x=>t?!D8.dt.includes(x):D8.dt.includes(x)).length;
  return{kind:'tln',stem:`Cho các dữ liệu sau: ${xs.map((x,i)=>`(${i+1}) ${x.charAt(0).toLowerCase()+x.slice(1)}`).join('; ')}. Có bao nhiêu dữ liệu ${t?'là số (số liệu)':'không là số'}?`,ans:v,unit:'',
    sol:`Dữ liệu ${t?'là số':'không là số'}: ${xs.filter(x=>t?!D8.dt.includes(x):D8.dt.includes(x)).map(x=>x.charAt(0).toLowerCase()+x.slice(1)).join('; ')} – có ${v} dữ liệu.`,chk:()=>v>0};
});
TLN7x('t7h-17-bad',5,'TH',[17],r=>{
  const n=r.int(8,10),k=r.int(1,3),bad=r.shuffle([11,12,15,-1,-3,20]).slice(0,k),v=r.shuffle([...Array.from({length:n-k},()=>r.int(3,10)),...bad]);
  return{kind:'tln',stem:`Bạn Minh ghi lại điểm kiểm tra môn Toán (thang điểm 10, điểm là số nguyên) của ${n} bạn trong tổ: ${v.map(sg).join('; ')}. Có bao nhiêu giá trị không hợp lí?`,ans:k,unit:'',
    sol:`Điểm phải là số nguyên từ 0 đến 10. Các giá trị ${bad.sort((a,b)=>a-b).map(sg).join('; ')} không hợp lí: có ${k} giá trị.`,chk:()=>v.filter(x=>x<0||x>10).length===k};
});
TLN7x('t7h-17-miss',5,'TH',[17],r=>{
  for(;;){const N=r.int(30,45),p=[r.int(5,15),r.int(5,15),r.int(2,10)],m=N-p[0]-p[1]-p[2];if(m<1)continue;const MV=['Đọc sách','Chơi thể thao','Vẽ tranh','Học nhạc'];
    return{kind:'tln',stem:`Lớp 7B có ${N} học sinh, mỗi bạn chọn đúng một hoạt động yêu thích. Kết quả: ${MV[0]}: ${p[0]} bạn; ${MV[1]}: ${p[1]} bạn; ${MV[2]}: ${p[2]} bạn; ${MV[3]}: ? bạn. Có bao nhiêu bạn chọn ${MV[3].toLowerCase()}?`,ans:m,unit:'bạn',
      sol:`${N} − ${p[0]} − ${p[1]} − ${p[2]} = ${m} (bạn).`,chk:()=>m+p[0]+p[1]+p[2]===N}}
});
TL7x('tl7h-17-class',5,'TH','stat',[17],r=>{
  const xs=r.shuffle([['Họ và tên','không là số, không sắp thứ tự'],['Chiều cao (cm)','là số'],['Môn học yêu thích','không là số, không sắp thứ tự'],['Số bạn thân','là số'],['Mức độ yêu thích đọc sách (Rất thích, Thích, Không thích)','không là số, có thể sắp thứ tự']]).slice(0,4),n=r.int(30,40);
  return{kind:'tl',title:'Thu thập và phân loại dữ liệu',parts:[{pts:.5,html:`Bạn Hoa lập phiếu hỏi các bạn lớp 7C (${n} học sinh) gồm các mục: ${xs.map(x=>x[0]).join('; ')}. Hãy phân loại dữ liệu của từng mục.`},{pts:.5,html:`Hoa muốn dùng kết quả để kết luận về học sinh toàn trường. Kết luận như vậy có hợp lí không? Vì sao?`}],
    sol:[ptxt([[xs.slice(0,2).map(x=>`${x[0]}: ${x[1]}`).join('; ')+'.',.25],[xs.slice(2).map(x=>`${x[0]}: ${x[1]}`).join('; ')+'.',.25]]),ptxt([[`Không hợp lí.`,.25],[`Hoa chỉ hỏi ${n} bạn lớp 7C, mẫu không đại diện cho học sinh các lớp, các khối khác.`,.25]])],chk:()=>true};
});

/* ===================== Bài 18: Biểu đồ hình quạt tròn ===================== */
const pie7=r=>{const S=r.pick(CAT_SETS),p=pctSet(r);return{S,p,items:S.names.map((n,i)=>({name:n,pct:p[i]}))}};
N7x('m7h-18-miss',5,'NB',[18],r=>{
  const {S,p,items}=pie7(r),k=r.int(0,3);
  return mkNum(r,{stem:`Kết quả khảo sát ${S.what} của học sinh lớp 7A được biểu diễn bằng biểu đồ hình quạt tròn: ${S.names.map((n,i)=>`${n}: ${i===k?'?':p[i]+'%'}`).join('; ')}. Tỉ lệ học sinh chọn “${S.names[k]}” là`,correct:p[k],f:x=>x+'%',cands:[100-p[k],p[(k+1)%4],p[k]+5,p[k]-5].filter(x=>x>0&&x<100),ok:x=>x>0&&x<100,step:5,
    sol:`Tổng các tỉ lệ bằng 100% nên tỉ lệ cần tìm là 100% − ${p.filter((_,i)=>i!==k).join('% − ')}% = ${p[k]}%.`,chk:()=>p.reduce((a,b)=>a+b,0)===100});
});
N7x('m7h-18-most',5,'NB',[18],r=>{
  const {S,p,items}=pie7(r),t=r.chance(.5),k=p.indexOf(t?Math.max(...p):Math.min(...p));
  return mkTxt(r,{stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${S.what} của học sinh khối 7.<div class="figure">${pieSVG(items)}</div>Lựa chọn được ${t?'nhiều':'ít'} bạn chọn nhất là`,correct:S.names[k],wrongs:S.names.filter((_,i)=>i!==k),
    sol:`Hình quạt ${t?'lớn':'nhỏ'} nhất ứng với “${S.names[k]}” (${p[k]}%).`,chk:()=>true});
});
TLN7x('t7h-18-diff',5,'TH',[18],r=>{
  for(;;){const {S,p,items}=pie7(r),N=r.pick([40,80,120,200,300,400]),i=r.int(0,3),j=(i+r.int(1,3))%4,v=N*Math.abs(p[i]-p[j])/100;if(!Number.isInteger(v))continue;
    return{kind:'tln',stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${S.what} của ${N} học sinh.<div class="figure">${pieSVG(items)}</div>Số học sinh chọn “${S.names[i]}” và số học sinh chọn “${S.names[j]}” chênh lệch nhau bao nhiêu bạn?`,ans:v,unit:'bạn',
      sol:`${N}·${p[i]}% = ${N*p[i]/100}; ${N}·${p[j]}% = ${N*p[j]/100}. Chênh lệch: ${v} bạn.`,chk:()=>true}}
});
TLN7x('t7h-18-total',5,'VD',[18],r=>{
  for(;;){const {S,p,items}=pie7(r),k=r.int(0,3),N=r.pick([40,60,80,120,160,200,240]),c=N*p[k]/100;if(!Number.isInteger(c))continue;
    return{kind:'tln',stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${S.what} của học sinh khối 7 một trường.<div class="figure">${pieSVG(items)}</div>Biết có ${c} học sinh chọn “${S.names[k]}”. Khối 7 của trường có bao nhiêu học sinh tham gia khảo sát?`,ans:N,unit:'học sinh',
      sol:`${c} học sinh ứng với ${p[k]}% nên tổng số học sinh là ${c} : ${p[k]}% = ${c}·100 : ${p[k]} = ${N}.`,chk:()=>N*p[k]===100*c}}
});
TLN7x('t7h-18-ratio',5,'TH',[18],r=>{
  for(;;){const {S,p,items}=pie7(r),i=r.int(0,3),j=r.int(0,3);if(i===j||p[i]%p[j])continue;const v=p[i]/p[j];if(v<2)continue;
    return{kind:'tln',stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${S.what} của học sinh lớp 7C.<div class="figure">${pieSVG(items)}</div>Số học sinh chọn “${S.names[i]}” gấp bao nhiêu lần số học sinh chọn “${S.names[j]}”?`,ans:v,unit:'lần',
      sol:`${p[i]}% : ${p[j]}% = ${v}.`,chk:()=>true}}
});
DS7x('ds7h-18-read',5,'TH',[18],r=>{
  for(;;){const {S,p,items}=pie7(r),N=r.pick([40,80,120,200]),k=r.int(0,3),mx=p.indexOf(Math.max(...p)),c=N*p[k]/100;if(!Number.isInteger(c))continue;const two=p[0]+p[1];
    return mkDS(r,{stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${S.what} của ${N} học sinh.<div class="figure">${pieSVG(items)}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Có ${c} học sinh chọn “${S.names[k]}”.`,f:`Có ${p[k]} học sinh chọn “${S.names[k]}”.`,why:`${N}·${p[k]}% = ${c}.`},
      {t:`“${S.names[mx]}” được nhiều bạn chọn nhất.`,f:`“${S.names[(mx+1)%4]}” được nhiều bạn chọn nhất.`,why:`Tỉ lệ lớn nhất là ${p[mx]}%.`},
      {t:`Tổng tỉ lệ học sinh chọn “${S.names[0]}” và “${S.names[1]}” là ${two}%.`,f:`Tổng tỉ lệ học sinh chọn “${S.names[0]}” và “${S.names[1]}” là ${100-two}%.`,why:`${p[0]}% + ${p[1]}% = ${two}%.`},
      {t:'Cả hình tròn biểu diễn 100% số học sinh được khảo sát.',f:'Cả hình tròn biểu diễn 360 học sinh được khảo sát.',why:'Hình tròn biểu diễn toàn bộ dữ liệu (100%).'}],chk:()=>true})}
});
N7x('m7h-18-fit',5,'NB',[18,19],r=>{
  const t=r.int(0,1);
  return mkTxt(r,{stem:t?'Để biểu diễn tỉ lệ phần trăm của các phần so với toàn thể (ví dụ: tỉ lệ học sinh chọn mỗi môn thể thao), nên dùng loại biểu đồ nào?':'Để biểu diễn sự thay đổi của một đại lượng theo thời gian (ví dụ: nhiệt độ các ngày trong tuần), nên dùng loại biểu đồ nào?',correct:t?'Biểu đồ hình quạt tròn':'Biểu đồ đoạn thẳng',wrongs:[t?'Biểu đồ đoạn thẳng':'Biểu đồ hình quạt tròn','Biểu đồ tranh','Bảng thống kê không có biểu đồ'],
    sol:'Biểu đồ hình quạt tròn biểu diễn tỉ lệ các phần trong tổng thể; biểu đồ đoạn thẳng biểu diễn sự thay đổi của số liệu theo thời gian.',chk:()=>true});
});
TL7x('tl7h-18-table',5,'VD','stat',[18],r=>{
  for(;;){const S=r.pick(CAT_SETS),N=r.pick([40,50,80,100,200]),p=pctSet(r),c=p.map(x=>N*x/100);if(!c.every(Number.isInteger))continue;const mx=p.indexOf(Math.max(...p));
    return{kind:'tl',title:'Biểu đồ hình quạt tròn',parts:[{pts:.5,html:`Khảo sát ${S.what} của ${N} học sinh khối 7, được kết quả: ${S.names.map((n,i)=>`${n}: ${c[i]} bạn`).join('; ')}. Tính tỉ lệ phần trăm học sinh chọn mỗi loại.`},{pts:.5,html:'Nếu biểu diễn kết quả bằng biểu đồ hình quạt tròn thì hình quạt nào lớn nhất? Hình quạt đó chiếm bao nhiêu phần của hình tròn?'}],
      sol:[ptxt([[S.names.slice(0,2).map((n,i)=>`${n}: ${c[i]} : ${N} = ${p[i]}%`).join('; ')+'.',.25],[S.names.slice(2).map((n,i)=>`${n}: ${c[i+2]} : ${N} = ${p[i+2]}%`).join('; ')+'.',.25]]),
        ptxt([[`Hình quạt lớn nhất ứng với “${S.names[mx]}”.`,.25],[`Chiếm ${p[mx]}% hình tròn.`,.25]])],chk:()=>c.reduce((a,b)=>a+b,0)===N}}
});

/* ===================== Bài 19: Biểu đồ đoạn thẳng ===================== */
const ln7=(r,add)=>{const S=r.pick(LINE_SETS.filter(x=>!add||x.add));return{S,v:distinctInts(r,S.cats.length,S.lo,S.hi)}};
const lnFig7=(S,v)=>`${S.what} được cho trong biểu đồ đoạn thẳng sau.<div class="figure">${lineSVG(S.cats,v,{unit:S.unit})}</div>`;
N7x('m7h-19-min',5,'NB',[19],r=>{
  const {S,v}=ln7(r),k=v.indexOf(Math.min(...v));
  return mkTxt(r,{stem:`${lnFig7(S,v)}Thời điểm có số liệu thấp nhất là`,correct:S.cats[k],wrongs:S.cats.filter((_,i)=>i!==k),sol:`Điểm thấp nhất của đường gấp khúc ứng với ${S.cats[k]} (${v[k]} ${S.unit}).`,chk:()=>true});
});
N7x('m7h-19-rise',5,'TH',[19],r=>{
  for(;;){const {S,v}=ln7(r),d=v.slice(1).map((x,i)=>x-v[i]),mx=Math.max(...d);if(mx<=0||d.filter(x=>x===mx).length>1)continue;const i=d.indexOf(mx),L=(j)=>`Từ ${S.cats[j]} đến ${S.cats[j+1]}`;
    return mkTxt(r,{stem:`${lnFig7(S,v)}Số liệu tăng nhiều nhất trong khoảng thời gian nào?`,correct:L(i),wrongs:d.map((_,j)=>j).filter(j=>j!==i).map(L),sol:`Mức thay đổi giữa hai thời điểm liên tiếp: ${d.map((x,j)=>`${S.cats[j]}→${S.cats[j+1]}: ${x>0?'+':''}${sg(x)}`).join('; ')}. Tăng nhiều nhất là từ ${S.cats[i]} đến ${S.cats[i+1]} (+${mx}).`,chk:()=>true})}
});
TLN7x('t7h-19-diff',5,'TH',[19],r=>{
  const {S,v}=ln7(r),i=r.int(0,S.cats.length-2),j=r.int(i+1,S.cats.length-1);
  return{kind:'tln',stem:`${lnFig7(S,v)}Số liệu tại ${S.cats[j]} ${v[j]>=v[i]?'nhiều':'ít'} hơn số liệu tại ${S.cats[i]} bao nhiêu (đơn vị: ${S.unit})?`,ans:Math.abs(v[j]-v[i]),unit:S.unit,sol:`|${v[j]} − ${v[i]}| = ${Math.abs(v[j]-v[i])} (${S.unit}).`,chk:()=>true};
});
TLN7x('t7h-19-sum',5,'TH',[19],r=>{
  const {S,v}=ln7(r,1),t=r.chance(.5),s=v.reduce((a,b)=>a+b,0);
  if(t||s%v.length)return{kind:'tln',stem:`${lnFig7(S,v)}Tính tổng các số liệu được biểu diễn trên biểu đồ (đơn vị: ${S.unit}).`,ans:s,unit:S.unit,sol:`${v.join(' + ')} = ${s} (${S.unit}).`,chk:()=>true};
  return{kind:'tln',stem:`${lnFig7(S,v)}Tính trung bình cộng của các số liệu được biểu diễn trên biểu đồ (đơn vị: ${S.unit}).`,ans:s/v.length,unit:S.unit,sol:`(${v.join(' + ')}) : ${v.length} = ${s/v.length} (${S.unit}).`,chk:()=>true};
});
TLN7x('t7h-19-down',5,'TH',[19],r=>{
  for(;;){const {S,v}=ln7(r),n=v.slice(1).filter((x,i)=>x<v[i]).length;if(!n)continue;
    return{kind:'tln',stem:`${lnFig7(S,v)}Có bao nhiêu lần số liệu giảm so với thời điểm liền trước?`,ans:n,unit:'',sol:`So sánh từng cặp thời điểm liên tiếp: có ${n} lần đường gấp khúc đi xuống.`,chk:()=>true}}
});
DS7x('ds7h-19-read',5,'TH',[19],r=>{
  for(;;){const {S,v}=ln7(r),mx=Math.max(...v),mn=Math.min(...v),i=v.indexOf(mx),j=v.indexOf(mn),inc=v[v.length-1]>v[0];
    return mkDS(r,{stem:`${lnFig7(S,v)}Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Số liệu cao nhất là ${mx} ${S.unit} tại ${S.cats[i]}.`,f:`Số liệu cao nhất là ${mx} ${S.unit} tại ${S.cats[j]}.`,why:'Đọc điểm cao nhất của đường gấp khúc.'},
      {t:`Hiệu giữa số liệu cao nhất và thấp nhất là ${mx-mn} ${S.unit}.`,f:`Hiệu giữa số liệu cao nhất và thấp nhất là ${mx+mn} ${S.unit}.`,why:`${mx} − ${mn} = ${mx-mn}.`},
      {t:`Số liệu tại ${S.cats[S.cats.length-1]} ${inc?'cao':'thấp'} hơn số liệu tại ${S.cats[0]}.`,f:`Số liệu tại ${S.cats[S.cats.length-1]} ${inc?'thấp':'cao'} hơn số liệu tại ${S.cats[0]}.`,why:`${v[v.length-1]} so với ${v[0]}.`},
      {t:`Số liệu tại ${S.cats[1]} là ${v[1]} ${S.unit}.`,f:`Số liệu tại ${S.cats[1]} là ${v[2]} ${S.unit}.`,why:'Đọc giá trị ghi trên điểm tương ứng.'}],chk:()=>true})}
});
TL7x('tl7h-19-line',5,'VD','stat',[19],r=>{
  const {S,v}=ln7(r,1),mx=Math.max(...v),mn=Math.min(...v),d=v.slice(1).map((x,i)=>x-v[i]),up=d.filter(x=>x>0).length,s=v.reduce((a,b)=>a+b,0);
  return{kind:'tl',title:'Biểu đồ đoạn thẳng',parts:[{pts:.5,html:`${lnFig7(S,v)}Lập bảng thống kê biểu diễn dữ liệu trên biểu đồ và tính tổng các số liệu.`},{pts:.5,html:'Nhận xét: số liệu cao nhất, thấp nhất ở thời điểm nào? Có bao nhiêu lần số liệu tăng so với thời điểm liền trước?'}],
    sol:[ptxt([[S.cats.map((c,i)=>`${c}: ${v[i]}`).join('; ')+` (${S.unit}).`,.25],[`Tổng: ${s} ${S.unit}.`,.25]]),ptxt([[`Cao nhất ${mx} ${S.unit} tại ${S.cats[v.indexOf(mx)]}; thấp nhất ${mn} ${S.unit} tại ${S.cats[v.indexOf(mn)]}.`,.25],[`Có ${up} lần số liệu tăng so với thời điểm liền trước.`,.25]])],chk:()=>true};
});
N7x('m7h-19-pct',5,'VD',[19],r=>{
  for(;;){const {S,v}=ln7(r,1),i=r.int(0,S.cats.length-2),j=i+1,p=(v[j]-v[i])/v[i]*100;if(!Number.isInteger(p)||p<=0||p>150)continue;
    return mkNum(r,{stem:`${lnFig7(S,v)}Số liệu tại ${S.cats[j]} tăng bao nhiêu phần trăm so với ${S.cats[i]}?`,correct:p,f:x=>x+'%',cands:[v[j]-v[i],Math.round((v[j]-v[i])/v[j]*100),p+10,100+p].filter(x=>x>0&&x!==p),ok:x=>x>0,
      sol:`(${v[j]} − ${v[i]}) : ${v[i]} = ${fmt((v[j]-v[i])/v[i])} = ${p}%.`,chk:()=>true})}
});
