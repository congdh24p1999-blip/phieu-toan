/* ================================================================
   Vật lí 12 – Chương IV. Vật lí hạt nhân (Bài 21 – 25, SGK Kết nối tri thức)
   Khối lượng hạt nhân (không kể electron) tính bằng amu, làm tròn 4 chữ số thập phân.
   ================================================================ */
const hn=(A,Z,X)=>`${sup(A)}${sub(String(Z).replace('-',MINUS))}${X}`,Z_=I('Z'),MP=1.0073,MN=1.0087,cMP='khối lượng của proton, neutron lần lượt là 1,0073 amu và 1,0087 amu',cAMU='1 amu = 931,5 MeV/c²';
const HAT={a:hn(4,2,'He'),bt:hn(0,-1,'e'),bd:hn(0,1,'e'),n:hn(1,0,'n'),p:hn(1,1,'H')};
/* tên, kí hiệu, Z, A, khối lượng hạt nhân */
const HN=[['helium','He',2,4,4.0015],['lithium','Li',3,7,7.0144],['beryllium','Be',4,9,9.01],['carbon','C',6,12,11.9967],['nitrogen','N',7,14,13.9992],['oxygen','O',8,16,15.9905],['neon','Ne',10,20,19.9869],['sodium','Na',11,23,22.9838],['nhôm','Al',13,27,26.9744],['sắt','Fe',26,56,55.9207],['cobalt','Co',27,60,59.919],['bạc','Ag',47,107,106.8793],['polonium','Po',84,210,209.9368],['radium','Ra',88,226,225.9771],['uranium','U',92,235,234.9934],['uranium','U',92,238,238.0003]];
const kh=x=>hn(x[3],x[2],x[1]),DM=x=>lam(x[2]*MP+(x[3]-x[2])*MN-x[4],4),ELK=x=>DM(x)*931.5,DMt=`Δ${M_}`,ELKr=x=>ELK(x)/x[3];

/* ---------------- Bài 21. Cấu trúc hạt nhân ---------------- */
const TT21=[
  ['Hạt nhân được cấu tạo từ các proton và neutron.','Hạt nhân được cấu tạo từ các proton và electron.','Proton và neutron gọi chung là nucleon.'],
  ['Hạt nhân mang điện tích dương.','Hạt nhân trung hoà về điện.','Điện tích hạt nhân là +Ze do các proton mang điện dương.'],
  ['Neutron không mang điện.','Neutron mang điện tích âm.','Neutron trung hoà về điện.'],
  ['Hầu hết khối lượng của nguyên tử tập trung ở hạt nhân.','Hầu hết khối lượng của nguyên tử tập trung ở các electron.','Khối lượng electron rất nhỏ so với khối lượng nucleon.'],
  ['Số proton trong hạt nhân bằng số thứ tự của nguyên tố trong bảng tuần hoàn.','Số neutron trong hạt nhân bằng số thứ tự của nguyên tố trong bảng tuần hoàn.','Số hiệu nguyên tử Z là số proton.'],
  ['Kích thước hạt nhân nhỏ hơn kích thước nguyên tử hàng vạn lần.','Kích thước hạt nhân xấp xỉ kích thước nguyên tử.','Bán kính hạt nhân cỡ 10⁻¹⁵ m, bán kính nguyên tử cỡ 10⁻¹⁰ m.']];
LT(21,'ct','NB','cấu tạo hạt nhân',TT21);
LT(21,'dv','NB','đồng vị',[
  ['Các đồng vị của một nguyên tố có cùng số proton.','Các đồng vị của một nguyên tố có cùng số neutron.','Đồng vị: cùng Z, khác N.'],
  ['Các đồng vị của một nguyên tố có số nucleon khác nhau.','Các đồng vị của một nguyên tố có số nucleon bằng nhau.','Cùng Z nhưng khác N nên A khác nhau.'],
  ['Các đồng vị của một nguyên tố ở cùng một ô trong bảng tuần hoàn.','Các đồng vị của một nguyên tố ở các ô khác nhau trong bảng tuần hoàn.','Vị trí trong bảng tuần hoàn do Z quyết định.'],
  ['Các nguyên tử đồng vị có cùng số electron ở lớp vỏ khi trung hoà.','Các nguyên tử đồng vị có số electron khác nhau khi trung hoà.','Nguyên tử trung hoà có số electron bằng số proton.'],
  ['Hydrogen có các đồng vị '+hn(1,1,'H')+', '+hn(2,1,'H')+', '+hn(3,1,'H')+'.','Các hạt '+hn(3,1,'H')+' và '+hn(3,2,'He')+' là hai đồng vị của cùng một nguyên tố.','Đồng vị phải có cùng số Z.']]);
const TN21=[
  ['Hầu hết các hạt α xuyên qua lá vàng mà không bị lệch hướng.','Hầu hết các hạt α bị bật ngược trở lại.','Phần lớn không gian trong nguyên tử là rỗng.'],
  ['Một số rất ít hạt α bị bật ngược trở lại.','Không có hạt α nào bị lệch hướng.','Số ít hạt α bay đến rất gần hạt nhân nên bị đẩy mạnh.'],
  ['Các hạt α bị lệch hướng là do lực đẩy tĩnh điện của hạt nhân.','Các hạt α bị lệch hướng là do va chạm với các electron.','Electron có khối lượng quá nhỏ, không làm lệch đáng kể hạt α.'],
  ['Kết quả thí nghiệm chứng tỏ nguyên tử có hạt nhân nhỏ mang điện dương.','Kết quả thí nghiệm chứng tỏ điện tích dương phân bố đều trong toàn bộ nguyên tử.','Điện tích dương tập trung ở hạt nhân có kích thước rất nhỏ.'],
  ['Hạt α mang điện tích dương.','Hạt α không mang điện.','Hạt α là hạt nhân '+HAT.a+', điện tích +2e.']];
LT(21,'tn','TH','thí nghiệm tán xạ hạt α trên lá vàng mỏng của Rutherford',TN21);
HD(21,{
  tnr:['TH','Trong thí nghiệm của Rutherford, phần lớn hạt α đi thẳng qua lá vàng mỏng. Điều này chứng tỏ','phần lớn không gian bên trong nguyên tử là rỗng.',['hạt nhân nguyên tử không mang điện.','nguyên tử vàng không có electron.','hạt α không tương tác với vật chất.'],'Hạt α chỉ bị lệch nhiều khi đến gần hạt nhân có kích thước rất nhỏ.'],
  kh:['NB',`Trong kí hiệu hạt nhân ${sup(A_)}${sub(Z_)}X, ${A_} là`,'số nucleon.',['số proton.','số neutron.','số electron.'],'A là số khối, bằng tổng số proton và neutron.'],
  am:['NB','Đơn vị khối lượng nguyên tử (amu) có giá trị bằng','1/12 khối lượng của nguyên tử carbon '+hn(12,6,'C')+'.',['khối lượng của nguyên tử carbon '+hn(12,6,'C')+'.','1/16 khối lượng của nguyên tử oxygen '+hn(16,8,'O')+'.','khối lượng của một electron.'],'Theo định nghĩa, 1 amu ≈ 1,66054·10⁻²⁷ kg.'],
  bk:['TH',`Bán kính hạt nhân có số khối ${A_} được tính gần đúng theo công thức`,`${R_} = 1,2·${mu(-15)}${A_+sup('1/3')} (m).`,[`${R_} = 1,2·${mu(-10)}${A_+sup('1/3')} (m).`,`${R_} = 1,2·${mu(-15)}${A_+sup(3)} (m).`,`${R_} = 1,2·${mu(-15)}${A_} (m).`],'Bán kính hạt nhân cỡ 10⁻¹⁵ m và tỉ lệ với căn bậc ba của số khối.']
});
const RUT=()=>{let s='<circle cx="150" cy="62" r="46" fill="none" stroke="#999" stroke-width="0.9" stroke-dasharray="4 3"/><circle cx="150" cy="62" r="6" fill="#000"/>';
  const P=[['M20,14 L280,14',280,14,0],['M20,42 L118,42 Q152,42 190,28 L262,2.8',262,2.8,-.34],['M20,62 L132,62',0],['M20,86 L118,86 Q150,86 188,98 L258,119.5',258,119.5,.3],['M20,114 L280,114',280,114,0]];
  for(const p of P){s+=`<path d="${p[0]}" fill="none" stroke="#000" stroke-width="1.1"/>`;if(p[1])s+=muiT(p[1],p[2],p[3],4)}
  s+=`<path d="M132,62 Q138,66 130,68 L50,76" fill="none" stroke="#000" stroke-width="1.1"/>${muiT(50,76,3.04,4)}<text x="8" y="66" font-size="12">α</text>`;
  return svgH(290,126,'Đường đi của hạt α qua nguyên tử vàng',s)};
BT(21,{
  n:['NB',r=>{const x=r.pick(HN.filter(x=>x[2]*2!==x[3]));return{d:`Cho hạt nhân ${x[0]} ${kh(x)}.`,h:'số neutron trong hạt nhân này',a:x[3]-x[2],u:'',w:[x[2],x[3],x[3]+x[2]],s:`N = A − Z = ${x[3]} − ${x[2]} = ${x[3]-x[2]}.`}}],
  R:['TH',r=>{const [A,k]=r.pick([[8,2],[27,3],[64,4],[125,5],[216,6]]);return{d:`Bán kính hạt nhân tính theo công thức ${R_} = 1,2·${mu(-15)}${A_+sup('1/3')} (m). Một hạt nhân có số khối ${A_} = ${A}. Bán kính của hạt nhân là ${I('x')}·${mu(-15)} m.`,h:'giá trị của '+I('x'),a:1.2*k,u:'',w:[.6*k,1.2*k*k/2,1.2*(k+1),1.2*A/k],s:`R = 1,2·10⁻¹⁵·∛${A} = 1,2·10⁻¹⁵·${k} = ${so(1.2*k)}·10⁻¹⁵ m.`}}],
  tiR:['VD',r=>{const [a,b,k]=r.pick([[8,64,2],[27,216,2],[8,216,3],[8,125,2.5],[27,64,4/3],[64,216,1.5],[8,27,1.5],[64,125,1.25]].filter(x=>tk(x[2])));return{d:`Bán kính hạt nhân tính theo công thức ${R_} = 1,2·${mu(-15)}${A_+sup('1/3')} (m). Hạt nhân X có số khối ${a}, hạt nhân Y có số khối ${b}.`,h:'tỉ số giữa bán kính hạt nhân Y và bán kính hạt nhân X',a:k,u:'',w:[b/a,k*k*1.1,k+1],s:`R_Y/R_X = ∛(${b}/${a}) = ${so(k)}.`.replace('R_Y/R_X',`${R_}${sub('Y')}/${R_}${sub('X')}`)}}],
  Nn:['VD',r=>{const x=r.pick(HN),m=r.pick([.5,1,2,5,10]),k=m/x[3]*6.02*(x[3]-x[2]);return{d:`Lấy ${cNA}, khối lượng mol của ${kh(x)} là ${x[3]} g/mol. Số neutron có trong ${so(m)} g ${x[0]} ${kh(x)} là ${I('x')}·${mu(23)}.`,h:'giá trị của '+I('x'),a:k,u:'',tr:2,w:[m/x[3]*6.02*x[2]===k?k*3:m/x[3]*6.02*x[2],m/x[3]*6.02,m*6.02,k*1.4],s:`Mỗi hạt nhân có ${x[3]-x[2]} neutron. Số neutron: ${so(m)}/${x[3]}·6,02·10²³·${x[3]-x[2]} ≈ ${so(lam(k,2))}·10²³.`}}],
  tb:['VD',r=>{const [t,m1,p,m2]=r.pick([['Chlorine',34.97,75.8,36.97],['Đồng',62.93,69.2,64.93],['Boron',10.01,19.9,11.01],['Gallium',68.93,60.1,70.92],['Bạc',106.91,51.8,108.9],['Bromine',78.92,50.7,80.92]]),k=(m1*p+m2*(100-p))/100;return{d:`${t} trong tự nhiên gồm hai đồng vị bền: đồng vị thứ nhất có khối lượng nguyên tử ${so(m1)} amu, chiếm ${so(p)}% số nguyên tử; đồng vị thứ hai có khối lượng nguyên tử ${so(m2)} amu.`,h:'khối lượng nguyên tử trung bình của nguyên tố này',a:k,u:'amu',tr:1,w:[lam(k+1.5,1),lam(k-1.2,1),lam((m1+m2)/2+2.6,1),lam(k+3,1)],s:`(${so(m1)}·${so(p)} + ${so(m2)}·${so(lam(100-p,1))})/100 ≈ ${so(lam(k,1))} amu.`}}]
});
NX(21,{
  khx:['NB',r=>{const x=r.pick(HN.filter(x=>x[2]*2!==x[3])),n=x[3]-x[2];return{q:`Hạt nhân ${x[0]} (${x[1]}) có ${x[2]} proton và ${n} neutron. Kí hiệu của hạt nhân này là`,a:kh(x)+'.',w:[hn(n,x[2],x[1])+'.',hn(x[2],x[3],x[1])+'.',hn(x[3],n,x[1])+'.'],s:`Z = ${x[2]}, A = ${x[2]} + ${n} = ${x[3]}.`}}],
  so:['TH',r=>{const [a,b]=r.shuffle(HN.filter(x=>x[2]*2!==x[3]&&x[3]<240)).slice(0,2),[x,y]=a[3]>b[3]?[a,b]:[b,a],dp=x[2]-y[2],dn=(x[3]-x[2])-(y[3]-y[2]);if(dp<=0||dn<=0||dp===dn)return{q:`So với hạt nhân ${hn(40,20,'Ca')}, hạt nhân ${hn(56,27,'Co')} có nhiều hơn`,a:'7 proton và 9 neutron.',w:['9 proton và 7 neutron.','7 proton và 16 neutron.','16 proton và 7 neutron.'],s:'Số proton: 27 − 20 = 7; số neutron: 29 − 20 = 9.'};
    return{q:`So với hạt nhân ${kh(y)}, hạt nhân ${kh(x)} có nhiều hơn`,a:`${dp} proton và ${dn} neutron.`,w:[`${dn} proton và ${dp} neutron.`,`${dp} proton và ${dp+dn} neutron.`,`${dp+dn} proton và ${dn} neutron.`],s:`Số proton: ${x[2]} − ${y[2]} = ${dp}; số neutron: ${x[3]-x[2]} − ${y[3]-y[2]} = ${dn}.`}}]
});
DB(21,{
  d1:['TH',r=>{const x=r.pick(HN.filter(x=>x[2]*2!==x[3]&&x[2]>5)),n=x[3]-x[2];return{d:`Cho hạt nhân ${x[0]} ${kh(x)}.`,i:[
    [`Hạt nhân này có ${x[2]} proton.`,`Hạt nhân này có ${n} proton.`,`Z = ${x[2]}.`],
    [`Hạt nhân này có ${n} neutron.`,`Hạt nhân này có ${x[3]} neutron.`,`N = A − Z = ${n}.`],
    [`Điện tích của hạt nhân này là +${x[2]}e.`,`Điện tích của hạt nhân này là +${x[3]}e.`,`Điện tích hạt nhân bằng +Ze = +${x[2]}e.`],
    [`Hạt nhân ${hn(x[3]+1,x[2],x[1])} là đồng vị của hạt nhân này.`,`Hạt nhân có ${x[2]+1} proton và ${n-1} neutron là đồng vị của hạt nhân này.`,'Đồng vị có cùng số proton, khác số neutron.']]}}],
  tnd:['TH',r=>({d:`Hình dưới mô tả đường đi của các hạt α khi đến gần một hạt nhân vàng trong thí nghiệm tán xạ hạt α của Rutherford.${RUT()}`,i:[
    ['Các hạt α bay ở xa hạt nhân hầu như không bị lệch hướng.','Các hạt α bay ở xa hạt nhân bị lệch hướng nhiều nhất.','Lực đẩy tĩnh điện giảm nhanh khi khoảng cách tăng.'],
    ['Hạt α bay thẳng vào hạt nhân bị bật ngược trở lại.','Hạt α bay thẳng vào hạt nhân bị hạt nhân hút và giữ lại.','Hạt α và hạt nhân cùng mang điện dương nên đẩy nhau.'],
    ['Hạt nhân vàng mang điện tích dương.','Hạt nhân vàng mang điện tích âm.','Hạt nhân đẩy hạt α mang điện dương.'],
    ['Thí nghiệm cho thấy hạt nhân có kích thước rất nhỏ so với nguyên tử.','Thí nghiệm cho thấy hạt nhân chiếm gần hết thể tích nguyên tử.','Vì chỉ có rất ít hạt α bị bật ngược trở lại.']]})]
});
TA(21,{
  t1:['TH',r=>{const x=r.pick(HN.filter(x=>x[2]*2!==x[3])),n=x[3]-x[2],y=r.pick([[8,2],[27,3],[64,4],[125,5],[216,6]]);return{d:'Trả lời các câu hỏi sau về cấu tạo hạt nhân.',p:[
    [`Nêu số proton, số neutron và điện tích của hạt nhân ${kh(x)}. Lấy e = 1,6·10⁻¹⁹ C.`,[[`Có ${x[2]} proton và ${x[3]} − ${x[2]} = ${n} neutron`,.25],[`Điện tích: +${x[2]}e = ${so(lam(x[2]*1.6,2))}·10⁻¹⁹ C`,.25]]],
    [`Tính bán kính của hạt nhân có số khối ${y[0]} theo công thức R = 1,2·10⁻¹⁵${A_+sup('1/3')} (m). So với bán kính nguyên tử cỡ 10⁻¹⁰ m thì bán kính hạt nhân này nhỏ hơn khoảng bao nhiêu lần?`,[[`R = 1,2·10⁻¹⁵·∛${y[0]} = ${so(1.2*y[1])}·10⁻¹⁵ m`,.25],[`10⁻¹⁰/(${so(1.2*y[1])}·10⁻¹⁵) ≈ ${so(Math.round(1e5/1.2/y[1]/1000)*1000)} lần`,.25]]]]}}],
  t2:['TH',r=>({d:'Trong thí nghiệm tán xạ hạt α trên lá vàng mỏng của Rutherford, hầu hết các hạt α đi thẳng, một số bị lệch hướng, rất ít hạt bị bật ngược trở lại.',p:[
    ['Vì sao hầu hết các hạt α đi thẳng qua lá vàng?',[['Phần lớn không gian trong nguyên tử là rỗng',.25],['Electron có khối lượng rất nhỏ nên không làm lệch đáng kể hạt α',.25]]],
    ['Vì sao có rất ít hạt α bị bật ngược trở lại? Từ đó rút ra kết luận gì về hạt nhân?',[['Chỉ những hạt α bay thẳng đến gần hạt nhân mới chịu lực đẩy tĩnh điện đủ lớn để bật lại',.25],['Hạt nhân mang điện dương, có kích thước rất nhỏ và tập trung hầu hết khối lượng nguyên tử',.25]]]]})]
});

/* ---------------- Bài 22. Phản ứng hạt nhân và năng lượng liên kết ---------------- */
LT(22,'pu','NB','phản ứng hạt nhân',[
  ['Trong phản ứng hạt nhân, số nucleon được bảo toàn.','Trong phản ứng hạt nhân, số neutron luôn được bảo toàn.','Bảo toàn số nucleon (A) và điện tích (Z); số neutron có thể thay đổi, ví dụ trong phóng xạ β.'],
  ['Trong phản ứng hạt nhân, điện tích được bảo toàn.','Trong phản ứng hạt nhân, điện tích không được bảo toàn.','Tổng đại số điện tích trước và sau phản ứng bằng nhau.'],
  ['Trong phản ứng hạt nhân, năng lượng toàn phần được bảo toàn.','Trong phản ứng hạt nhân, khối lượng nghỉ luôn được bảo toàn.','Tổng khối lượng các hạt trước và sau phản ứng nói chung khác nhau.'],
  ['Phóng xạ là phản ứng hạt nhân tự phát.','Phóng xạ là phản ứng hạt nhân chỉ xảy ra khi bị kích thích.','Phóng xạ xảy ra tự phát, không chịu ảnh hưởng của điều kiện bên ngoài.'],
  ['Trong phản ứng hạt nhân có sự biến đổi hạt nhân của nguyên tố.','Trong phản ứng hạt nhân chỉ có lớp vỏ electron của nguyên tử thay đổi.','Lớp vỏ electron thay đổi là phản ứng hoá học.']]);
const TT22=[
  ['Lực hạt nhân là lực hút giữa các nucleon, có bán kính tác dụng rất ngắn.','Lực hạt nhân là lực tĩnh điện giữa các proton.','Lực hạt nhân khác bản chất với lực tĩnh điện, chỉ có tác dụng trong phạm vi cỡ 10⁻¹⁵ m.'],
  ['Khối lượng của hạt nhân nhỏ hơn tổng khối lượng của các nucleon riêng rẽ tạo thành hạt nhân đó.','Khối lượng của hạt nhân lớn hơn tổng khối lượng của các nucleon riêng rẽ tạo thành hạt nhân đó.','Phần chênh lệch gọi là độ hụt khối.'],
  ['Năng lượng liên kết của hạt nhân tỉ lệ thuận với độ hụt khối.','Năng lượng liên kết của hạt nhân tỉ lệ nghịch với độ hụt khối.','E = Δmc².'],
  ['Hạt nhân có năng lượng liên kết riêng càng lớn thì càng bền vững.','Hạt nhân có năng lượng liên kết riêng càng nhỏ thì càng bền vững.','Năng lượng liên kết riêng đặc trưng cho mức độ bền vững của hạt nhân.'],
  ['Các hạt nhân có số khối trung bình (khoảng từ 50 đến 95) có năng lượng liên kết riêng lớn nhất.','Các hạt nhân càng nặng có năng lượng liên kết riêng càng lớn.','Các hạt nhân trung bình bền vững nhất, khoảng 8,8 MeV/nucleon.'],
  ['Muốn tách hạt nhân thành các nucleon riêng rẽ phải cung cấp năng lượng ít nhất bằng năng lượng liên kết.','Khi tách hạt nhân thành các nucleon riêng rẽ thì năng lượng liên kết được giải phóng.','Phải tốn năng lượng để thắng lực hạt nhân.']];
LT(22,'lk','TH','năng lượng liên kết hạt nhân',TT22);
LT(22,'ph','TH','phản ứng phân hạch và phản ứng nhiệt hạch',[
  ['Phân hạch là phản ứng trong đó hạt nhân nặng vỡ thành các hạt nhân nhẹ hơn.','Phân hạch là phản ứng trong đó hai hạt nhân nhẹ kết hợp thành hạt nhân nặng hơn.','Hai hạt nhân nhẹ kết hợp là phản ứng nhiệt hạch (tổng hợp hạt nhân).'],
  ['Phản ứng nhiệt hạch chỉ xảy ra ở nhiệt độ rất cao.','Phản ứng nhiệt hạch dễ xảy ra ở nhiệt độ phòng.','Các hạt nhân cần động năng lớn để thắng lực đẩy tĩnh điện.'],
  ['Phản ứng phân hạch và phản ứng nhiệt hạch đều toả năng lượng.','Phản ứng phân hạch toả năng lượng, phản ứng nhiệt hạch thu năng lượng.','Cả hai đều tạo ra các hạt nhân bền vững hơn nên toả năng lượng.'],
  ['Năng lượng của Mặt Trời và các ngôi sao có nguồn gốc từ phản ứng nhiệt hạch.','Năng lượng của Mặt Trời và các ngôi sao có nguồn gốc từ phản ứng phân hạch.','Trong Mặt Trời, hydrogen tổng hợp thành helium.'],
  ['Phân hạch '+hn(235,92,'U')+' sinh ra các neutron, nhờ đó có thể xảy ra phản ứng dây chuyền.','Phân hạch '+hn(235,92,'U')+' không sinh ra neutron nên không thể xảy ra phản ứng dây chuyền.','Mỗi phân hạch sinh ra trung bình 2 đến 3 neutron.']]);
HD(22,{
  lkr:['NB','Đại lượng đặc trưng cho mức độ bền vững của hạt nhân là','năng lượng liên kết riêng.',['năng lượng liên kết.','số khối.','điện tích hạt nhân.'],'Năng lượng liên kết riêng càng lớn thì hạt nhân càng bền vững.'],
  dhk:['NB',`Hạt nhân ${sup(A_)}${sub(Z_)}X có khối lượng ${M_+sub('X')}. Gọi khối lượng của proton và neutron là ${M_+sub('p')}, ${M_+sub('n')}. Độ hụt khối của hạt nhân là`,`${DMt} = ${Z_+M_+sub('p')} + (${A_} ${MINUS} ${Z_})${M_+sub('n')} ${MINUS} ${M_+sub('X')}.`,[`${DMt} = ${M_+sub('X')} ${MINUS} ${Z_+M_+sub('p')} ${MINUS} (${A_} ${MINUS} ${Z_})${M_+sub('n')}.`,`${DMt} = ${Z_+M_+sub('p')} + ${A_+M_+sub('n')} ${MINUS} ${M_+sub('X')}.`,`${DMt} = (${A_} ${MINUS} ${Z_})${M_+sub('p')} + ${Z_+M_+sub('n')} ${MINUS} ${M_+sub('X')}.`],'Tổng khối lượng các nucleon riêng rẽ trừ khối lượng hạt nhân.'],
  ein:['NB',`Hệ thức Einstein giữa năng lượng ${E_} và khối lượng ${M_} là`,`${E_} = ${M_+c_+sup(2)}.`,[`${E_} = ${M_+c_}.`,`${E_} = ${M_+sup(2)+c_}.`,`${E_} = ${fr(M_,c_+sup(2))}.`],'E = mc², với c là tốc độ ánh sáng trong chân không.'],
  bv:['TH','Phản ứng hạt nhân toả năng lượng khi','tổng khối lượng các hạt trước phản ứng lớn hơn tổng khối lượng các hạt sau phản ứng.',['tổng khối lượng các hạt trước phản ứng nhỏ hơn tổng khối lượng các hạt sau phản ứng.','số nucleon trước phản ứng lớn hơn số nucleon sau phản ứng.','tổng điện tích trước phản ứng lớn hơn tổng điện tích sau phản ứng.'],'Phần khối lượng giảm chuyển thành năng lượng toả ra.']
});
/* phương trình: vế trái, vế phải; X là hạt cần tìm: tên, A, Z */
const PUH=[[`${hn(27,13,'Al')} + ${HAT.a} → ${hn(30,15,'P')} + X`,'n'],[`${hn(14,7,'N')} + ${HAT.a} → ${hn(17,8,'O')} + X`,'p'],[`${hn(9,4,'Be')} + ${HAT.a} → ${hn(12,6,'C')} + X`,'n'],[`${hn(23,11,'Na')} + ${HAT.p} → ${hn(20,10,'Ne')} + X`,'a'],[`${hn(19,9,'F')} + ${HAT.p} → ${hn(16,8,'O')} + X`,'a'],[`${hn(7,3,'Li')} + ${HAT.p} → ${HAT.a} + X`,'a'],[`${hn(2,1,'H')} + ${hn(3,1,'H')} → ${HAT.a} + X`,'n'],[`${hn(2,1,'H')} + ${hn(2,1,'H')} → ${hn(3,2,'He')} + X`,'n'],[`${hn(2,1,'H')} + ${hn(2,1,'H')} → ${hn(3,1,'H')} + X`,'p'],[`${hn(6,3,'Li')} + ${HAT.n} → ${hn(3,1,'H')} + X`,'a'],[`${hn(10,5,'B')} + ${HAT.n} → ${hn(7,3,'Li')} + X`,'a']];
const TENH={a:['hạt α',4,2],n:['neutron',1,0],p:['proton',1,1],bt:['electron',0,-1]};
/* phân hạch U235: hai mảnh và số neutron */
const PHC=[[[95,39,'Y'],[138,53,'I'],3],[[94,38,'Sr'],[140,54,'Xe'],2],[[141,56,'Ba'],[92,36,'Kr'],3],[[95,38,'Sr'],[139,54,'Xe'],2],[[144,56,'Ba'],[89,36,'Kr'],3],[[137,55,'Cs'],[95,37,'Rb'],4],[[94,39,'Y'],[139,53,'I'],3]];
/* phản ứng có năng lượng: tên, tổng khối lượng trước, sau */
const PUE=[[`${hn(2,1,'H')} + ${hn(3,1,'H')} → ${HAT.a} + ${HAT.n}`,[[hn(2,1,'H'),2.0136],[hn(3,1,'H'),3.0155],[HAT.a,4.0015],[HAT.n,1.0087]]],[`${hn(7,3,'Li')} + ${HAT.p} → ${HAT.a} + ${HAT.a}`,[[hn(7,3,'Li'),7.0144],[HAT.p,1.0073],[HAT.a,4.0015],[HAT.a,4.0015]]],[`${hn(9,4,'Be')} + ${HAT.p} → ${HAT.a} + ${hn(6,3,'Li')}`,[[hn(9,4,'Be'),9.01],[HAT.p,1.0073],[HAT.a,4.0015],[hn(6,3,'Li'),6.0135]]],[`${hn(2,1,'H')} + ${hn(2,1,'H')} → ${hn(3,2,'He')} + ${HAT.n}`,[[hn(2,1,'H'),2.0136],[hn(2,1,'H'),2.0136],[hn(3,2,'He'),3.0149],[HAT.n,1.0087]]],[`${hn(6,3,'Li')} + ${hn(2,1,'H')} → ${HAT.a} + ${HAT.a}`,[[hn(6,3,'Li'),6.0135],[hn(2,1,'H'),2.0136],[HAT.a,4.0015],[HAT.a,4.0015]]],[`${hn(10,5,'B')} + ${HAT.n} → ${hn(7,3,'Li')} + ${HAT.a}`,[[hn(10,5,'B'),10.0102],[HAT.n,1.0087],[hn(7,3,'Li'),7.0144],[HAT.a,4.0015]]]].map(([t,M])=>[t,M,lam(M[0][1]+M[1][1]-M[2][1]-M[3][1],4)]);
const klM=M=>[...new Map(M).entries()].map(([k,v])=>`${k}: ${so(v)}`).join('; ');
const dtLKR=()=>dtQT({xm:240,ym:9,w:330,h:190,nx:'A',ny:'Năng lượng liên kết riêng (MeV/nucleon)',L:[{p:[[2,1.1],[3,2.8],[4,7.1],[7,5.6],[12,7.7],[16,8],[27,8.3],[40,8.55],[56,8.79],[80,8.7],[107,8.55],[140,8.35],[180,8.05],[210,7.8],[238,7.57]]}],diem:[[4,7.1,'He',13,11],[56,8.79,'Fe',-4,-7],[235,7.59,'U',-4,14]],tx:[[50,'50'],[100,'100'],[150,'150'],[200,'200']],ty:[[2,'2'],[4,'4'],[6,'6'],[8,'8']]});
BT(22,{
  dm:['TH',r=>{const x=r.pick(HN),d=DM(x)*1000;return{d:`Cho ${cMP}; khối lượng hạt nhân ${kh(x)} là ${so(x[4])} amu. Độ hụt khối của hạt nhân ${kh(x)} là ${I('x')}·${mu(-3)} amu.`,h:'giá trị của '+I('x'),a:lam(d,1),u:'',tr:x[3]>30?0:null,w:[d/2,d*1.3,d*.8],s:`Δm = ${x[2]}·1,0073 + ${x[3]-x[2]}·1,0087 − ${so(x[4])} = ${so(DM(x))} amu${x[3]>30?` ≈ ${so(Math.round(d))}·10⁻³ amu`:''}.`,k:()=>DM(x)>0}}],
  elk:['TH',r=>{const x=r.pick(HN),e=ELK(x);return{d:`Độ hụt khối của hạt nhân ${kh(x)} là ${so(DM(x))} amu. Lấy ${cAMU}.`,h:'năng lượng liên kết của hạt nhân này',a:e,u:'MeV',tr:e>=100?0:1,w:[e/x[3],e*1.5,e/2,e*.8],s:`E = Δm·c² = ${so(DM(x))}·931,5 ≈ ${so(lam(e,e>=100?0:1))} MeV.`}}],
  elkr:['TH',r=>{const x=r.pick(HN),e=Math.round(ELK(x)*10)/10;return{d:`Năng lượng liên kết của hạt nhân ${kh(x)} là ${so(e)} MeV.`,h:'năng lượng liên kết riêng của hạt nhân này',a:e/x[3],u:'MeV/nucleon',tr:2,w:[e/x[2],e/(x[3]+x[2]),e/x[3]*1.3,e/x[3]*.75],s:`${so(e)}/${x[3]} ≈ ${so(lam(e/x[3],2))} MeV/nucleon.`}}],
  elkr2:['VD',r=>{const x=r.pick(HN),e=ELKr(x);return{d:`Cho ${cMP}; khối lượng hạt nhân ${kh(x)} là ${so(x[4])} amu; ${cAMU}.`,h:`năng lượng liên kết riêng của hạt nhân ${kh(x)}`,a:e,u:'MeV/nucleon',tr:2,w:[e*x[3]/x[2],e*1.3,e*.75,e*x[3]/(x[3]+x[2])],s:`Δm = ${so(DM(x))} amu; E = ${so(DM(x))}·931,5 ≈ ${so(lam(ELK(x),1))} MeV; năng lượng liên kết riêng ≈ ${so(lam(ELK(x),1))}/${x[3]} ≈ ${so(lam(e,2))} MeV/nucleon.`,k:()=>e>5&&e<9}}],
  Q:['VD',r=>{const [t,M,d]=r.pick(PUE),e=d*931.5;return{d:`Cho phản ứng hạt nhân ${t}. Khối lượng các hạt tính bằng amu: ${klM(M)}. Lấy ${cAMU}.`,h:'năng lượng toả ra của phản ứng',a:e,u:'MeV',tr:1,w:[e*2,e/2,e*1.3,e*.8],s:`Độ giảm khối lượng: ${so(d)} amu. Năng lượng toả ra: ${so(d)}·931,5 ≈ ${so(lam(e,1))} MeV.`,k:()=>d>0}}],
  neu:['VD',r=>{const [a,b,n]=r.pick(PHC);return{d:`Khi hấp thụ một neutron, hạt nhân ${hn(235,92,'U')} phân hạch theo phản ứng ${HAT.n} + ${hn(235,92,'U')} → ${hn(...a)} + ${hn(...b)} + ${I('k')}${HAT.n}.`,h:'giá trị của '+I('k'),a:n,u:'',w:[n+1,n-1,n+2],s:`Bảo toàn số nucleon: 1 + 235 = ${a[0]} + ${b[0]} + k nên k = ${n}.`,k:()=>a[1]+b[1]===92&&a[0]+b[0]+n===236}}],
  mU:['VDC',r=>{const m=r.pick([1,2,5,10]),e=m/235*6.02*200*1.6; return{d:`Mỗi hạt nhân ${hn(235,92,'U')} phân hạch toả ra năng lượng trung bình 200 MeV. Lấy ${cNA}, 1 MeV = 1,6·${mu(-13)} J, khối lượng mol của ${hn(235,92,'U')} là 235 g/mol. Khi phân hạch hết ${m} g ${hn(235,92,'U')}, năng lượng toả ra là ${I('x')}·${mu(10)} J.`,h:'giá trị của '+I('x'),a:e/1*1,u:'',tr:1,w:[e/2,e*1.6,e*2.35],s:`Số hạt nhân N = ${m}/235·6,02·10²³ ≈ ${so(lam(m/235*602,1))}·10²¹. Năng lượng: N·200·1,6·10⁻¹³ ≈ ${so(lam(e,1))}·10¹⁰ J.`}}]
});
NX(22,{
  X:['TH',r=>{const [t,k]=r.pick(PUH),[n,A,Z]=TENH[k];return{q:`Cho phản ứng hạt nhân ${t}. Hạt X là`,a:`${n} (${HAT[k]}).`,w:Object.keys(TENH).filter(x=>x!==k).map(x=>`${TENH[x][0]} (${HAT[x]}).`),s:`Bảo toàn số nucleon và điện tích: A = ${A}, Z = ${Z}. X là ${n}.`}}],
  ben:['TH',r=>{const L=r.shuffle(HN.filter(x=>[4,7,12,16,56,235,210].includes(x[3]))).slice(0,4).sort((a,b)=>ELKr(b)-ELKr(a));return{q:`Năng lượng liên kết riêng của các hạt nhân ${L.slice().sort((a,b)=>a[3]-b[3]).map(kh).join(', ')} lần lượt là ${L.slice().sort((a,b)=>a[3]-b[3]).map(x=>so(lam(ELKr(x),2))).join('; ')} (MeV/nucleon). Hạt nhân bền vững nhất trong các hạt nhân này là`,a:kh(L[0])+'.',w:L.slice(1).map(x=>kh(x)+'.'),s:`Hạt nhân có năng lượng liên kết riêng lớn nhất là ${kh(L[0])} nên bền vững nhất.`}}],
  dt:['TH',r=>{const v=r.pick([['Trong các hạt nhân có ghi tên trên đồ thị, hạt nhân bền vững nhất là','Fe.',['He.','U.','He và U.'],'Điểm ứng với Fe có năng lượng liên kết riêng lớn nhất.'],['Theo đồ thị, khi số khối tăng từ 60 đến 240, năng lượng liên kết riêng','giảm dần.',['tăng dần.','không đổi.','giảm rồi tăng.'],'Đồ thị đi xuống trong khoảng này nên các hạt nhân nặng kém bền vững hơn.'],['Dựa vào đồ thị, phản ứng nào sau đây toả năng lượng?','Hạt nhân có số khối khoảng 235 vỡ thành hai hạt nhân trung bình.',['Hạt nhân có số khối khoảng 60 vỡ thành hai hạt nhân nhẹ.','Hạt nhân Fe vỡ thành các hạt nhân He.','Hai hạt nhân có số khối khoảng 120 kết hợp thành một hạt nhân nặng.'],'Các mảnh có năng lượng liên kết riêng lớn hơn hạt nhân ban đầu nên phản ứng toả năng lượng.']]);return{q:`Hình dưới là đồ thị năng lượng liên kết riêng của hạt nhân theo số khối ${A_}.${dtLKR()}${v[0]}`,a:v[1],w:v[2],s:v[3]}}]
});
DB(22,{
  d1:['VD',r=>{const x=r.pick(HN.filter(x=>x[2]>5)),y=HN[0],e=lam(ELK(x),1),er=lam(ELKr(x),2);return{d:`Cho ${cMP}; khối lượng hạt nhân ${kh(x)} là ${so(x[4])} amu; ${cAMU}; năng lượng liên kết riêng của ${kh(y)} là 7,08 MeV/nucleon.`,i:[
    [`Tổng khối lượng của các nucleon riêng rẽ lớn hơn khối lượng hạt nhân ${kh(x)}.`,`Tổng khối lượng của các nucleon riêng rẽ bằng khối lượng hạt nhân ${kh(x)}.`,'Độ hụt khối của hạt nhân luôn dương.'],
    [`Độ hụt khối của hạt nhân ${kh(x)} là ${so(DM(x))} amu.`,`Độ hụt khối của hạt nhân ${kh(x)} là ${so(lam(DM(x)*2,4))} amu.`,`Δm = ${x[2]}·1,0073 + ${x[3]-x[2]}·1,0087 − ${so(x[4])} = ${so(DM(x))} amu.`],
    [`Năng lượng liên kết của hạt nhân ${kh(x)} khoảng ${so(e)} MeV.`,`Năng lượng liên kết của hạt nhân ${kh(x)} khoảng ${so(lam(e*1.5,1))} MeV.`,`${so(DM(x))}·931,5 ≈ ${so(e)} MeV.`],
    [`Hạt nhân ${kh(x)} bền vững hơn hạt nhân ${kh(y)}.`,`Hạt nhân ${kh(x)} kém bền vững hơn hạt nhân ${kh(y)}.`,`Năng lượng liên kết riêng của ${kh(x)} khoảng ${so(er)} MeV/nucleon, lớn hơn 7,08 MeV/nucleon.`]],k:()=>er>7.15}}],
  d2:['TH',r=>{const [a,b,n]=r.pick(PHC);return{d:`Cho phản ứng phân hạch ${HAT.n} + ${hn(235,92,'U')} → ${hn(...a)} + ${hn(...b)} + ${n}${HAT.n}. Mỗi phân hạch toả năng lượng khoảng 200 MeV.`,i:[
    ['Tổng số nucleon trước và sau phản ứng bằng nhau.','Tổng số nucleon sau phản ứng nhỏ hơn trước phản ứng.','Số nucleon được bảo toàn (đều bằng 236).'],
    ['Tổng khối lượng các hạt sau phản ứng nhỏ hơn tổng khối lượng các hạt trước phản ứng.','Tổng khối lượng các hạt sau phản ứng bằng tổng khối lượng các hạt trước phản ứng.','Phản ứng toả năng lượng nên khối lượng giảm.'],
    ['Các neutron sinh ra có thể gây ra các phân hạch tiếp theo, tạo thành phản ứng dây chuyền.','Các neutron sinh ra không thể gây ra các phân hạch khác.','Đây là cơ sở của phản ứng dây chuyền.'],
    ['Các hạt nhân sản phẩm có năng lượng liên kết riêng lớn hơn '+hn(235,92,'U')+'.','Các hạt nhân sản phẩm có năng lượng liên kết riêng nhỏ hơn '+hn(235,92,'U')+'.','Các hạt nhân trung bình bền vững hơn hạt nhân nặng.']]}}]
});
TA(22,{
  t1:['VD',r=>{const x=r.pick(HN),e=ELK(x);return{d:`Cho ${cMP}; khối lượng hạt nhân ${kh(x)} là ${so(x[4])} amu; ${cAMU}.`,p:[
    [`Tính độ hụt khối của hạt nhân ${kh(x)}.`,[[`Δm = Zm${sub('p')} + (A − Z)m${sub('n')} − m${sub('X')} = ${x[2]}·1,0073 + ${x[3]-x[2]}·1,0087 − ${so(x[4])}`,.25],[`Δm = ${so(DM(x))} amu`,.25]]],
    ['Tính năng lượng liên kết và năng lượng liên kết riêng của hạt nhân này.',[[`Năng lượng liên kết: ${so(DM(x))}·931,5 ≈ ${so(lam(e,1))} MeV`,.25],[`Năng lượng liên kết riêng: ${so(lam(e,1))}/${x[3]} ≈ ${so(lam(e/x[3],2))} MeV/nucleon`,.25]]]]}}],
  t2:['VD',r=>{const [t,M,d]=r.pick(PUE),e=lam(d*931.5,1);return{d:`Cho phản ứng hạt nhân ${t}. Khối lượng các hạt tính bằng amu: ${klM(M)}. Lấy ${cAMU}.`,p:[
    ['Chứng tỏ phản ứng toả năng lượng.',[[`Tổng khối lượng trước phản ứng: ${so(lam(M[0][1]+M[1][1],4))} amu; sau phản ứng: ${so(lam(M[2][1]+M[3][1],4))} amu`,.25],['Khối lượng giảm nên phản ứng toả năng lượng',.25]]],
    ['Tính năng lượng toả ra của mỗi phản ứng theo MeV và theo jun. Lấy 1 MeV = 1,6·10⁻¹³ J.',[[`${so(d)}·931,5 ≈ ${so(e)} MeV`,.25],[`${so(e)}·1,6·10⁻¹³ ≈ ${so(lam(e*1.6,1))}·10⁻¹³ J`,.25]]]]}}]
});

/* ---------------- Bài 23. Hiện tượng phóng xạ ---------------- */
const nT=n=>n===1?'T':so(n)+'T';
const N0_=N_+sub(0),H0_=HS+sub(0),PXA=[['iodine '+hn(131,53,'I'),8,'ngày'],['polonium '+hn(210,84,'Po'),138,'ngày'],['technetium '+hn(99,43,'Tc'),6,'giờ'],['cobalt '+hn(60,27,'Co'),5.27,'năm'],['sodium '+hn(24,11,'Na'),15,'giờ'],['radon '+hn(222,86,'Rn'),3.8,'ngày'],['fluorine '+hn(18,9,'F'),110,'phút'],['phosphorus '+hn(32,15,'P'),14.3,'ngày'],['caesium '+hn(137,55,'Cs'),30,'năm']];
LT(23,'px','NB','hiện tượng phóng xạ',[
  ['Phóng xạ là quá trình phân rã tự phát của hạt nhân không bền vững.','Phóng xạ chỉ xảy ra khi hạt nhân bị bắn phá bởi hạt khác.','Quá trình phóng xạ có tính tự phát.'],
  ['Quá trình phân rã phóng xạ không phụ thuộc vào nhiệt độ và áp suất.','Quá trình phân rã phóng xạ diễn ra nhanh hơn khi tăng nhiệt độ.','Phóng xạ không chịu tác động của các yếu tố bên ngoài.'],
  ['Quá trình phân rã phóng xạ có tính ngẫu nhiên.','Có thể biết trước chính xác thời điểm phân rã của từng hạt nhân.','Không thể biết trước thời điểm một hạt nhân cụ thể phân rã.'],
  ['Phóng xạ là một loại phản ứng hạt nhân toả năng lượng.','Phóng xạ là một loại phản ứng hạt nhân thu năng lượng.','Hạt nhân con bền vững hơn hạt nhân mẹ nên có năng lượng toả ra.'],
  ['Cứ sau mỗi chu kì bán rã, số hạt nhân chưa phân rã còn lại một nửa.','Sau hai chu kì bán rã, toàn bộ số hạt nhân đã phân rã hết.','Sau hai chu kì bán rã còn lại 1/4 số hạt nhân ban đầu.']]);
const TIA=[
  ['Tia α là dòng các hạt nhân '+HAT.a+'.','Tia α là dòng các electron.','Dòng electron là tia β⁻.'],
  ['Tia β⁻ là dòng các electron.','Tia β⁻ là dòng các proton.','Tia β⁻ là các electron '+HAT.bt+'.'],
  ['Tia β⁺ là dòng các positron.','Tia β⁺ là dòng các hạt nhân helium.','Positron có khối lượng bằng electron, mang điện +e.'],
  ['Tia γ là sóng điện từ có bước sóng rất ngắn.','Tia γ là dòng các hạt mang điện dương.','Tia γ không mang điện.'],
  ['Tia γ có khả năng đâm xuyên mạnh hơn tia α và tia β.','Tia α có khả năng đâm xuyên mạnh hơn tia γ.','Tia α bị chặn bởi tờ giấy, tia γ cần lớp chì dày.'],
  ['Tia γ không bị lệch trong điện trường và từ trường.','Tia γ bị lệch về phía bản dương của tụ điện.','Tia γ không mang điện nên không bị lệch.'],
  ['Tia α ion hoá môi trường mạnh hơn tia β.','Tia α không có khả năng ion hoá môi trường.','Tia α ion hoá mạnh nên nhanh mất năng lượng, đi được quãng đường ngắn.']];
LT(23,'tia','NB','các loại tia phóng xạ',TIA);
LT(23,'an','TH','an toàn phóng xạ',[
  ['Cần giảm thời gian tiếp xúc với nguồn phóng xạ.','Thời gian tiếp xúc với nguồn phóng xạ không ảnh hưởng đến liều chiếu nhận được.','Tiếp xúc càng lâu, liều chiếu càng lớn.'],
  ['Cần đứng xa nguồn phóng xạ nhất có thể khi làm việc.','Đứng gần hay xa nguồn phóng xạ đều an toàn như nhau.','Càng xa nguồn, cường độ bức xạ nhận được càng nhỏ.'],
  ['Dùng tấm chắn thích hợp, ví dụ tấm chì với tia γ, để giảm tác hại của tia phóng xạ.','Chỉ cần dùng một tờ giấy để chắn tia γ.','Tia γ đâm xuyên mạnh, cần lớp chì hoặc bê tông dày.'],
  ['Biển cảnh báo phóng xạ phải được đặt ở nơi có nguồn phóng xạ.','Không cần đặt biển cảnh báo ở nơi có nguồn phóng xạ đã được che chắn.','Biển báo giúp mọi người nhận biết và giữ khoảng cách.'],
  ['Tia phóng xạ có thể gây tổn thương tế bào của cơ thể sống.','Tia phóng xạ không ảnh hưởng đến cơ thể sống vì không nhìn thấy được.','Tia phóng xạ ion hoá, phá huỷ tế bào.']]);
HD(23,{
  N:['NB',`Ban đầu một mẫu chất phóng xạ có ${N0_} hạt nhân, chu kì bán rã là ${T_}. Sau thời gian ${t_}, số hạt nhân chưa phân rã là`,`${N_} = ${N0_}·2${sup(MINUS+t_+'/'+T_)}.`,[`${N_} = ${N0_}·2${sup(t_+'/'+T_)}.`,`${N_} = ${N0_}(1 ${MINUS} 2${sup(MINUS+t_+'/'+T_)}).`,`${N_} = ${N0_}·2${sup(MINUS+T_+'/'+t_)}.`],'Định luật phóng xạ.'],
  hla:['NB',`Hệ thức giữa hằng số phóng xạ ${LAM} và chu kì bán rã ${T_} là`,`${LAM} = ${fr('ln2',T_)}.`,[`${LAM} = ${T_}ln2.`,`${LAM} = ${fr(T_,'ln2')}.`,`${LAM} = ${fr(1,T_)}.`],'λ = ln2/T ≈ 0,693/T.'],
  hH:['NB','Đơn vị của độ phóng xạ trong hệ SI là','becquerel (Bq).',['jun (J).','amu.','electronvôn (eV).','tesla (T).'],'1 Bq = 1 phân rã/giây.'],
  ga:['TH','Khi phát ra tia γ, hạt nhân','không thay đổi số proton và số neutron.',['giảm 2 proton và 2 neutron.','tăng 1 proton và giảm 1 neutron.','giảm 1 proton và tăng 1 neutron.'],'Tia γ phát ra khi hạt nhân chuyển từ trạng thái kích thích về trạng thái có năng lượng thấp hơn.'],
  dam:['TH','Sắp xếp các tia phóng xạ theo thứ tự khả năng đâm xuyên tăng dần là','α, β, γ.',['γ, β, α.','β, α, γ.','α, γ, β.'],'Tia α bị chặn bởi tờ giấy, tia β bị chặn bởi lá nhôm vài milimét, tia γ cần lớp chì dày.']
});
/* phân rã: mẹ, kiểu, con */
const PRA=[[[210,84,'Po'],'a',[206,82,'Pb']],[[226,88,'Ra'],'a',[222,86,'Rn']],[[238,92,'U'],'a',[234,90,'Th']],[[222,86,'Rn'],'a',[218,84,'Po']],[[234,92,'U'],'a',[230,90,'Th']],[[14,6,'C'],'bt',[14,7,'N']],[[60,27,'Co'],'bt',[60,28,'Ni']],[[131,53,'I'],'bt',[131,54,'Xe']],[[24,11,'Na'],'bt',[24,12,'Mg']],[[32,15,'P'],'bt',[32,16,'S']],[[137,55,'Cs'],'bt',[137,56,'Ba']],[[30,15,'P'],'bd',[30,14,'Si']],[[18,9,'F'],'bd',[18,8,'O']],[[22,11,'Na'],'bd',[22,10,'Ne']],[[15,8,'O'],'bd',[15,7,'N']]];
const TENP={a:'α',bt:'β⁻',bd:'β⁺'};
const dtPX=(N0,T,ny,nx)=>doThi({f:t=>N0*2**(-t/T),tm:4.3*T,xm:4.1*T,ym:N0*1.05,y0:true,nx,ny,tx:[1,2,3,4].map(k=>[k*T,so(k*T)]),ty:[[N0,so(N0)],[N0/2,so(N0/2)],[N0/4,so(N0/4)]],diem:[[T,N0/2,''],[2*T,N0/4,'']]});
BT(23,{
  con:['TH',r=>{const [t,T,u]=r.pick(PXA),n=r.pick([1,2,3,4]),m=r.pick([4,8,16,20,24,32,40,80,100].filter(m=>tk(m/2**n)));return{d:`Chất phóng xạ ${t} có chu kì bán rã ${so(T)} ${u}. Ban đầu có ${m} μg chất này.`,h:`khối lượng chất phóng xạ còn lại sau ${so(lam(n*T,3))} ${u}`,a:m/2**n,u:'μg',w:[m-m/2**n,m/n/3,m/2**(n+1),m/2**(n-1)],s:`t = ${nT(n)} nên m = m₀·2${sup(MINUS+n)} = ${m}/${2**n} = ${so(m/2**n)} μg.`}}],
  ra:['TH',r=>{const [t,T,u]=r.pick(PXA),n=r.pick([1,2,3,4]),p=100*(1-1/2**n);return{d:`Chất phóng xạ ${t} có chu kì bán rã ${so(T)} ${u}.`,h:`tỉ lệ phần trăm số hạt nhân đã phân rã sau ${so(lam(n*T,3))} ${u}`,a:p,u:'%',tr:1,w:[100-p,p/2,p*.8,p*1.2>99?p*.6:p*1.2],s:`t = ${nT(n)}. Số hạt nhân còn lại: 1/${2**n}; đã phân rã: 1 − 1/${2**n} = ${so(p)}%${gan(lam(p,1),p)?'':` ≈ ${so(lam(p,1))}%`}.`}}],
  T:['VD',r=>{const [n,k]=r.pick([[2,75],[3,87.5],[1,50],[4,93.75]]),T=r.pick([2,3,4,5,6,8,12,15,20,30]),u=r.pick(['ngày','giờ','phút','năm']);return{d:`Sau ${n*T} ${u}, có ${so(k)}% số hạt nhân của một mẫu chất phóng xạ đã phân rã.`,h:'chu kì bán rã của chất này',a:T,u,w:[n*T,2*T,T/2,n*T*k/100],s:`Còn lại ${so(100-k)}% = 1/${2**n} số hạt nhân ban đầu nên t = ${nT(n)}${n===1?'':`, T = ${n*T}/${n}`} = ${T} ${u}.`}}],
  Tdt:['TH',r=>{const T=r.pick([2,4,5,6,8,10,15,20]),N0=r.pick([4,8,12,16,20]),u=r.pick(['ngày','giờ','phút']);return{d:`Hình dưới là đồ thị số hạt nhân chưa phân rã của một mẫu chất phóng xạ theo thời gian.${dtPX(N0,T,'N (10²⁰ hạt)',`t (${u})`)}`,h:'chu kì bán rã của chất phóng xạ này',a:T,u,w:[2*T,3*T,T/2,4*T],s:`Số hạt nhân giảm từ ${N0}·10²⁰ xuống còn một nửa là ${so(N0/2)}·10²⁰ sau ${T} ${u}, vậy T = ${T} ${u}.`}}],
  Nt:['VD',r=>{const [t,T,u]=r.pick(PXA),k=r.pick([.5,1.5,2.5,.25,.75]),x=lam(T*k,2),p=100*2**(-x/T);return{d:`Chất phóng xạ ${t} có chu kì bán rã ${so(T)} ${u}.`,h:`tỉ lệ phần trăm số hạt nhân còn lại (so với ban đầu) sau ${so(x)} ${u}`,a:p,u:'%',tr:1,w:[100-p,p*.7,100*(1-k/2)>0?100*(1-k/2):p/2,p*1.15>99?p*.85:p*1.15],s:`N/N₀ = 2${sup(MINUS+'t/T')} = 2${sup(MINUS+so(x)+'/'+so(T))} ≈ ${so(lam(p/100,3))} = ${so(lam(p,1))}%.`}}],
  la:['TH',r=>{const [T,u,s]=r.pick([[8,'ngày',691200],[6,'giờ',21600],[15,'giờ',54000],[110,'phút',6600],[122,'giây',122],[138,'ngày',11923200],[3.8,'ngày',328320],[14.3,'ngày',1235520]]),l=Math.LN2/s,e=Math.floor(Math.log10(l)),a=l/10**e;return{d:`Một chất phóng xạ có chu kì bán rã ${so(T)} ${u}. Hằng số phóng xạ của chất này là ${I('x')}·${mu(e)} s${sup(MINUS+'1')}.`,h:'giá trị của '+I('x'),a,u:'',tr:2,w:[a/Math.LN2,a*Math.LN2,a*2],s:`T = ${so(s)} s; λ = ln2/T ≈ 0,693/${so(s)} ≈ ${so(lam(a,2))}·10${sup(MINUS+(-e))} s⁻¹.`}}],
  H:['VDC',r=>{const [X,A,T,u,s]=r.pick([['iodine '+hn(131,53,'I'),131,8,'ngày',691200],['technetium '+hn(99,43,'Tc'),99,6,'giờ',21600],['sodium '+hn(24,11,'Na'),24,15,'giờ',54000],['polonium '+hn(210,84,'Po'),210,138,'ngày',11923200],['phosphorus '+hn(32,15,'P'),32,14.3,'ngày',1235520]]),m=r.pick([1,2,5,10]),H=Math.LN2/s*m*1e-6/A*6.02e23,e=Math.floor(Math.log10(H)),a=H/10**e;return{d:`Một mẫu chứa ${m} μg chất phóng xạ ${X} có chu kì bán rã ${so(T)} ${u}. Lấy ${cNA}, khối lượng mol của chất này là ${A} g/mol. Độ phóng xạ ban đầu của mẫu là ${I('x')}·${mu(e)} Bq.`,h:'giá trị của '+I('x'),a,u:'',tr:1,w:[a/Math.LN2,a*2,a/2,a*Math.LN2],s:`N₀ = ${m}·10⁻⁶/${A}·6,02·10²³ ≈ ${mu10b(m*6.02e17/A)} hạt. H₀ = λN₀ = (ln2/${so(s)})·N₀ ≈ ${so(lam(a,1))}·10${sup(e)} Bq.`}}],
  Ht:['VD',r=>{const [t,T,u]=r.pick(PXA),n=r.pick([2,3,4,5]),h=r.pick([.5,1,1.5,2,2.5,3,5,10]);return{d:`Một nguồn phóng xạ ${t} có chu kì bán rã ${so(T)} ${u}. Độ phóng xạ hiện tại của nguồn là ${so(h)} MBq.`,h:`độ phóng xạ của nguồn cách đây ${so(lam(n*T,3))} ${u}`,a:h*2**n,u:'MBq',w:[h*n,h*2**(n-1),h*2**(n+1),h*2*n],s:`H = H₀·2${sup(MINUS+'t/T')} nên H₀ = ${so(h)}·2${sup(n)} = ${so(h*2**n)} MBq.`}}]
});
function mu10b(x){const e=Math.floor(Math.log10(x));return `${so(lam(x/10**e,2))}·10${sup(e)}`}
NX(23,{
  con2:['TH',r=>{const [m,k,c]=r.pick(PRA),kt=(A,Z)=>`${A} nucleon và ${Z} proton.`;return{q:`Hạt nhân ${hn(...m)} phóng xạ ${TENP[k]}. Hạt nhân con có`,a:kt(c[0],c[1]),w:[...new Set([kt(m[0]-4,m[1]-2),kt(m[0],m[1]+1),kt(m[0],m[1]-1),kt(m[0]-2,m[1]-4),kt(m[0]-4,m[1]-1)])].filter(x=>x!==kt(c[0],c[1])),s:`${hn(...m)} → ${HAT[k]} + ${hn(...c)}. Bảo toàn số nucleon và điện tích.`,k:()=>c[0]===m[0]-(k==='a'?4:0)&&c[1]===m[1]-({a:2,bt:-1,bd:1})[k]}}],
  kieu:['TH',r=>{const [m,k,c]=r.pick(PRA);return{q:`Hạt nhân ${hn(...m)} phân rã thành hạt nhân ${hn(...c)}. Tia phóng xạ phát ra kèm theo là tia`,a:TENP[k]+'.',w:Object.keys(TENP).filter(x=>x!==k).map(x=>TENP[x]+'.').concat('γ, không kèm hạt nào khác.'),s:`${hn(...m)} → ${HAT[k]} + ${hn(...c)}: tia ${TENP[k]}.`}}],
  dien:['TH',r=>{const v=r.pick([['α','lệch về phía bản âm.','Hạt α mang điện dương nên bị bản âm hút.'],['β⁻','lệch về phía bản dương.','Hạt β⁻ mang điện âm nên bị bản dương hút.'],['β⁺','lệch về phía bản âm.','Hạt β⁺ mang điện dương nên bị bản âm hút.'],['γ','truyền thẳng, không bị lệch.','Tia γ không mang điện.']]);const o=['lệch về phía bản âm.','lệch về phía bản dương.','truyền thẳng, không bị lệch.','bị bật ngược trở lại.'];return{q:`Cho tia ${v[0]} bay vào khoảng giữa hai bản kim loại song song tích điện trái dấu, theo phương song song với hai bản. Tia này sẽ`,a:v[1],w:o.filter(x=>x!==v[1]),s:v[2]}}]
});
DB(23,{
  d1:['VD',r=>{const [t,T,u]=r.pick(PXA),m=r.pick([8,16,24,40,80]);return{d:`Ban đầu một mẫu chứa ${m} μg chất phóng xạ ${t} nguyên chất, chu kì bán rã ${so(T)} ${u}.`,i:[
    [`Sau ${so(T)} ${u}, khối lượng chất phóng xạ còn lại là ${m/2} μg.`,`Sau ${so(T)} ${u}, toàn bộ chất phóng xạ đã phân rã hết.`,'Sau một chu kì bán rã còn lại một nửa.'],
    [`Sau ${so(lam(3*T,2))} ${u}, khối lượng chất phóng xạ còn lại là ${m/8} μg.`,`Sau ${so(lam(3*T,2))} ${u}, khối lượng chất phóng xạ còn lại là ${so(lam(m/6,2))} μg.`,`t = 3T nên m = ${m}/8 = ${m/8} μg.`],
    ['Độ phóng xạ của mẫu giảm dần theo thời gian.','Độ phóng xạ của mẫu không đổi theo thời gian.','H = λN, mà N giảm theo thời gian.'],
    ['Nếu nung nóng mẫu, chu kì bán rã của chất phóng xạ không đổi.','Nếu nung nóng mẫu, chu kì bán rã của chất phóng xạ giảm.','Phóng xạ không phụ thuộc các điều kiện bên ngoài.']]}}],
  d2:['VD',r=>{const T=r.pick([2,4,5,6,8,10]),H0=r.pick([80,160,240,400,800]),u=r.pick(['ngày','giờ']);return{d:`Hình dưới là đồ thị độ phóng xạ của một mẫu chất phóng xạ theo thời gian.${dtPX(H0,T,'H (Bq)',`t (${u})`)}`,i:[
    [`Độ phóng xạ ban đầu của mẫu là ${H0} Bq.`,`Độ phóng xạ ban đầu của mẫu là ${H0/2} Bq.`,`Lúc t = 0, H₀ = ${H0} Bq.`],
    [`Chu kì bán rã của chất phóng xạ là ${T} ${u}.`,`Chu kì bán rã của chất phóng xạ là ${2*T} ${u}.`,`Độ phóng xạ giảm một nửa sau ${T} ${u}.`],
    [`Sau ${4*T} ${u}, độ phóng xạ của mẫu là ${H0/16} Bq.`,`Sau ${4*T} ${u}, độ phóng xạ của mẫu bằng 0.`,`H = ${H0}/2⁴ = ${H0/16} Bq.`],
    [`Trong khoảng thời gian từ ${T} ${u} đến ${2*T} ${u}, số hạt nhân phân rã ít hơn trong khoảng từ 0 đến ${T} ${u}.`,`Trong khoảng thời gian từ ${T} ${u} đến ${2*T} ${u}, số hạt nhân phân rã bằng trong khoảng từ 0 đến ${T} ${u}.`,'Chu kì đầu phân rã N₀/2, chu kì thứ hai phân rã N₀/4.']]}}]
});
TA(23,{
  t1:['VD',r=>{const [t,T,u]=r.pick(PXA),n=r.pick([2,3,4]),m=r.pick([16,32,48,80]);return{d:`Chất phóng xạ ${t} có chu kì bán rã ${so(T)} ${u}. Ban đầu có ${m} μg chất này.`,p:[
    [`Tính khối lượng chất phóng xạ còn lại sau ${so(lam(n*T,3))} ${u}.`,[[`t = ${nT(n)}; m = m₀·2${sup(MINUS+'t/T')}`,.25],[`m = ${m}/${2**n} = ${so(m/2**n)} μg`,.25]]],
    ['Sau bao lâu thì độ phóng xạ của mẫu chỉ còn 1/32 độ phóng xạ ban đầu?',[[`H/H₀ = 2${sup(MINUS+'t/T')} = 1/32 = 2${sup(MINUS+5)}`,.25],[`t = 5T = ${so(lam(5*T,3))} ${u}`,.25]]]]}}],
  t2:['TH',r=>{const [m,k,c]=r.pick(PRA);return{d:`Hạt nhân ${hn(...m)} phóng xạ ${TENP[k]}.`,p:[
    ['Viết phương trình phân rã và nêu cấu tạo của hạt nhân con.',[[`${hn(...m)} → ${HAT[k]} + ${hn(...c)}${k==='bt'?' (kèm phản neutrino)':k==='bd'?' (kèm neutrino)':''}`,.25],[`Hạt nhân con có ${c[1]} proton và ${c[0]-c[1]} neutron`,.25]]],
    ['Nêu hai biện pháp đảm bảo an toàn khi làm việc với nguồn phóng xạ.',[['Giảm thời gian tiếp xúc, tăng khoảng cách đến nguồn phóng xạ',.25],['Dùng tấm chắn, trang phục bảo hộ thích hợp; tuân thủ biển cảnh báo',.25]]]]}}]
});

/* ---------------- Bài 24. Công nghiệp hạt nhân ---------------- */
const TT24=[
  ['Nhà máy điện hạt nhân sử dụng năng lượng toả ra từ phản ứng phân hạch có điều khiển.','Nhà máy điện hạt nhân hiện nay sử dụng năng lượng của phản ứng nhiệt hạch.','Các nhà máy điện hạt nhân đang vận hành đều dùng phân hạch có điều khiển.'],
  ['Các thanh điều khiển trong lò phản ứng có tác dụng hấp thụ bớt neutron.','Các thanh điều khiển trong lò phản ứng có tác dụng tạo thêm neutron.','Nhờ hấp thụ neutron, thanh điều khiển giữ phản ứng dây chuyền ở mức ổn định.'],
  ['Chất làm chậm trong lò phản ứng làm giảm động năng của các neutron.','Chất làm chậm trong lò phản ứng làm giảm tốc độ quay của tuabin.','Neutron chậm dễ gây phân hạch '+hn(235,92,'U')+' hơn.'],
  ['Khi vận hành, nhà máy điện hạt nhân hầu như không phát thải khí nhà kính.','Khi vận hành, nhà máy điện hạt nhân phát thải nhiều khí carbon dioxide hơn nhà máy nhiệt điện than.','Phản ứng phân hạch không đốt cháy nhiên liệu hoá thạch.'],
  ['Chất thải phóng xạ của nhà máy điện hạt nhân cần được lưu giữ, xử lí nghiêm ngặt trong thời gian dài.','Chất thải của nhà máy điện hạt nhân không nguy hiểm nên có thể xử lí như rác thông thường.','Nhiều chất thải có chu kì bán rã rất dài.'],
  ['Nhiệt lượng từ lò phản ứng được dùng để tạo hơi nước làm quay tuabin máy phát điện.','Lò phản ứng biến đổi trực tiếp năng lượng hạt nhân thành điện năng, không cần tuabin.','Năng lượng hạt nhân → nhiệt năng → cơ năng → điện năng.']];
LT(24,'nm','NB','nhà máy điện hạt nhân',TT24);
const TT24b=[
  ['Xạ trị dùng tia phóng xạ để tiêu diệt tế bào ung thư.','Xạ trị dùng tia phóng xạ để nuôi dưỡng tế bào khoẻ mạnh.','Tia phóng xạ phá huỷ tế bào ung thư.'],
  ['Chụp cắt lớp PET sử dụng đồng vị phóng xạ β⁺ đưa vào cơ thể người bệnh.','Chụp cắt lớp PET sử dụng đồng vị phóng xạ α có chu kì bán rã rất dài.','Dược chất PET dùng đồng vị β⁺ có chu kì bán rã ngắn, ví dụ '+hn(18,9,'F')+'.'],
  ['Chiếu xạ thực phẩm giúp tiêu diệt vi khuẩn, kéo dài thời gian bảo quản.','Thực phẩm sau khi chiếu xạ đúng quy định trở thành chất phóng xạ.','Chiếu tia γ ở mức quy định không làm thực phẩm nhiễm phóng xạ.'],
  ['Tia phóng xạ được dùng để gây đột biến tạo giống cây trồng mới.','Tia phóng xạ không thể làm thay đổi vật chất di truyền của cây trồng.','Phương pháp gây đột biến phóng xạ được dùng trong chọn giống.'],
  ['Phương pháp nguyên tử đánh dấu giúp theo dõi sự vận chuyển của các chất trong cơ thể sinh vật.','Phương pháp nguyên tử đánh dấu làm thay đổi tính chất hoá học của các chất trong cơ thể.','Đồng vị phóng xạ có tính chất hoá học như đồng vị bền nên dùng để đánh dấu.'],
  ['Đồng vị '+hn(14,6,'C')+' được dùng để xác định tuổi của các mẫu vật có nguồn gốc sinh vật.','Đồng vị '+hn(14,6,'C')+' được dùng để xác định tuổi của mọi loại đá.','Chỉ mẫu vật từng sống mới trao đổi carbon với khí quyển.']];
LT(24,'ud','TH','ứng dụng của vật lí hạt nhân trong đời sống',TT24b);
DEM(24,'d1','NB','nhà máy điện hạt nhân',TT24);
DEM(24,'d2','TH','ứng dụng của vật lí hạt nhân',TT24b);
HD(24,{
  cd:['NB','Trình tự biến đổi năng lượng trong nhà máy điện hạt nhân là','năng lượng hạt nhân → nhiệt năng → cơ năng → điện năng.',['năng lượng hạt nhân → điện năng → nhiệt năng → cơ năng.','hoá năng → nhiệt năng → cơ năng → điện năng.','năng lượng hạt nhân → cơ năng → nhiệt năng → điện năng.'],'Nhiệt từ lò phản ứng tạo hơi nước làm quay tuabin, tuabin kéo máy phát điện.'],
  nl:['NB','Nhiên liệu phổ biến của các lò phản ứng hạt nhân trong nhà máy điện là','uranium được làm giàu '+hn(235,92,'U')+'.',['carbon '+hn(12,6,'C')+'.','sắt '+hn(56,26,'Fe')+'.','cobalt '+hn(60,27,'Co')+'.'],hn(235,92,'U')+' dễ phân hạch khi hấp thụ neutron chậm.'],
  k:['TH','Để phản ứng phân hạch dây chuyền trong lò phản ứng được duy trì ổn định, số neutron trung bình còn lại sau mỗi phân hạch gây được phân hạch tiếp theo phải bằng','1.',['0.','2.','3.'],'Nhỏ hơn 1 thì phản ứng tắt dần, lớn hơn 1 thì tăng nhanh không kiểm soát được.'],
  tdt:['TH','Trong y học, các đồng vị phóng xạ dùng để chẩn đoán bệnh thường có chu kì bán rã ngắn để','giảm thời gian cơ thể người bệnh chịu ảnh hưởng của tia phóng xạ.',['tăng khối lượng thuốc trong cơ thể.','tia phóng xạ không đi ra khỏi cơ thể.','thuốc tồn tại trong cơ thể càng lâu càng tốt.'],'Chất phóng xạ nhanh phân rã hết nên liều chiếu nhỏ.']
});
/* tiện: mỗi gam U235 → 6,02e23/235·200·1,6e-13 J = 8,197e10 J */
const EU=6.02e23/235*200*1.6e-13;
BT(24,{
  H:['TH',r=>{const [H,p]=r.pick(tich([25,30,32,35,40],[600,800,1000,1200,1500]).filter(([H,p])=>tk(p*100/H)));return{d:`Một nhà máy điện hạt nhân có công suất phát điện ${so(p)} MW, hiệu suất ${H}%.`,h:'công suất nhiệt của lò phản ứng',a:p*100/H,u:'MW',w:[p*H/100,p*100/(100-H),p*50/H],s:`Công suất nhiệt = ${so(p)}/${so(H/100)} = ${so(p*100/H)} MW.`}}],
  m:['VDC',r=>{const [H,p,d]=r.pick(tich([25,30,32,35,40],[500,600,800,1000,1200],[1,10,30])),J=p*1e6*86400*d/(H/100),m=J/EU/1000,k=m;return{d:`Một nhà máy điện hạt nhân có công suất phát điện ${so(p)} MW, hiệu suất ${H}%, dùng nhiên liệu ${hn(235,92,'U')}. Mỗi phân hạch toả ra 200 MeV. Lấy ${cNA}, 1 MeV = 1,6·${mu(-13)} J, khối lượng mol của ${hn(235,92,'U')} là 235 g/mol.`,h:`khối lượng ${hn(235,92,'U')} phân hạch trong ${d} ngày`,a:k,u:'kg',tr:k>=100?0:k>=10?1:2,w:[k*H/100,k/2,k*2,k*1.4],s:`Năng lượng lò toả ra: ${so(p)}·10⁶·86&nbsp;400·${d}/${so(H/100)} ≈ ${mu10b(J)} J. Số phân hạch: ${mu10b(J)}/(200·1,6·10⁻¹³) ≈ ${mu10b(J/3.2e-11)}. Khối lượng: ${mu10b(J/3.2e-11)}·235/(6,02·10²³) ≈ ${so(Math.round(m*1000))} g ≈ ${so(lam(k,k>=100?0:k>=10?1:2))} kg.`,k:()=>m<1000}}],
  than:['VD',r=>{const q=r.pick([25,27,29,30]),m=r.pick([1,2,5,10]),t=EU*m/(q*1e6)/1000;return{d:`Phân hạch hết 1 g ${hn(235,92,'U')} toả ra năng lượng khoảng 8,2·${mu(10)} J. Khi đốt cháy hoàn toàn 1 kg than đá, nhiệt lượng toả ra là ${q}·${mu(6)} J.`,h:`khối lượng than đá cần đốt để có năng lượng bằng năng lượng phân hạch hết ${m} g ${hn(235,92,'U')}`,a:m*82000/q/1000,u:'tấn',tr:1,w:[m*82000/q/2000,m*8.2,m*82000/q/1000*1.6],s:`${m}·8,2·10¹⁰/(${q}·10⁶) ≈ ${so(Math.round(m*82000/q))} kg ≈ ${so(lam(m*82/q,1))} tấn.`}}],
  C14:['VD',r=>{const [k,n]=r.pick([[50,1],[25,2],[12.5,3],[70.7,.5],[35.4,1.5]]);return{d:`Độ phóng xạ của ${hn(14,6,'C')} trong một mẫu gỗ cổ bằng ${so(k)}% độ phóng xạ của ${hn(14,6,'C')} trong mẫu gỗ cùng loại, cùng khối lượng vừa mới chặt. Chu kì bán rã của ${hn(14,6,'C')} là 5&nbsp;730 năm. Tuổi của mẫu gỗ cổ là ${I('x')} nghìn năm.`,h:'giá trị của '+I('x'),a:5.73*n,u:'',tr:1,w:[5.73*n*2,5.73*n/2,5.73*(n+1),5.73*k/100],s:`H/H₀ = 2${sup(MINUS+'t/T')} ≈ ${so(k/100)} nên t ≈ ${nT(n)} = ${so(5730*n)} năm ≈ ${so(lam(5.73*n,1))} nghìn năm.`}}],
  yte:['VD',r=>{const [T,n,h]=r.pick(tich([2,6,8],[1,2,3,4],[40,80,160,200,240,400,800]).filter(([T,n,h])=>tk(h/2**n)&&h/2**n>=5)),v={2:['fluorine '+hn(18,9,'F'),'110 phút',110,'phút'],6:['technetium '+hn(99,43,'Tc'),'6 giờ',6,'giờ'],8:['iodine '+hn(131,53,'I'),'8 ngày',8,'ngày']}[T];return{d:`Người bệnh được tiêm một liều dược chất chứa đồng vị phóng xạ ${v[0]} có chu kì bán rã ${v[1]}, độ phóng xạ lúc tiêm là ${h} MBq. Bỏ qua sự đào thải của cơ thể.`,h:`độ phóng xạ của dược chất trong cơ thể sau ${n*v[2]} ${v[3]}`,a:h/2**n,u:'MBq',w:[h/2**(n-1)===h/2**n?h:h/2**(n-1),h/2**(n+1),h-h/2**n,h/(2*n+1)],s:`t = ${nT(n)} nên H = ${h}/2${n===1?'':sup(n)} = ${so(h/2**n)} MBq.`}}]
});
NX(24,{
  bp:['TH',r=>{const v=r.pick([['tiêu diệt vi khuẩn trên hoa quả xuất khẩu','chiếu xạ bằng tia γ.','Tia γ có khả năng đâm xuyên mạnh và tiêu diệt được vi khuẩn.'],['điều trị khối u ung thư ở sâu trong cơ thể','chiếu chùm tia γ từ nguồn '+hn(60,27,'Co')+' vào khối u.','Tia γ đâm xuyên mạnh nên tới được khối u ở sâu và tiêu diệt tế bào ung thư.'],['xác định tuổi của một cổ vật bằng gỗ','đo độ phóng xạ của đồng vị '+hn(14,6,'C')+'.','Khi cây chết, lượng carbon C-14 trong gỗ giảm dần theo thời gian nên đo độ phóng xạ thì suy ra được tuổi.'],['tìm vị trí tắc nghẽn mạch máu','đưa dược chất chứa đồng vị phóng xạ có chu kì bán rã ngắn vào máu rồi ghi nhận tia phát ra.','Đồng vị phóng xạ đi theo máu, tia phát ra cho biết chỗ máu bị tắc; chu kì bán rã ngắn để giảm liều chiếu cho người bệnh.']]),o=['chiếu xạ bằng tia γ.','đo độ phóng xạ của đồng vị '+hn(14,6,'C')+'.','đưa dược chất chứa đồng vị phóng xạ có chu kì bán rã ngắn vào máu rồi ghi nhận tia phát ra.','dùng nam châm hút các chất phóng xạ.','nung nóng vật đến nhiệt độ rất cao để gây phản ứng nhiệt hạch.'];return{q:`Để ${v[0]}, phương pháp thích hợp là`,a:v[1],w:o.filter(x=>x!==v[1]&&!(/khối u/.test(v[0])&&/chiếu xạ|ghi nhận/.test(x))).slice(-3),s:v[2]}}],
  bo:['NB',r=>{const v=r.pick([['Thanh điều khiển','hấp thụ neutron để điều chỉnh công suất của lò.','Thanh điều khiển hấp thụ bớt neutron, nhờ đó giữ số neutron gây phân hạch và công suất lò ổn định.'],['Chất làm chậm','làm giảm động năng của neutron sinh ra từ phân hạch.','Neutron chậm dễ gây phân hạch hơn neutron nhanh.'],['Chất tải nhiệt','đưa nhiệt lượng từ vùng phản ứng ra ngoài để tạo hơi nước.','Chất tải nhiệt nhận nhiệt ở vùng phản ứng rồi làm nước hoá hơi, hơi nước làm quay tuabin.'],['Lớp vỏ bảo vệ bằng thép và bê tông dày','ngăn tia phóng xạ thoát ra môi trường.','Lớp thép và bê tông dày hấp thụ các tia phóng xạ và neutron.']]),o=['hấp thụ neutron để điều chỉnh công suất của lò.','làm giảm động năng của neutron sinh ra từ phân hạch.','đưa nhiệt lượng từ vùng phản ứng ra ngoài để tạo hơi nước.','ngăn tia phóng xạ thoát ra môi trường.'];return{q:`${v[0]} trong lò phản ứng hạt nhân có tác dụng`,a:v[1],w:o.filter(x=>x!==v[1]),s:v[2]}}]
});
DB(24,{
  d1:['VD',r=>{const [H,p]=r.pick(tich([25,30,40],[600,900,1000,1200]).filter(([H,p])=>tk(p*100/H)));return{d:`Một nhà máy điện hạt nhân dùng nhiên liệu ${hn(235,92,'U')} có công suất phát điện ${so(p)} MW, hiệu suất ${H}%.`,i:[
    ['Nhà máy sử dụng phản ứng phân hạch dây chuyền có điều khiển.','Nhà máy sử dụng phản ứng nhiệt hạch có điều khiển.','Nhiên liệu uranium dùng cho phản ứng phân hạch.'],
    [`Công suất nhiệt của lò phản ứng là ${so(p*100/H)} MW.`,`Công suất nhiệt của lò phản ứng là ${so(p*H/100)} MW.`,`${so(p)}/${so(H/100)} = ${so(p*100/H)} MW.`],
    [`Phần năng lượng không chuyển thành điện năng chiếm ${100-H}% năng lượng toả ra của lò.`,'Toàn bộ năng lượng phân hạch được chuyển thành điện năng.',`Hiệu suất ${H}% nên còn ${100-H}% là hao phí, chủ yếu là nhiệt thải ra môi trường.`],
    ['Đưa các thanh điều khiển vào sâu hơn trong lò thì công suất của lò giảm.','Đưa các thanh điều khiển vào sâu hơn trong lò thì công suất của lò tăng.','Thanh điều khiển hấp thụ neutron nên số phân hạch giảm.']]}}],
  d2:['TH',r=>({d:`Trong y học hạt nhân, người ta dùng nguồn ${hn(60,27,'Co')} phát tia γ để điều trị ung thư và dùng dược chất chứa ${hn(18,9,'F')} (chu kì bán rã 110 phút) để chụp ảnh PET.`,i:[
    ['Tia γ được dùng vì có khả năng đâm xuyên mạnh, tới được khối u ở sâu trong cơ thể.','Tia γ được dùng vì mang điện nên dễ lái bằng từ trường.','Tia γ không mang điện, đâm xuyên mạnh.'],
    ['Khi xạ trị cần chiếu tập trung vào khối u để hạn chế ảnh hưởng đến tế bào lành.','Khi xạ trị, tia γ chỉ tác dụng lên tế bào ung thư nên không cần che chắn.','Tia γ cũng làm tổn thương tế bào lành.'],
    [`Sau 220 phút, độ phóng xạ của ${hn(18,9,'F')} còn 25% so với ban đầu.`,`Sau 220 phút, ${hn(18,9,'F')} đã phân rã hết.`,'220 phút = 2T nên còn 1/4.'],
    [`Dùng đồng vị có chu kì bán rã ngắn như ${hn(18,9,'F')} giúp giảm liều chiếu lâu dài cho người bệnh.`,`Dùng đồng vị có chu kì bán rã ngắn như ${hn(18,9,'F')} làm người bệnh nhiễm xạ lâu hơn.`,'Đồng vị nhanh phân rã nên thời gian chịu chiếu xạ ngắn.']]})]
});
TA(24,{
  t1:['VDC',r=>{const [H,p]=r.pick(tich([25,30,32,40],[500,600,800,1000])),J=p*1e6*86400/(H/100),m=J/EU;return{d:`Một nhà máy điện hạt nhân có công suất phát điện ${so(p)} MW, hiệu suất ${H}%. Mỗi hạt nhân ${hn(235,92,'U')} phân hạch toả ra 200 MeV. Lấy ${cNA}, 1 MeV = 1,6·${mu(-13)} J.`,p:[
    ['Tính năng lượng lò phản ứng toả ra trong một ngày.',[[`Điện năng: ${so(p)}·10⁶·86&nbsp;400 ≈ ${mu10b(p*1e6*86400)} J`,.25],[`Năng lượng lò toả ra: ${mu10b(p*1e6*86400)}/${so(H/100)} ≈ ${mu10b(J)} J`,.25]]],
    [`Tính khối lượng ${hn(235,92,'U')} phân hạch trong một ngày.`,[[`Số phân hạch: ${mu10b(J)}/(200·1,6·10⁻¹³) ≈ ${mu10b(J/3.2e-11)}`,.25],[`m = ${mu10b(J/3.2e-11)}·235/(6,02·10²³) ≈ ${so(lam(m/1000,2))} kg`,.25]]]]}}],
  t2:['TH',r=>{const v=r.pick([['y học',['Dùng tia γ của nguồn Co-60 để xạ trị ung thư','Dùng dược chất phóng xạ để chụp ảnh chẩn đoán (PET, SPECT)']],['nông nghiệp',['Chiếu xạ để diệt vi khuẩn, bảo quản nông sản','Gây đột biến phóng xạ để tạo giống cây trồng mới']],['khoa học và công nghiệp',['Xác định tuổi cổ vật bằng đồng vị C-14','Dùng tia γ để kiểm tra khuyết tật của sản phẩm đúc, mối hàn']]]);return{d:'Trả lời các câu hỏi sau về ứng dụng của vật lí hạt nhân.',p:[
    [`Nêu hai ứng dụng của phóng xạ trong ${v[0]}.`,[[v[1][0],.25],[v[1][1],.25]]],
    ['Nêu một ưu điểm và một hạn chế của nhà máy điện hạt nhân.',[['Ưu điểm: công suất lớn, tốn ít nhiên liệu, hầu như không phát thải khí nhà kính khi vận hành',.25],['Hạn chế: chất thải phóng xạ khó xử lí, nguy cơ rò rỉ phóng xạ khi có sự cố',.25]]]]}}]
});

/* ---------------- Bài 25. Bài tập về vật lí hạt nhân ---------------- */
LT(25,'tt','TH','vật lí hạt nhân',[
  ['Hạt nhân có độ hụt khối lớn hơn chưa chắc đã bền vững hơn.','Hạt nhân có độ hụt khối lớn hơn thì luôn bền vững hơn.','Mức độ bền vững phụ thuộc năng lượng liên kết riêng, không phải độ hụt khối.'],
  ['Trong phóng xạ α, hạt nhân con lùi hai ô so với hạt nhân mẹ trong bảng tuần hoàn.','Trong phóng xạ α, hạt nhân con tiến hai ô so với hạt nhân mẹ trong bảng tuần hoàn.','Phóng xạ α làm Z giảm 2.'],
  ['Trong phóng xạ β⁻, số khối của hạt nhân không đổi.','Trong phóng xạ β⁻, số proton của hạt nhân không đổi.','Phóng xạ β⁻: một neutron biến thành proton nên Z tăng 1, A không đổi.'],
  ['Sau thời gian bằng ba chu kì bán rã, số hạt nhân đã phân rã gấp 7 lần số hạt nhân còn lại.','Sau thời gian bằng ba chu kì bán rã, số hạt nhân đã phân rã gấp 3 lần số hạt nhân còn lại.','Còn lại 1/8, đã phân rã 7/8.'],
  ['Độ phóng xạ của một mẫu tỉ lệ thuận với số hạt nhân phóng xạ có trong mẫu.','Độ phóng xạ của một mẫu không phụ thuộc vào số hạt nhân phóng xạ có trong mẫu.','H = λN.']]);
const TIS=[[1,1],[3,2],[7,3],[15,4],[31,5]];
const CHUOI=[[[238,92,'U'],[206,82,'Pb']],[[232,90,'Th'],[208,82,'Pb']],[[235,92,'U'],[207,82,'Pb']],[[234,92,'U'],[206,82,'Pb']],[[226,88,'Ra'],[206,82,'Pb']],[[222,86,'Rn'],[206,82,'Pb']],[[238,92,'U'],[222,86,'Rn']],[[238,92,'U'],[234,92,'U']]].map(([a,b])=>{const x=(a[0]-b[0])/4;return[a,b,x,b[1]-a[1]+2*x]});
BT(25,{
  tis:['VD',r=>{const [k,n]=r.pick(TIS),[t,T,u]=r.pick(PXA);return{d:`Một mẫu chất phóng xạ ${t} ban đầu nguyên chất, chu kì bán rã ${so(T)} ${u}. Tại thời điểm ${t_}, tỉ số giữa số hạt nhân con tạo thành và số hạt nhân mẹ còn lại là ${k}.`,h:'thời gian '+t_,a:lam(n*T,3),u,w:[k*T,n*T/2,(n+1)*T,k*T/2],s:`(N₀ − N)/N = 2${sup('t/T')} − 1 = ${k} nên 2${sup('t/T')} = ${k+1}, t = ${nT(n)} = ${so(lam(n*T,3))} ${u}.`}}],
  anp:['VD',r=>{const [a,b,x,y]=r.pick(CHUOI);return{d:`Sau một chuỗi phóng xạ α và β⁻, hạt nhân ${hn(...a)} biến đổi thành hạt nhân ${hn(...b)}.`,h:'số lần phóng xạ α trong chuỗi',a:x,u:'',w:[x+1,x+2,y===x?x+3:y||x+4],s:`Chỉ phóng xạ α làm thay đổi số khối: x = (${a[0]} − ${b[0]})/4 = ${x}.`,k:()=>Number.isInteger(x)&&y>=0}}],
  beta:['VDC',r=>{const [a,b,x,y]=r.pick(CHUOI);return{d:`Sau một chuỗi phóng xạ α và β⁻, hạt nhân ${hn(...a)} biến đổi thành hạt nhân ${hn(...b)}.`,h:'số lần phóng xạ β⁻ trong chuỗi',a:y,u:'',w:[x===y?x+1:x,y+2,y+1,2*x],s:`Số lần phóng xạ α: x = (${a[0]} − ${b[0]})/4 = ${x}. Bảo toàn điện tích: ${a[1]} = ${b[1]} + 2x − y nên y = ${y}.`}}],
  Qlk:['VD',r=>{const [t,d,b,a]=r.pick([[`${hn(2,1,'H')} + ${hn(3,1,'H')} → ${HAT.a} + ${HAT.n}`,'của '+hn(2,1,'H')+', '+hn(3,1,'H')+', '+HAT.a+' lần lượt là 2,2 MeV; 8,5 MeV; 28,3 MeV',10.7,28.3],[`${hn(2,1,'H')} + ${hn(2,1,'H')} → ${hn(3,2,'He')} + ${HAT.n}`,'của '+hn(2,1,'H')+', '+hn(3,2,'He')+' lần lượt là 2,2 MeV; 7,7 MeV',4.4,7.7],[`${hn(2,1,'H')} + ${hn(2,1,'H')} → ${hn(3,1,'H')} + ${HAT.p}`,'của '+hn(2,1,'H')+', '+hn(3,1,'H')+' lần lượt là 2,2 MeV; 8,5 MeV',4.4,8.5],[`${hn(2,1,'H')} + ${hn(3,2,'He')} → ${HAT.a} + ${HAT.p}`,'của '+hn(2,1,'H')+', '+hn(3,2,'He')+', '+HAT.a+' lần lượt là 2,2 MeV; 7,7 MeV; 28,3 MeV',9.9,28.3]]),q=lam(a-b,1);return{d:`Cho phản ứng ${t}. Năng lượng liên kết ${d}.`,h:'năng lượng toả ra của phản ứng',a:q,u:'MeV',w:[a+b,a,q/2,b],s:`Năng lượng toả ra bằng hiệu tổng năng lượng liên kết sau và trước phản ứng: ${so(a)} − ${so(b)} = ${so(q)} MeV.`}}],
  nhiet:['VDC',r=>{const m=r.pick([1,2,5,10]),q=17.6,e=m/4*6.02*q*1.6/100;return{d:`Phản ứng tổng hợp ${hn(2,1,'H')} + ${hn(3,1,'H')} → ${HAT.a} + ${HAT.n} toả ra năng lượng 17,6 MeV. Lấy ${cNA}, 1 MeV = 1,6·${mu(-13)} J, khối lượng mol của helium là 4 g/mol. Năng lượng toả ra khi tổng hợp được ${m} g helium là ${I('x')}·${mu(12)} J.`,h:'giá trị của '+I('x'),a:e,u:'',tr:2,w:[e*4,e/2,e*1.6,e*2],s:`Số phản ứng bằng số hạt nhân helium: ${m}/4·6,02·10²³ ≈ ${mu10b(m/4*6.02e23)}. Năng lượng: ${mu10b(m/4*6.02e23)}·17,6·1,6·10⁻¹³ ≈ ${so(lam(e,2))}·10¹² J.`}}],
  mPb:['VDC',r=>{const [m,n]=r.pick(tich([4.2,8.4,21,42,16.8,33.6],[1,2,3,4])),a=m*(1-1/2**n)*206/210;return{d:`Polonium ${hn(210,84,'Po')} phóng xạ α tạo thành chì ${hn(206,82,'Pb')} với chu kì bán rã 138 ngày. Ban đầu có ${so(m)} g ${hn(210,84,'Po')} nguyên chất.`,h:`khối lượng chì tạo thành sau ${138*n} ngày`,a,u:'g',tr:2,w:[m/2**n,m/2**n*206/210,a/2,a*1.4],s:`t = ${nT(n)}, khối lượng Po đã phân rã: ${so(m)}(1 − 1/${2**n}) = ${so(m*(1-1/2**n))} g. Khối lượng chì: ${so(m*(1-1/2**n))}·206/210 ≈ ${so(lam(a,2))} g.`}}],
  tH:['VD',r=>{const T=r.pick([3,4,5,6,8,10,12,15]),k=r.pick([20,10,30,40,60,70,5]),t=T*Math.log2(100/k),u=r.pick(['ngày','giờ','năm']);return{d:`Một chất phóng xạ có chu kì bán rã ${T} ${u}.`,h:`thời gian để độ phóng xạ của mẫu chỉ còn ${k}% so với ban đầu`,a:t,u,tr:1,w:[T*100/k/2,t/2,t*1.5,t*.7],s:`2${sup(MINUS+'t/T')} = ${so(k/100)} nên t = T·log₂(1/${so(k/100)}) = ${T}·${so(lam(Math.log2(100/k),3))} ≈ ${so(lam(t,1))} ${u}.`}}]
});
NX(25,{
  so2:['TH',r=>{const L=r.shuffle(HN.filter(x=>[4,7,56,235,210].includes(x[3]))).slice(0,2),[a,b]=ELKr(L[0])>ELKr(L[1])?L:[L[1],L[0]],f=x=>so(lam(ELK(x),1));return{q:`Năng lượng liên kết của hạt nhân ${kh(L[0])} là ${f(L[0])} MeV, của hạt nhân ${kh(L[1])} là ${f(L[1])} MeV. Kết luận nào sau đây đúng?`,a:`Hạt nhân ${kh(a)} bền vững hơn hạt nhân ${kh(b)}.`,w:[`Hạt nhân ${kh(b)} bền vững hơn hạt nhân ${kh(a)}.`,'Hai hạt nhân bền vững như nhau.','Không so sánh được mức độ bền vững vì chưa biết khối lượng hạt nhân.'],s:`Năng lượng liên kết riêng: ${kh(L[0])} khoảng ${so(lam(ELKr(L[0]),2))}, ${kh(L[1])} khoảng ${so(lam(ELKr(L[1]),2))} (MeV/nucleon).`}}]
});
DB(25,{
  d1:['VD',r=>{const n=r.pick([1,2,3]),m=r.pick([21,42,84]);return{d:`Polonium ${hn(210,84,'Po')} phóng xạ α và biến thành hạt nhân chì bền, chu kì bán rã 138 ngày. Ban đầu có ${m} g ${hn(210,84,'Po')} nguyên chất.`,i:[
    ['Hạt nhân chì tạo thành có 82 proton và 124 neutron.','Hạt nhân chì tạo thành có 82 proton và 206 neutron.',`${hn(210,84,'Po')} → ${HAT.a} + ${hn(206,82,'Pb')}; số neutron: 206 − 82 = 124.`],
    [`Sau ${138*n} ngày, khối lượng polonium còn lại là ${so(m/2**n)} g.`,`Sau ${138*n} ngày, khối lượng polonium còn lại là ${so(m/2**(n+1))} g.`,`t = ${nT(n)} nên m = ${m}/${2**n} = ${so(m/2**n)} g.`],
    [`Sau ${138*n} ngày, tỉ số giữa số hạt nhân chì và số hạt nhân polonium còn lại là ${2**n-1}.`,`Sau ${138*n} ngày, tỉ số giữa số hạt nhân chì và số hạt nhân polonium còn lại là ${2**n}.`,`2${sup(n)} − 1 = ${2**n-1}.`],
    ['Tổng khối lượng của hạt nhân chì và hạt α nhỏ hơn khối lượng của hạt nhân polonium.','Tổng khối lượng của hạt nhân chì và hạt α bằng khối lượng của hạt nhân polonium.','Phóng xạ toả năng lượng nên khối lượng giảm.']]}}],
  d2:['VD',r=>{const [t,M,d]=r.pick(PUE),e=lam(d*931.5,1);return{d:`Cho phản ứng ${t}. Khối lượng các hạt tính bằng amu: ${klM(M)}. Lấy ${cAMU}.`,i:[
    ['Tổng số proton trước và sau phản ứng bằng nhau.','Tổng số proton sau phản ứng lớn hơn trước phản ứng.','Bảo toàn điện tích.'],
    [`Độ giảm khối lượng của phản ứng là ${so(d)} amu.`,`Độ giảm khối lượng của phản ứng là ${so(lam(d*2,4))} amu.`,`${so(lam(M[0][1]+M[1][1],4))} − ${so(lam(M[2][1]+M[3][1],4))} = ${so(d)} amu.`],
    ['Đây là phản ứng toả năng lượng.','Đây là phản ứng thu năng lượng.','Tổng khối lượng các hạt sau phản ứng nhỏ hơn trước phản ứng.'],
    [`Độ lớn năng lượng của mỗi phản ứng khoảng ${so(e)} MeV.`,`Độ lớn năng lượng của mỗi phản ứng khoảng ${so(lam(e*1.5,1))} MeV.`,`${so(d)}·931,5 ≈ ${so(e)} MeV.`]]}}]
});
TA(25,{
  t1:['VD',r=>{const [a,b,x,y]=r.pick(CHUOI);return{d:`Hạt nhân ${hn(...a)} sau một chuỗi phóng xạ α và β⁻ biến đổi thành hạt nhân ${hn(...b)}.`,p:[
    ['Tính số lần phóng xạ α.',[[`Bảo toàn số nucleon: ${a[0]} = ${b[0]} + 4x`,.25],[`x = ${x}`,.25]]],
    ['Tính số lần phóng xạ β⁻.',[[`Bảo toàn điện tích: ${a[1]} = ${b[1]} + 2x − y`,.25],[`y = ${b[1]} + ${2*x} − ${a[1]} = ${y}`,.25]]]]}}],
  t2:['VDC',r=>{const [k,n]=r.pick(TIS),m=r.pick([16.8,33.6,67.2]);return{d:`Polonium ${hn(210,84,'Po')} phóng xạ α biến thành chì ${hn(206,82,'Pb')} với chu kì bán rã 138 ngày. Ban đầu có ${so(m)} g ${hn(210,84,'Po')} nguyên chất.`,p:[
    [`Sau bao lâu thì tỉ số giữa số hạt nhân chì và số hạt nhân polonium là ${k}?`,[[`2${sup('t/T')} − 1 = ${k} nên 2${sup('t/T')} = ${k+1}`,.25],[`t = ${nT(n)} = ${138*n} ngày`,.25]]],
    ['Tính khối lượng chì tạo thành khi đó.',[[`Khối lượng polonium đã phân rã: ${so(m)}(1 − 1/${k+1}) = ${so(m*(1-1/(k+1)))} g`,.25],[`Khối lượng chì: ${so(m*(1-1/(k+1)))}·206/210 ≈ ${so(lam(m*(1-1/(k+1))*206/210,2))} g`,.25]]]]}}]
});
