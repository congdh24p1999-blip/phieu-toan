/* ================================================================
   Khoa học tự nhiên 9 (phần Sinh học) – dạng bổ sung Bài 36 – 51 để bài nào cũng có ít nhất 15 dạng, SGK Kết nối tri thức
   Hậu tố của các dạng bổ sung bắt đầu bằng z để không trùng với sinh9a, 9b.
   Kiểu gene bắt đầu bằng chữ thường phải bọc <i>…</i>: phương án được tự viết hoa chữ đầu, aaBB sẽ thành AaBB.
   ================================================================ */
LY_G=9;
{
/* ---------------- Bài 36. Khái quát về di truyền học ---------------- */
PL(36,'zp',['NB','TH'],{n:'Kiểu gene',p:'là của cơ thể thuần chủng về cả hai cặp gene',kp:'<b>không</b> phải là của cơ thể thuần chủng về cả hai cặp gene',g:'Cơ thể thuần chủng có kiểu gene đồng hợp về tất cả các cặp gene đang xét'},['<i>AABB</i>','<i>AAbb</i>','<i>aaBB</i>','<i>aabb</i>'],['<i>AaBb</i>','<i>AABb</i>','<i>AaBB</i>','<i>Aabb</i>','<i>aaBb</i>']);
DT(36,{zd:['TH','Ở đậu Hà Lan, allele A quy định thân cao, allele a quy định thân thấp; A trội hoàn toàn so với a. Có ba cây mang kiểu gene lần lượt là AA, Aa, aa.',[
  ['Cây AA và cây Aa có cùng kiểu hình.','Cây AA và cây Aa có kiểu hình khác nhau.','A trội hoàn toàn nên cả hai đều thân cao.'],
  ['Cây aa có thân thấp.','Cây aa có thân cao.','Allele lặn chỉ biểu hiện khi ở trạng thái đồng hợp.'],
  ['Có hai cây thuần chủng.','Cả ba cây đều thuần chủng.','Cây AA và cây aa có kiểu gene đồng hợp.'],
  ['Cây Aa tạo ra hai loại giao tử là A và a.','Cây Aa chỉ tạo ra một loại giao tử là Aa.','Mỗi giao tử chỉ nhận một allele của cặp.']]]});
CTL(36,{zt:['TH','Trong một gia đình, bố mẹ đều có da ngăm, người con thứ nhất có da ngăm, người con thứ hai có da trắng hơn bố mẹ.',[
  ['Đặc điểm nào ở trên thể hiện hiện tượng di truyền, đặc điểm nào thể hiện hiện tượng biến dị?',[['Con thứ nhất có da ngăm giống bố mẹ: hiện tượng di truyền.',.25],['Con thứ hai có da trắng hơn, khác bố mẹ: hiện tượng biến dị.',.25]]],
  ['Phân biệt kiểu gene và kiểu hình.',[['Kiểu gene là tổ hợp các gene trong tế bào của cơ thể.',.25],['Kiểu hình là tổ hợp các tính trạng của cơ thể biểu hiện ra bên ngoài.',.25]]]]]});
/* ---------------- Bài 40. Dịch mã ---------------- */
DT(40,{zd:['VD','Một phân tử mRNA dùng để dịch mã có đoạn mã hoá gồm 300 nucleotide, tính từ codon mở đầu AUG đến hết codon kết thúc UAA.',[
  ['Đoạn mã hoá này có 100 codon.','Đoạn mã hoá này có 300 codon.','300 : 3 = 100 codon.'],
  ['Codon UAA không quy định amino acid nào.','Codon UAA quy định methionine.','UAA là codon kết thúc; AUG mới mã hoá methionine.'],
  ['Khi dịch mã xong, chuỗi polypeptide vừa được tổng hợp có 99 amino acid.','Khi dịch mã xong, chuỗi polypeptide vừa được tổng hợp có 100 amino acid.','Codon kết thúc không mã hoá amino acid nên còn 100 − 1 = 99.'],
  ['Quá trình dịch mã phân tử mRNA này cần có tRNA và ribosome.','Quá trình dịch mã phân tử mRNA này diễn ra trên phân tử DNA.','Ribosome là nơi dịch mã, tRNA vận chuyển amino acid.']]]});
/* ---------------- Bài 41. Đột biến gene ---------------- */
BG(41,'zg',['TH','VD'],{a:'Dạng đột biến # làm gene thay đổi như thế nào?',b:'Dạng đột biến nào sau đây làm gene #?',c:'hậu quả của các dạng đột biến điểm đối với gene',p:'Dạng đột biến # làm gene @'},[
  ['mất một cặp A – T','ngắn đi và giảm 2 liên kết hydrogen'],['thêm một cặp G – C','dài thêm và tăng 3 liên kết hydrogen'],['thay cặp A – T bằng cặp G – C','có chiều dài không đổi và tăng 1 liên kết hydrogen'],['thay cặp G – C bằng cặp A – T','có chiều dài không đổi và giảm 1 liên kết hydrogen']]);
CH(41,{zc:['TH',[
  ['Đột biến gene có thể không làm thay đổi protein vì','nhiều codon khác nhau có thể cùng mã hoá một amino acid',['gene không liên quan đến protein','protein được tạo ra trực tiếp từ DNA mà không cần mRNA','đột biến gene luôn được sửa chữa'],'Codon mới có thể vẫn mã hoá đúng amino acid cũ.'],
  ['Biện pháp nào sau đây giúp hạn chế phát sinh đột biến gene ở người?','sử dụng thuốc bảo vệ thực vật đúng quy định và tránh tiếp xúc với hoá chất độc',['tăng cường chụp X-quang khi không cần thiết','ăn thực phẩm bị mốc','phơi nắng gắt giữa trưa nhiều giờ'],'Hoá chất độc, tia X, tia tử ngoại, độc tố nấm mốc đều có thể gây đột biến.'],
  ['Đột biến gene được coi là nguyên liệu của tiến hoá và chọn giống vì','tạo ra các allele mới',['luôn làm tăng sức sống của sinh vật','luôn làm tăng số lượng nhiễm sắc thể','làm mọi cá thể giống hệt nhau'],'Allele mới tạo nên sự đa dạng di truyền của quần thể.']]]});
DT(41,{zd:['VD','Đoạn mạch của gene bình thường có trình tự 5′…ATG CCA GTT…3′. Sau đột biến, đoạn này có trình tự 5′…ATG CTA GTT…3′. Các phần khác của gene không đổi.',[
  ['Đây là dạng đột biến thay thế một cặp nucleotide.','Đây là dạng đột biến mất một cặp nucleotide.','Nucleotide C ở vị trí thứ năm được thay bằng T, chiều dài không đổi.'],
  ['Số nucleotide của gene không thay đổi.','Số nucleotide của gene giảm đi 2.','Thay thế không làm thay đổi tổng số nucleotide.'],
  ['Số liên kết hydrogen của gene giảm 1.','Số liên kết hydrogen của gene tăng 1.','Cặp C – G (3 liên kết) được thay bằng cặp T – A (2 liên kết).'],
  ['Đột biến này có thể làm thay đổi một amino acid trong chuỗi polypeptide.','Đột biến này chắc chắn làm thay đổi tất cả amino acid trong chuỗi polypeptide.','Chỉ một bộ ba bị thay đổi.']]]});
CTL(41,{zt:['VD','Một gene có 1 500 cặp nucleotide bị đột biến điểm. Gene sau đột biến có 1 499 cặp nucleotide.',[
  ['Đây là dạng đột biến nào? Tổng số nucleotide của gene sau đột biến là bao nhiêu?',[['Mất một cặp nucleotide.',.25],['Tổng số nucleotide: 1 499 · 2 = 2 998.',.25]]],
  ['Vì sao đột biến này thường gây hậu quả lớn hơn đột biến thay thế một cặp nucleotide?',[['Mất một cặp nucleotide làm khung đọc các bộ ba thay đổi từ vị trí đột biến trở đi.',.25],['Nhiều amino acid trong protein bị thay đổi, còn đột biến thay thế thường chỉ ảnh hưởng một bộ ba.',.25]]]]]});
/* ---------------- Bài 42. Nhiễm sắc thể ---------------- */
PL(42,'zp',['NB','TH'],{n:'Tế bào',p:'có bộ nhiễm sắc thể đơn bội (n) trong điều kiện bình thường',kp:'có bộ nhiễm sắc thể lưỡng bội (2n) trong điều kiện bình thường',g:'Giao tử có bộ nhiễm sắc thể đơn bội; hợp tử và tế bào sinh dưỡng có bộ nhiễm sắc thể lưỡng bội'},['tinh trùng của người','trứng của gà','tinh trùng của bò','trứng của ruồi giấm'],['tế bào da của người','tế bào gan của chuột','hợp tử của người','tế bào lá ngô','tế bào cơ của bò']);
CH(42,{zc:['TH',[
  ['Hai nhiễm sắc thể trong một cặp tương đồng có đặc điểm nào sau đây?','giống nhau về hình dạng, kích thước; một chiếc có nguồn gốc từ bố, một chiếc từ mẹ',['luôn khác nhau về hình dạng, kích thước','đều có nguồn gốc từ bố','chỉ có ở giao tử'],'Cặp tương đồng được tạo thành khi giao tử của bố và của mẹ kết hợp.'],
  ['Khi quan sát, đếm được 24 cặp nhiễm sắc thể trong tế bào sinh dưỡng của tinh tinh. Số nhiễm sắc thể trong trứng của tinh tinh là','24',['48','12','96'],'2n = 48 nên n = 24.'],
  ['Trên nhiễm sắc thể, mỗi gene nằm ở một vị trí xác định gọi là','locus',['tâm động','chromatid','nucleosome'],'Vị trí của gene trên nhiễm sắc thể gọi là locus.']]]});
DT(42,{zd:['TH','Bộ nhiễm sắc thể 2n của một số loài: người 46, tinh tinh 48, gà 78, ruồi giấm 8, ngô 20.',[
  ['Trong tế bào sinh dưỡng của ngô có 10 cặp nhiễm sắc thể tương đồng.','Trong tế bào sinh dưỡng của ngô có 20 cặp nhiễm sắc thể tương đồng.','20 : 2 = 10 cặp.'],
  ['Trứng của gà có 39 nhiễm sắc thể.','Trứng của gà có 78 nhiễm sắc thể.','n = 78 : 2 = 39.'],
  ['Số lượng nhiễm sắc thể không phản ánh mức độ tiến hoá của loài.','Loài có càng nhiều nhiễm sắc thể thì càng tiến hoá.','Gà có 78 nhiễm sắc thể nhưng không tiến hoá hơn người.'],
  ['Mỗi loài có bộ nhiễm sắc thể đặc trưng.','Các loài đều có bộ nhiễm sắc thể giống nhau.','Khác nhau về số lượng, hình dạng, cấu trúc.']]]});
/* ---------------- Bài 44. Nhiễm sắc thể giới tính ---------------- */
BG(44,'zg',['TH','TH'],{a:'Đối với sự phân hoá giới tính, # có ảnh hưởng nào sau đây?',b:'Yếu tố nào sau đây có ảnh hưởng: #?',c:'các yếu tố ảnh hưởng đến sự phân hoá giới tính',p:'Đối với sự phân hoá giới tính, # có ảnh hưởng: @'},[
  ['nhiệt độ ấp trứng','làm thay đổi tỉ lệ con đực, con cái ở rùa con mới nở'],['hormone sinh dục đực','có thể làm cá vàng cái chuyển thành cá đực'],['việc hun khói','làm tăng tỉ lệ hoa cái ở dưa chuột'],['ánh sáng cường độ yếu','làm giảm tỉ lệ hoa đực ở cây thầu dầu']]);
PL(44,'zp',['TH','TH'],{n:'Cá thể',p:'có cặp nhiễm sắc thể giới tính gồm hai chiếc giống nhau',kp:'có cặp nhiễm sắc thể giới tính gồm hai chiếc khác nhau',g:'Ở người, thú, ruồi giấm: cái XX, đực XY; ở chim: đực ZZ, cái ZW'},['người nữ','gà trống','ruồi giấm cái','bò cái','chim bồ câu trống'],['người nam','gà mái','ruồi giấm đực','bò đực','vịt mái']);
/* ---------------- Bài 45. Di truyền liên kết ---------------- */
KP(45,'zk','TH','thí nghiệm của Morgan trên ruồi giấm',[
  ['Khi lai ruồi thân xám, cánh dài thuần chủng với ruồi thân đen, cánh cụt, F1 đều thân xám, cánh dài.','Khi lai ruồi thân xám, cánh dài thuần chủng với ruồi thân đen, cánh cụt, F1 đều thân đen, cánh cụt.','Thân xám, cánh dài là các tính trạng trội.'],
  ['Morgan cho ruồi đực F1 lai với ruồi cái thân đen, cánh cụt.','Morgan cho ruồi đực F1 lai với ruồi cái thân xám, cánh dài thuần chủng.','Đây là phép lai phân tích.'],
  ['Lai phân tích ruồi đực F1 cho tỉ lệ 1 : 1 với hai loại kiểu hình.','Lai phân tích ruồi đực F1 cho tỉ lệ 1 : 1 : 1 : 1 với bốn loại kiểu hình.','Tỉ lệ 1 : 1 : 1 : 1 là của trường hợp phân li độc lập.'],
  ['Ruồi đực F1 tạo ra hai loại giao tử với tỉ lệ bằng nhau.','Ruồi đực F1 tạo ra bốn loại giao tử với tỉ lệ bằng nhau.','Hai cặp gene cùng nằm trên một cặp nhiễm sắc thể nên di truyền cùng nhau.'],
  ['Gene quy định màu thân và gene quy định độ dài cánh cùng nằm trên một nhiễm sắc thể.','Gene quy định màu thân và gene quy định độ dài cánh nằm trên hai cặp nhiễm sắc thể khác nhau.','Vì vậy hai tính trạng luôn di truyền cùng nhau trong thí nghiệm này.'],
  ['Ruồi giấm dễ nuôi, vòng đời ngắn, đẻ nhiều nên thuận lợi cho nghiên cứu di truyền.','Ruồi giấm khó nuôi, vòng đời rất dài nên ít được dùng nghiên cứu di truyền.','Ruồi giấm còn có số lượng nhiễm sắc thể ít (2n = 8).']]);
CH(45,{zc:['TH',[
  ['Các gene nằm trên cùng một nhiễm sắc thể thường','phân li cùng nhau về giao tử',['luôn phân li độc lập với nhau','không được truyền cho đời con','chuyển sang nhiễm sắc thể khác sau mỗi thế hệ'],'Nhiễm sắc thể phân li kéo theo các gene nằm trên nó.'],
  ['Trong một phép lai phân tích cây dị hợp hai cặp gene, đời con có 4 loại kiểu hình tỉ lệ 1 : 1 : 1 : 1. Hai cặp gene này','nằm trên hai cặp nhiễm sắc thể khác nhau',['liên kết hoàn toàn trên một cặp nhiễm sắc thể','không nằm trên nhiễm sắc thể','cùng là một gene'],'Tỉ lệ 1 : 1 : 1 : 1 là dấu hiệu của phân li độc lập.'],
  ['So với phân li độc lập, di truyền liên kết làm số biến dị tổ hợp ở đời con','ít hơn',['nhiều hơn','nhiều gấp đôi','luôn bằng nhau'],'Các gene liên kết di truyền cùng nhau nên ít tổ hợp mới.']]],
  zv:['VD',[
  ['Ở một loài cây, gene quy định khả năng kháng bệnh và gene quy định năng suất cao liên kết hoàn toàn với nhau. Người chọn giống có lợi thế nào sau đây?','chọn cây kháng bệnh thì thường chọn được luôn cây năng suất cao',['cây nào cũng kháng bệnh','không cần chọn lọc nữa','hai đặc điểm này không bao giờ di truyền cho đời sau'],'Hai tính trạng tốt luôn đi cùng nhau.'],
  ['Cho cơ thể dị hợp hai cặp gene (liên kết hoàn toàn) lai phân tích thu được 200 cá thể con. Theo lí thuyết, mỗi loại kiểu hình có khoảng bao nhiêu cá thể?','100',['50','150','200'],'Có hai loại kiểu hình với tỉ lệ 1 : 1 nên mỗi loại 200 : 2 = 100.'],
  ['Cho cơ thể dị hợp hai cặp gene phân li độc lập lai phân tích thu được 200 cá thể con. Theo lí thuyết, mỗi loại kiểu hình có khoảng bao nhiêu cá thể?','50',['100','150','25'],'Có bốn loại kiểu hình với tỉ lệ 1 : 1 : 1 : 1 nên mỗi loại 200 : 4 = 50.']]]});
DT(45,{zd:['VD','Ở cà chua, thân cao (A) trội so với thân thấp (a), quả đỏ (B) trội so với quả vàng (b). Lai phân tích cây dị hợp hai cặp gene X thu được 100 cây thân cao, quả đỏ và 98 cây thân thấp, quả vàng.',[
  ['Tỉ lệ kiểu hình ở đời con xấp xỉ 1 : 1.','Tỉ lệ kiểu hình ở đời con xấp xỉ 1 : 1 : 1 : 1.','100 : 98 ≈ 1 : 1.'],
  ['Kết quả phù hợp với trường hợp hai cặp gene liên kết với nhau.','Kết quả phù hợp với trường hợp hai cặp gene phân li độc lập.','Phân li độc lập sẽ cho bốn loại kiểu hình.'],
  ['Cây X tạo ra hai loại giao tử.','Cây X tạo ra bốn loại giao tử.','Đời con chỉ có hai loại kiểu hình trong phép lai phân tích.'],
  ['Ở cây X, allele A và allele B cùng nằm trên một nhiễm sắc thể.','Ở cây X, allele A và allele b cùng nằm trên một nhiễm sắc thể.','Đời con có cây cao, đỏ và cây thấp, vàng nên A đi cùng B, a đi cùng b.']]]});
CTL(45,{zt:['TH','Morgan đã chọn ruồi giấm làm đối tượng nghiên cứu di truyền.',[
  ['Nêu hai đặc điểm của ruồi giấm thuận lợi cho nghiên cứu di truyền.',[['Dễ nuôi trong ống nghiệm, vòng đời ngắn.',.25],['Đẻ nhiều, có nhiều biến dị dễ quan sát (hoặc số lượng nhiễm sắc thể ít).',.25]]],
  ['Di truyền liên kết là gì? Nêu một ứng dụng trong chọn giống.',[['Là hiện tượng các gene cùng nằm trên một nhiễm sắc thể có xu hướng di truyền cùng nhau.',.25],['Chọn được những nhóm tính trạng tốt luôn đi kèm với nhau.',.25]]]]]});
/* ---------------- Bài 46. Đột biến nhiễm sắc thể ---------------- */
BG(46,'zg',['NB','TH'],{a:'Dạng đột biến cấu trúc nhiễm sắc thể # có đặc điểm nào sau đây?',b:'Dạng đột biến cấu trúc nhiễm sắc thể nào sau đây có đặc điểm #?',c:'các dạng đột biến cấu trúc nhiễm sắc thể',p:'Dạng đột biến # có đặc điểm @'},[
  ['mất đoạn','một đoạn nhiễm sắc thể bị đứt ra và mất đi'],['lặp đoạn','một đoạn nhiễm sắc thể xuất hiện hai hay nhiều lần'],['đảo đoạn','một đoạn nhiễm sắc thể đứt ra, quay ngược 180° rồi gắn lại'],['chuyển đoạn','một đoạn nhiễm sắc thể đứt ra và gắn vào vị trí khác hoặc nhiễm sắc thể khác']]);
CH(46,{zc:['TH',[
  ['Hội chứng mèo kêu ở người do dạng đột biến nào sau đây gây ra?','mất một đoạn ở nhiễm sắc thể số 5',['thừa một nhiễm sắc thể số 21','thiếu một nhiễm sắc thể X','đột biến một gene lặn trên nhiễm sắc thể thường'],'Đây là đột biến cấu trúc nhiễm sắc thể.'],
  ['Cây chuối nhà (3n) thường không có hạt vì','không tạo được giao tử bình thường',['không có hoa','không có nhiễm sắc thể','luôn bị sâu bệnh'],'Thể tam bội giảm phân rối loạn nên hầu như bất thụ.'],
  ['Một loài có 2n = 24. Thể tứ bội của loài này có số nhiễm sắc thể trong tế bào sinh dưỡng là','48',['36','26','25'],'n = 12 nên 4n = 48.']]]});
DT(46,{zd:['VD','Củ cải đường lưỡng bội có 2n = 18. Quan sát tế bào rễ của ba cây củ cải đường: cây 1 có 18 nhiễm sắc thể, cây 2 có 27 nhiễm sắc thể, cây 3 có 19 nhiễm sắc thể.',[
  ['Cây 2 là thể tam bội.','Cây 2 là thể tứ bội.','n = 9 nên 27 = 3n.'],
  ['Cây 3 mang đột biến lệch bội.','Cây 3 mang đột biến đa bội.','19 = 2n + 1, chỉ thừa một nhiễm sắc thể ở một cặp.'],
  ['Cây 1 có bộ nhiễm sắc thể bình thường của loài.','Cây 1 mang đột biến số lượng nhiễm sắc thể.','Cây 1 có đủ 2n = 18.'],
  ['Cây 2 thường có cơ quan sinh dưỡng to, sinh trưởng mạnh.','Cây 2 thường nhỏ hơn và sinh trưởng kém hơn cây 1.','Thể đa bội tổng hợp chất hữu cơ mạnh hơn.']]]});
/* ---------------- Bài 47. Di truyền học với con người ---------------- */
BG(47,'zg',['NB','TH'],{a:'# ở người có nguyên nhân nào sau đây?',b:'Bệnh hoặc hội chứng nào sau đây ở người có nguyên nhân là #?',c:'nguyên nhân của một số bệnh, hội chứng di truyền',p:'# ở người có nguyên nhân là @'},[
  ['hội chứng Down','thừa một nhiễm sắc thể số 21'],['hội chứng Turner','thiếu một nhiễm sắc thể giới tính X'],['hội chứng mèo kêu','mất một đoạn trên nhiễm sắc thể số 5'],['bệnh bạch tạng','đột biến gene lặn trên nhiễm sắc thể thường']]);
DT(47,{zd:['VD','Bệnh bạch tạng do gene lặn a trên nhiễm sắc thể thường quy định, allele A quy định da bình thường. Một cặp vợ chồng da bình thường sinh con đầu lòng bị bạch tạng.',[
  ['Cả vợ và chồng đều có kiểu gene Aa.','Cả vợ và chồng đều có kiểu gene AA.','Con aa nhận một allele a từ bố và một allele a từ mẹ.'],
  ['Xác suất sinh con bị bệnh ở mỗi lần sinh là 25%.','Xác suất sinh con bị bệnh ở mỗi lần sinh là 50%.','Aa × Aa cho 1/4 aa.'],
  ['Con da bình thường của cặp vợ chồng này có thể mang allele a.','Con da bình thường của cặp vợ chồng này chắc chắn không mang allele a.','Kiểu gene có thể là AA hoặc Aa.'],
  ['Bệnh có thể gặp ở cả con trai và con gái.','Bệnh chỉ gặp ở con trai.','Gene nằm trên nhiễm sắc thể thường.']]]});
/* ---------------- Bài 48. Ứng dụng công nghệ di truyền ---------------- */
PL(48,'zp',['TH','TH'],{n:'Trường hợp',p:'là sinh vật biến đổi gene (được chuyển gene bằng công nghệ di truyền)',kp:'<b>không</b> phải là sinh vật biến đổi gene',g:'Sinh vật biến đổi gene mang gene được chuyển vào bằng công nghệ di truyền; lai giống, nuôi cấy mô, gây đa bội không phải là chuyển gene'},['ngô Bt kháng sâu','lúa vàng tổng hợp β-carotene','vi khuẩn <i>E. coli</i> mang gene insulin của người','cây đu đủ được chuyển gene kháng virus'],['dưa hấu tam bội không hạt','ngô lai F1','cây phong lan nhân giống bằng nuôi cấy mô','các giống cải bắp, súp lơ','bò lai giữa bò vàng Việt Nam và bò ngoại']);
CH(48,{zc:['TH',[
  ['Để xác định hai người có quan hệ cha con hay không, phương pháp chính xác nhất hiện nay là','phân tích DNA',['so sánh nhóm máu','so sánh khuôn mặt','so sánh màu tóc'],'Con nhận một nửa DNA từ cha, một nửa từ mẹ.'],
  ['Sản xuất insulin nhờ vi khuẩn mang gene người có ưu điểm nào sau đây?','tạo được lượng lớn insulin với giá thành hạ',['không cần đến công nghệ di truyền','insulin tạo ra có thể chữa mọi loại bệnh','vi khuẩn trở thành tế bào người'],'Vi khuẩn sinh sản nhanh nên tạo nhiều sản phẩm trong thời gian ngắn.'],
  ['Hành vi nào sau đây vi phạm đạo đức sinh học?','dùng công nghệ di truyền để nhân bản người',['tạo giống lúa chịu hạn','sản xuất vaccine tái tổ hợp','phân tích DNA để tìm người thân thất lạc'],'Nhân bản người bị cấm ở nhiều nước vì vấn đề đạo đức.']]]});
DT(48,{zd:['TH','Quy trình tạo vi khuẩn sản xuất insulin người: (1) tách gene insulin của người và tách plasmid từ vi khuẩn; (2) nối gene vào plasmid tạo DNA tái tổ hợp; (3) đưa DNA tái tổ hợp vào vi khuẩn; (4) nuôi vi khuẩn, thu insulin.',[
  ['Plasmid đóng vai trò là thể truyền.','Plasmid đóng vai trò là tế bào nhận.','Tế bào nhận là vi khuẩn ở bước 3.'],
  ['DNA tái tổ hợp gồm DNA của người và DNA của vi khuẩn.','DNA tái tổ hợp chỉ gồm DNA của người.','Gene insulin của người được nối với plasmid của vi khuẩn.'],
  ['Vi khuẩn nhận gene insulin có thể tổng hợp insulin người.','Vi khuẩn nhận gene insulin không thể tổng hợp protein của người.','Các sinh vật dùng chung mã di truyền nên gene người hoạt động được trong vi khuẩn.'],
  ['Insulin thu được dùng để điều trị bệnh tiểu đường.','Insulin thu được dùng để điều trị bệnh bạch tạng.','Insulin làm giảm lượng đường trong máu.']]]});
CTL(48,{zt:['TH','Công nghệ di truyền được ứng dụng trong nhiều lĩnh vực.',[
  ['Nêu một ứng dụng trong y tế và một ứng dụng trong pháp y.',[['Y tế: sản xuất insulin, vaccine tái tổ hợp, chẩn đoán bệnh di truyền…',.25],['Pháp y: phân tích DNA để xác định huyết thống, truy tìm tội phạm…',.25]]],
  ['Vì sao cần đánh giá an toàn trước khi trồng đại trà cây biến đổi gene?',[['Gene chuyển có thể phát tán sang cây họ hàng, ảnh hưởng đến đa dạng sinh học.',.25],['Cần kiểm tra ảnh hưởng đến sức khoẻ người sử dụng và các sinh vật khác.',.25]]]]]});
/* ---------------- Bài 49. Tiến hoá và các hình thức chọn lọc ---------------- */
KP(49,'zk','TH','so sánh chọn lọc nhân tạo và chọn lọc tự nhiên',[
  ['Chọn lọc nhân tạo dựa trên nhu cầu, thị hiếu của con người.','Chọn lọc nhân tạo dựa trên khả năng thích nghi với môi trường hoang dã.','Con người giữ lại cá thể mang đặc điểm mình mong muốn.'],
  ['Kết quả của chọn lọc tự nhiên là quần thể sinh vật thích nghi với môi trường.','Kết quả của chọn lọc tự nhiên là các giống vật nuôi năng suất cao.','Giống vật nuôi, cây trồng là kết quả của chọn lọc nhân tạo.'],
  ['Chọn lọc nhân tạo thường tạo ra kết quả nhanh hơn chọn lọc tự nhiên.','Chọn lọc nhân tạo luôn cần hàng triệu năm mới có kết quả.','Con người chủ động chọn và nhân giống qua từng thế hệ.'],
  ['Cả hai hình thức chọn lọc đều dựa trên các biến dị di truyền có sẵn.','Cả hai hình thức chọn lọc đều không cần đến biến dị di truyền.','Không có biến dị thì không có gì để chọn lọc.'],
  ['Đặc điểm có lợi cho con người ở vật nuôi có thể bất lợi cho chính vật nuôi khi sống ngoài tự nhiên.','Mọi đặc điểm do chọn lọc nhân tạo tạo ra đều giúp sinh vật sống tốt ngoài tự nhiên.','Ví dụ: gà siêu thịt nặng nề, khó lẩn tránh kẻ thù.'],
  ['Chọn lọc tự nhiên diễn ra ở mọi loài sinh vật.','Chọn lọc tự nhiên chỉ diễn ra ở vật nuôi, cây trồng.','Môi trường luôn tác động lên mọi sinh vật.']]);
CH(49,{zc:['TH',[
  ['Từ một giống gà rừng, con người tạo ra gà chọi, gà siêu trứng, gà cảnh nhờ','chọn lọc nhân tạo theo các mục đích khác nhau',['chọn lọc tự nhiên trong rừng','cho gà ăn các loại thức ăn khác nhau','các giống gà tự biến đổi theo ý mình'],'Mỗi mục đích chọn lọc giữ lại những biến dị khác nhau.'],
  ['Trên một hòn đảo có gió rất mạnh, côn trùng có cánh ngắn hoặc không cánh chiếm đa số vì','côn trùng cánh dài, bay cao dễ bị gió cuốn ra biển',['gió làm cánh của côn trùng ngắn lại','côn trùng tự làm cánh ngắn đi cho phù hợp','thức ăn trên đảo làm cánh không mọc'],'Chọn lọc tự nhiên giữ lại các cá thể có kiểu hình thích nghi.'],
  ['Việc nào sau đây giúp làm chậm quá trình kháng thuốc của sâu hại?','luân phiên các loại thuốc và kết hợp dùng thiên địch',['tăng liều thuốc sau mỗi vụ','chỉ dùng một loại thuốc trong nhiều năm','phun thuốc khi không có sâu'],'Thay đổi áp lực chọn lọc nên cá thể kháng một loại thuốc không chiếm ưu thế lâu dài.']]]});
DT(49,{zd:['VD','Người ta phun cùng một loại thuốc trừ sâu cho một ruộng rau trong năm vụ. Tỉ lệ sâu chết sau mỗi vụ lần lượt là 95%, 88%, 70%, 52%, 35%.',[
  ['Hiệu quả của thuốc giảm dần qua các vụ.','Hiệu quả của thuốc tăng dần qua các vụ.','Tỉ lệ sâu chết giảm từ 95% xuống 35%.'],
  ['Các con sâu kháng thuốc sống sót và sinh sản nhiều hơn.','Thuốc trừ sâu tạo ra gene kháng thuốc theo nhu cầu của sâu.','Biến dị kháng thuốc có sẵn, thuốc chỉ đóng vai trò chọn lọc.'],
  ['Đây là một ví dụ về chọn lọc tự nhiên.','Đây là một ví dụ về chọn lọc nhân tạo theo ý muốn của con người.','Con người không chủ định tạo ra sâu kháng thuốc.'],
  ['Tỉ lệ cá thể mang gene kháng thuốc trong quần thể sâu tăng lên.','Tỉ lệ cá thể mang gene kháng thuốc trong quần thể sâu không đổi.','Cá thể kháng thuốc để lại nhiều con cháu hơn.']]]});
/* ---------------- Bài 50. Cơ chế tiến hoá ---------------- */
BG(50,'zg',['TH','TH'],{a:'Theo thuyết tiến hoá tổng hợp hiện đại, # được hiểu là gì?',b:'Theo thuyết tiến hoá tổng hợp hiện đại, khái niệm nào sau đây chỉ #?',c:'các khái niệm trong thuyết tiến hoá tổng hợp hiện đại',p:'Theo thuyết tiến hoá tổng hợp hiện đại, # là @'},[
  ['tiến hoá nhỏ','quá trình biến đổi tần số allele, thành phần kiểu gene của quần thể'],['tiến hoá lớn','quá trình hình thành các đơn vị phân loại trên loài'],['di – nhập gene','sự trao đổi cá thể hoặc giao tử giữa các quần thể cùng loài'],['yếu tố ngẫu nhiên','sự kiện như thiên tai, dịch bệnh làm thay đổi đột ngột tần số allele']]);
CH(50,{zc:['TH',[
  ['Nhà khoa học nào sau đây là tác giả của tác phẩm “Nguồn gốc các loài”?','Charles Darwin',['Jean-Baptiste Lamarck','Gregor Mendel','Thomas Hunt Morgan'],'Darwin công bố tác phẩm này năm 1859.'],
  ['Quan niệm nào sau đây là của Lamarck?','đặc điểm thu được do thường xuyên sử dụng cơ quan được di truyền cho đời sau',['chọn lọc tự nhiên giữ lại biến dị có lợi','quần thể là đơn vị tiến hoá','đột biến tạo ra allele mới'],'Lamarck cho rằng cơ quan dùng nhiều thì phát triển và đặc điểm đó di truyền được.'],
  ['Theo Darwin, các loài sinh vật ngày nay','có chung nguồn gốc, đa dạng dần do chọn lọc tự nhiên',['xuất hiện cùng một lúc và không thay đổi','biến đổi theo ý muốn của từng cá thể','được hình thành từ các nguồn gốc hoàn toàn khác nhau'],'Từ một tổ tiên chung, chọn lọc theo nhiều hướng tạo ra nhiều loài.']]],
  zv:['TH',[
  ['Nhân tố nào sau đây làm tăng tần số allele quy định kiểu hình thích nghi trong quần thể?','chọn lọc tự nhiên',['yếu tố ngẫu nhiên','giao phối không ngẫu nhiên','đột biến'],'Chọn lọc tự nhiên là nhân tố có hướng.'],
  ['Một trận lũ cuốn trôi phần lớn cá thể của một quần thể thỏ, số còn lại ngẫu nhiên đa số có lông trắng. Nhân tố tiến hoá tác động ở đây là','yếu tố ngẫu nhiên',['chọn lọc nhân tạo','di – nhập gene','đột biến'],'Cá thể sống sót do may rủi, không do thích nghi hơn.'],
  ['Phấn hoa từ ruộng ngô này bay sang thụ phấn cho ruộng ngô khác là ví dụ về','di – nhập gene',['đột biến','yếu tố ngẫu nhiên','chọn lọc tự nhiên'],'Giao tử được trao đổi giữa hai quần thể.']]]});
DT(50,{zd:['VD','Một quần thể bọ cánh cứng sống trên nền đất nâu có con màu xanh và con màu nâu. Chim ăn sâu dễ phát hiện con màu xanh hơn. Sau nhiều thế hệ, tỉ lệ con màu nâu tăng từ 30% lên 85%.',[
  ['Chọn lọc tự nhiên đã tác động lên quần thể bọ cánh cứng.','Chọn lọc nhân tạo đã tác động lên quần thể bọ cánh cứng.','Môi trường, cụ thể là chim ăn sâu, thực hiện sự chọn lọc.'],
  ['Allele quy định màu nâu có tần số tăng lên.','Allele quy định màu nâu có tần số giảm đi.','Con màu nâu sống sót và sinh sản nhiều hơn.'],
  ['Theo Darwin, các biến dị màu sắc đã có trước khi chọn lọc tác động.','Theo Darwin, con màu xanh tự đổi sang màu nâu để lẩn trốn.','Biến dị phát sinh vô hướng, không theo nhu cầu của sinh vật.'],
  ['Nếu nền đất phủ đầy cỏ xanh, con màu xanh có thể trở nên có lợi.','Dù môi trường thay đổi, con màu nâu luôn có lợi nhất.','Đặc điểm thích nghi chỉ hợp lí trong môi trường nhất định.']]]});
CTL(50,{zt:['TH','Thuyết tiến hoá tổng hợp hiện đại giải thích sự tiến hoá của sinh vật dựa trên quần thể.',[
  ['Kể tên bốn nhân tố tiến hoá.',[['Kể đúng hai nhân tố, ví dụ: đột biến, di – nhập gene.',.25],['Kể đúng thêm hai nhân tố, ví dụ: chọn lọc tự nhiên, yếu tố ngẫu nhiên (hoặc giao phối không ngẫu nhiên).',.25]]],
  ['Phân biệt tiến hoá nhỏ và tiến hoá lớn.',[['Tiến hoá nhỏ: biến đổi tần số allele, thành phần kiểu gene của quần thể, dẫn đến hình thành loài mới.',.25],['Tiến hoá lớn: hình thành các đơn vị phân loại trên loài như chi, họ, bộ.',.25]]]]]});
/* ---------------- Bài 51. Sự phát sinh, phát triển sự sống ---------------- */
BG(51,'zg',['TH','TH'],{a:'Dạng người # có đặc điểm nào sau đây?',b:'Dạng người nào sau đây có đặc điểm #?',c:'các dạng người trong quá trình phát sinh loài người',p:'Dạng người # có đặc điểm @'},[
  ['<i>Australopithecus</i>','đi bằng hai chân, thân hơi khom, biết dùng cành cây, hòn đá để tự vệ'],['<i>Homo habilis</i>','còn gọi là người khéo léo, bắt đầu biết chế tạo công cụ bằng đá'],['<i>Homo neanderthalensis</i>','thuộc người cận đại, dùng lửa thông thạo, đã tuyệt chủng khoảng 40 000 năm trước'],['<i>Homo sapiens</i>','có nền văn hoá phức tạp, có mầm mống mĩ thuật và tôn giáo']]);
KP(51,'zk','TH','quá trình phát sinh và phát triển sự sống',[
  ['Lớp màng phospholipid kép là tiền thân của màng tế bào.','Lớp màng cellulose là tiền thân của màng tế bào.','Màng kép hình thành ở giai đoạn tiến hoá tiền sinh học.'],
  ['RNA được cho là vật liệu di truyền xuất hiện trước DNA.','DNA được cho là vật liệu di truyền xuất hiện trước RNA.','RNA vừa mang thông tin vừa có thể xúc tác, sau đó làm khuôn tổng hợp DNA.'],
  ['Cơ thể nhân thực đầu tiên là cơ thể đơn bào.','Cơ thể nhân thực đầu tiên là cơ thể đa bào.','Sinh vật đa bào xuất hiện sau.'],
  ['Sinh vật đa bào đầu tiên là dạng tảo nhỏ.','Sinh vật đa bào đầu tiên là cá.','Dạng này sống cách đây khoảng 1,8 tỉ năm.'],
  ['Các chất hữu cơ phức tạp như protein, nucleic acid được tạo thành từ các chất hữu cơ đơn giản.','Các chất hữu cơ phức tạp được tạo thành trước các chất hữu cơ đơn giản.','Tiến hoá hoá học đi từ đơn giản đến phức tạp.'],
  ['Sau mỗi đợt tuyệt chủng hàng loạt, các loài sống sót có thể tiến hoá thành nhiều loài mới.','Sau mỗi đợt tuyệt chủng hàng loạt, sinh giới ngừng tiến hoá.','Các loài mới phát sinh, thích nghi với điều kiện mới.']]);
CH(51,{zc:['TH',[
  ['Trong sơ đồ hình thành sinh vật nhân thực, vi khuẩn hiếu khí sống trong tế bào cổ được cho là nguồn gốc của','ti thể',['nhân tế bào','ribosome','thành tế bào'],'Vi khuẩn hiếu khí cộng sinh dần trở thành ti thể.'],
  ['Trong sơ đồ hình thành sinh vật nhân thực, vi khuẩn quang hợp sống trong tế bào cổ được cho là nguồn gốc của','lục lạp',['ti thể','nhân tế bào','không bào'],'Vi khuẩn quang hợp cộng sinh dần trở thành lục lạp.'],
  ['Loài linh trưởng hiện nay có quan hệ họ hàng gần nhất với loài người là','tinh tinh',['vượn cáo','khỉ vàng','voọc'],'DNA của tinh tinh giống DNA người tới khoảng 98%.']]]});
}
