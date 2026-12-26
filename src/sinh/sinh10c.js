/* ================================================================
   Sinh học 10 – Công nghệ tế bào (Bài 19); Chương 6 Sinh học vi sinh vật (Bài 20 – 23); Chương 7 Virus (Bài 24 – 26), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=10;
{
/* ---------------- Bài 19. Công nghệ tế bào ---------------- */
KP(19,'p','NB','công nghệ tế bào',[
  ['Cơ sở của công nghệ tế bào thực vật là tính toàn năng của tế bào.','Cơ sở của công nghệ tế bào thực vật là khả năng quang hợp của tế bào.','Tế bào mang đủ hệ gene, có thể phát triển thành cây hoàn chỉnh.'],
  ['Môi trường nuôi cấy mô thực vật cần có chất dinh dưỡng và hormone thực vật.','Môi trường nuôi cấy mô thực vật chỉ cần nước cất.','Hormone điều khiển sự tạo chồi, tạo rễ.'],
  ['Các cây tạo ra bằng nuôi cấy mô từ một cây mẹ có kiểu gene giống nhau.','Các cây tạo ra bằng nuôi cấy mô từ một cây mẹ có kiểu gene rất khác nhau.','Chúng được tạo ra nhờ nguyên phân.'],
  ['Nhân bản vô tính động vật tạo ra con vật có kiểu gene trong nhân giống con vật cho nhân.','Nhân bản vô tính động vật tạo ra con vật có kiểu gene trong nhân giống con vật mang thai hộ.','Con mang thai hộ không đóng góp vật chất di truyền.'],
  ['Tế bào gốc có thể phân chia và biệt hoá thành nhiều loại tế bào khác nhau.','Tế bào gốc là tế bào đã chuyên hoá, không còn khả năng phân chia.','Vì vậy tế bào gốc được dùng để thay thế tế bào bị tổn thương.'],
  ['Nuôi cấy hạt phấn rồi gây lưỡng bội hoá tạo ra dòng thuần chủng về tất cả các gene.','Nuôi cấy hạt phấn rồi gây lưỡng bội hoá tạo ra cây dị hợp về tất cả các gene.','Bộ nhiễm sắc thể n nhân đôi thành 2n nên mọi cặp gene đều đồng hợp.'],
  ['Lai tế bào sinh dưỡng của hai loài thực vật có thể tạo ra cây lai khác loài.','Lai tế bào sinh dưỡng của hai loài thực vật chỉ thực hiện được nhờ thụ phấn.','Phải loại bỏ thành tế bào rồi dung hợp hai tế bào trần.']]);
BG(19,'b',['TH','VD'],{a:'Kĩ thuật # tạo ra',b:'Kĩ thuật nào sau đây tạo ra #?',c:'sản phẩm của các kĩ thuật công nghệ tế bào',p:'Kĩ thuật # tạo ra @'},[
  ['nuôi cấy mô, tế bào thực vật','nhiều cây giống có kiểu gene giống cây mẹ'],['nuôi cấy hạt phấn kết hợp gây lưỡng bội','cây thuần chủng về tất cả các cặp gene'],['dung hợp tế bào trần','cây lai mang vật chất di truyền của hai loài'],['chuyển nhân tế bào sinh dưỡng','động vật nhân bản giống con cho nhân'],['cấy truyền, chia cắt phôi','nhiều con vật có kiểu gene giống nhau từ một phôi ban đầu']]);
CH(19,{
  q1:['TH',[
    ['Trong quy trình nhân bản cừu Dolly, cừu con có kiểu hình giống','con cừu cho nhân tế bào tuyến vú',['con cừu cho tế bào trứng','con cừu mang thai hộ','trung bình của cả ba con cừu'],'Gene trong nhân quyết định hầu hết tính trạng.'],
    ['Để dung hợp hai tế bào thực vật khác loài, trước hết cần','loại bỏ thành tế bào',['loại bỏ nhân tế bào','loại bỏ màng tế bào','nhuộm màu tế bào'],'Tế bào đã loại bỏ thành gọi là tế bào trần (protoplast).'],
    ['Các giai đoạn nuôi cấy mô thực vật diễn ra theo trình tự nào?','mẫu mô → mô sẹo → chồi, rễ → cây con → trồng ra vườn ươm',['cây con → mô sẹo → mẫu mô → vườn ươm','chồi, rễ → mẫu mô → cây con → mô sẹo','mô sẹo → mẫu mô → vườn ươm → chồi, rễ'],'Mô sẹo là khối tế bào chưa biệt hoá.']]],
  q2:['VD',[
    ['Một công ty cần sản xuất nhanh hàng nghìn cây lan quý giống hệt nhau, sạch bệnh. Phương pháp phù hợp nhất là','nuôi cấy mô',['gieo hạt','lai hữu tính','gây đột biến'],'Nhân nhanh, đồng đều, sạch bệnh.'],
    ['Nhược điểm của việc trồng trên diện rộng một giống cây nuôi cấy mô là','khi gặp dịch bệnh có thể bị thiệt hại hàng loạt',['cây con không giống nhau','cây không ra hoa','giá trị kinh tế luôn thấp'],'Các cây có kiểu gene giống nhau nên cùng mẫn cảm với bệnh.'],
    ['Dùng tế bào gốc từ tuỷ xương của chính người bệnh để điều trị có ưu điểm gì?','tránh bị cơ thể đào thải',['không cần nuôi cấy','chữa được mọi loại bệnh','thay đổi được toàn bộ hệ gene'],'Tế bào của chính người bệnh nên hệ miễn dịch không coi là vật lạ.']]],
  q3:['NB',[
    ['Con vật có vú đầu tiên được nhân bản vô tính thành công từ tế bào sinh dưỡng trưởng thành là','cừu Dolly',['chó Snuppy','mèo CC','lợn Ỉ'],'Cừu Dolly ra đời năm 1996.'],
    ['Loại tế bào nào có khả năng biệt hoá thành mọi loại tế bào của cơ thể?','tế bào gốc phôi',['tế bào hồng cầu','tế bào thần kinh trưởng thành','tế bào biểu bì da'],'Tế bào gốc trưởng thành chỉ biệt hoá thành một số loại.'],
    ['Khối tế bào chưa biệt hoá hình thành khi nuôi cấy mô thực vật gọi là','mô sẹo',['mô phân sinh','mô mềm','phôi'],'Từ mô sẹo tạo ra chồi và rễ nhờ hormone.']]]});
PL(19,'l',['TH','VD'],{n:'Thành tựu',p:'là của công nghệ tế bào động vật',kp:'là của công nghệ tế bào thực vật',g:'Phân loại theo đối tượng tế bào được nuôi cấy, tác động'},['nhân bản cừu Dolly','dùng tế bào gốc tạo tế bào tuyến tuỵ thay thế','nuôi cấy tế bào da ghép cho người bị bỏng','cấy truyền phôi bò'],['nhân nhanh giống chuối tiêu sạch bệnh','tạo cây lai pomato từ khoai tây và cà chua','nuôi cấy hạt phấn tạo giống lúa thuần chủng','tạo cây lan từ mô phân sinh']);
BT(19,{n1:[['VD','VD'],r=>{const k=r.int(4,8),a=r.pick([5,10,20]);return{d:`Trong nuôi cấy mô, cứ sau mỗi lần cấy chuyển, từ một chồi tạo được 3 chồi mới để cấy tiếp. Ban đầu có ${a} chồi.`,h:`số chồi sau ${k-2} lần cấy chuyển`,a:a*3**(k-2),u:'chồi',w:[a*3*(k-2),a*3**(k-3),a*2**(k-2)],s:`${a} · 3${sup(k-2)} = ${so(a*3**(k-2))} chồi.`}}]});
DT(19,{d1:['VD','Người ta lấy nhân tế bào tuyến vú của cừu A chuyển vào tế bào trứng đã loại nhân của cừu B, nuôi thành phôi rồi cấy vào tử cung của cừu C. Cừu C sinh ra cừu con D.',[
  ['Cừu D có gene trong nhân giống cừu A.','Cừu D có gene trong nhân giống cừu C.','Nhân tế bào lấy từ cừu A.'],
  ['Cừu D có DNA ti thể chủ yếu giống cừu B.','Cừu D có DNA ti thể chủ yếu giống cừu C.','Tế bào chất của trứng do cừu B cung cấp.'],
  ['Cừu C chỉ đóng vai trò mang thai hộ.','Cừu C truyền cho cừu D một nửa số nhiễm sắc thể.','Cừu C không đóng góp vật chất di truyền.'],
  ['Cừu D được tạo ra không qua thụ tinh.','Cừu D được tạo ra nhờ sự kết hợp trứng và tinh trùng.','Đây là nhân bản vô tính.']]]});
CTL(19,{t1:['VD','Nuôi cấy mô là kĩ thuật được dùng rộng rãi trong nông nghiệp.',[
  ['Nêu cơ sở khoa học của nuôi cấy mô thực vật.',[['Tế bào thực vật có tính toàn năng: mang đủ hệ gene để phát triển thành cây hoàn chỉnh.',.25],['Nuôi trong môi trường dinh dưỡng vô trùng có hormone thích hợp, tế bào phân chia, biệt hoá thành chồi, rễ, cây con.',.25]]],
  ['Nêu hai lợi ích của nuôi cấy mô.',[['Tạo nhanh số lượng lớn cây giống đồng đều, giữ được đặc tính tốt của cây mẹ.',.25],['Tạo cây sạch bệnh; bảo tồn, nhân giống cây quý hiếm.',.25]]]]]});
/* ---------------- Bài 20. Sự đa dạng và phương pháp nghiên cứu vi sinh vật ---------------- */
KP(20,'p','NB','vi sinh vật và phương pháp nghiên cứu vi sinh vật',[
  ['Vi sinh vật là những sinh vật nhỏ bé, thường chỉ quan sát được dưới kính hiển vi.','Vi sinh vật là những sinh vật nhân sơ sống kí sinh.','Vi sinh vật gồm cả nhân sơ và nhân thực, có nhiều kiểu sống.'],
  ['Vi sinh vật nhân sơ gồm vi khuẩn và Archaea.','Vi sinh vật nhân sơ gồm vi nấm và vi tảo.','Vi nấm, vi tảo, động vật nguyên sinh là vi sinh vật nhân thực.'],
  ['Vi sinh vật quang tự dưỡng dùng năng lượng ánh sáng và nguồn carbon là CO2.','Vi sinh vật quang tự dưỡng dùng năng lượng hoá học và nguồn carbon là chất hữu cơ.','Đó là đặc điểm của hoá dị dưỡng.'],
  ['Vi sinh vật có tốc độ chuyển hoá nhanh, sinh trưởng và sinh sản nhanh.','Vi sinh vật có tốc độ chuyển hoá chậm, sinh sản chậm.','Do kích thước nhỏ, tỉ lệ diện tích bề mặt trên thể tích lớn.'],
  ['Phân lập là tách riêng từng loại vi sinh vật ra khỏi hỗn hợp để tạo dòng thuần khiết.','Phân lập là trộn nhiều loại vi sinh vật vào cùng một môi trường.','Dòng thuần khiết gồm các tế bào cùng một loài.'],
  ['Môi trường đặc có thêm agar để tạo khuẩn lạc.','Môi trường đặc có thêm dầu ăn để tạo khuẩn lạc.','Mỗi khuẩn lạc tách rời thường phát triển từ một tế bào ban đầu.'],
  ['Vi sinh vật phân bố ở hầu khắp mọi nơi trên Trái Đất, kể cả trên cơ thể người.','Vi sinh vật chỉ sống được trong đất.','Có loài sống ở suối nước nóng, nơi rất mặn, trong ruột người.']]);
BG(20,'b',['TH','VD'],{a:'Nhóm vi sinh vật # sử dụng',b:'Kiểu dinh dưỡng nào sau đây sử dụng #?',c:'các kiểu dinh dưỡng của vi sinh vật',p:'Vi sinh vật # sử dụng @'},[
  ['quang tự dưỡng','năng lượng ánh sáng và nguồn carbon CO2'],['quang dị dưỡng','năng lượng ánh sáng và nguồn carbon là chất hữu cơ'],['hoá tự dưỡng','năng lượng từ chất vô cơ và nguồn carbon CO2'],['hoá dị dưỡng','năng lượng từ chất hữu cơ và nguồn carbon là chất hữu cơ']]);
BG(20,'c',['TH','VD'],{a:'Đại diện của nhóm vi sinh vật có kiểu dinh dưỡng # là',b:'Nhóm sinh vật “#” có kiểu dinh dưỡng nào sau đây?',c:'đại diện của các kiểu dinh dưỡng',p:'Đại diện của kiểu dinh dưỡng # là @'},[
  ['quang tự dưỡng','vi khuẩn lam, tảo đơn bào'],['quang dị dưỡng','vi khuẩn không lưu huỳnh màu tía'],['hoá tự dưỡng','vi khuẩn nitrate hoá'],['hoá dị dưỡng','nấm men, động vật nguyên sinh, vi khuẩn lactic']]);
PL(20,'l',['NB','TH'],{n:'Sinh vật',p:'là vi sinh vật nhân thực',g:'Vi sinh vật nhân thực gồm vi nấm, vi tảo, động vật nguyên sinh'},['nấm men','trùng giày','tảo lục đơn bào','trùng roi xanh','trùng biến hình'],['vi khuẩn <i>E. coli</i>','vi khuẩn lam','vi khuẩn lactic','Archaea sinh methane','xoắn khuẩn giang mai']);
CH(20,{
  q1:['TH',[
    ['Một loại vi khuẩn sống trong bóng tối, lấy năng lượng từ oxi hoá NH3 và lấy carbon từ CO2. Kiểu dinh dưỡng của nó là','hoá tự dưỡng',['quang tự dưỡng','hoá dị dưỡng','quang dị dưỡng'],'Năng lượng từ chất vô cơ, nguồn carbon là CO2.'],
    ['Nấm mốc mọc trên bánh mì có kiểu dinh dưỡng','hoá dị dưỡng',['hoá tự dưỡng','quang tự dưỡng','quang dị dưỡng'],'Nấm lấy cả năng lượng và carbon từ chất hữu cơ.'],
    ['Nước ao hồ có màu xanh lục do có nhiều vi sinh vật có kiểu dinh dưỡng','quang tự dưỡng',['hoá tự dưỡng','hoá dị dưỡng','quang dị dưỡng'],'Vi khuẩn lam, tảo đơn bào chứa diệp lục.']]],
  q2:['VD',[
    ['Muốn thu dòng vi khuẩn thuần khiết từ một mẫu đất, cần','pha loãng mẫu, cấy trải trên môi trường đặc rồi chọn khuẩn lạc tách rời',['soi trực tiếp mẫu đất dưới kính lúp','nuôi cả mẫu đất trong môi trường lỏng','đun sôi mẫu đất rồi cấy'],'Pha loãng giúp các tế bào tách xa nhau, mỗi khuẩn lạc từ một tế bào.'],
    ['Để nghiên cứu khả năng di động của vi khuẩn, nên dùng tiêu bản','soi tươi (tế bào sống)',['cố định và nhuộm màu','sấy khô','chụp kính hiển vi điện tử'],'Tiêu bản nhuộm cố định làm chết tế bào.'],
    ['Trước khi cấy vi sinh vật phải hơ nóng que cấy trên ngọn lửa đèn cồn để','diệt các vi sinh vật có sẵn trên que cấy',['làm vi khuẩn cần cấy phát triển nhanh','làm chảy môi trường','cung cấp năng lượng cho vi khuẩn'],'Tránh nhiễm vi sinh vật lạ.']]]});
DT(20,{d1:['VD','Bốn chủng vi khuẩn được nuôi trong bốn điều kiện: có ánh sáng, chỉ có CO2 (môi trường 1); có ánh sáng, có glucose (môi trường 2); trong tối, có glucose (môi trường 3); trong tối, có CO2 và NH3 (môi trường 4). Chủng A chỉ mọc ở môi trường 3 và 2. Chủng B chỉ mọc ở môi trường 4.',[
  ['Chủng A là vi khuẩn hoá dị dưỡng.','Chủng A là vi khuẩn quang tự dưỡng.','Chủng A mọc được trong tối nhờ glucose.'],
  ['Chủng B là vi khuẩn hoá tự dưỡng.','Chủng B là vi khuẩn hoá dị dưỡng.','Chủng B lấy năng lượng từ NH3 và carbon từ CO2.'],
  ['Vi khuẩn lam có thể mọc ở môi trường 1.','Vi khuẩn lam có thể mọc ở môi trường 4.','Vi khuẩn lam là sinh vật quang tự dưỡng, cần ánh sáng và CO2.'],
  ['Chủng A cần nguồn carbon hữu cơ.','Chủng A dùng CO2 làm nguồn carbon duy nhất.','Chủng A không mọc ở môi trường chỉ có CO2.']]]});
CTL(20,{t1:['TH','Vi sinh vật rất đa dạng về kiểu dinh dưỡng.',[
  ['Căn cứ vào đâu để phân chia các kiểu dinh dưỡng của vi sinh vật? Kể tên bốn kiểu chính.',[['Căn cứ vào nguồn năng lượng và nguồn carbon.',.25],['Bốn kiểu: quang tự dưỡng, quang dị dưỡng, hoá tự dưỡng, hoá dị dưỡng.',.25]]],
  ['So sánh vi khuẩn lam và vi khuẩn lactic về kiểu dinh dưỡng.',[['Vi khuẩn lam: quang tự dưỡng, dùng ánh sáng và CO2.',.25],['Vi khuẩn lactic: hoá dị dưỡng, dùng chất hữu cơ làm nguồn năng lượng và carbon.',.25]]]]]});
/* ---------------- Bài 21. Trao đổi chất, sinh trưởng và sinh sản ở vi sinh vật ---------------- */
KP(21,'p','NB','trao đổi chất, sinh trưởng và sinh sản ở vi sinh vật',[
  ['Sinh trưởng của quần thể vi sinh vật là sự tăng số lượng tế bào của quần thể.','Sinh trưởng của quần thể vi sinh vật là sự tăng kích thước của từng tế bào.','Vì tế bào quá nhỏ nên tính theo số lượng tế bào của quần thể.'],
  ['Ở pha luỹ thừa, số lượng tế bào tăng nhanh nhất.','Ở pha tiềm phát, số lượng tế bào tăng nhanh nhất.','Ở pha tiềm phát vi khuẩn đang thích nghi, chưa phân chia.'],
  ['Ở pha cân bằng, số tế bào sinh ra gần bằng số tế bào chết đi.','Ở pha cân bằng, tất cả tế bào ngừng hoạt động.','Tế bào vẫn phân chia nhưng số chết đi tương đương.'],
  ['Trong nuôi cấy liên tục, môi trường luôn được bổ sung dinh dưỡng và lấy bớt dịch nuôi.','Trong nuôi cấy liên tục, môi trường không được bổ sung dinh dưỡng.','Không bổ sung là nuôi cấy không liên tục.'],
  ['Nhiều vi sinh vật tiết enzyme ra ngoài để phân giải các đại phân tử rồi mới hấp thụ.','Vi sinh vật hấp thụ trực tiếp các đại phân tử như tinh bột, protein qua màng.','Đại phân tử quá lớn, không qua được màng.'],
  ['Hình thức sinh sản phổ biến nhất ở vi khuẩn là phân đôi.','Hình thức sinh sản phổ biến nhất ở vi khuẩn là nảy chồi.','Nảy chồi phổ biến ở nấm men.'],
  ['Lạm dụng thuốc kháng sinh làm tăng tỉ lệ vi khuẩn kháng thuốc.','Lạm dụng thuốc kháng sinh làm vi khuẩn mất khả năng kháng thuốc.','Vi khuẩn mẫn cảm bị diệt, vi khuẩn kháng thuốc sống sót và nhân lên.']]);
BG(21,'b',['NB','TH'],{a:'Trong nuôi cấy không liên tục, ở #,',b:'Trong nuôi cấy không liên tục, “#” là đặc điểm của pha nào?',c:'các pha sinh trưởng của quần thể vi khuẩn',p:'Ở #, @'},[
  ['pha tiềm phát','vi khuẩn thích nghi với môi trường, số lượng tế bào chưa tăng'],['pha luỹ thừa','số lượng tế bào tăng nhanh theo cấp số nhân'],['pha cân bằng','số lượng tế bào đạt cực đại và gần như không đổi'],['pha suy vong','số lượng tế bào giảm dần do thiếu dinh dưỡng, chất độc tích luỹ']]);
CH(21,{
  q1:['VD',[
    ['Muốn thu sinh khối vi khuẩn liên tục với năng suất cao, nên dùng phương pháp','nuôi cấy liên tục',['nuôi cấy không liên tục đến pha suy vong','giữ vi khuẩn ở pha tiềm phát','bảo quản vi khuẩn trong tủ lạnh'],'Quần thể được duy trì ở pha luỹ thừa.'],
    ['Để thực phẩm trong tủ lạnh giữ được lâu vì nhiệt độ thấp','ức chế sinh trưởng của vi sinh vật',['tiêu diệt toàn bộ vi sinh vật','làm vi sinh vật chuyển sang tự dưỡng','làm tăng độ ẩm thực phẩm'],'Vi sinh vật chỉ sinh trưởng chậm lại chứ không chết hết.'],
    ['Phơi khô cá, thịt giúp bảo quản lâu vì','thiếu nước nên vi sinh vật không sinh trưởng được',['ánh sáng giúp vi sinh vật phát triển','protein bị phân giải hết','vi sinh vật tự dưỡng được'],'Nước là dung môi và nguyên liệu cho chuyển hoá.'],
    ['Ngâm hoa quả trong đường, ướp cá bằng muối bảo quản được lâu do','môi trường ưu trương làm vi sinh vật mất nước',['đường và muối là chất kháng sinh','đường và muối làm tăng nhiệt độ','vi sinh vật không dùng được oxygen'],'Tế bào vi sinh vật bị co nguyên sinh, không phân chia được.']]],
  q2:['TH',[
    ['Nhóm vi sinh vật sống ở suối nước nóng 70 °C thuộc nhóm','ưa nhiệt',['ưa lạnh','ưa ấm','ưa acid'],'Dựa vào nhiệt độ thích hợp, vi sinh vật chia thành ưa lạnh, ưa ấm, ưa nhiệt, ưa siêu nhiệt.'],
    ['Vi khuẩn gây bệnh ở người thường thuộc nhóm','ưa ấm',['ưa lạnh','ưa nhiệt','ưa siêu nhiệt'],'Chúng sinh trưởng tốt ở khoảng 37 °C.'],
    ['Vi sinh vật khuyết dưỡng là vi sinh vật','không tự tổng hợp được nhân tố sinh trưởng',['tự tổng hợp được mọi chất cần thiết','không cần chất dinh dưỡng','chỉ sống trong bóng tối'],'Phải bổ sung nhân tố sinh trưởng vào môi trường nuôi.']]],
  q3:['NB',[
    ['Nấm men sinh sản chủ yếu bằng','nảy chồi',['phân mảnh','trinh sinh','bào tử đốt'],'Tế bào mẹ mọc chồi, chồi lớn lên rồi tách ra.'],
    ['Xạ khuẩn sinh sản bằng','bào tử đốt',['nảy chồi','tiếp hợp','trinh sinh'],'Sợi khí sinh phân đốt tạo thành chuỗi bào tử.'],
    ['Quá trình phân giải nào sau đây được ứng dụng để muối dưa?','lên men lactic',['lên men rượu','phân giải cellulose','phân giải lipid'],'Vi khuẩn lactic chuyển đường thành lactic acid.']]]});
{
const DC=[[20,'<i>E. coli</i>'],[30,'vi khuẩn lactic'],[60,'nấm men']];
BT(21,{
  n1:[['VD','VD'],r=>{const [g,l]=r.pick(DC),k=r.int(4,9),a=r.pick([10,50,100,500]);return{d:`Một quần thể ${l} có thời gian thế hệ ${g} phút, đang ở pha luỹ thừa. Số tế bào ban đầu là ${a}.`,h:`số tế bào sau ${k*g} phút`,a:a*2**k,u:'tế bào',w:[a*2*k,a*2**(k-1),a*2**(k+1)],s:`Số lần phân chia: ${k*g} : ${g} = ${k}. Số tế bào: ${a} · 2${sup(k)} = ${so(a*2**k)}.`}}],
  n2:[['VD','VD'],r=>{const g=r.pick([15,20,25,30,40]),k=r.int(4,8);return{d:`Trong điều kiện tối ưu, một quần thể vi khuẩn tăng từ 100 tế bào lên ${so(100*2**k)} tế bào sau ${g*k} phút.`,h:'thời gian thế hệ của vi khuẩn này',a:g,u:'phút',w:[g*2,g*k/2,g+10],s:`${so(100*2**k)} : 100 = ${2**k} = 2${sup(k)} nên vi khuẩn phân chia ${k} lần. Thời gian thế hệ: ${g*k} : ${k} = ${g} phút.`}}],
  n3:['VDC',r=>{const g=r.pick([20,30]),lag=r.pick([1,2]),k=r.int(4,8);return{d:`Cấy 100 tế bào vi khuẩn vào môi trường mới. Pha tiềm phát kéo dài ${lag} giờ, sau đó vi khuẩn phân chia với thời gian thế hệ ${g} phút.`,h:`thời gian tính từ lúc cấy để quần thể đạt ${so(100*2**k)} tế bào`,a:lag*60+k*g,u:'phút',w:[k*g,lag*60+(k+1)*g,lag*60+2**k],s:`Số lần phân chia: ${so(100*2**k)} : 100 = 2${sup(k)}, tức ${k} lần, mất ${k*g} phút. Tổng: ${lag*60} + ${k*g} = ${lag*60+k*g} phút.`}}]});
DB(21,{d1:['VD',r=>{const Y=[2,2.2,4,6.5,8.6,9,9,8.9,7,5];return{d:`Đồ thị cho biết sinh trưởng của một quần thể vi khuẩn nuôi trong bình kín không bổ sung dinh dưỡng.${hinhDuong({x:[0,2,4,6,8,10,12,14,16,18],y:[10,2],xl:'Thời gian (giờ)',yl:'log (số tế bào/mL)',d:[['',Y]]})}`,i:[
  ['Từ giờ thứ 2 đến giờ thứ 8, quần thể ở pha luỹ thừa.','Từ giờ thứ 2 đến giờ thứ 8, quần thể ở pha cân bằng.','Số lượng tế bào tăng rất nhanh trong khoảng này.'],
  ['Từ giờ thứ 10 đến giờ thứ 14, số lượng tế bào gần như không đổi.','Từ giờ thứ 10 đến giờ thứ 14, số lượng tế bào tăng theo cấp số nhân.','Đường biểu diễn nằm ngang: pha cân bằng.'],
  ['Sau giờ thứ 14, số tế bào chết nhiều hơn số tế bào sinh ra.','Sau giờ thứ 14, vi khuẩn sinh sản mạnh nhất.','Pha suy vong: đường biểu diễn đi xuống.'],
  ['Để thu được nhiều sinh khối nhất nên thu hoạch ở cuối pha luỹ thừa, đầu pha cân bằng.','Để thu được nhiều sinh khối nhất nên thu hoạch ở pha tiềm phát.','Lúc đó số lượng tế bào đạt cực đại.']]}}]});
}
CTL(21,{t1:['VD','Trong nuôi cấy không liên tục, quần thể vi khuẩn sinh trưởng qua bốn pha.',[
  ['Nêu tên bốn pha và đặc điểm của pha luỹ thừa.',[['Pha tiềm phát, pha luỹ thừa, pha cân bằng, pha suy vong.',.25],['Pha luỹ thừa: vi khuẩn phân chia mạnh, số lượng tế bào tăng theo cấp số nhân.',.25]]],
  ['Vì sao khi bị bệnh do vi khuẩn phải uống thuốc kháng sinh đủ liều, đủ ngày theo chỉ định?',[['Uống không đủ liều chỉ diệt được vi khuẩn mẫn cảm, vi khuẩn kháng thuốc còn sống sót.',.25],['Vi khuẩn kháng thuốc sinh sản nhanh làm bệnh tái phát và khó chữa.',.25]]]]]});
/* ---------------- Bài 22. Vai trò và ứng dụng của vi sinh vật ---------------- */
KP(22,'p','NB','vai trò và ứng dụng của vi sinh vật',[
  ['Vi sinh vật phân giải xác sinh vật, góp phần tuần hoàn vật chất trong tự nhiên.','Vi sinh vật làm gián đoạn sự tuần hoàn vật chất trong tự nhiên.','Chúng trả lại các chất vô cơ cho môi trường.'],
  ['Vi khuẩn Rhizobium cộng sinh ở rễ cây họ Đậu có khả năng cố định nitrogen.','Vi khuẩn Rhizobium kí sinh làm chết cây họ Đậu.','Đây là quan hệ cộng sinh, cả hai cùng có lợi.'],
  ['Vi khuẩn <i>Bacillus thuringiensis</i> được dùng để sản xuất thuốc trừ sâu sinh học.','Vi khuẩn <i>Bacillus thuringiensis</i> được dùng để sản xuất nước mắm.','Vi khuẩn này tạo protein độc với sâu hại.'],
  ['Penicillin là kháng sinh được sản xuất từ nấm mốc.','Penicillin là kháng sinh được sản xuất từ virus.','Từ nấm <i>Penicillium</i>.'],
  ['Vi khuẩn biến đổi gene được dùng để sản xuất insulin cho người bệnh đái tháo đường.','Insulin chỉ có thể lấy từ tuyến tuỵ của người.','Chuyển gene mã hoá insulin người vào vi khuẩn <i>E. coli</i>.'],
  ['Một số vi sinh vật gây bệnh cho người, làm hỏng thực phẩm.','Tất cả vi sinh vật đều có hại, cần tiêu diệt hết.','Phần lớn vi sinh vật vô hại hoặc có lợi.'],
  ['Vi sinh vật được dùng để xử lí nước thải, rác thải hữu cơ.','Vi sinh vật không phân giải được chất hữu cơ trong nước thải.','Nhờ enzyme, chúng phân giải nhiều hợp chất hữu cơ.']]);
BG(22,'b',['NB','TH'],{a:'Sản phẩm # được tạo ra nhờ',b:'Sản phẩm nào sau đây được tạo ra nhờ #?',c:'vi sinh vật dùng trong sản xuất',p:'Sản phẩm # được tạo ra nhờ @'},[
  ['sữa chua','vi khuẩn lactic'],['rượu, bia','nấm men'],['tương','nấm mốc và vi khuẩn phân giải tinh bột, protein'],['giấm ăn','vi khuẩn acetic'],['penicillin','nấm <i>Penicillium</i>']]);
PL(22,'l',['TH','TH'],{n:'Vai trò',p:'là vai trò có lợi của vi sinh vật',kp:'là tác hại của vi sinh vật',g:'Vi sinh vật có cả mặt lợi và mặt hại'},['cố định nitrogen cho đất','phân giải xác sinh vật','sản xuất kháng sinh','lên men thực phẩm','xử lí nước thải'],['gây bệnh lao','làm ôi thiu thức ăn','gây bệnh tả','làm mốc quần áo','gây bệnh đạo ôn ở lúa']);
CH(22,{
  q1:['VD',[
    ['Trồng luân canh lúa với đậu tương giúp','tăng lượng nitrogen trong đất nhờ vi khuẩn cố định nitrogen',['tiêu diệt hết vi sinh vật trong đất','giảm lượng nitrogen trong đất','làm đất bị chua nhanh'],'Vi khuẩn nốt sần cố định N2 thành NH3.'],
    ['Để bảo vệ môi trường, nên thay thuốc trừ sâu hoá học bằng','chế phẩm chứa bào tử, tinh thể độc của <i>Bacillus thuringiensis</i>',['thuốc kháng sinh','phân đạm hoá học','thuốc diệt cỏ'],'Chế phẩm Bt diệt sâu, ít độc với người và thiên địch.'],
    ['Dầu loang trên biển có thể được xử lí nhờ','vi khuẩn phân giải hydrocarbon',['vi khuẩn lactic','nấm men','vi khuẩn lam'],'Một số vi khuẩn dùng hydrocarbon làm nguồn dinh dưỡng.'],
    ['Khi ủ rác hữu cơ thành phân bón, cần giữ ẩm và đảo trộn thường xuyên để','cung cấp nước và O2 cho vi sinh vật phân giải',['tiêu diệt vi sinh vật','ngăn rác bị phân giải','làm giảm nhiệt độ xuống 0 °C'],'Vi sinh vật hiếu khí hoạt động mạnh khi đủ ẩm và đủ O2.']]],
  q2:['TH',[
    ['Đặc điểm nào của vi sinh vật là cơ sở để ứng dụng chúng sản xuất sinh khối nhanh?','sinh trưởng và sinh sản nhanh',['gây bệnh cho người','kích thước tế bào lớn','chỉ sống được ở nhiệt độ cao'],'Thời gian thế hệ ngắn, dễ nuôi trong nồi lên men.'],
    ['Quá trình làm nước mắm dựa vào khả năng nào của vi sinh vật?','phân giải protein thành amino acid',['phân giải tinh bột thành đường','cố định nitrogen','quang hợp'],'Enzyme protease của vi khuẩn và trong ruột cá phân giải protein.'],
    ['Khí sinh học (biogas) có thành phần chính là','CH4',['O2','N2','H2O'],'Vi khuẩn, Archaea sinh methane phân giải chất hữu cơ trong điều kiện kị khí.']]],
  q3:['NB',[
    ['Người làm nghề nào sau đây ứng dụng trực tiếp công nghệ vi sinh vật?','kĩ sư công nghệ thực phẩm lên men',['thợ hàn','kế toán','phi công'],'Ngoài ra còn có bác sĩ xét nghiệm, kĩ sư môi trường.'],
    ['Vi khuẩn sống trong ruột người có lợi ích nào sau đây?','tổng hợp một số vitamin và ức chế vi khuẩn gây bệnh',['tổng hợp hồng cầu','vận chuyển oxygen','tạo xung thần kinh'],'Hệ vi khuẩn đường ruột giúp tiêu hoá và bảo vệ cơ thể.'],
    ['Probiotics là chế phẩm chứa','vi sinh vật sống có lợi',['thuốc kháng sinh','virus gây bệnh','hoá chất diệt khuẩn'],'Bổ sung vi khuẩn có lợi cho đường ruột.']]]});
DT(22,{d1:['VD','Một hộ chăn nuôi xây bể biogas để xử lí phân lợn. Khí thu được dùng để đun nấu, phần bã dùng làm phân bón.',[
  ['Quá trình phân giải trong bể diễn ra trong điều kiện không có O2.','Quá trình phân giải trong bể cần sục khí O2 liên tục.','Archaea sinh methane là sinh vật kị khí.'],
  ['Khí dùng để đun nấu chủ yếu là CH4.','Khí dùng để đun nấu chủ yếu là CO2.','CO2 không cháy được.'],
  ['Mô hình này làm giảm ô nhiễm môi trường.','Mô hình này làm tăng mùi hôi và mầm bệnh ra môi trường.','Chất thải được phân giải trong bể kín.'],
  ['Các chất hữu cơ phức tạp trong phân được vi sinh vật phân giải thành chất đơn giản.','Vi sinh vật trong bể quang hợp tạo ra chất hữu cơ.','Bể kín, không có ánh sáng.']]]});
CTL(22,{t1:['VD','Vi sinh vật vừa có lợi, vừa có hại với con người.',[
  ['Nêu hai ứng dụng của vi sinh vật trong nông nghiệp.',[['Sản xuất phân bón vi sinh chứa vi khuẩn cố định nitrogen, phân giải lân.',.25],['Sản xuất thuốc trừ sâu sinh học từ vi khuẩn, nấm, virus gây bệnh cho sâu.',.25]]],
  ['Đề xuất hai biện pháp hạn chế vi sinh vật làm hỏng thực phẩm và giải thích.',[['Bảo quản lạnh: nhiệt độ thấp ức chế sinh trưởng của vi sinh vật.',.25],['Phơi khô, ướp muối hoặc đường: vi sinh vật thiếu nước nên không phân chia được.',.25]]]]]});
/* ---------------- Bài 23. Thực hành: Phương pháp nghiên cứu vi sinh vật, sản phẩm lên men ---------------- */
KP(23,'p','NB','thực hành làm sản phẩm lên men',[
  ['Khi làm sữa chua, sữa chua có sẵn được dùng làm nguồn vi khuẩn lactic.','Khi làm sữa chua, sữa chua có sẵn được dùng làm nguồn nấm men.','Vi khuẩn lactic lên men đường lactose thành lactic acid.'],
  ['Hỗn hợp sữa cần được ủ ấm khoảng 40 – 45 °C để vi khuẩn lactic hoạt động tốt.','Hỗn hợp sữa cần được ủ ở 0 °C để vi khuẩn lactic hoạt động tốt.','Ở 0 °C vi khuẩn hầu như không hoạt động.'],
  ['Sữa đông lại do lactic acid làm protein trong sữa bị biến tính.','Sữa đông lại do nước trong sữa bay hơi hết.','pH giảm làm casein kết tủa.'],
  ['Khi muối dưa cần nén rau ngập trong nước để tạo điều kiện kị khí.','Khi muối dưa cần để rau nổi trên mặt nước để có nhiều O2.','Vi khuẩn lactic lên men trong điều kiện thiếu O2.'],
  ['Dụng cụ dùng để lên men phải sạch để tránh nhiễm vi sinh vật có hại.','Dụng cụ dùng để lên men không cần vệ sinh vì vi khuẩn lactic diệt hết vi sinh vật khác.','Nhiễm khuẩn làm hỏng sản phẩm.'],
  ['Lên men rượu cần nấm men và điều kiện không có O2.','Lên men rượu cần vi khuẩn lactic và điều kiện giàu O2.','Nấm men chuyển đường thành ethanol và CO2.']]);
CH(23,{
  q1:['VD',[
    ['Nếu cho sữa chua giống vào sữa đang sôi thì sữa không đông vì','vi khuẩn lactic bị chết do nhiệt độ cao',['vi khuẩn lactic sinh sản quá nhanh','sữa hết đường','lactic acid bay hơi'],'Chỉ cho sữa chua giống khi sữa còn ấm khoảng 40 – 45 °C.'],
    ['Dưa muối để quá lâu bị khú (hỏng) chủ yếu vì','nấm mốc, nấm men phát triển làm giảm độ chua, vi khuẩn gây thối hoạt động',['vi khuẩn lactic chết ngay từ đầu','nước muối bay hơi hết','rau tiếp tục quang hợp'],'Khi pH tăng trở lại, vi khuẩn gây thối phát triển.'],
    ['Sau khi sữa đã đông cần cho vào tủ lạnh để','kìm hãm vi khuẩn lactic, tránh sữa quá chua',['vi khuẩn sinh trưởng nhanh hơn','làm bay hơi lactic acid','tiêu diệt hết vi khuẩn lactic'],'Nhiệt độ thấp làm quá trình lên men chậm lại.']]],
  q2:['TH',[
    ['Khi muối dưa thường cho thêm một ít nước dưa cũ để','cung cấp vi khuẩn lactic và tạo độ chua ban đầu',['cung cấp nấm men','làm rau mềm nhanh','diệt vi khuẩn lactic'],'pH thấp ức chế vi khuẩn gây thối.'],
    ['Phơi héo rau trước khi muối dưa nhằm','giảm lượng nước, tăng nồng độ đường trong rau',['tiêu diệt vi khuẩn lactic','tăng lượng protein','tăng quang hợp'],'Đường là nguyên liệu cho lên men lactic.'],
    ['Khi soi tiêu bản sữa chua, sinh vật quan sát được là','vi khuẩn hình que, hình cầu',['nấm mốc dạng sợi','động vật nguyên sinh','tảo đơn bào'],'Các vi khuẩn lactic có dạng trực khuẩn, cầu khuẩn.']]],
  q3:['NB',[
    ['Nguyên liệu nào sau đây dùng để lên men rượu từ gạo?','bánh men chứa nấm mốc và nấm men',['sữa chua','nước dưa chua','giấm nuôi'],'Nấm mốc phân giải tinh bột thành đường, nấm men chuyển đường thành ethanol.'],
    ['Sản phẩm nào sau đây được tạo ra nhờ lên men lactic?','kim chi',['bia','bánh mì','rượu vang'],'Bia, bánh mì, rượu vang nhờ nấm men.'],
    ['Vị chua của sữa chua là do','lactic acid',['acetic acid','ethanol','citric acid'],'Vi khuẩn lactic chuyển đường thành lactic acid.']]]});
BG(23,'b',['TH','VD'],{a:'Trong quy trình làm sữa chua, bước # nhằm mục đích',b:'Trong quy trình làm sữa chua, bước nào nhằm mục đích #?',c:'các bước làm sữa chua',p:'Bước # nhằm @'},[
  ['pha sữa đặc với nước ấm','tạo môi trường có đường và nhiệt độ thích hợp'],['cho sữa chua giống vào khuấy đều','cung cấp vi khuẩn lactic'],['ủ ấm 6 – 8 giờ','tạo điều kiện cho vi khuẩn lên men'],['cho sản phẩm vào tủ lạnh','làm chậm quá trình lên men']]);
{
DB(23,{d1:['VD',r=>{const a=6.6,b=r.pick([5.4,5.5,5.6]),c=r.pick([4.7,4.8]),d=r.pick([4.2,4.3]);return{d:`Khi làm sữa chua ở 42 °C, độ pH của sữa đo được như sau:${hinhBangS([['Thời gian (giờ)',0,2,4,6],['pH',...[a,b,c,d].map(so)]])}`,i:[
  ['Độ pH giảm do vi khuẩn lactic tạo ra lactic acid.','Độ pH giảm do nấm men tạo ra ethanol.','Lactic acid làm môi trường chua dần.'],
  ['Sau 6 giờ, sữa có vị chua hơn lúc đầu.','Sau 6 giờ, sữa có vị ngọt hơn lúc đầu.',`pH từ ${so(a)} giảm còn ${so(d)}.`],
  ['Lượng đường trong sữa giảm dần theo thời gian.','Lượng đường trong sữa tăng dần theo thời gian.','Đường là nguyên liệu của quá trình lên men.'],
  ['Nếu ủ ở 5 °C thì độ pH giảm chậm hơn nhiều.','Nếu ủ ở 5 °C thì độ pH giảm nhanh hơn nhiều.','Nhiệt độ thấp ức chế hoạt động của vi khuẩn.']]}}]});
}
HD(23,{h1:['TH','Vì sao khi làm sữa chua phải tráng dụng cụ bằng nước sôi?','Để diệt vi sinh vật lạ có thể làm hỏng sản phẩm.',['Để cung cấp vi khuẩn lactic.','Để làm sữa đông ngay lập tức.','Để tăng lượng đường trong sữa.'],'Vi sinh vật lạ cạnh tranh dinh dưỡng và có thể gây bệnh.']});
BT(23,{n1:[['TH','TH'],r=>{const n=r.int(2,8),k=r.pick([10,16,20]);return{d:`Để làm sữa chua, cứ 1 lít hỗn hợp sữa cần 100 g sữa chua giống. Mỗi lít hỗn hợp rót được ${k/2} lọ.`,h:`khối lượng sữa chua giống cần dùng để làm ${n*k} lọ`,a:n*2*100,u:'g',w:[n*100,n*k*10,n*400],s:`Số lít hỗn hợp: ${n*k} : ${so(k/2)} = ${2*n} lít. Sữa chua giống: ${2*n} · 100 = ${so(200*n)} g.`}}]});
CTL(23,{t1:['TH','Bạn Hoa làm sữa chua nhưng sữa không đông, có mùi lạ.',[
  ['Nêu hai nguyên nhân có thể dẫn đến thất bại trên.',[['Nhiệt độ không phù hợp: cho sữa chua giống khi sữa quá nóng hoặc ủ quá lạnh.',.25],['Dụng cụ không sạch nên bị nhiễm vi sinh vật lạ.',.25]]],
  ['Vì sao sữa chua thành phẩm vừa dễ tiêu hoá vừa bảo quản được lâu hơn sữa tươi?',[['Một phần đường lactose, protein đã được phân giải thành chất đơn giản; có vi khuẩn có lợi.',.25],['pH thấp do lactic acid ức chế nhiều vi khuẩn gây thối.',.25]]]]]});
/* ---------------- Bài 24. Khái quát về virus ---------------- */
KP(24,'p','NB','cấu tạo và sự nhân lên của virus',[
  ['Virus chưa có cấu tạo tế bào, chỉ nhân lên được trong tế bào sống.','Virus có cấu tạo tế bào nhân sơ, sống tự do trong môi trường.','Ngoài tế bào chủ, virus không có biểu hiện của sự sống.'],
  ['Virus gồm lõi nucleic acid và vỏ protein (capsid).','Virus gồm nhân, tế bào chất và màng tế bào.','Một số virus có thêm vỏ ngoài.'],
  ['Vật chất di truyền của mỗi virus là DNA hoặc RNA.','Mỗi virus đều có cả DNA và RNA.','Dựa vào đó chia thành virus DNA và virus RNA.'],
  ['Virus có kích thước khoảng 20 – 300 nm.','Virus có kích thước khoảng 1 – 5 μm.','Đó là kích thước của tế bào nhân sơ.'],
  ['Virus bám vào tế bào chủ nhờ sự liên kết đặc hiệu giữa protein bề mặt của virus với thụ thể của tế bào.','Virus bám được vào mọi loại tế bào.','Vì vậy mỗi loại virus chỉ xâm nhập được một số loài nhất định.'],
  ['Ở giai đoạn tổng hợp, virus sử dụng nguyên liệu và bộ máy của tế bào chủ.','Ở giai đoạn tổng hợp, virus dùng ribosome của chính nó.','Virus không có ribosome.'],
  ['Trong chu trình tiềm tan, DNA của virus gắn vào và nhân lên cùng hệ gene của tế bào chủ.','Trong chu trình tiềm tan, virus làm tan tế bào chủ ngay lập tức.','Làm tan tế bào là chu trình sinh tan.']]);
BG(24,'b',['NB','TH'],{a:'Trong quá trình nhân lên của virus, giai đoạn # là giai đoạn',b:'Trong quá trình nhân lên của virus, giai đoạn nào là giai đoạn #?',c:'các giai đoạn nhân lên của virus',p:'Giai đoạn # là giai đoạn @'},[
  ['hấp phụ','virus bám đặc hiệu lên thụ thể của tế bào chủ'],['xâm nhập','vật chất di truyền của virus được đưa vào tế bào chủ'],['tổng hợp','nucleic acid và protein của virus được tạo ra nhờ nguyên liệu của tế bào chủ'],['lắp ráp','vỏ protein và nucleic acid kết hợp tạo thành hạt virus mới'],['giải phóng','các hạt virus mới thoát ra khỏi tế bào chủ']]);
BG(24,'c',['TH','TH'],{a:'Virus có cấu trúc # là',b:'Loại virus “#” có cấu trúc nào sau đây?',c:'hình dạng của một số virus',p:'Đại diện của cấu trúc # là @'},[
  ['hình xoắn','virus khảm thuốc lá'],['hình đa diện (khối)','adenovirus'],['hình cầu, có vỏ ngoài','virus cúm'],['dạng phức tạp','thể thực khuẩn']]);
CH(24,{
  q1:['TH',[
    ['Thứ tự đúng các giai đoạn nhân lên của virus là','hấp phụ → xâm nhập → tổng hợp → lắp ráp → giải phóng',['xâm nhập → hấp phụ → lắp ráp → tổng hợp → giải phóng','hấp phụ → tổng hợp → xâm nhập → lắp ráp → giải phóng','hấp phụ → xâm nhập → lắp ráp → tổng hợp → giải phóng'],'Virus phải bám vào tế bào trước, sau đó mới xâm nhập.'],
    ['Khi thể thực khuẩn xâm nhập vi khuẩn, phần được đưa vào tế bào là','DNA của virus',['toàn bộ hạt virus','vỏ protein','đuôi và vỏ protein'],'Vỏ protein nằm lại bên ngoài.'],
    ['Vì sao không nuôi được virus trên môi trường thạch dinh dưỡng như vi khuẩn?','virus chỉ nhân lên trong tế bào sống',['virus cần nhiệt độ rất cao','virus cần nhiều đường hơn','virus chỉ sống trong nước biển'],'Virus không có bộ máy chuyển hoá, tổng hợp protein.']]],
  q2:['VD',[
    ['Trộn vỏ protein của virus chủng A với RNA của virus chủng B rồi nhiễm vào cây thuốc lá. Virus thu được từ cây bệnh là','chủng B',['chủng A','chủng lai có vỏ A và RNA B','cả hai chủng'],'Vật chất di truyền quyết định đặc điểm của virus thế hệ sau.'],
    ['Phun chế phẩm thể thực khuẩn lên rau quả giúp bảo quản lâu hơn vì thể thực khuẩn','tiêu diệt vi khuẩn gây hỏng rau quả',['làm rau quả ngừng hô hấp','diệt nấm mốc','tạo lớp vỏ chống thấm'],'Thể thực khuẩn chỉ kí sinh ở vi khuẩn nên an toàn cho người.'],
    ['Thuốc kháng sinh không tiêu diệt được virus vì virus','không có thành tế bào, ribosome để kháng sinh tác động',['có thành tế bào quá dày','có kích thước lớn hơn vi khuẩn','sinh sản bằng phân đôi'],'Kháng sinh tác động lên các cấu trúc của tế bào vi khuẩn.']]]});
PL(24,'l',['TH','TH'],{n:'Đặc điểm',p:'có ở virus',g:'Virus chỉ có lõi nucleic acid và vỏ protein, một số có vỏ ngoài'},['có vật chất di truyền','có protein','kí sinh bắt buộc trong tế bào sống','có thể phát sinh đột biến'],['có ribosome','tự sinh sản bằng phân đôi','có màng sinh chất bao bọc tế bào chất','tự tổng hợp ATP','có cấu tạo tế bào']);
BT(24,{n1:[['VD','VD'],r=>{const n=r.pick([50,100,150,200]),k=r.int(2,5);return{d:`Mỗi tế bào vi khuẩn bị một thể thực khuẩn xâm nhập sẽ vỡ và giải phóng ${n} hạt virus mới.`,h:`số hạt virus được giải phóng khi ${k*10} tế bào vi khuẩn bị xâm nhập đều vỡ`,a:n*k*10,u:'hạt',w:[n*k,n+k*10,n*k*20],s:`${n} · ${k*10} = ${so(n*k*10)} hạt.`}}],
 n2:['TH',r=>{const d=r.pick([20,25,40,50,80,100]),v=r.pick([1,2,4,5]);return{d:`Một loại virus dài ${d} nm, một tế bào vi khuẩn dài ${v} μm (1 μm = 1&nbsp;000 nm).`,h:'số lần chiều dài vi khuẩn gấp chiều dài virus',a:v*1000/d,u:'lần',w:[v*100/d,v*10000/d,d/v],s:`${v} μm = ${so(v*1000)} nm; ${so(v*1000)} : ${d} = ${so(v*1000/d)} lần.`}},'nlc']});
DT(24,{d1:['VD','Người ta đánh dấu phóng xạ vỏ protein của thể thực khuẩn bằng <sup>35</sup>S và DNA bằng <sup>32</sup>P rồi cho nhiễm vào vi khuẩn. Sau đó tách riêng vi khuẩn và phần nằm ngoài vi khuẩn.',[
  ['Phóng xạ <sup>32</sup>P chủ yếu nằm trong tế bào vi khuẩn.','Phóng xạ <sup>35</sup>S chủ yếu nằm trong tế bào vi khuẩn.','DNA được đưa vào, vỏ protein ở lại bên ngoài.'],
  ['Thí nghiệm chứng tỏ DNA là vật chất di truyền của thể thực khuẩn.','Thí nghiệm chứng tỏ protein là vật chất di truyền của thể thực khuẩn.','DNA vào tế bào chủ và điều khiển tạo virus mới.'],
  ['Protein vỏ của các hạt virus mới được tổng hợp nhờ ribosome của vi khuẩn.','Protein vỏ của các hạt virus mới được tổng hợp nhờ ribosome của virus.','Virus không có ribosome.'],
  ['Virus này chỉ xâm nhập được vào loài vi khuẩn có thụ thể phù hợp.','Virus này xâm nhập được vào cả tế bào người.','Sự hấp phụ có tính đặc hiệu.']]]});
CTL(24,{t1:['TH','Virus được coi là dạng trung gian giữa vật sống và vật không sống.',[
  ['Nêu cấu tạo chung của virus.',[['Lõi là nucleic acid (DNA hoặc RNA); vỏ protein (capsid) bao quanh.',.25],['Một số virus có thêm vỏ ngoài bằng phospholipid kép với các gai glycoprotein.',.25]]],
  ['Vì sao nói virus là kí sinh nội bào bắt buộc?',[['Virus không có cấu tạo tế bào, không có bộ máy chuyển hoá và ribosome.',.25],['Chỉ nhân lên được khi ở trong tế bào sống nhờ nguyên liệu, năng lượng của tế bào chủ.',.25]]]]]});
/* ---------------- Bài 25. Một số bệnh do virus và các thành tựu nghiên cứu ứng dụng virus ---------------- */
KP(25,'p','NB','bệnh do virus và ứng dụng của virus',[
  ['HIV tấn công tế bào của hệ miễn dịch, chủ yếu là bạch cầu T hỗ trợ.','HIV tấn công tế bào hồng cầu.','Cơ thể mất dần khả năng miễn dịch, dễ mắc bệnh cơ hội.'],
  ['HIV lây truyền qua đường máu, đường tình dục và từ mẹ sang con.','HIV lây truyền qua bắt tay, ăn chung mâm.','Các tiếp xúc thông thường không làm lây HIV.'],
  ['HIV có vật chất di truyền là RNA và có enzyme phiên mã ngược.','HIV có vật chất di truyền là DNA mạch kép dạng vòng.','Enzyme phiên mã ngược tổng hợp DNA từ khuôn RNA.'],
  ['Virus cúm lây chủ yếu qua các giọt bắn khi ho, hắt hơi.','Virus cúm lây chủ yếu do muỗi đốt.','Muỗi truyền bệnh sốt xuất huyết, viêm não Nhật Bản.'],
  ['Virus thực vật truyền từ cây này sang cây khác qua vết thương, thường nhờ côn trùng.','Virus thực vật tự xuyên qua thành tế bào nguyên vẹn.','Thành tế bào vững chắc ngăn virus xâm nhập.'],
  ['Biện pháp phòng bệnh do virus hiệu quả nhất là tiêm vaccine nếu đã có vaccine.','Biện pháp phòng bệnh do virus hiệu quả nhất là uống thuốc kháng sinh.','Kháng sinh không có tác dụng với virus.'],
  ['Virus được dùng làm vector chuyển gene, sản xuất vaccine, thuốc trừ sâu sinh học.','Virus không có ứng dụng nào có lợi cho con người.','Ví dụ: dùng virus NPV diệt sâu hại bông.']]);
BG(25,'b',['NB','TH'],{a:'Bệnh # lây truyền chủ yếu qua',b:'Bệnh nào sau đây lây truyền chủ yếu qua #?',c:'con đường lây truyền bệnh do virus',p:'Bệnh # lây truyền chủ yếu qua @'},[
  ['cúm','đường hô hấp (giọt bắn, dịch tiết)'],['AIDS','đường máu, đường tình dục, từ mẹ sang con'],['sốt xuất huyết','muỗi vằn đốt'],['dại','vết cắn của động vật mắc bệnh'],['tay – chân – miệng','đường tiêu hoá và tiếp xúc với dịch từ bọng nước']]);
PL(25,'l',['NB','TH'],{n:'Bệnh',p:'là bệnh do virus gây ra',g:'Lao, tả, uốn ván, lang ben, kiết lị do vi khuẩn, nấm, amip gây ra'},['cúm','sởi','sốt xuất huyết','AIDS','dại','thuỷ đậu'],['lao','tả','uốn ván','lang ben','kiết lị do amip','sốt rét']);
CH(25,{
  q1:['TH',[
    ['Virus RNA thường có nhiều biến thể mới vì','enzyme sao chép RNA không có khả năng sửa sai nên tỉ lệ đột biến cao',['RNA bền hơn DNA','virus RNA có kích thước rất lớn','virus RNA không nhân lên'],'Ví dụ: virus cúm, SARS-CoV-2.'],
    ['Hằng năm cần tiêm lại vaccine cúm vì','virus cúm biến đổi kháng nguyên thường xuyên',['vaccine cúm là thuốc kháng sinh','cơ thể người không tạo được kháng thể','virus cúm có DNA mạch kép'],'Kháng thể cũ không nhận ra chủng virus mới.'],
    ['Người nhiễm HIV thường chết do','các bệnh cơ hội khi hệ miễn dịch suy giảm',['HIV phá huỷ toàn bộ tế bào cơ tim','HIV tiết độc tố làm đông máu','thiếu hồng cầu'],'Ví dụ: lao, viêm phổi, ung thư da.']]],
  q2:['VD',[
    ['Khi điều trị AIDS, bác sĩ cho bệnh nhân dùng đồng thời nhiều loại thuốc nhằm','hạn chế xuất hiện các biến thể HIV kháng thuốc',['tăng khả năng sao chép của HIV','thay thế vaccine','giảm số bạch cầu'],'Khả năng một virus mang đồng thời nhiều đột biến kháng thuốc rất thấp.'],
    ['Bị chó lạ cắn, việc cần làm ngay là','rửa vết thương bằng xà phòng, nước sạch và đến cơ sở y tế tiêm phòng dại',['đắp lá cây lên vết thương rồi chờ theo dõi','uống thuốc kháng sinh','băng kín vết thương và không cần đi khám'],'Khi đã phát bệnh dại, tỉ lệ tử vong gần như 100%.'],
    ['Biện pháp nào phòng bệnh sốt xuất huyết hiệu quả?','diệt muỗi, loăng quăng, ngủ màn',['không ăn chung với người bệnh','đeo khẩu trang khi ra đường','uống nhiều vitamin C'],'Muỗi vằn là vật trung gian truyền bệnh.'],
    ['Cách phòng bệnh do virus ở cây trồng là','chọn giống sạch bệnh, diệt côn trùng truyền bệnh, tiêu huỷ cây bệnh',['tiêm vaccine cho cây','phun thuốc kháng sinh','bón nhiều phân đạm'],'Chưa có thuốc đặc trị virus thực vật.']]]});
DT(25,{d1:['VD','Biểu đồ theo dõi một người nhiễm HIV: số bạch cầu T hỗ trợ giảm dần từ 1 000 xuống dưới 200 tế bào/mm<sup>3</sup> máu sau 8 năm, trong khi lượng virus trong máu tăng dần.',[
  ['Số bạch cầu T hỗ trợ giảm do HIV xâm nhập và phá huỷ các tế bào này.','Số bạch cầu T hỗ trợ giảm do cơ thể ngừng sản xuất hồng cầu.','HIV nhân lên trong bạch cầu T hỗ trợ.'],
  ['Khi số bạch cầu T hỗ trợ dưới 200, người bệnh dễ mắc các bệnh cơ hội.','Khi số bạch cầu T hỗ trợ dưới 200, người bệnh có khả năng miễn dịch mạnh nhất.','Đây là giai đoạn AIDS.'],
  ['Trong nhiều năm đầu, người nhiễm có thể không có triệu chứng nhưng vẫn lây bệnh cho người khác.','Người nhiễm không có triệu chứng thì không lây bệnh cho người khác.','Virus vẫn có trong máu và dịch sinh dục.'],
  ['Hiện chưa có thuốc chữa khỏi hoàn toàn AIDS, chỉ có thuốc làm chậm sự nhân lên của virus.','Dùng thuốc kháng sinh liều cao chữa khỏi hoàn toàn AIDS.','Thuốc ARV ức chế enzyme của virus.']]],
 d2:['TH','Trong mùa dịch cúm, một trường học đề nghị học sinh đeo khẩu trang, rửa tay thường xuyên, mở cửa sổ lớp học, học sinh bị cúm nghỉ ở nhà.',[
  ['Đeo khẩu trang hạn chế giọt bắn chứa virus.','Đeo khẩu trang giúp tiêu diệt virus trong máu.','Virus cúm lây qua giọt bắn.'],
  ['Rửa tay bằng xà phòng giúp loại bỏ virus bám trên tay.','Rửa tay không có tác dụng vì virus chỉ có trong máu.','Virus có thể bám ở đồ vật, bàn tay.'],
  ['Học sinh bị cúm nghỉ ở nhà giúp hạn chế lây lan.','Học sinh bị cúm nên đi học để các bạn có miễn dịch.','Cách li nguồn bệnh.'],
  ['Tiêm vaccine cúm hằng năm là biện pháp phòng bệnh chủ động.','Uống kháng sinh hằng ngày là biện pháp phòng bệnh cúm chủ động.','Kháng sinh không diệt được virus.']]]});
CTL(25,{t1:['VD','HIV/AIDS là vấn đề y tế toàn cầu.',[
  ['Nêu các con đường lây truyền HIV và cách phòng tránh.',[['Lây qua đường máu, đường tình dục, từ mẹ sang con.',.25],['Phòng tránh: không dùng chung bơm kim tiêm, quan hệ tình dục an toàn, sống lành mạnh, mẹ nhiễm HIV cần điều trị dự phòng.',.25]]],
  ['Có nên xa lánh người nhiễm HIV không? Vì sao?',[['Không, vì HIV không lây qua tiếp xúc thông thường như bắt tay, nói chuyện, ăn chung.',.25],['Cần chia sẻ, giúp người nhiễm điều trị và hoà nhập cộng đồng.',.25]]]]]});
/* ---------------- Bài 26. Thực hành: Điều tra một số bệnh do virus và tuyên truyền phòng chống bệnh ---------------- */
KP(26,'p','NB','điều tra bệnh do virus và tuyên truyền phòng bệnh',[
  ['Khi điều tra bệnh cần thu thập thông tin về tác nhân, con đường lây, triệu chứng và cách phòng chống.','Khi điều tra bệnh chỉ cần đếm số người mắc bệnh.','Đủ thông tin mới đề xuất được biện pháp phòng bệnh.'],
  ['Khi điều tra trực tiếp cần giữ bí mật thông tin cá nhân của người bệnh.','Khi điều tra trực tiếp cần công khai tên người bệnh để mọi người tránh.','Tôn trọng quyền riêng tư, tránh kì thị.'],
  ['Khi tiếp xúc với nguồn bệnh cần mang khẩu trang, găng tay.','Khi tiếp xúc với nguồn bệnh không cần biện pháp bảo hộ nếu ở ngoài trời.','Tránh lây nhiễm cho người điều tra.'],
  ['Tài liệu tuyên truyền cần ngắn gọn, chính xác, dễ hiểu.','Tài liệu tuyên truyền cần gây hoang mang để mọi người chú ý.','Thông tin sai lệch gây hại cho phòng chống dịch.'],
  ['Số liệu điều tra nên lấy từ nguồn tin cậy như cơ sở y tế, cơ quan thú y.','Số liệu điều tra nên lấy từ tin đồn trên mạng xã hội.','Nguồn không kiểm chứng làm kết luận sai.'],
  ['Bệnh tai xanh ở lợn, cúm gia cầm là các bệnh do virus ở vật nuôi.','Bệnh tai xanh ở lợn, cúm gia cầm là các bệnh do nấm ở vật nuôi.','Đây là các bệnh virus lây lan nhanh.']]);
BG(26,'b',['TH','VD'],{a:'Để phòng bệnh #, biện pháp đặc trưng nhất là',b:'Biện pháp “#” là biện pháp đặc trưng để phòng bệnh nào sau đây?',c:'biện pháp phòng các bệnh do virus',p:'Biện pháp đặc trưng phòng bệnh # là @'},[
  ['sốt xuất huyết','diệt muỗi, loăng quăng, ngủ màn'],['dại','tiêm phòng cho chó, mèo, không thả rông chó'],['AIDS','không dùng chung bơm kim tiêm, quan hệ tình dục an toàn'],['cúm','đeo khẩu trang, tránh tiếp xúc giọt bắn của người bệnh'],['viêm gan B','tiêm vaccine cho trẻ ngay sau khi sinh']]);
CH(26,{
  q1:['TH',[
    ['Khi lập phiếu điều tra bệnh sốt xuất huyết ở khu dân cư, nội dung nào <b>không</b> cần thiết?','thu nhập hằng tháng của từng gia đình',['số người mắc bệnh trong năm','các vật dụng chứa nước đọng quanh nhà','thói quen ngủ màn'],'Chỉ thu thập thông tin liên quan đến bệnh.'],
    ['Các bước điều tra bệnh diễn ra theo trình tự nào?','xác định mục tiêu → lập phiếu điều tra → thu thập số liệu → xử lí số liệu → viết báo cáo',['viết báo cáo → thu thập số liệu → lập phiếu điều tra','thu thập số liệu → xác định mục tiêu → viết báo cáo → lập phiếu điều tra','xử lí số liệu → lập phiếu điều tra → viết báo cáo'],'Phải có mục tiêu và công cụ trước khi thu thập số liệu.'],
    ['Bảng số liệu số ca mắc bệnh theo tháng nên trình bày bằng','biểu đồ cột hoặc đồ thị đường',['sơ đồ phả hệ','lưới thức ăn','hình vẽ tế bào'],'Biểu đồ giúp thấy rõ xu hướng tăng, giảm.']]],
  q2:['VD',[
    ['Khẩu hiệu nào sau đây phù hợp để tuyên truyền phòng bệnh sốt xuất huyết?','“Không có loăng quăng, không có sốt xuất huyết”',['“Uống kháng sinh để phòng sốt xuất huyết”','“Tránh xa người từng mắc sốt xuất huyết”','“Sốt xuất huyết chỉ xảy ra ở thành phố”'],'Diệt loăng quăng là diệt vật trung gian truyền bệnh.'],
    ['Phát hiện đàn gà của gia đình chết hàng loạt nghi do cúm gia cầm, cần','báo ngay cho cơ quan thú y, không giết mổ, tiêu huỷ đúng quy định',['bán nhanh số gà còn lại','vứt gà chết xuống sông','làm thịt để ăn dần'],'Tránh lây lan dịch bệnh sang người và vật nuôi khác.'],
    ['Khi phát hiện vài cây cà chua bị xoăn lá do virus, nên','nhổ bỏ, tiêu huỷ cây bệnh và diệt bọ phấn truyền bệnh',['bón thêm phân đạm cho cây bệnh','lấy cành cây bệnh để nhân giống','phun thuốc kháng sinh'],'Không có thuốc chữa virus thực vật.']]],
  q3:['NB',[
    ['Bệnh nào sau đây do virus gây ra ở cây trồng?','bệnh khảm thuốc lá',['bệnh đạo ôn ở lúa','bệnh héo xanh vi khuẩn ở cà chua','bệnh thối rễ do nấm'],'Virus khảm thuốc lá là virus được phát hiện đầu tiên.'],
    ['Vật trung gian truyền bệnh sốt xuất huyết là','muỗi vằn',['ruồi nhà','chuột','bọ chét'],'Muỗi vằn cái hút máu truyền virus Dengue.'],
    ['Bệnh nào sau đây ở trẻ em đã có vaccine phòng trong chương trình tiêm chủng mở rộng?','sởi',['HIV/AIDS','sốt rét ở mọi địa phương','ung thư máu'],'Vaccine sởi được tiêm cho trẻ từ 9 tháng tuổi.']]]});
{
DB(26,{d1:['VD',r=>{const V=[r.int(8,14),r.int(12,18),r.int(30,38),r.int(62,75),r.int(80,95),r.int(40,50)];return{d:`Biểu đồ cho biết số ca sốt xuất huyết ở một phường từ tháng 5 đến tháng 10.${hinhCot({x:['5','6','7','8','9','10'],y:[100,20],xl:'Tháng',yl:'Số ca',v:V,so:true})}`,i:[
  ['Số ca mắc cao nhất vào tháng 9.','Số ca mắc cao nhất vào tháng 5.',`Tháng 9 có ${V[4]} ca.`],
  ['Từ tháng 5 đến tháng 9, số ca mắc tăng dần.','Từ tháng 5 đến tháng 9, số ca mắc giảm dần.','Trùng với mùa mưa, muỗi sinh sản nhiều.'],
  ['Nên tổ chức diệt loăng quăng từ trước tháng 7.','Chỉ cần diệt loăng quăng sau tháng 10.','Phòng bệnh trước khi số ca tăng nhanh.'],
  [`Tổng số ca của tháng 8 và tháng 9 là ${V[3]+V[4]} ca.`,`Tổng số ca của tháng 8 và tháng 9 là ${V[2]+V[3]} ca.`,`${V[3]} + ${V[4]} = ${V[3]+V[4]}.`]]}}]});
}
HD(26,{h1:['VD','Một nhóm chỉ phỏng vấn 5 người trong gia đình mình rồi kết luận tỉ lệ mắc cúm của cả xã. Sai sót chính của nhóm là gì?','Số người được điều tra quá ít và không đại diện cho cả xã.',['Không dùng kính hiển vi khi điều tra.','Điều tra trong mùa có dịch.','Không lấy mẫu máu của người được hỏi.'],'Cần điều tra số lượng đủ lớn, ở nhiều khu vực, độ tuổi khác nhau.']});
BT(26,{n1:[['TH','TH'],r=>{const N=r.int(2,9)*200,p=r.pick([2,3,4,5,6,8,12]);return{d:`Điều tra ${so(N)} người dân ở một xã, phát hiện ${so(N*p/100)} người đã mắc bệnh cúm trong năm.`,h:'tỉ lệ mắc bệnh cúm',a:p,u:'%',w:[p*2,p/2,p*10],s:`${so(N*p/100)} : ${so(N)} · 100% = ${p}%.`}}]});
CTL(26,{t1:['VD','Lớp em được giao làm tờ rơi tuyên truyền phòng bệnh cúm cho học sinh toàn trường.',[
  ['Nêu các nội dung chính cần có trong tờ rơi.',[['Tác nhân, con đường lây truyền, triệu chứng của bệnh cúm.',.25],['Các biện pháp phòng bệnh: tiêm vaccine, đeo khẩu trang, rửa tay, giữ lớp học thông thoáng, nghỉ học khi bị bệnh.',.25]]],
  ['Nêu hai yêu cầu để tờ rơi có hiệu quả.',[['Thông tin chính xác, lấy từ nguồn tin cậy như Bộ Y tế.',.25],['Trình bày ngắn gọn, có hình ảnh minh hoạ, dễ nhớ.',.25]]]]]});
}
