/* ================================================================
   Hoá học 10 – Chương 1. Cấu tạo nguyên tử (Bài 1 – 3), Chương 2. Bảng tuần hoàn (Bài 5 – 8), SGK Kết nối tri thức
   ================================================================ */
LY_G=10;
{
const iso=(z,a,t)=>`${sup(a)}${sub(z)}${t||KH[z]}`;
/* ---------------- Bài 1. Thành phần của nguyên tử ---------------- */
const P1=[
  ['Hạt nhân nguyên tử nằm ở tâm và mang điện tích dương.','Hạt nhân nguyên tử nằm ở tâm và mang điện tích âm.','Hạt nhân chứa proton mang điện tích dương và neutron không mang điện.'],
  ['Vỏ nguyên tử được tạo nên bởi các hạt electron.','Vỏ nguyên tử được tạo nên bởi các hạt proton và electron.','Proton nằm trong hạt nhân, vỏ nguyên tử chỉ chứa electron.'],
  ['Khối lượng nguyên tử tập trung hầu hết ở hạt nhân.','Khối lượng nguyên tử tập trung hầu hết ở lớp vỏ electron.','Khối lượng electron rất nhỏ so với khối lượng proton, neutron.'],
  ['Trong nguyên tử, số hạt proton bằng số hạt electron.','Trong nguyên tử, số hạt proton luôn bằng số hạt neutron.','Nguyên tử trung hoà về điện nên số proton bằng số electron; số neutron có thể khác số proton.'],
  ['Kích thước hạt nhân rất nhỏ so với kích thước nguyên tử.','Kích thước hạt nhân xấp xỉ kích thước nguyên tử.','Đường kính nguyên tử lớn gấp khoảng 10⁴ đến 10⁵ lần đường kính hạt nhân.'],
  ['Khối lượng của proton và neutron xấp xỉ bằng nhau.','Khối lượng của proton và electron xấp xỉ bằng nhau.','Proton, neutron đều nặng khoảng 1 amu; electron nặng khoảng 0,00055 amu.'],
  ['Hạt neutron không mang điện.','Hạt neutron mang điện tích âm.','Neutron trung hoà về điện.'],
  ['Nguyên tử có cấu tạo rỗng.','Nguyên tử là khối đặc, không có khoảng trống.','Hạt nhân rất nhỏ, phần lớn thể tích nguyên tử là khoảng trống.']];
LT(1,'tp','NB','thành phần và cấu tạo của nguyên tử',P1);
DEM(1,'dem','TH','thành phần và cấu tạo của nguyên tử',P1);
CH(1,{
  hat:['NB',[
    ['Hạt mang điện tích âm trong nguyên tử là','electron.',['proton.','neutron.','hạt nhân.'],'Electron mang điện tích −1 (điện tích đơn vị).'],
    ['Hạt mang điện trong hạt nhân nguyên tử là','proton.',['electron.','neutron.','electron và neutron.'],'Hạt nhân gồm proton (điện tích dương) và neutron (không mang điện).'],
    ['Hạt không mang điện trong nguyên tử là','neutron.',['proton.','electron.','proton và electron.'],'Neutron không mang điện.'],
    ['Hầu hết hạt nhân nguyên tử được cấu tạo từ các hạt','proton và neutron.',['proton và electron.','neutron và electron.','proton, neutron và electron.'],'Electron nằm ở vỏ nguyên tử.']]],
  tn:['TH',[
    ['Trong thí nghiệm của Thomson, tia âm cực bị lệch về phía cực dương của điện trường. Điều này chứng tỏ tia âm cực gồm các hạt','mang điện tích âm.',['mang điện tích dương.','không mang điện.','có khối lượng lớn hơn nguyên tử.'],'Hạt mang điện tích âm bị hút về phía cực dương; đó là các electron.'],
    ['Trong thí nghiệm của Rutherford, hầu hết các hạt α xuyên thẳng qua lá vàng mỏng. Kết quả này chứng tỏ','nguyên tử có cấu tạo rỗng.',['nguyên tử là khối đặc.','hạt nhân mang điện tích âm.','electron nặng hơn hạt α.'],'Phần lớn không gian trong nguyên tử là khoảng trống nên hạt α đi qua mà không bị lệch.'],
    ['Trong thí nghiệm của Rutherford, một số rất ít hạt α bị bật ngược lại khi gặp lá vàng mỏng. Kết quả này chứng tỏ trong nguyên tử có','hạt nhân rất nhỏ, mang điện tích dương, tập trung hầu hết khối lượng.',['các electron có khối lượng rất lớn.','lớp vỏ mang điện tích dương.','các neutron phân bố đều trong toàn nguyên tử.'],'Hạt α (điện tích dương) bị đẩy mạnh khi đi thẳng vào hạt nhân tích điện dương, có khối lượng lớn.']]]
});
const HAT=[[6,6],[7,7],[8,8],[9,10],[11,12],[12,12],[13,14],[15,16],[16,16],[17,18],[17,20],[18,22],[19,20],[20,20],[26,30],[29,34],[29,36],[30,35]];
BT(1,{
  tong:['TH',r=>{const [z,n]=r.pick(HAT);return{d:`Nguyên tử ${TENNT[KH[z]]} có ${z} proton và ${n} neutron trong hạt nhân.`,h:'tổng số hạt proton, neutron, electron của nguyên tử này',a:2*z+n,u:'hạt',w:[z+n,2*n+z+1,2*(z+n)],s:`Số electron = số proton = ${z}. Tổng số hạt: ${z} + ${n} + ${z} = ${2*z+n}.`}}],
  zn:['VD',r=>{const [z,n]=r.pick(HAT),S=2*z+n,D=2*z-n;return{d:`Tổng số hạt proton, neutron, electron trong nguyên tử X là ${S}, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là ${D}.`,h:'số proton của nguyên tử X',a:z,u:'',w:[n===z?z+2:n,2*z,z+1,z-1],s:`2Z + N = ${S} và 2Z − N = ${D} nên 4Z = ${S+D}, Z = ${z}, N = ${n}.`}}],
  nhan:['VD',r=>{const [z,n]=r.pick(HAT.filter(([z,n])=>z!==n)),S=2*z+n;return{d:`Tổng số hạt proton, neutron, electron trong nguyên tử Y là ${S}, trong hạt nhân có số neutron nhiều hơn số proton là ${n-z}.`,h:'số neutron của nguyên tử Y',a:n,u:'',w:[z,n+1,2*z,z+n],s:`2Z + N = ${S} và N − Z = ${n-z} nên 3Z = ${S-(n-z)}, Z = ${z}, N = ${n}.`}}],
  me:['VDC',r=>{const [z,n]=r.pick([[6,6],[8,8],[12,12],[16,16],[20,20],[11,12],[13,14]]),a=lam((z+n)/(z*.00055)/1000,1);return{d:`Cho khối lượng của proton và neutron đều xấp xỉ 1 amu, của electron là 0,00055 amu. Xét nguyên tử có ${z} proton, ${n} neutron.`,h:'tỉ số giữa khối lượng hạt nhân và tổng khối lượng các electron (theo đơn vị nghìn lần)',a:(z+n)/(z*.00055)/1000,tr:1,u:'',w:[a/2,a*2,a+1.5],s:`Khối lượng hạt nhân: ${z+n} amu; khối lượng ${z} electron: ${z}·0,00055 = ${so(z*.00055)} amu. Tỉ số ≈ ${so(a)} nghìn lần: khối lượng nguyên tử tập trung ở hạt nhân.`}}]
});
BT(1,{
  phong:['TH',r=>{const k=r.pick([1,2,3,4,5,6,8]),d=r.pick([1,2,3,4,5]);return{d:`Coi đường kính nguyên tử lớn gấp 10 000 lần đường kính hạt nhân. Nếu phóng đại hạt nhân thành quả cầu có đường kính ${so(k*d)} cm`,nq:'thì nguyên tử là quả cầu có đường kính là',h:'thì đường kính (tính theo mét) của nguyên tử khi đó',a:k*d*100,u:'m',w:[k*d*10,k*d*1000,k*d],s:`${so(k*d)}·10 000 = ${so(k*d*10000)} cm = ${so(k*d*100)} m.`}},'nlc'],
  dt:['NB',r=>{const z=r.pick([3,6,7,8,9,11,12,13,15,16,17,19,20,26,29]);return{d:`Một nguyên tử có ${z} electron ở lớp vỏ.`,h:'số đơn vị điện tích hạt nhân của nguyên tử này',a:z,u:'',w:[2*z,z+2,z-1],s:`Nguyên tử trung hoà về điện: số proton = số electron = ${z}, điện tích hạt nhân là +${z}.`}}]
});
DB(1,{
  ds:['TH',r=>{const [z,n]=r.pick(HAT.filter(([z,n])=>n!==z));return{d:`Nguyên tử X có ${z} proton và ${n} neutron trong hạt nhân.`,i:[
    [`Lớp vỏ nguyên tử X có ${z} electron.`,`Lớp vỏ nguyên tử X có ${n} electron.`,`Số electron = số proton = ${z}.`],
    [`Điện tích hạt nhân của X là +${z}.`,`Điện tích hạt nhân của X là +${z+n}.`,`Chỉ proton mang điện nên điện tích hạt nhân là +${z}.`],
    [`Khối lượng nguyên tử X xấp xỉ ${z+n} amu.`,`Khối lượng nguyên tử X xấp xỉ ${2*z+n} amu.`,`m ≈ ${z}·1 + ${n}·1 = ${z+n} amu; khối lượng electron không đáng kể.`],
    [`Trong nguyên tử X, số hạt mang điện nhiều hơn số hạt không mang điện là ${2*z-n}.`,`Trong nguyên tử X, số hạt mang điện nhiều hơn số hạt không mang điện là ${Math.abs(n-z)||z}.`,`Hạt mang điện: 2·${z} = ${2*z}; không mang điện: ${n}. Hiệu là ${2*z-n}.`]]}}]
});
TA(1,{
  t1:['TH',r=>{const [z,n]=r.pick(HAT);return{d:`Tổng số hạt proton, neutron, electron trong nguyên tử X là ${2*z+n}, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là ${2*z-n}.`,p:[
    ['Lập hệ phương trình và tính số proton, số neutron của X.',[['2Z + N = '+(2*z+n)+'; 2Z − N = '+(2*z-n),.25],[`Z = ${z}; N = ${n}`,.25]]],
    ['Tính khối lượng gần đúng của nguyên tử X theo amu và giải thích vì sao có thể bỏ qua khối lượng của electron.',[[`m ≈ ${z} + ${n} = ${z+n} amu`,.25],['Khối lượng electron (0,00055 amu) rất nhỏ so với proton, neutron (≈ 1 amu)',.25]]]]}}],
  t2:['TH',r=>({d:'Trong thí nghiệm của Rutherford, khi bắn chùm hạt α (mang điện tích dương) vào lá vàng rất mỏng, người ta thấy: hầu hết hạt α đi thẳng; một số ít bị lệch hướng; một số rất ít bị bật ngược trở lại.',p:[
    ['Từ mỗi hiện tượng trên, rút ra kết luận gì về cấu tạo nguyên tử?',[['Hầu hết hạt α đi thẳng: nguyên tử có cấu tạo rỗng',.25],['Một số ít bị lệch: hạt nhân mang điện tích dương, đẩy hạt α',.25],['Rất ít hạt bật lại: hạt nhân rất nhỏ nhưng tập trung hầu hết khối lượng nguyên tử',.25]]],
    ['Vì sao electron trong nguyên tử vàng không làm lệch hướng hạt α?',[['Khối lượng electron rất nhỏ so với hạt α nên không đủ sức làm đổi hướng hạt α',.25]]]]})]
});
/* ---------------- Bài 2. Nguyên tố hoá học ---------------- */
const P2=[
  ['Nguyên tố hoá học là tập hợp các nguyên tử có cùng số đơn vị điện tích hạt nhân.','Nguyên tố hoá học là tập hợp các nguyên tử có cùng số khối.','Các nguyên tử cùng số proton thuộc cùng một nguyên tố.'],
  ['Số hiệu nguyên tử bằng số proton trong hạt nhân.','Số hiệu nguyên tử bằng tổng số proton và neutron.','Tổng số proton và neutron là số khối A.'],
  ['Số khối bằng tổng số proton và số neutron.','Số khối bằng tổng số proton, neutron và electron.','A = Z + N.'],
  ['Các đồng vị của một nguyên tố có cùng số proton, khác số neutron.','Các đồng vị của một nguyên tố có cùng số neutron, khác số proton.','Đồng vị: cùng Z, khác N nên khác A.'],
  ['Các đồng vị của cùng một nguyên tố có tính chất hoá học giống nhau.','Các đồng vị của cùng một nguyên tố có tính chất hoá học khác hẳn nhau.','Các đồng vị có cùng số electron, cùng cấu hình electron.'],
  ['Nguyên tử khối cho biết khối lượng nguyên tử nặng gấp bao nhiêu lần đơn vị khối lượng nguyên tử.','Nguyên tử khối là khối lượng nguyên tử tính bằng gam.','1 amu bằng 1/12 khối lượng một nguyên tử carbon-12.'],
  ['Hầu hết các nguyên tố trong tự nhiên là hỗn hợp của nhiều đồng vị.','Mỗi nguyên tố trong tự nhiên chỉ có một loại nguyên tử duy nhất.','Vì vậy nguyên tử khối ghi trong bảng tuần hoàn là giá trị trung bình.']];
LT(2,'kn','NB','nguyên tố hoá học, đồng vị, nguyên tử khối',P2);
DEM(2,'dem','TH','nguyên tố hoá học, đồng vị, nguyên tử khối',P2);
const DVI=[[8,16],[8,17],[8,18],[6,12],[6,13],[6,14],[7,14],[7,15],[17,35],[17,37],[11,23],[13,27],[12,24],[12,26],[19,39],[19,41],[18,40],[20,40],[26,56],[26,54],[29,63],[29,65],[30,66],[35,79],[35,81]];
NX(2,{
  kh:['NB',r=>{const [z,a]=r.pick(DVI.filter(([z,a])=>a!==2*z)),e=KH[z];return{q:`Nguyên tử ${TENNT[e]} có ${z} proton và ${a-z} neutron. Kí hiệu nguyên tử nào sau đây đúng?`,a:iso(z,a),w:[iso(a-z,a,e),iso(z,a-z,e),iso(z,a+z,e)],s:`Z = ${z}; A = ${z} + ${a-z} = ${a}. Kí hiệu: số khối ở trên, số hiệu nguyên tử ở dưới, bên trái kí hiệu nguyên tố.`}}],
  doc:['TH',r=>{const [z,a]=r.pick(DVI.filter(([z,a])=>a!==2*z));return{q:`Nguyên tử ${iso(z,a)} có`,a:`${z} proton, ${a-z} neutron, ${z} electron.`,w:[`${z} proton, ${a} neutron, ${z} electron.`,`${a-z} proton, ${z} neutron, ${a-z} electron.`,`${z} proton, ${a-z} neutron, ${a-z} electron.`],s:`Z = ${z} = số proton = số electron; N = ${a} − ${z} = ${a-z}.`}}],
  dv:['TH',r=>{const C=[[[8,16],[8,17]],[[8,16],[8,18]],[[17,35],[17,37]],[[6,12],[6,14]],[[29,63],[29,65]],[[1,1],[1,2]],[[19,39],[19,41]]],S=[[[6,14],[7,14]],[[18,40],[20,40]],[[26,56],[27,56]],[[7,15],[8,15]],[[19,40],[20,40]],[[8,16],[9,19]]];const f=p=>`${iso(...p[0],'X')} và ${iso(...p[1],'Y')}`,c=r.pick(C);return{q:'Cặp nguyên tử nào sau đây là đồng vị của cùng một nguyên tố?',a:f(c),w:r.shuffle(S).map(f),s:`Đồng vị có cùng số proton (chỉ số dưới Z = ${c[0][0]}), khác số khối.`}}]
});
/* [kí hiệu, Z, A1, A2, % A1, nguyên tử khối trung bình lấy khi tính] */
const DV2=[['Cl',17,35,37,75],['Cu',29,63,65,73],['Br',35,79,81,50.5],['B',5,10,11,20],['Ga',31,69,71,60],['Ag',47,107,109,52],['Li',3,6,7,7.5],['X',37,85,87,72]].map(x=>[...x,lam((x[2]*x[4]+x[3]*(100-x[4]))/100,3)]);
BT(2,{
  tb:['TH',r=>{const [e,z,a,b,p,m]=r.pick(DV2);return{d:`Trong tự nhiên, nguyên tố ${e} có hai đồng vị bền là ${iso(z,a,e)} (chiếm ${so(p)}% số nguyên tử) và ${iso(z,b,e)}.`,h:`nguyên tử khối trung bình của ${e}`,a:m,tr:2,u:'',w:[(a+b)/2,(a*(100-p)+b*p)/100,m+.5,m-.4],s:`<i>Ā</i> = (${a}·${so(p)} + ${b}·${so(100-p)})/100 ${gan(lam(m,2),m)?'=':'≈'} ${so(lam(m,2))}.`}}],
  pt:['VD',r=>{const [e,z,a,b,p,m]=r.pick(DV2);return{d:`Nguyên tố ${e} có nguyên tử khối trung bình là ${so(m)}, gồm hai đồng vị bền ${iso(z,a,e)} và ${iso(z,b,e)}.`,h:`phần trăm số nguyên tử của đồng vị ${iso(z,a,e)}`,a:p,u:'%',w:[100-p,p/2,p+10>100?p-3:p+10,p>12?p-10:p+4],s:`Gọi x là phần trăm số nguyên tử của ${iso(z,a,e)}: ${a}x + ${b}(100 − x) = ${so(m*100)} nên x = ${so(p)}%.`}}],
  a2:['VD',r=>{const [e,z,a,b,p,m]=r.pick(DV2);return{d:`Nguyên tố X có hai đồng vị bền. Đồng vị thứ nhất có số khối ${a}, chiếm ${so(p)}% số nguyên tử. Nguyên tử khối trung bình của X là ${so(m)}.`,h:'số khối của đồng vị thứ hai',a:b,u:'',w:[b+1,b-1,b+2,a-2],s:`${a}·${so(p)} + A₂·${so(100-p)} = 100·${so(m)} nên A₂ = ${b}.`}}],
  sk:['TH',r=>{const [z,a]=r.pick(DVI);return{d:`Nguyên tử X có tổng số hạt proton, neutron, electron là ${a+z}, số proton là ${z}.`,h:'số khối của X',a,u:'',w:[a+z,a-z===a?z:a-z,a+2,a-2],s:`N = ${a+z} − 2·${z} = ${a-z}; A = Z + N = ${a}.`}}],
  kl:['VDC',r=>{const [M,t,p]=r.pick([[36.5,'HCl',1],[58.5,'NaCl',1],[74.5,'KCl',1],[111,'CaCl2',2],[95,'MgCl2',2]]),a=p*37*.25/M*100;return{d:`Trong tự nhiên, chlorine có hai đồng vị bền: ${iso(17,37)} chiếm 25% số nguyên tử, còn lại là ${iso(17,35)}. Biết nguyên tử khối trung bình của chlorine là 35,5; M(${t}) = ${so(M)}.`,h:`phần trăm khối lượng của ${iso(17,37)} trong ${t}`,a,tr:1,u:'%',w:[25,p*35.5/M*100,p*37/M*100,a/2],s:`1 mol ${t} có ${p} mol Cl, trong đó ${so(p*.25)} mol ${iso(17,37)}. Phần trăm khối lượng: ${so(p*.25)}·37/${so(M)}·100% ≈ ${so(lam(a,1))}%.`}}]
});
BT(2,{
  pho:['TH',r=>{const [e,z,a,b,p,m]=r.pick(DV2.filter(x=>x[0]!=='X'));return{d:`Phổ khối lượng của nguyên tố ${TENNT[e]||e} cho biết phần trăm số nguyên tử của các đồng vị như hình.${hinhCot([[a,p],[b,100-p]],'m/z','% số nguyên tử')}`,h:'nguyên tử khối trung bình của nguyên tố này',a:m,tr:1,u:'',w:[(a+b)/2,(a*(100-p)+b*p)/100,m+.8,m-.7],s:`<i>Ā</i> = (${a}·${so(p)} + ${b}·${so(100-p)})/100 ${gan(lam(m,1),m)?'=':'≈'} ${so(lam(m,1))}.`}}],
  ba:['VD',r=>{const [e,L]=r.pick([['Mg',[[24,79],[25,10],[26,11]]],['Si',[[28,92],[29,5],[30,3]]],['Ne',[[20,90],[21,1],[22,9]]],['Ar',[[36,1],[38,1],[40,98]]]]),m=L.reduce((s,[a,p])=>s+a*p,0)/100;return{d:`Trong tự nhiên, ${TENNT[e]} có ba đồng vị với số khối (phần trăm số nguyên tử) lần lượt là ${L.map(([a,p])=>`${a} (${p}%)`).join(', ')}.`,h:`nguyên tử khối trung bình của ${TENNT[e]}`,a:m,tr:2,u:'',w:[L[1][0],m+.4,m-.3,m+1],s:`<i>Ā</i> = (${L.map(([a,p])=>`${a}·${p}`).join(' + ')})/100 = ${so(m)}.`}}]
});
DB(2,{
  ds:['VD',r=>{const [e,z,a,b,p,m]=r.pick(DV2.filter(x=>x[0]!=='X'&&x[4]!==50.5));return{d:`Trong tự nhiên, nguyên tố ${e} (Z = ${z}) có hai đồng vị bền là ${iso(z,a,e)} (${so(p)}%) và ${iso(z,b,e)} (${so(100-p)}%).`,i:[
    [`Hạt nhân ${iso(z,b,e)} có ${b-z} neutron.`,`Hạt nhân ${iso(z,b,e)} có ${b} neutron.`,`N = ${b} − ${z} = ${b-z}.`],
    ['Hai đồng vị có cùng số electron.','Hai đồng vị có số electron khác nhau.',`Cả hai đều có ${z} proton nên có ${z} electron.`],
    [`Nguyên tử khối trung bình của ${e} gần ${p>50?a:b} hơn ${p>50?b:a}.`,`Nguyên tử khối trung bình của ${e} đúng bằng trung bình cộng của ${a} và ${b}.`,`Đồng vị số khối ${p>50?a:b} chiếm tỉ lệ lớn hơn.`],
    [`Nguyên tử khối trung bình của ${e} xấp xỉ ${so(lam(m,1))}.`,`Nguyên tử khối trung bình của ${e} xấp xỉ ${so(lam((a*(100-p)+b*p)/100,1))}.`,`(${a}·${so(p)} + ${b}·${so(100-p)})/100 ≈ ${so(lam(m,1))}.`]]}}]
});
TA(2,{
  t1:['VD',r=>{const [e,z,a,b,p,m]=r.pick(DV2.filter(x=>x[0]!=='X'));return{d:`Nguyên tố ${TENNT[e]||e} (kí hiệu ${e}, Z = ${z}) có hai đồng vị bền với số khối ${a} và ${b}. Nguyên tử khối trung bình là ${so(m)}.`,p:[
    ['Viết kí hiệu nguyên tử và cho biết số neutron của mỗi đồng vị.',[[`${iso(z,a,e)} có ${a-z} neutron`,.25],[`${iso(z,b,e)} có ${b-z} neutron`,.25]]],
    ['Tính phần trăm số nguyên tử mỗi đồng vị.',[[`${a}x + ${b}(100 − x) = ${so(100*m)}`,.25],[`x = ${so(p)}%; đồng vị còn lại chiếm ${so(100-p)}%`,.25]]]]}}],
  t2:['TH',r=>{const [z,a]=r.pick(DVI.filter(x=>x[1]!==2*x[0]));return{d:`Một nguyên tử có tổng số hạt proton, neutron, electron là ${a+z}, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là ${3*z-a}.`,p:[
    ['Tính số proton, số neutron, số khối.',[[`2Z + N = ${a+z}; 2Z − N = ${3*z-a}`,.25],[`Z = ${z}; N = ${a-z}; A = ${a}`,.25]]],
    ['Viết kí hiệu nguyên tử. Thế nào là đồng vị?',[[`${iso(z,a)}`,.25],['Đồng vị là những nguyên tử có cùng số proton nhưng khác số neutron',.25]]]]}}]
});
/* ---------------- Bài 3. Cấu trúc lớp vỏ electron nguyên tử ---------------- */
const P3=[
  ['Orbital nguyên tử là khu vực xung quanh hạt nhân có xác suất tìm thấy electron khoảng 90%.','Orbital nguyên tử là quỹ đạo tròn xác định mà electron chuyển động trên đó.','Theo mô hình hiện đại, electron không chuyển động theo quỹ đạo xác định.'],
  ['Orbital s có dạng hình cầu.','Orbital s có dạng hình số tám nổi.','Orbital p mới có dạng hình số tám nổi.'],
  ['Các electron thuộc cùng một phân lớp có mức năng lượng bằng nhau.','Các electron thuộc cùng một lớp luôn có mức năng lượng bằng nhau.','Electron cùng lớp có năng lượng gần bằng nhau; cùng phân lớp mới bằng nhau.'],
  ['Mỗi orbital chứa tối đa 2 electron có chiều tự quay ngược nhau.','Mỗi orbital chứa tối đa 2 electron có chiều tự quay cùng chiều.','Đây là nội dung nguyên lí Pauli.'],
  ['Phân lớp p có 3 orbital, chứa tối đa 6 electron.','Phân lớp p có 5 orbital, chứa tối đa 10 electron.','Số orbital: s 1, p 3, d 5, f 7; mỗi orbital chứa tối đa 2 electron.'],
  ['Lớp thứ n (n ≤ 4) có n² orbital.','Lớp thứ n (n ≤ 4) có 2n orbital.','Số orbital của lớp n là n², số electron tối đa là 2n².'],
  ['Electron ở lớp gần hạt nhân nhất có năng lượng thấp nhất.','Electron ở lớp xa hạt nhân nhất có năng lượng thấp nhất.','Lớp K (n = 1) liên kết với hạt nhân chặt chẽ nhất.'],
  ['Ở trạng thái cơ bản, electron chiếm lần lượt các orbital có mức năng lượng từ thấp đến cao.','Ở trạng thái cơ bản, electron chiếm lần lượt các orbital có mức năng lượng từ cao đến thấp.','Đây là nguyên lí vững bền.']];
LT(3,'vo','TH','lớp vỏ electron nguyên tử',P3);
DEM(3,'dem','TH','lớp vỏ electron nguyên tử',P3);
const Z20=[5,6,7,8,9,11,12,13,14,15,16,17,19,20],PL_={s:[1,2],p:[3,6],d:[5,10],f:[7,14]},LK=['','K','L','M','N'];
NX(3,{
  ch:['NB',r=>{const z=r.pick(Z20),L=cauHinh(z),w=[];for(const d of [1,-1,2,-2,3])if(z+d>0)w.push(cfg(z+d));if(z===19||z===20)w.unshift(`1s^{2}2s^{2}2p^{6}3s^{2}3p^{6}3d^{${z-18}}`);return{q:`Cấu hình electron của nguyên tử ${TENNT[KH[z]]} (Z = ${z}) ở trạng thái cơ bản là`,a:cfg(z),w,s:`Nguyên tử có ${z} electron, điền theo thứ tự 1s, 2s, 2p, 3s, 3p, 4s,…: ${cfg(z)}.`}}],
  z:['NB',r=>{const z=r.pick(Z20);return{q:`Nguyên tử X có cấu hình electron ${cfg(z)}. Số hiệu nguyên tử của X là`,a:String(z),w:[String(z+1),String(z-1),String(eNgoai(z)===z?z+3:eNgoai(z)),String(z+2)],s:`Tổng số electron: ${cauHinh(z).map(x=>x[1]).join(' + ')} = ${z} = Z.`}}],
  tc:['TH',r=>{const [k,L]=r.pick([['kim loại',[11,12,13,19,20,3]],['phi kim',[7,8,9,15,16,17]],['khí hiếm',[10,18]]]),z=r.pick(L),O=[11,12,13,19,20,7,8,9,15,16,17,10,18];const loai=x=>[2,10,18].includes(x)?'khí hiếm':eNgoai(x)<=3?'kim loại':'phi kim';return{q:`Nguyên tử của nguyên tố nào có cấu hình electron sau đây là nguyên tố ${k}?`,a:cfg(z),w:r.shuffle(O.filter(x=>loai(x)!==k)).slice(0,3).map(cfg),s:`Lớp ngoài cùng có ${eNgoai(z)} electron nên là ${k} (1 – 3 electron: thường là kim loại; 5 – 7 electron: thường là phi kim; 8 electron: khí hiếm).`}}],
  tc36:['VD',r=>{const z=r.pick([21,22,23,25,26,27,28,30]),L=cauHinh(z);const sai1=cfgS(L.filter(x=>x[0]!=='4s').map(([t,n])=>[t,t==='3d'?n+2:n])),sai2=cfgS(L.map(([t,n])=>[t,t==='3d'?n+1:t==='4s'?1:n]));return{q:`Cấu hình electron của nguyên tử có Z = ${z} ở trạng thái cơ bản là`,a:cfg(z),w:[sai1,sai2,cfg(z+(z===28?-1:1)),cfg(z-1)],s:`Thứ tự năng lượng: …3p < 4s < 3d. Điền 2 electron vào 4s, ${z-20} electron vào 3d rồi viết lại theo lớp: ${cfg(z)}.`}}],
  ao:['TH',r=>{const [n,k]=r.pick([[2,'p²'],[3,'p³'],[4,'p⁴']]),D={2:[1,1,0],3:[1,1,1],4:[2,1,1]}[n],S={2:[[2,0,0],[-2,0,0]],3:[[2,1,0],[-2,1,0]],4:[[2,2,0],[-2,1,1]]}[n],h=a=>hinhAO([['2p',a]]);const them={2:[-2,1,0],3:[1,0,2],4:[1,2,-2]}[n];return{q:`Sự phân bố electron vào các orbital của phân lớp 2${k} ở trạng thái cơ bản là`,a:h(D),w:[h(S[0]),h(S[1]),h(them)],s:'Theo quy tắc Hund, electron phân bố sao cho số electron độc thân là tối đa và có chiều tự quay giống nhau; theo nguyên lí Pauli, hai electron trong cùng orbital có chiều tự quay ngược nhau.'}}]
});
CH(3,{
  pl:['NB',[
    ['Số electron tối đa trong phân lớp d là','10.',['6.','2.','14.'],'Phân lớp d có 5 orbital, mỗi orbital chứa tối đa 2 electron.'],
    ['Số electron tối đa trong phân lớp p là','6.',['10.','2.','8.'],'Phân lớp p có 3 orbital.'],
    ['Số orbital trong phân lớp f là','7.',['5.','3.','14.'],'Số orbital: s 1, p 3, d 5, f 7.'],
    ['Lớp M (n = 3) có số phân lớp là','3.',['2.','4.','9.'],'Lớp M gồm các phân lớp 3s, 3p, 3d.'],
    ['Lớp electron có năng lượng thấp nhất là','lớp K.',['lớp L.','lớp M.','lớp N.'],'Lớp K gần hạt nhân nhất.'],
    ['Lớp L (n = 2) gồm các phân lớp','2s, 2p.',['2s, 2p, 2d.','2s.','2p, 2d.'],'Lớp thứ n có n phân lớp (n ≤ 4).']]],
  nl:['NB',[
    ['Thứ tự mức năng lượng nào sau đây đúng?','1s < 2s < 2p < 3s < 3p < 4s < 3d',['1s < 2s < 2p < 3s < 3p < 3d < 4s','1s < 2s < 3s < 2p < 3p < 4s < 3d','1s < 2p < 2s < 3s < 3p < 4s < 3d'],'Phân lớp 4s có mức năng lượng thấp hơn 3d.'],
    ['Quy tắc Hund được phát biểu: trong cùng một phân lớp, electron phân bố trên các orbital sao cho','số electron độc thân là tối đa và có chiều tự quay giống nhau.',['số electron độc thân là tối thiểu.','mỗi orbital đều có đủ 2 electron.','các electron có mức năng lượng khác nhau.'],'Ví dụ N (2p³) có 3 electron độc thân.'],
    ['Theo mô hình hiện đại, electron chuyển động xung quanh hạt nhân','rất nhanh, không theo quỹ đạo xác định.',['theo quỹ đạo tròn xác định.','theo quỹ đạo hình bầu dục xác định.','rất chậm, theo quỹ đạo xác định.'],'Đây là điểm khác với mô hình Rutherford – Bohr.']]]
});
const dt=z=>cauHinh(z).reduce((a,[t,n])=>{const m=PL_[t[1]][0];return a+(n<=m?n:2*m-n)},0);
BT(3,{
  sp:['TH',r=>{const z=r.pick(Z20),a=cauHinh(z).filter(x=>x[0][1]==='p').reduce((s,x)=>s+x[1],0);return{d:`Nguyên tử ${TENNT[KH[z]]} có Z = ${z}.`,h:'số electron thuộc các phân lớp p của nguyên tử này ở trạng thái cơ bản',a,u:'',w:[a+1,a-1,a+2,z-a],s:`Cấu hình electron: ${cfg(z)}. Số electron p: ${a}.`}}],
  dt:['TH',r=>{const z=r.pick([5,6,7,8,9,13,14,15,16,17,22,23,25,26,27,28,24]),a=dt(z);return{d:`Nguyên tử ${TENNT[KH[z]]||'nguyên tố '+KH[z]} có Z = ${z}.`,h:'số electron độc thân của nguyên tử này ở trạng thái cơ bản',a,u:'',am:true,w:[a+1,a+2,a-1>0?a-1:a+3,a+4],s:`Cấu hình electron: ${cfg(z)}. Phân bố vào orbital theo quy tắc Hund: có ${a} electron độc thân.`}}],
  lop:['NB',r=>{const z=r.pick(Z20),n=chuKi(z),a=eNgoai(z);return{d:`Nguyên tử X có cấu hình electron ${cfg(z)}.`,h:'số electron ở lớp ngoài cùng của X',a,u:'',w:[a+1,a+2,n+3===a?a+3:n+3,cauHinh(z).slice(-1)[0][1]===a?a+4:cauHinh(z).slice(-1)[0][1]],s:`Lớp ngoài cùng là lớp n = ${n}, có ${a} electron.`}}],
  tim:['VD',r=>{const [pp,z]=r.pick([[7,13],[8,14],[9,15],[10,16],[11,17]]);return{d:`Nguyên tử X có tổng số electron ở các phân lớp p là ${pp}.`,h:'số hiệu nguyên tử của X',a:z,u:'',w:[z-2,pp+4,z+1,z-1],s:`2p⁶ và 3p${sup(pp-6)}: cấu hình ${cfg(z)}, Z = ${z}.`}}],
  bh:['VDC',r=>{const [z,n]=r.pick([[11,12],[13,14],[17,18],[19,20],[16,16],[12,12],[15,16]]),S=2*z+n;return{d:`Nguyên tử X có tổng số hạt proton, neutron, electron là ${S}, trong đó số hạt mang điện gấp ${gan(2*z/n,lam(2*z/n,3))?'':'khoảng '}${so(lam(2*z/n,3))} lần số hạt không mang điện.`,h:'số electron ở phân lớp có mức năng lượng cao nhất của X',a:(z===19?1:cauHinh(z).slice(-1)[0][1]),u:'',w:[eNgoai(z)+1,cauHinh(z).slice(-1)[0][1]+2,z,4],s:`2Z + N = ${S} và 2Z ≈ ${so(lam(2*z/n,3))}N nên N = ${n}, Z = ${z}. Cấu hình electron: ${cfg(z)}; phân lớp có năng lượng cao nhất ${cauHinh(z).slice(-1)[0][0]} có ${cauHinh(z).slice(-1)[0][1]} electron.`}}]
});
DB(3,{
  ds:['TH',r=>{const z=r.pick([7,8,9,11,12,13,15,16,17,19]),n=eNgoai(z),kl=n<=3;return{d:`Nguyên tử X có cấu hình electron ${cfg(z)}.`,i:[
    [`Hạt nhân nguyên tử X có ${z} proton.`,`Hạt nhân nguyên tử X có ${z+2} proton.`,`Số proton = số electron = ${z}.`],
    [`X có ${chuKi(z)} lớp electron.`,`X có ${cauHinh(z).length} lớp electron.`,`Lớp ngoài cùng là n = ${chuKi(z)}; ${cauHinh(z).length} là số phân lớp.`],
    [`Nguyên tử X có ${dt(z)} electron độc thân.`,`Nguyên tử X có ${dt(z)===n?n+1:n} electron độc thân.`,`Phân bố theo quy tắc Hund: ${dt(z)} electron độc thân.`],
    [`X là nguyên tố ${kl?'kim loại':'phi kim'}.`,`X là nguyên tố ${kl?'phi kim':'kim loại'}.`,`Lớp ngoài cùng có ${n} electron.`]]}}]
});
DB(3,{
  hai:['TH',r=>{const [a,b]=r.pick([[11,8],[12,9],[19,17],[20,16],[13,7],[16,9],[15,6],[19,13]]),na=eNgoai(a),nb=eNgoai(b),p=z=>cauHinh(z).filter(x=>x[0][1]==='p').reduce((s,x)=>s+x[1],0),g=(m,x,y)=>`${m} của X và Y lần lượt là ${x} và ${y}.`,sai=(m,x,y)=>g(m,x===y?x+1:y,x);return{d:`Cho hai nguyên tử X (Z = ${a}) và Y (Z = ${b}).`,i:[
    [g('Số lớp electron',chuKi(a),chuKi(b)),sai('Số lớp electron',chuKi(a),chuKi(b)),`X: ${cfg(a)}; Y: ${cfg(b)}.`],
    [g('Số electron ở lớp ngoài cùng',na,nb),sai('Số electron ở lớp ngoài cùng',na,nb),`Lớp ngoài cùng của X là n = ${chuKi(a)}, của Y là n = ${chuKi(b)}.`],
    [g('Tổng số electron ở các phân lớp p',p(a),p(b)),sai('Tổng số electron ở các phân lớp p',p(a),p(b)),`X: ${cfg(a)}; Y: ${cfg(b)}.`],
    [g('Số electron độc thân',dt(a),dt(b)),sai('Số electron độc thân',dt(a),dt(b)),'Phân bố electron vào các ô orbital theo quy tắc Hund.']]}}]
});
TA(3,{
  t1:['TH',r=>{const [a,b]=r.pick([[11,17],[12,16],[13,8],[19,9],[20,15],[3,16]]);return{d:`Cho hai nguyên tử X (Z = ${a}) và Y (Z = ${b}).`,p:[
    ['Viết cấu hình electron nguyên tử của X và Y.',[[`X: ${cfg(a)}`,.25],[`Y: ${cfg(b)}`,.25]]],
    ['Cho biết X, Y là kim loại hay phi kim. Giải thích.',[[`X có ${eNgoai(a)} electron lớp ngoài cùng: kim loại`,.25],[`Y có ${eNgoai(b)} electron lớp ngoài cùng: phi kim`,.25]]]]}}],
  t2:['VD',r=>{const z=r.pick([6,7,8,14,15,16]),L=cauHinh(z),p=L.slice(-1)[0],o=n=>[0,1,2].map(i=>n>3?(i<n-3?2:1):i<n?1:0);return{d:`Nguyên tử ${TENNT[KH[z]]} có Z = ${z}.`,p:[
    ['Viết cấu hình electron và biểu diễn sự phân bố electron ở lớp ngoài cùng vào các orbital.',[[cfg(z),.25],[hinhAO([[L.slice(-2)[0][0],[2]],[p[0],o(p[1])]]),.25]]],
    ['Cho biết số electron độc thân và quy tắc đã dùng khi phân bố electron vào phân lớp p.',[[`Có ${dt(z)} electron độc thân`,.25],['Quy tắc Hund: số electron độc thân là tối đa và các electron này có chiều tự quay giống nhau',.25]]]]}}]
});
/* ---------------- Bài 5. Cấu tạo bảng tuần hoàn ---------------- */
const P5=[
  ['Các nguyên tố trong bảng tuần hoàn được xếp theo chiều tăng dần của điện tích hạt nhân.','Các nguyên tố trong bảng tuần hoàn hiện nay được xếp theo chiều tăng dần của khối lượng nguyên tử.','Mendeleev từng xếp theo khối lượng nguyên tử; bảng hiện nay xếp theo điện tích hạt nhân.'],
  ['Các nguyên tố có cùng số lớp electron được xếp vào một hàng.','Các nguyên tố có cùng số lớp electron được xếp vào một cột.','Hàng là chu kì: cùng số lớp electron.'],
  ['Các nguyên tố có số electron hoá trị như nhau được xếp vào một cột.','Các nguyên tố có số electron hoá trị như nhau được xếp vào một hàng.','Cột (nhóm): cùng số electron hoá trị (trừ một số ngoại lệ).'],
  ['Số thứ tự của ô nguyên tố bằng số hiệu nguyên tử.','Số thứ tự của ô nguyên tố bằng số khối.','Số thứ tự ô = Z = số proton = số electron.'],
  ['Bảng tuần hoàn có 7 chu kì, trong đó có 3 chu kì nhỏ.','Bảng tuần hoàn có 7 chu kì, trong đó có 4 chu kì nhỏ.','Chu kì 1, 2, 3 là chu kì nhỏ; chu kì 4, 5, 6, 7 là chu kì lớn.'],
  ['Bảng tuần hoàn có 8 nhóm A và 8 nhóm B.','Bảng tuần hoàn có 18 nhóm A.','Bảng có 18 cột: 8 nhóm A (8 cột) và 8 nhóm B (10 cột).'],
  ['Nhóm A gồm các nguyên tố s và nguyên tố p.','Nhóm A gồm các nguyên tố d và nguyên tố f.','Nhóm B gồm các nguyên tố d, f.'],
  ['Với nguyên tố nhóm A, số thứ tự nhóm bằng số electron lớp ngoài cùng.','Với nguyên tố nhóm A, số thứ tự nhóm bằng số lớp electron.','Số lớp electron cho biết số thứ tự chu kì (trừ He: 2 electron, nhóm VIIIA).']];
LT(5,'ct','NB','cấu tạo bảng tuần hoàn',P5);
DEM(5,'dem','TH','cấu tạo bảng tuần hoàn',P5);
const ZA=[3,4,5,6,7,8,9,11,12,13,14,15,16,17,19,20];
const vt=(z,c,n)=>`Chu kì ${c||chuKi(z)}, nhóm ${n||nhomA(z)}.`;
NX(5,{
  vt:['TH',r=>{const z=r.pick(ZA),c=chuKi(z),n=eNgoai(z);return{q:`Nguyên tử nguyên tố X có cấu hình electron ${cfg(z)}. Vị trí của X trong bảng tuần hoàn là`,a:vt(z),w:[vt(z,c,LAMA[n]+'B'),vt(z,c+1,LAMA[n]+'A'),vt(z,c,LAMA[n>=7?n-1:n+1]+'A')],s:`X có ${c} lớp electron → chu kì ${c}; ${n} electron hoá trị, nguyên tố ${n<=2?'s':'p'} → nhóm ${LAMA[n]}A.`}}],
  nguoc:['TH',r=>{const z=r.pick(ZA.filter(x=>x>4)),c=chuKi(z);const w=[z+1,z-1,z+8,z-8].filter(x=>x>1&&x<37);return{q:`Nguyên tố X ở chu kì ${c}, nhóm ${nhomA(z)} của bảng tuần hoàn. Cấu hình electron nguyên tử của X là`,a:cfg(z),w:w.map(cfg),s:`Chu kì ${c}: ${c} lớp electron; nhóm ${nhomA(z)}: ${eNgoai(z)} electron lớp ngoài cùng. Cấu hình: ${cfg(z)} (Z = ${z}).`}}],
  khoi:['TH',r=>{const K=[['s',[3,4,11,12,19,20]],['p',[5,6,7,8,9,13,14,15,16,17]],['d',[21,22,23,25,26,27,28,30]]],[k,L]=r.pick(K),z=r.pick(L);const o=K.filter(x=>x[0]!==k).flatMap(x=>r.shuffle(x[1]).slice(0,2));return{q:`Nguyên tố nào có cấu hình electron nguyên tử sau đây là nguyên tố ${k}?`,a:cfg(z),w:r.shuffle(o).map(cfg),s:`Electron cuối cùng (theo mức năng lượng) của nguyên tử có Z = ${z} điền vào phân lớp ${k}.`}}]
});
CH(5,{
  sl:['NB',[
    ['Số chu kì nhỏ trong bảng tuần hoàn là','3.',['4.','7.','2.'],'Chu kì nhỏ: 1, 2, 3.'],['Số chu kì trong bảng tuần hoàn là','7.',['8.','3.','18.'],'Bảng tuần hoàn có 7 chu kì.'],
    ['Chu kì 2 có số nguyên tố là','8.',['2.','18.','32.'],'Từ Li (Z = 3) đến Ne (Z = 10).'],['Chu kì 4 có số nguyên tố là','18.',['8.','32.','10.'],'Từ K (Z = 19) đến Kr (Z = 36).'],
    ['Số cột trong bảng tuần hoàn là','18.',['8.','16.','10.'],'8 cột nhóm A và 10 cột nhóm B.']]],
  nt:['NB',[
    ['Các nguyên tố trong cùng một nhóm A có đặc điểm chung là','có cùng số electron lớp ngoài cùng (trừ He).',['có cùng số lớp electron.','có cùng số khối.','có cùng số neutron.'],'Vì vậy chúng có tính chất hoá học gần giống nhau.'],
    ['Các nguyên tố trong cùng một chu kì có đặc điểm chung là','có cùng số lớp electron.',['có cùng số electron hoá trị.','có cùng số proton.','có tính chất hoá học giống nhau.'],'Số thứ tự chu kì bằng số lớp electron.'],
    ['Ô nguyên tố <b>không</b> cho biết trực tiếp','số neutron của mọi nguyên tử của nguyên tố.',['số hiệu nguyên tử.','kí hiệu nguyên tố.','nguyên tử khối trung bình.'],'Các đồng vị có số neutron khác nhau.']]]
});
BT(5,{
  ck:['NB',r=>{const z=r.pick(ZA),b=r.chance(.5);return b?{d:`Nguyên tử X có Z = ${z}.`,h:'số thứ tự chu kì của X trong bảng tuần hoàn',a:chuKi(z),u:'',w:[chuKi(z)+1,chuKi(z)+2,eNgoai(z)+1,chuKi(z)-1],s:`${cfg(z)}: ${chuKi(z)} lớp electron → chu kì ${chuKi(z)}.`}:{d:`Nguyên tử X có Z = ${z}, thuộc nhóm A.`,h:'số thứ tự nhóm (viết bằng số tự nhiên) của X',a:eNgoai(z),u:'',w:[eNgoai(z)+1,eNgoai(z)+2,eNgoai(z)-1,eNgoai(z)+3],s:`${cfg(z)}: ${eNgoai(z)} electron lớp ngoài cùng → nhóm ${nhomA(z)}.`}}],
  hai:['VD',r=>{const z=r.pick([5,6,7,8,12,13,14,15,16]);return{d:`Hai nguyên tố X và Y đứng kế tiếp nhau trong một chu kì của bảng tuần hoàn, tổng số proton trong hai hạt nhân là ${2*z+1}. Biết Z<sub>X</sub> < Z<sub>Y</sub>.`,h:'số hiệu nguyên tử của X',a:z,u:'',w:[z+1,z-1,z+2],s:`Z<sub>Y</sub> = Z<sub>X</sub> + 1 nên 2Z<sub>X</sub> + 1 = ${2*z+1}, Z<sub>X</sub> = ${z}.`}}],
  nh:['VDC',r=>{const z=r.pick([3,4,5,6,7,8,9]);return{d:`X và Y là hai nguyên tố thuộc cùng một nhóm A và ở hai chu kì 2, 3 kế tiếp nhau. Tổng số proton trong hai hạt nhân X và Y là ${2*z+8}.`,h:'số hiệu nguyên tử của nguyên tố ở chu kì 3',a:z+8,u:'',w:[z,z+9,z+4,z+7],s:`Hai nguyên tố cùng nhóm A ở chu kì 2 và 3 cách nhau 8 ô: Z + Z + 8 = ${2*z+8} nên Z = ${z}; nguyên tố ở chu kì 3 có Z = ${z+8}.`}}]
});
DB(5,{ds:['TH',r=>{const z=r.pick([7,8,9,12,13,15,16,17,20]),n=eNgoai(z);return{d:`Nguyên tố X ở ô số ${z} của bảng tuần hoàn.`,i:[
  [`X ở chu kì ${chuKi(z)}.`,`X ở chu kì ${chuKi(z)+1}.`,`${cfg(z)} có ${chuKi(z)} lớp electron.`],[`X ở nhóm ${LAMA[n]}A.`,`X ở nhóm ${LAMA[n]}B.`,`X có ${n} electron lớp ngoài cùng, thuộc nguyên tố ${n<3?'s':'p'}.`],
  [`Nguyên tử X có ${z} electron.`,`Nguyên tử X có ${z+n} electron.`,`Số thứ tự ô = Z = ${z}.`],[`Nguyên tố ở ô ${z+(z<=10?8:-8)} thuộc cùng nhóm A với X.`,`Nguyên tố ở ô ${z+1} thuộc cùng nhóm A với X.`,`Ô ${z+(z<=10?8:-8)} có cùng ${n} electron lớp ngoài cùng.`]]}}]});
TA(5,{t1:['TH',r=>{const z=r.pick([7,9,11,12,13,14,15,16,17,19,20]);return{d:`Nguyên tử của nguyên tố X có ${z} electron.`,p:[
  ['Viết cấu hình electron và xác định vị trí (ô, chu kì, nhóm) của X trong bảng tuần hoàn. Giải thích.',[[cfg(z),.25],[`Ô ${z}; chu kì ${chuKi(z)} vì có ${chuKi(z)} lớp electron`,.25],[`Nhóm ${nhomA(z)} vì có ${eNgoai(z)} electron lớp ngoài cùng`,.25]]],
  ['X là nguyên tố s, p hay d?',[[`Nguyên tố ${eNgoai(z)<=2?'s':'p'} vì electron cuối cùng điền vào phân lớp ${eNgoai(z)<=2?'s':'p'}`,.25]]]]}}]});
/* ---------------- Bài 6. Xu hướng biến đổi tính chất của nguyên tử ---------------- */
const P6=[
  ['Trong một chu kì, bán kính nguyên tử giảm dần theo chiều tăng của điện tích hạt nhân.','Trong một chu kì, bán kính nguyên tử tăng dần theo chiều tăng của điện tích hạt nhân.','Số lớp electron không đổi, lực hút của hạt nhân với electron ngoài cùng tăng nên bán kính giảm.'],
  ['Trong một nhóm A, bán kính nguyên tử tăng dần theo chiều tăng của điện tích hạt nhân.','Trong một nhóm A, bán kính nguyên tử giảm dần theo chiều tăng của điện tích hạt nhân.','Số lớp electron tăng nên bán kính tăng.'],
  ['Trong một chu kì, độ âm điện tăng dần theo chiều tăng của điện tích hạt nhân.','Trong một chu kì, độ âm điện giảm dần theo chiều tăng của điện tích hạt nhân.','Khả năng hút electron tăng dần từ trái sang phải.'],
  ['Trong một nhóm A, tính kim loại tăng dần theo chiều tăng của điện tích hạt nhân.','Trong một nhóm A, tính kim loại giảm dần theo chiều tăng của điện tích hạt nhân.','Bán kính tăng nhanh nên khả năng nhường electron tăng.'],
  ['Trong một chu kì, tính phi kim tăng dần từ trái sang phải (không xét khí hiếm).','Trong một chu kì, tính phi kim giảm dần từ trái sang phải (không xét khí hiếm).','Khả năng nhận electron tăng dần.'],
  ['Trong một nhóm A, năng lượng ion hoá thứ nhất có xu hướng giảm theo chiều tăng của điện tích hạt nhân.','Trong một nhóm A, năng lượng ion hoá thứ nhất có xu hướng tăng theo chiều tăng của điện tích hạt nhân.','Electron ngoài cùng càng xa hạt nhân càng dễ bị tách ra.'],
  ['Fluorine là nguyên tố có độ âm điện lớn nhất.','Chlorine là nguyên tố có độ âm điện lớn nhất.','Độ âm điện của F là 3,98; của Cl là 3,16.'],
  ['Nguyên tử có độ âm điện càng lớn thì càng dễ hút electron khi tạo liên kết hoá học.','Nguyên tử có độ âm điện càng lớn thì càng dễ nhường electron khi tạo liên kết hoá học.','Độ âm điện đặc trưng cho khả năng hút electron.']];
LT(6,'xh','TH','xu hướng biến đổi tính chất của nguyên tử các nguyên tố',P6);
DEM(6,'dem','TH','xu hướng biến đổi tính chất của nguyên tử các nguyên tố',P6);
const DAY={'chu kì 2':[3,4,5,6,7,8,9],'chu kì 3':[11,12,13,14,15,16,17],'nhóm IA':[3,11,19],'nhóm IIA':[4,12,20],'nhóm VIIA':[9,17,35]};
const sx=(L,s=' < ')=>L.map(z=>KH[z]).join(s);
NX(6,{
  sx:['TH',r=>{const k=r.pick(Object.keys(DAY)),nh=/nhóm/.test(k),L=r.shuffle(DAY[k]).slice(0,3).sort((a,b)=>a-b),[t,tang]=r.pick([['bán kính nguyên tử',nh],['độ âm điện',!nh],['tính kim loại',nh],['tính phi kim',!nh]]),D=tang?L:[...L].reverse(),w=[[...D].reverse(),[D[1],D[0],D[2]],[D[0],D[2],D[1]]];return{q:`Các nguyên tố ${ds(r.shuffle(L).map(z=>`${KH[z]} (Z = ${z})`),', ')} thuộc cùng ${k}. Dãy sắp xếp theo chiều tăng dần ${t} là`,a:sx(D,', ')+'.',w:w.map(x=>sx(x,', ')+'.'),s:`Trong một ${nh?'nhóm A':'chu kì'}, theo chiều tăng điện tích hạt nhân, ${t} ${tang?'tăng':'giảm'} dần.`}}],
  max:['TH',r=>{const L=r.shuffle(DAY[r.pick(['chu kì 2','chu kì 3'])]).slice(0,4).sort((a,b)=>a-b),b=r.chance(.5),[t,l]=r.pick([['bán kính nguyên tử',0],['độ âm điện',1],['tính kim loại',0]]),i=(l===1)===b?3:0;return{q:`Trong các nguyên tố ${ds(r.shuffle(L).map(z=>`${KH[z]} (Z = ${z})`),', ')}, nguyên tố có ${t} ${b?'lớn nhất':'nhỏ nhất'} là`.replace('tính kim loại lớn','tính kim loại mạnh').replace('tính kim loại nhỏ','tính kim loại yếu'),a:KH[L[i]]+'.',w:L.filter((_,j)=>j!==i).map(z=>KH[z]+'.'),s:`Các nguyên tố cùng chu kì; theo chiều tăng Z, bán kính và tính kim loại giảm, độ âm điện tăng.`}}],
  ne:['VD',r=>{const [L]=r.pick([[[12,20,19]],[[13,12,20]],[[9,17,16]],[[8,16,15]],[[7,15,14]],[[4,12,11]]]);return{q:`Cho các nguyên tố ${ds(r.shuffle(L).map(z=>`${KH[z]} (Z = ${z})`),', ')}. Dãy sắp xếp theo chiều tăng dần bán kính nguyên tử là`,a:sx(L,', ')+'.',w:[[L[2],L[1],L[0]],[L[1],L[0],L[2]],[L[0],L[2],L[1]]].map(x=>sx(x,', ')+'.'),s:`${KH[L[0]]} và ${KH[L[1]]} ${Math.abs(L[0]-L[1])===8?'cùng nhóm A':'cùng chu kì'}: ${KH[L[1]]} có bán kính lớn hơn. ${KH[L[1]]} và ${KH[L[2]]} cùng chu kì, ${KH[L[2]]} đứng trước nên bán kính lớn hơn.`}}]
});
CH(6,{
  kn:['NB',[
    ['Đại lượng đặc trưng cho khả năng hút electron của nguyên tử khi tạo thành liên kết hoá học là','độ âm điện.',['năng lượng ion hoá.','bán kính nguyên tử.','điện tích hạt nhân.'],'Định nghĩa độ âm điện.'],
    ['Năng lượng tối thiểu cần để tách electron thứ nhất ra khỏi nguyên tử ở thể khí, ở trạng thái cơ bản gọi là','năng lượng ion hoá thứ nhất.',['năng lượng liên kết.','độ âm điện.','nhiệt tạo thành.'],'Kí hiệu I₁, đơn vị kJ/mol.'],
    ['Nguyên nhân tính chất của các nguyên tố nhóm A biến đổi tuần hoàn là do sự biến đổi tuần hoàn của','cấu hình electron lớp ngoài cùng.',['khối lượng nguyên tử.','số lớp electron.','số neutron trong hạt nhân.'],'Số electron lớp ngoài cùng lặp lại từ 1 đến 8 sau mỗi chu kì.']]],
  tk:['NB',[
    ['Nguyên tố có tính phi kim mạnh nhất là','F.',['O.','Cl.','N.'],'Fluorine có độ âm điện lớn nhất.'],
    ['Trong các nguyên tố O, F, Cl, Se, nguyên tố có tính phi kim mạnh nhất là','F.',['O.','Cl.','Se.'],'F ở đầu nhóm VIIA, cuối chu kì 2.'],
    ['Trong các kim loại Li, Na, K, Rb, kim loại có tính kim loại mạnh nhất là','Rb.',['Li.','Na.','K.'],'Trong nhóm IA, tính kim loại tăng theo chiều tăng điện tích hạt nhân.'],
    ['Trong các nguyên tố Na, Mg, Al, Si, nguyên tố có độ âm điện nhỏ nhất là','Na.',['Mg.','Al.','Si.'],'Trong một chu kì, độ âm điện tăng từ trái sang phải.']]]
});
BT(6,{
  hd:['TH',r=>{const D={H:2.2,Na:.93,Mg:1.31,Al:1.61,N:3.04,O:3.44,F:3.98,S:2.58,Cl:3.16,Br:2.96,K:.82,Ca:1,C:2.55},[a,b]=r.pick([['Na','Cl'],['Mg','O'],['H','F'],['H','Cl'],['K','F'],['C','O'],['Ca','O'],['H','O'],['Al','F'],['N','H'],['Na','Br']]),v=Math.abs(D[a]-D[b]);return{d:`Độ âm điện của ${a} là ${so(D[a])}, của ${b} là ${so(D[b])}.`,h:`hiệu độ âm điện giữa hai nguyên tử ${a} và ${b} (lấy giá trị dương)`,a:v,u:'',w:[D[a]+D[b],v+.3,v+.6,v/2],s:`|${so(D[a])} − ${so(D[b])}| = ${so(v)}.`}}],
  dem:['VD',r=>{const z=r.pick([12,13,14,15,16]);return{d:`Xét các nguyên tố thuộc chu kì 3 có số hiệu nguyên tử từ 11 đến 17.`,h:`số nguyên tố có bán kính nguyên tử nhỏ hơn bán kính nguyên tử ${KH[z]} (Z = ${z})`,a:17-z,u:'',w:[z-11,17-z+1,7-(17-z)+1,6],s:`Trong chu kì, bán kính giảm theo chiều tăng Z nên các nguyên tố có Z từ ${z+1} đến 17 có bán kính nhỏ hơn: ${17-z} nguyên tố.`}}],
  ion:['VDC',r=>{const [z,I]=r.pick([[11,[496,4562,6910,9543]],[12,[738,1451,7733,10543]],[13,[578,1817,2745,11577]],[19,[419,3052,4420,5877]],[20,[590,1145,4912,6491]],[5,[801,2427,3660,25026]]]),n=eNgoai(z);return{d:`Bốn năng lượng ion hoá đầu tiên (kJ/mol) của nguyên tố X thuộc nhóm A lần lượt là ${I.map(so).join('; ')}.`,h:'số electron lớp ngoài cùng của nguyên tử X',a:n,u:'',w:[n+1,n+2,4,n===1?3:n-1],s:`Năng lượng ion hoá tăng đột ngột từ giá trị thứ ${n} (${so(I[n-1])}) sang giá trị thứ ${n+1} (${so(I[n])}), tức là electron thứ ${n+1} thuộc lớp bên trong. X có ${n} electron lớp ngoài cùng.`}}]
});
DB(6,{ds:['TH',r=>{const [a,b]=r.pick([[11,12],[12,13],[15,16],[16,17],[8,9],[6,7],[14,15]]);return{d:`Cho hai nguyên tố ${KH[a]} (Z = ${a}) và ${KH[b]} (Z = ${b}).`,i:[
  [`Hai nguyên tố thuộc cùng một chu kì.`,`Hai nguyên tố thuộc cùng một nhóm A.`,`Cả hai đều có ${chuKi(a)} lớp electron.`],[`Bán kính nguyên tử ${KH[a]} lớn hơn bán kính nguyên tử ${KH[b]}.`,`Bán kính nguyên tử ${KH[a]} nhỏ hơn bán kính nguyên tử ${KH[b]}.`,'Trong chu kì, bán kính giảm theo chiều tăng điện tích hạt nhân.'],
  [`Độ âm điện của ${KH[a]} nhỏ hơn độ âm điện của ${KH[b]}.`,`Độ âm điện của ${KH[a]} lớn hơn độ âm điện của ${KH[b]}.`,'Trong chu kì, độ âm điện tăng dần.'],[`Tính kim loại của ${KH[a]} mạnh hơn của ${KH[b]}.`,`Tính phi kim của ${KH[a]} mạnh hơn của ${KH[b]}.`,'Trong chu kì, tính kim loại giảm, tính phi kim tăng theo chiều tăng Z.']]}}]});
TA(6,{t1:['TH',r=>{const [L]=r.pick([[[11,12,13]],[[12,13,14]],[[15,16,17]],[[7,8,9]]]),[M]=r.pick([[[3,11,19]],[[4,12,20]],[[9,17,35]]]);return{d:'Dựa vào xu hướng biến đổi trong bảng tuần hoàn:',p:[
  [`Sắp xếp các nguyên tố ${ds(r.shuffle(L).map(z=>KH[z]),', ')} (cùng chu kì ${chuKi(L[0])}) theo chiều tăng dần độ âm điện. Giải thích.`,[[sx(L),.25],['Trong một chu kì, số lớp electron không đổi, điện tích hạt nhân tăng nên khả năng hút electron tăng',.25]]],
  [`Sắp xếp các nguyên tố ${ds(r.shuffle(M).map(z=>KH[z]),', ')} (cùng nhóm ${nhomA(M[1])}) theo chiều tăng dần bán kính nguyên tử. Giải thích.`,[[sx(M),.25],['Trong một nhóm A, số lớp electron tăng nên bán kính nguyên tử tăng',.25]]]]}}]});
/* ---------------- Bài 7. Oxide, hydroxide trong một chu kì ---------------- */
const OX=[['Na',1,'Na2O','NaOH'],['Mg',2,'MgO','Mg(OH)2'],['Al',3,'Al2O3','Al(OH)3'],['Si',4,'SiO2','H2SiO3'],['P',5,'P2O5','H3PO4'],['S',6,'SO3','H2SO4'],['Cl',7,'Cl2O7','HClO4']];
const P7=[
  ['Trong chu kì 3, hoá trị cao nhất với oxygen tăng dần từ I đến VII khi đi từ Na đến Cl.','Trong chu kì 3, hoá trị cao nhất với oxygen giảm dần từ VII đến I khi đi từ Na đến Cl.','Na₂O, MgO, Al₂O₃, SiO₂, P₂O₅, SO₃, Cl₂O₇.'],
  ['Trong một chu kì, tính base của oxide và hydroxide giảm dần theo chiều tăng điện tích hạt nhân.','Trong một chu kì, tính base của oxide và hydroxide tăng dần theo chiều tăng điện tích hạt nhân.','Đồng thời tính acid tăng dần.'],
  ['Al2O3 và Al(OH)3 có tính lưỡng tính.','Al2O3 và Al(OH)3 chỉ có tính base.','Chúng tác dụng được cả với dung dịch acid và dung dịch kiềm.'],
  ['HClO4 là acid rất mạnh.','HClO4 là acid yếu hơn H2SiO3.','H₂SiO₃ là acid yếu; tính acid tăng dần từ H₂SiO₃ đến HClO₄.'],
  ['NaOH là base mạnh hơn Mg(OH)2.','NaOH là base yếu hơn Mg(OH)2.','Tính base giảm dần: NaOH > Mg(OH)₂ > Al(OH)₃.'],
  ['P2O5 và SO3 là các acidic oxide.','P2O5 và SO3 là các basic oxide.','Oxide của phi kim, tan trong nước tạo thành acid.']];
LT(7,'od','TH','oxide và hydroxide của các nguyên tố chu kì 3',P7);
DEM(7,'dem','TH','oxide và hydroxide của các nguyên tố chu kì 3',P7);
PL(7,'bo','NB',{n:'Oxide',p:'là basic oxide',g:'Oxide của kim loại điển hình nhóm IA, IIA thường là basic oxide.'},['Na2O','MgO','K2O','CaO'],['SO3','P2O5','SiO2','Cl2O7','CO2','N2O5']);
PL(7,'ac','NB',{n:'Hydroxide',p:'có tính acid',g:'Hydroxide ứng với hoá trị cao nhất của phi kim có tính acid.'},['H2SO4','H3PO4','HClO4','HNO3','H2SiO3'],['NaOH','Mg(OH)2','KOH','Ca(OH)2']);
NX(7,{
  ct:['TH',r=>{const [n,t]=r.pick([['IA',1],['IIA',2],['IIIA',3],['IVA',4],['VA',5],['VIA',6],['VIIA',7]]),f=k=>k%2?`${I('R')}${k===1?sub(2)+'O':sub(2)+'O'+sub(k)}`:`${I('R')}O${k===2?'':sub(k/2)}`;return{q:`Nguyên tố ${I('R')} thuộc nhóm ${n}. Công thức oxide ứng với hoá trị cao nhất của ${I('R')} là`,a:f(t)+'.',w:[t+1,t-1,t+2,t-2,t-3,t+3].filter(k=>k>0&&k<8).map(k=>f(k)+'.'),s:`Hoá trị cao nhất với oxygen của nguyên tố nhóm ${n} là ${LAMA[t]}.`}}],
  sx:['TH',r=>{const a=r.pick([[0,1,2],[3,4,5],[4,5,6],[3,5,6]]),H=a.map(i=>OX[i][3]),ba=a[0]===0;return{q:`Dãy các hydroxide được sắp xếp theo chiều ${ba?'tính base giảm dần':'tính acid tăng dần'} là`,a:ds(H,', ')+'.',w:[[2,1,0],[1,0,2],[0,2,1]].map(p=>ds(p.map(i=>H[i]),', ')+'.'),s:`Theo chiều tăng điện tích hạt nhân trong chu kì 3 (${a.map(i=>OX[i][0]).join(', ')}), tính base giảm dần, tính acid tăng dần.`}}],
  mt:['VD',r=>{const z=r.pick([11,12,14,15,16,17]),o=OX.find(x=>x[0]===KH[z]),ba=z<14;return{q:`Nguyên tử nguyên tố X có cấu hình electron ${cfg(z)}. Hydroxide ứng với hoá trị cao nhất của X có công thức và tính chất là`,a:`${o[3]}, có tính ${ba?'base':'acid'}.`,w:[`${o[3]}, có tính ${ba?'acid':'base'}.`,...OX.filter(x=>x!==o&&x[0]!=='Al').slice(0,3).map((x,i)=>`${x[3]}, có tính ${i%2?'acid':'base'}.`)],s:`Z = ${z} là ${KH[z]}, nhóm ${nhomA(z)}, hoá trị cao nhất ${LAMA[eNgoai(z)]}.`}}]
});
CH(7,{tn:['TH',[
  ['Cho Na2O vào nước, nhúng giấy quỳ tím vào dung dịch thu được thì quỳ tím','chuyển màu xanh.',['chuyển màu đỏ.','không đổi màu.','mất màu.'],'Na2O + H2O -> 2NaOH, dung dịch có tính base mạnh.'],
  ['Cho P2O5 vào nước, nhúng giấy quỳ tím vào dung dịch thu được thì quỳ tím','chuyển màu đỏ.',['chuyển màu xanh.','không đổi màu.','mất màu.'],'P2O5 + 3H2O -> 2H3PO4, dung dịch có tính acid.'],
  ['Nhỏ từ từ dung dịch HNO3 vào dung dịch Na2CO3 thấy có khí thoát ra. Thí nghiệm này chứng tỏ','HNO3 có tính acid mạnh hơn H2CO3.',['HNO3 có tính acid yếu hơn H2CO3.','Na2CO3 có tính acid.','H2CO3 là acid mạnh.'],'Na2CO3 + 2HNO3 -> 2NaNO3 + CO2 + H2O: acid mạnh đẩy acid yếu ra khỏi muối.'],
  ['Trong các oxide Na2O, MgO, P2O5, oxide tan một phần trong nước tạo dung dịch làm quỳ tím chuyển màu xanh nhạt là','MgO.',['Na2O.','P2O5.','Na2O và P2O5.'],'Mg(OH)2 là base yếu, ít tan.']]]});
BT(7,{
  rh:['VD',r=>{const [e,m,n,h]=r.pick([['S',32,6,2],['N',14,5,3],['P',31,5,3],['Si',28,4,4],['C',12,4,4],['Se',79,6,2],['As',75,5,3]]),k=n%2?2:1,o=n%2?n:n/2,p=k*m/(k*m+16*o)*100;return{d:`Oxide ứng với hoá trị cao nhất của nguyên tố ${I('R')} có dạng ${n%2?`${I('R')}${sub(2)}O${sub(n)}`:`${I('R')}O${sub(n/2)}`}, trong đó ${I('R')} chiếm ${so(lam(p,2))}% về khối lượng.`,h:`nguyên tử khối (làm tròn đến hàng đơn vị) của ${I('R')}`,a:m,u:'',w:[m+3,m*2,m-2,m+16],s:`${k>1?k:''}R/(${k>1?k:''}R + ${16*o}) = ${so(lam(p,2))}% nên R ≈ ${m} (${e}).`}}],
  kl:['VDC',r=>{const [ox,M,cl,hs]=r.pick([['Na2O',62,'NaOH',2],['K2O',94,'KOH',2],['CaO',56,'Ca(OH)2',1],['BaO',153,'Ba(OH)2',1]]),n=r.pick([.05,.1,.15,.2]),V=r.pick([.2,.25,.5]),a=n*hs/V;return{d:`Hoà tan hoàn toàn ${so(n*M)} g ${ox} vào nước dư, thu được ${so(V*1000)} mL dung dịch.`,h:`nồng độ mol của ${cl} trong dung dịch`,a,u:'M',w:[n/V===a?2*a:n/V,a/4,a*V,a+.2],s:`n(${ox}) = ${so(n*M)}/${M} = ${so(n)} mol → n(${cl}) = ${so(n*hs)} mol; ${CM} = ${so(n*hs)}/${so(V)} = ${so(a)} M.`}}]
});
BT(7,{
  ht:['TH',r=>{const o=r.pick(OX);return{d:`Nguyên tố ${o[0]} thuộc chu kì 3, tạo oxide cao nhất ${o[2]}.`,h:`hoá trị (viết bằng số tự nhiên) của ${o[0]} trong oxide này`,a:o[1],u:'',w:[o[1]+1,o[1]-1,o[1]+2,8-o[1]],s:`Hoá trị cao nhất bằng số thứ tự nhóm: ${LAMA[o[1]]}.`}}]
});
DB(7,{ds:['TH',r=>{const [i,j]=r.pick([[0,1],[0,2],[1,5],[0,5],[1,4]]),a=OX[i],b=OX[j],pk=j>2;return{d:`X và Y là hai nguyên tố chu kì 3, thuộc nhóm ${LAMA[a[1]]}A và nhóm ${LAMA[b[1]]}A.`,i:[
  [`Oxide ứng với hoá trị cao nhất của X là ${a[2]}.`,`Oxide ứng với hoá trị cao nhất của X là ${b[2]}.`,`X là ${a[0]}, hoá trị cao nhất ${LAMA[a[1]]}.`],[`Hydroxide ứng với hoá trị cao nhất của Y là ${b[3]}.`,`Hydroxide ứng với hoá trị cao nhất của Y là ${a[3]}.`,`Y là ${b[0]}.`],
  [`Tính base của hydroxide của X mạnh hơn của Y.`,`Tính base của hydroxide của X yếu hơn của Y.`,'Tính base của hydroxide giảm dần theo chiều tăng điện tích hạt nhân.'],[pk?`Oxide của Y tan trong nước tạo dung dịch làm quỳ tím chuyển đỏ.`:`Độ âm điện của X nhỏ hơn của Y.`,pk?`Oxide của Y tan trong nước tạo dung dịch làm quỳ tím chuyển xanh.`:`Độ âm điện của X lớn hơn của Y.`,pk?`${b[2]} là acidic oxide.`:'Độ âm điện tăng dần trong chu kì.']]}}]});
TA(7,{t1:['TH',r=>{const [a,b]=r.pick([[0,5],[0,4],[1,5],[0,6]]),x=OX[a],y=OX[b],PT={0:'Na2O + H2O -> 2NaOH',1:'MgO + 2HCl -> MgCl2 + H2O',4:'P2O5 + 3H2O -> 2H3PO4',5:'SO3 + H2O -> H2SO4',6:'Cl2O7 + H2O -> 2HClO4'};return{d:`Cho hai nguyên tố ${x[0]} (nhóm ${LAMA[x[1]]}A) và ${y[0]} (nhóm ${LAMA[y[1]]}A) thuộc chu kì 3.`,p:[
  ['Viết công thức oxide, hydroxide ứng với hoá trị cao nhất của hai nguyên tố.',[[`${x[0]}: ${x[2]}, ${x[3]}`,.25],[`${y[0]}: ${y[2]}, ${y[3]}`,.25]]],
  [`Viết một phương trình hoá học thể hiện tính base của ${x[2]} và một phương trình hoá học thể hiện tính acid của ${y[2]}.`,[[PT[a],.25],[PT[b],.25]]]]}}]});
/* ---------------- Bài 8. Định luật tuần hoàn. Ý nghĩa của bảng tuần hoàn ---------------- */
const P8=[
  ['Tính chất của các nguyên tố và đơn chất biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân.','Tính chất của các nguyên tố và đơn chất biến đổi tuần hoàn theo chiều tăng của số neutron.','Nội dung định luật tuần hoàn.'],
  ['Biết vị trí của nguyên tố nhóm A trong bảng tuần hoàn có thể viết được cấu hình electron nguyên tử.','Biết vị trí của nguyên tố nhóm A trong bảng tuần hoàn vẫn không thể viết được cấu hình electron nguyên tử.','Chu kì cho số lớp, nhóm cho số electron lớp ngoài cùng.'],
  ['Nguyên tố nhóm IA (trừ hydrogen) là kim loại điển hình.','Nguyên tố nhóm IA (trừ hydrogen) là phi kim điển hình.','Chúng có 1 electron lớp ngoài cùng, dễ nhường.'],
  ['Nguyên tố nhóm VIIA có hoá trị cao nhất với oxygen là VII (trừ fluorine).','Nguyên tố nhóm VIIA có hoá trị cao nhất với oxygen là I.','Hoá trị cao nhất với oxygen bằng số thứ tự nhóm.'],
  ['Từ vị trí của nguyên tố có thể dự đoán tính acid, base của oxide và hydroxide tương ứng.','Từ vị trí của nguyên tố không thể dự đoán gì về oxide và hydroxide tương ứng.','Dựa vào quy luật biến đổi trong chu kì và nhóm.'],
  ['Thành phần và tính chất của các hợp chất cũng biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân.','Thành phần và tính chất của các hợp chất không biến đổi tuần hoàn.','Ví dụ thành phần oxide cao nhất lặp lại sau mỗi chu kì.']];
LT(8,'dl','NB','định luật tuần hoàn và ý nghĩa của bảng tuần hoàn',P8);
DEM(8,'dem','NB','định luật tuần hoàn và ý nghĩa của bảng tuần hoàn',P8);
const TT=z=>{const n=eNgoai(z);return[2,10,18].includes(z)?'khí hiếm':n<=3?'kim loại':'phi kim'};
NX(8,{
  dd:['TH',r=>{const z=r.pick([11,12,15,16,17,19,20]),kl=TT(z)==='kim loại',o=k=>k%2?`X${k===1?sub(2)+'O':sub(2)+'O'+sub(k)}`:`XO${k===2?'':sub(k/2)}`,n=eNgoai(z);return{q:`Nguyên tố X ở chu kì ${chuKi(z)}, nhóm ${nhomA(z)}. Nhận định nào sau đây đúng?`,a:`X là ${TT(z)}, oxide cao nhất là ${o(n)}.`,w:[`X là ${kl?'phi kim':'kim loại'}, oxide cao nhất là ${o(n)}.`,`X là ${TT(z)}, oxide cao nhất là ${o(n===7?6:n+1)}.`,`X là khí hiếm, không tạo oxide.`],s:`${cfg(z)}: ${n} electron lớp ngoài cùng → ${TT(z)}, hoá trị cao nhất với oxygen là ${LAMA[n]}.`}}],
  tcz:['VD',r=>{const [a,b,c]=r.pick([[11,12,19],[12,20,19],[11,13,19],[12,13,20]]),L=[a,b,c],o=z=>chuKi(z)*10-eNgoai(z),D=[...L].sort((x,y)=>o(x)-o(y));return{q:`Cho các nguyên tố X (Z = ${a}), Y (Z = ${b}), T (Z = ${c}). Thứ tự tăng dần tính kim loại là`,a:D.map(z=>'XYT'[L.indexOf(z)]).join(' < ')+'.',w:[[2,1,0],[1,0,2],[0,2,1],[1,2,0]].map(p=>p.map(i=>'XYT'[L.indexOf(D[i])]).join(' < ')+'.'),s:`X: ${cfg(a)}; Y: ${cfg(b)}; T: ${cfg(c)}. Trong chu kì tính kim loại giảm dần, trong nhóm A tính kim loại tăng dần theo chiều tăng Z.`}}]
});
CH(8,{ung:['TH',[
  ['Calcium ở ô 20, chu kì 4, nhóm IIA. Phát biểu nào sau đây về calcium đúng?','Hydroxide của calcium có tính base.',['Calcium là phi kim.','Nguyên tử calcium có 4 electron lớp ngoài cùng.','Oxide cao nhất của calcium là Ca2O.'],'Ca có cấu hình lớp ngoài cùng 4s², là kim loại, oxide CaO, hydroxide Ca(OH)₂.'],
  ['Selenium (Se) ở chu kì 4, nhóm VIA. Công thức hydroxide ứng với hoá trị cao nhất của selenium là','H2SeO4.',['Se(OH)2.','HSeO3.','H3SeO4.'],'Tương tự sulfur (H₂SO₄), cùng nhóm VIA.'],
  ['Gallium (Ga) ở chu kì 4, nhóm IIIA. Công thức oxide ứng với hoá trị cao nhất của gallium là','Ga2O3.',['GaO.','GaO2.','Ga2O5.'],'Hoá trị cao nhất là III.'],
  ['Nguyên tố X ở chu kì 3, nhóm VIIA. X có tính chất hoá học tương tự nguyên tố','Br (nhóm VIIA).',['S (nhóm VIA).','Ar (nhóm VIIIA).','P (nhóm VA).'],'Các nguyên tố cùng nhóm A có tính chất hoá học gần giống nhau.']]]});
BT(8,{
  pb:['TH',r=>{const c=r.pick([2,3]),n=r.int(1,7),z=(c===2?2:10)+n;return{d:`Nguyên tố X ở chu kì ${c}, nhóm ${LAMA[n]}A của bảng tuần hoàn.`,h:'số proton trong hạt nhân nguyên tử X',a:z,u:'',w:[z+8,z+1,z-1,n+c===z?z+2:n+c],s:`Cấu hình electron: ${cfg(z)} nên Z = ${z}.`}}],
  klo:['VD',r=>{const [k,M,h]=r.pick([['Mg',24,2],['Ca',40,2],['Ba',137,2]]),n=r.pick([.1,.15,.2,.25,.05]);return{d:`Cho ${so(n*M)} g kim loại M thuộc nhóm IIA tác dụng hết với dung dịch HCl dư, thu được ${so(lam(n*VM,4))} L khí H2 (điều kiện chuẩn, 1 mol khí chiếm 24,79 L).`,h:'nguyên tử khối của M',a:M,u:'',w:[M/2,M*2,M+16,M-1],s:`M + 2HCl → MCl₂ + H₂. n(H₂) = ${so(lam(n*VM,4))}/24,79 = ${so(n)} mol = n(M); M = ${so(n*M)}/${so(n)} = ${M} (${k}).`}}],
  haikl:['VDC',r=>{const [a,b,Ma,Mb]=r.pick([['Na','K',23,39],['Li','Na',7,23]]),x=r.pick([.1,.2]),y=r.pick([.1,.3]),m=x*Ma+y*Mb,V=lam((x+y)/2*VM,4);return{d:`Cho ${so(m)} g hỗn hợp hai kim loại nhóm IA thuộc hai chu kì liên tiếp tác dụng hết với nước dư, thu được ${so(V)} L khí H2 (điều kiện chuẩn, 1 mol khí chiếm 24,79 L).`,h:'khối lượng mol trung bình (g/mol) của hai kim loại',a:m/(x+y),tr:1,u:'',w:[m/(x+y)*2,m/(x+y)/2,(Ma+Mb)/2===m/(x+y)?Ma:(Ma+Mb)/2],s:`2M + 2H₂O → 2MOH + H₂. n(M) = 2·${so(V)}/24,79 = ${so(x+y)} mol; <i>M̄</i> = ${so(m)}/${so(x+y)} ${gan(lam(m/(x+y),1),m/(x+y))?'=':'≈'} ${so(lam(m/(x+y),1))}: hai kim loại là ${a} và ${b}.`}}]
});
DB(8,{ds:['TH',r=>{const z=r.pick([12,16,17,19,15]),n=eNgoai(z),kl=n<=3;return{d:`Nguyên tố X ở chu kì ${chuKi(z)}, nhóm ${nhomA(z)}.`,i:[
  [`Nguyên tử X có ${z} electron.`,`Nguyên tử X có ${z-2} electron.`,`Cấu hình ${cfg(z)}.`],[`X là ${kl?'kim loại':'phi kim'}.`,`X là ${kl?'phi kim':'kim loại'}.`,`Có ${n} electron lớp ngoài cùng.`],
  [`Hoá trị cao nhất của X với oxygen là ${LAMA[n]}.`,`Hoá trị cao nhất của X với oxygen là ${LAMA[chuKi(z)===n?n+1:chuKi(z)]}.`,'Bằng số thứ tự nhóm.'],[`Hydroxide ứng với hoá trị cao nhất của X có tính ${kl?'base':'acid'}.`,`Hydroxide ứng với hoá trị cao nhất của X có tính ${kl?'acid':'base'}.`,`X là ${kl?'kim loại':'phi kim'} hoạt động.`]]}}]});
TA(8,{t1:['VD',r=>{const z=r.pick([11,12,16,17,19,20]),n=eNgoai(z),O={11:['Na2O','NaOH','base'],12:['MgO','Mg(OH)2','base'],16:['SO3','H2SO4','acid'],17:['Cl2O7','HClO4','acid'],19:['K2O','KOH','base'],20:['CaO','Ca(OH)2','base']}[z];return{d:`Nguyên tố X ở chu kì ${chuKi(z)}, nhóm ${nhomA(z)} của bảng tuần hoàn.`,p:[
  ['Viết cấu hình electron nguyên tử của X, cho biết X là nguyên tố nào.',[[cfg(z),.25],[`Z = ${z}: ${TENNT[KH[z]]} (${KH[z]})`,.25]]],
  ['Viết công thức oxide, hydroxide ứng với hoá trị cao nhất của X và cho biết hydroxide đó có tính acid hay base.',[[`${O[0]}; ${O[1]}`,.25],[`Hydroxide có tính ${O[2]}`,.25]]]]}}]});
}
