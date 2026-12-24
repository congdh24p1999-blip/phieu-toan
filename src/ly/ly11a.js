/* ================================================================
   Vật lí 11, Chương I. Dao động (Bài 1 – 7)
   ================================================================ */
const A_=I('A'),T_=I('T'),F_=I('f'),X_=I('x'),V_=I('v'),t_=I('t'),K_=I('k'),M_=I('m'),G_=I('g'),L_=I('l'),W_=I('W');
const Wd=W_+sub('đ'),Wt=W_+sub('t'),VM=V_+sub('max'),AM=I('a')+sub('max');
const VAT=['Một vật','Một chất điểm','Một vật nhỏ'];
/* đồ thị li độ – thời gian: pha ban đầu p (đơn vị π), chu kì T, biên độ A, số chu kì n */
const dtLiDo=(A,T,p,n,o={})=>doThi({f:t=>A*Math.cos(2*Math.PI*t/T+p*Math.PI),tm:n*T*1.04,xm:n*T,ym:A,nx:'t (s)',ny:o.ny||'x (cm)',
  ty:[[A,so(A)],[0,'0'],[-A,so(-A)]],tx:(o.tx||[T/2,T]).map(v=>[v,so(v)]),h:o.h});

/* ---------------- Bài 1. Dao động điều hoà ---------------- */
LT(1,'lt','NB','dao động cơ và dao động điều hoà',[
  ['Dao động cơ là chuyển động qua lại của vật quanh một vị trí cân bằng xác định.','Dao động cơ là chuyển động thẳng đều của vật quanh một vị trí cân bằng xác định.','Dao động cơ là chuyển động có giới hạn trong không gian, lặp đi lặp lại quanh một vị trí cân bằng xác định.'],
  ['Dao động tuần hoàn là dao động mà sau những khoảng thời gian bằng nhau, vật trở lại vị trí cũ theo hướng cũ.','Dao động tuần hoàn là dao động mà vật chỉ trở lại vị trí cũ đúng một lần.','Sau mỗi khoảng thời gian bằng nhau (một chu kì), vật dao động tuần hoàn trở lại vị trí cũ theo hướng cũ.'],
  ['Dao động điều hoà là dao động tuần hoàn mà li độ của vật là một hàm côsin (hay sin) của thời gian.','Dao động điều hoà là dao động mà li độ của vật là một hàm bậc nhất của thời gian.','Trong dao động điều hoà: x = Acos(ωt + φ), li độ là hàm côsin (hay sin) của thời gian.'],
  ['Biên độ dao động là độ dịch chuyển cực đại của vật tính từ vị trí cân bằng.','Biên độ dao động là khoảng cách giữa hai vị trí biên.','Biên độ A là độ lớn cực đại của li độ; khoảng cách giữa hai vị trí biên bằng 2A.'],
  ['Li độ là độ dịch chuyển của vật tính từ vị trí cân bằng, có thể dương, âm hoặc bằng 0.','Li độ là quãng đường vật đi được nên luôn dương.','Li độ là toạ độ của vật với gốc toạ độ ở vị trí cân bằng nên có thể dương, âm hoặc bằng 0.'],
  ['Pha ban đầu cho biết trạng thái của vật dao động tại thời điểm ban đầu.','Pha ban đầu cho biết quãng đường vật đi được trong một chu kì.','Pha ban đầu φ là pha của dao động tại t = 0, cho biết vị trí và chiều chuyển động của vật lúc đó.'],
  ['Đồ thị li độ – thời gian của vật dao động điều hoà là một đường hình sin.','Đồ thị li độ – thời gian của vật dao động điều hoà là một đoạn thẳng.','Li độ là hàm côsin (hay sin) của thời gian nên đồ thị x – t là đường hình sin.'],
  ['Dao động tự do là dao động của hệ chỉ xảy ra dưới tác dụng của nội lực.','Dao động tự do là dao động của hệ chịu tác dụng của ngoại lực biến thiên tuần hoàn.','Dao động tự do (dao động riêng) xảy ra dưới tác dụng chỉ của nội lực; dao động dưới tác dụng của ngoại lực tuần hoàn là dao động cưỡng bức.']]);
HD(1,{
  vd:['NB','Chuyển động nào sau đây <b>không</b> phải là dao động cơ?','Chuyển động của ô tô trên một đoạn đường thẳng.',['Chuyển động của quả lắc đồng hồ.','Chuyển động của dây đàn ghita sau khi gảy.','Chuyển động của chiếc phao bập bềnh tại chỗ trên mặt nước gợn sóng.','Chuyển động đung đưa của chiếc xích đu.','Chuyển động của pít-tông trong xi lanh khi động cơ chạy đều.'],'Ô tô chạy trên đoạn đường thẳng không chuyển động qua lại quanh một vị trí cân bằng nên không phải là dao động cơ.'],
  pt:['NB',`Phương trình li độ của một vật dao động điều hoà có dạng ${X_} = ${A_}cos(${OM}${t_} + ${PH}) với ${A_} > 0, ${OM} > 0. Đại lượng ${OM}${t_} + ${PH} được gọi là`,'pha của dao động tại thời điểm t.',['pha ban đầu của dao động.','biên độ của dao động.','li độ của dao động.','chu kì của dao động.','tần số của dao động.'],'ωt + φ là pha của dao động tại thời điểm t; φ là pha ban đầu (pha tại t = 0).'],
  vtcb:['NB','Vị trí cân bằng của một vật dao động cơ là vị trí mà tại đó','vật đứng yên khi chưa dao động.',['vật có li độ cực đại.','vật luôn dừng lại trong khi dao động.','vật đổi chiều chuyển động.','vật có tốc độ bằng 0 trong khi dao động.'],'Vị trí cân bằng là vị trí đứng yên của vật khi chưa dao động. Khi dao động, vật đi qua vị trí này với tốc độ lớn nhất.']
});
NX(1,{
  phi:['NB',r=>{const A=r.int(2,12),k=r.pick([1,2,4,5,8,10]),p=r.pick(PHA.filter(p=>p[0]&&p[1]>1));
    return{q:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s. Pha ban đầu của dao động là`,a:`${kpi(phv(p))} rad`,w:r.shuffle([`${kpi(-phv(p))} rad`,`${kpi(k)} rad`,`${so(A)} rad`,`${kpi(phv(p)/2)} rad`]),s:`So sánh với x = Acos(ωt + φ) ta có φ = ${kpi(phv(p))} rad.`}}],
  pha:['TH',r=>{const A=r.int(2,12),k=r.pick([2,4]),p=r.pick([[1,3],[1,6],[1,4],[1,2]]),t=r.pick([1,2,3]),v=k*t+phv(p);
    return{q:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s. Pha của dao động tại thời điểm ${t_} = ${t} s là`,a:`${kpi(v)} rad`,w:[`${kpi(k*t)} rad`,`${kpi(phv(p))} rad`,`${kpi(k*t-phv(p))} rad`,`${kpi(k+phv(p)+(t===1?1:0))} rad`],s:`Pha tại t = ${t} s: ${kpi(k)}·${t} + ${kpi(phv(p))} = ${kpi(v)} rad.`}}],
  tt0:['TH',r=>{const A=r.int(3,10),k=r.pick([2,4,5]);
    const [p,a]=r.pick([[[0,1],'ở vị trí biên dương.'],[[1,1],'ở vị trí biên âm.'],[[1,2],'qua vị trí cân bằng theo chiều âm.'],[[-1,2],'qua vị trí cân bằng theo chiều dương.']]);
    return{q:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s. Tại thời điểm ${t_} = 0, vật`,a,w:['ở vị trí biên dương.','ở vị trí biên âm.','qua vị trí cân bằng theo chiều âm.','qua vị trí cân bằng theo chiều dương.'].filter(x=>x!==a),
      s:`Tại t = 0: x = ${A}cos(${kpi(phv(p))}) = ${so(A*cosPi(phv(p)))} cm${p[1]===2?`; ngay sau đó li độ ${phv(p)>0?'giảm':'tăng'} nên vật đi theo chiều ${phv(p)>0?'âm':'dương'}`:''}. Vậy vật ${a}`}}]
});
BT(1,{
  bd:['NB',r=>{const A=r.pick([2,3,4,5,6,8,10,12]),k=r.pick([2,3,4,5,8,10]),p=r.pick(PHA);
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,h:'biên độ dao động của vật',a:A,u:'cm',w:[2*A,A/2,k,A+2],s:`So sánh với x = Acos(ωt + φ) ta có A = ${A} cm.`}}],
  qd:['NB',r=>{const L=r.pick([6,8,10,12,14,16,18,20,24,30]);
    return{d:`${r.pick(VAT)} dao động điều hoà trên một đoạn thẳng dài ${L} cm (khoảng cách giữa hai vị trí biên).`,h:'biên độ dao động của vật',a:L/2,u:'cm',w:[L,L/4,2*L],s:`Khoảng cách giữa hai vị trí biên bằng 2A = ${L} cm nên A = ${so(L/2)} cm.`}}],
  xt:['TH',r=>{const A=r.pick([4,6,8,10,12]),k=r.pick([1,2,4,5]);for(;;){const p=r.pick(PHA.filter(p=>[1,2,3].includes(p[1]))),t=r.pick([.25,.5,1,1.5,2]),v=k*t+phv(p),x=A*cosPi(v);if(!gan(2*x/A,Math.round(2*x/A))||Math.abs(x)<.1)continue;const X=Math.round(x*2)/2;
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,h:`li độ của vật tại thời điểm ${t_} = ${so(t)} s`,a:X,u:'cm',am:true,w:[-X,A,-A,X>0?A/2:-A/2,X===A||X===-A?A/2:2*X],s:`Thay t = ${so(t)} s: x = ${A}cos(${kpi(v)}) = ${so(X)} cm.`,k:()=>gan(X,A*Math.cos((k*t+phv(p))*Math.PI),1e-6)}}}],
  x0:['TH',r=>{const A=r.pick([4,6,8,10,12,20]),k=r.pick([2,4,5,10]),p=r.pick([[1,3],[-1,3],[2,3],[-2,3],[1,1]]),X=Math.round(A*cosPi(phv(p))*10)/10;
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,h:`li độ của vật tại thời điểm ban đầu (${t_} = 0)`,a:X,u:'cm',am:true,w:[-X,A,0,-A,X/2],s:`Tại t = 0: x = ${A}cos(${kpi(phv(p))}) = ${so(X)} cm.`}}],
  dt:['NB',r=>{const A=r.pick([2,3,4,5,6,8,10]),T=r.pick([.4,.8,1,2,4]);
    return{d:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,r.pick([0,-.5,.5]),1.5)}`,h:'biên độ dao động của vật',a:A,u:'cm',w:[2*A,A/2,T],s:`Từ đồ thị, li độ cực đại của vật là ${A} cm nên biên độ A = ${A} cm.`}}]
});
DB(1,{
  dpt:['NB',r=>{const A=r.pick([4,5,6,8,10]),k=r.pick([2,4,5,10]),p=r.pick([[1,3],[-1,3],[2,3],[-2,3]]),x0=A*cosPi(phv(p));
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,i:[
      [`Biên độ dao động của vật là ${A} cm.`,`Biên độ dao động của vật là ${2*A} cm.`,`A = ${A} cm.`],
      [`Pha ban đầu của dao động là ${kpi(phv(p))} rad.`,`Pha ban đầu của dao động là ${kpi(k)} rad.`,`φ = ${kpi(phv(p))} rad.`],
      [`Khoảng cách giữa hai vị trí biên là ${2*A} cm.`,`Khoảng cách giữa hai vị trí biên là ${A} cm.`,`Khoảng cách giữa hai vị trí biên bằng 2A = ${2*A} cm.`],
      [`Tại ${t_} = 0, li độ của vật là ${so(x0)} cm.`,`Tại ${t_} = 0, li độ của vật là ${so(-x0)} cm.`,`x = ${A}cos(${kpi(phv(p))}) = ${so(x0)} cm.`]],k:()=>gan(Math.abs(x0),A/2)}}]
});
TA(1,{
  td:['TH',r=>{const A=r.pick([4,6,8,10]),k=r.pick([2,4]),p=r.pick([[1,3],[-1,3],[2,3],[-2,3]]),x0=A*cosPi(phv(p)),t=r.pick([.25,.5]),x1=A*cosPi(k*t+phv(p)),X=lam(x1,1);
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,p:[
      ['Xác định biên độ, pha ban đầu và li độ của vật tại thời điểm ban đầu.',[[`A = ${A} cm; φ = ${kpi(phv(p))} rad`,.25],[`Tại t = 0: x = ${A}cos(${kpi(phv(p))}) = ${so(x0)} cm`,.25]]],
      [`Tính li độ của vật tại thời điểm ${t_} = ${so(t)} s.`,[[`Pha tại t = ${so(t)} s: ${kpi(k*t)}${cong(p)} = ${kpi(k*t+phv(p))} rad`,.25],[`x = ${A}cos(${kpi(k*t+phv(p))}) ${gan(X,x1)?'=':'≈'} ${so(X)} cm`,.25]]]]}}]
});

/* ---------------- Bài 2. Mô tả dao động điều hoà ---------------- */
LT(2,'lt','NB','các đại lượng đặc trưng của dao động điều hoà',[
  ['Chu kì là khoảng thời gian để vật thực hiện được một dao động.','Chu kì là số dao động vật thực hiện được trong một giây.','Chu kì T là thời gian thực hiện một dao động; số dao động trong một giây là tần số f.'],
  ['Tần số là số dao động vật thực hiện được trong một giây.','Tần số là thời gian để vật đi từ biên này đến biên kia.','Tần số f là số dao động thực hiện trong một giây, đơn vị héc (Hz).'],
  ['Tần số góc có đơn vị là rad/s.','Tần số góc có đơn vị là Hz.','Tần số góc ω = 2π/T, đơn vị rad/s; Hz là đơn vị của tần số.'],
  ['Tần số bằng nghịch đảo của chu kì.','Tần số tỉ lệ thuận với chu kì.','f = 1/T.'],
  ['Trong một chu kì, vật dao động điều hoà đi được quãng đường bằng bốn lần biên độ.','Trong một chu kì, vật dao động điều hoà đi được quãng đường bằng hai lần biên độ.','Trong một chu kì vật đi được quãng đường s = 4A.'],
  ['Chu kì và tần số của một vật dao động điều hoà không thay đổi theo thời gian.','Chu kì của một vật dao động điều hoà biến thiên theo hàm sin của thời gian.','Với một dao động điều hoà xác định, A, T, f, ω là các hằng số.'],
  ['Hai dao động cùng chu kì có độ lệch pha không đổi theo thời gian.','Hai dao động cùng chu kì có độ lệch pha tăng đều theo thời gian.','Cùng chu kì thì cùng ω nên Δφ = φ₁ − φ₂ không đổi.'],
  ['Hai dao động điều hoà cùng chu kì luôn đạt li độ cực đại cùng một lúc là hai dao động cùng pha.','Hai dao động điều hoà cùng chu kì luôn đạt li độ cực đại cùng một lúc là hai dao động ngược pha.','Hai dao động cùng pha thì đạt li độ cực đại, cực tiểu và qua vị trí cân bằng theo cùng một chiều ở cùng thời điểm.']]);
HD(2,{
  ct:['NB',`Công thức liên hệ giữa tần số góc ${OM}, chu kì ${T_} và tần số ${F_} của dao động điều hoà là`,`${OM} = ${fr('2π',T_)} = 2π${F_}.`,[`${OM} = 2π${T_} = ${fr('2π',F_)}.`,`${OM} = ${fr(T_,'2π')} = ${fr('1','2π'+F_)}.`,`${OM} = ${fr('π',T_)} = π${F_}.`,`${OM} = 2π${T_} = 2π${F_}.`],'ω = 2π/T, mà f = 1/T nên ω = 2πf.'],
  np:['TH','Hai vật dao động điều hoà cùng chu kì, ngược pha nhau. Khi vật thứ nhất ở vị trí biên dương thì vật thứ hai ở','vị trí biên âm.',['vị trí biên dương.','vị trí cân bằng và đang đi theo chiều dương.','vị trí cân bằng và đang đi theo chiều âm.','trung điểm của vị trí cân bằng và biên dương.'],'Hai dao động ngược pha (lệch pha nhau π) có li độ luôn trái dấu: vật này ở biên dương thì vật kia ở biên âm.']
});
NX(2,{
  w:['NB',r=>{const T=r.pick([.2,.25,.4,.5,1,2,4]);return{q:`${r.pick(VAT)} dao động điều hoà với chu kì ${so(T)} s. Tần số góc của dao động là`,a:`${kpi(2/T)} rad/s`,w:r.shuffle([`${kpi(1/T)} rad/s`,`${kpi(4/T)} rad/s`,`${kpi(8/T)} rad/s`,`${kpi(6/T)} rad/s`]),s:`ω = 2π/T = 2π/${so(T)} = ${kpi(2/T)} rad/s.`}}],
  lp:['TH',r=>{const A1=r.int(3,6),A2=r.int(7,10),k=r.pick([2,4,5]);
    const [p1,p2,d]=r.pick([[[1,2],[1,6],1/3],[[2,3],[1,6],1/2],[[1,2],[1,3],1/6],[[3,4],[1,4],1/2],[[1,3],[-1,3],2/3],[[1,6],[-1,6],1/3]]);
    return{q:`Hai vật dao động điều hoà có phương trình lần lượt là ${I('x')}${sub(1)} = ${cosn(A1,k,p1)} (cm) và ${I('x')}${sub(2)} = ${cosn(A2,k,p2)} (cm). Phát biểu nào sau đây đúng?`,a:`Dao động thứ nhất sớm pha ${kpi(d)} so với dao động thứ hai.`,
      w:[`Dao động thứ nhất trễ pha ${kpi(d)} so với dao động thứ hai.`,'Hai dao động cùng pha.','Hai dao động ngược pha.'],s:`Δφ = φ₁ − φ₂ = ${kpi(phv(p1))} − ${phv(p2)<0?`(${kpi(phv(p2))})`:kpi(phv(p2))} = ${kpi(d)} > 0 nên dao động thứ nhất sớm pha ${kpi(d)} so với dao động thứ hai.`,k:()=>gan(phv(p1)-phv(p2),d)}}],
  vpt:['VD',r=>{const A=r.pick([4,5,6,8,10]),T=r.pick([.4,.5,1,2]);
    const [tt,p]=r.pick([['vật ở vị trí biên dương',[0,1]],['vật ở vị trí biên âm',[1,1]],['vật qua vị trí cân bằng theo chiều dương',[-1,2]],['vật qua vị trí cân bằng theo chiều âm',[1,2]]]);
    const k=2/T,P=[[0,1],[1,1],[-1,2],[1,2]].filter(q=>phv(q)!==phv(p)),f=(k,q)=>ptr(A,k,q)+'.';
    return{q:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm, chu kì ${so(T)} s. Tại thời điểm ${t_} = 0, ${tt}. Phương trình dao động của vật là`,a:f(k,p),w:r.shuffle([f(k,P[0]),f(k,P[1]),f(k,P[2]),f(k/2,p)]),s:`ω = 2π/T = ${kpi(k)} rad/s. Tại t = 0, ${tt} nên φ = ${kpi(phv(p))} rad. Vậy ${ptr(A,k,p)}.`}}],
  dtpt:['VD',r=>{const A=r.pick([2,4,5,6,8]),T=r.pick([.4,.8,1,2]),p=r.pick([[0,1],[1,1],[-1,2],[1,2]]),k=2/T,O=[[0,1],[1,1],[-1,2],[1,2]].filter(q=>phv(q)!==phv(p)),f=(k,q)=>ptr(A,k,q)+'.';
    return{q:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,phv(p),1.5)}Phương trình dao động của vật là`,a:f(k,p),w:r.shuffle([f(k,O[0]),f(k,O[1]),f(k,O[2]),f(k/2,p)]),s:`Từ đồ thị: A = ${A} cm, T = ${so(T)} s nên ω = 2π/T = ${kpi(k)} rad/s. Tại t = 0 vật ${phv(p)===0?'ở biên dương':phv(p)===1?'ở biên âm':phv(p)<0?'qua vị trí cân bằng theo chiều dương':'qua vị trí cân bằng theo chiều âm'} nên φ = ${kpi(phv(p))} rad.`}}]
});
BT(2,{
  T:['NB',r=>{const n=r.pick([10,20,30,40,50]),T=r.pick([.2,.4,.5,.8,1.2,1.5,2,2.5]);return{d:`${r.pick(VAT)} dao động điều hoà thực hiện được ${n} dao động trong ${so(n*T)} s.`,h:'chu kì dao động của vật',a:T,u:'s',w:[1/T,2*T,T/2],s:`T = Δt/N = ${so(n*T)}/${n} = ${so(T)} s.`,k:()=>gan(n*T/n,T)}}],
  f:['NB',r=>{const f=r.pick([2,2.5,4,5,8,10,.5]),t=r.pick([10,20,30,60]);return{d:`Trong ${t} s, một vật dao động điều hoà thực hiện được ${so(f*t)} dao động.`,h:'tần số dao động của vật',a:f,u:'Hz',w:[1/f,2*f,t/2,f*t],s:`f = N/Δt = ${so(f*t)}/${t} = ${so(f)} Hz.`}}],
  Tpt:['NB',r=>{const A=r.int(2,10),k=r.pick([1,2,4,5,8,10,20]),p=r.pick(PHA);return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,h:'chu kì dao động của vật',a:2/k,u:'s',w:[k/2,k,1/k,4/k],s:`ω = ${kpi(k)} rad/s nên T = 2π/ω = ${so(2/k)} s.`}}],
  fpt:['NB',r=>{const A=r.int(2,10),k=r.pick([1,2,3,4,5,6,8,10,20]),p=r.pick(PHA);return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,h:'tần số dao động của vật',a:k/2,u:'Hz',w:[2/k,k,2*k,k/4],s:`ω = ${kpi(k)} rad/s nên f = ω/(2π) = ${so(k/2)} Hz.`}}],
  s:['TH',r=>{const A=r.pick([3,4,5,6,8,10]),T=r.pick([.4,.5,1,2]),n=r.pick([2,3,4,5,10]);return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và chu kì ${so(T)} s.`,h:`quãng đường vật đi được trong ${so(n*T)} s`,a:4*A*n,u:'cm',w:[2*A*n,A*n,4*A,8*A*n],s:`${so(n*T)} s = ${n}T. Trong mỗi chu kì vật đi được 4A nên s = ${n}·4·${A} = ${4*A*n} cm.`}}],
  dtT:['TH',r=>{const A=r.pick([2,4,5,6,8]),T=r.pick([.4,.8,1.2,1.6,2,4]);return{d:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,0,1.5,{tx:[T/2]})}`,h:'chu kì dao động của vật',a:T,u:'s',w:[T/2,2*T,T/4],s:`Từ đồ thị, thời gian đi từ biên dương đến biên âm là T/2 = ${so(T/2)} s nên T = ${so(T)} s.`}}],
  bien:['TH',r=>{const t=r.pick([.2,.25,.4,.5,.6,1,1.5]);return{d:`${r.pick(VAT)} dao động điều hoà. Thời gian ngắn nhất để vật đi từ vị trí biên này đến vị trí biên kia là ${so(t)} s.`,h:'chu kì dao động của vật',a:2*t,u:'s',w:[t,4*t,t/2],s:`Thời gian đi từ biên này đến biên kia bằng T/2 = ${so(t)} s nên T = ${so(2*t)} s.`}}],
  dlp:['VD',r=>{const T=r.pick([1.2,2.4,3.6,6]),n=r.pick([4,6,12,3]),dt=T/n;return{d:`Hai vật dao động điều hoà cùng chu kì ${so(T)} s. Khoảng thời gian ngắn nhất giữa hai lần liên tiếp hai vật lần lượt đi qua vị trí cân bằng theo chiều dương là ${so(dt)} s.`,h:'độ lớn độ lệch pha giữa hai dao động',a:360/n,u:'°',w:[180/n,720/n,90/n],s:`Δφ = 360°·Δt/T = 360°·${so(dt)}/${so(T)} = ${360/n}°.`}}]
});
DB(2,{
  dpt:['TH',r=>{const A=r.pick([4,5,6,8,10]),k=r.pick([2,4,5,10]),p=r.pick([[1,2],[-1,2]]),T=2/k,n=r.pick([2,3,5]);
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,k,p)}, ${t_} tính bằng s.`,i:[
      [`Chu kì dao động của vật là ${so(T)} s.`,`Chu kì dao động của vật là ${so(2*T)} s.`,`T = 2π/ω = 2π/(${kpi(k)}) = ${so(T)} s.`],
      [`Trong mỗi giây vật thực hiện được ${so(k/2)} dao động.`,`Trong mỗi giây vật thực hiện được ${so(k)} dao động.`,`f = 1/T = ${so(k/2)} Hz.`],
      [`Tại thời điểm ban đầu, vật qua vị trí cân bằng theo chiều ${phv(p)>0?'âm':'dương'}.`,`Tại thời điểm ban đầu, vật qua vị trí cân bằng theo chiều ${phv(p)>0?'dương':'âm'}.`,`φ = ${kpi(phv(p))}: tại t = 0, x = 0 và vật chuyển động theo chiều ${phv(p)>0?'âm':'dương'}.`],
      [`Quãng đường vật đi được trong ${so(n*T)} s là ${4*A*n} cm.`,`Quãng đường vật đi được trong ${so(n*T)} s là ${2*A*n} cm.`,`${so(n*T)} s = ${n}T nên s = ${n}·4A = ${4*A*n} cm.`]]}}],
  ddt:['TH',r=>{const A=r.pick([2,4,5,6,8]),T=r.pick([.4,.8,1,2,4]),p=r.pick([0,1]);
    return{d:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,p,1.5)}`,i:[
      [`Biên độ dao động của vật là ${A} cm.`,`Biên độ dao động của vật là ${2*A} cm.`,`Li độ cực đại đọc trên đồ thị là ${A} cm.`],
      [`Tần số dao động của vật là ${so(1/T)} Hz.`,`Tần số dao động của vật là ${so(2/T)} Hz.`,`T = ${so(T)} s nên f = 1/T = ${so(1/T)} Hz.`],
      [`Tại ${t_} = 0, vật ở vị trí biên ${p?'âm':'dương'}.`,`Tại ${t_} = 0, vật ở vị trí cân bằng.`,`Tại t = 0, x = ${so(p?-A:A)} cm.`],
      [`Tại ${t_} = ${so(T/2)} s, li độ của vật là ${so(p?A:-A)} cm.`,`Tại ${t_} = ${so(T/2)} s, li độ của vật là ${so(p?-A:A)} cm.`,`Sau nửa chu kì, vật ở vị trí biên đối diện: x = ${so(p?A:-A)} cm.`]]}}]
});
TA(2,{
  ptdt:['TH',r=>{const A=r.pick([4,5,6,8,10]),n=r.pick([10,20,40]),T=r.pick([.4,.5,1,2]),k=2/T,[tt,p]=r.pick([['vật ở vị trí biên dương',[0,1]],['vật qua vị trí cân bằng theo chiều dương',[-1,2]],['vật qua vị trí cân bằng theo chiều âm',[1,2]]]);
    return{d:`${r.pick(VAT)} dao động điều hoà trên đoạn thẳng dài ${2*A} cm, thực hiện được ${n} dao động trong ${so(n*T)} s.`,p:[
      ['Tính biên độ, chu kì và tần số góc của dao động.',[[`A = ${2*A}/2 = ${A} cm; T = ${so(n*T)}/${n} = ${so(T)} s`,.25],[`ω = 2π/T = ${kpi(k)} rad/s`,.25]]],
      [`Chọn gốc thời gian lúc ${tt}. Viết phương trình dao động của vật.`,[[`Tại t = 0, ${tt} nên φ = ${kpi(phv(p))} rad`,.25],[`Phương trình: ${ptr(A,k,p)}`,.25]]]]}}],
  dtvd:['VD',r=>{const A=r.pick([4,6,8,10]),T=r.pick([.4,.8,1,2]),k=2/T,p=r.pick([[-1,2],[1,2]]),n=r.pick([2.5,3.5,4.5]);
    return{d:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,phv(p),1.5)}`,p:[
      ['Từ đồ thị, xác định biên độ, chu kì và viết phương trình dao động của vật.',[[`A = ${A} cm; T = ${so(T)} s, suy ra ω = ${kpi(k)} rad/s`,.25],[`Tại t = 0 vật qua vị trí cân bằng theo chiều ${phv(p)<0?'dương':'âm'} nên φ = ${kpi(phv(p))} rad: ${ptr(A,k,p)}`,.25]]],
      [`Tính quãng đường vật đi được trong ${so(n*T)} s đầu tiên.`,[[`${so(n*T)} s = ${so(n)}T; mỗi nửa chu kì vật đi được 2A`,.25],[`s = ${2*n}·2A = ${2*n}·${2*A} = ${so(4*A*n)} cm`,.25]]]]}}]
});

/* ---------------- Bài 3. Vận tốc, gia tốc ---------------- */
LT(3,'lt','NB','vận tốc và gia tốc trong dao động điều hoà',[
  ['Khi đi qua vị trí cân bằng, vật có tốc độ cực đại.','Khi đi qua vị trí cân bằng, vật có tốc độ bằng 0.','Tại vị trí cân bằng, x = 0 nên |v| = ωA là lớn nhất.'],
  ['Tại vị trí biên, vận tốc của vật bằng 0.','Tại vị trí biên, vận tốc của vật có độ lớn cực đại.','Tại vị trí biên vật đổi chiều chuyển động nên v = 0.'],
  ['Gia tốc của vật luôn hướng về vị trí cân bằng.','Gia tốc của vật luôn hướng ra xa vị trí cân bằng.','a = −ω²x nên vectơ gia tốc luôn hướng về vị trí cân bằng.'],
  ['Gia tốc của vật có độ lớn tỉ lệ với độ lớn của li độ.','Gia tốc của vật có độ lớn tỉ lệ nghịch với độ lớn của li độ.','|a| = ω²|x|.'],
  ['Tại vị trí biên, gia tốc của vật có độ lớn cực đại.','Tại vị trí biên, gia tốc của vật bằng 0.','|a| = ω²|x| lớn nhất khi |x| = A.'],
  ['Vận tốc biến thiên điều hoà cùng tần số với li độ.','Vận tốc biến thiên điều hoà với tần số gấp đôi tần số của li độ.','x, v, a đều biến thiên điều hoà cùng tần số góc ω.'],
  ['Khi vật đi từ vị trí biên về vị trí cân bằng, tốc độ của vật tăng dần.','Khi vật đi từ vị trí biên về vị trí cân bằng, tốc độ của vật giảm dần.','Vật đi về vị trí cân bằng thì tốc độ tăng từ 0 đến giá trị cực đại ωA.'],
  ['Tại vị trí cân bằng, gia tốc của vật bằng 0.','Tại vị trí cân bằng, gia tốc của vật có độ lớn cực đại.','x = 0 nên a = −ω²x = 0.']]);
HD(3,{
  hvm:['NB',`Một vật dao động điều hoà với biên độ ${A_}, tần số góc ${OM}. Tốc độ cực đại của vật là`,`${VM} = ${OM}${A_}.`,[`${VM} = ${OM}²${A_}.`,`${VM} = ${OM}${A_}².`,`${VM} = ${fr(A_,OM)}.`,`${VM} = ${fr(OM,A_)}.`],'Vận tốc v = −ωAsin(ωt + φ) nên tốc độ cực đại bằng ωA.'],
  ham:['NB',`Một vật dao động điều hoà với tần số góc ${OM}. Hệ thức liên hệ giữa gia tốc ${I('a')} và li độ ${X_} của vật là`,`${I('a')} = −${OM}²${X_}.`,[`${I('a')} = ${OM}²${X_}.`,`${I('a')} = −${OM}${X_}.`,`${I('a')} = −${OM}${X_}².`,`${I('a')} = ${OM}${X_}.`],'Gia tốc tỉ lệ và trái dấu với li độ: a = −ω²x.'],
  lpv:['TH','Trong dao động điều hoà, vận tốc biến thiên',`sớm pha ${fr('π','2')} so với li độ.`,['cùng pha với li độ.','ngược pha với li độ.',`trễ pha ${fr('π','2')} so với li độ.`,`sớm pha ${fr('π','4')} so với li độ.`],'v = ωAcos(ωt + φ + π/2) nên vận tốc sớm pha π/2 so với li độ.'],
  lpa:['TH','Trong dao động điều hoà, gia tốc biến thiên','ngược pha với li độ.',['cùng pha với li độ.','cùng pha với vận tốc.','ngược pha với vận tốc.',`trễ pha ${fr('π','2')} so với li độ.`],'a = −ω²x = ω²Acos(ωt + φ + π) nên gia tốc ngược pha với li độ.'],
  nd:['TH','Một vật dao động điều hoà đang chuyển động từ vị trí biên âm về vị trí cân bằng. Khi đó','vận tốc và gia tốc của vật đều có giá trị dương.',['vận tốc và gia tốc của vật đều có giá trị âm.','vận tốc của vật dương, gia tốc của vật âm.','vận tốc của vật âm, gia tốc của vật dương.'],'Vật đi theo chiều dương nên v > 0; li độ âm nên a = −ω²x > 0.']
});
NX(3,{
  ptv:['TH',r=>{const A=r.pick([2,3,4,5,6]),w=r.pick([2,4,5,10]),p=r.pick([[1,3],[1,6],[1,4]]),v=A*w,f=(V,fn,q)=>`${V_} = ${so(V)}${fn}(${w}${t_}${cong(q)}) (cm/s).`;
    return{q:`${r.pick(VAT)} dao động điều hoà theo phương trình ${X_} = ${A}cos(${w}${t_}${cong(p)}) (cm), ${t_} tính bằng s. Phương trình vận tốc của vật là`,a:f(-v,'sin',p),w:r.shuffle([f(v,'sin',p),f(-v,'cos',p),f(-A,'sin',p),f(-v*w,'sin',p)]),s:`v = −ωAsin(ωt + φ) = −${w}·${A}sin(${w}t${cong(p)}) = −${v}sin(${w}t${cong(p)}) (cm/s).`}}]
});
BT(3,{
  vm:['NB',r=>{const A=r.pick([2,3,4,5,6,8,10]),w=r.pick([2,4,5,8,10,20]);return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và tần số góc ${w} rad/s.`,h:'tốc độ cực đại của vật',a:A*w,u:'cm/s',w:[A*w*w,w/A,A*w/2,2*A*w],s:`v<sub>max</sub> = ωA = ${w}·${A} = ${A*w} cm/s.`}}],
  am:['NB',r=>{const A=r.pick([2,3,4,5,6,8,10]),w=r.pick([2,4,5,10]);return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và tần số góc ${w} rad/s.`,h:'độ lớn gia tốc cực đại của vật',a:A*w*w,u:'cm/s²',w:[A*w,A*A*w,2*A*w*w,A*w*w/2],s:`a<sub>max</sub> = ω²A = ${w}²·${A} = ${so(A*w*w)} cm/s².`}}],
  ax:['TH',r=>{const w=r.pick([2,4,5,10]),x=r.pick([-4,-3,-2,-1.5,2,3,4,1.5]);return{d:`${r.pick(VAT)} dao động điều hoà với tần số góc ${w} rad/s. Xét thời điểm vật có li độ ${so(x)} cm.`,h:'gia tốc của vật khi đó',a:-w*w*x,u:'cm/s²',am:true,w:[w*w*x,-w*x,w*x,-2*w*w*x],s:`a = −ω²x = −${w}²·(${so(x)}) = ${so(-w*w*x)} cm/s².`}}],
  vx:['TH',r=>{const [x,y,A]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13]]),w=r.pick([2,4,5,10]);return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và tần số góc ${w} rad/s.`,h:`tốc độ của vật khi qua vị trí có li độ ${x} cm`,a:w*y,u:'cm/s',w:[w*A,w*x,w*(A-x),w*w*y],s:`|v| = ω√(A² − x²) = ${w}√(${A}² − ${x}²) = ${w}·${y} = ${w*y} cm/s.`,k:()=>x*x+y*y===A*A}}],
  Avx:['VD',r=>{const [x,y,A]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13]]),w=r.pick([2,4,5,10]);return{d:`${r.pick(VAT)} dao động điều hoà với tần số góc ${w} rad/s. Khi vật có li độ ${x} cm thì tốc độ của vật là ${w*y} cm/s.`,h:'biên độ dao động của vật',a:A,u:'cm',w:[x+y,y,2*A,A+x],s:`A = √(x² + v²/ω²) = √(${x}² + (${w*y}/${w})²) = √(${x*x} + ${y*y}) = ${A} cm.`,k:()=>gan(Math.hypot(x,w*y/w),A)}}],
  wva:['VD',r=>{const A=r.pick([2,4,5,8,10]),w=r.pick([2,4,5,8,10]);return{d:`${r.pick(VAT)} dao động điều hoà có tốc độ cực đại ${A*w} cm/s và độ lớn gia tốc cực đại ${so(A*w*w)} cm/s².`,h:'biên độ dao động của vật',a:A,u:'cm',w:[w,A*w/2,2*A,A/2],s:`v<sub>max</sub> = ωA, a<sub>max</sub> = ω²A nên ω = a<sub>max</sub>/v<sub>max</sub> = ${w} rad/s và A = v<sub>max</sub>/ω = ${A} cm.`,k:()=>gan((A*w)**2/(A*w*w),A)}}]
});
DB(3,{
  d1:['TH',r=>{const A=r.pick([4,5,6,8,10]),w=r.pick([4,5,10,20]),p=r.pick([[1,3],[-1,3],[1,6]]);
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${X_} = ${A}cos(${w}${t_}${cong(p)}) (cm), ${t_} tính bằng s.`,i:[
      [`Tốc độ cực đại của vật là ${so(A*w)} cm/s.`,`Tốc độ cực đại của vật là ${so(A*w*w)} cm/s.`,`v<sub>max</sub> = ωA = ${w}·${A} = ${A*w} cm/s.`],
      [`Độ lớn gia tốc cực đại của vật là ${so(A*w*w/100)} m/s².`,`Độ lớn gia tốc cực đại của vật là ${so(A*w/100)} m/s².`,`a<sub>max</sub> = ω²A = ${w}²·${A} = ${so(A*w*w)} cm/s² = ${so(A*w*w/100)} m/s².`],
      ['Khi vật qua vị trí cân bằng, gia tốc của vật bằng 0.','Khi vật qua vị trí cân bằng, vận tốc của vật bằng 0.','Tại vị trí cân bằng x = 0 nên a = −ω²x = 0, còn tốc độ đạt cực đại.'],
      [`Khi vật có li độ ${so(A/2)} cm, gia tốc của vật là ${so(-w*w*A/2)} cm/s².`,`Khi vật có li độ ${so(A/2)} cm, gia tốc của vật là ${so(w*w*A/2)} cm/s².`,`a = −ω²x = −${w}²·${so(A/2)} = ${so(-w*w*A/2)} cm/s².`]]}}],
  d2:['VD',r=>{const [x,y,A]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10]]),w=r.pick([4,5,10]);
    return{d:`${r.pick(VAT)} dao động điều hoà với tần số góc ${w} rad/s. Tại thời điểm ${t_}${sub(1)}, vật có li độ ${x} cm và đang chuyển động theo chiều dương với tốc độ ${w*y} cm/s.`,i:[
      [`Biên độ dao động của vật là ${A} cm.`,`Biên độ dao động của vật là ${x+y} cm.`,`A = √(x² + v²/ω²) = √(${x}² + ${y}²) = ${A} cm.`],
      [`Tại thời điểm ${t_}${sub(1)}, vật đang chuyển động chậm dần.`,`Tại thời điểm ${t_}${sub(1)}, vật đang chuyển động nhanh dần.`,'Vật có li độ dương và đi theo chiều dương, tức là đang ra xa vị trí cân bằng nên tốc độ giảm.'],
      [`Tốc độ của vật khi qua vị trí cân bằng là ${w*A} cm/s.`,`Tốc độ của vật khi qua vị trí cân bằng là ${w*(x+y)} cm/s.`,`v<sub>max</sub> = ωA = ${w}·${A} = ${w*A} cm/s.`],
      [`Tại thời điểm ${t_}${sub(1)}, gia tốc của vật là ${so(-w*w*x)} cm/s².`,`Tại thời điểm ${t_}${sub(1)}, gia tốc của vật là ${so(w*w*x)} cm/s².`,`a = −ω²x = −${w}²·${x} = ${so(-w*w*x)} cm/s².`]]}}]
});
TA(3,{
  t1:['TH',r=>{const [x,y,A]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10]]),w=r.pick([4,5,10]);
    return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm, tần số góc ${w} rad/s.`,p:[
      ['Tính tốc độ cực đại và độ lớn gia tốc cực đại của vật.',[[`v<sub>max</sub> = ωA = ${w}·${A} = ${w*A} cm/s`,.25],[`a<sub>max</sub> = ω²A = ${w}²·${A} = ${so(w*w*A)} cm/s²`,.25]]],
      [`Tính tốc độ và gia tốc của vật khi vật có li độ ${x} cm.`,[[`|v| = ω√(A² − x²) = ${w}√(${A}² − ${x}²) = ${w*y} cm/s`,.25],[`a = −ω²x = −${w}²·${x} = ${so(-w*w*x)} cm/s²`,.25]]]]}}],
  t2:['VD',r=>{const [x,y,A]=r.pick([[3,4,5],[4,3,5],[6,8,10],[8,6,10]]),w=r.pick([4,5,10]);
    return{d:`${r.pick(VAT)} dao động điều hoà. Khi vật có li độ ${x} cm thì tốc độ là ${w*y} cm/s và gia tốc là ${so(-w*w*x)} cm/s².`,p:[
      ['Tính tần số góc của dao động.',[[`Từ a = −ω²x suy ra ω² = −a/x = ${w*w*x}/${x} = ${w*w}`,.25],[`ω = ${w} rad/s`,.25]]],
      ['Tính biên độ dao động và tốc độ của vật khi qua vị trí cân bằng.',[[`A = √(x² + v²/ω²) = √(${x}² + ${y}²) = ${A} cm`,.25],[`v<sub>max</sub> = ωA = ${w*A} cm/s`,.25]]]]}}]
});

/* ---------------- Bài 4. Bài tập về dao động điều hoà ---------------- */
/* góc quay (độ) giữa các vị trí đặc biệt trên đường tròn: thời gian ngắn nhất = góc/360·T */
const VTDB=[['vị trí cân bằng','vị trí có li độ {A/2}',30],['vị trí có li độ {A/2}','vị trí biên dương',60],['vị trí cân bằng','vị trí biên dương',90],['vị trí có li độ {−A/2}','vị trí có li độ {A/2}',60],['vị trí biên âm','vị trí có li độ {A/2}',120],['vị trí có li độ {−A/2}','vị trí biên dương',120]];
const vtA=(s,A)=>s.replace('{A/2}',so(A/2)+' cm').replace('{−A/2}',so(-A/2)+' cm');
BT(4,{
  tg:['VD',r=>{const [a,b,g]=r.pick(VTDB),A=r.pick([4,6,8,10,12]),T=r.pick([.6,1.2,2.4,3,3.6,6]),t=g/360*T;return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và chu kì ${so(T)} s.`,h:`thời gian ngắn nhất để vật đi từ ${vtA(a,A)} đến ${vtA(b,A)}`,a:t,u:'s',w:[T/12,T/6,T/4,T/3,T/8].filter(x=>!gan(x,t)),s:`Khoảng thời gian ngắn nhất ứng với góc quay ${g}° trên đường tròn: Δt = ${g}/360·T = ${so(T)}/${360/g} = ${so(t)} s.`,
    k:()=>{const X=s=>s.includes('cân bằng')?0:s.includes('biên dương')?1:s.includes('biên âm')?-1:s.includes('−A')?-.5:.5;return gan(Math.abs(Math.asin(X(a))-Math.asin(X(b)))/(2*Math.PI)*T,t)}}}],
  sq:['VD',r=>{const A=r.pick([4,5,6,8,10]),T=r.pick([.4,.8,1,2]),n=r.pick([1.5,2.5,3.5,1.25,2.25,3.25]);return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${ptr(A,2/T,r.pick([[1,2],[-1,2],[0,1],[1,1]]))}, ${t_} tính bằng s.`,h:`quãng đường vật đi được trong ${so(n*T)} s đầu tiên`,a:4*A*n,u:'cm',w:[2*A*n,A*n,4*A*Math.floor(n),8*A*n],s:`T = 2π/ω = ${so(T)} s; ${so(n*T)} s = ${so(n)}T = ${4*n}·T/4. Vật xuất phát từ vị trí cân bằng hoặc biên nên mỗi T/4 đi được A: s = ${4*n}·${A} = ${so(4*A*n)} cm.`}}],
  vtb:['VD',r=>{const A=r.pick([4,5,6,8,10]),T=r.pick([.4,.5,.8,1,2]);return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và chu kì ${so(T)} s.`,h:'tốc độ trung bình của vật trong một chu kì',a:4*A/T,u:'cm/s',w:[2*A/T,A/T,8*A/T],s:`Trong một chu kì vật đi được 4A = ${4*A} cm nên v<sub>tb</sub> = 4A/T = ${4*A}/${so(T)} = ${so(4*A/T)} cm/s.`}}],
  lan:['VDC',r=>{const T=r.pick([.4,.8,1.2,2]),n=r.pick([5,7,9,11,15,16,21]),A=r.pick([4,5,6,8]);
    /* x = Acos(2πt/T): qua VTCB lần n tại t = T/4 + (n−1)T/2 */
    const t=T/4+(n-1)*T/2;return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${X_} = ${A}cos ${kpi(2/T)}${t_} (cm), ${t_} tính bằng s.`,h:`thời điểm vật đi qua vị trí cân bằng lần thứ ${n} kể từ ${t_} = 0`,a:t,u:'s',w:[n*T/2,(n-1)*T/2,T/4+n*T/2,n*T],s:`T = ${so(T)} s. Tại t = 0 vật ở biên dương nên qua vị trí cân bằng lần đầu lúc T/4, sau đó cứ T/2 lại qua một lần: t = T/4 + ${n-1}·T/2 = ${so(t)} s.`}},'tln'],
  smax:['VDC',r=>{const A=r.pick([4,6,8,10,12]),T=r.pick([.6,1.2,1.8,3]);const [n,mx]=r.pick([[3,1],[6,1]]);
    /* trong Δt = T/3 quãng đường lớn nhất A√3, T/6: A; nhỏ nhất T/3: A */
    return n===6?{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và chu kì ${so(T)} s.`,h:`quãng đường lớn nhất vật đi được trong ${so(T/6)} s`,a:A,u:'cm',w:[A/2,2*A,A*1.73],s:`${so(T/6)} s = T/6. Quãng đường lớn nhất khi vật đi đối xứng quanh vị trí cân bằng: s<sub>max</sub> = 2Asin(Δφ/2) = 2·${A}·sin 30° = ${A} cm.`}
      :{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm và chu kì ${so(T)} s.`,h:`quãng đường nhỏ nhất vật đi được trong ${so(T/3)} s`,a:A,u:'cm',w:[A/2,2*A,A*1.73],s:`${so(T/3)} s = T/3. Quãng đường nhỏ nhất khi vật đi đối xứng quanh vị trí biên: s<sub>min</sub> = 2A(1 − cos(Δφ/2)) = 2·${A}·(1 − cos 60°) = ${A} cm.`}}],
  vdt:['VD',r=>{const A=r.pick([2,4,5,6,8,10]),T=r.pick([.4,.5,.8,1,2]),v=2*Math.PI*A/T,V=lam(v,1);return{d:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,r.pick([0,1,.5,-.5]),1.5)}`,h:'tốc độ cực đại của vật',a:v,tr:1,u:'cm/s',w:[A/T,4*A/T,v/2,2*v],s:`Từ đồ thị: A = ${A} cm, T = ${so(T)} s. v<sub>max</sub> = ωA = (2π/${so(T)})·${A} ≈ ${so(V)} cm/s.`}}]
});
NX(4,{
  pt1:['VD',r=>{const A=r.pick([4,6,8,10]),k=r.pick([2,4,5]),[x0,c,p]=r.pick([[.5,'âm',[1,3]],[.5,'dương',[-1,3]],[-.5,'âm',[2,3]],[-.5,'dương',[-2,3]]]),f=q=>ptr(A,k,q)+'.';
    return{q:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm, tần số ${so(k/2)} Hz. Tại thời điểm ${t_} = 0, vật qua vị trí có li độ ${so(x0*A)} cm theo chiều ${c}. Phương trình dao động của vật là`,a:f(p),w:r.shuffle([[1,3],[-1,3],[2,3],[-2,3]].filter(q=>phv(q)!==phv(p)).map(f)),s:`ω = 2πf = ${kpi(k)} rad/s. Tại t = 0: cosφ = ${so(x0)} và vật đi theo chiều ${c} nên φ ${c==='âm'?'> 0':'< 0'}, suy ra φ = ${kpi(phv(p))} rad.`}}],
  vtoc:['TH',r=>{const A=r.pick([2,4,5]),T=r.pick([.4,.8,2]),p=r.pick([[0,'biên dương','bằng 0'],[-.5,'vị trí cân bằng','có giá trị dương và lớn nhất'],[.5,'vị trí cân bằng','có giá trị âm và độ lớn lớn nhất']]);
    return{q:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,p[0],1.5)}Tại thời điểm ${t_} = 0, vận tốc của vật`,a:p[2]+'.',w:['bằng 0.','có giá trị dương và lớn nhất.','có giá trị âm và độ lớn lớn nhất.',`có độ lớn bằng nửa tốc độ cực đại.`].filter(x=>x!==p[2]+'.'),s:`Tại t = 0 vật ở ${p[1]}${p[0]?`, sau đó li độ ${p[0]<0?'tăng':'giảm'} nên vật đi theo chiều ${p[0]<0?'dương':'âm'}`:''}. Vận tốc của vật ${p[2]}.`}}]
});
DB([4],{
  dd:['VD',r=>{const A=r.pick([4,6,8,10]),T=r.pick([1.2,2.4,3,6]),k=2/T;
    return{d:`Đồ thị li độ – thời gian của một vật dao động điều hoà như hình dưới.${dtLiDo(A,T,0,1.5)}`,i:[
      [`Quãng đường vật đi được trong một chu kì là ${4*A} cm.`,`Quãng đường vật đi được trong một chu kì là ${2*A} cm.`,`Biên độ A = ${A} cm nên trong một chu kì vật đi được 4A = ${4*A} cm.`],
      [`Phương trình dao động của vật là ${X_} = ${A}cos ${kpi(k)}${t_} (cm).`,`Phương trình dao động của vật là ${X_} = ${A}cos ${kpi(2*k)}${t_} (cm).`,`T = ${so(T)} s nên ω = 2π/T = ${kpi(k)} rad/s; tại t = 0 vật ở biên dương nên φ = 0.`],
      [`Vật qua vị trí cân bằng lần đầu tiên lúc ${t_} = ${so(T/4)} s.`,`Vật qua vị trí cân bằng lần đầu tiên lúc ${t_} = ${so(T/2)} s.`,`Từ biên về vị trí cân bằng mất T/4 = ${so(T/4)} s.`],
      [`Vật đến vị trí có li độ ${so(A/2)} cm lần đầu tiên lúc ${t_} = ${so(T/6)} s.`,`Vật đến vị trí có li độ ${so(A/2)} cm lần đầu tiên lúc ${t_} = ${so(T/8)} s.`,`Từ x = A đến x = A/2 góc quay là 60° nên Δt = T/6 = ${so(T/6)} s.`]]}}],
  dv:['VD',r=>{const A=r.pick([4,5,8,10]),w=r.pick([5,10,20]);
    return{d:`${r.pick(VAT)} dao động điều hoà có tốc độ cực đại ${A*w} cm/s và độ lớn gia tốc cực đại ${so(A*w*w/100)} m/s².`,i:[
      [`Tần số góc của dao động là ${w} rad/s.`,`Tần số góc của dao động là ${so(w/10)} rad/s.`,`ω = a<sub>max</sub>/v<sub>max</sub> = ${so(A*w*w)}/${A*w} = ${w} rad/s.`],
      [`Biên độ dao động là ${A} cm.`,`Biên độ dao động là ${2*A} cm.`,`A = v<sub>max</sub>/ω = ${A*w}/${w} = ${A} cm.`],
      ['Khi tốc độ của vật bằng 0 thì gia tốc của vật có độ lớn cực đại.','Khi tốc độ của vật bằng 0 thì gia tốc của vật cũng bằng 0.','Tốc độ bằng 0 ở vị trí biên, khi đó |a| = ω²A là cực đại.'],
      [`Tốc độ của vật khi có li độ ${so(.6*A)} cm là ${so(.8*A*w)} cm/s.`,`Tốc độ của vật khi có li độ ${so(.6*A)} cm là ${so(.6*A*w)} cm/s.`,`|v| = ω√(A² − x²) = ${w}·√(${A}² − ${so(.6*A)}²) = ${so(.8*A*w)} cm/s.`]]}}]
});
TA(4,{
  t1:['VD',r=>{const A=r.pick([4,6,8,10]),T=r.pick([1.2,2.4,3,6]),k=2/T,[c,p]=r.pick([['âm',[1,3]],['dương',[-1,3]]]);
    const t0=c==='âm'?T/12:T/6+T/4;
    return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm, chu kì ${so(T)} s. Tại ${t_} = 0, vật qua vị trí có li độ ${so(A/2)} cm theo chiều ${c}.`,p:[
      ['Viết phương trình dao động của vật.',[[`ω = 2π/T = ${kpi(k)} rad/s`,.25],[`Tại t = 0: cosφ = 0,5 và vật đi theo chiều ${c} nên φ = ${kpi(phv(p))} rad; ${ptr(A,k,p)}`,.25]]],
      ['Tìm thời điểm đầu tiên vật đi qua vị trí cân bằng.',c==='âm'?[[`Vật đi thẳng từ x = A/2 về vị trí cân bằng, góc quay 30°`,.25],[`t = T/12 = ${so(t0)} s`,.25]]:[[`Vật đi từ x = A/2 ra biên dương (T/6) rồi về vị trí cân bằng (T/4)`,.25],[`t = T/6 + T/4 = 5T/12 = ${so(t0)} s`,.25]]]],k:()=>Math.abs(cosPi(k*t0+phv(p)))<1e-9}}],
  t2:['VDC',r=>{const A=r.pick([4,6,8,10]),T=r.pick([1.2,2.4,3,6]),k=2/T;
    /* tỉ lệ thời gian |x| ≥ A/2: 2/3 T */
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${X_} = ${A}cos ${kpi(k)}${t_} (cm), ${t_} tính bằng s.`,p:[
      [`Tính thời gian trong một chu kì mà vật cách vị trí cân bằng một khoảng không nhỏ hơn ${so(A/2)} cm.`,[[`Thời gian đi từ x = A/2 đến biên là T/6; trong một chu kì có 4 khoảng như vậy`,.25],[`Δt = 4·T/6 = 2·${so(T)}/3 = ${so(2*T/3)} s`,.25]]],
      [`Tính tốc độ trung bình của vật trong khoảng thời gian từ ${t_} = 0 đến khi vật có li độ ${so(-A/2)} cm lần đầu tiên.`,[[`Quãng đường s = A + A/2 = ${so(1.5*A)} cm; thời gian Δt = T/4 + T/12 = T/3 = ${so(T/3)} s`,.25],[`v<sub>tb</sub> = s/Δt = ${so(1.5*A)}/${so(T/3)} = ${so(4.5*A/T)} cm/s`,.25]]]]}}],
  t3:['VDC',r=>{const A=r.pick([4,6,8,10,12]),T=r.pick([.6,1.2,2.4,3]),k=2/T,n=r.pick([5,7,9]),N=n,t=T/6+(N-1)/2*T; /* x=Acosωt qua A/2: lần lẻ T/6 + mT */
    return{d:`${r.pick(VAT)} dao động điều hoà theo phương trình ${X_} = ${A}cos ${kpi(k)}${t_} (cm), ${t_} tính bằng s.`,p:[
      [`Tìm thời điểm đầu tiên vật qua vị trí có li độ ${so(A/2)} cm và cho biết khi đó vật đi theo chiều nào.`,[[`Tại t = 0 vật ở biên dương; đi đến x = A/2 mất T/6 = ${so(T/6)} s`,.25],['Vật đang đi từ biên dương về vị trí cân bằng nên đi theo chiều âm',.25]]],
      [`Tìm thời điểm vật qua vị trí có li độ ${so(A/2)} cm lần thứ ${N}.`,[[`Mỗi chu kì vật qua vị trí này 2 lần; sau ${N-1} lần đầu mất ${(N-1)/2}T, vật lại ở biên dương`,.25],[`t = ${(N-1)/2}T + T/6 = ${so(t)} s`,.25]]]],k:()=>gan(cosPi(k*t),.5)}}]
});

/* ---------------- Bài 5. Động năng. Thế năng ---------------- */
LT(5,'lt','NB','năng lượng trong dao động điều hoà',[
  ['Khi bỏ qua ma sát, cơ năng của vật dao động điều hoà được bảo toàn.','Khi bỏ qua ma sát, cơ năng của vật dao động điều hoà biến thiên tuần hoàn theo thời gian.','W = Wđ + Wt = ½mω²A² không đổi.'],
  ['Cơ năng của vật dao động điều hoà tỉ lệ với bình phương biên độ.','Cơ năng của vật dao động điều hoà tỉ lệ với biên độ.','W = ½mω²A² nên W tỉ lệ với A².'],
  ['Khi vật qua vị trí cân bằng, động năng của vật cực đại.','Khi vật qua vị trí cân bằng, thế năng của vật cực đại.','Tại vị trí cân bằng, tốc độ cực đại nên động năng cực đại, thế năng bằng 0.'],
  ['Tại vị trí biên, thế năng của vật bằng cơ năng.','Tại vị trí biên, động năng của vật bằng cơ năng.','Tại vị trí biên v = 0 nên Wđ = 0, Wt = W.'],
  ['Khi vật đi từ vị trí biên về vị trí cân bằng, thế năng chuyển hoá dần thành động năng.','Khi vật đi từ vị trí biên về vị trí cân bằng, động năng chuyển hoá dần thành thế năng.','Vật đi về vị trí cân bằng thì tốc độ tăng, độ lớn li độ giảm: thế năng giảm, động năng tăng.'],
  ['Động năng của vật tại li độ x là phần còn lại của cơ năng sau khi trừ đi thế năng tại li độ đó.','Động năng của vật luôn bằng thế năng tại mọi li độ.','Wđ = W − Wt = ½mω²(A² − x²).'],
  ['Chọn mốc thế năng ở vị trí cân bằng thì thế năng của vật bằng 0 khi li độ bằng 0.','Chọn mốc thế năng ở vị trí cân bằng thì thế năng của vật bằng 0 khi vật ở vị trí biên.','Wt = ½mω²x² = 0 khi x = 0.']]);
LT(5,'lx','TH','con lắc lò xo và con lắc đơn dao động điều hoà',[
  ['Chu kì của con lắc lò xo không phụ thuộc vào biên độ dao động.','Chu kì của con lắc lò xo tăng khi biên độ dao động tăng.','T = 2π√(m/k) không chứa biên độ.'],
  ['Tăng khối lượng của vật nặng thì chu kì của con lắc lò xo tăng.','Tăng khối lượng của vật nặng thì chu kì của con lắc lò xo giảm.','T = 2π√(m/k) nên m tăng thì T tăng.'],
  ['Chu kì dao động nhỏ của con lắc đơn không phụ thuộc vào khối lượng của vật nặng.','Chu kì dao động nhỏ của con lắc đơn tăng khi khối lượng của vật nặng tăng.','T = 2π√(l/g) không chứa khối lượng.'],
  ['Tăng chiều dài dây treo thì chu kì dao động nhỏ của con lắc đơn tăng.','Tăng chiều dài dây treo thì chu kì dao động nhỏ của con lắc đơn giảm.','T = 2π√(l/g) nên l tăng thì T tăng.'],
  ['Thay lò xo bằng lò xo có độ cứng lớn hơn thì con lắc lò xo dao động nhanh hơn.','Thay lò xo bằng lò xo có độ cứng lớn hơn thì con lắc lò xo dao động chậm hơn.','T = 2π√(m/k) nên k tăng thì T giảm, con lắc dao động nhanh hơn.'],
  ['Cơ năng của con lắc lò xo nằm ngang bằng thế năng đàn hồi của lò xo khi vật ở vị trí biên.','Cơ năng của con lắc lò xo nằm ngang bằng thế năng đàn hồi của lò xo khi vật ở vị trí cân bằng.','Tại vị trí biên động năng bằng 0 nên W = ½kA².']]);
HD(5,{
  cn:['NB',`Một vật khối lượng ${M_} dao động điều hoà với biên độ ${A_}, tần số góc ${OM}. Cơ năng của vật là`,`${W_} = ${fr('1','2')}${M_}${OM}²${A_}².`,[`${W_} = ${fr('1','2')}${M_}${OM}${A_}².`,`${W_} = ${M_}${OM}²${A_}².`,`${W_} = ${fr('1','2')}${M_}${OM}²${A_}.`,`${W_} = ${fr('1','2')}${M_}²${OM}${A_}.`],'Cơ năng bằng động năng cực đại: W = ½mv²<sub>max</sub> = ½mω²A².'],
  hTlx:['NB',`Con lắc lò xo gồm vật nhỏ khối lượng ${M_} và lò xo nhẹ có độ cứng ${K_} dao động điều hoà với chu kì`,`${T_} = 2π√(${M_}/${K_}).`,[`${T_} = 2π√(${K_}/${M_}).`,`${T_} = ${fr('1','2π')}√(${M_}/${K_}).`,`${T_} = ${fr('1','2π')}√(${K_}/${M_}).`,`${T_} = 2π${M_}/${K_}.`],'ω = √(k/m) nên T = 2π/ω = 2π√(m/k).'],
  hTcd:['NB',`Con lắc đơn có chiều dài dây treo ${L_} dao động điều hoà ở nơi có gia tốc trọng trường ${G_}. Chu kì dao động của con lắc là`,`${T_} = 2π√(${L_}/${G_}).`,[`${T_} = 2π√(${G_}/${L_}).`,`${T_} = ${fr('1','2π')}√(${L_}/${G_}).`,`${T_} = ${fr('1','2π')}√(${G_}/${L_}).`,`${T_} = 2π${L_}/${G_}.`],'ω = √(g/l) nên T = 2π/ω = 2π√(l/g).']
});
/* con lắc lò xo có ω nguyên: [m (kg), k (N/m), ω] */
const CLLX=[[.1,10,10],[.2,20,10],[.4,40,10],[.5,50,10],[.1,40,20],[.2,80,20],[.25,100,20],[.4,10,5],[1,100,10],[.05,20,20],[.8,20,5],[.25,25,10]];
BT(5,{
  W:['TH',r=>{const [m,k,w]=r.pick(CLLX),A=r.pick([2,4,5,6,8,10]),W=.5*m*w*w*A*A/1e4;return{d:`Một vật khối lượng ${so(m*1000)} g dao động điều hoà với biên độ ${A} cm và tần số góc ${w} rad/s.`,h:'cơ năng của vật',a:W*1000,u:'mJ',w:[2000*W,500*W,5*m*w*A,10000*W],s:`W = ½mω²A² = ½·${so(m)}·${w}²·${so(A/100)}² = ${so(W)} J = ${so(W*1000)} mJ.`,k:()=>gan(W,.5*k*(A/100)**2)}}],
  Wk:['TH',r=>{const k=r.pick([20,40,50,80,100,200]),A=r.pick([2,4,5,6,8,10]),W=.5*k*A*A/1e4;return{d:`Con lắc lò xo có độ cứng ${k} N/m dao động điều hoà với biên độ ${A} cm.`,h:'cơ năng của con lắc',a:W*1000,u:'mJ',w:[2000*W,500*W,k*A/2,10000*W],s:`W = ½kA² = ½·${k}·${so(A/100)}² = ${so(W)} J = ${so(W*1000)} mJ.`}}],
  Wd:['TH',r=>{const k=r.pick([20,40,100,200]),[x,A]=r.pick([[3,5],[4,5],[6,10],[8,10],[2,4],[5,10]]),W=.5*k*(A*A-x*x)/10;return{d:`Con lắc lò xo có độ cứng ${k} N/m dao động điều hoà với biên độ ${A} cm, mốc thế năng ở vị trí cân bằng.`,h:`động năng của vật khi qua vị trí có li độ ${x} cm`,a:W,u:'mJ',w:[.5*k*x*x/10,.5*k*A*A/10,2*W,.5*k*(A-x)**2/10],s:`Wđ = W − Wt = ½k(A² − x²) = ½·${k}·(${so(A/100)}² − ${so(x/100)}²) = ${so(W/1000)} J = ${so(W)} mJ.`}}],
  Tlx:['TH',r=>{const [m,k,w]=r.pick(CLLX),T=2*Math.PI/w;return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo nhẹ có độ cứng ${k} N/m dao động điều hoà.`,h:'chu kì dao động của con lắc',a:T,tr:2,u:'s',w:[1/T,T/Math.PI/2,T/2,2*T],s:`T = 2π√(m/k) = 2π√(${so(m)}/${k}) ≈ ${so(lam(T,2))} s.`,k:()=>gan(Math.sqrt(k/m),w)}}],
  wlx:['NB',r=>{const [m,k,w]=r.pick(CLLX);return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo nhẹ có độ cứng ${k} N/m dao động điều hoà.`,h:'tần số góc của con lắc',a:w,u:'rad/s',w:[w*w,2*w,w/2,k/10],s:`ω = √(k/m) = √(${k}/${so(m)}) = ${w} rad/s.`,k:()=>gan(k/m,w*w)}}],
  Tcd:['TH',r=>{const l=r.pick([.4,.5,.64,.8,.9,1,1.2,1.44,1.6]),T=2*Math.PI*Math.sqrt(l/9.8);return{d:`Con lắc đơn có chiều dài ${so(l*100)} cm dao động điều hoà ở nơi có gia tốc trọng trường 9,8 m/s².`,h:'chu kì dao động của con lắc',a:T,tr:2,u:'s',w:[1/T,T/2,2*T,2*Math.PI*l/9.8],s:`T = 2π√(l/g) = 2π√(${so(l)}/9,8) ≈ ${so(lam(T,2))} s.`}}],
  vmW:['VD',r=>{const m=r.pick([.1,.2,.4,.5]),v=r.pick([.2,.4,.5,.6,.8,1]),W=.5*m*v*v;return{d:`Một vật khối lượng ${so(m*1000)} g dao động điều hoà với cơ năng ${so(W*1000)} mJ.`,h:'tốc độ của vật khi qua vị trí cân bằng',a:v*100,u:'cm/s',w:[v*50,v*200,v*141,v*10],s:`Tại vị trí cân bằng Wđ = W: v<sub>max</sub> = √(2W/m) = √(2·${so(W)}/${so(m)}) = ${so(v)} m/s = ${so(v*100)} cm/s.`,k:()=>gan(Math.sqrt(2*W/m),v)}}]
});
DB(5,{
  d1:['TH',r=>{const [m,k,w]=r.pick(CLLX.filter(c=>c[1]>=20)),A=r.pick([4,6,8,10]),W=.5*k*A*A/1e4;
    return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo nhẹ có độ cứng ${k} N/m dao động điều hoà theo phương ngang với biên độ ${A} cm. Mốc thế năng ở vị trí cân bằng.`,i:[
      [`Tần số góc của con lắc là ${w} rad/s.`,`Tần số góc của con lắc là ${2*w} rad/s.`,`ω = √(k/m) = √(${k}/${so(m)}) = ${w} rad/s.`],
      [`Cơ năng của con lắc là ${so(W)} J.`,`Cơ năng của con lắc là ${so(2*W)} J.`,`W = ½kA² = ½·${k}·${so(A/100)}² = ${so(W)} J.`],
      [`Khi vật có li độ ${so(A/2)} cm, thế năng của con lắc là ${so(W/4)} J.`,`Khi vật có li độ ${so(A/2)} cm, thế năng của con lắc là ${so(W/2)} J.`,`Wt = ½kx² = W·(x/A)² = W/4 = ${so(W/4)} J.`],
      [`Tốc độ cực đại của vật là ${so(A*w)} cm/s.`,`Tốc độ cực đại của vật là ${A*w*2} cm/s.`,`v<sub>max</sub> = ωA = ${w}·${A} = ${A*w} cm/s.`]]}}],
  d2:['NB',r=>{const A=r.pick([4,5,6,8,10]);return{d:`${r.pick(VAT)} dao động điều hoà quanh vị trí cân bằng O với biên độ ${A} cm, bỏ qua ma sát, mốc thế năng ở O.`,i:[
      ['Động năng của vật cực đại khi vật qua O.','Động năng của vật bằng 0 khi vật qua O.','Tại O tốc độ của vật lớn nhất nên động năng cực đại.'],
      [`Thế năng của vật cực đại khi vật cách O một đoạn ${A} cm.`,`Thế năng của vật cực đại khi vật cách O một đoạn ${so(A/2)} cm.`,'Thế năng cực đại ở hai vị trí biên, cách O một đoạn bằng biên độ.'],
      ['Khi vật đi ra xa O, động năng của vật giảm.','Khi vật đi ra xa O, thế năng của vật giảm.','Đi ra xa O thì tốc độ giảm, độ lớn li độ tăng nên động năng giảm, thế năng tăng.'],
      ['Tổng động năng và thế năng của vật không đổi trong suốt quá trình dao động.','Tổng động năng và thế năng của vật lớn nhất khi vật ở vị trí biên.','Bỏ qua ma sát, cơ năng được bảo toàn.']]}}]
});
TA(5,{
  t1:['TH',r=>{const [m,k,w]=r.pick(CLLX.filter(c=>c[1]>=20)),[x,A]=r.pick([[3,5],[4,5],[6,10],[8,10]]),W=.5*k*A*A/10,Wt1=.5*k*x*x/10;
    return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo nhẹ có độ cứng ${k} N/m dao động điều hoà theo phương ngang với biên độ ${A} cm. Mốc thế năng ở vị trí cân bằng.`,p:[
      ['Tính tần số góc và cơ năng của con lắc.',[[`ω = √(k/m) = √(${k}/${so(m)}) = ${w} rad/s`,.25],[`W = ½kA² = ½·${k}·${so(A/100)}² = ${so(W/1000)} J`,.25]]],
      [`Tính thế năng và động năng của con lắc khi vật có li độ ${x} cm.`,[[`Wt = ½kx² = ½·${k}·${so(x/100)}² = ${so(Wt1/1000)} J`,.25],[`Wđ = W − Wt = ${so((W-Wt1)/1000)} J`,.25]]]]}}],
  t2:['VD',r=>{const m=r.pick([.1,.2,.4,.5]),w=r.pick([10,20]),A=r.pick([4,5,10]),W=.5*m*w*w*A*A/1e4;
    return{d:`Một vật khối lượng ${so(m*1000)} g dao động điều hoà theo phương trình ${X_} = ${A}cos(${w}${t_} + ${fr('π','3')}) (cm), ${t_} tính bằng s.`,p:[
      ['Tính cơ năng của vật và tốc độ của vật khi qua vị trí cân bằng.',[[`v<sub>max</sub> = ωA = ${w}·${A} = ${w*A} cm/s = ${so(w*A/100)} m/s`,.25],[`W = ½mv²<sub>max</sub> = ½·${so(m)}·${so(w*A/100)}² = ${so(W)} J`,.25]]],
      [`Tính động năng của vật tại thời điểm ${t_} = 0.`,[[`Tại t = 0: x = ${A}cos(π/3) = ${so(A/2)} cm nên Wt = W·(x/A)² = W/4`,.25],[`Wđ = 3W/4 = ${so(.75*W*1000)} mJ`,.25]]]]}}]
});

/* ---------------- Bài 6. Tắt dần, cưỡng bức, cộng hưởng ---------------- */
LT(6,'td','NB','dao động tắt dần và dao động cưỡng bức',[
  ['Dao động tắt dần có biên độ giảm dần theo thời gian.','Dao động tắt dần có biên độ không đổi theo thời gian.','Do lực cản, cơ năng giảm dần nên biên độ giảm dần.'],
  ['Nguyên nhân làm dao động tắt dần là lực cản của môi trường và ma sát.','Nguyên nhân làm dao động tắt dần là trọng lực tác dụng lên vật.','Lực cản, lực ma sát làm tiêu hao cơ năng của hệ.'],
  ['Lực cản của môi trường càng lớn thì dao động tắt càng nhanh.','Lực cản của môi trường càng lớn thì dao động tắt càng chậm.','Lực cản càng lớn thì cơ năng tiêu hao càng nhanh.'],
  ['Dao động cưỡng bức là dao động dưới tác dụng của ngoại lực biến thiên tuần hoàn.','Dao động cưỡng bức là dao động chỉ chịu tác dụng của nội lực.','Hệ dao động dưới tác dụng của ngoại lực tuần hoàn (lực cưỡng bức) là dao động cưỡng bức.'],
  ['Khi ổn định, tần số của dao động cưỡng bức bằng tần số của lực cưỡng bức.','Khi ổn định, tần số của dao động cưỡng bức luôn bằng tần số riêng của hệ.','Dao động cưỡng bức ổn định có tần số bằng tần số của lực cưỡng bức.'],
  ['Khi ổn định, dao động cưỡng bức có biên độ không đổi.','Khi ổn định, dao động cưỡng bức có biên độ giảm dần theo thời gian.','Năng lượng do lực cưỡng bức cung cấp bù cho phần hao phí nên biên độ không đổi.'],
  ['Trong dao động tắt dần, cơ năng của hệ chuyển hoá dần thành nhiệt.','Trong dao động tắt dần, cơ năng của hệ được bảo toàn.','Công của lực cản làm cơ năng giảm và chuyển hoá thành nhiệt.']]);
LT(6,'ch','TH','hiện tượng cộng hưởng',[
  ['Hiện tượng cộng hưởng xảy ra khi tần số của lực cưỡng bức bằng tần số riêng của hệ.','Hiện tượng cộng hưởng xảy ra khi tần số của lực cưỡng bức lớn hơn nhiều tần số riêng của hệ.','Điều kiện cộng hưởng: f = f₀.'],
  ['Khi có cộng hưởng, biên độ của dao động cưỡng bức đạt giá trị cực đại.','Khi có cộng hưởng, biên độ của dao động cưỡng bức giảm về 0.','Cộng hưởng là hiện tượng biên độ dao động cưỡng bức tăng đến giá trị cực đại.'],
  ['Lực cản của môi trường càng nhỏ thì biên độ khi cộng hưởng càng lớn.','Lực cản của môi trường càng lớn thì biên độ khi cộng hưởng càng lớn.','Lực cản nhỏ thì đỉnh đường cong cộng hưởng càng cao, càng nhọn.'],
  ['Hộp đàn của đàn ghita làm âm to hơn là một ứng dụng có lợi của cộng hưởng.','Cộng hưởng luôn có hại nên các nhạc cụ đều được chế tạo để tránh cộng hưởng.','Hộp cộng hưởng của đàn ghita, đàn violon giúp khuếch đại âm: cộng hưởng có lợi.'],
  ['Khi thiết kế cầu, cần tránh để tần số riêng của cầu gần với tần số của các lực tuần hoàn có thể tác dụng lên cầu.','Khi thiết kế cầu, cần chọn tần số riêng của cầu bằng tần số của lực tuần hoàn thường xuyên tác dụng lên cầu.','Nếu hai tần số bằng nhau, cộng hưởng có thể làm cầu rung với biên độ lớn và bị hư hại.'],
  ['Biên độ dao động cưỡng bức phụ thuộc vào độ chênh lệch giữa tần số của lực cưỡng bức và tần số riêng của hệ.','Biên độ dao động cưỡng bức không phụ thuộc vào tần số của lực cưỡng bức.','Tần số lực cưỡng bức càng gần tần số riêng thì biên độ dao động cưỡng bức càng lớn.']]);
HD(6,{
  gx:['NB','Bộ phận giảm xóc của ô tô, xe máy là ứng dụng của','dao động tắt dần.',['dao động cưỡng bức.','hiện tượng cộng hưởng.','dao động điều hoà.','dao động tự do.'],'Bộ giảm xóc làm dao động của khung xe tắt nhanh sau khi đi qua chỗ xóc.'],
  dh:['TH','Trường hợp nào sau đây, dao động tắt dần là <b>có hại</b> và cần được khắc phục?','Dao động của quả lắc đồng hồ.',['Dao động của khung xe máy sau khi qua chỗ xóc.','Dao động của cánh cửa tự khép sau khi mở.','Dao động của toà nhà cao tầng sau một cơn gió mạnh.'],'Quả lắc đồng hồ tắt dần thì đồng hồ chạy sai rồi dừng, nên phải cung cấp năng lượng bù cho phần hao phí. Các trường hợp còn lại cần dao động tắt nhanh.'],
  xb:['TH','Một người xách xô nước đi đều trên đường, nước trong xô sóng sánh rất mạnh. Hiện tượng này xảy ra khi','tần số bước chân gần bằng tần số riêng của nước trong xô.',['tần số bước chân lớn hơn nhiều tần số riêng của nước trong xô.','tần số bước chân nhỏ hơn nhiều tần số riêng của nước trong xô.','khối lượng nước trong xô quá lớn.','người đó đi với tốc độ không đổi.'],'Bước chân tác dụng lực tuần hoàn lên xô. Khi tần số bước chân gần bằng tần số riêng của nước trong xô thì xảy ra cộng hưởng.'],
  co:['TH','Ca sĩ hát một nốt cao có thể làm vỡ chiếc cốc thuỷ tinh mỏng đặt gần đó. Hiện tượng này được giải thích là do','cộng hưởng: tần số âm bằng tần số riêng của cốc.',['dao động tắt dần của chiếc cốc.','âm truyền trong không khí nhanh hơn trong thuỷ tinh.','chiếc cốc dao động tự do với biên độ không đổi.'],'Âm có tần số bằng tần số riêng của cốc làm thành cốc dao động với biên độ lớn đến mức vỡ.']
});
BT(6,{
  vch:['VD',r=>{const [L,T]=r.pick([[10,.5],[10,.8],[10,1],[12,.8],[12,1.5],[12.5,1],[12.5,1.25],[15,1],[15,1.2],[15,1.5],[20,1],[20,1.6],[25,1.25],[25,2]]);return{d:`Một toa tàu chạy trên đường ray, cứ cách ${so(L)} m trên đường ray lại có một chỗ nối nhỏ. Chu kì dao động riêng của khung toa tàu trên các lò xo giảm xóc là ${so(T)} s.`,h:'tốc độ của tàu để toa tàu bị xóc mạnh nhất',a:L/T,u:'m/s',w:[L*T,2*L/T,L/T/2,L],s:`Tàu xóc mạnh nhất khi thời gian đi giữa hai chỗ nối bằng chu kì riêng: v = L/T₀ = ${so(L)}/${so(T)} = ${so(L/T)} m/s.`}}],
  xo:['VD',r=>{const s=r.pick([.4,.45,.5,.6]),T=r.pick([.3,.4,.5,.8,1]);return{d:`Một người xách xô nước đi trên đường, mỗi bước đi dài ${so(s*100)} cm. Chu kì dao động riêng của nước trong xô là ${so(T)} s.`,h:'tốc độ đi của người đó khi nước trong xô sóng sánh mạnh nhất',a:s/T,tr:2,u:'m/s',w:[s*T,2*s/T,s/T/2],s:`Nước sóng sánh mạnh nhất khi chu kì bước chân bằng chu kì riêng của nước: v = s/T₀ = ${so(s)}/${so(T)} ${gan(lam(s/T,2),s/T)?'=':'≈'} ${so(lam(s/T,2))} m/s.`}}],
  fcb:['NB',r=>{const f0=r.pick([2,3,4,5]),f=f0+r.pick([1,2,3,4]);return{d:`Một hệ có tần số dao động riêng ${f0} Hz đang dao động cưỡng bức ổn định dưới tác dụng của lực cưỡng bức biến thiên điều hoà với tần số ${f} Hz.`,h:'tần số dao động của hệ',a:f,u:'Hz',w:[f0,f-f0,f+f0],s:`Khi ổn định, tần số dao động cưỡng bức bằng tần số của lực cưỡng bức: ${f} Hz.`}}],
  wch:['TH',r=>{const [m,k,w]=r.pick(CLLX);return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo có độ cứng ${k} N/m dao động cưỡng bức dưới tác dụng của lực ${I('F')} = ${I('F')}${sub(0)}cos ${OM}${t_}.`,h:`giá trị của ${OM} để biên độ dao động của vật lớn nhất`,nq:`Để biên độ dao động của vật lớn nhất thì giá trị của ${OM} là`,a:w,u:'rad/s',w:[2*w,w/2,w*w],s:`Biên độ lớn nhất khi có cộng hưởng: ω = ω₀ = √(k/m) = √(${k}/${so(m)}) = ${w} rad/s.`}}],
  gn:['VD',r=>{const W=r.pick([100,200,400,500,80]),p=r.pick([10,20,30,40]);return{d:`Một con lắc dao động tắt dần có cơ năng ban đầu ${W} mJ. Sau một khoảng thời gian, biên độ của con lắc giảm ${p}% so với ban đầu.`,h:'cơ năng còn lại của con lắc khi đó',a:W*(1-p/100)**2,u:'mJ',w:[W*(1-p/100),W*p/100,W*(1-(1-p/100)**2),W*(1-2*p/100)],s:`Biên độ còn ${so(1-p/100)}A₀. Cơ năng tỉ lệ với bình phương biên độ nên W = ${so(1-p/100)}²·${W} = ${so(W*(1-p/100)**2)} mJ.`}}]
});
/* đường cong cộng hưởng dạng đơn giản, đỉnh tại f0 */
const dtCH=(f0,A)=>doThi({f:f=>A/Math.sqrt(1+4*((f/f0)**2-1)**2),tm:f0*2.4,xm:f0*2.05,ym:A,y0:true,nx:'f (Hz)',ny:'A (cm)',tx:[[f0,so(f0)]],ty:[[A,so(A)],[0,'0']]});
NX(6,{
  dtch:['TH',r=>{const f0=r.pick([2,3,4,5,6]),A=r.pick([4,5,6,8,10]);return{q:`Hình dưới là đồ thị biên độ của dao động cưỡng bức theo tần số ${F_} của lực cưỡng bức.${dtCH(f0,A)}Tần số dao động riêng của hệ là`,a:`${f0} Hz.`,w:[`${so(f0/2)} Hz.`,`${2*f0} Hz.`,`${f0===A?A+3:A===2*f0||A===f0/2?A+1:A} Hz.`,`${f0+1.5} Hz.`.replace('.5',',5')],s:`Biên độ lớn nhất khi f = f₀. Từ đồ thị, đỉnh ứng với f = ${f0} Hz nên f₀ = ${f0} Hz.`}}],
  ss:['VD',r=>{const f0=r.pick([4,5,6,8]),a=f0+1,b=f0+3;return{q:`Một hệ có tần số riêng ${f0} Hz chịu tác dụng của lực cưỡng bức có biên độ không đổi, tần số thay đổi được. Khi tần số của lực là ${a} Hz thì biên độ dao động ổn định là ${I('A')}${sub(1)}; khi tần số là ${b} Hz thì biên độ là ${I('A')}${sub(2)}. Kết luận nào sau đây đúng?`,a:`${I('A')}${sub(1)} > ${I('A')}${sub(2)}.`,w:[`${I('A')}${sub(1)} &lt; ${I('A')}${sub(2)}.`,`${I('A')}${sub(1)} = ${I('A')}${sub(2)}.`,`${I('A')}${sub(2)} = 2${I('A')}${sub(1)}.`],s:`${a} Hz gần tần số riêng ${f0} Hz hơn ${b} Hz (cùng phía lớn hơn f₀) nên A₁ > A₂.`}}]
});
DB(6,{
  d1:['TH',r=>{const f0=r.pick([2,3,4,5]),A=r.pick([4,5,6,8,10]);return{d:`Khảo sát dao động cưỡng bức của một hệ, người ta vẽ được đồ thị biên độ theo tần số của lực cưỡng bức (biên độ lực không đổi) như hình dưới.${dtCH(f0,A)}`,i:[
      [`Tần số riêng của hệ là ${f0} Hz.`,`Tần số riêng của hệ là ${2*f0} Hz.`,`Biên độ cực đại khi f = f₀ = ${f0} Hz.`],
      [`Khi tần số lực cưỡng bức là ${f0} Hz thì xảy ra hiện tượng cộng hưởng.`,`Khi tần số lực cưỡng bức là ${f0} Hz thì hệ dao động tắt dần.`,`f = f₀ nên có cộng hưởng, biên độ đạt cực đại ${A} cm.`],
      [`Khi tăng tần số lực cưỡng bức từ ${f0} Hz lên ${2*f0} Hz thì biên độ dao động giảm.`,`Khi tăng tần số lực cưỡng bức từ ${f0} Hz lên ${2*f0} Hz thì biên độ dao động tăng.`,'Trên đồ thị, bên phải đỉnh cộng hưởng biên độ giảm khi f tăng.'],
      [`Khi tần số lực cưỡng bức là ${2*f0} Hz, hệ dao động ổn định với tần số ${2*f0} Hz.`,`Khi tần số lực cưỡng bức là ${2*f0} Hz, hệ dao động ổn định với tần số ${f0} Hz.`,'Dao động cưỡng bức ổn định có tần số bằng tần số của lực cưỡng bức.']]}}],
  d2:['VD',r=>{const [m,k,w]=r.pick(CLLX),A0=r.pick([10,20]),W=.5*k*A0*A0/10;return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo có độ cứng ${k} N/m. Kéo vật ra khỏi vị trí cân bằng ${A0} cm rồi thả nhẹ, con lắc dao động tắt dần. Sau một thời gian, biên độ còn ${A0/2} cm.`,i:[
      [`Cơ năng ban đầu của con lắc là ${so(W)} mJ.`,`Cơ năng ban đầu của con lắc là ${so(2*W)} mJ.`,`W₀ = ½kA₀² = ½·${k}·${so(A0/100)}² = ${so(W/1000)} J = ${so(W)} mJ.`],
      ['Nguyên nhân làm biên độ giảm là lực cản, lực ma sát.','Nguyên nhân làm biên độ giảm là lực đàn hồi của lò xo.','Lực cản và ma sát thực hiện công âm làm cơ năng giảm.'],
      ['Khi biên độ còn một nửa, cơ năng của con lắc còn bằng một phần tư cơ năng ban đầu.','Khi biên độ còn một nửa, cơ năng của con lắc còn bằng một nửa cơ năng ban đầu.','Cơ năng tỉ lệ với bình phương biên độ: (1/2)² = 1/4.'],
      [`Phần cơ năng đã chuyển hoá thành nhiệt là ${so(.75*W)} mJ.`,`Phần cơ năng đã chuyển hoá thành nhiệt là ${so(.5*W)} mJ.`,`Q = W₀ − W₀/4 = ¾·${so(W)} = ${so(.75*W)} mJ.`]]}}]
});
TA(6,{
  t1:['TH',r=>{const L=r.pick([10,12.5,15,20,25]),T=r.pick([.5,1,1.25,2]);return{d:`Một toa tàu có chu kì dao động riêng trên các lò xo giảm xóc là ${so(T)} s. Đường ray cứ cách ${so(L)} m có một chỗ nối nhỏ.`,p:[
      ['Giải thích vì sao khi tàu chạy với một tốc độ nào đó thì toa tàu bị xóc mạnh nhất.',[['Mỗi lần qua chỗ nối, toa tàu chịu một lực va chạm; tàu chạy đều nên lực này tác dụng tuần hoàn',.25],['Khi chu kì của lực bằng chu kì riêng của toa thì xảy ra cộng hưởng, biên độ dao động của toa lớn nhất',.25]]],
      ['Tính tốc độ đó của tàu theo đơn vị m/s và km/h.',[[`v = L/T₀ = ${so(L)}/${so(T)} = ${so(L/T)} m/s`,.25],[`v = ${so(L/T*3.6)} km/h`,.25]]]]}}],
  t2:['VD',r=>{const k=r.pick([50,100,200]),A0=r.pick([10,20]),p=r.pick([10,20]),W=.5*k*A0*A0/1e4,W1=W*(1-p/100)**2;return{d:`Con lắc lò xo có độ cứng ${k} N/m dao động tắt dần với biên độ ban đầu ${A0} cm. Sau 5 chu kì, biên độ giảm ${p}% so với ban đầu.`,p:[
      ['Tính cơ năng ban đầu của con lắc và biên độ sau 5 chu kì.',[[`W₀ = ½kA₀² = ½·${k}·${so(A0/100)}² = ${so(W)} J`,.25],[`A = ${so(1-p/100)}·${A0} = ${so(A0*(1-p/100))} cm`,.25]]],
      ['Tính phần cơ năng đã mất sau 5 chu kì.',[[`W = ½kA² = ${so(1-p/100)}²·W₀ = ${so(W1)} J`,.25],[`ΔW = ${so(W)} − ${so(W1)} = ${so(W-W1)} J`,.25]]]]}}]
});

/* ---------------- Bài 7. Bài tập về sự chuyển hoá năng lượng ---------------- */
BT(7,{
  xn:['VD',r=>{const n=r.pick([3,8,15]),h=Math.sqrt(n+1),A=h*r.pick([1,2,3]),x=A/h;return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${so(A)} cm, mốc thế năng ở vị trí cân bằng.`,h:`độ lớn li độ của vật khi động năng bằng ${n} lần thế năng`,a:x,u:'cm',w:[A/n,A/(n+1),A/2,A/Math.SQRT2],s:`Wđ = ${n}Wt nên W = ${n+1}Wt, suy ra A² = ${n+1}x² và |x| = A/${so(h)} = ${so(x)} cm.`,k:()=>gan((A*A-x*x)/(x*x),n)}}],
  tl:['VD',r=>{const [p,q]=r.pick([[1,2],[1,3],[1,4],[2,3],[1,5],[3,5],[4,5]]),A=q*r.pick([2,3,4]),x=p*A/q,t=100*p*p/q/q;return{d:`${r.pick(VAT)} dao động điều hoà với biên độ ${A} cm, mốc thế năng ở vị trí cân bằng.`,h:`tỉ lệ phần trăm của động năng so với cơ năng khi vật có li độ ${so(x)} cm`,a:100-t,tr:1,u:'%',w:[t,100*p/q,100-100*p/q],s:`Wt/W = (x/A)² = (${so(x)}/${A})² nên Wđ/W = 1 − (${so(x)}/${A})² ${gan(lam(100-t,1),100-t)?'=':'≈'} ${so(lam(100-t,1))}%.`}}],
  AW:['VD',r=>{const k=r.pick([20,40,50,80,100,200]),A=r.pick([4,5,6,8,10]),W=.5*k*A*A/10;return{d:`Con lắc lò xo có độ cứng ${k} N/m dao động điều hoà với cơ năng ${so(W)} mJ.`,h:'biên độ dao động của con lắc',a:A,u:'cm',w:[A/2,2*A,A*1.41,A+3],s:`W = ½kA² nên A = √(2W/k) = √(2·${so(W/1000)}/${k}) = ${so(A/100)} m = ${A} cm.`,k:()=>gan(Math.sqrt(2*W/1000/k)*100,A)}}],
  mW:['VD',r=>{const m=r.pick([.1,.2,.25,.4,.5]),w=r.pick(m===.25?[10,20]:[5,10,20]),A=r.pick([4,5,8,10]),W=.5*m*w*w*A*A/10;return{d:`Một vật dao động điều hoà theo phương trình ${X_} = ${A}cos(${w}${t_} + ${fr('π','6')}) (cm), ${t_} tính bằng s. Cơ năng của vật là ${so(W)} mJ.`,h:'khối lượng của vật',a:m*1000,u:'g',w:[m*500,m*2000,m*100],s:`W = ½mω²A² nên m = 2W/(ω²A²) = 2·${so(W/1000)}/(${w}²·${so(A/100)}²) = ${so(m)} kg = ${so(m*1000)} g.`}}],
  tWd:['VDC',r=>{const T=r.pick([.4,.8,1.2,1.6,2]);return{d:`${r.pick(VAT)} dao động điều hoà. Khoảng thời gian giữa hai lần liên tiếp động năng bằng thế năng là ${so(T/4)} s (mốc thế năng ở vị trí cân bằng).`,h:'chu kì dao động của vật',a:T,u:'s',w:[T/2,T/4,2*T],s:`Wđ = Wt khi |x| = A/√2; các vị trí này cách đều nhau 90° trên đường tròn nên thời gian giữa hai lần liên tiếp là T/4. Vậy T = 4·${so(T/4)} = ${so(T)} s.`}}],
  v3:['VDC',r=>{const m=r.pick([.1,.2,.4,.5]),vm=r.pick([40,60,80,100,120]),W=.5*m*(vm/100)**2*1000;return{d:`Một vật khối lượng ${so(m*1000)} g dao động điều hoà với cơ năng ${so(W)} mJ, mốc thế năng ở vị trí cân bằng.`,h:'tốc độ của vật khi thế năng bằng 3 lần động năng',a:vm/2,u:'cm/s',w:[vm,vm/4,vm*.866,vm*.707],s:`Wt = 3Wđ nên W = 4Wđ, Wđ = ${so(W/4)} mJ. Từ Wđ = ½mv²: v = √(2·${so(W/4000)}/${so(m)}) = ${so(vm/200)} m/s = ${so(vm/2)} cm/s.`,k:()=>gan(Math.sqrt(2*W/4000/m),vm/200)}}],
  dtE:['TH',r=>{const W=r.pick([20,40,60,80]),A=r.pick([4,5,6,8,10]);return{d:`Hình dưới là đồ thị thế năng (nét liền) và động năng (nét đứt) của một vật dao động điều hoà theo li độ, vẽ cho phần li độ không âm.${doThi({f:[x=>W*x*x/A/A,x=>W*(1-x*x/A/A)],tm:A*1.12,xm:A,ym:W,y0:true,nx:'x (cm)',ny:'W (mJ)',tx:[[A,so(A)]],ty:[[W,so(W)],[0,'0']]})}`,h:'cơ năng của vật',a:W,u:'mJ',w:[W/2,2*W,W/4],s:`Tại x = 0 động năng bằng cơ năng; tại biên x = ${A} cm thế năng bằng cơ năng. Từ đồ thị W = ${W} mJ.`}}]
});
NX(7,{
  so2:['TH',r=>{const n=r.pick([2,3,4]);return{q:`Con lắc lò xo dao động điều hoà. Nếu biên độ dao động tăng lên ${n} lần thì cơ năng của con lắc`,a:`tăng ${n*n} lần.`,w:[`tăng ${n} lần.`,`giảm ${n*n} lần.`,'không đổi.',`tăng ${2*n===n*n?8:2*n} lần.`],s:`W = ½kA² nên A tăng ${n} lần thì W tăng ${n}² = ${n*n} lần.`}}],
  vi:['TH',r=>{const A=r.pick([4,5,6,8,10]);return{q:`${r.pick(VAT)} dao động điều hoà trên trục O${X_} với biên độ ${A} cm, mốc thế năng tại vị trí cân bằng O. Động năng của vật bằng 0 khi vật có li độ`,a:`±${A} cm.`,w:['0 cm.',`±${so(A/2)} cm.`,`±${so(A/4)} cm.`],s:`Động năng bằng 0 khi v = 0, tức là ở hai vị trí biên x = ±${A} cm.`}}],
  cdT:['VD',r=>{const n=r.pick([4,9,16]),h=Math.sqrt(n);return{q:`Tại cùng một nơi, nếu tăng chiều dài dây treo của con lắc đơn lên ${n} lần thì chu kì dao động nhỏ của con lắc`,a:`tăng ${h} lần.`,w:[`tăng ${n} lần.`,`giảm ${h} lần.`,'không đổi.',`giảm ${n} lần.`],s:`T = 2π√(l/g) nên l tăng ${n} lần thì T tăng √${n} = ${h} lần.`}}],
  lxT:['VD',r=>{const n=r.pick([4,9,16]),h=Math.sqrt(n);return{q:`Con lắc lò xo có vật nặng khối lượng ${M_} dao động với chu kì ${T_}. Thay vật nặng bằng vật có khối lượng ${n}${M_} thì chu kì dao động của con lắc là`,a:`${h}${T_}.`,w:[`${n}${T_}.`,`${fr(T_,h)}.`,`${fr(T_,n)}.`,`${T_}.`],s:`T = 2π√(m/k) nên khối lượng tăng ${n} lần thì chu kì tăng √${n} = ${h} lần.`}}]
});
DB(7,{
  d1:['VD',r=>{const [m,k,w]=r.pick(CLLX.filter(c=>c[1]>=20)),A=r.pick([4,6,8,10]),W=.5*k*A*A/10;return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g gắn vào lò xo nhẹ có độ cứng ${k} N/m, dao động điều hoà trên mặt phẳng ngang nhẵn. Khi ở vị trí biên, lò xo biến dạng ${A} cm. Mốc thế năng ở vị trí cân bằng.`,i:[
      [`Động năng cực đại của vật là ${so(W)} mJ.`,`Động năng cực đại của vật là ${so(W/2)} mJ.`,`Wđ<sub>max</sub> = W = ½kA² = ½·${k}·${so(A/100)}² J = ${so(W)} mJ.`],
      [`Khi vật có li độ ${so(A/2)} cm, động năng gấp 3 lần thế năng.`,`Khi vật có li độ ${so(A/2)} cm, động năng bằng thế năng.`,'x = A/2 nên Wt = W/4, Wđ = 3W/4 = 3Wt.'],
      [`Tốc độ của vật khi qua vị trí cân bằng là ${so(A*w/100)} m/s.`,`Tốc độ của vật khi qua vị trí cân bằng là ${so(A*w/50)} m/s.`,`v<sub>max</sub> = ωA = ${w}·${A} = ${A*w} cm/s = ${so(A*w/100)} m/s.`],
      [`Nếu biên độ là ${2*A} cm thì cơ năng của con lắc là ${so(4*W)} mJ.`,`Nếu biên độ là ${2*A} cm thì cơ năng của con lắc là ${so(2*W)} mJ.`,`Biên độ tăng 2 lần thì cơ năng tăng 4 lần: ${so(4*W)} mJ.`]],k:()=>gan(w*w*m,k)}}],
  d2:['VD',r=>{const m=r.pick([.1,.2,.4,.5]),w=r.pick([10,20]),A=r.pick([5,10]),W=.5*m*w*w*A*A/10;return{d:`Một vật khối lượng ${so(m*1000)} g dao động điều hoà theo phương trình ${X_} = ${A}cos ${w}${t_} (cm), ${t_} tính bằng s. Mốc thế năng ở vị trí cân bằng.`,i:[
      [`Cơ năng của vật là ${so(W)} mJ.`,`Cơ năng của vật là ${so(2*W)} mJ.`,`W = ½mω²A² = ½·${so(m)}·${w}²·${so(A/100)}² J = ${so(W)} mJ.`],
      [`Tại ${t_} = 0, thế năng của vật là ${so(W)} mJ.`,`Tại ${t_} = 0, thế năng của vật bằng 0.`,'Tại t = 0 vật ở vị trí biên nên thế năng bằng cơ năng.'],
      [`Khi vật có li độ ${so(.6*A)} cm, động năng của vật là ${so(.64*W)} mJ.`,`Khi vật có li độ ${so(.6*A)} cm, động năng của vật là ${so(.36*W)} mJ.`,`Wđ = W(1 − x²/A²) = ${so(W)}·(1 − 0,36) = ${so(.64*W)} mJ.`],
      [`Khi động năng của vật bằng ${so(W/4)} mJ, tốc độ của vật là ${so(w*A/2)} cm/s.`,`Khi động năng của vật bằng ${so(W/4)} mJ, tốc độ của vật là ${so(w*A/4)} cm/s.`,`Wđ = W/4 nên v = v<sub>max</sub>/2 = ${w*A}/2 = ${so(w*A/2)} cm/s.`]]}}]
});
TA(7,{
  t1:['VD',r=>{const [m,k,w]=r.pick(CLLX.filter(c=>c[1]>=20)),A=r.pick([4,6,8,10]),W=.5*k*A*A/10;return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo có độ cứng ${k} N/m dao động điều hoà trên mặt phẳng ngang nhẵn với cơ năng ${so(W)} mJ.`,p:[
      ['Tính biên độ dao động và tốc độ cực đại của vật.',[[`A = √(2W/k) = √(2·${so(W/1000)}/${k}) = ${so(A/100)} m = ${A} cm`,.25],[`v<sub>max</sub> = A√(k/m) = ${A}·${w} = ${A*w} cm/s`,.25]]],
      ['Tìm li độ của vật tại vị trí động năng gấp 3 lần thế năng.',[['Wđ = 3Wt nên W = 4Wt, suy ra A² = 4x²',.25],[`x = ±A/2 = ±${so(A/2)} cm`,.25]]]],k:()=>gan(k/m,w*w)}}],
  t2:['VDC',r=>{const [m,k,w]=r.pick(CLLX.filter(c=>c[1]>=20)),A=r.pick([5,10]),x=.6*A,W=.5*k*A*A/10;return{d:`Con lắc lò xo gồm vật nhỏ khối lượng ${so(m*1000)} g và lò xo có độ cứng ${k} N/m đặt nằm ngang trên mặt phẳng nhẵn. Từ vị trí cân bằng, kéo vật ${so(x)} cm rồi truyền cho vật tốc độ ${so(.8*A*w)} cm/s dọc theo trục lò xo.`,p:[
      ['Tính cơ năng của con lắc ngay sau khi truyền vận tốc.',[[`Wt = ½kx² = ½·${k}·${so(x/100)}² = ${so(.36*W/1000)} J; Wđ = ½mv² = ½·${so(m)}·${so(.8*A*w/100)}² = ${so(.64*W/1000)} J`,.25],[`W = Wt + Wđ = ${so(W/1000)} J`,.25]]],
      ['Tính biên độ dao động và tốc độ của vật khi qua vị trí cân bằng.',[[`A = √(2W/k) = ${so(A/100)} m = ${A} cm`,.25],[`v<sub>max</sub> = √(2W/m) = ${so(A*w/100)} m/s`,.25]]]],k:()=>gan(.5*m*(.8*A*w/100)**2+.5*k*(x/100)**2,W/1000)}}],
  t3:['VDC',r=>{const l=r.pick([.5,.8,1,1.2]),al=r.pick([5,6,8]),m=r.pick([.1,.2,.5]),h=l*(1-Math.cos(al*Math.PI/180)),W=m*9.8*h,v=Math.sqrt(2*9.8*h);return{d:`Con lắc đơn gồm vật nhỏ khối lượng ${so(m*1000)} g treo vào sợi dây nhẹ dài ${so(l)} m, ở nơi có ${G_} = 9,8 m/s². Kéo con lắc lệch khỏi phương thẳng đứng góc ${al}° rồi thả nhẹ. Bỏ qua lực cản, mốc thế năng ở vị trí cân bằng.`,p:[
      ['Tính cơ năng của con lắc theo đơn vị mJ (làm tròn đến hàng phần trăm).',[['Tại vị trí thả: W = Wt = mgl(1 − cosα)',.25],[`W = ${so(m)}·9,8·${so(l)}·(1 − cos ${al}°) ≈ ${so(lam(W*1000,2))} mJ`,.25]]],
      ['Tính tốc độ của vật khi qua vị trí cân bằng theo đơn vị m/s (làm tròn đến hàng phần trăm).',[['Tại vị trí cân bằng: ½mv² = W',.25],[`v = √(2gl(1 − cosα)) ≈ ${so(lam(v,2))} m/s`,.25]]]]}}]
});
