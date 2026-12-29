/* ================================================================
   Đề mức Nâng cao, đợt 5 (12/2026): thêm dạng cho các vị trí câu khó
   mà 100 mã đề vẫn ra cùng một bài, và cho các câu đúng/sai, nhiều lựa chọn
   trước phải lùi về mức thông hiểu vì chương đó chưa có dạng vận dụng.
   Ghép sau core-nc4.js.
   ================================================================ */
const OVL=s=>`<span style="text-decoration:overline">${s}</span>`;
const ncFr=q=>qh(Q(q[0],q[1]));
const fmtBig=n=>Number.isInteger(n)?n.toLocaleString('vi-VN'):fmt(n);

/* ============================ LỚP 6 ============================ */
/* Bài 9: tìm cặp chữ số để số chia hết cho 45, 18, 36, 15 */
NCq('nlc','k6n5-9-pair',6,1,2,'VD',[9],r=>{
  for(;;){const [k,ds]=r.pick([[45,'5 và 9'],[18,'2 và 9'],[36,'4 và 9'],[15,'3 và 5']]),d1=r.int(0,9),d2=r.int(0,9);
    let n=0;for(let a=1;a<=9;a++)for(let b=0;b<=9;b++)if((1000*a+100*d1+10*d2+b)%k===0)n++;
    if(n<2)continue;
    return mkNum(r,{stem:`Có bao nhiêu cặp chữ số (${I('a')}; ${I('b')}) để số ${OVL(`${I('a')}${d1}${d2}${I('b')}`)} chia hết cho ${k}?`,correct:n,cands:[n+1,n-1,2*n,n+2,Math.max(1,n-2)],ok:v=>v>0,
      sol:`${k} = ${ds.replace(' và ','·')} với hai số nguyên tố cùng nhau nên số đã cho phải chia hết cho cả ${ds}. Xét từng giá trị của ${I('b')} thoả mãn dấu hiệu chia hết, rồi chọn ${I('a')} (1 ≤ ${I('a')} ≤ 9) cho đúng điều kiện còn lại: có ${n} cặp.`,
      chk:()=>{let c=0;for(let a=1;a<=9;a++)for(let b=0;b<=9;b++)if(Number(`${a}${d1}${d2}${b}`)%k===0)c++;return c===n}})}
});
/* Bài 11: chia đều phần thưởng nhiều nhất (ƯCLN của ba số) */
NCq('nlc','k6n5-11-gift',6,1,2,'VD',[11],r=>{
  for(;;){const g=r.int(4,15),[p,q,s]=[r.int(2,9),r.int(2,9),r.int(2,9)];if(gcd(gcd(p,q),s)!==1||p===q||q===s||p===s)continue;
    const A=g*p,B=g*q,C=g*s;if(Math.max(A,B,C)>150)continue;const each=p+q+s;
    return mkNum(r,{stem:`Cô giáo có ${A} quyển vở, ${B} chiếc bút và ${C} tập giấy, muốn chia đều vào các phần thưởng (mỗi loại chia đều, không thừa) sao cho số phần thưởng nhiều nhất. Khi đó mỗi phần thưởng có tất cả bao nhiêu vật?`,correct:each,cands:[g,each+1,A+B+C,each-1,2*each].filter(v=>v!==each),
      sol:`Số phần thưởng nhiều nhất là ƯCLN(${A}, ${B}, ${C}) = ${g}. Mỗi phần có ${A} : ${g} = ${p} quyển vở, ${B} : ${g} = ${q} chiếc bút, ${C} : ${g} = ${s} tập giấy, tất cả ${each} vật.`,
      chk:()=>gcd(gcd(A,B),C)===g&&p+q+s===each})}
});
/* Bài 31: tỉ lệ bản đồ và thời gian đi */
NCq('nlc','k6n5-31-map',6,2,7,'VD',[31],r=>{
  for(;;){const k=r.pick([200000,250000,500000,1000000]),x=r.int(4,30)/2,v=r.pick([30,36,40,45,48,50,60]);
    const km=x*k/100000,min=km/v*60;if(!isInt(min)||!isInt(km*10)||min<20||min>300)continue;
    const hm=m=>(m=Math.round(m),m>=60?`${Math.floor(m/60)} giờ${m%60?' '+(m%60)+' phút':''}`:`${m} phút`); /* làm tròn phút: min/2 từng in ra “5.000000000000014 phút” */
    return mkTxt(r,{stem:`Trên bản đồ tỉ lệ 1 : ${fmtBig(k)}, quãng đường từ nhà Lan đến thành phố dài ${fmt(x)} cm. Một ô tô đi quãng đường đó với vận tốc trung bình ${v} km/h thì mất bao lâu?`,correct:hm(min),
      wrongs:[hm(min*10),hm(Math.round(min/10)||1),hm(min+30),hm(min/2),hm(min*2)].filter(s=>s!==hm(min)),
      sol:`Quãng đường thực tế: ${fmt(x)}·${fmtBig(k)} = ${fmtBig(x*k)} (cm) = ${fmt(km)} km. Thời gian: ${fmt(km)} : ${v} = ${soThuong(Math.round(min),60)} giờ = ${hm(min)}.`,chk:()=>near(min,x*k/100000/v*60)})}
});
/* Bài 31: tỉ số phần trăm thay đổi khi chuyển đi */
NCq('nlc','k6n5-31-move',6,2,7,'VD',[31],r=>{
  for(;;){const N=r.pick([25,40,45,48,50]),p=r.pick([40,44,48,52,56,60]),g=N*p/100;if(!isInt(g))continue;const k=r.int(1,6),np=(g-k)/(N-k)*100;
    if(!isInt(np*10)||np<=0)continue;const npr=Math.round(np*10)/10;
    return mkNum(r,{stem:`Lớp 6A có ${N} học sinh, trong đó số học sinh nữ chiếm ${p}%. Sau khi ${k} bạn nữ chuyển sang lớp khác, số học sinh nữ chiếm bao nhiêu phần trăm số học sinh của lớp?`,correct:npr,cands:[p-k,(g-k)/N*100,p-k*100/N,npr+1,npr-1].map(v=>Math.round(v*10)/10).filter(v=>v>0&&v!==npr),f:v=>fmt(v)+'%',step:.5,
      sol:`Số học sinh nữ ban đầu: ${N}·${p}% = ${g}. Sau khi chuyển: ${g-k} nữ trong ${N-k} học sinh, chiếm ${g-k} : ${N-k}·100% = ${fmt(np)}%.`,chk:()=>near(np,(N*p/100-k)/(N-k)*100)})}
});

/* ============================ LỚP 7 ============================ */
/* Bài 2, 4: tìm x trong đẳng thức số hữu tỉ */
NCq('ds','ds7n5-4-solve',7,1,1,'VD',[2,4],r=>{
  for(;;){const q=r.pick([2,3,4,5,6]),p=r.nz(-9,9);if(gcd(p,q)!==1)continue;const a1=r.nz(-5,5),b1=r.pick([2,3,4,5]),c1=r.int(1,7),d1=r.pick([2,3,4,6]);if(gcd(Math.abs(a1),b1)!==1||c1%d1===0)continue;
    const x=Q(p,q),e=Q(a1*p*d1-c1*q*b1,b1*q*d1),n=Math.floor(p/q);
    return mkDS(r,{stem:`Cho số hữu tỉ ${I('x')} thoả mãn ${qh(Q(a1,b1))}·${I('x')} ${MINUS} ${fr(c1,d1)} = ${qh(e)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${I('x')} = ${qh(x)}.`,f:`${I('x')} = ${qh(Q(-p,q))}.`,why:`${qh(Q(a1,b1))}·${I('x')} = ${qh(e)} + ${fr(c1,d1)} = ${qh(Q(a1*p,b1*q))} nên ${I('x')} = ${qh(x)}.`},
      {t:`${I('x')} ${p<0?'&lt;':'&gt;'} 0.`,f:`${I('x')} ${p<0?'&gt;':'&lt;'} 0.`,why:`${I('x')} = ${qh(x)}.`},
      {t:`${n} &lt; ${I('x')} &lt; ${n+1}.`,f:`${n-1} &lt; ${I('x')} &lt; ${n}.`,why:`${n} = ${fr(sg(n*q),q)} &lt; ${qh(x)} &lt; ${fr(sg((n+1)*q),q)} = ${n+1}.`},
      {t:`${I('x')}${sup(2)} = ${fr(p*p,q*q)}.`,f:`${I('x')}${sup(2)} = ${qh(Q(2*p,q))}.`,why:`${I('x')}${sup(2)} = (${qh(x)})${sup(2)} = ${fr(p*p,q*q)}.`}],
      chk:()=>near(a1/b1*p/q-c1/d1,e[0]/e[1])})}
});
/* Bài 8: hai góc kề bù và tia phân giác */
NCq('ds','ds7n5-8-bis',7,1,3,'VD',[8],r=>{
  let a;do{a=2*r.int(15,75)}while(a===90);const b=180-a;
  return mkDS(r,{stem:`Cho hai góc kề bù ${ANG('xOy')} và ${ANG('yOz')} với ${ANG('xOy')} = ${a}${DEG}. Gọi ${I('Om')}, ${I('On')} lần lượt là tia phân giác của ${ANG('xOy')} và ${ANG('yOz')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${ANG('yOz')} = ${b}${DEG}.`,f:`${ANG('yOz')} = ${a}${DEG}.`,why:`Hai góc kề bù có tổng 180${DEG}.`},
    {t:`${ANG('mOn')} = 90${DEG}.`,f:`${ANG('mOn')} = ${a/2+b}${DEG}.`,why:`${ANG('mOn')} = ${fr(`${ANG('xOy')}`,2)} + ${fr(`${ANG('yOz')}`,2)} = ${fr('180'+DEG,2)} = 90${DEG}.`},
    {t:`${ANG('xOn')} = ${a+b/2}${DEG}.`,f:`${ANG('xOn')} = ${a/2+b/2}${DEG}.`,why:`${ANG('xOn')} = ${ANG('xOy')} + ${ANG('yOn')} = ${a}${DEG} + ${b/2}${DEG} = ${a+b/2}${DEG}.`},
    {t:`Góc đối đỉnh với ${ANG('xOm')} có số đo ${a/2}${DEG}.`,f:`Góc đối đỉnh với ${ANG('xOm')} có số đo ${180-a/2}${DEG}.`,why:`Hai góc đối đỉnh bằng nhau, ${ANG('xOm')} = ${a/2}${DEG}.`}],chk:()=>a+b===180});
});
/* Bài 10, 11: góc tạo bởi hai tia qua điểm nằm giữa hai đường thẳng song song, tia phân giác */
NCq('tl','tl7n5-10-zig',7,1,3,'VDC',[10,11],r=>{
  for(;;){const a=r.int(2,7)*10,b=r.int(2,7)*10;if(a===b||a+b>=170)continue;const c=a+b,d=Math.abs(b-a)/2;
    return{kind:'tl',title:'Hai đường thẳng song song',parts:[
      {pts:.5,html:`Cho hai đường thẳng song song ${I('a')} và ${I('b')}. Trên ${I('a')} lấy điểm ${I('A')}, trên ${I('b')} lấy điểm ${I('B')}; ${I('Ax')} là tia thuộc ${I('a')}, ${I('By')} là tia thuộc ${I('b')} sao cho hai tia cùng chiều. Điểm ${I('O')} nằm giữa hai đường thẳng ${I('a')}, ${I('b')}, cùng phía với ${I('x')}, ${I('y')} đối với đường thẳng ${I('AB')}, sao cho ${ANG('xAO')} = ${a}${DEG}, ${ANG('yBO')} = ${b}${DEG}. Tính ${ANG('AOB')}.`},
      {pts:.5,html:`Vẽ tia ${I('Oz')} là tia phân giác của ${ANG('AOB')}. Tính số đo góc nhọn tạo bởi đường thẳng ${I('Oz')} và đường thẳng ${I('a')}.`}],
      sol:[ptxt([[`Qua ${I('O')} vẽ đường thẳng ${I('tt′')} song song với ${I('a')} (tia ${I('Ot′')} ngược chiều với ${I('Ax')}). Khi đó ${I('tt′')} // ${I('b')}; ${ANG('AOt′')} = ${ANG('xAO')} = ${a}${DEG}, ${ANG('BOt′')} = ${ANG('yBO')} = ${b}${DEG} (so le trong).`,.25],[`Tia ${I('Ot′')} nằm giữa ${I('OA')}, ${I('OB')} nên ${ANG('AOB')} = ${a}${DEG} + ${b}${DEG} = ${c}${DEG}.`,.25]]),
        ptxt([[`${ANG('AOz')} = ${c}${DEG} : 2 = ${c/2}${DEG}; góc giữa ${I('Oz')} và ${I('Ot′')} bằng |${c/2}${DEG} ${MINUS} ${a}${DEG}| = ${d}${DEG}.`,.25],[`Vì ${I('tt′')} // ${I('a')} nên góc nhọn tạo bởi đường thẳng ${I('Oz')} và ${I('a')} bằng góc giữa ${I('Oz')} và ${I('tt′')}, tức là ${d}${DEG}.`,.25]])],
      chk:()=>c<180&&d>0&&d<90}}
},{role:'geo'});
/* Bài 6, 7: căn bậc hai số học là số hữu tỉ, đếm số nguyên */
NCq('nlc','k7n5-6-sqrt',7,1,2,'VD',[6,7],r=>{
  if(r.chance(.5)){const N=r.int(30,400),k=Math.floor(Math.sqrt(N));
    return mkNum(r,{stem:`Có bao nhiêu số tự nhiên ${I('n')} với 1 ≤ ${I('n')} ≤ ${N} sao cho ${rt(I('n'))} là số hữu tỉ?`,correct:k,cands:[k+1,k-1,Math.floor(N/2),k*2,N-k],
      sol:`${rt(I('n'))} là số hữu tỉ khi và chỉ khi ${I('n')} là số chính phương: ${I('n')} ∈ {1; 4; 9; …; ${k*k}} (vì ${k}${sup(2)} = ${k*k} ≤ ${N} &lt; ${(k+1)**2}). Có ${k} số.`,chk:()=>{let c=0;for(let n=1;n<=N;n++)if(isInt(Math.sqrt(n)))c++;return c===k}})}
  const a=r.int(3,12),b=r.int(1,a-1);
  /* b ≤ √x < a ⟺ b² ≤ x < a² */
  return mkNum(r,{stem:`Có bao nhiêu số nguyên ${I('x')} thoả mãn ${b} ≤ ${rt(I('x'))} &lt; ${a}?`,correct:a*a-b*b,cands:[a-b,a*a-b*b+1,a*a-b*b-1,(a-b)**2,a*a],
    sol:`Hai vế không âm nên ${b} ≤ ${rt(I('x'))} &lt; ${a} ⟺ ${b*b} ≤ ${I('x')} &lt; ${a*a}. Có ${a*a} ${MINUS} ${b*b} = ${a*a-b*b} số nguyên.`,chk:()=>{let c=0;for(let x=0;x<a*a+5;x++)if(Math.sqrt(x)>=b&&Math.sqrt(x)<a)c++;return c===a*a-b*b}});
});
/* Bài 12: góc của tam giác và tia phân giác */
NCq('ds','ds7n5-12-bis',7,1,4,'VD',[12],r=>{
  for(;;){const a=r.int(4,11)*5,b=r.int(4,11)*5,C=180-a-b;if(a===b||C<20||C%2)continue;const adc=b+C/2,bdc=a+C/2;
    return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${ANG('A')} = ${a}${DEG}, ${ANG('B')} = ${b}${DEG}. Tia phân giác của ${ANG('C')} cắt ${I('AB')} tại ${I('D')}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${ANG('ACB')} = ${C}${DEG}.`,f:`${ANG('ACB')} = ${180-a}${DEG}.`,why:`Tổng ba góc của tam giác bằng 180${DEG}.`},
      {t:`Góc ngoài tại đỉnh ${I('C')} bằng ${a+b}${DEG}.`,f:`Góc ngoài tại đỉnh ${I('C')} bằng ${C}${DEG}.`,why:`Góc ngoài bằng tổng hai góc trong không kề với nó.`},
      {t:`${ANG('ADC')} = ${adc}${DEG}.`,f:`${ANG('ADC')} = ${bdc}${DEG}.`,why:`${ANG('ADC')} là góc ngoài của tam giác ${I('DBC')}: ${ANG('ADC')} = ${ANG('B')} + ${ANG('BCD')} = ${b}${DEG} + ${C/2}${DEG}.`},
      {t:`${ANG('BDC')} = ${bdc}${DEG}.`,f:`${ANG('BDC')} = ${adc}${DEG}.`,why:`${ANG('BDC')} = 180${DEG} ${MINUS} ${ANG('ADC')} = ${bdc}${DEG}.`}],chk:()=>adc+bdc===180})}
});
/* Bài 20, 21: dãy tỉ số bằng nhau với một tổ hợp tuyến tính */
NCq('ds','ds7n5-21-chain',7,2,6,'VD',[21],r=>{
  for(;;){const a=r.int(2,7),b=r.int(2,8),c=r.int(2,9),k=r.nz(-6,8),s=a-b+c;if(s===0||a===b||b===c||a===c)continue;
    const x=a*k,y=b*k,z=c*k,M=x-y+z;
    return mkDS(r,{stem:`Cho ba số ${I('x')}, ${I('y')}, ${I('z')} thoả mãn ${fr(I('x'),a)} = ${fr(I('y'),b)} = ${fr(I('z'),c)} và ${I('x')} ${MINUS} ${I('y')} + ${I('z')} = ${sg(M)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mỗi tỉ số trên bằng ${sg(k)}.`,f:`Mỗi tỉ số trên bằng ${qh(Q(M,a+b+c))}.`,why:`Theo tính chất dãy tỉ số bằng nhau: ${fr(`${I('x')} ${MINUS} ${I('y')} + ${I('z')}`,`${a} ${MINUS} ${b} + ${c}`)} = ${fr(sg(M),s)} = ${sg(k)}.`},
      {t:`${I('x')} = ${sg(x)}.`,f:`${I('x')} = ${sg(x+k)}.`,why:`${I('x')} = ${a}·${sgp(k)} = ${sg(x)}.`},
      {t:`${I('y')} + ${I('z')} = ${sg(y+z)}.`,f:`${I('y')} + ${I('z')} = ${sg(y-z)}.`,why:`${I('y')} = ${sg(y)}, ${I('z')} = ${sg(z)}.`},
      {t:`${I('x')}${I('y')}${I('z')} = ${sg(x*y*z)}.`,f:`${I('x')}${I('y')}${I('z')} = ${sg(-x*y*z)}.`,why:`${sgp(x)}·${sgp(y)}·${sgp(z)} = ${sg(x*y*z)}.`}],chk:()=>x/a===y/b&&y/b===z/c&&x-y+z===M})}
});
/* Bài 25 – 28: đa thức có nghiệm cho trước, phép chia, dấu của giá trị */
NCq('tl','tl7n5-28-root',7,2,7,'VDC',[25,28],r=>{
  for(;;){const p=r.int(-5,6),s=r.int(-5,6);if(Math.abs(p-s)<3)continue;const a=-(p+s),b=p*s,q=r.nz(-3,4);if(q===p||q===s)continue;const V=q*q+a*q+b,n=Math.abs(p-s)-1;
    const P=`${I('x')}${sup(2)} + ${I('a')}${I('x')} + ${I('b')}`;
    return{kind:'tl',title:'Nghiệm của đa thức một biến',parts:[
      {pts:.5,html:`Cho đa thức ${I('P')}(${I('x')}) = ${P}. Tìm ${I('a')}, ${I('b')} biết ${I('x')} = ${sg(p)} là một nghiệm của ${I('P')}(${I('x')}) và ${I('P')}(${sg(q)}) = ${sg(V)}.`},
      {pts:.5,html:`Với ${I('a')}, ${I('b')} vừa tìm được, chia ${I('P')}(${I('x')}) cho ${xlin(1,-p)}, từ đó tìm nghiệm còn lại của ${I('P')}(${I('x')}) và cho biết có bao nhiêu số nguyên ${I('x')} để ${I('P')}(${I('x')}) &lt; 0.`}],
      sol:[ptxt([[`${I('P')}(${sg(p)}) = 0 ⟹ ${p*p} + ${sgp(p)}${I('a')} + ${I('b')} = 0; ${I('P')}(${sg(q)}) = ${sg(V)} ⟹ ${q*q} + ${sgp(q)}${I('a')} + ${I('b')} = ${sg(V)}.`,.25],[`Trừ vế theo vế: (${sg(q)} ${MINUS} ${sgp(p)})${I('a')} = ${sg(V-q*q+p*p)} ⟹ ${I('a')} = ${sg(a)}, ${I('b')} = ${sg(b)}.`,.25]]),
        ptxt([[`${I('P')}(${I('x')}) = ${ph(Pl.from([{c:1,ex:2,ey:0},{c:a,ex:1,ey:0},{c:b,ex:0,ey:0}]))} = ${p===0||s===0?`${I('x')}(${xlin(1,-(p||s))})`:`(${xlin(1,-p)})(${xlin(1,-s)})`}, nên nghiệm còn lại là ${I('x')} = ${sg(s)}.`,.25],[`${I('P')}(${I('x')}) &lt; 0 khi hai thừa số trái dấu, tức là ${sg(Math.min(p,s))} &lt; ${I('x')} &lt; ${sg(Math.max(p,s))}: có ${n} số nguyên.`,.25]])],
      chk:()=>{let c=0;for(let x=-20;x<=20;x++)if(x*x+a*x+b<0)c++;return c===n&&p*p+a*p+b===0&&q*q+a*q+b===V}}}
},{role:'alg'});
/* Bài 25, 26: tổng các hệ số của đa thức (giá trị tại x = 1) */
NCq('nlc','m7n5-26-coef',7,2,7,'VD',[25,26,27],r=>{
  for(;;){const a=r.int(2,5),b=r.int(1,6),c=r.int(1,4),d=r.nz(-5,5),e=r.int(1,6),f=r.nz(-6,6);if(a===b)continue;const v=(a-b)*(c+d-e)+f;
    return mkNum(r,{stem:`Tổng các hệ số của đa thức ${I('P')}(${I('x')}) = (${a}${I('x')} ${MINUS} ${b})(${c===1?'':c}${I('x')}${sup(2)} ${d<0?MINUS:'+'} ${Math.abs(d)===1?'':Math.abs(d)}${I('x')} ${MINUS} ${e}) ${f<0?MINUS:'+'} ${Math.abs(f)===1?'':Math.abs(f)}${I('x')}${sup(3)} (sau khi thu gọn) là`,correct:v,cands:[(a+b)*(c+d+e)+f,(a-b)*(c+d-e),(a-b)*(c+d-e)-f,a*c+f,(a-b)*(c-d-e)+f],ok:()=>true,
      sol:`Tổng các hệ số của ${I('P')}(${I('x')}) bằng ${I('P')}(1) = (${a} ${MINUS} ${b})(${c} ${d<0?MINUS:'+'} ${Math.abs(d)} ${MINUS} ${e}) ${f<0?MINUS:'+'} ${Math.abs(f)} = ${sg(v)}.`,
      chk:()=>{const P=x=>(a*x-b)*(c*x*x+d*x-e)+f*x**3;return P(1)===v}})}
});
/* Bài 31 – 34: bất đẳng thức tam giác, quan hệ góc – cạnh, trọng tâm */
NCq('ds','ds7n5-33-side',7,2,9,'VD',[31,33,34],r=>{
  for(;;){const p=r.int(3,12),q=r.int(2,11);if(p===q)continue;const lo=Math.abs(p-q),hi=p+q,n=hi-lo-1,k=r.int(1,6);
    /* trung tuyến AM luôn thoả |AB − AC| < 2·AM < AB + AC, nếu không thì không có tam giác nào như vậy */if(6*k>=p+q||6*k<=lo)continue;
    return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${p} cm, ${I('AC')} = ${q} cm, độ dài ${I('BC')} là một số nguyên (cm). Gọi ${I('AM')} là đường trung tuyến, ${I('G')} là trọng tâm của tam giác. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${lo} &lt; ${I('BC')} &lt; ${hi}.`,f:`${lo} ≤ ${I('BC')} ≤ ${hi}.`,why:`Bất đẳng thức tam giác: |${I('AB')} ${MINUS} ${I('AC')}| &lt; ${I('BC')} &lt; ${I('AB')} + ${I('AC')}.`},
      {t:`${I('BC')} có thể nhận ${n} giá trị.`,f:`${I('BC')} có thể nhận ${n+2} giá trị.`,why:`Các số nguyên từ ${lo+1} đến ${hi-1}: có ${n} số.`},
      {t:`${p>q?ANG('C')+' &gt; '+ANG('B'):ANG('B')+' &gt; '+ANG('C')}.`,f:`${p>q?ANG('B')+' &gt; '+ANG('C'):ANG('C')+' &gt; '+ANG('B')}.`,why:`Trong tam giác, góc đối diện với cạnh lớn hơn thì lớn hơn (${I('AB')} đối diện ${ANG('C')}, ${I('AC')} đối diện ${ANG('B')}).`},
      {t:`Nếu ${I('AM')} = ${3*k} cm thì ${I('AG')} = ${2*k} cm.`,f:`Nếu ${I('AM')} = ${3*k} cm thì ${I('AG')} = ${k} cm.`,why:`${I('AG')} = ${fr(2,3)}${I('AM')}.`}],chk:()=>n===2*Math.min(p,q)-1})}
});
/* Bài 36, 37: thể tích nước dâng trong bể hình hộp chữ nhật, lăng trụ */
NCq('nlc','m7n5-37-tank',7,2,10,'VD',[36,37],r=>{
  for(;;){const a=r.int(4,12)*10,b=r.int(3,8)*10,h=r.int(15,40),d=r.int(2,9)/2;if(b>=a)continue;const V=a*b*d/1000;
    if(!isInt(V*10))continue;
    return mkNum(r,{stem:`Một bể cá dạng hình hộp chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm, đang chứa nước với mực nước cao ${h} cm. Thả chìm hoàn toàn một hòn non bộ vào bể thì mực nước dâng lên thêm ${fmt(d)} cm (nước không tràn ra ngoài). Thể tích hòn non bộ là bao nhiêu lít?`,correct:V,cands:[a*b*(h+d)/1000,a*b*h/1000,V*10,V/2,a*b*d/100].map(v=>Math.round(v*100)/100).filter(v=>v!==V),step:.5,
      sol:`Thể tích hòn non bộ bằng thể tích phần nước dâng lên: ${a}·${b}·${fmt(d)} = ${fmtBig(a*b*d)} (cm³) = ${fmt(V)} lít.`,chk:()=>near(V*1000,a*b*d)})}
});

/* ============================ LỚP 8 (học kì II) ============================ */
/* Bài 21 – 23: rút gọn phân thức, giá trị nguyên */
NCq('ds','ds8n5-23-frac',8,2,6,'VD',[23],r=>{
  const a=r.int(1,4),v=r.pick([1,2,3,4,5,6].filter(x=>x!==a)),Pv=Q(4*a*v,v*v-a*a);
  let n=0;const xs=[];for(let x=-60;x<=60;x++){if(x===a||x===-a)continue;if((4*a*x)%(x*x-a*a)===0){n++;xs.push(x)}}
  const X=I('x'),X2=`${X}${sup(2)}`;
  return mkDS(r,{stem:`Cho biểu thức ${I('P')} = ${fr(`${X} + ${a}`,`${X} ${MINUS} ${a}`)} ${MINUS} ${fr(`${X} ${MINUS} ${a}`,`${X} + ${a}`)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điều kiện xác định của ${I('P')} là ${X} ≠ ${a} và ${X} ≠ ${MINUS}${a}.`,f:`Điều kiện xác định của ${I('P')} là ${X} ≠ ${a}.`,why:`Các mẫu ${X} ${MINUS} ${a} và ${X} + ${a} phải khác 0.`},
    {t:`${I('P')} = ${fr(`${4*a}${X}`,`${X2} ${MINUS} ${a*a}`)}.`,f:`${I('P')} = ${fr(4*a,`${X} ${MINUS} ${a}`)}.`,why:`${I('P')} = ${fr(`(${X} + ${a})${sup(2)} ${MINUS} (${X} ${MINUS} ${a})${sup(2)}`,`${X2} ${MINUS} ${a*a}`)} = ${fr(`${4*a}${X}`,`${X2} ${MINUS} ${a*a}`)}.`},
    {t:`Tại ${X} = ${v}, ${I('P')} = ${qh(Pv)}.`,f:`Tại ${X} = ${v}, ${I('P')} = ${qh(Q(-Pv[0],Pv[1]))}.`,why:`${fr(`${4*a}·${v}`,`${v*v} ${MINUS} ${a*a}`)} = ${qh(Pv)}.`},
    {t:`Có đúng ${n} giá trị nguyên của ${X} để ${I('P')} nhận giá trị nguyên.`,f:`Có đúng ${n+1} giá trị nguyên của ${X} để ${I('P')} nhận giá trị nguyên.`,why:`Khi |${X}| lớn thì 0 &lt; |${I('P')}| &lt; 1; xét các giá trị nhỏ: ${X} ∈ {${xs.map(sg).join('; ')}}.`}],
    chk:()=>{const P=x=>(x+a)/(x-a)-(x-a)/(x+a);return near(P(7.5),4*a*7.5/(7.5**2-a*a))&&near(P(v),Pv[0]/Pv[1])}});
});
/* Bài 22, 23: giá trị phân thức khi biết tỉ số, hoặc biết x ± 1/x */
NCq('nlc','m8n5-22-val',8,2,6,'VD',[22,23],r=>{
  const X=I('x'),Y=I('y');
  if(r.chance(.5)){for(;;){const m=r.int(1,6),n=r.int(1,6);if(gcd(m,n)!==1||m===n)continue;const a=r.int(1,5),b=r.int(1,5),c=r.int(1,5),d=r.int(1,5);
    const num=a*m+b*n,den=c*m-d*n;if(den===0)continue;const v=Q(num,den),w=[Q(a*m-b*n,c*m+d*n),Q(a*n+b*m,c*n-d*m),Q(a+b,c-d||1),Q(num,c*m+d*n)].filter(z=>z[1]!==0);
    return mkTxt(r,{stem:`Cho ${n}${X} = ${m}${Y} (${Y} ≠ 0) và ${c}${X} ≠ ${d}${Y}. Giá trị của phân thức ${fr(`${a===1?'':a}${X} + ${b===1?'':b}${Y}`,`${c===1?'':c}${X} ${MINUS} ${d===1?'':d}${Y}`)} là`,correct:qh(v),wrongs:w.map(qh),
      sol:`${n}${X} = ${m}${Y} ⟹ ${X} = ${fr(m,n)}${Y}. Thay vào rồi nhân tử và mẫu với ${n}: ${fr(`${a*m} + ${b*n}`,`${c*m} ${MINUS} ${d*n}`)} = ${qh(v)}.`,chk:()=>{const y=n,x=m;return near((a*x+b*y)/(c*x-d*y),v[0]/v[1])}})}}
  const s=r.int(2,7),plus=r.chance(.5),k=r.pick([2,4]);
  /* x + 1/x = s ⟹ x² + 1/x² = s² − 2; x − 1/x = s ⟹ x² + 1/x² = s² + 2; bậc 4: (x²+1/x²)² − 2 */
  const t=plus?s*s-2:s*s+2,v=k===2?t:t*t-2;
  return mkNum(r,{stem:`Cho ${X} ${plus?'+':MINUS} ${fr(1,X)} = ${s}. Giá trị của ${X}${sup(k)} + ${fr(1,`${X}${sup(k)}`)} là`,correct:v,cands:[s*s,k===2?(plus?s*s+2:s*s-2):t*t,s**k,k===2?t+1:t*t,2*t],ok:()=>true,
    sol:`${X}${sup(2)} + ${fr(1,`${X}${sup(2)}`)} = (${X} ${plus?'+':MINUS} ${fr(1,X)})${sup(2)} ${plus?MINUS:'+'} 2 = ${t}${k===4?`; ${X}${sup(4)} + ${fr(1,`${X}${sup(4)}`)} = ${t}${sup(2)} ${MINUS} 2 = ${v}`:''}.`,
    chk:()=>{const x=plus?(s+Math.sqrt(s*s-4))/2:(s+Math.sqrt(s*s+4))/2;return near(x**k+x**-k,v,1e-6)}});
});
/* Bài 33, 34, 36: tam giác đồng dạng có góc bằng nhau, tỉ số diện tích */
NCq('ds','ds8n5-34-sim',8,2,9,'VD',[33,34,36],r=>{
  const [p,q]=r.pick([[6,9],[4,8],[6,12],[10,25],[8,16],[9,27],[12,18],[3,9],[10,20],[12,16]]),AD=p*p/q,DC=q-AD;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${p} cm, ${I('AC')} = ${q} cm. Trên cạnh ${I('AC')} lấy điểm ${I('D')} sao cho ${ANG('ABD')} = ${ANG('ACB')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Δ${I('ABD')} ∽ Δ${I('ACB')}.`,f:`Δ${I('ABD')} ∽ Δ${I('ABC')}.`,why:`Hai tam giác có ${ANG('A')} chung và ${ANG('ABD')} = ${ANG('ACB')} (g.g); đỉnh tương ứng: ${I('A')} – ${I('A')}, ${I('B')} – ${I('C')}, ${I('D')} – ${I('B')}.`},
    {t:`${I('AD')} = ${fmt(AD)} cm.`,f:`${I('AD')} = ${fmt(q-p)} cm.`,why:`${fr(I('AB'),I('AC'))} = ${fr(I('AD'),I('AB'))} ⟹ ${I('AD')} = ${fr(`${I('AB')}${sup(2)}`,I('AC'))} = ${fr(p*p,q)} = ${fmt(AD)} (cm).`},
    {t:`${I('DC')} = ${fmt(DC)} cm.`,f:`${I('DC')} = ${fmt(AD)} cm.`,why:`${I('DC')} = ${I('AC')} ${MINUS} ${I('AD')} = ${q} ${MINUS} ${fmt(AD)} = ${fmt(DC)} (cm).`},
    {t:`${fr(`${I('S')}<sub>ABD</sub>`,`${I('S')}<sub>ACB</sub>`)} = ${ncFr(Q(p*p,q*q))}.`,f:`${fr(`${I('S')}<sub>ABD</sub>`,`${I('S')}<sub>ACB</sub>`)} = ${ncFr(Q(p,q))}.`,why:`Tỉ số diện tích bằng bình phương tỉ số đồng dạng: (${ncFr(Q(p,q))})${sup(2)}.`}],chk:()=>near(AD*q,p*p)&&DC>0});
});

/* ============================ LỚP 9 ============================ */
/* Bài 3: giải bài toán bằng cách lập hệ phương trình */
NCq('ds','ds9n5-3-books',9,1,1,'VD',[3],r=>{
  for(;;){const x=r.int(30,45),y=r.int(30,45),a=r.int(2,5),b=r.int(2,5);if(a===b||x===y)continue;const N=x+y,S=a*x+b*y,d=a*x-b*y;if(d===0)continue;
    const X=I('x'),Y=I('y');
    return mkDS(r,{stem:`Hai lớp 9A và 9B có tổng cộng ${N} học sinh. Trong đợt quyên góp sách, mỗi học sinh lớp 9A góp ${a} quyển, mỗi học sinh lớp 9B góp ${b} quyển, cả hai lớp góp được ${S} quyển. Gọi ${X}, ${Y} lần lượt là số học sinh của lớp 9A, 9B. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${X}, ${Y} thoả mãn hệ { ${X} + ${Y} = ${N}; ${a}${X} + ${b}${Y} = ${S} }.`,f:`${X}, ${Y} thoả mãn hệ { ${X} + ${Y} = ${N}; ${b}${X} + ${a}${Y} = ${S} }.`,why:`Tổng số học sinh và tổng số sách.`},
      {t:`Lớp 9A có ${x} học sinh.`,f:`Lớp 9A có ${y} học sinh.`,why:`Từ hệ: (${a} ${MINUS} ${b})${X} = ${S} ${MINUS} ${b}·${N} = ${S-b*N} ⟹ ${X} = ${x}, ${Y} = ${y}.`},
      {t:`Lớp 9B góp được ${b*y} quyển sách.`,f:`Lớp 9B góp được ${a*y} quyển sách.`,why:`${b}·${y} = ${b*y}.`},
      {t:`Lớp 9A góp ${d>0?'nhiều':'ít'} hơn lớp 9B ${Math.abs(d)} quyển.`,f:`Lớp 9A góp ${d>0?'ít':'nhiều'} hơn lớp 9B ${Math.abs(d)} quyển.`,why:`${a*x} ${MINUS} ${b*y} = ${sg(d)}.`}],chk:()=>x+y===N&&a*x+b*y===S})}
});
/* Bài 11, 12: tam giác vuông có góc 30°, 60° */
NCq('ds','ds9n5-12-tri',9,1,4,'VD',[11,12],r=>{
  const a=4*r.int(1,6),be=r.pick([30,60]),h=a/2,X=I('a');
  const s3=k=>`${k===1?'':fmt(k)}${rt(3)}`,AC=be===30?String(h):s3(h),AB=be===30?s3(h):String(h),BH=be===30?3*a/4:a/4;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('BC')} = ${a} cm và ${ANG('B')} = ${be}${DEG}; ${I('AH')} là đường cao. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AC')} = ${AC} cm.`,f:`${I('AC')} = ${AB} cm.`,why:`${I('AC')} = ${I('BC')}·sin ${I('B')} = ${a}·sin ${be}${DEG} = ${AC} (cm).`},
    {t:`${ANG('C')} = ${90-be}${DEG}.`,f:`${ANG('C')} = ${be}${DEG}.`,why:`${ANG('B')} + ${ANG('C')} = 90${DEG}.`},
    {t:`${I('AH')} = ${s3(a/4)} cm.`,f:`${I('AH')} = ${s3(a/2)} cm.`,why:`${I('AH')} = ${I('AB')}·sin ${I('B')} = ${AB}·sin ${be}${DEG} = ${s3(a/4)} (cm).`},
    {t:`${I('BH')} = ${fmt(BH)} cm.`,f:`${I('BH')} = ${fmt(a-BH)} cm.`,why:`${I('BH')} = ${I('AB')}·cos ${I('B')} = ${AB}·cos ${be}${DEG} = ${fmt(BH)} (cm).`}],
    chk:()=>{const B=be*Math.PI/180,ab=a*Math.cos(B);return near(ab*Math.cos(B),BH)&&near(ab*Math.sin(B),a*Math.sqrt(3)/4)}});
});
/* Bài 20: biểu thức đối xứng của hai nghiệm (Viète) */
NCq('nlc','k9n5-20-sym',9,2,6,'VD',[20],r=>{
  for(;;){const x1=r.nz(-6,7),x2=r.nz(-6,7);if(x1===x2||x1===-x2)continue;const S=x1+x2,P=x1*x2,k=r.int(0,2);
    const E=[[`${I('x')}<sub>1</sub>${sup(2)} + ${I('x')}<sub>2</sub>${sup(2)}`,S*S-2*P,`${I('S')}${sup(2)} ${MINUS} 2${I('P')}`,[S*S+2*P,S*S-P,S*S]],
      [`${I('x')}<sub>1</sub>${sup(3)} + ${I('x')}<sub>2</sub>${sup(3)}`,S**3-3*S*P,`${I('S')}${sup(3)} ${MINUS} 3${I('S')}${I('P')}`,[S**3+3*S*P,S**3-S*P,S**3]],
      [`(${I('x')}<sub>1</sub> ${MINUS} ${I('x')}<sub>2</sub>)${sup(2)}`,S*S-4*P,`${I('S')}${sup(2)} ${MINUS} 4${I('P')}`,[S*S+4*P,S*S-2*P,S*S]]][k];
    return mkNum(r,{stem:`Gọi ${I('x')}<sub>1</sub>, ${I('x')}<sub>2</sub> là hai nghiệm của phương trình ${I('x')}${sup(2)} ${S<0?'+':MINUS} ${Math.abs(S)===1?'':Math.abs(S)}${S===0?'':I('x')} ${P<0?MINUS:'+'} ${Math.abs(P)} = 0. Giá trị của biểu thức ${E[0]} là`,correct:E[1],cands:E[3],ok:()=>true,
      sol:`Theo định lí Viète: ${I('S')} = ${I('x')}<sub>1</sub> + ${I('x')}<sub>2</sub> = ${sg(S)}, ${I('P')} = ${I('x')}<sub>1</sub>${I('x')}<sub>2</sub> = ${sg(P)}. ${E[0]} = ${E[2]} = ${sg(E[1])}.`,
      giai:[`Theo Viète: S = x₁ + x₂ = ${sg(S)}, P = x₁x₂ = ${sg(P)}.`,`Đưa biểu thức về tổng và tích: ${E[0]} = ${E[2]}.`,`Thay số: ${[`(${sg(S)})² − 2·${ngo(P)}`,`(${sg(S)})³ − 3·${ngo(S)}·${ngo(P)}`,`(${sg(S)})² − 4·${ngo(P)}`][k]} = ${sg(E[1])}.`],chk:()=>[x1*x1+x2*x2,x1**3+x2**3,(x1-x2)**2][k]===E[1]})}
});
/* Bài 18: đường thẳng cắt parabol, tổng tung độ giao điểm */
NCq('nlc','k9n5-18-cut',9,2,6,'VD',[18,19],r=>{
  for(;;){const a=r.pick([1,2,-1,-2]),p=r.nz(-4,4),q=r.nz(-4,4);if(p===q||p===-q)continue;const m=a*(p+q),n=-a*p*q,v=a*(p*p+q*q);
    const line=`${I('y')} = ${m===0?'':(m===1?'':m===-1?MINUS:sg(m))+I('x')}${n===0?'':(m===0?sg(n):(n>0?' + ':` ${MINUS} `)+Math.abs(n))}`;
    return mkNum(r,{stem:`Đường thẳng ${line} cắt parabol ${I('y')} = ${a===1?'':a===-1?MINUS:sg(a)}${I('x')}${sup(2)} tại hai điểm ${I('A')}, ${I('B')}. Tổng tung độ của ${I('A')} và ${I('B')} là`,correct:v,cands:[a*(p+q)**2,a*(p+q),v+2*a*p*q,-v,p*p+q*q].filter(c=>c!==v),ok:()=>true,
      sol:`Phương trình hoành độ giao điểm: ${a===1?'':a===-1?MINUS:sg(a)}${I('x')}${sup(2)} = ${line.split(' = ')[1]} có hai nghiệm ${I('x')} = ${sg(p)}, ${I('x')} = ${sg(q)}. Tung độ tương ứng: ${sg(a*p*p)} và ${sg(a*q*q)}, tổng bằng ${sg(v)}.`,giai:[`Hoành độ giao điểm thoả mãn ${a===1?'':a===-1?MINUS:sg(a)}x² = ${line.split(' = ')[1]}, tức là ${eqQ(a,-m,-n)}.`,`Giải phương trình được x = ${sg(p)} và x = ${sg(q)}.`,`Thay vào hàm số của parabol: x = ${sg(p)} thì y = ${sg(a*p*p)}; x = ${sg(q)} thì y = ${sg(a*q*q)}.`,`Tổng tung độ: ${sg(a*p*p)} + ${ngo(a*q*q)} = ${sg(v)}.`],chk:()=>a*p*p===m*p+n&&a*q*q===m*q+n})}
});
/* Bài 24: tần số tương đối của nhóm còn thiếu */
NCq('nlc','k9n5-24-miss',9,2,7,'VD',[23,24],r=>{
  for(;;){const N=r.pick([20,25,40,50]),lo=r.pick([140,150,40,50,60]),h=r.pick([5,10]),f=[r.int(2,9),r.int(3,12),r.int(2,10),r.int(1,6)],mi=r.int(0,3),sum=f.reduce((s,x,i)=>i===mi?s:s+x,0),m=N-sum;
    if(m<1)continue;const pct=m*100/N;if(!isInt(pct))continue;const unit=lo>=100?'cm':'kg';
    const grp=i=>`[${lo+i*h}; ${lo+(i+1)*h})`;
    return mkNum(r,{stem:`Đo ${lo>=100?'chiều cao':'cân nặng'} của ${N} học sinh, kết quả ghép thành bốn nhóm (đơn vị ${unit}): ${f.map((x,i)=>`${grp(i)}: ${i===mi?'?':x} học sinh`).join('; ')}. Tần số tương đối của nhóm ${grp(mi)} là bao nhiêu phần trăm?`,correct:pct,cands:[m,100-pct,pct+N/5,Math.round(m*100/(N+m)),pct*2].filter(v=>v>0&&v<100&&v!==pct),f:v=>fmt(v)+'%',
      sol:`Tần số của nhóm ${grp(mi)}: ${N} ${MINUS} ${sum} = ${m}. Tần số tương đối: ${m} : ${N}·100% = ${pct}%.`,chk:()=>m+sum===N})}
});
/* Bài 26: rút thẻ, chia hết cho a hoặc b */
NCq('nlc','k9n5-26-card',9,2,8,'VD',[25,26],r=>{
  for(;;){const N=r.int(20,60),[a,b]=r.pick([[2,3],[3,5],[2,5],[4,6],[3,4],[4,10],[6,9]]);let c=0,ca=0,cb=0;for(let n=1;n<=N;n++){if(n%a===0||n%b===0)c++;if(n%a===0)ca++;if(n%b===0)cb++}
    const v=Q(c,N);if(ca+cb===c)continue;
    return mkTxt(r,{stem:`Một hộp có ${N} chiếc thẻ cùng loại, ghi các số 1, 2, 3, …, ${N}. Rút ngẫu nhiên một thẻ. Xác suất để số trên thẻ chia hết cho ${a} hoặc chia hết cho ${b} là`,correct:qh(v),
      wrongs:[Q(ca+cb,N),Q(ca,N),Q(c-1,N),Q(c+1,N),Q(Math.floor(N/ncL(a,b)),N)].map(qh).filter(s=>s!==qh(v)),
      sol:`Có ${ca} thẻ chia hết cho ${a}, ${cb} thẻ chia hết cho ${b}, ${ca+cb-c} thẻ chia hết cho cả hai (bội của ${ncL(a,b)}). Số kết quả thuận lợi: ${ca} + ${cb} ${MINUS} ${ca+cb-c} = ${c}. Xác suất: ${fr(c,N)}${v[1]===N?'':' = '+qh(v)}.`,chk:()=>c===ca+cb-Math.floor(N/ncL(a,b))})}
});

/* ============================ LỚP 10 ============================ */
const s3q=(n,d)=>{const q=Q(n,d),c=q[0]===1?'':String(q[0]);return q[1]===1?`${c}${rt(3)}`:fr(`${c}${rt(3)}`,q[1])};
const TRI5=[[3,5,7,120],[5,8,7,60],[3,8,7,60],[7,8,13,120],[8,15,13,60],[7,15,13,60],[5,3,7,120],[8,5,7,60]];
/* Bài 2: hai câu lạc bộ, đếm phần tử hợp, giao, hiệu */
NCq('ds','ds10n5-2-club',10,1,1,'VD',[2],r=>{
  for(;;){const N=r.int(35,45),c=r.int(3,10),a=r.int(c+3,c+18),b=r.int(c+3,c+16),u=a+b-c;if(u>N||u===N||a===b)continue;
    return mkDS(r,{stem:`Lớp 10A có ${N} học sinh, trong đó ${a} bạn thích bóng đá, ${b} bạn thích cầu lông và ${c} bạn thích cả hai môn. Gọi ${I('A')}, ${I('B')} lần lượt là tập hợp học sinh thích bóng đá, thích cầu lông. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Tập hợp ${I('A')} ∪ ${I('B')} có ${u} phần tử.`,f:`Tập hợp ${I('A')} ∪ ${I('B')} có ${a+b} phần tử.`,why:`|${I('A')} ∪ ${I('B')}| = ${a} + ${b} ${MINUS} ${c} = ${u}.`},
      {t:`Có ${N-u} học sinh không thích môn nào trong hai môn.`,f:`Có ${N-u+c} học sinh không thích môn nào trong hai môn.`,why:`${N} ${MINUS} ${u} = ${N-u}.`},
      {t:`Tập hợp ${I('A')} \\ ${I('B')} có ${a-c} phần tử.`,f:`Tập hợp ${I('A')} \\ ${I('B')} có ${a} phần tử.`,why:`|${I('A')} \\ ${I('B')}| = ${a} ${MINUS} ${c} = ${a-c}.`},
      {t:`Có ${a+b-2*c} học sinh thích đúng một trong hai môn.`,f:`Có ${u} học sinh thích đúng một trong hai môn.`,why:`(${a} ${MINUS} ${c}) + (${b} ${MINUS} ${c}) = ${a+b-2*c}.`}],chk:()=>u<=N})}
});
/* Bài 2: ba câu lạc bộ (biểu đồ Ven) */
NCq('tln','t10n5-2-three',10,1,1,'VD',[2],r=>{
  for(;;){const z=Array.from({length:7},()=>r.int(1,9)),[a1,b1,c1,ab,bc,ca,abc]=z,none=r.int(0,6),A=a1+ab+ca+abc,B=b1+ab+bc+abc,C=c1+bc+ca+abc,AB=ab+abc,BC=bc+abc,CA=ca+abc,U=z.reduce((s,x)=>s+x,0),N=U+none;
    const one=r.chance(.5),ans=one?a1+b1+c1:none;
    return{kind:'tln',stem:`Một lớp có ${N} học sinh. Có ${A} bạn tham gia câu lạc bộ Toán, ${B} bạn tham gia câu lạc bộ Tiếng Anh, ${C} bạn tham gia câu lạc bộ Cờ vua; ${AB} bạn tham gia cả Toán và Tiếng Anh, ${BC} bạn tham gia cả Tiếng Anh và Cờ vua, ${CA} bạn tham gia cả Toán và Cờ vua, ${abc} bạn tham gia cả ba câu lạc bộ. ${one?'Có bao nhiêu học sinh tham gia đúng một câu lạc bộ?':'Có bao nhiêu học sinh không tham gia câu lạc bộ nào?'}`,ans,
      sol:`Số học sinh tham gia ít nhất một câu lạc bộ: ${A} + ${B} + ${C} ${MINUS} ${AB} ${MINUS} ${BC} ${MINUS} ${CA} + ${abc} = ${U}. ${one?`Chỉ Toán: ${A} ${MINUS} ${AB} ${MINUS} ${CA} + ${abc} = ${a1}; chỉ Tiếng Anh: ${b1}; chỉ Cờ vua: ${c1}. Đúng một câu lạc bộ: ${a1+b1+c1}.`:`Không tham gia câu lạc bộ nào: ${N} ${MINUS} ${U} = ${none}.`}`,
      chk:()=>A+B+C-AB-BC-CA+abc===U&&A-AB-CA+abc===a1}}
});
NCq('tl','tl10n5-2-club',10,1,1,'VD',[2],r=>{
  for(;;){const N=r.int(36,45),d=r.int(2,7),c=r.int(4,12),a=r.int(c+4,c+15),b=N-d-a+c;if(b<c+3||a===b)continue;
    return{kind:'tl',title:'Các phép toán trên tập hợp',parts:[
      {pts:.5,html:`Lớp 10B có ${N} học sinh, trong đó ${a} bạn tham gia câu lạc bộ Toán, ${b} bạn tham gia câu lạc bộ Tiếng Anh và ${d} bạn không tham gia câu lạc bộ nào trong hai câu lạc bộ đó. Gọi ${I('A')}, ${I('B')} lần lượt là tập hợp học sinh tham gia câu lạc bộ Toán, Tiếng Anh. Tìm số phần tử của ${I('A')} ∪ ${I('B')} và ${I('A')} ∩ ${I('B')}.`},
      {pts:.5,html:`Tìm số phần tử của ${I('A')} \\ ${I('B')}, ${I('B')} \\ ${I('A')}. Có bao nhiêu học sinh tham gia đúng một câu lạc bộ?`}],
      sol:[ptxt([[`|${I('A')} ∪ ${I('B')}| = ${N} ${MINUS} ${d} = ${N-d}.`,.25],[`|${I('A')} ∩ ${I('B')}| = |${I('A')}| + |${I('B')}| ${MINUS} |${I('A')} ∪ ${I('B')}| = ${a} + ${b} ${MINUS} ${N-d} = ${c}.`,.25]]),
        ptxt([[`|${I('A')} \\ ${I('B')}| = ${a} ${MINUS} ${c} = ${a-c}; |${I('B')} \\ ${I('A')}| = ${b} ${MINUS} ${c} = ${b-c}.`,.25],[`Số học sinh tham gia đúng một câu lạc bộ: ${a-c} + ${b-c} = ${a+b-2*c}.`,.25]])],
      chk:()=>a+b-c===N-d}}
},{role:'a'});
/* Bài 3, 4: bài toán chi phí nhỏ nhất, thêm ràng buộc thì phương án tối ưu thay đổi */
const lpV5=cons=>{const P=[];for(let i=0;i<cons.length;i++)for(let j=i+1;j<cons.length;j++){const [a1,b1,c1]=cons[i],[a2,b2,c2]=cons[j],D=a1*b2-a2*b1;if(!D)continue;
  const x=(c1*b2-c2*b1)/D,y=(a1*c2-a2*c1)/D;if(cons.every(([a,b,c])=>a*x+b*y<=c+1e-9)&&!P.some(([u,v])=>near(u,x)&&near(v,y)))P.push([x,y])}return P};
NCq('tl','tl10n5-4-feed',10,1,2,'VDC',[3,4],r=>{
  for(;;){const p1=r.int(1,4),p2=r.int(1,4),q1=r.int(1,4),q2=r.int(1,4);if(p1*q2===p2*q1)continue;const P=r.int(4,16),Qn=r.int(4,16),X=r.int(4,10),Y=r.int(4,10),c1=r.int(2,9)*5,c2=r.int(2,9)*5;
    const base=[[-p1,-p2,-P],[-q1,-q2,-Qn],[1,0,X],[0,1,Y],[-1,0,0],[0,-1,0]],V=lpV5(base);if(V.length<4||!V.every(([x,y])=>isInt(x)&&isInt(y)))continue;
    const F=([x,y])=>c1*x+c2*y,vals=V.map(F),m=Math.min(...vals);if(vals.filter(v=>v===m).length>1)continue;const opt=V[vals.indexOf(m)];
    const x0=opt[0]+r.int(1,3);if(x0>=X)continue;const V2=lpV5([...base,[-1,0,-x0]]);if(V2.length<3||!V2.every(([x,y])=>isInt(x)&&isInt(y)))continue;const v2=V2.map(F),m2=Math.min(...v2);if(v2.filter(v=>v===m2).length>1)continue;const opt2=V2[v2.indexOf(m2)];
    const pt=([x,y])=>`(${x}; ${y})`;
    return{kind:'tl',title:'Bài toán chi phí nhỏ nhất',parts:[
      {pts:.5,html:`Một trại chăn nuôi trộn hai loại thức ăn I và II. Mỗi ki-lô-gam loại I chứa ${p1} đơn vị chất đạm và ${q1} đơn vị chất béo; mỗi ki-lô-gam loại II chứa ${p2} đơn vị chất đạm và ${q2} đơn vị chất béo. Mỗi ngày cần ít nhất ${P} đơn vị chất đạm và ${Qn} đơn vị chất béo; trại chỉ mua được không quá ${X} kg loại I và ${Y} kg loại II. Giá loại I là ${c1} nghìn đồng/kg, loại II là ${c2} nghìn đồng/kg. Cần mua mỗi loại bao nhiêu ki-lô-gam để chi phí ít nhất?`},
      {pts:.5,html:`Theo hợp đồng với nhà cung cấp, mỗi ngày trại phải mua ít nhất ${x0} kg thức ăn loại I. Khi đó chi phí nhỏ nhất là bao nhiêu và tăng thêm bao nhiêu so với câu a?`}],
      sol:[ptxt([[`Gọi ${I('x')}, ${I('y')} (kg) là lượng thức ăn loại I, II: ${p1}${I('x')} + ${p2}${I('y')} ≥ ${P}; ${q1}${I('x')} + ${q2}${I('y')} ≥ ${Qn}; 0 ≤ ${I('x')} ≤ ${X}; 0 ≤ ${I('y')} ≤ ${Y}. Miền nghiệm là đa giác có các đỉnh ${V.map(pt).join(', ')}.`,.25],[`${I('T')} = ${c1}${I('x')} + ${c2}${I('y')} tại các đỉnh lần lượt bằng ${vals.join('; ')}. Chi phí ít nhất ${m} nghìn đồng khi mua ${opt[0]} kg loại I và ${opt[1]} kg loại II.`,.25]]),
        ptxt([[`Thêm điều kiện ${I('x')} ≥ ${x0}: miền nghiệm mới có các đỉnh ${V2.map(pt).join(', ')}, tại đó ${I('T')} lần lượt bằng ${v2.join('; ')}.`,.25],[`Chi phí nhỏ nhất ${m2} nghìn đồng (mua ${opt2[0]} kg loại I, ${opt2[1]} kg loại II), tăng ${m2-m} nghìn đồng.`,.25]])],
      chk:()=>{let b=1e9,b2=1e9;for(let x=0;x<=X;x+=.5)for(let y=0;y<=Y;y+=.5)if(p1*x+p2*y>=P&&q1*x+q2*y>=Qn){b=Math.min(b,F([x,y]));if(x>=x0)b2=Math.min(b2,F([x,y]))}return b===m&&b2===m2&&m2>m}}}
},{role:'b'});
/* Bài 5, 6: giải tam giác có góc 60°, 120° */
NCq('ds','ds10n5-6-tri',10,1,3,'VD',[5,6],r=>{
  const [b0,c0,a0,A]=r.pick(TRI5),k=r.pick([1,2]),b=b0*k,c=c0*k,a=a0*k,bc=b*c,wa=Math.round(Math.sqrt(b*b+c*c+(A===60?1:-1)*bc)*100)/100;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có ${I('AB')} = ${c}, ${I('AC')} = ${b} và ${ANG('BAC')} = ${A}${DEG}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('BC')} = ${a}.`,f:`${I('BC')} = ${rt(b*b+c*c+(A===60?1:-1)*bc)}.`,why:`${I('BC')}${sup(2)} = ${b}${sup(2)} + ${c}${sup(2)} ${MINUS} 2·${b}·${c}·cos ${A}${DEG} = ${a*a} ⟹ ${I('BC')} = ${a}.`},
    {t:`Diện tích tam giác ${I('ABC')} bằng ${s3q(bc,4)}.`,f:`Diện tích tam giác ${I('ABC')} bằng ${s3q(bc,2)}.`,why:`${I('S')} = ${fr(1,2)}·${b}·${c}·sin ${A}${DEG} = ${s3q(bc,4)}.`},
    {t:`Bán kính đường tròn ngoại tiếp tam giác bằng ${s3q(a,3)}.`,f:`Bán kính đường tròn ngoại tiếp tam giác bằng ${s3q(a,2)}.`,why:`${I('R')} = ${fr(I('BC'),`2sin ${I('A')}`)} = ${fr(a,rt(3))} = ${s3q(a,3)}.`},
    {t:`Đường cao kẻ từ ${I('A')} bằng ${s3q(bc,2*a)}.`,f:`Đường cao kẻ từ ${I('A')} bằng ${s3q(bc,a)}.`,why:`${I('h')}<sub>a</sub> = ${fr(`2${I('S')}`,I('BC'))} = ${s3q(bc,2*a)}.`}],chk:()=>b*b+c*c-2*b*c*Math.cos(A*Math.PI/180)-a*a<1e-9&&!isInt(Math.sqrt(b*b+c*c+(A===60?1:-1)*bc))||wa!==a});
});
NCq('tl','tl10n5-6-tri',10,1,3,'VD',[5,6],r=>{
  const [b0,c0,a0,A]=r.pick(TRI5),k=r.pick([1,2,3]),b=b0*k,c=c0*k,a=a0*k,bc=b*c;
  return{kind:'tl',title:'Giải tam giác',parts:[
    {pts:.5,html:`Hai con đường thẳng xuất phát từ ngã ba ${I('A')} tạo với nhau góc ${A}${DEG}. Trên hai con đường đó lần lượt có hai trạm ${I('B')}, ${I('C')} với ${I('AB')} = ${c} km, ${I('AC')} = ${b} km. Tính khoảng cách ${I('BC')} giữa hai trạm.`},
    {pts:.5,html:`Người ta muốn đặt một cột phát sóng cách đều ba điểm ${I('A')}, ${I('B')}, ${I('C')}. Tính khoảng cách từ cột đến mỗi điểm và diện tích khu đất hình tam giác ${I('ABC')}.`}],
    sol:[ptxt([[`Định lí côsin: ${I('BC')}${sup(2)} = ${c}${sup(2)} + ${b}${sup(2)} ${MINUS} 2·${c}·${b}·cos ${A}${DEG} = ${c*c} + ${b*b} ${A===60?MINUS:'+'} ${bc} = ${a*a}.`,.25],[`${I('BC')} = ${a} (km).`,.25]]),
      ptxt([[`Cột đặt tại tâm đường tròn ngoại tiếp tam giác: ${I('R')} = ${fr(I('BC'),`2sin ${I('A')}`)} = ${fr(a,rt(3))} = ${s3q(a,3)} ≈ ${fmt(a/Math.sqrt(3))} (km).`,.25],[`${I('S')} = ${fr(1,2)}·${c}·${b}·sin ${A}${DEG} = ${s3q(bc,4)} ≈ ${fmt(bc*Math.sqrt(3)/4)} (km²).`,.25]])],
    chk:()=>near(b*b+c*c-2*b*c*Math.cos(A*Math.PI/180),a*a,1e-6)}
},{role:'a'});
/* Bài 8, 9, 11: vectơ trong hình chữ nhật */
NCq('ds','ds10n5-11-rect',10,1,4,'VD',[8,9,11],r=>{
  const [a0,b0,c0]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]),k=r.pick([1,2]),a=a0*k,b=b0*k,c=c0*k,dot=b*b/2-a*a;
  const V=s=>vc(s);
  return mkDS(r,{stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}; ${I('M')} là trung điểm của ${I('BC')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`|${V('AB')} + ${V('AD')}| = ${c}.`,f:`|${V('AB')} + ${V('AD')}| = ${a+b}.`,why:`${V('AB')} + ${V('AD')} = ${V('AC')} (quy tắc hình bình hành), ${I('AC')} = ${rt(`${a}${sup(2)} + ${b}${sup(2)}`)} = ${c}.`},
    {t:`${V('AB')}·${V('AC')} = ${a*a}.`,f:`${V('AB')}·${V('AC')} = ${a*c}.`,why:`${V('AB')}·${V('AC')} = ${V('AB')}·(${V('AB')} + ${V('AD')}) = ${I('AB')}${sup(2)} + 0 = ${a*a}.`},
    {t:`${V('AM')}·${V('BD')} = ${fmt(dot)}.`,f:`${V('AM')}·${V('BD')} = ${fmt(-dot)}.`,why:`${V('AM')} = ${V('AB')} + ${fr(1,2)}${V('AD')}, ${V('BD')} = ${V('AD')} ${MINUS} ${V('AB')} nên tích vô hướng bằng ${fr(1,2)}${I('AD')}${sup(2)} ${MINUS} ${I('AB')}${sup(2)} = ${fmt(dot)}.`},
    {t:`|${V('AB')} + ${V('AD')} + ${V('AC')}| = ${2*c}.`,f:`|${V('AB')} + ${V('AD')} + ${V('AC')}| = ${a+b+c}.`,why:`Tổng bằng 2${V('AC')}, độ dài ${2*c}.`}],chk:()=>{const AM=[a,b/2],BD=[-a,b];return near(AM[0]*BD[0]+AM[1]*BD[1],dot)&&a*a+b*b===c*c}});
});
/* Bài 13, 14: biến đổi tuyến tính mẫu số liệu */
NCq('ds','ds10n5-14-lin',10,1,5,'VD',[13,14],r=>{
  for(;;){const x=Array.from({length:5},()=>r.int(2,15)).sort((p,q)=>p-q),S=x.reduce((s,v)=>s+v,0);if(S%5||new Set(x).size<4)continue;const m=S/5,ss=x.reduce((s,v)=>s+(v-m)**2,0),va=Q(ss,5);
    const k=r.pick([2,3,10]),c=r.nz(-5,8),R=x[4]-x[0],med=x[2];
    return mkDS(r,{stem:`Cho mẫu số liệu ${x.join('; ')}. Từ mẫu này lập mẫu mới bằng cách nhân mỗi giá trị với ${k} rồi ${c>0?'cộng thêm':'trừ đi'} ${Math.abs(c)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Số trung bình của mẫu mới là ${sg(k*m+c)}.`,f:`Số trung bình của mẫu mới là ${sg(k*(m+c))}.`,why:`Số trung bình cũ ${m}; mới: ${k}·${m} ${c>0?'+':MINUS} ${Math.abs(c)} = ${sg(k*m+c)}.`},
      {t:`Phương sai của mẫu mới là ${qh(Q(k*k*ss,5))}.`,f:`Phương sai của mẫu mới là ${qh(Q(k*ss,5))}.`,why:`Phương sai cũ ${qh(va)}; cộng một số không đổi phương sai, nhân với ${k} thì phương sai nhân với ${k*k}.`},
      {t:`Khoảng biến thiên của mẫu mới là ${k*R}.`,f:`Khoảng biến thiên của mẫu mới là ${k*R+c}.`,why:`Khoảng biến thiên nhân với ${k}: ${k}·${R} = ${k*R}.`},
      {t:`Trung vị của mẫu mới là ${sg(k*med+c)}.`,f:`Trung vị của mẫu mới là ${sg(k*med)}.`,why:`Thứ tự giữ nguyên nên trung vị mới là ${k}·${med} ${c>0?'+':MINUS} ${Math.abs(c)}.`}],
      chk:()=>{const y=x.map(v=>k*v+c),my=y.reduce((s,v)=>s+v,0)/5,vy=y.reduce((s,v)=>s+(v-my)**2,0)/5;return near(my,k*m+c)&&near(vy,k*k*ss/5)}})}
});
/* Bài 23, 24: lập số từ các chữ số có chữ số 0 */
NCq('ds','ds10n5-24-digit',10,2,8,'VD',[23,24],r=>{
  const m=r.int(4,7),D=Array.from({length:m+1},(_,i)=>i);let all=0,dif=0,ev=0,inc=0;
  for(let n=100;n<1000;n++){const d=String(n).split('').map(Number);if(d.some(v=>v>m))continue;all++;if(new Set(d).size===3){dif++;if(n%2===0)ev++;if(d[0]<d[1]&&d[1]<d[2])inc++}}
  return mkDS(r,{stem:`Từ các chữ số ${D.join(', ')} lập các số tự nhiên có ba chữ số. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Lập được ${all} số (các chữ số không nhất thiết khác nhau).`,f:`Lập được ${(m+1)**3} số (các chữ số không nhất thiết khác nhau).`,why:`Chữ số hàng trăm có ${m} cách (khác 0), hai chữ số còn lại mỗi chữ số ${m+1} cách: ${m}·${m+1}·${m+1} = ${all}.`},
    {t:`Lập được ${dif} số có ba chữ số khác nhau.`,f:`Lập được ${(m+1)*m*(m-1)} số có ba chữ số khác nhau.`,why:`Hàng trăm ${m} cách, hàng chục ${m} cách, hàng đơn vị ${m-1} cách: ${dif}.`},
    {t:`Lập được ${ev} số chẵn có ba chữ số khác nhau.`,f:`Lập được ${dif/2} số chẵn có ba chữ số khác nhau.`,why:`Tận cùng 0: ${m}·${m-1} số; tận cùng là chữ số chẵn khác 0: mỗi trường hợp ${m-1}·${m-1} số. Tổng ${ev}.`},
    {t:`Có ${inc} số có ba chữ số khác nhau mà các chữ số tăng dần từ trái sang phải.`,f:`Có ${ncC(m+1,3)} số có ba chữ số khác nhau mà các chữ số tăng dần từ trái sang phải.`,why:`Chữ số 0 không thể đứng đầu nên không được chọn; mỗi cách chọn 3 chữ số từ ${m} chữ số khác 0 cho đúng một số: ${I('C')}${sup(3)}<sub>${m}</sub> = ${inc}.`}],
    chk:()=>all===m*(m+1)**2&&dif===m*m*(m-1)&&inc===ncC(m,3)});
});

/* ============================ LỚP 11 ============================ */
const PYT5=[[3,4,5],[5,12,13],[8,15,17],[4,3,5],[12,5,13]];
/* Bài 1, 2: giá trị lượng giác, công thức nhân đôi */
NCq('ds','ds11n5-2-dbl',11,1,1,'VD',[1,2],r=>{
  const [p,q,h]=r.pick(PYT5),qd=r.pick([2,3,4]),sS=qd===2?1:-1,sC=qd===4?1:-1,sinv=Q(sS*p,h),cosv=Q(sC*q,h),tanv=Q(sS*sC*p,q),s2=Q(2*sS*sC*p*q,h*h),c2=Q(q*q-p*p,h*h);
  const rng={2:`${fr('π',2)} &lt; ${I('α')} &lt; π`,3:`π &lt; ${I('α')} &lt; ${fr('3π',2)}`,4:`${fr('3π',2)} &lt; ${I('α')} &lt; 2π`}[qd];
  return mkDS(r,{stem:`Cho góc ${I('α')} thoả mãn sin ${I('α')} = ${qh(sinv)} và ${rng}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`cos ${I('α')} = ${qh(cosv)}.`,f:`cos ${I('α')} = ${qh(Q(-cosv[0],cosv[1]))}.`,why:`cos${sup(2)}${I('α')} = 1 ${MINUS} sin${sup(2)}${I('α')} = ${fr(q*q,h*h)}; với ${rng} thì cos ${I('α')} ${sC<0?'&lt;':'&gt;'} 0.`},
    {t:`tan ${I('α')} = ${qh(tanv)}.`,f:`tan ${I('α')} = ${qh(Q(sS*sC*q,p))}.`,why:`tan ${I('α')} = ${fr(`sin ${I('α')}`,`cos ${I('α')}`)} = ${qh(tanv)}.`},
    {t:`sin 2${I('α')} = ${qh(s2)}.`,f:`sin 2${I('α')} = ${qh(Q(-s2[0],s2[1]))}.`,why:`sin 2${I('α')} = 2sin ${I('α')}cos ${I('α')} = ${qh(s2)}.`},
    {t:`cos 2${I('α')} = ${qh(c2)}.`,f:`cos 2${I('α')} = ${qh(Q(-c2[0],c2[1]))}.`,why:`cos 2${I('α')} = cos${sup(2)}${I('α')} ${MINUS} sin${sup(2)}${I('α')} = ${qh(c2)}.`}],
    chk:()=>{const al={2:Math.PI-Math.asin(p/h),3:Math.PI+Math.asin(p/h),4:2*Math.PI-Math.asin(p/h)}[qd];return near(Math.sin(al),sinv[0]/sinv[1])&&near(Math.cos(al),cosv[0]/cosv[1])&&near(Math.sin(2*al),s2[0]/s2[1])&&near(Math.cos(2*al),c2[0]/c2[1])}});
});
/* Bài 4: số nghiệm của phương trình lượng giác cơ bản trên một đoạn */
NCq('nlc','m11n5-4-count',11,1,1,'VD',[3,4],r=>{
  const fn=r.pick(['sin','cos']),[sv,sh]=r.pick([[.5,fr(1,2)],[-.5,MINUS+fr(1,2)],[Math.sqrt(3)/2,fr(rt(3),2)],[-Math.sqrt(3)/2,MINUS+fr(rt(3),2)],[Math.SQRT1_2,fr(rt(2),2)]]),N=r.int(2,7),lo=r.chance(.3)?-N:0,hi=lo<0?N:N;
  const al=fn==='sin'?Math.asin(sv):Math.acos(sv),base=fn==='sin'?[al,Math.PI-al]:[al,-al];let n=0;const seen=[];
  for(let k=-20;k<=20;k++)for(const b of base){const x=b+2*k*Math.PI;if(x>=lo*Math.PI-1e-9&&x<=hi*Math.PI+1e-9&&!seen.some(s=>near(s,x,1e-7))){seen.push(x);n++}}
  const L=lo<0?`[${MINUS}${N}π; ${N}π]`:`[0; ${N}π]`;
  return mkNum(r,{stem:`Số nghiệm thuộc đoạn ${L} của phương trình ${fn} ${I('x')} = ${sh} là`,correct:n,cands:[n+1,n-1,n/2|0,2*n,n+2],
    sol:`Trên mỗi khoảng có độ dài 2π (một chu kì), phương trình có đúng hai nghiệm. Liệt kê các nghiệm ${fn==='sin'?`${I('x')} = ${I('α')} + ${I('k')}2π, ${I('x')} = π ${MINUS} ${I('α')} + ${I('k')}2π`:`${I('x')} = ±${I('α')} + ${I('k')}2π`} (${fn} ${I('α')} = ${sh}) thuộc đoạn ${L}: có ${n} nghiệm.`,chk:()=>seen.every(x=>near(Math[fn](x),sv,1e-9))&&n===seen.length});
});
/* Bài 6: cấp số cộng biết hai số hạng, tính tổng */
NCq('nlc','m11n5-6-sum',11,1,2,'VD',[6],r=>{
  for(;;){const u1=r.int(-10,12),d=r.nz(-4,5),m=r.int(2,6),n=r.int(m+2,12),k=r.int(n,20),A=u1+(m-1)*d,B=u1+(n-1)*d,S=k*(2*u1+(k-1)*d)/2;
    return mkNum(r,{stem:`Cho cấp số cộng (${I('u')}<sub>n</sub>) có ${I('u')}<sub>${m}</sub> = ${sg(A)} và ${I('u')}<sub>${n}</sub> = ${sg(B)}. Tổng ${k} số hạng đầu của cấp số cộng đó bằng`,correct:S,cands:[k*(A+B)/2,k*(2*u1+k*d)/2,S+k*d,S-k*d,k*(u1+(k-1)*d)].filter(isInt),ok:()=>true,
      sol:`${I('u')}<sub>${n}</sub> ${MINUS} ${I('u')}<sub>${m}</sub> = ${n-m}${I('d')} = ${sg(B-A)} ⟹ ${I('d')} = ${sg(d)}; ${I('u')}<sub>1</sub> = ${sg(A)} ${MINUS} ${m-1}·${sgp(d)} = ${sg(u1)}. ${I('S')}<sub>${k}</sub> = ${fr(`${k}(2${I('u')}<sub>1</sub> + ${k-1}${I('d')})`,2)} = ${sg(S)}.`,
      chk:()=>{let s=0;for(let i=0;i<k;i++)s+=u1+i*d;return s===S}})}
});
/* Bài 9: mốt của mẫu số liệu ghép nhóm */
NCq('nlc','m11n5-9-mode',11,1,3,'VD',[9],r=>{
  for(;;){const a=r.pick([0,10,20,40,150]),h=r.pick([2,5,10]),f=Array.from({length:5},()=>r.int(3,20)),j=r.int(1,3),mx=Math.max(...f);if(f[j]!==mx||f.filter(v=>v===mx).length>1)continue;
    const d1=f[j]-f[j-1],d2=f[j]-f[j+1],M=a+j*h+d1/(d1+d2)*h;if(!isInt(M*100))continue;const Mr=Math.round(M*100)/100;
    return mkNum(r,{stem:`Cho mẫu số liệu ghép nhóm: ${f.map((v,i)=>`[${a+i*h}; ${a+(i+1)*h}): ${v}`).join('; ')} (nhóm: tần số). Mốt của mẫu số liệu (làm tròn đến hàng phần trăm) là`,correct:Mr,cands:[a+j*h+h/2,a+j*h,a+(j+1)*h,Math.round((a+j*h+d2/(d1+d2)*h)*100)/100,Math.round((a+j*h+d1/f[j]*h)*100)/100].filter(v=>v!==Mr),step:.5,
      sol:`Nhóm có tần số lớn nhất là [${a+j*h}; ${a+(j+1)*h}). ${I('M')}<sub>0</sub> = ${a+j*h} + ${fr(`${f[j]} ${MINUS} ${f[j-1]}`,`(${f[j]} ${MINUS} ${f[j-1]}) + (${f[j]} ${MINUS} ${f[j+1]})`)}·${h} = ${fmt(Mr)}.`,chk:()=>near(M,Mr)})}
});
/* Bài 15, 16: giới hạn dạng ∞ − ∞ và 0/0 có căn */
NCq('nlc','m11n5-15-lim',11,1,5,'VD',[15,16],r=>{
  if(r.chance(.5)){const a=r.nz(-9,9),b=r.int(-6,9);const v=Q(a,2);
    return mkTxt(r,{stem:`Giới hạn lim (${rt(`${I('n')}${sup(2)} ${a<0?MINUS:'+'} ${Math.abs(a)===1?'':Math.abs(a)}${I('n')}${b?` ${b<0?MINUS:'+'} ${Math.abs(b)}`:''}`)} ${MINUS} ${I('n')}) bằng`,correct:qh(v),wrongs:[sg(a),'0','+∞',qh(Q(a+b,2)),qh(Q(-a,2))],
      sol:`Nhân với biểu thức liên hợp: ${fr(`${sg(a)}${I('n')}${b?` ${b<0?MINUS:'+'} ${Math.abs(b)}`:''}`,`${rt(`${I('n')}${sup(2)} + …`)} + ${I('n')}`)} → ${qh(v)}.`,chk:()=>{const n=1e7;return near(Math.sqrt(n*n+a*n+b)-n,a/2,1e-3)}})}
  const q=r.int(2,5),c=r.int(-3,6),p=q*q-c;if(p===0)return T.nlc['m11n5-15-lim'].gen(r);
  return mkTxt(r,{stem:`Giới hạn ${`lim<sub>${I('x')}→${sg(c)}</sub>`} ${fr(`${rt(`${I('x')} ${p<0?MINUS:'+'} ${Math.abs(p)}`)} ${MINUS} ${q}`,`${I('x')} ${c<0?'+':MINUS} ${Math.abs(c)}`.replace(` ${MINUS} 0`,''))} bằng`,correct:fr(1,2*q),wrongs:[fr(1,q),String(2*q),'0',fr(1,4*q)],
    sol:`Nhân tử và mẫu với ${rt(`${I('x')} ${p<0?MINUS:'+'} ${Math.abs(p)}`)} + ${q}: ${fr(`${I('x')} ${c<0?'+':MINUS} ${Math.abs(c)}`,`(${I('x')} ${c<0?'+':MINUS} ${Math.abs(c)})(${rt('…')} + ${q})`)} = ${fr(1,`${rt(`${I('x')} ${p<0?MINUS:'+'} ${Math.abs(p)}`)} + ${q}`)} → ${fr(1,2*q)}.`,chk:()=>{const x=c+1e-6;return near((Math.sqrt(x+p)-q)/(x-c),1/(2*q),1e-5)}});
});
/* Bài 19 – 21: lôgarit, phương trình và bất phương trình mũ, lôgarit */
NCq('ds','ds11n5-21-log',11,2,6,'VD',[19,20,21],r=>{
  const a=r.pick([2,3,5]),m=r.int(1,4),p=r.int(1,3),q=r.int(1,3),L=x=>`log${sub(x)}`;
  return mkDS(r,{stem:`Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${L(a)}(${a}${sup(m)}${rt(a)}) = ${fr(2*m+1,2)}.`,f:`${L(a)}(${a}${sup(m)}${rt(a)}) = ${qh(Q(m,2))}.`,why:`${a}${sup(m)}${rt(a)} = ${a}${sup(`${m} + ${fr(1,2)}`)} nên lôgarit bằng ${fr(2*m+1,2)}.`},
    {t:`Tổng các nghiệm của phương trình ${a}${sup(`2${I('x')}`)} ${MINUS} ${a**p+1}·${a}${sup(I('x'))} + ${a**p} = 0 bằng ${p}.`,f:`Tổng các nghiệm của phương trình ${a}${sup(`2${I('x')}`)} ${MINUS} ${a**p+1}·${a}${sup(I('x'))} + ${a**p} = 0 bằng ${a**p+1}.`,why:`Đặt ${I('t')} = ${a}${sup(I('x'))} &gt; 0: ${I('t')}${sup(2)} ${MINUS} ${a**p+1}${I('t')} + ${a**p} = 0 ⟺ ${I('t')} = 1 hoặc ${I('t')} = ${a**p}, nên ${I('x')} = 0 hoặc ${I('x')} = ${p}.`},
    {t:`Tập nghiệm của bất phương trình ${L(a)}(${I('x')} ${MINUS} 1) &lt; ${q} là (1; ${a**q+1}).`,f:`Tập nghiệm của bất phương trình ${L(a)}(${I('x')} ${MINUS} 1) &lt; ${q} là (${MINUS}∞; ${a**q+1}).`,why:`Điều kiện ${I('x')} &gt; 1; cơ số ${a} &gt; 1 nên ${I('x')} ${MINUS} 1 &lt; ${a**q}.`},
    {t:`Hàm số ${I('y')} = ${L(fr(1,a))} ${I('x')} nghịch biến trên (0; +∞).`,f:`Hàm số ${I('y')} = ${L(fr(1,a))} ${I('x')} đồng biến trên (0; +∞).`,why:`Cơ số ${fr(1,a)} thuộc (0; 1).`}],chk:()=>near(Math.log(a**m*Math.sqrt(a))/Math.log(a),m+.5)});
});
NCq('nlc','m11n5-21-int',11,2,6,'VD',[21],r=>{
  for(;;){const a=r.pick([2,3,5]),inv=r.chance(.5),k=r.int(-5,6),m=r.int(2,15);let n=0;for(let x=-60;x<=60;x++)if(x*x-k*x<=m)n++;if(n<2)continue;
    const ex=`${I('x')}${sup(2)}${k?` ${k<0?'+':MINUS} ${Math.abs(k)===1?'':Math.abs(k)}${I('x')}`:''}`;
    return mkNum(r,{stem:`Số nghiệm nguyên của bất phương trình ${inv?`(${fr(1,a)})${sup(ex)} ≥ (${fr(1,a)})${sup(m)}`:`${a}${sup(ex)} ≤ ${a**m>1e6?`${a}${sup(m)}`:a**m}`} là`,correct:n,cands:[n+1,n-1,n+2,n-2,2*n],ok:v=>v>0,
      sol:`${inv?`Cơ số ${fr(1,a)} &lt; 1 nên bất phương trình`:`Cơ số ${a} &gt; 1 nên bất phương trình`} ⟺ ${ex} ≤ ${m} ⟺ ${ex} ${MINUS} ${m} ≤ 0. Các số nguyên ${I('x')} nằm giữa hai nghiệm của tam thức: có ${n} số.`,chk:()=>{let c=0;for(let x=-60;x<=60;x++)if(Math.pow(a,x*x-k*x)<=Math.pow(a,m)*(1+1e-12))c++;return c===n}})}
});
/* Bài 23, 24: hình chóp có cạnh bên vuông góc với đáy hình vuông */
NCq('ds','ds11n5-24-sq',11,2,7,'VD',[23,24],r=>{
  const [SA,ph,SC,wrong]=r.pick([[`${I('a')}${rt(2)}`,45,`2${I('a')}`,`${I('a')}${rt(3)}`],[`${I('a')}${rt(6)}`,60,`2${I('a')}${rt(2)}`,`${I('a')}${rt(7)}`],[fr(`${I('a')}${rt(6)}`,3),30,fr(`2${I('a')}${rt(6)}`,3),fr(`${I('a')}${rt(15)}`,3)]]);
  return mkDS(r,{stem:`Cho hình chóp ${I('S.ABCD')} có đáy ${I('ABCD')} là hình vuông cạnh ${I('a')}, ${I('SA')} vuông góc với mặt phẳng (${I('ABCD')}) và ${I('SA')} = ${SA}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('BC')} ⊥ (${I('SAB')}).`,f:`${I('BC')} ⊥ (${I('SAC')}).`,why:`${I('BC')} ⊥ ${I('AB')}, ${I('BC')} ⊥ ${I('SA')}.`},
    {t:`${I('BD')} ⊥ ${I('SC')}.`,f:`${I('AC')} ⊥ ${I('SC')}.`,why:`${I('BD')} ⊥ ${I('AC')}, ${I('BD')} ⊥ ${I('SA')} nên ${I('BD')} ⊥ (${I('SAC')}) ⊃ ${I('SC')}.`},
    {t:`Góc giữa đường thẳng ${I('SC')} và mặt phẳng (${I('ABCD')}) bằng ${ph}${DEG}.`,f:`Góc giữa đường thẳng ${I('SC')} và mặt phẳng (${I('ABCD')}) bằng ${90-ph===ph?60:90-ph}${DEG}.`,why:`${I('AC')} là hình chiếu của ${I('SC')}; tan ${ANG('SCA')} = ${fr(I('SA'),I('AC'))} = ${fr(SA,`${I('a')}${rt(2)}`)}, nên góc bằng ${ph}${DEG}.`},
    {t:`${I('SC')} = ${SC}.`,f:`${I('SC')} = ${wrong}.`,why:`${I('SC')}${sup(2)} = ${I('SA')}${sup(2)} + ${I('AC')}${sup(2)}.`}],chk:()=>true});
});
NCq('tl','tl11n5-25-sbc',11,2,7,'VDC',[23,25],r=>{
  const [SA,ph,tn]=r.pick([[I('a'),45,'1'],[`${I('a')}${rt(3)}`,60,rt(3)],[fr(`${I('a')}${rt(3)}`,3),30,fr(rt(3),3)]]),BC=r.pick([`${I('a')}`,`2${I('a')}`,`${I('a')}${rt(2)}`,`${I('a')}${rt(3)}`]);
  return{kind:'tl',title:'Hai mặt phẳng vuông góc, góc nhị diện',parts:[
    {pts:.5,html:`Cho hình chóp ${I('S.ABC')} có ${I('SA')} vuông góc với mặt phẳng (${I('ABC')}), tam giác ${I('ABC')} vuông tại ${I('B')}, ${I('AB')} = ${I('a')}, ${I('BC')} = ${BC} và ${I('SA')} = ${SA}. Chứng minh ${I('BC')} ⊥ (${I('SAB')}) và (${I('SBC')}) ⊥ (${I('SAB')}).`},
    {pts:.5,html:`Tính số đo các góc nhị diện [${I('S')}, ${I('BC')}, ${I('A')}] và [${I('A')}, ${I('SB')}, ${I('C')}].`}],
    sol:[ptxt([[`${I('BC')} ⊥ ${I('AB')} (tam giác vuông tại ${I('B')}) và ${I('BC')} ⊥ ${I('SA')} (vì ${I('SA')} ⊥ (${I('ABC')})), nên ${I('BC')} ⊥ (${I('SAB')}).`,.25],[`Mặt phẳng (${I('SBC')}) chứa ${I('BC')} ⊥ (${I('SAB')}) nên (${I('SBC')}) ⊥ (${I('SAB')}).`,.25]]),
      ptxt([[`${I('AB')} ⊥ ${I('BC')}, ${I('SB')} ⊥ ${I('BC')} (vì ${I('BC')} ⊥ (${I('SAB')})) nên ${ANG('SBA')} là góc phẳng của góc nhị diện [${I('S')}, ${I('BC')}, ${I('A')}]; tan ${ANG('SBA')} = ${fr(I('SA'),I('AB'))} = ${tn} ⟹ ${ANG('SBA')} = ${ph}${DEG}.`,.25],[`Kẻ ${I('AH')} ⊥ ${I('SB')} tại ${I('H')}; do (${I('SAB')}) ⊥ (${I('SBC')}) theo giao tuyến ${I('SB')} nên ${I('AH')} ⊥ (${I('SBC')}), mà ${I('BC')} ⊥ ${I('SB')} nên góc nhị diện [${I('A')}, ${I('SB')}, ${I('C')}] bằng 90${DEG}.`,.25]])],
    chk:()=>true}
},{role:'c'});
/* Bài 24: góc giữa đường chéo hình hộp chữ nhật và mặt đáy */
NCq('nlc','m11n5-24-box',11,2,7,'VD',[24],r=>{
  const sq=r.chance(.5),[h,ph]=sq?r.pick([[fr(`${I('a')}${rt(6)}`,3),30],[`${I('a')}${rt(2)}`,45],[`${I('a')}${rt(6)}`,60]]):r.pick([[fr(`2${I('a')}${rt(3)}`,3),30],[`2${I('a')}`,45],[`2${I('a')}${rt(3)}`,60]]),AD=sq?I('a'):`${I('a')}${rt(3)}`,AC=sq?`${I('a')}${rt(2)}`:`2${I('a')}`;
  return mkTxt(r,{stem:`Cho hình hộp chữ nhật ${I('ABCD.A′B′C′D′')} có ${I('AB')} = ${I('a')}, ${I('AD')} = ${AD}, ${I('AA′')} = ${h}. Góc giữa đường thẳng ${I('A′C')} và mặt phẳng (${I('ABCD')}) bằng`,correct:`${ph}${DEG}`,wrongs:[30,45,60,90].filter(v=>v!==ph).map(v=>v+DEG),
    sol:`${I('AC')} là hình chiếu của ${I('A′C')} trên (${I('ABCD')}), ${I('AC')} = ${AC}. tan ${ANG('A′CA')} = ${fr(I('AA′'),I('AC'))} = ${{30:fr(rt(3),3),45:'1',60:rt(3)}[ph]} ⟹ góc bằng ${ph}${DEG}.`,chk:()=>true});
});
/* Bài 29, 30: hai xạ thủ độc lập */
NCq('nlc','m11n5-30-shot',11,2,8,'VD',[29,30],r=>{
  for(;;){const P1=r.pick([50,60,70,80,90]),P2=r.pick([50,60,70,80,90]),v=r.int(0,2);
    const one=(P1*(100-P2)+P2*(100-P1))/1e4,atl=1-(100-P1)*(100-P2)/1e4,both=P1*P2/1e4,val=[one,atl,both][v],txt=['đúng một người bắn trúng','có ít nhất một người bắn trúng','cả hai người cùng bắn trúng'][v];
    return mkNum(r,{stem:`Hai xạ thủ bắn độc lập vào cùng một mục tiêu, mỗi người bắn một viên. Xác suất bắn trúng của người thứ nhất là ${fmt(P1/100)}, của người thứ hai là ${fmt(P2/100)}. Xác suất để ${txt} là`,correct:Math.round(val*100)/100,cands:[one,atl,both,(P1+P2)/100>1?null:(P1+P2)/100,1-both,1-one].filter(x=>x!==null&&x>0&&x<1).map(x=>Math.round(x*100)/100),step:.01,ok:x=>x>0&&x<1,
      sol:`Gọi ${I('A')}, ${I('B')} là biến cố người thứ nhất, thứ hai bắn trúng (độc lập). ${['P = P(A)P(B̄) + P(Ā)P(B)','P = 1 − P(Ā)P(B̄)','P = P(A)P(B)'][v]} = ${fmt(Math.round(val*100)/100)}.`,chk:()=>near(val,[P1/100*(1-P2/100)+P2/100*(1-P1/100),1-(1-P1/100)*(1-P2/100),P1*P2/1e4][v])})}
});

/* ============================ LỚP 12 ============================ */
/* Bài 1, 3: hàm phân thức bậc nhất trên bậc nhất */
NCq('ds','ds12n5-3-frac',12,1,1,'VD',[1,3],r=>{
  for(;;){const a=r.nz(-4,4),b=r.int(-9,9),c=r.nz(-5,5),e=b-a*c;if(e===0)continue;const D=a*c-b;let n=0;for(let d=1;d<=Math.abs(e);d++)if(e%d===0)n+=2;
    const X=I('x');
    return mkDS(r,{stem:`Cho hàm số ${I('y')} = ${fr(xlin(a,b),xlin(1,c))}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Đồ thị hàm số có tiệm cận đứng ${X} = ${sg(-c)} và tiệm cận ngang ${I('y')} = ${sg(a)}.`,f:`Đồ thị hàm số có tiệm cận đứng ${X} = ${sg(c)} và tiệm cận ngang ${I('y')} = ${sg(a)}.`,why:`Mẫu bằng 0 khi ${X} = ${sg(-c)}; lim ${I('y')} = ${sg(a)} khi ${X} → ±∞.`},
      {t:`Hàm số ${D>0?'đồng':'nghịch'} biến trên từng khoảng (${MINUS}∞; ${sg(-c)}) và (${sg(-c)}; +∞).`,f:`Hàm số ${D>0?'nghịch':'đồng'} biến trên từng khoảng (${MINUS}∞; ${sg(-c)}) và (${sg(-c)}; +∞).`,why:`${I('y')}′ = ${fr(sg(D),`(${xlin(1,c)})${sup(2)}`)} ${D>0?'&gt;':'&lt;'} 0.`},
      {t:`Giao điểm của hai đường tiệm cận là ${I('I')}(${sg(-c)}; ${sg(a)}).`,f:`Giao điểm của hai đường tiệm cận là ${I('I')}(${sg(a)}; ${sg(-c)}).`,why:`Tiệm cận đứng ${X} = ${sg(-c)}, tiệm cận ngang ${I('y')} = ${sg(a)}.`},
      {t:`Đồ thị có đúng ${n} điểm có hoành độ và tung độ đều là số nguyên.`,f:`Đồ thị có đúng ${n/2} điểm có hoành độ và tung độ đều là số nguyên.`,why:`${I('y')} = ${sg(a)} ${e<0?MINUS:'+'} ${fr(Math.abs(e),xlin(1,c))}; ${I('y')} nguyên ⟺ ${xlin(1,c)} là ước của ${sg(e)}, có ${n} ước nguyên.`}],
      chk:()=>{let k=0;for(let x=-200;x<=200;x++){if(x===-c)continue;if((a*x+b)%(x+c)===0)k++}return k===n}})}
});
/* Bài 7, 8: điểm trên trục cách đều, đỉnh hình bình hành */
NCq('nlc','k12n5-8-pt',12,1,2,'VD',[7,8],r=>{
  const P=()=>[r.int(-4,5),r.int(-4,5),r.int(-4,5)],h=p=>`(${p.map(sg).join('; ')})`;
  if(r.chance(.5)){for(;;){const A=P(),B=P();if(A[0]===B[0])continue;const n2=v=>v[0]**2+v[1]**2+v[2]**2,x=(n2(B)-n2(A))/(2*(B[0]-A[0]));if(!isInt(x))continue;
    return mkNum(r,{stem:`Trong không gian ${I('Oxyz')}, cho ${I('A')}${h(A)} và ${I('B')}${h(B)}. Điểm ${I('M')} thuộc trục ${I('Ox')} sao cho ${I('MA')} = ${I('MB')} có hoành độ là`,correct:x,cands:[(A[0]+B[0])/2,x+1,-x,x-1,(n2(B)-n2(A))/(B[0]-A[0])].filter(isInt),ok:()=>true,
      sol:`${I('M')}(${I('m')}; 0; 0): ${I('MA')}${sup(2)} = ${I('MB')}${sup(2)} ⟺ (${I('m')} ${MINUS} ${sgp(A[0])})${sup(2)} + ${A[1]**2+A[2]**2} = (${I('m')} ${MINUS} ${sgp(B[0])})${sup(2)} + ${B[1]**2+B[2]**2} ⟺ ${I('m')} = ${sg(x)}.`,chk:()=>near((x-A[0])**2+A[1]**2+A[2]**2,(x-B[0])**2+B[1]**2+B[2]**2)})}}
  const A=P(),B=P(),C=P(),D=[0,1,2].map(i=>A[i]+C[i]-B[i]),s=D[0]+D[1]+D[2];
  return mkNum(r,{stem:`Trong không gian ${I('Oxyz')}, cho ${I('A')}${h(A)}, ${I('B')}${h(B)}, ${I('C')}${h(C)}. Biết ${I('ABCD')} là hình bình hành, tổng các toạ độ của điểm ${I('D')} là`,correct:s,cands:[B.reduce((u,v)=>u+v,0)+C.reduce((u,v)=>u+v,0)-A.reduce((u,v)=>u+v,0),A.reduce((u,v)=>u+v,0)+B.reduce((u,v)=>u+v,0)-C.reduce((u,v)=>u+v,0),s+1,-s,s-2],ok:()=>true,
    sol:`${vc('AD')} = ${vc('BC')} ⟹ ${I('D')} = ${I('A')} + ${I('C')} ${MINUS} ${I('B')} = ${h(D)}; tổng các toạ độ bằng ${sg(s)}.`,chk:()=>[0,1,2].every(i=>D[i]-A[i]===C[i]-B[i])});
});
/* Bài 11 – 13: tích phân của tam thức bậc hai, diện tích hình phẳng */
NCq('ds','ds12n5-13-par',12,2,4,'VD',[11,12,13],r=>{
  let p,L,q;do{p=r.int(-3,2);L=r.int(1,5);q=p+L}while(p===0||q===0||p+q===0);const S=p+q,P=p*q,X=I('x');
  const f=`${X}${sup(2)}${S?` ${S<0?'+':MINUS} ${Math.abs(S)===1?'':Math.abs(S)}${X}`:''}${P?` ${P<0?MINUS:'+'} ${Math.abs(P)}`:''}`;
  const I0=Q(2*q**3-3*S*q*q+6*P*q,6),If=Q(2*q**3+3*S*q*q+6*P*q,6);
  const Fh=`${fr(`${X}${sup(3)}`,3)}${S?` ${S<0?'+':MINUS} ${S%2?fr(`${Math.abs(S)}${X}${sup(2)}`,2):`${Math.abs(S)===2?'':Math.abs(S)/2}${X}${sup(2)}`}`:''}${P?` ${P<0?MINUS:'+'} ${Math.abs(P)===1?'':Math.abs(P)}${X}`:''}`;
  const Fw=`${fr(`${X}${sup(3)}`,3)}${S?` ${S<0?'+':MINUS} ${Math.abs(S)===1?'':Math.abs(S)}${X}${sup(2)}`:''}${P?` ${P<0?MINUS:'+'} ${Math.abs(P)===1?'':Math.abs(P)}${X}`:''}`;
  return mkDS(r,{stem:`Cho hàm số ${I('f')}(${X}) = ${f}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('F')}(${X}) = ${Fh} là một nguyên hàm của ${I('f')}(${X}).`,f:`${I('F')}(${X}) = ${Fw} là một nguyên hàm của ${I('f')}(${X}).`,why:`${I('F')}′(${X}) phải bằng ${I('f')}(${X}).`},
    {t:`${ig(sg(p),sg(q),`${I('f')}(${X})${DX}`)} = ${qh(Q(-(L**3),6))}.`,f:`${ig(sg(p),sg(q),`${I('f')}(${X})${DX}`)} = ${qh(Q(L**3,6))}.`,why:`${I('f')}(${X}) = (${xlin(1,-p)})(${xlin(1,-q)}) ≤ 0 trên [${sg(p)}; ${sg(q)}], tích phân bằng ${MINUS}${fr(`(${sg(q)} ${MINUS} ${sgp(p)})${sup(3)}`,6)}.`},
    {t:`Diện tích hình phẳng giới hạn bởi đồ thị ${I('y')} = ${I('f')}(${X}) và trục hoành bằng ${qh(Q(L**3,6))}.`,f:`Diện tích hình phẳng giới hạn bởi đồ thị ${I('y')} = ${I('f')}(${X}) và trục hoành bằng ${qh(Q(L**2,2))}.`,why:`Đồ thị cắt trục hoành tại ${X} = ${sg(p)}, ${X} = ${sg(q)}; diện tích bằng |${qh(Q(-(L**3),6))}| = ${qh(Q(L**3,6))}.`},
    {t:`${ig(0,sg(q),`${I('f')}(${X})${DX}`)} = ${qh(I0)}.`,f:`${ig(0,sg(q),`${I('f')}(${X})${DX}`)} = ${qh(If)}.`,why:`${I('F')}(${sg(q)}) ${MINUS} ${I('F')}(0) = ${qh(I0)}.`}],
    chk:()=>{const F=x=>x**3/3-S*x*x/2+P*x;return near(F(q)-F(p),-(L**3)/6)&&near(F(q)-F(0),I0[0]/I0[1])}});
});
/* Bài 14, 15, 17: mặt phẳng trung trực, mặt cầu đường kính AB */
NCq('ds','ds12n5-17-ab',12,2,5,'VD',[14,15,17],r=>{
  for(;;){const A=[r.int(-4,4),r.int(-4,4),r.int(-4,4)],B=A.map(v=>v+2*r.int(-3,3));const u=B.map((v,i)=>v-A[i]);if(u.every(v=>v===0))continue;
    const M=A.map((v,i)=>(v+B[i])/2),g=gcdA(u)*(u.find(v=>v!==0)<0?-1:1),n=u.map(v=>v/g),d=-(n[0]*M[0]+n[1]*M[1]+n[2]*M[2]),dA=-(n[0]*A[0]+n[1]*A[1]+n[2]*A[2]),R2=u.reduce((s,v)=>s+v*v,0)/4,OM2=M.reduce((s,v)=>s+v*v,0);if(OM2===R2||M.join()===n.join())continue;
    const sph=`${M.map((m,i)=>m===0?`${I(VARS[i])}${sup(2)}`:`(${xm(VARS[i],m)})${sup(2)}`).join(' + ')}`;const h=p=>`(${p.map(sg).join('; ')})`;
    return mkDS(r,{stem:`Trong không gian ${I('Oxyz')}, cho hai điểm ${I('A')}${h(A)} và ${I('B')}${h(B)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mặt phẳng trung trực của đoạn ${I('AB')} có phương trình ${planeH([...n,d])}.`,f:`Mặt phẳng trung trực của đoạn ${I('AB')} có phương trình ${planeH([...n,dA])}.`,why:`Mặt phẳng đi qua trung điểm ${I('M')}${h(M)} của ${I('AB')}, nhận ${h(n)} làm vectơ pháp tuyến.`},
      {t:`Mặt cầu đường kính ${I('AB')} có phương trình ${sph} = ${R2}.`,f:`Mặt cầu đường kính ${I('AB')} có phương trình ${sph} = ${4*R2}.`,why:`Tâm ${I('M')}${h(M)}, bán kính ${fr(I('AB'),2)}, ${I('R')}${sup(2)} = ${fr(4*R2,4)} = ${R2}.`},
      {t:`Đường thẳng ${I('AB')} có một vectơ chỉ phương là ${h(n)}.`,f:`Đường thẳng ${I('AB')} có một vectơ chỉ phương là ${h(M)}.`,why:`${vc('AB')} = ${h(u)} cùng phương với ${h(n)}.`},
      {t:`Gốc toạ độ ${I('O')} nằm ${OM2<R2?'trong':'ngoài'} mặt cầu đường kính ${I('AB')}.`,f:`Gốc toạ độ ${I('O')} nằm ${OM2<R2?'ngoài':'trong'} mặt cầu đường kính ${I('AB')}.`,why:`${I('OM')}${sup(2)} = ${OM2} ${OM2<R2?'&lt;':'&gt;'} ${R2} = ${I('R')}${sup(2)}.`}],
      chk:()=>near(n[0]*M[0]+n[1]*M[1]+n[2]*M[2]+d,0)&&near(u.reduce((s,v)=>s+v*v,0),4*R2)})}
});
/* Bài 12: quãng đường từ vận tốc, thời điểm dừng */
NCq('tl','tl12n5-12-stop',12,2,4,'VDC',[12],r=>{
  const k=r.pick([1,2,3]),n=r.pick([6,9,12]),m=k*n,T=r.int(2,n-2),S=Q(-2*k*T**3+3*m*T*T,6),Tot=Q(k*n**3,6),vm=Q(m*m,4*k),tm=Q(n,2);
  const t=I('t'),mf=(c,d,x)=>{const g=gcd(c,d),h=`${c/g===1?'':c/g}${x}`;return d/g===1?h:fr(h,d/g)};
  return{kind:'tl',title:'Ứng dụng tích phân: quãng đường',parts:[
    {pts:.5,html:`Một vật chuyển động với vận tốc ${I('v')}(${t}) = ${MINUS}${k===1?'':k}${t}${sup(2)} + ${m}${t} (m/s), trong đó ${t} (giây) là thời gian kể từ lúc bắt đầu chuyển động, cho đến khi vật dừng lại. Tính quãng đường vật đi được trong ${T} giây đầu tiên.`},
    {pts:.5,html:`Tính vận tốc lớn nhất của vật và tổng quãng đường vật đi được từ lúc bắt đầu chuyển động đến khi dừng lại.`}],
    sol:[ptxt([[`${I('s')} = ${ig(0,T,`(${MINUS}${k===1?'':k}${t}${sup(2)} + ${m}${t})${DT}`)} = (${MINUS}${mf(k,3,t+sup(3))} + ${mf(m,2,t+sup(2))})|<sub>0</sub><sup>${T}</sup>.`,.25],[`${I('s')} = ${qh(S)} (m).`,.25]]),
      ptxt([[`${I('v')}′(${t}) = ${MINUS}${2*k}${t} + ${m} = 0 ⟺ ${t} = ${qh(tm)}; ${I('v')} lớn nhất bằng ${I('v')}(${qh(tm)}) = ${qh(vm)} (m/s).`,.25],[`Vật dừng khi ${I('v')}(${t}) = 0, ${t} &gt; 0 ⟺ ${t} = ${n}. Tổng quãng đường ${ig(0,n,`${I('v')}(${t})${DT}`)} = ${qh(Tot)} (m).`,.25]])],
    chk:()=>{const F=x=>-k*x**3/3+m*x*x/2;return near(F(T),S[0]/S[1])&&near(F(n),Tot[0]/Tot[1])&&near(-k*(n/2)**2+m*n/2,vm[0]/vm[1])}}
},{role:'b'});
/* Bài 15 – 17: vùng phát hiện của ra-đa và đường bay thẳng */
const parL5=(A,u)=>A.map((a,i)=>`${I(VARS[i])} = ${u[i]===0?sg(a):`${a===0?'':sg(a)+' '}${u[i]<0?MINUS:(a===0?'':'+')}${a===0?'':' '}${Math.abs(u[i])===1?'':Math.abs(u[i])}${I('t')}`}`).join('; ');
const DR5=[[[1,2,2],[[2,1,-2],[2,-2,1]]],[[2,1,2],[[1,2,-2],[2,-2,-1]]],[[2,3,6],[[3,-6,2],[6,2,-3]]],[[0,3,4],[[1,0,0],[0,4,-3]]],[[3,0,4],[[0,1,0],[4,0,-3]]]];
NCq('tl','tl12n5-16-radar',12,2,5,'VDC',[15,16,17],r=>{
  for(;;){const [u,ws]=r.pick(DR5),w=r.pick(ws),lu=Math.hypot(...u),lw=Math.hypot(...w),s=r.int(1,12),j=r.int(1,4),d=s*lw,hh=j*lu,R=Math.hypot(d,hh);if(!isInt(R)||R>40||d>30)continue;
    const A=[r.int(-5,5),r.int(-5,5),r.int(0,3)],t0=j+r.int(1,3),Tn=t0+j+r.int(1,3),C=A.map((v,i)=>v+t0*u[i]+s*w[i]),B=A.map((v,i)=>v+Tn*u[i]),E=A.map((v,i)=>v+(t0-j)*u[i]);
    const h=p=>`(${p.map(sg).join('; ')})`,par=A.map((a,i)=>`${I(VARS[i])} = ${u[i]===0?sg(a):`${a===0?'':sg(a)+' '}${u[i]<0?MINUS:(a===0?'':'+')}${a===0?'':' '}${Math.abs(u[i])===1?'':Math.abs(u[i])}${I('t')}`}`.replace('= +','= ')).join('; ');
    return{kind:'tl',title:'Phương trình đường thẳng trong thực tế',parts:[
      {pts:.5,html:`Trong không gian ${I('Oxyz')} (đơn vị trên mỗi trục là 100 m), một thiết bị bay không người lái bay thẳng từ ${I('A')}${h(A)} đến ${I('B')}${h(B)}. Viết phương trình tham số của đường thẳng ${I('AB')}.`},
      {pts:.5,html:`Một trạm ra-đa đặt tại ${I('C')}${h(C)} phát hiện được mọi vật cách trạm không quá ${fmt(R/10)} km. Thiết bị có bị ra-đa phát hiện không? Nếu có, tính độ dài quãng đường thiết bị bay trong vùng phát hiện và toạ độ điểm bắt đầu bị phát hiện.`}],
      sol:[ptxt([[`${vc('AB')} = ${h(B.map((v,i)=>v-A[i]))} = ${Tn}·${h(u)}, chọn vectơ chỉ phương ${vc('u')} = ${h(u)}.`,.25],[`${I('AB')}: ${par} (0 ≤ ${I('t')} ≤ ${Tn} trên đoạn bay).`,.25]]),
        ptxt([[`Điểm ${I('M')}(${I('t')}) trên đường bay: ${I('CM')}${sup(2)} = ${lu*lu}(${I('t')} ${MINUS} ${t0})${sup(2)} + ${d*d}. Khoảng cách từ ${I('C')} đến ${I('AB')} là ${d} đơn vị, tức ${fmt(d/10)} km &lt; ${fmt(R/10)} km, nên thiết bị bị phát hiện.`,.25],[`${I('CM')} ≤ ${R} ⟺ (${I('t')} ${MINUS} ${t0})${sup(2)} ≤ ${j*j} ⟺ ${t0-j} ≤ ${I('t')} ≤ ${t0+j}; quãng đường ${2*j}·${lu} = ${2*hh} đơn vị, tức ${fmt(2*hh/10)} km; bắt đầu bị phát hiện tại ${h(E)}.`,.25]])],
      chk:()=>{const cm=t=>Math.hypot(...A.map((v,i)=>v+t*u[i]-C[i]));return near(cm(t0),d)&&near(cm(t0-j),R)&&near(cm(t0+j),R)&&t0+j<Tn&&t0-j>0}}}
},{role:'c'});
/* Bài 18, 19: xác suất toàn phần và công thức Bayes với hai phân xưởng */
NCq('tl','tl12n5-19-club',12,2,6,'VDC',[18,19],r=>{
  for(;;){const p1=r.pick([20,25,30,40,45,60]),p2=100-p1,d1=r.pick([40,45,50,55,60,70]),d2=r.pick([10,15,20,25]);
    const D=p1*d1+p2*d2,PI=Q(p1*d1,D),G=1e4-D,PII=Q(p2*(100-d2),G),f4=x=>String(x/1e4).replace('.',','),f2=x=>x.toFixed(2).replace('.',',');
    return{kind:'tl',title:'Xác suất toàn phần, công thức Bayes',parts:[
      {pts:.5,html:`Ở một trường trung học phổ thông, ${p1}% học sinh khối 12 tham gia câu lạc bộ ôn thi. Trong số học sinh tham gia câu lạc bộ, ${d1}% đạt điểm giỏi ở kì thi thử; trong số học sinh không tham gia, tỉ lệ này là ${d2}%. Chọn ngẫu nhiên một học sinh khối 12. Tính xác suất học sinh đó đạt điểm giỏi.`},
      {pts:.5,html:`Biết học sinh được chọn đạt điểm giỏi, tính xác suất học sinh đó có tham gia câu lạc bộ. Nếu học sinh được chọn không đạt điểm giỏi, xác suất học sinh đó không tham gia câu lạc bộ bằng bao nhiêu (làm tròn kết quả đến hàng phần trăm)?`}],
      sol:[ptxt([[`Gọi ${I('A')}: “học sinh tham gia câu lạc bộ”, ${I('B')}: “học sinh đạt điểm giỏi”. ${I('P')}(${I('A')}) = ${fmt(p1/100)}, ${I('P')}(${I('B')} | ${I('A')}) = ${fmt(d1/100)}, ${I('P')}(${I('B')} | ${I('Ā')}) = ${fmt(d2/100)}.`,.25],[`${I('P')}(${I('B')}) = ${fmt(p1/100)}·${fmt(d1/100)} + ${fmt(p2/100)}·${fmt(d2/100)} = ${f4(D)}.`,.25]]),
        ptxt([[`${I('P')}(${I('A')} | ${I('B')}) = ${fr(`${fmt(p1/100)}·${fmt(d1/100)}`,f4(D))} = ${qh(PI)} ≈ ${f2(PI[0]/PI[1])}.`,.25],[`${I('P')}(${I('Ā')} | ${I('B̄')}) = ${fr(`${fmt(p2/100)}·${fmt(1-d2/100)}`,f4(G))} = ${qh(PII)} ≈ ${f2(PII[0]/PII[1])}.`,.25]])],
      chk:()=>near(p1/100*d1/100+p2/100*d2/100,D/1e4)&&near(PI[0]/PI[1],p1*d1/D)&&near(PII[0]/PII[1],p2*(100-d2)/G)}}
},{role:'b'});

/* ---------- Dạng thứ hai cho các vị trí trên (để không mã đề nào cũng ra cùng một bài) ---------- */
/* Lớp 7, bài 32: đường vuông góc và đường xiên */
NCq('ds','ds7n5-32-obl',7,2,9,'VD',[31,32],r=>{
  const [[h,b,AB],[h2,c,AC]]=r.pick([[[12,5,13],[12,9,15]],[[12,9,15],[12,16,20]],[[8,6,10],[8,15,17]],[[24,7,25],[24,10,26]],[[12,5,13],[12,16,20]]]),k=r.pick([1,2]);
  return mkDS(r,{stem:`Từ điểm ${I('A')} nằm ngoài đường thẳng ${I('d')}, kẻ ${I('AH')} vuông góc với ${I('d')} tại ${I('H')} và hai đường xiên ${I('AB')}, ${I('AC')} (${I('B')}, ${I('C')} thuộc ${I('d')}, nằm khác phía đối với ${I('H')}) với ${I('AH')} = ${h*k} cm, ${I('HB')} = ${b*k} cm, ${I('HC')} = ${c*k} cm, ${I('AB')} = ${AB*k} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('AB')} &lt; ${I('AC')}.`,f:`${I('AB')} &gt; ${I('AC')}.`,why:`Hình chiếu ${I('HB')} &lt; ${I('HC')} nên đường xiên ${I('AB')} &lt; ${I('AC')}.`},
    /* không dùng định lí Pythagore (lớp 8) */{t:`${I('AC')} &gt; ${AB*k} cm.`,f:`${I('AC')} &lt; ${AB*k} cm.`,why:`${I('AC')} &gt; ${I('AB')} = ${AB*k} cm (đường xiên có hình chiếu lớn hơn thì lớn hơn).`},
    {t:`${ANG('ABC')} &gt; ${ANG('ACB')}.`,f:`${ANG('ABC')} &lt; ${ANG('ACB')}.`,why:`Trong tam giác ${I('ABC')}: ${I('AC')} &gt; ${I('AB')} nên góc đối diện ${ANG('B')} lớn hơn ${ANG('C')}.`},
    {t:`Chu vi tam giác ${I('AHB')} bằng ${(AB+h+b)*k} cm.`,f:`Chu vi tam giác ${I('AHB')} bằng ${(AB+h+b+2)*k} cm.`,why:`${AB*k} + ${h*k} + ${b*k} = ${(AB+h+b)*k} (cm).`}],chk:()=>h===h2&&h*h+b*b===AB*AB&&h*h+c*c===AC*AC&&b<c});
});
/* Lớp 8, bài 35, 36: tam giác vuông và đường cao, các cặp tam giác đồng dạng */
NCq('ds','ds8n5-36-alt',8,2,9,'VD',[35,36],r=>{
  const k=r.pick([1,2,3]),sw=r.chance(.5),m=(sw?16:9)*k,n=(sw?9:16)*k,AH=12*k,AB=(sw?20:15)*k,AC=(sw?15:20)*k,BC=25*k;
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')}, đường cao ${I('AH')} (${I('H')} thuộc ${I('BC')}) với ${I('HB')} = ${m} cm, ${I('HC')} = ${n} cm. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Δ${I('HBA')} ∽ Δ${I('HAC')}.`,f:`Δ${I('HBA')} ∽ Δ${I('HCA')}.`,why:`Hai tam giác vuông tại ${I('H')} có ${ANG('HBA')} = ${ANG('HAC')} (cùng phụ với ${ANG('HAB')}); đỉnh tương ứng ${I('H')} – ${I('H')}, ${I('B')} – ${I('A')}, ${I('A')} – ${I('C')}.`},
    {t:`${I('AH')} = ${AH} cm.`,f:`${I('AH')} = ${(m+n)/2} cm.`,why:`${fr(I('HB'),I('HA'))} = ${fr(I('HA'),I('HC'))} ⟹ ${I('AH')}${sup(2)} = ${m}·${n} = ${AH*AH}.`},
    {t:`${I('AB')} = ${AB} cm.`,f:`${I('AB')} = ${AC} cm.`,why:`${I('AB')}${sup(2)} = ${I('AH')}${sup(2)} + ${I('HB')}${sup(2)} = ${AH*AH} + ${m*m} = ${AB*AB}.`},
    {t:`Diện tích tam giác ${I('ABC')} bằng ${AB*AC/2} cm²`.replace(/$/,'.'),f:`Diện tích tam giác ${I('ABC')} bằng ${AB*AC} cm².`,why:`${I('S')} = ${fr(1,2)}·${I('AB')}·${I('AC')} = ${fr(1,2)}·${AB}·${AC} = ${AB*AC/2} (cm²), cũng bằng ${fr(1,2)}·${I('AH')}·${I('BC')} = ${fr(1,2)}·${AH}·${BC}.`}],chk:()=>AH*AH===m*n&&AB*AB===AH*AH+m*m&&AB*AC===AH*BC});
});
/* Lớp 9, bài 23: góc ở tâm của biểu đồ hình quạt tròn */
NCq('nlc','k9n5-23-pie',9,2,7,'VD',[23],r=>{
  for(;;){const N=r.pick([20,24,30,36,40,45,60,72,90]),m=r.int(2,N/2),deg=m*360/N;if(!isInt(deg))continue;const pct=m*100/N;
    return mkNum(r,{stem:`Kết quả khảo sát môn thể thao yêu thích của ${N} học sinh được biểu diễn bằng biểu đồ hình quạt tròn, trong đó có ${m} học sinh chọn bóng rổ. Góc ở tâm của hình quạt biểu diễn nhóm chọn bóng rổ bằng bao nhiêu độ?`,correct:deg,cands:[Math.round(pct*100)/100,deg/2,360-deg,deg+10,180*m/N].filter(v=>v!==deg),f:v=>fmt(v)+DEG,
      sol:`Tần số tương đối của nhóm: ${fr(m,N)}. Góc ở tâm: ${fr(m,N)}·360${DEG} = ${fmt(deg)}${DEG}.`,chk:()=>near(deg,m/N*360)})}
});
/* Lớp 9, bài 26: gieo hai con xúc xắc */
NCq('nlc','k9n5-26-dice',9,2,8,'VD',[26],r=>{
  const cs=[[`tổng số chấm là số nguyên tố`,(a,b)=>[2,3,5,7,11].includes(a+b)],[`tích số chấm chia hết cho 6`,(a,b)=>a*b%6===0],[`hiệu số chấm (lớn trừ nhỏ) bằng ${2}`,(a,b)=>Math.abs(a-b)===2],[`tổng số chấm lớn hơn 8`,(a,b)=>a+b>8],[`có ít nhất một con xuất hiện mặt 6 chấm`,(a,b)=>a===6||b===6],[`số chấm của hai con khác nhau và tổng là số chẵn`,(a,b)=>a!==b&&(a+b)%2===0]],[txt,pr]=r.pick(cs);
  let c=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(pr(a,b))c++;const v=Q(c,36);
  return mkTxt(r,{stem:`Gieo đồng thời hai con xúc xắc cân đối và đồng chất. Xác suất của biến cố “${txt}” là`,correct:qh(v),wrongs:[Q(c+1,36),Q(c-1,36),Q(c,18),Q(c,30),Q(c+2,36)].filter(q=>q[0]>0&&q[0]<q[1]).map(qh),
    sol:`Không gian mẫu có 6·6 = 36 kết quả đồng khả năng. Liệt kê các cặp (${I('a')}; ${I('b')}) thoả mãn: có ${c} kết quả. Xác suất bằng ${fr(c,36)}${v[1]===36?'':' = '+qh(v)}.`,giai:['Mỗi kết quả là một cặp (số chấm con thứ nhất; số chấm con thứ hai), nên n(Ω) = 6·6 = 36. Các kết quả đồng khả năng.',keCap([1,2,3,4,5,6],[1,2,3,4,5,6],pr,'Con thứ nhất'),`P = ${fr(c,36)}${v[1]===36?'':' = '+qh(v)}.`],chk:()=>c>0&&c<36});
});
/* Lớp 10, bài 25: nhị thức Newton */
NCq('ds','ds10n5-25-binom',10,2,8,'VD',[25],r=>{
  const n=r.pick([4,5]),a=r.nz(-3,3),k=r.int(1,n-1),X=I('x'),coef=j=>ncC(n,j)*a**(n-j),ck=coef(k),sum=(1+a)**n,c=r.int(1,3),mid=n===4?ncC(4,2)*c*c:null;
  const base=`(${X} ${a<0?MINUS:'+'} ${Math.abs(a)})${sup(n)}`;
  return mkDS(r,{stem:`Xét khai triển ${base}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Khai triển có ${n+1} số hạng.`,f:`Khai triển có ${n} số hạng.`,why:`Khai triển (${I('a')} + ${I('b')})${sup(n)} có ${n} + 1 số hạng.`},
    {t:`Hệ số của ${X}${k>1?sup(k):''} bằng ${sg(ck)}.`,f:`Hệ số của ${X}${k>1?sup(k):''} bằng ${sg(ncC(n,k)*Math.abs(a)**(n-k))===sg(ck)?sg(ncC(n,k)):sg(ncC(n,k)*Math.abs(a)**(n-k))}.`,why:`Số hạng chứa ${X}${k>1?sup(k):''}: ${I('C')}${sup(k)}<sub>${n}</sub>·${X}${k>1?sup(k):''}·${sgp(a)}${n-k>1?sup(n-k):''}, hệ số ${ncC(n,k)}·${sgp(a)}${n-k>1?sup(n-k):''} = ${sg(ck)}.`},
    {t:`Tổng các hệ số của khai triển bằng ${sg(sum)}.`,f:`Tổng các hệ số của khai triển bằng ${2**n}.`,why:`Thay ${X} = 1: (1 ${a<0?MINUS:'+'} ${Math.abs(a)})${sup(n)} = ${sg(sum)}.`},
    n===4?{t:`Số hạng không chứa ${X} trong khai triển (${X} + ${fr(c,X)})${sup(4)} bằng ${mid}.`,f:`Số hạng không chứa ${X} trong khai triển (${X} + ${fr(c,X)})${sup(4)} bằng ${4*c*c}.`,why:`Số hạng tổng quát ${I('C')}${sup(I('k'))}<sub>4</sub>${X}${sup(`4 ${MINUS} ${I('k')}`)}(${fr(c,X)})${sup(I('k'))} = ${I('C')}${sup(I('k'))}<sub>4</sub>·${c}${sup(I('k'))}·${X}${sup(`4 ${MINUS} 2${I('k')}`)}; không chứa ${X} khi ${I('k')} = 2: ${I('C')}${sup(2)}<sub>4</sub>·${c*c} = ${mid}.`}
      :{t:`Số hạng chứa ${X}${sup(4)} là ${sg(coef(4))}${X}${sup(4)}.`,f:`Số hạng chứa ${X}${sup(4)} là ${sg(coef(4)+a)}${X}${sup(4)}.`,why:`${I('C')}${sup(4)}<sub>5</sub>·${sgp(a)} = ${sg(coef(4))}.`}],
    chk:()=>{let s=0;for(let j=0;j<=n;j++)s+=coef(j);return s===sum}});
});
/* Lớp 11, bài 2, 3: giá trị lớn nhất của a sin x + b cos x + c */
NCq('nlc','m11n5-3-max',11,1,1,'VD',[2,3],r=>{
  const [a,b,R]=r.pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[6,8,10],[8,6,10]]),c=r.int(-5,6),sa=r.chance(.5)?1:-1,mx=r.chance(.5);
  const v=mx?R+c:c-R;
  return mkNum(r,{stem:`Giá trị ${mx?'lớn':'nhỏ'} nhất của hàm số ${I('y')} = ${sa*a<0?MINUS:''}${a}sin ${I('x')} + ${b}cos ${I('x')} ${c<0?MINUS:'+'} ${Math.abs(c)} là`,correct:v,cands:[a+b+c,mx?a+b+c:c-a-b,mx?R:-R,v+1,mx?c-R:R+c,a*b+c].filter(x=>x!==v),ok:()=>true,
    sol:`${sa*a<0?MINUS:''}${a}sin ${I('x')} + ${b}cos ${I('x')} = ${R}sin(${I('x')} + ${I('φ')}) với ${I('φ')} thích hợp, nên ${MINUS}${R} ≤ ${sa*a<0?MINUS:''}${a}sin ${I('x')} + ${b}cos ${I('x')} ≤ ${R} (${rt(`${a}${sup(2)} + ${b}${sup(2)}`)} = ${R}). Giá trị ${mx?'lớn':'nhỏ'} nhất bằng ${mx?R:MINUS+R} ${c<0?MINUS:'+'} ${Math.abs(c)} = ${sg(v)}.`,
    chk:()=>{let e=mx?-1e9:1e9;for(let t=0;t<6.3;t+=1e-3){const y=sa*a*Math.sin(t)+b*Math.cos(t)+c;e=mx?Math.max(e,y):Math.min(e,y)}return near(e,v,1e-4)}});
});
/* Lớp 11, bài 7: cấp số nhân biết hai số hạng */
NCq('nlc','m11n5-7-geo',11,1,2,'VD',[7],r=>{
  for(;;){const u1=r.nz(-4,5),q=r.pick([2,3,-2,-3]),i=r.int(2,3),j=i+3,n=r.int(4,7),A=u1*q**(i-1),B=u1*q**(j-1),S=u1*(q**n-1)/(q-1);
    if(Math.abs(B)>2000)continue;
    return mkNum(r,{stem:`Cho cấp số nhân (${I('u')}<sub>n</sub>) có ${I('u')}<sub>${i}</sub> = ${sg(A)} và ${I('u')}<sub>${j}</sub> = ${sg(B)}. Tổng ${n} số hạng đầu của cấp số nhân đó bằng`,correct:S,cands:[u1*(q**(n+1)-1)/(q-1),u1*(q**(n-1)-1)/(q-1),u1*q**(n-1),-S,S+u1].filter(x=>isInt(x)&&x!==S),ok:()=>true,
      sol:`${fr(`${I('u')}<sub>${j}</sub>`,`${I('u')}<sub>${i}</sub>`)} = ${I('q')}${sup(j-i)} = ${sg(B/A)} ⟹ ${I('q')} = ${sg(q)}; ${I('u')}<sub>1</sub> = ${sg(u1)}. ${I('S')}<sub>${n}</sub> = ${fr(`${I('u')}<sub>1</sub>(${I('q')}${sup(n)} ${MINUS} 1)`,`${I('q')} ${MINUS} 1`)} = ${sg(S)}.`,
      chk:()=>{let s=0;for(let k=0;k<n;k++)s+=u1*q**k;return s===S}})}
});
/* Lớp 11, bài 22 – 24: hình lập phương */
NCq('ds','ds11n5-23-cube',11,2,7,'VD',[22,23,24],r=>{
  const P=I('ABCD.A′B′C′D′'),pool=[
    {t:`Góc giữa hai đường thẳng ${I('AB′')} và ${I('BC′')} bằng 60${DEG}.`,f:`Góc giữa hai đường thẳng ${I('AB′')} và ${I('BC′')} bằng 90${DEG}.`,why:`${I('BC′')} // ${I('AD′')} và tam giác ${I('AB′D′')} đều nên góc bằng 60${DEG}.`},
    {t:`${I('BD')} ⊥ (${I('ACC′A′')}).`,f:`${I('BD')} ⊥ (${I('ABB′A′')}).`,why:`${I('BD')} ⊥ ${I('AC')} và ${I('BD')} ⊥ ${I('AA′')}.`},
    {t:`Góc giữa đường thẳng ${I('AB′')} và mặt phẳng (${I('ABCD')}) bằng 45${DEG}.`,f:`Góc giữa đường thẳng ${I('AB′')} và mặt phẳng (${I('ABCD')}) bằng 60${DEG}.`,why:`Hình chiếu của ${I('AB′')} là ${I('AB')}, tam giác ${I('ABB′')} vuông cân.`},
    {t:`Góc giữa hai đường thẳng ${I('AC')} và ${I('B′D′')} bằng 90${DEG}.`,f:`Góc giữa hai đường thẳng ${I('AC')} và ${I('B′D′')} bằng 45${DEG}.`,why:`${I('B′D′')} // ${I('BD')} ⊥ ${I('AC')}.`},
    {t:`${I('A′C')} ⊥ ${I('BD')}.`,f:`${I('A′C')} // (${I('ABCD')}).`,why:`${I('BD')} ⊥ (${I('ACC′A′')}) chứa ${I('A′C')}.`,whyF:`${I('A′C')} cắt mặt phẳng (${I('ABCD')}) tại ${I('C')} nên không song song với (${I('ABCD')}).`},
    {t:`Góc giữa hai đường thẳng ${I('A′D')} và ${I('BC′')} bằng 90${DEG}.`,f:`Góc giữa hai đường thẳng ${I('A′D')} và ${I('BC′')} bằng 0${DEG}.`,why:`${I('BC′')} // ${I('AD′')} và ${I('AD′')} ⊥ ${I('A′D')} (hai đường chéo của hình vuông ${I('ADD′A′')}).`}];
  const pk=r.shuffle(pool).slice(0,4);
  return mkDS(r,{stem:`Cho hình lập phương ${P} có cạnh bằng ${I('a')}. Xét tính đúng sai của các khẳng định sau:`,items:pk,chk:()=>true});
});
/* Lớp 11, bài 25: góc giữa mặt bên và đáy của hình chóp tứ giác đều */
NCq('nlc','m11n5-25-side',11,2,7,'VD',[25],r=>{
  const [h,ph,tn]=r.pick([[fr(I('a'),2),45,'1'],[fr(`${I('a')}${rt(3)}`,2),60,rt(3)],[fr(`${I('a')}${rt(3)}`,6),30,fr(rt(3),3)]]);
  return mkTxt(r,{stem:`Cho hình chóp tứ giác đều ${I('S.ABCD')} có cạnh đáy bằng ${I('a')}, ${I('O')} là tâm của đáy và ${I('SO')} = ${h}. Góc giữa mặt phẳng (${I('SCD')}) và mặt phẳng (${I('ABCD')}) bằng`,correct:`${ph}${DEG}`,wrongs:[30,45,60,90].filter(v=>v!==ph).map(v=>v+DEG),
    sol:`Gọi ${I('M')} là trung điểm ${I('CD')}: ${I('OM')} ⊥ ${I('CD')}, ${I('SM')} ⊥ ${I('CD')} nên góc cần tìm là ${ANG('SMO')}; ${I('OM')} = ${fr(I('a'),2)}, tan ${ANG('SMO')} = ${fr(I('SO'),I('OM'))} = ${tn} ⟹ ${ph}${DEG}.`,chk:()=>true});
});
/* Lớp 12, bài 14, 15: khoảng cách, hình chiếu của điểm trên mặt phẳng */
NCq('ds','ds12n5-15-proj',12,2,5,'VD',[14,15],r=>{
  for(;;){const [n,ln]=r.pick([[[1,2,2],3],[[2,1,-2],3],[[2,-1,2],3],[[1,-2,2],3],[[2,3,6],7],[[0,3,4],5],[[2,6,-3],7]]),A=[r.int(-4,4),r.int(-4,4),r.int(-4,4)],k=r.nz(-2,2),nA=n[0]*A[0]+n[1]*A[1]+n[2]*A[2],d=k*ln*ln-nA,H=A.map((v,i)=>v-k*n[i]),H2=A.map((v,i)=>v+k*n[i]);
    const h=p=>`(${p.map(sg).join('; ')})`,par=parL5(A,n),nr=[n[1],n[2],n[0]],par2=parL5(A,nr.join()===n.join()?n.map((v,i)=>i?v:-v):nr);
    if(Math.abs(d)>40)continue;
    return mkDS(r,{stem:`Trong không gian ${I('Oxyz')}, cho điểm ${I('A')}${h(A)} và mặt phẳng (${I('P')}): ${planeH([...n,d])}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Khoảng cách từ ${I('A')} đến (${I('P')}) bằng ${Math.abs(k)*ln}.`,f:`Khoảng cách từ ${I('A')} đến (${I('P')}) bằng ${Math.abs(k)*ln*ln}.`,why:`${I('d')}(${I('A')}, (${I('P')})) = ${fr(`|${sg(nA+d)}|`,rt(ln*ln))} = ${Math.abs(k)*ln}.`},
      {t:`Đường thẳng qua ${I('A')} vuông góc với (${I('P')}) có phương trình ${par}.`,f:`Đường thẳng qua ${I('A')} vuông góc với (${I('P')}) có phương trình ${par2}.`,why:`Đường thẳng nhận vectơ pháp tuyến ${h(n)} của (${I('P')}) làm vectơ chỉ phương.`},
      {t:`Hình chiếu vuông góc của ${I('A')} trên (${I('P')}) là ${I('H')}${h(H)}.`,f:`Hình chiếu vuông góc của ${I('A')} trên (${I('P')}) là ${I('H')}${h(H2)}.`,why:`${I('H')} = ${I('A')} + ${I('t')}·${h(n)} thuộc (${I('P')}) ⟺ ${sg(nA+d)} + ${ln*ln}${I('t')} = 0 ⟺ ${I('t')} = ${sg(-k)}.`},
      {t:`Điểm đối xứng với ${I('A')} qua (${I('P')}) là ${h(A.map((v,i)=>v-2*k*n[i]))}.`,f:`Điểm đối xứng với ${I('A')} qua (${I('P')}) là ${h(A.map((v,i)=>v+2*k*n[i]))}.`,why:`${I('H')} là trung điểm của ${I('A')} và điểm đối xứng.`}],
      chk:()=>near(n[0]*H[0]+n[1]*H[1]+n[2]*H[2]+d,0)&&near(Math.abs(nA+d)/ln,Math.abs(k)*ln)})}
});
/* Lớp 11, bài 9: trung vị của mẫu số liệu ghép nhóm */
NCq('nlc','m11n5-9-med',11,1,3,'VD',[9],r=>{
  for(;;){const a=r.pick([0,10,20,40,150]),h=r.pick([2,5,10]),f=Array.from({length:5},()=>r.int(2,15)),n=f.reduce((s,v)=>s+v,0);let cf=0,m=0;while(cf+f[m]<n/2){cf+=f[m];m++}
    if(cf+f[m]===n/2)continue;const Me=a+m*h+(n/2-cf)/f[m]*h;if(!isInt(Me*100))continue;const Mr=Math.round(Me*100)/100;
    return mkNum(r,{stem:`Cho mẫu số liệu ghép nhóm: ${f.map((v,i)=>`[${a+i*h}; ${a+(i+1)*h}): ${v}`).join('; ')} (nhóm: tần số). Trung vị của mẫu số liệu là`,correct:Mr,cands:[a+m*h+h/2,a+m*h,a+(m+1)*h,Math.round((a+m*h+(n/2)/f[m]*h)*100)/100,Math.round((a+m*h+(n/2-cf+1)/f[m]*h)*100)/100].filter(v=>v!==Mr),step:.5,
      sol:`Cỡ mẫu ${I('n')} = ${n}, ${fr(I('n'),2)} = ${fmt(n/2)}. Nhóm chứa trung vị là [${a+m*h}; ${a+(m+1)*h}) (tần số tích luỹ đến nhóm trước là ${cf}). ${I('M')}<sub>e</sub> = ${a+m*h} + ${fr(`${fmt(n/2)} ${MINUS} ${cf}`,f[m])}·${h} = ${fmt(Mr)}.`,chk:()=>near(Me,Mr)})}
});
