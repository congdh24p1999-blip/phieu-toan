/* ================================================================
   Hoá học 10 – Phần bổ sung sau lần rà soát 12/2026: bài Mở đầu (SGK không đánh số, ghép vào Bài 1), lịch sử bảng tuần hoàn,
   công thức electron và công thức Lewis, đồ thị nồng độ, bộ dụng cụ điều chế chlorine, thêm tự luận cho các bài 5 – 13
   ================================================================ */
LY_G=10;
{
/* ---------------- Mở đầu (ghép vào Bài 1) ---------------- */
const PMD=[
  ['Hoá học nghiên cứu thành phần, cấu trúc, tính chất và sự biến đổi của các chất.','Hoá học chỉ nghiên cứu các chất do con người tạo ra.','Đối tượng của hoá học gồm cả chất vô cơ, hữu cơ, vật liệu tự nhiên và nhân tạo.'],
  ['Phương pháp thực nghiệm đóng vai trò cốt lõi trong nghiên cứu hoá học.','Trong nghiên cứu hoá học, giả thuyết không cần kiểm chứng bằng thí nghiệm.','Mọi giả thuyết và mô hình đều phải được kiểm chứng bằng thực nghiệm.'],
  ['Phương pháp mô hình được dùng để mô tả cấu tạo của các hạt quá nhỏ như nguyên tử, phân tử.','Phương pháp mô hình chỉ được dùng để mô tả các vật thể nhìn thấy bằng mắt thường.','Mô hình hành tinh nguyên tử của Rutherford là một ví dụ.'],
  ['Hoá học có mối liên hệ chặt chẽ với vật lí, sinh học và địa chất.','Hoá học là ngành khoa học tách biệt hoàn toàn với vật lí và sinh học.','Các ngành khoa học tự nhiên đều nghiên cứu về chất và vật thể.'],
  ['Phân bón, thuốc chữa bệnh, chất tẩy rửa đều là sản phẩm có vai trò của hoá học.','Hoá học không có vai trò trong sản xuất nông nghiệp.','Phân bón hoá học, thuốc bảo vệ thực vật giúp tăng năng suất cây trồng.'],
  ['Nếu kết quả thí nghiệm không phù hợp với giả thuyết thì cần xem lại giả thuyết.','Nếu kết quả thí nghiệm không phù hợp với giả thuyết thì cần sửa số liệu cho khớp với giả thuyết.','Số liệu thí nghiệm phải trung thực; giả thuyết sai thì quay lại bước đặt giả thuyết.']];
LT(1,'md','NB','đối tượng và phương pháp nghiên cứu hoá học',PMD);
CH(1,{
  dtg:['NB',[
    ['Quá trình nào sau đây có sự biến đổi hoá học của chất?','Đốt cháy khí gas để đun nấu.',['Nước đá tan thành nước lỏng.','Hoà tan đường vào nước.','Cồn bay hơi khi mở nắp lọ.'],'Khí gas cháy tạo ra chất mới là carbon dioxide và nước; các quá trình còn lại chỉ thay đổi trạng thái.'],
    ['Đối tượng nghiên cứu nào sau đây thuộc lĩnh vực hoá học?','Sự tạo thành gỉ sắt khi để sắt ngoài không khí ẩm.',['Quỹ đạo chuyển động của các hành tinh.','Sự truyền sóng âm trong không khí.','Quá trình phân chia tế bào của sinh vật.'],'Hoá học nghiên cứu thành phần, cấu trúc, tính chất và sự biến đổi của các chất.'],
    ['Quá trình nào sau đây <b>không</b> có sự biến đổi hoá học của chất?','Làm đông đặc nước trong tủ lạnh.',['Lên men nho thành rượu vang.','Đốt than trong lò.','Sắt bị gỉ khi để ngoài trời mưa.'],'Nước đông đặc chỉ thay đổi trạng thái, không tạo ra chất mới.'],
    ['Để mô tả cấu tạo rỗng của nguyên tử, Rutherford coi các electron quay quanh hạt nhân như các hành tinh quay quanh Mặt Trời. Phương pháp nghiên cứu được sử dụng là','phương pháp mô hình.',['phương pháp thống kê.','phương pháp phỏng vấn.','phương pháp phân tích hoá học.'],'Mô hình giúp hình dung các hạt quá nhỏ, không quan sát được bằng mắt thường.']]]
});
const QT=['Quan sát và đặt câu hỏi','Đặt ra giả thuyết khoa học','Lập kế hoạch thí nghiệm','Tiến hành thí nghiệm','Phân tích kết quả thí nghiệm','So sánh kết quả với giả thuyết','Báo cáo kết quả'];
NX(1,{
  qt:['NB',r=>{const i=r.int(0,5);return{q:`Trong quy trình nghiên cứu hoá học, sau bước “${QT[i]}” là bước nào?`,a:QT[i+1]+'.',w:r.shuffle(QT.filter((_,j)=>j!==i&&j!==i+1)).slice(0,4).map(x=>x+'.'),s:`Trình tự: ${QT.map((x,j)=>`(${j+1}) ${x.charAt(0).toLowerCase()+x.slice(1)}`).join('; ')}.`}}],
  buoc:['TH',r=>{const [v,k]=r.pick([['Bạn Nam cho rằng nước rửa bát X sạch dầu mỡ hơn Y vì X chứa nhiều chất hoạt động bề mặt hơn.',1],['Bạn Hoa nhận thấy đinh sắt để ngoài mưa bị gỉ, còn đinh sắt trong hộp khô thì không, và tự hỏi vì sao.',0],['Nhóm học sinh liệt kê hoá chất, dụng cụ và phân công công việc cho từng bạn trước buổi thực hành.',2],['Bạn Lan lập bảng và vẽ đồ thị từ các số liệu đo được để tìm quy luật.',4],['Bạn Minh trình bày trước lớp mục đích, cách làm và kết luận rút ra từ thí nghiệm của nhóm.',6]]);return{q:`${v} Việc làm này thuộc bước nào của quy trình nghiên cứu hoá học?`,a:QT[k]+'.',w:r.shuffle(QT.filter((_,j)=>j!==k)).slice(0,4).map(x=>x+'.'),s:`Đây là bước ${k+1} của quy trình: ${QT[k].charAt(0).toLowerCase()+QT[k].slice(1)}.`}}]
});
TA(1,{t3:['VD',r=>{const [d,g,t]=r.pick([
  ['Một học sinh thấy đinh sắt ngâm trong nước muối bị gỉ nhanh hơn đinh sắt ngâm trong nước cất.','Muối ăn hoà tan trong nước làm sắt bị gỉ nhanh hơn','Lấy hai đinh sắt giống nhau, đã làm sạch; ngâm một đinh trong nước cất, một đinh trong nước muối, cùng thể tích, cùng nhiệt độ'],
  ['Một học sinh thấy viên thuốc sủi tan trong nước nóng nhanh hơn trong nước lạnh.','Nhiệt độ của nước càng cao thì viên sủi tan càng nhanh','Lấy hai viên sủi giống nhau, thả vào hai cốc nước cùng thể tích nhưng khác nhiệt độ'],
  ['Một học sinh thấy táo cắt ra để ngoài không khí bị thâm, còn táo ngâm trong nước chanh thì ít bị thâm.','Nước chanh ngăn cản phản ứng làm thâm táo với oxygen trong không khí','Lấy hai miếng táo giống nhau, một miếng phủ nước chanh, một miếng để nguyên, đặt cùng chỗ']]);return{d:`${d} Hãy vận dụng quy trình nghiên cứu hoá học:`,p:[
  ['Nêu câu hỏi nghiên cứu và một giả thuyết phù hợp.',[['Câu hỏi: vì sao có sự khác nhau giữa hai trường hợp trên?',.25],[`Giả thuyết: ${g.charAt(0).toLowerCase()+g.slice(1)} (chấp nhận giả thuyết hợp lí khác)`,.25]]],
  ['Đề xuất một thí nghiệm để kiểm chứng giả thuyết và cho biết khi nào thì chấp nhận giả thuyết.',[[t,.25],['So sánh hiện tượng (thời gian) ở hai mẫu; kết quả khác nhau đúng như dự đoán thì chấp nhận giả thuyết, ngược lại phải đặt giả thuyết khác',.25]]]]}}]});

/* ---------------- Bài 5. Lịch sử bảng tuần hoàn; thêm tự luận ---------------- */
CH(5,{ls:['NB',[
  ['Năm 1869, Mendeleev sắp xếp các nguyên tố hoá học vào bảng tuần hoàn theo chiều tăng dần của','khối lượng nguyên tử.',['điện tích hạt nhân.','số neutron.','độ âm điện.'],'Khi đó chưa biết cấu tạo nguyên tử; ngày nay các nguyên tố xếp theo chiều tăng điện tích hạt nhân.'],
  ['Bảng tuần hoàn hiện đại sắp xếp các nguyên tố theo chiều tăng dần của','điện tích hạt nhân nguyên tử.',['khối lượng nguyên tử.','bán kính nguyên tử.','số electron hoá trị.'],'Đây là nguyên tắc thứ nhất của bảng tuần hoàn hiện đại.'],
  ['Người để trống một số ô trong bảng tuần hoàn và dự đoán tính chất của các nguyên tố chưa được tìm ra là','D. I. Mendeleev.',['A. Lavoisier.','E. Rutherford.','J. W. Döbereiner.'],'Các nguyên tố tìm ra sau này có tính chất phù hợp với dự đoán của Mendeleev.'],
  ['Năm 1829, nhà khoa học nào đã phân loại các nguyên tố thành các nhóm có tính chất hoá học giống nhau, ví dụ nhóm lithium, sodium, potassium?','J. W. Döbereiner.',['J. Newlands.','A. Lavoisier.','D. I. Mendeleev.'],'Newlands (1866) xếp theo quãng tám; Lavoisier (1789) chia 33 nguyên tố thành chất khí, kim loại, phi kim và “đất”.'],
  ['Tính đến nay, bảng tuần hoàn các nguyên tố hoá học có số nguyên tố là','118.',['92.','103.','120.'],'Từ năm 2016, bảng tuần hoàn có đủ 118 nguyên tố.']]]});
const LOAI5=z=>{const n=eNgoai(z);return n===8||z===2?'khí hiếm':n<=3?'kim loại':'phi kim'};
TA(5,{
  t2:['VD',r=>{const a=r.pick([7,8,11,12,14,15,16]),b=a+1,t=a+b;return{d:`X và Y là hai nguyên tố đứng kế tiếp nhau trong cùng một chu kì, tổng số proton trong hạt nhân nguyên tử của X và Y là ${t} (Z của X nhỏ hơn Z của Y).`,p:[
    ['Tìm số hiệu nguyên tử của X và Y.',[[`Z(Y) = Z(X) + 1 và Z(X) + Z(Y) = ${t}`,.25],[`Z(X) = ${a} (${KH[a]}), Z(Y) = ${b} (${KH[b]})`,.25]]],
    ['Viết cấu hình electron, xác định vị trí (chu kì, nhóm) của X và Y trong bảng tuần hoàn.',[[`X: ${cfg(a)}, chu kì ${chuKi(a)}, nhóm ${nhomA(a)}`,.25],[`Y: ${cfg(b)}, chu kì ${chuKi(b)}, nhóm ${nhomA(b)}`,.25]]]]}}],
  t3:['VD',r=>{const a=r.pick([3,4,5,6,7,8,9,11,12]),b=a+8,t=a+b;return{d:`Hai nguyên tố A và B thuộc cùng một nhóm A, ở hai chu kì liên tiếp (chu kì 2 và 3 hoặc chu kì 3 và 4), có số hiệu nguyên tử hơn kém nhau 8 đơn vị. Tổng số hiệu nguyên tử của A và B là ${t} (Z của A nhỏ hơn Z của B).`,p:[
    ['Xác định A và B.',[[`Z(B) = Z(A) + 8 nên Z(A) = (${t} − 8)/2 = ${a}, Z(B) = ${b}`,.25],[`A là ${KH[a]}, B là ${KH[b]}`,.25]]],
    ['Viết cấu hình electron của B. Vì sao A và B có tính chất hoá học tương tự nhau?',[[`B: ${cfg(b)}`,.25],[`Nguyên tử A và B đều có ${eNgoai(a)} electron hoá trị ở lớp ngoài cùng`,.25]]]]}}],
  t4:['TH',r=>{const z=r.pick([24,25,26,27,28,29,21,22]),c=cauHinh(z),d=c.find(x=>x[0]==='3d')[1],s=c.find(x=>x[0]==='4s')[1],n=d+s,nh=n<=7?LAMA[n]+'B':n<=10?'VIIIB':LAMA[n-10]+'B';return{d:`Nguyên tử của nguyên tố ${KH[z]} có Z = ${z}.`,p:[
    ['Viết cấu hình electron nguyên tử và cho biết số electron hoá trị.',[[cfg(z),.25],[`Electron hoá trị thuộc phân lớp 3d và 4s: ${d} + ${s} = ${n}`,.25]]],
    ['Xác định vị trí (ô, chu kì, nhóm) và cho biết đây là nguyên tố s, p, d hay f.',[[`Ô ${z}, chu kì 4, nhóm ${nh}`,.25],['Electron cuối cùng điền vào phân lớp 3d theo thứ tự mức năng lượng nên là nguyên tố d',.25]]]]}}]
});

/* ---------------- Bài 6. Thêm tự luận ---------------- */
TA(6,{
  t2:['VD',r=>{const [a,b,c]=r.pick([[11,12,19],[12,13,20],[16,17,8],[15,16,8],[17,16,9]]),L=[a,b,c],bk=L.slice().sort((x,y)=>chuKi(y)-chuKi(x)||x-y);return{d:`Cho các nguyên tố X (Z = ${a}), Y (Z = ${b}) và R (Z = ${c}).`,p:[
    ['Viết cấu hình electron và xác định chu kì, nhóm của mỗi nguyên tố.',[[L.map((z,i)=>`${'XYR'[i]}: ${cfg(z)}`).join('; '),.25],[L.map((z,i)=>`${'XYR'[i]}: chu kì ${chuKi(z)}, nhóm ${nhomA(z)}`).join('; '),.25]]],
    ['Sắp xếp các nguyên tố theo chiều giảm dần bán kính nguyên tử và giải thích.',[[bk.map(z=>'XYR'[L.indexOf(z)]).join(' > '),.25],['Trong một chu kì, điện tích hạt nhân tăng làm bán kính giảm; trong một nhóm A, số lớp electron tăng làm bán kính tăng',.25]]]]}}],
  t3:['VD',r=>{const [a,b]=r.pick([[11,17],[12,16],[13,17],[19,17],[12,17],[11,16]]),n=eNgoai(a),m=8-eNgoai(b),q=k=>k>1?k:'';return{d:`Xét nguyên tử ${KH[a]} (Z = ${a}) và ${KH[b]} (Z = ${b}).`,p:[
    [`So sánh bán kính của nguyên tử ${KH[a]} với ion ${KH[a]}^${q(n)}+. Giải thích.`,[[`Bán kính ${KH[a]} lớn hơn ${KH[a]}^${q(n)}+`,.25],[`Khi nhường ${n} electron, ion chỉ còn ${chuKi(a)-1} lớp electron, ít hơn nguyên tử một lớp`,.25]]],
    [`So sánh bán kính của nguyên tử ${KH[b]} với ion ${KH[b]}^${q(m)}-. Giải thích.`,[[`Bán kính ${KH[b]} nhỏ hơn ${KH[b]}^${q(m)}-`,.25],[`Ion có cùng điện tích hạt nhân nhưng nhiều hơn ${m} electron, các electron đẩy nhau mạnh hơn nên lớp vỏ dãn ra`,.25]]]]}}]
});

/* ---------------- Bài 7. Thêm tự luận ---------------- */
TA(7,{
  t2:['VD',r=>{const [X,ct,M,kl,n,hy,pt]=r.pick([['S','RO3',32,3,'VIA','H2SO4','SO3 + H2O -> H2SO4'],['P','R2O5',31,5,'VA','H3PO4','P2O5 + 3H2O -> 2H3PO4'],['N','R2O5',14,5,'VA','HNO3','N2O5 + H2O -> 2HNO3'],['Cl','R2O7',35.5,7,'VIIA','HClO4','Cl2O7 + H2O -> 2HClO4']]),h=ct[1]==='2'?2:1,p=lam(kl*16/(h*M+kl*16)*100,2);return{d:`Oxide ứng với hoá trị cao nhất của nguyên tố R có công thức ${ct}, trong đó oxygen chiếm ${so(p)}% về khối lượng.`,p:[
    ['Xác định nguyên tố R.',[[`${kl}·16/(${h>1?h+'·':''}M + ${kl}·16) = ${so(p)}/100`,.25],[`M ≈ ${so(M)}: R là ${X}`,.25]]],
    ['Viết phương trình hoá học của oxide trên với nước và cho biết tính chất của hydroxide tạo thành.',[[pt,.25],[`${hy} có tính acid mạnh hoặc trung bình, làm quỳ tím chuyển đỏ`.replace('mạnh hoặc trung bình',X==='P'?'trung bình':'mạnh'),.25]]]]}}],
  t3:['VD',r=>{const [A,ka,pa]=r.pick([['Na2O','NaOH','Na2O + H2O -> 2NaOH'],['K2O','KOH','K2O + H2O -> 2KOH']]);return{d:`Có ba chất bột màu trắng đựng trong ba lọ mất nhãn: ${A}, Al2O3 và P2O5.`,p:[
    ['Trình bày cách phân biệt ba chất bột trên, chỉ dùng nước và quỳ tím.',[['Lấy mẫu thử, cho nước vào: chất không tan là Al2O3',.25],[`Nhúng quỳ tím vào hai dung dịch: quỳ tím hoá xanh là ${A}, hoá đỏ là P2O5`,.25]]],
    ['Viết các phương trình hoá học đã xảy ra.',[[pa,.25],['P2O5 + 3H2O -> 2H3PO4',.25]]]]}}]
});

/* ---------------- Bài 8. Định luật tuần hoàn; so sánh với nguyên tố lân cận ---------------- */
CH(8,{nd:['NB',[
  ['Theo định luật tuần hoàn, tính chất của các nguyên tố và đơn chất biến đổi tuần hoàn theo chiều tăng của','điện tích hạt nhân nguyên tử.',['khối lượng nguyên tử.','số neutron trong hạt nhân.','bán kính nguyên tử.'],'Nội dung định luật tuần hoàn.'],
  ['Biết vị trí của một nguyên tố nhóm A trong bảng tuần hoàn thì suy ra được số lớp electron của nguyên tử dựa vào','số thứ tự chu kì.',['số thứ tự nhóm.','số thứ tự ô.','nguyên tử khối.'],'Số lớp electron bằng số thứ tự chu kì; số electron lớp ngoài cùng của nguyên tố nhóm A bằng số thứ tự nhóm.'],
  ['Nguyên nhân của sự biến đổi tuần hoàn tính chất các nguyên tố là sự biến đổi tuần hoàn của','cấu hình electron lớp ngoài cùng của nguyên tử.',['số khối của hạt nhân.','khối lượng nguyên tử.','số hạt neutron.'],'Sau mỗi chu kì, cấu hình electron lớp ngoài cùng lặp lại.'],
  ['Từ vị trí của nguyên tố trong bảng tuần hoàn <b>không</b> thể suy ra trực tiếp','số neutron trong hạt nhân.',['số proton trong hạt nhân.','cấu hình electron nguyên tử.','tính kim loại hay phi kim.'],'Vị trí cho biết Z; số neutron còn phụ thuộc vào số khối của từng đồng vị.']]]});
NX(8,{
  lc:['TH',r=>{const [x,L,dung]=r.pick([['Mg',['Na','Al','Ca'],1],['Al',['Mg','Si','B'],1],['K',['Na','Ca','Li'],1],['S',['P','Cl','O'],0],['P',['Si','S','N'],0],['Cl',['S','F','Br'],0]]);
    /* thứ tự: [kim loại mạnh hơn/ phi kim yếu hơn…] viết tay để không phụ thuộc phép so sánh gần đúng */
    const C={Mg:['Tính kim loại của Mg mạnh hơn Al nhưng yếu hơn Na.',['Tính kim loại của Mg mạnh hơn Na.','Tính kim loại của Mg mạnh hơn Ca.','Tính kim loại của Mg yếu hơn Al.']],Al:['Tính kim loại của Al yếu hơn Mg nhưng mạnh hơn B.',['Tính kim loại của Al mạnh hơn Mg.','Tính kim loại của Al yếu hơn Si.','Tính kim loại của Al yếu hơn B.']],K:['Tính kim loại của K mạnh hơn cả Na và Ca.',['Tính kim loại của K yếu hơn Na.','Tính kim loại của K yếu hơn Ca.','Tính kim loại của K yếu hơn Li.']],S:['Tính phi kim của S mạnh hơn P nhưng yếu hơn Cl.',['Tính phi kim của S mạnh hơn Cl.','Tính phi kim của S mạnh hơn O.','Tính phi kim của S yếu hơn P.']],P:['Tính phi kim của P mạnh hơn Si nhưng yếu hơn N.',['Tính phi kim của P mạnh hơn S.','Tính phi kim của P mạnh hơn N.','Tính phi kim của P yếu hơn Si.']],Cl:['Tính phi kim của Cl mạnh hơn S nhưng yếu hơn F.',['Tính phi kim của Cl mạnh hơn F.','Tính phi kim của Cl yếu hơn Br.','Tính phi kim của Cl yếu hơn S.']]}[x];
    return{q:`Dựa vào vị trí trong bảng tuần hoàn, so sánh nguyên tố ${x} với các nguyên tố lân cận ${ds(L,', ')}. Phát biểu nào sau đây đúng?`,a:C[0],w:C[1],s:dung?'Trong một chu kì, tính kim loại giảm từ trái sang phải; trong một nhóm A, tính kim loại tăng từ trên xuống dưới.':'Trong một chu kì, tính phi kim tăng từ trái sang phải; trong một nhóm A, tính phi kim giảm từ trên xuống dưới.'}}],
  hyd:['TH',r=>{const [L,k]=r.pick([[['NaOH','Mg(OH)2','Al(OH)3'],0],[['KOH','NaOH','LiOH'],0],[['HClO4','H2SO4','H3PO4'],1]]);return{q:`Thứ tự nào sau đây xếp đúng theo chiều ${k?'tính acid':'tính base'} giảm dần?`,a:L.join(', ')+'.',w:[[1,0,2],[2,1,0],[0,2,1],[1,2,0]].map(p=>p.map(i=>L[i]).join(', ')+'.'),s:k?'Trong chu kì 3, từ P đến Cl tính acid của hydroxide ứng với hoá trị cao nhất tăng dần.':L[0]==='KOH'?'Trong nhóm IA, từ Li đến K tính kim loại tăng nên tính base của hydroxide tăng dần.':'Trong chu kì 3, từ Na đến Al tính base của hydroxide giảm dần.'}}]
});
TA(8,{
  t2:['VD',r=>{const [k,M,o]=r.pick([['Na',23,'NaOH'],['K',39,'KOH'],['Li',7,'LiOH']]),n=r.pick([.1,.2,.3,.4]),V=lam(n/2*VM,4);return{d:`Cho ${so(lam(n*M,2))} g kim loại M thuộc nhóm IA tác dụng hết với nước dư, thu được ${so(V)} L khí H2 (điều kiện chuẩn, 1 mol khí chiếm 24,79 L).`,p:[
    ['Viết phương trình hoá học và tính số mol kim loại M.',[['2M + 2H₂O → 2MOH + H₂',.25],[`n(H2) = ${so(n/2)} mol nên n(M) = ${so(n)} mol`,.25]]],
    ['Xác định kim loại M và nêu vị trí của M trong bảng tuần hoàn.',[[`M = ${so(lam(n*M,2))}/${so(n)} = ${M}: ${k}`,.25],[`${k}: ô ${KH.indexOf(k)}, chu kì ${chuKi(KH.indexOf(k))}, nhóm IA`,.25]]]]}}],
  t3:['TH',r=>{const [a,b,c,kl]=r.pick([['Na','Mg','Al',1],['Li','Na','K',2],['P','S','Cl',3],['F','Cl','Br',4]]);const T1={1:['Tính kim loại giảm dần: Na > Mg > Al','Cùng chu kì 3, điện tích hạt nhân tăng, bán kính giảm nên khả năng nhường electron giảm','NaOH, Mg(OH)2, Al(OH)3','Tính base giảm dần từ NaOH đến Al(OH)3'],2:['Tính kim loại tăng dần: Li < Na < K','Cùng nhóm IA, số lớp electron tăng, bán kính tăng nên khả năng nhường electron tăng','LiOH, NaOH, KOH','Tính base tăng dần từ LiOH đến KOH'],3:['Tính phi kim tăng dần: P < S < Cl','Cùng chu kì 3, điện tích hạt nhân tăng, bán kính giảm nên khả năng nhận electron tăng','H3PO4, H2SO4, HClO4','Tính acid tăng dần từ H3PO4 đến HClO4'],4:['Tính phi kim giảm dần: F > Cl > Br','Cùng nhóm VIIA, số lớp electron tăng, bán kính tăng nên khả năng nhận electron giảm','HF, HCl, HBr','Trong phân tử, độ phân cực của liên kết H–X giảm dần từ HF đến HBr do độ âm điện giảm']}[kl];return{d:`Cho ba nguyên tố ${a}, ${b}, ${c}.`,p:[
    [`So sánh tính ${kl<3?'kim loại':'phi kim'} của ba nguyên tố và giải thích dựa vào vị trí trong bảng tuần hoàn.`,[[T1[0],.25],[T1[1],.25]]],
    [kl===4?'Viết công thức hợp chất với hydrogen của ba nguyên tố và so sánh độ phân cực của liên kết trong các phân tử đó.':`Viết công thức hydroxide ứng với hoá trị cao nhất của ba nguyên tố và so sánh tính ${kl<3?'base':'acid'} của chúng.`,[[T1[2],.25],[T1[3],.25]]]]}}]
});

/* ---------------- Bài 10. Thêm tự luận ---------------- */
TA(10,{
  t2:['TH',r=>{const [t,m,h]=r.pick([['F2','Mỗi nguyên tử F (Z = 9) có 7 electron lớp ngoài cùng, cần thêm 1 electron','Hai nguyên tử F, mỗi nguyên tử góp 1 electron tạo 1 cặp electron dùng chung; mỗi F có 8 electron lớp ngoài cùng, giống Ne'],['N2','Mỗi nguyên tử N (Z = 7) có 5 electron lớp ngoài cùng, cần thêm 3 electron','Hai nguyên tử N, mỗi nguyên tử góp 3 electron tạo 3 cặp electron dùng chung; mỗi N có 8 electron lớp ngoài cùng, giống Ne'],['H2O','O (Z = 8) có 6 electron lớp ngoài cùng, cần thêm 2 electron; H cần thêm 1 electron','Nguyên tử O góp 2 electron với 2 nguyên tử H tạo 2 cặp electron dùng chung; O có 8 electron (giống Ne), H có 2 electron (giống He)'],['NH3','N (Z = 7) có 5 electron lớp ngoài cùng, cần thêm 3 electron; H cần thêm 1 electron','Nguyên tử N góp 3 electron với 3 nguyên tử H tạo 3 cặp electron dùng chung; N có 8 electron (giống Ne), H có 2 electron (giống He)'],['HCl','Cl (Z = 17) có 7 electron lớp ngoài cùng, cần thêm 1 electron; H cần thêm 1 electron','Mỗi nguyên tử góp 1 electron tạo 1 cặp electron dùng chung; Cl có 8 electron (giống Ar), H có 2 electron (giống He)']]);return{d:`Vận dụng quy tắc octet để giải thích sự hình thành phân tử ${t}.`,p:[
    ['Mỗi nguyên tử trong phân tử cần thêm bao nhiêu electron để đạt cấu hình bền vững của khí hiếm?',[[m,.5]]],
    ['Mô tả sự góp chung electron và số electron lớp ngoài cùng của mỗi nguyên tử sau khi tạo thành phân tử.',[[h,.5]]]]}}],
  t3:['TH',r=>{const z=r.pick([11,12,13,16,17,9,8,19,20]),n=eNgoai(z),kl=n<=3,m=kl?n:8-n,q=m>1?m:'';return{d:`Nguyên tử nguyên tố X có cấu hình electron ${cfg(z)}.`,p:[
    ['Theo quy tắc octet, nguyên tử X có xu hướng nhường hay nhận bao nhiêu electron? Vì sao?',[[`Có ${n} electron lớp ngoài cùng nên dễ ${kl?'nhường':'nhận thêm'} ${m} electron`,.25],[`để đạt cấu hình electron của khí hiếm ${KH[kl?z-n:z+m]}`,.25]]],
    ['Viết quá trình tạo thành ion và cấu hình electron của ion đó.',[[kl?`X → X^${q}+ + ${q}e`:`X + ${q}e → X^${q}-`,.25],[cfg(kl?z-n:z+m),.25]]]]}}]
});

/* ---------------- Bài 11. Thêm tự luận ---------------- */
TA(11,{
  t2:['VD',r=>{const [M,Mm,q,X,Mx,h,p,mu]=r.pick([['Na',23,1,'Cl',35.5,1,'2Na + Cl2 ->{t°} 2NaCl','NaCl'],['K',39,1,'Cl',35.5,1,'2K + Cl2 ->{t°} 2KCl','KCl'],['Mg',24,2,'Cl',35.5,2,'Mg + Cl2 ->{t°} MgCl2','MgCl2'],['Ca',40,2,'Cl',35.5,2,'Ca + Cl2 ->{t°} CaCl2','CaCl2'],['Mg',24,2,'O',16,1,'2Mg + O2 ->{t°} 2MgO','MgO']]),n=r.pick([.1,.2,.05]),m=n*(Mm+h*Mx);return{d:`Đốt cháy hoàn toàn ${so(n*Mm)} g ${M} trong khí ${X==='O'?'oxygen':'chlorine'} dư, thu được hợp chất ion Y.`,p:[
    [`Viết phương trình hoá học và cho biết Y gồm những ion nào.`,[[p,.25],[`${mu} gồm cation ${M}^${q>1?q:''}+ và anion ${X}^${X==='O'?2:''}-`,.25]]],
    [`Tính số mol electron mà ${M} đã nhường và khối lượng của Y.`,[[`n(${M}) = ${so(n)} mol nên nhường ${so(n*q)} mol electron`,.25],[`m(${mu}) = ${so(n)}·${so(Mm+h*Mx)} = ${so(m)} g`,.25]]]]}}],
  t3:['VD',r=>{const [a,ta,b,tb,ly]=r.pick([['NaCl',801,'MgO',2852,'Mg^2+ và O^2- có điện tích lớn hơn Na^+ và Cl^-'],['KCl',770,'CaO',2613,'Ca^2+ và O^2- có điện tích lớn hơn K^+ và Cl^-'],['NaCl',801,'CaO',2613,'Ca^2+ và O^2- có điện tích lớn hơn Na^+ và Cl^-']]);return{d:`Nhiệt độ nóng chảy của ${a} là ${ta} °C, của ${b} là ${so(tb)} °C.`,p:[
    ['Vì sao các hợp chất ion thường có nhiệt độ nóng chảy cao? Vì sao hai chất trên có nhiệt độ nóng chảy chênh lệch nhiều?',[['Trong tinh thể, các ion trái dấu hút nhau bằng lực hút tĩnh điện mạnh, cần nhiều năng lượng để phá vỡ',.25],[`${ly} nên lực hút giữa các ion trong ${b} mạnh hơn`,.25]]],
    [`${a} ở trạng thái rắn không dẫn điện nhưng khi nóng chảy lại dẫn điện. Giải thích.`,[['Ở trạng thái rắn, các ion bị giữ chặt ở các nút mạng, không di chuyển được',.25],['Khi nóng chảy, các ion chuyển động tự do nên dẫn được điện',.25]]]]}}]
});

/* ---------------- Bài 12. Công thức electron, công thức Lewis ---------------- */
/* A: [kí hiệu, x, y]; B: [i, j, số cặp dùng chung]; R: cặp electron riêng [nguyên tử, hướng] (L, R, U, D) */
const LW={
  HCl:{A:[['H',0,0],['Cl',1,0]],B:[[0,1,1]],R:[[1,'U'],[1,'D'],[1,'R']]},
  HF:{A:[['H',0,0],['F',1,0]],B:[[0,1,1]],R:[[1,'U'],[1,'D'],[1,'R']]},
  Cl2:{A:[['Cl',0,0],['Cl',1,0]],B:[[0,1,1]],R:[[0,'U'],[0,'D'],[0,'L'],[1,'U'],[1,'D'],[1,'R']]},
  O2:{A:[['O',0,0],['O',1,0]],B:[[0,1,2]],R:[[0,'U'],[0,'D'],[1,'U'],[1,'D']]},
  N2:{A:[['N',0,0],['N',1,0]],B:[[0,1,3]],R:[[0,'L'],[1,'R']]},
  H2O:{A:[['O',1,0],['H',0,0],['H',2,0]],B:[[0,1,1],[0,2,1]],R:[[0,'U'],[0,'D']]},
  H2S:{A:[['S',1,0],['H',0,0],['H',2,0]],B:[[0,1,1],[0,2,1]],R:[[0,'U'],[0,'D']]},
  NH3:{A:[['N',1,0],['H',0,0],['H',2,0],['H',1,1]],B:[[0,1,1],[0,2,1],[0,3,1]],R:[[0,'U']]},
  CH4:{A:[['C',1,1],['H',0,1],['H',2,1],['H',1,0],['H',1,2]],B:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],R:[]},
  CO2:{A:[['C',1,0],['O',0,0],['O',2,0]],B:[[0,1,2],[0,2,2]],R:[[1,'U'],[1,'D'],[2,'U'],[2,'D']]},
  HCN:{A:[['C',1,0],['H',0,0],['N',2,0]],B:[[0,1,1],[0,2,3]],R:[[2,'R']]},
  C2H2:{A:[['C',1,0],['C',2,0],['H',0,0],['H',3,0]],B:[[0,1,3],[0,2,1],[1,3,1]],R:[]}
};
/* ve = 0: công thức electron (cặp dùng chung là hai chấm); ve = 1: công thức Lewis (cặp dùng chung là gạch nối) */
function hinhLewis(m,ve,ten){
  const o=44,mx=Math.max(...m.A.map(a=>a[1])),my=Math.max(...m.A.map(a=>a[2])),X=v=>28+v*o,Y=v=>28+v*o,ch=(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.9" fill="#000"/>`;let s='';
  for(const [i,j,b] of m.B){const p=[X(m.A[i][1]),Y(m.A[i][2])],q=[X(m.A[j][1]),Y(m.A[j][2])],ng=p[1]===q[1],cx=(p[0]+q[0])/2,cy=(p[1]+q[1])/2;
    for(let k=0;k<b;k++){const d=(k-(b-1)/2)*(ve?5:6);
      if(ve)s+=ng?ln_(cx-9,cy+d,cx+9,cy+d,1.4):ln_(cx+d,cy-9,cx+d,cy+9,1.4);
      else s+=ng?ch(cx+d,cy-3.2)+ch(cx+d,cy+3.2):ch(cx-3.2,cy+d)+ch(cx+3.2,cy+d)}}
  for(const [i,h] of m.R){const x=X(m.A[i][1]),y=Y(m.A[i][2]);s+=h==='U'||h==='D'?ch(x-3.2,y+(h==='U'?-13:13))+ch(x+3.2,y+(h==='U'?-13:13)):ch(x+(h==='L'?-14:14),y-3.2)+ch(x+(h==='L'?-14:14),y+3.2)}
  for(const [t,x,y] of m.A)s+=tx_(X(x),Y(y)+5,t,15);
  return svgH(56+mx*o,56+my*o,ten||(ve?'Công thức Lewis':'Công thức electron'),s);
}
const chung=m=>m.B.reduce((a,b)=>a+b[2],0),rieng=m=>m.R.length;
BT(12,{
  eh:['NB',r=>{const t=r.pick(['HCl','Cl2','O2','N2','H2O','NH3','CO2','HCN','H2S']),m=LW[t],k=r.chance(.5),a=2*(k?chung(m):rieng(m));return{d:`Công thức electron của phân tử ${t} được biểu diễn như hình.${hinhLewis(m,0)}`,h:`số electron ${k?'dùng chung':'chưa tham gia liên kết ở lớp ngoài cùng'} trong phân tử`,a,u:'',w:[a/2,2*(k?rieng(m):chung(m)),a+2,a+4],s:`Hình có ${chung(m)} cặp electron dùng chung và ${rieng(m)} cặp electron riêng nên số electron cần tìm là 2·${a/2} = ${a}.`}}],
  ev:['TH',r=>{const V={H:1,C:4,N:5,O:6,F:7,P:5,S:6,Cl:7},[t,L]=r.pick([['PCl3',{P:1,Cl:3}],['CO2',{C:1,O:2}],['SO2',{S:1,O:2}],['CCl4',{C:1,Cl:4}],['CHCl3',{C:1,H:1,Cl:3}],['H2O2',{H:2,O:2}],['C2H4',{C:2,H:4}],['HNO3',{H:1,N:1,O:3}],['SO3',{S:1,O:3}],['NF3',{N:1,F:3}],['COCl2',{C:1,O:1,Cl:2}],['HCN',{H:1,C:1,N:1}],['HClO',{H:1,Cl:1,O:1}]]),a=Object.entries(L).reduce((x,[k,n])=>x+n*V[k],0);return{d:`Để viết công thức Lewis của phân tử ${t}, trước hết cần tính tổng số electron hoá trị của các nguyên tử trong phân tử.`,h:'tổng số electron hoá trị đó',a,u:'',w:[a-2,a+2,a+6,a/2],s:`Tổng số electron hoá trị: ${Object.entries(L).map(([k,n])=>`${n}·${V[k]} (${k})`).join(' + ')} = ${a}.`}}],
  rg:['TH',r=>{const [t,x,a,l]=r.pick([['NH3','N',1,'N có 5 electron hoá trị, góp 3 electron tạo 3 liên kết, còn 2 electron'],['H2O','O',2,'O có 6 electron hoá trị, góp 2 electron tạo 2 liên kết, còn 4 electron'],['PCl3','P',1,'P có 5 electron hoá trị, góp 3 electron tạo 3 liên kết, còn 2 electron'],['H2S','S',2,'S có 6 electron hoá trị, góp 2 electron tạo 2 liên kết, còn 4 electron'],['NF3','N',1,'N có 5 electron hoá trị, góp 3 electron tạo 3 liên kết, còn 2 electron'],['OF2','O',2,'O có 6 electron hoá trị, góp 2 electron tạo 2 liên kết, còn 4 electron']]);return{d:`Xét công thức Lewis của phân tử ${t}.`,h:`số cặp electron hoá trị riêng (chưa liên kết) của nguyên tử ${x}`,a,u:'',w:[1,2,3,4],s:`${l}, tức là ${a} cặp electron riêng.`}}]
});
NX(12,{
  sai:['VD',r=>{const [t,m,a,w,s]=r.pick([
      ['NH3',{...LW.NH3,R:[]},'Thiếu 1 cặp electron riêng ở nguyên tử N.',['Thiếu 1 cặp electron dùng chung giữa N và H.','Thừa 1 cặp electron dùng chung.','Đã đúng, không cần sửa.'],'N có 5 electron hoá trị, góp 3 electron để liên kết với 3 H, còn 1 cặp electron riêng.'],
      ['N2',{A:LW.N2.A,B:[[0,1,2]],R:[[0,'L'],[1,'R']]},'Thiếu 1 cặp electron dùng chung giữa hai nguyên tử N.',['Thừa 1 cặp electron riêng ở mỗi nguyên tử N.','Thiếu 2 cặp electron riêng.','Đã đúng, không cần sửa.'],'Mỗi N trong hình mới có 6 electron lớp ngoài cùng; phân tử N₂ có 3 cặp electron dùng chung.'],
      ['CO2',{A:LW.CO2.A,B:[[0,1,1],[0,2,1]],R:LW.CO2.R},'Thiếu 1 cặp electron dùng chung ở mỗi liên kết giữa C và O.',['Thiếu 1 cặp electron riêng ở nguyên tử C.','Thừa 1 cặp electron riêng ở mỗi nguyên tử O.','Đã đúng, không cần sửa.'],'C phải có 4 cặp electron dùng chung (hai liên kết đôi C=O) mới đủ 8 electron.'],
      ['H2O',{...LW.H2O,R:[[0,'U']]},'Thiếu 1 cặp electron riêng ở nguyên tử O.',['Thiếu 1 cặp electron riêng ở mỗi nguyên tử H.','Thiếu 1 cặp electron dùng chung giữa O và H.','Đã đúng, không cần sửa.'],'O có 6 electron hoá trị, góp 2 electron để liên kết, còn 2 cặp electron riêng.'],
      ['O2',{A:LW.O2.A,B:[[0,1,1]],R:LW.O2.R},'Thiếu 1 cặp electron dùng chung giữa hai nguyên tử O.',['Thừa 1 cặp electron riêng ở mỗi nguyên tử O.','Thiếu 1 cặp electron riêng ở mỗi nguyên tử O.','Đã đúng, không cần sửa.'],'Mỗi O cần góp 2 electron nên phân tử O₂ có 2 cặp electron dùng chung.']]);
    return{q:`Một học sinh viết công thức electron của phân tử ${t} như hình.${hinhLewis(m,0,'Công thức electron do học sinh viết')} Nhận xét nào sau đây về công thức đó là đúng?`,a,w,s}}],
  ln:['TH',r=>{const L=[['HCl',1,3],['O2',2,4],['N2',3,2],['H2O',2,2],['NH3',3,1],['CO2',4,4],['CH4',4,0]],[t,c,k]=r.pick(L);return{q:`Phân tử nào sau đây có công thức Lewis gồm ${c} cặp electron dùng chung và ${k?k+' cặp electron riêng':'không có cặp electron riêng'}?`,a:t+'.',w:r.shuffle(L.filter(x=>x[0]!==t)).slice(0,4).map(x=>x[0]+'.'),s:`Số cặp electron (dùng chung; riêng): ${L.map(x=>`${x[0]} (${x[1]}; ${x[2]})`).join(', ')}.`}}]
});
DB(12,{lw:['TH',r=>{const t=r.pick(['CO2','NH3','H2O','N2','HCN']),m=LW[t],c=chung(m),k=rieng(m),[x,bx]={CO2:['C','4 cặp electron dùng chung'],NH3:['N','3 cặp electron dùng chung và 1 cặp electron riêng'],H2O:['O','2 cặp electron dùng chung và 2 cặp electron riêng'],N2:['N','3 cặp electron dùng chung và 1 cặp electron riêng'],HCN:['N','3 cặp electron dùng chung và 1 cặp electron riêng']}[t],pi={CO2:2,NH3:0,H2O:0,N2:2,HCN:2}[t];return{d:`Công thức Lewis của phân tử ${t} được biểu diễn như hình.${hinhLewis(m,1)}`,i:[
  [`Tổng số electron hoá trị của các nguyên tử trong phân tử là ${2*(c+k)}.`,`Tổng số electron hoá trị của các nguyên tử trong phân tử là ${2*(c+k)+2}.`,`Có ${c} cặp dùng chung và ${k} cặp riêng: 2·(${c} + ${k}) = ${2*(c+k)}.`],
  [`Xung quanh nguyên tử ${x} có đủ 8 electron.`,`Xung quanh nguyên tử ${x} chỉ có 6 electron.`,`Nguyên tử ${x} có ${bx}.`],
  [k?`Phân tử có ${k} cặp electron riêng.`:'Phân tử không có cặp electron riêng.',`Phân tử có ${k+1} cặp electron riêng.`,`Các cặp electron riêng vẽ bằng hai chấm cạnh nguyên tử: ${k} cặp.`],
  [pi?'Phân tử có cả liên kết σ và liên kết π.':'Phân tử chỉ có liên kết σ.',pi?'Phân tử chỉ có liên kết σ.':'Phân tử có cả liên kết σ và liên kết π.',pi?'Liên kết đôi, liên kết ba có chứa liên kết π.':'Các liên kết đều là liên kết đơn.']]}}]});
TA(12,{
  t2:['TH',r=>{const [t,e]=r.pick([['NH3','N: 5 electron, H: 1 electron; tổng 5 + 3·1 = 8'],['H2O','O: 6 electron, H: 1 electron; tổng 6 + 2·1 = 8'],['CO2','C: 4 electron, O: 6 electron; tổng 4 + 2·6 = 16'],['N2','N: 5 electron; tổng 2·5 = 10'],['HCl','H: 1 electron, Cl: 7 electron; tổng 1 + 7 = 8'],['CH4','C: 4 electron, H: 1 electron; tổng 4 + 4·1 = 8'],['HCN','H: 1 electron, C: 4 electron, N: 5 electron; tổng 1 + 4 + 5 = 10']]),m=LW[t];return{d:`Xét phân tử ${t}.`,p:[
    ['Cho biết số electron hoá trị của mỗi nguyên tử và tổng số electron hoá trị trong phân tử.',[[e,.25]]],
    ['Viết công thức electron và công thức Lewis của phân tử.',[[`Công thức electron: ${hinhLewis(m,0)}`,.25],[`Công thức Lewis: ${hinhLewis(m,1)}`,.25]]],
    ['Cho biết số cặp electron dùng chung và số cặp electron riêng.',[[`${chung(m)} cặp dùng chung, ${rieng(m)||'không có'} cặp riêng`,.25]]]]}}],
  t3:['TH',r=>{const D={H:2.2,C:2.55,N:3.04,O:3.44,Na:.93,Mg:1.31,Cl:3.16,K:.82,Br:2.96},[a,b,c]=r.pick([[['Na','Cl','NaCl'],['H','Cl','HCl'],['Cl','Cl','Cl2']],[['Mg','O','MgO'],['H','O','H2O'],['O','O','O2']],[['K','Br','KBr'],['H','Br','HBr'],['Br','Br','Br2']],[['K','Cl','KCl'],['N','H','NH3'],['N','N','N2']]]),h=x=>so(lam(Math.abs(D[x[0]]-D[x[1]]),2)),el=[...new Set([a,b,c].flatMap(x=>[x[0],x[1]]))];return{d:`Cho độ âm điện: ${el.map(e=>`${e} (${so(D[e])})`).join('; ')}.`,p:[
    [`Tính hiệu độ âm điện và cho biết loại liên kết trong mỗi chất: ${a[2]}, ${b[2]}, ${c[2]}.`,[[`${a[2]}: ${h(a)} ≥ 1,7, liên kết ion`,.25],[`${b[2]}: ${h(b)} (từ 0,4 đến dưới 1,7), liên kết cộng hoá trị phân cực`,.25],[`${c[2]}: 0, liên kết cộng hoá trị không phân cực`,.25]]],
    [`Trong phân tử ${b[2]}, cặp electron dùng chung lệch về phía nguyên tử nào? Vì sao?`,[[`Lệch về phía ${D[b[0]]>D[b[1]]?b[0]:b[1]} vì có độ âm điện lớn hơn`,.25]]]]}}],
  t4:['VD',r=>{const [t,L,sl]=r.pick([['CH4',[[4,'C–H',418]],1],['NH3',[[3,'N–H',386]],1],['H2O',[[2,'O–H',459]],1],['C2H4',[[1,'C=C',612],[4,'C–H',418]],1],['C2H2',[[1,'C≡C',835],[2,'C–H',418]],1]]),n=r.pick([.5,.2,.1,2]),E=L.reduce((x,[k,,e])=>x+k*e,0);return{d:`Cho năng lượng liên kết: ${L.map(x=>`${x[1]} là ${x[2]} kJ/mol`).join('; ')}.`,p:[
    ['Năng lượng liên kết là gì? Năng lượng liên kết càng lớn thì liên kết càng bền hay càng kém bền?',[['Là năng lượng cần để phá vỡ 1 mol liên kết đó trong phân tử ở thể khí thành các nguyên tử ở thể khí',.25],['Năng lượng liên kết càng lớn, liên kết càng bền',.25]]],
    [`Tính năng lượng cần để phá vỡ hết các liên kết trong ${so(n)} mol ${t} ở thể khí.`,[[`Với 1 mol: ${L.map(x=>`${x[0]}·${x[2]}`).join(' + ')} = ${so(E)} kJ`,.25],[`Với ${so(n)} mol: ${so(n)}·${so(E)} = ${so(lam(n*E,2))} kJ`,.25]]]]}}]
});

/* ---------------- Bài 13. Kiểu liên kết hydrogen; thêm tự luận ---------------- */
BT(13,{kieu:['VD',r=>{const [d,a,s]=r.pick([
  ['Hoà tan ethanol (C2H5OH) vào nước.',4,'O–H của ethanol với O của ethanol, O–H của nước với O của nước, O–H của ethanol với O của nước, O–H của nước với O của ethanol'],
  ['Hoà tan khí ammonia (NH3) vào nước.',4,'N–H với N, O–H với O, N–H với O, O–H với N'],
  ['Trộn hai chất lỏng CH3OH và C2H5OH.',4,'O–H của mỗi alcohol với O của chính nó (2 kiểu) và với O của alcohol kia (2 kiểu)'],
  ['Trộn aldehyde HCHO vào nước.',2,'O–H của nước với O của nước, O–H của nước với O của HCHO; H trong HCHO chỉ liên kết với C nên không tạo liên kết hydrogen'],
  ['Hoà tan một ít dimethyl ether (CH3–O–CH3) vào nước.',2,'O–H của nước với O của nước, O–H của nước với O của ether; H trong ether chỉ liên kết với C nên không tạo liên kết hydrogen'],
  ['Hoà tan một ít khí CH4 vào nước.',1,'chỉ có O–H của nước với O của nước; H trong CH₄ liên kết với C, phân tử không có cặp electron riêng']]);
  return{d:`${d} Xét các kiểu liên kết hydrogen X–H···Y khác nhau giữa các phân tử (cùng loại và khác loại) trong hỗn hợp thu được.`,h:'số kiểu liên kết hydrogen tối đa có thể có',a,u:'',w:[1,2,3,4,6],s:`Có ${a} kiểu: ${s}.`}}]});
NX(13,{bdh:['TH',r=>{const [t,a,w,s]=r.pick([
  ['hai phân tử HF','H–F···H–F',['F–H···H–F','H–F···F–H','H···F–F···H'],'F'],
  ['phân tử HF và phân tử NH3 (H của HF liên kết với N)','F–H···N',['H–F···N','F–H···H–N','F···H···N'],'N'],
  ['phân tử H2O và phân tử NH3 (H của nước liên kết với N)','O–H···N',['H–O···N','O–H···H–N','O···N–H–H'],'N'],
  ['phân tử ethanol và phân tử nước (H của nước liên kết với O của ethanol)','O–H···O–C2H5',['H–O···O–C2H5','O–H···C2H5–O','O–H···H–O–C2H5'],'O']]);return{q:`Cách biểu diễn nào sau đây đúng cho liên kết hydrogen giữa ${t}?`,a,w,s:`Dấu ··· nối nguyên tử H (đang liên kết với F, O hoặc N) với nguyên tử ${s} còn cặp electron riêng của phân tử kia.`}}]});
TA(13,{
  t2:['TH',r=>{const [a,b,x,k,m]=r.pick([['hydrogen fluoride (HF)','ammonia (NH3)',['H–F···H–F','F–H···N (của NH3)'],'CH4','H liên kết với C (độ âm điện không đủ lớn) và nguyên tử C không còn cặp electron riêng'],['nước (H2O)','ethanol (C2H5OH)',['H–O–H···O (của H2O)','H–O–H···O (của C2H5OH) hoặc C2H5–O–H···O (của H2O)'],'C2H6','H liên kết với C (độ âm điện không đủ lớn) và nguyên tử C không còn cặp electron riêng'],['ammonia (NH3)','nước (H2O)',['N–H···N (của NH3)','O–H···N (của NH3) hoặc N–H···O (của H2O)'],'CH4','H liên kết với C (độ âm điện không đủ lớn) và nguyên tử C không còn cặp electron riêng']]);return{d:'Xét liên kết hydrogen giữa các phân tử.',p:[
    ['Nêu điều kiện để tạo thành liên kết hydrogen.',[['Nguyên tử H liên kết với nguyên tử có độ âm điện lớn (F, O, N); nguyên tử F, O, N đó phải còn ít nhất một cặp electron hoá trị riêng',.25]]],
    [`Biểu diễn liên kết hydrogen giữa hai phân tử ${a}; giữa phân tử ${a} và phân tử ${b}.`,[[x[0],.25],[x[1],.25]]],
    [`Vì sao giữa các phân tử ${k} không có liên kết hydrogen?`,[[m,.25]]]]}}],
  t3:['VD',r=>{const [L,T,n]=r.pick([[['F2','Cl2','Br2','I2'],[-188,-34,59,184],'halogen'],[['He','Ne','Ar','Kr'],[-269,-246,-186,-153],'khí hiếm'],[['CH4','C2H6','C3H8','C4H10'],[-162,-89,-42,-0.5],'alkane không phân nhánh']]),k=n==='halogen';return{d:`Nhiệt độ sôi của một số ${k?'đơn chất ':''}${n}: ${L.map((x,i)=>`${x} (${so(T[i])} °C)`).join('; ')}.`,p:[
    ['Nêu quy luật biến đổi nhiệt độ sôi và cho biết loại tương tác giữa các phân tử (nguyên tử) trong dãy trên.',[[`Nhiệt độ sôi tăng dần từ ${L[0]} đến ${L[3]}`,.25],['Giữa các phân tử (nguyên tử) chỉ có tương tác van der Waals',.25]]],
    ['Giải thích quy luật đó.',[['Khối lượng và số electron của phân tử (nguyên tử) tăng, lưỡng cực tạm thời mạnh hơn nên tương tác van der Waals tăng',.25],['Cần nhiều năng lượng hơn để tách các phân tử (nguyên tử) khi sôi',.25]]]]}}]
});

/* ---------------- Bài 19. Đồ thị nồng độ theo thời gian ---------------- */
/* Số liệu đi qua các điểm của lưới để đọc được chính xác; nồng độ tính theo mol/L */
const DTC=[['2H2O2 -> 2H2O + O2','H2O2',2,[[0,1],[10,.6],[20,.4],[30,.3],[40,.25]],{X:40,dx:10,Y:1,dy:.2},'phút'],['2N2O5 -> 4NO2 + O2','N2O5',2,[[0,.4],[100,.25],[200,.15],[300,.1],[400,.05]],{X:400,dx:100,Y:.4,dy:.1},'giây'],['CH3COOCH3 + NaOH -> CH3COONa + CH3OH','CH3COOCH3',1,[[0,.2],[5,.12],[10,.08],[15,.06],[20,.04]],{X:20,dx:5,Y:.2,dy:.04},'phút']];
const veC=([,c,,P,o,u])=>hinhLuoi([{p:P,cong:1,cham:1}],{...o,nx:`Thời gian (${u})`,ny:'Nồng độ (M)'});
const D19=DTC.map(x=>[x,x[3].map((p,i)=>i).filter(i=>i&&gan(x[3][i][1]/x[4].dy,Math.round(x[3][i][1]/x[4].dy)))]);
BT(19,{
  dtc:['VD',r=>{const [x,I]=r.pick(D19),[p,c,n,P,,u]=x,i=r.pick(I),[t,C]=P[i],C0=P[0][1],v=(C0-C)/n/t,k=v<.001?1e4:1e3,e=v<.001?4:3;return{d:`Cho phản ứng: ${p}. Sự thay đổi nồng độ ${c} theo thời gian được biểu diễn như hình.${veC(x)}`,h:`tốc độ trung bình của phản ứng trong ${t} ${u} đầu (tính theo đơn vị ${mu(-e)} M/${u})`,a:v*k,tr:2,u:'',w:[v*k*2,C/n/t*k,(C0-C)/t*k*1.5,v*k*n],s:`Từ đồ thị: C(0) = ${so(C0)} M, C(${t}) = ${so(C)} M. v = −(1/${n})·(${so(C)} − ${so(C0)})/${t} ${xi(v*k,2)}·${mu(-e)} M/${u}.`.replace('(1/1)·','')}}],
  dtn:['NB',r=>{const [x,I]=r.pick(D19),[p,c,,P,,u]=x,i=r.pick(I);return{d:`Cho phản ứng: ${p}. Sự thay đổi nồng độ ${c} theo thời gian được biểu diễn như hình.${veC(x)}`,h:`nồng độ ${c} (tính theo đơn vị M) sau ${P[i][0]} ${u}`,a:P[i][1],u:'',w:P.filter((_,j)=>j!==i).map(q=>q[1]),s:`Dóng từ vạch ${P[i][0]} ${u} lên đường cong rồi dóng sang trục nồng độ: ${so(P[i][1])} M.`}}]
});
NX(19,{dtk:['TH',r=>{const kh=r.pick([['2H2O2 -> 2H2O + O2','H2O2','O2'],['H2 + Cl2 -> 2HCl','H2','HCl'],['2N2O5 -> 4NO2 + O2','N2O5','NO2'],['2SO3 -> 2SO2 + O2','SO3','SO2']]),t=r.chance(.5);return{q:`Cho phản ứng ở điều kiện thích hợp: ${kh[0]}. Đồ thị dưới đây biểu diễn sự thay đổi nồng độ của một chất trong phản ứng theo thời gian.${hinhCt([{f:t?v=>.85*(1-Math.exp(-3.5*v)):v=>.12+.8*Math.exp(-3.5*v)}])} Nhận xét nào sau đây đúng?`,a:t?`Đồ thị biểu diễn nồng độ của ${kh[2]}, là chất sản phẩm.`:`Đồ thị biểu diễn nồng độ của ${kh[1]}, là chất tham gia.`,w:[t?`Đồ thị biểu diễn nồng độ của ${kh[1]}, là chất tham gia.`:`Đồ thị biểu diễn nồng độ của ${kh[2]}, là chất sản phẩm.`,'Tốc độ phản ứng tăng dần theo thời gian.','Tốc độ phản ứng không đổi theo thời gian.'],s:`${t?'Nồng độ tăng dần từ 0 nên là chất sản phẩm':'Nồng độ giảm dần nên là chất tham gia phản ứng'}. Đường cong thoải dần chứng tỏ tốc độ phản ứng giảm dần.`}}],
  dtx:['TH',r=>{const [a,b]=r.shuffle(['(1)','(2)']),[q,ly]=r.pick([['có thêm xúc tác MnO2','xúc tác làm tăng tốc độ phản ứng'],['thực hiện ở nhiệt độ cao hơn','nhiệt độ tăng làm tăng tốc độ phản ứng']]);return{q:`Phân huỷ cùng thể tích dung dịch H2O2 cùng nồng độ trong hai thí nghiệm, trong đó chỉ một thí nghiệm ${q}. Thể tích khí O2 thu được theo thời gian được biểu diễn như hình.${hinhCt([{f:v=>.85*(1-Math.exp(-7*v)),t:a},{f:v=>.85*(1-Math.exp(-2.4*v)),t:b,duoi:1}],[],'Thể tích O₂')} Nhận xét nào sau đây đúng?`,a:`Đường ${a} ứng với thí nghiệm ${q}.`,w:[`Đường ${b} ứng với thí nghiệm ${q}.`,`Phản ứng ứng với đường ${b} kết thúc sớm hơn.`,`Lượng H2O2 ban đầu ở thí nghiệm ứng với đường ${a} nhiều hơn.`],s:`Đường ${a} dốc hơn nên phản ứng nhanh hơn: ${ly}. Lượng H₂O₂ như nhau nên cuối cùng thể tích O₂ bằng nhau.`}}]});
TA(19,{t3:['VD',r=>{const [x,I]=r.pick(D19),[p,c,n,P,,u]=x,i=I[0],j=I[1]||2,[t1,C1]=P[i],[t2,C2]=P[j],C0=P[0][1],v1=(C0-C1)/n/t1,v2=(C1-C2)/n/(t2-t1),f=v=>{const e=Math.floor(Math.log10(v)+1e-9);return gan(lam(v*10**-e,2),v*10**-e)?mu10(lam(v*10**-e,2),e):'≈ '+mu10(lam(v*10**-e,2),e)},b=n>1?`(1/${n})·`:'';return{d:`Cho phản ứng: ${p}. Sự thay đổi nồng độ ${c} theo thời gian được biểu diễn như hình.${veC(x)}`,p:[
  [`Từ đồ thị, xác định nồng độ ${c} tại thời điểm ${t1} ${u} và ${t2} ${u}.`,[[`${so(C1)} M và ${so(C2)} M`,.25]]],
  [`Tính tốc độ trung bình của phản ứng trong khoảng từ 0 đến ${t1} ${u} và từ ${t1} đến ${t2} ${u}.`,[[`v₁ = ${b}(${so(C0)} − ${so(C1)})/${t1} = ${f(v1)} M/${u}`.replace('= ≈','≈'),.25],[`v₂ = ${b}(${so(C1)} − ${so(C2)})/${t2-t1} = ${f(v2)} M/${u}`.replace('= ≈','≈'),.25]]],
  ['So sánh hai tốc độ trên và giải thích.',[['v₁ > v₂ vì nồng độ chất tham gia giảm dần theo thời gian nên tốc độ phản ứng giảm dần',.25]]]]}}]});

/* ---------------- Bài 21. Bộ dụng cụ điều chế chlorine ---------------- */
const hinhCl=(()=>{let s='';
  /* phễu và bình cầu */
  s+='<path d="M52,14 V34 L58,44 V66 H64 V44 L70,34 V14" fill="none" stroke="#000" stroke-width="1.2"/>'+ln_(53,24,69,24,.8,' stroke-dasharray="3 2"');
  s+='<path d="M54,62 V78 A26,26 0 1 0 74,78 V62" fill="none" stroke="#000" stroke-width="1.4"/>'+ln_(39,108,89,108,.8,' stroke-dasharray="3 2"')+'<path d="M44,116 L52,112 L60,117 L70,112 L82,117" fill="none" stroke="#000" stroke-width="2"/>';
  s+='<path d="M60,142 Q56,134 64,128 Q72,134 68,142 Z" fill="#ddd" stroke="#000"/>'+`<rect x="54" y="142" width="20" height="12" fill="#fff" stroke="#000"/>`;
  s+='<path d="M71,68 H126 V118" fill="none" stroke="#000" stroke-width="1.4"/>';
  /* hai bình rửa khí */
  const binh=(x,l)=>`<path d="M${x},70 H${x+8} M${x+34},70 H${x+42} M${x},78 V130 H${x+42} V78" fill="none" stroke="#000" stroke-width="1.4"/><path d="M${x},78 Q${x},70 ${x+6},70 M${x+42},78 Q${x+42},70 ${x+36},70" fill="none" stroke="#000" stroke-width="1.4"/>`+ln_(x,98,x+42,98,.8,' stroke-dasharray="3 2"')+tx_(x+21,148,l,12);
  s+=binh(112,'(1)')+'<path d="M142,86 V56 H204 V118" fill="none" stroke="#000" stroke-width="1.4"/>'+binh(188,'(2)')+'<path d="M220,86 V56 H284 V120" fill="none" stroke="#000" stroke-width="1.4"/>';
  /* bình thu khí, bông tẩm */
  s+='<path d="M272,66 V74 Q262,80 262,90 V130 H306 V90 Q306,80 296,74 V66" fill="none" stroke="#000" stroke-width="1.4"/>'+`<rect x="273" y="62" width="22" height="10" fill="#ccc" stroke="#000" stroke-width=".8"/>`+tx_(284,148,'(3)',12);
  s+=tx_(82,22,'dung dịch X',10.5,'start')+ln_(70,20,80,19,.7)+tx_(6,112,'chất',10.5,'start')+tx_(6,124,'rắn Y',10.5,'start')+tx_(318,42,'bông tẩm dung dịch Z',10.5,'end')+ln_(300,46,292,60,.7);
  return svgH(322,158,'Bộ dụng cụ điều chế và thu khí chlorine',s)})();
CH(21,{tnd:['TH',[
  [`Bộ dụng cụ điều chế và thu khí Cl2 khô trong phòng thí nghiệm như hình.${hinhCl} Dung dịch X và chất rắn Y lần lượt là`,'HCl đặc và MnO2.',['NaCl và MnO2.','HCl đặc và NaCl.','H2SO4 loãng và KCl.'],'MnO₂ oxi hoá HCl đặc khi đun nóng tạo ra Cl₂.'],
  [`Bộ dụng cụ điều chế và thu khí Cl2 khô trong phòng thí nghiệm như hình.${hinhCl} Bình (1) chứa dung dịch NaCl bão hoà có vai trò`,'giữ lại khí HCl lẫn trong khí Cl2.',['làm khô khí Cl2.','giữ lại hơi nước.','oxi hoá HCl còn dư.'],'HCl đặc dễ bay hơi; HCl tan tốt trong dung dịch NaCl bão hoà còn Cl₂ ít tan.'],
  [`Bộ dụng cụ điều chế và thu khí Cl2 khô trong phòng thí nghiệm như hình.${hinhCl} Bình (2) có vai trò làm khô khí Cl2, hoá chất trong bình (2) là`,'H2SO4 đặc.',['dung dịch NaOH.','nước cất.','dung dịch KBr.'],'H₂SO₄ đặc hút nước mạnh và không phản ứng với Cl₂.'],
  [`Bộ dụng cụ điều chế và thu khí Cl2 khô trong phòng thí nghiệm như hình.${hinhCl} Để khí Cl2 không thoát ra ngoài gây độc, dung dịch Z dùng tẩm bông là`,'NaOH.',['NaCl.','HCl.','H2SO4 loãng.'],'Cl2 + 2NaOH -> NaCl + NaClO + H2O.'],
  [`Bộ dụng cụ điều chế và thu khí Cl2 khô trong phòng thí nghiệm như hình.${hinhCl} Khí Cl2 được thu vào bình (3) bằng cách đẩy không khí, bình đặt ngửa vì khí Cl2`,'nặng hơn không khí.',['nhẹ hơn không khí.','tan nhiều trong nước.','có màu vàng lục.'],'M(Cl₂) = 71 g/mol, lớn hơn 29 g/mol của không khí.']]]});
DB(21,{tnc:['TH',r=>({d:`Khí Cl2 khô được điều chế và thu bằng bộ dụng cụ như hình: dung dịch X là HCl đặc, chất rắn Y là MnO2, bình (1) chứa dung dịch NaCl bão hoà, bình (2) chứa H2SO4 đặc.${hinhCl}`,i:[
  ['Phản ứng trong bình cầu là: MnO2 + 4HCl ->{t°} MnCl2 + Cl2 + 2H2O.','Trong bình cầu, HCl là chất oxi hoá, MnO2 là chất khử.','Mn giảm số oxi hoá từ +4 xuống +2 nên MnO₂ là chất oxi hoá, HCl là chất khử.'],
  ['Bình (1) giữ lại khí HCl lẫn trong khí Cl2.','Bình (1) dùng để làm khô khí Cl2.','Bình (1) chứa dung dịch nước nên không làm khô được khí; HCl tan tốt trong đó.'],
  ['Khí đi ra khỏi bình (2) hầu như không còn hơi nước.','Có thể đổi chỗ bình (1) và bình (2) mà vẫn thu được khí Cl2 khô.','Bình cuối phải là H₂SO₄ đặc để hút hơi nước.'],
  ['Bông đậy miệng bình (3) nên tẩm dung dịch NaOH.','Bông đậy miệng bình (3) nên tẩm dung dịch NaCl.','NaOH phản ứng với Cl₂, không cho khí độc thoát ra ngoài.']]})]});
TA(21,{t3:['VD',r=>{const kk=r.chance(.5),n=r.pick([.05,.1,.2]),m=lam(kk?n*158:n*87,2),x=kk?2.5*n:n;return{d:`Trong phòng thí nghiệm, khí Cl2 được điều chế bằng cách cho ${so(m)} g ${kk?'KMnO4 tác dụng với dung dịch HCl đặc, dư':'MnO2 tác dụng với dung dịch HCl đặc, dư, đun nóng'}.`,p:[
  ['Viết phương trình hoá học, chỉ rõ chất khử và chất oxi hoá.',[[kk?'2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 5Cl2 + 8H2O':'MnO2 + 4HCl ->{t°} MnCl2 + Cl2 + 2H2O',.25],[`Chất khử: HCl; chất oxi hoá: ${kk?'KMnO4':'MnO2'}`,.25]]],
  ['Tính thể tích khí Cl2 thu được ở điều kiện chuẩn (1 mol khí chiếm 24,79 L), coi phản ứng xảy ra hoàn toàn.',[[`n(${kk?'KMnO4':'MnO2'}) = ${so(n)} mol nên n(Cl2) = ${so(x)} mol`,.25],[`V = ${so(x)}·24,79 ${xi(x*VM,2)} L`,.25]]]]}}]});
}
