/* ================================================================
   TIỂU HỌC – lớp 1 đến lớp 5 (SGK Toán 1 – 5 Kết nối tri thức với cuộc sống), 12/2026.
   Hàm dùng chung cho core01.js … core05.js (lớp 1 – 5): tên chủ đề, tên bài, đăng kí dạng,
   hình vẽ (đồ vật, đồng hồ, que tính, khối lập phương, thước kẻ, tia số, hình phẳng), cách đọc số,
   các họ dạng dùng lại (phép tính, so sánh số, đọc – viết số, bảng nhân – chia, bài toán có lời văn).
   Đề kiểm tra định kì: lớp 1 ở core01de.js, lớp 2 – 5 ở core25de.js.
   Mức độ: NB ≈ mức 1, TH ≈ mức 2, VD ≈ mức 3 theo Thông tư 27; không dùng VDC.
   Mỗi dạng gắn một bài chính; THR tự gắn thêm các bài Luyện tập chung, Ôn tập dùng lại kiến thức bài đó (TH_ADD).
   Ghép sau core-les3.js (dùng LESSON_TITLES), trước core3.js.
   ================================================================ */
LESSON_TITLES[1]={1:'Các số 0, 1, 2, 3, 4, 5',2:'Các số 6, 7, 8, 9, 10',3:'Nhiều hơn, ít hơn, bằng nhau',4:'So sánh số',5:'Mấy và mấy',6:'Luyện tập chung',
  7:'Hình vuông, hình tròn, hình tam giác, hình chữ nhật',8:'Thực hành lắp ghép, xếp hình',9:'Luyện tập chung',
  10:'Phép cộng trong phạm vi 10',11:'Phép trừ trong phạm vi 10',12:'Bảng cộng, bảng trừ trong phạm vi 10',13:'Luyện tập chung',
  14:'Khối lập phương, khối hộp chữ nhật',15:'Vị trí, định hướng trong không gian',16:'Luyện tập chung',
  17:'Ôn tập các số trong phạm vi 10',18:'Ôn tập phép cộng, phép trừ trong phạm vi 10',19:'Ôn tập hình học',20:'Ôn tập chung',
  21:'Số có hai chữ số',22:'So sánh số có hai chữ số',23:'Bảng các số từ 1 đến 100',24:'Luyện tập chung',
  25:'Dài hơn, ngắn hơn',26:'Đơn vị đo độ dài',27:'Thực hành ước lượng và đo độ dài',28:'Luyện tập chung',
  29:'Phép cộng số có hai chữ số với số có một chữ số',30:'Phép cộng số có hai chữ số với số có hai chữ số',31:'Phép trừ số có hai chữ số cho số có một chữ số',32:'Phép trừ số có hai chữ số cho số có hai chữ số',33:'Luyện tập chung',
  34:'Xem giờ đúng trên đồng hồ',35:'Các ngày trong tuần',36:'Thực hành xem lịch và giờ',37:'Luyện tập chung',
  38:'Ôn tập các số và phép tính trong phạm vi 10',39:'Ôn tập các số và phép tính trong phạm vi 100',40:'Ôn tập hình học và đo lường',41:'Ôn tập chung'};
LESSON_TITLES[2]={1:'Ôn tập các số đến 100',2:'Tia số. Số liền trước, số liền sau',3:'Các thành phần của phép cộng, phép trừ',4:'Hơn, kém nhau bao nhiêu',5:'Ôn tập phép cộng, phép trừ (không nhớ) trong phạm vi 100',6:'Luyện tập chung',
  7:'Phép cộng (qua 10) trong phạm vi 20',8:'Bảng cộng (qua 10)',9:'Bài toán về thêm, bớt một số đơn vị',10:'Luyện tập chung',11:'Phép trừ (qua 10) trong phạm vi 20',12:'Bảng trừ (qua 10)',13:'Bài toán về nhiều hơn, ít hơn một số đơn vị',14:'Luyện tập chung',
  15:'Ki-lô-gam',16:'Lít',17:'Thực hành và trải nghiệm với các đơn vị ki-lô-gam, lít',18:'Luyện tập chung',
  19:'Phép cộng (có nhớ) số có hai chữ số với số có một chữ số',20:'Phép cộng (có nhớ) số có hai chữ số với số có hai chữ số',21:'Luyện tập chung',22:'Phép trừ (có nhớ) số có hai chữ số cho số có một chữ số',23:'Phép trừ (có nhớ) số có hai chữ số cho số có hai chữ số',24:'Luyện tập chung',
  25:'Điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng',26:'Đường gấp khúc. Hình tứ giác',27:'Thực hành gấp, cắt, ghép, xếp hình. Vẽ đoạn thẳng',28:'Luyện tập chung',
  29:'Ngày – giờ, giờ – phút',30:'Ngày – tháng',31:'Thực hành và trải nghiệm xem đồng hồ, xem lịch',32:'Luyện tập chung',
  33:'Ôn tập phép cộng, phép trừ trong phạm vi 20, 100',34:'Ôn tập hình phẳng',35:'Ôn tập đo lường',36:'Ôn tập chung',
  37:'Phép nhân',38:'Thừa số, tích',39:'Bảng nhân 2',40:'Bảng nhân 5',41:'Phép chia',42:'Số bị chia, số chia, thương',43:'Bảng chia 2',44:'Bảng chia 5',45:'Luyện tập chung',
  46:'Khối trụ, khối cầu',47:'Luyện tập chung',
  48:'Đơn vị, chục, trăm, nghìn',49:'Các số tròn trăm, tròn chục',50:'So sánh các số tròn trăm, tròn chục',51:'Số có ba chữ số',52:'Viết số thành tổng các trăm, chục, đơn vị',53:'So sánh các số có ba chữ số',54:'Luyện tập chung',
  55:'Đề-xi-mét. Mét. Ki-lô-mét',56:'Giới thiệu tiền Việt Nam',57:'Thực hành và trải nghiệm đo độ dài',58:'Luyện tập chung',
  59:'Phép cộng (không nhớ) trong phạm vi 1000',60:'Phép cộng (có nhớ) trong phạm vi 1000',61:'Phép trừ (không nhớ) trong phạm vi 1000',62:'Phép trừ (có nhớ) trong phạm vi 1000',63:'Luyện tập chung',
  64:'Thu thập, phân loại, kiểm đếm số liệu',65:'Biểu đồ tranh',66:'Chắc chắn, có thể, không thể',67:'Thực hành và trải nghiệm thu thập, phân loại, kiểm đếm số liệu',
  68:'Ôn tập các số trong phạm vi 1000',69:'Ôn tập phép cộng, phép trừ trong phạm vi 100',70:'Ôn tập phép cộng, phép trừ trong phạm vi 1000',71:'Ôn tập phép nhân, phép chia',72:'Ôn tập hình học',73:'Ôn tập đo lường',74:'Ôn tập kiểm đếm số liệu và lựa chọn khả năng',75:'Ôn tập chung'};
const CH1={1:'Các số từ 0 đến 10',2:'Làm quen với một số hình phẳng',3:'Phép cộng, phép trừ trong phạm vi 10',4:'Làm quen với một số hình khối',5:'Ôn tập học kì 1',
  6:'Các số đến 100',7:'Độ dài và đo độ dài',8:'Phép cộng, phép trừ (không nhớ) trong phạm vi 100',9:'Thời gian, giờ và lịch',10:'Ôn tập cuối năm'};
const CH2={1:'Ôn tập và bổ sung',2:'Phép cộng, phép trừ trong phạm vi 20',3:'Làm quen với khối lượng, dung tích',4:'Phép cộng, phép trừ (có nhớ) trong phạm vi 100',5:'Làm quen với hình phẳng',
  6:'Ngày – giờ, giờ – phút, ngày – tháng',7:'Ôn tập học kì 1',8:'Phép nhân, phép chia',9:'Làm quen với hình khối',10:'Các số trong phạm vi 1000',
  11:'Độ dài và đơn vị đo độ dài. Tiền Việt Nam',12:'Phép cộng, phép trừ trong phạm vi 1000',13:'Làm quen với yếu tố thống kê, xác suất',14:'Ôn tập cuối năm'};
/* lớp 3, 4, 5: tên bài theo thứ tự, ngăn cách bởi | */
const thMuc_=s=>Object.fromEntries(s.split('|').map((t,i)=>[i+1,t]));
LESSON_TITLES[3]=thMuc_('Ôn tập các số đến 1000|Ôn tập phép cộng, phép trừ trong phạm vi 1000|Tìm thành phần trong phép cộng, phép trừ|Ôn tập bảng nhân 2; 5, bảng chia 2; 5|Bảng nhân 3, bảng chia 3|Bảng nhân 4, bảng chia 4|Ôn tập hình học và đo lường|Luyện tập chung|Bảng nhân 6, bảng chia 6|Bảng nhân 7, bảng chia 7|Bảng nhân 8, bảng chia 8|Bảng nhân 9, bảng chia 9|Tìm thành phần trong phép nhân, phép chia|Một phần mấy|Luyện tập chung|Điểm ở giữa, trung điểm của đoạn thẳng|Hình tròn. Tâm, bán kính, đường kính của hình tròn|Góc, góc vuông, góc không vuông|Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông|Thực hành vẽ góc vuông, vẽ đường tròn, hình vuông, hình chữ nhật và vẽ trang trí|Khối lập phương, khối hộp chữ nhật|Luyện tập chung|Nhân số có hai chữ số với số có một chữ số|Gấp một số lên một số lần|Phép chia hết, phép chia có dư|Chia số có hai chữ số cho số có một chữ số|Giảm một số đi một số lần|Bài toán giải bằng hai bước tính|Luyện tập chung|Mi-li-mét|Gam|Mi-li-lít|Nhiệt độ. Đơn vị đo nhiệt độ|Thực hành và trải nghiệm với các đơn vị mi-li-mét, gam, mi-li-lít, độ C|Luyện tập chung|Nhân số có ba chữ số với số có một chữ số|Chia số có ba chữ số cho số có một chữ số|Biểu thức số. Tính giá trị của biểu thức số|So sánh số lớn gấp mấy lần số bé|Luyện tập chung|Ôn tập phép nhân, phép chia trong phạm vi 100, 1000|Ôn tập biểu thức số|Ôn tập hình học và đo lường|Ôn tập chung|Các số có bốn chữ số. Số 10 000|So sánh các số trong phạm vi 10 000|Làm quen với chữ số La Mã|Làm tròn số đến hàng chục, hàng trăm|Luyện tập chung|Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông|Diện tích của một hình. Xăng-ti-mét vuông|Diện tích hình chữ nhật, diện tích hình vuông|Luyện tập chung|Phép cộng trong phạm vi 10 000|Phép trừ trong phạm vi 10 000|Nhân số có bốn chữ số với số có một chữ số|Chia số có bốn chữ số cho số có một chữ số|Luyện tập chung|Các số có năm chữ số. Số 100 000|So sánh các số trong phạm vi 100 000|Làm tròn số đến hàng nghìn, hàng chục nghìn|Luyện tập chung|Phép cộng trong phạm vi 100 000|Phép trừ trong phạm vi 100 000|Luyện tập chung|Xem đồng hồ. Tháng – năm|Thực hành xem đồng hồ, xem lịch|Tiền Việt Nam|Luyện tập chung|Nhân số có năm chữ số với số có một chữ số|Chia số có năm chữ số cho số có một chữ số|Luyện tập chung|Thu thập, phân loại, ghi chép số liệu. Bảng số liệu|Khả năng xảy ra của một sự kiện|Thực hành và trải nghiệm thu thập, phân loại, ghi chép số liệu, đọc bảng số liệu|Ôn tập các số trong phạm vi 10 000, 100 000|Ôn tập phép cộng, phép trừ trong phạm vi 100 000|Ôn tập phép nhân, phép chia trong phạm vi 100 000|Ôn tập hình học và đo lường|Ôn tập bảng số liệu, khả năng xảy ra của một sự kiện|Ôn tập chung');
LESSON_TITLES[4]=thMuc_('Ôn tập các số đến 100 000|Ôn tập các phép tính trong phạm vi 100 000|Số chẵn, số lẻ|Biểu thức chứa chữ|Giải bài toán có ba bước tính|Luyện tập chung|Đo góc, đơn vị đo góc|Góc nhọn, góc tù, góc bẹt|Luyện tập chung|Số có sáu chữ số. Số 1 000 000|Hàng và lớp|Các số trong phạm vi lớp triệu|Làm tròn số đến hàng trăm nghìn|So sánh các số có nhiều chữ số|Làm quen với dãy số tự nhiên|Luyện tập chung|Yến, tạ, tấn|Đề-xi-mét vuông, mét vuông, mi-li-mét vuông|Giây, thế kỉ|Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng|Luyện tập chung|Phép cộng các số có nhiều chữ số|Phép trừ các số có nhiều chữ số|Tính chất giao hoán và kết hợp của phép cộng|Tìm hai số biết tổng và hiệu của hai số đó|Luyện tập chung|Hai đường thẳng vuông góc|Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc|Hai đường thẳng song song|Thực hành và trải nghiệm vẽ hai đường thẳng song song|Hình bình hành, hình thoi|Luyện tập chung|Ôn tập các số đến lớp triệu|Ôn tập phép cộng, phép trừ|Ôn tập hình học|Ôn tập đo lường|Ôn tập chung|Nhân với số có một chữ số|Chia cho số có một chữ số|Tính chất giao hoán và kết hợp của phép nhân|Nhân, chia với 10, 100, 1 000, …|Tính chất phân phối của phép nhân đối với phép cộng|Nhân với số có hai chữ số|Chia cho số có hai chữ số|Thực hành và trải nghiệm ước lượng trong tính toán|Tìm số trung bình cộng|Bài toán liên quan đến rút về đơn vị|Luyện tập chung|Dãy số liệu thống kê|Biểu đồ cột|Số lần xuất hiện của một sự kiện|Luyện tập chung|Khái niệm phân số|Phân số và phép chia số tự nhiên|Tính chất cơ bản của phân số|Rút gọn phân số|Quy đồng mẫu số các phân số|So sánh phân số|Luyện tập chung|Phép cộng phân số|Phép trừ phân số|Luyện tập chung|Phép nhân phân số|Phép chia phân số|Tìm phân số của một số|Luyện tập chung|Ôn tập số tự nhiên|Ôn tập phép tính với số tự nhiên|Ôn tập phân số|Ôn tập phép tính với phân số|Ôn tập hình học và đo lường|Ôn tập một số yếu tố thống kê và xác suất|Ôn tập chung');
LESSON_TITLES[5]=thMuc_('Ôn tập số tự nhiên|Ôn tập các phép tính với số tự nhiên|Ôn tập phân số|Phân số thập phân|Ôn tập các phép tính với phân số|Cộng, trừ hai phân số khác mẫu số|Hỗn số|Ôn tập hình học và đo lường|Luyện tập chung|Khái niệm số thập phân|So sánh các số thập phân|Viết số đo đại lượng dưới dạng số thập phân|Làm tròn số thập phân|Luyện tập chung|Ki-lô-mét vuông. Héc-ta|Các đơn vị đo diện tích|Thực hành và trải nghiệm với một số đơn vị đo đại lượng|Luyện tập chung|Phép cộng số thập phân|Phép trừ số thập phân|Phép nhân số thập phân|Phép chia số thập phân|Nhân, chia số thập phân với 10; 100; 1 000; … hoặc với 0,1; 0,01; 0,001; …|Luyện tập chung|Hình tam giác. Diện tích hình tam giác|Hình thang. Diện tích hình thang|Đường tròn. Chu vi và diện tích hình tròn|Thực hành và trải nghiệm đo, vẽ, lắp ghép, tạo hình|Luyện tập chung|Ôn tập số thập phân|Ôn tập các phép tính với số thập phân|Ôn tập một số hình phẳng|Ôn tập diện tích, chu vi một số hình phẳng|Ôn tập đo lường|Ôn tập chung|Tỉ số. Tỉ số phần trăm|Tỉ lệ bản đồ và ứng dụng|Tìm hai số khi biết tổng và tỉ số của hai số đó|Tìm hai số khi biết hiệu và tỉ số của hai số đó|Tìm tỉ số phần trăm của hai số|Tìm giá trị phần trăm của một số|Máy tính cầm tay|Thực hành và trải nghiệm sử dụng máy tính cầm tay|Luyện tập chung|Thể tích của một hình|Xăng-ti-mét khối. Đề-xi-mét khối|Mét khối|Luyện tập chung|Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ|Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật|Diện tích xung quanh và diện tích toàn phần của hình lập phương|Thể tích của hình hộp chữ nhật|Thể tích của hình lập phương|Thực hành tính toán và ước lượng thể tích một số hình khối|Luyện tập chung|Các đơn vị đo thời gian|Cộng, trừ số đo thời gian|Nhân, chia số đo thời gian với một số|Vận tốc của một chuyển động đều|Quãng đường, thời gian của một chuyển động đều|Thực hành tính toán và ước lượng về vận tốc, quãng đường, thời gian trong chuyển động đều|Luyện tập chung|Thu thập, phân loại, sắp xếp các số liệu|Biểu đồ hình quạt tròn|Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện|Thực hành và trải nghiệm thu thập, phân tích, biểu diễn các số liệu thống kê|Luyện tập chung|Ôn tập số tự nhiên, phân số, số thập phân|Ôn tập các phép tính với số tự nhiên, phân số, số thập phân|Ôn tập tỉ số, tỉ số phần trăm|Ôn tập hình học|Ôn tập đo lường|Ôn tập toán chuyển động đều|Ôn tập một số yếu tố thống kê và xác suất|Ôn tập chung');
const CH3=thMuc_('Ôn tập và bổ sung|Bảng nhân, bảng chia|Làm quen với hình phẳng, hình khối|Phép nhân, phép chia trong phạm vi 100|Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ|Phép nhân, phép chia trong phạm vi 1000|Ôn tập học kì 1|Các số đến 10 000|Chu vi, diện tích một số hình phẳng|Cộng, trừ, nhân, chia trong phạm vi 10 000|Các số đến 100 000|Cộng, trừ trong phạm vi 100 000|Xem đồng hồ. Tháng – năm. Tiền Việt Nam|Nhân, chia trong phạm vi 100 000|Làm quen với yếu tố thống kê, xác suất|Ôn tập cuối năm'),CH4=thMuc_('Ôn tập và bổ sung|Góc và đơn vị đo góc|Số có nhiều chữ số|Một số đơn vị đo đại lượng|Phép cộng và phép trừ|Đường thẳng vuông góc. Đường thẳng song song|Ôn tập học kì 1|Phép nhân và phép chia|Làm quen với yếu tố thống kê, xác suất|Phân số|Phép cộng, phép trừ phân số|Phép nhân, phép chia phân số|Ôn tập cuối năm'),
  CH5=thMuc_('Ôn tập và bổ sung|Số thập phân|Một số đơn vị đo diện tích|Các phép tính với số thập phân|Một số hình phẳng. Chu vi và diện tích|Ôn tập học kì 1|Tỉ số và các bài toán liên quan|Thể tích. Đơn vị đo thể tích|Diện tích và thể tích của một số hình khối|Số đo thời gian. Vận tốc. Các bài toán liên quan đến chuyển động đều|Một số yếu tố thống kê và xác suất|Ôn tập cuối năm');
const TH_CHU={1:CH1,2:CH2,3:CH3,4:CH4,5:CH5};
/* bài đầu tiên của mỗi chủ đề */
const TH_CHB={1:[1,7,10,14,17,21,25,29,34,38],2:[1,7,15,19,25,29,33,37,46,48,55,59,64,68],3:[1,9,16,23,30,36,41,45,50,54,59,63,66,70,73,76],4:[1,7,10,17,22,27,33,38,49,53,60,63,67],5:[1,10,15,19,25,30,36,45,49,56,63,68]};
const thCh=(g,l)=>{let c=1;TH_CHB[g].forEach((s,i)=>{if(l>=s)c=i+1});return c};
const thHK=(g,l)=>l<=[0,20,36,44,37,35][g]?1:2;
/* bài Luyện tập chung, Ôn tập dùng lại kiến thức của bài chính */
const TH_ADD={
  1:{1:[6,17,38],2:[6,17,38],3:[6],4:[6,17,20,38],5:[6,17,38],7:[8,9,19,20],8:[9,19],10:[13,18,20,38],11:[13,18,20,38],12:[13,18,20,38],14:[16,19,20,40],15:[16,19],
     21:[24,39],22:[24,39,41],23:[24,39],25:[27,28,40],26:[27,28,40,41],27:[28,40],29:[33,39,41],30:[33,39,41],31:[33,39,41],32:[33,39,41],34:[36,37,40,41],35:[36,37,41],36:[37,40]},
  2:{1:[6,68],2:[6,68],3:[6],4:[6],5:[6,33,69],7:[10,33,36],8:[10,33],9:[10,14,33],11:[14,33],12:[14,33],13:[14,33,36],15:[17,18,35,73],16:[17,18,35,73],17:[18],
     19:[21,33,69],20:[21,33,36,69],22:[24,33,69],23:[24,33,36,69],25:[27,28,34,72],26:[27,28,34,36,72],27:[28],29:[31,32,35,36,73],30:[31,32,35,73],31:[32],
     37:[45,71],38:[45,71],39:[45,71,75],40:[45,71,75],41:[45,71],42:[45,71],43:[45,71,75],44:[45,71,75],46:[47,72],
     48:[54,68],49:[54,68],50:[54,68],51:[54,68,75],52:[54,68],53:[54,68,75],55:[57,58,73,75],56:[58,73],57:[58],59:[63,70],60:[63,70,75],61:[63,70],62:[63,70,75],
     64:[67,74],65:[67,74,75],66:[74],67:[74]},
  3:{1:[8],2:[8],3:[8],4:[8],5:[8],6:[8],7:[8],9:[15],10:[15],11:[15],12:[15],13:[15],14:[15],16:[22,43],17:[20,22,43],18:[20,22,43],19:[20,22,43],20:[22],21:[22,43],
     23:[29,41,44],24:[29,44],25:[29,41,44],26:[29,41],27:[29,44],28:[29,44],30:[34,35,43],31:[34,35,43,44],32:[34,35,43],33:[34,35,43],36:[40,41,44],37:[40,41,44],38:[40,42,44],39:[40,42],
     45:[49,76],46:[49,76],47:[49],48:[49,76],50:[53,79,81],51:[53,79],52:[53,79,81],54:[58,77],55:[58,77],56:[58,78],57:[58,78],59:[62,76,81],60:[62,76],61:[62,76],63:[65,77,81],64:[65,77,81],
     66:[67,69,79],67:[69],68:[69,79],70:[72,78,81],71:[72,78,81],73:[75,80,81],74:[80,81]},
  4:{1:[6],2:[6],3:[6],4:[6],5:[6],7:[9,35],8:[9,35,71],10:[16,33,67],11:[16,33,67],12:[16,33,37,67],13:[16,33,67],14:[16,33,37,67],15:[16,33,67],17:[20,21,36,37,71],18:[20,21,36,37,71],19:[20,21,36,37,71],22:[26,34,37],23:[26,34,37],24:[26,34],25:[26,34,37],
     27:[28,32,35,71],28:[32],29:[30,32,35,71],30:[32],31:[32,35,37,71],38:[48,68],39:[48,68],40:[48,68],41:[48,68],42:[48,68],43:[48,68,73],44:[48,68,73],45:[48],46:[48,68,73],47:[48,68],
     49:[52,72],50:[52,72,73],51:[52,72],53:[59,69],54:[59,69],55:[59,69],56:[59,69,73],57:[59,69],58:[59,69,73],60:[62,70,73],61:[62,70],63:[66,70,73],64:[66,70],65:[66,70,73]},
  5:{1:[9,68],2:[9,69],3:[9,68],4:[9,68],5:[9,69],6:[9,69],7:[9],8:[9],10:[14,30,68],11:[14,30,35,68],12:[14,30,34,35],13:[14,30,68],15:[17,18,34],16:[17,18,34,35],19:[24,31,35,69],20:[24,31,35,69],21:[24,31,35,69],22:[24,31,35,69],23:[24,31],
     25:[28,29,32,33,35],26:[28,29,32,33],27:[28,29,32,33,35],36:[44,70],37:[44,70],38:[44,70,75],39:[44,70],40:[43,44,70,75],41:[43,44,70,75],42:[43,44],45:[48,54],46:[48,54,72],47:[48,54,72],
     49:[55,71],50:[55,71,75],51:[55,71],52:[54,55,71,75],53:[54,55,71],56:[62,72],57:[62,72],58:[62,72],59:[61,62,73,75],60:[61,62,73,75],63:[66,67,74],64:[66,67,74,75],65:[66,67,74]}};
/* Chỉnh cách trình bày chung: tên thứ trong tuần viết như SGK (thứ Hai, Chủ nhật); phương án "Hàng thứ nhất, Băng giấy 1, Cột 1, Lớp 4A…" xếp theo thứ tự tự nhiên */
const thThuT=s=>s.replace(/([a-zà-ỹ,;:] )Thứ (?=Hai|Ba|Tư|Năm|Sáu|Bảy)/g,'$1thứ ').replace(/([a-zà-ỹ,;:] )chủ nhật/g,'$1Chủ nhật');
const thThuTu=h=>{const m=/^(?:(?:Hàng|Hình|Băng giấy|Cột|Khối|Tuần|Tổ|Nhóm|Lớp)(?: thứ)? (nhất|hai|ba|tư|\d+)|(?:Lớp )?(\d+[A-E])|(?:Thôn|Xã|Khu rừng|Nhà máy) ([A-E]))$/.exec(h);return!m?null:m[2]||m[3]||String({nhất:1,hai:2,ba:3,tư:4}[m[1]]||m[1]).padStart(3,'0')};
function thSua(q){
  const di=x=>{for(const k in x){const v=x[k];if(typeof v==='string'){if(/Thứ |chủ nhật/.test(v))x[k]=thThuT(v)}else if(v&&typeof v==='object')di(v)}};di(q);
  if(q.kind==='nlc'&&!q.fixed){const K=q.opts.map(thThuTu);if(K.filter(k=>k).length>=3){const I=[0,1,2,3].sort((i,j)=>(K[i]||'~')<(K[j]||'~')?-1:1);q.ans=I.indexOf(q.ans);q.opts=I.map(i=>q.opts[i]);q.fixed=true}}
  return q}
/* số lớn nhất đã học đến bài l: phương án nhiễu không vượt quá */
const thPV=(g,l)=>g===1?(l>20?100:10):g===2?(l>47?1000:100):g===3?(l>58?100000:l>44?10000:1000):g===4&&l<10?100000:Infinity;
function THR(kind,g,id,lv,l,gen){reg(kind,id,thCh(g,l),lv,r=>{const cu=TH_MX;TH_MX=thPV(g,l);try{return thSua(gen(r))}finally{TH_MX=cu}},{g,hk:thHK(g,l),les:[l,...((TH_ADD[g]||{})[l]||[])],role:'th'})}

/* ---------- số, chữ ---------- */
const thRd=x=>Math.round(x*1e6)/1e6;
const thN=n=>!Number.isInteger(n)?thD(n):n>=1000?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'):String(n);
/* số thập phân: dấu phẩy, tách lớp ở phần nguyên */
function thD(v){const [a,b]=String(thRd(v)).split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+(b?','+b:'')}
const TH_CS=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function thDoc2(n){const t=Math.floor(n/10),u=n%10;if(n<10)return TH_CS[n];
  const T_=t===1?'mười':TH_CS[t]+' mươi';if(!u)return T_;
  return T_+' '+(u===1&&t>=2?'mốt':u===4&&t>=2?'tư':u===5?'lăm':TH_CS[u])}
/* số lớn hơn 1000: đọc từng lớp triệu, nghìn, đơn vị; lớp không đứng đầu đọc đủ ba hàng */
function thDocL(n){const o=[],P=[[1e9,' tỉ'],[1e6,' triệu'],[1e3,' nghìn'],[1,'']];
  for(const [d,t] of P){const k=Math.floor(n/d)%1000;if(!k)continue;o.push((o.length&&k<100?'không trăm '+(k<10?'linh '+TH_CS[k]:thDoc2(k)):thDoc(k))+t)}return o.join(' ')}
function thDoc(n){if(n>1000)return thDocL(n);if(n===1000)return'một nghìn';if(n<100)return thDoc2(n);
  const h=Math.floor(n/100),r=n%100;return TH_CS[h]+' trăm'+(r===0?'':r<10?' linh '+TH_CS[r]:' '+thDoc2(r))}
const thCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* cách đọc sai hay gặp: "năm" thay "lăm", "một" thay "mốt", "mười" sau hàng trăm không có "linh" */
function thDocSai(n){const o=[],u=n%10,t=Math.floor(n/10)%10,d=thDoc(n);
  if(u===5&&(n%100)>10)o.push(d.replace(/lăm$/,'năm'));
  if(u===1&&t>=2)o.push(d.replace(/mốt$/,'một'));
  if(n>=100&&n<1000&&t===0&&u>0)o.push(TH_CS[Math.floor(n/100)]+' trăm '+TH_CS[u]);
  if(n%100>=10&&n%100<20)o.push(d.replace('mười','một mươi'));
  return o.filter(x=>x&&x!==d)}
const TH_TEN=['Mai','Nam','Lan','Hoa','An','Bình','Minh','Hà','Hùng','Linh','Tú','Nga','Quân','Vy','Khang','My','Phúc','Ngọc'];
const thTen=(r,k)=>r.shuffle(TH_TEN).slice(0,k||2);
const TH_DO=[['viên bi','viên'],['quả cam','quả'],['bông hoa','bông'],['quyển vở','quyển'],['cái kẹo','cái'],['quả bóng','quả'],['con tem','con'],['cái bút chì','cái'],['cái nhãn vở','cái']];
const thDo=r=>{const [d,u]=r.pick(TH_DO);return{d,u}};
const TH_THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
const thThu=i=>TH_THU[((i%7)+7)%7];
const thLow=s=>/^Chủ nhật/.test(s)?s:s.charAt(0).toLowerCase()+s.slice(1);

/* ---------- hình vẽ (in đen trắng vẫn rõ) ---------- */
const TH_VAT={tao:'quả táo',cam:'quả cam',bong:'quả bóng',sao:'ngôi sao',hoa:'bông hoa',ca:'con cá'};
const TH_VK=Object.keys(TH_VAT);
const thSvg=(w,h,body,lab)=>`<svg class="chart thv" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${lab||'Hình vẽ'}">${body}</svg>`;
function thIco(k,x,y){const c=x+15,d=y+15,S='stroke="#222" stroke-width="1.2"';
  if(k==='tao')return`<circle cx="${c}" cy="${d+2}" r="10.5" fill="#f4c4c4" ${S}/><path d="M${c} ${d-8}q1 -5 4 -7" fill="none" ${S}/><path d="M${c+1} ${d-7}q5 -5 9 -1q-5 4 -9 1z" fill="#cfe7c4" stroke="#222" stroke-width="1"/>`;
  if(k==='cam')return`<circle cx="${c}" cy="${d+1}" r="11" fill="#fbd9a6" ${S}/><circle cx="${c}" cy="${d-8.5}" r="1.8" fill="#222"/>`;
  if(k==='bong')return`<circle cx="${c}" cy="${d}" r="11" fill="#cfe0f6" ${S}/><path d="M${c-11} ${d}q11 6 22 0M${c} ${d-11}q-6 11 0 22" fill="none" ${S}/>`;
  if(k==='sao'){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?5:12;p.push((c+q*Math.cos(a)).toFixed(1)+','+(d+1+q*Math.sin(a)).toFixed(1))}return`<polygon points="${p.join(' ')}" fill="#fbe7a1" ${S}/>`}
  if(k==='hoa'){let s='';for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;s+=`<circle cx="${(c+6.5*Math.cos(a)).toFixed(1)}" cy="${(d+6.5*Math.sin(a)).toFixed(1)}" r="5" fill="#f6cfe4" ${S}/>`}return s+`<circle cx="${c}" cy="${d}" r="3.6" fill="#fbe7a1" ${S}/>`}
  if(k==='ca')return`<path d="M${c-12} ${d}q9 -9 17 0q-8 9 -17 0z" fill="#cdeaf0" ${S}/><path d="M${c+5} ${d}l7 -6v12z" fill="#cdeaf0" ${S}/><circle cx="${c-6}" cy="${d-1.5}" r="1.3" fill="#222"/>`;
  return`<circle cx="${c}" cy="${d}" r="7" fill="#222"/>`;
}
/* một hàng n đồ vật, nhóm 5 cách nhau một chút; per: số đồ vật mỗi dòng */
function thRow(k,n,per){per=per||10;const cols=Math.max(1,Math.min(n,per)),rows=Math.max(1,Math.ceil(n/per)),gx=i=>i*32+Math.floor(i/5)*8;
  let s='';for(let i=0;i<n;i++)s+=thIco(k,1+gx(i%per),1+Math.floor(i/per)*32);
  return thSvg(gx(cols-1)+34,rows*32+2,s)}
/* nhiều hàng có tên: [[tên, loại, số]] */
const thRows=L=>`<div class="thrs">${L.map(([t,k,n])=>`<div>${t}: ${thRow(k,n)}</div>`).join('')}</div>`;
/* đồng hồ kim */
function thClock(h,m){const c=50;let s=`<circle cx="${c}" cy="${c}" r="45" fill="#fff" stroke="#222" stroke-width="2"/>`;
  for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?42:39;s+=`<line x1="${(c+r1*Math.sin(a)).toFixed(1)}" y1="${(c-r1*Math.cos(a)).toFixed(1)}" x2="${(c+44*Math.sin(a)).toFixed(1)}" y2="${(c-44*Math.cos(a)).toFixed(1)}" stroke="#222" stroke-width="${i%5?0.6:1.4}"/>`}
  const ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30;
  s+=`<line x1="${c}" y1="${c}" x2="${(c+21*Math.sin(ha)).toFixed(1)}" y2="${(c-21*Math.cos(ha)).toFixed(1)}" stroke="#222" stroke-width="3.6" stroke-linecap="round"/>`;
  s+=`<line x1="${c}" y1="${c}" x2="${(c+39*Math.sin(ma)).toFixed(1)}" y2="${(c-39*Math.cos(ma)).toFixed(1)}" stroke="#222" stroke-width="2" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="2.6" fill="#222"/>`;
  /* số vẽ sau, có viền trắng để kim không che mất số */
  for(let i=1;i<=12;i++){const a=i*Math.PI/6,t=`x="${(c+31*Math.sin(a)).toFixed(1)}" y="${(c-31*Math.cos(a)+4).toFixed(1)}" font-size="11" text-anchor="middle"`;s+=`<text ${t} stroke="#fff" stroke-width="3" fill="#fff">${i}</text><text ${t}>${i}</text>`}
  return thSvg(100,100,s,'Đồng hồ')}
/* que tính: ch bó một chục, dv que rời */
function thQue(ch,dv){let s='',x=4;
  for(let i=0;i<ch;i++){for(let j=0;j<10;j++)s+=`<line x1="${x+j*2.2}" y1="6" x2="${x+j*2.2}" y2="62" stroke="#222" stroke-width="1.4"/>`;s+=`<rect x="${x-2}" y="30" width="24" height="7" fill="#fbe7a1" stroke="#222" stroke-width="1"/>`;x+=34}
  for(let j=0;j<dv;j++){s+=`<line x1="${x+j*9}" y1="6" x2="${x+j*9}" y2="62" stroke="#222" stroke-width="1.6"/>`}x+=dv*9;
  return thSvg(Math.max(x+2,30),68,s,'Que tính')}
/* tường khối lập phương: hs[i] = số khối chồng lên nhau ở cột i */
function thCubes(hs){const s0=20,d=8,H=Math.max(...hs),W=hs.length*s0+d+4,Hh=H*s0+d+4;let s='';
  const F='stroke="#222" stroke-width="1.1"';
  hs.forEach((h,i)=>{for(let j=0;j<h;j++){const x=2+i*s0,y=Hh-2-(j+1)*s0;
    s+=`<rect x="${x}" y="${y}" width="${s0}" height="${s0}" fill="#f3f3f3" ${F}/>`;
    s+=`<path d="M${x} ${y}l${d} ${-d}h${s0}l${-d} ${d}z" fill="#dcdcdc" ${F}/>`;
    s+=`<path d="M${x+s0} ${y}l${d} ${-d}v${s0}l${-d} ${d}z" fill="#bdbdbd" ${F}/>`}});
  return thSvg(W,Hh,s,'Các khối lập phương')}
/* một khối hộp (w, h, sâu): w = h = sâu là khối lập phương */
function thBox(w,h,dp){const k=14,W=w*k,Hh=h*k,D=dp*k*0.45,x=3,y=3+D,F='stroke="#222" stroke-width="1.2"';
  return thSvg(W+D+6,Hh+D+6,`<rect x="${x}" y="${y}" width="${W}" height="${Hh}" fill="#f3f3f3" ${F}/><path d="M${x} ${y}l${D} ${-D}h${W}l${-D} ${D}z" fill="#dcdcdc" ${F}/><path d="M${x+W} ${y}l${D} ${-D}v${Hh}l${-D} ${D}z" fill="#bdbdbd" ${F}/>`,'Khối hình')}
/* thước kẻ chia xăng-ti-mét, đoạn thẳng từ vạch a đến vạch b */
function thRuler(a,b){const L=Math.max(b+1,7),u=24,x0=10,W=x0*2+L*u;let s=`<line x1="${x0+a*u}" y1="12" x2="${x0+b*u}" y2="12" stroke="#222" stroke-width="2.4"/>`;
  s+=`<line x1="${x0+a*u}" y1="6" x2="${x0+a*u}" y2="18" stroke="#222" stroke-width="1.4"/><line x1="${x0+b*u}" y1="6" x2="${x0+b*u}" y2="18" stroke="#222" stroke-width="1.4"/>`;
  s+=`<rect x="2" y="24" width="${W-4}" height="34" fill="#fbf3d6" stroke="#222" stroke-width="1"/>`;
  for(let i=0;i<=L;i++){const x=x0+i*u;s+=`<line x1="${x}" y1="24" x2="${x}" y2="36" stroke="#222" stroke-width="1"/><text x="${x}" y="51" font-size="10" text-anchor="middle">${i}</text>`;
    if(i<L)s+=`<line x1="${x+u/2}" y1="24" x2="${x+u/2}" y2="30" stroke="#222" stroke-width="0.7"/>`}
  return thSvg(W,62,s,'Thước kẻ')}
/* tia số: các số cách đều, vị trí trong ẩn thì vẽ ô trống */
function thTia(vals,an){const u=46,W=vals.length*u+24;let s=`<line x1="6" y1="18" x2="${W-4}" y2="18" stroke="#222" stroke-width="1.4"/><path d="M${W-4} 18l-7 -4v8z" fill="#222"/>`;
  vals.forEach((v,i)=>{const x=16+i*u;s+=`<line x1="${x}" y1="12" x2="${x}" y2="24" stroke="#222" stroke-width="1.3"/>`;
    s+=an.includes(i)?`<rect x="${x-14}" y="30" width="28" height="17" fill="#fff" stroke="#222" stroke-width="1"/>`:`<text x="${x}" y="43" font-size="12" text-anchor="middle">${v}</text>`});
  return thSvg(W,52,s,'Tia số')}
/* hàng hình phẳng: v vuông, t tròn, g tam giác, n chữ nhật */
function thHinh(arr){let x=4,s='';const F='fill="#f3f3f3" stroke="#222" stroke-width="1.4"';
  const mot=arr.length===1;/* chỉ một hình thì vẽ to cho dễ nhìn */
  arr.forEach((k,i)=>{const z=mot?44:i%3===1?26:i%3===2?32:22,y=mot?6:40-z/2,cy=y+z/2;
    if(k==='v')s+=`<rect x="${x}" y="${y}" width="${z}" height="${z}" ${F}/>`;
    else if(k==='t')s+=`<circle cx="${x+z/2}" cy="${cy}" r="${z/2}" ${F}/>`;
    else if(k==='g')s+=`<path d="M${x} ${y+z}h${z}l${-z/2} ${-z}z" ${F}/>`;
    else{s+=`<rect x="${x}" y="${cy-z*0.32}" width="${z*1.6}" height="${z*0.64}" ${F}/>`;x+=z*0.6}
    x+=z+10});
  return thSvg(Math.round(x),mot?56:62,s,'Các hình')}
const TH_HTEN={v:'hình vuông',t:'hình tròn',g:'hình tam giác',n:'hình chữ nhật'};
/* băng giấy chia ô: lens[i] ô, đánh số 1, 2, 3… */
function thBang(lens){const u=18,W=Math.max(...lens)*u+30;let s='';
  lens.forEach((n,i)=>{const y=6+i*28;if(lens.length>1)s+=`<text x="8" y="${y+14}" font-size="12">${i+1}</text>`;for(let j=0;j<n;j++)s+=`<rect x="${22+j*u}" y="${y}" width="${u}" height="18" fill="#f3f3f3" stroke="#222" stroke-width="1"/>`});
  return thSvg(W,lens.length*28+6,s,'Băng giấy')}
/* bảng số liệu (kiểm đếm, biểu đồ tranh) */
const thTab=(h,rows)=>`<table class="dt"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

/* ---------- câu hỏi ---------- */
/* TH_MX: phương án nhiễu lớn nhất được phép; THR đặt theo thPV (lớp 1 học kì I là 10, học kì II là 100; lớp 2, 3, 4 theo bài) */
let TH_MX=Infinity;
const thNum=(r,o)=>mkNum(r,Object.assign({f:thN,ok:c=>c>=0&&c<=TH_MX},o));
const thDS=(r,stem,items,chk)=>mkDS(r,{stem,items,chk:chk||(()=>true)});
const thSt=a=>stepsHTML(a.map(t=>[t,0]));
const thTL=(title,parts,sols,chk)=>({kind:'tl',title,parts:parts.map(h=>({pts:1,html:h})),sol:sols.map(s=>thSt(Array.isArray(s)?s:[s])),chk:chk||(()=>true)});
const thTLN=(stem,ans,sol,unit,chk)=>({kind:'tln',stem,ans,unit:unit||'',sol,chk:chk||(()=>true)});

/* ---------- phép tính ---------- */
const thV=(a,op,b)=>thRd(op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b);
const thE=(a,op,b)=>`${thN(a)} ${op} ${thN(b)}`;
/* bài toán có lời văn một phép tính: chọn mẫu hợp với số */
const TH_WP={
  '+':[
    {ok:(a,b)=>a+b<=100,f:(a,b,[X,Y],O)=>({s:`${X} có ${a} ${O.d}, ${Y} có ${b} ${O.d}. Hỏi cả hai bạn có tất cả bao nhiêu ${O.d}?`,q:`Cả hai bạn có số ${O.d} là`,u:O.u,n:O.d})},
    {ok:(a,b)=>a+b<=100,f:(a,b,[X],O)=>({s:`${X} có ${a} ${O.d}. Mẹ cho ${X} thêm ${b} ${O.d}. Hỏi ${X} có tất cả bao nhiêu ${O.d}?`,q:`${X} có tất cả số ${O.d} là`,u:O.u,n:O.d})},
    {ok:(a,b)=>a+b<=40,f:(a,b)=>({s:`Trên cành có ${a} con chim, có thêm ${b} con chim bay đến. Hỏi trên cành có tất cả bao nhiêu con chim?`,q:'Trên cành có tất cả số con chim là',u:'con',n:'con chim'})},
    {ok:(a,b)=>a>=2&&b>=2&&(a+b<=12||a+b>=20)&&a+b<=45,f:(a,b)=>{const L=a+b<20?'Nhóm':'Lớp';return{s:`${L} em có ${a} bạn nam và ${b} bạn nữ. Hỏi ${thLow(L)} em có tất cả bao nhiêu bạn?`,q:`${L} em có tất cả số bạn là`,u:'bạn',n:'bạn'}}},
    {ok:(a,b)=>a+b<=60,f:(a,b)=>({s:`Bến xe có ${a} ô tô, có thêm ${b} ô tô vào bến. Hỏi bến xe có tất cả bao nhiêu ô tô?`,q:'Bến xe có tất cả số ô tô là',u:'ô tô',n:'ô tô'})},
    {ok:(a,b)=>a+b<=100,f:(a,b)=>({s:`Vườn nhà bác Tư có ${a} cây cam và ${b} cây bưởi. Hỏi vườn nhà bác Tư có tất cả bao nhiêu cây cam và cây bưởi?`,q:'Vườn nhà bác Tư có tất cả số cây là',u:'cây',n:'cây'})},
    {ok:(a,b)=>a>=20&&b>=20&&a<20000,f:(a,b)=>({s:`Thư viện trường có ${thN(a)} quyển truyện tranh và ${thN(b)} quyển sách khoa học. Hỏi thư viện có tất cả bao nhiêu quyển truyện tranh và sách khoa học?`,q:'Thư viện có tất cả số quyển là',u:'quyển',n:'quyển'})},
    {kg:1,ok:(a,b)=>a>=20&&b>=10&&a<20000,f:(a,b)=>({s:`Buổi sáng cửa hàng bán được ${thN(a)} kg gạo, buổi chiều bán được ${thN(b)} kg gạo. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,q:'Cả ngày cửa hàng bán được số ki-lô-gam gạo là',u:'kg',n:'kg gạo'})},
    {ok:(a,b)=>a>=100&&a+b<2000,f:(a,b)=>({s:`Trường Tiểu học Hoà Bình có ${thN(a)} học sinh. Năm nay trường nhận thêm ${thN(b)} học sinh. Hỏi năm nay trường có bao nhiêu học sinh?`,q:'Năm nay trường có số học sinh là',u:'học sinh',n:'học sinh'})},
    {ok:(a,b)=>a>=1000&&b>=100,f:(a,b)=>({s:`Tháng trước một nhà máy sản xuất được ${thN(a)} sản phẩm, tháng này sản xuất được ${thN(b)} sản phẩm. Hỏi cả hai tháng nhà máy sản xuất được bao nhiêu sản phẩm?`,q:'Cả hai tháng nhà máy sản xuất được số sản phẩm là',u:'sản phẩm',n:'sản phẩm'})},
    {ok:(a,b)=>a>=1000&&b>=1000,f:(a,b)=>({s:`Khu rừng thứ nhất có ${thN(a)} cây, khu rừng thứ hai có ${thN(b)} cây. Hỏi cả hai khu rừng có tất cả bao nhiêu cây?`,q:'Cả hai khu rừng có tất cả số cây là',u:'cây',n:'cây'})},
    {tp:1,ok:()=>true,f:(a,b)=>({s:`Tấm vải xanh dài ${thN(a)} m, tấm vải đỏ dài ${thN(b)} m. Hỏi cả hai tấm vải dài bao nhiêu mét?`,q:'Cả hai tấm vải dài là',u:'m',n:'m'})},
    {tp:1,ok:()=>true,f:(a,b)=>({s:`Buổi sáng cửa hàng bán được ${thN(a)} kg gạo, buổi chiều bán được ${thN(b)} kg gạo. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,q:'Cả ngày cửa hàng bán được số ki-lô-gam gạo là',u:'kg',n:'kg gạo'})},
    {tp:1,ok:()=>true,f:(a,b)=>({s:`Thùng thứ nhất có ${thN(a)} l dầu, thùng thứ hai có ${thN(b)} l dầu. Hỏi cả hai thùng có bao nhiêu lít dầu?`,q:'Cả hai thùng có số lít dầu là',u:'l',n:'l dầu'})}],
  '−':[
    {ok:(a,b)=>a<=100,f:(a,b,[X,Y],O)=>({s:`${X} có ${a} ${O.d}. ${X} cho ${Y} ${b} ${O.d}. Hỏi ${X} còn lại bao nhiêu ${O.d}?`,q:`${X} còn lại số ${O.d} là`,u:O.u,n:O.d})},
    {ok:(a,b)=>a<=40,f:(a,b)=>({s:`Trên cành có ${a} con chim, có ${b} con chim bay đi. Hỏi trên cành còn lại bao nhiêu con chim?`,q:'Trên cành còn lại số con chim là',u:'con',n:'con chim'})},
    {ok:(a,b)=>a<=100,f:(a,b)=>({s:`Có ${a} quả bóng, trong đó có ${b} quả bóng xanh, còn lại là bóng đỏ. Hỏi có bao nhiêu quả bóng đỏ?`,q:'Số quả bóng đỏ là',u:'quả',n:'quả bóng đỏ'})},
    {ok:(a,b)=>a<=60,f:(a,b)=>({s:`Bến xe có ${a} ô tô, sau đó có ${b} ô tô rời bến. Hỏi bến xe còn lại bao nhiêu ô tô?`,q:'Bến xe còn lại số ô tô là',u:'ô tô',n:'ô tô'})},
    {ok:(a,b)=>a<=100,f:(a,b)=>({s:`Mẹ hái được ${a} quả cam, mẹ đã biếu bà ${b} quả cam. Hỏi mẹ còn lại bao nhiêu quả cam?`,q:'Mẹ còn lại số quả cam là',u:'quả',n:'quả cam'})},
    {ok:(a,b)=>a>=3&&b>=2&&(a<=12||a>=20)&&a<=45&&a-b>=2,f:(a,b)=>{const L=a<20?'Nhóm':'Lớp';return{s:`${L} em có ${a} bạn, trong đó có ${b} bạn nữ. Hỏi ${thLow(L)} em có bao nhiêu bạn nam?`,q:`${L} em có số bạn nam là`,u:'bạn',n:'bạn nam'}}},
    {kg:1,ok:(a,b)=>a>=30&&a<50000,f:(a,b)=>({s:`Một cửa hàng có ${thN(a)} kg đường, đã bán được ${thN(b)} kg đường. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam đường?`,q:'Cửa hàng còn lại số ki-lô-gam đường là',u:'kg',n:'kg đường'})},
    {ok:(a,b)=>a>=100&&a<20000,f:(a,b)=>({s:`Thư viện có ${thN(a)} quyển sách, các bạn học sinh đã mượn ${thN(b)} quyển. Hỏi thư viện còn lại bao nhiêu quyển sách?`,q:'Thư viện còn lại số quyển sách là',u:'quyển',n:'quyển sách'})},
    {ok:(a,b)=>a>=1000,f:(a,b)=>({s:`Một nhà máy phải làm ${thN(a)} sản phẩm, đã làm được ${thN(b)} sản phẩm. Hỏi nhà máy còn phải làm bao nhiêu sản phẩm nữa?`,q:'Nhà máy còn phải làm số sản phẩm là',u:'sản phẩm',n:'sản phẩm'})},
    {ok:(a,b)=>a>=1000&&b>=100,f:(a,b)=>({s:`Một trang trại trồng ${thN(a)} cây cam và cây bưởi, trong đó có ${thN(b)} cây cam. Hỏi trang trại trồng bao nhiêu cây bưởi?`,q:'Trang trại trồng số cây bưởi là',u:'cây',n:'cây bưởi'})},
    {tp:1,ok:()=>true,f:(a,b)=>({s:`Một cuộn dây dài ${thN(a)} m, đã cắt đi ${thN(b)} m. Hỏi cuộn dây còn lại dài bao nhiêu mét?`,q:'Cuộn dây còn lại dài là',u:'m',n:'m'})},
    {tp:1,ok:()=>true,f:(a,b)=>({s:`Trong thùng có ${thN(a)} l dầu, người ta lấy ra ${thN(b)} l dầu. Hỏi trong thùng còn lại bao nhiêu lít dầu?`,q:'Trong thùng còn lại số lít dầu là',u:'l',n:'l dầu'})},
    {tp:1,ok:()=>true,f:(a,b)=>({s:`Bao thứ nhất nặng ${thN(a)} kg, bao thứ hai nhẹ hơn bao thứ nhất ${thN(b)} kg. Hỏi bao thứ hai nặng bao nhiêu ki-lô-gam?`,q:'Bao thứ hai nặng là',u:'kg',n:'kg'})}]};
/* g = 1: bỏ bài toán có ki-lô-gam (lớp 2 mới học) */
function thWP(r,a,op,b,g){const tp=!Number.isInteger(a)||!Number.isInteger(b),L=TH_WP[op].filter(t=>!!t.tp===tp&&t.ok(a,b)&&!(g===1&&t.kg));const w=r.pick(L).f(a,b,thTen(r),thDo(r));return Object.assign(w,{a,op,b,c:thV(a,op,b)})}
/* lời giải bài toán có lời văn: lớp 1 viết phép tính, lớp 2 trình bày Bài giải */
const thGiai=(g,w)=>g===1?[`Phép tính: ${thE(w.a,w.op,w.b)} = ${thN(w.c)}.`,`Đáp số: ${thN(w.c)} ${w.n}.`]
  :[`${w.q}:`,`${thE(w.a,w.op,w.b)} = ${thN(w.c)} (${w.u})`,`Đáp số: ${thN(w.c)} ${w.n}.`];

/* Họ 12 dạng cho một bài phép cộng/trừ. gen(r) → [a, op, b] hợp với bài (tự kiểm qua o.ok).
   o.cong: chưa học phép trừ (lớp 1 Bài 10); o.max: kết quả lớn nhất cho phép; o.dat: phần tự luận "Đặt tính rồi tính"; o.lv: mức độ thay cho mặc định. */
/* Một bài toán gốc {q, a, u, w, s} thành câu trắc nghiệm (đuôi suf) và câu trả lời ngắn (đuôi suf + t), chung cờ cap; đáp số chữ hoặc o có n: chỉ trắc nghiệm; o có t: chỉ trả lời ngắn */
function thCapR(g,p,l,suf,lv,f,o=''){const P=r=>{for(let i=0;i<300;i++){const x=f(r);if(x)return x}throw new Error('thCapR '+p+'-'+suf)},str=typeof P(new RNG('mau|'+p+suf)).a==='string',hai=!str&&!o;
  const R=(kind,id,fn)=>{THR(kind,g,id,lv,l,fn);if(hai)T[kind][id].cap=`${p}-${suf}`};
  if(!o.includes('t'))R('nlc',`${p}-${suf}`,r=>thRaNlc(r,P(r)));
  if(!str&&!o.includes('n'))R('tln',`${p}-${suf}t`,r=>{const x=P(r);return thTLN(x.q,x.a,x.s,x.u,thChk(x.s))})}
/* phương án sai cho câu đếm: các số từ 0 đến N khác n, gần n trước */
const thGanN=(n,N)=>Array.from({length:N+1},(_,i)=>i).filter(v=>v!==n).sort((a,b)=>Math.abs(a-n)-Math.abs(b-n));
/* thêm nhiều bài toán gốc cho một bài học: TX(lớp, bài, {tên: [mức, hàm sinh, tuỳ chọn]}) */
const TX=(g,l,S)=>Object.keys(S).forEach(k=>{const [lv,f,o]=S[k];thCapR(g,`th${g}-${l}`,l,k,lv,f,o);if(g>2)TH_P[`th${g}-${l}-${k}`]=f});
function thAri(g,p,l,gen,o={}){
  const ok=o.ok||(()=>true),MX=o.max||100;
  const G=r=>{for(let i=0;i<300;i++){const x=gen(r);if(x&&thV(...x)>=0&&thV(...x)<=MX&&ok(...x))return x}throw new Error('thAri '+p)};
  const Gs=(r,k)=>{const out=[],seen=new Set();for(let i=0;i<400&&out.length<k;i++){const x=G(r),e=thE(...x);if(!seen.has(e)){seen.add(e);out.push(x)}}if(out.length<k)throw new Error('thAri thiếu '+p);return out};
  const Gw=r=>{for(let i=0;i<300;i++){const x=G(r);if(x[0]>=1&&x[2]>=1&&(x[1]!=='−'||x[0]>x[2]))return x}return G(r)};/* bài toán có lời văn: không có số 0, không còn 0 */
  const near=(a,op,b,c)=>[c+1,c-1,c+10,c-10,c+2,c-2,op==='+'?Math.abs(a-b):a+b,...(c>=1000?[c+100,c-100,c+1000,c-1000]:[]),...(Number.isInteger(c)?[]:[c+.1,c-.1])].map(thRd).filter(v=>v>=0&&v!==c&&(MX>10||v<=10));
  const okV=v=>v>=0&&v<=TH_MX&&(MX>10||v<=10);/* bài trong phạm vi 10: phương án nhiễu cũng không quá 10 (học kì I lớp 1 chưa học số có hai chữ số) */
  const R=(kind,suf,lv,f)=>THR(kind,g,`${p}-${suf}`,(o.lv&&o.lv[suf])||lv,l,f);
  R('nlc','kq','NB',r=>{const [a,op,b]=G(r),c=thV(a,op,b);
    return thNum(r,{stem:`Kết quả của phép tính ${thE(a,op,b)} là`,correct:c,ok:okV,cands:near(a,op,b,c),sol:`${thE(a,op,b)} = ${thN(c)}.`,chk:()=>thV(a,op,b)===c})});
  R('tln','o','TH',r=>{const [a,op,b]=G(r),c=thV(a,op,b);
    return thTLN(`Số thích hợp điền vào ô trống: ${thN(a)} ${op} □ = ${thN(c)}`,b,o.cong?`${thE(a,op,b)} = ${thN(c)}. Số cần điền là ${thN(b)}.`:op==='+'?`${thN(c)} − ${thN(a)} = ${thN(b)}, vậy ${thE(a,op,b)} = ${thN(c)}. Số cần điền là ${thN(b)}.`:`${thN(a)} − ${thN(c)} = ${thN(b)}, vậy ${thE(a,op,b)} = ${thN(c)}. Số cần điền là ${thN(b)}.`,'',()=>thV(a,op,b)===c)});
  R('nlc','o1','TH',r=>{const [a,op,b]=G(r),c=thV(a,op,b);
    return thNum(r,{stem:`Số thích hợp điền vào ô trống: □ ${op} ${thN(b)} = ${thN(c)}`,correct:a,ok:okV,cands:[c,b,a+1,a-1,a+10,a-10,op==='+'?c+b:Math.abs(c-b)].filter(v=>v!==a),
      sol:o.cong?`${thE(a,op,b)} = ${thN(c)}. Số cần điền là ${thN(a)}.`:op==='+'?`${thN(c)} − ${thN(b)} = ${thN(a)}, vậy ${thE(a,op,b)} = ${thN(c)}.`:`${thN(c)} + ${thN(b)} = ${thN(a)}, vậy ${thE(a,op,b)} = ${thN(c)}.`,chk:()=>thV(a,op,b)===c})});
  R('ds','ds','NB',r=>{const X=Gs(r,4);
    return thDS(r,'Mỗi phép tính sau đúng hay sai?',X.map(([a,op,b])=>{const c=thV(a,op,b),w=r.pick([c+1,c-1,c+10,c+2].filter(v=>okV(v)&&v!==c));
      return{t:`${thE(a,op,b)} = ${thN(c)}`,f:`${thE(a,op,b)} = ${thN(w)}`,why:`${thE(a,op,b)} = ${thN(c)}.`,whyF:`${thE(a,op,b)} = ${thN(c)}, không phải ${thN(w)}.`}}))});
  R('nlc','max','TH',r=>{let X;for(let i=0;;i++){X=Gs(r,4);if(new Set(X.map(x=>thV(...x))).size===4||i>50)break}
    if(new Set(X.map(x=>thV(...x))).size<4)throw new Error('thAri max '+p);
    const big=r.chance(.5),v=X.map(x=>thV(...x)),k=v.indexOf(big?Math.max(...v):Math.min(...v));
    return mkTxt(r,{stem:`Phép tính nào có kết quả ${big?'lớn':'bé'} nhất?`,correct:thE(...X[k]),wrongs:X.filter((_,i)=>i!==k).map(x=>thE(...x)),
      sol:X.map(x=>`${thE(...x)} = ${thN(thV(...x))}`).join('; ')+`. Kết quả ${big?'lớn':'bé'} nhất là ${thN(v[k])}.`,chk:()=>true})});
  R('nlc','bang','TH',r=>{let X,c,W;for(let i=0;i<30;i++){X=Gs(r,8);c=thV(...X[0]);W=X.slice(1).filter(x=>thV(...x)!==c);if(W.length>=3)break}if(W.length<3)throw new Error('thAri bang '+p);
    return mkTxt(r,{stem:`Phép tính nào có kết quả bằng ${thN(c)}?`,correct:thE(...X[0]),wrongs:W.map(x=>thE(...x)),
      sol:[X[0],...W.slice(0,3)].map(x=>`${thE(...x)} = ${thN(thV(...x))}`).join('; ')+'.',chk:()=>true})});
  R('ds','ss','TH',r=>{const X=Gs(r,4);
    return thDS(r,'Điền dấu &gt;, &lt;, = : mỗi khẳng định sau đúng hay sai?',X.map(([a,op,b])=>{const c=thV(a,op,b),k=Math.max(0,c+r.pick([-2,-1,0,1,2,c>=10?10:3,-3].filter(d=>okV(c+d))));
      const sg=c>k?'&gt;':c<k?'&lt;':'=',wg=c===k?r.pick(['&gt;','&lt;']):c>k?r.pick(['&lt;','=']):r.pick(['&gt;','=']);
      return{t:`${thE(a,op,b)} ${sg} ${thN(k)}`,f:`${thE(a,op,b)} ${wg} ${thN(k)}`,why:`${thE(a,op,b)} = ${thN(c)} nên ${thE(a,op,b)} ${sg} ${thN(k)}.`}}))});
  R('tln','lv','TH',r=>{const [a,op,b]=Gw(r),w=thWP(r,a,op,b,g);
    return thTLN(w.s,w.c,thGiai(g,w).join(' '),w.u,()=>thV(a,op,b)===w.c)});
  R('nlc','pt','TH',r=>{const [a,op,b]=Gw(r),w=thWP(r,a,op,b,g),c=w.c,o2=op==='+'?'−':'+';
    const W=[!o.cong&&o2==='−'&&a>=b?`${thE(a,'−',b)} = ${thN(a-b)}`:null,o2==='+'?`${thE(a,'+',b)} = ${thN(okV(a+b)?a+b:c)}`:null,...(c>=1000?[c+1000,c-1000,c+100,c-100,c+10,c-10]:c>=100?[c+100,c-10,c+10,c-100,c+1]:MX>10&&c>10?[c+10,c-10,c+1,c-1,c+2,c-2]:[c+1,c-1,c+2,c-2,c+3,c-3]).filter(okV).map(v=>`${thE(a,op,b)} = ${thN(v)}`)].filter(Boolean);
    return mkTxt(r,{stem:`${w.s} Phép tính đúng để giải bài toán là`,correct:`${thE(a,op,b)} = ${thN(c)}`,wrongs:W,sol:thGiai(g,w).join(' '),chk:()=>thV(a,op,b)===c})});
  R('tl','tl','VD',r=>{const X=Gs(r,3).concat([Gw(r)]),[a,op,b]=X[3],w=thWP(r,a,op,b,g),R3=X.slice(0,3);
    return thTL('Tính và giải toán',[`${o.dat?'Đặt tính rồi tính':'Tính'}: ${R3.map(x=>thE(...x)).join(';   ')}.`,g===1?`${w.s}<br>Viết phép tính thích hợp và trả lời.`:w.s],
      [R3.map(x=>`${thE(...x)} = ${thN(thV(...x))}`).join('; ')+'.',thGiai(g,w)],()=>thV(a,op,b)===w.c)});
  R('tln','chuoi','VD',r=>{for(let i=0;i<400;i++){const [a,op,b]=G(r),c=thV(a,op,b),[,o2,d]=G(r),e=thV(c,o2,d);
      if(e<0||e>MX||!ok(c,o2,d))continue;
      return thTLN(`Tính: ${thE(a,op,b)} ${o2} ${thN(d)} = ?`,e,`Tính lần lượt từ trái sang phải: ${thE(a,op,b)} = ${thN(c)}; ${thE(c,o2,d)} = ${thN(e)}.`,'',()=>thV(thV(a,op,b),o2,d)===e)}
    for(let i=0;i<400;i++){const [a,op,b]=G(r),c=thV(a,op,b),o2=r.pick(['+','−']),d=MX>100?r.int(1,9)*10:r.int(1,9),e=thV(c,o2,d);if(e<0||e>MX)continue;
      return thTLN(`Tính: ${thE(a,op,b)} ${o2} ${thN(d)} = ?`,e,`Tính lần lượt từ trái sang phải: ${thE(a,op,b)} = ${thN(c)}; ${thE(c,o2,d)} = ${thN(e)}.`,'',()=>thV(thV(a,op,b),o2,d)===e)}
    throw new Error('thAri chuoi '+p)});
  R('nlc','gd','TH',r=>{for(let i=0;i<300;i++){const [a,op,b]=G(r),c=thV(a,op,b),[x,y,z]=op==='+'?[a,b,c]:[c,b,a];/* x + y = z */
      if(x===y||x<1||y<1)continue;
      if(o.cong){const S=`${thN(y)} + ${thN(x)} = ${thN(z)}`;return mkTxt(r,{stem:`Với ba số ${[x,y,z].map(thN).join(', ')}, phép tính nào dưới đây đúng?`,correct:S,wrongs:[`${thN(x)} + ${thN(z)} = ${thN(y)}`,`${thN(z)} + ${thN(y)} = ${thN(x)}`,`${thN(z)} + ${thN(x)} = ${thN(y)}`],sol:`${S}; các phép tính còn lại sai.`,chk:()=>thRd(x+y)===z})}
      const C=r.pick([`${thN(y)} + ${thN(x)} = ${thN(z)}`,`${thN(z)} − ${thN(x)} = ${thN(y)}`,`${thN(z)} − ${thN(y)} = ${thN(x)}`]);
      return mkTxt(r,{stem:`Với ba số ${[x,y,z].map(thN).join([x,y,z].every(Number.isInteger)?', ':'; ')}, phép tính nào dưới đây đúng?`,correct:C,wrongs:[`${thN(x)} + ${thN(z)} = ${thN(y)}`,`${thN(x)} − ${thN(y)} = ${thN(z)}`,`${thN(y)} − ${thN(z)} = ${thN(x)}`,`${thN(z)} + ${thN(y)} = ${thN(x)}`],
        sol:`${thN(x)} + ${thN(y)} = ${thN(z)} nên ${thN(y)} + ${thN(x)} = ${thN(z)}; ${thN(z)} − ${thN(x)} = ${thN(y)}; ${thN(z)} − ${thN(y)} = ${thN(x)}.`,chk:()=>thRd(x+y)===z})}
    throw new Error('thAri gd '+p)});
  R('nlc','cung','TH',r=>{for(let i=0;i<400;i++){const [a,op,b]=G(r),c=thV(a,op,b),q=Number.isInteger(a)&&Number.isInteger(b)?1:.1,t=thRd(q*r.int(1,Math.max(2,Math.min(9,Math.floor(b/q)))))*(r.chance(.5)?1:-1),x=thRd(a+t),y=thRd(op==='+'?b-t:b+t);
      if(x<1||y<1||x>MX||String(x).length!==String(a).length||String(y).length!==String(b).length||!ok(x,op,y)||op==='+'&&x===b)continue;
      const W=[...new Map([[x+q,op,y],[x-q,op,y],[x,op,y+2*q],...Gs(r,4)].map(z=>z.map((v,k)=>k===1?v:thRd(v))).filter(z=>z[0]>0&&z[2]>0&&thV(...z)>=0&&thV(...z)<=MX&&thV(...z)!==c&&ok(...z)).map(z=>[thE(...z),z])).values()];if(W.length<3)continue;
      return mkTxt(r,{stem:`Phép tính nào có cùng kết quả với ${thE(a,op,b)}?`,correct:thE(x,op,y),wrongs:W.map(z=>thE(...z)),sol:`${thE(a,op,b)} = ${thN(c)}; ${thE(x,op,y)} = ${thN(c)}. Hai phép tính có cùng kết quả.`,chk:()=>thV(x,op,y)===c})}
    throw new Error('thAri cung '+p)});
  /* đếm số phép tính có kết quả bằng c (phạm vi 20) hoặc lớn hơn, bé hơn k */
  thCapR(g,p,l,'dempt','TH',r=>{for(let i=0;i<200;i++){const X=Gs(r,5),v=X.map(x=>thV(...x)),S=[...v].sort((a,b)=>a-b),nho=MX<=20;let k,f,t;
      if(nho){k=r.pick(v);f=z=>z===k;t='bằng'}else{const d=10**Math.max(0,String(Math.floor(S[4])).length-1);k=Math.round((S[1]+S[3])/2/d)*d;const lon=r.chance(.5);f=z=>lon?z>k:z<k;t=lon?'lớn hơn':'bé hơn'}
      const n=v.filter(f).length;if(!n||n===5||k<=0||nho&&n<2&&r.chance(.7))continue;
      return{q:`Trong các phép tính ${X.map(x=>thE(...x)).join(';  ')}, có bao nhiêu phép tính có kết quả ${t} ${thN(k)}?`,a:n,w:thGanN(n,5),s:`${X.map((x,j)=>`${thE(...x)} = ${thN(v[j])}`).join('; ')}. Có ${n} phép tính có kết quả ${t} ${thN(k)}.`}}
    throw new Error('thAri dempt '+p)});
}
/* phép cộng, trừ có nhớ hay không nhớ (theo từng hàng) */
const thNho=(a,op,b)=>{for(let k=1;k<=1e8;k*=10){const da=Math.floor(a/k)%10,db=Math.floor(b/k)%10;if(op==='+'?da+db>=10:da<db)return true}return false};

/* Họ dạng so sánh số: lo..hi, bước st (10 cho số tròn chục, 100 cho số tròn trăm) */
function thSS(g,p,l,lo,hi,st){st=st||1;
  const P=r=>lo+st*r.int(0,Math.floor((hi-lo)/st)),D=(r,k)=>{const s=new Set();for(let i=0;s.size<k&&i<500;i++)s.add(P(r));if(s.size<k)throw new Error('thSS '+p);return r.shuffle([...s])};
  const sg=(a,b)=>a>b?'&gt;':a<b?'&lt;':'=';
  const R=(kind,suf,lv,f)=>THR(kind,g,`${p}-${suf}`,lv,l,f);
  R('ds','ds','NB',r=>{const items=[];const used=new Set();let bg=0;/* nhiều nhất một cặp bằng nhau */while(items.length<4){const a=P(r),b=r.chance(.2)?a:P(r),k=a+'|'+b;if(used.has(k)||a===b&&bg++)continue;used.add(k);
      const w=a===b?r.pick(['&gt;','&lt;']):a>b?r.pick(['&lt;','=']):r.pick(['&gt;','=']);
      items.push({t:`${thN(a)} ${sg(a,b)} ${thN(b)}`,f:`${thN(a)} ${w} ${thN(b)}`,why:`${thN(a)} ${sg(a,b)} ${thN(b)}.`})}
    return thDS(r,'Mỗi cách viết sau đúng hay sai?',items)});
  R('nlc','max','NB',r=>{const X=D(r,4),m=Math.max(...X);return thNum(r,{stem:`Số lớn nhất trong các số ${X.map(thN).join(', ')} là`,correct:m,cands:X.filter(x=>x!==m),sol:`So sánh các số: số lớn nhất là ${thN(m)}.`,chk:()=>X.every(x=>x<=m)})});
  R('nlc','min','NB',r=>{const X=D(r,4),m=Math.min(...X);return thNum(r,{stem:`Số bé nhất trong các số ${X.map(thN).join(', ')} là`,correct:m,cands:X.filter(x=>x!==m),sol:`So sánh các số: số bé nhất là ${thN(m)}.`,chk:()=>X.every(x=>x>=m)})});
  R('nlc','dung','NB',r=>{const mk=t=>{for(;;){const a=P(r),b=P(r);if(a===b&&r.chance(.7))continue;const s=sg(a,b);if(t)return`${thN(a)} ${s} ${thN(b)}`;return`${thN(a)} ${a===b?r.pick(['&gt;','&lt;']):a>b?'&lt;':'&gt;'} ${thN(b)}`}};
    const C=mk(true);return mkTxt(r,{stem:'Cách viết nào dưới đây đúng?',correct:C,wrongs:[mk(false),mk(false),mk(false),mk(false),mk(false)],sol:`${C.replace(/&gt;/g,'>').replace(/&lt;/g,'<')} là cách viết đúng.`,chk:()=>true})});
  R('nlc','xep','TH',r=>{const X=D(r,4),up=r.chance(.5),S=[...X].sort((a,b)=>up?a-b:b-a),f=a=>a.map(thN).join('; ');
    const W=[f([...S].reverse()),f([S[1],S[0],S[2],S[3]]),f([S[0],S[2],S[1],S[3]]),f([S[0],S[1],S[3],S[2]])];
    return mkTxt(r,{stem:`Các số ${X.map(thN).join(', ')} được sắp xếp theo thứ tự từ ${up?'bé đến lớn':'lớn đến bé'} là`,correct:f(S),wrongs:W,sol:`Theo thứ tự từ ${up?'bé đến lớn':'lớn đến bé'}: ${f(S)}.`,chk:()=>true})});
  R('tln','dem','TH',r=>{const X=D(r,6),big=r.chance(.5);let k,c=0;for(let i=0;i<60&&!c;i++){k=P(r);c=X.filter(x=>big?x>k:x<k).length}
    return thTLN(`Trong các số ${X.map(thN).join(', ')}, có bao nhiêu số ${big?'lớn':'bé'} hơn ${thN(k)}?`,c,c?`Các số ${big?'lớn':'bé'} hơn ${thN(k)}: ${X.filter(x=>big?x>k:x<k).map(thN).join(', ')}. Có ${c} số.`:`Không có số nào ${big?'lớn':'bé'} hơn ${thN(k)}.`,'',()=>true)});
  R('tln','giua','TH',r=>{for(let i=0;;i++){const a=P(r),b=i<2000?P(r):a+st*r.int(2,8);if(i>=2000&&b>hi)continue;if(b-a<2*st||b-a>8*st)continue;const c=(b-a)/st-1;
      return thTLN(`Có bao nhiêu số ${st===10?'tròn chục ':st===100?'tròn trăm ':''}lớn hơn ${thN(a)} và bé hơn ${thN(b)}?`,c,`Đó là các số ${Array.from({length:c},(_,i)=>thN(a+st*(i+1))).join(', ')}. Có ${c} số.`,'',()=>c>=1)}});
  R('nlc','lv','TH',r=>{if(hi>100){const [L,vb,u]=r.pick(hi<1000?[['Khối','quyên góp được','quyển sách'],['Thôn','trồng được','cây']]:[['Khu rừng','có','cây'],['Nhà máy','làm được','sản phẩm'],...(hi<1e5?[['Xã','trồng được','cây']]:[])]),N=(L==='Khối'?r.pick([[1,2,3],[3,4,5]]):['A','B','C']).map(x=>`${L} ${x}`),v=D(r,3),big=r.chance(.5),k=v.indexOf(big?Math.max(...v):Math.min(...v));
      return mkTxt(r,{stem:`${N.map((n,i)=>`${i?thLow(n):n} ${vb} ${thN(v[i])} ${u}`).join(', ')}. ${L} nào ${vb} ${big?'nhiều':'ít'} ${u} nhất?`,correct:N[k],wrongs:[...N.filter((_,i)=>i!==k),`Ba ${thLow(L)} ${vb} số ${u} bằng nhau`],sol:`So sánh ${v.map(thN).join('; ')}: số ${big?'lớn':'bé'} nhất là ${thN(v[k])}, của ${thLow(N[k])}.`,chk:()=>true})}
    const [X,Y,Z]=thTen(r,3),O=thDo(r);let v=D(r,3);for(let i=0;i<50&&v.includes(0);i++)v=D(r,3);if(v.includes(0))v=v.map(x=>x||st);const big=r.chance(.5),k=v.indexOf(big?Math.max(...v):Math.min(...v)),N=[X,Y,Z];
    return mkTxt(r,{stem:`${X} có ${thN(v[0])} ${O.d}, ${Y} có ${thN(v[1])} ${O.d}, ${Z} có ${thN(v[2])} ${O.d}. Bạn nào có ${big?'nhiều':'ít'} ${O.d} nhất?`,correct:N[k],wrongs:[...N.filter((_,i)=>i!==k),'Ba bạn có số '+O.d+' bằng nhau'],
      sol:`So sánh ${v.map(thN).join(', ')}: số ${big?'lớn':'bé'} nhất là ${thN(v[k])} nên ${N[k]} có ${big?'nhiều':'ít'} ${O.d} nhất.`,chk:()=>true})});
  R('tl','tl','TH',r=>{const pr=[];const used=new Set();let bg=0;while(pr.length<4){const a=P(r),b=r.chance(.15)?a:P(r);if(used.has(a+'|'+b)||a===b&&bg++)continue;used.add(a+'|'+b);pr.push([a,b])}
    const X=D(r,4),S=[...X].sort((a,b)=>a-b);
    return thTL('So sánh số',[`Điền dấu &gt;, &lt;, = vào chỗ chấm: ${pr.map(([a,b])=>`${thN(a)} … ${thN(b)}`).join(';   ')}.`,`Sắp xếp các số ${X.map(thN).join(', ')} theo thứ tự từ bé đến lớn.`],
      [pr.map(([a,b])=>`${thN(a)} ${sg(a,b)} ${thN(b)}`).join('; ')+'.',`${S.map(thN).join('; ')}.`])});
  R('nlc','o','VD',r=>{for(;;){const a=P(r),b=a+2*st;if(b>hi)continue;const c=a+st;
      return thNum(r,{stem:`Số ${st>1?(st===10?'tròn chục ':'tròn trăm '):''}thích hợp điền vào chỗ chấm: ${thN(a)} &lt; … &lt; ${thN(b)} là`,correct:c,cands:[a,b,b+st,a-st].filter(v=>v>=0),step:st,sol:`Số ${st>1?(st===10?'tròn chục ':'tròn trăm '):''}lớn hơn ${thN(a)} và bé hơn ${thN(b)} là ${thN(c)}.`,chk:()=>a<c&&c<b})}});
  R('nlc','sai','TH',r=>{const mk=t=>{for(;;){const a=P(r),b=P(r);if(a===b)continue;return`${thN(a)} ${(a>b)===t?'&gt;':'&lt;'} ${thN(b)}`}},C=mk(false),W=new Set();while(W.size<3)W.add(mk(true));
    return mkTxt(r,{stem:'Cách viết nào dưới đây sai?',correct:C,wrongs:[...W],sol:`Cách viết sai là ${C}; dấu đúng là dấu ${/&gt;/.test(C)?'&lt;':'&gt;'}.`,chk:()=>true})});
  thCapR(g,p,l,'vua','VD',r=>{const X=D(r,6),S=[...X].sort((a,b)=>a-b),i=r.int(0,1),j=r.int(i+2,5),V=S.slice(i+1,j),n=V.length;
    return{q:`Trong các số ${X.map(thN).join('; ')}, có bao nhiêu số vừa lớn hơn ${thN(S[i])}, vừa bé hơn ${thN(S[j])}?`,a:n,w:thGanN(n,6),s:`Các số vừa lớn hơn ${thN(S[i])}, vừa bé hơn ${thN(S[j])}: ${V.map(thN).join('; ')}. Có ${n} số.`}});
  thCapR(g,p,l,'thu','TH',r=>{const X=D(r,4),up=r.chance(.5),S=[...X].sort((a,b)=>up?a-b:b-a),k=r.int(1,2);
    return{q:`Sắp xếp các số ${X.map(thN).join('; ')} theo thứ tự từ ${up?'bé đến lớn':'lớn đến bé'}. Số đứng thứ ${k===1?'hai':'ba'} là số nào?`,a:S[k],w:S.filter(v=>v!==S[k]),s:`Sắp xếp: ${S.map(thN).join('; ')}. Số đứng thứ ${k===1?'hai':'ba'} là ${thN(S[k])}.`}});
}

/* Họ dạng đọc, viết, cấu tạo số (hai hoặc ba chữ số) trong lo..hi */
function thDocSo(g,p,l,lo,hi){
  const R=(kind,suf,lv,f)=>THR(kind,g,`${p}-${suf}`,lv,l,f),P=r=>r.int(lo,hi);
  const sw=n=>{const s=String(n);return n>=100?+(s[0]+s[2]+s[1]):+(s[1]+s[0])};
  const wr=n=>[sw(n),n+10,n-10,n+1,n-1,n+100,n-100,n-2,n+2,n-11,n+11,n-20].filter(x=>x!==n&&x>=Math.max(1,lo>=100?100:10)&&x<=999&&String(x).length===String(n).length);
  R('nlc','doc','NB',r=>{const n=P(r),d=thDoc(n);return mkTxt(r,{stem:`Số ${thN(n)} đọc là`,correct:thCap(d),wrongs:r.shuffle([...thDocSai(n),...wr(n).map(thDoc)]).map(thCap),sol:`${thN(n)} đọc là “${d}”.`,chk:()=>true})});
  R('nlc','viet','NB',r=>{const n=P(r),d=thDoc(n),s=String(n),ins=n<100?+(s[0]+'0'+s[1]):+(s[0]+s[1]+'0'+s[2]);
    return thNum(r,{stem:`Số “${d}” viết là`,correct:n,cands:[...wr(n),ins],sol:`“${d}” viết là ${thN(n)}.`,chk:()=>true})});
  R('ds','dsd','NB',r=>{const X=[];while(X.length<4){const n=P(r);if(!X.includes(n))X.push(n)}
    return thDS(r,'Mỗi cách đọc số sau đúng hay sai?',X.map(n=>{const w=r.pick([...thDocSai(n),...wr(n).map(thDoc)]);return{t:`${thN(n)}: ${thDoc(n)}.`,f:`${thN(n)}: ${w}.`,why:`${thN(n)} đọc là “${thDoc(n)}”.`}}))});
  R('nlc','gom','NB',r=>{const n=P(r),h=Math.floor(n/100),c=Math.floor(n/10)%10,u=n%10;
    const st=n>=100?`Số gồm ${h} trăm, ${c} chục và ${u} đơn vị là`:`Số gồm ${c} chục và ${u} đơn vị là`;
    return thNum(r,{stem:st,correct:n,cands:wr(n),sol:n>=100?`${h} trăm, ${c} chục, ${u} đơn vị: ${thN(n)}.`:`${c} chục và ${u} đơn vị: ${thN(n)}.`,chk:()=>true})});
  R('tln','hang','NB',r=>{const n=P(r),k=n>=100?r.pick(['trăm','chục','đơn vị']):r.pick(['chục','đơn vị']),v=k==='trăm'?Math.floor(n/100):k==='chục'?Math.floor(n/10)%10:n%10;
    return thTLN(`Chữ số hàng ${k} của số ${thN(n)} là chữ số nào?`,v,`${thN(n)} có chữ số hàng ${k} là ${v}.`)});
  R('tl','tl','TH',r=>{const X=[];while(X.length<4){const n=P(r);if(!X.includes(n))X.push(n)}
    const des=n=>n>=100?`${Math.floor(n/100)} trăm, ${Math.floor(n/10)%10} chục, ${n%10} đơn vị`:`${Math.floor(n/10)} chục, ${n%10} đơn vị`;
    return thTL('Đọc, viết số',[`Viết số gồm: ${X.slice(0,2).map(des).join(';   ')}.`,`Đọc các số: ${X.slice(2).map(thN).join(';   ')}.`],
      [X.slice(0,2).map(thN).join('; ')+'.',X.slice(2).map(n=>`${thN(n)}: ${thDoc(n)}`).join('; ')+'.'])});
  R('nlc','docsai','TH',r=>{const V=[];while(V.length<4){const n=P(r);if(!V.includes(n)&&(V.length||thDocSai(n).length))V.push(n)}const n=V[0],w=r.pick(thDocSai(n));
    return mkTxt(r,{stem:'Cách đọc số nào dưới đây sai?',correct:`${thN(n)}: ${w}`,wrongs:V.slice(1).map(x=>`${thN(x)}: ${thDoc(x)}`),sol:`${thN(n)} đọc là “${thDoc(n)}”, không đọc là “${w}”.`,chk:()=>true})});
  thCapR(g,p,l,'demhang','TH',r=>{const h=r.pick(hi>=100?['trăm','chục','đơn vị']:['chục','đơn vị']),e={trăm:100,chục:10,'đơn vị':1}[h],dg=n=>Math.floor(n/e)%10,d=r.int(1,9),X=new Set();for(let i=0;i<400&&X.size<6;i++){const n=P(r);if(dg(n)===d||X.size<4&&r.chance(.5))X.add(n)}
    const V=r.shuffle([...X]),Y=V.filter(n=>dg(n)===d),c=Y.length;if(V.length<6||c<2||c>5)return;
    return{q:`Trong các số ${V.join('; ')}, có bao nhiêu số có chữ số hàng ${h} là ${d}?`,a:c,w:thGanN(c,6),s:`Các số có chữ số hàng ${h} là ${d}: ${Y.join('; ')}. Có ${c} số.`}});
  thCapR(g,p,l,'the','VD',r=>{const D3=thKhac(r,3,()=>r.int(1,9)),S=[...D3].sort((a,b)=>a-b),lon=r.chance(.5),k=hi>=100?3:2,Z=lon?[...S].reverse():S,v=+Z.slice(0,k).join('');
    return{q:`Có ba tấm thẻ ghi các số ${D3.join(', ')}. Lấy ${k===3?'cả ba thẻ':'hai trong ba thẻ'} ghép thành một số có ${k===3?'ba':'hai'} chữ số. Số ${lon?'lớn':'bé'} nhất ghép được là số nào?`,a:v,w:[+(lon?S:[...S].reverse()).slice(0,k).join(''),+[Z[1],Z[0],Z[2]].slice(0,k).join(''),+[Z[0],Z[2],Z[1]].slice(0,k).join('')],s:`Chọn chữ số ${lon?'lớn':'bé'} nhất cho hàng ${k===3?'trăm, rồi đến hàng chục, hàng đơn vị':'chục, rồi đến hàng đơn vị'}: số ${lon?'lớn':'bé'} nhất ghép được là ${v}.`}});
}

/* Bảng nhân k (op '×') hoặc bảng chia k (op ':'), lớp 2 */
function thBangNC(g,p,l,k,op){
  const R=(kind,suf,lv,f)=>THR(kind,g,`${p}-${suf}`,lv,l,f);
  /* phép nhân viết theo đúng bảng (k × n); từ lớp 3 mới có thêm n × k thuộc bảng đã học, và không dùng ở câu mức 1 */
  const G=(r,co)=>{const n=r.int(1,10);return op==='×'?(!co&&g>2&&(n===2||n===5||n>2&&n<k)&&r.chance(.4)?[n,k]:[k,n]):[k*n,k]};/* [a, b] */
  const E=([a,b])=>`${a} ${op} ${b}`,V=([a,b])=>op==='×'?a*b:a/b;
  const Gs=(r,m,co)=>{const out=[],s=new Set();for(let i=0;i<300&&out.length<m;i++){const x=G(r,co);if(!s.has(E(x))){s.add(E(x));out.push(x)}}return out};
  R('nlc','kq','NB',r=>{const x=G(r,1),c=V(x);return thNum(r,{stem:`${E(x)} = ?`,correct:c,cands:[c+k,c-k,c+1,c-1,op==='×'?x[0]+x[1]:x[0]-x[1]],sol:`${E(x)} = ${c}.`,chk:()=>true})});
  R('tln','o','TH',r=>{const x=G(r),c=V(x),i=op==='×'?(x[0]===k?1:0):0,miss=x[i];
    const st=i===1?`${x[0]} ${op} □ = ${c}`:`□ ${op} ${x[1]} = ${c}`;
    return thTLN(`Số thích hợp điền vào ô trống: ${st}`,miss,`Vì ${E(x)} = ${c} nên số cần điền là ${miss}.`)});
  R('ds','ds','NB',r=>{const X=Gs(r,4,1);return thDS(r,'Mỗi phép tính sau đúng hay sai?',X.map(x=>{const c=V(x),w=r.pick([c+k,c-k,c+1].filter(v=>v>0&&v!==c));return{t:`${E(x)} = ${c}`,f:`${E(x)} = ${w}`,why:`${E(x)} = ${c}.`}}))});
  R('nlc','max','TH',r=>{let X;for(let i=0;i<60;i++){X=Gs(r,4);if(new Set(X.map(V)).size===4)break}if(new Set(X.map(V)).size<4)throw new Error('thBang max');
    const v=X.map(V),j=v.indexOf(Math.max(...v));return mkTxt(r,{stem:'Phép tính nào có kết quả lớn nhất?',correct:E(X[j]),wrongs:X.filter((_,i)=>i!==j).map(E),sol:X.map(x=>`${E(x)} = ${V(x)}`).join('; ')+'.',chk:()=>true})});
  R('ds','ss','TH',r=>{const X=Gs(r,4);return thDS(r,'Điền dấu &gt;, &lt;, = : mỗi khẳng định sau đúng hay sai?',X.map(x=>{const c=V(x),m=Math.max(0,c+r.pick([-2,-1,0,1,2])),sg=c>m?'&gt;':c<m?'&lt;':'=',wg=sg==='='?r.pick(['&gt;','&lt;']):sg==='&gt;'?'&lt;':'&gt;';
    return{t:`${E(x)} ${sg} ${m}`,f:`${E(x)} ${wg} ${m}`,why:`${E(x)} = ${c} nên ${E(x)} ${sg} ${m}.`}}))});
  R('tln','dem','TH',r=>{const s=r.int(1,6),A=[...Array(5)].map((_,i)=>(s+i)*k),h=r.int(1,3);
    return thTLN(`Đếm thêm ${k}: ${A.map((v,i)=>i===h?'□':v).join(', ')}. Số thích hợp điền vào ô trống là`,A[h],`Đếm thêm ${k}: ${A.join(', ')}.`)});
  R('nlc','sai','TH',r=>{const X=Gs(r,4),c=V(X[0]),w=r.pick((op==='×'?[c+k,c-k,c+1]:[c+1,c-1,c+2]).filter(v=>v>0&&v!==c));return mkTxt(r,{stem:'Phép tính nào dưới đây sai?',correct:`${E(X[0])} = ${w}`,wrongs:X.slice(1).map(x=>`${E(x)} = ${V(x)}`),sol:`${E(X[0])} = ${c}, không phải ${w}.`,chk:()=>true})});
  thCapR(g,p,l,'hon','VD',r=>{const [x,y]=Gs(r,2),a=V(x),b=V(y);if(a===b)return;const [M,m]=a>b?[x,y]:[y,x],h=Math.abs(a-b);return{q:`Kết quả của ${E(M)} lớn hơn kết quả của ${E(m)} bao nhiêu đơn vị?`,a:h,w:[h+k,h-k,h+1,V(M),V(m)],s:`${E(M)} = ${V(M)}; ${E(m)} = ${V(m)}; ${V(M)} − ${V(m)} = ${h}.`}});
  thCapR(g,p,l,'dempt','TH',r=>{const X=Gs(r,5),v=X.map(V),S=[...v].sort((a,b)=>a-b),q=S[r.int(1,3)],lon=r.chance(.5),n=v.filter(z=>lon?z>q:z<q).length;if(!n)return;return{q:`Trong các phép tính ${X.map(E).join(';  ')}, có bao nhiêu phép tính có kết quả ${lon?'lớn':'bé'} hơn ${q}?`,a:n,w:thGanN(n,5),s:`${X.map((x,j)=>`${E(x)} = ${v[j]}`).join('; ')}. Có ${n} phép tính có kết quả ${lon?'lớn':'bé'} hơn ${q}.`}});
  if(op==='×'){
    const CT=k===2?[['Mỗi con gà có 2 chân','con gà','chân'],['Mỗi đôi đũa có 2 chiếc','đôi đũa','chiếc đũa'],['Mỗi xe đạp có 2 bánh','xe đạp','bánh xe'],['Mỗi đĩa có 2 quả cam','đĩa','quả cam']]
      :k!==5?[[`Mỗi hộp có ${k} cái bánh`,'hộp','cái bánh'],[`Mỗi bó có ${k} bông hoa`,'bó','bông hoa'],[`Mỗi bàn có ${k} bạn ngồi`,'bàn','bạn'],[`Mỗi túi có ${k} kg gạo`,'túi','kg gạo'],[`Mỗi hàng có ${k} cây`,'hàng','cây']]
      :[['Mỗi bàn tay có 5 ngón','bàn tay','ngón tay'],['Mỗi hộp có 5 cái bánh','hộp','cái bánh'],['Mỗi bó có 5 bông hoa','bó','bông hoa'],['Mỗi túi có 5 kg gạo','túi','kg gạo']];
    const W=r=>{const [t,a,b]=r.pick(CT),n=r.int(2,10);return{s:`${t}. Hỏi ${n} ${a} có bao nhiêu ${b.replace('kg gạo','ki-lô-gam gạo')}?`,n,a,b,c:k*n}};
    R('tln','lv','TH',r=>{const w=W(r);return thTLN(w.s,w.c,`${w.n} ${w.a} có số ${w.b.replace('kg ','ki-lô-gam ')} là: ${k} × ${w.n} = ${w.c} (${w.b.split(' ')[0]}).`,w.b.split(' ')[0],()=>w.c===k*w.n)});
    R('nlc','pt','TH',r=>{const w=W(r);return mkTxt(r,{stem:`${w.s} Phép tính đúng là`,correct:`${k} × ${w.n} = ${w.c}`,wrongs:[k+w.n===w.c?'':`${k} + ${w.n} = ${k+w.n}`,`${k} × ${w.n} = ${w.c+k}`,w.n>k?`${w.n} − ${k} = ${w.n-k}`:'',`${k} × ${w.n} = ${w.c-1}`,`${k} × ${w.n} = ${w.c+1}`].filter(s=>s),sol:`Lấy ${k} được ${w.n} lần: ${k} × ${w.n} = ${w.c}.`,chk:()=>true})});
    R('tl','tl','VD',r=>{const X=Gs(r,3),w=W(r);return thTL('Bảng nhân '+k,[`Tính nhẩm: ${X.map(E).join(';   ')}.`,w.s],[X.map(x=>`${E(x)} = ${V(x)}`).join('; ')+'.',[`${w.n} ${w.a} có số ${w.b} là:`,`${k} × ${w.n} = ${w.c} (${w.b.split(' ')[0]})`,`Đáp số: ${w.c} ${w.b}.`]])});
    R('tln','chuoi','VD',r=>{const n=r.int(2,10),d=r.int(1,20),pl=r.chance(.6)||k*n<d,v=pl?k*n+d:k*n-d;return thTLN(`Tính: ${k} × ${n} ${pl?'+':'−'} ${d} = ?`,v,`${k} × ${n} = ${k*n}; ${k*n} ${pl?'+':'−'} ${d} = ${v}.`)});
  }else{
    const CT=k===2?[['quả cam','đĩa','quả'],['cái bánh','bạn','cái'],['quyển vở','bạn','quyển'],['bông hoa','lọ','bông']]:[['quả cam','đĩa','quả'],['cái kẹo','bạn','cái'],['quyển vở','bạn','quyển'],['bông hoa','lọ','bông']];
    const W=r=>{const [o,ch,u]=r.pick(CT),n=r.int(2,10),tot=k*n;return r.chance(.5)?{s:`Có ${tot} ${o} chia đều cho ${k} ${ch}. Hỏi mỗi ${ch} có mấy ${o}?`,c:n,u,e:`${tot} : ${k} = ${n}`,q:`Mỗi ${ch} có số ${o} là`,nn:o}
      :{s:ch==='bạn'?`Có ${tot} ${o}, chia cho các bạn, mỗi bạn ${k} ${o}. Hỏi chia được cho mấy bạn?`:`Có ${tot} ${o}, chia vào các ${ch}, mỗi ${ch} ${k} ${o}. Hỏi được mấy ${ch}?`,c:n,u:ch,e:`${tot} : ${k} = ${n}`,q:`Số ${ch} là`,nn:ch}};
    R('tln','lv','TH',r=>{const w=W(r);return thTLN(w.s,w.c,`${w.q}: ${w.e} (${w.u}).`,w.u)});
    R('nlc','pt','TH',r=>{const w=W(r),[a,b]=w.e.split(' = ')[0].split(' : ').map(Number);return mkTxt(r,{stem:`${w.s} Phép tính đúng là`,correct:w.e,wrongs:[a-b===w.c?`${a} : ${b} = ${w.c-1||w.c+2}`:`${a} − ${b} = ${a-b}`,`${a} + ${b} = ${a+b}`,`${a} : ${b} = ${w.c+1}`],sol:`${w.q}: ${w.e}.`,chk:()=>a/b===w.c})});
    R('tl','tl','VD',r=>{const X=Gs(r,3),w=W(r);return thTL('Bảng chia '+k,[`Tính nhẩm: ${X.map(E).join(';   ')}.`,w.s],[X.map(x=>`${E(x)} = ${V(x)}`).join('; ')+'.',[`${w.q}:`,`${w.e} (${w.u})`,`Đáp số: ${w.c} ${w.nn}.`]])});
    R('tln','chuoi','VD',r=>{const n=r.int(1,10),d=r.int(1,20),v=k*n/k+d;return thTLN(`Tính: ${k*n} : ${k} + ${d} = ?`,v,`${k*n} : ${k} = ${n}; ${n} + ${d} = ${v}.`)});
  }
}
