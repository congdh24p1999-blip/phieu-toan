/* ================================================================
   Hoá học 10 – Chương 3. Liên kết hoá học (Bài 10 – 13), Chương 4. Phản ứng oxi hoá – khử (Bài 15), SGK Kết nối tri thức
   ================================================================ */
LY_G=10;
{
/* ---------------- Bài 10. Quy tắc octet ---------------- */
const P10=[
  ['Khi hình thành liên kết hoá học, các nguyên tử có xu hướng đạt cấu hình electron bền vững của khí hiếm.','Khi hình thành liên kết hoá học, các nguyên tử có xu hướng đạt cấu hình electron của kim loại kiềm.','Nội dung quy tắc octet.'],
  ['Nguyên tử có thể nhường, nhận hoặc góp chung electron để đạt cấu hình electron bền vững.','Nguyên tử chỉ có thể nhận thêm electron để đạt cấu hình electron bền vững.','Kim loại thường nhường, phi kim nhận hoặc góp chung electron.'],
  ['Nguyên tử khí hiếm (trừ He) có 8 electron ở lớp ngoài cùng.','Nguyên tử khí hiếm (trừ He) có 6 electron ở lớp ngoài cùng.','He có 2 electron; các khí hiếm khác có 8 electron lớp ngoài cùng.'],
  ['Phân tử được tạo thành bền vững hơn các nguyên tử riêng rẽ.','Phân tử được tạo thành kém bền vững hơn các nguyên tử riêng rẽ.','Liên kết hoá học là sự kết hợp giữa các nguyên tử tạo thành phân tử hay tinh thể bền vững hơn.'],
  ['Không phải mọi phân tử đều tuân theo quy tắc octet.','Mọi phân tử đều tuân theo quy tắc octet.','Ví dụ trong PCl₅, nguyên tử P có 10 electron lớp ngoài cùng; NO có số electron lẻ.'],
  ['Nguyên tử hydrogen cần thêm 1 electron để đạt cấu hình electron của helium.','Nguyên tử hydrogen cần thêm 7 electron để đạt cấu hình electron của helium.','H có 1 electron, He có 2 electron.']];
LT(10,'oc','NB','quy tắc octet và sự hình thành liên kết hoá học',P10);
DEM(10,'dem','NB','quy tắc octet và sự hình thành liên kết hoá học',P10);
const KL=[3,11,12,13,19,20],PK=[7,8,9,15,16,17];
NX(10,{
  xh:['NB',r=>{const kl=r.chance(.5),z=r.pick(kl?KL:PK),n=eNgoai(z),k=kl?n:8-n,h=kl?'nhường':'nhận',e=TENNT[KH[z]];return{q:`Để đạt cấu hình electron bền vững của khí hiếm gần nhất theo quy tắc octet, nguyên tử ${e} (Z = ${z}) có xu hướng`,a:`${h} ${k} electron.`,w:[`${kl?'nhận':'nhường'} ${k} electron.`,`${h} ${k+1} electron.`,`${h} ${k===1?3:k-1} electron.`,`${kl?'nhận':'nhường'} ${k+1} electron.`],s:`${cfg(z)}: có ${n} electron lớp ngoài cùng nên ${h} ${k} electron.`}}],
  kh:['TH',r=>{const z=r.pick([3,8,9,11,12,13,16,17,19,20]),n=eNgoai(z),t=n<=3?z-n:z+8-n,o=[2,10,18,36].filter(x=>x!==t);return{q:`Khi tạo thành ion theo quy tắc octet, nguyên tử ${KH[z]} (Z = ${z}) đạt cấu hình electron của khí hiếm`,a:`${KH[t]} (Z = ${t}).`,w:o.map(x=>`${KH[x]} (Z = ${x}).`),s:`${KH[z]} ${n<=3?`nhường ${n}`:`nhận ${8-n}`} electron, còn ${t} electron như ${KH[t]}.`}}]
});
CH(10,{
  vd:['TH',[
    ['Phân tử nào sau đây có nguyên tử trung tâm <b>không</b> thoả mãn quy tắc octet?','PCl5',['NH3','H2O','CCl4'],'Trong PCl₅, nguyên tử P có 5 cặp electron dùng chung, tức 10 electron lớp ngoài cùng.'],
    ['Phân tử nào sau đây có nguyên tử trung tâm <b>không</b> thoả mãn quy tắc octet?','BF3',['CO2','H2O','NH3'],'Trong BF₃, nguyên tử B chỉ có 6 electron lớp ngoài cùng.'],
    ['Phân tử nào sau đây có nguyên tử trung tâm <b>không</b> thoả mãn quy tắc octet?','SF6',['H2S','CH4','CO2'],'Trong SF₆, nguyên tử S có 12 electron lớp ngoài cùng.'],
    ['Trong phân tử N2, mỗi nguyên tử nitrogen góp chung','3 electron.',['1 electron.','2 electron.','5 electron.'],'N có 5 electron lớp ngoài cùng, cần thêm 3 electron để đủ octet.'],
    ['Trong phân tử O2, mỗi nguyên tử oxygen góp chung','2 electron.',['1 electron.','3 electron.','6 electron.'],'O có 6 electron lớp ngoài cùng, cần thêm 2 electron.'],
    ['Trong phân tử HCl, mỗi nguyên tử góp chung','1 electron.',['2 electron.','3 electron.','7 electron.'],'H cần thêm 1 electron, Cl cần thêm 1 electron.']]],
  ion:['TH',[
    ['Dãy nào sau đây gồm các ion có cùng cấu hình electron với Ne (Z = 10)?','Na^+, Mg^2+, F^-, O^2-',['Na^+, K^+, F^-, Cl^-','Li^+, Na^+, O^2-, S^2-','Mg^2+, Ca^2+, F^-, Cl^-'],'Các ion này đều có 10 electron.'],
    ['Dãy nào sau đây gồm các ion có cùng cấu hình electron với Ar (Z = 18)?','K^+, Ca^2+, Cl^-, S^2-',['Na^+, Mg^2+, F^-, O^2-','K^+, Na^+, Cl^-, F^-','Ca^2+, Mg^2+, S^2-, O^2-'],'Các ion này đều có 18 electron.']]]
});
PL(10,'nh','TH',{n:'Nguyên tử',p:'có xu hướng nhường electron khi tạo liên kết hoá học',g:'Nguyên tử kim loại có 1 – 3 electron lớp ngoài cùng, có xu hướng nhường electron.'},['Na (Z = 11)','Mg (Z = 12)','Al (Z = 13)','K (Z = 19)','Ca (Z = 20)'],['F (Z = 9)','O (Z = 8)','Cl (Z = 17)','S (Z = 16)','N (Z = 7)']);
BT(10,{
  e:['TH',r=>{const z=r.pick([7,8,9,15,16,17,11,12,13,19,20]),n=eNgoai(z),kl=n<=3,k=kl?n:8-n;return{d:`Nguyên tử nguyên tố X có cấu hình electron ${cfg(z)}.`,h:`số electron X cần ${kl?'nhường':'nhận'} để đạt cấu hình electron bền vững của khí hiếm gần nhất`,a:k,u:'',w:[k+1,8-k,k+3,k-1],s:`X có ${n} electron lớp ngoài cùng nên cần ${kl?'nhường':'nhận'} ${k} electron.`}}],
  tone:['VD',r=>{const [t,L,s]=r.pick([['CO2',[6,8,8],'O=C=O'],['H2O',[1,8,1],'H–O–H'],['NH3',[7,1,1,1],''],['CH4',[6,1,1,1,1],''],['HCl',[1,17],''],['N2',[7,7],''],['H2S',[1,16,1],''],['CCl4',[6,17,17,17,17],''],['SO2',[16,8,8],'']]),a=L.reduce((x,z)=>x+eNgoai(z),0);return{d:`Xét phân tử ${t}.`,h:'tổng số electron hoá trị của các nguyên tử trong phân tử này',a,u:'',w:[a+2,a-2,L.reduce((x,z)=>x+z,0)===a?a+4:L.reduce((x,z)=>x+z,0)],s:`${L.map(eNgoai).join(' + ')} = ${a} electron hoá trị.`}}]
});
DB(10,{ds:['TH',r=>{const [a,b]=r.pick([[11,17],[12,8],[20,16],[19,9]]),n=eNgoai(a),m=8-eNgoai(b);return{d:`Cho nguyên tử X (Z = ${a}) và Y (Z = ${b}).`,i:[
  [`X có xu hướng nhường ${n} electron.`,`X có xu hướng nhận ${n} electron.`,`X có ${n} electron lớp ngoài cùng.`],[`Y có xu hướng nhận ${m} electron.`,`Y có xu hướng nhường ${m} electron.`,`Y có ${8-m} electron lớp ngoài cùng.`],
  [`Sau khi tạo ion, X có cấu hình electron giống ${KH[a-n]}.`,`Sau khi tạo ion, X có cấu hình electron giống ${KH[a-n+8]||'Kr'}.`,`Còn ${a-n} electron.`],[`Sau khi tạo ion, lớp ngoài cùng của Y có 8 electron.`,`Sau khi tạo ion, lớp ngoài cùng của Y có 6 electron.`,`Y đạt cấu hình electron của ${KH[b+m]}.`]]}}]});
TA(10,{t1:['TH',r=>{const a=r.pick([11,12,13,20]),b=r.pick([7,8,9,17]),n=eNgoai(a),m=8-eNgoai(b);return{d:`Cho nguyên tử ${KH[a]} (Z = ${a}) và ${KH[b]} (Z = ${b}).`,p:[
  ['Phát biểu quy tắc octet.',[['Khi hình thành liên kết hoá học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron',.25],['để đạt cấu hình electron bền vững của nguyên tử khí hiếm',.25]]],
  ['Mỗi nguyên tử trên có xu hướng nhường hay nhận bao nhiêu electron? Giải thích.',[[`${KH[a]}: ${cfg(a)}, nhường ${n} electron để giống ${KH[a-n]}`,.25],[`${KH[b]}: ${cfg(b)}, nhận ${m} electron để giống ${KH[b+m]}`,.25]]]]}}]});
/* ---------------- Bài 11. Liên kết ion ---------------- */
const P11=[
  ['Liên kết ion được tạo thành nhờ lực hút tĩnh điện giữa các ion mang điện tích trái dấu.','Liên kết ion được tạo thành nhờ các cặp electron dùng chung.','Cặp electron dùng chung là đặc điểm của liên kết cộng hoá trị.'],
  ['Liên kết ion thường tạo thành giữa kim loại điển hình và phi kim điển hình.','Liên kết ion thường tạo thành giữa hai phi kim điển hình.','Hiệu độ âm điện giữa hai nguyên tử thường từ 1,7 trở lên.'],
  ['Hợp chất ion thường là chất rắn ở điều kiện thường.','Hợp chất ion thường là chất khí ở điều kiện thường.','Lực hút giữa các ion mạnh nên chúng ở thể rắn.'],
  ['Hợp chất ion có nhiệt độ nóng chảy cao.','Hợp chất ion có nhiệt độ nóng chảy rất thấp.','Cần nhiều năng lượng để thắng lực hút tĩnh điện mạnh giữa các ion.'],
  ['Hợp chất ion dẫn điện khi nóng chảy hoặc khi tan trong nước.','Hợp chất ion dẫn điện tốt ở trạng thái rắn.','Ở trạng thái rắn, các ion ở vị trí cố định nên không dẫn điện.'],
  ['Cation được tạo thành khi nguyên tử nhường electron.','Cation được tạo thành khi nguyên tử nhận electron.','Nguyên tử nhận electron tạo thành anion.'],
  ['Trong tinh thể NaCl, mỗi ion Na^+ được bao quanh bởi 6 ion Cl^- gần nhất.','Trong tinh thể NaCl, mỗi ion Na^+ chỉ liên kết với đúng 1 ion Cl^-.','Các ion sắp xếp luân phiên trong mạng lưới tinh thể.']];
LT(11,'lk','NB','liên kết ion và hợp chất ion',P11);
DEM(11,'dem','TH','liên kết ion và hợp chất ion',P11);
const ION=[['Na','^+',11,1],['K','^+',19,1],['Mg','^2+',12,2],['Ca','^2+',20,2],['Al','^3+',13,3]],ANI=[['Cl','^-',17,1],['F','^-',9,1],['O','^2-',8,2],['S','^2-',16,2]];
const ghep=(c,a)=>{const g=c[3]===a[3]?1:0,x=g?1:a[3],y=g?1:c[3];return c[0]+(x>1?x:'')+a[0]+(y>1?y:'')};
NX(11,{
  tao:['NB',r=>{const kl=r.chance(.5),[e,i,z,k]=r.pick(kl?ION:ANI),d=kl?'+':'-';const f=(x,y)=>`${e} -> ${e}^{${x}} + ${y}e`;const g=(x,y)=>`${e} + ${y}e -> ${e}^{${x}}`;const q=k===1?'':k;return{q:`Quá trình tạo thành ion ${e}${i} từ nguyên tử là`,a:kl?`${e} -> ${e}${i} + ${q}e`:`${e} + ${q}e -> ${e}${i}`,w:kl?[`${e} + ${q}e --> ${e}${i}`,`${e} --> ${e}^{${q}−} + ${q}e`,`${e} --> ${e}^{${k+1}+} + ${k+1}e`]:[`${e} --> ${e}${i} + ${q}e`,`${e} + ${k+1}e --> ${e}^{${k+1}−}`,`${e} + ${q}e --> ${e}^{${q}+}`],s:`${e} (Z = ${z}) có ${eNgoai(z)} electron lớp ngoài cùng, ${kl?'nhường':'nhận'} ${k} electron.`}}],
  ct:['TH',r=>{const c=r.pick(ION),a=r.pick(ANI),t=ghep(c,a);const w=[c[0]+a[0],c[0]+'2'+a[0],c[0]+a[0]+'2',c[0]+'2'+a[0]+'3',c[0]+a[0]+'3'];return{q:`Hợp chất ion tạo bởi ion ${c[0]}${c[1]} và ion ${a[0]}${a[1]} có công thức là`,a:t+'.',w:w.map(x=>x+'.'),s:`Tổng điện tích dương bằng tổng điện tích âm: công thức ${t}.`}}],
  ch:['TH',r=>{const kl=r.chance(.5),[e,i,z,k]=r.pick(kl?ION:ANI),n=kl?z-k:z+k;return{q:`Cấu hình electron của ion ${e}${i} (Z = ${z}) là`,a:cfg(n),w:[cfg(z),cfg(kl?z+k:z-k),cfg(n===10?18:10),cfg(z+(kl?-k-1:1))],s:`${e}: ${cfg(z)}; ${kl?`nhường ${k}`:`nhận ${k}`} electron được ion có ${n} electron: ${cfg(n)}.`}}]
});
PL(11,'hc','NB',{p:'là hợp chất ion',g:'Hợp chất ion thường tạo bởi kim loại điển hình và phi kim điển hình (hoặc gốc acid, ion NH4^+).'},['NaCl','KF','MgO','CaCl2','K2O','Na2S'],['HCl','CO2','H2O','NH3','CH4','SO2','Cl2']);
CH(11,{tc:['TH',[
  ['Tính chất nào sau đây <b>không</b> phải là tính chất đặc trưng của hợp chất ion?','Dễ bay hơi, có mùi ở nhiệt độ thường.',['Có nhiệt độ nóng chảy cao.','Là chất rắn ở điều kiện thường.','Dẫn điện khi nóng chảy.'],'Lực hút giữa các ion rất mạnh nên hợp chất ion khó bay hơi.'],
  ['Sodium chloride rắn không dẫn điện vì','các ion Na^+ và Cl^- ở vị trí cố định trong mạng tinh thể.',['tinh thể không chứa ion.','các electron tự do bị giữ chặt.','liên kết trong tinh thể là liên kết cộng hoá trị.'],'Khi tan hoặc nóng chảy, các ion chuyển động tự do nên dẫn được điện.'],
  ['Ở điều kiện thường, tinh thể NaCl có hình lập phương, cứng nhưng giòn. Nhiệt độ nóng chảy của NaCl cao (801 °C) là do','lực hút tĩnh điện mạnh giữa các ion trái dấu.',['lực liên kết yếu giữa các phân tử NaCl.','có nhiều electron dùng chung.','có liên kết hydrogen giữa các ion.'],'Phải cung cấp nhiều năng lượng để tách các ion.'],
  ['Khi nguyên tử kim loại nhường electron cho nguyên tử phi kim, hạt tạo thành từ nguyên tử kim loại là','cation.',['anion.','phân tử.','đồng vị.'],'Mất electron nên mang điện tích dương.']]]});
BT(11,{
  e:['TH',r=>{const [e,i,z,k]=r.pick([...ION,...ANI]),n=/\+/.test(i)?z-k:z+k;return{d:`Nguyên tử ${e} có số hiệu nguyên tử là ${z}.`,h:`số electron trong ion ${e}${i}`,a:n,u:'',w:[z,/\+/.test(i)?z+k:z-k,n+2],s:`${z} ${/\+/.test(i)?'−':'+'} ${k} = ${n}.`}}],
  hat:['VD',r=>{const [e,i,z,k,A]=r.pick([['Na','^+',11,1,23],['Mg','^2+',12,2,24],['Cl','^-',17,1,35],['S','^2-',16,2,32],['Fe','^2+',26,2,56],['K','^+',19,1,39],['O','^2-',8,2,16],['Al','^3+',13,3,27]]),c=/\+/.test(i),n=z+A+(c?-k:k);return{d:`Ion ${sup(A)}${sub(z)}${e}${i.replace(/\^(\d?)([+-])/,(m,a,b)=>`^{${a}${b==='+'?'+':'−'}}`)}.`.replace(/^Ion/,'Cho ion'),h:'tổng số hạt proton, neutron, electron trong ion này',a:n,u:'',w:[z+A,z+A+(c?k:-k),2*A],s:`Proton: ${z}; neutron: ${A-z}; electron: ${c?z-k:z+k}. Tổng: ${n}.`}}],
  xy:['VDC',r=>{const [a,b,M,t]=r.pick([[11,16,'M2X','Na2S'],[19,8,'M2X','K2O'],[12,17,'MX2','MgCl2'],[20,9,'MX2','CaF2'],[11,8,'M2X','Na2O'],[19,16,'M2X','K2S']]),p=M==='M2X'?2*a+b:a+2*b;return{d:`Hợp chất ion ${M} có tổng số proton trong phân tử là ${p}. Số proton của M ${a>b?'nhiều':'ít'} hơn số proton của X là ${Math.abs(a-b)}.`,h:'số proton của nguyên tử M',a,u:'',w:[b,a+1,a+4],s:`${M==='M2X'?'2Z<sub>M</sub> + Z<sub>X</sub>':'Z<sub>M</sub> + 2Z<sub>X</sub>'} = ${p}; ${a>b?'Z<sub>M</sub> − Z<sub>X</sub>':'Z<sub>X</sub> − Z<sub>M</sub>'} = ${Math.abs(a-b)} nên Z<sub>M</sub> = ${a}, Z<sub>X</sub> = ${b}: ${t}.`}}]
});
DB(11,{ds:['TH',r=>{const c=r.pick(ION),a=r.pick(ANI),t=ghep(c,a);return{d:`Xét sự hình thành hợp chất ion từ kim loại ${c[0]} (Z = ${c[2]}) và phi kim ${a[0]} (Z = ${a[2]}).`,i:[
  [`Mỗi nguyên tử ${c[0]} nhường ${c[3]} electron.`,`Mỗi nguyên tử ${c[0]} nhận ${c[3]} electron.`,`${c[0]} là kim loại, có ${c[3]} electron lớp ngoài cùng.`],[`Ion tạo thành từ ${a[0]} là ${a[0]}${a[1]}.`,`Ion tạo thành từ ${a[0]} là ${a[0]}^{${a[3]>1?a[3]:''}+}.`,`${a[0]} nhận ${a[3]} electron.`],
  [`Công thức hợp chất là ${t}.`,`Công thức hợp chất là ${t===c[0]+a[0]?c[0]+a[0]+'2':c[0]+a[0]}.`,'Tổng điện tích các ion trong hợp chất bằng 0.'],[`Hợp chất này dẫn điện khi nóng chảy.`,`Hợp chất này là chất khí ở điều kiện thường.`,'Tính chất chung của hợp chất ion.']]}}]});
TA(11,{t1:['TH',r=>{const c=r.pick(ION),a=r.pick(ANI),t=ghep(c,a),q=n=>n>1?n:'';return{d:`Cho nguyên tử ${c[0]} (Z = ${c[2]}) và ${a[0]} (Z = ${a[2]}).`,p:[
  ['Viết quá trình tạo thành ion từ mỗi nguyên tử.',[[`${c[0]} -> ${c[0]}${c[1]} + ${q(c[3])}e`,.25],[`${a[0]} + ${q(a[3])}e -> ${a[0]}${a[1]}`,.25]]],
  ['Viết công thức hợp chất tạo bởi hai ion đó. Vì sao hợp chất này có nhiệt độ nóng chảy cao?',[[`Công thức: ${t}`,.25],['Các ion trái dấu hút nhau bằng lực tĩnh điện mạnh nên cần nhiều năng lượng để phá vỡ mạng tinh thể',.25]]]]}}]});
/* ---------------- Bài 12. Liên kết cộng hoá trị ---------------- */
const P12=[
  ['Liên kết cộng hoá trị được hình thành bằng một hay nhiều cặp electron dùng chung.','Liên kết cộng hoá trị được hình thành bằng lực hút tĩnh điện giữa các ion trái dấu.','Lực hút tĩnh điện giữa các ion là liên kết ion.'],
  ['Liên kết đôi gồm một liên kết σ và một liên kết π.','Liên kết đôi gồm hai liên kết σ.','Liên kết đơn: 1σ; liên kết đôi: 1σ + 1π; liên kết ba: 1σ + 2π.'],
  ['Liên kết σ được tạo thành do sự xen phủ trục của các orbital.','Liên kết σ được tạo thành do sự xen phủ bên của các orbital.','Xen phủ bên tạo liên kết π.'],
  ['Liên kết π kém bền hơn liên kết σ.','Liên kết π bền hơn liên kết σ.','Vùng xen phủ bên nhỏ hơn vùng xen phủ trục.'],
  ['Trong liên kết cho – nhận, cặp electron dùng chung chỉ do một nguyên tử đóng góp.','Trong liên kết cho – nhận, mỗi nguyên tử đóng góp một electron.','Ví dụ liên kết N → H trong ion NH4^+.'],
  ['Năng lượng liên kết càng lớn thì liên kết càng bền.','Năng lượng liên kết càng lớn thì liên kết càng kém bền.','Năng lượng liên kết là năng lượng cần để phá vỡ liên kết ở thể khí.'],
  ['Liên kết trong phân tử Cl2 là liên kết cộng hoá trị không phân cực.','Liên kết trong phân tử Cl2 là liên kết cộng hoá trị phân cực.','Hai nguyên tử giống nhau, hiệu độ âm điện bằng 0.'],
  ['Trong phân tử HCl, cặp electron dùng chung lệch về phía nguyên tử Cl.','Trong phân tử HCl, cặp electron dùng chung lệch về phía nguyên tử H.','Cl có độ âm điện lớn hơn H.']];
LT(12,'cht','TH','liên kết cộng hoá trị',P12);
DEM(12,'dem','TH','liên kết cộng hoá trị',P12);
PL(12,'kpc','NB',{n:'Phân tử',p:'có liên kết cộng hoá trị không phân cực',g:'Hai nguyên tử của cùng một nguyên tố có hiệu độ âm điện bằng 0.'},['H2','Cl2','N2','O2','F2'],['HCl','H2O','NH3','HF','HBr']);
PL(12,'boi','NB',{n:'Phân tử',p:'có liên kết bội (liên kết đôi hoặc ba)',g:'N2 có liên kết ba; O2, CO2, C2H4 có liên kết đôi; C2H2 có liên kết ba.'},['N2','O2','CO2','C2H4','C2H2'],['H2','Cl2','HCl','H2O','NH3','CH4']);
const DAD={H:2.2,C:2.55,N:3.04,O:3.44,F:3.98,Na:.93,Mg:1.31,Al:1.61,S:2.58,Cl:3.16,K:.82,Ca:1,Br:2.96};
NX(12,{
  loai:['TH',r=>{const [a,b,t]=r.pick([['H','Cl','HCl'],['H','O','H2O'],['N','H','NH3'],['Na','Cl','NaCl'],['K','Br','KBr'],['Ca','O','CaO'],['Cl','Cl','Cl2'],['N','N','N2'],['H','S','H2S'],['Mg','O','MgO'],['C','H','CH4'],['H','F','HF'],['C','O','CO2']]),d=lam(Math.abs(DAD[a]-DAD[b]),2),ion=d>=1.7&&t!=='HF',L=['Liên kết ion.','Liên kết cộng hoá trị phân cực.','Liên kết cộng hoá trị không phân cực.','Liên kết hydrogen.'],k=ion?0:d>=.4?1:2;return{q:`Độ âm điện của ${a} là ${so(DAD[a])}${a===b?'':`, của ${b} là ${so(DAD[b])}`}. Dựa vào hiệu độ âm điện, liên kết trong phân tử ${t} thuộc loại nào?`,a:L[k],w:L.filter((_,i)=>i!==k),s:`Hiệu độ âm điện: ${so(d)}. ${t==='HF'?'HF tạo bởi hai phi kim, là hợp chất cộng hoá trị phân cực mạnh (ngoại lệ của quy ước 1,7).':'Quy ước: 0 ≤ Δχ < 0,4 không phân cực; 0,4 ≤ Δχ < 1,7 phân cực; Δχ ≥ 1,7 ion.'}`}}],
  lewis:['TH',r=>{const [t,a,w]=r.pick([['CO2','O=C=O',['O–C–O','O≡C–O','O=C–O']],['N2','N≡N',['N=N','N–N','N–N–N']],['O2','O=O',['O–O','O≡O','O–O–O']],['H2O','H–O–H',['H=O=H','H–H–O','O–H–H']],['C2H2','H–C≡C–H',['H–C=C–H','H–C–C–H','H=C=C=H']],['HCN','H–C≡N',['H–C=N','H–C–N','H=C=N']]]);return{q:`Công thức cấu tạo của phân tử ${t} thoả mãn quy tắc octet là`,a,w,s:'Mỗi nguyên tử (trừ H) phải có đủ 8 electron lớp ngoài cùng, H có 2 electron.'}}]
});
const SIG=[['C2H4',5,1],['C2H2',3,2],['CO2',2,2],['N2',1,2],['C2H6',7,0],['CH4',4,0],['HCN',2,2],['H2O',2,0],['O2',1,1],['NH3',3,0],['C3H6 (CH2=CH–CH3)',8,1],['HCHO',3,1]];
BT(12,{
  sig:['TH',r=>{const p=r.chance(.4),[t,s,q]=r.pick(SIG.filter(x=>!p||x[2]));return{d:`Xét phân tử ${t}.`,h:`số liên kết ${p?'π':'σ'} trong phân tử`,a:p?q:s,u:'',w:[p?s:s+q===s?s+1:s+q,(p?q:s)+1,(p?q:s)+2,(p?q:s)-1],s:`Phân tử có ${s} liên kết σ và ${q} liên kết π (liên kết đơn: 1σ; đôi: 1σ, 1π; ba: 1σ, 2π).`}}],
  nl:['VD',r=>{const [t,L,s]=r.pick([['CH4',[[4,'C–H',418]]],['NH3',[[3,'N–H',386]]],['H2O',[[2,'O–H',459]]],['C2H6',[[1,'C–C',346],[6,'C–H',418]]],['C2H4',[[1,'C=C',612],[4,'C–H',418]]],['C2H2',[[1,'C≡C',835],[2,'C–H',418]]],['CO2',[[2,'C=O',732]]]]),a=L.reduce((x,[n,,e])=>x+n*e,0);return{d:`Cho năng lượng liên kết (kJ/mol): ${L.map(x=>`${x[1]} là ${x[2]}`).join('; ')}.`,h:`năng lượng cần để phá vỡ tất cả các liên kết trong 1 mol phân tử ${t} ở thể khí`,a,u:'kJ',w:[a-L[0][2],a+L.slice(-1)[0][2],L.reduce((x,y)=>x+y[2],0)===a?2*a:L.reduce((x,y)=>x+y[2],0)],s:`${L.map(x=>`${x[0]}·${x[2]}`).join(' + ')} = ${so(a)} kJ.`}}],
  cap:['TH',r=>{const [t,c,k]=r.pick([['NH3',3,1],['H2O',2,2],['HCl',1,3],['CO2',4,4],['N2',3,2],['CH4',4,0],['Cl2',1,6],['O2',2,4],['CCl4',4,12],['HF',1,3]].filter(x=>x[2]));const cc=r.chance(.5);return{d:`Viết công thức Lewis của phân tử ${t}.`,h:`số cặp electron ${cc?'dùng chung':'hoá trị chưa tham gia liên kết (của tất cả các nguyên tử)'} trong phân tử`,a:cc?c:k,u:'',w:[cc?k:c,(cc?c:k)+1,(cc?c:k)+2,c+k],s:`Công thức Lewis của ${t} có ${c} cặp electron dùng chung và ${k} cặp electron riêng.`}}],
  ben:['VDC',r=>{const [t,E]=r.pick([['CH4',1656],['NH3',1170],['H2O',926]]),n=+t.slice(-1)||2,m=t==='H2O'?2:n,a=E/m;return{d:`Để phá vỡ hoàn toàn các liên kết trong ${so(.5)} mol khí ${t} thành các nguyên tử ở thể khí cần ${so(E/2)} kJ.`,h:`năng lượng liên kết trung bình của mỗi liên kết trong phân tử ${t}`,a,u:'kJ/mol',w:[E/2/m,E,E/(m+1)],s:`1 mol ${t} cần ${so(E)} kJ, có ${m} mol liên kết: ${so(E)}/${m} = ${so(a)} kJ/mol.`}}]
});
CH(12,{ch:['NB',[
  ['Ion NH4^+ được tạo thành từ NH3 và H^+ nhờ','liên kết cho – nhận.',['liên kết ion.','liên kết hydrogen.','lực van der Waals.'],'Nguyên tử N góp cặp electron riêng dùng chung với H⁺.'],
  ['Năng lượng cần thiết để phá vỡ một liên kết hoá học trong phân tử ở thể khí thành các nguyên tử ở thể khí gọi là','năng lượng liên kết.',['năng lượng ion hoá.','nhiệt tạo thành.','năng lượng hoạt hoá.'],'Định nghĩa năng lượng liên kết.'],
  ['Chất nào sau đây ít tan trong nước nhưng tan nhiều trong benzene?','Iodine.',['Đường glucose.','Sodium chloride.','Ethanol.'],'I₂ là phân tử không phân cực nên tan tốt trong dung môi không phân cực.'],
  ['Biết năng lượng liên kết H–F, H–Cl, H–Br, H–I lần lượt là 569, 432, 366, 299 kJ/mol. Liên kết kém bền nhất là','H–I.',['H–F.','H–Cl.','H–Br.'],'Năng lượng liên kết càng nhỏ, liên kết càng kém bền.']]]});
DB(12,{ds:['TH',r=>{const [t,s,p,c,k,pc]=r.pick([['CO2',2,2,4,4,1],['N2',1,2,3,2,0],['C2H4',5,1,6,0,1],['H2O',2,0,2,2,1],['NH3',3,0,3,1,1]]);return{d:`Xét phân tử ${t}.`,i:[
  [`Phân tử có ${s} liên kết σ.`,`Phân tử có ${s+1} liên kết σ.`,`Có ${s} liên kết σ, ${p} liên kết π.`],[p?`Phân tử có ${p} liên kết π.`:'Phân tử không có liên kết π.',p?`Phân tử không có liên kết π.`:'Phân tử có 1 liên kết π.',p?`Có ${p} liên kết π.`:'Phân tử chỉ có liên kết đơn.'],
  [`Phân tử có ${c} cặp electron dùng chung.`,`Phân tử có ${c+2} cặp electron dùng chung.`,`Số cặp electron dùng chung bằng tổng số liên kết σ và π: ${c}.`],[pc?'Trong phân tử có liên kết giữa hai nguyên tử khác nhau.':'Liên kết trong phân tử không phân cực.',pc?'Trong phân tử chỉ có liên kết ion.':'Liên kết trong phân tử là liên kết ion.',pc?'Các liên kết đều là liên kết cộng hoá trị.':'Hai nguyên tử giống nhau.']]}}]});
TA(12,{t1:['TH',r=>{const [t,c,s,p]=r.pick([['CO2','O=C=O',2,2],['C2H2','H–C≡C–H',3,2],['N2','N≡N',1,2],['HCN','H–C≡N',2,2]]);return{d:`Cho phân tử ${t}.`,p:[
  ['Viết công thức cấu tạo của phân tử theo quy tắc octet.',[[c,.5]]],
  ['Tính số liên kết σ, số liên kết π. So sánh độ bền của hai loại liên kết này.',[[`${s} liên kết σ, ${p} liên kết π`,.25],['Liên kết σ bền hơn liên kết π vì vùng xen phủ trục lớn hơn vùng xen phủ bên',.25]]]]}}]});
/* ---------------- Bài 13. Liên kết hydrogen và tương tác van der Waals ---------------- */
const P13=[
  ['Liên kết hydrogen hình thành giữa nguyên tử H (đã liên kết với nguyên tử có độ âm điện lớn) và nguyên tử có độ âm điện lớn còn cặp electron riêng.','Liên kết hydrogen hình thành giữa hai nguyên tử H của hai phân tử bất kì.','Nguyên tử có độ âm điện lớn thường là F, O, N.'],
  ['Liên kết hydrogen làm tăng nhiệt độ sôi của nước.','Liên kết hydrogen làm giảm nhiệt độ sôi của nước.','Cần thêm năng lượng để phá vỡ liên kết hydrogen giữa các phân tử.'],
  ['Tương tác van der Waals yếu hơn liên kết hydrogen.','Tương tác van der Waals mạnh hơn liên kết cộng hoá trị.','Thứ tự độ mạnh: liên kết cộng hoá trị, ion > liên kết hydrogen > tương tác van der Waals.'],
  ['Khối lượng phân tử tăng thì tương tác van der Waals thường tăng.','Khối lượng phân tử tăng thì tương tác van der Waals thường giảm.','Số electron tăng nên lưỡng cực tạm thời mạnh hơn.'],
  ['Mỗi phân tử nước có thể tạo tối đa 4 liên kết hydrogen với các phân tử nước xung quanh.','Mỗi phân tử nước chỉ tạo được 1 liên kết hydrogen với phân tử nước khác.','O có 2 cặp electron riêng và có 2 nguyên tử H.'],
  ['Nước đá nổi trên nước lỏng do cấu trúc rỗng tạo bởi liên kết hydrogen.','Nước đá nổi trên nước lỏng do phân tử nước đá nhẹ hơn phân tử nước lỏng.','Cấu trúc tứ diện rỗng làm khối lượng riêng của nước đá nhỏ hơn.'],
  ['Khí hiếm có thể hoá lỏng nhờ tương tác van der Waals giữa các nguyên tử.','Khí hiếm hoá lỏng được nhờ liên kết hydrogen giữa các nguyên tử.','Giữa các nguyên tử khí hiếm chỉ có tương tác van der Waals.']];
LT(13,'hy','TH','liên kết hydrogen và tương tác van der Waals',P13);
DEM(13,'dem','TH','liên kết hydrogen và tương tác van der Waals',P13);
PL(13,'co','NB',{p:'tạo được liên kết hydrogen giữa các phân tử của nó',g:'Phân tử phải có nguyên tử H liên kết trực tiếp với F, O hoặc N.'},['H2O','NH3','HF','C2H5OH','CH3OH'],['CH4','H2S','HCl','CO2','C2H6','PH3']);
NX(13,{
  sx:['TH',r=>{const [L,s]=r.pick([[['F2','Cl2','Br2','I2'],'khối lượng phân tử và tương tác van der Waals tăng dần'],[['He','Ne','Ar','Kr'],'khối lượng nguyên tử và tương tác van der Waals tăng dần'],[['HCl','HBr','HI','HF'],'từ HCl đến HI tương tác van der Waals tăng; HF có liên kết hydrogen nên nhiệt độ sôi cao nhất (19,5 °C)'],[['CH4','C2H6','C3H8','C4H10'],'khối lượng phân tử và tương tác van der Waals tăng dần']]),b=r.chance(.5);return{q:`Trong các chất ${ds(r.shuffle(L),', ')}, chất có nhiệt độ sôi ${b?'cao':'thấp'} nhất là`,a:L[b?3:0]+'.',w:L.filter((_,i)=>i!==(b?3:0)).map(x=>x+'.'),s:`Nhiệt độ sôi tăng theo thứ tự ${L.join(' < ')} vì ${s}.`}}],
  ss:['TH',r=>{const [a,b,ly]=r.pick([['H2O','H2S','giữa các phân tử H2O có liên kết hydrogen'],['NH3','PH3','giữa các phân tử NH3 có liên kết hydrogen'],['HF','HCl','giữa các phân tử HF có liên kết hydrogen'],['C2H5OH','CH3–O–CH3','giữa các phân tử C2H5OH có liên kết hydrogen']]);return{q:`Nhiệt độ sôi của ${a} cao hơn của ${b} là do`,a:ly+'.',w:[`phân tử khối của ${a} lớn hơn nhiều.`,`liên kết cộng hoá trị trong ${a} dễ bị phá vỡ hơn.`,`${a} là hợp chất ion.`],s:'Liên kết hydrogen mạnh hơn tương tác van der Waals, cần thêm năng lượng để tách các phân tử khi sôi.'}}]
});
CH(13,{
  bd:['NB',[
    ['Kí hiệu nào sau đây biểu diễn đúng liên kết hydrogen giữa hai phân tử nước?','H–O···H–O',['H···O–H···O','O–H–O–H','H–O–O–H'],'Dấu ··· nối nguyên tử O của phân tử này với nguyên tử H (liên kết với O) của phân tử kia.'],
    ['Loại tương tác nào sau đây yếu nhất?','Tương tác van der Waals.',['Liên kết hydrogen.','Liên kết ion.','Liên kết cộng hoá trị.'],'Tương tác van der Waals yếu hơn cả liên kết hydrogen.'],
    ['Tương tác van der Waals là','tương tác tĩnh điện lưỡng cực – lưỡng cực giữa các phân tử hay nguyên tử.',['lực hút giữa các ion trái dấu.','lực hút giữa ion dương và electron tự do.','liên kết do cặp electron dùng chung tạo ra.'],'Gồm tương tác giữa các lưỡng cực tạm thời, cảm ứng và lưỡng cực thường trực.']]],
  tt:['VD',[
    ['Vì sao khi làm đá trong ngăn đông, không nên đổ đầy nước vào chai thuỷ tinh rồi đậy kín?','Nước đông đặc có thể tích tăng, có thể làm vỡ chai.',['Nước đông đặc có thể tích giảm, làm chai bị hút méo.','Nước đông đặc giải phóng khí làm nổ chai.','Nước đá phản ứng với thuỷ tinh.'],'Cấu trúc tinh thể rỗng do liên kết hydrogen làm thể tích nước đá lớn hơn nước lỏng.'],
    ['Ethanol tan vô hạn trong nước chủ yếu là do','giữa phân tử ethanol và phân tử nước tạo được liên kết hydrogen.',['ethanol phản ứng mạnh với nước.','ethanol là hợp chất ion.','ethanol nhẹ hơn nước.'],'Nhóm OH của ethanol tạo liên kết hydrogen với nước.'],
    ['Con nhện nước có thể đứng trên mặt nước là do nước có sức căng bề mặt lớn. Nguyên nhân là','các phân tử nước liên kết với nhau bằng liên kết hydrogen.',['nước là hợp chất ion.','nước có khối lượng mol lớn.','nước chứa nhiều khí hoà tan.'],'Liên kết hydrogen làm lực hút giữa các phân tử nước lớn.']]]
});
BT(13,{
  lk:['TH',r=>{const n=r.pick([1,2,3,4,5]),b=r.pick([[4,'tối đa 4 liên kết hydrogen với các phân tử nước khác, mỗi liên kết hydrogen do hai phân tử cùng tạo ra',2]]);return{d:`Trong nước đá, mỗi phân tử nước tạo ${b[1]}.`,h:`số mol liên kết hydrogen trong ${so(n*18)} g nước đá`,a:2*n,u:'mol',w:[4*n,n,3*n],s:`n(H₂O) = ${so(n*18)}/18 = ${n} mol; số mol liên kết hydrogen = ${n}·4/2 = ${2*n} mol.`}}],
  pt:['VDC',r=>{const x=r.pick([[1,'H2O',18,2.3,40.7],[2,'H2O',18,2.3,40.7]]),m=r.pick([9,18,36,45,90]);return{d:`Để làm bay hơi hoàn toàn 1 mol nước ở 100 °C cần 40,7 kJ (chủ yếu để phá vỡ liên kết hydrogen giữa các phân tử).`,h:`nhiệt lượng cần để làm bay hơi hoàn toàn ${m} g nước ở 100 °C`,a:lam(m/18*40.7,2),tr:1,u:'kJ',w:[m*40.7/10,m/18*40.7/2,m/18*40.7*2],s:`n = ${m}/18 = ${so(m/18)} mol; Q = ${so(m/18)}·40,7 ${gan(lam(m/18*40.7,1),m/18*40.7)?'=':'≈'} ${so(lam(m/18*40.7,1))} kJ.`}}]
});
DB(13,{ds:['TH',r=>{const [a,b,ta,tb]=r.pick([['H2O','H2S',100,-60],['NH3','PH3',-33,-88],['HF','HCl',19.5,-85]]);return{d:`Ở áp suất thường, nhiệt độ sôi của ${a} là ${so(ta)} °C, của ${b} là ${so(tb)} °C.`,i:[
  [`Giữa các phân tử ${a} có liên kết hydrogen.`,`Giữa các phân tử ${a} không có liên kết hydrogen.`,`${a} có H liên kết với nguyên tử có độ âm điện lớn, còn cặp electron riêng.`],[`Khối lượng phân tử của ${a} nhỏ hơn của ${b}.`,`Nhiệt độ sôi của ${a} cao hơn vì phân tử khối lớn hơn.`,`M(${a}) = ${so(Mo(a))} < M(${b}) = ${so(Mo(b))}.`],
  [`Giữa các phân tử ${b} có tương tác van der Waals.`,`Giữa các phân tử ${b} không có tương tác nào.`,'Tương tác van der Waals có giữa mọi phân tử.'],[`Khi ${a} sôi, liên kết hydrogen giữa các phân tử bị phá vỡ.`,`Khi ${a} sôi, liên kết cộng hoá trị trong phân tử bị phá vỡ.`,'Sôi là quá trình vật lí, phân tử không bị phân huỷ.']]}}]});
TA(13,{t1:['VD',r=>{const [a,b,x]=r.pick([['H2O','H2S','O'],['NH3','PH3','N'],['C2H5OH','C2H6','O']]);return{d:`Nhiệt độ sôi của ${a} cao hơn nhiều so với ${b}.`,p:[
  [`Giải thích sự khác nhau đó.`,[[`Trong ${a}, H liên kết với ${x} có độ âm điện lớn và ${x} còn cặp electron riêng nên giữa các phân tử có liên kết hydrogen`,.25],[`Giữa các phân tử ${b} chỉ có tương tác van der Waals yếu hơn nên nhiệt độ sôi thấp hơn`,.25]]],
  ['Vì sao nước đá nổi trên nước lỏng?',[['Nhờ liên kết hydrogen, các phân tử nước trong nước đá sắp xếp theo cấu trúc tứ diện, tạo khoảng rỗng',.25],['Khối lượng riêng của nước đá nhỏ hơn nước lỏng nên nước đá nổi',.25]]]]}}]});
/* ---------------- Bài 15. Phản ứng oxi hoá – khử ---------------- */
const P15=[
  ['Chất khử là chất nhường electron.','Chất khử là chất nhận electron.','Chất khử nhường electron, chất oxi hoá nhận electron.'],
  ['Quá trình oxi hoá là quá trình chất khử nhường electron.','Quá trình oxi hoá là quá trình chất oxi hoá nhận electron.','Quá trình nhận electron là quá trình khử.'],
  ['Trong phản ứng oxi hoá – khử, tổng số electron chất khử nhường bằng tổng số electron chất oxi hoá nhận.','Trong phản ứng oxi hoá – khử, tổng số electron chất khử nhường lớn hơn tổng số electron chất oxi hoá nhận.','Đây là nguyên tắc của phương pháp thăng bằng electron.'],
  ['Sau phản ứng, số oxi hoá của chất oxi hoá giảm.','Sau phản ứng, số oxi hoá của chất oxi hoá tăng.','Chất oxi hoá nhận electron nên số oxi hoá giảm.'],
  ['Phản ứng oxi hoá – khử là phản ứng có sự thay đổi số oxi hoá của ít nhất một nguyên tố.','Phản ứng oxi hoá – khử là phản ứng luôn có oxygen tham gia.','Ví dụ 2Na + Cl2 -> 2NaCl không có oxygen tham gia.'],
  ['Số oxi hoá của nguyên tử trong đơn chất bằng 0 (ví dụ Cl2, Fe).','Số oxi hoá của nguyên tử trong đơn chất bằng hoá trị của nó.','Quy tắc xác định số oxi hoá.'],
  ['Tổng số oxi hoá các nguyên tử trong một phân tử trung hoà luôn bằng 0 (ví dụ H2O).','Tổng số oxi hoá các nguyên tử trong mọi ion đều bằng 0 (ví dụ SO4^2-).','Trong ion đa nguyên tử, tổng số oxi hoá bằng điện tích ion.']];
LT(15,'kn','NB','phản ứng oxi hoá – khử',P15);
DEM(15,'dem','NB','phản ứng oxi hoá – khử',P15);
const SOX=[['S','H2SO4',6],['S','SO2',4],['S','H2S',-2],['S','Na2SO3',4],['N','HNO3',5],['N','NH3',-3],['N','NO2',4],['N','N2O',1],['N','NH4^+',-3],['N','NO3^-',5],['Mn','KMnO4',7],['Mn','MnO2',4],['Mn','MnCl2',2],['Cr','K2Cr2O7',6],['Cr','Cr2O3',3],['Cl','HClO',1],['Cl','KClO3',5],['Cl','HClO4',7],['Cl','HCl',-1],['P','H3PO4',5],['C','CO2',4],['C','CO',2],['C','CH4',-4],['Fe','Fe2O3',3],['Fe','FeSO4',2]];
const oxh=v=>v>0?'+'+v:v<0?MINUS+(-v):'0';
NX(15,{
  sox:['NB',r=>{const [e,t,v]=r.pick(SOX);return{q:`Số oxi hoá của ${e} trong ${t} là`,a:oxh(v)+'.',w:[-v,v+1,v+2,v-1,v-2].filter(x=>x!==v).map(x=>oxh(x)+'.'),s:`Quy tắc: H là +1, O là −2, tổng số oxi hoá bằng ${/\^/.test(t)?'điện tích ion':'0'}. Suy ra ${e} có số oxi hoá ${oxh(v)}.`}}],
  max:['TH',r=>{const [e,L]=r.pick([['S',[['H2S',-2],['S',0],['SO2',4],['SO3',6]]],['N',[['NH3',-3],['N2',0],['NO',2],['HNO3',5]]],['Mn',[['MnCl2',2],['MnO2',4],['K2MnO4',6],['KMnO4',7]]],['Cl',[['HCl',-1],['Cl2',0],['HClO',1],['KClO3',5]]]]),b=r.chance(.5);return{q:`Trong các chất ${ds(r.shuffle(L).map(x=>x[0]),', ')}, chất có số oxi hoá của ${e} ${b?'cao':'thấp'} nhất là`,a:L[b?3:0][0]+'.',w:L.filter((_,i)=>i!==(b?3:0)).map(x=>x[0]+'.'),s:`Số oxi hoá của ${e}: ${L.map(x=>`${x[0]} (${oxh(x[1])})`).join(', ')}.`}}]
});
/* [phương trình, chất khử, chất oxi hoá, số e mỗi phân tử chất khử nhường, số e mỗi phân tử chất oxi hoá nhận] */
const OK=[
  ['4P + 5O2 -> 2P2O5','P','O2',5,4],['2Al + 3Cl2 -> 2AlCl3','Al','Cl2',3,2],['Fe2O3 + 3CO -> 2Fe + 3CO2','CO','Fe2O3',2,6],['4NH3 + 5O2 -> 4NO + 6H2O','NH3','O2',5,4],['4NH3 + 3O2 -> 2N2 + 6H2O','NH3','O2',3,4],
  ['2H2S + 3O2 -> 2SO2 + 2H2O','H2S','O2',6,4],['2H2S + SO2 -> 3S + 2H2O','H2S','SO2',2,4],['C + 4HNO3 -> CO2 + 4NO2 + 2H2O','C','HNO3',4,1],['3Fe3O4 + 8Al -> 4Al2O3 + 9Fe','Al','Fe3O4',3,8],['4FeS2 + 11O2 -> 2Fe2O3 + 8SO2','FeS2','O2',11,4],
  ['CH4 + 2O2 -> CO2 + 2H2O','CH4','O2',8,4],['C3H8 + 5O2 -> 3CO2 + 4H2O','C3H8','O2',20,4],['S + 6HNO3 -> H2SO4 + 6NO2 + 2H2O','S','HNO3',6,1],['2KClO3 + 3S -> 2KCl + 3SO2','S','KClO3',4,6]];
/* phản ứng có chất vừa là môi trường: chỉ dùng cho câu cân bằng */
const OK2=[['Cu + 4HNO3 -> Cu(NO3)2 + 2NO2 + 2H2O','Cu'],['3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O','Cu'],['MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O','HCl'],['2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 5Cl2 + 8H2O','HCl'],['Cu + 2H2SO4 -> CuSO4 + SO2 + 2H2O','Cu'],['K2Cr2O7 + 14HCl -> 2KCl + 2CrCl3 + 3Cl2 + 7H2O','HCl'],['4Zn + 10HNO3 -> 4Zn(NO3)2 + NH4NO3 + 3H2O','Zn'],['Al + 4HNO3 -> Al(NO3)3 + NO + 2H2O','Al'],['10FeSO4 + 2KMnO4 + 8H2SO4 -> 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O','FeSO4']];
NX(15,{
  vai:['TH',r=>{const [p,k,o]=r.pick(OK),b=r.chance(.5),sp=docPT(p)[1].map(x=>x[1]);return{q:`Trong phản ứng ${p}, chất ${b?'khử':'oxi hoá'} là`,a:(b?k:o)+'.',w:[b?o:k,...sp,'H2O','HCl'].map(x=>x+'.'),s:`${k} nhường electron (chứa nguyên tố có số oxi hoá tăng) là chất khử; ${o} nhận electron là chất oxi hoá.`}}],
  pu:['TH',r=>{const A=['2Na + Cl2 -> 2NaCl','Zn + 2HCl -> ZnCl2 + H2','Fe + CuSO4 -> FeSO4 + Cu','2KClO3 -> 2KCl + 3O2','2H2O2 -> 2H2O + O2','CuO + H2 -> Cu + H2O'],B=['NaOH + HCl -> NaCl + H2O','CaCO3 -> CaO + CO2','BaCl2 + Na2SO4 -> BaSO4 + 2NaCl','CaO + H2O -> Ca(OH)2','CuO + 2HCl -> CuCl2 + H2O','Na2CO3 + 2HCl -> 2NaCl + CO2 + H2O'],c=r.chance(.5);return{q:`Phản ứng nào sau đây ${c?'':'<b>không</b> phải '}là phản ứng oxi hoá – khử?`,a:r.pick(c?A:B),w:r.shuffle(c?B:A),s:'Phản ứng oxi hoá – khử có sự thay đổi số oxi hoá của nguyên tố; có đơn chất tham gia hoặc tạo thành thì thường là phản ứng oxi hoá – khử.'}}]
});
CH(15,{tt:['TH',[
  ['Quá trình nào sau đây <b>không</b> kèm theo phản ứng oxi hoá – khử?','Nung đá vôi thành vôi sống.',['Đốt than trong lò.','Sắt bị gỉ trong không khí ẩm.','Quang hợp của cây xanh.'],'CaCO3 -> CaO + CO2: không nguyên tố nào thay đổi số oxi hoá.'],
  ['Trong quá trình 2H^+ + 2e -> H2, ion H^+ đóng vai trò','chất oxi hoá.',['chất khử.','môi trường.','vừa là chất khử vừa là chất oxi hoá.'],'H⁺ nhận electron.'],
  ['Quá trình Fe^2+ -> Fe^3+ + e là','quá trình oxi hoá.',['quá trình khử.','quá trình nhận electron.','phản ứng trao đổi.'],'Fe²⁺ nhường electron, số oxi hoá tăng từ +2 lên +3.'],
  ['Trong phản ứng Cl2 + 2NaOH -> NaCl + NaClO + H2O, chlorine đóng vai trò','vừa là chất oxi hoá, vừa là chất khử.',['chỉ là chất oxi hoá.','chỉ là chất khử.','môi trường.'],'Số oxi hoá của Cl từ 0 thay đổi thành −1 (NaCl) và +1 (NaClO).']]]});
BT(15,{
  hs:['VD',r=>{const p=r.pick([...OK,...OK2])[0],a=tongHS(p);return{d:`Cho sơ đồ phản ứng: ${boHS(p)}.`,h:'tổng các hệ số (nguyên, tối giản) của tất cả các chất trong phương trình hoá học',a,u:'',w:[a+1,a-1,a+2,a-2],s:`Phương trình: ${p}. Tổng hệ số: ${docPT(p).flat().map(x=>x[0]).join(' + ')} = ${a}.`}}],
  hc:['VD',r=>{const p=r.pick(OK2)[0],L=docPT(p)[0].filter(x=>x[0]>1),[a,c]=r.pick(L);return{d:`Cho sơ đồ phản ứng: ${boHS(p)}.`,h:`hệ số của ${c} trong phương trình hoá học với các hệ số nguyên, tối giản`,a,u:'',w:[a+2,a-1,a/2,a+1],s:`Phương trình: ${p}.`}}],
  ne:['TH',r=>{const [p,k,o,n,m]=r.pick(OK),b=r.chance(.5);return{d:`Cho phản ứng: ${p}.`,h:b?`số electron mà mỗi phân tử (hoặc nguyên tử) ${k} nhường`:`số electron mà mỗi phân tử (hoặc nguyên tử) ${o} nhận`,a:b?n:m,u:'',w:[b?m:n,(b?n:m)+1,(b?n:m)*2,(b?n:m)+3],s:`Mỗi ${k} nhường ${n} electron, mỗi ${o} nhận ${m} electron (${heSo(p,k)}·${n} = ${heSo(p,o)}·${m}).`}}],
  kl:['VD',r=>{const [M,k,h]=r.pick([['Mg',24,2],['Zn',65,2],['Fe',56,2],['Al',27,3]]),n=r.pick([.1,.2,.3,.4]),V=n*h/2*VM;return{d:`Hoà tan hoàn toàn ${so(n*k)} g ${M} trong dung dịch HCl dư. Biết ${cVM}.`,h:'thể tích khí H2 thu được ở điều kiện chuẩn',a:V,tr:2,u:'L',w:[n*VM===V?2*V:n*VM,V/2,V*1.5],s:`n(${M}) = ${so(n)} mol; mỗi mol ${M} nhường ${h} mol electron, tạo 1 mol H₂ cần 2 mol electron: n(H₂) = ${so(n*h/2)} mol; V = ${so(n*h/2)}·24,79 ${gan(lam(V,2),V)?'=':'≈'} ${so(lam(V,2))} L.`}}],
  hno:['VDC',r=>{const [M,k,h]=r.pick([['Cu',64,2],['Fe',56,3],['Ag',108,1],['Mg',24,2]]),[t,e]=r.pick([['NO',3],['NO2',1]]),n=r.pick([.15,.3,.6,.12]),V=n*h/e*VM;return{d:`Hoà tan hoàn toàn ${so(n*k)} g ${M} trong dung dịch HNO3 dư, thu được khí ${t} (sản phẩm khử duy nhất của HNO3). Biết ${cVM}.`,h:`thể tích khí ${t} thu được ở điều kiện chuẩn`,a:V,tr:2,u:'L',w:[n*VM===V?2.5*V:n*VM,n*h*VM===V?V/3:n*h*VM,V/2],s:`Bảo toàn electron: ${so(n)}·${h} = ${e}·n(${t}) → n(${t}) = ${so(n*h/e)} mol; V ${gan(lam(V,2),V)?'=':'≈'} ${so(lam(V,2))} L.`}}]
});
DB(15,{ds:['VD',r=>{const [p,k,o,n,m]=r.pick(OK.filter(x=>!/FeS2|Fe3O4/.test(x[0]))),a=tongHS(p);return{d:`Cho sơ đồ phản ứng: ${boHS(p)}.`,i:[
  [`${k} là chất khử.`,`${k} là chất oxi hoá.`,`${k} nhường electron.`],[`Mỗi phân tử (hoặc nguyên tử) ${o} nhận ${m} electron.`,`Mỗi phân tử (hoặc nguyên tử) ${o} nhường ${m} electron.`,`${o} là chất oxi hoá.`],
  [`Tỉ lệ số mol ${k} và ${o} phản ứng là ${heSo(p,k)} : ${heSo(p,o)}.`,`Tỉ lệ số mol ${k} và ${o} phản ứng là ${heSo(p,o)===heSo(p,k)?'1 : 3':heSo(p,o)+' : '+heSo(p,k)}.`,`Thăng bằng electron: ${heSo(p,k)}·${n} = ${heSo(p,o)}·${m}.`],[`Tổng hệ số tối giản của phương trình là ${a}.`,`Tổng hệ số tối giản của phương trình là ${a+1}.`,`Phương trình: ${p}.`]]}}]});
DB(15,{qt:['TH',r=>{const [p,k,o,m,ox,n]=r.pick([['Fe + CuSO4 -> FeSO4 + Cu','Fe','CuSO4','Fe^2+','+2',2],['2Al + 3Cl2 -> 2AlCl3','Al','Cl2','Al^3+','+3',3],['2Na + Cl2 -> 2NaCl','Na','Cl2','Na^+','+1',1],['Zn + 2HCl -> ZnCl2 + H2','Zn','HCl','Zn^2+','+2',2],['2Mg + O2 -> 2MgO','Mg','O2','Mg^2+','+2',2],['Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag','Cu','AgNO3','Cu^2+','+2',2]]),x=r.pick([.1,.2,.3,.4]);return{d:`Cho phản ứng: ${p}.`,i:[
  [`Số oxi hoá của ${k} tăng từ 0 lên ${ox}.`,`Số oxi hoá của ${k} giảm từ ${ox} xuống 0.`,`Đơn chất ${k} có số oxi hoá 0, trong hợp chất tạo thành là ${ox}.`],
  [`${o} là chất oxi hoá.`,`${o} là chất khử.`,`${o} nhận electron của ${k}.`],
  [`Quá trình ${k} nhường electron tạo thành ${m} là quá trình oxi hoá.`,`Quá trình ${k} nhường electron tạo thành ${m} là quá trình khử.`,'Quá trình nhường electron là quá trình oxi hoá.'],
  [`Khi ${so(x)} mol ${k} phản ứng hết, số mol electron ${k} nhường là ${so(x*n)} mol.`,`Khi ${so(x)} mol ${k} phản ứng hết, số mol electron ${k} nhường là ${so(x*(n===1?2:1))} mol.`,`1 mol ${k} nhường ${n} mol electron.`]]}}]});
const PTE={'4P + 5O2 -> 2P2O5':['P: 0 → +5, nhường 5e (quá trình oxi hoá)','O2: 0 → −2, nhận 4e (quá trình khử)'],'2Al + 3Cl2 -> 2AlCl3':['Al: 0 → +3, nhường 3e (quá trình oxi hoá)','Cl2: 0 → −1, nhận 2e (quá trình khử)'],'4NH3 + 5O2 -> 4NO + 6H2O':['N: −3 → +2, nhường 5e (quá trình oxi hoá)','O2: 0 → −2, nhận 4e (quá trình khử)'],'Fe2O3 + 3CO -> 2Fe + 3CO2':['C: +2 → +4, nhường 2e (quá trình oxi hoá)','2Fe: +3 → 0, nhận 6e (quá trình khử)'],'3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O':['Cu: 0 → +2, nhường 2e (quá trình oxi hoá)','N: +5 → +2, nhận 3e (quá trình khử)'],'MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O':['2Cl: −1 → 0, nhường 2e (quá trình oxi hoá)','Mn: +4 → +2, nhận 2e (quá trình khử)'],'2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 5Cl2 + 8H2O':['2Cl: −1 → 0, nhường 2e (quá trình oxi hoá)','Mn: +7 → +2, nhận 5e (quá trình khử)']};
TA(15,{
  t1:['VD',r=>{const p=r.pick(Object.keys(PTE)),[a,b]=PTE[p],K={'4P + 5O2 -> 2P2O5':['P','O2'],'2Al + 3Cl2 -> 2AlCl3':['Al','Cl2'],'4NH3 + 5O2 -> 4NO + 6H2O':['NH3','O2'],'Fe2O3 + 3CO -> 2Fe + 3CO2':['CO','Fe2O3'],'3Cu + 8HNO3 -> 3Cu(NO3)2 + 2NO + 4H2O':['Cu','HNO3'],'MnO2 + 4HCl -> MnCl2 + Cl2 + 2H2O':['HCl','MnO2'],'2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 5Cl2 + 8H2O':['HCl','KMnO4']}[p];return{d:`Lập phương trình hoá học của phản ứng sau theo phương pháp thăng bằng electron, chỉ rõ chất khử, chất oxi hoá: ${boHS(p)}.`,p:[['',[[`Chất khử: ${K[0]}; chất oxi hoá: ${K[1]}`,.25],[a,.25],[b,.25],[p,.25]]]]}}],
  t2:['VDC',r=>{const [m,k,n]=r.pick([['Cu',64,.15],['Cu',64,.3],['Mg',24,.3],['Zn',65,.15]]);return{d:`Hoà tan hoàn toàn ${so(n*k)} g ${m} trong dung dịch HNO3 loãng dư, thu được khí NO (sản phẩm khử duy nhất).`,p:[
    ['Viết quá trình oxi hoá, quá trình khử và phương trình hoá học.',[[`${m} -> ${m}^2+ + 2e; N^{+5} + 3e → N^{+2}`,.25],[`3${m} + 8HNO3 -> 3${m}(NO3)2 + 2NO + 4H2O`,.25]]],
    ['Tính thể tích khí NO ở điều kiện chuẩn (1 mol khí chiếm 24,79 L).',[[`n(${m}) = ${so(n)} mol → n(NO) = ${so(n)}·2/3 = ${so(n*2/3)} mol`,.25],[`V = ${so(n*2/3)}·24,79 ${gan(lam(n*2/3*VM,2),n*2/3*VM)?'=':'≈'} ${so(lam(n*2/3*VM,2))} L`,.25]]]]}}]
});
}
