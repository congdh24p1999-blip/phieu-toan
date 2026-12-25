/* ================================================================
   Hoá học 11 – Chương 1. Cân bằng hoá học (Bài 1, 2), Chương 2. Nitrogen – Sulfur (Bài 4 – 8), SGK Kết nối tri thức
   ================================================================ */
LY_G=11;
{
/* ---------------- Bài 1. Khái niệm về cân bằng hoá học ---------------- */
const P1=[
  ['Phản ứng thuận nghịch xảy ra theo hai chiều ngược nhau trong cùng điều kiện.','Phản ứng thuận nghịch xảy ra theo hai chiều ngược nhau ở hai điều kiện khác nhau.','Định nghĩa phản ứng thuận nghịch.'],
  ['Ở trạng thái cân bằng, tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.','Ở trạng thái cân bằng, tốc độ phản ứng thuận và phản ứng nghịch đều bằng không.','Cân bằng hoá học là cân bằng động.'],
  ['Ở trạng thái cân bằng, nồng độ các chất không thay đổi theo thời gian.','Ở trạng thái cân bằng, nồng độ các chất phản ứng luôn bằng nồng độ các sản phẩm.','Nồng độ không đổi nhưng không nhất thiết bằng nhau.'],
  ['Ở trạng thái cân bằng, phản ứng thuận và phản ứng nghịch vẫn tiếp tục xảy ra.','Ở trạng thái cân bằng, các chất ngừng phản ứng với nhau.','Hai phản ứng xảy ra với tốc độ bằng nhau.'],
  ['Hằng số cân bằng của một phản ứng xác định chỉ phụ thuộc nhiệt độ.','Hằng số cân bằng của một phản ứng xác định phụ thuộc nồng độ ban đầu của các chất.',`${KC} chỉ phụ thuộc bản chất phản ứng và nhiệt độ.`],
  ['Chất xúc tác không làm chuyển dịch cân bằng.','Chất xúc tác làm cân bằng chuyển dịch theo chiều thuận.','Chất xúc tác làm tăng tốc độ phản ứng thuận và nghịch với số lần bằng nhau.'],
  ['Khi tăng nhiệt độ, cân bằng chuyển dịch theo chiều phản ứng thu nhiệt.','Khi tăng nhiệt độ, cân bằng chuyển dịch theo chiều phản ứng toả nhiệt.','Chiều làm giảm tác động của việc tăng nhiệt độ.'],
  ['Biểu thức hằng số cân bằng không biểu diễn nồng độ của chất rắn.','Biểu thức hằng số cân bằng phải có nồng độ của chất rắn.','Nồng độ chất rắn được coi là không đổi.']];
LT(1,'cb','NB','cân bằng hoá học',P1);
DEM(1,'dem','TH','cân bằng hoá học',P1);
CH(1,{kn:['NB',[
  ['Mối quan hệ giữa tốc độ phản ứng thuận v_{t} và tốc độ phản ứng nghịch v_{n} ở trạng thái cân bằng là','v_{t} = v_{n} ≠ 0.',['v_{t} = 2v_{n}.','v_{t} = v_{n} = 0.','v_{t} = 0,5v_{n}.'],'Cân bằng hoá học là cân bằng động.'],
  ['Yếu tố nào sau đây làm thay đổi giá trị hằng số cân bằng của một phản ứng?','Nhiệt độ.',['Nồng độ.','Áp suất.','Chất xúc tác.'],'Hằng số cân bằng chỉ phụ thuộc nhiệt độ và bản chất phản ứng.'],
  ['Yếu tố nào sau đây <b>không</b> làm chuyển dịch cân bằng hoá học?','Chất xúc tác.',['Nhiệt độ.','Nồng độ.','Áp suất.'],'Chất xúc tác chỉ giúp hệ nhanh đạt trạng thái cân bằng.'],
  ['Kí hiệu nào được dùng trong phương trình hoá học của phản ứng thuận nghịch?','⇌',['→','=','↑'],'Hai nửa mũi tên ngược chiều nhau.']]],
  tn1:['TH',[
  ['Ngâm ống nghiệm kín chứa khí NO2 (nâu đỏ) và N2O4 (không màu) vào cốc nước đá. Biết 2NO2(g) <-> N2O4(g) có biến thiên enthalpy âm. Hiện tượng quan sát được là','màu nâu đỏ nhạt dần.',['màu nâu đỏ đậm dần.','màu khí không đổi.','khí chuyển sang màu xanh.'],'Giảm nhiệt độ, cân bằng chuyển dịch theo chiều toả nhiệt (tạo N₂O₄ không màu).'],
  ['Thêm vài tinh thể CH3COONa vào dung dịch CH3COONa có phenolphthalein (màu hồng nhạt), màu dung dịch đậm hơn. Cân bằng CH3COONa + H2O <-> CH3COOH + NaOH đã','chuyển dịch theo chiều thuận.',['chuyển dịch theo chiều nghịch.','không chuyển dịch.','dừng lại.'],'Tăng nồng độ chất đầu, cân bằng chuyển dịch theo chiều làm giảm nồng độ chất đó.'],
  ['Nhỏ thêm vài giọt CH3COOH vào dung dịch CH3COONa có phenolphthalein (màu hồng nhạt). Biết cân bằng CH3COONa + H2O <-> CH3COOH + NaOH. Hiện tượng quan sát được là','màu hồng nhạt dần.',['màu hồng đậm dần.','xuất hiện kết tủa.','có khí thoát ra.'],'Cân bằng chuyển dịch theo chiều nghịch, nồng độ NaOH giảm.']]]
});
const CB=[['N2(g) + 3H2(g) <-> 2NH3(g)',-92],['2SO2(g) + O2(g) <-> 2SO3(g)',-198],['H2(g) + I2(g) <-> 2HI(g)',-9.6],['CaCO3(s) <-> CaO(s) + CO2(g)',176],['N2(g) + O2(g) <-> 2NO(g)',180.6],['CO(g) + H2O(g) <-> H2(g) + CO2(g)',-41],['PCl5(g) <-> PCl3(g) + Cl2(g)',88],['2NO2(g) <-> N2O4(g)',-58],['C(s) + CO2(g) <-> 2CO(g)',172]];
const bk=c=>c.replace(/\((g|s|l|aq)\)$/,''),nk=v=>v.filter(x=>/\(g\)$/.test(x[1])).reduce((a,x)=>a+x[0],0);
const kc=(p,o={})=>{const [a,b]=docPT(p).map(v=>v.filter(x=>o.ran||!/\(s\)$/.test(x[1])).map(([n,c])=>`[${bk(c)}]${n>1&&!o.m1?sup(n):''}`).join('·')||'1');const [t,m]=o.nguoc?[b,a]:[a,b];return t==='1'?m:m==='1'?fr('1',t):fr(m,t)};
NX(1,{
  kc:['TH',r=>{const p=r.pick(CB.filter(x=>/ 3H2| O2\(g\) <-> 2SO3|2HI|2CO\(g\)|2NO\(g\)|N2O4/.test(x[0])))[0],w=[kc(p,{nguoc:1}),kc(p,{m1:1}),kc(p,{m1:1,nguoc:1})];return{q:`Biểu thức hằng số cân bằng của phản ứng ${p} là`,a:`${KC} = ${kc(p)}.`,w:w.map(x=>`${KC} = ${x}.`),s:`Tử số là tích nồng độ sản phẩm, mẫu số là tích nồng độ chất đầu, số mũ là hệ số${/\(s\)/.test(p)?'; không biểu diễn nồng độ chất rắn':''}.`}}],
  nhiet:['TH',r=>{const [p,h]=r.pick(CB),t=r.chance(.5),th=(h>0)===t;return{q:`Cho cân bằng: ${p}; ${DHr} = ${am(h,'kJ')}. Khi ${t?'tăng':'giảm'} nhiệt độ của hệ, cân bằng`,a:`chuyển dịch theo chiều ${th?'thuận':'nghịch'}.`,w:[`chuyển dịch theo chiều ${th?'nghịch':'thuận'}.`,'không chuyển dịch.','chuyển dịch theo chiều thuận rồi theo chiều nghịch.'],s:`Phản ứng thuận ${h>0?'thu nhiệt':'toả nhiệt'}. ${t?'Tăng nhiệt độ: cân bằng chuyển dịch theo chiều thu nhiệt':'Giảm nhiệt độ: cân bằng chuyển dịch theo chiều toả nhiệt'} (chiều ${th?'thuận':'nghịch'}).`}}],
  ap:['TH',r=>{const [p]=r.pick(CB),[a,b]=docPT(p),x=nk(a),y=nk(b),t=r.chance(.5),k=x===y?0:(x>y)===t?1:-1,T=['chuyển dịch theo chiều nghịch.','không chuyển dịch.','chuyển dịch theo chiều thuận.'];return{q:`Cho cân bằng: ${p}. Khi ${t?'tăng':'giảm'} áp suất chung của hệ (nhiệt độ không đổi), cân bằng`,a:T[k+1],w:[...T.filter((_,i)=>i!==k+1),'chuyển dịch đồng thời theo cả hai chiều.'],s:`Số mol khí: vế trái ${x}, vế phải ${y}. ${k?`${t?'Tăng áp suất: chuyển dịch theo chiều giảm số mol khí':'Giảm áp suất: chuyển dịch theo chiều tăng số mol khí'}.`:'Hai vế bằng nhau nên áp suất không ảnh hưởng.'}`}}],
  nd:['TH',r=>{const [p]=r.pick(CB.filter(x=>!/\(s\)/.test(x[0]))),[a,b]=docPT(p),tr=r.chance(.5),c=bk(r.pick(tr?a:b)[1]),t=r.chance(.5),th=tr===t;return{q:`Cho cân bằng: ${p}. Khi ${t?'thêm':'lấy bớt'} ${c} ${t?'vào':'ra khỏi'} hệ ở nhiệt độ và thể tích không đổi, cân bằng`,a:`chuyển dịch theo chiều ${th?'thuận':'nghịch'}.`,w:[`chuyển dịch theo chiều ${th?'nghịch':'thuận'}.`,'không chuyển dịch.','chuyển dịch theo chiều tăng áp suất.'],s:`Cân bằng chuyển dịch theo chiều làm ${t?'giảm':'tăng'} nồng độ ${c}, tức chiều ${th?'thuận':'nghịch'}.`}}]
});
PL(1,'aps','TH',{n:'Cân bằng',p:'chuyển dịch theo chiều thuận khi tăng áp suất',g:'Tăng áp suất, cân bằng chuyển dịch theo chiều giảm số mol khí.'},['N2(g) + 3H2(g) <-> 2NH3(g)','2SO2(g) + O2(g) <-> 2SO3(g)','2NO2(g) <-> N2O4(g)','CO(g) + 2H2(g) <-> CH3OH(g)'],['H2(g) + I2(g) <-> 2HI(g)','CaCO3(s) <-> CaO(s) + CO2(g)','PCl5(g) <-> PCl3(g) + Cl2(g)','N2(g) + O2(g) <-> 2NO(g)']);
BT(1,{
  kcs:['VD',r=>{const x=r.pick([.1,.2,.3,.4]),y=r.pick([.1,.2,.5]),z=r.pick([.2,.4,.5,.6,.8]),K=z*z/(x*y);return{d:`Cho cân bằng: H2(g) + I2(g) <-> 2HI(g). Ở nhiệt độ T, nồng độ các chất ở trạng thái cân bằng là [H2] = ${so(x)} M, [I2] = ${so(y)} M, [HI] = ${so(z)} M.`,h:`giá trị hằng số cân bằng ${KC} của phản ứng ở nhiệt độ T`,a:K,tr:1,u:'',w:[z/(x*y),1/K,2*z/(x*y)===z*z/(x*y)?3*K:2*z/(x*y)],s:`${KC} = ${so(z)}²/(${so(x)}·${so(y)}) ${gan(lam(K,1),K)?'=':'≈'} ${so(lam(K,1))}.`}}],
  kcn:['VD',r=>{const a=r.pick([1,2]),x=r.pick([.2,.4,.5,.6,.8].filter(v=>v<a*.9)),t=a-x,K=(2*x)**2/(t*t);return{d:`Cho ${a} mol H2 và ${a} mol I2 vào bình kín dung tích 1 L, xảy ra phản ứng: H2(g) + I2(g) <-> 2HI(g). Ở trạng thái cân bằng có ${so(2*x)} mol HI.`,h:`hằng số cân bằng ${KC} của phản ứng`,a:K,tr:2,u:'',w:[2*x/(t*t),K/4,4*x*x/(a*a)],s:`[H₂] = [I₂] = ${a} − ${so(x)} = ${so(t)} M; [HI] = ${so(2*x)} M. ${KC} = ${so(2*x)}²/${so(t)}² ${gan(lam(K,2),K)?'=':'≈'} ${so(lam(K,2))}.`}}],
  hs:['VD',r=>{const a=r.pick([1,2,4]),h=r.pick([20,25,40,30]),x=a*h/100;return{d:`Cho ${a} mol N2 và ${3*a} mol H2 vào bình kín có xúc tác thích hợp, đun nóng tới khi phản ứng N2(g) + 3H2(g) <-> 2NH3(g) đạt trạng thái cân bằng, hiệu suất phản ứng là ${h}%.`,h:'số mol NH3 thu được',a:2*x,u:'mol',w:[x,3*x,4*a-2*x],s:`n(N₂) phản ứng = ${a}·${h}% = ${so(x)} mol; n(NH₃) = 2·${so(x)} = ${so(2*x)} mol.`}}],
  cbn:['VDC',r=>{const [a,x]=r.pick([[1,.5],[2,1],[1,.8],[3,1.5],[2,1.6],[1,.6],[3,2]]),K=lam((2*x)**2/(a-x)**2,2);return{d:`Ở nhiệt độ T, phản ứng H2(g) + I2(g) <-> 2HI(g) có ${KC} = ${so((2*x)**2/(a-x)**2)}. Cho ${a} mol H2 và ${a} mol I2 vào bình kín dung tích 1 L ở nhiệt độ T.`,h:'nồng độ HI ở trạng thái cân bằng',a:2*x,u:'M',w:[x,a-x,2*x+.2],s:`Gọi x là nồng độ H₂ phản ứng: (2x)²/(${a} − x)² = ${so((2*x)**2/(a-x)**2)} → 2x/(${a} − x) = ${so(2*x/(a-x))} → x = ${so(x)}; [HI] = 2x = ${so(2*x)} M.`}}]
});
DB(1,{
  ds:['TH',r=>{const [p,h]=r.pick(CB.filter(x=>/NH3|SO3|2HI/.test(x[0]))),[a,b]=docPT(p),x=nk(a),y=nk(b);return{d:`Xét cân bằng trong bình kín: ${p}; ${DHr} = ${am(h,'kJ')}.`,i:[
    ['Phản ứng thuận là phản ứng toả nhiệt.','Phản ứng thuận là phản ứng thu nhiệt.',`${DHr} < 0.`],['Khi tăng nhiệt độ, cân bằng chuyển dịch theo chiều nghịch.','Khi tăng nhiệt độ, cân bằng chuyển dịch theo chiều thuận.','Chiều nghịch là chiều thu nhiệt.'],
    x===y?['Áp suất không ảnh hưởng đến cân bằng này.','Khi tăng áp suất, cân bằng chuyển dịch theo chiều thuận.','Số mol khí hai vế bằng nhau.']:['Khi tăng áp suất, cân bằng chuyển dịch theo chiều thuận.','Khi tăng áp suất, cân bằng chuyển dịch theo chiều nghịch.',`Số mol khí giảm từ ${x} xuống ${y} theo chiều thuận.`],
    ['Thêm chất xúc tác không làm cân bằng chuyển dịch.','Thêm chất xúc tác làm tăng hiệu suất phản ứng thuận.','Xúc tác chỉ giúp hệ nhanh đạt cân bằng.']]}}],
  dt:['TH',r=>({d:`Cho phản ứng thuận nghịch H2(g) + I2(g) <-> 2HI(g), ban đầu chỉ có H2 và I2. Sự thay đổi tốc độ phản ứng thuận (đường 1) và phản ứng nghịch (đường 2) theo thời gian được biểu diễn như hình.${hinhCt([{f:v=>.42+.5*Math.exp(-6*v),t:''},{f:v=>.42*(1-Math.exp(-6*v)),t:''}],[[.62,'t₁']],'Tốc độ').replace('</svg>',tx_(62,34,'(1)',11,'start')+tx_(78,122,'(2)',11,'start')+'</svg>')}`,i:[
    ['Tốc độ phản ứng thuận giảm dần cho đến khi đạt trạng thái cân bằng.','Tốc độ phản ứng thuận tăng dần cho đến khi đạt trạng thái cân bằng.','Nồng độ H₂, I₂ giảm dần.'],['Ở thời điểm ban đầu, tốc độ phản ứng nghịch bằng không.','Ở thời điểm ban đầu, tốc độ phản ứng nghịch lớn nhất.','Lúc đầu chưa có HI.'],
    ['Từ thời điểm t_{1}, nồng độ HI không thay đổi.','Từ thời điểm t_{1}, nồng độ HI tiếp tục tăng.','Hệ đã đạt trạng thái cân bằng.'],['Từ thời điểm t_{1}, phản ứng thuận vẫn xảy ra.','Từ thời điểm t_{1}, phản ứng thuận dừng lại.','Cân bằng động: v thuận = v nghịch ≠ 0.']]})]
});
TA(1,{
  t1:['VD',r=>{const x=r.pick([.1,.2,.4]),y=r.pick([.1,.2,.5]),z=r.pick([.2,.4,.6]),K=z*z/(x*x*y);return{d:`Cho cân bằng: 2SO2(g) + O2(g) <-> 2SO3(g); ${DHr} = −198 kJ.`,p:[
    ['Viết biểu thức hằng số cân bằng của phản ứng.',[[`${KC} = ${kc('2SO2(g) + O2(g) <-> 2SO3(g)')}`,.25]]],[`Tính ${KC} biết ở trạng thái cân bằng [SO2] = ${so(x)} M; [O2] = ${so(y)} M; [SO3] = ${so(z)} M.`,[[`${KC} = ${so(z)}²/(${so(x)}²·${so(y)}) = ${so(lam(K,2))}`.replace(' = '+so(lam(K,2)),` ${gan(lam(K,2),K)?'=':'≈'} ${so(lam(K,2))}`),.25]]],
    ['Cân bằng chuyển dịch theo chiều nào khi tăng nhiệt độ, khi tăng áp suất? Giải thích.',[['Tăng nhiệt độ: chiều nghịch (chiều thu nhiệt)',.25],['Tăng áp suất: chiều thuận (chiều giảm số mol khí từ 3 xuống 2)',.25]]]]}}],
  t2:['VDC',r=>{const a=r.pick([1,2]),x=a*r.pick([.2,.25,.4,.5]),V=r.pick([1,2,.5]);const n=a-x,h=3*a-3*x,m=2*x,K=(m/V)**2/((n/V)*(h/V)**3);return{d:`Cho ${a} mol N2 và ${3*a} mol H2 vào bình kín dung tích ${so(V)} L. Khi phản ứng N2(g) + 3H2(g) <-> 2NH3(g) đạt trạng thái cân bằng, trong bình có ${so(m)} mol NH3.`,p:[
    ['Tính số mol N2, H2 ở trạng thái cân bằng.',[[`n(N₂) phản ứng = ${so(x)} mol, n(H₂) phản ứng = ${so(3*x)} mol`,.25],[`Còn lại ${so(n)} mol N₂ và ${so(h)} mol H₂`,.25]]],
    [`Tính hằng số cân bằng ${KC} (làm tròn đến hàng phần trăm).`,[[`[N₂] = ${so(lam(n/V,3))} M; [H₂] = ${so(lam(h/V,3))} M; [NH₃] = ${so(lam(m/V,3))} M`,.25],[`${KC} = ${so(lam(m/V,3))}²/(${so(lam(n/V,3))}·${so(lam(h/V,3))}³) ≈ ${so(lam(K,2))}`,.25]]]]}}]
});
/* ---------------- Bài 2. Cân bằng trong dung dịch nước ---------------- */
const P2=[
  ['Chất điện li mạnh là chất khi tan trong nước, các phân tử hoà tan đều phân li ra ion.','Chất điện li mạnh là chất tan rất nhiều trong nước.','Mạnh hay yếu tuỳ mức độ phân li, không phải độ tan.'],
  ['Theo thuyết Brønsted – Lowry, acid là chất cho proton.','Theo thuyết Brønsted – Lowry, acid là chất nhận proton.','Acid cho H⁺, base nhận H⁺.'],
  ['Dung dịch có pH < 7 có môi trường acid.','Dung dịch có pH < 7 có môi trường base.','pH < 7: acid; pH = 7: trung tính; pH > 7: base.'],
  ['Ion HCO3^- có tính lưỡng tính.','Ion CO3^2- có tính lưỡng tính.','HCO₃⁻ vừa cho vừa nhận được proton; CO₃²⁻ chỉ nhận proton.'],
  ['Khi pH tăng 1 đơn vị, nồng độ H^+ giảm 10 lần.','Khi pH tăng 1 đơn vị, nồng độ H^+ tăng 10 lần.','[H⁺] = 10^{–pH}.'],
  ['Dung dịch Na2CO3 có môi trường base.','Dung dịch Na2CO3 có môi trường trung tính.','CO3^2- + H2O <-> HCO3^- + OH^-.'],
  ['Dung dịch AlCl3 có môi trường acid.','Dung dịch AlCl3 có môi trường base.','Al³⁺ bị thuỷ phân tạo H⁺.'],
  ['Chuẩn độ là phương pháp xác định nồng độ của một chất bằng một dung dịch chuẩn đã biết nồng độ.','Chuẩn độ là phương pháp xác định khối lượng riêng của một dung dịch.','Dựa vào thể tích các dung dịch phản ứng vừa đủ.']];
LT(2,'dl','NB','sự điện li, acid – base và pH',P2);
DEM(2,'dem','TH','sự điện li, acid – base và pH',P2);
PL(2,'dlm','NB',{n:'Chất',p:'là chất điện li mạnh',g:'Acid mạnh, base mạnh và hầu hết các muối là chất điện li mạnh.'},['HCl','HNO3','NaOH','KNO3','Ba(OH)2','CH3COONa','Na2CO3'],['CH3COOH','HF','H2O','Mg(OH)2','C2H5OH']);
PL(2,'mt','TH',{n:'Dung dịch',p:'có pH > 7',g:'Dung dịch base và dung dịch muối của base mạnh với acid yếu có pH > 7.'},['NaOH','Na2CO3','CH3COONa','NH3','K2CO3'],['HCl','NaCl','NH4Cl','AlCl3','KNO3','FeCl3']);
PL(2,'ax','TH',{n:'Ion',p:'đóng vai trò base theo thuyết Brønsted – Lowry khi tác dụng với nước',kp:'<b>không</b> đóng vai trò base theo thuyết Brønsted – Lowry khi tác dụng với nước',g:'Base là chất nhận proton.'},['CO3^2-','S^2-','CH3COO^-','PO4^3-'],['NH4^+','Al^3+','Fe^3+','Na^+']);
CH(2,{
  bl:['TH',[
    ['Trong phản ứng NH3 + H2O <-> NH4^+ + OH^-, theo chiều thuận, H2O đóng vai trò','acid.',['base.','chất khử.','chất oxi hoá.'],'H₂O cho proton nên là acid.'],
    ['Trong phản ứng CH3COOH + H2O <-> CH3COO^- + H3O^+, theo chiều thuận, H2O đóng vai trò','base.',['acid.','chất khử.','chất xúc tác.'],'H₂O nhận proton nên là base.'],
    ['Trong phản ứng CO3^2- + H2O <-> HCO3^- + OH^-, theo chiều thuận, ion CO3^2- là','base.',['acid.','chất lưỡng tính.','chất oxi hoá.'],'CO₃²⁻ nhận proton.'],
    ['Trong phản ứng HF + H2O <-> F^- + H3O^+, theo chiều nghịch, chất đóng vai trò acid là','H3O^+.',['F^-.','H2O.','HF.'],'H₃O⁺ cho proton cho F⁻.']]],
  cct:['NB',[
    ['Dung dịch nào sau đây làm quỳ tím chuyển màu xanh?','NaOH.',['HCl.','NaCl.','H2SO4.'],'Dung dịch base làm quỳ tím hoá xanh.'],
    ['Dung dịch nào sau đây làm phenolphthalein chuyển màu hồng?','KOH.',['HNO3.','KNO3.','CH3COOH.'],'Phenolphthalein chuyển hồng trong môi trường base (pH từ khoảng 8).'],
    ['Phương trình điện li nào sau đây viết đúng?','HCl -> H^+ + Cl^-',['CH3COOH --> CH3COO^- + H^+ (mũi tên một chiều)','Na2SO4 --> 2Na^+ + SO4^-','HF --> H^+ + F^- (mũi tên một chiều)'],'Acid yếu CH₃COOH, HF dùng mũi tên hai chiều; ion sulfate mang điện tích 2−.'],
    ['Dung dịch chất nào sau đây dẫn điện được?','NaCl.',['C2H5OH.','C12H22O11 (saccharose).','C3H5(OH)3 (glycerol).'],'NaCl là chất điện li.']]],
  pht:['TH',[
    ['Đất chua có pH thấp. Để khử chua cho đất, người ta thường bón','vôi bột (CaO).',['phân đạm NH4Cl.','phân kali KCl.','muối ăn NaCl.'],'CaO tác dụng với nước tạo Ca(OH)₂ trung hoà acid trong đất.'],
    ['Người bị dư acid dạ dày thường dùng thuốc muối chứa','NaHCO3.',['NaCl.','NH4Cl.','Na2SO4.'],'NaHCO3 + HCl -> NaCl + CO2 + H2O.'],
    ['Khi cho dung dịch Al2(SO4)3 (có trong phèn chua) vào nước đục, nước trong hơn nhờ tạo thành chất kết tủa','Al(OH)3.',['Al2O3.','K2SO4.','AlCl3.'],'Al³⁺ bị thuỷ phân tạo Al(OH)₃ dạng keo kéo theo chất lơ lửng lắng xuống.']]],
  tn2:['TH',[
    ['Khi chuẩn độ dung dịch NaOH bằng dung dịch HCl chuẩn với chỉ thị phenolphthalein (dung dịch NaOH ở bình tam giác), dấu hiệu kết thúc chuẩn độ là dung dịch trong bình','mất màu hồng.',['chuyển sang màu hồng.','chuyển sang màu xanh.','xuất hiện kết tủa trắng.'],'Hết NaOH, phenolphthalein trở lại không màu.'],
    ['Dụng cụ dùng để lấy chính xác 10 mL dung dịch HCl trong thí nghiệm chuẩn độ là','pipette.',['cốc thuỷ tinh.','ống nghiệm.','bình cầu.'],'Pipette 10 mL lấy chính xác thể tích.'],
    ['Trong thí nghiệm chuẩn độ, dung dịch được nhỏ từ từ xuống bình tam giác từ dụng cụ nào sau đây?','Burette.',['Phễu chiết.','Ống đong.','Bình tia.'],'Burette có khoá và vạch chia chính xác.']]]
});
const lgh=c=>-Math.log10(c);
NX(2,{mdl:['TH',r=>{const [f,a,b,na,nb]=r.pick([['Na2SO4','Na^+','SO4^2-',2,1],['MgCl2','Mg^2+','Cl^-',1,2],['Al(NO3)3','Al^3+','NO3^-',1,3],['K2CO3','K^+','CO3^2-',2,1],['Ba(OH)2','Ba^2+','OH^-',1,2]]),c=r.pick([.1,.2,.05]);const t=(x,y)=>`[${a}] = ${so(x)} M; [${b}] = ${so(y)} M.`;return{q:`Trong dung dịch ${f} ${so(c)} M (bỏ qua sự điện li của nước và sự thuỷ phân của các ion), nồng độ các ion là`,a:t(na*c,nb*c),w:[t(c,c),t(nb*c,na*c),t((na+1)*c,(nb+1)*c)],s:`${f} -> ${na>1?na:''}${a} + ${nb>1?nb:''}${b}.`}}]});
BT(2,{
  ph:['TH',r=>{const n=r.pick([1,2,3,4]),ac=r.pick(['HCl','HNO3']);return{d:`Dung dịch ${ac} có nồng độ ${so(10**-n)} M.`,h:'pH của dung dịch',a:n,u:'',w:[14-n,n+1,n+7],s:`[H⁺] = ${so(10**-n)} = 10${sup(MINUS+n)} M nên pH = ${n}.`}}],
  phb:['TH',r=>{const n=r.pick([1,2,3]),b=r.pick(['NaOH','KOH']);return{d:`Dung dịch ${b} có nồng độ ${so(10**-n)} M ở 25 °C.`,h:'pH của dung dịch',a:14-n,u:'',w:[n,14-n-1,7+n],s:`[OH⁻] = 10${sup(MINUS+n)} M nên [H⁺] = 10${sup(MINUS+(14-n))} M, pH = ${14-n}.`}}],
  phh:['VD',r=>{const [ac,k]=r.pick([['Ba(OH)2',2],['Ca(OH)2',2]]),n=r.pick([2,3]),c=10**-n/2;return{d:`Dung dịch ${ac} có nồng độ ${so(c)} M ở 25 °C (coi ${ac} phân li hoàn toàn).`,h:'pH của dung dịch',a:14-n,u:'',w:[n,14-n+1,14-2*n===14-n+1?6:14-2*n],s:`[OH⁻] = 2·${so(c)} = ${so(10**-n)} M; [H⁺] = 10${sup(MINUS+(14-n))} M; pH = ${14-n}.`}}],
  pl:['TH',r=>{const V=r.pick([10,20,50]),n=r.pick([1,2]),p=r.pick([1,2]);return{d:`Pha loãng ${V} mL dung dịch HCl có pH = ${p} bằng nước để được ${so(V*10**n)} mL dung dịch.`,h:'pH của dung dịch thu được',a:p+n,u:'',w:[p+n+1,p*10**n>14?p+n+2:p*10**n,p-n<=0?p+n+3:p-n],s:`Thể tích tăng ${10**n} lần nên [H⁺] giảm ${10**n} lần, pH tăng ${n} đơn vị: pH = ${p+n}.`}}],
  cd:['VD',r=>{const V=10,c=.1,v=r.pick([9.5,9.8,10.2,10.5,12.5,8,12]),x=c*V/v;return{d:`Để chuẩn độ 10,0 mL dung dịch HCl 0,1 M cần dùng vừa hết ${v.toFixed(1).replace('.',',')} mL dung dịch NaOH.`,h:'nồng độ của dung dịch NaOH',a:x,tr:3,u:'M',w:[c*v/V,x*2,x/2],s:`C(NaOH) = 0,1·10/${so(v)} ${gan(lam(x,3),x)?'=':'≈'} ${so(lam(x,3))} M.`}}],
  tron:['VDC',r=>{const V=r.pick([100,200,50]),[a,b,p]=r.pick([[.3,.1,1],[.12,.1,2],[.22,.2,2],[.1,.3,13],[.1,.12,12],[.4,.2,1],[.2,.22,12],[.2,.4,13]]);const d=lam((a-b)/2,4),H=d>0;return{d:`Trộn ${V} mL dung dịch HCl ${so(a)} M với ${V} mL dung dịch NaOH ${so(b)} M ở 25 °C.`,h:'pH của dung dịch thu được',a:p,u:'',w:[14-p,p>7?p-1:p+1,7],s:`${H?`HCl dư: [H⁺] = (${so(a)} − ${so(b)})/2 = ${so(d)} M`:`NaOH dư: [OH⁻] = (${so(b)} − ${so(a)})/2 = ${so(-d)} M`} (thể tích tăng gấp đôi) nên pH = ${p}.`}}],
  bt:['VD',r=>{const x=r.pick([.1,.2]),y=r.pick([.1,.2,.3]),z=r.pick([.1,.2]),t=x+2*y-z;return{d:`Một dung dịch chứa ${so(x)} mol Na^+, ${so(y)} mol Mg^2+, ${so(z)} mol Cl^- và a mol NO3^-.`,h:'giá trị của a',a:t,u:'',w:[x+y-z>0?x+y-z:t+.3,x+2*y+z,t/2],s:`Bảo toàn điện tích: ${so(x)} + 2·${so(y)} = ${so(z)} + a → a = ${so(t)}.`}}]
});
DB(2,{
  ds:['TH',r=>{const n=r.pick([1,2,3]),c=so(10**-n);return{d:`Có hai dung dịch cùng nồng độ ${c} M: dung dịch (1) là HCl, dung dịch (2) là CH3COOH.`,i:[
    [`pH của dung dịch (1) bằng ${n}.`,`pH của dung dịch (1) bằng ${14-n}.`,`HCl phân li hoàn toàn: [H⁺] = 10${sup(MINUS+n)} M.`],[`pH của dung dịch (2) lớn hơn ${n}.`,`pH của dung dịch (2) nhỏ hơn ${n}.`,'CH₃COOH phân li một phần nên [H⁺] nhỏ hơn.'],
    ['Dung dịch (1) dẫn điện tốt hơn dung dịch (2).','Dung dịch (2) dẫn điện tốt hơn dung dịch (1).','Nồng độ ion trong dung dịch (1) lớn hơn.'],['Trung hoà 10 mL mỗi dung dịch cần cùng số mol NaOH.','Trung hoà 10 mL dung dịch (2) cần ít NaOH hơn dung dịch (1).','Số mol acid bằng nhau, phản ứng với NaOH theo tỉ lệ 1 : 1.']]}}],
  tn3:['TH',r=>({d:'Dùng giấy pH thử các dung dịch cùng nồng độ 0,1 M: Na2CO3, NaCl, AlCl3.',i:[['Dung dịch Na2CO3 có pH > 7.','Dung dịch Na2CO3 có pH = 7.','Ion CO₃²⁻ nhận proton của nước tạo OH⁻.'],['Dung dịch AlCl3 có pH < 7.','Dung dịch AlCl3 có pH > 7.','Al³⁺ thuỷ phân tạo H⁺.'],['Dung dịch NaCl có môi trường trung tính.','Dung dịch NaCl có môi trường acid.','Na⁺ và Cl⁻ không bị thuỷ phân.'],['Trộn dung dịch Na2CO3 với dung dịch AlCl3 thu được kết tủa keo trắng.','Trộn dung dịch Na2CO3 với dung dịch AlCl3 không có hiện tượng gì.','2AlCl3 + 3Na2CO3 + 3H2O -> 2Al(OH)3 + 3CO2 + 6NaCl.']]})]
});
TA(2,{
  t1:['TH',r=>{const L=[['HNO3','HNO3 -> H^+ + NO3^-'],['Ba(OH)2','Ba(OH)2 -> Ba^2+ + 2OH^-'],['CH3COOH','CH3COOH <-> CH3COO^- + H^+'],['Al2(SO4)3','Al2(SO4)3 -> 2Al^3+ + 3SO4^2-'],['HF','HF <-> H^+ + F^-'],['K2CO3','K2CO3 -> 2K^+ + CO3^2-'],['FeCl3','FeCl3 -> Fe^3+ + 3Cl^-']],x=r.shuffle(L).slice(0,4);return{d:'Viết phương trình điện li của các chất sau trong nước:',p:x.map(([a,b],i)=>[`${a}.`,[[b,.25]]])}}],
  t2:['VD',r=>{const v=[r.pick([9.8,9.9,10,10.1]),0,0],c=.1;v[1]=lam(v[0]+.1,1);v[2]=lam(v[0]+.2,1);const t=lam(v[1],1),x=c*t/10;return{d:`Chuẩn độ 10 mL dung dịch HCl chưa biết nồng độ bằng dung dịch NaOH 0,1 M, chỉ thị phenolphthalein. Thể tích dung dịch NaOH dùng trong ba lần chuẩn độ là ${v.map(y=>y.toFixed(1).replace('.',',')).join(' mL; ')} mL.`,p:[
    ['Nêu dấu hiệu kết thúc chuẩn độ khi nhỏ dung dịch NaOH vào dung dịch HCl.',[['Dung dịch chuyển từ không màu sang màu hồng nhạt, bền trong khoảng 20 giây',.25]]],['Tính thể tích trung bình của dung dịch NaOH đã dùng.',[[`(${v.map(so).join(' + ')})/3 = ${so(t)} mL`,.25]]],
    ['Tính nồng độ của dung dịch HCl.',[['HCl + NaOH -> NaCl + H2O nên C(HCl)·V(HCl) = C(NaOH)·V(NaOH)',.25],[`C(HCl) = 0,1·${so(t)}/10 = ${so(x)} M`,.25]]]]}}]
});
/* ---------------- Bài 4. Nitrogen ---------------- */
const P4=[
  ['Phân tử N2 có liên kết ba bền vững.','Phân tử N2 có liên kết đôi kém bền.','Năng lượng liên kết N≡N lớn (945 kJ/mol).'],
  ['Ở nhiệt độ thường, nitrogen khá trơ về mặt hoá học.','Ở nhiệt độ thường, nitrogen hoạt động hoá học rất mạnh.','Do liên kết ba bền vững.'],
  ['Nitrogen chiếm khoảng 78% thể tích không khí.','Nitrogen chiếm khoảng 21% thể tích không khí.','Oxygen chiếm khoảng 21%.'],
  ['Khi tác dụng với hydrogen, nitrogen thể hiện tính oxi hoá.','Khi tác dụng với hydrogen, nitrogen thể hiện tính khử.','Số oxi hoá của N giảm từ 0 xuống −3.'],
  ['Khi tác dụng với oxygen, nitrogen thể hiện tính khử.','Khi tác dụng với oxygen, nitrogen thể hiện tính oxi hoá.','Số oxi hoá của N tăng từ 0 lên +2.'],
  ['Nitrogen lỏng được dùng để bảo quản mẫu vật sinh học.','Nitrogen lỏng được dùng để duy trì sự cháy.','Nitrogen lỏng sôi ở −196 °C, không duy trì sự cháy.'],
  ['Khí nitrogen ít tan trong nước.','Khí nitrogen tan rất nhiều trong nước.','N₂ là phân tử không phân cực.']];
LT(4,'n','NB','đơn chất nitrogen',P4);
DEM(4,'dem','TH','đơn chất nitrogen',P4);
PL(4,'ud','NB',{n:'Ứng dụng',p:'là của khí hoặc chất lỏng nitrogen',kp:'<b>không</b> phải của nitrogen',g:'Nitrogen trơ ở nhiệt độ thường, nitrogen lỏng có nhiệt độ rất thấp.'},['Bơm vào túi đóng gói thực phẩm để bảo quản.','Bảo quản mẫu vật phẩm trong y học (nitrogen lỏng).','Sản xuất ammonia.','Tạo khí trơ trong hàn, luyện kim.'],['Duy trì sự hô hấp.','Khử trùng nước sinh hoạt.','Làm nhiên liệu đốt trong bếp gas.','Tẩy trắng bột giấy.']);
CH(4,{
  ct:['NB',[
    ['Vị trí của nguyên tố nitrogen (Z = 7) trong bảng tuần hoàn là','ô 7, chu kì 2, nhóm VA.',['ô 7, chu kì 2, nhóm VIIA.','ô 7, chu kì 3, nhóm VA.','ô 14, chu kì 2, nhóm IVA.'],'Cấu hình electron 1s²2s²2p³.'],
    ['Số liên kết π trong phân tử N2 là','2.',['1.','3.','0.'],'Liên kết ba gồm 1 liên kết σ và 2 liên kết π.'],
    ['Trong vỏ Trái Đất, nitrogen tập trung ở mỏ diêm tiêu Chile có thành phần chính là','NaNO3.',['KNO3.','NH4Cl.','NaNO2.'],'Diêm tiêu Chile là sodium nitrate.'],
    ['Khí chiếm thể tích lớn nhất trong khí quyển Trái Đất là','nitrogen.',['oxygen.','carbon dioxide.','argon.'],'Khoảng 78,1% thể tích.']]],
  tt:['TH',[
    ['Trong những cơn mưa dông có sấm sét, nitrogen trong không khí tác dụng với oxygen tạo thành','NO.',['NO2.','N2O.','HNO3.'],'N2 + O2 <-> 2NO; sau đó NO bị oxi hoá thành NO₂.'],
    ['Quá trình tạo và cung cấp nitrate cho đất từ nước mưa theo sơ đồ','N2 --> NO --> NO2 --> HNO3 --> NO3^-',['N2 --> NH3 --> NO --> N2O --> NO3^-','N2 --> NO2 --> NO --> NH3 --> NO3^-','N2 --> N2O --> NH3 --> HNO3 --> NO3^-'],'N₂ kết hợp O₂ khi có sấm sét, NO bị oxi hoá thành NO₂, NO₂ tác dụng với nước và oxygen tạo HNO₃.'],
    ['Nitrogen kém hoạt động ở nhiệt độ thường là do','phân tử có liên kết ba bền vững.',['nguyên tử có bán kính nhỏ.','phân tử có khối lượng nhỏ.','nitrogen có độ âm điện nhỏ.'],'Năng lượng liên kết N≡N là 945 kJ/mol.'],
    ['Trong phòng thí nghiệm, khí nitrogen có thể thu được bằng phương pháp đẩy nước vì N2','ít tan trong nước.',['nhẹ hơn không khí.','nặng hơn không khí.','tác dụng với nước.'],'N₂ không phân cực, rất ít tan trong nước.']]]
});
NX(4,{
  soh:['TH',r=>{const L=[['NH3',MINUS+'3'],['N2','0'],['N2O','+1'],['NO','+2'],['HNO2','+3'],['NO2','+4'],['HNO3','+5'],['NH4Cl',MINUS+'3'],['NaNO3','+5']],[c,a]=r.pick(L);return{q:`Số oxi hoá của nitrogen trong ${c} là`,a:a+'.',w:r.shuffle([...new Set(L.map(x=>x[1]))].filter(x=>x!==a)).slice(0,3).map(x=>x+'.'),s:`Tổng số oxi hoá trong phân tử bằng 0 → N có số oxi hoá ${a}.`}}],
  vt:['TH',r=>{const [p,a,s]=r.pick([['N2 + 3H2 <-> 2NH3','chất oxi hoá.','Số oxi hoá của N giảm từ 0 xuống −3.'],['N2 + O2 <-> 2NO','chất khử.','Số oxi hoá của N tăng từ 0 lên +2.'],['N2 + 3Mg ->{t°} Mg3N2','chất oxi hoá.','Số oxi hoá của N giảm từ 0 xuống −3.'],['N2 + 6Li -> 2Li3N','chất oxi hoá.','Số oxi hoá của N giảm từ 0 xuống −3.']]);return{q:`Trong phản ứng ${p}, N2 đóng vai trò`,a,w:['chất khử.','chất oxi hoá.','acid.','base.'].filter(x=>x!==a),s}}]
});
BT(4,{
  hs:['VD',r=>{const n=r.pick([1,2,5,10]),h=r.pick([20,25,15,40]);return{d:`Cho ${n} mol N2 tác dụng với H2 dư (có xúc tác, đun nóng) với hiệu suất phản ứng ${h}%.`,h:'số mol NH3 thu được',a:2*n*h/100,u:'mol',w:[n*h/100,2*n,3*n*h/100],s:`N2 + 3H2 <-> 2NH3; n(NH₃) = 2·${n}·${h}% = ${so(2*n*h/100)} mol.`}}],
  kk:['TH',r=>{const V=r.pick([100,200,500,1000,50]);return{d:`Coi không khí chứa 78% thể tích nitrogen.`,h:`thể tích khí N2 có trong ${so(V)} L không khí (cùng điều kiện)`,a:.78*V,u:'L',w:[.21*V,.22*V,.68*V],s:`V = 78%·${so(V)} = ${so(.78*V)} L.`}}],
  nh:['VD',r=>{const n=r.pick([.5,1,2,.1]);return{d:`Phản ứng N2(g) + O2(g) -> 2NO(g) có ${DHr} = +180,6 kJ.`,h:`nhiệt lượng cần cung cấp để tạo thành ${so(2*n)} mol NO`,a:180.6*n,tr:1,u:'kJ',w:[361.2*n,90.3*n,180.6*n+10],s:`Tạo 2 mol NO cần 180,6 kJ nên tạo ${so(2*n)} mol NO cần ${so(n)}·180,6 = ${so(180.6*n)} kJ.`}}],
  hh:['VDC',r=>{const a=r.pick([1,2]),x=a*r.pick([.1,.2,.25,.4]),t=4*a,s=4*a-2*x,h=x/a*100;return{d:`Nung hỗn hợp gồm ${a} mol N2 và ${3*a} mol H2 trong bình kín có xúc tác. Sau phản ứng thu được ${so(s)} mol hỗn hợp khí.`,h:'hiệu suất của phản ứng tổng hợp NH3',a:h,u:'%',w:[h/2,2*h,(t-s)/t*100===h?h+5:lam((t-s)/t*100,1)],s:`Số mol khí giảm ${t} − ${so(s)} = ${so(2*x)} mol = 2·n(N₂ phản ứng) → n(N₂ phản ứng) = ${so(x)} mol; H = ${so(x)}/${a}·100% = ${so(h)}%.`}}]
});
DB(4,{ds:['TH',r=>({d:'Xét đơn chất nitrogen và các phản ứng của nó.',i:[['Phân tử N2 gồm 1 liên kết σ và 2 liên kết π.','Phân tử N2 gồm 2 liên kết σ và 1 liên kết π.','Liên kết ba.'],['Phản ứng N2 + 3H2 <-> 2NH3 là cơ sở của quá trình Haber.','Phản ứng N2 + O2 <-> 2NO là cơ sở của quá trình Haber.','Quá trình Haber (Haber – Bosch) tổng hợp ammonia.'],['Phản ứng của N2 với O2 cần nhiệt độ rất cao hoặc tia lửa điện.','Phản ứng của N2 với O2 xảy ra dễ dàng ở nhiệt độ thường.','Phản ứng thu nhiệt, liên kết N≡N bền.'],['Nitrogen vừa có tính oxi hoá vừa có tính khử.','Nitrogen chỉ có tính oxi hoá.','Số oxi hoá 0 là mức trung gian giữa −3 và +5.']]})]});
TA(4,{
  t1:['TH',r=>({d:'Xét đơn chất nitrogen.',p:[['Giải thích vì sao nitrogen khá trơ ở nhiệt độ thường.',[['Phân tử N₂ có liên kết ba, năng lượng liên kết lớn (945 kJ/mol) nên khó bị phá vỡ',.5]]],['Viết hai phương trình hoá học chứng tỏ nitrogen có tính oxi hoá và tính khử.',[['Tính oxi hoá: N2 + 3H2 <->  2NH3',.25],['Tính khử: N2 + O2 <-> 2NO',.25]]]]})],
  t2:['VD',r=>{const m=r.pick([17,34,51,68]),h=r.pick([20,25]),n=m/17,V=n/2/(h/100)*VM;return{d:`Cần sản xuất ${m} tấn NH3 từ N2 và H2 với hiệu suất ${h}%. Biết ${cVM}.`,p:[['Viết phương trình hoá học của phản ứng.',[['N2 + 3H2 <-> 2NH3',.25]]],['Tính khối lượng N2 cần dùng.',[[`Theo phương trình: cứ 28 tấn N₂ tạo 34 tấn NH₃ nên ${m} tấn NH₃ cần ${so(n*14)} tấn N₂`,.5],[`Do hiệu suất ${h}%: m(N₂) = ${so(n*14)}/${so(h/100)} = ${so(n*14/(h/100))} tấn`,.25]]]]}}]
});
/* ---------------- Bài 5. Ammonia. Muối ammonium ---------------- */
const P5=[
  ['Phân tử NH3 có dạng chóp tam giác.','Phân tử NH3 có dạng tam giác phẳng.','Nguyên tử N ở đỉnh, ba nguyên tử H ở đáy.'],
  ['Khí ammonia có mùi khai và xốc.','Khí ammonia có mùi trứng thối.','Mùi trứng thối là của H₂S.'],
  ['Ammonia tan rất nhiều trong nước.','Ammonia hầu như không tan trong nước.','NH₃ tạo liên kết hydrogen với nước; 1 L nước hoà tan khoảng 700 L khí NH₃.'],
  ['Dung dịch ammonia làm quỳ tím chuyển màu xanh.','Dung dịch ammonia làm quỳ tím chuyển màu đỏ.','NH3 + H2O <-> NH4^+ + OH^-.'],
  ['Trong phản ứng với oxygen, ammonia thể hiện tính khử.','Trong phản ứng với oxygen, ammonia thể hiện tính oxi hoá.','Số oxi hoá của N tăng từ −3.'],
  ['Các muối ammonium đều dễ tan trong nước.','Các muối ammonium đều khó tan trong nước.','Khi tan phân li hoàn toàn ra ion NH₄⁺.'],
  ['Muối ammonium tác dụng với dung dịch kiềm khi đun nóng giải phóng khí NH3.','Muối ammonium tác dụng với dung dịch kiềm khi đun nóng giải phóng khí N2.','NH4^+ + OH^- -> NH3 + H2O.']];
LT(5,'nh','NB','ammonia và muối ammonium',P5);
DEM(5,'dem','TH','ammonia và muối ammonium',P5);
PL(5,'td','TH',{p:'tác dụng được với dung dịch NH3',g:'NH₃ có tính base: tác dụng với acid và dung dịch muối của kim loại có hydroxide không tan.'},['HCl','HNO3','AlCl3','H2SO4','FeCl3'],['NaCl','KOH','Na2SO4','KNO3','BaCl2']);
CH(5,{
  nb:['NB',[
    ['Phản ứng nào sau đây chứng tỏ ammonia có tính khử?','4NH3 + 5O2 ->{t°, Pt} 4NO + 6H2O',['NH3 + HCl -> NH4Cl','2NH3 + H2SO4 -> (NH4)2SO4','NH3 + H2O <-> NH4^+ + OH^-'],'Số oxi hoá của N tăng từ −3 lên +2.'],
    ['Khí ammonia làm giấy quỳ tím ẩm chuyển sang màu','xanh.',['đỏ.','hồng.','vàng.'],'NH₃ tan trong nước tạo môi trường base.'],
    ['Để nhận biết ion NH4^+ trong dung dịch, người ta đun nóng dung dịch với','NaOH.',['HCl.','NaCl.','H2SO4.'],'Khí mùi khai làm xanh giấy quỳ tím ẩm.'],
    ['Liên kết trong phân tử NH3 là liên kết','cộng hoá trị phân cực.',['ion.','cộng hoá trị không phân cực.','kim loại.'],'N có độ âm điện lớn hơn H.']]],
  tnn:['TH',[
    ['Đặt hai bông tẩm dung dịch HCl đặc và NH3 đặc gần nhau, thấy xuất hiện khói trắng là','NH4Cl.',['NH4NO3.','HCl.','N2.'],'NH3 + HCl -> NH4Cl (tinh thể rắn).'],
    ['Nhỏ từ từ đến dư dung dịch NH3 vào dung dịch AlCl3. Hiện tượng quan sát được là','xuất hiện kết tủa keo trắng, không tan.',['xuất hiện kết tủa keo trắng rồi tan hết.','xuất hiện kết tủa nâu đỏ.','không có hiện tượng gì.'],'AlCl3 + 3NH3 + 3H2O -> Al(OH)3 + 3NH4Cl; Al(OH)₃ không tan trong NH₃ dư.'],
    ['Khi đun nóng NH4Cl trong ống nghiệm, thấy có chất rắn màu trắng bám ở phần trên ống nghiệm, do NH4Cl','phân huỷ thành NH3 và HCl rồi hai khí này kết hợp lại khi gặp lạnh.',['thăng hoa mà không phân huỷ.','bị oxi hoá thành NH4NO3.','bị khử thành N2.'],'NH4Cl <-> NH3 + HCl.'],
    ['Trong thí nghiệm “phun nước màu” với bình chứa khí NH3, nước phun mạnh vào bình chứng tỏ NH3','tan nhiều trong nước.',['nhẹ hơn không khí.','có mùi khai.','có tính khử.'],'NH₃ tan nhiều làm áp suất trong bình giảm mạnh.']]],
  ud:['TH',[
    ['Trong quá trình tổng hợp NH3 từ N2 và H2 trong công nghiệp, áp suất được chọn khoảng','150 – 200 bar.',['1 bar.','10 bar.','5 000 bar.'],'Áp suất cao làm cân bằng chuyển dịch theo chiều thuận; quá cao thì tốn thiết bị, năng lượng.'],
    ['Chất xúc tác dùng trong tổng hợp NH3 theo quá trình Haber là','Fe.',['Pt.','V2O5.','MnO2.'],'Pt dùng cho oxi hoá NH₃; V₂O₅ dùng cho oxi hoá SO₂.'],
    ['Muối nào sau đây được dùng làm bột nở, giúp bánh xốp?','NH4HCO3.',['NH4Cl.','NH4NO3.','(NH4)2SO4.'],'NH4HCO3 ->{t°} NH3 + CO2 + H2O; khí thoát ra làm bánh xốp.'],
    ['Không nên bón phân đạm ammonium cùng lúc với vôi vì','làm thất thoát đạm do tạo khí NH3.',['tạo ra kết tủa bền với cây.','làm đất chua thêm.','làm đất mất nước.'],'Ion OH⁻ tác dụng với NH₄⁺ giải phóng NH₃.']]]
});
NX(5,{np:['TH',r=>{const [m,p,sp]=r.pick([['NH4Cl','NH4Cl ->{t°} NH3 + HCl','NH3 và HCl.'],['NH4HCO3','NH4HCO3 ->{t°} NH3 + CO2 + H2O','NH3, CO2 và H2O.'],['NH4NO3','NH4NO3 ->{t°} N2O + 2H2O','N2O và H2O.']]);return{q:`Khi đun nóng (nhiệt phân) ${m}, sản phẩm thu được là`,a:sp,w:['NH3 và HCl.','NH3, CO2 và H2O.','N2O và H2O.','NH3 và HNO3.'].filter(x=>x!==sp),s:p+'.'}}]});
BT(5,{
  nk:['TH',r=>{const [f,k]=r.pick([['NH4Cl',1],['(NH4)2SO4',2],['NH4NO3',1]]),n=r.pick([.1,.2,.5,.05]);return{d:`Cho dung dịch chứa ${so(n)} mol ${f} tác dụng với dung dịch NaOH dư, đun nóng. Biết ${cVM}.`,h:'thể tích khí NH3 thoát ra ở điều kiện chuẩn',a:n*k*VM,tr:2,u:'L',w:[n*VM*(k===1?2:1),n*k*VM/3,n*k*VM*1.5],s:`n(NH₃) = ${k>1?k+'·':''}${so(n)}${k>1?' = '+so(n*k):''} mol; V = ${so(n*k)}·24,79 ${gan(lam(n*k*VM,2),n*k*VM)?'=':'≈'} ${so(lam(n*k*VM,2))} L.`}}],
  dam:['TH',r=>{const [f,t]=r.pick([['NH4NO3','ammonium nitrate'],['(NH4)2SO4','ammonium sulfate'],['CO(NH2)2','urea'],['NH4Cl','ammonium chloride']]),M=Mo(f),k=f==='NH4Cl'?1:2,a=14*k/M*100;return{d:`Một loại phân đạm chứa ${f} (${t}) tinh khiết.`,h:'phần trăm khối lượng của nitrogen trong phân đạm',a,tr:1,u:'%',w:[a/2,a*1.2,100*7/M],s:`M = ${so(M)}; %N = ${k}·14/${so(M)}·100% ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))}%.`}}],
  bon:['VD',r=>{const [f,k]=r.pick([['NH4NO3',2],['CO(NH2)2',2],['(NH4)2SO4',2]]),N=r.pick([30,40,50,60,45]),M=Mo(f),a=N*M/28;return{d:`Mỗi hecta lúa cần bón thêm ${N} kg nitrogen.`,h:`khối lượng ${f} cần dùng cho 1 hecta`,a,tr:1,u:'kg',w:[N*M/14,N*28/M,a/3],s:`Cứ ${M} kg ${f} chứa 28 kg N nên m = ${N}·${M}/28 ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))} kg.`}}],
  kt:['VD',r=>{const [M,Mk,h]=r.pick([['Al',78,3],['Fe',107,3]]),n=r.pick([.05,.1,.2]),c=r.pick([.1,.2,.5]),V=n/c;return{d:`Cho dung dịch NH3 dư vào ${so(V*1000)} mL dung dịch ${M}Cl3 ${so(c)} M.`,h:'khối lượng kết tủa thu được sau phản ứng hoàn toàn',a:n*Mk,tr:2,u:'g',w:[3*n*Mk,n*(Mk-17),n*Mk/2],s:`${M}Cl3 + 3NH3 + 3H2O -> ${M}(OH)3 + 3NH4Cl; n(kết tủa) = ${so(n)} mol; m = ${so(n)}·${Mk} = ${so(n*Mk)} g.`}}],
  ox:['VDC',r=>{const n=r.pick([1,2,5,10]),h=r.pick([80,90,95]),V=n*h/100;return{d:`Oxi hoá ${n} mol NH3 bằng O2 dư (xúc tác Pt, 850 °C) với hiệu suất ${h}%, phần NH3 còn lại không phản ứng.`,h:'số mol O2 đã phản ứng',a:V*1.25,tr:2,u:'mol',w:[V*.75,n*1.25,V*.8],s:`4NH3 + 5O2 ->{t°, Pt} 4NO + 6H2O; n(NH₃ phản ứng) = ${so(V)} mol; n(O₂) = 5/4·${so(V)} ${gan(lam(V*1.25,2),V*1.25)?'=':'≈'} ${so(lam(V*1.25,2))} mol.`}}]
});
DB(5,{
  ds:['TH',r=>({d:'Trong công nghiệp, ammonia được tổng hợp theo phản ứng: N2(g) + 3H2(g) <-> 2NH3(g); '+DHr+' = −92 kJ, ở 380 – 450 °C, 25 – 200 bar, xúc tác Fe.',i:[['Hạ nhiệt độ thì cân bằng chuyển dịch theo chiều tạo NH3.','Tăng nhiệt độ thì cân bằng chuyển dịch theo chiều tạo NH3.','Phản ứng thuận toả nhiệt.'],['Tăng áp suất thì cân bằng chuyển dịch theo chiều tạo NH3.','Tăng áp suất thì cân bằng không chuyển dịch.','Chiều thuận làm giảm số mol khí.'],['Xúc tác Fe giúp phản ứng nhanh đạt trạng thái cân bằng.','Xúc tác Fe làm tăng hiệu suất phản ứng ở trạng thái cân bằng.','Xúc tác không làm chuyển dịch cân bằng.'],['N2 và H2 chưa phản ứng được đưa trở lại tháp tổng hợp.','N2 và H2 chưa phản ứng được thải ra ngoài không khí.','NH₃ được làm lạnh, hoá lỏng để tách ra, khí còn lại được tái sử dụng.']]})],
  tn4:['TH',r=>({d:'Cho dung dịch NaOH vào ống nghiệm chứa dung dịch NH4Cl rồi đun nóng nhẹ, đặt mẩu giấy quỳ tím ẩm trên miệng ống nghiệm.',i:[['Có khí mùi khai thoát ra.','Có khí mùi trứng thối thoát ra.','Khí NH₃.'],['Giấy quỳ tím ẩm chuyển sang màu xanh.','Giấy quỳ tím ẩm chuyển sang màu đỏ.','NH₃ tan trong nước tạo môi trường base.'],['Phương trình ion rút gọn: NH4^+ + OH^- -> NH3 + H2O.','Phương trình ion rút gọn: Na^+ + Cl^- -> NaCl.','NH₄⁺ cho proton cho OH⁻.'],['Thí nghiệm này dùng để nhận biết ion ammonium.','Thí nghiệm này dùng để nhận biết ion chloride.','Dùng dung dịch AgNO₃ để nhận biết ion chloride.']]})]
});
TA(5,{
  t1:['TH',r=>{const L=[['NH3 tác dụng với H2SO4 (tạo muối trung hoà)','2NH3 + H2SO4 -> (NH4)2SO4'],['NH3 tác dụng với O2 (xúc tác Pt, đun nóng)','4NH3 + 5O2 ->{t°, Pt} 4NO + 6H2O'],['Dung dịch NH4Cl tác dụng với dung dịch NaOH','NH4Cl + NaOH ->{t°} NH3 + NaCl + H2O'],['Nhiệt phân NH4HCO3','NH4HCO3 ->{t°} NH3 + CO2 + H2O'],['Dung dịch NH3 tác dụng với dung dịch FeCl3','FeCl3 + 3NH3 + 3H2O -> Fe(OH)3 + 3NH4Cl'],['Đốt cháy NH3 trong O2','4NH3 + 3O2 ->{t°} 2N2 + 6H2O']],x=r.shuffle(L).slice(0,4);return{d:'Viết phương trình hoá học của các phản ứng sau:',p:x.map(([a,b],i)=>[`${a}.`,[[b,.25]]])}}],
  t2:['VD',r=>{const x=r.pick([.1,.2]),y=r.pick([.1,.2,.15]),V=(2*x+y)*VM;return{d:`Cho dung dịch chứa ${so(x)} mol (NH4)2SO4 và ${so(y)} mol NH4Cl tác dụng với dung dịch Ba(OH)2 dư, đun nóng. Biết ${cVM}.`,p:[['Tính khối lượng kết tủa thu được.',[['(NH4)2SO4 + Ba(OH)2 -> BaSO4 + 2NH3 + 2H2O',.25],[`m(BaSO₄) = ${so(x)}·233 = ${so(233*x)} g`,.25]]],['Tính thể tích khí thoát ra ở điều kiện chuẩn.',[[`n(NH₃) = 2·${so(x)} + ${so(y)} = ${so(2*x+y)} mol`,.25],[`V = ${so(2*x+y)}·24,79 ≈ ${so(lam(V,2))} L`,.25]]]]}}]
});
/* ---------------- Bài 6. Một số hợp chất của nitrogen với oxygen ---------------- */
const P6=[
  ['Khí NO2 có màu nâu đỏ.','Khí NO có màu nâu đỏ.','NO không màu, hoá nâu ngoài không khí do tạo NO₂.'],
  ['Các oxide của nitrogen (NOx) là một trong các nguyên nhân gây mưa acid.','Các oxide của nitrogen (NOx) không liên quan đến hiện tượng mưa acid.','NOx tác dụng với nước, oxygen tạo HNO₃.'],
  ['Nước mưa có pH nhỏ hơn 5,6 được gọi là mưa acid.','Nước mưa có pH lớn hơn 7 được gọi là mưa acid.','Nước mưa thường có pH khoảng 5,6 do hoà tan CO₂.'],
  ['Dung dịch nitric acid đặc để lâu có màu vàng do bị phân huỷ một phần tạo NO2.','Dung dịch nitric acid đặc để lâu có màu xanh do hút ẩm.','NO₂ tan lại trong dung dịch.'],
  ['Nhôm, sắt bị thụ động hoá trong dung dịch HNO3 đặc, nguội.','Nhôm, sắt tan nhanh trong dung dịch HNO3 đặc, nguội.','Tạo màng oxide bền bảo vệ.'],
  ['Hiện tượng phú dưỡng xảy ra khi nguồn nước dư thừa các chất dinh dưỡng chứa nitrogen, phosphorus.','Hiện tượng phú dưỡng xảy ra khi nguồn nước dư thừa oxygen hoà tan.','Rong tảo phát triển mạnh làm giảm oxygen trong nước.'],
  ['Nitric acid vừa có tính acid mạnh vừa có tính oxi hoá mạnh.','Nitric acid có tính acid yếu và tính khử mạnh.','N trong HNO₃ có số oxi hoá cao nhất là +5.']];
LT(6,'no','NB','hợp chất của nitrogen với oxygen',P6);
DEM(6,'dem','TH','hợp chất của nitrogen với oxygen',P6);
PL(6,'td','TH',{p:'bị dung dịch HNO3 loãng oxi hoá',kp:'tác dụng với dung dịch HNO3 loãng nhưng <b>không</b> xảy ra sự oxi hoá – khử',g:'HNO₃ oxi hoá các chất có nguyên tố chưa ở số oxi hoá cao nhất.'},['Cu','FeO','Fe','Fe(OH)2','Ag'],['Fe2O3','CaCO3','NaOH','CuO','MgO']);
PL(6,'ph','NB',{n:'Biện pháp',p:'góp phần hạn chế hiện tượng phú dưỡng',g:'Phú dưỡng do nước dư thừa nitrate, phosphate.'},['Xử lí nước thải trước khi xả vào ao, hồ.','Bón phân đúng liều lượng, đúng lúc.','Tạo điều kiện để nước trong ao, hồ lưu thông.'],['Bón thật nhiều phân đạm quanh ao, hồ.','Xả trực tiếp nước thải chăn nuôi xuống ao, hồ.','Xả nước giặt chứa phosphate xuống ao, hồ.','Đổ thức ăn thừa xuống ao, hồ.']);
CH(6,{
  nb:['NB',[
    ['Khí nào sau đây có màu nâu đỏ?','NO2',['NO','N2O','N2'],'NO, N₂O, N₂ là khí không màu.'],['Khí nào sau đây không màu, hoá nâu trong không khí?','NO',['N2O','NH3','N2'],'2NO + O2 -> 2NO2.'],
    ['NOx tạo thành khi nhiên liệu cháy ở nhiệt độ rất cao, N2 trong không khí bị oxi hoá, được gọi là NOx','nhiệt.',['nhiên liệu.','tức thời.','tự nhiên.'],'NOx nhiệt tạo thành từ N₂ và O₂ trong không khí ở nhiệt độ cao.'],
    ['Hỗn hợp gồm một thể tích HNO3 đặc và ba thể tích HCl đặc, hoà tan được vàng, có tên là','nước cường toan.',['nước Javel.','nước chlorine.','nước vôi trong.'],'Nước cường toan (aqua regia) hoà tan được Au, Pt.']]],
  mu:['TH',[
    ['Hai khí chủ yếu gây ra hiện tượng mưa acid là','SO2 và NOx.',['CO2 và CH4.','CO và NH3.','O3 và N2.'],'Tạo H₂SO₄ và HNO₃ trong nước mưa.'],
    ['Mưa acid phá huỷ các công trình bằng đá vôi, đá cẩm thạch do phản ứng của acid với','CaCO3.',['SiO2.','NaCl.','Al2O3.'],'CaCO3 + 2HNO3 -> Ca(NO3)2 + CO2 + H2O.'],
    ['Để giảm lượng khí NOx trong khí thải ô tô, người ta lắp vào ống xả bộ phận','chuyển đổi xúc tác, biến NOx thành N2.',['lọc bụi bằng giấy.','làm lạnh khí thải.','nén khí thải.'],'2NO + 2CO ->{xt} N2 + 2CO2.'],
    ['Khi nước trong ao, hồ bị phú dưỡng, lượng oxygen hoà tan trong nước','giảm mạnh.',['tăng mạnh.','không đổi.','tăng rồi giữ nguyên.'],'Rong tảo chết bị phân huỷ tiêu thụ oxygen.']]],
  tn5:['TH',[
    ['Cho một mảnh đồng vào ống nghiệm chứa dung dịch HNO3 đặc. Hiện tượng quan sát được là','có khí màu nâu đỏ, dung dịch chuyển màu xanh.',['có khí không màu, dung dịch không màu.','có kết tủa xanh, không có khí.','không có hiện tượng gì.'],'Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O.'],
    ['Khi làm thí nghiệm cho đồng tác dụng với HNO3 đặc, để hạn chế khí NO2 thoát ra gây ô nhiễm, người ta nút ống nghiệm bằng bông tẩm','dung dịch NaOH.',['nước cất.','dung dịch HCl.','cồn.'],'2NO2 + 2NaOH -> NaNO3 + NaNO2 + H2O.'],
    ['Dung dịch HNO3 đặc thường được đựng trong lọ thuỷ tinh sẫm màu vì HNO3','bị phân huỷ khi có ánh sáng.',['ăn mòn thuỷ tinh trong suốt.','có màu tím.','không bay hơi.'],'4HNO3 -> 4NO2 + O2 + 2H2O.']]]
});
const HNO=[['3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O'],['Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O'],['Fe + 4HNO3 -> Fe(NO3)3 + NO + 2H2O'],['3Ag + 4HNO3 -> 3AgNO3 + NO + 2H2O'],['Al + 4HNO3 -> Al(NO3)3 + NO + 2H2O'],['3FeO + 10HNO3 -> 3Fe(NO3)3 + NO + 5H2O'],['S + 6HNO3 -> H2SO4 + 6NO2 + 2H2O'],['C + 4HNO3 -> CO2 + 4NO2 + 2H2O'],['4Mg + 10HNO3 -> 4Mg(NO3)2 + NH4NO3 + 3H2O']];
BT(6,{
  hs:['VD',r=>{const [p]=r.pick(HNO),a=tongHS(p);return{d:`Cho sơ đồ phản ứng: ${boHS(p)}.`,h:'tổng hệ số (nguyên, tối giản) của tất cả các chất trong phương trình hoá học',a,u:'',w:[a-1,a+2,a+3],s:p+'; tổng hệ số '+a+'.'}}],
  cu:['VD',r=>{const n=r.pick([.15,.3,.45,.06,.6]),d=r.chance(.5),V=(d?2*n:2*n/3)*VM;return{d:`Cho ${so(n*64)} g Cu tác dụng hết với dung dịch HNO3 ${d?'đặc, sinh ra khí NO2':'loãng, sinh ra khí NO'} (sản phẩm khử duy nhất). Biết ${cVM}.`,h:'thể tích khí thu được ở điều kiện chuẩn',a:V,tr:2,u:'L',w:[n*VM,V*2,V/2===n*VM?V*1.5:V/2],s:`${HNO[d?1:0][0]}; n(Cu) = ${so(n)} mol; n(khí) = ${so(d?2*n:2*n/3)} mol; V ${gan(lam(V,2),V)?'=':'≈'} ${so(lam(V,2))} L.`}}],
  sx:['VDC',r=>{const m=r.pick([17,34,3.4,6.8]),h=r.pick([80,60,75,50]),a=m/17*h/100*63;return{d:`Trong công nghiệp, HNO3 được sản xuất theo sơ đồ: NH3 --> NO --> NO2 --> HNO3 với hiệu suất cả quá trình ${h}%.`,h:`khối lượng HNO3 thu được từ ${so(m)} tấn NH3`,a,tr:2,u:'tấn',w:[m/17*63/(h/100),m/17*63,a/2],s:`1 mol NH₃ tạo 1 mol HNO₃; m = ${so(m)}·63/17·${h}% ${gan(lam(a,2),a)?'=':'≈'} ${so(lam(a,2))} tấn.`}}],
  ma:['TH',r=>{const p=r.pick([3,4]),V=r.pick([10,20,100]);return{d:`Một mẫu nước mưa có pH = ${p}. Giả sử H^+ trong nước mưa chỉ do HNO3 tạo ra.`,h:`số mmol HNO3 có trong ${V} L nước mưa`,a:V*10**(3-p),u:'mmol',w:[V*10**(2-p),V*p,V*10**(3-p)*2],s:`[H⁺] = 10${sup(MINUS+p)} M = ${so(10**(3-p))} mmol/L; n = ${V}·${so(10**(3-p))} = ${so(V*10**(3-p))} mmol.`}}]
});
DB(6,{ds:['TH',r=>({d:'Trong động cơ ô tô, ở nhiệt độ cao N2 tác dụng với O2 tạo khí X; ra ngoài không khí, X chuyển thành khí Y màu nâu đỏ; Y tác dụng với nước và oxygen tạo acid Z.',i:[['Khí X là NO.','Khí X là N2O.','N2 + O2 <-> 2NO.'],['Khí Y là NO2.','Khí Y là N2O5.','2NO + O2 -> 2NO2.'],['Acid Z góp phần gây mưa acid.','Acid Z là acid yếu, không ảnh hưởng đến môi trường.','4NO2 + O2 + 2H2O -> 4HNO3.'],['Trong các phản ứng tạo X và Y, nitrogen bị oxi hoá.','Trong các phản ứng tạo X và Y, nitrogen bị khử.','Số oxi hoá của N tăng từ 0 lên +2 rồi +4.']]})],
  d2:['VD',r=>{const n=r.pick([.3,.15,.6]);return{d:`Cho ${so(n*64)} g Cu tác dụng hết với dung dịch HNO3 loãng dư, chỉ thu được sản phẩm khử là khí NO.`,i:[['Dung dịch thu được có màu xanh.','Dung dịch thu được có màu vàng nâu.','Màu của ion Cu²⁺.'],[`Số mol khí NO là ${so(2*n/3)} mol.`,`Số mol khí NO là ${so(n)} mol.`,'3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O.'],[`Số mol HNO3 đã phản ứng là ${so(8*n/3)} mol.`,`Số mol HNO3 đã phản ứng là ${so(2*n)} mol.`,`n(HNO₃) = 8/3·${so(n)} = ${so(8*n/3)} mol.`],['HNO3 vừa là chất oxi hoá vừa là chất tạo môi trường.','HNO3 chỉ đóng vai trò chất oxi hoá.','Một phần HNO₃ tạo muối nitrate.']]}}]});
TA(6,{
  t1:['VD',r=>{const x=r.shuffle(HNO.slice(0,8)).slice(0,2);return{d:'Lập phương trình hoá học của các phản ứng sau theo phương pháp thăng bằng electron:',p:x.map(([p],i)=>[`${boHS(p)}`,[['Xác định đúng số oxi hoá thay đổi, viết đúng quá trình oxi hoá và quá trình khử',.25],[p,.25]]])}}],
  t2:['TH',r=>({d:'Hiện tượng mưa acid gây nhiều tác hại đối với môi trường và công trình xây dựng.',p:[['Nêu nguyên nhân và viết hai phương trình hoá học minh hoạ sự tạo thành nitric acid trong nước mưa từ NO.',[['Nguyên nhân: khí thải chứa SO2, NOx từ sản xuất công nghiệp, giao thông',.25],['2NO + O2 -> 2NO2',.25],['4NO2 + O2 + 2H2O -> 4HNO3',.25]]],['Nêu một biện pháp hạn chế mưa acid.',[['Ví dụ: xử lí khí thải trước khi thải ra môi trường, dùng năng lượng sạch',.25]]]]})]
});
/* ---------------- Bài 7. Sulfur và sulfur dioxide ---------------- */
const P7=[
  ['Phân tử sulfur gồm 8 nguyên tử liên kết với nhau tạo thành mạch vòng.','Phân tử sulfur gồm 2 nguyên tử liên kết với nhau bằng liên kết ba.','S₈ dạng vòng; khi viết phương trình thường dùng kí hiệu S.'],
  ['Khi tác dụng với kim loại, sulfur thể hiện tính oxi hoá.','Khi tác dụng với kim loại, sulfur thể hiện tính khử.','Số oxi hoá của S giảm từ 0 xuống −2.'],
  ['Khi tác dụng với oxygen, sulfur thể hiện tính khử.','Khi tác dụng với oxygen, sulfur thể hiện tính oxi hoá.','Số oxi hoá của S tăng từ 0 lên +4.'],
  ['Sulfur dioxide vừa có tính oxi hoá vừa có tính khử.','Sulfur dioxide chỉ có tính khử.','S trong SO₂ có số oxi hoá trung gian +4.'],
  ['Sulfur dioxide là oxide acid.','Sulfur dioxide là oxide base.','SO₂ tác dụng với dung dịch kiềm tạo muối.'],
  ['Khí SO2 được dùng để tẩy trắng bột giấy.','Khí SO2 được dùng để duy trì sự hô hấp.','SO₂ là khí độc, có khả năng tẩy màu.'],
  ['Sulfur là chất rắn màu vàng, không tan trong nước.','Sulfur là chất rắn màu vàng, tan tốt trong nước.','Sulfur tan nhiều trong dung môi không phân cực như CS₂.']];
LT(7,'s','NB','sulfur và sulfur dioxide',P7);
DEM(7,'dem','TH','sulfur và sulfur dioxide',P7);
PL(7,'kh','TH',{n:'Phản ứng',p:'chứng tỏ sulfur có tính khử',kp:'<b>không</b> chứng tỏ sulfur có tính khử',g:'Sulfur có tính khử khi số oxi hoá của S tăng.'},['S + O2 ->{t°} SO2','S + 3F2 -> SF6','S + 6HNO3 -> H2SO4 + 6NO2 + 2H2O'],['S + H2 ->{t°} H2S','S + Fe ->{t°} FeS','S + Hg -> HgS','3S + 2Al ->{t°} Al2S3']);
CH(7,{
  nb:['NB',[
    ['Ở điều kiện thường, sulfur là chất rắn màu','vàng.',['trắng.','đen.','tím.'],'Sulfur là chất rắn, màu vàng.'],['Sulfur dioxide có công thức hoá học là','SO2.',['SO3.','H2S.','H2SO3.'],'SO₂ là khí không màu, mùi hắc, độc.'],
    ['Trong tự nhiên, quặng pyrite có thành phần chính là','FeS2.',['ZnS.','CaSO4.','PbS.'],'ZnS: sphalerite; PbS: galena; CaSO₄: thạch cao.'],['Nguồn phát thải tự nhiên lớn của khí SO2 là','núi lửa.',['cây xanh.','nước biển.','sấm sét.'],'Núi lửa phun trào thải ra nhiều SO₂.']]],
  hg:['TH',[
    ['Khi nhiệt kế thuỷ ngân bị vỡ, người ta thường rắc lên chỗ thuỷ ngân rơi vãi chất bột','sulfur.',['muối ăn.','than.','vôi sống.'],'Hg + S -> HgS xảy ra ở nhiệt độ thường, tạo chất rắn dễ thu gom.'],
    ['Đốt sulfur trong bình khí oxygen, sulfur cháy với ngọn lửa màu','xanh, sáng hơn cháy ngoài không khí.',['vàng, tạo khói đen.','đỏ, tạo tàn hoa cải.','tím, tạo khói trắng.'],'S + O2 ->{t°} SO2.'],
    ['Dẫn khí SO2 vào dung dịch bromine, dung dịch bị','mất màu.',['đậm màu hơn.','chuyển sang màu xanh.','vẩn đục màu vàng.'],'SO2 + Br2 + 2H2O -> H2SO4 + 2HBr.'],
    ['Dẫn khí SO2 vào dung dịch H2S, hiện tượng quan sát được là','có chất rắn màu vàng.',['dung dịch có màu xanh.','có kết tủa đen.','có khí màu nâu.'],'SO2 + 2H2S -> 3S + 2H2O; SO₂ thể hiện tính oxi hoá.']]],
  mt:['TH',[
    ['Để loại bỏ khí SO2 trong khí thải trước khi thải ra môi trường, có thể dẫn khí qua','sữa vôi Ca(OH)2.',['dung dịch NaCl.','nước cất.','dung dịch HCl.'],'SO2 + Ca(OH)2 -> CaSO3 + H2O.'],
    ['Hoạt động nào sau đây phát thải nhiều khí SO2?','Đốt than đá, dầu mỏ ở nhà máy nhiệt điện.',['Sản xuất điện mặt trời.','Trồng cây xanh.','Sản xuất điện gió.'],'Nhiên liệu hoá thạch chứa tạp chất sulfur.'],
    ['Quá trình lưu hoá cao su sử dụng chất nào sau đây?','Sulfur.',['Sulfur dioxide.','Sulfuric acid.','Sodium sulfate.'],'Sulfur tạo cầu nối giữa các mạch polymer.']]]
});
NX(7,{vs:['TH',r=>{const [p,a,s]=r.pick([['SO2 + 2H2S -> 3S + 2H2O','chất oxi hoá.','S trong SO₂ giảm số oxi hoá từ +4 xuống 0.'],['SO2 + NO2 ->{xt} SO3 + NO','chất khử.','S tăng số oxi hoá từ +4 lên +6.'],['2SO2 + O2 <-> 2SO3','chất khử.','S tăng số oxi hoá từ +4 lên +6.'],['SO2 + Br2 + 2H2O -> H2SO4 + 2HBr','chất khử.','S tăng số oxi hoá từ +4 lên +6.'],['SO2 + 2NaOH -> Na2SO3 + H2O','oxide acid.','Số oxi hoá của S không đổi.']]);return{q:`Trong phản ứng ${p}, SO2 đóng vai trò`,a,w:['chất khử.','chất oxi hoá.','oxide acid.','oxide base.'].filter(x=>x!==a).slice(0,3),s}}]});
BT(7,{
  dot:['TH',r=>{const n=r.pick([.1,.2,.5,.25,.05]);return{d:`Đốt cháy hoàn toàn ${so(32*n)} g sulfur trong oxygen dư. Biết ${cVM}.`,h:'thể tích khí SO2 thu được ở điều kiện chuẩn',a:n*VM,tr:2,u:'L',w:[2*n*VM,n*VM/2,n*VM*1.5],s:`n(S) = ${so(n)} mol = n(SO₂); V ${gan(lam(n*VM,2),n*VM)?'=':'≈'} ${so(lam(n*VM,2))} L.`}}],
  kl:['TH',r=>{const [M,k,p]=r.pick([['Fe',56,'Fe + S ->{t°} FeS'],['Zn',65,'Zn + S ->{t°} ZnS'],['Hg',201,'Hg + S -> HgS']]),n=r.pick([.1,.2,.05,.3]);return{d:`Cho ${so(n*k)} g ${M} tác dụng vừa đủ với sulfur.`,h:'khối lượng muối sulfide thu được',a:n*(k+32),u:'g',w:[n*(k+64),n*(k+16),2*n*(k+32)],s:`${p}; m = ${so(n)}·${k+32} = ${so(n*(k+32))} g.`}}],
  than:['VD',r=>{const m=r.pick([100,200,500,1000]),x=r.pick([1,2,.5,1.5]),a=m*x/100*2;return{d:`Một nhà máy nhiệt điện mỗi ngày đốt ${so(m)} tấn than chứa ${so(x)}% sulfur về khối lượng. Giả thiết toàn bộ sulfur cháy thành SO2.`,h:'khối lượng SO2 tạo thành mỗi ngày',a,u:'tấn',w:[a/2,a*2,a*10],s:`m(S) = ${so(m*x/100)} tấn; 32 tấn S tạo 64 tấn SO₂ nên m(SO₂) = 2·${so(m*x/100)} = ${so(a)} tấn.`}}],
  kiem:['VDC',r=>{const [a,b]=r.pick([[.2,.3],[.1,.15],[.3,.4],[.2,.25]]),m=(b-a)*126,h=(2*a-b)*104;return{d:`Hấp thụ hoàn toàn ${so(a)} mol khí SO2 vào dung dịch chứa ${so(b)} mol NaOH, thu được dung dịch chứa hai muối.`,h:'tổng khối lượng muối thu được',a:m+h,u:'g',w:[a*126,a*104,(2*a-b)*126+(b-a)*104],s:`n(Na₂SO₃) = ${so(b)} − ${so(a)} = ${so(b-a)} mol; n(NaHSO₃) = ${so(2*a-b)} mol; m = ${so(b-a)}·126 + ${so(2*a-b)}·104 = ${so(m+h)} g.`}}]
});
DB(7,{ds:['TH',r=>({d:'Đốt cháy sulfur trong không khí thu được khí X. Dẫn X vào dung dịch bromine màu vàng cam, dung dịch mất màu.',i:[['Khí X là SO2.','Khí X là SO3.','S + O2 ->{t°} SO2.'],['Trong phản ứng với dung dịch bromine, X là chất khử.','Trong phản ứng với dung dịch bromine, X là chất oxi hoá.','SO2 + Br2 + 2H2O -> H2SO4 + 2HBr.'],['Dung dịch sau phản ứng có môi trường acid.','Dung dịch sau phản ứng có môi trường base.','Tạo H₂SO₄ và HBr.'],['Khí X là một trong các tác nhân gây mưa acid.','Khí X là khí không độc, không ảnh hưởng đến môi trường.','SO₂ bị oxi hoá, tan trong nước tạo H₂SO₄.']]})]});
TA(7,{
  t1:['TH',r=>{const L=[['Sulfur tác dụng với iron','Fe + S ->{t°} FeS'],['Sulfur tác dụng với hydrogen','H2 + S ->{t°} H2S'],['Sulfur cháy trong oxygen','S + O2 ->{t°} SO2'],['Sulfur dioxide tác dụng với hydrogen sulfide','SO2 + 2H2S -> 3S + 2H2O'],['Sulfur dioxide tác dụng với oxygen (xúc tác V2O5, đun nóng)','2SO2 + O2 <-> 2SO3'],['Sulfur dioxide tác dụng với dung dịch Ca(OH)2 dư','SO2 + Ca(OH)2 -> CaSO3 + H2O']],x=r.shuffle(L).slice(0,4);return{d:'Viết phương trình hoá học của các phản ứng sau (ghi điều kiện nếu có):',p:x.map(([a,b],i)=>[`${a}.`,[[b,.25]]])}}],
  t2:['VD',r=>{const x=r.pick([.1,.2]),y=r.pick([.1,.2,.3]),m=56*x+32*y>0;const F=x+y;return{d:`Nung nóng hỗn hợp gồm ${so(56*F)} g Fe và ${so(32*x)} g S trong bình kín không có không khí đến phản ứng hoàn toàn, thu được chất rắn X.`,p:[['Tính khối lượng các chất trong X.',[['Fe + S ->{t°} FeS',.25],[`n(FeS) = n(S) = ${so(x)} mol, m(FeS) = ${so(88*x)} g; Fe dư ${so(y)} mol, m(Fe) = ${so(56*y)} g`,.25]]],[`Cho X tác dụng với dung dịch HCl dư. Tính thể tích khí thu được ở điều kiện chuẩn (${cVM}).`,[[`FeS + 2HCl -> FeCl2 + H2S; Fe + 2HCl -> FeCl2 + H2; n(khí) = ${so(x)} + ${so(y)} = ${so(F)} mol`,.25],[`V = ${so(F)}·24,79 ≈ ${so(lam(F*VM,2))} L`,.25]]]]}}]
});
/* ---------------- Bài 8. Sulfuric acid và muối sulfate ---------------- */
const P8=[
  ['Khi pha loãng, phải rót từ từ sulfuric acid đặc vào nước và khuấy nhẹ.','Khi pha loãng, phải rót nhanh nước vào sulfuric acid đặc.','Rót nước vào acid làm nước sôi đột ngột, bắn acid ra ngoài.'],
  ['Sulfuric acid đặc có tính háo nước.','Sulfuric acid đặc không hút ẩm.','H₂SO₄ đặc hút nước mạnh, làm than hoá đường, vải, giấy.'],
  ['Sulfuric acid đặc, nóng oxi hoá được kim loại Cu.','Sulfuric acid loãng oxi hoá được kim loại Cu.','Cu + 2H2SO4 -> CuSO4 + SO2 + 2H2O (acid đặc, nóng).'],
  ['Dung dịch sulfuric acid loãng có đầy đủ tính chất chung của acid.','Dung dịch sulfuric acid loãng không làm đổi màu quỳ tím.','Làm quỳ tím hoá đỏ, tác dụng với kim loại, base, oxide base, muối.'],
  ['Nhôm, sắt bị thụ động hoá trong sulfuric acid đặc, nguội.','Nhôm, sắt tan mạnh trong sulfuric acid đặc, nguội.','Có thể dùng thùng thép để chuyên chở H₂SO₄ đặc.'],
  ['Barium sulfate là chất rắn màu trắng, không tan trong nước và acid.','Barium sulfate là chất rắn màu trắng, tan tốt trong acid.','Dùng ion Ba²⁺ để nhận biết ion sulfate.'],
  ['Trong công nghiệp, SO3 được hấp thụ bằng sulfuric acid đặc.','Trong công nghiệp, SO3 được hấp thụ bằng nước cất.','Tạo oleum H₂SO₄·nSO₃, sau đó pha loãng.']];
LT(8,'hs','NB','sulfuric acid và muối sulfate',P8);
DEM(8,'dem','TH','sulfuric acid và muối sulfate',P8);
PL(8,'lo','TH',{n:'Kim loại',p:'tác dụng được với dung dịch H2SO4 loãng',g:'Kim loại đứng trước H trong dãy hoạt động hoá học tác dụng với H₂SO₄ loãng.'},['Zn','Fe','Mg','Al'],['Cu','Ag','Au','Hg']);
CH(8,{
  nb:['NB',[
    ['Thuốc thử dùng để nhận biết ion SO4^2- trong dung dịch là','dung dịch BaCl2.',['dung dịch NaCl.','dung dịch KNO3.','quỳ tím.'],'Ba^2+ + SO4^2- -> BaSO4 (kết tủa trắng).'],['Thành phần chính của thạch cao là','CaSO4.',['BaSO4.','MgSO4.','CaCO3.'],'Thạch cao sống: CaSO₄·2H₂O.'],
    ['Kim loại nào sau đây bị thụ động hoá trong H2SO4 đặc, nguội?','Al.',['Cu.','Zn.','Mg.'],'Al, Fe, Cr bị thụ động hoá.'],['Chất xúc tác dùng trong giai đoạn oxi hoá SO2 thành SO3 là','V2O5.',['Fe.','Pt – Rh.','MnO2.'],'2SO2 + O2 <-> 2SO3 (xúc tác V₂O₅, khoảng 450 °C).'],
    ['Muối nào sau đây được dùng làm phân bón cung cấp đạm?','(NH4)2SO4.',['BaSO4.','CaSO4.','MgSO4.'],'Ammonium sulfate chứa nitrogen.']]],
  tn6:['TH',[
    ['Cho vài giọt H2SO4 đặc vào đường saccharose (C12H22O11). Hiện tượng quan sát được là','đường hoá đen, có bọt khí đẩy chất rắn trào lên.',['đường tan thành dung dịch không màu.','đường chuyển màu xanh.','không có hiện tượng gì.'],'H₂SO₄ đặc lấy nước tạo C, một phần C bị oxi hoá thành CO₂.'],
    ['Khi bị H2SO4 đặc dính vào da, việc cần làm đầu tiên là','rửa ngay với nước lạnh nhiều lần.',['bôi dung dịch NaOH đặc.','băng kín vết bỏng.','bôi kem dưỡng da.'],'Rửa nhiều lần bằng nước lạnh, sau đó dùng dung dịch NaHCO₃ loãng và đến cơ sở y tế.'],
    ['Cho lá đồng vào H2SO4 đặc, đun nóng. Khí thoát ra là','SO2.',['H2.','SO3.','CO2.'],'Cu + 2H2SO4 ->{t°} CuSO4 + SO2 + 2H2O.'],
    ['Nhỏ dung dịch BaCl2 vào dung dịch Na2SO4. Hiện tượng quan sát được là','xuất hiện kết tủa trắng.',['xuất hiện kết tủa vàng.','có khí thoát ra.','dung dịch chuyển màu xanh.'],'BaCl2 + Na2SO4 -> BaSO4 + 2NaCl.']]],
  vt:['TH',[
    ['Trong phản ứng 2HBr + H2SO4 -> Br2 + SO2 + 2H2O, H2SO4 thể hiện tính','oxi hoá.',['khử.','base.','háo nước.'],'S giảm số oxi hoá từ +6 xuống +4.'],
    ['Phản ứng nào sau đây H2SO4 thể hiện tính oxi hoá mạnh do S^{+6} gây ra?','Cu + 2H2SO4 ->{t°} CuSO4 + SO2 + 2H2O',['Fe + H2SO4 -> FeSO4 + H2','CuO + H2SO4 -> CuSO4 + H2O','2NaOH + H2SO4 -> Na2SO4 + 2H2O'],'Ở phản ứng của Fe với acid loãng, H⁺ là chất oxi hoá.'],
    ['Quá trình sản xuất sulfuric acid bằng phương pháp tiếp xúc gồm các giai đoạn theo thứ tự','sản xuất SO2, oxi hoá SO2 thành SO3, hấp thụ SO3.',['sản xuất SO3, khử SO3 thành SO2, hấp thụ SO2.','sản xuất H2S, oxi hoá H2S thành SO3, hấp thụ SO3.','sản xuất SO2, hấp thụ SO2, oxi hoá SO3.'],'Ba giai đoạn chính của phương pháp tiếp xúc.']]]
});
const SUL=[['Cu + 2H2SO4 -> CuSO4 + SO2 + 2H2O'],['2Fe + 6H2SO4 -> Fe2(SO4)3 + 3SO2 + 6H2O'],['2Ag + 2H2SO4 -> Ag2SO4 + SO2 + 2H2O'],['C + 2H2SO4 -> CO2 + 2SO2 + 2H2O'],['S + 2H2SO4 -> 3SO2 + 2H2O'],['8HI + H2SO4 -> 4I2 + H2S + 4H2O'],['2FeO + 4H2SO4 -> Fe2(SO4)3 + SO2 + 4H2O'],['2KBr + 2H2SO4 -> Br2 + SO2 + K2SO4 + 2H2O']];
BT(8,{
  hs:['VD',r=>{const [p]=r.pick(SUL),a=tongHS(p);return{d:`Cho sơ đồ phản ứng của sulfuric acid đặc: ${boHS(p)}.`,h:'tổng hệ số (nguyên, tối giản) của tất cả các chất trong phương trình hoá học',a,u:'',w:[a-1,a+1,a+3],s:p+'; tổng hệ số '+a+'.'}}],
  cu:['VD',r=>{const [M,k,e]=r.pick([['Cu',64,2],['Fe',56,3],['Ag',108,1],['Al',27,3]]),n=r.pick([.1,.2,.4]),V=n*e/2*VM;return{d:`Hoà tan hoàn toàn ${so(n*k)} g ${M} trong H2SO4 đặc, nóng, dư, thu được khí SO2 (sản phẩm khử duy nhất). Biết ${cVM}.`,h:'thể tích khí SO2 ở điều kiện chuẩn',a:V,tr:2,u:'L',w:[V*2,V/2,V*2/3],s:`Bảo toàn electron: ${so(n)}·${e} = 2·n(SO₂) → n(SO₂) = ${so(n*e/2)} mol; V ${gan(lam(V,2),V)?'=':'≈'} ${so(lam(V,2))} L.`}}],
  ba:['TH',r=>{const V=r.pick([100,200,50,250]),c=r.pick([.1,.2,.4,1]),n=V/1000*c;return{d:`Cho dung dịch BaCl2 dư vào ${V} mL dung dịch Na2SO4 ${so(c)} M.`,h:'khối lượng kết tủa thu được',a:n*233,tr:2,u:'g',w:[2*n*233,n*142,n*137],s:`n(BaSO₄) = ${so(n)} mol; m = ${so(n)}·233 ${gan(lam(n*233,2),n*233)?'=':'≈'} ${so(lam(n*233,2))} g.`}}],
  sx:['VD',r=>{const m=r.pick([120,60,240,12]),h=r.pick([80,90,75]),a=m/120*2*98*h/100;return{d:`Trong công nghiệp, H2SO4 được sản xuất từ quặng pyrite theo sơ đồ: FeS2 --> SO2 --> SO3 --> H2SO4, hiệu suất cả quá trình là ${h}%.`,h:`khối lượng H2SO4 thu được từ ${m} tấn FeS2`,a,tr:1,u:'tấn',w:[a/2,a/(h/100),a*h/100],s:`1 mol FeS₂ tạo 2 mol H₂SO₄: m = ${m}·196/120·${h}% ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))} tấn.`}}],
  ole:['VDC',r=>{const n=r.pick([2,3,4]),x=r.pick([.05,.1,.02]),M=98+80*n;return{d:`Hoà tan ${so(x*M)} g oleum H2SO4·nSO3 vào nước dư thu được dung dịch X. Trung hoà X cần vừa đủ ${so(x*(n+1)*2)} mol NaOH.`,h:'giá trị của n',a:n,u:'',w:[n+1,n-1,2*n===n+1?n+2:2*n],s:`n(H₂SO₄) = ${so(x*(n+1))} mol = (n + 1)·${so(x*M)}/(98 + 80n) → n = ${n}.`}}]
});
DB(8,{ds:['TH',r=>({d:'Cho lá đồng vào ống nghiệm chứa H2SO4 đặc, đun nóng nhẹ, miệng ống nghiệm đậy bông tẩm dung dịch NaOH.',i:[['Dung dịch sau phản ứng có màu xanh (sau khi pha loãng).','Dung dịch sau phản ứng có màu tím (sau khi pha loãng).','Màu của CuSO₄ trong nước.'],['Khí sinh ra là SO2.','Khí sinh ra là H2.','Cu + 2H2SO4 ->{t°} CuSO4 + SO2 + 2H2O.'],['Bông tẩm dung dịch NaOH dùng để hấp thụ khí độc.','Bông tẩm dung dịch NaOH dùng để làm xúc tác cho phản ứng.','SO2 + 2NaOH -> Na2SO3 + H2O.'],['Trong phản ứng, H2SO4 thể hiện tính oxi hoá.','Trong phản ứng, H2SO4 thể hiện tính khử.','S giảm số oxi hoá từ +6 xuống +4.']]})],
  d2:['VD',r=>{const h=r.pick([98]);return{d:'Trong giai đoạn oxi hoá SO2 của phương pháp tiếp xúc xảy ra phản ứng: 2SO2(g) + O2(g) <-> 2SO3(g); '+DHr+' = −198 kJ.',i:[['Tăng nồng độ O2 làm cân bằng chuyển dịch theo chiều tạo SO3.','Tăng nồng độ O2 làm cân bằng chuyển dịch theo chiều tạo SO2.','Chuyển dịch theo chiều làm giảm nồng độ O₂.'],['Nhiệt độ quá cao làm giảm hiệu suất tạo SO3.','Nhiệt độ càng cao thì hiệu suất tạo SO3 càng lớn.','Phản ứng thuận toả nhiệt.'],['Phản ứng dùng xúc tác V2O5.','Phản ứng dùng xúc tác Fe.','V₂O₅ ở khoảng 450 °C.'],['SO3 sinh ra được hấp thụ bằng H2SO4 đặc tạo oleum.','SO3 sinh ra được hấp thụ bằng dung dịch NaOH tạo oleum.','Oleum có công thức H₂SO₄·nSO₃.']]}}]});
TA(8,{
  t1:['VD',r=>{const x=r.pick([.1,.2]),y=r.pick([.1,.2,.05]);return{d:`Cho ${so(56*x+64*y)} g hỗn hợp gồm Fe và Cu tác dụng với dung dịch H2SO4 loãng dư, thu được ${so(lam(x*VM,3))} L khí H2 ở điều kiện chuẩn (1 mol khí chiếm 24,79 L).`,p:[['Viết phương trình hoá học của phản ứng.',[['Fe + H2SO4 -> FeSO4 + H2',.25]]],['Tính khối lượng mỗi kim loại trong hỗn hợp.',[[`n(H₂) = ${so(x)} mol = n(Fe)`,.25],[`m(Fe) = ${so(56*x)} g; m(Cu) = ${so(64*y)} g`,.25]]],['Phần chất rắn còn lại tác dụng với H2SO4 đặc, nóng. Tính số mol SO2 thu được.',[[`Cu + 2H2SO4 ->{t°} CuSO4 + SO2 + 2H2O; n(SO₂) = ${so(y)} mol`,.25]]]]}}],
  t2:['TH',r=>({d:'Sulfuric acid đặc là hoá chất nguy hiểm.',p:[['Nêu cách pha loãng sulfuric acid đặc và giải thích.',[['Rót từ từ acid vào nước dọc theo đũa thuỷ tinh, khuấy nhẹ, tuyệt đối không làm ngược lại',.25],['Vì H₂SO₄ tan toả rất nhiều nhiệt; rót nước vào acid làm nước sôi, bắn acid ra ngoài',.25]]],['Viết hai phương trình hoá học chứng tỏ H2SO4 đặc có tính oxi hoá mạnh.',[['Cu + 2H2SO4 ->{t°} CuSO4 + SO2 + 2H2O',.25],['C + 2H2SO4 ->{t°} CO2 + 2SO2 + 2H2O (hoặc phản ứng đúng khác)',.25]]]]})]
});
}
