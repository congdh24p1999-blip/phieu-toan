/* Dạng câu chỉ dùng ở trang bài học Toán 9: bù những dạng SGK và đề vào 10 có mà ngân hàng chưa có câu chấm máy.
   Không đăng kí vào ngân hàng chung (core.js) để đề, phiếu theo mã cũ không đổi. Chạy sau khi tải mon/toan.js, lop/9.js.
   Kiểm tra: node tools/kiem-tra-hoc.js */
{
const X=I('x'),X2=X+sup(2),n1=X+sub(1),n2=X+sub(2),ng=n=>n<0?`(${sg(n)})`:sg(n),dau=n=>n<0?'−':'+';
/* x² + bx + c */
const bac2=(b,c,v=X)=>v+sup(2)+(b?` ${dau(b)} ${Math.abs(b)===1?'':Math.abs(b)}${v}`:'')+(c?` ${dau(c)} ${Math.abs(c)}`:'');
const them=(kind,id,l,lv,gen)=>{T[kind][id]={id,g:9,hk:l<18?1:2,ch:[3,6,10,12,17,21,24,26,30,32].findIndex(n=>l<=n)+1,les:[l],lv,hoc:true,gen}};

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

/* ===== Học kì I ===== */
const hs=(a,v)=>a===1?v:a===-1?'−'+v:fmt(a)+v,bt=(a,b,v='x')=>(a?hs(a,v):'')+(b?(a?` ${dau(b)} ${fmt(Math.abs(b))}`:fmt(b)):a?'':'0'),nhan=(k,s)=>k===1?`(${s})`:k===-1?`−(${s})`:`${sg(k)}(${s})`;
const ucln=(a,b)=>b?ucln(b,a%b):Math.abs(a),bcnn=(a,b)=>Math.abs(a*b)/ucln(a,b);
/* số nguyên hoặc phân số tối giản */
const pt=(v)=>{if(Math.abs(v-Math.round(v))<1e-9)return sg(Math.round(v));for(let d=2;d<400;d++){const t=v*d;if(Math.abs(t-Math.round(t))<1e-9)return(v<0?'−':'')+fr(Math.abs(Math.round(t)),d)}return fmt(v)},ptn=v=>v<0?`(${pt(v)})`:pt(v);
/* giải hệ {ax + by = c; dx + ey = f}, các hệ số khác 0, trả về từng bước: có hệ số ±1 thì dùng phương pháp thế, không thì cộng đại số */
const giaiHe=(P,Q,X='x',Y='y')=>{
  const E=[P,Q],n=['nhất','hai'],D=P[0]*Q[1]-P[1]*Q[0],N=[(P[2]*Q[1]-P[1]*Q[2])/D,(P[0]*Q[2]-P[2]*Q[0])/D],V=[X,Y],co=(a,b)=>`${hs(a,X)} ${dau(b)} ${hs(Math.abs(b),Y)}`,cuoi=(K,R,w)=>K===1?`${w} = ${pt(R)}`:`${hs(K,w)} = ${pt(R)}, nên ${w} = ${pt(R/K)}`;
  let u=null;for(const i of [0,1])for(const j of [0,1])if(!u&&Math.abs(E[i][j])===1)u=[i,j];
  if(u){const [i,j]=u,s=E[i][j],m=-s*E[i][1-j],k=s*E[i][2],[p,q,r]=[E[1-i][j],E[1-i][1-j],E[1-i][2]],v=V[j],w=V[1-j],truoc=k>0&&m<0,bi=!k?bt(m,0,w):truoc?`${pt(k)} − ${hs(-m,w)}`:bt(m,0,w)+` ${dau(k)} ${pt(Math.abs(k))}`,K=p*m+q,R=r-p*k;
    return[`Từ phương trình thứ ${n[i]}: ${v} = ${bi}.`,`Thế vào phương trình thứ ${n[1-i]}: ${j?`${hs(q,w)} ${p<0?'−':'+'} ${nhan(Math.abs(p),bi)}`:`${nhan(p,bi)} ${dau(q)} ${hs(Math.abs(q),w)}`} = ${pt(r)}, tức là ${cuoi(K,R,w)}.`,`Thay ${w} = ${pt(N[1-j])}: ${v} = ${!N[1-j]&&Math.abs(m)===1?'':truoc?`${pt(k)} − ${m===-1?'':-m+'·'}${ptn(N[1-j])}`:(Math.abs(m)===1?(m<0?'−':'')+(m<0?ptn(N[1-j]):pt(N[1-j])):`${sg(m)}·${ptn(N[1-j])}`)+(k?` ${dau(k)} ${pt(Math.abs(k))}`:'')}${!N[1-j]&&Math.abs(m)===1?'':' = '}${pt(N[j])}.`]}
  const j=bcnn(P[0],Q[0])<=bcnn(P[1],Q[1])?0:1,L=bcnn(P[j],Q[j]),k=[L/Math.abs(P[j]),L/Math.abs(Q[j])],M=E.map((e,i)=>e.map(c=>c*k[i])),tru=M[0][j]===M[1][j],h=tru?-1:1,K=M[0][1-j]+h*M[1][1-j],R=M[0][2]+h*M[1][2],w=V[1-j],v=V[j],x=N[1-j],
    lam=[0,1].filter(i=>k[i]!==1).map(i=>`phương trình thứ ${n[i]} với ${k[i]}`).join(', ');
  return[...(lam?[`Nhân hai vế ${lam}: ${cases(...M.map(e=>`${co(e[0],e[1])} = ${pt(e[2])}`))}.`]:[]),`Hệ số của ${v} ${tru?'bằng nhau nên trừ':'đối nhau nên cộng'} từng vế hai phương trình: ${cuoi(K,R,w)}.`,
    `Thay ${w} = ${pt(x)} vào phương trình thứ nhất: ${j?`${P[0]===1?'':P[0]===-1?'−':sg(P[0])+'·'}${ptn(x)} ${dau(P[1])} ${hs(Math.abs(P[1]),Y)}`:`${hs(P[0],X)} ${dau(P[1])} ${Math.abs(P[1])===1?'':Math.abs(P[1])+'·'}${ptn(x)}`} = ${pt(P[2])}, suy ra ${v} = ${pt(N[j])}.`]};
/* đọc hệ phương trình viết trong đề hoặc lời giải */
const heTu=h=>{const m=[...String(h).matchAll(/<span class="rows"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g)].pop();if(!m)return null;
  const E=m.slice(1,3).map(s=>{const k=s.replace(/<[^>]+>/g,'').replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.').match(/^(-?[\d.]*)x([+-][\d.]*)y=(-?[\d.]+)$/),v=t=>t===''||t==='+'?1:t==='-'?-1:+t;return k&&[v(k[1]),v(k[2]),+k[3]]});return E[0]&&E[1]?E:null};
/* thêm lời giải từng bước có số liệu cho dạng của ngân hàng, chỉ ở trang bài học */
const themGiai=(kind,id,f)=>{const t=T[kind][id],g=t.gen;t.themGiai=true;t.gen=r=>{const q=g(r);q.giai=f(q);return q}};
const nghiem=E=>{const [[a,b,c],[d,e,f]]=E,D=a*e-b*d;return[(c*e-b*f)/D,(a*f-c*d)/D]};

/* lời giải ngân hàng ghi cả “+ 0”: bỏ đi ở trang bài học */
for(const [k,id,dau_] of [['tln','t9-5-min','Viết biểu thức thành một bình phương cộng một số.'],['tln','t9p-7-val'],['nlc','k9p-10-val'],['tln','t9o-2-sub','Đã biết x nên thế luôn vào phương trình thứ hai.'],['tln','t9-10-eq','Lập phương hai vế để mất dấu căn bậc ba.']])themGiai(k,id,q=>[...(dau_?[dau_]:[]),String(q.sol).replace(/ [+−] 0(?= [=≥])/g,'').replace(/( ⟹ .*?)\1/,'$1')]);

/* ---- Bài 1 ---- */
them('tln','h9-1-tinh',1,'NB',r=>{const a=r.nz(-5,5),b=r.nz(-5,5),x=r.int(-6,6),y=r.int(-6,6),c=a*x+b*y,k=r.chance(.5),[p,q,u,v,s,t]=k?[a,b,x,y,'x','y']:[b,a,y,x,'y','x'];
  return{kind:'tln',stem:`Cặp số (${k?`${sg(x)}; ${I('m')}`:`${I('m')}; ${sg(y)}`}) là một nghiệm của phương trình ${eq2(a,b,c)}. Tìm ${I('m')}.`,ans:v,unit:'',sol:`m = ${sg(v)}.`,
    giai:[`Trong cặp số, số đứng trước là x, số đứng sau là y. Ở đây ${s} = ${sg(u)}, ${t} = m.`,`Thay vào phương trình: ${k?`${Math.abs(p)===1?(p<0?'−':''):sg(p)+' · '}${ng(u)} ${dau(q)} ${hs(Math.abs(q),'m')}`:`${hs(q,'m')} ${dau(p)} ${Math.abs(p)===1?'':Math.abs(p)+' · '}${ng(u)}`} = ${sg(c)}.`,q===1?`Suy ra m = ${sg(v)}.`:`Suy ra ${hs(q,'m')} = ${sg(q*v)}, nên m = ${sg(v)}.`],chk:()=>a*x+b*y===c}});
them('tln','h9-1-he',1,'TH',r=>{for(;;){const x=r.nz(-5,5),y=r.nz(-5,5),[a,b,c,d]=[r.nz(-4,4),r.nz(-4,4),r.nz(-4,4),r.nz(-4,4)];if(a*d===b*c)continue;const m=a*x+b*y,n=c*x+d*y,o=(p,q)=>`${Math.abs(p)===1?(p<0?'−':''):sg(p)+' · '}${ng(x)} ${dau(q)} ${Math.abs(q)===1?'':Math.abs(q)+' · '}${ng(y)}`,h=(p,q)=>`${hs(p,X)} ${dau(q)} ${hs(Math.abs(q),I('y'))}`;
  return{kind:'tln',stem:`Biết cặp số (${sg(x)}; ${sg(y)}) là nghiệm của hệ phương trình ${cases(`${h(a,b)} = ${I('m')}`,`${h(c,d)} = ${I('n')}`)}. Tính ${I('m')} + ${I('n')}.`,ans:m+n,unit:'',sol:`m + n = ${sg(m+n)}.`,
    giai:['Nghiệm của hệ thoả mãn cả hai phương trình, nên thay lần lượt vào từng phương trình.',`Phương trình thứ nhất: m = ${o(a,b)} = ${sg(m)}.`,`Phương trình thứ hai: n = ${o(c,d)} = ${sg(n)}.`,`m + n = ${sg(m)} + ${ng(n)} = ${sg(m+n)}.`],chk:()=>true}}});

/* ---- Bài 2 ---- */
themGiai('nlc','k9-2-solve',q=>{const E=heTu(q.stem),[x,y]=nghiem(E);return[...giaiHe(...E),`Hệ có nghiệm duy nhất (${sg(x)}; ${sg(y)}).`]});
const hoiHe=q=>q.stem.split('Tính ').pop().replace(/\.$/,'')+` = ${fmt(q.ans)}.`;
themGiai('tln','t9-2-sum',q=>[...giaiHe(...heTu(q.stem)),`Vậy ${hoiHe(q)}`]);
themGiai('tln','t9p-2-dec',q=>{const E=heTu(q.sol),s=q.sol.split(': ')[0];return[`Khử hệ số thập phân trước. ${s}: ${q.sol.match(/<span class="cs">.*<\/span><\/span><\/span>/)[0]}.`,...giaiHe(...E),`Vậy ${hoiHe(q)}`]});
them('tln','h9-2-anphu',2,'VD',r=>{for(;;){const U=[1,-1,1/2,-1/2,1/3,1/4],u=r.pick(U),v=r.pick(U),h=r.int(-3,3),k=r.int(-3,3),[a,b,d,e]=[r.nz(-5,5),r.nz(-5,5),r.nz(-5,5),r.nz(-5,5)],c=a*u+b*v,f=d*u+e*v;if(a*e===b*d||!Number.isInteger(c)||!Number.isInteger(f)||(Number.isInteger(u)&&Number.isInteger(v)))continue;
  const mx=h?`${X} ${dau(-h)} ${Math.abs(h)}`:X,my=k?`${I('y')} ${dau(-k)} ${Math.abs(k)}`:I('y'),hg=(p,q,s)=>`${p<0?'−':''}${fr(Math.abs(p),mx)} ${dau(q)} ${fr(Math.abs(q),my)} = ${sg(s)}`,x=Math.round(h+1/u);
  return{kind:'tln',stem:`Biết (${X}${sub(0)}; ${I('y')}${sub(0)}) là nghiệm của hệ phương trình ${cases(hg(a,b,c),hg(d,e,f))}. Tìm ${X}${sub(0)}.`,ans:x,unit:'',sol:`x₀ = ${sg(x)}.`,
    giai:[`Điều kiện: x ≠ ${sg(h)}, y ≠ ${sg(k)}. Đặt u = ${fr(1,mx)}, v = ${fr(1,my)}, hệ trở thành ${cases(`${hs(a,'u')} ${dau(b)} ${hs(Math.abs(b),'v')} = ${sg(c)}`,`${hs(d,'u')} ${dau(e)} ${hs(Math.abs(e),'v')} = ${sg(f)}`)}.`,...giaiHe([a,b,c],[d,e,f],'u','v'),`${fr(1,mx)} = ${pt(u)} nên ${mx} = ${sg(Math.round(1/u))}${h?`, suy ra x = ${sg(x)}`:''} (thoả mãn điều kiện).`],chk:()=>Math.abs(a/(x-h)+b*v-c)<1e-9}}});

/* ---- Bài 3 ---- */
const NOI=[
  [/9A/,'số học sinh lớp 9A','số học sinh lớp 9B',E=>`Tổng số học sinh: ${eq2(...E[0])}. Tổng số đồ quyên góp: ${eq2(...E[1])}.`],
  [/gà/,'số gà','số chó',(E,q)=>`Tổng số con: ${eq2(...E[0])}. Mỗi con gà 2 chân, mỗi con chó 4 chân: ${eq2(...E[1])}.`],
  [/quyển sách/,'số quyển sách','số quyển vở',E=>`Tổng số quyển: ${eq2(...E[0])}. Tổng số tiền, tính theo nghìn đồng: ${eq2(...E[1])}.`],
  [/ca nô/,'vận tốc riêng của ca nô','vận tốc dòng nước (km/h)',E=>`Vận tốc xuôi dòng bằng quãng đường chia thời gian: ${eq2(...E[0])}. Vận tốc ngược dòng: ${eq2(...E[1])}.`]];
const loiVan=q=>{const E=heTu(q.sol),k=NOI.find(n=>n[0].test(q.stem)),[x,y]=nghiem(E);return[`Gọi x là ${k[1]}, y là ${k[2]}; x, y > 0.`,k[3](E,q),...giaiHe(...E),`Đối chiếu điều kiện: thoả mãn. Vậy ${k[1]} là ${fmt(x)}, ${k[2].replace(' (km/h)','')} là ${fmt(y)}.`]};
themGiai('nlc','k9-3-word',loiVan);themGiai('tln','t9-3-word',loiVan);
themGiai('nlc','n9-v-sale',q=>{const m=q.sol.replace(/<[^>]+>/g,'').match(/: (\d+)x \+ (\d+)y = ([\d,]+) và (\d+)·([\d,]+)x \+ (\d+)·([\d,]+)y = ([\d,]+)/),s=t=>+t.replace(',','.'),A=Math.round(m[4]*s(m[5])*100),B=Math.round(m[6]*s(m[7])*100),C=Math.round(s(m[8])*100),g=ucln(ucln(A,B),C),E=[[+m[1],+m[2],+m[3]],[A/g,B/g,C/g]],[x,y]=nghiem(E);
  return[`Gọi x, y (nghìn đồng) là giá một quyển vở, một chiếc bút khi chưa giảm; x, y > 0.`,`Theo dự định: ${eq2(...E[0])}. Thực tế giá mỗi quyển vở còn ${m[5]}x, mỗi chiếc bút còn ${m[7]}y: ${m[4]}·${m[5]}x + ${m[6]}·${m[7]}y = ${m[8]}.`,`Thu gọn phương trình thứ hai: ${eq2(...E[1])}.`,...giaiHe(...E),`Giá một quyển vở là ${fmt(x)} nghìn đồng, một chiếc bút là ${fmt(y)} nghìn đồng.`]});
them('tln','h9-3-xe',3,'TH',r=>{const y=r.int(7,11)*5,d=r.pick([5,10,15]),x=y+d,t=r.pick([1.5,2,2.5,3]),S=t*(x+y),k=r.chance(.5);if(!Number.isInteger(S))return T.tln['h9-3-xe'].gen(r);
  return{kind:'tln',stem:`Hai địa điểm ${I('A')} và ${I('B')} cách nhau ${S} km. Một ô tô đi từ ${I('A')} và một xe máy đi từ ${I('B')} khởi hành cùng lúc, đi ngược chiều nhau và gặp nhau sau ${fmt(t)} giờ. Mỗi giờ ô tô đi nhanh hơn xe máy ${d} km. Tính vận tốc của ${k?'ô tô':'xe máy'} (đơn vị: km/h).`,ans:k?x:y,unit:'km/h',sol:`${k?x:y} km/h.`,
    giai:['Gọi x, y (km/h) là vận tốc của ô tô và xe máy; x > y > 0.',`Ô tô nhanh hơn xe máy ${d} km/h: x − y = ${d}.`,`Sau ${fmt(t)} giờ hai xe đi được tổng cộng ${S} km: ${fmt(t)}(x + y) = ${S}, tức là x + y = ${x+y}.`,`Cộng từng vế: 2x = ${2*x}, nên x = ${x}. Suy ra y = ${x+y} − ${x} = ${y}.`,`Vận tốc của ${k?`ô tô là ${x}`:`xe máy là ${y}`} km/h.`],chk:()=>true}});
them('tln','h9-3-voi',3,'VD',r=>{for(;;){const [x,y,t]=r.pick([[10,15,6],[12,6,4],[20,30,12],[15,30,10],[24,12,8],[36,18,12],[40,24,15],[60,20,15],[28,21,12],[35,14,10],[45,36,20],[30,20,12],[18,9,6],[24,8,6],[30,45,18]]),a=r.int(2,t-1),b=r.int(1,t),z=a/x+b/y,mot=r.chance(.5);if(a===b||z>=1)continue;const s=pt(z),m=s.match(/<span>(\d+)<\/span><span>(\d+)<\/span>/);if(!m||+m[2]>12)continue;const doi=r.chance(.5),[n1,n2]=doi?['đội thứ nhất','đội thứ hai']:['vòi thứ nhất','vòi thứ hai'],dv=doi?'ngày':'giờ',v=mot?x:y,ten=mot?n1:n2,vc=doi?'công việc':'bể';
  return{kind:'tln',stem:doi?`Hai đội công nhân cùng làm một công việc thì sau ${t} ngày làm xong. Nếu ${n1} làm riêng trong ${a} ngày rồi nghỉ, ${n2} làm tiếp trong ${b} ngày thì cả hai làm được ${s} công việc. Hỏi nếu làm riêng thì ${ten} làm xong công việc trong bao nhiêu ngày?`:`Hai vòi nước cùng chảy vào một bể không có nước thì sau ${t} giờ đầy bể. Nếu mở ${n1} chảy riêng trong ${a} giờ rồi khoá lại, mở ${n2} chảy tiếp trong ${b} giờ thì được ${s} bể. Hỏi nếu chảy riêng thì ${ten} chảy đầy bể trong bao nhiêu giờ?`,ans:v,unit:dv,sol:`${v} ${dv}.`,
    giai:[`Gọi x, y (${dv}) là thời gian ${n1}, ${n2} ${doi?'làm riêng xong công việc':'chảy riêng đầy bể'}; x, y > ${t}. Mỗi ${dv} ${n1} ${doi?'làm':'chảy'} được ${fr(1,'x')} ${vc}, ${n2} được ${fr(1,'y')} ${vc}.`,`Đặt u = ${fr(1,'x')}, v = ${fr(1,'y')}, ta có hệ ${cases(`u + v = ${fr(1,t)}`,`${hs(a,'u')} + ${hs(b,'v')} = ${s}`)}.`,`Từ phương trình thứ nhất: v = ${fr(1,t)} − u. Thế vào phương trình thứ hai: ${hs(a,'u')} + ${b===1?'':b}(${fr(1,t)} − u) = ${s}, tức là ${a-b===1?'':`${hs(a-b,'u')} = ${pt(z-b/t)}, nên `}u = ${fr(1,x)}.`,`v = ${fr(1,t)} − ${fr(1,x)} = ${fr(1,y)}. Vậy x = ${x}, y = ${y} (thoả mãn).`,`${ten[0].toUpperCase()+ten.slice(1)} ${doi?'làm riêng xong':'chảy riêng đầy bể'} trong ${v} ${dv}.`],chk:()=>Math.abs(1/x+1/y-1/t)<1e-9}}});
them('tln','h9-3-vuot',3,'VD',r=>{for(;;){const x=r.int(10,30)*20,y=r.int(10,30)*20,p=r.pick([10,15,20,25]),q=r.pick([10,15,20,25]);if(x===y||p===q)continue;const N=x+y,E=(p*x+q*y)/100,k=r.chance(.5),v=k?x:y,tp=n=>fmt(n/100);
  return{kind:'tln',stem:`Theo kế hoạch, hai tổ phải làm ${N} sản phẩm. Thực tế tổ I làm vượt mức ${p}%, tổ II làm vượt mức ${q}% nên cả hai tổ làm được ${N+E} sản phẩm. Hỏi theo kế hoạch, tổ ${k?'I':'II'} phải làm bao nhiêu sản phẩm?`,ans:v,unit:'sản phẩm',sol:`${v} sản phẩm.`,
    giai:['Gọi x, y là số sản phẩm tổ I, tổ II phải làm theo kế hoạch (x, y nguyên dương).',`Theo kế hoạch: x + y = ${N}.`,`Số sản phẩm vượt mức: ${tp(p)}x + ${tp(q)}y = ${N+E} − ${N} = ${E}.`,`Từ phương trình thứ nhất y = ${N} − x. Thế vào phương trình thứ hai: ${tp(p)}x + ${tp(q)}(${N} − x) = ${E}, tức là ${fmt((p-q)/100)}x = ${fmt(E-q*N/100)}, nên x = ${x}.`,`y = ${N} − ${x} = ${y}. Vậy tổ I phải làm ${x} sản phẩm, tổ II phải làm ${y} sản phẩm.`],chk:()=>Number.isInteger(E)}}});

/* ---- Bài 4 ---- */
const khuMau=q=>{const s=q.sol,b=s.match(/khử mẫu được (.*?) = 0/)[1],[p,n]=s.match(/S = \{(.*?)\}/)[1].split('; ').map(t=>+t.replace('−','-')).sort((u,v)=>(u!==0)-(v!==0)||u-v),kep=n===undefined,a=(t=>t===''?1:t==='−'?-1:+t.replace('−','-'))(b.replace(/<[^>]+>/g,'').match(/^(−?\d*)x/)[1]),th=v=>`(x ${dau(-v)} ${Math.abs(v)})`,tich=kep?`${p?th(p):'x'}²`:`${p?th(p):'x'}${n?th(n):'x'}`,S=kep?`{${sg(p)}}`:`{${[p,n].sort((u,v)=>u-v).map(sg).join('; ')}}`;
  return[s.match(/^(.*?)[.;] /)[1].replace('ĐKXĐ','Điều kiện xác định')+'.',`Quy đồng, khử mẫu, chuyển hết sang một vế rồi thu gọn: ${b} = 0.`,`${a===1?'Tách':`Chia hai vế cho ${sg(a)}, tách`} hạng tử để đưa về phương trình tích: ${tich} = 0, nên x = ${sg(p)}${kep?'':` hoặc x = ${sg(n)}`}.`,`${kep?'Giá trị này':'Cả hai giá trị đều'} thoả mãn điều kiện: S = ${S}.`,...(q.kind==='tln'&&kep?[`Phương trình có một nghiệm, tổng các nghiệm bằng ${sg(p)}.`]:q.kind==='tln'?[`Tổng các nghiệm: ${sg(p)} + ${ng(n)} = ${sg(p+n)}.`]:[])]};
themGiai('nlc','k9-4-frac',khuMau);themGiai('tln','t9-4-sum',khuMau);
them('tln','h9-4-loai',4,'TH',r=>{const p=r.nz(-7,7);
  if(r.chance(.6)){const q=r.nz(-9,9);if(q===p)return T.tln['h9-4-loai'].gen(r);const m=`${X} ${dau(-p)} ${Math.abs(p)}`,m_=`x ${dau(-p)} ${Math.abs(p)}`,g=(a,b)=>(a<0?'−':'')+fr(Math.abs(a),b);
    return{kind:'tln',stem:`Tìm nghiệm của phương trình ${fr(X,m)} ${dau(-q)} ${fr(Math.abs(q),X)} = ${g(p*q,`${X}(${m})`)}.`,ans:q,unit:'',sol:`x = ${sg(q)}.`,
      giai:[`Điều kiện xác định: x ≠ 0 và x ≠ ${sg(p)}.`,`Quy đồng với mẫu chung x(${m_}) rồi khử mẫu: x² ${dau(-q)} ${Math.abs(q)===1?'':Math.abs(q)}(${m_}) = ${sg(p*q)}.`,`Thu gọn: x² ${dau(-q)} ${hs(Math.abs(q),'x')} = 0, tức là x(x ${dau(-q)} ${Math.abs(q)}) = 0, nên x = 0 hoặc x = ${sg(q)}.`,`x = 0 không thoả mãn điều kiện nên bị loại. Phương trình có một nghiệm x = ${sg(q)}.`],chk:()=>Math.abs(q/(q-p)-1-p/(q-p))<1e-9}}
  const a=Math.abs(p),x=r.nz(-9,9);if(Math.abs(x)===a)return T.tln['h9-4-loai'].gen(r);const k=4*a*x;
  return{kind:'tln',stem:`Tìm nghiệm của phương trình ${fr(`${X} + ${a}`,`${X} − ${a}`)} − ${fr(`${X} − ${a}`,`${X} + ${a}`)} = ${(k<0?'−':'')+fr(Math.abs(k),`${X2} − ${a*a}`)}.`,ans:x,unit:'',sol:`x = ${sg(x)}.`,
    giai:[`x² − ${a*a} = (x − ${a})(x + ${a}) nên điều kiện xác định là x ≠ ${a} và x ≠ −${a}.`,`Quy đồng rồi khử mẫu: (x + ${a})² − (x − ${a})² = ${sg(k)}.`,`Khai triển và thu gọn: ${4*a}x = ${sg(k)}, nên x = ${sg(x)}.`,`x = ${sg(x)} thoả mãn điều kiện nên là nghiệm của phương trình.`],chk:()=>Math.abs((x+a)/(x-a)-(x-a)/(x+a)-k/(x*x-a*a))<1e-9}});

/* ---- Bài 5 ---- */
them('tln','h9-5-tong',5,'VD',r=>{const A=r.int(-6,6),B=r.int(-6,6),m=r.int(2,5),n=r.int(2,5),k=r.nz(-9,9),lon=r.chance(.5),d=lon?'≥':'≤',P=m*A+n*B+k,[a,b,p]=[I('a'),I('b'),I('P')];
  return{kind:'tln',stem:`Cho hai số thực ${a}, ${b} thoả mãn ${a} ${d} ${sg(A)} và ${b} ${d} ${sg(B)}. Tìm giá trị ${lon?'nhỏ':'lớn'} nhất của biểu thức ${p} = ${m}${a} + ${n}${b} ${dau(k)} ${Math.abs(k)}.`,ans:P,unit:'',sol:`P ${d} ${sg(P)}.`,
    giai:[`Nhân hai vế với số dương thì giữ chiều: ${m}a ${d} ${sg(m*A)} và ${n}b ${d} ${sg(n*B)}.`,`Cộng theo từng vế hai bất đẳng thức cùng chiều: ${m}a + ${n}b ${d} ${sg(m*A+n*B)}.`,`Cộng ${ng(k)} vào hai vế: P ${d} ${sg(P)}.`,`Dấu bằng xảy ra khi a = ${sg(A)}, b = ${sg(B)}. Vậy giá trị ${lon?'nhỏ':'lớn'} nhất của P là ${sg(P)}.`],chk:()=>true}});

/* ---- Bài 6 ---- */
them('tln','h9-6-dua',6,'VD',r=>{for(;;){const mau=r.chance(.6),[m,n]=mau?r.pick([[2,3],[3,2],[2,4],[4,2],[3,6],[6,3],[4,3],[3,4]]):[1,1],p=r.pick([1,2,3,5,-1]),s=r.pick([1,2,3,4,7]),q=r.nz(-9,9),t=r.nz(-9,9),c=mau?r.int(0,2):0,L=bcnn(m,n),K=L/m*p-L/n*s,R=L*c+L/n*t-L/m*q,chat=r.chance(.5),nho=r.chance(.5);if(!K||Math.abs(K)>12||(mau&&(ucln(p,m)>1&&ucln(q,m)>1||ucln(s,n)>1&&ucln(t,n)>1)))continue;
  const lon=nho?K>0:K<0,d=lon?(chat?'>':'≥'):(chat?'<':'≤'),d2=nho?(chat?'>':'≥'):(chat?'<':'≤'),z=R/K,v=nho?(chat?Math.floor(z)+1:Math.ceil(z-1e-9)):(chat?Math.ceil(z)-1:Math.floor(z+1e-9));if(Math.abs(v)>30)continue;
  const de=(a,b,k)=>k===1?bt(a,b,X):fr(bt(a,b,X),k),hv=d=>d.replace('<','&lt;');
  return{kind:'tln',stem:`Tìm số nguyên ${nho?'nhỏ':'lớn'} nhất thoả mãn bất phương trình ${de(p,q,m)} ${hv(d)} ${de(s,t,n)}${c?` + ${c}`:''}.`,ans:v,unit:'',sol:`x = ${sg(v)}.`,
    giai:[...(mau?[`Nhân hai vế với ${L} (số dương, giữ chiều): ${L/m===1?bt(p,q):`${L/m}(${bt(p,q)})`} ${hv(d)} ${L/n===1?bt(s,t):`${L/n}(${bt(s,t)})`}${c?` + ${L*c}`:''}.`]:[]),`${mau?'Bỏ ngoặc, chuyển':'Chuyển'} các số hạng chứa x sang vế trái, các số sang vế phải: ${hs(K,'x')} ${hv(d)} ${sg(R)}.`,...(K===1?[]:[`Chia hai vế cho ${sg(K)} (${K>0?'số dương, giữ chiều':'số âm, đổi chiều'}): x ${hv(d2)} ${pt(z)}.`]),`Số nguyên ${nho?'nhỏ':'lớn'} nhất thoả mãn là ${sg(v)}.`],
    chk:()=>{const ok=x=>{const u=(p*x+q)/m-(s*x+t)/n-c;return lon?(chat?u>1e-9:u>-1e-9):(chat?u<-1e-9:u<1e-9)};return ok(v)&&!ok(nho?v-1:v+1)}}}});

/* ---- Bài 7 ---- */
them('tln','h9-7-tim',7,'TH',r=>{const a=r.pick([1,2,3,4,5,-1,-2,-3]),c=r.int(1,9),x=r.int(-9,20),b=c*c-a*x;if(!b||Math.abs(b)>90)return T.tln['h9-7-tim'].gen(r);
  return{kind:'tln',stem:`Tìm ${X}, biết ${rt(bt(a,b,X))} = ${c}.`,ans:x,unit:'',sol:`x = ${sg(x)}.`,
    giai:[`Vế phải ${c} > 0 nên bình phương hai vế: ${bt(a,b)} = ${c}² = ${c*c}.`,...(a===1?[`x = ${c*c} ${dau(-b)} ${Math.abs(b)} = ${sg(x)}.`]:[`Chuyển vế: ${hs(a,'x')} = ${sg(a*x)}, nên x = ${sg(x)}.`]),`Thử lại: tại x = ${sg(x)}, biểu thức dưới dấu căn bằng ${c*c} ≥ 0. Vậy x = ${sg(x)}.`],chk:()=>a*x+b===c*c}});

/* ---- Bài 8 ---- */
them('tln','h9-8-nhan',8,'TH',r=>{const k=r.int(0,2),m=r.pick([2,3,5,6,7]),p=r.int(2,7);let q=r.int(1,7);if(q===p)q=p-1;
  if(k===2){const a=r.int(5,30),b=r.int(2,a-1),co=v=>Number.isInteger(Math.sqrt(v));if(co(a)||co(b))return T.tln['h9-8-nhan'].gen(r);
    return{kind:'tln',stem:`Tính giá trị của biểu thức (${rt(a)} − ${rt(b)})(${rt(a)} + ${rt(b)}).`,ans:a-b,unit:'',sol:`${a-b}.`,giai:['Hai thừa số có dạng (A − B)(A + B) = A² − B².',`(${rt(a)})² − (${rt(b)})² = ${a} − ${b} = ${a-b}.`],chk:()=>true}}
  const A=m*p*p,B=m*q*q,cong=q<p?r.chance(.5):true,v=cong?p+q:p-q,o=cong?'+':'−';
  return k?{kind:'tln',stem:`Tính giá trị của biểu thức (${rt(A)} ${o} ${rt(B)}) : ${rt(m)}.`,ans:v,unit:'',sol:`${v}.`,giai:[`Chia từng số hạng cho ${rt(m)}: ${rt(fr(A,m))} ${o} ${rt(fr(B,m))}.`,`= ${rt(p*p)} ${o} ${rt(q*q)} = ${p} ${o} ${q} = ${v}.`],chk:()=>true}
    :{kind:'tln',stem:`Tính giá trị của biểu thức ${rt(m)}·(${rt(A)} ${o} ${rt(B)}).`,ans:m*v,unit:'',sol:`${m*v}.`,giai:[`Nhân ${rt(m)} với từng số hạng: ${rt(`${m}·${A}`)} ${o} ${rt(`${m}·${B}`)}.`,`= ${rt(m*A)} ${o} ${rt(m*B)} = ${m*p} ${o} ${m*q} = ${m*v}.`],chk:()=>m*A===(m*p)**2&&m*B===(m*q)**2}});

/* ---- Bài 9 ---- */
themGiai('tln','t9-9-sum',q=>{const L=[...q.stem.matchAll(/([−+]?) ?(\d*)<span class="rt">√<span class="ov">(\d+)<\/span><\/span>/g)].map(m=>[(m[1]==='−'?-1:1)*(+m[2]||1),+m[3]]),n=+q.sol.match(/·(\d+) = /)[1],h=L.map(([c,v])=>[c,v,Math.sqrt(v/n)]),S=h.reduce((s,[c,,k])=>s+c*k,0),w=(c,i)=>`${i?(c<0?' − ':' + '):c<0?'−':''}${Math.abs(c)===1?'':Math.abs(c)}`,ds=[...new Map(h.filter(t=>t[2]>1).map(t=>[t[1],t])).values()];
  return[`Đưa thừa số ra ngoài dấu căn: ${ds.map(([,v,k])=>`${rt(v)} = ${rt(`${k*k}·${n}`)} = ${k}${rt(n)}`).join('; ')}.`,`A = ${h.map(([c,,k],i)=>w(c*k,i)+rt(n)).join('')} = ${w(S,0)}${rt(n)}.`,`A² = ${ng(S)}²·${n} = ${S*S}·${n} = ${S*S*n}.`]});
them('nlc','h9-9-vao',9,'TH',r=>{const n=r.pick([2,3,5,6,7]),k=r.int(2,6),am=r.chance(.5),s=am?'−':'';
  return mkTxt(r,{stem:`Đưa thừa số vào trong dấu căn: ${s}${k}${rt(n)} bằng`,correct:s+rt(k*k*n),wrongs:r.shuffle([(am?'':'−')+rt(k*k*n),s+rt(k*n),s+rt(k*n*n),s+rt(k*k+n)]),sol:`${s}${k}√${n} = ${s}√${k*k*n}.`,
    giai:[am?'Dấu trừ giữ nguyên bên ngoài, chỉ đưa số dương vào trong dấu căn.':'Thừa số dương đưa vào trong dấu căn phải bình phương lên.',`${s}${k}${rt(n)} = ${s}${rt(`${k}²·${n}`)} = ${s}${rt(k*k*n)}.`],chk:()=>true})});
them('tln','h9-9-truc',9,'TH',r=>{for(;;){const a=r.pick([2,3,5,6,7,10,11,13]),b=r.int(1,4),D=a-b*b,cong=r.chance(.5);if(D<1)continue;const k=r.int(1,4),c=k*D;if(c>40)continue;const n=cong?-k*b:k*b,v=k+n,o=cong?'+':'−',l=cong?'−':'+',[M,N]=[I('m'),I('n')];
  return{kind:'tln',stem:`Trục căn thức ở mẫu, ta được ${fr(c,`${rt(a)} ${o} ${b}`)} = ${M}${rt(a)} + ${N} với ${M}, ${N} là các số nguyên. Tính ${M} + ${N}.`,ans:v,unit:'',sol:`m + n = ${sg(v)}.`,
    giai:[`Biểu thức liên hợp của ${rt(a)} ${o} ${b} là ${rt(a)} ${l} ${b}. Nhân cả tử và mẫu với biểu thức này.`,`Mẫu bằng (${rt(a)})² − ${b}² = ${a} − ${b*b} = ${D}.`,`${fr(`${c===1?'':c}(${rt(a)} ${l} ${b})`,D)} = ${k===1?`${rt(a)} ${l} ${b}`:`${k}(${rt(a)} ${l} ${b}) = ${k}${rt(a)} ${l} ${k*b}`}.`,`m = ${k}, n = ${sg(n)} nên m + n = ${sg(v)}.`],chk:()=>Math.abs(c/(Math.sqrt(a)+(cong?b:-b))-(k*Math.sqrt(a)+n))<1e-9}}});

/* ---- Bài 11 ---- */
const [gA,gB,gC]=['A','B','C'].map(s=>`∠${I(s)}`),tgv=`Cho tam giác ${I('ABC')} vuông tại ${I('A')}`,c1=v=>Math.round(v*10)/10,rad=g=>g*Math.PI/180;
const veVuong=(o={})=>fig9({A:[0,0],B:[0,o.b||3],C:[o.c||4,0]},{segs:[['A','B'],['A','C'],['B','C']],right:[['B','A','C']],w:200,h:140,...o.x});
them('tln','h9-11-canh',11,'TH',r=>{const [p,q,h]=r.pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]),[d,k]=r.chance(.5)?[p,q]:[q,p],t=r.int(1,h>20?2:5),i=r.int(0,2);  /* d: đối của B (AC), k: kề của B (AB) */
  const [ten,ti,cho,hoi,ans]=[['tan',[d,k],['AB',k*t],'AC',d*t],['sin',[d,h],['BC',h*t],'AC',d*t],['cos',[k,h],['BC',h*t],'AB',k*t]][i],mo={tan:['AC','AB','cạnh đối chia cạnh kề'],sin:['AC','BC','cạnh đối chia cạnh huyền'],cos:['AB','BC','cạnh kề chia cạnh huyền']}[ten],huyen=i===0&&r.chance(.5);
  return{kind:'tln',stem:`${tgv} có ${ten} ${I('B')} = ${fr(...ti)} và ${I(cho[0])} = ${cho[1]} cm. Tính độ dài cạnh ${I(huyen?'BC':hoi)} (đơn vị: cm).`,ans:huyen?h*t:ans,unit:'cm',sol:`${huyen?h*t:ans} cm.`,
    giai:[`${ten} B bằng ${mo[2]}: ${ten} B = ${fr(mo[0],mo[1])} = ${fr(...ti)}.`,`${hoi} = ${cho[0]} · ${fr(...ti)} = ${cho[1]} · ${fr(...ti)} = ${ans} (cm).`,...(huyen?[`Theo định lí Pythagore: BC² = ${k*t}² + ${d*t}² = ${(h*t)**2}, nên BC = ${h*t} (cm).`]:[])],chk:()=>p*p+q*q===h*h}});
them('tln','h9-11-phu',11,'TH',r=>{const a=r.int(12,78),k=r.int(0,2),b=r.nz(-15,15),x=90-a-b,X_=`${X} ${dau(b)} ${Math.abs(b)}°`,[f,g]=r.pick([['sin','cos'],['cos','sin'],['tan','cot'],['cot','tan']]);if(x<5||x>85||x+b<5||x+b>85)return T.tln['h9-11-phu'].gen(r);
  if(k)return{kind:'tln',stem:`Tìm số đo ${X} (đơn vị: độ), biết ${X_} là góc nhọn và ${f} (${X_}) = ${g} ${a}°.`,ans:x,unit:'°',sol:`x = ${x}.`,
    giai:[`Hai góc phụ nhau thì ${f==='sin'||f==='cos'?'sin góc này bằng côsin góc kia':'tang góc này bằng côtang góc kia'}: ${g} ${a}° = ${f} (90° − ${a}°) = ${f} ${90-a}°.`,`Vậy x ${dau(b)} ${Math.abs(b)}° = ${90-a}°, suy ra x = ${x}°.`],chk:()=>true};
  const m=r.int(2,9),n=r.int(2,9),c=r.int(12,78);
  return{kind:'tln',stem:`Tính giá trị của biểu thức ${m} · tan ${a}° · tan ${90-a}° + ${n} · ${fr(`sin ${c}°`,`cos ${90-c}°`)}.`,ans:m+n,unit:'',sol:`${m+n}.`,
    giai:[`${a}° + ${90-a}° = 90° nên tan ${90-a}° = cot ${a}°. Mà tan ${a}° · cot ${a}° = 1.`,`${c}° + ${90-c}° = 90° nên cos ${90-c}° = sin ${c}°, phân số bằng 1.`,`Giá trị biểu thức: ${m} · 1 + ${n} · 1 = ${m+n}.`],chk:()=>true}});
them('tln','h9-11-goc',11,'TH',r=>{const i=r.int(0,2),p=r.int(2,15),q=r.int(p+1,20);let [ten,v,cho]=[['tan',r.chance(.5)?[p,q]:[q,p],['AC','AB']],['sin',[p,q],['AC','BC']],['cos',[p,q],['AB','BC']]][i];const x=v[0]/v[1],g={tan:Math.atan,sin:Math.asin,cos:Math.acos}[ten](x)*180/Math.PI,a=Math.round(g);if(a<10||a>80||Math.abs(g-a)>.42)return T.tln['h9-11-goc'].gen(r);
  return{kind:'tln',stem:`${tgv} có ${I(cho[0])} = ${v[0]} cm, ${I(cho[1])} = ${v[1]} cm. Dùng máy tính cầm tay, tính số đo góc ${I('B')} (đơn vị: độ, làm tròn kết quả đến hàng đơn vị).`,ans:a,unit:'°',sol:`∠B ≈ ${a}°.`,
    giai:[`Với góc B: ${cho[0]} là cạnh ${cho[0]==='AC'?'đối':'kề'}, ${cho[1]} là ${cho[1]==='BC'?'cạnh huyền':'cạnh kề'}, nên dùng ${ten}.`,`${ten} B = ${fr(cho[0],cho[1])} = ${fr(...v)}.`,`Bấm máy tìm góc nhọn có ${ten} bằng ${fr(...v)}: ∠B ≈ ${a}°.`],chk:()=>true}});

/* ---- Bài 12 ---- */
them('tln','h9-12-giai',12,'TH',r=>{const g=r.int(20,70),s=r.int(5,30),i=r.int(0,4),K=[['BC','AC','sin',s*Math.sin(rad(g))],['BC','AB','cos',s*Math.cos(rad(g))],['AB','AC','tan',s*Math.tan(rad(g))],['AC','BC','sin',s/Math.sin(rad(g))],['AB','BC','cos',s/Math.cos(rad(g))]][i],[cho,hoi,ten,v]=K,a=c1(v),chia=i>2;if(g===45||Math.abs(v*10-Math.round(v*10))>.4)return T.tln['h9-12-giai'].gen(r);
  const vai={AC:'cạnh đối của góc B',AB:'cạnh kề của góc B',BC:'cạnh huyền'};
  return{kind:'tln',stem:`${tgv} có ${I(cho)} = ${s} cm, ${gB} = ${g}°. Tính độ dài cạnh ${I(hoi)} (đơn vị: cm, làm tròn kết quả đến hàng phần mười).`,ans:a,unit:'cm',sol:`${hoi} ≈ ${fmt(a)} cm.`,
    giai:[`${cho} là ${vai[cho]}, ${hoi} là ${vai[hoi]}, nên dùng ${ten} B.`,chia?`${cho} = BC · ${ten} B, suy ra BC = ${cho} : ${ten} B.`:`${hoi} = ${cho} · ${ten} B.`,`${hoi} = ${s} ${chia?':':'·'} ${ten} ${g}° ≈ ${fmt(a)} (cm).`],chk:()=>true}});
them('tln','h9-12-hai',12,'VD',r=>{const a=r.int(20,45),b=a+r.int(10,25),d=r.int(4,30)*(r.chance(.5)?1:2),ct=g=>1/Math.tan(rad(g)),h=d/(ct(a)-ct(b)),v=c1(h),t=r.pick(['toà tháp','cột ăng-ten','ngọn cây']);if(Math.abs(h*10-Math.round(h*10))>.4||h>90)return T.tln['h9-12-hai'].gen(r);
  const x=h*ct(b),H=fig9({H:[0,0],K:[0,h],B:[x,0],A:[x+d,0]},{segs:[['H','A'],['H','K']],dashed:[['K','A'],['K','B']],right:[['K','H','B']],w:240,h:160});
  return{kind:'tln',stem:`Hai người đứng tại ${I('A')} và ${I('B')} trên mặt đất, cách nhau ${d} m, thẳng hàng với chân ${I('H')} của một ${t==='ngọn cây'?'cái cây':t} và ở cùng một phía. Từ ${I('A')} và ${I('B')} nhìn thấy đỉnh ${I('K')} với góc nâng lần lượt là ${a}° và ${b}° (hình vẽ).${H}Tính chiều cao ${I('HK')} (đơn vị: m, làm tròn kết quả đến hàng phần mười).`,ans:v,unit:'m',sol:`HK ≈ ${fmt(v)} m.`,
    giai:[`Gọi h (m) là chiều cao HK. Hai tam giác AHK, BHK vuông tại H.`,`AH = h · cot ${a}°, BH = h · cot ${b}°.`,`AH − BH = AB nên h(cot ${a}° − cot ${b}°) = ${d}.`,`h = ${fr(d,`cot ${a}° − cot ${b}°`)} ≈ ${fmt(v)} (m).`],chk:()=>Math.abs((x+d)*Math.tan(rad(a))-h)<1e-6}});

/* ---- Bài 13 ---- */
them('tln','h9-13-vuong',13,'TH',r=>{const [p,q,h]=r.pick([[6,8,10],[12,16,20],[10,24,26],[9,12,15],[5,12,13],[8,15,17],[7,24,25],[18,24,30],[16,30,34],[3,4,5],[20,21,29],[30,40,50],[14,48,50],[24,32,40],[15,20,25],[12,35,37],[40,42,58]]),k=r.int(0,1);
  return k?{kind:'tln',stem:`${tgv} có ${I('AB')} = ${p} cm, ${I('AC')} = ${q} cm. Tính bán kính đường tròn đi qua ba điểm ${I('A')}, ${I('B')}, ${I('C')} (đơn vị: cm).`,ans:h/2,unit:'cm',sol:`R = ${fmt(h/2)}.`,
      giai:['Gọi O là trung điểm của BC. Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền, nên OA = OB = OC.','Vậy ba điểm A, B, C thuộc đường tròn đường kính BC.',`BC² = ${p}² + ${q}² = ${h*h}, BC = ${h} (cm).`,`R = ${h} : 2 = ${fmt(h/2)} (cm).`],chk:()=>p*p+q*q===h*h}
    :{kind:'tln',stem:`Tam giác ${I('ABC')} vuông tại ${I('A')} có ba đỉnh thuộc đường tròn bán kính ${fmt(h/2)} cm, ${I('AB')} = ${p} cm. Tính độ dài cạnh ${I('AC')} (đơn vị: cm).`,ans:q,unit:'cm',sol:`AC = ${q}.`,
      giai:['Tam giác ABC vuông tại A nên đường tròn đi qua ba đỉnh nhận cạnh huyền BC làm đường kính.',`BC = 2 · ${fmt(h/2)} = ${h} (cm).`,`AC² = ${h}² − ${p}² = ${q*q}, nên AC = ${q} (cm).`],chk:()=>p*p+q*q===h*h}});

/* ---- Bài 14 ---- */
them('tln','h9-14-goc',14,'TH',r=>{const R=r.int(2,20),[ten,g,ly]=r.pick([[`${R}`,60,'OA = OB = AB nên tam giác OAB đều, ∠AOB = 60°.'],[`${R}√2`,90,`OA² + OB² = ${2*R*R} = AB² nên tam giác OAB vuông tại O, ∠AOB = 90°.`],[`${R}√3`,120,`Kẻ OH ⊥ AB thì H là trung điểm của AB. sin AOH = AH : OA = ${fr('√3',2)} nên ∠AOH = 60°, ∠AOB = 120°.`]]),lon=r.chance(.5),v=lon?360-g:g;
  return{kind:'tln',stem:`Cho đường tròn (${I('O')}; ${R} cm) và dây ${AB_} = ${ten.replace(/√(\d)/,(m,n)=>rt(n))} cm. Tính số đo cung ${lon?'lớn':'nhỏ'} ${AB_} (đơn vị: độ).`,ans:v,unit:'°',sol:`${v}°.`,
    giai:[`Xét tam giác OAB có OA = OB = ${R} cm.`,ly,`Số đo cung nhỏ AB bằng số đo góc ở tâm AOB: ${g}°.`,...(lon?[`Số đo cung lớn AB: 360° − ${g}° = ${v}°.`]:[])],chk:()=>true}});
them('tln','h9-14-ssong',14,'VD',r=>{const [R,L]=r.pick([[5,[[3,4],[4,3]]],[10,[[6,8],[8,6]]],[25,[[7,24],[15,20],[20,15],[24,7]]],[13,[[5,12],[12,5]]],[15,[[9,12],[12,9]]],[17,[[8,15],[15,8]]],[20,[[12,16],[16,12]]],[26,[[10,24],[24,10]]],[50,[[14,48],[30,40],[40,30],[48,14]]]]),[[a,x],[b,y]]=r.shuffle(L),khac=r.chance(.5),v=khac?x+y:Math.abs(x-y);
  return{kind:'tln',stem:`Cho đường tròn (${I('O')}; ${R} cm) có hai dây ${AB_} và ${I('CD')} song song với nhau, ${AB_} = ${2*a} cm, ${I('CD')} = ${2*b} cm. Biết tâm ${I('O')} nằm ${khac?'giữa hai dây':'về cùng một phía đối với hai dây'}. Tính khoảng cách giữa hai dây (đơn vị: cm).`,ans:v,unit:'cm',sol:`${v} cm.`,
    giai:['Qua O kẻ đường thẳng vuông góc với hai dây, cắt AB tại H, CD tại K. H, K là trung điểm của hai dây vì các tam giác OAB, OCD cân tại O.',`AH = ${a}, OH = √(${R}² − ${a}²) = ${x} (cm).`,`CK = ${b}, OK = √(${R}² − ${b}²) = ${y} (cm).`,khac?`O nằm giữa hai dây nên HK = OH + OK = ${x} + ${y} = ${v} (cm).`:`Hai dây nằm cùng một phía của O nên HK = ${Math.max(x,y)} − ${Math.min(x,y)} = ${v} (cm).`],chk:()=>a*a+x*x===R*R&&b*b+y*y===R*R}});

/* ---- Bài 15 ---- */
them('tln','h9-15-nguoc',15,'TH',r=>{for(;;){const n=r.pick([20,30,36,40,45,60,72,80,90,120,135,144,150]),R=r.int(2,30),k=r.int(0,3),d=k<2,v=d?R*n/180:R*R*n/360;if(!Number.isInteger(v))continue;const vs=v===1?'π':v+'π',hn=k%2===0;
  return{kind:'tln',stem:d?`Trên đường tròn ${hn?`bán kính ${R} cm`:''}${hn?', ':''}một cung ${hn?'':`${n}° `}có độ dài ${vs} cm. Tính ${hn?'số đo của cung đó (đơn vị: độ)':'bán kính của đường tròn (đơn vị: cm)'}.`:`Một hình quạt tròn ${hn?`bán kính ${R} cm`:`ứng với cung ${n}°`} có diện tích ${vs} cm². Tính ${hn?'số đo cung ứng với hình quạt đó (đơn vị: độ)':'bán kính của hình quạt (đơn vị: cm)'}.`,ans:hn?n:R,unit:hn?'°':'cm',sol:`${hn?n+'°':R+' cm'}.`,
    giai:d?[`Độ dài cung n° là l = ${fr('n',180)} · πR.`,hn?`${fr('n',180)} · π · ${R} = ${vs} nên n = ${v===1?180:`${v} · 180`} : ${R} = ${n}.`:`${fr(n,180)} · πR = ${vs} nên R = ${v===1?180:`${v} · 180`} : ${n} = ${R}.`,hn?`Cung đó có số đo ${n}°.`:`Bán kính bằng ${R} cm.`]
      :[`Diện tích hình quạt ứng với cung n° là S = ${fr('n',360)} · πR².`,hn?`${fr('n',360)} · π · ${R*R} = ${vs} nên n = ${v===1?360:`${v} · 360`} : ${R*R} = ${n}.`:`${fr(n,360)} · πR² = ${vs} nên R² = ${v===1?360:`${v} · 360`} : ${n} = ${R*R}.`,hn?`Cung đó có số đo ${n}°.`:`R > 0 nên R = ${R} (cm).`],chk:()=>true}}});
them('tln','h9-15-gat',15,'VD',r=>{const q=r.int(2,6)*5,R=q+r.int(4,10)*5,n=r.pick([90,100,110,120,130,135,140,150]),k=n*(R*R-q*q)/360,v=Math.round(k*Math.PI);
  return{kind:'tln',stem:`Cần gạt nước của một ô tô quay quanh một điểm cố định. Lưỡi gạt quét một vùng nằm giữa hai cung tròn cùng tâm có bán kính ${q} cm và ${R} cm, góc quét là ${n}°. Tính diện tích vùng kính được quét (đơn vị: cm², làm tròn kết quả đến hàng đơn vị).`,ans:v,unit:'cm²',sol:`${v} cm².`,
    giai:['Vùng được quét bằng hình quạt lớn bớt đi hình quạt nhỏ cùng góc ở tâm.',`S = ${fr(n,360)} · π · ${R}² − ${fr(n,360)} · π · ${q}² = ${fr(n,360)} · π · (${R*R} − ${q*q}).`,`S = ${fr(n,360)} · π · ${R*R-q*q} ≈ ${v} (cm²).`],chk:()=>true}});

/* ---- Bài 16 ---- */
const ngoaiM=`Từ điểm ${I('M')} nằm ngoài đường tròn (${I('O')}), kẻ hai tiếp tuyến ${I('MA')}, ${I('MB')} với đường tròn (${I('A')}, ${I('B')} là các tiếp điểm)`;
const hinhM=(t=35)=>{const d=1/Math.sin(rad(t));return fig9({O:[0,0],M:[d,0],A:onC(1,90-t),B:onC(1,t-90)},{circ:[['O',1]],segs:[['M','A'],['M','B'],['O','A'],['O','B']],w:230,h:160})};
them('tln','h9-16-goc',16,'TH',r=>{const g=2*r.int(15,60),k=r.int(0,2),h=hinhM(g/2);
  const [cho,hoi,v,ly]=[[`∠${I('AMB')} = ${g}°`,'AOB',180-g,[`Tứ giác MAOB có tổng bốn góc bằng 360°, nên ∠AOB = 360° − 90° − 90° − ${g}° = ${180-g}°.`]],[`∠${I('AOB')} = ${180-g}°`,'AMB',g,[`Tứ giác MAOB có tổng bốn góc bằng 360°, nên ∠AMB = 360° − 90° − 90° − ${180-g}° = ${g}°.`]],[`∠${I('AMB')} = ${g}°`,'MAB',90-g/2,[`Hai tiếp tuyến cắt nhau tại M nên MA = MB, tam giác MAB cân tại M.`,`∠MAB = (180° − ${g}°) : 2 = ${90-g/2}°.`]]][k];
  return{kind:'tln',stem:`${ngoaiM}, ${cho} (hình vẽ).${h}Tính số đo góc ${I(hoi)} (đơn vị: độ).`,ans:v,unit:'°',sol:`∠${hoi} = ${v}°.`,giai:[...(k<2?['MA, MB là tiếp tuyến nên MA ⊥ OA, MB ⊥ OB, tức là ∠OAM = ∠OBM = 90°.']:[]),...ly],chk:()=>true}});
them('tln','h9-16-doan',16,'VD',r=>{const [p,q,h]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[9,12,15],[12,9,15],[7,24,25],[15,8,17],[12,16,20],[10,24,26],[15,20,25],[20,15,25],[16,12,20],[18,24,30]]),k=r.chance(.5);
  if(k)return{kind:'tln',stem:`Từ điểm ${I('M')} nằm ngoài đường tròn (${I('O')}; ${p} cm) với ${I('OM')} = ${h} cm, kẻ hai tiếp tuyến ${I('MA')}, ${I('MB')} (${I('A')}, ${I('B')} là các tiếp điểm). Tiếp tuyến tại một điểm ${I('N')} thuộc cung nhỏ ${AB_} cắt ${I('MA')}, ${I('MB')} lần lượt tại ${I('C')}, ${I('D')}. Tính chu vi tam giác ${I('MCD')} (đơn vị: cm).`,ans:2*q,unit:'cm',sol:`Chu vi ${2*q} cm.`,
    giai:['Theo tính chất hai tiếp tuyến cắt nhau: CN = CA, DN = DB và MA = MB.','Chu vi tam giác MCD = MC + CN + ND + DM = (MC + CA) + (DB + DM) = MA + MB = 2MA.',`MA ⊥ OA nên MA² = OM² − OA² = ${h}² − ${p}² = ${q*q}, MA = ${q} (cm).`,`Chu vi bằng 2 · ${q} = ${2*q} (cm).`],chk:()=>p*p+q*q===h*h};
  return{kind:'tln',stem:`Từ điểm ${I('M')} nằm ngoài đường tròn (${I('O')}; ${p} cm) với ${I('OM')} = ${h} cm, kẻ hai tiếp tuyến ${I('MA')}, ${I('MB')} (${I('A')}, ${I('B')} là các tiếp điểm). Tính diện tích tứ giác ${I('MAOB')} (đơn vị: cm²).`,ans:p*q,unit:'cm²',sol:`S = ${p*q} cm².`,
    giai:[`MA ⊥ OA nên MA² = OM² − OA² = ${h}² − ${p}² = ${q*q}, MA = ${q} (cm).`,'Hai tam giác vuông MAO và MBO bằng nhau (MA = MB, OA = OB, chung OM).',`S = 2 · ${fr(`${q} · ${p}`,2)} = ${p*q} (cm²).`],chk:()=>p*p+q*q===h*h}});

/* ---- Bài 17 ---- */
them('tln','h9-17-day',17,'VD',r=>{const [h,L]=r.pick([[12,[[5,13],[9,15],[16,20],[35,37]]],[8,[[6,10],[15,17]]],[24,[[7,25],[10,26],[18,30],[32,40]]],[15,[[8,17],[20,25],[36,39]]],[6,[[8,10]]],[20,[[15,25],[21,29],[48,52]]]]);if(L.length<2)return T.tln['h9-17-day'].gen(r);const [[a,R],[b,S]]=r.shuffle(L),k=r.chance(.5),O2=I('O')+'′';
  const hinh=fig9({O:[-a,0],'O′':[b,0],A:[0,h],B:[0,-h]},{circ:[['O',R],['O′',S]],segs:[['O','O′'],['A','B'],['O','A'],['O′','A']],w:240,h:170});
  return k?{kind:'tln',stem:`Hai đường tròn (${I('O')}; ${R} cm) và (${O2}; ${S} cm) cắt nhau tại ${I('A')} và ${I('B')}, hai tâm nằm khác phía đối với đường thẳng ${AB_} (hình vẽ).${hinh}Biết ${AB_} = ${2*h} cm. Tính độ dài đoạn nối tâm ${I('OO')}′ (đơn vị: cm).`,ans:a+b,unit:'cm',sol:`OO′ = ${a+b} cm.`,
      giai:[`OA = OB và O′A = O′B nên OO′ là đường trung trực của AB. Gọi H là giao điểm của OO′ và AB thì AH = ${2*h} : 2 = ${h} (cm), OH ⊥ AB.`,`OH = √(${R}² − ${h}²) = ${a} (cm).`,`O′H = √(${S}² − ${h}²) = ${b} (cm).`,`H nằm giữa O và O′ nên OO′ = ${a} + ${b} = ${a+b} (cm).`],chk:()=>a*a+h*h===R*R&&b*b+h*h===S*S}
    :{kind:'tln',stem:`Hai đường tròn (${I('O')}; ${R} cm) và (${O2}) cắt nhau tại ${I('A')} và ${I('B')}. Đoạn nối tâm ${I('OO')}′ cắt ${AB_} tại ${I('H')} với ${I('OH')} = ${a} cm (hình vẽ).${hinh}Tính độ dài dây chung ${AB_} (đơn vị: cm).`,ans:2*h,unit:'cm',sol:`AB = ${2*h} cm.`,
      giai:['OA = OB và O′A = O′B nên OO′ là đường trung trực của AB: OH ⊥ AB và H là trung điểm của AB.',`AH² = OA² − OH² = ${R}² − ${a}² = ${h*h}, nên AH = ${h} (cm).`,`AB = 2 · ${h} = ${2*h} (cm).`],chk:()=>a*a+h*h===R*R}});
}
