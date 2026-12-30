/* Bài học: Toán 6, Bài 24. So sánh phân số. Hỗn số dương. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:24,ch:6,
  moTa:'Quy đồng mẫu, so sánh phân số cùng mẫu và khác mẫu, đổi phân số sang hỗn số và ngược lại; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Quy đồng được mẫu nhiều phân số.','So sánh được hai phân số.','Đổi được giữa hỗn số dương và phân số.'],
  lyThuyet:[
    {t:'Quy đồng mẫu nhiều phân số',
     h:`<ol><li>Viết các phân số có mẫu dương.</li><li>Mẫu chung: BCNN của các mẫu.</li><li>Thừa số phụ: mẫu chung chia cho từng mẫu.</li><li>Nhân cả tử và mẫu với thừa số phụ.</li></ol>
        <p>$[3|4]$ và $[-5|6]$: mẫu chung 12. $[3|4] = [9|12]$; $[-5|6] = [-10|12]$.</p>`,
     hoi:{q:'Quy đồng $[2|9]$ và $[1|6]$, mẫu chung nhỏ nhất là',o:['54','15','18','3'],d:2,g:'BCNN(9, 6) = 18.'}},
    {t:'So sánh phân số',
     h:`<ul><li><b>Cùng mẫu dương</b>: tử lớn hơn thì phân số lớn hơn.</li><li><b>Khác mẫu</b>: quy đồng về cùng mẫu dương rồi so sánh tử.</li></ul>
        <p>$[-9|10]$ và $[-6|10]$: $-9 < -6$ nên $[-9|10] < [-6|10]$.</p>
        <p>Mẹo: phân số âm < 0 < phân số dương; phân số dương có tử lớn hơn mẫu thì lớn hơn 1.</p>`,
     saiHay:'So sánh tử khi mẫu còn khác nhau: $[5|12] > [4|5]$ vì $5 > 4$. Quy đồng: $[25|60] < [48|60]$.',
     hoi:{q:'Khẳng định nào đúng?',o:['$[-1|2] < [-3|4]$','$[2|3] < [3|5]$','$[-3|4] < [-1|2]$','$[7|6] < 1$'],d:2,g:'$[-1|2] = [-2|4]$ và $-3 < -2$.'}},
    {t:'Hỗn số dương',
     h:`<p>Phân số dương lớn hơn 1 viết được thành <b>hỗn số</b>: $[25|8]$, chia $25 : 8$ được 3 dư 1 nên $[25|8] = 3[1|8]$.</p>
        <p>Ngược lại: $4[1|7] = [4*7 + 1|7] = [29|7]$.</p><p>Phần phân số của hỗn số luôn <b>nhỏ hơn 1</b>.</p>`,
     saiHay:'$4[1|7] = [4*1|7] = [4|7]$. Hỗn số là <b>tổng</b> $4 + [1|7]$, không phải tích.',
     hoi:{q:'$[17|5]$ viết thành hỗn số là',o:['$2[7|5]$','$3[2|5]$','$5[2|3]$','$3[5|2]$'],d:1,g:'$17 = 5*3 + 2$.'}},
  ],
  nhoNhanh:[['Quy đồng','Mẫu chung là BCNN'],['So sánh','Cùng mẫu dương, so tử'],['Ra hỗn số','Thương và số dư'],['Ra phân số','Nguyên · mẫu + tử']],
  dang:[
    {t:'So sánh phân số',ids:['k6-24-cmp','k6-24-same','m6g-24-lcm','m6g-24-sport','m6g-24-mass','ds6-24-cmp','ds6g-24-qd','ds6m-24-cmp'],
     nhan:'Hỏi phân số lớn nhất, nhỏ nhất, môn được thích nhất, khối lượng nào lớn hơn.',
     cach:['So với 0 và với 1 trước để loại nhanh.','Quy đồng các phân số còn lại về cùng mẫu dương.','So sánh tử.'],
     vd:{de:'Sắp xếp theo thứ tự tăng dần: $[2|3]$; $[-1|4]$; $[5|8]$.',giai:['$[-1|4] < 0$ nên nhỏ nhất.','$[2|3] = [16|24]$; $[5|8] = [15|24]$.','Thứ tự: $[-1|4]$; $[5|8]$; $[2|3]$.']},
     sai:'Để mẫu âm mà so sánh tử.'},
    {t:'Hỗn số và phân số',ids:['k6-24-mixed','t6g-24-mix','t6m-24-mixsum'],
     nhan:'Đổi hỗn số ra phân số hoặc ngược lại.',
     cach:['Ra phân số: phần nguyên nhân mẫu cộng tử, giữ mẫu.','Ra hỗn số: chia tử cho mẫu, thương là phần nguyên, số dư là tử mới.'],
     vd:{de:'Đổi $2[5|6]$ ra phân số và $[31|4]$ ra hỗn số.',giai:['$2[5|6] = [2*6 + 5|6] = [17|6]$.','$31 = 4*7 + 3$ nên $[31|4] = 7[3|4]$.']},
     sai:'Đổi cả mẫu khi chuyển sang phân số.'},
    {t:'Đếm phân số, số nguyên ở giữa',ids:['t6g-24-between','t6m-24-between'],
     nhan:'Hỏi có bao nhiêu phân số mẫu cho trước, hoặc số nguyên nằm giữa hai phân số.',
     cach:['Đếm phân số: quy đồng hai đầu về mẫu đã cho rồi đếm tử.','Đếm số nguyên: đổi hai đầu ra số thập phân hoặc hỗn số.','Dấu < thì không lấy hai đầu.'],
     vd:{de:'Có bao nhiêu phân số mẫu 20 lớn hơn $[1|4]$ và nhỏ hơn $[1|2]$?',giai:['$[1|4] = [5|20]$; $[1|2] = [10|20]$.','Tử nhận 6; 7; 8; 9.','Có 4 phân số.']},
     sai:'Đếm cả hai đầu mút.'},
  ],
  giai:{'k6-24-same':['*','=>'],'m6g-24-lcm':['Mẫu chung nhỏ nhất là BCNN của các mẫu.','*'],'m6g-24-sport':['*','=>'],'m6g-24-mass':['*','=>'],'k6-24-mixed':['*'],'t6g-24-mix':['*','Vậy tử số cần tìm là tử của phân số vừa viết.'],'t6m-24-mixsum':['*'],'t6g-24-between':['*'],'t6m-24-between':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
