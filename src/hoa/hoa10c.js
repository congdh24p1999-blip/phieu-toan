/* ================================================================
   Hoá học 10 – Chương 5. Năng lượng hoá học (Bài 17), Chương 6. Tốc độ phản ứng (Bài 19), Chương 7. Nguyên tố nhóm halogen (Bài 21, 22), SGK Kết nối tri thức
   Nhiệt tạo thành, năng lượng liên kết lấy theo Bảng 17.1, Bảng 12.2 của SGK.
   ================================================================ */
LY_G=10;
{
/* ---------------- Bài 17. Biến thiên enthalpy ---------------- */
const P17=[
  ['Phản ứng toả nhiệt có biến thiên enthalpy âm.','Phản ứng toả nhiệt có biến thiên enthalpy dương.',`${DHr} < 0: toả nhiệt; ${DHr} > 0: thu nhiệt.`],
  ['Phản ứng thu nhiệt là phản ứng nhận nhiệt từ môi trường.','Phản ứng thu nhiệt là phản ứng truyền nhiệt ra môi trường.','Phản ứng truyền nhiệt ra môi trường là phản ứng toả nhiệt.'],
  ['Điều kiện chuẩn ứng với áp suất 1 bar (với chất khí), nồng độ 1 mol/L (với chất tan) và thường chọn nhiệt độ 25 °C.','Điều kiện chuẩn ứng với áp suất 1 bar và nhiệt độ 0 °C.','Nhiệt độ thường được chọn là 298 K (25 °C).'],
  ['Đơn chất ở dạng bền vững nhất có nhiệt tạo thành chuẩn bằng 0 kJ/mol.','Nhiệt tạo thành chuẩn của mọi đơn chất đều có giá trị dương.','Ví dụ nhiệt tạo thành chuẩn của O₂(g) bằng 0.'],
  ['Phản ứng đốt cháy nhiên liệu là phản ứng toả nhiệt.','Phản ứng đốt cháy nhiên liệu là phản ứng thu nhiệt.','Đốt than, xăng, khí gas đều toả nhiều nhiệt.'],
  ['Phương trình nhiệt hoá học phải ghi trạng thái các chất và giá trị biến thiên enthalpy.','Phương trình nhiệt hoá học không cần ghi trạng thái các chất.','Biến thiên enthalpy phụ thuộc trạng thái của chất.'],
  ['Phản ứng nung đá vôi là phản ứng thu nhiệt.','Phản ứng nung đá vôi là phản ứng toả nhiệt.','Phải cung cấp nhiệt liên tục trong quá trình nung.']];
LT(17,'en','NB','biến thiên enthalpy của phản ứng hoá học',P17);
DEM(17,'dem','TH','biến thiên enthalpy của phản ứng hoá học',P17);
PL(17,'tn2','NB',{n:'Quá trình',p:'toả nhiệt',g:'Cháy, trung hoà acid – base, tôi vôi, oxi hoá kim loại là các quá trình toả nhiệt.'},['đốt cháy khí methane','tôi vôi sống bằng nước','trung hoà HCl bằng NaOH','đốt cháy than','sắt bị oxi hoá trong túi sưởi'],['nung đá vôi','nhiệt phân Cu(OH)2','hoà tan NH4NO3 vào nước','nước đá tan chảy','nhiệt phân KClO3']);
const NHC=[['CaCO3(s) -> CaO(s) + CO2(g)',176],['C2H4(g) + H2(g) -> C2H6(g)',-137],['Fe2O3(s) + 2Al(s) -> Al2O3(s) + 2Fe(s)',-851.5],['CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)',-890],['Cu(OH)2(s) -> CuO(s) + H2O(l)',9],['2H2(g) + O2(g) -> 2H2O(l)',-571.6],['C(graphite) + O2(g) -> CO2(g)',-393.5]];
NX(17,{
  dau:['TH',r=>{const t=r.chance(.5),[p,h]=r.pick(NHC.filter(x=>(x[1]<0)===t));return{q:`Cho phương trình nhiệt hoá học: ${p}; ${DHr} = ${am(h,'kJ')}. Nhận định nào sau đây đúng?`,a:t?'Phản ứng toả nhiệt.':'Phản ứng thu nhiệt.',w:[t?'Phản ứng thu nhiệt.':'Phản ứng toả nhiệt.','Phản ứng không kèm theo sự trao đổi nhiệt.',t?'Phản ứng nhận nhiệt từ môi trường.':'Phản ứng truyền nhiệt ra môi trường.'],s:`${DHr} ${t?'< 0: phản ứng toả nhiệt':'> 0: phản ứng thu nhiệt'}.`}}],
  sd:['TH',r=>{const t=r.chance(.5);return{q:`Sơ đồ enthalpy của một phản ứng được cho như hình.${hinhH(t,'chất phản ứng','sản phẩm','ΔH')}Kết luận nào sau đây đúng?`,a:t?`Phản ứng toả nhiệt, ${DHr} < 0.`:`Phản ứng thu nhiệt, ${DHr} > 0.`,w:[t?`Phản ứng toả nhiệt, ${DHr} > 0.`:`Phản ứng thu nhiệt, ${DHr} < 0.`,t?`Phản ứng thu nhiệt, ${DHr} > 0.`:`Phản ứng toả nhiệt, ${DHr} < 0.`,`Phản ứng có ${DHr} = 0.`],s:`Enthalpy của sản phẩm ${t?'thấp':'cao'} hơn của chất phản ứng nên phản ứng ${t?'toả nhiệt':'thu nhiệt'}.`}}]
});
CH(17,{kn:['NB',[
  ['Kí hiệu của biến thiên enthalpy chuẩn của phản ứng là',DHr,[DHf,Eb,'I<sub>1</sub>'],'Chữ r là viết tắt của reaction (phản ứng); chữ f là formation (tạo thành).'],
  ['Biến thiên enthalpy của phản ứng tạo thành 1 mol chất từ các đơn chất ở dạng bền vững nhất gọi là','nhiệt tạo thành.',['năng lượng liên kết.','năng lượng hoạt hoá.','nhiệt lượng riêng.'],'Định nghĩa nhiệt tạo thành.'],
  ['Chất nào sau đây có nhiệt tạo thành chuẩn bằng 0?','O2(g)',['O3(g)','H2O(l)','CO2(g)'],'O₂ là đơn chất ở dạng bền vững nhất; O₃ có nhiệt tạo thành chuẩn +143,0 kJ/mol.'],
  ['Điều kiện nào sau đây là điều kiện chuẩn khi xác định biến thiên enthalpy?','Áp suất 1 bar, nhiệt độ 25 °C.',['Áp suất 1 bar, nhiệt độ 0 °C.','Áp suất 0,1 bar, nhiệt độ 25 °C.','Áp suất 10 bar, nhiệt độ 298 °C.'],'Nhiệt độ thường chọn là 25 °C (298 K).']]],
  tn1:['TH',[
  ['Cho dung dịch NaOH 0,5 M vào cốc đựng dung dịch HCl 0,5 M thì số chỉ nhiệt kế nhúng trong cốc tăng. Điều này chứng tỏ phản ứng','toả nhiệt.',['thu nhiệt.','không trao đổi nhiệt.','có biến thiên enthalpy dương.'],'Nhiệt toả ra làm dung dịch nóng lên.'],
  ['Khi pha viên sủi vitamin C vào nước, cốc nước mát hơn. Quá trình này','thu nhiệt.',['toả nhiệt.','không trao đổi nhiệt.','có biến thiên enthalpy âm.'],'Quá trình lấy nhiệt từ nước nên nước lạnh đi.'],
  ['Dụng cụ dùng để xác định biến thiên enthalpy của phản ứng bằng thực nghiệm là','nhiệt lượng kế.',['tốc kế.','bình cầu có nhánh.','ống sinh hàn.'],'Đo sự thay đổi nhiệt độ của nước để tính nhiệt lượng.']]]
});
const NTT={'CaCO3(s)':-1208.9,'CaO(s)':-635.1,'CO2(g)':-393.5,'CO(g)':-110.5,'H2O(l)':-285.8,'H2O(g)':-241.8,'CH4(g)':-74.9,'C2H6(g)':-84.7,'C2H2(g)':227,'NH3(g)':-45.9,'SO2(g)':-296.8,'SO3(l)':-441,'HCl(g)':-92.3,'NaCl(s)':-411.1,'NaOH(s)':-425.6,'Fe2O3(s)':-825.5,'O2(g)':0,'H2(g)':0,'N2(g)':0,'Fe(s)':0,'O3(g)':143,'Ca(OH)2(s)':-986.1};
const PNT=['CaCO3(s) -> CaO(s) + CO2(g)','CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)','2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(l)','2C2H2(g) + 5O2(g) -> 4CO2(g) + 2H2O(l)','2SO2(g) + O2(g) -> 2SO3(l)','Fe2O3(s) + 3CO(g) -> 2Fe(s) + 3CO2(g)','2CO(g) + O2(g) -> 2CO2(g)','CaO(s) + H2O(l) -> Ca(OH)2(s)','4NH3(g) + 3O2(g) -> 2N2(g) + 6H2O(l)','2O3(g) -> 3O2(g)'];
const dH=p=>{const [a,b]=docPT(p),t=v=>v.reduce((s,[n,c])=>s+n*NTT[c],0);return lam(t(b)-t(a),2)};
const ve=(v)=>v.filter(x=>NTT[x[1]]).map(([n,c])=>`${n>1?n+'·':''}(${so(NTT[c])})`).join(' + ')||'0';
const Edl=[['H2(g) + Cl2(g) -> 2HCl(g)',[[1,'H–H',436],[1,'Cl–Cl',243]],[[2,'H–Cl',432]]],['H2(g) + F2(g) -> 2HF(g)',[[1,'H–H',436],[1,'F–F',159]],[[2,'H–F',569]]],['H2(g) + Br2(g) -> 2HBr(g)',[[1,'H–H',436],[1,'Br–Br',193]],[[2,'H–Br',366]]],['N2(g) + 3H2(g) -> 2NH3(g)',[[1,'N≡N',945],[3,'H–H',436]],[[6,'N–H',386]]],['2H2(g) + O2(g) -> 2H2O(g)',[[2,'H–H',436],[1,'O=O',494]],[[4,'O–H',459]]],['C2H4(g) + H2(g) -> C2H6(g)',[[1,'C=C',612],[1,'H–H',436]],[[1,'C–C',346],[2,'C–H',418]]],['CH4(g) + Cl2(g) -> CH3Cl(g) + HCl(g)',[[1,'C–H',418],[1,'Cl–Cl',243]],[[1,'C–Cl',327],[1,'H–Cl',432]]]];
const sE=L=>L.reduce((a,x)=>a+x[0]*x[2],0),vE=L=>L.map(x=>`${x[0]>1?x[0]+'·':''}${x[2]}`).join(' + ');
BT(17,{
  nt:['VD',r=>{const p=r.pick(PNT),a=dH(p),[c,s]=docPT(p),L=[...c,...s].filter(x=>NTT[x[1]]);return{d:`Cho phản ứng: ${p}. Biết nhiệt tạo thành chuẩn (kJ/mol): ${L.map(x=>`${x[1]}: ${so(NTT[x[1]])}`).join('; ')}.`,h:`biến thiên enthalpy chuẩn của phản ứng`,a,am:true,u:'kJ',w:[-a,lam(a/2,2),lam(L.slice(-1)[0][0]>1?a-NTT[L.slice(-1)[0][1]]:a+100,2)],s:`${DHr} = [${ve(s)}] − [${ve(c)}] = ${so(a)} kJ.`}}],
  lk:['VD',r=>{const [p,A,B]=r.pick(Edl),a=sE(A)-sE(B);return{d:`Cho phản ứng: ${p}. Biết năng lượng liên kết (kJ/mol): ${[...A,...B].map(x=>`${x[1]}: ${x[2]}`).join('; ')}.${/C2H4|CH4/.test(p)?' (Chỉ xét các liên kết bị phá vỡ và tạo thành.)':''}`,h:'biến thiên enthalpy chuẩn của phản ứng',a,am:true,u:'kJ',w:[-a,A.reduce((x,y)=>x+y[2],0)-B.reduce((x,y)=>x+y[2],0)===a?a-50:A.reduce((x,y)=>x+y[2],0)-B.reduce((x,y)=>x+y[2],0),a/2],s:`${DHr} = Σ${Eb}(chất đầu) − Σ${Eb}(sản phẩm) = (${vE(A)}) − (${vE(B)}) = ${so(a)} kJ.`}}],
  q:['TH',r=>{const [t,M,h]=r.pick([['CH4',16,890],['CO',28,283],['C (graphite)',12,393.5],['CH3OH',32,726],['H2',2,285.8]]),n=r.pick([.1,.2,.5,1.5,2,2.5,.25]);return{d:`Đốt cháy hoàn toàn 1 mol ${t} ở điều kiện chuẩn toả ra ${so(h)} kJ.`,h:`nhiệt lượng toả ra khi đốt cháy hoàn toàn ${so(n*M)} g ${t}`,a:lam(n*h,3),tr:1,u:'kJ',w:[n*h/2,n*M*h/10,n*h*1.5],s:`n = ${so(n*M)}/${M} = ${so(n)} mol; Q = ${so(n)}·${so(h)} ${gan(lam(n*h,1),n*h)?'=':'≈'} ${so(lam(n*h,1))} kJ.`}}],
  vkhi:['TH',r=>{const [t,h]=r.pick([['CO',283],['CH4',890],['H2',285.8]]),n=r.pick([.1,.2,.5,2]);return{d:`Đốt cháy hoàn toàn 1 mol khí ${t} toả ra ${so(h)} kJ. Biết ${cVM}.`,h:`nhiệt lượng toả ra khi đốt cháy hoàn toàn ${so(lam(n*VM,3))} L khí ${t} ở điều kiện chuẩn`,a:lam(n*h,3),tr:1,u:'kJ',w:[n*h*10,n*h/2,n*h*1.1],s:`n = ${so(lam(n*VM,3))}/24,79 = ${so(n)} mol; Q = ${so(n)}·${so(h)} ${gan(lam(n*h,1),n*h)?'=':'≈'} ${so(lam(n*h,1))} kJ.`}}],
  dun:['VDC',r=>{const [t,M,h]=r.pick([['C3H8',44,2220],['C4H10',58,2874],['CH4',16,890]]),V=r.pick([1,2,3,5]),dt=r.pick([75,80,70]),H=r.pick([60,70,80]),Q=V*4.18*dt,a=Q/(H/100)/h*M;return{d:`Đốt cháy hoàn toàn 1 mol ${t} toả ra ${so(h)} kJ. Người ta dùng ${t} để đun ${V} L nước từ ${100-dt} °C đến 100 °C. Cho nhiệt dung riêng của nước là 4,18 J/(g·K), khối lượng riêng của nước là 1 g/mL, ${H}% nhiệt lượng toả ra dùng để làm nóng nước.`,h:`khối lượng ${t} cần dùng`,a,tr:1,u:'g',w:[a*H/100,a*H*H/10000,a*2],s:`Nhiệt lượng nước cần: ${V*1000}·4,18·${dt} J = ${so(Q)} kJ. Nhiệt lượng do khí toả ra: ${so(Q)}/${so(H/100)} ≈ ${so(lam(Q/(H/100),1))} kJ. Khối lượng ${t}: ${so(lam(Q/(H/100),1))}/${so(h)}·${M} ≈ ${so(lam(a,1))} g.`}}],
  tnn:['VD',r=>{const V=r.pick([50,100]),c=r.pick([.5,1]),t=r.pick([3.2,3.4,3.3,6.6,6.5,6.4]).toFixed(1)*1,dt=c===.5?r.pick([3.2,3.3,3.4]):r.pick([6.4,6.6,6.8]),n=V/1000*c,Q=2*V*4.2*dt/1000,a=lam(Q/n,1);return{d:`Cho ${V} mL dung dịch HCl ${so(c)} M vào ${V} mL dung dịch NaOH ${so(c)} M trong nhiệt lượng kế, nhiệt độ dung dịch tăng ${so(dt)} °C. Coi dung dịch có khối lượng riêng 1 g/mL, nhiệt dung riêng 4,2 J/(g·K), bỏ qua nhiệt truyền ra ngoài.`,h:'nhiệt lượng toả ra khi 1 mol HCl phản ứng',a:Q/n,tr:1,u:'kJ',w:[a/2,a*2,Q],s:`Q = ${2*V}·4,2·${so(dt)} J = ${so(lam(Q,4))} kJ; n(HCl) = ${so(n)} mol; nhiệt toả ra ứng với 1 mol: ${so(lam(Q,4))}/${so(n)} ${gan(a,Q/n)?'=':'≈'} ${so(a)} kJ.`}}]
});
DB(17,{
  ds:['VD',r=>{const p=r.pick(PNT.slice(0,8)),a=dH(p),t=a<0,[c,s]=docPT(p),[n0,c0]=c[0],L=[...c,...s].filter(x=>NTT[x[1]]);return{d:`Cho phản ứng ở điều kiện chuẩn: ${p}. Nhiệt tạo thành chuẩn (kJ/mol): ${L.map(x=>`${x[1]}: ${so(NTT[x[1]])}`).join('; ')}.`,i:[
    [`Phản ứng ${t?'toả':'thu'} nhiệt.`,`Phản ứng ${t?'thu':'toả'} nhiệt.`,`${DHr} = ${so(a)} kJ ${t?'< 0':'> 0'}.`],[`Biến thiên enthalpy chuẩn của phản ứng là ${so(a)} kJ.`,`Biến thiên enthalpy chuẩn của phản ứng là ${so(-a)} kJ.`,`Tổng nhiệt tạo thành sản phẩm trừ tổng nhiệt tạo thành chất đầu: ${so(a)} kJ.`],
    [`Khi ${n0>1?n0+' mol':'1 mol'} ${c0.replace(/\(.\)$/,'')} phản ứng hết, nhiệt lượng ${t?'toả ra':'thu vào'} là ${so(Math.abs(a))} kJ.`,`Khi ${n0*2} mol ${c0.replace(/\(.\)$/,'')} phản ứng hết, nhiệt lượng ${t?'toả ra':'thu vào'} là ${so(Math.abs(a))} kJ.`,`Hệ số của ${c0.replace(/\(.\)$/,'')} trong phương trình là ${n0}.`],
    ['Nhiệt tạo thành chuẩn của đơn chất bền vững nhất bằng 0.','Nhiệt tạo thành chuẩn của mọi chất đều âm.','Quy ước về nhiệt tạo thành chuẩn; ví dụ C2H2(g) có nhiệt tạo thành chuẩn dương.']]}}]
});
DB(17,{
  nl:['TH',r=>{const [p,A,B]=r.pick(Edl.slice(0,5)),a=sE(A)-sE(B),t=a<0;return{d:`Cho phản ứng ở điều kiện chuẩn: ${p}. Năng lượng liên kết (kJ/mol): ${[...A,...B].map(x=>`${x[1]}: ${x[2]}`).join('; ')}.`,i:[
    [`Tổng năng lượng cần để phá vỡ các liên kết của chất đầu là ${sE(A)} kJ.`,`Tổng năng lượng cần để phá vỡ các liên kết của chất đầu là ${sE(B)} kJ.`,`${vE(A)} = ${sE(A)} (kJ).`],
    ['Quá trình hình thành liên kết trong sản phẩm toả năng lượng.','Quá trình hình thành liên kết trong sản phẩm cần cung cấp năng lượng.','Phá vỡ liên kết thu năng lượng, hình thành liên kết toả năng lượng.'],
    [`${DHr} = ${so(a)} kJ.`,`${DHr} = ${so(-a)} kJ.`,`${DHr} = ${sE(A)} − ${sE(B)} = ${so(a)} (kJ).`],
    [`Phản ứng ${t?'toả':'thu'} nhiệt.`,`Phản ứng ${t?'thu':'toả'} nhiệt.`,`${DHr} ${t?'< 0':'> 0'}.`]]}}]
});
TA(17,{
  t1:['VD',r=>{const p=r.pick(PNT),a=dH(p),[c,s]=docPT(p),L=[...c,...s].filter(x=>NTT[x[1]]);return{d:`Cho phản ứng: ${p}. Nhiệt tạo thành chuẩn (kJ/mol): ${L.map(x=>`${x[1]}: ${so(NTT[x[1]])}`).join('; ')}.`,p:[
    ['Tính biến thiên enthalpy chuẩn của phản ứng.',[[`${DHr} = Σ${DHf}(sản phẩm) − Σ${DHf}(chất đầu)`,.25],[`= [${ve(s)}] − [${ve(c)}] = ${so(a)} kJ`,.5]]],
    ['Phản ứng toả nhiệt hay thu nhiệt?',[[`${DHr} ${a<0?'< 0 nên phản ứng toả nhiệt':'> 0 nên phản ứng thu nhiệt'}`,.25]]]]}}],
  t2:['VD',r=>{const [p,A,B]=r.pick(Edl.slice(0,5)),a=sE(A)-sE(B);return{d:`Cho phản ứng: ${p}. Năng lượng liên kết (kJ/mol): ${[...A,...B].map(x=>`${x[1]}: ${x[2]}`).join('; ')}.`,p:[
    ['Tính tổng năng lượng cần để phá vỡ liên kết và tổng năng lượng toả ra khi tạo thành liên kết.',[[`Phá vỡ liên kết: ${vE(A)} = ${sE(A)} kJ`,.25],[`Tạo thành liên kết: ${vE(B)} = ${sE(B)} kJ`,.25]]],
    ['Tính biến thiên enthalpy chuẩn của phản ứng và rút ra nhận xét.',[[`${DHr} = ${sE(A)} − ${sE(B)} = ${so(a)} kJ`,.25],[`Phản ứng ${a<0?'toả nhiệt':'thu nhiệt'}`,.25]]]]}}]
});
/* ---------------- Bài 19. Tốc độ phản ứng ---------------- */
const P19=[
  ['Tăng nồng độ chất phản ứng thường làm tăng tốc độ phản ứng.','Tăng nồng độ chất phản ứng luôn làm giảm tốc độ phản ứng.','Số va chạm hiệu quả giữa các hạt tăng.'],
  ['Tăng nhiệt độ làm tăng tốc độ phản ứng.','Tăng nhiệt độ làm giảm tốc độ phản ứng.','Các hạt chuyển động nhanh hơn, số va chạm hiệu quả tăng.'],
  ['Tăng áp suất làm tăng tốc độ phản ứng có chất khí tham gia.','Tăng áp suất làm giảm tốc độ phản ứng có chất khí tham gia.','Tăng áp suất làm tăng nồng độ chất khí.'],
  ['Tăng diện tích bề mặt tiếp xúc của chất rắn làm tăng tốc độ phản ứng.','Tăng diện tích bề mặt tiếp xúc của chất rắn làm giảm tốc độ phản ứng.','Số va chạm trong một đơn vị thời gian tăng.'],
  ['Chất xúc tác làm tăng tốc độ phản ứng và còn lại sau phản ứng.','Chất xúc tác làm tăng tốc độ phản ứng và bị tiêu hao hết sau phản ứng.','Khối lượng và bản chất hoá học của chất xúc tác không thay đổi sau phản ứng.'],
  ['Hằng số tốc độ phản ứng chỉ phụ thuộc bản chất phản ứng và nhiệt độ.','Hằng số tốc độ phản ứng phụ thuộc nồng độ các chất phản ứng.','k không phụ thuộc nồng độ.'],
  ['Hằng số tốc độ k bằng tốc độ phản ứng khi nồng độ các chất đầu đều bằng 1 M.','Hằng số tốc độ k luôn bằng 1 với mọi phản ứng.','Thay nồng độ bằng 1 M vào biểu thức tốc độ được v = k.'],
  ['Chất xúc tác làm giảm năng lượng hoạt hoá của phản ứng.','Chất xúc tác làm tăng năng lượng hoạt hoá của phản ứng.','Năng lượng hoạt hoá giảm nên số va chạm hiệu quả tăng.']];
LT(19,'yt','TH','tốc độ phản ứng và các yếu tố ảnh hưởng',P19);
DEM(19,'dem','TH','tốc độ phản ứng và các yếu tố ảnh hưởng',P19);
PL(19,'tnt','NB',{n:'Biện pháp',p:'làm tăng tốc độ phản ứng giữa đá vôi và dung dịch HCl',g:'Tăng nồng độ, nhiệt độ, diện tích bề mặt đều làm tăng tốc độ phản ứng.'},['nghiền nhỏ đá vôi','đun nóng nhẹ dung dịch','dùng dung dịch HCl có nồng độ lớn hơn','khuấy đều hỗn hợp'],['pha loãng dung dịch HCl','làm lạnh dung dịch','dùng đá vôi dạng viên to hơn','thêm nước vào hỗn hợp']);
CH(19,{
  yto:['TH',[
    ['Người ta dùng nồi áp suất để nấu thức ăn nhanh chín hơn. Yếu tố chính làm tăng tốc độ quá trình là','nhiệt độ.',['nồng độ.','chất xúc tác.','diện tích bề mặt.'],'Trong nồi áp suất, nước sôi ở nhiệt độ cao hơn 100 °C.'],
    ['Khi nhóm bếp than, người ta thường quạt gió. Yếu tố làm than cháy nhanh hơn là','nồng độ oxygen.',['chất xúc tác.','diện tích bề mặt của than.','khối lượng than.'],'Quạt gió cung cấp thêm không khí chứa oxygen.'],
    ['Bảo quản thực phẩm trong tủ lạnh để giữ được lâu hơn là ứng dụng ảnh hưởng của yếu tố','nhiệt độ.',['nồng độ.','áp suất.','chất xúc tác.'],'Nhiệt độ thấp làm chậm các phản ứng phân huỷ thực phẩm.'],
    ['Chẻ nhỏ củi khi đun bếp để củi cháy nhanh hơn là ứng dụng ảnh hưởng của yếu tố','diện tích bề mặt.',['nồng độ.','áp suất.','chất xúc tác.'],'Diện tích tiếp xúc với oxygen tăng.'],
    ['Rắc men vào tinh bột đã nấu chín để ủ rượu là ứng dụng ảnh hưởng của yếu tố','chất xúc tác.',['nồng độ.','áp suất.','diện tích bề mặt.'],'Men chứa enzyme là chất xúc tác sinh học.']]],
  tnx:['TH',[
    ['Cho một ít bột MnO2 vào ống nghiệm đựng dung dịch H2O2 thì khí oxygen thoát ra mạnh hơn. MnO2 đóng vai trò','chất xúc tác.',['chất khử.','chất oxi hoá.','sản phẩm.'],'MnO₂ làm tăng tốc độ phản ứng phân huỷ H₂O₂, không bị tiêu hao.'],
    ['Cho 1 g đá vôi dạng viên và 1 g đá vôi dạng bột vào hai cốc chứa cùng lượng dư dung dịch HCl cùng nồng độ. Hiện tượng quan sát được là','cốc chứa đá vôi bột sủi bọt khí mạnh hơn.',['cốc chứa đá vôi viên sủi bọt khí mạnh hơn.','hai cốc sủi bọt khí như nhau.','cả hai cốc đều không có khí thoát ra.'],'Đá vôi bột có diện tích bề mặt lớn hơn.'],
    ['Cho dung dịch H2SO4 cùng nồng độ vào ba bình chứa dung dịch Na2S2O3 0,05 M; 0,10 M; 0,30 M đặt trên tờ giấy có chữ X. Bình có chữ X bị che khuất nhanh nhất là bình chứa Na2S2O3','0,30 M.',['0,05 M.','0,10 M.','không xác định được.'],'Nồng độ càng lớn, sulfur tạo thành càng nhanh.']]]
});
const VT=[['2NO + O2 -> 2NO2',['NO',2],['O2',1]],['H2 + I2 -> 2HI',['H2',1],['I2',1]],['2SO2 + O2 -> 2SO3',['SO2',2],['O2',1]],['2CO + O2 -> 2CO2',['CO',2],['O2',1]]];
const cc=(c,m)=>`<i>C</i>${m>1?sup(m):''}${sub(c.replace(/(\d)/g,'$1'))}`;
NX(19,{
  bt:['NB',r=>{const [p,[a,m],[b,n]]=r.pick(VT);const f=(x,y)=>`v = k·${cc(a,x)}·${cc(b,y)}`;const g=m===1?[[2,1],[1,2],[2,2]]:[[1,1],[1,2],[2,2]];return{q:`Phản ứng đơn giản ${p} có biểu thức tốc độ theo định luật tác dụng khối lượng là`,a:f(m,n),w:g.map(x=>f(...x)),s:`Với phản ứng đơn giản, số mũ của nồng độ là hệ số của chất đầu trong phương trình: ${f(m,n)}.`}}],
  tb:['TH',r=>{const [p]=r.pick([['N2 + 3H2 -> 2NH3'],['2SO2 + O2 -> 2SO3'],['2N2O5 -> 4NO2 + O2'],['2CO + O2 -> 2CO2']]),V=docPT(p),A=V[0].slice(-1)[0],B=V[1][0],f=(n,c,am)=>`${am?MINUS:''}${fr((n>1?'1':'')+(n>1?'·':'')+`Δ<i>C</i>${sub(c)}`,(n>1?n+'·':'')+'Δt')}`;return{q:`Cho phản ứng ở thể khí: ${p}. Biểu thức nào sau đây tính đúng tốc độ trung bình của phản ứng?`,a:`v = ${f(B[0],B[1],0)}`,w:[`v = ${f(B[0],B[1],1)}`,`v = ${f(B[0]+1,B[1],0)}`,`v = ${f(A[0],A[1],0)}`],s:`Tốc độ trung bình tính theo sản phẩm mang dấu +, theo chất đầu mang dấu −, chia cho hệ số của chất trong phương trình.`}}]
});
BT(19,{
  vtb:['TH',r=>{const [p,c,n]=r.pick([['2H2O2 -> 2H2O + O2','H2O2',2],['2N2O5 -> 4NO2 + O2','N2O5',2],['2NOCl -> 2NO + Cl2','NOCl',2]]),t=r.pick([10,20,50,100,200]),d=r.pick([.02,.04,.08,.1,.16,.2]),c1=r.pick([.3,.4,.5]);return{d:`Cho phản ứng: ${p}. Sau ${t} giây, nồng độ ${c} giảm từ ${so(c1)} M xuống còn ${so(lam(c1-d,3))} M.`,h:'tốc độ trung bình của phản ứng (tính theo đơn vị 10⁻³ M/s) trong khoảng thời gian này',a:d/n/t*1000,tr:2,u:'',w:[d/t*1000,d/t*2000,(c1-d)/t*1000],s:`v = −(1/${n})·(${so(lam(c1-d,3))} − ${so(c1)})/${t} = ${so(lam(d/n/t*1000,2))}·10⁻³ M/s.`}}],
  vh:['TH',r=>{const g=r.pick([2,3,4]),k=r.pick([1,2,3].slice(0,g===4?2:3)),t=r.pick([20,25,30,40]);return{d:`Một phản ứng có hệ số nhiệt độ Van't Hoff là ${g}. Khi tăng nhiệt độ từ ${t} °C lên ${t+10*k} °C`.replace("Van't","Van’t"),nq:'thì tốc độ phản ứng tăng số lần là',h:'thì số lần tăng của tốc độ phản ứng',a:g**k,u:'',w:[g*k===g**k?g+k+1:g*k,g**(k+1),g+k],s:`v₂/v₁ = ${g}${sup(`(${t+10*k} − ${t})/10`)} = ${g}${sup(k)} = ${g**k}.`}}],
  gam:['VD',r=>{const g=r.pick([2,3,4]),k=r.pick([2,3]),t=r.pick([20,25,30]);return{d:`Khi tăng nhiệt độ từ ${t} °C lên ${t+10*k} °C, tốc độ của một phản ứng tăng ${g**k} lần.`,h:'hệ số nhiệt độ Van’t Hoff của phản ứng',a:g,u:'',w:[g**k/k,g+1,g+2],s:`γ${sup(k)} = ${g**k} nên γ = ${g}.`}}],
  nd:['VD',r=>{const [p,[a,m],[b,n]]=r.pick(VT.filter(x=>x[1][1]===2)),x=r.pick([2,3,4]),y=r.pick([1,2,3]);return{d:`Phản ứng đơn giản ${p} xảy ra ở nhiệt độ không đổi. Tăng nồng độ ${a} lên ${x} lần${y>1?`, đồng thời tăng nồng độ ${b} lên ${y} lần`:`, giữ nguyên nồng độ ${b}`}`,nq:'thì tốc độ phản ứng tăng số lần là',h:'thì số lần tăng của tốc độ phản ứng',a:x*x*y,u:'',w:[x*y===x*x*y?1:x*y,x*y*y===x*x*y?x*x*y+2:x*y*y,x+y],s:`v = k·${cc(a,2)}·${cc(b,1)} nên v tăng ${x}²·${y} = ${x*x*y} lần.`}}],
  k:['VD',r=>{const [p,[a,m],[b,n]]=r.pick(VT.filter(x=>x[1][1]===2)),k=r.pick([.5,1,2,4]),x=r.pick([.1,.2,.5]),y=r.pick([.1,.2,.4,.5]),v=k*x*x*y;return{d:`Phản ứng đơn giản ${p} có hằng số tốc độ k = ${so(k)} M⁻²·s⁻¹.`,h:`tốc độ phản ứng (tính theo đơn vị 10⁻³ M/s) khi nồng độ ${a} là ${so(x)} M, nồng độ ${b} là ${so(y)} M`,a:v*1000,u:'',w:[k*x*y*1000,k*x*y*y*1000===v*1000?v*500:k*x*y*y*1000,v*2000],s:`v = ${so(k)}·(${so(x)})²·${so(y)} = ${so(v*1000)}·10⁻³ M/s.`}}],
  tg:['VDC',r=>{const g=r.pick([2,3]),k=r.pick([2,3]),t0=r.pick([20,30]),T0=r.pick([1,2,3])*g**k;return{d:`Một phản ứng có hệ số nhiệt độ Van’t Hoff bằng ${g}. Ở ${t0} °C, phản ứng kết thúc sau ${T0} phút.`,h:`thời gian để phản ứng kết thúc ở ${t0+10*k} °C`,a:T0/g**k,u:'phút',w:[T0/(g*k),T0/g,T0/k],s:`Tốc độ tăng ${g}${sup(k)} = ${g**k} lần nên thời gian giảm ${g**k} lần: ${T0}/${g**k} = ${so(T0/g**k)} phút.`}}]
});
DB(19,{
  ds:['TH',r=>{const [p,[a,m],[b,n]]=r.pick(VT.filter(x=>x[1][1]===2)),x=r.pick([2,3]);return{d:`Xét phản ứng đơn giản xảy ra trong bình kín: ${p} (các chất đều ở thể khí).`,i:[
    [`Biểu thức tốc độ phản ứng là v = k·${cc(a,2)}·${cc(b,1)}.`,`Biểu thức tốc độ phản ứng là v = k·${cc(a,1)}·${cc(b,1)}.`,'Số mũ là hệ số của chất đầu.'],[`Khi nồng độ ${a} tăng ${x} lần, nồng độ ${b} không đổi, tốc độ phản ứng tăng ${x*x} lần.`,`Khi nồng độ ${a} tăng ${x} lần, nồng độ ${b} không đổi, tốc độ phản ứng tăng ${x} lần.`,`${x}² = ${x*x}.`],
    ['Tăng nhiệt độ thì hằng số tốc độ k tăng.','Tăng nồng độ các chất thì hằng số tốc độ k tăng.','k chỉ phụ thuộc bản chất phản ứng và nhiệt độ.'],['Nén hỗn hợp khí (giảm thể tích bình) làm tăng tốc độ phản ứng.','Nén hỗn hợp khí (giảm thể tích bình) làm giảm tốc độ phản ứng.','Giảm thể tích làm nồng độ các chất khí tăng.']]}}],
  tn1:['VD',r=>{const q=r.pick([2,4]),t=r.pick([60,80,120]);return{d:`Hai thí nghiệm với cùng khối lượng Mg dư, cùng thể tích dung dịch HCl 1 M: thí nghiệm (1) dùng Mg dạng bột, thí nghiệm (2) dùng Mg dạng dải. Đồ thị thể tích khí H2 theo thời gian như hình.${hinhCt([{f:v=>1*(1-Math.exp(-7*v))*.85,t:'(1)'},{f:v=>.85*(1-Math.exp(-2.6*v))*.985,t:'(2)',duoi:1}],[],'Thể tích H₂')}`,i:[
    ['Ở giai đoạn đầu, tốc độ phản ứng ở thí nghiệm (1) lớn hơn thí nghiệm (2).','Ở giai đoạn đầu, tốc độ phản ứng ở thí nghiệm (2) lớn hơn thí nghiệm (1).','Mg bột có diện tích bề mặt lớn hơn, đường (1) dốc hơn.'],['Khi phản ứng kết thúc, thể tích khí H2 thu được ở hai thí nghiệm bằng nhau.','Khi phản ứng kết thúc, thể tích khí H2 ở thí nghiệm (1) lớn gấp đôi thí nghiệm (2).','Lượng HCl (chất hết) như nhau.'],
    ['Tốc độ phản ứng giảm dần theo thời gian.','Tốc độ phản ứng không đổi trong suốt thí nghiệm.','Nồng độ HCl giảm dần nên đường cong thoải dần.'],['Nếu dùng HCl 2 M (cùng thể tích) thì phản ứng ban đầu xảy ra nhanh hơn.','Nếu dùng HCl 2 M (cùng thể tích) thì phản ứng ban đầu xảy ra chậm hơn.','Nồng độ tăng thì tốc độ tăng.']]}}]
});
TA(19,{
  t1:['VD',r=>{const [p,[a,m],[b,n]]=r.pick(VT.filter(x=>x[1][1]===2)),x=r.pick([2,3]),y=r.pick([2,3]);return{d:`Phản ứng đơn giản ${p} (các chất ở thể khí) xảy ra ở nhiệt độ không đổi.`,p:[
    ['Viết biểu thức tốc độ phản ứng theo định luật tác dụng khối lượng.',[[`v = k·${cc(a,2)}·${cc(b,1)}`,.25]]],
    [`Tốc độ phản ứng thay đổi thế nào khi tăng nồng độ ${a} lên ${x} lần, giữ nguyên nồng độ ${b}?`,[[`Tăng ${x}² = ${x*x} lần`,.25]]],
    [`Tốc độ phản ứng thay đổi thế nào khi nén để thể tích hỗn hợp giảm ${y} lần?`,[[`Nồng độ mỗi khí tăng ${y} lần`,.25],[`Tốc độ tăng ${y}²·${y} = ${y**3} lần`,.25]]]]}}],
  t2:['TH',r=>{const [q,a]=r.pick([['Vì sao thanh củi chẻ nhỏ cháy nhanh hơn khúc củi to?','Củi chẻ nhỏ có diện tích bề mặt tiếp xúc với oxygen lớn hơn nên tốc độ phản ứng cháy tăng'],['Vì sao thức ăn để trong tủ lạnh lâu hỏng hơn để ngoài?','Nhiệt độ thấp làm giảm tốc độ các phản ứng phân huỷ, ôi thiu'],['Vì sao than cháy trong bình khí oxygen mãnh liệt hơn ngoài không khí?','Nồng độ oxygen trong bình lớn hơn nên tốc độ phản ứng tăng']]);return{d:'Vận dụng kiến thức về tốc độ phản ứng, hãy trả lời:',p:[[q,[[a,.5]]],['Nêu hai yếu tố khác (ngoài yếu tố trên) ảnh hưởng đến tốc độ phản ứng và cho biết ảnh hưởng đó.',[['Nêu đúng yếu tố thứ nhất, ví dụ chất xúc tác làm tăng tốc độ phản ứng',.25],['Nêu đúng yếu tố thứ hai, ví dụ tăng áp suất làm tăng tốc độ phản ứng có chất khí',.25]]]]}}]
});
/* ---------------- Bài 21. Nhóm halogen ---------------- */
const P21=[
  ['Nguyên tử halogen có 7 electron ở lớp ngoài cùng.','Nguyên tử halogen có 5 electron ở lớp ngoài cùng.','Cấu hình lớp ngoài cùng ns²np⁵.'],
  ['Trong tự nhiên, halogen chỉ tồn tại ở dạng hợp chất.','Trong tự nhiên, halogen tồn tại chủ yếu ở dạng đơn chất.','Halogen hoạt động hoá học mạnh, phần lớn ở dạng muối halide.'],
  ['Từ F2 đến I2, tính oxi hoá giảm dần.','Từ F2 đến I2, tính oxi hoá tăng dần.','Bán kính nguyên tử tăng, độ âm điện giảm.'],
  ['Từ F2 đến I2, nhiệt độ nóng chảy và nhiệt độ sôi tăng dần.','Từ F2 đến I2, nhiệt độ nóng chảy và nhiệt độ sôi giảm dần.','Khối lượng phân tử và tương tác van der Waals tăng.'],
  ['Fluorine chỉ có số oxi hoá −1 trong mọi hợp chất.','Fluorine có các số oxi hoá −1, +1, +3, +5, +7 trong hợp chất.','F có độ âm điện lớn nhất.'],
  ['Chlorine đẩy được bromine ra khỏi dung dịch muối bromide.','Iodine đẩy được bromine ra khỏi dung dịch muối bromide.','Cl2 + 2NaBr -> 2NaCl + Br2; I₂ có tính oxi hoá yếu hơn Br₂.'],
  ['Khí chlorine ẩm có tính tẩy màu.','Khí chlorine khô và ẩm đều không có tính tẩy màu.','Cl2 + H2O <-> HCl + HClO; HClO có tính oxi hoá mạnh.'],
  ['Khi đun nóng, iodine thăng hoa.','Khi đun nóng, iodine phân huỷ thành hai khí khác nhau.','I₂ chuyển trực tiếp từ thể rắn sang thể hơi.']];
LT(21,'hal','NB','các đơn chất nhóm halogen',P21);
DEM(21,'dem','TH','các đơn chất nhóm halogen',P21);
CH(21,{
  tc:['NB',[
    ['Ở điều kiện thường, halogen nào sau đây là chất lỏng, màu nâu đỏ?','Bromine.',['Fluorine.','Chlorine.','Iodine.'],'F₂ khí lục nhạt, Cl₂ khí vàng lục, Br₂ lỏng nâu đỏ, I₂ rắn tím đen.'],
    ['Ở điều kiện thường, halogen nào sau đây là chất rắn, màu tím đen?','Iodine.',['Fluorine.','Chlorine.','Bromine.'],'I₂ là chất rắn màu tím đen.'],
    ['Khí nào sau đây có màu vàng lục?','Cl2',['F2','O2','HCl'],'Chlorine là khí màu vàng lục, mùi xốc, độc.'],
    ['Đơn chất halogen có tính oxi hoá mạnh nhất là','F2',['Cl2','Br2','I2'],'Tính oxi hoá giảm dần từ F₂ đến I₂.'],
    ['Halogen tập trung nhiều ở tuyến giáp của người (ở dạng hợp chất) là','iodine.',['fluorine.','chlorine.','bromine.'],'Thiếu iodine gây bệnh bướu cổ.'],
    ['Cấu hình electron lớp ngoài cùng của nguyên tử các nguyên tố nhóm halogen có dạng','ns^{2}np^{5}',['ns^{2}np^{4}','ns^{2}np^{6}','ns^{2}np^{3}'],'Halogen thuộc nhóm VIIA.']]],
  ud:['TH',[
    ['Nước Javel được tạo thành khi cho khí chlorine tác dụng với','dung dịch NaOH ở nhiệt độ thường.',['dung dịch KOH đun nóng.','nước.','dung dịch NaBr.'],'Cl2 + 2NaOH -> NaCl + NaClO + H2O.'],
    ['Chất tạo ra tính tẩy màu, sát khuẩn của nước chlorine là','HClO.',['HCl.','H2O.','Cl^-.'],'HClO có tính oxi hoá mạnh.'],
    ['Khi cho khí chlorine tác dụng với dung dịch KOH đun nóng, sản phẩm chứa chlorine là','KCl và KClO3.',['KCl và KClO.','KClO và KClO3.','chỉ có KCl.'],'3Cl2 + 6KOH ->{t°} 5KCl + KClO3 + 3H2O.'],
    ['Trong công nghiệp, bromine được điều chế từ nước biển nhờ phản ứng của muối bromide với','Cl2.',['I2.','O2.','HCl.'],'Cl2 + 2NaBr -> 2NaCl + Br2.']]],
  tnh:['TH',[
    ['Cho vài giọt nước chlorine vào dung dịch NaI có sẵn vài giọt hồ tinh bột. Hiện tượng quan sát được là','dung dịch chuyển màu xanh tím.',['có kết tủa trắng.','dung dịch chuyển màu hồng.','không có hiện tượng gì.'],'Cl2 + 2NaI -> 2NaCl + I2; I₂ làm hồ tinh bột chuyển màu xanh tím.'],
    ['Đưa mẩu giấy màu ẩm vào bình chứa khí chlorine. Hiện tượng quan sát được là','mẩu giấy mất màu.',['mẩu giấy đậm màu hơn.','mẩu giấy bốc cháy.','mẩu giấy không thay đổi.'],'Khí chlorine tác dụng với nước tạo HClO có tính tẩy màu.'],
    ['Đốt nóng dây sắt rồi đưa vào bình khí chlorine, thu được khói màu nâu đỏ là','FeCl3.',['FeCl2.','Fe2O3.','Fe3O4.'],'2Fe + 3Cl2 ->{t°} 2FeCl3.'],
    ['Cho vài giọt nước chlorine vào dung dịch NaBr không màu. Hiện tượng quan sát được là','dung dịch chuyển sang màu vàng nâu.',['dung dịch chuyển sang màu xanh.','có kết tủa vàng.','có khí không màu thoát ra.'],'Br₂ sinh ra tan trong nước có màu vàng nâu.']]]
});
PL(21,'pu','TH',{n:'Phản ứng',p:'xảy ra được ở điều kiện thích hợp',kp:'<b>không</b> xảy ra',g:'Halogen có tính oxi hoá mạnh hơn đẩy halogen yếu hơn ra khỏi dung dịch muối.'},['Cl2 + 2NaBr -> 2NaCl + Br2','Br2 + 2NaI -> 2NaBr + I2','Cl2 + 2NaI -> 2NaCl + I2','H2 + Cl2 -> 2HCl'],['Br2 + 2NaCl --> 2NaBr + Cl2','I2 + 2NaBr --> 2NaI + Br2','I2 + 2NaCl --> 2NaI + Cl2']);
NX(21,{
  sx:['TH',r=>{const [t,L,s]=r.pick([['tính oxi hoá giảm dần',['F2','Cl2','Br2','I2'],'Độ âm điện giảm, bán kính tăng.'],['nhiệt độ sôi tăng dần',['F2','Cl2','Br2','I2'],'Khối lượng phân tử và tương tác van der Waals tăng.'],['màu sắc đậm dần',['F2','Cl2','Br2','I2'],'Lục nhạt, vàng lục, nâu đỏ, tím đen.'],['tính oxi hoá tăng dần',['I2','Br2','Cl2','F2'],'Độ âm điện tăng, bán kính giảm.']]);return{q:`Dãy đơn chất halogen sắp xếp theo chiều ${t} là`,a:L.join(', ')+'.',w:[[3,2,1,0],[1,0,2,3],[0,2,1,3]].map(p=>p.map(i=>L[i]).join(', ')+'.'),s}}],
  sp:['TH',r=>{const [M,h]=r.pick([['Na',1],['Mg',2],['Al',3],['Fe',3]]),X=M==='Fe'?r.pick(['Cl','Br']):r.pick(['Cl','Br','F']),f=k=>M+X+(k>1?k:'');return{q:`Sản phẩm của phản ứng giữa ${M} và ${X}2 dư (điều kiện thích hợp) là`,a:f(h)+'.',w:[1,2,3,4].filter(k=>k!==h).map(k=>f(k)+'.'),s:`${X}₂ oxi hoá ${M} lên mức oxi hoá +${h}.`}}]
});
BT(21,{
  mm:['TH',r=>{const [M,k,h]=r.pick([['Na',23,1],['Mg',24,2],['Al',27,3],['Fe',56,3],['Cu',64,2]]),n=r.pick([.1,.2,.3,.05,.4]),V=n*h/2*VM;return{d:`Cho ${so(n*k)} g ${M} tác dụng vừa đủ với khí Cl2 (đun nóng). Biết ${cVM}.`,h:'thể tích khí Cl2 đã phản ứng ở điều kiện chuẩn',a:V,tr:2,u:'L',w:[n*VM===V?2*V:n*VM,2*V,V/3],s:`n(${M}) = ${so(n)} mol; n(Cl₂) = ${so(n)}·${h}/2 = ${so(n*h/2)} mol; V ${gan(lam(V,2),V)?'=':'≈'} ${so(lam(V,2))} L.`}}],
  day:['VD',r=>{const [X,k,Y]=r.pick([['Br',80,'NaBr'],['I',127,'NaI'],['Br',80,'KBr'],['I',127,'KI']]),V=r.pick([100,200,250,500]),c=r.pick([.1,.2,.4,.5]),n=V/1000*c;return{d:`Cho khí Cl2 dư vào ${V} mL dung dịch ${Y} ${so(c)} M, phản ứng hoàn toàn (chỉ xét phản ứng tạo ${X}2).`,h:`khối lượng ${X}2 tạo thành`,a:n*k,u:'g',w:[2*n*k,n*k/2,n*(k+23)],s:`n(${Y}) = ${so(n)} mol; Cl2 + 2${Y} -> 2${Y.replace(X,'')}Cl + ${X}2 nên n(${X}₂) = ${so(n/2)} mol; m = ${so(n/2)}·${2*k} = ${so(n*k)} g.`}}],
  kt:['VD',r=>{const V=r.pick([80,50,120,60,40]),c=r.pick([5,4,6]);return{d:`Một nhà máy nước dùng ${c} mg Cl2 để khử trùng 1 L nước sinh hoạt.`,h:`khối lượng Cl2 cần dùng để khử trùng ${V} nghìn m³ nước`,a:V*c,u:'kg',w:[V*c/10,V*c*10,V*c/2],s:`${V}·10³ m³ = ${V}·10⁶ L; m = ${V}·10⁶·${c} mg = ${V*c}·10⁶ mg = ${V*c} kg.`}}],
  xk:['VDC',r=>{const [X,k]=r.pick([['Cl',35.5],['Br',80]]),[M,h,Mm]=r.pick([['Al',3,27],['Mg',2,24],['Fe',3,56]]),n=r.pick([.1,.2]),m1=n*Mm,m2=n*(Mm+h*k);return{d:`Cho ${so(m1)} g kim loại ${M} tác dụng hoàn toàn với đơn chất halogen X2 dư, thu được ${so(m2)} g muối.`,h:'nguyên tử khối của X',a:k,u:'',w:[X==='Cl'?80:35.5,2*k,k+12],s:`Khối lượng halogen: ${so(m2)} − ${so(m1)} = ${so(m2-m1)} g; n(X) = ${h}·${so(n)} = ${so(h*n)} mol; X = ${so(m2-m1)}/${so(h*n)} = ${so(k)} (${X}).`}}]
});
DB(21,{ds:['TH',r=>({d:'Thực hiện thí nghiệm: ống (1) chứa dung dịch NaBr, ống (2) chứa dung dịch NaI, thêm vào mỗi ống vài giọt nước chlorine; ống (3) chứa dung dịch NaI, thêm vài giọt nước bromine loãng.',i:[
  ['Ở ống (1) có bromine được tạo thành.','Ở ống (1) không xảy ra phản ứng.','Cl2 + 2NaBr -> 2NaCl + Br2.'],['Ở ống (3), bromine đóng vai trò chất oxi hoá.','Ở ống (3), bromine đóng vai trò chất khử.','Br2 + 2NaI -> 2NaBr + I2; Br₂ nhận electron.'],
  ['Có thể dùng hồ tinh bột để nhận ra iodine sinh ra ở ống (2).','Có thể dùng quỳ tím để nhận ra iodine sinh ra ở ống (2).','Iodine làm hồ tinh bột chuyển màu xanh tím.'],['Các phản ứng trên chứng tỏ tính oxi hoá giảm dần: Cl2 > Br2 > I2.','Các phản ứng trên chứng tỏ tính oxi hoá tăng dần: Cl2 < Br2 < I2.','Halogen mạnh hơn đẩy được halogen yếu hơn.']]})]});
TA(21,{
  t1:['TH',r=>{const L=[['Cl2 tác dụng với Fe (đun nóng)','2Fe + 3Cl2 ->{t°} 2FeCl3'],['Cl2 tác dụng với H2 (chiếu sáng)','H2 + Cl2 ->{as} 2HCl'],['Cl2 tác dụng với dung dịch NaOH ở nhiệt độ thường','Cl2 + 2NaOH -> NaCl + NaClO + H2O'],['Cl2 tác dụng với dung dịch NaBr','Cl2 + 2NaBr -> 2NaCl + Br2'],['Br2 tác dụng với dung dịch KI','Br2 + 2KI -> 2KBr + I2'],['F2 tác dụng với nước','2F2 + 2H2O -> 4HF + O2'],['Cl2 tác dụng với dung dịch KOH đun nóng','3Cl2 + 6KOH ->{t°} 5KCl + KClO3 + 3H2O']];const x=r.shuffle(L).slice(0,4);return{d:'Viết phương trình hoá học của các phản ứng sau:',p:x.map(([a,b],i)=>[`${a}.`,[[b,.25]]])}}],
  t2:['VD',r=>{const [M,k,h]=r.pick([['Al',27,3],['Fe',56,3],['Mg',24,2]]),n=r.pick([.1,.2,.4]),m=n*(k+h*35.5);return{d:`Đốt cháy hoàn toàn ${so(n*k)} g ${M} trong khí Cl2 dư.`,p:[
    ['Viết phương trình hoá học và xác định chất khử, chất oxi hoá.',[[h===3?`2${M} + 3Cl2 ->{t°} 2${M}Cl3`:`${M} + Cl2 ->{t°} ${M}Cl2`,.25],[`Chất khử: ${M}; chất oxi hoá: Cl2`,.25]]],
    ['Tính khối lượng muối thu được.',[[`n(muối) = n(${M}) = ${so(n)} mol`,.25],[`m = ${so(n)}·${so(k+h*35.5)} = ${so(m)} g`,.25]]]]}}]
});
/* ---------------- Bài 22. Hydrogen halide. Muối halide ---------------- */
const P22=[
  ['Từ HCl đến HI, nhiệt độ sôi tăng dần.','Từ HCl đến HI, nhiệt độ sôi giảm dần.','Tương tác van der Waals và khối lượng phân tử tăng.'],
  ['HF có nhiệt độ sôi cao bất thường do có liên kết hydrogen giữa các phân tử.','HF có nhiệt độ sôi thấp nhất trong các hydrogen halide.','HF sôi ở +19,5 °C, cao hơn HCl, HBr, HI.'],
  ['Từ HF đến HI, tính acid của dung dịch tăng dần.','Từ HF đến HI, tính acid của dung dịch giảm dần.','Độ bền liên kết H–X giảm dần; HF là acid yếu.'],
  ['Dung dịch HF ăn mòn được thuỷ tinh.','Dung dịch HCl ăn mòn được thuỷ tinh.','SiO2 + 4HF -> SiF4 + 2H2O.'],
  ['Ion I^- có tính khử mạnh hơn ion Cl^-.','Ion I^- có tính khử yếu hơn ion Cl^-.','Tính khử tăng dần: Cl⁻ < Br⁻ < I⁻.'],
  ['AgCl là chất kết tủa màu trắng.','AgF là chất kết tủa màu trắng.','AgF tan; AgCl trắng, AgBr vàng nhạt, AgI vàng.'],
  ['Hydrochloric acid được dùng để tẩy gỉ sét trên bề mặt thép.','Hydrochloric acid được dùng để tạo lớp gỉ bảo vệ bề mặt thép.','HCl hoà tan oxide sắt.']];
LT(22,'hx','NB','hydrogen halide và muối halide',P22);
DEM(22,'dem','TH','hydrogen halide và muối halide',P22);
PL(22,'td','TH',{p:'tác dụng được với dung dịch HCl loãng',g:'HCl tác dụng với kim loại đứng trước H, oxide base, base, muối carbonate, AgNO3.'},['Fe','Zn','CuO','NaOH','CaCO3','AgNO3','NaHCO3'],['Cu','Ag','NaNO3','BaSO4','Au']);
PL(22,'kt','TH',{n:'Dung dịch',p:'tạo kết tủa với dung dịch AgNO3',g:'Ag⁺ tạo kết tủa với Cl⁻, Br⁻, I⁻; AgF và AgNO3 tan.'},['NaCl','KBr','NaI','CaCl2','HCl'],['NaF','KNO3','HNO3','Cu(NO3)2']);
CH(22,{
  nb:['NB',[
    ['Kết tủa AgBr có màu','vàng nhạt.',['trắng.','đen.','xanh lam.'],'AgCl trắng, AgBr vàng nhạt, AgI vàng.'],['Kết tủa AgCl có màu','trắng.',['vàng.','đen.','nâu đỏ.'],'AgCl là kết tủa trắng.'],
    ['Acid nào sau đây dùng để khắc chữ lên thuỷ tinh?','HF.',['HCl.','HBr.','HI.'],'SiO2 + 4HF -> SiF4 + 2H2O.'],['Trong dãy HF, HCl, HBr, HI, acid mạnh nhất là','HI.',['HF.','HCl.','HBr.'],'Tính acid tăng từ HF đến HI.'],
    ['Hydrogen halide có nhiệt độ sôi cao nhất là','HF.',['HCl.','HBr.','HI.'],'Giữa các phân tử HF có liên kết hydrogen.'],
    ['Thuốc thử dùng để phân biệt dung dịch NaCl và dung dịch NaF là','dung dịch AgNO3.',['quỳ tím.','dung dịch NaOH.','dung dịch BaCl2.'],'NaCl tạo kết tủa trắng AgCl; NaF không tạo kết tủa.']]],
  tnk:['TH',[
    ['Cho Zn và Cu lần lượt vào hai ống nghiệm chứa dung dịch HCl loãng. Hiện tượng quan sát được là','chỉ ống chứa Zn có khí thoát ra.',['chỉ ống chứa Cu có khí thoát ra.','cả hai ống đều có khí thoát ra.','cả hai ống đều không có khí thoát ra.'],'Cu đứng sau H trong dãy hoạt động hoá học.'],
    ['Cho NaI rắn tác dụng với H2SO4 đặc, thu được I2 và H2S. Trong phản ứng này ion I^- thể hiện','tính khử.',['tính oxi hoá.','tính acid.','tính base.'],'8NaI + 9H2SO4 -> 8NaHSO4 + 4I2 + H2S + 4H2O; số oxi hoá của iodine tăng từ −1 lên 0.'],
    ['Trong phòng thí nghiệm, khí HCl được điều chế bằng cách cho NaCl rắn tác dụng với','H2SO4 đặc.',['H2SO4 loãng.','HNO3 loãng.','dung dịch NaOH.'],'NaCl + H2SO4 -> NaHSO4 + HCl.'],
    ['Không điều chế HBr bằng cách cho NaBr rắn tác dụng với H2SO4 đặc, nóng vì','HBr sinh ra bị H2SO4 đặc oxi hoá thành Br2.',['NaBr không tác dụng với H2SO4.','HBr không bay hơi.','NaBr không tan trong nước.'],'2NaBr + 3H2SO4 -> 2NaHSO4 + Br2 + SO2 + 2H2O.']]]
});
BT(22,{
  h2:['TH',r=>{const [M,k,h]=r.pick([['Zn',65,2],['Fe',56,2],['Mg',24,2],['Al',27,3]]),n=r.pick([.1,.2,.05,.4]),V=n*h/2*VM;return{d:`Cho ${so(n*k)} g ${M} tác dụng hết với dung dịch HCl dư. Biết ${cVM}.`,h:'thể tích khí H2 thoát ra ở điều kiện chuẩn',a:V,tr:2,u:'L',w:[2*V,V/2,V*1.5],s:`${h===3?'2Al + 6HCl -> 2AlCl3 + 3H2':`${M} + 2HCl -> ${M}Cl2 + H2`}; n(H₂) = ${so(n*h/2)} mol; V ${gan(lam(V,2),V)?'=':'≈'} ${so(lam(V,2))} L.`}}],
  ag:['TH',r=>{const [X,k]=r.pick([['Cl',143.5],['Br',188],['I',235]]),V=r.pick([50,100,200]),c=r.pick([.1,.2,.5]),n=V/1000*c;return{d:`Cho ${V} mL dung dịch Na${X} ${so(c)} M tác dụng với dung dịch AgNO3 dư. Cho M(Ag${X}) = ${so(k)}.`,h:`khối lượng kết tủa Ag${X} thu được`,a:n*k,tr:2,u:'g',w:[2*n*k,n*k/2,n*k*1.4],s:`n(Ag${X}) = n(Na${X}) = ${so(n)} mol; m = ${so(n)}·${so(k)} ${gan(lam(n*k,2),n*k)?'=':'≈'} ${so(lam(n*k,2))} g.`}}],
  th:['VD',r=>{const V=r.pick([10,20,25,40]),c=r.pick([.1,.2,.05]),k=r.pick([.5,.8,1.2,1.5,2]),V2=V*k;return{d:`Trung hoà ${V} mL dung dịch HCl cần vừa đủ ${so(V2)} mL dung dịch NaOH ${so(c)} M.`,h:'nồng độ mol của dung dịch HCl',a:c*k,u:'M',w:[c/k,c*k*2,c*k/2],s:`C(HCl) = ${so(V2)}·${so(c)}/${V} = ${so(c*k)} M.`}}],
  hh:['VDC',r=>{const x=r.pick([.1,.2]),y=r.pick([.1,.15,.2,.3]),[A,a,ha,B,b,hb]=r.pick([['Mg',24,2,'Al',27,3],['Fe',56,2,'Al',27,3],['Zn',65,2,'Al',27,3]]),m=x*a+y*b,nh=x+1.5*y;return{d:`Hoà tan hoàn toàn ${so(m)} g hỗn hợp ${A} và ${B} trong dung dịch HCl dư, thu được ${so(lam(nh*VM,4))} L khí H2 (điều kiện chuẩn, 1 mol khí chiếm 24,79 L).`,h:`phần trăm khối lượng của ${A} trong hỗn hợp`,a:x*a/m*100,tr:1,u:'%',w:[y*b/m*100,x/(x+y)*100,x*a/m*50],s:`${a}x + ${b}y = ${so(m)}; x + 1,5y = ${so(nh)} → x = ${so(x)}, y = ${so(y)}. %m(${A}) = ${so(x*a)}/${so(m)}·100% ${gan(lam(x*a/m*100,1),x*a/m*100)?'=':'≈'} ${so(lam(x*a/m*100,1))}%.`}}],
  gi:['VD',r=>{const n=r.pick([.05,.1,.2,.25]),c=r.pick([.5,1,2,3]),V=n*6/c*1000;return{d:`Lớp gỉ trên một tấm thép chứa ${so(n*160)} g Fe2O3 (coi các thành phần khác không đáng kể).`,h:`thể tích dung dịch HCl ${so(c)} M tối thiểu để hoà tan hết lớp gỉ (chỉ xét phản ứng với Fe2O3)`,a:V,u:'mL',w:[V/6,V/3,V/2],s:`Fe2O3 + 6HCl -> 2FeCl3 + 3H2O; n(HCl) = 6·${so(n)} = ${so(6*n)} mol; V = ${so(6*n)}/${so(c)} = ${so(6*n/c)} L.`}}]
});
DB(22,{ds:['TH',r=>({d:'Có bốn ống nghiệm chứa riêng biệt các dung dịch NaF, NaCl, NaBr, NaI. Nhỏ vài giọt dung dịch AgNO3 vào từng ống.',i:[
  ['Có ba ống nghiệm xuất hiện kết tủa.','Cả bốn ống nghiệm đều xuất hiện kết tủa.','AgF tan trong nước nên ống chứa NaF không có kết tủa.'],['Ống chứa NaCl có kết tủa trắng.','Ống chứa NaCl có kết tủa vàng đậm.','NaCl + AgNO3 -> AgCl + NaNO3; AgCl màu trắng.'],
  ['Kết tủa ở ống chứa NaI có màu vàng.','Kết tủa ở ống chứa NaI có màu trắng.','AgI màu vàng.'],['Các phản ứng tạo kết tủa đều là phản ứng trao đổi.','Các phản ứng tạo kết tủa đều là phản ứng oxi hoá – khử.','Số oxi hoá các nguyên tố không thay đổi.']]})],
  d2:['VD',r=>{const n=r.pick([.1,.2]),[M,k]=r.pick([['Fe',56],['Zn',65],['Mg',24]]),mm=k+71;return{d:`Cho ${so(n*k)} g kim loại ${M} tác dụng hết với dung dịch HCl vừa đủ, thu được dung dịch X và khí Y.`,i:[
  [`Khí Y là H2.`,`Khí Y là Cl2.`,`${M} + 2HCl -> ${M}Cl2 + H2.`],[`Số mol HCl đã phản ứng là ${so(2*n)} mol.`,`Số mol HCl đã phản ứng là ${so(n)} mol.`,`n(HCl) = 2n(${M}).`],
  [`Khối lượng muối trong X là ${so(n*mm)} g.`,`Khối lượng muối trong X là ${so(n*(k+35.5))} g.`,`m = ${so(n)}·${mm} = ${so(n*mm)} g.`],[`Trong phản ứng, ${M} là chất khử.`,`Trong phản ứng, HCl là chất khử.`,`${M} nhường electron, H⁺ nhận electron.`]]}}]});
TA(22,{
  t1:['TH',r=>{const L=[['Fe','Fe + 2HCl -> FeCl2 + H2'],['MgO','MgO + 2HCl -> MgCl2 + H2O'],['Cu(OH)2','Cu(OH)2 + 2HCl -> CuCl2 + 2H2O'],['AgNO3','AgNO3 + HCl -> AgCl + HNO3'],['CaCO3','CaCO3 + 2HCl -> CaCl2 + CO2 + H2O'],['NaHCO3','NaHCO3 + HCl -> NaCl + CO2 + H2O'],['KMnO4','2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 5Cl2 + 8H2O'],['Al','2Al + 6HCl -> 2AlCl3 + 3H2']];const x=r.shuffle(L).slice(0,4);return{d:`Viết phương trình hoá học của phản ứng giữa hydrochloric acid với từng chất sau:`,p:x.map(([a,b],i)=>[`${a}.`,[[b,.25]]])}}],
  t2:['VD',r=>{const L=r.pick([['NaF','NaCl','NaI'],['NaCl','NaBr','NaNO3'],['HCl','NaCl','NaF']]),H=L[0]==='HCl';return{d:`Có ba lọ mất nhãn chứa riêng biệt các dung dịch: ${L.join(', ')}.`,p:[['Trình bày cách nhận biết các dung dịch trên, viết phương trình hoá học của phản ứng xảy ra.',H?[['Quỳ tím hoá đỏ: HCl',.25],['Cho AgNO3 vào hai dung dịch còn lại: kết tủa trắng là NaCl, không có kết tủa là NaF',.5],['NaCl + AgNO3 -> AgCl + NaNO3',.25]]:[['Cho dung dịch AgNO3 vào từng mẫu thử',.25],[L.includes('NaI')?'Không có kết tủa: NaF; kết tủa trắng: NaCl; kết tủa vàng: NaI':'Không có kết tủa: NaNO3; kết tủa trắng: NaCl; kết tủa vàng nhạt: NaBr',.25],['NaCl + AgNO3 -> AgCl + NaNO3',.25],[L.includes('NaI')?'NaI + AgNO3 -> AgI + NaNO3':'NaBr + AgNO3 -> AgBr + NaNO3',.25]]]]}}]
});
}
