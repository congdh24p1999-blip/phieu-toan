/* Chùm câu hỏi Hoá học. Ngữ liệu tự soạn; số liệu thí nghiệm là số liệu mô phỏng, hằng số lấy theo SGK. */
const {CHUM,f,fx,tron,i_,ps,mu,duoi,M,MS,N,D,S,K,bang,duong,cot}=require('./nen.js');
const C=s=>s.replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>').replace(/\^(\d?[+−])/g,'<sup>$1</sup>');

CHUM('hoa','tocdo','Nồng độ, nhiệt độ và tốc độ phản ứng','hoa-10/19',r=>{
  const k=r.pick([4.8,6,7.2]),cs=[.05,.1,.15,.2],t=x=>tron(k/x,1),t1=t(.1);
  return{nl:`<p>Cho dung dịch ${C('Na2S2O3')} vào dung dịch HCl dư, phản ứng tạo kết tủa lưu huỳnh làm dung dịch đục dần:</p><p>${C('Na2S2O3 + 2HCl → 2NaCl + S↓ + SO2 + H2O')}</p><p>Đặt cốc lên tờ giấy có dấu ×, đo thời gian ${i_('t')} đến khi không còn nhìn thấy dấu ×. Tổng thể tích dung dịch ở mọi thí nghiệm như nhau.</p>`+
    bang(['Thí nghiệm','1','2','3','4','5','6'],[[`Nồng độ ${C('Na2S2O3')} (M)`,...cs.map(x=>fx(x,2)),'0,10','0,10'],['Nhiệt độ (°C)',25,25,25,25,35,45],[`${i_('t')} (s)`,...cs.map(x=>f(t(x))),f(t1/2),f(t1/4)]]),
  q:[
    M(r,`So sánh các thí nghiệm 1, 2, 3, 4 cho thấy`,`tốc độ phản ứng (tính theo ${ps('1',i_('t'))}) tỉ lệ thuận với nồng độ ${C('Na2S2O3')}.`,[`thời gian ${i_('t')} tỉ lệ thuận với nồng độ ${C('Na2S2O3')}.`,`tốc độ phản ứng không phụ thuộc nồng độ ${C('Na2S2O3')}.`,`tốc độ phản ứng tỉ lệ với bình phương nồng độ ${C('Na2S2O3')}.`],`Tích nồng độ × t luôn bằng ${f(k)} nên 1/t tỉ lệ thuận với nồng độ.`),
    MS(r,`Nếu dùng ${C('Na2S2O3')} 0,25 M ở 25 °C thì thời gian ${i_('t')} dự đoán là`,k/.25,[t(.2)-2,t1/2,k/.3,t(.2)+6],`t = ${f(k)}/0,25 = ${f(k/.25)} s.`,{dv:'s',k:1}),
    S('Khi nhiệt độ tăng thêm 10 °C, tốc độ phản ứng tăng bao nhiêu lần?',2,`Cùng nồng độ 0,10 M: từ 25 °C lên 35 °C, t giảm từ ${f(t1)} s còn ${f(t1/2)} s, tức tốc độ gấp 2.`),
    MS(r,`Ở nồng độ 0,10 M và 55 °C, thời gian ${i_('t')} dự đoán là`,t1/8,[t1/6,t1/16,t1/3,t1/5],`Từ 25 °C lên 55 °C là 3 lần tăng 10 °C: t = ${f(t1)}/2³ = ${f(t1/8)} s.`,{dv:'s'}),
    N(r,'Những điều kiện nào phải giữ như nhau khi so sánh thí nghiệm 1, 2, 3, 4? (Chọn tất cả phương án đúng)',[
      ['Nồng độ và thể tích dung dịch HCl.',true,'Chỉ được thay đổi một yếu tố là nồng độ Na₂S₂O₃.'],['Kích thước cốc và độ cao cột dung dịch.',true,'Cột dung dịch cao thì cùng lượng kết tủa che dấu × nhiều hơn.'],['Nhiệt độ.',true,'Nhiệt độ cũng làm thay đổi tốc độ phản ứng.'],[`Nồng độ ${C('Na2S2O3')}.`,false,'Đây chính là yếu tố đang khảo sát nên phải thay đổi.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Ở thời điểm dấu × biến mất, lượng kết tủa lưu huỳnh trong các cốc gần như bằng nhau.',true,'Dấu × bị che khi lượng kết tủa đạt cùng một mức.'],
      ['Tăng nhiệt độ làm tốc độ phản ứng tăng chủ yếu vì phần tử chất phản ứng có nhiều va chạm hiệu quả hơn.',true,'Nhiều phần tử có năng lượng đủ lớn để phản ứng hơn.'],
      ['Nếu thay cốc ở thí nghiệm 2 bằng cốc có đáy rộng gấp đôi thì thời gian đo được không đổi.',false,'Cột dung dịch thấp hơn nên cần nhiều kết tủa hơn mới che được dấu ×, thời gian dài hơn.']]),
    K(r,`Kéo thẻ vào chỗ trống. Từ thí nghiệm 1 sang thí nghiệm 4, nồng độ ${C('Na2S2O3')} tăng {{0}} lần, thời gian ${i_('t')} {{1}}.`,['4','còn một phần tư'],['2','tăng 4 lần','còn một nửa'],`Nồng độ từ 0,05 lên 0,20 M; t từ ${f(t(.05))} còn ${f(t(.2))} s.`)]}});

CHUM('hoa','chuando','Xác định nồng độ acetic acid trong giấm','hoa-11/2',r=>{
  const V=r.pick([7.5,8,8.3]),L=r.shuffle([-.05,0,.05]).map(x=>tron(V+x,2)),cd=V*.01,cg=V*.1,gl=V*.6;
  return{nl:`<p>Lấy 10,0 mL giấm ăn pha loãng bằng nước cất thành 100,0 mL. Lấy 10,0 mL dung dịch sau pha loãng vào bình tam giác, thêm vài giọt phenolphthalein rồi chuẩn độ bằng dung dịch NaOH 0,100 M đựng trong burette. Lặp lại ba lần.</p>`+bang(['Lần chuẩn độ','1','2','3'],[['Thể tích NaOH (mL)',...L.map(x=>fx(x,2))]])+`<p>Coi acid trong giấm chỉ là acetic acid (${C('CH3COOH')}, M = 60 g/mol).</p>`,
  q:[
    M(r,'Dấu hiệu cho biết cần dừng chuẩn độ là dung dịch trong bình tam giác','chuyển từ không màu sang hồng nhạt, bền trong khoảng 20 – 30 giây.',['chuyển từ hồng sang không màu.','chuyển từ không màu sang hồng đậm.','xuất hiện kết tủa trắng.'],'Phenolphthalein không màu trong môi trường acid, chuyển hồng khi vừa dư base.'),
    MS(r,`Nồng độ ${C('CH3COOH')} trong dung dịch sau pha loãng là`,cd,[cd*10,cd/2,cd*1.2,cd/10],`V trung bình = ${fx(V,2)} mL. C = 0,100·${fx(V,2)}/10,0 = ${f(cd,4)} M.`,{dv:'M',k:4}),
    S(`Trong 100 mL giấm ban đầu có bao nhiêu gam ${C('CH3COOH')}?`,tron(gl,2),`Giấm đặc gấp 10 lần dung dịch pha loãng: ${f(cg)} M. Trong 0,1 L có ${f(cg/10,3)} mol, khối lượng ${f(cg/10,3)}·60 = ${f(gl)} g.`,{dv:'g'}),
    M(r,'Tại điểm tương đương, dung dịch có pH lớn hơn 7 vì',`ion ${C('CH3COO')}<sup>−</sup> nhận proton của nước tạo ra ${C('OH')}<sup>−</sup>.`,['NaOH còn dư nhiều trong bình.',`${C('CH3COOH')} chưa phản ứng hết.`,'ion Na<sup>+</sup> thuỷ phân tạo môi trường base.'],'Sau phản ứng chỉ còn CH₃COONa. Ion acetate là base yếu: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻.'),
    MS(r,'Nếu không pha loãng mà chuẩn độ trực tiếp 10,0 mL giấm thì thể tích NaOH 0,100 M cần dùng là',V*10,[V,V*5,V*10+20,V*20],`Giấm đặc gấp 10 lần nên cần ${f(V*10)} mL, vượt dung tích burette thường dùng. Đó là lí do phải pha loãng.`,{dv:'mL',k:1}),
    D('Mỗi cách làm sau khiến nồng độ acid tính được lớn hơn giá trị thật. Đúng hay sai?',[
      ['Tráng burette bằng nước cất nhưng không tráng lại bằng dung dịch NaOH.',true,'NaOH bị loãng đi nên phải dùng thể tích lớn hơn.'],
      ['Bình tam giác còn đọng ít nước cất trước khi cho dung dịch acid vào.',false,'Số mol acid không đổi nên thể tích NaOH không đổi.'],
      ['Nhỏ quá tay đến khi dung dịch có màu hồng đậm mới dừng.',true,'Thể tích NaOH đọc được lớn hơn thể tích ở điểm tương đương.']]),
    N(r,'Những dụng cụ nào cần dùng trong quy trình trên? (Chọn tất cả phương án đúng)',[['Pipette 10 mL.',true,'Lấy chính xác 10,0 mL giấm và 10,0 mL dung dịch pha loãng.'],['Bình định mức 100 mL.',true,'Pha loãng đến đúng 100,0 mL.'],['Phễu chiết.',false,'Phễu chiết dùng để tách hai chất lỏng không tan vào nhau.'],['Burette.',true,'Đựng và đo thể tích NaOH.']])]}});

CHUM('hoa','nhiet','Đo biến thiên enthalpy của phản ứng trung hoà','hoa-10/17',r=>{
  const a=r.pick([6.4,6.5,6.6]),b=tron(a-r.pick([.4,.5]),1),T0=r.pick([24,25]),H=x=>420*x/.05/1000;
  return{nl:`<p>Trong cốc cách nhiệt, trộn 50 mL dung dịch acid 1,0 M với 50 mL dung dịch base 1,0 M, cả hai ở ${T0},0 °C, rồi ghi nhiệt độ cao nhất. Coi khối lượng riêng các dung dịch là 1,0 g/mL, nhiệt dung riêng 4,2 J/(g·K).</p>`+bang(['Thí nghiệm','Acid','Base','Nhiệt độ cao nhất (°C)'],[['1','HCl','NaOH',fx(T0+a,1)],['2',C('HNO3'),'KOH',fx(T0+a,1)],['3',C('CH3COOH'),'NaOH',fx(T0+b,1)]]),
  q:[
    M(r,'Thí nghiệm 1 và 2 cho cùng độ tăng nhiệt độ vì','cả hai đều có chung phản ứng H<sup>+</sup> + OH<sup>−</sup> → '+C('H2O')+' với số mol như nhau.',['HCl và '+C('HNO3')+' có phân tử khối bằng nhau.','muối tạo thành trong hai thí nghiệm là một chất.','nhiệt độ ban đầu của hai thí nghiệm bằng nhau.'],'Acid mạnh, base mạnh điện li hoàn toàn nên bản chất phản ứng giống nhau.'),
    S('Nhiệt lượng toả ra ở thí nghiệm 1 bằng bao nhiêu kilôjun?',tron(.42*a,3),`Q = mcΔT = 100·4,2·${f(a)} = ${f(420*a)} J = ${f(.42*a,3)} kJ.`,{dv:'kJ'}),
    MS(r,'Biến thiên enthalpy của phản ứng (tính cho 1 mol nước tạo thành) theo thí nghiệm 1 là',-H(a),[H(a),-H(a)/2,-H(b),-H(a)/10],`n(H₂O) = 0,05 mol. ΔH = −${f(.42*a,3)}/0,05 = −${f(H(a),1)} kJ/mol (phản ứng toả nhiệt nên mang dấu âm).`,{dv:'kJ/mol',k:1}),
    M(r,'Thí nghiệm 3 toả nhiệt ít hơn chủ yếu vì',`một phần năng lượng dùng cho sự điện li của ${C('CH3COOH')}, một acid yếu.`,[`${C('CH3COOH')} không phản ứng hết với NaOH.`,`số mol nước tạo thành ít hơn một nửa.`,`${C('CH3COOH')} bay hơi hết khỏi cốc.`],'Acid yếu tồn tại chủ yếu ở dạng phân tử, phải nhận năng lượng để tách H⁺.'),
    MS(r,'Lặp lại thí nghiệm 1 nhưng dùng 100 mL mỗi dung dịch, độ tăng nhiệt độ gần nhất với',a,[2*a,a/2,a+2],`Nhiệt toả ra gấp đôi nhưng khối lượng dung dịch cũng gấp đôi nên độ tăng nhiệt độ vẫn khoảng ${f(a)} °C.`,{dv:'°C',k:1}),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Nếu cốc cách nhiệt kém thì giá trị tuyệt đối của biến thiên enthalpy tính được nhỏ hơn giá trị thật.',true,'Nhiệt thất thoát làm nhiệt độ tăng ít hơn.'],
      ['Nếu dùng 50 mL NaOH 1,0 M và 50 mL HCl 2,0 M thì lượng nhiệt toả ra gấp đôi thí nghiệm 1.',false,'NaOH hết trước, số mol nước tạo thành vẫn là 0,05 mol.'],
      ['Ở thí nghiệm 3, tổng enthalpy của sản phẩm nhỏ hơn tổng enthalpy của chất phản ứng.',true,'Phản ứng toả nhiệt nên ΔH < 0.']]),
    N(r,'Những cách nào giúp kết quả gần giá trị thật hơn? (Chọn tất cả phương án đúng)',[['Đậy nắp cốc trong khi phản ứng.',true,'Giảm nhiệt thoát ra không khí.'],['Khuấy nhẹ liên tục.',true,'Hai dung dịch phản ứng nhanh và nhiệt độ đồng đều.'],['Thay cốc xốp bằng cốc kim loại mỏng.',false,'Kim loại dẫn nhiệt tốt nên mất nhiệt nhiều hơn.'],['Đợi 10 phút sau khi trộn mới đọc nhiệt độ.',false,'Dung dịch đã nguội bớt, không còn là nhiệt độ cao nhất.']])]}});

CHUM('hoa','nh3','Cân bằng tổng hợp ammonia','hoa-11/5',r=>{
  const B={50:[15.3,9.2,5.6],100:[25,16.4,10.6],300:[47,35.5,26.4],600:[65.2,53.6,42.2]},P=r.pick([[50,100,300],[100,300,600]]),h=r.pick([15,20,25,30]);
  return{nl:`<p>Ammonia được tổng hợp theo phản ứng thuận nghịch ${C('N2')} + ${C('3H2')} ⇌ ${C('2NH3')} với tỉ lệ mol ban đầu của nitrogen và hydrogen là 1 : 3. Bảng ghi phần trăm thể tích ${C('NH3')} trong hỗn hợp khi đạt cân bằng.</p>`+bang(['Nhiệt độ',...P.map(p=>p+' bar')],[400,450,500].map((t,i)=>[t+' °C',...P.map(p=>fx(B[p][i],1))])),
  q:[
    M(r,'Số liệu cho phép kết luận phản ứng tổng hợp ammonia','toả nhiệt, vì ở cùng áp suất, nhiệt độ càng cao thì càng ít ammonia.',['thu nhiệt, vì phải thực hiện ở nhiệt độ cao.','toả nhiệt, vì áp suất càng cao thì càng nhiều ammonia.','thu nhiệt, vì ở cùng áp suất, nhiệt độ càng cao thì càng ít ammonia.'],'Tăng nhiệt độ làm cân bằng chuyển dịch theo chiều thu nhiệt. Lượng NH₃ giảm nên chiều nghịch thu nhiệt, chiều thuận toả nhiệt.'),
    M(r,'Lượng ammonia ở 400 °C cao hơn ở 500 °C, nhưng nhà máy không giảm nhiệt độ xuống 200 °C vì','tốc độ phản ứng khi đó quá chậm.',['ammonia bị phân huỷ hoàn toàn ở 200 °C.','ở 200 °C hỗn hợp khí dễ nổ hơn.','hiệu suất cân bằng ở 200 °C bằng 0.'],'Nhiệt độ thấp có lợi cho cân bằng nhưng xúc tác sắt gần như không hoạt động, phản ứng quá chậm.'),
    MS(r,'Ở 400 °C và 100 bar, hiệu suất phản ứng tính theo nitrogen là',40,[25,50,20],`Lấy 1 mol N₂ và 3 mol H₂, có x mol N₂ phản ứng: NH₃ là 2x mol, tổng 4 − 2x mol. 2x/(4 − 2x) = 25% ⇒ x = 0,4. Hiệu suất 40%.`,{dv:'%',k:0}),
    S(`Cho 10 mol ${C('N2')} và 30 mol ${C('H2')} phản ứng với hiệu suất ${h}%. Số mol ${C('NH3')} thu được là bao nhiêu?`,20*h/100,`N₂ phản ứng ${f(10*h/100)} mol, tạo ra 2·${f(10*h/100)} = ${f(h/5)} mol NH₃.`,{dv:'mol'}),
    N(r,'Những biện pháp nào làm cân bằng chuyển dịch về phía tạo ra ammonia? (Chọn tất cả phương án đúng)',[['Tăng áp suất của hệ.',true,'Chiều thuận làm giảm số mol khí (4 mol còn 2 mol).'],['Hoá lỏng và tách ammonia ra khỏi hỗn hợp.',true,'Giảm nồng độ sản phẩm.'],['Thêm bột sắt xúc tác.',false,'Xúc tác làm phản ứng nhanh đạt cân bằng, không làm chuyển dịch cân bằng.'],['Giảm nhiệt độ.',true,'Chiều thuận toả nhiệt.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      [`Ở 450 °C, khi áp suất tăng từ ${P[0]} lên ${P[1]} bar thì phần trăm ammonia tăng tỉ lệ thuận với áp suất.`,false,`Áp suất gấp ${f(P[1]/P[0])} lần nhưng phần trăm ammonia chỉ tăng từ ${fx(B[P[0]][1],1)} lên ${fx(B[P[1]][1],1)}.`],
      ['Khí nitrogen và hydrogen chưa phản ứng được đưa trở lại để tổng hợp tiếp.',true,'Nhờ đó nguyên liệu được tận dụng dù hiệu suất mỗi lượt không cao.'],
      ['Khi đạt cân bằng, phản ứng tạo ammonia dừng lại.',false,'Cân bằng hoá học là cân bằng động: hai chiều vẫn diễn ra với tốc độ bằng nhau.']]),
    K(r,'Kéo thẻ vào chỗ trống. Xúc tác làm {{0}} tốc độ phản ứng thuận và nghịch như nhau nên hiệu suất cân bằng {{1}}. Tăng áp suất làm hiệu suất cân bằng {{2}}.',['tăng','không đổi','cao hơn'],['giảm','thấp hơn'],'Xúc tác không làm chuyển dịch cân bằng; tăng áp suất có lợi cho chiều giảm số mol khí.')]}});

CHUM('hoa','nhom','Sản xuất nhôm bằng điện phân','hoa-12/20',r=>{
  const I=r.pick([96.5,193,289.5]),H=90,m=I/96.5*32.4,mt=m*H/100,E=tron(4.5*I/mt,1);
  return{nl:`<p>Nhôm được sản xuất bằng cách điện phân ${C('Al2O3')} nóng chảy trong cryolite (${C('Na3AlF6')}) với anode và cathode bằng than chì. Một bể điện phân có các thông số sau.</p>`+bang(['Thông số','Giá trị'],[[`Nhiệt độ nóng chảy của ${C('Al2O3')}`,'khoảng 2050 °C'],[`Nhiệt độ nóng chảy của hỗn hợp ${C('Al2O3')} và cryolite`,'khoảng 950 °C'],['Hiệu điện thế','4,5 V'],['Cường độ dòng điện',f(I)+' kA'],['Hiệu suất điện phân',H+'%']])+`<p>Cho hằng số Faraday 96 500 C/mol, M(Al) = 27 g/mol.</p>`,
  q:[
    M(r,`Vai trò quan trọng nhất của cryolite là`,'hạ nhiệt độ nóng chảy của hỗn hợp, nhờ đó tiết kiệm năng lượng.',['cung cấp ion Al<sup>3+</sup> chính cho quá trình điện phân.','làm xúc tác cho phản ứng ở cathode.','ngăn anode than chì bị cháy.'],'Hỗn hợp nóng chảy ở khoảng 950 °C thay vì 2050 °C. Cryolite còn làm tăng độ dẫn điện và nổi lên trên bảo vệ nhôm lỏng.'),
    MS(r,'Theo lí thuyết (hiệu suất 100%), mỗi giờ bể tạo ra khối lượng nhôm là',m,[3*m,m/3*2,m/2,mt],`n(e) = It/F = ${f(I)}·10³·3600/96 500 = ${f(I*3600/96.5,0)} mol; n(Al) = ${f(I*1200/96.5,0)} mol; m = ${f(m,1)} kg.`,{dv:'kg',k:1}),
    S('Khối lượng nhôm thực tế bể tạo ra trong 1 giờ bằng bao nhiêu kilôgam (làm tròn đến hàng phần mười)?',tron(mt,1),`Lí thuyết: m = ItM/(3F) = ${f(I)}·10³·3600·27/(3·96 500) = ${f(m*1000,0)} g = ${f(m,1)} kg. Thực tế: ${f(m,1)}·90% ≈ ${f(mt,1)} kg.`,{dv:'kg'}),
    M(r,'Anode than chì phải được thay định kì vì','oxygen sinh ra ở anode phản ứng với than chì.',['than chì tan trong cryolite nóng chảy.','nhôm lỏng bám vào và hoà tan anode.','ion Al<sup>3+</sup> bị oxi hoá ở anode.'],'Ở anode: 2O²⁻ → O₂ + 4e. Oxygen nóng đốt cháy than chì tạo CO₂, CO.'),
    MS(r,'Điện năng tiêu thụ để sản xuất 1 kg nhôm ở bể này gần nhất với',E,[E/2,E/10,E*1.5,E*3],`Mỗi giờ tiêu thụ 4,5·${f(I)} = ${f(4.5*I,1)} kWh và tạo ${f(mt,1)} kg nhôm: ${f(4.5*I,1)}/${f(mt,1)} ≈ ${f(E,1)} kWh/kg.`,{dv:'kWh',k:1}),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Ở cathode xảy ra quá trình khử ion Al<sup>3+</sup>.',true,'Al³⁺ + 3e → Al.'],
      [`Có thể thu nhôm bằng cách điện phân dung dịch ${C('AlCl3')} trong nước.`,false,'Trong dung dịch nước, H₂O bị khử trước Al³⁺ nên chỉ thu được H₂.'],
      ['Tái chế nhôm phế liệu tốn ít năng lượng hơn nhiều so với điện phân vì chỉ cần nung chảy nhôm.',true,'Không phải khử Al³⁺ nữa. Tái chế chỉ tốn khoảng 5% năng lượng so với sản xuất từ quặng.']]),
    K(r,'Kéo thẻ vào chỗ trống. Trong bể điện phân, ion Al<sup>3+</sup> di chuyển về {{0}} và bị {{1}}; ion O<sup>2−</sup> di chuyển về {{2}} và bị {{3}}.',['cathode','khử','anode','oxi hoá'],['trung hoà'],'Cation về cathode nhận electron (bị khử), anion về anode nhường electron (bị oxi hoá).')]}});

CHUM('hoa','xaphong','Chỉ số xà phòng hoá của chất béo','hoa-12/2',r=>{
  const [ten,d]=r.pick([['dầu ô liu',13.5],['mỡ lợn',14],['dầu hướng dương',13.6]]),V=tron(25-d,1),cs=14*d,Mb=168000/cs;
  return{nl:`<p>Chỉ số xà phòng hoá là số miligam KOH cần để xà phòng hoá hoàn toàn triglyceride và trung hoà acid béo tự do trong 1 gam chất béo.</p><p>Đun 2,00 g ${ten} với 25,0 mL dung dịch KOH 0,50 M trong ethanol đến khi phản ứng hoàn toàn. Lượng KOH dư phản ứng vừa đủ với <b>${fx(V,1)} mL</b> dung dịch HCl 0,50 M. Làm mẫu trắng (không có chất béo) thì cần <b>25,0 mL</b> HCl 0,50 M.</p>`+bang(['Chất béo','Chỉ số xà phòng hoá tham khảo'],[['Dầu dừa','248 – 265'],['Mỡ lợn','192 – 203'],['Dầu ô liu','184 – 196'],['Dầu hướng dương','188 – 194']]),
  q:[
    S('Số mol KOH đã phản ứng với 2,00 g chất béo là bao nhiêu milimol?',tron(d*.5,2),`n = (25,0 − ${fx(V,1)})·0,50 = ${f(d*.5)} mmol.`,{dv:'mmol'}),
    MS(r,`Chỉ số xà phòng hoá của ${ten} theo thí nghiệm này là`,cs,[cs*2,cs/2,V*14,cs+40],`m(KOH) = ${f(d*.5)}·56 = ${f(d*28)} mg cho 2,00 g chất béo. Chỉ số = ${f(d*28)}/2,00 = ${f(cs)}.`,{k:1}),
    M(r,'Dầu dừa có chỉ số xà phòng hoá cao hơn hẳn các chất béo khác vì các gốc acid béo trong dầu dừa','có mạch carbon ngắn hơn nên phân tử khối triglyceride nhỏ hơn.',['có nhiều liên kết đôi C=C hơn.','có mạch carbon dài hơn nên cần nhiều KOH hơn.','đều là acid béo tự do.'],'Mỗi mol triglyceride cần 3 mol KOH. Phân tử khối nhỏ thì 1 gam chứa nhiều mol hơn, cần nhiều KOH hơn.'),
    MS(r,`Coi ${ten} chỉ gồm triglyceride. Phân tử khối trung bình của triglyceride gần nhất với`,Mb,[Mb/3,Mb*2/3,Mb*1.25],`1 gam cần ${f(cs)} mg KOH = ${f(cs/56)} mmol, ứng với ${f(cs/168)} mmol triglyceride. M ≈ 1000/${f(cs/168)} ≈ ${f(Mb,0)}.`,{k:0}),
    M(r,'Cần làm thêm mẫu trắng để','biết chính xác tổng lượng KOH ban đầu trong điều kiện thí nghiệm.',['làm chất xúc tác cho phản ứng xà phòng hoá.','xác định khối lượng glycerol sinh ra.','loại bỏ acid béo tự do trong chất béo.'],'KOH có thể hấp thụ CO₂ hoặc sai lệch nồng độ; mẫu trắng chịu cùng điều kiện nên loại được sai số này.'),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Xà phòng hoá 1 mol triglyceride tạo ra 1 mol glycerol và 3 mol muối của acid béo.',true,'(RCOO)₃C₃H₅ + 3KOH → 3RCOOK + C₃H₅(OH)₃.'],
      ['Chất béo bị ôi, có nhiều acid béo tự do thì không cần KOH để trung hoà.',false,'Acid béo tự do cũng phản ứng với KOH, tỉ lệ mol 1 : 1.'],
      ['Xà phòng mất tác dụng giặt rửa trong nước cứng vì tạo muối calcium, magnesium ít tan.',true,'Ví dụ kết tủa (C₁₇H₃₅COO)₂Ca.']]),
    N(r,'Những chất nào được tạo thành khi đun tristearin với dung dịch NaOH dư? (Chọn tất cả phương án đúng)',[['Sodium stearate.',true,'Muối của stearic acid, thành phần của xà phòng.'],['Glycerol.',true,'Alcohol ba chức tách ra từ triglyceride.'],['Stearic acid.',false,'Trong môi trường base dư, acid chuyển hết thành muối.'],['Ethylene glycol.',false,'Triglyceride là ester của glycerol, không phải của ethylene glycol.']])]}});

CHUM('hoa','galvani','Thế điện cực chuẩn và pin Galvani','hoa-12/15',r=>{
  const E={Zn:-.763,Fe:-.44,Ni:-.257,Cu:.34,Ag:.799},[a,b]=r.pick([['Zn','Cu'],['Fe','Cu'],['Ni','Ag'],['Zn','Ni']]),e=E[b]-E[a],nb=b==='Ag'?1:2,Io=x=>x+(x==='Ag'?'<sup>+</sup>':'<sup>2+</sup>'),[x,y]=a==='Zn'?['Fe','Ag']:['Zn','Cu'],W=s=>(E[s]>0?'+':'')+fx(E[s],3);
  return{nl:bang(['Cặp oxi hoá – khử',...Object.keys(E).map(s=>`${Io(s)}/${s}`)],[[`${i_('E')}° (V)`,...Object.keys(E).map(W)]],{ten:'Thế điện cực chuẩn'})+`<p>Một pin Galvani chuẩn gồm điện cực ${a} nhúng trong dung dịch ${Io(a)} 1 M và điện cực ${b} nhúng trong dung dịch ${Io(b)} 1 M, nối với nhau bằng cầu muối ${C('KNO3')}.</p>`,
  q:[
    MS(r,`Sức điện động chuẩn của pin ${a}–${b} là`,e,[Math.abs(E[b])-Math.abs(E[a])===e?e*2:Math.abs(Math.abs(E[b])-Math.abs(E[a])),Math.abs(E[a])+Math.abs(E[b])===e?e+.34:Math.abs(E[a])+Math.abs(E[b]),e+.2,e/2],`E°(pin) = E°(cathode) − E°(anode) = ${W(b)} − (${W(a)}) = ${fx(e,3)} V.`,{dv:'V',k:3}),
    M(r,'Khi pin hoạt động, electron ở mạch ngoài di chuyển',`từ điện cực ${a} sang điện cực ${b}.`,[`từ điện cực ${b} sang điện cực ${a}.`,`từ dung dịch ${Io(a)} qua cầu muối sang dung dịch ${Io(b)}.`,`từ cầu muối ra cả hai điện cực.`],`${a} có thế điện cực nhỏ hơn nên là cực âm (anode), nhường electron.`),
    M(r,`Trong quá trình pin phóng điện,`,`khối lượng điện cực ${a} giảm, khối lượng điện cực ${b} tăng.`,[`khối lượng điện cực ${a} tăng, khối lượng điện cực ${b} giảm.`,'khối lượng hai điện cực đều giảm.','khối lượng hai điện cực không đổi.'],`Ở anode ${a} tan ra thành ${a}²⁺; ở cathode ion của ${b} bị khử thành kim loại bám vào điện cực.`),
    MS(r,`Trong các cặp kim loại ở bảng, pin chuẩn có sức điện động lớn nhất bằng`,E.Ag-E.Zn,[E.Ag+E.Zn,E.Cu-E.Zn,E.Ag-E.Fe],'Chọn hai thế điện cực chênh nhau nhiều nhất: 0,799 − (−0,763) = 1,562 V (pin Zn–Ag).',{dv:'V',k:3}),
    S(`Khi 0,02 mol ${a} tan ra, số mol electron đi qua mạch ngoài là bao nhiêu?`,.04,`${a} → ${a}²⁺ + 2e nên n(e) = 2·0,02 = 0,04 mol.`,{dv:'mol'}),
    N(r,`Ở điều kiện chuẩn, những phản ứng nào tự xảy ra? (Chọn tất cả phương án đúng)`,[
      ['Fe + Cu<sup>2+</sup> → Fe<sup>2+</sup> + Cu',true,'E°(Cu²⁺/Cu) lớn hơn E°(Fe²⁺/Fe).'],['Cu + 2Ag<sup>+</sup> → Cu<sup>2+</sup> + 2Ag',true,'E°(Ag⁺/Ag) lớn hơn E°(Cu²⁺/Cu).'],['Ni + Zn<sup>2+</sup> → Ni<sup>2+</sup> + Zn',false,'E°(Zn²⁺/Zn) nhỏ hơn E°(Ni²⁺/Ni).'],['Zn + Ni<sup>2+</sup> → Zn<sup>2+</sup> + Ni',true,'E°(Ni²⁺/Ni) lớn hơn E°(Zn²⁺/Zn).']]),
    K(r,`Kéo thẻ vào chỗ trống. Để chống gỉ cho vỏ tàu biển bằng thép, người ta gắn các khối {{0}} vào vỏ tàu. Kim loại này có thế điện cực {{1}} sắt nên bị {{2}} thay cho sắt.`,['kẽm','nhỏ hơn','ăn mòn'],['đồng','lớn hơn','khử'],'Kẽm đóng vai trò anode hi sinh, bị oxi hoá trước; sắt là cathode nên được bảo vệ.')]}});

CHUM('hoa','docon','Cồn trong máu và máy đo nồng độ cồn','hoa-11/20',r=>{
  const c0=r.pick([.75,.9]),n=r.pick([2,3]),g=x=>tron(c0-.15*x,2),ml=n*330*.05,m=ml*.8;
  return{nl:`<p>Sau khi uống rượu, bia, ethanol ngấm vào máu rồi được gan chuyển hoá dần. Đồ thị là nồng độ ethanol trong máu của một người kể từ lúc đạt mức cao nhất.</p>`+duong([{ten:'',p:[0,1,2,3,4].map(x=>[x,g(x)])}],[0,4,1],[0,1,.25],'Thời gian (giờ)','Nồng độ ethanol trong máu (g/L)',`Nồng độ ethanol giảm đều từ ${f(c0)} g/L, mỗi giờ 0,15 g/L`)+`<p>Một loại máy đo cũ dùng phản ứng của hơi thở với potassium dichromate màu da cam, tạo ra muối Cr<sup>3+</sup> màu xanh lục:</p><p>${C('3C2H5OH + 2K2Cr2O7 + 8H2SO4 → 3CH3COOH + 2Cr2(SO4)3 + 2K2SO4 + 11H2O')}</p><p>Khối lượng riêng của ethanol là 0,8 g/mL.</p>`,
  q:[
    MS(r,'Theo đồ thị, mỗi giờ nồng độ ethanol trong máu giảm',.15,[.25,.3,.1],`Từ ${f(c0)} g/L xuống ${f(g(4))} g/L trong 4 giờ: ${f(c0-g(4))}/4 = 0,15 g/L.`,{dv:'g/L'}),
    S('Nếu nồng độ tiếp tục giảm đều, kể từ lúc đạt mức cao nhất sau bao nhiêu giờ thì trong máu hết ethanol?',c0/.15,`${f(c0)}/0,15 = ${f(c0/.15)} giờ.`,{dv:'giờ'}),
    M(r,`Trong phản ứng ở máy đo, ${C('C2H5OH')} đóng vai trò`,'chất khử.',['chất oxi hoá.','chất xúc tác.','môi trường.'],'Carbon của nhóm −CH₂OH tăng số oxi hoá; ethanol nhường electron cho Cr⁺⁶.'),
    MS(r,`Một người uống ${n} lon bia, mỗi lon 330 mL có độ cồn 5°. Khối lượng ethanol đã uống là`,m,[ml,m/2,m*1.25*1.25,m*2],`V(ethanol) = ${n}·330·5% = ${f(ml)} mL; m = ${f(ml)}·0,8 = ${f(m)} g.`,{dv:'g',k:1}),
    MS(r,`Hơi thở làm 0,02 mmol ${C('K2Cr2O7')} phản ứng hết thì chứa bao nhiêu miligam ethanol?`,1.38,[.92,2.76,.61],'n(C₂H₅OH) = 0,02·3/2 = 0,03 mmol; m = 0,03·46 = 1,38 mg.',{dv:'mg'}),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Khi có ethanol trong hơi thở, chất trong máy chuyển từ màu da cam sang xanh lục.',true,'Cr⁺⁶ (da cam) bị khử thành Cr³⁺ (xanh lục).'],
      ['Uống nhiều nước lọc ngay trước khi đo làm gan chuyển hoá hết ethanol.',false,'Gan chuyển hoá với tốc độ gần như không đổi, nước lọc không làm mất ethanol trong máu.'],
      ['Trong phản ứng trên, số oxi hoá của chromium giảm từ +6 xuống +3.',true,'Cr₂O₇²⁻ có Cr⁺⁶, Cr₂(SO₄)₃ có Cr⁺³.']]),
    N(r,'Những phát biểu nào về ethanol đúng? (Chọn tất cả phương án đúng)',[['Tan vô hạn trong nước.',true,'Tạo được liên kết hydrogen với nước.'],['Bị oxi hoá bởi CuO nung nóng tạo acetaldehyde.',true,'CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O.'],['Phản ứng được với dung dịch NaOH.',false,'Ethanol không phản ứng với NaOH; phenol thì có.'],['Lên men glucose thu được ethanol và carbon dioxide.',true,'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.']])]}});
