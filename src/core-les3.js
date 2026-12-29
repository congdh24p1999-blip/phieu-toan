/* ================================================================
   Dạng bổ sung đợt 3 (12/2026) cho các bài còn 13–14 dạng: mọi bài lớp 6–12 có ít nhất 15 dạng,
   phiếu 15 câu của một bài không lặp dạng. Mỗi dạng gắn đúng một bài và chỉ dùng kiến thức đến bài đó.
   Id dạng *6r-*, *7r-*, … *12r-*. Dùng LX, lxTL, lxPick của core-les.js; ghép ngay sau core-les2.js.
   ================================================================ */
const l3Rng=(a,b)=>{const o=[];for(let x=a;x<=b;x++)o.push(x);return o};
const l3Set=a=>`{${a.join('; ')}}`;
const l3Frac=(n,d)=>qh(Q(n,d));/* phân số tối giản, dấu đặt trước */

/* ============================ LỚP 6 ============================ */
/* Bài 1: Tập hợp */
LX('ds',6,1,'ds6r-1-even','TH',r=>{const a=r.int(10,30),b=a+r.int(9,14),M=l3Rng(a+1,b-1).filter(x=>x%2===0),last=M[M.length-1],odd=r.pick(l3Rng(a+1,b-1).filter(x=>x%2)),e=r.pick(M);
  return mkDS(r,{stem:`Cho ${I('M')} là tập hợp các số tự nhiên chẵn lớn hơn ${a} và nhỏ hơn ${b}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('M')} = ${l3Set(M)}.`,f:`${I('M')} = ${l3Set([...M,last+2])}.`,why:`Các số chẵn lớn hơn ${a} và nhỏ hơn ${b} là ${M.join('; ')}.`},
    {t:`Tập hợp ${I('M')} có ${M.length} phần tử.`,f:`Tập hợp ${I('M')} có ${M.length+1} phần tử.`,why:`${I('M')} = ${l3Set(M)} có ${M.length} phần tử.`},
    {t:`${e} ∈ ${I('M')}.`,f:`${e} ∉ ${I('M')}.`,why:`${e} là số chẵn, ${a} &lt; ${e} &lt; ${b}.`},
    {t:`${odd} ∉ ${I('M')}.`,f:`${odd} ∈ ${I('M')}.`,why:`${odd} là số lẻ nên không thuộc ${I('M')}.`}],chk:()=>M.length>=4})});
/* Bài 3: Thứ tự trong tập hợp các số tự nhiên */
LX('tln',6,3,'t6r-3-maxmin','TH',r=>{const D=lxPick(r,[0,1,2,3,4,5,6,7,8,9],5),mx=r.chance(.5);let s=D.slice().sort((a,b)=>mx?b-a:a-b).slice(0,4);
  if(!mx&&s[0]===0)s=[s[1],0,s[2],s[3]];const v=+s.join('');
  return{kind:'tln',stem:`Tìm số tự nhiên ${mx?'lớn':'nhỏ'} nhất có bốn chữ số khác nhau được viết từ các chữ số ${D.join('; ')}.`,ans:v,unit:'',sol:`Chữ số hàng nghìn phải ${mx?'lớn':'nhỏ'} nhất có thể${mx?'':' (khác 0)'}, rồi lần lượt đến hàng trăm, chục, đơn vị: số cần tìm là ${nv(v)}.`,chk:()=>v>=1000&&new Set(String(v)).size===4}});
/* Bài 4: Phép cộng và phép trừ số tự nhiên */
LX('tln',6,4,'t6r-4-shop','TH',r=>{const a=r.int(120,480),d=r.int(25,95),up=r.chance(.5),b=up?a+d:a-d;
  return{kind:'tln',stem:`Buổi sáng một cửa hàng bán được ${a} kg gạo, buổi chiều bán được ${up?'nhiều':'ít'} hơn buổi sáng ${d} kg. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,ans:a+b,unit:'kg',sol:`Buổi chiều bán được ${a} ${up?'+':MINUS} ${d} = ${b} (kg). Cả ngày: ${a} + ${b} = ${a+b} (kg).`,chk:()=>b>0}});
LX('ds',6,4,'ds6r-4-eq','TH',r=>{const a=r.int(120,600),b=r.int(30,99),c=r.int(30,99),m=r.int(20,a-21);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`Số tự nhiên ${I('x')} thoả mãn ${I('x')} + ${b} = ${a} là ${I('x')} = ${a-b}.`,f:`Số tự nhiên ${I('x')} thoả mãn ${I('x')} + ${b} = ${a} là ${I('x')} = ${a+b}.`,why:`${I('x')} = ${a} ${MINUS} ${b} = ${a-b}.`},
    {t:`Số tự nhiên ${I('x')} thoả mãn ${a} ${MINUS} ${I('x')} = ${m} là ${I('x')} = ${a-m}.`,f:`Số tự nhiên ${I('x')} thoả mãn ${a} ${MINUS} ${I('x')} = ${m} là ${I('x')} = ${a+m}.`,why:`Số trừ = số bị trừ ${MINUS} hiệu: ${I('x')} = ${a} ${MINUS} ${m} = ${a-m}.`},
    {t:`Số tự nhiên ${I('x')} thoả mãn ${I('x')} ${MINUS} ${c} = ${b} là ${I('x')} = ${b+c}.`,f:`Số tự nhiên ${I('x')} thoả mãn ${I('x')} ${MINUS} ${c} = ${b} là ${I('x')} = ${Math.abs(b-c)===b+c?b+c+10:Math.abs(b-c)}.`,why:`Số bị trừ = hiệu + số trừ: ${I('x')} = ${b} + ${c} = ${b+c}.`},
    {t:`Không có số tự nhiên ${I('x')} nào thoả mãn ${I('x')} + ${a} = ${b}.`,f:`Có đúng một số tự nhiên ${I('x')} thoả mãn ${I('x')} + ${a} = ${b}.`,why:`${I('x')} + ${a} ≥ ${a} &gt; ${b} với mọi số tự nhiên ${I('x')}.`}],chk:()=>a>b&&a>m})});
/* Bài 6: Luỹ thừa với số mũ tự nhiên */
LX('tl',6,6,'tl6r-6-cmp','TH',r=>{const a=r.int(11,19),b=r.int(4,9),k=r.int(4,7),P=r.pick([[2,3],[2,5],[3,4],[2,6],[3,5]]),A=P[0]**P[1],B=P[1]**P[0];
  return lxTL('Luỹ thừa với số mũ tự nhiên',[`Tính: ${a}${sup(2)}; ${b}${sup(3)}; 10${sup(k)}.`,`So sánh ${P[0]}${sup(P[1])} và ${P[1]}${sup(P[0])}.`],
    [[`${a}${sup(2)} = ${a}·${a} = ${a*a}; ${b}${sup(3)} = ${b}·${b}·${b} = ${b**3}.`,`10${sup(k)} = ${nv(10**k)} (chữ số 1 và ${k} chữ số 0).`],
     [`${P[0]}${sup(P[1])} = ${A}; ${P[1]}${sup(P[0])} = ${B}.`,`Vì ${A} ${A>B?'&gt;':'&lt;'} ${B} nên ${P[0]}${sup(P[1])} ${A>B?'&gt;':'&lt;'} ${P[1]}${sup(P[0])}.`]],()=>A!==B)});
/* Bài 7: Thứ tự thực hiện các phép tính */
LX('nlc',6,7,'m6r-7-order','TH',r=>{const b=r.int(3,9),c=r.int(4,12),e=r.pick([2,3,4,5]),d=e*r.int(3,15),a=r.int(20,90),v=a+b*c-d/e;
  return mkNum(r,{stem:`Giá trị của biểu thức ${a} + ${b}·${c} ${MINUS} ${d} : ${e} là`,correct:v,cands:[(a+b)*c-d/e,a+b*c-d,(a+b*c-d)/e,a+b*(c-d/e),(a+b)*c-d],ok:c=>c>0&&Number.isInteger(c),f:nv,
    sol:`Nhân, chia trước, cộng, trừ sau: ${a} + ${b*c} ${MINUS} ${d/e} = ${v}.`,chk:()=>Number.isInteger(v)&&v>0})});
/* Bài 9: Dấu hiệu chia hết */
LX('tln',6,9,'t6r-9-not','TH',r=>{const a=r.int(10,60),b=a+r.int(40,90),v=l3Rng(a,b).filter(x=>x%2===0&&x%5!==0).length;
  return{kind:'tln',stem:`Có bao nhiêu số tự nhiên từ ${a} đến ${b} chia hết cho 2 nhưng không chia hết cho 5?`,ans:v,unit:'',
    sol:`Số chia hết cho 2: ${l3Rng(a,b).filter(x=>x%2===0).length} số; trong đó số chia hết cho cả 2 và 5 (tận cùng là 0): ${l3Rng(a,b).filter(x=>x%10===0).length} số. Có ${v} số.`,chk:()=>v>0}});
LX('tl',6,9,'tl6r-9-digits','VD',r=>{const [p,q]=lxPick(r,[1,2,3,4,6,7,8,9],2),D=[0,5,p,q],all=[];
  for(const x of D)for(const y of D)for(const z of D)if(x&&x!==y&&y!==z&&x!==z)all.push(100*x+10*y+z);all.sort((u,v)=>u-v);
  const f5=all.filter(n=>n%5===0),f10=all.filter(n=>n%10===0);
  return lxTL('Dấu hiệu chia hết',[`Dùng bốn chữ số 0; 5; ${p}; ${q}, hãy viết tất cả các số tự nhiên có ba chữ số khác nhau và chia hết cho 5.`,`Trong các số tìm được ở câu a, số nào chia hết cho cả 2 và 5?`],
    [[`Số chia hết cho 5 có chữ số tận cùng là 0 hoặc 5.`,`Các số đó là: ${f5.join('; ')}.`],[`Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0.`,`Các số đó là: ${f10.join('; ')}.`]],()=>f5.length===10&&f10.length===6)});
/* Bài 12: Bội chung. Bội chung nhỏ nhất */
const l6Lcm=(a,b)=>a/gcd(a,b)*b;
LX('nlc',6,12,'m6r-12-bc','TH',r=>{const P=r.pick([[4,6],[6,8],[6,9],[4,10],[8,12],[9,12],[10,15],[6,15]]),L=l6Lcm(P[0],P[1]),N=L*r.int(3,4)+r.int(1,L-1),bc=[];for(let x=0;x<N;x+=L)bc.push(x);
  const w1=bc.filter(x=>x),w2=[];for(let x=0;x<N;x+=P[0]*P[1])w2.push(x);const w3=[];for(let x=0;x<N;x+=Math.max(P[0],P[1]))w3.push(x);
  return mkTxt(r,{stem:`Tập hợp các bội chung của ${P[0]} và ${P[1]} nhỏ hơn ${N} là`,correct:l3Set(bc),wrongs:[l3Set(w1),l3Set(w2),l3Set(w3.slice(0,6)),l3Set(bc.concat(bc[bc.length-1]+L))],
    sol:`BCNN(${P[0]}, ${P[1]}) = ${L}; các bội chung là bội của ${L}: ${bc.join('; ')} (nhỏ hơn ${N}).`,chk:()=>bc.length>=4})});
LX('nlc',6,12,'m6r-12-lcm3','TH',r=>{const S=r.pick([[4,6,10],[6,8,12],[4,9,12],[6,10,15],[8,12,18],[5,6,8],[9,12,15],[10,12,15]]),L=l6Lcm(l6Lcm(S[0],S[1]),S[2]);
  return mkNum(r,{stem:`BCNN(${S.join(', ')}) bằng`,correct:L,cands:[S[0]*S[1]*S[2],gcd(gcd(S[0],S[1]),S[2]),L*2,l6Lcm(S[0],S[1]),S[2]*S[1]],f:nv,
    sol:`${S.map(x=>`${x} = ${l6FactH(x)}`).join('; ')}. Lấy các thừa số nguyên tố chung và riêng với số mũ lớn nhất: BCNN = ${l6FactH(L)} = ${L}.`,chk:()=>S.every(x=>L%x===0)})});
/* Bài 13: Tập hợp các số nguyên */
LX('ds',6,13,'ds6r-13-cmp','TH',r=>{const a=r.int(3,40),b=a+r.int(2,30),c=r.int(1,50);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${MINUS}${b} &lt; ${MINUS}${a}.`,f:`${MINUS}${b} &gt; ${MINUS}${a}.`,why:`${b} &gt; ${a} nên ${MINUS}${b} &lt; ${MINUS}${a} (trên trục số nằm ngang, ${MINUS}${b} nằm bên trái ${MINUS}${a}).`},
    {t:`${MINUS}${c} &lt; 0.`,f:`${MINUS}${c} &gt; 0.`,why:`Mọi số nguyên âm đều nhỏ hơn 0.`},
    {t:`Số đối của ${MINUS}${a} là ${a}.`,f:`Số đối của ${MINUS}${a} là ${MINUS}${a}.`,why:`${MINUS}${a} và ${a} nằm về hai phía của điểm 0 và cách đều điểm 0.`},
    {t:`Có ${2*a-1} số nguyên lớn hơn ${MINUS}${a} và nhỏ hơn ${a}.`,f:`Có ${2*a+1} số nguyên lớn hơn ${MINUS}${a} và nhỏ hơn ${a}.`,why:`Đó là các số ${MINUS}${a-1}; …; ${MINUS}1; 0; 1; …; ${a-1}: có ${2*a-1} số.`}],chk:()=>true})});
LX('tl',6,13,'tl6r-13-axis','TH',r=>{const k=r.int(2,9),m=r.int(2,6),n=r.int(1,5),L=l3Rng(-m+1,n-1);
  return lxTL('Số nguyên trên trục số',[`Trên trục số, những điểm nào cách điểm 0 một khoảng bằng ${k} đơn vị? Chúng biểu diễn những số nguyên nào?`,`Liệt kê các số nguyên ${I('x')} thoả mãn ${MINUS}${m} &lt; ${I('x')} &lt; ${n}.`],
    [[`Có hai điểm cách điểm 0 một khoảng ${k} đơn vị: một điểm bên phải và một điểm bên trái điểm 0.`,`Chúng biểu diễn các số ${k} và ${MINUS}${k}.`],[`Các số nguyên lớn hơn ${MINUS}${m} và nhỏ hơn ${n}:`,`${L.map(sg).join('; ')}.`]],()=>L.length>0)});
/* Bài 14: Phép cộng và phép trừ số nguyên */
LX('tln',6,14,'t6r-14-year','TH',r=>{const P=r.pick([['Nhà toán học Archimedes',287,212],['Nhà toán học Pythagore',570,495],['Nhà toán học Euclid',325,265],['Nhà triết học Aristotle',384,322],['Nhà toán học Thales',624,546]]);
  return{kind:'tln',stem:`${P[0]} sinh năm ${MINUS}${P[1]} và mất năm ${MINUS}${P[2]} (năm âm chỉ năm trước Công nguyên). Ông sống được bao nhiêu năm (tính theo hiệu hai số năm)?`,ans:P[1]-P[2],unit:'năm',
    sol:`Số năm ông sống: (${MINUS}${P[2]}) ${MINUS} (${MINUS}${P[1]}) = ${MINUS}${P[2]} + ${P[1]} = ${P[1]-P[2]} (năm).`,chk:()=>P[1]>P[2]}});
LX('nlc',6,14,'m6r-14-sum','TH',r=>{const a=r.int(11,99),b=r.int(11,99),c=r.int(11,99),d=r.int(11,99),v=-a+b-c+d;if(v===0)return T.nlc['m6r-14-sum'].gen(r);
  return mkNum(r,{stem:`Kết quả của phép tính (${MINUS}${a}) + ${b} + (${MINUS}${c}) + ${d} là`,correct:v,cands:[a+b+c+d,-a-b-c-d,-v,a+b-c-d,-a+b+c+d],ok:()=>true,f:sg,
    sol:`= (${b} + ${d}) ${MINUS} (${a} + ${c}) = ${b+d} ${MINUS} ${a+c} = ${sg(v)}.`,chk:()=>true})});
/* Bài 17: Phép chia hết. Ước và bội của một số nguyên */
LX('nlc',6,17,'m6r-17-mult','TH',r=>{const k=r.int(3,7),a=k*r.int(2,3)+r.int(1,k-1),M=l3Rng(-a+1,a-1).filter(x=>x%k===0),pos=M.filter(x=>x>=0),neg=M.filter(x=>x!==0);
  return mkTxt(r,{stem:`Tập hợp các bội của ${k} lớn hơn ${MINUS}${a} và nhỏ hơn ${a} là`,correct:l3Set(M.map(sg)),wrongs:[l3Set(pos.map(sg)),l3Set(neg.map(sg)),l3Set(l3Rng(-a+1,a-1).filter(x=>x&&k%x===0).map(sg)),l3Set(M.concat(M[M.length-1]+k).map(sg))],
    sol:`Bội của ${k} là các số có dạng ${k}·${I('q')} (${I('q')} ∈ ℤ); các bội nằm giữa ${MINUS}${a} và ${a}: ${M.map(sg).join('; ')}.`,chk:()=>M.length>=5})});
LX('tln',6,17,'t6r-17-temp','TH',r=>{const h=r.int(3,8),k=r.int(2,6),D=h*k;
  return{kind:'tln',stem:`Trong ${h} giờ, nhiệt độ ở một phòng đông lạnh thay đổi ${MINUS}${D} °C (tức là giảm ${D} °C) và giảm đều theo từng giờ. Mỗi giờ nhiệt độ thay đổi bao nhiêu độ C?`,ans:-k,unit:'°C',
    sol:`(${MINUS}${D}) : ${h} = ${MINUS}${k}. Mỗi giờ nhiệt độ thay đổi ${MINUS}${k} °C (giảm ${k} °C).`,chk:()=>-D/h===-k}});
/* Bài 18: Hình tam giác đều. Hình vuông. Hình lục giác đều */
LX('tl',6,18,'tl6r-18-sq','TH',r=>{const a=r.int(4,15),b=r.int(3,12);
  return lxTL('Hình vuông, tam giác đều, lục giác đều',[`Cho hình vuông ${I('ABCD')} có cạnh ${a} cm. Nêu các cạnh bằng nhau, các góc của hình vuông, hai đường chéo của nó có bằng nhau không? Tính chu vi hình vuông.`,`Ghép sáu tam giác đều cạnh ${b} cm thành một hình lục giác đều. Tính độ dài cạnh, độ dài đường chéo chính và chu vi của lục giác đều đó.`],
    [[`${I('AB')} = ${I('BC')} = ${I('CD')} = ${I('DA')} = ${a} cm; bốn góc ở đỉnh ${I('A')}, ${I('B')}, ${I('C')}, ${I('D')} đều là góc vuông; hai đường chéo ${I('AC')} = ${I('BD')}.`,`Chu vi: 4·${a} = ${4*a} (cm).`],
     [`Cạnh lục giác đều bằng cạnh tam giác đều: ${b} cm; đường chéo chính gấp đôi cạnh: ${2*b} cm.`,`Chu vi: 6·${b} = ${6*b} (cm).`]],()=>true)});
/* Bài 19: Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân */
LX('tl',6,19,'tl6r-19-rect','TH',r=>{const d=2*r.int(4,15),a=r.int(5,12),b=r.int(3,a-1);
  return lxTL('Hình chữ nhật, hình bình hành',[`Cho hình chữ nhật ${I('ABCD')} có hai đường chéo cắt nhau tại ${I('O')}, ${I('AC')} = ${d} cm. Tính độ dài ${I('BD')}, ${I('OA')}, ${I('OB')}.`,`Cho hình bình hành ${I('MNPQ')} có ${I('MN')} = ${a} cm, ${I('NP')} = ${b} cm. Tính độ dài ${I('PQ')}, ${I('QM')}.`],
    [[`Hai đường chéo của hình chữ nhật bằng nhau: ${I('BD')} = ${I('AC')} = ${d} cm.`,`Hai đường chéo cắt nhau tại trung điểm mỗi đường: ${I('OA')} = ${I('OB')} = ${d/2} cm.`],
     [`Các cạnh đối của hình bình hành bằng nhau:`,`${I('PQ')} = ${I('MN')} = ${a} cm; ${I('QM')} = ${I('NP')} = ${b} cm.`]],()=>true)});
LX('tln',6,19,'t6r-19-trap','TH',r=>{const x=r.int(4,15),y=x+r.int(3,12);
  return{kind:'tln',stem:`Cho hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có cạnh bên ${I('AD')} = ${x} cm và đường chéo ${I('AC')} = ${y} cm. Tính tổng ${I('BC')} + ${I('BD')} (đơn vị: cm).`,ans:x+y,unit:'cm',
    sol:`Hình thang cân có hai cạnh bên bằng nhau và hai đường chéo bằng nhau: ${I('BC')} = ${I('AD')} = ${x} cm, ${I('BD')} = ${I('AC')} = ${y} cm. Tổng bằng ${x+y} cm.`,chk:()=>true}});
/* Bài 21: Hình có trục đối xứng */
const L6_AX=[['hình vuông',4],['hình chữ nhật (không là hình vuông)',2],['hình thoi (không là hình vuông)',2],['tam giác đều',3],['hình thang cân',1],['lục giác đều',6],['hình bình hành (không là hình chữ nhật, không là hình thoi)',0],['hình tròn','vô số']];
LX('tl',6,21,'tl6r-21-shapes','TH',r=>{const S=lxPick(r,L6_AX,4);if(!S.some(s=>s[1]===0||s[1]===1)&&r.chance(.5))return T.tl['tl6r-21-shapes'].gen(r);
  const has=S.filter(s=>s[1]!==0),num=S.filter(s=>typeof s[1]==='number').sort((a,b)=>b[1]-a[1]);
  return lxTL('Hình có trục đối xứng',[`Trong các hình: ${S.map(s=>s[0]).join('; ')}, hình nào có trục đối xứng?`,`Mỗi hình có trục đối xứng ở câu a có bao nhiêu trục đối xứng?`],
    [[`Hình có trục đối xứng: ${has.map(s=>s[0]).join('; ')}.`,S.some(s=>s[1]===0)?`Hình bình hành (không là hình chữ nhật, không là hình thoi) không có trục đối xứng.`:`Cả ${S.length} hình đều có trục đối xứng.`],
     [has.map(s=>`${s[0]}: ${s[1]} trục`).join('; ')+'.',`Nhiều trục nhất trong các đa giác trên là ${num[0][0]} (${num[0][1]} trục).`]],()=>has.length>0)});
const L6_LT=['A','B','C','D','E','H','I','K','M','O','T','U','V','X','Y'],L6_LN=['F','G','J','L','N','P','Q','R','S','Z'],L6_L2=['H','I','O','X'];
LX('tl',6,21,'tl6r-21-letters','TH',r=>{const Y=lxPick(r,L6_LT,4),N=lxPick(r,L6_LN,3);if(!Y.some(c=>L6_L2.includes(c)))Y[0]=r.pick(L6_L2);const all=r.shuffle([...Y,...N]),two=all.filter(c=>L6_L2.includes(c));
  return lxTL('Hình có trục đối xứng',[`Trong các chữ cái in hoa ${all.join(', ')}, chữ nào có trục đối xứng?`,`Trong các chữ cái đó, chữ nào có hai trục đối xứng?`],
    [[`Các chữ có trục đối xứng: ${all.filter(c=>Y.includes(c)).join(', ')}.`,`Các chữ ${all.filter(c=>N.includes(c)).join(', ')} không có trục đối xứng.`],[`Chữ có hai trục đối xứng (một trục đứng, một trục ngang): ${two.join(', ')}.`,`Các chữ còn lại trong câu a chỉ có một trục đối xứng.`]],()=>two.length>0)});
/* Bài 26: Phép nhân và phép chia phân số */
LX('nlc',6,26,'m6r-26-inv','NB',r=>{const a=r.int(2,13),b=r.int(2,13);if(gcd(a,b)!==1)return T.nlc['m6r-26-inv'].gen(r);const neg=r.chance(.5),h=(n,d)=>(neg?MINUS:'')+fr(n,d);
  return mkTxt(r,{stem:`Phân số nghịch đảo của ${h(a,b)} là`,correct:h(b,a),wrongs:[(neg?'':MINUS)+fr(b,a),(neg?'':MINUS)+fr(a,b),h(a,b)],sol:`${h(a,b)}·${h(b,a)} = 1 nên phân số nghịch đảo của ${h(a,b)} là ${h(b,a)}.`,chk:()=>a!==b})});
LX('tln',6,26,'t6r-26-speed','TH',r=>{const [n,d]=r.pick([[1,2],[3,4],[2,3],[1,4],[5,6],[4,5],[3,5],[1,3]]),v=d*r.int(Math.ceil(10/d),Math.floor(20/d)),s=v*n/d; /* xe đạp 10–20 km/h */
  return{kind:'tln',stem:`Một người đi xe đạp với vận tốc ${v} km/h trong ${fr(n,d)} giờ. Tính quãng đường người đó đi được (đơn vị: km).`,ans:s,unit:'km',sol:`Quãng đường = vận tốc · thời gian = ${v}·${fr(n,d)} = ${s} (km).`,chk:()=>Number.isInteger(s)}});
/* Bài 27: Hai bài toán về phân số */
LX('tl',6,27,'tl6r-27-money','TH',r=>{const [a,b]=r.pick([[1,4],[1,5],[2,5],[1,3],[3,10]]),[c,d]=r.pick([[1,2],[1,3],[2,3],[1,4],[3,4]]),T0=b*d*r.int(5,20)*10,g=T0*a/b,rest=T0-g,m=rest*c/d;
  return lxTL('Hai bài toán về phân số',[`Mẹ có ${nv(T0)} nghìn đồng. Mẹ dùng ${fr(a,b)} số tiền đó để mua gạo. Tính số tiền mẹ mua gạo.`,`Mẹ dùng ${fr(c,d)} số tiền còn lại để mua thịt. Hỏi sau khi mua thịt, mẹ còn lại bao nhiêu tiền?`],
    [[`Số tiền mua gạo: ${fr(a,b)}·${nv(T0)} = ${nv(g)} (nghìn đồng).`,`Vậy mẹ mua gạo hết ${nv(g)} nghìn đồng.`],[`Còn lại sau khi mua gạo: ${nv(T0)} ${MINUS} ${nv(g)} = ${nv(rest)}; mua thịt hết ${fr(c,d)}·${nv(rest)} = ${nv(m)} (nghìn đồng).`,`Mẹ còn lại ${nv(rest)} ${MINUS} ${nv(m)} = ${nv(rest-m)} (nghìn đồng).`]],()=>Number.isInteger(m))});
LX('tln',6,27,'t6r-27-tank','TH',r=>{const [a,b]=r.pick([[2,3],[3,4],[3,5],[2,5],[4,5],[5,6],[5,8],[3,8]]),V=b*r.int(20,150),w=V*a/b;
  return{kind:'tln',stem:`Một bể đang chứa ${w} lít nước, bằng ${fr(a,b)} dung tích của bể. Hỏi bể chứa được nhiều nhất bao nhiêu lít nước?`,ans:V,unit:'lít',sol:`Dung tích bể: ${w} : ${fr(a,b)} = ${w}·${fr(b,a)} = ${V} (lít).`,chk:()=>V*a/b===w}});
/* Bài 33: Điểm nằm giữa hai điểm. Tia */
const L6_PT=['A','B','C','D','E','M','N','P','Q','K','H','O'];
LX('tl',6,33,'tl6r-33-rays','TH',r=>{const [A,B,C]=lxPick(r,L6_PT,3).map(I);
  return lxTL('Điểm nằm giữa hai điểm. Tia',[`Cho ba điểm ${A}, ${B}, ${C} thẳng hàng, điểm ${B} nằm giữa hai điểm ${A} và ${C}. Kể tên các tia gốc ${B}. Hai tia nào đối nhau?`,`Tia nào trùng với tia ${A}${B}? Tia nào trùng với tia ${C}${B}?`],
    [[`Các tia gốc ${B}: tia ${B}${A} và tia ${B}${C}.`,`Hai tia ${B}${A} và ${B}${C} đối nhau vì ${B} nằm giữa ${A} và ${C}.`],[`Tia ${A}${B} trùng với tia ${A}${C}.`,`Tia ${C}${B} trùng với tia ${C}${A}.`]],()=>true)});
LX('tl',6,33,'tl6r-33-four','TH',r=>{const [M,N,P,Q]=lxPick(r,L6_PT,4).map(I);
  return lxTL('Điểm nằm giữa hai điểm. Tia',[`Trên đường thẳng ${I('xy')} lấy bốn điểm ${M}, ${N}, ${P}, ${Q} theo đúng thứ tự đó (từ ${I('x')} đến ${I('y')}). Điểm ${N} nằm giữa những cặp điểm nào trong bốn điểm đã cho?`,`Kể tên tia đối của tia ${N}${P} và các tia trùng với tia ${N}${P} (gốc ${N}).`],
    [[`${N} nằm giữa ${M} và ${P};`,`${N} nằm giữa ${M} và ${Q}.`],[`Tia đối của tia ${N}${P} là tia ${N}${M} (cũng chính là tia ${N}${I('x')}).`,`Các tia trùng với tia ${N}${P}: tia ${N}${Q}, tia ${N}${I('y')}.`]],()=>true)});
/* Bài 36: Góc */
LX('ds',6,36,'ds6r-36-name','NB',r=>{const [A,B]=lxPick(r,['A','B','M','N','E','F','H','K'],2).map(I),O=I('O');
  return mkDS(r,{stem:`Cho góc ${I('xOy')} (không là góc bẹt). Lấy điểm ${A} thuộc tia ${I('Ox')}, điểm ${B} thuộc tia ${I('Oy')} (${A}, ${B} khác ${O}). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Góc ${I('xOy')} có đỉnh ${O} và hai cạnh là hai tia ${I('Ox')}, ${I('Oy')}.`,f:`Góc ${I('xOy')} có đỉnh ${I('x')} và hai cạnh là ${I('xO')}, ${I('Oy')}.`,why:`Chữ ở giữa chỉ đỉnh của góc.`},
    {t:`Góc ${I('xOy')} còn được viết là góc ${I('yOx')}.`,f:`Góc ${I('xOy')} và góc ${I('yOx')} là hai góc khác nhau.`,why:`Đổi thứ tự hai cạnh vẫn là cùng một góc.`},
    {t:`Góc ${A}${O}${B} chính là góc ${I('xOy')}.`,f:`Góc ${A}${O}${B} khác góc ${I('xOy')}.`,why:`Tia ${O}${A} trùng tia ${I('Ox')}, tia ${O}${B} trùng tia ${I('Oy')}.`},
    {t:`Góc ${O}${A}${B} có đỉnh là ${A}.`,f:`Góc ${O}${A}${B} có đỉnh là ${O}.`,why:`Đỉnh của góc ${O}${A}${B} là điểm viết ở giữa: ${A}.`}],chk:()=>true})});
/* Bài 43: Xác suất thực nghiệm */
LX('nlc',6,43,'m6r-43-defect','TH',r=>{const N=r.pick([40,50,60,80,100,120,150,200]),k=r.int(2,Math.round(N/8)),good=N-k;
  return mkTxt(r,{stem:`Kiểm tra ngẫu nhiên ${N} sản phẩm của một xưởng thì thấy có ${k} sản phẩm bị lỗi. Xác suất thực nghiệm của sự kiện “Sản phẩm được kiểm tra không bị lỗi” là`,correct:l3Frac(good,N),wrongs:[l3Frac(k,N),l3Frac(good,k),l3Frac(k,good),l3Frac(good,N+k)],
    sol:`Số sản phẩm không lỗi: ${N} ${MINUS} ${k} = ${good}. Xác suất thực nghiệm: ${fr(good,N)}${gcd(good,N)>1?` = ${l3Frac(good,N)}`:''}.`,chk:()=>good>k})});
LX('tl',6,43,'tl6r-43-weather','TH',r=>{const n=r.pick([30,31]),a=r.int(8,16),b=r.int(4,10),c=n-a-b;
  return lxTL('Xác suất thực nghiệm',[`Theo dõi thời tiết trong ${n} ngày của một tháng, bạn Lan ghi lại được: ${a} ngày nắng, ${b} ngày mưa, còn lại là ngày nhiều mây. Tính xác suất thực nghiệm của sự kiện “Ngày nắng”.`,`Tính xác suất thực nghiệm của sự kiện “Ngày không mưa”.`],
    [[`Số ngày nắng là ${a} trong ${n} ngày theo dõi.`,`Xác suất thực nghiệm: ${fr(a,n)}${gcd(a,n)>1?` = ${l3Frac(a,n)}`:''}.`],[`Số ngày không mưa: ${n} ${MINUS} ${b} = ${n-b}.`,`Xác suất thực nghiệm: ${fr(n-b,n)}${gcd(n-b,n)>1?` = ${l3Frac(n-b,n)}`:''}.`]],()=>c>0)});

/* ============================ LỚP 7 ============================ */
/* l3Dec(n,d): viết n/d (0 ≤ n) dưới dạng số thập phân, chu kì trong ngoặc */
const l3Dec=(n,d)=>{const ip=Math.floor(n/d);let r=n%d;const dg=[],seen={};while(r&&!(r in seen)){seen[r]=dg.length;r*=10;dg.push(Math.floor(r/d));r%=d}
  if(!dg.length)return String(ip);if(!r)return `${ip},${dg.join('')}`;return `${ip},${dg.slice(0,seen[r]).join('')}(${dg.slice(seen[r]).join('')})`};
const l3Digs=(n,d,k)=>{let r=n%d,s='';for(let i=0;i<k;i++){r*=10;s+=Math.floor(r/d);r%=d}return s};
const L7_PER=[[1,3],[2,3],[1,6],[5,6],[1,9],[2,9],[4,9],[7,9],[1,11],[3,11],[4,11],[5,12],[7,12],[1,12],[2,15],[7,15],[4,15]];
/* Bài 1: Tập hợp các số hữu tỉ */
LX('ds',7,1,'ds7r-1-q','TH',r=>{const q=l7R(r),o=[-q[0],q[1]],neg=q[0]<0;
  return mkDS(r,{stem:`Cho số ${qh(q)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${qh(q)} ∈ ℚ.`,f:`${qh(q)} ∉ ℚ.`,why:`${qh(q)} viết được dưới dạng phân số nên là số hữu tỉ.`},
    {t:`${qh(q)} ∉ ℤ.`,f:`${qh(q)} ∈ ℤ.`,why:`${qh(q)} là phân số tối giản có mẫu ${q[1]} &gt; 1 nên không là số nguyên.`},
    {t:`Trên trục số, điểm biểu diễn số ${qh(q)} nằm bên ${neg?'trái':'phải'} điểm 0.`,f:`Trên trục số, điểm biểu diễn số ${qh(q)} nằm bên ${neg?'phải':'trái'} điểm 0.`,why:`${qh(q)} ${neg?'&lt;':'&gt;'} 0.`},
    {t:`Số đối của ${qh(q)} là ${qh(o)}.`,f:`Số đối của ${qh(q)} là ${qh(Q(neg?-q[1]:q[1],Math.abs(q[0])))}.`,why:`Hai số đối nhau có tổng bằng 0: ${qh(q)} + (${qh(o)}) = 0.`}],chk:()=>q[1]>1&&Math.abs(q[0])!==q[1]})});
/* Bài 3: Luỹ thừa với số mũ tự nhiên của một số hữu tỉ */
LX('tl',7,3,'tl7r-3-x','VD',r=>{const n=r.int(1,7),d=r.int(2,9);if(gcd(n,d)!==1)return T.tl['tl7r-3-x'].gen(r);const t=Q(r.pick([1,-1,2,-2]),r.pick([2,3])),s=l7R(r),x=qadd(s,t),t3=Q(t[0]**3,t[1]**3);
  const sH=s[0]<0?`${I('x')} + ${qh(Q(-s[0],s[1]))}`:`${I('x')} ${MINUS} ${qh(s)}`;
  return lxTL('Luỹ thừa của một số hữu tỉ',[`Tìm ${I('x')}, biết ${I('x')}${sup(2)} = ${fr(n*n,d*d)}.`,`Tìm ${I('x')}, biết (${sH})${sup(3)} = ${qh(t3)}.`],
    [[`${fr(n*n,d*d)} = (${fr(n,d)})${sup(2)} = (${MINUS}${fr(n,d)})${sup(2)}.`,`Vậy ${I('x')} = ${fr(n,d)} hoặc ${I('x')} = ${MINUS}${fr(n,d)}.`],
     [`${qh(t3)} = (${qh(t)})${sup(3)} nên ${sH} = ${qh(t)}.`,`${I('x')} = ${qh(t)} + ${l7P(s)} = ${qh(x)}.`]],()=>qeq(Q(t[0]**3,t[1]**3),t3))});
/* Bài 5: Làm quen với số thập phân vô hạn tuần hoàn */
LX('ds',7,5,'ds7r-5-dec','TH',r=>{const P=r.pick(L7_PER),D=l3Dec(P[0],P[1]),wrongD='0,'+l3Digs(P[0],P[1],2),fa=r.pick([1,3,7,9,11,13]),fb=r.pick([8,16,20,25,40]),ia=r.pick([1,2,4,5,7]),ib=r.pick([3,7,9,11,13]);
  const d=r.int(1,8);if(gcd(fa,fb)>1||gcd(ia,ib)>1)return T.ds['ds7r-5-dec'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${fr(P[0],P[1])} = ${D}.`,f:`${fr(P[0],P[1])} = ${wrongD}.`,why:`Chia ${P[0]} cho ${P[1]} được ${D} (số thập phân vô hạn tuần hoàn).`},
    {t:`0,(${d}) &gt; 0,${d}${d}.`,f:`0,(${d}) &lt; 0,${d}${d}.`,why:`0,(${d}) = 0,${d}${d}${d}… &gt; 0,${d}${d}.`},
    {t:`Phân số ${fr(fa,fb)} viết được dưới dạng số thập phân hữu hạn.`,f:`Phân số ${fr(fa,fb)} viết được dưới dạng số thập phân vô hạn tuần hoàn.`,why:`${fr(fa,fb)} = ${l3Dec(fa,fb)}.`},
    {t:`Phân số ${fr(ia,ib)} viết được dưới dạng số thập phân vô hạn tuần hoàn.`,f:`Phân số ${fr(ia,ib)} viết được dưới dạng số thập phân hữu hạn.`,why:`${fr(ia,ib)} = ${l3Dec(ia,ib)}.`}],chk:()=>gcd(fa,fb)===1&&gcd(ia,ib)===1&&D.includes('(')})});
LX('tl',7,5,'tl7r-5-cmp','TH',r=>{const [A,B]=lxPick(r,L7_PER,2),dA=l3Dec(...A),dB=l3Dec(...B),dg=l3Digs(A[0],A[1],6),up=r.chance(.5),yv=+dg.slice(0,2)+(up?1:0),y='0,'+String(yv).padStart(2,'0');
  return lxTL('Số thập phân vô hạn tuần hoàn',[`Viết các phân số ${fr(...A)} và ${fr(...B)} dưới dạng số thập phân và chỉ ra chu kì của mỗi số.`,`So sánh hai số ${fr(...A)} và ${y}.`],
    [[`${fr(...A)} = ${dA}, chu kì ${dA.match(/\((\d+)\)/)[1]}.`,`${fr(...B)} = ${dB}, chu kì ${dB.match(/\((\d+)\)/)[1]}.`],[`${fr(...A)} = ${dA} = 0,${dg}…`,up?`So sánh từng chữ số sau dấu phẩy: 0,${dg}… &lt; ${y} nên ${fr(...A)} &lt; ${y}.`:`So sánh từng chữ số sau dấu phẩy: 0,${dg}… &gt; ${y} nên ${fr(...A)} &gt; ${y}.`]],()=>A[1]!==B[1]||A[0]!==B[0])});
/* Bài 9: chỉ dùng kiến thức của bài (gọi tên cặp góc, dấu hiệu nhận biết, hai đường cùng vuông góc với đường thứ ba); tính chất của hai đường song song để Bài 10 */
LX('nlc',7,9,'m7r-9-count','NB',r=>{const t=r.int(0,2),K=['so le trong','đồng vị','trong cùng phía'][t],v=[2,4,2][t];
  return mkNum(r,{stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} lần lượt tại ${I('A')}, ${I('B')}, tạo thành 8 góc (4 góc đỉnh ${I('A')}, 4 góc đỉnh ${I('B')}). Số cặp góc ${K} trong 8 góc đó là`,correct:v,cands:[1,2,3,4,6,8].filter(z=>z!==v),ok:z=>z>0,
    sol:t===1?'Mỗi góc đỉnh A có đúng một góc đồng vị với nó ở đỉnh B, nên có 4 cặp góc đồng vị.':`Hai góc ${K} đều nằm ở phía trong hai đường thẳng a, b; ở đỉnh A có hai góc phía trong, mỗi góc tạo với đúng một góc ở đỉnh B một cặp góc ${K}, nên có 2 cặp.`,chk:()=>true})});
LX('tln',7,9,'t7r-9-supp','TH',r=>{const a=r.int(7,17)*5;if(a===90)return T.tln['t7r-9-supp'].gen(r);
  return{kind:'tln',stem:`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} lần lượt tại ${I('A')}, ${I('B')}. Biết ∠${I('A')}₁ = ${a}°, ∠${I('B')}₁ là góc đồng vị với ∠${I('A')}₁ và ∠${I('B')}₂ kề bù với ∠${I('B')}₁. Số đo ∠${I('B')}₂ bằng bao nhiêu độ thì ${I('a')} ∥ ${I('b')}?`,ans:180-a,unit:'°',
    sol:`a ∥ b khi cặp góc đồng vị bằng nhau: ∠B₁ = ∠A₁ = ${a}°. Khi đó ∠B₂ = 180° − ∠B₁ = 180° − ${a}° = ${180-a}° (hai góc kề bù).`,chk:()=>true}});
LX('tl',7,9,'tl7r-9-sign','TH',r=>{const a=r.int(7,17)*5;if(a===90)return T.tl['tl7r-9-sign'].gen(r);const perp=r.chance(.5);
  return lxTL('Dấu hiệu nhận biết hai đường thẳng song song',[`Đường thẳng ${I('c')} cắt hai đường thẳng ${I('a')}, ${I('b')} lần lượt tại ${I('A')}, ${I('B')}. Biết ∠${I('A')}₁ = ${a}° và ∠${I('B')}₃ = ${a}°, trong đó ∠${I('A')}₁, ∠${I('B')}₃ là một cặp góc so le trong. Giải thích vì sao ${I('a')} ∥ ${I('b')}.`,
    perp?`Kẻ đường thẳng ${I('d')} vuông góc với ${I('c')} tại ${I('A')} và đường thẳng ${I('e')} vuông góc với ${I('c')} tại ${I('B')}. Hai đường thẳng ${I('d')} và ${I('e')} có song song với nhau không? Vì sao?`:`Gọi ∠${I('A')}₂ là góc kề bù với ∠${I('A')}₁ và ∠${I('A')}₃ là góc đối đỉnh với ∠${I('A')}₁. Tính ∠${I('A')}₂ và ∠${I('A')}₃.`],
    [[`∠A₁ = ∠B₃ = ${a}° và đây là một cặp góc so le trong.`,`Theo dấu hiệu nhận biết, a ∥ b.`],perp?[`d và e là hai đường thẳng phân biệt (đi qua hai điểm khác nhau A, B của c) cùng vuông góc với c.`,`Do đó d ∥ e.`]:[`∠A₂ = 180° − ${a}° = ${180-a}° (kề bù).`,`∠A₃ = ∠A₁ = ${a}° (đối đỉnh).`]],()=>true)});
/* Bài 11: Định lí và chứng minh định lí */
LX('tln',7,11,'t7r-11-vert','TH',r=>{const k=r.pick([2,3,4,5,8,9]),y=180/(k+1),x=k*y;
  return{kind:'tln',stem:`Hai đường thẳng ${I('xx′')} và ${I('yy′')} cắt nhau tại ${I('O')} sao cho ∠${I('xOy')} = ${k}∠${I('x′Oy')}. Tính số đo ∠${I('x′Oy′')} (đơn vị: độ).`,ans:x,unit:'°',
    sol:`∠${I('xOy')} và ∠${I('x′Oy')} kề bù nên ${k+1}∠${I('x′Oy')} = 180°, ∠${I('x′Oy')} = ${y}° và ∠${I('xOy')} = ${x}°. ∠${I('x′Oy′')} đối đỉnh với ∠${I('xOy')} nên ∠${I('x′Oy′')} = ${x}°.`,chk:()=>x+y===180}});
/* Bài 17: Thu thập và phân loại dữ liệu */
const L7_DT=[['cân nặng (kg) của các bạn trong lớp',0],['môn thể thao yêu thích',1],['mức độ yêu thích môn Toán (rất thích, thích, không thích)',2],['số anh chị em ruột',0],['nơi sinh',1],['kết quả học tập (Tốt, Khá, Đạt, Chưa đạt)',2],['chiều cao (cm)',0],['màu sắc yêu thích',1],['số giờ ngủ mỗi đêm',0],['phương tiện đến trường',1],['mức độ hài lòng với bữa ăn bán trú (rất hài lòng, hài lòng, không hài lòng)',2]];
LX('tl',7,17,'tl7r-17-type','TH',r=>{const S=lxPick(r,L7_DT,5);if(![0,1,2].every(k=>S.some(s=>s[1]===k)))return T.tl['tl7r-17-type'].gen(r);const n=x=>S.filter(s=>s[1]===x).map(s=>s[0]);
  return lxTL('Thu thập và phân loại dữ liệu',[`Bạn Hà điều tra các bạn trong lớp về: ${S.map(s=>s[0]).join('; ')}. Dữ liệu nào là số liệu, dữ liệu nào không phải là số?`,`Trong các dữ liệu không phải là số ở câu a, dữ liệu nào có thể sắp thứ tự?`],
    [[`Số liệu: ${n(0).join('; ')}.`,`Dữ liệu không phải là số: ${[...n(1),...n(2)].join('; ')}.`],[`Dữ liệu không là số, có thể sắp thứ tự: ${n(2).join('; ')}.`,`Các dữ liệu còn lại (${n(1).join('; ')}) không thể sắp thứ tự.`]],()=>true)});
LX('ds',7,17,'ds7r-17-valid','TH',r=>{const N=r.int(32,42),bad=r.chance(.5),a=r.int(8,14),b=r.int(5,10),c=r.int(4,8),d=N+(bad?r.int(2,5):0)-a-b-c,S=a+b+c+d;if(d<2||d===a)return T.ds['ds7r-17-valid'].gen(r);
  return mkDS(r,{stem:`Lớp 7A có ${N} học sinh. Bạn Minh hỏi tất cả các bạn trong lớp về môn thể thao yêu thích nhất (mỗi bạn chọn đúng một môn) và ghi lại: Bóng đá: ${a} bạn; Cầu lông: ${b} bạn; Bơi lội: ${c} bạn; Cờ vua: ${d} bạn. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Tổng số bạn trong kết quả ghi lại là ${S}.`,f:`Tổng số bạn trong kết quả ghi lại là ${S+2}.`,why:`${a} + ${b} + ${c} + ${d} = ${S}.`},
    bad?{t:`Kết quả ghi lại không hợp lí vì tổng số bạn lớn hơn sĩ số lớp.`,f:`Kết quả ghi lại hợp lí vì tổng số bạn bằng sĩ số lớp.`,why:`${S} &gt; ${N}.`}:{t:`Kết quả ghi lại hợp lí về số lượng vì tổng số bạn bằng sĩ số lớp.`,f:`Kết quả ghi lại không hợp lí vì tổng số bạn lớn hơn sĩ số lớp.`,why:`${S} = ${N}.`},
    {t:`Môn thể thao yêu thích là dữ liệu không phải là số.`,f:`Môn thể thao yêu thích là số liệu.`,why:`Tên môn thể thao không phải là số.`},
    {t:`Số bạn thích Bóng đá ${a>d?'nhiều':'ít'} hơn số bạn thích Cờ vua.`,f:`Số bạn thích Bóng đá ${a>d?'ít':'nhiều'} hơn số bạn thích Cờ vua.`,why:`${a} ${a>d?'&gt;':'&lt;'} ${d}.`}],chk:()=>bad?S>N:S===N})});
/* Bài 23: Đại lượng tỉ lệ nghịch */
LX('tln',7,23,'t7r-23-y','TH',r=>{const a=r.int(2,12),b=r.int(2,12),k=a*b,ds=l3Rng(2,k-1).filter(c=>k%c===0&&c!==a);if(!ds.length)return T.tln['t7r-23-y'].gen(r);const c=r.pick(ds);
  return{kind:'tln',stem:`Cho biết ${I('y')} tỉ lệ nghịch với ${I('x')} và khi ${I('x')} = ${a} thì ${I('y')} = ${b}. Tính giá trị của ${I('y')} khi ${I('x')} = ${c}.`,ans:k/c,unit:'',
    sol:`Hệ số tỉ lệ ${I('a')} = ${I('xy')} = ${a}·${b} = ${k}. Khi ${I('x')} = ${c} thì ${I('y')} = ${k} : ${c} = ${k/c}.`,chk:()=>k%c===0}});
LX('tln',7,23,'t7r-23-work','VD',r=>{const a=r.int(4,15),d=r.int(6,20),W=a*d,es=l3Rng(2,d-1).filter(e=>W%e===0);if(!es.length)return T.tln['t7r-23-work'].gen(r);const e=r.pick(es),m=W/e-a;
  return{kind:'tln',stem:`Một đội gồm ${a} công nhân (năng suất như nhau) làm xong một công việc trong ${d} ngày. Muốn làm xong công việc đó trong ${e} ngày thì cần thêm bao nhiêu công nhân (năng suất như nhau)?`,ans:m,unit:'công nhân',
    sol:`Số công nhân và số ngày làm là hai đại lượng tỉ lệ nghịch: số công nhân cần là ${a}·${d} : ${e} = ${W/e}. Cần thêm ${W/e} ${MINUS} ${a} = ${m} (công nhân).`,chk:()=>m>0}});
/* Bài 24: Biểu thức đại số */
LX('ds',7,24,'ds7r-24-rect','TH',r=>{const p=r.int(5,15),q=r.int(2,p-1);
  return mkDS(r,{stem:`Một hình chữ nhật có chiều dài ${I('x')} (cm) và chiều rộng ${I('y')} (cm). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Biểu thức biểu thị chu vi của hình chữ nhật là 2(${I('x')} + ${I('y')}).`,f:`Biểu thức biểu thị chu vi của hình chữ nhật là ${I('x')} + ${I('y')}.`,why:`Chu vi = 2·(chiều dài + chiều rộng).`},
    {t:`Biểu thức biểu thị diện tích của hình chữ nhật là ${I('xy')}.`,f:`Biểu thức biểu thị diện tích của hình chữ nhật là 2${I('xy')}.`,why:`Diện tích = chiều dài · chiều rộng.`},
    {t:`Khi ${I('x')} = ${p}, ${I('y')} = ${q} thì chu vi bằng ${2*(p+q)} cm.`,f:`Khi ${I('x')} = ${p}, ${I('y')} = ${q} thì chu vi bằng ${p+q} cm.`,why:`2(${p} + ${q}) = ${2*(p+q)}.`},
    {t:`Khi ${I('x')} = ${p}, ${I('y')} = ${q} thì diện tích bằng ${p*q} cm².`,f:`Khi ${I('x')} = ${p}, ${I('y')} = ${q} thì diện tích bằng ${p*q+p} cm².`,why:`${p}·${q} = ${p*q}.`}],chk:()=>true})});
/* Bài 26: Phép cộng và phép trừ đa thức một biến */
LX('tl',7,26,'tl7r-26-rect','TH',r=>{const c=r.int(1,4),a=c+r.int(1,4),b=r.int(1,9),d=r.int(1,9),k=r.int(2,6);/* b > d để chiều dài luôn lớn hơn chiều rộng với mọi x > 0 */if(b<=d)return T.tl['tl7r-26-rect'].gen(r);
  const L=polyH([a,b]),W=polyH([c,d]),P=polyH([2*(a+c),2*(b+d)]),H=polyH([a-c,b-d]),hv=(a-c)*k+b-d;if(hv<=0)return T.tl['tl7r-26-rect'].gen(r);
  return lxTL('Cộng, trừ đa thức một biến',[`Một mảnh vườn hình chữ nhật có chiều dài ${L} (m) và chiều rộng ${W} (m) với ${I('x')} > 0. Viết đa thức biểu thị chu vi của mảnh vườn.`,`Viết đa thức biểu thị hiệu giữa chiều dài và chiều rộng. Tính hiệu đó khi ${I('x')} = ${k}.`],
    [[`Chu vi = 2[(${L}) + (${W})] = 2(${polyH([a+c,b+d])})`,`= ${P} (m).`],[`(${L}) ${MINUS} (${W}) = ${H} (m).`,`Khi ${I('x')} = ${k}: ${a-c}·${k} ${b-d<0?MINUS:'+'} ${Math.abs(b-d)} = ${hv} (m).`]],()=>hv>0)});
/* Bài 27: Phép nhân đa thức một biến */
LX('ds',7,27,'ds7r-27-mul','TH',r=>{const a=r.int(2,9),b=r.int(2,9),c=r.int(2,9);if(a===b)return T.ds['ds7r-27-mul'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${I('x')}(${I('x')} + ${a}) = ${polyH([1,a,0])}.`,f:`${I('x')}(${I('x')} + ${a}) = ${polyH([1,0,a])}.`,why:`${I('x')}·${I('x')} + ${I('x')}·${a} = ${polyH([1,a,0])}.`},
    {t:`(${I('x')} + ${a})(${I('x')} ${MINUS} ${b}) = ${polyH([1,a-b,-a*b])}.`,f:`(${I('x')} + ${a})(${I('x')} ${MINUS} ${b}) = ${polyH([1,0,-a*b])}.`,why:`= ${I('x')}${sup(2)} ${MINUS} ${b}${I('x')} + ${a}${I('x')} ${MINUS} ${a*b} = ${polyH([1,a-b,-a*b])}.`},
    {t:`Đa thức (${I('x')}${sup(2)} + 1)(${I('x')}${sup(3)} ${MINUS} ${c}) có bậc 5.`,f:`Đa thức (${I('x')}${sup(2)} + 1)(${I('x')}${sup(3)} ${MINUS} ${c}) có bậc 6.`,why:`Hạng tử có bậc cao nhất là ${I('x')}${sup(2)}·${I('x')}${sup(3)} = ${I('x')}${sup(5)}.`},
    {t:`Hệ số tự do của đa thức (${I('x')} + ${a})(${I('x')} + ${c}) bằng ${a*c}.`,f:`Hệ số tự do của đa thức (${I('x')} + ${a})(${I('x')} + ${c}) bằng ${a+c===a*c?a*c+1:a+c}.`,why:`Hệ số tự do là ${a}·${c} = ${a*c}.`}],chk:()=>true})});
LX('tln',7,27,'t7r-27-solve','TH',r=>{const a=r.int(1,9),b=r.nz(-9,9),c=r.int(1,12);if(a+b===c||a===b)return T.tln['t7r-27-solve'].gen(r);const x=r.nz(-9,9),d=(a+b-c)*x+a*b;
  const bH=b<0?`${I('x')} ${MINUS} ${-b}`:`${I('x')} + ${b}`;
  return{kind:'tln',stem:`Tìm ${I('x')}, biết (${I('x')} + ${a})(${bH}) ${MINUS} ${I('x')}(${I('x')} + ${c}) = ${sg(d)}.`,ans:x,unit:'',
    sol:`Vế trái = ${polyH([1,a+b,a*b])} ${MINUS} ${polyH([1,c,0])} = ${polyH([a+b-c,a*b])}. Ta có ${polyH([a+b-c,a*b])} = ${sg(d)} nên ${I('x')} = ${sg(x)}.`,chk:()=>(a+b-c)*x+a*b===d}});
/* Bài 29: Làm quen với biến cố */
LX('nlc',7,29,'m7r-29-kind','NB',r=>{const a=r.int(3,8),b=r.int(2,7),k=r.int(0,2),E=[[`Lấy được viên bi màu vàng`,'biến cố không thể',`Trong túi không có viên bi màu vàng.`],[`Lấy được viên bi màu đỏ hoặc màu xanh`,'biến cố chắc chắn',`Trong túi chỉ có bi đỏ và bi xanh.`],[`Lấy được viên bi màu đỏ`,'biến cố ngẫu nhiên',`Có thể lấy được bi đỏ hoặc bi xanh.`]][k];
  return mkTxt(r,{stem:`Một túi có ${a} viên bi đỏ và ${b} viên bi xanh có cùng kích thước và khối lượng. Lấy ngẫu nhiên một viên bi từ túi. Biến cố “${E[0]}” là`,correct:E[1],wrongs:['biến cố chắc chắn','biến cố không thể','biến cố ngẫu nhiên','không phải là biến cố'].filter(x=>x!==E[1]),sol:`${E[2]} Vậy đây là ${E[1]}.`,chk:()=>true})});
LX('tl',7,29,'tl7r-29-dice','TH',r=>{const k=r.pick([3,4,5]),m=l3Rng(1,6).filter(x=>x%k===0);
  return lxTL('Làm quen với biến cố',[`Gieo một con xúc xắc. Xét các biến cố ${I('A')}: “Số chấm xuất hiện nhỏ hơn 7”; ${I('B')}: “Số chấm xuất hiện là 7”; ${I('C')}: “Số chấm xuất hiện chia hết cho ${k}”. Mỗi biến cố trên là biến cố chắc chắn, biến cố không thể hay biến cố ngẫu nhiên?`,`Liệt kê các kết quả làm cho biến cố ${I('C')} xảy ra.`],
    [[`${I('A')} là biến cố chắc chắn (mọi mặt đều có số chấm nhỏ hơn 7); ${I('B')} là biến cố không thể.`,`${I('C')} là biến cố ngẫu nhiên vì có thể xảy ra hoặc không xảy ra.`],[`Số chấm từ 1 đến 6 chia hết cho ${k}: ${m.join('; ')}.`,`Biến cố ${I('C')} xảy ra khi xuất hiện mặt ${m.join(' chấm hoặc mặt ')} chấm.`]],()=>m.length>0)});
/* Bài 30: Làm quen với xác suất của biến cố */
LX('ds',7,30,'ds7r-30-card','TH',r=>{const N=2*r.int(5,15),k=r.int(2,N-1);
  return mkDS(r,{stem:`Một hộp có ${N} tấm thẻ cùng loại, được đánh số 1; 2; …; ${N}. Rút ngẫu nhiên một tấm thẻ. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Xác suất rút được thẻ ghi số ${k} bằng ${fr(1,N)}.`,f:`Xác suất rút được thẻ ghi số ${k} bằng ${fr(k,N)}.`,why:`${N} thẻ có khả năng được rút như nhau, chỉ có một thẻ ghi số ${k}.`},
    {t:`Hai biến cố “Rút được thẻ ghi số chẵn” và “Rút được thẻ ghi số lẻ” đồng khả năng.`,f:`Biến cố “Rút được thẻ ghi số chẵn” có khả năng xảy ra cao hơn biến cố “Rút được thẻ ghi số lẻ”.`,why:`Có ${N/2} số chẵn và ${N/2} số lẻ.`},
    {t:`Xác suất của biến cố “Rút được thẻ ghi số chẵn” bằng ${fr(1,2)}.`,f:`Xác suất của biến cố “Rút được thẻ ghi số chẵn” bằng ${fr(1,N)}.`,why:`Hai biến cố chẵn, lẻ đồng khả năng và luôn có một biến cố xảy ra nên mỗi biến cố có xác suất ${fr(1,2)}.`},
    {t:`Xác suất của biến cố “Rút được thẻ ghi số lớn hơn ${N}” bằng 0.`,f:`Xác suất của biến cố “Rút được thẻ ghi số lớn hơn ${N}” bằng 1.`,why:`Đây là biến cố không thể.`}],chk:()=>N%2===0})});
/* Bài 34: Sự đồng quy của ba đường trung tuyến, ba đường phân giác */
LX('nlc',7,34,'m7r-34-gm','TH',r=>{const g=r.int(2,12)+r.pick([0,.5]),askAM=r.chance(.5),v=askAM?3*g:2*g;
  return mkNum(r,{stem:`Cho tam giác ${I('ABC')} có đường trung tuyến ${I('AM')} và trọng tâm ${I('G')}. Biết ${I('GM')} = ${fmt(g)} cm. Độ dài đoạn ${askAM?I('AM'):I('AG')} là`,correct:v,cands:askAM?[2*g,1.5*g,4*g,g]:[3*g,g,1.5*g,4*g],f:x=>fmt(x)+' cm',
    sol:`${I('AG')} = ${fr(2,3)}${I('AM')} nên ${I('AG')} = 2${I('GM')} = ${fmt(2*g)} cm${askAM?` và ${I('AM')} = 3${I('GM')} = ${fmt(3*g)} cm`:''}.`,chk:()=>true})});
LX('nlc',7,34,'m7r-34-bis','TH',r=>{const b=r.int(15,40),c=r.int(15,40);if(b+c>=85||b===c)return T.nlc['m7r-34-bis'].gen(r);const A=180-2*b-2*c;
  return mkNum(r,{stem:`Cho tam giác ${I('ABC')}, ${I('I')} là giao điểm của ba đường phân giác. Biết ∠${I('IBC')} = ${b}°, ∠${I('ICB')} = ${c}°. Số đo ∠${I('BAC')} là`,correct:A,cands:[180-b-c,2*(b+c),90-b-c,A/2,180-A],f:x=>x+'°',
    sol:`${I('BI')}, ${I('CI')} là phân giác nên ∠${I('ABC')} = ${2*b}°, ∠${I('ACB')} = ${2*c}°. ∠${I('BAC')} = 180° ${MINUS} ${2*b}° ${MINUS} ${2*c}° = ${A}°.`,chk:()=>A>0})});
/* Bài 35: Sự đồng quy của ba đường trung trực, ba đường cao */
LX('tln',7,35,'t7r-35-hbc','TH',r=>{const c=r.int(40,85);
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ba góc nhọn, ∠${I('ACB')} = ${c}°, ${I('H')} là trực tâm của tam giác. Tính số đo ∠${I('HBC')} (đơn vị: độ).`,ans:90-c,unit:'°',
    sol:`${I('H')} là trực tâm nên ${I('BH')} ⊥ ${I('AC')}. Gọi ${I('D')} là giao điểm của ${I('BH')} và ${I('AC')}; tam giác ${I('BDC')} vuông tại ${I('D')} nên ∠${I('HBC')} = 90° ${MINUS} ${c}° = ${90-c}°.`,chk:()=>true}});
LX('ds',7,35,'ds7r-35-right','TH',r=>{const m=r.int(3,12)+r.pick([0,.5]);
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('BC')} = ${fmt(2*m)} cm, ${I('M')} là trung điểm của ${I('BC')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Trực tâm của tam giác ${I('ABC')} là điểm ${I('A')}.`,f:`Trực tâm của tam giác ${I('ABC')} là điểm ${I('M')}.`,why:`${I('AB')} ⊥ ${I('AC')} nên hai đường cao ${I('BA')}, ${I('CA')} cắt nhau tại ${I('A')}.`},
    {t:`Đường cao kẻ từ đỉnh ${I('B')} của tam giác là ${I('BA')}.`,f:`Đường cao kẻ từ đỉnh ${I('B')} của tam giác là ${I('BM')}.`,why:`${I('BA')} ⊥ ${I('AC')}.`},
    {t:`Giao điểm ba đường trung trực của tam giác ${I('ABC')} là điểm ${I('M')}.`,f:`Giao điểm ba đường trung trực của tam giác ${I('ABC')} là điểm ${I('A')}.`,why:`Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền.`},
    {t:`${I('MA')} = ${fmt(m)} cm.`,f:`${I('MA')} = ${fmt(2*m)} cm.`,why:`${I('M')} cách đều ba đỉnh: ${I('MA')} = ${I('MB')} = ${I('MC')} = ${fmt(m)} cm.`}],chk:()=>true})});

/* ============================ LỚP 8 ============================ */
const l3Mo=(c,ex,ey)=>{const v=(ex?I('x')+(ex>1?sup(ex):''):'')+(ey?I('y')+(ey>1?sup(ey):''):'');return (c===1&&v?'':c===-1&&v?MINUS:sg(c))+v};
const l3XK=k=>k<0?`${I('x')} + ${-k}`:`${I('x')} ${MINUS} ${k}`;/* x − k */
/* Bài 1: Đơn thức */
LX('ds',8,1,'ds8r-1-like','TH',r=>{const m=r.int(1,4),n=r.int(1,4);if(m===n)return T.ds['ds8r-1-like'].gen(r);const a=r.nz(-9,9),b=r.nz(-9,9),c=r.nz(-9,9);if(a+b===0||Math.abs(a)===1)return T.ds['ds8r-1-like'].gen(r);
  const A=l3Mo(a,m,n),B=l3Mo(b,m,n),C=l3Mo(c,n,m);
  return mkDS(r,{stem:`Cho ba đơn thức ${I('A')} = ${A}; ${I('B')} = ${B}; ${I('C')} = ${C}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} và ${I('B')} là hai đơn thức đồng dạng.`,f:`${I('A')} và ${I('B')} không phải là hai đơn thức đồng dạng.`,why:`${I('A')}, ${I('B')} có hệ số khác 0 và cùng phần biến ${l3Mo(1,m,n)}.`},
    {t:`${I('A')} và ${I('C')} không phải là hai đơn thức đồng dạng.`,f:`${I('A')} và ${I('C')} là hai đơn thức đồng dạng.`,why:`Phần biến ${l3Mo(1,m,n)} và ${l3Mo(1,n,m)} khác nhau.`},
    {t:`${I('A')} + ${I('B')} = ${l3Mo(a+b,m,n)}.`,f:`${I('A')} + ${I('B')} = ${l3Mo(a+b,2*m,2*n)}.`,why:`Cộng hai đơn thức đồng dạng: cộng các hệ số, giữ nguyên phần biến.`},
    {t:`Bậc của đơn thức ${I('A')} là ${m+n}.`,f:`Bậc của đơn thức ${I('A')} là ${m*n===m+n?m+n+1:m*n}.`,why:`Bậc là tổng số mũ của các biến: ${m} + ${n} = ${m+n}.`}],chk:()=>true})});
/* Bài 7: Lập phương của một tổng, một hiệu */
LX('ds',8,7,'ds8r-7-cube','TH',r=>{const k=r.int(1,5),A=polyH([1,-3*k,3*k*k,-(k**3)]);
  return mkDS(r,{stem:`Cho biểu thức ${I('A')} = ${A}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} = (${l3XK(k)})${sup(3)}.`,f:`${I('A')} = (${I('x')} + ${k})${sup(3)}.`,why:`${A} = ${I('x')}${sup(3)} ${MINUS} 3·${I('x')}${sup(2)}·${k} + 3·${I('x')}·${k}${sup(2)} ${MINUS} ${k}${sup(3)} = (${l3XK(k)})${sup(3)}.`},
    {t:`Giá trị của ${I('A')} tại ${I('x')} = ${k+10} bằng 1000.`,f:`Giá trị của ${I('A')} tại ${I('x')} = ${k+10} bằng 100.`,why:`${I('A')} = (${k+10} ${MINUS} ${k})${sup(3)} = 10${sup(3)} = 1000.`},
    {t:`${I('A')} = 0 khi ${I('x')} = ${k}.`,f:`${I('A')} = 0 khi ${I('x')} = ${MINUS}${k}.`,why:`(${l3XK(k)})${sup(3)} = 0 ⟺ ${I('x')} = ${k}.`},
    {t:`(${k} ${MINUS} ${I('x')})${sup(3)} = ${MINUS}${I('A')}.`,f:`(${k} ${MINUS} ${I('x')})${sup(3)} = ${I('A')}.`,why:`${k} ${MINUS} ${I('x')} = ${MINUS}(${l3XK(k)}) nên (${k} ${MINUS} ${I('x')})${sup(3)} = ${MINUS}(${l3XK(k)})${sup(3)}.`}],chk:()=>true})});
/* Bài 9: Phân tích đa thức thành nhân tử */
LX('nlc',8,9,'m8r-9-cube','TH',r=>{const k=r.int(2,9),X=I('x'),ok=`${X}(${X} ${MINUS} ${k})(${X} + ${k})`;
  return mkTxt(r,{stem:`Phân tích đa thức ${polyH([1,0,-k*k,0])} thành nhân tử ta được`,correct:ok,wrongs:[`${X}(${X} ${MINUS} ${k})${sup(2)}`,`(${X} ${MINUS} ${k})(${X} + ${k})`,`${X}(${X}${sup(2)} ${MINUS} ${k})`,`${X}(${X} ${MINUS} ${k*k})(${X} + ${k*k})`],
    sol:`${polyH([1,0,-k*k,0])} = ${X}(${X}${sup(2)} ${MINUS} ${k*k}) = ${ok}.`,chk:()=>true})});
/* Bài 10: Tứ giác */
LX('tl',8,10,'tl8r-10-kite','VD',r=>{const a=r.int(50,130),c=r.int(40,120),bd=(360-a-c)/2;if(!Number.isInteger(bd)||a===c)return T.tl['tl8r-10-kite'].gen(r);
  return lxTL('Tứ giác',[`Cho tứ giác ${I('ABCD')} có ${I('AB')} = ${I('AD')}, ${I('CB')} = ${I('CD')}. Chứng minh ${I('AC')} là đường trung trực của đoạn thẳng ${I('BD')}.`,`Biết ∠${I('A')} = ${a}°, ∠${I('C')} = ${c}°. Tính ∠${I('B')} và ∠${I('D')}.`],
    [[`${I('AB')} = ${I('AD')} nên ${I('A')} thuộc đường trung trực của ${I('BD')}; ${I('CB')} = ${I('CD')} nên ${I('C')} thuộc đường trung trực của ${I('BD')}.`,`Vậy ${I('AC')} là đường trung trực của ${I('BD')}.`],
     [`ΔABC = ΔADC (c.c.c) nên ∠${I('B')} = ∠${I('D')}.`,`∠${I('B')} + ∠${I('D')} = 360° ${MINUS} ${a}° ${MINUS} ${c}° = ${2*bd}° nên ∠${I('B')} = ∠${I('D')} = ${bd}°.`]],()=>bd>0)});
LX('ds',8,10,'ds8r-10-def','NB',r=>{const a=r.int(60,120),b=r.int(60,120),c=r.int(50,110),d=360-a-b-c;if(d<30||d>170)return T.ds['ds8r-10-def'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`Tổng các góc của một tứ giác bằng 360°.`,f:`Tổng các góc của một tứ giác bằng 180°.`,why:`Định lí tổng các góc của tứ giác.`},
    {t:`Một tứ giác không thể có cả bốn góc nhọn.`,f:`Có tứ giác có cả bốn góc nhọn.`,why:`Bốn góc nhọn có tổng nhỏ hơn 4·90° = 360°.`},
    {t:`Hai đường chéo của tứ giác ${I('ABCD')} là ${I('AC')} và ${I('BD')}.`,f:`Hai đường chéo của tứ giác ${I('ABCD')} là ${I('AB')} và ${I('CD')}.`,why:`Đường chéo nối hai đỉnh không kề nhau.`},
    {t:`Tứ giác ${I('ABCD')} có ∠${I('A')} = ${a}°, ∠${I('B')} = ${b}°, ∠${I('C')} = ${c}° thì ∠${I('D')} = ${d}°.`,f:`Tứ giác ${I('ABCD')} có ∠${I('A')} = ${a}°, ∠${I('B')} = ${b}°, ∠${I('C')} = ${c}° thì ∠${I('D')} = ${d+10}°.`,why:`∠${I('D')} = 360° ${MINUS} ${a}° ${MINUS} ${b}° ${MINUS} ${c}° = ${d}°.`}],chk:()=>true})});
/* Bài 11: Hình thang cân */
LX('tln',8,11,'t8r-11-ratio','TH',r=>{const k=r.pick([2,3,4,5]),D=180/(k+1),A=k*D,askB=r.chance(.5);
  return{kind:'tln',stem:`Cho hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}) có ∠${I('A')} = ${k}∠${I('D')}. Tính số đo ∠${askB?I('B'):I('C')} (đơn vị: độ).`,ans:askB?A:D,unit:'°',
    sol:`${I('AB')} ∥ ${I('CD')} nên ∠${I('A')} + ∠${I('D')} = 180°, suy ra ${k+1}∠${I('D')} = 180°, ∠${I('D')} = ${D}°, ∠${I('A')} = ${A}°. Hình thang cân có ${askB?`∠${I('B')} = ∠${I('A')} = ${A}°`:`∠${I('C')} = ∠${I('D')} = ${D}°`}.`,chk:()=>A+D===180}});
LX('nlc',8,11,'m8r-11-diag','TH',r=>{const a=r.int(2,9),b=a+r.int(1,8);
  return mkNum(r,{stem:`Cho hình thang cân ${I('ABCD')} (${I('AB')} ∥ ${I('CD')}, ${I('AB')} &lt; ${I('CD')}) có hai đường chéo cắt nhau tại ${I('O')}. Biết ${I('OA')} = ${a} cm, ${I('OC')} = ${b} cm. Độ dài ${I('BD')} là`,correct:a+b,cands:[2*a,2*b,b-a,a*b],f:x=>x+' cm',
    sol:`Hai đường chéo của hình thang cân bằng nhau: ${I('BD')} = ${I('AC')} = ${I('OA')} + ${I('OC')} = ${a+b} (cm).`,chk:()=>true})});
/* Bài 12: Hình bình hành */
LX('nlc',8,12,'m8r-12-half','TH',r=>{const a=2*r.int(3,12),b=2*r.int(3,12);if(a===b)return T.nlc['m8r-12-half'].gen(r);
  return mkNum(r,{stem:`Cho hình bình hành ${I('ABCD')} có hai đường chéo ${I('AC')} = ${a} cm, ${I('BD')} = ${b} cm cắt nhau tại ${I('O')}. Tổng ${I('OA')} + ${I('OB')} bằng`,correct:(a+b)/2,cands:[a+b,a/2,b/2,(a+b)/4],f:x=>fmt(x)+' cm',
    sol:`Hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường: ${I('OA')} = ${a/2} cm, ${I('OB')} = ${b/2} cm. Tổng bằng ${(a+b)/2} cm.`,chk:()=>true})});
/* Bài 13: Hình chữ nhật */
LX('ds',8,13,'ds8r-13-rect','TH',r=>{const p=r.int(3,12),d=2*r.int(4,15);if(d/2===p||d<=p)return T.ds['ds8r-13-rect'].gen(r);
  return mkDS(r,{stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${p} cm, đường chéo ${I('AC')} = ${d} cm, hai đường chéo cắt nhau tại ${I('O')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('BD')} = ${d} cm.`,f:`${I('BD')} = ${d/2} cm.`,why:`Hai đường chéo của hình chữ nhật bằng nhau.`},
    {t:`${I('OB')} = ${d/2} cm.`,f:`${I('OB')} = ${d} cm.`,why:`${I('O')} là trung điểm của ${I('BD')}.`},
    {t:`Tam giác ${I('OAB')} cân tại ${I('O')}.`,f:`Tam giác ${I('OAB')} đều.`,why:`${I('OA')} = ${I('OB')} = ${d/2} cm ≠ ${I('AB')}.`},
    {t:`Hình bình hành có một góc vuông là hình chữ nhật.`,f:`Hình bình hành có hai cạnh kề bằng nhau là hình chữ nhật.`,why:`Dấu hiệu nhận biết hình chữ nhật.`,whyF:`Hình bình hành có hai cạnh kề bằng nhau là hình thoi, chưa chắc có góc vuông.`}],chk:()=>true})});
/* Bài 21: Phân thức đại số */
LX('tl',8,21,'tl8r-21-eq','TH',r=>{const k=r.int(1,9),X=I('x');
  return lxTL('Phân thức đại số',[`Tìm điều kiện xác định của phân thức ${I('P')} = ${fr(polyH([1,0,-k*k]),polyH([1,-k,0]))}.`,`Chứng tỏ rằng ${fr(polyH([1,0,-k*k]),polyH([1,-k,0]))} = ${fr(`${X} + ${k}`,X)} (với điều kiện ở câu a).`],
    [[`${polyH([1,-k,0])} = ${X}(${X} ${MINUS} ${k}) ≠ 0`,`⟺ ${X} ≠ 0 và ${X} ≠ ${k}.`],[`(${polyH([1,0,-k*k])})·${X} = ${polyH([1,0,-k*k,0])};`,`(${X} + ${k})(${polyH([1,-k,0])}) = ${X}(${X} + ${k})(${X} ${MINUS} ${k}) = ${polyH([1,0,-k*k,0])}. Hai tích bằng nhau nên hai phân thức bằng nhau.`]],()=>true)});
/* Bài 22: Tính chất cơ bản của phân thức đại số */
LX('ds',8,22,'ds8r-22-simp','TH',r=>{const k=r.int(1,9),a=r.int(2,7),b=r.int(2,7),X=I('x');if(a===b||gcd(a,b)>1)return T.ds['ds8r-22-simp'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau (giả sử các phân thức đều xác định):',items:[
    {t:`${fr(polyH([a,a*k]),polyH([b,b*k]))} = ${fr(a,b)}.`,f:`${fr(polyH([a,a*k]),polyH([b,b*k]))} = ${fr(a+k,b+k)}.`,why:`= ${fr(`${a}(${X} + ${k})`,`${b}(${X} + ${k})`)} = ${fr(a,b)}.`},
    {t:`${fr(polyH([1,0,-k*k]),`${X} + ${k}`)} = ${X} ${MINUS} ${k}.`,f:`${fr(polyH([1,0,-k*k]),`${X} + ${k}`)} = ${X} + ${k}.`,why:`${polyH([1,0,-k*k])} = (${X} ${MINUS} ${k})(${X} + ${k}).`},
    {t:`${fr(`${k} ${MINUS} ${X}`,`${X} ${MINUS} ${k}`)} = ${MINUS}1.`,f:`${fr(`${k} ${MINUS} ${X}`,`${X} ${MINUS} ${k}`)} = 1.`,why:`${k} ${MINUS} ${X} = ${MINUS}(${X} ${MINUS} ${k}).`},
    {t:`${fr(polyH([1,2*k,k*k]),`${X} + ${k}`)} = ${X} + ${k}.`,f:`${fr(polyH([1,2*k,k*k]),`${X} + ${k}`)} = ${X} + ${k*k}.`,why:`${polyH([1,2*k,k*k])} = (${X} + ${k})${sup(2)}.`}],chk:()=>true})});
/* Bài 23: Phép cộng và phép trừ phân thức đại số */
LX('ds',8,23,'ds8r-23-add','TH',r=>{const k=r.int(1,9),a=r.int(1,9),b=r.int(1,9),X=I('x'),xm=`${X} ${MINUS} ${k}`,xp=`${X} + ${k}`;
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau (giả sử các phân thức đều xác định):',items:[
    {t:`${fr(a,xp)} + ${fr(b,xp)} = ${fr(a+b,xp)}.`,f:`${fr(a,xp)} + ${fr(b,xp)} = ${fr(a+b,`2${X} + ${2*k}`)}.`,why:`Cộng hai phân thức cùng mẫu: cộng các tử, giữ nguyên mẫu.`},
    {t:`${fr(1,xm)} ${MINUS} ${fr(1,xp)} = ${fr(2*k,polyH([1,0,-k*k]))}.`,f:`${fr(1,xm)} ${MINUS} ${fr(1,xp)} = 0.`,why:`= ${fr(`(${xp}) ${MINUS} (${xm})`,polyH([1,0,-k*k]))} = ${fr(2*k,polyH([1,0,-k*k]))}.`},
    {t:`${fr(X,xm)} + ${fr(k,`${k} ${MINUS} ${X}`)} = 1.`,f:`${fr(X,xm)} + ${fr(k,`${k} ${MINUS} ${X}`)} = ${fr(xp,xm)}.`,why:`= ${fr(X,xm)} ${MINUS} ${fr(k,xm)} = ${fr(xm,xm)} = 1.`},
    {t:`Mẫu thức chung đơn giản nhất của ${fr(1,polyH([1,0,-k*k]))} và ${fr(1,xp)} là ${polyH([1,0,-k*k])}.`,f:`Mẫu thức chung đơn giản nhất của ${fr(1,polyH([1,0,-k*k]))} và ${fr(1,xp)} là (${polyH([1,0,-k*k])})(${xp}).`,why:`${polyH([1,0,-k*k])} = (${xm})(${xp}) đã chia hết cho ${xp}.`}],chk:()=>true})});
LX('tln',8,23,'t8r-23-val','TH',r=>{const k=r.int(1,9),t=r.nz(-12,12);if(t===k)return T.tln['t8r-23-val'].gen(r);const X=I('x'),xm=`${X} ${MINUS} ${k}`;
  return{kind:'tln',stem:`Rút gọn biểu thức ${I('P')} = ${fr(`${X}${sup(2)}`,xm)} ${MINUS} ${fr(k*k,xm)} rồi tính giá trị của ${I('P')} tại ${X} = ${sg(t)}.`,ans:t+k,unit:'',
    sol:`${I('P')} = ${fr(polyH([1,0,-k*k]),xm)} = ${fr(`(${xm})(${X} + ${k})`,xm)} = ${X} + ${k}. Tại ${X} = ${sg(t)}: ${I('P')} = ${sg(t+k)}.`,chk:()=>true}});
/* Bài 33: Hai tam giác đồng dạng */
LX('nlc',8,33,'m8r-33-sym','NB',r=>{const A=I('A'),B=I('B'),C=I('C'),M=I('M'),N=I('N'),P=I('P'),R=(x,y)=>fr(x,y);
  const okL=[`∠${B} = ∠${N}`,`∠${C} = ∠${P}`,`${R(I('AB'),I('MN'))} = ${R(I('AC'),I('MP'))}`,`${R(I('BC'),I('NP'))} = ${R(I('AB'),I('MN'))}`,`ΔBCA ∽ ΔNPM`],
        bad=[`∠${B} = ∠${P}`,`∠${A} = ∠${N}`,`${R(I('AB'),I('MN'))} = ${R(I('AC'),I('NP'))}`,`${R(I('AB'),I('NP'))} = ${R(I('BC'),I('MN'))}`,`ΔABC ∽ ΔPNM`,`${R(I('AB'),I('MP'))} = ${R(I('AC'),I('MN'))}`];
  const ok=r.pick(okL);
  return mkTxt(r,{stem:`Cho ΔABC ∽ ΔMNP. Khẳng định nào sau đây đúng?`,correct:ok,wrongs:lxPick(r,bad,3),sol:`ΔABC ∽ ΔMNP: ${A}, ${B}, ${C} lần lượt tương ứng với ${M}, ${N}, ${P}; các góc tương ứng bằng nhau, các cạnh tương ứng tỉ lệ: ${R(I('AB'),I('MN'))} = ${R(I('BC'),I('NP'))} = ${R(I('AC'),I('MP'))}.`,chk:()=>true})});
LX('tl',8,33,'tl8r-33-sides','TH',r=>{const [m,n]=r.pick([[1,2],[2,1],[3,2],[2,3],[3,1],[1,3],[4,3],[3,4]]);let u,v,w;do{u=n*r.int(2,8);v=n*r.int(2,8);w=n*r.int(2,8)}while(u+v<=w||v+w<=u||u+w<=v||new Set([u,v,w]).size<3);
  const s=x=>x*m/n,k=Q(n,m);
  return lxTL('Hai tam giác đồng dạng',[`Cho ΔABC ∽ ΔDEF, biết ${I('AB')} = ${u} cm, ${I('BC')} = ${v} cm, ${I('CA')} = ${w} cm và ${I('DE')} = ${s(u)} cm. Tìm tỉ số đồng dạng của ΔABC so với ΔDEF.`,`Tính độ dài các cạnh ${I('EF')}, ${I('FD')}.`],
    [[`Tỉ số đồng dạng ${I('k')} = ${fr(I('AB'),I('DE'))} = ${fr(u,s(u))}`,`= ${qh(k)}.`],[`${fr(I('BC'),I('EF'))} = ${qh(k)} nên ${I('EF')} = ${v}·${qh(Q(m,n))} = ${s(v)} (cm);`,`${fr(I('CA'),I('FD'))} = ${qh(k)} nên ${I('FD')} = ${w}·${qh(Q(m,n))} = ${s(w)} (cm).`]],()=>Number.isInteger(s(v))&&Number.isInteger(s(w)))});
LX('ds',8,33,'ds8r-33-ratio','TH',r=>{const k=r.pick([2,3,4,Q(1,2),Q(1,3),Q(2,3),Q(3,2)].map(x=>Array.isArray(x)?x:[x,1])),d=k[0]*k[1]*r.int(1,4),ab=d*k[0]/k[1];
  return mkDS(r,{stem:`Cho ΔABC ∽ ΔDEF theo tỉ số đồng dạng ${qh(k)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`ΔDEF ∽ ΔABC theo tỉ số đồng dạng ${qh(Q(k[1],k[0]))}.`,f:`ΔDEF ∽ ΔABC theo tỉ số đồng dạng ${qh(k)}.`,why:`Nếu ΔABC ∽ ΔDEF theo tỉ số ${I('k')} thì ΔDEF ∽ ΔABC theo tỉ số ${fr(1,I('k'))}.`},
    {t:`∠${I('C')} = ∠${I('F')}.`,f:`∠${I('C')} = ∠${I('E')}.`,why:`${I('C')} tương ứng với ${I('F')}.`},
    {t:`Nếu ${I('DE')} = ${d} cm thì ${I('AB')} = ${fmt(ab)} cm.`,f:`Nếu ${I('DE')} = ${d} cm thì ${I('AB')} = ${fmt(d*k[1]/k[0])} cm.`,why:`${fr(I('AB'),I('DE'))} = ${qh(k)} nên ${I('AB')} = ${d}·${qh(k)} = ${fmt(ab)} (cm).`},
    {t:`ΔABC ∽ ΔABC theo tỉ số đồng dạng 1.`,f:`ΔABC không đồng dạng với chính nó.`,why:`Mỗi tam giác đồng dạng với chính nó theo tỉ số 1.`}],chk:()=>k[0]!==k[1]})});

/* ============================ LỚP 9 ============================ */
/* Bài 1: Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn */
LX('tln',9,1,'t9r-1-count','VD',r=>{const k=r.int(2,5),N=r.int(15,40),v=Math.floor((N-1)/k);
  return{kind:'tln',stem:`Phương trình ${I('x')} + ${k}${I('y')} = ${N} có bao nhiêu nghiệm (${I('x')}; ${I('y')}) với ${I('x')}, ${I('y')} là các số nguyên dương?`,ans:v,unit:'',
    sol:`${I('x')} = ${N} ${MINUS} ${k}${I('y')} ≥ 1 ⟺ ${I('y')} ≤ ${soThuong(N-1,k)}. Với mỗi số nguyên dương ${I('y')} từ 1 đến ${v} có đúng một ${I('x')} nguyên dương. Có ${v} nghiệm.`,chk:()=>v>0}});
LX('tl',9,1,'tl9r-1-gen','TH',r=>{const m=r.nz(-3,3),x0=r.nz(-6,6),n=-m*x0,b=r.pick([1,-1,2,-2]),a=-m*b,c=n*b;if(n===0)return T.tl['tl9r-1-gen'].gen(r);
  const eq=`${l2Lin([a,b],['x','y'])} = ${sg(c)}`,yh=l2Lin([m,n],['x','']);
  return lxTL('Phương trình bậc nhất hai ẩn',[`Viết nghiệm tổng quát của phương trình ${eq}.`,`Đường thẳng biểu diễn tập nghiệm của phương trình trên cắt hai trục toạ độ tại những điểm nào?`],
    [[`${eq} ⟺ ${I('y')} = ${yh}.`,`Nghiệm tổng quát: (${I('x')}; ${yh}) với ${I('x')} ∈ ℝ.`],[`Cho ${I('x')} = 0 được ${I('y')} = ${sg(n)}: điểm (0; ${sg(n)}) trên trục ${I('Oy')}.`,`Cho ${I('y')} = 0 được ${I('x')} = ${sg(x0)}: điểm (${sg(x0)}; 0) trên trục ${I('Ox')}.`]],()=>a*x0+b*0===c&&b*n===c)});
/* Bài 3: Giải bài toán bằng cách lập hệ phương trình */
LX('tln',9,3,'t9r-3-digits','VD',r=>{const a=r.int(2,9),b=r.int(1,a-1),s=a+b,d=9*(a-b);
  return{kind:'tln',stem:`Tìm số tự nhiên có hai chữ số, biết tổng các chữ số của nó bằng ${s} và nếu đổi chỗ hai chữ số thì được số mới nhỏ hơn số ban đầu ${d} đơn vị.`,ans:10*a+b,unit:'',
    sol:`Gọi số cần tìm là ${I('ab')} (chữ số hàng chục ${I('a')}, hàng đơn vị ${I('b')}). Ta có ${I('a')} + ${I('b')} = ${s} và (10${I('a')} + ${I('b')}) ${MINUS} (10${I('b')} + ${I('a')}) = ${d} ⟺ ${I('a')} ${MINUS} ${I('b')} = ${a-b}. Giải hệ được ${I('a')} = ${a}, ${I('b')} = ${b}. Số cần tìm là ${10*a+b}.`,chk:()=>b>0}});
/* Bài 4: Phương trình quy về phương trình bậc nhất một ẩn */
LX('nlc',9,4,'m9r-4-frac','VD',r=>{const x=r.nz(-8,8),p=r.nz(-6,6),q=r.nz(-6,6);if(new Set([x,p,q]).size<3)return T.nlc['m9r-4-frac'].gen(r);const g=gcd(x-p,x-q),a=(x-p)/g,b=(x-q)/g;if(a===b)return T.nlc['m9r-4-frac'].gen(r);
  return mkNum(r,{stem:`Nghiệm của phương trình ${fr(sg(a),l3XK(p))} = ${fr(sg(b),l3XK(q))} là`,correct:x,cands:[p,q,-x,x+1,x-1],ok:()=>true,f:v=>`${I('x')} = ${sg(v)}`,
    sol:`Điều kiện ${I('x')} ≠ ${sg(p)}, ${I('x')} ≠ ${sg(q)}. Khử mẫu: ${sg(a)}(${l3XK(q)}) = ${sg(b)}(${l3XK(p)}) ⟺ ${sg(a-b)}${I('x')} = ${sg(a*q-b*p)} ⟺ ${I('x')} = ${sg(x)} (thoả mãn).`,chk:()=>a*(x-q)===b*(x-p)})});
/* Bài 7: Căn bậc hai và căn thức bậc hai */
LX('ds',9,7,'ds9r-7-cond','TH',r=>{const a=r.int(2,5),m=r.nz(-6,6),k=r.int(1,9),c=r.int(1,9),X=I('x');
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${rt(l2Lin([a,a*m],['x','']))} xác định khi ${X} ≥ ${sg(-m)}.`,f:`${rt(l2Lin([a,a*m],['x','']))} xác định khi ${X} ≥ ${sg(m)}.`,why:`${a}${X} ${m<0?MINUS:'+'} ${Math.abs(a*m)} ≥ 0 ⟺ ${X} ≥ ${sg(-m)}.`},
    {t:`${rt(`${k} ${MINUS} ${X}`)} xác định khi ${X} ≤ ${k}.`,f:`${rt(`${k} ${MINUS} ${X}`)} xác định khi ${X} ≥ ${k}.`,why:`${k} ${MINUS} ${X} ≥ 0 ⟺ ${X} ≤ ${k}.`},
    {t:`${rt(`${X}${sup(2)} + ${c}`)} xác định với mọi số thực ${X}.`,f:`${rt(`${X}${sup(2)} + ${c}`)} chỉ xác định khi ${X} ≥ 0.`,why:`${X}${sup(2)} + ${c} &gt; 0 với mọi ${X}.`},
    {t:`${rt(`(${X} ${MINUS} ${k})${sup(2)}`)} = |${X} ${MINUS} ${k}| với mọi số thực ${X}.`,f:`${rt(`(${X} ${MINUS} ${k})${sup(2)}`)} = ${X} ${MINUS} ${k} với mọi số thực ${X}.`,why:`${rt(`${I('A')}${sup(2)}`)} = |${I('A')}|; chẳng hạn ${X} = 0 cho ${rt(`${k*k}`)} = ${k} ≠ ${MINUS}${k}.`}],chk:()=>true})});
LX('tl',9,7,'tl9r-7-simp','TH',r=>{const a=r.int(2,6),d=r.pick([1,2,3,-1,-2]),b=a*a+d,k=r.int(1,9),X=I('x');if(b<2||[4,9,16,25].some(s=>b%s===0))return T.tl['tl9r-7-simp'].gen(r);const big=a*a>b;
  return lxTL('Căn thức bậc hai',[`Tính ${rt(`(${a} ${MINUS} ${rt(b)})${sup(2)}`)}.`,`Rút gọn biểu thức ${I('A')} = ${rt(polyH([1,-2*k,k*k]))} + ${X} với ${X} &lt; ${k}.`],
    [[`${rt(`(${a} ${MINUS} ${rt(b)})${sup(2)}`)} = |${a} ${MINUS} ${rt(b)}|; vì ${a}${sup(2)} = ${a*a} ${big?'&gt;':'&lt;'} ${b} nên ${a} ${big?'&gt;':'&lt;'} ${rt(b)}.`,`Do đó kết quả bằng ${big?`${a} ${MINUS} ${rt(b)}`:`${rt(b)} ${MINUS} ${a}`}.`],
     [`${rt(polyH([1,-2*k,k*k]))} = ${rt(`(${X} ${MINUS} ${k})${sup(2)}`)} = |${X} ${MINUS} ${k}| = ${k} ${MINUS} ${X} (vì ${X} &lt; ${k}).`,`${I('A')} = ${k} ${MINUS} ${X} + ${X} = ${k}.`]],()=>true)});
/* Bài 21: Giải bài toán bằng cách lập phương trình */
LX('nlc',9,21,'m9r-21-area','TH',r=>{const w=r.int(5,20),d=r.int(2,9),S=w*(w+d),X=I('x');
  return mkTxt(r,{stem:`Một mảnh vườn hình chữ nhật có chiều dài hơn chiều rộng ${d} m và diện tích bằng ${S} m². Gọi ${X} (m) là chiều rộng của mảnh vườn (${X} &gt; 0). Phương trình nào sau đây đúng?`,correct:`${X}(${X} + ${d}) = ${S}`,wrongs:[`${X}(${X} ${MINUS} ${d}) = ${S}`,`2(2${X} + ${d}) = ${S}`,`${X}${sup(2)} + ${d} = ${S}`,`(${X} + ${d})${sup(2)} = ${S}`],
    sol:`Chiều dài là ${X} + ${d} (m); diện tích ${X}(${X} + ${d}) = ${S}. (Giải ra ${X} = ${w}.)`,giai:[`Chiều rộng là x (m), chiều dài hơn chiều rộng ${d} m nên bằng x + ${d} (m).`,`Diện tích bằng chiều rộng nhân chiều dài: x(x + ${d}) = ${S}.`],chk:()=>w*(w+d)===S})});
/* Bài 22: Bảng tần số và biểu đồ tần số */
const l9Raw=r=>{const V=[5,6,7,8,9,10];for(;;){const c=V.map(()=>r.int(1,6));const n=c.reduce((a,b)=>a+b,0),mx=Math.max(...c);if(n>=18&&n<=24&&c.filter(x=>x===mx).length===1){const L=[];V.forEach((v,i)=>{for(let j=0;j<c[i];j++)L.push(v)});return{V,c,n,L:r.shuffle(L),mode:V[c.indexOf(mx)]}}}};
LX('tl',9,22,'tl9r-22-raw','TH',r=>{const D=l9Raw(r),ge=D.c.slice(3).reduce((a,b)=>a+b,0);
  return lxTL('Bảng tần số',[`Điểm kiểm tra môn Toán của ${D.n} học sinh được ghi lại như sau: ${D.L.join('; ')}. Lập bảng tần số của mẫu số liệu.`,`Điểm nào có tần số lớn nhất? Có bao nhiêu học sinh đạt từ 8 điểm trở lên?`],
    [[`Các giá trị khác nhau: 5; 6; 7; 8; 9; 10, cỡ mẫu ${D.n}.`,`Bảng tần số: ${D.V.map((v,i)=>`điểm ${v}: ${D.c[i]}`).join('; ')}.`],[`Điểm ${D.mode} có tần số lớn nhất (${Math.max(...D.c)}).`,`Số học sinh đạt từ 8 điểm: ${D.c.slice(3).join(' + ')} = ${ge}.`]],()=>true)});
LX('ds',9,22,'ds9r-22-raw','TH',r=>{const D=l9Raw(r),i=r.int(0,5),mx=Math.max(...D.c);
  return mkDS(r,{stem:`Điểm kiểm tra môn Toán của một nhóm học sinh được ghi lại như sau: ${D.L.join('; ')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Cỡ mẫu bằng ${D.n}.`,f:`Cỡ mẫu bằng 6.`,why:`Có ${D.n} giá trị được ghi lại.`},
    {t:`Tần số của điểm ${D.V[i]} là ${D.c[i]}.`,f:`Tần số của điểm ${D.V[i]} là ${D.c[i]+1}.`,why:`Điểm ${D.V[i]} xuất hiện ${D.c[i]} lần.`},
    {t:`Điểm ${D.mode} có tần số lớn nhất.`,f:`Điểm ${D.V[(D.V.indexOf(D.mode)+1)%6]} có tần số lớn nhất.`,why:`Điểm ${D.mode} xuất hiện ${mx} lần, nhiều nhất.`},
    {t:`Mẫu số liệu có 6 giá trị khác nhau.`,f:`Mẫu số liệu có ${D.n} giá trị khác nhau.`,why:`Các giá trị khác nhau: 5; 6; 7; 8; 9; 10.`}],chk:()=>true})});

/* ============================ LỚP 10 ============================ */
const l3V=s=>vc(I(s));
/* Bài 1: Mệnh đề */
const L10_IMP=[['Tứ giác ABCD là hình vuông','Tứ giác ABCD có bốn góc vuông',0,'tứ giác có bốn góc vuông là hình chữ nhật, chưa chắc là hình vuông'],['Số tự nhiên n chia hết cho 6','Số tự nhiên n chia hết cho 3',0,'n = 9 chia hết cho 3 nhưng không chia hết cho 6'],
  ['Tam giác ABC đều','Tam giác ABC có ba góc bằng nhau',1,'tam giác có ba góc bằng nhau thì ba cạnh bằng nhau'],['Hai số thực a, b bằng nhau','a² = b²',0,'a = 1, b = −1 có a² = b² nhưng a ≠ b'],
  ['Tam giác ABC vuông tại A','BC² = AB² + AC²',1,'đó là định lí Pythagore đảo'],['Số thực x lớn hơn 2','x² > 4',0,'x = −3 có x² = 9 > 4 nhưng x < 2'],['Số tự nhiên n có chữ số tận cùng là 0','Số tự nhiên n chia hết cho 5',0,'n = 15 chia hết cho 5 nhưng tận cùng là 5']];
const l3Lc=s=>/^\p{Lu}\p{Ll}/u.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s;
LX('tl',10,1,'tl10r-1-conv','TH',r=>{const [P,Qm,cv,why]=r.pick(L10_IMP);
  return lxTL('Mệnh đề đảo, điều kiện cần, điều kiện đủ',[`Cho mệnh đề “Nếu ${l3Lc(P)} thì ${l3Lc(Qm)}”. Phát biểu mệnh đề đảo của mệnh đề trên và xét tính đúng sai của mệnh đề đảo.`,`Phát biểu mệnh đề đã cho bằng cách sử dụng khái niệm “điều kiện cần”, “điều kiện đủ”.`],
    [[`Mệnh đề đảo: “Nếu ${l3Lc(Qm)} thì ${l3Lc(P)}”.`,`Mệnh đề đảo ${cv?'đúng':'sai'} vì ${why}.`],[`“${P} là điều kiện đủ để ${l3Lc(Qm)}”.`,`“${Qm} là điều kiện cần để ${l3Lc(P)}”.`]],()=>true)});
/* Bài 3: Bất phương trình bậc nhất hai ẩn */
LX('tln',10,3,'t10r-3-budget','TH',r=>{const a=r.pick([3,4,5,6,8]),b=r.pick([7,9,10,12,15]),T0=10*r.int(10,25),y=r.int(2,Math.floor(T0/b/2)),v=Math.floor((T0-b*y)/a);
  return{kind:'tln',stem:`Bạn An có ${T0} nghìn đồng để mua ${I('x')} chiếc bút (giá ${a} nghìn đồng một chiếc) và ${I('y')} quyển vở (giá ${b} nghìn đồng một quyển), ta có bất phương trình ${a}${I('x')} + ${b}${I('y')} ≤ ${T0}. Nếu An mua ${y} quyển vở thì có thể mua được nhiều nhất bao nhiêu chiếc bút?`,ans:v,unit:'chiếc',
    sol:`Thay ${I('y')} = ${y}: ${a}${I('x')} + ${b*y} ≤ ${T0} ⟺ ${I('x')} ≤ ${soThuong(T0-b*y,a)}. Số bút là số tự nhiên nên nhiều nhất ${v} chiếc.`,chk:()=>v>0}});
/* Bài 7: Các khái niệm mở đầu */
LX('ds',10,7,'ds10r-7-sq','TH',r=>{const a=r.int(2,9);
  return mkDS(r,{stem:`Cho hình vuông ${I('ABCD')} cạnh ${a}, tâm ${I('O')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`|${l3V('AC')}| = ${a}${rt(2)}.`,f:`|${l3V('AC')}| = ${2*a}.`,why:`|${l3V('AC')}| = ${I('AC')} = ${a}${rt(2)} (đường chéo hình vuông).`},
    {t:`${l3V('AB')} = ${l3V('DC')}.`,f:`${l3V('AB')} = ${l3V('CD')}.`,why:`${l3V('AB')}, ${l3V('DC')} cùng hướng và cùng độ dài; ${l3V('CD')} ngược hướng với ${l3V('AB')}.`},
    {t:`${l3V('AO')} = ${l3V('OC')}.`,f:`${l3V('AO')} = ${l3V('CO')}.`,why:`${I('O')} là trung điểm ${I('AC')}: ${l3V('AO')}, ${l3V('OC')} cùng hướng, cùng độ dài.`},
    {t:`Hai vectơ ${l3V('AB')} và ${l3V('CD')} cùng phương, ngược hướng.`,f:`Hai vectơ ${l3V('AB')} và ${l3V('CD')} cùng hướng.`,why:`${I('AB')} ∥ ${I('CD')}, ${l3V('AB')} và ${l3V('CD')} ngược hướng.`}],chk:()=>true})});
/* Bài 8: Tổng và hiệu của hai vectơ */
LX('tln',10,8,'t10r-8-sub','TH',r=>{const a=r.int(3,15),b=r.int(3,15);if(a===b)return T.tln['t10r-8-sub'].gen(r);
  return{kind:'tln',stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}. Tính |${l3V('AB')} ${MINUS} ${l3V('AC')}|.`,ans:b,unit:'',
    sol:`${l3V('AB')} ${MINUS} ${l3V('AC')} = ${l3V('CB')} (quy tắc hiệu) nên |${l3V('AB')} ${MINUS} ${l3V('AC')}| = ${I('CB')} = ${I('AD')} = ${b}.`,chk:()=>true}});
LX('tl',10,8,'tl10r-8-prove','TH',r=>{const [A,B,C,D,E,F]=lxPick(r,['A','B','C','D','E','F','M','N','P','Q'],6),s=(x,y)=>l3V(x+y);
  return lxTL('Tổng và hiệu của hai vectơ',[`Cho sáu điểm ${I(A)}, ${I(B)}, ${I(C)}, ${I(D)}, ${I(E)}, ${I(F)}. Chứng minh rằng ${s(A,D)} + ${s(B,E)} + ${s(C,F)} = ${s(A,E)} + ${s(B,F)} + ${s(C,D)}.`,`Cho hình bình hành ${I('ABCD')} tâm ${I('O')}. Chứng minh rằng ${l3V('OA')} + ${l3V('OB')} + ${l3V('OC')} + ${l3V('OD')} = ${vc('0')}.`],
    [[`${s(A,D)} = ${s(A,E)} + ${s(E,D)}; ${s(B,E)} = ${s(B,F)} + ${s(F,E)}; ${s(C,F)} = ${s(C,D)} + ${s(D,F)}.`,`Cộng vế: vế trái = ${s(A,E)} + ${s(B,F)} + ${s(C,D)} + (${s(E,D)} + ${s(D,F)} + ${s(F,E)}) mà ${s(E,D)} + ${s(D,F)} + ${s(F,E)} = ${s(E,E)} = ${vc('0')}.`],
     [`${I('O')} là trung điểm ${I('AC')} và ${I('BD')} nên ${l3V('OA')} + ${l3V('OC')} = ${vc('0')}, ${l3V('OB')} + ${l3V('OD')} = ${vc('0')}.`,`Cộng lại được điều phải chứng minh.`]],()=>true)});
/* Bài 10: Vectơ trong mặt phẳng toạ độ */
LX('tl',10,10,'tl10r-10-pg','TH',r=>{const A=[r.int(-5,5),r.int(-5,5)],B=[r.int(-5,5),r.int(-5,5)],C=[r.int(-5,5),r.int(-5,5)],u=[B[0]-A[0],B[1]-A[1]],v=[C[0]-A[0],C[1]-A[1]],cr=u[0]*v[1]-u[1]*v[0];
  if(!cr)return T.tl['tl10r-10-pg'].gen(r);const D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]],P=p=>l2Pt(...p);
  return lxTL('Toạ độ của vectơ',[`Trong mặt phẳng toạ độ ${I('Oxy')}, cho ba điểm ${I('A')}${P(A)}, ${I('B')}${P(B)}, ${I('C')}${P(C)}. Tìm toạ độ các vectơ ${l3V('AB')}, ${l3V('AC')} và chứng tỏ ba điểm ${I('A')}, ${I('B')}, ${I('C')} không thẳng hàng.`,`Tìm toạ độ điểm ${I('D')} sao cho ${I('ABCD')} là hình bình hành.`],
    [[`${l3V('AB')} = ${P(u)}, ${l3V('AC')} = ${P(v)}.`,`Vì ${sg(u[0])}·${v[1]<0?`(${sg(v[1])})`:v[1]} ≠ ${sg(u[1])}·${v[0]<0?`(${sg(v[0])})`:v[0]} nên hai vectơ không cùng phương: ${I('A')}, ${I('B')}, ${I('C')} không thẳng hàng.`],
     [`${I('ABCD')} là hình bình hành ⟺ ${l3V('AD')} = ${l3V('BC')} = ${P([C[0]-B[0],C[1]-B[1]])}.`,`${I('D')}${P(D)}.`]],()=>true)});
/* Bài 18: Phương trình quy về phương trình bậc hai */
LX('tln',10,18,'t10r-18-lin','TH',r=>{const s=r.int(-3,4),r1=r.int(-s,8),r2=r.int(-12,-s-1),p=2*s+r1+r2,q=s*s-r1*r2;if(p===0||r1===r2)return T.tln['t10r-18-lin'].gen(r);
  const L=l2Lin([p,q],['x','']),R=l2Lin([1,s],['x','']);
  return{kind:'tln',stem:`Giải phương trình ${rt(L)} = ${R}.`,ans:r1,unit:'',
    sol:`Điều kiện ${R} ≥ 0. Bình phương hai vế: ${L} = (${R})${sup(2)} ⟺ ${polyH([1,2*s-p,s*s-q])} = 0 ⟺ ${I('x')} = ${sg(r1)} hoặc ${I('x')} = ${sg(r2)}. Chỉ ${I('x')} = ${sg(r1)} thoả mãn ${R} ≥ 0. Nghiệm: ${I('x')} = ${sg(r1)}.`,chk:()=>p*r1+q===(r1+s)**2&&r1+s>=0&&r2+s<0}});
/* Bài 23: Quy tắc đếm */
LX('nlc',10,23,'m10r-23-menu','TH',r=>{const a=r.int(3,7),b=r.int(2,5),c=r.int(2,5);
  return mkNum(r,{stem:`Thực đơn của một nhà hàng có ${a} món chính, ${b} món tráng miệng và ${c} loại đồ uống. Một thực khách chọn một món chính, một món tráng miệng và một loại đồ uống. Số cách chọn là`,correct:a*b*c,cands:[a+b+c,a*b+c,a+b*c,a*b],f:nv,
    sol:`Chọn lần lượt ba công đoạn: ${a}, ${b}, ${c} cách. Theo quy tắc nhân có ${a}·${b}·${c} = ${a*b*c} cách.`,chk:()=>true})});

/* ============================ LỚP 11 ============================ */
/* Bài 8: Mẫu số liệu ghép nhóm */
const l11Grp=r=>{const lo=r.pick([20,30,40,50,150,155,160]),w=r.pick([2,5,10]),k=r.int(4,5),f=[];for(let i=0;i<k;i++)f.push(r.int(2,12));const mx=Math.max(...f);if(f.filter(x=>x===mx).length>1)return l11Grp(r);
  return{lo,w,k,f,n:f.reduce((a,b)=>a+b,0),G:f.map((_,i)=>`[${lo+i*w}; ${lo+(i+1)*w})`),im:f.indexOf(mx)}};
LX('ds',11,8,'ds11r-8-tab','TH',r=>{const D=l11Grp(r),c2=D.lo+1.5*D.w,H=D.lo>=150; /* lo ≥ 150 là số đo chiều cao (cm), không phải thời gian */
  return mkDS(r,{stem:`${H?'Chiều cao (cm) của một nhóm học sinh':'Thời gian (phút) hoàn thành một bài tập của một nhóm học sinh'} được cho trong bảng sau:${tableHTML([H?'Chiều cao (cm)':'Thời gian (phút)',...D.G],[['Số học sinh',...D.f]])}Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Cỡ mẫu bằng ${D.n}.`,f:`Cỡ mẫu bằng ${D.k}.`,why:`${D.f.join(' + ')} = ${D.n}.`},
    {t:`Độ dài mỗi nhóm bằng ${D.w}.`,f:`Độ dài mỗi nhóm bằng ${D.w*D.k}.`,why:`${D.lo+D.w} ${MINUS} ${D.lo} = ${D.w}.`},
    {t:`Giá trị đại diện của nhóm ${D.G[1]} là ${fmt(c2)}.`,f:`Giá trị đại diện của nhóm ${D.G[1]} là ${D.lo+D.w}.`,why:`Giá trị đại diện là trung điểm: (${D.lo+D.w} + ${D.lo+2*D.w}) : 2 = ${fmt(c2)}.`},
    {t:`Nhóm ${D.G[D.im]} có tần số lớn nhất.`,f:`Nhóm ${D.G[(D.im+1)%D.k]} có tần số lớn nhất.`,why:`Nhóm ${D.G[D.im]} có tần số ${D.f[D.im]}, lớn nhất.`}],chk:()=>true})});
LX('tl',11,8,'tl11r-8-group','TH',r=>{const lo=r.pick([10,20,30,40]),w=r.pick([5,10]),k=4;let f;do{f=[0,0,0,0].map(()=>r.int(2,7))}while(new Set(f).size<4);
  const L=[];f.forEach((c,i)=>{for(let j=0;j<c;j++)L.push(lo+i*w+r.int(0,w-1))});const n=L.length,im=f.indexOf(Math.max(...f)),G=f.map((_,i)=>`[${lo+i*w}; ${lo+(i+1)*w})`);
  return lxTL('Mẫu số liệu ghép nhóm',[`Số cân nặng (kg) hàng hoá mỗi đơn của ${n} đơn hàng được ghi lại như sau: ${r.shuffle(L).join('; ')}. Ghép các số liệu trên thành ${k} nhóm ${G.join(', ')} và lập bảng tần số ghép nhóm.`,`Nhóm nào có tần số lớn nhất? Tìm giá trị đại diện của nhóm đó.`],
    [[`Đếm số giá trị thuộc mỗi nhóm.`,`Bảng tần số ghép nhóm: ${G.map((g,i)=>`${g}: ${f[i]}`).join('; ')} (cỡ mẫu ${n}).`],[`Nhóm ${G[im]} có tần số lớn nhất (${f[im]}).`,`Giá trị đại diện: (${lo+im*w} + ${lo+(im+1)*w}) : 2 = ${fmt(lo+im*w+w/2)}.`]],()=>true)});
/* Bài 12: Đường thẳng và mặt phẳng song song */
LX('tln',11,12,'t11r-12-sec','TH',r=>{const [p,q]=r.pick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]),a=q*r.int(2,6);
  return{kind:'tln',stem:`Cho tứ diện ${I('ABCD')} có ${I('BC')} = ${a} cm. Trên cạnh ${I('AB')} lấy điểm ${I('M')} sao cho ${I('AM')} = ${fr(p,q)}${I('AB')}. Mặt phẳng (α) đi qua ${I('M')} và song song với ${I('BC')} cắt cạnh ${I('AC')} tại ${I('N')}. Tính độ dài ${I('MN')} (đơn vị: cm).`,ans:a*p/q,unit:'cm',
    sol:`${I('BC')} ∥ (α), mặt phẳng (${I('ABC')}) chứa ${I('BC')} cắt (α) theo giao tuyến ${I('MN')} nên ${I('MN')} ∥ ${I('BC')}. Theo định lí Thalès: ${I('MN')} = ${fr(p,q)}·${a} = ${a*p/q} (cm).`,chk:()=>Number.isInteger(a*p/q)}});
LX('tln',11,12,'t11r-12-par','VD',r=>{const [p,q]=r.pick([[1,2],[1,3],[2,3],[1,4],[3,4]]),s=p+q,ab=s*r.int(1,4),cd=s*r.int(1,4),P=2*(ab*q+cd*p)/s;
  return{kind:'tln',stem:`Cho tứ diện ${I('ABCD')} có ${I('AB')} = ${ab} cm, ${I('CD')} = ${cd} cm. Điểm ${I('M')} thuộc cạnh ${I('AC')} sao cho ${I('AM')} : ${I('MC')} = ${p} : ${q}. Mặt phẳng (α) đi qua ${I('M')}, song song với ${I('AB')} và ${I('CD')}, cắt các cạnh ${I('BC')}, ${I('BD')}, ${I('AD')} lần lượt tại ${I('N')}, ${I('P')}, ${I('Q')}. Tính chu vi tứ giác ${I('MNPQ')} (đơn vị: cm).`,ans:P,unit:'cm',
    sol:`(α) ∥ ${I('AB')} nên ${I('MN')} ∥ ${I('AB')} ∥ ${I('PQ')}; (α) ∥ ${I('CD')} nên ${I('MQ')} ∥ ${I('CD')} ∥ ${I('NP')}: ${I('MNPQ')} là hình bình hành. ${I('MN')} = ${fr(q,s)}·${ab} = ${ab*q/s}, ${I('MQ')} = ${fr(p,s)}·${cd} = ${cd*p/s}. Chu vi = 2(${ab*q/s} + ${cd*p/s}) = ${P} (cm).`,chk:()=>Number.isInteger(P)}});
/* Bài 13: Hai mặt phẳng song song */
LX('ds',11,13,'ds11r-13-prism','TH',r=>{const n=r.int(3,6);
  return mkDS(r,{stem:`Cho hình lăng trụ ${I('ABC.A′B′C′')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`(${I('ABC')}) ∥ (${I('A′B′C′')}).`,f:`(${I('ABC')}) cắt (${I('A′B′C′')}).`,why:`Hai đáy của hình lăng trụ nằm trên hai mặt phẳng song song.`},
    {t:`Tứ giác ${I('ABB′A′')} là hình bình hành.`,f:`Tứ giác ${I('ABB′A′')} là hình thang không phải hình bình hành.`,why:`Các mặt bên của hình lăng trụ là hình bình hành.`},
    {t:`${I('AA′')} ∥ ${I('CC′')} và ${I('AA′')} = ${I('CC′')}.`,f:`${I('AA′')} và ${I('CC′')} chéo nhau.`,why:`Các cạnh bên của hình lăng trụ song song và bằng nhau.`},
    {t:`Một hình lăng trụ có đáy là đa giác ${n} cạnh thì có ${n+2} mặt.`,f:`Một hình lăng trụ có đáy là đa giác ${n} cạnh thì có ${n+1} mặt.`,why:`${n} mặt bên và 2 mặt đáy.`}],chk:()=>true})});
LX('tln',11,13,'t11r-13-edges','TH',r=>{const n=r.int(3,10),ask=r.int(0,1);
  return{kind:'tln',stem:ask?`Một hình lăng trụ có tất cả ${3*n} cạnh. Hình lăng trụ đó có bao nhiêu mặt?`:`Một hình lăng trụ có tất cả ${n+2} mặt. Hình lăng trụ đó có bao nhiêu cạnh?`,ans:ask?n+2:3*n,unit:'',
    sol:`Lăng trụ có đáy là đa giác ${I('n')} cạnh có ${I('n')} cạnh bên, 2${I('n')} cạnh đáy (tổng 3${I('n')} cạnh) và ${I('n')} + 2 mặt. ${ask?`3${I('n')} = ${3*n} ⟹ ${I('n')} = ${n}; số mặt ${n+2}.`:`${I('n')} + 2 = ${n+2} ⟹ ${I('n')} = ${n}; số cạnh ${3*n}.`}`,chk:()=>true}});
/* Bài 17: Hàm số liên tục */
LX('ds',11,17,'ds11r-17-thm','TH',r=>{const a=r.nz(-5,5),b=r.int(1,6),c=r.nz(-4,4);if(c===-b)return T.ds['ds11r-17-thm'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`Hàm số ${I('y')} = ${polyH([1,0,c,a])} liên tục trên ℝ.`,f:`Hàm số ${I('y')} = ${polyH([1,0,c,a])} không liên tục tại ${I('x')} = 0.`,why:`Hàm đa thức liên tục trên ℝ.`},
    {t:`Hàm số ${I('y')} = ${fr(1,l3XK(b))} không liên tục tại ${I('x')} = ${b}.`,f:`Hàm số ${I('y')} = ${fr(1,l3XK(b))} liên tục trên ℝ.`,why:`Hàm số không xác định tại ${I('x')} = ${b}.`},
    {t:`Hàm số ${I('y')} = ${fr(polyH([1,c]),l3XK(b))} liên tục trên các khoảng (${MINUS}∞; ${b}) và (${b}; +∞).`,f:`Hàm số ${I('y')} = ${fr(polyH([1,c]),l3XK(b))} liên tục trên ℝ.`,why:`Hàm phân thức liên tục trên từng khoảng của tập xác định.`},
    {t:`Nếu ${I('f')} liên tục trên [${I('a')}; ${I('b')}] và ${I('f')}(${I('a')})·${I('f')}(${I('b')}) &lt; 0 thì phương trình ${I('f')}(${I('x')}) = 0 có ít nhất một nghiệm thuộc (${I('a')}; ${I('b')}).`,f:`Nếu ${I('f')} liên tục trên [${I('a')}; ${I('b')}] và ${I('f')}(${I('a')})·${I('f')}(${I('b')}) &lt; 0 thì phương trình ${I('f')}(${I('x')}) = 0 vô nghiệm trên (${I('a')}; ${I('b')}).`,why:`Hệ quả của tính liên tục (định lí giá trị trung gian).`}],chk:()=>c!==-b})});
LX('tl',11,17,'tl11r-17-ivt','VD',r=>{const p=r.nz(-4,4),q=r.nz(-9,9),f=x=>x**3+p*x+q;let a=null;for(let x=-4;x<=3;x++)if(f(x)*f(x+1)<0){a=x;break}if(a===null)return T.tl['tl11r-17-ivt'].gen(r);
  const F=polyH([1,0,p,q]);
  return lxTL('Hàm số liên tục',[`Cho hàm số ${I('f')}(${I('x')}) = ${F}. Giải thích vì sao ${I('f')}(${I('x')}) liên tục trên đoạn [${sg(a)}; ${sg(a+1)}].`,`Chứng minh rằng phương trình ${F} = 0 có ít nhất một nghiệm thuộc khoảng (${sg(a)}; ${sg(a+1)}).`],
    [[`${I('f')}(${I('x')}) là hàm đa thức nên liên tục trên ℝ,`,`do đó liên tục trên đoạn [${sg(a)}; ${sg(a+1)}].`],[`${I('f')}(${sg(a)}) = ${sg(f(a))}, ${I('f')}(${sg(a+1)}) = ${sg(f(a+1))} nên ${I('f')}(${sg(a)})·${I('f')}(${sg(a+1)}) &lt; 0.`,`Vậy phương trình có ít nhất một nghiệm thuộc (${sg(a)}; ${sg(a+1)}).`]],()=>f(a)*f(a+1)<0)});
/* Bài 19: Lôgarit */
LX('tln',11,19,'t11r-19-ph','TH',r=>{const c=r.pick([2,3,4,5,6,8]),k=r.int(3,9),v=Math.round((k-Math.log10(c))*10)/10;
  return{kind:'tln',stem:`Độ pH của một dung dịch được tính theo công thức pH = ${MINUS}log[H${sup('+')}], trong đó [H${sup('+')}] là nồng độ ion hydrogen (mol/L). Tính độ pH của dung dịch có [H${sup('+')}] = ${c}·10${sup(MINUS+k)} mol/L (làm tròn kết quả đến hàng phần mười).`,ans:v,unit:'',
    sol:`pH = ${MINUS}log(${c}·10${sup(MINUS+k)}) = ${MINUS}(log ${c} ${MINUS} ${k}) = ${k} ${MINUS} log ${c} ≈ ${fmt(v)}.`,chk:()=>v>0}});
LX('tl',11,19,'tl11r-19-calc','TH',r=>{const a=r.pick([2,3,5]),m=r.int(2,4),n=r.int(1,3),b=r.pick([2,3,5].filter(x=>x!==a)),k=r.int(2,7),c=r.int(1,3);
  return lxTL('Lôgarit',[`Tính ${I('A')} = ${lg(a,a**m)} + ${lg(b,fr(1,b**n))}.`,`Cho ${lg(2,I('x'))} = ${k} (${I('x')} &gt; 0). Tính ${lg(2,`(${2**c}${I('x')}${sup(2)})`)}.`],
    [[`${lg(a,a**m)} = ${lg(a,`${a}${sup(m)}`)} = ${m}; ${lg(b,fr(1,b**n))} = ${lg(b,`${b}${sup(MINUS+n)}`)} = ${MINUS}${n}.`,`${I('A')} = ${m} ${MINUS} ${n} = ${m-n}.`],
     [`${lg(2,`(${2**c}${I('x')}${sup(2)})`)} = ${lg(2,2**c)} + ${lg(2,`${I('x')}${sup(2)}`)} = ${c} + 2${lg(2,I('x'))}`,`= ${c} + 2·${k} = ${c+2*k}.`]],()=>true)});
/* Bài 20: Hàm số mũ và hàm số lôgarit */
LX('tln',11,20,'t11r-20-bact','TH',r=>{const N0=r.pick([100,200,250,500,1000]),T0=r.pick([2,3,4,5,6]),m=r.int(2,5),t=T0*m,v=N0*2**m;
  return{kind:'tln',stem:`Số lượng vi khuẩn trong một mẻ nuôi cấy sau ${I('t')} giờ là ${I('N')}(${I('t')}) = ${N0}·2${sup(`${I('t')}/${T0}`)}. Tính số vi khuẩn sau ${t} giờ.`,ans:v,unit:'con',sol:`${I('N')}(${t}) = ${N0}·2${sup(`${t}/${T0}`)} = ${N0}·2${sup(m)} = ${v}.`,chk:()=>true}});
LX('tl',11,20,'tl11r-20-cmp','TH',r=>{const a=r.pick([2,3,5,7]),inc=r.chance(.5),b=a,bH=inc?String(a):r.pick(['0,5','0,2']),x1=r.int(2,9)+r.pick([0,.5]),x2=x1+r.int(1,5),k=r.int(1,6);
  return lxTL('Hàm số mũ và hàm số lôgarit',[`So sánh hai số ${lg(bH,fmt(x1))} và ${lg(bH,fmt(x2))}.`,`Tìm tập xác định của hàm số ${I('y')} = ${lg(a,`(${polyH([1,-k,0])})`)}.`],
    [[`Hàm số ${I('y')} = ${lg(bH,I('x'))} có cơ số ${bH} ${inc?'&gt; 1':'&lt; 1'} nên ${inc?'đồng biến':'nghịch biến'} trên (0; +∞).`,`Vì ${fmt(x1)} &lt; ${fmt(x2)} nên ${lg(bH,fmt(x1))} ${inc?'&lt;':'&gt;'} ${lg(bH,fmt(x2))}.`],
     [`Điều kiện: ${polyH([1,-k,0])} &gt; 0 ⟺ ${I('x')}(${l3XK(k)}) &gt; 0 ⟺ ${I('x')} &lt; 0 hoặc ${I('x')} &gt; ${k}.`,`Tập xác định: ${I('D')} = (${MINUS}∞; 0) ∪ (${k}; +∞).`]],()=>b!==null)});
/* Bài 22: Hai đường thẳng vuông góc */
LX('ds',11,22,'ds11r-22-box','TH',r=>{const a=r.int(2,8),h=r.int(3,10);
  return mkDS(r,{stem:`Cho hình hộp chữ nhật ${I('ABCD.A′B′C′D′')} có đáy ${I('ABCD')} là hình vuông cạnh ${a}, ${I('AA′')} = ${h}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AA′')} ⊥ ${I('CD')}.`,f:`Góc giữa hai đường thẳng ${I('AA′')} và ${I('CD')} bằng 45°.`,why:`${I('AA′')} ∥ ${I('DD′')} và ${I('DD′')} ⊥ ${I('CD')}.`},
    {t:`Góc giữa hai đường thẳng ${I('AB')} và ${I('C′D′')} bằng 0°.`,f:`Góc giữa hai đường thẳng ${I('AB')} và ${I('C′D′')} bằng 90°.`,why:`${I('AB')} ∥ ${I('C′D′')}.`},
    {t:`${I('AC')} ⊥ ${I('B′D′')}.`,f:`Góc giữa hai đường thẳng ${I('AC')} và ${I('B′D′')} bằng 45°.`,why:`${I('B′D′')} ∥ ${I('BD')} và hai đường chéo của hình vuông ${I('ABCD')} vuông góc.`},
    {t:`Góc giữa hai đường thẳng ${I('AB')} và ${I('A′C′')} bằng 45°.`,f:`Góc giữa hai đường thẳng ${I('AB')} và ${I('A′C′')} bằng 60°.`,why:`${I('A′C′')} ∥ ${I('AC')} và ∠${I('BAC')} = 45°.`}],chk:()=>true})});
/* Bài 24: Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng */
LX('tl',11,24,'tl11r-24-proj','VD',r=>{const [p,q,s]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]),h=r.pick([s,2*s,3,4,6]);
  const S=I('S'),A=I('A'),B=I('B'),C=I('C');
  return lxTL('Phép chiếu vuông góc, góc giữa đường thẳng và mặt phẳng',[`Cho hình chóp ${I('S.ABC')} có ${I('SA')} ⊥ (${I('ABC')}), tam giác ${I('ABC')} vuông tại ${B} với ${I('AB')} = ${p}, ${I('BC')} = ${q} và ${I('SA')} = ${h}. Xác định hình chiếu vuông góc của các đường thẳng ${I('SB')}, ${I('SC')} trên mặt phẳng (${I('ABC')}).`,`Tính tan của góc giữa đường thẳng ${I('SC')} và mặt phẳng (${I('ABC')}).`],
    [[`${I('SA')} ⊥ (${I('ABC')}) nên ${A} là hình chiếu của ${S} trên (${I('ABC')}); ${B}, ${C} thuộc (${I('ABC')}).`,`Hình chiếu của ${I('SB')} là ${I('AB')}, của ${I('SC')} là ${I('AC')}.`],
     [`Góc giữa ${I('SC')} và (${I('ABC')}) là ∠${I('SCA')}; ${I('AC')} = ${rt(`${p}${sup(2)} + ${q}${sup(2)}`)} = ${s}.`,`tan ∠${I('SCA')} = ${fr(I('SA'),I('AC'))} = ${fr(h,s)}${gcd(h,s)>1?` = ${qh(Q(h,s))}`:''}.`]],()=>p*p+q*q===s*s)});
/* Bài 26: Khoảng cách */
LX('ds',11,26,'ds11r-26-sq','TH',r=>{const a=r.int(2,9),h=r.int(2,9);if(a===h)return T.ds['ds11r-26-sq'].gen(r);
  return mkDS(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông cạnh ${a}, ${I('SA')} ⊥ (${I('ABCD')}) và ${I('SA')} = ${h}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Khoảng cách từ ${I('S')} đến mặt phẳng (${I('ABCD')}) bằng ${h}.`,f:`Khoảng cách từ ${I('S')} đến mặt phẳng (${I('ABCD')}) bằng ${I('SC')}.`,why:`${I('SA')} ⊥ (${I('ABCD')}).`},
    {t:`Khoảng cách từ ${I('B')} đến mặt phẳng (${I('SAD')}) bằng ${a}.`,f:`Khoảng cách từ ${I('B')} đến mặt phẳng (${I('SAD')}) bằng ${a}${rt(2)}.`,why:`${I('BA')} ⊥ ${I('AD')}, ${I('BA')} ⊥ ${I('SA')} nên ${I('BA')} ⊥ (${I('SAD')}).`},
    {t:`Khoảng cách từ ${I('C')} đến đường thẳng ${I('SA')} bằng ${a}${rt(2)}.`,f:`Khoảng cách từ ${I('C')} đến đường thẳng ${I('SA')} bằng ${a}.`,why:`${I('SA')} ⊥ ${I('AC')} nên khoảng cách bằng ${I('AC')} = ${a}${rt(2)}.`},
    {t:`Khoảng cách giữa đường thẳng ${I('BC')} và mặt phẳng (${I('SAD')}) bằng ${a}.`,f:`Khoảng cách giữa đường thẳng ${I('BC')} và mặt phẳng (${I('SAD')}) bằng ${h}.`,why:`${I('BC')} ∥ (${I('SAD')}) nên bằng khoảng cách từ ${I('B')} đến (${I('SAD')}) = ${a}.`}],chk:()=>a!==h})});
LX('ds',11,26,'ds11r-26-cube','TH',r=>{const a=r.int(2,9);
  return mkDS(r,{stem:`Cho hình lập phương ${I('ABCD.A′B′C′D′')} có cạnh bằng ${a}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Khoảng cách từ ${I('A')} đến mặt phẳng (${I('BCC′B′')}) bằng ${a}.`,f:`Khoảng cách từ ${I('A')} đến mặt phẳng (${I('BCC′B′')}) bằng ${a}${rt(2)}.`,why:`${I('AB')} ⊥ (${I('BCC′B′')}).`},
    {t:`Khoảng cách giữa hai mặt phẳng (${I('ABCD')}) và (${I('A′B′C′D′')}) bằng ${a}.`,f:`Khoảng cách giữa hai mặt phẳng (${I('ABCD')}) và (${I('A′B′C′D′')}) bằng ${a}${rt(3)}.`,why:`Bằng độ dài cạnh bên ${I('AA′')}.`},
    {t:`Khoảng cách giữa hai đường thẳng ${I('AA′')} và ${I('CC′')} bằng ${a}${rt(2)}.`,f:`Khoảng cách giữa hai đường thẳng ${I('AA′')} và ${I('CC′')} bằng ${a}.`,why:`${I('AC')} vuông góc với cả hai đường thẳng song song ${I('AA′')}, ${I('CC′')} và ${I('AC')} = ${a}${rt(2)}.`},
    {t:`Khoảng cách giữa hai đường thẳng chéo nhau ${I('AB')} và ${I('CC′')} bằng ${a}.`,f:`Khoảng cách giữa hai đường thẳng chéo nhau ${I('AB')} và ${I('CC′')} bằng ${a}${rt(2)}.`,why:`${I('BC')} là đoạn vuông góc chung của ${I('AB')} và ${I('CC′')}.`}],chk:()=>true})});
/* Bài 33: Đạo hàm cấp hai */
LX('nlc',11,33,'m11r-33-trig','TH',r=>{const k=r.int(2,6),s=r.chance(.5),f=s?'sin':'cos',K=k*k,X=I('x');
  return mkTxt(r,{stem:`Đạo hàm cấp hai của hàm số ${I('y')} = ${f} ${k}${X} là`,correct:`${I('y″')} = ${MINUS}${K}${f} ${k}${X}`,wrongs:[`${I('y″')} = ${K}${f} ${k}${X}`,`${I('y″')} = ${MINUS}${k}${f} ${k}${X}`,`${I('y″')} = ${s?MINUS:''}${K}${s?'cos':'sin'} ${k}${X}`,`${I('y″')} = ${MINUS}${f} ${k}${X}`],
    sol:`${I('y′')} = ${s?`${k}cos ${k}${X}`:`${MINUS}${k}sin ${k}${X}`}; ${I('y″')} = ${MINUS}${K}${f} ${k}${X}.`,chk:()=>true})});

/* ============================ LỚP 12 ============================ */
/* Bài 10: Phương sai và độ lệch chuẩn */
LX('tln',12,10,'t12r-10-var','VD',r=>{const lo=r.pick([0,10,20,40]),w=r.pick([2,4,10]),f=[r.int(2,8),r.int(4,12),r.int(2,8)],n=f[0]+f[1]+f[2],c=f.map((_,i)=>lo+w*i+w/2),m=c.reduce((s,x,i)=>s+x*f[i],0)/n,v=c.reduce((s,x,i)=>s+f[i]*(x-m)**2,0)/n,ans=Math.round(v*100)/100;
  return{kind:'tln',stem:`Cho mẫu số liệu ghép nhóm:${tableHTML(['Nhóm',...f.map((_,i)=>`[${lo+i*w}; ${lo+(i+1)*w})`)],[['Tần số',...f]])}Tính phương sai của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).`,ans,unit:'',
    sol:`Giá trị đại diện: ${c.map(fmt).join('; ')}; cỡ mẫu ${n}. Số trung bình ${l2N(Math.round(m*1e4)/1e4)}. Phương sai ${I('s')}${sup(2)} = ${fr(1,n)}(${c.map((x,i)=>`${f[i]}·${fmt(x)}${sup(2)}`).join(' + ')}) ${MINUS} (số trung bình)${sup(2)} ≈ ${fmt(ans)}.`,chk:()=>Math.abs(c.reduce((s,x,i)=>s+f[i]*x*x,0)/n-m*m-v)<1e-9}});
/* Bài 11: Nguyên hàm */
LX('ds',12,11,'ds12r-11-rule','TH',r=>{const n0=r.int(2,6),k0=r.int(2,9),k=k0===n0+1?k0+1:k0,a=r.pick([2,3,5]),n=n0,X=I('x'),C=I('C'),dx=`d${X}`;
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`∫${k}${X}${sup(n)} ${dx} = ${k%(n+1)?qh(Q(k,n+1)):k/(n+1)}${X}${sup(n+1)} + ${C}.`,f:`∫${k}${X}${sup(n)} ${dx} = ${k*n}${X}${sup(n-1)} + ${C}.`,why:`∫${X}${sup(I('α'))} ${dx} = ${fr(`${X}${sup(`${I('α')} + 1`)}`,`${I('α')} + 1`)} + ${C} và ∫${I('k')}${I('f')}(${X}) ${dx} = ${I('k')}∫${I('f')}(${X}) ${dx}.`},
    {t:`∫${a}${sup(X)} ${dx} = ${fr(`${a}${sup(X)}`,`ln ${a}`)} + ${C}.`,f:`∫${a}${sup(X)} ${dx} = ${a}${sup(X)}·ln ${a} + ${C}.`,why:`(${fr(`${a}${sup(X)}`,`ln ${a}`)})′ = ${a}${sup(X)}.`},
    {t:`∫(e${sup(X)} + ${k}) ${dx} = e${sup(X)} + ${k}${X} + ${C}.`,f:`∫(e${sup(X)} + ${k}) ${dx} = e${sup(X)} + ${C}.`,why:`Nguyên hàm của tổng bằng tổng các nguyên hàm; ∫${k} ${dx} = ${k}${X} + ${C}.`},
    {t:`∫cos ${X} ${dx} = sin ${X} + ${C}.`,f:`∫cos ${X} ${dx} = ${MINUS}sin ${X} + ${C}.`,why:`(sin ${X})′ = cos ${X}.`}],chk:()=>true})});
