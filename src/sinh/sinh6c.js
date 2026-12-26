/* ================================================================
   Khoa học tự nhiên 6 (phần Sinh học) – Chương VII Đa dạng thế giới sống, Bài 34 – 39 (thực vật, động vật, đa dạng sinh học), SGK Kết nối tri thức
   ================================================================ */
LY_G=6;
{
/* ---------------- Bài 34. Thực vật ---------------- */
KP(34,'tv','NB','các nhóm thực vật',[
  ['Rêu là thực vật không có mạch dẫn.','Rêu là thực vật có mạch dẫn phát triển.','Rêu chưa có mạch dẫn và chưa có rễ chính thức.'],
  ['Dương xỉ có mạch dẫn, sinh sản bằng bào tử.','Dương xỉ sinh sản bằng hạt nằm trong quả.','Túi bào tử nằm ở mặt dưới của lá già.'],
  ['Thực vật Hạt trần có hạt nằm trên lá noãn hở.','Thực vật Hạt trần có hạt nằm trong quả.','Cây thông có nón, không có hoa, quả.'],
  ['Thực vật Hạt kín có hoa, quả; hạt được bao bọc trong quả.','Thực vật Hạt kín không có hoa.','Đây là nhóm thực vật đa dạng nhất.'],
  ['Rêu thường mọc ở nơi ẩm ướt, ít ánh sáng.','Rêu thường mọc ở nơi khô hạn, nắng gắt.','Rêu chưa có mạch dẫn, chưa có rễ thật nên cần môi trường ẩm.'],
  ['Hạt kín là nhóm thực vật có số lượng loài nhiều nhất.','Hạt trần là nhóm thực vật có số lượng loài nhiều nhất.','Hạt kín thích nghi với nhiều môi trường sống.'],
  ['Thực vật quang hợp, góp phần cân bằng khí oxygen và carbon dioxide trong không khí.','Thực vật chỉ lấy oxygen và làm tăng khí carbon dioxide trong không khí.','Khi quang hợp, cây hấp thụ carbon dioxide và thải oxygen.']]);
BG(34,'nh',['NB','TH'],{a:'# thuộc nhóm thực vật nào sau đây?',b:'Cây nào sau đây thuộc nhóm #?',c:'các nhóm thực vật',p:'# thuộc nhóm @'},[
  ['Cây rêu tường','Rêu'],['Cây bèo ong','Dương xỉ'],['Cây thông','Hạt trần'],['Cây cam','Hạt kín']]);
PL(34,'hk',['NB','TH'],{n:'Cây',p:'thuộc nhóm Hạt kín',g:'Thực vật Hạt kín có hoa, quả, hạt nằm trong quả'},['cây lúa','cây bưởi','cây hoa hồng','cây đậu xanh','cây xoài'],['cây thông','cây vạn tuế','cây dương xỉ','cây rêu','cây lông culi','cây pơ mu']);
CH(34,{
  dd:['TH',[
    ['Đặc điểm nào sau đây giúp phân biệt thực vật Hạt kín với thực vật Hạt trần?','có hoa và hạt nằm trong quả',['có mạch dẫn','có rễ, thân, lá','sinh sản bằng hạt'],'Cả hai nhóm đều có mạch dẫn và hạt, nhưng chỉ Hạt kín có hoa, quả.'],
    ['Đặc điểm nào sau đây giúp phân biệt dương xỉ với rêu?','có mạch dẫn, có rễ thật',['sinh sản bằng bào tử','có màu xanh','sống nơi ẩm'],'Cả hai đều sinh sản bằng bào tử, sống nơi ẩm nhưng rêu chưa có mạch dẫn.'],
    ['Rêu có kích thước nhỏ, chỉ cao khoảng 1 – 2 cm, chủ yếu vì','chưa có mạch dẫn để vận chuyển nước và chất dinh dưỡng đi xa',['sống ở nơi quá nhiều nắng','không có diệp lục','có quá nhiều hoa, quả'],'Thiếu mạch dẫn nên rêu không thể cao lớn.'],
    ['Trồng nhiều cây xanh ở đồi trọc có tác dụng','hạn chế xói mòn, sạt lở đất',['làm đất trôi nhanh hơn','làm giảm lượng nước ngầm','tăng nhiệt độ không khí'],'Rễ cây giữ đất, tán lá cản bớt sức nước mưa.']]],
  dt:['VD',[
    ['Một cây có rễ, thân, lá thật, có mạch dẫn, mặt dưới lá già có các túi bào tử. Cây này thuộc nhóm','Dương xỉ',['Rêu','Hạt trần','Hạt kín'],'Có mạch dẫn và sinh sản bằng bào tử là Dương xỉ.'],
    ['Một cây thân gỗ, lá hình kim, có nón đực và nón cái, không có hoa. Cây này thuộc nhóm','Hạt trần',['Hạt kín','Dương xỉ','Rêu'],'Có nón, hạt nằm trên lá noãn hở là Hạt trần.'],
    ['Một cây nhỏ mọc thành thảm ở chân tường ẩm, chưa có mạch dẫn. Cây này thuộc nhóm','Rêu',['Dương xỉ','Hạt trần','Hạt kín'],'Không có mạch dẫn là Rêu.']]]
});
BT(34,{pt:['VD',r=>{const [t,n]=r.pick([['Hạt kín',10300],['Dương xỉ',691],['Rêu',481],['Hạt trần',69]]),T=11541,a=lam(n/T*100,1);return{d:`Theo số liệu trong sách giáo khoa, Việt Nam có 481 loài Rêu, 691 loài Dương xỉ, 69 loài Hạt trần và 10 300 loài Hạt kín.`,h:`tỉ lệ phần trăm số loài ${t} trong tổng số loài thực vật kể trên`,a:n/T*100,u:'%',tr:1,w:[lam(100-a,1),lam(a*2,1),lam(a/2,1)],s:`Tổng: 481 + 691 + 69 + 10 300 = 11 541 loài. Tỉ lệ: ${so(n)} : 11 541 · 100% ≈ ${so(a)}%.`}}]});
DT(34,{rung:['VD','Ở một vùng đồi, rừng bị chặt phá để lấy gỗ. Vài năm sau, vùng này hay bị lũ quét, đất bạc màu và nhiều loài chim không còn xuất hiện.',[
  ['Mất rừng làm đất dễ bị xói mòn khi mưa lớn.','Mất rừng làm đất được giữ chắc hơn khi mưa lớn.','Không còn rễ cây giữ đất, tán lá cản mưa.'],
  ['Rừng là nơi ở và nơi cung cấp thức ăn cho nhiều loài động vật.','Rừng không liên quan gì đến đời sống của các loài chim.','Mất rừng, chim mất nơi ở và thức ăn.'],
  ['Mất rừng làm giảm lượng khí carbon dioxide được cây hấp thụ.','Mất rừng làm tăng lượng khí carbon dioxide được cây hấp thụ.','Cây hấp thụ carbon dioxide khi quang hợp.'],
  ['Trồng lại rừng là biện pháp khắc phục lâu dài.','Chặt nốt số cây còn lại là biện pháp khắc phục lâu dài.','Trồng rừng giúp giữ đất, giữ nước, khôi phục nơi ở của động vật.']]]});
CTL(34,{vt:['TH','Thực vật có vai trò rất quan trọng đối với môi trường và con người.',[
  ['Nêu hai vai trò của thực vật đối với môi trường.',[['Điều hoà khí hậu, cân bằng khí oxygen và carbon dioxide.',.25],['Chống xói mòn, sạt lở đất, bảo vệ nguồn nước ngầm.',.25]]],
  ['Nêu hai việc học sinh có thể làm để bảo vệ và phát triển cây xanh.',[['Trồng và chăm sóc cây ở trường, ở nhà.',.25],['Không bẻ cành, hái hoa; tuyên truyền không chặt phá rừng.',.25]]]]],
  nhom:['VD','Cho các cây: rêu tường, dương xỉ, thông, lúa.',[
  ['Xếp các cây trên vào nhóm thực vật tương ứng.',[['Rêu tường: Rêu; dương xỉ: Dương xỉ.',.25],['Thông: Hạt trần; lúa: Hạt kín.',.25]]],
  ['Vì sao Hạt kín là nhóm thực vật đa dạng và phân bố rộng nhất?',[['Có rễ, thân, lá phát triển đa dạng, có mạch dẫn hoàn thiện.',.25],['Có hoa, quả; hạt nằm trong quả nên được bảo vệ tốt và dễ phát tán.',.25]]]]]});
/* ---------------- Bài 35. Thực hành: Quan sát và phân biệt một số nhóm thực vật ---------------- */
KP(35,'th','TH','thực hành quan sát các nhóm thực vật',[
  ['Dùng kính lúp để quan sát túi bào tử ở mặt dưới lá dương xỉ.','Dùng kính lúp để tìm hoa của cây dương xỉ.','Dương xỉ không có hoa, sinh sản bằng bào tử.'],
  ['Nón thông chín có các hạt nằm lộ trên vảy.','Nón thông là quả có thịt chứa hạt bên trong.','Thông là thực vật Hạt trần nên không có quả.'],
  ['Có thể nhận biết thực vật Hạt kín nhờ quan sát thấy hoa hoặc quả.','Có thể nhận biết thực vật Hạt kín nhờ quan sát thấy nón.','Nón là cơ quan sinh sản của Hạt trần.'],
  ['Lá non của cây dương xỉ thường cuộn tròn ở đầu.','Lá non của cây dương xỉ có hình kim cứng.','Đây là đặc điểm dễ nhận biết dương xỉ.'],
  ['Rễ của rêu là rễ giả.','Rễ của rêu là rễ cọc rất phát triển.','Rêu chưa có rễ chính thức.']]);
HD(35,{bt:['NB','Quan sát mặt dưới lá già của cây dương xỉ thấy nhiều chấm nhỏ màu nâu. Các chấm này là','các ổ túi bào tử.',['các hạt.','trứng côn trùng.','các hoa nhỏ.'],'Dương xỉ sinh sản bằng bào tử.']});
/* ---------------- Bài 36. Động vật ---------------- */
KP(36,'dv','NB','động vật',[
  ['Động vật là sinh vật đa bào, nhân thực, sống dị dưỡng.','Động vật là sinh vật tự dưỡng, có khả năng quang hợp.','Động vật lấy thức ăn từ sinh vật khác.'],
  ['Đa số động vật có khả năng di chuyển.','Mọi động vật đều sống cố định một chỗ.','Đây là một đặc điểm khác với thực vật.'],
  ['Động vật được chia thành hai nhóm: động vật không xương sống và động vật có xương sống.','Động vật được chia thành hai nhóm: động vật có hoa và động vật không có hoa.','Dựa vào việc có hay không có xương sống.'],
  ['Phần lớn các loài động vật thuộc nhóm không xương sống.','Phần lớn các loài động vật thuộc nhóm có xương sống.','Khoảng 95% số loài động vật là động vật không xương sống.'],
  ['Cơ thể chân khớp có bộ xương ngoài bằng kitin.','Cơ thể chân khớp có bộ xương trong bằng xương.','Tôm, cua, châu chấu, nhện thuộc nhóm Chân khớp.'],
  ['Lưỡng cư có đời sống vừa ở nước vừa ở cạn.','Lưỡng cư chỉ sống ở biển sâu.','Ếch, cóc sống trên cạn nhưng đẻ trứng dưới nước.'],
  ['Thú có lông mao bao phủ và nuôi con bằng sữa mẹ.','Thú có lông vũ và đẻ trứng có vỏ đá vôi.','Lông vũ, trứng có vỏ đá vôi là đặc điểm của chim.']]);
BG(36,'nh',['NB','TH'],{a:'# thuộc nhóm động vật nào sau đây?',b:'Động vật nào sau đây thuộc nhóm #?',c:'các nhóm động vật',p:'# thuộc nhóm @'},[
  ['Con sứa','Ruột khoang'],['Con giun đất','Giun đốt'],['Con ốc sên','Thân mềm'],['Con châu chấu','Chân khớp'],['Con ếch đồng','Lưỡng cư'],['Con cá sấu','Bò sát'],['Con dơi','Thú (Động vật có vú)'],['Con chim cánh cụt','Chim']]);
PL(36,'xs',['NB','TH'],{n:'Động vật',p:'là động vật không xương sống',kp:'là động vật có xương sống',g:'Ruột khoang, giun, thân mềm, chân khớp là động vật không xương sống'},['giun đất','châu chấu','mực','tôm sông','sứa','nhện'],['cá chép','ếch đồng','thằn lằn','bồ câu','cá heo','rắn hổ mang']);
CH(36,{
  dd:['TH',[
    ['Cá heo sống ở biển nhưng được xếp vào nhóm Thú vì','cá heo thở bằng phổi, đẻ con và nuôi con bằng sữa',['cá heo có vây','cá heo bơi rất nhanh','cá heo sống dưới nước'],'Phân loại dựa vào đặc điểm cơ thể, không chỉ dựa vào môi trường sống.'],
    ['Dơi biết bay nhưng không thuộc nhóm Chim vì dơi','có lông mao, đẻ con và nuôi con bằng sữa',['có kích thước nhỏ','hoạt động về đêm','ăn côn trùng'],'Dơi là thú.'],
    ['Đặc điểm nào sau đây phân biệt động vật có xương sống với động vật không xương sống?','có xương sống nằm dọc lưng',['có khả năng di chuyển','sống dị dưỡng','có cấu tạo đa bào'],'Tên gọi hai nhóm dựa vào đặc điểm này.'],
    ['Đặc điểm nào sau đây có ở mọi loài chim?','có lông vũ, đẻ trứng',['biết bay','ăn hạt','sống trên cây'],'Đà điểu, chim cánh cụt không biết bay nhưng vẫn là chim.']]],
  dh:['VD',[
    ['Một động vật có da khô phủ vảy sừng, thở bằng phổi, đẻ trứng trên cạn. Động vật này thuộc nhóm','Bò sát',['Cá','Lưỡng cư','Thú'],'Ví dụ: thằn lằn, rắn, rùa.'],
    ['Một động vật có da trần, ẩm ướt, hô hấp bằng da và phổi, nòng nọc sống dưới nước. Động vật này thuộc nhóm','Lưỡng cư',['Bò sát','Cá','Chim'],'Ví dụ: ếch, cóc.'],
    ['Một động vật có cơ thể mềm, không phân đốt, có vỏ đá vôi bao ngoài. Động vật này thuộc nhóm','Thân mềm',['Chân khớp','Giun đốt','Ruột khoang'],'Ví dụ: trai, ốc.'],
    ['Một động vật có phần phụ phân đốt, khớp động với nhau, có bộ xương ngoài. Động vật này thuộc nhóm','Chân khớp',['Thân mềm','Giun tròn','Ruột khoang'],'Ví dụ: tôm, nhện, châu chấu.']]]
});
DT(36,{tn:['VD','Bạn Mai quan sát ở vườn nhà và ghi lại: 5 con giun đất, 12 con kiến, 3 con chim sâu, 1 con thằn lằn, 2 con ốc sên, 1 con cóc.',[
  ['Có ba loài thuộc động vật có xương sống.','Có bốn loài thuộc động vật có xương sống.','Đó là chim sâu, thằn lằn, cóc.'],
  ['Kiến thuộc nhóm Chân khớp.','Kiến thuộc nhóm Thân mềm.','Kiến có chân phân đốt, là côn trùng.'],
  ['Giun đất có lợi vì làm đất tơi xốp.','Giun đất có hại vì làm đất cứng lại.','Giun đất đào hang giúp đất thoáng khí.'],
  ['Cóc giúp tiêu diệt côn trùng gây hại.','Cóc là vật truyền bệnh sốt rét.','Thức ăn của cóc là sâu bọ.'],
  ['Trong vườn, kiến có số cá thể nhiều nhất trong các loài ghi lại.','Trong vườn, giun đất có số cá thể nhiều nhất trong các loài ghi lại.','Có 12 con kiến, nhiều hơn các loài khác.']]]});
CTL(36,{vt:['TH','Động vật có quan hệ mật thiết với đời sống con người.',[
  ['Nêu hai lợi ích của động vật đối với con người, mỗi lợi ích cho một ví dụ.',[['Cung cấp thực phẩm: lợn, gà, cá…',.25],['Cung cấp nguyên liệu, sức kéo, canh gác, làm cảnh, thí nghiệm: tằm, trâu, chó…',.25]]],
  ['Nêu hai tác hại của động vật, mỗi tác hại cho một ví dụ.',[['Truyền bệnh cho người: muỗi truyền bệnh sốt rét, chuột truyền bệnh dịch hạch…',.25],['Phá hoại mùa màng: ốc bươu vàng, châu chấu, sâu…',.25]]]]],
  pn:['VD','Cho các động vật: thuỷ tức, tôm, cá chép, ếch, rắn, bồ câu, cá voi, mực.',[
  ['Xếp các động vật trên vào hai nhóm: không xương sống và có xương sống.',[['Không xương sống: thuỷ tức, tôm, mực.',.25],['Có xương sống: cá chép, ếch, rắn, bồ câu, cá voi.',.25]]],
  ['Vì sao cá voi không được xếp vào nhóm Cá?',[['Cá voi thở bằng phổi, đẻ con và nuôi con bằng sữa.',.25],['Đó là các đặc điểm của Thú, trong khi cá thở bằng mang và phần lớn đẻ trứng.',.25]]]]]});
/* ---------------- Bài 37. Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên ---------------- */
KP(37,'th','TH','quan sát động vật ngoài thiên nhiên',[
  ['Khi quan sát động vật ngoài thiên nhiên cần giữ yên lặng, không làm chúng hoảng sợ.','Khi quan sát động vật ngoài thiên nhiên cần gây tiếng động lớn.','Tiếng động làm động vật bỏ chạy.'],
  ['Có thể dùng ống nhòm để quan sát chim ở xa.','Có thể dùng kính lúp để quan sát chim ở xa.','Kính lúp dùng để quan sát vật nhỏ ở gần.'],
  ['Sau khi quan sát xong cần thả động vật về nơi sống của chúng.','Sau khi quan sát xong nên bắt hết động vật đem về nhà.','Cần bảo vệ động vật và môi trường.'],
  ['Cần ghi lại tên, môi trường sống, đặc điểm của động vật quan sát được.','Không cần ghi chép gì khi quan sát động vật.','Ghi chép giúp làm báo cáo và phân loại.'],
  ['Không dùng tay trực tiếp bắt các động vật lạ, có thể có độc.','Nên dùng tay bắt thử mọi động vật lạ.','Một số động vật như rắn, rết, sâu róm có thể gây nguy hiểm.']]);
HD(37,{dc:['NB','Dụng cụ nào sau đây thường dùng để bắt và quan sát bướm, chuồn chuồn?','Vợt bắt côn trùng.',['Kính hiển vi điện tử.','Nhiệt kế.','Bình chia độ.'],'Vợt giúp bắt côn trùng bay mà ít làm chúng bị thương.']});
/* ---------------- Bài 38. Đa dạng sinh học ---------------- */
KP(38,'dd','NB','đa dạng sinh học',[
  ['Đa dạng sinh học được biểu thị rõ nhất ở số lượng loài sinh vật.','Đa dạng sinh học được biểu thị rõ nhất ở kích thước của sinh vật.','Ngoài ra còn thể hiện ở số lượng cá thể trong loài và môi trường sống.'],
  ['Rừng mưa nhiệt đới có độ đa dạng sinh học cao.','Hoang mạc có độ đa dạng sinh học cao hơn rừng mưa nhiệt đới.','Điều kiện sống ở hoang mạc khắc nghiệt nên ít loài.'],
  ['Việt Nam là một trong những nước có độ đa dạng sinh học cao.','Việt Nam có độ đa dạng sinh học rất thấp vì khí hậu nóng.','Khí hậu nhiệt đới ẩm, địa hình đa dạng tạo nhiều môi trường sống.'],
  ['Phá rừng, săn bắt động vật hoang dã làm suy giảm đa dạng sinh học.','Phá rừng, săn bắt động vật hoang dã làm tăng đa dạng sinh học.','Đây là các hoạt động làm mất nơi ở và giảm số lượng loài.'],
  ['Xây dựng vườn quốc gia, khu bảo tồn thiên nhiên giúp bảo vệ đa dạng sinh học.','Xây dựng vườn quốc gia, khu bảo tồn thiên nhiên làm giảm đa dạng sinh học.','Các khu này bảo vệ nơi sống và các loài quý hiếm.'],
  ['Đa dạng sinh học cung cấp lương thực, dược liệu, nguyên liệu cho con người.','Đa dạng sinh học không đem lại lợi ích gì cho con người.','Đa dạng sinh học còn giúp cân bằng tự nhiên.']]);
PL(38,'bv',['NB','TH'],{n:'Việc làm',p:'góp phần bảo vệ đa dạng sinh học',kp:'làm suy giảm đa dạng sinh học',g:'Bảo vệ môi trường sống và không khai thác quá mức giúp giữ gìn đa dạng sinh học'},['trồng cây gây rừng','xây dựng khu bảo tồn thiên nhiên','tuyên truyền không mua bán động vật hoang dã','xử lí rác thải, nước thải trước khi thải ra môi trường'],['đốt rừng làm nương rẫy','đánh bắt cá bằng thuốc nổ','săn bắt động vật quý hiếm','xả nước thải chưa xử lí ra sông','khai thác gỗ bừa bãi']);
CH(38,{
  mt:['TH',[
    ['Vì sao ở hoang mạc có ít loài sinh vật sinh sống?','khí hậu khô, nóng, thiếu nước',['có quá nhiều thức ăn','có mưa nhiều quanh năm','có rừng rậm che phủ'],'Điều kiện sống khắc nghiệt, chỉ một số loài thích nghi được.'],
    ['Lạc đà sống được ở hoang mạc nhờ đặc điểm nào sau đây?','có bướu dự trữ mỡ, chịu khát tốt',['có lông dày màu trắng','có màng bơi ở chân','có mang để thở'],'Đặc điểm này giúp lạc đà thích nghi với môi trường khô nóng.'],
    ['Khi một loài sinh vật trong tự nhiên bị tuyệt chủng thì','các loài có quan hệ với loài đó cũng có thể bị ảnh hưởng',['không ảnh hưởng gì đến các loài khác','mọi loài khác đều tăng số lượng','đa dạng sinh học tăng lên'],'Các loài trong tự nhiên có quan hệ mật thiết, đặc biệt là quan hệ về thức ăn.']]]
});
DT(38,{sl:['VD','Số lượng cá thể của một loài chim ở khu rừng A qua các năm: năm 2010 có 500 con, năm 2015 có 320 con, năm 2020 có 150 con. Trong thời gian này, diện tích rừng bị thu hẹp và nạn săn bắt chim tăng.',[
  ['Từ 2010 đến 2020, số lượng loài chim này giảm 350 con.','Từ 2010 đến 2020, số lượng loài chim này giảm 150 con.','500 − 150 = 350.'],
  ['Mất rừng là một nguyên nhân làm loài chim này giảm số lượng.','Mất rừng giúp loài chim này sinh sản nhiều hơn.','Rừng là nơi ở, nơi kiếm ăn của chim.'],
  ['Nếu tình trạng này tiếp diễn, loài chim này có thể biến mất khỏi khu rừng.','Nếu tình trạng này tiếp diễn, số lượng chim chắc chắn sẽ tăng lên.','Số lượng giảm liên tục qua các năm.'],
  ['Cấm săn bắt và trồng lại rừng giúp bảo vệ loài chim này.','Nên bắt hết số chim còn lại để đem bán.','Bảo vệ nơi sống và không săn bắt là biện pháp cần thiết.']]]});
CTL(38,{bp:['VD','Đa dạng sinh học ở nhiều nơi trên thế giới và ở Việt Nam đang bị suy giảm.',[
  ['Nêu hai nguyên nhân do con người gây ra sự suy giảm đa dạng sinh học.',[['Phá rừng, khai thác tài nguyên quá mức, săn bắt động vật hoang dã.',.25],['Gây ô nhiễm môi trường, du nhập các loài ngoại lai xâm hại.',.25]]],
  ['Đề xuất hai biện pháp bảo vệ đa dạng sinh học.',[['Trồng và bảo vệ rừng, lập vườn quốc gia, khu bảo tồn; cấm săn bắt động vật quý hiếm.',.25],['Tuyên truyền, giáo dục ý thức bảo vệ môi trường; giảm ô nhiễm.',.25]]]]]});
/* ---------------- Bài 39. Tìm hiểu sinh vật ngoài thiên nhiên ---------------- */
KP(39,'th','TH','tìm hiểu sinh vật ngoài thiên nhiên',[
  ['Cần chuẩn bị giày, mũ, sổ ghi chép, kính lúp, máy ảnh trước khi đi tìm hiểu thiên nhiên.','Không cần chuẩn bị gì khi đi tìm hiểu thiên nhiên.','Chuẩn bị tốt giúp an toàn và thu được nhiều thông tin.'],
  ['Có thể phân loại các sinh vật quan sát được bằng khoá lưỡng phân.','Không có cách nào phân loại các sinh vật quan sát được.','Khoá lưỡng phân dựa vào các đặc điểm đối lập.'],
  ['Chụp ảnh là cách ghi lại sinh vật mà không làm hại chúng.','Nên hái hết hoa, bắt hết côn trùng gặp trên đường.','Cần giữ gìn thiên nhiên khi tìm hiểu.'],
  ['Cần đi theo nhóm và tuân theo hướng dẫn của giáo viên.','Nên tự tách nhóm để khám phá những nơi nguy hiểm.','Bảo đảm an toàn là yêu cầu đầu tiên.'],
  ['Thực vật cung cấp thức ăn, nơi ở cho nhiều động vật ngoài thiên nhiên.','Thực vật và động vật ngoài thiên nhiên không liên quan đến nhau.','Ví dụ: chim làm tổ trên cây, sâu ăn lá.']]);
HD(39,{rac:['NB','Sau buổi tìm hiểu thiên nhiên, học sinh cần làm gì với rác của nhóm mình?','Thu gom và bỏ đúng nơi quy định.',['Vứt xuống suối.','Để lại dưới gốc cây.','Đốt ngay trong rừng.'],'Giữ vệ sinh môi trường và phòng cháy rừng.']});
/* ---------------- Tự luận cho bài thực hành (để phạm vi một bài vẫn đủ loại câu) ---------------- */
CTL(35,{tl:['TH','Trong giờ thực hành, học sinh có các mẫu cây: rêu tường, dương xỉ, cành thông mang nón, cành đậu có hoa và quả.',[
  ['Xếp mỗi mẫu cây vào một nhóm thực vật.',[['Rêu tường: nhóm Rêu; dương xỉ: nhóm Dương xỉ.',.25],['Cành thông: nhóm Hạt trần; cành đậu: nhóm Hạt kín.',.25]]],
  ['Dựa vào đặc điểm nào để phân biệt cành thông với cành đậu?',[['Cành thông có nón, hạt nằm lộ trên lá noãn, không có hoa, quả.',.25],['Cành đậu có hoa, hạt nằm trong quả.',.25]]]]]});
CTL(37,{tl:['TH','Một lớp đi quan sát động vật ở công viên và ghi lại: chim sẻ, ếch, bướm, giun đất, cá chép.',[
  ['Xếp các động vật trên vào nhóm động vật không xương sống và nhóm động vật có xương sống.',[['Không xương sống: bướm, giun đất.',.25],['Có xương sống: chim sẻ, ếch, cá chép.',.25]]],
  ['Nêu hai việc cần làm để không ảnh hưởng đến động vật khi quan sát.',[['Giữ trật tự, quan sát từ xa bằng ống nhòm, chụp ảnh thay cho bắt giữ.',.25],['Thả động vật về đúng nơi sống sau khi quan sát, không phá nơi ở của chúng.',.25]]]]]});
CTL(39,{tl:['VD','Một nhóm học sinh tìm hiểu sinh vật ở vườn trường.',[
  ['Kể tên hai dụng cụ cần mang theo và nêu công dụng của mỗi dụng cụ.',[['Kính lúp: quan sát sinh vật nhỏ; máy ảnh: chụp lại hình ảnh sinh vật.',.25],['Sổ, bút: ghi chép kết quả quan sát (nêu được dụng cụ hợp lí khác vẫn cho điểm).',.25]]],
  ['Nêu hai vai trò của cây xanh đối với các động vật sống trong vườn trường.',[['Cung cấp thức ăn cho động vật.',.25],['Cung cấp nơi ở, nơi sinh sản và oxygen cho động vật.',.25]]]]]});
}
