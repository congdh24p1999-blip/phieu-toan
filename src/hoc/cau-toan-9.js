/* Dạng câu chỉ dùng ở trang bài học Toán 9: bù những dạng SGK và đề vào 10 có mà ngân hàng chưa có câu chấm máy.
   Không đăng kí vào ngân hàng chung (core.js) để đề, phiếu theo mã cũ không đổi. Chạy sau khi tải mon/toan.js, lop/9.js.
   Kiểm tra: node tools/kiem-tra-hoc.js */
{
const X=I('x'),X2=X+sup(2),n1=X+sub(1),n2=X+sub(2),ng=n=>n<0?`(${sg(n)})`:sg(n),dau=n=>n<0?'−':'+';
/* x² + bx + c */
const bac2=(b,c,v=X)=>v+sup(2)+(b?` ${dau(b)} ${Math.abs(b)===1?'':Math.abs(b)}${v}`:'')+(c?` ${dau(c)} ${Math.abs(c)}`:'');
const them=(kind,id,l,lv,gen)=>{T[kind][id]={id,g:9,hk:2,ch:6,les:[l],lv,hoc:true,gen}};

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
}
