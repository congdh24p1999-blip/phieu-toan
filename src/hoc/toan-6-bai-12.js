/* Bài học: Toán 6, Bài 12. Bội chung. Bội chung nhỏ nhất. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:12,ch:2,sim:'boichung',
  moTa:'Bội chung, bội chung nhỏ nhất, quy đồng mẫu các phân số, bài toán gặp lại sau bao lâu; có mô phỏng và câu tự luyện chấm ngay.',
  mucTieu:['Tìm được bội chung và BCNN.','Quy đồng được mẫu các phân số.','Nhận ra bài toán thực tế cần dùng BCNN.'],
  lyThuyet:[
    {t:'Bội chung và bội chung nhỏ nhất',
     h:`<p><b>Bội chung</b> của hai hay nhiều số là bội của <b>tất cả</b> các số đó. <b>BCNN</b> là số nhỏ nhất <b>khác 0</b> trong các bội chung.</p>
        <p>B(6) = {0; 6; 12; 18; 24; …}; B(8) = {0; 8; 16; 24; …}. BCNN(6, 8) = 24.</p>
        <p>Các bội chung chính là các <b>bội của BCNN</b>: BC(6, 8) = {0; 24; 48; 72; …}.</p>`,
     saiHay:'Cho BCNN bằng 0. Số 0 là bội chung nhưng BCNN phải khác 0.',
     hoi:{q:'BCNN(4, 12) bằng',o:['48','4','12','24'],d:2,g:'$12 ⋮ 4$ nên BCNN chính là số lớn, 12.'}},
    {t:'Tìm BCNN bằng phân tích ra thừa số nguyên tố',
     h:`<ol><li>Phân tích mỗi số ra thừa số nguyên tố.</li><li>Chọn các thừa số nguyên tố <b>chung và riêng</b>.</li><li>Lập tích, mỗi thừa số lấy <b>số mũ lớn nhất</b>.</li></ol>
        <p>$18 = 2*3^2$; $24 = 2^3*3$. BCNN(18, 24) = $2^3*3^2 = 72$.</p>
        <p>Hai số có ƯCLN bằng 1 thì BCNN bằng tích của chúng. Luôn có ƯCLN($a$, $b$) · BCNN($a$, $b$) = $a*b$.</p>`,
     hoi:{q:'BCNN của $2^2*3$ và $2*3*5$ là',o:['$2*3$','$2^3*3^2*5$','$2^2*3$','$2^2*3*5$'],d:3,g:'Lấy cả thừa số riêng 5, mỗi thừa số lấy số mũ lớn nhất.'}},
    {t:'Quy đồng mẫu các phân số',
     h:`<p>Chọn mẫu chung là <b>BCNN</b> của các mẫu, tìm thừa số phụ rồi nhân cả tử và mẫu.</p>
        <p>$[5|12]$ và $[7|18]$: BCNN(12, 18) = 36. $[5|12] = [15|36]$; $[7|18] = [14|36]$.</p>`,
     hoi:{q:'Mẫu chung nhỏ nhất của $[1|6]$ và $[3|10]$ là',o:['60','30','16','2'],d:1,g:'BCNN(6, 10) = 30.'}},
  ],
  nhoNhanh:[['BCNN','Thừa số chung và riêng, số mũ lớn nhất'],['Bội chung','Là bội của BCNN'],['Mẫu chung','BCNN của các mẫu'],['Gặp lại lần đầu','Dùng BCNN']],
  dang:[
    {t:'Tìm BCNN, bội chung',ids:['k6-12-lcm','k6-12-bc','m6r-12-bc','m6r-12-lcm3','t6-12-lcm','ds6-11-gcd','ds6-12-lcm'],
     nhan:'Hỏi BCNN, số nào là bội chung, tập hợp bội chung nhỏ hơn một số.',
     cach:['Kiểm tra nhanh: số lớn có là bội của số nhỏ không?','Nếu không, phân tích, lấy thừa số chung và riêng với số mũ lớn nhất.','Bội chung nhỏ hơn một số: nhân BCNN với 0; 1; 2; …'],
     vd:{de:'Tìm các bội chung nhỏ hơn 200 của 12 và 15.',giai:['$12 = 2^2*3$; $15 = 3*5$.','BCNN(12, 15) = $2^2*3*5 = 60$.','Các bội chung nhỏ hơn 200: 0; 60; 120; 180.']},
     sai:'Lấy $12*15 = 180$ làm BCNN. 12 và 15 còn có ước chung là 3.'},
    {t:'Bài toán gặp lại, xếp hàng vừa đủ',ids:['t6-12-real','ds6-12-real'],
     nhan:'Hai việc lặp lại đều đặn, hỏi sau bao lâu <b>cùng lúc</b>; xếp hàng 4, hàng 9 đều vừa đủ.',
     cach:['Số cần tìm chia hết cho tất cả các số đã cho nên là bội chung.','Hỏi ít nhất, lần gần nhất: lấy BCNN.','Có khoảng cho trước: chọn bội của BCNN nằm trong khoảng.'],
     vd:{de:'Số học sinh khối 6 khi xếp hàng 12 hoặc hàng 15 đều vừa đủ, trong khoảng từ 220 đến 280. Tính số học sinh.',giai:['Số học sinh là bội chung của 12 và 15.','BCNN(12, 15) = 60; các bội chung: 60; 120; 180; 240; 300; …','Trong khoảng từ 220 đến 280 có 240 học sinh.']},
     sai:'Dùng ƯCLN. Số học sinh lớn hơn số người mỗi hàng nên phải là bội.'},
    {t:'Chia cho nhiều số cùng dư',ids:['t6n4-12-lcm'],
     nhan:'Một số chia cho $a$, $b$, $c$ có cùng số dư, hoặc đều thiếu một lượng như nhau.',
     cach:['Cùng dư $r$: số đó trừ $r$ là bội chung.','Số dư kém số chia cùng một lượng $k$: số đó cộng $k$ là bội chung.','Tính BCNN rồi chọn số thoả mãn điều kiện.'],
     vd:{de:'Tìm số tự nhiên nhỏ nhất có ba chữ số chia cho 4, 5, 6 đều dư 1.',giai:['Gọi số đó là $x$ thì $x - 1$ là bội chung của 4, 5, 6.','BCNN(4, 5, 6) = 60 nên $x - 1$ là 60; 120; …','$x = 121$.']},
     sai:'Trả lời 120, quên cộng lại số dư.'},
  ],
  giai:{'k6-12-lcm':['*'],'k6-12-bc':['*','=>'],'m6r-12-bc':['*','=>'],'m6r-12-lcm3':['*'],'t6-12-lcm':['*'],'t6-12-real':['Số phút phải chia hết cho cả hai khoảng thời gian, và nhỏ nhất.','*'],'t6n4-12-lcm':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
