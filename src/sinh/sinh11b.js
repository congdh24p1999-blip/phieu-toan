/* ================================================================
   Sinh học 11 – Chương 2 Cảm ứng (Bài 14 – 18), Chương 3 Sinh trưởng và phát triển (Bài 19 – 23), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=11;
{
/* ---------------- Bài 14. Khái quát về cảm ứng ở sinh vật ---------------- */
KP(14,'p','NB','khái quát về cảm ứng ở sinh vật',[
  ['Cảm ứng là sự tiếp nhận và phản ứng của sinh vật đối với thay đổi của môi trường.','Cảm ứng là sự tăng kích thước và khối lượng của sinh vật.','Đó là sinh trưởng.'],
  ['Cảm ứng giúp sinh vật thích nghi với môi trường sống.','Cảm ứng làm sinh vật kém thích nghi với môi trường sống.','Phản ứng kịp thời giúp sinh vật tồn tại.'],
  ['Ở động vật có hệ thần kinh, cảm ứng dựa trên phản xạ.','Ở thực vật, cảm ứng dựa trên phản xạ.','Phản xạ cần có hệ thần kinh.'],
  ['Cảm ứng ở động vật thường nhanh, dễ nhận thấy hơn ở thực vật.','Cảm ứng ở thực vật thường nhanh, dễ nhận thấy hơn ở động vật.','Thực vật phản ứng nhờ hormone, thay đổi sức trương nước.'],
  ['Cơ chế cảm ứng gồm thu nhận kích thích, dẫn truyền, xử lí thông tin và đáp ứng.','Cơ chế cảm ứng chỉ gồm một bước là đáp ứng.','Thông tin phải được tiếp nhận và xử lí trước khi đáp ứng.'],
  ['Mọi sinh vật đều có khả năng cảm ứng.','Chỉ động vật có hệ thần kinh mới có khả năng cảm ứng.','Vi khuẩn, thực vật, nấm đều có cảm ứng.']]);
BG(14,'b',['NB','TH'],{a:'Trong phản xạ rụt tay khi chạm vào vật nóng, bộ phận # là',b:'Trong phản xạ rụt tay khi chạm vào vật nóng, “#” đóng vai trò là bộ phận nào?',c:'các bộ phận tham gia cảm ứng ở động vật',p:'Trong phản xạ này, bộ phận # là @'},[
  ['tiếp nhận kích thích','thụ thể nhiệt ở da'],['dẫn truyền thông tin về trung ương','neuron cảm giác'],['xử lí thông tin','tuỷ sống'],['dẫn truyền thông tin đến cơ','neuron vận động'],['thực hiện đáp ứng','cơ ở cánh tay']]);
BG(14,'c',['TH','VD'],{a:'Khi # thì phản ứng của sinh vật là',b:'Phản ứng “#” là đáp ứng với kích thích nào sau đây?',c:'kích thích và phản ứng của sinh vật',p:'Khi #, phản ứng là @'},[
  ['ánh sáng chiếu từ một phía','ngọn cây hướng về phía nguồn sáng'],['nhiệt độ môi trường giảm mạnh','người run, nổi da gà'],['chạm vào lá cây trinh nữ','lá khép lại'],['chiếu ánh sáng mạnh vào mắt','đồng tử co lại']]);
CH(14,{
  q1:['TH',[
    ['Điểm khác nhau cơ bản giữa cảm ứng ở thực vật và động vật là','ở động vật có hệ thần kinh nên phản ứng nhanh, đa dạng',['thực vật không có cảm ứng','động vật chỉ phản ứng với ánh sáng','thực vật phản ứng bằng phản xạ'],'Cảm ứng ở thực vật thường chậm, liên quan đến hormone và sức trương nước.'],
    ['Phản ứng nào sau đây <b>không</b> phải là cảm ứng của sinh vật?','chiếc lá khô bay theo gió',['cây hướng về ánh sáng','trùng roi bơi đến nơi có ánh sáng','chó sủa khi nghe tiếng động lạ'],'Lá khô chuyển động do gió, không phải phản ứng của cơ thể sống.'],
    ['Trong cảm ứng ở thực vật, thông tin kích thích được truyền chủ yếu nhờ','hormone, các chất hoá học và dòng ion qua tế bào chất',['dây thần kinh','máu','dịch bạch huyết'],'Thực vật không có hệ thần kinh.']]],
  q2:['VD',[
    ['Khi trời nóng, cơ thể người đổ mồ hôi. Ý nghĩa của phản ứng này là','toả nhiệt, giữ thân nhiệt ổn định',['giữ nhiệt cho cơ thể','tăng lượng nước trong cơ thể','giảm hoạt động của tim'],'Mồ hôi bay hơi lấy đi nhiệt.'],
    ['Một người bị tổn thương dây thần kinh cảm giác ở tay. Khi chạm vào vật nóng, người đó','không cảm thấy nóng và không rụt tay ngay',['rụt tay nhanh hơn','cảm thấy nóng nhưng không cử động được','cảm thấy lạnh'],'Xung thần kinh không truyền được về trung ương.'],
    ['Trùng giày bơi tránh xa nơi có nồng độ muối cao. Đây là ví dụ về','cảm ứng ở sinh vật đơn bào',['phản xạ có điều kiện','hướng động','tập tính học được'],'Sinh vật đơn bào phản ứng bằng chuyển động của cơ thể.']]],
  q3:['NB',[
    ['Đơn vị thực hiện phản xạ ở động vật là','cung phản xạ',['nephron','phế nang','thylakoid'],'Cung phản xạ gồm 5 bộ phận.'],
    ['Ánh sáng, nhiệt độ, âm thanh tác động đến sinh vật được gọi là','kích thích',['đáp ứng','phản xạ','thụ thể'],'Kích thích gây ra phản ứng của sinh vật.'],
    ['Phản ứng của cơ thể trả lời kích thích thông qua hệ thần kinh gọi là','phản xạ',['ứng động','hướng động','sinh trưởng'],'Hướng động, ứng động là cảm ứng ở thực vật.']]]});
BT(14,{n1:[['VD','VD'],r=>{const v=r.pick([20,40,50,80,100]),t=r.pick([10,15,20,25]);return{d:`Xung thần kinh truyền từ ngón tay về tuỷ sống với tốc độ ${v} m/s, mất ${t} ms (1 giây = 1&nbsp;000 ms).`,h:'chiều dài đoạn dây thần kinh',a:v*t/1000*100,u:'cm',w:[v*t/100,v*t,v*t/1000*50],s:`${v} · ${so(t/1000)} = ${so(v*t/1000)} m = ${so(v*t/10)} cm.`}}]});
DT(14,{d1:['VD','Bốn hiện tượng: (1) cây đậu trồng trong hộp kín có một lỗ sáng thì ngọn cây vươn về phía lỗ; (2) người đang đi giẫm phải gai liền co chân lại; (3) hoa mười giờ nở vào buổi sáng; (4) thuỷ tức co toàn thân khi bị kim chọc.',[
  ['Cả bốn hiện tượng đều là cảm ứng.','Chỉ hiện tượng (2) là cảm ứng.','Đều là phản ứng của sinh vật trước kích thích.'],
  ['Hiện tượng (2) và (4) có sự tham gia của hệ thần kinh.','Hiện tượng (1) và (3) có sự tham gia của hệ thần kinh.','Người và thuỷ tức có hệ thần kinh, thực vật thì không.'],
  ['Phản ứng ở hiện tượng (2) nhanh và chính xác hơn ở hiện tượng (4).','Phản ứng ở hiện tượng (4) chính xác hơn ở hiện tượng (2).','Người có hệ thần kinh dạng ống, thuỷ tức có hệ thần kinh dạng lưới.'],
  ['Ở hiện tượng (1), kích thích là ánh sáng từ một phía.','Ở hiện tượng (1), kích thích là trọng lực.','Ngọn cây hướng về phía lỗ sáng.']]]});
CTL(14,{t1:['TH','Cảm ứng là một đặc trưng của sự sống.',[
  ['Nêu vai trò của cảm ứng đối với sinh vật và cho một ví dụ.',[['Giúp sinh vật phản ứng kịp thời với thay đổi của môi trường để tồn tại, phát triển.',.25],['Ví dụ: rễ cây mọc về phía có nước; người rụt tay khi chạm vật nóng.',.25]]],
  ['Nêu hai điểm khác nhau giữa cảm ứng ở thực vật và ở động vật.',[['Thực vật: phản ứng chậm, khó nhận thấy; nhờ hormone, sức trương nước.',.25],['Động vật có hệ thần kinh: phản ứng nhanh, dễ nhận thấy; nhờ phản xạ.',.25]]]]]});
/* ---------------- Bài 15. Cảm ứng ở thực vật ---------------- */
KP(15,'p','NB','cảm ứng ở thực vật',[
  ['Hướng động là phản ứng của cây trước kích thích đến từ một phía.','Hướng động là phản ứng của cây trước kích thích không có hướng xác định.','Kích thích không định hướng gây ra ứng động.'],
  ['Ngọn cây hướng sáng dương, rễ cây hướng sáng âm.','Ngọn cây hướng sáng âm, rễ cây hướng sáng dương.','Ngọn mọc về phía sáng, rễ tránh ánh sáng.'],
  ['Rễ cây hướng trọng lực dương, thân cây hướng trọng lực âm.','Rễ cây hướng trọng lực âm, thân cây hướng trọng lực dương.','Rễ mọc xuống, thân mọc lên.'],
  ['Auxin phân bố không đều ở hai phía của thân là nguyên nhân gây hướng sáng.','Diệp lục phân bố không đều ở hai phía của thân là nguyên nhân gây hướng sáng.','Phía tối có nhiều auxin hơn nên tế bào dãn dài nhanh hơn.'],
  ['Cây trinh nữ cụp lá khi va chạm là ứng động không sinh trưởng.','Cây trinh nữ cụp lá khi va chạm là ứng động sinh trưởng.','Do tế bào ở gốc cuống lá mất nước nhanh.'],
  ['Hoa bồ công anh nở khi có ánh sáng là ứng động sinh trưởng.','Hoa bồ công anh nở khi có ánh sáng là hướng sáng.','Ánh sáng tác động đều từ mọi phía, tốc độ sinh trưởng hai mặt cánh hoa khác nhau.'],
  ['Tua cuốn của cây bầu quấn quanh giàn là hướng tiếp xúc.','Tua cuốn của cây bầu quấn quanh giàn là hướng hoá.','Tế bào ở phía không tiếp xúc sinh trưởng nhanh hơn.']]);
BG(15,'b',['NB','TH'],{a:'Hiện tượng # là ví dụ về',b:'Hiện tượng nào sau đây là ví dụ về #?',c:'các kiểu hướng động',p:'Hiện tượng # là ví dụ về @'},[
  ['cây trồng bên cửa sổ có ngọn vươn ra ngoài','hướng sáng'],['rễ mọc về phía có phân bón','hướng hoá'],['rễ mọc lan về phía bờ ao','hướng nước'],['cây đổ nằm ngang có ngọn cong lên','hướng trọng lực'],['thân cây đậu cô ve leo quanh cọc','hướng tiếp xúc']]);
PL(15,'l',['TH','TH'],{n:'Hiện tượng',p:'là ứng động',kp:'là hướng động',g:'Hướng động: kích thích từ một phía; ứng động: kích thích không định hướng'},['lá trinh nữ cụp khi chạm vào','hoa mười giờ nở vào buổi sáng','lá cây me khép lại vào ban đêm','khí khổng đóng, mở','cây bắt ruồi khép lá bắt mồi'],['ngọn cây mọc về phía cửa sổ','rễ cây mọc tránh hoá chất độc','thân cây bí leo giàn nhờ tua cuốn','rễ cây mọc về phía có nước','thân cây mọc ngược chiều trọng lực']);
CH(15,{
  q1:['VD',[
    ['Để bộ rễ cây ăn quả phát triển rộng, nên bón phân','quanh gốc theo hình chiếu của tán lá',['sát ngay gốc cây','chỉ ở một phía của gốc','lên lá già'],'Rễ hướng hoá dương, mọc lan ra nơi có phân.'],
    ['Đặt một chậu cây nằm ngang trong phòng tối, sau vài ngày','thân cong lên, rễ cong xuống',['thân cong xuống, rễ cong lên','thân và rễ đều mọc ngang','thân và rễ đều cong lên'],'Thân hướng trọng lực âm, rễ hướng trọng lực dương.'],
    ['Khi trồng cây bầu, bí, người ta làm giàn dựa vào đặc tính nào của cây?','hướng tiếp xúc',['hướng nước','hướng hoá','ứng động sinh trưởng'],'Tua cuốn bám vào giàn.'],
    ['Cho cây hoa quỳnh nở vào thời điểm mong muốn, người ta có thể điều chỉnh','thời gian chiếu sáng và nhiệt độ',['hướng đặt chậu cây','lượng cát trong đất','số lượng rễ'],'Nở hoa là ứng động chịu ảnh hưởng của ánh sáng, nhiệt độ.']]],
  q2:['TH',[
    ['Khi chiếu sáng từ một phía, auxin ở ngọn cây','tập trung nhiều ở phía không được chiếu sáng',['tập trung nhiều ở phía được chiếu sáng','phân bố đều ở hai phía','bị phân huỷ hoàn toàn'],'Tế bào phía tối dãn dài nhanh, ngọn cong về phía sáng.'],
    ['Ứng động nở hoa của cây nghệ tây khi tăng nhiệt độ là do','mặt trong cánh hoa sinh trưởng nhanh hơn mặt ngoài',['mặt ngoài cánh hoa sinh trưởng nhanh hơn mặt trong','cánh hoa mất nước đột ngột','ánh sáng chiếu từ một phía'],'Tốc độ sinh trưởng khác nhau của hai mặt cánh hoa.'],
    ['Điểm giống nhau giữa hướng động và ứng động là','đều là phản ứng của cây trả lời kích thích của môi trường',['đều do kích thích từ một phía','đều do thay đổi sức trương nước','đều diễn ra trong vài giây'],'Cả hai giúp cây thích nghi với môi trường.']]]});
DT(15,{d1:['VD','Người ta dùng bao lá mầm của cây yến mạch: cây 1 để nguyên; cây 2 cắt bỏ đỉnh; cây 3 bọc đỉnh bằng giấy bạc. Cả ba được chiếu sáng từ một phía.',[
  ['Cây 1 cong về phía ánh sáng.','Cây 1 mọc thẳng.','Đỉnh còn nguyên, nhận được ánh sáng.'],
  ['Cây 2 không cong về phía ánh sáng.','Cây 2 cong về phía ánh sáng mạnh nhất.','Đỉnh bị cắt nên thiếu auxin và nơi nhận ánh sáng.'],
  ['Cây 3 không cong về phía ánh sáng chứng tỏ đỉnh là nơi nhận kích thích ánh sáng.','Cây 3 không cong về phía ánh sáng chứng tỏ rễ là nơi nhận kích thích ánh sáng.','Bọc đỉnh làm ánh sáng không tới được đỉnh.'],
  ['Sự uốn cong của cây 1 do tế bào phía tối dãn dài nhanh hơn.','Sự uốn cong của cây 1 do tế bào phía sáng dãn dài nhanh hơn.','Auxin tập trung ở phía tối.']]]});
HD(15,{h1:['TH','Người trồng cây cảnh xoay chậu cây đặt cạnh cửa sổ mỗi tuần để làm gì?','Để cây mọc thẳng, tán lá đều.',['Để cây ngừng sinh trưởng.','Để rễ cây mọc lên trên.','Để cây không thoát hơi nước.'],'Nếu không xoay, ngọn cây cong về phía cửa sổ do hướng sáng.']});
CTL(15,{t1:['VD','Cảm ứng ở thực vật có nhiều ứng dụng trong trồng trọt.',[
  ['Phân biệt hướng động và ứng động, mỗi loại nêu một ví dụ.',[['Hướng động: phản ứng với kích thích từ một phía, ví dụ ngọn cây hướng sáng.',.25],['Ứng động: phản ứng với kích thích không định hướng, ví dụ lá trinh nữ cụp khi chạm.',.25]]],
  ['Nêu hai ứng dụng của hướng động trong trồng trọt.',[['Làm giàn cho cây leo, trồng xen cây với mật độ hợp lí để tận dụng ánh sáng.',.25],['Bón phân, tưới nước quanh gốc, làm đất tơi xốp để rễ phát triển rộng, sâu.',.25]]]]]});
BT(15,{n1:[['VD','VD'],r=>{const a=r.int(2,5),b=a+r.int(2,5),t=r.pick([5,6,8]);return{d:`Khi chiếu sáng từ một phía, mặt sáng của thân cây dài thêm ${a} mm mỗi ngày, mặt tối dài thêm ${b} mm mỗi ngày.`,h:`độ chênh lệch chiều dài giữa hai mặt sau ${t} ngày`,a:(b-a)*t,u:'mm',w:[b-a,(a+b)*t,b*t],s:`(${b} − ${a}) · ${t} = ${(b-a)*t} mm, vì vậy thân cong về phía sáng.`}}]});
/* ---------------- Bài 16. Thực hành: Cảm ứng ở thực vật ---------------- */
KP(16,'p','NB','thí nghiệm cảm ứng ở thực vật',[
  ['Để chứng minh tính hướng sáng, cần chiếu sáng cây từ một phía.','Để chứng minh tính hướng sáng, cần chiếu sáng đều cây từ mọi phía.','Hướng động do kích thích từ một phía.'],
  ['Cốc hạt được chiếu sáng đều từ các phía là mẫu đối chứng.','Cốc hạt được chiếu sáng đều từ các phía là mẫu thí nghiệm hướng sáng.','So sánh để thấy tác động của ánh sáng một phía.'],
  ['Dù hạt ngô đặt xuôi hay ngược, rễ vẫn mọc hướng xuống dưới.','Khi đặt hạt ngô ngược, rễ mọc thẳng lên trên.','Rễ hướng trọng lực dương.'],
  ['Giấy thấm trong ống đong giữ ẩm cho hạt nảy mầm.','Giấy thấm trong ống đong cung cấp phân bón cho hạt.','Nước thấm lên theo giấy.'],
  ['Trong thí nghiệm hướng hoá, phân bón được đặt lệch về một phía của cây.','Trong thí nghiệm hướng hoá, phân bón được trộn đều khắp chậu.','Tạo kích thích hoá học từ một phía.'],
  ['Mỗi thí nghiệm nên dùng nhiều hạt để kết quả đáng tin cậy.','Mỗi thí nghiệm chỉ nên dùng một hạt để dễ quan sát.','Hạn chế sai lệch do hạt không nảy mầm.']]);
BG(16,'b',['TH','VD'],{a:'Cách bố trí # dùng để chứng minh tính',b:'Để chứng minh tính # ở thực vật, có thể bố trí thí nghiệm nào sau đây?',c:'thí nghiệm chứng minh các kiểu hướng động',p:'Cách bố trí # chứng minh tính @'},[
  ['đặt cốc cây đậu trong hộp giấy có lỗ ở mặt bên','hướng sáng'],['dán hạt ngô xuôi và ngược trên giấy thấm đặt trong ống đong','hướng trọng lực'],['chôn phân NPK lệch về một phía trong chậu trồng cây trong suốt','hướng hoá'],['cắm cọc cạnh cây mướp con','hướng tiếp xúc']]);
CH(16,{
  q1:['VD',[
    ['Sau 7 ngày, cây đậu trong hộp có một lỗ sáng cong về phía lỗ, cây ngoài sáng mọc thẳng. Kết luận là','ánh sáng từ một phía làm ngọn cây uốn cong về phía sáng',['ánh sáng làm cây ngừng sinh trưởng','cây trong hộp hướng trọng lực dương','thiếu nước làm cây cong'],'Hai cốc chỉ khác nhau về hướng chiếu sáng.'],
    ['Trong thí nghiệm hướng hoá, rễ cây mọc nhiều về phía có phân bón. Nếu tăng nồng độ phân quá cao thì','rễ có thể bị tổn thương và mọc tránh xa',['rễ mọc nhanh gấp nhiều lần','rễ mọc lên khỏi mặt đất','cây chuyển sang hướng sáng âm'],'Nồng độ cao gây mất nước và độc cho rễ.'],
    ['Khi gieo hạt ngoài đồng, không cần quan tâm hạt nằm xuôi hay ngược vì','rễ luôn mọc xuống, thân luôn mọc lên nhờ hướng trọng lực',['hạt tự xoay lại sau khi gieo','rễ và thân đều mọc lên','ánh sáng trong đất dẫn đường cho rễ'],'Trọng lực là kích thích quyết định hướng mọc.']]],
  q2:['TH',[
    ['Dùng cốc nhựa trong suốt để trồng cây trong thí nghiệm hướng hoá nhằm','quan sát được hướng mọc của rễ',['tăng nhiệt độ cho rễ','cung cấp ánh sáng cho rễ','ngăn rễ hút phân'],'Rễ mọc sát thành cốc dễ quan sát.'],
    ['Thời gian thích hợp để quan sát kết quả thí nghiệm hướng trọng lực ở hạt ngô là','3 – 5 ngày sau khi gieo',['3 – 5 phút sau khi gieo','1 giờ sau khi gieo','2 tháng sau khi gieo'],'Lúc đó rễ và thân đã dài đủ để so sánh.'],
    ['Trong thí nghiệm hướng sáng, điều kiện nào phải giống nhau ở hai cốc?','loại hạt, lượng nước tưới, nhiệt độ',['hướng chiếu sáng','chỉ cần giống nhau về loại cốc','không cần điều kiện nào giống nhau'],'Chỉ hướng chiếu sáng được khác nhau.']]],
  q3:['NB',[
    ['Loại hạt thường dùng trong thí nghiệm hướng trọng lực là','hạt ngô',['hạt nhãn','hạt mít','hạt xoài'],'Hạt ngô nảy mầm nhanh, rễ dễ quan sát.'],
    ['Phần nào của cây uốn cong về phía ánh sáng trong thí nghiệm hướng sáng?','ngọn thân',['rễ chính','rễ phụ','hạt'],'Ngọn thân hướng sáng dương.'],
    ['Phản ứng của rễ trước phân bón được gọi là','hướng hoá',['hướng sáng','hướng tiếp xúc','ứng động'],'Phân bón là kích thích hoá học.']]]});
BT(16,{n1:[['TH','TH'],r=>{const n=r.pick([20,25,40,50]),k=n*r.pick([.6,.8,.4,.2])|0;return{d:`Trong thí nghiệm hướng hoá, quan sát ${n} cây đậu thấy ${k} cây có rễ mọc lệch về phía có phân bón.`,h:'tỉ lệ cây có rễ mọc về phía có phân bón',a:k*100/n,u:'%',w:[(n-k)*100/n,k,k*50/n],s:`${k} : ${n} · 100% = ${so(k*100/n)}%.`}}]});
DT(16,{d1:['VD','Một nhóm dán các hạt ngô lên giấy thấm, một dải hạt có rốn hướng xuống, một dải có rốn hướng lên; cuộn lại và đặt đứng trong ống đong có ít nước ở đáy, để trong tối 4 ngày.',[
  ['Rễ ở cả hai dải đều mọc xuống dưới.','Rễ ở dải có rốn hướng lên mọc lên trên.','Rễ hướng trọng lực dương.'],
  ['Thân ở cả hai dải đều mọc lên trên.','Thân ở dải có rốn hướng xuống mọc xuống dưới.','Thân hướng trọng lực âm.'],
  ['Để trong tối giúp loại bỏ ảnh hưởng của ánh sáng đến hướng mọc.','Để trong tối giúp hạt quang hợp mạnh hơn.','Khi đó chỉ còn tác động của trọng lực và nước.'],
  ['Nước ở đáy ống cung cấp độ ẩm cho hạt nảy mầm.','Nước ở đáy ống ngăn hạt nảy mầm.','Nước thấm lên giấy.']]]});
HD(16,{h1:['VD','Muốn chứng minh rễ cây có tính hướng nước mà không bị ảnh hưởng của hướng trọng lực, nên làm thế nào?','Đặt nguồn ẩm lệch về một phía ngang với rễ và quan sát rễ cong sang phía ẩm.',['Đặt nguồn ẩm ngay bên dưới rễ.','Tưới nước đều khắp chậu.','Không tưới nước cho cây.'],'Nếu nguồn ẩm ở dưới thì không phân biệt được tác động của nước và trọng lực.'],
 h2:['TH','Kết quả thí nghiệm hướng sáng không rõ sau 1 ngày. Cách xử lí phù hợp là gì?','Tiếp tục theo dõi đến khi cây được 5 – 7 ngày.',['Kết luận cây không có tính hướng sáng.','Chuyển cây sang nơi chiếu sáng đều.','Bỏ mẫu đối chứng.'],'Hướng động diễn ra chậm, cần thời gian sinh trưởng.']});
CTL(16,{t1:['VD','Em được giao thiết kế thí nghiệm chứng minh ngọn cây có tính hướng sáng.',[
  ['Nêu cách bố trí mẫu thí nghiệm và mẫu đối chứng.',[['Thí nghiệm: cốc cây đậu non đặt trong hộp kín có một lỗ ở mặt bên cho ánh sáng vào.',.25],['Đối chứng: cốc cây đậu cùng tuổi đặt nơi có ánh sáng đều từ các phía; tưới nước như nhau.',.25]]],
  ['Dự đoán kết quả và giải thích.',[['Cây trong hộp cong về phía lỗ sáng, cây đối chứng mọc thẳng.',.25],['Auxin tập trung ở phía tối làm tế bào phía đó dãn dài nhanh hơn.',.25]]]]]});
/* ---------------- Bài 17. Cảm ứng ở động vật ---------------- */
KP(17,'p','NB','cảm ứng ở động vật',[
  ['Thuỷ tức có hệ thần kinh dạng lưới, phản ứng bằng cách co toàn thân.','Thuỷ tức có hệ thần kinh dạng ống, phản ứng chính xác ở từng bộ phận.','Hệ thần kinh dạng ống có ở động vật có xương sống.'],
  ['Côn trùng có hệ thần kinh dạng chuỗi hạch.','Côn trùng có hệ thần kinh dạng ống.','Mỗi hạch điều khiển một vùng cơ thể.'],
  ['Neuron gồm thân, sợi nhánh và sợi trục.','Neuron gồm nhân, thành tế bào và lục lạp.','Sợi nhánh tiếp nhận, sợi trục dẫn truyền xung thần kinh.'],
  ['Trên sợi trục có bao myelin, xung thần kinh truyền theo kiểu nhảy cóc giữa các eo Ranvier.','Trên sợi trục có bao myelin, xung thần kinh truyền chậm hơn trên sợi không có bao myelin.','Truyền nhảy cóc nhanh và tiết kiệm năng lượng.'],
  ['Khi ở trạng thái nghỉ, mặt trong màng tế bào thần kinh tích điện âm so với mặt ngoài.','Khi ở trạng thái nghỉ, mặt trong màng tế bào thần kinh tích điện dương so với mặt ngoài.','Điện thế nghỉ khoảng −70 mV.'],
  ['Điện thế hoạt động trải qua các pha khử cực, đảo cực và tái phân cực.','Điện thế hoạt động trải qua các pha tiềm phát, luỹ thừa và suy vong.','Đó là các pha sinh trưởng của vi khuẩn.'],
  ['Thông tin qua synapse hoá học chỉ truyền theo một chiều từ màng trước sang màng sau.','Thông tin qua synapse hoá học truyền theo cả hai chiều.','Chỉ chuỳ synapse có túi chứa chất trung gian hoá học.'],
  ['Phản xạ có điều kiện hình thành trong đời sống, dễ mất nếu không củng cố.','Phản xạ có điều kiện sinh ra đã có, bền vững suốt đời.','Đó là phản xạ không điều kiện.']]);
BG(17,'b',['TH','TH'],{a:'Ở giai đoạn # của điện thế hoạt động, sự di chuyển của ion là',b:'Trong điện thế hoạt động, “#” diễn ra ở giai đoạn nào?',c:'cơ chế hình thành điện thế hoạt động',p:'Ở giai đoạn #, @'},[
  ['khử cực','Na^+ bắt đầu ồ ạt đi vào trong tế bào, điện thế màng giảm dần về 0'],['đảo cực','Na^+ tiếp tục đi vào, mặt trong màng trở nên dương so với mặt ngoài'],['tái phân cực','kênh Na^+ đóng, K^+ đi ra ngoài, mặt trong màng âm trở lại'],['trở lại nghỉ','bơm Na^+/K^+ duy trì chênh lệch nồng độ ion hai bên màng']]);
BG(17,'c',['NB','TH'],{a:'Trong hệ thần kinh dạng ống ở người, chức năng của # là',b:'Trong hệ thần kinh ở người, bộ phận nào có chức năng #?',c:'chức năng của các bộ phận thần kinh',p:'Chức năng của # là @'},[
  ['vỏ não','điều khiển hoạt động có ý thức, cảm giác, tư duy'],['tiểu não','giữ thăng bằng, phối hợp cử động'],['hành não','điều hoà nhịp tim, nhịp thở, tiêu hoá'],['tuỷ sống','trung khu của nhiều phản xạ không điều kiện, dẫn truyền xung thần kinh']]);
PL(17,'l',['NB','TH'],{n:'Phản xạ',p:'là phản xạ có điều kiện',kp:'là phản xạ không điều kiện',g:'Phản xạ không điều kiện sinh ra đã có; phản xạ có điều kiện hình thành qua học tập'},['dừng xe khi thấy đèn đỏ','tiết nước bọt khi nghe nhắc đến quả mơ','chó chạy đến khi nghe gọi tên','cá nổi lên khi nghe tiếng gõ thành bể'],['rụt tay khi chạm vật nóng','trẻ sơ sinh bú sữa','đồng tử co khi có ánh sáng mạnh','hắt hơi khi bụi vào mũi','đổ mồ hôi khi trời nóng']);
CH(17,{
  q1:['VD',[
    ['Một người bị đứt dây thần kinh vận động đến cơ cẳng tay. Khi kim đâm vào bàn tay, người đó','cảm thấy đau nhưng không co được cẳng tay',['không cảm thấy đau, tay vẫn co','không cảm thấy đau, tay không co','cảm thấy đau và rụt tay bình thường'],'Đường cảm giác còn nguyên, đường vận động bị mất.'],
    ['Thuốc ức chế enzyme phân giải acetylcholine ở khe synapse làm cơ','co liên tục',['dãn liên tục','không nhận được xung','teo ngay lập tức'],'Acetylcholine tồn tại lâu, liên tục kích thích màng sau.'],
    ['Thuốc gây tê tại chỗ thường làm mất cảm giác đau bằng cách','ngăn mở kênh Na^+ nên không hình thành xung thần kinh',['tăng tốc độ truyền xung thần kinh','phá huỷ não bộ','tăng tiết acetylcholine'],'Không có xung thần kinh truyền về não thì không có cảm giác đau.'],
    ['Người bị cận thị cần đeo kính gì và vì sao?','kính phân kì, vì ảnh hội tụ trước màng lưới',['kính hội tụ, vì ảnh hội tụ sau màng lưới','kính hội tụ, vì ảnh hội tụ trước màng lưới','kính râm, vì mắt nhạy với ánh sáng'],'Kính phân kì đưa ảnh lùi về đúng màng lưới.']]],
  q2:['TH',[
    ['Thứ tự truyền tin qua synapse hoá học là','xung đến chuỳ synapse → Ca^2+ đi vào → giải phóng chất trung gian → gắn thụ thể ở màng sau → xung ở màng sau',['giải phóng chất trung gian → Ca^2+ đi vào → xung đến chuỳ synapse → gắn thụ thể','gắn thụ thể → giải phóng chất trung gian → xung đến chuỳ synapse','Ca^2+ đi ra → chất trung gian đi vào chuỳ synapse → xung ở màng trước'],'Ca^2+ kích thích túi synapse gắn vào màng trước và vỡ ra.'],
    ['So với hệ thần kinh dạng lưới, hệ thần kinh dạng chuỗi hạch có ưu điểm','phản ứng cục bộ, chính xác hơn và tiết kiệm năng lượng hơn',['phản ứng bằng toàn bộ cơ thể','không cần tế bào thần kinh','có não bộ gồm 5 phần'],'Mỗi hạch điều khiển một vùng xác định.'],
    ['Điện thế nghỉ được hình thành chủ yếu do','K^+ khuếch tán từ trong ra ngoài qua kênh K^+',['Na^+ khuếch tán ồ ạt vào trong','Ca^2+ đi vào chuỳ synapse','protein đi ra ngoài tế bào'],'Ở trạng thái nghỉ, một số kênh K^+ mở, kênh Na^+ đóng.']]]});
BT(17,{n1:[['VD','VD'],r=>{const L=r.pick([60,90,120]),v=r.pick([30,60,100].filter(x=>L*10%x===0)),q=r.int(1,3);return{d:`Xung thần kinh đi qua một cung phản xạ có tổng chiều dài sợi thần kinh ${L} cm với tốc độ ${v} m/s, qua ${q} synapse, mỗi synapse mất 1 ms.`,h:'thời gian xung thần kinh đi hết cung phản xạ',a:L*10/v+q,u:'ms',w:[L*10/v,L*10/v*10+q,L*10/v+q+5],s:`Thời gian trên sợi thần kinh: ${so(L/100)} : ${v} = ${so(L/100/v)} giây = ${L*10/v} ms. Tổng: ${L*10/v} + ${q} = ${L*10/v+q} ms.`}}],
 n2:[['VD','VD'],r=>{const v=r.pick([100,120]),k=r.pick([1,2,3,4]),L=v*k/100;return{d:`Trên sợi trục có bao myelin, xung thần kinh truyền ${v} m/s; trên sợi trục không có bao myelin, tốc độ là ${k} m/s.`,h:'số lần truyền nhanh hơn của sợi có bao myelin',a:lam(v/k,1),u:'lần',w:[v-k,v*k,lam(v/k/10,1)],s:`${v} : ${k} ${v%k?'≈':'='} ${so(lam(v/k,1))} lần.`}},'nlc']});
DB(17,{d1:['VD',r=>({d:`Đồ thị cho biết sự thay đổi điện thế màng của một neuron khi bị kích thích đủ ngưỡng.${hinhDienThe()}`,i:[
  ['Điện thế nghỉ của neuron này là −70 mV.','Điện thế nghỉ của neuron này là +35 mV.','Đó là giá trị trước khi có kích thích.'],
  ['Trong khoảng từ 1 ms đến 2 ms, Na^+ đi ồ ạt vào trong tế bào.','Trong khoảng từ 1 ms đến 2 ms, K^+ đi ồ ạt vào trong tế bào.','Kênh Na^+ mở gây khử cực và đảo cực.'],
  ['Từ 2 ms đến 3 ms là giai đoạn tái phân cực.','Từ 2 ms đến 3 ms là giai đoạn khử cực.','K^+ đi ra ngoài, mặt trong màng âm trở lại.'],
  ['Khi đạt đỉnh, mặt trong màng tích điện dương so với mặt ngoài.','Khi đạt đỉnh, mặt trong màng tích điện âm so với mặt ngoài.','Điện thế màng lúc đó là +35 mV.']]})]});
DT(17,{d2:['VD','Nhà khoa học Pavlov cho chó ăn ngay sau khi rung chuông, lặp lại nhiều lần. Sau đó, chỉ cần nghe tiếng chuông chó đã tiết nước bọt.',[
  ['Tiết nước bọt khi ăn là phản xạ không điều kiện.','Tiết nước bọt khi ăn là phản xạ có điều kiện.','Phản xạ này sinh ra đã có.'],
  ['Tiết nước bọt khi nghe tiếng chuông là phản xạ có điều kiện.','Tiết nước bọt khi nghe tiếng chuông là phản xạ bẩm sinh.','Hình thành do kết hợp tiếng chuông với thức ăn.'],
  ['Nếu nhiều lần rung chuông mà không cho ăn, phản xạ này sẽ mất dần.','Nếu nhiều lần rung chuông mà không cho ăn, phản xạ này càng bền vững.','Phản xạ có điều kiện cần được củng cố.'],
  ['Trung khu của phản xạ có điều kiện có sự tham gia của vỏ não.','Trung khu của phản xạ có điều kiện chỉ là tuỷ sống.','Đường liên hệ thần kinh tạm thời hình thành ở vỏ não.']]]});
CTL(17,{t1:['VD','Hệ thần kinh giúp động vật phản ứng nhanh và chính xác.',[
  ['Nêu các bộ phận của một cung phản xạ.',[['Bộ phận tiếp nhận kích thích (thụ thể), đường dẫn truyền hướng tâm, trung ương thần kinh.',.25],['Đường dẫn truyền li tâm, bộ phận đáp ứng (cơ, tuyến).',.25]]],
  ['Vì sao không nên sử dụng chất kích thích, chất gây nghiện?',[['Chất kích thích tác động đến truyền tin qua synapse, làm rối loạn hoạt động thần kinh.',.25],['Gây nghiện, giảm trí nhớ, tổn hại sức khoẻ và ảnh hưởng xấu đến gia đình, xã hội.',.25]]]]]});
/* ---------------- Bài 18. Tập tính ở động vật ---------------- */
KP(18,'p','NB','tập tính ở động vật',[
  ['Tập tính bẩm sinh sinh ra đã có, di truyền từ bố mẹ, đặc trưng cho loài.','Tập tính bẩm sinh chỉ hình thành nhờ học tập.','Ví dụ: nhện giăng tơ.'],
  ['Tập tính học được hình thành trong quá trình sống của cá thể.','Tập tính học được giống hệt nhau ở mọi cá thể cùng loài từ khi sinh ra.','Tập tính học được có thể thay đổi.'],
  ['Pheromone là tín hiệu hoá học dùng để giao tiếp giữa các cá thể cùng loài.','Pheromone là hormone điều hoà glucose trong máu.','Ví dụ: kiến đánh dấu đường đi bằng pheromone.'],
  ['Hổ đánh dấu lãnh thổ bằng nước tiểu là tập tính bảo vệ lãnh thổ.','Hổ đánh dấu lãnh thổ bằng nước tiểu là tập tính di cư.','Giúp giữ nguồn thức ăn, nơi ở và sinh sản.'],
  ['Vịt con mới nở đi theo vật chuyển động đầu tiên nhìn thấy là in vết.','Vịt con mới nở đi theo vật chuyển động đầu tiên nhìn thấy là quen nhờn.','In vết diễn ra trong giai đoạn rất ngắn sau khi nở.'],
  ['Quen nhờn là động vật không trả lời kích thích lặp lại nhiều lần mà không gây hại.','Quen nhờn là động vật trả lời ngày càng mạnh với kích thích lặp lại.','Đây là hình thức học tập đơn giản nhất.'],
  ['Tập tính làm tăng khả năng sinh tồn và thành công sinh sản của động vật.','Tập tính làm giảm khả năng sinh tồn của động vật.','Tập tính giúp động vật thích nghi với môi trường.']]);
BG(18,'b',['NB','TH'],{a:'Hiện tượng # là ví dụ về hình thức học tập',b:'Hiện tượng nào sau đây là ví dụ về hình thức học tập #?',c:'các hình thức học tập ở động vật',p:'Hiện tượng # là ví dụ về @'},[
  ['chim sẻ không còn sợ bù nhìn sau nhiều ngày','quen nhờn'],['gà con mới nở đi theo người đầu tiên nó nhìn thấy','in vết'],['chuột nhớ đường đi trong mê cung tới chỗ có thức ăn','học nhận biết không gian'],['chó tiết nước bọt khi nghe tiếng chuông báo giờ ăn','học liên kết'],['tinh tinh xếp thùng gỗ để lấy chuối treo trên cao','học giải quyết vấn đề'],['khỉ con bắt chước khỉ mẹ rửa khoai','học xã hội']]);
BG(18,'c',['TH','TH'],{a:'Hiện tượng # thuộc tập tính',b:'Hiện tượng nào sau đây thuộc tập tính #?',c:'các dạng tập tính',p:'Hiện tượng # thuộc tập tính @'},[
  ['chim én bay về phương nam vào mùa đông','di cư'],['chó đánh dấu gốc cây bằng nước tiểu','bảo vệ lãnh thổ'],['công đực múa xoè đuôi trước công cái','sinh sản'],['ong thợ, ong chúa, ong đực phân công nhau trong tổ','xã hội'],['mèo rình bắt chuột','kiếm ăn']]);
PL(18,'l',['NB','TH'],{n:'Tập tính',p:'là tập tính bẩm sinh',kp:'là tập tính học được',g:'Tập tính bẩm sinh không cần học, giống nhau ở các cá thể cùng loài'},['nhện giăng tơ','ve sầu kêu vào mùa hè','tò vò đào hố, xây tổ đẻ trứng','ếch đực kêu gọi bạn tình','rùa con mới nở bò ra biển'],['khỉ làm xiếc đi xe đạp','chuột chạy khi nghe tiếng mèo sau nhiều lần bị đuổi','vẹt nói tiếng người','chó nghiệp vụ tìm ma tuý','người dừng xe khi thấy đèn đỏ']);
CH(18,{
  q1:['VD',[
    ['Người nông dân dùng bẫy có chất dẫn dụ giống pheromone của bướm cái để','bắt bướm đực, hạn chế sâu hại sinh sản',['thu hút chim ăn quả','làm bướm sinh sản nhanh hơn','cung cấp phân bón cho cây'],'Biện pháp này không gây ô nhiễm môi trường.'],
    ['Đàn gà nuôi thả chạy về khi nghe tiếng gọi quen thuộc lúc cho ăn. Đây là ứng dụng của','học liên kết',['in vết','quen nhờn','tập tính di cư'],'Tiếng gọi được liên kết với thức ăn.'],
    ['Để dạy chó con đi vệ sinh đúng chỗ, nên','thưởng thức ăn mỗi khi chó làm đúng',['thưởng thức ăn ngẫu nhiên','chỉ dạy một lần duy nhất','để chó tự nhớ bẩm sinh'],'Hành vi được củng cố bằng phần thưởng (học liên kết).'],
    ['Người ta nuôi vịt con cùng với người chăm sóc từ khi mới nở để đàn vịt đi theo người. Điều này dựa vào','in vết',['quen nhờn','học giải quyết vấn đề','tập tính xã hội'],'In vết xảy ra trong thời gian ngắn sau khi nở.']]],
  q2:['TH',[
    ['Cơ sở thần kinh của tập tính học được là','chuỗi phản xạ có điều kiện',['chuỗi phản xạ không điều kiện','sự phân bào','hoạt động của hệ tuần hoàn'],'Tập tính bẩm sinh dựa trên chuỗi phản xạ không điều kiện.'],
    ['Động vật có hệ thần kinh phát triển, tuổi thọ dài thường có','nhiều tập tính học được',['toàn bộ là tập tính bẩm sinh','rất ít tập tính','tập tính không thay đổi'],'Có nhiều thời gian và khả năng học tập, rút kinh nghiệm.'],
    ['Nguyên nhân chủ yếu khiến chim di cư theo mùa là','thức ăn khan hiếm, thời tiết khắc nghiệt',['tránh ánh sáng mạnh','bảo vệ lãnh thổ','quen nhờn với môi trường cũ'],'Chim bay đến nơi ấm, nhiều thức ăn và quay về khi hết mùa đông.']]]});
DT(18,{d1:['VD','Chuột được thả vào mê cung có thức ăn ở cuối đường. Thời gian tìm được thức ăn ở lần 1, 5, 10, 15 lần lượt là 180 giây, 95 giây, 40 giây, 22 giây.',[
  ['Chuột đã học được đường đi trong mê cung.','Khả năng tìm đường của chuột là tập tính bẩm sinh không thay đổi.','Thời gian giảm dần qua các lần.'],
  ['Thức ăn đóng vai trò củng cố hành vi.','Thức ăn làm chuột quên đường đi.','Phần thưởng thúc đẩy chuột ghi nhớ.'],
  ['Đây là hình thức học nhận biết không gian.','Đây là hình thức in vết.','Chuột ghi nhớ vị trí, đường đi.'],
  ['Nếu ngừng thí nghiệm trong thời gian dài, chuột có thể quên đường đi.','Khi đã học được, chuột không bao giờ quên đường đi.','Tập tính học được có thể mất nếu không củng cố.']]]});
BT(18,{n1:[['VD','VD'],r=>{const a=r.int(12,20)*10,b=a-r.int(6,10)*10,k=r.pick([4,5,10]);return{d:`Thời gian chuột tìm được thức ăn trong mê cung giảm từ ${a} giây ở lần đầu xuống ${b} giây sau ${k} lần luyện tập tiếp theo.`,h:'thời gian giảm trung bình sau mỗi lần luyện tập',a:(a-b)/k,u:'giây',w:[(a+b)/k,a-b,b/k],s:`(${a} − ${b}) : ${k} = ${so((a-b)/k)} giây.`}}]});
CTL(18,{t1:['VD','Con người vận dụng hiểu biết về tập tính của động vật vào sản xuất và đời sống.',[
  ['Phân biệt tập tính bẩm sinh và tập tính học được, mỗi loại cho một ví dụ.',[['Bẩm sinh: sinh ra đã có, di truyền, đặc trưng cho loài; ví dụ nhện giăng tơ.',.25],['Học được: hình thành trong đời sống nhờ học tập, có thể thay đổi; ví dụ khỉ làm xiếc.',.25]]],
  ['Nêu hai ứng dụng của tập tính động vật trong đời sống.',[['Dùng bẫy pheromone, bù nhìn, thiên địch để hạn chế sâu, chim phá hoại mùa màng.',.25],['Huấn luyện chó nghiệp vụ, làm xiếc thú, gọi vật nuôi về ăn.',.25]]]]]});
/* ---------------- Bài 19. Khái quát về sinh trưởng và phát triển ở sinh vật ---------------- */
KP(19,'p','NB','khái quát về sinh trưởng và phát triển ở sinh vật',[
  ['Sinh trưởng là quá trình tăng kích thước và khối lượng cơ thể theo thời gian.','Sinh trưởng là quá trình tạo ra cơ thể mới.','Đó là sinh sản.'],
  ['Phát triển gồm sinh trưởng, phân hoá tế bào và phát sinh hình thái.','Phát triển chỉ là sự tăng khối lượng cơ thể.','Phát triển gồm toàn bộ biến đổi trong chu kì sống.'],
  ['Sinh trưởng và phát triển có quan hệ mật thiết, đan xen nhau.','Sinh trưởng và phát triển là hai quá trình tách rời, không liên quan.','Sinh trưởng là cơ sở của phát triển.'],
  ['Vòng đời gồm các giai đoạn từ khi sinh ra, lớn lên, sinh sản đến khi chết.','Vòng đời chỉ tính giai đoạn cá thể trưởng thành.','Vòng đời lặp lại theo trình tự nhất định.'],
  ['Hiểu biết về vòng đời của muỗi giúp chọn thời điểm diệt muỗi hiệu quả.','Hiểu biết về vòng đời của muỗi không giúp ích cho việc phòng bệnh.','Diệt loăng quăng là diệt muỗi ở giai đoạn ấu trùng.'],
  ['Tuổi thọ của sinh vật chịu ảnh hưởng của di truyền và môi trường.','Tuổi thọ của mọi sinh vật là như nhau.','Lối sống lành mạnh giúp kéo dài tuổi thọ ở người.']]);
BG(19,'b',['TH','TH'],{a:'Biến đổi # là biểu hiện của',b:'Biến đổi nào sau đây là biểu hiện của #?',c:'biểu hiện của sinh trưởng và phát triển',p:'Biến đổi # là biểu hiện của @'},[
  ['cây ngô cao thêm 5 cm','sinh trưởng'],['cây ngô ra hoa','phát triển, phát sinh cơ quan sinh sản'],['tế bào phôi trở thành tế bào cơ, tế bào thần kinh','phân hoá tế bào'],['cây mẹ tạo ra hạt mọc thành cây con','sinh sản']]);
PL(19,'l',['NB','TH'],{n:'Hiện tượng',p:'là sinh trưởng',g:'Sinh trưởng là tăng kích thước, khối lượng; ra hoa, nảy mầm, mọc chân là phát triển'},['thân cây to ra','con lợn tăng thêm 10 kg','lá cây rộng thêm','đứa trẻ cao thêm 6 cm'],['nòng nọc mọc chân','cây đậu ra hoa','hạt nảy mầm thành cây con','sâu hoá nhộng','gà mái bắt đầu đẻ trứng']);
CH(19,{
  q1:['TH',[
    ['Vòng đời của muỗi gồm các giai đoạn theo thứ tự','trứng → ấu trùng (loăng quăng) → nhộng → muỗi trưởng thành',['trứng → nhộng → ấu trùng → muỗi trưởng thành','ấu trùng → trứng → nhộng → muỗi trưởng thành','trứng → muỗi con → muỗi trưởng thành'],'Trứng, ấu trùng và nhộng đều sống trong nước.'],
    ['Mối quan hệ giữa sinh trưởng và phát triển là','sinh trưởng tạo tiền đề cho phát triển, phát triển thúc đẩy sinh trưởng',['phát triển luôn diễn ra trước, sinh trưởng sau','hai quá trình không diễn ra cùng lúc','sinh trưởng kìm hãm phát triển'],'Hai quá trình đan xen trong suốt vòng đời.'],
    ['Yếu tố nào sau đây là yếu tố bên trong ảnh hưởng đến tuổi thọ?','di truyền',['chế độ ăn','ô nhiễm không khí','khí hậu'],'Mỗi loài có tuổi thọ tối đa đặc trưng.']]],
  q2:['VD',[
    ['Thu hoạch rau ăn lá nên tiến hành khi','cây đạt sinh khối lá lớn nhất, chưa ra hoa',['cây đã kết hạt','cây vừa nảy mầm','cây bắt đầu tàn'],'Khi ra hoa, chất dinh dưỡng tập trung cho hoa, lá già đi.'],
    ['Để phòng bệnh sốt xuất huyết, biện pháp tác động vào giai đoạn ấu trùng của muỗi là','thả cá, lật úp dụng cụ chứa nước',['ngủ màn','phun thuốc diệt muỗi trưởng thành','mặc quần áo dài tay'],'Loăng quăng sống trong nước đọng.'],
    ['Biện pháp giúp tăng tuổi thọ ở người là','ăn uống khoa học, luyện tập thể dục, không hút thuốc',['làm việc liên tục không nghỉ','ăn nhiều đồ chiên rán','thức khuya thường xuyên'],'Lối sống lành mạnh giảm nguy cơ mắc bệnh.']]],
  q3:['NB',[
    ['Dấu hiệu đặc trưng của sinh trưởng là','tăng khối lượng và kích thước tế bào, cơ thể',['tạo ra cơ thể mới','thay đổi màu sắc','xuất hiện phản xạ'],'Do tăng số lượng và kích thước tế bào.'],
    ['Khoảng thời gian sống của một cá thể từ khi sinh ra đến khi chết gọi là','tuổi thọ',['thời gian thế hệ','chu kì tế bào','tuổi sinh sản'],'Tuổi thọ khác nhau giữa các loài.'],
    ['Sự biến đổi của tế bào để đảm nhận chức năng khác nhau gọi là','phân hoá tế bào',['phân chia tế bào','sinh trưởng','thụ tinh'],'Còn gọi là biệt hoá tế bào.']]]});
DB(19,{d1:['VD',r=>{const a=r.int(8,12),b=r.int(28,36),c=r.int(80,95),d=r.int(150,170),e=d+r.int(1,3);return{d:`Chiều cao trung bình của cây ngô theo thời gian sau khi gieo:${hinhBangS([['Ngày',10,20,40,60,80],['Chiều cao (cm)',a,b,c,d,e]])} Cây bắt đầu trổ cờ (ra hoa đực) vào khoảng ngày thứ 60.`,i:[
  ['Tăng chiều cao là biểu hiện của sinh trưởng.','Tăng chiều cao là biểu hiện của sinh sản.','Sinh trưởng là tăng kích thước.'],
  ['Sau ngày thứ 60, chiều cao cây hầu như không tăng.','Sau ngày thứ 60, chiều cao cây tăng nhanh nhất.',`Từ ${d} cm chỉ tăng lên ${e} cm.`],
  ['Trổ cờ là biểu hiện của phát triển.','Trổ cờ là biểu hiện của sinh trưởng đơn thuần.','Cây chuyển sang giai đoạn sinh sản.'],
  ['Nên bón thúc trước khi cây bước vào giai đoạn tăng nhanh chiều cao.','Nên bón thúc sau khi cây đã ngừng tăng chiều cao.','Cây cần nhiều dinh dưỡng nhất khi sinh trưởng mạnh.']]}}]});
BT(19,{n1:[['TH','TH'],r=>{const a=r.int(5,12),v=r.pick([1.5,2,2.5,3]),t=r.pick([10,20,30]);return{d:`Một cây con cao ${a} cm. Sau ${t} ngày, cây cao ${so(a+v*t)} cm.`,h:'tốc độ tăng chiều cao trung bình mỗi ngày',a:v,u:'cm',w:[(a+v*t)/t,v*2,v*10],s:`(${so(a+v*t)} − ${a}) : ${t} = ${so(v)} cm/ngày.`}}],
 n2:['TH',r=>{const a=r.int(2,3),b=r.int(6,8),c=r.int(2,3),d=r.int(10,20);return{d:`Ở một loài muỗi, trứng nở sau ${a} ngày, giai đoạn loăng quăng kéo dài ${b} ngày, giai đoạn nhộng ${c} ngày.`,h:'thời gian từ khi trứng được đẻ đến khi có muỗi trưởng thành',a:a+b+c,u:'ngày',w:[a+b,b+c,a+b+c+d],s:`${a} + ${b} + ${c} = ${a+b+c} ngày.`}},'nlc']});
CTL(19,{t1:['TH','Sinh trưởng và phát triển là đặc trưng của cơ thể sống.',[
  ['Phân biệt sinh trưởng và phát triển.',[['Sinh trưởng: tăng kích thước, khối lượng cơ thể do tăng số lượng, kích thước tế bào.',.25],['Phát triển: toàn bộ biến đổi trong vòng đời, gồm sinh trưởng, phân hoá tế bào, phát sinh hình thái.',.25]]],
  ['Nêu ứng dụng hiểu biết về vòng đời sinh vật trong trồng trọt và phòng bệnh.',[['Trồng trọt: bón phân, tưới nước, thu hoạch đúng giai đoạn của cây.',.25],['Phòng bệnh: diệt muỗi, sâu hại ở giai đoạn dễ tác động nhất.',.25]]]]]});
/* ---------------- Bài 20. Sinh trưởng và phát triển ở thực vật ---------------- */
KP(20,'p','NB','sinh trưởng và phát triển ở thực vật',[
  ['Sinh trưởng ở thực vật diễn ra tại các mô phân sinh, trong suốt đời sống của cây.','Sinh trưởng ở thực vật diễn ra ở mọi tế bào và dừng lại khi cây còn non.','Mô phân sinh gồm các tế bào chưa phân hoá, còn khả năng phân chia.'],
  ['Sinh trưởng sơ cấp làm tăng chiều dài thân và rễ.','Sinh trưởng sơ cấp làm tăng đường kính thân và rễ.','Tăng đường kính là sinh trưởng thứ cấp.'],
  ['Mô phân sinh bên có ở cây Hai lá mầm, làm cây to ra.','Mô phân sinh bên có ở cây Một lá mầm, làm cây cao lên.','Mô phân sinh lóng có ở cây Một lá mầm.'],
  ['Auxin kích thích dãn dài tế bào, tạo ưu thế đỉnh.','Auxin gây rụng lá và ức chế mọi sinh trưởng.','Auxin sinh ra ở đỉnh chồi, lá non.'],
  ['Ethylene thúc đẩy quả chín và rụng lá.','Ethylene ngăn quả chín và ngăn rụng lá.','Quả chín giải phóng ethylene.'],
  ['Abscisic acid làm khí khổng đóng, duy trì trạng thái ngủ của hạt.','Abscisic acid làm khí khổng mở, phá ngủ của hạt.','Gibberellin phá trạng thái ngủ của hạt.'],
  ['Cây ngày ngắn ra hoa khi thời gian chiếu sáng trong ngày ngắn hơn độ dài ngày tới hạn.','Cây ngày ngắn ra hoa khi thời gian chiếu sáng trong ngày dài hơn độ dài ngày tới hạn.','Đó là cây ngày dài.'],
  ['Phytochrome là sắc tố tiếp nhận ánh sáng trong quang chu kì.','Diệp lục là sắc tố tiếp nhận ánh sáng trong quang chu kì.','Phytochrome tồn tại ở hai dạng chuyển hoá lẫn nhau.']]);
BG(20,'b',['NB','TH'],{a:'Tác dụng sinh lí chủ yếu của # là',b:'Hormone thực vật nào sau đây có tác dụng #?',c:'tác dụng của các hormone thực vật',p:'Tác dụng chủ yếu của # là @'},[
  ['auxin','kích thích ra rễ, dãn dài tế bào, tạo ưu thế đỉnh'],['gibberellin','kéo dài thân, phá ngủ hạt, tạo quả không hạt'],['cytokinin','kích thích phân chia tế bào, tạo chồi, làm chậm già hoá'],['abscisic acid','gây đóng khí khổng, duy trì trạng thái ngủ của hạt, chồi'],['ethylene','thúc đẩy quả chín, rụng lá']]);
PL(20,'l',['NB','TH'],{n:'Hormone',p:'là hormone kích thích sinh trưởng',kp:'là hormone ức chế sinh trưởng',g:'Hormone thực vật chia hai nhóm: kích thích (auxin, gibberellin, cytokinin) và ức chế (abscisic acid, ethylene)'},['auxin','gibberellin','cytokinin'],['abscisic acid','ethylene']);
CH(20,{
  q1:['VD',[
    ['Đặt vài quả chín cạnh các quả xanh trong thùng kín để','khí ethylene từ quả chín làm quả xanh chín nhanh',['quả xanh hấp thụ đường từ quả chín','quả chín cung cấp auxin','giảm hô hấp của quả xanh'],'Ethylene là hormone dạng khí.'],
    ['Bấm ngọn cây rau ngót, mồng tơi giúp cây','ra nhiều chồi bên',['cao nhanh hơn','ra hoa sớm','ngừng sinh trưởng'],'Mất đỉnh làm giảm auxin, phá ưu thế đỉnh.'],
    ['Nông dân thắp đèn ban đêm cho vườn thanh long vào mùa đông để','cây ra hoa trái vụ',['cây ngừng ra hoa','giảm sâu bệnh','tăng nhiệt độ đất'],'Thanh long là cây ngày dài, thắp đèn chia nhỏ đêm dài.'],
    ['Thắp đèn ban đêm cho ruộng hoa cúc vào mùa thu nhằm','làm cây ra hoa muộn hơn',['làm cây ra hoa sớm hơn','làm cây kết hạt','diệt côn trùng'],'Cúc là cây ngày ngắn, ngắt đêm dài thì cây chưa ra hoa.']]],
  q2:['TH',[
    ['Vòng gỗ hằng năm được tạo ra do hoạt động của','tầng sinh mạch',['mô phân sinh đỉnh','mô phân sinh lóng','biểu bì'],'Mùa mưa vòng gỗ rộng, sáng màu; mùa khô vòng gỗ hẹp, sẫm màu.'],
    ['Cây tre cao nhanh nhờ có','mô phân sinh lóng',['mô phân sinh bên','tầng sinh bần','tầng sinh mạch'],'Mô phân sinh lóng nằm ở các mắt của thân cây Một lá mầm.'],
    ['Trong nuôi cấy mô, tỉ lệ auxin cao hơn cytokinin thì mô sẹo thường','ra rễ',['ra chồi','ra hoa','ngừng phân chia'],'Tỉ lệ cytokinin cao hơn thì tạo chồi.'],
    ['Giai đoạn phát triển của thực vật có hoa theo thứ tự là','phôi → non trẻ → trưởng thành → sinh sản → già',['non trẻ → phôi → sinh sản → trưởng thành → già','phôi → sinh sản → non trẻ → già','trưởng thành → phôi → non trẻ → già'],'Hạt nảy mầm mở đầu giai đoạn non trẻ.']]]});
BT(20,{n1:[['VD','VD'],r=>{const h=r.pick([12,13,14,15]),d=r.pick([10,11,9]);return{d:`Một cây ngày ngắn có độ dài ngày tới hạn ${h} giờ. Hiện thời gian chiếu sáng tự nhiên là ${d} giờ/ngày.`,h:'số giờ chiếu sáng tối thiểu cần bổ sung mỗi ngày để thời gian chiếu sáng bằng độ dài ngày tới hạn, làm cây chưa ra hoa',a:h-d,u:'giờ',w:[24-h,24-d,h+d-20],s:`${h} − ${d} = ${h-d} giờ.`}}],
 n2:[['VD','VD'],r=>{const n=r.int(8,30),w=r.pick([4,5,6]);return{d:`Trên mặt cắt ngang gốc một cây gỗ đếm được ${n} vòng gỗ hằng năm (mỗi vòng gồm một phần sáng và một phần sẫm), mỗi vòng rộng trung bình ${w} mm.`,h:'đường kính phần gỗ của thân cây',a:2*n*w/10,u:'cm',w:[n*w/10,n*w,2*n*w],s:`Bán kính: ${n} · ${w} = ${n*w} mm. Đường kính: ${2*n*w} mm = ${so(2*n*w/10)} cm.`}},'nlc']});
DB(20,{d1:['VD',r=>({d:`Bảng cho biết kết quả ra hoa của ba loài cây ở các thời gian chiếu sáng khác nhau (dấu + là có ra hoa, dấu − là không ra hoa).${hinhBangS([['Thời gian sáng (giờ/ngày)',8,10,12,14,16],['Loài A','+','+','+','−','−'],['Loài B','−','−','−','+','+'],['Loài C','+','+','+','+','+']])}`,i:[
  ['Loài A là cây ngày ngắn.','Loài A là cây ngày dài.','Loài A chỉ ra hoa khi thời gian sáng ngắn.'],
  ['Loài B ra hoa khi ngày dài, đêm ngắn.','Loài B ra hoa khi ngày ngắn, đêm dài.','Loài B chỉ ra hoa khi thời gian sáng từ 14 giờ.'],
  ['Loài C là cây trung tính.','Loài C là cây ngày ngắn.','Loài C ra hoa ở mọi thời gian chiếu sáng.'],
  ['Chiếu sáng bổ sung vào ban đêm mùa đông có thể làm loài B ra hoa.','Chiếu sáng bổ sung vào ban đêm mùa đông làm loài A ra hoa sớm.','Loài B cần ngày dài; loài A bị ức chế ra hoa.']]})]});
CTL(20,{t1:['VD','Hormone thực vật được dùng rộng rãi trong trồng trọt.',[
  ['Nêu hai ứng dụng của hormone thực vật.',[['Dùng auxin kích thích cành giâm, cành chiết ra rễ.',.25],['Dùng ethylene (hoặc chất tạo ethylene) làm quả chín đồng loạt; dùng gibberellin tạo nho không hạt.',.25]]],
  ['Nêu hai lưu ý khi sử dụng hormone, chất điều hoà sinh trưởng nhân tạo.',[['Dùng đúng loại, đúng nồng độ, đúng thời điểm.',.25],['Hạn chế dùng chất nhân tạo cho rau, quả ăn trực tiếp vì tồn dư ảnh hưởng đến sức khoẻ.',.25]]]]]});
/* ---------------- Bài 21. Thực hành: Bấm ngọn, tỉa cành; xử lí kích thích tố và tính tuổi cây ---------------- */
KP(21,'p','NB','thực hành bấm ngọn, tỉa cành, xử lí kích thích tố, tính tuổi cây',[
  ['Bấm ngọn làm giảm lượng auxin từ đỉnh, kích thích chồi bên phát triển.','Bấm ngọn làm tăng lượng auxin từ đỉnh, ức chế chồi bên.','Bấm ngọn là loại bỏ ưu thế đỉnh.'],
  ['Tỉa cành giúp loại bỏ cành già, cành sâu bệnh, tập trung dinh dưỡng cho cành tốt.','Tỉa cành nhằm giảm số quả và làm cây yếu đi.','Cây thoáng, đủ ánh sáng, ít sâu bệnh.'],
  ['Trong thí nghiệm với NAA, nhóm phun nước máy là nhóm đối chứng.','Trong thí nghiệm với NAA, nhóm phun nồng độ cao nhất là nhóm đối chứng.','Nhóm đối chứng không được xử lí hormone.'],
  ['NAA là chất điều hoà sinh trưởng thuộc nhóm auxin.','NAA là chất điều hoà sinh trưởng thuộc nhóm ethylene.','NAA là auxin nhân tạo.'],
  ['Đếm số vòng gỗ hằng năm ở gốc cây để ước tính tuổi cây.','Đếm số lá trên cây để tính chính xác tuổi cây.','Mỗi năm thường tạo một vòng gỗ.'],
  ['Phun cùng một loại hormone ở các nồng độ khác nhau có thể cho kết quả khác nhau.','Phun hormone ở nồng độ càng cao thì cây càng tốt.','Nồng độ quá cao có thể ức chế sinh trưởng.']]);
BG(21,'b',['TH','VD'],{a:'Biện pháp # dựa trên cơ sở',b:'Biện pháp nào sau đây dựa trên cơ sở #?',c:'cơ sở khoa học của các biện pháp tác động đến cây',p:'Biện pháp # dựa trên cơ sở @'},[
  ['bấm ngọn cây bầu, bí','phá ưu thế đỉnh để cây ra nhiều nhánh mang hoa'],['tỉa cành già, cành sâu bệnh','tập trung chất dinh dưỡng cho cành còn lại, tán cây thoáng'],['nhúng gốc cành giâm vào dung dịch NAA','auxin kích thích tạo rễ'],['đếm vòng gỗ trên mặt cắt ngang thân','tầng sinh mạch hoạt động khác nhau giữa các mùa']]);
CH(21,{
  q1:['VD',[
    ['Trồng cây bạch đàn lấy gỗ thì nên','tỉa cành bên, không bấm ngọn',['bấm ngọn sớm','cắt bỏ rễ','phun ethylene thường xuyên'],'Cần thân thẳng, dài nên giữ ưu thế đỉnh.'],
    ['Trồng cây chè lấy búp thì nên','bấm ngọn, đốn tỉa định kì để cây ra nhiều chồi',['để cây cao tự nhiên','tỉa hết chồi bên','không bón phân'],'Nhiều chồi non cho năng suất búp cao.'],
    ['Khi pha NAA quá nồng độ khuyến cáo và phun lên cây non, cây có thể','bị ức chế sinh trưởng, cháy lá',['tăng năng suất gấp nhiều lần','ra hoa ngay','không bị ảnh hưởng'],'Auxin nồng độ cao gây ức chế, thậm chí được dùng làm thuốc diệt cỏ.']]],
  q2:['TH',[
    ['Vị trí bấm ngọn thích hợp ở cây rau ăn lá là','phía trên đốt thân thứ nhất hoặc thứ hai',['sát mặt đất, bỏ hết đốt thân','giữa phiến lá','phần rễ'],'Phải giữ lại đốt thân có chồi nách để mọc nhánh mới.'],
    ['Khi tỉa cành cần cắt cách thân chính khoảng','1,5 – 2 cm',['20 – 30 cm','50 cm','0 cm, sát vào gỗ thân'],'Để vết cắt dễ liền, không tổn thương thân chính.'],
    ['Vòng gỗ màu sáng, rộng được hình thành vào','mùa mưa, khi cây sinh trưởng mạnh',['mùa khô, khi cây sinh trưởng chậm','ban đêm','lúc cây ra hoa'],'Mạch gỗ rộng, thành mỏng nên có màu sáng.']]],
  q3:['NB',[
    ['Dụng cụ nào sau đây dùng để tỉa cành?','kéo cắt cành',['kính hiển vi','ống mao dẫn','huyết áp kế'],'Kéo cần sắc và sạch để vết cắt gọn.'],
    ['Hormone chủ yếu gây ưu thế đỉnh là','auxin',['ethylene','abscisic acid','cytokinin'],'Auxin từ đỉnh ức chế chồi bên.'],
    ['Để làm rõ vòng gỗ trên mặt cắt ngang, có thể','dùng giấy nhám đánh nhẵn mặt cắt',['đun sôi khúc gỗ','nhỏ dung dịch iodine','nhúng vào nước vôi trong'],'Mặt cắt nhẵn giúp dễ đếm vòng gỗ.']]]});
BT(21,{n1:[['VD','VD'],r=>{const n=r.int(12,40),t=2026-r.int(1,10);return{d:`Một cây gỗ bị đổ vào cuối năm ${t}. Trên mặt cắt sát gốc đếm được ${n} vòng gỗ hằng năm.`,h:'tuổi của cây',a:n,u:'năm',w:[2*n,n/2,n+10],s:`Mỗi năm cây tạo một vòng gỗ hằng năm nên cây khoảng ${n} năm tuổi.`}},'nlc'],
 n2:[['VD','VD'],r=>{const p=r.pick([25,75,150]),V=r.pick([200,400,500,800]);return{d:`Cần pha dung dịch NAA nồng độ ${p} ppm (${p} mg NAA trong 1 lít dung dịch).`,h:`khối lượng NAA cần để pha ${V} mL dung dịch`,a:p*V/1000,u:'mg',w:[p*V/100,p*V/2000,p],s:`${p} · ${so(V/1000)} = ${so(p*V/1000)} mg.`}}]});
DB(21,{d1:['VD',r=>{const V=[r.int(40,43),r.int(48,51),r.int(56,60),r.int(38,40)];return{d:`Kết quả phun NAA cho cây vừng, đo số quả trên cây khi thu hoạch:${hinhCot({x:['0','25','75','150'],y:[80,20],xl:'Nồng độ NAA (ppm)',yl:'Số quả/cây',v:V,so:true})}`,i:[
  ['Nồng độ NAA cho số quả nhiều nhất trong thí nghiệm là 75 ppm.','Nồng độ NAA cho số quả nhiều nhất trong thí nghiệm là 150 ppm.',`Ở 75 ppm cây có ${V[2]} quả.`],
  ['Cột ứng với nồng độ 0 ppm là nhóm đối chứng.','Cột ứng với nồng độ 75 ppm là nhóm đối chứng.','Nhóm này phun nước, không có NAA.'],
  ['Ở 150 ppm, NAA không còn tác dụng kích thích.','Ở 150 ppm, NAA cho kết quả tốt gấp đôi 75 ppm.',`Số quả giảm còn ${V[3]}.`],
  ['Kết quả cho thấy hiệu quả của hormone phụ thuộc vào nồng độ.','Kết quả cho thấy hiệu quả của hormone không phụ thuộc vào nồng độ.','Số quả thay đổi theo nồng độ.']]}}]});
HD(21,{h1:['TH','Vì sao trong thí nghiệm với NAA cần phun lượng dung dịch bằng nhau cho các chậu?','Để chỉ có nồng độ NAA là yếu tố khác nhau giữa các nhóm.',['Để tiết kiệm nước.','Để cây ở các chậu cao bằng nhau.','Để NAA bay hơi nhanh hơn.'],'Các yếu tố khác phải được giữ như nhau.']});
CTL(21,{t1:['VD','Trong vườn trường có luống mồng tơi và hàng cây lim lấy gỗ.',[
  ['Nên bấm ngọn cây nào? Giải thích.',[['Bấm ngọn mồng tơi.',.25],['Loại bỏ ưu thế đỉnh để cây ra nhiều chồi, lá, tăng sản lượng rau.',.25]]],
  ['Với cây lim, nên làm gì để thu gỗ tốt? Giải thích.',[['Tỉa cành bên, giữ ngọn.',.25],['Chất dinh dưỡng tập trung cho thân chính, thân thẳng, ít mắt gỗ.',.25]]]]]});
/* ---------------- Bài 22. Sinh trưởng và phát triển ở động vật ---------------- */
KP(22,'p','NB','sinh trưởng và phát triển ở động vật',[
  ['Sinh trưởng, phát triển ở động vật gồm giai đoạn phôi và giai đoạn hậu phôi.','Sinh trưởng, phát triển ở động vật chỉ diễn ra sau khi sinh ra.','Giai đoạn phôi bắt đầu từ hợp tử.'],
  ['Phát triển không qua biến thái: con non có đặc điểm giống con trưởng thành.','Phát triển không qua biến thái: ấu trùng khác hẳn con trưởng thành.','Ví dụ: gà, lợn, người.'],
  ['Phát triển qua biến thái hoàn toàn có giai đoạn nhộng ở côn trùng.','Phát triển qua biến thái không hoàn toàn có giai đoạn nhộng ở côn trùng.','Châu chấu phát triển không qua nhộng.'],
  ['Châu chấu phát triển qua biến thái không hoàn toàn, trải qua nhiều lần lột xác.','Châu chấu phát triển không qua biến thái.','Con non gần giống trưởng thành nhưng chưa có cánh.'],
  ['Hormone sinh trưởng GH do tuyến yên tiết ra.','Hormone sinh trưởng GH do tuyến tuỵ tiết ra.','Tuyến tuỵ tiết insulin, glucagon.'],
  ['Thyroxine cần cho sự biến thái của nòng nọc thành ếch.','Insulin gây ra sự biến thái của nòng nọc thành ếch.','Cắt bỏ tuyến giáp, nòng nọc không biến thành ếch.'],
  ['Ở tuổi dậy thì, testosterone và estrogen làm xuất hiện đặc điểm sinh dục phụ.','Ở tuổi dậy thì, insulin làm xuất hiện đặc điểm sinh dục phụ.','Testosterone ở nam, estrogen ở nữ.']]);
BG(22,'b',['NB','TH'],{a:'Trong sinh trưởng, phát triển ở động vật, # có tác dụng',b:'Hormone nào sau đây có tác dụng #?',c:'tác dụng của hormone đối với sinh trưởng, phát triển ở động vật',p:'Tác dụng của # là @'},[
  ['hormone sinh trưởng (GH)','kích thích phân chia tế bào, phát triển xương'],['thyroxine','tăng chuyển hoá cơ bản, gây biến thái ở lưỡng cư'],['testosterone','làm xuất hiện đặc điểm sinh dục phụ ở con đực'],['ecdysone','gây lột xác ở côn trùng, kích thích sâu biến thành nhộng, bướm'],['juvenile','ức chế quá trình sâu biến thành nhộng']]);
PL(22,'l',['NB','TH'],{n:'Động vật',p:'phát triển qua biến thái hoàn toàn',g:'Biến thái hoàn toàn: ấu trùng khác hẳn con trưởng thành; châu chấu, gián, tôm biến thái không hoàn toàn'},['bướm','ruồi','muỗi','ong','ếch'],['châu chấu','gián','tôm','ve sầu','bọ ngựa']);
CH(22,{
  q1:['VD',[
    ['Trẻ em thiếu iodine kéo dài có thể bị','chậm lớn, trí tuệ kém phát triển',['khổng lồ','béo phì','dậy thì quá sớm'],'Iodine là nguyên liệu tổng hợp thyroxine.'],
    ['Tuyến yên tiết quá nhiều GH ở tuổi trẻ em gây ra','bệnh khổng lồ',['bệnh lùn','bệnh đái tháo đường type 1','bệnh còi xương'],'Tiết ít GH ở tuổi trẻ em gây bệnh lùn.'],
    ['Cho trẻ tắm nắng vào buổi sáng sớm giúp cơ thể','tổng hợp vitamin D, hấp thụ calcium để phát triển xương',['tổng hợp thyroxine','tăng tiết GH','giảm nhu cầu protein'],'Thiếu vitamin D gây còi xương.'],
    ['Diệt sâu hại lúa nên tập trung vào giai đoạn','sâu non, vì sâu ăn lá mạnh nhất',['nhộng, vì nhộng ăn nhiều lá','bướm, vì bướm ăn lá','trứng, vì trứng hút nhựa cây'],'Bướm chủ yếu hút mật hoa, tham gia sinh sản.']]],
  q2:['TH',[
    ['Thứ tự các giai đoạn phát triển phôi là','phân cắt trứng → phôi nang → phôi vị → phát sinh cơ quan',['phôi vị → phôi nang → phân cắt trứng → phát sinh cơ quan','phát sinh cơ quan → phôi nang → phôi vị','phôi nang → phân cắt trứng → phát sinh cơ quan → phôi vị'],'Từ hợp tử nguyên phân nhiều lần tạo phôi.'],
    ['Nếu nòng nọc bị cắt bỏ tuyến giáp thì','không biến thái thành ếch, kích thước lớn',['biến thành ếch sớm hơn','chết ngay','biến thành ếch khổng lồ'],'Thiếu thyroxine nên không có biến thái.'],
    ['Đặc điểm của phát triển qua biến thái không hoàn toàn là','ấu trùng gần giống con trưởng thành, phải lột xác nhiều lần',['ấu trùng khác hẳn con trưởng thành','con non giống hệt con trưởng thành, không lột xác','có giai đoạn nhộng'],'Ví dụ: châu chấu, gián.']]]});
BT(22,{n1:[['VD','VD'],r=>{const w=r.pick([20,25,30]),a=r.pick([500,600,700,800]),t=r.pick([60,80,90,100]);return{d:`Một con lợn nặng ${w} kg được nuôi trong ${t} ngày, mỗi ngày tăng trung bình ${a} g.`,h:'khối lượng của con lợn sau thời gian nuôi',a:w+a*t/1000,u:'kg',w:[a*t/1000,w+a*t/10000,w+a*t/500],s:`${w} + ${so(a/1000)} · ${t} = ${so(w+a*t/1000)} kg.`}}]});
DB(22,{d1:['VD',r=>({d:`Đồ thị cho biết tốc độ tăng chiều cao trung bình của nam và nữ theo độ tuổi (số liệu minh hoạ).${hinhDuong({x:[8,9,10,11,12,13,14,15,16,17,18],y:[12,3],xl:'Tuổi',yl:'Tăng chiều cao (cm/năm)',d:[['Nữ',[5.5,5.8,6.5,8,7.4,5,2.5,1.2,.6,.3,.1]],['Nam',[5.3,5.2,5.1,5.2,6.2,8.4,9.2,7,4,2,1]]]})}`,i:[
  ['Tốc độ tăng chiều cao không đều theo thời gian.','Tốc độ tăng chiều cao đều nhau ở mọi độ tuổi.','Tăng nhanh nhất ở tuổi dậy thì.'],
  ['Nữ thường dậy thì sớm hơn nam.','Nam thường dậy thì sớm hơn nữ.','Đỉnh tăng trưởng của nữ khoảng 11 tuổi, của nam khoảng 14 tuổi.'],
  ['Hormone sinh trưởng và hormone sinh dục góp phần làm tăng nhanh chiều cao ở tuổi dậy thì.','Insulin là nguyên nhân duy nhất làm tăng nhanh chiều cao ở tuổi dậy thì.','GH, testosterone, estrogen kích thích phát triển xương.'],
  ['Ở tuổi 18, chiều cao tăng rất chậm.','Ở tuổi 18, chiều cao tăng nhanh nhất.','Các đường biểu diễn gần sát trục hoành.']]})]});
CTL(22,{t1:['VD','Sinh trưởng, phát triển ở động vật chịu ảnh hưởng của nhiều nhân tố.',[
  ['Phân biệt phát triển qua biến thái hoàn toàn và không hoàn toàn, cho ví dụ.',[['Hoàn toàn: ấu trùng khác hẳn con trưởng thành, ví dụ bướm, muỗi.',.25],['Không hoàn toàn: ấu trùng gần giống con trưởng thành, lột xác nhiều lần, ví dụ châu chấu.',.25]]],
  ['Nêu hai việc học sinh ở tuổi dậy thì nên làm để phát triển tốt.',[['Ăn đủ chất, ngủ đủ giấc, tập thể dục thường xuyên.',.25],['Giữ vệ sinh cơ thể, không dùng chất kích thích, tìm hiểu kiến thức về sức khoẻ sinh sản.',.25]]]]]});
/* ---------------- Bài 23. Thực hành: Quan sát quá trình biến thái ở động vật ---------------- */
KP(23,'p','NB','quan sát quá trình biến thái ở động vật',[
  ['Sâu bướm và bướm trưởng thành khác nhau cả về hình thái và cách dinh dưỡng.','Sâu bướm và bướm trưởng thành giống nhau về hình thái.','Sâu ăn lá, bướm hút mật hoa.'],
  ['Nhộng là giai đoạn trung gian, cơ thể được cải tổ để tạo bướm.','Nhộng là giai đoạn bướm đẻ trứng.','Trong nhộng, mô cũ bị phân giải, cơ quan mới hình thành.'],
  ['Nòng nọc có đuôi, hô hấp bằng mang.','Nòng nọc có bốn chân, hô hấp bằng phổi ngay từ khi nở.','Chân, phổi hình thành dần trong quá trình biến thái.'],
  ['Phát triển của bướm thuộc kiểu biến thái hoàn toàn.','Phát triển của bướm thuộc kiểu không qua biến thái.','Các giai đoạn: trứng, sâu, nhộng, bướm.'],
  ['Khi sưu tầm nòng nọc cần cẩn thận vì chúng sống ở ao, vũng nước.','Khi sưu tầm nòng nọc nên một mình xuống ao sâu.','Tránh tai nạn đuối nước.'],
  ['Kính lúp giúp quan sát rõ hình thái bên ngoài của sâu, nhộng.','Phải dùng kính hiển vi điện tử mới thấy được sâu và nhộng.','Sâu, nhộng có kích thước nhìn được bằng mắt thường.']]);
BG(23,'b',['NB','TH'],{a:'Trong vòng đời của bướm, đặc điểm của giai đoạn # là',b:'Trong vòng đời của bướm, “#” là đặc điểm của giai đoạn nào?',c:'các giai đoạn trong vòng đời của bướm',p:'Đặc điểm của giai đoạn # là @'},[
  ['trứng','được đẻ trên lá cây, không di chuyển'],['sâu bướm (ấu trùng)','cơ thể hình ống, ăn lá, lột xác nhiều lần'],['nhộng','không ăn, nằm trong vỏ hoặc kén'],['bướm trưởng thành','có cánh, hút mật hoa, giao phối và đẻ trứng']]);
CH(23,{
  q1:['TH',[
    ['Thứ tự biến đổi ở nòng nọc khi biến thái thành ếch là','mọc hai chân sau → mọc hai chân trước → đuôi tiêu biến',['mất đuôi → mọc chân trước → mọc chân sau','mọc chân trước → mất đuôi → mọc chân sau','mất mang → mọc đuôi → mọc chân'],'Đồng thời mang tiêu biến, phổi hình thành.'],
    ['Ý nghĩa thích nghi của phát triển qua biến thái hoàn toàn là','ấu trùng và con trưởng thành không cạnh tranh nhau về thức ăn, nơi ở',['ấu trùng sinh sản nhiều hơn','con trưởng thành không cần ăn','rút ngắn vòng đời còn một ngày'],'Sâu ăn lá, bướm hút mật; nòng nọc sống dưới nước, ếch sống trên cạn.'],
    ['Quan sát châu chấu non và châu chấu trưởng thành, điểm khác nhau rõ nhất là','châu chấu non chưa có cánh hoàn chỉnh, kích thước nhỏ',['châu chấu non không có chân','châu chấu non có dạng hình ống','châu chấu non hô hấp bằng mang'],'Châu chấu biến thái không hoàn toàn.']]],
  q2:['VD',[
    ['Sâu bướm phá hoại cây nhưng bướm trưởng thành có lợi cho cây vì','bướm giúp thụ phấn khi hút mật',['bướm ăn sâu hại','bướm cung cấp phân bón','bướm che bóng cho cây'],'Cần cân nhắc khi diệt bướm.'],
    ['Muốn thu được tơ tằm, phải thu hoạch vào giai đoạn','nhộng nằm trong kén, trước khi ngài cắn kén chui ra',['trứng','tằm mới nở','ngài đã bay ra'],'Ngài chui ra làm đứt sợi tơ.'],
    ['Khi nuôi nòng nọc trong bể để quan sát, sau khi mọc đủ chân cần','đặt thêm chỗ cạn cho ếch con lên',['đổ thêm nước ngập kín','cho vào tủ lạnh','ngừng cho ăn hoàn toàn'],'Ếch con đã thở bằng phổi và da.']]],
  q3:['NB',[
    ['Động vật nào sau đây có giai đoạn nhộng?','muỗi',['châu chấu','ếch','gián'],'Muỗi biến thái hoàn toàn: trứng, loăng quăng, nhộng, muỗi.'],
    ['Ấu trùng của ếch gọi là','nòng nọc',['loăng quăng','sâu','dòi'],'Dòi là ấu trùng của ruồi.'],
    ['Loài nào sau đây phát triển qua biến thái không hoàn toàn?','bọ ngựa',['bướm','ruồi','ong'],'Bọ ngựa non gần giống bọ ngựa trưởng thành.']]]});
PL(23,'l',['NB','TH'],{n:'Đặc điểm',p:'có ở nòng nọc mới nở',kp:'có ở ếch trưởng thành',g:'Nòng nọc sống dưới nước, ếch trưởng thành sống ở nước và cạn'},['có đuôi để bơi','hô hấp bằng mang','sống hoàn toàn dưới nước','chưa có chân'],['có bốn chân','hô hấp bằng phổi và da','ăn côn trùng','không có đuôi']);
BT(23,{n1:[['TH','TH'],r=>{const a=r.int(3,5),b=r.int(12,18),c=r.int(7,10);return{d:`Ở một loài bướm, giai đoạn trứng kéo dài ${a} ngày, giai đoạn sâu ${b} ngày, giai đoạn nhộng ${c} ngày.`,h:'thời gian từ khi trứng được đẻ đến khi bướm chui ra khỏi nhộng',a:a+b+c,u:'ngày',w:[b+c,a+b,a+b+2*c],s:`${a} + ${b} + ${c} = ${a+b+c} ngày.`}}]});
DT(23,{d1:['VD','Một nhóm nuôi sâu xanh bướm trắng trong hộp có lá cải. Sau 10 ngày sâu ngừng ăn, hoá nhộng; 8 ngày sau bướm chui ra, được cho hút nước đường.',[
  ['Đây là kiểu phát triển qua biến thái hoàn toàn.','Đây là kiểu phát triển không qua biến thái.','Có giai đoạn nhộng, sâu khác hẳn bướm.'],
  ['Sâu lột xác nhiều lần để lớn lên.','Sâu lớn lên mà không cần lột xác.','Lớp vỏ cuticle không dãn được.'],
  ['Trong giai đoạn nhộng, cơ thể sâu được biến đổi thành cơ thể bướm.','Trong giai đoạn nhộng, sâu chỉ ngủ, cơ thể không biến đổi.','Các mô cũ bị phân giải, cơ quan mới được tạo ra.'],
  ['Sâu và bướm sử dụng nguồn thức ăn khác nhau.','Sâu và bướm sử dụng cùng một nguồn thức ăn.','Sâu ăn lá cải, bướm hút mật (nước đường).']]]});
HD(23,{h1:['VD','Vì sao nên phun thuốc trừ sâu khi sâu còn nhỏ, không phải khi đã hoá nhộng?','Nhộng có vỏ bọc cứng, không ăn nên thuốc ít tác dụng.',['Nhộng ăn nhiều lá hơn sâu.','Sâu nhỏ có vỏ rất cứng.','Nhộng di chuyển nhanh hơn sâu.'],'Sâu non dễ bị tác động qua đường tiêu hoá và tiếp xúc.']});
CTL(23,{t1:['TH','Bướm và ếch đều phát triển qua biến thái.',[
  ['So sánh hình thái của sâu bướm và bướm trưởng thành.',[['Sâu: thân hình ống, không cánh, miệng kiểu nghiền ăn lá.',.25],['Bướm: có cánh, ba đôi chân dài, miệng dạng vòi hút mật.',.25]]],
  ['Nêu những thay đổi của nòng nọc khi biến thành ếch.',[['Mọc chân sau rồi chân trước, đuôi tiêu biến.',.25],['Mang tiêu biến, phổi hình thành, chuyển lên sống ở cạn.',.25]]]]]});
}
