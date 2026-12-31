/* ================================================================
   LỚP 2 – phiếu bài tập theo SGK Toán 2 Kết nối tri thức (75 bài, 14 chủ đề), 12/2026.
   Hàm dùng chung ở core-th.js. Id: th2-<bài>-<dạng>.
   Học kì I: Bài 1 – 36 (số đến 100, cộng trừ qua 10 và có nhớ trong phạm vi 100, kg, lít, hình phẳng, giờ, lịch);
   học kì II: Bài 37 – 75 (nhân, chia bảng 2, 5; hình khối; số đến 1000; dm, m, km; tiền; cộng trừ trong phạm vi 1000; thống kê, khả năng).
   ================================================================ */
const T2=(kind,id,lv,l,gen)=>THR(kind,2,id,lv,l,gen);
const th2Pair=(r,lo,hi,op,nho)=>{for(let i=0;i<500;i++){const a=r.int(lo,hi),b=r.int(1,op==='+'?hi:a);const c=thV(a,op,b);if(c<0||c>100||b<1)continue;if(nho!==undefined&&thNho(a,op,b)!==nho||op==='−'&&a===b)continue;return[a,b]}return op==='+'?[21,13]:[57,24]};
/* phép tính đã học trước Bài 19: không nhớ trong phạm vi 100, hoặc qua 10 trong bảng cộng, bảng trừ */
const th2De=(a,op,b)=>a>0&&b>0&&(!thNho(a,op,b)||(op==='+'?a<10&&b<10:a<=18&&b<10&&a-b<10));
const th2Lay=(r,f,op)=>{for(;;){const [a,b]=f();if(th2De(a,op,b))return[a,b]}};
const th2Gt=(o,c)=>`Đáp số: ${c} ${o}.`;

/* ===================== Bài 1: Ôn tập các số đến 100 ===================== */
thDocSo(2,'th2-1',1,10,99);
thSS(2,'th2-1s',1,10,99);

/* ===================== Bài 2: Tia số. Số liền trước, số liền sau ===================== */
T2('nlc','th2-2-tia','NB',2,r=>{const st=r.pick([1,1,10]),s=st===1?r.int(10,94):r.int(0,5)*10+r.pick([0,0,5]),A=[0,1,2,3,4].map(i=>s+st*i),h=r.int(1,4);
  return thNum(r,{stem:`Số thích hợp ở ô trống trên tia số là<br>${thTia(A,[h])}`,correct:A[h],cands:[A[h]+1,A[h]-1,A[h]+10,A[h]-10,A[h]+st],sol:`Các số trên tia số cách đều ${st} đơn vị: ${A.join(', ')}.`,chk:()=>true})});
T2('tln','th2-2-tiat','TH',2,r=>{const st=r.pick([2,5,10]),s=st*r.int(0,Math.floor(60/st)),A=[0,1,2,3,4,5].map(i=>s+st*i),h=r.int(2,5);
  return thTLN(`Viết số thích hợp vào ô trống trên tia số.<br>${thTia(A,[h])}`,A[h],`Hai số liền nhau trên tia số hơn kém nhau ${st}: ${A.join(', ')}.`)});
T2('nlc','th2-2-sau','NB',2,r=>{const n=r.int(10,98),s=r.chance(.5),v=s?n+1:n-1;return thNum(r,{stem:`Số liền ${s?'sau':'trước'} của ${n} là`,correct:v,cands:[s?n-1:n+1,n+10,n-10,n],sol:`Số liền ${s?'sau':'trước'} của ${n} là ${n} ${s?'+':'−'} 1 = ${v}.`,chk:()=>true})});
T2('tln','th2-2-truoc','NB',2,r=>{const n=r.int(11,99),s=r.chance(.5),v=s?n+1:n-1;return thTLN(`Số liền ${s?'sau':'trước'} của ${n} là số nào?`,v,`${n} ${s?'+':'−'} 1 = ${v}.`)});
T2('ds','th2-2-ds','NB',2,r=>{const X=r.shuffle(Array.from({length:88},(_,i)=>i+11)).slice(0,4);
  return thDS(r,'Mỗi câu sau đúng hay sai?',X.map((n,i)=>i%2?{t:`Số liền sau của ${n} là ${n+1}.`,f:`Số liền sau của ${n} là ${n-1}.`,why:`${n} + 1 = ${n+1}.`}:{t:`Số liền trước của ${n} là ${n-1}.`,f:`Số liền trước của ${n} là ${n+1}.`,why:`${n} − 1 = ${n-1}.`}))});
T2('tln','th2-2-vd','VD',2,r=>{const C=r.pick([['Số liền sau của số lớn nhất có hai chữ số là',100,'Số lớn nhất có hai chữ số là 99; liền sau là 100.'],['Số liền trước của số bé nhất có hai chữ số là',9,'Số bé nhất có hai chữ số là 10; liền trước là 9.'],['Số liền sau của số lớn nhất có một chữ số là',10,'Số lớn nhất có một chữ số là 9; liền sau là 10.'],['Số liền trước của số tròn chục lớn nhất có hai chữ số là',89,'Số tròn chục lớn nhất có hai chữ số là 90; liền trước là 89.'],['Số liền sau của số bé nhất có hai chữ số giống nhau là',12,'Số bé nhất có hai chữ số giống nhau là 11; liền sau là 12.']]);return thTLN(C[0],C[1],C[2])});
T2('nlc','th2-2-giua','TH',2,r=>{const n=r.int(11,98);return thNum(r,{stem:`Số ở giữa ${n-1} và ${n+1} là`,correct:n,cands:[n-1,n+1,n+10,n-10,n+2],sol:`${n-1}, ${n}, ${n+1} là ba số liên tiếp: số ở giữa là ${n}.`,chk:()=>true})});
T2('tl','th2-2-tl','TH',2,r=>{const a=r.int(11,98),b=r.int(11,98),st=r.pick([1,2,10]),s=st===10?r.int(0,4)*10:r.int(10,80),A=[0,1,2,3,4,5].map(i=>s+st*i),h=r.shuffle([1,2,3,4]).slice(0,2);
  return thTL('Số liền trước, số liền sau',[`Viết số liền trước và số liền sau của mỗi số: ${a};   ${b}.`,`Viết số thích hợp vào các ô trống trên tia số:<br>${thTia(A,h)}`],[`${a}: liền trước ${a-1}, liền sau ${a+1}; ${b}: liền trước ${b-1}, liền sau ${b+1}.`,`${A.join(', ')}.`])});

/* ===================== Bài 3: Các thành phần của phép cộng, phép trừ ===================== */
T2('nlc','th2-3-ten','NB',3,r=>{const pl=r.chance(.5),[a,b]=th2Pair(r,10,80,pl?'+':'−',false),c=thV(a,pl?'+':'−',b),k=r.int(0,2);
  const nm=pl?['Số hạng','Số hạng','Tổng']:['Số bị trừ','Số trừ','Hiệu'],v=[a,b,c][k],cor=nm[k];
  return mkTxt(r,{stem:`Trong phép ${pl?'cộng':'trừ'} ${thE(a,pl?'+':'−',b)} = ${c}, số ${v} được gọi là`,correct:cor,wrongs:['Số hạng','Tổng','Số bị trừ','Số trừ','Hiệu'].filter(x=>x!==cor),sol:pl?`${a}, ${b} là số hạng; ${c} là tổng.`:`${a} là số bị trừ, ${b} là số trừ, ${c} là hiệu.`,chk:()=>true})});
T2('tln','th2-3-tong','NB',3,r=>{const [a,b]=th2Pair(r,10,80,'+',false);return thTLN(`Tổng của ${a} và ${b} là bao nhiêu?`,a+b,`${a} + ${b} = ${a+b}.`)});
T2('tln','th2-3-hieu','NB',3,r=>{const [a,b]=th2Pair(r,20,99,'−',false);return thTLN(`Hiệu của ${a} và ${b} là bao nhiêu?`,a-b,`${a} − ${b} = ${a-b}.`)});
T2('nlc','th2-3-sbt','TH',3,r=>{const [a,b]=th2Pair(r,20,99,'−',false);return thNum(r,{stem:`Số bị trừ là ${a}, số trừ là ${b}. Hiệu là`,correct:a-b,cands:[a+b,a-b+10,a-b-1,a-b+1],sol:`Hiệu = ${a} − ${b} = ${a-b}.`,chk:()=>true})});
T2('ds','th2-3-ds','NB',3,r=>{const [a,b]=th2Pair(r,10,80,'+',false),c=a+b,[x,y]=th2Pair(r,20,99,'−',false),z=x-y;if(z===c||x===c||y===a||y===b)return T.ds['th2-3-ds'].gen(r);
  return thDS(r,`Cho hai phép tính: ${a} + ${b} = ${c} và ${x} − ${y} = ${z}. Mỗi câu sau đúng hay sai?`,[{t:`${c} là tổng.`,f:`${c} là số hạng.`,why:`Trong phép cộng, kết quả ${c} là tổng.`},{t:`${a} và ${b} là các số hạng.`,f:`${a} và ${b} là các thừa số.`.replace('thừa số','số bị trừ'),why:`${a}, ${b} là số hạng.`},{t:`${x} là số bị trừ.`,f:`${x} là số trừ.`,why:`${x} là số bị trừ, ${y} là số trừ.`},{t:`${z} là hiệu.`,f:`${z} là tổng.`,why:`Kết quả của phép trừ là hiệu.`}])});
T2('tln','th2-3-sh','TH',3,r=>{const [a,b]=th2Pair(r,10,80,'+',false);return thTLN(`Tổng của hai số là ${a+b}, một số hạng là ${a}. Số hạng còn lại là bao nhiêu?`,b,`${a+b} − ${a} = ${b}.`)});
T2('nlc','th2-3-sbt2','VD',3,r=>{const [a,b]=th2Pair(r,20,99,'−',false),h=a-b;return thNum(r,{stem:`Hiệu của hai số là ${h}, số trừ là ${b}. Số bị trừ là`,correct:a,cands:[Math.abs(h-b),h,b,a+10],sol:`Số bị trừ = hiệu + số trừ = ${h} + ${b} = ${a}.`,chk:()=>h+b===a})});
T2('tl','th2-3-tl','TH',3,r=>{const P=[th2Pair(r,10,80,'+',false),th2Pair(r,10,80,'+',false)],M=[th2Pair(r,20,99,'−',false),th2Pair(r,20,99,'−',false)];
  return thTL('Tổng, hiệu',[`Tính tổng, biết các số hạng là: ${P[0][0]} và ${P[0][1]};   ${P[1][0]} và ${P[1][1]}.`,`Tính hiệu, biết số bị trừ và số trừ lần lượt là: ${M[0][0]} và ${M[0][1]};   ${M[1][0]} và ${M[1][1]}.`],
    [P.map(([a,b])=>`${a} + ${b} = ${a+b}`).join('; ')+'.',M.map(([a,b])=>`${a} − ${b} = ${a-b}`).join('; ')+'.'])});

/* ===================== Bài 4: Hơn, kém nhau bao nhiêu ===================== */
T2('nlc','th2-4-hon','NB',4,r=>{const [a,b]=th2Pair(r,15,99,'−',false);return thNum(r,{stem:`${a} hơn ${b} bao nhiêu đơn vị?`,correct:a-b,cands:[a+b,a-b+1,a-b-1,a-b+10],sol:`${a} − ${b} = ${a-b}. Vậy ${a} hơn ${b} là ${a-b} đơn vị.`,chk:()=>true})});
T2('tln','th2-4-kem','NB',4,r=>{const [a,b]=th2Pair(r,15,99,'−',false);return thTLN(`${b} kém ${a} bao nhiêu đơn vị?`,a-b,`${a} − ${b} = ${a-b}. Vậy ${b} kém ${a} là ${a-b} đơn vị.`)});
T2('tln','th2-4-lv','TH',4,r=>{const [a,b]=th2Pair(r,15,99,'−',false),[X,Y]=thTen(r),O=thDo(r);return thTLN(`${X} có ${a} ${O.d}, ${Y} có ${b} ${O.d}. Hỏi ${X} có nhiều hơn ${Y} bao nhiêu ${O.d}?`,a-b,`${a} − ${b} = ${a-b} (${O.u}).`,O.u)});
T2('nlc','th2-4-cm','TH',4,r=>{const [V1,V2]=r.pick([['bút chì','bút mực'],['thước kẻ','bút chì'],['sợi dây đỏ','sợi dây xanh']]),[a,b]=th2Lay(r,()=>{const a=r.int(15,40);return[a,r.int(5,a-3)]},'−'),dd=a-b;
  return thNum(r,{stem:`${thCap(V1)} dài ${a} cm, ${V2} dài ${b} cm. ${thCap(V1)} dài hơn ${V2} bao nhiêu xăng-ti-mét?`,correct:dd,cands:[a+b,dd+1,dd-1,dd+10],f:v=>`${v} cm`,sol:`${a} − ${b} = ${dd} (cm).`,chk:()=>true})});
T2('ds','th2-4-ds','NB',4,r=>{const it=[];for(let i=0;i<4;i++){const [a,b]=th2Pair(r,15,99,'−',false);it.push(i%2?{t:`${b} kém ${a} là ${a-b} đơn vị.`,f:`${b} kém ${a} là ${a+b>99?a-b+1:a+b} đơn vị.`,why:`${a} − ${b} = ${a-b}.`}:{t:`${a} hơn ${b} là ${a-b} đơn vị.`,f:`${a} hơn ${b} là ${a-b+1} đơn vị.`,why:`${a} − ${b} = ${a-b}.`})}
  return thDS(r,'Mỗi câu sau đúng hay sai?',it)});
T2('nlc','th2-4-pt','TH',4,r=>{const [a,b]=th2Pair(r,15,99,'−',false),[X,Y]=thTen(r);return mkTxt(r,{stem:`Lớp 2A trồng được ${a} cây, lớp 2B trồng được ${b} cây. Muốn biết lớp 2A trồng nhiều hơn lớp 2B bao nhiêu cây, ta làm phép tính`,correct:`${a} − ${b} = ${a-b}`,wrongs:[a+b<=100?`${a} + ${b} = ${a+b}`:`${a} − ${b} = ${a-b+10}`,`${a} − ${b} = ${a-b+1}`,`${b} + ${a-b} = ${a}`],sol:`Tìm số hơn: lấy số lớn trừ số bé, ${a} − ${b} = ${a-b}.`,chk:()=>true})});
T2('tl','th2-4-tl','TH',4,r=>{const [a,b]=th2Pair(r,15,99,'−',false),[c,d]=th2Pair(r,20,60,'−',false),[e,f]=th2Pair(r,20,60,'−',false);
  return thTL('Hơn, kém nhau bao nhiêu',[`${a} hơn ${b} bao nhiêu đơn vị? ${d} kém ${c} bao nhiêu đơn vị?`,`Sân trường có ${e} cây xanh và ${f} cây hoa. Số cây xanh nhiều hơn số cây hoa bao nhiêu cây?`],
    [`${a} − ${b} = ${a-b}: ${a} hơn ${b} là ${a-b}; ${c} − ${d} = ${c-d}: ${d} kém ${c} là ${c-d}.`,[`Số cây xanh nhiều hơn số cây hoa là:`,`${e} − ${f} = ${e-f} (cây)`,`Đáp số: ${e-f} cây.`]])});

/* ===================== Bài 5: Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100 ===================== */
thAri(2,'th2-5',5,r=>{const op=r.chance(.5)?'+':'−',[a,b]=th2Pair(r,10,99,op,false);return[a,op,b]},{max:100,ok:(a,op,b)=>!thNho(a,op,b),dat:true});

/* ===================== Bài 7, 8: Phép cộng (qua 10) trong phạm vi 20, bảng cộng ===================== */
const th2Qua=r=>{const a=r.int(2,9),b=r.int(11-a,9);return[a,'+',b]};
thAri(2,'th2-7',7,th2Qua,{max:20,ok:(a,op,b)=>op!=='+'||(a+b>10&&a<10&&b<10)});
thAri(2,'th2-8',8,th2Qua,{max:20,ok:(a,op,b)=>op!=='+'||(a+b>10&&a<10&&b<10)});
T2('nlc','th2-7-tach','TH',7,r=>{const [a,,b]=th2Qua(r),k=10-a;return thNum(r,{stem:`Tính ${a} + ${b} bằng cách làm tròn 10: ${a} + ${b} = ${a} + ${k} + □. Số thích hợp điền vào ô trống là`,correct:b-k,cands:[k,b,b-k+1,10],sol:`Tách ${b} = ${k} + ${b-k}; ${a} + ${k} = 10; 10 + ${b-k} = ${a+b}.`,chk:()=>k+(b-k)===b})});
T2('tln','th2-8-bang','TH',8,r=>{const c=r.int(11,17),n=[...Array(8)].map((_,i)=>i+2).filter(a=>c-a>=2&&c-a<=9).length;
  return thTLN(`Trong bảng cộng (qua 10), có bao nhiêu phép cộng hai số có một chữ số có kết quả bằng ${c}? (Ví dụ ${c-9} + 9 và 9 + ${c-9} là hai phép cộng.)`,n,`Đó là ${[...Array(8)].map((_,i)=>i+2).filter(a=>c-a>=2&&c-a<=9).map(a=>`${a} + ${c-a}`).join('; ')}: có ${n} phép cộng.`)});

/* ===================== Bài 9: Bài toán về thêm, bớt một số đơn vị ===================== */
const th2W20=(r,op)=>{for(;;){const a=r.int(5,15),b=r.int(2,9),c=thV(a,op,b);if(c>=1&&c<=20&&(op==='+'||a>b))return thWP(r,a,op,b)}};
T2('tln','th2-9-them','TH',9,r=>{const w=th2W20(r,'+');return thTLN(w.s,w.c,thGiai(2,w).join(' '),w.u)});
T2('tln','th2-9-bot','TH',9,r=>{const w=th2W20(r,'−');return thTLN(w.s,w.c,thGiai(2,w).join(' '),w.u)});
T2('nlc','th2-9-pt','TH',9,r=>{const op=r.chance(.5)?'+':'−',w=th2W20(r,op);return mkTxt(r,{stem:`${w.s} Phép tính giải bài toán là`,correct:`${thE(w.a,op,w.b)} = ${w.c}`,wrongs:[op==='+'?`${w.a} − ${w.b} = ${w.a-w.b}`:`${w.a} + ${w.b} = ${w.a+w.b}`,`${thE(w.a,op,w.b)} = ${w.c+1}`,`${thE(w.a,op,w.b)} = ${w.c-1}`],sol:thGiai(2,w).join(' '),chk:()=>true})});
T2('nlc','th2-9-lv','NB',9,r=>{const w=th2W20(r,'+');return thNum(r,{stem:w.s,correct:w.c,cands:[w.c+1,w.c-1,w.a-w.b,w.c+10].filter(v=>v>=0),f:v=>`${v} ${w.u}`,sol:thGiai(2,w).join(' '),chk:()=>true})});
T2('tl','th2-9-tl1','TH',9,r=>{const w=th2W20(r,'+');return thTL('Bài toán thêm',[w.s],[thGiai(2,w)])});
T2('tl','th2-9-tl2','TH',9,r=>{const w=th2W20(r,'−');return thTL('Bài toán bớt',[w.s],[thGiai(2,w)])});
T2('ds','th2-9-ds','TH',9,r=>{const op=r.chance(.5)?'+':'−',w=th2W20(r,op),o2=op==='+'?'−':'+';
  return thDS(r,`Bài toán: ${w.s} Mỗi câu sau đúng hay sai?`,[{t:`Bài toán giải bằng phép ${op==='+'?'cộng':'trừ'}.`,f:`Bài toán giải bằng phép ${op==='+'?'trừ':'cộng'}.`,why:op==='+'?'Thêm vào nên làm phép cộng.':'Bớt đi nên làm phép trừ.'},
    {t:`Phép tính giải là ${thE(w.a,op,w.b)}.`,f:`Phép tính giải là ${thE(w.a,o2,w.b)}.`,why:`${thE(w.a,op,w.b)} = ${w.c}.`},{t:`Đáp số là ${w.c} ${w.n}.`,f:`Đáp số là ${w.c+1} ${w.n}.`,why:`${thE(w.a,op,w.b)} = ${w.c}.`},
    {t:`Kết quả ${op==='+'?'lớn':'bé'} hơn ${w.a}.`,f:`Kết quả ${op==='+'?'bé':'lớn'} hơn ${w.a}.`,why:`${w.c} ${op==='+'?'&gt;':'&lt;'} ${w.a}.`}])});

/* ===================== Bài 11, 12: Phép trừ (qua 10) trong phạm vi 20, bảng trừ ===================== */
const th2TruQ=r=>{const b=r.int(2,9),c=r.int(Math.max(2,11-b),9);return[b+c,'−',b]};
thAri(2,'th2-11',11,th2TruQ,{max:20,ok:(a,op,b)=>op!=='−'||(a>10&&a<=18&&a-b<10&&b<10)});
thAri(2,'th2-12',12,th2TruQ,{max:20,ok:(a,op,b)=>op!=='−'||(a>10&&a<=18&&a-b<10&&b<10)});
T2('nlc','th2-11-tach','TH',11,r=>{const [a,,b]=th2TruQ(r),k=a-10;return thNum(r,{stem:`Tính ${a} − ${b} bằng cách tách số: ${a} − ${b} = ${a} − ${k} − □. Số thích hợp điền vào ô trống là`,correct:b-k,cands:[k,b,b-k+1,10],sol:`Tách ${b} = ${k} + ${b-k}; ${a} − ${k} = 10; 10 − ${b-k} = ${a-b}.`,chk:()=>true})});
T2('tln','th2-12-bang','TH',12,r=>{const b=r.int(2,9),L=[...Array(9)].map((_,i)=>i+11).filter(a=>a-b<10&&a-b>=2&&a<=18);
  return thTLN(`Trong bảng trừ (qua 10), có bao nhiêu phép trừ có dạng □ − ${b} (số bị trừ lớn hơn 10, hiệu có một chữ số)?`,L.length,`Đó là ${L.map(a=>`${a} − ${b}`).join('; ')}: có ${L.length} phép trừ.`)});

/* ===================== Bài 13: Bài toán về nhiều hơn, ít hơn một số đơn vị ===================== */
const th2NH=r=>{const [X,Y]=thTen(r),O=thDo(r),nh=r.chance(.5);for(;;){const a=r.int(5,15),b=r.int(2,9),c=nh?a+b:a-b;if(c<1||c>20||a<=b)continue;
  return{nh,a,b,c,O,X,Y,s:`${X} có ${a} ${O.d}, ${Y} có ${nh?'nhiều':'ít'} hơn ${X} ${b} ${O.d}. Hỏi ${Y} có bao nhiêu ${O.d}?`,g:[`${Y} có số ${O.d} là:`,`${a} ${nh?'+':'−'} ${b} = ${c} (${O.u})`,`Đáp số: ${c} ${O.d}.`]}}};
T2('tln','th2-13-nh','TH',13,r=>{const w=th2NH(r);return thTLN(w.s,w.c,w.g.join(' '),w.O.u)});
T2('nlc','th2-13-pt','TH',13,r=>{const w=th2NH(r);return mkTxt(r,{stem:`${w.s} Phép tính đúng là`,correct:`${w.a} ${w.nh?'+':'−'} ${w.b} = ${w.c}`,wrongs:[w.nh?`${w.a} − ${w.b} = ${w.a-w.b}`:`${w.a} + ${w.b} = ${w.a+w.b}`,`${w.a} ${w.nh?'+':'−'} ${w.b} = ${w.c+1}`,`${w.b} + ${w.c} = ${w.b+w.c}`],sol:w.g.join(' '),chk:()=>true})});
T2('tl','th2-13-tl','TH',13,r=>{const w=th2NH(r);return thTL('Nhiều hơn, ít hơn',[w.s],[w.g])});
T2('ds','th2-13-ds','TH',13,r=>{const w=th2NH(r);return thDS(r,`Bài toán: ${w.s} Mỗi câu sau đúng hay sai?`,[{t:`${w.Y} có ${w.nh?'nhiều':'ít'} ${w.O.d} hơn ${w.X}.`,f:`${w.Y} có ${w.nh?'ít':'nhiều'} ${w.O.d} hơn ${w.X}.`,why:`Đề bài cho ${w.Y} có ${w.nh?'nhiều':'ít'} hơn.`},
  {t:`Muốn tìm số ${w.O.d} của ${w.Y} ta làm phép ${w.nh?'cộng':'trừ'}.`,f:`Muốn tìm số ${w.O.d} của ${w.Y} ta làm phép ${w.nh?'trừ':'cộng'}.`,why:w.nh?'Nhiều hơn thì cộng thêm.':'Ít hơn thì bớt đi.'},
  {t:`${w.Y} có ${w.c} ${w.O.d}.`,f:`${w.Y} có ${w.nh?w.a-w.b:w.a+w.b} ${w.O.d}.`,why:`${w.a} ${w.nh?'+':'−'} ${w.b} = ${w.c}.`},{t:`Cả hai bạn có ${w.a+w.c} ${w.O.d}.`,f:`Cả hai bạn có ${w.a+w.c+1} ${w.O.d}.`,why:`${w.a} + ${w.c} = ${w.a+w.c}.`}])});
T2('nlc','th2-13-nguoc','VD',13,r=>{const [X,Y]=thTen(r),O=thDo(r),b=r.int(5,12),c=r.int(2,8);return thNum(r,{stem:`${Y} có ${b} ${O.d}. ${Y} có ít hơn ${X} ${c} ${O.d}. Hỏi ${X} có bao nhiêu ${O.d}?`,correct:b+c,cands:[b-c,b+c+1,b,c].filter(v=>v>0),sol:`${Y} ít hơn ${X} ${c} ${O.d} tức là ${X} nhiều hơn ${Y} ${c} ${O.d}: ${b} + ${c} = ${b+c}.`,chk:()=>true})});
T2('tln','th2-13-cao','TH',13,r=>{const nh=r.chance(.5),a=r.int(80,nh?90:99),b=r.int(3,9);if(!th2De(a,nh?'+':'−',b))return T.tln['th2-13-cao'].gen(r);const [V1,V2]=r.pick([['Cây hoa cúc','cây hoa hồng'],['Cây cam con','cây bưởi con'],['Cây ngô','cây mía']]);return thTLN(`${V1} cao ${a} cm, ${V2} ${nh?'cao hơn':'thấp hơn'} ${thLow(V1)} ${b} cm. Hỏi ${V2} cao bao nhiêu xăng-ti-mét?`,nh?a+b:a-b,`${a} ${nh?'+':'−'} ${b} = ${nh?a+b:a-b} (cm).`,'cm')});

/* ===================== Bài 15: Ki-lô-gam ===================== */
const TH2_NANG=[['quả bưởi','quả'],['quả dưa hấu','quả'],['túi gạo','túi'],['bao đường','bao'],['con gà','con'],['quả bí ngô','quả']];
T2('nlc','th2-15-nhat','NB',15,r=>{const V=r.shuffle(TH2_NANG).slice(0,3),m=r.shuffle([1,2,3,4,5,6,7,8]).slice(0,3),big=r.chance(.5),j=m.indexOf(big?Math.max(...m):Math.min(...m));
  return mkTxt(r,{stem:`${thCap(V.map((v,i)=>`${v[0]} nặng ${m[i]} kg`).join(', '))}. Vật nào ${big?'nặng':'nhẹ'} nhất?`,correct:thCap(V[j][0]),wrongs:[...V.filter((_,i)=>i!==j).map(v=>thCap(v[0])),'Ba vật nặng bằng nhau'],sol:`So sánh ${m.join(' kg, ')} kg: ${V[j][0]} ${big?'nặng':'nhẹ'} nhất.`,chk:()=>true})});
T2('tln','th2-15-can','TH',15,r=>{const W=r.shuffle([1,1,2,2,5]).slice(0,r.int(2,3)),s=W.reduce((a,b)=>a+b,0),[v]=r.pick(TH2_NANG);
  return thTLN(`Cân thăng bằng: đĩa bên trái đặt ${v}, đĩa bên phải đặt các quả cân ${W.map(x=>x+' kg').join(', ')}. Hỏi ${v} nặng bao nhiêu ki-lô-gam?`,s,`Cân thăng bằng nên ${v} nặng bằng tổng các quả cân: ${W.join(' + ')} = ${s} (kg).`,'kg')});
T2('tln','th2-15-cong','NB',15,r=>{const [a,b]=th2Lay(r,()=>[r.int(2,45),r.int(1,40)],'+');return thTLN(`Tính: ${a} kg + ${b} kg = ?`,a+b,`${a} + ${b} = ${a+b}, viết ${a+b} kg.`,'kg')});
T2('tln','th2-15-tru','NB',15,r=>{const [a,b]=th2Lay(r,()=>{const a=r.int(8,60);return[a,r.int(1,a-1)]},'−');return thTLN(`Tính: ${a} kg − ${b} kg = ?`,a-b,`${a} − ${b} = ${a-b}, viết ${a-b} kg.`,'kg')});
T2('nlc','th2-15-vt','NB',15,r=>{const t=r.chance(.5);return t?mkTxt(r,{stem:'Ki-lô-gam viết tắt là',correct:'kg',wrongs:['km','cm','l'],sol:'Ki-lô-gam viết tắt là kg.',chk:()=>true})
  :mkTxt(r,{stem:'Để biết một vật nặng hay nhẹ bao nhiêu, người ta dùng đơn vị',correct:'ki-lô-gam (kg)',wrongs:['xăng-ti-mét (cm)','lít (l)','giờ'],sol:'Ki-lô-gam là đơn vị đo khối lượng.',chk:()=>true})});
T2('tln','th2-15-lv','TH',15,r=>{const pl=r.chance(.5),[a,b]=th2Lay(r,()=>{const a=r.int(8,40);return[a,r.int(2,pl?30:a-2)]},pl?'+':'−');return pl?thTLN(`Bao gạo thứ nhất nặng ${a} kg, bao gạo thứ hai nặng ${b} kg. Hỏi cả hai bao gạo nặng bao nhiêu ki-lô-gam?`,a+b,`Cả hai bao gạo nặng là: ${a} + ${b} = ${a+b} (kg).`,'kg')
  :thTLN(`Một thùng có ${a} kg táo. Người ta đã bán ${b} kg táo. Hỏi thùng còn lại bao nhiêu ki-lô-gam táo?`,a-b,`Thùng còn lại số ki-lô-gam táo là: ${a} − ${b} = ${a-b} (kg).`,'kg')});
T2('ds','th2-15-ds','TH',15,r=>{const [a,b]=th2Lay(r,()=>[r.int(2,12),r.int(1,8)],'+'),[c,d]=th2Lay(r,()=>{const c=r.int(5,30);return[c,r.int(1,c-1)]},'−'),e=r.int(1,9);let f;do{f=r.int(1,9)}while(f===e);
  return thDS(r,'Mỗi câu sau đúng hay sai?',[{t:`${a} kg + ${b} kg = ${a+b} kg`,f:`${a} kg + ${b} kg = ${a+b+1} kg`,why:`${a} + ${b} = ${a+b}.`},{t:`${c} kg − ${d} kg = ${c-d} kg`,f:`${c} kg − ${d} kg = ${c-d+1} kg`,why:`${c} − ${d} = ${c-d}.`},
    {t:`${e} kg ${e>f?'&gt;':'&lt;'} ${f} kg`,f:`${e} kg ${e>f?'&lt;':'&gt;'} ${f} kg`,why:`${e} ${e>f?'&gt;':'&lt;'} ${f}.`},{t:'1 kg bông nặng bằng 1 kg sắt.',f:'1 kg sắt nặng hơn 1 kg bông.',why:'Cùng là 1 kg nên nặng bằng nhau.'}])});
T2('tl','th2-15-tl','VD',15,r=>{const [a,b]=th2Lay(r,()=>[r.int(10,38),r.int(3,9)],'+'),[p,q]=th2Lay(r,()=>[r.int(11,38),r.int(3,9)],'−'),c=r.int(1,Math.min(6,a%10||1));if(!a||a%10<1)return T.tl['th2-15-tl'].gen(r);return thTL('Ki-lô-gam',[`Tính: ${a} kg + ${b} kg;   ${p} kg − ${q} kg.`,`Mẹ mua ${a} kg gạo nếp và gạo tẻ, trong đó có ${c} kg gạo nếp. Hỏi mẹ mua bao nhiêu ki-lô-gam gạo tẻ?`],
  [`${a} kg + ${b} kg = ${a+b} kg; ${p} kg − ${q} kg = ${p-q} kg.`,['Mẹ mua số ki-lô-gam gạo tẻ là:',`${a} − ${c} = ${a-c} (kg)`,`Đáp số: ${a-c} kg gạo tẻ.`]])});

/* ===================== Bài 16: Lít ===================== */
T2('nlc','th2-16-vt','NB',16,r=>{const t=r.chance(.5);return t?mkTxt(r,{stem:'Lít viết tắt là',correct:'l',wrongs:['kg','cm','m'],sol:'Lít viết tắt là l.',chk:()=>true})
  :mkTxt(r,{stem:'Để đo lượng nước trong can, người ta dùng đơn vị',correct:'lít (l)',wrongs:['ki-lô-gam (kg)','xăng-ti-mét (cm)','ngày'],sol:'Lít là đơn vị đo dung tích (sức chứa).',chk:()=>true})});
T2('tln','th2-16-cong','NB',16,r=>{const [a,b]=th2Lay(r,()=>[r.int(2,35),r.int(1,30)],'+');return thTLN(`Tính: ${a} l + ${b} l = ?`,a+b,`${a} + ${b} = ${a+b}, viết ${a+b} l.`,'l')});
T2('tln','th2-16-tru','NB',16,r=>{const [a,b]=th2Lay(r,()=>{const a=r.int(8,45);return[a,r.int(1,a-1)]},'−');return thTLN(`Tính: ${a} l − ${b} l = ?`,a-b,`${a} − ${b} = ${a-b}, viết ${a-b} l.`,'l')});
T2('tln','th2-16-ca','TH',16,r=>{const k=r.int(3,9),v=r.pick(['bình nước','cái xô','nồi canh']);return thTLN(`Rót nước từ ${v} sang các ca 1 l thì được ${k} ca đầy và ${v} vừa hết nước. Hỏi ${v} chứa bao nhiêu lít nước?`,k,`Mỗi ca 1 l, ${k} ca là ${k} l.`,'l')});
T2('tln','th2-16-lv','TH',16,r=>{const pl=r.chance(.5),[a,b]=th2Lay(r,()=>{const a=r.int(8,28);return[a,r.int(2,pl?20:a-2)]},pl?'+':'−');return pl?thTLN(`Can thứ nhất có ${a} l dầu, can thứ hai có ${b} l dầu. Hỏi cả hai can có bao nhiêu lít dầu?`,a+b,`${a} + ${b} = ${a+b} (l).`,'l')
  :thTLN(`Thùng có ${a} l nước. Mẹ đã dùng ${b} l nước để nấu ăn. Hỏi thùng còn lại bao nhiêu lít nước?`,a-b,`${a} − ${b} = ${a-b} (l).`,'l')});
T2('nlc','th2-16-nhat','TH',16,r=>{const V=r.shuffle(['can dầu','xô nước','bình sữa','thùng nước mắm','chai nước']).slice(0,3),m=r.shuffle([1,2,3,5,6,8,10]).slice(0,3),big=r.chance(.5),j=m.indexOf(big?Math.max(...m):Math.min(...m));
  return mkTxt(r,{stem:`${thCap(V.map((v,i)=>`${v} chứa ${m[i]} l`).join(', '))}. Vật nào chứa ${big?'nhiều':'ít'} nhất?`,correct:thCap(V[j]),wrongs:[...V.filter((_,i)=>i!==j).map(thCap),'Ba vật chứa bằng nhau'],sol:`So sánh ${m.join(' l, ')} l.`,chk:()=>true})});
T2('ds','th2-16-ds','TH',16,r=>{const [a,b]=th2Lay(r,()=>[r.int(2,12),r.int(1,8)],'+'),[c,d]=th2Lay(r,()=>{const c=r.int(5,30);return[c,r.int(1,c-1)]},'−'),k=r.int(2,6);
  return thDS(r,'Mỗi câu sau đúng hay sai?',[{t:`${a} l + ${b} l = ${a+b} l`,f:`${a} l + ${b} l = ${a+b+1} l`,why:`${a} + ${b} = ${a+b}.`},{t:`${c} l − ${d} l = ${c-d} l`,f:`${c} l − ${d} l = ${c-d+1} l`,why:`${c} − ${d} = ${c-d}.`},
    {t:`${k} chai 1 l đựng được ${k} l nước.`,f:`${k} chai 1 l đựng được ${k+1} l nước.`,why:`Mỗi chai 1 l nên ${k} chai đựng ${k} l.`},{t:'Lít dùng để đo sức chứa của can, chai, xô.',f:'Lít dùng để đo độ dài của cái bàn.',why:'Lít là đơn vị đo dung tích.'}])});
T2('tl','th2-16-tl','VD',16,r=>{const [a,b]=th2Lay(r,()=>[r.int(10,18),r.int(2,9)],'−'),[p,q]=th2Lay(r,()=>[r.int(5,28),r.int(2,9)],'+');return thTL('Lít',[`Tính: ${p} l + ${q} l;   ${a} l − ${b} l.`,`Nhà Mai có ${a} l nước mắm. Nhà Mai đã dùng hết ${b} l. Hỏi nhà Mai còn lại bao nhiêu lít nước mắm?`],
  [`${p} l + ${q} l = ${p+q} l; ${a} l − ${b} l = ${a-b} l.`,['Nhà Mai còn lại số lít nước mắm là:',`${a} − ${b} = ${a-b} (l)`,`Đáp số: ${a-b} l nước mắm.`]])});

/* ===================== Bài 17: Thực hành và trải nghiệm với ki-lô-gam, lít ===================== */
const TH2_UOC=[['Quả dưa hấu nặng khoảng bao nhiêu?','3 kg',['30 kg','90 kg','60 kg']],['Một bạn học sinh lớp 2 nặng khoảng bao nhiêu?','25 kg',['2 kg','90 kg','5 kg']],['Con gà mái nặng khoảng bao nhiêu?','2 kg',['20 kg','50 kg','80 kg']],['Cái xô nhựa đựng đầy nước chứa khoảng bao nhiêu?','10 l',['100 l','1 l','90 l']],['Chai nước suối loại to chứa khoảng bao nhiêu?','1 l',['10 l','50 l','90 l']],['Can nhựa nhỏ đựng nước mắm chứa khoảng bao nhiêu?','5 l',['50 l','90 l','100 l']]];
T2('nlc','th2-17-uoc','TH',17,r=>{const [s,c,w]=r.pick(TH2_UOC);return mkTxt(r,{stem:s,correct:c,wrongs:w,sol:`${s.replace(' bao nhiêu?','')} ${c}; các số đo khác quá lớn hoặc quá bé so với thực tế.`,chk:()=>true})});
T2('nlc','th2-17-don','TH',17,r=>{const C=r.pick([['Cân bao gạo, ta nói bao gạo nặng 10 …','kg'],['Rót nước vào can, ta nói can chứa 10 …','l'],['Chiếc bàn học cao 65 …','cm']]);return mkTxt(r,{stem:`Chọn đơn vị thích hợp: ${C[0]}`,correct:C[1],wrongs:['kg','l','cm','giờ'].filter(x=>x!==C[1]),sol:`${C[0].replace('…',C[1])}.`,chk:()=>true})});

/* ===================== Bài 19, 20, 22, 23: Cộng, trừ có nhớ trong phạm vi 100 ===================== */
thAri(2,'th2-19',19,r=>{const a=10*r.int(1,9)+r.int(1,9);return[a,'+',r.int(10-a%10,9)]},{max:100,ok:(a,op,b)=>thNho(a,op,b)&&b<10,dat:true});
thAri(2,'th2-20',20,r=>{const a=10*r.int(1,8)+r.int(1,9),b=10*r.int(1,9-Math.floor(a/10)-1||1)+r.int(10-a%10,9);return[a,'+',b]},{max:100,ok:(a,op,b)=>thNho(a,op,b)&&b>=10,dat:true});
thAri(2,'th2-22',22,r=>{const a=10*r.int(1,9)+r.int(0,8);return[a,'−',r.int(a%10+1,9)]},{max:100,ok:(a,op,b)=>thNho(a,op,b)&&b<10,dat:true});
thAri(2,'th2-23',23,r=>{const a=10*r.int(2,9)+r.int(0,8),b=10*r.int(1,Math.floor(a/10)-1)+r.int(a%10+1,9);return[a,'−',b]},{max:100,ok:(a,op,b)=>thNho(a,op,b)&&b>=10,dat:true});

/* ===================== Bài 25: Điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng ===================== */
const TH2_L='ABCDEMNPQ'.split('');
function th2Diem(pts,segs){/* pts: [[x,y,nhãn]], segs: [[i,j]] */let s='';
  for(const [i,j] of segs||[])s+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#222" stroke-width="1.4"/>`;
  for(const [x,y,l] of pts)s+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#222"/><text x="${x+5}" y="${y-6}" font-size="13">${l}</text>`;
  return thSvg(200,130,s,'Hình vẽ')}
T2('nlc','th2-25-thang','TH',25,r=>{const L=r.shuffle(TH2_L).slice(0,4),t=r.int(1,3),x0=20,y0=r.pick([20,110]),dx=r.int(45,60),dy=(y0===20?1:-1)*r.int(15,30);
  const P=[0,1,2].map(i=>[x0+i*dx,y0+i*dy]),off=[x0+dx+r.pick([-10,10]),y0+dy+(y0===20?55:-55)],pts=[...P.map((p,i)=>[p[0],p[1],L[i]]),[off[0],off[1],L[3]]];
  const C=`${L[0]}, ${L[1]}, ${L[2]}`;
  return mkTxt(r,{stem:`Ba điểm nào dưới đây thẳng hàng?<br>${th2Diem(pts)}`,correct:C,wrongs:[`${L[0]}, ${L[1]}, ${L[3]}`,`${L[0]}, ${L[2]}, ${L[3]}`,`${L[1]}, ${L[2]}, ${L[3]}`],sol:`${C} cùng nằm trên một đường thẳng; ${L[3]} không nằm trên đường thẳng đó.`,chk:()=>t>0})});
T2('nlc','th2-25-cong','NB',25,r=>{const c=r.chance(.5);return mkTxt(r,{stem:c?'Hình ảnh nào gợi nên một đường cong?':'Hình ảnh nào gợi nên một đoạn thẳng?',correct:c?r.pick(['Vành của chiếc đĩa tròn','Đường viền quả bóng','Cầu vồng trên bầu trời']):r.pick(['Mép thẳng của thước kẻ','Một cạnh của bảng lớp','Sợi dây được kéo căng giữa hai cọc']),
  wrongs:c?['Mép thẳng của thước kẻ','Một cạnh của bảng lớp','Sợi dây được kéo căng giữa hai cọc']:['Vành của chiếc đĩa tròn','Đường viền quả bóng','Cầu vồng trên bầu trời'],sol:c?'Vành đĩa, viền quả bóng, cầu vồng là đường cong.':'Mép thước, cạnh bảng, sợi dây kéo căng gợi nên đoạn thẳng.',chk:()=>true})});
const TH2_DSD=[['Đoạn thẳng AB có hai đầu mút là điểm A và điểm B.','Đoạn thẳng AB chỉ có một đầu mút là điểm A.'],['Ba điểm thẳng hàng là ba điểm cùng nằm trên một đường thẳng.','Ba điểm thẳng hàng là ba điểm cùng nằm trên một đường cong.'],['Đường thẳng không bị giới hạn về hai phía.','Đường thẳng có hai đầu mút.'],['Dùng thước thẳng để vẽ đoạn thẳng nối hai điểm.','Dùng thước thẳng để vẽ đường tròn.'],['Hai điểm A, B cho ta đúng một đoạn thẳng AB.','Hai điểm A, B cho ta hai đoạn thẳng khác nhau.']];
T2('ds','th2-25-ds','NB',25,r=>thDS(r,'Mỗi câu sau đúng hay sai?',r.shuffle(TH2_DSD).slice(0,4).map(([t,f])=>({t,f,why:t}))));
T2('nlc','th2-25-doan','TH',25,r=>{const n=r.int(3,4),L=TH2_L.slice(0,n),pts=L.map((l,i)=>[20+i*(150/(n-1)),70,l]),c=n*(n-1)/2;
  return thNum(r,{stem:`Trên đường thẳng có ${n} điểm ${L.join(', ')} như hình dưới đây. Có bao nhiêu đoạn thẳng có hai đầu là hai trong các điểm đó?<br>${th2Diem(pts,[[0,n-1]])}`,correct:c,cands:[n-1,n,c+1,c-1],sol:`Các đoạn thẳng: ${L.flatMap((a,i)=>L.slice(i+1).map(b=>a+b)).join(', ')}. Có ${c} đoạn thẳng.`,chk:()=>true})});
T2('tln','th2-25-n','VD',25,r=>{const n=r.int(3,5),c=n*(n-1)/2;return thTLN(`Cho ${n} điểm, không có ba điểm nào thẳng hàng. Vẽ đoạn thẳng nối mỗi cặp hai điểm. Vẽ được tất cả bao nhiêu đoạn thẳng?`,c,`Mỗi điểm nối với ${n-1} điểm còn lại; đếm không lặp: ${Array.from({length:n-1},(_,i)=>n-1-i).join(' + ')} = ${c} đoạn thẳng.`)});
T2('tln','th2-25-tg','TH',25,r=>{const k=r.int(0,1),pts=[[30,110,'A'],[170,110,'B'],[100,20,'C']];if(k)pts.push([100,110,'D']);
  return thTLN(`Hình dưới đây có bao nhiêu đoạn thẳng?<br>${th2Diem(pts,k?[[0,1],[1,2],[2,0],[2,3]]:[[0,1],[1,2],[2,0]])}`,k?6:3,k?'Các đoạn thẳng: AB, AD, DB, AC, BC, CD. Có 6 đoạn thẳng.':'Các đoạn thẳng: AB, BC, CA. Có 3 đoạn thẳng.')});

/* ===================== Bài 26: Đường gấp khúc. Hình tứ giác ===================== */
function th2GK(lens,lab){const n=lens.length,u=46,L=TH2_L.slice(0,n+1);let s='',pts=[];
  for(let i=0;i<=n;i++)pts.push([16+i*u,i%2?24:96]);
  for(let i=0;i<n;i++){s+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i+1][0]}" y2="${pts[i+1][1]}" stroke="#222" stroke-width="1.6"/>`;
    if(lab)s+=`<text x="${(pts[i][0]+pts[i+1][0])/2+(i%2?6:-30)}" y="${(pts[i][1]+pts[i+1][1])/2}" font-size="11">${lens[i]} cm</text>`}
  pts.forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="2.4" fill="#222"/><text x="${x-4}" y="${i%2?y-8:y+16}" font-size="13">${L[i]}</text>`});
  return thSvg(32+n*u,118,s,'Đường gấp khúc')}
const th2Ten=n=>TH2_L.slice(0,n+1).join('');
T2('tln','th2-26-dai','NB',26,r=>{const n=r.int(2,4),lens=Array.from({length:n},()=>r.int(2,9)),s=lens.reduce((a,b)=>a+b,0);
  return thTLN(`Tính độ dài đường gấp khúc ${th2Ten(n)}.<br>${th2GK(lens,true)}`,s,`Độ dài đường gấp khúc ${th2Ten(n)} là: ${lens.join(' + ')} = ${s} (cm).`,'cm')});
T2('nlc','th2-26-dain','TH',26,r=>{const n=r.int(3,4),lens=Array.from({length:n},()=>r.int(3,15)),s=lens.reduce((a,b)=>a+b,0),L=TH2_L.slice(0,n+1);
  return thNum(r,{stem:`Đường gấp khúc ${th2Ten(n)} có ${lens.map((v,i)=>`${L[i]}${L[i+1]} = ${v} cm`).join(', ')}. Độ dài đường gấp khúc là`,correct:s,cands:[s+1,s-1,s-lens[0],s+10],f:v=>`${v} cm`,sol:`${lens.join(' + ')} = ${s} (cm).`,chk:()=>true})});
T2('nlc','th2-26-doan','NB',26,r=>{const n=r.int(2,5);return thNum(r,{stem:`Đường gấp khúc ${th2Ten(n)} gồm bao nhiêu đoạn thẳng?`,correct:n,cands:[n+1,n-1,n+2],sol:`Các đoạn thẳng: ${TH2_L.slice(0,n).map((l,i)=>l+TH2_L[i+1]).join(', ')}. Có ${n} đoạn thẳng.`,chk:()=>true})});
function th2Da(k){const F='fill="#f3f3f3" stroke="#222" stroke-width="1.4"',P={3:'M10 60L60 8L80 60z',4:'M8 55L22 10L78 18L70 60z',5:'M44 6L80 30L68 62L20 62L8 30z',0:'M44 8C70 8 80 25 78 40C74 60 20 64 10 45C4 30 20 8 44 8z'}[k];return thSvg(90,70,`<path d="${P}" ${F}/>`,'Hình')}
T2('nlc','th2-26-tg','NB',26,r=>mkTxt(r,{stem:'Hình nào dưới đây là hình tứ giác?',correct:th2Da(4),wrongs:[th2Da(3),th2Da(5),th2Da(0)],sol:'Hình tứ giác có 4 cạnh và 4 đỉnh.',chk:()=>true}));
function th2CN(k){const W=180,H=60,F='fill="#f3f3f3" stroke="#222" stroke-width="1.4"';let s=`<rect x="5" y="5" width="${W}" height="${H}" ${F}/>`;const xs=[];for(let i=1;i<k;i++)xs.push(5+Math.round(W*i/k+(i%2?8:-8)));xs.forEach(x=>s+=`<line x1="${x}" y1="5" x2="${x}" y2="${5+H}" stroke="#222" stroke-width="1.4"/>`);return thSvg(W+10,H+10,s,'Hình')}
T2('tln','th2-26-demtg','VD',26,r=>{const k=r.int(2,3),c=k*(k+1)/2;return thTLN(`Hình dưới đây có bao nhiêu hình tứ giác?<br>${th2CN(k)}`,c,k===2?'2 hình tứ giác nhỏ và 1 hình tứ giác lớn ghép từ hai hình nhỏ: có 3 hình.':'3 hình nhỏ, 2 hình ghép từ hai hình nhỏ liền nhau, 1 hình lớn: 3 + 2 + 1 = 6 hình.')});
T2('ds','th2-26-ds','TH',26,r=>{const lens=[r.int(2,9),r.int(2,9),r.int(2,9)],s=lens[0]+lens[1]+lens[2];
  return thDS(r,`Quan sát đường gấp khúc ABCD:<br>${th2GK(lens,true)}<br>Mỗi câu sau đúng hay sai?`,[{t:'Đường gấp khúc ABCD gồm 3 đoạn thẳng.',f:'Đường gấp khúc ABCD gồm 4 đoạn thẳng.',why:'Gồm AB, BC, CD.'},{t:`Độ dài đường gấp khúc ABCD là ${s} cm.`,f:`Độ dài đường gấp khúc ABCD là ${s+lens[0]} cm.`,why:`${lens.join(' + ')} = ${s} (cm).`},
    {t:`Độ dài đường gấp khúc ABC là ${lens[0]+lens[1]} cm.`,f:`Độ dài đường gấp khúc ABC là ${lens[0]+lens[1]+1} cm.`,why:`${lens[0]} + ${lens[1]} = ${lens[0]+lens[1]} (cm).`},{t:'B là một điểm của đường gấp khúc ABCD.',f:'Đường gấp khúc ABCD bắt đầu từ điểm B.',why:'Đường gấp khúc ABCD bắt đầu từ A, đi qua B, C và kết thúc ở D.'}])});
T2('tln','th2-26-deu','TH',26,r=>{const n=r.int(3,4),a=r.int(2,6);return thTLN(`Một đường gấp khúc gồm ${n} đoạn thẳng, mỗi đoạn dài ${a} cm. Hỏi đường gấp khúc đó dài bao nhiêu xăng-ti-mét?`,n*a,`${Array(n).fill(a).join(' + ')} = ${n*a} (cm).`,'cm')});
T2('tl','th2-26-tl','TH',26,r=>{const A=[r.int(3,9),r.int(3,9),r.int(3,9)],B=[r.int(4,12),r.int(4,12)],sa=A[0]+A[1]+A[2],sb=B[0]+B[1];
  return thTL('Đường gấp khúc',[`Đường gấp khúc ABCD có AB = ${A[0]} cm, BC = ${A[1]} cm, CD = ${A[2]} cm. Tính độ dài đường gấp khúc ABCD.`,`Một con kiến bò theo đường gấp khúc MNP với MN = ${B[0]} cm, NP = ${B[1]} cm. Con kiến đã bò được bao nhiêu xăng-ti-mét?`],
    [[`Độ dài đường gấp khúc ABCD là:`,`${A.join(' + ')} = ${sa} (cm)`,`Đáp số: ${sa} cm.`],[`Con kiến bò được số xăng-ti-mét là:`,`${B[0]} + ${B[1]} = ${sb} (cm)`,`Đáp số: ${sb} cm.`]])});

/* ===================== Bài 27: Thực hành gấp, cắt, ghép, xếp hình. Vẽ đoạn thẳng ===================== */
T2('nlc','th2-27-gap','NB',27,r=>{const C=r.pick([['Gấp đôi tờ giấy hình vuông theo một đường chéo, ta được hình gì?','Hình tam giác'],['Cắt tờ giấy hình chữ nhật theo một đường chéo, mỗi phần là hình gì?','Hình tam giác'],['Gấp đôi tờ giấy hình vuông sao cho hai cạnh đối diện trùng nhau, ta được hình gì?','Hình chữ nhật']]);
  return mkTxt(r,{stem:C[0],correct:C[1],wrongs:['Hình tròn','Hình tam giác','Hình chữ nhật','Hình vuông'].filter(x=>x!==C[1]),sol:C[1]+'.',chk:()=>true})});
T2('tln','th2-27-ve','TH',27,r=>{const a=r.int(3,9),b=r.int(1,6),nh=r.chance(.5)||a-b<1;return thTLN(`Vẽ đoạn thẳng AB dài ${a} cm và đoạn thẳng CD ${nh?'dài hơn':'ngắn hơn'} đoạn AB ${b} cm. Đoạn thẳng CD dài bao nhiêu xăng-ti-mét?`,nh?a+b:a-b,`${a} ${nh?'+':'−'} ${b} = ${nh?a+b:a-b} (cm).`,'cm')});
T2('nlc','th2-27-thuoc','NB',27,r=>{const n=r.int(4,12);return thNum(r,{stem:`Muốn vẽ đoạn thẳng dài ${n} cm, em chấm một điểm ở vạch 0 của thước và chấm điểm thứ hai ở vạch số`,correct:n,cands:[n+1,n-1,n+10],sol:`Từ vạch 0 đến vạch ${n} là ${n} cm.`,chk:()=>true})});

/* ===================== Bài 29: Ngày – giờ, giờ – phút ===================== */
const th2Gio=(h,m)=>m?`${h} giờ ${m} phút`:`${h} giờ`;
T2('tln','th2-29-ngay','NB',29,r=>{const t=r.chance(.5);return t?thTLN('Một ngày có bao nhiêu giờ?',24,'Một ngày có 24 giờ.','giờ'):thTLN('1 giờ bằng bao nhiêu phút?',60,'1 giờ = 60 phút.','phút')});
T2('nlc','th2-29-dh','NB',29,r=>{const h=r.int(1,12),m=r.pick([0,15,30]);const W=[th2Gio(h%12+1,m),th2Gio(h,m===30?15:30),th2Gio(m===15?3:m===30?6:12,h*5%60||0),th2Gio((h+10)%12+1,m)].filter(x=>x!==th2Gio(h,m));
  return mkTxt(r,{stem:`Đồng hồ chỉ mấy giờ?<br>${thClock(h,m)}`,correct:th2Gio(h,m),wrongs:W,sol:`Kim giờ ở ${m?'quá số '+h:'số '+h}, kim phút chỉ số ${m/5||12}: ${th2Gio(h,m)}.`,chk:()=>true})});
T2('nlc','th2-29-chieu','TH',29,r=>{const h=r.int(13,23),k=h-12,b=h<=18?'chiều':'tối';return mkTxt(r,{stem:`${h} giờ còn gọi là`,correct:`${k} giờ ${b}`,wrongs:[`${k} giờ sáng`,`${k<11?k+1:k-1} giờ ${b}`,`${k<10?k+2:k-2} giờ ${b}`],sol:`${h} − 12 = ${k}: ${h} giờ là ${k} giờ ${b}.`,chk:()=>true})});
T2('tln','th2-29-toi','TH',29,r=>{const k=r.int(1,11),b=k<=6?'chiều':'tối';return thTLN(`${k} giờ ${b} còn gọi là mấy giờ?`,k+12,`${k} + 12 = ${k+12}: ${k} giờ ${b} là ${k+12} giờ.`,'giờ')});
T2('ds','th2-29-ds','TH',29,r=>{const h=r.int(13,20),m=r.pick([15,30]),k=r.int(1,11);
  return thDS(r,'Mỗi câu sau đúng hay sai?',[{t:'Một ngày có 24 giờ.',f:'Một ngày có 12 giờ.',why:'Một ngày có 24 giờ, tính từ 12 giờ đêm hôm trước đến 12 giờ đêm hôm sau.'},{t:`${h} giờ là ${h-12} giờ ${h<=18?'chiều':'tối'}.`,f:`${h} giờ là ${h-10} giờ ${h<=18?'chiều':'tối'}.`,why:`${h} − 12 = ${h-12}.`},
    {t:`Lúc ${k} giờ ${m} phút, kim phút chỉ số ${m/5}.`,f:`Lúc ${k} giờ ${m} phút, kim phút chỉ số ${m===15?6:3}.`,why:`${m} phút thì kim phút chỉ số ${m/5}.`},{t:'1 giờ = 60 phút.',f:'1 giờ = 100 phút.',why:'1 giờ có 60 phút.'}])});
T2('nlc','th2-29-chon','TH',29,r=>{const h=r.int(1,12),m=r.pick([15,30]),W=[[h,m===15?30:15],[h%12+1,m],[(h+5)%12+1,0]];return mkTxt(r,{stem:`Đồng hồ nào chỉ ${th2Gio(h,m)}?`,correct:thClock(h,m),wrongs:W.map(([a,b])=>thClock(a,b)),sol:`Kim phút chỉ số ${m/5}, kim giờ ở giữa số ${h} và số ${h%12+1}.`,chk:()=>true})});
T2('tln','th2-29-kimp','NB',29,r=>{const h=r.int(1,11),m=r.pick([15,30]);return thTLN(`Lúc ${h} giờ ${m} phút, kim phút của đồng hồ chỉ vào số mấy?`,m/5,`${m} phút: kim phút chỉ số ${m/5}.`)});
T2('tln','th2-29-sau','VD',29,r=>{const h=r.int(7,19),k=r.int(1,3),C=r.pick(['Buổi biểu diễn văn nghệ bắt đầu lúc','Bộ phim hoạt hình bắt đầu lúc','Trận bóng đá bắt đầu lúc']);
  return thTLN(`${C} ${h} giờ và kéo dài ${k} giờ. Hỏi ${C.split(' bắt đầu')[0].toLowerCase()} kết thúc lúc mấy giờ?`,h+k,`${h} + ${k} = ${h+k}: kết thúc lúc ${h+k} giờ.`,'giờ')});
T2('tl','th2-29-tl','TH',29,r=>{const h=r.int(1,12),m=r.pick([15,30]),k=r.int(1,11);return thTL('Giờ, phút',[`Đồng hồ dưới đây chỉ mấy giờ?<br>${thClock(h,m)}`,`${k} giờ ${k<=6?'chiều':'tối'} còn gọi là mấy giờ? 1 giờ bằng bao nhiêu phút?`],[`${th2Gio(h,m)}.`,`${k+12} giờ; 1 giờ = 60 phút.`])});

/* ===================== Bài 30: Ngày – tháng ===================== */
const TH2_TN={1:31,3:31,4:30,5:31,6:30,7:31,8:31,9:30,10:31,11:30,12:31};
/* tờ lịch tháng m, ngày 1 là thứ w (0 = thứ Hai … 6 = Chủ nhật) */
function th2Lich(m,w){const n=TH2_TN[m],rows=[];let row=Array(w).fill('');for(let d=1;d<=n;d++){row.push(String(d));if(row.length===7){rows.push(row);row=[]}}if(row.length){while(row.length<7)row.push('');rows.push(row)}
  return `<div class="thlich"><b>Tháng ${m}</b>${thTab(['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'],rows)}</div>`}
const th2Thu=(w,d)=>['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'][(w+d-1)%7];
const th2M=r=>+r.pick(Object.keys(TH2_TN));
T2('tln','th2-30-ngay','NB',30,r=>{const m=th2M(r);return thTLN(`Tháng ${m} có bao nhiêu ngày?`,TH2_TN[m],`Tháng ${m} có ${TH2_TN[m]} ngày.`,'ngày')});
T2('nlc','th2-30-thu','TH',30,r=>{const m=th2M(r),w=r.int(0,6),d=r.int(2,TH2_TN[m]),c=th2Thu(w,d);return mkTxt(r,{stem:`Xem tờ lịch dưới đây. Ngày ${d} tháng ${m} là thứ mấy?${th2Lich(m,w)}`,correct:c,wrongs:[th2Thu(w,d+1),th2Thu(w,d+6),th2Thu(w,d+3)],sol:`Tìm số ${d} trên tờ lịch: cột ${c}.`,chk:()=>true})});
T2('tln','th2-30-cn','VD',30,r=>{const m=th2M(r),w=r.int(0,6),k=r.int(0,6),n=Array.from({length:TH2_TN[m]},(_,i)=>i+1).filter(d=>(w+d-1)%7===k).length,nm=['thứ Hai','thứ Ba','thứ Tư','thứ Năm','thứ Sáu','thứ Bảy','Chủ nhật'][k];
  return thTLN(`Xem tờ lịch dưới đây. Tháng ${m} có bao nhiêu ngày ${nm}?${th2Lich(m,w)}`,n,`Đếm các ngày ở cột ${nm}: ${Array.from({length:TH2_TN[m]},(_,i)=>i+1).filter(d=>(w+d-1)%7===k).join(', ')}. Có ${n} ngày.`,'ngày')});
T2('tln','th2-30-tuan','TH',30,r=>{const d=r.int(1,20),thu=r.pick(['thứ Hai','thứ Tư','thứ Sáu']),t=r.chance(.5);return t?thTLN(`${thCap(thu)} tuần này là ngày ${d}. Hỏi ${thu} tuần sau là ngày bao nhiêu?`,d+7,`Một tuần có 7 ngày: ${d} + 7 = ${d+7}.`):thTLN(`${thCap(thu)} tuần này là ngày ${d+7}. Hỏi ${thu} tuần trước là ngày bao nhiêu?`,d,`${d+7} − 7 = ${d}.`)});
T2('ds','th2-30-ds','TH',30,r=>{const m=th2M(r),w=r.int(0,6),d=r.int(2,TH2_TN[m]-7),e=r.int(1,TH2_TN[m]);
  return thDS(r,`Xem tờ lịch dưới đây.${th2Lich(m,w)}Mỗi câu sau đúng hay sai?`,[{t:`Tháng ${m} có ${TH2_TN[m]} ngày.`,f:`Tháng ${m} có ${TH2_TN[m]===31?30:31} ngày.`,why:`Tháng ${m} có ${TH2_TN[m]} ngày.`},{t:`Ngày ${d} là ${thLow(th2Thu(w,d))}.`.replace('chủ nhật','Chủ nhật'),f:`Ngày ${d} là ${thLow(th2Thu(w,d+1))}.`.replace('chủ nhật','Chủ nhật'),why:`Ngày ${d} ở cột ${th2Thu(w,d)}.`},
    {t:`Ngày ${d} và ngày ${d+7} cùng là ${thLow(th2Thu(w,d))}.`.replace('chủ nhật','Chủ nhật'),f:`Ngày ${d} và ngày ${d+6} cùng là ${thLow(th2Thu(w,d))}.`.replace('chủ nhật','Chủ nhật'),why:'Hai ngày cách nhau 7 ngày thì cùng thứ.'},{t:`Ngày 1 tháng ${m} là ${thLow(th2Thu(w,1))}.`.replace('chủ nhật','Chủ nhật'),f:`Ngày 1 tháng ${m} là ${thLow(th2Thu(w,3))}.`.replace('chủ nhật','Chủ nhật'),why:`Số 1 nằm ở cột ${th2Thu(w,1)}.`}])});
T2('tl','th2-30-tl','TH',30,r=>{const m=th2M(r),w=r.int(0,6),d=r.int(3,TH2_TN[m]-7);return thTL('Xem lịch',[`Xem tờ lịch dưới đây.${th2Lich(m,w)}Tháng ${m} có bao nhiêu ngày? Ngày ${d} tháng ${m} là thứ mấy?`,`Ngày ${d+7} tháng ${m} là thứ mấy? ${th2Thu(w,1)} đầu tiên của tháng là ngày nào?`],
  [`Tháng ${m} có ${TH2_TN[m]} ngày; ngày ${d} là ${th2Thu(w,d)}.`,`Ngày ${d+7} cũng là ${th2Thu(w,d)}; ${th2Thu(w,1)} đầu tiên là ngày 1.`])});

/* ===================== Bài 31: Thực hành và trải nghiệm xem đồng hồ, xem lịch ===================== */
T2('nlc','th2-31-ruoi','TH',31,r=>{const h=r.int(5,11),X=r.pick(TH_TEN);return mkTxt(r,{stem:`Buổi sáng, ${X} ăn sáng lúc đồng hồ chỉ như hình dưới đây. ${X} ăn sáng lúc<br>${thClock(h,30)}`,correct:`${h} giờ rưỡi`,wrongs:[`${h+1} giờ rưỡi`,`${h} giờ 15 phút`,`6 giờ ${h*5} phút`.replace(/6 giờ (\d+) phút/,(x,y)=>y>=60?`${h} giờ`:x)],sol:`Kim phút chỉ số 6 (30 phút), kim giờ ở giữa ${h} và ${h+1}: ${h} giờ 30 phút, hay ${h} giờ rưỡi.`,chk:()=>true})});
T2('nlc','th2-31-lich','VD',31,r=>{const m=th2M(r),w=r.int(0,6),d=r.int(1,10),k=r.pick([7,14,21]);return mkTxt(r,{stem:`Ngày ${d} tháng ${m} là ${thLow(th2Thu(w,d))}. Hỏi ngày ${d+k} tháng ${m} là thứ mấy?`.replace('chủ nhật','Chủ nhật'),correct:th2Thu(w,d),wrongs:[th2Thu(w,d+1),th2Thu(w,d+6),th2Thu(w,d+2)],sol:`${d+k} − ${d} = ${k} ngày, tức là ${k/7} tuần, nên cùng thứ với ngày ${d}.`,chk:()=>true})});
T2('tln','th2-31-con','TH',31,r=>{const m=th2M(r),d=r.int(10,TH2_TN[m]-2);return thTLN(`Hôm nay là ngày ${d} tháng ${m}. Hỏi còn bao nhiêu ngày nữa thì hết tháng ${m}? (Tháng ${m} có ${TH2_TN[m]} ngày.)`,TH2_TN[m]-d,`${TH2_TN[m]} − ${d} = ${TH2_TN[m]-d} (ngày).`,'ngày')});

/* ===================== Bài 37: Phép nhân ===================== */
const th2Sum=(k,n)=>Array(n).fill(k).join(' + ');
T2('nlc','th2-37-tong','NB',37,r=>{const k=r.int(2,5),n=r.int(3,5);return mkTxt(r,{stem:`Tổng ${th2Sum(k,n)} viết thành phép nhân là`,correct:`${k} × ${n}`,wrongs:[`${k} + ${n}`,`${k} × ${n+1}`,n>3?`${k} × ${n-1}`:`${k+n} × ${n}`],sol:`${k} được lấy ${n} lần: ${th2Sum(k,n)} = ${k} × ${n}.`,chk:()=>true})});
T2('nlc','th2-37-tach','NB',37,r=>{const k=r.int(2,5),n=r.int(2,5);return mkTxt(r,{stem:`Phép nhân ${k} × ${n} được viết thành tổng là`,correct:th2Sum(k,n),wrongs:[k!==n?`${k} + ${n}`:`${k} + ${n+1}`,th2Sum(k,n+1),n>2?th2Sum(k,n-1):th2Sum(k+1,n)],sol:`${k} × ${n} là ${k} được lấy ${n} lần: ${th2Sum(k,n)}.`,chk:()=>true})});
T2('nlc','th2-37-hinh','TH',37,r=>{const k=r.int(2,5),n=r.int(2,4),v=r.pick(TH_VK);return mkTxt(r,{stem:`Mỗi hàng có ${k} ${TH_VAT[v]}, có ${n} hàng như hình dưới đây. Phép nhân thích hợp là<br>${thRow(v,k*n,k)}`,correct:`${k} × ${n} = ${k*n}`,wrongs:[`${k} + ${n} = ${k+n}`,`${k} × ${n} = ${k*n+1}`,`${k} × ${n+1} = ${k*(n+1)}`],sol:`${k} được lấy ${n} lần: ${k} × ${n} = ${th2Sum(k,n)} = ${k*n}.`,chk:()=>true})});
T2('tln','th2-37-hinht','TH',37,r=>{const k=r.int(2,5),n=r.int(2,4),v=r.pick(TH_VK);return thTLN(`Có tất cả bao nhiêu ${TH_VAT[v]}? Viết phép nhân rồi tính.<br>${thRow(v,k*n,k)}`,k*n,`${k} × ${n} = ${th2Sum(k,n)} = ${k*n}.`)});
T2('ds','th2-37-ds','NB',37,r=>{const P=[];while(P.length<4){const k=r.int(2,5),n=r.int(2,5);if(!P.some(([a,b])=>a===k&&b===n))P.push([k,n])}
  return thDS(r,'Mỗi câu sau đúng hay sai?',P.map(([k,n])=>({t:`${th2Sum(k,n)} = ${k} × ${n}`,f:`${th2Sum(k,n)} = ${k} × ${n+1}`,why:`${k} được lấy ${n} lần nên bằng ${k} × ${n}.`})))});
T2('tln','th2-37-kq','TH',37,r=>{const k=r.int(3,5),n=r.int(2,4);return thTLN(`Chuyển phép nhân thành tổng rồi tính: ${k} × ${n} = ?`,k*n,`${k} × ${n} = ${th2Sum(k,n)} = ${k*n}.`)});
T2('tl','th2-37-tl','TH',37,r=>{const a=r.int(2,5),b=r.int(3,5),c=r.int(2,5),d=r.int(2,4);return thTL('Phép nhân',[`Viết thành phép nhân: ${th2Sum(a,b)};   ${th2Sum(c,d)}.`,`Mỗi bông hoa có ${a} cánh. Viết phép nhân chỉ số cánh của ${b} bông hoa rồi tính.`],
  [`${a} × ${b}; ${c} × ${d}.`,`${a} × ${b} = ${th2Sum(a,b)} = ${a*b} (cánh).`])});

/* ===================== Bài 38: Thừa số, tích ===================== */
T2('nlc','th2-38-ten','NB',38,r=>{const a=r.int(2,5),b=r.int(2,9),c=a*b,k=r.int(0,2),nm=['Thừa số','Thừa số','Tích'][k],v=[a,b,c][k];return mkTxt(r,{stem:`Trong phép nhân ${a} × ${b} = ${c}, số ${v} được gọi là`,correct:nm,wrongs:['Thừa số','Tích','Tổng','Số hạng','Hiệu'].filter(x=>x!==nm),sol:`${a}, ${b} là thừa số; ${c} là tích.`,chk:()=>true})});
T2('tln','th2-38-tich','NB',38,r=>{const a=r.int(2,5),b=r.int(2,5);return thTLN(`Tích của ${a} và ${b} là bao nhiêu?`,a*b,`${a} × ${b} = ${th2Sum(a,b)} = ${a*b}.`)});
T2('ds','th2-38-ds','NB',38,r=>{const a=r.int(2,5),b=r.int(2,5),c=a*b;return thDS(r,`Cho phép nhân ${a} × ${b} = ${c}. Mỗi câu sau đúng hay sai?`,[{t:`${a} là thừa số.`,f:`${a} là tích.`,why:`${a} là thừa số.`},{t:`${c} là tích.`,f:`${c} là thừa số.`,why:`${c} là tích.`},{t:`${a} × ${b} cũng được gọi là tích.`,f:`${a} × ${b} được gọi là tổng.`,why:`${a} × ${b} cũng gọi là tích.`},{t:`${c} = ${th2Sum(a,b)}.`,f:`${c} = ${a} + ${b}.`,why:`${a} × ${b} = ${th2Sum(a,b)}.`}])});
T2('nlc','th2-38-ts','TH',38,r=>{const a=r.int(2,5),b=r.int(2,5);return thNum(r,{stem:`Hai thừa số là ${a} và ${b}. Tích là`,correct:a*b,cands:[a+b,a*b+a,a*b-1,a*b+b],sol:`${a} × ${b} = ${a*b}.`,chk:()=>true})});
T2('tln','th2-38-ts2','VD',38,r=>{const a=r.pick([2,5]),b=r.int(2,5);return thTLN(`Tích của hai số là ${a*b}, một thừa số là ${a}. Thừa số còn lại là bao nhiêu?`,b,`${a} được lấy ${b} lần thì bằng ${a*b} (${th2Sum(a,b)}), nên thừa số còn lại là ${b}.`)});
T2('tl','th2-38-tl','TH',38,r=>{let P;do{P=[[r.int(2,5),r.int(2,5)],[r.int(2,5),r.int(2,5)]]}while(P[0]+''===P[1]+'');return thTL('Thừa số, tích',[`Viết phép nhân, biết các thừa số là: ${P[0][0]} và ${P[0][1]};   ${P[1][0]} và ${P[1][1]}.`,'Tính tích của các phép nhân vừa viết.'],
  [P.map(([a,b])=>`${a} × ${b}`).join('; ')+'.',P.map(([a,b])=>`${a} × ${b} = ${a*b}`).join('; ')+'.'])});

/* ===================== Bài 39, 40: Bảng nhân 2, 5; Bài 43, 44: Bảng chia 2, 5 ===================== */
thBangNC(2,'th2-39',39,2,'×');
thBangNC(2,'th2-40',40,5,'×');
thBangNC(2,'th2-43',43,2,':');
thBangNC(2,'th2-44',44,5,':');

/* ===================== Bài 41: Phép chia ===================== */
T2('nlc','th2-41-chia','NB',41,r=>{const k=r.pick([2,5]),n=r.int(2,5),[o,c]=r.pick([['quả cam','đĩa'],['cái kẹo','bạn'],['bông hoa','lọ']]);return thNum(r,{stem:`Chia đều ${k*n} ${o} ${c==='bạn'?'cho':'vào'} ${k} ${c}. Mỗi ${c} có mấy ${o}?`,correct:n,cands:[k,n+1,n-1,k*n-k],sol:`${k*n} : ${k} = ${n}.`,chk:()=>true})});
T2('nlc','th2-41-lap','TH',41,r=>{const a=r.pick([2,5]),b=r.int(3,9),c=a*b;return mkTxt(r,{stem:`Từ phép nhân ${a} × ${b} = ${c}, lập được hai phép chia là`,correct:`${c} : ${a} = ${b} và ${c} : ${b} = ${a}`,wrongs:[`${c} : ${a} = ${b} và ${b} : ${a} = ${c}`,`${a} : ${b} = ${c} và ${b} : ${a} = ${c}`,`${c} : ${a} = ${b+1} và ${c} : ${b} = ${a}`],sol:`${a} × ${b} = ${c} nên ${c} : ${a} = ${b} và ${c} : ${b} = ${a}.`,chk:()=>true})});
T2('ds','th2-41-ds','NB',41,r=>{const P=[];while(P.length<4){const a=r.pick([2,5]),b=r.int(2,9);if(!P.some(x=>x[1]===b&&x[0]===a))P.push([a,b])}
  return thDS(r,'Mỗi câu sau đúng hay sai?',P.map(([a,b],i)=>i%2?{t:`Vì ${a} × ${b} = ${a*b} nên ${a*b} : ${b} = ${a}.`,f:`Vì ${a} × ${b} = ${a*b} nên ${a*b} : ${b} = ${a+1}.`,why:`${a*b} : ${b} = ${a}.`}:{t:`Vì ${a} × ${b} = ${a*b} nên ${a*b} : ${a} = ${b}.`,f:`Vì ${a} × ${b} = ${a*b} nên ${a*b} : ${a} = ${b+1}.`,why:`${a*b} : ${a} = ${b}.`}))});
T2('tln','th2-41-hinh','TH',41,r=>{const k=r.pick([2,5]),n=r.int(2,4),v=r.pick(TH_VK);return thTLN(`Chia đều số ${TH_VAT[v]} dưới đây cho ${k} bạn. Mỗi bạn được mấy ${TH_VAT[v]}?<br>${thRow(v,k*n)}`,n,`Có ${k*n} ${TH_VAT[v]}; ${k*n} : ${k} = ${n}.`)});
T2('tln','th2-41-nhom','TH',41,r=>{const k=r.pick([2,5]),n=r.int(2,8);return thTLN(`Có ${k*n} bạn, chia thành các nhóm, mỗi nhóm ${k} bạn. Hỏi được mấy nhóm?`,n,`${k*n} : ${k} = ${n} (nhóm).`,'nhóm')});
T2('tl','th2-41-tl','TH',41,r=>{const a=r.pick([2,5]),b=r.int(3,9),k=r.pick([2,5]),n=r.int(2,8);return thTL('Phép chia',[`Từ phép nhân ${a} × ${b} = ${a*b}, viết hai phép chia.`,`Có ${k*n} quyển vở chia đều cho ${k} bạn. Hỏi mỗi bạn được mấy quyển vở?`],
  [`${a*b} : ${a} = ${b}; ${a*b} : ${b} = ${a}.`,['Mỗi bạn được số quyển vở là:',`${k*n} : ${k} = ${n} (quyển)`,`Đáp số: ${n} quyển vở.`]])});

/* ===================== Bài 42: Số bị chia, số chia, thương ===================== */
T2('nlc','th2-42-ten','NB',42,r=>{const b=r.pick([2,5]),q=r.int(2,10),a=b*q,k=r.int(0,2),nm=['Số bị chia','Số chia','Thương'][k],v=[a,b,q][k];if(new Set([a,b,q]).size<3)return T.nlc['th2-42-ten'].gen(r);
  return mkTxt(r,{stem:`Trong phép chia ${a} : ${b} = ${q}, số ${v} được gọi là`,correct:nm,wrongs:['Số bị chia','Số chia','Thương','Tích'].filter(x=>x!==nm),sol:`${a} là số bị chia, ${b} là số chia, ${q} là thương.`,chk:()=>true})});
T2('tln','th2-42-thuong','NB',42,r=>{const b=r.pick([2,5]),q=r.int(2,10);return thTLN(`Số bị chia là ${b*q}, số chia là ${b}. Thương là bao nhiêu?`,q,`${b*q} : ${b} = ${q}.`)});
T2('ds','th2-42-ds','NB',42,r=>{const b=r.pick([2,5]),q=r.pick([3,4,6,7,8,9]),a=b*q;return thDS(r,`Cho phép chia ${a} : ${b} = ${q}. Mỗi câu sau đúng hay sai?`,[{t:`${a} là số bị chia.`,f:`${a} là thương.`,why:`${a} là số bị chia.`},{t:`${b} là số chia.`,f:`${b} là số bị chia.`,why:`${b} là số chia.`},{t:`${q} là thương.`,f:`${q} là số chia.`,why:`${q} là thương.`},{t:`${a} : ${b} cũng được gọi là thương.`,f:`${a} : ${b} được gọi là tích.`,why:`${a} : ${b} cũng gọi là thương.`}])});
T2('nlc','th2-42-tim','TH',42,r=>{const b=r.pick([2,5]),q=r.int(2,10);return thNum(r,{stem:`Thương của ${b*q} và ${b} là`,correct:q,cands:[b*q-b,q+1,q-1,b].filter(v=>v>0),sol:`${b*q} : ${b} = ${q}.`,chk:()=>true})});
T2('tln','th2-42-vd','VD',42,r=>{const b=r.pick([2,5]),q=r.int(2,10);return thTLN(`Một phép chia có số chia là ${b}, thương là ${q}. Số bị chia là bao nhiêu?`,b*q,`Số bị chia bằng số chia nhân với thương: ${b} × ${q} = ${b*q}.`)});
T2('tl','th2-42-tl','TH',42,r=>{let P;do{P=[[r.pick([2,5]),r.int(2,10)],[r.pick([2,5]),r.int(2,10)]]}while(P[0]+''===P[1]+'');return thTL('Số bị chia, số chia, thương',[`Viết phép chia rồi tính thương, biết số bị chia và số chia lần lượt là: ${P[0][0]*P[0][1]} và ${P[0][0]};   ${P[1][0]*P[1][1]} và ${P[1][0]}.`,'Trong mỗi phép chia vừa viết, chỉ ra số bị chia, số chia, thương.'],
  [P.map(([b,q])=>`${b*q} : ${b} = ${q}`).join('; ')+'.',P.map(([b,q])=>`${b*q} là số bị chia, ${b} là số chia, ${q} là thương`).join('; ')+'.'])});

/* ===================== Bài 46: Khối trụ, khối cầu ===================== */
const TH2_TRU=['lon nước ngọt','khúc gỗ tròn','cái trống','hộp sữa bột','cuộn giấy vệ sinh'],TH2_CAU=['quả bóng','quả địa cầu','viên bi','quả bóng bàn'],TH2_KHAC=['hộp bánh','con xúc xắc','viên gạch','bao diêm'];
T2('nlc','th2-46-vat','NB',46,r=>{const tr=r.chance(.5);return mkTxt(r,{stem:`Đồ vật nào dưới đây có dạng ${tr?'khối trụ':'khối cầu'}?`,correct:thCap(r.pick(tr?TH2_TRU:TH2_CAU)),wrongs:[thCap(r.pick(tr?TH2_CAU:TH2_TRU)),...r.shuffle(TH2_KHAC).slice(0,2).map(thCap)],sol:`${thCap((tr?TH2_TRU:TH2_CAU).join(', '))} có dạng ${tr?'khối trụ':'khối cầu'}.`,chk:()=>true})});
const th2Tru=()=>thSvg(60,76,'<ellipse cx="30" cy="62" rx="24" ry="8" fill="#dcdcdc" stroke="#222" stroke-width="1.3"/><rect x="6" y="14" width="48" height="48" fill="#f3f3f3" stroke="none"/><line x1="6" y1="14" x2="6" y2="62" stroke="#222" stroke-width="1.3"/><line x1="54" y1="14" x2="54" y2="62" stroke="#222" stroke-width="1.3"/><ellipse cx="30" cy="14" rx="24" ry="8" fill="#e8e8e8" stroke="#222" stroke-width="1.3"/>','Khối trụ');
const th2Cau=()=>thSvg(64,64,'<circle cx="32" cy="32" r="28" fill="#eeeeee" stroke="#222" stroke-width="1.3"/><ellipse cx="32" cy="32" rx="28" ry="9" fill="none" stroke="#222" stroke-width="0.9" stroke-dasharray="3 3"/>','Khối cầu');
T2('nlc','th2-46-hinh','NB',46,r=>{const k=r.int(0,3),N=['Khối trụ','Khối cầu','Khối lập phương','Khối hộp chữ nhật'],H=[th2Tru(),th2Cau(),thBox(3,3,3),thBox(5,2,3)];
  return mkTxt(r,{stem:`Hình dưới đây là khối gì?<br>${H[k]}`,correct:N[k],wrongs:N.filter((_,i)=>i!==k),sol:`Đó là ${N[k].toLowerCase()}.`,chk:()=>true})});
T2('tln','th2-46-dem','TH',46,r=>{const a=Array.from({length:r.int(5,8)},()=>r.int(0,2)),k=r.int(0,1),c=a.filter(x=>x===k).length,H=[th2Tru(),th2Cau(),thBox(3,3,3)];
  return thTLN(`Có bao nhiêu ${k?'khối cầu':'khối trụ'} trong các hình dưới đây?<br>${a.map(x=>H[x]).join(' ')}`,c,`Đếm các ${k?'khối cầu':'khối trụ'}: có ${c} khối.`)});
T2('ds','th2-46-ds','NB',46,r=>{const a=r.shuffle(TH2_TRU).slice(0,2),b=r.shuffle(TH2_CAU).slice(0,2);return thDS(r,'Mỗi câu sau đúng hay sai?',[...a.map(x=>({t:`${thCap(x)} có dạng khối trụ.`,f:`${thCap(x)} có dạng khối cầu.`,why:`${thCap(x)} có dạng khối trụ.`})),...b.map(x=>({t:`${thCap(x)} có dạng khối cầu.`,f:`${thCap(x)} có dạng khối trụ.`,why:`${thCap(x)} có dạng khối cầu.`}))])});
T2('nlc','th2-46-lan','TH',46,r=>mkTxt(r,{stem:'Đặt trên mặt bàn phẳng, khối nào dễ lăn về mọi phía nhất?',correct:'Khối cầu',wrongs:['Khối trụ','Khối lập phương','Khối hộp chữ nhật'],sol:'Khối cầu tròn đều mọi phía nên lăn được về mọi phía; khối trụ chỉ lăn theo một hướng.',chk:()=>true}));

/* ===================== Bài 48: Đơn vị, chục, trăm, nghìn ===================== */
T2('tln','th2-48-doi','NB',48,r=>{const C=r.pick([['1 chục bằng bao nhiêu đơn vị?',10],['1 trăm bằng bao nhiêu chục?',10],['1 nghìn bằng bao nhiêu trăm?',10],['1 trăm bằng bao nhiêu đơn vị?',100],['10 chục bằng mấy trăm?',1]]);return thTLN(C[0],C[1],'10 đơn vị = 1 chục; 10 chục = 1 trăm = 100 đơn vị; 10 trăm = 1 nghìn.')});
T2('nlc','th2-48-so','NB',48,r=>{const k=r.int(2,9),t=r.chance(.5);return thNum(r,{stem:`${k} ${t?'trăm':'chục'} là`,correct:t?100*k:10*k,cands:t?[10*k,k,100*k+10,k<9?100*k+100:800]:[100*k,k,10*k+1,10*(k+1)],sol:t?`${k} trăm = ${100*k}.`:`${k} chục = ${10*k}.`,chk:()=>true})});
T2('ds','th2-48-ds','NB',48,r=>thDS(r,'Mỗi câu sau đúng hay sai?',r.shuffle([{t:'10 đơn vị = 1 chục',f:'10 đơn vị = 1 trăm',why:'10 đơn vị = 1 chục.'},{t:'10 chục = 1 trăm',f:'10 chục = 1 nghìn',why:'10 chục = 1 trăm.'},{t:'10 trăm = 1 nghìn',f:'100 trăm = 1 nghìn',why:'10 trăm = 1 nghìn.'},{t:'1 trăm = 100 đơn vị',f:'1 trăm = 10 đơn vị',why:'1 trăm = 100 đơn vị.'},{t:'1 nghìn viết là 1\u00a0000',f:'1 nghìn viết là 100',why:'1 nghìn viết là 1\u00a0000.'}]).slice(0,4)));
T2('tln','th2-48-que','TH',48,r=>{const a=r.int(1,9),b=r.int(0,9),c=r.int(0,9);return thTLN(`Có ${a} bó một trăm que tính, ${b} bó một chục que tính và ${c} que tính rời. Hỏi có tất cả bao nhiêu que tính?`,100*a+10*b+c,`${a} trăm, ${b} chục, ${c} đơn vị: ${100*a+10*b+c} que tính.`)});
T2('nlc','th2-48-nghin','TH',48,r=>mkTxt(r,{stem:'10 trăm bằng',correct:'1 nghìn',wrongs:['10 chục','100 đơn vị','1 chục'],sol:'10 trăm = 1 nghìn = 1\u00a0000.',chk:()=>true}));
T2('tl','th2-48-tl','TH',48,r=>{const k=r.int(2,9),m=r.int(2,9);return thTL('Đơn vị, chục, trăm, nghìn',[`Viết số thích hợp vào chỗ chấm: 1 chục = … đơn vị;   1 trăm = … chục;   10 trăm = … nghìn.`,`Viết số: ${k} trăm;   ${m} chục;   ${k} trăm ${m} chục.`],['1 chục = 10 đơn vị; 1 trăm = 10 chục; 10 trăm = 1 nghìn.',`${100*k}; ${10*m}; ${100*k+10*m}.`])});

/* ===================== Bài 49: Các số tròn trăm, tròn chục ===================== */
T2('nlc','th2-49-tron','NB',49,r=>{const t=r.chance(.5),c=t?100*r.int(1,9):10*r.int(11,99);if(!t&&c%100===0)return T.nlc['th2-49-tron'].gen(r);
  const W=t?[100*r.int(1,9)+10*r.int(1,9),100*r.int(1,9)+5,10*r.int(1,9)]:[100*r.int(1,9)+r.int(1,9),100*r.int(1,9)+10*r.int(1,9)+r.int(1,9),100*r.int(1,9)+r.int(1,9)];
  return thNum(r,{stem:`Số nào dưới đây là số tròn ${t?'trăm':'chục'}?`,correct:c,cands:W,sol:t?'Số tròn trăm có chữ số hàng chục và hàng đơn vị đều là 0.':'Số tròn chục có chữ số hàng đơn vị là 0.',chk:()=>true})});
T2('tln','th2-49-tia','TH',49,r=>{const st=r.pick([10,100]),s=st===10?10*r.int(10,94):0,A=[0,1,2,3,4,5].map(i=>s+st*i).filter(v=>v<=1000),h=r.int(1,A.length-2);
  return thTLN(`Viết số tròn ${st===10?'chục':'trăm'} thích hợp vào ô trống trên tia số.<br>${thTia(A,[h])}`,A[h],`Các số tròn ${st===10?'chục':'trăm'} liên tiếp: ${A.join(', ')}.`)});
T2('tln','th2-49-dem','VD',49,r=>{const t=r.int(0,2);if(t===0)return thTLN('Có bao nhiêu số tròn trăm có ba chữ số?',9,'100, 200, …, 900: có 9 số.');
  const h=r.int(1,8);return t===1?thTLN(`Có bao nhiêu số tròn chục từ ${h}00 đến ${h+1}00 (kể cả hai số đó)?`,11,`${h}00, ${h}10, …, ${h}90, ${h+1}00: có 11 số.`):thTLN(`Có bao nhiêu số tròn chục lớn hơn ${h}00 và bé hơn ${h+1}00?`,9,`${h}10, ${h}20, …, ${h}90: có 9 số.`)});
T2('ds','th2-49-ds','NB',49,r=>{const a=100*r.int(1,9),b=10*r.int(11,99),c=100*r.int(1,9)+10*r.int(1,9)+r.int(1,9),d=10*r.int(11,99)+r.int(1,9);if(new Set([a,a+5,b,b+1,c,d]).size<6)return T.ds['th2-49-ds'].gen(r);
  return thDS(r,'Mỗi câu sau đúng hay sai?',[{t:`${a} là số tròn trăm.`,f:`${a+5} là số tròn trăm.`,why:`Số tròn trăm có hai chữ số tận cùng là 0.`},{t:`${b} là số tròn chục.`,f:`${b+1} là số tròn chục.`,why:`Số tròn chục có chữ số hàng đơn vị là 0.`},{t:`${c} không phải là số tròn chục.`,f:`${c} là số tròn chục.`,why:`${c} có chữ số hàng đơn vị khác 0.`},{t:`${d} không phải là số tròn trăm.`,f:`${d} là số tròn trăm.`,why:`${d} có chữ số hàng đơn vị khác 0.`}])});
T2('nlc','th2-49-doc','NB',49,r=>{const n=r.chance(.5)?100*r.int(1,9):10*r.int(11,99);return mkTxt(r,{stem:`Số ${n} đọc là`,correct:thCap(thDoc(n)),wrongs:[n+10,n-10,n+100,n>=200?n-100:n+200,n-20,n-200].filter(v=>v>=100&&v<=999&&v!==n).map(v=>thCap(thDoc(v))),sol:`${n} đọc là “${thDoc(n)}”.`,chk:()=>true})});
T2('tl','th2-49-tl','TH',49,r=>{const h=r.int(1,8);return thTL('Số tròn trăm, tròn chục',['Viết các số tròn trăm từ 100 đến 1 000.',`Viết các số tròn chục từ ${h}00 đến ${h+1}00.`],['100, 200, 300, 400, 500, 600, 700, 800, 900, 1\u00a0000.',Array.from({length:11},(_,i)=>h*100+10*i).map(thN).join(', ')+'.'])});

/* ===================== Bài 50: So sánh các số tròn trăm, tròn chục ===================== */
thSS(2,'th2-50',50,100,990,10);

/* ===================== Bài 51: Số có ba chữ số ===================== */
thDocSo(2,'th2-51',51,100,999);
T2('nlc','th2-51-dac','TH',51,r=>{const C=r.pick([['Số lớn nhất có ba chữ số là',999],['Số bé nhất có ba chữ số là',100],['Số bé nhất có ba chữ số khác nhau là',102],['Số lớn nhất có ba chữ số khác nhau là',987],['Số tròn trăm lớn nhất có ba chữ số là',900],['Số tròn chục bé nhất có ba chữ số là',100]]);
  return thNum(r,{stem:C[0],correct:C[1],cands:[999,100,102,987,900,123,998,101,1000,990].filter(v=>v!==C[1]),sol:`${C[0]} ${C[1]}.`,chk:()=>true})});
T2('nlc','th2-51-lap','VD',51,r=>{const d=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),S=[...d].sort((a,b)=>b-a),big=r.chance(.5),n=big?+S.join(''):+[...S].reverse().join('');
  const W=[+[S[1],S[0],S[2]].join(''),+[S[0],S[2],S[1]].join(''),+[S[2],S[1],S[0]].join(''),+[S[1],S[2],S[0]].join(''),+[S[0],S[1],S[2]].join('')].filter(v=>v!==n);
  return thNum(r,{stem:`Từ ba chữ số ${d.join(', ')}, viết số ${big?'lớn':'bé'} nhất có ba chữ số khác nhau. Số đó là`,correct:n,cands:W,sol:`Xếp các chữ số từ ${big?'lớn đến bé':'bé đến lớn'}: ${n}.`,chk:()=>true})});

/* ===================== Bài 52: Viết số thành tổng các trăm, chục, đơn vị ===================== */
const th2Tg=n=>{const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10;return[h*100,t*10,u].filter(x=>x).join(' + ')};
T2('nlc','th2-52-tong','NB',52,r=>{const n=r.int(101,999),h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10;
  const W=[`${h*100} + ${u*10||10} + ${t}`,`${h} + ${t} + ${u}`,`${h*100} + ${t} + ${u}`,`${h*10} + ${t*10} + ${u}`,`${h*100} + ${t*10+10} + ${u}`,`${h*100+100} + ${t*10} + ${u}`].filter(x=>x.split(' + ').reduce((a,b)=>a+ +b,0)!==n);
  return mkTxt(r,{stem:`${n} = ?`,correct:th2Tg(n),wrongs:W,sol:`${n} gồm ${h} trăm, ${t} chục, ${u} đơn vị: ${n} = ${th2Tg(n)}.`,chk:()=>true})});
T2('tln','th2-52-so','NB',52,r=>{let n;do{n=r.int(101,999)}while(n%10===0&&r.chance(.5));return thTLN(`${th2Tg(n)} = ?`,n,`${th2Tg(n)} = ${n}.`)});
T2('ds','th2-52-ds','NB',52,r=>{const X=[];while(X.length<4){const n=r.int(101,999);if(!X.includes(n)&&n%10&&Math.floor(n/10)%10)X.push(n)}
  return thDS(r,'Mỗi cách viết sau đúng hay sai?',X.map(n=>{const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10;return{t:`${n} = ${th2Tg(n)}`,f:`${n} = ${h*100} + ${u*10} + ${t}`,why:`${n} = ${th2Tg(n)}.`}}).map(o=>o.t===o.f?{...o,f:o.f.replace(/ \+ (\d+)$/,(m,x)=>` + ${+x+1}`)}:o))});
T2('nlc','th2-52-thieu','TH',52,r=>{let n;do{n=r.int(111,999)}while(n%10===0||Math.floor(n/10)%10===0);const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10;
  return thNum(r,{stem:`${n} = ${h*100} + □ + ${u}. Số thích hợp điền vào ô trống là`,correct:t*10,cands:[t,t*100,u*10,(t+1)*10],sol:`${n} gồm ${t} chục, tức là ${t*10}.`,chk:()=>true})});
T2('tln','th2-52-gom','TH',52,r=>{const h=r.int(1,9),u=r.int(1,9),z=r.chance(.5),t=z?0:r.int(1,9),n=100*h+10*t+u;return thTLN(z?`Số gồm ${h} trăm và ${u} đơn vị là số nào?`:`Số gồm ${h} trăm, ${t} chục và ${u} đơn vị là số nào?`,n,`${th2Tg(n)} = ${n}.`)});
T2('tl','th2-52-tl','TH',52,r=>{const X=[r.int(101,999),r.int(101,999)],Y=[r.int(101,999),r.int(101,999)];return thTL('Viết số thành tổng',[`Viết các số sau thành tổng các trăm, chục, đơn vị: ${X.join(';   ')}.`,`Viết số, biết: ${Y.map(th2Tg).join(';   ')}.`],
  [X.map(n=>`${n} = ${th2Tg(n)}`).join('; ')+'.',Y.map(n=>`${th2Tg(n)} = ${n}`).join('; ')+'.'])});

/* ===================== Bài 53: So sánh các số có ba chữ số ===================== */
thSS(2,'th2-53',53,100,999);

/* ===================== Bài 55: Đề-xi-mét. Mét. Ki-lô-mét ===================== */
T2('tln','th2-55-doi','NB',55,r=>{const C=r.pick([['1 dm = … cm',10,'cm'],['1 m = … dm',10,'dm'],['1 m = … cm',100,'cm'],['1 km = … m',1000,'m']]);return thTLN(`Số thích hợp điền vào chỗ chấm: ${C[0]}`,C[1],'1 dm = 10 cm; 1 m = 10 dm = 100 cm; 1 km = 1 000 m.')});
T2('tln','th2-55-doi2','TH',55,r=>{const k=r.int(2,9),t=r.int(0,2);const C=[[`${k} dm = … cm`,10*k,`${k} dm = ${10*k} cm vì 1 dm = 10 cm.`],[`${k} m = … dm`,10*k,`${k} m = ${10*k} dm vì 1 m = 10 dm.`],[`${10*k} cm = … dm`,k,`${10*k} cm = ${k} dm vì 10 cm = 1 dm.`]][t];return thTLN(`Số thích hợp điền vào chỗ chấm: ${C[0]}`,C[1],C[2])});
const TH2_DV=[['Cột cờ ở sân trường cao khoảng 10 …','m'],['Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 100 …','km'],['Chiếc bút chì dài khoảng 15 …','cm'],['Gang tay của em dài khoảng 1 …','dm'],['Chiếc bàn học dài khoảng 1 …','m'],['Quyển sách Toán dày khoảng 1 …','cm']];
T2('nlc','th2-55-chon','TH',55,r=>{const [s,c]=r.pick(TH2_DV);return mkTxt(r,{stem:`Chọn đơn vị thích hợp: ${s}`,correct:c,wrongs:['cm','dm','m','km'].filter(x=>x!==c),sol:`${s.replace('…',c)}.`,chk:()=>true})});
T2('tln','th2-55-cong','NB',55,r=>{const u=r.pick(['dm','m','km']),pl=r.chance(.5),a=r.int(5,60),b=r.int(2,pl?39:a-1);return thTLN(`Tính: ${a} ${u} ${pl?'+':'−'} ${b} ${u} = ?`,pl?a+b:a-b,`${a} ${pl?'+':'−'} ${b} = ${pl?a+b:a-b}, viết ${pl?a+b:a-b} ${u}.`,u)});
T2('nlc','th2-55-ss','TH',55,r=>{const C=r.pick([[1,'m',90,'cm','&gt;'],[1,'dm',10,'cm','='],[5,'dm',45,'cm','&gt;'],[1,'m',10,'dm','='],[3,'dm',40,'cm','&lt;'],[1,'km',900,'m','&gt;']]),[a,u,b,v,s]=C,o=['&gt;','&lt;','='].filter(x=>x!==s);
  return mkTxt(r,{stem:'Cách so sánh nào dưới đây đúng?',correct:`${a} ${u} ${s} ${b} ${v}`,wrongs:[`${a} ${u} ${o[0]} ${b} ${v}`,`${a} ${u} ${o[1]} ${b} ${v}`,`${b} ${v} ${s} ${a} ${u}`].filter(x=>!(s==='='&&x.startsWith(`${b} ${v}`))).concat(s==='='?[`${a} ${u} = ${b+10} ${v}`]:[]),sol:`Đổi về cùng đơn vị rồi so sánh: ${a} ${u} ${s} ${b} ${v}.`,chk:()=>true})});
T2('ds','th2-55-ds','TH',55,r=>{const k=r.int(2,9),a=r.int(10,50),b=r.int(2,9);return thDS(r,'Mỗi câu sau đúng hay sai?',[{t:'1 m = 100 cm',f:'1 m = 10 cm',why:'1 m = 100 cm.'},{t:`${k} dm = ${10*k} cm`,f:`${k} dm = ${k} cm`,why:`1 dm = 10 cm nên ${k} dm = ${10*k} cm.`},{t:`${a} km + ${b} km = ${a+b} km`,f:`${a} km + ${b} km = ${a+b+1} km`,why:`${a} + ${b} = ${a+b}.`},{t:'1 km = 1 000 m',f:'1 km = 100 m',why:'1 km = 1 000 m.'}])});
T2('tln','th2-55-lv','TH',55,r=>{const a=r.int(5,9),b=r.int(1,a-1),t=r.chance(.5);return t?thTLN(`Một sợi dây dài ${a} dm. Bố cắt đi ${b} dm. Hỏi sợi dây còn lại dài bao nhiêu đề-xi-mét?`,a-b,`${a} − ${b} = ${a-b} (dm).`,'dm')
  :thTLN(`Quãng đường từ nhà Mai đến chợ dài ${a} km, từ chợ đến trường dài ${b} km. Hỏi quãng đường từ nhà Mai đi qua chợ đến trường dài bao nhiêu ki-lô-mét?`,a+b,`${a} + ${b} = ${a+b} (km).`,'km')});
T2('tl','th2-55-tl','VD',55,r=>{const k=r.int(2,9),m=r.int(2,9),a=r.int(20,60),b=r.int(5,19);return thTL('Đơn vị đo độ dài',[`Số thích hợp điền vào chỗ chấm: ${k} dm = … cm;   ${m} m = … dm;   1 m = … cm.`,`Cây cau cao ${a} dm, cây chuối thấp hơn cây cau ${b} dm. Hỏi cây chuối cao bao nhiêu đề-xi-mét?`],
  [`${k} dm = ${10*k} cm; ${m} m = ${10*m} dm; 1 m = 100 cm.`,['Cây chuối cao số đề-xi-mét là:',`${a} − ${b} = ${a-b} (dm)`,`Đáp số: ${a-b} dm.`]])});

/* ===================== Bài 56: Giới thiệu tiền Việt Nam ===================== */
const TH2_TIEN=[100,200,500,1000];
const th2D=v=>`${thN(v)} đồng`;
T2('nlc','th2-56-to','NB',56,r=>{const big=r.chance(.5),c=big?1000:100;return mkTxt(r,{stem:`Trong các tờ tiền 100 đồng, 200 đồng, 500 đồng, 1\u00a0000 đồng, tờ tiền có giá trị ${big?'lớn':'bé'} nhất là`,correct:`Tờ ${th2D(c)}`,wrongs:TH2_TIEN.filter(x=>x!==c).map(x=>`Tờ ${th2D(x)}`),sol:`So sánh 100 &lt; 200 &lt; 500 &lt; 1\u00a0000.`,chk:()=>true})});
T2('tln','th2-56-tong','TH',56,r=>{for(;;){const a=r.int(0,1),b=r.int(0,3),c=r.int(1,4),s=500*a+200*b+100*c;if(s>1000||a+b===0)continue;const X=r.pick(TH_TEN),P=[a?`${a} tờ 500 đồng`:'',b?`${b} tờ 200 đồng`:'',`${c} tờ 100 đồng`].filter(Boolean);
  return thTLN(`${X} có ${P.join(', ')}. Hỏi ${X} có tất cả bao nhiêu tiền?`,s,`${[a?500*a:0,b?200*b:0,100*c].filter(Boolean).join(' + ')} = ${s} (đồng).`,'đồng')}});
T2('tln','th2-56-doi','TH',56,r=>{const C=r.pick([[1000,500],[200,100],[1000,200],[500,100],[1000,100]]);return thTLN(`Đổi 1 tờ ${th2D(C[0])} được bao nhiêu tờ ${th2D(C[1])}?`,C[0]/C[1],`${Array(C[0]/C[1]).fill(thN(C[1])).join(' + ')} = ${thN(C[0])}.`,'tờ')});
T2('tln','th2-56-tra','VD',56,r=>{const p=100*r.int(2,9),V=r.pick(['một cái bút chì','một quyển vở','một cái thước kẻ','một gói kẹo']);return thTLN(`Mai mua ${V} giá ${p} đồng và đưa cho cô bán hàng tờ 1\u00a0000 đồng. Hỏi cô bán hàng trả lại Mai bao nhiêu tiền?`,1000-p,`1\u00a0000 − ${p} = ${1000-p} (đồng).`,'đồng')});
T2('ds','th2-56-ds','TH',56,r=>thDS(r,'Mỗi câu sau đúng hay sai?',r.shuffle([{t:'Hai tờ 500 đồng bằng một tờ 1\u00a0000 đồng.',f:'Hai tờ 200 đồng bằng một tờ 1\u00a0000 đồng.',why:'500 + 500 = 1\u00a0000.'},{t:'Tờ 200 đồng có giá trị lớn hơn tờ 100 đồng.',f:'Tờ 200 đồng có giá trị bé hơn tờ 100 đồng.',why:'200 &gt; 100.'},{t:'Năm tờ 100 đồng bằng một tờ 500 đồng.',f:'Năm tờ 100 đồng bằng một tờ 1\u00a0000 đồng.',why:'100 × 5 = 500.'},{t:'Một tờ 500 đồng và hai tờ 200 đồng là 900 đồng.',f:'Một tờ 500 đồng và hai tờ 200 đồng là 700 đồng.',why:'500 + 200 + 200 = 900.'},{t:'Năm tờ 200 đồng bằng một tờ 1\u00a0000 đồng.',f:'Bốn tờ 200 đồng bằng một tờ 1\u00a0000 đồng.',why:'200 × 5 = 1\u00a0000.'}]).slice(0,4)));
T2('nlc','th2-56-mua','TH',56,r=>{const m=100*r.int(4,8),X=r.pick(TH_TEN),G=[['Bút chì',m-100*r.int(1,3)],['Hộp màu',m+100*r.int(1,2)],['Quyển truyện',Math.min(1000,m+100*r.int(3,4))],['Cái kéo',1000]];
  return mkTxt(r,{stem:`${X} có ${m} đồng. ${X} đủ tiền mua món đồ nào dưới đây?`,correct:`${G[0][0]} giá ${th2D(G[0][1])}`,wrongs:G.slice(1).map(([a,b])=>`${a} giá ${th2D(b)}`),sol:`Chỉ có ${G[0][0].toLowerCase()} giá ${G[0][1]} đồng không quá ${m} đồng.`,chk:()=>G.slice(1).every(g=>g[1]>m)&&G[0][1]<=m})});

/* ===================== Bài 57: Thực hành và trải nghiệm đo độ dài ===================== */
const TH2_UOC2=[['Chiều cao cửa ra vào lớp học khoảng','2 m',['2 cm','2 km','20 m']],['Chiều dài bảng lớp khoảng','3 m',['3 cm','3 km','30 m']],['Bước chân của em dài khoảng','4 dm',['4 m','4 km','4 cm']],['Chiếc bút mực dài khoảng','14 cm',['14 m','14 km','14 dm']],['Quãng đường em đi bộ trong 1 giờ khoảng','4 km',['4 m','4 cm','40 km']]];
T2('nlc','th2-57-uoc','TH',57,r=>{const [s,c,w]=r.pick(TH2_UOC2);return mkTxt(r,{stem:s,correct:c,wrongs:w,sol:`${s} ${c}.`,chk:()=>true})});
T2('tln','th2-57-dm','TH',57,r=>{const k=r.int(2,9);return thTLN(`Em đo băng giấy được ${10*k} cm. Băng giấy dài bao nhiêu đề-xi-mét?`,k,`${10*k} cm = ${k} dm vì 10 cm = 1 dm.`,'dm')});
T2('nlc','th2-57-do','NB',57,r=>{const C=r.pick([['Để đo chiều dài sân trường, nên dùng','thước dây (đo theo mét)',['thước kẻ 20 cm','gang tay','đốt ngón tay']],['Để đo chiều dài quyển vở, nên dùng','thước kẻ có vạch xăng-ti-mét',['thước dây 50 m','bước chân','sải tay']]]);
  return mkTxt(r,{stem:C[0],correct:thCap(C[1]),wrongs:C[2].map(thCap),sol:`${C[0]} ${C[1]}.`,chk:()=>true})});

/* ===================== Bài 59 – 62: Cộng, trừ trong phạm vi 1000 ===================== */
thAri(2,'th2-59',59,r=>{const a=r.int(100,899),b=r.chance(.3)?r.int(1,99):r.int(100,999-a);return[a,'+',b]},{max:999,ok:(a,op,b)=>!thNho(a,op,b),dat:true});
thAri(2,'th2-60',60,r=>{const a=r.int(100,899),b=r.chance(.3)?r.int(10,99):r.int(100,999-a);return[a,'+',b]},{max:1000,ok:(a,op,b)=>thNho(a,op,b),dat:true});
thAri(2,'th2-61',61,r=>{const a=r.int(200,999),b=r.chance(.3)?r.int(1,99):r.int(100,a);return[a,'−',b]},{max:999,ok:(a,op,b)=>!thNho(a,op,b),dat:true});
thAri(2,'th2-62',62,r=>{const a=r.int(200,999),b=r.chance(.3)?r.int(10,99):r.int(100,a-1);return[a,'−',b]},{max:999,ok:(a,op,b)=>thNho(a,op,b),dat:true});

/* ===================== Bài 64: Thu thập, phân loại, kiểm đếm số liệu ===================== */
const TH2_DL=[{q:'loại quả yêu thích của các bạn lớp 2A',h:'Loại quả',cats:['Cam','Xoài','Chuối','Dưa hấu'],u:'bạn'},{q:'số con vật trong vườn nhà bà',h:'Con vật',cats:['Gà','Vịt','Ngan','Ngỗng'],u:'con'},{q:'màu sắc yêu thích của các bạn tổ 1 và tổ 2',h:'Màu',cats:['Đỏ','Xanh','Vàng','Tím'],u:'bạn'},{q:'số cây trong vườn trường',h:'Loại cây',cats:['Cây bàng','Cây phượng','Cây xà cừ','Cây sấu'],u:'cây'}];
const th2Data=(r,lo,hi)=>{const D=r.pick(TH2_DL);for(;;){const v=D.cats.map(()=>r.int(lo,hi));if(new Set(v).size===v.length)return{...D,v}}};
/* chấm tròn xếp theo nhóm 5: SGK lớp 2 đếm bằng hình, chưa dùng dấu gạch kiểm đếm (đối chiếu 23/12/2026) */
const th2Gach=n=>{let s='',x=9;for(let i=0;i<n;i++){s+=`<circle cx="${x}" cy="11" r="5" fill="#2f7fbf"/>`;x+=13+(i%5===4?8:0)}return thSvg(x,22,s,n+' chấm tròn')};
const th2KD=D=>thTab([D.h,'Kiểm đếm','Số '+D.u],D.cats.map((c,i)=>[c,th2Gach(D.v[i]),'…']));
const th2BD=D=>thTab([D.h,'Số '+D.u],D.cats.map((c,i)=>[c,String(D.v[i])]));
T2('nlc','th2-64-nhieu','NB',64,r=>{const D=th2Data(r,2,12),big=r.chance(.5),j=D.v.indexOf(big?Math.max(...D.v):Math.min(...D.v));
  return mkTxt(r,{stem:`Bảng sau cho biết ${D.q}:${th2BD(D)}${D.h} nào có ${big?'nhiều':'ít'} ${D.u} nhất?`,correct:D.cats[j],wrongs:D.cats.filter((_,i)=>i!==j),sol:`So sánh ${D.v.join(', ')}: ${D.cats[j].toLowerCase()} có ${big?'nhiều':'ít'} nhất (${D.v[j]}).`,chk:()=>true})});
T2('tln','th2-64-kd','NB',64,r=>{const D=th2Data(r,3,14),k=r.int(0,3);return thTLN(`Bảng kiểm đếm ${D.q} (mỗi chấm tròn là 1 ${D.u}):${th2KD(D)}Có bao nhiêu ${D.u} ở dòng “${D.cats[k]}”?`,D.v[k],`Đếm số chấm tròn ở dòng ${D.cats[k]}: ${D.v[k]}.`,D.u)});
T2('tln','th2-64-hon','TH',64,r=>{const D=th2Data(r,2,15),[i,j]=r.shuffle([0,1,2,3]).slice(0,2),[x,y]=D.v[i]>D.v[j]?[i,j]:[j,i];
  return thTLN(`Bảng sau cho biết ${D.q}:${th2BD(D)}Theo bảng, “${D.cats[x]}” nhiều hơn “${D.cats[y]}” bao nhiêu ${D.u}?`,D.v[x]-D.v[y],`${D.v[x]} − ${D.v[y]} = ${D.v[x]-D.v[y]} (${D.u}).`,D.u)});
T2('tln','th2-64-tong','TH',64,r=>{const D=th2Data(r,2,12),s=D.v.reduce((a,b)=>a+b,0);return thTLN(`Bảng sau cho biết ${D.q}:${th2BD(D)}Có tất cả bao nhiêu ${D.u}?`,s,`${D.v.join(' + ')} = ${s} (${D.u}).`,D.u)});
T2('ds','th2-64-ds','TH',64,r=>{const D=th2Data(r,2,12),s=D.v.reduce((a,b)=>a+b,0),mx=D.v.indexOf(Math.max(...D.v)),mn=D.v.indexOf(Math.min(...D.v));
  return thDS(r,`Bảng sau cho biết ${D.q}:${th2BD(D)}Mỗi câu sau đúng hay sai?`,[{t:`${D.cats[mx]} có nhiều ${D.u} nhất.`,f:`${D.cats[mn]} có nhiều ${D.u} nhất.`,why:`${D.cats[mx]}: ${D.v[mx]} là số lớn nhất.`},{t:`Có tất cả ${s} ${D.u}.`,f:`Có tất cả ${s+2} ${D.u}.`,why:`${D.v.join(' + ')} = ${s}.`},
    {t:`${D.cats[0]} có ${D.v[0]} ${D.u}.`,f:`${D.cats[0]} có ${D.v[0]+1} ${D.u}.`,why:`Dòng ${D.cats[0]} ghi ${D.v[0]}.`},{t:`${D.cats[mn]} có ít ${D.u} nhất.`,f:`${D.cats[mx]} có ít ${D.u} nhất.`,why:`${D.v[mn]} là số bé nhất.`}])});
T2('tln','th2-64-pl','TH',64,r=>{const Q=r.shuffle(['quả cam','quả chuối','quả xoài','quả ổi','quả táo']).slice(0,r.int(2,4)),V=r.shuffle(['thước kẻ','bút chì','quyển vở','cục tẩy','hộp bút']).slice(0,r.int(2,4)),A=r.shuffle([...Q,...V]),k=r.chance(.5);
  return thTLN(`Có các đồ vật: ${A.join(', ')}. Phân loại thành hai nhóm: các loại quả và đồ dùng học tập. Nhóm ${k?'các loại quả':'đồ dùng học tập'} có bao nhiêu thứ?`,k?Q.length:V.length,`${k?'Các loại quả':'Đồ dùng học tập'}: ${(k?Q:V).join(', ')}. Có ${(k?Q:V).length} thứ.`)});
T2('tl','th2-64-tl','VD',64,r=>{const D=th2Data(r,3,12),mx=D.v.indexOf(Math.max(...D.v)),mn=D.v.indexOf(Math.min(...D.v));
  return thTL('Kiểm đếm số liệu',[`Bảng kiểm đếm ${D.q} (mỗi chấm tròn là 1 ${D.u}):${th2KD(D)}Viết số thích hợp vào cột “Số ${D.u}”.`,`${D.h} nào có nhiều ${D.u} nhất? ${D.h} nào có ít ${D.u} nhất? Chênh lệch bao nhiêu ${D.u}?`],
    [D.cats.map((c,i)=>`${c}: ${D.v[i]}`).join('; ')+'.',`Nhiều nhất: ${D.cats[mx]} (${D.v[mx]}); ít nhất: ${D.cats[mn]} (${D.v[mn]}); ${D.v[mx]} − ${D.v[mn]} = ${D.v[mx]-D.v[mn]} (${D.u}).`])});

/* ===================== Bài 65: Biểu đồ tranh ===================== */
const th2BDT=(cats,v,k,lab)=>`<div class="thbdt"><b>${lab}</b>${thTab(['',''],cats.map((c,i)=>[c,thRow(k,v[i])]))}<i>Mỗi ${TH_VAT[k]} là 1 ${'phiếu bình chọn'}.</i></div>`.replace('<tr><th></th><th></th></tr>','');
const TH2_BDT=[{lab:'Số phiếu bình chọn con vật em yêu thích',cats:['Mèo','Chó','Thỏ','Cá vàng']},{lab:'Số phiếu bình chọn môn thể thao em yêu thích',cats:['Bóng đá','Cầu lông','Bơi','Đá cầu']},{lab:'Số phiếu bình chọn món ăn sáng em yêu thích',cats:['Phở','Bánh mì','Xôi','Cháo']}];
const th2P=r=>{const D=r.pick(TH2_BDT),k=r.pick(TH_VK);for(;;){const v=D.cats.map(()=>r.int(2,8));if(new Set(v).size===4)return{...D,v,k,h:th2BDT(D.cats,v,k,D.lab)}}};
T2('nlc','th2-65-nhieu','NB',65,r=>{const D=th2P(r),big=r.chance(.5),j=D.v.indexOf(big?Math.max(...D.v):Math.min(...D.v));return mkTxt(r,{stem:`Quan sát biểu đồ tranh:${D.h}Lựa chọn nào được ${big?'nhiều':'ít'} phiếu bình chọn nhất?`,correct:D.cats[j],wrongs:D.cats.filter((_,i)=>i!==j),sol:`Đếm: ${D.cats.map((c,i)=>`${c} ${D.v[i]}`).join(', ')}.`,chk:()=>true})});
T2('tln','th2-65-dem','NB',65,r=>{const D=th2P(r),k=r.int(0,3);return thTLN(`Quan sát biểu đồ tranh:${D.h}“${D.cats[k]}” được bao nhiêu phiếu bình chọn?`,D.v[k],`Đếm số hình ở dòng ${D.cats[k]}: ${D.v[k]}.`,'phiếu')});
T2('tln','th2-65-hon','TH',65,r=>{const D=th2P(r),[i,j]=r.shuffle([0,1,2,3]).slice(0,2),[x,y]=D.v[i]>D.v[j]?[i,j]:[j,i];return thTLN(`Quan sát biểu đồ tranh:${D.h}“${D.cats[x]}” được nhiều hơn “${D.cats[y]}” bao nhiêu phiếu?`,D.v[x]-D.v[y],`${D.v[x]} − ${D.v[y]} = ${D.v[x]-D.v[y]} (phiếu).`,'phiếu')});
T2('tln','th2-65-tong','TH',65,r=>{const D=th2P(r),s=D.v.reduce((a,b)=>a+b,0);return thTLN(`Quan sát biểu đồ tranh:${D.h}Có tất cả bao nhiêu phiếu bình chọn?`,s,`${D.v.join(' + ')} = ${s} (phiếu).`,'phiếu')});
T2('ds','th2-65-ds','TH',65,r=>{const D=th2P(r),s=D.v.reduce((a,b)=>a+b,0),mx=D.v.indexOf(Math.max(...D.v)),[i,j]=[0,1];
  return thDS(r,`Quan sát biểu đồ tranh:${D.h}Mỗi câu sau đúng hay sai?`,[{t:`“${D.cats[mx]}” được nhiều phiếu nhất.`,f:`“${D.cats[(mx+1)%4]}” được nhiều phiếu nhất.`,why:`${D.cats[mx]}: ${D.v[mx]} phiếu.`},{t:`Có tất cả ${s} phiếu.`,f:`Có tất cả ${s+1} phiếu.`,why:`${D.v.join(' + ')} = ${s}.`},
    {t:`“${D.cats[2]}” được ${D.v[2]} phiếu.`,f:`“${D.cats[2]}” được ${D.v[2]+1} phiếu.`,why:`Dòng ${D.cats[2]} có ${D.v[2]} hình.`},{t:`“${D.cats[i]}” được ${D.v[i]>D.v[j]?'nhiều':'ít'} phiếu hơn “${D.cats[j]}”.`,f:`“${D.cats[i]}” được ${D.v[i]>D.v[j]?'ít':'nhiều'} phiếu hơn “${D.cats[j]}”.`,why:`${D.v[i]} và ${D.v[j]}.`}])});
T2('tl','th2-65-tl','VD',65,r=>{const D=th2P(r),mx=D.v.indexOf(Math.max(...D.v)),mn=D.v.indexOf(Math.min(...D.v)),s=D.v.reduce((a,b)=>a+b,0);
  return thTL('Biểu đồ tranh',[`Quan sát biểu đồ tranh:${D.h}Mỗi lựa chọn được bao nhiêu phiếu?`,'Lựa chọn nào được nhiều phiếu nhất, ít phiếu nhất? Có tất cả bao nhiêu phiếu?'],
    [D.cats.map((c,i)=>`${c}: ${D.v[i]}`).join('; ')+'.',`Nhiều nhất: ${D.cats[mx]}; ít nhất: ${D.cats[mn]}; tất cả: ${D.v.join(' + ')} = ${s} phiếu.`])});

/* ===================== Bài 66: Chắc chắn, có thể, không thể ===================== */
const TH2_KN={cc:['Lấy từ hộp thứ nhất được bi đỏ','Lấy từ hộp thứ hai được bi đỏ hoặc bi xanh'],ct:['Lấy từ hộp thứ hai được bi đỏ','Lấy từ hộp thứ hai được bi xanh'],kt:['Lấy từ hộp thứ nhất được bi xanh','Lấy từ hộp thứ hai được bi vàng','Lấy từ hộp thứ nhất được bi vàng']};
const TH2_KNH='Hộp thứ nhất chỉ có bi đỏ. Hộp thứ hai có cả bi đỏ và bi xanh. Lấy ra một viên bi (không nhìn vào hộp).';
const TH2_KNT={cc:'chắc chắn',ct:'có thể',kt:'không thể'},TH2_KNH2={cc:'chắc chắn xảy ra',ct:'có thể xảy ra nhưng không chắc chắn',kt:'không thể xảy ra'};
T2('nlc','th2-66-kn','TH',66,r=>{const k=r.pick(['cc','ct','kt']),o=['cc','ct','kt'].filter(x=>x!==k),W=r.shuffle([...TH2_KN[o[0]],...TH2_KN[o[1]]]).slice(0,3);
  return mkTxt(r,{stem:`${TH2_KNH} Sự việc nào ${TH2_KNH2[k]}?`,correct:r.pick(TH2_KN[k]),wrongs:W,sol:`Hộp thứ nhất chỉ có bi đỏ nên chắc chắn lấy được bi đỏ, không thể lấy được bi xanh; hộp thứ hai có thể lấy được bi đỏ hoặc bi xanh, không thể lấy được bi vàng.`,chk:()=>true})});
T2('ds','th2-66-ds','TH',66,r=>{const ks=r.shuffle([['cc',0],['cc',1],['ct',0],['ct',1],['kt',0],['kt',1],['kt',2]]).slice(0,4);
  return thDS(r,`${TH2_KNH} Mỗi câu sau đúng hay sai?`,ks.map(([k,i])=>{const w=k==='cc'?'kt':r.pick(['cc','ct','kt'].filter(x=>x!==k));return{t:`“${TH2_KN[k][i]}” là sự việc ${TH2_KNT[k]} xảy ra.`,f:`“${TH2_KN[k][i]}” là sự việc ${TH2_KNT[w]} xảy ra.`,why:`Đây là sự việc ${TH2_KNT[k]} xảy ra.`}}))});
T2('ds','th2-66-xx','NB',66,r=>{const n=r.int(1,6);return thDS(r,'Gieo một con xúc xắc có 6 mặt (từ 1 chấm đến 6 chấm). Mỗi câu sau đúng hay sai?',r.shuffle([{t:'Không thể xuất hiện mặt 7 chấm.',f:'Có thể xuất hiện mặt 7 chấm.',why:'Xúc xắc chỉ có từ 1 đến 6 chấm.'},{t:`Có thể xuất hiện mặt ${n} chấm.`,f:`Chắc chắn xuất hiện mặt ${n} chấm.`,why:`Mặt ${n} chấm có thể xuất hiện hoặc không.`},{t:'Chắc chắn xuất hiện mặt có số chấm bé hơn 7.',f:'Không thể xuất hiện mặt có số chấm bé hơn 7.',why:'Mọi mặt đều có số chấm bé hơn 7.'},{t:'Không thể xuất hiện mặt 0 chấm.',f:'Chắc chắn xuất hiện mặt 0 chấm.',why:'Không có mặt nào 0 chấm.'},{t:'Có thể xuất hiện mặt có số chấm là số chẵn.',f:'Không thể xuất hiện mặt có số chấm là số chẵn.',why:'Có các mặt 2, 4, 6 chấm.'}]).slice(0,4))});
T2('tl','th2-66-tl','TH',66,r=>{const a=r.int(3,8);return thTL('Chắc chắn, có thể, không thể',[`Trong túi có ${a} quả bóng màu xanh, không có quả bóng nào màu khác. Lấy ra một quả bóng. Dùng từ “chắc chắn”, “có thể” hoặc “không thể” để nói về việc lấy được quả bóng màu xanh, màu đỏ.`,'Bỏ thêm vào túi 2 quả bóng màu đỏ rồi lấy ra một quả bóng. Khi đó việc lấy được quả bóng màu đỏ là chắc chắn, có thể hay không thể?'],
  ['Chắc chắn lấy được bóng xanh; không thể lấy được bóng đỏ.','Có thể lấy được bóng đỏ.'])});

/* ===================== Bài 67: Thực hành thu thập, phân loại, kiểm đếm số liệu ===================== */
T2('tln','th2-67-dem','TH',67,r=>{const s=r.shuffle(['đỏ','xanh','vàng']),n=Array.from({length:r.int(8,12)},()=>r.pick(s)),k=r.pick(s),c=n.filter(x=>x===k).length;
  return thTLN(`Tổ em ghi lại màu áo của các bạn: ${n.join(', ')}. Có bao nhiêu bạn mặc áo màu ${k}?`,c,`Đếm các lần ghi “${k}”: ${c} bạn.`,'bạn')});
T2('nlc','th2-67-gach','NB',67,r=>{const n=r.int(6,14);return thNum(r,{stem:`Mỗi chấm tròn là 1 bạn. Hàng chấm tròn ${th2Gach(n)} cho biết có bao nhiêu bạn?`,correct:n,cands:[n+1,n-1,n+5,n-5].filter(v=>v>0),sol:`Mỗi nhóm đủ có 5 chấm tròn; đếm được ${n}.`,chk:()=>true})});

/* ===================== Bổ sung: mỗi bài ít nhất 10 dạng (phiếu 10 câu không lặp dạng) ===================== */
/* Bài 2 */
T2('nlc','th2-2-ba','TH',2,r=>{const n=r.int(11,97),L=a=>a.join(', ');return mkTxt(r,{stem:'Dãy nào gồm ba số liên tiếp (số sau hơn số trước 1 đơn vị)?',correct:L([n,n+1,n+2]),wrongs:[L([n,n+2,n+4]),L([n+1,n,n+2]),L([n,n+1,n+3])],sol:`${n}, ${n+1}, ${n+2}: mỗi số hơn số liền trước 1 đơn vị.`,chk:()=>true})});
T2('tln','th2-2-hai','TH',2,r=>{const n=r.int(12,97),s=r.chance(.5);return thTLN(`Số liền ${s?'sau':'trước'} của số liền ${s?'sau':'trước'} của ${n} là số nào?`,s?n+2:n-2,`Số liền ${s?'sau':'trước'} của ${n} là ${s?n+1:n-1}; số liền ${s?'sau':'trước'} của ${s?n+1:n-1} là ${s?n+2:n-2}.`)});
/* Bài 3 */
T2('nlc','th2-3-pt','TH',3,r=>{const [a,b]=th2Pair(r,30,99,'−',false),c=a-b;return mkTxt(r,{stem:`Phép tính có số bị trừ là ${a}, số trừ là ${b} là`,correct:`${a} − ${b} = ${c}`,wrongs:[a+b<=100?`${a} + ${b} = ${a+b}`:`${a} − ${b} = ${c+10}`,`${a} − ${b} = ${c+1}`,`${a} − ${c} = ${b}`,`${a} − ${b} = ${c-1}`],sol:`Số bị trừ ${a}, số trừ ${b}: ${a} − ${b} = ${c}.`,chk:()=>true})});
T2('tln','th2-3-st','VD',3,r=>{const [a,b]=th2Pair(r,30,99,'−',false),c=a-b;return thTLN(`Số bị trừ là ${a}, hiệu là ${c}. Số trừ là bao nhiêu?`,b,`${a} − ${b} = ${c} nên số trừ là ${a} − ${c} = ${b}.`)});
/* Bài 4 */
T2('tln','th2-4-them','TH',4,r=>{const a=r.int(20,80),b=r.int(2,9);if(a%10+b>9)return T.tln['th2-4-them'].gen(r);return thTLN(`Số nào hơn ${a} là ${b} đơn vị?`,a+b,`${a} + ${b} = ${a+b}.`)});
T2('tln','th2-4-bot','TH',4,r=>{const a=r.int(20,99),b=r.int(2,9);if(a%10<b)return T.tln['th2-4-bot'].gen(r);return thTLN(`Số nào kém ${a} là ${b} đơn vị?`,a-b,`${a} − ${b} = ${a-b}.`)});
T2('tln','th2-4-kemlv','TH',4,r=>{const [a,b]=th2Pair(r,20,99,'−',false),[X,Y]=thTen(r),O=thDo(r);return thTLN(`${X} có ${b} ${O.d}, ${Y} có ${a} ${O.d}. Hỏi ${X} có ít hơn ${Y} bao nhiêu ${O.d}?`,a-b,`${a} − ${b} = ${a-b} (${O.u}).`,O.u)});
/* Bài 9 */
T2('nlc','th2-9-bot2','NB',9,r=>{const a=r.int(11,19),b=r.int(2,9);if(a%10<b)return T.nlc['th2-9-bot2'].gen(r);return thNum(r,{stem:`Trên cành có ${a} con chim, sau đó ${b} con chim bay đi. Hỏi trên cành còn lại bao nhiêu con chim?`,correct:a-b,cands:[a+b,a-b+1,a-b-1,b],f:v=>`${v} con`,sol:`${a} − ${b} = ${a-b} (con).`,chk:()=>true})});
T2('nlc','th2-9-chon','TH',9,r=>{const c=r.chance(.5),[X]=thTen(r,1),A=[`${X} có 8 quyển vở, mẹ mua thêm 5 quyển. Hỏi ${X} có tất cả bao nhiêu quyển vở?`,'Trong lồng có 9 con gà, có thêm 4 con gà được thả vào. Hỏi trong lồng có bao nhiêu con gà?','Lớp em trồng được 7 cây, lớp bạn trồng được 6 cây. Hỏi cả hai lớp trồng được bao nhiêu cây?'],
  B=[`${X} có 15 quả bóng, ${X} cho bạn 6 quả. Hỏi ${X} còn lại bao nhiêu quả bóng?`,'Trên bàn có 12 cái cốc, có 4 cái cốc bị vỡ. Hỏi còn lại bao nhiêu cái cốc?','Bến xe có 16 ô tô, 7 ô tô rời bến. Hỏi bến xe còn lại bao nhiêu ô tô?','Rổ có 13 quả cam, mẹ lấy ra 5 quả. Hỏi trong rổ còn bao nhiêu quả cam?'];
  return mkTxt(r,{stem:`Bài toán nào dưới đây giải bằng phép ${c?'cộng':'trừ'}?`,correct:r.pick(c?A:B),wrongs:r.shuffle(c?B:A).slice(0,3),sol:c?'Thêm vào, gộp lại thì làm phép cộng.':'Bớt đi, lấy ra, còn lại thì làm phép trừ.',chk:()=>true})});
T2('tln','th2-9-o','VD',9,r=>{const a=r.int(5,12),b=r.int(2,8),O=thDo(r),[X]=thTen(r,1);if(a+b>20)return T.tln['th2-9-o'].gen(r);return thTLN(`${X} có ${a} ${O.d}. Mẹ cho ${X} thêm một số ${O.d} nữa thì ${X} có ${a+b} ${O.d}. Hỏi mẹ cho ${X} thêm bao nhiêu ${O.d}?`,b,`${a+b} − ${a} = ${b} (${O.u}).`,O.u)});
/* Bài 13 */
T2('nlc','th2-13-nlc','NB',13,r=>{const w=th2NH(r);return thNum(r,{stem:w.s,correct:w.c,cands:[w.nh?w.a-w.b:w.a+w.b,w.c+1,w.c-1,w.a],f:v=>`${v} ${w.O.u}`,sol:w.g.join(' '),chk:()=>true})});
T2('tln','th2-13-ngan','TH',13,r=>{const a=r.int(8,20),b=r.int(2,7),nh=r.chance(.5);if(!nh&&a-b<1||nh&&a+b>20)return T.tln['th2-13-ngan'].gen(r);
  return thTLN(`Băng giấy màu đỏ dài ${a} cm. Băng giấy màu xanh ${nh?'dài':'ngắn'} hơn băng giấy màu đỏ ${b} cm. Hỏi băng giấy màu xanh dài bao nhiêu xăng-ti-mét?`,nh?a+b:a-b,`Băng giấy màu xanh dài là: ${a} ${nh?'+':'−'} ${b} = ${nh?a+b:a-b} (cm).`,'cm')});
T2('tln','th2-13-ca','VD',13,r=>{const a=r.int(3,8),b=r.int(1,4),[X,Y]=thTen(r),O=thDo(r);return thTLN(`${X} có ${a} ${O.d}. ${Y} có nhiều hơn ${X} ${b} ${O.d}. Hỏi cả hai bạn có bao nhiêu ${O.d}?`,2*a+b,`${Y} có: ${a} + ${b} = ${a+b} (${O.u}). Cả hai bạn có: ${a} + ${a+b} = ${2*a+b} (${O.u}).`,O.u)});
T2('nlc','th2-13-ss','TH',13,r=>{const a=r.int(11,19),b=r.int(4,a-2),[X,Y]=thTen(r),O=thDo(r),d=a-b;
  return mkTxt(r,{stem:`${X} có ${a} ${O.d}, ${Y} có ${b} ${O.d}. Câu nào đúng?`,correct:`${X} có nhiều hơn ${Y} ${d} ${O.d}.`,wrongs:[`${Y} có nhiều hơn ${X} ${d} ${O.d}.`,`${X} có ít hơn ${Y} ${d} ${O.d}.`,`${X} có nhiều hơn ${Y} ${d+1} ${O.d}.`],sol:`${a} − ${b} = ${d}: ${X} có nhiều hơn ${Y} ${d} ${O.d}.`,chk:()=>true})});
/* Bài 15, 16 */
T2('tln','th2-15-cann','TH',15,r=>{const [v]=r.pick(TH2_NANG),k=r.int(1,3),m=r.int(k+2,10);return thTLN(`Cân thăng bằng: đĩa bên trái có ${v} và quả cân ${k} kg, đĩa bên phải có quả cân ${m} kg. Hỏi ${v} nặng bao nhiêu ki-lô-gam?`,m-k,`${thCap(v)} và quả cân ${k} kg nặng ${m} kg, nên ${v} nặng: ${m} − ${k} = ${m-k} (kg).`,'kg')});
T2('tln','th2-15-hon','TH',15,r=>{const a=r.int(12,40),b=r.int(2,a-5);if(a%10<b%10)return T.tln['th2-15-hon'].gen(r);return thTLN(`Bao gạo nặng ${a} kg, bao đường nặng ${b} kg. Hỏi bao gạo nặng hơn bao đường bao nhiêu ki-lô-gam?`,a-b,`${a} − ${b} = ${a-b} (kg).`,'kg')});
T2('tln','th2-16-hon','TH',16,r=>{const a=r.int(10,30),b=r.int(2,9);if(a%10<b)return T.tln['th2-16-hon'].gen(r);return thTLN(`Can to chứa ${a} l nước, can bé chứa ${b} l nước. Hỏi can to chứa nhiều hơn can bé bao nhiêu lít nước?`,a-b,`${a} − ${b} = ${a-b} (l).`,'l')});
T2('tln','th2-16-rot','TH',16,r=>{const a=r.int(6,15),k=r.int(2,5);return thTLN(`Can có ${a} l nước. Rót nước từ can ra đầy ${k} ca, mỗi ca 1 l. Hỏi trong can còn lại bao nhiêu lít nước?`,a-k,`${k} ca 1 l là ${k} l. ${a} − ${k} = ${a-k} (l).`,'l')});
/* Bài 25 */
T2('nlc','th2-25-ten','NB',25,r=>{const [P,Q]=r.shuffle(['A','B','C','D','M','N','P','Q']).slice(0,2);return mkTxt(r,{stem:`Đoạn thẳng có hai đầu là điểm ${P} và điểm ${Q} được gọi là`,correct:`Đoạn thẳng ${P}${Q}`,wrongs:[`Điểm ${P}${Q}`,`Đường cong ${P}${Q}`,`Đoạn thẳng ${P}`],sol:`Đoạn thẳng nối hai điểm ${P}, ${Q} là đoạn thẳng ${P}${Q}.`,chk:()=>true})});
const th2Net=k=>{const S='stroke="#222" stroke-width="2" fill="none"';return thSvg(90,50,k===0?`<path d="M6 40C24 2 60 2 84 30" ${S}/>`:k===1?`<line x1="6" y1="40" x2="84" y2="10" ${S}/>`:k===2?`<path d="M6 40L30 10L56 40L84 12" ${S}/>`:`<path d="M6 25C20 5 34 45 48 25S76 5 84 25" ${S}/>`,'Đường')};
T2('nlc','th2-25-duong','NB',25,r=>{const c=r.chance(.5);return mkTxt(r,{stem:`Hình nào dưới đây là ${c?'đường gấp khúc':'đoạn thẳng'}?`,correct:th2Net(c?2:1),wrongs:[th2Net(c?1:2),th2Net(0),th2Net(3)],sol:c?'Đường gấp khúc gồm nhiều đoạn thẳng nối tiếp nhau.':'Đoạn thẳng là đường thẳng có hai đầu.',chk:()=>true})});
T2('nlc','th2-25-ke','NB',25,r=>mkTxt(r,{stem:'Để kiểm tra ba điểm có thẳng hàng hay không, em dùng',correct:'Thước thẳng',wrongs:r.shuffle(['Đồng hồ','Cái cân','Tờ lịch','Cái ca 1 lít']),sol:'Đặt thước thẳng qua hai điểm, xem điểm thứ ba có nằm trên mép thước không.',chk:()=>true}));
T2('tln','th2-25-noi','TH',25,r=>{const n=r.int(3,6),P=['B','C','D','E','G','H'].slice(0,n);return thTLN(`Cho điểm A và ${n} điểm ${P.join(', ')}. Nối điểm A với mỗi điểm ${P.join(', ')} bằng một đoạn thẳng. Hỏi vẽ được bao nhiêu đoạn thẳng?`,n,`Các đoạn thẳng: ${P.map(x=>'A'+x).join(', ')}. Có ${n} đoạn thẳng.`)});
/* Bài 26 */
T2('tln','th2-26-thieu','VD',26,r=>{const a=r.int(3,9),b=r.int(3,9);return thTLN(`Đường gấp khúc ABC dài ${a+b} cm, đoạn thẳng AB dài ${a} cm. Hỏi đoạn thẳng BC dài bao nhiêu xăng-ti-mét?`,b,`AB + BC = ${a+b} cm nên BC = ${a+b} − ${a} = ${b} (cm).`,'cm')});
T2('nlc','th2-26-tgv','NB',26,r=>mkTxt(r,{stem:'Mặt của đồ vật nào dưới đây có dạng hình tứ giác?',correct:r.pick(['Tờ lịch treo tường','Mặt bàn học','Quyển vở','Cánh cửa sổ']),wrongs:r.shuffle(['Mặt đồng hồ tròn','Đĩa ăn cơm','Đồng xu','Vành bánh xe']),sol:'Các mặt có bốn cạnh, bốn đỉnh có dạng hình tứ giác.',chk:()=>true}));
/* Bài 29 */
T2('nlc','th2-29-som','TH',29,r=>{const [A,B]=thTen(r),h=r.int(5,7),s=r.chance(.5),q=r.chance(.5),[ta,tb]=s?[`${h} giờ`,`${h} giờ 30 phút`]:[`${h} giờ 30 phút`,`${h} giờ`],e=q?(s?A:B):(s?B:A);
  return mkTxt(r,{stem:`Buổi sáng, ${A} thức dậy lúc ${ta}, ${B} thức dậy lúc ${tb}. Bạn nào thức dậy ${q?'sớm':'muộn'} hơn?`,correct:e,wrongs:[e===A?B:A,'Hai bạn dậy cùng lúc','Không biết được'],sol:`${h} giờ sớm hơn ${h} giờ 30 phút. ${e} dậy ${q?'sớm':'muộn'} hơn.`,chk:()=>true})});
/* Bài 30 */
T2('tln','th2-30-sau','TH',30,r=>{const d=r.int(10,28),i=r.int(1,6);return thTLN(`${thThu(i)} tuần này là ngày ${d}. Hỏi ${thLow(thThu(i))} tuần trước là ngày bao nhiêu?`,d-7,`Một tuần có 7 ngày: ${d} − 7 = ${d-7}.`)});
T2('nlc','th2-30-dau','TH',30,r=>{const m=th2M(r),w=r.int(0,6),c=th2Thu(w,1);return mkTxt(r,{stem:`Xem tờ lịch dưới đây. Ngày đầu tiên của tháng ${m} là thứ mấy?${th2Lich(m,w)}`,correct:c,wrongs:[th2Thu(w,2),th2Thu(w,7),th2Thu(w,4)],sol:`Ngày 1 nằm ở cột ${thLow(c)}.`,chk:()=>true})});
T2('tln','th2-30-cuoi','NB',30,r=>{const m=th2M(r),w=r.int(0,6);return thTLN(`Xem tờ lịch dưới đây. Ngày cuối cùng của tháng ${m} là ngày bao nhiêu?${th2Lich(m,w)}`,TH2_TN[m],`Số cuối cùng trên tờ lịch là ${TH2_TN[m]}.`)});
T2('nlc','th2-30-cn2','TH',30,r=>{const m=th2M(r),w=r.int(0,6),k=r.int(0,6),D=Array.from({length:TH2_TN[m]},(_,i)=>i+1).filter(d=>(w+d-1)%7===k),L=a=>a.join(', '),nm=thLow(th2Thu(0,k+1));
  return mkTxt(r,{stem:`Xem tờ lịch dưới đây. Các ngày ${nm} trong tháng ${m} là${th2Lich(m,w)}`,correct:L(D),wrongs:[L(D.map(d=>d+1).filter(d=>d<=TH2_TN[m])),L(D.map(d=>d-1).filter(d=>d>=1)),L(D.slice(0,3).map(d=>d+5))],sol:`Đọc cột ${nm}: ${L(D)}.`,chk:()=>true})});
/* Bài 37 */
T2('nlc','th2-37-doc','NB',37,r=>{const k=r.int(2,5),n=r.int(2,5);if(k===n)return T.nlc['th2-37-doc'].gen(r);const C=thCap;return mkTxt(r,{stem:`Phép nhân ${k} × ${n} đọc là`,correct:`${C(TH_CS[k])} nhân ${TH_CS[n]}`,wrongs:[`${C(TH_CS[n])} nhân ${TH_CS[k]}`,`${C(TH_CS[k])} cộng ${TH_CS[n]}`,`${C(TH_CS[k])} lần ${TH_CS[n]}`],sol:`${k} × ${n} đọc là “${TH_CS[k]} nhân ${TH_CS[n]}”.`,chk:()=>true})});
T2('tln','th2-37-lv','TH',37,r=>{const k=r.int(2,5),n=r.int(2,5),[o,c,u]=r.pick([['cái bút','bạn','cái'],['quả cam','đĩa','quả'],['bông hoa','lọ','bông']]);return thTLN(`Mỗi ${c} có ${k} ${o}. Hỏi ${n} ${c} có tất cả bao nhiêu ${o}?`,k*n,`${k} × ${n} = ${th2Sum(k,n)} = ${k*n} (${u}).`,u)});
T2('nlc','th2-37-sai','TH',37,r=>{const k=r.int(2,5),j=r.int(2,5),W=[th2Sum(r.int(2,5),r.int(2,4)),th2Sum(r.int(2,5),r.int(3,5)),th2Sum(r.int(2,5),2)];const c=`${k} + ${k===5?4:k+1} + ${k}`;
  if(new Set([...W,c]).size<4)return T.nlc['th2-37-sai'].gen(r);
  return mkTxt(r,{stem:'Tổng nào dưới đây <b>không</b> viết được thành phép nhân?',correct:c,wrongs:W,sol:`Các số hạng của ${c} không bằng nhau nên không viết được thành phép nhân.`,chk:()=>true})});
/* Bài 38 */
T2('nlc','th2-38-chon','NB',38,r=>{const a=r.int(2,5),b=a===2?r.int(3,5):r.int(2,5);return mkTxt(r,{stem:`Phép nhân có hai thừa số là ${a} và ${b} là`,correct:`${a} × ${b}`,wrongs:[`${a} + ${b}`,`${a} × ${a+b}`,`${a*b} × ${b}`],sol:`Hai thừa số ${a}, ${b}: phép nhân ${a} × ${b}.`,chk:()=>true})});
T2('tln','th2-38-tsl','NB',38,r=>{const a=r.int(2,5),b=r.int(2,5),t=r.chance(.5);return thTLN(`Trong phép nhân ${a} × ${b} = ${a*b}, thừa số thứ ${t?'nhất':'hai'} là số nào?`,t?a:b,`${a} và ${b} là các thừa số; thừa số thứ ${t?'nhất':'hai'} là ${t?a:b}.`)});
T2('ds','th2-38-ss','TH',38,r=>{let P;do{P=[0,1,2,3].map(()=>[r.int(2,5),r.int(2,5)])}while(new Set(P.map(x=>x+'')).size<4);
  return thDS(r,'Mỗi câu sau đúng hay sai?',P.map(([a,b])=>{const t=a*b>a+b?'&gt;':a*b<a+b?'&lt;':'=',w=t==='='?'&gt;':'&lt;';return{t:`${a} × ${b} ${t} ${a} + ${b}`,f:`${a} × ${b} ${w==='&lt;'&&t==='&lt;'?'&gt;':w} ${a} + ${b}`,why:`${a} × ${b} = ${a*b}, ${a} + ${b} = ${a+b}.`}}))});
T2('tln','th2-38-vd','VD',38,r=>{const a=r.int(2,5),b=r.int(2,5);return thTLN(`Một phép nhân có thừa số thứ nhất là ${a}, thừa số thứ hai là ${b}. Hỏi tích hơn thừa số thứ hai bao nhiêu?`,a*b-b,`Tích: ${a} × ${b} = ${a*b}. ${a*b} − ${b} = ${a*b-b}.`)});
/* Bài 41 */
T2('nlc','th2-41-doc','NB',41,r=>{const k=r.pick([2,5]),n=r.int(2,9),C=thCap;return mkTxt(r,{stem:`Phép chia ${k*n} : ${k} đọc là`,correct:`${C(thDoc(k*n))} chia ${TH_CS[k]}`,wrongs:[`${C(thDoc(k*n))} nhân ${TH_CS[k]}`,`${C(TH_CS[k])} chia ${thDoc(k*n)}`,`${C(thDoc(k*n))} trừ ${TH_CS[k]}`],sol:`${k*n} : ${k} đọc là “${thDoc(k*n)} chia ${TH_CS[k]}”.`,chk:()=>true})});
T2('nlc','th2-41-chon','TH',41,r=>{const k=r.pick([2,5]),n=r.int(2,9);return mkTxt(r,{stem:`Phép chia ${k*n} : ${k} = ${n} được lập từ phép nhân nào?`,correct:`${k} × ${n} = ${k*n}`,wrongs:[`${k*n} × ${k} = ${n}`,`${k} + ${n} = ${k+n}`,`${k} × ${n+1} = ${k*(n+1)}`],sol:`Từ ${k} × ${n} = ${k*n} ta có ${k*n} : ${k} = ${n}.`,chk:()=>true})});
T2('tln','th2-41-o','TH',41,r=>{const k=r.pick([2,5]),n=r.int(2,10),t=r.chance(.5);return thTLN(t?`Vì ${k} × ${n} = ${k*n} nên ${k*n} : ${k} = □. Số thích hợp điền vào ô trống là`:`Vì ${k} × ${n} = ${k*n} nên ${k*n} : □ = ${k}. Số thích hợp điền vào ô trống là`,n,t?`${k*n} : ${k} = ${n}.`:`${k*n} : ${n} = ${k}.`)});
T2('nlc','th2-41-kq','TH',41,r=>{const n=r.int(2,5),k=r.pick([2,5]),W=r.shuffle([1,2,3,4,5,6,7,8,9,10].filter(x=>x!==n)).slice(0,3);
  return mkTxt(r,{stem:`Phép chia nào dưới đây có kết quả bằng ${n}?`,correct:`${k*n} : ${k}`,wrongs:W.map(x=>`${k*x} : ${k}`),sol:`Vì ${k} × ${n} = ${k*n} nên ${k*n} : ${k} = ${n}.`,chk:()=>true})});
/* Bài 42 */
T2('nlc','th2-42-chon','NB',42,r=>{const k=r.pick([2,5]),n=r.int(3,9),a=k*n;return mkTxt(r,{stem:`Phép chia có số bị chia là ${a}, số chia là ${k} là`,correct:`${a} : ${k}`,wrongs:[`${k} : ${a}`,`${a} × ${k}`,`${a} − ${k}`],sol:`Số bị chia viết trước, số chia viết sau dấu chia: ${a} : ${k}.`,chk:()=>true})});
T2('tln','th2-42-sbc','NB',42,r=>{const k=r.pick([2,5]),n=r.int(2,10),t=r.int(0,2);return thTLN(`Trong phép chia ${k*n} : ${k} = ${n}, ${['số bị chia','số chia','thương'][t]} là số nào?`,[k*n,k,n][t],`${k*n} là số bị chia, ${k} là số chia, ${n} là thương.`)});
T2('tln','th2-42-sc','VD',42,r=>{const k=r.pick([2,5]),n=r.int(2,10);if(n===k)return T.tln['th2-42-sc'].gen(r);return thTLN(`Một phép chia có số bị chia là ${k*n}, thương là ${n}. Số chia là bao nhiêu?`,k,`Vì ${k} × ${n} = ${k*n} nên ${k*n} : ${n} = ${k}; số chia là ${k}.`)});
T2('nlc','th2-42-ss','TH',42,r=>{let X;do{X=[0,1,2,3].map(()=>[r.pick([2,5]),r.int(2,10)])}while(new Set(X.map(x=>x[1])).size<4);const big=r.chance(.5),v=X.map(x=>x[1]),j=v.indexOf(big?Math.max(...v):Math.min(...v)),E=x=>`${x[0]*x[1]} : ${x[0]}`;
  return mkTxt(r,{stem:`Phép chia nào có thương ${big?'lớn':'bé'} nhất?`,correct:E(X[j]),wrongs:X.filter((_,i)=>i!==j).map(E),sol:X.map(x=>`${E(x)} = ${x[1]}`).join('; ')+'.',chk:()=>true})});
/* Bài 46 */
T2('nlc','th2-46-chon','NB',46,r=>{const k=r.int(0,1),H=[th2Tru(),th2Cau(),thBox(3,3,3),thBox(5,2,3)];return mkTxt(r,{stem:`Hình nào dưới đây là ${k?'khối cầu':'khối trụ'}?`,correct:H[k],wrongs:[H[1-k],H[2],H[3]],sol:k?'Khối cầu tròn đều như quả bóng.':'Khối trụ có hai mặt hình tròn ở hai đầu, như lon nước.',chk:()=>true})});
T2('nlc','th2-46-ten','NB',46,r=>{const k=r.chance(.5),v=r.pick(k?TH2_CAU:TH2_TRU),c=k?'Khối cầu':'Khối trụ';return mkTxt(r,{stem:`${thCap(v)} có dạng khối gì?`,correct:c,wrongs:[k?'Khối trụ':'Khối cầu','Khối lập phương','Khối hộp chữ nhật'],sol:`${thCap(v)} có dạng ${c.toLowerCase()}.`,chk:()=>true})});
T2('nlc','th2-46-ss','TH',46,r=>{let a;do{a=Array.from({length:r.int(5,8)},()=>r.int(0,2))}while(a.filter(x=>x===0).length===a.filter(x=>x===1).length||!a.includes(0)||!a.includes(1));const t=a.filter(x=>x===0).length,c=a.filter(x=>x===1).length,H=[th2Tru(),th2Cau(),thBox(3,3,3)];
  return mkTxt(r,{stem:`Trong các hình dưới đây, khối trụ hay khối cầu nhiều hơn?<br>${a.map(x=>H[x]).join(' ')}`,correct:t>c?'Khối trụ nhiều hơn':'Khối cầu nhiều hơn',wrongs:[t>c?'Khối cầu nhiều hơn':'Khối trụ nhiều hơn','Hai loại bằng nhau','Khối lập phương nhiều nhất'],sol:`Có ${t} khối trụ và ${c} khối cầu.`,chk:()=>true})});
T2('nlc','th2-46-dung','TH',46,r=>mkTxt(r,{stem:'Khối nào vừa lăn được, vừa đặt đứng vững được trên mặt bàn?',correct:'Khối trụ',wrongs:['Khối cầu','Khối lập phương','Khối hộp chữ nhật'],sol:'Khối trụ lăn được khi đặt nằm và đứng vững khi đặt một mặt tròn xuống bàn. Khối cầu chỉ lăn, không đứng yên vững được.',chk:()=>true}));
T2('nlc','th2-46-nhom','TH',46,r=>{const k=r.chance(.5),A=k?TH2_CAU:TH2_TRU,B=k?TH2_TRU:TH2_CAU,p=X=>r.shuffle(X).slice(0,2).join(', '),cA=thCap(p(A));
  return mkTxt(r,{stem:`Nhóm đồ vật nào đều có dạng ${k?'khối cầu':'khối trụ'}?`,correct:cA,wrongs:[thCap(p(B)),thCap(`${r.pick(A)}, ${r.pick(B)}`),thCap(p(TH2_KHAC))],sol:`${cA} đều có dạng ${k?'khối cầu':'khối trụ'}.`,chk:()=>true})});
/* Bài 48 */
T2('tln','th2-48-dem','TH',48,r=>{const s=r.int(1,5),A=[0,1,2,3,4].map(i=>100*(s+i)).filter(v=>v<=1000),h=r.int(1,3);return thTLN(`Đếm thêm 100: ${A.map((v,i)=>i===h?'□':thN(v)).join(', ')}. Số thích hợp điền vào ô trống là`,A[h],`Đếm thêm 100: ${A.map(thN).join(', ')}.`)});
T2('tln','th2-48-chucn','TH',48,r=>{const k=r.int(2,9);return thTLN(`${k} chục bằng bao nhiêu đơn vị?`,10*k,`1 chục = 10 đơn vị nên ${k} chục = ${10*k} đơn vị.`)});
T2('tln','th2-48-tramc','VD',48,r=>{const k=r.int(2,9);return thTLN(`${k} trăm bằng bao nhiêu chục?`,10*k,`1 trăm = 10 chục nên ${k} trăm = ${10*k} chục.`)});
T2('nlc','th2-48-ss','TH',48,r=>{const big=r.chance(.5),A=[['1 nghìn',1000],['1 trăm',100],['1 chục',10],['1 đơn vị',1]],B=r.shuffle([['5 chục',50],['3 trăm',300],['9 đơn vị',9],['10 trăm',1000]]).slice(0,1);const X=r.shuffle(A).slice(0,3).concat(B).filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i);if(X.length<4)return T.nlc['th2-48-ss'].gen(r);
  const j=X.map(x=>x[1]).indexOf(big?Math.max(...X.map(x=>x[1])):Math.min(...X.map(x=>x[1])));return mkTxt(r,{stem:`Trong các số sau, số nào ${big?'lớn':'bé'} nhất?`,correct:X[j][0],wrongs:X.filter((_,i)=>i!==j).map(x=>x[0]),sol:X.map(x=>`${x[0]} = ${thN(x[1])}`).join('; ')+'.',chk:()=>true})});
/* Bài 49 */
T2('nlc','th2-49-viet','NB',49,r=>{const k=r.int(1,9);return mkTxt(r,{stem:`Số “${thDoc(100*k)}” viết là`,correct:thN(100*k),wrongs:[String(10*k),thN(100+k),thN(k<9?100*k+100:800)],sol:`${thCap(thDoc(100*k))} viết là ${100*k}.`,chk:()=>true})});
T2('nlc','th2-49-tronc','NB',49,r=>{const h=r.int(1,9),t=r.int(1,9),u=r.int(1,9),c=100*h+10*t;return mkTxt(r,{stem:'Số nào dưới đây là số tròn chục?',correct:String(c),wrongs:[String(c+u),String(100*h+u),String(100*h+10*t+(u===5?4:5))].filter((x,i,a)=>a.indexOf(x)===i).concat([String(c+1)]),sol:`Số tròn chục có chữ số hàng đơn vị là 0: ${c}.`,chk:()=>true})});
T2('tln','th2-49-lien','TH',49,r=>{const k=r.int(1,8),s=r.chance(.5);return thTLN(`Số tròn trăm liền ${s?'sau':'trước'} ${100*(s?k:k+1)} là số nào?`,s?100*(k+1):100*k,`Các số tròn trăm hơn kém nhau 100: ${s?`${100*k} + 100 = ${100*(k+1)}`:`${100*(k+1)} − 100 = ${100*k}`}.`)});
T2('nlc','th2-49-sx','TH',49,r=>{const A=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4).map(x=>100*x),S=[...A].sort((a,b)=>a-b),L=a=>a.join(', ');
  return mkTxt(r,{stem:'Dãy số nào được viết theo thứ tự từ bé đến lớn?',correct:L(S),wrongs:[L([...S].reverse()),L([S[1],S[0],S[2],S[3]]),L([S[0],S[2],S[1],S[3]])],sol:`So sánh chữ số hàng trăm: ${L(S)}.`,chk:()=>true})});
/* Bài 51 */
T2('tln','th2-51-cs','TH',51,r=>{const n=r.int(101,999),t=r.int(0,2),D=[Math.floor(n/100),Math.floor(n/10)%10,n%10];return thTLN(`Chữ số hàng ${['trăm','chục','đơn vị'][t]} của số ${n} là chữ số nào?`,D[t],`${n} gồm ${D[0]} trăm, ${D[1]} chục, ${D[2]} đơn vị.`)});
T2('nlc','th2-51-sau','TH',51,r=>{const h=r.int(1,8),n=100*h+99,s=r.chance(.5);return s?thNum(r,{stem:`Số liền sau của ${n} là`,correct:n+1,cands:[n-1,100*h+100+10,100*h+910,n+10],sol:`${n} + 1 = ${n+1}.`,chk:()=>true}):thNum(r,{stem:`Số liền trước của ${n+1} là`,correct:n,cands:[n+2,n-9,100*h+90,n-99],sol:`${n+1} − 1 = ${n}.`,chk:()=>true})});
/* Bài 52 */
T2('tln','th2-52-tr','TH',52,r=>{const m=r.int(111,999),h=Math.floor(m/100),t=Math.floor(m/10)%10||4,u=m%10||7,n=100*h+10*t+u;return thTLN(`Số thích hợp điền vào ô trống: □ + ${10*t} + ${u} = ${n}`,100*h,`${n} = ${100*h} + ${10*t} + ${u}.`)});
T2('nlc','th2-52-sai','TH',52,r=>{const h=r.int(1,9),z=r.chance(.5),d=r.int(1,9),n=z?100*h+d:100*h+10*d,c=z?`${100*h} + ${d}`:`${100*h} + ${10*d}`;
  return mkTxt(r,{stem:`Cách viết nào đúng? ${n} =`,correct:c,wrongs:z?[`${100*h} + ${10*d}`,`${10*h} + ${d}`,`${h} + ${d}`]:[`${100*h} + ${d}`,`${10*h} + ${10*d}`,`${h} + ${d} + 0`],sol:`${n} gồm ${h} trăm${z?`, 0 chục, ${d} đơn vị`:`, ${d} chục, 0 đơn vị`}: ${n} = ${c}.`,chk:()=>true})});
T2('nlc','th2-52-gom2','NB',52,r=>{const h=r.int(1,9),d=r.int(1,9),z=r.chance(.5),n=z?100*h+d:100*h+10*d;return thNum(r,{stem:`${100*h} + ${z?d:10*d} = ?`,correct:n,cands:z?[100*h+10*d,10*h+d,1000*h+d]:[100*h+d,10*h+d,1000*h+10*d],sol:`${100*h} + ${z?d:10*d} = ${n}.`,chk:()=>true})});
T2('tln','th2-52-mix','TH',52,r=>{const h=r.int(1,9),t=r.int(1,9),u=r.int(1,9);return thTLN(`Tính: ${u} + ${100*h} + ${10*t} = ?`,100*h+10*t+u,`${100*h} + ${10*t} + ${u} = ${100*h+10*t+u}.`)});
/* Bài 55 */
T2('tln','th2-55-km','TH',55,r=>{const a=r.int(2,30),b=r.int(2,30);if(a%10+b%10>9)return T.tln['th2-55-km'].gen(r);return thTLN(`Quãng đường từ nhà Lan đến chợ dài ${a} km, từ chợ đến bưu điện dài ${b} km. Hỏi quãng đường từ nhà Lan qua chợ đến bưu điện dài bao nhiêu ki-lô-mét?`,a+b,`${a} + ${b} = ${a+b} (km).`,'km')});
T2('nlc','th2-55-lon','TH',55,r=>{const C=r.pick([[['1 m',100],['9 dm',90],['95 cm',95],['8 cm',8]],[['5 dm',50],['45 cm',45],['4 dm',40],['60 cm',60]],[['2 m',200],['19 dm',190],['150 cm',150],['3 dm',30]]]),big=r.chance(.5),v=C.map(x=>x[1]),j=v.indexOf(big?Math.max(...v):Math.min(...v));
  return mkTxt(r,{stem:`Độ dài nào dưới đây ${big?'lớn':'bé'} nhất?`,correct:C[j][0],wrongs:C.filter((_,i)=>i!==j).map(x=>x[0]),sol:`Đổi ra xăng-ti-mét: ${C.map(x=>`${x[0]} = ${x[1]} cm`).join('; ')}.`,chk:()=>true})});
/* Bài 56 */
T2('tln','th2-56-thieu','TH',56,r=>{const g=100*r.int(4,9),c=100*r.int(1,(g/100)-1),[X]=thTen(r,1),o=r.pick(['hộp bút','quyển truyện','cái thước']);return thTLN(`Một ${o} giá ${thN(g)} đồng. ${X} có ${thN(c)} đồng. Hỏi ${X} còn thiếu bao nhiêu tiền để mua ${o}?`,g-c,`${thN(g)} − ${thN(c)} = ${thN(g-c)} (đồng).`,'đồng')});
T2('nlc','th2-56-gop','TH',56,r=>{const C=r.pick([[700,'1 tờ 500 đồng và 1 tờ 200 đồng',['2 tờ 200 đồng và 1 tờ 100 đồng','1 tờ 500 đồng và 1 tờ 100 đồng','3 tờ 200 đồng']],[600,'3 tờ 200 đồng',['1 tờ 500 đồng và 1 tờ 200 đồng','2 tờ 200 đồng','1 tờ 500 đồng và 2 tờ 100 đồng']],[900,'1 tờ 500 đồng và 2 tờ 200 đồng',['4 tờ 200 đồng','1 tờ 500 đồng và 1 tờ 200 đồng','1 tờ 500 đồng và 3 tờ 100 đồng']],[1000,'2 tờ 500 đồng',['4 tờ 200 đồng','1 tờ 500 đồng và 2 tờ 200 đồng','5 tờ 100 đồng']]]);
  return mkTxt(r,{stem:`Cách nào dưới đây được đúng ${thN(C[0])} đồng?`,correct:C[1],wrongs:C[2],sol:`${C[1]}: tổng là ${thN(C[0])} đồng.`,chk:()=>true})});
T2('tln','th2-56-hai','TH',56,r=>{const g=100*r.int(1,4),[X]=thTen(r,1),o=r.pick(['cái kẹo','cái bánh','quyển vở']);return thTLN(`${X} mua 2 ${o}, mỗi ${o.split(' ')[0]} giá ${thN(g)} đồng. Hỏi ${X} phải trả bao nhiêu tiền?`,2*g,`${thN(g)} + ${thN(g)} = ${thN(2*g)} (đồng).`,'đồng')});
T2('nlc','th2-56-ss','TH',56,r=>{const [A,B]=thTen(r),C=r.pick([['2 tờ 200 đồng',400,'1 tờ 500 đồng',500],['3 tờ 100 đồng',300,'1 tờ 200 đồng',200],['1 tờ 500 đồng và 1 tờ 100 đồng',600,'3 tờ 200 đồng',600],['2 tờ 500 đồng',1000,'4 tờ 200 đồng',800]]),c=C[1]>C[3]?A:C[1]<C[3]?B:'Hai bạn có số tiền bằng nhau';
  return mkTxt(r,{stem:`${A} có ${C[0]}, ${B} có ${C[2]}. Bạn nào có nhiều tiền hơn?`,correct:c,wrongs:[A,B,'Hai bạn có số tiền bằng nhau','Không so sánh được'].filter(x=>x!==c),sol:`${A} có ${thN(C[1])} đồng, ${B} có ${thN(C[3])} đồng.`,chk:()=>true})});
/* Bài 64 */
T2('nlc','th2-64-kdn','NB',64,r=>{const n=r.int(6,14);return mkTxt(r,{stem:`Mỗi chấm tròn là 1 bạn. Hàng nào cho biết có ${n} bạn?`,correct:th2Gach(n),wrongs:r.shuffle([n-1,n+1,n+5,n-5].filter(v=>v>0)).slice(0,3).map(th2Gach),sol:`Mỗi nhóm đủ có 5 chấm tròn. ${n} = ${Math.floor(n/5)>0?Array(Math.floor(n/5)).fill(5).join(' + ')+(n%5?' + '+n%5:''):n}.`,chk:()=>true})});
T2('nlc','th2-64-khac','TH',64,r=>{const G=[['quả cam','quả chuối','quả xoài','quả ổi','quả bưởi'],['bút chì','thước kẻ','cục tẩy','quyển vở','hộp bút'],['con mèo','con chó','con gà','con vịt','con trâu']],[i,j]=r.shuffle([0,1,2]).slice(0,2),A=r.shuffle(G[i]).slice(0,3),x=r.pick(G[j]);
  return mkTxt(r,{stem:`Trong các đồ vật, con vật sau: ${r.shuffle([...A,x]).join(', ')}. Thứ nào <b>không</b> cùng nhóm với các thứ còn lại?`,correct:thCap(x),wrongs:A.map(thCap),sol:`${thCap(A.join(', '))} cùng một nhóm; ${x} thuộc nhóm khác.`,chk:()=>true})});
T2('tln','th2-64-kdt','TH',64,r=>{const D=th2Data(r,2,9),[i,j]=r.shuffle([0,1,2,3]).slice(0,2);return thTLN(`Bảng kiểm đếm ${D.q} (mỗi chấm tròn là 1 ${D.u}):${th2KD(D)}Dòng “${D.cats[i]}” và dòng “${D.cats[j]}” có tất cả bao nhiêu ${D.u}?`,D.v[i]+D.v[j],`${D.cats[i]}: ${D.v[i]}, ${D.cats[j]}: ${D.v[j]}. ${D.v[i]} + ${D.v[j]} = ${D.v[i]+D.v[j]} (${D.u}).`,D.u)});
/* Bài 65 */
T2('nlc','th2-65-sx','TH',65,r=>{const D=th2P(r),I=[0,1,2,3].sort((a,b)=>D.v[b]-D.v[a]),L=a=>a.map(i=>D.cats[i]).join(', ');
  return mkTxt(r,{stem:`Quan sát biểu đồ tranh:${D.h}Thứ tự các lựa chọn từ nhiều phiếu đến ít phiếu là`,correct:L(I),wrongs:[L([...I].reverse()),L([I[1],I[0],I[2],I[3]]),L([I[0],I[1],I[3],I[2]])],sol:`Số phiếu: ${D.cats.map((c,i)=>`${c} ${D.v[i]}`).join(', ')}.`,chk:()=>true})});
T2('nlc','th2-65-tim','NB',65,r=>{const D=th2P(r),k=r.int(0,3);return mkTxt(r,{stem:`Quan sát biểu đồ tranh:${D.h}Lựa chọn nào được ${D.v[k]} phiếu bình chọn?`,correct:D.cats[k],wrongs:D.cats.filter((_,i)=>i!==k),sol:`Dòng ${D.cats[k]} có ${D.v[k]} hình.`,chk:()=>true})});
T2('tln','th2-65-them','VD',65,r=>{const D=th2P(r),m=Math.max(...D.v),M=D.v.indexOf(m);let k;do{k=r.int(0,3)}while(k===M);return thTLN(`Quan sát biểu đồ tranh:${D.h}“${D.cats[k]}” cần thêm bao nhiêu phiếu nữa thì bằng số phiếu của “${D.cats[M]}”?`,m-D.v[k],`${m} − ${D.v[k]} = ${m-D.v[k]} (phiếu).`,'phiếu')});
T2('tln','th2-65-hai','TH',65,r=>{const D=th2P(r),[i,j]=r.shuffle([0,1,2,3]).slice(0,2);return thTLN(`Quan sát biểu đồ tranh:${D.h}“${D.cats[i]}” và “${D.cats[j]}” được tất cả bao nhiêu phiếu?`,D.v[i]+D.v[j],`${D.v[i]} + ${D.v[j]} = ${D.v[i]+D.v[j]} (phiếu).`,'phiếu')});
/* Bài 66 */
const TH2_SV={cc:['Ngày mai mặt trời mọc ở phía đông','Sau thứ Hai là thứ Ba','Một tuần có 7 ngày'],ct:['Ngày mai trời mưa','Hôm nay em được điểm 10 môn Toán','Gieo đồng xu được mặt sấp'],kt:['Em đi bộ một bước tới Mặt Trăng','Một tuần có 8 ngày','Con mèo biết bay như con chim']};
for(const k of ['cc','kt'])T2('nlc',`th2-66-${k}`,'NB',66,r=>{const W=r.shuffle([...TH2_SV.ct,...TH2_SV[k==='cc'?'kt':'cc']]).slice(0,3);return mkTxt(r,{stem:`Sự việc nào dưới đây ${TH2_KNT[k]} xảy ra?`,correct:r.pick(TH2_SV[k]),wrongs:W,sol:k==='cc'?'Sự việc luôn đúng thì chắc chắn xảy ra. Các sự việc còn lại có thể không xảy ra.':'Sự việc trái với thực tế thì không thể xảy ra. Các sự việc còn lại đều có thể xảy ra.',chk:()=>true})});
T2('ds','th2-66-tui','TH',66,r=>{const a=r.int(3,8),b=r.int(2,6),[x,y,z]=r.shuffle(['xanh','đỏ','vàng','tím']);return thDS(r,`Trong túi có ${a} quả bóng màu ${x} và ${b} quả bóng màu ${y}. Lấy ra một quả bóng (không nhìn vào túi). Mỗi câu sau đúng hay sai?`,[
  {t:`Lấy được quả bóng màu ${x} là sự việc có thể xảy ra.`,f:`Lấy được quả bóng màu ${x} là sự việc không thể xảy ra.`,why:`Trong túi có bóng màu ${x} và cả bóng màu ${y}.`},
  {t:`Lấy được quả bóng màu ${z} là sự việc không thể xảy ra.`,f:`Lấy được quả bóng màu ${z} là sự việc có thể xảy ra.`,why:`Trong túi không có bóng màu ${z}.`},
  {t:`Lấy được quả bóng màu ${x} hoặc màu ${y} là sự việc chắc chắn xảy ra.`,f:`Lấy được quả bóng màu ${x} hoặc màu ${y} là sự việc có thể xảy ra nhưng không chắc chắn.`,why:`Mọi quả bóng trong túi đều màu ${x} hoặc ${y}.`},
  {t:`Lấy được quả bóng màu ${y} là sự việc có thể xảy ra.`,f:`Lấy được quả bóng màu ${y} là sự việc chắc chắn xảy ra.`,why:`Có thể lấy được bóng màu ${x}.`}])});
T2('nlc','th2-66-the','TH',66,r=>{const n=r.int(3,6),k=r.pick(['cc','ct','kt']),C={cc:`Rút được thẻ ghi số bé hơn ${n+1}`,ct:`Rút được thẻ số ${r.int(1,n)}`,kt:`Rút được thẻ số ${n+r.int(1,3)}`},
  W={cc:[`Rút được thẻ số ${r.int(1,n)}`,`Rút được thẻ số ${n+1}`,'Rút được thẻ số 0'],ct:[`Rút được thẻ ghi số bé hơn ${n+1}`,`Rút được thẻ số ${n+2}`,'Rút được thẻ số 0'],kt:[`Rút được thẻ ghi số bé hơn ${n+1}`,`Rút được thẻ số ${r.int(1,n)}`,'Rút được thẻ ghi số khác 0']};
  return mkTxt(r,{stem:`Trong hộp có ${n} tấm thẻ ghi các số từ 1 đến ${n}. Rút ra một tấm thẻ. Sự việc nào ${TH2_KNH2[k]}?`,correct:C[k],wrongs:W[k],sol:`Các thẻ chỉ ghi số từ 1 đến ${n}.`,chk:()=>true})});
T2('nlc','th2-66-xxn','TH',66,r=>{const k=r.pick(['cc','kt']);return mkTxt(r,{stem:`Gieo một con xúc xắc có 6 mặt (từ 1 chấm đến 6 chấm). Sự việc nào ${TH2_KNT[k]} xảy ra?`,correct:k==='cc'?'Xuất hiện mặt có số chấm bé hơn 7':'Xuất hiện mặt 8 chấm',wrongs:r.shuffle(['Xuất hiện mặt 6 chấm','Xuất hiện mặt 1 chấm','Xuất hiện mặt có số chấm lớn hơn 3','Xuất hiện mặt 2 chấm']).slice(0,3),sol:'Mặt xúc xắc chỉ có từ 1 đến 6 chấm.',chk:()=>true})});
T2('ds','th2-66-quay','TH',66,r=>{const [x,y,z]=r.shuffle(['đỏ','xanh','vàng','tím']);return thDS(r,`Một vòng quay chỉ có hai phần, tô màu ${x} và màu ${y}. Quay một lần, kim chỉ vào một phần. Mỗi câu sau đúng hay sai?`,[
  {t:`Kim chỉ vào phần màu ${x} là sự việc có thể xảy ra.`,f:`Kim chỉ vào phần màu ${x} là sự việc chắc chắn xảy ra.`,why:`Kim cũng có thể chỉ vào màu ${y}.`},
  {t:`Kim chỉ vào phần màu ${z} là sự việc không thể xảy ra.`,f:`Kim chỉ vào phần màu ${z} là sự việc có thể xảy ra.`,why:`Vòng quay không có màu ${z}.`},
  {t:`Kim chỉ vào phần màu ${x} hoặc màu ${y} là sự việc chắc chắn xảy ra.`,f:`Kim chỉ vào phần màu ${x} hoặc màu ${y} là sự việc không thể xảy ra.`,why:'Vòng quay chỉ có hai màu đó.'},
  {t:`Kim chỉ vào phần màu ${y} là sự việc có thể xảy ra.`,f:`Kim chỉ vào phần màu ${y} là sự việc không thể xảy ra.`,why:`Vòng quay có phần màu ${y}.`}])});
