/* ================================================================
   Sinh học 11 – Chương 4 Sinh sản (Bài 24 – 27), Chương 5 (Bài 28, 29), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=11;
{
/* ---------------- Bài 24. Khái quát về sinh sản ở sinh vật ---------------- */
KP(24,'p','NB','khái quát về sinh sản ở sinh vật',[
  ['Sinh sản là quá trình tạo ra cá thể mới, bảo đảm sự phát triển liên tục của loài.','Sinh sản là quá trình tăng kích thước của cơ thể.','Đó là sinh trưởng.'],
  ['Sinh sản vô tính không có sự kết hợp giao tử đực và giao tử cái.','Sinh sản vô tính có sự kết hợp giao tử đực và giao tử cái.','Đó là sinh sản hữu tính.'],
  ['Cơ sở tế bào học của sinh sản vô tính là nguyên phân.','Cơ sở tế bào học của sinh sản vô tính là giảm phân và thụ tinh.','Con sinh ra giống nhau và giống cơ thể mẹ.'],
  ['Sinh sản hữu tính tạo ra đời con đa dạng về kiểu gene.','Sinh sản hữu tính tạo ra đời con giống hệt nhau về kiểu gene.','Do giảm phân và thụ tinh tạo nhiều tổ hợp gene.'],
  ['Sinh sản hữu tính gồm các giai đoạn hình thành giao tử, thụ tinh, phát triển phôi.','Sinh sản hữu tính chỉ gồm một giai đoạn là phân đôi tế bào.','Phân đôi là sinh sản vô tính.'],
  ['Sinh sản vô tính có lợi khi môi trường sống ổn định.','Sinh sản vô tính có lợi khi môi trường sống thay đổi mạnh.','Con có kiểu gene giống nhau nên khó thích nghi khi môi trường thay đổi.']]);
BG(24,'b',['NB','TH'],{a:'Hình thức sinh sản của # là',b:'Sinh vật nào sau đây có thể sinh sản bằng #?',c:'các hình thức sinh sản của sinh vật',p:'Hình thức sinh sản của # là @'},[
  ['vi khuẩn','phân đôi'],['cây khoai lang','rễ củ (sinh sản sinh dưỡng)'],['cây rêu, dương xỉ','bào tử'],['thuỷ tức, nấm men','nảy chồi'],['thỏ, người','thụ tinh giữa trứng và tinh trùng']]);
PL(24,'l',['NB','TH'],{n:'Ví dụ',p:'là sinh sản vô tính',kp:'là sinh sản hữu tính',g:'Sinh sản vô tính không có thụ tinh'},['mía mọc từ hom thân','thuỷ tức nảy chồi','trùng roi phân đôi','lá thuốc bỏng mọc thành cây con','giun dẹp tái sinh từ mảnh cơ thể'],['gà đẻ trứng, trứng nở thành gà con','đậu Hà Lan mọc từ hạt','cá đẻ trứng thụ tinh trong nước','thỏ sinh con','ngô mọc từ hạt']);
CH(24,{
  q1:['TH',[
    ['Điểm khác nhau cơ bản giữa sinh sản hữu tính và sinh sản vô tính là','có sự hình thành và kết hợp giao tử',['có sự tham gia của môi trường','tạo ra cá thể mới','có sự phân bào'],'Cả hai hình thức đều tạo cá thể mới và có phân bào.'],
    ['Đời con của sinh sản hữu tính đa dạng nhờ','phân li, tổ hợp tự do, trao đổi chéo khi giảm phân và sự kết hợp ngẫu nhiên khi thụ tinh',['nguyên phân của hợp tử','các con được nuôi trong môi trường khác nhau','bố mẹ có kiểu gene giống nhau'],'Tạo nhiều biến dị tổ hợp.'],
    ['Ưu điểm của sinh sản vô tính là','một cá thể riêng lẻ vẫn tạo được con cháu',['tạo nhiều kiểu gene mới','con cháu thích nghi tốt khi môi trường thay đổi','luôn cần hai cá thể khác giới'],'Có lợi khi mật độ quần thể thấp.']]],
  q2:['VD',[
    ['Một ruộng chuối trồng từ các cây con tách từ một bụi mẹ bị bệnh héo vàng gây hại toàn bộ. Nguyên nhân là','các cây có kiểu gene giống nhau nên cùng mẫn cảm với bệnh',['các cây có kiểu gene rất đa dạng','các cây được thụ phấn chéo','chuối không có khả năng quang hợp'],'Sinh sản vô tính tạo quần thể đồng nhất về di truyền.'],
    ['Để giữ nguyên đặc tính tốt của giống cam quý, nên nhân giống bằng','chiết cành, ghép cành',['gieo hạt','thụ phấn chéo','lai với giống khác'],'Cây con có kiểu gene giống cây mẹ.'],
    ['Trong chọn giống, muốn tạo biến dị tổ hợp để chọn lọc cần dùng','sinh sản hữu tính (lai giống)',['giâm cành','nuôi cấy mô','chiết cành'],'Lai giống tạo nhiều tổ hợp gene mới.']]],
  q3:['NB',[
    ['Trong sinh sản hữu tính, hợp tử được tạo thành do','sự kết hợp giữa giao tử đực và giao tử cái',['sự phân đôi của tế bào','sự nảy chồi','sự biệt hoá tế bào'],'Hợp tử có bộ nhiễm sắc thể 2n.'],
    ['Hình thức sinh sản của trùng biến hình là','phân đôi',['trinh sinh','thai sinh','bào tử'],'Cơ thể mẹ chia thành hai cơ thể con.'],
    ['Cây con mọc từ mép lá thuốc bỏng là hình thức','sinh sản sinh dưỡng',['sinh sản bằng bào tử','sinh sản hữu tính','trinh sinh'],'Cây con tạo ra từ cơ quan sinh dưỡng của cây mẹ.']]]});
BT(24,{n1:[['TH','TH'],r=>{const g=r.pick([20,30,60]),k=r.int(3,6);return{d:`Một loài vi khuẩn cứ ${g} phút phân đôi một lần. Bắt đầu nuôi một tế bào.`,h:`số tế bào sau ${k*g} phút`,a:2**k,u:'tế bào',w:[2*k,2**(k-1),2**(k+1)],s:`${k*g} : ${g} = ${k} lần phân đôi, tạo 2${sup(k)} = ${2**k} tế bào.`}}]});
DT(24,{d1:['VD','Trên một hòn đảo, quần thể cỏ A chỉ sinh sản bằng thân rễ, quần thể cỏ B sinh sản bằng hạt. Một loại nấm gây bệnh mới xuất hiện làm chết 95% quần thể A và 40% quần thể B.',[
  ['Các cây cỏ A có kiểu gene giống nhau hơn các cây cỏ B.','Các cây cỏ B có kiểu gene giống nhau hơn các cây cỏ A.','Cỏ A sinh sản vô tính.'],
  ['Cỏ B có nhiều cây sống sót do đa dạng di truyền cao.','Cỏ B có nhiều cây sống sót do các cây giống hệt nhau.','Một số cây B mang gene kháng bệnh.'],
  ['Khi môi trường ổn định, cỏ A có thể lan nhanh trên đảo.','Cỏ A không thể tăng số lượng cá thể vì không có hạt.','Sinh sản vô tính tạo nhanh nhiều cá thể.'],
  ['Cỏ B có sự kết hợp giữa giao tử đực và giao tử cái.','Cỏ A có sự kết hợp giữa giao tử đực và giao tử cái.','Hạt là kết quả của thụ tinh.']]]});
CTL(24,{t1:['TH','Sinh sản là đặc trưng của sinh vật.',[
  ['Phân biệt sinh sản vô tính và sinh sản hữu tính.',[['Vô tính: không có kết hợp giao tử, dựa trên nguyên phân, con giống mẹ.',.25],['Hữu tính: có kết hợp giao tử đực và cái, dựa trên giảm phân, thụ tinh và nguyên phân, con đa dạng.',.25]]],
  ['Vì sao sinh sản hữu tính giúp loài thích nghi khi môi trường thay đổi?',[['Đời con đa dạng về kiểu gene, kiểu hình.',.25],['Khi môi trường thay đổi, một số cá thể có đặc điểm phù hợp sẽ sống sót và sinh sản.',.25]]]]]});
/* ---------------- Bài 25. Sinh sản ở thực vật ---------------- */
KP(25,'p','NB','sinh sản ở thực vật',[
  ['Cây con tạo ra từ giâm, chiết, ghép có đặc tính giống cây lấy giống.','Cây con tạo ra từ giâm, chiết, ghép có kiểu gene khác hẳn cây lấy giống.','Đây là các hình thức nhân giống vô tính.'],
  ['Hạt phấn hình thành trong bao phấn, túi phôi hình thành trong noãn.','Hạt phấn hình thành trong noãn, túi phôi hình thành trong bao phấn.','Đó là thể giao tử đực và thể giao tử cái.'],
  ['Thụ phấn là hiện tượng hạt phấn tiếp xúc với đầu nhuỵ.','Thụ phấn là hiện tượng tinh tử kết hợp với trứng.','Tinh tử kết hợp với trứng là thụ tinh.'],
  ['Trong thụ tinh kép, một tinh tử kết hợp với trứng, một tinh tử kết hợp với nhân cực.','Trong thụ tinh kép, cả hai tinh tử cùng kết hợp với trứng.','Tạo hợp tử 2n và nhân tam bội 3n.'],
  ['Thụ tinh kép chỉ có ở thực vật có hoa.','Thụ tinh kép có ở mọi loài thực vật.','Nội nhũ được tạo ra nuôi phôi.'],
  ['Hạt do noãn đã thụ tinh phát triển thành, quả do bầu nhuỵ phát triển thành.','Hạt do bầu nhuỵ phát triển thành, quả do noãn phát triển thành.','Quả bảo vệ và giúp phát tán hạt.'],
  ['Hoa thụ phấn nhờ gió thường có hạt phấn nhỏ, nhẹ, nhiều.','Hoa thụ phấn nhờ gió thường có cánh hoa sặc sỡ, nhiều mật.','Màu sắc, mật, hương thơm để thu hút sâu bọ.']]);
BG(25,'b',['NB','TH'],{a:'Trong sinh sản hữu tính ở thực vật có hoa, # phát triển thành',b:'Trong sinh sản hữu tính ở thực vật có hoa, bộ phận nào phát triển thành #?',c:'sự hình thành hạt và quả',p:'Sau thụ tinh, # phát triển thành @'},[
  ['noãn đã thụ tinh','hạt'],['bầu nhuỵ','quả'],['hợp tử (2n)','phôi'],['nhân tam bội (3n)','nội nhũ'],['vỏ noãn','vỏ hạt']]);
BG(25,'c',['TH','VD'],{a:'Phương pháp nhân giống # là',b:'Phương pháp nhân giống nào sau đây là #?',c:'các phương pháp nhân giống vô tính',p:'Phương pháp # là @'},[
  ['giâm cành','cắt đoạn thân, cành cắm xuống đất ẩm cho ra rễ'],['chiết cành','khoanh vỏ, bó đất cho cành ra rễ khi còn trên cây mẹ rồi cắt đem trồng'],['ghép cành, ghép mắt','gắn cành hoặc mắt của cây này lên gốc của cây khác'],['nuôi cấy mô','nuôi tế bào, mô trong môi trường vô trùng để tạo cây con']]);
CH(25,{
  q1:['VD',[
    ['Trồng cây ăn quả lâu năm bằng cành chiết có ưu điểm so với gieo hạt là','cây sớm cho quả, giữ được đặc tính của cây mẹ',['bộ rễ ăn sâu hơn','cây sống lâu hơn','tạo nhiều giống mới'],'Cành chiết đã ở tuổi trưởng thành.'],
    ['Khi ghép cành, phải buộc chặt cành ghép vào gốc ghép để','mô dẫn của cành ghép và gốc ghép nối liền nhau',['cành ghép không quang hợp','gốc ghép ngừng hút nước','cành ghép ra rễ'],'Dòng mạch gỗ thông suốt thì cành ghép mới sống.'],
    ['Khi giâm cành cần cắt bớt lá để','giảm mất nước do thoát hơi nước',['tăng quang hợp','tăng thoát hơi nước','cành ra hoa sớm'],'Cành giâm chưa có rễ để hút nước.'],
    ['Vườn nhãn đang ra hoa gặp mưa nhiều ngày thường ít quả vì','hạt phấn bị trôi, côn trùng ít hoạt động nên thụ phấn kém',['cây thừa nước nên không quang hợp','nhiệt độ quá cao','hoa nở quá nhanh'],'Không thụ phấn, thụ tinh thì hoa rụng.']]],
  q2:['TH',[
    ['Từ một tế bào mẹ trong bao phấn qua giảm phân tạo ra','4 tiểu bào tử đơn bội, mỗi tiểu bào tử nguyên phân tạo hạt phấn 2 tế bào',['4 hạt phấn 2n','1 túi phôi','2 tinh tử'],'Hạt phấn gồm tế bào ống phấn và tế bào sinh sản.'],
    ['Túi phôi của thực vật có hoa chứa','8 nhân',['2 nhân','4 nhân','16 nhân'],'1 trứng, 2 trợ bào, 3 tế bào đối cực và 2 nhân cực.'],
    ['Ý nghĩa của nội nhũ (3n) là','cung cấp chất dinh dưỡng cho phôi phát triển',['bảo vệ hạt khỏi sâu bệnh','giúp phát tán hạt','tạo ra giao tử'],'Ở nhiều cây Hai lá mầm, dinh dưỡng chuyển vào lá mầm.'],
    ['Quả không hạt có thể được tạo ra nhờ','bầu nhuỵ phát triển thành quả khi noãn không thụ tinh',['noãn thụ tinh hai lần','hạt phấn phát triển thành quả','phôi phát triển mạnh'],'Ví dụ: xử lí auxin, gibberellin; cây tam bội.']]]});
BT(25,{n1:[['VD','VD'],r=>{const n=r.int(3,12)*10;return{d:'Ở thực vật có hoa, mỗi tế bào mẹ hạt phấn giảm phân tạo 4 tiểu bào tử, mỗi tiểu bào tử phát triển thành một hạt phấn.',h:`số hạt phấn tạo thành từ ${n} tế bào mẹ hạt phấn`,a:4*n,u:'hạt phấn',w:[n,2*n,8*n],s:`${n} · 4 = ${4*n} hạt phấn.`}}],
 n2:['VDC',r=>{const h=r.int(4,18)*10,p=r.pick([20,25,40,50]);return{d:`Một quả có ${h} hạt. Mỗi hạt phấn nảy mầm mang 2 tinh tử tham gia thụ tinh kép cho một noãn. Hiệu suất thụ tinh của hạt phấn là ${p}%.`,h:'số hạt phấn đã rơi trên đầu nhuỵ',a:h*100/p,u:'hạt phấn',w:[h,h*200/p,h*p/100],s:`Mỗi hạt cần một hạt phấn thụ tinh thành công nên có ${h} hạt phấn. Số hạt phấn đã rơi trên đầu nhuỵ: ${h} : ${p}% = ${h*100/p}.`}}],
 n3:[['VD','VD'],r=>{const [l,n]=r.pick([['ngô',20],['lúa nước',24],['đậu Hà Lan',14]]);return{d:`Ở cây ${l} có bộ nhiễm sắc thể 2n = ${n}.`,h:'số nhiễm sắc thể trong một tế bào nội nhũ',a:n*1.5,u:'nhiễm sắc thể',w:[n,n/2,2*n],s:`Nội nhũ có bộ nhiễm sắc thể 3n = 3 · ${n/2} = ${n*1.5}.`}}]});
DT(25,{d1:['VD','Một nông dân ghép mắt bưởi Diễn lên gốc bưởi chua. Sau hai năm, cây ghép ra quả.',[
  ['Quả trên cành ghép có đặc điểm của bưởi Diễn.','Quả trên cành ghép có đặc điểm của bưởi chua.','Mắt ghép mang kiểu gene của bưởi Diễn.'],
  ['Gốc bưởi chua cung cấp nước và chất khoáng cho cành ghép.','Gốc bưởi chua truyền gene cho cành ghép.','Kiểu gene của mắt ghép và gốc ghép không trộn lẫn.'],
  ['Phương pháp này kết hợp được bộ rễ khoẻ của gốc ghép với chất lượng quả của mắt ghép.','Phương pháp này tạo ra giống bưởi lai mới từ hai giống.','Ghép là nhân giống vô tính, không phải lai.'],
  ['Phải chọn mắt ghép và gốc ghép có quan hệ họ hàng gần.','Có thể ghép mắt bưởi lên gốc của bất kì loài cây nào.','Họ hàng gần thì mô dễ liền nhau.']]]});
CTL(25,{t1:['VD','Sinh sản hữu tính ở thực vật có hoa có hiện tượng thụ tinh kép.',[
  ['Trình bày diễn biến và kết quả của thụ tinh kép.',[['Tinh tử thứ nhất kết hợp với trứng tạo hợp tử 2n, phát triển thành phôi.',.25],['Tinh tử thứ hai kết hợp với nhân cực tạo nhân 3n, phát triển thành nội nhũ nuôi phôi.',.25]]],
  ['Nêu hai biện pháp làm tăng khả năng thụ phấn cho cây trồng.',[['Thụ phấn bổ sung bằng tay; trồng nơi thoáng gió.',.25],['Nuôi ong trong vườn cây, hạn chế phun thuốc trừ sâu khi hoa nở.',.25]]]]]});
/* ---------------- Bài 26. Thực hành: Nhân giống vô tính và thụ phấn cho cây ---------------- */
KP(26,'p','NB','thực hành nhân giống vô tính và thụ phấn cho cây',[
  ['Cành giâm dài khoảng 10 – 15 cm và có 2 – 3 mắt ngủ.','Cành giâm phải là cành không có mắt ngủ.','Mắt ngủ phát triển thành chồi mới.'],
  ['Đầu cành giâm nên được cắt vát để tăng diện tích hút nước.','Đầu cành giâm phải được dập nát để dễ ra rễ.','Vết cắt vát, gọn giúp cành hút nước và ra rễ tốt.'],
  ['Khi chiết cành phải bóc bỏ khoanh vỏ để chất hữu cơ tích tụ ở mép trên vết khoanh.','Khi chiết cành phải cắt bỏ phần gỗ để cành ra rễ.','Bóc vỏ là cắt mạch rây, rễ mọc ra ở mép trên.'],
  ['Khi ghép mắt, vết ghép và mắt ghép phải khớp nhau, buộc chặt.','Khi ghép mắt, nên để mắt ghép lỏng để thoáng khí.','Mô của hai bên phải tiếp xúc để liền nhau.'],
  ['Cờ ngô là cụm hoa đực, râu ngô là vòi và đầu nhuỵ của hoa cái.','Cờ ngô là cụm hoa cái, râu ngô là nhị của hoa đực.','Thu hạt phấn từ cờ ngô rắc lên râu ngô.'],
  ['Thụ phấn cho ngô nên làm vào buổi sáng, khi hạt phấn khô và còn sức sống.','Thụ phấn cho ngô nên làm khi trời đang mưa to.','Mưa làm trôi, hỏng hạt phấn.']]);
BG(26,'b',['TH','VD'],{a:'Trong thực hành nhân giống, thao tác # nhằm',b:'Trong thực hành nhân giống, thao tác nào nhằm #?',c:'mục đích của các thao tác nhân giống',p:'Thao tác # nhằm @'},[
  ['tỉa bớt lá trên cành giâm','giảm thoát hơi nước'],['nhúng gốc cành vào dung dịch auxin','kích thích cành ra rễ nhanh'],['bó bùn, đất quanh vết khoanh và bọc nylon','giữ ẩm, tạo điều kiện cho rễ mọc'],['buộc chặt vết ghép','giúp mô mắt ghép và gốc ghép liền nhau']]);
CH(26,{
  q1:['VD',[
    ['Cành chiết được cắt đem trồng khi','rễ mọc đều quanh vết khoanh, sau khoảng 30 – 45 ngày',['vừa bó đất xong','lá trên cành rụng hết','sau 2 – 3 ngày'],'Có đủ rễ thì cành mới tự hút nước, khoáng.'],
    ['Khi thụ phấn cho ngô, cần bao hoa cái trước khi hoa nở để','tránh hạt phấn lạ rơi vào',['giữ ấm cho hoa','làm hoa nở sớm','tăng số lượng nhị'],'Chủ động chọn được nguồn hạt phấn.'],
    ['Nhóm bạn giâm cành hoa hồng nhưng cành khô héo sau vài ngày. Nguyên nhân có thể là','giá thể khô, cành còn nhiều lá',['giá thể được giữ ẩm','cành được đặt nơi râm mát','cành có 2 – 3 mắt ngủ'],'Cành mất nước mà chưa có rễ để hút nước.']]],
  q2:['TH',[
    ['Loại cây nào thường được nhân giống bằng giâm cành?','rau muống, khoai lang',['lúa','ngô','đu đủ'],'Thân có khả năng ra rễ phụ nhanh.'],
    ['Loại cây nào thường được nhân giống bằng chiết cành?','cam, bưởi, vải',['ngô','rau cải','lúa'],'Cây thân gỗ, ăn quả lâu năm.'],
    ['Ngô thường được thụ phấn chéo nhờ','gió',['ong','nước','chim'],'Hạt phấn ngô nhỏ, nhẹ, nhiều; cờ ngô ở ngọn cây.']]],
  q3:['NB',[
    ['Góc cắt vát thích hợp của cành giâm là khoảng','45°',['5°','90°','180°'],'Cắt nghiêng tăng diện tích tiếp xúc với giá thể.'],
    ['Trong ghép mắt, phần được lấy từ cây có đặc tính tốt là','mắt ghép',['gốc ghép','rễ của gốc ghép','đất trồng'],'Gốc ghép thường là cây khoẻ, chống chịu tốt.'],
    ['Dụng cụ cần thiết khi ghép mắt là','dao sắc, dây buộc nylon',['kính hiển vi','ống nghiệm','huyết áp kế'],'Dao sắc giúp vết cắt phẳng, ít dập.']]]});
BT(26,{n1:[['TH','TH'],r=>{const n=r.pick([20,25,40,50]),p=r.pick([60,72,80,84,88].filter(x=>n*x%100===0)),q=p-r.pick([20,24,28,32]);return{d:`Giâm ${n} cành dâu có xử lí chất kích thích ra rễ, sau 3 tuần có ${n*p/100} cành sống.`,h:'tỉ lệ cành giâm sống',a:p,u:'%',w:[100-p,p/2,n*p/100],s:`${n*p/100} : ${n} · 100% = ${p}%.`}}]});
DB(26,{d1:['VD',r=>{const a=r.int(12,15),b=r.int(24,28),c=r.int(16,20);return{d:`Kết quả giâm 30 cành hoa hồng mỗi nhóm:${hinhBangS([['Nhóm','Không xử lí','NAA 500 ppm','NAA 3 000 ppm'],['Số cành ra rễ',a,b,c]])}`,i:[
  ['Nhóm không xử lí NAA là nhóm đối chứng.','Nhóm xử lí NAA 3 000 ppm là nhóm đối chứng.','Nhóm đối chứng không dùng chất kích thích.'],
  ['NAA 500 ppm làm tăng tỉ lệ cành ra rễ.','NAA 500 ppm làm giảm tỉ lệ cành ra rễ.',`${b} cành so với ${a} cành ở nhóm đối chứng.`],
  ['Nồng độ NAA quá cao cho hiệu quả kém hơn nồng độ thích hợp.','Nồng độ NAA càng cao thì tỉ lệ ra rễ càng cao.',`Ở 3 000 ppm chỉ có ${c} cành ra rễ.`],
  [`Tỉ lệ ra rễ ở nhóm NAA 500 ppm khoảng ${Math.round(b/.3)}%.`,`Tỉ lệ ra rễ ở nhóm NAA 500 ppm khoảng ${Math.round(a/.3)}%.`,`${b} : 30 · 100% ≈ ${Math.round(b/.3)}%.`]]}}]});
HD(26,{h1:['VD','Vì sao khi chiết cành phải cạo sạch lớp tế bào phía trong vỏ (tầng sinh mạch) ở vết khoanh?','Để mạch rây không nối liền lại, chất hữu cơ tích tụ giúp ra rễ.',['Để cành không hút được nước.','Để cành rụng lá.','Để vết khoanh nhanh liền lại.'],'Nếu tầng sinh mạch còn, vỏ liền lại thì cành không ra rễ.']});
CTL(26,{t1:['VD','Gia đình em muốn nhân giống một cây chanh sai quả.',[
  ['Nên chọn phương pháp nhân giống nào? Giải thích.',[['Chiết cành hoặc ghép cành.',.25],['Cây con giữ được đặc tính sai quả của cây mẹ, sớm cho quả.',.25]]],
  ['Nêu các bước chính của phương pháp chiết cành.',[['Chọn cành khoẻ, khoanh vỏ, cạo sạch tầng sinh mạch, xử lí chất kích thích ra rễ (nếu có).',.25],['Bó bùn, đất ẩm và bọc kín; sau 30 – 45 ngày rễ mọc đều thì cắt đem trồng.',.25]]]]]});
/* ---------------- Bài 27. Sinh sản ở động vật ---------------- */
KP(27,'p','NB','sinh sản ở động vật',[
  ['Trinh sinh là hiện tượng trứng không thụ tinh phát triển thành cơ thể mới.','Trinh sinh là hiện tượng trứng thụ tinh phát triển thành cơ thể mới.','Ong đực phát triển từ trứng không thụ tinh.'],
  ['Thụ tinh trong có hiệu quả cao hơn thụ tinh ngoài.','Thụ tinh ngoài có hiệu quả cao hơn thụ tinh trong.','Tinh trùng được đưa vào cơ quan sinh dục con cái.'],
  ['Ở thú, phôi được nuôi dưỡng qua nhau thai.','Ở thú, phôi được nuôi dưỡng hoàn toàn bằng noãn hoàng của trứng.','Phôi được bảo vệ tốt trong cơ thể mẹ.'],
  ['FSH kích thích nang trứng phát triển.','FSH kích thích co bóp tử cung khi đẻ.','Oxytocin kích thích co bóp tử cung.'],
  ['LH kích thích trứng chín và rụng, tạo thể vàng.','LH ức chế trứng chín và rụng.','Thể vàng tiết progesterone và estrogen.'],
  ['Thuốc tránh thai hằng ngày chứa progesterone, estrogen tổng hợp, ức chế rụng trứng.','Thuốc tránh thai hằng ngày làm trứng rụng nhiều hơn.','Nồng độ hai hormone cao ức chế tuyến yên tiết FSH, LH.'],
  ['Thụ tinh nhân tạo giúp nhân nhanh đàn vật nuôi có đặc tính tốt.','Thụ tinh nhân tạo làm giảm số lượng con sinh ra.','Tinh trùng của một con đực tốt dùng được cho nhiều con cái.']]);
BG(27,'b',['NB','TH'],{a:'Hình thức sinh sản vô tính điển hình ở # là',b:'Hình thức # là hình thức sinh sản vô tính điển hình ở động vật nào?',c:'các hình thức sinh sản vô tính ở động vật',p:'Hình thức sinh sản vô tính ở # là @'},[
  ['trùng biến hình','phân đôi'],['thuỷ tức, san hô','nảy chồi'],['bọt biển, giun dẹp','phân mảnh'],['ong, kiến','trinh sinh']]);
BG(27,'c',['TH','TH'],{a:'Trong điều hoà sinh sản ở nữ, vai trò của # là',b:'Trong điều hoà sinh sản ở nữ, hormone nào có vai trò #?',c:'hormone điều hoà sinh sản ở nữ',p:'Vai trò của # là @'},[
  ['FSH','kích thích nang trứng phát triển'],['LH','kích thích trứng chín, rụng và tạo thể vàng'],['estrogen và progesterone','làm niêm mạc tử cung dày lên'],['oxytocin','gây co bóp tử cung khi đẻ, tiết sữa']]);
CH(27,{
  q1:['VD',[
    ['Biện pháp nào vừa tránh thai vừa phòng bệnh lây truyền qua đường tình dục?','dùng bao cao su',['uống thuốc tránh thai','đặt vòng tránh thai','thắt ống dẫn trứng'],'Bao cao su ngăn tinh trùng và mầm bệnh.'],
    ['Phá thai ở tuổi vị thành niên có thể gây hậu quả','chảy máu, nhiễm trùng, vô sinh, ảnh hưởng tâm lí',['tăng chiều cao','tăng khả năng sinh sản','không ảnh hưởng gì'],'Tử cung và cơ thể chưa phát triển đầy đủ.'],
    ['Để đàn gà đẻ nhiều trứng, người chăn nuôi thường','tăng thời gian chiếu sáng trong ngày',['giảm khẩu phần ăn','giữ gà trong bóng tối','giảm nhiệt độ xuống thấp'],'Ánh sáng tác động đến tuyến yên, tăng tiết hormone sinh sản.'],
    ['Người nông dân tiêm dịch chiết tuyến dưới não của cá khác cho cá mè, cá trắm cỏ để','kích thích trứng chín và cá đẻ',['cá lớn nhanh hơn','phòng bệnh cho cá','thay đổi giới tính cá'],'Dịch chiết chứa hormone kích thích trứng chín hàng loạt.']]],
  q2:['TH',[
    ['Ưu điểm của mang thai và sinh con ở thú là','phôi được bảo vệ, nuôi dưỡng tốt nên tỉ lệ sống cao',['đẻ được nhiều con hơn cá','con mẹ không tốn năng lượng','phôi phát triển nhờ nước bên ngoài'],'Phôi nhận dinh dưỡng từ mẹ qua nhau thai.'],
    ['Chiều hướng tiến hoá trong sinh sản của động vật là','từ thụ tinh ngoài đến thụ tinh trong, từ đẻ trứng đến đẻ con',['từ thụ tinh trong đến thụ tinh ngoài','từ đẻ con đến đẻ trứng','từ đơn tính đến không có giới tính'],'Tăng tỉ lệ thụ tinh, tỉ lệ sống của con non.'],
    ['Ở người, thụ tinh thường diễn ra ở','1/3 trên của ống dẫn trứng',['tử cung','buồng trứng','âm đạo'],'Hợp tử vừa phân chia vừa di chuyển về tử cung.'],
    ['Trong thời kì mang thai không có trứng chín và rụng vì','nồng độ progesterone, estrogen cao ức chế tiết FSH, LH',['buồng trứng ngừng hoạt động vĩnh viễn','niêm mạc tử cung bong ra','FSH và LH tăng quá cao'],'Nhau thai tiết HCG duy trì thể vàng.']]]});
BT(27,{n1:[['VD','VD'],r=>{const n=r.pick([200,400,500,1000]),t=r.pick([60,70,80]),s=r.pick([20,25,50].filter(x=>n*t*x%10000===0));return{d:`Một con cá đẻ ${so(n)} trứng thụ tinh ngoài. Có ${t}% số trứng được thụ tinh, ${s}% số trứng thụ tinh nở thành cá con.`,h:'số cá con',a:n*t*s/10000,u:'con',w:[n*t/100,n*s/100,n*(100-t)/100],s:`${so(n)} · ${t}% · ${s}% = ${so(n*t*s/10000)} con.`}}],
 n2:[['VD','VD'],r=>{const a=r.int(2,12)*4;return{d:'Ở động vật, mỗi tế bào sinh tinh giảm phân tạo 4 tinh trùng, mỗi tế bào sinh trứng giảm phân tạo 1 trứng.',h:`tổng số giao tử tạo ra từ ${a} tế bào sinh tinh và ${a/2} tế bào sinh trứng`,a:4.5*a,u:'giao tử',w:[6*a,1.5*a,4*a],s:`${a} · 4 + ${a/2} · 1 = ${4.5*a} giao tử.`}}]});
DB(27,{d1:['VD',r=>({d:`Đồ thị minh hoạ sự thay đổi nồng độ hai hormone trong một chu kì kinh nguyệt 28 ngày.${hinhDuong({x:[1,4,7,10,13,14,17,20,23,26,28],y:[10,2],xl:'Ngày của chu kì',yl:'Nồng độ',tron:1,d:[['LH',[1.5,1.6,1.8,2.2,6,9.2,2.4,1.6,1.4,1.3,1.4]],['Progesterone',[.5,.5,.5,.6,1,1.6,4.5,7.6,8,3.5,.8]]]})}`,i:[
  ['Trứng rụng vào khoảng ngày thứ 14.','Trứng rụng vào khoảng ngày thứ 28.','LH tăng cao đột ngột gây rụng trứng.'],
  ['Progesterone tăng ở nửa sau chu kì do thể vàng tiết ra.','Progesterone tăng ở nửa sau chu kì do tuyến yên tiết ra.','Thể vàng hình thành sau khi trứng rụng.'],
  ['Cuối chu kì, progesterone giảm làm niêm mạc tử cung bong ra, gây kinh nguyệt.','Cuối chu kì, progesterone tăng làm niêm mạc tử cung bong ra.','Thể vàng thoái hoá khi trứng không được thụ tinh.'],
  ['Nếu trứng được thụ tinh và làm tổ, thể vàng tiếp tục được duy trì.','Nếu trứng được thụ tinh và làm tổ, thể vàng thoái hoá ngay.','Nhờ HCG do nhau thai tiết ra.']]})]});
CTL(27,{t1:['VD','Hiểu biết về sinh sản giúp con người chủ động kế hoạch hoá gia đình.',[
  ['Kể tên bốn biện pháp tránh thai.',[['Bao cao su, thuốc tránh thai hằng ngày.',.25],['Đặt vòng tránh thai, triệt sản nam hoặc nữ, tính ngày rụng trứng.',.25]]],
  ['Vì sao ở Việt Nam nghiêm cấm lựa chọn giới tính thai nhi?',[['Gây mất cân bằng giới tính khi sinh.',.25],['Dẫn đến nhiều hậu quả xã hội như thừa nam, thiếu nữ, bất bình đẳng giới.',.25]]]]]});
/* ---------------- Bài 28. Mối quan hệ giữa các quá trình sinh lí trong cơ thể sinh vật ---------------- */
KP(28,'p','NB','mối quan hệ giữa các quá trình sinh lí',[
  ['Cơ thể sinh vật là một hệ thống mở, luôn trao đổi chất với môi trường.','Cơ thể sinh vật là một hệ thống kín, không trao đổi chất với môi trường.','Trao đổi chất là điều kiện tồn tại.'],
  ['Cơ thể có khả năng tự điều chỉnh để giữ môi trường trong ổn định.','Cơ thể không có khả năng tự điều chỉnh khi môi trường thay đổi.','Ví dụ: điều hoà thân nhiệt, glucose máu.'],
  ['Các hệ cơ quan phối hợp hoạt động như một thể thống nhất.','Các hệ cơ quan hoạt động độc lập, không ảnh hưởng lẫn nhau.','Ví dụ: hệ hô hấp và hệ tuần hoàn.'],
  ['Ở thực vật, quang hợp cung cấp nguyên liệu cho hô hấp.','Ở thực vật, hô hấp cung cấp glucose cho quang hợp.','Glucose và O2 từ quang hợp được dùng trong hô hấp.'],
  ['Ở động vật, sự phối hợp giữa các hệ cơ quan nhờ điều hoà của thần kinh và hormone.','Ở động vật, sự phối hợp giữa các hệ cơ quan không cần điều hoà.','Hệ thần kinh và hệ nội tiết điều hoà hoạt động cơ thể.'],
  ['Một cơ quan bị bệnh có thể ảnh hưởng đến các cơ quan khác.','Một cơ quan bị bệnh không ảnh hưởng đến các cơ quan khác.','Ví dụ: suy thận gây tăng huyết áp, thiếu máu.']]);
BG(28,'b',['TH','VD'],{a:'Trong cơ thể người, # có vai trò',b:'Trong cơ thể người, hệ cơ quan nào có vai trò #?',c:'sự phối hợp giữa các hệ cơ quan',p:'Vai trò của # là @'},[
  ['hệ hô hấp','lấy O2 cung cấp cho máu và thải CO2'],['hệ tiêu hoá','biến đổi thức ăn thành chất đơn giản và hấp thụ vào máu'],['hệ tuần hoàn','vận chuyển O2, chất dinh dưỡng, hormone đến tế bào'],['hệ bài tiết','lọc máu, thải urea, duy trì cân bằng nước và muối'],['hệ thần kinh và nội tiết','điều hoà, phối hợp hoạt động của các cơ quan']]);
CH(28,{
  q1:['VD',[
    ['Khi tập thể dục, nhịp tim và nhịp thở cùng tăng. Điều này cho thấy','hệ tuần hoàn và hệ hô hấp phối hợp đáp ứng nhu cầu O2 của cơ',['hai hệ cơ quan hoạt động độc lập','hệ tiêu hoá ngừng hoạt động hoàn toàn','cơ thể mất khả năng tự điều chỉnh'],'Tín hiệu thần kinh và hormone điều chỉnh cả hai hệ.'],
    ['Cây bị thiếu nước kéo dài thì quang hợp giảm chủ yếu vì','khí khổng đóng, CO2 vào lá ít',['rễ hút nhiều khoáng','hô hấp ngừng hoàn toàn','lá tăng diện tích'],'Trao đổi nước ảnh hưởng đến quang hợp.'],
    ['Người bị suy tim thường mệt mỏi, khó thở vì','máu lưu thông kém, tế bào thiếu O2',['phổi không có phế nang','thận thải quá nhiều nước','dạ dày không tiết dịch vị'],'Tuần hoàn kém ảnh hưởng đến hô hấp tế bào.'],
    ['Bón đủ phân đạm, kali giúp cây quang hợp tốt hơn. Đây là ví dụ về quan hệ giữa','dinh dưỡng khoáng và quang hợp',['hô hấp và sinh sản','cảm ứng và sinh sản','thoát hơi nước và hướng động'],'Nitrogen, magnesium là thành phần của diệp lục.']]],
  q2:['TH',[
    ['Ở thực vật, mối quan hệ giữa hô hấp và hấp thụ khoáng là','hô hấp cung cấp ATP cho hấp thụ khoáng chủ động',['hấp thụ khoáng cung cấp ATP cho hô hấp','hai quá trình không liên quan','hô hấp ức chế hấp thụ khoáng'],'Đất thoáng khí giúp rễ hô hấp tốt.'],
    ['Chuỗi quan hệ nào sau đây đúng ở động vật?','tiêu hoá cung cấp chất dinh dưỡng → tuần hoàn vận chuyển → tế bào sử dụng → bài tiết thải chất thừa',['bài tiết cung cấp chất dinh dưỡng → tiêu hoá vận chuyển','hô hấp cung cấp glucose → tiêu hoá thải CO2','tuần hoàn tạo ra thức ăn → hô hấp hấp thụ'],'Các hệ cơ quan liên kết thành một thể thống nhất.'],
    ['Khi nhiệt độ môi trường giảm, cơ thể người duy trì thân nhiệt nhờ','co mạch da, run cơ, tăng chuyển hoá',['dãn mạch da, ra mồ hôi','ngừng hô hấp tế bào','giảm nhịp tim về 0'],'Giảm toả nhiệt, tăng sinh nhiệt.']]],
  q3:['NB',[
    ['Cơ thể sinh vật được coi là hệ thống mở vì','luôn trao đổi vật chất, năng lượng với môi trường',['không bao giờ thay đổi','chỉ nhận mà không thải','không có tế bào'],'Trao đổi chất và năng lượng diễn ra suốt đời.'],
    ['Hệ cơ quan giúp liên kết trao đổi chất giữa các cơ quan trong cơ thể động vật là','hệ tuần hoàn',['hệ vận động','hệ sinh dục','da'],'Máu vận chuyển các chất đi khắp cơ thể.'],
    ['Ở thực vật, hệ thống liên kết hoạt động của rễ, thân, lá là','mạch dẫn (mạch gỗ, mạch rây)',['biểu bì','lông hút','khí khổng'],'Mạch dẫn vận chuyển nước, khoáng, chất hữu cơ.']]]});
DB(28,{d1:['VD',r=>{const a=r.int(68,74),b=a+r.int(48,60),c=r.int(14,16),d=c+r.int(12,16);return{d:`Số liệu của một học sinh trước và ngay sau khi chạy 800 m:${hinhBangS([['Chỉ số','Trước khi chạy','Ngay sau khi chạy'],['Nhịp tim (lần/phút)',a,b],['Nhịp thở (lần/phút)',c,d],['Thân nhiệt (°C)','36,8','37,6']])}`,i:[
  ['Nhịp tim và nhịp thở cùng tăng để cung cấp thêm O2 cho cơ.','Nhịp tim tăng còn nhịp thở giảm để tiết kiệm O2.',`Nhịp thở tăng từ ${c} lên ${d} lần/phút.`],
  ['Thân nhiệt tăng do cơ hoạt động sinh nhiều nhiệt.','Thân nhiệt tăng do cơ thể ngừng toả nhiệt hoàn toàn.','Một phần năng lượng chuyển hoá toả ra dưới dạng nhiệt.'],
  ['Cơ thể ra mồ hôi để đưa thân nhiệt trở lại bình thường.','Cơ thể co mạch da để đưa thân nhiệt trở lại bình thường.','Mồ hôi bay hơi làm toả nhiệt.'],
  ['Kết quả cho thấy các hệ cơ quan hoạt động phối hợp với nhau.','Kết quả cho thấy các hệ cơ quan hoạt động độc lập với nhau.','Tuần hoàn, hô hấp, da cùng thay đổi khi vận động.']]}}]});
HD(28,{h1:['TH','Vì sao nói quang hợp và trao đổi nước ở cây có quan hệ chặt chẽ?','Vì nước là nguyên liệu của quang hợp và ảnh hưởng đến đóng mở khí khổng.',['Vì quang hợp chỉ diễn ra ở rễ.','Vì nước ức chế quang hợp.','Vì quang hợp tạo ra chất khoáng.'],'Khí khổng mở thì CO2 vào lá và hơi nước thoát ra.'],
 h2:['VD','Người nhịn ăn kéo dài thường mệt mỏi, giảm sức đề kháng. Giải thích nào đúng?','Thiếu chất dinh dưỡng nên thiếu năng lượng và nguyên liệu tạo kháng thể.',['Hệ tiêu hoá hoạt động quá mạnh.','Máu có quá nhiều glucose.','Cơ thể không cần năng lượng.'],'Dinh dưỡng ảnh hưởng đến hoạt động của hệ miễn dịch.']});
BT(28,{n1:[['VD','VD'],r=>{const a=r.int(14,18)*5,v=r.pick([60,70,75]),k=r.pick([2,1.6]),b=lam(a*k,0),v2=v+r.pick([20,30]);return{d:`Lúc nghỉ, tim một người đập ${a} lần/phút, mỗi lần bơm ${v} mL máu. Khi chạy, tim đập ${so(b)} lần/phút, mỗi lần bơm ${v2} mL máu.`,h:'lượng máu tim bơm thêm mỗi phút khi chạy so với lúc nghỉ (làm tròn đến hàng phần mười)',a:lam((b*v2-a*v)/1000,1),u:'lít',w:[lam(b*v2/1000,1),lam(a*v/1000,1),lam((b-a)*v/1000,1)],s:`${so(b)} · ${v2} − ${a} · ${v} = ${so(b*v2-a*v)} mL ${ganS((b*v2-a*v)/1000,1)} lít.`}},'nlc']});
CTL(28,{t1:['VD','Cơ thể là một thể thống nhất, có khả năng tự điều chỉnh.',[
  ['Nêu một ví dụ về mối quan hệ giữa hai hệ cơ quan ở người.',[['Hệ hô hấp lấy O2, thải CO2 còn hệ tuần hoàn vận chuyển O2, CO2 giữa phổi và tế bào.',.25],['Hai hệ cùng tăng hoạt động khi vận động để đáp ứng nhu cầu của cơ thể.',.25]]],
  ['Ở cây trồng, nếu rễ bị tổn thương thì các quá trình sinh lí nào bị ảnh hưởng? Vì sao?',[['Hấp thụ nước, khoáng giảm nên thoát hơi nước, quang hợp giảm.',.25],['Quang hợp giảm làm thiếu nguyên liệu cho hô hấp, sinh trưởng, sinh sản.',.25]]]]]});
/* ---------------- Bài 29. Một số ngành nghề liên quan đến sinh học cơ thể ---------------- */
KP(29,'p','NB','một số ngành nghề liên quan đến sinh học cơ thể',[
  ['Bác sĩ cần kiến thức sinh học cơ thể người để chẩn đoán và điều trị bệnh.','Bác sĩ không cần kiến thức về sinh học cơ thể người.','Hiểu cấu tạo, chức năng cơ quan mới phát hiện được bất thường.'],
  ['Kĩ sư trồng trọt vận dụng hiểu biết về sinh lí thực vật để tăng năng suất cây trồng.','Kĩ sư trồng trọt chỉ cần hiểu biết về máy móc, không cần sinh lí thực vật.','Ví dụ: tưới nước, bón phân hợp lí.'],
  ['Bác sĩ thú y khám, chữa bệnh cho vật nuôi.','Bác sĩ thú y chuyên khám, chữa bệnh cho người.','Cần kiến thức về sinh lí, bệnh học động vật.'],
  ['Dược sĩ nghiên cứu, sản xuất, tư vấn sử dụng thuốc.','Dược sĩ phẫu thuật cho người bệnh.','Dược học liên quan đến tác động của thuốc lên cơ thể.'],
  ['Chuyên viên dinh dưỡng xây dựng khẩu phần ăn phù hợp với từng đối tượng.','Chuyên viên dinh dưỡng thiết kế công trình xây dựng.','Cần kiến thức về tiêu hoá và chuyển hoá.'],
  ['Huấn luyện viên thể thao vận dụng kiến thức về hô hấp, tuần hoàn, vận động.','Huấn luyện viên thể thao không cần hiểu biết về cơ thể người.','Giúp luyện tập đúng cách, tránh chấn thương.']]);
BG(29,'b',['NB','TH'],{a:'Người làm nghề # cần vận dụng nhiều kiến thức về',b:'Người làm nghề nào sau đây cần vận dụng nhiều kiến thức về #?',c:'kiến thức sinh học trong các ngành nghề',p:'Người làm nghề # cần kiến thức về @'},[
  ['kĩ sư trồng trọt','trao đổi nước, khoáng, quang hợp ở thực vật'],['bác sĩ thú y','sinh lí và bệnh ở vật nuôi'],['chuyên viên dinh dưỡng','tiêu hoá, nhu cầu chất dinh dưỡng của cơ thể người'],['bác sĩ tim mạch','cấu tạo và hoạt động của hệ tuần hoàn ở người'],['kĩ sư nuôi trồng thuỷ sản','sinh trưởng, sinh sản của cá, tôm']]);
CH(29,{
  q1:['TH',[
    ['Công việc nào sau đây thuộc ngành Trồng trọt?','chọn tạo giống lúa chịu hạn',['tiêm phòng cho đàn lợn','điều chế thuốc hạ sốt','phẫu thuật tim'],'Trồng trọt nghiên cứu, sản xuất cây trồng.'],
    ['Người tư vấn chế độ ăn cho bệnh nhân đái tháo đường làm việc trong lĩnh vực','dinh dưỡng',['lâm nghiệp','thuỷ sản','xây dựng'],'Khẩu phần phải kiểm soát lượng carbohydrate.'],
    ['Kĩ thuật viên thụ tinh nhân tạo cho bò sữa cần hiểu rõ','chu kì sinh sản của bò',['quang chu kì của cây','quá trình thoát hơi nước','sự nảy mầm của hạt'],'Phối giống đúng thời điểm rụng trứng.']]],
  q2:['VD',[
    ['Một học sinh yêu thích động vật, muốn chữa bệnh cho vật nuôi. Ngành học phù hợp là','thú y',['dược học','lâm nghiệp','công nghệ thông tin'],'Bác sĩ thú y khám và chữa bệnh cho động vật.'],
    ['Để phục hồi rừng bị suy thoái, cần đội ngũ chuyên môn thuộc ngành','lâm nghiệp',['y học','dinh dưỡng','thuỷ sản'],'Lâm nghiệp trồng, chăm sóc, bảo vệ rừng.'],
    ['Khi định hướng nghề nghiệp, học sinh cần xem xét','năng lực, sở thích của bản thân và nhu cầu xã hội',['chỉ mức lương của nghề','chỉ ý kiến của bạn bè','chỉ khoảng cách từ nhà đến trường'],'Cân nhắc nhiều yếu tố để chọn nghề phù hợp.']]],
  q3:['NB',[
    ['Nghề nào sau đây liên quan trực tiếp đến sinh học cơ thể người?','điều dưỡng',['thợ hàn','lập trình viên','kế toán'],'Điều dưỡng chăm sóc người bệnh.'],
    ['Ngành nào sau đây nghiên cứu về thuốc?','dược học',['thú y','lâm nghiệp','trồng trọt'],'Dược học nghiên cứu, bào chế, kiểm nghiệm thuốc.'],
    ['Ngành nào sau đây nghiên cứu nuôi cá, tôm?','thuỷ sản',['lâm nghiệp','trồng trọt','dược học'],'Thuỷ sản gồm nuôi trồng, khai thác, chế biến.']]]});
PL(29,'l',['NB','TH'],{n:'Nghề',p:'liên quan trực tiếp đến sinh học cơ thể',g:'Các nghề y, dược, trồng trọt, chăn nuôi, thú y, lâm nghiệp, thuỷ sản'},['bác sĩ đa khoa','kĩ sư trồng trọt','bác sĩ thú y','dược sĩ','kĩ sư chăn nuôi'],['thợ hàn','lập trình viên','kế toán','phi công','kiến trúc sư']);
HD(29,{h1:['TH','Vì sao người làm vườn cần hiểu quang chu kì của cây?','Để điều khiển cây ra hoa đúng thời điểm mong muốn.',['Để chữa bệnh cho người.','Để tính nhịp tim của cây.','Để cây ngừng hô hấp.'],'Ví dụ: thắp đèn cho thanh long, cúc.'],
 h2:['VD','Một trang trại muốn tăng tỉ lệ sống của lợn con. Người phù hợp nhất để tư vấn là ai?','Bác sĩ thú y hoặc kĩ sư chăn nuôi.',['Kĩ sư lâm nghiệp.','Dược sĩ ở nhà thuốc.','Huấn luyện viên thể thao.'],'Họ có kiến thức về dinh dưỡng, phòng bệnh cho vật nuôi.']});
DT(29,{d1:['TH','Một xã vùng cao dự định phát triển nghề trồng cây dược liệu dưới tán rừng kết hợp chăn nuôi dê.',[
  ['Dự án cần người có chuyên môn về trồng trọt và lâm nghiệp.','Dự án không cần người có chuyên môn về sinh học.','Cần chọn cây dược liệu ưa bóng, bảo vệ rừng.'],
  ['Bác sĩ thú y giúp phòng và chữa bệnh cho đàn dê.','Bác sĩ thú y phụ trách bào chế thuốc cho người.','Thú y chăm sóc sức khoẻ vật nuôi.'],
  ['Cây dược liệu trồng dưới tán rừng nên là cây ưa bóng.','Cây dược liệu trồng dưới tán rừng nên là cây ưa sáng mạnh.','Dưới tán rừng ánh sáng yếu.'],
  ['Dược sĩ có thể tham gia kiểm tra chất lượng dược liệu.','Dược sĩ có thể tham gia đỡ đẻ cho dê.','Dược sĩ có chuyên môn về hoạt chất làm thuốc.']]],
 d2:['VD','Trong giờ hướng nghiệp, bốn bạn nêu lí do chọn nghề: An thích chăm sóc người bệnh; Bình thích nghiên cứu giống cây mới; Chi thích pha chế thuốc; Dũng thích nuôi cá.',[
  ['An phù hợp với nghề điều dưỡng hoặc bác sĩ.','An phù hợp nhất với nghề kĩ sư lâm nghiệp.','Nghề y chăm sóc sức khoẻ con người.'],
  ['Bình cần học tốt kiến thức về di truyền và sinh lí thực vật.','Bình không cần kiến thức sinh học.','Chọn tạo giống dựa trên di truyền, sinh lí thực vật.'],
  ['Chi phù hợp với ngành dược.','Chi phù hợp với ngành thú y nhất.','Dược sĩ nghiên cứu, bào chế thuốc.'],
  ['Dũng có thể theo học ngành thuỷ sản.','Dũng có thể theo học ngành trồng trọt để nuôi cá.','Ngành thuỷ sản đào tạo về nuôi trồng cá, tôm.']]]});
CTL(29,{t1:['TH','Sinh học cơ thể là cơ sở của nhiều ngành nghề.',[
  ['Kể tên bốn ngành nghề có liên quan đến sinh học cơ thể.',[['Y học, dược học.',.25],['Trồng trọt, chăn nuôi – thú y (hoặc lâm nghiệp, thuỷ sản).',.25]]],
  ['Chọn một nghề và nêu kiến thức sinh học cơ thể cần có.',[['Nêu đúng tên nghề, ví dụ kĩ sư trồng trọt.',.25],['Nêu kiến thức phù hợp: trao đổi nước, khoáng, quang hợp, hormone thực vật để tăng năng suất.',.25]]]]]});
}
