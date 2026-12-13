/* ================================================================
   LỚP 6 – bổ sung dạng theo Ví dụ, Luyện tập, Bài tập SGK Kết nối tri thức
   (đối chiếu bản quét SGK Toán 6 tập 1, 2) cho các bài có tỉ lệ lặp dạng
   trên 15% (đợt 12/2026), học kì I: Bài 1 – 4, 6 – 10, 13 – 19, 21, 22.
   Ghép sau core7i.js (dùng N6x, nv, set6, pw6, divs6, facH, ROMAN).
   ================================================================ */
const isPr6=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const dsum6=n=>String(n).split('').reduce((s,c)=>s+ +c,0);

/* ===================== Bài 1: Tập hợp ===================== */
N6x('m6f-1-desc',1,'NB',[1],r=>{
  const n=r.int(4,9),xs=[...Array(n).keys()],t=r.chance(.5),A=t?xs:xs.slice(1);
  const C=t?`{${I('x')} ∈ ℕ | ${I('x')} < ${n}}`:`{${I('x')} ∈ ℕ* | ${I('x')} < ${n}}`;
  return mkTxt(r,{stem:`Tập hợp ${I('A')} = ${set6(A)} được viết bằng cách nêu dấu hiệu đặc trưng là`,correct:C,wrongs:t?[`{${I('x')} ∈ ℕ | ${I('x')} ≤ ${n}}`,`{${I('x')} ∈ ℕ* | ${I('x')} < ${n}}`,`{${I('x')} ∈ ℕ | 0 < ${I('x')} ≤ ${n}}`]:[`{${I('x')} ∈ ℕ | ${I('x')} < ${n}}`,`{${I('x')} ∈ ℕ* | ${I('x')} ≤ ${n}}`,`{${I('x')} ∈ ℕ | ${I('x')} ≤ ${n-1}}`],
    sol:`Các phần tử của A là các số tự nhiên ${t?'':'khác 0 '}nhỏ hơn ${n}.`,chk:()=>true});
});
N6x('m6f-1-word',1,'TH',[1],r=>{
  const w=r.pick(['NHA TRANG','HA NOI','CAN THO','TAY NINH','BAC NINH','HAI PHONG','THANH HOA','LONG AN','QUANG NAM','KON TUM']);
  const L=[...new Set(w.replace(/ /g,'').split(''))],all=w.replace(/ /g,'').split('');
  const S=xs=>`{${xs.join('; ')}}`,miss=L.slice(0,-1),ext=[...L,r.pick('BEKMSV'.split('').filter(c=>!L.includes(c)))];
  const W=[S(all),S(miss),S(ext)].filter(x=>x!==S(L));if(W.length<3)return T.nlc['m6f-1-word'].gen(r);
  return mkTxt(r,{stem:`Tập hợp ${I('M')} các chữ cái trong cụm từ “${w}” là`,correct:S(L),wrongs:W,
    sol:'Mỗi phần tử của tập hợp chỉ được liệt kê một lần, không kể thứ tự.',chk:()=>true});
});
N6x('m6f-1-month',1,'NB',[1],r=>{
  const D=r.pick([['các tháng (dương lịch) có 30 ngày',[4,6,9,11]],['các tháng (dương lịch) của quý II',[4,5,6]],['các tháng (dương lịch) của quý IV',[10,11,12]],['các tháng (dương lịch) có 31 ngày trong nửa đầu năm',[1,3,5]]]);
  const sh=xs=>`{${xs.map(m=>'tháng '+m).join('; ')}}`,all=[1,2,3,4,5,6,7,8,9,10,11,12];
  const W=[sh([...D[1].slice(0,-1),D[1][D[1].length-1]+1]),sh(all.filter(m=>!D[1].includes(m)).slice(0,D[1].length)),sh([...D[1],2])];
  return mkTxt(r,{stem:`Tập hợp ${D[0]} là`,correct:sh(D[1]),wrongs:W,sol:`Đó là ${sh(D[1])}.`,chk:()=>true});
});
DS6x('ds6f-1-two',1,'NB',[1],r=>{
  const P=r.shuffle('abcdxyuv'.split('')),A=P.slice(0,5).sort(),B=[...P.slice(3,7)].sort(),both=A.find(c=>B.includes(c)),oa=A.find(c=>!B.includes(c)),ob=B.find(c=>!A.includes(c));
  const S=xs=>`{${xs.join('; ')}}`;
  return mkDS(r,{stem:`Cho hai tập hợp ${I('A')} = ${S(A)} và ${I('B')} = ${S(B)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${both} ∈ ${I('A')} và ${both} ∈ ${I('B')}.`,f:`${both} ∈ ${I('A')} và ${both} ∉ ${I('B')}.`,why:`${both} có mặt trong cả hai tập hợp.`},
    {t:`${oa} ∈ ${I('A')} và ${oa} ∉ ${I('B')}.`,f:`${oa} ∈ ${I('B')}.`,why:`${oa} chỉ có trong A.`},
    {t:`${ob} ∉ ${I('A')}.`,f:`${ob} ∈ ${I('A')}.`,why:`${ob} không có trong A.`},
    {t:`Tập hợp ${I('A')} có ${A.length} phần tử.`,f:`Tập hợp ${I('A')} có ${A.length+1} phần tử.`,why:`A = ${S(A)}.`}],chk:()=>!!both&&!!oa&&!!ob});
});
TLN6x('t6f-1-dsum',1,'TH',[1],r=>{
  const s=r.int(3,12),c=[...Array(90).keys()].map(i=>i+10).filter(n=>dsum6(n)===s).length;
  return{kind:'tln',stem:`Tập hợp các số tự nhiên có hai chữ số mà tổng các chữ số bằng ${s} có bao nhiêu phần tử?`,ans:c,unit:'',
    sol:`Liệt kê các số có hai chữ số với tổng chữ số bằng ${s}: ${[...Array(90).keys()].map(i=>i+10).filter(n=>dsum6(n)===s).join(', ')}. Có ${c} phần tử.`,chk:()=>c>0};
});
TLN6x('t6f-1-in',1,'NB',[1],r=>{
  const k=r.pick([3,4,5,6]),xs=distinctInts(r,6,0,60),c=xs.filter(x=>x%k===0).length;if(c<1||c>5)return T.tln['t6f-1-in'].gen(r);
  return{kind:'tln',stem:`Cho tập hợp ${I('U')} = {${I('x')} ∈ ℕ | ${I('x')} chia hết cho ${k}}. Trong các số ${xs.join('; ')}, có bao nhiêu số thuộc tập hợp ${I('U')}?`,ans:c,unit:'',
    sol:`Các số chia hết cho ${k}: ${xs.filter(x=>x%k===0).join('; ')||'không có'}. Có ${c} số.`,chk:()=>c>=1&&c<=5};
});
TL6x('tl6f-1-ab',1,'TH','alg',[1],r=>{
  const a=r.int(5,9),b=r.int(3,a-1),A=[...Array(a).keys()],B=[...Array(b).keys()].map(i=>i+1),AnB=A.filter(x=>!B.includes(x));
  return{kind:'tl',title:'Tập hợp',parts:[{pts:.5,html:`Viết các tập hợp sau bằng cách liệt kê các phần tử: ${I('A')} = {${I('x')} ∈ ℕ | ${I('x')} < ${a}}; ${I('B')} = {${I('x')} ∈ ℕ* | ${I('x')} ≤ ${b}}.`},{pts:.5,html:`Viết tập hợp ${I('C')} gồm các phần tử thuộc ${I('A')} nhưng không thuộc ${I('B')}. Tập hợp ${I('C')} có bao nhiêu phần tử?`}],
    sol:[ptxt([[`${I('A')} = ${set6(A)}.`,.25],[`${I('B')} = ${set6(B)}.`,.25]]),ptxt([[`${I('C')} = ${set6(AnB)}.`,.25],[`${I('C')} có ${AnB.length} phần tử.`,.25]])],chk:()=>true};
});

/* ===================== Bài 2: Cách ghi số tự nhiên ===================== */
N6x('m6f-2-value',1,'TH',[2],r=>{
  for(;;){const n=r.int(10000,9999999),s=String(n),d=r.int(1,9),i=s.indexOf(String(d));if(i<0||s.split(String(d)).length>2)continue;const p=s.length-1-i,v=d*10**p;
    return mkTxt(r,{stem:`Giá trị của chữ số ${d} trong số ${nv(n)} là`,correct:nv(v),wrongs:[...new Set([nv(d),nv(v*10),nv(v*100),p>0?nv(v/10):nv(d*1000),String(p)])].filter(x=>x!==nv(v)),
      sol:`Chữ số ${d} đứng ở hàng ${HANG[p]} nên có giá trị ${nv(v)}.`,chk:()=>p<HANG.length})}
});
N6x('m6f-2-toroman',1,'NB',[2],r=>{
  const n=r.pick([4,9,14,18,19,24,25,26,29,30]),ok=ROMAN(n),W=[...new Set([ok.replace('IV','IIII').replace('IX','VIIII'),ok.replace('IV','VI').replace('IX','XI'),ROMAN(n+1),ROMAN(n-1),ok+'I',n>10?ROMAN(n-10):ROMAN(n+10)])].filter(x=>x!==ok);
  return mkTxt(r,{stem:`Số ${n} được viết bằng số La Mã là`,correct:ok,wrongs:W,sol:`${n} = ${ok}.`,chk:()=>true});
});
TLN6x('t6f-2-candy',1,'TH',[2],r=>{
  const a=r.int(1,9),b=r.int(0,9),c=r.int(0,9),d=r.int(0,9),v=a*1000+b*100+c*10+d;
  return{kind:'tln',stem:`Một cửa hàng đóng gói kẹo: mỗi gói có 10 cái kẹo, mỗi hộp có 10 gói, mỗi thùng có 10 hộp. Một người mua ${a} thùng, ${b} hộp, ${c} gói và ${d} cái kẹo lẻ. Người đó mua tất cả bao nhiêu cái kẹo?`,ans:v,unit:'cái',
    sol:`Mỗi thùng có 1.000 cái, mỗi hộp có 100 cái, mỗi gói có 10 cái. Tổng: ${a}·1.000 + ${b}·100 + ${c}·10 + ${d} = ${v}.`,chk:()=>true};
});
N6x('m6f-2-make',1,'TH',[2],r=>{
  const [a,b]=distinctInts(r,2,1,9),tv=b*10,ok=a*100+b*10;
  return mkTxt(r,{stem:`Dùng các chữ số 0; ${a} và ${b}, viết số tự nhiên có ba chữ số khác nhau mà chữ số ${b} có giá trị là ${tv}. Số đó là`,correct:String(ok),wrongs:[String(a*100+b),String(b*100+a*10),String(a*100+b*10+0+1>999?b*100:a*10+b*100+0),String(b*100+a)].filter((x,i,s)=>x!==String(ok)&&s.indexOf(x)===i),
    sol:`Chữ số ${b} có giá trị ${tv} nên đứng ở hàng chục; chữ số 0 không đứng đầu nên số cần tìm là ${ok}.`,chk:()=>true});
});
DS6x('ds6f-2-roman',1,'NB',[2],r=>{
  const a=r.pick([14,16,23,19,27]),b=r.pick([9,4,40,90]),c=r.pick([11,12,13]);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau về số La Mã:',items:[
    {t:`${ROMAN(a)} = ${a}.`,f:`${ROMAN(a)} = ${a+2}.`,why:`${ROMAN(a)} = ${a}.`},
    {t:`Số ${b} viết là ${b===40?'XL':b===90?'XC':ROMAN(b)}.`,f:`Số ${b} viết là ${b===9?'VIIII':b===4?'IIII':b===40?'XXXX':'LXXXX'}.`,why:'Cụm IV, IX, XL, XC ứng với 4, 9, 40, 90; một chữ số không lặp quá ba lần liên tiếp.'},
    {t:`${ROMAN(c)} biểu diễn số ${c}.`,f:`${ROMAN(c)} biểu diễn số ${c+10}.`,why:`X = 10, I = 1.`},
    {t:'Trong số La Mã, chữ số V không lặp lại.',f:'Số 10 có thể viết là VV.',why:'Chữ số V có mặt không quá một lần.'}],chk:()=>true});
});
TLN6x('t6f-2-hund',1,'TH',[2],r=>{
  const n=r.int(10000,999999),k=r.pick([10,100,1000]),v=Math.floor(n/k);if(String(v).length>4)return T.tln['t6f-2-hund'].gen(r);
  return{kind:'tln',stem:`Số ${nv(n)} có bao nhiêu ${k===10?'chục':k===100?'trăm':'nghìn'}?`,ans:v,unit:'',
    sol:`Bỏ ${String(k).length-1} chữ số cuối của ${nv(n)}: số ${k===10?'chục':k===100?'trăm':'nghìn'} là ${nv(v)}.`,chk:()=>true};
});
TL6x('tl6f-2-alt',1,'TH','alg',[2],r=>{
  const [a,b]=distinctInts(r,2,1,9),ds=[0,a,b,r.pick([1,2,3,4,5,6,7,8,9].filter(x=>x!==a&&x!==b))].sort((x,y)=>x-y);
  const big=Number(ds.slice().reverse().join('')),sm=Number([ds[1],ds[0],ds[2],ds[3]].join(''));
  return{kind:'tl',title:'Cách ghi số tự nhiên',parts:[{pts:.5,html:`Một số tự nhiên có sáu chữ số, được viết bởi ba chữ số 0 và ba chữ số ${a} nằm xen kẽ nhau. Đó là số nào? Chữ số ${a} ở hàng cao nhất có giá trị bao nhiêu?`},{pts:.5,html:`Dùng cả bốn chữ số ${ds.join('; ')}, viết số tự nhiên lớn nhất và số tự nhiên nhỏ nhất có bốn chữ số khác nhau.`}],
    sol:[ptxt([[`Chữ số 0 không đứng đầu nên số đó là ${nv(a*101010)}.`,.25],[`Chữ số ${a} ở hàng trăm nghìn có giá trị ${nv(a*100000)}.`,.25]]),ptxt([[`Số lớn nhất: ${nv(big)}.`,.25],[`Số nhỏ nhất (chữ số 0 không đứng đầu): ${nv(sm)}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 3: Thứ tự trong tập hợp các số tự nhiên ===================== */
N6x('m6f-3-prev',1,'NB',[3],r=>{
  const n=r.int(1001,99999)*10+r.pick([0,1,9]),t=r.chance(.5),v=t?n-1:n+1;
  return mkTxt(r,{stem:`Số liền ${t?'trước':'sau'} của số ${nv(n)} là`,correct:nv(v),wrongs:[nv(t?n+1:n-1),nv(t?n-10:n+10),nv(n)],sol:`Số liền ${t?'trước':'sau'} của ${nv(n)} là ${nv(v)}.`,chk:()=>true});
});
N6x('m6f-3-star',1,'NB',[3],r=>{
  const b=r.int(3,7),t=r.chance(.5),xs=t?[...Array(b).keys()].slice(1):[...Array(b+1).keys()];
  return mkTxt(r,{stem:`Tập hợp ${t?`{${I('x')} ∈ ℕ* | ${I('x')} < ${b}}`:`{${I('x')} ∈ ℕ | ${I('x')} ≤ ${b}}`} được viết bằng cách liệt kê các phần tử là`,correct:set6(xs),wrongs:t?[set6([0,...xs]),set6([...xs,b]),set6([0,...xs,b])]:[set6(xs.slice(1)),set6(xs.slice(0,-1)),set6(xs.slice(1,-1))],
    sol:t?'ℕ* là tập hợp các số tự nhiên khác 0.':`Các số tự nhiên từ 0 đến ${b}.`,chk:()=>true});
});
N6x('m6f-3-height',1,'TH',[3],r=>{
  const N=['An','Bắc','Cường'],h=distinctInts(r,3,140,160),ord=[0,1,2].sort((i,j)=>h[i]-h[j]);
  const ok=`A ứng với ${N[ord[0]]}, B ứng với ${N[ord[1]]}, C ứng với ${N[ord[2]]}`;
  const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].filter(p=>p.join()!==ord.join());
  return mkTxt(r,{stem:`Ba bạn An, Bắc, Cường đánh dấu chiều cao của mình lên một cây sào thẳng đứng bằng ba điểm, đặt tên theo thứ tự từ dưới lên là A, B, C. Biết An cao ${h[0]} cm, Bắc cao ${h[1]} cm, Cường cao ${h[2]} cm. Cách ghép nào đúng?`,correct:ok,wrongs:r.shuffle(perms).slice(0,3).map(p=>`A ứng với ${N[p[0]]}, B ứng với ${N[p[1]]}, C ứng với ${N[p[2]]}`),
    sol:`Thứ tự chiều cao tăng dần: ${ord.map(i=>`${N[i]} (${h[i]} cm)`).join(' < ')}. Điểm thấp nhất ứng với bạn thấp nhất.`,chk:()=>true});
});
N6x('m6f-3-four',1,'TH',[3],r=>{
  const t=r.chance(.5),k=r.int(3,5),ok=t?Number('9876543210'.slice(0,k)):Number(('1023456789').slice(0,k));
  return mkTxt(r,{stem:`Số tự nhiên ${t?'lớn':'nhỏ'} nhất có ${k} chữ số khác nhau là`,correct:nv(ok),wrongs:t?[nv(10**k-1),nv(Number('9876543210'.slice(0,k))-1),nv(Number('9876543210'.slice(0,k-1)+'0'))]:[nv(10**(k-1)),nv(Number('1032547698'.slice(0,k))),nv(Number('1234567890'.slice(0,k)))],
    sol:t?'Chọn lần lượt các chữ số lớn nhất, khác nhau từ hàng cao nhất.':'Chữ số đầu nhỏ nhất khác 0 là 1, các chữ số sau lần lượt là 0, 2, 3, …',chk:()=>true});
});
TLN6x('t6f-3-three',1,'TH',[3],r=>{
  const a=r.int(10,300),t=r.chance(.5),S=3*a+3;
  return{kind:'tln',stem:`Ba số tự nhiên liên tiếp có tổng bằng ${S}. Số ${t?'lớn':'nhỏ'} nhất trong ba số đó là bao nhiêu?`,ans:t?a+2:a,unit:'',
    sol:`Gọi ba số là n, n + 1, n + 2: 3n + 3 = ${S} nên n = ${a}. Ba số là ${a}, ${a+1}, ${a+2}.`,chk:()=>true};
});
DS6x('ds6f-3-axis',1,'NB',[3],r=>{
  const [a,b,c]=distinctInts(r,3,10,99).sort((x,y)=>x-y);if(c-a<=2)return T.ds['ds6f-3-axis'].gen(r);
  return mkDS(r,{stem:`Trên tia số, ba điểm biểu diễn các số tự nhiên ${a}, ${b}, ${c}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điểm ${a} nằm bên trái điểm ${b}.`,f:`Điểm ${a} nằm bên phải điểm ${b}.`,why:`${a} < ${b}.`},
    {t:`Điểm ${b} nằm giữa hai điểm ${a} và ${c}.`,f:`Điểm ${c} nằm giữa hai điểm ${a} và ${b}.`,why:`${a} < ${b} < ${c}.`},
    {t:`Vì ${a} < ${b} và ${b} < ${c} nên ${a} < ${c}.`,f:`Từ ${a} < ${b} và ${b} < ${c} không suy ra được ${a} < ${c}.`,why:'Tính chất bắc cầu.'},
    {t:`Có ${c-a-1} số tự nhiên lớn hơn ${a} và nhỏ hơn ${c}.`,f:`Có ${c-a+1} số tự nhiên lớn hơn ${a} và nhỏ hơn ${c}.`,why:`${c} − ${a} − 1 = ${c-a-1}.`}],chk:()=>c-a>2});
});
TL6x('tl6f-3-six',1,'TH','alg',[3],r=>{
  const a=r.int(1000,9000),b=a+r.int(-5,5);if(Math.abs(a-b)<3)return T.tl['tl6f-3-six'].gen(r);
  const xs=[a-1,a,a+1,b-1,b,b+1].sort((x,y)=>x-y);
  return{kind:'tl',title:'Thứ tự trong tập hợp số tự nhiên',parts:[{pts:.5,html:`Viết số liền trước và số liền sau của mỗi số ${nv(a)} và ${nv(b)}.`},{pts:.5,html:`Sắp xếp sáu số vừa có (gồm hai số đã cho và các số vừa viết) theo thứ tự từ bé đến lớn.`}],
    sol:[ptxt([[`${nv(a)}: liền trước ${nv(a-1)}, liền sau ${nv(a+1)}.`,.25],[`${nv(b)}: liền trước ${nv(b-1)}, liền sau ${nv(b+1)}.`,.25]]),ptxt([[`So sánh các số có cùng số chữ số theo từng hàng.`,.25],[`${xs.map(nv).join(' < ')}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 4: Phép cộng và phép trừ số tự nhiên ===================== */
N6x('m6f-4-x',1,'TH',[4],r=>{
  const k=r.int(0,2),a=r.int(20,500),x=r.int(5,400);
  const D=[[`${a} + ${I('x')} = ${a+x}`,x,[a+x+a,a,x+10]],[`${I('x')} − ${a} = ${x}`,x+a,[x,x+a+10,a-x>0?a-x:x+2*a]],[`${a+x} − ${I('x')} = ${x}`,a,[a+2*x,x,a+10]]][k];
  return mkNum(r,{stem:`Số tự nhiên ${I('x')} thoả mãn ${D[0]} là`,correct:D[1],cands:D[2],f:nv,sol:`${['x = '+(a+x)+' − '+a,'x = '+x+' + '+a,'x = '+(a+x)+' − '+x][k]} = ${D[1]}.`,chk:()=>D[1]>=0});
});
N6x('m6f-4-pop',1,'TH',[4],r=>{
  const P=r.int(90000000,99999999),d=r.int(500000,999999),t=r.chance(.5),v=t?P+d:P-d;
  return mkTxt(r,{stem:`Dân số một quốc gia năm trước là ${nv(P)} người. Năm nay dân số ${t?'tăng':'giảm'} ${nv(d)} người so với năm trước. Dân số năm nay là`,correct:nv(v)+' người',wrongs:[nv(t?P-d:P+d)+' người',nv(v+100000)+' người',nv(v-10000)+' người'],
    sol:`${nv(P)} ${t?'+':MINUS} ${nv(d)} = ${nv(v)} (người).`,chk:()=>true});
});
N6x('m6f-4-airport',1,'TH',[4],r=>{
  const a=r.int(50,80)*100000+r.int(0,99)*100,b=r.int(30,50)*100000+r.int(0,99)*100,c=r.int(100,150)*100000+r.int(0,99)*100,T3=a+b+c;
  return mkTxt(r,{stem:`Nhà ga số 1 và nhà ga số 2 của một sân bay tiếp nhận được khoảng ${nv(a)} và ${nv(b)} lượt hành khách mỗi năm. Khi có thêm nhà ga số 3, cả sân bay tiếp nhận được khoảng ${nv(T3)} lượt hành khách mỗi năm. Nhà ga số 3 tiếp nhận được khoảng bao nhiêu lượt hành khách mỗi năm?`,correct:nv(c),wrongs:[nv(T3-a),nv(T3-b),nv(c+100000)],
    sol:`${nv(T3)} − ${nv(a)} − ${nv(b)} = ${nv(c)}.`,chk:()=>true});
});
TLN6x('t6f-4-quick',1,'TH',[4],r=>{
  for(;;){const a=r.int(11,89)*5,b=r.int(11,89)*5,c=(Math.ceil(a/100)*100)-a,d=(Math.ceil(b/100)*100)-b;if(!c||!d)continue;const S=a+b+c+d;if(S>9999)continue;
    return{kind:'tln',stem:`Tính một cách hợp lí: ${a} + ${b} + ${c} + ${d}.`,ans:S,unit:'',sol:`(${a} + ${c}) + (${b} + ${d}) = ${a+c} + ${b+d} = ${S}.`,chk:()=>true}}
});
N6x('m6f-4-fill',1,'NB',[4],r=>{
  const a=r.int(100,9999),b=r.int(100,9999);
  return mkNum(r,{stem:`Số thích hợp thay cho dấu “?” trong đẳng thức ? + ${nv(a)} = ${nv(a)} + ${nv(b)} là`,correct:b,cands:[a,a+b,b+1,b-a>0?b-a:b+10],f:nv,sol:`Tính chất giao hoán của phép cộng: ${nv(b)} + ${nv(a)} = ${nv(a)} + ${nv(b)}.`,chk:()=>true});
});
DS6x('ds6f-4-prop',1,'NB',[4],r=>{
  const a=r.int(10,99),b=r.int(10,99),c=r.int(10,99),s=r.int(5,40);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${a} + ${b} = ${b} + ${a}.`,f:`${a} − ${b} = ${b} − ${a}.`,why:'Phép cộng có tính giao hoán, phép trừ thì không.'},
    {t:`(${a} + ${b}) + ${c} = ${a} + (${b} + ${c}).`,f:`(${a} + ${b}) + ${c} = ${a} + ${b}·${c}.`,why:'Tính chất kết hợp.'},
    {t:`${a} + 0 = ${a}.`,f:`${a} + 0 = 0.`,why:'Cộng với 0.'},
    {t:`Hiệu ${s} − ${s+a} không là số tự nhiên.`,f:`${s} − ${s+a} = ${a}.`,why:'Phép trừ a − b thực hiện được trong ℕ khi a ≥ b.'}],chk:()=>true});
});
TL6x('tl6f-4-x',1,'TH','alg',[4],r=>{
  const a=r.int(100,900),x=r.int(50,500),b=r.int(10,99),y=r.int(10,99);
  return{kind:'tl',title:'Tìm số tự nhiên x',parts:[{pts:.5,html:`Tìm số tự nhiên ${I('x')}, biết ${I('x')} − ${a} = ${x}.`},{pts:.5,html:`Tìm số tự nhiên ${I('x')}, biết ${b+y+a} − (${I('x')} + ${b}) = ${a}.`}],
    sol:[ptxt([[`x = ${x} + ${a}.`,.25],[`x = ${x+a}.`,.25]]),ptxt([[`x + ${b} = ${b+y+a} − ${a} = ${b+y}.`,.25],[`x = ${b+y} − ${b} = ${y}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 6: Luỹ thừa với số mũ tự nhiên ===================== */
N6x('m6f-6-write',1,'NB',[6],r=>{
  const a=r.int(2,12),n=r.int(3,6),L=I('a');const t=r.chance(.3),b=t?L:a;
  return mkTxt(r,{stem:`Tích ${Array(n).fill(b).join(' · ')} viết dưới dạng một luỹ thừa là`,correct:pw6(b,n),wrongs:[...(b!==L&&a**n===n**a?[]:[pw6(n,b===L?'a':a)]),`${b}·${n}`,pw6(b,n+1),pw6(b,n-1)], /* 2·2·2·2: 4² cũng bằng 2⁴ nên không dùng làm phương án nhiễu */
    sol:`Tích của ${n} thừa số bằng nhau, mỗi thừa số bằng ${b}: ${pw6(b,n)}.`,chk:()=>true});
});
N6x('m6f-6-ten',1,'NB',[6],r=>{
  const n=r.int(3,9),t=r.chance(.5);
  return t?mkTxt(r,{stem:`Số ${nv(10**n)} viết dưới dạng luỹ thừa của 10 là`,correct:pw6(10,n),wrongs:[pw6(10,n+1),pw6(10,n-1),pw6(n,10)],sol:`Số ${nv(10**n)} có ${n} chữ số 0 sau chữ số 1 nên bằng ${pw6(10,n)}.`,chk:()=>true})
    :mkTxt(r,{stem:`Luỹ thừa ${pw6(10,n)} viết dưới dạng số tự nhiên có bao nhiêu chữ số 0?`,correct:String(n),wrongs:[String(n+1),String(n-1),String(n+2)],sol:`${pw6(10,n)} = 1${'0'.repeat(n)}: có ${n} chữ số 0.`,chk:()=>true});
});
TLN6x('t6f-6-two',1,'TH',[6],r=>{
  const k=r.pick([-2,-1,1,2]),v=2**(10+k);
  return{kind:'tln',stem:`Biết ${pw6(2,10)} = 1.024. Tính ${pw6(2,10+k)}.`,ans:v,unit:'',
    sol:k>0?`${pw6(2,10+k)} = ${pw6(2,10)}·${pw6(2,k)} = 1.024·${2**k} = ${v}.`:`${pw6(2,10+k)} = ${pw6(2,10)} : ${pw6(2,-k)} = 1.024 : ${2**(-k)} = ${v}.`,chk:()=>true};
});
N6x('m6f-6-expand',1,'TH',[6],r=>{
  for(;;){const n=r.int(101,9909),s=String(n).split('').map(Number);if(s.filter(x=>x===0).length<1)continue;const k=s.length;
    const term=(d,p)=>p===0?String(d):`${d}·${pw6(10,p)}`,parts=s.map((d,i)=>[d,k-1-i]).filter(([d])=>d);
    const ok=parts.map(([d,p])=>term(d,p)).join(' + '),w1=parts.map(([d,p])=>term(d,p+1)).join(' + '),w2=parts.map(([d,p])=>term(d,p?p-1:0)).join(' + ') /* trước 12/2026 là cách viết có thêm “+ 0” — cùng giá trị, cũng đúng */,w3=parts.map(([d,p])=>p===0?String(d):`${d}·10·${p}`).join(' + ');
    return mkTxt(r,{stem:`Số ${nv(n)} được viết thành tổng giá trị các chữ số bằng cách dùng luỹ thừa của 10 là`,correct:ok,wrongs:[w1,w3,w2].filter(x=>x!==ok),
      sol:`${nv(n)} = ${ok}.`,chk:()=>true})}
});
TLN6x('t6f-6-odd',1,'TH',[6],r=>{
  const n=r.int(4,12),t=r.chance(.5),S=n*n;
  return{kind:'tln',stem:t?`Tính tổng 1 + 3 + 5 + … + ${2*n-1}.`:`Biết 1 + 3 + 5 = 9 = ${pw6(3,2)}. Tổng 1 + 3 + 5 + … + ${2*n-1} viết được dưới dạng ${pw6(I('a'),2)} với ${I('a')} là số tự nhiên. Tìm ${I('a')}.`,ans:t?S:n,unit:'',
    sol:`Tổng có ${n} số lẻ đầu tiên nên bằng ${pw6(n,2)} = ${S}.`,chk:()=>true};
});
N6x('m6f-6-sun',1,'VD',[6],r=>{
  const a=r.int(2,9),m=r.int(18,24),n=r.int(4,9),q=m-n;
  return mkTxt(r,{stem:`Trái Đất có khối lượng khoảng ${a*10}·${pw6(10,m-1)} tấn. Mỗi giây Mặt Trời tiêu thụ ${a}·${pw6(10,n)} tấn khí hydrogen. Thời gian Mặt Trời tiêu thụ một lượng khí hydrogen bằng khối lượng Trái Đất là`,correct:`${pw6(10,q)} giây`,wrongs:[`${pw6(10,q-1)} giây`,`${pw6(10,m+n)} giây`,`${pw6(10,q+1)} giây`,`${a}·${pw6(10,q)} giây`],
    sol:`${a*10}·${pw6(10,m-1)} = ${a}·${pw6(10,m)}. Thời gian: ${a}·${pw6(10,m)} : (${a}·${pw6(10,n)}) = ${pw6(10,q)} (giây).`,chk:()=>true});
});
DS6x('ds6f-6-rule',1,'TH',[6],r=>{
  const a=r.int(3,7),m=r.int(3,7),n=r.int(2,m-1);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${pw6(a,m)} · ${pw6(a,n)} = ${pw6(a,m+n)}.`,f:`${pw6(a,m)} · ${pw6(a,n)} = ${pw6(a,m*n)}.`,why:'Nhân hai luỹ thừa cùng cơ số: giữ cơ số, cộng số mũ.'},
    {t:`${pw6(a,m)} : ${pw6(a,n)} = ${pw6(a,m-n)}.`,f:`${pw6(a,m)} : ${pw6(a,n)} = ${pw6(1,m-n)}.`,why:'Chia hai luỹ thừa cùng cơ số: giữ cơ số, trừ số mũ.'},
    {t:`${pw6(a,0)} = 1.`,f:`${pw6(a,0)} = 0.`,why:'Quy ước a⁰ = 1 (a ≠ 0).'},
    {t:`${pw6(a,2)} = ${a*a}.`,f:`${pw6(a,2)} = ${2*a}.`,why:`${a}·${a} = ${a*a}.`}],chk:()=>a!==2});
});

/* ===================== Bài 7: Thứ tự thực hiện các phép tính ===================== */
N6x('m6f-7-nest',1,'TH',[7],r=>{
  for(;;){const a=r.int(10,40),b=r.int(1,5),c=r.int(2,6),d=r.int(1,c-1),k=r.int(2,15);const inner=a+b+(c-d)**2;if(inner%k)continue;const v=inner/k;
    return mkNum(r,{stem:`Giá trị của biểu thức {${a} + [${b} + (${c} − ${d})${sup(2)}]} : ${k} là`,correct:v,cands:[(a+b+c-d)/k,(a+b+(c-d)*2)/k,(a+b+c*c-d*d)/k,v+1].filter(Number.isInteger),
      sol:`(${c} − ${d})${sup(2)} = ${(c-d)**2}; [${b} + ${(c-d)**2}] = ${b+(c-d)**2}; {${a} + ${b+(c-d)**2}} = ${inner}; ${inner} : ${k} = ${v}.`,chk:()=>true})}
});
TLN6x('t6f-7-ab',1,'TH',[7],r=>{
  const a=r.int(5,40),b=r.int(5,40),c=r.int(2,5),v=1+2*(a+b)-c*c;if(v<=0)return T.tln['t6f-7-ab'].gen(r);
  return{kind:'tln',stem:`Tính giá trị của biểu thức 1 + 2(${I('a')} + ${I('b')}) − ${pw6(c,2)} khi ${I('a')} = ${a}; ${I('b')} = ${b}.`,ans:v,unit:'',
    sol:`1 + 2·(${a} + ${b}) − ${c*c} = 1 + ${2*(a+b)} − ${c*c} = ${v}.`,chk:()=>v>0};
});
TLN6x('t6f-7-tv',1,'VD',[7],r=>{
  for(;;){const m=r.int(3,9),av=r.int(80,200),S=r.int(500,2000);const tot=S+(12-m)*av;if(tot%12)continue;const v=tot/12;
    return{kind:'tln',stem:`Trong ${m} tháng đầu năm, một cửa hàng bán được ${nv(S)} chiếc ti vi. Trong ${12-m} tháng cuối năm, trung bình mỗi tháng cửa hàng bán được ${av} chiếc. Hỏi trong cả năm, trung bình mỗi tháng cửa hàng bán được bao nhiêu chiếc ti vi?`,ans:v,unit:'chiếc',
      sol:`(${nv(S)} + ${12-m}·${av}) : 12 = ${nv(tot)} : 12 = ${v} (chiếc).`,chk:()=>true}}
});
N6x('m6f-7-floor',1,'VD',[7],r=>{
  const A=r.int(80,130),B=r.int(20,35),x=r.int(10,30),p1=r.int(25,40)*10,p2=r.int(12,20)*10,w=r.int(2,5)*10,rest=A-B-x,v=x*p1+rest*p2+(A-B)*w;
  return mkNum(r,{stem:`Căn hộ nhà bác Cường có diện tích ${A} m². Trừ bếp và nhà vệ sinh rộng ${B} m², phần sàn còn lại được lát gỗ: ${x} m² lát gỗ loại 1 giá ${p1} nghìn đồng/m², phần còn lại lát gỗ loại 2 giá ${p2} nghìn đồng/m². Tiền công lát là ${w} nghìn đồng/m². Tổng chi phí (nghìn đồng) là`,correct:v,cands:[x*p1+rest*p2,x*p1+(A-x)*p2+(A-B)*w,x*p1+rest*p2+A*w,v+p2],f:nv,
    sol:`${x}·${p1} + (${A} − ${B} − ${x})·${p2} + (${A} − ${B})·${w} = ${nv(x*p1)} + ${nv(rest*p2)} + ${nv((A-B)*w)} = ${nv(v)} (nghìn đồng).`,chk:()=>rest>0});
});
DS6x('ds6f-7-order',1,'TH',[7],r=>{
  const a=r.int(2,6),b=r.int(2,6),c=r.int(2,9),d=r.int(2,5);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`(${a} + ${b})${sup(2)} = ${(a+b)**2}.`,f:`(${a} + ${b})${sup(2)} = ${pw6(a,2)} + ${pw6(b,2)}.`,why:`(${a} + ${b})${sup(2)} = ${pw6(a+b,2)} = ${(a+b)**2} ≠ ${a*a+b*b}.`},
    {t:`${c} + ${d}·${pw6(2,3)} = ${c+d*8}.`,f:`${c} + ${d}·${pw6(2,3)} = ${(c+d)*8}.`,why:'Luỹ thừa trước, rồi nhân, cuối cùng cộng.'},
    {t:`${c*d*a} : ${d}·${a} = ${c*a*a}.`,f:`${c*d*a} : ${d}·${a} = ${c}.`,why:'Chỉ có nhân, chia: thực hiện từ trái sang phải.'},
    {t:`${a}·${pw6(b,2)} = ${a*b*b}.`,f:`${a}·${pw6(b,2)} = ${(a*b)**2}.`,why:'Tính luỹ thừa trước rồi nhân.'}],chk:()=>a*b*b!==(a*b)**2&&c*d*a/d*a!==c});
});
TL6x('tl6f-7-cube',1,'VD','real',[7],r=>{
  const w=r.int(3,5),a=r.int(3,5),e=r.int(2,4),L=[0,1,2,3].map(i=>w*(a+i)),N=L.reduce((s,x)=>s+x,0),V=N*e**3;
  return{kind:'tl',title:'Biểu thức trong thực tế',parts:[{pts:.5,html:`Một hình khối được ghép bởi các khối lập phương cạnh ${e} cm, xếp thành 4 tầng: tầng trên cùng có ${w}·${a} khối, mỗi tầng phía dưới nhiều hơn tầng liền trên ${w} khối. Lập biểu thức tính số khối lập phương và tính giá trị của nó.`},{pts:.5,html:'Tính thể tích của hình khối đó.'}],
    sol:[ptxt([[`Số khối: ${w}·${a} + ${w}·${a+1} + ${w}·${a+2} + ${w}·${a+3} = ${w}·(${a} + ${a+1} + ${a+2} + ${a+3}).`,.25],[`= ${w}·${4*a+6} = ${N} (khối).`,.25]]),ptxt([[`Thể tích mỗi khối: ${pw6(e,3)} = ${e**3} (cm³).`,.25],[`Thể tích hình khối: ${N}·${e**3} = ${nv(V)} (cm³).`,.25]])],chk:()=>true};
});
TLN6x('t6f-7-pow',1,'TH',[7],r=>{
  for(;;){const a=r.int(50,150),b=r.int(30,80),c=r.int(8,12),d=r.int(2,3),e=r.int(2,3),f=r.int(2,4);const in1=c-d*e;if(in1<1||in1*in1>b)continue;const v=a+(b-in1*in1)+f**3;
    return{kind:'tln',stem:`Tính giá trị của biểu thức ${a} + [${b} − (${c} − ${d}·${e})${sup(2)}] + ${pw6(f,3)}.`,ans:v,unit:'',
      sol:`(${c} − ${d*e})${sup(2)} = ${in1*in1}; [${b} − ${in1*in1}] = ${b-in1*in1}; ${a} + ${b-in1*in1} + ${f**3} = ${v}.`,chk:()=>true}}
});

/* ===================== Bài 8: Quan hệ chia hết và tính chất ===================== */
N6x('m6f-8-bội',2,'NB',[8],r=>{
  const k=r.pick([3,4,6,7,8,9]),ok=k*r.int(3,15),W=[];while(W.length<3){const x=r.int(10,140);if(x%k&&!W.includes(x))W.push(x)}
  return mkTxt(r,{stem:`Trong các số sau, số nào là bội của ${k}?`,correct:String(ok),wrongs:W.map(String),sol:`${ok} = ${k}·${ok/k} nên ${ok} là bội của ${k}.`,chk:()=>true});
});
N6x('m6f-8-uoc',2,'TH',[8],r=>{
  const n=r.pick([12,18,20,24,28,30,36,40,42,45,48]),d=divs6(n),big=r.int(2,6),U=d.filter(x=>x>big);if(U.length<2)return T.nlc['m6f-8-uoc'].gen(r);
  return mkTxt(r,{stem:`Các số tự nhiên ${I('y')} thoả mãn ${I('y')} ∈ Ư(${n}) và ${I('y')} > ${big} là`,correct:U.join('; '),wrongs:[...new Set([d.filter(x=>x>=big-1).join('; '),U.slice(0,-1).join('; '),U.slice(1).join('; '),[...U,n*2].join('; '),d.filter(x=>x>big&&x<n).join('; '),[...U,big].sort((x,y)=>x-y).join('; '),d.filter(x=>x<=big).join('; ')])].filter(x=>x&&x!==U.join('; ')),
    sol:`Ư(${n}) = ${set6(d)}; các ước lớn hơn ${big} là ${U.join('; ')}.`,chk:()=>U.length>1});
});
TLN6x('t6f-8-bx',2,'TH',[8],r=>{
  const k=r.int(3,13),N=k*r.int(5,12)+r.int(0,k-1),c=Math.ceil(N/k);
  return{kind:'tln',stem:`Có bao nhiêu số tự nhiên ${I('x')} thoả mãn ${I('x')} ∈ B(${k}) và ${I('x')} < ${N}?`,ans:c,unit:'',
    sol:`Các bội của ${k} nhỏ hơn ${N}: 0; ${k}; ${2*k}; …; ${(c-1)*k}. Có ${c} số.`,chk:()=>(c-1)*k<N&&c*k>=N};
});
N6x('m6f-8-group',2,'TH',[8],r=>{
  const n=r.pick([24,30,36,40,45,48,60]),lo=2,hi=r.int(8,12),ok=divs6(n).filter(d=>d>=lo&&d<=hi);
  const g=r.pick(ok),bad=[...Array(hi-lo+1).keys()].map(i=>i+lo).filter(d=>n%d);if(bad.length<3)return T.nlc['m6f-8-group'].gen(r);
  return mkTxt(r,{stem:`Đội thể thao có ${n} vận động viên. Huấn luyện viên chia đều thành các nhóm, mỗi nhóm có ít nhất ${lo} người và không quá ${hi} người. Số người mỗi nhóm có thể là`,correct:`${g} người`,wrongs:r.shuffle(bad).slice(0,3).map(x=>x+' người'),
    sol:`Số người mỗi nhóm là ước của ${n} trong khoảng từ ${lo} đến ${hi}: ${ok.join('; ')}.`,chk:()=>true});
});
DS6x('ds6f-8-sum',2,'TH',[8],r=>{
  const k=r.pick([5,7,8,9]),a=k*r.int(3,30),b=k*r.int(3,30),c=k*r.int(3,30)+r.int(1,k-1),m=r.int(10,99);if(a===b)return T.ds['ds6f-8-sum'].gen(r);
  return mkDS(r,{stem:'Không thực hiện phép tính, xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${a} + ${b} chia hết cho ${k}.`,f:`${a} + ${b} không chia hết cho ${k}.`,why:`Cả hai số hạng đều chia hết cho ${k}.`},
    {t:`${a} + ${c} không chia hết cho ${k}.`,f:`${a} + ${c} chia hết cho ${k}.`,why:`${a} chia hết cho ${k}, ${c} không chia hết cho ${k}.`},
    {t:`${m}·${k} + ${b} chia hết cho ${k}.`,f:`${m}·${k} + ${b} không chia hết cho ${k}.`,why:`${m}·${k} và ${b} đều chia hết cho ${k}.`},
    {t:`${Math.max(a,b)} − ${Math.min(a,b)} chia hết cho ${k}.`,f:`${Math.max(a,b)} − ${Math.min(a,b)} không chia hết cho ${k}.`,why:'Hiệu hai số chia hết cho k thì chia hết cho k.'}],chk:()=>a!==b});
});
TLN6x('t6f-8-team',2,'TH',[8],r=>{
  const n=r.pick([24,30,36,40,42,48,60]),c=divs6(n).filter(d=>d>1&&d<n).length;
  return{kind:'tln',stem:`Cô giáo muốn chia đều ${n} học sinh thành các nhóm (nhiều hơn 1 nhóm, mỗi nhóm nhiều hơn 1 người). Có bao nhiêu cách chọn số nhóm?`,ans:c,unit:'cách',
    sol:`Số nhóm là ước của ${n}, khác 1 và khác ${n}: ${divs6(n).filter(d=>d>1&&d<n).join('; ')}. Có ${c} cách.`,chk:()=>true};
});
TL6x('tl6f-8-div',2,'TH','alg',[8],r=>{
  const k=r.pick([3,4,6,7]),a=k*r.int(10,40),b=r.int(2,9),c=r.int(1,k-1);
  return{kind:'tl',title:'Quan hệ chia hết',parts:[{pts:.5,html:`Không tính giá trị, giải thích vì sao ${a}·${b} + ${k*r.int(2,9)} chia hết cho ${k}.`},{pts:.5,html:`Tìm số tự nhiên ${I('x')} nhỏ nhất, khác 0, để ${a} + ${I('x')} chia hết cho ${k}; và để ${a} + ${c} + ${I('x')} chia hết cho ${k}.`}],
    sol:[ptxt([[`${a} chia hết cho ${k} nên ${a}·${b} chia hết cho ${k}.`,.25],[`Số hạng thứ hai cũng chia hết cho ${k} nên tổng chia hết cho ${k}.`,.25]]),ptxt([[`${a} chia hết cho ${k} nên x phải chia hết cho ${k}: x nhỏ nhất khác 0 là ${k}.`,.25],[`${a} + ${c} + x chia hết cho ${k} khi ${c} + x chia hết cho ${k}: x = ${k-c}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 9: Dấu hiệu chia hết ===================== */
N6x('m6f-9-group',2,'TH',[9],r=>{
  const k=r.pick([3,9]),n=r.int(100,400),ok=n%k===0;
  return mkTxt(r,{stem:`Khối 6 có ${n} học sinh đi dã ngoại. Cô phụ trách muốn chia đều số học sinh thành ${k} nhóm. Khẳng định nào sau đây đúng?`,correct:ok?`Chia được, vì tổng các chữ số của ${n} chia hết cho ${k}`:`Không chia được, vì tổng các chữ số của ${n} không chia hết cho ${k}`,
    wrongs:ok?[`Không chia được, vì ${n} là số ${n%2?'lẻ':'chẵn'}`,`Không chia được, vì chữ số tận cùng của ${n} khác 0`,`Chia được, vì ${n} chia hết cho 2`]:[`Chia được, vì ${n} có ba chữ số`,`Chia được, vì chữ số tận cùng của ${n} là ${n%10}`,`Không chia được, vì ${n} không chia hết cho 2`],
    sol:`Tổng các chữ số của ${n} là ${dsum6(n)}, ${ok?'':'không '}chia hết cho ${k}.`,chk:()=>!(ok&&n%2===1&&false)});
});
N6x('m6f-9-star',2,'TH',[9],r=>{
  const a=r.int(10,99),k=r.pick([2,3,5,9]),base=a*10,ok=[...Array(10).keys()].filter(d=>(base+d)%k===0);
  if(ok.length>2&&k!==2)return T.nlc['m6f-9-star'].gen(r);
  const W=[...Array(10).keys()].filter(d=>!ok.includes(d));
  return mkTxt(r,{stem:`Chữ số thích hợp thay cho dấu * để số ${a}* chia hết cho ${k} là`,correct:ok.join(' hoặc '),wrongs:[...new Set([r.shuffle(W).slice(0,ok.length).sort((x,y)=>x-y).join(' hoặc '),r.shuffle(W).slice(0,ok.length).sort((x,y)=>x-y).join(' hoặc '),[...ok,W[0]].sort((x,y)=>x-y).join(' hoặc '),String(W[1]),String(W[2])])].filter(x=>x!==ok.join(' hoặc ')),
    sol:k===2||k===5?`Số chia hết cho ${k} có chữ số tận cùng là ${k===2?'0; 2; 4; 6; 8':'0 hoặc 5'}: * = ${ok.join(' hoặc ')}.`:`Tổng chữ số ${dsum6(a)} + * phải chia hết cho ${k}: * = ${ok.join(' hoặc ')}.`,chk:()=>ok.length>0});
});
TLN6x('t6f-9-make',2,'TH',[9],r=>{
  for(;;){const ds=distinctInts(r,3,1,9),Z=r.chance(.5)?[0,...ds.slice(0,2)]:ds,k=r.pick([2,5]);
    const nums=[];for(const a of Z)for(const b of Z)for(const c of Z)if(a&&a!==b&&a!==c&&b!==c){const n=a*100+b*10+c;if(n%k===0)nums.push(n)}
    if(!nums.length)continue;
    return{kind:'tln',stem:`Dùng ba chữ số ${Z.join('; ')}, có thể viết được bao nhiêu số tự nhiên có ba chữ số khác nhau và chia hết cho ${k}?`,ans:nums.length,unit:'số',
      sol:`Các số đó là ${nums.join('; ')}.`,chk:()=>true}}
});
DS6x('ds6f-9-four',2,'TH',[9],r=>{
  const n=r.int(100,999)*10+r.pick([0,5,2,4,6]),s=dsum6(n);
  return mkDS(r,{stem:`Cho số ${nv(n)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${nv(n)} ${n%2?'không ':''}chia hết cho 2.`,f:`${nv(n)} ${n%2?'':'không '}chia hết cho 2.`,why:`Chữ số tận cùng là ${n%10}.`},
    {t:`${nv(n)} ${n%5?'không ':''}chia hết cho 5.`,f:`${nv(n)} ${n%5?'':'không '}chia hết cho 5.`,why:`Chữ số tận cùng là ${n%10}.`},
    {t:`Tổng các chữ số của ${nv(n)} là ${s}, nên ${nv(n)} ${s%3?'không ':''}chia hết cho 3.`,f:`Tổng các chữ số của ${nv(n)} là ${s}, nên ${nv(n)} ${s%3?'':'không '}chia hết cho 3.`,why:'Dấu hiệu chia hết cho 3.'},
    {t:`${nv(n)} ${s%9?'không ':''}chia hết cho 9.`,f:`${nv(n)} ${s%9?'':'không '}chia hết cho 9.`,why:`Tổng các chữ số là ${s}.`}],chk:()=>true});
});
TLN6x('t6f-9-team',2,'TH',[9],r=>{
  const k=9,n=r.int(100,300),rem=n%k;
  return{kind:'tln',stem:`Có ${n} học sinh tham gia chương trình bóng đá, được chia thành các đội, mỗi đội cần 9 học sinh. Đội cuối cùng thiếu bao nhiêu học sinh để đủ 9 người? (Ghi 0 nếu chia vừa đủ.)`,ans:rem?k-rem:0,unit:'',
    sol:`Tổng các chữ số của ${n} là ${dsum6(n)}; ${n} chia 9 dư ${rem}. ${rem?`Đội cuối có ${rem} học sinh, thiếu ${k-rem} người.`:'Chia vừa đủ.'}`,chk:()=>true};
});
TL6x('tl6f-9-pick',2,'TH','alg',[9],r=>{
  const xs=[...new Set(distinctInts(r,5,100,2100).map(x=>x-x%5+r.pick([0,0,3,5])))];if(xs.length<5)return T.tl['tl6f-9-pick'].gen(r);const d2=xs.filter(x=>x%2===0),d5=xs.filter(x=>x%5===0),d3=xs.filter(x=>x%3===0),d9=xs.filter(x=>x%9===0);
  const L=a=>a.length?a.map(nv).join('; '):'không có';
  return{kind:'tl',title:'Dấu hiệu chia hết',parts:[{pts:.5,html:`Trong các số ${xs.map(nv).join('; ')}, số nào chia hết cho 2, số nào chia hết cho 5?`},{pts:.5,html:'Trong các số trên, số nào chia hết cho 3, số nào chia hết cho 9?'}],
    sol:[ptxt([[`Chia hết cho 2: ${L(d2)}.`,.25],[`Chia hết cho 5: ${L(d5)}.`,.25]]),ptxt([[`Chia hết cho 3: ${L(d3)}.`,.25],[`Chia hết cho 9: ${L(d9)}.`,.25]])],chk:()=>new Set(xs).size===5};
});

/* ===================== Bài 10: Số nguyên tố ===================== */
N6x('m6f-10-check',2,'TH',[10],r=>{
  const P=[89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199],C=[91,119,121,133,143,161,169,187,203,209,221,125,2013,2018,111,117];
  const t=r.chance(.5),ok=r.pick(t?P:C),W=r.shuffle(t?C:P).slice(0,3);
  return mkTxt(r,{stem:`Trong các số sau, số nào là ${t?'số nguyên tố':'hợp số'}?`,correct:nv(ok),wrongs:W.map(nv),sol:t?`${ok} không chia hết cho số nguyên tố nào nhỏ hơn hoặc bằng ${Math.floor(Math.sqrt(ok))}.`:`${ok} = ${facH(ok)} nên là hợp số.`,chk:()=>isPr6(ok)===t});
});
N6x('m6f-10-fix',2,'TH',[10],r=>{
  const n=r.pick([60,72,84,90,96,100,108,120,126,140,150,168,180,210]),ok=facH(n),f=fac6(n);
  const w1=f.map(([p,e])=>p+(e>1?sup(e-1):'')).join('·'),w2=`${f[0][0]}·${n/f[0][0]}`,w3=f.map(([p,e])=>e>1?`${p**e}`:String(p)).join('·');
  return mkTxt(r,{stem:`Kết quả phân tích số ${n} ra thừa số nguyên tố là`,correct:ok,wrongs:[...new Set([w1,w2,w3,`2·${n/2}`,f.map(([p,e],i)=>i===0?p+sup(e+1):(e>1?p+sup(e):String(p))).join('·'),f.length>1?[...f.slice(0,-2).map(([p,e])=>e>1?p+sup(e):String(p)),String(f.slice(-2).reduce((m,[p,e])=>m*p**e,1))].join('·'):`1·${n}`])].filter(x=>x!==ok),sol:`${n} = ${ok}.`,chk:()=>true});
});
DS6x('ds6f-10-claim',2,'TH',[10],r=>{
  const n=r.pick([30,42,66,70,78,105,110]),ps=fac6(n).map(x=>x[0]);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`Các ước nguyên tố của ${n} là ${ps.join('; ')}.`,f:`Các ước nguyên tố của ${n} là ${ps.slice(0,-1).join('; ')}.`,why:`${n} = ${facH(n)}.`},
    {t:'Ước nguyên tố nhỏ nhất của một số chẵn là 2.',f:'Tích của hai số nguyên tố bất kì luôn là số lẻ.',why:'2·3 = 6 là số chẵn; mọi số chẵn đều chia hết cho 2.'},
    {t:'Có số chẵn là số nguyên tố.',f:'Mọi số chẵn đều là hợp số.',why:'2 là số nguyên tố chẵn.'},
    {t:'Có bội của 3 không phải là hợp số.',f:'Mọi bội của 3 đều là hợp số.',why:'3 là bội của 3 và là số nguyên tố.'}],chk:()=>true});
});
TLN6x('t6f-10-rows',2,'VD',[10],r=>{
  const n=r.pick([24,30,33,36,40,42,45,48,60]),c=divs6(n).filter(d=>d>1&&d<n).length;
  return{kind:'tln',stem:`Đội tiêu binh có ${n} chiến sĩ cần xếp thành các hàng, mỗi hàng có số người như nhau (nhiều hơn 1 hàng và mỗi hàng nhiều hơn 1 người). Có bao nhiêu cách xếp?`,ans:c,unit:'cách',
    sol:`${n} = ${facH(n)}. Số hàng là ước của ${n} khác 1 và ${n}: ${divs6(n).filter(d=>d>1&&d<n).join('; ')}. Có ${c} cách.`,chk:()=>true};
});
TLN6x('t6f-10-small',2,'TH',[10],r=>{
  const n=r.pick([91,119,133,143,161,187,203,209,221,247,253,299,323,377,391]),p=fac6(n)[0][0],t=r.chance(.5);
  return{kind:'tln',stem:t?`Tìm ước nguyên tố nhỏ nhất của ${n}.`:`Số ${n} là tích của hai số nguyên tố. Tìm số nguyên tố lớn hơn.`,ans:t?p:n/p,unit:'',
    sol:`${n} = ${p}·${n/p}.`,chk:()=>fac6(n).length===2&&fac6(n).every(x=>x[1]===1)};
});
TL6x('tl6f-10-sieve',2,'TH','alg',[10],r=>{
  const a=r.pick([20,30,40]),b=a+10,ps=[...Array(b-a+1).keys()].map(i=>i+a).filter(isPr6),n=r.pick([84,90,126,150,180,198,220,252]);
  return{kind:'tl',title:'Số nguyên tố, hợp số',parts:[{pts:.5,html:`Liệt kê các số nguyên tố lớn hơn ${a} và nhỏ hơn ${b}.`},{pts:.5,html:`Phân tích số ${n} ra thừa số nguyên tố rồi cho biết ${n} chia hết cho những số nguyên tố nào.`}],
    sol:[ptxt([[`Loại các số chia hết cho 2, 3, 5, 7.`,.25],[`Các số nguyên tố: ${ps.join('; ')}.`,.25]]),ptxt([[`${n} = ${facH(n)}.`,.25],[`${n} chia hết cho các số nguyên tố ${fac6(n).map(x=>x[0]).join('; ')}.`,.25]])],chk:()=>ps.length>0};
});

/* ===================== Bài 13: Tập hợp các số nguyên ===================== */
N6x('m6f-13-sea',3,'NB',[13],r=>{
  const D=r.pick([['Độ sâu lớn nhất của một vịnh là {v} m dưới mực nước biển','m',80],['Nhiệt độ trung bình tháng 1 ở một vùng là {v} °C dưới 0 °C','°C',25],['Một núi lửa phun cột tro từ độ sâu {v} m dưới mực nước biển','m',700],['Cá voi xanh lặn sâu {v} m dưới mặt nước biển','m',2500]]);
  const v=Math.round(D[2]*r.int(6,14)/10);
  return mkTxt(r,{stem:`${D[0].replace('{v}',nv(v))}. Số nguyên biểu thị thông tin này là`,correct:`${nv(-v)} ${D[1]}`,wrongs:[`${nv(v)} ${D[1]}`,`${nv(-v-10)} ${D[1]}`,`${nv(-Math.round(v/10))} ${D[1]}`],sol:`“Dưới” mực 0 được biểu thị bằng số âm: ${nv(-v)}.`,chk:()=>true});
});
N6x('m6f-13-axis',3,'TH',[13],r=>{
  const a=r.int(-8,-1),k=r.int(2,6),t=r.chance(.5),v=t?a+k:a-k;
  return mkNum(r,{stem:`Trên trục số nằm ngang, điểm ${I('M')} biểu diễn số ${sg(a)}. Điểm ${I('N')} nằm bên ${t?'phải':'trái'} ${I('M')} và cách ${I('M')} ${k} đơn vị. Điểm ${I('N')} biểu diễn số`,correct:v,cands:[t?a-k:a+k,-v,v+1],ok:()=>true,f:sg,sol:`${sg(a)} ${t?'+':MINUS} ${k} = ${sg(v)}.`,chk:()=>true});
});
N6x('m6f-13-cmp2',3,'TH',[13],r=>{
  const a=r.int(10,3999),b=a+r.int(1,150),t=r.chance(.5),sg=nv;
  return mkTxt(r,{stem:'Khẳng định nào sau đây đúng?',correct:t?`${sg(-a)} > ${sg(-b)}`:`${sg(-b)} < ${sg(-a)}`,wrongs:[`${sg(-a)} < ${sg(-b)}`,`${sg(-b)} > ${sg(-a)}`,`${sg(-a)} > 0`,`${sg(-b)} > ${sg(a)}`].slice(0,3),
    sol:`Với hai số nguyên âm, số nào có số đối lớn hơn thì nhỏ hơn: ${a} < ${b} nên ${sg(-a)} > ${sg(-b)}.`,chk:()=>true});
});
TLN6x('t6f-13-sum',3,'TH',[13],r=>{
  const a=r.int(-9,-1),b=r.int(1,9),le=r.chance(.5),xs=[...Array(b-a+1).keys()].map(i=>i+a).filter(x=>le?x>a&&x<=b:x>=a&&x<b),s=xs.reduce((p,q)=>p+q,0);
  return{kind:'tln',stem:`Tính tổng các phần tử của tập hợp {${I('x')} ∈ ℤ | ${sg(a)} ${le?'<':'≤'} ${I('x')} ${le?'≤':'<'} ${b}}.`,ans:s,unit:'',
    sol:`Các phần tử: ${xs.map(sg).join('; ')}. Tổng: ${sg(s)}.`,chk:()=>true};
});
DS6x('ds6f-13-set',3,'TH',[13],r=>{
  const a=r.int(-5,-2),b=r.int(Math.max(2,-a),6),xs=[...Array(b-a-1).keys()].map(i=>i+a+1);
  return mkDS(r,{stem:`Cho tập hợp ${I('A')} = {${I('x')} ∈ ℤ | ${sg(a)} < ${I('x')} < ${b}}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('A')} = ${set6(xs).replace(/-/g,MINUS)}.`,f:`${I('A')} = ${set6([a,...xs]).replace(/-/g,MINUS)}.`,why:`Các số nguyên lớn hơn ${sg(a)} và nhỏ hơn ${b}.`},
    {t:`${I('A')} có ${xs.length} phần tử.`,f:`${I('A')} có ${xs.length+2} phần tử.`,why:`Đếm các phần tử của A.`},
    {t:`Số nhỏ nhất của ${I('A')} là ${sg(a+1)}.`,f:`Số nhỏ nhất của ${I('A')} là ${sg(a)}.`,why:`${sg(a)} không thuộc A.`},
    {t:`Số đối của mỗi phần tử âm của ${I('A')} cũng thuộc ${I('A')}.`,f:`${sg(b)} ∈ ${I('A')}.`,why:`Các phần tử âm của A là ${xs.filter(x=>x<0).map(sg).join('; ')}; số đối của chúng là ${xs.filter(x=>x<0).map(x=>-x).join('; ')}, đều nhỏ hơn ${b} nên thuộc A.`,whyF:`A chỉ gồm các số nguyên nhỏ hơn ${b} nên ${b} ∉ A.`}],chk:()=>-a-1<b});
});
TL6x('tl6f-13-order',3,'TH','alg',[13],r=>{
  const xs=distinctInts(r,7,-30,30),s=[...xs].sort((a,b)=>a-b);
  return{kind:'tl',title:'Tập hợp các số nguyên',parts:[{pts:.5,html:`Sắp xếp các số sau theo thứ tự tăng dần: ${xs.map(sg).join('; ')}.`},{pts:.5,html:`Viết số đối của mỗi số âm ở trên. Trong các số đã cho, số nào có số đối lớn nhất?`}],
    sol:[ptxt([[`Số âm < 0 < số dương; trong các số âm, số có số đối lớn hơn thì nhỏ hơn.`,.25],[`${s.map(sg).join(' < ')}.`,.25]]),ptxt([[`Số đối: ${xs.filter(x=>x<0).map(x=>`${sg(x)} → ${-x}`).join('; ')||'không có số âm'}.`,.25],[`Số có số đối lớn nhất là số nhỏ nhất: ${sg(s[0])}.`,.25]])],chk:()=>true};
});

/* ===================== Bài 14, 15: Cộng, trừ số nguyên; quy tắc dấu ngoặc ===================== */
N6x('m6f-14-boat',3,'TH',[14],r=>{
  const a=r.int(5,20),b=r.int(3,15),t=r.chance(.5),v=t?Math.abs(a-b):a+b;if(a===b)return T.nlc['m6f-14-boat'].gen(r);
  return mkNum(r,{stem:`Hai ca nô cùng xuất phát từ C. Quy ước chiều từ C đến B là chiều dương. Vận tốc của hai ca nô lần lượt là ${a} km/h và ${t?b:sg(-b)} km/h. Sau 1 giờ, hai ca nô cách nhau bao nhiêu kilômét?`,correct:v,cands:[t?a+b:Math.abs(a-b),a,b,v+5].filter(x=>x>0),f:x=>x+' km',
    sol:t?`Hai ca nô đi cùng chiều: ${a} − ${b} = ${a-b}, cách nhau ${v} km.`:`Hai ca nô đi ngược chiều: ${a} − (${sg(-b)}) = ${a+b} km.`,chk:()=>a!==b});
});
N6x('m6f-14-sum',3,'NB',[14],r=>{
  const a=r.nz(-30,30),b=r.nz(-30,30),t=r.chance(.5),v=t?a+b:a-b;
  return mkNum(r,{stem:`Kết quả của phép tính ${pz(a)} ${t?'+':MINUS} ${pz(b)} là`,correct:v,cands:[t?a-b:a+b,-v,-(t?a-b:a+b),Math.abs(a)+Math.abs(b)],ok:()=>true,f:sg,sol:`${pz(a)} ${t?'+':MINUS} ${pz(b)} = ${sg(v)}.`,chk:()=>true});
});
TLN6x('t6f-14-temp',3,'TH',[14],r=>{
  const a=r.int(-10,5),u=r.int(3,12),d=r.int(5,20),v=a+u-d;
  return{kind:'tln',stem:`Nhiệt độ lúc sáng sớm ở một thành phố là ${sg(a)} °C. Đến trưa nhiệt độ tăng ${u} °C, đến đêm lại giảm ${d} °C so với buổi trưa. Nhiệt độ lúc đêm là bao nhiêu độ C?`,ans:v,unit:'°C',
    sol:`${sg(a)} + ${u} − ${d} = ${sg(v)} (°C).`,chk:()=>true};
});
N6x('m6f-15-axis',3,'NB',[15],r=>{
  const k=r.int(3,20),t=r.chance(.5);
  return mkTxt(r,{stem:`Trên trục số nằm ngang (chiều dương từ trái sang phải), điểm ${I('A')} cách gốc ${I('O')} ${k} đơn vị và nằm bên ${t?'trái':'phải'} gốc ${I('O')}. Điểm ${I('A')} biểu diễn số`,correct:t?sg(-k):String(k),wrongs:[t?String(k):sg(-k),'0',t?sg(-k-1):String(k+1)],sol:`Bên ${t?'trái':'phải'} gốc O là các số ${t?'âm':'dương'}.`,chk:()=>true});
});
TLN6x('t6f-15-x',3,'TH',[15],r=>{
  const a=r.int(100,400),b=r.int(10,99),x=r.nz(-300,300),v=-a-(b+x);
  return{kind:'tln',stem:`Tính giá trị của biểu thức (${sg(-a)}) − (${b} + ${I('x')}) khi ${I('x')} = ${sg(x)}.`,ans:v,unit:'',
    sol:`(${sg(-a)}) − (${b} + ${pz(x)}) = ${sg(-a)} − ${pz(b+x)} = ${sg(v)}.`,chk:()=>String(v).length<=4};
});
TLN6x('t6f-15-quick',3,'TH',[15],r=>{
  const a=r.int(1000,5000),b=r.int(100,400),c=r.int(100,400),d=r.int(1,9),v=d+b-c;
  return{kind:'tln',stem:`Tính một cách hợp lí: ${nv(a+d)} + ${b} − ${nv(a)} − ${c}.`,ans:v,unit:'',
    sol:`(${nv(a+d)} − ${nv(a)}) + (${b} − ${c}) = ${d} + ${pz(b-c)} = ${sg(v)}.`,chk:()=>true};
});
DS6x('ds6f-15-brk',3,'TH',[14,15],r=>{
  const a=r.int(10,99),b=r.int(10,99),c=r.int(10,99);if(a===b||b===c)return T.ds['ds6f-15-brk'].gen(r);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:`${a} − (${b} − ${c}) = ${a} − ${b} + ${c}.`,f:`${a} − (${b} − ${c}) = ${a} − ${b} − ${c}.`,why:'Bỏ ngoặc có dấu “−” đằng trước thì đổi dấu các số hạng trong ngoặc.'},
    {t:`${a} + (${sg(-b)} + ${c}) = ${a} − ${b} + ${c}.`,f:`${a} + (${sg(-b)} + ${c}) = ${a} + ${b} − ${c}.`,why:'Bỏ ngoặc có dấu “+” thì giữ nguyên dấu.'},
    {t:`(${a} + ${b}) − (${a} − ${c}) = ${b+c}.`,f:`(${a} + ${b}) − (${a} − ${c}) = ${b-c===b+c?b:b-c}.`,why:`= ${a} + ${b} − ${a} + ${c} = ${b+c}.`},
    {t:`Số đối của ${sg(a-b)} là ${sg(b-a)}.`,f:`Số đối của ${sg(a-b)} là ${sg(a-b)}.`,why:'Hai số đối nhau có tổng bằng 0.'}],chk:()=>a!==b});
});
TL6x('tl6f-15-set',3,'TH','alg',[15],r=>{
  const a=r.int(3,7),b=r.int(-9,-5),c=r.int(-2,-1),S=[...Array(2*a-1).keys()].map(i=>i-a+1),T2=[...Array(c-b).keys()].map(i=>i+b+1).filter(x=>x<=c);
  return{kind:'tl',title:'Quy tắc dấu ngoặc',parts:[{pts:.5,html:`Liệt kê các phần tử của tập hợp ${I('S')} = {${I('x')} ∈ ℤ | ${sg(-a)} < ${I('x')} < ${a}} rồi tính tổng của chúng.`},{pts:.5,html:`Liệt kê các phần tử của tập hợp ${I('T')} = {${I('x')} ∈ ℤ | ${sg(b)} < ${I('x')} ≤ ${sg(c)}} rồi tính tổng của chúng.`}],
    sol:[ptxt([[`${I('S')} = {${S.map(sg).join('; ')}}.`,.25],[`Các cặp số đối có tổng 0 nên tổng bằng 0.`,.25]]),ptxt([[`${I('T')} = {${T2.map(sg).join('; ')}}.`,.25],[`Tổng: ${sg(T2.reduce((p,q)=>p+q,0))}.`,.25]])],chk:()=>T2.length>0};
});

/* ===================== Bài 16, 17: Phép nhân số nguyên; chia hết, ước và bội ===================== */
N6x('m6f-16-count',3,'NB',[16],r=>{
  const k=r.int(1,6),t=k%2===1;
  return mkTxt(r,{stem:`Một tích có ${k} thừa số mang dấu âm, các thừa số còn lại đều dương (khác 0). Tích đó`,correct:t?'mang dấu âm':'mang dấu dương',wrongs:[t?'mang dấu dương':'mang dấu âm','bằng 0','có thể âm hoặc dương'],
    sol:`Số thừa số âm là ${k} (${t?'lẻ':'chẵn'}) nên tích mang dấu ${t?'âm':'dương'}.`,chk:()=>true});
});
TLN6x('t6f-16-dart',3,'VD',[16],r=>{
  const P=[10,7,3,-1,-3],c=P.map(()=>r.int(0,3)),v=P.reduce((s,p,i)=>s+p*c[i],0);
  return{kind:'tln',stem:`Bia ném tiêu có năm vòng với số điểm lần lượt là 10; 7; 3; −1; −3. Bạn An ném trúng các vòng đó lần lượt ${c.join('; ')} lần. Tính tổng số điểm của An.`,ans:v,unit:'điểm',
    sol:`${P.map((p,i)=>`${c[i]}·${pz(p)}`).join(' + ')} = ${sg(v)}.`,chk:()=>true};
});
N6x('m6f-16-quick',3,'TH',[16],r=>{
  const a=r.int(2,9),b=r.int(100,999),c=r.int(100,999),v=a*(b-c);if(b===c)return T.nlc['m6f-16-quick'].gen(r);
  return mkNum(r,{stem:`Giá trị của biểu thức ${a}·${pz(b)} + ${a}·(${sg(-c)}) là`,correct:v,cands:[a*(b+c),-v,a*b-c,v+a],ok:()=>true,f:nv,sol:`${a}·(${b} − ${c}) = ${a}·${pz(b-c)} = ${nv(v)}.`,chk:()=>b!==c});
});
DS6x('ds6f-16-mn',3,'TH',[16],r=>{
  const n=r.int(2,9),m=r.int(2,9),P=n*m;
  return mkDS(r,{stem:`Cho hai số tự nhiên ${I('n')}, ${I('m')} có tích ${I('n')}·${I('m')} = ${P}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('n')}·(${MINUS}${I('m')}) = ${sg(-P)}.`,f:`${I('n')}·(${MINUS}${I('m')}) = ${P}.`,why:'Nhân hai số khác dấu được số âm.'},
    {t:`(${MINUS}${I('n')})·(${MINUS}${I('m')}) = ${P}.`,f:`(${MINUS}${I('n')})·(${MINUS}${I('m')}) = ${sg(-P)}.`,why:'Nhân hai số cùng dấu được số dương.'},
    {t:`(${MINUS}${I('n')})·${I('m')}·(${MINUS}1) = ${P}.`,f:`(${MINUS}${I('n')})·${I('m')}·(${MINUS}1) = ${sg(-P)}.`,why:'Có hai thừa số âm.'},
    {t:`${I('n')}·${I('m')}·0 = 0.`,f:`${I('n')}·${I('m')}·0 = ${P}.`,why:'Nhân với 0 được 0.'}],chk:()=>true});
});
TL6x('tl6f-16-cloth',3,'VD','real',[16,17],r=>{
  const a=r.int(15,25)*10,b=r.int(10,20)*10,x=r.int(1,4),y=r.int(1,4),v=a*x-b*y;if(v===0)return T.tl['tl6f-16-cloth'].gen(r);
  return{kind:'tl',title:'Phép nhân số nguyên trong thực tế',parts:[{pts:.5,html:`Một xí nghiệp mỗi ngày may ${a} bộ quần áo nữ và ${b} bộ quần áo nam. Khi may theo mẫu mới, vải may mỗi bộ nữ tăng ${x} dm, mỗi bộ nam giảm ${y} dm. Viết biểu thức số tính lượng vải thay đổi (dm) mỗi ngày.`},{pts:.5,html:'Tính giá trị biểu thức đó và cho biết lượng vải tăng hay giảm bao nhiêu mét.'}],
    sol:[ptxt([[`Tăng biểu thị bằng số dương, giảm bằng số âm.`,.25],[`Biểu thức: ${a}·${x} + ${b}·(${sg(-y)}).`,.25]]),ptxt([[`= ${a*x} − ${b*y} = ${sg(v)} (dm).`,.25],[v>=0?`Lượng vải tăng ${dec(v/10,v%10?1:0)} m.`:`Lượng vải giảm ${dec(-v/10,v%10?1:0)} m.`,.25]])],chk:()=>v!==0};
});
N6x('m6f-17-pair',3,'TH',[17],r=>{
  const n=r.pick([12,15,18,20,24]),d=divs6(n),U=[...d,...d.map(x=>-x)];const pairs=[];for(const a of U)for(const b of U)if(a<b)pairs.push([a,b]);
  const [a,b]=r.pick(pairs.filter(p=>p[0]+p[1]<0)),s=a+b;
  const ok=pairs.filter(p=>p[0]+p[1]===s);if(ok.length!==1)return T.nlc['m6f-17-pair'].gen(r);
  return mkTxt(r,{stem:`Hai ước của ${n} có tổng bằng ${sg(s)} là`,correct:`${sg(a)} và ${sg(b)}`,wrongs:[`${sg(-a)} và ${sg(-b)}`,`${sg(a)} và ${sg(-b)}`,`${sg(-a)} và ${sg(b)}`],sol:`${sg(a)} và ${sg(b)} đều là ước của ${n} và ${sg(a)} + ${pz(b)} = ${sg(s)}.`,chk:()=>true});
});
TLN6x('t6f-17-m4',3,'TH',[17],r=>{
  const k=r.pick([3,4,5,6]),a=-k*r.int(2,5)-r.int(0,k-1),b=k*r.int(2,5)+r.int(0,k-1),xs=[...Array(b-a-1).keys()].map(i=>i+a+1).filter(x=>x%k===0);
  return{kind:'tln',stem:`Tập hợp {${I('x')} ∈ ℤ | ${I('x')} chia hết cho ${k} và ${sg(a)} < ${I('x')} < ${b}} có bao nhiêu phần tử?`,ans:xs.length,unit:'',
    sol:`Các phần tử: ${xs.map(sg).join('; ')}. Có ${xs.length} phần tử.`,chk:()=>true};
});
N6x('m6f-17-q',3,'NB',[17],r=>{
  const b=r.nz(-15,15),q=r.nz(-30,30),a=b*q;if(Math.abs(b)<2)return T.nlc['m6f-17-q'].gen(r);
  return mkNum(r,{stem:`Kết quả của phép chia ${pz(a)} : ${pz(b)} là`,correct:q,cands:[-q,q+1,a+b,b].filter(x=>x!==q),ok:()=>true,f:sg,sol:`${sg(a)} = ${pz(b)}·${pz(q)} nên ${pz(a)} : ${pz(b)} = ${sg(q)}.`,chk:()=>Math.abs(b)>1});
});
DS6x('ds6f-17-mult',3,'TH',[17],r=>{
  const k=r.pick([3,4,5]),a=k*r.nz(-9,9),b=k*r.nz(-9,9);if(Math.abs(a)===k)return T.ds['ds6f-17-mult'].gen(r);
  return mkDS(r,{stem:`Cho hai số nguyên ${I('a')} = ${sg(a)} và ${I('b')} = ${sg(b)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('a')} và ${I('b')} đều chia hết cho ${sg(-k)}.`,f:`${I('a')} không chia hết cho ${sg(-k)}.`,why:`${sg(a)} = ${pz(-k)}·${pz(-a/k)}.`},
    {t:`${I('a')} + ${I('b')} chia hết cho ${sg(-k)}.`,f:`${I('a')} + ${I('b')} không chia hết cho ${sg(-k)}.`,why:'Nếu hai số cùng chia hết cho m thì tổng chia hết cho m.'},
    {t:`${I('a')} − ${I('b')} chia hết cho ${k}.`,f:`${I('a')} − ${I('b')} không chia hết cho ${k}.`,why:'Hiệu cũng chia hết.'},
    {t:`${sg(-k)} là một ước của ${I('a')}.`,f:`${I('a')} là một ước của ${sg(-k)}.`,why:`${I('a')} chia hết cho ${sg(-k)}.`}],chk:()=>Math.abs(a)!==k});
});

/* ===================== Bài 18, 19: Hình phẳng trong thực tiễn ===================== */
const SHP6=[['tam giác đều',3,0],['hình vuông',4,1],['hình chữ nhật (không là hình vuông)',2,1],['hình thoi (không là hình vuông)',2,1],['hình lục giác đều',6,1],['hình thang cân',1,0],['hình bình hành (không là hình chữ nhật, không là hình thoi)',0,1],['hình tròn',99,1]];
N6x('m6f-18-tri',4,'NB',[18],r=>{
  const k=r.int(0,2);
  const D=[['Trong tam giác đều, mỗi góc bằng','60°',['90°','45°','120°']],['Hình lục giác đều có mỗi góc bằng','120°',['60°','90°','150°']],['Hình vuông có mỗi góc bằng','90°',['60°','120°','45°']]][k];
  return mkTxt(r,{stem:D[0],correct:D[1],wrongs:D[2],sol:`${D[0]} ${D[1]}.`,chk:()=>true});
});
N6x('m6f-18-hex',4,'NB',[18],r=>{
  const t=r.int(0,2);
  const D=[['Hình lục giác đều ABCDEF có các đường chéo chính là','AD, BE, CF',['AC, BD, CE','AB, CD, EF','AE, BF, CA']],['Ba đường chéo chính của hình lục giác đều','bằng nhau và cắt nhau tại một điểm',['vuông góc với nhau từng đôi một','bằng cạnh của lục giác','không cắt nhau']],['Hình lục giác đều được ghép từ','6 tam giác đều bằng nhau',['4 tam giác đều bằng nhau','6 hình vuông bằng nhau','3 tam giác đều bằng nhau']]][t];
  return mkTxt(r,{stem:D[0],correct:D[1],wrongs:D[2],sol:`${D[0]} ${D[1]}.`,chk:()=>true});
});
TLN6x('t6f-18-station',4,'TH',[18],r=>{
  const a=r.int(5,30)*10,t=r.chance(.5);
  return{kind:'tln',stem:t?`Sáu ngôi nhà nằm ở sáu đỉnh của một hình lục giác đều, hai nhà liền kề cách nhau ${a} m. Đặt trạm biến áp ở tâm của lục giác (cách đều sáu nhà). Khoảng cách từ trạm đến mỗi ngôi nhà là bao nhiêu mét?`:`Hình lục giác đều ABCDEF có cạnh ${a} m. Tính độ dài đường chéo chính AD (đơn vị: m).`,ans:t?a:2*a,unit:'m',
    sol:`Lục giác đều được ghép từ 6 tam giác đều cạnh ${a} m có chung đỉnh là tâm O. ${t?`Khoảng cách từ O đến mỗi đỉnh bằng ${a} m.`:`AD = OA + OD = ${2*a} m.`}`,chk:()=>true};
});
TLN6x('t6f-18-wire',4,'TH',[18],r=>{
  const k=r.pick([3,4,6]),a=r.int(3,25),L=k*a,nm={3:'tam giác đều',4:'hình vuông',6:'hình lục giác đều'}[k];
  return{kind:'tln',stem:`Uốn một đoạn dây thép dài ${L} cm thành một ${nm} (vừa hết dây). Tính độ dài cạnh của ${nm} đó (đơn vị: cm).`,ans:a,unit:'cm',sol:`${nm} có ${k} cạnh bằng nhau: ${L} : ${k} = ${a} (cm).`,chk:()=>true};
});
DS6x('ds6f-18-hex',4,'TH',[18],r=>{
  const a=r.int(2,12);
  return mkDS(r,{stem:`Cho hình lục giác đều ${I('ABCDEF')} có cạnh ${a} cm, ${I('O')} là giao điểm ba đường chéo chính. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Tam giác ${I('OAB')} là tam giác đều.`,f:`Tam giác ${I('OAB')} là tam giác vuông.`,why:'Lục giác đều được ghép từ 6 tam giác đều chung đỉnh O.'},
    {t:`${I('AD')} = ${2*a} cm.`,f:`${I('AD')} = ${a} cm.`,why:'AD = OA + OD = 2a.'},
    {t:`Chu vi hình lục giác là ${6*a} cm.`,f:`Chu vi hình lục giác là ${4*a} cm.`,why:'Có 6 cạnh bằng nhau.'},
    {t:`${I('OA')} = ${I('OC')} = ${I('OE')}.`,f:`${I('OA')} = 2${I('OC')}.`,why:`Đều bằng ${a} cm.`}],chk:()=>true});
});
TLN6x('t6f-18-tri',4,'VD',[18],r=>{
  const a=r.int(2,9),n=r.int(2,4),N=n*n,P=3*a*N;
  return{kind:'tln',stem:`Một tam giác đều lớn được chia thành ${N} tam giác đều nhỏ bằng nhau, mỗi tam giác nhỏ có cạnh ${a} cm (mỗi cạnh của tam giác lớn gồm ${n} cạnh tam giác nhỏ). Tính chu vi tam giác lớn (đơn vị: cm).`,ans:3*n*a,unit:'cm',
    sol:`Cạnh tam giác lớn: ${n}·${a} = ${n*a} (cm). Chu vi: 3·${n*a} = ${3*n*a} (cm).`,chk:()=>P>0};
});
N6x('m6f-19-prop',4,'NB',[19],r=>{
  const D=r.pick([['Hình có hai đường chéo cắt nhau tại trung điểm của mỗi đường và vuông góc với nhau là','hình thoi',['hình thang cân','hình chữ nhật (không là hình vuông)','hình bình hành (không là hình thoi)']],
    ['Hình có hai đường chéo bằng nhau, hai cạnh bên bằng nhau và hai đáy song song là','hình thang cân',['hình thoi','hình bình hành','tam giác đều']],
    ['Hình có bốn góc vuông và hai đường chéo bằng nhau là','hình chữ nhật',['hình thoi','hình bình hành','hình thang cân']],
    ['Hình có các cạnh đối song song và bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường là','hình bình hành',['hình thang cân','tam giác đều','hình lục giác đều']]]);
  return mkTxt(r,{stem:D[0],correct:D[1],wrongs:D[2],sol:`Đó là tính chất của ${D[1]}.`,chk:()=>true});
});
TLN6x('t6f-19-mid',4,'TH',[19],r=>{
  const v=r.int(3,20)*2,t=r.pick(['hình bình hành','hình chữ nhật','hình thoi']);
  return{kind:'tln',stem:`Cho ${t} ${I('ABCD')}, hai đường chéo ${I('AC')} và ${I('BD')} cắt nhau tại ${I('I')}. Biết ${I('AC')} = ${v} cm. Tính độ dài ${I('AI')} (đơn vị: cm).`,ans:v/2,unit:'cm',sol:`Hai đường chéo của ${t} cắt nhau tại trung điểm mỗi đường: AI = ${v} : 2 = ${v/2} (cm).`,chk:()=>true};
});
TLN6x('t6f-19-hexcnt',4,'TH',[18,19],r=>{
  const t=r.chance(.5);
  return{kind:'tln',stem:`Cho hình lục giác đều ${I('ABCDEF')}. Chỉ dùng các đỉnh của lục giác, có bao nhiêu ${t?'hình thang cân có hai đáy là một cạnh và một đường chéo chính của lục giác (như ABCD)':'hình chữ nhật (như ABDE)'}?`,ans:t?6:3,unit:'',
    sol:t?'Mỗi đường chéo chính chia lục giác thành 2 hình thang cân; 3 đường chéo chính cho 6 hình thang cân.':'Các hình chữ nhật: ABDE, BCEF, CDFA. Có 3 hình.',chk:()=>true};
});
DS6x('ds6f-19-quad',4,'TH',[19],r=>{
  const a=r.int(3,9),b=r.int(a+1,14);
  return mkDS(r,{stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${b} cm, ${I('BC')} = ${a} cm và hình thoi ${I('MNPQ')} có cạnh ${a} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AC')} = ${I('BD')}.`,f:`${I('AC')} ⊥ ${I('BD')}.`,why:'Hình chữ nhật có hai đường chéo bằng nhau (không vuông góc khi không là hình vuông).'},
    {t:`${I('CD')} = ${b} cm.`,f:`${I('CD')} = ${a} cm.`,why:'Các cạnh đối bằng nhau.'},
    {t:`${I('MP')} ⊥ ${I('NQ')}.`,f:`${I('MP')} = 2${I('NQ')} với mọi hình thoi.`,why:'Hai đường chéo hình thoi vuông góc.'},
    {t:`Chu vi hình thoi ${I('MNPQ')} là ${4*a} cm.`,f:`Chu vi hình thoi ${I('MNPQ')} là ${2*a} cm.`,why:'Bốn cạnh bằng nhau.'}],chk:()=>true});
});
N6x('m6f-19-name',4,'NB',[19],r=>{
  const D=r.pick([['Tứ giác có bốn cạnh bằng nhau là','hình thoi',['hình chữ nhật','hình thang cân','hình bình hành có hai cạnh kề khác nhau']],['Tứ giác có bốn góc vuông là','hình chữ nhật',['hình thoi','hình thang cân','hình bình hành']],['Tứ giác có hai cạnh đối song song, hai cạnh bên bằng nhau và hai góc kề một đáy bằng nhau là','hình thang cân',['hình thoi','hình bình hành','hình vuông']]]);
  return mkTxt(r,{stem:D[0],correct:D[1],wrongs:D[2],sol:`${D[0]} ${D[1]}.`,chk:()=>true});
});

/* ===================== Bài 21, 22: Hình có trục đối xứng, tâm đối xứng ===================== */
const axN6=s=>s[1]===99?'vô số':String(s[1]);
N6x('m6f-21-axes',5,'NB',[21],r=>{
  const s=r.pick(SHP6.filter(x=>x[1]!==99&&x[1]>0)),ok=s[1];
  return mkNum(r,{stem:`${s[0][0].toUpperCase()+s[0].slice(1)} có bao nhiêu trục đối xứng?`,correct:ok,cands:[0,1,2,3,4,6,8].filter(x=>x!==ok),ok:x=>x>=0,f:String,sol:`${s[0]} có ${ok} trục đối xứng.`,chk:()=>true});
});
N6x('m6f-21-none',5,'NB',[21],r=>{
  const t=r.chance(.5);
  return t?mkTxt(r,{stem:'Hình nào sau đây không có trục đối xứng?',correct:'hình bình hành (không là hình chữ nhật, không là hình thoi)',wrongs:['hình thang cân','tam giác đều','hình thoi'],sol:'Hình bình hành thông thường không có trục đối xứng.',chk:()=>true})
    :mkTxt(r,{stem:'Hình nào sau đây có đúng một trục đối xứng?',correct:'hình thang cân',wrongs:['hình chữ nhật','tam giác đều','hình vuông'],sol:'Trục đối xứng của hình thang cân là đường thẳng đi qua trung điểm hai đáy.',chk:()=>true});
});
TLN6x('t6f-21-sum',5,'TH',[21],r=>{
  const L=r.shuffle(SHP6.filter(x=>x[1]!==99)).slice(0,3),S=L.reduce((s,x)=>s+x[1],0);
  return{kind:'tln',stem:`Tính tổng số trục đối xứng của ba hình: ${L.map(x=>x[0]).join('; ')}.`,ans:S,unit:'',sol:`${L.map(x=>`${x[0]}: ${x[1]}`).join('; ')}. Tổng: ${S}.`,chk:()=>true};
});
DS6x('ds6f-21-axis',5,'NB',[21],r=>{
  const a=r.int(3,9);
  return mkDS(r,{stem:'Xét tính đúng sai của các khẳng định sau:',items:[
    {t:'Hình lục giác đều có 6 trục đối xứng.',f:'Hình lục giác đều có 3 trục đối xứng.',why:'Gồm 3 đường chéo chính và 3 đường nối trung điểm các cạnh đối.'},
    {t:'Đường thẳng đi qua trung điểm hai đáy của hình thang cân là trục đối xứng của nó.',f:'Đường chéo của hình thang cân là trục đối xứng của nó.',why:'Hình thang cân có một trục đối xứng.'},
    {t:'Hình tròn có vô số trục đối xứng.',f:'Hình tròn chỉ có một trục đối xứng.',why:'Mỗi đường thẳng qua tâm là một trục đối xứng.'},
    {t:`Hình chữ nhật có hai cạnh ${a} cm và ${a+2} cm có 2 trục đối xứng.`,f:`Hình chữ nhật có hai cạnh ${a} cm và ${a+2} cm có 4 trục đối xứng.`,why:'Hai đường thẳng qua trung điểm các cạnh đối; hai đường chéo không là trục đối xứng.'}],chk:()=>true});
});
TL6x('tl6f-21-class',5,'TH','geo',[21,22],r=>{
  const L=r.shuffle(SHP6.filter(x=>x[1]!==99)).slice(0,4);
  const ax0=L.filter(x=>x[1]===0).map(x=>x[0]),ax1=L.filter(x=>x[1]===1).map(x=>x[0]),c=L.filter(x=>x[2]).map(x=>x[0]);
  return{kind:'tl',title:'Tính đối xứng của hình phẳng',parts:[{pts:.5,html:`Cho các hình: ${L.map(x=>x[0]).join('; ')}. Hình nào không có trục đối xứng? Hình nào có đúng một trục đối xứng?`},{pts:.5,html:'Trong các hình trên, hình nào có tâm đối xứng? Hãy chỉ ra tâm đối xứng của một hình đó.'}],
    sol:[ptxt([[`Không có trục đối xứng: ${ax0.join('; ')||'không có'}.`,.25],[`Có đúng một trục đối xứng: ${ax1.join('; ')||'không có'}.`,.25]]),ptxt([[`Có tâm đối xứng: ${c.join('; ')||'không có'}.`,.25],[c.length?`Tâm đối xứng của ${c[0]} là giao điểm ${c[0].startsWith('hình lục')?'ba đường chéo chính':'hai đường chéo'}.`:'Không có hình nào có tâm đối xứng.',.25]])],chk:()=>true};
});
N6x('m6f-22-has',5,'NB',[22],r=>{
  const t=r.chance(.5),Y=SHP6.filter(x=>x[2]&&x[1]!==99).map(x=>x[0]),N=SHP6.filter(x=>!x[2]).map(x=>x[0]);
  return mkTxt(r,{stem:`Hình nào sau đây ${t?'có':'không có'} tâm đối xứng?`,correct:r.pick(t?Y:N),wrongs:r.shuffle(t?N:Y).slice(0,3).concat(t?['hình tam giác vuông']:[]),sol:'Tam giác đều, hình thang cân không có tâm đối xứng; hình bình hành, hình chữ nhật, hình thoi, hình vuông, lục giác đều có tâm đối xứng.',chk:()=>true});
});
N6x('m6f-22-center',5,'TH',[22],r=>{
  const s=r.pick(['hình bình hành','hình chữ nhật','hình thoi','hình vuông']);
  return mkTxt(r,{stem:`Tâm đối xứng của ${s} là`,correct:'giao điểm của hai đường chéo',wrongs:['một đỉnh của hình','trung điểm của một cạnh','giao điểm của hai cạnh kề'],sol:`${s} có tâm đối xứng là giao điểm hai đường chéo.`,chk:()=>true});
});
TLN6x('t6f-22-cnt',5,'TH',[22],r=>{
  const L=r.shuffle(SHP6.filter(x=>x[1]!==99)).slice(0,5),c=L.filter(x=>x[2]).length;
  return{kind:'tln',stem:`Trong các hình: ${L.map(x=>x[0]).join('; ')}, có bao nhiêu hình có tâm đối xứng?`,ans:c,unit:'',sol:`Các hình có tâm đối xứng: ${L.filter(x=>x[2]).map(x=>x[0]).join('; ')||'không có'}.`,chk:()=>true};
});
DS6x('ds6f-22-center',5,'TH',[22],r=>{
  const a=r.int(2,9)*2;
  return mkDS(r,{stem:`Cho đoạn thẳng ${I('AB')} = ${a} cm có trung điểm ${I('O')} và hình bình hành ${I('MNPQ')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('O')} là tâm đối xứng của đoạn thẳng ${I('AB')}.`,f:`${I('A')} là tâm đối xứng của đoạn thẳng ${I('AB')}.`,why:'Trung điểm là tâm đối xứng của đoạn thẳng.'},
    {t:`${I('OA')} = ${a/2} cm.`,f:`${I('OA')} = ${a} cm.`,why:`${a} : 2 = ${a/2}.`},
    {t:`Giao điểm hai đường chéo là tâm đối xứng của ${I('MNPQ')}.`,f:`Hình bình hành ${I('MNPQ')} không có tâm đối xứng.`,why:'Hình bình hành có tâm đối xứng.'},
    {t:'Tam giác đều không có tâm đối xứng.',f:'Tam giác đều có tâm đối xứng.',why:'Quay nửa vòng quanh một điểm, tam giác đều không trùng với chính nó.'}],chk:()=>true});
});
N6x('m6f-22-axnot',5,'TH',[21,22],r=>{
  const t=r.chance(.5);
  return t?mkTxt(r,{stem:'Hình nào sau đây có trục đối xứng nhưng không có tâm đối xứng?',correct:r.pick(['tam giác đều','hình thang cân']),wrongs:['hình chữ nhật','hình bình hành','hình vuông'],sol:'Tam giác đều, hình thang cân có trục đối xứng nhưng không có tâm đối xứng.',chk:()=>true})
    :mkTxt(r,{stem:'Hình nào sau đây có tâm đối xứng nhưng không có trục đối xứng?',correct:'hình bình hành (không là hình chữ nhật, không là hình thoi)',wrongs:['hình thoi','hình thang cân','tam giác đều'],sol:'Hình bình hành thông thường có tâm đối xứng là giao điểm hai đường chéo nhưng không có trục đối xứng.',chk:()=>true});
});
TL6x('tl6f-17-divs',3,'TH','alg',[17],r=>{
  const n=r.pick([8,10,12,14,15,18,20]),d=divs6(n),U=[...d.map(x=>-x).reverse(),...d],k=r.pick([3,4,5]),a=-k*r.int(2,4),b=k*r.int(2,4),M=[];for(let x=a+1;x<b;x++)if(x%k===0)M.push(x);
  return{kind:'tl',title:'Ước và bội của một số nguyên',parts:[{pts:.5,html:`Tìm tất cả các ước nguyên của ${sg(-n)}.`},{pts:.5,html:`Viết tập hợp ${I('M')} = {${I('x')} ∈ ℤ | ${I('x')} chia hết cho ${k} và ${sg(a)} < ${I('x')} < ${b}} bằng cách liệt kê phần tử.`}],
    sol:[ptxt([[`Các ước tự nhiên của ${n}: ${d.join('; ')}.`,.25],[`Ư(${sg(-n)}) = {${U.map(sg).join('; ')}}.`,.25]]),ptxt([[`Các bội của ${k} trong khoảng từ ${sg(a)} đến ${b} (không kể hai đầu).`,.25],[`${I('M')} = {${M.map(sg).join('; ')}}.`,.25]])],chk:()=>M.length>0};
});
TLN6x('t6f-17-sumdiv',3,'VD',[17],r=>{
  const n=r.pick([6,8,10,12,14,15,16,18,20]),d=divs6(n),t=r.chance(.5),c=t?2*d.length:d.length;
  return{kind:'tln',stem:t?`Số ${sg(-n)} có bao nhiêu ước nguyên?`:`Số ${n} có bao nhiêu ước nguyên dương?`,ans:c,unit:'',
    sol:`Ước dương của ${n}: ${d.join('; ')} (${d.length} ước)${t?`; mỗi ước dương có một ước âm tương ứng nên có ${c} ước nguyên`:''}.`,chk:()=>true};
});
