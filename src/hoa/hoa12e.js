/* ================================================================
   Hoá học 12 – Bổ sung sau lần rà soát 12/2026: aspirin, số triglyceride (Bài 1), xăng E5 (Bài 6), điều chế aniline từ benzene (Bài 8),
   thêm tự luận Bài 18, phức chất của nickel (Bài 29)
   ================================================================ */
LY_G=12;
{
/* ---------------- Bài 1 ---------------- */
const PTA='HOC6H4COOH + (CH3CO)2O -> CH3COOC6H4COOH + CH3COOH';
BT(1,{
  asp:['VD',r=>{const m=r.pick([1.38,2.76,13.8,27.6,6.9,69]),h=r.pick([60,70,75,80,90]),a=m/138*180*h/100;return{d:`Aspirin (<i>M</i> = 180) được tổng hợp từ salicylic acid (<i>M</i> = 138) và acetic anhydride theo phương trình: ${PTA}. Hiệu suất phản ứng tính theo salicylic acid là ${h}%.`,h:`khối lượng aspirin thu được từ ${so(m)} kg salicylic acid (acetic anhydride dư)`,a,tr:2,u:'kg',w:[m/138*180,m*h/100,a/(h/100)**2],s:`m = ${so(m)}/138·180·${h}% ${xi(a,2)} kg.`}}],
  vien:['VDC',r=>{const m=r.pick([13.8,27.6,41.4]),h=r.pick([80,75,90]),v=r.pick([81,100,500]),kg=m/138*180*h/100,a=kg*1e6/v/1e3;return{d:`Aspirin (<i>M</i> = 180) được tổng hợp từ salicylic acid (<i>M</i> = 138): ${PTA}. Từ ${so(m)} kg salicylic acid, hiệu suất ${h}%, người ta sản xuất các viên thuốc, mỗi viên chứa ${v} mg aspirin.`,h:'số viên thuốc thu được',a,tr:0,u:'nghìn viên',w:[a/(h/100),a*138/180,a/(h/100)**2],s:`m(aspirin) = ${so(m)}/138·180·${h}% = ${so(lam(kg,4))} kg; số viên = ${so(lam(kg,4))}·10⁶/${v} ${dauB(lam(a,0)*1e3,a*1e3)} ${so(lam(a,0))} nghìn viên.`}}],
  tri:['VD',r=>{const [d,a,s]=r.pick([
    ['Đun nóng glycerol với hỗn hợp gồm stearic acid và palmitic acid (có H2SO4 đặc làm xúc tác). Xét các triglyceride có thể tạo thành.',6,'Hai triglyceride có ba gốc giống nhau; bốn triglyceride chứa cả hai gốc (mỗi trường hợp 2 gốc loại này, 1 gốc loại kia có 2 cách sắp xếp): 2 + 2·2 = 6'],
    ['Thuỷ phân một triglyceride X thu được glycerol, oleic acid và palmitic acid. Xét các công thức cấu tạo có thể có của X.',4,'X chứa cả hai loại gốc: 2 gốc loại này và 1 gốc loại kia (gốc khác loại ở giữa hoặc ở đầu): 2·2 = 4'],
    ['Thuỷ phân một triglyceride X thu được glycerol và ba acid béo khác nhau là stearic acid, palmitic acid, oleic acid. Xét các công thức cấu tạo có thể có của X.',3,'Ba gốc khác nhau, cấu tạo chỉ phụ thuộc gốc nào nối với nguyên tử C ở giữa: 3 cách'],
    ['Thuỷ phân một triglyceride X thu được glycerol, stearic acid và oleic acid theo tỉ lệ mol 1 : 2 : 1. Xét các công thức cấu tạo có thể có của X.',2,'X có 2 gốc stearate và 1 gốc oleate; gốc oleate ở giữa hoặc ở đầu: 2 cách']]);return{d,h:'số công thức cấu tạo thoả mãn (không tính đồng phân hình học, quang học)',a,u:'',w:[1,3,4,5,6,8].filter(x=>x!==a),s:s+'.'}}]
});
DB(1,{asp:['VD',r=>{const n=r.pick([.01,.02,.05]);return{d:'Aspirin có công thức cấu tạo thu gọn CH3COOC6H4COOH (nhóm CH3COO– và nhóm –COOH gắn vào vòng benzene), được dùng làm thuốc giảm đau, hạ sốt.',i:[
  ['Phân tử aspirin có cả nhóm chức ester và nhóm carboxyl.','Phân tử aspirin chỉ có nhóm chức ester.','Nhóm CH3COO– là nhóm chức ester, –COOH là nhóm carboxyl.'],
  ['Công thức phân tử của aspirin là C9H8O4.','Công thức phân tử của aspirin là C9H10O4.','CH3COO (C2H3O2) + C6H4 + COOH (CHO2) = C9H8O4.'],
  ['Trong cơ thể, aspirin bị thuỷ phân tạo thành salicylic acid.','Trong cơ thể, aspirin bị thuỷ phân tạo thành methyl salicylate.','Thuỷ phân nhóm ester: CH3COOC6H4COOH + H2O -> HOC6H4COOH + CH3COOH.'],
  [`${so(180*n)} g aspirin phản ứng tối đa với ${so(3*n)} mol NaOH khi đun nóng.`,`${so(180*n)} g aspirin phản ứng tối đa với ${so(2*n)} mol NaOH khi đun nóng.`,`n(aspirin) = ${so(n)} mol; mỗi phân tử phản ứng với 3 NaOH: nhóm –COOH, nhóm ester và nhóm –OH phenol tạo thành sau thuỷ phân.`]]}}]});
TA(1,{t4:['VD',r=>{const m=r.pick([2.76,6.9,13.8]),h=r.pick([70,75,80,60]),a=m/138*180*h/100;return{d:`Trong phòng thí nghiệm, một nhóm học sinh cho ${so(m)} g salicylic acid (HOC6H4COOH, <i>M</i> = 138) tác dụng với lượng dư acetic anhydride (CH3CO)2O để điều chế aspirin (<i>M</i> = 180).`,p:[
  ['Viết phương trình hoá học và cho biết các nhóm chức có trong phân tử aspirin.',[[PTA,.25],['Aspirin có nhóm chức ester và nhóm carboxyl',.25]]],
  [`Nhóm thu được ${so(lam(a,3))} g aspirin tinh khiết. Tính hiệu suất của phản ứng.`,[[`Theo phương trình: m(aspirin) = ${so(m)}/138·180 = ${so(lam(m/138*180,3))} g`,.25],[`H = ${so(lam(a,3))}/${so(lam(m/138*180,3))}·100% = ${h}%`,.25]]]]}}]});

/* ---------------- Bài 6. Xăng E5 ---------------- */
BT(6,{
  e5:['VDC',r=>{const [nl,p]=r.pick([['mùn cưa chứa 50% cellulose',50],['rơm rạ khô chứa 40% cellulose',40],['sắn khô chứa 70% tinh bột',70],['ngô chứa 72% tinh bột',72]]),m=r.pick([1,2]),h=r.pick([60,70,75,80]),e=m*1e3*p/100/162*92*h/100,a=e/.8/.05/1e3;return{d:`Xăng E5 chứa 5% ethanol về thể tích. Từ ${m} tấn ${nl}, người ta sản xuất ethanol với hiệu suất cả quá trình là ${h}%, rồi dùng toàn bộ lượng ethanol đó để pha xăng E5. Khối lượng riêng của ethanol là 0,8 g/mL.`,h:'thể tích xăng E5 pha được',a,tr:1,u:'m³',w:[a*.05*20*.8,a/2,a/(h/100),a*.64],s:`m(C₂H₅OH) = ${m}·1000·${p}%/162·2·46·${h}% ≈ ${so(lam(e,1))} kg; V(C₂H₅OH) ≈ ${so(lam(e/.8,1))} L; V(E5) = V(C₂H₅OH)/5% ≈ ${so(lam(a,1))} m³.`}}]
});
TA(6,{t3:['VDC',r=>{const V=r.pick([100,200,500]),h=r.pick([72,75,80]),p=r.pick([50,60]),e=V*1e3*.05*.8,a=e/92*162/(h/100)/(p/100)/1e3;return{d:`Xăng sinh học E5 chứa 5% ethanol về thể tích (khối lượng riêng của ethanol là 0,8 kg/L). Một nhà máy sản xuất ethanol từ phế liệu gỗ chứa ${p}% cellulose với hiệu suất cả quá trình là ${h}%.`,p:[
  ['Viết phương trình hoá học của các phản ứng chuyển cellulose thành ethanol.',[['(C6H10O5)_{n} + nH2O → nC6H12O6 (xúc tác acid hoặc enzyme)',.25],['C6H12O6 ->{enzyme} 2C2H5OH + 2CO2',.25]]],
  [`Tính khối lượng phế liệu gỗ cần dùng để có đủ ethanol pha ${V} m³ xăng E5.`,[[`m(C2H5OH) = ${so(V*1e3)}·5%·0,8 = ${so(e)} kg`,.25],[`m(gỗ) = ${so(e)}·162/(2·46)/${h}%/${p}% ≈ ${so(lam(a,1))} tấn`,.25]]]]}}]});

/* ---------------- Bài 8. Điều chế aniline từ benzene ---------------- */
NX(8,{sdb:['TH',r=>{const [q,a,w,s]=r.pick([
  ['Tác nhân và điều kiện của giai đoạn (1) là','HNO3 đặc, H2SO4 đặc, đun nóng.',['NH3, đun nóng.','HNO3 loãng, nhiệt độ thường.','Br2, FeBr3.'],'Giai đoạn (1) là phản ứng nitro hoá benzene.'],
  ['Chất X trong sơ đồ là','nitrobenzene.',['phenol.','bromobenzene.','toluene.'],'Nitro hoá benzene tạo nitrobenzene C₆H₅NO₂.'],
  ['Giai đoạn (2) thuộc loại phản ứng nào?','Khử nhóm –NO2 thành nhóm –NH2.',['Oxi hoá nhóm –NO2.','Thế nguyên tử H của vòng benzene.','Thuỷ phân.'],'Khử nitrobenzene bằng Fe (hoặc Zn, Sn) trong dung dịch HCl.'],
  ['Tác nhân thường dùng cho giai đoạn (2) là','Fe và dung dịch HCl.',['dung dịch KMnO4.','dung dịch NaOH.','HNO3 đặc và H2SO4 đặc.'],'Kim loại trong môi trường acid khử nhóm –NO₂ thành –NH₂ (sau đó xử lí với kiềm).']]);return{q:`Aniline được điều chế từ benzene theo sơ đồ: C6H6 —(1)→ X —(2)→ C6H5NH2. ${q}`,a,w,s}}]});
TA(8,{t4:['VD',r=>{const m=r.pick([7.8,15.6,39,78]),h1=r.pick([80,90]),h2=r.pick([75,80]),a=m/78*93*h1*h2/1e4;return{d:'Trong công nghiệp, aniline được điều chế từ benzene qua hai giai đoạn: nitro hoá benzene, sau đó khử nitrobenzene.',p:[
  ['Viết phương trình hoá học của phản ứng nitro hoá và sơ đồ phản ứng khử (dùng Fe trong dung dịch HCl).',[['C6H6 + HNO3 ->{H₂SO₄ đặc, t°} C6H5NO2 + H2O',.25],['C6H5NO2 + 6[H] —(Fe, HCl)→ C6H5NH2 + 2H2O',.25]]],
  [`Tính khối lượng aniline thu được từ ${so(m)} tấn benzene, biết hiệu suất hai giai đoạn lần lượt là ${h1}% và ${h2}%.`,[[`Hiệu suất chung: ${h1}%·${h2}% = ${so(h1*h2/100)}%`,.25],[`m = ${so(m)}/78·93·${so(h1*h2/100)}% ${xi(a,2)} tấn`,.25]]]]}}]});

/* ---------------- Bài 18. Thêm tự luận ---------------- */
TA(18,{
  t2:['VD',r=>{const [a,b,ta,tb,na,nb]=r.pick([['Na','Mg',98,650,1,2],['Na','Al',98,660,1,3],['K','Ca',64,842,1,2]]);return{d:`Nhiệt độ nóng chảy của ${a} là ${ta} °C, của ${b} là ${tb} °C.`,p:[
    ['Mô tả cấu tạo tinh thể kim loại và nêu bản chất của liên kết kim loại.',[['Các ion dương kim loại ở nút mạng, các electron hoá trị chuyển động tự do trong toàn mạng tinh thể',.25],['Liên kết kim loại là lực hút tĩnh điện giữa các electron hoá trị tự do với các ion dương kim loại',.25]]],
    [`Vì sao nhiệt độ nóng chảy của ${b} cao hơn nhiều so với ${a}?`,[[`${b} có ${nb} electron hoá trị (${a} chỉ có ${na}), ion có điện tích lớn hơn và bán kính nhỏ hơn`,.25],[`Liên kết kim loại trong ${b} bền hơn nên cần nhiều năng lượng hơn để phá vỡ`,.25]]]]}}],
  t3:['VD',r=>{const [k,Z,N]=r.pick([['Na',11,12],['Mg',12,12],['Al',13,14],['Ca',20,20],['K',19,20]]),n=eNgoai(Z);return{d:`Tổng số hạt proton, neutron, electron trong nguyên tử kim loại M là ${2*Z+N}, số hạt mang điện nhiều hơn số hạt không mang điện là ${2*Z-N}.`,p:[
    ['Xác định kim loại M.',[[`2Z + N = ${2*Z+N} và 2Z − N = ${2*Z-N}`,.25],[`Z = ${Z}: M là ${k}`,.25]]],
    ['Viết cấu hình electron của M và của ion tạo thành khi M nhường hết electron hoá trị.',[[`${k}: ${cfg(Z)}`,.25],[`${k}^${n>1?n:''}+: ${cfg(Z-n)}`,.25]]]]}}]
});

/* ---------------- Bài 29. Phức chất của nickel ---------------- */
const NI='Trong dung dịch, ion Ni^{2+} tồn tại ở dạng phức chất [Ni(H2O)6]^{2+} màu xanh lá cây. Nhỏ từ từ dung dịch NH3 vào dung dịch NiSO4, ban đầu xuất hiện kết tủa Ni(OH)2 màu xanh lục, sau đó kết tủa tan trong NH3 dư tạo dung dịch chứa phức chất [Ni(NH3)6]^{2+} màu xanh tím.';
DB(29,{ni:['TH',r=>({d:NI,i:[
  ['Nguyên tử trung tâm trong phức chất tạo thành là Ni^{2+}, phối tử là NH3.','Nguyên tử trung tâm trong phức chất tạo thành là N, phối tử là Ni^{2+}.','Phân tử NH₃ dùng cặp electron riêng của N để liên kết với Ni²⁺.'],
  ['Phức chất [Ni(NH3)6]^{2+} có dạng hình học bát diện.','Phức chất [Ni(NH3)6]^{2+} có dạng hình học tứ diện.','Phức chất có 6 phối tử có dạng bát diện.'],
  ['Kết tủa tan và dung dịch đổi màu là dấu hiệu của phản ứng tạo phức chất.','Kết tủa tan chứng tỏ NH3 là acid mạnh.','NH₃ là phối tử, không phải acid mạnh.'],
  ['So với phức chất ban đầu, cả sáu phối tử H2O đã bị thay thế bởi NH3.','So với phức chất ban đầu, chỉ hai phối tử H2O bị thay thế bởi NH3.','[Ni(H2O)6]^2+ + 6NH3 -> [Ni(NH3)6]^2+ + 6H2O.']]})]});
BT(29,{nin:['VD',r=>{const n=r.pick([.01,.02,.05,.1]),c=r.pick([1,2,5]);return{d:`Ở điều kiện thích hợp, kết tủa Ni(OH)2 (<i>M</i> = 93) tan trong dung dịch NH3 theo phương trình: Ni(OH)2 + 6NH3 -> [Ni(NH3)6](OH)2.`,h:`thể tích dung dịch NH3 ${c} M tối thiểu theo phương trình để hoà tan hết ${so(lam(93*n,2))} g Ni(OH)2`,a:6e3*n/c,u:'mL',w:[4e3*n/c,2e3*n/c,1e3*n/c,12e3*n/c],s:`n(Ni(OH)₂) = ${so(n)} mol; n(NH₃) = 6·${so(n)} = ${so(6*n)} mol; V = ${so(6*n)}/${c} = ${so(6*n/c)} L = ${so(6e3*n/c)} mL.`}}]});
TA(29,{t3:['VD',r=>({d:'Nhỏ từ từ dung dịch NH3 đến dư vào ống nghiệm chứa dung dịch NiSO4. Ban đầu có kết tủa Ni(OH)2 màu xanh lục, sau đó kết tủa tan tạo dung dịch màu xanh tím chứa phức chất có 6 phối tử NH3.',p:[
  ['Viết công thức phức chất aqua của Ni^{2+} (có 6 phối tử) và phức chất tạo thành khi NH3 dư; cho biết dạng hình học của chúng.',[['[Ni(H2O)6]^{2+} và [Ni(NH3)6]^{2+}',.25],['Cả hai đều có dạng bát diện',.25]]],
  ['Nêu các dấu hiệu chứng tỏ có phản ứng tạo phức chất và viết phương trình hoá học của phản ứng thế phối tử (từ phức chất aqua).',[['Kết tủa bị hoà tan, màu dung dịch thay đổi',.25],['[Ni(H2O)6]^2+ + 6NH3 -> [Ni(NH3)6]^2+ + 6H2O',.25]]]]})]});
}
