/* Bài học: Toán 7, Bài 30. Làm quen với xác suất của biến cố. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:30,ch:8,sim:'tuibi',
  moTa:'Xác suất của biến cố trong trò chơi đơn giản: xúc xắc, thẻ số, lấy bi; có mô phỏng, phương pháp giải và câu tự luyện.',
  mucTieu:['Hiểu xác suất là số từ 0 đến 1 đo khả năng xảy ra.','Tính được xác suất khi các kết quả đồng khả năng.','Tìm được số bi, số thẻ khi biết xác suất.'],
  lyThuyet:[
    {t:'Xác suất của biến cố',
     h:`<p>Khả năng xảy ra của một biến cố được đo bằng một số từ <b>0 đến 1</b>, gọi là <b>xác suất</b> của biến cố đó.</p>
        ${bang(['Biến cố','Xác suất'],[['Không thể','0'],['Ngẫu nhiên','lớn hơn 0 và nhỏ hơn 1'],['Chắc chắn','1']])}
        <p>Xác suất càng gần 1 thì biến cố càng dễ xảy ra. Có thể viết dưới dạng phân số, số thập phân hoặc phần trăm.</p>`,
     saiHay:'Kết quả ra 1,5 hoặc 120% mà vẫn ghi. Xác suất không bao giờ lớn hơn 1.',
     hoi:{q:'Số nào không thể là xác suất của một biến cố?',o:['$0$','$[7|5]$','$35%$','$0,99$'],d:1,g:'$[7|5] > 1$.'}},
    {t:'Các kết quả đồng khả năng',
     h:`<p>Nếu có $k$ kết quả đồng khả năng (cơ hội như nhau) thì mỗi kết quả có xác suất $[1|k]$. Biến cố có $m$ kết quả làm nó xảy ra (kết quả thuận lợi) thì</p>
        <p><b>Xác suất = $[m|k]$ = số kết quả thuận lợi : số kết quả có thể.</b></p>
        <p>Gieo xúc xắc cân đối, “số chấm lớn hơn 4” có hai kết quả 5; 6 nên xác suất là $[2|6] = [1|3]$.</p>`,
     saiHay:'Lấy số bi đỏ chia cho số bi xanh. Mẫu phải là <b>tổng</b> số bi.',
     hoi:{q:'Hộp có 3 bi đỏ, 7 bi xanh. Xác suất lấy được bi đỏ là',o:['$[3|7]$','$[1|3]$','$[7|10]$','$[3|10]$'],d:3,g:'Có $3 + 7 = 10$ kết quả đồng khả năng.'}},
    {t:'Khi nào dùng được công thức',
     h:`<p>Phải có điều kiện <b>đồng khả năng</b>: xúc xắc, đồng xu cân đối; bi, thẻ cùng kích thước, khối lượng; các hình quạt bằng nhau.</p>
        <p>Đĩa quay có một phần đỏ chiếm nửa hình tròn, hai phần xanh và vàng bằng nhau: ba màu <b>không</b> đồng khả năng. Xác suất vào màu đỏ là $[1|2]$, không phải $[1|3]$.</p>`,
     hoi:{q:'Quay đĩa chia 8 hình quạt bằng nhau ghi 1 đến 8. Xác suất vào số 5 là',o:['$[1|8]$','$[5|8]$','$[1|5]$','$[1|2]$'],d:0,g:'8 kết quả đồng khả năng, chỉ một kết quả thuận lợi.'}},
  ],
  nhoNhanh:[['Khoảng giá trị','Từ 0 đến 1'],['Công thức','Thuận lợi : có thể'],['Mẫu số','Tổng tất cả kết quả'],['Điều kiện','Các kết quả đồng khả năng']],
  dang:[
    {t:'Đếm kết quả thuận lợi',ids:['m7-8-fav','t7-8-count'],
     nhan:'Thẻ đánh số, hỏi có bao nhiêu kết quả thuận lợi.',
     cach:['Liệt kê các số thỏa mãn mọi điều kiện.','Xem “lớn hơn” hay “không nhỏ hơn” để lấy hay bỏ số đầu mút.'],
     vd:{de:'Thẻ từ 1 đến 30. Đếm kết quả thuận lợi cho “số lớn hơn 10 và chia hết cho 5”.',giai:['Các số: 15; 20; 25; 30.','Có 4 kết quả.']},
     sai:'Tính cả số 10.'},
    {t:'Tính xác suất',ids:['m7-8-prob','m7-8-probnum','m7-8-dice','m7-8-wheel','m7-8-probdef','t7-8-prob','t7-8-prime','ds7-8-box','ds7r-30-card'],
     nhan:'Lấy bi, rút thẻ, gieo xúc xắc, quay đĩa.',
     cach:['Đếm tất cả kết quả có thể.','Đếm kết quả thuận lợi.','Lập tỉ số, rút gọn; đề yêu cầu số thập phân thì chia ra.'],
     vd:{de:'Hộp có 6 bi đỏ, 9 bi xanh, 5 bi vàng. Tính xác suất lấy được bi <b>không</b> vàng.',giai:['Có 20 kết quả đồng khả năng.','Không vàng: $6 + 9 = 15$.','Xác suất: $[15|20] = [3|4]$.']},
     sai:'Coi 1 là số nguyên tố khi đếm.'},
    {t:'Tìm số lượng khi biết xác suất',ids:['t7-8-find','t7-8-more'],
     nhan:'Cho xác suất, hỏi có bao nhiêu bi hoặc cần thêm bao nhiêu.',
     cach:['Gọi số cần tìm là $x$, viết tổng theo $x$.','Lập tỉ lệ thức: thuận lợi trên tổng bằng xác suất đã cho.','Nhân chéo để tìm $x$, thử lại.'],
     vd:{de:'Hộp có 4 bi đỏ và một số bi xanh. Xác suất lấy được bi đỏ là $[2|7]$. Có bao nhiêu bi xanh?',giai:['Gọi số bi xanh là $x$: $[4|4 + x] = [2|7]$.','$2(4 + x) = 28$ nên $4 + x = 14$, $x = 10$.']},
     sai:'Thêm bi đỏ mà quên tổng số bi cũng tăng.'},
  ],
  giai:{'m7-8-fav':['*'],'t7-8-count':['*'],'m7-8-prob':['*'],'m7-8-probnum':['*'],'m7-8-dice':['*'],'m7-8-wheel':['*'],'t7-8-prob':['*'],'t7-8-prime':['*'],'t7-8-find':['*'],'t7-8-more':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
