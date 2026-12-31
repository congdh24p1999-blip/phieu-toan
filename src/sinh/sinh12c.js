/* ================================================================
   Sinh học 12 – Chương 5. Bằng chứng và cơ chế tiến hoá (Bài 19 – 22), Chương 6. Môi trường và sinh thái học quần thể (Bài 23 – 25), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=12;
{
/* ---------------- Bài 19. Các bằng chứng tiến hoá ---------------- */
KP(19,'p','NB','các bằng chứng tiến hoá',[
  ['Hoá thạch là bằng chứng trực tiếp về lịch sử tiến hoá của sinh giới.','Hoá thạch là bằng chứng gián tiếp, không cho biết loài nào đã từng tồn tại.','Hoá thạch là di tích của sinh vật để lại trong lớp đất đá.'],
  ['Cơ quan tương đồng có cùng nguồn gốc, có thể khác nhau về chức năng.','Cơ quan tương đồng khác nguồn gốc nhưng giống nhau về chức năng.','Ví dụ: chi trước của mèo, cánh dơi, tay người.'],
  ['Cơ quan tương tự khác nguồn gốc nhưng thực hiện chức năng giống nhau.','Cơ quan tương tự luôn có cùng nguồn gốc.','Ví dụ: cánh chim và cánh côn trùng.'],
  ['Cơ quan thoái hoá là cơ quan tương đồng đã mất hoặc giảm chức năng ban đầu.','Cơ quan thoái hoá là cơ quan mới xuất hiện ở loài.','Ví dụ: xương cùng, răng khôn ở người.'],
  ['Mọi sinh vật đều cấu tạo từ tế bào là bằng chứng về nguồn gốc chung của sinh giới.','Mỗi nhóm sinh vật có đơn vị cấu tạo hoàn toàn khác nhau.','Các tế bào đều có màng, tế bào chất, vật chất di truyền là DNA.'],
  ['Hai loài càng giống nhau về trình tự DNA thì quan hệ họ hàng càng gần.','Hai loài càng khác nhau về trình tự DNA thì quan hệ họ hàng càng gần.','Thời gian phân li càng ngắn thì sai khác càng ít.'],
  ['Các loài sinh vật dùng chung một bảng mã di truyền.','Mỗi loài sinh vật có một bảng mã di truyền riêng.','Đây là bằng chứng sinh học phân tử.']]);
BG(19,'b',['TH','VD'],{a:'Ví dụ # thuộc loại',b:'Ví dụ nào sau đây thuộc loại #?',c:'các loại bằng chứng tiến hoá',p:'Ví dụ # thuộc loại @'},[
  ['chi trước của người, cánh dơi, vây cá voi có các xương sắp xếp giống nhau','cơ quan tương đồng'],['cánh bướm và cánh chim','cơ quan tương tự'],['di tích xương chi sau ở trăn','cơ quan thoái hoá'],['xác voi ma mút trong băng','hoá thạch'],['trình tự amino acid của hemoglobin ở người và tinh tinh giống hệt nhau','bằng chứng sinh học phân tử']]);
PL(19,'l',['TH','TH'],{n:'Cặp cơ quan',p:'là cơ quan tương đồng',kp:'là cơ quan tương tự',g:'Tương đồng: cùng nguồn gốc; tương tự: khác nguồn gốc, cùng chức năng'},['tay người và cánh dơi','vây cá voi và chân mèo','gai xương rồng và lá cây hoa hồng','tuyến nọc độc của rắn và tuyến nước bọt của người'],['cánh chim và cánh ruồi','mang cá và mang tôm','vây cá mập và vây cá heo','gai hoa hồng và gai xương rồng']);
CH(19,{
  q1:['VD',[
    ['Hai loài sinh vật sống xa nhau nhưng có nhiều đặc điểm giống nhau do sống trong môi trường tương tự. Đó là kết quả của','tiến hoá hội tụ',['tiến hoá phân li','đột biến giống hệt nhau','giao phối giữa hai loài'],'Chọn lọc tự nhiên tác động theo cùng một hướng.'],
    ['Ruột thừa ở người và manh tràng ở thỏ là ví dụ chứng tỏ','người và thỏ có tổ tiên chung',['người tiến hoá từ thỏ','thỏ tiến hoá từ người','hai loài không có họ hàng'],'Hai cơ quan cùng nguồn gốc, ở người đã giảm chức năng tiêu hoá.'],
    ['Muốn xác định quan hệ họ hàng giữa các loài, người ta dùng cơ quan tương đồng chứ không dùng cơ quan tương tự vì','cơ quan tương đồng phản ánh nguồn gốc chung',['cơ quan tương tự khó quan sát','cơ quan tương đồng luôn giống hệt nhau','cơ quan tương tự không có chức năng'],'Cơ quan tương tự phản ánh sự thích nghi với môi trường giống nhau.'],
    ['Phân tích các lớp đất đá thấy hoá thạch ở lớp dưới thường','cổ hơn hoá thạch ở lớp trên',['trẻ hơn hoá thạch ở lớp trên','cùng tuổi với lớp trên','không xác định được tuổi'],'Lớp trầm tích dưới hình thành trước.']]],
  q2:['NB',[
    ['Bằng chứng tiến hoá nào sau đây là bằng chứng trực tiếp?','hoá thạch',['cơ quan tương đồng','bằng chứng tế bào học','bằng chứng sinh học phân tử'],'Các bằng chứng còn lại là gián tiếp.'],
    ['Bằng chứng nào chứng tỏ ti thể có nguồn gốc từ vi khuẩn sống nội cộng sinh?','ti thể có DNA vòng và ribosome 70S',['ti thể có hai lớp màng giống nhân','ti thể tạo ra ATP','ti thể có ở mọi vi khuẩn'],'DNA và ribosome của ti thể giống của vi khuẩn.'],
    ['Cơ quan thoái hoá ở người là','răng khôn',['tim','gan','tuyến giáp'],'Răng khôn hầu như không còn chức năng nhai.']]]});
BT(19,{n1:[['VD','VD'],r=>{const L=r.pick([[1.2,'tinh tinh'],[1.6,'gorilla'],[3.1,'đười ươi']]),n=r.pick([1000,2000,5000]);return{d:`So sánh một đoạn DNA dài ${so(n)} nucleotide của người và ${L[1]} thấy khác nhau ${so(L[0])}%.`,h:'số nucleotide khác nhau trên đoạn này',a:n*L[0]/100,u:'nucleotide',w:[n*L[0]/10,n*L[0]/200,n*L[0]/50],s:`${so(n)} · ${so(L[0])}% = ${so(n*L[0]/100)}.`}}]});
DB(19,{d1:['VD',r=>{const v=[0,1,8,25,45];return{d:`Số amino acid khác nhau ở chuỗi β-hemoglobin giữa người và một số loài (số liệu gần đúng):${hinhBangS([['Loài','Tinh tinh','Gorilla','Khỉ Rhesus','Bò','Gà'],['Số amino acid khác người',v[0],v[1],v[2],v[3],v[4]]])}`,i:[
  ['Trong các loài trên, tinh tinh có quan hệ họ hàng gần với người nhất.','Trong các loài trên, gà có quan hệ họ hàng gần với người nhất.','Tinh tinh không khác người về chuỗi này.'],
  ['Khỉ Rhesus có họ hàng với người gần hơn bò.','Bò có họ hàng với người gần hơn khỉ Rhesus.',`8 so với ${v[3]} amino acid khác nhau.`],
  ['Đây là bằng chứng sinh học phân tử.','Đây là bằng chứng hoá thạch.','So sánh trình tự amino acid của protein.'],
  ['Để kết luận chắc chắn hơn cần so sánh thêm nhiều gene, nhiều loại bằng chứng.','Chỉ một loại protein là đủ để khẳng định người và tinh tinh là cùng một loài.','Một chuỗi giống nhau không có nghĩa là cùng loài.']]}}]});
CTL(19,{t1:['VD','Các bằng chứng tiến hoá cho thấy sinh giới có nguồn gốc chung.',[
  ['Phân biệt cơ quan tương đồng và cơ quan tương tự, mỗi loại cho một ví dụ.',[['Tương đồng: cùng nguồn gốc, có thể khác chức năng; ví dụ tay người và cánh dơi.',.25],['Tương tự: khác nguồn gốc, cùng chức năng; ví dụ cánh chim và cánh bướm.',.25]]],
  ['Nêu hai bằng chứng phân tử cho thấy mọi sinh vật có chung tổ tiên.',[['Mọi tế bào đều dùng DNA làm vật chất di truyền, cấu tạo từ 4 loại nucleotide.',.25],['Các loài dùng chung mã di truyền, chung 20 loại amino acid để cấu tạo protein.',.25]]]]]});
/* ---------------- Bài 20. Quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài ---------------- */
KP(20,'p','NB','quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài',[
  ['Darwin hình thành học thuyết theo các bước: quan sát, đề xuất giả thuyết, kiểm chứng giả thuyết.','Darwin hình thành học thuyết chỉ bằng suy luận, không có quan sát.','Ông thu thập nhiều mẫu vật trong chuyến đi vòng quanh thế giới.'],
  ['Các cá thể trong quần thể mang nhiều biến dị, một số di truyền được cho đời con.','Các cá thể trong quần thể luôn giống hệt nhau.','Biến dị cá thể là nguyên liệu cho chọn lọc.'],
  ['Sinh vật có xu hướng sinh ra nhiều con hơn số con sống sót đến tuổi sinh sản.','Mọi con sinh ra đều sống sót đến tuổi sinh sản.','Dẫn đến đấu tranh sinh tồn.'],
  ['Theo Darwin, đối tượng của chọn lọc tự nhiên là cá thể.','Theo Darwin, đối tượng của chọn lọc tự nhiên là gene.','Kết quả là hình thành loài có đặc điểm thích nghi.'],
  ['Các cá thể mang biến dị thích nghi hơn thì để lại nhiều con cháu hơn.','Mọi cá thể đều để lại số con cháu như nhau.','Đó là sự khác biệt về khả năng sống sót và sinh sản.'],
  ['Theo Darwin, các loài có họ hàng với nhau vì bắt nguồn từ tổ tiên chung.','Theo Darwin, mỗi loài được hình thành riêng, không có họ hàng.','Sự đa dạng là do tích luỹ biến dị theo các hướng khác nhau.'],
  ['Darwin chưa giải thích được nguyên nhân phát sinh biến dị và cơ chế di truyền biến dị.','Darwin đã giải thích được nguyên nhân phát sinh biến dị nhờ di truyền học.','Khi đó khoa học chưa biết về gene.']]);
BG(20,'b',['TH','VD'],{a:'Theo Darwin, nội dung “#” ứng với',b:'Theo Darwin, nội dung nào sau đây ứng với #?',c:'các nội dung trong học thuyết Darwin',p:'Nội dung “#” ứng với @'},[
  ['cá thể cùng loài khác nhau ở nhiều đặc điểm','biến dị cá thể'],['các cá thể cạnh tranh nhau giành thức ăn, nơi ở','đấu tranh sinh tồn'],['cá thể có biến dị có lợi sống sót và sinh sản nhiều hơn','chọn lọc tự nhiên'],['con người giữ lại cây, con có đặc điểm mong muốn để làm giống','chọn lọc nhân tạo'],['các loài hiện nay bắt nguồn từ tổ tiên chung và biến đổi dần','nguồn gốc chung của các loài']]);
CH(20,{
  q1:['VD',[
    ['Theo Darwin, hươu cao cổ có cổ dài là do','những con có biến dị cổ dài lấy được nhiều thức ăn hơn nên sống sót, sinh sản nhiều hơn',['hươu thường xuyên vươn cổ nên cổ dài ra rồi truyền cho con','môi trường làm gene đột biến theo hướng cổ dài','hươu cổ ngắn tự biến đổi thành cổ dài'],'Vươn cổ là quan niệm của Lamarck.'],
    ['Các loài chim sẻ trên quần đảo Galápagos có mỏ khác nhau vì','chọn lọc tự nhiên tích luỹ biến dị phù hợp với loại thức ăn ở mỗi đảo',['chim tự thay đổi hình dạng mỏ','mỗi đảo có một đấng tạo hoá','mỏ chim bị mài mòn khác nhau'],'Từ một loài tổ tiên hình thành nhiều loài.'],
    ['Từ cải dại, con người tạo ra súp lơ, su hào, bắp cải. Đây là kết quả của','chọn lọc nhân tạo theo các hướng khác nhau',['chọn lọc tự nhiên','đột biến đa bội duy nhất','thường biến'],'Người ta chú ý các bộ phận khác nhau: hoa, thân, lá.'],
    ['Quần thể sâu ăn lá sống trên cây xanh có con màu xanh, có con màu nâu. Sau nhiều thế hệ, theo Darwin,','tỉ lệ sâu màu xanh tăng',['tỉ lệ sâu màu nâu tăng','tỉ lệ hai màu không đổi','sâu màu nâu tự chuyển thành xanh'],'Sâu xanh khó bị chim phát hiện hơn.']]],
  q2:['TH',[
    ['Điểm khác nhau cơ bản giữa chọn lọc tự nhiên và chọn lọc nhân tạo là','động lực chọn lọc: đấu tranh sinh tồn hay nhu cầu của con người',['chọn lọc nhân tạo không cần biến dị','chọn lọc tự nhiên không tạo ra đặc điểm thích nghi','chọn lọc tự nhiên diễn ra nhanh hơn'],'Cả hai đều dựa trên biến dị và di truyền.'],
    ['Theo Darwin, nguồn nguyên liệu chủ yếu của chọn lọc là','biến dị cá thể di truyền được',['thường biến đồng loạt','thói quen của sinh vật','biến đổi do luyện tập'],'Phát sinh trong quá trình sinh sản.'],
    ['Đóng góp quan trọng nhất của Darwin là','phát hiện vai trò của chọn lọc tự nhiên và chứng minh các loài có nguồn gốc chung',['phát hiện cấu trúc DNA','phát hiện quy luật phân li','đặt tên cho các loài'],'Học thuyết là nền tảng của sinh học hiện đại.']]],
  q3:['NB',[
    ['Quần đảo nổi tiếng nơi Darwin nghiên cứu các loài chim sẻ là','Galápagos',['Hawaii','Madagascar','Hoàng Sa'],'Darwin đến đây trong chuyến đi trên tàu Beagle.'],
    ['Tác phẩm nổi tiếng của Darwin công bố năm 1859 là','Nguồn gốc các loài',['Thí nghiệm lai thực vật','Hệ thống tự nhiên','Triết học động vật'],'Trình bày học thuyết chọn lọc tự nhiên.'],
    ['Theo Darwin, chọn lọc nhân tạo do','con người tiến hành',['khí hậu quyết định','kẻ thù quyết định','động vật tự thực hiện'],'Phục vụ nhu cầu của con người.']]],
  q4:['TH',[
    ['Theo Darwin, chọn lọc tự nhiên dẫn đến','các cá thể có biến dị thích nghi ngày càng chiếm ưu thế trong quần thể',['mọi cá thể đều thích nghi như nhau','biến dị không còn xuất hiện','loài luôn giữ nguyên không đổi'],'Cá thể kém thích nghi để lại ít con cháu.'],
    ['Quan sát nào của Darwin cho thấy có đấu tranh sinh tồn?','số con sinh ra nhiều nhưng số lượng cá thể của loài khá ổn định',['các loài đều có màu sắc đẹp','sinh vật đều cần nước','cây nào cũng có rễ'],'Nhiều con chết trước tuổi sinh sản.'],
    ['Từ chim sẻ tổ tiên trên đất liền, trên quần đảo Galápagos đã hình thành nhiều loài chim sẻ. Darwin gọi đây là','hậu duệ có biến đổi từ tổ tiên chung',['sự sáng tạo của tự nhiên','thường biến','sự ngẫu nhiên không có nguyên nhân'],'Mỗi loài tích luỹ biến dị theo hướng khác nhau.']]]});
DT(20,{d1:['VD','Trên một hòn đảo có gió mạnh, Darwin nhận thấy nhiều loài côn trùng có cánh tiêu giảm hoặc không bay được.',[
  ['Côn trùng cánh tiêu giảm ít bị gió cuốn ra biển nên dễ sống sót hơn.','Côn trùng cánh tiêu giảm dễ bị gió cuốn ra biển hơn.','Con hay bay dễ bị gió thổi ra biển.'],
  ['Biến dị cánh tiêu giảm có trước khi chọn lọc tác động.','Gió mạnh làm cho từng cá thể tự tiêu giảm cánh.','Chọn lọc chỉ giữ lại biến dị có sẵn.'],
  ['Trên đất liền ít gió, dạng cánh phát triển thường có lợi hơn.','Trên đất liền, dạng không cánh luôn có lợi hơn.','Bay giúp tìm thức ăn, trốn kẻ thù.'],
  ['Ví dụ này cho thấy đặc điểm thích nghi phụ thuộc vào môi trường sống.','Ví dụ này cho thấy đặc điểm thích nghi luôn đúng ở mọi môi trường.','Ở môi trường khác, đặc điểm đó có thể bất lợi.']]]});
DB(20,{d2:['VD',r=>{const a=r.int(18,22),b=r.int(48,53);return{d:`Một nhà nghiên cứu thả số lượng bằng nhau bướm sẫm màu và bướm sáng màu (đánh dấu) vào hai khu rừng rồi bắt lại. Tỉ lệ bắt lại được (%):${hinhBangS([['Khu rừng','Thân cây sẫm màu do bụi than','Thân cây sáng màu'],['Bướm sẫm màu',b+'%','6%'],['Bướm sáng màu',a+'%','13%']])}`,i:[
  ['Ở rừng có bụi than, bướm sẫm màu sống sót nhiều hơn.','Ở rừng có bụi than, bướm sáng màu sống sót nhiều hơn.',`${b}% so với ${a}%.`],
  ['Chim ăn bướm là một tác nhân gây ra chọn lọc.','Bụi than làm bướm sáng màu biến thành bướm sẫm màu.','Chim dễ phát hiện con bướm khác màu với nền.'],
  ['Ở rừng thân cây sáng màu, màu sáng là đặc điểm thích nghi hơn.','Ở rừng thân cây sáng màu, màu sẫm là đặc điểm thích nghi hơn.','13% so với 6%.'],
  ['Thí nghiệm ủng hộ học thuyết chọn lọc tự nhiên.','Thí nghiệm bác bỏ học thuyết chọn lọc tự nhiên.','Khả năng sống sót khác nhau tuỳ môi trường.']]}}]});
BT(20,{n1:[['TH','VD'],r=>{const N=r.pick([200,400,500,600]),p=r.pick([5,10,15,20,25]),q=r.pick([40,50,60]);return{d:`Trong thí nghiệm mô phỏng chọn lọc, người ta thả ${N} con bướm sáng màu và ${N} con bướm sẫm màu vào rừng có thân cây sẫm, bắt lại được ${N*p/100} con sáng và ${N*q/100} con sẫm.`,h:'tỉ lệ bắt lại của bướm sẫm màu so với số con đã thả',a:q,u:'%',w:[p,q-p,lam(100*q/(p+q),0)],s:`${N*q/100} : ${N} · 100% = ${q}%.`}}]});
CTL(20,{t1:['VD','Darwin quan sát thấy số lượng cá thể của mỗi loài trong tự nhiên khá ổn định dù sinh sản rất nhiều.',[
  ['Từ quan sát này, Darwin rút ra điều gì?',[['Nhiều con non chết trước tuổi sinh sản vì phải cạnh tranh nguồn sống, chống chịu môi trường (đấu tranh sinh tồn).',.25],['Con nào có biến dị thích nghi hơn thì có nhiều cơ hội sống sót và sinh sản.',.25]]],
  ['Nêu một thành công và một hạn chế của học thuyết Darwin.',[['Thành công: giải thích sự hình thành đặc điểm thích nghi, nguồn gốc chung của các loài nhờ chọn lọc tự nhiên.',.25],['Hạn chế: chưa hiểu nguyên nhân phát sinh và cơ chế di truyền biến dị.',.25]]]]]});
/* ---------------- Bài 21. Học thuyết tiến hoá tổng hợp hiện đại ---------------- */
KP(21,'p','NB','học thuyết tiến hoá tổng hợp hiện đại',[
  ['Tiến hoá nhỏ là quá trình biến đổi tần số allele, thành phần kiểu gene của quần thể.','Tiến hoá nhỏ là quá trình hình thành các bậc phân loại trên loài.','Trên loài là tiến hoá lớn.'],
  ['Quần thể là đơn vị tiến hoá nhỏ nhất.','Cá thể là đơn vị tiến hoá nhỏ nhất.','Cá thể không thay đổi tần số allele trong đời sống của nó.'],
  ['Chọn lọc tự nhiên là nhân tố tiến hoá duy nhất có hướng.','Đột biến là nhân tố tiến hoá duy nhất có hướng.','Làm tăng dần tần số allele quy định đặc điểm thích nghi.'],
  ['Đột biến cung cấp nguồn nguyên liệu sơ cấp cho tiến hoá.','Giao phối không ngẫu nhiên cung cấp allele mới cho quần thể.','Đột biến gene tạo ra allele mới.'],
  ['Giao phối không ngẫu nhiên làm thay đổi tần số kiểu gene nhưng không làm thay đổi tần số allele.','Giao phối không ngẫu nhiên làm thay đổi tần số allele theo hướng xác định.','Tăng đồng hợp, giảm dị hợp.'],
  ['Phiêu bạt di truyền tác động mạnh đến quần thể có kích thước nhỏ.','Phiêu bạt di truyền chỉ tác động đến quần thể có kích thước rất lớn.','Tần số allele thay đổi ngẫu nhiên, có thể mất hẳn allele có lợi.'],
  ['Loài sinh học gồm các quần thể có khả năng giao phối, sinh con hữu thụ và cách li sinh sản với loài khác.','Loài sinh học gồm mọi cá thể có hình thái giống nhau.','Khái niệm của Mayr.'],
  ['Cách li địa lí ngăn cản dòng gene giữa các quần thể, góp phần hình thành loài.','Cách li địa lí trực tiếp tạo ra allele mới.','Các nhân tố tiến hoá mới tạo ra khác biệt di truyền.']]);
BG(21,'b',['TH','VD'],{a:'Nhân tố tiến hoá # có đặc điểm',b:'Nhân tố tiến hoá nào sau đây có đặc điểm: #?',c:'đặc điểm của các nhân tố tiến hoá',p:'Nhân tố tiến hoá # có đặc điểm @'},[
  ['đột biến','tạo ra allele mới, làm thay đổi tần số allele rất chậm'],['chọn lọc tự nhiên','làm thay đổi tần số allele theo một hướng xác định'],['dòng gene (di – nhập gene)','trao đổi allele giữa các quần thể do di cư, phát tán'],['phiêu bạt di truyền','thay đổi tần số allele đột ngột, ngẫu nhiên'],['giao phối không ngẫu nhiên','chỉ thay đổi tần số kiểu gene, không thay đổi tần số allele']]);
BG(21,'c',['TH','VD'],{a:'Ví dụ # là dạng cách li',b:'Ví dụ nào sau đây là dạng cách li #?',c:'các dạng cách li sinh sản',p:'Ví dụ # là dạng cách li @'},[
  ['hai loài ếch sinh sản vào hai mùa khác nhau','thời gian (mùa vụ)'],['hai loài chim có tiếng hót tìm bạn tình khác nhau','tập tính'],['hai loài rắn cùng khu vực, một loài sống dưới nước, một loài sống trên cạn','nơi ở (sinh cảnh)'],['hoa của hai loài có cấu tạo khác nhau nên không thụ phấn được cho nhau','cơ học'],['lừa lai với ngựa sinh ra con la bất thụ','sau hợp tử']]);
CH(21,{
  q1:['TH',[
    ['Phiêu bạt di truyền xảy ra khi một nhóm nhỏ cá thể tách ra lập quần thể mới gọi là','hiệu ứng sáng lập',['hiệu ứng nhà kính','hiệu ứng thắt cổ chai','ưu thế lai'],'Vốn gene của nhóm có thể rất khác quần thể gốc.'],
    ['Chọn lọc chống lại allele trội làm thay đổi tần số allele nhanh hơn chống lại allele lặn vì','allele trội biểu hiện ngay ở trạng thái dị hợp',['allele trội ít gặp hơn','allele lặn luôn có hại','allele trội không di truyền'],'Allele lặn tồn tại ở cá thể dị hợp nên khó bị loại hết.'],
    ['Đặc điểm thích nghi của sinh vật chỉ hợp lí tương đối vì','phù hợp với môi trường này nhưng có thể bất lợi ở môi trường khác',['sinh vật luôn thích nghi hoàn hảo','môi trường không bao giờ thay đổi','đặc điểm thích nghi không di truyền'],'Ví dụ: cá thích nghi với nước nhưng không sống được trên cạn.'],
    ['Cơ chế hình thành loài mới nhanh nhất ở thực vật là','lai xa kèm đa bội hoá',['cách li địa lí','cách li tập tính','chọn lọc nhân tạo'],'Thể song nhị bội cách li sinh sản ngay với loài bố mẹ.']]],
  q2:['VD',[
    ['Sử dụng kháng sinh tuỳ tiện làm tăng tỉ lệ vi khuẩn kháng thuốc vì','kháng sinh chọn lọc, giữ lại vi khuẩn mang gene kháng thuốc',['kháng sinh tạo ra gene kháng thuốc','vi khuẩn tập quen với thuốc rồi di truyền cho con','kháng sinh làm vi khuẩn sinh sản nhanh hơn'],'Gene kháng thuốc đã có sẵn do đột biến.'],
    ['Báo săn châu Phi có đa dạng di truyền rất thấp do số lượng từng giảm mạnh. Đây là hậu quả của','phiêu bạt di truyền (hiệu ứng thắt cổ chai)',['dòng gene','chọn lọc nhân tạo','đột biến đa bội'],'Số cá thể sống sót ít nên mất nhiều allele.'],
    ['Khi con sông chia cắt một quần thể thành hai, sau hàng nghìn thế hệ hình thành hai loài. Vai trò của con sông là','ngăn cản các cá thể hai bên giao phối với nhau',['gây ra đột biến','tạo ra kiểu gene thích nghi','làm tăng dòng gene'],'Nhờ đó khác biệt về vốn gene được duy trì.'],
    ['Để khôi phục đa dạng di truyền cho một quần thể nhỏ đang suy thoái, biện pháp phù hợp là','bổ sung cá thể từ quần thể khác cùng loài',['tăng giao phối cận huyết','cách li hoàn toàn quần thể','giảm số lượng cá thể'],'Dòng gene mang thêm allele mới.']]]});
BT(21,{
  n1:[['VD','VD'],r=>{const A=r.pick([.2,.3,.4]),B=r.pick([.6,.7,.8,.9]),m=r.pick([.1,.2]),n=r.pick([400,500,800,900]),N=1000,a=lam((A*(N-m*N)+B*m*N)/N,2);return{d:`Quần thể nhận có ${N-m*N} cá thể, tần số allele A là ${so(A)}. Có ${m*N} cá thể từ quần thể khác, tần số allele A là ${so(B)}, nhập cư vào.`,h:'tần số allele A của quần thể sau khi nhập cư',a,u:'',w:[lam((A+B)/2,2),B,A,lam(a+.1,2)],s:`(${N-m*N} · ${so(A)} + ${m*N} · ${so(B)}) : 1 000 = ${so(a)}.`}}],
  n2:['VDC',r=>{const q=r.pick([.2,.25,.4,.5]),n=r.int(1,3),a=lam(q/(1+n*q),2);return{d:`Một quần thể ngẫu phối có tần số allele a là ${so(q)}. Mọi cá thể aa đều chết trước tuổi sinh sản.`,h:`tần số allele a ở thế hệ F${n} trong số các hợp tử (làm tròn đến hàng phần trăm)`,a,u:'',w:[lam(q/2**n+.05,2),lam(q*q,2),lam(1-a,2),q],s:`q<sub>n</sub> = q : (1 + nq) = ${so(q)} : (1 + ${n} · ${so(q)}) ${ganS(q/(1+n*q),2)}.`}}]});
DB(21,{d1:['VD',r=>{const T=r.pick([[[.64,.32,.04],[.49,.42,.09],[.36,.48,.16],[.25,.5,.25],'giảm dần','tăng dần','trội'],[[.25,.5,.25],[.36,.48,.16],[.49,.42,.09],[.64,.32,.04],'tăng dần','giảm dần','lặn']]);return{d:`Thành phần kiểu gene của một quần thể ngẫu phối qua các thế hệ như sau:${hinhBangS([['Thế hệ','AA','Aa','aa'],...[0,1,2,3].map(i=>['F'+(i+1),...T[i].map(x=>so(x))])])}`,i:[
  [`Tần số allele A ${T[4]} qua các thế hệ.`,`Tần số allele A ${T[5]} qua các thế hệ.`,`p lần lượt là ${[0,1,2,3].map(i=>so(lam(T[i][0]+T[i][1]/2,1))).join('; ')}.`],
  ['Tần số allele thay đổi đều theo một hướng, phù hợp với tác động của chọn lọc tự nhiên.','Tần số allele không đổi, quần thể không tiến hoá.','Chọn lọc tự nhiên là nhân tố có hướng.'],
  [`Chọn lọc đang chống lại kiểu hình ${T[6]}.`,`Chọn lọc đang chống lại kiểu hình ${T[6]==='trội'?'lặn':'trội'}.`,`Allele ${T[6]} giảm dần.`],
  ['Quần thể này đang tiến hoá nhỏ.','Quần thể này đang tiến hoá lớn.','Thành phần kiểu gene của quần thể thay đổi.']]}}],
 d2:['VD',r=>{return{d:`Theo dõi thành phần kiểu gene của một quần thể động vật nhỏ trên đảo, người ta thu được:${hinhBangS([['Thế hệ','AA','Aa','aa'],['Trước bão','0,49','0,42','0,09'],['Sau bão','0,10','0,20','0,70']])}Cơn bão làm chết phần lớn cá thể một cách ngẫu nhiên.`,i:[
  ['Tần số allele A giảm từ 0,7 xuống 0,2.','Tần số allele A tăng từ 0,2 lên 0,7.','0,49 + 0,21 = 0,7; 0,10 + 0,10 = 0,2.'],
  ['Nhân tố tiến hoá tác động là phiêu bạt di truyền.','Nhân tố tiến hoá tác động là giao phối không ngẫu nhiên.','Tần số allele thay đổi đột ngột do nguyên nhân ngẫu nhiên.'],
  ['Allele a tăng không có nghĩa là allele a có lợi hơn.','Allele a tăng chứng tỏ allele a giúp sinh vật chống bão tốt hơn.','Cá thể chết ngẫu nhiên, không phụ thuộc kiểu gene.'],
  ['Quần thể sau bão có nguy cơ giảm đa dạng di truyền.','Quần thể sau bão có đa dạng di truyền cao hơn trước.','Số cá thể còn lại ít, dễ mất allele.']]}}]});
CTL(21,{t1:['VD','Học thuyết tiến hoá tổng hợp hiện đại giải thích sự hình thành loài mới.',[
  ['Trình bày vai trò của cách li địa lí trong hình thành loài khác khu vực địa lí.',[['Ngăn cản các quần thể trao đổi gene với nhau.',.25],['Duy trì khác biệt về tần số allele, thành phần kiểu gene do các nhân tố tiến hoá tạo ra, có thể dẫn đến cách li sinh sản.',.25]]],
  ['Vì sao quần đảo là nơi thuận lợi để hình thành loài mới?',[['Giữa các đảo có cách li địa lí tương đối nên quần thể ít trao đổi gene.',.25],['Mỗi đảo có điều kiện sống khác nhau nên chọn lọc tự nhiên diễn ra theo các hướng khác nhau; quần thể sáng lập nhỏ chịu phiêu bạt di truyền.',.25]]]]]});
/* ---------------- Bài 22. Tiến hoá lớn và quá trình phát sinh chủng loại ---------------- */
KP(22,'p','NB','tiến hoá lớn và quá trình phát sinh chủng loại',[
  ['Tiến hoá lớn là quá trình hình thành loài và các bậc phân loại trên loài.','Tiến hoá lớn là sự thay đổi tần số allele trong một quần thể.','Diễn ra trên quy mô lớn, thời gian dài.'],
  ['Cây phát sinh chủng loại thể hiện quan hệ họ hàng giữa các loài.','Cây phát sinh chủng loại thể hiện chuỗi thức ăn giữa các loài.','Gốc cây là tổ tiên chung.'],
  ['Sự phát sinh sự sống gồm ba giai đoạn: tiến hoá hoá học, tiến hoá tiền sinh học, tiến hoá sinh học.','Sự phát sinh sự sống chỉ gồm giai đoạn tiến hoá sinh học.','Tế bào sơ khai hình thành ở cuối giai đoạn tiền sinh học.'],
  ['Thí nghiệm của Miller và Urey chứng minh chất hữu cơ đơn giản có thể hình thành từ chất vô cơ.','Thí nghiệm của Miller và Urey tạo ra được tế bào sống.','Thu được một số amino acid.'],
  ['Nhiều bằng chứng cho thấy RNA có thể là vật chất di truyền đầu tiên.','DNA và protein chắc chắn xuất hiện trước RNA.','RNA vừa lưu trữ thông tin, vừa có thể xúc tác.'],
  ['Loài người <i>Homo sapiens</i> phát sinh ở châu Phi rồi phát tán sang các châu lục khác.','Loài người <i>Homo sapiens</i> phát sinh đồng thời ở mọi châu lục.','Bằng chứng DNA ti thể và hoá thạch.'],
  ['Người và tinh tinh có chung tổ tiên.','Người tiến hoá trực tiếp từ tinh tinh ngày nay.','Hai nhánh tách nhau cách đây vài triệu năm.']]);
BG(22,'b',['NB','TH'],{a:'Sự kiện # diễn ra ở',b:'Sự kiện nào sau đây diễn ra ở #?',c:'các sự kiện trong lịch sử phát triển sự sống',p:'Sự kiện # diễn ra ở @'},[
  ['hình thành amino acid, nucleotide từ chất vô cơ','giai đoạn tiến hoá hoá học'],['hình thành tế bào sơ khai','giai đoạn tiến hoá tiền sinh học'],['bò sát khổng lồ (khủng long) phát triển mạnh','đại Trung sinh'],['loài người xuất hiện','đại Tân sinh'],['thực vật và động vật bắt đầu lên cạn','đại Cổ sinh']]);
CH(22,{
  q1:['TH',[
    ['Trong khí quyển nguyên thuỷ của Trái Đất hầu như không có','oxygen (O2)',['hơi nước','methane (CH4)','ammonia (NH3)'],'O2 được tạo ra chủ yếu nhờ sinh vật quang hợp.'],
    ['Sự kiện nào làm tăng mạnh nồng độ O2 trong khí quyển cổ?','xuất hiện vi khuẩn lam quang hợp',['xuất hiện khủng long','trôi dạt lục địa','xuất hiện loài người'],'Quang hợp giải phóng O2.'],
    ['Các đợt đại tuyệt chủng có ý nghĩa đối với tiến hoá là','mở ra ổ sinh thái trống cho các nhóm sống sót phát triển',['làm sự sống biến mất hoàn toàn','không ảnh hưởng đến sinh giới','làm mọi loài tiến hoá chậm lại'],'Ví dụ: thú phát triển sau khi khủng long tuyệt chủng.'],
    ['Trôi dạt lục địa ảnh hưởng đến tiến hoá vì','làm thay đổi khí hậu và chia cắt các quần thể',['trực tiếp tạo ra allele mới','làm sinh vật ngừng sinh sản','làm Trái Đất ngừng quay'],'Dẫn đến tuyệt chủng và hình thành loài mới.']]],
  q2:['VD',[
    ['Trên cây phát sinh, loài A và B có tổ tiên chung cách đây 5 triệu năm; A và C có tổ tiên chung cách đây 20 triệu năm. Kết luận đúng là','A có họ hàng gần với B hơn với C',['A có họ hàng gần với C hơn với B','B và C không có tổ tiên chung','A tiến hoá từ C'],'Tổ tiên chung càng gần thì quan hệ càng gần.'],
    ['Đặc điểm đi thẳng bằng hai chân giúp tổ tiên loài người','giải phóng hai tay để sử dụng công cụ',['chạy nhanh hơn mọi loài thú','leo cây tốt hơn','không cần ăn thức ăn chín'],'Tạo điều kiện chế tạo công cụ, phát triển não.'],
    ['Ngày nay chất hữu cơ khó hình thành theo con đường hoá học trong tự nhiên vì','khí quyển có O2 và có vi sinh vật phân huỷ',['không còn nước','không còn sấm sét','không còn carbon'],'Chất hữu cơ mới hình thành sẽ bị oxi hoá hoặc phân huỷ.']]],
  q3:['NB',[
    ['Loài người hiện đại có tên khoa học là','<i>Homo sapiens</i>',['<i>Homo erectus</i>','<i>Homo habilis</i>','<i>Pan troglodytes</i>'],'<i>Pan troglodytes</i> là tinh tinh.'],
    ['Loài sinh vật nhân sơ xuất hiện trên Trái Đất cách đây khoảng','3,5 tỉ năm',['4 triệu năm','200 000 năm','65 triệu năm'],'Hoá thạch vi khuẩn cổ nhất khoảng 3,5 tỉ năm.'],
    ['Loài thuộc chi <i>Homo</i> biết dùng công cụ bằng đá sớm nhất là','<i>Homo habilis</i>',['<i>Homo sapiens</i>','<i>Homo neanderthalensis</i>','tinh tinh'],'<i>Homo habilis</i> nghĩa là người khéo léo.']]],
  q4:['TH',[
    ['Quá trình tiến hoá của tổ tiên loài người thể hiện xu hướng','thể tích hộp sọ tăng dần',['thể tích hộp sọ giảm dần','tay ngày càng dài hơn chân','răng nanh ngày càng lớn'],'Liên quan đến phát triển não bộ, tiếng nói.'],
    ['Sự hình thành lớp màng lipid bao quanh các đại phân tử hữu cơ có ý nghĩa là','tạo môi trường bên trong tách biệt, là bước quan trọng hình thành tế bào sơ khai',['làm mất khả năng trao đổi chất','tạo ra nhân tế bào ngay lập tức','làm chất hữu cơ bị phân huỷ'],'Nhờ đó giọt có thể trao đổi chất, sinh trưởng, phân chia.'],
    ['Trên cây phát sinh chủng loại, điểm phân nhánh biểu thị','tổ tiên chung của các nhánh phía sau',['loài đã tuyệt chủng do con người','loài ăn thịt đầu bảng','nơi sinh sống của loài'],'Từ điểm này các nhánh tách ra.']]]});
BT(22,{n1:[['TH','VD'],r=>{const T=r.pick([5730]),k=r.int(1,3),n=[50,25,12.5][k-1];return{d:`Carbon phóng xạ ^14C có chu kì bán rã khoảng 5 730 năm. Một mẫu hoá thạch còn ${so(n)}% lượng ^14C so với sinh vật sống.`,h:'số chu kì bán rã đã trôi qua',a:k,u:'chu kì',w:[k+1,k+2,2**k===k+1?8:2**k,k+3],s:`(1/2)${sup(k)} = ${so(n)}% nên đã qua ${k} chu kì, khoảng ${so(k*5730)} năm.`}},'nlc']});
DB(22,{d1:['VD',r=>({d:`Mức khác nhau (%) về DNA giữa người và một số loài linh trưởng, xác định bằng phương pháp lai phân tử DNA:${hinhBangS([['Loài','Tinh tinh','Vượn Gibbon','Khỉ Rhesus','Khỉ Capuchin'],['Khác người (%)','2,4','5,3','8,9','15,8']])}`,i:[
  ['Người và tinh tinh có tổ tiên chung gần nhất trong các loài trên.','Người và khỉ Capuchin có tổ tiên chung gần nhất trong các loài trên.','Sai khác 2,4% là nhỏ nhất.'],
  ['Nhánh khỉ Capuchin tách ra sớm nhất.','Nhánh tinh tinh tách ra sớm nhất.','Sai khác càng nhiều thì thời gian phân li càng dài.'],
  ['Số liệu này dùng để vẽ cây phát sinh chủng loại.','Số liệu này dùng để vẽ lưới thức ăn.','Cây phát sinh dựa trên mức giống nhau về DNA.'],
  ['Số liệu không chứng tỏ người tiến hoá từ tinh tinh.','Số liệu chứng tỏ tinh tinh là tổ tiên trực tiếp của người.','Hai loài cùng bắt nguồn từ một tổ tiên chung.']]})],
 d2:['TH',r=>({d:'Miller và Urey cho hỗn hợp CH4, NH3, H2 và hơi nước vào bình kín, phóng điện liên tục rồi làm lạnh. Sau một tuần, trong nước có một số chất hữu cơ, trong đó có amino acid.',i:[
  ['Phóng điện mô phỏng sấm sét trên Trái Đất nguyên thuỷ.','Phóng điện dùng để diệt vi khuẩn trong bình.','Nguồn năng lượng cho phản ứng.'],
  ['Hỗn hợp khí mô phỏng khí quyển nguyên thuỷ.','Hỗn hợp khí mô phỏng khí quyển hiện nay.','Không có O2.'],
  ['Thí nghiệm ủng hộ giả thuyết chất hữu cơ hình thành từ chất vô cơ.','Thí nghiệm chứng minh tế bào hình thành ngẫu nhiên trong một tuần.','Chỉ thu được chất hữu cơ đơn giản.'],
  ['Thí nghiệm thuộc về giai đoạn tiến hoá hoá học.','Thí nghiệm thuộc về giai đoạn tiến hoá sinh học.','Chưa có tế bào sống.']]})]});
CTL(22,{t1:['VD','Loài người là kết quả của quá trình tiến hoá lâu dài.',[
  ['Nêu hai bằng chứng ủng hộ giả thuyết loài người phát sinh từ châu Phi.',[['Hoá thạch <i>Homo sapiens</i> cổ nhất tìm thấy ở châu Phi.',.25],['Phân tích DNA ti thể, nhiễm sắc thể Y của người ở các châu lục cho thấy nguồn gốc châu Phi, đa dạng di truyền ở châu Phi cao nhất.',.25]]],
  ['Phân biệt tiến hoá nhỏ và tiến hoá lớn.',[['Tiến hoá nhỏ: thay đổi tần số allele, thành phần kiểu gene của quần thể, dẫn đến hình thành loài.',.25],['Tiến hoá lớn: hình thành loài và các nhóm phân loại trên loài, quy mô lớn, thời gian dài.',.25]]]]]});
/* ---------------- Bài 23. Môi trường và các nhân tố sinh thái ---------------- */
KP(23,'p','NB','môi trường và các nhân tố sinh thái',[
  ['Môi trường sống bao gồm mọi yếu tố xung quanh, tác động trực tiếp hoặc gián tiếp đến sinh vật.','Môi trường sống chỉ gồm đất, nước và không khí.','Gồm cả các sinh vật khác và con người.'],
  ['Có bốn loại môi trường sống chủ yếu: đất, nước, trên cạn và sinh vật.','Chỉ có hai loại môi trường sống: đất và nước.','Cơ thể vật chủ là môi trường sống của sinh vật kí sinh.'],
  ['Giới hạn sinh thái là khoảng giá trị của một nhân tố sinh thái mà sinh vật tồn tại, phát triển được.','Giới hạn sinh thái là khu vực địa lí loài sinh sống.','Ngoài giới hạn, sinh vật chết.'],
  ['Trong khoảng thuận lợi, sinh vật sinh trưởng, phát triển tốt nhất.','Trong khoảng chống chịu, sinh vật sinh trưởng, phát triển tốt nhất.','Khoảng chống chịu gây ức chế hoạt động sống.'],
  ['Ánh sáng, nhiệt độ, độ ẩm là nhân tố vô sinh.','Vật ăn thịt, vật kí sinh là nhân tố vô sinh.','Vật ăn thịt là nhân tố hữu sinh.'],
  ['Các nhân tố sinh thái tác động đồng thời lên cơ thể sinh vật.','Mỗi thời điểm chỉ có một nhân tố sinh thái tác động lên sinh vật.','Đó là quy luật tác động tổng hợp.'],
  ['Nhịp sinh học là những phản ứng nhịp nhàng của sinh vật với thay đổi có chu kì của môi trường.','Nhịp sinh học là phản ứng của sinh vật với thay đổi đột ngột của môi trường.','Ví dụ: hoa mười giờ nở vào buổi sáng, chim di cư theo mùa.']]);
BG(23,'b',['TH','VD'],{a:'Đặc điểm # giúp sinh vật thích nghi với',b:'Đặc điểm nào sau đây giúp sinh vật thích nghi với #?',c:'sự thích nghi của sinh vật với môi trường',p:'Đặc điểm # giúp thích nghi với @'},[
  ['lá mỏng, phiến rộng, màu xanh đậm','nơi thiếu ánh sáng'],['lá biến thành gai, thân mọng nước','nơi khô hạn'],['lớp mỡ dưới da dày, tai nhỏ','nơi khí hậu lạnh'],['thị giác tốt trong tối hoặc cơ quan phát siêu âm','hoạt động ban đêm'],['thân dẹp bên, có vây','bơi trong nước']]);
PL(23,'l',['NB','NB'],{n:'Nhân tố sinh thái',p:'là nhân tố vô sinh',kp:'là nhân tố hữu sinh',g:'Vô sinh: yếu tố không sống; hữu sinh: các sinh vật'},['độ ẩm không khí','nồng độ muối','nhiệt độ','lượng mưa'],['vi khuẩn phân giải','thức ăn là cỏ','vật kí sinh','vật ăn thịt']);
CH(23,{
  q1:['VD',[
    ['Cá rô phi ở Việt Nam sống được từ 5,6 °C đến 42 °C, cá chép từ 2 °C đến 44 °C. Kết luận đúng là','cá chép có thể phân bố rộng hơn về nhiệt độ',['cá rô phi có thể phân bố rộng hơn về nhiệt độ','hai loài có giới hạn sinh thái như nhau','cá rô phi chịu lạnh tốt hơn'],'Giới hạn nhiệt của cá chép rộng hơn.'],
    ['Thú sống ở vùng cực thường có kích thước lớn, tai và đuôi nhỏ. Ý nghĩa là','giảm tỉ lệ diện tích bề mặt so với thể tích để hạn chế mất nhiệt',['tăng thoát nhiệt','dễ lẩn trốn kẻ thù','tăng tốc độ chạy'],'Quy tắc Bergmann và Allen.'],
    ['Nuôi tằm ở giai đoạn trứng cần nhiệt độ khác giai đoạn sâu. Ví dụ này thể hiện','các giai đoạn phát triển có yêu cầu khác nhau với cùng một nhân tố',['tác động của con người là quyết định','tằm không có giới hạn sinh thái','nhiệt độ không ảnh hưởng đến tằm'],'Quy luật tác động không đồng đều.'],
    ['Cây trồng đủ nước, đủ phân nhưng thiếu ánh sáng vẫn cho năng suất thấp. Ví dụ này minh hoạ quy luật','tác động tổng hợp và nhân tố giới hạn',['phân li độc lập','cân bằng Hardy – Weinberg','tháp sinh thái'],'Nhân tố ở mức không thuận lợi giới hạn sinh trưởng.']]],
  q2:['TH',[
    ['Động vật hằng nhiệt có lợi thế hơn động vật biến nhiệt ở chỗ','duy trì hoạt động khi nhiệt độ môi trường thay đổi',['cần ít thức ăn hơn','không tốn năng lượng','sống lâu hơn'],'Nhưng tốn nhiều năng lượng để giữ nhiệt.'],
    ['Nhân tố sinh thái chủ yếu gây ra hiện tượng chim di cư theo mùa là','độ dài ngày và nhiệt độ thay đổi theo mùa',['màu sắc lá cây','độ mặn của biển','tiếng ồn'],'Đây là nhịp sinh học theo mùa.'],
    ['Cây ưa sáng khác cây ưa bóng ở chỗ','có lá dày, màu xanh nhạt, mọc nơi quang đãng',['có lá mỏng, màu xanh đậm','mọc dưới tán cây khác','không cần ánh sáng'],'Mô giậu phát triển, lớp cutin dày.']]]});
BT(23,{n1:[['TH','TH'],r=>{const [l,a,b,c,d]=r.pick([['cá rô phi',5.6,42,20,35],['cá chép',2,44,17,37],['loài A',8,38,20,30],['loài B',10,45,22,34]]),k=r.int(0,1);return{d:`Ở ${l}, giới hạn dưới về nhiệt độ là ${so(a)} °C, giới hạn trên là ${so(b)} °C, khoảng thuận lợi từ ${c} °C đến ${d} °C.`,h:k?'độ rộng của khoảng thuận lợi':'độ rộng của giới hạn sinh thái về nhiệt độ',a:lam(k?d-c:b-a,1),u:'°C',w:[lam(k?b-a:d-c,1),lam(b-c,1),lam(d-a,1)],s:k?`${d} − ${c} = ${d-c} °C.`:`${so(b)} − ${so(a)} = ${so(lam(b-a,1))} °C.`}}],
 n2:[['VD','VD'],r=>{const C=r.pick([8,10,12]),T=C+r.pick([10,12,15,20]),S=r.pick([180,240,300,360]),D=S/(T-C);if(D%1)return{d:'Một loài ruồi có ngưỡng nhiệt phát triển là 8 °C, tổng nhiệt hữu hiệu của vòng đời là 170 độ.ngày, sống ở nơi có nhiệt độ trung bình 25 °C.',h:'thời gian hoàn thành vòng đời',a:10,u:'ngày',w:[7,17,21],s:'170 : (25 − 8) = 10 ngày.'};return{d:`Một loài sâu hại có ngưỡng nhiệt phát triển là ${C} °C, tổng nhiệt hữu hiệu của vòng đời là ${S} độ.ngày (tổng nhiệt hữu hiệu = (nhiệt độ môi trường − ngưỡng nhiệt) · số ngày). Nhiệt độ trung bình của môi trường là ${T} °C.`,h:'thời gian hoàn thành vòng đời của loài sâu này',a:D,u:'ngày',w:[lam(S/T,0),lam(S/C,0),lam(S/(T+C),0)],s:`${S} : (${T} − ${C}) = ${D} ngày.`}}]});
DB(23,{d1:['VD',r=>{const m=r.pick([25,30]),X=[5,10,15,20,25,30,35,40],f=(x,a,b,o)=>x<=a||x>=b?0:x<=o?Math.round(10*(x-a)/(o-a)):Math.round(10*(b-x)/(b-o));const A=X.map(x=>f(x,5,40,25)),B=X.map(x=>f(x,15,35,25));return{d:`Đồ thị biểu diễn mức sinh trưởng của hai loài cá theo nhiệt độ nước.${hinhDuong({x:X.map(String),y:[12,2],xl:'Nhiệt độ (°C)',yl:'Mức sinh trưởng',d:[['Loài A',A],['Loài B',B]]})}`,i:[
  ['Loài A có giới hạn sinh thái về nhiệt độ rộng hơn loài B.','Loài B có giới hạn sinh thái về nhiệt độ rộng hơn loài A.','Loài A: 5 – 40 °C; loài B: 15 – 35 °C.'],
  ['Cả hai loài sinh trưởng tốt nhất ở khoảng 25 °C.','Cả hai loài sinh trưởng tốt nhất ở khoảng 40 °C.','Hai đường đạt đỉnh ở 25 °C.'],
  ['Ở 10 °C, loài B không tồn tại được.','Ở 10 °C, loài B sinh trưởng tốt hơn loài A.','10 °C thấp hơn giới hạn dưới của loài B.'],
  ['Khi đem nuôi ở vùng có mùa đông lạnh, nên chọn loài A.','Khi đem nuôi ở vùng có mùa đông lạnh, nên chọn loài B.','Loài A chịu được nhiệt độ thấp hơn.']]}}]});
CTL(23,{t1:['VD','Mỗi loài sinh vật chỉ sống được trong một giới hạn nhất định của môi trường.',[
  ['Phân biệt khoảng thuận lợi và khoảng chống chịu.',[['Khoảng thuận lợi: sinh vật thực hiện chức năng sống tốt nhất.',.25],['Khoảng chống chịu: sinh vật vẫn sống nhưng hoạt động sinh lí bị ức chế.',.25]]],
  ['Nêu hai ứng dụng hiểu biết về giới hạn sinh thái trong sản xuất nông nghiệp.',[['Chọn giống cây trồng, vật nuôi phù hợp với khí hậu, đất đai của vùng; gieo trồng đúng thời vụ.',.25],['Điều chỉnh nhiệt độ, ánh sáng, độ ẩm về khoảng thuận lợi (nhà kính, sưởi ấm, làm mát chuồng trại).',.25]]]]]});
/* ---------------- Bài 24. Sinh thái học quần thể ---------------- */
KP(24,'p','NB','sinh thái học quần thể',[
  ['Quần thể là tập hợp cá thể cùng loài, sống trong một không gian, thời gian xác định và có khả năng sinh sản tạo thế hệ mới.','Quần thể là tập hợp các cá thể khác loài sống chung một nơi.','Nhiều loài sống chung là quần xã.'],
  ['Quan hệ hỗ trợ giúp quần thể khai thác tối ưu nguồn sống, tăng khả năng sống sót.','Quan hệ hỗ trợ làm giảm khả năng sống sót của cá thể.','Đó là hiệu quả nhóm.'],
  ['Cạnh tranh cùng loài xảy ra khi mật độ cao, nguồn sống không đủ.','Cạnh tranh cùng loài luôn làm quần thể diệt vong.','Cạnh tranh giúp duy trì số lượng phù hợp với sức chứa.'],
  ['Mật độ là đặc trưng quan trọng vì ảnh hưởng đến mức sử dụng nguồn sống, khả năng sinh sản, tử vong.','Mật độ quần thể luôn cố định, không thay đổi theo mùa.','Mật độ thay đổi theo mùa, theo điều kiện sống.'],
  ['Phân bố theo nhóm là kiểu phân bố phổ biến nhất trong tự nhiên.','Phân bố đồng đều là kiểu phân bố phổ biến nhất trong tự nhiên.','Do nguồn sống phân bố không đều và sinh vật sống tụ họp.'],
  ['Tăng trưởng theo tiềm năng sinh học có đường cong hình chữ J.','Tăng trưởng theo tiềm năng sinh học có đường cong hình chữ S.','Hình chữ S khi môi trường bị giới hạn.'],
  ['Kích thước quần thể phụ thuộc mức sinh sản, tử vong, nhập cư, xuất cư.','Kích thước quần thể chỉ phụ thuộc mức sinh sản.','N<sub>t</sub> = N<sub>0</sub> + B − D + I − E.'],
  ['Kích thước quần thể xuống dưới mức tối thiểu thì quần thể dễ suy thoái, diệt vong.','Kích thước quần thể xuống dưới mức tối thiểu thì quần thể tăng trưởng nhanh nhất.','Khó gặp nhau sinh sản, giao phối gần tăng.']]);
BG(24,'b',['TH','VD'],{a:'Hiện tượng # là ví dụ về',b:'Hiện tượng nào sau đây là ví dụ về #?',c:'quan hệ và biến động trong quần thể',p:'Hiện tượng # là ví dụ về @'},[
  ['các cây thông mọc gần nhau có rễ nối liền','quan hệ hỗ trợ cùng loài'],['các cây trong rừng tranh nhau ánh sáng, cây yếu chết dần','quan hệ cạnh tranh cùng loài'],['số lượng ếch tăng vào mùa mưa hằng năm','biến động theo chu kì mùa'],['số lượng thỏ giảm mạnh do cháy rừng','biến động không theo chu kì'],['số lượng thỏ rừng và linh miêu Canada dao động 9 – 10 năm một lần','biến động theo chu kì nhiều năm']]);
BG(24,'c',['TH','VD'],{a:'Kiểu # của quần thể thường gặp khi',b:'Kiểu phân bố hoặc tăng trưởng nào của quần thể thường gặp khi #?',c:'các kiểu phân bố cá thể và tăng trưởng của quần thể',p:'Kiểu # của quần thể thường gặp khi @'},[
  ['phân bố theo nhóm','nguồn sống phân bố không đều, cá thể sống tụ họp'],['phân bố đồng đều','nguồn sống phân bố đều, các cá thể cạnh tranh gay gắt'],['phân bố ngẫu nhiên','nguồn sống phân bố đều, các cá thể không cạnh tranh gay gắt'],['tăng trưởng theo đường cong hình chữ J','môi trường sống không bị giới hạn']]);
CH(24,{
  q1:['VD',[
    ['Nuôi cá trong ao đến khi cá chậm lớn dù cho ăn đủ, nước vẫn sạch là do mật độ quá cao. Biện pháp đúng là','thu hoạch bớt cá hoặc tăng diện tích ao',['thả thêm cá giống','giảm lượng thức ăn','tháo cạn nước'],'Giảm mật độ làm giảm cạnh tranh.'],
    ['Khi đánh cá, nhiều mẻ lưới có tỉ lệ cá nhỏ chiếm ưu thế, cá lớn rất ít. Điều này cho thấy','nguồn cá đang bị khai thác quá mức',['nguồn cá chưa khai thác hết tiềm năng','quần thể cá đang ổn định','cá sinh sản quá ít'],'Cần hạn chế đánh bắt để quần thể phục hồi.'],
    ['Quần thể có tháp tuổi đáy hẹp, nhóm trước sinh sản ít hơn nhóm sinh sản là quần thể','đang suy giảm',['đang phát triển','ổn định','mới hình thành'],'Số cá thể bổ sung ít hơn số mất đi.'],
    ['Trong chăn nuôi gà đẻ trứng thương phẩm, tỉ lệ trống : mái nên là','ít trống hoặc không cần trống',['1 : 1','nhiều trống hơn mái','2 : 1'],'Trứng thương phẩm không cần thụ tinh.']]],
  q2:['TH',[
    ['Trong điều kiện môi trường bị giới hạn, tốc độ tăng trưởng của quần thể đạt cao nhất khi','kích thước quần thể bằng khoảng một nửa sức chứa',['quần thể vừa mới hình thành','kích thước quần thể bằng sức chứa','kích thước quần thể vượt sức chứa'],'Điểm uốn của đường cong hình chữ S.'],
    ['Khi mật độ quần thể tăng quá cao, hiện tượng nào thường xảy ra?','xuất cư tăng, mức sinh giảm, mức tử tăng',['mức sinh tăng, mức tử giảm','cạnh tranh giảm','nguồn sống tăng'],'Quần thể tự điều chỉnh về trạng thái cân bằng.'],
    ['Tăng dân số quá nhanh gây ra hậu quả nào?','thiếu tài nguyên, chỗ ở, ô nhiễm môi trường',['tài nguyên được phục hồi','giảm rác thải','rừng được mở rộng'],'Vượt quá khả năng đáp ứng của môi trường.']]]});
BT(24,{
  n1:[['TH','TH'],r=>{const S=r.pick([20,25,40,50]),m=r.int(3,12);return{d:`Một quần thể cây thông có ${S*m} cây phân bố trên diện tích ${S} ha.`,h:'mật độ của quần thể',a:m,u:'cây/ha',w:[S*m/10,m+2,2*m],s:`${S*m} : ${S} = ${m} cây/ha.`}}],
  n2:[['VD','VD'],r=>{const N=r.pick([200,400,500,800,1000]),b=r.int(12,20),d=r.int(4,9),i=r.int(1,3),e=r.int(1,3),g=b-d+i-e,a=N*(100+g)/100;return{d:`Một quần thể có ${so(N)} cá thể. Trong một năm, tỉ lệ sinh là ${b}%, tử vong ${d}%, nhập cư ${i}%, xuất cư ${e}%.`,h:'số cá thể của quần thể sau một năm',a,u:'cá thể',w:[N*(100+b-d-i+e+(i===e?1:0))/100,N*(100+b+d)/100,N*(100+b)/100],s:`${so(N)} · (1 + ${b}% − ${d}% + ${i}% − ${e}%) = ${so(a)}.`}}],
  n3:['VDC',r=>{const M=r.pick([40,50,60,80]),k=r.pick([4,5,8,10]),R=r.int(8,15),C=R*k,a=M*k;return{d:`Để ước tính số cá trong hồ, người ta bắt ${M} con, đánh dấu rồi thả lại. Vài ngày sau bắt ${C} con, thấy ${R} con có dấu.`,h:'số cá ước tính trong hồ',a,u:'con',w:[M*R,M+C,C*2,a*2],s:`N = ${M} · ${C} : ${R} = ${so(a)} con.`}}],
  n4:['VDC',r=>{const N=r.pick([10,20,50]),n=r.int(3,6),k=2;return{d:`Một quần thể vi sinh vật có ${N} tế bào, trong điều kiện môi trường không giới hạn cứ mỗi giờ số tế bào tăng gấp đôi.`,h:`số tế bào sau ${n} giờ`,a:N*2**n,u:'tế bào',w:[N*2*n,N*2**(n-1),N*2**(n+1)],s:`${N} · 2${sup(n)} = ${so(N*2**n)}.`}}]});
DB(24,{d1:['VD',r=>{const K=r.pick([400,500,600]),X=[0,1,2,3,4,5,6,7,8],V=X.map(x=>Math.round(K/(1+24*Math.exp(-1.1*x))));return{d:`Đồ thị cho biết số lượng cá thể của một quần thể sau khi thả vào một hòn đảo.${hinhDuong({x:X.map(String),y:[K+100,100],xl:'Thời gian (năm)',yl:'Số cá thể',d:[['Quần thể',V]],tron:true})}`,i:[
  ['Quần thể tăng trưởng trong điều kiện môi trường bị giới hạn.','Quần thể tăng trưởng theo tiềm năng sinh học trong suốt thời gian.','Đường cong hình chữ S.'],
  [`Sức chứa của đảo đối với quần thể này khoảng ${K} cá thể.`,`Sức chứa của đảo đối với quần thể này khoảng ${K/2} cá thể.`,'Đường cong tiến tới giá trị này rồi ổn định.'],
  ['Quần thể tăng nhanh nhất vào khoảng năm thứ 3.','Quần thể tăng nhanh nhất vào năm thứ 8.','Khi số lượng xấp xỉ một nửa sức chứa.'],
  ['Khi quần thể ổn định, mức sinh sản xấp xỉ mức tử vong (nếu không có di cư).','Khi quần thể ổn định, không còn cá thể nào sinh ra hay chết đi.','Số sinh ra bù cho số chết đi.']]}}],
 d2:['VD',r=>({d:`Cấu trúc nhóm tuổi của ba quần thể thú (tỉ lệ %):${hinhBangS([['Nhóm tuổi','Quần thể 1','Quần thể 2','Quần thể 3'],['Trước sinh sản','55','36','20'],['Đang sinh sản','32','37','38'],['Sau sinh sản','13','27','42']])}`,i:[
  ['Quần thể 1 đang phát triển.','Quần thể 1 đang suy giảm.','Nhóm trước sinh sản chiếm ưu thế.'],
  ['Quần thể 3 cần được bảo vệ trước tiên.','Quần thể 1 cần được bảo vệ trước tiên.','Nhóm trước sinh sản quá ít.'],
  ['Quần thể 2 có số lượng tương đối ổn định.','Quần thể 2 sẽ tăng gấp đôi trong thời gian ngắn.','Nhóm trước sinh sản và đang sinh sản xấp xỉ nhau.'],
  ['Có thể khai thác hợp lí ở quần thể 1 mà ít ảnh hưởng đến số lượng.','Nên khai thác nhiều ở quần thể 3.','Quần thể 1 có khả năng phục hồi nhanh.']]})],
 d3:['VD',r=>({d:`Đồ thị mô phỏng số lượng thỏ và linh miêu qua các năm.${hinhDuong({x:['0','2','4','6','8','10','12','14','16','18','20'],y:[100,20],xl:'Năm',yl:'Số lượng (nghìn con)',d:[['Thỏ',[20,45,80,60,25,18,40,82,62,28,20]],['Linh miêu',[10,12,28,42,24,10,12,27,44,25,11]]],tron:true})}`,i:[
  ['Số lượng cả hai loài biến động theo chu kì khoảng 10 năm.','Số lượng cả hai loài biến động không theo chu kì.','Đỉnh lặp lại sau khoảng 10 năm.'],
  ['Số lượng linh miêu đạt đỉnh sau số lượng thỏ.','Số lượng linh miêu đạt đỉnh trước số lượng thỏ.','Thỏ là thức ăn của linh miêu.'],
  ['Khi thỏ giảm mạnh, linh miêu cũng giảm theo.','Khi thỏ giảm mạnh, linh miêu tăng liên tục.','Thiếu thức ăn làm mức tử vong tăng.'],
  ['Hai loài khống chế số lượng lẫn nhau.','Số lượng hai loài không liên quan đến nhau.','Đây là hiện tượng khống chế sinh học.']]})]});
CTL(24,{t1:['VD','Một hợp tác xã nuôi cá muốn đạt năng suất cao và bền vững.',[
  ['Vì sao không nên thả cá với mật độ quá cao?',[['Mật độ cao gây cạnh tranh thức ăn, O2, nơi ở; cá chậm lớn, dễ mắc bệnh.',.25],['Mức sinh giảm, mức tử tăng, năng suất giảm.',.25]]],
  ['Giải thích vì sao nên khai thác khi quần thể ở khoảng một nửa sức chứa.',[['Khi đó tốc độ tăng trưởng của quần thể lớn nhất.',.25],['Quần thể phục hồi nhanh sau khai thác, khai thác được lâu dài.',.25]]]]]});
/* ---------------- Bài 25. Thực hành: Xác định một số đặc trưng của quần thể sinh vật ---------------- */
KP(25,'p','NB','thực hành xác định đặc trưng của quần thể',[
  ['Phương pháp ô tiêu chuẩn phù hợp để xác định mật độ thực vật và động vật ít di chuyển.','Phương pháp ô tiêu chuẩn phù hợp để đếm chim đang bay.','Đếm số cá thể trong các ô có diện tích xác định.'],
  ['Phương pháp đánh dấu – thả – bắt lại dùng để ước tính số lượng động vật di chuyển.','Phương pháp đánh dấu – thả – bắt lại dùng để đếm số cây gỗ.','Ví dụ: cá, bướm, chuột.'],
  ['Các ô tiêu chuẩn cần được đặt ngẫu nhiên trong khu vực nghiên cứu.','Các ô tiêu chuẩn cần đặt ở nơi có nhiều cá thể nhất.','Để kết quả đại diện cho toàn khu vực.'],
  ['Càng nhiều ô mẫu thì kết quả ước tính càng chính xác.','Chỉ cần một ô mẫu là đủ chính xác.','Giảm sai số ngẫu nhiên.'],
  ['Dấu đánh trên con vật không được ảnh hưởng đến khả năng sống của chúng.','Dấu đánh trên con vật cần thật lớn và nặng để dễ thấy.','Nếu không, kết quả sai lệch.'],
  ['Phương pháp bắt lại giả định rằng giữa hai lần bắt không có nhiều cá thể sinh ra, chết, di cư.','Phương pháp bắt lại vẫn đúng khi phần lớn cá thể đã di cư.','Thời gian giữa hai lần bắt cần hợp lí.']]);
BG(25,'b',['TH','VD'],{a:'Để xác định # nên dùng phương pháp',b:'Phương pháp # phù hợp để xác định đại lượng nào?',c:'chọn phương pháp nghiên cứu quần thể',p:'Để xác định # nên dùng phương pháp @'},[
  ['mật độ cây cỏ ba lá trên bãi cỏ','đặt các ô tiêu chuẩn rồi đếm'],['số cá trong hồ','bắt, đánh dấu, thả, bắt lại'],['số voi trong một khu bảo tồn nhỏ','đếm trực tiếp từng cá thể'],['sự có mặt của hổ trong rừng','đặt bẫy ảnh, tìm dấu chân, phân'],['mật độ vi khuẩn trong nước','cấy pha loãng rồi đếm khuẩn lạc']]);
CH(25,{
  q1:['VD',[
    ['Nhóm học sinh đặt ô tiêu chuẩn chỉ ở nơi cỏ mọc dày. Mật độ tính được sẽ','cao hơn thực tế',['thấp hơn thực tế','đúng bằng thực tế','bằng 0'],'Mẫu không đại diện.'],
    ['Khi ước tính số ốc bằng đánh dấu – bắt lại, nhiều con bị bong mất dấu. Kết quả ước tính sẽ','lớn hơn thực tế',['nhỏ hơn thực tế','đúng thực tế','luôn bằng số con đánh dấu'],'Số con có dấu bắt lại ít hơn nên N tính ra lớn hơn.'],
    ['Nếu bắt lại ngay sau khi thả, kết quả sai lệch vì','các con đã đánh dấu chưa phân bố đều trong quần thể',['các con đã sinh sản quá nhiều','dấu chưa khô','số con bị chết quá ít'],'Cần thời gian để chúng trộn lẫn.']]],
  q2:['TH',[
    ['Công thức ước tính kích thước quần thể (M: số con đánh dấu; C: số con bắt lần 2; R: số con có dấu trong lần 2) là','N = M · C : R',['N = M · R : C','N = C · R : M','N = M + C + R'],'Tỉ lệ con có dấu trong mẫu bằng tỉ lệ trong quần thể.'],
    ['Để xác định kiểu phân bố của một loài cây, cần','ghi lại vị trí các cá thể trong khu vực khảo sát',['đo chiều cao cây','đếm số lá','xác định tuổi cây'],'Dựa vào vị trí để nhận ra phân bố theo nhóm, đều, ngẫu nhiên.'],
    ['Đơn vị mật độ phù hợp cho cá trong ao là','con/m^3 nước hoặc con/m^2 ao',['con/giờ','kg/con','con/cây'],'Số cá thể trên đơn vị diện tích hoặc thể tích.']]]});
BT(25,{
  n1:[['TH','VD'],r=>{const m=r.int(4,9),D=r.pick([[-2,-1,0,1,2],[-1,0,1,0,0],[-3,1,2,0,0]]),v=r.shuffle(D.map(x=>m+x));return{d:`Đặt ngẫu nhiên 5 ô tiêu chuẩn, mỗi ô 1 m^2, trên bãi cỏ. Số cây cỏ mần trầu trong các ô là ${v.join('; ')}.`,h:'mật độ trung bình của loài cỏ này',a:m,u:'cây/m^2',w:[5*m,m+1,m-1],s:`(${v.join(' + ')}) : 5 = ${m} cây/m^2.`}}],
  n2:[['VD','VD'],r=>{const m=r.int(3,9),S=r.pick([100,200,300,500,800]);return{d:`Đếm trong 10 ô tiêu chuẩn, mỗi ô 1 m^2, được tổng cộng ${m*10} cây. Diện tích bãi cỏ là ${S} m^2.`,h:'số cây ước tính trên cả bãi cỏ',a:m*S,u:'cây',w:[m*10*S,m*S/10,m*S*2],s:`Mật độ: ${m*10} : 10 = ${m} cây/m^2. Số cây: ${m} · ${S} = ${so(m*S)}.`}}],
  n3:[['VD','VD'],r=>{const M=r.pick([30,40,50,60]),k=r.pick([3,4,5,6]),R=r.int(6,12);return{d:`Bắt ${M} con ốc trong vườn, đánh dấu rồi thả. Ba ngày sau bắt ${R*k} con, trong đó có ${R} con mang dấu.`,h:'số ốc ước tính trong vườn',a:M*k,u:'con',w:[M+R*k,M*R,M*(k+1)],s:`N = ${M} · ${R*k} : ${R} = ${M*k} con.`}}]});
DB(25,{d1:['VD',r=>{const a=[6,7,5,6],b=[0,18,1,17];return{d:`Hai nhóm đếm số cá thể của hai loài cây trong 4 ô tiêu chuẩn (mỗi ô 1 m^2):${hinhBangS([['Loài','Ô 1','Ô 2','Ô 3','Ô 4'],['Loài A',...a],['Loài B',...b]])}`,i:[
  ['Loài A có xu hướng phân bố đồng đều.','Loài A có xu hướng phân bố theo nhóm.','Số cây trong các ô xấp xỉ nhau.'],
  ['Loài B có xu hướng phân bố theo nhóm.','Loài B có xu hướng phân bố đồng đều.','Có ô rất nhiều, có ô hầu như không có.'],
  ['Mật độ trung bình của loài A là 6 cây/m^2.','Mật độ trung bình của loài A là 24 cây/m^2.','(6 + 7 + 5 + 6) : 4 = 6.'],
  ['Để kết luận về loài B chắc chắn hơn, cần tăng số ô tiêu chuẩn.','Bốn ô là quá nhiều, nên giảm bớt số ô.','Phân bố theo nhóm cần nhiều ô để giảm sai số.']]}}]});
HD(25,{h1:['TH','Khi xác định mật độ cây trong rừng, vì sao cần ghi rõ thời gian khảo sát?','Vì mật độ quần thể có thể thay đổi theo mùa, theo năm.',['Vì cây di chuyển theo giờ.','Vì đơn vị mật độ là cây/giờ.','Vì đo ban đêm cho kết quả âm.'],'Ghi thời gian để so sánh các lần khảo sát.'],
 h2:['VD','Hai nhóm cùng đếm một quần thể, một nhóm dùng 3 ô, một nhóm dùng 20 ô cùng kích thước. Nên tin kết quả nhóm nào hơn?','Nhóm dùng 20 ô, vì mẫu lớn hơn nên đại diện tốt hơn.',['Nhóm dùng 3 ô, vì đếm ít nên không nhầm.','Hai nhóm luôn cho kết quả như nhau.','Không nhóm nào vì phải dùng đúng 1 ô.'],'Tăng số ô làm giảm sai số lấy mẫu.']});
CTL(25,{t1:['VD','Em được giao xác định số lượng châu chấu trong một ruộng cỏ 500 m².',[
  ['Trình bày các bước tiến hành theo phương pháp đánh dấu – bắt lại.',[['Bắt ngẫu nhiên một số châu chấu (M), đánh dấu nhẹ rồi thả lại.',.25],['Sau 1 – 2 ngày bắt lần hai (C), đếm số con có dấu (R), tính N = M · C : R.',.25]]],
  ['Nêu hai yêu cầu để kết quả chính xác.',[['Dấu không bong, không ảnh hưởng đến con vật; con đánh dấu trộn đều vào quần thể.',.25],['Giữa hai lần bắt ít có sinh, tử, nhập cư, xuất cư; bắt số lượng đủ lớn và ngẫu nhiên.',.25]]]]]});
}
