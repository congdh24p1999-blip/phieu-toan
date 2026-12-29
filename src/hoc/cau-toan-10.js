/* Dạng câu chỉ dùng ở trang bài học Toán 10: bù những dạng SGK có mà ngân hàng chưa có câu chấm máy, và lời giải có số liệu cho vài dạng của ngân hàng.
   Không đăng kí vào ngân hàng chung (core.js) để đề, phiếu theo mã cũ không đổi. Chạy sau khi tải mon/toan.js, lop/10.js.
   Kiểm tra: node tools/kiem-tra-hoc.js */
{
const X=I('x'),Y=I('y'),am=MINUS,X2=X+sup(2),ng=n=>n<0?`(${sg(n)})`:sg(n),dau=n=>n<0?'−':'+',Ab=Math.abs,ucln=(a,b)=>b?ucln(b,a%b):Ab(a),v_=s=>vc(I(s)),P_=(t,[a,b])=>`${I(t)}(${sg(a)}; ${sg(b)})`,to=([a,b])=>`(${sg(a)}; ${sg(b)})`;
const nx=(s,n)=>n?`(${tru(s,n)})`:s;
/* ax + by, bỏ hạng tử bằng 0 và hệ số 1 */
const hs=(n,s)=>(n<0?'−':'')+(Ab(n)===1?'':Ab(n))+s,axby=(a,b,p=X,q=Y)=>a?hs(a,p)+(b?` ${dau(b)} ${hs(Ab(b),q)}`:''):hs(b,q),duong=(a,b,c)=>axby(a,b)+(c?` ${dau(c)} ${Ab(c)}`:'')+' = 0',tru=(s,n)=>n?`${s} ${dau(-n)} ${Ab(n)}`:s;
const them=(kind,id,l,lv,gen)=>{T[kind][id]={id,g:10,hk:l<15?1:2,ch:[2,4,6,11,14,18,22,25,27].findIndex(n=>l<=n)+1,les:[l],lv,hoc:true,gen}};
const themGiai=(kind,id,f)=>{const t=T[kind][id],g=t.gen;t.themGiai=true;t.gen=r=>{const q=g(r);q.giai=f(q);return q}};
const diem=(r,m=6)=>[r.int(-m,m),r.int(-m,m)],vt=(A,B)=>[B[0]-A[0],B[1]-A[1]],gon=([a,b])=>{const g=ucln(a,b)||1,s=a<0||(!a&&b<0)?-1:1;return[s*a/g,s*b/g]};

/* ---- Bài 1 ---- */
const DK=['điều kiện đủ nhưng không phải điều kiện cần','điều kiện cần nhưng không phải điều kiện đủ','điều kiện cần và đủ','không phải điều kiện cần, cũng không phải điều kiện đủ'];
them('nlc','h10-1-candu',1,'TH',r=>{const a=r.int(2,9),b=a+r.int(1,5),k=r.pick([[6,3],[6,2],[4,2],[9,3],[10,5],[12,4],[15,5],[8,4]]),n=I('n'),A=I('a'),B=I('b'),TG='Tứ giác '+I('ABCD');
  const L=[
    [`${X} = ${a}`,`${X2} = ${a*a}`,0,`${X} = ${a} thì ${X2} = ${a*a}: đúng.`,`${X2} = ${a*a} thì ${X} có thể bằng −${a}: sai.`],
    [`${n} chia hết cho ${k[0]}`,`${n} chia hết cho ${k[1]}`,0,`${n} chia hết cho ${k[0]} thì chia hết cho ${k[1]}: đúng.`,`${n} = ${k[1]} chia hết cho ${k[1]} nhưng không chia hết cho ${k[0]}: sai.`],
    [`${X} > ${b}`,`${X} > ${a}`,0,`${X} > ${b} mà ${b} > ${a} nên ${X} > ${a}: đúng.`,`${X} = ${b} lớn hơn ${a} nhưng không lớn hơn ${b}: sai.`],
    [`${TG} là hình thoi`,`${TG} có hai đường chéo vuông góc`,0,'Hình thoi có hai đường chéo vuông góc: đúng.','Có tứ giác hai đường chéo vuông góc nhưng không cắt nhau tại trung điểm mỗi đường nên không là hình thoi: sai.'],
    [`${TG} là hình chữ nhật`,`${TG} có hai đường chéo bằng nhau`,0,'Hình chữ nhật có hai đường chéo bằng nhau: đúng.','Hình thang cân có hai đường chéo bằng nhau nhưng nói chung không là hình chữ nhật: sai.'],
    [`${A} = 0`,`${A}${B} = 0`,0,`${A} = 0 thì ${A}${B} = 0: đúng.`,`${A}${B} = 0 thì có thể ${B} = 0 còn ${A} khác 0: sai.`],
    [`Tam giác ${I('ABC')} có hai góc bằng 60°`,`Tam giác ${I('ABC')} là tam giác đều`,2,'Hai góc bằng 60° thì góc còn lại cũng bằng 60°, tam giác đều: đúng.','Tam giác đều thì mọi góc bằng 60°: đúng.'],
    [`${n} chia hết cho 2 và cho 3`,`${n} chia hết cho 6`,2,`2 và 3 nguyên tố cùng nhau nên ${n} chia hết cho 6: đúng.`,`${n} chia hết cho 6 thì chia hết cho cả 2 và 3: đúng.`],
    [`${A} > ${B}`,`${A}${sup(2)} > ${B}${sup(2)}`,3,`${A} = 1, ${B} = −${a}: ${A} > ${B} nhưng 1 < ${a*a}, sai.`,`${A} = −${a}, ${B} = 1: ${a*a} > 1 nhưng ${A} < ${B}, sai.`]];
  let [p,q,t,w1,w2]=r.pick(L);if(t===0&&r.chance(.45)){[p,q]=[q,p];[w1,w2]=[w2,w1];t=1}
  return mkTxt(r,{stem:`Xét hai mệnh đề ${I('P')}: “${p}” và ${I('Q')}: “${q}”. Khi đó ${I('P')} là`,correct:DK[t]+` để có ${I('Q')}`,wrongs:DK.filter((_,i)=>i!==t).map(s=>s+` để có ${I('Q')}`),sol:DK[t]+'.',
    giai:[`Xét P ⇒ Q. ${w1}`,`Xét Q ⇒ P. ${w2}`,`P ⇒ Q đúng thì P là điều kiện đủ, Q ⇒ P đúng thì P là điều kiện cần. Vậy P là ${DK[t]} để có Q.`],chk:()=>true})});

/* ---- Bài 5 ---- */
them('tln','h10-5-bp',5,'TH',r=>{for(;;){const [m,n]=r.pick([[1,2],[1,5],[2,5],[3,5],[4,5],[1,10],[3,10],[7,10],[1,4]]),a=r.nz(-5,6),b=r.nz(-5,6),k=r.chance(.5),v=(a*m*m+b*(n*n-m*m))/(n*n);if(a===b||Math.abs(v*100-Math.round(v*100))>1e-9)continue;
  const s=sup(2),al='α',[f1,f2]=k?['sin','cos']:['cos','sin'],bt=`${a===1?'':a===-1?'−':sg(a)}${f1}${s}${al} ${dau(b)} ${Ab(b)===1?'':Ab(b)}${f2}${s}${al}`;
  return{kind:'tln',stem:`Cho góc ${al} thoả mãn ${f1} ${al} = ${fr(m,n)}. Tính ${I('P')} = ${bt}.`,ans:v,unit:'',sol:`P = ${fmt(v)}.`,
    giai:[`${f1}²${al} = ${fr(m*m,n*n)}.`,`sin²${al} + cos²${al} = 1 nên ${f2}²${al} = 1 − ${fr(m*m,n*n)} = ${fr(n*n-m*m,n*n)}. Không cần biết góc nhọn hay tù.`,`P = ${sg(a)} · ${fr(m*m,n*n)} ${dau(b)} ${Ab(b)} · ${fr(n*n-m*m,n*n)} = ${qh(Q(a*m*m+b*(n*n-m*m),n*n))}${Number.isInteger(v)?'':` = ${fmt(v)}`}.`],chk:()=>true}}});

/* ---- Bài 6 ---- */
them('tln','h10-6-thap',6,'VD',r=>{const d=r.int(4,16)*5,a=r.int(25,40),b=a+r.int(10,30),S=g=>Math.sin(g*Math.PI/180),bc=d*S(a)/S(b-a),h=bc*S(b);if(Ab(h*10-Math.floor(h*10)-.5)<.06||h>150)return T.tln['h10-6-thap'].gen(r);
  return{kind:'tln',stem:`Từ hai điểm ${I('A')}, ${I('B')} trên mặt đất cách nhau ${d} m, người ta nhìn đỉnh ${I('C')} của một toà tháp dưới các góc ${a}° và ${b}° so với mặt đất. Biết ${I('A')}, ${I('B')} và chân tháp ${I('D')} thẳng hàng, ${I('B')} nằm giữa ${I('A')} và ${I('D')}. Tính chiều cao ${I('CD')} của tháp (đơn vị: m, làm tròn kết quả đến hàng phần mười).`,ans:Math.round(h*10)/10,unit:'m',sol:`CD ≈ ${fmt(Math.round(h*10)/10)} m.`,
    giai:[`∠CBD = ${b}° là góc ngoài của tam giác ABC nên ∠ACB = ${b}° − ${a}° = ${b-a}°.`,`Định lí sin trong tam giác ABC: BC = ${fr(`AB · sin ${a}°`,`sin ${b-a}°`)} = ${fr(`${d} · sin ${a}°`,`sin ${b-a}°`)} ≈ ${fmt(Math.round(bc*100)/100)} (m).`,`Tam giác BCD vuông tại D: CD = BC · sin ${b}° ≈ ${fmt(Math.round(h*10)/10)} (m).`],chk:()=>true}});

/* ---- Bài 8 ---- */
them('tln','h10-8-luc',8,'TH',r=>{const F=r.int(4,30)*10,g=r.pick([60,90,120]),h=g===120?F:F*Math.sqrt(g===60?3:2);
  return{kind:'tln',stem:`Hai lực cùng có độ lớn ${F} N, cùng tác dụng vào một vật và tạo với nhau góc ${g}°. Tính độ lớn của hợp lực (đơn vị: N${g===120?'':', làm tròn kết quả đến hàng đơn vị'}).`,ans:Math.round(h),unit:'N',sol:`${Math.round(h)} N.`,
    giai:['Hai lực bằng nhau nên hình bình hành dựng trên hai lực là hình thoi, hợp lực là đường chéo xuất phát từ điểm đặt.',
      g===90?`Góc ${g}° nên hình thoi là hình vuông cạnh ${F}. Đường chéo bằng ${F}${rt(2)} ≈ ${Math.round(h)}.`:g===60?`Đường chéo này gồm hai đường cao của hai tam giác đều cạnh ${F}: 2 · ${fr(`${F}${rt(3)}`,2)} = ${F}${rt(3)} ≈ ${Math.round(h)}.`:`Đường chéo chia góc 120° thành hai góc 60°, tạo thành hai tam giác đều cạnh ${F}. Đường chéo bằng ${F}.`,`Hợp lực có độ lớn ${g===120?'':'khoảng '}${Math.round(h)} N.`],chk:()=>true}});

/* ---- Bài 10 ---- */
them('tln','h10-10-truc',10,'TH',r=>{for(;;){const ox=r.chance(.5),m=r.int(-7,7),u=[r.nz(-3,3),r.nz(-3,3)],p=r.nz(-3,3),q=r.nz(-3,3);if(p===q||ucln(...u)!==1)continue;const M=ox?[m,0]:[0,m],A=[M[0]+p*u[0],M[1]+p*u[1]],B=[M[0]+q*u[0],M[1]+q*u[1]];if([...A,...B].some(z=>Ab(z)>12))continue;
  const c=vt(A,B),t=ox?'x':'y';
  return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho hai điểm ${P_('A',A)} và ${P_('B',B)}. Điểm ${I('M')} thuộc trục ${I(ox?'Ox':'Oy')} sao cho ba điểm ${I('A')}, ${I('B')}, ${I('M')} thẳng hàng. Tìm ${ox?'hoành độ':'tung độ'} của ${I('M')}.`,ans:m,unit:'',sol:`M${to(M)}.`,
    giai:[`M thuộc ${ox?'Ox nên M(x; 0)':'Oy nên M(0; y)'}.`,`${v_('AB')} = ${to(c)}, ${v_('AM')} = ${ox?`(${tru('x',A[0])}; ${sg(-A[1])})`:`(${sg(-A[0])}; ${tru('y',A[1])})`}.`,
      ox?`Cùng phương: ${sg(c[0])} · ${ng(-A[1])} − ${ng(c[1])} · (${tru('x',A[0])}) = 0.`:`Cùng phương: ${sg(c[0])} · (${tru('y',A[1])}) − ${ng(c[1])} · ${ng(-A[0])} = 0.`,`Giải ra ${t} = ${sg(m)}.`],chk:()=>true}}});

/* ---- Bài 11 ---- */
them('tln','h10-11-tructam',11,'VD',r=>{for(;;){const A=diem(r),B=diem(r),C=diem(r),bc=vt(B,C),ac=vt(A,C),D=bc[0]*ac[1]-bc[1]*ac[0];if(!D)continue;const c1=bc[0]*A[0]+bc[1]*A[1],c2=ac[0]*B[0]+ac[1]*B[1],x=(c1*ac[1]-c2*bc[1])/D,y=(bc[0]*c2-ac[0]*c1)/D;if(!Number.isInteger(x)||!Number.isInteger(y)||Ab(x)>12||Ab(y)>12||[A,B,C].some(p=>p[0]===x&&p[1]===y))continue;
  return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${P_('A',A)}, ${P_('B',B)}, ${P_('C',C)}. Gọi ${I('H')}(${X}; ${Y}) là trực tâm của tam giác. Tính ${X} + ${Y}.`,ans:x+y,unit:'',sol:`H(${sg(x)}; ${sg(y)}).`,
    giai:[`${v_('BC')} = ${to(bc)}, ${v_('AC')} = ${to(ac)}.`,`AH ⊥ BC: ${axby(bc[0],bc[1],nx('x',A[0]),nx('y',A[1]))} = 0, tức là ${axby(bc[0],bc[1],'x','y')} = ${sg(c1)}.`,`BH ⊥ AC: ${axby(ac[0],ac[1],nx('x',B[0]),nx('y',B[1]))} = 0, tức là ${axby(ac[0],ac[1],'x','y')} = ${sg(c2)}.`,`Giải hệ: x = ${sg(x)}, y = ${sg(y)}. Vậy x + y = ${sg(x+y)}.`],chk:()=>bc[0]*(x-A[0])+bc[1]*(y-A[1])===0&&ac[0]*(x-B[0])+ac[1]*(y-B[1])===0}}});

/* ---- Bài 16 ---- */
them('tln','h10-16-cong',16,'VD',r=>{for(;;){const w=r.int(4,30)*2,h=r.int(3,40),d=r.int(1,w/2-1),y=4*h*d*(w-d)/(w*w),a=w/2,x=a-d;if(Ab(y*10-Math.round(y*10))>1e-9||h/w<.4||h/w>1.6)continue;const nguoc=r.chance(.4);
  return{kind:'tln',stem:nguoc?`Một chiếc cổng có dạng parabol, khoảng cách giữa hai chân cổng là ${w} m. Từ một điểm trên mặt đất, nằm giữa hai chân cổng và cách một chân cổng ${d} m, người ta đo được chiều cao thẳng đứng lên tới cổng là ${fmt(y)} m. Tính chiều cao của cổng (đơn vị: m).`:`Một chiếc cổng có dạng parabol, khoảng cách giữa hai chân cổng là ${w} m, chiều cao của cổng là ${h} m. Tại một điểm trên mặt đất, nằm giữa hai chân cổng và cách một chân cổng ${d} m, chiều cao thẳng đứng từ mặt đất lên tới cổng bằng bao nhiêu mét?`,ans:nguoc?h:y,unit:'m',sol:`${fmt(nguoc?h:y)} m.`,
    giai:[`Chọn gốc O ở chân cổng này, trục Ox trên mặt đất. Parabol cắt Ox tại x = 0 và x = ${w} nên có dạng y = ax(x − ${w}).`,
      nguoc?`Parabol đi qua (${d}; ${fmt(y)}): a · ${d} · (${d} − ${w}) = ${fmt(y)}, tức là −${d*(w-d)}a = ${fmt(y)}, a = −${qh(Q(4*h,w*w))}.`:`Đỉnh là (${a}; ${h}): a · ${a} · (−${a}) = ${h}, nên a = −${qh(Q(h,a*a))}.`,
      nguoc?`Chiều cao của cổng là tung độ đỉnh, ứng với x = ${a}: ${qh(Q(h,a*a))} · ${a} · ${a} = ${h} (m).`:`Thay x = ${d}: y = −${qh(Q(h,a*a))} · ${d} · (${d} − ${w}) = ${fmt(y)} (m).`],chk:()=>Ab(h*(1-x*x/a/a)-y)<1e-9}}});

/* ---- Bài 19 ---- */
them('tln','h10-19-cao',19,'TH',r=>{for(;;){const A=diem(r),B=diem(r),C=diem(r),bc=vt(B,C),n=gon(bc),ab=vt(A,B);if(!bc[0]||!bc[1]||bc[0]*ab[1]===bc[1]*ab[0])continue;const k=r.nz(-3,3),D=[A[0]-k*n[1],A[1]+k*n[0]];if(D.some(z=>Ab(z)>14))continue;const c=-(n[0]*A[0]+n[1]*A[1]),h=r.chance(.5);
  return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho tam giác ${I('ABC')} có ${P_('A',A)}, ${P_('B',B)}, ${P_('C',C)}. Đường cao kẻ từ ${I('A')} đi qua điểm ${I('D')}(${h?`${I('m')}; ${sg(D[1])}`:`${sg(D[0])}; ${I('m')}`}). Tìm ${I('m')}.`,ans:D[h?0:1],unit:'',sol:`m = ${sg(D[h?0:1])}.`,
    giai:[`Đường cao kẻ từ A vuông góc với BC nên có vectơ pháp tuyến ${v_('BC')} = ${to(bc)}${n[0]!==bc[0]?`, chọn (${sg(n[0])}; ${sg(n[1])})`:''}.`,`Phương trình: ${axby(n[0],n[1],nx('x',A[0]),nx('y',A[1]))} = 0, tức là ${duong(n[0],n[1],c).replace(/<\/?i>/g,'')}.`,`Thay ${h?`y = ${sg(D[1])}`:`x = ${sg(D[0])}`} vào phương trình, được ${h?'x':'y'} = ${sg(D[h?0:1])}. Vậy m = ${sg(D[h?0:1])}.`],chk:()=>n[0]*D[0]+n[1]*D[1]+c===0}}});

/* ---- Bài 20 ---- */
them('tln','h10-20-cach',20,'TH',r=>{const [a,b,n]=r.pick([[3,4,5],[4,3,5],[3,-4,5],[4,-3,5],[6,8,10],[8,-6,10]]),c=r.nz(-9,9);let e;do e=r.nz(-15,15);while(e===c);const k=r.pick([1,1,2,-1,3]),d=Ab(c-e)/n;
  return{kind:'tln',stem:`Tính khoảng cách giữa hai đường thẳng song song ${I('d')}${sub(1)}: ${duong(a,b,c)} và ${I('d')}${sub(2)}: ${duong(k*a,k*b,k*e)}.`,ans:d,unit:'',sol:`${fmt(d)}.`,
    giai:[...(k===1?[]:[`Chia hai vế phương trình của d₂ cho ${sg(k)} để hai phương trình có cùng hệ số của x, y: ${duong(a,b,e).replace(/<\/?i>/g,'')}.`]),`Lấy M thuộc d₁. Khi đó ${axby(a,b,'x','y')} = ${sg(-c)}, với (x; y) là toạ độ của M.`,`d(M, d₂) = ${fr(`|${sg(-c)} ${dau(e)} ${Ab(e)}|`,rt(`${a*a} + ${b*b}`))} = ${fr(Ab(c-e),n)}${Number.isInteger(d)||Ab(c-e)%n===0?` = ${fmt(d)}`:` = ${fmt(d)}`}. Đó là khoảng cách giữa hai đường thẳng.`],chk:()=>true}});

/* ---- Bài 21 ---- */
them('tln','h10-21-dk',21,'TH',r=>{for(;;){const c=diem(r,5),u=[r.int(-5,5),r.int(-5,5)];if(!u[0]&&!u[1])continue;const A=[c[0]-u[0],c[1]-u[1]],B=[c[0]+u[0],c[1]+u[1]],m=u[0]**2+u[1]**2;
  return{kind:'tln',stem:`Trong mặt phẳng toạ độ ${I('Oxy')}, cho hai điểm ${P_('A',A)} và ${P_('B',B)}. Đường tròn đường kính ${I('AB')} có phương trình (${X} ${am} ${I('a')})${sup(2)} + (${Y} ${am} ${I('b')})${sup(2)} = ${I('m')}. Tính ${I('a')} + ${I('b')} + ${I('m')}.`,ans:c[0]+c[1]+m,unit:'',sol:`Tâm ${to(c)}, R² = ${m}.`,
    giai:[`Tâm I là trung điểm AB: I( ${fr(`${sg(A[0])} ${dau(B[0])} ${Ab(B[0])}`,2)}; ${fr(`${sg(A[1])} ${dau(B[1])} ${Ab(B[1])}`,2)} ) = ${to(c)}. Vậy a = ${sg(c[0])}, b = ${sg(c[1])}.`,`Bán kính bằng IA (một nửa AB): m = IA² = ${ng(-u[0])}² + ${ng(-u[1])}² = ${m}.`,`a + b + m = ${sg(c[0])} + ${ng(c[1])} + ${m} = ${sg(c[0]+c[1]+m)}.`],chk:()=>true}}});

/* ---- Bài 23: lập số ---- */
/* đếm số có k chữ số lấy từ ds: khac = các chữ số khác nhau; dk: '', 'chan', 'le', 'nam', 'lon' (chữ số đầu từ h trở lên). Trả [các bước, kết quả] */
const demSo=(ds,k,khac,dk,h)=>{const n=ds.length,co0=ds[0]===0?1:0,H=['nghìn','trăm','chục','đơn vị'].slice(4-k),nhan=L=>(L.length>1?L.join(' · ')+' = ':'')+fmt(L.reduce((a,b)=>a*b,1)),tich=L=>L.reduce((a,b)=>a*b,1);
  const cu=[...(co0?['chữ số đầu khác 0']:[]),khac?'các chữ số khác nhau':'các chữ số được lặp lại'].join(', ');
  if(!dk||dk==='lon'){const F=dk?ds.filter(d=>d>=h).length:n-co0,L=[F];for(let i=1;i<k;i++)L.push(khac?n-i:n);
    const t=tich(L)-(dk&&!khac&&ds.includes(h)&&co0?1:0);
    return[[`Có ${n} chữ số để chọn, ${cu}.`,...H.map((t,i)=>`Hàng ${t}: ${L[i]} cách${i===0?(dk?` (chữ số từ ${h} trở lên)`:co0?' (khác 0)':''):khac?` (khác ${i===1?'chữ số':'các chữ số'} đã chọn)`:''}.`),`Theo quy tắc nhân: ${nhan(L)} số.${t!==tich(L)?` Trong đó có số ${fmt(h*10**(k-1))} không lớn hơn ${fmt(h*10**(k-1))} nên bỏ đi, còn ${fmt(t)} số.`:''}`],t]}
  const E=ds.filter(d=>dk==='chan'?d%2===0:dk==='le'?d%2===1:d%5===0),ten={chan:'số chẵn',le:'số lẻ',nam:'chia hết cho 5'}[dk],mo=`Điều kiện “${ten}” nằm ở hàng đơn vị: chọn từ ${E.join('; ')}. ${cu[0].toUpperCase()+cu.slice(1)}.`;
  const con=(dv0)=>{const L=[];for(let i=0;i<k-1;i++)L.push(khac?(dv0||!co0?n-1-i:i===0?n-2:n-1-i):i===0?n-co0:n);return L},ta=L=>H.slice(0,k-1).map((t,i)=>`hàng ${t} ${L[i]} cách`).join(', ');
  if(khac&&co0&&E.includes(0)){const L1=con(true),E2=E.length-1,L2=con(false);return[[mo,`Hàng đơn vị là 0: ${ta(L1)}. Có ${nhan(L1)} số.`,...(E2?[`Hàng đơn vị khác 0: ${E2} cách; ${ta(L2)} (chữ số đầu khác 0 và khác hàng đơn vị). Có ${nhan([E2,...L2])} số.`,`Tổng: ${fmt(tich(L1))} + ${fmt(E2*tich(L2))} = ${fmt(tich(L1)+E2*tich(L2))} số.`]:[])],tich(L1)+E2*tich(L2)]}
  const L=con(false);return[[mo,`Hàng đơn vị: ${E.length} cách. Sau đó ${ta(L)}.`,`Theo quy tắc nhân: ${nhan([E.length,...L])} số.`],E.length*tich(L)]};
const loiSo=q=>{const s=q.stem.replace(/<[^>]+>/g,''),m=s.match(/\{([\d; ]+)\}/),ds=m?m[1].split('; ').map(Number):[0,1,2,3,4,5,6,7,8,9],k=+s.match(/(\d) chữ số/)[1],l=s.match(/lớn hơn ([\d ]+)/),h=l?+l[1].trim()[0]:0;
  const [g,t]=demSo(ds,k,/khác nhau/.test(s),l?'lon':/số chẵn/.test(s)?'chan':/số lẻ/.test(s)?'le':/hết cho 5/.test(s)?'nam':'',h),d=q.kind==='tln'?q.ans:+String(q.opts[q.ans]).replace(/<[^>]+>|\s/g,'');
  if(t!==d)throw new Error(`demSo lệch: ${s} ${t} ≠ ${d}`);return g};
themGiai('nlc','k10-23-num',loiSo);themGiai('nlc','k10j-23-digits',loiSo);themGiai('tln','t10-23-num',loiSo);

/* ---- Bài 24 ---- */
them('tln','h10-24-canh',24,'VD',r=>{const n=r.int(4,7),k=r.chance(.5),g=fact10(n-1),v=k?2*g:fact10(n)-2*g,[p,q]=r.pick([['An','Bình'],['Mai','Lan'],['Hùng','Dũng'],['Nam','Hoa']]);
  return{kind:'tln',stem:`Có bao nhiêu cách xếp ${n} bạn, trong đó có ${p} và ${q}, thành một hàng ngang sao cho ${p} và ${q} ${k?'':'không '}đứng cạnh nhau?`,ans:v,unit:'',sol:`${v} cách.`,
    giai:[`${k?'':'Đếm phần bù: tính số cách để hai bạn đứng cạnh nhau. '}Coi ${p} và ${q} là một khối, cùng ${n-2} bạn còn lại là ${n-1} vị trí: ${n-1}! = ${g} cách.`,`Trong khối, hai bạn đổi chỗ được: 2 cách. Có 2 · ${g} = ${2*g} cách đứng cạnh nhau.`,...(k?[]:[`Tất cả có ${n}! = ${fact10(n)} cách xếp. Số cách không đứng cạnh nhau: ${fact10(n)} − ${2*g} = ${v}.`])],chk:()=>true}});

/* ---- Bài 26 ---- */
them('tln','h10-26-the',26,'TH',r=>{const N=r.pick([20,25,50]),[a,b]=r.pick([[2,3],[2,5],[3,4],[3,5],[4,6],[4,5],[2,7],[3,7]]),L=a*b/ucln(a,b),A=Math.floor(N/a),B=Math.floor(N/b),C=Math.floor(N/L),va=r.chance(.35)&&C>0,v=(va?C:A+B-C)/N;
  return{kind:'tln',stem:`Một hộp có ${N} tấm thẻ cùng loại được đánh số từ 1 đến ${N}. Rút ngẫu nhiên một tấm thẻ. Tính xác suất để số ghi trên thẻ chia hết cho ${va?`cả ${a} và ${b}`:`${a} hoặc chia hết cho ${b}`}.`,ans:v,unit:'',sol:`${fmt(v)}.`,
    giai:va?[`Không gian mẫu có ${N} phần tử.`,`Chia hết cho cả ${a} và ${b} tức là chia hết cho ${L}: ${Array.from({length:C},(_,i)=>L*(i+1)).join('; ')}, có ${C} số.`,`Xác suất: ${C} : ${N} = ${fmt(v)}.`]
      :[`Không gian mẫu có ${N} phần tử.`,`Chia hết cho ${a}: ${A} số. Chia hết cho ${b}: ${B} số.`,C?`Chia hết cho cả hai (chia hết cho ${L}): ${C} số, bị đếm hai lần nên trừ đi: ${A} + ${B} − ${C} = ${A+B-C}.`:`Không có số nào chia hết cho cả hai: ${A} + ${B} = ${A+B}.`,`Xác suất: ${A+B-C} : ${N} = ${fmt(v)}.`],chk:()=>true}});

/* ---- Bài 27: hai con xúc xắc, kể kết quả thuận lợi thay vì chỉ ghi tổng số ---- */
const keXucXac=q=>{const e=q.stem.match(/biến cố "([^"]+)"/)[1],D=DICE2.find(d=>e.startsWith(d[0])),s=D[2]?+e.slice(D[0].length).match(/\d+/)[0]:0,M=[1,2,3,4,5,6],n=M.flatMap(a=>M.filter(b=>D[1](a,b,s))).length,p=Q(n,36);
  return['Gieo hai lần thì n(Ω) = 6 · 6 = 36.',keCap(M,M,(a,b)=>D[1](a,b,s),'Lần gieo thứ nhất'),`P(A) = ${fr(n,36)}${q.kind==='tln'?` ${Ab(n/36-q.ans)<1e-9?'=':'≈'} ${fmt(q.ans)}`:p[1]===36?'':` = ${qh(p)}`}.`]};
themGiai('nlc','k10-27-dice',keXucXac);themGiai('tln','t10-27-dice',keXucXac);
}
