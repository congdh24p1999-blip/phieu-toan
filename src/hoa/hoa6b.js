/* ================================================================
   Khoa học tự nhiên 6 (phần Hoá học) – Bài 12 Một số vật liệu, Bài 13 Một số nguyên liệu, Bài 14 Một số nhiên liệu,
   Bài 15 Một số lương thực, thực phẩm, SGK Kết nối tri thức
   ================================================================ */
LY_G=6;
{
/* ---------------- Bài 12. Một số vật liệu ---------------- */
const P12=[
  ['Kim loại dẫn điện và dẫn nhiệt tốt.','Kim loại không dẫn điện và không dẫn nhiệt.','Vì vậy kim loại được dùng làm dây điện, nồi nấu.'],
  ['Thuỷ tinh trong suốt, cứng nhưng dễ vỡ.','Thuỷ tinh mềm, dẻo và dẫn điện tốt.','Thuỷ tinh dùng làm cửa sổ, bình, lọ.'],
  ['Cao su có tính đàn hồi, cách điện.','Cao su cứng, giòn và dẫn điện tốt.','Cao su dùng làm lốp xe, găng tay cách điện.'],
  ['Nhựa nhẹ, cách điện, dễ tạo hình.','Nhựa dẫn điện, dẫn nhiệt tốt hơn kim loại.','Nhựa dùng bọc dây điện, làm chai, hộp.'],
  ['Gỗ là vật liệu tự nhiên, dẫn nhiệt kém.','Gỗ là vật liệu nhân tạo, dẫn nhiệt tốt.','Gỗ dùng làm bàn ghế, cán dao, quai nồi.'],
  ['Gốm, sứ cách điện tốt, chịu được nhiệt độ cao.','Gốm, sứ dẫn điện tốt, dễ nóng chảy.','Sứ dùng làm vật cách điện trên cột điện, bát, đĩa.']];
const P12r=[
  ['3R là viết tắt của giảm thiểu, tái sử dụng, tái chế.','3R là viết tắt của mua mới, sử dụng một lần, vứt bỏ.','Reduce – Reuse – Recycle.'],
  ['Phân loại rác tại nhà giúp việc tái chế thuận lợi hơn.','Phân loại rác tại nhà làm tăng lượng rác thải ra môi trường.','Rác được phân loại dễ thu gom, tái chế.'],
  ['Pin hỏng cần được thu gom riêng để xử lí.','Pin hỏng có thể vứt chung với rác thải nhà bếp.','Pin chứa các chất độc hại cho đất, nước.'],
  ['Rác thải nhựa rất khó phân huỷ trong môi trường.','Rác thải nhựa phân huỷ hết sau vài ngày.','Túi nylon, chai nhựa tồn tại hàng trăm năm.'],
  ['Thức ăn thừa, rau quả hỏng có thể ủ làm phân bón.','Thức ăn thừa, rau quả hỏng có thể tái chế thành chai nhựa.','Đây là rác hữu cơ dễ phân huỷ.']];
LT(12,'vl','NB','tính chất của vật liệu',P12);
LT(12,'rac','TH','thu gom rác thải và tái sử dụng',P12r);
DEM(12,'dem','NB','tính chất của vật liệu',P12);
DEM(12,'demr','TH','thu gom rác thải và tái sử dụng',P12r);
PL(12,'dan','NB',{n:'Đồ vật',p:'làm bằng vật liệu dẫn điện',g:'Kim loại dẫn điện; nhựa, gỗ khô, cao su, thuỷ tinh, sứ cách điện.'},['Thìa nhôm','Đinh sắt','Dây đồng','Chìa khoá bằng đồng'],['Đũa gỗ khô','Thước nhựa','Lốp cao su','Cốc thuỷ tinh','Bát sứ']);
PL(12,'nh','TH',{n:'Vật liệu',p:'dẫn nhiệt tốt',g:'Kim loại dẫn nhiệt tốt; gỗ, nhựa, sứ, cao su dẫn nhiệt kém.'},['Nhôm','Đồng','Sắt','Thép'],['Gỗ','Nhựa','Sứ','Cao su']);
PL(12,'nhan','TH',{n:'Vật liệu',p:'do con người chế tạo ra',kp:'có sẵn trong <b>tự nhiên</b>',g:'Vật liệu nhân tạo: nhựa, thuỷ tinh, gốm, thép…; vật liệu tự nhiên: gỗ, đá, tre…'},['Nhựa','Thuỷ tinh','Gốm','Thép','Xi măng'],['Gỗ','Đá','Tre','Đất']);
CH(12,{
  chon:['TH',[
    ['Vật liệu thích hợp nhất để làm lõi dây dẫn điện là','đồng.',['nhựa.','cao su.','gỗ.'],'Đồng dẫn điện tốt, dẻo, dễ kéo sợi.'],
    ['Nồi nấu ăn thường có quai bằng gỗ hoặc nhựa vì các vật liệu này','dẫn nhiệt kém, tránh bị bỏng khi cầm.',['dẫn nhiệt tốt, giúp thức ăn nhanh chín.','nặng, giúp nồi chắc chắn.','dẫn điện tốt.'],'Gỗ, nhựa dẫn nhiệt kém.'],
    ['Vật liệu thích hợp nhất để làm lốp xe là','cao su.',['thuỷ tinh.','gốm.','gỗ.'],'Cao su có tính đàn hồi, chịu mài mòn.'],
    ['Vật liệu thích hợp nhất để làm kính cửa sổ là','thuỷ tinh.',['nhôm.','cao su.','gỗ.'],'Thuỷ tinh trong suốt, cho ánh sáng đi qua.'],
    ['Dây điện được bọc một lớp nhựa bên ngoài để','cách điện, tránh bị điện giật.',['dẫn điện tốt hơn.','dây nặng hơn.','dây dễ nóng chảy hơn.'],'Nhựa là vật liệu cách điện.']]],
  tnd:['TH',[
    ['Kẹp một vật vào mạch điện gồm pin, bóng đèn, thấy bóng đèn sáng. Vật đó có thể làm bằng','kim loại.',['nhựa.','gỗ khô.','thuỷ tinh.'],'Đèn sáng chứng tỏ vật liệu dẫn điện.'],
    ['Đặt bốn chiếc thìa bằng kim loại, sứ, nhựa, gỗ vào bát nước nóng. Sau khoảng 2 – 3 phút, cán thìa nào nóng nhất?','Thìa kim loại.',['Thìa sứ.','Thìa nhựa.','Thìa gỗ.'],'Kim loại dẫn nhiệt tốt nhất.'],
    ['Để kiểm tra một vật liệu có dẫn điện hay không, cần chuẩn bị bộ dụng cụ gồm','pin, bóng đèn, dây dẫn và kẹp.',['cân, nước, cốc.','nhiệt kế, đèn cồn.','thước kẻ, bút chì.'],'Lắp vật vào mạch, đèn sáng thì vật liệu dẫn điện.']]],
  bvm:['VD',[
    ['Cách xử lí nào sau đây phù hợp với quần áo cũ còn dùng được?','Quyên góp cho người cần hoặc dùng làm việc khác.',['Đốt ngoài trời.','Vứt xuống sông, hồ.','Chôn cùng pin hỏng.'],'Tái sử dụng giúp giảm rác thải.'],
    ['Việc nào sau đây là “giảm thiểu” trong chu trình 3R?','Mang túi vải đi chợ thay cho túi nylon.',['Nấu chảy chai nhựa cũ thành hạt nhựa.','Dùng lọ thuỷ tinh cũ để cắm hoa.','Vứt túi nylon vào thùng rác.'],'Giảm thiểu là hạn chế sử dụng, thải bỏ ít hơn.'],
    ['Việc nào sau đây là “tái chế”?','Nấu chảy lon nhôm cũ để đúc thành sản phẩm mới.',['Dùng chai nhựa cũ trồng cây.','Tắt đèn khi ra khỏi phòng.','Mang bình nước cá nhân đi học.'],'Tái chế là biến rác thải thành nguyên liệu, sản phẩm mới.'],
    ['Đồ dùng bằng sắt, thép dễ bị gỉ. Cách nào sau đây <b>không</b> giúp hạn chế gỉ?','Ngâm đồ dùng trong nước muối.',['Sơn phủ bề mặt.','Bôi dầu mỡ.','Để nơi khô ráo.'],'Nước muối làm sắt, thép gỉ nhanh hơn.']]]
});
BT(12,{
  giay:['TH',r=>{const n=r.pick([2,3,5,10]);return{d:'Tái chế 1 tấn giấy vụn giúp tránh được việc chặt khoảng 17 cây gỗ.',h:`số cây không phải chặt khi tái chế ${n} tấn giấy vụn`,a:17*n,u:'cây',w:[17+n,17*n-n,10*n],s:`17·${n} = ${17*n} cây.`}}],
  lon:['VD',r=>{const n=r.pick([200,400,500,1000]),m=r.pick([14,15]);return{d:`Mỗi vỏ lon nhôm nặng ${m} g. Khi tái chế thu lại được 90% khối lượng nhôm.`,h:`khối lượng nhôm thu được từ ${so(n)} vỏ lon`,a:lam(n*m*.9/1000,3),u:'kg',tr:2,w:[n*m/1000,n*m*.1/1000,n*m*.9/2000],s:`${so(n)}·${m} = ${so(n*m)} g = ${so(n*m/1000)} kg; thu được ${so(n*m/1000)}·90% = ${so(lam(n*m*.9/1000,3))} kg.`}}],
  tui:['VDC',r=>{const n=r.pick([500,1000,2000]),k=r.pick([3,4,5]);return{d:`Một khu dân cư có ${so(n)} hộ, mỗi hộ dùng ${k} túi nylon mỗi ngày, mỗi túi nặng 5 g.`,h:'khối lượng túi nylon thải ra trong 30 ngày',a:n*k*5*30/1e6,u:'tấn',tr:2,w:[n*k*5/1000,n*k*30/1e6,n*5*30/1e6],s:`${so(n)}·${k}·5·30 = ${so(n*k*150)} g = ${so(n*k*150/1e6)} tấn.`}}]
});
DB(12,{
  noi:['TH',r=>({d:'Một chiếc nồi có thân bằng nhôm, quai và núm vung bằng nhựa cứng.',i:[['Thân nồi làm bằng nhôm vì nhôm dẫn nhiệt tốt.','Thân nồi làm bằng nhôm vì nhôm cách nhiệt tốt.','Dẫn nhiệt tốt giúp thức ăn nhanh chín.'],['Quai nồi làm bằng nhựa vì nhựa dẫn nhiệt kém.','Quai nồi làm bằng nhựa vì nhựa dẫn nhiệt tốt.','Tránh bị bỏng khi cầm.'],['Nhôm là kim loại nên dẫn điện tốt.','Nhôm là kim loại nên cách điện tốt.','Kim loại dẫn điện, dẫn nhiệt tốt.'],['Khi nồi hỏng, phần nhôm có thể thu gom để tái chế.','Khi nồi hỏng, phần nhôm không thể tái chế.','Kim loại có thể nấu chảy để đúc sản phẩm mới.']]})],
  rac3:['TH',r=>({d:'Gia đình bạn Lan phân loại rác thành ba nhóm: (1) thức ăn thừa, vỏ rau quả; (2) giấy, chai nhựa, lon nhôm; (3) pin, bóng đèn hỏng.',i:[['Rác nhóm (1) có thể ủ làm phân bón.','Rác nhóm (1) có thể bán để tái chế thành nhựa.','Đây là rác hữu cơ dễ phân huỷ.'],['Rác nhóm (2) có thể thu gom để tái chế.','Rác nhóm (2) cần được đốt ngay tại nhà.','Giấy, nhựa, nhôm tái chế được.'],['Rác nhóm (3) cần thu gom riêng vì chứa chất độc hại.','Rác nhóm (3) có thể chôn trong vườn nhà.','Pin, bóng đèn chứa chất độc với đất, nước.'],['Phân loại rác góp phần bảo vệ môi trường.','Phân loại rác không có tác dụng gì với môi trường.','Giảm lượng rác phải chôn lấp, đốt.']]})]
});
TA(12,{
  t1:['TH',r=>{const L=r.shuffle([['Lõi dây điện làm bằng đồng','Đồng dẫn điện tốt'],['Lốp xe làm bằng cao su','Cao su có tính đàn hồi, chịu mài mòn'],['Kính cửa sổ làm bằng thuỷ tinh','Thuỷ tinh trong suốt, cho ánh sáng đi qua'],['Quai nồi làm bằng nhựa cứng hoặc gỗ','Nhựa, gỗ dẫn nhiệt kém'],['Vật cách điện trên cột điện làm bằng sứ','Sứ cách điện tốt, bền ngoài trời'],['Nồi nấu ăn làm bằng nhôm, thép','Kim loại dẫn nhiệt tốt, bền']]).slice(0,4);return{d:'Giải thích vì sao người ta chọn vật liệu trong mỗi trường hợp sau:',p:L.map(([a,b])=>[a+'.',[[b,.25]]])}}],
  t2:['VD',r=>({d:'Mỗi ngày gia đình em thải ra nhiều loại rác: vỏ rau quả, chai nhựa, giấy vụn, pin hỏng.',p:[['Nêu nội dung của chu trình 3R.',[['Giảm thiểu, tái sử dụng, tái chế',.25]]],['Đề xuất cách xử lí vỏ rau quả và chai nhựa.',[['Vỏ rau quả: ủ làm phân bón',.25],['Chai nhựa: tái sử dụng hoặc thu gom để tái chế',.25]]],['Vì sao không vứt pin hỏng chung với rác thải khác?',[['Pin chứa chất độc hại, gây ô nhiễm đất, nước',.25]]]]})]
});
/* ---------------- Bài 13. Một số nguyên liệu ---------------- */
const P13=[
  ['Đá vôi có thành phần chủ yếu là calcium carbonate.','Đá vôi có thành phần chủ yếu là sắt.','Đá vôi còn lẫn tạp chất như đất sét, cát.'],
  ['Đá vôi được dùng để sản xuất vôi sống, xi măng.','Đá vôi được dùng để sản xuất nhôm.','Nhôm được sản xuất từ quặng bauxite.'],
  ['Quặng bauxite được dùng để sản xuất nhôm.','Quặng bauxite được dùng để sản xuất gang, thép.','Gang, thép được sản xuất từ quặng sắt.'],
  ['Quặng là loại đất đá chứa các chất có giá trị với hàm lượng lớn.','Quặng là mọi loại đất đá có trong tự nhiên.','Quặng được khai thác và chế biến thành sản phẩm hữu dụng.'],
  ['Nguồn quặng tự nhiên không thể tái tạo, ngày càng cạn kiệt.','Nguồn quặng tự nhiên là vô tận.','Cần khai thác, sử dụng hợp lí.'],
  ['Cát là nguyên liệu để sản xuất thuỷ tinh.','Cát là nguyên liệu để sản xuất đường.','Đường được sản xuất từ cây mía, củ cải đường.'],
  ['Hydrochloric acid làm đá vôi sủi bọt khí.','Hydrochloric acid không tác dụng với đá vôi.','Đây là cách nhận biết đá vôi.']];
LT(13,'ngl','NB','nguyên liệu',P13);
DEM(13,'dem','TH','nguyên liệu',P13);
LT(13,'kt','TH','khai thác và sử dụng nguyên liệu',[
  ['Khai thác quặng cần đi đôi với bảo vệ môi trường.','Khai thác quặng không ảnh hưởng gì đến môi trường.','Khai thác bừa bãi gây xói mòn, ô nhiễm đất, nước.'],
  ['Cần trồng lại cây sau khi khai thác mỏ.','Sau khi khai thác mỏ không cần làm gì thêm.','Trồng cây giúp phục hồi đất, chống sạt lở.'],
  ['Tái chế kim loại giúp tiết kiệm quặng.','Tái chế kim loại làm quặng cạn kiệt nhanh hơn.','Dùng lại kim loại cũ nên khai thác quặng ít hơn.'],
  ['Bụi từ nhà máy sản xuất xi măng gây ô nhiễm không khí nếu không xử lí.','Bụi từ nhà máy sản xuất xi măng có lợi cho sức khoẻ.','Bụi gây bệnh đường hô hấp.'],
  ['Khai thác khoáng sản phải tuân theo quy định của pháp luật.','Mọi người có thể tự do khai thác khoáng sản.','Khoáng sản là tài nguyên quốc gia.']]);
PL(13,'sp','NB',{n:'Sản phẩm',p:'được sản xuất từ đá vôi',g:'Từ đá vôi sản xuất vôi sống, xi măng, bột nhẹ, đá làm đường, bê tông.'},['Vôi sống','Xi măng','Đá dăm làm đường','Bột nhẹ'],['Nhôm','Đường ăn','Giấy','Xăng','Gang']);
PL(13,'nlnt','TH',{n:'Chất',p:'là nguyên liệu lấy trực tiếp từ tự nhiên',g:'Đất, đá, cát, quặng, dầu mỏ là nguyên liệu tự nhiên; xi măng, thép, thuỷ tinh, gạch là sản phẩm.'},['Đá vôi','Quặng sắt','Dầu mỏ','Cát','Đất sét'],['Xi măng','Thép','Thuỷ tinh','Gạch','Nhựa']);
NX(13,{
  spn:['NB',r=>{const L=[['gang, thép','Quặng sắt'],['nhôm','Quặng bauxite'],['vôi sống','Đá vôi'],['thuỷ tinh','Cát'],['đường ăn','Cây mía'],['gạch ngói','Đất sét'],['xăng','Dầu mỏ']],x=r.pick(L),o=r.shuffle(L.filter(y=>y!==x)).slice(0,3);return{q:`Nguyên liệu chính để sản xuất ${x[0]} là`,a:x[1]+'.',w:o.map(y=>y[1]+'.'),s:`${x[1]} là nguyên liệu để sản xuất ${x[0]}.`}}]
});
CH(13,{
  dv:['TH',[
    ['Dùng đinh sắt vạch mạnh lên viên đá vôi thì thấy','trên mặt đá vôi có vết xước.',['đinh sắt bị gãy.','đá vôi không có vết gì.','đá vôi tan chảy.'],'Đá vôi mềm hơn sắt.'],
    ['Nhỏ vài giọt hydrochloric acid lên viên đá vôi thì thấy','có bọt khí sủi lên.',['đá vôi chuyển sang màu đỏ.','không có hiện tượng gì.','đá vôi bốc cháy.'],'Đá vôi tác dụng với acid tạo ra chất khí.'],
    ['Khi nung đá vôi ở nhiệt độ cao trong lò, ta thu được','vôi sống.',['thép.','thuỷ tinh.','than đá.'],'Đá vôi bị nung nóng tạo thành vôi sống.'],
    ['Ở lò cao, nguyên liệu chính để sản xuất gang gồm quặng sắt, đá vôi và','than cốc.',['cát.','dầu hoả.','đường.'],'Quặng sắt nung với than cốc thu được gang.']]],
  vn:['TH',[
    ['Ở nước ta, quặng bauxite (quặng nhôm) tập trung nhiều ở','Tây Nguyên.',['Đồng bằng sông Hồng.','Đồng bằng sông Cửu Long.','ven biển miền Trung.'],'Tây Nguyên có trữ lượng quặng nhôm lớn.'],
    ['Quặng sắt ở nước ta có nhiều ở tỉnh','Thái Nguyên.',['Cà Mau.','An Giang.','Vĩnh Long.'],'Thái Nguyên có mỏ quặng sắt và khu gang thép.'],
    ['Vịnh Hạ Long có hàng nghìn hòn đảo được tạo nên chủ yếu từ','đá vôi.',['quặng sắt.','than đá.','cát.'],'Các đảo đá vôi bị nước biển ăn mòn thành nhiều hình dạng.']]],
  mtk:['VD',[
    ['Việc khai thác đá vôi bừa bãi có thể gây ra hậu quả nào?','Phá huỷ cảnh quan, gây sạt lở, ô nhiễm bụi.',['Làm không khí trong lành hơn.','Làm tăng diện tích rừng.','Làm nước sông sạch hơn.'],'Cần khai thác theo quy hoạch.'],
    ['Biện pháp nào sau đây giúp sử dụng nguyên liệu hiệu quả, bền vững?','Thu gom, tái chế phế liệu kim loại.',['Khai thác quặng càng nhiều càng tốt.','Xuất khẩu toàn bộ quặng thô.','Vứt bỏ đồ kim loại cũ ra môi trường.'],'Tái chế giúp tiết kiệm tài nguyên.'],
    ['Tượng làm bằng đá vôi đặt ngoài trời bị hư hại dần do','mưa acid.',['ánh trăng.','gió nhẹ.','sương mù.'],'Acid trong nước mưa phản ứng với đá vôi.']]]
});
BT(13,{
  sat:['TH',r=>{const m=r.pick([10,20,50,100]),p=r.pick([60,50,40]);return{d:`Một loại quặng sắt chứa ${p}% sắt về khối lượng.`,h:`khối lượng sắt có trong ${m} tấn quặng`,a:m*p/100,u:'tấn',w:[m*(100-p)/100===m*p/100?m*p/200:m*(100-p)/100,m*p/50,m-p>0&&m-p!==m*p/100?m-p:m*p/400],s:`${m}·${p}% = ${so(m*p/100)} tấn.`}}],
  voi:['VD',r=>{const m=r.pick([10,20,50]);return{d:'Nung 100 kg đá vôi nguyên chất thu được 56 kg vôi sống.',h:`khối lượng vôi sống thu được khi nung ${m} tấn đá vôi nguyên chất`,a:m*.56,u:'tấn',w:[m*.44,m,m*.28],s:`Vôi sống bằng 56% khối lượng đá vôi: ${m}·56% = ${so(m*.56)} tấn.`}}],
  gang:['VDC',r=>{const g=r.pick([57,95,190]),p=r.pick([50,60]);const a=g*.95/(p/100);return{d:`Một nhà máy cần sản xuất ${g} tấn gang chứa 95% sắt từ quặng chứa ${p}% sắt. Coi toàn bộ sắt trong quặng chuyển vào gang.`,h:'khối lượng quặng cần dùng',a:lam(a,4),tr:1,u:'tấn',w:[g*.95,g*100/p,g*.95*p/100],s:`Khối lượng sắt: ${g}·95% = ${so(g*.95)} tấn; quặng: ${so(g*.95)} : ${p}% ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))} tấn.`}}],
  tap:['VDC',r=>{const m=r.pick([20,50,100]),p=r.pick([80,90,75]);return{d:`Đá vôi ở một mỏ chứa ${p}% calcium carbonate, còn lại là tạp chất. Nung 100 kg calcium carbonate thu được 56 kg vôi sống.`,h:`khối lượng vôi sống tạo ra từ calcium carbonate khi nung ${m} tấn đá vôi này`,a:lam(m*p/100*.56,3),u:'tấn',w:[m*.56,m*p/100,m*p/100*.44],s:`Calcium carbonate: ${m}·${p}% = ${so(m*p/100)} tấn; vôi sống: ${so(m*p/100)}·56% = ${so(lam(m*p/100*.56,3))} tấn.`}}]
});
DB(13,{
  quang:['TH',r=>({d:'Bauxite là loại quặng có ở Tây Nguyên. Từ bauxite người ta sản xuất nhôm, một kim loại nhẹ, dẫn điện tốt.',i:[['Bauxite là nguyên liệu tự nhiên.','Bauxite là nguyên liệu nhân tạo.','Quặng được khai thác từ tự nhiên.'],['Nhôm được dùng trong chế tạo máy bay vì nhẹ và bền.','Nhôm được dùng trong chế tạo máy bay vì nặng.','Nhôm nhẹ hơn sắt, thép nhiều.'],['Khai thác bauxite cần chú ý xử lí chất thải, trồng lại cây.','Khai thác bauxite không cần quan tâm đến môi trường.','Khai thác quặng làm mất lớp đất phủ, gây ô nhiễm nước.'],['Tái chế lon nhôm giúp giảm lượng bauxite cần khai thác.','Tái chế lon nhôm làm tăng lượng bauxite cần khai thác.','Nhôm tái chế thay thế một phần nhôm sản xuất từ quặng.']]})],
  thu:['TH',r=>({d:'Một học sinh làm thí nghiệm với viên đá vôi: (1) dùng đinh sắt vạch lên bề mặt; (2) nhỏ vài giọt hydrochloric acid lên viên đá.',i:[['Ở thí nghiệm (1), đá vôi có vết xước.','Ở thí nghiệm (1), đinh sắt bị xước còn đá vôi thì không.','Đá vôi mềm hơn sắt.'],['Ở thí nghiệm (2), có bọt khí sủi lên.','Ở thí nghiệm (2), không có hiện tượng gì.','Đá vôi tác dụng với acid.'],['Thí nghiệm (2) thể hiện tính chất hoá học của đá vôi.','Thí nghiệm (2) thể hiện tính chất vật lí của đá vôi.','Có chất mới tạo thành.'],['Khi làm thí nghiệm với acid cần đeo kính, găng tay bảo hộ.','Khi làm thí nghiệm với acid có thể dùng tay trần để cầm acid.','Acid ăn mòn da, mắt.']]})]
});
TA(13,{
  t1:['TH',r=>({d:'Trả lời các câu hỏi sau về đá vôi.',p:[['Nêu thành phần chủ yếu của đá vôi.',[['Calcium carbonate',.25]]],['Nêu hai ứng dụng của đá vôi.',[['Sản xuất vôi sống, xi măng',.25],['Làm đường, bê tông, chất độn trong sản xuất cao su, xà phòng (nêu một ý)',.25]]],['Nêu cách nhận biết đá vôi bằng hydrochloric acid.',[['Nhỏ acid lên mẫu đá, nếu sủi bọt khí thì đó là đá vôi',.25]]]]})],
  t2:['VD',r=>{const m=r.pick([50,100,200]),p=r.pick([40,50,60]);return{d:`Một mỏ quặng sắt chứa ${p}% sắt về khối lượng.`,p:[[`Tính khối lượng sắt có trong ${m} tấn quặng.`,[[`${m}·${p}% = ${m*p/100} tấn`,.25]]],['Nêu một sản phẩm được làm từ sắt, thép trong đời sống.',[['Khung nhà, cầu, dao, kéo, đinh (nêu một sản phẩm)',.25]]],['Vì sao phải khai thác và sử dụng quặng hợp lí? Nêu một biện pháp.',[['Vì quặng là tài nguyên hữu hạn, không tái tạo được',.25],['Tái chế phế liệu kim loại, khai thác theo quy hoạch',.25]]]]}}]
});
/* ---------------- Bài 14. Một số nhiên liệu ---------------- */
const P14=[
  ['Nhiên liệu là những chất cháy được và khi cháy toả nhiều nhiệt.','Nhiên liệu là những chất không cháy được.','Ví dụ: gỗ, than, xăng, khí đốt.'],
  ['Nhiên liệu có thể tồn tại ở thể rắn, thể lỏng hoặc thể khí.','Nhiên liệu chỉ tồn tại ở thể lỏng.','Than ở thể rắn, xăng ở thể lỏng, khí thiên nhiên ở thể khí.'],
  ['Than đá, dầu mỏ, khí thiên nhiên là nhiên liệu hoá thạch.','Củi, rơm rạ là nhiên liệu hoá thạch.','Nhiên liệu hoá thạch hình thành qua hàng triệu năm.'],
  ['Nhiên liệu hoá thạch là nguồn năng lượng không tái tạo.','Nhiên liệu hoá thạch là nguồn năng lượng tái tạo.','Phải mất hàng triệu năm mới hình thành nên sẽ cạn kiệt.'],
  ['Hầu hết nhiên liệu lỏng như xăng, dầu nhẹ hơn nước và không tan trong nước.','Hầu hết nhiên liệu lỏng như xăng, dầu nặng hơn nước và tan tốt trong nước.','Cồn là trường hợp tan được trong nước.'],
  ['Khi chưng cất dầu thô, ta thu được xăng, dầu hoả, khí đốt.','Khi chưng cất dầu thô, ta thu được than đá.','Than đá khai thác từ mỏ than.'],
  ['Điện mặt trời, điện gió góp phần thay thế nhiên liệu hoá thạch.','Than đá góp phần thay thế năng lượng tái tạo để bảo vệ môi trường.','Năng lượng tái tạo sạch hơn.']];
LT(14,'nhl','NB','nhiên liệu',P14);
DEM(14,'dem','TH','nhiên liệu',P14);
LT(14,'at','TH','sử dụng nhiên liệu an toàn, tiết kiệm',[
  ['Khi ngửi thấy mùi gas trong nhà, cần khoá van bình gas và mở cửa.','Khi ngửi thấy mùi gas trong nhà, cần bật quạt điện, bật bếp để kiểm tra.','Tia lửa điện có thể gây nổ khí gas.'],
  ['Điều chỉnh ngọn lửa vừa với đáy nồi giúp tiết kiệm nhiên liệu.','Để ngọn lửa thật to, trùm ra ngoài đáy nồi giúp tiết kiệm nhiên liệu.','Lửa quá to làm mất nhiều nhiệt ra môi trường.'],
  ['Không dùng nước để dập đám cháy xăng, dầu.','Nên dùng nước để dập đám cháy xăng, dầu.','Xăng, dầu nhẹ hơn nước, nổi lên làm đám cháy lan rộng.'],
  ['Đốt than tổ ong trong phòng kín có thể gây ngộ độc khí.','Đốt than tổ ong trong phòng kín giúp không khí trong lành.','Than cháy thiếu oxygen sinh khí độc carbon monoxide.'],
  ['Cung cấp đủ không khí giúp nhiên liệu cháy hoàn toàn.','Bịt kín bếp giúp nhiên liệu cháy hoàn toàn.','Cháy hoàn toàn toả nhiều nhiệt, ít khói, ít khí độc.']]);
PL(14,'ran','NB',{n:'Nhiên liệu',p:'ở thể rắn trong điều kiện thường',g:'Than, củi, nến ở thể rắn; xăng, dầu, cồn ở thể lỏng; khí thiên nhiên, khí biogas ở thể khí.'},['Than đá','Củi','Than củi'],['Xăng','Dầu hoả','Cồn','Khí thiên nhiên','Khí biogas']);
PL(14,'tt','TH',{n:'Nguồn năng lượng',p:'là nguồn năng lượng tái tạo',g:'Năng lượng mặt trời, gió, nước, địa nhiệt, sinh học là năng lượng tái tạo.'},['Năng lượng mặt trời','Năng lượng gió','Thuỷ điện','Địa nhiệt'],['Than đá','Dầu mỏ','Khí thiên nhiên']);
CH(14,{
  nb:['NB',[
    ['Ở nước ta, than đá tập trung nhiều nhất ở tỉnh','Quảng Ninh.',['Cà Mau.','Đắk Lắk.','Vĩnh Long.'],'Quảng Ninh có các mỏ than lớn như Cửa Ông, Vàng Danh.'],
    ['Nhiên liệu nào sau đây thường dùng cho xe máy?','Xăng.',['Than đá.','Củi.','Dầu ăn.'],'Động cơ xe máy đốt cháy xăng.'],
    ['Nhiên liệu nào sau đây tan được trong nước?','Cồn.',['Xăng.','Dầu hoả.','Than đá.'],'Cồn tan tốt trong nước.'],
    ['Trong các nhiên liệu sau, nhiên liệu khi đốt gây ô nhiễm không khí nhiều nhất là','than đá.',['khí thiên nhiên.','xăng.','dầu hoả.'],'Than đá chứa nhiều tạp chất, khi cháy sinh ra nhiều chất độc hại.']]],
  thg:['TH',[
    ['Mở nắp bình xăng ta ngửi thấy mùi đặc trưng vì xăng','dễ bay hơi.',['dễ đông đặc.','khó bay hơi.','tan trong không khí ở thể rắn.'],'Hơi xăng lan toả trong không khí.'],
    ['Để dập tắt bếp than củi an toàn, có thể','phủ kín than bằng cát hoặc tro.',['đổ xăng lên than.','quạt mạnh vào than.','thêm củi vào bếp.'],'Phủ kín để ngăn than tiếp xúc với oxygen.'],
    ['Khi chẻ nhỏ củi, bếp lửa cháy mạnh hơn vì','củi tiếp xúc với không khí nhiều hơn.',['củi nặng hơn.','củi ướt hơn.','củi chứa nhiều nước hơn.'],'Tiếp xúc nhiều với oxygen giúp củi cháy nhanh, hoàn toàn.'],
    ['Khí thiên nhiên và dầu mỏ thường được tìm thấy','cùng nhau trong mỏ dầu.',['trong nước sông.','trên ngọn cây.','trong mỏ muối.'],'Khí thiên nhiên nằm phía trên lớp dầu trong mỏ.']]],
  vda:['VD',[
    ['Khi đám cháy do xăng dầu xảy ra, nên dùng vật nào sau đây để dập lửa?','Cát hoặc chăn ướt trùm kín.',['Nước dội trực tiếp.','Quạt thổi mạnh.','Giấy, vải khô.'],'Cát, chăn ướt ngăn oxygen tiếp xúc với nhiên liệu.'],
    ['Việc nào sau đây giúp tiết kiệm nhiên liệu khi đi lại?','Đi xe buýt, đi xe đạp.',['Mỗi người đi một ô tô riêng.','Để xe nổ máy khi dừng lâu.','Chạy xe với lốp non hơi.'],'Phương tiện công cộng chở nhiều người, giảm nhiên liệu cho mỗi người.'],
    ['Vì sao cần tìm các nguồn năng lượng thay thế nhiên liệu hoá thạch?','Vì nhiên liệu hoá thạch sẽ cạn kiệt và gây ô nhiễm môi trường.',['Vì nhiên liệu hoá thạch không toả nhiệt.','Vì nhiên liệu hoá thạch có quá nhiều, dùng không hết.','Vì nhiên liệu hoá thạch không cháy được.'],'Nhiên liệu hoá thạch không tái tạo được.']]]
});
BT(14,{
  gas:['TH',r=>{const m=r.pick([12,13]),g=r.pick([.3,.4,.5]);const a=m/g;return{d:`Một bình gas chứa ${m} kg khí hoá lỏng. Mỗi ngày gia đình dùng hết ${so(g)} kg.`,h:'số ngày dùng hết bình gas (làm tròn xuống số ngày nguyên)',a:Math.floor(a+1e-9),u:'ngày',w:[Math.floor(m*g)||6,Math.floor(a+1e-9)+10,Math.floor(a+1e-9)-5],s:`${m} : ${so(g)} ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))}, tức dùng được ${Math.floor(a+1e-9)} ngày.`}}],
  xangk:['TH',r=>{const c=r.pick([2,6,8]),s=r.pick([50,150,200,250]);return{d:`Một ${c===2?'xe máy':'ô tô'} tiêu thụ trung bình ${c} L xăng khi đi 100 km.`,h:`lượng xăng cần dùng khi xe đi ${s} km`,a:s*c/100,u:'L',w:[s/c,s*c/50,s*c/200],s:`${s} : 100·${c} = ${so(s*c/100)} L.`}}],
  tk:['VD',r=>{const m=r.pick([10,12]),p=r.pick([10,15,20,25]);return{d:`Mỗi tháng một gia đình dùng ${m} kg gas. Nhờ điều chỉnh lửa hợp lí, lượng gas dùng giảm ${p}%.`,h:'khối lượng gas tiết kiệm được trong một năm',a:lam(m*p/100*12,3),u:'kg',w:[m*p/100,m*(100-p)/100*12,m*12],s:`Mỗi tháng tiết kiệm ${m}·${p}% = ${so(m*p/100)} kg; một năm: ${so(m*p/100)}·12 = ${so(lam(m*p/100*12,3))} kg.`}}],
  nhiet:['VDC',r=>{const k=r.pick([2,3,6]),h=r.pick([40,50]);return{d:`Đốt cháy 1 kg than củi toả ra khoảng 30 000 kJ, đốt cháy 1 kg gas toả ra khoảng 45 000 kJ. Bếp than chỉ dùng được ${h===40?20:25}% lượng nhiệt, bếp gas dùng được ${h}% lượng nhiệt để nấu ăn.`,h:`khối lượng gas thay thế cho ${k} kg than củi để có cùng lượng nhiệt dùng nấu ăn`,a:k*30000*(h===40?.2:.25)/(45000*h/100),u:'kg',tr:2,w:[k*30/45,k*(h===40?.2:.25),k],s:`Nhiệt có ích từ than: ${k}·30 000·${h===40?20:25}% = ${so(k*30000*(h===40?.2:.25))} kJ. Mỗi kg gas: 45 000·${h}% = ${so(45000*h/100)} kJ. Khối lượng gas: ${so(k*30000*(h===40?.2:.25))} : ${so(45000*h/100)} ${gan(lam(k*30000*(h===40?.2:.25)/(45000*h/100),2),k*30000*(h===40?.2:.25)/(45000*h/100))?'=':'≈'} ${so(lam(k*30000*(h===40?.2:.25)/(45000*h/100),2))} kg.`}}]
});
DB(14,{
  gasd:['TH',r=>({d:'Buổi tối, bạn Nam về nhà và ngửi thấy mùi gas nồng nặc trong bếp.',i:[['Nam cần khoá van bình gas.','Nam cần bật bếp gas để đốt hết khí.','Bật lửa có thể gây cháy nổ.'],['Nam cần mở cửa để khí gas thoát ra ngoài.','Nam cần đóng kín cửa để khí gas không bay ra ngoài.','Thông thoáng giúp giảm nồng độ gas.'],['Nam không nên bật công tắc điện, quạt điện.','Nam nên bật quạt điện để thổi gas ra ngoài.','Tia lửa điện có thể làm gas nổ.'],['Gas là nhiên liệu dễ cháy.','Gas là chất không cháy được.','Vì vậy cần rất cẩn thận khi dùng.']]})],
  hth:['VD',r=>({d:'Than đá, dầu mỏ, khí thiên nhiên được hình thành từ xác sinh vật qua hàng triệu năm, hiện cung cấp phần lớn năng lượng cho con người.',i:[['Đây là các nhiên liệu hoá thạch.','Đây là các nguồn năng lượng tái tạo.','Hình thành qua hàng triệu năm nên không tái tạo kịp.'],['Đốt các nhiên liệu này thải ra nhiều khí carbon dioxide.','Đốt các nhiên liệu này thải ra nhiều khí oxygen.','Carbon dioxide làm Trái Đất ấm lên.'],['Cần sử dụng tiết kiệm các nhiên liệu này.','Có thể sử dụng thoải mái vì các nhiên liệu này là vô tận.','Trữ lượng có hạn.'],['Phát triển điện gió, điện mặt trời giúp giảm phụ thuộc vào các nhiên liệu này.','Phát triển điện gió, điện mặt trời làm các nhiên liệu này cạn kiệt nhanh hơn.','Năng lượng tái tạo thay thế một phần nhiên liệu hoá thạch.']]})]
});
TA(14,{
  t1:['TH',r=>({d:'Cho các nhiên liệu: than đá, xăng, khí thiên nhiên, củi, dầu hoả.',p:[['Phân loại các nhiên liệu trên theo thể (ở điều kiện thường).',[['Thể rắn: than đá, củi',.25],['Thể lỏng: xăng, dầu hoả; thể khí: khí thiên nhiên',.25]]],['Nhiên liệu nào trong dãy là nhiên liệu hoá thạch hoặc sản phẩm từ nhiên liệu hoá thạch?',[['Than đá, xăng, khí thiên nhiên, dầu hoả',.25]]],['Nêu một biện pháp dùng nhiên liệu tiết kiệm trong nấu ăn.',[['Để lửa vừa đáy nồi, đậy nắp nồi khi nấu (nêu một ý)',.25]]]]})],
  t2:['VD',r=>{const c=r.pick([2,8]),s=r.pick([20,30,25]);return{d:`Mỗi ngày bố bạn An đi làm bằng ${c===2?'xe máy':'ô tô'} quãng đường ${s} km, xe tiêu thụ ${c} L xăng cho 100 km.`,p:[['Tính lượng xăng dùng trong 25 ngày đi làm.',[[`Quãng đường: ${s}·25 = ${s*25} km`,.25],[`Lượng xăng: ${s*25} : 100·${c} = ${so(s*25*c/100)} L`,.25]]],['Nêu một cách giảm lượng xăng tiêu thụ và một lợi ích của việc đó đối với môi trường.',[['Đi xe buýt, đi chung xe, đi xe đạp (nêu một ý)',.25],['Giảm khí thải, giảm ô nhiễm không khí',.25]]]]}}],
  t3:['VDC',r=>({d:'Khi xào thức ăn, dầu trong chảo bị bén lửa cháy to.',p:[['Vì sao không được dội nước vào chảo dầu đang cháy?',[['Dầu nhẹ hơn nước, không tan trong nước nên nổi lên trên',.25],['Nước sôi bùng làm dầu bắn ra, đám cháy lan rộng',.25]]],['Nêu cách xử lí đúng và giải thích.',[['Tắt bếp, dùng vung hoặc khăn ướt trùm kín chảo',.25],['Ngăn oxygen tiếp xúc với dầu nên lửa tắt',.25]]]]})]
});
/* ---------------- Bài 15. Một số lương thực, thực phẩm ---------------- */
const P15=[
  ['Carbohydrate là nguồn cung cấp năng lượng chính cho cơ thể.','Vitamin là nguồn cung cấp năng lượng chính cho cơ thể.','Tinh bột, đường thuộc nhóm carbohydrate.'],
  ['Protein có vai trò cấu tạo, duy trì và phát triển cơ thể.','Protein chỉ có vai trò tạo màu cho thức ăn.','Protein có nhiều trong thịt, cá, trứng, sữa, đậu, đỗ.'],
  ['Lipid (chất béo) là nguồn dự trữ năng lượng của cơ thể.','Lipid (chất béo) có nhiều nhất trong rau xanh.','Lipid có nhiều trong mỡ, bơ, dầu thực vật, lạc, vừng.'],
  ['Thiếu calcium làm xương xốp, yếu.','Thiếu calcium gây bệnh bướu cổ.','Bướu cổ là do thiếu iodine.'],
  ['Thiếu iodine có thể gây bệnh bướu cổ.','Thiếu iodine làm mắt kém.','Mắt kém thường do thiếu vitamin A.'],
  ['Vitamin A, D, E, K tan trong chất béo.','Vitamin A, D, E, K tan trong nước.','Vitamin B, C tan trong nước.'],
  ['Gạo, ngô, khoai, sắn là lương thực giàu tinh bột.','Gạo, ngô, khoai, sắn là thực phẩm giàu chất béo.','Lương thực là nguồn tinh bột.']];
LT(15,'dd','NB','lương thực, thực phẩm và chất dinh dưỡng',P15);
DEM(15,'dem','TH','lương thực, thực phẩm và chất dinh dưỡng',P15);
LT(15,'bq','TH','bảo quản và sử dụng lương thực, thực phẩm',[
  ['Thịt, cá tươi cần được bảo quản lạnh để giữ được lâu.','Thịt, cá tươi để ngoài nắng nóng sẽ giữ được lâu.','Nhiệt độ thấp làm vi khuẩn phát triển chậm.'],
  ['Phơi khô thóc, ngô giúp bảo quản được lâu.','Để thóc, ngô ẩm ướt giúp bảo quản được lâu.','Ẩm ướt làm lương thực bị mốc.'],
  ['Không nên ăn gạo, lạc đã bị mốc vì có chất độc.','Gạo, lạc bị mốc chỉ cần rửa sạch là ăn được.','Nấm mốc sinh ra chất cực độc gây ung thư.'],
  ['Bữa ăn nên có nhiều loại thức ăn để đủ chất dinh dưỡng.','Bữa ăn chỉ cần một loại thức ăn yêu thích là đủ.','Mỗi loại thức ăn cung cấp các chất khác nhau.'],
  ['Ăn quá nhiều mà ít vận động dễ bị béo phì.','Ăn quá nhiều mà ít vận động giúp cơ thể gầy đi.','Năng lượng thừa được dự trữ dưới dạng chất béo.']]);
PL(15,'lt','NB',{n:'Loại thức ăn',p:'là lương thực',g:'Lương thực là nguồn tinh bột: gạo, ngô, khoai, sắn, lúa mì.'},['Gạo','Ngô','Khoai lang','Sắn','Lúa mì'],['Thịt lợn','Cá','Trứng','Rau muống','Sữa','Dầu ăn']);
PL(15,'dam','TH',{n:'Thực phẩm',p:'giàu protein (chất đạm)',g:'Protein có nhiều trong thịt, cá, trứng, sữa, đậu, đỗ.'},['Thịt bò','Cá','Trứng','Đậu phụ'],['Gạo','Đường','Dầu ăn','Rau muống','Khoai lang']);
PL(15,'beo','TH',{n:'Thực phẩm',p:'giàu lipid (chất béo)',g:'Lipid có nhiều trong bơ, mỡ, dầu thực vật, lạc, vừng.'},['Mỡ lợn','Bơ','Dầu thực vật','Vừng'],['Gạo','Dưa chuột','Rau cải','Cam','Đường']);
CH(15,{
  vit:['NB',[
    ['Vitamin nào tốt cho mắt?','Vitamin A.',['Vitamin C.','Vitamin D.','Vitamin K.'],'Thiếu vitamin A gây bệnh quáng gà.'],
    ['Vitamin nào giúp xương phát triển tốt?','Vitamin D.',['Vitamin A.','Vitamin C.','Vitamin B1.'],'Vitamin D giúp hấp thu calcium.'],
    ['Nhóm vitamin nào sau đây tan trong nước?','Vitamin B, C.',['Vitamin A, D.','Vitamin E, K.','Vitamin A, K.'],'Vitamin A, D, E, K tan trong chất béo.'],
    ['Chất nào sau đây thuộc nhóm carbohydrate?','Tinh bột.',['Protein.','Dầu thực vật.','Vitamin C.'],'Carbohydrate gồm tinh bột, đường, chất xơ.'],
    ['Chất khoáng nào cần cho sự chắc khoẻ của xương và răng?','Calcium.',['Iodine.','Sắt.','Kẽm.'],'Calcium có nhiều trong sữa, tôm, cua.']]],
  hd:['TH',[
    ['Cà rốt, cà chua nên xào, nấu với dầu, mỡ vì','vitamin A tan trong chất béo nên cơ thể hấp thu tốt hơn.',['dầu, mỡ làm mất vitamin A.','vitamin A chỉ tan trong nước.','cà rốt không có chất dinh dưỡng.'],'Thiếu dầu, mỡ thì cơ thể khó hấp thu vitamin A.'],
    ['Dấu hiệu nào sau đây cho thấy cơm đã bị thiu?','Có mùi chua, bị nhớt.',['Cơm trắng, dẻo.','Cơm còn nóng.','Cơm có mùi thơm của gạo.'],'Vi khuẩn làm biến đổi cơm, sinh ra chất độc.'],
    ['Khi ngâm gạo trong nước vài giờ, hạt gạo','mềm hơn.',['cứng hơn.','chuyển sang màu đen.','tan hết trong nước.'],'Hạt gạo ngấm nước, trở nên mềm.'],
    ['Cách bảo quản nào phù hợp với gạo?','Để nơi khô ráo, trong thùng kín.',['Ngâm trong nước.','Để nơi ẩm thấp.','Phơi ngoài mưa.'],'Khô ráo giúp gạo không bị mốc, mọt.']]],
  vdt:['VD',[
    ['Bữa ăn nào sau đây cung cấp đủ bốn nhóm chất dinh dưỡng nhất?','Cơm, thịt kho, rau luộc, canh cua, cam.',['Cơm trắng và nước ngọt.','Bánh mì và kẹo.','Khoai lang và sắn.'],'Có tinh bột, protein, lipid, vitamin và chất khoáng.'],
    ['Một bạn thường xuyên ăn đồ chiên rán, uống nước ngọt và ít vận động. Bạn đó dễ bị','thừa cân, béo phì.',['suy dinh dưỡng do thiếu năng lượng.','thiếu nước.','bướu cổ.'],'Năng lượng thừa tích luỹ thành mỡ.'],
    ['Để phòng bệnh bướu cổ, trong nấu ăn nên dùng','muối có bổ sung iodine.',['nhiều đường.','nhiều ớt.','nhiều dầu ăn.'],'Thiếu iodine gây bướu cổ.'],
    ['Vì sao cần nấu chín kĩ thịt, cá trước khi ăn?','Để diệt vi khuẩn, kí sinh trùng có hại.',['Để thịt, cá có màu trắng.','Để làm mất hết chất dinh dưỡng.','Để thịt, cá nặng hơn.'],'Nhiệt độ cao tiêu diệt vi khuẩn.']]]
});
BT(15,{
  prot:['TH',r=>{const [t,p]=r.pick([['thịt bò',21],['thịt gà',20],['cá chép',16],['trứng gà',13]]),m=r.pick([150,200,300,50]);return{d:`Cứ 100 g ${t} chứa khoảng ${p} g protein.`,h:`khối lượng protein có trong ${m} g ${t}`,a:m*p/100,u:'g',w:[m-p,m*p/50,m*p/200],s:`${m} : 100·${p} = ${so(m*p/100)} g.`}}],
  nlg:['VD',r=>{const c=r.pick([50,60,80]),p=r.pick([10,20]),l=r.pick([5,10]);return{d:`Khi cơ thể sử dụng, 1 g carbohydrate hoặc 1 g protein cung cấp khoảng 4 kcal, 1 g lipid cung cấp khoảng 9 kcal. Một bữa ăn sáng có ${c} g carbohydrate, ${p} g protein, ${l} g lipid.`,h:'năng lượng của bữa ăn sáng',a:4*c+4*p+9*l,u:'kcal',w:[4*(c+p+l),9*(c+p)+4*l,4*c+4*p],s:`${c}·4 + ${p}·4 + ${l}·9 = ${4*c+4*p+9*l} kcal.`}}],
  com:['TH',r=>{const n=r.pick([4,5,6]),g=r.pick([100,120,150]);return{d:`Mỗi ngày một người ăn hết khoảng ${g*2} g gạo.`,h:`khối lượng gạo mà gia đình ${n} người ăn trong 30 ngày`,a:n*g*2*30/1000,u:'kg',w:[n*g*30/1000,n*g*2/1000,g*2*30/1000],s:`${n}·${g*2}·30 = ${so(n*g*60)} g = ${so(n*g*60/1000)} kg.`}}],
  lipid:['VDC',r=>{const E=r.pick([1800,2000,2250]),p=20;const a=E*p/100/9;return{d:`Một học sinh cần khoảng ${so(E)} kcal mỗi ngày, trong đó lipid cung cấp ${p}% năng lượng. Biết 1 g lipid cung cấp khoảng 9 kcal.`,h:'khối lượng lipid học sinh cần mỗi ngày',a:lam(a,5),tr:1,u:'g',w:[E*p/100/4,E/9,a/2],s:`Năng lượng từ lipid: ${so(E)}·${p}% = ${so(E*p/100)} kcal; khối lượng lipid: ${so(E*p/100)} : 9 ${gan(lam(a,1),a)?'=':'≈'} ${so(lam(a,1))} g.`}}]
});
DB(15,{
  bua:['TH',r=>({d:'Bữa trưa của bạn Minh gồm: cơm, cá rán, rau muống luộc, một quả cam.',i:[['Cơm cung cấp chủ yếu là carbohydrate.','Cơm cung cấp chủ yếu là protein.','Cơm nấu từ gạo, giàu tinh bột.'],['Cá rán cung cấp protein và lipid.','Cá rán không cung cấp protein.','Cá giàu protein, dầu rán là chất béo.'],['Rau muống và cam cung cấp vitamin, chất khoáng.','Rau muống và cam là nguồn chất béo chính.','Rau xanh, quả tươi giàu vitamin và chất khoáng.'],['Bữa ăn này có nhiều nhóm chất dinh dưỡng.','Bữa ăn này chỉ có một nhóm chất dinh dưỡng.','Có đủ carbohydrate, protein, lipid, vitamin, chất khoáng.']]})],
  bqd:['VD',r=>({d:'Để tìm hiểu cách bảo quản thực phẩm, một nhóm học sinh chia một miếng thịt tươi thành hai phần bằng nhau: phần (1) để ngoài không khí ở 30 °C, phần (2) để trong ngăn đá tủ lạnh. Sau một ngày quan sát hai phần thịt.',i:[['Phần (1) có mùi ôi thiu.','Phần (2) có mùi ôi thiu còn phần (1) thì không.','Ở nhiệt độ cao, vi khuẩn phát triển nhanh.'],['Nhiệt độ thấp giúp thịt bảo quản được lâu hơn.','Nhiệt độ cao giúp thịt bảo quản được lâu hơn.','Phần (2) vẫn giữ được tươi.'],['Hai phần thịt chỉ khác nhau về điều kiện bảo quản.','Hai phần thịt khác nhau về loại thịt.','Cùng một miếng thịt, cùng khối lượng.'],['Không nên ăn phần (1) vì có thể gây ngộ độc.','Phần (1) vẫn ăn được, không ảnh hưởng gì.','Thịt ôi thiu chứa vi khuẩn, chất độc.']]})]
});
TA(15,{
  t1:['TH',r=>({d:'Trả lời các câu hỏi sau về chất dinh dưỡng trong thức ăn.',p:[['Kể tên các nhóm chất dinh dưỡng chính trong lương thực, thực phẩm.',[['Carbohydrate, protein',.25],['Lipid, chất khoáng và vitamin',.25]]],['Nêu vai trò của carbohydrate và protein.',[['Carbohydrate: cung cấp năng lượng chính cho cơ thể',.25],['Protein: cấu tạo, duy trì và phát triển cơ thể',.25]]]]})],
  t2:['VD',r=>{const L=r.shuffle([['mắt kém, quáng gà','vitamin A','cà rốt, gan, cà chua'],['xương xốp, yếu','calcium (và vitamin D)','sữa, tôm, cua'],['bướu cổ','iodine','muối iodine, hải sản'],['thiếu máu','sắt','thịt đỏ, gan, rau xanh đậm']]).slice(0,2);return{d:`Bác sĩ khám sức khoẻ và phát hiện hai bệnh nhân: người thứ nhất bị ${L[0][0]}, người thứ hai bị ${L[1][0]}.`,p:L.map((x,i)=>[`Người thứ ${i?'hai':'nhất'} có thể thiếu chất gì? Nên bổ sung thực phẩm nào?`,[[`Thiếu ${x[1]}`,.25],[`Bổ sung: ${x[2]}`,.25]]])}}],
  t3:['VDC',r=>{const c=r.pick([80,100]),p=r.pick([20,25]),l=r.pick([10,20]);const E=4*c+4*p+9*l;return{d:`Biết 1 g carbohydrate hoặc 1 g protein cung cấp khoảng 4 kcal, 1 g lipid cung cấp khoảng 9 kcal. Một bữa trưa có ${c} g carbohydrate, ${p} g protein, ${l} g lipid.`,p:[['Tính năng lượng do mỗi nhóm chất cung cấp.',[[`Carbohydrate: ${4*c} kcal; protein: ${4*p} kcal; lipid: ${9*l} kcal`,.25]]],['Tính tổng năng lượng của bữa trưa.',[[`${4*c} + ${4*p} + ${9*l} = ${E} kcal`,.25]]],['Nếu mỗi ngày một học sinh cần 2 000 kcal thì bữa trưa này đáp ứng bao nhiêu phần trăm (làm tròn đến hàng đơn vị)?',[[`${E} : 2 000·100% ${xi(E/20,0)}%`,.25]]],['Nêu một lưu ý để bữa ăn cân đối.',[['Ăn đa dạng thức ăn, thêm rau xanh, quả tươi, không ăn quá nhiều chất béo (nêu một ý)',.25]]]]}}]
});
}
