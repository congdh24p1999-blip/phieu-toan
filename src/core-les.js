/* ================================================================
   Dạng bổ sung cho các bài mất dạng khi chuyển dạng gắn nhiều bài về đúng bài (les-fix.js), 12/2026.
   Mỗi dạng chỉ dùng kiến thức đến bài được gắn. Ghép sau les-fix.js.
   ================================================================ */
const LX_CH={},LX_HK={};
for(const k in T)for(const id in T[k]){const t=T[k][id],g=t.g||8;if(!t.les||g==='tn')continue;
  for(const l of t.les){const key=g+'|'+l,o=LX_CH[key]=LX_CH[key]||{};o[t.ch]=(o[t.ch]||0)+1;if(LX_HK[key]==null)LX_HK[key]=t.hk||1}}
const lxCh=(g,l)=>{const o=LX_CH[g+'|'+l];return o?+Object.entries(o).sort((a,b)=>b[1]-a[1])[0][0]:1};
const LX=(kind,g,l,id,lv,gen)=>reg(kind,id,lxCh(g,l),lv,gen,{g,hk:LX_HK[g+'|'+l]||1,les:[l]});
const lxTL=(title,parts,sols,chk)=>({kind:'tl',title,parts:parts.map(h=>({pts:.5,html:h})),sol:sols.map(s=>ptxt(s.map(x=>[x,.25]))),chk:chk||(()=>true)});
const lxPick=(r,a,n)=>r.shuffle(a).slice(0,n);
const lxC2=n=>n*(n-1)/2;

/* ============================ LỚP 6 ============================ */
/* Bài 5: Phép nhân và phép chia số tự nhiên */
LX('tln',6,5,'t6l-5-rem','TH',r=>{const b=r.int(6,25),q=r.int(12,90),rr=r.int(1,b-1),a=b*q+rr;
  return{kind:'tln',stem:`Tìm số dư khi chia ${fmt(a)} cho ${b}.`,ans:rr,unit:'',sol:`${fmt(a)} = ${b}·${q} + ${rr} nên số dư là ${rr}.`,chk:()=>a%b===rr}});
/* Bài 11: Ước chung, ƯCLN */
LX('nlc',6,11,'m6l-11-gcd','TH',r=>{const g=r.pick([4,6,8,9,12,14,15,18]);let p,q;do{p=r.int(2,9);q=r.int(2,9)}while(p===q||gcd(p,q)!==1);const a=g*p,b=g*q;
  return mkNum(r,{stem:`ƯCLN(${a}, ${b}) bằng`,correct:g,cands:[g*2,g/2,a,b,gcd(a,b)*p,Math.min(a,b)].filter(Number.isInteger),sol:`${a} = ${g}·${p}, ${b} = ${g}·${q} với ƯCLN(${p}, ${q}) = 1 nên ƯCLN(${a}, ${b}) = ${g}.`,chk:()=>gcd(a,b)===g})});
LX('tl',6,11,'tl6l-11-gift','VD',r=>{const g=r.pick([6,8,9,12,14,15,18]);let p,q;do{p=r.int(3,9);q=r.int(2,8)}while(p===q||gcd(p,q)!==1);const a=g*p,b=g*q;
  return lxTL('Ước chung lớn nhất trong thực tế',[`Cô giáo có ${a} quyển vở và ${b} chiếc bút, muốn chia đều vào các phần quà (mỗi phần có cả vở và bút như nhau). Có thể chia được nhiều nhất bao nhiêu phần quà?`,`Khi đó mỗi phần quà có bao nhiêu quyển vở và bao nhiêu chiếc bút?`],
    [[`Số phần quà là ước chung của ${a} và ${b}; nhiều nhất là ƯCLN(${a}, ${b}).`,`ƯCLN(${a}, ${b}) = ${g}. Chia được nhiều nhất ${g} phần quà.`],[`Mỗi phần có ${a} : ${g} = ${p} quyển vở,`,`và ${b} : ${g} = ${q} chiếc bút.`]],()=>gcd(a,b)===g)});
/* Bài 14: Phép cộng và phép trừ số nguyên */
LX('nlc',6,14,'m6l-14-temp','TH',r=>{const t0=r.nz(-12,8),d=r.int(3,15),up=r.chance(.5),t1=up?t0+d:t0-d;
  return mkNum(r,{stem:`Nhiệt độ buổi sáng ở một thành phố là ${sg(t0)} °C, đến chiều nhiệt độ ${up?'tăng':'giảm'} ${d} °C. Nhiệt độ buổi chiều là`,correct:t1,cands:[up?t0-d:t0+d,-t1,t1+2,d-t0],f:x=>sg(x)+' °C',ok:()=>true,
    sol:`${sg(t0)} ${up?'+':MINUS} ${d} = ${sg(t1)} (°C).`,chk:()=>true})});
LX('tln',6,14,'t6l-14-sub','TH',r=>{const h=-r.int(20,200),u=r.int(10,150),h2=h+u;
  return{kind:'tln',stem:`Một tàu ngầm đang ở độ cao ${sg(h)} m (so với mực nước biển), sau đó nổi lên thêm ${u} m. Hỏi độ cao mới của tàu ngầm là bao nhiêu mét?`,ans:h2,unit:'m',sol:`${sg(h)} + ${u} = ${sg(h2)} (m).`,chk:()=>true}});
LX('ds',6,14,'ds6l-14-add','NB',r=>{const a=r.int(5,40),b=r.int(5,40),c=r.int(5,40);let d;do{d=r.int(5,40)}while(d===b);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`(${MINUS}${a}) + (${MINUS}${b}) = ${sg(-a-b)}.`,f:`(${MINUS}${a}) + (${MINUS}${b}) = ${a+b}.`,why:`Cộng hai số nguyên âm: cộng hai số đối rồi đặt dấu trừ.`},
    {t:`${c} + (${MINUS}${d}) = ${sg(c-d)}.`,f:`${c} + (${MINUS}${d}) = ${sg(d-c===c-d?c+d:d-c)}.`,why:`${c} + (${MINUS}${d}) = ${c} ${MINUS} ${d} = ${sg(c-d)}.`},
    {t:`${a} ${MINUS} (${MINUS}${c}) = ${a+c}.`,f:`${a} ${MINUS} (${MINUS}${c}) = ${sg(a-c===a+c?a:a-c)}.`,why:`Trừ một số nguyên là cộng với số đối: ${a} + ${c} = ${a+c}.`},
    {t:`Số đối của ${sg(b-d)} là ${sg(d-b)}.`,f:`Số đối của ${sg(b-d)} là ${sg(b-d===0?1:b-d)}.`,why:`Hai số đối nhau có tổng bằng 0.`}],chk:()=>b!==d})});
LX('tl',6,14,'tl6l-14-bank','TH',r=>{const s=r.int(2,20)*100,w=r.int(5,30)*100,d=r.int(2,15)*100,e=s-w+d;
  return lxTL('Số nguyên trong thực tế',[`Tài khoản của bác Ba có ${fmt(s)} nghìn đồng. Bác rút ra ${fmt(w)} nghìn đồng. Viết phép tính và cho biết số tiền trong tài khoản sau khi rút (số âm nghĩa là bác đang nợ ngân hàng).`,`Sau đó bác nộp thêm ${fmt(d)} nghìn đồng. Tính số tiền trong tài khoản lúc này.`],
    [[`${fmt(s)} ${MINUS} ${fmt(w)}`,`= ${sg(s-w).replace(/\B(?=(\d{3})+(?!\d))/g,'.')} (nghìn đồng).`],[`${sg(s-w)} + ${fmt(d)}`,`= ${sg(e)} (nghìn đồng).`]],()=>true)});
/* Bài 15: Quy tắc dấu ngoặc */
LX('tln',6,15,'t6l-15-brk','TH',r=>{const a=r.int(100,900),b=r.int(10,99),c=r.int(10,99),v=b-c;
  return{kind:'tln',stem:`Tính hợp lí: (${a} + ${b}) ${MINUS} (${a} + ${c}).`,ans:v,unit:'',sol:`= ${a} + ${b} ${MINUS} ${a} ${MINUS} ${c} = ${b} ${MINUS} ${c} = ${sg(v)}.`,chk:()=>true}});
/* Bài 18: Tam giác đều, hình vuông, lục giác đều */
LX('nlc',6,18,'m6l-18-hexdiag','NB',r=>{const a=r.int(3,15);
  return mkNum(r,{stem:`Lục giác đều ABCDEF có cạnh bằng ${a} cm. Độ dài đường chéo chính AD là`,correct:2*a,cands:[a,3*a,6*a,a+2],f:x=>x+' cm',sol:`Lục giác đều ghép từ 6 tam giác đều có cạnh bằng cạnh lục giác, đường chéo chính gấp đôi cạnh: AD = ${2*a} cm.`,chk:()=>true})});
LX('nlc',6,18,'m6l-18-prop','NB',r=>{const t=r.int(0,2);
  const Q=[['Mỗi góc của tam giác đều bằng','60°',['90°','45°','120°']],['Mỗi góc của hình vuông bằng','90°',['60°','45°','120°']],['Mỗi góc của lục giác đều bằng','120°',['60°','90°','150°']]][t];
  return mkTxt(r,{stem:Q[0],correct:Q[1],wrongs:Q[2],sol:`${Q[0].replace('bằng','')} bằng ${Q[1]}.`,chk:()=>true})});
LX('tln',6,18,'t6l-18-hexside','TH',r=>{const a=r.int(3,20);
  return{kind:'tln',stem:`Một lục giác đều có đường chéo chính dài ${2*a} cm. Tính độ dài cạnh của lục giác đều đó (đơn vị: cm).`,ans:a,unit:'cm',sol:`Đường chéo chính gấp đôi cạnh nên cạnh = ${2*a} : 2 = ${a} (cm).`,chk:()=>true}});
LX('ds',6,18,'ds6l-18-shape','NB',r=>{const a=r.int(3,12);
  return mkDS(r,{stem:`Cho hình vuông ABCD cạnh ${a} cm và tam giác đều MNP cạnh ${a} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:'Hai đường chéo AC và BD của hình vuông bằng nhau.',f:'Đường chéo AC dài gấp đôi đường chéo BD.',why:'Hình vuông có hai đường chéo bằng nhau.'},
    {t:'Hình vuông ABCD có bốn góc vuông.',f:'Hình vuông ABCD có đúng hai góc vuông.',why:'Bốn góc của hình vuông đều là góc vuông.'},
    {t:`MN = NP = PM = ${a} cm.`,f:`MN = ${a} cm, NP = ${2*a} cm.`,why:'Tam giác đều có ba cạnh bằng nhau.'},
    {t:'Ba góc của tam giác MNP bằng nhau.',f:'Tam giác MNP có một góc vuông.',why:'Tam giác đều có ba góc bằng nhau (mỗi góc 60°).'}],chk:()=>true})});
LX('tl',6,18,'tl6l-18-hex','TH',r=>{const a=r.int(3,12);
  return lxTL('Lục giác đều',[`Lục giác đều ABCDEF có tâm O (giao điểm các đường chéo chính) và OA = ${a} cm. Tính độ dài cạnh AB và đường chéo chính AD.`,`Kể tên các tam giác đều có đỉnh O và hai đỉnh còn lại là hai đỉnh kề nhau của lục giác.`],
    [[`Sáu tam giác OAB, OBC, … là các tam giác đều nên AB = OA = ${a} cm.`,`AD = OA + OD = ${2*a} cm.`],[`Các tam giác đều: OAB, OBC, OCD,`,`ODE, OEF, OFA.`]])});
/* Bài 19: HCN, hình thoi, HBH, hình thang cân */
LX('nlc',6,19,'m6l-19-diag','NB',r=>{const t=r.chance(.5);
  return mkTxt(r,{stem:t?'Hình nào sau đây có hai đường chéo bằng nhau?':'Hình nào sau đây có hai đường chéo vuông góc với nhau?',correct:t?r.pick(['Hình chữ nhật','Hình thang cân']):'Hình thoi',wrongs:t?['Hình thoi (không là hình vuông)','Hình bình hành (không là hình chữ nhật)','Tam giác đều']:['Hình chữ nhật (không là hình vuông)','Hình bình hành (không là hình thoi)','Hình thang cân (không là hình vuông)'],
    sol:t?'Hình chữ nhật và hình thang cân có hai đường chéo bằng nhau.':'Hình thoi có hai đường chéo vuông góc với nhau.',chk:()=>true})});
LX('tln',6,19,'t6l-19-rect','TH',r=>{const d=r.int(4,20)*2;
  return{kind:'tln',stem:`Hình chữ nhật ABCD có đường chéo AC = ${d} cm, hai đường chéo cắt nhau tại O. Tính độ dài OB (đơn vị: cm).`,ans:d/2,unit:'cm',sol:`Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường: BD = AC = ${d} cm, OB = ${d/2} cm.`,chk:()=>true}});
LX('ds',6,19,'ds6l-19-pgram','NB',r=>{const a=r.int(4,15),b=r.int(4,15),A=r.int(50,80);
  return mkDS(r,{stem:`Cho hình bình hành ABCD có AB = ${a} cm, BC = ${b} cm, ∠ A = ${A}°. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`CD = ${a} cm.`,f:`CD = ${b===a?a+1:b} cm.`,why:'Các cạnh đối của hình bình hành bằng nhau.'},
    {t:`∠ C = ${A}°.`,f:`∠ C = ${180-A}°.`,why:'Các góc đối của hình bình hành bằng nhau.'},
    {t:'AB song song với CD.',f:'AB vuông góc với CD.',why:'Các cạnh đối của hình bình hành song song.'},
    {t:'Hai đường chéo cắt nhau tại trung điểm của mỗi đường.',f:'Hai đường chéo luôn bằng nhau.',why:'Hình bình hành có hai đường chéo cắt nhau tại trung điểm mỗi đường (không nhất thiết bằng nhau).'}],chk:()=>true})});
LX('tl',6,19,'tl6l-19-rhombus','TH',r=>{const a=r.int(4,15),d=r.int(3,10)*2;
  return lxTL('Hình thoi',[`Hình thoi ABCD có AB = ${a} cm. Tính độ dài các cạnh BC, CD, DA.`,`Hai đường chéo cắt nhau tại O, biết AC = ${d} cm. Tính OA và cho biết góc AOB là góc gì.`],
    [[`Bốn cạnh của hình thoi bằng nhau,`,`nên BC = CD = DA = ${a} cm.`],[`O là trung điểm AC nên OA = ${d/2} cm.`,`Hai đường chéo vuông góc nên ∠ AOB là góc vuông.`]])});
/* Bài 21: Hình có trục đối xứng */
const AX6=[['tam giác đều',3],['hình vuông',4],['hình chữ nhật (không là hình vuông)',2],['hình thoi (không là hình vuông)',2],['lục giác đều',6],['hình thang cân',1],['tam giác cân (không là tam giác đều)',1]];
LX('nlc',6,21,'m6l-21-axcount','NB',r=>{const [n,k]=r.pick(AX6);
  return mkNum(r,{stem:`Số trục đối xứng của ${n} là`,correct:k,cands:[k+1,k-1,k+2,2*k,0].filter(x=>x>=0&&x!==k),ok:x=>x>=0,sol:`${n[0].toUpperCase()+n.slice(1)} có ${k} trục đối xứng.`,chk:()=>true})});
LX('nlc',6,21,'m6l-21-letter','NB',r=>{const Y=['A','H','M','O','T','U','V','X','W','Y'],N=['F','G','J','L','N','P','Q','R','S','Z'],t=r.chance(.5);
  const ok=r.pick(t?Y:N),w=lxPick(r,t?N:Y,3);
  return mkTxt(r,{stem:`Chữ cái in hoa nào sau đây ${t?'có':'không có'} trục đối xứng?`,correct:ok,wrongs:w,sol:`Chữ ${ok} ${t?'có':'không có'} trục đối xứng.`,chk:()=>true})});
LX('tln',6,21,'t6l-21-sum','TH',r=>{const s=lxPick(r,AX6,3),v=s.reduce((a,x)=>a+x[1],0);
  return{kind:'tln',stem:`Tính tổng số trục đối xứng của ba hình: ${s.map(x=>x[0]).join('; ')}.`,ans:v,unit:'',sol:s.map(x=>`${x[0]}: ${x[1]}`).join('; ')+`. Tổng: ${v}.`,chk:()=>true}});
LX('ds',6,21,'ds6l-21-axis','NB',r=>mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
  {t:'Hình tròn có vô số trục đối xứng.',f:'Hình tròn có đúng một trục đối xứng.',why:'Mỗi đường thẳng đi qua tâm là một trục đối xứng của hình tròn.'},
  {t:'Hình thang cân có đúng một trục đối xứng.',f:'Hình thang cân có hai trục đối xứng.',why:'Trục đối xứng là đường thẳng đi qua trung điểm hai đáy.'},
  {t:'Đường thẳng đi qua hai đỉnh đối diện là trục đối xứng của hình thoi.',f:'Đường thẳng đi qua hai đỉnh đối diện không là trục đối xứng của hình thoi.',why:'Hai đường chéo của hình thoi là hai trục đối xứng.'},
  {t:'Hình bình hành (không là hình chữ nhật, không là hình thoi) không có trục đối xứng.',f:'Mọi hình bình hành đều có hai trục đối xứng.',why:'Hình bình hành nói chung không có trục đối xứng.'}],chk:()=>true}));
/* Bài 23: Mở rộng phân số. Phân số bằng nhau */
LX('tln',6,23,'t6l-23-x','TH',r=>{const b=r.int(2,9),d=r.int(2,6),a=r.nz(-9,9),c=a*d;if(a%b===0)return T.tln['t6l-23-x'].gen(r);
  return{kind:'tln',stem:`Tìm số nguyên x, biết ${fr(sg(a),b)} = ${fr(I('x'),b*d)}.`,ans:c,unit:'',sol:`${sg(a)}·${b*d} = ${b}·x nên x = ${sg(c)}.`,chk:()=>a*b*d===b*c}});
/* Bài 25: Phép cộng, phép trừ phân số */
LX('tln',6,25,'t6l-25-x','TH',r=>{for(;;){const p=Q(r.nz(-9,9),r.pick([2,3,4,6])),q=Q(r.nz(-9,9),r.pick([2,4,8])),x=qadd(p,q);if(![1,2,4].includes(Math.abs(x[1])))continue;
  return{kind:'tln',stem:`Tìm x, biết x ${MINUS} ${p[0]<0?`(${qh(p)})`:qh(p)} = ${qh(q)} (viết kết quả dưới dạng số thập phân).`,ans:x[0]/x[1],unit:'',sol:`x = ${qh(q)} + ${qh(p)} = ${qh(x)} = ${fmt(x[0]/x[1])}.`,chk:()=>true}}});
/* Bài 29: Tính toán với số thập phân */
LX('tln',6,29,'t6l-29-shop','TH',r=>{const a=r.int(2,5),p=r.int(105,395)/10,b=r.int(2,6),q=r.int(15,95)/10,v=Math.round((a*p+b*q)*10)/10;
  return{kind:'tln',stem:`Mẹ mua ${a} kg thịt, giá ${fmt(p)} nghìn đồng/kg (đã giảm giá) và ${b} kg rau, giá ${fmt(q)} nghìn đồng/kg. Mẹ phải trả bao nhiêu nghìn đồng?`,ans:v,unit:'nghìn đồng',sol:`${a}·${fmt(p)} + ${b}·${fmt(q)} = ${fmt(Math.round(a*p*10)/10)} + ${fmt(Math.round(b*q*10)/10)} = ${fmt(v)} (nghìn đồng).`,chk:()=>true}});
/* Bài 32: Điểm và đường thẳng */
LX('tln',6,32,'t6l-32-col','VD',r=>{const n=r.int(6,12),k=r.int(3,n-2),v=lxC2(n)-lxC2(k)+1;
  return{kind:'tln',stem:`Cho ${n} điểm, trong đó có đúng ${k} điểm thẳng hàng, ngoài ra không có ba điểm nào thẳng hàng. Vẽ các đường thẳng đi qua từng cặp điểm. Có tất cả bao nhiêu đường thẳng?`,ans:v,unit:'',
    sol:`Nếu không có ba điểm nào thẳng hàng thì có ${n}·${n-1} : 2 = ${lxC2(n)} đường thẳng. ${k} điểm thẳng hàng chỉ tạo 1 đường thẳng thay vì ${lxC2(k)}: ${lxC2(n)} ${MINUS} ${lxC2(k)} + 1 = ${v}.`,chk:()=>true}});
/* Bài 33: Điểm nằm giữa hai điểm. Tia */
LX('nlc',6,33,'m6l-33-opp','NB',r=>{const [A,B,C]=r.shuffle(['A','B','C','M','N','P']).slice(0,3);
  return mkTxt(r,{stem:`Cho ba điểm ${A}, ${B}, ${C} thẳng hàng, điểm ${B} nằm giữa hai điểm ${A} và ${C}. Hai tia đối nhau là`,correct:`${B}${A} và ${B}${C}`,wrongs:[`${A}${B} và ${A}${C}`,`${C}${A} và ${C}${B}`,`${A}${B} và ${C}${B}`],sol:`Điểm ${B} nằm giữa ${A} và ${C} nên hai tia ${B}${A}, ${B}${C} chung gốc và tạo thành đường thẳng: hai tia đối nhau.`,chk:()=>true})});
LX('nlc',6,33,'m6l-33-same','NB',r=>mkTxt(r,{stem:'Cho ba điểm A, B, C thẳng hàng, điểm B nằm giữa hai điểm A và C. Tia trùng với tia AB là',correct:'Tia AC',wrongs:['Tia BA','Tia CA','Tia BC'],sol:'B nằm giữa A và C nên tia AB và tia AC chung gốc A, cùng hướng: hai tia trùng nhau.',chk:()=>true}));
LX('tln',6,33,'t6l-33-rays','TH',r=>{const n=r.int(3,9);
  return{kind:'tln',stem:`Trên đường thẳng xy lấy ${n} điểm phân biệt. Có bao nhiêu tia có gốc là một trong các điểm đó và nằm trên đường thẳng xy?`,ans:2*n,unit:'',sol:`Mỗi điểm là gốc của đúng hai tia đối nhau nằm trên xy: ${n}·2 = ${2*n} tia.`,chk:()=>true}});
LX('ds',6,33,'ds6l-33-ray','NB',r=>mkDS(r,{stem:'Trên đường thẳng xy lấy điểm O, trên tia Ox lấy điểm A (khác O), trên tia Oy lấy điểm B (khác O). Xét tính đúng sai của các khẳng định sau:',items:[
  {t:'Tia Ox và tia Oy là hai tia đối nhau.',f:'Tia Ox và tia Oy là hai tia trùng nhau.',why:'Hai tia chung gốc O tạo thành đường thẳng xy.'},
  {t:'Tia OA trùng với tia Ox.',f:'Tia OA trùng với tia Oy.',why:'A thuộc tia Ox (khác O).'},
  {t:'Điểm O nằm giữa hai điểm A và B.',f:'Điểm A nằm giữa hai điểm O và B.',why:'A và B nằm trên hai tia đối nhau gốc O.'},
  {t:'Tia AO và tia AB là hai tia trùng nhau.',f:'Tia AO và tia AB là hai tia đối nhau.',why:'O nằm giữa A và B nên tia AO, AB cùng hướng.'}],chk:()=>true}));
/* Bài 34: Đoạn thẳng. Độ dài đoạn thẳng */
LX('tln',6,34,'t6l-34-sum','TH',r=>{const a=r.int(2,15),b=r.int(2,15);
  return{kind:'tln',stem:`Cho ba điểm A, B, C thẳng hàng, điểm B nằm giữa A và C, AB = ${a} cm, BC = ${b} cm. Tính độ dài đoạn thẳng AC (đơn vị: cm).`,ans:a+b,unit:'cm',sol:`B nằm giữa A và C nên AC = AB + BC = ${a+b} (cm).`,chk:()=>true}});
/* Bài 36: Góc */
LX('nlc',6,36,'m6l-36-vertex','NB',r=>{const [A,O,B]=r.shuffle(['A','B','C','M','N','O']).slice(0,3);
  return mkTxt(r,{stem:`Góc ${A}${O}${B} có đỉnh và hai cạnh là`,correct:`đỉnh ${O}, hai cạnh ${O}${A} và ${O}${B}`,wrongs:[`đỉnh ${A}, hai cạnh ${A}${O} và ${A}${B}`,`đỉnh ${B}, hai cạnh ${B}${A} và ${B}${O}`,`đỉnh ${O}, hai cạnh ${A}${O} và ${A}${B}`],sol:`Chữ ở giữa chỉ đỉnh: góc ${A}${O}${B} có đỉnh ${O}, hai cạnh là hai tia ${O}${A}, ${O}${B}.`,chk:()=>true})});
LX('nlc',6,36,'m6l-36-count','TH',r=>{const n=r.int(3,8);
  return mkNum(r,{stem:`Vẽ ${n} tia chung gốc O, không có hai tia nào trùng nhau. Số góc có đỉnh O tạo bởi hai trong các tia đó là`,correct:lxC2(n),cands:[n,n*(n-1),lxC2(n+1),lxC2(n-1)],sol:`Mỗi tia tạo với ${n-1} tia còn lại ${n-1} góc, mỗi góc được đếm hai lần: ${n}·${n-1} : 2 = ${lxC2(n)} góc.`,chk:()=>true})});
LX('nlc',6,36,'m6l-36-name','NB',r=>mkTxt(r,{stem:'Cho góc có đỉnh O, hai cạnh là hai tia Ox và Oy. Cách viết nào sau đây là tên của góc đó?',correct:'∠ xOy',wrongs:['∠ Oxy','∠ xyO','∠ yxO'],sol:'Tên góc viết đỉnh ở giữa: ∠ xOy (hoặc ∠ yOx).',chk:()=>true}));
LX('tln',6,36,'t6l-36-count','TH',r=>{const n=r.int(4,10);
  return{kind:'tln',stem:`Trong một chiếc quạt giấy có ${n} nan quạt (coi mỗi nan là một tia chung gốc O, không có hai nan nào trùng nhau). Có bao nhiêu góc đỉnh O tạo bởi hai nan quạt?`,ans:lxC2(n),unit:'',sol:`${n}·${n-1} : 2 = ${lxC2(n)} góc.`,chk:()=>true}});
LX('ds',6,36,'ds6l-36-in','NB',r=>mkDS(r,{stem:'Cho góc xOy (không là góc bẹt). Điểm A thuộc tia Ox, điểm B thuộc tia Oy (A, B khác O), điểm M nằm giữa A và B. Xét tính đúng sai của các khẳng định sau:',items:[
  {t:'Điểm M nằm trong góc xOy.',f:'Điểm M nằm ngoài góc xOy.',why:'M nằm giữa hai điểm thuộc hai cạnh nên M nằm trong góc.'},
  {t:'Đỉnh của góc xOy là điểm O.',f:'Đỉnh của góc xOy là điểm x.',why:'Đỉnh là gốc chung O của hai tia.'},
  {t:'Góc AOB và góc xOy là cùng một góc.',f:'Góc AOB có đỉnh là A.',why:'Tia OA trùng Ox, tia OB trùng Oy.'},
  {t:'Ba điểm A, M, B thẳng hàng.',f:'Ba điểm O, M, B thẳng hàng.',why:'M nằm giữa A và B.'}],chk:()=>true}));
LX('tl',6,36,'tl6l-36-rays','TH',r=>{const n=r.int(4,7);
  return lxTL('Góc',['Vẽ ba tia Ox, Oy, Oz chung gốc, không có hai tia nào trùng nhau. Viết tên các góc có đỉnh O tạo bởi hai trong ba tia đó.',`Vẽ thêm các tia khác để có tất cả ${n} tia chung gốc O (không có hai tia nào trùng nhau). Khi đó có bao nhiêu góc đỉnh O?`],
    [['Các góc: ∠ xOy, ∠ yOz,','∠ xOz (3 góc).'],[`Mỗi tia tạo với ${n-1} tia còn lại ${n-1} góc; mỗi góc đếm hai lần.`,`Số góc: ${n}·${n-1} : 2 = ${lxC2(n)}.`]])});
/* Bài 38: Dữ liệu và thu thập dữ liệu */
LX('nlc',6,38,'m6l-38-num','NB',r=>{const N=['Chiều cao (cm) của các bạn trong tổ','Số anh chị em ruột của mỗi bạn','Cân nặng (kg) của học sinh lớp 6A','Số bàn thắng mỗi trận của đội bóng'],C=['Môn học yêu thích của các bạn','Màu sắc yêu thích của các bạn','Nơi sinh của học sinh lớp 6A','Loại quả các bạn thích ăn'];const t=r.chance(.5);
  return mkTxt(r,{stem:`Dữ liệu nào sau đây ${t?'là':'không phải là'} số liệu?`,correct:r.pick(t?N:C),wrongs:lxPick(r,t?C:N,3),sol:'Số liệu là dữ liệu được biểu diễn bằng số (đo, đếm được).',chk:()=>true})});
/* Bài 39: Bảng thống kê và biểu đồ tranh */
LX('tln',6,39,'t6l-39-pict','TH',r=>{const k=r.pick([2,5,10,20]),m=r.int(3,9),h=r.chance(.5)?1:0,v=m*k+(h?k/2:0);
  if(!Number.isInteger(v))return T.tln['t6l-39-pict'].gen(r);
  return{kind:'tln',stem:`Trong một biểu đồ tranh, mỗi biểu tượng quyển sách ứng với ${k} quyển sách. Lớp 6A được biểu diễn bởi ${m} biểu tượng${h?' và nửa biểu tượng':''}. Lớp 6A quyên góp được bao nhiêu quyển sách?`,ans:v,unit:'quyển',sol:`${m}·${k}${h?` + ${k} : 2`:''} = ${v} (quyển).`,chk:()=>true}});
/* Bài 42: Kết quả có thể và sự kiện */
LX('nlc',6,42,'m6l-42-out','NB',r=>{const n=r.int(5,15);
  return mkNum(r,{stem:`Một hộp có ${n} tấm thẻ được đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Số kết quả có thể xảy ra là`,correct:n,cands:[n-1,n+1,2*n,Math.floor(n/2)],sol:`Có thể rút được một trong ${n} tấm thẻ nên có ${n} kết quả có thể.`,chk:()=>true})});
LX('ds',6,42,'ds6l-42-event','NB',r=>{const n=r.int(6,12);
  return mkDS(r,{stem:`Một hộp có ${n} tấm thẻ đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Sự kiện “Số trên thẻ nhỏ hơn ${n+1}” chắc chắn xảy ra.`,f:`Sự kiện “Số trên thẻ nhỏ hơn ${n+1}” có thể xảy ra nhưng không chắc chắn.`,why:'Mọi thẻ đều mang số từ 1 đến '+n+'.'},
    {t:`Sự kiện “Số trên thẻ lớn hơn ${n}” không thể xảy ra.`,f:`Sự kiện “Số trên thẻ lớn hơn ${n}” chắc chắn xảy ra.`,why:'Không có thẻ nào mang số lớn hơn '+n+'.'},
    {t:'Sự kiện “Số trên thẻ là số chẵn” có thể xảy ra.',f:'Sự kiện “Số trên thẻ là số chẵn” không thể xảy ra.',why:'Có thể rút được thẻ số 2.'},
    {t:`Có ${n} kết quả có thể xảy ra.`,f:`Có ${n-1} kết quả có thể xảy ra.`,why:`Mỗi thẻ là một kết quả có thể.`}],chk:()=>true})});

/* ============================ LỚP 7 ============================ */
/* Bài 2: Cộng, trừ, nhân, chia số hữu tỉ */
LX('tln',7,2,'t7l-2-calc','TH',r=>{for(;;){const a=Q(r.nz(-9,9),r.pick([2,3,4,5])),b=Q(r.nz(-9,9),r.pick([2,3,4,5])),c=Q(r.nz(-9,9),r.pick([2,4])),v=qsub(qmul(a,b),c);if(![1,2,4,5,10].includes(v[1]))continue;
  return{kind:'tln',stem:`Tính ${qh(a)} · ${qh(b).startsWith(MINUS)?'('+qh(b)+')':qh(b)} ${MINUS} ${qh(c).startsWith(MINUS)?'('+qh(c)+')':qh(c)} (viết kết quả dưới dạng số thập phân).`,ans:v[0]/v[1],unit:'',sol:`= ${qh(qmul(a,b))} ${MINUS} ${qh(c).startsWith(MINUS)?'('+qh(c)+')':qh(c)} = ${qh(v)}${v[1]===1?'':` = ${fmt(v[0]/v[1])}`}.`,chk:()=>true}}});
/* Bài 6: Số vô tỉ. Căn bậc hai số học */
LX('nlc',7,6,'m7l-6-irr','NB',r=>{const t=r.chance(.5),sq=[4,9,16,25,36,49,64,81,100],ns=[2,3,5,6,7,8,10,11,12,13,15];
  const irr=()=>rt(r.pick(ns)),rat=()=>r.pick([rt(r.pick(sq)),'0,25',fr(1,3),'−1,5','0,(3)']);
  const ok=t?irr():rat(),w=[];while(w.length<3){const x=t?rat():irr();if(!w.includes(x)&&x!==ok)w.push(x)}
  return mkTxt(r,{stem:`Số nào sau đây là số ${t?'vô tỉ':'hữu tỉ'}?`,correct:ok,wrongs:w,sol:'Căn bậc hai số học của số tự nhiên không chính phương là số vô tỉ; số thập phân hữu hạn, vô hạn tuần hoàn và căn của số chính phương là số hữu tỉ.',chk:()=>true})});
LX('tl',7,6,'tl7l-6-sqrt','TH',r=>{const a=r.int(2,9),b=r.int(2,9),c=r.int(11,25);
  return lxTL('Căn bậc hai số học',[`Tính ${rt('0,'+String(a*a).padStart(2,'0'))} và ${rt(fr(b*b,(b+1)*(b+1)))}.`,`Một mảnh vườn hình vuông có diện tích ${c*c} m². Tính độ dài cạnh của mảnh vườn.`],
    [[`${rt('0,'+String(a*a).padStart(2,'0'))} = 0,${a}`,`${rt(fr(b*b,(b+1)*(b+1)))} = ${fr(b,b+1)}`],[`Cạnh = ${rt(c*c)}`,`= ${c} (m).`]])});
/* Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết */
LX('nlc',7,9,'m7l-9-sign','NB',r=>{const k=r.pick(['so le trong','đồng vị']);
  return mkTxt(r,{stem:`Đường thẳng c cắt hai đường thẳng a, b và trong các góc tạo thành có một cặp góc ${k} bằng nhau. Khi đó`,correct:'a song song với b',wrongs:['a vuông góc với b','a cắt b','a trùng với c'],sol:`Dấu hiệu nhận biết: nếu có một cặp góc ${k} bằng nhau thì a // b.`,chk:()=>true})});
LX('tln',7,9,'t7l-9-x','VD',r=>{for(;;){const p=r.int(2,5),q=r.int(p+1,7),x=r.int(10,30),s=r.int(1,40),v=p*x+s,u=v-q*x;if(v<=20||v>=160||u===0)continue;
  return{kind:'tln',stem:`Đường thẳng c cắt hai đường thẳng a, b tại A và B. Hai góc so le trong tại A và B có số đo lần lượt là (${p}x + ${s})° và (${q}x ${u<0?MINUS+' '+(-u):'+ '+u})°. Tìm x để a // b.`,ans:x,unit:'',sol:`a // b khi hai góc so le trong bằng nhau: ${p}x + ${s} = ${q}x ${u<0?MINUS+' '+(-u):'+ '+u}, suy ra x = ${x}.`,chk:()=>p*x+s===q*x+u}}});
/* Bài 13, 14: Hai tam giác bằng nhau */
LX('tln',7,13,'t7l-13-perim','TH',r=>{const a=r.int(3,15),b=r.int(3,15),c=r.int(Math.abs(a-b)+1,a+b-1);
  return{kind:'tln',stem:`Cho ΔABC = ΔMNP, biết AB = ${a} cm, NP = ${b} cm, MP = ${c} cm. Tính chu vi tam giác ABC (đơn vị: cm).`,ans:a+b+c,unit:'cm',sol:`Các cạnh tương ứng bằng nhau: BC = NP = ${b} cm, AC = MP = ${c} cm. Chu vi: ${a} + ${b} + ${c} = ${a+b+c} (cm).`,chk:()=>true}});
LX('nlc',7,14,'m7l-14-need','TH',r=>{const t=r.chance(.5);
  return mkTxt(r,{stem:`Hai tam giác ABC và DEF có AB = DE, ∠ B = ∠ E. Cần thêm điều kiện nào để ΔABC = ΔDEF theo trường hợp ${t?'cạnh – góc – cạnh':'góc – cạnh – góc'}?`,correct:t?'BC = EF':'∠ A = ∠ D',wrongs:t?['AC = DF','∠ A = ∠ D','∠ C = ∠ F']:['BC = EF','AC = DF','∠ C = ∠ F'],
    sol:t?'Góc B, E xen giữa hai cạnh: cần BC = EF.':'Cạnh AB, DE xen giữa hai góc: cần ∠ A = ∠ D.',chk:()=>true})});
/* Bài 15: Các trường hợp bằng nhau của tam giác vuông */
LX('nlc',7,15,'m7l-15-case','NB',r=>{const t=r.int(0,1);
  return mkTxt(r,{stem:t?'Hai tam giác vuông ABC (vuông tại A) và DEF (vuông tại D) có BC = EF, ∠ B = ∠ E. Hai tam giác bằng nhau theo trường hợp':'Hai tam giác vuông ABC (vuông tại A) và DEF (vuông tại D) có BC = EF, AB = DE. Hai tam giác bằng nhau theo trường hợp',
    correct:t?'cạnh huyền – góc nhọn':'cạnh huyền – cạnh góc vuông',wrongs:t?['cạnh huyền – cạnh góc vuông','hai cạnh góc vuông','cạnh – cạnh – cạnh']:['cạnh huyền – góc nhọn','hai cạnh góc vuông','góc – cạnh – góc'],sol:'BC, EF là hai cạnh huyền.',chk:()=>true})});
LX('tln',7,15,'t7l-15-ang','TH',r=>{const b=r.int(25,70);
  return{kind:'tln',stem:`Cho hai tam giác ABC vuông tại A và DEF vuông tại D có BC = EF, AC = DF. Biết ∠ B = ${b}°, tính số đo góc F (đơn vị: độ).`,ans:90-b,unit:'°',sol:`ΔABC = ΔDEF (cạnh huyền – cạnh góc vuông) nên ∠ E = ∠ B = ${b}°, ∠ F = 90° ${MINUS} ${b}° = ${90-b}°.`,chk:()=>true}});
/* Bài 31: Quan hệ giữa góc và cạnh đối diện */
LX('nlc',7,31,'m7l-31-max','TH',r=>{const [a,b,c]=r.shuffle(['AB','BC','CA']),O={AB:'∠ C',BC:'∠ A',CA:'∠ B'};const x=r.int(4,7),y=x+r.int(1,2),z=y+r.int(1,2);
  return mkTxt(r,{stem:`Tam giác ABC có ${a} = ${x} cm, ${b} = ${y} cm, ${c} = ${z} cm. Góc lớn nhất của tam giác là`,correct:O[c],wrongs:[O[a],O[b],'Ba góc bằng nhau'],sol:`Góc đối diện với cạnh lớn nhất ${c} là góc lớn nhất: ${O[c]}.`,chk:()=>z<x+y})});

/* ============================ LỚP 8 ============================ */
/* Bài 3: Phép cộng và phép trừ đa thức */
LX('tln',8,3,'t8l-3-sum','TH',r=>{const a=r.nz(-6,6),b=r.nz(-6,6),c=r.nz(-9,9),d=r.nz(-6,6),e=r.nz(-6,6),f=r.nz(-9,9),x=r.nz(-2,2),y=r.nz(-2,2);
  const A=a*x*x+b*x*y+c,B=d*x*x+e*x*y+f,v=A-B;
  const P=(p,q,s)=>`${sg(p)}x${sup(2)} ${q<0?MINUS:'+'} ${Math.abs(q)===1?'':Math.abs(q)}xy ${s<0?MINUS:'+'} ${Math.abs(s)}`;
  return{kind:'tln',stem:`Cho A = ${P(a,b,c)} và B = ${P(d,e,f)}. Tính giá trị của A ${MINUS} B tại x = ${sg(x)}, y = ${sg(y)}.`,ans:v,unit:'',sol:`A ${MINUS} B = ${[[a-d,`x${sup(2)}`],[b-e,'xy'],[c-f,'']].filter(t=>t[0]).map(([k,v],i)=>`${i?(k<0?` ${MINUS} `:' + '):k<0?MINUS:''}${Math.abs(k)===1&&v?'':Math.abs(k)}${v}`).join('')||'0'}; thay x = ${sg(x)}, y = ${sg(y)} được ${sg(v)}.`,chk:()=>v===(a-d)*x*x+(b-e)*x*y+(c-f)}});
/* Bài 7: Lập phương của một tổng, một hiệu */
const cub8=(p,q,s)=>{/* (p x + s q)^3 hệ số */return[p**3,3*p*p*q*s,3*p*q*q,s*q**3]};
const cubH=(c)=>{const t=[[c[0],'x'+sup(3)],[c[1],'x'+sup(2)],[c[2],'x'],[c[3],'']];let h='';t.forEach(([k,v],i)=>{if(!k)return;const a=Math.abs(k);h+=(i===0?(k<0?MINUS:''):(k<0?` ${MINUS} `:' + '))+((a===1&&v)?'':a)+v});return h};
LX('nlc',8,7,'m8l-7-exp','TH',r=>{const q=r.int(1,4),s=r.sign(),c=cub8(1,q,s);
  return mkTxt(r,{stem:`Khai triển (x ${s<0?MINUS:'+'} ${q})${sup(3)} ta được`,correct:cubH(c),wrongs:[cubH([1,0,0,s*q**3]),cubH([1,c[1]/3,c[2]/3,c[3]]),cubH([1,-c[1],c[2],-c[3]]),cubH([1,c[1],-c[2],c[3]])],sol:`(a ${s<0?MINUS:'+'} b)${sup(3)} = a${sup(3)} ${s<0?MINUS:'+'} 3a${sup(2)}b + 3ab${sup(2)} ${s<0?MINUS:'+'} b${sup(3)} với a = x, b = ${q}.`,chk:()=>true})});
LX('nlc',8,7,'m8l-7-form','TH',r=>{const q=r.int(1,5),s=r.sign(),c=cub8(1,q,s);
  return mkTxt(r,{stem:`Biểu thức ${cubH(c)} viết được dưới dạng`,correct:`(x ${s<0?MINUS:'+'} ${q})${sup(3)}`,wrongs:[`(x ${s<0?'+':MINUS} ${q})${sup(3)}`,`(x ${s<0?MINUS:'+'} ${3*q})${sup(3)}`,`(x ${s<0?MINUS:'+'} ${q*q+1})${sup(3)}`],sol:`${cubH(c)} = x${sup(3)} ${s<0?MINUS:'+'} 3·x${sup(2)}·${q} + 3·x·${q}${sup(2)} ${s<0?MINUS:'+'} ${q}${sup(3)} = (x ${s<0?MINUS:'+'} ${q})${sup(3)}.`,chk:()=>true})});
LX('tln',8,7,'t8l-7-coef','TH',r=>{const p=r.int(2,3),q=r.int(1,4),s=r.sign(),c=cub8(p,q,s);
  return{kind:'tln',stem:`Tìm hệ số của x${sup(2)} trong khai triển (${p}x ${s<0?MINUS:'+'} ${q})${sup(3)}.`,ans:c[1],unit:'',sol:`(${p}x ${s<0?MINUS:'+'} ${q})${sup(3)} = ${cubH(c)}; hệ số của x${sup(2)} là 3·${p}${sup(2)}·${s<0?'('+MINUS+q+')':q} = ${sg(c[1])}.`,chk:()=>c[1]===3*p*p*q*s}});
LX('tln',8,7,'t8l-7-val','TH',r=>{const q=r.int(1,4),s=r.sign(),x0=r.pick([7,8,9,11,12,17,19,21,22])-s*q,v=(x0+s*q)**3,c=cub8(1,q,s);
  return{kind:'tln',stem:`Tính giá trị của biểu thức ${cubH(c)} tại x = ${x0}.`,ans:v,unit:'',sol:`Biểu thức bằng (x ${s<0?MINUS:'+'} ${q})${sup(3)}; tại x = ${x0}: ${x0+s*q}${sup(3)} = ${fmt(v)}.`,chk:()=>true}});
LX('ds',8,7,'ds8l-7-cube','TH',r=>{const q=r.int(2,5);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`(x + ${q})${sup(3)} = ${cubH(cub8(1,q,1))}.`,f:`(x + ${q})${sup(3)} = x${sup(3)} + ${q**3}.`,why:'Lập phương của một tổng.'},
    {t:`(x ${MINUS} ${q})${sup(3)} = ${cubH(cub8(1,q,-1))}.`,f:`(x ${MINUS} ${q})${sup(3)} = ${cubH([1,-3*q*q,3*q,-(q**3)])}.`,why:'Lập phương của một hiệu.'},
    {t:`(${q} ${MINUS} x)${sup(3)} = ${MINUS}(x ${MINUS} ${q})${sup(3)}.`,f:`(${q} ${MINUS} x)${sup(3)} = (x ${MINUS} ${q})${sup(3)}.`,why:`${q} ${MINUS} x = ${MINUS}(x ${MINUS} ${q}) và lũy thừa bậc ba của số đối là số đối của lũy thừa.`},
    {t:`(a + b)${sup(3)} ${MINUS} (a ${MINUS} b)${sup(3)} = 6a${sup(2)}b + 2b${sup(3)}.`,f:`(a + b)${sup(3)} ${MINUS} (a ${MINUS} b)${sup(3)} = 2b${sup(3)}.`,why:'Khai triển hai lập phương rồi trừ.'}],chk:()=>true})});
LX('tl',8,7,'tl8l-7-simpl','TH',r=>{const q=r.int(1,4),x0=r.nz(-3,3),v=12*q*x0*x0+2*q**3;
  return lxTL('Lập phương của một tổng, một hiệu',[`Rút gọn biểu thức A = (x + ${q})${sup(3)} ${MINUS} (x ${MINUS} ${q})${sup(3)}.`,`Tính giá trị của A tại x = ${sg(x0)}.`],
    [[`A = (${cubH(cub8(1,q,1))}) ${MINUS} (${cubH(cub8(1,q,-1))})`,`A = ${6*q}x${sup(2)} + ${2*q**3}.`],[`Thay x = ${sg(x0)}: A = ${6*q}·${x0*x0} + ${2*q**3}`,`= ${v}.`]],()=>true)});
/* Bài 12: Hình bình hành */
LX('nlc',8,12,'m8l-12-ang','TH',r=>{const A=r.int(50,130);if(A===90)return T.nlc['m8l-12-ang'].gen(r);
  return mkNum(r,{stem:`Cho hình bình hành ABCD có ∠ A = ${A}°. Số đo góc B là`,correct:180-A,cands:[A,90,360-A,180-A+10],f:x=>x+'°',sol:`Hai góc kề một cạnh của hình bình hành bù nhau: ∠ B = 180° ${MINUS} ${A}° = ${180-A}°.`,chk:()=>true})});
LX('nlc',8,12,'m8l-12-sign','NB',r=>{const t=r.chance(.5);
  const co=t?r.pick(['Tứ giác có các cạnh đối song song','Tứ giác có các cạnh đối bằng nhau','Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường','Tứ giác có các góc đối bằng nhau']):r.pick(['Tứ giác có hai cạnh đối song song','Tứ giác có hai đường chéo bằng nhau','Tứ giác có hai đường chéo vuông góc']);
  return mkTxt(r,{stem:`Tứ giác nào sau đây ${t?'là':'chưa chắc là'} hình bình hành?`,correct:co,
    wrongs:t?['Tứ giác có hai cạnh đối song song','Tứ giác có hai đường chéo bằng nhau','Tứ giác có hai đường chéo vuông góc']:['Tứ giác có các cạnh đối song song','Tứ giác có các cạnh đối bằng nhau','Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường'],sol:t?`${co} là hình bình hành (dấu hiệu nhận biết).`:{'Tứ giác có hai cạnh đối song song':'Chỉ có hai cạnh đối song song thì mới là hình thang.','Tứ giác có hai đường chéo bằng nhau':'Hình thang cân có hai đường chéo bằng nhau mà không là hình bình hành.','Tứ giác có hai đường chéo vuông góc':'Hai đường chéo vuông góc nhưng có thể không cắt nhau tại trung điểm của mỗi đường.'}[co],chk:()=>true})});
LX('tln',8,12,'t8l-12-diff','TH',r=>{const d=r.int(2,8)*10,A=(180+d)/2;
  return{kind:'tln',stem:`Hình bình hành ABCD có ∠ A ${MINUS} ∠ B = ${d}°. Tính số đo góc C (đơn vị: độ).`,ans:A,unit:'°',sol:`∠ A + ∠ B = 180°, ∠ A ${MINUS} ∠ B = ${d}° nên ∠ A = ${A}°; ∠ C = ∠ A = ${A}°.`,chk:()=>true}});
LX('tln',8,12,'t8l-12-perim','TH',r=>{const a=r.int(5,20),b=r.int(3,a-1);
  return{kind:'tln',stem:`Hình bình hành ABCD có chu vi ${2*(a+b)} cm và AB = ${a} cm. Tính độ dài cạnh BC (đơn vị: cm).`,ans:b,unit:'cm',sol:`AB + BC = ${2*(a+b)} : 2 = ${a+b} nên BC = ${b} cm.`,chk:()=>true}});
LX('ds',8,12,'ds8l-12-prop','TH',r=>{const a=r.int(4,15),d1=r.int(3,9)*2,A=r.int(55,80);if(d1<a*Math.sin(A*Math.PI/180)+1)return T.ds['ds8l-12-prop'].gen(r); /* AC ≥ AB·sin D thì hình bình hành mới tồn tại */
  return mkDS(r,{stem:`Cho hình bình hành ABCD có AB = ${a} cm, ∠ D = ${A}°, hai đường chéo cắt nhau tại O và AC = ${d1} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`CD = ${a} cm.`,f:`CD = ${a+2} cm.`,why:'Các cạnh đối bằng nhau.'},{t:`OA = ${d1/2} cm.`,f:`OA = ${d1} cm.`,why:'O là trung điểm AC.'},
    {t:`∠ B = ${A}°.`,f:`∠ B = ${180-A}°.`,why:'Các góc đối bằng nhau.'},{t:`∠ A = ${180-A}°.`,f:`∠ A = ${A}°.`,why:'∠ A + ∠ D = 180°.'}],chk:()=>true})});
LX('tl',8,12,'tl8l-12-proof','TH',r=>{const a=r.int(6,14),e=r.int(2,a-2);
  return lxTL('Hình bình hành',[`Cho hình bình hành ABCD có AB = ${a} cm. Trên cạnh AB lấy điểm E, trên cạnh CD lấy điểm F sao cho AE = CF = ${e} cm. Chứng minh tứ giác EBFD là hình bình hành.`,`Gọi O là giao điểm của AC và BD. Chứng minh O là trung điểm của EF.`],
    [[`EB = AB ${MINUS} AE = ${a-e} cm, DF = CD ${MINUS} CF = ${a-e} cm; EB // DF.`,'Tứ giác EBFD có một cặp cạnh đối song song và bằng nhau nên là hình bình hành.'],['O là trung điểm BD (ABCD là hình bình hành).','BD, EF là hai đường chéo của hình bình hành EBFD nên cắt nhau tại trung điểm mỗi đường: O là trung điểm EF.']])});
/* Bài 13: Hình chữ nhật */
LX('nlc',8,13,'m8l-13-sign','NB',r=>mkTxt(r,{stem:'Khẳng định nào sau đây đúng?',correct:r.pick(['Hình bình hành có một góc vuông là hình chữ nhật','Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật','Tứ giác có ba góc vuông là hình chữ nhật']),wrongs:['Tứ giác có hai góc vuông là hình chữ nhật','Hình bình hành có hai đường chéo vuông góc là hình chữ nhật','Tứ giác có hai đường chéo bằng nhau là hình chữ nhật'],sol:'Dấu hiệu nhận biết hình chữ nhật.',chk:()=>true}));
LX('nlc',8,13,'m8l-13-med','TH',r=>{const b=r.int(3,15)*2;
  return mkNum(r,{stem:`Tam giác ABC vuông tại A có BC = ${b} cm, M là trung điểm của BC. Độ dài AM là`,correct:b/2,cands:[b,b/4,b/2+1,2*b],f:x=>fmt(x)+' cm',sol:`Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: AM = ${b/2} cm.`,chk:()=>true})});
LX('tln',8,13,'t8l-13-diag','TH',r=>{const d=r.int(5,20)*2;
  return{kind:'tln',stem:`Hình chữ nhật ABCD có AC = ${d} cm, hai đường chéo cắt nhau tại O. Tính OD (đơn vị: cm).`,ans:d/2,unit:'cm',sol:`BD = AC = ${d} cm và O là trung điểm BD: OD = ${d/2} cm.`,chk:()=>true}});
LX('tln',8,13,'t8l-13-ang','TH',r=>{const a=r.int(25,65);
  return{kind:'tln',stem:`Hình chữ nhật ABCD có hai đường chéo cắt nhau tại O, ∠ OAB = ${a}°. Tính số đo góc AOB (đơn vị: độ).`,ans:180-2*a,unit:'°',sol:`OA = OB nên ΔOAB cân tại O: ∠ OBA = ${a}°, ∠ AOB = 180° ${MINUS} 2·${a}° = ${180-2*a}°.`,chk:()=>true}});
LX('ds',8,13,'ds8l-13-prop','TH',r=>{const a=r.int(3,9)*2;
  return mkDS(r,{stem:`Cho tam giác ABC vuông tại A, M là trung điểm của BC, BC = ${a} cm. Lấy D đối xứng với A qua M. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:'Tứ giác ABDC là hình bình hành.',f:'Tứ giác ABDC là hình thang cân nhưng không là hình bình hành.',why:'Hai đường chéo AD, BC cắt nhau tại trung điểm M.'},
    {t:'Tứ giác ABDC là hình chữ nhật.',f:'Tứ giác ABDC là hình thoi.',why:'Hình bình hành có ∠ A = 90°.'},
    {t:`AD = ${a} cm.`,f:`AD = ${a/2} cm.`,why:'Hai đường chéo hình chữ nhật bằng nhau.'},
    {t:`AM = ${a/2} cm.`,f:`AM = ${a} cm.`,why:'AM = AD : 2.'}],chk:()=>true})});
LX('tl',8,13,'tl8l-13-proof','TH',r=>{const ab=r.int(3,8),ac=r.int(3,8);
  return lxTL('Hình chữ nhật',[`Cho tam giác ABC vuông tại A (AB = ${ab} cm, AC = ${ac} cm). Từ điểm M trên cạnh BC kẻ MD ⊥ AB (D ∈ AB), ME ⊥ AC (E ∈ AC). Chứng minh tứ giác ADME là hình chữ nhật.`,'Chứng minh DE = AM.'],
    [['Tứ giác ADME có ∠ A = ∠ D = ∠ E = 90°','nên là hình chữ nhật (tứ giác có ba góc vuông).'],['DE và AM là hai đường chéo của hình chữ nhật ADME,','nên DE = AM.']])});
/* Bài 14: Hình thoi và hình vuông */
LX('nlc',8,14,'m8l-14-sq','NB',r=>mkTxt(r,{stem:'Khẳng định nào sau đây đúng?',correct:r.pick(['Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông','Hình chữ nhật có hai đường chéo vuông góc là hình vuông','Hình thoi có một góc vuông là hình vuông']),wrongs:['Hình thoi có hai cạnh kề bằng nhau là hình vuông','Hình bình hành có hai đường chéo vuông góc là hình vuông','Tứ giác có hai đường chéo vuông góc là hình vuông'],sol:'Dấu hiệu nhận biết hình vuông.',chk:()=>true}));
/* Bài 15: Định lí Thalès trong tam giác */
LX('tln',8,15,'t8l-15-nc','TH',r=>{const k=r.int(2,5),am=r.int(2,6)*k,mb=r.int(1,5)*k,an=r.int(2,6),nc=an*mb/am;if(!Number.isInteger(nc*10))return T.tln['t8l-15-nc'].gen(r);
  return{kind:'tln',stem:`Cho tam giác ABC, M thuộc AB, N thuộc AC sao cho MN // BC. Biết AM = ${am} cm, MB = ${mb} cm, AN = ${an} cm. Tính NC (đơn vị: cm).`,ans:nc,unit:'cm',sol:`Định lí Thalès: AM/MB = AN/NC, nên NC = ${an}·${mb} : ${am} = ${fmt(nc)} (cm).`,chk:()=>true}});
/* Bài 34: Ba trường hợp đồng dạng */
LX('tln',8,34,'t8l-34-sas','TH',r=>{const k=r.int(2,4),ab=r.int(3,8),ac=r.int(3,8),bc=r.int(Math.abs(ab-ac)+1,ab+ac-1);
  return{kind:'tln',stem:`Cho tam giác ABC và tam giác DEF có ∠ A = ∠ D, AB = ${ab} cm, AC = ${ac} cm, DE = ${k*ab} cm, DF = ${k*ac} cm, BC = ${bc} cm. Tính EF (đơn vị: cm).`,ans:k*bc,unit:'cm',sol:`DE/AB = DF/AC = ${k} và ∠ D = ∠ A nên ΔDEF ∽ ΔABC (c.g.c) theo tỉ số ${k}: EF = ${k}·${bc} = ${k*bc} (cm).`,chk:()=>true}});
/* Bài 38: Hình chóp tam giác đều (Sxq = nửa chu vi đáy × trung đoạn; V = ⅓·S đáy·h) */
const CH38=['S.ABC','S.MNP','S.DEF'];
/* Số liệu hình chóp tam giác đều khớp nhau: S đáy = a²√3/4 (làm tròn), trung đoạn d² ≈ h² + a²/12 (sai lệch < 0,15) nên h < d. */
const chop38=(r,a0,a1,h0,h1)=>{for(;;){const a=r.int(a0,a1)*2,h=r.int(h0,h1),dd=Math.sqrt(h*h+a*a/12),d=Math.round(dd);if(Math.abs(d-dd)<0.15&&d>h)return{a,h,d,S:Math.round(a*a*Math.sqrt(3)/4)}}};
LX('nlc',8,38,'m8l-38-elem','NB',r=>{const t=r.int(0,2),Q=[['cạnh','6'],['mặt (kể cả mặt đáy)','4'],['đỉnh','4']][t];
  return mkTxt(r,{stem:`Hình chóp tam giác đều có bao nhiêu ${Q[0]}?`,correct:Q[1],wrongs:['3','5','6','8','9'].filter(x=>x!==Q[1]).slice(0,3),sol:'Hình chóp tam giác đều có 4 đỉnh, 6 cạnh (3 cạnh đáy, 3 cạnh bên), 4 mặt (3 mặt bên và 1 mặt đáy).',chk:()=>true})});
LX('nlc',8,38,'m8l-38-face','NB',r=>{const t=r.chance(.5);
  return mkTxt(r,{stem:t?'Các mặt bên của hình chóp tam giác đều là':'Mặt đáy của hình chóp tam giác đều là',correct:t?'các tam giác cân bằng nhau':'một tam giác đều',wrongs:t?['các tam giác vuông','các tam giác đều có cạnh bằng cạnh đáy','các hình chữ nhật']:['một tam giác cân (không đều)','một tam giác vuông','một hình vuông'],sol:'Hình chóp tam giác đều có đáy là tam giác đều, các mặt bên là các tam giác cân bằng nhau có chung đỉnh.',chk:()=>true})});
LX('nlc',8,38,'m8l-38-foot','NB',r=>mkTxt(r,{stem:'Chân đường cao của hình chóp tam giác đều S.ABC là',correct:'trọng tâm của tam giác ABC',wrongs:['trung điểm của cạnh BC','đỉnh A','trung điểm của đường cao SA'],sol:'Chân đường cao là trọng tâm của tam giác đều ABC (giao điểm ba đường trung tuyến).',chk:()=>true}));
LX('nlc',8,38,'m8l-38-sxq','TH',r=>{const a=r.int(4,20),d=r.int(Math.max(5,Math.ceil(a/3)+1),20),v=3*a*d/2;
  return mkNum(r,{stem:`Hình chóp tam giác đều có cạnh đáy ${a} cm, trung đoạn ${d} cm. Diện tích xung quanh của hình chóp là`,correct:v,cands:[3*a*d,a*d,v/3,a*d/2],f:x=>fmt(x)+' cm²',sol:`S${sub('xq')} = ${fr(1,2)}·(3·${a})·${d} = ${fmt(v)} (cm²).`,chk:()=>true})});
LX('nlc',8,38,'m8l-38-vol','TH',r=>{const S=r.int(4,30)*3,h=r.int(3,15),v=S*h/3;
  return mkNum(r,{stem:`Hình chóp tam giác đều có diện tích đáy ${S} cm² và chiều cao ${h} cm. Thể tích của hình chóp là`,correct:v,cands:[S*h,S*h/2,v+S,3*v/2].filter(Number.isInteger),f:x=>fmt(x)+' cm³',sol:`V = ${fr(1,3)}·${S}·${h} = ${fmt(v)} (cm³).`,chk:()=>true})});
LX('nlc',8,38,'m8l-38-apo','TH',r=>{const a=r.int(4,16),d=r.int(Math.max(5,Math.ceil(a/3)+1),20),S=3*a*d/2;if(!Number.isInteger(S))return T.nlc['m8l-38-apo'].gen(r);
  return mkNum(r,{stem:`Hình chóp tam giác đều có cạnh đáy ${a} cm và diện tích xung quanh ${fmt(S)} cm². Độ dài trung đoạn là`,correct:d,cands:[2*d,d+2,d-2,Math.round(S/a)],f:x=>x+' cm',sol:`Trung đoạn = S${sub('xq')} : (nửa chu vi đáy) = ${fmt(S)} : ${fmt(3*a/2)} = ${d} (cm).`,chk:()=>true})});
LX('tln',8,38,'t8l-38-sxq','TH',r=>{const a=r.int(4,30),d=r.int(Math.max(4,Math.ceil(a/3)+1),25),v=3*a*d/2;
  return{kind:'tln',stem:`Tính diện tích xung quanh của hình chóp tam giác đều có cạnh đáy ${a} cm, trung đoạn ${d} cm (đơn vị: cm²).`,ans:v,unit:'cm²',sol:`S = ${fr(1,2)}·3·${a}·${d} = ${fmt(v)} (cm²).`,chk:()=>true}});
LX('tln',8,38,'t8l-38-vol','TH',r=>{const S=r.int(5,40),h=r.int(2,10)*3,v=S*h/3;
  return{kind:'tln',stem:`Một hình chóp tam giác đều có diện tích đáy ${S} cm² và chiều cao ${h} cm. Tính thể tích của hình chóp (đơn vị: cm³).`,ans:v,unit:'cm³',sol:`V = ${fr(1,3)}·${S}·${h} = ${v} (cm³).`,chk:()=>true}});
LX('tln',8,38,'t8l-38-h','TH',r=>{const S=r.int(5,40),h=r.int(2,15),v=S*h;
  return{kind:'tln',stem:`Một hình chóp tam giác đều có thể tích ${v} cm³ và diện tích đáy ${S*3} cm². Tính chiều cao của hình chóp (đơn vị: cm).`,ans:h,unit:'cm',sol:`h = 3V : S = 3·${v} : ${S*3} = ${h} (cm).`,chk:()=>true}});
LX('tln',8,38,'t8l-38-stp','TH',r=>{const {a,d,S:Sd}=chop38(r,2,10,2,12),v=3*a*d/2+Sd;
  return{kind:'tln',stem:`Hình chóp tam giác đều có cạnh đáy ${a} cm, trung đoạn ${d} cm và diện tích đáy khoảng ${Sd} cm². Tính tổng diện tích các mặt của hình chóp (đơn vị: cm²).`,ans:v,unit:'cm²',sol:`S${sub('xq')} = ${fmt(3*a*d/2)} cm²; tổng diện tích = ${fmt(3*a*d/2)} + ${Sd} = ${fmt(v)} (cm²).`,chk:()=>true}});
LX('tln',8,38,'t8l-38-paint','VD',r=>{const a=r.int(2,6)*10,d=r.int(3,9)*10,p=r.pick([20,25,30,40]),S=3*a*d/2/100,cost=Math.round(S*p*1000)/1000;if(!Number.isInteger(cost*10))return T.tln['t8l-38-paint'].gen(r);
  return{kind:'tln',stem:`Một chiếc lều trại có dạng hình chóp tam giác đều (không có đáy) với cạnh đáy ${a} dm, trung đoạn ${d} dm. Người ta phủ vải các mặt bên với giá ${p} nghìn đồng/m². Tính số tiền vải (nghìn đồng).`,ans:cost,unit:'nghìn đồng',sol:`S${sub('xq')} = ${fr(1,2)}·3·${a}·${d} = ${3*a*d/2} dm² = ${fmt(S)} m²; tiền: ${fmt(S)}·${p} = ${fmt(cost)} (nghìn đồng).`,chk:()=>true}});
LX('ds',8,38,'ds8l-38-prop','NB',r=>{const P=r.pick(CH38),[S,A,B,C]=[P[0],P[2],P[3],P[4]];
  return mkDS(r,{stem:`Cho hình chóp tam giác đều ${P}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${S}${A} = ${S}${B} = ${S}${C}.`,f:`${S}${A} = ${A}${B}.`,why:'Các cạnh bên bằng nhau (không nhất thiết bằng cạnh đáy).'},
    {t:`Tam giác ${A}${B}${C} là tam giác đều.`,f:`Tam giác ${A}${B}${C} là tam giác vuông cân.`,why:'Đáy là tam giác đều.'},
    {t:'Hình chóp có 3 mặt bên.',f:'Hình chóp có 4 mặt bên.',why:'Ba mặt bên là ba tam giác cân.'},
    {t:`Mặt bên ${S}${A}${B} là tam giác cân tại ${S}.`,f:`Mặt bên ${S}${A}${B} là tam giác cân tại ${A}.`,why:`${S}${A} = ${S}${B}.`}],chk:()=>true})});
LX('ds',8,38,'ds8l-38-calc','TH',r=>{const {a,d,S,h}=chop38(r,2,6,2,9);if(S*h%3)return T.ds['ds8l-38-calc'].gen(r);
  return mkDS(r,{stem:`Hình chóp tam giác đều có cạnh đáy ${a} cm, trung đoạn ${d} cm, chiều cao ${h} cm và diện tích đáy khoảng ${S} cm². Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Nửa chu vi đáy bằng ${3*a/2} cm.`,f:`Nửa chu vi đáy bằng ${3*a} cm.`,why:`Chu vi đáy 3·${a} = ${3*a} cm.`},
    {t:`Diện tích xung quanh bằng ${3*a*d/2} cm².`,f:`Diện tích xung quanh bằng ${3*a*d} cm².`,why:'S xq = nửa chu vi đáy × trung đoạn.'},
    {t:`Thể tích khoảng ${S*h/3} cm³.`,f:`Thể tích khoảng ${S*h} cm³.`,why:`V = ${fr(1,3)}·S·h.`},
    {t:`Tổng diện tích các mặt khoảng ${3*a*d/2+S} cm².`,f:`Tổng diện tích các mặt khoảng ${3*a*d/2+3*S} cm².`,why:'Tổng = S xq + S đáy.'}],chk:()=>true})});
LX('tl',8,38,'tl8l-38-tent','TH',r=>{const {a,d,S,h}=chop38(r,2,8,2,12);
  return lxTL('Hình chóp tam giác đều',[`Một khối gỗ có dạng hình chóp tam giác đều với cạnh đáy ${a} cm, trung đoạn ${d} cm. Tính diện tích xung quanh của khối gỗ.`,`Biết diện tích đáy khoảng ${S} cm² và chiều cao ${h} cm, tính thể tích khối gỗ.`],
    [[`S xq = ${fr(1,2)}·(3·${a})·${d}`,`= ${3*a*d/2} (cm²).`],[`V ≈ ${fr(1,3)}·${S}·${h}`,`≈ ${fmt(Math.round(S*h/3*10)/10)} (cm³).`]])});
LX('tl',8,38,'tl8l-38-box','VD',r=>{const a=r.int(2,5)*10,d=r.int(2,6)*10,n=r.int(20,100),S=3*a*d/2;
  return lxTL('Hình chóp tam giác đều trong thực tế',[`Một hộp quà có dạng hình chóp tam giác đều, cạnh đáy ${a} cm, trung đoạn ${d} cm. Tính diện tích giấy cần để dán kín các mặt bên của một hộp (bỏ qua mép dán).`,`Cần làm ${n} hộp. Tính tổng diện tích giấy cần dùng (đơn vị: m²).`],
    [[`S xq = ${fr(1,2)}·3·${a}·${d}`,`= ${fmt(S)} (cm²).`],[`${n}·${fmt(S)} = ${fmt(n*S)} cm²`,`= ${fmtAns(n*S/10000)} m².`]])});

/* ============================ LỚP 9 ============================ */
/* Bài 5: Bất đẳng thức và tính chất */
LX('nlc',9,5,'m9l-5-mul','TH',r=>{const k=r.pick([-5,-4,-3,-2,2,3,4,5]),c=r.nz(-9,9),neg=k<0;
  return mkTxt(r,{stem:`Cho a < b. Khẳng định nào sau đây đúng?`,correct:`${sg(k)}a ${c<0?MINUS:'+'} ${Math.abs(c)} ${neg?'>':'<'} ${sg(k)}b ${c<0?MINUS:'+'} ${Math.abs(c)}`,wrongs:[`${sg(k)}a ${c<0?MINUS:'+'} ${Math.abs(c)} ${neg?'<':'>'} ${sg(k)}b ${c<0?MINUS:'+'} ${Math.abs(c)}`,`a ${c<0?MINUS:'+'} ${Math.abs(c)} > b ${c<0?MINUS:'+'} ${Math.abs(c)}`,`${sg(k)}a = ${sg(k)}b`],
    sol:`Nhân hai vế với ${sg(k)} ${neg?'(số âm) thì đổi chiều':'(số dương) thì giữ chiều'}, rồi cộng ${sg(c)} vào hai vế.`,chk:()=>true})});
/* Bài 8: Khai căn bậc hai với phép nhân và phép chia */
LX('nlc',9,8,'m9l-8-mul','TH',r=>{const [a,b]=r.pick([[2,8],[3,12],[2,18],[5,20],[3,27],[2,32],[6,24],[3,48],[5,45],[7,28]]),v=Math.sqrt(a*b);
  return mkNum(r,{stem:`Giá trị của ${rt(a)}·${rt(b)} là`,correct:v,cands:[a*b,v*v/2,v+1,v-1,2*v],sol:`${rt(a)}·${rt(b)} = ${rt(a*b)} = ${v}.`,chk:()=>v*v===a*b})});
LX('tl',9,8,'tl9l-8-calc','TH',r=>{const [a,b]=r.pick([[2,50],[3,27],[5,80],[7,63],[2,72]]),[c,d]=r.pick([[50,2],[72,2],[75,3],[98,2],[45,5]]),p=Math.sqrt(a*b),q=Math.sqrt(c/d);
  return lxTL('Khai căn bậc hai với phép nhân, phép chia',[`Tính ${rt(a)}·${rt(b)}.`,`Tính ${fr(rt(c),rt(d))}.`],[[`${rt(a)}·${rt(b)} = ${rt(a*b)}`,`= ${p}.`],[`${fr(rt(c),rt(d))} = ${rt(fr(c,d))} = ${rt(c/d)}`,`= ${q}.`]],()=>p*p===a*b&&q*q*d===c)});
/* Bài 14: Cung và dây */
LX('nlc',9,14,'m9l-14-arc','TH',r=>{const x=r.int(30,170);
  return mkNum(r,{stem:`Cho đường tròn (O) và dây AB sao cho ∠ AOB = ${x}°. Số đo cung lớn AB là`,correct:360-x,cands:[x,180-x,180+x,2*x].filter(v=>v>0&&v!==360-x),f:v=>v+'°',sol:`Số đo cung nhỏ AB bằng góc ở tâm: ${x}°. Cung lớn: 360° ${MINUS} ${x}° = ${360-x}°.`,chk:()=>true})});
/* Bài 25: Phép thử ngẫu nhiên và không gian mẫu (chỉ mô tả, đếm phần tử, chưa tính xác suất) */
LX('nlc',9,25,'m9l-25-coin2','NB',r=>mkTxt(r,{stem:'Gieo một đồng xu hai lần liên tiếp (S: sấp, N: ngửa). Không gian mẫu của phép thử là',correct:'Ω = {SS; SN; NS; NN}',wrongs:['Ω = {S; N}','Ω = {SS; SN; NN}','Ω = {SN; NS}'],sol:'Mỗi lần gieo có 2 kết quả nên có 4 kết quả: SS, SN, NS, NN.',chk:()=>true}));
LX('nlc',9,25,'m9l-25-pair','TH',r=>{const n=r.int(4,8);
  return mkNum(r,{stem:`Chọn ngẫu nhiên 2 bạn từ một nhóm ${n} bạn để trực nhật. Số phần tử của không gian mẫu là`,correct:lxC2(n),cands:[n*(n-1),n,2*n,lxC2(n+1)],sol:`Mỗi kết quả là một cặp 2 bạn (không kể thứ tự): ${n}·${n-1} : 2 = ${lxC2(n)}.`,chk:()=>true})});
LX('nlc',9,25,'m9l-25-coindie','TH',r=>mkNum(r,{stem:'Gieo đồng thời một đồng xu và một con xúc xắc. Số phần tử của không gian mẫu là',correct:12,cands:[8,6,36,2],sol:'Đồng xu 2 kết quả, xúc xắc 6 kết quả: 2·6 = 12.',chk:()=>true}));
LX('nlc',9,25,'m9l-25-what','NB',r=>mkTxt(r,{stem:'Phép thử nào sau đây là phép thử ngẫu nhiên?',correct:r.pick(['Gieo một con xúc xắc và ghi số chấm xuất hiện','Rút ngẫu nhiên một tấm thẻ từ hộp và ghi số trên thẻ','Chọn ngẫu nhiên một bạn trong lớp và ghi tên bạn đó']),wrongs:['Đếm số ngày trong tháng 3','Tính tổng 2 + 3','Đo chiều dài một cạnh của bàn học đã biết trước kết quả'],sol:'Phép thử ngẫu nhiên là phép thử mà ta không biết trước kết quả, dù đã biết tập hợp các kết quả có thể.',chk:()=>true}));
LX('nlc',9,25,'m9l-25-spin','TH',r=>{const k=r.int(3,8);
  return mkNum(r,{stem:`Một tấm bìa tròn chia thành ${k} hình quạt bằng nhau, đánh số 1 đến ${k}. Quay mũi tên hai lần liên tiếp và ghi lại số mà mũi tên chỉ vào mỗi lần. Số phần tử của không gian mẫu là`,correct:k*k,cands:[2*k,k,lxC2(k),k*(k-1)],sol:`Mỗi lần quay có ${k} kết quả: ${k}·${k} = ${k*k}.`,chk:()=>true})});
LX('tln',9,25,'t9l-25-dice2','NB',r=>{const t=r.chance(.5);
  return{kind:'tln',stem:t?'Gieo một con xúc xắc hai lần liên tiếp. Không gian mẫu có bao nhiêu phần tử?':'Gieo một đồng xu ba lần liên tiếp. Không gian mẫu có bao nhiêu phần tử?',ans:t?36:8,unit:'',sol:t?'6·6 = 36.':'2·2·2 = 8.',chk:()=>true}});
LX('tln',9,25,'t9l-25-noret','TH',r=>{const n=r.int(4,9);
  return{kind:'tln',stem:`Một hộp có ${n} tấm thẻ đánh số từ 1 đến ${n}. Rút lần lượt hai tấm thẻ (không trả lại) và ghi số theo thứ tự rút. Không gian mẫu có bao nhiêu phần tử?`,ans:n*(n-1),unit:'',sol:`Lần đầu ${n} cách, lần sau ${n-1} cách: ${n}·${n-1} = ${n*(n-1)}.`,chk:()=>true}});
LX('tln',9,25,'t9l-25-ret','TH',r=>{const n=r.int(3,9);
  return{kind:'tln',stem:`Một hộp có ${n} quả bóng đánh số từ 1 đến ${n}. Lấy ngẫu nhiên một quả, ghi số rồi trả lại hộp, sau đó lấy tiếp một quả và ghi số. Không gian mẫu có bao nhiêu phần tử?`,ans:n*n,unit:'',sol:`Mỗi lần có ${n} kết quả: ${n}·${n} = ${n*n}.`,chk:()=>true}});
LX('tln',9,25,'t9l-25-pair','TH',r=>{const n=r.int(4,7);
  return{kind:'tln',stem:`Lớp có ${n} bạn đăng kí tham gia câu lạc bộ cờ vua. Cô giáo chọn ngẫu nhiên 2 bạn đi thi đấu. Không gian mẫu có bao nhiêu phần tử?`,ans:lxC2(n),unit:'',sol:`Số cặp 2 bạn: ${n}·${n-1} : 2 = ${lxC2(n)}.`,chk:()=>true}});
LX('tln',9,25,'t9l-25-two','TH',r=>{const a=r.int(2,5),b=r.int(2,6);
  return{kind:'tln',stem:`Túi thứ nhất có ${a} tấm thẻ đánh số 1 đến ${a}, túi thứ hai có ${b} tấm thẻ đánh số 1 đến ${b}. Lấy ngẫu nhiên từ mỗi túi một tấm thẻ. Không gian mẫu có bao nhiêu phần tử?`,ans:a*b,unit:'',sol:`Mỗi kết quả là cặp (i; j): ${a}·${b} = ${a*b}.`,chk:()=>true}});
LX('tln',9,25,'t9l-25-row','TH',r=>{const t=r.chance(.5);
  return{kind:'tln',stem:t?'Xếp ngẫu nhiên ba bạn An, Bình, Chi thành một hàng ngang. Không gian mẫu có bao nhiêu phần tử?':'Xếp ngẫu nhiên ba bạn Mai, Việt, Lan ngồi trên một chiếc ghế dài. Không gian mẫu có bao nhiêu phần tử?',ans:6,unit:'',sol:t?'Liệt kê: ABC, ACB, BAC, BCA, CAB, CBA (A: An, B: Bình, C: Chi), có 6 phần tử.':'Liệt kê: MVL, MLV, VML, VLM, LMV, LVM, có 6 phần tử.',chk:()=>true}});
LX('ds',9,25,'ds9l-25-omega','NB',r=>mkDS(r,{stem:'Gieo một đồng xu (S: sấp, N: ngửa) và một con xúc xắc. Xét tính đúng sai của các khẳng định sau:',items:[
  {t:'Đây là một phép thử ngẫu nhiên.',f:'Đây không phải là phép thử ngẫu nhiên.',why:'Không biết trước kết quả.'},
  {t:'Không gian mẫu có 12 phần tử.',f:'Không gian mẫu có 8 phần tử.',why:'2·6 = 12.'},
  {t:'(S; 6) là một phần tử của không gian mẫu.',f:'(6; 6) là một phần tử của không gian mẫu.',why:'Mỗi kết quả gồm mặt đồng xu và số chấm.'},
  {t:'Có 6 kết quả mà đồng xu ra mặt N.',f:'Có 2 kết quả mà đồng xu ra mặt N.',why:'(N; 1), …, (N; 6).'}],chk:()=>true}));
LX('ds',9,25,'ds9l-25-ball','TH',r=>{const x=r.int(2,4),d=r.int(1,3),n=x+d;
  return mkDS(r,{stem:`Một hộp có ${x} viên bi xanh (X1${x>1?', …, X'+x:''}) và ${d} viên bi đỏ (Đ1${d>1?', …, Đ'+d:''}). Lấy ngẫu nhiên đồng thời hai viên bi. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Không gian mẫu có ${lxC2(n)} phần tử.`,f:`Không gian mẫu có ${n*(n-1)} phần tử.`,why:`Mỗi kết quả là một cặp không kể thứ tự: ${lxC2(n)}.`},
    {t:`Có ${x*d} kết quả gồm một bi xanh và một bi đỏ.`,f:`Có ${x+d} kết quả gồm một bi xanh và một bi đỏ.`,why:`${x}·${d} = ${x*d}.`},
    {t:`Có ${lxC2(x)} kết quả gồm hai bi xanh.`,f:`Có ${lxC2(x)+1} kết quả gồm hai bi xanh.`,why:`Số cặp bi xanh: ${lxC2(x)}.`},
    {t:'{X1; X1} không phải là một kết quả của phép thử.',f:'{X1; X1} là một kết quả của phép thử.',why:'Hai viên bi lấy ra là khác nhau.'}],chk:()=>true})});
LX('tl',9,25,'tl9l-25-desc','TH',r=>{const names=r.shuffle(['An','Bình','Chi','Dũng','Hà','Minh']).slice(0,4);
  return lxTL('Phép thử ngẫu nhiên và không gian mẫu',[`Chọn ngẫu nhiên 2 bạn từ 4 bạn ${names.join(', ')}. Mô tả không gian mẫu và cho biết số phần tử của nó.`,'Gieo một con xúc xắc rồi gieo một đồng xu. Không gian mẫu có bao nhiêu phần tử? Viết ba phần tử của không gian mẫu.'],
    [[`Ω = {${names[0]}–${names[1]}; ${names[0]}–${names[2]}; ${names[0]}–${names[3]}; ${names[1]}–${names[2]}; ${names[1]}–${names[3]}; ${names[2]}–${names[3]}}.`,'Ω có 6 phần tử.'],['Số phần tử: 6·2 = 12.','Ví dụ: (1; S), (1; N), (2; S).']])});
LX('tl',9,25,'tl9l-25-table','TH',r=>{const a=r.int(2,3),b=r.int(2,4);
  return lxTL('Không gian mẫu',[`Hộp thứ nhất có ${a} tấm thẻ đánh số 1 đến ${a}; hộp thứ hai có ${b} tấm thẻ đánh số 1 đến ${b}. Rút ngẫu nhiên từ mỗi hộp một tấm thẻ. Liệt kê các phần tử của không gian mẫu.`,'Không gian mẫu có bao nhiêu phần tử? Có bao nhiêu phần tử mà hai số trên thẻ bằng nhau?'],
    [[`Mỗi kết quả là cặp (i; j) với i là số thẻ hộp thứ nhất, j là số thẻ hộp thứ hai.`,`Ω = {${Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>`(${i+1}; ${j+1})`).join('; ')).join('; ')}}.`],[`Ω có ${a}·${b} = ${a*b} phần tử.`,`Có ${Math.min(a,b)} phần tử có hai số bằng nhau.`]])});
/* Bài 31: Hình trụ và hình nón */
LX('tln',9,31,'t9l-31-cone','TH',r=>{const R=r.int(2,9),h=r.int(3,15),v=Math.round(Math.PI*R*R*h/3*10)/10;
  return{kind:'tln',stem:`Tính thể tích của hình nón có bán kính đáy ${R} cm và chiều cao ${h} cm (đơn vị: cm³, làm tròn đến hàng phần mười).`,ans:v,unit:'cm³',sol:`V = ${fr(1,3)}π·${R}${sup(2)}·${h} = ${soThuong(R*R*h,3)}π ≈ ${fmt(v)} (cm³).`,chk:()=>true}});
LX('nlc',9,31,'m9l-31-cyl','TH',r=>{const R=r.int(3,9),h=r.int(3,15);
  return mkTxt(r,{stem:`Diện tích xung quanh của hình trụ có bán kính đáy ${R} cm và chiều cao ${h} cm là`,correct:`${2*R*h}π cm²`,wrongs:[`${R*h}π cm²`,`${R*R*h}π cm²`,`${2*R*h} cm²`],sol:`S xq = 2πRh = 2π·${R}·${h} = ${2*R*h}π (cm²).`,chk:()=>true})});

/* ============================ LỚP 10 ============================ */
LX('tln',10,13,'t10l-13-mode','NB',r=>{for(;;){const vals=r.shuffle([5,6,7,8,9,10]).slice(0,4),m=vals[0],data=r.shuffle([m,m,m,vals[1],vals[1],vals[2],vals[3]]);
  return{kind:'tln',stem:`Điểm kiểm tra của một nhóm học sinh: ${data.join('; ')}. Tìm mốt của mẫu số liệu.`,ans:m,unit:'',sol:`Giá trị ${m} xuất hiện nhiều nhất (3 lần) nên mốt là ${m}.`,chk:()=>true}}});

/* ============================ LỚP 12 ============================ */
LX('nlc',12,9,'m12l-9-range','NB',r=>{const a=r.int(2,8)*5,w=r.pick([5,10]),k=r.int(4,6),f=Array.from({length:k},()=>r.int(2,15));
  const gr=f.map((x,i)=>`[${a+i*w}; ${a+(i+1)*w})`);const R=k*w;
  return mkNum(r,{stem:`Thời gian (phút) luyện tập của một nhóm học sinh được ghép nhóm như sau: ${gr.map((g,i)=>`${g}: ${f[i]}`).join('; ')}. Khoảng biến thiên của mẫu số liệu ghép nhóm là`,correct:R,cands:[R-w,a+R,w,Math.max(...f)-Math.min(...f)],sol:`R = ${a+R} ${MINUS} ${a} = ${R}.`,chk:()=>true})});
LX('tln',12,9,'t12l-9-iqr','VD',r=>{/* chọn số liệu để Q1, Q3 rơi vào nhóm 2 và 4 với n = 20 */const f=[2,4,6,5,3],a=r.pick([10,20,30]),w=r.pick([5,10]);
  const n=20,Q1=a+w+(n/4-2)/4*w,Q3=a+3*w+(3*n/4-12)/5*w,v=Math.round((Q3-Q1)*100)/100;
  return{kind:'tln',stem:`Cân nặng (kg) của 20 bao hàng được ghép nhóm: [${a}; ${a+w}): 2; [${a+w}; ${a+2*w}): 4; [${a+2*w}; ${a+3*w}): 6; [${a+3*w}; ${a+4*w}): 5; [${a+4*w}; ${a+5*w}): 3. Tính khoảng tứ phân vị của mẫu số liệu (làm tròn đến hàng phần trăm).`,ans:v,unit:'kg',
    sol:`Q1 thuộc nhóm [${a+w}; ${a+2*w}): Q1 = ${a+w} + ${fr('5 − 2',4)}·${w} = ${fmt(Q1)}. Q3 thuộc nhóm [${a+3*w}; ${a+4*w}): Q3 = ${a+3*w} + ${fr('15 − 12',5)}·${w} = ${fmt(Q3)}. Δ = ${fmt(v)}.`,chk:()=>true}});

/* ============================ LỚP 11 ============================ */
const lxX=I('x'),lxY=I('y');
const lxLn=(k,m)=>`${lxY} = ${k===0?sg(m):coef(k)+lxX+(m?' '+PL(m):'')}`;
const lxQ=(p,q)=>{if(q<0){p=-p;q=-q}const g=gcd(Math.abs(p),q);p/=g;q/=g;return q===1?sg(p):`${p<0?MINUS:''}${fr(Math.abs(p),q)}`};
const lxK=k=>k===1?'':k===-1?MINUS:sg(k),lxD=v=>String(v).replace('.',',').replace('-',MINUS);
const lxDev=x=>x<0?`(${sg(x)})`:String(x);
/* Bài 10: Đường thẳng và mặt phẳng trong không gian */
LX('tln',11,10,'t11l-10-pyr','NB',r=>{const n=r.int(3,10),ask=r.int(0,1);
  return{kind:'tln',stem:`Một hình chóp có đáy là đa giác ${n} cạnh. Hình chóp đó có bao nhiêu ${ask?'cạnh':'mặt'}?`,ans:ask?2*n:n+1,unit:'',
    sol:ask?`Hình chóp có ${n} cạnh đáy và ${n} cạnh bên nên có ${2*n} cạnh.`:`Hình chóp có ${n} mặt bên và 1 mặt đáy nên có ${n+1} mặt.`,chk:()=>true}});
LX('nlc',11,10,'m11l-10-planes','TH',r=>{const n=r.int(4,7),v=n*(n-1)*(n-2)/6;
  return mkNum(r,{stem:`Trong không gian cho ${n} điểm, trong đó không có bốn điểm nào cùng nằm trên một mặt phẳng. Có bao nhiêu mặt phẳng đi qua đúng ba trong ${n} điểm đó?`,correct:v,cands:[n*(n-1)*(n-2),lxC2(n),n,v+n],
    sol:`Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng, và không có bốn điểm nào đồng phẳng nên mỗi bộ ba điểm cho một mặt phẳng khác nhau. Số mặt phẳng là số bộ ba điểm: ${n}·${n-1}·${n-2} : 6 = ${v}.`,chk:()=>true})});
/* Bài 11: Hai đường thẳng song song */
LX('nlc',11,11,'m11l-11-pyr','NB',r=>{const [l,par,sk]=r.pick([['AB',['CD','MN','PQ'],['SC','BC','AD','NP','MQ','AC']],['BC',['AD','NP','MQ'],['SA','AB','CD','MN','PQ','BD']],['MN',['AB','CD','PQ'],['SC','BC','NP','MQ','SD','AD']],['NP',['BC','AD','MQ'],['SA','AB','MN','PQ','CD','SB']]]);
  return mkTxt(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình bình hành. Gọi ${I('M')}, ${I('N')}, ${I('P')}, ${I('Q')} lần lượt là trung điểm của ${I('SA')}, ${I('SB')}, ${I('SC')}, ${I('SD')}. Đường thẳng nào sau đây song song với đường thẳng ${I(l)}?`,correct:I(r.pick(par)),wrongs:lxPick(r,sk,3).map(I),
    sol:`MN, NP, PQ, QM là đường trung bình của các tam giác SAB, SBC, SCD, SDA nên MN ∥ AB, NP ∥ BC, PQ ∥ CD, QM ∥ DA; lại có AB ∥ CD, BC ∥ AD. Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau, nên ${I(l)} song song với ${par.map(I).join(', ')}. Các đường thẳng còn lại cắt hoặc chéo với ${I(l)}.`,chk:()=>true})});
LX('tln',11,11,'t11l-11-cent','TH',r=>{const k=r.int(2,9),cd=3*k;
  return{kind:'tln',stem:`Cho tứ diện ${I('ABCD')} có ${I('CD')} = ${cd} cm. Gọi ${I('G')}${sub(1)}, ${I('G')}${sub(2)} lần lượt là trọng tâm của các tam giác ${I('ABC')} và ${I('ABD')}. Tính độ dài đoạn thẳng ${I('G')}${sub(1)}${I('G')}${sub(2)} (đơn vị: cm).`,ans:k,unit:'cm',
    sol:`Gọi M là trung điểm AB. Khi đó G1 ∈ MC, G2 ∈ MD và MG1/MC = MG2/MD = 1/3. Trong tam giác MCD, theo định lí Thalès đảo, G1G2 ∥ CD và G1G2 = CD/3 = ${cd} : 3 = ${k} (cm).`,chk:()=>true}});
/* Bài 22: Hai đường thẳng vuông góc */
LX('nlc',11,22,'m11l-22-def','NB',r=>mkTxt(r,{stem:`Cho hai đường thẳng ${I('a')}, ${I('b')} chéo nhau. Góc giữa hai đường thẳng ${I('a')} và ${I('b')} bằng`,correct:`góc giữa ${I('a')} và ${I('b′')}, với ${I('b′')} là đường thẳng cắt ${I('a')} và song song với ${I('b')}`,
  wrongs:[`góc giữa ${I('a')} và ${I('b′')}, với ${I('b′')} là đường thẳng cắt ${I('a')} và vuông góc với ${I('b')}`,`90°`,`góc giữa ${I('a')} và một đường thẳng bất kì cắt cả ${I('a')} và ${I('b')}`],
  sol:'Góc giữa hai đường thẳng a, b là góc giữa hai đường thẳng a′, b′ cùng đi qua một điểm và lần lượt song song (hoặc trùng) với a, b.',chk:()=>true}));
LX('nlc',11,22,'m11l-22-pyr','TH',r=>{const [p,q,par,v]=r.pick([['SA','BC','AD',60],['SB','AD','BC',60],['SC','AB','CD',60],['SD','BC','AD',60],['SA','CD','AB',60],['SB','CD','AB',60]]);
  return mkNum(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông và tất cả các cạnh đều bằng nhau. Góc giữa hai đường thẳng ${I(p)} và ${I(q)} bằng`,correct:v,cands:[30,45,90,120],f:x=>x+'°',
    sol:`Vì ${I(q)} ∥ ${I(par)} nên góc giữa ${I(p)} và ${I(q)} bằng góc giữa ${I(p)} và ${I(par)}. Hai đường thẳng này cùng đi qua một đỉnh của một mặt bên là tam giác đều nên góc bằng 60°.`,chk:()=>true})});
LX('nlc',11,22,'m11l-22-prism','TH',r=>{const [p,q,par]=r.pick([['AB','B′C′','BC'],['AC','A′B′','AB'],['BC','A′C′','AC'],['A′B′','BC','B′C′'],['AB','A′C′','AC']]);
  return mkNum(r,{stem:`Cho hình lăng trụ ${I('ABC.A′B′C′')} có đáy là tam giác đều. Góc giữa hai đường thẳng ${I(p)} và ${I(q)} bằng`,correct:60,cands:[30,45,90,120],f:x=>x+'°',
    sol:`Hai đáy song song nên ${I(q)} ∥ ${I(par)}. Do đó góc giữa ${I(p)} và ${I(q)} bằng góc giữa ${I(p)} và ${I(par)}, là một góc của tam giác đều, bằng 60°.`,chk:()=>true})});
LX('tln',11,22,'t11l-22-box','VD',r=>{let a,b;do{a=r.int(2,12);b=r.int(2,12)}while(a===b);const v=Math.round(Math.atan(a/b)*180/Math.PI);
  return{kind:'tln',stem:`Cho hình hộp chữ nhật ${I('ABCD.A′B′C′D′')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}. Tính số đo góc giữa hai đường thẳng ${I('AC')} và ${I('A′D′')} (đơn vị: độ, làm tròn đến hàng đơn vị).`,ans:v,unit:'°',
    sol:`A′D′ ∥ AD nên góc giữa AC và A′D′ bằng góc CAD. Tam giác ACD vuông tại D: tan CAD = CD/AD = ${a}/${b}, suy ra góc CAD ≈ ${v}°.`,chk:()=>v>0&&v<90}});
LX('ds',11,22,'ds11l-22-cube','TH',r=>mkDS(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')}. Xét tính đúng sai của các khẳng định sau:`,items:[
  {t:`${I('AB')} ⊥ ${I('B′C′')}.`,f:`${I('AB')} ⊥ ${I('C′D′')}.`,why:'B′C′ ∥ BC ⊥ AB nên AB ⊥ B′C′; còn C′D′ ∥ AB nên góc giữa AB và C′D′ bằng 0°.'},
  {t:`Góc giữa hai đường thẳng ${I('AC')} và ${I('B′D′')} bằng 90°.`,f:`Góc giữa hai đường thẳng ${I('AC')} và ${I('B′D′')} bằng 45°.`,why:'B′D′ ∥ BD và AC ⊥ BD (hai đường chéo hình vuông) nên góc bằng 90°.'},
  {t:`Góc giữa hai đường thẳng ${I('AD′')} và ${I('BC')} bằng 45°.`,f:`Góc giữa hai đường thẳng ${I('AD′')} và ${I('BC')} bằng 90°.`,why:'BC ∥ AD nên góc cần tìm bằng góc D′AD = 45° (AD′ là đường chéo hình vuông ADD′A′).'},
  {t:`Góc giữa hai đường thẳng ${I('AB′')} và ${I('BC′')} bằng 60°.`,f:`Góc giữa hai đường thẳng ${I('AB′')} và ${I('BC′')} bằng 90°.`,why:'AB′ ∥ DC′ nên góc cần tìm bằng góc giữa DC′ và BC′. Tam giác BDC′ có ba cạnh là đường chéo của ba hình vuông bằng nhau nên là tam giác đều; góc bằng 60°.'}],chk:()=>true}));
/* Bài 23: Đường thẳng vuông góc với mặt phẳng (m11l-24-proj gắn Bài 24: hình chiếu vuông góc) */
LX('nlc',11,23,'m11l-23-cond','NB',r=>mkTxt(r,{stem:`Đường thẳng ${I('d')} vuông góc với mặt phẳng ${PL7('P')} nếu`,correct:`${I('d')} vuông góc với hai đường thẳng cắt nhau cùng nằm trong ${PL7('P')}`,
  wrongs:[`${I('d')} vuông góc với một đường thẳng nằm trong ${PL7('P')}`,`${I('d')} vuông góc với hai đường thẳng song song cùng nằm trong ${PL7('P')}`,`${I('d')} cắt ${PL7('P')}`],
  sol:'Điều kiện: một đường thẳng vuông góc với hai đường thẳng cắt nhau cùng thuộc một mặt phẳng thì vuông góc với mặt phẳng đó.',chk:()=>true}));
LX('nlc',11,23,'m11l-23-sqpl','TH',r=>{const [l,pl,why]=r.pick([['BC','SAB','BC ⊥ AB và BC ⊥ SA'],['AD','SAB','AD ⊥ AB và AD ⊥ SA'],['CD','SAD','CD ⊥ AD và CD ⊥ SA'],['AB','SAD','AB ⊥ AD và AB ⊥ SA'],['BD','SAC','BD ⊥ AC và BD ⊥ SA']]);
  const all=['SAB','SAD','SAC','SBC','SCD','SBD'];
  return mkTxt(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông, ${I('SA')} ⊥ ${PL7('ABCD')}. Đường thẳng ${I(l)} vuông góc với mặt phẳng nào sau đây?`,correct:PL7(pl),wrongs:lxPick(r,all.filter(x=>x!==pl),3).map(PL7),
    sol:`${why} (vì SA ⊥ (ABCD)); hai đường thẳng đó cắt nhau trong ${PL7(pl)} nên ${I(l)} ⊥ ${PL7(pl)}.`,chk:()=>true})});
LX('nlc',11,23,'m11l-23-oabc','NB',r=>{const [l,pl]=r.pick([['OA','OBC'],['OB','OAC'],['OC','OAB']]);
  return mkTxt(r,{stem:`Cho tứ diện ${I('OABC')} có ${I('OA')}, ${I('OB')}, ${I('OC')} đôi một vuông góc. Đường thẳng ${I(l)} vuông góc với mặt phẳng nào sau đây?`,correct:PL7(pl),wrongs:['OAB','OBC','OAC','ABC'].filter(x=>x!==pl).map(PL7),
    sol:`${I(l)} vuông góc với hai đường thẳng cắt nhau ${pl.slice(0,2)}, O${pl[2]} nằm trong ${PL7(pl)} nên ${I(l)} ⊥ ${PL7(pl)}.`,chk:()=>true})});
LX('nlc',11,24,'m11l-24-proj','NB',r=>{const [obj,img,kind]=r.pick([['điểm S','điểm A',0],['đường thẳng SB','đường thẳng AB',1],['đường thẳng SC','đường thẳng AC',1],['tam giác SBC','tam giác ABC',2]]);
  const W=kind===0?['điểm B','điểm C','trung điểm của BC']:kind===1?['đường thẳng BC','đường thẳng SA',obj.includes('SB')?'đường thẳng AC':'đường thẳng AB']:['tam giác SAB','tam giác SAC','đoạn thẳng BC'];
  return mkTxt(r,{stem:`Cho hình chóp ${I('S.ABC')} có ${I('SA')} ⊥ ${PL7('ABC')}. Hình chiếu vuông góc của ${obj} trên mặt phẳng ${PL7('ABC')} là`,correct:img,wrongs:[...new Set(W)].filter(x=>x!==img).slice(0,3),
    sol:`Vì SA ⊥ (ABC) nên hình chiếu vuông góc của S trên (ABC) là A; các điểm A, B, C thuộc (ABC) có hình chiếu là chính nó. Do đó hình chiếu của ${obj} là ${img}.`,chk:()=>true})});
LX('nlc',11,23,'m11l-23-mid','NB',r=>mkTxt(r,{stem:`Trong không gian, tập hợp các điểm ${I('M')} cách đều hai điểm phân biệt ${I('A')}, ${I('B')} là`,correct:`mặt phẳng trung trực của đoạn thẳng ${I('AB')}`,wrongs:[`đường trung trực của đoạn thẳng ${I('AB')}`,`trung điểm của đoạn thẳng ${I('AB')}`,`mặt phẳng vuông góc với ${I('AB')} tại ${I('A')}`],
  sol:'Tập hợp các điểm cách đều A, B là mặt phẳng đi qua trung điểm của AB và vuông góc với AB, tức là mặt phẳng trung trực của AB.',chk:()=>true}));
LX('nlc',11,23,'m11l-23-rel','TH',r=>{const S=[[`Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song với nhau.`,`Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau.`],
  [`Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau.`,`Hai mặt phẳng phân biệt cùng song song với một đường thẳng thì song song với nhau.`],
  [`Nếu ${I('a')} ∥ ${I('b')} và ${PL7('P')} ⊥ ${I('a')} thì ${PL7('P')} ⊥ ${I('b')}.`,`Nếu ${I('a')} ⊥ ${I('b')} và ${PL7('P')} ⊥ ${I('a')} thì ${PL7('P')} ⊥ ${I('b')}.`],
  [`Nếu ${I('a')} ∥ ${PL7('P')} và ${I('b')} ⊥ ${PL7('P')} thì ${I('b')} ⊥ ${I('a')}.`,`Nếu ${I('a')} ∥ ${PL7('P')} và ${I('b')} ∥ ${PL7('P')} thì ${I('b')} ∥ ${I('a')}.`]];
  const k=r.int(0,3);
  return mkTxt(r,{stem:'Khẳng định nào sau đây đúng?',correct:S[k][0],wrongs:S.filter((_,i)=>i!==k).map(s=>s[1]),sol:`Theo tính chất liên hệ giữa quan hệ song song và quan hệ vuông góc: ${S[k][0]} Các khẳng định còn lại sai (các đường thẳng, mặt phẳng có thể cắt nhau hoặc chéo nhau).`,chk:()=>true})});
LX('nlc',11,23,'m11l-23-three','TH',r=>{const rh=r.chance(.5);
  return mkTxt(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là ${rh?'hình thoi':'hình vuông'} tâm ${I('O')}, ${I('SA')} ⊥ ${PL7('ABCD')}. Khẳng định nào sau đây đúng?`,correct:`${I('SO')} ⊥ ${I('BD')}`,wrongs:[`${I('SO')} ⊥ ${I('AC')}`,`${I('SB')} ⊥ ${I('AC')}`,`${I('SC')} ⊥ ${I('AB')}`],
    sol:`BD ⊥ AC (hai đường chéo ${rh?'hình thoi':'hình vuông'} vuông góc) và BD ⊥ SA (vì SA ⊥ (ABCD)) nên BD ⊥ (SAC). SO ⊂ (SAC) nên SO ⊥ BD.`,chk:()=>true})});
LX('tln',11,23,'t11l-23-oabc','TH',r=>{const a=r.int(1,6),b=r.int(1,6),c=r.int(1,6),v=Math.sqrt(a*a+b*b)+Math.sqrt(b*b+c*c)+Math.sqrt(a*a+c*c),[ans,lt,ss]=lam4(v,2,1);
  return{kind:'tln',stem:`Cho tứ diện ${I('OABC')} có ${I('OA')}, ${I('OB')}, ${I('OC')} đôi một vuông góc và ${I('OA')} = ${a}, ${I('OB')} = ${b}, ${I('OC')} = ${c}. Tính chu vi tam giác ${I('ABC')} (làm tròn kết quả đến ${lt}).`,ans,unit:'',
    sol:`Các tam giác OAB, OBC, OCA vuông tại O nên AB = √${a*a+b*b}, BC = √${b*b+c*c}, CA = √${a*a+c*c}. Chu vi ≈ ${fmt(ans)}.`,chk:()=>Math.abs(ans-v)<ss}});
LX('ds',11,23,'ds11l-23-sq','TH',r=>{const a=r.int(1,6),h=r.int(1,6),sc=a*a*2+h*h;
  return mkDS(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông cạnh ${a}, ${I('SA')} ⊥ ${PL7('ABCD')} và ${I('SA')} = ${h}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('BC')} ⊥ ${PL7('SAB')}.`,f:`${I('CD')} ⊥ ${PL7('SAB')}.`,why:'BC ⊥ AB, BC ⊥ SA nên BC ⊥ (SAB). CD ∥ AB nên CD ∥ (SAB), không vuông góc với (SAB).'},
    {t:`${I('BD')} ⊥ ${I('SC')}.`,f:`${I('BD')} ⊥ ${I('SB')}.`,why:'BD ⊥ AC, BD ⊥ SA nên BD ⊥ (SAC), suy ra BD ⊥ SC. Nếu BD ⊥ SB thì BD ⊥ (SAB), kéo theo BD ⊥ AB, vô lí.'},
    {t:`Tam giác ${I('SBC')} vuông tại ${I('B')}.`,f:`Tam giác ${I('SBC')} vuông tại ${I('C')}.`,why:'BC ⊥ (SAB) nên BC ⊥ SB: tam giác SBC vuông tại B.'},
    {t:`${I('SC')} = √${sc}.`,f:`${I('SC')} = √${a*a+h*h}.`,why:`AC = ${a}√2, tam giác SAC vuông tại A nên SC² = ${h*h} + ${2*a*a} = ${sc}.`}],chk:()=>true})});
LX('tl',11,23,'tl11l-23-sq','VD',r=>{const b=r.pick(['hình vuông','hình chữ nhật']);
  return lxTL('Đường thẳng vuông góc với mặt phẳng',[`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là ${b}, ${I('SA')} ⊥ ${PL7('ABCD')}. Chứng minh ${I('CD')} ⊥ ${PL7('SAD')}.`,`Gọi ${I('K')} là hình chiếu vuông góc của ${I('A')} trên ${I('SD')}. Chứng minh ${I('AK')} ⊥ ${I('SC')}.`],
    [[`CD ⊥ AD (${b}) và CD ⊥ SA (vì SA ⊥ (ABCD)).`,`AD, SA cắt nhau trong (SAD) nên CD ⊥ (SAD).`],[`AK ⊂ (SAD) nên CD ⊥ AK; lại có AK ⊥ SD, mà CD, SD cắt nhau trong (SCD) nên AK ⊥ (SCD).`,`SC ⊂ (SCD) nên AK ⊥ SC.`]])});
/* Bài 26: Khoảng cách */
LX('tln',11,26,'t11l-26-par','TH',r=>{const a=r.int(2,9),b=r.int(2,9),c=r.int(2,9),v=Math.round(Math.sqrt(b*b+c*c)*100)/100;
  return{kind:'tln',stem:`Cho hình hộp chữ nhật ${I('ABCD.A′B′C′D′')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}, ${I('AA′')} = ${c}. Tính khoảng cách giữa hai đường thẳng song song ${I('AB')} và ${I('C′D′')} (làm tròn kết quả đến hàng phần trăm).`,ans:v,unit:'',
    sol:`C′D′ ⊥ (BCC′B′) nên BC′ ⊥ C′D′; lại có BC′ ⊥ AB. Khoảng cách giữa AB và C′D′ là BC′ = √(${b}² + ${c}²) = √${b*b+c*c} ≈ ${fmt(v)}.`,chk:()=>true}});
LX('nlc',11,26,'m11l-26-cube','NB',r=>{const a=r.int(2,9),[q,ans,why]=r.pick([[`hai mặt phẳng ${PL7('ABB′A′')} và ${PL7('DCC′D′')}`,a,'AD vuông góc với cả hai mặt phẳng song song đó'],[`hai mặt phẳng ${PL7('ABCD')} và ${PL7('A′B′C′D′')}`,a,'AA′ vuông góc với cả hai mặt phẳng song song đó'],[`đường thẳng ${I('A′B′')} và mặt phẳng ${PL7('ABCD')}`,a,'A′B′ ∥ (ABCD) và A′A ⊥ (ABCD)'],[`đường thẳng ${I('BB′')} và mặt phẳng ${PL7('ACC′A′')}`,0,'']]);
  const v=ans||a;const isD=ans===0;
  if(isD)return mkTxt(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')} có cạnh bằng ${a}. Khoảng cách giữa đường thẳng ${I('BB′')} và mặt phẳng ${PL7('ACC′A′')} bằng`,correct:`${fr(a+'√2',2)}`,wrongs:[`${a}√2`,`${a}`,a%2?fr(a,2):String(a/2)],sol:`BB′ ∥ (ACC′A′); gọi O là tâm hình vuông ABCD thì BO ⊥ (ACC′A′) nên khoảng cách bằng BO = ${fr(a+'√2',2)}.`,chk:()=>true});
  return mkTxt(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')} có cạnh bằng ${a}. Khoảng cách giữa ${q} bằng`,correct:String(v),wrongs:[`${a}√2`,`${a}√3`,a%2?fr(a,2):String(a/2)],sol:`${why} nên khoảng cách bằng cạnh hình lập phương: ${a}.`,chk:()=>true})});
/* Bài 28: Biến cố hợp, biến cố giao, biến cố độc lập */
LX('tln',11,28,'t11l-28-num','TH',r=>{const [p,q]=r.pick([[3,5],[4,6],[2,5],[3,4],[4,5],[2,7]]),N=r.int(20,60);let c=0;for(let i=1;i<=N;i++)if(i%p===0||i%q===0)c++;
  const L=p*q/gcd(p,q);
  return{kind:'tln',stem:`Chọn ngẫu nhiên một số nguyên dương không vượt quá ${N}. Gọi ${I('A')}: “số được chọn chia hết cho ${p}”, ${I('B')}: “số được chọn chia hết cho ${q}”. Biến cố ${I('A')} ∪ ${I('B')} có bao nhiêu kết quả thuận lợi?`,ans:c,unit:'',
    sol:`A có ${Math.floor(N/p)} kết quả, B có ${Math.floor(N/q)} kết quả, A ∩ B (chia hết cho ${L}) có ${Math.floor(N/L)} kết quả. Các số thuộc A ∩ B được đếm hai lần nên số kết quả thuận lợi cho A ∪ B là ${Math.floor(N/p)} + ${Math.floor(N/q)} ${MINUS} ${Math.floor(N/L)} = ${c}.`,chk:()=>c===Math.floor(N/p)+Math.floor(N/q)-Math.floor(N/L)}});
LX('ds',11,28,'ds11l-28-dice','TH',r=>{const k=r.int(3,5),A=[2,4,6],B=[1,2,3,4,5,6].filter(x=>x>=k),U=[...new Set([...A,...B])].sort(),N=A.filter(x=>B.includes(x)),o=[1,3,5].filter(x=>!B.includes(x));
  const S=a=>`{${a.join('; ')}}`;
  return mkDS(r,{stem:`Gieo một con xúc xắc cân đối và đồng chất. Gọi ${I('A')}: “số chấm xuất hiện là số chẵn”, ${I('B')}: “số chấm xuất hiện không nhỏ hơn ${k}”. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} ∪ ${I('B')} = ${S(U)}.`,f:`${I('A')} ∪ ${I('B')} = ${S(N)}.`,why:`A = ${S(A)}, B = ${S(B)} nên A ∪ B = ${S(U)}.`},
    {t:`${I('A')} ∩ ${I('B')} = ${S(N)}.`,f:`${I('A')} ∩ ${I('B')} = ${S([...N,k%2?k:k+1].filter((x,i,a)=>a.indexOf(x)===i).sort())}.`,why:`A ∩ B gồm các số chẵn không nhỏ hơn ${k}: ${S(N)}.`},
    {t:`${I('A')} ∩ ${I('B')} là biến cố “số chấm xuất hiện là số chẵn và không nhỏ hơn ${k}”.`,f:`${I('A')} ∩ ${I('B')} là biến cố “số chấm xuất hiện là số chẵn hoặc không nhỏ hơn ${k}”.`,why:`Biến cố giao A ∩ B xảy ra khi cả A và B đều xảy ra; “A hoặc B xảy ra” là biến cố hợp A ∪ B.`},
    {t:`Biến cố “số chấm xuất hiện là số lẻ nhỏ hơn ${k}” có ${o.length} kết quả thuận lợi.`,f:`Biến cố “số chấm xuất hiện là số lẻ nhỏ hơn ${k}” có ${o.length+1} kết quả thuận lợi.`,why:`Đó là biến cố giao của Ā và B̄, gồm ${S(o)}.`}],chk:()=>true})});
/* Bài 31: Định nghĩa và ý nghĩa của đạo hàm (chỉ dùng định nghĩa, chưa dùng quy tắc tính đạo hàm) */
const lxF=cs=>`${FX} = ${polyH(cs)}`,lxPe=(cs,x)=>cs.reduce((s,c)=>s*x+c,0);
const lxSt=(a,b)=>`${I('s')}(${I('t')}) = ${polyH([a,b,0],'t')}`;
LX('nlc',11,31,'m11l-31-dy','NB',r=>{const x0=r.int(1,5),dx=r.pick([0.1,0.2,0.5,1,2]),R=v=>Math.round(v*1e4)/1e4,v=R(2*x0*dx+dx*dx);
  return mkNum(r,{stem:`Cho hàm số ${lxY} = ${lxX}${sup(2)}. Khi ${I('x')} thay đổi từ ${I('x')}${sub(0)} = ${x0} đến ${I('x')}${sub(0)} + ${I('Δx')} với ${I('Δx')} = ${fmt(dx)} thì ${I('y')} thay đổi một lượng ${I('Δy')} = ${I('f')}(${I('x')}${sub(0)} + ${I('Δx')}) ${MINUS} ${I('f')}(${I('x')}${sub(0)}). Giá trị của ${I('Δy')} là`,correct:v,cands:[R(2*x0*dx),R(dx*dx),R((x0+dx)**2),R(v+1)],f:fmt,
    sol:`Δy = f(${x0} + ${fmt(dx)}) ${MINUS} f(${x0}) = ${fmt(R(x0+dx))}² ${MINUS} ${x0}² = ${fmt(R((x0+dx)**2))} ${MINUS} ${x0*x0} = ${fmt(v)}.`,chk:()=>Math.abs(v-((x0+dx)**2-x0*x0))<1e-9})});
LX('tln',11,31,'t11l-31-avg','TH',r=>{const a=r.int(1,5),b=r.int(0,8),t1=r.int(0,4),t2=t1+r.int(1,4),v=a*(t1+t2)+b,s=t=>a*t*t+b*t;
  return{kind:'tln',stem:`Một vật chuyển động có quãng đường ${lxSt(a,b)} (mét), với ${I('t')} tính bằng giây. Tính vận tốc trung bình của vật trong khoảng thời gian từ ${I('t')} = ${t1} đến ${I('t')} = ${t2} (đơn vị: m/s).`,ans:v,unit:'m/s',
    sol:`v_tb = [s(${t2}) ${MINUS} s(${t1})] : (${t2} ${MINUS} ${t1}) = (${s(t2)} ${MINUS} ${s(t1)}) : ${t2-t1} = ${v} (m/s).`,chk:()=>(s(t2)-s(t1))/(t2-t1)===v}});
LX('nlc',11,31,'m11l-31-vel','TH',r=>{const a=r.int(1,5),b=r.int(0,9),t0=r.int(1,6),v=2*a*t0+b;
  return mkNum(r,{stem:`Một vật chuyển động có quãng đường ${lxSt(a,b)} (mét), với ${I('t')} tính bằng giây. Vận tốc tức thời của vật tại thời điểm ${I('t')} = ${t0} giây là`,correct:v,cands:[a*t0*t0+b*t0,a*t0+b,2*a*t0,v+a],f:x=>x+' m/s',
    sol:`v(${t0}) = s′(${t0}) = ${lim(I('t'),t0)} ${fr(`s(t) ${MINUS} s(${t0})`,`t ${MINUS} ${t0}`)} = ${lim(I('t'),t0)} [${a===1?'':a}(t + ${t0})${b?' + '+b:''}] = ${v} (m/s).`,chk:()=>true})});
LX('tln',11,31,'t11l-31-fall','VD',r=>{const g10=r.chance(.5),T=r.int(2,6),k=g10?5:4.9,h=Math.round(k*T*T*100)/100,v=Math.round(2*k*T*100)/100;
  return{kind:'tln',stem:`Một vật được thả rơi tự do từ độ cao ${fmt(h)} m. Quãng đường vật rơi được sau ${I('t')} giây là ${I('s')}(${I('t')}) = ${fmt(k)}${I('t')}${sup(2)} (mét). Tính vận tốc tức thời của vật tại thời điểm vật chạm đất (đơn vị: m/s).`,ans:v,unit:'m/s',
    sol:`Vật chạm đất khi ${fmt(k)}t² = ${fmt(h)}, tức t = ${T} (s). v(${T}) = s′(${T}) = ${lim(I('t'),T)} ${fmt(k)}(t + ${T}) = ${fmt(2*k)}·${T} = ${fmt(v)} (m/s).`,chk:()=>Math.abs(k*T*T-h)<1e-9}});
LX('nlc',11,31,'m11l-31-slope','TH',r=>{const a=r.nz(-3,3),b=r.int(-6,6),c=r.int(-5,5),x0=r.nz(-3,3),cs=[a,b,c],v=2*a*x0+b;
  return mkNum(r,{stem:`Cho hàm số ${lxF(cs)} có đồ thị ${I('(C)')}. Hệ số góc của tiếp tuyến của ${I('(C)')} tại điểm có hoành độ ${sg(x0)} là`,correct:v,cands:[lxPe(cs,x0),a*x0+b,2*a*x0,2*a*x0-b,-v],ok:()=>true,
    sol:`Hệ số góc k = ${fp(sg(x0))} = ${lim(lxX,sg(x0))} ${fr(`f(x) ${MINUS} f(${sg(x0)})`,x0<0?`x + ${-x0}`:`x ${MINUS} ${x0}`)} = ${lim(lxX,sg(x0))} [${a===1?'':a===-1?MINUS:a}(x ${x0<0?MINUS+' '+(-x0):'+ '+x0})${b?' '+PL(b):''}] = ${sg(v)}.`,chk:()=>true})});
LX('nlc',11,31,'m11l-31-tan','TH',r=>{const x0=r.pick([-4,-3,-2,-1,1,2,3,4]);
  return mkTxt(r,{stem:`Phương trình tiếp tuyến của parabol ${lxY} = ${lxX}${sup(2)} tại điểm ${I('M')}(${sg(x0)}; ${x0*x0}) là`,correct:lxLn(2*x0,-x0*x0),wrongs:[lxLn(2*x0,x0*x0),lxLn(2*x0,-2*x0*x0),lxLn(x0*x0,0)],
    sol:`f′(${sg(x0)}) = ${lim(lxX,sg(x0))} ${fr(`x² ${MINUS} ${x0*x0}`,`x ${PL(-x0)}`)} = ${lim(lxX,sg(x0))} (x ${PL(x0)}) = ${sg(2*x0)}. Tiếp tuyến: y = ${lxK(2*x0)}(x ${PL(-x0)}) + ${x0*x0}, tức ${lxLn(2*x0,-x0*x0)}.`,chk:()=>true})});
LX('tln',11,31,'t11l-31-yint','VD',r=>{const a=r.nz(-3,3),b=r.int(-6,6),c=r.int(-8,8),x0=r.nz(-3,3),cs=[a,b,c],k=2*a*x0+b,y0=lxPe(cs,x0),ans=y0-k*x0;
  return{kind:'tln',stem:`Cho hàm số ${lxY} = ${polyH(cs)} có đồ thị ${I('(P)')}. Tiếp tuyến của ${I('(P)')} tại điểm có hoành độ ${sg(x0)} cắt trục tung tại điểm có tung độ bằng bao nhiêu?`,ans,unit:'',
    sol:`y(${sg(x0)}) = ${sg(y0)}, hệ số góc k = y′(${sg(x0)}) = ${sg(k)} (theo định nghĩa). Tiếp tuyến: y = ${lxK(k)}(x ${PL(-x0)}) ${PL(y0)}. Cho x = 0: y = ${sg(k)}·${lxDev(-x0)} ${PL(y0)} = ${sg(ans)}.`,chk:()=>ans===c-a*x0*x0}});
LX('nlc',11,31,'m11l-31-cube','TH',r=>{const x0=r.nz(-4,4),v=3*x0*x0;
  return mkNum(r,{stem:`Cho hàm số ${FX} = ${lxX}${sup(3)}. Giá trị ${fp(sg(x0))} (tính theo định nghĩa) bằng`,correct:v,cands:[x0*x0,3*x0,x0**3,2*x0*x0,v+3,-v],ok:()=>true,
    sol:`${fr(`x³ ${MINUS} (${sg(x0)})³`,`x ${PL(-x0)}`)} = x² ${x0<0?MINUS:'+'} ${Math.abs(x0)}x + ${x0*x0} (x ≠ ${sg(x0)}). Cho x → ${sg(x0)}: ${fp(sg(x0))} = 3·${lxDev(x0)}² = ${v}.`,chk:()=>true})});
LX('nlc',11,31,'m11l-31-inv','TH',r=>{const x0=r.pick([2,3,4,5,-2,-3,-4,-5]);
  return mkTxt(r,{stem:`Cho hàm số ${FX} = ${fr(1,lxX)}. Giá trị ${fp(sg(x0))} (tính theo định nghĩa) bằng`,correct:lxQ(-1,x0*x0),wrongs:[lxQ(1,x0*x0),lxQ(-1,x0),lxQ(-2,x0)],
    sol:`${fr(`f(x) ${MINUS} f(${sg(x0)})`,`x ${PL(-x0)}`)} = ${fr(`${sg(x0)} ${MINUS} x`,`${x0===1?'':x0===-1?MINUS:sg(x0)}x(x ${PL(-x0)})`)} = ${MINUS}${fr(1,`${lxDev(x0)}x`)}. Cho x → ${sg(x0)}: ${fp(sg(x0))} = ${MINUS}${fr(1,`${x0*x0}`)}.`,chk:()=>true})});
LX('nlc',11,31,'m11l-31-defn','NB',r=>{const L=lim(`${I('x')}`,`${I('x')}${sub(0)}`),L0=lim(I('x'),'0'),x0=`${I('x')}${sub(0)}`;
  return mkTxt(r,{stem:`Cho hàm số ${lxY} = ${FX} xác định trên khoảng ${I('(a; b)')} và ${x0} ∈ ${I('(a; b)')}. Đạo hàm của hàm số tại ${x0} (nếu tồn tại) là`,correct:`${L} ${fr(`f(x) ${MINUS} f(x${sub(0)})`,`x ${MINUS} x${sub(0)}`)}`,
    wrongs:[`${L} ${fr(`f(x) + f(x${sub(0)})`,`x ${MINUS} x${sub(0)}`)}`,`${L0} ${fr(`f(x) ${MINUS} f(x${sub(0)})`,`x ${MINUS} x${sub(0)}`)}`,`${L} ${fr(`x ${MINUS} x${sub(0)}`,`f(x) ${MINUS} f(x${sub(0)})`)}`],
    sol:'Theo định nghĩa, f′(x₀) là giới hạn hữu hạn (nếu có) của tỉ số [f(x) − f(x₀)]/(x − x₀) khi x dần tới x₀.',chk:()=>true})});
LX('ds',11,31,'ds11l-31-par','TH',r=>{const a=r.nz(-2,3),b=r.int(-5,5),c=r.int(-5,5),cs=[a,b,c];let x0,x1;do{x0=r.nz(-3,3);x1=r.nz(-3,3)}while(x0===x1||lxPe(cs,x1)===2*a*x1+b);
  let x2;do{x2=r.int(-3,3)}while(x2===x0||x2===x1);const k0=2*a*x0+b,k1=2*a*x1+b,y0=lxPe(cs,x0),m=y0-k0*x0,K=2*a*x2+b;
  return mkDS(r,{stem:`Cho hàm số ${lxF(cs)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${fp(sg(x0))} = ${sg(k0)}.`,f:`${fp(sg(x0))} = ${sg(k0+a)}.`,why:`${fp(sg(x0))} = ${lim(lxX,sg(x0))} [${a===1?'':a===-1?MINUS:sg(a)}(x ${PL(x0)})${b?' '+PL(b):''}] = ${sg(k0)}.`},
    {t:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x1)} có hệ số góc bằng ${sg(k1)}.`,f:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x1)} có hệ số góc bằng ${sg(lxPe(cs,x1))}.`,why:`Hệ số góc là ${fp(sg(x1))} = ${sg(k1)} (không phải ${I('f')}(${sg(x1)}) = ${sg(lxPe(cs,x1))}).`},
    {t:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x0)} là ${lxLn(k0,m)}.`,f:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x0)} là ${lxLn(k0,m+1)}.`,why:`y = ${lxK(k0)}(x ${PL(-x0)}) ${PL(y0)}, tức ${lxLn(k0,m)}.`},
    {t:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x2)} có hệ số góc bằng ${sg(K)}.`,f:`Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x2)} có hệ số góc bằng ${sg(K+2*a)}.`,why:`${fp(sg(x2))} = 2·${lxDev(a)}·${lxDev(x2)} ${PL(b)} = ${sg(K)}.`}],chk:()=>true})});
LX('ds',11,31,'ds11l-31-phys','TH',r=>{const a=r.int(1,4),b=r.int(1,10),t1=r.int(2,6),t2=r.int(1,6),t3=r.int(2,8),V=2*a*t3+b,s=t=>a*t*t+b*t;
  return mkDS(r,{stem:`Một vật chuyển động có quãng đường ${lxSt(a,b)} (mét), với ${I('t')} tính bằng giây. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Sau ${t1} giây vật đi được ${s(t1)} m.`,f:`Sau ${t1} giây vật đi được ${s(t1)+a} m.`,why:`s(${t1}) = ${s(t1)} (m).`},
    {t:`Vận tốc trung bình của vật trong ${t1} giây đầu là ${a*t1+b} m/s.`,f:`Vận tốc trung bình của vật trong ${t1} giây đầu là ${2*a*t1+b} m/s.`,why:`v_tb = s(${t1}) : ${t1} = ${s(t1)} : ${t1} = ${a*t1+b} (m/s).`},
    {t:`Vận tốc tức thời của vật tại thời điểm ${I('t')} = ${t2} là ${2*a*t2+b} m/s.`,f:`Vận tốc tức thời của vật tại thời điểm ${I('t')} = ${t2} là ${a*t2+b} m/s.`,why:`v(${t2}) = s′(${t2}) = ${lim(I('t'),t2)} [${a===1?'':a}(t + ${t2}) + ${b}] = ${2*a*t2+b} (m/s).`},
    {t:`Vận tốc tức thời của vật bằng ${V} m/s tại thời điểm ${I('t')} = ${t3} giây.`,f:`Vận tốc tức thời của vật bằng ${V} m/s tại thời điểm ${I('t')} = ${t3+1} giây.`,why:`v(t) = s′(t) = ${2*a}t + ${b}; ${2*a}t + ${b} = ${V} ⇔ t = ${t3}.`}],chk:()=>true})});
LX('tl',11,31,'tl11l-31-def','TH',r=>{const a=r.nz(-3,3),b=r.int(-6,6),x0=r.nz(-3,3),cs=[a,b,0],k=2*a*x0+b,y0=lxPe(cs,x0),m=y0-k*x0;
  return lxTL('Đạo hàm theo định nghĩa, tiếp tuyến',[`Cho hàm số ${lxF(cs)}. Dùng định nghĩa, tính ${fp(sg(x0))}.`,`Viết phương trình tiếp tuyến của đồ thị hàm số tại điểm có hoành độ ${sg(x0)}.`],
    [[`Với x ≠ ${sg(x0)}: ${fr(`f(x) ${MINUS} f(${sg(x0)})`,`x ${PL(-x0)}`)} = ${fr(`${a===1?'':a===-1?MINUS:a}(x² ${MINUS} ${x0*x0})${b?` ${PL(b)}(x ${PL(-x0)})`:''}`,`x ${PL(-x0)}`)} = ${a===1?'':a===-1?MINUS:a}(x ${PL(x0)})${b?' '+PL(b):''}.`,`${fp(sg(x0))} = ${lim(lxX,sg(x0))} [${a===1?'':a===-1?MINUS:a}(x ${PL(x0)})${b?' '+PL(b):''}] = ${sg(k)}.`],
     [`f(${sg(x0)}) = ${sg(y0)}; tiếp tuyến có hệ số góc ${sg(k)}.`,`Phương trình: y = ${lxK(k)}(x ${PL(-x0)}) ${PL(y0)}, tức ${lxLn(k,m)}.`]],()=>k===2*a*x0+b)});
LX('tln',11,31,'t11l-31-par','VD',r=>{const b=r.int(-6,6),c=r.int(-6,6),x0=r.nz(-4,4),k=2*x0+b;let d;do{d=r.int(-9,9)}while(d===c-x0*x0);const ans=x0*x0+b*x0+c;
  return{kind:'tln',stem:`Cho parabol ${I('(P)')}: ${lxY} = ${polyH([1,b,c])}. Tiếp tuyến của ${I('(P)')} tại điểm ${I('M')} song song với đường thẳng ${lxLn(k,d)}. Tìm tung độ của điểm ${I('M')}.`,ans,unit:'',
    sol:`Với x₀ là hoành độ của M: y′(x₀) = ${lim(lxX,'x₀')} (x + x₀${b?' '+PL(b):''}) = 2x₀${b?' '+PL(b):''}. Tiếp tuyến song song với đường thẳng đã cho nên 2x₀${b?' '+PL(b):''} = ${sg(k)}, suy ra x₀ = ${sg(x0)}. Tung độ của M: ${sg(ans)} (kiểm tra: tiếp tuyến không trùng đường thẳng đã cho).`,chk:()=>true}});
LX('nlc',11,31,'m11l-31-kx','NB',r=>{const k=r.nz(-7,7),c=r.nz(-9,9),x0=r.nz(-5,5);
  return mkNum(r,{stem:`Cho hàm số ${FX} = ${polyH([k,c])}. Giá trị ${fp(sg(x0))} bằng`,correct:k,cands:[c,k*x0+c,0,-k,k+c],ok:()=>true,
    sol:`${fr(`f(x) ${MINUS} f(${sg(x0)})`,`x ${PL(-x0)}`)} = ${fr(`${k===1?'':k===-1?MINUS:k}(x ${PL(-x0)})`,`x ${PL(-x0)}`)} = ${sg(k)} nên ${fp(sg(x0))} = ${sg(k)}.`,chk:()=>true})});
LX('tln',11,31,'t11l-31-cur','TH',r=>{const a=r.int(1,6),b=r.int(1,9),t0=r.int(1,8),v=2*a*t0+b;
  return{kind:'tln',stem:`Điện lượng truyền trong dây dẫn theo thời gian ${I('t')} (giây) là ${I('Q')}(${I('t')}) = ${polyH([a,b,0],'t')} (C). Tính cường độ dòng điện tức thời tại thời điểm ${I('t')} = ${t0} giây (đơn vị: A).`,ans:v,unit:'A',
    sol:`Cường độ tức thời I(${t0}) = Q′(${t0}) = ${lim(I('t'),t0)} ${fr(`Q(t) ${MINUS} Q(${t0})`,`t ${MINUS} ${t0}`)} = ${lim(I('t'),t0)} [${a===1?'':a}(t + ${t0}) + ${b}] = ${v} (A).`,chk:()=>true}});
LX('nlc',11,31,'m11l-31-tanpt','TH',r=>{const x=r.pick([-5,-4,-3,-2,2,3,4,5]),k=2*x;
  return mkTxt(r,{stem:`Tiếp tuyến của parabol ${lxY} = ${lxX}${sup(2)} tại điểm ${I('M')} có hệ số góc bằng ${sg(k)}. Tọa độ điểm ${I('M')} là`,correct:`(${sg(x)}; ${x*x})`,wrongs:[`(${sg(k)}; ${k*k})`,`(${sg(-x)}; ${x*x})`,`(${x*x}; ${sg(x)})`],
    sol:`Tại điểm có hoành độ x₀, hệ số góc tiếp tuyến là y′(x₀) = 2x₀ (theo định nghĩa). 2x₀ = ${sg(k)} ⇔ x₀ = ${sg(x)}, y₀ = ${x*x}. Vậy M(${sg(x)}; ${x*x}).`,chk:()=>true})});
LX('tl',11,31,'tl11l-31-fall','VD',r=>{const t0=r.int(2,5),h=r.pick([0.1,0.01,0.5]),R=v=>Math.round(v*1e5)/1e5,avg=R(4.9*(2*t0+h));
  return lxTL('Ý nghĩa vật lí của đạo hàm',[`Một vật rơi tự do có quãng đường ${I('s')}(${I('t')}) = 4,9${I('t')}${sup(2)} (mét), ${I('t')} tính bằng giây. Tính vận tốc trung bình của vật trong khoảng thời gian từ ${I('t')} = ${t0} đến ${I('t')} = ${fmt(R(t0+h))}.`,`Dùng định nghĩa đạo hàm, tính vận tốc tức thời của vật tại thời điểm ${I('t')} = ${t0}.`],
    [[`v_tb = [s(${fmt(R(t0+h))}) ${MINUS} s(${t0})] : ${fmt(h)} = 4,9(${fmt(R(t0+h))}² ${MINUS} ${t0*t0}) : ${fmt(h)}`,`= 4,9·(${lxD(R(t0+h))} + ${t0}) = ${lxD(avg)} (m/s).`],[`${fr(`s(t) ${MINUS} s(${t0})`,`t ${MINUS} ${t0}`)} = 4,9(t + ${t0}) (t ≠ ${t0}).`,`v(${t0}) = ${lim(I('t'),t0)} 4,9(t + ${t0}) = ${fmt(R(9.8*t0))} (m/s).`]],()=>true)});
LX('tln',11,31,'t11l-31-cubetan','VD',r=>{const x0=r.pick([-9,-6,-3,3,6,9]),ans=2*x0/3;
  return{kind:'tln',stem:`Tiếp tuyến của đồ thị hàm số ${lxY} = ${lxX}${sup(3)} tại điểm có hoành độ ${sg(x0)} cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?`,ans,unit:'',
    sol:`Theo định nghĩa, y′(${sg(x0)}) = ${lim(lxX,sg(x0))} (x² ${x0<0?MINUS:'+'} ${Math.abs(x0)}x + ${x0*x0}) = ${3*x0*x0}. Tiếp tuyến: y = ${3*x0*x0}(x ${PL(-x0)}) ${PL(x0**3)}. Cho y = 0: x = ${sg(x0)} ${MINUS} ${lxDev(x0)}/3 = ${sg(ans)}.`,chk:()=>Math.abs(3*x0*x0*(ans-x0)+x0**3)<1e-9}});
