/* Bài học: Khoa học tự nhiên 9, Bài 1. Nhận biết một số dụng cụ, hoá chất. Thuyết trình một vấn đề khoa học */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(1,{
  moTa:'Dụng cụ quang học, điện từ, hoá chất thường dùng ở lớp 9 và cách viết, trình bày một báo cáo khoa học.',
  mucTieu:['Nhận ra và nêu được công dụng của dụng cụ quang học, điện từ ở lớp 9.','Dùng dụng cụ, hoá chất an toàn.','Nêu được cấu trúc của báo cáo khoa học và cách làm báo cáo treo tường, bài thuyết trình.'],
  lyThuyet:[
    {t:'Dụng cụ thí nghiệm quang học',
     h:y([['Nguồn sáng','đèn laser, đèn dây tóc kèm khe hẹp để tạo chùm sáng hẹp'],['Bản bán trụ và bảng chia độ','đo góc tới, góc khúc xạ, góc phản xạ'],['Lăng kính','tách ánh sáng trắng thành dải màu'],['Thấu kính, giá quang học, màn chắn','tạo ảnh, đo khoảng cách, hứng ảnh']]),
     saiHay:'Nhìn thẳng vào tia laser để xem đèn đã sáng chưa. Tia laser có thể làm hỏng mắt dù chỉ trong thời gian ngắn.',
     hoi:{q:'Muốn đọc góc khúc xạ khi ánh sáng đi vào thuỷ tinh, dùng',o:['màn chắn','bản bán trụ và bảng chia độ','lăng kính','điện kế'],d:1,g:'Tia sáng đi vào bản bán trụ, góc đọc trên bảng chia độ.'}},
    {t:'Dụng cụ thí nghiệm điện từ',
     h:'<p><b>Điện kế</b> phát hiện dòng điện rất nhỏ. Vạch 0 nằm <b>giữa</b> thang đo vì kim lệch được cả hai phía: dòng điện đổi chiều thì kim lệch sang phía kia.</p><p><b>Đồng hồ đo điện đa năng</b> đo được hiệu điện thế, cường độ dòng điện và điện trở; phải chọn đúng chức năng và thang đo trước khi đo. <b>Cuộn dây dẫn có hai đèn LED</b> mắc song song, ngược cực dùng để nhận ra dòng điện đổi chiều.</p>',
     hoi:{q:'Dòng điện vào chốt G thì kim điện kế lệch phải. Dòng điện vào chốt âm thì kim',o:['đứng yên','lệch phải nhiều hơn','lệch trái','quay tròn'],d:2,g:'Dòng điện đổi chiều nên kim lệch về phía ngược lại.'}},
    {t:'Hoá chất và quy tắc an toàn',
     h:'<p>Lớp 9 dùng thêm một số kim loại, muối, dung dịch iodine, chất hữu cơ như ethylic alcohol, acetic acid, glucose. Đọc kĩ nhãn, lấy lượng vừa đủ, không trộn tuỳ tiện. Chất hữu cơ dễ cháy phải để xa ngọn lửa.</p>',
     hoi:{q:'Khi lấy ethylic alcohol làm thí nghiệm, cần tránh',o:['để gần ngọn lửa','đọc nhãn lọ','đậy nắp sau khi dùng','lấy lượng nhỏ'],d:0,g:'Ethylic alcohol dễ bay hơi và dễ cháy.'}},
    {t:'Viết và trình bày báo cáo khoa học',
     h:'<p>Cấu trúc một báo cáo: <b>Tiêu đề, Tóm tắt, Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận, Tài liệu tham khảo</b>.</p>'+y([['Tóm tắt','đoạn ngắn nêu mục tiêu, phương pháp, kết quả, kết luận'],['Kết quả','số liệu, bảng, đồ thị thu được'],['Thảo luận','phân tích, giải thích ý nghĩa của kết quả']])+'<p>Báo cáo treo tường khổ A0 hoặc A1, chữ to, nhiều hình. Bài trình chiếu mỗi trang chỉ nêu ý chính.</p>',
     hoi:{q:'Giải thích vì sao kết quả đo khác dự đoán thì viết ở phần',o:['Tiêu đề','Tóm tắt','Phương pháp','Thảo luận'],d:3,g:'Thảo luận là phần phân tích, giải thích kết quả.'}},
  ],
  nhoNhanh:[['Điện kế','Vạch 0 ở giữa, kim lệch hai phía'],['Đồng hồ đa năng','Đo U, I, R'],['Laser','Không chiếu vào mắt'],['Báo cáo','Giới thiệu, Phương pháp, Kết quả, Thảo luận, Kết luận'],['Báo cáo treo tường','Khổ A0 hoặc A1']],
  dang:[
    {t:'Chọn đúng dụng cụ quang học, điện từ',ids:['quang','dien','laser','kxdc','dkgiua','dkphai','dhdn','dc','d1','dem1'],
     nhan:'Hỏi tên, công dụng của dụng cụ hoặc chiều lệch của kim điện kế.',
     cach:['Xem thí nghiệm cần đo gì: góc, khoảng cách, ảnh hay dòng điện.','Ghép với dụng cụ có công dụng ấy.','Điện kế: dòng điện đổi chiều thì kim đổi phía.'],
     vd:{de:'Cần chứng tỏ dòng điện trong cuộn dây đổi chiều khi đưa nam châm vào rồi rút ra. Chọn dụng cụ nào?',giai:['Dòng điện sinh ra rất nhỏ và cần biết chiều.','Dùng điện kế: kim lệch sang hai phía khác nhau.']},
     sai:'Cho rằng điện kế tạo ra dòng điện. Điện kế chỉ phát hiện dòng điện.'},
    {t:'Cấu trúc báo cáo, bài thuyết trình',ids:['bc','tt','thutu','a0','phan','d2'],
     nhan:'Cho một nội dung và hỏi nó thuộc phần nào của báo cáo, hoặc hỏi thứ tự các phần.',
     cach:['Nêu số liệu: Kết quả.','Giải thích số liệu: Thảo luận.','Nêu gọn cả bài: Tóm tắt.'],
     vd:{de:'Câu “Góc khúc xạ đo được là 19°, 25°, 28°” đặt ở phần nào?',giai:['Đây là số liệu thu được, chưa giải thích.','Đặt ở phần Kết quả.']},
     sai:'Đưa lời giải thích vào phần Kết quả.'},
  ],
},9);
