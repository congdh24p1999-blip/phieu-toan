/* Dạng câu chỉ dùng ở trang bài học Toán 9: bù những dạng SGK và đề vào 10 có mà ngân hàng chưa có câu chấm máy.
   Không đăng kí vào ngân hàng chung (core.js) để đề, phiếu theo mã cũ không đổi. Chạy sau khi tải mon/toan.js, lop/9.js.
   Kiểm tra: node tools/kiem-tra-hoc.js */
{
const X=I('x'),X2=X+sup(2),n1=X+sub(1),n2=X+sub(2),ng=n=>n<0?`(${sg(n)})`:sg(n),dau=n=>n<0?'−':'+';
/* x² + bx + c */
const bac2=(b,c,v=X)=>v+sup(2)+(b?` ${dau(b)} ${Math.abs(b)===1?'':Math.abs(b)}${v}`:'')+(c?` ${dau(c)} ${Math.abs(c)}`:'');
const them=(kind,id,l,lv,gen)=>{T[kind][id]={id,g:9,hk:2,ch:l<22?6:l<25?7:l<27?8:l<31?9:10,les:[l],lv,hoc:true,gen}};

/* ---- Bài 19 ---- */
them('tln','h9-19-khuyet',19,'TH',r=>{const k=r.int(0,2);
  if(k===0){const a=r.int(2,6),p=r.nz(-7,7),b=-a*p;
    return{kind:'tln',stem:`Tìm nghiệm khác 0 của phương trình ${a}${X2} ${dau(b)} ${Math.abs(b)}${X} = 0.`,ans:p,unit:'',sol:`x = ${sg(p)}.`,
      giai:[`Phương trình không có hệ số tự do nên đặt nhân tử chung: ${a}x(x ${dau(-p)} ${Math.abs(p)}) = 0.`,`x = 0 hoặc x ${dau(-p)} ${Math.abs(p)} = 0, tức là x = ${sg(p)}.`,`Nghiệm khác 0 là ${sg(p)}.`],chk:()=>a*p*p+b*p===0}}
  if(k===1){const a=r.int(2,6),p=r.int(2,9);
    return{kind:'tln',stem:`Tìm nghiệm dương của phương trình ${a}${X2} ${MINUS} ${a*p*p} = 0.`,ans:p,unit:'',sol:`x = ${p}.`,
      giai:[`Phương trình không có số hạng chứa x nên chuyển vế: ${a}x² = ${a*p*p}, suy ra x² = ${p*p}.`,`x = ${p} hoặc x = −${p}.`,`Nghiệm dương là ${p}.`],chk:()=>true}}
  const p=r.nz(-6,6),m=r.int(2,9);
  return{kind:'tln',stem:`Tìm nghiệm lớn hơn của phương trình (${X} ${dau(-p)} ${Math.abs(p)})${sup(2)} = ${m*m}.`,ans:p+m,unit:'',sol:`x = ${sg(p+m)}.`,
    giai:[`Vế trái là bình phương, ${m*m} = ${m}². Không cần khai triển.`,`x ${dau(-p)} ${Math.abs(p)} = ${m} hoặc x ${dau(-p)} ${Math.abs(p)} = −${m}.`,`x = ${sg(p+m)} hoặc x = ${sg(p-m)}. Nghiệm lớn hơn là ${sg(p+m)}.`],chk:()=>true}});
them('nlc','h9-19-giao',19,'TH',r=>{const t=r.int(0,2);let m,n;
  if(t===2){const p=r.int(-4,4);let q=r.int(-4,4);if(q===p)q=p+r.int(1,3);m=p+q;n=-p*q}
  else if(t===1){const p=r.nz(-4,4);m=2*p;n=-p*p}
  else{m=r.int(-4,4);n=-Math.floor(m*m/4)-r.int(1,5)}
  const D=m*m+4*n,L=['Không có điểm chung','Có 1 điểm chung','Có 2 điểm chung','Có 3 điểm chung'],h=m===0?'':(Math.abs(m)===1?'':Math.abs(m))+X,
    duong=m===0?sg(n):(m<0?MINUS:'')+h+(n?` ${dau(n)} ${Math.abs(n)}`:'');
  return mkTxt(r,{stem:`Parabol ${I('y')} = ${X2} và đường thẳng ${I('y')} = ${duong} có bao nhiêu điểm chung?`,correct:L[t],wrongs:L.filter((_,i)=>i!==t),sol:`Δ = ${sg(D)}.`,
    giai:[`Phương trình hoành độ giao điểm: x² = ${duong}, tức là ${bac2(-m,-n)} = 0.`,`Δ = ${ng(-m)}² − 4·1·${ng(-n)} = ${sg(D)}.`,`Δ ${D>0?'> 0: phương trình có hai nghiệm phân biệt. Có 2 điểm chung.':D<0?'< 0: phương trình vô nghiệm. Không có điểm chung.':'= 0: phương trình có nghiệm kép. Có 1 điểm chung.'}`],chk:()=>t===(D>0?2:D===0?1:0)})});

/* ---- Bài 20 ---- */
them('tln','h9-20-kia',20,'TH',r=>{for(;;){const p=r.nz(-7,7),q=r.nz(-7,7);if(p===q||p===-q)continue;const S=p+q,P=p*q;
  return r.chance(.5)?{kind:'tln',stem:`Phương trình ${bac2(-S,0)} + ${I('m')} = 0 (${I('m')} là tham số) có một nghiệm bằng ${sg(p)}. Tìm nghiệm còn lại.`,ans:q,unit:'',sol:`x₂ = ${sg(S)} − ${ng(p)} = ${sg(q)}.`,
      giai:[`Đã biết hệ số a, b nên dùng tổng hai nghiệm: ${n1} + ${n2} = −b : a = ${sg(S)}.`,`Thay ${n1} = ${sg(p)}: ${n2} = ${sg(S)} − ${ng(p)} = ${sg(q)}.`,`Nghiệm còn lại là ${sg(q)}. Không cần tìm m.`],chk:()=>true}
    :{kind:'tln',stem:`Phương trình ${X2} + ${I('m')}${X} ${dau(P)} ${Math.abs(P)} = 0 (${I('m')} là tham số) có một nghiệm bằng ${sg(p)}. Tìm nghiệm còn lại.`,ans:q,unit:'',sol:`x₂ = ${sg(P)} : ${ng(p)} = ${sg(q)}.`,
      giai:[`Đã biết hệ số a, c nên dùng tích hai nghiệm: ${n1}${n2} = c : a = ${sg(P)}.`,`Thay ${n1} = ${sg(p)}: ${n2} = ${sg(P)} : ${ng(p)} = ${sg(q)}.`,`Nghiệm còn lại là ${sg(q)}. Không cần tìm m.`],chk:()=>true}}});
them('tln','h9-20-phan',20,'VD',r=>{for(;;){const S=r.nz(-7,7),P=r.nz(-9,9),D=S*S-4*P;if(D<=0)continue;const k=r.int(0,2),h=r.int(2,3),B=S*S-2*P;
  const M=k===1?P+S+1:P,Tu=k===0?B:k===1?S+2:h*B-S;if(!M||!Tu)continue;const v=Tu/M;if(!Number.isInteger(v*2)||Math.abs(v)>99)continue;
  const de=[`${fr(n1,n2)} + ${fr(n2,n1)}`,`${fr(1,`${n1} + 1`)} + ${fr(1,`${n2} + 1`)}`,`${fr(`${h}${n2} − 1`,n1)} + ${fr(`${h}${n1} − 1`,n2)}`][k];
  return{kind:'tln',stem:`Phương trình ${bac2(-S,P)} = 0 có hai nghiệm ${n1}, ${n2}. Không giải phương trình, tính ${I('Q')} = ${de}.`,ans:v,unit:'',sol:`Q = ${fmt(v)}.`,
    giai:[`Δ = ${D} > 0. Theo Viète: ${n1} + ${n2} = ${sg(S)}, ${n1}${n2} = ${sg(P)}${k===1?'':' ≠ 0 nên hai mẫu đều khác 0'}.`,
      `Quy đồng rồi đưa tử và mẫu về tổng, tích: ${I('Q')} = ${[fr(`${n1}² + ${n2}²`,`${n1}${n2}`),fr(`(${n1} + ${n2}) + 2`,`${n1}${n2} + (${n1} + ${n2}) + 1`),fr(`${h}(${n1}² + ${n2}²) − (${n1} + ${n2})`,`${n1}${n2}`)][k]}.`,
      ...(k===1?[]:[`${n1}² + ${n2}² = (${n1} + ${n2})² − 2${n1}${n2} = ${S*S} − 2·${ng(P)} = ${B}.`]),
      `Thay số: ${I('Q')} = ${[fr(B,sg(P)),fr(`${sg(S)} + 2`,`${sg(P)} + ${ng(S)} + 1`),fr(`${h}·${B} − ${ng(S)}`,sg(P))][k]} = ${fmt(v)}.`],
    chk:()=>{const a=(S-Math.sqrt(D))/2,b=(S+Math.sqrt(D))/2,q=[a/b+b/a,1/(a+1)+1/(b+1),(h*b-1)/a+(h*a-1)/b][k];return Math.abs(q-v)<1e-9}}}});
them('tln','h9-20-hai',20,'TH',r=>{const vuon=r.chance(.5);let p,q;do{p=vuon?r.int(4,20):r.int(-9,12);q=vuon?r.int(4,24):r.int(-9,14)}while(p>=q||!p||!q||p===-q);
  const S=p+q,P=p*q,D=S*S-4*P,s=Math.sqrt(D),cuoi=[`Hai số là hai nghiệm của phương trình ${bac2(-S,P)} = 0.`,`Δ = ${ng(S)}² − 4·${ng(P)} = ${D}, √Δ = ${s}. Hai nghiệm là ${sg(q)} và ${sg(p)}.`];
  return vuon?{kind:'tln',stem:`Một mảnh đất hình chữ nhật có chu vi ${2*S} m và diện tích ${P} m². Tính chiều dài của mảnh đất (đơn vị: m).`,ans:q,unit:'m',sol:`Chiều dài ${q} m.`,
      giai:[`Nửa chu vi bằng ${S} m, nên chiều dài và chiều rộng có tổng ${S}, tích ${P}.`,...cuoi,`Chiều dài là số lớn hơn: ${q} m.`],chk:()=>true}
    :{kind:'tln',stem:`Hai số có tổng bằng ${sg(S)} và tích bằng ${sg(P)}. Tìm số lớn hơn.`,ans:q,unit:'',sol:`Số lớn hơn là ${sg(q)}.`,giai:[...cuoi,`Số lớn hơn là ${sg(q)}.`],chk:()=>true}});

/* ---- Bài 21 ---- */
them('tln','h9-21-work',21,'VD',r=>{const C=[['Một tổ may dự định may','bộ quần áo','may'],['Một đội công nhân dự định trồng','cây','trồng'],['Một xưởng dự định làm','sản phẩm','làm']];
  for(;;){const x=r.int(10,60),k=r.pick([2,3,4,5,10]),t=r.int(1,5);if(t*x%k)continue;const N=t*x*(x+k)/k;if(N>1500||N<100)continue;const [a,b,c]=r.pick(C),A=N*k/t,s=2*x+k;
    return{kind:'tln',stem:`${a} ${N} ${b} trong một số ngày, số ${b} ${c} mỗi ngày như nhau. Thực tế mỗi ngày ${c} thêm được ${k} ${b} nên hoàn thành sớm hơn dự định ${t} ngày. Hỏi theo dự định, mỗi ngày phải ${c} bao nhiêu ${b}?`,ans:x,unit:b,sol:`x = ${x}.`,
      giai:[`Gọi x là số ${b} ${c} mỗi ngày theo dự định (x là số nguyên dương). Thực tế mỗi ngày ${c} được x + ${k}.`,`Số ngày dự định là ${fr(N,'x')}, số ngày thực tế là ${fr(N,`x + ${k}`)}. Sớm hơn ${t} ngày nên ${fr(N,'x')} − ${fr(N,`x + ${k}`)} = ${t}.`,
        `Khử mẫu, thu gọn: x² + ${k}x − ${A} = 0.`,`Δ = ${k}² + 4·${A} = ${s*s}, √Δ = ${s}. Hai nghiệm là x = ${x} (nhận) và x = −${x+k} (loại).`,`Theo dự định, mỗi ngày phải ${c} ${x} ${b}.`],chk:()=>N/x-N/(x+k)===t&&A===x*(x+k)}}});
them('tln','h9-21-boat',21,'VD',r=>{for(;;){const v=r.int(2,6),x=r.int(v+6,36),t=r.pick([.5,1,1.5,2]),S=t*(x*x-v*v)/(2*v);if(!Number.isInteger(S)||S>150||S<20)continue;
    const nx=S/(x+v),ng_=S/(x-v);if(!Number.isInteger(nx*2)||!Number.isInteger(ng_*2))continue;
    return{kind:'tln',stem:`Một ca nô đi xuôi dòng ${S} km rồi quay về ngược dòng ${S} km. Thời gian đi ngược dòng nhiều hơn thời gian đi xuôi dòng ${fmt(t)} giờ. Biết vận tốc dòng nước là ${v} km/h, tính vận tốc của ca nô khi nước yên lặng (đơn vị: km/h).`,ans:x,unit:'km/h',sol:`x = ${x}.`,
      giai:[`Gọi x (km/h) là vận tốc của ca nô khi nước yên lặng, điều kiện x > ${v}. Xuôi dòng ca nô đi với vận tốc x + ${v}, ngược dòng x − ${v}.`,`Ngược dòng lâu hơn ${fmt(t)} giờ nên ${fr(S,`x − ${v}`)} − ${fr(S,`x + ${v}`)} = ${fmt(t)}.`,
        `Khử mẫu: ${S}(x + ${v}) − ${S}(x − ${v}) = ${t===1?'':fmt(t)}(x² − ${v*v}), tức là ${2*S*v} = ${t===1?'':fmt(t)}(x² − ${v*v}).`,`x² = ${2*S*v/t} + ${v*v} = ${x*x}, nên x = ${x} (nhận) hoặc x = −${x} (loại).`,`Vận tốc của ca nô khi nước yên lặng là ${x} km/h.`],chk:()=>Math.abs(ng_-nx-t)<1e-9}}});
them('tln','h9-21-rate',21,'VD',r=>{const tien=r.chance(.6),p=tien?r.int(4,12):r.int(1,5),A=tien?100*r.int(1,5):10000*r.int(1,9),B=Math.round(A*(100+p)**2/100)/100,so=n=>fmt(n).replace(/^(\d+)(\d{3})(?=,|$)/,'$1 $2');
  return{kind:'tln',stem:tien?`Một người gửi ${A} triệu đồng vào ngân hàng với kì hạn 1 năm, sau mỗi năm tiền lãi được nhập vào vốn. Sau 2 năm, người đó nhận được cả vốn và lãi là ${so(B)} triệu đồng. Biết lãi suất hai năm như nhau, tính lãi suất mỗi năm (đơn vị: %).`
      :`Dân số của một xã hiện nay là ${so(A)} người. Sau 2 năm, dân số xã đó là ${so(B)} người. Biết tỉ lệ tăng dân số hai năm như nhau, hỏi mỗi năm dân số xã đó tăng bao nhiêu phần trăm?`,ans:p,unit:'%',sol:`x = ${p}%.`,
    giai:[`Gọi ${tien?'lãi suất':'tỉ lệ tăng'} mỗi năm là x, viết dưới dạng số thập phân, x > 0.`,`Sau 1 năm có ${so(A)}(1 + x). Sau 2 năm có ${so(A)}(1 + x)², nên ${so(A)}(1 + x)² = ${so(B)}.`,
      `(1 + x)² = ${so(B)} : ${so(A)} = ${String(((100+p)**2/1e4).toFixed(4)).replace(/0+$/,'').replace('.',',')}, suy ra 1 + x = ${fmt((100+p)/100)} hoặc 1 + x = −${fmt((100+p)/100)}.`,`Vì x > 0 nên x = ${fmt(p/100)} = ${p}%.`],chk:()=>Math.abs(A*(1+p/100)**2-B)<1e-6}});

/* ---- Bài 26 ---- */
const pso=(a,b)=>{const g=(m,n)=>n?g(n,m%n):m,d=g(a,b);return[a/d,b/d]},lam2=v=>Math.round(v*100)/100;
/* câu xác suất trắc nghiệm: k kết quả thuận lợi trên n */
const cauXS=(r,stem,k,n,giai)=>{const G=g=>fr(...pso(g,n)),gt=(a,b)=>a/b,D=k/n,W=[];for(const [a,b] of r.shuffle([[k+1,n],[k-1,n],[n-k,n],[k+2,n],[k,n+k],[k+3,n],[k-2,n]]))if(a>0&&a<b&&Math.abs(gt(a,b)-D)>1e-9&&!W.some(w=>Math.abs(gt(...w)-gt(a,b))<1e-9))W.push([a,b]);
  return mkTxt(r,{stem,correct:G(k),wrongs:W.slice(0,3).map(w=>fr(...pso(...w))),sol:`P = ${fr(k,n)}.`,giai:[...giai,`P = ${fr(k,n)}${pso(k,n)[1]===n?'':` = ${G(k)}`}.`],chk:()=>k>0&&k<n})};
them('nlc','h9-26-xuthe',26,'TH',r=>{const n=r.int(4,8),S=[...Array(n).keys()].map(i=>i+1),B=r.pick([['số chẵn',v=>v%2===0],['số lẻ',v=>v%2===1],[`số lớn hơn ${n-2}`,v=>v>n-2],['số chia hết cho 3',v=>v%3===0]]),m=r.pick(['mặt sấp','mặt ngửa']),K=m==='mặt sấp'?'S':'N',L=S.filter(B[1]);
  return cauXS(r,`Bạn Hà gieo một đồng xu cân đối và rút ngẫu nhiên một thẻ từ hộp có ${n} thẻ ghi các số 1, 2, …, ${n}. Xác suất của biến cố “Đồng xu xuất hiện ${m} và thẻ rút được ghi ${B[0]}” là`,L.length,2*n,
    [`Kẻ bảng 2 dòng (S, N), ${n} cột (thẻ 1 đến ${n}): không gian mẫu có 2 · ${n} = ${2*n} kết quả. Đồng xu cân đối, thẻ rút ngẫu nhiên nên các kết quả đồng khả năng.`,`Kết quả thuận lợi: ${L.map(v=>`(${K}; ${v})`).join(', ')}. Có ${L.length} kết quả.`])});
them('tln','h9-26-haitui',26,'VD',r=>{for(;;){const A=r.shuffle([1,2,3,4,5,6]).slice(0,r.int(2,3)).sort(),B=r.shuffle([0,1,2,3,4,5,6,7]).slice(0,r.int(3,4)).sort(),V=[],m=r.int(2,5)*10+r.int(1,8);
  const e=r.pick([['chia hết cho 3',v=>v%3===0],['là số chẵn',v=>v%2===0],['chia hết cho 5',v=>v%5===0],[`lớn hơn ${m}`,v=>v>m]]);for(const a of A)for(const b of B)V.push(10*a+b);const T1=V.filter(e[1]),n=V.length;if(!T1.length||T1.length>n-2)continue;const p=lam2(T1.length/n),kh=Math.abs(p-T1.length/n)<1e-9;
  return{kind:'tln',stem:`Túi I có các thẻ ghi số ${A.join('; ')}. Túi II có các thẻ ghi số ${B.join('; ')}. Rút ngẫu nhiên từ mỗi túi một thẻ rồi ghép thành số có hai chữ số, thẻ túi I là chữ số hàng chục, thẻ túi II là chữ số hàng đơn vị. Tính xác suất để số tạo thành ${e[0]} (viết dưới dạng số thập phân, làm tròn đến hàng phần trăm nếu cần).`,ans:p,unit:'',sol:`P = ${fr(T1.length,n)}.`,
    giai:[`Kẻ bảng ${A.length} dòng, ${B.length} cột, được ${A.length} · ${B.length} = ${n} số đồng khả năng: ${V.join(', ')}.`,`Các số ${e[0]}: ${T1.join(', ')}. Có ${T1.length} số.`,`P = ${fr(T1.length,n)} ${kh?'=':'≈'} ${fmt(p)}.`],chk:()=>true}}});

/* ---- Bài 27 ---- */
const O_=I('O'),AB_=I('AB');
them('tln','h9-27-day',27,'VD',r=>{const a=r.int(4,11)*10,c=r.int(3,10)*10;if(a===c)return T.tln['h9-27-day'].gen(r);
  /* AB, CD cắt nhau tại X trong đường tròn; cung nhỏ AC = a, cung nhỏ BD = c; góc AXC = (a+c)/2 */
  const P={A:onC(1,180+a/2-10),C:onC(1,180-a/2-10),B:onC(1,c/2+12),D:onC(1,-c/2+12)},[x1,y1]=P.A,[x2,y2]=P.B,[x3,y3]=P.C,[x4,y4]=P.D,t=((x3-x1)*(y4-y3)-(y3-y1)*(x4-x3))/((x2-x1)*(y4-y3)-(y2-y1)*(x4-x3));P.X=[x1+t*(x2-x1),y1+t*(y2-y1)];P.O=[0,0];
  const h=fig9(P,{circ:[['O',1]],segs:[['A','B'],['C','D']],dashed:[['A','D']],lc:'O',w:180,h:180,off:{X:[0,-9],O:[-2,14]}}),v=(a+c)/2;
  return{kind:'tln',stem:`Hai dây ${AB_} và ${I('CD')} của đường tròn (${O_}) cắt nhau tại điểm ${I('X')} nằm trong đường tròn (hình vẽ).${h}Biết cung nhỏ ${I('AC')} có số đo ${a}°, cung nhỏ ${I('BD')} có số đo ${c}°. Tính số đo góc ${I('AXC')} (đơn vị: độ).`,ans:v,unit:'°',sol:`∠AXC = ${v}°.`,
    giai:[`Nối AD để đưa về hai góc nội tiếp.`,`Góc ADC chắn cung nhỏ AC nên ∠ADC = ${a}° : 2 = ${a/2}°. Góc DAB chắn cung nhỏ BD nên ∠DAB = ${c}° : 2 = ${c/2}°.`,`Góc AXC là góc ngoài tại X của tam giác AXD nên ∠AXC = ∠ADC + ∠DAB = ${a/2}° + ${c/2}° = ${v}°.`],chk:()=>{const u=[P.A[0]-P.X[0],P.A[1]-P.X[1]],w=[P.C[0]-P.X[0],P.C[1]-P.X[1]];return Math.abs(Math.acos((u[0]*w[0]+u[1]*w[1])/Math.hypot(...u)/Math.hypot(...w))*180/Math.PI-v)<1e-6}}});
them('tln','h9-27-dk',27,'TH',r=>{const g=r.int(18,72),k=r.int(0,1),P={O:[0,0],A:[-1,0],B:[1,0],C:onC(1,2*g)};if(k)P.D=onC(1,g>45?235:300);
  const segs=[['A','B'],['A','C'],['C','B'],...(k?[['A','D'],['D','C']]:[])],h=fig9(P,{circ:[['O',1]],segs,right:k?[]:[['A','C','B']],lc:'O',off:{O:[0,13]},w:180,h:180});
  return k?{kind:'tln',stem:`Cho đường tròn (${O_}) đường kính ${AB_}. Điểm ${I('C')} thuộc đường tròn sao cho ∠${I('BAC')} = ${g}°; điểm ${I('D')} thuộc cung ${AB_} không chứa ${I('C')} (hình vẽ).${h}Tính số đo góc ${I('ADC')} (đơn vị: độ).`,ans:90-g,unit:'°',sol:`∠ADC = ∠ABC = ${90-g}°.`,
      giai:['AB là đường kính nên góc nội tiếp ACB chắn nửa đường tròn, ∠ACB = 90°.',`Tam giác ABC vuông tại C: ∠ABC = 90° − ${g}° = ${90-g}°.`,`∠ADC và ∠ABC cùng chắn cung AC nên bằng nhau: ∠ADC = ${90-g}°.`],chk:()=>true}
    :{kind:'tln',stem:`Cho đường tròn (${O_}) đường kính ${AB_} và điểm ${I('C')} thuộc đường tròn sao cho ∠${I('BAC')} = ${g}° (hình vẽ).${h}Tính số đo góc ${I('ABC')} (đơn vị: độ).`,ans:90-g,unit:'°',sol:`∠ABC = ${90-g}°.`,
      giai:['AB là đường kính nên góc nội tiếp ACB chắn nửa đường tròn, ∠ACB = 90°.',`Tam giác ABC vuông tại C nên ∠ABC = 90° − ${g}° = ${90-g}°.`],chk:()=>true}});

/* ---- Bài 28 ---- */
them('tln','h9-28-bic',28,'VD',r=>{const A=r.int(20,60)*2,k=r.int(0,1),B=2*r.int(15,Math.floor((180-A)/2)-15),C=180-A-B;
  return k?{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ∠${I('A')} = ${A}°. Gọi ${I('I')} là tâm đường tròn nội tiếp tam giác. Tính số đo góc ${I('BIC')} (đơn vị: độ).`,ans:90+A/2,unit:'°',sol:`∠BIC = ${90+A/2}°.`,
      giai:['I là giao điểm ba đường phân giác trong nên ∠IBC và ∠ICB lần lượt bằng nửa ∠B và nửa ∠C.',`∠B + ∠C = 180° − ${A}° = ${180-A}°, suy ra ∠IBC + ∠ICB = ${180-A}° : 2 = ${90-A/2}°.`,`Trong tam giác BIC: ∠BIC = 180° − ${90-A/2}° = ${90+A/2}°.`],chk:()=>true}
    :{kind:'tln',stem:`Cho tam giác ${I('ABC')} có ∠${I('B')} = ${B}°, ∠${I('C')} = ${C}°. Gọi ${I('I')} là tâm đường tròn nội tiếp tam giác. Tính số đo góc ${I('BIC')} (đơn vị: độ).`,ans:180-(B+C)/2,unit:'°',sol:`∠BIC = ${180-(B+C)/2}°.`,
      giai:[`BI, CI là các tia phân giác: ∠IBC = ${B}° : 2 = ${B/2}°, ∠ICB = ${C}° : 2 = ${C/2}°.`,`Trong tam giác BIC: ∠BIC = 180° − (${B/2}° + ${C/2}°) = ${180-(B+C)/2}°.`],chk:()=>true}});
them('nlc','h9-28-canh',28,'TH',r=>{const k=r.int(1,9),noi=r.chance(.5),a=noi?6*k:3*k,R=`${k===1?'':k}√3`;   /* r = a√3/6 = k√3 khi a = 6k; R = a√3/3 = k√3 khi a = 3k */
  return mkNum(r,{stem:`Đường tròn ${noi?'nội tiếp':'ngoại tiếp'} một tam giác đều có bán kính ${R} cm. Độ dài cạnh của tam giác đều đó là`,correct:a,cands:[3*k,6*k,2*k,9*k,12*k,k],f:v=>v+' cm',sol:`a = ${a} cm.`,
    giai:[`Tam giác đều cạnh a có ${noi?`r = ${fr('a√3',6)}`:`R = ${fr('a√3',3)}`}.`,`${fr('a√3',noi?6:3)} = ${R}, suy ra a = ${k===1?'':`${noi?6:3} · ${k} = `}${a} (cm).`],chk:()=>Math.abs(a*Math.sqrt(3)/(noi?6:3)-k*Math.sqrt(3))<1e-9})});
them('tln','h9-28-r',28,'VD',r=>{const [p,q,h]=r.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[7,24,25],[20,21,29],[15,20,25],[10,24,26]]),[b,c]=r.chance(.5)?[p,q]:[q,p],R=(p+q-h)/2,bc=r.chance(.5);
  return{kind:'tln',stem:`Cho tam giác ${I('ABC')} vuông tại ${I('A')} có ${I('AB')} = ${b} cm, ${bc?I('BC')+` = ${h}`:I('AC')+` = ${c}`} cm. Tính bán kính đường tròn nội tiếp tam giác (đơn vị: cm).`,ans:R,unit:'cm',sol:`r = ${R}.`,
    giai:[bc?`Theo định lí Pythagore: AC² = ${h}² − ${b}² = ${c*c}, AC = ${c} cm.`:`Theo định lí Pythagore: BC² = ${b}² + ${c}² = ${h*h}, BC = ${h} cm.`,`Diện tích tam giác: S = ${b} · ${c} : 2 = ${p*q/2} (cm²).`,`Mặt khác S = r(AB + AC + BC) : 2 = r · ${p+q+h} : 2 = ${(p+q+h)/2}r.`,`${(p+q+h)/2}r = ${p*q/2}, suy ra r = ${R} (cm).`],chk:()=>R*(p+q+h)/2===p*q/2}});

/* ---- Bài 29 ---- */
them('tln','h9-29-hcn',29,'TH',r=>{const [p,q,h]=r.pick([[6,8,10],[12,16,20],[10,24,26],[9,12,15],[5,12,13],[8,15,17],[7,24,25],[18,24,30],[16,30,34]]),k=r.int(0,2);
  if(k===0)return{kind:'tln',stem:`Hình chữ nhật ${I('ABCD')} có ${I('AB')} = ${q} cm, ${I('BC')} = ${p} cm. Tính bán kính đường tròn ngoại tiếp hình chữ nhật (đơn vị: cm).`,ans:h/2,unit:'cm',sol:`R = ${fmt(h/2)}.`,giai:['Tâm đường tròn ngoại tiếp là giao điểm hai đường chéo, đường chéo AC là đường kính.',`AC² = ${q}² + ${p}² = ${h*h}, AC = ${h} cm.`,`R = ${h} : 2 = ${fmt(h/2)} (cm).`],chk:()=>p*p+q*q===h*h};
  if(k===1)return{kind:'tln',stem:`Hình chữ nhật có chiều dài ${q} cm nội tiếp đường tròn bán kính ${fmt(h/2)} cm. Tính diện tích hình chữ nhật (đơn vị: cm²).`,ans:p*q,unit:'cm²',sol:`S = ${p*q}.`,giai:[`Đường chéo hình chữ nhật là đường kính: 2 · ${fmt(h/2)} = ${h} (cm).`,`Chiều rộng: √(${h}² − ${q}²) = √${p*p} = ${p} (cm).`,`Diện tích: ${q} · ${p} = ${p*q} (cm²).`],chk:()=>true};
  const R=r.int(2,20);return{kind:'tln',stem:`Tính diện tích hình vuông nội tiếp đường tròn bán kính ${R} cm (đơn vị: cm²).`,ans:2*R*R,unit:'cm²',sol:`S = ${2*R*R}.`,giai:[`Đường chéo hình vuông là đường kính, bằng ${2*R} cm.`,`Gọi cạnh hình vuông là a. Theo định lí Pythagore: a² + a² = ${2*R}² = ${4*R*R}.`,`Diện tích hình vuông là a² = ${4*R*R} : 2 = ${2*R*R} (cm²).`],chk:()=>true}});
them('tln','h9-29-ngoai',29,'TH',r=>{const a=r.int(60,120),b=r.int(60,120);if(a===90)return T.tln['h9-29-ngoai'].gen(r);const k=r.int(0,1);
  if(k)return{kind:'tln',stem:`Cho tứ giác ${I('ABCD')} nội tiếp đường tròn có ∠${I('A')} = ${a}°. Trên tia đối của tia ${I('CB')} lấy điểm ${I('E')}. Tính số đo góc ${I('DCE')} (đơn vị: độ).`,ans:a,unit:'°',sol:`∠DCE = ${a}°.`,giai:[`∠A và ∠BCD là hai góc đối của tứ giác nội tiếp: ∠BCD = 180° − ${a}° = ${180-a}°.`,`∠DCE kề bù với ∠BCD: ∠DCE = 180° − ${180-a}° = ${a}°.`,'Góc ngoài tại một đỉnh bằng góc trong ở đỉnh đối diện.'],chk:()=>true};
  const m=r.int(2,5),n=r.int(1,4),t=180/(m+n);if(m===n||!Number.isInteger(t))return T.tln['h9-29-ngoai'].gen(r);
  return{kind:'tln',stem:`Tứ giác ${I('ABCD')} nội tiếp đường tròn có ∠${I('A')} : ∠${I('C')} = ${m} : ${n}. Tính số đo góc ${I('A')} (đơn vị: độ).`,ans:m*t,unit:'°',sol:`∠A = ${m*t}°.`,giai:['∠A và ∠C là hai góc đối của tứ giác nội tiếp nên ∠A + ∠C = 180°.',`Chia 180° thành ${m} + ${n} = ${m+n} phần bằng nhau, mỗi phần ${t}°.`,`∠A = ${m} · ${t}° = ${m*t}°.`],chk:()=>true}});
/* nhận ra lí do để kết luận tứ giác nội tiếp trong bài đường cao */
them('nlc','h9-29-cm',29,'VD',r=>{const A=r.pick(['A','B','C']),[B,C]=['A','B','C'].filter(x=>x!==A),k=r.int(0,2),g=s=>`∠${I(s)}`,tg=s=>[...s].sort().join(''),TG=`Cho tam giác nhọn ${I('ABC')}, các đường cao ${I(B+'E')} và ${I(C+'F')} cắt nhau tại ${I('H')} (${I('E')} thuộc ${I(tg(A+C))}, ${I('F')} thuộc ${I(tg(A+B))}). `;
  const H=[`Tứ giác nào sau đây nội tiếp đường tròn đường kính ${I(A+'H')}?`,`Tứ giác nào sau đây nội tiếp đường tròn đường kính ${I(B+C)}?`,`Tâm đường tròn ngoại tiếp tứ giác ${I(B+'CEF'.replace('C',C))} là`][k];
  if(k===2)return mkTxt(r,{stem:TG+H,correct:`Trung điểm của ${I(B+C)}`,wrongs:[`Trung điểm của ${I(A+'H')}`,`Điểm ${I('H')}`,`Trung điểm của ${I('EF')}`],sol:`Hai tam giác vuông chung cạnh huyền ${B+C}.`,giai:[`${B}E và ${C}F là đường cao nên hai góc ${B}E${C} và ${B}F${C} đều bằng 90°.`,`Tam giác ${B}E${C} và tam giác ${B}F${C} vuông, chung cạnh huyền ${B+C}, nên bốn điểm ${B}, ${C}, E, F cùng thuộc đường tròn đường kính ${B+C}.`,`Tâm là trung điểm của ${B+C}.`],chk:()=>true});
  const D=k===0?A+'EHF':B+C+'EF';
  return mkTxt(r,{stem:TG+H,correct:I(D),wrongs:[k===0?B+C+'EF':A+'EHF',B+'FHC'.replace('C',C),A+'E'+C+'F',A+B+'HE'].map(I),sol:D,giai:k===0?[`${B}E ⊥ ${tg(A+C)} nên ∠${A}EH = 90°. ${C}F ⊥ ${tg(A+B)} nên ∠${A}FH = 90°.`,`Hai tam giác ${A}EH và ${A}FH vuông, chung cạnh huyền ${A}H, nên ${A}, E, H, F cùng thuộc đường tròn đường kính ${A}H.`,`Tứ giác cần tìm là ${D}.`]:[`${B}E, ${C}F là đường cao nên ∠${B}E${C} = ∠${B}F${C} = 90°.`,`Hai tam giác vuông này chung cạnh huyền ${B+C} nên ${B}, ${C}, E, F cùng thuộc đường tròn đường kính ${B+C}.`,`Tứ giác cần tìm là ${D}.`],chk:()=>true})});

/* ---- Bài 31 ---- */
const tron1=v=>Math.round(v*10)/10;
them('tln','h9-31-nguoc',31,'VD',r=>{const R=r.int(2,9),k=r.int(0,3),h=r.int(3,k===2?6:15);
  if(k===0)return{kind:'tln',stem:`Hình trụ có diện tích xung quanh ${2*R*h}π cm² và chiều cao ${h} cm. Tính bán kính đáy (đơn vị: cm).`,ans:R,unit:'cm',sol:`r = ${R}.`,giai:['Viết công thức có đại lượng cần tìm: S_xq = 2πrh.'.replace('S_xq','S'+sub('xq')),`Thay số: 2π · r · ${h} = ${2*R*h}π, tức là ${2*h}r = ${2*R*h}.`,`r = ${2*R*h} : ${2*h} = ${R} (cm).`],chk:()=>true};
  if(k===1)return{kind:'tln',stem:`Hình trụ có thể tích ${R*R*h}π cm³ và bán kính đáy ${R} cm. Tính chiều cao (đơn vị: cm).`,ans:h,unit:'cm',sol:`h = ${h}.`,giai:['Viết công thức có đại lượng cần tìm: V = πr²h.',`Thay số: π · ${R}² · h = ${R*R*h}π, tức là ${R*R}h = ${R*R*h}.`,`h = ${R*R*h} : ${R*R} = ${h} (cm).`],chk:()=>true};
  if(k===2)return{kind:'tln',stem:`Hình nón có thể tích ${R*R*h}π cm³ và bán kính đáy ${R} cm. Tính chiều cao (đơn vị: cm).`,ans:3*h,unit:'cm',sol:`h = ${3*h}.`,giai:[`Thể tích hình nón: V = ${fr(1,3)}πr²h.`,`Thay số: ${fr(1,3)}π · ${R}² · h = ${R*R*h}π, nên ${R*R}h = 3 · ${R*R*h} = ${3*R*R*h}.`,`h = ${3*R*R*h} : ${R*R} = ${3*h} (cm).`],chk:()=>true};
  const l=R+r.int(2,9);return{kind:'tln',stem:`Hình nón có diện tích xung quanh ${R*l}π cm² và đường sinh ${l} cm. Tính bán kính đáy (đơn vị: cm).`,ans:R,unit:'cm',sol:`r = ${R}.`,giai:[`Diện tích xung quanh hình nón: S${sub('xq')} = πrl.`,`Thay số: π · r · ${l} = ${R*l}π, nên r = ${R*l} : ${l} = ${R} (cm).`],chk:()=>true}});
them('tln','h9-31-lit',31,'VD',r=>{const [ten,R,h]=r.pick([['Một thùng nước hình trụ',r.int(4,8)*5,r.int(5,12)*10],['Một thùng sơn hình trụ',r.int(10,16),r.int(20,36)],['Một bể cá hình trụ',r.int(4,7)*5,r.int(4,8)*10]]),dk=r.chance(.5),V=Math.PI*R*R*h/1000;if(Math.abs(V*10-Math.floor(V*10)-.5)<.03)return T.tln['h9-31-lit'].gen(r);
  return{kind:'tln',stem:`${ten} có ${dk?`đường kính đáy ${2*R} cm`:`bán kính đáy ${R} cm`} và chiều cao ${h} cm (đo ở trong lòng). Hỏi khi đầy, thùng chứa được bao nhiêu lít? (làm tròn kết quả đến hàng phần mười)`.replace('thùng chứa',ten.includes('bể')?'bể chứa':'thùng chứa'),ans:tron1(V),unit:'lít',sol:`V ≈ ${fmt(tron1(V))} lít.`,
    giai:[...(dk?[`Bán kính đáy: ${2*R} : 2 = ${R} (cm).`]:[]),`V = πr²h = π · ${R}² · ${h} = ${R*R*h}π (cm³).`,`1 lít = 1 dm³ = 1000 cm³ nên V = ${fmt(R*R*h/1000)}π dm³ ≈ ${fmtAns(tron1(V))} lít.`],chk:()=>Math.abs(V*10-Math.floor(V*10)-.5)>.02}});
them('tln','h9-31-ghep',31,'VD',r=>{const R=r.int(2,9),h=r.int(4,14),k=3*r.int(1,4),V=R*R*h+R*R*k/3,kh=r.chance(.5);
  if(kh&&k<h)return{kind:'tln',stem:`Từ một khối gỗ hình trụ có bán kính đáy ${R} cm, chiều cao ${h} cm, người ta khoét bỏ một hình nón có cùng đáy với hình trụ và chiều cao ${k} cm. Thể tích phần gỗ còn lại bằng ${I('k')}π cm³. Tìm ${I('k')}.`,ans:R*R*h-R*R*k/3,unit:'',sol:`k = ${R*R*h-R*R*k/3}.`,
    giai:[`Phần còn lại bằng hình trụ bớt đi hình nón.`,`Hình trụ: π · ${R}² · ${h} = ${R*R*h}π (cm³).`,`Hình nón: ${fr(1,3)}π · ${R}² · ${k} = ${R*R*k/3}π (cm³).`,`Còn lại: ${R*R*h}π − ${R*R*k/3}π = ${R*R*h-R*R*k/3}π (cm³).`],chk:()=>true};
  return{kind:'tln',stem:`Một chiếc lều gồm phần thân hình trụ có bán kính đáy ${R} m, chiều cao ${h} m và phần mái hình nón có cùng bán kính đáy, chiều cao ${k} m. Thể tích của cả lều bằng ${I('k')}π m³. Tìm ${I('k')}.`,ans:V,unit:'',sol:`k = ${V}.`,
    giai:['Thể tích cả lều bằng thể tích hình trụ cộng thể tích hình nón.',`Hình trụ: π · ${R}² · ${h} = ${R*R*h}π (m³).`,`Hình nón: ${fr(1,3)}π · ${R}² · ${k} = ${R*R*k/3}π (m³).`,`Cả lều: ${R*R*h}π + ${R*R*k/3}π = ${V}π (m³).`],chk:()=>true}});

/* ---- Bài 32 ---- */
them('tln','h9-32-nguoc',32,'VD',r=>{const R=r.int(2,12),k=r.int(0,2),V=4*R**3/3;
  if(k===0)return{kind:'tln',stem:`Một mặt cầu có diện tích ${4*R*R}π cm². Tính bán kính của mặt cầu (đơn vị: cm).`,ans:R,unit:'cm',sol:`R = ${R}.`,giai:[`S = 4πR² nên 4πR² = ${4*R*R}π.`,`R² = ${4*R*R} : 4 = ${R*R}, R > 0 nên R = ${R} (cm).`],chk:()=>true};
  if(k===1)return{kind:'tln',stem:`Một hình cầu có thể tích ${Number.isInteger(V)?V+'π':fr(4*R**3+'π',3)} cm³. Tính bán kính của hình cầu (đơn vị: cm).`,ans:R,unit:'cm',sol:`R = ${R}.`,giai:[`V = ${fr(4,3)}πR³ nên ${fr(4,3)}R³ = ${Number.isInteger(V)?V:fr(4*R**3,3)}.`,`R³ = ${R**3}, suy ra R = ${R} (cm).`],chk:()=>true};
  const m=r.pick([2,3]);return{kind:'tln',stem:`Bán kính của một quả bóng tăng gấp ${m} lần thì thể tích của nó tăng gấp bao nhiêu lần?`+` (Lúc đầu bán kính là ${R} cm.)`,ans:m**3,unit:'lần',sol:`${m}³ = ${m**3}.`,giai:[`Bán kính lúc sau: ${m} · ${R} = ${m*R} (cm).`,`Thể tích lúc đầu ${fr(4,3)}π · ${R}³, lúc sau ${fr(4,3)}π · ${m*R}³.`,`Tỉ số hai thể tích: (${m*R} : ${R})³ = ${m}³ = ${m**3} (lần).`],chk:()=>true}});
them('tln','h9-32-hop',32,'VD',r=>{const R=r.int(3,9),n=r.int(2,4),k=r.int(0,1),tr=2*n*R**3,c=4*n*R**3/3;
  if(k&&Number.isInteger(c))return{kind:'tln',stem:`Một hộp hình trụ chứa vừa khít ${n} quả bóng hình cầu bán kính ${R} cm xếp chồng lên nhau (bóng chạm hai đáy và mặt bên của hộp). Phần không gian trong hộp không bị bóng chiếm có thể tích ${I('k')}π cm³. Tìm ${I('k')}.`,ans:tr-c,unit:'',sol:`k = ${tr-c}.`,
    giai:[`Hộp có bán kính đáy ${R} cm, chiều cao bằng ${n} đường kính bóng: ${n} · ${2*R} = ${2*n*R} (cm).`,`Thể tích hộp: π · ${R}² · ${2*n*R} = ${tr}π (cm³).`,`Thể tích ${n} quả bóng: ${n} · ${fr(4,3)}π · ${R}³ = ${c}π (cm³).`,`Phần còn trống: ${tr}π − ${c}π = ${tr-c}π (cm³).`],chk:()=>true};
  const h=r.int(4,12);return{kind:'tln',stem:`Một viên thuốc gồm phần giữa hình trụ bán kính đáy ${R} mm, chiều cao ${h} mm và hai đầu là hai nửa hình cầu cùng bán kính ${R} mm. Diện tích bề mặt của viên thuốc bằng ${I('k')}π mm². Tìm ${I('k')}.`,ans:2*R*h+4*R*R,unit:'',sol:`k = ${2*R*h+4*R*R}.`,
    giai:['Bề mặt viên thuốc gồm mặt xung quanh hình trụ và hai nửa mặt cầu, tức là một mặt cầu. Hai đáy hình trụ bị che, không tính.',`Mặt xung quanh hình trụ: 2π · ${R} · ${h} = ${2*R*h}π (mm²).`,`Mặt cầu: 4π · ${R}² = ${4*R*R}π (mm²).`,`Tổng: ${2*R*h}π + ${4*R*R}π = ${2*R*h+4*R*R}π (mm²).`],chk:()=>true}});
}
