/* ================================================================
   LỚP 10 – phiếu bài tập theo bài: bổ sung dạng theo SGK Toán 10 Kết nối tri thức
   (Ví dụ, Luyện tập, Vận dụng, Bài tập của từng bài). Chỉ lấy dạng toán; số liệu sinh ngẫu nhiên.
   File này: học kì I (Bài 1 – 12).
   ================================================================ */
const ch10i=l=>l<=2?1:l<=4?2:l<=6?3:l<=11?4:l<=14?5:l<=18?6:l<=22?7:l<=25?8:9;
/* sinh lại khi bộ số không cho đủ phương án */
const rt10i=gen=>r=>{for(let k=0;;k++){try{const q=gen(r);if(q)return q}catch(e){if(k>40)throw e}}};
const N10i=(id,lv,les,gen)=>reg('nlc',id,ch10i(les[0]),lv,rt10i(gen),{g:10,hk:hk10(les),les});
const DS10i=(id,lv,les,gen)=>reg('ds',id,ch10i(les[0]),lv,rt10i(gen),{g:10,hk:hk10(les),les});
const TLN10i=(id,lv,les,gen)=>reg('tln',id,ch10i(les[0]),lv,rt10i(gen),{g:10,hk:hk10(les),les});
const TL10i=(id,lv,role,les,gen)=>reg('tl',id,ch10i(les[0]),lv,rt10i(gen),{role,g:10,hk:hk10(les),les});
const VV10i=s=>vc(I(s));
const dec10=v=>sg(Math.round(v*1e6)/1e6).replace('.',',');

/* ======================= Bài 1: Mệnh đề ======================= */
/* các cặp P ⇒ Q: [P, Q, P⇒Q đúng?, Q⇒P đúng?] */
const IMPL10=[
  [`tam giác ${I('ABC')} vuông tại ${I('A')}`,`${I('AB')}${sup(2)} + ${I('AC')}${sup(2)} = ${I('BC')}${sup(2)}`,true,true],
  [`tam giác ${I('ABC')} có ba góc bằng nhau`,`tam giác ${I('ABC')} đều`,true,true],
  [`tứ giác ${I('ABCD')} là hình chữ nhật`,`tứ giác ${I('ABCD')} có hai đường chéo bằng nhau`,true,false],
  [`tứ giác ${I('ABCD')} là hình thoi`,`tứ giác ${I('ABCD')} có hai đường chéo vuông góc`,true,false],
  [`số tự nhiên ${I('n')} có chữ số tận cùng là 5`,`${I('n')} chia hết cho 5`,true,false],
  [`số tự nhiên ${I('n')} chia hết cho 9`,`${I('n')} chia hết cho 3`,true,false],
  [`số tự nhiên ${I('n')} có tổng các chữ số chia hết cho 3`,`${I('n')} chia hết cho 3`,true,true],
  [`hai tam giác bằng nhau`,`hai tam giác đó có diện tích bằng nhau`,true,false],
  [`tứ giác ${I('ABCD')} là hình bình hành`,`tứ giác ${I('ABCD')} có hai đường chéo cắt nhau tại trung điểm của mỗi đường`,true,true],
  [`${I('a')} = ${I('b')}`,`${I('a')}${sup(2)} = ${I('b')}${sup(2)}`,true,false],
  [`tam giác ${I('ABC')} cân tại ${I('A')}`,`tam giác ${I('ABC')} có ${ANG('B')} = ${ANG('C')}`,true,true]];
const cap10=s=>s.replace(/^([a-zà-ỹ])/,c=>c.toUpperCase());
N10i('k10i-1-equiv','TH',[1],r=>{
  const L=r.shuffle(IMPL10),want=r.chance(.5),pickT=L.filter(x=>(x[2]&&x[3])===want),pickF=L.filter(x=>(x[2]&&x[3])!==want);
  const c=pickT[0],w=pickF.slice(0,3),H=x=>`"${cap10(x[0])} khi và chỉ khi ${x[1]}".`;
  return mkTxt(r,{stem:`Mệnh đề nào sau đây ${want?'đúng':'<b>sai</b>'}?`,correct:H(c),wrongs:w.map(H),
    sol:`Mệnh đề P ⇔ Q đúng khi cả hai mệnh đề P ⇒ Q và Q ⇒ P cùng đúng. Với mệnh đề "${cap10(c[0])} khi và chỉ khi ${c[1]}": ${c[2]&&c[3]?'cả hai chiều đều đúng':'chiều đảo "Nếu '+c[1]+' thì '+c[0]+'" sai'}.`,chk:()=>(c[2]&&c[3])===want&&w.every(x=>(x[2]&&x[3])!==want)});
});
N10i('k10i-1-convtrue','TH',[1],r=>{
  const L=r.shuffle(IMPL10),want=r.chance(.5),c=L.find(x=>x[3]===want),w=L.filter(x=>x[3]!==want).slice(0,3),H=x=>`"Nếu ${x[1]} thì ${x[0]}".`;
  return mkTxt(r,{stem:`Mệnh đề nào sau đây ${want?'đúng':'<b>sai</b>'}?`,correct:H(c),wrongs:w.map(H),sol:`Kiểm tra từng mệnh đề: "Nếu ${c[1]} thì ${c[0]}" là mệnh đề ${want?'đúng':'sai'}${want?'':' (chỉ chiều ngược lại là đúng)'}; các mệnh đề còn lại ${want?'sai':'đúng'}.`,chk:()=>c[3]===want&&w.every(x=>x[3]!==want)});
});
N10i('k10i-1-var','NB',[1],r=>{
  const t=r.int(0,2);
  if(t===0){const k=r.int(3,9),want=r.chance(.5),vals=r.shuffle([...Array(13).keys()].map(i=>i-3)),ok=x=>(x*x<k)===want;
    const c=vals.find(ok),w=vals.filter(x=>!ok(x)).slice(0,3);if(c===undefined||w.length<3)return null;
    return mkTxt(r,{stem:`Cho mệnh đề chứa biến ${I('P')}(${I('x')}): "${I('x')}${sup(2)} &lt; ${k}". Với giá trị nào của ${I('x')} dưới đây thì ${I('P')}(${I('x')}) là mệnh đề ${want?'đúng':'sai'}?`,correct:`${I('x')} = ${sg(c)}`,wrongs:w.map(x=>`${I('x')} = ${sg(x)}`),sol:`Với x = ${sg(c)}: x² = ${c*c} ${c*c<k?'&lt;':'≥'} ${k}, nên P(${sg(c)}) ${want?'đúng':'sai'}.`,chk:()=>ok(c)&&w.length===3})}
  if(t===1){const m=r.pick([3,4,5,6]),want=r.chance(.5),vals=r.shuffle([...Array(20).keys()].map(i=>i+2)),ok=n=>((n*n+n)%m===0)===want;
    const c=vals.find(ok),w=vals.filter(x=>!ok(x)).slice(0,3);if(c===undefined||w.length<3)return null;
    return mkTxt(r,{stem:`Cho mệnh đề chứa biến ${I('P')}(${I('n')}): "${I('n')}${sup(2)} + ${I('n')} chia hết cho ${m}" với ${I('n')} là số tự nhiên. Mệnh đề nào sau đây ${want?'đúng':'sai'}?`,correct:`${I('P')}(${c})`,wrongs:w.map(x=>`${I('P')}(${x})`),sol:`${c}² + ${c} = ${c*c+c} ${(c*c+c)%m===0?'chia hết':'không chia hết'} cho ${m}.`,chk:()=>ok(c)&&w.length===3})}
  const a=r.int(3,6),want=r.chance(.5),vals=r.shuffle([...Array(15).keys()].map(i=>i-5)),ok=x=>(2*x+1>a*x-3)===want;
  const c=vals.find(ok),w=vals.filter(x=>!ok(x)).slice(0,3);if(c===undefined||w.length<3)return null;
  return mkTxt(r,{stem:`Cho mệnh đề chứa biến ${I('P')}(${I('x')}): "2${I('x')} + 1 &gt; ${a}${I('x')} ${MINUS} 3". Mệnh đề nào sau đây ${want?'đúng':'sai'}?`,correct:`${I('P')}(${sg(c)})`,wrongs:w.map(x=>`${I('P')}(${sg(x)})`),sol:`Thay x = ${sg(c)}: 2·(${sg(c)}) + 1 = ${sg(2*c+1)} và ${a}·(${sg(c)}) − 3 = ${sg(a*c-3)}; bất đẳng thức ${2*c+1>a*c-3?'đúng':'sai'}.`,chk:()=>ok(c)&&w.length===3});
});
TLN10i('t10i-1-howmany','TH',[1],r=>{
  for(;;){const L=r.shuffle(propPool(r)).slice(0,5),n=L.filter(x=>x[1]).length;if(n===0||n===5)continue;
    return{kind:'tln',stem:`Trong các mệnh đề sau, có bao nhiêu mệnh đề đúng?<br>${L.map((x,i)=>`${'abcde'[i]}) "${x[0]}";`).join('<br>').replace(/;$/,'.')}`,ans:n,unit:'',
      sol:`Các mệnh đề đúng: ${L.map((x,i)=>x[1]?'abcde'[i]:'').filter(Boolean).join(', ')}. Có ${n} mệnh đề đúng.`,chk:()=>true}}
});
DS10i('ds10i-1-impl','TH',[1],r=>{
  for(;;){const [P,Q,f,b]=r.pick(IMPL10),O=r.pick(IMPL10.filter(x=>!x[3]));if(O[0]===P)continue;
    return mkDS(r,{stem:`Cho hai mệnh đề ${I('P')}: "${cap10(P)}" và ${I('Q')}: "${cap10(Q)}". Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Mệnh đề ${I('P')} ⇒ ${I('Q')} là "Nếu ${P} thì ${Q}".`,f:`Mệnh đề ${I('P')} ⇒ ${I('Q')} là "Nếu ${Q} thì ${P}".`,why:`P ⇒ Q được phát biểu là "Nếu P thì Q".`},
      {t:`Mệnh đề ${I('P')} ⇒ ${I('Q')} là mệnh đề đúng.`,f:`Mệnh đề ${I('P')} ⇒ ${I('Q')} là mệnh đề sai.`,why:`"Nếu ${P} thì ${Q}" là mệnh đề đúng.`},
      b?{t:`Mệnh đề đảo ${I('Q')} ⇒ ${I('P')} là mệnh đề đúng.`,f:`Mệnh đề đảo ${I('Q')} ⇒ ${I('P')} là mệnh đề sai.`,why:`"Nếu ${Q} thì ${P}" cũng đúng.`}
        :{t:`Mệnh đề đảo ${I('Q')} ⇒ ${I('P')} là mệnh đề sai.`,f:`Mệnh đề đảo ${I('Q')} ⇒ ${I('P')} là mệnh đề đúng.`,why:`"Nếu ${Q} thì ${P}" là mệnh đề sai (chiều ngược lại không phải lúc nào cũng đúng).`},
      b?{t:`${cap10(P)} là điều kiện cần và đủ để ${Q}.`,f:`${cap10(P)} là điều kiện đủ nhưng không là điều kiện cần để ${Q}.`,why:`Cả P ⇒ Q và Q ⇒ P đều đúng nên P ⇔ Q.`}
        :{t:`${cap10(Q)} là điều kiện cần để ${P}.`,f:`${cap10(P)} là điều kiện cần và đủ để ${Q}.`,why:`P ⇒ Q đúng nên Q là điều kiện cần để có P; nhưng Q ⇒ P sai nên P không là điều kiện cần và đủ.`}],chk:()=>f})}
});
TL10i('tl10i-1-neg','TH','a',[1],r=>{
  const k=r.int(1,5),m=r.pick([2,3,5]),t=r.chance(.5);
  const P1=t?`∃${I('n')} ∈ ${NN}, ${I('n')} chia hết cho ${I('n')} + 1`:`∀${I('x')} ∈ ${RR}, ${I('x')}${sup(2)} ${MINUS} ${2*k}${I('x')} + ${k*k} &gt; 0`;
  const v1=t?true:false,neg1=t?`∀${I('n')} ∈ ${NN}, ${I('n')} không chia hết cho ${I('n')} + 1`:`∃${I('x')} ∈ ${RR}, ${I('x')}${sup(2)} ${MINUS} ${2*k}${I('x')} + ${k*k} ≤ 0`;
  const why1=t?`Mệnh đề đúng vì với n = 0 thì 0 chia hết cho 1.`:`Mệnh đề sai vì với x = ${k} thì x² − ${2*k}x + ${k*k} = (x − ${k})² = 0.`;
  const P2=`∀${I('x')} ∈ ${RR}, ${I('x')}${sup(2)} + ${m} ≥ ${2}${I('x')}`,neg2=`∃${I('x')} ∈ ${RR}, ${I('x')}${sup(2)} + ${m} &lt; 2${I('x')}`;
  return{kind:'tl',title:'Mệnh đề chứa kí hiệu ∀, ∃',parts:[
    {pts:.5,html:`Xét tính đúng sai và lập mệnh đề phủ định của mệnh đề ${I('A')}: "${P1}".`},
    {pts:.5,html:`Xét tính đúng sai và lập mệnh đề phủ định của mệnh đề ${I('B')}: "${P2}".`}],
    sol:[ptxt([[why1,.25],[`Mệnh đề phủ định: "${neg1}".`,.25]]),ptxt([[`x² + ${m} − 2x = (x − 1)² + ${m-1} &gt; 0 với mọi x, nên B đúng.`,.25],[`Mệnh đề phủ định: "${neg2}".`,.25]])],chk:()=>v1===t};
});

/* ======================= Bài 3: Bất phương trình bậc nhất hai ẩn ======================= */
N10i('k10i-3-line','NB',[3],r=>{
  const a=r.nz(-6,6),b=r.nz(-6,6),c=r.int(-9,9),op=r.pick(['<','≤','>','≥']);
  return mkTxt(r,{stem:`Miền nghiệm của bất phương trình ${bptH(a,b,c,op)} là một nửa mặt phẳng có bờ là đường thẳng nào sau đây?`,correct:`${lin3H([a,b],['x','y'])} = ${sg(c)}`,wrongs:[`${lin3H([b,a],['x','y'])} = ${sg(c)}`,`${lin3H([a,b],['x','y'])} = ${sg(-c||c+1)}`,`${lin3H([a,-b],['x','y'])} = ${sg(c)}`,`${lin3H([-a,b],['x','y'])} = ${sg(c)}`],
    sol:`Miền nghiệm của bất phương trình ax + by ${op} c là nửa mặt phẳng có bờ là đường thẳng ax + by = c, tức là ${lin3H([a,b],['x','y'])} = ${sg(c)}.`,chk:()=>true});
});
N10i('k10i-3-origin','TH',[3],r=>{
  for(;;){const want=r.chance(.5),L=[];for(let i=0;i<12;i++){const a=r.nz(-6,6),b=r.nz(-6,6),c=r.nz(-9,9),op=r.pick(['<','≤','>','≥']);L.push([a,b,c,op,sat(a,b,c,op,0,0)])}
    const c=L.find(x=>x[4]===want),w=L.filter(x=>x[4]!==want).slice(0,3);if(!c||w.length<3)continue;
    return mkTxt(r,{stem:`Miền nghiệm của bất phương trình nào sau đây ${want?'':'<b>không</b> '}chứa gốc toạ độ ${I('O')}(0; 0)?`,correct:bptH(...c.slice(0,4)),wrongs:w.map(x=>bptH(...x.slice(0,4))),
      sol:`Thay x = 0, y = 0: bất phương trình ${bptH(...c.slice(0,4))} trở thành 0 ${c[3]} ${sg(c[2])}, ${c[4]?'đúng':'sai'}. Vậy miền nghiệm ${c[4]?'chứa':'không chứa'} điểm O.`,chk:()=>sat(c[0],c[1],c[2],c[3],0,0)===want})}
});
const CTX10i3=[
  {s:(p,q,M)=>`Một cửa hàng bán hai loại nước ép: mỗi cốc nước cam lãi ${p} nghìn đồng, mỗi cốc nước dứa lãi ${q} nghìn đồng. Gọi ${I('x')}, ${I('y')} lần lượt là số cốc nước cam và nước dứa bán được trong một ngày. Cửa hàng muốn tiền lãi trong ngày không dưới ${M} nghìn đồng.`,op:'≥',ask:'Bất phương trình biểu thị điều kiện trên là'},
  {s:(p,q,M)=>`Một người có không quá ${M} nghìn đồng để mua bút và vở; mỗi chiếc bút giá ${p} nghìn đồng, mỗi quyển vở giá ${q} nghìn đồng. Gọi ${I('x')}, ${I('y')} lần lượt là số bút và số vở người đó mua.`,op:'≤',ask:'Bất phương trình biểu thị điều kiện về số tiền là'},
  {s:(p,q,M)=>`Trong một ngày, mỗi gam thịt bò cung cấp ${p} đơn vị prôtêin, mỗi gam cá cung cấp ${q} đơn vị prôtêin. Một người cần ít nhất ${M} đơn vị prôtêin mỗi ngày từ hai loại thực phẩm này. Gọi ${I('x')}, ${I('y')} lần lượt là số gam thịt bò và cá người đó ăn trong ngày.`,op:'≥',ask:'Bất phương trình biểu thị nhu cầu prôtêin là'},
  {s:(p,q,M)=>`Một xe tải chở không quá ${M} kg hàng gồm hai loại thùng: mỗi thùng loại A nặng ${p} kg, mỗi thùng loại B nặng ${q} kg. Gọi ${I('x')}, ${I('y')} lần lượt là số thùng loại A và loại B trên xe.`,op:'≤',ask:'Bất phương trình biểu thị điều kiện về khối lượng hàng là'}];
N10i('k10i-3-model2','TH',[3],r=>{
  for(;;){const C=r.pick(CTX10i3),p=r.int(2,15),q=r.int(2,15);if(p===q)continue;const M=r.int(5,40)*10,o2={'≥':'≤','≤':'≥'}[C.op],sOp={'≥':'&gt;','≤':'&lt;'}[C.op];
    return mkTxt(r,{stem:`${C.s(p,q,M)} ${C.ask}`,correct:`${p}${I('x')} + ${q}${I('y')} ${C.op} ${M}`,wrongs:[`${p}${I('x')} + ${q}${I('y')} ${o2} ${M}`,`${q}${I('x')} + ${p}${I('y')} ${C.op} ${M}`,`${p}${I('x')} + ${q}${I('y')} ${sOp} ${M}`],
      sol:`Tổng ${C.op==='≤'?'(tiền/khối lượng)':'(lãi/prôtêin)'} là ${p}x + ${q}y; điều kiện "${C.op==='≤'?'không quá':'không dưới, ít nhất'} ${M}" cho ${p}x + ${q}y ${C.op} ${M}.`,chk:()=>true})}
});
N10i('k10i-3-param','VD',[3],r=>{
  for(;;){const x0=r.nz(-4,4),y0=r.nz(-4,4),a=r.nz(-5,5),c=r.int(-12,12),op=r.pick(['<','≤','>','≥']);
    /* điểm M(x0; y0) thuộc miền nghiệm của a x + m y op c ⇔ m·y0 op' c − a x0 */
    const rhs=c-a*x0,flip=y0<0,op2=flip?{'<':'>','≤':'≥','>':'<','≥':'≤'}[op]:op,bd=Q(rhs,y0);
    const B=qh(bd),Hc=`${I('m')} ${op2.replace('<','&lt;').replace('>','&gt;')} ${B}`;
    const W=[`${I('m')} ${({'<':'&gt;','≤':'≥','>':'&lt;','≥':'≤'})[op2]} ${B}`,`${I('m')} ${op2.replace('<','&lt;').replace('>','&gt;')} ${qh(Q(-bd[0],bd[1]))}`,`${I('m')} ${({'<':'≤','≤':'&lt;','>':'≥','≥':'&gt;'})[op2]} ${qh(Q(-bd[0],bd[1]))}`];
    if(bd[0]===0)continue;
    return mkTxt(r,{stem:`Tìm tất cả các giá trị của tham số ${I('m')} để điểm ${I('M')}(${sg(x0)}; ${sg(y0)}) thuộc miền nghiệm của bất phương trình ${lin3H([a],['x'])} + ${I('m')}${I('y')} ${op} ${sg(c)}.`,correct:Hc,wrongs:W,
      sol:`M thuộc miền nghiệm ⇔ ${a}·(${sg(x0)}) + m·(${sg(y0)}) ${op} ${sg(c)} ⇔ ${sg(y0)}m ${op} ${sg(rhs)} ⇔ m ${op2} ${B}${flip?' (chia cho số âm, đổi chiều)':''}.`,
      chk:()=>{const tst=v=>sat(a,v,c,op,x0,y0);const b=qv(bd);return tst(b+.5)===(op2==='>'||op2==='≥')&&tst(b-.5)===(op2==='<'||op2==='≤')}})}
});
TLN10i('t10i-3-lattice','TH',[3],r=>{
  const a=r.int(1,4),b=r.int(1,4),c=r.int(4,12);let n=0;for(let x=0;x<=c;x++)for(let y=0;y<=c;y++)if(a*x+b*y<=c)n++;
  return{kind:'tln',stem:`Có bao nhiêu cặp số tự nhiên (${I('x')}; ${I('y')}) thoả mãn bất phương trình ${bptH(a,b,c,'≤')}?`,ans:n,unit:'',
    sol:`Với mỗi x = 0, 1, …, ${Math.floor(c/a)}: y là số tự nhiên với y ≤ ${fr(`${c} − ${a===1?'':a}x`,b)}. Đếm lần lượt: ${[...Array(Math.floor(c/a)+1).keys()].map(x=>Math.floor((c-a*x)/b)+1).join(' + ')} = ${n}.`,chk:()=>n===[...Array(Math.floor(c/a)+1).keys()].reduce((s,x)=>s+Math.floor((c-a*x)/b)+1,0)};
});
TLN10i('t10i-3-rent','VD',[3],r=>{
  for(;;){const f1=r.pick([800,900,1000]),f2=r.pick([1200,1500]),p1=r.pick([6,8,10]),p2=p1+r.pick([2,4]),M=r.pick([12000,14000,15000]),x=r.int(2,6)*50;
    const left=M-5*f1-2*f2-p1*x;if(left<p2*20)continue;const y=Math.floor(left/p2);
    return{kind:'tln',stem:`Giá thuê một chiếc ô tô (có lái xe) như sau: từ thứ Hai đến thứ Sáu, phí cố định ${f1} nghìn đồng/ngày và ${p1} nghìn đồng/km; thứ Bảy và Chủ nhật, phí cố định ${fth10(f2)} nghìn đồng/ngày và ${p2} nghìn đồng/km. Ông An thuê xe trọn một tuần, từ thứ Hai đến thứ Sáu đi tổng cộng ${x} km. Hỏi trong hai ngày cuối tuần ông An đi được nhiều nhất bao nhiêu kilômét (số nguyên) để tổng số tiền thuê xe không quá ${fth10(M)} nghìn đồng?`,ans:y,unit:'km',
      sol:`Gọi y là số km đi trong hai ngày cuối tuần. Tổng tiền: 5·${f1} + 2·${fth10(f2)} + ${p1}·${x} + ${p2}y ≤ ${fth10(M)} ⇔ ${p2}y ≤ ${fth10(left)} ⇔ y ≤ ${left%p2===0?left/p2:`${fr(fth10(left/gcd(left,p2)),p2/gcd(left,p2))} ${Math.abs(r2(left/p2)-left/p2)<1e-9?'=':'≈'} ${fmt(r2(left/p2))}`}. Vậy nhiều nhất ${y} km.`,chk:()=>5*f1+2*f2+p1*x+p2*y<=M&&5*f1+2*f2+p1*x+p2*(y+1)>M}}
});
const fth10=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
DS10i('ds10i-3-real','TH',[3],r=>{
  for(;;){const p=r.pick([20,25,30,40,50]),q=r.pick([40,50,60,80,100]),M=r.int(15,40)*100;if(p>=q)continue;
    const x1=r.int(5,30),y1=Math.floor((M-p*x1)/q),ok=p*x1+q*y1<=M&&y1>0;if(!ok)continue;const x2=x1+Math.ceil((M-p*x1-q*y1+1)/p);
    return mkDS(r,{stem:`Một rạp chiếu phim bán vé xem phim với giá ${p} nghìn đồng/vé cho học sinh và ${q} nghìn đồng/vé cho người lớn. Một nhóm cần mua ${I('x')} vé học sinh và ${I('y')} vé người lớn với tổng số tiền không quá ${fth10(M)} nghìn đồng. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Điều kiện về số tiền là ${p}${I('x')} + ${q}${I('y')} ≤ ${fth10(M)}.`,f:`Điều kiện về số tiền là ${p}${I('x')} + ${q}${I('y')} ≥ ${fth10(M)}.`,why:`Tổng tiền ${p}x + ${q}y không quá ${M} nghìn đồng.`},
      {t:`Nhóm có thể mua ${x1} vé học sinh và ${y1} vé người lớn.`,f:`Nhóm có thể mua ${x2} vé học sinh và ${y1} vé người lớn.`,why:`${p}·${x1} + ${q}·${y1} = ${p*x1+q*y1} ≤ ${M}; còn ${p}·${x2} + ${q}·${y1} = ${p*x2+q*y1} &gt; ${M}.`},
      {t:`Nếu chỉ mua vé người lớn thì mua được nhiều nhất ${Math.floor(M/q)} vé.`,f:`Nếu chỉ mua vé người lớn thì mua được nhiều nhất ${Math.floor(M/q)+1} vé.`,why:`${q}y ≤ ${M} ⇔ y ≤ ${M%q?fr(M/gcd(M,q),q/gcd(M,q)):M/q}${M%q?` ≈ ${dec10(Math.round(M/q*100)/100)}`:''}.`},
      {t:`Miền nghiệm của bất phương trình ${p}${I('x')} + ${q}${I('y')} ≤ ${fth10(M)} chứa gốc toạ độ.`,f:`Miền nghiệm của bất phương trình ${p}${I('x')} + ${q}${I('y')} ≤ ${fth10(M)} không chứa gốc toạ độ.`,why:`Thay (0; 0): 0 ≤ ${M} đúng.`}],chk:()=>p*x2+q*y1>M})}
});
TL10i('tl10i-3-diet','TH','b',[3],r=>{
  for(;;){const p=r.pick([150,200,250,300]),q=r.pick([120,180,240]),M=r.pick([2000,2400,3000,3600]),x=r.int(4,8),y=r.int(4,10),v=p*x+q*y,good=v<=M;
    if(Math.abs(v-M)<50)continue;
    return{kind:'tl',title:'Bất phương trình bậc nhất hai ẩn trong thực tế',parts:[
      {pts:.5,html:`Một người dùng không quá ${fth10(M)} kcal mỗi ngày từ hai loại thực phẩm: mỗi lạng gạo cung cấp ${p} kcal, mỗi lạng thịt cung cấp ${q} kcal. Gọi ${I('x')}, ${I('y')} lần lượt là số lạng gạo và số lạng thịt người đó ăn trong ngày. Viết bất phương trình bậc nhất hai ẩn ${I('x')}, ${I('y')} biểu thị điều kiện trên.`},
      {pts:.5,html:`Nếu trong ngày người đó ăn ${x} lạng gạo và ${y} lạng thịt thì có thoả mãn điều kiện trên không? Vì sao?`}],
      sol:[ptxt([[`Số kcal từ x lạng gạo và y lạng thịt là ${p}x + ${q}y.`,.25],[`Bất phương trình: ${p}x + ${q}y ≤ ${fth10(M)} (x ≥ 0, y ≥ 0).`,.25]]),
        ptxt([[`Thay x = ${x}, y = ${y}: ${p}·${x} + ${q}·${y} = ${fth10(v)}.`,.25],[`${fth10(v)} ${good?'≤':'&gt;'} ${fth10(M)} nên ${good?'có':'không'} thoả mãn điều kiện.`,.25]])],chk:()=>true}}
});

/* ======================= Bài 4: Hệ bất phương trình bậc nhất hai ẩn ======================= */
TLN10i('t10i-4-lattice','TH',[4],r=>{
  const S=lpSys(r),inn=(x,y)=>S.I1[0]*x+S.I1[1]*y<=S.I1[2]&&S.I2[0]*x+S.I2[1]*y<=S.I2[2];let n=0;for(let x=0;x<=40;x++)for(let y=0;y<=40;y++)if(inn(x,y))n++;
  if(n>60)return T.tln['t10i-4-lattice'].gen(r);
  return{kind:'tln',stem:`Có bao nhiêu điểm có toạ độ (${I('x')}; ${I('y')}) là các số nguyên thuộc miền nghiệm của hệ bất phương trình ${sysH(S)}?`,ans:n,unit:'',
    sol:`Miền nghiệm là tứ giác có các đỉnh ${S.V.map(([x,y])=>`(${x}; ${y})`).join(', ')}. Đếm các điểm nguyên theo từng giá trị x = 0, 1, …, ${S.V[1][0]}: tổng cộng ${n} điểm.`,chk:()=>n>0};
});
N10i('k10i-4-notin','NB',[4],r=>{
  const S=lpSys(r),inn=([x,y])=>x>=0&&y>=0&&S.I1[0]*x+S.I1[1]*y<=S.I1[2]&&S.I2[0]*x+S.I2[1]*y<=S.I2[2];
  const P=[];for(let x=-2;x<=12;x++)for(let y=-2;y<=12;y++)P.push([x,y]);const yes=r.shuffle(P.filter(inn)),no=r.shuffle(P.filter(p=>!inn(p)&&p[0]<=S.V[1][0]+3&&p[1]<=S.V[3][1]+3));
  const c=no[0],H=([x,y])=>`(${sg(x)}; ${sg(y)})`;
  return mkTxt(r,{stem:`Điểm nào sau đây <b>không</b> thuộc miền nghiệm của hệ bất phương trình ${sysH(S)}?`,correct:H(c),wrongs:yes.slice(0,3).map(H),
    sol:`Thay toạ độ ${H(c)} vào hệ: ${c[0]<0||c[1]<0?'vi phạm điều kiện x ≥ 0, y ≥ 0':`${S.I1[0]*c[0]+S.I1[1]*c[1]} ≤ ${S.I1[2]} và ${S.I2[0]*c[0]+S.I2[1]*c[1]} ≤ ${S.I2[2]} không cùng đúng`}. Các điểm còn lại đều thoả mãn hệ.`,chk:()=>!inn(c)&&yes.slice(0,3).every(inn)});
});
/* bài toán khẩu phần: chi phí nhỏ nhất với ràng buộc ≥ */
function diet10(r){
  for(;;){const a1=r.int(1,4),b1=r.int(1,4),a2=r.int(1,4),b2=r.int(1,4),X=r.int(2,6),Y=r.int(2,6),D=a1*b2-a2*b1;if(D===0)continue;
    const xi=r.int(1,X-1),yi=r.int(1,Y-1),c1=a1*xi+b1*yi,c2=a2*xi+b2*yi;
    /* các đỉnh của miền x ≤ X, y ≤ Y, a1x+b1y ≥ c1, a2x+b2y ≥ c2 */
    const lines=[[1,0,X],[0,1,Y],[a1,b1,c1],[a2,b2,c2]],inn=(x,y)=>x>=-1e-9&&y>=-1e-9&&x<=X+1e-9&&y<=Y+1e-9&&a1*x+b1*y>=c1-1e-9&&a2*x+b2*y>=c2-1e-9;
    const L2=[...lines,[1,0,0],[0,1,0]],V=[];
    for(let i=0;i<L2.length;i++)for(let j=i+1;j<L2.length;j++){const [p,q,u]=L2[i],[s,t,w]=L2[j],d=p*t-q*s;if(!d)continue;const x=(u*t-q*w)/d,y=(p*w-u*s)/d;if(inn(x,y)&&!V.some(v=>near(v[0],x,1e-7)&&near(v[1],y,1e-7)))V.push([x,y])}
    if(V.length<3||!V.every(([x,y])=>isInt(x)&&isInt(y)))continue;
    return{a1,b1,a2,b2,c1,c2,X,Y,V:V.map(([x,y])=>[Math.round(x),Math.round(y)])};}
}
TLN10i('t10i-4-diet','VD',[4],r=>{
  for(;;){const S=diet10(r),p=r.pick([20,25,30,40,50,60]),q=r.pick([15,20,30,35,45,70]);if(p===q)continue;const vals=S.V.map(([x,y])=>p*x+q*y),m=Math.min(...vals);
    if(vals.filter(v=>v===m).length>1)continue;
    return{kind:'tln',stem:`Một gia đình cần ít nhất ${S.c1} đơn vị prôtêin và ${S.c2} đơn vị lipit trong thức ăn mỗi ngày. Mỗi kilôgam thịt bò chứa ${S.a1} đơn vị prôtêin và ${S.a2} đơn vị lipit; mỗi kilôgam thịt lợn chứa ${S.b1} đơn vị prôtêin và ${S.b2} đơn vị lipit. Gia đình chỉ mua nhiều nhất ${S.X} kg thịt bò và ${S.Y} kg thịt lợn; giá 1 kg thịt bò là ${p} (chục nghìn đồng), giá 1 kg thịt lợn là ${q} (chục nghìn đồng). Tìm chi phí nhỏ nhất (đơn vị: chục nghìn đồng) để mua thịt đáp ứng nhu cầu trên.`,ans:m,unit:'chục nghìn đồng',
      sol:`Gọi x, y (kg) là lượng thịt bò, thịt lợn. Hệ: ${S.a1}x + ${S.b1}y ≥ ${S.c1}; ${S.a2}x + ${S.b2}y ≥ ${S.c2}; 0 ≤ x ≤ ${S.X}; 0 ≤ y ≤ ${S.Y}. Miền nghiệm là đa giác có các đỉnh ${S.V.map(([x,y])=>`(${x}; ${y})`).join(', ')}. F = ${p}x + ${q}y tại các đỉnh: ${vals.join('; ')}. Chi phí nhỏ nhất là ${m}.`,chk:()=>true}}
});
DS10i('ds10i-4-prod','VD',[4],r=>{
  for(;;){const S=lpSys(r),p=r.int(2,6),q=r.int(2,6);if(p===q)continue;const vals=S.V.map(([x,y])=>p*x+q*y),M=Math.max(...vals),iM=vals.indexOf(M);if(vals.filter(v=>v===M).length>1)continue;
    return mkDS(r,{stem:`Một xưởng sản xuất hai loại sản phẩm I và II trên hai máy A và B. Mỗi sản phẩm loại I cần ${S.I1[0]} giờ trên máy A và ${S.I2[0]} giờ trên máy B; mỗi sản phẩm loại II cần ${S.I1[1]} giờ trên máy A và ${S.I2[1]} giờ trên máy B. Trong một tuần, máy A làm việc không quá ${S.I1[2]} giờ, máy B làm việc không quá ${S.I2[2]} giờ. Mỗi sản phẩm loại I lãi ${p} triệu đồng, loại II lãi ${q} triệu đồng. Gọi ${I('x')}, ${I('y')} là số sản phẩm loại I, loại II sản xuất trong tuần. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Điều kiện về thời gian làm việc của máy A là ${lin3H([S.I1[0],S.I1[1]],['x','y'])} ≤ ${S.I1[2]}.`,f:`Điều kiện về thời gian làm việc của máy A là ${lin3H([S.I1[0],S.I2[0]],['x','y'])} ≤ ${S.I1[2]}.`,why:`Máy A làm x sản phẩm loại I (${S.I1[0]} giờ/sp) và y sản phẩm loại II (${S.I1[1]} giờ/sp).`},
      {t:`Điểm (${S.V[2][0]}; ${S.V[2][1]}) là một đỉnh của miền nghiệm của hệ điều kiện.`,f:`Điểm (${S.V[2][0]}; ${S.V[2][1]+1}) là một đỉnh của miền nghiệm của hệ điều kiện.`,why:`Đó là giao điểm hai đường thẳng ${lin3H([S.I1[0],S.I1[1]],['x','y'])} = ${S.I1[2]} và ${lin3H([S.I2[0],S.I2[1]],['x','y'])} = ${S.I2[2]}.`},
      {t:`Tiền lãi khi sản xuất theo phương án (${S.V[1][0]}; 0) là ${p*S.V[1][0]} triệu đồng.`,f:`Tiền lãi khi sản xuất theo phương án (${S.V[1][0]}; 0) là ${q*S.V[1][0]} triệu đồng.`,why:`F = ${p}·${S.V[1][0]} + ${q}·0 = ${p*S.V[1][0]}.`},
      {t:`Tiền lãi lớn nhất trong một tuần là ${M} triệu đồng.`,f:`Tiền lãi lớn nhất trong một tuần là ${M+Math.min(p,q)} triệu đồng.`,why:`F = ${p}x + ${q}y tại các đỉnh: ${vals.join('; ')}; lớn nhất là ${M} tại (${S.V[iM].join('; ')}).`}],chk:()=>true})}
});
N10i('k10i-4-min','VD',[4],r=>{
  for(;;){const S=diet10(r),p=r.int(1,6),q=r.int(1,6),vals=S.V.map(([x,y])=>p*x+q*y),m=Math.min(...vals);if(vals.filter(v=>v===m).length>1)continue;
    const sys=cases4(`${lin3H([S.a1,S.b1],['x','y'])} ≥ ${S.c1}`,`${lin3H([S.a2,S.b2],['x','y'])} ≥ ${S.c2}`,`0 ≤ ${I('x')} ≤ ${S.X}`,`0 ≤ ${I('y')} ≤ ${S.Y}`);
    return mkNum(r,{stem:`Giá trị nhỏ nhất của biểu thức ${I('F')}(${I('x')}; ${I('y')}) = ${lin3H([p,q],['x','y'])} trên miền nghiệm của hệ bất phương trình ${sys} là`,correct:m,cands:vals.filter(v=>v!==m).concat([m+p,m+q,m-1]),ok:v=>v>=0,
      sol:`Miền nghiệm là đa giác có các đỉnh ${S.V.map(([x,y])=>`(${x}; ${y})`).join(', ')}. Giá trị của F tại các đỉnh: ${vals.join('; ')}. Giá trị nhỏ nhất là ${m}.`,chk:()=>true})}
});
TL10i('tl10i-4-diet','VD','b',[4],r=>{
  for(;;){const S=diet10(r),p=r.pick([20,25,30,40]),q=r.pick([15,20,30,35]);if(p===q)continue;const vals=S.V.map(([x,y])=>p*x+q*y),m=Math.min(...vals),im=vals.indexOf(m);if(vals.filter(v=>v===m).length>1)continue;
    return{kind:'tl',title:'Bài toán chi phí nhỏ nhất',parts:[
      {pts:.5,html:`Một trại chăn nuôi pha trộn hai loại thức ăn A và B. Mỗi kilôgam loại A chứa ${S.a1} đơn vị đạm và ${S.a2} đơn vị khoáng; mỗi kilôgam loại B chứa ${S.b1} đơn vị đạm và ${S.b2} đơn vị khoáng. Mỗi ngày cần ít nhất ${S.c1} đơn vị đạm và ${S.c2} đơn vị khoáng; dùng không quá ${S.X} kg loại A và ${S.Y} kg loại B. Gọi ${I('x')}, ${I('y')} (kg) là lượng thức ăn loại A, loại B dùng trong ngày. Lập hệ bất phương trình biểu thị các điều kiện trên.`},
      {pts:.5,html:`Giá 1 kg thức ăn loại A là ${p} nghìn đồng, loại B là ${q} nghìn đồng. Tìm ${I('x')}, ${I('y')} để chi phí mỗi ngày là nhỏ nhất.`}],
      sol:[ptxt([[`Lượng đạm: ${S.a1}x + ${S.b1}y ≥ ${S.c1}; lượng khoáng: ${S.a2}x + ${S.b2}y ≥ ${S.c2}.`,.25],[`Kèm điều kiện 0 ≤ x ≤ ${S.X}, 0 ≤ y ≤ ${S.Y}.`,.25]]),
        ptxt([[`Miền nghiệm là đa giác có các đỉnh ${S.V.map(([x,y])=>`(${x}; ${y})`).join(', ')}; chi phí F = ${p}x + ${q}y.`,.25],[`F tại các đỉnh: ${vals.join('; ')}. Chi phí nhỏ nhất ${m} nghìn đồng khi x = ${S.V[im][0]}, y = ${S.V[im][1]}.`,.25]])],chk:()=>true}}
});

/* ======================= Bài 5: Giá trị lượng giác của một góc từ 0° đến 180° ======================= */
const UC10=[[0,'1','0'],[30,`${fr(rt(3),2)}`,`${fr(1,2)}`],[45,`${fr(rt(2),2)}`,`${fr(rt(2),2)}`],[60,`${fr(1,2)}`,`${fr(rt(3),2)}`],[90,'0','1'],
  [120,`${MINUS}${fr(1,2)}`,`${fr(rt(3),2)}`],[135,`${MINUS}${fr(rt(2),2)}`,`${fr(rt(2),2)}`],[150,`${MINUS}${fr(rt(3),2)}`,`${fr(1,2)}`],[180,`${MINUS}1`,'0']];
N10i('k10i-5-unit','NB',[5],r=>{
  const i=r.int(1,7),[a,c,s]=UC10[i],o=UC10.filter((_,j)=>j!==i);
  const ng=x=>x==='0'?'0':x.startsWith(MINUS)?x.slice(MINUS.length):MINUS+x,W=[`(${s}; ${c})`,`(${ng(c)}; ${s})`,`(${c}; ${ng(s)})`,...r.shuffle(o).map(z=>`(${z[1]}; ${z[2]})`)];
  return mkTxt(r,{stem:`Trên nửa đường tròn đơn vị, điểm ${I('M')} thoả mãn ${ANG('xOM')} = ${a}${DEG}. Toạ độ của điểm ${I('M')} là`,correct:`(${c}; ${s})`,wrongs:W,
    sol:`Điểm M trên nửa đường tròn đơn vị với ∠xOM = α có toạ độ (cos α; sin α) = (cos ${a}°; sin ${a}°) = (${c}; ${s}).`,chk:()=>true});
});
TLN10i('t10i-5-sc','TH',[5],r=>{
  const [p,q,h]=r.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),sw=r.chance(.5),s=sw?q:p,c=sw?p:q,ask=r.int(0,1);
  const sum=Q(s+c,h),v=ask===0?(s*c)/(h*h):Math.abs(s-c)/h;
  if(ask===0)return{kind:'tln',stem:`Cho góc ${I('α')} (0${DEG} &lt; ${I('α')} &lt; 90${DEG}) thoả mãn sin ${I('α')} + cos ${I('α')} = ${qh(sum)}. Tính sin ${I('α')} · cos ${I('α')} (làm tròn kết quả đến hàng phần trăm).`,ans:r2(v),unit:'',
    sol:`(sin α + cos α)² = 1 + 2 sin α cos α nên sin α cos α = ${fr(`${qh(sum)}<sup>2</sup> − 1`,2)} = ${fr(s*c,h*h)} ≈ ${fmt(r2(v))}.`,chk:()=>near(((s+c)**2/(h*h)-1)/2,v,1e-12)};
  return{kind:'tln',stem:`Cho góc ${I('α')} (0${DEG} &lt; ${I('α')} &lt; 180${DEG}) thoả mãn sin ${I('α')} = ${fr(s,h)} và cos ${I('α')} ${c?'&gt;':'&lt;'} 0. Tính giá trị của biểu thức ${I('P')} = sin ${I('α')} ${MINUS} cos ${I('α')} (làm tròn kết quả đến hàng phần trăm).`,ans:r2((s-c)/h),unit:'',
    sol:`cos α = ${fr(c,h)} (vì cos α &gt; 0 và sin²α + cos²α = 1), nên P = ${fr(s,h)} − ${fr(c,h)} = ${qh(Q(s-c,h))} ≈ ${fmt(r2((s-c)/h))}.`,chk:()=>near(s*s+c*c,h*h)};
});
DS10i('ds10i-5-ident','TH',[5],r=>{
  const a=r.pick([20,25,35,40,50,55,65,70]),b=180-a;
  return mkDS(r,{stem:`Cho góc ${I('α')} = ${a}${DEG}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`sin ${b}${DEG} = sin ${a}${DEG}.`,f:`sin ${b}${DEG} = ${MINUS}sin ${a}${DEG}.`,why:`sin(180° − α) = sin α.`},
    {t:`cos ${b}${DEG} + cos ${a}${DEG} = 0.`,f:`cos ${b}${DEG} = cos ${a}${DEG}.`,why:`cos(180° − α) = −cos α.`},
    {t:`tan ${b}${DEG} &lt; 0.`,f:`tan ${b}${DEG} &gt; 0.`,why:`${b}° là góc tù nên tan ${b}° &lt; 0.`},
    {t:`sin${sup(2)} ${a}${DEG} + sin${sup(2)} ${90-a}${DEG} = 1.`,f:`sin${sup(2)} ${a}${DEG} + sin${sup(2)} ${90-a}${DEG} = 2.`,why:`sin(90° − α) = cos α nên tổng bằng sin²α + cos²α = 1.`}],chk:()=>near(Math.sin(b*RAD10),Math.sin(a*RAD10))});
});
TL10i('tl10i-5-sum','TH','a',[5],r=>{
  const st=r.pick([10,15,18]),n=90/st-1,lst=[...Array(n).keys()].map(i=>(i+1)*st),half=n%2?Math.floor(n/2):n/2;
  const c=r.pick([10,20,30,40]),cs=[c,90-c,90+c,180-c].sort((a,b)=>a-b);
  return{kind:'tl',title:'Giá trị lượng giác của các góc bù nhau, phụ nhau',parts:[
    {pts:.5,html:`Tính ${I('A')} = cos ${cs[0]}${DEG} + cos ${cs[1]}${DEG} + cos ${cs[2]}${DEG} + cos ${cs[3]}${DEG}.`},
    {pts:.5,html:`Tính ${I('B')} = sin${sup(2)} ${lst[0]}${DEG} + sin${sup(2)} ${lst[1]}${DEG} + … + sin${sup(2)} ${lst[n-1]}${DEG}.`}],
    sol:[ptxt([[`cos ${cs[3]}° = −cos ${cs[0]}°, cos ${cs[2]}° = −cos ${cs[1]}° (hai góc bù nhau).`,.25],[`Vậy A = 0.`,.25]]),
      ptxt([[`sin(90° − x) = cos x nên ghép từng cặp sin²x + sin²(90° − x) = sin²x + cos²x = 1.`,.25],[`Có ${Math.floor(n/2)} cặp${n%2?` và sin² 45° = ${fr(1,2)}`:''}; B = ${n%2?fmt(Math.floor(n/2)+.5):n/2}.`,.25]])],
    chk:()=>near(cs.reduce((s,x)=>s+Math.cos(x*RAD10),0),0)&&near(lst.reduce((s,x)=>s+Math.sin(x*RAD10)**2,0),n/2)&&half>=0};
});

/* ======================= Bài 7: Các khái niệm mở đầu về vectơ ======================= */
/* hình có toạ độ (affine) để đếm vectơ bằng nhau, cùng hướng, cùng phương */
const FIG10i=[
  {nm:`lục giác đều ${I('ABCDEF')} có tâm ${I('O')}`,P:HEX10},
  {nm:`hình bình hành ${I('ABCD')} có tâm ${I('O')}`,P:{A:[0,0],B:[2,0],C:[2,2],D:[0,2],O:[1,1]}},
  {nm:`tam giác ${I('ABC')} có ${I('M')}, ${I('N')}, ${I('P')} lần lượt là trung điểm của ${I('BC')}, ${I('CA')}, ${I('AB')}`,P:{A:[0,0],B:[4,0],C:[0,4],M:[2,2],N:[0,2],P:[2,0]}}];
TLN10i('t10i-7-count','TH',[7],r=>{
  for(;;){const F=r.pick(FIG10i),K=Object.keys(F.P),u=r.pick(K),v=r.pick(K.filter(x=>x!==u)),d=[F.P[v][0]-F.P[u][0],F.P[v][1]-F.P[u][1]],ask=r.int(0,2);
    const all=[];for(const a of K)for(const b of K)if(a!==b)all.push([a,b,[F.P[b][0]-F.P[a][0],F.P[b][1]-F.P[a][1]]]);
    const par=w=>w[0]*d[1]-w[1]*d[0]===0,same=w=>par(w)&&w[0]*d[0]+w[1]*d[1]>0,eq=w=>w[0]===d[0]&&w[1]===d[1];
    const f=[eq,same,par][ask],L=all.filter(x=>f(x[2])&&!(x[0]===u&&x[1]===v)),n=L.length;if(n<2||n>14)continue;
    const pts=K.join(', ');
    return{kind:'tln',stem:`Cho ${F.nm}. Có bao nhiêu vectơ khác vectơ ${Vv(u+v)}, khác vectơ-không, có điểm đầu và điểm cuối thuộc tập hợp {${pts}} và ${['bằng','cùng hướng với','cùng phương với'][ask]} vectơ ${Vv(u+v)}?`,ans:n,unit:'',
      sol:`Các vectơ thoả mãn: ${L.map(x=>Vv(x[0]+x[1])).join(', ')}. Có ${n} vectơ.`,chk:()=>n===L.length}}
});
N10i('k10i-7-dir','NB',[7],r=>{
  const [A,B,C]=r.shuffle(['A','B','C','M','N','P']).slice(0,3),t=r.chance(.5);
  const V=s=>Vv(s);
  if(t)return mkTxt(r,{stem:`Cho ba điểm ${I(A)}, ${I(B)}, ${I(C)} thẳng hàng, trong đó điểm ${I(B)} nằm giữa hai điểm ${I(A)} và ${I(C)}. Khẳng định nào sau đây đúng?`,correct:`Hai vectơ ${V(A+B)} và ${V(A+C)} cùng hướng.`,wrongs:[`Hai vectơ ${V(A+B)} và ${V(B+C)} ngược hướng.`,`Hai vectơ ${V(B+A)} và ${V(B+C)} cùng hướng.`,`Hai vectơ ${V(A+C)} và ${V(C+B)} cùng hướng.`],
    sol:`B nằm giữa A và C nên ${A+B}, ${A+C}, ${B+C} cùng hướng (từ ${A} sang ${C}); còn ${B+A} ngược hướng với ${B+C}.`,chk:()=>true});
  return mkTxt(r,{stem:`Cho ba điểm ${I(A)}, ${I(B)}, ${I(C)} thẳng hàng, trong đó điểm ${I(B)} nằm giữa hai điểm ${I(A)} và ${I(C)}. Khẳng định nào sau đây đúng?`,correct:`Hai vectơ ${V(B+A)} và ${V(B+C)} ngược hướng.`,wrongs:[`Hai vectơ ${V(B+A)} và ${V(B+C)} cùng hướng.`,`Hai vectơ ${V(A+B)} và ${V(C+B)} cùng hướng.`,`Hai vectơ ${V(A+C)} và ${V(B+A)} cùng hướng.`],
    sol:`Từ B, vectơ ${B+A} hướng về phía A, vectơ ${B+C} hướng về phía C nên chúng ngược hướng.`,chk:()=>true});
});
N10i('k10i-7-theory','NB',[7],r=>{
  const T0=[`Vectơ-không cùng phương với mọi vectơ.`,`Hai vectơ cùng phương với một vectơ khác vectơ-không thì cùng phương với nhau.`,`Hai vectơ bằng nhau thì có cùng độ dài.`,`Độ dài của vectơ ${Vv('AB')} bằng độ dài đoạn thẳng ${I('AB')}.`,`Hai vectơ đối nhau thì cùng phương.`,`Nếu ${Vv('AB')} = ${Vv('DC')} thì ${Vv('AD')} = ${Vv('BC')}.`];
  const F0=[`Hai vectơ cùng phương thì cùng hướng.`,`Hai vectơ có cùng độ dài thì bằng nhau.`,`Hai vectơ cùng hướng thì bằng nhau.`,`Vectơ ${Vv('AB')} và vectơ ${Vv('BA')} bằng nhau.`,`Hai vectơ ngược hướng thì không cùng phương.`,`Nếu |${Vv('AB')}| = |${Vv('AC')}| thì ${Vv('AB')} = ${Vv('AC')}.`];
  const want=r.chance(.5),c=r.pick(want?T0:F0),w=r.shuffle(want?F0:T0).slice(0,3);
  return mkTxt(r,{stem:`Khẳng định nào sau đây ${want?'đúng':'<b>sai</b>'}?`,correct:c,wrongs:w,sol:`Hai vectơ bằng nhau khi cùng hướng và cùng độ dài; hai vectơ cùng phương khi giá song song hoặc trùng nhau; vectơ-không cùng phương, cùng hướng với mọi vectơ. Do đó khẳng định "${c}" ${want?'đúng':'sai'}.`,chk:()=>true});
});
TLN10i('t10i-7-len','TH',[7],r=>{
  const [a,b,c]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20]]),t=r.chance(.5);
  if(t)return{kind:'tln',stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a} cm, ${I('AD')} = ${b} cm. Tính độ dài của vectơ ${Vv('BD')} (đơn vị: cm).`,ans:c,unit:'cm',sol:`|${Vv('BD')}| = BD = ${rt(`${a}² + ${b}²`)} = ${c} (cm).`,chk:()=>a*a+b*b===c*c};
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${a} cm, ${I('AC')} = ${b} cm. Gọi ${I('M')} là trung điểm của ${I('BC')}. Tính độ dài của vectơ ${Vv('AM')} (đơn vị: cm, làm tròn kết quả đến hàng phần mười).`,ans:r1(c/2),unit:'cm',sol:`BC = ${rt(`${a}² + ${b}²`)} = ${c}; AM là trung tuyến ứng với cạnh huyền nên |${Vv('AM')}| = AM = ${fr('BC',2)} = ${fmt(c/2)} (cm).`,chk:()=>a*a+b*b===c*c};
});
DS10i('ds10i-7-rect','TH',[7],r=>{
  const [a,b,c]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);
  return mkDS(r,{stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}, ${I('O')} là giao điểm của hai đường chéo. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${Vv('AB')} = ${Vv('DC')}.`,f:`${Vv('AB')} = ${Vv('CD')}.`,why:`AB và DC cùng hướng và cùng độ dài.`},
    {t:`|${Vv('AC')}| = |${Vv('BD')}| = ${c}.`,f:`|${Vv('AC')}| = |${Vv('BD')}| = ${a+b}.`,why:`AC = BD = ${rt(`${a}² + ${b}²`)} = ${c}.`},
    {t:`${Vv('AC')} ≠ ${Vv('BD')}.`,f:`${Vv('AC')} = ${Vv('BD')}.`,why:`AC và BD có cùng độ dài nhưng không cùng phương.`},
    {t:`${Vv('OA')} và ${Vv('OC')} là hai vectơ đối nhau.`,f:`${Vv('OA')} = ${Vv('OC')}.`,why:`O là trung điểm của AC nên OA, OC cùng độ dài, ngược hướng.`}],chk:()=>a*a+b*b===c*c});
});
TL10i('tl10i-7-pg','TH','b',[7],r=>{
  const [A,B,C,D]=r.pick([['A','B','C','D'],['M','N','P','Q']]),O=r.pick(['O','I']);
  return{kind:'tl',title:'Hai vectơ bằng nhau',parts:[
    {pts:.5,html:`Cho hình bình hành ${I(A+B+C+D)} có tâm ${I(O)}. Hãy chỉ ra các vectơ khác vectơ-không, có điểm đầu và điểm cuối là các điểm ${I(A)}, ${I(B)}, ${I(C)}, ${I(D)}, ${I(O)} và bằng vectơ ${Vv(A+B)}; bằng vectơ ${Vv(O+A)}.`},
    {pts:.5,html:`Gọi ${I('E')} là điểm sao cho ${Vv(C+'E')} = ${Vv(B+C)}. Chứng minh ${Vv(A+D)} = ${Vv(C+'E')} và ${I(C)} là trung điểm của ${I(B+'E')}.`}],
    sol:[ptxt([[`${Vv(A+B)} = ${Vv(D+C)} (${A+B+C+D} là hình bình hành).`,.25],[`${O} là trung điểm của ${A+C} nên ${Vv(O+A)} = ${Vv(C+O)}.`,.25]]),
      ptxt([[`${A+B+C+D} là hình bình hành nên ${Vv(A+D)} = ${Vv(B+C)} = ${Vv(C+'E')}.`,.25],[`${Vv(B+C)} = ${Vv(C+'E')} nên B, C, E thẳng hàng, BC = CE, C nằm giữa B và E: C là trung điểm của BE.`,.25]])],chk:()=>true};
});

/* ======================= Bài 8: Tổng và hiệu của hai vectơ ======================= */
/* thu gọn tổng các vectơ ±XY: trả về '0' hoặc 'WZ' */
const netVec10=terms=>{const m={};for(const [s,x,y] of terms){m[y]=(m[y]||0)+s;m[x]=(m[x]||0)-s}const K=Object.keys(m).filter(k=>m[k]);if(!K.length)return'0';if(K.length===2&&m[K[0]]*m[K[1]]===-1&&Math.abs(m[K[0]])===1)return m[K[0]]<0?K[0]+K[1]:K[1]+K[0];return null};
const termsH10=t=>t.map(([s,x,y],i)=>(i===0?(s<0?MINUS:''):(s<0?` ${MINUS} `:' + '))+Vv(x+y)).join('');
N10i('k10i-8-simp','TH',[8],r=>{
  for(;;){const P=r.shuffle(['A','B','C','D','M','N']).slice(0,4),k=r.int(3,4),t=[];for(let i=0;i<k;i++){const x=r.pick(P),y=r.pick(P.filter(z=>z!==x));t.push([r.chance(.7)?1:-1,x,y])}
    const res=netVec10(t);if(!res)continue;if(new Set(t.flatMap(x=>[x[1]+x[2],x[2]+x[1]])).size<2*k)continue;
    const H=v=>v==='0'?V0:Vv(v),W=uniqBy([...P.flatMap(a=>P.filter(b=>b!==a).map(b=>a+b)),'0'].filter(v=>v!==res),x=>x);
    return mkTxt(r,{stem:`Cho bốn điểm ${P.map(I).join(', ')}. Vectơ ${termsH10(t)} bằng`,correct:H(res),wrongs:r.shuffle(W).slice(0,3).map(H),
      sol:`Dùng quy tắc ba điểm (${Vv('XY')} + ${Vv('YZ')} = ${Vv('XZ')}) và ${MINUS}${Vv('XY')} = ${Vv('YX')}: ${termsH10(t.map(([s,x,y])=>s<0?[1,y,x]:[1,x,y]))} = ${H(res)}.`,chk:()=>netVec10(t)===res})}
});
N10i('k10i-8-mid','NB',[8],r=>{
  const t=r.int(0,2);
  if(t===0)return mkTxt(r,{stem:`Cho ${I('I')} là trung điểm của đoạn thẳng ${I('AB')}. Khẳng định nào sau đây đúng?`,correct:`${Vv('IA')} + ${Vv('IB')} = ${V0}`,wrongs:[`${Vv('IA')} = ${Vv('IB')}`,`${Vv('AI')} + ${Vv('IB')} = ${V0}`,`${Vv('IA')} ${MINUS} ${Vv('IB')} = ${V0}`],sol:`I là trung điểm của AB nên IA và IB là hai vectơ đối nhau: ${Vv('IA')} + ${Vv('IB')} = ${V0}.`,chk:()=>true});
  if(t===1)return mkTxt(r,{stem:`Cho ${I('G')} là trọng tâm của tam giác ${I('ABC')}. Khẳng định nào sau đây đúng?`,correct:`${Vv('GA')} + ${Vv('GB')} + ${Vv('GC')} = ${V0}`,wrongs:[`${Vv('AG')} + ${Vv('BG')} = ${Vv('GC')}`,`${Vv('GA')} + ${Vv('GB')} = ${Vv('GC')}`,`${Vv('AG')} + ${Vv('AB')} + ${Vv('AC')} = ${V0}`],sol:`Tính chất trọng tâm: ${Vv('GA')} + ${Vv('GB')} + ${Vv('GC')} = ${V0}.`,chk:()=>true});
  return mkTxt(r,{stem:`Cho hình bình hành ${I('ABCD')}. Khẳng định nào sau đây đúng?`,correct:`${Vv('AB')} + ${Vv('AD')} = ${Vv('AC')}`,wrongs:[`${Vv('AB')} + ${Vv('AD')} = ${Vv('BD')}`,`${Vv('AB')} + ${Vv('AC')} = ${Vv('AD')}`,`${Vv('AB')} ${MINUS} ${Vv('AD')} = ${Vv('DB')}`.replace('DB','BD')],sol:`Quy tắc hình bình hành: ${Vv('AB')} + ${Vv('AD')} = ${Vv('AC')}.`,chk:()=>true});
});
TLN10i('t10i-8-rect','TH',[8],r=>{
  const [a,b,c]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),t=r.int(0,2);
  const Q3=[[`${Vv('AB')} + ${Vv('AD')}`,c,`= ${Vv('AC')}`],[`${Vv('AB')} ${MINUS} ${Vv('AD')}`,c,`= ${Vv('DB')}`],[`${Vv('AB')} + ${Vv('BC')} + ${Vv('CD')}`,b,`= ${Vv('AD')}`]][t];
  return{kind:'tln',stem:`Cho hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${a}, ${I('AD')} = ${b}. Tính độ dài của vectơ ${Q3[0]}.`,ans:Q3[1],unit:'',sol:`${Q3[0]} ${Q3[2]} nên độ dài bằng ${Q3[1]}${t<2?` (đường chéo hình chữ nhật: ${rt(`${a}² + ${b}²`)} = ${c})`:''}.`,chk:()=>a*a+b*b===c*c};
});
TLN10i('t10i-8-force','VD',[8],r=>{
  const F1=r.int(3,12)*10,F2=r.int(3,12)*10,ang=r.pick([60,90,120]),R=Math.sqrt(F1*F1+F2*F2+2*F1*F2*Math.cos(ang*RAD10));
  const t=r.chance(.5);
  if(t)return{kind:'tln',stem:`Hai lực ${vc(I('F'))}${sub(1)}, ${vc(I('F'))}${sub(2)} cùng tác động vào một vật, có cường độ lần lượt ${F1} N và ${F2} N, hai lực hợp với nhau một góc ${ang}${DEG}. Tính cường độ của hợp lực (đơn vị: N, làm tròn kết quả đến hàng đơn vị).`,ans:Math.round(R),unit:'N',
    sol:`Hợp lực là tổng hai vectơ lực; theo quy tắc hình bình hành và định lí côsin: F = ${rt(`${F1}² + ${F2}² + 2·${F1}·${F2}·cos ${ang}°`)} ≈ ${fmt(Math.round(R))} (N).`,chk:()=>Math.abs(Math.round(R)-R)<0.5};
  const vb=r.int(8,20),vn=r.int(2,6),s=Math.sqrt(vb*vb+vn*vn);
  return{kind:'tln',stem:`Một con thuyền đi thẳng sang bờ bên kia, theo hướng vuông góc với bờ sông, với vận tốc ${vb} km/h (so với dòng nước). Dòng nước chảy song song với bờ với vận tốc ${vn} km/h. Tính độ lớn vận tốc thực của con thuyền (đơn vị: km/h, làm tròn kết quả đến hàng phần mười).`,ans:r1(s),unit:'km/h',
    sol:`Vận tốc thực là tổng của vận tốc thuyền và vận tốc dòng nước, hai vectơ vuông góc nên độ lớn bằng ${rt(`${vb}² + ${vn}²`)} = ${rt(vb*vb+vn*vn)} ≈ ${fmt(r1(s))} (km/h).`,chk:()=>s>vb};
});
DS10i('ds10i-8-eq','TH',[8],r=>{
  const a=r.int(2,9);
  return mkDS(r,{stem:`Cho tam giác đều ${I('ABC')} cạnh ${a}, ${I('M')} là trung điểm của ${I('BC')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${Vv('AB')} + ${Vv('BC')} = ${Vv('AC')}.`,f:`${Vv('AB')} + ${Vv('BC')} = ${Vv('CA')}.`,why:`Quy tắc ba điểm.`},
    {t:`|${Vv('AB')} ${MINUS} ${Vv('AC')}| = ${a}.`,f:`|${Vv('AB')} ${MINUS} ${Vv('AC')}| = ${2*a}.`,why:`${Vv('AB')} − ${Vv('AC')} = ${Vv('CB')}, độ dài bằng ${a}.`},
    {t:`|${Vv('AB')} + ${Vv('AC')}| = ${a}${rt(3)}.`,f:`|${Vv('AB')} + ${Vv('AC')}| = ${2*a}.`,why:`${Vv('AB')} + ${Vv('AC')} = 2${Vv('AM')}, AM = ${fr(`${a}${rt(3)}`,2)} nên độ dài bằng ${a}${rt(3)}.`},
    {t:`${Vv('MB')} + ${Vv('MC')} = ${V0}.`,f:`${Vv('MB')} = ${Vv('MC')}.`,why:`M là trung điểm của BC.`}],chk:()=>true});
});
TL10i('tl10i-8-prove','TH','b',[8],r=>{
  const [A,B,C,D]=r.pick([['A','B','C','D'],['M','N','P','Q']]),t=r.chance(.5);
  const e1=t?`${Vv(A+B)} + ${Vv(C+D)} = ${Vv(A+D)} + ${Vv(C+B)}`:`${Vv(A+C)} + ${Vv(B+D)} = ${Vv(A+D)} + ${Vv(B+C)}`;
  const s1=t?`${Vv(A+B)} + ${Vv(C+D)} = (${Vv(A+D)} + ${Vv(D+B)}) + (${Vv(C+B)} + ${Vv(B+D)}) = ${Vv(A+D)} + ${Vv(C+B)} + (${Vv(D+B)} + ${Vv(B+D)})`:`${Vv(A+C)} + ${Vv(B+D)} = (${Vv(A+D)} + ${Vv(D+C)}) + (${Vv(B+C)} + ${Vv(C+D)}) = ${Vv(A+D)} + ${Vv(B+C)} + (${Vv(D+C)} + ${Vv(C+D)})`;
  return{kind:'tl',title:'Chứng minh đẳng thức vectơ',parts:[
    {pts:.5,html:`Cho bốn điểm ${I(A)}, ${I(B)}, ${I(C)}, ${I(D)}. Chứng minh rằng ${e1}.`},
    {pts:.5,html:`Cho hình bình hành ${I(A+B+C+D)} có tâm ${I('O')}. Chứng minh rằng ${Vv('O'+A)} + ${Vv('O'+B)} + ${Vv('O'+C)} + ${Vv('O'+D)} = ${V0}.`}],
    sol:[ptxt([[s1+'.',.25],[`Tổng trong ngoặc cuối bằng ${V0}, suy ra điều phải chứng minh.`,.25]]),ptxt([[`O là trung điểm của ${A+C} và ${B+D} nên ${Vv('O'+A)} + ${Vv('O'+C)} = ${V0}, ${Vv('O'+B)} + ${Vv('O'+D)} = ${V0}.`,.25],[`Cộng lại được điều phải chứng minh.`,.25]])],chk:()=>true};
});
TL10i('tl10i-8-boat','VD','c',[8],r=>{
  const vb=r.int(8,20),vn=r.int(2,6),d=r.int(2,8)/10,s=Math.sqrt(vb*vb+vn*vn),tm=d/vb,drift=vn*tm;
  return{kind:'tl',title:'Tổng hai vectơ trong thực tế',parts:[
    {pts:.5,html:`Một con thuyền xuất phát từ điểm ${I('A')} trên bờ sông, hướng mũi thuyền vuông góc với bờ và chạy với vận tốc ${vb} km/h so với dòng nước. Dòng nước chảy song song với bờ với vận tốc ${vn} km/h. Tính độ lớn vận tốc thực của thuyền (làm tròn đến hàng phần mười của km/h).`},
    {pts:.5,html:`Biết sông rộng ${fmt(d)} km. Hỏi thuyền cập bờ bên kia tại điểm cách điểm đối diện với ${I('A')} bao nhiêu mét (làm tròn đến hàng đơn vị)?`}],
    sol:[ptxt([[`Vận tốc thực ${vc(I('v'))} = ${vc(I('v'))}${sub('t')} + ${vc(I('v'))}${sub('n')}, hai vectơ vuông góc.`,.25],[`|${vc(I('v'))}| = ${rt(`${vb}² + ${vn}²`)} ≈ ${fmt(r1(s))} (km/h).`,.25]]),
      ptxt([[`Thời gian sang sông: t = ${fmt(d)} : ${vb} (giờ) (thành phần vận tốc vuông góc với bờ là ${vb} km/h).`,.25],[`Quãng đường trôi theo dòng nước: ${vn}·t ≈ ${fmt(Math.round(drift*1000))} m.`,.25]])],chk:()=>drift>0};
});

/* ======================= Bài 9: Tích của một vectơ với một số ======================= */
N10i('k10i-9-k','NB',[9],r=>{
  const k=r.nz(-5,5),a=r.int(1,6);if(Math.abs(k)===1)return null;
  return mkTxt(r,{stem:`Cho vectơ ${vc(I('a'))} ≠ ${V0} có |${vc(I('a'))}| = ${a}. Khẳng định nào sau đây đúng về vectơ ${vc(I('b'))} = ${sg(k)}${vc(I('a'))}?`,correct:`${vc(I('b'))} ${k>0?'cùng':'ngược'} hướng với ${vc(I('a'))} và |${vc(I('b'))}| = ${Math.abs(k)*a}.`,
    wrongs:[`${vc(I('b'))} ${k>0?'ngược':'cùng'} hướng với ${vc(I('a'))} và |${vc(I('b'))}| = ${Math.abs(k)*a}.`,`${vc(I('b'))} ${k>0?'cùng':'ngược'} hướng với ${vc(I('a'))} và |${vc(I('b'))}| = ${Math.abs(k)+a}.`,`${vc(I('b'))} ${k>0?'ngược':'cùng'} hướng với ${vc(I('a'))} và |${vc(I('b'))}| = ${sg(k*a)}.`],
    sol:`k${vc(I('a'))} cùng hướng với ${vc(I('a'))} nếu k &gt; 0, ngược hướng nếu k &lt; 0, và |k${vc(I('a'))}| = |k|·|${vc(I('a'))}| = ${Math.abs(k)}·${a} = ${Math.abs(k)*a}.`,chk:()=>true});
});
N10i('k10i-9-G','TH',[9],r=>{
  const t=r.int(0,2);
  if(t===0)return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} có trọng tâm ${I('G')}. Với mọi điểm ${I('M')}, khẳng định nào sau đây đúng?`,correct:`${Vv('MA')} + ${Vv('MB')} + ${Vv('MC')} = 3${Vv('MG')}`,wrongs:[`${Vv('MA')} + ${Vv('MB')} + ${Vv('MC')} = ${Vv('MG')}`,`${Vv('MA')} + ${Vv('MB')} + ${Vv('MC')} = 2${Vv('MG')}`,`${Vv('MA')} + ${Vv('MB')} + ${Vv('MC')} = ${V0}`],sol:`${Vv('MA')} + ${Vv('MB')} + ${Vv('MC')} = 3${Vv('MG')} + (${Vv('GA')} + ${Vv('GB')} + ${Vv('GC')}) = 3${Vv('MG')}.`,chk:()=>true});
  if(t===1)return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} có ${I('M')} là trung điểm của ${I('BC')}. Khẳng định nào sau đây đúng?`,correct:`${Vv('AB')} + ${Vv('AC')} = 2${Vv('AM')}`,wrongs:[`${Vv('AB')} + ${Vv('AC')} = ${Vv('AM')}`,`${Vv('AB')} + ${Vv('AC')} = ${fr(1,2)}${Vv('AM')}`,`${Vv('AB')} + ${Vv('AC')} = 2${Vv('MA')}`],sol:`M là trung điểm BC nên ${Vv('AB')} + ${Vv('AC')} = 2${Vv('AM')}.`,chk:()=>true});
  return mkTxt(r,{stem:`Cho tam giác ${I('ABC')} có trọng tâm ${I('G')} và ${I('M')} là trung điểm của ${I('BC')}. Khẳng định nào sau đây đúng?`,correct:`${Vv('AG')} = ${fr(2,3)}${Vv('AM')}`,wrongs:[`${Vv('AG')} = ${fr(1,3)}${Vv('AM')}`,`${Vv('GM')} = ${fr(1,2)}${Vv('AM')}`,`${Vv('AM')} = 3${Vv('GM')}`.replace('3','2')],sol:`G nằm trên trung tuyến AM và AG = ${fr(2,3)}AM, cùng hướng: ${Vv('AG')} = ${fr(2,3)}${Vv('AM')}.`,chk:()=>true});
});
TLN10i('t10i-9-coef','VD',[9],r=>{
  for(;;){const q=r.pick([2,3,4,5]),p=r.int(1,q-1),t=r.pick([2,3,4,5]),s=r.int(1,t-1),x=Q(-p,q),y=Q(s,t),sum=qadd(x,y),v=qv(sum);
    if(!isInt(v*100))continue;
    return{kind:'tln',stem:`Cho tam giác ${I('ABC')}. Điểm ${I('M')} thuộc cạnh ${I('AB')} sao cho ${I('AM')} = ${fr(p,q)}${I('AB')}, điểm ${I('N')} thuộc cạnh ${I('AC')} sao cho ${I('AN')} = ${fr(s,t)}${I('AC')}. Biết ${Vv('MN')} = ${I('x')}${Vv('AB')} + ${I('y')}${Vv('AC')}. Tính ${I('x')} + ${I('y')} (làm tròn kết quả đến hàng phần trăm nếu cần).`,ans:v,unit:'',
      sol:`${Vv('MN')} = ${Vv('AN')} − ${Vv('AM')} = ${fr(s,t)}${Vv('AC')} − ${fr(p,q)}${Vv('AB')}, nên x = ${qh(x)}, y = ${qh(y)}; x + y = ${qh(sum)} = ${fmt(v)}.`,chk:()=>near(-p/q+s/t,v)}}
});
TLN10i('t10i-9-len','TH',[9],r=>{
  const [a,b,c]=r.pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),k=r.pick([1,2,3]),t=r.chance(.5);
  if(t)return{kind:'tln',stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${a}, ${I('AC')} = ${b}. Tính độ dài của vectơ ${Vv('AB')} + ${Vv('AC')}.`,ans:c,unit:'',sol:`Gọi M là trung điểm BC: ${Vv('AB')} + ${Vv('AC')} = 2${Vv('AM')}, mà AM = ${fr('BC',2)} nên độ dài bằng BC = ${rt(`${a}² + ${b}²`)} = ${c}.`,chk:()=>a*a+b*b===c*c};
  const L=r2(a*Math.sqrt(k*k+1));
  return{kind:'tln',stem:`Cho hình vuông ${I('ABCD')} cạnh ${a}. Tính độ dài của vectơ ${k+1}${Vv('AB')} ${MINUS} ${k===1?'':k}${Vv('AC')} (làm tròn kết quả đến hàng phần trăm).`,ans:L,unit:'',
    sol:`${k+1}${Vv('AB')} − ${k===1?'':k}${Vv('AC')} = ${k+1}${Vv('AB')} − ${k===1?'':k}(${Vv('AB')} + ${Vv('AD')}) = ${Vv('AB')} − ${k===1?'':k}${Vv('AD')}; hai vectơ ${Vv('AB')}, ${Vv('AD')} vuông góc nên độ dài bằng ${rt(`${a}² + ${k===1?'':k*k+'·'}${a}²`)} = ${a}${rt(k*k+1)} ≈ ${fmt(L)}.`,chk:()=>near(L,r2(Math.hypot(a,k*a)))};
});
DS10i('ds10i-9-tri','TH',[9],r=>{
  const k=r.pick([2,3]);
  return mkDS(r,{stem:`Cho tam giác ${I('ABC')} có trọng tâm ${I('G')}, ${I('M')} là trung điểm của ${I('BC')} và ${I('I')} là trung điểm của ${I('AM')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${Vv('AB')} + ${Vv('AC')} = 2${Vv('AM')}.`,f:`${Vv('AB')} + ${Vv('AC')} = ${Vv('AM')}.`,why:`M là trung điểm của BC.`},
    {t:`${Vv('GA')} = ${MINUS}2${Vv('GM')}.`,f:`${Vv('GA')} = 2${Vv('GM')}.`,why:`GA = 2GM và hai vectơ ngược hướng.`},
    {t:`${Vv('AI')} = ${fr(1,4)}${Vv('AB')} + ${fr(1,4)}${Vv('AC')}.`,f:`${Vv('AI')} = ${fr(1,2)}${Vv('AB')} + ${fr(1,2)}${Vv('AC')}.`,why:`${Vv('AI')} = ${fr(1,2)}${Vv('AM')} = ${fr(1,4)}(${Vv('AB')} + ${Vv('AC')}).`},
    {t:`2${Vv('IA')} + ${Vv('IB')} + ${Vv('IC')} = ${V0}.`,f:`${Vv('IA')} + ${Vv('IB')} + ${Vv('IC')} = ${V0}.`,why:`${Vv('IB')} + ${Vv('IC')} = 2${Vv('IM')} = −2${Vv('IA')}.`}],chk:()=>k>1});
});
TL10i('tl10i-9-col','VD','b',[9],r=>{
  const p=r.int(1,3),q=r.int(1,3);/* BM = (p/q)·MC: AM = q/(p+q) AB + p/(p+q) AC */
  const u=Q(q,p+q),v=Q(p,p+q),[m,n]=r.pick([[Q(3,4),Q(3,5)],[Q(3,5),Q(3,4)],[Q(2,3),Q(2,3)]]),k=Q(m[1],3*m[0]);
  const ng=[qsub(Q(1,3),n),Q(1,3)],np=[Q(-n[0],n[1]),m];
  return{kind:'tl',title:'Phân tích vectơ, ba điểm thẳng hàng',parts:[
    {pts:.5,html:`Cho tam giác ${I('ABC')}. Điểm ${I('M')} thuộc đoạn ${I('BC')} sao cho ${q===1?'':q}${I('BM')} = ${p===1?'':p}${I('MC')}. Biểu thị vectơ ${Vv('AM')} theo hai vectơ ${Vv('AB')} và ${Vv('AC')}.`},
    {pts:.5,html:`Gọi ${I('G')} là trọng tâm tam giác ${I('ABC')}, ${I('N')} và ${I('P')} là các điểm thoả mãn ${Vv('AN')} = ${kvH(n,Vv('AB'))}, ${Vv('AP')} = ${kvH(m,Vv('AC'))}. Chứng minh ba điểm ${I('N')}, ${I('G')}, ${I('P')} thẳng hàng.`}],
    sol:[ptxt([[`${Vv('BM')} = ${kvH(v,Vv('BC'))} = ${kvH(v,'')}(${Vv('AC')} − ${Vv('AB')}).`,.25],[`${Vv('AM')} = ${Vv('AB')} + ${Vv('BM')} = ${kvH(u,Vv('AB'))} + ${kvH(v,Vv('AC'))}.`,.25]]),
      ptxt([[`${Vv('NG')} = ${Vv('AG')} − ${Vv('AN')} = ${fr(1,3)}(${Vv('AB')} + ${Vv('AC')}) − ${kvH(n,Vv('AB'))} = ${kvH(ng[0],Vv('AB'))} + ${fr(1,3)}${Vv('AC')}; ${Vv('NP')} = ${Vv('AP')} − ${Vv('AN')} = ${kvH(np[0],Vv('AB'))} + ${kvH(m,Vv('AC'))}.`,.25],[`Suy ra ${Vv('NG')} = ${kvH(k,Vv('NP'))}, nên N, G, P thẳng hàng.`,.25]])],
    chk:()=>qeq(qmul(k,np[0]),ng[0])&&qeq(qmul(k,np[1]),ng[1])};
});

/* ======================= Bài 10: Vectơ trong mặt phẳng toạ độ ======================= */
TLN10i('t10i-10-G','NB',[10],r=>{
  for(;;){const P=ptsR(r,3,-7,7),sx=P[0][0]+P[1][0]+P[2][0],sy=P[0][1]+P[1][1]+P[2][1];if(sx%3||sy%3)continue;if((P[1][0]-P[0][0])*(P[2][1]-P[0][1])===(P[1][1]-P[0][1])*(P[2][0]-P[0][0]))continue;
    const g=[sx/3,sy/3];
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${PT('A',P[0])}, ${PT('B',P[1])}, ${PT('C',P[2])}. Gọi ${I('G')}(${I('a')}; ${I('b')}) là trọng tâm của tam giác ${I('ABC')}. Tính ${I('a')} + ${I('b')}.`,ans:g[0]+g[1],unit:'',
      sol:`a = ${fr(`${sg(P[0][0])} + ${sg(P[1][0])} + ${sg(P[2][0])}`.replace(/\+ −/g,'− '),3)} = ${sg(g[0])}, b = ${fr(`${sg(P[0][1])} + ${sg(P[1][1])} + ${sg(P[2][1])}`.replace(/\+ −/g,'− '),3)} = ${sg(g[1])}. Vậy a + b = ${sg(g[0]+g[1])}.`,chk:()=>true}}
});
N10i('k10i-10-col','TH',[10],r=>{
  for(;;){const A=[r.int(-5,5),r.int(-5,5)],d=[r.nz(-3,3),r.nz(-3,3)],k=r.nz(-2,3),B=[A[0]+d[0],A[1]+d[1]],C=[A[0]+k*d[0],A[1]+k*d[1]];if(k===1)continue;
    const ask=r.chance(.5),m=ask?C[0]:C[1],Ch=ask?`${I('C')}(${I('m')}; ${sg(C[1])})`:`${I('C')}(${sg(C[0])}; ${I('m')})`;
    return mkNum(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho ba điểm ${PT('A',A)}, ${PT('B',B)} và ${Ch}. Giá trị của ${I('m')} để ba điểm ${I('A')}, ${I('B')}, ${I('C')} thẳng hàng là`,correct:m,ok:()=>true,cands:[m+d[0],m-d[1],-m,m+2],
      sol:`${Vv('AB')} = (${d.map(sg).join('; ')}), ${Vv('AC')} = ${ask?`(m ${pm(sg(A[0]))}; ${sg(C[1]-A[1])})`:`(${sg(C[0]-A[0])}; m ${pm(sg(A[1]))})`}. A, B, C thẳng hàng ⇔ ${Vv('AC')} cùng phương ${Vv('AB')} ⇔ ${Vv('AC')} = ${k===-1?MINUS:sg(k)}${Vv('AB')} ⇔ m = ${sg(m)}.`,chk:()=>{const v=ask?[m-A[0],C[1]-A[1]]:[C[0]-A[0],m-A[1]];return v[0]*d[1]-v[1]*d[0]===0}})}
});
DS10i('ds10i-10-tri','TH',[10],r=>{
  for(;;){const P=ptsR(r,3,-6,6),[A,B,C]=P;if((B[0]-A[0])*(C[1]-A[1])===(B[1]-A[1])*(C[0]-A[0]))continue;
    const M=[(B[0]+C[0])/2,(B[1]+C[1])/2];if(!isInt(M[0])||!isInt(M[1]))continue;const D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1]],u=[B[0]-A[0],B[1]-A[1]],w=[2*u[0]-(C[0]-A[0]),2*u[1]-(C[1]-A[1])];
    return mkDS(r,{stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho ba điểm ${PT('A',A)}, ${PT('B',B)}, ${PT('C',C)}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`${Vv('AB')} = ${cV(u)}.`,f:`${Vv('AB')} = ${cV([-u[0],-u[1]])}.`,why:`${Vv('AB')} = (x_B − x_A; y_B − y_A) = ${cV(u)}.`},
      {t:`Trung điểm của đoạn ${I('BC')} là ${PT('M',M)}.`,f:`Trung điểm của đoạn ${I('BC')} là ${PT('M',[M[0]+1,M[1]])}.`,why:`M = (${fr(`${sg(B[0])} + ${sg(C[0])}`,2)}; ${fr(`${sg(B[1])} + ${sg(C[1])}`,2)}).`},
      {t:`Tứ giác ${I('ABCD')} là hình bình hành khi ${PT('D',D)}.`,f:`Tứ giác ${I('ABCD')} là hình bình hành khi ${PT('D',[B[0]+C[0]-A[0],B[1]+C[1]-A[1]])}.`,why:`ABCD là hình bình hành ⇔ ${Vv('AD')} = ${Vv('BC')} ⇔ D = ${cV(D)}.`},
      {t:`2${Vv('AB')} ${MINUS} ${Vv('AC')} = ${cV(w)}.`,f:`2${Vv('AB')} ${MINUS} ${Vv('AC')} = ${cV([w[0]+1,w[1]])}.`,why:`2${Vv('AB')} = ${cV([2*u[0],2*u[1]])}, ${Vv('AC')} = ${cV([C[0]-A[0],C[1]-A[1]])}.`}],chk:()=>true})}
});
TLN10i('t10i-10-move','VD',[10],r=>{
  const A=[r.int(-20,20),r.int(-20,20)],v=[r.nz(-8,8)*5,r.nz(-8,8)*5],t=r.int(2,5),B=[A[0]+t*v[0],A[1]+t*v[1]];
  return{kind:'tln',stem:`Trên màn hình ra-đa của một trạm điều khiển (coi như mặt phẳng toạ độ ${I('Oxy')}, đơn vị trên các trục là kilômét), một máy bay chuyển động thẳng đều từ vị trí ${PT('A',A)} với vectơ vận tốc ${vc(I('v'))} = ${cV(v)} (mỗi giờ). Sau ${t} giờ, máy bay ở vị trí ${I('B')}(${I('a')}; ${I('b')}). Tính ${I('a')} + ${I('b')}.`,ans:B[0]+B[1],unit:'',
    sol:`${Vv('AB')} = ${t}${vc(I('v'))} = ${cV([t*v[0],t*v[1]])}, nên B = ${cV(B)} và a + b = ${sg(B[0]+B[1])}.`,chk:()=>true};
});

/* ======================= Bài 11: Tích vô hướng của hai vectơ ======================= */
TLN10i('t10i-11-angle','TH',[11],r=>{
  for(;;){const u=[r.nz(-4,4),r.nz(-4,4)],ang=r.pick([0,45,90,135,180]),k=r.pick([1,2,3]);
    const v=ang===0?[k*u[0],k*u[1]]:ang===45?[u[0]-u[1],u[0]+u[1]]:ang===90?[-k*u[1],k*u[0]]:ang===135?[-u[0]-u[1],u[0]-u[1]]:[-k*u[0],-k*u[1]];
    if(v.some(x=>Math.abs(x)>9))continue;const dot=u[0]*v[0]+u[1]*v[1],cs=dot/Math.hypot(...u)/Math.hypot(...v);
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho hai vectơ ${vc(I('u'))} = ${cV(u)} và ${vc(I('v'))} = ${cV(v)}. Tính số đo góc giữa hai vectơ ${vc(I('u'))} và ${vc(I('v'))} (đơn vị: độ).`,ans:ang,unit:'°',
      sol:`cos(${vc(I('u'))}, ${vc(I('v'))}) = ${fr(`${vc(I('u'))} · ${vc(I('v'))}`,`|${vc(I('u'))}|·|${vc(I('v'))}|`)} = ${fr(sg(dot),`${rt(u[0]*u[0]+u[1]*u[1])}·${rt(v[0]*v[0]+v[1]*v[1])}`)}${[0,180].includes(ang)?` = ${ang?MINUS:''}1`:ang===90?' = 0':` = ${ang===135?MINUS:''}${fr(rt(2),2)}`}. Góc bằng ${ang}°.`,chk:()=>near(cs,Math.cos(ang*RAD10),1e-9)}}
});
N10i('k10i-11-norm','VD',[11],r=>{
  const a=r.int(1,6),b=r.int(1,6),ang=r.pick([60,120,90]),c=ang===60?Q(1,2):ang===120?Q(-1,2):Q(0),t=r.chance(.5);
  const s2=a*a+b*b+(t?1:-1)*2*a*b*qv(c);
  const sqh=n=>{const k=sqH(n);return k};
  return mkTxt(r,{stem:`Cho hai vectơ ${vc(I('a'))}, ${vc(I('b'))} có |${vc(I('a'))}| = ${a}, |${vc(I('b'))}| = ${b} và góc giữa hai vectơ bằng ${ang}${DEG}. Độ dài của vectơ ${vc(I('a'))} ${t?'+':MINUS} ${vc(I('b'))} bằng`,correct:sqh(s2),
    wrongs:uniqBy([sqh(a*a+b*b-(t?1:-1)*2*a*b*qv(c)),sqh(a*a+b*b),String(a+b),sqh(a*a+b*b+(t?1:-1)*a*b*qv(c)*4)].filter(x=>x!==sqh(s2)),x=>x).concat([String(Math.abs(a-b)+1),String(a*b)]),
    sol:`|${vc(I('a'))} ${t?'+':'−'} ${vc(I('b'))}|² = |${vc(I('a'))}|² + |${vc(I('b'))}|² ${t?'+':'−'} 2${vc(I('a'))}·${vc(I('b'))} = ${a*a} + ${b*b} ${t?'+':'−'} 2·${a}·${b}·cos ${ang}° = ${s2}. Vậy độ dài bằng ${sqh(s2)}.`,chk:()=>s2>0});
});
TLN10i('t10i-11-coord','TH',[11],r=>{
  for(;;){const P=ptsR(r,3,-6,6),[A,B,C]=P,u=[B[0]-A[0],B[1]-A[1]],v=[C[0]-A[0],C[1]-A[1]],ask=r.int(0,1);if(u[0]*v[1]===u[1]*v[0])continue;
    if(ask===0){const d=u[0]*v[0]+u[1]*v[1];if(d!==0)continue;const w=[C[0]-B[0],C[1]-B[1]],S=Math.abs(u[0]*v[1]-u[1]*v[0])/2;
      return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho ba điểm ${PT('A',A)}, ${PT('B',B)}, ${PT('C',C)}. Chứng tỏ tam giác ${I('ABC')} vuông tại ${I('A')} và tính diện tích của tam giác ${I('ABC')}.`,ans:S,unit:'',
        sol:`${Vv('AB')} = ${cV(u)}, ${Vv('AC')} = ${cV(v)}, ${Vv('AB')}·${Vv('AC')} = 0 nên tam giác vuông tại A. S = ½·AB·AC = ½·${rt(u[0]**2+u[1]**2)}·${rt(v[0]**2+v[1]**2)} = ${fmt(S)}.`,chk:()=>near(S*2,Math.hypot(...u)*Math.hypot(...v))&&w.length===2}}
    const H=[r.int(-5,5),0];/* tìm điểm M trên Ox để MA ⊥ MB */
    const d=u[0]*v[0]+u[1]*v[1];
    return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho ba điểm ${PT('A',A)}, ${PT('B',B)}, ${PT('C',C)}. Tính ${Vv('AB')} · ${Vv('AC')} + ${Vv('BA')} · ${Vv('BC')}.`,ans:d+(-u[0])*(C[0]-B[0])+(-u[1])*(C[1]-B[1]),unit:'',
      sol:`${Vv('AB')}·${Vv('AC')} + ${Vv('BA')}·${Vv('BC')} = ${Vv('AB')}·(${Vv('AC')} − ${Vv('BC')}) = ${Vv('AB')}·${Vv('AB')} = AB² = ${u[0]**2+u[1]**2}.`,chk:()=>d+(-u[0])*(C[0]-B[0])+(-u[1])*(C[1]-B[1])===u[0]**2+u[1]**2&&H.length===2}}
});
DS10i('ds10i-11-mag','TH',[11],r=>{
  const a=r.int(2,6),b=r.int(2,6),ang=r.pick([60,120]),c=ang===60?.5:-.5,d=a*b*c;
  return mkDS(r,{stem:`Cho hai vectơ ${vc(I('a'))}, ${vc(I('b'))} có |${vc(I('a'))}| = ${a}, |${vc(I('b'))}| = ${b} và góc giữa chúng bằng ${ang}${DEG}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${vc(I('a'))} · ${vc(I('b'))} = ${fmt(d)}.`,f:`${vc(I('a'))} · ${vc(I('b'))} = ${fmt(-d)}.`,why:`${vc(I('a'))}·${vc(I('b'))} = ${a}·${b}·cos ${ang}° = ${fmt(d)}.`},
    {t:`(${vc(I('a'))} + ${vc(I('b'))}) · (${vc(I('a'))} ${MINUS} ${vc(I('b'))}) = ${a*a-b*b}.`,f:`(${vc(I('a'))} + ${vc(I('b'))}) · (${vc(I('a'))} ${MINUS} ${vc(I('b'))}) = ${a*a+b*b}.`,why:`Bằng |${vc(I('a'))}|² − |${vc(I('b'))}|² = ${a*a} − ${b*b}.`},
    {t:`|${vc(I('a'))} + ${vc(I('b'))}|${sup(2)} = ${fmt(a*a+b*b+2*d)}.`,f:`|${vc(I('a'))} + ${vc(I('b'))}|${sup(2)} = ${a*a+b*b}.`,why:`|${vc(I('a'))} + ${vc(I('b'))}|² = ${a*a} + ${b*b} + 2·(${fmt(d)}).`},
    {t:`Hai vectơ ${vc(I('a'))} và ${vc(I('b'))} không vuông góc với nhau.`,f:`Hai vectơ ${vc(I('a'))} và ${vc(I('b'))} vuông góc với nhau.`,why:`${vc(I('a'))}·${vc(I('b'))} ≠ 0.`}],chk:()=>a*a!==b*b||true});
});
N10i('k10i-11-sq','TH',[11],r=>{
  const a=r.int(2,8),t=r.int(0,2);
  const C3=[[`${Vv('AB')} · ${Vv('AC')}`,a*a,`AC = ${a}${rt(2)}, góc giữa ${Vv('AB')} và ${Vv('AC')} bằng 45°: ${a}·${a}${rt(2)}·${fr(rt(2),2)} = ${a*a}.`],
    [`${Vv('AC')} · ${Vv('BD')}`,0,`Hai đường chéo của hình vuông vuông góc nên tích vô hướng bằng 0.`],
    [`${Vv('AB')} · ${Vv('CD')}`,-a*a,`${Vv('CD')} = −${Vv('AB')} nên tích bằng −AB² = ${sg(-a*a)}.`]][t];
  return mkNum(r,{stem:`Cho hình vuông ${I('ABCD')} cạnh ${a}. Tích vô hướng ${C3[0]} bằng`,correct:C3[1],ok:()=>true,cands:[a*a,-a*a,0,2*a*a,a,a*a/2].filter(x=>x!==C3[1]),sol:C3[2],chk:()=>true});
});
TL10i('tl10i-11-work','VD','c',[11],r=>{
  const F=r.int(5,30)*10,d=r.int(5,40),a=r.pick([30,45,60]),W=F*d*Math.cos(a*RAD10),F2=F*Math.sin(a*RAD10);
  return{kind:'tl',title:'Ứng dụng tích vô hướng: công của lực',parts:[
    {pts:.5,html:`Một người kéo một chiếc xe goòng di chuyển thẳng một đoạn ${d} m bằng một lực ${vc(I('F'))} có độ lớn ${F} N, hướng của lực tạo với hướng di chuyển một góc ${a}${DEG}. Tính công ${I('A')} = ${vc(I('F'))} · ${vc(I('d'))} sinh bởi lực ${vc(I('F'))} (làm tròn đến hàng đơn vị của J), trong đó ${vc(I('d'))} là vectơ độ dời.`},
    {pts:.5,html:`Phân tích ${vc(I('F'))} = ${vc(I('F'))}${sub(1)} + ${vc(I('F'))}${sub(2)} với ${vc(I('F'))}${sub(1)} cùng phương với ${vc(I('d'))} và ${vc(I('F'))}${sub(2)} vuông góc với ${vc(I('d'))}. Tính độ lớn của ${vc(I('F'))}${sub(2)} (làm tròn đến hàng phần mười) và giải thích vì sao ${vc(I('F'))}${sub(2)} không sinh công.`}],
    sol:[ptxt([[`A = |${vc(I('F'))}|·|${vc(I('d'))}|·cos ${a}° = ${F}·${d}·cos ${a}°.`,.25],[`A ≈ ${fmt(Math.round(W))} (J).`,.25]]),ptxt([[`|${vc(I('F'))}${sub(2)}| = F·sin ${a}° ≈ ${fmt(r1(F2))} (N).`,.25],[`${vc(I('F'))}${sub(2)} ⊥ ${vc(I('d'))} nên ${vc(I('F'))}${sub(2)}·${vc(I('d'))} = 0: không sinh công.`,.25]])],chk:()=>W>0};
});

/* ======================= Bài 12: Số gần đúng và sai số ======================= */
const hang10=u=>({1:'đơn vị',10:'chục',100:'trăm',1000:'nghìn',10000:'chục nghìn',100000:'trăm nghìn',1000000:'triệu',0.1:'phần mười',0.01:'phần trăm',0.001:'phần nghìn',0.0001:'phần chục nghìn'})[+u.toPrecision(3)]||fmt(u);
const dRound10=(v,d)=>{/* quy tròn a theo độ chính xác d: đến hàng lớn hơn một đơn vị so với hàng của d */const e=Math.floor(Math.log10(d)+1e-9)+1,u=10**e;return{u,val:Math.round(+(v/u).toFixed(6))*u}/* toFixed: 3590,45 : 0,1 trong máy là 35904,4999… nên từng quy tròn thành 3590,4 */};
/* 12/2026: viết a bằng dec10 (fmt làm tròn 3,142 thành 3,14 nên đề ghi 3,14 mà lời giải tính với 3,142) */
DS10i('ds10i-12-pi','TH',[12],r=>{
  const P=r.pick([[3.14,0.002],[3.1,0.05],[3.142,0.0005]]),[a,d]=P,ea=Math.abs(Math.PI-a);
  return mkDS(r,{stem:`Lấy ${dec10(a)} làm giá trị gần đúng của số π (biết 3,1415 &lt; π &lt; 3,1416). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Sai số tuyệt đối Δ = |π ${MINUS} ${dec10(a)}| không vượt quá ${dec10(d)}.`,f:`Sai số tuyệt đối Δ = |π ${MINUS} ${dec10(a)}| lớn hơn ${dec10(d)}.`,why:`Δ ≈ ${dec10(r2(ea*10000)/10000)} ≤ ${dec10(d)}.`},
    {t:`Có thể viết π = ${dec10(a)} ± ${dec10(d)}.`,f:`Có thể viết π = ${dec10(a)} ± ${dec10(d/10)}.`,why:`Δ ≤ ${dec10(d)} nhưng Δ &gt; ${dec10(d/10)}.`},
    {t:`Sai số tương đối của ${dec10(a)} không vượt quá ${dec10(r2(d/a*100*1000)/1000)}%.`,f:`Sai số tương đối của ${dec10(a)} không vượt quá ${dec10(r2(d/a*100*1000)/10000)}%.`,why:`δ ≤ ${fr(dec10(d),dec10(a))} ≈ ${dec10(r2(d/a*100*1000)/1000)}%.`},
    {t:`Số quy tròn của π đến hàng phần trăm là 3,14.`,f:`Số quy tròn của π đến hàng phần trăm là 3,15.`,why:`π ≈ 3,1415…, chữ số hàng phần nghìn là 1 &lt; 5.`}],chk:()=>ea<=d&&ea>d/10});
});
N10i('k10i-12-interval','TH',[12],r=>{
  const a=r.int(100,999)/10,d=r.pick([0.1,0.2,0.3,0.5]),lo=r2(a-d),hi=r2(a+d);
  return mkTxt(r,{stem:`Kết quả đo chiều dài một cây cầu được ghi là ${fmt(a)} m ± ${fmt(d)} m. Khẳng định nào sau đây đúng về chiều dài đúng ${I('l')} của cây cầu?`,correct:`${fmt(lo)} ≤ ${I('l')} ≤ ${fmt(hi)}`,wrongs:[`${fmt(a)} ≤ ${I('l')} ≤ ${fmt(hi)}`,`${fmt(r2(a-d/2))} ≤ ${I('l')} ≤ ${fmt(r2(a+d/2))}`,`${fmt(r2(a-2*d))} ≤ ${I('l')} ≤ ${fmt(r2(a+2*d))}`],
    sol:`a ± d nghĩa là a − d ≤ l ≤ a + d, tức ${fmt(lo)} ≤ l ≤ ${fmt(hi)}.`,chk:()=>true});
});
N10i('k10i-12-sqrt','NB',[12],r=>{
  for(;;){const n=r.pick([2,3,5,6,7,10,11,13]),k=r.pick([1,2,3]),v=Math.sqrt(n),c=Math.round(v*10**k)/10**k;if(Math.abs(v*10**k-Math.floor(v*10**k)-.5)<.02)continue;
    const H=x=>x.toFixed(k).replace('.',','),t=Math.trunc(v*10**k)/10**k;
    return mkTxt(r,{stem:`Biết ${rt(n)} = ${v.toFixed(6).replace('.',',')}… Số quy tròn của ${rt(n)} đến hàng ${['phần mười','phần trăm','phần nghìn'][k-1]} là`,correct:H(c),wrongs:[H(c===t?t+10**-k:t),H(c+10**-k),H(c-10**-k),(Math.round(v*10**(k+1))/10**(k+1)).toFixed(k+1).replace('.',',')],
      sol:`Chữ số ngay sau hàng ${['phần mười','phần trăm','phần nghìn'][k-1]} là ${Math.floor(v*10**(k+1))%10} ${Math.floor(v*10**(k+1))%10>=5?'≥ 5 nên cộng thêm 1 vào':'&lt; 5 nên giữ nguyên'} chữ số hàng quy tròn: ${H(c)}.`,chk:()=>near(c,Math.round(v*10**k)/10**k)})}
});
TLN10i('t10i-12-perim','VD',[12],r=>{
  const x=r.int(20,80),dx=r.pick([0.1,0.2,0.5]),y=r.int(10,40),dy=r.pick([0.1,0.2,0.3]),t=r.chance(.5);
  /* chiều dài luôn lớn hơn chiều rộng */
  const D=x===y?x+5:Math.max(x,y),R=Math.min(x,y);
  if(t)return{kind:'tln',stem:`Một mảnh vườn hình chữ nhật có chiều dài ${D} m ± ${fmt(dx)} m và chiều rộng ${R} m ± ${fmt(dy)} m. Sai số tuyệt đối của chu vi mảnh vườn (tính theo các số đo trên) không vượt quá bao nhiêu mét?`,ans:r2(2*(dx+dy)),unit:'m',
    sol:`Chu vi P = 2(x + y); chu vi đúng nằm giữa 2(${D} − ${fmt(dx)} + ${R} − ${fmt(dy)}) và 2(${D} + ${fmt(dx)} + ${R} + ${fmt(dy)}), nên sai số tuyệt đối không vượt quá 2(${fmt(dx)} + ${fmt(dy)}) = ${fmt(r2(2*(dx+dy)))} m.`,chk:()=>true};
  const a=x*10+r.int(1,9),d=r.pick([0.5,1,2]);
  return{kind:'tln',stem:`Một vận động viên chạy ${a} m hết thời gian được đo là ${y+40} giây ± ${fmt(d/10)} giây. Sai số tương đối của phép đo thời gian không vượt quá bao nhiêu phần trăm (làm tròn kết quả đến hàng phần trăm)?`,ans:r2(d/10/(y+40)*100),unit:'%',
    sol:`δ ≤ ${fr(fmt(d/10),y+40)} ≈ ${fmt(r2(d/10/(y+40)*100))}%.`,chk:()=>true};
});
TL10i('tl10i-12-err','TH','a',[12],r=>{
  const k=r.int(20,90),R=k/10,S=314*k*k/1e4,S0=Math.round(314*k*k/100)/100,Sl=31415*k*k/1e6,Su=31416*k*k/1e6;
  /* sai số so với số đã ghi ở ý a (S0, đã làm tròn đến hàng phần trăm), không phải so với 3,14R² */
  const d=Math.round(Math.max(S0-Sl,Su-S0)*1e6)/1e6,dU=Math.ceil(d*1000-1e-6)/1000,s2=S0.toFixed(2).replace('.',',');
  return{kind:'tl',title:'Số gần đúng và sai số',parts:[
    {pts:.5,html:`Một hình tròn có bán kính ${I('R')} = ${fmt(R)} cm. Lấy π ≈ 3,14, tính diện tích gần đúng ${I('S')} của hình tròn (làm tròn đến hàng phần trăm).`},
    {pts:.5,html:`Biết 3,1415 &lt; π &lt; 3,1416, hãy đánh giá sai số tuyệt đối của giá trị gần đúng vừa tìm (coi bán kính đo chính xác).`}],
    sol:[ptxt([[`S = πR² ≈ 3,14·${fmt(R)}² = ${fmtAns(S)}.`,.25],[Math.abs(S-S0)<1e-9?`Vậy S ≈ ${s2} (cm²).`:`Làm tròn đến hàng phần trăm: S ≈ ${s2} (cm²).`,.25]]),
      ptxt([[`Diện tích đúng S̄ = πR² thoả mãn 3,1415·${fmt(R)}² &lt; S̄ &lt; 3,1416·${fmt(R)}², tức là ${fmtAns(Sl)} &lt; S̄ &lt; ${fmtAns(Su)}.`,.25],[`Suy ra ${fmtAns(Sl-S0)} &lt; S̄ − ${s2} &lt; ${fmtAns(Su-S0)}. Vậy sai số tuyệt đối |S̄ − ${s2}| &lt; ${fmtAns(d)}${dU-d>1e-9?` &lt; ${fmtAns(dU)}`:''} (cm²).`,.25]])],chk:()=>Math.abs(Math.PI*R*R-S0)<d&&d<=dU+1e-9&&Math.abs(S-S0)<=.005+1e-9};
});
N10i('k10i-12-prec2','TH',[12],r=>{
  for(;;){const v=r.int(1000000,9999999)/r.pick([1,1000]),d=r.pick(v>10000?[150,300,2000]:[0.003,0.04,0.2]),R=dRound10(v,d),cH=fmt(R.val);
    const alt=[dRound10(v,d*10).val,Math.round(v/(R.u/10))*(R.u/10),Math.floor(v/R.u)*R.u===R.val?R.val+R.u:Math.floor(v/R.u)*R.u].map(fmt).map(s=>s.replace(/^−/,MINUS));
    const W=uniqBy(alt.filter(x=>x!==cH),x=>x);if(W.length<3)continue;
    return mkTxt(r,{stem:`Cho số gần đúng ${I('a')} = ${fmtAns(v).replace(/\B(?=(\d{3})+(?!\d))/g,' ')} với độ chính xác ${I('d')} = ${fmtAns(d)}. Số quy tròn của số ${I('a')} là`,correct:cH.replace(/\B(?=(\d{3})+(?!\d))/g,' '),wrongs:W.map(s=>s.replace(/\B(?=(\d{3})+(?!\d))/g,' ')),
      sol:`Chữ số khác 0 đầu tiên của độ chính xác d = ${fmtAns(d)} ở hàng ${hang10(R.u/10)}; ta quy tròn a đến hàng ${hang10(R.u)} (hàng lớn hơn một đơn vị): ${cH.replace(/\B(?=(\d{3})+(?!\d))/g,' ')}.`,chk:()=>R.u>d})}
});

/* ---------------- bổ sung Bài 7, 9, 12 ---------------- */
DS10i('ds10i-7-hex','TH',[7],r=>{
  const P=HEX10,d=(u,v)=>[P[v][0]-P[u][0],P[v][1]-P[u][1]],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  return mkDS(r,{stem:`Cho lục giác đều ${I('ABCDEF')} có tâm ${I('O')}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${Vv('OA')} = ${Vv('CB')}.`,f:`${Vv('OA')} = ${Vv('BC')}.`,why:`OABC là hình thoi nên ${Vv('OA')} = ${Vv('CB')}.`},
    {t:`Hai vectơ ${Vv('AB')} và ${Vv('ED')} cùng hướng.`,f:`Hai vectơ ${Vv('AB')} và ${Vv('DE')} cùng hướng.`,why:`AB ∥ ED, ABDE là hình chữ nhật nên ${Vv('AB')} = ${Vv('ED')}.`},
    {t:`|${Vv('AD')}| = 2|${Vv('AB')}|.`,f:`|${Vv('AD')}| = |${Vv('AB')}|.`,why:`AD là đường chéo chính, AD = 2·OA = 2AB.`},
    {t:`${Vv('OB')} và ${Vv('OE')} là hai vectơ đối nhau.`,f:`${Vv('OB')} = ${Vv('OE')}.`,why:`O là trung điểm của BE.`}],chk:()=>eq(d('O','A'),d('C','B'))&&eq(d('A','B'),d('E','D'))&&eq(d('O','B'),d('E','O'))});
});
N10i('k10i-7-qty','NB',[7],r=>{
  const VEC=['Lực tác dụng lên một vật','Vận tốc của một chiếc ô tô','Độ dời của một vật','Gia tốc của một vật'],SC=['Khối lượng của một vật','Nhiệt độ của một căn phòng','Thời gian chạy hết quãng đường 100 m','Diện tích của một mảnh vườn','Chiều dài của một cây cầu'];
  const want=r.chance(.5),c=r.pick(want?VEC:SC),w=r.shuffle(want?SC:VEC).slice(0,3);
  return mkTxt(r,{stem:`Đại lượng nào sau đây ${want?'được biểu diễn bởi vectơ (có hướng)':'<b>không</b> cần biểu diễn bởi vectơ (chỉ cần một số thực)'}?`,correct:c,wrongs:w,sol:`Các đại lượng có cả độ lớn và hướng (lực, vận tốc, độ dời, gia tốc) được biểu diễn bởi vectơ; khối lượng, nhiệt độ, thời gian, độ dài, diện tích chỉ cần một số thực.`,chk:()=>true});
});
TL10i('tl10i-7-rhomb','TH','b',[7],r=>{
  const a=r.int(2,9);
  return{kind:'tl',title:'Độ dài vectơ, hai vectơ bằng nhau',parts:[
    {pts:.5,html:`Cho hình thoi ${I('ABCD')} cạnh ${a} có ${ANG('BAD')} = 60${DEG}, ${I('O')} là giao điểm hai đường chéo. Tính độ dài các vectơ ${Vv('AC')} và ${Vv('BD')}.`},
    {pts:.5,html:`Chỉ ra các vectơ khác vectơ-không, có điểm đầu và điểm cuối là các điểm ${I('A')}, ${I('B')}, ${I('C')}, ${I('D')}, ${I('O')}, bằng vectơ ${Vv('AO')} hoặc bằng vectơ ${Vv('BC')}.`}],
    sol:[ptxt([[`Tam giác ABD đều cạnh ${a} nên |${Vv('BD')}| = BD = ${a}.`,.25],[`AO = ${fr(`${a}${rt(3)}`,2)} nên |${Vv('AC')}| = 2AO = ${a}${rt(3)}.`,.25]]),ptxt([[`${Vv('AO')} = ${Vv('OC')}.`,.25],[`${Vv('BC')} = ${Vv('AD')}.`,.25]])],chk:()=>true};
});
N10i('k10i-9-ratio','TH',[9],r=>{
  const k=r.int(2,5),t=r.chance(.5),sgn=t?1:-1;if(!t&&k===1)return null;
  /* IA + sgn·k·IB = 0 ⇒ AI = sgn·k/(1+sgn·k) AB */
  const q=Q(sgn*k,1+sgn*k),H=x=>`${Vv('AI')} = ${kvH(x,Vv('AB'))}`;
  return mkTxt(r,{stem:`Cho đoạn thẳng ${I('AB')} và điểm ${I('I')} thoả mãn ${Vv('IA')} ${t?'+':MINUS} ${k}${Vv('IB')} = ${V0}. Khẳng định nào sau đây đúng?`,correct:H(q),wrongs:uniqBy([H(Q(1,1+k)),H(Q(-sgn*k,1+sgn*k)),H(Q(k,k-1)),H(Q(1,k)),H(Q(sgn*k+1,sgn*k))].filter(x=>x!==H(q)),x=>x),
    sol:`${Vv('IA')} ${t?'+':'−'} ${k}(${Vv('IA')} + ${Vv('AB')}) = ${V0} ⇔ ${1+sgn*k}${Vv('IA')} = ${sg(-sgn*k)}${Vv('AB')} ⇔ ${Vv('AI')} = ${kvH(q,Vv('AB'))}.`,chk:()=>qeq(q,Q(sgn*k,1+sgn*k))&&1+sgn*k!==0});
});
TLN10i('t10i-9-par','VD',[9],r=>{
  for(;;){const p=r.nz(-4,4),q=r.nz(-4,4),s=r.nz(-6,6);if(!isInt(p*s/q))continue;const m=p*s/q;
    return{kind:'tln',stem:`Cho hai vectơ ${vc(I('a'))}, ${vc(I('b'))} không cùng phương. Tìm số thực ${I('m')} để hai vectơ ${vc(I('u'))} = ${p===1?'':p===-1?MINUS:sg(p)}${vc(I('a'))} ${q<0?MINUS:'+'} ${Math.abs(q)===1?'':Math.abs(q)}${vc(I('b'))} và ${vc(I('v'))} = ${I('m')}${vc(I('a'))} ${s<0?MINUS:'+'} ${Math.abs(s)===1?'':Math.abs(s)}${vc(I('b'))} cùng phương.`,ans:m,unit:'',
      sol:`${vc(I('v'))} = k${vc(I('u'))} ⇔ m = ${sg(p)}k và ${sg(s)} = ${sg(q)}k ⇒ k = ${qh(Q(s,q))}, m = ${sg(m)}.`,chk:()=>m*q===p*s}}
});
TL10i('tl10i-9-mid','TH','b',[9],r=>{
  const k=r.pick([2,4]);
  return{kind:'tl',title:'Tích của một vectơ với một số',parts:[
    {pts:.5,html:`Cho đoạn thẳng ${I('AB')} có trung điểm ${I('I')}. Chứng minh rằng với mọi điểm ${I('M')} ta có ${Vv('MA')} + ${Vv('MB')} = 2${Vv('MI')}.`},
    {pts:.5,html:`Cho tam giác ${I('ABC')} có trọng tâm ${I('G')}. Gọi ${I('K')} là điểm thoả mãn ${Vv('KA')} + ${Vv('KB')} + ${Vv('KC')} = ${k}${Vv('AB')}. Chứng minh rằng ${Vv('GK')} = ${fr(k,3)}${Vv('BA')}.`}],
    sol:[ptxt([[`${Vv('MA')} + ${Vv('MB')} = (${Vv('MI')} + ${Vv('IA')}) + (${Vv('MI')} + ${Vv('IB')}).`,.25],[`= 2${Vv('MI')} + (${Vv('IA')} + ${Vv('IB')}) = 2${Vv('MI')} vì ${Vv('IA')} + ${Vv('IB')} = ${V0}.`,.25]]),
      ptxt([[`${Vv('KA')} + ${Vv('KB')} + ${Vv('KC')} = 3${Vv('KG')}.`,.25],[`Nên 3${Vv('KG')} = ${k}${Vv('AB')} ⇒ ${Vv('GK')} = ${fr(k,3)}${Vv('BA')}.`,.25]])],chk:()=>true};
});
TLN10i('t10i-12-scale','NB',[12],r=>{
  const s=r.pick([0.1,0.2,0.5,1,2]),t=r.chance(.5);
  return{kind:'tln',stem:t?`Khi cân một bao gạo bằng một cân treo có vạch chia ${fmt(s)} kg thì độ chính xác ${I('d')} của phép cân là bao nhiêu kilôgam?`:`Đo chiều dài một chiếc bàn bằng thước có vạch chia ${fmt(s)} cm. Độ chính xác ${I('d')} của phép đo là bao nhiêu xentimét?`,ans:s/2,unit:t?'kg':'cm',
    sol:`Khi đọc kết quả, ta lấy vạch chia gần nhất nên sai số không vượt quá nửa khoảng chia: d = ${fmt(s)} : 2 = ${fmt(s/2)}.`,chk:()=>true};
});
/* 12/2026: viết a bằng dec10 (fmt làm tròn 1,732 thành 1,73, đề và đáp án lệch nhau) */
N10i('k10i-12-errbound','TH',[12],r=>{
  for(;;){const n=r.pick([2,3,5,6,7,10]),k=r.pick([2,3]),v=Math.sqrt(n),a=Math.trunc(v*10**k)/10**k,e=v-a,u=10**-(k+1),j=Math.floor(e/u);if(e/u-j<0.05||j>=9)continue;
    const iv=x=>`${dec10(x*u)} &lt; Δ &lt; ${dec10((x+1)*u)}`;
    return mkTxt(r,{stem:`Lấy ${dec10(a)} làm giá trị gần đúng của ${rt(n)} (biết ${rt(n)} = ${v.toFixed(6).replace('.',',')}…). Sai số tuyệt đối Δ của số gần đúng này thoả mãn`,correct:iv(j),wrongs:[iv(j+1),j?iv(j-1):iv(j+2),`${dec10(j*u/10)} &lt; Δ &lt; ${dec10((j+1)*u/10)}`],
      sol:`Δ = |${rt(n)} − ${dec10(a)}| = ${e.toFixed(6).replace('.',',')}… nên ${iv(j)}.`,chk:()=>e>j*u&&e<(j+1)*u})}
});
DS10i('ds10i-12-meas','TH',[12],r=>{
  const a=r.int(1000,9999)/10,d=r.pick([0.1,0.2,0.5]),rel=d/a*100;
  return mkDS(r,{stem:`Chiều dài của một cây cầu đo được là ${I('a')} = ${fmt(a)} m ± ${fmt(d)} m. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Chiều dài đúng ${I('l')} thoả mãn ${fmt(r2(a-d))} ≤ ${I('l')} ≤ ${fmt(r2(a+d))}.`,f:`Chiều dài đúng ${I('l')} thoả mãn ${fmt(a)} ≤ ${I('l')} ≤ ${fmt(r2(a+d))}.`,why:`a − d ≤ l ≤ a + d.`},
    {t:`Độ chính xác của phép đo là ${fmt(d)} m.`,f:`Độ chính xác của phép đo là ${fmt(2*d)} m.`,why:`Kết quả viết dạng a ± d với d = ${fmt(d)}.`},
    {t:`Sai số tương đối của phép đo không vượt quá ${dec10(Math.ceil(rel*1000)/1000)}%.`,f:`Sai số tương đối của phép đo không vượt quá ${dec10(Math.ceil(rel*1000)/10000)}%.`,why:`δ ≤ ${fr(fmt(d),fmt(a))} ≈ ${dec10(r2(rel*1000)/1000)}%.`},
    {t:`Số quy tròn của ${I('a')} là ${fmt(Math.round(a))}.`,f:`Số quy tròn của ${I('a')} là ${fmt(a)}.`,why:`d = ${fmt(d)} ở hàng phần mười nên quy tròn a đến hàng đơn vị.`}],chk:()=>Math.ceil(rel*1000)/1000>=rel});
});
