/* ================================================================
   Dạng bổ sung đợt 2 (12/2026) cho các bài chỉ có 12 dạng: phiếu 15 câu của một bài không còn lặp dạng.
   Mỗi dạng gắn đúng một bài và chỉ dùng kiến thức đến bài đó. Dùng LX, lxTL… của core-les.js; ghép ngay sau core-les.js.
   ================================================================ */
const l2Sum=a=>a.reduce((s,x)=>s+x,0);
const l2Dec=(x,d=2)=>fmt(Math.round(x*10**d)/10**d);
const l2N=x=>(x<0?MINUS:'')+String(Math.abs(+x.toFixed(6))).replace('.',',');/* số thập phân giữ đủ chữ số (fmt chỉ giữ 2) */

/* ============================ LỚP 6 ============================ */
/* Bài 5: Phép nhân và phép chia số tự nhiên */
LX('nlc',6,5,'m6m-5-fast','TH',r=>{const a=r.int(13,99),k=r.pick([[25,4],[4,25],[125,8],[8,125],[50,2],[2,50]]),v=a*k[0]*k[1];
  return mkNum(r,{stem:`Tính nhanh: ${k[0]}·${a}·${k[1]}.`,correct:v,cands:[v/10,v*10,a*(k[0]+k[1]),v+a],f:nv,sol:`${k[0]}·${a}·${k[1]} = (${k[0]}·${k[1]})·${a} = ${k[0]*k[1]}·${a} = ${nv(v)}.`,chk:()=>true})});
LX('tln',6,5,'t6m-5-dividend','TH',r=>{const b=r.int(7,35),q=r.int(11,99),rr=r.int(1,b-1),a=b*q+rr;
  return{kind:'tln',stem:`Trong một phép chia có dư, số chia là ${b}, thương là ${q} và số dư là ${rr}. Tìm số bị chia.`,ans:a,unit:'',sol:`Số bị chia = số chia · thương + số dư = ${b}·${q} + ${rr} = ${a}.`,chk:()=>a%b===rr&&(a-rr)/b===q}});
LX('ds',6,5,'ds6m-5-book','VD',r=>{const p=r.int(8,30),n=r.int(150,400);if(n%p===0)return T.ds['ds6m-5-book'].gen(r);const q=Math.floor(n/p),rr=n%p;
  return mkDS(r,{stem:`Một cuốn truyện dày ${n} trang. Mỗi ngày Lan đọc ${p} trang (ngày cuối đọc nốt số trang còn lại). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${n} = ${p}·${q} + ${rr}.`,f:`${n} = ${p}·${q+1} + ${rr}.`,why:`${n} : ${p} được thương ${q}, dư ${rr}.`},
    {t:`Sau ${q} ngày, Lan còn ${rr} trang chưa đọc.`,f:`Sau ${q} ngày, Lan còn ${p-rr} trang chưa đọc.`,why:`${n} − ${p}·${q} = ${rr}.`},
    {t:`Lan cần ${q+1} ngày để đọc hết cuốn truyện.`,f:`Lan cần ${q} ngày để đọc hết cuốn truyện.`,why:`Còn dư ${rr} trang nên cần thêm 1 ngày: ${q+1} ngày.`},
    {t:`Nếu mỗi ngày đọc ${2*p} trang thì cần ${Math.ceil(n/(2*p))} ngày.`,f:`Nếu mỗi ngày đọc ${2*p} trang thì cần ${Math.ceil((q+1)/2)+1} ngày.`,why:`${n} : ${2*p} được thương ${Math.floor(n/(2*p))}${n%(2*p)?`, dư ${n%(2*p)}`:''} nên cần ${Math.ceil(n/(2*p))} ngày.`}],chk:()=>true})});
/* Bài 8: Quan hệ chia hết và tính chất */
LX('ds',6,8,'ds6m-8-sum','TH',r=>{const n=r.pick([6,7,8,9,12,15]),a=n*r.int(10,30),rr=r.int(1,n-1),b=n*r.int(3,20)+rr,c=n*r.int(2,9);
  return mkDS(r,{stem:`Không thực hiện phép tính, xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${a} + ${c} chia hết cho ${n}.`,f:`${a} + ${c} không chia hết cho ${n}.`,why:`${a} ⋮ ${n} và ${c} ⋮ ${n} nên tổng chia hết cho ${n}.`},
    {t:`${a} + ${b} không chia hết cho ${n}.`,f:`${a} + ${b} chia hết cho ${n}.`,why:`${a} ⋮ ${n} còn ${b} không chia hết cho ${n} nên tổng không chia hết cho ${n}.`},
    {t:`${a} ${MINUS} ${c} chia hết cho ${n}.`,f:`${a} ${MINUS} ${c} không chia hết cho ${n}.`,why:`Hiệu của hai số chia hết cho ${n} thì chia hết cho ${n}.`},
    {t:`${b}·${n} chia hết cho ${n}.`,f:`${b}·${n} không chia hết cho ${n}.`,why:`Tích có một thừa số chia hết cho ${n} thì chia hết cho ${n}.`}],chk:()=>(a+c)%n===0&&(a+b)%n!==0&&a>c})});
LX('tln',6,8,'t6m-8-divgt','TH',r=>{const N=r.pick([24,30,36,40,42,48,60,72,84,90]),k=r.int(3,9),ds=[];for(let d=1;d<=N;d++)if(N%d===0)ds.push(d);const v=ds.filter(d=>d>k).length;
  return{kind:'tln',stem:`Có bao nhiêu ước của ${N} lớn hơn ${k}?`,ans:v,unit:'',sol:`Ư(${N}) = {${ds.join('; ')}}. Các ước lớn hơn ${k}: ${ds.filter(d=>d>k).join('; ')}. Có ${v} ước.`,chk:()=>true}});
LX('tl',6,8,'tl6m-8-x','VD',r=>{const n=r.pick([3,4,5,6,7,9]),a=n*r.int(5,30),b=n*r.int(3,20),xs=[...Array(10).keys()].map(i=>i+10),ok=xs.filter(x=>x%n===0),no=xs.filter(x=>x%n!==0);
  return lxTL('Tính chất chia hết của một tổng',[`Cho A = ${a} + ${b} + ${I('x')} với ${I('x')} ∈ {${xs.join('; ')}}. Tìm ${I('x')} để A chia hết cho ${n}.`,`Tìm ${I('x')} để A không chia hết cho ${n}.`],
    [[`${a} ⋮ ${n} và ${b} ⋮ ${n} nên A ⋮ ${n} khi và chỉ khi ${I('x')} ⋮ ${n}.`,`${I('x')} ∈ {${ok.join('; ')}}.`],[`A không chia hết cho ${n} khi ${I('x')} không chia hết cho ${n}:`,`${I('x')} ∈ {${no.join('; ')}}.`]],()=>ok.length>0)});
/* Bài 10: Số nguyên tố */
const l6Fact=n=>{const f=[];let m=n;for(let p=2;m>1;p++)while(m%p===0){f.push(p);m/=p}return f};
const l6FactH=n=>{const f=l6Fact(n),c={};f.forEach(p=>c[p]=(c[p]||0)+1);return Object.entries(c).map(([p,e])=>e>1?`${p}${sup(e)}`:p).join('·')};
LX('tl',6,10,'tl6m-10-fact','TH',r=>{const ns=lxPick(r,[60,72,84,90,96,108,120,126,132,140,150,168,180,210,220,252],2);
  return lxTL('Phân tích một số ra thừa số nguyên tố',[`Phân tích các số ${ns[0]} và ${ns[1]} ra thừa số nguyên tố.`,`Mỗi số đó chia hết cho những số nguyên tố nào?`],
    [[`${ns[0]} = ${l6FactH(ns[0])}.`,`${ns[1]} = ${l6FactH(ns[1])}.`],[`${ns[0]} chia hết cho các số nguyên tố ${[...new Set(l6Fact(ns[0]))].join('; ')}.`,`${ns[1]} chia hết cho các số nguyên tố ${[...new Set(l6Fact(ns[1]))].join('; ')}.`]],()=>true)});
LX('tl',6,10,'tl6m-10-list','TH',r=>{const a=r.int(20,70),b=a+r.int(15,25),ps=[];for(let x=a;x<=b;x++)if(isPrime(x))ps.push(x);if(ps.length<3)return T.tl['tl6m-10-list'].gen(r);const hs=[];for(let x=a;x<=b;x++)if(!isPrime(x))hs.push(x);
  return lxTL('Số nguyên tố, hợp số',[`Liệt kê các số nguyên tố ${I('p')} thoả mãn ${a} ≤ ${I('p')} ≤ ${b}.`,`Trong các số ${hs.slice(0,3).join(', ')}, chỉ ra một ước khác 1 và khác chính nó của mỗi số để giải thích vì sao chúng là hợp số.`],
    [[`Xét lần lượt các số từ ${a} đến ${b}, loại các số có ước khác 1 và chính nó.`,`Các số nguyên tố: ${ps.join('; ')}.`],[hs.slice(0,3).map(h=>`${h} có ước ${l6Fact(h)[0]}`).join('; ')+'.',`Mỗi số có nhiều hơn hai ước nên là hợp số.`]],()=>true)});
LX('tln',6,10,'t6m-10-sum','TH',r=>{const N=r.pick([10,20,25,30,40,50]),ps=[];for(let x=2;x<N;x++)if(isPrime(x))ps.push(x);const v=l2Sum(ps);
  return{kind:'tln',stem:`Tính tổng tất cả các số nguyên tố nhỏ hơn ${N}.`,ans:v,unit:'',sol:`Các số nguyên tố nhỏ hơn ${N}: ${ps.join('; ')}. Tổng bằng ${v}.`,chk:()=>true}});
/* Bài 11: Ước chung. Ước chung lớn nhất */
LX('ds',6,11,'ds6m-11-uc','TH',r=>{const g=r.pick([4,6,8,9,12]);let p,q;do{p=r.int(2,7);q=r.int(2,7)}while(p===q||gcd(p,q)!==1);const a=g*p,b=g*q,dg=[];for(let d=1;d<=g;d++)if(g%d===0)dg.push(d);
  return mkDS(r,{stem:`Cho hai số ${a} và ${b}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`ƯCLN(${a}, ${b}) = ${g}.`,f:`ƯCLN(${a}, ${b}) = ${g*Math.min(p,q)}.`,why:`${a} = ${l6FactH(a)}, ${b} = ${l6FactH(b)} nên ƯCLN = ${g}.`},
    {t:`ƯC(${a}, ${b}) có ${dg.length} phần tử.`,f:`ƯC(${a}, ${b}) có ${dg.length+1} phần tử.`,why:`ƯC(${a}, ${b}) = Ư(${g}) = {${dg.join('; ')}}.`},
    {t:`${p} và ${q} là hai số nguyên tố cùng nhau.`,f:`${p} và ${q} không phải hai số nguyên tố cùng nhau.`,why:`${a} : ${g} = ${p}, ${b} : ${g} = ${q} và ƯCLN(${p}, ${q}) = 1.`},
    {t:`${g*2} không là ước chung của ${a} và ${b}.`,f:`${g*2} là ước chung của ${a} và ${b}.`,why:`${g*2} > ƯCLN(${a}, ${b}) = ${g} nên không là ước chung.`}],chk:()=>gcd(a,b)===g})});
LX('tln',6,11,'t6m-11-cnt','TH',r=>{const g=r.pick([6,8,10,12,15,18,20,24]);let p,q;do{p=r.int(2,7);q=r.int(2,7)}while(p===q||gcd(p,q)!==1);const a=g*p,b=g*q,dg=[];for(let d=1;d<=g;d++)if(g%d===0)dg.push(d);
  return{kind:'tln',stem:`Hai số ${a} và ${b} có bao nhiêu ước chung?`,ans:dg.length,unit:'',sol:`ƯCLN(${a}, ${b}) = ${g}; ƯC(${a}, ${b}) = Ư(${g}) = {${dg.join('; ')}}: có ${dg.length} ước chung.`,chk:()=>gcd(a,b)===g}});
LX('tln',6,11,'t6m-11-rows','VD',r=>{const g=r.pick([4,6,8,9,12]);let p,q;do{p=r.int(2,8);q=r.int(2,8)}while(p===q||gcd(p,q)!==1);const a=g*p,b=g*q;
  return{kind:'tln',stem:`Một đội đồng diễn có ${a} bạn nam và ${b} bạn nữ. Cần xếp thành các hàng sao cho số nam ở mỗi hàng bằng nhau và số nữ ở mỗi hàng bằng nhau. Có thể xếp được nhiều nhất bao nhiêu hàng?`,ans:g,unit:'hàng',sol:`Số hàng là ước chung của ${a} và ${b}; nhiều nhất là ƯCLN(${a}, ${b}) = ${g} hàng.`,chk:()=>gcd(a,b)===g}});
/* Bài 15: Quy tắc dấu ngoặc */
LX('nlc',6,15,'m6m-15-open','NB',r=>{const v=r.pick([['a','b','c'],['x','y','z'],['m','n','p']]).map(I),M=MINUS;
  const ok=`${M}${v[0]} + ${v[1]} ${M} ${v[2]}`;
  return mkTxt(r,{stem:`Bỏ dấu ngoặc trong biểu thức ${M}(${v[0]} ${M} ${v[1]} + ${v[2]}) ta được`,correct:ok,wrongs:[`${M}${v[0]} ${M} ${v[1]} + ${v[2]}`,`${v[0]} ${M} ${v[1]} + ${v[2]}`,`${M}${v[0]} + ${v[1]} + ${v[2]}`],sol:`Bỏ dấu ngoặc có dấu “${M}” đằng trước thì đổi dấu mọi số hạng trong ngoặc: ${ok}.`,chk:()=>true})});
LX('nlc',6,15,'m6m-15-val','TH',r=>{const a=r.int(100,999),b=r.int(50,500),c=r.int(20,300),v=a-(b-c);
  return mkNum(r,{stem:`Giá trị của biểu thức ${a} ${MINUS} (${b} ${MINUS} ${c}) bằng`,correct:v,cands:[a-b-c,a+b-c,a-b+c+2*c,-v],ok:()=>true,f:sg,sol:`${a} ${MINUS} (${b} ${MINUS} ${c}) = ${a} ${MINUS} ${b} + ${c} = ${sg(v)}.`,chk:()=>true})});
LX('ds',6,15,'ds6m-15-rule','TH',r=>{const a=r.int(10,99),b=r.int(10,99),c=r.int(10,99),d=r.int(10,99);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${a} ${MINUS} (${b} + ${c}) = ${a} ${MINUS} ${b} ${MINUS} ${c}.`,f:`${a} ${MINUS} (${b} + ${c}) = ${a} ${MINUS} ${b} + ${c}.`,why:`Dấu “${MINUS}” trước ngoặc: đổi dấu cả ${b} và ${c}.`},
    {t:`${a} + (${b} ${MINUS} ${c}) = ${a} + ${b} ${MINUS} ${c}.`,f:`${a} + (${b} ${MINUS} ${c}) = ${a} + ${b} + ${c}.`,why:`Dấu “+” trước ngoặc: giữ nguyên dấu các số hạng.`},
    {t:`${MINUS}(${MINUS}${c} + ${d}) = ${c} ${MINUS} ${d}.`,f:`${MINUS}(${MINUS}${c} + ${d}) = ${c} + ${d}.`,why:`Đổi dấu: ${MINUS}(${MINUS}${c}) = ${c}, ${MINUS}(+${d}) = ${MINUS}${d}.`},
    {t:`(${a} + ${b}) ${MINUS} (${a} ${MINUS} ${d}) = ${b+d}.`,f:`(${a} + ${b}) ${MINUS} (${a} ${MINUS} ${d}) = ${sg(b-d===b+d?b:b-d)}.`,why:`= ${a} + ${b} ${MINUS} ${a} + ${d} = ${b} + ${d} = ${b+d}.`}],chk:()=>true})});
/* Bài 16: Phép nhân số nguyên */
LX('nlc',6,16,'m6m-16-sign','TH',r=>{const n=r.int(4,15),neg=n%2===1;
  return mkTxt(r,{stem:`Tích (${MINUS}1)·(${MINUS}2)·(${MINUS}3)·…·(${MINUS}${n}) là`,correct:neg?'một số nguyên âm':'một số nguyên dương',wrongs:[neg?'một số nguyên dương':'một số nguyên âm','số 0','không xác định được dấu'],sol:`Tích có ${n} thừa số âm; ${n} là số ${neg?'lẻ':'chẵn'} nên tích mang dấu ${neg?'“−”':'“+”'}.`,chk:()=>true})});
LX('tln',6,16,'t6m-16-x','TH',r=>{const a=r.nz(-12,12),x=r.nz(-15,15);if(Math.abs(a)===1)return T.tln['t6m-16-x'].gen(r);const b=a*x;
  return{kind:'tln',stem:`Tìm số nguyên ${I('x')}, biết ${a<0?`(${sg(a)})`:a}·${I('x')} = ${sg(b)}.`,ans:x,unit:'',sol:`${I('x')} = ${sg(b)} : ${a<0?`(${sg(a)})`:a} = ${sg(x)}.`,chk:()=>a*x===b}});
LX('tl',6,16,'tl6m-16-calc','TH',r=>{const a=r.int(11,49),b=r.int(12,60),c=r.int(12,60),k=r.int(-9,-2),m=k*r.int(-12,12);if(m===0)return T.tl['tl6m-16-calc'].gen(r);
  return lxTL('Phép nhân số nguyên',[`Tính một cách hợp lí: (${MINUS}${a})·${b} + ${a}·(${MINUS}${c}).`,`Tìm số nguyên ${I('x')}, biết (${sg(k)})·${I('x')} = ${sg(m)}.`],
    [[`= (${MINUS}${a})·${b} + (${MINUS}${a})·${c} = (${MINUS}${a})·(${b} + ${c})`,`= (${MINUS}${a})·${b+c} = ${sg(-a*(b+c))}.`],[`${I('x')} = ${sg(m)} : (${sg(k)})`,`= ${sg(m/k)}.`]],()=>Number.isInteger(m/k))});
/* Bài 22: Hình có tâm đối xứng */
LX('tln',6,22,'t6m-22-seg','TH',r=>{const a=r.int(3,19)+r.pick([0,.5]);
  return{kind:'tln',stem:`Đoạn thẳng AB có tâm đối xứng là điểm O. Biết OA = ${fmt(a)} cm, tính độ dài đoạn AB (đơn vị: cm).`,ans:2*a,unit:'cm',sol:`Tâm đối xứng của đoạn thẳng là trung điểm của nó nên OB = OA = ${fmt(a)} cm, AB = 2·${fmt(a)} = ${fmt(2*a)} (cm).`,chk:()=>true}});
const L6_SH=[['hình vuông',1,1],['hình chữ nhật',1,1],['hình thoi',1,1],['hình bình hành',0,1],['tam giác đều',1,0],['hình thang cân',1,0],['lục giác đều',1,1],['hình tròn',1,1]];
LX('tl',6,22,'tl6m-22-shape','TH',r=>{const S=lxPick(r,L6_SH,5);if(!S.some(s=>s[2])||!S.some(s=>!s[2]))return T.tl['tl6m-22-shape'].gen(r);
  return lxTL('Hình có tâm đối xứng',[`Trong các hình: ${S.map(s=>s[0]).join(', ')}, hình nào có tâm đối xứng?`,`Trong các hình có tâm đối xứng ở câu a, hình nào cũng có trục đối xứng?`],
    [[`Các hình có tâm đối xứng:`,`${S.filter(s=>s[2]).map(s=>s[0]).join(', ')}.`],[`Các hình vừa có tâm đối xứng vừa có trục đối xứng:`,`${S.filter(s=>s[2]&&s[1]).map(s=>s[0]).join(', ')||'không có'}.`]],()=>true)});
LX('tl',6,22,'tl6m-22-pgram','TH',r=>{const a=r.int(3,12),b=r.int(3,12)+r.pick([0,.5]);
  return lxTL('Tâm đối xứng của hình bình hành',[`Cho hình bình hành ABCD có hai đường chéo cắt nhau tại O. Điểm O có phải là tâm đối xứng của hình bình hành không?`,`Biết OA = ${a} cm, OB = ${fmt(b)} cm. Tính độ dài hai đường chéo AC và BD.`],
    [[`Hình bình hành có tâm đối xứng là giao điểm hai đường chéo.`,`Vậy O là tâm đối xứng của hình bình hành ABCD.`],[`O là trung điểm của AC nên AC = 2·${a} = ${2*a} (cm).`,`O là trung điểm của BD nên BD = 2·${fmt(b)} = ${fmt(2*b)} (cm).`]],()=>true)});
/* Bài 23: Mở rộng phân số. Phân số bằng nhau */
LX('tl',6,23,'tl6m-23-xy','TH',r=>{const p=r.int(2,7),q=r.int(p+1,11);if(gcd(p,q)!==1)return T.tl['tl6m-23-xy'].gen(r);const k1=r.int(2,6),k2=r.int(3,8);
  return lxTL('Phân số bằng nhau',[`Tìm số nguyên ${I('x')}, biết ${fr(p,q)} = ${fr(I('x'),q*k1)}.`,`Tìm số nguyên ${I('y')}, biết ${fr(p,q)} = ${fr(p*k2,I('y'))}.`],
    [[`${fr(p,q)} = ${fr(I('x'),q*k1)} nên ${I('x')}·${q} = ${p}·${q*k1}`,`${I('x')} = ${p*k1}.`],[`${fr(p,q)} = ${fr(p*k2,I('y'))} nên ${p}·${I('y')} = ${q}·${p*k2}`,`${I('y')} = ${q*k2}.`]],()=>true)});
LX('tl',6,23,'tl6m-23-red','TH',r=>{const p=r.int(1,8),q=r.int(p+1,12);if(gcd(p,q)!==1)return T.tl['tl6m-23-red'].gen(r);const k1=r.int(3,9);let k2;do{k2=r.int(3,9)}while(k2===k1);
  return lxTL('Rút gọn phân số',[`Rút gọn các phân số ${fr(p*k1,q*k1)} và ${frN(-p*k2,q*k2)} về phân số tối giản.`,`Hai phân số ${fr(p*k1,q*k1)} và ${frN(p*k2,q*k2)} có bằng nhau không? Vì sao?`],
    [[`${fr(p*k1,q*k1)} = ${fr(p*k1+' : '+k1,q*k1+' : '+k1)} = ${fr(p,q)};`,`${frN(-p*k2,q*k2)} = ${frN(-p,q)}.`],[`${frN(p*k2,q*k2)} = ${fr(p,q)} nên hai phân số bằng nhau`,`(hoặc ${p*k1}·${q*k2} = ${q*k1}·${p*k2}).`]],()=>true)});
LX('tln',6,23,'t6m-23-num','TH',r=>{const p=r.int(1,9),q=r.int(2,12);if(gcd(p,q)!==1||p===q)return T.tln['t6m-23-num'].gen(r);const k=r.int(3,12),s=r.chance(.5)?-1:1;
  return{kind:'tln',stem:`Viết phân số ${frN(s*p,q)} thành phân số bằng nó có mẫu là ${q*k}. Tử số của phân số đó là bao nhiêu?`,ans:s*p*k,unit:'',sol:`Nhân cả tử và mẫu với ${k}: ${frN(s*p,q)} = ${frN(s*p*k,q*k)}. Tử số là ${sg(s*p*k)}.`,chk:()=>true}});
/* Bài 24: So sánh phân số. Hỗn số dương */
LX('tln',6,24,'t6m-24-mixsum','TH',r=>{const b=r.int(3,11),a=r.int(1,6),c=r.int(1,b-1);if(gcd(c,b)!==1)return T.tln['t6m-24-mixsum'].gen(r);const n=a*b+c;
  return{kind:'tln',stem:`Viết phân số ${fr(n,b)} dưới dạng hỗn số ${I('a')}${fr(I('b'),b)} (với ${I('b')} &lt; ${b}). Tính ${I('a')} + ${I('b')}.`,ans:a+c,unit:'',sol:`${n} : ${b} = ${a} (dư ${c}) nên ${fr(n,b)} = ${a}${fr(c,b)}; ${I('a')} + ${I('b')} = ${a} + ${c} = ${a+c}.`,chk:()=>n===a*b+c}});
LX('tln',6,24,'t6m-24-between','VD',r=>{const b=r.pick([2,3,4,5]),a=r.int(-15,-1),d=r.pick([2,3,4,5]),c=r.int(1,15);const lo=Math.floor(a/b)+1,hi=Math.ceil(c/d)-1,v=hi-lo+1;if(v<2||c%d===0||a%b===0)return T.tln['t6m-24-between'].gen(r);
  return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('x')} thoả mãn ${frN(a,b)} &lt; ${I('x')} &lt; ${fr(c,d)}?`,ans:v,unit:'',sol:`${frN(a,b)} ≈ ${l2Dec(a/b)}, ${fr(c,d)} ≈ ${l2Dec(c/d)}; các số nguyên ${I('x')} từ ${sg(lo)} đến ${sg(hi)}: có ${v} số.`,chk:()=>{let k=0;for(let x=-50;x<=50;x++)if(x*b>a&&x*d<c)k++;return k===v}}});
LX('ds',6,24,'ds6m-24-cmp','TH',r=>{const a=r.int(2,8),b=a+r.int(1,5),c=r.int(2,8),d=c+r.int(1,5);if(a*d===b*c)return T.ds['ds6m-24-cmp'].gen(r);const big=a*d>b*c;
  return mkDS(r,{stem:`Cho hai phân số ${fr(a,b)} và ${fr(c,d)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${fr(a,b)} ${big?'>':'<'} ${fr(c,d)}.`,f:`${fr(a,b)} ${big?'<':'>'} ${fr(c,d)}.`,why:`Quy đồng: ${fr(a*d,b*d)} và ${fr(c*b,d*b)}; ${a*d} ${big?'>':'<'} ${c*b}.`},
    {t:`${frN(-a,b)} ${big?'<':'>'} ${frN(-c,d)}.`,f:`${frN(-a,b)} ${big?'>':'<'} ${frN(-c,d)}.`,why:`Đổi dấu hai phân số thì đổi chiều so sánh.`},
    {t:`${fr(a,b)} &lt; 1.`,f:`${fr(a,b)} > 1.`,why:`Tử ${a} nhỏ hơn mẫu ${b}.`},
    {t:`${fr(b,a)} > ${fr(a,b)}.`,f:`${fr(b,a)} &lt; ${fr(a,b)}.`,why:`${fr(b,a)} > 1 > ${fr(a,b)}.`}],chk:()=>true})});
/* Bài 25: Phép cộng và phép trừ phân số */
LX('nlc',6,25,'m6m-25-sub','TH',r=>{const b=r.pick([3,4,5,6,8]),d=r.pick([2,3,4,6,9]);if(b===d)return T.nlc['m6m-25-sub'].gen(r);const a=r.int(1,2*b),c=r.int(1,2*d);const v=Q(a*d-c*b,b*d);if(v[0]===0||a%b===0||c%d===0)return T.nlc['m6m-25-sub'].gen(r);
  const ws=[qh(Q(a-c,b-d||1)),qh(Q(a*d+c*b,b*d)),qh(Q(c*b-a*d,b*d)),qh(Q(a-c,b*d))].filter(w=>w!==qh(v));
  return mkTxt(r,{stem:`Kết quả của phép tính ${fr(a,b)} ${MINUS} ${fr(c,d)} là`,correct:qh(v),wrongs:ws,sol:`${fr(a,b)} ${MINUS} ${fr(c,d)} = ${fr(a*d,b*d)} ${MINUS} ${fr(c*b,b*d)} = ${qh(v)}.`,chk:()=>true})});
LX('tl',6,25,'tl6m-25-x','TH',r=>{const b=r.pick([3,4,5,6]),d=r.pick([2,4,6,8]),a=r.int(1,5),c=r.int(1,7),f=r.int(1,6),g=r.pick([2,3,5]);
  const x1=Q(c*b-a*d,b*d),x2=Q(a*g-f*b,b*g);if(!x1[0]||!x2[0]||f%g===0||a%b===0||c%d===0)return T.tl['tl6m-25-x'].gen(r);
  return lxTL('Tìm x',[`Tìm ${I('x')}, biết ${I('x')} + ${fr(a,b)} = ${fr(c,d)}.`,`Tìm ${I('x')}, biết ${fr(a,b)} ${MINUS} ${I('x')} = ${fr(f,g)}.`],
    [[`${I('x')} = ${fr(c,d)} ${MINUS} ${fr(a,b)}`,`${I('x')} = ${qh(x1)}.`],[`${I('x')} = ${fr(a,b)} ${MINUS} ${fr(f,g)}`,`${I('x')} = ${qh(x2)}.`]],()=>true)});
LX('tl',6,25,'tl6m-25-work','VD',r=>{for(;;){const b=r.pick([3,4,5,6]),d=r.pick([4,6,8,10,12]),a=r.int(1,b-1),c=r.int(1,d-1);const s=Q(a*d+c*b,b*d);if(s[0]>=s[1]||b===d)continue;const rem=Q(s[1]-s[0],s[1]);
  return lxTL('Phép cộng, trừ phân số trong thực tế',[`Một đội công nhân sửa một đoạn đường. Ngày thứ nhất sửa được ${fr(a,b)} đoạn đường, ngày thứ hai sửa được ${fr(c,d)} đoạn đường. Hỏi sau hai ngày đội sửa được bao nhiêu phần đoạn đường?`,`Ngày thứ ba đội sửa nốt phần còn lại. Ngày thứ ba sửa được bao nhiêu phần đoạn đường?`],
    [[`${fr(a,b)} + ${fr(c,d)} = ${fr(a*d,b*d)} + ${fr(c*b,b*d)}`,`= ${qh(s)} (đoạn đường).`],[`1 ${MINUS} ${qh(s)}`,`= ${qh(rem)} (đoạn đường).`]],()=>s[0]<s[1])}});
/* Bài 28: Số thập phân */
LX('tln',6,28,'t6m-28-int','TH',r=>{const a=-(r.int(1,30)+r.int(1,9)/10),big=r.chance(.5);
  const ans=big?Math.floor(a):Math.ceil(a);
  return{kind:'tln',stem:`Tìm số nguyên ${big?'lớn nhất nhỏ hơn':'nhỏ nhất lớn hơn'} ${fmt(a)}.`,ans,unit:'',sol:`${fmt(a)} nằm giữa ${sg(Math.floor(a))} và ${sg(Math.ceil(a))}; số cần tìm là ${sg(ans)}.`,chk:()=>!Number.isInteger(a)}});
LX('tln',6,28,'t6m-28-frac','TH',r=>{const d=r.pick([2,4,5,20,25,50]),n=r.int(1,3*d);if(n%d===0)return T.tln['t6m-28-frac'].gen(r);const v=n/d;
  return{kind:'tln',stem:`Viết phân số ${fr(n,d)} dưới dạng số thập phân.`,ans:v,unit:'',sol:`${fr(n,d)} = ${fr(n*100/d,100)} = ${fmt(v)}.`,chk:()=>Number.isInteger(n*100/d)}});
LX('tl',6,28,'tl6m-28-order','TH',r=>{const xs=[...new Set([...Array(5)].map(()=>Math.round((r.int(-90,90)/10+r.int(0,9)/100)*100)/100))];if(xs.length<5)return T.tl['tl6m-28-order'].gen(r);const s=[...xs].sort((u,v)=>u-v);
  return lxTL('Số thập phân',[`Sắp xếp các số ${xs.map(fmt).join('; ')} theo thứ tự tăng dần.`,`Tìm số đối của số nhỏ nhất và số đối của số lớn nhất trong các số trên.`],
    [[`So sánh các số âm, rồi đến các số dương:`,`${s.map(fmt).join(' &lt; ')}.`],[`Số nhỏ nhất ${fmt(s[0])} có số đối là ${fmt(-s[0])};`,`số lớn nhất ${fmt(s[4])} có số đối là ${fmt(-s[4])}.`]],()=>true)});
/* Bài 29: Tính toán với số thập phân */
LX('nlc',6,29,'m6m-29-mul','TH',r=>{const a=r.int(11,99)/10,b=r.int(11,59)/10,v=Math.round(a*b*100)/100;
  return mkNum(r,{stem:`Kết quả của phép tính ${fmt(a)}·(${fmt(-b)}) là`,correct:-v,cands:[v,-v*10,-v/10,-(Math.round((a+b)*10)/10)],ok:()=>true,f:fmt,sol:`${fmt(a)}·${fmt(b)} = ${fmt(v)}; tích của hai số trái dấu là số âm: ${fmt(-v)}.`,chk:()=>true})});
LX('tl',6,29,'tl6m-29-hl','TH',r=>{const a=r.int(11,99)/10,b=r.int(11,89)/10,c=Math.round((10-b)*10)/10,x=r.int(101,999)/100,y=r.int(11,99)/10;if(c<=0)return T.tl['tl6m-29-hl'].gen(r);
  return lxTL('Tính hợp lí với số thập phân',[`Tính hợp lí: ${fmt(a)}·${fmt(b)} + ${fmt(a)}·${fmt(c)}.`,`Tính hợp lí: (${fmt(x)} + ${fmt(y)}) ${MINUS} ${fmt(x)}.`],
    [[`= ${fmt(a)}·(${fmt(b)} + ${fmt(c)}) = ${fmt(a)}·10`,`= ${fmt(Math.round(a*100)/10)}.`],[`= ${fmt(x)} + ${fmt(y)} ${MINUS} ${fmt(x)} = (${fmt(x)} ${MINUS} ${fmt(x)}) + ${fmt(y)}`,`= ${fmt(y)}.`]],()=>Math.abs(b+c-10)<1e-9)});
LX('tl',6,29,'tl6m-29-shop','TH',r=>{const p1=r.int(150,350)/10,k1=r.int(2,5),p2=r.int(80,250)/10,k2=r.pick([1.5,2.5,0.5,2]),M=r.pick([100,150,200]);const t=Math.round((p1*k1+p2*k2)*100)/100;if(t>=M)return T.tl['tl6m-29-shop'].gen(r);
  return lxTL('Số thập phân trong thực tế',[`Mẹ mua ${k1} kg cam giá ${fmt(p1)} nghìn đồng/kg và ${fmt(k2)} kg nho giá ${fmt(p2)} nghìn đồng/kg. Mẹ phải trả bao nhiêu tiền?`,`Mẹ đưa ${M} nghìn đồng. Người bán trả lại mẹ bao nhiêu tiền?`],
    [[`${k1}·${fmt(p1)} + ${fmt(k2)}·${fmt(p2)} = ${fmt(Math.round(p1*k1*100)/100)} + ${fmt(Math.round(p2*k2*100)/100)}`,`= ${fmt(t)} (nghìn đồng).`],[`${M} ${MINUS} ${fmt(t)}`,`= ${fmt(Math.round((M-t)*100)/100)} (nghìn đồng).`]],()=>true)});
/* Bài 30: Làm tròn và ước lượng */
LX('tln',6,30,'t6m-30-ten','NB',r=>{const a=r.int(100,9999)+r.int(1,99)/100,v=Math.round(a/10)*10,u=Math.floor(a)%10;
  return{kind:'tln',stem:`Làm tròn số ${fmt(a)} đến hàng chục.`,ans:v,unit:'',sol:`Chữ số hàng đơn vị là ${u} ${u>=5?'≥':'<'} 5 nên ${fmt(a)} ≈ ${v}.`,chk:()=>v===(u>=5?Math.floor(a/10)*10+10:Math.floor(a/10)*10)}});
LX('tln',6,30,'t6m-30-est','TH',r=>{const xs=[r.int(11,99)*10+r.int(1,9),r.int(11,99)*10+r.int(1,9),r.int(11,99)*10+r.int(1,9)];if(xs.some(x=>x%10===5))return T.tln['t6m-30-est'].gen(r);const rs=xs.map(x=>Math.round(x/10)*10),v=l2Sum(rs);
  return{kind:'tln',stem:`Làm tròn các số ${xs.join('; ')} đến hàng chục rồi ước lượng tổng ${xs.join(' + ')}.`,ans:v,unit:'',sol:`${xs.map((x,i)=>`${x} ≈ ${rs[i]}`).join('; ')}. Tổng ≈ ${rs.join(' + ')} = ${v}.`,chk:()=>true}});
LX('ds',6,30,'ds6m-30-pi','TH',r=>{const P=r.pick([[3.14159,'π = 3,14159…','π'],[1.41421,'√2 = 1,41421…','√2'],[2.71828,'số e = 2,71828…','số e'],[1.73205,'√3 = 1,73205…','√3']]),x=P[0],s=P[2];
  const R=d=>Math.round(x*10**d)/10**d,W=d=>l2N(Math.round((R(d)+10**-d)*10**d)/10**d),dg=d=>Math.floor(x*10**d)%10;
  return mkDS(r,{stem:`Biết ${P[1]} Xét tính đúng sai của các khẳng định sau:`,items:[1,2,0,3].map(d=>({t:`Làm tròn ${s} đến hàng ${['đơn vị','phần mười','phần trăm','phần nghìn'][d]} được ${l2N(R(d))}.`,f:`Làm tròn ${s} đến hàng ${['đơn vị','phần mười','phần trăm','phần nghìn'][d]} được ${W(d)}.`,why:`Chữ số ngay sau hàng làm tròn là ${dg(d+1)} ${dg(d+1)>=5?'≥':'<'} 5.`})),chk:()=>true})});
/* Bài 32: Điểm và đường thẳng */
LX('ds',6,32,'ds6m-32-lines','TH',r=>{const n=r.int(4,10),v=n*(n-1)/2;
  return mkDS(r,{stem:`Cho ${n} điểm, trong đó không có ba điểm nào thẳng hàng. Vẽ các đường thẳng đi qua từng cặp điểm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Qua mỗi điểm vẽ được ${n-1} đường thẳng.`,f:`Qua mỗi điểm vẽ được ${n} đường thẳng.`,why:`Nối điểm đó với ${n-1} điểm còn lại.`},
    {t:`Vẽ được tất cả ${v} đường thẳng.`,f:`Vẽ được tất cả ${n*(n-1)} đường thẳng.`,why:`${n}·${n-1} : 2 = ${v} (mỗi đường thẳng được đếm hai lần).`},
    {t:`Qua hai điểm phân biệt có đúng một đường thẳng.`,f:`Qua hai điểm phân biệt có vô số đường thẳng.`,why:`Tính chất: có một và chỉ một đường thẳng đi qua hai điểm phân biệt.`},
    {t:`Nếu thêm một điểm (vẫn không có ba điểm nào thẳng hàng) thì vẽ thêm được ${n} đường thẳng.`,f:`Nếu thêm một điểm (vẫn không có ba điểm nào thẳng hàng) thì vẽ thêm được ${n+1} đường thẳng.`,why:`Điểm mới nối với ${n} điểm cũ.`}],chk:()=>true})});
LX('ds',6,32,'ds6m-32-pos','NB',r=>{const P=lxPick(r,['A','B','C','M','N','P','Q','K'],4),d=r.pick(['a','d','m','xy']);
  return mkDS(r,{stem:`Cho đường thẳng ${I(d)}. Điểm ${P[0]}, ${P[1]} thuộc ${I(d)}; điểm ${P[2]} không thuộc ${I(d)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${P[0]} ∈ ${I(d)} và ${P[2]} ∉ ${I(d)}.`,f:`${P[0]} ∉ ${I(d)} và ${P[2]} ∈ ${I(d)}.`,why:`Theo giả thiết.`},
    {t:`Ba điểm ${P[0]}, ${P[1]}, ${P[2]} không thẳng hàng.`,f:`Ba điểm ${P[0]}, ${P[1]}, ${P[2]} thẳng hàng.`,why:`Đường thẳng qua ${P[0]}, ${P[1]} là ${I(d)}, mà ${P[2]} ∉ ${I(d)}.`},
    {t:`Đường thẳng ${P[0]}${P[2]} và đường thẳng ${I(d)} cắt nhau tại ${P[0]}.`,f:`Đường thẳng ${P[0]}${P[2]} và đường thẳng ${I(d)} song song.`,why:`Hai đường thẳng phân biệt có điểm chung ${P[0]}.`},
    {t:`Đường thẳng ${P[0]}${P[1]} trùng với đường thẳng ${I(d)}.`,f:`Đường thẳng ${P[0]}${P[1]} cắt đường thẳng ${I(d)}.`,why:`Qua hai điểm ${P[0]}, ${P[1]} chỉ có một đường thẳng.`}],chk:()=>true})});
LX('tln',6,32,'t6m-32-mix','VD',r=>{const n=r.int(3,9),v=n+1;
  return{kind:'tln',stem:`Cho ${n} điểm thẳng hàng và một điểm O không nằm trên đường thẳng đó. Vẽ các đường thẳng đi qua từng cặp điểm trong ${n+1} điểm trên. Vẽ được bao nhiêu đường thẳng?`,ans:v,unit:'',sol:`${n} điểm thẳng hàng cho 1 đường thẳng; O nối với ${n} điểm cho ${n} đường thẳng. Tổng: 1 + ${n} = ${v}.`,chk:()=>true}});
/* Bài 34: Đoạn thẳng. Độ dài đoạn thẳng */
LX('ds',6,34,'ds6m-34-btw','TH',r=>{const a=r.int(2,12),b=r.int(2,12);if(a===b)return T.ds['ds6m-34-btw'].gen(r);
  return mkDS(r,{stem:`Cho điểm C nằm giữa hai điểm A và B, AC = ${a} cm, CB = ${b} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`AB = ${a+b} cm.`,f:`AB = ${Math.abs(a-b)} cm.`,why:`C nằm giữa A, B nên AB = AC + CB = ${a+b} cm.`},
    {t:`Ba điểm A, B, C thẳng hàng.`,f:`Ba điểm A, B, C không thẳng hàng.`,why:`C nằm giữa A và B.`},
    {t:`${a>b?'AC > CB':'AC &lt; CB'}.`,f:`${a>b?'AC &lt; CB':'AC > CB'}.`,why:`${a} ${a>b?'>':'<'} ${b}.`},
    {t:`C ${a===b?'là':'không là'} trung điểm của AB.`,f:`C ${a===b?'không là':'là'} trung điểm của AB.`,why:`AC ≠ CB.`}],chk:()=>a!==b})});
LX('nlc',6,34,'m6m-34-unit','TH',r=>{const a=r.int(40,150),c=r.int(5,15)/10,e=r.int(4,15),lens=[a/10,c*10,e];if(new Set(lens).size<3)return T.nlc['m6m-34-unit'].gen(r);
  const mx=lens.indexOf(Math.max(...lens)),names=['AB','CD','EF'];
  return mkTxt(r,{stem:`Cho ba đoạn thẳng: AB = ${a} mm; CD = ${fmt(c)} dm; EF = ${e} cm. Đoạn thẳng dài nhất là`,correct:`đoạn ${names[mx]}`,wrongs:[...names.filter((_,i)=>i!==mx).map(n=>`đoạn ${n}`),'ba đoạn dài bằng nhau'],sol:`Đổi ra xentimét: AB = ${fmt(lens[0])} cm, CD = ${fmt(lens[1])} cm, EF = ${e} cm. Đoạn dài nhất là ${names[mx]}.`,chk:()=>true})});
LX('tl',6,34,'tl6m-34-ray','TH',r=>{const a=r.int(2,9),b=a+r.int(2,9);
  return lxTL('Độ dài đoạn thẳng',[`Trên tia Ox lấy hai điểm A, B sao cho OA = ${a} cm, OB = ${b} cm. Trong ba điểm O, A, B, điểm nào nằm giữa hai điểm còn lại?`,`Tính độ dài đoạn thẳng AB.`],
    [[`A, B cùng nằm trên tia Ox và OA &lt; OB (${a} &lt; ${b})`,`nên điểm A nằm giữa O và B.`],[`OA + AB = OB`,`AB = ${b} − ${a} = ${b-a} (cm).`]],()=>true)});
/* Bài 35: Trung điểm của đoạn thẳng */
LX('nlc',6,35,'m6m-35-ab','NB',r=>{const a=r.int(3,25)+r.pick([0,.5]);
  return mkNum(r,{stem:`Cho M là trung điểm của đoạn thẳng AB và AM = ${fmt(a)} cm. Độ dài đoạn thẳng AB là`,correct:2*a,cands:[a,a/2,a+2,3*a],f:x=>fmt(x)+' cm',sol:`AB = 2·AM = 2·${fmt(a)} = ${fmt(2*a)} (cm).`,chk:()=>true})});
LX('tln',6,35,'t6m-35-two','VD',r=>{const a=2*r.int(2,10),b=2*r.int(2,10),v=(a+b)/2;
  return{kind:'tln',stem:`Cho ba điểm A, B, C thẳng hàng, B nằm giữa A và C, AB = ${a} cm, BC = ${b} cm. Gọi M, N lần lượt là trung điểm của AB và BC. Tính độ dài MN (đơn vị: cm).`,ans:v,unit:'cm',sol:`MB = ${a} : 2 = ${a/2} cm, BN = ${b} : 2 = ${b/2} cm; B nằm giữa M và N nên MN = ${a/2} + ${b/2} = ${v} (cm).`,chk:()=>true}});
LX('ds',6,35,'ds6m-35-opp','TH',r=>{const a=r.int(2,12),b=r.int(2,12);if(a===b)return T.ds['ds6m-35-opp'].gen(r);
  return mkDS(r,{stem:`Trên đường thẳng xy lấy điểm O. Lấy A thuộc tia Ox, B thuộc tia Oy sao cho OA = ${a} cm, OB = ${b} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm O nằm giữa hai điểm A và B.`,f:`Điểm A nằm giữa hai điểm O và B.`,why:`A, B thuộc hai tia đối nhau Ox, Oy.`},
    {t:`AB = ${a+b} cm.`,f:`AB = ${Math.abs(a-b)} cm.`,why:`AB = OA + OB = ${a+b} cm.`},
    {t:`O không là trung điểm của AB.`,f:`O là trung điểm của AB.`,why:`OA ≠ OB.`},
    {t:`Trung điểm I của AB cách A một khoảng ${fmt((a+b)/2)} cm.`,f:`Trung điểm I của AB cách A một khoảng ${a+b} cm.`,why:`IA = AB : 2 = ${fmt((a+b)/2)} cm.`}],chk:()=>true})});
/* Bài 37: Số đo góc */
LX('tln',6,37,'t6m-37-min','TH',r=>{const k=r.pick([5,10,15,20,25,30,40,45,50]),v=6*k;
  return{kind:'tln',stem:`Kim phút của đồng hồ quay được một vòng (360°) trong 60 phút. Trong ${k} phút, kim phút quay được một góc bao nhiêu độ?`,ans:v,unit:'°',sol:`Mỗi phút kim phút quay 360° : 60 = 6°; ${k} phút quay ${k}·6° = ${v}°.`,chk:()=>true}});
const l6Kind=a=>a<90?'góc nhọn':a===90?'góc vuông':a<180?'góc tù':'góc bẹt';
LX('tl',6,37,'tl6m-37-type','TH',r=>{const as=[...new Set([r.int(15,85),90,r.int(95,175),180,r.int(10,88),r.int(92,178)])];const S=lxPick(r,as,5);const nm=['A','B','C','D','E'];
  return lxTL('Phân loại góc',[`Cho các góc có số đo: ${S.map((a,i)=>`∠${nm[i]} = ${a}°`).join('; ')}. Mỗi góc là góc nhọn, góc vuông, góc tù hay góc bẹt?`,`Sắp xếp các góc trên theo thứ tự số đo tăng dần.`],
    [[S.map((a,i)=>`∠${nm[i]}: ${l6Kind(a)}`).slice(0,3).join('; ')+';',S.map((a,i)=>`∠${nm[i]}: ${l6Kind(a)}`).slice(3).join('; ')+'.'],[`So sánh số đo:`,S.map((a,i)=>[a,nm[i]]).sort((u,v)=>u[0]-v[0]).map(z=>'∠'+z[1]).join(' &lt; ')+'.']],()=>new Set(S).size===S.length)});
LX('ds',6,37,'ds6m-37-kind','NB',r=>{const a=r.int(10,85),b=r.int(95,175),c=r.pick([90,180]);
  return mkDS(r,{stem:`Cho ∠xOy = ${a}°, ∠mAn = ${b}°, ∠pBq = ${c}°. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`∠xOy là góc nhọn.`,f:`∠xOy là góc tù.`,why:`0° &lt; ${a}° &lt; 90°.`},
    {t:`∠mAn là góc tù.`,f:`∠mAn là góc nhọn.`,why:`90° &lt; ${b}° &lt; 180°.`},
    {t:`∠pBq là góc ${c===90?'vuông':'bẹt'}.`,f:`∠pBq là góc ${c===90?'bẹt':'vuông'}.`,why:`Số đo bằng ${c}°.`},
    {t:`∠xOy &lt; ∠mAn.`,f:`∠xOy > ∠mAn.`,why:`${a}° &lt; ${b}°.`}],chk:()=>true})});
/* Bài 38: Dữ liệu và thu thập dữ liệu */
const L6_DATA=[{what:'chiều cao (cm) của một số bạn lớp 6A',ok:()=>[138,142,145,150,147,139],bad:[260,-140,15]},{what:'số anh chị em ruột của một số bạn trong tổ',ok:()=>[0,1,2,1,3,1],bad:[-1,25,1.5]},{what:'điểm kiểm tra môn Toán (thang điểm 10) của một số bạn',ok:()=>[7,8,9,6,10,8],bad:[11,-2,15]}];
LX('tl',6,38,'tl6m-38-bad','TH',r=>{const D=r.pick(L6_DATA),o=r.shuffle(D.ok()).slice(0,5),b=r.pick(D.bad),arr=r.shuffle([...o,b]);
  return lxTL('Dữ liệu không hợp lí',[`Bạn Minh ghi lại ${D.what}: ${arr.map(fmt).join('; ')}. Trong dãy dữ liệu trên, giá trị nào không hợp lí? Vì sao?`,`Dãy dữ liệu trên có phải là số liệu không? Nêu một cách thu thập dữ liệu này.`],
    [[`Giá trị không hợp lí: ${fmt(b)}.`,`Vì ${D.what.split(' của')[0]} không thể bằng ${fmt(b)}.`],[`Dãy dữ liệu là số liệu (dữ liệu là số).`,`Có thể thu thập bằng cách hỏi trực tiếp hoặc đo, xem hồ sơ.`]],()=>true)});
LX('tl',6,38,'tl6m-38-tally','TH',r=>{const C=r.pick([['Táo','Cam','Xoài','Chuối'],['Bóng đá','Cầu lông','Bơi','Cờ vua'],['Xanh','Đỏ','Vàng','Tím']]),n=r.shuffle([r.int(2,9),r.int(2,9),r.int(2,9),r.int(2,9)]);if(new Set(n).size<4)return T.tl['tl6m-38-tally'].gen(r);
  const seq=r.shuffle(C.flatMap((c,i)=>Array(n[i]).fill(c))),mx=n.indexOf(Math.max(...n));
  return lxTL('Thu thập và phân loại dữ liệu',[`Kết quả hỏi các bạn trong lớp về lựa chọn yêu thích như sau: ${seq.join(', ')}. Có bao nhiêu bạn được hỏi?`,`Mỗi lựa chọn có bao nhiêu bạn chọn? Lựa chọn nào được nhiều bạn chọn nhất?`],
    [[`Đếm các dữ liệu trong dãy:`,`có ${l2Sum(n)} bạn được hỏi.`],[C.map((c,i)=>`${c}: ${n[i]}`).join('; ')+'.',`Nhiều nhất: ${C[mx]} (${n[mx]} bạn).`]],()=>true)});
LX('ds',6,38,'ds6m-38-type','NB',r=>{const X=lxPick(r,[['Cân nặng (kg) của các bạn trong lớp',1],['Màu sắc yêu thích của các bạn trong tổ',0],['Số học sinh vắng mỗi ngày',1],['Tên các môn thể thao bạn Hà thích',0],['Nhiệt độ cao nhất mỗi ngày trong tuần',1],['Nơi sinh của các bạn trong lớp',0]],4);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:X.map(([s,num])=>({t:`“${s}” ${num?'là':'không phải là'} số liệu.`,f:`“${s}” ${num?'không phải là':'là'} số liệu.`,why:num?'Dữ liệu là số.':'Dữ liệu không phải là số.'})),chk:()=>true})});
/* Bài 39: Bảng thống kê và biểu đồ tranh */
LX('nlc',6,39,'m6m-39-icon','NB',r=>{const k=r.pick([2,4,5,10,20,50]),m=r.int(3,9),v=k*m;
  return mkNum(r,{stem:`Trong một biểu đồ tranh, mỗi biểu tượng ★ ứng với ${k} học sinh. Để biểu diễn ${v} học sinh cần vẽ bao nhiêu biểu tượng ★?`,correct:m,cands:[v,m+1,m*2,v/2].filter(Number.isInteger),sol:`${v} : ${k} = ${m} (biểu tượng).`,chk:()=>true})});
LX('nlc',6,39,'m6m-39-total','TH',r=>{const P=r.pick(PICT6),k=r.pick([2,5,10]),vals=P.cats.map(()=>k*r.int(1,7)),S=l2Sum(vals);
  return mkNum(r,{stem:`Biểu đồ tranh dưới đây cho biết ${P.what}.<div class="figure">${pict6(P.cats,vals,k,P.lab)}</div>Tổng số lượng là`,correct:S,cands:[S/k,S+k,S-k,S+2*k],sol:`Có ${S/k} biểu tượng ★, mỗi biểu tượng ứng với ${k}: ${S/k}·${k} = ${S}.`,chk:()=>true})});
LX('tl',6,39,'tl6m-39-draw','TH',r=>{const P=r.pick(PICT6),k=r.pick([5,10]);let vals;do{vals=P.cats.map(()=>k*r.int(1,6))}while(vals.filter(v=>v===Math.max(...vals)).length>1);const mx=vals.indexOf(Math.max(...vals));
  return lxTL('Bảng thống kê và biểu đồ tranh',[`Bảng sau cho biết ${P.what}:<div class="figure">${tableHTML([P.lab,...P.cats],[['Số lượng',...vals]])}</div>Vẽ biểu đồ tranh, mỗi biểu tượng ★ ứng với ${k}: mỗi ${P.lab.toLowerCase()} cần bao nhiêu biểu tượng?`,`Tính tổng số lượng và cho biết ${P.lab.toLowerCase()} nào có số lượng lớn nhất.`],
    [[`Số biểu tượng = số lượng : ${k}:`,P.cats.map((c,i)=>`${c}: ${vals[i]/k}`).join('; ')+'.'],[`Tổng: ${vals.join(' + ')} = ${l2Sum(vals)}.`,`Lớn nhất: ${P.cats[mx]} (${vals[mx]}).`]],()=>true)});
/* Bài 40: Biểu đồ cột */
LX('tl',6,40,'tl6m-40-read','TH',r=>{const B=r.pick(BAR6),ns=B.cats.map(()=>r.int(3,20));const mx=Math.max(...ns),mn=Math.min(...ns);if(ns.filter(v=>v===mx).length>1||ns.filter(v=>v===mn).length>1)return T.tl['tl6m-40-read'].gen(r);
  return lxTL('Đọc biểu đồ cột',[`Biểu đồ cột dưới đây biểu diễn ${B.what}.<div class="figure">${barSVG(B.cats,ns)}</div>Lập bảng thống kê tương ứng.`,`Chênh lệch giữa số lượng lớn nhất và nhỏ nhất là bao nhiêu?`],
    [[`Đọc chiều cao từng cột:`,B.cats.map((c,i)=>`${c}: ${ns[i]}`).join('; ')+'.'],[`Lớn nhất ${mx} (${B.cats[ns.indexOf(mx)]}), nhỏ nhất ${mn} (${B.cats[ns.indexOf(mn)]}).`,`Chênh lệch: ${mx} − ${mn} = ${mx-mn}.`]],()=>true)});
LX('tl',6,40,'tl6m-40-avg','VD',r=>{const B=r.pick(BAR6),n=B.cats.length;let ns;do{ns=B.cats.map(()=>r.int(4,20))}while(l2Sum(ns)%n!==0);const S=l2Sum(ns),av=S/n,up=ns.filter(v=>v>av).length;
  return lxTL('Biểu đồ cột',[`Biểu đồ cột dưới đây biểu diễn ${B.what}.<div class="figure">${barSVG(B.cats,ns)}</div>Tính tổng số lượng.`,`Trung bình mỗi ${B.lab.toLowerCase()} là bao nhiêu? Có bao nhiêu ${B.lab.toLowerCase()} có số lượng lớn hơn số trung bình đó?`],
    [[`Tổng: ${ns.join(' + ')}`,`= ${S}.`],[`Trung bình: ${S} : ${n} = ${av}.`,`Có ${up} ${B.lab.toLowerCase()} lớn hơn ${av}.`]],()=>true)});
LX('nlc',6,40,'m6m-40-diff','TH',r=>{const B=r.pick(BAR6),ns=B.cats.map(()=>r.int(3,20)),[i,j]=lxPick(r,[...B.cats.keys()],2);if(ns[i]===ns[j])return T.nlc['m6m-40-diff'].gen(r);const v=Math.abs(ns[i]-ns[j]);
  return mkNum(r,{stem:`Biểu đồ cột dưới đây biểu diễn ${B.what}.<div class="figure">${barSVG(B.cats,ns)}</div>Số lượng của ${B.cats[i]} và ${B.cats[j]} chênh lệch nhau bao nhiêu?`,correct:v,cands:[ns[i]+ns[j],ns[i],ns[j],v+1],sol:`${B.cats[i]}: ${ns[i]}, ${B.cats[j]}: ${ns[j]}; chênh lệch ${v}.`,chk:()=>true})});
/* Bài 41: Biểu đồ cột kép */
const L6_B2=[{cats:['6A','6B','6C','6D'],names:['Nam','Nữ'],what:'số học sinh nam và nữ của các lớp khối 6',u:'học sinh'},{cats:['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm'],names:['6A','6B'],what:'số sách hai lớp 6A và 6B mượn ở thư viện',u:'quyển'},{cats:['Toán','Ngữ văn','Tiếng Anh'],names:['Lớp 6A','Lớp 6B'],what:'số học sinh đạt điểm giỏi các môn của hai lớp',u:'học sinh'}];
LX('nlc',6,41,'m6m-41-tot','TH',r=>{const B=r.pick(L6_B2),v1=B.cats.map(()=>r.int(5,22)),v2=B.cats.map(()=>r.int(5,22)),i=r.int(0,B.cats.length-1),v=v1[i]+v2[i];
  return mkNum(r,{stem:`Biểu đồ cột kép dưới đây cho biết ${B.what}.<div class="figure">${bar2SVG(B.cats,v1,v2,B.names)}</div>Tổng số ${B.u} ở cột “${B.cats[i]}” là`,correct:v,cands:[v1[i],v2[i],Math.abs(v1[i]-v2[i]),v+2],sol:`${B.names[0]}: ${v1[i]}, ${B.names[1]}: ${v2[i]}; tổng ${v}.`,chk:()=>true})});
LX('tln',6,41,'t6m-41-more','TH',r=>{const B=r.pick(L6_B2);let v1,v2;do{v1=B.cats.map(()=>r.int(5,22));v2=B.cats.map(()=>r.int(5,22))}while(v1.some((x,i)=>x===v2[i]));const k=v1.filter((x,i)=>x>v2[i]).length;
  return{kind:'tln',stem:`Biểu đồ cột kép dưới đây cho biết ${B.what}.<div class="figure">${bar2SVG(B.cats,v1,v2,B.names)}</div>Trong các mục ${B.cats.join(', ')}, có bao nhiêu mục mà số liệu của ${B.names[0]} lớn hơn của ${B.names[1]}?`,ans:k,unit:'',sol:B.cats.map((c,i)=>`${c}: ${v1[i]} và ${v2[i]}`).join('; ')+`. Có ${k} mục.`,chk:()=>true}});
LX('ds',6,41,'ds6m-41-read','TH',r=>{const B=r.pick(L6_B2);let v1,v2;do{v1=B.cats.map(()=>r.int(5,22));v2=B.cats.map(()=>r.int(5,22))}while(l2Sum(v1)===l2Sum(v2)||v1.some((x,i)=>x===v2[i]));const S1=l2Sum(v1),S2=l2Sum(v2),i=r.int(0,B.cats.length-1);
  return mkDS(r,{stem:`Biểu đồ cột kép dưới đây cho biết ${B.what}.<div class="figure">${bar2SVG(B.cats,v1,v2,B.names)}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Tổng số liệu của ${B.names[0]} là ${S1}.`,f:`Tổng số liệu của ${B.names[0]} là ${S1+r.pick([2,3,5])}.`,why:`${v1.join(' + ')} = ${S1}.`},
    {t:`Tổng số liệu của ${B.names[0]} ${S1>S2?'lớn':'nhỏ'} hơn của ${B.names[1]}.`,f:`Tổng số liệu của ${B.names[0]} ${S1>S2?'nhỏ':'lớn'} hơn của ${B.names[1]}.`,why:`${S1} và ${v2.join(' + ')} = ${S2}.`},
    {t:`Ở “${B.cats[i]}”, ${v1[i]>v2[i]?B.names[0]:B.names[1]} có số liệu lớn hơn.`,f:`Ở “${B.cats[i]}”, ${v1[i]>v2[i]?B.names[1]:B.names[0]} có số liệu lớn hơn.`,why:`${v1[i]} và ${v2[i]}.`},
    {t:`Ở “${B.cats[i]}”, hai số liệu chênh lệch ${Math.abs(v1[i]-v2[i])}.`,f:`Ở “${B.cats[i]}”, hai số liệu chênh lệch ${Math.abs(v1[i]-v2[i])+1}.`,why:`|${v1[i]} − ${v2[i]}| = ${Math.abs(v1[i]-v2[i])}.`}],chk:()=>true})});
/* Bài 42: Kết quả có thể và sự kiện trong trò chơi, thí nghiệm */
LX('tl',6,42,'tl6m-42-cards','TH',r=>{const n=r.int(8,20),k=r.pick([2,3,4,5]),mul=[];for(let i=1;i<=n;i++)if(i%k===0)mul.push(i);const pr=[];for(let i=1;i<=n;i++)if(isPrime(i))pr.push(i);
  return lxTL('Kết quả có thể của thí nghiệm',[`Một hộp có ${n} tấm thẻ đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Liệt kê các kết quả có thể. Có bao nhiêu kết quả?`,`Liệt kê các kết quả làm cho sự kiện “Số ghi trên thẻ chia hết cho ${k}” xảy ra và các kết quả làm cho sự kiện “Số ghi trên thẻ là số nguyên tố” xảy ra.`],
    [[`Các kết quả có thể: 1; 2; …; ${n}.`,`Có ${n} kết quả.`],[`Chia hết cho ${k}: ${mul.join('; ')}.`,`Số nguyên tố: ${pr.join('; ')}.`]],()=>true)});
LX('tl',6,42,'tl6m-42-coin','TH',r=>{const ev=r.pick([['tổng số chấm bằng 7',a=>a===7],['tổng số chấm bằng 12',a=>a===12],['tổng số chấm nhỏ hơn 4',a=>a<4],['tổng số chấm lớn hơn 10',a=>a>10]]);const ok=[];for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(ev[1](i+j))ok.push(`(${i}; ${j})`);
  return lxTL('Sự kiện trong trò chơi',[`Gieo hai con xúc xắc một lúc, ghi kết quả là cặp (số chấm xúc xắc thứ nhất; số chấm xúc xắc thứ hai). Có bao nhiêu kết quả có thể?`,`Liệt kê các kết quả làm cho sự kiện “${ev[0]}” xảy ra.`],
    [[`Mỗi xúc xắc có 6 kết quả,`,`nên có 6·6 = 36 kết quả có thể.`],[`Các kết quả: ${ok.join('; ')}.`,`Có ${ok.length} kết quả.`]],()=>true)});
LX('tln',6,42,'t6m-42-spin','TH',r=>{const n=r.int(6,12),k=r.pick([2,3]);const v=Math.floor(n/k);
  return{kind:'tln',stem:`Một tấm bìa tròn được chia thành ${n} phần bằng nhau ghi các số từ 1 đến ${n}. Quay tấm bìa và xem mũi tên chỉ vào số nào. Có bao nhiêu kết quả làm cho sự kiện “Mũi tên chỉ vào số chia hết cho ${k}” xảy ra?`,ans:v,unit:'',sol:`Các số chia hết cho ${k} từ 1 đến ${n}: ${[...Array(v)].map((_,i)=>k*(i+1)).join('; ')}. Có ${v} kết quả.`,chk:()=>true}});

/* ============================ LỚP 7 ============================ */
const l7Q=q=>qh(q),l7P=q=>q[0]<0?`(${qh(q)})`:qh(q);/* số hữu tỉ, âm thì có ngoặc */
const l7R=r=>{for(;;){const d=r.pick([2,3,4,5,6,8,9,10]),n=r.nz(-9,9);const q=Q(n,d);if(q[1]>1)return q}};
/* Bài 2: Cộng, trừ, nhân, chia số hữu tỉ */
LX('nlc',7,2,'m7m-2-div','TH',r=>{const a=l7R(r),b=l7R(r),v=qdiv(a,b);
  return mkTxt(r,{stem:`Kết quả của phép tính ${l7Q(a)} : ${l7P(b)} là`,correct:qh(v),wrongs:[qh(qmul(a,b)),qh(Q(-v[0],v[1])),qh(qdiv(b,a)),qh(qadd(v,[1,1]))].filter(w=>w!==qh(v)),sol:`${l7Q(a)} : ${l7P(b)} = ${l7Q(a)}·${l7P(Q(b[1],b[0]))} = ${qh(v)}.`,chk:()=>true})});
LX('nlc',7,2,'m7m-2-sum','TH',r=>{const a=l7R(r),b=l7R(r),c=l7R(r),v=qadd(qsub(a,b),c);
  return mkTxt(r,{stem:`Giá trị của biểu thức ${l7Q(a)} ${MINUS} ${l7P(b)} + ${l7P(c)} là`,correct:qh(v),wrongs:[qh(qadd(qadd(a,b),c)),qh(qsub(qsub(a,b),c)),qh(Q(-v[0],v[1])),qh(qadd(v,[1,2])),qh(qsub(v,[1,2])),qh(qadd(v,[1,1]))].filter(w=>w!==qh(v)),sol:`= ${qh(qsub(a,b))} + ${l7P(c)} = ${qh(v)}.`,chk:()=>true})});
LX('ds',7,2,'ds7m-2-ops','TH',r=>{const a=l7R(r),b=l7R(r);if(!qsub(a,b)[0])return T.ds['ds7m-2-ops'].gen(r);const s=qadd(a,b),d=qsub(a,b),p=qmul(a,b),q=qdiv(a,b),bad=x=>qh(qadd(x,[1,1]));
  return mkDS(r,{stem:`Cho ${I('x')} = ${l7Q(a)} và ${I('y')} = ${l7Q(b)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('x')} + ${I('y')} = ${qh(s)}.`,f:`${I('x')} + ${I('y')} = ${bad(s)}.`,why:`${l7Q(a)} + ${l7P(b)} = ${qh(s)}.`},
    {t:`${I('x')} ${MINUS} ${I('y')} = ${qh(d)}.`,f:`${I('x')} ${MINUS} ${I('y')} = ${qh(Q(-d[0],d[1]))}.`,why:`${l7Q(a)} ${MINUS} ${l7P(b)} = ${qh(d)}.`},
    {t:`${I('x')}·${I('y')} = ${qh(p)}.`,f:`${I('x')}·${I('y')} = ${bad(p)}.`,why:`${l7Q(a)}·${l7P(b)} = ${qh(p)}.`},
    {t:`${I('x')} : ${I('y')} = ${qh(q)}.`,f:`${I('x')} : ${I('y')} = ${qh(Q(q[1],q[0]))===qh(q)?bad(q):qh(Q(q[1],q[0]))}.`,why:`${l7Q(a)} : ${l7P(b)} = ${qh(q)}.`}],chk:()=>true})});
/* Bài 4: Thứ tự thực hiện các phép tính. Quy tắc chuyển vế */
LX('nlc',7,4,'m7m-4-x','TH',r=>{const a=l7R(r),x=l7R(r),b=qadd(x,a);
  return mkTxt(r,{stem:`Giá trị của ${I('x')} thoả mãn ${I('x')} + ${l7P(a)} = ${l7Q(b)} là`,correct:qh(x),wrongs:[...new Set([qh(qadd(b,a)),qh(Q(-x[0],x[1])),qh(qadd(x,[1,1])),qh(qsub(x,[1,1])),qh(qmul(x,[2,1]))])].filter(w=>w!==qh(x)),sol:`Chuyển vế: ${I('x')} = ${l7Q(b)} ${MINUS} ${l7P(a)} = ${qh(x)}.`,chk:()=>true})});
LX('nlc',7,4,'m7m-4-order','TH',r=>{const a=r.int(2,9),b=l7R(r),c=r.pick([2,3,4]),d=l7R(r);const v=qadd(Q(a),qmul(b,qdiv([c,1],[1,1]))),w=qsub(v,d);
  return mkTxt(r,{stem:`Giá trị của biểu thức ${a} + ${l7P(b)}·${c} ${MINUS} ${l7P(d)} là`,correct:qh(w),wrongs:[qh(qsub(qmul(qadd(Q(a),b),[c,1]),d)),qh(qadd(v,d)),qh(Q(-w[0],w[1])),qh(qadd(w,[1,1])),qh(qsub(w,[1,1])),qh(qadd(w,[1,2]))].filter(z=>z!==qh(w)),sol:`Nhân trước, cộng trừ sau: ${a} + ${qh(qmul(b,[c,1]))} ${MINUS} ${l7P(d)} = ${qh(w)}.`,chk:()=>true})});
LX('ds',7,4,'ds7m-4-move','TH',r=>{const a=l7R(r),b=l7R(r),x=qsub(b,a),c=l7R(r),y=qadd(b,c);
  return mkDS(r,{stem:`Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Nếu ${I('x')} + ${l7P(a)} = ${l7Q(b)} thì ${I('x')} = ${l7Q(b)} ${MINUS} ${l7P(a)}.`,f:`Nếu ${I('x')} + ${l7P(a)} = ${l7Q(b)} thì ${I('x')} = ${l7Q(b)} + ${l7P(a)}.`,why:`Chuyển một số hạng sang vế kia thì đổi dấu số hạng đó.`},
    {t:`Nghiệm của ${I('x')} + ${l7P(a)} = ${l7Q(b)} là ${I('x')} = ${qh(x)}.`,f:`Nghiệm của ${I('x')} + ${l7P(a)} = ${l7Q(b)} là ${I('x')} = ${qh(qadd(b,a))}.`.replace(`= ${qh(x)}.`,`= ${qh(qadd(x,[1,1]))}.`),why:`${I('x')} = ${l7Q(b)} ${MINUS} ${l7P(a)} = ${qh(x)}.`},
    {t:`Nếu ${I('y')} ${MINUS} ${l7P(c)} = ${l7Q(b)} thì ${I('y')} = ${qh(y)}.`,f:`Nếu ${I('y')} ${MINUS} ${l7P(c)} = ${l7Q(b)} thì ${I('y')} = ${qh(qsub(b,c))===qh(y)?qh(qadd(y,[1,1])):qh(qsub(b,c))}.`,why:`${I('y')} = ${l7Q(b)} + ${l7P(c)} = ${qh(y)}.`},
    {t:`Trong biểu thức không có dấu ngoặc chỉ gồm phép cộng, trừ, nhân, chia: thực hiện nhân, chia trước, cộng, trừ sau.`,f:`Trong biểu thức không có dấu ngoặc chỉ gồm phép cộng, trừ, nhân, chia: thực hiện cộng, trừ trước, nhân, chia sau.`,why:`Thứ tự thực hiện phép tính.`}],chk:()=>true})});
/* Bài 6: Số vô tỉ. Căn bậc hai số học */
LX('tl',7,6,'tl7m-6-sqrt','TH',r=>{const a=r.int(4,20),b=r.int(2,15),c=r.pick([0.25,0.49,0.64,1.21,1.44,2.25]);
  return lxTL('Căn bậc hai số học',[`Tính: √${a*a}; √${fmt(c)}; ${MINUS}√${b*b}.`,`Tính giá trị biểu thức A = √${a*a} + 2·√${b*b} ${MINUS} √${fmt(c)}.`],
    [[`√${a*a} = ${a}; √${fmt(c)} = ${fmt(Math.sqrt(c))};`,`${MINUS}√${b*b} = ${MINUS}${b}.`],[`A = ${a} + 2·${b} ${MINUS} ${fmt(Math.sqrt(c))}`,`= ${fmt(a+2*b-Math.sqrt(c))}.`]],()=>true)});
LX('tl',7,6,'tl7m-6-irr','TH',r=>{const xs=r.shuffle([[`√${r.pick([2,3,5,7,10,11])}`,1],[`√${r.pick([16,25,36,49])}`,0],[`${fmt(r.int(11,99)/10)}`,0],[`${r.pick(['0,(3)','0,1(6)','1,(27)'])}`,0],[`π`,1]]);
  const u=r.pick([2,3,5]),v=r.pick([3,5,7].filter(z=>z!==u)),val=Math.sqrt(u)+Math.sqrt(v);
  return lxTL('Số vô tỉ',[`Trong các số ${xs.map(x=>x[0]).join('; ')}, số nào là số vô tỉ?`,`Dùng máy tính cầm tay, tính rồi làm tròn đến hàng phần trăm: √${u} + √${v}.`],
    [[`Số vô tỉ là số viết được dưới dạng số thập phân vô hạn không tuần hoàn.`,`Các số vô tỉ: ${xs.filter(x=>x[1]).map(x=>x[0]).join('; ')}.`],[`√${u} + √${v} = ${String(val).slice(0,8).replace('.',',')}…`,`≈ ${dec(Math.round(val*100)/100,2)}.`]],()=>true)});
LX('tln',7,6,'t7m-6-side','TH',r=>{const a=r.int(3,30),S=a*a;
  return{kind:'tln',stem:`Một mảnh vườn hình vuông có diện tích ${S} m². Tính độ dài cạnh của mảnh vườn (đơn vị: m).`,ans:a,unit:'m',sol:`Cạnh = √${S} = ${a} (m).`,chk:()=>true}});
/* Bài 7: Tập hợp các số thực */
LX('ds',7,7,'ds7m-7-abs','TH',r=>{const a=r.int(2,9)+r.int(1,9)/10,b=r.pick([2,3,5,7]);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`|${MINUS}${fmt(a)}| = ${fmt(a)}.`,f:`|${MINUS}${fmt(a)}| = ${MINUS}${fmt(a)}.`,why:`Giá trị tuyệt đối của một số luôn không âm.`},
    {t:`Số đối của √${b} là ${MINUS}√${b}.`,f:`Số đối của √${b} là ${fr(1,'√'+b)}.`,why:`Hai số đối nhau có tổng bằng 0.`},
    {t:`√${b} là số thực.`,f:`√${b} không phải là số thực.`,why:`Số vô tỉ cũng là số thực.`},
    {t:`${MINUS}${fmt(a)} &lt; ${MINUS}√${b}.`.replace('&lt;',-a<-Math.sqrt(b)?'&lt;':'&gt;'),f:`${MINUS}${fmt(a)} &gt; ${MINUS}√${b}.`.replace('&gt;',-a<-Math.sqrt(b)?'&gt;':'&lt;'),why:`√${b} ≈ ${l2Dec(Math.sqrt(b))} nên so sánh ${fmt(a)} và ${l2Dec(Math.sqrt(b))}.`}],chk:()=>a!==Math.sqrt(b)})});
LX('tl',7,7,'tl7m-7-order','TH',r=>{const b=r.pick([2,3,5,6,7]),xs=[[`√${b}`,Math.sqrt(b)],[fmt(r.int(10,30)/10),0],[`${MINUS}${fmt(r.int(5,25)/10)}`,0],[`${MINUS}√${r.pick([2,3,5])}`,0],[`0`,0]].map(([s,v])=>[s,v||+s.replace(MINUS,'-').replace('√2','1.41421').replace(',','.')]);
  xs.forEach(x=>{if(x[0].startsWith(MINUS+'√'))x[1]=-Math.sqrt(+x[0].slice(2))});if(new Set(xs.map(x=>x[1].toFixed(4))).size<5)return T.tl['tl7m-7-order'].gen(r);const s=[...xs].sort((u,v)=>u[1]-v[1]);
  return lxTL('Thứ tự trong tập hợp số thực',[`Sắp xếp các số thực sau theo thứ tự tăng dần: ${r.shuffle(xs).map(x=>x[0]).join('; ')}.`,`Tìm giá trị tuyệt đối của số nhỏ nhất trong các số trên.`],
    [[`Dùng giá trị gần đúng của căn bậc hai để so sánh:`,`${s.map(x=>x[0]).join(' &lt; ')}.`],[`Số nhỏ nhất là ${s[0][0]},`,`|${s[0][0]}| = ${s[0][0].replace(MINUS,'')}.`]],()=>true)});
LX('tln',7,7,'t7m-7-absx','TH',r=>{const a=r.int(1,15)+r.pick([0,.5]),x=r.chance(.5);
  return{kind:'tln',stem:`Tìm số thực ${I('x')} ${x?'dương':'âm'}, biết |${I('x')}| = ${fmt(a)}.`,ans:x?a:-a,unit:'',sol:`|${I('x')}| = ${fmt(a)} nên ${I('x')} = ${fmt(a)} hoặc ${I('x')} = ${MINUS}${fmt(a)}; ${I('x')} ${x?'dương':'âm'} nên ${I('x')} = ${fmt(x?a:-a)}.`,chk:()=>true}});
/* Bài 8: Góc ở vị trí đặc biệt. Tia phân giác của một góc */
LX('tl',7,8,'tl7m-8-adj','TH',r=>{const a=r.int(20,160);if(a===90)return T.tl['tl7m-8-adj'].gen(r);
  return lxTL('Hai góc kề bù, hai góc đối đỉnh',[`Hai đường thẳng AB và CD cắt nhau tại O, ∠AOC = ${a}°. Tính ∠BOC.`,`Tính ∠BOD và ∠AOD.`],
    [[`∠AOC và ∠BOC là hai góc kề bù`,`nên ∠BOC = 180° − ${a}° = ${180-a}°.`],[`∠BOD = ∠AOC = ${a}° (đối đỉnh);`,`∠AOD = ∠BOC = ${180-a}° (đối đỉnh).`]],()=>true)});
LX('tln',7,8,'t7m-8-bis','TH',r=>{const a=2*r.int(10,85),t=r.chance(.5);
  return{kind:'tln',stem:t?`Tia Oz là tia phân giác của ∠xOy. Biết ∠xOy = ${a}°, tính ∠xOz (đơn vị: độ).`:`Tia Oz là tia phân giác của ∠xOy. Biết ∠xOz = ${a/2}°, tính ∠xOy (đơn vị: độ).`,ans:t?a/2:a,unit:'°',sol:t?`∠xOz = ∠xOy : 2 = ${a/2}°.`:`∠xOy = 2·∠xOz = ${a}°.`,chk:()=>true}});
LX('nlc',7,8,'m7m-8-adjbis','VD',r=>{const a=r.int(20,160);if(a===90)return T.nlc['m7m-8-adjbis'].gen(r);const v=(180-a)/2;
  return mkNum(r,{stem:`Cho hai góc kề bù ∠xOy và ∠yOz, ∠xOy = ${a}°. Gọi Ot là tia phân giác của ∠yOz. Số đo ∠yOt là`,correct:v,cands:[a/2,180-a,90-a/2+(a%4?0:10),v+10],ok:x=>x>0&&Number.isFinite(x),f:x=>fmt(x)+'°',sol:`∠yOz = 180° − ${a}° = ${180-a}°; ∠yOt = ${180-a}° : 2 = ${fmt(v)}°.`,chk:()=>true})});
/* Bài 9: Hai đường thẳng song song và dấu hiệu nhận biết */
/* dùng tính chất của hai đường thẳng song song (Bài 10) */LX('tln',7,10,'t7m-9-same','TH',r=>{const a=r.int(30,150);if(a===90)return T.tln['t7m-9-same'].gen(r);
  return{kind:'tln',stem:`Đường thẳng c cắt hai đường thẳng a, b lần lượt tại A, B. Biết ∠A₁ = ${a}° và a ∥ b. Tính số đo góc B₂ là góc trong cùng phía với ∠A₁ (đơn vị: độ).`,ans:180-a,unit:'°',sol:`a ∥ b nên hai góc trong cùng phía bù nhau: ∠B₂ = 180° − ${a}° = ${180-a}°.`,chk:()=>true}});
LX('tl',7,9,'tl7m-9-sign','TH',r=>{const a=r.int(30,150),t=r.chance(.5),b=t?a:a+r.pick([-6,-4,4,6]);
  return lxTL('Dấu hiệu nhận biết hai đường thẳng song song',[`Đường thẳng c cắt hai đường thẳng a, b lần lượt tại A, B; ∠A₁ và ∠B₁ ở vị trí đồng vị, ∠A₁ = ${a}°, ∠B₁ = ${b}°. Hai đường thẳng a, b có song song không?`,`Kẻ đường thẳng d đi qua A và vuông góc với c. Tính góc tạo bởi d và a.`],
    [[t?`∠A₁ = ∠B₁ = ${a}° (cặp góc đồng vị bằng nhau)`:`∠A₁ ≠ ∠B₁ (${a}° ≠ ${b}°) nên cặp góc đồng vị không bằng nhau`,t?`nên a ∥ b.`:`do đó a và b không song song.`],[`d ⊥ c nên góc giữa d và c bằng 90°.`,`Góc tạo bởi d và a bằng ${Math.abs(90-a)}°${a>90?` (hoặc ${180-Math.abs(90-a)}°)`:` (hoặc ${180-Math.abs(90-a)}°)`}.`]],()=>true)});
LX('ds',7,10,'ds7m-9-alt','TH',r=>{const a=r.int(35,145);if(a===90)return T.ds['ds7m-9-alt'].gen(r);
  return mkDS(r,{stem:`Đường thẳng c cắt hai đường thẳng song song a, b lần lượt tại A, B. Biết góc A₁ = ${a}°; ∠A₁, ∠B₃ so le trong; ∠A₁, ∠B₁ đồng vị; ∠A₁, ∠B₂ trong cùng phía. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`∠B₃ = ${a}°.`,f:`∠B₃ = ${180-a}°.`,why:`Hai góc so le trong bằng nhau.`},
    {t:`∠B₁ = ${a}°.`,f:`∠B₁ = ${180-a}°.`,why:`Hai góc đồng vị bằng nhau.`},
    {t:`∠B₂ = ${180-a}°.`,f:`∠B₂ = ${a}°.`,why:`Hai góc trong cùng phía bù nhau.`},
    {t:`Góc kề bù với ∠A₁ bằng ${180-a}°.`,f:`Góc kề bù với ∠A₁ bằng ${a}°.`,why:`180° − ${a}° = ${180-a}°.`}],chk:()=>true})});
/* Bài 12: Tổng các góc trong một tam giác */
LX('tl',7,12,'tl7m-12-two','TH',r=>{const a=r.int(30,90),b=r.int(20,150-a),c=180-a-b;
  return lxTL('Tổng ba góc của tam giác',[`Cho tam giác ABC có ∠A = ${a}°, ∠B = ${b}°. Tính ∠C.`,`Tam giác ABC là tam giác nhọn, vuông hay tù? Vì sao?`],
    [[`∠A + ∠B + ∠C = 180°`,`∠C = 180° − ${a}° − ${b}° = ${c}°.`],[`Góc lớn nhất là ${Math.max(a,b,c)}°`,Math.max(a,b,c)<90?'< 90° nên tam giác ABC nhọn.':Math.max(a,b,c)===90?'= 90° nên tam giác ABC vuông.':'> 90° nên tam giác ABC tù.']],()=>c>0)});
LX('tl',7,12,'tl7m-12-right','TH',r=>{const b=r.int(20,70),k=r.int(5,b-5);
  return lxTL('Tam giác vuông',[`Cho tam giác ABC vuông tại A có ∠B = ${b}°. Tính ∠C.`,`Kẻ AH vuông góc với BC (H thuộc BC). Tính ∠BAH.`],
    [[`Trong tam giác vuông, hai góc nhọn phụ nhau:`,`∠C = 90° − ${b}° = ${90-b}°.`],[`Tam giác ABH vuông tại H nên ∠BAH = 90° − ∠B`,`= 90° − ${b}° = ${90-b}°.`]],()=>true)});
LX('nlc',7,12,'m7m-12-ratio','VD',r=>{const k=r.pick([[1,2,3],[2,3,4],[1,1,2],[2,3,5],[1,3,5],[3,4,5],[1,2,6]]),u=180/l2Sum(k);if(!Number.isInteger(u))return T.nlc['m7m-12-ratio'].gen(r);const v=k[2]*u;
  return mkNum(r,{stem:`Tam giác ABC có ∠A = ${k[0]===1?'':k[0]}${I('x')}, ∠B = ${k[1]===1?'':k[1]}${I('x')}, ∠C = ${k[2]}${I('x')}. Số đo góc C là`,correct:v,cands:[u,k[0]*u,k[1]*u,v+10,180-v],ok:x=>x>0&&x<180,f:x=>x+'°',sol:`${l2Sum(k)}${I('x')} = 180° nên ${I('x')} = ${u}°, ∠C = ${k[2]}·${u}° = ${v}°.`,chk:()=>true})});
/* Bài 13: Hai tam giác bằng nhau. Trường hợp c.c.c */
LX('tl',7,13,'tl7m-13-ccc','TH',r=>{const a=r.int(3,9),b=r.int(3,9),A=r.int(40,100);
  return lxTL('Trường hợp bằng nhau cạnh – cạnh – cạnh',[`Cho hai tam giác ABC và DEF có AB = DE = ${a} cm, BC = EF = ${b} cm, AC = DF. Chứng minh ΔABC = ΔDEF.`,`Biết ∠A = ${A}°. Tính ∠D.`],
    [[`AB = DE, BC = EF, AC = DF`,`nên ΔABC = ΔDEF (c.c.c).`],[`Hai tam giác bằng nhau có các góc tương ứng bằng nhau:`,`∠D = ∠A = ${A}°.`]],()=>true)});
LX('tl',7,13,'tl7m-13-mid','VD',r=>{const B=r.int(35,75);
  return lxTL('Tam giác bằng nhau (c.c.c)',[`Cho tam giác ABC có AB = AC, M là trung điểm của BC. Chứng minh ΔABM = ΔACM.`,`Biết ∠B = ${B}°. Tính ∠AMB và ∠BAM.`],
    [[`AB = AC, BM = CM, AM chung`,`nên ΔABM = ΔACM (c.c.c).`],[`∠AMB = ∠AMC mà hai góc kề bù nên ∠AMB = 90°.`,`∠BAM = 90° − ${B}° = ${90-B}°.`]],()=>true)});
/* 12/2026: ba cạnh khác nhau (trước đây AB = BC thì ý “∠N = ∠A” có thể đúng) và bỏ số đo ∠A tuỳ ý vì mâu thuẫn với ba cạnh đã cho */
LX('ds',7,13,'ds7m-13-corr','NB',r=>{const a=r.int(3,9),b=r.int(3,9),c=r.int(Math.abs(a-b)+1,a+b-1);if(a===b||b===c||a===c)return T.ds['ds7m-13-corr'].gen(r);
  return mkDS(r,{stem:`Cho ΔABC = ΔMNP, AB = ${a} cm, BC = ${b} cm, CA = ${c} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`MN = ${a} cm.`,f:`MN = ${b} cm.`,why:`MN tương ứng với AB.`},
    {t:`NP = ${b} cm.`,f:`NP = ${c} cm.`,why:`NP tương ứng với BC.`},
    {t:`∠M = ∠A.`,f:`Góc tương ứng với ∠A là ∠N.`,why:`∠M tương ứng với ∠A nên ∠M = ∠A.`,whyF:`Theo thứ tự đỉnh trong kí hiệu ΔABC = ΔMNP, góc tương ứng với ∠A là ∠M; ∠N tương ứng với ∠B.`},
    {t:`Chu vi tam giác MNP bằng ${a+b+c} cm.`,f:`Chu vi tam giác MNP bằng ${a+b+c+2} cm.`,why:`Hai tam giác bằng nhau có chu vi bằng nhau: ${a} + ${b} + ${c} = ${a+b+c}.`}],chk:()=>a!==b&&b!==c&&a!==c})});
/* Bài 14: Trường hợp bằng nhau c.g.c và g.c.g */
LX('tln',7,14,'t7m-14-cgc','TH',r=>{const a=r.int(3,15),b=r.int(3,15),c=r.int(Math.abs(a-b)+1,a+b-1);
  return{kind:'tln',stem:`Cho hai tam giác ABC và DEF có AB = DE = ${a} cm, ∠B = ∠E, BC = EF = ${b} cm. Biết AC = ${c} cm, tính DF (đơn vị: cm).`,ans:c,unit:'cm',sol:`ΔABC = ΔDEF (c.g.c) nên DF = AC = ${c} cm.`,chk:()=>true}});
LX('tln',7,14,'t7m-14-gcg','TH',r=>{const B=r.int(30,80),C=r.int(30,80);
  return{kind:'tln',stem:`Cho hai tam giác ABC và MNP có ∠B = ∠N = ${B}°, BC = NP, ∠C = ∠P = ${C}°. Tính số đo góc M (đơn vị: độ).`,ans:180-B-C,unit:'°',sol:`ΔABC = ΔMNP (g.c.g) nên ∠M = ∠A = 180° − ${B}° − ${C}° = ${180-B-C}°.`,chk:()=>true}});
LX('nlc',7,14,'m7m-14-which','TH',r=>{const t=r.int(0,2),need=['AC = DF','∠B = ∠E','∠A = ∠D'][t],given=[`AB = DE, ∠A = ∠D`,`BC = EF, ∠C = ∠F`,`AB = DE, ∠B = ∠E`][t],cs=['c.g.c','g.c.g','g.c.g'][t];
  const opts={0:['AC = DF','BC = EF','∠B = ∠E','∠C = ∠F'],1:['∠B = ∠E','AB = DE','AC = DF','∠A = ∠F'],2:['∠A = ∠D','AC = DF','BC = EF','∠C = ∠E']}[t];
  return mkTxt(r,{stem:`Hai tam giác ABC và DEF có ${given}. Cần thêm điều kiện nào để ΔABC = ΔDEF theo trường hợp ${cs}?`,correct:need,wrongs:opts.filter(o=>o!==need),sol:`Trường hợp ${cs}: ${t===0?'hai cạnh và góc xen giữa':'một cạnh và hai góc kề'} — cần thêm ${need}.`,chk:()=>true})});
/* Bài 15: Các trường hợp bằng nhau của tam giác vuông */
LX('ds',7,15,'ds7m-15-right','TH',r=>{const a=r.int(3,12),c=r.int(a+1,a+10),B=r.int(25,65);
  return mkDS(r,{stem:`Cho ΔABC vuông tại A và ΔDEF vuông tại D có BC = EF = ${c} cm, AB = DE = ${a} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`ΔABC = ΔDEF (cạnh huyền – cạnh góc vuông).`,f:`ΔABC = ΔDEF (cạnh huyền – góc nhọn).`,why:`Có cạnh huyền BC = EF và cạnh góc vuông AB = DE.`},
    {t:`AC = DF.`,f:`AC = EF.`,why:`Hai cạnh tương ứng.`},
    {t:`Nếu ∠B = ${B}° thì ∠F = ${90-B}°.`,f:`Nếu ∠B = ${B}° thì ∠F = ${B}°.`,why:`∠E = ∠B = ${B}° nên ∠F = 90° − ${B}° = ${90-B}°.`},
    {t:`BC là cạnh lớn nhất của tam giác ABC.`,f:`AB là cạnh lớn nhất của tam giác ABC.`,why:`Cạnh huyền lớn hơn mỗi cạnh góc vuông.`}],chk:()=>true})});
LX('tln',7,15,'t7m-15-ang','TH',r=>{const B=r.int(20,70);
  return{kind:'tln',stem:`Cho ΔABC vuông tại A và ΔDEF vuông tại D có BC = EF, ∠B = ∠E = ${B}°. Tính ∠F (đơn vị: độ).`,ans:90-B,unit:'°',sol:`ΔABC = ΔDEF (cạnh huyền – góc nhọn) nên ∠F = ∠C = 90° − ${B}° = ${90-B}°.`,chk:()=>true}});
LX('tl',7,15,'tl7m-15-iso','VD',r=>{const B=r.int(35,75);
  return lxTL('Trường hợp bằng nhau của tam giác vuông',[`Cho tam giác ABC có AB = AC. Kẻ AH vuông góc với BC (H thuộc BC). Chứng minh ΔAHB = ΔAHC.`,`Chứng minh HB = HC. Biết ∠B = ${B}°, tính ∠BAH.`],
    [[`ΔAHB, ΔAHC vuông tại H có AB = AC (cạnh huyền), AH chung`,`nên ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông).`],[`Suy ra HB = HC (hai cạnh tương ứng).`,`∠BAH = 90° − ${B}° = ${90-B}°.`]],()=>true)});
/* Bài 18: Biểu đồ hình quạt tròn */
LX('nlc',7,18,'m7m-18-pct','NB',r=>{const set=r.pick(CAT_SETS),p=pctSet(r),k=r.int(0,3),items=set.names.map((n,i)=>({name:n,pct:p[i]}));const mx=p.indexOf(Math.max(...p));if(p.filter(x=>x===p[mx]).length>1)return T.nlc['m7m-18-pct'].gen(r);
  return mkTxt(r,{stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${set.what} của học sinh khối 7.<div class="figure">${pieSVG(items)}</div>Lựa chọn được nhiều bạn chọn nhất là`,correct:set.names[mx],wrongs:set.names.filter((_,i)=>i!==mx),sol:`Hình quạt lớn nhất ứng với “${set.names[mx]}” (${p[mx]}%).`,chk:()=>true})});
LX('nlc',7,18,'m7m-18-diff','TH',r=>{const set=r.pick(CAT_SETS),p=pctSet(r),N=r.pick([40,80,100,200,400]),[i,j]=lxPick(r,[0,1,2,3],2);if(p[i]===p[j])return T.nlc['m7m-18-diff'].gen(r);const v=N*Math.abs(p[i]-p[j])/100;if(!Number.isInteger(v))return T.nlc['m7m-18-diff'].gen(r);
  return mkNum(r,{stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${set.what} của ${N} học sinh khối 7.<div class="figure">${pieSVG(set.names.map((n,k)=>({name:n,pct:p[k]})))}</div>Số học sinh chọn “${set.names[i]}” và “${set.names[j]}” chênh lệch nhau bao nhiêu bạn?`,correct:v,cands:[Math.abs(p[i]-p[j]),N*p[i]/100,N*p[j]/100,v+N/20].filter(Number.isInteger),sol:`Chênh lệch ${Math.abs(p[i]-p[j])}% của ${N}: ${N}·${Math.abs(p[i]-p[j])}% = ${v} (học sinh).`,chk:()=>true})});
LX('ds',7,18,'ds7m-18-read','TH',r=>{const set=r.pick(CAT_SETS),p=pctSet(r),N=r.pick([40,60,80,100,200]),k=r.int(0,3);const a=N*p[k]/100;if(!Number.isInteger(a))return T.ds['ds7m-18-read'].gen(r);
  return mkDS(r,{stem:`Biểu đồ hình quạt tròn dưới đây biểu diễn kết quả khảo sát ${set.what} của ${N} học sinh khối 7.<div class="figure">${pieSVG(set.names.map((n,i)=>({name:n,pct:p[i]})))}</div>Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Tổng các tỉ lệ phần trăm trên biểu đồ bằng 100%.`,f:`Tổng các tỉ lệ phần trăm trên biểu đồ bằng ${100+p[0]}%.`,why:`Cả hình tròn biểu diễn 100%.`},
    {t:`Có ${a} học sinh chọn “${set.names[k]}”.`,f:`Có ${p[k]} học sinh chọn “${set.names[k]}”.`.replace(`Có ${p[k]} `,p[k]===a?`Có ${a+2} `:`Có ${p[k]} `),why:`${N}·${p[k]}% = ${a}.`},
    {t:`Số học sinh không chọn “${set.names[k]}” chiếm ${100-p[k]}%.`,f:`Số học sinh không chọn “${set.names[k]}” chiếm ${p[k]}%.`,why:`100% − ${p[k]}% = ${100-p[k]}%.`},
    {t:`Mỗi bạn chỉ được chọn một lựa chọn thì dữ liệu biểu diễn được bằng biểu đồ hình quạt tròn.`,f:`Biểu đồ hình quạt tròn dùng để biểu diễn sự thay đổi của một đại lượng theo thời gian.`,why:`Biểu đồ hình quạt tròn biểu diễn tỉ lệ các phần trong tổng thể.`}],chk:()=>100-p[k]!==p[k]})});
/* Bài 20: Tỉ lệ thức */
LX('tl',7,20,'tl7m-20-x','TH',r=>{const a=r.int(2,9),b=r.int(2,12),k=r.int(2,6),c=a*k,x=b*k;const d=r.int(2,9),e=r.int(2,9),m=r.int(2,5);if(d===e)return T.tl['tl7m-20-x'].gen(r);
  return lxTL('Tìm số hạng chưa biết của tỉ lệ thức',[`Tìm ${I('x')}, biết ${fr(I('x'),b)} = ${fr(c,a)}.`,`Tìm ${I('y')}, biết ${d}·${I('y')} : ${e*m} = ${d} : ${e}… viết lại thành tỉ lệ thức ${fr(I('y'),e*m)} = ${fr(1,e)}.`.replace(/, biết .*$/,`, biết ${fr(I('y'),e*m)} = ${fr(d,e)}.`)],
    [[`${I('x')} = ${fr(b+'·'+c,a)}`,`= ${x}.`],[`${I('y')} = ${fr(e*m+'·'+d,e)}`,`= ${m*d}.`]],()=>true)});
LX('tl',7,20,'tl7m-20-make','TH',r=>{const a=r.int(2,9),d=r.int(2,9),k=r.int(2,5),b=a*k,c=d*k;/* a = d hoặc b = d hoặc a = c thì chỉ lập được ít hơn bốn tỉ lệ thức khác nhau */if(a===d||b===d||a===c)return T.tl['tl7m-20-make'].gen(r);
  return lxTL('Lập tỉ lệ thức',[`Từ đẳng thức ${a}·${c} = ${b}·${d}, hãy lập một tỉ lệ thức.`,`Viết thêm ba tỉ lệ thức khác từ đẳng thức trên.`],
    [[`Vì ${a}·${c} = ${b}·${d} nên`,`${fr(a,b)} = ${fr(d,c)}.`],[`${fr(a,d)} = ${fr(b,c)};`,`${fr(c,b)} = ${fr(d,a)}; ${fr(c,d)} = ${fr(b,a)}.`]],()=>a*c===b*d)});
LX('ds',7,20,'ds7m-20-prop','TH',r=>{const a=r.int(2,9),k=r.int(2,5),b=a*k,d=r.int(2,9),c=d*k;if(a===d||a===c||b===d)return T.ds['ds7m-20-prop'].gen(r);
  return mkDS(r,{stem:`Cho tỉ lệ thức ${fr(a,b)} = ${fr(d,c)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${a}·${c} = ${b}·${d}.`,f:`${a}·${d} = ${b}·${c}.`,why:`Tích trung tỉ bằng tích ngoại tỉ.`},
    {t:`${fr(a,d)} = ${fr(b,c)}.`,f:`${fr(a,c)} = ${fr(b,d)}.`,why:`Đổi chỗ hai trung tỉ.`},
    {t:`${fr(c,d)} = ${fr(b,a)}.`,f:`${fr(c,b)} = ${fr(a,d)}.`,why:`Đổi chỗ hai ngoại tỉ rồi đảo.`},
    {t:`Giá trị của tỉ số ${fr(a,b)} bằng ${fr(1,k)}.`,f:`Giá trị của tỉ số ${fr(a,b)} bằng ${k}.`,why:`${a} : ${b} = ${fr(1,k)}.`}],chk:()=>a*c===b*d})});
/* Bài 21: Tính chất của dãy tỉ số bằng nhau */
LX('nlc',7,21,'m7m-21-sum','TH',r=>{const a=r.int(2,7),b=r.int(2,7),k=r.nz(-6,8),s=(a+b)*k;if(a===b)return T.nlc['m7m-21-sum'].gen(r);
  return mkNum(r,{stem:`Cho ${fr(I('x'),a)} = ${fr(I('y'),b)} và ${I('x')} + ${I('y')} = ${sg(s)}. Giá trị của ${I('x')} là`,correct:a*k,cands:[b*k,k,s/2,-a*k],ok:()=>true,f:sg,sol:`${fr(I('x'),a)} = ${fr(I('y'),b)} = ${fr(I('x')+' + '+I('y'),a+' + '+b)} = ${fr(sg(s),a+b)} = ${sg(k)} nên ${I('x')} = ${sg(a*k)}.`,chk:()=>true})});
LX('nlc',7,21,'m7m-21-diff','TH',r=>{const a=r.int(2,9),b=r.int(2,9),k=r.int(2,9);if(a<=b)return T.nlc['m7m-21-diff'].gen(r);const dd=(a-b)*k;
  return mkNum(r,{stem:`Cho ${fr(I('x'),a)} = ${fr(I('y'),b)} và ${I('x')} ${MINUS} ${I('y')} = ${dd}. Giá trị của ${I('y')} là`,correct:b*k,cands:[a*k,k,dd,b*k+k],sol:`${fr(I('x'),a)} = ${fr(I('y'),b)} = ${fr(I('x')+' − '+I('y'),a+' − '+b)} = ${fr(dd,a-b)} = ${k} nên ${I('y')} = ${b*k}.`,chk:()=>true})});
LX('ds',7,21,'ds7m-21-three','TH',r=>{const a=r.int(2,5),b=r.int(2,6),c=r.int(2,7),k=r.int(2,8),S=(a+b+c)*k;if(new Set([a,b,c]).size<3)return T.ds['ds7m-21-three'].gen(r);
  return mkDS(r,{stem:`Cho ${fr(I('x'),a)} = ${fr(I('y'),b)} = ${fr(I('z'),c)} và ${I('x')} + ${I('y')} + ${I('z')} = ${S}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Giá trị chung của các tỉ số bằng ${k}.`,f:`Giá trị chung của các tỉ số bằng ${k+1}.`,why:`= ${fr(S,a+b+c)} = ${k}.`},
    {t:`${I('x')} = ${a*k}.`,f:`${I('x')} = ${a*k+k}.`,why:`${I('x')} = ${a}·${k}.`},
    {t:`${I('y')} = ${b*k}.`,f:`${I('y')} = ${c*k}.`,why:`${I('y')} = ${b}·${k}.`},
    {t:`${I('z')} ${MINUS} ${I('x')} = ${(c-a)*k}.`,f:`${I('z')} ${MINUS} ${I('x')} = ${(c-a)*k+1}.`,why:`${c*k} − ${a*k} = ${(c-a)*k}.`}],chk:()=>true})});
/* Bài 22: Đại lượng tỉ lệ thuận */
LX('nlc',7,22,'m7m-22-k','NB',r=>{const k=r.nz(-6,8),x=r.nz(-9,9);if(Math.abs(k)===1)return T.nlc['m7m-22-k'].gen(r);
  return mkNum(r,{stem:`Cho biết ${I('y')} tỉ lệ thuận với ${I('x')}, khi ${I('x')} = ${sg(x)} thì ${I('y')} = ${sg(k*x)}. Hệ số tỉ lệ của ${I('y')} đối với ${I('x')} là`,correct:k,cands:[-k,k*x,x,k+1],ok:x=>x!==0,f:sg,sol:`${I('y')} = ${I('k')}${I('x')} nên ${I('k')} = ${sg(k*x)} : ${x<0?`(${sg(x)})`:x} = ${sg(k)}.`,chk:()=>true})});
LX('ds',7,22,'ds7m-22-table','TH',r=>{const k=r.int(2,7),xs=[1,2,3,4].map(i=>i*r.pick([1,2])).filter((v,i,a)=>a.indexOf(v)===i);if(xs.length<4)return T.ds['ds7m-22-table'].gen(r);
  return mkDS(r,{stem:`Hai đại lượng ${I('x')}, ${I('y')} tỉ lệ thuận với nhau, khi ${I('x')} = ${xs[0]} thì ${I('y')} = ${k*xs[0]}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Hệ số tỉ lệ của ${I('y')} đối với ${I('x')} là ${k}.`,f:`Hệ số tỉ lệ của ${I('y')} đối với ${I('x')} là ${fr(1,k)}.`,why:`${k*xs[0]} : ${xs[0]} = ${k}.`},
    {t:`Khi ${I('x')} = ${xs[2]} thì ${I('y')} = ${k*xs[2]}.`,f:`Khi ${I('x')} = ${xs[2]} thì ${I('y')} = ${k*xs[2]+k}.`,why:`${I('y')} = ${k}·${xs[2]}.`},
    {t:`Khi ${I('y')} = ${k*xs[3]} thì ${I('x')} = ${xs[3]}.`,f:`Khi ${I('y')} = ${k*xs[3]} thì ${I('x')} = ${xs[3]*k}.`,why:`${I('x')} = ${k*xs[3]} : ${k}.`},
    {t:`${I('x')} tỉ lệ thuận với ${I('y')} theo hệ số tỉ lệ ${fr(1,k)}.`,f:`${I('x')} tỉ lệ thuận với ${I('y')} theo hệ số tỉ lệ ${k}.`,why:`${I('y')} = ${k}${I('x')} ⇒ ${I('x')} = ${fr(1,k)}${I('y')}.`}],chk:()=>true})});
LX('tln',7,22,'t7m-22-price','TH',r=>{const p=r.pick([12,15,18,24,25,35]),a=r.int(2,6),b=r.int(7,15);
  return{kind:'tln',stem:`Mua ${a} quyển vở cùng loại hết ${a*p} nghìn đồng. Hỏi mua ${b} quyển vở như thế hết bao nhiêu nghìn đồng?`,ans:b*p,unit:'nghìn đồng',sol:`Số tiền tỉ lệ thuận với số vở: ${fr(I('x'),b)} = ${fr(a*p,a)} = ${p} nên ${I('x')} = ${b*p} (nghìn đồng).`,chk:()=>true}});
/* Bài 31: Quan hệ giữa góc và cạnh đối diện trong một tam giác */
LX('tln',7,31,'t7m-31-big','TH',r=>{const A=r.int(40,100),B=r.int(20,170-A-10),C=180-A-B;if(new Set([A,B,C]).size<3)return T.tln['t7m-31-big'].gen(r);const mx=Math.max(A,B,C);
  return{kind:'tln',stem:`Tam giác ABC có ∠A = ${A}°, ∠B = ${B}°. Cạnh lớn nhất của tam giác đối diện với góc có số đo bằng bao nhiêu độ?`,ans:mx,unit:'°',sol:`∠C = ${C}°. Góc lớn nhất là ${mx}°; cạnh lớn nhất đối diện với góc đó.`,chk:()=>C>0}});
LX('tln',7,31,'t7m-31-iso','TH',r=>{const A=r.int(20,140),B=(180-A)/2;if(!Number.isInteger(B))return T.tln['t7m-31-iso'].gen(r);
  return{kind:'tln',stem:`Tam giác ABC có AB = AC và ∠A = ${A}°. Tính ∠B (đơn vị: độ).`,ans:B,unit:'°',sol:`AB = AC nên ∠C = ∠B (góc đối diện với hai cạnh bằng nhau); ∠B = (180° − ${A}°) : 2 = ${B}°.`,chk:()=>true}});
LX('ds',7,31,'ds7m-31-cmp','TH',r=>{const a=r.int(3,9),b=r.int(3,9),c=r.int(Math.abs(a-b)+1,a+b-1);if(new Set([a,b,c]).size<3)return T.ds['ds7m-31-cmp'].gen(r);
  const S=[[a,'C','AB'],[b,'A','BC'],[c,'B','CA']].sort((u,v)=>u[0]-v[0]);
  return mkDS(r,{stem:`Tam giác ABC có AB = ${a} cm, BC = ${b} cm, CA = ${c} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Góc lớn nhất của tam giác là ∠${S[2][1]}.`,f:`Góc lớn nhất của tam giác là ∠${S[0][1]}.`,why:`Cạnh lớn nhất là ${S[2][2]} = ${S[2][0]} cm, góc đối diện là ∠${S[2][1]}.`},
    {t:`Góc nhỏ nhất của tam giác là ∠${S[0][1]}.`,f:`Góc nhỏ nhất của tam giác là ∠${S[1][1]}.`,why:`Cạnh nhỏ nhất ${S[0][2]} đối diện ∠${S[0][1]}.`},
    {t:`∠${S[0][1]} &lt; ∠${S[1][1]} &lt; ∠${S[2][1]}.`,f:`∠${S[2][1]} &lt; ∠${S[1][1]} &lt; ∠${S[0][1]}.`,why:`${S[0][2]} &lt; ${S[1][2]} &lt; ${S[2][2]}.`},
    {t:`Chu vi tam giác ABC bằng ${a+b+c} cm.`,f:`Chu vi tam giác ABC bằng ${a*b} cm.`.replace(`${a*b} cm`,a*b===a+b+c?`${a+b+c+1} cm`:`${a*b} cm`),why:`${a} + ${b} + ${c} = ${a+b+c}.`}],chk:()=>true})});
/* Bài 32: Quan hệ giữa đường vuông góc và đường xiên */
LX('tln',7,32,'t7m-32-near','TH',r=>{const d=r.int(3,12),xs=[d+r.int(1,5),d+r.int(6,10),d+r.int(11,15)];
  return{kind:'tln',stem:`Từ điểm A nằm ngoài đường thẳng d, kẻ AH vuông góc với d (H ∈ d) và các đường xiên AB, AC, AD với AB = ${xs[1]} cm, AC = ${xs[0]} cm, AD = ${xs[2]} cm. Biết AH là đoạn ngắn nhất trong các đoạn trên và AH = ${d} cm. Đoạn xiên ngắn nhất dài bao nhiêu xentimét?`,ans:xs[0],unit:'cm',sol:`Trong các đường xiên AB, AC, AD, ngắn nhất là AC = ${xs[0]} cm (và đường vuông góc AH ngắn hơn mọi đường xiên).`,chk:()=>true}});
LX('tln',7,32,'t7m-32-count','TH',r=>{const d=r.int(3,9),xs=r.shuffle([...Array(10)].map((_,i)=>d-3+i)).slice(0,6);const ok=xs.filter(x=>x>d).length;
  return{kind:'tln',stem:`Từ điểm A nằm ngoài đường thẳng d kẻ đường vuông góc AH (H ∈ d), AH = ${d} cm. Trong các số ${xs.join('; ')}, có bao nhiêu số có thể là độ dài (cm) của một đường xiên kẻ từ A đến d?`,ans:ok,unit:'',sol:`Đường xiên dài hơn đường vuông góc nên phải lớn hơn ${d}. Các số thoả mãn: ${xs.filter(x=>x>d).join('; ')||'không có'}. Có ${ok} số.`,chk:()=>true}});
LX('ds',7,32,'ds7m-32-rule','NB',r=>{const d=r.int(3,9),b=d+r.int(2,6);
  return mkDS(r,{stem:`Từ điểm A nằm ngoài đường thẳng d, kẻ AH ⊥ d (H ∈ d) và đường xiên AB (B ∈ d, B khác H), AH = ${d} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`AH &lt; AB.`,f:`AH &gt; AB.`,why:`Đường vuông góc ngắn hơn mọi đường xiên.`},
    {t:`HB là hình chiếu của đường xiên AB trên d.`,f:`AH là hình chiếu của đường xiên AB trên d.`,why:`Hình chiếu của AB trên d là HB.`},
    {t:`Khoảng cách từ A đến đường thẳng d bằng ${d} cm.`,f:`Khoảng cách từ A đến đường thẳng d bằng ${b} cm.`,why:`Khoảng cách là độ dài đường vuông góc AH.`},
    {t:`AB không thể bằng ${d-1} cm.`,f:`AB có thể bằng ${d-1} cm.`,why:`AB > AH = ${d} cm.`}],chk:()=>true})});
/* Bài 33: Quan hệ giữa ba cạnh của một tam giác */
LX('tl',7,33,'tl7m-33-check','TH',r=>{const S=[[3,4,8],[2,5,6],[4,4,9],[5,6,10],[3,7,9],[2,3,5]].map(s=>s.map(x=>x*r.pick([1,2]))),T3=lxPick(r,S,2),ok=s=>s[0]+s[1]>s[2]&&s[0]+s[2]>s[1]&&s[1]+s[2]>s[0];
  return lxTL('Bất đẳng thức tam giác',[`Bộ ba độ dài ${T3[0].join(' cm, ')} cm có thể là độ dài ba cạnh của một tam giác không?`,`Bộ ba độ dài ${T3[1].join(' cm, ')} cm có thể là độ dài ba cạnh của một tam giác không?`],
    T3.map(s=>{const so=[...s].sort((u,v)=>u-v);return[`So sánh cạnh lớn nhất với tổng hai cạnh còn lại: ${so[0]} + ${so[1]} = ${so[0]+so[1]} ${so[0]+so[1]>so[2]?'>':'≤'} ${so[2]}`,ok(s)?'nên đó là độ dài ba cạnh của một tam giác.':'nên không phải là độ dài ba cạnh của một tam giác.']}),()=>true)});
LX('ds',7,33,'ds7m-33-range','TH',r=>{const a=r.int(2,9),b=r.int(a+1,a+8),lo=b-a,hi=a+b,ints=hi-lo-1;
  return mkDS(r,{stem:`Tam giác ABC có AB = ${a} cm, AC = ${b} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${lo} &lt; BC &lt; ${hi}.`,f:`${lo} ≤ BC ≤ ${hi}.`,why:`Bất đẳng thức tam giác: ${b} − ${a} &lt; BC &lt; ${b} + ${a}.`},
    {t:`BC không thể bằng ${hi} cm.`,f:`BC có thể bằng ${hi} cm.`,why:`BC &lt; ${hi}.`},
    {t:`Nếu BC là số nguyên (cm) thì BC có ${ints} giá trị.`,f:`Nếu BC là số nguyên (cm) thì BC có ${ints+2} giá trị.`,why:`BC ∈ {${lo+1}; …; ${hi-1}}: ${ints} giá trị.`},
    {t:`Chu vi tam giác lớn hơn ${2*b} cm.`,f:`Chu vi tam giác nhỏ hơn ${2*b} cm.`,why:`BC > ${lo} nên chu vi > ${a} + ${b} + ${lo} = ${2*b}.`}],chk:()=>true})});
LX('tln',7,33,'t7m-33-iso','VD',r=>{const a=r.int(2,8),b=r.int(2,8);if(a===b||a+a<=b&&b+b<=a)return T.tln['t7m-33-iso'].gen(r);const ok=[a,b].filter(s=>s+s>[a,b].find(x=>x!==s));if(ok.length!==1)return T.tln['t7m-33-iso'].gen(r);const side=ok[0],other=a===side?b:a,P=2*side+other;
  return{kind:'tln',stem:`Một tam giác cân có hai cạnh dài ${a} cm và ${b} cm. Tính chu vi của tam giác đó (đơn vị: cm).`,ans:P,unit:'cm',sol:`Nếu cạnh bên là ${other} cm thì ${other} + ${other} = ${2*other} ≤ ${side}: không thoả mãn bất đẳng thức tam giác. Vậy cạnh bên là ${side} cm, chu vi = ${side} + ${side} + ${other} = ${P} (cm).`,chk:()=>2*other<=side&&2*side>other}});

/* ============================ LỚP 8 ============================ */
const l8L=(a,b)=>ph(Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1}]));/* ax + by */
/* Bài 3: Phép cộng và phép trừ đa thức */
LX('nlc',8,3,'m8p-3-half','VD',r=>{for(;;){const P=rP8(r),Q=rP8(r),A=Pl.add(P,Q),B=Pl.sub(P,Q);if(Object.keys(A).length<3||Object.keys(B).length<3)continue;
  return mkPoly(r,{stem:`Cho hai đa thức ${I('P')}, ${I('Q')} thoả mãn ${I('P')} + ${I('Q')} = ${ph(A)} và ${I('P')} ${MINUS} ${I('Q')} = ${ph(B)}. Đa thức ${I('P')} là`,correct:P,wrongs:[Q,A,B,Pl.neg(Q)],
    sol:`Cộng vế theo vế: 2${I('P')} = (${ph(A)}) + (${ph(B)}) = ${ph(Pl.sc(P,2))}, nên ${I('P')} = ${ph(P)}.`,chk:()=>Pl.eq(Pl.add(A,B),Pl.sc(P,2))})}});
LX('ds',8,3,'ds8p-3-abc','TH',r=>{for(;;){const A=rP8(r),B=rP8(r),C=rP8(r),S=Pl.add(Pl.add(A,B),C),D=Pl.add(Pl.sub(A,B),C),cxy=D['1,1']||0,cxy2=Pl.sub(Pl.sub(A,B),C)['1,1']||0;if(Object.keys(S).length<2||cxy===cxy2)continue;
  return mkDS(r,{stem:`Cho ba đa thức ${I('A')} = ${ph(A)}, ${I('B')} = ${ph(B)}, ${I('C')} = ${ph(C)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} + ${I('B')} + ${I('C')} = ${ph(S)}.`,f:`${I('A')} + ${I('B')} + ${I('C')} = ${ph(Pl.add(S,Pl.m(1,0,0)))}.`,why:`Cộng các hạng tử đồng dạng: ${ph(S)}.`},
    {t:`${I('A')} ${MINUS} (${I('B')} ${MINUS} ${I('C')}) = ${I('A')} ${MINUS} ${I('B')} + ${I('C')}.`,f:`${I('A')} ${MINUS} (${I('B')} ${MINUS} ${I('C')}) = ${I('A')} ${MINUS} ${I('B')} ${MINUS} ${I('C')}.`,why:'Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu các hạng tử trong ngoặc.'},
    {t:`Hệ số của hạng tử ${I('xy')} trong ${I('A')} ${MINUS} ${I('B')} + ${I('C')} bằng ${sg(cxy)}.`,f:`Hệ số của hạng tử ${I('xy')} trong ${I('A')} ${MINUS} ${I('B')} + ${I('C')} bằng ${sg(cxy2)}.`,why:`${I('A')} ${MINUS} ${I('B')} + ${I('C')} = ${ph(D)}.`},
    {t:`Giá trị của ${I('A')} + ${I('B')} + ${I('C')} tại ${I('x')} = 0, ${I('y')} = 0 bằng ${sg(S['0,0']||0)}.`,f:`Giá trị của ${I('A')} + ${I('B')} + ${I('C')} tại ${I('x')} = 0, ${I('y')} = 0 bằng ${sg((S['0,0']||0)+2)}.`,why:`Chỉ còn hạng tử tự do: ${sg(S['0,0']||0)}.`}],chk:()=>Pl.eq(Pl.sub(S,D),Pl.sc(B,2))})}});
LX('tl',8,3,'tl8p-3-rect','TH',r=>{const a=r.int(2,5),b=r.int(2,4),c=r.int(1,a-1),d=r.int(1,b-1),x=r.int(3,9),y=r.int(1,5),P=Pl.from([{c:2*(a+c),ex:1,ey:0},{c:2*(b+d),ex:0,ey:1}]),H=Pl.from([{c:a-c,ex:1,ey:0},{c:b-d,ex:0,ey:1}]);if(b===d)return T.tl['tl8p-3-rect'].gen(r);
  return lxTL('Cộng, trừ đa thức',[`Một mảnh vườn hình chữ nhật có chiều dài ${l8L(a,b)} (m) và chiều rộng ${l8L(c,d)} (m) (với ${I('x')}, ${I('y')} > 0). Viết đa thức biểu thị chu vi mảnh vườn.`,`Viết đa thức biểu thị hiệu giữa chiều dài và chiều rộng rồi tính hiệu đó khi ${I('x')} = ${x}, ${I('y')} = ${y}.`],
    [[`Chu vi = 2[(${l8L(a,b)}) + (${l8L(c,d)})]`,`= ${ph(P)} (m).`],[`(${l8L(a,b)}) ${MINUS} (${l8L(c,d)}) = ${ph(H)} (m).`,`Khi ${I('x')} = ${x}, ${I('y')} = ${y}: ${sg(Pl.ev(H,x,y))} m.`]],()=>Pl.ev(Pl.sub(Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1}]),Pl.from([{c:c,ex:1,ey:0},{c:d,ex:0,ey:1}])),x,y)===Pl.ev(H,x,y))});
/* Bài 4: Phép nhân đa thức */
LX('nlc',8,4,'m8p-4-xy','TH',r=>{const a=r.nz(-4,4),b=r.nz(-4,4),c=r.nz(-4,4),d=r.nz(-4,4),A=Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:1}]),B=Pl.from([{c,ex:1,ey:0},{c:d,ex:0,ey:1}]),M=Pl.mul(A,B);if(Object.keys(M).length<3)return T.nlc['m8p-4-xy'].gen(r);
  return mkPoly(r,{stem:`Kết quả của phép nhân (${ph(A)})(${ph(B)}) là`,correct:M,wrongs:[Pl.from([{c:a*c,ex:2,ey:0},{c:b*d,ex:0,ey:2}]),Pl.sub(M,Pl.m(2*(a*d+b*c),1,1)),Pl.from([{c:a*c,ex:2,ey:0},{c:a*d-b*c,ex:1,ey:1},{c:b*d,ex:0,ey:2}])],
    sol:`Nhân mỗi hạng tử của đa thức thứ nhất với từng hạng tử của đa thức thứ hai rồi thu gọn: ${ph(M)}.`,chk:()=>Pl.ev(M,2,3)===Pl.ev(A,2,3)*Pl.ev(B,2,3)})});
LX('nlc',8,4,'m8p-4-area','TH',r=>{const a=r.int(1,4),b=r.int(1,6),c=r.int(1,3),d=r.int(1,6),A=Pl.from([{c:a,ex:1,ey:0},{c:b,ex:0,ey:0}]),B=Pl.from([{c,ex:1,ey:0},{c:d,ex:0,ey:0}]),M=Pl.mul(A,B);
  return mkPoly(r,{stem:`Một hình chữ nhật có chiều dài ${ph(A)} (cm) và chiều rộng ${ph(B)} (cm). Đa thức biểu thị diện tích hình chữ nhật đó (cm²) là`,correct:M,wrongs:[Pl.sc(Pl.add(A,B),2),Pl.from([{c:a*c,ex:2,ey:0},{c:b*d,ex:0,ey:0}]),Pl.add(M,Pl.m(1,1,0))],
    sol:`S = (${ph(A)})(${ph(B)}) = ${ph(M)}.`,chk:()=>Pl.ev(M,5,0)===Pl.ev(A,5,0)*Pl.ev(B,5,0)})});
LX('ds',8,4,'ds8p-4-exp','TH',r=>{const a=r.nz(-6,6),b=r.nz(-6,6);if(a+b===0||a===b)return T.ds['ds8p-4-exp'].gen(r);const A=Pl.mul(Pl.from([{c:1,ex:1,ey:0},{c:a,ex:0,ey:0}]),Pl.from([{c:1,ex:1,ey:0},{c:b,ex:0,ey:0}])),x0=r.nz(-3,3),v=(x0+a)*(x0+b);
  return mkDS(r,{stem:`Cho biểu thức ${I('A')} = (${polyH([1,a])})(${polyH([1,b])}). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} = ${ph(A)}.`,f:`${I('A')} = ${polyH([1,a+b,-a*b])}.`,why:`${I('A')} = ${I('x')}² + ${sg(b)}${I('x')} + ${sg(a)}${I('x')} + ${sg(a*b)} = ${ph(A)}.`},
    {t:`Hệ số của ${I('x')} trong ${I('A')} bằng ${sg(a+b)}.`,f:`Hệ số của ${I('x')} trong ${I('A')} bằng ${sg(a*b)}.`,why:`Hệ số của ${I('x')} là ${sg(a)} + ${sg(b)} = ${sg(a+b)}.`},
    {t:`Giá trị của ${I('A')} tại ${I('x')} = ${sg(x0)} bằng ${sg(v)}.`,f:`Giá trị của ${I('A')} tại ${I('x')} = ${sg(x0)} bằng ${sg(v+x0*x0>v?v+2:v-2)}.`,why:`(${sg(x0)} + ${sg(a)})(${sg(x0)} + ${sg(b)}) = ${sg(v)}.`},
    {t:`${I('A')} ${MINUS} ${I('x')}² là đa thức bậc 1.`,f:`${I('A')} ${MINUS} ${I('x')}² là đa thức bậc 2.`,why:`${I('A')} ${MINUS} ${I('x')}² = ${polyH([a+b,a*b])}.`}],chk:()=>Pl.ev(A,x0,0)===v})});
/* Bài 14: Hình thoi và hình vuông */
LX('tln',8,14,'t8p-14-angle','TH',r=>{const al=r.pick([40,50,60,70,80,100,110,120,130,140]),v=(180-al)/2;
  return{kind:'tln',stem:`Cho hình thoi ${I('ABCD')} có ∠${I('BAD')} = ${al}°. Tính số đo góc ${I('ABD')} (đơn vị: độ).`,ans:v,unit:'°',sol:`Hai góc kề một cạnh của hình thoi bù nhau nên ∠${I('ABC')} = ${180-al}°. Đường chéo ${I('BD')} là đường phân giác của góc ${I('B')} nên ∠${I('ABD')} = ${180-al}° : 2 = ${v}°.`,chk:()=>2*v+al===180}});
LX('tln',8,14,'t8p-14-oab','TH',r=>{const be=r.int(20,70),v=180-2*be;if(be===45)return T.tln['t8p-14-oab'].gen(r);
  return{kind:'tln',stem:`Cho hình thoi ${I('ABCD')} có hai đường chéo cắt nhau tại ${I('O')}. Biết ∠${I('OAB')} = ${be}°. Tính số đo góc ${I('ADC')} (đơn vị: độ).`,ans:v,unit:'°',sol:`${I('AC')} là phân giác góc ${I('A')} nên ∠${I('BAD')} = 2·${be}° = ${2*be}°. Hai góc kề cạnh ${I('AD')} bù nhau nên ∠${I('ADC')} = 180° ${MINUS} ${2*be}° = ${v}°.`,chk:()=>v>0}});
LX('ds',8,14,'ds8p-14-sq','TH',r=>{const a=r.int(3,15);
  return mkDS(r,{stem:`Cho hình vuông ${I('ABCD')} có cạnh ${a} cm, hai đường chéo cắt nhau tại ${I('O')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AC')} ⊥ ${I('BD')}.`,f:`${I('AC')} và ${I('BD')} không vuông góc với nhau.`,why:'Hình vuông là hình thoi nên hai đường chéo vuông góc.'},
    {t:`∠${I('OAB')} = 45°.`,f:`∠${I('OAB')} = 60°.`,why:`${I('AC')} là phân giác góc vuông ${I('A')}.`},
    {t:`${I('OA')} = ${I('OB')}.`,f:`${I('OA')} = 2${I('OB')}.`,why:'Hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường.'},
    {t:`Chu vi hình vuông bằng ${4*a} cm.`,f:`Chu vi hình vuông bằng ${2*a} cm.`,why:`4·${a} = ${4*a} (cm).`}],chk:()=>true})});
/* Bài 15: Định lí Thalès trong tam giác */
LX('nlc',8,15,'m8p-15-rev','TH',r=>{const p=r.int(1,4),q=r.int(2,5),k=r.int(1,3),m=r.int(2,4);if(p===q)return T.nlc['m8p-15-rev'].gen(r);
  const ok=[p*k,q*k,p*m,q*m],bad=[[p*k,q*k,p*m,q*m+1],[p*k,q*k,q*m,p*m],[p*k+1,q*k,p*m,q*m]],h=s=>`${I('AM')} = ${s[0]} cm, ${I('MB')} = ${s[1]} cm, ${I('AN')} = ${s[2]} cm, ${I('NC')} = ${s[3]} cm`;
  return mkTxt(r,{stem:`Cho tam giác ${I('ABC')}, điểm ${I('M')} thuộc cạnh ${I('AB')}, điểm ${I('N')} thuộc cạnh ${I('AC')}. Trường hợp nào sau đây ${I('MN')} ∥ ${I('BC')}?`,correct:h(ok),wrongs:bad.map(h),
    sol:`Theo định lí Thalès đảo, ${I('MN')} ∥ ${I('BC')} khi ${fr('AM','MB')} = ${fr('AN','NC')}. Chỉ có ${fr(ok[0],ok[1])} = ${fr(ok[2],ok[3])} (= ${fr(p,q)}).`,chk:()=>ok[0]*ok[3]===ok[1]*ok[2]&&bad.every(s=>s[0]*s[3]!==s[1]*s[2])})});
LX('nlc',8,15,'m8p-15-whole','TH',r=>{const p=r.int(1,4),q=r.int(p+1,7),k=r.int(2,4),m=r.int(2,5),AD=p*k,AB=q*k,AE=p*m,AC=q*m;
  return mkNum(r,{stem:`Cho tam giác ${I('ABC')}, điểm ${I('D')} thuộc cạnh ${I('AB')}, điểm ${I('E')} thuộc cạnh ${I('AC')} sao cho ${I('DE')} ∥ ${I('BC')}. Biết ${I('AD')} = ${AD} cm, ${I('AB')} = ${AB} cm, ${I('AE')} = ${AE} cm. Độ dài ${I('AC')} là`,correct:AC,cands:[AC-AE,AE*AD/AB,AB*AD/AE,AC+AE],ok:x=>x>0&&Number.isInteger(x),f:x=>l2N(x)+' cm',
    sol:`Theo định lí Thalès: ${fr('AD','AB')} = ${fr('AE','AC')} nên ${I('AC')} = ${fr(AE+'·'+AB,AD)} = ${AC} (cm).`,chk:()=>AD*AC===AB*AE})});
LX('ds',8,15,'ds8p-15-ratio','TH',r=>{const p=r.int(1,4),q=r.int(1,5),s=p+q,k=r.int(1,4),AC=s*k,BC=s*r.int(1,4),AN=p*k,MN=BC*p/s;if(p===q||k*s<4||(p%2===0&&q%2===0))return T.ds['ds8p-15-ratio'].gen(r);
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AC')} = ${AC} cm, ${I('BC')} = ${BC} cm. Điểm ${I('M')} thuộc cạnh ${I('AB')} sao cho ${I('AM')} : ${I('MB')} = ${p} : ${q}. Đường thẳng qua ${I('M')} song song với ${I('BC')} cắt ${I('AC')} tại ${I('N')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${fr('AN','AC')} = ${fr(p,s)}.`,f:`${fr('AN','AC')} = ${fr(p,q)}.`,why:`${fr('AN','AC')} = ${fr('AM','AB')} = ${fr(p,p+'+'+q)} = ${fr(p,s)}.`},
    {t:`${I('AN')} = ${AN} cm.`,f:`${I('AN')} = ${AC-AN} cm.`,why:`${I('AN')} = ${fr(p,s)}·${AC} = ${AN} (cm).`},
    {t:`${I('NC')} = ${AC-AN} cm.`,f:`${I('NC')} = ${AN} cm.`,why:`${I('NC')} = ${AC} ${MINUS} ${AN} = ${AC-AN} (cm).`},
    {t:`${I('MN')} = ${l2N(MN)} cm.`,f:`${I('MN')} = ${l2N(BC*p/q)} cm.`,why:`Hệ quả định lí Thalès: ${fr('MN','BC')} = ${fr('AM','AB')} = ${fr(p,s)}, ${I('MN')} = ${l2N(MN)} cm.`}],chk:()=>AN*s===AC*p})});
/* Bài 16: Đường trung bình của tam giác */
LX('nlc',8,16,'m8p-16-perim','NB',r=>{const a=r.int(4,20),b=r.int(4,20),c=r.int(Math.abs(a-b)+1,a+b-1),P=a+b+c;
  return mkNum(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${a} cm, ${I('BC')} = ${b} cm, ${I('CA')} = ${c} cm. Gọi ${I('M')}, ${I('N')}, ${I('P')} lần lượt là trung điểm của ${I('AB')}, ${I('BC')}, ${I('CA')}. Chu vi tam giác ${I('MNP')} là`,correct:P/2,cands:[P,P*2,P/4,P/2+1],f:x=>l2N(x)+' cm',
    sol:`Mỗi cạnh của tam giác ${I('MNP')} là đường trung bình, bằng nửa cạnh tương ứng của tam giác ${I('ABC')}, nên chu vi bằng ${P} : 2 = ${l2N(P/2)} (cm).`,chk:()=>true})});
LX('nlc',8,16,'m8p-16-quad','VD',r=>{const p=r.int(5,24),q=r.int(5,24);
  return mkNum(r,{stem:`Cho tứ giác ${I('ABCD')} có ${I('AC')} = ${p} cm, ${I('BD')} = ${q} cm. Gọi ${I('M')}, ${I('N')}, ${I('P')}, ${I('Q')} lần lượt là trung điểm của ${I('AB')}, ${I('BC')}, ${I('CD')}, ${I('DA')}. Chu vi tứ giác ${I('MNPQ')} là`,correct:p+q,cands:[2*(p+q),(p+q)/2,p*q/2,p+q+2],f:x=>l2N(x)+' cm',
    sol:`${I('MN')}, ${I('PQ')} là đường trung bình của các tam giác ${I('ABC')}, ${I('CDA')} nên ${I('MN')} = ${I('PQ')} = ${l2N(p/2)} cm; tương tự ${I('NP')} = ${I('QM')} = ${l2N(q/2)} cm. Chu vi = ${p} + ${q} = ${p+q} (cm).`,chk:()=>true})});
LX('tln',8,16,'t8p-16-par','TH',r=>{const c=2*r.int(3,15),b=2*r.int(3,15);
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ${I('AC')} = ${c} cm, ${I('BC')} = ${b} cm. Gọi ${I('M')} là trung điểm của ${I('AB')}. Đường thẳng qua ${I('M')} song song với ${I('BC')} cắt ${I('AC')} tại ${I('N')}. Tính tổng ${I('AN')} + ${I('MN')} (đơn vị: cm).`,ans:c/2+b/2,unit:'cm',
    sol:`Đường thẳng đi qua trung điểm ${I('M')} của ${I('AB')} và song song với ${I('BC')} thì đi qua trung điểm của ${I('AC')}, nên ${I('N')} là trung điểm ${I('AC')}: ${I('AN')} = ${c/2} cm. ${I('MN')} là đường trung bình: ${I('MN')} = ${l2N(b/2)} cm. Tổng: ${l2N(c/2+b/2)} cm.`,chk:()=>true}});
/* Bài 27: Khái niệm hàm số và đồ thị của hàm số */
LX('ds',8,27,'ds8p-27-fn','TH',r=>{const a=r.nz(-4,4),b=r.int(-6,6),x1=r.nz(-3,3),x2=r.nz(-3,3),f=x=>a*x+b,m=r.nz(-3,3);if(x1===x2||a===b)return T.ds['ds8p-27-fn'].gen(r);
  return mkDS(r,{stem:`Cho hàm số ${I('y')} = ${I('f')}(${I('x')}) = ${polyH([a,b])}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('f')}(0) = ${sg(b)}.`,f:`${I('f')}(0) = ${sg(a)}.`,why:`${I('f')}(0) = ${a}·0 ${b<0?MINUS:'+'} ${Math.abs(b)} = ${sg(b)}.`},
    {t:`${I('f')}(${sg(x1)}) = ${sg(f(x1))}.`,f:`${I('f')}(${sg(x1)}) = ${sg(-f(x1)||f(x1)+1)}.`,why:`${I('f')}(${sg(x1)}) = ${sg(a)}·(${sg(x1)}) ${b<0?MINUS:'+'} ${Math.abs(b)} = ${sg(f(x1))}.`},
    {t:`Điểm (${sg(x2)}; ${sg(f(x2))}) thuộc đồ thị của hàm số.`,f:`Điểm (${sg(x2)}; ${sg(f(x2)+m)}) thuộc đồ thị của hàm số.`,why:`${I('f')}(${sg(x2)}) = ${sg(f(x2))}.`},
    {t:`Khi ${I('x')} = ${sg(m)} thì ${I('y')} = ${sg(f(m))}.`,f:`Khi ${I('x')} = ${sg(m)} thì ${I('y')} = ${sg(a*m-b===f(m)?f(m)+2:a*m-b)}.`,why:`${I('y')} = ${sg(a)}·(${sg(m)}) ${b<0?MINUS:'+'} ${Math.abs(b)} = ${sg(f(m))}.`}],chk:()=>f(0)===b})});
LX('tln',8,27,'t8p-27-param','TH',r=>{const a=r.nz(-5,5),c=r.int(-6,6),x0=r.nz(-4,4),y0=a*x0+c;
  return{kind:'tln',stem:`Cho hàm số ${I('y')} = ${I('f')}(${I('x')}) = ${I('a')}${I('x')}${c?` ${c<0?MINUS:'+'} ${Math.abs(c)}`:''}. Biết ${I('f')}(${sg(x0)}) = ${sg(y0)}. Tìm ${I('a')}.`,ans:a,unit:'',
    sol:`${c?`${I('a')}·(${sg(x0)}) ${c<0?MINUS:'+'} ${Math.abs(c)} = ${sg(y0)} nên `:''}${I('a')}·(${sg(x0)}) = ${sg(y0-c)}, ${I('a')} = ${sg(a)}.`,chk:()=>a*x0+c===y0}});
LX('tl',8,27,'tl8p-27-table','TH',r=>{const a=r.nz(-3,3),b=r.int(-4,4),f=x=>a*x+b,xs=[-2,-1,0,1,2],m=r.nz(-4,4),n=r.chance(.5)?f(m):f(m)+r.pick([-1,1]),on=n===f(m);
  return lxTL('Hàm số và đồ thị',[`Cho hàm số ${I('y')} = ${polyH([a,b])}. Lập bảng giá trị của hàm số với ${I('x')} ∈ {${xs.map(sg).join('; ')}}.`,`Điểm ${I('M')}(${sg(m)}; ${sg(n)}) có thuộc đồ thị của hàm số không? Vì sao?`],
    [[`Thay lần lượt các giá trị của ${I('x')}:`,xs.map(x=>`${I('x')} = ${sg(x)} thì ${I('y')} = ${sg(f(x))}`).join('; ')+'.'],[`Với ${I('x')} = ${sg(m)} thì ${I('y')} = ${sg(f(m))}.`,on?`Vậy ${I('M')} thuộc đồ thị.`:`${sg(f(m))} ≠ ${sg(n)} nên ${I('M')} không thuộc đồ thị.`]],()=>true)});
/* Bài 30: Kết quả có thể và kết quả thuận lợi */
LX('nlc',8,30,'m8p-30-two','TH',r=>{const ev=r.pick([['là số chính phương',[16,25,36,49,64,81]],['chia hết cho 9',[18,27,36,45,54,63,72,81,90,99]],['có hai chữ số giống nhau',[11,22,33,44,55,66,77,88,99]],['có chữ số hàng chục gấp đôi chữ số hàng đơn vị',[21,42,63,84]],['là lập phương của một số tự nhiên',[27,64]],['có chữ số hàng đơn vị là 0',[10,20,30,40,50,60,70,80,90]]]),n=ev[1].length;
  return mkNum(r,{stem:`Chọn ngẫu nhiên một số tự nhiên có hai chữ số. Số kết quả thuận lợi cho biến cố “Số được chọn ${ev[0]}” là`,correct:n,cands:[n+1,n-1,n+2,90,2*n],f:String,
    sol:`Các kết quả thuận lợi: ${ev[1].join(', ')}. Có ${n} kết quả.`,chk:()=>ev[1].every(x=>x>=10&&x<=99)})});
LX('ds',8,30,'ds8p-30-dice','TH',r=>{const pool=[['Số chấm xuất hiện là số chẵn',[2,4,6]],['Số chấm xuất hiện là số nguyên tố',[2,3,5]],['Số chấm xuất hiện chia hết cho 3',[3,6]],['Số chấm xuất hiện lớn hơn 2',[3,4,5,6]],['Số chấm xuất hiện là ước của 6',[1,2,3,6]],['Số chấm xuất hiện nhỏ hơn 5',[1,2,3,4]]],ev=lxPick(r,pool,3);
  return mkDS(r,{stem:`Gieo một con xúc xắc cân đối, đồng chất. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Có 6 kết quả có thể của phép thử.`,f:`Có 5 kết quả có thể của phép thử.`,why:'Số chấm có thể là 1, 2, 3, 4, 5, 6.'},
    ...ev.map(e=>({t:`Có ${e[1].length} kết quả thuận lợi cho biến cố “${e[0]}”.`,f:`Có ${e[1].length+1} kết quả thuận lợi cho biến cố “${e[0]}”.`,why:`Các kết quả thuận lợi: ${e[1].join(', ')}.`}))],chk:()=>true})});
LX('tl',8,30,'tl8p-30-bag','TH',r=>{const d=r.int(2,6),x=r.int(2,6),v=r.int(1,5),n=d+x+v;
  return lxTL('Kết quả có thể và kết quả thuận lợi',[`Một túi có ${d} viên bi đỏ, ${x} viên bi xanh và ${v} viên bi vàng; các viên bi có cùng kích thước và được đánh số từ 1 đến ${n}. Lấy ngẫu nhiên một viên bi từ túi. Có bao nhiêu kết quả có thể của hành động trên?`,`Tính số kết quả thuận lợi cho biến cố “Viên bi lấy ra không phải màu đỏ” và cho biến cố “Viên bi lấy ra màu xanh hoặc màu vàng”. Em có nhận xét gì?`],
    [[`Mỗi viên bi là một kết quả có thể.`,`Có ${d} + ${x} + ${v} = ${n} kết quả có thể.`],[`Không phải màu đỏ: ${x} + ${v} = ${x+v} kết quả; xanh hoặc vàng: ${x+v} kết quả.`,`Hai biến cố có cùng các kết quả thuận lợi (thực chất là một).`]],()=>true)});
/* Bài 34: Ba trường hợp đồng dạng của hai tam giác */
LX('nlc',8,34,'m8p-34-name','TH',r=>{for(;;){const s=[r.int(3,9),r.int(3,9),r.int(3,9)].sort((a,b)=>a-b),k=r.int(2,3);if(s[0]===s[1]||s[1]===s[2]||s[0]+s[1]<=s[2])continue;
  const [ab,bc,ca]=r.shuffle(s.slice()),MN=ca*k,NP=ab*k,PM=bc*k;/* AB↔NP, BC↔PM, CA↔MN: A↔N, B↔P, C↔M */
  const rel=t=>`Δ${I('ABC')} ∽ Δ${I(t)}`;
  return mkTxt(r,{stem:`Cho Δ${I('ABC')} có ${I('AB')} = ${ab} cm, ${I('BC')} = ${bc} cm, ${I('CA')} = ${ca} cm và Δ${I('MNP')} có ${I('MN')} = ${MN} cm, ${I('NP')} = ${NP} cm, ${I('PM')} = ${PM} cm. Khẳng định nào sau đây đúng?`,correct:rel('NPM'),wrongs:[rel('MNP'),rel('PNM'),rel('PMN')],
    sol:`${fr('AB','NP')} = ${fr('BC','PM')} = ${fr('CA','MN')} = ${fr(1,k)} nên Δ${I('ABC')} ∽ Δ${I('NPM')} (c.c.c): ${I('B')} ứng với ${I('P')} (đỉnh chung của ${I('AB')}, ${I('BC')} và của ${I('NP')}, ${I('PM')}), ${I('A')} ứng với ${I('N')}, ${I('C')} ứng với ${I('M')}.`,chk:()=>NP===ab*k&&PM===bc*k&&MN===ca*k})}});
LX('nlc',8,34,'m8p-34-gg','TH',r=>{const A=r.int(4,10)*5,B=r.int(4,12)*5,C=180-A-B;if(C<20||A===B||B===C||A===C||C===B+5||A===C+10)return T.nlc['m8p-34-gg'].gen(r);
  const tri=(x,y)=>`Tam giác có hai góc ${x}° và ${y}°`;
  return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} có ∠${I('A')} = ${A}°, ∠${I('B')} = ${B}°. Tam giác nào sau đây đồng dạng với tam giác ${I('ABC')}?`,correct:tri(...r.shuffle([A,C])),wrongs:[tri(A,B+5),tri(B,C+10),tri(C,A+B-5)],
    sol:`∠${I('C')} = 180° ${MINUS} ${A}° ${MINUS} ${B}° = ${C}°. Tam giác có hai góc ${A}° và ${C}° có hai góc bằng hai góc của tam giác ${I('ABC')} nên đồng dạng (g.g).`,chk:()=>C>0})});
LX('ds',8,34,'ds8p-34-cgc','VD',r=>{for(;;){const b=r.int(6,15),c=r.int(6,15),k=r.pick([[1,2],[1,3],[2,3]]),AD=c*k[0]/k[1],AE=b*k[0]/k[1];if(b===c||AD>=b||AE>=c||!Number.isInteger(AD)||!Number.isInteger(AE))continue;
  const BC=k[1]*r.int(Math.ceil((Math.abs(b-c)+1)/k[1]),Math.floor((b+c-1)/k[1])),DE=BC*k[0]/k[1];if(BC<=Math.abs(b-c)||BC>=b+c)continue;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${b} cm, ${I('AC')} = ${c} cm, ${I('BC')} = ${BC} cm. Trên cạnh ${I('AB')} lấy điểm ${I('D')} sao cho ${I('AD')} = ${AD} cm, trên cạnh ${I('AC')} lấy điểm ${I('E')} sao cho ${I('AE')} = ${AE} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Δ${I('ADE')} ∽ Δ${I('ACB')}.`,f:`Δ${I('ADE')} ∽ Δ${I('ABC')}.`,why:`${fr('AD','AC')} = ${fr(AD,c)} = ${fr(k[0],k[1])} = ${fr(AE,b)} = ${fr('AE','AB')} và chung góc ${I('A')} (c.g.c).`},
    {t:`∠${I('ADE')} = ∠${I('ACB')}.`,f:`∠${I('ADE')} = ∠${I('ABC')}.`,why:`Hai góc tương ứng của hai tam giác đồng dạng.`},
    {t:`${I('DE')} = ${l2N(DE)} cm.`,f:`${I('DE')} = ${l2N(BC*k[1]/k[0])} cm.`,why:`${fr('DE','CB')} = ${fr(k[0],k[1])} nên ${I('DE')} = ${l2N(DE)} cm.`},
    {t:`${I('DE')} không song song với ${I('BC')}.`,f:`${I('DE')} ∥ ${I('BC')}.`,why:`${fr('AD','AB')} = ${fr(AD,b)} ≠ ${fr(AE,c)} = ${fr('AE','AC')} nên theo định lí Thalès, ${I('DE')} không song song với ${I('BC')}.`}],chk:()=>AD*b===AE*c&&AD*c!==AE*b})}});

/* ============================ LỚP 9 ============================ */
const l9Tr=r=>{const t=r.pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]]),k=t[2]>15?1:r.int(1,2);return t.map(x=>x*k)};
/* Bài 5: Bất đẳng thức và tính chất */
LX('ds',9,5,'ds9p-5-num','TH',r=>{const p=r.int(-20,40),q=p+r.int(1,30),k=r.int(2,9),c=r.int(-9,9),cs=c<0?` ${MINUS} ${-c}`:c?` + ${c}`:'';
  return mkDS(r,{stem:`Cho hai số ${sg(p)} và ${sg(q)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${k}·(${sg(p)})${cs} &lt; ${k}·(${sg(q)})${cs}.`,f:`${k}·(${sg(p)})${cs} > ${k}·(${sg(q)})${cs}.`,why:`${sg(p)} &lt; ${sg(q)}, nhân hai vế với ${k} > 0 rồi cộng ${sg(c)}: chiều không đổi.`},
    {t:`${MINUS}${k}·(${sg(p)})${cs} > ${MINUS}${k}·(${sg(q)})${cs}.`,f:`${MINUS}${k}·(${sg(p)})${cs} &lt; ${MINUS}${k}·(${sg(q)})${cs}.`,why:`Nhân hai vế với ${MINUS}${k} &lt; 0 thì bất đẳng thức đổi chiều.`},
    {t:`Nếu ${I('x')} > ${sg(q)} thì ${I('x')} > ${sg(p)}.`,f:`Nếu ${I('x')} > ${sg(p)} thì ${I('x')} > ${sg(q)}.`,why:`Tính chất bắc cầu: ${I('x')} > ${sg(q)} và ${sg(q)} > ${sg(p)}.`},
    {t:`Nếu ${I('a')} ≥ ${sg(q)} thì ${I('a')} + ${k} ≥ ${sg(q+k)}.`,f:`Nếu ${I('a')} ≥ ${sg(q)} thì ${I('a')} + ${k} ≤ ${sg(q+k)}.`,why:`Cộng ${k} vào hai vế, chiều không đổi.`}],chk:()=>p<q})});
LX('tln',9,5,'t9p-5-lin','TH',r=>{const m=r.int(-5,6),k=r.int(2,6),c=r.int(-9,9),v=k*m+c;
  return{kind:'tln',stem:`Cho số thực ${I('a')} thoả mãn ${I('a')} ≥ ${sg(m)}. Tìm giá trị nhỏ nhất của biểu thức ${I('P')} = ${polyH([k,c],'a')}.`,ans:v,unit:'',
    sol:`Từ ${I('a')} ≥ ${sg(m)}, nhân hai vế với ${k} > 0: ${k}${I('a')} ≥ ${sg(k*m)}; cộng ${sg(c)} vào hai vế: ${I('P')} ≥ ${sg(v)}. Dấu bằng khi ${I('a')} = ${sg(m)}. Vậy giá trị nhỏ nhất là ${sg(v)}.`,chk:()=>true}});
LX('tln',9,5,'t9p-5-range','VD',r=>{const lo=r.int(-5,3),hi=lo+r.int(2,6),k=r.int(2,5),c=r.int(-5,15),v=c-k*lo;
  return{kind:'tln',stem:`Cho số thực ${I('x')} thoả mãn ${sg(lo)} ≤ ${I('x')} ≤ ${sg(hi)}. Tìm giá trị lớn nhất của biểu thức ${I('Q')} = ${polyH([-k,c])}.`,ans:v,unit:'',
    sol:`Từ ${I('x')} ≥ ${sg(lo)}, nhân hai vế với ${MINUS}${k} &lt; 0 (đổi chiều): ${MINUS}${k}${I('x')} ≤ ${sg(-k*lo)}; cộng ${sg(c)}: ${I('Q')} ≤ ${sg(v)}. Dấu bằng khi ${I('x')} = ${sg(lo)} (thoả mãn). Vậy giá trị lớn nhất là ${sg(v)}.`,chk:()=>c-k*hi<v}});
/* Bài 8: Khai căn bậc hai với phép nhân và phép chia */
LX('ds',9,8,'ds9p-8-ab','TH',r=>{const m=r.pick(RADS),a=r.int(1,4),b=r.int(2,5),u=r.pick(RADS),s=r.int(2,6);
  const A=a*b*m,Bv=s;if(A===Bv)return T.ds['ds9p-8-ab'].gen(r);/* A = √(a²m)·√(b²m) = abm ; B = √(s²u):√u = s */
  return mkDS(r,{stem:`Cho ${I('A')} = ${rt(a*a*m)}·${rt(b*b*m)} và ${I('B')} = ${rt(s*s*u)} : ${rt(u)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} = ${A}.`,f:`${I('A')} = ${kr(a*b,m)}.`,why:`${I('A')} = ${rt(a*a*m+'·'+b*b*m)} = ${rt(A*A)} = ${A}.`},
    {t:`${I('B')} = ${Bv}.`,f:`${I('B')} = ${Bv*Bv}.`,why:`${I('B')} = ${rt(fr(s*s*u,u))} = ${rt(s*s)} = ${s}.`},
    {t:`${rt(a*a*m)} = ${kr(a,m)}.`,f:`${rt(a*a*m)} = ${kr(a*a,m)}.`,why:`${rt(a*a*m)} = ${rt(a*a)}·${rt(m)} = ${kr(a,m)}.`},
    {t:`${I('A')} ${A>Bv?'>':'&lt;'} ${I('B')}.`,f:`${I('A')} ${A>Bv?'&lt;':'>'} ${I('B')}.`,why:`${A} ${A>Bv?'>':'&lt;'} ${Bv}.`}],chk:()=>A!==Bv})});
LX('tln',9,8,'t9p-8-rect','TH',r=>{const m=r.pick(RADS),a=r.int(2,6),b=r.int(1,5);if(a===b)return T.tln['t9p-8-rect'].gen(r);const L=a*a*m,W=b*b*m,S=a*b*m;
  return{kind:'tln',stem:`Một hình chữ nhật có chiều dài ${rt(L)} cm và chiều rộng ${rt(W)} cm. Tính diện tích hình chữ nhật (đơn vị: cm²).`,ans:S,unit:'cm²',
    sol:`S = ${rt(L)}·${rt(W)} = ${rt(L+'·'+W)} = ${rt(S*S)} = ${S} (cm²).`,chk:()=>L*W===S*S}});
LX('tl',9,8,'tl9p-8-simp','TH',r=>{const p=r.pick(RADS),a=r.int(1,4),b=r.int(2,5),u=r.pick(RADS),s=r.int(2,5),m=r.int(2,6),A=a*b*p+s;
  return lxTL('Khai căn bậc hai với phép nhân, phép chia',[`Tính ${I('A')} = ${rt(a*a*p)}·${rt(b*b*p)} + ${rt(s*s*u)} : ${rt(u)}.`,`Rút gọn ${I('B')} = ${rt(m+I('x')+'³')}·${rt(m+I('x'))} với ${I('x')} > 0.`],
    [[`${rt(a*a*p)}·${rt(b*b*p)} = ${rt(a*b*p*a*b*p)} = ${a*b*p}; ${rt(s*s*u)} : ${rt(u)} = ${rt(s*s)} = ${s}.`,`${I('A')} = ${a*b*p} + ${s} = ${A}.`],[`${I('B')} = ${rt(m+I('x')+'³·'+m+I('x'))} = ${rt(m*m+I('x')+'⁴')}`,`= ${m}${I('x')}² (vì ${I('x')} > 0).`]],()=>true)});
/* Bài 11: Tỉ số lượng giác của góc nhọn */
LX('tl',9,11,'tl9p-11-ratio','TH',r=>{const [a,b,c]=l9Tr(r);/* AB = a, AC = b, BC = c */
  return lxTL('Tỉ số lượng giác của góc nhọn',[`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${a} cm, ${I('AC')} = ${b} cm. Tính ${I('BC')} và các tỉ số lượng giác của góc ${I('B')}.`,`Từ đó suy ra các tỉ số lượng giác của góc ${I('C')}.`],
    [[`${I('BC')} = ${rt(a*a+' + '+b*b)} = ${c} cm.`,`sin ${I('B')} = ${fr(b,c)}, cos ${I('B')} = ${fr(a,c)}, tan ${I('B')} = ${fr(b,a)}, cot ${I('B')} = ${fr(a,b)}.`],[`${I('B')} + ${I('C')} = 90° nên sin ${I('C')} = cos ${I('B')} = ${fr(a,c)}, cos ${I('C')} = sin ${I('B')} = ${fr(b,c)};`,`tan ${I('C')} = cot ${I('B')} = ${fr(a,b)}, cot ${I('C')} = tan ${I('B')} = ${fr(b,a)}.`]],()=>a*a+b*b===c*c)});
LX('tl',9,11,'tl9p-11-sin','VD',r=>{const t=r.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),[o,k,h]=r.chance(.5)?t:[t[1],t[0],t[2]];
  return lxTL('Tỉ số lượng giác của góc nhọn',[`Cho góc nhọn α có sin α = ${fr(o,h)}. Dựng một tam giác vuông có một góc nhọn bằng α và tính cos α.`,`Tính tan α và cot α.`],
    [[`Dựng tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('BC')} = ${h}, ${I('AC')} = ${o} (đơn vị độ dài tuỳ chọn), khi đó α = ∠${I('B')}.`,`${I('AB')} = ${rt(h*h+' − '+o*o)} = ${k}, cos α = ${fr(k,h)}.`],[`tan α = ${fr(o,k)};`,`cot α = ${fr(k,o)}.`]],()=>o*o+k*k===h*h)});
LX('tln',9,11,'t9p-11-spec','TH',r=>{const p=r.int(1,9),q=r.int(1,9),al=r.pick([15,20,25,35,40,50,55,70]);if((p+q)%2)return T.tln['t9p-11-spec'].gen(r);const v=(p+q)/2;
  return{kind:'tln',stem:`Không dùng máy tính cầm tay, tính giá trị của biểu thức ${I('A')} = ${p}·sin 30° + ${q}·cos 60° ${MINUS} tan 45° + ${fr(`sin ${al}°`,`cos ${90-al}°`)}.`,ans:v,unit:'',
    sol:`sin 30° = cos 60° = ${fr(1,2)}, tan 45° = 1, sin ${al}° = cos ${90-al}°. Do đó ${I('A')} = ${fr(p,2)} + ${fr(q,2)} ${MINUS} 1 + 1 = ${v}.`,chk:()=>true}});
/* Bài 13: Mở đầu về đường tròn */
LX('nlc',9,13,'m9p-13-sq','TH',r=>{const k=r.int(1,8),a=2*k;
  return mkTxt(r,{stem:`Bán kính của đường tròn đi qua bốn đỉnh của hình vuông cạnh ${a} cm là`,correct:kr(k,2)+' cm',wrongs:[kr(a,2)+' cm',k+' cm',a+' cm',kr(k,3)+' cm'].filter(x=>x!==kr(k,2)+' cm'),
    sol:`Tâm đường tròn là giao điểm hai đường chéo; đường chéo dài ${kr(a,2)} cm nên bán kính bằng ${kr(k,2)} cm.`,chk:()=>true})});
LX('ds',9,13,'ds9p-13-pos','TH',r=>{const R=r.int(3,12),a=r.int(1,R-1),c=r.int(R+1,2*R);
  return mkDS(r,{stem:`Cho đường tròn (${I('O')}; ${R} cm) và ba điểm ${I('A')}, ${I('B')}, ${I('C')} với ${I('OA')} = ${a} cm, ${I('OB')} = ${R} cm, ${I('OC')} = ${c} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm ${I('A')} nằm bên trong đường tròn.`,f:`Điểm ${I('A')} nằm bên ngoài đường tròn.`,why:`${I('OA')} = ${a} &lt; ${R}.`},
    {t:`Điểm ${I('B')} thuộc đường tròn.`,f:`Điểm ${I('B')} nằm bên trong đường tròn.`,why:`${I('OB')} = ${R} = bán kính.`},
    {t:`Điểm ${I('C')} nằm bên ngoài đường tròn.`,f:`Điểm ${I('C')} thuộc đường tròn.`,why:`${I('OC')} = ${c} > ${R}.`},
    {t:`Điểm đối xứng với ${I('B')} qua ${I('O')} cũng thuộc đường tròn.`,f:`Điểm đối xứng với ${I('B')} qua ${I('O')} nằm bên ngoài đường tròn.`,why:`Đường tròn có tâm đối xứng là ${I('O')}.`}],chk:()=>a<R&&c>R})});
LX('tl',9,13,'tl9p-13-sym','VD',r=>{const R=r.int(3,13);
  return lxTL('Đường tròn',[`Cho đường tròn (${I('O')}; ${R} cm), đường kính ${I('AB')} và điểm ${I('C')} thuộc đường tròn (${I('C')} khác ${I('A')}, ${I('B')}). Gọi ${I('D')} là điểm đối xứng với ${I('C')} qua ${I('O')}. Chứng minh ${I('D')} thuộc đường tròn (${I('O')}) và tính ${I('CD')}.`,`Tứ giác ${I('ACBD')} là hình gì? Vì sao?`],
    [[`${I('OD')} = ${I('OC')} = ${R} cm nên ${I('D')} thuộc đường tròn (${I('O')}).`,`${I('CD')} là đường kính: ${I('CD')} = ${2*R} cm.`],[`Hai đường chéo ${I('AB')}, ${I('CD')} cắt nhau tại trung điểm ${I('O')} của mỗi đường và ${I('AB')} = ${I('CD')} = ${2*R} cm,`,`nên ${I('ACBD')} là hình chữ nhật.`]],()=>true)});
/* Bài 14: Cung và dây của một đường tròn */
LX('tln',9,14,'t9p-14-oab','TH',r=>{const be=r.int(10,80),v=180-2*be;if(be===45)return T.tln['t9p-14-oab'].gen(r);
  return{kind:'tln',stem:`Cho đường tròn (${I('O')}) và dây ${I('AB')} (không đi qua ${I('O')}) sao cho ∠${I('OAB')} = ${be}°. Tính số đo cung nhỏ ${I('AB')} (đơn vị: độ).`,ans:v,unit:'°',
    sol:`Tam giác ${I('OAB')} cân tại ${I('O')} nên ∠${I('AOB')} = 180° ${MINUS} 2·${be}° = ${v}°. Số đo cung nhỏ ${I('AB')} bằng số đo góc ở tâm: ${v}°.`,chk:()=>v>0&&v<180}});
LX('ds',9,14,'ds9p-14-arc','TH',r=>{const a=r.int(4,14)*5,b=r.int(4,14)*5;if(a+b>=180||a===b)return T.ds['ds9p-14-arc'].gen(r);
  return mkDS(r,{stem:`Cho đường tròn (${I('O')}) và ba điểm ${I('A')}, ${I('B')}, ${I('C')} trên đường tròn sao cho ∠${I('AOB')} = ${a}°, ∠${I('BOC')} = ${b}° và tia ${I('OB')} nằm giữa hai tia ${I('OA')}, ${I('OC')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Số đo cung nhỏ ${I('AB')} bằng ${a}°.`,f:`Số đo cung nhỏ ${I('AB')} bằng ${2*a}°.`,why:'Số đo cung nhỏ bằng số đo góc ở tâm chắn cung đó.'},
    {t:`Số đo cung lớn ${I('BC')} bằng ${360-b}°.`,f:`Số đo cung lớn ${I('BC')} bằng ${180-b}°.`,why:`360° ${MINUS} ${b}° = ${360-b}°.`},
    {t:`Số đo cung nhỏ ${I('AC')} bằng ${a+b}°.`,f:`Số đo cung nhỏ ${I('AC')} bằng ${Math.abs(a-b)}°.`,why:`∠${I('AOC')} = ${a}° + ${b}° = ${a+b}°.`},
    {t:`Số đo cung lớn ${I('AC')} bằng ${360-a-b}°.`,f:`Số đo cung lớn ${I('AC')} bằng ${360-a-b+10}°.`,why:`360° ${MINUS} ${a+b}° = ${360-a-b}°.`}],chk:()=>a+b<180})});
LX('tl',9,14,'tl9p-14-two','VD',r=>{const sets={5:[3,4],10:[6,8],13:[5,12],15:[9,12],25:[7,15,20,24],26:[10,24]},R=+r.pick(Object.keys(sets)),ds=r.shuffle(sets[R].slice()).slice(0,2),[d1,d2]=ds,h=d=>Math.sqrt(R*R-d*d);
  return lxTL('Dây của đường tròn',[`Cho đường tròn (${I('O')}; ${R} cm) và hai dây ${I('AB')}, ${I('CD')} lần lượt cách tâm ${I('O')} các khoảng ${d1} cm và ${d2} cm. Tính độ dài hai dây ${I('AB')}, ${I('CD')}.`,`So sánh hai dây ${I('AB')} và ${I('CD')}. Dây nào gần tâm hơn?`],
    [[`Gọi ${I('H')} là trung điểm ${I('AB')} thì ${I('OH')} ⊥ ${I('AB')}, ${I('AH')} = ${rt(R*R+' − '+d1*d1)} = ${h(d1)} cm, ${I('AB')} = ${2*h(d1)} cm.`,`Tương tự ${I('CD')} = 2·${rt(R*R+' − '+d2*d2)} = ${2*h(d2)} cm.`],[`${I('AB')} ${d1<d2?'>':'&lt;'} ${I('CD')}.`,`Dây ${d1<d2?I('AB'):I('CD')} gần tâm hơn và dài hơn.`]],()=>Number.isInteger(h(d1))&&Number.isInteger(h(d2))&&d1!==d2)});
/* Bài 17: Vị trí tương đối của hai đường tròn */
LX('nlc',9,17,'m9p-17-in','NB',r=>{const R=r.int(5,15),q=r.int(1,R-2);
  return mkNum(r,{stem:`Hai đường tròn (${I('O')}; ${R} cm) và (${I('O′')}; ${q} cm) tiếp xúc trong. Độ dài đoạn ${I('OO′')} bằng`,correct:R-q,cands:[R+q,R,q,(R+q)/2],f:x=>l2N(x)+' cm',
    sol:`Hai đường tròn tiếp xúc trong thì ${I('OO′')} = ${R} ${MINUS} ${q} = ${R-q} (cm).`,chk:()=>true})});
LX('nlc',9,17,'m9p-17-cut','TH',r=>{const R=r.int(5,12),q=r.int(2,R-1),d=r.int(R-q+1,R+q-1);
  return mkNum(r,{stem:`Hai đường tròn (${I('O')}; ${R} cm) và (${I('O′')}; ${q} cm) cắt nhau. Độ dài đoạn ${I('OO′')} có thể bằng`,correct:d,cands:[R+q,R-q,R+q+1,R+q+3,Math.max(1,R-q-1)].filter(x=>x<=R-q||x>=R+q),f:x=>x+' cm',
    sol:`Hai đường tròn cắt nhau khi ${R} ${MINUS} ${q} &lt; ${I('OO′')} &lt; ${R} + ${q}, tức ${R-q} &lt; ${I('OO′')} &lt; ${R+q}. Chỉ có ${d} cm thoả mãn.`,chk:()=>d>R-q&&d<R+q})});
LX('tln',9,17,'t9p-17-three','VD',r=>{const a=r.int(1,8),b=r.int(1,8),c=r.int(1,8);
  return{kind:'tln',stem:`Ba đường tròn (${I('A')}; ${I('a')}), (${I('B')}; ${I('b')}), (${I('C')}; ${I('c')}) đôi một tiếp xúc ngoài nhau. Biết ${I('AB')} = ${a+b} cm, ${I('BC')} = ${b+c} cm, ${I('CA')} = ${c+a} cm. Tính bán kính ${I('a')} (đơn vị: cm).`,ans:a,unit:'cm',
    sol:`Tiếp xúc ngoài nên ${I('a')} + ${I('b')} = ${a+b}, ${I('b')} + ${I('c')} = ${b+c}, ${I('c')} + ${I('a')} = ${c+a}. Cộng lại: ${I('a')} + ${I('b')} + ${I('c')} = ${a+b+c}, suy ra ${I('a')} = ${a+b+c} ${MINUS} ${b+c} = ${a}.`,chk:()=>true}});
/* Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác */
LX('nlc',9,28,'m9p-28-right','TH',r=>{const [a,b,c]=l9Tr(r);
  return mkNum(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${a} cm, ${I('AC')} = ${b} cm. Bán kính đường tròn ngoại tiếp tam giác ${I('ABC')} bằng`,correct:c/2,cands:[c,a/2,b/2,(a+b)/2],f:x=>l2N(x)+' cm',
    sol:`${I('BC')} = ${rt(a*a+' + '+b*b)} = ${c} cm. Tâm đường tròn ngoại tiếp tam giác vuông là trung điểm cạnh huyền nên ${I('R')} = ${l2N(c/2)} cm.`,chk:()=>a*a+b*b===c*c})});
LX('nlc',9,28,'m9p-28-eq','TH',r=>{const k=r.int(1,9),t=r.chance(.5);
  return mkNum(r,{stem:t?`Đường tròn nội tiếp một tam giác đều có bán kính ${k} cm. Bán kính đường tròn ngoại tiếp tam giác đó bằng`:`Đường tròn ngoại tiếp một tam giác đều có bán kính ${2*k} cm. Bán kính đường tròn nội tiếp tam giác đó bằng`,correct:t?2*k:k,cands:t?[3*k,k*1.5,k/2,4*k]:[4*k,k/2,3*k,k*1.5],f:x=>l2N(x)+' cm',
    sol:`Trong tam giác đều, tâm hai đường tròn trùng với trọng tâm nên ${I('R')} = 2${I('r')}. ${t?`${I('R')} = 2·${k} = ${2*k} (cm).`:`${I('r')} = ${2*k} : 2 = ${k} (cm).`}`,chk:()=>true})});
LX('ds',9,28,'ds9p-28-eqR','TH',r=>{const R=r.int(2,10);
  return mkDS(r,{stem:`Cho tam giác đều ${I('ABC')} nội tiếp đường tròn (${I('O')}; ${R} cm). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Cạnh của tam giác ${I('ABC')} bằng ${kr(R,3)} cm.`,f:`Cạnh của tam giác ${I('ABC')} bằng ${kr(R,2)} cm.`,why:`${I('R')} = ${fr(I('a')+rt(3),3)} nên ${I('a')} = ${I('R')}${rt(3)} = ${kr(R,3)} cm.`},
    {t:`Bán kính đường tròn nội tiếp tam giác ${I('ABC')} bằng ${l2N(R/2)} cm.`,f:`Bán kính đường tròn nội tiếp tam giác ${I('ABC')} bằng ${l2N(R/3)} cm.`,why:`${I('r')} = ${fr(I('R'),2)} = ${l2N(R/2)} cm.`},
    {t:`${I('O')} là giao điểm ba đường phân giác của tam giác ${I('ABC')}.`,f:`${I('O')} không nằm trên đường phân giác góc ${I('A')}.`,why:'Trong tam giác đều, đường trung trực cũng là đường phân giác.'},
    {t:`Chiều cao của tam giác ${I('ABC')} bằng ${l2N(1.5*R)} cm.`,f:`Chiều cao của tam giác ${I('ABC')} bằng ${2*R} cm.`,why:`${I('O')} là trọng tâm, ${I('R')} = ${fr(2,3)}${I('h')} nên ${I('h')} = ${l2N(1.5*R)} cm.`}],chk:()=>true})});
/* Bài 31: Hình trụ và hình nón */
LX('ds',9,31,'ds9p-31-cyl','TH',r=>{const R=r.int(3,8),h=r.int(3,12);
  return mkDS(r,{stem:`Cho hình trụ có bán kính đáy ${R} cm và chiều cao ${h} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Diện tích xung quanh của hình trụ bằng ${piH([2*R*h,1])} cm².`,f:`Diện tích xung quanh của hình trụ bằng ${piH([R*h,1])} cm².`,why:`S<sub>xq</sub> = 2π${I('rh')} = 2π·${R}·${h} = ${piH([2*R*h,1])} (cm²).`},
    {t:`Diện tích toàn phần của hình trụ bằng ${piH([2*R*h+2*R*R,1])} cm².`,f:`Diện tích toàn phần của hình trụ bằng ${piH([2*R*h+R*R,1])} cm².`,why:`S<sub>tp</sub> = S<sub>xq</sub> + 2π${I('r')}² = ${piH([2*R*h,1])} + ${piH([2*R*R,1])} = ${piH([2*R*h+2*R*R,1])} (cm²).`},
    {t:`Thể tích của hình trụ bằng ${piH([R*R*h,1])} cm³.`,f:`Thể tích của hình trụ bằng ${piH([2*R*h,1])} cm³.`,why:`V = π${I('r')}²${I('h')} = ${piH([R*R*h,1])} (cm³).`},
    {t:`Nếu giữ nguyên bán kính đáy và tăng chiều cao lên gấp đôi thì thể tích tăng gấp đôi.`,f:`Nếu giữ nguyên bán kính đáy và tăng chiều cao lên gấp đôi thì thể tích tăng gấp bốn.`,why:'V tỉ lệ thuận với chiều cao.'}],chk:()=>R*R*h!==2*R*h})});
LX('ds',9,31,'ds9p-31-cone','TH',r=>{const t=r.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),[R,h,l]=r.chance(.5)?t:[t[1],t[0],t[2]];
  return mkDS(r,{stem:`Cho hình nón có bán kính đáy ${R} cm và chiều cao ${h} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Độ dài đường sinh của hình nón bằng ${l} cm.`,f:`Độ dài đường sinh của hình nón bằng ${R+h} cm.`,why:`${I('l')} = ${rt(R*R+' + '+h*h)} = ${l} (cm).`},
    {t:`Diện tích xung quanh của hình nón bằng ${piH([R*l,1])} cm².`,f:`Diện tích xung quanh của hình nón bằng ${piH([R*h,1])} cm².`,why:`S<sub>xq</sub> = π${I('rl')} = π·${R}·${l} = ${piH([R*l,1])} (cm²).`},
    {t:`Thể tích của hình nón bằng ${piH(Q(R*R*h,3))} cm³.`,f:`Thể tích của hình nón bằng ${piH([R*R*h,1])} cm³.`,why:`V = ${fr(1,3)}π${I('r')}²${I('h')} = ${piH(Q(R*R*h,3))} (cm³).`},
    {t:`Diện tích toàn phần của hình nón bằng ${piH([R*l+R*R,1])} cm².`,f:`Diện tích toàn phần của hình nón bằng ${piH([R*l+2*R*R,1])} cm².`,why:`S<sub>tp</sub> = π${I('rl')} + π${I('r')}² = ${piH([R*l+R*R,1])} (cm²).`}],chk:()=>R*R+h*h===l*l})});
LX('nlc',9,31,'m9p-31-h','TH',r=>{const t=r.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[7,24,25]]),[R,h,l]=r.chance(.5)?t:[t[1],t[0],t[2]];
  return mkNum(r,{stem:`Một hình nón có bán kính đáy ${R} cm và độ dài đường sinh ${l} cm. Chiều cao của hình nón là`,correct:h,cands:[l-R,l+R,R,h+1],f:x=>x+' cm',
    sol:`${I('h')} = ${rt(l*l+' − '+R*R)} = ${h} (cm).`,chk:()=>R*R+h*h===l*l})});

/* ============================ LỚP 10–12 ============================ */
/* l2Lin([a,b,c],['x','y','']) → "ax + by + c" (bỏ hệ số 0, hệ số ±1) */
const l2Lin=(cs,vs)=>{let s='';cs.forEach((c,i)=>{if(!c)return;const v=vs[i],ab=Math.abs(c),m=v?(ab===1?'':String(ab))+I(v):String(ab);s+=s===''?(c<0?MINUS:'')+m:(c<0?' − ':' + ')+m});return s||'0'};
const l2Pt=(...a)=>`(${a.map(sg).join('; ')})`;
/* Lớp 10 – Bài 13: Các số đặc trưng đo xu thế trung tâm */
const l10Med=a=>{const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
const l10Mode=a=>{const c={};a.forEach(x=>c[x]=(c[x]||0)+1);const m=Math.max(...Object.values(c)),ks=Object.keys(c).filter(k=>c[k]===m).map(Number);return ks.length===1?ks[0]:null};
LX('ds',10,13,'ds10p-13-set','TH',r=>{for(;;){const n=r.pick([7,8,9,10]),a=Array.from({length:n},()=>r.int(4,10)),s=l2Sum(a),mo=l10Mode(a),me=l10Med(a);if(mo===null||(s*10)%n)continue;const mean=s/n,b=a.map(x=>x+2);
  return mkDS(r,{stem:`Điểm kiểm tra môn Toán của một nhóm học sinh được ghi lại như sau: ${a.join('; ')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Số trung bình của mẫu số liệu là ${l2N(mean)}.`,f:`Số trung bình của mẫu số liệu là ${l2N(mean+0.5)}.`,why:`x̄ = ${fr(s,n)} = ${l2N(mean)}.`},
    {t:`Trung vị của mẫu số liệu là ${l2N(me)}.`,f:`Trung vị của mẫu số liệu là ${l2N(a[Math.floor(n/2)]===me?me+1:a[Math.floor(n/2)])}.`,why:`Sắp xếp tăng dần: ${a.slice().sort((x,y)=>x-y).join('; ')}; trung vị là ${l2N(me)}.`},
    {t:`Mốt của mẫu số liệu là ${mo}.`,f:`Mốt của mẫu số liệu là ${mo===10?9:mo+1}.`,why:`Giá trị ${mo} xuất hiện nhiều lần nhất.`},
    {t:`Nếu cộng thêm 2 điểm cho mỗi bạn thì số trung bình mới là ${l2N(mean+2)}.`,f:`Nếu cộng thêm 2 điểm cho mỗi bạn thì số trung bình không đổi.`,why:`Mỗi số liệu tăng 2 thì số trung bình tăng 2: ${fr(l2Sum(b),n)} = ${l2N(mean+2)}.`}],chk:()=>Math.abs(l2Sum(b)/n-mean-2)<1e-9})}});
LX('tl',10,13,'tl10p-13-freq','TH',r=>{for(;;){const xs=r.pick([[5,6,7,8,9,10],[36,37,38,39,40,41],[1,2,3,4,5,6]]),f=xs.map(()=>r.int(1,9)),n=l2Sum(f),s=l2Sum(xs.map((x,i)=>x*f[i])),mx=Math.max(...f);if(f.filter(v=>v===mx).length>1||n<12||(s*100)%n)continue;
  const ctx=xs[0]===36?['Cỡ giày của học sinh nam một lớp','Cỡ giày']:xs[0]===5?['Điểm kiểm tra của học sinh một lớp','Điểm']:['Số con trong mỗi gia đình của một khu dân cư','Số con'];const mo=xs[f.indexOf(mx)];
  return lxTL('Số đặc trưng đo xu thế trung tâm',[`${ctx[0]} được cho trong bảng sau:${tableHTML([ctx[1],...xs],[['Tần số',...f]])}Tính số trung bình của mẫu số liệu.`,`Tìm mốt của mẫu số liệu và giải thích ý nghĩa.`],
    [[`Cỡ mẫu ${I('n')} = ${n}.`,`x̄ = ${fr(xs.map((x,i)=>`${x}·${f[i]}`).join(' + '),n)} = ${l2N(s/n)}.`],[`Giá trị ${mo} có tần số lớn nhất (${mx}) nên mốt là ${mo}.`,`Đó là giá trị xuất hiện nhiều nhất trong mẫu.`]],()=>true)}});
LX('tl',10,13,'tl10p-13-med','TH',r=>{for(;;){const n=r.pick([8,10,12]),a=Array.from({length:n},()=>r.int(10,60)),s=a.slice().sort((x,y)=>x-y),me=l10Med(a),q1=l10Med(s.slice(0,n/2)),q3=l10Med(s.slice(n/2));if(new Set(a).size<n-2)continue;
  return lxTL('Trung vị và tứ phân vị',[`Thời gian (phút) đi từ nhà đến trường của ${n} học sinh là: ${a.join('; ')}. Tìm trung vị của mẫu số liệu.`,`Tìm các tứ phân vị ${I('Q')}<sub>1</sub>, ${I('Q')}<sub>3</sub> của mẫu số liệu.`],
    [[`Sắp xếp tăng dần: ${s.join('; ')}.`,`Trung vị: ${I('Q')}<sub>2</sub> = ${fr(s[n/2-1]+' + '+s[n/2],2)} = ${l2N(me)}.`],[`${I('Q')}<sub>1</sub> là trung vị của nửa dưới (${s.slice(0,n/2).join('; ')}): ${I('Q')}<sub>1</sub> = ${l2N(q1)}.`,`${I('Q')}<sub>3</sub> là trung vị của nửa trên: ${I('Q')}<sub>3</sub> = ${l2N(q3)}.`]],()=>q1<=me&&me<=q3)}});
/* Lớp 10 – Bài 19: Phương trình đường thẳng */
LX('tln',10,19,'t10p-19-area','TH',r=>{const p=r.nz(-6,6),q=r.nz(-6,6),g=gcd(Math.abs(p),Math.abs(q)),a=q/g,b=p/g,c=-p*q/g,S=Math.abs(p*q)/2;
  return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, đường thẳng ${I('d')}: ${l2Lin([a,b,c],['x','y',''])} = 0 cắt trục ${I('Ox')} tại ${I('A')} và cắt trục ${I('Oy')} tại ${I('B')}. Tính diện tích tam giác ${I('OAB')}.`,ans:S,unit:'',
    sol:`Cho ${I('y')} = 0: ${I('x')} = ${sg(p)}, ${I('A')}(${sg(p)}; 0). Cho ${I('x')} = 0: ${I('y')} = ${sg(q)}, ${I('B')}(0; ${sg(q)}). ${I('S')} = ${fr(1,2)}·${Math.abs(p)}·${Math.abs(q)} = ${l2N(S)}.`,chk:()=>a*p+c===0&&b*q+c===0}});
LX('tln',10,19,'t10p-19-bis','VD',r=>{const x1=r.int(-5,5),y1=r.int(-5,5),m=r.nz(-3,3),xM=x1+1,yM=y1+m,c=-(xM+m*yM);
  return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho hai điểm ${I('A')}${l2Pt(x1,y1)} và ${I('B')}${l2Pt(x1+2,y1+2*m)}. Đường trung trực của đoạn thẳng ${I('AB')} có phương trình ${I('x')} + ${I('by')} + ${I('c')} = 0. Tính ${I('b')} + ${I('c')}.`,ans:m+c,unit:'',
    sol:`Trung điểm ${I('M')}${l2Pt(xM,yM)}; vectơ pháp tuyến ${I('AB')} = (2; ${sg(2*m)}), hay (1; ${sg(m)}). Phương trình: ${I('x')} ${MINUS} ${xM<0?`(${sg(xM)})`:xM} + ${sg(m)}(${I('y')} ${MINUS} ${yM<0?`(${sg(yM)})`:yM}) = 0 ⟺ ${l2Lin([1,m,c],['x','y',''])} = 0. ${I('b')} + ${I('c')} = ${sg(m+c)}.`,chk:()=>(x1+m*y1+c)===-((x1+2)+m*(y1+2*m)+c)}});
LX('tl',10,19,'tl10p-19-tri','TH',r=>{for(;;){const A=[r.int(-4,4),r.int(-4,4)],B=[r.int(-4,4),r.int(-4,4)],C=[r.int(-4,4),r.int(-4,4)];
  const u=[B[0]-A[0],B[1]-A[1]],cr=u[0]*(C[1]-A[1])-u[1]*(C[0]-A[0]);if(!cr||(B[0]+C[0])%2||(B[1]+C[1])%2)continue;const M=[(B[0]+C[0])/2,(B[1]+C[1])/2],v=[M[0]-A[0],M[1]-A[1]];if(!v[0]&&!v[1])continue;
  const g=gcd(Math.abs(u[0]),Math.abs(u[1]))||1,sn=(u[1]<0||!u[1]&&u[0]>0)?-1:1,n=[sn*u[1]/g,-sn*u[0]/g],c=-(n[0]*A[0]+n[1]*A[1]);
  return lxTL('Phương trình đường thẳng',[`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${I('A')}${l2Pt(...A)}, ${I('B')}${l2Pt(...B)}, ${I('C')}${l2Pt(...C)}. Viết phương trình tổng quát của đường thẳng ${I('AB')}.`,`Viết phương trình tham số của đường trung tuyến ${I('AM')} của tam giác ${I('ABC')}.`],
    [[`${I('AB')} = ${l2Pt(...u)} nên một vectơ pháp tuyến là ${l2Pt(...n)}.`,`${I('AB')}: ${l2Lin([n[0],n[1],c],['x','y',''])} = 0.`],[`${I('M')}${l2Pt(...M)} là trung điểm ${I('BC')}, ${I('AM')} = ${l2Pt(...v)}.`,`${I('AM')}: ${I('x')} = ${l2Lin([A[0],v[0]],['','t'])}, ${I('y')} = ${l2Lin([A[1],v[1]],['','t'])}.`]],()=>n[0]*B[0]+n[1]*B[1]+c===0)}});

/* Lớp 11 – Bài 10: Đường thẳng và mặt phẳng trong không gian */
const L11_AX=[[`Qua ba điểm không thẳng hàng có một và chỉ một mặt phẳng.`,`Qua ba điểm phân biệt bất kì có một và chỉ một mặt phẳng.`,'Ba điểm thẳng hàng thì có vô số mặt phẳng đi qua.'],
  [`Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.`,`Nếu một đường thẳng có một điểm thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.`,'Tính chất của đường thẳng nằm trong mặt phẳng.'],
  [`Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng còn có một điểm chung khác nữa.`,`Hai mặt phẳng phân biệt có thể có đúng một điểm chung.`,'Hai mặt phẳng phân biệt có điểm chung thì giao tuyến là một đường thẳng.'],
  [`Tồn tại bốn điểm không cùng thuộc một mặt phẳng.`,`Bốn điểm bất kì luôn cùng thuộc một mặt phẳng.`,'Ví dụ: bốn đỉnh của một tứ diện.'],
  [`Một mặt phẳng được xác định nếu biết một đường thẳng và một điểm không thuộc đường thẳng đó.`,`Một mặt phẳng được xác định nếu biết một đường thẳng và một điểm thuộc đường thẳng đó.`,'Điểm thuộc đường thẳng thì có vô số mặt phẳng chứa cả hai.'],
  [`Hai đường thẳng cắt nhau xác định một mặt phẳng.`,`Hai đường thẳng phân biệt bất kì xác định một mặt phẳng.`,'Hai đường thẳng chéo nhau không cùng nằm trên mặt phẳng nào.'],
  [`Hình chóp tứ giác có 5 mặt.`,`Hình chóp tứ giác có 4 mặt.`,'4 mặt bên và 1 mặt đáy.'],
  [`Tứ diện có 6 cạnh.`,`Tứ diện có 4 cạnh.`,'Mỗi cặp trong 4 đỉnh tạo một cạnh: 6 cạnh.']];
LX('ds',11,10,'ds11q-10-ax','NB',r=>mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:lxPick(r,L11_AX,4).map(([t,f,why])=>({t,f,why})),chk:()=>true}));
LX('tln',11,10,'t11q-10-pyr','TH',r=>{const n=r.int(3,12),w=r.pick(['mặt','đỉnh']),ans=n+1;
  return{kind:'tln',stem:`Một hình chóp có tổng số cạnh bằng ${2*n}. Hình chóp đó có bao nhiêu ${w}?`,ans,unit:'',
    sol:`Hình chóp có đáy là ${I('n')}-giác có ${I('n')} cạnh đáy và ${I('n')} cạnh bên: 2${I('n')} = ${2*n}, ${I('n')} = ${n}. Số ${w} là ${I('n')} + 1 = ${ans}.`,chk:()=>true}});
LX('tl',11,10,'tl11q-10-tet','VD',r=>{const p=r.int(1,4),q=r.int(1,4);if(p===q||(p%2===0&&q%2===0))return T.tl['tl11q-10-tet'].gen(r);
  return lxTL('Giao tuyến, giao điểm',[`Cho tứ diện ${I('ABCD')}. Gọi ${I('M')} là trung điểm của ${I('AB')}, ${I('N')} là điểm trên cạnh ${I('AC')} sao cho ${I('AN')} : ${I('NC')} = ${p} : ${q}. Tìm giao điểm của đường thẳng ${I('BC')} với mặt phẳng (${I('DMN')}).`,`Tìm giao tuyến của hai mặt phẳng (${I('DMN')}) và (${I('BCD')}).`],
    [[`Trong (${I('ABC')}): ${fr('AM','MB')} = 1 ≠ ${fr(p,q)} = ${fr('AN','NC')} nên ${I('MN')} không song song với ${I('BC')}; gọi ${I('E')} = ${I('MN')} ∩ ${I('BC')}.`,`${I('E')} ∈ ${I('MN')} ⊂ (${I('DMN')}) nên ${I('E')} là giao điểm của ${I('BC')} và (${I('DMN')}).`],[`${I('D')} và ${I('E')} là hai điểm chung của (${I('DMN')}) và (${I('BCD')}).`,`Giao tuyến là đường thẳng ${I('DE')}.`]],()=>p!==q)});
/* Lớp 11 – Bài 11: Hai đường thẳng song song */
LX('ds',11,11,'ds11q-11-mid','TH',r=>{const a=r.int(4,20),b=r.int(4,20);if(a===b)return T.ds['ds11q-11-mid'].gen(r);
  return mkDS(r,{stem:`Cho tứ diện ${I('ABCD')} có ${I('AC')} = ${a} cm, ${I('BD')} = ${b} cm. Gọi ${I('M')}, ${I('N')}, ${I('P')}, ${I('Q')} lần lượt là trung điểm của ${I('AB')}, ${I('BC')}, ${I('CD')}, ${I('DA')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('MN')} ∥ ${I('PQ')}.`,f:`${I('MN')} và ${I('PQ')} chéo nhau.`,why:`${I('MN')} và ${I('PQ')} cùng song song với ${I('AC')}.`},
    {t:`${I('MQ')} ∥ ${I('BD')}.`,f:`${I('MQ')} ∥ ${I('AC')}.`,why:`${I('MQ')} là đường trung bình của tam giác ${I('ABD')}.`},
    {t:`${I('MN')} = ${l2N(a/2)} cm.`,f:`${I('MN')} = ${l2N(b/2)} cm.`,why:`${I('MN')} = ${fr('AC',2)} = ${l2N(a/2)} cm.`},
    {t:`Chu vi tứ giác ${I('MNPQ')} bằng ${a+b} cm.`,f:`Chu vi tứ giác ${I('MNPQ')} bằng ${2*(a+b)} cm.`,why:`${I('MNPQ')} là hình bình hành với hai cạnh ${l2N(a/2)} cm và ${l2N(b/2)} cm.`}],chk:()=>true})});
LX('tln',11,11,'t11q-11-sec','VD',r=>{const ad=r.int(3,15)*2,p=r.int(1,3),q=r.int(1,3),s=p+q,v=ad*p/s;if(!Number.isInteger(v*2)||(p===q&&p>1))return T.tln['t11q-11-sec'].gen(r);
  return{kind:'tln',stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình bình hành, ${I('AD')} = ${ad} cm. Gọi ${I('M')} là điểm trên cạnh ${I('SA')} sao cho ${I('SM')} : ${I('MA')} = ${p} : ${q}. Mặt phẳng (${I('MBC')}) cắt cạnh ${I('SD')} tại ${I('N')}. Tính độ dài ${I('MN')} (đơn vị: cm).`,ans:v,unit:'cm',
    sol:`${I('BC')} ∥ ${I('AD')} nên giao tuyến của (${I('MBC')}) và (${I('SAD')}) là đường thẳng qua ${I('M')} song song với ${I('AD')}, cắt ${I('SD')} tại ${I('N')}. Trong tam giác ${I('SAD')}: ${fr('MN','AD')} = ${fr('SM','SA')} = ${fr(p,s)} nên ${I('MN')} = ${l2N(v)} cm.`,chk:()=>true}});
LX('tl',11,11,'tl11q-11-trap','VD',r=>{const cd=r.int(2,8),k=r.int(2,3),ab=k*cd;
  return lxTL('Hai đường thẳng song song',[`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình thang với ${I('AB')} ∥ ${I('CD')}, ${I('AB')} = ${ab} cm, ${I('CD')} = ${cd} cm. Tìm giao tuyến của hai mặt phẳng (${I('SAB')}) và (${I('SCD')}).`,`Gọi ${I('M')}, ${I('N')} lần lượt là trung điểm của ${I('SA')}, ${I('SB')}. Chứng minh ${I('MN')} ∥ ${I('CD')} và tính ${I('MN')}.`],
    [[`${I('S')} là điểm chung của hai mặt phẳng; (${I('SAB')}) chứa ${I('AB')}, (${I('SCD')}) chứa ${I('CD')} với ${I('AB')} ∥ ${I('CD')},`,`nên giao tuyến là đường thẳng ${I('d')} đi qua ${I('S')} và song song với ${I('AB')}, ${I('CD')}.`],[`${I('MN')} là đường trung bình của tam giác ${I('SAB')} nên ${I('MN')} ∥ ${I('AB')}, mà ${I('AB')} ∥ ${I('CD')} nên ${I('MN')} ∥ ${I('CD')}.`,`${I('MN')} = ${fr('AB',2)} = ${l2N(ab/2)} cm.`]],()=>true)});
/* Lớp 11 – Bài 18: Luỹ thừa với số mũ thực */
LX('ds',11,18,'ds11q-18-pow','TH',r=>{const b=r.pick([[8,3,2],[27,3,3],[16,4,2],[125,3,5],[32,5,2]]),[N,n,base]=b,m=r.int(1,n-1)+n*r.int(0,1),v=base**m,k=r.pick([2,3,5,7]),g=r.int(2,7);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${N}<sup>${m}/${n}</sup> = ${v}.`,f:`${N}<sup>${m}/${n}</sup> = ${N*m/n===v?v+1:l2N(N*m/n)}.`,why:`${N}<sup>${m}/${n}</sup> = (${base}<sup>${n}</sup>)<sup>${m}/${n}</sup> = ${base}<sup>${m}</sup> = ${v}.`},
    {t:`(${g}<sup>√${k}</sup>)<sup>√${k}</sup> = ${g**k}.`,f:`(${g}<sup>√${k}</sup>)<sup>√${k}</sup> = ${g*k}.`,why:`(${g}<sup>√${k}</sup>)<sup>√${k}</sup> = ${g}<sup>${k}</sup> = ${g**k}.`},
    {t:`${g}<sup>√${k}</sup> > ${g}<sup>${l2N(Math.floor(Math.sqrt(k)*10)/10)}</sup>.`,f:`${g}<sup>√${k}</sup> &lt; ${g}<sup>${l2N(Math.floor(Math.sqrt(k)*10)/10)}</sup>.`,why:`√${k} > ${l2N(Math.floor(Math.sqrt(k)*10)/10)} và cơ số ${g} > 1.`},
    {t:`(${fr(1,g)})<sup>√${k}</sup> &lt; (${fr(1,g)})<sup>${l2N(Math.floor(Math.sqrt(k)*10)/10)}</sup>.`,f:`(${fr(1,g)})<sup>√${k}</sup> > (${fr(1,g)})<sup>${l2N(Math.floor(Math.sqrt(k)*10)/10)}</sup>.`,why:`Cơ số ${fr(1,g)} &lt; 1 nên số mũ lớn hơn thì luỹ thừa nhỏ hơn.`}],chk:()=>Math.abs(N**(m/n)-v)<1e-6})});
LX('tl',11,18,'tl11q-18-simp','TH',r=>{const b=r.pick([[8,3,2],[27,3,3],[16,4,2],[81,4,3]]),[N,n,base]=b,m=r.int(1,n-1),c=r.pick([[4,2,2],[9,2,3],[25,2,5]]),p=r.int(1,3),q=r.int(2,3),A=base**(-m)*c[2]**(2*p/c[1]*c[1]/2);
  const s1=r.int(2,5),s2=r.int(1,4),s3=r.int(1,s1+s2-1),e=s1+s2-s3;
  return lxTL('Luỹ thừa với số mũ thực',[`Tính ${I('A')} = ${N}<sup>${MINUS}${m}/${n}</sup>·${c[0]}<sup>${p}/2</sup>.`,`Rút gọn ${I('B')} = ${fr(`${I('a')}<sup>${s1===1?'':s1}√2</sup>·${I('a')}<sup>${s2===1?'':s2}√2</sup>`,`${I('a')}<sup>${s3===1?'':s3}√2</sup>`)} với ${I('a')} > 0.`],
    [[`${N}<sup>${MINUS}${m}/${n}</sup> = ${base}<sup>${MINUS}${m}</sup> = ${fr(1,base**m)}; ${c[0]}<sup>${p}/2</sup> = ${c[2]}<sup>${p}</sup> = ${c[2]**p}.`,`${I('A')} = ${fr(c[2]**p,base**m)}${gcd(c[2]**p,base**m)>1?` = ${qh(Q(c[2]**p,base**m))}`:''}.`],[`${I('B')} = ${I('a')}<sup>(${s1} + ${s2} ${MINUS} ${s3})√2</sup>`,`= ${I('a')}<sup>${e===1?'':e}√2</sup>.`]],()=>Number.isFinite(A))});
LX('tl',11,18,'tl11q-18-cmp','VD',r=>{const pr=r.pick([[2,3,3,2],[2,5,5,2],[3,5,5,3]]),[a,b,ea,eb]=pr,t=r.int(2,9)*10,g=r.pick([2,3,5,6,7]),k=r.pick([[2,'1,4'],[3,'1,7'],[5,'2,2'],[7,'2,6']]);
  /* a^(ea·t) với b^(eb·t): so sánh a^ea và b^eb */
  const A=a**ea,B=b**eb;
  return lxTL('So sánh các luỹ thừa',[`So sánh hai số ${g}<sup>√${k[0]}</sup> và ${g}<sup>${k[1]}</sup>.`,`So sánh hai số ${a}<sup>${ea*t}</sup> và ${b}<sup>${eb*t}</sup>.`],
    [[`√${k[0]} > ${k[1]} (vì ${k[0]} > ${k[1]}²).`,`Cơ số ${g} > 1 nên ${g}<sup>√${k[0]}</sup> > ${g}<sup>${k[1]}</sup>.`],[`${a}<sup>${ea*t}</sup> = (${a}<sup>${ea}</sup>)<sup>${t}</sup> = ${A}<sup>${t}</sup>; ${b}<sup>${eb*t}</sup> = (${b}<sup>${eb}</sup>)<sup>${t}</sup> = ${B}<sup>${t}</sup>.`,`Vì ${A} ${A>B?'>':'&lt;'} ${B} nên ${a}<sup>${ea*t}</sup> ${A>B?'>':'&lt;'} ${b}<sup>${eb*t}</sup>.`]],()=>Math.sqrt(k[0])>parseFloat(k[1].replace(',','.'))&&A!==B)});
/* Lớp 11 – Bài 28: Biến cố hợp, biến cố giao, biến cố độc lập */
LX('ds',11,28,'ds11q-28-coin','TH',r=>{const all=['SSS','SSN','SNS','SNN','NSS','NSN','NNS','NNN'],pool=[['Lần đầu xuất hiện mặt sấp',w=>w[0]==='S'],['Có đúng hai lần xuất hiện mặt sấp',w=>w.split('S').length-1===2],['Lần cuối xuất hiện mặt ngửa',w=>w[2]==='N'],['Có ít nhất hai lần xuất hiện mặt ngửa',w=>w.split('N').length-1>=2],['Hai lần đầu giống nhau',w=>w[0]===w[1]]],[EA,EB]=lxPick(r,pool,2),A=all.filter(EA[1]),B=all.filter(EB[1]),AB=A.filter(w=>B.includes(w)),U=all.filter(w=>EA[1](w)||EB[1](w));
  if(!AB.length)return T.ds['ds11q-28-coin'].gen(r);
  return mkDS(r,{stem:`Gieo một đồng xu ba lần liên tiếp (S: sấp, N: ngửa). Gọi ${I('A')}: “${EA[0]}”, ${I('B')}: “${EB[0]}”. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Biến cố ${I('A')} có ${A.length} kết quả thuận lợi.`,f:`Biến cố ${I('A')} có ${A.length+1} kết quả thuận lợi.`,why:`${I('A')} = {${A.join(', ')}}.`},
    {t:`Biến cố ${I('AB')} = {${AB.join(', ')}}.`,f:`Biến cố ${I('AB')} = {${(AB.length>1?AB.slice(1):A.filter(w=>!B.includes(w))).join(', ')}}.`,why:`${I('AB')} gồm các kết quả thuận lợi cho cả ${I('A')} và ${I('B')}.`},
    {t:`Biến cố ${I('A')} ∪ ${I('B')} có ${U.length} kết quả thuận lợi.`,f:`Biến cố ${I('A')} ∪ ${I('B')} có ${A.length+B.length} kết quả thuận lợi.`,why:`${I('A')} ∪ ${I('B')} = {${U.join(', ')}}.`},
    {t:`Không gian mẫu có 8 phần tử.`,f:`Không gian mẫu có 6 phần tử.`,why:'2·2·2 = 8.'}],chk:()=>U.length===A.length+B.length-AB.length&&U.length!==A.length+B.length})});
LX('tln',11,28,'t11q-28-club','TH',r=>{const n=r.int(30,45),a=r.int(8,18),b=r.int(6,15),c=r.int(2,Math.min(a,b)-1),u=a+b-c;
  return{kind:'tln',stem:`Lớp 11A có ${n} học sinh, trong đó có ${a} học sinh tham gia câu lạc bộ Toán, ${b} học sinh tham gia câu lạc bộ Tin học và ${c} học sinh tham gia cả hai câu lạc bộ. Chọn ngẫu nhiên một học sinh của lớp. Gọi ${I('A')}: “Học sinh được chọn tham gia câu lạc bộ Toán”, ${I('B')}: “Học sinh được chọn tham gia câu lạc bộ Tin học”. Biến cố ${I('A')} ∪ ${I('B')} có bao nhiêu kết quả thuận lợi?`,ans:u,unit:'',
    sol:`${I('A')} ∪ ${I('B')}: học sinh tham gia ít nhất một câu lạc bộ. Số kết quả thuận lợi: ${a} + ${b} ${MINUS} ${c} = ${u}.`,chk:()=>u<=n}});
LX('tl',11,28,'tl11q-28-card','TH',r=>{const n=r.int(12,20),p=r.pick([2,3]),q=p===2?r.pick([3,5]):r.pick([2,4]),A=[],B=[];for(let i=1;i<=n;i++){if(i%p===0)A.push(i);if(i%q===0)B.push(i)}const AB=A.filter(x=>B.includes(x)),U=[...new Set([...A,...B])].sort((x,y)=>x-y);
  return lxTL('Biến cố hợp, biến cố giao',[`Một hộp có ${n} tấm thẻ đánh số từ 1 đến ${n}. Rút ngẫu nhiên một tấm thẻ. Gọi ${I('A')}: “Số ghi trên thẻ chia hết cho ${p}”, ${I('B')}: “Số ghi trên thẻ chia hết cho ${q}”. Mô tả biến cố ${I('AB')} bằng lời và liệt kê các kết quả thuận lợi.`,`Liệt kê các kết quả thuận lợi cho biến cố ${I('A')} ∪ ${I('B')}.`],
    [[`${I('AB')}: “Số ghi trên thẻ chia hết cho cả ${p} và ${q}”.`,`${I('AB')} = {${AB.join('; ')}}.`],[`${I('A')} = {${A.join('; ')}}, ${I('B')} = {${B.join('; ')}}.`,`${I('A')} ∪ ${I('B')} = {${U.join('; ')}} (${U.length} kết quả).`]],()=>U.length===A.length+B.length-AB.length)});

/* Lớp 12 – Bài 7: Hệ trục toạ độ trong không gian */
LX('tln',12,7,'t12q-7-axis','TH',r=>{const t=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]),ax=r.pick(['Ox','Oy','Oz']),x0=r.nz(-9,9),s=[r.chance(.5)?-1:1,r.chance(.5)?-1:1],o=[t[0]*s[0],t[1]*s[1]],M=ax==='Ox'?[x0,...o]:ax==='Oy'?[o[0],x0,o[1]]:[...o,x0];
  return{kind:'tln',stem:`Trong không gian ${I('Oxyz')}, cho điểm ${I('M')}${l2Pt(...M)}. Tính khoảng cách từ ${I('M')} đến trục ${I(ax)}.`,ans:t[2],unit:'',
    sol:`Hình chiếu của ${I('M')} trên trục ${I(ax)} là ${I('H')}${l2Pt(...M.map((v,i)=>i==='xyz'.indexOf(ax[1])?v:0))}. ${I('MH')} = ${rt(`${o[0]<0?`(${sg(o[0])})`:o[0]}² + ${o[1]<0?`(${sg(o[1])})`:o[1]}²`)} = ${t[2]}.`,chk:()=>o[0]**2+o[1]**2===t[2]**2}});
LX('tln',12,7,'t12q-7-symP','TH',r=>{const M=[r.nz(-9,9),r.nz(-9,9),r.nz(-9,9)],P=r.pick([['(Oxy)',2],['(Oyz)',0],['(Oxz)',1]]),N=M.map((v,i)=>i===P[1]?-v:v),s=l2Sum(N);
  return{kind:'tln',stem:`Trong không gian ${I('Oxyz')}, gọi ${I('M′')}(${I('a')}; ${I('b')}; ${I('c')}) là điểm đối xứng với điểm ${I('M')}${l2Pt(...M)} qua mặt phẳng ${P[0]}. Tính ${I('a')} + ${I('b')} + ${I('c')}.`,ans:s,unit:'',
    sol:`Đối xứng qua mặt phẳng ${P[0]}: giữ nguyên hai toạ độ ứng với mặt phẳng, đổi dấu toạ độ còn lại. ${I('M′')}${l2Pt(...N)}, tổng bằng ${sg(s)}.`,chk:()=>true}});
LX('tl',12,7,'tl12q-7-cube','TH',r=>{const a=r.int(1,9),b=r.int(1,9),c=r.int(1,9);
  return lxTL('Hệ trục toạ độ trong không gian',[`Cho hình hộp chữ nhật ${I('ABCD.A′B′C′D′')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}, ${I('AA′')} = ${c}. Chọn hệ trục ${I('Oxyz')} có gốc ${I('O')} trùng ${I('A')}, các tia ${I('Ox')}, ${I('Oy')}, ${I('Oz')} lần lượt trùng các tia ${I('AB')}, ${I('AD')}, ${I('AA′')}. Tìm toạ độ các điểm ${I('B')}, ${I('D')}, ${I('C')}, ${I('C′')}.`,`Tìm toạ độ của các vectơ ${I('AC′')} và ${I('BD′')}.`],
    [[`${I('B')}(${a}; 0; 0), ${I('D')}(0; ${b}; 0),`,`${I('C')}(${a}; ${b}; 0), ${I('C′')}(${a}; ${b}; ${c}).`],[`${I('AC′')} = (${a}; ${b}; ${c}).`,`${I('D′')}(0; ${b}; ${c}) nên ${I('BD′')} = (${MINUS}${a}; ${b}; ${c}).`]],()=>true)});
/* Lớp 12 – Bài 9: Khoảng biến thiên và khoảng tứ phân vị */
LX('ds',12,9,'ds12q-9-grp','TH',r=>{const D=grp12(r),q1=rr2(D.Q1),q3=rr2(D.Q3),dq=rr2(D.Q3-D.Q1),{i}=D.cum(D.n/4);
  return mkDS(r,{stem:`${gStem(D)}Xét tính đúng sai của các khẳng định sau (kết quả làm tròn đến hàng phần trăm):`,items:[
    {t:`Khoảng biến thiên của mẫu số liệu là ${fmt(D.R)}.`,f:`Khoảng biến thiên của mẫu số liệu là ${fmt(rr2(D.R-D.h))}.`,why:`${I('R')} = ${fmt(D.hi(D.k-1))} ${MINUS} ${fmt(D.lo(0))} = ${fmt(D.R)}.`},
    {t:`Nhóm chứa tứ phân vị thứ nhất là ${D.lab(i)}.`,f:`Nhóm chứa tứ phân vị thứ nhất là ${D.lab(i===D.k-1?i-1:i+1)}.`,why:qSol(D,1)},
    {t:`${I('Q')}<sub>3</sub> ≈ ${fmt(q3)}.`,f:`${I('Q')}<sub>3</sub> ≈ ${fmt(rr2(q3+D.h/2))}.`,why:qSol(D,3)},
    {t:`Khoảng tứ phân vị của mẫu số liệu xấp xỉ ${fmt(dq)}.`,f:`Khoảng tứ phân vị của mẫu số liệu xấp xỉ ${fmt(rr2(dq+D.h))}.`,why:`Δ${I('Q')} = ${I('Q')}<sub>3</sub> ${MINUS} ${I('Q')}<sub>1</sub> ≈ ${rr2(q3-q1)===dq?`${fmt(q3)} ${MINUS} ${fmt(q1)} = ${fmt(dq)}`:`${fmt(dq)} (tính với ${I('Q')}<sub>1</sub>, ${I('Q')}<sub>3</sub> chưa làm tròn)`}.`}],chk:()=>D.Q1<=D.Q3})});
LX('nlc',12,9,'m12q-9-q1','TH',r=>{const D=grp12(r),w=r.pick([1,3]),v=rr2(w===1?D.Q1:D.Q3),o=rr2(w===1?D.Q3:D.Q1);
  return mkTxt(r,{stem:`${gStem(D)}Tứ phân vị thứ ${w===1?'nhất':'ba'} của mẫu số liệu trên (làm tròn đến hàng phần trăm) là`,correct:fmt(v),wrongs:[fmt(o),fmt(rr2(v+D.h/2)),fmt(rr2(v-D.h/2)),fmt(rr2(D.mean))].filter(x=>x!==fmt(v)),
    sol:qSol(D,w),chk:()=>true})});
LX('tl',12,9,'tl12q-9-iqr','TH',r=>{const D=grp12(r),q1=rr2(D.Q1),q3=rr2(D.Q3);
  return lxTL('Khoảng biến thiên và khoảng tứ phân vị',[`${gStem(D)}Tìm khoảng biến thiên của mẫu số liệu ghép nhóm.`,`Tính khoảng tứ phân vị của mẫu số liệu (làm tròn kết quả đến hàng phần trăm).`],
    [[`Đầu mút trái nhóm đầu: ${fmt(D.lo(0))}; đầu mút phải nhóm cuối: ${fmt(D.hi(D.k-1))}.`,`${I('R')} = ${fmt(D.R)}.`],[qSol(D,1)+' '+qSol(D,3),`Δ${I('Q')} ≈ ${fmt(rr2(D.Q3-D.Q1))}.`]],()=>D.Q1<=D.Q3)});
/* Lớp 12 – Bài 16: Công thức tính góc trong không gian */
const L12V=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[2,2,1,3],[3,4,12,13],[2,10,11,15]];
const l12V=r=>{const v=r.pick(L12V),p=r.shuffle([0,1,2]),u=[v[p[0]],v[p[1]],v[p[2]]].map(x=>r.chance(.5)?-x:x);return{u,n:v[3]}};
LX('nlc',12,16,'m12q-16-sinOxy','TH',r=>{const {u,n}=l12V(r),P=r.pick([['(Oxy)',2],['(Oyz)',0],['(Oxz)',1]]),s=Q(Math.abs(u[P[1]]),n);
  return mkTxt(r,{stem:`Trong không gian ${I('Oxyz')}, đường thẳng ${I('d')} có vectơ chỉ phương ${I('u')} = ${l2Pt(...u)}. Sin của góc giữa ${I('d')} và mặt phẳng ${P[0]} bằng`,correct:qh(s),wrongs:[...new Set([0,1,2].filter(i=>i!==P[1]&&Math.abs(u[i])!==Math.abs(u[P[1]])).map(i=>qh(Q(Math.abs(u[i]),n))).concat([qh(Q(Math.abs(u[P[1]]),n*n)),qh(Q(n,Math.abs(u[P[1]])+n))]))],
    sol:`Mặt phẳng ${P[0]} có vectơ pháp tuyến là vectơ đơn vị của trục ${I('O'+'xyz'[P[1]])}. sin(${I('d')}, ${P[0]}) = ${fr('|'+sg(u[P[1]])+'|',`${rt(u.map(x=>x*x).join(' + '))}`)} = ${qh(s)}.`,chk:()=>u.reduce((t,x)=>t+x*x,0)===n*n})});
LX('nlc',12,16,'m12q-16-cospp','TH',r=>{for(;;){const A=l12V(r),B=l12V(r),d=Math.abs(A.u[0]*B.u[0]+A.u[1]*B.u[1]+A.u[2]*B.u[2]);if(!d)continue;const c=Q(d,A.n*B.n),da=r.int(-5,5),db=r.int(-5,5);
  const wr=[...new Set([qh(Q(d+1,A.n*B.n)),qh(Q(d,A.n+B.n)),qh(Q(Math.max(1,d-1),A.n*B.n)),qh(Q(A.n*B.n-d||1,A.n*B.n))])].filter(w=>w!==qh(c));if(wr.length<3)continue;
  return mkTxt(r,{stem:`Trong không gian ${I('Oxyz')}, côsin của góc giữa hai mặt phẳng (${I('P')}): ${l2Lin([...A.u,da],['x','y','z',''])} = 0 và (${I('Q')}): ${l2Lin([...B.u,db],['x','y','z',''])} = 0 bằng`,correct:qh(c),wrongs:wr,
    sol:`cos((${I('P')}), (${I('Q')})) = ${fr(`|${A.u.map((x,i)=>`${sg(x)}·${B.u[i]<0?`(${sg(B.u[i])})`:B.u[i]}`).join(' + ')}|`,`${A.n}·${B.n}`)} = ${qh(c)}.`,chk:()=>c[0]<=c[1]})}});
LX('ds',12,16,'ds12q-16-ll','TH',r=>{for(;;){const A=l12V(r),B=l12V(r),dot=A.u[0]*B.u[0]+A.u[1]*B.u[1]+A.u[2]*B.u[2],d=Math.abs(dot);if(!d||d===A.n*B.n)continue;const c=Q(d,A.n*B.n),P=[r.int(-4,4),r.int(-4,4),r.int(-4,4)];
  const w=[0,0,0];const j=A.u.findIndex(x=>x!==0),k2=(j+1)%3;w[j]=A.u[k2];w[k2]=-A.u[j];/* w ⊥ u_A */
  return mkDS(r,{stem:`Trong không gian ${I('Oxyz')}, cho hai đường thẳng ${I('d')}<sub>1</sub>, ${I('d')}<sub>2</sub> lần lượt có vectơ chỉ phương ${I('u')}<sub>1</sub> = ${l2Pt(...A.u)}, ${I('u')}<sub>2</sub> = ${l2Pt(...B.u)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`|${I('u')}<sub>1</sub>| = ${A.n}.`,f:`|${I('u')}<sub>1</sub>| = ${A.n*A.n}.`,why:`${rt(A.u.map(x=>x*x).join(' + '))} = ${A.n}.`},
    {t:`${I('u')}<sub>1</sub>·${I('u')}<sub>2</sub> = ${sg(dot)}.`,f:`${I('u')}<sub>1</sub>·${I('u')}<sub>2</sub> = ${sg(-dot)}.`,why:`${A.u.map((x,i)=>`${sg(x)}·${B.u[i]<0?`(${sg(B.u[i])})`:B.u[i]}`).join(' + ')} = ${sg(dot)}.`},
    {t:`cos(${I('d')}<sub>1</sub>, ${I('d')}<sub>2</sub>) = ${qh(c)}.`,f:`cos(${I('d')}<sub>1</sub>, ${I('d')}<sub>2</sub>) = ${qh(Q(d,A.n+B.n))}.`,why:`cos = ${fr('|u₁·u₂|','|u₁|·|u₂|')} = ${fr(d,A.n*B.n)} = ${qh(c)}.`},
    {t:`Đường thẳng có vectơ chỉ phương ${l2Pt(...w)} vuông góc với ${I('d')}<sub>1</sub>.`,f:`Đường thẳng có vectơ chỉ phương ${l2Pt(...w)} song song với ${I('d')}<sub>1</sub>.`,why:`${l2Pt(...w)}·${I('u')}<sub>1</sub> = 0.`}],chk:()=>w[0]*A.u[0]+w[1]*A.u[1]+w[2]*A.u[2]===0&&qh(c)!==qh(Q(d,A.n+B.n))})}});
