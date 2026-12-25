/* ================================================================
   Vật lí 9 (phần Vật lí của Khoa học tự nhiên 9): Bài 1, Chương I. Năng lượng cơ học (Bài 2 – 4)
   Đối chiếu SGK Khoa học tự nhiên 9 (bộ thống nhất, bản đọc trên taphuan.nxbgd.vn, 12/2026).
   Kí hiệu theo SGK: trọng lượng P = 10m, thế năng Wt = Ph. Mỗi file lớp 9 nằm trong một khối { } nên hằng số không trùng với lớp khác.
   ================================================================ */
LY_G=9;
{
/* ---------------- Bài 1. Nhận biết một số dụng cụ, hoá chất. Thuyết trình một vấn đề khoa học (phần dụng cụ quang, điện từ; báo cáo) ---------------- */
const QUANG=[
  ['Đèn dây tóc kết hợp với tấm chắn có khe hẹp dùng để tạo ra chùm sáng hẹp.','Đèn dây tóc kết hợp với tấm chắn có khe hẹp dùng để đo góc khúc xạ.','Góc được đọc trên bảng chia độ; đèn và khe hẹp dùng để tạo chùm sáng hẹp.'],
  ['Bản bán trụ là một khối thuỷ tinh trong suốt.','Bản bán trụ là một tấm gương phản xạ ánh sáng, không cho ánh sáng truyền qua.','Bản bán trụ trong suốt, cho ánh sáng truyền qua.'],
  ['Bảng chia độ dùng để đọc giá trị góc tới, góc khúc xạ và góc phản xạ.','Bảng chia độ dùng để đo tiêu cự của thấu kính.','Bảng chia độ dùng để đo góc; tiêu cự là một độ dài.'],
  ['Không được để tia laser chiếu vào mắt.','Có thể nhìn thẳng vào tia laser nếu chỉ nhìn trong vài giây.','Tia laser có thể làm hỏng mắt, kể cả khi nhìn trong thời gian ngắn.'],
  ['Giá quang học giúp dịch chuyển vật sáng, thấu kính, màn chắn dọc theo cùng một trục.','Giá quang học là nguồn phát ra ánh sáng trong thí nghiệm với thấu kính.','Nguồn sáng là đèn; giá quang học để đặt và dịch chuyển các dụng cụ.'],
  ['Màn chắn trong bộ dụng cụ tìm hiểu tính chất ảnh qua thấu kính dùng để hứng ảnh.','Màn chắn trong bộ dụng cụ tìm hiểu tính chất ảnh qua thấu kính dùng để làm vật sáng.','Vật sáng là khe hình chữ F được đèn chiếu sáng; màn chắn để hứng ảnh.']];
const DIENTU=[
  ['Điện kế dùng để phát hiện dòng điện cảm ứng.','Điện kế dùng để tạo ra dòng điện cảm ứng.','Điện kế chỉ giúp nhận biết dòng điện, không tạo ra dòng điện.'],
  ['Vạch 0 của điện kế nằm ở giữa thang đo.','Vạch 0 của điện kế nằm ở đầu bên trái của thang đo.','Kim điện kế có thể lệch sang hai phía nên vạch 0 nằm ở giữa.'],
  ['Kim điện kế lệch sang phải hay sang trái tuỳ theo chiều dòng điện đi qua nó.','Kim điện kế luôn lệch sang phải với mọi chiều dòng điện đi qua nó.','Dòng điện đổi chiều thì kim lệch về phía ngược lại.'],
  ['Đồng hồ đo điện đa năng đo được hiệu điện thế, cường độ dòng điện và điện trở.','Đồng hồ đo điện đa năng chỉ đo được cường độ dòng điện.','Đồng hồ đa năng có nhiều thang đo cho các đại lượng khác nhau.'],
  ['Đồng hồ đo điện đa năng dùng được cho cả mạch điện một chiều và mạch điện xoay chiều.','Đồng hồ đo điện đa năng chỉ dùng được cho mạch điện một chiều.','Đồng hồ đa năng có thang đo một chiều (DC) và xoay chiều (AC).'],
  ['Cuộn dây nối với hai đèn LED mắc song song, ngược cực dùng để phát hiện dòng điện cảm ứng.','Cuộn dây nối với hai đèn LED mắc song song, ngược cực dùng để đo điện trở của dây dẫn.','Đèn LED sáng cho biết có dòng điện trong cuộn dây và cho biết chiều của nó.']];
LT(1,'quang','NB','dụng cụ thí nghiệm quang học',QUANG);
LT(1,'dien','NB','dụng cụ thí nghiệm điện từ',DIENTU);
LT(1,'bc','TH','viết và trình bày báo cáo một vấn đề khoa học',[
  ['Tiêu đề của báo cáo cần chính xác, mô tả rõ nội dung của báo cáo.','Tiêu đề của báo cáo nên viết chung chung để gây tò mò.','Người đọc cần biết ngay nội dung báo cáo qua tiêu đề.'],
  ['Phần Phương pháp mô tả cách làm thí nghiệm hoặc thu thập dữ liệu và các dụng cụ đã dùng.','Phần Phương pháp chỉ ghi ý kiến cảm nhận của người viết.','Phần Phương pháp giúp người khác có thể làm lại nghiên cứu.'],
  ['Phần Kết quả trình bày dữ liệu thu được, có thể dùng bảng, biểu đồ, hình ảnh.','Phần Kết quả chỉ liệt kê các tài liệu đã đọc.','Các tài liệu đã dùng được liệt kê ở phần Tài liệu tham khảo.'],
  ['Phần Thảo luận phân tích, giải thích ý nghĩa của kết quả.','Phần Thảo luận chép lại nguyên văn phần Giới thiệu.','Thảo luận là phần phân tích kết quả và so sánh với nghiên cứu khác (nếu có).'],
  ['Phần Kết luận tóm tắt các phát hiện chính.','Phần Kết luận là nơi nêu lần đầu các số liệu đo được.','Số liệu được nêu ở phần Kết quả.'],
  ['Báo cáo treo tường nên dùng ít chữ, tập trung vào hình ảnh, đồ thị.','Báo cáo treo tường nên viết thật nhiều chữ, cỡ chữ càng nhỏ càng tốt.','Người xem đứng cách xa nên báo cáo phải dễ đọc, trực quan.']]);
HD(1,{
  laser:['TH','Khi dùng đèn laser trong phòng thí nghiệm, việc nào sau đây <b>không</b> được làm?','Chiếu tia laser vào mắt người khác.',['Tắt đèn khi không dùng nữa.','Chiếu tia laser vào bản bán trụ đặt trên bảng chia độ.','Đọc hướng dẫn sử dụng trước khi bật đèn.','Đặt đèn cố định trên bàn thí nghiệm.'],'Tia laser chiếu vào mắt có thể làm hỏng mắt.'],
  kxdc:['NB','Để đo góc tới và góc khúc xạ khi ánh sáng truyền từ không khí vào thuỷ tinh, cần dùng','bản bán trụ và bảng chia độ.',['điện kế và cuộn dây dẫn.','đồng hồ đo điện đa năng.','thấu kính hội tụ và cân điện tử.','nam châm và cuộn dây dẫn.'],'Ánh sáng truyền vào bản bán trụ thuỷ tinh, góc được đọc trên bảng chia độ.'],
  dkgiua:['TH','Vì sao vạch 0 của điện kế nằm ở giữa thang đo?','Vì kim có thể lệch sang hai phía tuỳ theo chiều dòng điện.',['Vì điện kế chỉ đo được dòng điện một chiều rất lớn.','Vì kim của điện kế không bao giờ lệch khỏi vạch 0.','Vì điện kế chỉ dùng để đo điện trở.'],'Dòng điện vào chốt G và ra chốt âm thì kim lệch sang phải; dòng điện ngược lại thì kim lệch sang trái.'],
  dkphai:['TH','Dòng điện đi vào chốt G và đi ra từ chốt âm (−) của điện kế thì kim lệch sang phải. Nếu dòng điện đi vào chốt âm và đi ra từ chốt G thì kim điện kế','lệch sang trái.',['lệch sang phải.','đứng yên ở vạch 0.','quay liên tục một vòng.'],'Dòng điện đổi chiều nên kim lệch về phía ngược lại.'],
  dhdn:['NB','Dụng cụ nào sau đây đo được cả hiệu điện thế, cường độ dòng điện và điện trở?','Đồng hồ đo điện đa năng.',['Điện kế.','Bảng chia độ.','Ampe kế.','Vôn kế.'],'Đồng hồ đo điện đa năng có nhiều thang đo cho các đại lượng khác nhau.'],
  tt:['TH','Phần nào của báo cáo khoa học là một đoạn văn ngắn, nêu tổng hợp mục tiêu, phương pháp, kết quả và kết luận?','Tóm tắt.',['Tiêu đề.','Tài liệu tham khảo.','Thảo luận.','Phương pháp.'],'Phần Tóm tắt giúp người đọc nắm nhanh nội dung chính của báo cáo.'],
  thutu:['TH','Trình tự nào sau đây đúng với cấu trúc của một báo cáo khoa học?','Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận.',['Kết luận, Kết quả, Phương pháp, Giới thiệu, Thảo luận.','Phương pháp, Thảo luận, Giới thiệu, Kết quả, Kết luận.','Kết quả, Giới thiệu, Kết luận, Phương pháp, Thảo luận.'],'Sau Tiêu đề và Tóm tắt là Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.'],
  a0:['NB','Kích thước thường dùng cho báo cáo treo tường là','A0 hoặc A1.',['A4 hoặc A5.','A5 hoặc A6.','bằng một trang vở học sinh.'],'Báo cáo treo tường cần khổ lớn để người xem đọc được từ xa.']
});
const DC1=[['Điện kế','phát hiện dòng điện cảm ứng'],['Bảng chia độ','đọc giá trị góc tới, góc khúc xạ, góc phản xạ'],['Màn chắn','hứng ảnh tạo bởi thấu kính hội tụ'],['Đồng hồ đo điện đa năng','đo hiệu điện thế, cường độ dòng điện, điện trở'],['Tấm chắn có khe hẹp','tạo chùm sáng hẹp từ ánh sáng của đèn']];
const BC1=[['Giới thiệu','nêu vấn đề nghiên cứu, tầm quan trọng và mục tiêu'],['Phương pháp','mô tả cách làm thí nghiệm, thu thập và xử lí dữ liệu'],['Kết quả','trình bày dữ liệu thu được bằng bảng, biểu đồ, hình ảnh'],['Thảo luận','phân tích, giải thích ý nghĩa của kết quả'],['Kết luận','tóm tắt phát hiện chính và gợi ý nghiên cứu tiếp theo'],['Tài liệu tham khảo','liệt kê các nguồn thông tin đã sử dụng']];
NX(1,{
  dc:['NB',r=>{const L=r.shuffle(DC1),x=L[0];return{q:`Dụng cụ nào sau đây dùng để ${x[1]}?`,a:x[0]+'.',w:L.slice(1).map(y=>y[0]+'.'),s:`${x[0]} dùng để ${x[1]}.`}}],
  phan:['TH',r=>{const L=r.shuffle(BC1),x=L[0];return{q:`Phần nào của báo cáo khoa học có nhiệm vụ ${x[1]}?`,a:x[0]+'.',w:L.slice(1).map(y=>y[0]+'.'),s:`Phần ${x[0]} có nhiệm vụ ${x[1]}.`}}]
});
DEM(1,'dem1','NB','dụng cụ thí nghiệm quang học và điện từ',[...QUANG.slice(0,4),...DIENTU.slice(0,4)]);
DB(1,{
  d1:['TH',r=>{const n=r.int(4,9);return{d:`Một học sinh nối cuộn dây dẫn với điện kế, đưa nam châm lại gần cuộn dây thì thấy kim điện kế lệch sang phải ${n} vạch.`,i:[
    ['Kim điện kế lệch chứng tỏ có dòng điện chạy trong cuộn dây.','Kim điện kế lệch chứng tỏ cuộn dây bị nóng lên.','Điện kế phát hiện dòng điện.'],
    ['Khi kim lệch sang phải, dòng điện đi vào chốt G và đi ra từ chốt âm của điện kế.','Khi kim lệch sang phải, dòng điện đi vào chốt âm và đi ra từ chốt G của điện kế.','Đó là quy ước của điện kế: vào chốt G, ra chốt âm thì kim lệch sang phải.'],
    ['Nếu dòng điện đổi chiều thì kim điện kế lệch sang trái.','Nếu dòng điện đổi chiều thì kim điện kế vẫn lệch sang phải.','Chiều lệch của kim phụ thuộc vào chiều dòng điện.'],
    ['Có thể thay điện kế bằng hai đèn LED mắc song song, ngược cực để phát hiện dòng điện cảm ứng.','Có thể thay điện kế bằng bảng chia độ để phát hiện dòng điện cảm ứng.','Đèn LED sáng khi có dòng điện đủ lớn đi đúng chiều; bảng chia độ chỉ dùng để đo góc.']]}}],
  d2:['TH',r=>{const x=r.pick([['đo tiêu cự của thấu kính hội tụ','bảng số liệu các lần đo khoảng cách'],['khảo sát sự phụ thuộc của cường độ dòng điện vào hiệu điện thế','bảng số liệu và đồ thị'],['khảo sát góc khúc xạ khi thay đổi góc tới','bảng số liệu các cặp góc']]);return{d:`Một nhóm học sinh viết báo cáo về bài thực hành ${x[0]}.`,i:[
    [`${hoa1(x[1])} được đặt ở phần Kết quả.`,`${hoa1(x[1])} được đặt ở phần Tài liệu tham khảo.`,'Dữ liệu thu được trình bày ở phần Kết quả.'],
    ['Danh sách dụng cụ và các bước tiến hành được nêu ở phần Phương pháp.','Danh sách dụng cụ và các bước tiến hành được nêu ở phần Kết luận.','Phần Phương pháp mô tả cách tiến hành và dụng cụ.'],
    ['Phần Thảo luận nên phân tích nguyên nhân gây sai lệch giữa các lần đo.','Phần Thảo luận chỉ cần chép lại các bước tiến hành.','Thảo luận là phân tích, giải thích kết quả.'],
    ['Khi thuyết trình nên dùng ngôn ngữ đơn giản, rõ ràng và tương tác với người nghe.','Khi thuyết trình nên đọc nguyên văn toàn bộ báo cáo, không cần nhìn người nghe.','Bài thuyết trình thể hiện nội dung cô đọng của báo cáo.']]}}]
});
TA(1,{
  t1:['TH',r=>{const x=r.pick([['đo góc tới và góc khúc xạ khi ánh sáng truyền từ không khí vào thuỷ tinh','Đèn có khe hẹp (hoặc đèn laser), bản bán trụ thuỷ tinh, bảng chia độ','Không để tia laser chiếu vào mắt; không chạm tay vào bóng đèn đang nóng'],['quan sát ảnh của một vật qua thấu kính hội tụ','Đèn, khe hình chữ F làm vật sáng, thấu kính hội tụ, màn chắn, giá quang học','Cầm thấu kính ở phần rìa, không để rơi vỡ; không chạm tay vào bóng đèn đang nóng'],['phát hiện dòng điện cảm ứng trong cuộn dây','Cuộn dây dẫn, nam châm, điện kế (hoặc hai đèn LED mắc ngược cực), dây nối','Không nối điện kế trực tiếp vào hai cực của nguồn điện; không để nam châm gần thiết bị điện tử']]);return{d:`Một nhóm học sinh chuẩn bị làm thí nghiệm ${x[0]}.`,p:[
    ['Kể tên các dụng cụ cần dùng.',[[x[1],.5]]],['Nêu hai lưu ý khi sử dụng các dụng cụ đó.',[[x[2],.5]]]]}}],
  t2:['TH',r=>{const [a,b]=r.shuffle(BC1.slice(0,5));return{d:'Một báo cáo khoa học thường gồm các phần: Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo.',p:[
    [`Nêu nhiệm vụ của phần ${a[0]} và phần ${b[0]}.`,[[`Phần ${a[0]}: ${a[1]}`,.25],[`Phần ${b[0]}: ${b[1]}`,.25]]],
    ['So sánh một ưu điểm và một nhược điểm của báo cáo treo tường với bài thuyết trình trên phần mềm trình chiếu.',[['Ưu điểm: nhiều người xem được trong thời gian dài, không cần máy chiếu',.25],['Nhược điểm: nội dung cố định, diện tích có hạn, không dùng được hiệu ứng, video',.25]]]]}}]
});

/* ---------------- Bài 2. Động năng. Thế năng ---------------- */
const GOC='Chọn gốc thế năng tại mặt đất.';
LT(2,'dn','NB','động năng',[
  ['Động năng là năng lượng mà vật có được do chuyển động.','Động năng là năng lượng mà vật có được khi ở một độ cao nhất định.','Năng lượng do vật ở độ cao so với gốc là thế năng.'],
  ['Động năng của vật phụ thuộc vào khối lượng và tốc độ của vật.','Động năng của vật chỉ phụ thuộc vào khối lượng của vật.','Wđ = mv²/2 phụ thuộc cả m và v.'],
  ['Vật đứng yên so với mặt đất thì động năng của vật so với mặt đất bằng 0.','Vật đứng yên so với mặt đất vẫn có động năng khác 0 nếu khối lượng lớn.','v = 0 nên Wđ = 0.'],
  ['Hai vật cùng tốc độ, vật có khối lượng lớn hơn thì có động năng lớn hơn.','Hai vật cùng tốc độ thì luôn có động năng bằng nhau.','Động năng tỉ lệ thuận với khối lượng.'],
  ['Khối lượng không đổi, tốc độ tăng gấp đôi thì động năng tăng gấp bốn.','Khối lượng không đổi, tốc độ tăng gấp đôi thì động năng tăng gấp đôi.','Động năng tỉ lệ với bình phương tốc độ.'],
  ['Gió làm quay tua-bin điện vì không khí chuyển động có động năng.','Gió làm quay tua-bin điện vì không khí đứng yên có động năng.','Gió là dòng không khí chuyển động nên có động năng.']]);
LT(2,'theng','NB','thế năng trọng trường',[
  ['Thế năng trọng trường phụ thuộc vào trọng lượng của vật và độ cao của vật so với gốc thế năng.','Thế năng trọng trường phụ thuộc vào trọng lượng và tốc độ của vật.','Wt = Ph.'],
  ['Giá trị của thế năng phụ thuộc vào gốc được chọn để tính độ cao.','Giá trị của thế năng không phụ thuộc vào gốc được chọn để tính độ cao.','Đổi gốc thì độ cao h thay đổi nên thế năng thay đổi.'],
  ['Vật nằm ngay tại gốc thế năng thì thế năng trọng trường bằng 0.','Vật nằm ngay tại gốc thế năng thì thế năng trọng trường lớn nhất.','h = 0 nên Wt = 0.'],
  ['Hai vật ở cùng độ cao, vật nặng hơn thì có thế năng lớn hơn.','Hai vật ở cùng độ cao thì luôn có thế năng bằng nhau.','Thế năng tỉ lệ thuận với trọng lượng (gốc thế năng ở dưới hai vật).'],
  ['Nước trong hồ chứa ở trên cao có thế năng.','Nước trong hồ chứa ở trên cao không có năng lượng vì đang đứng yên.','Nước ở độ cao h so với tua-bin nên có thế năng.'],
  ['Đơn vị của thế năng là jun (J).','Đơn vị của thế năng là niutơn (N).','Niutơn là đơn vị của lực; thế năng là năng lượng nên đo bằng jun.']]);
HD(2,{
  ct:['NB','Động năng của vật khối lượng m (kg) chuyển động với tốc độ v (m/s) được tính bằng công thức',`${Wd} = ${fr(1,2)}${M_}${V_}${sup(2)}.`,[`${Wd} = ${M_}${V_}${sup(2)}.`,`${Wd} = ${fr(1,2)}${M_}${V_}.`,`${Wd} = 2${M_}${V_}.`],'Động năng tỉ lệ với khối lượng và bình phương tốc độ.'],
  ctt:['NB','Vật có trọng lượng P ở độ cao h so với gốc thế năng thì thế năng trọng trường của vật là',`${Wt} = ${P_}${h_}.`,[`${Wt} = ${fr(P_,h_)}.`,`${Wt} = ${fr(1,2)}${P_}${h_}.`,`${Wt} = ${P_}${h_}${sup(2)}.`],'Thế năng trọng trường bằng tích của trọng lượng và độ cao.'],
  dv:['NB','Đơn vị đo của cả động năng và thế năng là','jun (J).',['niutơn (N).','oát (W).','kilôgam (kg).','mét trên giây (m/s).'],'Động năng, thế năng là các dạng năng lượng nên đo bằng jun.'],
  dan:['TH','Vật nào sau đây có thế năng đàn hồi?','Dây cung đang được kéo căng.',['Hòn đá nằm yên trên mặt đất.','Xe đạp đang chạy trên đường nằm ngang.','Quả bóng đang lăn trên sân.'],'Thế năng đàn hồi xuất hiện khi vật bị biến dạng đàn hồi.'],
  thuydien:['TH','Ở nhà máy thuỷ điện, máy phát điện được đặt càng thấp so với mực nước hồ thì khai thác được càng nhiều năng lượng vì','độ cao của nước so với máy phát càng lớn thì thế năng càng lớn.',['nước ở dưới thấp có khối lượng lớn hơn.','nước ở dưới thấp có nhiệt độ cao hơn.','trọng lượng của nước giảm khi chảy xuống.'],'Wt = Ph, h là độ cao của mực nước hồ so với máy phát.'],
  bua:['TH','Búa đập vào thanh thép làm thanh thép biến dạng nhiều nhất khi búa có','khối lượng lớn và tốc độ lớn.',['khối lượng lớn và tốc độ nhỏ.','khối lượng nhỏ và tốc độ lớn.','khối lượng nhỏ và tốc độ nhỏ.'],'Động năng của búa càng lớn khi khối lượng và tốc độ càng lớn.'],
  cahai:['NB','Vật nào sau đây có cả động năng và thế năng so với mặt đất?','Máy bay đang bay trên bầu trời.',['Quyển sách nằm yên trên mặt bàn.','Hòn bi đang lăn trên mặt đất.','Ô tô đỗ bên đường.'],'Máy bay vừa chuyển động, vừa ở trên cao.']
});
const DN=tich([.2,.4,.5,1,2,4,5,8],[2,3,4,5,6,10,12,20]).map(([m,v])=>[m,v,m*v*v/2]).filter(x=>tk(x[2]));
const TN=tich([.5,1,1.5,2,2.5,4,5,10],[2,3,4,5,6,8,12]).map(([m,h])=>[m,h,10*m*h]).filter(x=>tk(x[2]));
BT(2,{
  d:['NB',r=>{const [m,v,W]=r.pick(DN);return{d:`${r.pick(['Một vật','Một quả bóng','Một viên bi sắt'])} có khối lượng ${so(m)} kg đang chuyển động với tốc độ ${v} ${MS}.`,h:'động năng của vật',a:W,u:'J',w:[2*W,m*v/2,m*v===W?4*W:m*v],s:`Wđ = mv²/2 = ${so(m)}·${v}²/2 = ${so(W)} J.`}}],
  bong:['TH',r=>{const [g,v]=r.pick(tich([150,200,250,400,420,440,500,600],[5,8,10,15,20]).filter(([g,v])=>tk(g*v*v/2000)));const W=g*v*v/2000;return{d:`Một quả bóng khối lượng ${g} g bay với tốc độ ${v} ${MS}.`,h:'động năng của quả bóng',a:W,u:'J',w:[1000*W>9999?2*W:W*10,2*W,g*v/2000],s:`m = ${so(g/1000)} kg; Wđ = ${so(g/1000)}·${v}²/2 = ${so(W)} J.`}}],
  xe:['TH',r=>{const [m,v]=r.pick(tich([800,1000,1200,1500,1600,2000],[36,54,72]).filter(([m,v])=>tk(m*(v/3.6)**2/2000)));const W=m*(v/3.6)**2/2000;return{d:`Một ô tô khối lượng ${so(m)} kg chạy với tốc độ ${v} ${KMH}.`,h:'động năng của ô tô',a:W,u:'kJ',w:[2*W,W*12.96,m*v/7200],s:`v = ${v} km/h = ${so(v/3.6)} m/s; Wđ = ${so(m)}·${so(v/3.6)}²/2 = ${so(W*1000)} J = ${so(W)} kJ.`}}],
  v:['TH',r=>{const [m,v,W]=r.pick(DN);return{d:`Một vật khối lượng ${so(m)} kg có động năng ${so(W)} J.`,h:'tốc độ của vật',a:v,u:MS,w:[v*v,v/2,2*v],s:`v² = 2Wđ/m = 2·${so(W)}/${so(m)} = ${v*v}, suy ra v = ${v} m/s.`}}],
  m:['TH',r=>{const [m,v,W]=r.pick(DN);return{d:`Một vật chuyển động với tốc độ ${v} ${MS} và có động năng ${so(W)} J.`,h:'khối lượng của vật',a:m,u:'kg',w:[m/2,2*m,W/v],s:`m = 2Wđ/v² = 2·${so(W)}/${v*v} = ${so(m)} kg.`}}],
  t:['NB',r=>{const [P,h]=r.pick(tich([5,20,50,120,200,300,500],[1.2,2,3,4,5,8,15]).filter(([P,h])=>tk(P*h)));return{d:`Một vật có trọng lượng ${P} N ở độ cao ${so(h)} m so với mặt đất. ${GOC}`,h:'thế năng trọng trường của vật',a:P*h,u:'J',w:[P/h,P*h/2,P*h*2],s:`Wt = Ph = ${P}·${so(h)} = ${so(P*h)} J.`}}],
  tm:['TH',r=>{const [m,h,W]=r.pick(TN);return{d:`Một vật khối lượng ${so(m)} kg được treo ở độ cao ${h} m so với mặt đất. ${GOC}`,h:'thế năng trọng trường của vật',a:W,u:'J',w:[W/10,W/2,2*W],s:`P = 10m = ${so(10*m)} N; Wt = Ph = ${so(10*m)}·${h} = ${so(W)} J.`}}],
  h:['TH',r=>{const [m,h,W]=r.pick(TN);return{d:`Một vật khối lượng ${so(m)} kg có thế năng trọng trường ${so(W)} J so với mặt đất.`,h:'độ cao của vật so với mặt đất',a:h,u:'m',w:[10*h,h/2,2*h],s:`P = ${so(10*m)} N; h = Wt/P = ${so(W)}/${so(10*m)} = ${h} m.`}}],
  tang:['VD',r=>{const [P,h,y]=r.pick(tich([200,300,400,500],[12,15,18,20],[1,1.2,1.4,1.5]).filter(([P,h,y])=>tk(P*(h+y)/1000)));return{d:`Một công nhân đứng trên sân thượng cao ${h} m so với mặt đất, vác một bao hàng có trọng lượng ${P} N. Bao hàng cách mặt sân thượng ${so(y)} m. ${GOC}`,h:'thế năng trọng trường của bao hàng',a:P*(h+y)/1000,u:'kJ',w:[P*h/1000,P*y/1000,P*(h-y)/1000],s:`Độ cao so với mặt đất: ${h} + ${so(y)} = ${so(h+y)} m; Wt = ${P}·${so(h+y)} = ${so(P*(h+y))} J = ${so(P*(h+y)/1000)} kJ.`}}],
  bang:['VDC',r=>{const [m,h,v]=r.pick([[2,5,10],[1.5,20,20],[.5,3.2,8],[3,1.8,6],[4,.8,4],[2,1.25,5],[5,.45,3],[1,7.2,12]]);return{d:`Một vật khối lượng ${so(m)} kg ở độ cao ${so(h)} m so với mặt đất (gốc thế năng tại mặt đất). Một vật khác có cùng khối lượng chuyển động trên mặt đất.`,h:'tốc độ của vật thứ hai để động năng của nó bằng thế năng của vật thứ nhất',a:v,u:MS,w:[v*v,v/2,2*v],s:`mv²/2 = 10mh nên v² = 20h = 20·${so(h)} = ${v*v}, suy ra v = ${v} m/s.`}}]
});
NX(2,{
  ld:['TH',r=>{const n=r.pick([2,3,4]),g=r.chance(.5);return{q:`Tốc độ của một ô tô ${g?'giảm':'tăng'} ${n} lần, khối lượng không đổi thì động năng của ô tô`,a:`${g?'giảm':'tăng'} ${n*n} lần.`,w:[`${g?'giảm':'tăng'} ${n} lần.`,`${g?'tăng':'giảm'} ${n*n} lần.`,'không đổi.'],s:`Wđ tỉ lệ với v² nên ${g?'giảm':'tăng'} ${n}² = ${n*n} lần.`}}],
  ss:['TH',r=>{const [a,b,c,d]=r.pick([[2,3,1,4],[1,6,4,2],[3,2,1,5],[5,2,2,4],[4,3,2,4]]),x=a*b*b/2,y=c*d*d/2;return{q:`Vật 1 có khối lượng ${a} kg, tốc độ ${b} m/s. Vật 2 có khối lượng ${c} kg, tốc độ ${d} m/s. So sánh nào sau đây về động năng của hai vật là đúng?`,a:x>y?'Động năng của vật 1 lớn hơn.':'Động năng của vật 2 lớn hơn.',w:[x>y?'Động năng của vật 2 lớn hơn.':'Động năng của vật 1 lớn hơn.','Động năng của hai vật bằng nhau.','Không đủ dữ kiện để so sánh.'],s:`Wđ₁ = ${so(x)} J, Wđ₂ = ${so(y)} J.`}}],
  thess:['TH',r=>{const k=r.pick([2,3,4,5]);return{q:`Hai vật ở cùng độ cao so với gốc thế năng (gốc ở phía dưới hai vật). Khối lượng của vật thứ nhất gấp ${k} lần khối lượng của vật thứ hai. Thế năng của vật thứ nhất`,a:`gấp ${k} lần thế năng của vật thứ hai.`,w:['bằng thế năng của vật thứ hai.',`bằng ${fr(1,k)} thế năng của vật thứ hai.`,`gấp ${k*k} lần thế năng của vật thứ hai.`],s:`Wt = Ph = 10mh, cùng h nên thế năng tỉ lệ thuận với khối lượng: gấp ${k} lần.`}}]
});
DB(2,{
  d1:['TH',r=>{const [m,v]=r.pick([[1000,10],[1200,15],[1500,20],[2000,10],[1600,15]]),W=m*v*v/2000;return{d:`Một ô tô khối lượng ${so(m)} kg đang chạy với tốc độ ${v} m/s trên đường nằm ngang.`,i:[
    ['Ô tô có động năng vì đang chuyển động so với mặt đường.','Ô tô không có động năng vì chạy trên đường nằm ngang.','Vật chuyển động thì có động năng.'],
    [`Động năng của ô tô là ${so(W)} kJ.`,`Động năng của ô tô là ${so(2*W)} kJ.`,`Wđ = ${so(m)}·${v}²/2 = ${so(W*1000)} J = ${so(W)} kJ.`],
    [`Nếu tốc độ tăng gấp đôi thì động năng của ô tô là ${so(4*W)} kJ.`,`Nếu tốc độ tăng gấp đôi thì động năng của ô tô là ${so(2*W)} kJ.`,'Động năng tỉ lệ với v² nên tăng gấp bốn.'],
    [`Một ô tô khác nặng gấp đôi, chạy cùng tốc độ thì có động năng ${so(2*W)} kJ.`,`Một ô tô khác nặng gấp đôi, chạy cùng tốc độ thì có động năng ${so(4*W)} kJ.`,'Động năng tỉ lệ thuận với khối lượng nên tăng gấp đôi.']]}}],
  d2:['VD',r=>{const [m,b,h]=r.pick([[2,.8,6],[1.5,.8,10],[3,1,4],[.5,.8,12],[4,.75,8]]);return{d:`Một vật khối lượng ${so(m)} kg đặt trên mặt bàn cao ${so(b)} m trong một phòng học. Sàn phòng học cao ${h} m so với mặt đất.`,i:[
    [`Trọng lượng của vật là ${so(10*m)} N.`,`Trọng lượng của vật là ${so(m)} N.`,`P = 10m = ${so(10*m)} N.`],
    ['Nếu chọn gốc thế năng tại mặt bàn thì thế năng của vật bằng 0.','Nếu chọn gốc thế năng tại mặt bàn thì thế năng của vật lớn nhất.','Khi đó h = 0.'],
    [`Nếu chọn gốc thế năng tại sàn phòng học thì thế năng của vật là ${so(10*m*b)} J.`,`Nếu chọn gốc thế năng tại sàn phòng học thì thế năng của vật là ${so(10*m*(b+h))} J.`,`Wt = ${so(10*m)}·${so(b)} = ${so(10*m*b)} J.`],
    [`Nếu chọn gốc thế năng tại mặt đất thì thế năng của vật là ${so(10*m*(b+h))} J.`,`Nếu chọn gốc thế năng tại mặt đất thì thế năng của vật là ${so(10*m*h)} J.`,`Wt = ${so(10*m)}·(${so(b)} + ${h}) = ${so(10*m*(b+h))} J.`]]}}]
});
TA(2,{
  t1:['TH',r=>{const [m,v]=r.pick([[.45,10],[.4,15],[.2,20],[.5,12],[.6,10]]),W=m*v*v/2;return{d:`Một quả bóng khối lượng ${so(m)} kg đang bay với tốc độ ${v} m/s.`,p:[
    ['Viết công thức và tính động năng của quả bóng.',[['Wđ = mv²/2',.25],[`Wđ = ${so(m)}·${v}²/2 = ${so(W)} J`,.25]]],
    ['Nếu tốc độ của bóng giảm còn một nửa thì động năng của bóng thay đổi thế nào?',[['Động năng tỉ lệ với bình phương tốc độ',.25],[`Động năng giảm 4 lần, còn ${so(W/4)} J`,.25]]]]}}],
  t2:['VD',r=>{const [P,h,y]=r.pick([[500,20,1.4],[400,15,1.5],[300,12,1.2],[450,18,1.4]]);return{d:`Một công nhân vác một bao xi măng có trọng lượng ${P} N, đứng trên sân thượng toà nhà cao ${h} m so với mặt đất. Bao xi măng cách mặt sân thượng ${so(y)} m. Tính thế năng trọng trường của bao xi măng khi:`,p:[
    ['chọn gốc thế năng tại mặt sân thượng.',[['Wt = Ph',.25],[`Wt = ${P}·${so(y)} = ${so(P*y)} J`,.25]]],
    ['chọn gốc thế năng tại mặt đất.',[[`Độ cao so với mặt đất: h = ${h} + ${so(y)} = ${so(h+y)} m`,.25],[`Wt = ${P}·${so(h+y)} = ${so(P*(h+y))} J`,.25]]]]}}]
});

/* ---------------- Bài 3. Cơ năng ---------------- */
const WC=W_+sub('c'),BQ='Bỏ qua lực cản của không khí.';
/* v² = 20h */
const ROI=[[.2,2],[.45,3],[.8,4],[1.25,5],[1.8,6],[3.2,8],[5,10],[7.2,12],[11.25,15],[20,20]];
LT(3,'cn','NB','cơ năng',[
  ['Cơ năng của vật là tổng động năng và thế năng của vật.','Cơ năng của vật là hiệu của động năng và thế năng của vật.','Wc = Wđ + Wt.'],
  ['Đơn vị của cơ năng là jun (J).','Đơn vị của cơ năng là oát (W).','Oát là đơn vị của công suất.'],
  ['Động năng và thế năng có thể chuyển hoá qua lại lẫn nhau.','Động năng có thể chuyển hoá thành thế năng nhưng thế năng không thể chuyển hoá thành động năng.','Ví dụ vật rơi: thế năng chuyển hoá thành động năng.'],
  ['Nếu cơ năng không chuyển hoá thành dạng năng lượng khác thì cơ năng của vật được bảo toàn.','Nếu cơ năng không chuyển hoá thành dạng năng lượng khác thì cơ năng của vật vẫn giảm dần.','Khi đó tổng động năng và thế năng không đổi.'],
  ['Khi có ma sát hoặc lực cản, một phần cơ năng chuyển hoá thành nhiệt năng.','Khi có ma sát hoặc lực cản, cơ năng của vật luôn được bảo toàn.','Cơ năng giảm, phần giảm đi chuyển hoá thành nhiệt năng và các dạng khác.'],
  ['Khi cơ năng không bảo toàn thì năng lượng nói chung vẫn được bảo toàn.','Khi cơ năng không bảo toàn thì một phần năng lượng tự mất đi.','Năng lượng chỉ chuyển từ dạng này sang dạng khác.']]);
LT(3,'ch','TH','sự chuyển hoá giữa động năng và thế năng',[
  ['Khi quả bóng được ném lên cao, động năng giảm dần và thế năng tăng dần.','Khi quả bóng được ném lên cao, động năng và thế năng cùng tăng dần.','Bóng đi lên thì chậm dần và cao dần.'],
  ['Khi đầu búa máy rơi xuống cọc, thế năng của búa chuyển hoá thành động năng.','Khi đầu búa máy rơi xuống cọc, động năng của búa chuyển hoá thành thế năng.','Độ cao giảm, tốc độ tăng.'],
  ['Người chơi xích đu có động năng lớn nhất khi đi qua vị trí thấp nhất.','Người chơi xích đu có động năng lớn nhất khi ở vị trí cao nhất.','Ở vị trí thấp nhất, thế năng nhỏ nhất nên động năng lớn nhất.'],
  ['Nước từ hồ chứa chảy xuống tua-bin có thế năng chuyển hoá thành động năng.','Nước từ hồ chứa chảy xuống tua-bin có động năng chuyển hoá thành thế năng.','Nước chảy từ cao xuống thấp, tốc độ tăng.'],
  ['Con lắc dao động trong không khí có độ cao cực đại giảm dần do lực cản.','Con lắc dao động trong không khí có độ cao cực đại tăng dần theo thời gian.','Lực cản làm cơ năng chuyển hoá dần thành nhiệt năng.'],
  ['Vật rơi trong không khí khi bỏ qua lực cản có cơ năng không đổi.','Vật rơi trong không khí khi bỏ qua lực cản có cơ năng tăng dần.','Phần thế năng giảm bằng phần động năng tăng.']]);
HD(3,{
  ct:['NB','Biểu thức nào sau đây là biểu thức tính cơ năng của vật?',`${WC} = ${fr(1,2)}${M_}${V_}${sup(2)} + ${P_}${h_}.`,[`${WC} = ${fr(1,2)}${M_}${V_}${sup(2)} ${MINUS} ${P_}${h_}.`,`${WC} = ${M_}${V_} + ${P_}${h_}.`,`${WC} = ${fr(1,2)}${M_}${V_} + ${P_}${h_}.`],'Cơ năng bằng tổng của động năng và thế năng.'],
  bua:['NB','Trong quá trình đầu búa máy rơi xuống để đóng cọc, có sự chuyển hoá','thế năng thành động năng.',['động năng thành thế năng.','nhiệt năng thành thế năng.','điện năng thành thế năng.'],'Độ cao giảm nên thế năng giảm, tốc độ tăng nên động năng tăng.'],
  nay:['TH','Thả quả bóng cao su rơi xuống nền nhà, sau mỗi lần nảy bóng lên thấp hơn lần trước vì','một phần cơ năng của bóng đã chuyển hoá thành nhiệt năng, năng lượng âm.',['trọng lượng của bóng tăng dần.','khối lượng của bóng giảm dần.','thế năng của bóng tự mất đi.'],'Do lực cản và va chạm với nền, cơ năng của bóng giảm dần.'],
  tau:['TH','Tàu lượn siêu tốc lao từ đỉnh dốc cao xuống chân dốc. Trong quá trình đó','thế năng của tàu giảm, động năng của tàu tăng.',['thế năng của tàu tăng, động năng của tàu giảm.','thế năng và động năng của tàu cùng tăng.','thế năng và động năng của tàu không đổi.'],'Độ cao giảm, tốc độ tăng.'],
  bt:['NB','Cơ năng của vật được bảo toàn khi','cơ năng không chuyển hoá thành dạng năng lượng khác.',['vật chuyển động có ma sát lớn.','vật rơi trong nước.','vật trượt chậm dần rồi dừng lại trên sàn.'],'Có ma sát, lực cản thì cơ năng chuyển hoá một phần thành nhiệt năng.'],
  phanh:['TH','Khi xe đang chạy trên đường nằm ngang thì phanh lại, vành phanh nóng lên. Trong quá trình này có sự chuyển hoá','động năng thành nhiệt năng.',['thế năng thành động năng.','nhiệt năng thành động năng.','động năng thành thế năng.'],'Ma sát ở phanh làm động năng của xe chuyển hoá thành nhiệt năng.']
});
BT(3,{
  tong:['NB',r=>{const [m,v,h]=r.pick(tich([.5,1,2,4,5],[2,4,6,10],[1,2,3,5]).filter(([m,v,h])=>tk(m*v*v/2+10*m*h)));const a=m*v*v/2,b=10*m*h;return{d:`Một vật khối lượng ${so(m)} kg đang bay với tốc độ ${v} ${MS} ở độ cao ${h} m so với mặt đất. ${GOC}`,h:'cơ năng của vật',a:a+b,u:'J',w:[a,b,2*a+b],s:`Wđ = ${so(m)}·${v}²/2 = ${so(a)} J; Wt = ${so(10*m)}·${h} = ${so(b)} J; Wc = ${so(a+b)} J.`}}],
  roi:['TH',r=>{const [h,v]=r.pick(ROI),m=r.pick([.5,1,1.5,2,3]);return{d:`Một vật khối lượng ${so(m)} kg được thả rơi từ độ cao ${so(h)} m so với mặt đất. Coi toàn bộ thế năng của vật chuyển hoá thành động năng.`,h:'tốc độ của vật ngay trước khi chạm đất',a:v,u:MS,w:[v*v,v/2,10*h],s:`Wđ = Wt = 10mh nên v² = 20h = 20·${so(h)} = ${v*v}, suy ra v = ${v} m/s.`}}],
  nem:['TH',r=>{const [h,v]=r.pick(ROI);return{d:`Từ mặt đất, một vật được ném thẳng đứng lên cao với tốc độ ban đầu ${v} ${MS}. ${BQ}`,h:'độ cao lớn nhất mà vật đạt được so với mặt đất',a:h,u:'m',w:[2*h,h/2,v],s:`Ở độ cao lớn nhất, toàn bộ động năng chuyển hoá thành thế năng: 10mh = mv²/2, h = v²/20 = ${v*v}/20 = ${so(h)} m.`}}],
  dnh:['TH',r=>{const [m,H,h]=r.pick(tich([.2,.5,1,2,3],[4,5,6,8,10],[1,2,3,4]).filter(([m,H,h])=>h<H&&H!==2*h&&tk(10*m*(H-h))));const a=10*m*(H-h);return{d:`Một vật khối lượng ${so(m)} kg được thả rơi từ độ cao ${H} m so với mặt đất. ${GOC} ${BQ}`,h:`động năng của vật khi vật ở độ cao ${h} m`,a,u:'J',w:[10*m*H,10*m*h,a/10],s:`Cơ năng: ${so(10*m*H)} J; thế năng ở độ cao ${h} m: ${so(10*m*h)} J; động năng: ${so(10*m*H)} − ${so(10*m*h)} = ${so(a)} J.`}}],
  hao:['TH',r=>{const [m,h,v]=r.pick([[2,5,8],[1,10,12],[.5,20,16],[4,3,6],[2,8,10],[5,2,4]]),a=10*m*h,b=m*v*v/2;return{d:`Một vật khối lượng ${so(m)} kg được thả rơi từ độ cao ${h} m, chạm đất với tốc độ ${v} ${MS}. ${GOC}`,h:'phần cơ năng đã chuyển hoá thành nhiệt năng do lực cản của không khí',a:a-b,u:'J',w:[a,b,a+b],s:`Cơ năng ban đầu: ${so(a)} J; động năng khi chạm đất: ${so(b)} J; phần chuyển hoá thành nhiệt năng: ${so(a-b)} J.`}}],
  cl:['TH',r=>{const [h,v]=r.pick(ROI.slice(0,5));return{d:`Kéo vật nặng của con lắc đơn đến vị trí A cao hơn vị trí thấp nhất O một đoạn ${so(100*h)} cm rồi thả nhẹ. ${BQ}`,h:'tốc độ của vật khi đi qua O',a:v,u:MS,w:[v*v,v/2,2*v],s:`Thế năng ở A chuyển hoá thành động năng ở O: v² = 20h = 20·${so(h)} = ${v*v}, v = ${v} m/s.`}}],
  bang:['VD',r=>{const H=r.pick([4,6,8,10,12,15,20]);return{d:`Một vật được thả rơi từ độ cao ${H} m so với mặt đất. ${GOC} ${BQ}`,h:'độ cao của vật khi động năng bằng thế năng',a:H/2,u:'m',w:[H/4,3*H/4,H/3],s:`Khi Wđ = Wt thì cơ năng bằng 2Wt: 10m·${H} = 2·10m·h, h = ${so(H/2)} m.`}}],
  nghieng:['VD',r=>{const [H,v0,v]=r.pick([[1,4,6],[2.25,2,7],[3,2,8],[2.4,4,8],[4.2,4,10],[3.2,6,10],[1.75,1,6]]);return{d:`Một người trượt ván đi qua đỉnh dốc cao ${so(H)} m với tốc độ ${v0} ${MS} rồi trượt xuống chân dốc. Bỏ qua ma sát và lực cản.`,h:'tốc độ của người ở chân dốc',a:v,u:MS,w:[v-v0,v+v0,v*v/10],s:`mv²/2 = mv₀²/2 + 10mh nên v² = v₀² + 20h = ${v0*v0} + ${so(20*H)} = ${v*v}, v = ${v} m/s.`}}],
  pt:['VDC',r=>{const [H,k]=r.pick(tich([2,4,5,10,20],[10,20,25,40]));return{d:`Một quả bóng được thả rơi từ độ cao ${H} m. Khi chạm sàn, bóng mất ${k}% cơ năng. ${BQ}`,h:'độ cao lớn nhất mà bóng nảy lên được',a:H*(100-k)/100,u:'m',w:[H*k/100,H*(100-k)/200,H],s:`Cơ năng còn lại ${100-k}% nên độ cao: ${100-k}% · ${H} = ${so(H*(100-k)/100)} m.`}}]
});
NX(3,{
  clvt:['NB',r=>{const x=r.pick([['động năng của vật nặng lớn nhất','O'],['thế năng của vật nặng lớn nhất','A và B'],['động năng của vật nặng bằng 0','A và B'],['thế năng của vật nặng nhỏ nhất','O']]);return{q:`Con lắc đơn dao động giữa hai vị trí cao nhất A và B, đi qua vị trí thấp nhất O như hình vẽ. Bỏ qua lực cản. Vị trí mà ${x[0]} là${hinhCL()}`,a:x[1]+'.',w:x[1]==='O'?['A.','B.','A và B.']:['O.','A và O.','B và O.'],s:x[1]==='O'?'O là vị trí thấp nhất: thế năng nhỏ nhất, động năng lớn nhất.':'Ở A và B vật ở cao nhất và dừng lại trong chốc lát: thế năng lớn nhất, động năng bằng 0.'}}],
  clch:['TH',r=>{const g=r.chance(.5);return{q:`Vật nặng của con lắc đơn chuyển động từ ${g?'A đến O':'O đến B'} (hình vẽ, O là vị trí thấp nhất). Trong quá trình đó${hinhCL()}`,a:g?'thế năng chuyển hoá thành động năng.':'động năng chuyển hoá thành thế năng.',w:[g?'động năng chuyển hoá thành thế năng.':'thế năng chuyển hoá thành động năng.','cả động năng và thế năng cùng tăng.','cả động năng và thế năng không đổi.'],s:g?'Vật đi xuống: độ cao giảm, tốc độ tăng.':'Vật đi lên: độ cao tăng, tốc độ giảm.'}}],
  pttram:['VD',r=>{const [a,b]=r.pick([[10,4],[8,2],[5,1],[20,5],[10,2],[12,3]]);return{q:`Một vật được thả rơi từ độ cao ${a} m, bỏ qua lực cản, gốc thế năng ở mặt đất. Khi vật ở độ cao ${b} m, tỉ số giữa động năng và thế năng của vật là`,a:`${so(+((a-b)/b).toPrecision(3))}.`,w:[so(+(a/b).toPrecision(3)),so(+(b/a).toPrecision(3)),so(+((a+b)/b).toPrecision(3))].map(x=>x+'.'),s:`Wđ/Wt = (${a} − ${b})/${b} = ${so(+((a-b)/b).toPrecision(3))}.`}}]
});
DB(3,{
  d1:['TH',r=>{const [m,h,v]=r.pick([[1,5,10],[2,3.2,8],[.5,20,20],[1.5,7.2,12],[4,1.8,6]]),W=10*m*h;return{d:`Một vật khối lượng ${so(m)} kg được thả rơi từ độ cao ${so(h)} m so với mặt đất. ${GOC} ${BQ}`,i:[
    [`Lúc bắt đầu thả, thế năng của vật là ${so(W)} J.`,`Lúc bắt đầu thả, thế năng của vật là ${so(W/10)} J.`,`Wt = 10mh = ${so(W)} J.`],
    ['Lúc bắt đầu thả, động năng của vật bằng 0.','Lúc bắt đầu thả, động năng của vật bằng thế năng của vật.','Vật được thả từ trạng thái đứng yên.'],
    ['Trong khi rơi, cơ năng của vật không đổi.','Trong khi rơi, cơ năng của vật giảm dần.','Bỏ qua lực cản nên cơ năng bảo toàn.'],
    [`Tốc độ của vật ngay trước khi chạm đất là ${v} m/s.`,`Tốc độ của vật ngay trước khi chạm đất là ${2*v} m/s.`,`v² = 20h = ${v*v}, v = ${v} m/s.`]]}}],
  d2:['TH',r=>{const [h,v,m]=r.pick([[.2,2,.1],[.45,3,.2],[.8,4,.05],[.2,2,.5],[.45,3,.4]]);return{d:`Con lắc đơn có vật nặng khối lượng ${so(m*1000)} g dao động giữa A và B, O là vị trí thấp nhất (hình vẽ). A cao hơn O ${so(h*100)} cm. Chọn gốc thế năng tại O, bỏ qua lực cản.${hinhCL()}`,i:[
    [`Thế năng của vật tại A là ${so(10*m*h)} J.`,`Thế năng của vật tại A là ${so(1000*m*h)} J.`,`Wt = 10·${so(m)}·${so(h)} = ${so(10*m*h)} J.`],
    ['Độ cao của B so với O bằng độ cao của A so với O.','Độ cao của B so với O nhỏ hơn độ cao của A so với O.','Cơ năng bảo toàn nên hai vị trí dừng có cùng thế năng.'],
    [`Tốc độ của vật khi qua O là ${v} m/s.`,`Tốc độ của vật khi qua O là ${v*v} m/s.`,`v² = 20h = ${v*v}, v = ${v} m/s.`],
    ['Trong thực tế, do lực cản, độ cao cực đại của vật giảm dần.','Trong thực tế, do lực cản, độ cao cực đại của vật tăng dần.','Cơ năng chuyển hoá dần thành nhiệt năng.']]}}]
});
TA(3,{
  t1:['TH',r=>{const [m,h,v]=r.pick([[1.5,3.2,8],[2,5,10],[.5,1.8,6],[1,7.2,12],[3,1.25,5]]);return{d:`Một vật khối lượng ${so(m)} kg được thả rơi từ độ cao ${so(h)} m so với mặt đất. ${GOC} Coi toàn bộ thế năng chuyển hoá thành động năng.`,p:[
    ['Tính cơ năng của vật.',[['Lúc thả vật chưa có động năng nên Wc = Wt = Ph',.25],[`Wc = ${so(10*m)}·${so(h)} = ${so(10*m*h)} J`,.25]]],
    ['Tính tốc độ của vật khi vừa chạm đất.',[[`mv²/2 = ${so(10*m*h)} J`,.25],[`v² = ${v*v}, v = ${v} m/s`,.25]]]]}}],
  t2:['VD',r=>{const [m,H,v]=r.pick([[30,2.5,4],[25,2,4],[40,3,6],[20,3.2,5]]),a=10*m*H,b=m*v*v/2;return{d:`Một em bé khối lượng ${m} kg trượt không vận tốc đầu từ đỉnh cầu trượt cao ${so(H)} m, đến chân cầu trượt có tốc độ ${v} m/s. Chọn gốc thế năng tại chân cầu trượt.`,p:[
    ['Tính thế năng của em bé ở đỉnh và động năng ở chân cầu trượt.',[[`Wt = ${10*m}·${so(H)} = ${so(a)} J`,.25],[`Wđ = ${m}·${v}²/2 = ${so(b)} J`,.25]]],
    ['Cơ năng có được bảo toàn không? Tính phần năng lượng đã chuyển hoá thành nhiệt năng.',[['Không bảo toàn vì có ma sát, động năng ở chân nhỏ hơn thế năng ở đỉnh',.25],[`${so(a)} − ${so(b)} = ${so(a-b)} J`,.25]]]]}}]
});

/* ---------------- Bài 4. Công và công suất ---------------- */
LT(4,'cong','NB','công cơ học',[
  ['Công của lực làm vật dịch chuyển theo hướng của lực bằng tích của lực và quãng đường dịch chuyển.','Công của lực làm vật dịch chuyển theo hướng của lực bằng thương của lực và quãng đường dịch chuyển.','A = Fs.'],
  ['Đơn vị của công là jun: 1 J = 1 N·m.','Đơn vị của công là oát: 1 W = 1 N·m.','Oát là đơn vị công suất, 1 W = 1 J/s.'],
  ['Thực hiện công là một cách truyền năng lượng từ vật này sang vật khác.','Thực hiện công không làm thay đổi năng lượng của vật.','Công là số đo phần năng lượng được truyền trong tương tác giữa các vật.'],
  ['Lực vuông góc với hướng dịch chuyển của vật thì không thực hiện công.','Lực vuông góc với hướng dịch chuyển của vật thì thực hiện công lớn nhất.','Khi đó công của lực bằng 0.'],
  ['Vận động viên đứng yên giữ tạ trên cao thì lực giữ tạ không thực hiện công.','Vận động viên đứng yên giữ tạ trên cao thì lực giữ tạ thực hiện công rất lớn.','Tạ không dịch chuyển nên công bằng 0.'],
  ['Calo (cal) và BTU cũng là đơn vị đo công, năng lượng.','Calo (cal) và BTU là đơn vị đo lực.','1 cal = 4,186 J; 1 BTU = 1&nbsp;055 J.']]);
LT(4,'cs','NB','công suất',[
  ['Công suất đặc trưng cho tốc độ thực hiện công.','Công suất đặc trưng cho độ lớn của lực tác dụng.','Công suất cho biết công được thực hiện nhanh hay chậm.'],
  ['Công suất bằng công thực hiện được chia cho thời gian thực hiện công.','Công suất bằng công thực hiện được nhân với thời gian thực hiện công.','Công suất = A/t.'],
  ['Hai máy thực hiện cùng một công, máy nào mất ít thời gian hơn thì có công suất lớn hơn.','Hai máy thực hiện cùng một công thì luôn có công suất bằng nhau.','Cùng A, t nhỏ hơn thì A/t lớn hơn.'],
  ['Đơn vị của công suất là oát: 1 W = 1 J/s.','Đơn vị của công suất là jun: 1 J = 1 W/s.','1 W = 1 J/s.'],
  ['Mã lực (HP) là một đơn vị của công suất.','Mã lực (HP) là một đơn vị của lực.','1 HP = 746 W.'],
  ['1 kW bằng 1&nbsp;000 W.','1 kW bằng 100 W.','Kilô nghĩa là một nghìn.']]);
HD(4,{
  ct:['NB','Công của lực F làm vật dịch chuyển quãng đường s theo hướng của lực là',`${A_} = ${LF}${s_}.`,[`${A_} = ${fr(LF,s_)}.`,`${A_} = ${fr(s_,LF)}.`,`${A_} = ${LF}${s_}${sup(2)}.`],'Công bằng lực nhân với quãng đường dịch chuyển theo hướng của lực.'],
  ctcs:['NB','Trong thời gian t, công thực hiện được là A. Công suất được tính bằng công thức',`${P_} = ${fr(A_,t_)}.`,[`${P_} = ${A_}${t_}.`,`${P_} = ${fr(t_,A_)}.`,`${P_} = ${A_}${t_}${sup(2)}.`],'Công suất là công thực hiện trong một đơn vị thời gian.'],
  co:['TH','Trường hợp nào sau đây có công cơ học?','Người công nhân đẩy xe hàng chuyển động trên sàn.',['Học sinh ngồi học bài.','Vận động viên đứng yên giữ quả tạ trên cao.','Người đẩy bức tường nhưng tường không dịch chuyển.','Quyển sách nằm yên trên bàn.'],'Có công cơ học khi có lực tác dụng và vật dịch chuyển (không vuông góc với lực).'],
  khong:['TH','Một vật trượt trên mặt sàn nằm ngang. Lực nào sau đây <b>không</b> thực hiện công?','Trọng lực.',['Lực kéo theo phương ngang.','Lực đẩy theo phương ngang.','Lực ma sát trượt.'],'Trọng lực vuông góc với hướng dịch chuyển nên công bằng 0.'],
  dv:['NB','Đơn vị nào sau đây <b>không</b> phải là đơn vị của công?','W.',['J.','kJ.','cal.','BTU.','N·m.'],'Oát (W) là đơn vị của công suất.'],
  dvcs:['NB','Đơn vị nào sau đây <b>không</b> phải là đơn vị của công suất?','kJ.',['kW.','HP.','MW.','BTU/h.','J/s.'],'Kilôjun (kJ) là đơn vị của công, năng lượng.'],
  yn:['TH','Trên nhãn của một máy bơm ghi 750 W. Con số này cho biết khi hoạt động bình thường, máy','tiêu thụ năng lượng 750 J trong mỗi giây.',['tiêu thụ năng lượng 750 J trong mỗi giờ.','tác dụng lực đẩy 750 N.','bơm được 750 lít nước trong mỗi giây.'],'1 W = 1 J/s.']
});
const CG=tich([20,40,50,80,100,150,200,250,500,700],[2,3,4,5,8,10,12,20]).filter(([F,s])=>tk(F*s));
BT(4,{
  a:['NB',r=>{const [F,s]=r.pick(CG);return{d:`Một người đẩy xe hàng bằng lực ${F} N theo phương nằm ngang, xe dịch chuyển ${s} m theo hướng của lực.`,h:'công của lực đẩy',a:F*s,u:'J',w:[F/s,F*s/2,F+s],s:`A = Fs = ${F}·${s} = ${so(F*s)} J.`}}],
  nang:['TH',r=>{const [m,h]=r.pick(tich([5,10,20,40,50,60,80],[1.2,1.5,2,3,4,5,10]).filter(([m,h])=>tk(10*m*h)));return{d:`Một xe nâng đưa đều một thùng hàng khối lượng ${m} kg từ mặt đất lên độ cao ${so(h)} m theo phương thẳng đứng.`,h:'công của lực nâng',a:10*m*h,u:'J',w:[m*h,5*m*h,20*m*h],s:`Lực nâng bằng trọng lượng: F = 10·${m} = ${10*m} N; A = ${10*m}·${so(h)} = ${so(10*m*h)} J.`}}],
  F:['TH',r=>{const [F,s]=r.pick(CG);return{d:`Một lực kéo làm vật dịch chuyển ${s} m theo hướng của lực và thực hiện công ${so(F*s)} J.`,h:'độ lớn của lực kéo',a:F,u:'N',w:[F*s*s>9999?F/2:F*s*s,2*F,F/2],s:`F = A/s = ${so(F*s)}/${s} = ${F} N.`}}],
  P:['NB',r=>{const [A,t]=r.pick(tich([500,600,900,1200,1800,2400,3000,6000],[5,10,15,20,30,40,60]).filter(([A,t])=>tk(A/t)));return{d:`Một máy nâng thực hiện công ${so(A)} J trong ${t} s.`,h:'công suất của máy',a:A/t,u:'W',w:[A*t,2*A/t,A/t/2],s:`Công suất = A/t = ${so(A)}/${t} = ${so(A/t)} W.`}}],
  Pn:['TH',r=>{const [P,h,t]=r.pick(tich([300,400,500,600,700,800],[1,1.5,2,3,4,6],[4,5,8,10,12,15,20]).filter(([P,h,t])=>tk(P*h/t)&&P*h/t>=25));return{d:`Xe nâng đưa đều một thùng hàng có trọng lượng ${P} N lên cao ${so(h)} m trong ${t} s.`,h:'công suất của xe nâng',a:P*h/t,u:'W',w:[P*h,P*t/h,P/t],s:`A = ${P}·${so(h)} = ${so(P*h)} J; công suất = ${so(P*h)}/${t} = ${so(P*h/t)} W.`}}],
  t:['TH',r=>{const [N,A]=r.pick(tich([50,100,200,250,400,500],[1000,2000,3000,6000,9000]).filter(([N,A])=>tk(A/N)));return{d:`Một động cơ có công suất ${N} W thực hiện công ${so(A)} J.`,h:'thời gian động cơ làm việc',a:A/N,u:'s',w:[2*A/N,A/N/2,A/N*10],s:`t = A/công suất = ${so(A)}/${N} = ${so(A/N)} s.`}}],
  kj:['TH',r=>{const [N,p]=r.pick(tich([100,200,250,500,750,1000,1500],[2,5,10,20]).filter(([N,p])=>tk(N*p*60/1000)));return{d:`Một máy bơm có công suất ${so(N)} W hoạt động liên tục trong ${p} phút.`,h:'công mà máy bơm thực hiện',a:N*p*60/1000,u:'kJ',w:[N*p/1000,N*p,N*60/p/1000],s:`t = ${so(p*60)} s; A = ${so(N)}·${so(p*60)} = ${so(N*p*60)} J = ${so(N*p*60/1000)} kJ.`}}],
  hp:['TH',r=>{const n=r.pick([2,5,10,12,20,50,100]);return{d:`Động cơ của một ${n>=50?'ô tô':n>=5?'xe máy':'máy bơm'} có công suất ${n} HP. Biết 1 HP = 746 W.`,h:'công suất của động cơ tính theo kilôoát',a:n*.746,u:'kW',tr:n===50||n===100?1:2,w:[n/.746,n*7.46,n*.0746],s:`${n}·746 = ${so(n*746)} W = ${so(n*.746)} kW.`}}],
  tim:['VD',r=>{const [n,k]=r.pick([[60,1],[72,1],[75,1],[90,1],[66,1],[120,1]]);return{d:`Mỗi lần đập, tim người thực hiện một công khoảng ${k} J. Một người có nhịp tim ${n} lần trong một phút.`,h:'công suất của tim',a:n/60,u:'W',w:[n,60/n===n/60?2:60/n,n/30],s:`Trong 60 s tim thực hiện công ${n} J; công suất = ${n}/60 = ${so(n/60)} W.`}}],
  bom:['VD',r=>{const [V,h,p]=r.pick([[6,10,10],[3,12,5],[9,10,15],[4.5,12,10],[12,5,8],[6,8,20]]),a=1e4*V*h/60/p;return{d:`Một máy bơm đưa ${so(V)} m³ nước lên bể ở độ cao ${h} m trong ${p} phút. Khối lượng của 1 m³ nước là ${so(1000)} kg. Bỏ qua hao phí.`,h:'công suất của máy bơm',a,u:'W',tr:tk(a)?null:0,w:[a/10,a*60,2*a],s:`P = 10·${so(1000*V)} = ${so(1e4*V)} N; A = ${so(1e4*V)}·${h} = ${so(1e4*V*h)} J; công suất = ${so(1e4*V*h)}/${so(60*p)} ${gan(a,Math.round(a))?'=':'≈'} ${so(Math.round(a))} W.`}}],
  Fv:['VD',r=>{const [F,v]=r.pick(tich([400,500,600,800,1000,1200],[36,54,72]).filter(([F,v])=>tk(F*v/3600)));return{d:`Một ô tô chạy đều với tốc độ ${v} ${KMH}, lực kéo của động cơ là ${so(F)} N.`,h:'công suất của lực kéo',a:F*v/3600,u:'kW',w:[F*v/1000,F*v/7200,F/v],s:`v = ${so(v/3.6)} m/s: mỗi giây xe đi ${so(v/3.6)} m, công thực hiện ${so(F)}·${so(v/3.6)} = ${so(F*v/3.6)} J; công suất = ${so(F*v/3.6)} W = ${so(F*v/3600)} kW.`}}],
  dn:['VDC',r=>{const [m,s,v]=r.pick([[10,8,4],[20,5,3],[40,10,2],[50,4,2],[8,10,5],[30,6,2]]);return{d:`Một xe hàng khối lượng ${m} kg đang đứng yên trên sàn nằm ngang, được đẩy bằng lực không đổi theo phương ngang. Sau khi đi được ${s} m, xe có tốc độ ${v} ${MS}. Bỏ qua ma sát.`,h:'độ lớn của lực đẩy',a:m*v*v/2/s,u:'N',tr:tk(m*v*v/2/s)?null:1,w:[m*v*v/s,m*v/s,m*v*v/2],s:`Công của lực đẩy chuyển thành động năng của xe: F·${s} = ${m}·${v}²/2 = ${so(m*v*v/2)} J, F ${tk(m*v*v/2/s)?'=':'≈'} ${so(lam(m*v*v/2/s,2))} N.`}}]
});
NX(4,{
  ss:['TH',r=>{const [a,b,c,d]=r.pick([[500,10,700,20],[600,10,800,16],[900,20,800,16],[1200,30,900,20],[1500,20,1000,16]]),x=a/b,y=c/d;return{q:`Xe nâng thứ nhất thực hiện công ${so(a)} J trong ${b} s, xe nâng thứ hai thực hiện công ${so(c)} J trong ${d} s. So sánh nào sau đây đúng?`,a:x>y?'Xe thứ nhất có công suất lớn hơn.':'Xe thứ hai có công suất lớn hơn.',w:[x>y?'Xe thứ hai có công suất lớn hơn.':'Xe thứ nhất có công suất lớn hơn.','Hai xe có công suất bằng nhau.','Không đủ dữ kiện để so sánh.'],s:`Công suất: ${so(x)} W và ${so(y)} W.`}}],
  goc:['VD',r=>{const [F,s]=r.pick([[40,10],[60,5],[100,8],[80,20],[50,12]]);return{q:`Kéo vali trên sàn nằm ngang bằng lực ${F} N có hướng hợp với hướng dịch chuyển một góc 60°. Khi vali đi được ${s} m thì công của lực kéo là`,a:`${so(F*s/2)} J.`,w:[`${so(F*s)} J.`,'0 J.',`${so(2*F*s)} J.`],s:`A = Fs·cos60° = ${F}·${s}·0,5 = ${so(F*s/2)} J.`}}],
  doi:['TH',r=>{const x=r.pick([['5 kJ','5&nbsp;000 J',['50 J','500 J','0,005 J']],['2 MJ','2&nbsp;000&nbsp;000 J',['2&nbsp;000 J','200&nbsp;000 J','20&nbsp;000 J']],['2 kcal','8&nbsp;372 J',['2&nbsp;000 J','8,372 J','478 J']],['10 BTU','10&nbsp;550 J',['1&nbsp;055 J','105,5 J','41,86 J']]]);return{q:`Biết 1 cal = 4,186 J, 1 BTU = 1&nbsp;055 J. Giá trị ${x[0]} bằng`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:`${x[0]} = ${x[1]}.`}}]
});
DB(4,{
  d1:['TH',r=>{const [a,b,t,c,d,u]=r.pick([[500,1,10,700,1,20],[600,2,20,800,2,40],[400,3,20,600,3,40],[900,1,15,800,1,20]]);return{d:`Xe nâng thứ nhất nâng thùng hàng có trọng lượng ${a} N lên cao ${b} m trong ${t} s. Xe nâng thứ hai nâng thùng hàng có trọng lượng ${c} N lên cao ${d} m trong ${u} s. Các thùng hàng được nâng đều.`,i:[
    [`Công của xe thứ nhất là ${so(a*b)} J.`,`Công của xe thứ nhất là ${so(a*b*t)} J.`,`A = Fs = ${a}·${b} = ${so(a*b)} J.`],
    [c*d>a*b?'Xe thứ hai thực hiện công lớn hơn xe thứ nhất.':'Xe thứ nhất thực hiện công lớn hơn xe thứ hai.',c*d>a*b?'Xe thứ hai thực hiện công nhỏ hơn xe thứ nhất.':'Xe thứ nhất thực hiện công nhỏ hơn xe thứ hai.',`Công của xe thứ hai: ${c}·${d} = ${so(c*d)} J.`],
    [`Công suất của xe thứ hai là ${so(c*d/u)} W.`,`Công suất của xe thứ hai là ${so(c*d*u)} W.`,`${so(c*d)}/${u} = ${so(c*d/u)} W.`],
    ['Xe thứ nhất thực hiện công nhanh hơn xe thứ hai.','Xe thứ nhất thực hiện công chậm hơn xe thứ hai.',`Công suất của xe thứ nhất là ${so(a*b/t)} W, lớn hơn ${so(c*d/u)} W.`]]}}],
  d2:['TH',r=>{const [F,s,t]=r.pick([[50,20,25],[80,15,20],[60,30,40],[100,12,16],[40,25,20]]);return{d:`Một người kéo thùng hàng trượt đều trên sàn nằm ngang bằng lực ${F} N theo phương ngang, thùng đi được ${s} m trong ${t} s.`,i:[
    [`Công của lực kéo là ${so(F*s)} J.`,`Công của lực kéo là ${so(lam(F/s,1))} J.`,`A = ${F}·${s} = ${so(F*s)} J.`],
    [`Công suất của lực kéo là ${so(F*s/t)} W.`,`Công suất của lực kéo là ${so(lam(F*t/s,1))} W.`,`${so(F*s)}/${t} = ${so(F*s/t)} W.`],
    ['Trọng lực của thùng hàng không thực hiện công.','Trọng lực của thùng hàng thực hiện công bằng công của lực kéo.','Trọng lực vuông góc với hướng dịch chuyển.'],
    ['Nếu kéo thùng đi cùng quãng đường với cùng lực kéo nhưng nhanh hơn thì công suất lớn hơn.','Nếu kéo thùng đi cùng quãng đường với cùng lực kéo nhưng nhanh hơn thì công lớn hơn.','Công không đổi, thời gian giảm nên công suất tăng.']]}}]
});
TA(4,{
  t1:['TH',r=>{const [P,h,t]=r.pick([[500,2,10],[700,2,20],[600,1.5,15],[800,3,16],[1000,4,20]]);return{d:`Một xe nâng tác dụng lực ${so(P)} N hướng thẳng đứng lên trên để nâng đều một thùng hàng từ mặt đất lên độ cao ${so(h)} m trong ${t} s.`,p:[
    ['Tính công của lực nâng.',[['A = Fs',.25],[`A = ${so(P)}·${so(h)} = ${so(P*h)} J`,.25]]],
    ['Tính công suất của xe nâng.',[['Công suất bằng công chia cho thời gian',.25],[`${so(P*h)}/${t} = ${so(P*h/t)} W`,.25]]]]}}],
  t2:['VD',r=>{const [m,h,t,u]=r.pick([[45,6,20,30],[50,6,15,30],[40,9,20,45],[48,5,10,20]]);return{d:`Hai bạn An và Bình cùng có khối lượng ${m} kg đi lên cầu thang có độ cao ${h} m. An đi hết ${t} s, Bình đi hết ${u} s.`,p:[
    ['Tính công tối thiểu mà mỗi bạn thực hiện để đưa cơ thể lên hết cầu thang.',[[`P = 10·${m} = ${10*m} N`,.25],[`A = ${10*m}·${h} = ${so(10*m*h)} J (hai bạn như nhau)`,.25]]],
    ['Công suất của bạn nào lớn hơn và lớn hơn bao nhiêu lần?',[['Công như nhau, An đi hết ít thời gian hơn nên công suất của An lớn hơn',.25],[`Lớn hơn ${u}/${t} = ${so(u/t)} lần`,.25]]]]}}]
});
}
