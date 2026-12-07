/* ================================================================
   Đề mức Nâng cao, đợt 4 (12/2026): lớp 6, 7, 9.
   Thêm dạng cho các vị trí câu khó trước chỉ có 0 – 1 dạng
   (câu tự luận thực tế, hình học; câu trả lời ngắn vận dụng cao).
   Ghép sau core-nc3.js.
   ================================================================ */
const ncDivs=n=>{const a=[];for(let d=1;d<=Math.abs(n);d++)if(n%d===0)a.push(d);return a};

/* ---------- Lớp 6 ---------- */
NCq('tl','tl6n4-12-bus',6,1,2,'VDC',[11,12],r=>{
  for(;;){const [a,b,c]=r.pick([[10,12,15],[12,15,20],[8,12,20],[10,15,25],[6,10,15],[12,18,20],[9,12,15]]),h0=r.pick([5,6]),H=r.int(h0+4,h0+12);
    const L=ncL(a,b),M=ncL(a,b,c);if(M>240||M===L)continue;const n=Math.floor((H-h0)*60/M)+1;
    const hm=m=>`${h0+Math.floor(m/60)} giờ ${m%60<10?'0':''}${m%60} phút`;
    return{kind:'tl',title:'Bội chung trong thực tế',parts:[
      {pts:.5,html:`Tại một bến xe buýt, xe tuyến I cứ ${a} phút xuất bến một chuyến, xe tuyến II cứ ${b} phút xuất bến một chuyến. Lúc ${h0} giờ sáng hai xe cùng xuất bến. Hỏi lúc mấy giờ hai xe lại cùng xuất bến lần tiếp theo?`},
      {pts:.5,html:`Bến xe có thêm tuyến III, cứ ${c} phút xuất bến một chuyến, và lúc ${h0} giờ sáng cũng xuất bến cùng hai tuyến kia. Từ ${h0} giờ đến ${H} giờ cùng ngày (kể cả hai thời điểm đó), có bao nhiêu lần cả ba tuyến cùng xuất bến?`}],
      sol:[ptxt([[`Thời gian giữa hai lần hai xe cùng xuất bến là BCNN(${a}, ${b}) = ${L} (phút).`,.25],[`Lần tiếp theo lúc ${hm(L)}.`,.25]]),
        ptxt([[`Cả ba tuyến cùng xuất bến sau mỗi BCNN(${a}, ${b}, ${c}) = ${M} phút. Từ ${h0} giờ đến ${H} giờ có ${(H-h0)*60} phút.`,.25],[`Các thời điểm ứng với 0; ${M}; ${2*M}; …; ${(n-1)*M} phút (${(n-1)*M} ≤ ${(H-h0)*60} &lt; ${n*M}): có ${n} lần.`,.25]])],
      chk:()=>{let k=0;for(let t=0;t<=(H-h0)*60;t++)if(t%a===0&&t%b===0&&t%c===0)k++;return k===n&&L%a===0&&L%b===0}}}
},{role:'real'});
NCq('tl','tl6n4-20-garden',6,1,4,'VDC',[18,19,20],r=>{
  for(;;){const g=r.pick([2,3,4,5,6]),p=r.int(3,9),q=r.int(2,7);if(gcd(p,q)!==1||p<=q)continue;const a=g*p,b=g*q,w=r.pick([1,2]),cost=r.pick([20,25,30,40,50]);if(b-2*w<4||a>60)continue;
    const S=(a-2*w)*(b-2*w),posts=2*(a+b)/g;
    return{kind:'tl',title:'Diện tích – ước chung trong thực tế',parts:[
      {pts:.5,html:`Một mảnh vườn hình chữ nhật có chiều dài ${a} m, chiều rộng ${b} m. Người ta làm một lối đi rộng ${w} m chạy sát xung quanh bên trong mảnh vườn, phần còn lại trồng rau. Tính diện tích phần trồng rau và số tiền thu được, biết mỗi mét vuông rau thu được ${cost} nghìn đồng.`},
      {pts:.5,html:`Người ta rào xung quanh mảnh vườn bằng các cọc, mỗi góc vườn có một cọc và khoảng cách giữa hai cọc liên tiếp bằng nhau, là số tự nhiên (mét) lớn nhất có thể. Tính khoảng cách đó và số cọc cần dùng.`}],
      sol:[ptxt([[`Phần trồng rau là hình chữ nhật có kích thước ${a} ${MINUS} ${2*w} = ${a-2*w} (m) và ${b} ${MINUS} ${2*w} = ${b-2*w} (m), diện tích ${a-2*w}·${b-2*w} = ${S} (m²).`,.25],[`Số tiền: ${S}·${cost} = ${fmt(S*cost)} (nghìn đồng).`,.25]]),
        ptxt([[`Khoảng cách phải là ước chung của ${a} và ${b}, lớn nhất nên bằng ƯCLN(${a}, ${b}) = ${g} (m).`,.25],[`Chu vi vườn ${2*(a+b)} m nên số cọc là ${2*(a+b)} : ${g} = ${posts} (cọc).`,.25]])],
      chk:()=>gcd(a,b)===g&&isInt(posts)}}
},{role:'real'});
NCq('tl','tl6n4-25-read',6,2,6,'VDC',[25,26],r=>{
  for(;;){const p=r.pick([3,4,5]),[m,n]=r.pick([[1,2],[2,5],[3,5],[1,3],[2,3],[3,4],[3,8],[5,8]]),R=r.int(3,30)*5,fn=(p-1)*(n-m),fd=p*n,N=R*fd/fn;
    if(!isInt(N)||N<80||N>600)continue;const d1=N/p,d2=(N-d1)*m/n;if(!isInt(d2))continue;
    return{kind:'tl',title:'Phân số trong thực tế',parts:[
      {pts:.5,html:`Bạn An đọc một cuốn sách trong ba ngày. Ngày thứ nhất An đọc ${fr(1,p)} số trang của cuốn sách, ngày thứ hai đọc ${fr(m,n)} số trang còn lại, ngày thứ ba đọc nốt ${R} trang. Số trang đọc trong ngày thứ ba bằng bao nhiêu phần số trang của cả cuốn sách?`},
      {pts:.5,html:`Hỏi cuốn sách có bao nhiêu trang và ngày thứ hai An đọc bao nhiêu trang?`}],
      sol:[ptxt([[`Sau ngày thứ nhất còn 1 ${MINUS} ${fr(1,p)} = ${fr(p-1,p)} cuốn sách; ngày thứ hai đọc ${fr(m,n)}·${fr(p-1,p)} = ${ncQ(m*(p-1),n*p)} cuốn sách.`,.25],[`Ngày thứ ba đọc ${fr(p-1,p)} ${MINUS} ${ncQ(m*(p-1),n*p)} = ${ncQ(fn,fd)} cuốn sách.`,.25]]),
        ptxt([[`Số trang của cuốn sách: ${R} : ${ncQ(fn,fd)} = ${N} (trang).`,.25],[`Ngày thứ hai đọc ${ncQ(m*(p-1),n*p)}·${N} = ${d2} (trang).`,.25]])],
      chk:()=>d1+d2+R===N}}
},{role:'real'});
NCq('tl','tl6n4-31-bank',6,2,7,'VDC',[30,31],r=>{
  for(;;){const M=r.pick([50,80,100,120,150,200]),a=r.pick([5,6,7,8]),b=r.pick([6,7,8,9]);if(b<=a)continue;
    const y1=M*(100+a)/100,y2=y1*(100+a)/100,B=M+2*M*b/200/1;/* phương án B: lãi đơn b%/năm nhưng chỉ tính trên nửa năm? */
    const Bs=M*(100+b)/100+M*b/100*0;/* không dùng */const Bk=M+M*(b-1)/100*2;/* B: lãi b% năm đầu, (b − 2)% năm sau, rút lãi mỗi năm */
    const B2=M+M*b/100+M*(b-2)/100;if(!isInt(y2*100)||!isInt(B2*100)||Math.abs(y2-B2)<.01)continue;
    const better=y2>B2?'A':'B',diff=Math.round(Math.abs(y2-B2)*100)/100;
    return{kind:'tl',title:'Tỉ số phần trăm trong thực tế',parts:[
      {pts:.5,html:`Bác Hòa gửi ${M} triệu đồng vào ngân hàng theo phương án A: lãi suất ${a}%/năm, hết mỗi năm tiền lãi được nhập vào tiền gốc để tính lãi năm sau. Tính số tiền bác nhận được (cả gốc và lãi) sau 1 năm và sau 2 năm.`},
      {pts:.5,html:`Phương án B: năm thứ nhất lãi suất ${b}%/năm, năm thứ hai lãi suất ${b-2}%/năm, tiền lãi mỗi năm được rút ra (không nhập vào gốc). Sau 2 năm, theo phương án nào bác Hòa có tổng số tiền nhiều hơn và nhiều hơn bao nhiêu?`}],
      sol:[ptxt([[`Sau 1 năm: ${M} + ${M}·${a}% = ${fmt(y1)} (triệu đồng).`,.25],[`Sau 2 năm: ${fmt(y1)} + ${fmt(y1)}·${a}% = ${fmt(y2)} (triệu đồng).`,.25]]),
        ptxt([[`Phương án B: tiền lãi hai năm là ${M}·${b}% + ${M}·${b-2}% = ${fmt(M*b/100)} + ${fmt(M*(b-2)/100)} = ${fmt(B2-M)}; tổng ${fmt(B2)} triệu đồng.`,.25],[`Phương án ${better} nhiều hơn ${fmt(y2>B2?y2:B2)} ${MINUS} ${fmt(y2>B2?B2:y2)} = ${fmt(diff)} (triệu đồng).`,.25]])],
      chk:()=>near(y2,M*(1+a/100)**2)&&near(B2,M*(1+(2*b-2)/100))}}
},{role:'real'});
NCq('tln','t6n4-12-lcm',6,1,2,'VDC',[11,12],r=>{
  for(;;){const [a,b,c]=r.pick([[4,5,6],[3,4,5],[4,6,9],[5,6,8],[6,8,10],[3,5,7],[4,7,10]]),M=ncL(a,b,c),inv=r.chance(.5);
    let x=0;if(inv){for(let v=100;v<1000;v++)if((v+1)%M===0){x=v;break}}else{const rr=r.int(1,Math.min(a,b,c)-1);for(let v=100;v<1000;v++)if(v%M===rr){x=v;break};if(!x)continue;
      return{kind:'tln',stem:`Tìm số tự nhiên nhỏ nhất có ba chữ số, biết khi chia số đó cho ${a}, ${b}, ${c} đều được số dư là ${rr}.`,ans:(x),
        sol:`${I('x')} ${MINUS} ${rr} là bội chung của ${a}, ${b}, ${c}, tức là bội của BCNN = ${M}. Số nhỏ nhất có ba chữ số thoả mãn: ${I('x')} = ${x}.`,chk:()=>x%a===rr&&x%b===rr&&x%c===rr&&x>=100&&x-M<100}}
    if(!x)continue;
    return{kind:'tln',stem:`Tìm số tự nhiên nhỏ nhất có ba chữ số, biết số đó chia cho ${a} dư ${a-1}, chia cho ${b} dư ${b-1}, chia cho ${c} dư ${c-1}.`,ans:(x),
      sol:`${I('x')} + 1 chia hết cho ${a}, ${b}, ${c} nên ${I('x')} + 1 là bội của BCNN(${a}, ${b}, ${c}) = ${M}. Số nhỏ nhất có ba chữ số thoả mãn: ${I('x')} + 1 = ${x+1}, ${I('x')} = ${x}.`,chk:()=>x%a===a-1&&x%b===b-1&&x%c===c-1&&x>=100&&x-M<100}}
});
NCq('tln','t6n4-16-alt',6,1,3,'VDC',[15,16],r=>{
  const n=r.int(15,60),odd=r.chance(.5),last=odd?4*n-1:4*n;
  const S=odd?-2*n:-2*n;
  return{kind:'tln',stem:odd?`Tính tổng ${I('S')} = 1 ${MINUS} 3 + 5 ${MINUS} 7 + 9 ${MINUS} 11 + … + ${4*n-3} ${MINUS} ${last}.`:`Tính tổng ${I('S')} = 2 ${MINUS} 4 + 6 ${MINUS} 8 + … + ${4*n-2} ${MINUS} ${last}.`,ans:(S),
    sol:`Nhóm từng cặp hai số hạng liên tiếp, mỗi cặp bằng ${MINUS}2; có ${n} cặp nên ${I('S')} = ${n}·(${MINUS}2) = ${sg(S)}.`,
    chk:()=>{let s=0,k=0;for(let v=odd?1:2;v<=last;v+=2,k++)s+=k%2?-v:v;return s===S}};
});
NCq('tln','t6n4-25-tele',6,2,6,'VDC',[25],r=>{
  const k=r.pick([1,2,3]),n=r.int(8,40),last=1+k*n,num=k===1?`1`:`${k}`;
  /* k/(1·(1+k)) + k/((1+k)(1+2k)) + … = 1 − 1/(1+kn) */
  const V=Q(k*n,1+k*n);
  return{kind:'tln',stem:`Tìm số tự nhiên ${I('n')}, biết ${fr(num,`1·${1+k}`)} + ${fr(num,`${1+k}·${1+2*k}`)} + ${fr(num,`${1+2*k}·${1+3*k}`)} + … + ${fr(num,`${I('x')}·(${I('x')} + ${k})`)} = ${fr(V[0],V[1])}, trong đó tổng có ${I('n')} số hạng.`,ans:(n),
    sol:`Mỗi số hạng ${fr(num,`${I('a')}(${I('a')} + ${k})`)} = ${fr(1,I('a'))} ${MINUS} ${fr(1,`${I('a')} + ${k}`)}. Tổng ${I('n')} số hạng bằng 1 ${MINUS} ${fr(1,`${k===1?'':k}${I('n')} + 1`)} = ${fr(`${k===1?'':k}${I('n')}`,`${k===1?'':k}${I('n')} + 1`)} = ${fr(V[0],V[1])} ⟹ ${I('n')} = ${n}.`,
    chk:()=>{let s=0;for(let i=0;i<n;i++)s+=k/((1+k*i)*(1+k*(i+1)));return near(s,V[0]/V[1])&&last===1+k*n}};
});
NCq('tln','t6n4-31-pct',6,2,7,'VDC',[31],r=>{
  const [a,b,c,up]=r.pick([[20,20,4,0],[10,10,1,0],[50,40,10,0],[25,40,25,0],[25,20,0,0],[30,30,9,0],[40,25,5,1],[20,25,0,0],[60,25,20,1],[50,20,20,1]]),inc=r.chance(.5);
  const v=(100+(inc?a:-b))*(100+(inc?-b:a))/100;/* phần trăm còn lại */
  const ch=Math.abs(v-100);
  return{kind:'tln',stem:inc?`Giá một chiếc áo được tăng thêm ${a}%, sau đó lại giảm ${b}% so với giá mới. Hỏi giá cuối cùng thay đổi bao nhiêu phần trăm so với giá ban đầu? (Ghi giá trị tuyệt đối của số phần trăm thay đổi.)`:`Giá một chiếc áo được giảm ${b}%, sau đó lại tăng thêm ${a}% so với giá mới. Hỏi giá cuối cùng thay đổi bao nhiêu phần trăm so với giá ban đầu? (Ghi giá trị tuyệt đối của số phần trăm thay đổi.)`,ans:ch,
    sol:`Coi giá ban đầu là 100%. Giá cuối bằng ${inc?`${100+a}%·${100-b}%`:`${100-b}%·${100+a}%`} = ${fmt(v)}% giá ban đầu, tức là ${v<100?'giảm':v>100?'tăng':'không đổi,'} ${fmt(ch)}%.`,
    chk:()=>near(ch,Math.abs((1+a/100)*(1-b/100)*100-100))&&isInt(ch*100)};
});
NCq('tln','t6n4-33-lines',6,2,8,'VDC',[33],r=>{
  const n=r.int(8,25),k=r.int(3,Math.min(7,n-2)),N=n*(n-1)/2-k*(k-1)/2+1;
  return{kind:'tln',stem:`Cho ${n} điểm phân biệt, trong đó có đúng ${k} điểm thẳng hàng, ngoài ra không có ba điểm nào thẳng hàng. Vẽ các đường thẳng đi qua hai trong ${n} điểm đó. Có tất cả bao nhiêu đường thẳng?`,ans:(N),
    sol:`Nếu không có ba điểm nào thẳng hàng thì có ${fr(`${n}·${n-1}`,2)} = ${n*(n-1)/2} đường thẳng. ${k} điểm thẳng hàng chỉ tạo 1 đường thẳng thay cho ${fr(`${k}·${k-1}`,2)} = ${k*(k-1)/2} đường thẳng. Số đường thẳng: ${n*(n-1)/2} ${MINUS} ${k*(k-1)/2} + 1 = ${N}.`,
    chk:()=>N>0&&N===n*(n-1)/2-k*(k-1)/2+1};
});

/* ---------- Lớp 7 ---------- */
NCq('tl','tl7n4-10-par',7,1,3,'VDC',[9,10,11],r=>{
  const al=r.pick([40,50,60,70,80,100,110,120,130,140]),h=al/2;
  return{kind:'tl',title:'Hai đường thẳng song song',parts:[
    {pts:.5,html:`Cho ${ANG('xOy')} = ${al}${DEG}, tia ${I('Oz')} là tia phân giác của ${ANG('xOy')}. Trên tia ${I('Ox')} lấy điểm ${I('A')} (khác ${I('O')}); qua ${I('A')} kẻ đường thẳng song song với ${I('Oy')}, cắt tia ${I('Oz')} tại ${I('B')}. Tính ${ANG('OAB')} và ${ANG('ABO')}.`},
    {pts:.5,html:`Gọi ${I('At')} là tia phân giác của góc ${I('xAB')} (góc kề bù với ${ANG('OAB')}). Chứng minh ${I('At')} // ${I('Oz')}.`}],
    sol:[ptxt([[`${I('AB')} // ${I('Oy')} nên ${ANG('OAB')} + ${ANG('AOy')} = 180${DEG} (hai góc trong cùng phía), suy ra ${ANG('OAB')} = 180${DEG} ${MINUS} ${al}${DEG} = ${180-al}${DEG}.`,.25],[`${ANG('ABO')} = ${ANG('BOy')} (so le trong) = ${fr(`${ANG('xOy')}`,2)} = ${h}${DEG}.`,.25]]),
      ptxt([[`${ANG('xAB')} = 180${DEG} ${MINUS} ${ANG('OAB')} = ${al}${DEG}, nên ${ANG('xAt')} = ${fr(al+DEG,2)} = ${h}${DEG}.`,.25],[`${ANG('xAt')} = ${ANG('xOz')} = ${h}${DEG}, hai góc này ở vị trí đồng vị nên ${I('At')} // ${I('Oz')}.`,.25]])],
    chk:()=>al>0&&al<180&&isInt(h)};
},{role:'geo'});
NCq('tl','tl7n4-28-poly',7,2,7,'VDC',[25,27,28],r=>{
  for(;;){const p=r.int(-6,6),q=r.int(-6,6);if(p===q||p===0||q===0)continue;const a=-(p+q),b=p*q,s=r.int(-4,4);if(s===p||s===q)continue;
    const Ps=s*s+a*s+b;if(Ps===0||Math.abs(Ps)>40)continue;const D=ncDivs(Ps),xs=[];for(const d of D){xs.push(s+d,s-d)}xs.sort((u,v)=>u-v);
    const P=`${I('x')}${sup(2)} + ${I('a')}${I('x')} + ${I('b')}`;
    const Pr=`${I('x')}${sup(2)}${a===0?'':` ${a<0?MINUS:'+'} ${Math.abs(a)===1?'':Math.abs(a)}${I('x')}`}${b===0?'':` ${b<0?MINUS:'+'} ${Math.abs(b)}`}`,xm=`${I('x')} ${s<0?'+':MINUS} ${Math.abs(s)}`.replace(` ${MINUS} 0`,'');
    return{kind:'tl',title:'Đa thức một biến',parts:[
      {pts:.5,html:`Cho đa thức ${I('P')}(${I('x')}) = ${P}. Tìm ${I('a')}, ${I('b')} biết ${I('P')}(${I('x')}) có hai nghiệm là ${sg(p)} và ${sg(q)}.`},
      {pts:.5,html:`Với ${I('a')}, ${I('b')} vừa tìm được, tìm tất cả các số nguyên ${I('x')} để giá trị của ${I('P')}(${I('x')}) chia hết cho giá trị của ${xm}.`}],
      sol:[ptxt([[`${I('P')}(${sg(p)}) = 0 và ${I('P')}(${sg(q)}) = 0: ${p<0?`(${sg(p)})`:p}${sup(2)} + ${p<0?`(${sg(p)})`:p}${I('a')} + ${I('b')} = 0 và ${q<0?`(${sg(q)})`:q}${sup(2)} + ${q<0?`(${sg(q)})`:q}${I('a')} + ${I('b')} = 0.`,.25],[`Trừ vế theo vế được ${I('a')} = ${sg(a)}, suy ra ${I('b')} = ${sg(b)}; ${I('P')}(${I('x')}) = ${Pr}.`,.25]]),
        ptxt([[`Chia ${I('P')}(${I('x')}) cho ${xm} được thương ${I('x')}${s+a===0?'':` ${s+a<0?MINUS:'+'} ${Math.abs(s+a)}`} và dư ${sg(Ps)}, nên ${I('P')}(${I('x')}) chia hết cho ${xm} ⟺ ${xm} là ước của ${sg(Ps)}.`,.25],[`${xm} ∈ {±${D.join('; ±')}} ⟹ ${I('x')} ∈ {${xs.map(sg).join('; ')}}.`,.25]])],
      chk:()=>p*p+a*p+b===0&&q*q+a*q+b===0&&xs.every(x=>x!==s&&(x*x+a*x+b)%(x-s)===0)&&xs.length===2*D.length}}
},{role:'alg'});
NCq('tl','tl7n4-23-work',7,2,6,'VDC',[22,23],r=>{
  for(;;){const n=r.int(8,30),d=r.int(8,30),m=r.int(2,d-3),k=r.int(2,10),up=r.chance(.5),n2=up?n+k:n-k;if(n2<3)continue;
    const rest=(d-m)*n/n2;if(!isInt(rest))continue;const tot=m+rest,dd=Math.abs(d-tot);if(dd===0)continue;const d2=n*d/(up?n+k:n-k);if(!isInt(d2))continue;
    return{kind:'tl',title:'Đại lượng tỉ lệ nghịch',parts:[
      {pts:.5,html:`Một đội gồm ${n} công nhân dự định hoàn thành một công việc trong ${d} ngày (năng suất mỗi người như nhau). Nếu ngay từ đầu đội có ${n2} công nhân thì hoàn thành công việc trong bao nhiêu ngày?`},
      {pts:.5,html:`Thực tế, đội làm với ${n} công nhân được ${m} ngày thì ${up?`được bổ sung thêm ${k} công nhân`:`có ${k} công nhân chuyển đi làm việc khác`}. Hỏi đội hoàn thành công việc ${up?'sớm':'muộn'} hơn dự định bao nhiêu ngày?`}],
      sol:[ptxt([[`Số công nhân và số ngày hoàn thành là hai đại lượng tỉ lệ nghịch: ${n}·${d} = ${n2}·${I('x')}.`,.25],[`${I('x')} = ${n*d} : ${n2} = ${d2} (ngày).`,.25]]),
        ptxt([[`Phần việc còn lại ${n} người phải làm trong ${d} ${MINUS} ${m} = ${d-m} ngày; với ${n2} người cần ${n}·${d-m} : ${n2} = ${rest} (ngày).`,.25],[`Tổng thời gian ${m} + ${rest} = ${tot} ngày, ${up?'sớm':'muộn'} hơn dự định ${dd} ngày.`,.25]])],
      chk:()=>near(m*n+rest*n2,n*d)&&(up?tot<d:tot>d)}}
},{role:'real'});
NCq('tl','tl7n4-4-shop',7,1,1,'VDC',[3,4],r=>{
  for(;;){const P=r.pick([150,200,240,250,300,320,400,450,500]),a=r.pick([10,15,20,25]),b=r.pick([5,10,15,20]),c=r.pick([20,30,40,50]),n=r.int(3,6);
    const A1=P*(100-a)/100,B1=P*(100-b)/100,B2=B1*(100-c)/100;if(!isInt(A1*100)||!isInt(B2*100))continue;
    const TA=n*A1,TB=B1+(n-1)*B2;if(near(TA,TB))continue;
    let n0=1;while(n0<20&&!(B1+(n0-1)*B2<n0*A1))n0++;if(n0<3||n0>=20)continue;
    return{kind:'tl',title:'Số hữu tỉ trong thực tế',parts:[
      {pts:.5,html:`Một loại áo có giá niêm yết ${P} nghìn đồng. Cửa hàng A giảm ${a}% cho mọi chiếc áo. Cửa hàng B giảm ${b}% cho chiếc áo thứ nhất, từ chiếc thứ hai trở đi mỗi chiếc được giảm thêm ${c}% trên giá đã giảm. Mua ${n} chiếc áo thì nên mua ở cửa hàng nào và rẻ hơn bao nhiêu?`},
      {pts:.5,html:`Phải mua ít nhất bao nhiêu chiếc áo thì mua ở cửa hàng B rẻ hơn mua ở cửa hàng A?`}],
      sol:[ptxt([[`Cửa hàng A: mỗi chiếc ${fmt(A1)} nghìn đồng, ${n} chiếc: ${fmt(TA)} nghìn đồng. Cửa hàng B: chiếc thứ nhất ${fmt(B1)}, mỗi chiếc sau ${fmt(B1)}·${100-c}% = ${fmt(B2)} nghìn đồng.`,.25],[`${n} chiếc ở B: ${fmt(B1)} + ${n-1}·${fmt(B2)} = ${fmt(TB)} nghìn đồng. Nên mua ở cửa hàng ${TA<TB?'A':'B'}, rẻ hơn ${fmt(Math.round(Math.abs(TA-TB)*100)/100)} nghìn đồng.`,.25]]),
        ptxt([[`Mua ${I('x')} chiếc (${I('x')} ≥ 2): B rẻ hơn A khi ${fmt(B1)} + (${I('x')} ${MINUS} 1)·${fmt(B2)} &lt; ${fmt(A1)}${I('x')} ⟺ ${fmt(Math.round((A1-B2)*100)/100)}${I('x')} > ${fmt(Math.round((B1-B2)*100)/100)}.`,.25],[`⟺ ${I('x')} > ${fmt(Math.round((B1-B2)/(A1-B2)*100)/100)}${isInt((B1-B2)/(A1-B2))?'':' (làm tròn)'}; vậy phải mua ít nhất ${n0} chiếc.`,.25]])],
      chk:()=>A1>B2&&B1+(n0-1)*B2<n0*A1-1e-9&&!(B1+(n0-2)*B2<(n0-1)*A1-1e-9)}}
},{role:'real'});
NCq('tln','t7n4-21-ratio',7,2,6,'VDC',[21],r=>{
  for(;;){const [a,b,c]=[r.int(2,7),r.int(2,9),r.int(2,9)],k=r.int(-6,6),u=r.int(1,3),v=r.int(1,3),w=r.int(1,3);if(k===0||new Set([a,b,c]).size<3)continue;
    const den=u*a+v*b-w*c;if(den===0)continue;const N=k*den,x=k*a,y=k*b,z=k*c;
    return{kind:'tln',stem:`Cho ${fr(I('x'),a)} = ${fr(I('y'),b)} = ${fr(I('z'),c)} và ${u===1?'':u}${I('x')} + ${v===1?'':v}${I('y')} ${MINUS} ${w===1?'':w}${I('z')} = ${sg(N)}. Tính ${I('x')} + ${I('y')} + ${I('z')}.`,ans:(x+y+z),
      sol:`Áp dụng tính chất dãy tỉ số bằng nhau: ${fr(I('x'),a)} = ${fr(I('y'),b)} = ${fr(I('z'),c)} = ${fr(`${u===1?'':u}${I('x')} + ${v===1?'':v}${I('y')} ${MINUS} ${w===1?'':w}${I('z')}`,`${u*a} + ${v*b} ${MINUS} ${w*c}`)} = ${fr(sg(N),den)} = ${sg(k)}. Suy ra ${I('x')} = ${sg(x)}, ${I('y')} = ${sg(y)}, ${I('z')} = ${sg(z)}; ${I('x')} + ${I('y')} + ${I('z')} = ${sg(x+y+z)}.`,
      chk:()=>u*x+v*y-w*z===N&&x*b===y*a&&y*c===z*b}}
});
NCq('tln','t7n4-26-poly',7,2,7,'VDC',[25,26],r=>{
  for(;;){const a=r.int(-4,4),b=r.int(-6,6),c=r.int(-9,9);if(a===0)continue;const P=x=>a*x*x+b*x+c,t=r.pick([2,3,-2,-3]);
    return{kind:'tln',stem:`Cho đa thức ${I('P')}(${I('x')}) = ${I('a')}${I('x')}${sup(2)} + ${I('b')}${I('x')} + ${I('c')}, biết ${I('P')}(0) = ${sg(P(0))}, ${I('P')}(1) = ${sg(P(1))} và ${I('P')}(${MINUS}1) = ${sg(P(-1))}. Tính ${I('P')}(${sg(t)}).`,ans:(P(t)),
      sol:`${I('c')} = ${I('P')}(0) = ${sg(c)}; ${I('a')} + ${I('b')} + ${I('c')} = ${sg(P(1))}, ${I('a')} ${MINUS} ${I('b')} + ${I('c')} = ${sg(P(-1))} ⟹ ${I('a')} = ${sg(a)}, ${I('b')} = ${sg(b)}. ${I('P')}(${sg(t)}) = ${sg(P(t))}.`,
      chk:()=>(P(1)+P(-1)-2*P(0))/2===a&&(P(1)-P(-1))/2===b}}
});
NCq('tln','t7n4-1-int',7,1,1,'VDC',[2],r=>{
  for(;;){const a=r.int(2,5),c=r.int(-3,3),k=r.pick([6,8,10,12,15,18,20]),b=a*c+k*(r.chance(.5)?1:-1);if(b===0)continue;
    const D=ncDivs(Math.abs(b-a*c)),N=2*D.length,dn=c===0?I('n'):`${I('n')} ${c<0?MINUS:'+'} ${Math.abs(c)}`;
    return{kind:'tln',stem:`Có bao nhiêu số nguyên ${I('n')} để ${fr(`${a}${I('n')} ${b<0?MINUS:'+'} ${Math.abs(b)}`,`${I('n')} ${c<0?MINUS:'+'} ${Math.abs(c)}`).replace(` ${MINUS} 0<`,'<').replace(` + 0<`,'<')} là số nguyên?`,ans:(N),
      sol:`${fr(`${a}${I('n')} ${b<0?MINUS:'+'} ${Math.abs(b)}`,dn)} = ${a} ${b-a*c<0?MINUS:'+'} ${fr(Math.abs(b-a*c),dn)}; cần ${dn} là ước của ${sg(b-a*c)}. ${sg(b-a*c)} có ${D.length} ước dương nên có ${N} ước nguyên, tương ứng ${N} giá trị của ${I('n')}.`,
      chk:()=>{let m=0;for(let n=-200;n<=200;n++){if(n+c===0)continue;if((a*n+b)%(n+c)===0)m++}return m===N}}}
});
NCq('tln','t7n4-33-prime',7,2,9,'VDC',[32,33],r=>{
  for(;;){const a=r.int(3,12),b=r.int(a+1,a+15),ps=[];for(let c=b-a+1;c<a+b;c++)if(isPrime(c))ps.push(c);if(ps.length<2)continue;
    return{kind:'tln',stem:`Tam giác ${I('ABC')} có ${I('AB')} = ${a} cm, ${I('AC')} = ${b} cm và độ dài cạnh ${I('BC')} (tính theo cm) là một số nguyên tố. Có bao nhiêu giá trị có thể có của độ dài cạnh ${I('BC')}?`,ans:(ps.length),
      sol:`Theo bất đẳng thức tam giác: ${b} ${MINUS} ${a} &lt; ${I('BC')} &lt; ${b} + ${a}, tức ${b-a} &lt; ${I('BC')} &lt; ${a+b}. Các số nguyên tố trong khoảng này: ${ps.join('; ')}. Có ${ps.length} giá trị.`,
      chk:()=>ps.every(c=>c>b-a&&c<a+b&&isPrime(c))}}
});
NCq('tln','t7n4-12-bis',7,1,4,'VDC',[12,13],r=>{
  const A=r.pick([40,50,60,70,80,90,100,110,120]),ext=r.chance(.5),ans=ext?90-A/2:90+A/2;
  return{kind:'tln',stem:ext?`Cho tam giác ${I('ABC')} có ${ANG('A')} = ${A}${DEG}. Các tia phân giác của các góc ngoài tại đỉnh ${I('B')} và ${I('C')} cắt nhau tại ${I('K')}. Tính số đo ${ANG('BKC')} (đơn vị: độ).`:`Cho tam giác ${I('ABC')} có ${ANG('A')} = ${A}${DEG}. Các tia phân giác của ${ANG('B')} và ${ANG('C')} cắt nhau tại ${I('I')}. Tính số đo ${ANG('BIC')} (đơn vị: độ).`,ans:(ans),
    sol:ext?`Tổng hai góc ngoài tại ${I('B')} và ${I('C')} là 360${DEG} ${MINUS} (${ANG('B')} + ${ANG('C')}) = 180${DEG} + ${A}${DEG}; nửa tổng bằng ${90+A/2}${DEG}. ${ANG('BKC')} = 180${DEG} ${MINUS} ${90+A/2}${DEG} = ${ans}${DEG}.`:`${ANG('B')} + ${ANG('C')} = 180${DEG} ${MINUS} ${A}${DEG} = ${180-A}${DEG}; ${ANG('IBC')} + ${ANG('ICB')} = ${(180-A)/2}${DEG}. ${ANG('BIC')} = 180${DEG} ${MINUS} ${(180-A)/2}${DEG} = ${ans}${DEG}.`,
    chk:()=>isInt(ans)&&ans>0&&ans<180};
});

/* ---------- Lớp 9 ---------- */
NCq('tl','tl9n4-3-work',9,1,1,'VDC',[3],r=>{
  for(;;){const [A,B]=r.pick([[6,3],[12,6],[10,15],[20,30],[12,4],[8,24],[20,5],[28,21],[9,18],[15,10]]),T=A*B/(A+B),m=r.int(1,Math.floor(T)),n=r.int(1,Math.floor(T)+2);if(!isInt(T)||m===n)continue;
    const F=Q(m*B+n*A,A*B);if(F[0]>=F[1])continue;const k=r.int(1,A-1),rest=(A-k)*B/A;if(!isInt(rest*100))continue;
    return{kind:'tl',title:'Giải bài toán bằng cách lập hệ phương trình',parts:[
      {pts:.5,html:`Hai vòi nước cùng chảy vào một bể cạn thì sau ${fmt(T)} giờ đầy bể. Nếu mở vòi thứ nhất trong ${m} giờ và vòi thứ hai trong ${n} giờ thì được ${fr(F[0],F[1])} bể. Gọi ${I('x')}, ${I('y')} (giờ) lần lượt là thời gian để mỗi vòi chảy riêng đầy bể. Lập hệ phương trình với ẩn ${I('x')}, ${I('y')}.`},
      {pts:.5,html:`Tính ${I('x')}, ${I('y')}. Nếu mở riêng vòi thứ nhất trong ${k} giờ rồi khoá lại, mở tiếp vòi thứ hai thì vòi thứ hai cần chảy bao lâu nữa để đầy bể?`}],
      sol:[ptxt([[`Mỗi giờ vòi thứ nhất chảy được ${fr(1,I('x'))} bể, vòi thứ hai ${fr(1,I('y'))} bể (${I('x')}, ${I('y')} > ${fmt(T)}).`,.25],[`Hệ: ${fr(1,I('x'))} + ${fr(1,I('y'))} = ${ncQ(1,T)}; ${fr(m,I('x'))} + ${fr(n,I('y'))} = ${fr(F[0],F[1])}.`.replace(`${fr(1,I('x'))}`,`${fr(1,I('x'))}`),.25]]),
        ptxt([[`Đặt ${I('u')} = ${fr(1,I('x'))}, ${I('v')} = ${fr(1,I('y'))}, giải được ${I('u')} = ${fr(1,A)}, ${I('v')} = ${fr(1,B)}, tức ${I('x')} = ${A}, ${I('y')} = ${B}.`,.25],[`Sau ${k} giờ vòi thứ nhất chảy được ${ncQ(k,A)} bể, còn ${ncQ(A-k,A)} bể; vòi thứ hai cần ${ncQ(A-k,A)}·${B} = ${fmt(rest)} (giờ).`,.25]])],
      chk:()=>near(1/A+1/B,1/T)&&near(m/A+n/B,F[0]/F[1])&&m!==n}}
},{role:'real'});
NCq('tl','tl9n4-21-speed',9,2,6,'VDC',[21],r=>{
  for(;;){const v=r.int(6,12)*5,w=r.pick([5,10,15]),D=r.int(6,40)*5,t=60*D*w/(v*(v+w));if(!isInt(t)||t<10||t>90)continue;
    const h0=r.int(6,8),T=D/v+D/(v+w)+.5,TT=Math.round(T*60);if(!isInt(T*60))continue;
    return{kind:'tl',title:'Giải bài toán bằng cách lập phương trình',parts:[
      {pts:.5,html:`Một ô tô đi từ ${I('A')} đến ${I('B')} cách nhau ${D} km với vận tốc không đổi. Lúc về, ô tô tăng vận tốc thêm ${w} km/h nên thời gian về ít hơn thời gian đi ${t} phút. Tính vận tốc lúc đi của ô tô.`},
      {pts:.5,html:`Ô tô xuất phát từ ${I('A')} lúc ${h0} giờ sáng, đến ${I('B')} nghỉ 30 phút rồi quay về ${I('A')}. Hỏi ô tô về đến ${I('A')} lúc mấy giờ?`}],
      sol:[ptxt([[`Gọi vận tốc lúc đi là ${I('x')} (km/h, ${I('x')} > 0): ${fr(D,I('x'))} ${MINUS} ${fr(D,`${I('x')} + ${w}`)} = ${fr(t,60).replace(fr(t,60),ncQ(t,60))}.`,.25],[`⟺ ${I('x')}${sup(2)} + ${w}${I('x')} ${MINUS} ${60*D*w/t} = 0 ⟺ ${I('x')} = ${v} (nhận) hoặc ${I('x')} = ${sg(-v-w)} (loại). Vận tốc lúc đi ${v} km/h.`,.25]]),
        ptxt([[`Thời gian đi ${fr(D,v).replace(fr(D,v),ncQ(D,v))} giờ, thời gian về ${ncQ(D,v+w)} giờ; tổng cả nghỉ: ${TT} phút.`,.25],[`Ô tô về đến ${I('A')} lúc ${h0+Math.floor(TT/60)} giờ ${TT%60<10?'0':''}${TT%60} phút.`,.25]])],
      chk:()=>near(D/v-D/(v+w),t/60)&&v*v+w*v===60*D*w/t}}
},{role:'real'});
NCq('tl','tl9n4-16-tan',9,1,5,'VDC',[16],r=>{
  const k=r.int(1,4),R=3*k,MA=4*k,OM=5*k,AB=Q(24*k,5),S=R*MA;
  return{kind:'tl',title:'Tiếp tuyến của đường tròn',parts:[
    {pts:.5,html:`Từ điểm ${I('M')} nằm ngoài đường tròn (${I('O')}; ${R} cm) với ${I('OM')} = ${OM} cm, kẻ hai tiếp tuyến ${I('MA')}, ${I('MB')} với đường tròn (${I('A')}, ${I('B')} là các tiếp điểm). Tính ${I('MA')} và chứng minh ${I('OM')} vuông góc với ${I('AB')} tại trung điểm ${I('H')} của ${I('AB')}.`},
    {pts:.5,html:`Tính độ dài ${I('AB')} và diện tích tứ giác ${I('OAMB')}. Vẽ đường kính ${I('AC')} của đường tròn (${I('O')}). Chứng minh ${I('BC')} // ${I('OM')}.`}],
    sol:[ptxt([[`${I('MA')} ⊥ ${I('OA')} nên ${I('MA')} = ${rt(`${OM}${sup(2)} ${MINUS} ${R}${sup(2)}`)} = ${MA} (cm).`,.25],[`${I('MA')} = ${I('MB')}, ${I('OA')} = ${I('OB')} nên ${I('OM')} là đường trung trực của ${I('AB')}: ${I('OM')} ⊥ ${I('AB')} tại trung điểm ${I('H')}.`,.25]]),
      ptxt([[`Trong tam giác vuông ${I('OAM')}: ${I('AH')}·${I('OM')} = ${I('OA')}·${I('AM')} ⟹ ${I('AH')} = ${ncQ(R*MA,OM)}, ${I('AB')} = ${fr(AB[0],AB[1])} cm; ${I('S')}${sub(I('OAMB'))} = 2·${fr(1,2)}·${R}·${MA} = ${S} (cm²).`,.25],[`${I('O')}, ${I('H')} là trung điểm ${I('AC')}, ${I('AB')} nên ${I('OH')} là đường trung bình của tam giác ${I('ABC')}: ${I('BC')} // ${I('OH')}, tức ${I('BC')} // ${I('OM')}.`,.25]])],
    chk:()=>R*R+MA*MA===OM*OM&&near(2*R*MA/OM,AB[0]/AB[1])};
},{role:'geo'});
NCq('tl','tl9n4-29-cyc',9,2,9,'VDC',[29],r=>{
  const [b,c,a]=r.pick([[8,5,7],[15,8,13],[5,8,7],[8,15,13]]),k=r.pick([1,2]),B=b*k,C=c*k,A=a*k;
  return{kind:'tl',title:'Tứ giác nội tiếp',parts:[
    {pts:.5,html:`Cho tam giác nhọn ${I('ABC')} có ${ANG('BAC')} = 60${DEG}, hai đường cao ${I('BE')}, ${I('CF')} cắt nhau tại ${I('H')}. Chứng minh các tứ giác ${I('AEHF')} và ${I('BCEF')} nội tiếp.`},
    {pts:.5,html:`Biết ${I('AB')} = ${C} cm, ${I('AC')} = ${B} cm, ${I('BC')} = ${A} cm. Chứng minh ${I('AE')}·${I('AC')} = ${I('AF')}·${I('AB')} và tính ${I('AE')}, ${I('AF')}, ${I('EF')}.`}],
    sol:[ptxt([[`${ANG('AEH')} + ${ANG('AFH')} = 90${DEG} + 90${DEG} = 180${DEG} nên tứ giác ${I('AEHF')} nội tiếp.`,.25],[`${ANG('BEC')} = ${ANG('BFC')} = 90${DEG} nên ${I('E')}, ${I('F')} cùng thuộc đường tròn đường kính ${I('BC')}: tứ giác ${I('BCEF')} nội tiếp.`,.25]]),
      ptxt([[`Tam giác ${I('AEB')} ∽ tam giác ${I('AFC')} (g.g) nên ${fr(I('AE'),I('AF'))} = ${fr(I('AB'),I('AC'))}, tức ${I('AE')}·${I('AC')} = ${I('AF')}·${I('AB')}. ${I('AE')} = ${I('AB')}·cos 60${DEG} = ${fmt(C/2)} cm, ${I('AF')} = ${I('AC')}·cos 60${DEG} = ${fmt(B/2)} cm.`,.25],[`Tam giác ${I('AEF')} ∽ tam giác ${I('ABC')} (c.g.c) với tỉ số ${fr(I('AE'),I('AB'))} = ${fr(1,2)}, nên ${I('EF')} = ${fr(I('BC'),2)} = ${fmt(A/2)} cm.`,.25]])],
    chk:()=>a*a===b*b+c*c-b*c&&b*b<a*a+c*c&&c*c<a*a+b*b};
},{role:'geo'});

/* ---------- Lớp 8 học kì II: câu tự luận thực tế vận dụng cao chương VII ---------- */
NCq('tl','tl8n4-28-taxi',8,2,7,'VDC',[27,28],r=>{
  for(;;){const a=r.pick([10,12,15,20]),b=r.pick([13,14,15,16,17,18]),c=r.pick([10,11,12,13]),x1=r.int(5,25),x2=r.int(35,60);if(c>=b)continue;
    const y=x=>x<=30?a+b*(x-1):a+b*29+c*(x-30),T=y(x2),y30=y(30);
    return{kind:'tl',title:'Hàm số bậc nhất trong thực tế',parts:[
      {pts:.5,html:`Giá cước một hãng taxi như sau: kilômét đầu tiên ${a} nghìn đồng; từ kilômét thứ hai đến kilômét thứ 30, mỗi kilômét ${b} nghìn đồng; từ kilômét thứ 31 trở đi, mỗi kilômét ${c} nghìn đồng. Gọi ${I('y')} (nghìn đồng) là số tiền phải trả khi đi ${I('x')} km (1 &lt; ${I('x')} ≤ 30). Viết công thức của ${I('y')} theo ${I('x')} và tính số tiền khi đi ${x1} km.`},
      {pts:.5,html:`Một hành khách trả ${T} nghìn đồng. Hỏi hành khách đó đã đi bao nhiêu kilômét?`}],
      sol:[ptxt([[`Với 1 &lt; ${I('x')} ≤ 30: ${I('y')} = ${a} + ${b}(${I('x')} ${MINUS} 1) = ${b}${I('x')} ${a-b<0?MINUS:'+'} ${Math.abs(a-b)}.`,.25],[`Đi ${x1} km: ${I('y')} = ${b}·${x1} ${a-b<0?MINUS:'+'} ${Math.abs(a-b)} = ${y(x1)} (nghìn đồng).`,.25]]),
        ptxt([[`Đi 30 km hết ${y30} nghìn đồng &lt; ${T} nên quãng đường ${I('x')} > 30, khi đó ${I('y')} = ${y30} + ${c}(${I('x')} ${MINUS} 30).`,.25],[`${y30} + ${c}(${I('x')} ${MINUS} 30) = ${T} ⟺ ${I('x')} ${MINUS} 30 = ${x2-30} ⟺ ${I('x')} = ${x2} (km).`,.25]])],
      chk:()=>y(x2)===T&&T>y30&&(T-y30)%c===0}}
},{role:'real'});
NCq('tl','tl8n4-26-boat',8,2,7,'VDC',[25,26],r=>{
  for(;;){const w=r.pick([2,3,4]),v=r.int(4,9)*w,t1=r.pick([2,3,4,5]),D=(v+w)*t1,t2=D/(v-w);if(!isInt(t2*10)||t2>10)continue;
    const tm=(D-w*t1)/v,pos=w*(t1+tm);if(!isInt(tm*60)||!isInt(pos*10))continue;
    return{kind:'tl',title:'Giải bài toán bằng cách lập phương trình',parts:[
      {pts:.5,html:`Một ca nô xuôi dòng từ bến ${I('A')} đến bến ${I('B')} hết ${t1} giờ và ngược dòng từ ${I('B')} về ${I('A')} hết ${fmt(t2)} giờ. Biết vận tốc dòng nước là ${w} km/h. Tính vận tốc riêng của ca nô và khoảng cách ${I('AB')}.`},
      {pts:.5,html:`Cùng lúc ca nô rời bến ${I('A')}, một khúc gỗ trôi tự do theo dòng nước từ ${I('A')}. Ca nô đến ${I('B')} thì quay lại ngay. Hỏi sau bao lâu kể từ lúc quay lại thì ca nô gặp khúc gỗ, và chỗ gặp cách ${I('A')} bao nhiêu kilômét?`}],
      sol:[ptxt([[`Gọi vận tốc riêng của ca nô là ${I('x')} (km/h, ${I('x')} > ${w}): ${t1}(${I('x')} + ${w}) = ${fmt(t2)}(${I('x')} ${MINUS} ${w}).`,.25],[`⟺ ${fmt(Math.round((t2-t1)*10)/10)}${I('x')} = ${fmt(Math.round((t1+t2)*w*10)/10)} ⟺ ${I('x')} = ${v} (km/h); ${I('AB')} = ${t1}·${v+w} = ${D} (km).`,.25]]),
        ptxt([[`Sau ${t1} giờ khúc gỗ trôi được ${w}·${t1} = ${w*t1} km, cách ${I('B')} ${D-w*t1} km. Sau đó ca nô ngược dòng (${v-w} km/h) và khúc gỗ xuôi dòng (${w} km/h) đi ngược chiều nhau.`,.25],[`Thời gian gặp: ${D-w*t1} : (${v-w} + ${w}) = ${fmt(tm)} giờ${isInt(tm)?'':` (${tm*60} phút)`}; chỗ gặp cách ${I('A')}: ${w}·(${t1} + ${fmt(tm)}) = ${fmt(pos)} (km).`,.25]])],
      chk:()=>near(t1*(v+w),t2*(v-w))&&near(w*(t1+tm)+(v-w)*tm,D)}}
},{role:'real'});
