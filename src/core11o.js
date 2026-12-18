/* ================================================================
   LỚP 11 – phiếu bài tập theo bài: bổ sung dạng cho các bài còn ít dạng (đợt 1)
   Bài 2, 7, 8, 13, 14, 17, 22, 26, 28 – theo các ví dụ, luyện tập, bài tập trong
   SGK Toán 11 Kết nối tri thức (tính chất, cách hỏi); số liệu sinh ngẫu nhiên.
   ================================================================ */
/* V('cho {a} nằm trong ({P})') → chữ trong {} in nghiêng */
const V11=s=>s.replace(/\{([^{}]+)\}/g,(m,x)=>I(x));
const half2=a=>a%2?fr(`${a}${rt(2)}`,2):`${a/2===1?'':a/2}${rt(2)}`;
const rtv=n=>{let k=1,m=n;for(let d=2;d*d<=m;d++)while(m%(d*d)===0){m/=d*d;k*=d}return m===1?String(k):`${k===1?'':k}${rt(m)}`};
const ang11=k=>`${k}°`;

/* ======================= Bài 2: Công thức lượng giác ======================= */
N11n('k11z-2-exact',1,'TH',[2],r=>{
  const V=[['cos 75°',fr(`${rt(6)} ${MINUS} ${rt(2)}`,4),Math.cos(75*Math.PI/180)],['sin 15°',fr(`${rt(6)} ${MINUS} ${rt(2)}`,4),Math.sin(15*Math.PI/180)],
    ['sin 75°',fr(`${rt(6)} + ${rt(2)}`,4),Math.sin(75*Math.PI/180)],['cos 15°',fr(`${rt(6)} + ${rt(2)}`,4),Math.cos(15*Math.PI/180)],
    ['tan 15°',`2 ${MINUS} ${rt(3)}`,Math.tan(15*Math.PI/180)],['tan 75°',`2 + ${rt(3)}`,Math.tan(75*Math.PI/180)]];
  const [nm,val,num]=r.pick(V),how={'cos 75°':'cos(45° + 30°) = cos 45° cos 30° − sin 45° sin 30°','sin 15°':'sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30°','sin 75°':'sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°','cos 15°':'cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30°','tan 15°':'tan(45° − 30°) = (1 − tan 30°)/(1 + tan 30°)','tan 75°':'tan(45° + 30°) = (1 + tan 30°)/(1 − tan 30°)'}[nm];
  const all=[...new Set(V.map(v=>v[1]))].filter(x=>x!==val).concat([fr(rt(6),4),fr(`${rt(3)} + 1`,2)]);
  return mkTxt(r,{stem:`Giá trị của ${nm} bằng`,correct:val,wrongs:r.shuffle(all).slice(0,3),sol:`Dùng công thức cộng: ${nm} = ${how} = ${val}.`,
    chk:()=>{const ev={[fr(`${rt(6)} ${MINUS} ${rt(2)}`,4)]:(Math.sqrt(6)-Math.SQRT2)/4,[fr(`${rt(6)} + ${rt(2)}`,4)]:(Math.sqrt(6)+Math.SQRT2)/4,[`2 ${MINUS} ${rt(3)}`]:2-Math.sqrt(3),[`2 + ${rt(3)}`]:2+Math.sqrt(3)};return near(ev[val],num,1e-9)}});
});
N11n('k11z-2-double',1,'TH',[2],r=>{
  const [a,b,c]=r.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),useSin=r.chance(.5),s=useSin?a:b,fn=useSin?'sin':'cos';
  const v=useSin?Q(c*c-2*a*a,c*c):Q(2*b*b-c*c,c*c);
  return mkF(r,{stem:`Cho ${fn} ${I('α')} = ${fr(s,c)}. Giá trị của cos 2${I('α')} bằng`,correct:v,cands:[Q(-v[0],v[1]),Q(2*s*s,c*c),Q(2*a*b,c*c),Q(c*c-s*s,c*c)],
    sol:useSin?`cos 2α = 1 − 2sin²α = 1 − 2·${fr(a*a,c*c)} = ${qh(v)}.`:`cos 2α = 2cos²α − 1 = 2·${fr(b*b,c*c)} − 1 = ${qh(v)}.`,
    chk:()=>{const al=useSin?Math.asin(a/c):Math.acos(b/c);return near(Math.cos(2*al),qv(v),1e-9)}});
});
N11n('k11z-2-prod',1,'NB',[2],r=>{
  const a=I('a'),b=I('b'),C=r.pick([
    [`2 sin ${a} cos ${b}`,`sin(${a} + ${b}) + sin(${a} − ${b})`,[`sin(${a} + ${b}) − sin(${a} − ${b})`,`cos(${a} + ${b}) + cos(${a} − ${b})`,`cos(${a} − ${b}) − cos(${a} + ${b})`]],
    [`2 cos ${a} cos ${b}`,`cos(${a} + ${b}) + cos(${a} − ${b})`,[`cos(${a} − ${b}) − cos(${a} + ${b})`,`sin(${a} + ${b}) + sin(${a} − ${b})`,`cos(${a} + ${b}) − cos(${a} − ${b})`]],
    [`2 sin ${a} sin ${b}`,`cos(${a} − ${b}) − cos(${a} + ${b})`,[`cos(${a} + ${b}) − cos(${a} − ${b})`,`cos(${a} + ${b}) + cos(${a} − ${b})`,`sin(${a} + ${b}) − sin(${a} − ${b})`]]]);
  return mkTxt(r,{stem:`Với mọi số thực ${a}, ${b}, biểu thức ${C[0]} bằng`,correct:C[1],wrongs:C[2],sol:`Công thức biến đổi tích thành tổng: ${C[0]} = ${C[1]}.`,chk:()=>true});
});
TLN11n('t11z-2-tanadd',1,'TH',[2],r=>{
  for(;;){const p=Q(r.nz(-4,5),r.pick([1,2,3])),q=Q(r.nz(-4,5),r.pick([1,2,3])),t1=qv(p),t2=qv(q),plus=r.chance(.6),den=plus?1-t1*t2:1+t1*t2;if(Math.abs(den)<.05)continue;
    const v=plus?(t1+t2)/den:(t1-t2)/den,ans=r2(v);if(Math.abs(v)>20||Math.abs(v*100-Math.floor(v*100)-0.5)<1e-6)continue;
    return{kind:'tln',stem:`Cho tan ${I('a')} = ${qh(p)} và tan ${I('b')} = ${qh(q)}. Tính tan(${I('a')} ${plus?'+':MINUS} ${I('b')})${Number.isInteger(Math.round(v*1e9)/1e9*100)?'':' (làm tròn kết quả đến hàng phần trăm)'}.`,ans,unit:'',
      sol:`tan(a ${plus?'+':'−'} b) = ${fr(`tan a ${plus?'+':'−'} tan b`,`1 ${plus?'−':'+'} tan a·tan b`)} = ${fr(`${qh(p)} ${plus?'+':'−'} ${q[0]<0?`(${qh(q)})`:qh(q)}`,`1 ${plus?'−':'+'} ${p[0]<0?`(${qh(p)})`:qh(p)}·${q[0]<0?`(${qh(q)})`:qh(q)}`)} ${Math.abs(v-ans)<1e-9?'=':'≈'} ${fmt(ans)}.`,chk:()=>near(Math.tan(Math.atan(t1)+(plus?1:-1)*Math.atan(t2)),v,1e-7)}}
});
DS11n('ds11z-2-val',1,'VD',[2],r=>{
  const [a,b,c]=r.pick([[3,4,5],[5,12,13],[8,15,17]]),quad=r.pick([2,3,4]);
  /* sin α = ±a/c, cos α = ±b/c theo góc phần tư */
  const ss=quad===2?1:-1,cs=quad===4?1:-1,S=Q(ss*a,c),C=Q(cs*b,c),S2=Q(2*ss*cs*a*b,c*c),C2=Q(b*b-a*a,c*c),T=Q(ss*a*cs,b*Math.abs(cs));
  const rng={2:`${fr('π',2)} &lt; ${I('α')} &lt; π`,3:`π &lt; ${I('α')} &lt; ${fr('3π',2)}`,4:`${fr('3π',2)} &lt; ${I('α')} &lt; 2π`}[quad];
  return mkDS(r,{stem:`Cho sin ${I('α')} = ${qh(S)} với ${rng}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`cos ${I('α')} = ${qh(C)}.`,f:`cos ${I('α')} = ${qh(Q(-C[0],C[1]))}.`,why:`cos²α = 1 − sin²α = ${fr(b*b,c*c)}; với α thuộc góc phần tư thứ ${quad}, cos α ${cs>0?'&gt;':'&lt;'} 0 nên cos α = ${qh(C)}.`},
    {t:`tan ${I('α')} = ${qh(T)}.`,f:`tan ${I('α')} = ${qh(Q(T[1]*(T[0]<0?-1:1),Math.abs(T[0])))}.`,why:`tan α = sin α : cos α = ${qh(T)}.`},
    {t:`sin 2${I('α')} = ${qh(S2)}.`,f:`sin 2${I('α')} = ${qh(Q(-S2[0],S2[1]))}.`,why:`sin 2α = 2 sin α cos α = ${qh(S2)}.`},
    {t:`cos 2${I('α')} = ${qh(C2)}.`,f:`cos 2${I('α')} = ${qh(Q(-C2[0],C2[1]))}.`,why:`cos 2α = 1 − 2sin²α = ${qh(C2)}.`}],
    chk:()=>{const al=quad===2?Math.PI-Math.asin(a/c):quad===3?Math.PI+Math.asin(a/c):2*Math.PI-Math.asin(a/c);return near(Math.cos(al),qv(C),1e-9)&&near(Math.tan(al),qv(T),1e-9)&&near(Math.sin(2*al),qv(S2),1e-9)&&near(Math.cos(2*al),qv(C2),1e-9)}});
});
TL11n('tl11z-2-prove',1,'TH',[2],r=>{
  const v=r.int(0,1),k=r.int(2,4);
  const P=v?[`Chứng minh đẳng thức sin${sup(4)}${I('x')} ${MINUS} cos${sup(4)}${I('x')} = ${MINUS}cos 2${I('x')}.`,[[`sin⁴x − cos⁴x = (sin²x − cos²x)(sin²x + cos²x)`,.25],[`= sin²x − cos²x = −(cos²x − sin²x) = −cos 2x.`,.25]]]
    :[`Chứng minh đẳng thức (sin ${I('x')} + cos ${I('x')})${sup(2)} = 1 + sin 2${I('x')}.`,[[`(sin x + cos x)² = sin²x + 2 sin x cos x + cos²x`,.25],[`= 1 + 2 sin x cos x = 1 + sin 2x.`,.25]]];
  return{kind:'tl',title:'Công thức lượng giác',parts:[{pts:.5,html:P[0]},{pts:.5,html:`Rút gọn biểu thức ${I('A')} = ${fr(`sin 2${I('x')}`,`1 + cos 2${I('x')}`)} (với các giá trị của ${I('x')} làm biểu thức có nghĩa), rồi tính ${I('A')} khi ${I('x')} = ${fr('π',k===2?3:k===3?4:6)}.`}],
    sol:[ptxt(P[1]),ptxt([[`A = ${fr('2 sin x cos x','1 + 2cos²x − 1')} = ${fr('2 sin x cos x','2cos²x')} = tan x.`,.25],[`Khi x = ${fr('π',k===2?3:k===3?4:6)}: A = tan${fr('π',k===2?3:k===3?4:6)} = ${k===2?rt(3):k===3?'1':fr(rt(3),3)}.`,.25]])],
    chk:()=>{const x=0.7;return near(Math.sin(2*x)/(1+Math.cos(2*x)),Math.tan(x))&&near(Math.sin(x)**4-Math.cos(x)**4,-Math.cos(2*x))}};
},undefined,'a');

/* ======================= Bài 7: Cấp số nhân ======================= */
N11n('k11z-7-is',2,'NB',[7],r=>{
  for(;;){const a=r.nz(-3,4),q=r.pick([-3,-2,2,3]),d=r.nz(-4,5);
    const gp=[0,1,2,3].map(i=>a*q**i),ap=[0,1,2,3].map(i=>a+d*i),sq=[1,2,3,4].map(i=>i*i*Math.sign(a)),bad=[a,a*q,a*q*q,a*q*q*q+q];
    const L=[gp,ap,sq,bad].map(x=>x.map(sg).join('; ')+'; …');if(new Set(L).size<4)continue;
    return mkTxt(r,{stem:'Dãy số nào sau đây là một cấp số nhân?',correct:L[0],wrongs:L.slice(1),sol:`Dãy ${L[0]} có mỗi số hạng (kể từ số hạng thứ hai) bằng số hạng đứng ngay trước nhân với ${sg(q)}, nên là cấp số nhân công bội q = ${sg(q)}.`,
      chk:()=>gp.every((x,i)=>!i||x===gp[i-1]*q)&&!(ap[1]*ap[1]===ap[0]*ap[2]&&ap[2]*ap[2]===ap[1]*ap[3])})}
});
N11n('k11z-7-mean',2,'TH',[7],r=>{
  const m=r.int(2,9),k=r.pick([2,3,4]),a=m,b=m*k*k,x=m*k;
  return mkTxt(r,{stem:`Tìm ${I('x')} để ba số ${a}; ${I('x')}; ${b} theo thứ tự đó lập thành một cấp số nhân.`,correct:`${I('x')} = ±${x}`,wrongs:[`${I('x')} = ${x}`,`${I('x')} = ${(a+b)/2===Math.floor((a+b)/2)?(a+b)/2:fmt((a+b)/2)}`,`${I('x')} = ±${a*b}`],
    sol:`Ba số a; x; b lập thành cấp số nhân khi x² = a·b = ${a}·${b} = ${a*b}, nên x = ±${x}.`,chk:()=>x*x===a*b&&(a+b)/2!==x});
});
N11n('k11z-7-un',2,'NB',[7],r=>{
  let u1,q;do{u1=r.nz(-5,5);q=r.pick([-3,-2,2,3,5])}while(Math.abs(u1)===Math.abs(q));const U=`${I('u')}${sub(I('n'))}`;
  const pw=e=>`${q<0?`(${sg(q)})`:q}${sup(e)}`;
  return mkTxt(r,{stem:`Cho cấp số nhân (${U}) có ${I('u')}₁ = ${sg(u1)} và công bội ${I('q')} = ${sg(q)}. Số hạng tổng quát của cấp số nhân là`,correct:`${U} = ${u1===1?'':u1===-1?MINUS:sg(u1)+'·'}${pw(I('n')+' − 1')}`,
    wrongs:[`${U} = ${u1===1?'':u1===-1?MINUS:sg(u1)+'·'}${pw(I('n'))}`,`${U} = ${sg(u1)} + (${I('n')} − 1)·${q<0?`(${sg(q)})`:q}`,`${U} = ${q<0?`(${sg(q)})`:q}·${u1<0?`(${sg(u1)})`:u1}${sup(I('n')+' − 1')}`],
    sol:`Số hạng tổng quát của cấp số nhân: uₙ = u₁·qⁿ⁻¹.`,chk:()=>true});
});
DS11n('ds11z-7-csn',2,'TH',[7],r=>{
  for(;;){const u1=r.nz(-4,4),q=r.pick([-2,2,3,-3]),u=n=>u1*q**(n-1),S=n=>u1*(q**n-1)/(q-1),k=r.int(4,6),m=r.int(4,7);if(Math.abs(u(m))>2000||u(2)-u1===q)continue;
    return mkDS(r,{stem:`Cho cấp số nhân (${I('u')}${sub(I('n'))}) có ${I('u')}₁ = ${sg(u1)} và ${I('u')}₂ = ${sg(u(2))}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Công bội của cấp số nhân là ${I('q')} = ${sg(q)}.`,f:`Công bội của cấp số nhân là ${I('q')} = ${sg(u(2)-u1)}.`,why:`q = u₂ : u₁ = ${sg(q)}.`},
      {t:`${I('u')}${sub(k)} = ${sg(u(k))}.`,f:`${I('u')}${sub(k)} = ${sg(u(k)*q)}.`,why:`u${sub(k)} = u₁·q${sup(k-1)} = ${sg(u(k))}.`},
      {t:`Tổng ${k} số hạng đầu bằng ${sg(S(k))}.`,f:`Tổng ${k} số hạng đầu bằng ${sg(S(k)+u(k))}.`,why:`S${sub(k)} = u₁·${fr(`1 − q${sup(k)}`,'1 − q')} = ${sg(S(k))}.`},
      {t:`Số ${sg(u(m))} là số hạng thứ ${m} của cấp số nhân.`,f:`Số ${sg(u(m))} là số hạng thứ ${m+1} của cấp số nhân.`,why:`u${sub(m)} = ${sg(u1)}·(${sg(q)})${sup(m-1)} = ${sg(u(m))}.`}],
      chk:()=>Number.isInteger(S(k))&&u(m)!==u(m+1)})}
});
TL11n('tl11z-7-bact',2,'VD',[7],r=>{
  const x0=r.pick([100,200,500,1000]),t=r.pick([10,15,20,30]),n=r.int(5,8),N=x0*2**r.int(10,13),need=Math.ceil(Math.log2(N/x0));
  return{kind:'tl',title:'Cấp số nhân',parts:[
    {pts:.5,html:`Một loại vi khuẩn cứ sau ${t} phút thì số lượng tăng gấp đôi. Ban đầu có ${x0} con. Hỏi sau ${n*t} phút có bao nhiêu con vi khuẩn?`},
    {pts:.5,html:`Sau ít nhất bao nhiêu phút thì số vi khuẩn đạt ${N.toLocaleString('vi-VN')} con?`}],
    sol:[ptxt([[`Số vi khuẩn sau mỗi ${t} phút lập thành cấp số nhân u₁ = ${x0}, q = 2 (u₁ là số ban đầu). Sau ${n*t} phút (tức ${n} lần nhân đôi) có ${x0}·2${sup(n)} con.`,.25],[`= ${(x0*2**n).toLocaleString('vi-VN')} (con).`,.25]]),
      ptxt([[`Cần ${x0}·2${sup('k')} ≥ ${N.toLocaleString('vi-VN')} ⟺ 2${sup('k')} ≥ ${N/x0} ⟺ k ≥ ${need}.`,.25],[`Vậy sau ít nhất ${need}·${t} = ${need*t} phút.`,.25]])],
    chk:()=>x0*2**need>=N&&x0*2**(need-1)<N};
},undefined,'a');

/* ======================= Bài 8: Mẫu số liệu ghép nhóm ======================= */
const GRP11z=[['Thời gian (phút)','thời gian tự học mỗi ngày của','học sinh',[20,30,40],'thời gian tự học','phút'],['Cân nặng (kg)','cân nặng của','học sinh',[35,40,45],'cân nặng','kg'],['Chiều cao (cm)','chiều cao của','cây giống',[10,20,30],'chiều cao','cm'],['Quãng đường (km)','quãng đường đi xe đạp mỗi tuần của','thành viên câu lạc bộ',[20,30,40],'quãng đường','km']];
const tbl11z=(lab,a,h,f)=>tableHTML([lab,...f.map((_,i)=>`[${a+i*h}; ${a+(i+1)*h})`)],[['Tần số',...f]]);
N11n('k11z-8-len',3,'NB',[8],r=>{
  const [lab,wt,who,As]=r.pick(GRP11z),a=r.pick(As),h=r.pick([2,4,5,10]),f=Array.from({length:5},()=>r.int(2,12));
  return mkNum(r,{stem:`Bảng sau cho biết ${wt} một số ${who}.<div class="figure">${tbl11z(lab,a,h,f)}</div>Độ dài của mỗi nhóm bằng`,correct:h,cands:[a,5*h,h/2,2*h,a+h].filter(x=>x>0),
    sol:`Nhóm [${a}; ${a+h}) có độ dài ${a+h} − ${a} = ${h}; các nhóm có độ dài bằng nhau.`,chk:()=>true});
});
N11n('k11z-8-rel',3,'TH',[8],r=>{
  for(;;){const [lab,wt,who,As]=r.pick(GRP11z),a=r.pick(As),h=r.pick([5,10]),f=Array.from({length:5},()=>r.int(2,14)),n=f.reduce((s,x)=>s+x,0);if(![20,25,40,50].includes(n))continue;
    const i=r.int(0,4),v=f[i]*100/n;
    return mkNum(r,{stem:`Bảng sau cho biết ${wt} ${n} ${who}.<div class="figure">${tbl11z(lab,a,h,f)}</div>Tần số tương đối của nhóm [${a+i*h}; ${a+(i+1)*h}) bằng (đơn vị: %)`,correct:v,cands:[f[i],f[i]*2,100-v,v+5,v/2].filter(x=>x>0&&x!==v),
      sol:`Tần số tương đối = ${fr(f[i],n)}·100% = ${fmt(v)}%.`,chk:()=>near(v,f[i]/n*100)})}
});
TLN11n('t11z-8-rep',3,'NB',[8],r=>{
  const [lab,wt,who,As]=r.pick(GRP11z),a=r.pick(As),h=r.pick([2,5,10]),f=Array.from({length:5},()=>r.int(2,12)),i=r.int(1,4),v=a+i*h+h/2;
  return{kind:'tln',stem:`Bảng sau cho biết ${wt} một số ${who}.<div class="figure">${tbl11z(lab,a,h,f)}</div>Tìm giá trị đại diện của nhóm [${a+i*h}; ${a+(i+1)*h}).`,ans:v,unit:'',sol:`Giá trị đại diện là trung điểm của nhóm: ${fr(`${a+i*h} + ${a+(i+1)*h}`,2)} = ${fmt(v)}.`,chk:()=>true};
});
TLN11n('t11z-8-cum',3,'TH',[8],r=>{
  const [lab,wt,who,As,meas,un]=r.pick(GRP11z),a=r.pick(As),h=r.pick([5,10]),f=Array.from({length:5},()=>r.int(2,12)),i=r.int(1,4),lo=r.chance(.5),bd=a+i*h,v=lo?f.slice(0,i).reduce((s,x)=>s+x,0):f.slice(i).reduce((s,x)=>s+x,0);
  return{kind:'tln',stem:`Bảng sau cho biết ${wt} một số ${who}.<div class="figure">${tbl11z(lab,a,h,f)}</div>Có bao nhiêu ${who} có ${meas} ${lo?'nhỏ hơn':'từ'} ${bd} ${un}${lo?'':' trở lên'}?`,ans:v,unit:'',
    sol:`Các nhóm ${lo?`đứng trước ${bd}`:`từ [${bd}; ${bd+h}) trở đi`} có tổng tần số ${lo?f.slice(0,i).join(' + '):f.slice(i).join(' + ')} = ${v}.`,chk:()=>true};
});
DS11n('ds11z-8-raw',3,'TH',[8],r=>{
  for(;;){const a=r.pick([10,20,40]),h=r.pick([5,10]),k=4,data=Array.from({length:r.pick([16,18,20])},()=>a+r.int(0,k*h-1));
    const f=Array.from({length:k},(_,i)=>data.filter(x=>x>=a+i*h&&x<a+(i+1)*h).length);if(f.some(x=>x===0))continue;const mx=Math.max(...f);if(f.filter(x=>x===mx).length>1)continue;
    const im=f.indexOf(mx),j=r.int(0,k-1),wr=f[j]+r.pick([-1,1]);
    return mkDS(r,{stem:`Cho mẫu số liệu: ${data.join('; ')}. Ghép mẫu số liệu thành các nhóm [${a}; ${a+h}), [${a+h}; ${a+2*h}), …, [${a+(k-1)*h}; ${a+k*h}). Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mẫu số liệu ghép nhóm có ${k} nhóm.`,f:`Mẫu số liệu ghép nhóm có ${k+1} nhóm.`,why:`Các nhóm: ${Array.from({length:k},(_,i)=>`[${a+i*h}; ${a+(i+1)*h})`).join(', ')}.`},
      {t:`Tần số của nhóm [${a+j*h}; ${a+(j+1)*h}) là ${f[j]}.`,f:`Tần số của nhóm [${a+j*h}; ${a+(j+1)*h}) là ${wr}.`,why:`Đếm các giá trị thuộc nhóm: có ${f[j]} giá trị.`},
      {t:`Nhóm có tần số lớn nhất là [${a+im*h}; ${a+(im+1)*h}).`,f:`Nhóm có tần số lớn nhất là [${a+((im+1)%k)*h}; ${a+((im+1)%k+1)*h}).`,why:`Tần số các nhóm lần lượt là ${f.join('; ')}.`},
      {t:`Giá trị đại diện của nhóm [${a+h}; ${a+2*h}) là ${fmt(a+1.5*h)}.`,f:`Giá trị đại diện của nhóm [${a+h}; ${a+2*h}) là ${a+h}.`,why:`Giá trị đại diện là trung điểm nhóm: ${fmt(a+1.5*h)}.`}],
      chk:()=>f.reduce((s,x)=>s+x,0)===data.length&&wr>=0})}
});
TL11n('tl11z-8-group',3,'TH',[8],r=>{
  for(;;){const a=r.pick([30,40,50]),h=10,k=5,n=20,data=Array.from({length:n},()=>a+r.int(0,k*h-1)),f=Array.from({length:k},(_,i)=>data.filter(x=>x>=a+i*h&&x<a+(i+1)*h).length);if(f.some(x=>x===0))continue;
    const bd=a+r.int(2,3)*h,cnt=data.filter(x=>x<bd).length;
    return{kind:'tl',title:'Mẫu số liệu ghép nhóm',parts:[
      {pts:.5,html:`Thời gian (phút) chạy bộ mỗi ngày của ${n} người được ghi lại như sau: ${data.join('; ')}. Lập bảng tần số ghép nhóm với các nhóm [${a}; ${a+h}), [${a+h}; ${a+2*h}), …, [${a+(k-1)*h}; ${a+k*h}).`},
      {pts:.5,html:`Có bao nhiêu phần trăm số người chạy bộ dưới ${bd} phút mỗi ngày?`}],
      sol:[ptxt([[`Đếm số giá trị thuộc mỗi nhóm:`,.25],[tbl11z('Thời gian (phút)',a,h,f),.25]]),ptxt([[`Số người chạy dưới ${bd} phút: ${f.slice(0,(bd-a)/h).join(' + ')} = ${cnt}.`,.25],[`Tỉ lệ: ${fr(cnt,n)}·100% = ${fmt(cnt*5)}%.`,.25]])],
      chk:()=>f.slice(0,(bd-a)/h).reduce((s,x)=>s+x,0)===cnt}}
},undefined,'a');

/* ======================= Bài 13: Hai mặt phẳng song song ======================= */
N11n('k11z-13-prop',4,'NB',[13],r=>{
  const C=r.pick([
    ['Cho hai mặt phẳng ({P}) và ({Q}) song song với nhau, đường thẳng {a} nằm trong ({P}). Khẳng định nào sau đây đúng?','{a} song song với ({Q}).',['{a} cắt ({Q}).','{a} nằm trong ({Q}).','{a} có thể cắt hoặc nằm trong ({Q}).'],'Nếu hai mặt phẳng song song thì mọi đường thẳng nằm trong mặt phẳng này đều song song với mặt phẳng kia.'],
    ['Cho hai mặt phẳng song song ({P}) và ({Q}). Mặt phẳng ({R}) cắt ({P}) theo giao tuyến {a}. Khẳng định nào sau đây đúng?','({R}) cắt ({Q}) theo giao tuyến {b} song song với {a}.',['({R}) song song với ({Q}).','({R}) cắt ({Q}) theo giao tuyến {b} cắt {a}.','({R}) cắt ({Q}) theo giao tuyến {b} chéo với {a}.'],'Hai mặt phẳng song song bị cắt bởi mặt phẳng thứ ba thì hai giao tuyến song song với nhau.'],
    ['Qua điểm {A} nằm ngoài mặt phẳng ({P}), có bao nhiêu mặt phẳng song song với ({P})?','Đúng một.',['Không có.','Hai.','Vô số.'],'Qua một điểm nằm ngoài một mặt phẳng có duy nhất một mặt phẳng song song với mặt phẳng đó.'],
    ['Cho hai mặt phẳng phân biệt ({P}) và ({Q}) cùng song song với mặt phẳng ({R}). Khẳng định nào sau đây đúng?','({P}) song song với ({Q}).',['({P}) cắt ({Q}).','({P}) và ({Q}) có thể cắt nhau.','({P}) và ({Q}) trùng nhau.'],'Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau.']]);
  return mkTxt(r,{stem:V11(C[0]),correct:V11(C[1]),wrongs:C[2].map(V11),sol:C[3],chk:()=>true});
});
N11n('k11z-13-prism',4,'NB',[13],r=>{
  const t=r.int(0,3),n=r.int(3,8),ng=n===3?'tam giác':n===4?'tứ giác':`${n}-giác`;
  if(t===0)return mkTxt(r,{stem:'Các mặt bên của một hình lăng trụ là',correct:'các hình bình hành.',wrongs:['các tam giác.','các hình chữ nhật.','các hình thang cân.'],sol:'Các cạnh bên của hình lăng trụ song song và bằng nhau nên mỗi mặt bên là một hình bình hành.',chk:()=>true});
  if(t===1)return mkNum(r,{stem:`Hình lăng trụ có đáy là ${ng} có tất cả bao nhiêu cạnh?`,correct:3*n,cands:[2*n,n+2,3*n+2,4*n],sol:`Hai đáy có ${2*n} cạnh, thêm ${n} cạnh bên: ${3*n} cạnh.`,chk:()=>true});
  if(t===2)return mkNum(r,{stem:`Hình lăng trụ có đáy là ${ng} có tất cả bao nhiêu mặt?`,correct:n+2,cands:[n,2*n,n+1,3*n],sol:`Gồm ${n} mặt bên và 2 mặt đáy: ${n+2} mặt.`,chk:()=>true});
  return mkTxt(r,{stem:V11('Cho hình hộp {ABCD.A′B′C′D′}. Khẳng định nào sau đây đúng?'),correct:V11('Bốn đường chéo {AC′}, {BD′}, {CA′}, {DB′} cắt nhau tại trung điểm của mỗi đường.'),
    wrongs:[V11('Các mặt của hình hộp đều là hình chữ nhật.'),V11('Hai mặt phẳng ({ABCD}) và ({ABB′A′}) song song.'),V11('Đường chéo {AC′} bằng cạnh {AA′}.')],sol:'Hình hộp có các mặt là hình bình hành, các mặt đối diện song song; bốn đường chéo cắt nhau tại trung điểm mỗi đường.',chk:()=>true});
});
N11n('k11z-13-box',4,'TH',[13],r=>{
  const PAIRS=[['AB′D′','C′BD','AB′ ∥ DC′ và B′D′ ∥ BD'],['A′BD','CB′D′','A′B ∥ D′C và BD ∥ B′D′'],['BA′C′','ACD′','BA′ ∥ CD′ và A′C′ ∥ AC']];
  const i=r.int(0,2),sw=r.chance(.5),[x,y]=sw?[PAIRS[i][1],PAIRS[i][0]]:[PAIRS[i][0],PAIRS[i][1]],others=PAIRS.filter((_,j)=>j!==i).flatMap(p=>[p[0],p[1]]);
  return mkTxt(r,{stem:`Cho hình hộp ${I('ABCD.A′B′C′D′')}. Mặt phẳng (${I(x)}) song song với mặt phẳng nào sau đây?`,correct:`(${I(y)})`,wrongs:r.shuffle(others).slice(0,3).map(z=>`(${I(z)})`),
    sol:`Trong hình hộp có ${PAIRS[i][2]}; hai đường thẳng cắt nhau của mặt phẳng này lần lượt song song với hai đường thẳng của mặt phẳng kia, nên (${PAIRS[i][0]}) ∥ (${PAIRS[i][1]}).`,chk:()=>true});
});
N11n('k11z-13-mid',4,'TH',[13],r=>{
  const C=r.pick([
    ['Gọi {M}, {N}, {P} lần lượt là trung điểm của {SA}, {SB}, {SC}. Mặt phẳng ({MNP}) song song với mặt phẳng nào sau đây?','ABCD',['SAB','SBD','SCD'],'MN ∥ AB, NP ∥ BC (đường trung bình) nên (MNP) ∥ (ABCD).'],
    ['Gọi {M}, {N} lần lượt là trung điểm của {SA}, {SD}. Mặt phẳng ({OMN}) song song với mặt phẳng nào sau đây?','SBC',['SAB','SCD','ABCD'],'OM ∥ SC (đường trung bình tam giác SAC), MN ∥ AD ∥ BC nên (OMN) ∥ (SBC).'],
    ['Gọi {M}, {N}, {P} lần lượt là trung điểm của {AB}, {CD}, {SA}. Mặt phẳng ({MNP}) song song với mặt phẳng nào sau đây?','SBC',['SAD','SCD','ABCD'],'MN ∥ BC (đường trung bình hình bình hành), MP ∥ SB (đường trung bình tam giác SAB) nên (MNP) ∥ (SBC).'],
    ['Gọi {M}, {N} lần lượt là trung điểm của {SB}, {SC}. Mặt phẳng ({OMN}) song song với mặt phẳng nào sau đây?','SAD',['SAB','SCD','ABCD'],'MN ∥ BC ∥ AD, ON ∥ SA (đường trung bình tam giác SAC) nên (OMN) ∥ (SAD).']]);
  return mkTxt(r,{stem:V11('Cho hình chóp {S.ABCD} có đáy {ABCD} là hình bình hành tâm {O}. '+C[0]),correct:`(${I(C[1])})`,wrongs:C[2].map(z=>`(${I(z)})`),sol:C[3],chk:()=>true});
});
N11n('k11z-13-section',4,'TH',[13],r=>{
  const C=r.pick([['hình chóp {S.ABCD} có đáy {ABCD} là hình bình hành','{SA}','({ABCD})','hình bình hành',['tam giác','ngũ giác','lục giác']],
    ['hình chóp {S.ABCD} có đáy {ABCD} là hình thang ({AB} ∥ {CD})','{SA}','({ABCD})','hình thang',['tam giác','ngũ giác','lục giác']],
    ['tứ diện {SABC}','{SA}','({ABC})','tam giác',['tứ giác','ngũ giác','hình bình hành']]]);
  return mkTxt(r,{stem:V11(`Cho ${C[0]}. Mặt phẳng (α) đi qua trung điểm {M} của ${C[1]} và song song với mặt phẳng ${C[2]} cắt hình chóp theo thiết diện là`),correct:`một ${C[3]}.`,wrongs:C[4].map(x=>`một ${x}.`),
    sol:`(α) ∥ ${C[2].replace(/[{}]/g,'')} nên (α) cắt các mặt bên theo các giao tuyến song song với các cạnh đáy tương ứng (qua trung điểm các cạnh bên). Thiết diện có các cạnh song song và bằng nửa các cạnh đáy, nên là một ${C[3]}.`,chk:()=>true});
});
TLN11n('t11z-13-sim',4,'TH',[13],r=>{
  for(;;){const p=r.int(1,4),q=r.int(1,5),x=r.int(4,20);if(gcd(p,q)!==1||p===q)continue;const v=x*p/(p+q);if(!Number.isInteger(v*10))continue;
    return{kind:'tln',stem:`Cho tứ diện ${I('SABC')} có ${I('AB')} = ${x} cm. Mặt phẳng (α) song song với (${I('ABC')}) cắt các cạnh ${I('SA')}, ${I('SB')}, ${I('SC')} lần lượt tại ${I('A′')}, ${I('B′')}, ${I('C′')} sao cho ${fr(I('SA′'),I('A′A'))} = ${fr(p,q)}. Tính độ dài ${I('A′B′')} (đơn vị: cm).`,ans:v,unit:'cm',
      sol:`(α) ∥ (ABC) nên A′B′ ∥ AB, suy ra ${fr('A′B′','AB')} = ${fr('SA′','SA')} = ${fr(p,p+q)}. Vậy A′B′ = ${fr(p,p+q)}·${x} = ${fmt(v)} (cm).`,chk:()=>near(v/x,p/(p+q))}}
});
TLN11n('t11z-13-area',4,'VD',[13],r=>{
  const [p,q]=r.pick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5]]),s=q*q*r.int(2,6),v=s*p*p/(q*q);
  return{kind:'tln',stem:`Cho hình chóp ${I('S.ABC')} có diện tích đáy ${I('ABC')} bằng ${s} cm². Mặt phẳng (α) song song với (${I('ABC')}) cắt ${I('SA')}, ${I('SB')}, ${I('SC')} lần lượt tại ${I('A′')}, ${I('B′')}, ${I('C′')} với ${I('SA′')} = ${fr(p,q)}${I('SA')}. Tính diện tích tam giác ${I('A′B′C′')} (đơn vị: cm²).`,ans:v,unit:'cm²',
    sol:`(α) ∥ (ABC) nên ${fr('A′B′','AB')} = ${fr('B′C′','BC')} = ${fr('C′A′','CA')} = ${fr('SA′','SA')} = ${fr(p,q)}: tam giác A′B′C′ đồng dạng với tam giác ABC theo tỉ số ${fr(p,q)}. Diện tích: ${s}·(${fr(p,q)})² = ${fmt(v)} (cm²).`,chk:()=>Number.isInteger(v)};
});
TL11n('tl11z-13-prism',4,'VD',[13],r=>{
  const tri=r.chance(.5);
  return{kind:'tl',title:'Hai mặt phẳng song song',parts:[
    {pts:.5,html:V11(`Cho hình lăng trụ tam giác {ABC.A′B′C′}. Gọi {M}, {N}, {P} lần lượt là trung điểm của các cạnh {AA′}, {BB′}, {CC′}. Chứng minh ({MNP}) ∥ ({ABC}).`)},
    {pts:.5,html:tri?V11('Gọi {G}, {G′} lần lượt là trọng tâm của các tam giác {ABC} và {MNP}. Chứng minh {GG′} ∥ {AA′}.'):V11('Chứng minh ({MNP}) ∥ ({A′B′C′}) và tam giác {MNP} bằng tam giác {ABC}.')}],
    sol:[ptxt([[`AM ∥ BN và AM = BN (cùng bằng nửa cạnh bên) nên ABNM là hình bình hành, suy ra MN ∥ AB; tương tự NP ∥ BC.`,.25],[`MN, NP cắt nhau và nằm trong (MNP), lần lượt song song với AB, BC nằm trong (ABC), nên (MNP) ∥ (ABC).`,.25]]),
      tri?ptxt([[`Các tứ giác ABNM, BCPN, ACPM là hình bình hành nên MN = AB, NP = BC, MP = AC. Gọi I, I′ là trung điểm BC, NP thì II′ ∥ BN, II′ = BN nên AMI′I là hình bình hành.`,.25],[`G thuộc AI với AG = ${fr(2,3)}AI, G′ thuộc MI′ với MG′ = ${fr(2,3)}MI′, suy ra AGG′M là hình bình hành, do đó GG′ ∥ AM, tức GG′ ∥ AA′.`,.25]])
        :ptxt([[`Tương tự câu a, MNB′A′, NPC′B′ là hình bình hành nên MN ∥ A′B′, NP ∥ B′C′, suy ra (MNP) ∥ (A′B′C′).`,.25],[`Từ các hình bình hành ABNM, BCPN, ACPM: MN = AB, NP = BC, MP = AC, nên tam giác MNP bằng tam giác ABC (c.c.c).`,.25]])],
    chk:()=>true};
},undefined,'b');

/* ======================= Bài 14: Phép chiếu song song ======================= */
N11n('k11z-14-keep',4,'NB',[14],r=>{
  if(r.chance(.5))return mkTxt(r,{stem:'Phép chiếu song song (phương chiếu không song song với các đường thẳng được xét) không bảo toàn yếu tố nào sau đây?',correct:'Độ dài của đoạn thẳng.',
    wrongs:['Tính thẳng hàng của ba điểm.','Tính song song của hai đường thẳng.','Tỉ số độ dài của hai đoạn thẳng nằm trên cùng một đường thẳng.'],sol:'Phép chiếu song song bảo toàn tính thẳng hàng, tính song song và tỉ số độ dài hai đoạn thẳng song song hoặc cùng nằm trên một đường thẳng; nói chung không bảo toàn độ dài.',chk:()=>true});
  return mkTxt(r,{stem:'Phép chiếu song song (phương chiếu không song song với các đường thẳng được xét) bảo toàn yếu tố nào sau đây?',correct:'Tỉ số độ dài của hai đoạn thẳng song song.',
    wrongs:['Độ dài của đoạn thẳng.','Số đo của góc.','Diện tích của tam giác.'],sol:'Phép chiếu song song bảo toàn tỉ số độ dài hai đoạn thẳng song song hoặc cùng nằm trên một đường thẳng; độ dài, góc, diện tích nói chung thay đổi.',chk:()=>true});
});
N11n('k11z-14-point',4,'NB',[14],r=>{
  if(r.chance(.5))return mkTxt(r,{stem:V11('Qua một phép chiếu song song, đoạn thẳng {AB} biến thành đoạn thẳng {A′B′}. Trung điểm {M} của {AB} biến thành'),correct:V11('trung điểm của {A′B′}.'),
    wrongs:[V11('một điểm bất kì trên {A′B′}.'),V11('điểm {N} trên {A′B′} sao cho {A′N} = 2{NB′}.'),V11('điểm {A′}.')],sol:'Phép chiếu song song bảo toàn tỉ số độ dài hai đoạn thẳng nằm trên một đường thẳng, nên M′A′ = M′B′: M′ là trung điểm A′B′.',chk:()=>true});
  return mkTxt(r,{stem:V11('Qua một phép chiếu song song, tam giác {ABC} biến thành tam giác {A′B′C′}. Trọng tâm {G} của tam giác {ABC} biến thành'),correct:V11('trọng tâm của tam giác {A′B′C′}.'),
    wrongs:[V11('trực tâm của tam giác {A′B′C′}.'),V11('tâm đường tròn ngoại tiếp tam giác {A′B′C′}.'),V11('trung điểm của {B′C′}.')],sol:'Trung điểm M của BC biến thành trung điểm M′ của B′C′; G thuộc AM với AG = 2/3·AM nên G′ thuộc A′M′ với A′G′ = 2/3·A′M′, tức G′ là trọng tâm tam giác A′B′C′.',chk:()=>true});
});
N11n('k11z-14-shape',4,'NB',[14],r=>{
  const C=r.pick([['một đường tròn','một đường elip hoặc một đường tròn',['luôn là một đường tròn','một hình chữ nhật','một đường parabol'],'đường tròn có hình biểu diễn là một đường elip (hoặc một đường tròn).'],
    ['một tam giác đều','một tam giác bất kì',['chỉ có thể là tam giác đều','chỉ có thể là tam giác vuông','một hình bình hành'],'vì không giữ độ dài và góc nên tam giác đều có thể được biểu diễn bởi một tam giác bất kì.'],
    ['một hình chữ nhật','một hình bình hành',['chỉ có thể là hình chữ nhật','một hình thang không phải hình bình hành','một tam giác'],'các cặp cạnh đối của hình chữ nhật vẫn song song nhưng góc vuông không được giữ, nên hình biểu diễn là một hình bình hành.'],
    ['một hình thang ABCD (AB ∥ CD, AB = 2CD)','một hình thang có đáy lớn gấp đôi đáy nhỏ',['một hình bình hành','một hình thang cân bất kì','một hình thang có hai đáy bằng nhau'],'AB ∥ CD và tỉ số AB : CD = 2 được giữ, nên hình biểu diễn là hình thang có đáy lớn gấp đôi đáy nhỏ.']]);
  return mkTxt(r,{stem:`Hình biểu diễn của ${C[0]} có thể là`,correct:C[1]+'.',wrongs:C[2].map(x=>x+'.'),sol:'Hình biểu diễn giữ tính song song và tỉ số độ dài hai đoạn thẳng song song, không giữ độ dài và góc; '+C[3],chk:()=>true});
});
N11n('k11z-14-hex',4,'TH',[14],r=>{
  return mkTxt(r,{stem:V11('Cho lục giác đều {ABCDEF} tâm {O} có hình biểu diễn là lục giác {A′B′C′D′E′F′}, điểm {O′} là hình biểu diễn của {O}. Khẳng định nào sau đây đúng?'),correct:V11('Tứ giác {A′B′C′O′} là hình bình hành.'),
    wrongs:[V11('Lục giác {A′B′C′D′E′F′} là lục giác đều.'),V11('Tam giác {A′C′E′} là tam giác đều.'),V11('{A′D′} = 2{A′B′}.')],
    sol:'ABCO là hình thoi (là hình bình hành) nên hình biểu diễn A′B′C′O′ là hình bình hành. Phép chiếu song song không giữ góc, không giữ tỉ số độ dài hai đoạn thẳng không song song (AD và AB), nên các khẳng định còn lại nói chung sai.',chk:()=>true});
});
DS11n('ds11z-14-par',4,'TH',[14],r=>{
  return mkDS(r,{stem:V11('Qua một phép chiếu song song lên mặt phẳng ({P}) (phương chiếu không song song với ({ABCD})), hình bình hành {ABCD} có tâm {O} biến thành hình {A′B′C′D′}, {O} biến thành {O′}. Xét tính đúng sai của các khẳng định sau:'),items:[
    {t:V11('{A′B′C′D′} là một hình bình hành.'),f:V11('{A′B′C′D′} có thể là một hình thang không phải hình bình hành.'),why:'Phép chiếu song song biến hai đường thẳng song song thành hai đường thẳng song song (hoặc trùng nhau), nên A′B′ ∥ C′D′, A′D′ ∥ B′C′.'},
    {t:V11('{O′} là giao điểm của {A′C′} và {B′D′}.'),f:V11('{O′} có thể không nằm trên {A′C′}.'),why:'Phép chiếu song song giữ tính thẳng hàng và trung điểm, nên O′ là trung điểm của A′C′ và B′D′.'},
    {t:V11('Nếu {ABCD} là hình vuông thì {A′B′C′D′} chưa chắc là hình vuông.'),f:V11('Nếu {ABCD} là hình vuông thì {A′B′C′D′} luôn là hình vuông.'),why:'Phép chiếu song song không bảo toàn góc vuông và độ dài.'},
    {t:V11('{A′B′} = {C′D′}.'),f:V11('{A′B′} = {AB}.'),why:'AB và CD song song, bằng nhau nên hình chiếu bằng nhau (tỉ số độ dài bằng 1); độ dài A′B′ nói chung khác AB.'}],chk:()=>true});
});
TLN11n('t11z-14-shadow',4,'TH',[14],r=>{
  for(;;){const h1=r.pick([1.2,1.5,1.6,2]),k=r.pick([0.6,0.75,0.8,1.2,1.25,1.5]),h2=r.pick([3,4,5,6,8]),s1=Math.round(h1*k*100)/100,v=h2*k;if(!Number.isInteger(Math.round(v*100)/100*10)||Math.abs(h1*k-s1)>1e-9)continue;
    return{kind:'tln',stem:`Dưới ánh nắng mặt trời (các tia nắng coi như song song), một cây cọc thẳng đứng cao ${fmt(h1)} m có bóng trên mặt đất dài ${fmt(s1)} m. Cùng lúc đó, một cột điện thẳng đứng cao ${h2} m ở gần đó có bóng dài bao nhiêu mét?`,ans:Math.round(v*10)/10,unit:'m',
      sol:`Bóng là hình chiếu song song của cọc và cột lên mặt đất theo phương tia nắng. Cọc và cột cùng thẳng đứng (song song) nên tỉ số độ dài được giữ: ${fr('bóng cột',h2)} = ${fr(fmt(s1),fmt(h1))}, suy ra bóng cột dài ${h2}·${fr(fmt(s1),fmt(h1))} = ${fmt(Math.round(v*10)/10)} (m).`,chk:()=>near(h2*s1/h1,v,1e-9)}}
});
TLN11n('t11z-14-cent',4,'TH',[14],r=>{
  const x=3*r.int(2,9),gm=r.chance(.5),v=gm?x/3:2*x/3;
  return{kind:'tln',stem:`Qua một phép chiếu song song, tam giác ${I('ABC')} biến thành tam giác ${I('A′B′C′')}, trọng tâm ${I('G')} của tam giác ${I('ABC')} biến thành ${I('G′')}. Gọi ${I('M′')} là trung điểm của ${I('B′C′')}, biết ${I('A′M′')} = ${x} cm. Tính ${gm?I("G′M′"):I("A′G′")} (đơn vị: cm).`,ans:v,unit:'cm',
    sol:`Phép chiếu song song biến trọng tâm thành trọng tâm, nên G′ là trọng tâm tam giác A′B′C′, nằm trên trung tuyến A′M′ và ${gm?`G′M′ = ${fr(1,3)}A′M′`:`A′G′ = ${fr(2,3)}A′M′`} = ${v} (cm).`,chk:()=>true};
});
TL11n('tl11z-14-rep',4,'TH',[14],r=>({kind:'tl',title:'Phép chiếu song song',parts:[
    {pts:.5,html:V11('Cho tam giác đều {ABC} có tâm {O} và hình biểu diễn của nó là tam giác {A′B′C′}. Nêu cách xác định hình biểu diễn {O′} của {O} và giải thích.')},
    {pts:.5,html:V11('Hình chữ nhật {ABCD} có hình biểu diễn là {A′B′C′D′}; {M} là trung điểm của {AB}, {O} là giao điểm hai đường chéo. Chứng minh rằng hình biểu diễn {M′O′} của {MO} song song với {A′D′}.')}],
  sol:[ptxt([[`Trong tam giác đều, tâm O là trọng tâm. Phép chiếu song song biến trung điểm thành trung điểm nên biến trung tuyến thành trung tuyến, biến trọng tâm thành trọng tâm.`,.25],[`Vậy O′ là trọng tâm tam giác A′B′C′: giao điểm của hai đường trung tuyến của tam giác A′B′C′.`,.25]]),
    ptxt([[`M′ là trung điểm của A′B′, O′ là giao điểm của A′C′ và B′D′ (trung điểm mỗi đường) vì phép chiếu song song giữ trung điểm, giữ tính song song; A′B′C′D′ là hình bình hành.`,.25],[`Trong tam giác A′B′D′ (hay B′A′D′), M′O′ là đường trung bình nên M′O′ ∥ A′D′ (MO ∥ AD được giữ qua phép chiếu).`,.25]])],chk:()=>true}),undefined,'b');

/* ======================= Bài 17: Hàm số liên tục ======================= */
N11n('k11z-17-int',5,'TH',[17],r=>{
  for(;;){const a=r.int(-5,3),b=a+r.int(1,5),c=r.int(-6,6);if(c===-a||c===-b)continue;
    const den=`${X11}${sup(2)} ${a+b===0?'':`${a+b>0?MINUS:'+'} ${Math.abs(a+b)===1?'':Math.abs(a+b)}${X11} `}${a*b===0?'':`${a*b<0?MINUS:'+'} ${Math.abs(a*b)}`}`.trim();
    const iv=(l,u)=>`(${typeof l==='number'?sg(l):l}; ${typeof u==='number'?sg(u):u})`,ok=r.pick([iv(a,b),iv(b,'+∞'),iv('−∞',a)]);
    const wr=[iv(a-1,a+1),iv(b-1,b+2),iv('−∞',b),iv(a,'+∞')];
    return mkTxt(r,{stem:`Hàm số ${I('y')} = ${fr(`${X11} ${c<0?MINUS:'+'} ${Math.abs(c)}`.replace(' + 0',''),den)} liên tục trên khoảng nào sau đây?`,correct:ok,wrongs:wr,
      sol:`Hàm phân thức liên tục trên từng khoảng của tập xác định. Mẫu bằng 0 khi x = ${sg(a)} hoặc x = ${sg(b)}, nên hàm số liên tục trên (−∞; ${sg(a)}), (${sg(a)}; ${sg(b)}), (${sg(b)}; +∞). Các khoảng còn lại chứa ${sg(a)} hoặc ${sg(b)}.`,
      chk:()=>[[a-1,a+1],[b-1,b+2],[-1e9,b],[a,1e9]].every(([l,u])=>(l<a&&a<u)||(l<b&&b<u))})}
});
N11n('k11z-17-sqrt',5,'TH',[17],r=>{
  const a=r.int(-4,3),b=a+r.int(1,5),S=x=>sg(x);
  return mkTxt(r,{stem:`Hàm số ${I('y')} = ${rt(`${X11} ${a<0?'+':MINUS} ${Math.abs(a)}`.replace(/ [+−] 0$/,''))} + ${fr(1,`${X11} ${b<0?'+':MINUS} ${Math.abs(b)}`.replace(/ [+−] 0$/,''))} liên tục trên tập hợp nào sau đây?`,correct:`[${S(a)}; ${S(b)}) ∪ (${S(b)}; +∞)`,
    wrongs:[`(${S(a)}; +∞)`,`[${S(a)}; +∞)`,`ℝ \\ {${S(b)}}`],sol:`Tập xác định: x ≥ ${S(a)} và x ≠ ${S(b)}. Hàm số sơ cấp liên tục trên các khoảng (nửa khoảng) của tập xác định: [${S(a)}; ${S(b)}) và (${S(b)}; +∞).`,chk:()=>b>a});
});
N11n('k11z-17-pt',5,'NB',[17],r=>{
  const a=r.nz(-6,6),num=`${X11}${sup(2)} ${MINUS} ${a*a}`,den=`${X11} ${a<0?'+':MINUS} ${Math.abs(a)}`;
  return mkNum(r,{stem:`Cho hàm số ${I('f')}(${X11}) = ${fr(num,den)} khi ${X11} ≠ ${sg(a)} và ${I('f')}(${sg(a)}) = ${I('m')}. Hàm số liên tục tại ${X11} = ${sg(a)} khi ${I('m')} bằng`,correct:2*a,cands:[a,0,-2*a,a*a,1],
    sol:`Với x ≠ ${sg(a)}: f(x) = x ${a<0?'−':'+'} ${Math.abs(a)} nên lim${sub(`x→${sg(a)}`)} f(x) = ${sg(2*a)}. Hàm số liên tục tại ${sg(a)} khi m = ${sg(2*a)}.`,chk:()=>{const x=a+1e-6;return near((x*x-a*a)/(x-a),2*a,1e-4)}});
});
N11n('k11z-17-disc',5,'NB',[17],r=>{
  const a=r.nz(-5,5),xa=`${X11} ${a<0?'+':MINUS} ${Math.abs(a)}`;
  return mkTxt(r,{stem:`Hàm số nào sau đây không liên tục tại ${X11} = ${sg(a)}?`,correct:`${I('y')} = ${fr(1,xa)}`,wrongs:[`${I('y')} = ${X11}${sup(2)} ${MINUS} ${Math.abs(a)}${X11}`,`${I('y')} = ${fr(`${X11} + 1`,`${X11}${sup(2)} + 1`)}`,`${I('y')} = |${xa}|`],
    sol:`y = 1/(${xa.replace(/<[^>]+>/g,'')}) không xác định tại x = ${sg(a)} nên không liên tục tại đó; các hàm còn lại xác định trên ℝ và liên tục tại ${sg(a)}.`,chk:()=>true});
});
TLN11n('t11z-17-radm',5,'VD',[17],r=>{
  for(;;){const q=r.int(1,5),c=r.int(-3,4),p=q*q-c;if(p===0)continue;const v=1/(2*q),ans=r2(v);
    const inner=`${X11} ${p<0?MINUS:'+'} ${Math.abs(p)}`,den=c===0?X11:`${X11} ${c<0?'+':MINUS} ${Math.abs(c)}`;
    return{kind:'tln',stem:`Cho hàm số ${I('f')}(${X11}) = ${fr(`${rt(inner)} ${MINUS} ${q}`,den)} khi ${X11} ≠ ${sg(c)} và ${I('f')}(${sg(c)}) = ${I('m')}. Tìm ${I('m')} để hàm số liên tục tại ${X11} = ${sg(c)}${Number.isInteger(v*100)?'':' (làm tròn kết quả đến hàng phần trăm)'}.`,ans,unit:'',
      sol:`Với x ≠ ${sg(c)}: f(x) = ${fr(`${inner} − ${q*q}`,`(${den})(${rt(inner)} + ${q})`)} = ${fr(1,`${rt(inner)} + ${q}`)}. Do đó lim${sub(`x→${sg(c)}`)} f(x) = ${fr(1,2*q)}; hàm số liên tục tại ${sg(c)} khi m = ${fr(1,2*q)} ≈ ${fmt(ans)}.`,
      chk:()=>{const x=c+1e-6;return Math.abs((Math.sqrt(x+p)-q)/(x-c)-v)<1e-4}}}
});
TLN11n('t11z-17-grav',5,'TH',[17],r=>{
  const R=r.pick([2,3,4]),a=r.int(1,6),k=a*R**3;
  return{kind:'tln',stem:`Một mô hình lực hút của hành tinh lên vật cách tâm hành tinh một khoảng ${I('r')} (đơn vị quy ước) cho bởi ${I('F')}(${I('r')}) = ${I('a')}${I('r')} khi 0 &lt; ${I('r')} &lt; ${R} và ${I('F')}(${I('r')}) = ${fr(k,`${I('r')}${sup(2)}`)} khi ${I('r')} ≥ ${R} (${R} là bán kính hành tinh). Tìm ${I('a')} để ${I('F')} liên tục trên (0; +∞).`,ans:a,unit:'',
    sol:`Trên từng khoảng, F liên tục. Tại r = ${R}: lim${sub(`r→${R}⁻`)} F(r) = ${R}a, F(${R}) = lim${sub(`r→${R}⁺`)} F(r) = ${fr(k,R*R)} = ${fmt(k/(R*R))}. F liên tục ⟺ ${R}a = ${fmt(k/(R*R))} ⟺ a = ${a}.`,chk:()=>near(a*R,k/(R*R))};
});
TL11n('tl11z-17-param',5,'VD',[17],r=>{
  const pp=r.nz(-2,3),c=r.nz(-3,4),mm=r.nz(-4,4),d=pp*pp-mm*pp-c*pp;
  return{kind:'tl',title:'Hàm số liên tục',parts:[
    {pts:.5,html:`Cho hàm số ${I('f')}(${X11}) = ${X11}${sup(2)} ${MINUS} ${I('m')}${X11} khi ${X11} ≤ ${sg(pp)} và ${I('f')}(${X11}) = ${c===1?'':c===-1?MINUS:sg(c)}${X11}${d?` ${d<0?MINUS:'+'} ${Math.abs(d)}`:''} khi ${X11} &gt; ${sg(pp)}. Tìm ${I('m')} để hàm số liên tục tại ${X11} = ${sg(pp)}.`},
    {pts:.5,html:`Với ${I('m')} vừa tìm được, xét tính liên tục của hàm số trên ℝ.`}],
    sol:[ptxt([[`f(${sg(pp)}) = lim${sub(`x→${sg(pp)}⁻`)} f(x) = ${pp*pp} − ${pp<0?`(${sg(pp)})`:pp}m; lim${sub(`x→${sg(pp)}⁺`)} f(x) = ${sg(c*pp+d)}.`,.25],[`Liên tục tại ${sg(pp)} ⟺ ${pp*pp} − ${pp<0?`(${sg(pp)})`:pp}m = ${sg(c*pp+d)} ⟺ m = ${sg(mm)}.`,.25]]),
      ptxt([[`Trên (−∞; ${sg(pp)}) và (${sg(pp)}; +∞), f là hàm đa thức nên liên tục.`,.25],[`Cùng với tính liên tục tại x = ${sg(pp)}, hàm số liên tục trên ℝ.`,.25]])],
    chk:()=>pp*pp-mm*pp===c*pp+d};
},undefined,'a');

/* ======================= Bài 22: Hai đường thẳng vuông góc ======================= */
const CUBEANG11=[['AB','C′D′',0,'AB ∥ C′D′'],['AB','A′D′',90,'A′D′ ∥ AD và AD ⊥ AB'],['AC','B′D′',90,'B′D′ ∥ BD và AC ⊥ BD'],['AC','A′B′',45,'A′B′ ∥ AB, góc giữa AC và AB là ∠CAB = 45°'],
  ['AB′','BC′',60,'BC′ ∥ AD′, tam giác AB′D′ đều (ba đường chéo mặt) nên góc bằng 60°'],['A′C′','BD',90,'A′C′ ∥ AC và AC ⊥ BD'],['AD′','B′C',90,'B′C ∥ A′D và AD′ ⊥ A′D (hai đường chéo hình vuông)']];
N11n('m11z-7-cubeang',7,'TH',[22],r=>{
  const [p,q,a,why]=r.pick(CUBEANG11);
  return mkTxt(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')}. Góc giữa hai đường thẳng ${I(p)} và ${I(q)} bằng`,correct:ang11(a),wrongs:[0,30,45,60,90].filter(x=>x!==a).slice(0,3).map(ang11),sol:`${why}; vậy góc giữa ${p} và ${q} bằng ${a}°.`,chk:()=>true});
});
N11n('m11z-7-tetra',7,'NB',[22],r=>{
  if(r.chance(.5))return mkTxt(r,{stem:V11('Cho tứ diện đều {ABCD}. Góc giữa hai đường thẳng {AB} và {CD} bằng'),correct:'90°',wrongs:['60°','45°','30°'],
    sol:'Gọi M là trung điểm CD: AM ⊥ CD, BM ⊥ CD (trung tuyến của tam giác đều) nên CD ⊥ (ABM), suy ra CD ⊥ AB. Góc bằng 90°.',chk:()=>true});
  return mkTxt(r,{stem:V11('Cho tứ diện đều {ABCD}. Gọi {M} là trung điểm của {BC}. Góc giữa hai đường thẳng {AB} và {MN} với {N} là trung điểm của {AC} bằng'),correct:'0°',wrongs:['60°','90°','45°'],
    sol:'MN là đường trung bình của tam giác ABC nên MN ∥ AB, góc giữa chúng bằng 0°.',chk:()=>true});
});
N11n('m11z-7-perpprop',7,'NB',[22],r=>{
  const C=r.pick([['Cho hai đường thẳng {a}, {b} song song và đường thẳng {c} vuông góc với {a}. Khẳng định nào sau đây đúng?','{c} vuông góc với {b}.',['{c} song song với {b}.','{c} cắt {b}.','{c} chéo với {b} và không vuông góc với {b}.'],'Nếu a ∥ b và c ⊥ a thì c ⊥ b.'],
    ['Trong không gian, hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì','có thể song song, cắt nhau hoặc chéo nhau.',['song song với nhau.','vuông góc với nhau.','cắt nhau.'],'Ví dụ trong hình lập phương ABCD.A′B′C′D′: AB, AD, A′B′, A′D′ đều vuông góc với AA′ nhưng AB ∥ A′B′, AB cắt AD, AB chéo A′D′.']]);
  return mkTxt(r,{stem:V11(C[0]),correct:V11(C[1]),wrongs:C[2].map(V11),sol:C[3],chk:()=>true});
});
TLN11n('t11z-7-cubeang',7,'TH',[22],r=>{
  const [p,q,a,why]=r.pick(CUBEANG11.filter(x=>x[2]!==0));
  return{kind:'tln',stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')}. Tính số đo góc giữa hai đường thẳng ${I(p)} và ${I(q)} (đơn vị: độ).`,ans:a,unit:'°',sol:`${why}; góc bằng ${a}°.`,chk:()=>true};
});
TLN11n('t11z-7-tetmid',7,'VD',[22],r=>{
  const a=r.int(2,6),[mn,mh,th]=r.pick([[`${a}${rt(3)}`,a*Math.sqrt(3),60],[`${a}${rt(2)}`,a*Math.SQRT2,90],[`${a}`,a,60]]);
  return{kind:'tln',stem:`Cho tứ diện ${I('ABCD')} có ${I('AB')} = ${I('CD')} = ${2*a}. Gọi ${I('M')}, ${I('N')} lần lượt là trung điểm của ${I('BC')}, ${I('AD')}, biết ${I('MN')} = ${mn}. Tính số đo góc giữa hai đường thẳng ${I('AB')} và ${I('CD')} (đơn vị: độ).`,ans:th,unit:'°',
    sol:`Gọi P là trung điểm AC: PM ∥ AB, PM = ${a}; PN ∥ CD, PN = ${a}. cos∠MPN = ${fr('PM² + PN² − MN²','2·PM·PN')} = ${fr(`${2*a*a} − ${Math.round(mh*mh)}`,2*a*a)} = ${qh(Q(2*a*a-Math.round(mh*mh),2*a*a))}, nên ∠MPN = ${Math.round(Math.acos((2*a*a-mh*mh)/(2*a*a))*180/Math.PI)}°. Góc giữa AB và CD bằng góc giữa PM và PN: ${th}°.`,
    chk:()=>{const g=Math.acos((2*a*a-mh*mh)/(2*a*a))*180/Math.PI;return Math.abs(Math.min(g,180-g)-th)<1e-6}};
});
TL11n('tl11z-7-rect',7,'VD',[22],r=>{
  const p=r.int(2,6),q=r.int(2,6);
  return{kind:'tl',title:'Hai đường thẳng vuông góc',parts:[
    {pts:.5,html:V11(`Cho tứ diện {ABCD} có {AB} = ${2*p} cm, {CD} = ${2*q} cm. Gọi {M}, {N}, {P}, {Q} lần lượt là trung điểm của {AC}, {BC}, {BD}, {AD}. Chứng minh {MNPQ} là hình bình hành.`)},
    {pts:.5,html:V11('Biết {AB} ⊥ {CD}. Chứng minh {MNPQ} là hình chữ nhật và tính diện tích của nó.')}],
    sol:[ptxt([[`MN, QP là đường trung bình của các tam giác CAB, DAB nên MN ∥ AB, QP ∥ AB và MN = QP = ${fr('AB',2)} = ${p} cm.`,.25],[`Tứ giác MNPQ có một cặp cạnh đối song song và bằng nhau nên là hình bình hành.`,.25]]),
      ptxt([[`MQ ∥ CD (đường trung bình tam giác ACD), MN ∥ AB; vì AB ⊥ CD nên MN ⊥ MQ: hình bình hành MNPQ có một góc vuông, là hình chữ nhật.`,.25],[`MQ = ${fr('CD',2)} = ${q} cm; diện tích = MN·MQ = ${p}·${q} = ${p*q} (cm²).`,.25]])],chk:()=>true};
},undefined,'b');

/* ======================= Bài 26: Khoảng cách ======================= */
N11n('m11z-7-cubedist',7,'TH',[26],r=>{
  const a=r.int(2,9),C=r.pick([['từ điểm {A} đến mặt phẳng ({BCC′B′})',`${a}`,'AB ⊥ (BCC′B′) nên khoảng cách bằng AB'],['giữa hai mặt phẳng ({ABCD}) và ({A′B′C′D′})',`${a}`,'Hai mặt phẳng song song, khoảng cách bằng AA′'],
    ['giữa hai đường thẳng {AA′} và {CC′}',`${a}${rt(2)}`,'AA′ ∥ CC′, khoảng cách bằng AC (AC vuông góc với cả hai)'],['giữa hai đường thẳng {AB} và {C′D′}',`${a}${rt(2)}`,'AB ∥ C′D′ và BC′ vuông góc với cả hai, khoảng cách bằng BC′'],['giữa hai đường thẳng {AB} và {CC′}',`${a}`,'BC vuông góc với cả AB và CC′ nên BC là đoạn vuông góc chung']]);
  const all=[`${a}`,`${a}${rt(2)}`,`${a}${rt(3)}`,half2(a),`${2*a}`];
  return mkTxt(r,{stem:V11(`Cho hình lập phương {ABCD.A′B′C′D′} có cạnh bằng ${a}. Khoảng cách ${C[0]} bằng`),correct:C[1],wrongs:all.filter(x=>x!==C[1]).slice(0,3),sol:`${C[2]} = ${C[1]}.`,chk:()=>true});
});
N11n('m11z-7-sadist',7,'NB',[26],r=>{
  let ab,ad,sa;do{ab=r.int(2,9);ad=r.int(2,9);sa=r.int(2,9)}while(ab===ad||ab===sa||ad===sa);
  const C=r.pick([['từ điểm {B} đến mặt phẳng ({SAD})',ab,'BA ⊥ AD, BA ⊥ SA nên BA ⊥ (SAD); khoảng cách bằng AB'],['từ điểm {D} đến mặt phẳng ({SAB})',ad,'DA ⊥ AB, DA ⊥ SA nên DA ⊥ (SAB); khoảng cách bằng AD'],
    ['từ điểm {S} đến mặt phẳng ({ABCD})',sa,'SA ⊥ (ABCD) nên khoảng cách bằng SA'],['từ điểm {C} đến mặt phẳng ({SAB})',ad,'CB ⊥ AB, CB ⊥ SA nên CB ⊥ (SAB); khoảng cách bằng BC = AD']]);
  return mkNum(r,{stem:V11(`Cho hình chóp {S.ABCD} có đáy {ABCD} là hình chữ nhật, {AB} = ${ab}, {AD} = ${ad}, {SA} ⊥ ({ABCD}) và {SA} = ${sa}. Khoảng cách ${C[0]} bằng`),correct:C[1],cands:[ab,ad,sa,ab+ad].filter(x=>x!==C[1]),sol:`${C[2]} = ${C[1]}.`,chk:()=>true});
});
N11n('m11z-7-common',7,'TH',[26],r=>{
  const C=r.pick([['Cho hình chóp {S.ABC} có {SA} ⊥ ({ABC}) và tam giác {ABC} vuông tại {B}. Đoạn vuông góc chung của hai đường thẳng {SA} và {BC} là','{AB}',['{AC}','{SB}','{SC}'],'AB ⊥ SA (vì SA ⊥ (ABC)) và AB ⊥ BC nên AB là đoạn vuông góc chung.'],
    ['Cho hình chóp {S.ABCD} có đáy là hình vuông, {SA} ⊥ ({ABCD}). Đoạn vuông góc chung của hai đường thẳng {SA} và {CD} là','{AD}',['{AC}','{SD}','{BD}'],'AD ⊥ SA và AD ⊥ CD nên AD là đoạn vuông góc chung.'],
    ['Cho hình lập phương {ABCD.A′B′C′D′}. Đoạn vuông góc chung của hai đường thẳng {AA′} và {BC} là','{AB}',['{AC}','{A′B}','{A′C}'],'AB ⊥ AA′ và AB ⊥ BC nên AB là đoạn vuông góc chung.']]);
  return mkTxt(r,{stem:V11(C[0]),correct:V11(C[1]),wrongs:C[2].map(V11),sol:C[3],chk:()=>true});
});
N11n('m11z-7-bsac',7,'TH',[26],r=>{
  const c=r.int(2,9);
  return mkTxt(r,{stem:V11(`Cho hình chóp {S.ABCD} có đáy {ABCD} là hình vuông cạnh ${c}, {SA} ⊥ ({ABCD}). Khoảng cách từ {B} đến mặt phẳng ({SAC}) bằng`),correct:c%2?fr(`${c}${rt(2)}`,2):`${c/2===1?'':c/2}${rt(2)}`,
    wrongs:[`${c}${rt(2)}`,`${c}`,c%2?fr(c,2):`${c/2}`],sol:`Gọi O là tâm hình vuông: BO ⊥ AC, BO ⊥ SA nên BO ⊥ (SAC). Khoảng cách bằng BO = ${fr('BD',2)} = ${half2(c)}.`,chk:()=>true});
});
TLN11n('t11z-7-boxd',7,'VD',[26],r=>{
  for(;;){const a=r.int(2,9),b=r.int(2,9),h=r.int(2,9);if(a===b)continue;const v=a*b/Math.hypot(a,b),ans=r2(v);if(Math.abs(v*100-Math.floor(v*100)-0.5)<1e-6)continue;
    return{kind:'tln',stem:`Cho hình hộp chữ nhật ${I('ABCD.A′B′C′D′')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}, ${I('AA′')} = ${h}. Tính khoảng cách giữa hai đường thẳng ${I('AA′')} và ${I('BD')} (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`Kẻ AH ⊥ BD (H thuộc BD). AH ⊥ AA′ (vì AA′ ⊥ (ABCD)) nên AH là đoạn vuông góc chung. AH = ${fr('AB·AD','BD')} = ${fr(a*b,rt(a*a+b*b))} ≈ ${fmt(ans)}.`,chk:()=>Math.abs(v-ans)<0.0051}}
});
TLN11n('t11z-7-trirect',7,'VD',[26],r=>{
  for(;;){const a=r.int(1,6),b=r.int(1,6),c=r.int(1,6),v=1/Math.sqrt(1/a**2+1/b**2+1/c**2),ans=r2(v);if(Math.abs(v*100-Math.floor(v*100)-0.5)<1e-6)continue;
    return{kind:'tln',stem:`Cho tứ diện ${I('OABC')} có ${I('OA')}, ${I('OB')}, ${I('OC')} đôi một vuông góc và ${I('OA')} = ${a}, ${I('OB')} = ${b}, ${I('OC')} = ${c}. Tính khoảng cách từ ${I('O')} đến mặt phẳng (${I('ABC')}) (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
      sol:`Gọi d là khoảng cách cần tìm: ${fr(1,'d²')} = ${fr(1,'OA²')} + ${fr(1,'OB²')} + ${fr(1,'OC²')} = ${fr(1,a*a)} + ${fr(1,b*b)} + ${fr(1,c*c)}, suy ra d ≈ ${fmt(ans)}.`,chk:()=>Math.abs(v-ans)<0.0051}}
});

/* ======================= Bài 28: Biến cố hợp, giao, độc lập ======================= */
N11n('m11z-8-indep',8,'TH',[28],r=>{
  const IND=['Gieo một đồng xu hai lần. {A}: “Lần thứ nhất xuất hiện mặt ngửa”, {B}: “Lần thứ hai xuất hiện mặt sấp”.','Hai xạ thủ bắn độc lập, mỗi người một viên vào bia. {A}: “Xạ thủ thứ nhất bắn trúng”, {B}: “Xạ thủ thứ hai bắn trúng”.','Gieo hai con xúc xắc. {A}: “Con thứ nhất xuất hiện mặt 6 chấm”, {B}: “Con thứ hai xuất hiện mặt chẵn”.'];
  const DEP=['Một hộp có 3 bi đỏ, 2 bi xanh; lấy lần lượt 2 bi không hoàn lại. {A}: “Bi thứ nhất màu đỏ”, {B}: “Bi thứ hai màu đỏ”.','Gieo một con xúc xắc. {A}: “Xuất hiện mặt chẵn”, {B}: “Xuất hiện mặt có số chấm lớn hơn 3”.','Gieo một con xúc xắc. {A}: “Xuất hiện mặt 6 chấm”, {B}: “Xuất hiện mặt có số chấm nhỏ hơn 6”.','Chọn ngẫu nhiên một học sinh trong lớp. {A}: “Học sinh đó là nam”, {B}: “Học sinh đó là nữ”.'];
  const ok=r.pick(IND);
  return mkTxt(r,{stem:'Trong mỗi phép thử sau, cặp biến cố nào là hai biến cố độc lập?',correct:V11(ok),wrongs:r.shuffle(DEP).slice(0,3).map(V11),
    sol:'Hai biến cố độc lập nếu việc xảy ra hay không xảy ra của biến cố này không ảnh hưởng đến xác suất xảy ra của biến cố kia. Ở các trường hợp còn lại, biết A xảy ra làm thay đổi xác suất của B (lấy không hoàn lại, hoặc cùng một lần gieo).',chk:()=>true});
});
N11n('m11z-8-pair',8,'NB',[28],r=>{
  return mkTxt(r,{stem:V11('Cho {A} và {B} là hai biến cố độc lập. Khẳng định nào sau đây đúng?'),correct:`${I('A̅')} và ${I('B̅')} là hai biến cố độc lập.`,wrongs:[`${I('A')} và ${I('A̅')} là hai biến cố độc lập.`,`${I('A')} và ${I('B')} là hai biến cố xung khắc.`,`P(${I('A')} ∪ ${I('B')}) = P(${I('A')}) + P(${I('B')}).`],
    sol:'Nếu A, B độc lập thì các cặp A và B̄, Ā và B, Ā và B̄ cũng độc lập. Độc lập không có nghĩa là xung khắc.',chk:()=>true});
});
/* không gian mẫu hai lần gieo xúc xắc / ba lần gieo đồng xu, đếm kết quả thuận lợi */
const EV11=[['tổng số chấm bằng 7',(a,b)=>a+b===7],['hai lần gieo có số chấm bằng nhau',(a,b)=>a===b],['lần thứ nhất xuất hiện mặt 6 chấm',(a,b)=>a===6],['tích số chấm là số lẻ',(a,b)=>a*b%2===1],['tổng số chấm lớn hơn 9',(a,b)=>a+b>9],['lần thứ hai xuất hiện mặt 1 chấm',(a,b)=>b===1],['tổng số chấm chia hết cho 5',(a,b)=>(a+b)%5===0]];
N11n('m11z-8-count',8,'TH',[28],r=>{
  for(;;){const [e1,e2]=r.shuffle(EV11).slice(0,2),uni=r.chance(.5);let n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const x=e1[1](a,b),y=e2[1](a,b);if(uni?(x||y):(x&&y))n++}
    if(n===0)continue;let n1=0,n2=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){if(e1[1](a,b))n1++;if(e2[1](a,b))n2++}
    return mkNum(r,{stem:`Gieo một con xúc xắc cân đối hai lần. Gọi ${I('A')}: “${e1[0]}”, ${I('B')}: “${e2[0]}”. Số kết quả thuận lợi cho biến cố ${uni?`${I('A')} ∪ ${I('B')}`:`${I('A')}${I('B')}`} là`,correct:n,cands:[n1+n2,n1,n2,36-n,n+1].filter(x=>x>=0),
      sol:`n(A) = ${n1}, n(B) = ${n2}. Liệt kê các cặp (lần 1; lần 2) thoả mãn ${uni?'A hoặc B':'cả A và B'}: có ${n} kết quả.`,chk:()=>true})}
});
TLN11n('t11z-8-cards',8,'TH',[28],r=>{
  for(;;){const [p,q]=r.pick([[2,3],[3,5],[2,5],[4,6],[3,4]]),N=r.int(15,40),uni=r.chance(.6);let n=0;for(let i=1;i<=N;i++){const x=i%p===0,y=i%q===0;if(uni?(x||y):(x&&y))n++}if(!n)continue;
    return{kind:'tln',stem:`Một hộp có ${N} tấm thẻ đánh số từ 1 đến ${N}. Rút ngẫu nhiên một tấm. Gọi ${I('A')}: “số trên thẻ chia hết cho ${p}”, ${I('B')}: “số trên thẻ chia hết cho ${q}”. Có bao nhiêu kết quả thuận lợi cho biến cố ${uni?`${I('A')} ∪ ${I('B')}`:`${I('A')}${I('B')}`}?`,ans:n,unit:'',
      sol:`Có ${Math.floor(N/p)} số chia hết cho ${p}, ${Math.floor(N/q)} số chia hết cho ${q}, ${Math.floor(N/(p*q/gcd(p,q)))} số chia hết cho cả hai (bội của ${p*q/gcd(p,q)}). ${uni?`n(A ∪ B) = ${Math.floor(N/p)} + ${Math.floor(N/q)} − ${Math.floor(N/(p*q/gcd(p,q)))} = ${n}.`:`n(AB) = ${n}.`}`,
      chk:()=>n===(uni?Math.floor(N/p)+Math.floor(N/q)-Math.floor(N/(p*q/gcd(p,q))):Math.floor(N/(p*q/gcd(p,q))))}}
});
TLN11n('t11z-8-coins',8,'NB',[28],r=>{
  const E=[['lần đầu xuất hiện mặt ngửa',s=>s[0]==='N'],['có đúng hai lần xuất hiện mặt ngửa',s=>s.split('N').length-1===2],['lần cuối xuất hiện mặt sấp',s=>s[2]==='S'],['có ít nhất hai lần xuất hiện mặt sấp',s=>s.split('S').length-1>=2],['ba lần gieo cùng một mặt',s=>s==='NNN'||s==='SSS']];
  for(;;){const [e1,e2]=r.shuffle(E).slice(0,2),uni=r.chance(.5),om=[];for(const a of 'NS')for(const b of 'NS')for(const c of 'NS')om.push(a+b+c);
    const ok=om.filter(s=>uni?(e1[1](s)||e2[1](s)):(e1[1](s)&&e2[1](s)));if(!ok.length)continue;
    return{kind:'tln',stem:`Gieo một đồng xu cân đối ba lần liên tiếp. Gọi ${I('A')}: “${e1[0]}”, ${I('B')}: “${e2[0]}”. Biến cố ${uni?`${I('A')} ∪ ${I('B')}`:`${I('A')}${I('B')}`} có bao nhiêu kết quả thuận lợi?`,ans:ok.length,unit:'',
      sol:`Kí hiệu N là ngửa, S là sấp. Không gian mẫu có 8 kết quả. Các kết quả thuận lợi: ${ok.join(', ')} – có ${ok.length} kết quả.`,chk:()=>true}}
});
TL11n('tl11z-8-sets',8,'TH',[28],r=>{
  const N=r.pick([12,15,18,20]),p=2,q=3,A=[],B=[];for(let i=1;i<=N;i++){if(i%p===0)A.push(i);if(i%q===0)B.push(i)}
  const U=[...new Set([...A,...B])].sort((x,y)=>x-y),AB=A.filter(x=>B.includes(x));
  return{kind:'tl',title:'Biến cố hợp, biến cố giao',parts:[
    {pts:.5,html:`Một hộp có ${N} tấm thẻ đánh số từ 1 đến ${N}. Rút ngẫu nhiên một tấm thẻ. Gọi ${I('A')}: “số trên thẻ là số chẵn”, ${I('B')}: “số trên thẻ chia hết cho 3”. Mô tả các biến cố ${I('A')} ∪ ${I('B')} và ${I('A')}${I('B')} bằng tập hợp.`},
    {pts:.5,html:`Hai biến cố ${I('A')} và ${I('B')} có xung khắc không? Tính số kết quả thuận lợi cho biến cố ${I('A')} ∪ ${I('B')}.`}],
    sol:[ptxt([[`A ∪ B = {${U.join('; ')}}.`,.25],[`AB = {${AB.join('; ')}}.`,.25]]),ptxt([[`AB ≠ ∅ (ví dụ thẻ số 6) nên A và B không xung khắc.`,.25],[`n(A ∪ B) = n(A) + n(B) − n(AB) = ${A.length} + ${B.length} − ${AB.length} = ${U.length}.`,.25]])],chk:()=>U.length===A.length+B.length-AB.length};
},undefined,'b');
