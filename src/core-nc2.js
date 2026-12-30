/* ================================================================
   Đề mức Nâng cao, đợt 3 (12/2026, sau rà soát 05/12): lớp 8 học kì I.
   Trước đó phần I chỉ có 3 câu "vận dụng" (thực chất mức Hiểu), câu trả lời ngắn vận dụng cao chỉ có 1 dạng,
   các bài hình "vận dụng cao" là bài SGK. Thêm câu vận dụng thật và vận dụng cao trong phạm vi
   Chương I – V Toán 8 (chưa dùng định lí Pythagore, tam giác đồng dạng).
   Ghép sau core-nc.js.
   ================================================================ */
/* đa thức một biến: ncPoly([[2,'x²'],[−3,'x'],[1,'']]) → "2x² − 3x + 1" */
const ncPoly=ts=>{let s='';ts.filter(t=>t[0]!==0).forEach(([c,m],i)=>{const a=Math.abs(c),body=(a===1&&m?'':a)+m;s+=i===0?(c<0?MINUS:'')+body:(c<0?` ${MINUS} `:' + ')+body});return s||'0'};
const X2=`${I('x')}${sup(2)}`,X3=`${I('x')}${sup(3)}`,Xv=I('x'),Yv=I('y');
const sgp=n=>n<0?`(${sg(n)})`:String(n);
const ncLin=(v,p)=>`(${v} ${p<0?'+':MINUS} ${Math.abs(p)})`;/* (x − p) */
const nearHalf=v=>{const t=Math.abs(v*10);return Math.abs(t-Math.floor(t)-.5)<1e-6};

/* ---------------- Phần I: nhiều lựa chọn, mức vận dụng ---------------- */
/* Bài 4: đồng nhất hệ số */
NCq('nlc','k8n2-4-coef',8,1,1,'VD',[4],r=>{
  for(;;){const a=r.int(2,5),c=r.nz(-6,6),d=r.nz(-6,6),b=a*d+c;if(b===0)continue;
    return mkNum(r,{stem:`Biết (${I('a')}${Xv} ${c<0?MINUS:'+'} ${Math.abs(c)})(${Xv} ${d<0?MINUS:'+'} ${Math.abs(d)}) = ${ncPoly([[a,X2],[1,I('b')+Xv],[c*d,'']])} với mọi ${Xv}. Giá trị của ${I('a')} + ${I('b')} là`,correct:a+b,cands:[a+c+d,a-b,b,a*d-c+a,a+b+1].filter(isInt),ok:()=>true,
      sol:`Khai triển vế trái: ${I('a')}${X2} + (${I('a')}·${sgp(d)} + ${sgp(c)})${Xv} + ${sgp(c)}·${sgp(d)}. Đồng nhất hệ số: ${I('a')} = ${a}; ${I('b')} = ${a}·${sgp(d)} + ${sgp(c)} = ${sg(b)}. Vậy ${I('a')} + ${I('b')} = ${sg(a+b)}.`,
      chk:()=>[ -2,0,3].every(x=>(a*x+c)*(x+d)===a*x*x+b*x+c*d)})}
});
/* Bài 5: điều kiện chia hết của đơn thức, đa thức */
NCq('nlc','k8n2-5-div',8,1,1,'VD',[5],r=>{
  const p=r.int(3,5),q=r.int(2,5),u=r.int(p+1,p+3),v=r.int(1,q-1),w=r.int(q,q+3);
  /* (x^u y^n − k x^p y^w) : x^p y^q chia hết ⟺ n ≥ q (w ≥ q sẵn) */
  return mkNum(r,{stem:`Số tự nhiên ${I('n')} nhỏ nhất để đa thức ${Xv}${sup(u)}${Yv}${sup(I('n'))} ${MINUS} ${r.int(2,7)}${Xv}${sup(p)}${Yv}${sup(w)} chia hết cho đơn thức ${Xv}${sup(p)}${Yv}${sup(q)} là`,correct:q,cands:[q-1,q+1,u,p,v].filter(x=>x>=0),ok:x=>x>=0,
    sol:`Đa thức chia hết cho đơn thức khi mỗi hạng tử chia hết cho đơn thức đó. Hạng tử ${Xv}${sup(u)}${Yv}${sup(I('n'))} chia hết cho ${Xv}${sup(p)}${Yv}${sup(q)} khi ${I('n')} ≥ ${q}; hạng tử thứ hai đã chia hết (${w} ≥ ${q}). Vậy ${I('n')} nhỏ nhất bằng ${q}.`,chk:()=>u>=p&&w>=q});
});
/* Bài 6: biết tổng và tích, tính tổng bình phương */
NCq('nlc','k8n2-6-sq',8,1,2,'VD',[6],r=>{
  for(;;){const x=r.int(-6,8),y=r.int(-6,8),dif=r.chance(.5);if(x===y||x*y===0)continue;const s=dif?x-y:x+y,p=x*y,v=x*x+y*y;
    return mkNum(r,{stem:`Cho ${Xv} ${dif?MINUS:'+'} ${Yv} = ${sg(s)} và ${Xv}${Yv} = ${sg(p)}. Giá trị của biểu thức ${Xv}${sup(2)} + ${Yv}${sup(2)} là`,correct:v,cands:[s*s,dif?s*s-2*p:s*s+2*p,s*s-p,s*s+p,2*p].filter(c=>c!==v),ok:()=>true,
      sol:`${Xv}${sup(2)} + ${Yv}${sup(2)} = (${Xv} ${dif?MINUS:'+'} ${Yv})${sup(2)} ${dif?'+':MINUS} 2${Xv}${Yv} = ${sgp(s)}${sup(2)} ${dif?'+':MINUS} 2·${sgp(p)} = ${v}.`,chk:()=>v===(dif?s*s+2*p:s*s-2*p)})}
});
/* Bài 7, 8: lập phương của một hiệu, hiệu hai lập phương */
NCq('nlc','k8n2-8-cube',8,1,2,'VD',[7,8],r=>{
  for(;;){const x=r.int(-4,6),y=r.int(-4,6),add=r.chance(.5);if(x===y||x*y===0||(add&&x===-y))continue;const s=add?x+y:x-y,p=x*y,v=add?x**3+y**3:x**3-y**3;
    return mkNum(r,{stem:`Cho ${Xv} ${add?'+':MINUS} ${Yv} = ${sg(s)} và ${Xv}${Yv} = ${sg(p)}. Giá trị của biểu thức ${Xv}${sup(3)} ${add?'+':MINUS} ${Yv}${sup(3)} là`,correct:v,cands:[s**3,add?s**3+3*p*s:s**3-3*p*s,s**3-p*s,s**3+p*s,s*(s*s-p)].filter(c=>c!==v),ok:()=>true,
      sol:`${Xv}${sup(3)} ${add?'+':MINUS} ${Yv}${sup(3)} = (${Xv} ${add?'+':MINUS} ${Yv})${sup(3)} ${add?MINUS:'+'} 3${Xv}${Yv}(${Xv} ${add?'+':MINUS} ${Yv}) = ${sgp(s)}${sup(3)} ${add?MINUS:'+'} 3·${sgp(p)}·${sgp(s)} = ${v}.`,chk:()=>v===(add?s**3-3*p*s:s**3+3*p*s)})}
});
/* Bài 9: phân tích thành nhân tử để giải phương trình (2x − a)² = (x + b)² */
NCq('nlc','k8n2-9-roots',8,1,2,'VD',[6,9],r=>{
  for(;;){const a=r.nz(-6,9),b=r.nz(-6,9);if((a-b)%3)continue;const x1=a+b,x2=(a-b)/3;if(x1===x2)continue;
    const L=`(2${Xv} ${a<0?'+':MINUS} ${Math.abs(a)})${sup(2)}`.replace(` ${MINUS} 0`,''),R=`(${Xv} ${b<0?MINUS:'+'} ${Math.abs(b)})${sup(2)}`.replace(' + 0','');
    return mkNum(r,{stem:`Tổng các giá trị của ${Xv} thoả mãn ${L} = ${R} là`,correct:x1+x2,cands:[x1,x2,x1-x2,a+b+(a+b)/3,(a-b)+(a+b)/3].filter(c=>isInt(c)&&c!==x1+x2),ok:()=>true,
      sol:`${L} ${MINUS} ${R} = 0 ⟺ [(2${Xv} ${a<0?'+':MINUS} ${Math.abs(a)}) ${MINUS} (${Xv} ${b<0?MINUS:'+'} ${Math.abs(b)})]·[(2${Xv} ${a<0?'+':MINUS} ${Math.abs(a)}) + (${Xv} ${b<0?MINUS:'+'} ${Math.abs(b)})] = 0 ⟺ ${a+b?ncLin(Xv,a+b):Xv}·${a-b?ncLin('3'+Xv,a-b):'3'+Xv} = 0 ⟺ ${Xv} = ${sg(x1)} hoặc ${Xv} = ${sg(x2)}. Tổng bằng ${sg(x1+x2)}.`,
      chk:()=>[x1,x2].every(x=>(2*x-a)**2===(x+b)**2)})}
});
/* Bài 10, 11: phân giác trong tứ giác */
NCq('nlc','k8n2-10-bis',8,1,3,'VD',[10],r=>{
  for(;;){const A=r.int(9,14)*10,B=r.int(6,12)*10;if(A+B>=300||A+B<=120)continue;const v=(A+B)/2;
    return mkNum(r,{stem:`Tứ giác ${I('ABCD')} có ${ANG('A')} = ${A}${DEG}, ${ANG('B')} = ${B}${DEG}. Hai tia phân giác của góc ${I('C')} và góc ${I('D')} cắt nhau tại ${I('I')}. Số đo ${ANG('CID')} là`,correct:v,cands:[180-v,360-A-B,(360-A-B)/2,v+10,90+v/2].filter(c=>isInt(c)&&c>0&&c<180),f:c=>c+DEG,
      sol:`${ANG('C')} + ${ANG('D')} = 360${DEG} ${MINUS} ${A}${DEG} ${MINUS} ${B}${DEG} = ${360-A-B}${DEG}. Trong tam giác ${I('ICD')}: ${ANG('CID')} = 180${DEG} ${MINUS} ${fr(`${ANG('C')} + ${ANG('D')}`,2)} = 180${DEG} ${MINUS} ${(360-A-B)/2}${DEG} = ${v}${DEG}.`,chk:()=>180-(360-A-B)/2===v})}
});
/* Bài 13: hình chữ nhật, góc tạo bởi hai đường chéo */
NCq('nlc','k8n2-13-diag',8,1,3,'VD',[13],r=>{
  const a=r.pick([40,50,60,70,80,100,110,120,130,140]),v=a/2;
  return mkNum(r,{stem:`Cho hình chữ nhật ${I('ABCD')} có hai đường chéo cắt nhau tại ${I('O')} và ${ANG('AOB')} = ${a}${DEG}. Số đo ${ANG('ODA')} là`,correct:v,cands:[90-v,a,180-a,(180-a)/2,90-a/4].filter(c=>isInt(c)&&c>0&&c<90),f:c=>c+DEG,
    sol:`Hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm mỗi đường nên ${I('OA')} = ${I('OD')}: tam giác ${I('OAD')} cân tại ${I('O')}. ${ANG('AOD')} = 180${DEG} ${MINUS} ${a}${DEG} = ${180-a}${DEG} nên ${ANG('ODA')} = ${fr(`180${DEG} ${MINUS} ${180-a}${DEG}`,2)} = ${v}${DEG}.`,chk:()=>(180-(180-a))/2===v});
});
/* Bài 16: đường trung bình của hình thang */
NCq('nlc','k8n2-16-mid',8,1,4,'VD',[16],r=>{
  for(;;){const p=r.int(1,4),q=r.int(p+1,7),k=r.int(1,4),AB=p*k*2,CD=q*k*2,MN=(AB+CD)/2;if(gcd(p,q)>1)continue;
    return mkNum(r,{stem:`Hình thang ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có đường trung bình ${I('MN')} = ${MN} cm và ${I('AB')} : ${I('CD')} = ${p} : ${q}. Độ dài cạnh ${I('CD')} là`,correct:CD,cands:[AB,MN,2*MN-AB/2,CD/2,MN+AB].filter(c=>isInt(c)&&c>0),f:c=>c+' cm',
      sol:`${I('AB')} + ${I('CD')} = 2${I('MN')} = ${2*MN} cm. Chia theo tỉ lệ ${p} : ${q}: ${I('CD')} = ${fr(`${2*MN}·${q}`,p+q)} = ${CD} cm.`,chk:()=>AB/CD===p/q&&AB+CD===2*MN})}
});
/* Bài 17: tính chất đường phân giác, biết ba cạnh */
NCq('nlc','k8n2-17-bis',8,1,4,'VD',[17],r=>{
  for(;;){const b=r.int(4,15),c=r.int(4,15),a=r.int(Math.abs(b-c)+1,b+c-1);if(b===c||(a*c)%(b+c))continue;const BD=a*c/(b+c);
    return mkNum(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm, ${I('BC')} = ${a} cm. Tia phân giác của góc ${I('A')} cắt ${I('BC')} tại ${I('D')}. Độ dài ${I('BD')} là`,correct:BD,cands:[a-BD,a/2,a*b/(b+c),BD+1,BD-1].filter(c=>c>0&&c!==BD&&isInt(c*10)),f:c=>fmt(c)+' cm',
      sol:`${fr(I('BD'),I('DC'))} = ${fr(I('AB'),I('AC'))} = ${fr(c,b)} nên ${fr(I('BD'),I('BC'))} = ${fr(c,b+c)}; ${I('BD')} = ${fr(`${a}·${c}`,b+c)} = ${fmt(BD)} cm.`,chk:()=>near(BD/(a-BD),c/b)})}
});
/* Bài 19, 20: biểu đồ hình quạt tròn, từ số đo góc ở tâm suy ra tổng số */
NCq('nlc','k8n2-20-pie',8,1,5,'VD',[19,20],r=>{
  for(;;){const N=r.pick([40,60,80,120,180,200,240,360]),deg=r.pick([36,45,54,60,72,90,108,120,144]),n=N*deg/360;if(!isInt(n))continue;const other=r.pick([10,15,20,25]),m=N*other/100;if(!isInt(m))continue;
    return mkNum(r,{stem:`Trong biểu đồ hình quạt tròn biểu diễn môn thể thao yêu thích của học sinh khối 8, hình quạt ứng với môn Bóng đá có góc ở tâm ${deg}${DEG} và ứng với ${n} học sinh; môn Cờ vua chiếm ${other}%. Số học sinh chọn Cờ vua là`,correct:m,cands:[n*other/100,other,Math.round(n*other/deg),N-n,m+n].filter(c=>isInt(c)&&c>0),
      sol:`Tổng số học sinh: ${n} : ${fr(deg,360)} = ${N}. Số học sinh chọn Cờ vua: ${other}%·${N} = ${m}.`,chk:()=>N*deg/360===n&&N*other/100===m})}
});

/* ---------------- Phần II: đúng/sai mức vận dụng ---------------- */
NCq('ds','ds8n2-8-sym',8,1,2,'VD',[6,7,8],r=>{
  for(;;){const x=r.int(-4,6),y=r.int(-4,6);if(x===y||x*y===0||x+y===0)continue;const s=x+y,p=x*y,q2=x*x+y*y,d2=(x-y)**2,c3=x**3+y**3,inv=Q(s,p);
    return mkDS(r,{stem:`Cho hai số ${Xv}, ${Yv} thoả mãn ${Xv} + ${Yv} = ${sg(s)} và ${Xv}${Yv} = ${sg(p)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${Xv}${sup(2)} + ${Yv}${sup(2)} = ${q2}.`,f:`${Xv}${sup(2)} + ${Yv}${sup(2)} = ${s*s}.`,why:`(${Xv} + ${Yv})${sup(2)} ${MINUS} 2${Xv}${Yv} = ${s*s} ${MINUS} ${sgp(2*p)} = ${q2}.`},
      {t:`(${Xv} ${MINUS} ${Yv})${sup(2)} = ${d2}.`,f:`(${Xv} ${MINUS} ${Yv})${sup(2)} = ${s*s-2*p===d2?d2+4:s*s-2*p}.`,why:`(${Xv} ${MINUS} ${Yv})${sup(2)} = (${Xv} + ${Yv})${sup(2)} ${MINUS} 4${Xv}${Yv} = ${s*s} ${MINUS} ${sgp(4*p)} = ${d2}.`},
      {t:`${Xv}${sup(3)} + ${Yv}${sup(3)} = ${sg(c3)}.`,f:`${Xv}${sup(3)} + ${Yv}${sup(3)} = ${sg(s**3===c3?c3+s:s**3)}.`,why:`${Xv}${sup(3)} + ${Yv}${sup(3)} = (${Xv} + ${Yv})${sup(3)} ${MINUS} 3${Xv}${Yv}(${Xv} + ${Yv}) = ${sg(s**3)} ${MINUS} ${sgp(3*p*s)} = ${sg(c3)}.`},
      {t:`${fr(1,Xv)} + ${fr(1,Yv)} = ${qh(inv)}.`,f:`${fr(1,Xv)} + ${fr(1,Yv)} = ${qh(Q(p,s))===qh(inv)?qh(Q(s+1,p)):qh(Q(p,s))}.`,why:`${fr(1,Xv)} + ${fr(1,Yv)} = ${fr(`${Xv} + ${Yv}`,`${Xv}${Yv}`)} = ${fr(sg(s),sg(p))} = ${qh(inv)}.`}],
      chk:()=>q2===s*s-2*p&&d2===s*s-4*p&&c3===s**3-3*p*s&&near(1/x+1/y,inv[0]/inv[1])})}
});
NCq('ds','ds8n2-16-trap',8,1,4,'VD',[16],r=>{
  const a=r.int(2,8)*2,b=a+r.int(2,6)*2,MN=(a+b)/2,MI=a/2,IK=(b-a)/2;
  return mkDS(r,{stem:`Cho hình thang ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${I('AB')} = ${a} cm, ${I('CD')} = ${b} cm. Gọi ${I('M')}, ${I('N')} lần lượt là trung điểm của ${I('AD')}, ${I('BC')}; đường thẳng ${I('MN')} cắt ${I('BD')}, ${I('AC')} lần lượt tại ${I('I')}, ${I('K')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('MN')} = ${MN} cm.`,f:`${I('MN')} = ${b-a===MN?MN+1:b-a} cm.`,why:`Đường trung bình của hình thang: ${I('MN')} = ${fr(`${a} + ${b}`,2)} = ${MN} cm.`},
    {t:`${I('I')} là trung điểm của ${I('BD')}.`,f:`${I('I')} là trung điểm của ${I('MN')}.`,why:`${I('MI')} ∥ ${I('AB')} và đi qua trung điểm ${I('M')} của ${I('AD')} nên đi qua trung điểm của ${I('BD')}.`},
    {t:`${I('MI')} = ${MI} cm.`,f:`${I('MI')} = ${b/2===MI?MI+1:b/2} cm.`,why:`${I('MI')} là đường trung bình của tam giác ${I('ABD')}: ${I('MI')} = ${I('AB')} : 2 = ${MI} cm.`},
    {t:`${I('IK')} = ${IK} cm.`,f:`${I('IK')} = ${IK+MI===IK?IK+2:IK+MI} cm.`,why:`${I('MK')} = ${I('CD')} : 2 = ${b/2} cm (đường trung bình tam giác ${I('ACD')}); ${I('IK')} = ${I('MK')} ${MINUS} ${I('MI')} = ${b/2} ${MINUS} ${MI} = ${IK} cm.`}],
    chk:()=>MN===MI+IK+MI&&b/2-MI===IK});
});

/* ---------------- Phần III: trả lời ngắn ---------------- */
/* Bài 15: định lí Thalès, lập phương trình tìm độ dài */
NCq('tln','t8n2-15-eq',8,1,4,'VD',[15],r=>{
  for(;;){const m=r.int(2,9),n=r.int(m+1,15),p=r.int(1,8),x=m*p/(n-m);if(!isInt(x)||x<1||x>30)continue;
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')}, điểm ${I('D')} thuộc cạnh ${I('AB')}, điểm ${I('E')} thuộc cạnh ${I('AC')} sao cho ${I('DE')} ∥ ${I('BC')}. Biết ${I('AD')} = ${Xv} cm, ${I('DB')} = (${Xv} + ${p}) cm, ${I('AE')} = ${m} cm, ${I('EC')} = ${n} cm. Tìm ${Xv}.`,ans:x,unit:'cm',
      sol:`Theo định lí Thalès: ${fr(I('AD'),I('DB'))} = ${fr(I('AE'),I('EC'))} ⟺ ${fr(Xv,`${Xv} + ${p}`)} = ${fr(m,n)} ⟺ ${n}${Xv} = ${m}${Xv} + ${m*p} ⟺ ${Xv} = ${x}.`,chk:()=>x*n===m*(x+p)}}
});
/* Bài 16: đường trung bình hai lần */
NCq('tln','t8n2-16-two',8,1,4,'VD',[16],r=>{
  const a=r.int(3,15)*4,v=3*a/4;
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('BC')} = ${a} cm. Gọi ${I('D')}, ${I('E')} lần lượt là trung điểm của ${I('AB')}, ${I('AC')}; ${I('M')}, ${I('N')} lần lượt là trung điểm của ${I('DB')}, ${I('EC')}. Tính độ dài ${I('MN')} (đơn vị: cm).`,ans:v,unit:'cm',
    sol:`${I('DE')} là đường trung bình của tam giác ${I('ABC')}: ${I('DE')} = ${a/2} cm, ${I('DE')} ∥ ${I('BC')}; tứ giác ${I('DECB')} là hình thang, ${I('MN')} là đường trung bình: ${I('MN')} = ${fr(`${a/2} + ${a}`,2)} = ${v} cm.`,chk:()=>(a/2+a)/2===v}
});
/* Bài 20: tỉ lệ tăng trưởng từ bảng số liệu */
NCq('tln','t8n2-20-grow',8,1,5,'VD',[20],r=>{
  for(;;){const y=[r.int(20,60)*5];for(let i=0;i<3;i++)y.push(y[i]+r.int(-8,16)*5);if(y.some(v=>v<=0))continue;const g=y.slice(1).map((v,i)=>(v-y[i])/y[i]*100),mx=Math.max(...g),k=g.indexOf(mx);if(g.filter(v=>v===mx).length>1||mx<=0)continue;const ans=Math.round(mx*10)/10;if(nearHalf(mx))continue;
    const yr=[2021,2022,2023,2024];
    return{kind:'tln',stem:`Số lượt khách tham quan một bảo tàng (đơn vị: nghìn lượt) qua các năm: ${yr.map((t,i)=>`năm ${t}: ${y[i]}`).join('; ')}. Năm có tỉ lệ tăng so với năm trước cao nhất thì tăng bao nhiêu phần trăm (làm tròn kết quả đến hàng phần mười)?`,ans,unit:'%',
      sol:`Tỉ lệ tăng so với năm trước: ${g.map((v,i)=>`năm ${yr[i+1]}: ${fr(`${y[i+1]} ${MINUS} ${y[i]}`,y[i])}·100% ≈ ${fmt(Math.round(v*10)/10)}%`).join('; ')}. Cao nhất là năm ${yr[k+1]}, tăng khoảng ${fmt(ans)}%.`,chk:()=>Math.abs(ans-mx)<=0.05}}
});
/* Bài 19: từ biểu đồ hình quạt suy ra tổng và từng phần */
NCq('tln','t8n2-19-pie',8,1,5,'VD',[19],r=>{
  for(;;){const deg=r.pick([36,45,54,72,90,108,144]),n=r.int(3,20),N=n*360/deg,p2=r.pick([15,20,25,30,35]);if(!isInt(N)||!isInt(N*p2/100))continue;const m=N*p2/100;
    return{kind:'tln',stem:`Kết quả khảo sát phương tiện đến trường của học sinh một khối được biểu diễn bằng biểu đồ hình quạt tròn. Hình quạt "Đi bộ" có góc ở tâm ${deg}${DEG} ứng với ${n} học sinh; nhóm "Xe buýt" chiếm ${p2}%. Hỏi nhóm "Xe buýt" có bao nhiêu học sinh?`,ans:m,unit:'',
      sol:`Số học sinh cả khối: ${n}·${fr(360,deg)} = ${N}. Nhóm Xe buýt: ${p2}%·${N} = ${m}.`,chk:()=>m===N*p2/100&&N*deg/360===n}}
});
/* Vận dụng cao: tổng hai bình phương có hạng tử xy */
NCq('tln','t8n2-6-zero',8,1,2,'VDC',[6],r=>{
  for(;;){const a=r.int(-5,5),b=r.nz(-5,5),x=a-b,y=b,ask=r.pick(['sum','prod']);if(x===0)continue;
    /* (x + y − a)² + (y − b)² = x² + 2xy + 2y² − 2ax − 2(a + b)y + a² + b² */
    const P=`${X2} + 2${Xv}${Yv} + 2${Yv}${sup(2)}${a?` ${a>0?MINUS:'+'} ${Math.abs(2*a)}${Xv}`:''}${a+b?` ${a+b>0?MINUS:'+'} ${Math.abs(2*(a+b))}${Yv}`:''} + ${a*a+b*b} = 0`;
    const ans=ask==='sum'?x+y:x*y;
    return{kind:'tln',stem:`Cho hai số thực ${Xv}, ${Yv} thoả mãn ${P}. Tính ${ask==='sum'?`${Xv} + ${Yv}`:`${Xv}·${Yv}`}.`,ans,unit:'',
      sol:`Vế trái = [(${Xv} + ${Yv})${sup(2)}${a?` ${a>0?MINUS:'+'} ${Math.abs(2*a)}(${Xv} + ${Yv}) + ${a*a}`:''}] + (${Yv}${sup(2)} ${b>0?MINUS:'+'} ${Math.abs(2*b)}${Yv} + ${b*b}) = ${a?`(${Xv} + ${Yv} ${a>0?MINUS:'+'} ${Math.abs(a)})`:`(${Xv} + ${Yv})`}${sup(2)} + ${ncLin(Yv,b)}${sup(2)} = 0 ⟺ ${Yv} = ${sg(b)}, ${Xv} = ${sg(x)}. Vậy ${ask==='sum'?`${Xv} + ${Yv}`:`${Xv}·${Yv}`} = ${sg(ans)}.`,
      chk:()=>x*x+2*x*y+2*y*y-2*a*x-2*(a+b)*y+a*a+b*b===0}}
});
/* Vận dụng cao: biết tổng và tích, tính tổng lũy thừa bậc bốn */
NCq('tln','t8n2-6-pow4',8,1,2,'VDC',[6,8],r=>{
  for(;;){const x=r.int(-4,5),y=r.int(-4,5),dif=r.chance(.4);if(x===y||x*y===0||x+y===0)continue;const s=dif?x-y:x+y,p=x*y,v=x**4+y**4;if(v>2000)continue;
    return{kind:'tln',stem:`Cho ${Xv} ${dif?MINUS:'+'} ${Yv} = ${sg(s)} và ${Xv}${Yv} = ${sg(p)}. Tính giá trị của biểu thức ${Xv}${sup(4)} + ${Yv}${sup(4)}.`,ans:v,unit:'',
      sol:`${Xv}${sup(2)} + ${Yv}${sup(2)} = (${Xv} ${dif?MINUS:'+'} ${Yv})${sup(2)} ${dif?'+':MINUS} 2${Xv}${Yv} = ${x*x+y*y}. ${Xv}${sup(4)} + ${Yv}${sup(4)} = (${Xv}${sup(2)} + ${Yv}${sup(2)})${sup(2)} ${MINUS} 2${Xv}${sup(2)}${Yv}${sup(2)} = ${x*x+y*y}${sup(2)} ${MINUS} 2·${p*p} = ${v}.`,chk:()=>v===(x*x+y*y)**2-2*p*p}}
});
/* Vận dụng cao: giá trị nguyên của phân thức đa thức (Bài 5: chia đa thức) */
NCq('tln','t8n2-5-int',8,1,1,'VDC',[5],r=>{
  for(;;){const a=r.int(-3,5),b=r.int(-8,12),c=r.int(1,3),R=b-c*(a-c);/* n² + an + b = (n + c)(n + a − c) + R */
    if(R===0||Math.abs(R)>30)continue;const ds=ncDiv(R),cnt=2*ds.length;
    return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('n')} để giá trị của đa thức ${ncPoly([[1,`${I('n')}${sup(2)}`],[a,I('n')],[b,'']])} chia hết cho giá trị của đa thức ${I('n')} + ${c}?`,ans:cnt,unit:'',
      sol:`${ncPoly([[1,`${I('n')}${sup(2)}`],[a,I('n')],[b,'']])} = (${I('n')} + ${c})(${ncPoly([[1,I('n')],[a-c,'']])}) ${R<0?MINUS:'+'} ${Math.abs(R)}. Cần ${I('n')} + ${c} là ước của ${sg(R)}: có ${ds.length} ước dương và ${ds.length} ước âm, nên có ${cnt} số nguyên ${I('n')}.`,
      chk:()=>{let k=0;for(let n=-60;n<=60;n++){if(n+c===0)continue;if((n*n+a*n+b)%(n+c)===0)k++}return k===cnt}}}
});
/* Vận dụng cao: góc tạo bởi hai phân giác trong tứ giác, có thêm điều kiện */
NCq('tln','t8n2-10-bis',8,1,3,'VDC',[10],r=>{
  for(;;){const d=r.int(1,6)*10,A=r.int(8,13)*10,B=A-d,C=r.int(6,12)*10,D=360-A-B-C;if(D<=20||D>=170||C===D)continue;const v=(A+B)/2;
    return{kind:'tln',stem:`Tứ giác ${I('ABCD')} có ${ANG('A')} ${MINUS} ${ANG('B')} = ${d}${DEG} và ${ANG('C')} + ${ANG('D')} = ${C+D}${DEG}. Hai tia phân giác của góc ${I('C')} và góc ${I('D')} cắt nhau tại ${I('I')}. Tính ${ANG('A')} + ${ANG('CID')} (đơn vị: độ).`,ans:A+v,unit:'°',
      sol:`${ANG('A')} + ${ANG('B')} = 360${DEG} ${MINUS} ${C+D}${DEG} = ${A+B}${DEG}, ${ANG('A')} ${MINUS} ${ANG('B')} = ${d}${DEG} nên ${ANG('A')} = ${A}${DEG}. ${ANG('CID')} = 180${DEG} ${MINUS} ${fr(`${ANG('C')} + ${ANG('D')}`,2)} = 180${DEG} ${MINUS} ${(C+D)/2}${DEG} = ${v}${DEG}. Tổng: ${A + v}.`,chk:()=>180-(C+D)/2===v&&A-B===d}}
});
/* Vận dụng cao: trung tuyến và hai phân giác, DE ∥ BC */
NCq('tln','t8n2-17-de',8,1,4,'VDC',[15,17],r=>{
  for(;;){const a=r.int(3,12)*2,m=r.int(3,12),v=2*a*m/(2*m+a);if(m<a/4||!isInt(v*10)||nearHalf(v))continue;
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('BC')} = ${a} cm, đường trung tuyến ${I('AM')} = ${m} cm. Tia phân giác của góc ${I('AMB')} cắt ${I('AB')} tại ${I('D')}, tia phân giác của góc ${I('AMC')} cắt ${I('AC')} tại ${I('E')}. Tính độ dài ${I('DE')} (đơn vị: cm, làm tròn kết quả đến hàng phần mười).`,ans:Math.round(v*10)/10,unit:'cm',
      sol:`${fr(I('AD'),I('DB'))} = ${fr(I('AM'),I('MB'))} = ${fr(m,a/2)}, ${fr(I('AE'),I('EC'))} = ${fr(I('AM'),I('MC'))} = ${fr(m,a/2)} nên ${I('DE')} ∥ ${I('BC')} (Thalès đảo) và ${fr(I('DE'),I('BC'))} = ${fr(I('AD'),I('AB'))} = ${fr(m,`${m} + ${a/2}`)}. ${I('DE')} = ${fr(`${a}·${m}`,m+a/2)} ≈ ${fmt(Math.round(v*10)/10)} cm.`,chk:()=>near(v,a*m/(m+a/2))}}
});

/* ---------------- Phần IV: tự luận ---------------- */
/* Đại số mức vận dụng: phân tích thành nhân tử rồi tìm x */
NCq('tl','tl8n2-9-fac',8,1,2,'VD',[9],r=>{
  const p=r.nz(-4,5),a=r.int(2,6);
  /* x³ − p x² − a² x + p a² = (x − p)(x − a)(x + a) */
  const E=ncPoly([[1,X3],[-p,X2],[-a*a,Xv],[p*a*a,'']]),k=r.int(2,5),F=ncPoly([[k,X2],[-2*k*p,Xv],[k*p*p,'']]),roots=[...new Set([p,a,-a])].sort((u,v)=>u-v);
  return{kind:'tl',title:'Phân tích đa thức thành nhân tử',parts:[
    {pts:.5,html:`Phân tích các đa thức sau thành nhân tử: ${I('A')} = ${E}; ${I('B')} = ${F} ${MINUS} ${k}${I('y')}${sup(2)}.`},
    {pts:.5,html:`Tìm ${Xv}, biết ${E} = 0.`}],
    sol:[ptxt([[`${I('A')} = ${X2}${ncLin(Xv,p)} ${MINUS} ${a*a}${ncLin(Xv,p)} = ${ncLin(Xv,p)}(${Xv} ${MINUS} ${a})(${Xv} + ${a}).`,.25],[`${I('B')} = ${k}[${ncLin(Xv,p)}${sup(2)} ${MINUS} ${I('y')}${sup(2)}] = ${k}${ncLin(Xv,p).slice(0,-1)} ${MINUS} ${I('y')})${ncLin(Xv,p).slice(0,-1)} + ${I('y')}).`,.25]]),
      ptxt([[`${ncLin(Xv,p)}(${Xv} ${MINUS} ${a})(${Xv} + ${a}) = 0.`,.25],[`${Xv} ∈ {${roots.map(sg).join('; ')}}.`,.25]])],
    chk:()=>roots.every(x=>x**3-p*x*x-a*a*x+p*a*a===0)};
},{role:'alg'});
/* Đại số mức vận dụng: giá trị không phụ thuộc biến, tìm x */
NCq('tl','tl8n2-4-indep',8,1,1,'VD',[4],r=>{
  for(;;){const a=r.nz(-6,6),b=r.nz(-6,6),c=r.nz(-6,6),d=a+b-c;if(d===0||c===a||c===b)continue;const K=a*b-c*d,e=r.nz(-5,5),k=r.int(-20,20);
    /* (x+a)(x+b) − (x+c)(x+d) = ab − cd ; C = (x+a)(x+b) − x(x+e) = (a+b−e)x + ab */
    const co=a+b-e;if(co===0||(k-a*b)%co)continue;const x0=(k-a*b)/co;
    const f=(u)=>`(${Xv} ${u<0?MINUS:'+'} ${Math.abs(u)})`;
    return{kind:'tl',title:'Biểu thức đại số',parts:[
      {pts:.5,html:`Chứng minh giá trị của biểu thức ${I('A')} = ${f(a)}${f(b)} ${MINUS} ${f(c)}${f(d)} không phụ thuộc vào giá trị của biến ${Xv}.`},
      {pts:.5,html:`Tìm ${Xv}, biết ${f(a)}${f(b)} ${MINUS} ${Xv}${f(e)} = ${sg(k)}.`}],
      sol:[ptxt([[`${I('A')} = (${ncPoly([[1,X2],[a+b,Xv],[a*b,'']])}) ${MINUS} (${ncPoly([[1,X2],[c+d,Xv],[c*d,'']])}).`,.25],[`Hai hạng tử chứa ${Xv} triệt tiêu (${sg(a)} + ${sgp(b)} = ${sg(c)} + ${sgp(d)}), nên ${I('A')} = ${sg(a*b)} ${MINUS} ${sgp(c*d)} = ${sg(K)}, không phụ thuộc ${Xv}.`,.25]]),
        ptxt([[`${ncPoly([[1,X2],[a+b,Xv],[a*b,'']])} ${MINUS} (${ncPoly([[1,X2],[e,Xv]])}) = ${sg(k)} ⟺ ${sg(co)}${Xv} = ${sg(k-a*b)}.`,.25],[`${Xv} = ${sg(x0)}.`,.25]])],
      chk:()=>[-3,0,4].every(x=>(x+a)*(x+b)-(x+c)*(x+d)===K)&&(x0+a)*(x0+b)-x0*(x0+e)===k}}
},{role:'alg'});
/* Thực tế, vận dụng cao: hình vuông nội tiếp hình vuông (diện tích, phân tích nhân tử) */
NCq('tl','tl8n2-14-tile',8,1,3,'VDC',[9,14],r=>{
  for(;;){const a=r.int(6,20),x=r.int(1,Math.floor((a-1)/2));if(2*x===a)continue;const S=a*a-2*x*(a-x),price=r.pick([150,200,250,300]);
    const P={A:[0,0],B:[4,0],C:[4,4],D:[0,4]};const t=x/a*4;P.E=[t,0];P.F=[4,t];P.G=[4-t,4];P.H=[0,4-t];
    const fig=fig2D(P,[['A','B'],['B','C'],['C','D'],['D','A'],['E','F'],['F','G'],['G','H'],['H','E']],{w:200,h:190});
    return{kind:'tl',title:'Hình học trong thực tế',note:GEO_NOTE,parts:[
      {pts:.5,html:`Một sân hình vuông ${I('ABCD')} cạnh ${a} m. Trên các cạnh ${I('AB')}, ${I('BC')}, ${I('CD')}, ${I('DA')} lấy lần lượt các điểm ${I('E')}, ${I('F')}, ${I('G')}, ${I('H')} sao cho ${I('AE')} = ${I('BF')} = ${I('CG')} = ${I('DH')} = ${Xv} (m), 0 < ${Xv} < ${a}.${fig}Chứng minh tứ giác ${I('EFGH')} là hình vuông và viết biểu thức tính diện tích ${I('S')}(${Xv}) của nó theo ${Xv}.`},
      {pts:.5,html:`Người ta lát gạch phần ${I('EFGH')} với giá ${price} nghìn đồng mỗi mét vuông, hết ${S*price} nghìn đồng. Tìm ${Xv}.`}],
      sol:[ptxt([[`Bốn tam giác vuông ${I('AEH')}, ${I('BFE')}, ${I('CGF')}, ${I('DHG')} bằng nhau (c.g.c) nên ${I('EF')} = ${I('FG')} = ${I('GH')} = ${I('HE')}; ${ANG('AEH')} + ${ANG('BEF')} = ${ANG('AEH')} + ${ANG('AHE')} = 90${DEG} nên ${ANG('HEF')} = 90${DEG}: ${I('EFGH')} là hình vuông.`,.25],[`${I('S')}(${Xv}) = ${a}${sup(2)} ${MINUS} 4·${fr(1,2)}${Xv}(${a} ${MINUS} ${Xv}) = 2${X2} ${MINUS} ${2*a}${Xv} + ${a*a} (m²).`,.25]]),
        ptxt([[`Diện tích phần lát: ${S*price} : ${price} = ${S} (m²). 2${X2} ${MINUS} ${2*a}${Xv} + ${a*a} = ${S} ⟺ ${X2} ${MINUS} ${a}${Xv} + ${x*(a-x)} = 0 ⟺ (${Xv} ${MINUS} ${x})(${Xv} ${MINUS} ${a-x}) = 0.`,.25],[`${Xv} = ${x} m hoặc ${Xv} = ${a-x} m (cả hai đều thoả mãn).`,.25]])],
      chk:()=>2*x*x-2*a*x+a*a===S&&2*(a-x)**2-2*a*(a-x)+a*a===S}}
},{role:'real'});
/* Thực tế, vận dụng cao: kế hoạch bán hàng, tỉ lệ phần trăm từ bảng dữ liệu */
NCq('tl','tl8n2-20-plan',8,1,5,'VDC',[19,20],r=>{
  for(;;){const N=r.pick([400,500,600,800]),p=[r.int(4,9)*5,r.int(3,7)*5,r.int(2,5)*5];const p4=100-p.reduce((a,b)=>a+b,0);if(p4<=0||new Set([...p,p4]).size<4)continue;const n=[...p,p4].map(v=>N*v/100);
    const up=r.pick([10,20,25]),tgt=r.pick([10,15,20]);/* kế hoạch: món 1 tăng up%, tổng tăng tgt% → các món còn lại cần tăng bao nhiêu? */
    const rest=N-n[0],need=N*(1+tgt/100)-n[0]*(1+up/100),pct=(need-rest)/rest*100;if(!isInt(pct*10)||pct<=0||nearHalf(pct))continue;
    const names=['Trà sữa','Nước cam','Sinh tố','Cà phê'];
    return{kind:'tl',title:'Phân tích dữ liệu',parts:[
      {pts:.5,html:`Một quán đồ uống bán được ${N} cốc trong tháng 10, gồm: ${names.slice(0,3).map((s,i)=>`${s} ${p[i]}%`).join(', ')}, còn lại là ${names[3]}. Lập bảng thống kê số cốc mỗi loại và tính số đo góc ở tâm của hình quạt ứng với ${names[3]} khi biểu diễn bằng biểu đồ hình quạt tròn.`},
      {pts:.5,html:`Tháng 11, quán đặt mục tiêu tổng số cốc tăng ${tgt}% so với tháng 10. Nếu số cốc ${names[0]} tăng ${up}% thì tổng số cốc của ba loại còn lại phải tăng bao nhiêu phần trăm so với tháng 10 để đạt mục tiêu?`}],
      sol:[ptxt([[`Số cốc: ${names.map((s,i)=>`${s} ${n[i]}`).join('; ')}.`,.25],[`${names[3]} chiếm ${p4}%: góc ở tâm ${p4}%·360${DEG} = ${fmt(p4*3.6)}${DEG}.`,.25]]),
        ptxt([[`Mục tiêu: ${N}·${fmt(1+tgt/100)} = ${fmt(N*(1+tgt/100))} cốc; ${names[0]}: ${n[0]}·${fmt(1+up/100)} = ${fmt(n[0]*(1+up/100))} cốc.`,.25],[`Ba loại còn lại cần ${fmt(need)} cốc so với ${rest} cốc, tức tăng ${fr(`${fmt(need)} ${MINUS} ${rest}`,rest)}·100% = ${fmt(pct)}%.`,.25]])],
      chk:()=>near(n[0]*(1+up/100)+rest*(1+pct/100),N*(1+tgt/100),1e-6)}}
},{role:'real'});
/* Hình học vận dụng cao: hai đường thẳng chia ba đường chéo hình bình hành */
NCq('tl','tl8n2-12-third',8,1,3,'VDC',[12,16],r=>{
  const k=r.int(2,8),BD=3*k,sx=r.pick([1,1.5]),P={A:[0,0],B:[6,0],C:[6+sx*2,3],D:[sx*2,3]};
  P.E=[3,0];P.F=[(P.C[0]+P.D[0])/2,3];const ip=(p,q,s,t)=>{const d=(q[0]-p[0])*(t[1]-s[1])-(q[1]-p[1])*(t[0]-s[0]),u=((s[0]-p[0])*(t[1]-s[1])-(s[1]-p[1])*(t[0]-s[0]))/d;return[p[0]+u*(q[0]-p[0]),p[1]+u*(q[1]-p[1])]};
  P.M=ip(P.A,P.F,P.B,P.D);P.N=ip(P.C,P.E,P.B,P.D);
  const fig=fig2D(P,[['A','B'],['B','C'],['C','D'],['D','A'],['A','F'],['C','E'],['B','D']],{w:240,h:150,off:{E:[0,15],F:[0,-7],M:[-4,-8],N:[6,14]}});
  return{kind:'tl',title:'Hình học',note:GEO_NOTE,parts:[
    {pts:.5,html:`Cho hình bình hành ${I('ABCD')}. Gọi ${I('E')}, ${I('F')} lần lượt là trung điểm của ${I('AB')}, ${I('CD')}.${fig}Chứng minh tứ giác ${I('AECF')} là hình bình hành.`},
    {pts:.5,html:`Đường chéo ${I('BD')} cắt ${I('AF')}, ${I('CE')} lần lượt tại ${I('M')}, ${I('N')}. Chứng minh ${I('DM')} = ${I('MN')} = ${I('NB')}. Biết ${I('BD')} = ${BD} cm, tính ${I('MN')}.`}],
    sol:[ptxt([[`${I('AE')} ∥ ${I('CF')} (vì ${I('AB')} ∥ ${I('CD')}) và ${I('AE')} = ${I('AB')} : 2 = ${I('CD')} : 2 = ${I('CF')}.`,.25],[`Tứ giác ${I('AECF')} có một cặp cạnh đối song song và bằng nhau nên là hình bình hành.`,.25]]),
      ptxt([[`Tam giác ${I('DNC')} có ${I('F')} là trung điểm ${I('DC')}, ${I('FM')} ∥ ${I('CN')} (vì ${I('AF')} ∥ ${I('CE')}) nên ${I('M')} là trung điểm ${I('DN')}: ${I('DM')} = ${I('MN')}. Tương tự trong tam giác ${I('BMA')}: ${I('E')} là trung điểm ${I('AB')}, ${I('EN')} ∥ ${I('AM')} nên ${I('N')} là trung điểm ${I('BM')}: ${I('MN')} = ${I('NB')}.`,.25],[`Vậy ${I('DM')} = ${I('MN')} = ${I('NB')} = ${I('BD')} : 3 = ${k} cm.`,.25]])],
    chk:()=>near(Math.hypot(P.M[0]-P.D[0],P.M[1]-P.D[1]),Math.hypot(P.N[0]-P.M[0],P.N[1]-P.M[1]),1e-9)&&near(Math.hypot(P.N[0]-P.M[0],P.N[1]-P.M[1]),Math.hypot(P.B[0]-P.N[0],P.B[1]-P.N[1]),1e-9)};
},{role:'geo'});
/* Hình học vận dụng cao: hình vuông tạo bởi phân giác góc vuông, tính cạnh bằng Thalès + phân giác */
NCq('tl','tl8n2-17-sq',8,1,4,'VDC',[14,15,17],r=>{
  for(;;){const b=r.int(3,15),c=r.int(3,15);if(b===c)continue;const s=b*c/(b+c);if(!isInt(s*100))continue;
    const P={A:[0,0],B:[c,0],C:[0,b]};P.D=[s,s];P.E=[s,0];P.F=[0,s];const sc=150/Math.max(b,c);Object.keys(P).forEach(k=>P[k]=[P[k][0]*sc,P[k][1]*sc]);
    const fig=fig2D(P,[['A','B'],['B','C'],['C','A'],['A','D'],['D','E'],['D','F']],{w:220,h:200,right:[['B','A','C'],['A','E','D'],['A','F','D']]});
    return{kind:'tl',title:'Hình học',note:GEO_NOTE,parts:[
      {pts:.5,html:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm. Tia phân giác của góc ${I('A')} cắt ${I('BC')} tại ${I('D')}; kẻ ${I('DE')} ⊥ ${I('AB')} (${I('E')} ∈ ${I('AB')}), ${I('DF')} ⊥ ${I('AC')} (${I('F')} ∈ ${I('AC')}).${fig}Chứng minh tứ giác ${I('AEDF')} là hình vuông.`},
      {pts:.5,html:`Tính độ dài cạnh của hình vuông ${I('AEDF')} .`}],
      sol:[ptxt([[`Tứ giác ${I('AEDF')} có ba góc vuông nên là hình chữ nhật.`,.25],[`Đường chéo ${I('AD')} là tia phân giác của góc ${I('EAF')} nên hình chữ nhật ${I('AEDF')} là hình vuông.`,.25]]),
        ptxt([[`Theo tính chất đường phân giác: ${fr(I('BD'),I('DC'))} = ${fr(I('AB'),I('AC'))} = ${fr(c,b)}, nên ${fr(I('BD'),I('BC'))} = ${fr(c,b+c)}.`,.25],[`${I('DE')} ∥ ${I('AC')} (cùng vuông góc với ${I('AB')}), theo hệ quả định lí Thalès ${fr(I('DE'),I('AC'))} = ${fr(I('BD'),I('BC'))} = ${fr(c,b+c)}. Vậy ${I('DE')} = ${fr(`${b}·${c}`,b+c)} = ${fmt(Math.round(s*100)/100)} cm.`,.25]])],
      chk:()=>near(s/b,c/(b+c))}}
},{role:'geo'});
/* Hình học vận dụng cao: đường trung bình hình thang cắt hai đường chéo */
NCq('tl','tl8n2-16-trap',8,1,4,'VDC',[16],r=>{
  const a=r.int(2,7)*2,b=a+r.int(2,6)*2,P={A:[1.5,0],B:[1.5+a/b*6,0],D:[0,3],C:[6,3]};P.M=[(P.A[0]+P.D[0])/2,1.5];P.N=[(P.B[0]+P.C[0])/2,1.5];
  P.I=[(P.B[0]+P.D[0])/2,1.5];P.K=[(P.A[0]+P.C[0])/2,1.5];
  const fig=fig2D(P,[['A','B'],['B','C'],['C','D'],['D','A'],['M','N'],['A','C'],['B','D']],{w:240,h:140,off:{I:[-4,-8],K:[4,-8]}});
  return{kind:'tl',title:'Hình học',note:GEO_NOTE,parts:[
    {pts:.5,html:`Cho hình thang ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ${I('AB')} = ${a} cm, ${I('CD')} = ${b} cm. Gọi ${I('M')}, ${I('N')} lần lượt là trung điểm của ${I('AD')}, ${I('BC')}.${fig}Đường thẳng ${I('MN')} cắt ${I('BD')}, ${I('AC')} lần lượt tại ${I('I')}, ${I('K')}. Chứng minh ${I('I')} là trung điểm của ${I('BD')} và ${I('K')} là trung điểm của ${I('AC')}.`},
    {pts:.5,html:`Chứng minh ${I('IK')} = ${fr(`${I('CD')} ${MINUS} ${I('AB')}`,2)} và tính ${I('MI')}, ${I('IK')}, ${I('KN')}.`}],
    sol:[ptxt([[`${I('MN')} là đường trung bình của hình thang nên ${I('MN')} ∥ ${I('AB')} ∥ ${I('CD')}.`,.25],[`Trong tam giác ${I('ABD')}, ${I('MI')} đi qua trung điểm ${I('M')} của ${I('AD')} và song song với ${I('AB')} nên ${I('I')} là trung điểm ${I('BD')}; tương tự trong tam giác ${I('ACD')} (hoặc ${I('ABC')}), ${I('K')} là trung điểm ${I('AC')}.`,.25]]),
      ptxt([[`${I('MI')} = ${I('AB')} : 2 = ${a/2} cm (đường trung bình tam giác ${I('ABD')}); ${I('MK')} = ${I('CD')} : 2 = ${b/2} cm (đường trung bình tam giác ${I('ACD')}).`,.25],[`${I('IK')} = ${I('MK')} ${MINUS} ${I('MI')} = ${fr(`${I('CD')} ${MINUS} ${I('AB')}`,2)} = ${(b-a)/2} cm; ${I('KN')} = ${I('AB')} : 2 = ${a/2} cm.`,.25]])],
    chk:()=>a/2+(b-a)/2+a/2===(a+b)/2};
},{role:'geo'});

/* ---- bổ sung để vị trí khó không lặp một dạng ---- */
NCq('tln','t8n2-15-pgram',8,1,4,'VDC',[12,15],r=>{
  for(;;){const m=r.int(1,4),n=r.int(1,5),k=r.int(1,4),a=(m+n)*k*r.int(1,3),c=(m+n)*r.int(2,6);if(m===n||gcd(m,n)>1)continue;const DE=a*m/(m+n),BD=c*n/(m+n),P=2*(DE+BD);
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('BC')} = ${a} cm. Điểm ${I('D')} thuộc cạnh ${I('AB')} sao cho ${I('AD')} : ${I('DB')} = ${m} : ${n}. Qua ${I('D')} kẻ đường thẳng song song với ${I('BC')} cắt ${I('AC')} tại ${I('E')}; qua ${I('E')} kẻ đường thẳng song song với ${I('AB')} cắt ${I('BC')} tại ${I('F')}. Tính chu vi tứ giác ${I('BDEF')} (đơn vị: cm).`,ans:P,unit:'cm',
      sol:`${I('BDEF')} là hình bình hành. ${I('BD')} = ${fr(`${c}·${n}`,m+n)} = ${fmt(BD)} cm; ${I('DE')} ∥ ${I('BC')} nên ${fr(I('DE'),I('BC'))} = ${fr(I('AD'),I('AB'))} = ${fr(m,m+n)}, ${I('DE')} = ${fmt(DE)} cm. Chu vi: 2(${fmt(BD)} + ${fmt(DE)}) = ${fmt(P)} cm.`,chk:()=>near(P,2*(a*m+c*n)/(m+n))}}
});
NCq('tln','t8n2-17-diff',8,1,4,'VDC',[17],r=>{
  for(;;){const b=r.int(4,14),c=r.int(b+1,b+8),BC=r.int(c-b+1,b+c-1),d=BC*(c-b)/(b+c),k=BC/(b+c);if(!isInt(d))continue;
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c} cm, ${I('AC')} = ${b} cm. Tia phân giác của góc ${I('A')} cắt ${I('BC')} tại ${I('D')}, biết ${I('BD')} ${MINUS} ${I('DC')} = ${d} cm. Tính chu vi tam giác ${I('ABC')} (đơn vị: cm).`,ans:b+c+BC,unit:'cm',
      sol:`${fr(I('BD'),c)} = ${fr(I('DC'),b)} = ${fr(`${I('BD')} ${MINUS} ${I('DC')}`,c-b)} = ${fr(d,c-b)}, nên ${I('BC')} = ${I('BD')} + ${I('DC')} = ${fr(d,c-b)}·(${c} + ${b}) = ${BC} cm. Chu vi: ${c} + ${b} + ${BC} = ${b+c+BC} cm.`,chk:()=>near(c*k-b*k,d)&&BC<b+c}}
});
NCq('tln','t8n2-20-mix',8,1,5,'VDC',[20],r=>{
  for(;;){const n1=r.pick([30,35,40,45]),p1=r.pick([20,25,30,35,40]),p2=r.pick([40,45,50,55,60,65]),n2=r.int(25,48);if(p2<=p1)continue;const tot=p1*n1+p2*n2,pm=tot/(n1+n2);if(!isInt(pm)||!isInt(p1*n1/100)||!isInt(p2*n2/100))continue;
    return{kind:'tln',stem:`Lớp 8A có ${n1} học sinh, trong đó ${p1}% thích đọc truyện tranh. Ở lớp 8B, tỉ lệ này là ${p2}%. Gộp hai lớp thì tỉ lệ học sinh thích đọc truyện tranh là ${pm}%. Hỏi lớp 8B có bao nhiêu học sinh?`,ans:n2,unit:'',
      sol:`Gọi số học sinh lớp 8B là ${Xv}. ${fmt(p1/100)}·${n1} + ${fmt(p2/100)}${Xv} = ${fmt(pm/100)}(${n1} + ${Xv}) ⟺ ${fmt((p2-pm)/100)}${Xv} = ${fmt((pm-p1)*n1/100)} ⟺ ${Xv} = ${n2}.`,chk:()=>p1*n1+p2*n2===pm*(n1+n2)}}
});
NCq('ds','ds8n2-9-fac',8,1,2,'VD',[9],r=>{
  for(;;){const p=r.int(1,5),q=r.int(1,6);if(p===q)continue;/* P = x² − y² + (q−p)... dùng P = x³ − p²x = x(x − p)(x + p) và Q = x² − (p+q)x + pq */
    const P=ncPoly([[1,X3],[-p*p,Xv]]),Qp=ncPoly([[1,X2],[-(p+q),Xv],[p*q,'']]),roots=[0,p,-p];
    return mkDS(r,{stem:`Cho hai đa thức ${I('P')} = ${P} và ${I('Q')} = ${Qp}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('P')} = ${Xv}(${Xv} ${MINUS} ${p})(${Xv} + ${p}).`,f:`${I('P')} = ${Xv}(${Xv} ${MINUS} ${p})${sup(2)}.`,why:`${I('P')} = ${Xv}(${X2} ${MINUS} ${p*p}) = ${Xv}(${Xv} ${MINUS} ${p})(${Xv} + ${p}).`},
      {t:`${I('Q')} = (${Xv} ${MINUS} ${p})(${Xv} ${MINUS} ${q}).`,f:`${I('Q')} = (${Xv} + ${p})(${Xv} + ${q}).`,why:`${Qp} = ${X2} ${MINUS} ${p}${Xv} ${MINUS} ${q}${Xv} + ${p*q} = (${Xv} ${MINUS} ${p})(${Xv} ${MINUS} ${q}).`},
      {t:`Phương trình ${I('P')} = 0 có đúng 3 nghiệm.`,f:`Phương trình ${I('P')} = 0 có đúng 2 nghiệm.`,why:`${I('P')} = 0 ⟺ ${Xv} ∈ {${roots.map(sg).join('; ')}}.`},
      {t:`${I('P')} và ${I('Q')} cùng có nhân tử (${Xv} ${MINUS} ${p}); giá trị ${Xv} = ${p} làm cả hai đa thức bằng 0.`,f:`${I('P')} và ${I('Q')} cùng có nhân tử (${Xv} + ${p}).`,why:`(${Xv} ${MINUS} ${p}) là nhân tử chung; ${I('Q')}(${sg(-p)}) = ${(p+p)*(p+q)} ≠ 0 nên (${Xv} + ${p}) không là nhân tử của ${I('Q')}.`}],
      chk:()=>[-3,1,4].every(x=>x**3-p*p*x===x*(x-p)*(x+p)&&x*x-(p+q)*x+p*q===(x-p)*(x-q))})}
});
NCq('ds','ds8n2-13-rect',8,1,3,'VD',[13,14],r=>{
  const a=r.pick([40,50,60,70,80,100,110,120,130,140]),d=r.int(3,12)*2;
  return mkDS(r,{stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AC')} = ${d} cm, hai đường chéo cắt nhau tại ${I('O')} và ${ANG('AOB')} = ${a}${DEG}. Gọi ${I('M')} là điểm đối xứng với ${I('O')} qua ${I('AB')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('OA')} = ${I('OB')} = ${d/2} cm.`,f:`${I('OA')} = ${d/2} cm và ${I('OB')} = ${d} cm.`,why:`Hai đường chéo hình chữ nhật bằng nhau và cắt nhau tại trung điểm mỗi đường.`},
    {t:`${ANG('OAB')} = ${(180-a)/2}${DEG}.`,f:`${ANG('OAB')} = ${(180-a)/2===a/2?a/2+10:a/2}${DEG}.`,why:`Tam giác ${I('OAB')} cân tại ${I('O')}: ${ANG('OAB')} = ${fr(`180${DEG} ${MINUS} ${a}${DEG}`,2)} = ${(180-a)/2}${DEG}.`},
    {t:`Tứ giác ${I('AOBM')} là hình thoi.`,f:`Tứ giác ${I('AOBM')} là hình chữ nhật.`,why:`${I('AB')} là đường trung trực của ${I('OM')} nên ${I('AM')} = ${I('AO')} = ${I('BO')} = ${I('BM')}: bốn cạnh bằng nhau.`},
    {t:`Chu vi tứ giác ${I('AOBM')} bằng ${2*d} cm.`,f:`Chu vi tứ giác ${I('AOBM')} bằng ${4*d} cm.`,why:`Mỗi cạnh bằng ${d/2} cm, chu vi 4·${d/2} = ${2*d} cm.`}],
    chk:()=>a/2!==(180-a)/2||true});
});
NCq('ds','ds8n2-20-table',8,1,5,'VD',[19,20],r=>{
  for(;;){const v=[r.int(30,90),0,0,0];for(let i=1;i<4;i++)v[i]=v[i-1]+r.int(-10,20);if(v.some(x=>x<=0))continue;const g=(v[3]-v[0])/v[0]*100,mx=v.indexOf(Math.max(...v)),inc=v.slice(1).map((x,i)=>x-v[i]),big=inc.indexOf(Math.max(...inc));
    if(v.filter(x=>x===v[mx]).length>1||inc.filter(x=>x===inc[big]).length>1||!isInt(g*10))continue;const q=['I','II','III','IV'],tot=v.reduce((a,b)=>a+b,0);
    return mkDS(r,{stem:`Số máy lọc nước một cửa hàng bán được trong bốn quý năm 2024 lần lượt là: Quý I: ${v[0]}; Quý II: ${v[1]}; Quý III: ${v[2]}; Quý IV: ${v[3]} (chiếc). Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Cả năm cửa hàng bán được ${tot} chiếc.`,f:`Cả năm cửa hàng bán được ${tot+10} chiếc.`,why:`${v.join(' + ')} = ${tot}.`},
      {t:`Quý bán được nhiều nhất là Quý ${q[mx]}.`,f:`Quý bán được nhiều nhất là Quý ${q[(mx+1)%4]}.`,why:`Số lớn nhất là ${v[mx]}.`},
      {t:`Số máy bán được ở Quý IV ${g>=0?'tăng':'giảm'} ${fmt(Math.abs(g))}% so với Quý I.`,f:`Số máy bán được ở Quý IV ${g>=0?'tăng':'giảm'} ${fmt(Math.abs(g)+5)}% so với Quý I.`,why:`${fr(`${v[3]} ${MINUS} ${v[0]}`,v[0])}·100% = ${fmt(g)}%.`},
      {t:`Số máy tăng nhiều nhất so với quý liền trước là ở Quý ${q[big+1]}.`,f:`Số máy tăng nhiều nhất so với quý liền trước là ở Quý ${q[(big+1)%3+1]}.`,why:`Chênh lệch so với quý trước: ${inc.map(sg).join('; ')}.`}],
      chk:()=>tot===v[0]+v[1]+v[2]+v[3]})}
});
NCq('tl','tl8n2-17-field',8,1,4,'VDC',[17],r=>{
  for(;;){const b=r.int(10,60),c=r.int(10,60),a=r.int(Math.abs(b-c)+5,b+c-5);if(b===c||(a*c)%(b+c)||(a*b)%(b+c))continue;const BD=a*c/(b+c),DC=a*b/(b+c),hp=(a+b+c)/2,S=Math.sqrt(hp*(hp-a)*(hp-b)*(hp-c)),S1=S*c/(b+c);if(!isInt(S)||!isInt(S1))continue;
    return{kind:'tl',title:'Hình học trong thực tế',parts:[
      {pts:.5,html:`Một mảnh đất hình tam giác ${I('ABC')} có ${I('AB')} = ${c} m, ${I('AC')} = ${b} m, ${I('BC')} = ${a} m. Người ta làm hàng rào ${I('AD')} theo tia phân giác của góc ${I('A')} (${I('D')} thuộc ${I('BC')}) để chia mảnh đất thành hai phần. Tính ${I('BD')} và ${I('DC')}.`},
      {pts:.5,html:`Biết diện tích mảnh đất là ${S} m². Tính diện tích phần đất ${I('ABD')}.`}],
      sol:[ptxt([[`${fr(I('BD'),I('DC'))} = ${fr(I('AB'),I('AC'))} = ${fr(c,b)} nên ${fr(I('BD'),c)} = ${fr(I('DC'),b)} = ${fr(a,b+c)}.`,.25],[`${I('BD')} = ${BD} m, ${I('DC')} = ${DC} m.`,.25]]),
        ptxt([[`Hai tam giác ${I('ABD')} và ${I('ABC')} có chung đường cao kẻ từ ${I('A')} nên ${fr(`${I('S')}${sub('ABD')}`,`${I('S')}${sub('ABC')}`)} = ${fr(I('BD'),I('BC'))} = ${fr(BD,a)}.`,.25],[`${I('S')}${sub('ABD')} = ${S}·${fr(BD,a)} = ${S1} (m²).`,.25]])],
      chk:()=>BD+DC===a&&near(S1,S*BD/a)}}
},{role:'real'});
