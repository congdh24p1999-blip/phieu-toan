/* ================================================================
   LỚP 12 – Dạng câu cho đề theo ma trận của trường (12/2026): đề cuối học kì I, Trường THPT Quỳnh Lưu 1
   (SCHOOL_MX.ql1 trong core3.js).
   – Câu đúng/sai có mức độ từng ý (lvs): ý a) dễ nhất … ý d) vận dụng, đúng như ma trận ghi II.1a – II.4d.
     Gắn mxo: chỉ dùng trong đề theo ma trận của trường, không vào đề thường, phiếu bài tập, đề ôn thi tốt nghiệp
     (đề thường tính cả câu đúng/sai một mức nên giữ nguyên các dạng cũ). mh: bối cảnh thực tế (năng lực mô hình hoá).
   – Câu trả lời ngắn: mức Hiểu chương III; vận dụng có bối cảnh thực tế chương II. Dùng chung cho mọi đề lớp 12.
   ================================================================ */
const DSM12=(id,ch,les,lvs,gen,o)=>reg('ds',id,ch,'TH',gen,Object.assign({g:12,hk:1,les,lvs,mxo:true},o||{}));
const TLNM12=(id,ch,lv,les,gen,o)=>reg('tln',id,ch,lv,gen,Object.assign({g:12,hk:1,les,mh:true},o||{}));
const gcd12l=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
/* phân số tối giản p/q (q > 0) */
const frac12l=(p,q)=>{const g=gcd12l(p,q)||1;p/=g;q/=g;return q===1?sg(p):(p<0?MINUS:'')+fr(Math.abs(p),q)};
const sq12l=x=>x<0?`(${sg(x)})²`:`${fmt(x)}²`;
const ndiv12l=n=>{let c=0;for(let d=1;d<=n;d++)if(n%d===0)c++;return c};
/* bộ bốn số nguyên a² + b² + c² = d² */
const QUAD12L=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[6,6,7,11],[3,4,12,13],[2,10,11,15],[1,12,12,17],[8,9,12,17]];
const XYZ12L=`hệ trục ${I('Oxyz')}`;

/* ===================== Phần II, câu 1: Chương I (Bài 1 – 4), ý a, b Biết; c Hiểu; d Vận dụng ===================== */
DSM12('ds12mx-1-cub',1,[1,4],['NB','NB','TH','VD'],r=>{
  const C=cubic12(r,{d:r.int(-4,4),ok:o=>Math.abs(o.fp-o.fq)>=2&&Math.abs(o.fp-o.fq)<=40}),dp=pder(C.cs),N=C.yCD-C.yCT-1;
  const W=C.p+C.q!==0?[-C.q,-C.p]:[C.p-1,C.q+1],yP=`${I('y')}′`,askMax=r.chance(.5);
  const roots=(u,v)=>`Phương trình ${yP} = 0 có hai nghiệm ${I('x')} = ${sg(u)} và ${I('x')} = ${sg(v)}.`;
  const sgnTxt=C.a>0?`${yP} > 0 trên ${ivO(-Infinity,C.p)} và ${ivO(C.q,Infinity)}, ${yP} < 0 trên ${ivO(C.p,C.q)}`:`${yP} < 0 trên ${ivO(-Infinity,C.p)} và ${ivO(C.q,Infinity)}, ${yP} > 0 trên ${ivO(C.p,C.q)}`;
  return mkDS(r,{stem:`Cho hàm số ${I('y')} = ${P3(C.cs)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${yP} = ${P3(dp)}.`,f:`${yP} = ${P3([C.a,2*C.b,C.c])}.`,why:`${yP} = ${P3(dp)}.`},
    {t:roots(C.p,C.q),f:roots(...W),why:`${yP} = 0 ⟺ ${P3(dp)} = 0 ⟺ ${I('x')} = ${sg(C.p)} hoặc ${I('x')} = ${sg(C.q)}.`},
    askMax?{t:`Hàm số đạt cực đại tại ${I('x')} = ${sg(C.xCD)}.`,f:`Hàm số đạt cực đại tại ${I('x')} = ${sg(C.xCT)}.`,why:`${sgnTxt}; ${yP} đổi dấu từ + sang − khi qua ${I('x')} = ${sg(C.xCD)} nên hàm số đạt cực đại tại ${I('x')} = ${sg(C.xCD)}.`}
      :{t:`Giá trị cực tiểu của hàm số bằng ${sg(C.yCT)}.`,f:`Giá trị cực tiểu của hàm số bằng ${sg(C.yCD)}.`,why:`${sgnTxt}; hàm số đạt cực tiểu tại ${I('x')} = ${sg(C.xCT)}, giá trị cực tiểu ${I('y')}(${sg(C.xCT)}) = ${sg(C.yCT)}.`},
    {t:`Có đúng ${N} giá trị nguyên của tham số ${I('m')} để phương trình ${P3(C.cs)} = ${I('m')} có ba nghiệm thực phân biệt.`,f:`Có đúng ${N+2} giá trị nguyên của tham số ${I('m')} để phương trình ${P3(C.cs)} = ${I('m')} có ba nghiệm thực phân biệt.`,
      why:`Số nghiệm của phương trình là số giao điểm của đồ thị với đường thẳng ${I('y')} = ${I('m')}. Hàm số có giá trị cực đại ${sg(C.yCD)}, giá trị cực tiểu ${sg(C.yCT)} nên phương trình có ba nghiệm phân biệt ⟺ ${sg(C.yCT)} < ${I('m')} < ${sg(C.yCD)}; có ${N} giá trị nguyên.`}],
    chk:()=>{let n=0;for(let m=C.yCT-5;m<=C.yCD+5;m++)if(m>C.yCT&&m<C.yCD)n++;return n===N&&N>=1&&pev(dp,C.p)===0&&pev(dp,C.q)===0&&C.f(C.xCD)===C.yCD&&C.f(C.xCT)===C.yCT&&C.yCD>C.yCT}});
});
DSM12('ds12mx-3-rat',1,[3,1],['NB','NB','TH','VD'],r=>{
  for(;;){
    const a=r.pick([1,2,3,-1,-2]),d=r.nz(-4,4),k=r.pick([2,3,4,5,6,8,-2,-3,-4,-6,-8]),b=a*d+k;if(b===0)continue;
    const N=2*ndiv12l(Math.abs(k)),dec=k>0,yP=`${I('y')}′`;
    const mono=x=>`Hàm số ${x?'nghịch biến':'đồng biến'} trên từng khoảng xác định của nó.`;
    return mkDS(r,{stem:`Cho hàm số ${I('y')} = ${fr(xlin(a,b),xlin(1,d))}. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Đồ thị hàm số có tiệm cận đứng là đường thẳng ${I('x')} = ${sg(-d)}.`,f:`Đồ thị hàm số có tiệm cận đứng là đường thẳng ${I('x')} = ${sg(d)}.`,why:`Mẫu số bằng 0 tại ${I('x')} = ${sg(-d)} (tử số khác 0) và giới hạn một bên của ${I('y')} tại đó là vô cực, nên tiệm cận đứng là ${I('x')} = ${sg(-d)}.`},
      {t:`Đồ thị hàm số có tiệm cận ngang là đường thẳng ${I('y')} = ${sg(a)}.`,f:`Đồ thị hàm số có tiệm cận ngang là đường thẳng ${I('y')} = ${sg(-a)}.`,why:`Khi ${I('x')} → ±∞ thì ${I('y')} → ${sg(a)}, nên tiệm cận ngang là ${I('y')} = ${sg(a)}.`},
      {t:mono(dec),f:mono(!dec),why:`${yP} = ${fr(`${sg(a)}·${d<0?'('+sg(d)+')':d} ${MINUS} ${b<0?'('+sg(b)+')':b}`,den2(d))} = ${fr(sg(-k),den2(d))} ${dec?'<':'>'} 0 với mọi ${I('x')} ≠ ${sg(-d)}.`},
      {t:`Đồ thị hàm số có đúng ${N} điểm có hoành độ và tung độ đều là số nguyên.`,f:`Đồ thị hàm số có đúng ${N/2} điểm có hoành độ và tung độ đều là số nguyên.`,
        why:`${I('y')} = ${sg(a)} ${k<0?MINUS:'+'} ${fr(Math.abs(k),xlin(1,d))}. Với ${I('x')} nguyên, ${I('y')} nguyên ⟺ ${xlin(1,d)} là ước của ${Math.abs(k)}. Số ${Math.abs(k)} có ${N/2} ước dương nên có ${N} ước nguyên, ứng với ${N} điểm.`}],
      chk:()=>{let n=0;for(let x=-60;x<=60;x++){if(x===-d)continue;if((a*x+b)%(x+d)===0)n++}return n===N&&a*d-b===-k}});
  }
});
DSM12('ds12mx-1-quart',1,[1,4],['NB','NB','TH','VD'],r=>{
  const area=r.chance(.5),[aa,k]=r.pick(area?[[1,1],[2,1],[3,1],[1,2]]:[[1,2],[2,1],[3,1],[2,2]]),a=aa*r.pick([1,-1]);
  const Q=quart12(r,{a,k,c:r.int(-4,4)}),c=Q.c,yk=Q.yk,dp=[4*a,0,-4*a*k*k,0],yP=`${I('y')}′`;
  const N=Math.abs(c-yk)-1,S=k*Math.abs(c-yk),up=a<0;
  const mono=x=>`Hàm số ${x?'đồng biến':'nghịch biến'} trên khoảng ${ivO(0,k)}.`;
  return mkDS(r,{stem:`Cho hàm số ${I('y')} = ${P3(Q.cs)}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${yP} = ${P3(dp)}.`,f:`${yP} = ${P3([4*a,0,-2*a*k*k,0])}.`,why:`${yP} = ${P3(dp)}.`},
    {t:`Hàm số có ba điểm cực trị.`,f:`Hàm số có một điểm cực trị.`,why:`${yP} = ${sg(4*a)}${I('x')}(${I('x')}${sup(2)} ${MINUS} ${k*k}) = 0 có ba nghiệm phân biệt ${I('x')} = 0, ${I('x')} = ±${k} và ${yP} đổi dấu khi qua mỗi nghiệm.`},
    {t:mono(up),f:mono(!up),why:`Với 0 < ${I('x')} < ${k}: ${I('x')} > 0 và ${I('x')}${sup(2)} ${MINUS} ${k*k} < 0 nên ${yP} ${up?'>':'<'} 0.`},
    area?{t:`Ba điểm cực trị của đồ thị hàm số là ba đỉnh của một tam giác có diện tích bằng ${S}.`,f:`Ba điểm cực trị của đồ thị hàm số là ba đỉnh của một tam giác có diện tích bằng ${2*S}.`,
        why:`Ba điểm cực trị: ${I('A')}(0; ${sg(c)}), ${I('B')}(${MINUS}${k}; ${sg(yk)}), ${I('C')}(${k}; ${sg(yk)}). ${I('BC')} = ${2*k}, khoảng cách từ ${I('A')} đến ${I('BC')} là ${Math.abs(c-yk)}; ${I('S')} = ${fr(1,2)}·${2*k}·${Math.abs(c-yk)} = ${S}.`}
      :{t:`Có đúng ${N} giá trị nguyên của tham số ${I('m')} để đường thẳng ${I('y')} = ${I('m')} cắt đồ thị hàm số tại bốn điểm phân biệt.`,f:`Có đúng ${N+2} giá trị nguyên của tham số ${I('m')} để đường thẳng ${I('y')} = ${I('m')} cắt đồ thị hàm số tại bốn điểm phân biệt.`,
        why:`Hàm số có giá trị cực trị ${I('y')}(0) = ${sg(c)} và ${I('y')}(±${k}) = ${sg(yk)}. Đường thẳng ${I('y')} = ${I('m')} cắt đồ thị tại bốn điểm ⟺ ${sg(Math.min(c,yk))} < ${I('m')} < ${sg(Math.max(c,yk))}; có ${N} giá trị nguyên.`}],
    chk:()=>pev(dp,k)===0&&pev(dp,-k)===0&&Q.f(k)===yk&&Q.f(0)===c&&(area?S>0:N>=1)&&(up?Q.f(k/2)>c:Q.f(k/2)<c)});
});

/* ===================== Phần II, câu 2: Chương I, Bài 5 (bài toán thực tế); ý d mô hình hoá ===================== */
DSM12('ds12mx-5-drug',1,[5],['NB','TH','TH','VD'],r=>{
  const k=r.pick([2,3,4]),M=r.int(2,8),A=2*k*M,K=k*k,t_=I('t'),C=t=>A*t/(t*t+K);
  const Cp=n=>`${I('C')}′(${t_}) = ${fr(`${A}(${n})`,`(${t_}${sup(2)} + ${K})${sup(2)}`)}.`;
  const up=x=>`Trong ${k} giờ đầu sau khi tiêm, nồng độ thuốc trong máu ${x?'tăng':'giảm'} dần.`;
  return mkDS(r,{stem:`Nồng độ của một loại thuốc trong máu của bệnh nhân (đơn vị: mg/l) sau ${t_} giờ kể từ khi tiêm được mô hình hoá bởi hàm số ${I('C')}(${t_}) = ${fr(`${A}${t_}`,`${t_}${sup(2)} + ${K}`)}, ${t_} ≥ 0. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Nồng độ thuốc trong máu sau 1 giờ là ${frac12l(A,1+K)} mg/l.`,f:`Nồng độ thuốc trong máu sau 1 giờ là ${frac12l(A,1+k)} mg/l.`,why:`${I('C')}(1) = ${fr(A,`1 + ${K}`)} = ${frac12l(A,1+K)} (mg/l).`},
    {t:Cp(`${K} ${MINUS} ${t_}${sup(2)}`),f:Cp(`${t_}${sup(2)} ${MINUS} ${K}`),why:`${I('C')}′(${t_}) = ${fr(`${A}(${t_}${sup(2)} + ${K}) ${MINUS} ${A}${t_}·2${t_}`,`(${t_}${sup(2)} + ${K})${sup(2)}`)} = ${fr(`${A}(${K} ${MINUS} ${t_}${sup(2)})`,`(${t_}${sup(2)} + ${K})${sup(2)}`)}.`},
    {t:up(true),f:up(false),why:`Với 0 < ${t_} < ${k} thì ${K} ${MINUS} ${t_}${sup(2)} > 0 nên ${I('C')}′(${t_}) > 0: nồng độ tăng.`},
    {t:`Nồng độ thuốc trong máu cao nhất bằng ${M} mg/l.`,f:`Nồng độ thuốc trong máu cao nhất bằng ${2*M} mg/l.`,why:`${I('C')}′(${t_}) = 0 ⟺ ${t_} = ${k} (${t_} ≥ 0); ${I('C')}′ đổi dấu từ + sang − khi qua ${t_} = ${k} nên nồng độ cao nhất là ${I('C')}(${k}) = ${fr(A*k,2*K)} = ${M} (mg/l), đạt sau ${k} giờ.`}],
    chk:()=>{let mx=0;for(let i=0;i<=4000;i++)mx=Math.max(mx,C(i/100));return Math.abs(mx-M)<1e-6&&C(k/2)<C(k)&&C(2*k)<C(k)&&Math.abs(C(1)-A/(1+K))<1e-12}});
},{mh:true});
DSM12('ds12mx-5-box',1,[5],['NB','TH','TH','VD'],r=>{
  const m=r.int(2,6),a=6*m,x0=r.pick([1,2].filter(v=>v<m)),V=x=>x*(a-2*x)**2,x_=I('x');
  return mkDS(r,{stem:`Từ một tấm bìa hình vuông cạnh ${a} cm, người ta cắt ở bốn góc bốn hình vuông bằng nhau cạnh ${x_} (cm) rồi gập lại thành một chiếc hộp không nắp có thể tích ${I('V')}(${x_}) = ${x_}(${a} ${MINUS} 2${x_})${sup(2)} (cm³). Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Điều kiện của ${x_} là 0 < ${x_} < ${a/2}.`,f:`Điều kiện của ${x_} là 0 < ${x_} < ${a}.`,why:`Cạnh đáy của hộp là ${a} ${MINUS} 2${x_} > 0 nên 0 < ${x_} < ${a/2}.`},
    {t:`${I('V')}′(${x_}) = ${P3([12,-8*a,a*a])}.`,f:`${I('V')}′(${x_}) = ${P3([12,-4*a,a*a])}.`,why:`${I('V')}(${x_}) = ${P3([4,-4*a,a*a,0])} nên ${I('V')}′(${x_}) = ${P3([12,-8*a,a*a])}.`},
    {t:`Khi ${x_} = ${x0} cm thì thể tích của hộp bằng ${V(x0)} cm³.`,f:`Khi ${x_} = ${x0} cm thì thể tích của hộp bằng ${x0*(a-x0)**2} cm³.`,why:`${I('V')}(${x0}) = ${x0}·(${a} ${MINUS} ${2*x0})${sup(2)} = ${V(x0)} (cm³).`},
    {t:`Thể tích lớn nhất của chiếc hộp bằng ${V(m)} cm³.`,f:`Thể tích lớn nhất của chiếc hộp bằng ${V(2*m)} cm³.`,why:`${I('V')}′(${x_}) = (${a} ${MINUS} 2${x_})(${a} ${MINUS} 6${x_}) = 0 ⟺ ${x_} = ${m} (thoả mãn) hoặc ${x_} = ${a/2} (loại). ${I('V')}′ đổi dấu từ + sang − khi qua ${x_} = ${m} nên ${I('V')}<sub>max</sub> = ${I('V')}(${m}) = ${V(m)} (cm³).`}],
    chk:()=>{let mx=0;for(let i=1;i<a*50;i++)mx=Math.max(mx,V(i/100));return Math.abs(mx-V(m))<1e-9&&V(2*m)!==V(m)}});
},{mh:true,grp:'t12-5-box'});
DSM12('ds12mx-5-profit',1,[5],['NB','TH','TH','VD'],r=>{
  const k=r.int(3,6),c0=r.int(5,15),X=k+r.int(1,3),P=x=>-2*x**3+3*k*x*x-c0,P2=P(2),x_=I('x');
  const inc=x=>`Khi sản lượng tăng từ 0 đến ${k} tấn thì lợi nhuận ${x?'tăng':'giảm'} dần.`;
  return mkDS(r,{stem:`Một xưởng sản xuất mỗi tháng ${x_} tấn sản phẩm (0 ≤ ${x_} ≤ ${X}) thì lợi nhuận thu được (đơn vị: triệu đồng) là ${I('P')}(${x_}) = ${P3([-2,3*k,0,-c0])}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${I('P')}′(${x_}) = ${P3([-6,6*k,0])}.`,f:`${I('P')}′(${x_}) = ${P3([-6,3*k,0])}.`,why:`${I('P')}′(${x_}) = ${P3([-6,6*k,0])}.`},
    {t:inc(true),f:inc(false),why:`${I('P')}′(${x_}) = ${MINUS}6${x_}(${x_} ${MINUS} ${k}) > 0 với 0 < ${x_} < ${k}.`},
    {t:`Nếu mỗi tháng sản xuất 2 tấn sản phẩm thì lợi nhuận là ${P2} triệu đồng.`,f:`Nếu mỗi tháng sản xuất 2 tấn sản phẩm thì lợi nhuận là ${16+12*k-c0} triệu đồng.`,why:`${I('P')}(2) = ${MINUS}16 + ${12*k} ${MINUS} ${c0} = ${P2} (triệu đồng).`},
    {t:`Lợi nhuận lớn nhất mà xưởng có thể đạt được trong một tháng là ${P(k)} triệu đồng.`,f:`Lợi nhuận lớn nhất mà xưởng có thể đạt được trong một tháng là ${2*k**3-c0} triệu đồng.`,why:`Trên [0; ${X}], ${I('P')}′(${x_}) = 0 ⟺ ${x_} = 0 hoặc ${x_} = ${k}. ${I('P')}(0) = ${MINUS}${c0}, ${I('P')}(${k}) = ${P(k)}, ${I('P')}(${X}) = ${sg(P(X))}. Lợi nhuận lớn nhất là ${P(k)} triệu đồng khi sản xuất ${k} tấn.`}],
    chk:()=>{let mx=-1e9;for(let i=0;i<=X*100;i++)mx=Math.max(mx,P(i/100));return mx===P(k)&&P2>0&&P(1)<P(k)}});
},{mh:true});
DSM12('ds12mx-5-motion',1,[5],['NB','TH','TH','VD'],r=>{
  const k=r.int(2,4),b=r.int(2,12),t_=I('t'),v=t=>-3*t*t+6*k*t+b,v1=v(1),a1=6*k-6;
  return mkDS(r,{stem:`Một vật chuyển động thẳng có quãng đường đi được ${I('s')}(${t_}) = ${P3([-1,3*k,b,0],'t')} (mét), trong đó ${t_} (giây) là thời gian tính từ lúc bắt đầu chuyển động, 0 ≤ ${t_} ≤ ${2*k}. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Vận tốc của vật tại thời điểm ${t_} là ${I('v')}(${t_}) = ${P3([-3,6*k,b],'t')} (m/s).`,f:`Vận tốc của vật tại thời điểm ${t_} là ${I('v')}(${t_}) = ${P3([-3,3*k,b],'t')} (m/s).`,why:`${I('v')}(${t_}) = ${I('s')}′(${t_}) = ${P3([-3,6*k,b],'t')}.`},
    {t:`Vận tốc của vật tại thời điểm ${t_} = 1 giây là ${v1} m/s.`,f:`Vận tốc của vật tại thời điểm ${t_} = 1 giây là ${v1+3} m/s.`,why:`${I('v')}(1) = ${MINUS}3 + ${6*k} + ${b} = ${v1} (m/s).`},
    {t:`Gia tốc của vật tại thời điểm ${t_} = 1 giây là ${a1} m/s².`,f:`Gia tốc của vật tại thời điểm ${t_} = 1 giây là ${6*k+6} m/s².`,why:`${I('a')}(${t_}) = ${I('v')}′(${t_}) = ${MINUS}6${t_} + ${6*k}; ${I('a')}(1) = ${a1} (m/s²).`},
    {t:`Vận tốc lớn nhất của vật trong khoảng thời gian trên là ${v(k)} m/s.`,f:`Vận tốc lớn nhất của vật trong khoảng thời gian trên là ${9*k*k+b} m/s.`,why:`${I('v')}′(${t_}) = ${MINUS}6${t_} + ${6*k} = 0 ⟺ ${t_} = ${k}; ${I('v')}(0) = ${b}, ${I('v')}(${k}) = ${v(k)}, ${I('v')}(${2*k}) = ${v(2*k)}. Vận tốc lớn nhất là ${v(k)} m/s tại ${t_} = ${k} giây.`}],
    chk:()=>{let mx=-1e9;for(let i=0;i<=2*k*100;i++)mx=Math.max(mx,v(i/100));return mx===v(k)&&v(2*k)>0}});
},{mh:true});

/* ===================== Phần II, câu 3: Chương II, bối cảnh thực tế; ý c giải quyết vấn đề, ý d mô hình hoá ===================== */
DSM12('ds12mx-8-hall',2,[7,8],['NB','NB','TH','VD'],r=>{
  /* nửa chiều dài x, nửa chiều rộng y, khoảng cách từ đèn đến trần h, dây dài L (x² + y² + h² = L²) */
  const L0=[[6,3,2,7],[4,4,2,6],[8,4,1,9],[12,4,3,13],[10,10,5,15],[12,6,4,14],[9,6,2,11]];
  for(;;){
    const [p,q,h,L]=r.pick(L0),x=Math.max(p,q),y=Math.min(p,q),a=2*x,b=2*y,c=h+r.int(2,4),dai=r.chance(.5);
    /* hai góc trần cùng nằm trên cạnh dài (O′, A′) hoặc cạnh rộng (O′, D′) */
    const K=dai?{n:'A',p:[a,0,c],v:[x,-y,h]}:{n:'D',p:[0,b,c],v:[-x,y,h]},dt=vdot([-x,-y,h],K.v);
    const cs=dt/(L*L),th=Math.acos(cs)*180/Math.PI,R=Math.round(th);
    if(Math.abs(th-R)>0.4||Math.abs(cs)>0.999)continue;
    const Rf=Math.abs(180-2*R)>=8?180-R:R+10;
    return mkDS(r,{stem:`Một hội trường có dạng hình hộp chữ nhật dài ${a} m, rộng ${b} m, cao ${c} m. Chọn ${XYZ12L} có gốc ${I('O')} tại một góc sàn, các tia ${I('Ox')}, ${I('Oy')}, ${I('Oz')} lần lượt chứa chiều dài, chiều rộng, chiều cao của hội trường (đơn vị: mét). Một chiếc đèn chùm được treo tại điểm ${I('L')} nằm thẳng phía trên tâm của sàn, cách trần ${h} m, bằng bốn sợi dây căng thẳng nối ${I('L')} với bốn góc trần. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Góc trần đối diện với góc ${I('O')} có toạ độ (${a}; ${b}; ${c}).`,f:`Góc trần đối diện với góc ${I('O')} có toạ độ (${a}; ${b}; 0).`,why:`Góc trần đối diện với ${I('O')} có hoành độ ${a}, tung độ ${b}, cao độ ${c}.`},
      {t:`Điểm ${I('L')} có toạ độ (${x}; ${y}; ${c-h}).`,f:`Điểm ${I('L')} có toạ độ (${x}; ${y}; ${c}).`,why:`Tâm sàn là (${x}; ${y}; 0); đèn cách trần ${h} m nên cao ${c} ${MINUS} ${h} = ${c-h} (m), ${I('L')}(${x}; ${y}; ${c-h}).`},
      {t:`Mỗi sợi dây treo đèn dài ${L} m.`,f:`Mỗi sợi dây treo đèn dài ${sqH(x*x+y*y)} m.`,why:`Góc trần ${I('O')}′(0; 0; ${c}): ${I('LO')}′ = ${rt(`${x}² + ${y}² + ${h}²`)} = ${L} (m); bốn sợi dây dài bằng nhau do đối xứng.`},
      {t:`Góc giữa hai sợi dây nối ${I('L')} với hai góc trần ${I('O')}′(0; 0; ${c}) và ${I(K.n)}′${tup(K.p)} xấp xỉ bằng ${R}° (làm tròn đến hàng đơn vị).`,f:`Góc giữa hai sợi dây nối ${I('L')} với hai góc trần ${I('O')}′(0; 0; ${c}) và ${I(K.n)}′${tup(K.p)} xấp xỉ bằng ${Rf}° (làm tròn đến hàng đơn vị).`,
        why:`${vc(I('LO')+'′')} = ${tup([-x,-y,h])}, ${vc(I('L'+K.n)+'′')} = ${tup(K.v)}; cos(${vc(I('LO')+'′')}, ${vc(I('L'+K.n)+'′')}) = ${fr(`${sg(-x*K.v[0])} + ${sg(-y*K.v[1])} + ${h*h}`.replace(/\+ −/g,'− '),`${L}·${L}`)} = ${frac12l(dt,L*L)} ⟹ góc ≈ ${R}°.`}],
      chk:()=>x*x+y*y+h*h===L*L&&vlen2(K.v)===L*L&&Math.abs(Math.acos(vdot(vsub([0,0,c],[x,y,c-h]),vsub(K.p,[x,y,c-h]))/(L*L))*180/Math.PI-R)<0.5&&Rf!==R});
  }
},{mh:true,sec:B8});
DSM12('ds12mx-8-drone',2,[7,8],['NB','NB','TH','VD'],r=>{
  for(;;){
    const [p,q,s,d]=r.pick(QUAD12L.filter(v=>v[3]<=13)),den=r.pick([3,4]),num=r.pick([1,den-1]),sc=r.int(1,2);
    const perm=r.shuffle([p,q,s]),u=[perm[0]*r.sign(),perm[1]*r.sign(),perm[2]*r.pick([1,1,-1])].map(v=>v*den*sc);
    const A=[r.nz(-30,30),r.nz(-30,30),r.int(20,60)],B=vadd(A,u);if(B[2]<=5||u[2]===0)continue;
    const T=den*r.int(2,6),tt=T*num/den,M=vadd(A,vmul(u,num/den)),Mf=vsub(B,vmul(u,num/den)),Ld=d*den*sc;
    return mkDS(r,{stem:`Trong ${XYZ12L} (đơn vị: mét), mặt phẳng (${I('Oxy')}) là mặt đất, trục ${I('Oz')} hướng thẳng đứng lên trên. Một flycam bay thẳng với tốc độ không đổi từ điểm ${I('A')}${tup(A)} đến điểm ${I('B')}${tup(B)} hết ${T} giây. Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Hình chiếu vuông góc của điểm ${I('A')} trên mặt đất là điểm (${sg(A[0])}; ${sg(A[1])}; 0).`,f:`Hình chiếu vuông góc của điểm ${I('A')} trên mặt đất là điểm (${sg(A[0])}; 0; ${A[2]}).`,why:`Hình chiếu của ${I('A')}${tup(A)} trên mặt phẳng (${I('Oxy')}) là (${sg(A[0])}; ${sg(A[1])}; 0).`},
      {t:`${vh('A','B')} = ${tup(u)}.`,f:`${vh('A','B')} = ${tup(vmul(u,-1))}.`,why:`${vh('A','B')} = (${sg(B[0])} ${pm(sg(A[0]))}; ${sg(B[1])} ${pm(sg(A[1]))}; ${B[2]} ${pm(sg(A[2]))}) = ${tup(u)}.`},
      {t:`Quãng đường flycam bay từ ${I('A')} đến ${I('B')} là ${Ld} m.`,f:`Quãng đường flycam bay từ ${I('A')} đến ${I('B')} là ${sqH(u[0]*u[0]+u[1]*u[1])} m.`,why:`${I('AB')} = ${rt(u.map(sq12l).join(' + '))} = ${Ld} (m).`},
      {t:`Sau ${tt} giây kể từ khi rời ${I('A')}, flycam ở vị trí có toạ độ ${tup(M)}.`,f:`Sau ${tt} giây kể từ khi rời ${I('A')}, flycam ở vị trí có toạ độ ${tup(Mf)}.`,why:`Bay thẳng đều nên sau ${tt} giây flycam ở ${I('M')} với ${vh('A','M')} = ${fr(tt,T)}${vh('A','B')} = ${tup(vmul(u,num/den))}; ${I('M')}${tup(M)}.`}],
      chk:()=>vlen2(u)===Ld*Ld&&veq(vsub(M,A),vmul(vsub(B,A),tt/T))&&M.every(Number.isInteger)&&!veq(M,Mf)});
  }
},{mh:true,sec:B8});
DSM12('ds12mx-6-force',2,[6,8],['NB','NB','TH','VD'],r=>{
  const [a,b,c,d]=r.pick(QUAD12L.filter(v=>v[3]<=15)),k=r.pick([2,5,10]),[f1,f2,f3]=r.shuffle([a,b,c]).map(v=>v*k),F=i=>`${vc(I('F'))}${sub(i)}`;
  return mkDS(r,{stem:`Một vật đặt tại gốc ${I('O')} của ${XYZ12L} chịu tác dụng của ba lực ${F(1)}, ${F(2)}, ${F(3)} lần lượt cùng hướng với các tia ${I('Ox')}, ${I('Oy')}, ${I('Oz')} và có độ lớn ${f1} N, ${f2} N, ${f3} N. Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`${F(1)} = (${f1}; 0; 0).`,f:`${F(1)} = (0; ${f1}; 0).`,why:`${F(1)} cùng hướng với tia ${I('Ox')} và có độ lớn ${f1} nên ${F(1)} = (${f1}; 0; 0).`},
    {t:`${F(1)}·${F(2)} = 0.`,f:`${F(1)}·${F(2)} = ${f1*f2}.`,why:`${F(1)}·${F(2)} = ${f1}·0 + 0·${f2} + 0·0 = 0 (hai lực có giá vuông góc).`},
    {t:`|${F(1)} + ${F(2)}| = ${sqH(f1*f1+f2*f2)} N.`,f:`|${F(1)} + ${F(2)}| = ${f1+f2} N.`,why:`${F(1)} + ${F(2)} = (${f1}; ${f2}; 0) nên |${F(1)} + ${F(2)}| = ${rt(`${f1}² + ${f2}²`)} = ${sqH(f1*f1+f2*f2)} (N).`},
    {t:`Để vật đứng yên, cần tác dụng thêm vào vật một lực có độ lớn ${d*k} N.`,f:`Để vật đứng yên, cần tác dụng thêm vào vật một lực có độ lớn ${f1+f2+f3} N.`,why:`Lực cần thêm là ${vc(I('F'))} = ${MINUS}(${F(1)} + ${F(2)} + ${F(3)}) = (${MINUS}${f1}; ${MINUS}${f2}; ${MINUS}${f3}), có độ lớn ${rt(`${f1}² + ${f2}² + ${f3}²`)} = ${d*k} (N).`}],
    chk:()=>f1*f1+f2*f2+f3*f3===d*d*k*k&&d*k!==f1+f2+f3});
},{mh:true,sec:B8,grp:'t12-6-force'});

/* ===================== Phần II, câu 4: Chương III; ý a Biết, b c Hiểu, d Vận dụng ===================== */
DSM12('ds12mx-10-grp',3,[9,10],['NB','TH','TH','VD'],r=>{
  const D=grp12(r),m=rr2(D.mean),q1=rr2(D.Q1),sd=rr2(D.sd),sdF=Math.abs(rr2(D.v)-sd)>=0.05?rr2(D.v):rr2(D.sd+D.h/2);
  return mkDS(r,{stem:`${gStem(D)}Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Khoảng biến thiên của mẫu số liệu là ${fmt(D.R)}.`,f:`Khoảng biến thiên của mẫu số liệu là ${fmt(rr2(D.R-D.h))}.`,why:`${I('R')} = ${fmt(D.hi(D.k-1))} ${MINUS} ${fmt(D.lo(0))} = ${fmt(D.R)}.`},
    {t:`Số trung bình của mẫu số liệu xấp xỉ bằng ${fmt(m)}.`,f:`Số trung bình của mẫu số liệu xấp xỉ bằng ${fmt(rr2(D.mean+D.h/2))}.`,why:meanSol(D)},
    {t:`Tứ phân vị thứ nhất của mẫu số liệu xấp xỉ bằng ${fmt(q1)}.`,f:`Tứ phân vị thứ nhất của mẫu số liệu xấp xỉ bằng ${fmt(rr2(D.Q1+D.h/2))}.`,why:qSol(D,1)},
    {t:`Độ lệch chuẩn của mẫu số liệu xấp xỉ bằng ${fmt(sd)}.`,f:`Độ lệch chuẩn của mẫu số liệu xấp xỉ bằng ${fmt(sdF)}.`,why:`${meanSol(D)} ${varSol(D)}; ${I('s')} = ${rt('s²')} ≈ ${fmt(sd)}.`}],
    chk:()=>{const n=D.f.reduce((a,b)=>a+b,0),mu=D.f.reduce((a,x,i)=>a+x*(D.lo(i)+D.h/2),0)/n,v=D.f.reduce((a,x,i)=>a+x*(D.lo(i)+D.h/2-mu)**2,0)/n;return Math.abs(mu-D.mean)<1e-9&&Math.abs(Math.sqrt(v)-D.sd)<1e-9&&fmt(sdF)!==fmt(sd)}});
});
DSM12('ds12mx-10-two',3,[9,10],['NB','TH','TH','VD'],r=>{
  for(;;){
    const T0=r.pick(GRP12),D1=grp12(r,{T:T0}),D2=grp12(r,{T:T0});
    if(D1.h!==D2.h||D1.a!==D2.a||Math.abs(D1.sd-D2.sd)<0.1)continue;
    const tb=tableHTML([T0.col,...D1.f.map((_,i)=>D1.lab(i))],[['Nhóm I',...D1.f],['Nhóm II',...D2.f]]),less=D1.sd<D2.sd?'I':'II',more=less==='I'?'II':'I';
    const cmp=g=>`Nếu dùng độ lệch chuẩn để so sánh thì số liệu của nhóm ${g} ít phân tán (đồng đều) hơn số liệu của nhóm còn lại.`;
    return mkDS(r,{stem:`Bảng sau thống kê ${T0.ctx} ở hai nhóm I và II:${tb}Xét tính đúng sai của các khẳng định sau:`,items:[
      {t:`Hai mẫu số liệu của nhóm I và nhóm II có cùng khoảng biến thiên.`,f:`Khoảng biến thiên của mẫu số liệu nhóm I lớn hơn của nhóm II.`,why:`Cả hai mẫu đều có số liệu ở nhóm đầu và nhóm cuối nên cùng khoảng biến thiên ${I('R')} = ${fmt(D1.hi(D1.k-1))} ${MINUS} ${fmt(D1.lo(0))} = ${fmt(D1.R)}.`},
      {t:`Số trung bình của mẫu số liệu nhóm I xấp xỉ bằng ${fmt(rr2(D1.mean))}.`,f:`Số trung bình của mẫu số liệu nhóm I xấp xỉ bằng ${fmt(rr2(D1.mean+D1.h/2))}.`,why:meanSol(D1)},
      {t:`Phương sai của mẫu số liệu nhóm I xấp xỉ bằng ${fmt(rr2(D1.v))}.`,f:`Phương sai của mẫu số liệu nhóm I xấp xỉ bằng ${fmt(rr2(D1.v+D1.h))}.`,why:`${varSol(D1)}.`},
      {t:cmp(less),f:cmp(more),why:`Độ lệch chuẩn: nhóm I ${I('s')}${sub(1)} ≈ ${fmt(rr2(D1.sd))}, nhóm II ${I('s')}${sub(2)} ≈ ${fmt(rr2(D2.sd))}. Nhóm ${less} có độ lệch chuẩn nhỏ hơn nên số liệu ít phân tán hơn.`}],
      chk:()=>D1.R===D2.R&&(less==='I')===(D1.sd<D2.sd)&&fmt(rr2(D1.v))!==fmt(rr2(D1.v+D1.h))});
  }
});
DSM12('ds12mx-9-iqr',3,[9,10],['NB','TH','TH','VD'],r=>{
  const D=grp12(r),i0=r.int(0,D.k-1),i3=D.cum(3*D.n/4).i,dq=rr2(D.Q3-D.Q1);
  return mkDS(r,{stem:`${gStem(D)}Xét tính đúng sai của các khẳng định sau:`,items:[
    {t:`Giá trị đại diện của nhóm ${D.lab(i0)} là ${fmt(D.mid(i0))}.`,f:`Giá trị đại diện của nhóm ${D.lab(i0)} là ${fmt(D.lo(i0))}.`,why:`Giá trị đại diện của nhóm là trung điểm ${fr(`${fmt(D.lo(i0))} + ${fmt(D.hi(i0))}`,2)} = ${fmt(D.mid(i0))}.`},
    {t:`Nhóm chứa tứ phân vị thứ ba là ${D.lab(i3)}.`,f:`Nhóm chứa tứ phân vị thứ ba là ${D.lab(i3===D.k-1?i3-1:i3+1)}.`,why:`${fr('3n',4)} = ${fmt(3*D.n/4)}; theo tần số tích luỹ, nhóm chứa Q${sub(3)} là ${D.lab(i3)}.`},
    {t:`Tứ phân vị thứ ba của mẫu số liệu xấp xỉ bằng ${fmt(rr2(D.Q3))}.`,f:`Tứ phân vị thứ ba của mẫu số liệu xấp xỉ bằng ${fmt(rr2(D.Q3+D.h/2))}.`,why:qSol(D,3)},
    {t:`Khoảng tứ phân vị của mẫu số liệu xấp xỉ bằng ${fmt(dq)}.`,f:`Khoảng tứ phân vị của mẫu số liệu xấp xỉ bằng ${fmt(rr2(dq+D.h/2))}.`,why:`${qSol(D,1)} ${qSol(D,3)} Δ${sub('Q')} = Q${sub(3)} ${MINUS} Q${sub(1)} ≈ ${fmt(dq)}.`}],
    chk:()=>D.Q3>D.Q1&&D.lo(i3)<=D.Q3+1e-9&&D.Q3<=D.hi(i3)+1e-9});
});

/* ===================== Phần III: trả lời ngắn ===================== */
/* Chương III, mức Hiểu */
TLN12('t12mx-10-mean',3,'TH',[10],r=>{
  const D=grp12(r),m=rr2(D.mean);
  return{kind:'tln',stem:`${gStem(D)}Tính số trung bình của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).`,ans:m,unit:'',sol:meanSol(D),
    chk:()=>{const n=D.f.reduce((a,b)=>a+b,0);return Math.abs(D.f.reduce((a,x,i)=>a+x*(D.lo(i)+D.h/2),0)/n-D.mean)<1e-9}};
});
TLN12('t12mx-10-sums',3,'TH',[10],r=>{
  const N=r.pick([20,25,30,40,50]),mu=r.int(8,40),sd=r.chance(.5),s=r.int(2,6),V=sd?s*s:r.int(3,30),S1=N*mu,S2=N*(V+mu*mu);
  const c=i=>`${I('n')}${sub(i)}${I('c')}${sub(i)}`,c2=i=>`${c(i)}${sup(2)}`;
  return{kind:'tln',stem:`Một mẫu số liệu ghép nhóm có cỡ mẫu ${I('n')} = ${N}, gồm ${I('k')} nhóm với giá trị đại diện ${I('c')}${sub(1)}, ${I('c')}${sub(2)}, …, ${I('c')}${sub('k')} và tần số tương ứng ${I('n')}${sub(1)}, ${I('n')}${sub(2)}, …, ${I('n')}${sub('k')}. Biết ${c(1)} + ${c(2)} + … + ${c('k')} = ${S1} và ${c2(1)} + ${c2(2)} + … + ${c2('k')} = ${S2}. Tính ${sd?'độ lệch chuẩn':'phương sai'} của mẫu số liệu.`,ans:sd?s:V,unit:'',
    sol:`x̄ = ${fr(S1,N)} = ${mu}; s² = ${fr(S2,N)} ${MINUS} ${mu}² = ${S2/N} ${MINUS} ${mu*mu} = ${V}${sd?`; s = ${rt(V)} = ${s}`:''}.`,chk:()=>S2/N-(S1/N)**2===V&&(!sd||s*s===V)};
});
/* Chương II, vận dụng, bối cảnh thực tế (mô hình hoá) */
TLNM12('t12mx-8-drone',2,'VD',[8],r=>{
  for(;;){
    const v=[r.nz(-4,4),r.nz(-4,4),r.int(1,3)],A=[r.int(-40,40),r.int(-40,40),r.int(5,30)],T=r.int(4,10),B=vadd(A,vmul(v,T)),t=T+r.int(2,12),H=A[2]+t*v[2];
    if(H>150)continue;
    return{kind:'tln',stem:`Trong ${XYZ12L} (đơn vị: mét), mặt phẳng (${I('Oxy')}) là mặt đất, trục ${I('Oz')} hướng thẳng đứng lên trên. Một flycam bay thẳng với vận tốc không đổi từ điểm ${I('A')}${tup(A)} đến điểm ${I('B')}${tup(B)} hết ${T} giây. Nếu flycam giữ nguyên hướng bay và vận tốc thì sau bao nhiêu giây kể từ khi rời ${I('A')}, flycam ở độ cao ${H} m so với mặt đất?`,ans:t,unit:'giây',
      sol:`Mỗi giây flycam di chuyển theo vectơ ${fr(1,T)}${vh('A','B')} = ${tup(v)}, nên sau ${I('t')} giây flycam ở (${sg(A[0])} + ${v[0]<0?'('+sg(v[0])+')':v[0]}${I('t')}; ${sg(A[1])} + ${v[1]<0?'('+sg(v[1])+')':v[1]}${I('t')}; ${A[2]} + ${v[2]}${I('t')}). Độ cao ${H} m ⟺ ${A[2]} + ${v[2]}${I('t')} = ${H} ⟺ ${I('t')} = ${t}.`,chk:()=>A[2]+t*(B[2]-A[2])/T===H};
  }
},{sec:B8});
TLNM12('t12mx-8-work',2,'VD',[8],r=>{
  for(;;){
    const [p,q,s,d]=r.pick(QUAD12L.filter(v=>v[3]<=9)),u=r.shuffle([p,q,s]).map((x,i)=>i<2?x*r.sign():x),k=r.pick([5,10,20]);
    const A=[r.int(-5,5),r.int(-5,5),r.int(0,3)],dl=[r.nz(-6,6),r.nz(-6,6),r.int(0,3)],B=vadd(A,dl),F=vmul(u,k),W=vdot(F,dl);
    if(W<=0||W>2000)continue;
    return{kind:'tln',stem:`Trong ${XYZ12L} (đơn vị độ dài: mét), một robot kéo một kiện hàng di chuyển thẳng từ điểm ${I('A')}${tup(A)} đến điểm ${I('B')}${tup(B)} bằng một lực ${vc(I('F'))} có độ lớn ${d*k} N, cùng hướng với vectơ ${vc(I('u'))} = ${tup(u)}. Tính công sinh ra bởi lực ${vc(I('F'))} (đơn vị: J), biết công ${I('W')} = ${vc(I('F'))}·${vh('A','B')}.`,ans:W,unit:'J',
      sol:`|${vc(I('u'))}| = ${rt(u.map(sq12l).join(' + '))} = ${d} nên ${vc(I('F'))} = ${fr(d*k,d)}${vc(I('u'))} = ${tup(F)}. ${vh('A','B')} = ${tup(dl)}. Công: ${vc(I('F'))}·${vh('A','B')} = ${F.map((x,i)=>`${x<0?'('+sg(x)+')':x}·${dl[i]<0?'('+sg(dl[i])+')':dl[i]}`).join(' + ')} = ${W} (J).`,chk:()=>vlen2(u)===d*d&&vdot(vmul(u,d*k/d),vsub(B,A))===W};
  }
},{sec:B8});
TLNM12('t12mx-7-cable',2,'VD',[7],r=>{
  for(;;){
    const a=r.pick([100,105,110]),b=r.pick([64,68,70,75]),H=r.pick([30,35,40]),C=[r.int(20,a-20),r.int(15,b-15),r.int(12,H-8)];
    const P=[[0,0,H],[a,0,H],[a,b,H],[0,b,H]],S=P.reduce((s,p)=>s+Math.sqrt(vlen2(vsub(p,C))),0),R=Math.round(S);
    if(Math.abs(S-R)>0.4)continue;
    return{kind:'tln',stem:`Một sân bóng hình chữ nhật dài ${a} m, rộng ${b} m. Ở bốn góc sân có bốn cột thẳng đứng cao ${H} m. Một camera được treo bằng bốn sợi cáp căng thẳng nối camera với đỉnh của bốn cột. Chọn ${XYZ12L} có gốc ${I('O')} tại chân một cột, mặt phẳng (${I('Oxy')}) là mặt sân, các tia ${I('Ox')}, ${I('Oy')} chứa hai cạnh sân, tia ${I('Oz')} hướng lên trên (đơn vị: mét). Tại một thời điểm, camera ở vị trí ${I('C')}${tup(C)}. Tính tổng độ dài bốn sợi cáp khi đó (đơn vị: mét, làm tròn đến hàng đơn vị).`,ans:R,unit:'m',
      sol:`Đỉnh bốn cột: ${P.map(p=>tup(p)).join(', ')}. Độ dài bốn sợi cáp: ${P.map(p=>{const w=vsub(p,C);return rt(w.map(sq12l).join(' + '))}).join(' + ')} ≈ ${P.map(p=>fmt(Math.round(Math.sqrt(vlen2(vsub(p,C)))*100)/100)).join(' + ')} ≈ ${R} (m).`,chk:()=>Math.abs(P.reduce((s,p)=>s+Math.hypot(...vsub(p,C)),0)-R)<0.5};
  }
});
