/* ================================================================
   LỚP 1 – phiếu bài tập theo SGK Toán 1 Kết nối tri thức (41 bài, 10 chủ đề), 12/2026.
   Hàm dùng chung ở core-th.js. Id: th1-<bài>-<dạng>.
   Học kì I: Bài 1 – 20 (các số đến 10, cộng trừ trong phạm vi 10, hình phẳng, hình khối, vị trí);
   học kì II: Bài 21 – 41 (số đến 100, đo độ dài, cộng trừ không nhớ trong phạm vi 100, giờ, lịch).
   ================================================================ */
const T1=(kind,id,lv,l,gen)=>THR(kind,1,id,lv,l,gen);
/* hàng đồ vật có x cái cuối bị gạch (bị lấy đi, bay đi) */
function th1RowX(k,n,x){const gx=i=>i*32+Math.floor(i/5)*8;let s='';
  for(let i=0;i<n;i++){s+=thIco(k,1+gx(i),1);if(i>=n-x){const X=1+gx(i);s+=`<path d="M${X+3} ${4}L${X+27} ${28}M${X+27} ${4}L${X+3} ${28}" stroke="#222" stroke-width="1.6"/>`}}
  return thSvg(gx(n-1)+34,34,s)}

/* ===================== Bài 1, 2: Các số 0 – 5, 6 – 10 ===================== */
function th1So(l,lo,hi){const p='th1-'+l,mn=lo?1:0,P=r=>r.int(Math.max(lo,1),hi),/* Bài 1 chỉ dùng các số 0 – 5 */R=(kind,suf,lv,f)=>T1(kind,`${p}-${suf}`,lv,l,f);
  R('nlc','dem','NB',r=>{const n=P(r),k=r.pick(TH_VK);return thNum(r,{stem:`Có bao nhiêu ${TH_VAT[k]} trong hình dưới đây?<br>${thRow(k,n)}`,correct:n,cands:[n+1,n-1,n+2,n-2,n+3,n-3].filter(v=>v>=mn&&v<=hi),sol:`Đếm lần lượt: có ${n} ${TH_VAT[k]}.`,chk:()=>true})});
  R('tln','demt','NB',r=>{const n=P(r),k=r.pick(TH_VK);return thTLN(`Đếm số ${TH_VAT[k]} trong hình rồi viết số thích hợp.<br>${thRow(k,n)}`,n,`Có ${n} ${TH_VAT[k]}.`)});
  R('nlc','chon','TH',r=>{const n=P(r),k=r.pick(TH_VK),W=[n+1,n-1,n+2,n-2,n+3,n-3,n+4,n-4].filter(v=>v>=1&&v<=hi);
    return mkTxt(r,{stem:`Hình nào có ${n} ${TH_VAT[k]}?`,correct:thRow(k,n),wrongs:W.map(v=>thRow(k,v)),sol:`Đếm số ${TH_VAT[k]} ở từng hình: hình đúng có ${n} ${TH_VAT[k]}.`,chk:()=>true})});
  R('nlc','day','NB',r=>{let s,h,A;do{s=r.int(0,hi-4);h=r.int(0,4);A=[0,1,2,3,4].map(i=>s+i)}while(A[h]<lo||A[h]>hi);
    return thNum(r,{stem:`Số thích hợp điền vào ô trống: ${A.map((v,i)=>i===h?'□':v).join(', ')}`,correct:A[h],cands:[A[h]+1,A[h]-1,A[h]+2,A[h]-2,A[h]+3,A[h]-3].filter(v=>v>=0&&v<=hi),sol:`Đếm thêm 1: ${A.join(', ')}.`,chk:()=>true})});
  R('tln','dayn','TH',r=>{let s,h,A;do{s=r.int(4,hi);h=r.int(1,3);A=[0,1,2,3,4].map(i=>s-i)}while(A[h]<lo||A[h]>hi);
    return thTLN(`Đếm ngược rồi điền số thích hợp vào ô trống: ${A.map((v,i)=>i===h?'□':v).join(', ')}`,A[h],`Đếm ngược: ${A.join(', ')}.`)});
  R('nlc','doc','NB',r=>{const n=r.int(lo,hi);return mkTxt(r,{stem:`Số ${n} đọc là`,correct:thCap(thDoc(n)),wrongs:r.shuffle([n+1,n-1,n+2,n+3,n-2,n-3,n+4,n-4,n+5,n-5].filter(v=>v>=0&&v<=hi)).map(v=>thCap(thDoc(v))),sol:`${n} đọc là “${thDoc(n)}”.`,chk:()=>true})});
  R('nlc','viet','NB',r=>{const n=r.int(lo,hi);return thNum(r,{stem:`Số “${thDoc(n)}” viết là`,correct:n,cands:[n+1,n-1,n+2,n-2,n+3,n-3].filter(v=>v<=hi),sol:`“${thDoc(n)}” viết là ${n}.`,chk:()=>true})});
  R('ds','ds','NB',r=>{const X=r.shuffle(Array.from({length:hi-lo+1},(_,i)=>lo+i)).slice(0,2),Y=r.shuffle(Array.from({length:hi-Math.max(lo,1)+1},(_,i)=>Math.max(lo,1)+i)).slice(0,2);
    return thDS(r,'Mỗi câu sau đúng hay sai?',[...X.map(n=>{const w=thDoc(n===hi?n-1:n+1);return{t:`Số ${n} đọc là “${thDoc(n)}”.`,f:`Số ${n} đọc là “${w}”.`,why:`${n} đọc là “${thDoc(n)}”.`}}),
      ...Y.map(n=>({t:`Khi đếm từ 0 đến ${hi}, số ${n} đứng ngay sau số ${n-1}.`,f:`Khi đếm từ 0 đến ${hi}, số ${n} đứng ngay sau số ${n<hi?n+1:n-2}.`,why:`Đếm: ${Array.from({length:n+1},(_,i)=>i).join(', ')}${n<hi?', …':'.'}`}))])});
  R('tl','tl','TH',r=>{const n=P(r),k=r.pick(TH_VK);let s,A,h;do{s=r.int(0,hi-5);A=[0,1,2,3,4,5].map(i=>s+i);h=r.shuffle([1,2,3,4]).slice(0,2)}while(!h.every(i=>A[i]>=lo&&A[i]<=hi));
    return thTL('Đếm và viết số',[`Đếm số ${TH_VAT[k]} rồi viết số thích hợp:<br>${thRow(k,n)}`,`Viết số thích hợp vào ô trống: ${A.map((v,i)=>h.includes(i)?'□':v).join(', ')}.`],[`Có ${n} ${TH_VAT[k]}.`,`${A.join(', ')}.`])});
}
th1So(1,0,5);
th1So(2,6,10);
T1('nlc','th1-2-mot','TH',2,r=>{const n=r.int(6,9),k=r.pick(TH_VK);return thNum(r,{stem:`Hàng dưới đây có mấy ${TH_VAT[k]}? Nếu thêm 1 ${TH_VAT[k]} nữa thì có mấy ${TH_VAT[k]}?<br>${thRow(k,n)}`,correct:n+1,cands:[n,n+2,n-1],sol:`Có ${n} ${TH_VAT[k]}; đếm tiếp thêm 1 được ${n+1}.`,chk:()=>true})});

/* ===================== Bài 3: Nhiều hơn, ít hơn, bằng nhau ===================== */
const th1Cmp=(a,b)=>a>b?'nhiều hơn':a<b?'ít hơn':'bằng';
T1('ds','th1-3-ds','TH',3,r=>{const K=r.shuffle(TH_VK).slice(0,3),n=[r.int(2,8),r.int(2,8),r.int(2,8)],L=['Hàng thứ nhất','Hàng thứ hai','Hàng thứ ba'];
  const it=(i,j)=>{const t=th1Cmp(n[i],n[j]),f=r.pick(['nhiều hơn','ít hơn','bằng'].filter(x=>x!==t));return{t:`Số ${TH_VAT[K[i]]} ${t} số ${TH_VAT[K[j]]}.`,f:`Số ${TH_VAT[K[i]]} ${f} số ${TH_VAT[K[j]]}.`,why:`Có ${n[i]} ${TH_VAT[K[i]]} và ${n[j]} ${TH_VAT[K[j]]}.`}};
  return thDS(r,`Quan sát hình:${thRows(K.map((k,i)=>[L[i],k,n[i]]))}Mỗi câu sau đúng hay sai?`,[it(0,1),it(1,2),it(2,0),it(1,0)])});
T1('nlc','th1-3-nhat','NB',3,r=>{const k=r.pick(TH_VK),n=r.shuffle([r.int(2,3),r.int(4,6),r.int(7,9)]),big=r.chance(.5),j=n.indexOf(big?Math.max(...n):Math.min(...n)),L=['Hàng thứ nhất','Hàng thứ hai','Hàng thứ ba'];
  return mkTxt(r,{stem:`Hàng nào có ${big?'nhiều':'ít'} ${TH_VAT[k]} nhất?${thRows(L.map((t,i)=>[t,k,n[i]]))}`,correct:L[j],wrongs:[...L.filter((_,i)=>i!==j),`Ba hàng có số ${TH_VAT[k]} bằng nhau`],sol:`Ba hàng có ${n.join(', ')} ${TH_VAT[k]}. ${L[j]} có ${big?'nhiều':'ít'} nhất.`,chk:()=>true})});
T1('nlc','th1-3-them','TH',3,r=>{const k=r.pick(TH_VK),a=r.int(4,9),b=r.int(Math.max(1,a-4),a-1);
  return thNum(r,{stem:`Cần thêm mấy ${TH_VAT[k]} vào hàng dưới để số ${TH_VAT[k]} ở hai hàng bằng nhau?${thRows([['Hàng trên',k,a],['Hàng dưới',k,b]])}`,correct:a-b,cands:[a-b+1,a-b-1,a,b].filter(v=>v>=1),sol:`Hàng trên có ${a}, hàng dưới có ${b}. Thêm ${a-b} ${TH_VAT[k]} vào hàng dưới thì có ${a} ${TH_VAT[k]}.`,chk:()=>true})});
T1('tln','th1-3-bot','TH',3,r=>{const k=r.pick(TH_VK),a=r.int(4,9),b=r.int(Math.max(1,a-4),a-1);
  return thTLN(`Cần bớt đi mấy ${TH_VAT[k]} ở hàng trên để số ${TH_VAT[k]} ở hai hàng bằng nhau?${thRows([['Hàng trên',k,a],['Hàng dưới',k,b]])}`,a-b,`Hàng trên có ${a}, hàng dưới có ${b}. Bớt ${a-b} ${TH_VAT[k]} ở hàng trên thì còn ${b}.`)});
T1('nlc','th1-3-ghe','TH',3,r=>{const [x,y]=r.pick([['bạn','cái ghế','Mỗi bạn ngồi một cái ghế'],['cái cốc','cái thìa','Mỗi cái cốc đặt một cái thìa'],['con thỏ','củ cà rốt','Mỗi con thỏ ăn một củ cà rốt'],['bông hoa','con ong','Mỗi con ong đậu trên một bông hoa']]),a=r.int(3,9),b=r.chance(.25)?a:r.int(3,9);
  const cmp=th1Cmp(a,b),O=['nhiều hơn','ít hơn','bằng'].map(t=>`Số ${x} ${t} số ${y}`);
  return mkTxt(r,{stem:`Có ${a} ${x} và ${b} ${y}. Câu nào đúng?`,correct:`Số ${x} ${cmp} số ${y}`,wrongs:[...O.filter(o=>o!==`Số ${x} ${cmp} số ${y}`),`Không so sánh được số ${x} và số ${y}`],sol:`Ghép mỗi ${x.replace(/^(cái |con |bông )/,'$1')} với một ${y}: ${a===b?'vừa đủ':a>b?'thừa '+x:'thừa '+y}. Vậy số ${x} ${cmp} số ${y}.`,chk:()=>true})});
T1('nlc','th1-3-bang','NB',3,r=>{const k=r.pick(TH_VK),n=r.int(3,8),o=r.shuffle([n,n+1,n-1].filter(v=>v>=1)).slice(0,3);while(o.length<3)o.push(n+2);const L=['Hàng thứ hai','Hàng thứ ba','Hàng thứ tư'],j=o.indexOf(n);
  return mkTxt(r,{stem:`Hàng nào có số ${TH_VAT[k]} bằng số ${TH_VAT[k]} ở hàng thứ nhất?${thRows([['Hàng thứ nhất',k,n],...L.map((t,i)=>[t,k,o[i]])])}`,correct:L[j],wrongs:[...L.filter((_,i)=>i!==j),'Không có hàng nào'],sol:`Hàng thứ nhất có ${n} ${TH_VAT[k]}; ${L[j].toLowerCase()} cũng có ${n}.`,chk:()=>true})});
T1('tl','th1-3-tl','TH',3,r=>{const [k1,k2]=r.shuffle(TH_VK).slice(0,2),a=r.int(3,9);let b;do{b=r.int(2,9)}while(b===a);
  return thTL('Nhiều hơn, ít hơn',[`Quan sát hình:${thRows([['Hàng trên',k1,a],['Hàng dưới',k2,b]])}Số ${TH_VAT[k1]} nhiều hơn hay ít hơn số ${TH_VAT[k2]}?`,`Cần thêm mấy ${a<b?TH_VAT[k1]:TH_VAT[k2]} để số ${TH_VAT[k1]} bằng số ${TH_VAT[k2]}?`],
    [`Có ${a} ${TH_VAT[k1]} và ${b} ${TH_VAT[k2]}: số ${TH_VAT[k1]} ${th1Cmp(a,b)} số ${TH_VAT[k2]}.`,`Thêm ${Math.abs(a-b)} ${a<b?TH_VAT[k1]:TH_VAT[k2]}.`])});

/* ===================== Bài 4: So sánh số ===================== */
thSS(1,'th1-4',4,0,10);
T1('nlc','th1-4-hinh','NB',4,r=>{const [k1,k2]=r.shuffle(TH_VK).slice(0,2),a=r.int(2,9);let b;do{b=r.int(2,9)}while(b===a);const s=a>b?'&gt;':'&lt;',w=a>b?'&lt;':'&gt;';
  return mkTxt(r,{stem:`Đếm rồi so sánh số ${TH_VAT[k1]} với số ${TH_VAT[k2]}:${thRows([['Hàng trên',k1,a],['Hàng dưới',k2,b]])}`,correct:`${a} ${s} ${b}`,wrongs:[`${a} ${w} ${b}`,`${a} = ${b}`,`${b} ${s} ${a}`],sol:`Có ${a} ${TH_VAT[k1]}, ${b} ${TH_VAT[k2]}: ${a} ${s} ${b}.`,chk:()=>true})});

/* ===================== Bài 5: Mấy và mấy ===================== */
T1('nlc','th1-5-gom','NB',5,r=>{const n=r.int(3,10),a=r.int(1,n-1);return thNum(r,{stem:`${n} gồm ${a} và mấy?`,correct:n-a,cands:[n-a+1,n-a-1,a,n].filter(v=>v>=1),sol:`${n} gồm ${a} và ${n-a}.`,chk:()=>true})});
T1('tln','th1-5-gop','NB',5,r=>{const a=r.int(1,6),b=r.int(1,10-a);return thTLN(`Số thích hợp điền vào ô trống: ${a} và ${b} là □.`,a+b,`Gộp ${a} và ${b} được ${a+b}.`)});
T1('nlc','th1-5-hinh','TH',5,r=>{const a=r.int(1,6),b=r.int(1,Math.min(6,10-a));
  return thNum(r,{stem:`Có tất cả bao nhiêu quả?${thRows([['Quả táo','tao',a],['Quả cam','cam',b]])}`,correct:a+b,cands:[a+b+1,a+b-1,a,b],sol:`${a} quả táo và ${b} quả cam là ${a+b} quả.`,chk:()=>true})});
T1('ds','th1-5-ds','NB',5,r=>{const it=[];const s=new Set();while(it.length<4){const n=r.int(3,10),a=r.int(1,n-1);if(s.has(n+'|'+a))continue;s.add(n+'|'+a);
    const w=r.pick([n-a+1,n-a-1].filter(v=>v>=1));it.push({t:`${n} gồm ${a} và ${n-a}.`,f:`${n} gồm ${a} và ${w}.`,why:`${a} và ${n-a} là ${n}.`})}
  return thDS(r,'Mỗi câu sau đúng hay sai?',it)});
T1('nlc','th1-5-cach','TH',5,r=>{const n=r.int(4,10),a=r.int(1,n-1),W=[];for(let x=1;x<n;x++)for(const d of [1,-1,2]){const y=n-x+d;if(y>=1&&y<=10)W.push(`${x} và ${y}`)}
  return mkTxt(r,{stem:`${n} gồm`,correct:`${a} và ${n-a}`,wrongs:r.shuffle(W),sol:`${a} và ${n-a} là ${n}.`,chk:()=>true})});
T1('tl','th1-5-tl','TH',5,r=>{const n1=r.int(5,10),a1=r.int(1,n1-1),n2=r.int(4,10),b2=r.int(1,n2-1),a3=r.int(1,5),b3=r.int(1,5),n4=r.int(4,10),a4=r.int(1,n4-1);
  return thTL('Mấy và mấy',[`Viết số thích hợp vào chỗ chấm: ${n1} gồm ${a1} và …;   ${n2} gồm … và ${b2}.`,`Viết số thích hợp vào chỗ chấm: ${a3} và ${b3} là …;   ${n4} gồm ${a4} và ….`],
    [`${n1} gồm ${a1} và ${n1-a1}; ${n2} gồm ${n2-b2} và ${b2}.`,`${a3} và ${b3} là ${a3+b3}; ${n4} gồm ${a4} và ${n4-a4}.`])});
T1('tln','th1-5-ncach','VD',5,r=>{const n=r.int(3,8);return thTLN(`Có bao nhiêu cách tách ${n} thành hai số đều khác 0? (Viết đổi chỗ, ví dụ 1 và ${n-1}, ${n-1} và 1, được tính là hai cách.)`,n-1,`${Array.from({length:n-1},(_,i)=>`${i+1} và ${n-1-i}`).join('; ')}: có ${n-1} cách.`)});
T1('nlc','th1-5-tay','TH',5,r=>{const n=r.int(4,10),a=r.int(1,n-1),X=r.pick(TH_TEN),O=r.pick([['cái kẹo','cái'],['viên bi','viên'],['quả táo','quả']]);
  return thNum(r,{stem:`${X} có ${n} ${O[0]}, tay phải cầm ${a} ${O[0]}, tay trái cầm số ${O[0]} còn lại. Tay trái cầm mấy ${O[0]}?`,correct:n-a,cands:[n-a+1,n-a-1,a,n].filter(v=>v>=1),sol:`${n} gồm ${a} và ${n-a}: tay trái cầm ${n-a} ${O[0]}.`,chk:()=>true})});

/* ===================== Bài 7: Hình vuông, hình tròn, hình tam giác, hình chữ nhật ===================== */
const TH1_HK=['v','t','g','n'];
const th1Mix=(r,n)=>{for(;;){const a=Array.from({length:n},()=>r.pick(TH1_HK));if(new Set(a).size>=3)return a}};
T1('nlc','th1-7-ten','NB',7,r=>{const k=r.pick(TH1_HK);return mkTxt(r,{stem:`Hình dưới đây là hình gì?<br>${thHinh([k])}`,correct:thCap(TH_HTEN[k]),wrongs:TH1_HK.filter(x=>x!==k).map(x=>thCap(TH_HTEN[x])),sol:`Đó là ${TH_HTEN[k]}.`,chk:()=>true})});
T1('nlc','th1-7-dem','TH',7,r=>{const a=th1Mix(r,r.int(6,9)),k=r.pick([...new Set(a)]),c=a.filter(x=>x===k).length;
  return thNum(r,{stem:`Có bao nhiêu ${TH_HTEN[k]} trong hình dưới đây?<br>${thHinh(a)}`,correct:c,cands:[c+1,c-1,c+2,a.length].filter(v=>v>=1),sol:`Đếm các ${TH_HTEN[k]}: có ${c} hình.`,chk:()=>true})});
T1('tln','th1-7-demt','TH',7,r=>{const a=th1Mix(r,r.int(6,9)),k=r.pick([...new Set(a)]),c=a.filter(x=>x===k).length;
  return thTLN(`Đếm số ${TH_HTEN[k]} trong hình dưới đây.<br>${thHinh(a)}`,c,`Có ${c} ${TH_HTEN[k]}.`)});
const TH1_VAT={t:['mặt đồng hồ treo tường','cái đĩa ăn cơm','đồng xu','bánh xe đạp'],v:['mặt con xúc xắc','chiếc khăn mùi xoa hình vuông','ô cờ trên bàn cờ vua'],g:['biển báo “Đường giao nhau”','cái thước ê-ke','lá cờ đuôi nheo'],n:['quyển sách','cánh cửa ra vào','mặt bảng lớp học','tờ tiền']};
T1('nlc','th1-7-vat','NB',7,r=>{const k=r.pick(TH1_HK);return mkTxt(r,{stem:`Đồ vật nào dưới đây có dạng ${TH_HTEN[k]}?`,correct:thCap(r.pick(TH1_VAT[k])),wrongs:TH1_HK.filter(x=>x!==k).map(x=>thCap(r.pick(TH1_VAT[x]))),sol:`Đồ vật có dạng ${TH_HTEN[k]}: ${TH1_VAT[k].join(', ')}.`,chk:()=>true})});
T1('ds','th1-7-ds','TH',7,r=>{const a=th1Mix(r,r.int(7,9)),ks=r.shuffle(TH1_HK).slice(0,4);
  return thDS(r,`Quan sát hình:<br>${thHinh(a)}<br>Mỗi câu sau đúng hay sai?`,ks.map(k=>{const c=a.filter(x=>x===k).length;return{t:c?`Có ${c} ${TH_HTEN[k]}.`:`Không có ${TH_HTEN[k]} nào.`,f:`Có ${c+1} ${TH_HTEN[k]}.`,why:c?`Có ${c} ${TH_HTEN[k]}.`:`Không có ${TH_HTEN[k]} nào.`}}))});
T1('nlc','th1-7-nhieu','TH',7,r=>{for(;;){const a=th1Mix(r,r.int(7,9)),c=TH1_HK.map(k=>a.filter(x=>x===k).length),m=Math.max(...c);if(c.filter(x=>x===m).length>1)continue;const k=TH1_HK[c.indexOf(m)];
  return mkTxt(r,{stem:`Trong hình dưới đây, loại hình nào có nhiều nhất?<br>${thHinh(a)}`,correct:thCap(TH_HTEN[k]),wrongs:TH1_HK.filter(x=>x!==k).map(x=>thCap(TH_HTEN[x])),sol:TH1_HK.map((x,i)=>`${c[i]} ${TH_HTEN[x]}`).join(', ')+`. Nhiều nhất là ${TH_HTEN[k]}.`,chk:()=>true})}});
T1('tl','th1-7-tl','VD',7,r=>{const a=th1Mix(r,r.int(7,9)),c=TH1_HK.map(k=>a.filter(x=>x===k).length);
  return thTL('Đếm hình',[`Quan sát hình:<br>${thHinh(a)}<br>Có bao nhiêu hình vuông, bao nhiêu hình tròn?`,'Có bao nhiêu hình tam giác, bao nhiêu hình chữ nhật?'],
    [`${c[0]} hình vuông, ${c[1]} hình tròn.`,`${c[2]} hình tam giác, ${c[3]} hình chữ nhật.`])});

/* ===================== Bài 8: Thực hành lắp ghép, xếp hình ===================== */
function th1Luoi(a,b){const u=24,F='fill="#f3f3f3" stroke="#222" stroke-width="1.3"';let s='';for(let i=0;i<a;i++)for(let j=0;j<b;j++)s+=`<rect x="${3+j*u}" y="${3+i*u}" width="${u}" height="${u}" ${F}/>`;return thSvg(b*u+6,a*u+6,s,'Hình ghép')}
function th1TamGiac(n){const u=28,F='fill="#f3f3f3" stroke="#222" stroke-width="1.3"';let s='';for(let i=0;i<n;i++){const x=3+i*u/2;s+=i%2?`<path d="M${x} 3h${u}l${-u/2} ${u}z" ${F}/>`:`<path d="M${x} ${3+u}h${u}l${-u/2} ${-u}z" ${F}/>`}return thSvg(3+(n+1)*u/2+3,u+6,s,'Hình ghép')}
T1('nlc','th1-8-que','NB',8,r=>{const t=r.chance(.5);return thNum(r,{stem:`Cần ít nhất bao nhiêu que tính (dài bằng nhau) để xếp được một ${t?'hình tam giác':'hình vuông'}?`,correct:t?3:4,cands:[t?4:3,5,2,6],sol:t?'Hình tam giác có 3 cạnh, cần 3 que tính.':'Hình vuông có 4 cạnh, cần 4 que tính.',chk:()=>true})});
T1('tln','th1-8-que2','TH',8,r=>{const t=r.chance(.5),k=t?r.int(2,3):2;return thTLN(`Xếp ${k} ${t?'hình tam giác':'hình vuông'} rời nhau bằng que tính. Cần tất cả bao nhiêu que tính?`,k*(t?3:4),`Mỗi ${t?'hình tam giác cần 3':'hình vuông cần 4'} que: ${Array(k).fill(t?3:4).join(' + ')} = ${k*(t?3:4)}.`)});
T1('nlc','th1-8-luoi','TH',8,r=>{const [a,b]=r.pick([[1,3],[1,4],[2,2],[2,3],[2,4],[2,5],[3,3],[1,5]]);return thNum(r,{stem:`Hình dưới đây được ghép từ bao nhiêu hình vuông nhỏ?<br>${th1Luoi(a,b)}`,correct:a*b,cands:[a*b+1,a*b-1,a+b,a*b+2],sol:`Đếm từng hàng: ${Array(a).fill(b).join(' + ')} = ${a*b} hình vuông nhỏ.`,chk:()=>true})});
T1('tln','th1-8-tg','TH',8,r=>{const n=r.int(3,7);return thTLN(`Hình dưới đây được ghép từ bao nhiêu hình tam giác nhỏ?<br>${th1TamGiac(n)}`,n,`Đếm lần lượt từ trái sang phải: có ${n} hình tam giác nhỏ.`)});
T1('nlc','th1-8-ghep','TH',8,r=>{const C=r.pick([['Ghép khít hai hình vuông bằng nhau, đặt cạnh nhau thành một hàng, được hình gì?','Hình chữ nhật'],['Ghép khít bốn hình vuông nhỏ bằng nhau thành 2 hàng, mỗi hàng 2 hình, được hình gì?','Hình vuông'],['Ghép khít ba hình vuông bằng nhau thành một hàng, được hình gì?','Hình chữ nhật']]);
  return mkTxt(r,{stem:C[0],correct:C[1],wrongs:['Hình tròn','Hình tam giác',C[1]==='Hình vuông'?'Hình chữ nhật dài gấp ba':'Hình vuông'],sol:`${C[1]}.`,chk:()=>true})});
T1('tln','th1-8-que3','VD',8,r=>{const n=r.int(2,3);return thTLN(`Dùng que tính xếp ${n} hình vuông liền nhau thành một hàng như hình dưới đây (hai hình cạnh nhau dùng chung một que). Cần tất cả bao nhiêu que tính?<br>${th1Luoi(1,n)}`,3*n+1,`Hàng trên ${n} que, hàng dưới ${n} que, các que đứng ${n+1} que: ${n} + ${n} + ${n+1} = ${3*n+1}.`)});

/* ===================== Bài 10, 11, 12: Cộng, trừ trong phạm vi 10 ===================== */
thAri(1,'th1-10',10,r=>{const c=r.int(2,10),a=r.chance(.06)?0:r.int(1,c-1);return[a,'+',c-a]},{max:10,cong:1});
thAri(1,'th1-11',11,r=>{const a=r.int(2,10),b=r.chance(.1)?r.pick([0,a]):r.int(1,a-1);return[a,'−',b]},{max:10});
thAri(1,'th1-12',12,r=>{if(r.chance(.5)){const c=r.int(3,10),a=r.int(1,c-1);return[a,'+',c-a]}const a=r.int(3,10);return[a,'−',r.int(1,a-1)]},{max:10});
T1('nlc','th1-10-hinh','TH',10,r=>{const k=r.pick(TH_VK),a=r.int(1,6),b=r.int(1,Math.min(5,10-a)),c=a+b;
  return mkTxt(r,{stem:`Phép tính thích hợp với hình vẽ là:${thRows([['Có',k,a],['Thêm',k,b]])}`,correct:`${a} + ${b} = ${c}`,wrongs:[c<10?`${a} + ${b} = ${c+1}`:`${a} + ${b} = ${c-1}`,c<10?`${a} + ${b+1} = ${c+1}`:`${a} + ${b-1} = ${c-1}`,c<9?`${a} + ${b+2} = ${c+2}`:a>1?`${a-1} + ${b} = ${c-1}`:`${a} + ${b-1} = ${c-1}`,`${a+1} + ${b} = ${c+1}`,`${b} + ${c} = ${a}`],sol:`Có ${a} ${TH_VAT[k]}, thêm ${b}: ${a} + ${b} = ${c}.`,chk:()=>true})});
T1('nlc','th1-11-hinh','TH',11,r=>{const k=r.pick(['bong','ca','sao','hoa']),a=r.int(3,9),b=r.int(1,a-1),vi={bong:'bay đi',ca:'bơi đi',sao:'bị xoá đi',hoa:'bị hái đi'}[k];
  return thNum(r,{stem:`Có ${a} ${TH_VAT[k]}, ${b} ${TH_VAT[k]} ${vi} (gạch chéo trong hình). Còn lại mấy ${TH_VAT[k]}?<br>${th1RowX(k,a,b)}`,correct:a-b,cands:[a-b+1,a-b-1,a+b,b].filter(v=>v>=0),sol:`${a} − ${b} = ${a-b}.`,chk:()=>true})});
T1('tln','th1-12-bang','TH',12,r=>{const c=r.int(4,10),op=r.chance(.5);return op?thTLN(`Trong bảng cộng trong phạm vi 10, có bao nhiêu phép cộng hai số khác 0 có kết quả bằng ${c}? (Ví dụ 1 + ${c-1} và ${c-1} + 1 là hai phép cộng.)`,c-1,`${Array.from({length:c-1},(_,i)=>`${i+1} + ${c-1-i}`).join('; ')}: có ${c-1} phép cộng.`)
  :thTLN(`Có bao nhiêu phép trừ dạng ${c} − □ (số trừ khác 0, kết quả khác 0)?`,c-1,`Số trừ có thể là 1, 2, …, ${c-1}: có ${c-1} phép trừ.`)});

/* ===================== Bài 14: Khối lập phương, khối hộp chữ nhật ===================== */
const TH1_LP=['con xúc xắc','khối ru-bích (rubik)','hộp quà hình lập phương'],TH1_HCN=['hộp bánh','bao diêm','viên gạch','hộp sữa tươi','tủ lạnh'],TH1_KHAC=['quả bóng','lon nước ngọt','quả cam','cái nón lá','quả trứng','viên bi'];
T1('nlc','th1-14-vat','NB',14,r=>{const lp=r.chance(.5);return mkTxt(r,{stem:`Đồ vật nào dưới đây có dạng ${lp?'khối lập phương':'khối hộp chữ nhật'}?`,correct:thCap(r.pick(lp?TH1_LP:TH1_HCN)),wrongs:r.shuffle(TH1_KHAC).map(thCap),sol:`${thCap(lp?TH1_LP.join(', '):TH1_HCN.join(', '))} có dạng ${lp?'khối lập phương':'khối hộp chữ nhật'}.`,chk:()=>true})});
T1('nlc','th1-14-hinh','NB',14,r=>{const lp=r.chance(.5),[w,h,d]=lp?[3,3,3]:r.pick([[5,2,3],[4,2,2],[2,4,2],[5,3,2]]);
  return mkTxt(r,{stem:`Hình dưới đây là hình gì?<br>${thBox(w,h,d)}`,correct:lp?'Khối lập phương':'Khối hộp chữ nhật',wrongs:lp?['Hình vuông','Hình tròn','Hình tam giác']:['Hình chữ nhật','Hình vuông','Hình tam giác'],sol:lp?'Đó là khối lập phương (các mặt đều là hình vuông).':'Đó là khối hộp chữ nhật.',chk:()=>true})});
const th1Tuong=r=>{for(;;){const n=r.int(2,4),hs=Array.from({length:n},()=>r.int(1,3)),s=hs.reduce((a,b)=>a+b,0);if(s>=3&&s<=10)return hs}};
T1('nlc','th1-14-dem','TH',14,r=>{const hs=th1Tuong(r),s=hs.reduce((a,b)=>a+b,0);return thNum(r,{stem:`Hình dưới đây có bao nhiêu khối lập phương?<br>${thCubes(hs)}`,correct:s,cands:[s+1,s-1,hs.length,s+2],sol:`Đếm từng cột: ${hs.join(' + ')} = ${s} khối lập phương.`,chk:()=>true})});
T1('tln','th1-14-demt','TH',14,r=>{const n=r.int(2,4),hs=Array.from({length:n},(_,i)=>i+1);if(r.chance(.5))hs.reverse();const s=hs.reduce((a,b)=>a+b,0);
  return thTLN(`Bạn Nam xếp các khối lập phương như hình dưới đây. Nam đã dùng bao nhiêu khối lập phương?<br>${thCubes(hs)}`,s,`${hs.join(' + ')} = ${s} khối.`)});
T1('ds','th1-14-ds','NB',14,r=>{const a=r.shuffle(TH1_LP).slice(0,2),b=r.shuffle(TH1_HCN).slice(0,2);
  return thDS(r,'Mỗi câu sau đúng hay sai?',[...a.map(x=>({t:`${thCap(x)} có dạng khối lập phương.`,f:`${thCap(x)} có dạng quả bóng (khối cầu).`,why:`${thCap(x)} có dạng khối lập phương.`})),
    ...b.map(x=>({t:`${thCap(x)} có dạng khối hộp chữ nhật.`,f:`${thCap(x)} có dạng khối lập phương.`,why:`${thCap(x)} có dạng khối hộp chữ nhật, các mặt không phải đều là hình vuông.`}))])});
T1('nlc','th1-14-ss','VD',14,r=>{const A=th1Tuong(r),a=A.reduce((x,y)=>x+y,0);let B,b;do{B=th1Tuong(r);b=B.reduce((x,y)=>x+y,0)}while(a===b&&r.chance(.8));
  return mkTxt(r,{stem:`Hình nào có nhiều khối lập phương hơn?<br>Hình thứ nhất: ${thCubes(A)}&nbsp;&nbsp;&nbsp;Hình thứ hai: ${thCubes(B)}`,correct:a>b?'Hình thứ nhất':a<b?'Hình thứ hai':'Hai hình có số khối bằng nhau',wrongs:['Hình thứ nhất','Hình thứ hai','Hai hình có số khối bằng nhau','Không so sánh được'],sol:`Hình thứ nhất có ${a} khối, hình thứ hai có ${b} khối.`,chk:()=>true})});
T1('tl','th1-14-tl','VD',14,r=>{const A=th1Tuong(r),a=A.reduce((x,y)=>x+y,0);let B,b;do{B=th1Tuong(r);b=B.reduce((x,y)=>x+y,0)}while(a===b);
  return thTL('Khối lập phương',[`Hình thứ nhất: ${thCubes(A)}&nbsp;&nbsp;&nbsp;Hình thứ hai: ${thCubes(B)}<br>Mỗi hình có bao nhiêu khối lập phương?`,'Hình nào có nhiều khối lập phương hơn?'],
    [`Hình thứ nhất: ${A.join(' + ')} = ${a} khối; hình thứ hai: ${B.join(' + ')} = ${b} khối.`,`${Math.max(a,b)} &gt; ${Math.min(a,b)} nên hình thứ ${a>b?'nhất':'hai'} có nhiều khối lập phương hơn.`])});

/* ===================== Bài 15: Vị trí, định hướng trong không gian ===================== */
const TH1_CON=['con mèo','con chó','con gà','con vịt','con thỏ','con lợn','con bò','con ngựa'];
T1('nlc','th1-15-giua','NB',15,r=>{const C=r.shuffle(TH1_CON),row=C.slice(0,3);return mkTxt(r,{stem:`Từ trái sang phải có ba con vật: ${row.join(', ')}. Con vật đứng ở giữa là`,correct:thCap(row[1]),wrongs:[thCap(row[0]),thCap(row[2]),thCap(C[3])],sol:`${thCap(row[1])} đứng giữa ${row[0]} và ${row[2]}.`,chk:()=>true})});
T1('nlc','th1-15-phai','TH',15,r=>{const row=r.shuffle(TH1_CON).slice(0,5),i=r.int(1,3),R_=r.chance(.5),j=R_?i+1:i-1;
  return mkTxt(r,{stem:`Các con vật xếp thành hàng từ trái sang phải: ${row.join(', ')}. Con vật đứng ngay bên ${R_?'phải':'trái'} ${row[i]} là`,correct:thCap(row[j]),wrongs:row.filter((_,k)=>k!==j&&k!==i).map(thCap),sol:`Đếm từ trái sang phải: ngay bên ${R_?'phải':'trái'} ${row[i]} là ${row[j]}.`,chk:()=>true})});
T1('tln','th1-15-thu','VD',15,r=>{const n=r.int(5,9),k=r.int(2,n-1),X=r.pick(TH_TEN);return thTLN(`Một hàng ngang có ${n} bạn. ${X} đứng thứ ${k} tính từ bên trái. Hỏi ${X} đứng thứ mấy tính từ bên phải?`,n-k+1,`Bên phải ${X} có ${n-k} bạn nên ${X} đứng thứ ${n-k+1} tính từ bên phải.`)});
T1('tln','th1-15-giuaN','TH',15,r=>{const row=r.shuffle(TH1_CON).slice(0,6),i=r.int(0,2),j=r.int(i+2,5);return thTLN(`Từ trái sang phải: ${row.join(', ')}. Có bao nhiêu con vật đứng giữa ${row[i]} và ${row[j]}?`,j-i-1,`Đứng giữa là: ${row.slice(i+1,j).join(', ')}. Có ${j-i-1} con.`)});
T1('nlc','th1-15-tren','NB',15,r=>{const [A,B]=r.shuffle(['quyển sách','hộp bút','quả bóng','cái cặp','con mèo']).slice(0,2);
  return mkTxt(r,{stem:`${thCap(A)} ở trên mặt bàn, ${B} ở dưới gầm bàn. Câu nào đúng?`,correct:`${thCap(B)} ở dưới ${A}`,wrongs:[`${thCap(A)} ở dưới ${B}`,`${thCap(B)} ở trên mặt bàn`,`${thCap(A)} ở dưới gầm bàn`],sol:`${thCap(A)} ở trên bàn, ${B} ở dưới bàn nên ${B} ở dưới ${A}.`,chk:()=>true})});
T1('ds','th1-15-ds','TH',15,r=>{const row=r.shuffle(TH1_CON).slice(0,4),pr=r.shuffle([[0,1],[0,2],[1,3],[2,3],[0,3],[1,2]]).slice(0,4);
  return thDS(r,`Từ trái sang phải có: ${row.join(', ')}. Mỗi câu sau đúng hay sai?`,pr.map(([i,j])=>({t:`${thCap(row[i])} ở bên trái ${row[j]}.`,f:`${thCap(row[i])} ở bên phải ${row[j]}.`,why:`${thCap(row[i])} đứng trước ${row[j]} khi đếm từ trái sang phải.`})))});
T1('nlc','th1-15-xep','TH',15,r=>{const [A,B,C]=thTen(r,3);return mkTxt(r,{stem:`Các bạn xếp một hàng dọc. ${A} đứng trước ${B}, ${B} đứng trước ${C}. Bạn nào đứng ở giữa?`,correct:B,wrongs:[A,C,'Không biết được'],sol:`Thứ tự từ đầu hàng: ${A}, ${B}, ${C}. ${B} đứng giữa.`,chk:()=>true})});
T1('tl','th1-15-tl','TH',15,r=>{const row=r.shuffle(TH1_CON).slice(0,5);return thTL('Vị trí',[`Từ trái sang phải có: ${row.join(', ')}. Con vật nào đứng đầu tiên bên trái? Con vật nào đứng cuối cùng bên phải?`,`Con vật nào đứng ở giữa hàng? Con vật nào đứng ngay bên phải ${row[1]}?`],
  [`${thCap(row[0])}; ${row[4]}.`,`${thCap(row[2])}; ${row[2]}.`])});

/* ===================== Bài 21: Số có hai chữ số ===================== */
thDocSo(1,'th1-21',21,10,99);
T1('nlc','th1-21-que','TH',21,r=>{const ch=r.int(1,5),dv=r.int(0,9),n=10*ch+dv;return thNum(r,{stem:`Có tất cả bao nhiêu que tính? (Mỗi bó có 1 chục que tính.)<br>${thQue(ch,dv)}`,correct:n,cands:[ch+dv,10*dv+ch,n+10,n-10,n+1].filter(v=>v>=1&&v!==n),sol:`${ch} chục và ${dv} que rời: ${n} que tính.`,chk:()=>true})});
T1('tln','th1-21-dem','VD',21,r=>{const ch=r.chance(.5),d=ch?r.int(1,9):r.int(0,9);return thTLN(`Có bao nhiêu số có hai chữ số mà chữ số hàng ${ch?'chục':'đơn vị'} là ${d}?`,ch?10:9,ch?`Đó là ${d}0, ${d}1, …, ${d}9: có 10 số.`:`Đó là 1${d}, 2${d}, …, 9${d}: có 9 số.`)});
T1('nlc','th1-21-dac','TH',21,r=>{const C=r.pick([['Số bé nhất có hai chữ số là',10],['Số lớn nhất có hai chữ số là',99],['Số tròn chục lớn nhất có hai chữ số là',90],['Số bé nhất có hai chữ số giống nhau là',11],['Số lớn nhất có hai chữ số khác nhau là',98]]);
  return thNum(r,{stem:C[0],correct:C[1],cands:[C[1]+1,C[1]-1,C[1]===10?1:9,C[1]===99?100:90,11,98,99,10].filter(v=>v!==C[1]),sol:`${C[0]} ${C[1]}.`,chk:()=>true})});

/* ===================== Bài 22: So sánh số có hai chữ số ===================== */
thSS(1,'th1-22',22,10,99);

/* ===================== Bài 23: Bảng các số từ 1 đến 100 ===================== */
T1('nlc','th1-23-day','NB',23,r=>{const s=r.int(10,95),A=[0,1,2,3,4].map(i=>s+i).filter(v=>v<=100),h=r.int(1,A.length-2);return thNum(r,{stem:`Số thích hợp điền vào ô trống: ${A.map((v,i)=>i===h?'□':v).join(', ')}`,correct:A[h],cands:[A[h]+1,A[h]-1,A[h]+10],sol:`Đếm thêm 1: ${A.join(', ')}.`,chk:()=>true})});
T1('tln','th1-23-day10','TH',23,r=>{const s=r.int(1,9)+10*r.int(0,4),A=[0,1,2,3,4].map(i=>s+10*i),h=r.int(1,3);return thTLN(`Đếm thêm 10 rồi điền số thích hợp vào ô trống: ${A.map((v,i)=>i===h?'□':v).join(', ')}`,A[h],`Đếm thêm 10: ${A.join(', ')}.`)});
const TH1_BANG='Bảng các số từ 1 đến 100 có 10 hàng, mỗi hàng 10 số (hàng đầu từ 1 đến 10, hàng thứ hai từ 11 đến 20, …).';
T1('nlc','th1-23-duoi','TH',23,r=>{const n=r.int(11,90),d=r.chance(.5),v=d?n+10:n-10;return thNum(r,{stem:`${TH1_BANG} Số nằm ngay ${d?'dưới':'trên'} số ${n} là`,correct:v,cands:[n+1,n-1,d?n-10:n+10,v+1],sol:`Mỗi hàng có 10 số nên số nằm ngay ${d?'dưới':'trên'} số ${n} là ${n} ${d?'+':'−'} 10 = ${v}.`,chk:()=>true})});
T1('tln','th1-23-tron','TH',23,r=>{const t=r.int(0,1);if(t){const u=r.int(1,9);return thTLN(`Trong bảng các số từ 1 đến 100, có bao nhiêu số có chữ số hàng đơn vị là ${u}?`,10,`Đó là ${u}, 1${u}, 2${u}, …, 9${u}: có 10 số.`)}
  const a=r.int(10,85),b=a+r.int(3,12);return thTLN(`Trong bảng các số từ 1 đến 100, có bao nhiêu số lớn hơn ${a} và bé hơn ${b}?`,b-a-1,`Đó là các số từ ${a+1} đến ${b-1}: có ${b-a-1} số.`)});
T1('nlc','th1-23-lien','TH',23,r=>{const n=r.int(11,98),s=r.chance(.5),v=s?n+1:n-1;return thNum(r,{stem:`Khi đếm từ 1 đến 100, số đứng ngay ${s?'sau':'trước'} số ${n} là`,correct:v,cands:[s?n-1:n+1,n+10,n-10,v+10],sol:`Số đứng ngay ${s?'sau':'trước'} ${n} là ${v}.`,chk:()=>true})});
T1('ds','th1-23-ds','TH',23,r=>{const X=r.shuffle(Array.from({length:79},(_,i)=>i+11)).slice(0,4);
  return thDS(r,`${TH1_BANG} Mỗi câu sau đúng hay sai?`,X.map((n,i)=>i%2||n%10===0?{t:`Số ${n+10} nằm ngay dưới số ${n}.`,f:`Số ${n+1} nằm ngay dưới số ${n}.`,why:`Ngay dưới ${n} là ${n+10}.`}:{t:`Số ${n+1} nằm ngay bên phải số ${n}.`,f:`Số ${n+10} nằm ngay bên phải số ${n}.`,why:`Ngay bên phải ${n} là ${n+1}.`}))});
T1('tl','th1-23-tl','TH',23,r=>{const a=r.int(20,90),s=r.int(1,9)+10*r.int(0,3),A=[0,1,2,3,4,5].map(i=>s+10*i),h=r.shuffle([1,2,3,4]).slice(0,2);
  return thTL('Bảng các số',[`Viết các số từ ${a} đến ${a+6}.`,`Viết các số còn thiếu: ${A.map((v,i)=>h.includes(i)?'□':v).join(', ')}.`],[`${Array.from({length:7},(_,i)=>a+i).join(', ')}.`,`${A.join(', ')}.`])});

/* ===================== Bài 25: Dài hơn, ngắn hơn ===================== */
T1('nlc','th1-25-dai','NB',25,r=>{const L=r.shuffle([r.int(3,4),r.int(5,7),r.int(8,10)]),big=r.chance(.5),j=L.indexOf(big?Math.max(...L):Math.min(...L)),N=['Băng giấy 1','Băng giấy 2','Băng giấy 3'];
  return mkTxt(r,{stem:`Băng giấy nào ${big?'dài':'ngắn'} nhất?<br>${thBang(L)}`,correct:N[j],wrongs:[...N.filter((_,i)=>i!==j),'Ba băng giấy dài bằng nhau'],sol:`Các băng giấy dài ${L.join(', ')} ô. ${N[j]} ${big?'dài':'ngắn'} nhất.`,chk:()=>true})});
T1('ds','th1-25-ds','TH',25,r=>{let L;do{L=[r.int(3,10),r.int(3,10),r.int(3,10)]}while(new Set(L).size<3);const it=(i,j)=>({t:`Băng giấy ${i+1} ${L[i]>L[j]?'dài':'ngắn'} hơn băng giấy ${j+1}.`,f:`Băng giấy ${i+1} ${L[i]>L[j]?'ngắn':'dài'} hơn băng giấy ${j+1}.`,why:`Băng ${i+1} dài ${L[i]} ô, băng ${j+1} dài ${L[j]} ô.`});
  return thDS(r,`Quan sát hình:<br>${thBang(L)}<br>Mỗi câu sau đúng hay sai?`,[it(0,1),it(1,2),it(0,2),it(2,1)])});
T1('tln','th1-25-o','TH',25,r=>{const L=[r.int(3,10),r.int(3,10)],k=r.int(0,1);return thTLN(`Băng giấy ${k+1} dài bằng mấy ô vuông?<br>${thBang(L)}`,L[k],`Đếm số ô: băng giấy ${k+1} dài ${L[k]} ô vuông.`)});
T1('nlc','th1-25-cao','TH',25,r=>{const [A,B,C]=thTen(r,3),t=r.chance(.5),q=r.chance(.5);return mkTxt(r,{stem:`${A} ${t?'cao':'thấp'} hơn ${B}, ${B} ${t?'cao':'thấp'} hơn ${C}. Bạn nào ${q?'cao':'thấp'} nhất?`,correct:(t===q)?A:C,wrongs:[(t===q)?C:A,B,'Ba bạn cao bằng nhau'],sol:t?`Từ cao đến thấp: ${A}, ${B}, ${C}.`:`Từ thấp đến cao: ${A}, ${B}, ${C}.`,chk:()=>true})});
T1('tln','th1-25-hon','VD',25,r=>{let a,b;do{a=r.int(3,10);b=r.int(2,9)}while(a<=b);return thTLN(`Băng giấy 1 dài hơn băng giấy 2 mấy ô vuông?<br>${thBang([a,b])}`,a-b,`Băng 1 dài ${a} ô, băng 2 dài ${b} ô: ${a} − ${b} = ${a-b} ô.`)});
T1('nlc','th1-25-vat','NB',25,r=>{const P=r.pick([['cái thước kẻ','cục tẩy'],['cái bàn học','cái bút chì'],['cầu thang','bậc thềm'],['sợi dây nhảy','sợi chỉ buộc tóc']]),t=r.chance(.5);
  return mkTxt(r,{stem:`Câu nào đúng?`,correct:t?`${thCap(P[0])} dài hơn ${P[1]}`:`${thCap(P[1])} ngắn hơn ${P[0]}`,wrongs:[t?`${thCap(P[0])} ngắn hơn ${P[1]}`:`${thCap(P[1])} dài hơn ${P[0]}`,`${thCap(P[0])} dài bằng ${P[1]}`,t?`${thCap(P[1])} dài hơn ${P[0]}`:`${thCap(P[0])} ngắn hơn ${P[1]}`],sol:`${thCap(P[0])} dài hơn ${P[1]}.`,chk:()=>true})});

/* ===================== Bài 26: Đơn vị đo độ dài ===================== */
T1('nlc','th1-26-thuoc','NB',26,r=>{const n=r.int(3,10);return thNum(r,{stem:`Đoạn thẳng dưới đây dài bao nhiêu xăng-ti-mét?<br>${thRuler(0,n)}`,correct:n,cands:[n+1,n-1,n+2],f:v=>`${v} cm`,sol:`Đầu đoạn thẳng ở vạch 0, cuối ở vạch ${n}: dài ${n} cm.`,chk:()=>true})});
T1('tln','th1-26-thuoct','TH',26,r=>{const a=r.int(1,3),b=a+r.int(3,7);return thTLN(`Đoạn thẳng dưới đây dài bao nhiêu xăng-ti-mét?<br>${thRuler(a,b)}`,b-a,`Đầu đoạn thẳng ở vạch ${a}, cuối ở vạch ${b}: ${b} − ${a} = ${b-a} (cm).`,'cm')});
T1('nlc','th1-26-doc','NB',26,r=>{const n=r.int(5,20);return mkTxt(r,{stem:`${n} cm đọc là`,correct:`${thCap(thDoc(n))} xăng-ti-mét`,wrongs:r.shuffle([`${thCap(thDoc(n+1))} xăng-ti-mét`,`${thCap(thDoc(n-1))} xăng-ti-mét`,n<=10?`${thCap(thDoc(n+2))} xăng-ti-mét`:`${thCap(thDoc(n%10||1))} xăng-ti-mét`]),sol:`cm là xăng-ti-mét; ${n} cm đọc là “${thDoc(n)} xăng-ti-mét”.`,chk:()=>true})});
T1('tln','th1-26-cong','NB',26,r=>{const a=r.int(1,8),b=r.int(1,10-a);return thTLN(`Tính: ${a} cm + ${b} cm = ?`,a+b,`${a} + ${b} = ${a+b}, viết ${a+b} cm.`,'cm')});
T1('tln','th1-26-tru','TH',26,r=>{const a=r.int(3,10),b=r.int(1,a-1);return thTLN(`Tính: ${a} cm − ${b} cm = ?`,a-b,`${a} − ${b} = ${a-b}, viết ${a-b} cm.`,'cm')});
T1('nlc','th1-26-gang','TH',26,r=>{const [d,c]=r.pick([['gang tay','bàn học'],['bước chân','lớp học'],['sải tay','bảng lớp']]),[X,Y]=thTen(r),a=r.int(4,8),b=a+r.int(1,2);
  return mkTxt(r,{stem:`${X} đo chiều dài ${c} được ${a} ${d}, ${Y} đo cùng ${c} đó được ${b} ${d}. Vì sao hai kết quả khác nhau?`,correct:`Vì ${d} của hai bạn dài khác nhau`,wrongs:[`Vì ${c} bị ngắn đi`,`Vì ${X} đếm sai`,'Vì 1 cm của hai bạn dài khác nhau'],sol:`${thCap(d)} của mỗi người dài khác nhau nên số đo khác nhau; dùng thước có vạch xăng-ti-mét thì kết quả như nhau.`,chk:()=>true})});
T1('ds','th1-26-ds','TH',26,r=>{const a=r.int(1,6),b=r.int(1,10-a),c=r.int(5,10),d=r.int(1,c-1),n=r.int(3,9);
  return thDS(r,'Mỗi câu sau đúng hay sai?',[{t:`${a} cm + ${b} cm = ${a+b} cm`,f:`${a} cm + ${b} cm = ${a+b+1} cm`,why:`${a} + ${b} = ${a+b}.`},{t:`${c} cm − ${d} cm = ${c-d} cm`,f:`${c} cm − ${d} cm = ${c-d+1} cm`,why:`${c} − ${d} = ${c-d}.`},
    {t:`Đoạn thẳng từ vạch 0 đến vạch ${n} của thước dài ${n} cm.`,f:`Đoạn thẳng từ vạch 0 đến vạch ${n} của thước dài ${n+1} cm.`,why:`Từ vạch 0 đến vạch ${n} là ${n} cm.`},{t:'Xăng-ti-mét viết tắt là cm.',f:'Xăng-ti-mét viết tắt là m.',why:'Xăng-ti-mét viết tắt là cm.'}])});
T1('tln','th1-26-day','TH',26,r=>{const a=r.int(5,10),b=r.int(1,a-1),t=r.chance(.5);return t?thTLN(`Sợi dây dài ${a} cm. Bạn Lan cắt đi ${b} cm. Sợi dây còn lại dài bao nhiêu xăng-ti-mét?`,a-b,`${a} − ${b} = ${a-b} (cm).`,'cm')
  :(()=>{const x=r.int(1,8),y=r.int(1,10-x);return thTLN(`Băng giấy đỏ dài ${x} cm, băng giấy xanh dài ${y} cm. Đặt nối tiếp hai băng giấy thành một băng dài. Băng giấy đó dài bao nhiêu xăng-ti-mét?`,x+y,`${x} + ${y} = ${x+y} (cm).`,'cm')})()});
T1('tl','th1-26-tl','VD',26,r=>{const a=r.int(1,6),b=r.int(1,10-a),c=r.int(5,10),d=r.int(1,c-1),e=r.int(6,10),f=r.int(1,e-2);
  return thTL('Đo độ dài',[`Tính: ${a} cm + ${b} cm;   ${c} cm − ${d} cm.`,`Cây bút chì dài ${e} cm. Bút chì bị gọt ngắn đi ${f} cm. Cây bút chì còn lại dài bao nhiêu xăng-ti-mét? Viết phép tính thích hợp.`],
    [`${a} cm + ${b} cm = ${a+b} cm; ${c} cm − ${d} cm = ${c-d} cm.`,[`Phép tính: ${e} − ${f} = ${e-f}.`,`Đáp số: ${e-f} cm.`]])});

/* ===================== Bài 27: Thực hành ước lượng và đo độ dài ===================== */
const TH1_UOC=[['cái bút chì mới',15,[1,50,90]],['cục tẩy',4,[40,70,90]],['quyển vở',24,[2,80,99]],['bàn chải đánh răng',18,[1,60,90]],['cái thìa ăn cơm',15,[1,60,95]],['chiếc lá bàng',20,[2,70,99]],['ngón tay cái',5,[50,80,30]]];
T1('nlc','th1-27-uoc','TH',27,r=>{const [v,c,w]=r.pick(TH1_UOC);return mkTxt(r,{stem:`${thCap(v)} dài khoảng`,correct:`${c} cm`,wrongs:w.map(x=>`${x} cm`),sol:`${thCap(v)} dài khoảng ${c} cm; các số đo kia quá ngắn hoặc quá dài.`,chk:()=>true})});
T1('nlc','th1-27-don','TH',27,r=>{const t=r.chance(.5);return t?mkTxt(r,{stem:'Để đo chiều dài lớp học, cách nào thuận tiện nhất?',correct:'Đếm số bước chân',wrongs:['Đếm số đốt ngón tay','Đếm số cục tẩy','Đếm số que tính'],sol:'Lớp học dài nên đo bằng bước chân thuận tiện hơn.',chk:()=>true})
  :mkTxt(r,{stem:'Để biết cái bút chì dài bao nhiêu xăng-ti-mét, em dùng',correct:'Thước kẻ có vạch chia xăng-ti-mét',wrongs:['Bước chân','Sải tay','Đồng hồ'],sol:'Dùng thước có vạch xăng-ti-mét để đo.',chk:()=>true})});
T1('nlc','th1-27-so','TH',27,r=>{const V=r.shuffle([['cái bút chì',r.int(12,18)],['cái thước kẻ',r.int(20,30)],['cục tẩy',r.int(3,6)],['cái kéo',r.int(9,11)]]).slice(0,3),big=r.chance(.5),m=V.reduce((a,b)=>(big?b[1]>a[1]:b[1]<a[1])?b:a);
  return mkTxt(r,{stem:`${thCap(V.map(([v,c])=>`${v} dài ${c} cm`).join(', '))}. Đồ vật nào ${big?'dài':'ngắn'} nhất?`,correct:thCap(m[0]),wrongs:[...V.filter(x=>x!==m).map(x=>thCap(x[0])),'Ba đồ vật dài bằng nhau'],sol:`So sánh ${V.map(x=>x[1]).join(', ')}: ${m[0]} ${big?'dài':'ngắn'} nhất.`,chk:()=>true})});

/* ===================== Bài 29 – 32: Cộng, trừ không nhớ trong phạm vi 100 ===================== */
const th1Kn=(a,op,b)=>!thNho(a,op,b);
thAri(1,'th1-29',29,r=>{const a=10*r.int(1,9)+r.int(0,8);return[a,'+',r.int(1,9-a%10)]},{max:99,ok:th1Kn,dat:true});
thAri(1,'th1-30',30,r=>{const a=10*r.int(1,8)+r.int(0,9),b=10*r.int(1,9-Math.floor(a/10))+r.int(0,9-a%10);return[a,'+',b]},{max:99,ok:(a,op,b)=>th1Kn(a,op,b)&&b>=10,dat:true});
thAri(1,'th1-31',31,r=>{const a=r.int(11,99);return[a,'−',r.int(1,Math.max(1,a%10))]},{max:99,ok:(a,op,b)=>th1Kn(a,op,b)&&b<10,dat:true});
thAri(1,'th1-32',32,r=>{const a=r.int(20,99),b=10*r.int(1,Math.floor(a/10))+r.int(0,a%10);return[a,'−',b]},{max:99,ok:(a,op,b)=>th1Kn(a,op,b)&&b>=10,dat:true});

/* ===================== Bài 34: Xem giờ đúng trên đồng hồ ===================== */
const th1G=h=>`${h} giờ`,th1Gw=h=>[h%12+1,(h+10)%12+1,(h+5)%12+1,12-h||12,(h+2)%12+1].filter(x=>x!==h);
T1('nlc','th1-34-dh','NB',34,r=>{const h=r.int(1,12);return mkTxt(r,{stem:`Đồng hồ chỉ mấy giờ?<br>${thClock(h,0)}`,correct:th1G(h),wrongs:th1Gw(h).map(th1G),sol:`Kim ngắn chỉ số ${h}, kim dài chỉ số 12: ${h} giờ.`,chk:()=>true})});
T1('tln','th1-34-dht','NB',34,r=>{const h=r.int(1,12);return thTLN(`Đồng hồ dưới đây chỉ mấy giờ?<br>${thClock(h,0)}`,h,`Kim ngắn chỉ số ${h}, kim dài chỉ số 12: ${h} giờ.`,'giờ')});
T1('nlc','th1-34-kim','NB',34,r=>{const h=r.int(1,12);return mkTxt(r,{stem:`Kim ngắn chỉ vào số ${h}, kim dài chỉ vào số 12. Đồng hồ chỉ`,correct:th1G(h),wrongs:[th1G(12),...th1Gw(h).map(th1G)].filter(x=>x!==th1G(h)),sol:`Kim dài chỉ số 12, kim ngắn chỉ giờ: ${h} giờ.`,chk:()=>true})});
T1('tln','th1-34-kimd','NB',34,r=>{const h=r.int(1,11),d=r.chance(.5);return thTLN(`Lúc ${h} giờ đúng, kim ${d?'dài':'ngắn'} của đồng hồ chỉ vào số mấy?`,d?12:h,d?'Giờ đúng thì kim dài chỉ số 12.':`Kim ngắn chỉ số ${h}.`)});
T1('nlc','th1-34-chon','TH',34,r=>{const h=r.int(1,12),W=th1Gw(h).slice(0,3);return mkTxt(r,{stem:`Đồng hồ nào chỉ ${h} giờ?`,correct:thClock(h,0),wrongs:W.map(x=>thClock(x,0)),sol:`Đồng hồ có kim ngắn chỉ số ${h}, kim dài chỉ số 12.`,chk:()=>true})});
T1('tln','th1-34-sau','TH',34,r=>{const h=r.int(1,9),k=r.int(1,3);return thTLN(`Bây giờ là ${h} giờ. Hỏi ${k} giờ nữa là mấy giờ?`,h+k,`${h} + ${k} = ${h+k}: ${h+k} giờ.`,'giờ')});
T1('ds','th1-34-ds','TH',34,r=>{const H=r.shuffle([1,2,3,4,5,6,7,8,9,10,11]).slice(0,4);return thDS(r,'Mỗi câu sau đúng hay sai?',H.map((h,i)=>i%2?{t:`Lúc ${h} giờ, kim ngắn chỉ số ${h}.`,f:`Lúc ${h} giờ, kim ngắn chỉ số 12.`,why:`Lúc ${h} giờ, kim ngắn chỉ số ${h}, kim dài chỉ số 12.`}:{t:`Lúc ${h} giờ, kim dài chỉ số 12.`,f:`Lúc ${h} giờ, kim dài chỉ số ${h}.`,why:`Giờ đúng thì kim dài chỉ số 12.`}))});
T1('tl','th1-34-tl','TH',34,r=>{const a=r.int(1,12),b=r.int(1,12);return thTL('Xem giờ',[`Đồng hồ dưới đây chỉ mấy giờ?<br>${thClock(a,0)}`,`Lúc ${b} giờ, kim ngắn và kim dài của đồng hồ chỉ vào số nào?`],[`${a} giờ.`,`Kim ngắn chỉ số ${b}, kim dài chỉ số 12.`])});

/* ===================== Bài 35: Các ngày trong tuần ===================== */
const th1Wd=(r,i)=>[1,2,3,-1,-2].map(d=>thThu(i+d));
T1('nlc','th1-35-mai','NB',35,r=>{const i=r.int(0,6),k=r.chance(.5)?1:-1;return mkTxt(r,{stem:`Hôm nay là ${thLow(thThu(i))}. ${k>0?'Ngày mai':'Hôm qua'} là`,correct:thThu(i+k),wrongs:[thThu(i-k),thThu(i+2*k),thThu(i)],sol:`Thứ tự các ngày: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật. ${k>0?'Ngày mai':'Hôm qua'} là ${thThu(i+k)}.`,chk:()=>true})});
T1('tln','th1-35-tuan','NB',35,r=>{const C=r.pick([['Một tuần lễ có mấy ngày?',7,'Một tuần có 7 ngày.'],['Em đi học từ thứ Hai đến thứ Sáu. Một tuần em đi học mấy ngày?',5,'Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu: 5 ngày.'],['Em được nghỉ học vào thứ Bảy và Chủ nhật. Một tuần em được nghỉ mấy ngày?',2,'Thứ Bảy và Chủ nhật: 2 ngày.']]);return thTLN(C[0],C[1],C[2],'ngày')});
T1('nlc','th1-35-n','VD',35,r=>{const i=r.int(0,6),k=r.int(2,5);return mkTxt(r,{stem:`Hôm nay là ${thLow(thThu(i))}. ${k} ngày nữa là`,correct:thThu(i+k),wrongs:[thThu(i+k-1),thThu(i+k+1),thThu(i-k)].filter(x=>x!==thThu(i+k)).concat([thThu(i)]),sol:`Đếm thêm ${k} ngày từ ${thThu(i)}: ${Array.from({length:k},(_,j)=>thThu(i+j+1)).join(', ')}.`,chk:()=>true})});
T1('ds','th1-35-ds','TH',35,r=>{const I=r.shuffle([1,2,3,4,5,6,0]).slice(0,4);return thDS(r,'Mỗi câu sau đúng hay sai?',I.map((i,j)=>j%2?{t:`Ngày ngay sau ${thLow(thThu(i))} là ${thLow(thThu(i+1))}.`,f:`Ngày ngay sau ${thLow(thThu(i))} là ${thLow(thThu(i+2))}.`,why:`Sau ${thThu(i)} là ${thThu(i+1)}.`}:{t:`Ngày ngay trước ${thLow(thThu(i))} là ${thLow(thThu(i-1))}.`,f:`Ngày ngay trước ${thLow(thThu(i))} là ${thLow(thThu(i+1))}.`,why:`Trước ${thThu(i)} là ${thThu(i-1)}.`}))});
T1('tln','th1-35-con','TH',35,r=>{const i=r.int(1,5);return thTLN(`Hôm nay là ${thLow(thThu(i))}. Hỏi còn mấy ngày nữa thì đến Chủ nhật?`,7-i,`Đếm: ${Array.from({length:7-i},(_,j)=>thThu(i+j+1)).join(', ')}: ${7-i} ngày.`,'ngày')});
T1('tl','th1-35-tl','TH',35,r=>{const i=r.int(0,6),a=r.int(1,4),b=r.int(a+1,6);return thTL('Các ngày trong tuần',[`Hôm nay là ${thLow(thThu(i))}. Ngày mai là thứ mấy? Hôm qua là thứ mấy?`,`Từ ${thLow(thThu(a))} đến ${thLow(thThu(b))} trong cùng một tuần có mấy ngày (kể cả hai ngày đó)?`],
  [`Ngày mai là ${thThu(i+1)}, hôm qua là ${thThu(i-1)}.`,`${Array.from({length:b-a+1},(_,j)=>thThu(a+j)).join(', ')}: ${b-a+1} ngày.`])});

/* ===================== Bài 36: Thực hành xem lịch và giờ ===================== */
T1('tln','th1-36-lich','TH',36,r=>{const i=r.int(1,4),d=r.int(2,24),k=r.int(1,6-i);return thTLN(`Hôm nay là ${thLow(thThu(i))}, ngày ${d}. Hỏi ${thLow(thThu(i+k))} tuần này là ngày bao nhiêu?`,d+k,`${thThu(i+k)} sau hôm nay ${k} ngày: ${d} + ${k} = ${d+k}.`)});
T1('nlc','th1-36-thu','VD',36,r=>{const i=r.int(0,6),d=r.int(1,20);return mkTxt(r,{stem:`Ngày ${d} là ${thLow(thThu(i))}. Ngày ${d+7} cùng tháng đó là`,correct:thThu(i),wrongs:[thThu(i+1),thThu(i-1),thThu(i+3)],sol:`Một tuần có 7 ngày nên ngày ${d+7} cũng là ${thLow(thThu(i))}.`,chk:()=>true})});
T1('nlc','th1-36-gio','TH',36,r=>{const h=r.int(2,5),X=r.pick(TH_TEN);return mkTxt(r,{stem:`Buổi chiều, ${X} đi học về lúc đồng hồ chỉ như hình dưới đây. ${X} về nhà lúc<br>${thClock(h,0)}`,correct:`${h} giờ chiều`,wrongs:[`${h} giờ sáng`,`${h+1} giờ chiều`,`12 giờ trưa`],sol:`Kim ngắn chỉ ${h}, kim dài chỉ 12; buổi chiều nên là ${h} giờ chiều.`,chk:()=>true})});
T1('tln','th1-36-tuan','TH',36,r=>{const d=r.int(1,20),t=r.chance(.5);return t?thTLN(`Hôm nay là ngày ${d}. Hỏi đúng một tuần nữa là ngày bao nhiêu?`,d+7,`Một tuần có 7 ngày: ${d} + 7 = ${d+7}.`):thTLN(`Hôm nay là ngày ${d+7}. Hỏi đúng một tuần trước là ngày bao nhiêu?`,d,`${d+7} − 7 = ${d}.`)});

/* ===================== Bổ sung: mỗi bài ít nhất 10 dạng (phiếu 10 câu không lặp dạng) ===================== */
/* Bài 1, 2: chọn nhóm có đúng số đồ vật */
for(const [l,lo,hi] of [[1,1,5],[2,6,10]])T1('nlc',`th1-${l}-nhom`,'NB',l,r=>{const k=r.pick(TH_VK),n=r.int(lo,hi),W=r.shuffle([n-4,n-3,n-2,n-1,n+1,n+2,n+3,n+4].filter(v=>v>=1&&v<=hi).sort((x,y)=>Math.abs(x-n)-Math.abs(y-n)).slice(0,3));
  return mkTxt(r,{stem:`Nhóm nào có ${n} ${TH_VAT[k]}?`,correct:thRow(k,n),wrongs:W.map(v=>thRow(k,v)),sol:`Đếm số ${TH_VAT[k]} ở từng nhóm; nhóm có ${n} ${TH_VAT[k]} là nhóm cần chọn.`,chk:()=>true})});
/* Bài 3 */
T1('nlc','th1-3-chon','NB',3,r=>{const [k1,k2]=r.shuffle(TH_VK).slice(0,2),n=r.int(3,7),P=(a,b)=>thRows([['Hàng trên',k1,a],['Hàng dưới',k2,b]]);
  return mkTxt(r,{stem:`Hình nào có số ${TH_VAT[k1]} bằng số ${TH_VAT[k2]}?`,correct:P(n,n),wrongs:[P(n,n+1),P(n+1,n),P(n,n-1)],sol:`Nối mỗi ${TH_VAT[k1]} với một ${TH_VAT[k2]}: hình có hai hàng nối vừa hết là hình có số đồ vật bằng nhau.`,chk:()=>true})});
T1('nlc','th1-3-ss2','NB',3,r=>{const [k1,k2]=r.shuffle(TH_VK).slice(0,2),a=r.int(2,8);let b;do{b=r.int(2,8)}while(b===a&&r.chance(.7));
  const c=a>b?'Nhiều hơn':a<b?'Ít hơn':'Bằng nhau';
  return mkTxt(r,{stem:`Quan sát hình:<br>${thRows([['Hàng trên',k1,a],['Hàng dưới',k2,b]])}<br>Số ${TH_VAT[k1]} so với số ${TH_VAT[k2]} thì`,correct:c,wrongs:['Nhiều hơn','Ít hơn','Bằng nhau','Không so sánh được'].filter(x=>x!==c),
    sol:`Nối mỗi ${TH_VAT[k1]} với một ${TH_VAT[k2]}. ${a>b?`Còn thừa ${TH_VAT[k1]} nên số ${TH_VAT[k1]} nhiều hơn.`:a<b?`Còn thừa ${TH_VAT[k2]} nên số ${TH_VAT[k1]} ít hơn.`:'Nối vừa hết nên số đồ vật bằng nhau.'}`,chk:()=>true})});
T1('tln','th1-3-cap','TH',3,r=>{const [x,y,t]=r.pick([['cái cốc','cái thìa','Mỗi cái cốc đặt một cái thìa'],['con thỏ','củ cà rốt','Mỗi con thỏ ăn một củ cà rốt'],['bạn','cái ghế','Mỗi bạn ngồi một cái ghế']]),a=r.int(4,8),b=r.int(2,a-1),cup=x==='cái cốc';
  return thTLN(`Có ${a} ${x} và ${b} ${y}. ${t}. Hỏi có mấy ${x} không có ${y}?`,a-b,`Nối mỗi ${x} với một ${y}: ${b} ${x} được nối, còn ${a-b} ${x} không có ${y}.`,cup?'cái':x.split(' ')[0])});
/* Bài 5 */
T1('tln','th1-5-mau','TH',5,r=>{const n=r.int(4,10),a=r.int(1,n-1),k=r.pick(['bong','hoa','sao']);
  return thTLN(`Có ${n} ${TH_VAT[k]}, trong đó có ${a} ${TH_VAT[k]} màu xanh, còn lại màu đỏ. Có mấy ${TH_VAT[k]} màu đỏ?<br>${thRow(k,n)}`,n-a,`${n} gồm ${a} và ${n-a}. Có ${n-a} ${TH_VAT[k]} màu đỏ.`,TH_VAT[k].split(' ')[0])});
T1('nlc','th1-5-sai','TH',5,r=>{const n=r.int(5,10),A=r.shuffle(Array.from({length:n-1},(_,i)=>i+1)).slice(0,3),x=r.int(1,n-2);
  const C=A.map(a=>`${a} và ${n-a}`),w=`${x} và ${n-x+1}`;if(C.includes(w))return T.nlc['th1-5-sai'].gen(r);
  return mkTxt(r,{stem:`Cách nào dưới đây <b>không</b> đúng? ${n} gồm`,correct:w,wrongs:C,sol:`${x} và ${n-x+1} là ${n+1}, không phải ${n}. Các cách còn lại đều đúng.`,chk:()=>true})});
/* Bài 7 */
T1('nlc','th1-7-chon','NB',7,r=>{const k=r.pick(TH1_HK);return mkTxt(r,{stem:`Hình nào dưới đây là ${TH_HTEN[k]}?`,correct:thHinh([k]),wrongs:r.shuffle(TH1_HK.filter(x=>x!==k)).map(x=>thHinh([x])),sol:`${thCap(TH_HTEN[k])} là hình cần chọn.`,chk:()=>true})});
T1('nlc','th1-7-vat2','NB',7,r=>{const k=r.pick(TH1_HK),v=r.pick(TH1_VAT[k]);return mkTxt(r,{stem:`${thCap(v)} có dạng hình gì?`,correct:thCap(TH_HTEN[k]),wrongs:r.shuffle(TH1_HK.filter(x=>x!==k)).map(x=>thCap(TH_HTEN[x])),sol:`${thCap(v)} có dạng ${TH_HTEN[k]}.`,chk:()=>true})});
T1('tln','th1-7-khac','TH',7,r=>{const a=th1Mix(r,r.int(6,9)),k=r.pick([...new Set(a)]),c=a.filter(x=>x!==k).length;
  return thTLN(`Có bao nhiêu hình <b>không phải</b> là ${TH_HTEN[k]}?<br>${thHinh(a)}`,c,`Có ${a.length} hình, trong đó ${a.length-c} ${TH_HTEN[k]}. Đếm các hình còn lại: ${c} hình.`,'hình')});
/* Bài 14 */
T1('nlc','th1-14-ten','NB',14,r=>{const lp=r.chance(.5),v=r.pick(lp?TH1_LP.slice(0,2):TH1_HCN),c=lp?'Khối lập phương':'Khối hộp chữ nhật';
  return mkTxt(r,{stem:`${thCap(v)} có dạng khối gì?`,correct:c,wrongs:[lp?'Khối hộp chữ nhật':'Khối lập phương','Hình vuông','Hình tròn'],sol:`${thCap(v)} có dạng ${c.toLowerCase()}.`,chk:()=>true})});
T1('nlc','th1-14-chon','NB',14,r=>{const lp=r.chance(.5),A=thBox(3,3,3),B=thBox(5,2,3);
  return mkTxt(r,{stem:`Hình nào dưới đây là ${lp?'khối lập phương':'khối hộp chữ nhật'}?`,correct:lp?A:B,wrongs:[lp?B:A,thHinh(['v']),thHinh(['t'])],sol:lp?'Khối lập phương có các mặt đều là hình vuông.':'Khối hộp chữ nhật có các mặt là hình chữ nhật.',chk:()=>true})});
T1('tln','th1-14-cot','TH',14,r=>{let hs;do{hs=Array.from({length:r.int(3,4)},()=>r.int(1,4))}while(hs.filter(h=>h===Math.max(...hs)).length>1);const m=Math.max(...hs);
  return thTLN(`Cột cao nhất có bao nhiêu khối lập phương?<br>${thCubes(hs)}`,m,`Các cột có ${hs.join(', ')} khối. Cột cao nhất có ${m} khối.`,'khối')});
/* Bài 15 */
T1('nlc','th1-15-truoc','TH',15,r=>{const [A,B,C]=thTen(r,3),dau=r.chance(.5);
  return mkTxt(r,{stem:`Ba bạn xếp một hàng dọc. ${A} đứng trước ${B}, ${C} đứng sau ${B}. Bạn nào đứng ${dau?'đầu':'cuối'} hàng?`,correct:dau?A:C,wrongs:[B,dau?C:A,'Không biết được'],sol:`Thứ tự từ đầu hàng: ${A}, ${B}, ${C}. Bạn đứng ${dau?'đầu':'cuối'} hàng là ${dau?A:C}.`,chk:()=>true})});
T1('tln','th1-15-cuoi','TH',15,r=>{const n=r.int(4,9),X=r.pick(TH_TEN),dau=r.chance(.5);
  return thTLN(`Một hàng dọc có ${n} bạn. ${X} đứng ${dau?'đầu':'cuối'} hàng. Hỏi có mấy bạn đứng ${dau?'sau':'trước'} ${X}?`,n-1,`Trừ ${X} ra, các bạn còn lại đều đứng ${dau?'sau':'trước'} ${X}: ${n} − 1 = ${n-1} (bạn).`,'bạn')});
/* Bài 21 */
T1('nlc','th1-21-tach','NB',21,r=>{const c=r.int(1,9),d=r.int(1,9),n=10*c+d;if(c===d)return T.nlc['th1-21-tach'].gen(r);
  return mkTxt(r,{stem:`Số ${n} gồm`,correct:`${c} chục và ${d} đơn vị`,wrongs:[`${d} chục và ${c} đơn vị`,`${n} chục`,`${c} chục và ${d>1?d-1:d+1} đơn vị`],sol:`${n} gồm ${c} chục và ${d} đơn vị.`,chk:()=>true})});
/* Bài 23 */
T1('tln','th1-23-hang','TH',23,r=>{const k=r.int(2,9),dau=r.chance(.5);return thTLN(`${TH1_BANG} Hàng thứ ${k} ${dau?'bắt đầu':'kết thúc'} bằng số nào?`,dau?10*(k-1)+1:10*k,dau?`Mỗi hàng có 10 số; hàng thứ ${k} bắt đầu bằng ${10*(k-1)+1}.`:`Mỗi hàng có 10 số; hàng thứ ${k} kết thúc bằng ${10*k}.`)});
T1('nlc','th1-23-cot','TH',23,r=>{const u=r.int(1,8),t=r.int(1,8),n=10*t+u,L=a=>a.join(', '),C=r.shuffle([...Array(10)].map((_,i)=>10*i+u).filter(v=>v!==n)).slice(0,3).sort((x,y)=>x-y);
  return mkTxt(r,{stem:`${TH1_BANG} Các số nằm cùng cột với số ${n} là`,correct:L(C),wrongs:[L([n+1,n+2,n+3]),L([n-1,n+1,n+2]),L(C.map(v=>v+1))],sol:`Các số cùng cột có cùng chữ số hàng đơn vị ${u}.`,chk:()=>true})});
T1('tln','th1-23-giua','NB',23,r=>{const n=r.int(12,98);return thTLN(`Số ở giữa ${n-1} và ${n+1} là số nào?`,n,`Đếm: ${n-1}, ${n}, ${n+1}. Số ở giữa là ${n}.`)});
/* Bài 25 */
function th1Cot(H){const u=11;let s='';H.forEach((h,i)=>{const x=10+i*44;s+=`<rect x="${x}" y="${6+(10-h)*u}" width="26" height="${h*u}" fill="#e3e3e3" stroke="#222" stroke-width="1.2"/><text x="${x+13}" y="${126}" font-size="12" text-anchor="middle">${i+1}</text>`});
  return thSvg(H.length*44+10,132,`<line x1="2" y1="${6+10*u}" x2="${H.length*44+8}" y2="${6+10*u}" stroke="#222" stroke-width="1.4"/>`+s,'Các cột')}
T1('nlc','th1-25-cot','NB',25,r=>{const H=r.shuffle([r.int(2,4),r.int(5,7),r.int(8,10)]),big=r.chance(.5),j=H.indexOf(big?Math.max(...H):Math.min(...H)),N=['Cột 1','Cột 2','Cột 3'];
  return mkTxt(r,{stem:`Cột nào ${big?'cao':'thấp'} nhất?<br>${th1Cot(H)}`,correct:N[j],wrongs:[...N.filter((_,i)=>i!==j),'Ba cột cao bằng nhau'],sol:`Các cột cùng đứng trên một đường. ${N[j]} ${big?'cao':'thấp'} nhất.`,chk:()=>true})});
T1('tln','th1-25-but','TH',25,r=>{const [A,B]=r.pick([['bút chì','cục tẩy'],['thước kẻ','bút chì'],['quyển sách','cái kẹp giấy']]),a=r.int(5,10),b=r.int(1,a-2);
  return thTLN(`Đo bằng ô vuông: ${A} dài ${a} ô, ${B} dài ${b} ô. Hỏi ${A} dài hơn ${B} mấy ô?`,a-b,`${a} − ${b} = ${a-b}. ${thCap(A)} dài hơn ${B} ${a-b} ô.`,'ô')});
T1('nlc','th1-25-ke','TH',25,r=>{const [X,Y]=r.shuffle(['bút xanh','bút đỏ','bút vàng','bút tím']).slice(0,2);
  return mkTxt(r,{stem:`Đặt hai chiếc bút cạnh nhau, một đầu thẳng hàng. Đầu kia của ${X} thò ra ngoài ${Y}. Câu nào đúng?`,correct:`${thCap(X)} dài hơn ${Y}`,wrongs:[`${thCap(Y)} dài hơn ${X}`,'Hai chiếc bút dài bằng nhau','Không so sánh được'],sol:`Đặt cạnh nhau, một đầu thẳng hàng; chiếc thò ra là chiếc dài hơn: ${X} dài hơn ${Y}.`,chk:()=>true})});
T1('tln','th1-25-ghep','TH',25,r=>{const a=r.int(2,5),b=r.int(2,5);return thTLN(`Nối băng giấy 1 và băng giấy 2 thành một băng dài. Băng giấy mới dài mấy ô vuông?<br>${thBang([a,b])}`,a+b,`Băng 1 dài ${a} ô, băng 2 dài ${b} ô: ${a} + ${b} = ${a+b} (ô).`,'ô')});
/* Bài 26 */
T1('nlc','th1-26-dung','NB',26,r=>mkTxt(r,{stem:'Muốn đo độ dài một đồ vật bằng đơn vị xăng-ti-mét, em dùng',correct:'Thước kẻ có vạch chia xăng-ti-mét',wrongs:r.shuffle(['Cái cân','Đồng hồ','Tờ lịch','Gang tay']),sol:'Đo độ dài theo xăng-ti-mét bằng thước có vạch chia xăng-ti-mét.',chk:()=>true}));
/* Bài 34 */
T1('nlc','th1-34-som','TH',34,r=>{const [A,B]=thTen(r),[v,s]=r.pick([['đi ngủ',[8,10]],['thức dậy',[5,7]],['ăn tối',[6,8]]]),a=r.int(s[0],s[1]);let b;do{b=r.int(s[0],s[1])}while(b===a);const q=r.chance(.5),e=q?(a<b?A:B):(a>b?A:B);
  return mkTxt(r,{stem:`${A} ${v} lúc ${a} giờ, ${B} ${v} lúc ${b} giờ. Bạn nào ${v} ${q?'sớm':'muộn'} hơn?`,correct:e,wrongs:[e===A?B:A,'Hai bạn cùng giờ','Không biết được'],sol:`${Math.min(a,b)} giờ sớm hơn ${Math.max(a,b)} giờ. ${e} ${v} ${q?'sớm':'muộn'} hơn.`,chk:()=>true})});
T1('tln','th1-34-truoc','TH',34,r=>{const h=r.int(4,12),k=r.int(1,3);return thTLN(`Bây giờ là ${h} giờ. Hỏi cách đây ${k} giờ là mấy giờ?`,h-k,`${h} − ${k} = ${h-k}: ${h-k} giờ.`,'giờ')});
/* Bài 35 */
T1('nlc','th1-35-nghi','NB',35,r=>mkTxt(r,{stem:'Em đi học từ thứ Hai đến thứ Sáu. Những ngày em được nghỉ học trong tuần là',correct:'Thứ Bảy và Chủ nhật',wrongs:r.shuffle(['Thứ Hai và thứ Ba','Thứ Sáu và thứ Bảy','Chủ nhật và thứ Hai','Thứ Tư và thứ Năm']),sol:'Từ thứ Hai đến thứ Sáu đi học; còn lại thứ Bảy và Chủ nhật.',chk:()=>true}));
T1('tln','th1-35-sau','TH',35,r=>{const i=r.int(1,4),k=r.int(1,6-i);return thTLN(`Hôm nay là ${thLow(thThu(i))}. Hỏi mấy ngày nữa là ${thLow(thThu(i+k))}?`,k,`Đếm: ${Array.from({length:k},(_,j)=>thLow(thThu(i+j+1))).join(', ')}. Có ${k} ngày.`,'ngày')});
T1('nlc','th1-35-lich','TH',35,r=>{const i=r.int(1,6),d=r.int(2,27),q=r.chance(.5),k=q?1:-1,C=(t,n)=>`${thThu(t)}, ngày ${n}`;
  return mkTxt(r,{stem:`Tờ lịch hôm nay ghi: ${thThu(i)}, ngày ${d}. ${q?'Ngày mai':'Hôm qua'} là`,correct:C(i+k,d+k),wrongs:[C(i+k,d-k),C(i-k,d+k),C(i,d+k)],sol:`${q?'Ngày mai':'Hôm qua'} là ${thLow(thThu(i+k))}, ngày ${d+k}.`,chk:()=>true})});
T1('nlc','th1-35-xep','TH',35,r=>{const i=r.int(1,4),A=[0,1,2].map(j=>thThu(i+j)),L=a=>a.join(', ');
  return mkTxt(r,{stem:'Dãy nào viết đúng thứ tự các ngày trong tuần?',correct:L(A),wrongs:[L([A[1],A[0],A[2]]),L([A[0],A[2],A[1]]),L([A[2],A[1],A[0]])],sol:`Thứ tự đúng: ${L(A)}.`,chk:()=>true})});
