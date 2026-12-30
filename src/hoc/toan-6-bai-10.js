/* Bài học: Toán 6, Bài 10. Số nguyên tố. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:10,ch:2,
  moTa:'Số nguyên tố, hợp số, phân tích một số ra thừa số nguyên tố, đếm số ước; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Phân biệt được số nguyên tố và hợp số.','Phân tích được một số ra thừa số nguyên tố.','Đếm được số ước của một số.'],
  lyThuyet:[
    {t:'Số nguyên tố và hợp số',
     h:`<ul><li><b>Số nguyên tố</b>: số tự nhiên lớn hơn 1, <b>chỉ có hai ước</b> là 1 và chính nó.</li><li><b>Hợp số</b>: số tự nhiên lớn hơn 1, có <b>nhiều hơn hai ước</b>.</li></ul>
        <p>Số 0 và số 1 không là số nguyên tố, cũng không là hợp số. Số 2 là số nguyên tố <b>chẵn duy nhất</b>.</p>
        <p>Các số nguyên tố nhỏ hơn 30: 2; 3; 5; 7; 11; 13; 17; 19; 23; 29.</p>`,
     saiHay:'Cho 1 là số nguyên tố, hoặc cho mọi số lẻ là số nguyên tố. Số 9 là số lẻ nhưng $9 = 3*3$.',
     hoi:{q:'Số nào là số nguyên tố?',o:['51','1','27','31'],d:3,g:'$51 = 3*17$, $27 = 3*9$, số 1 chỉ có một ước. Số 31 chỉ có ước 1 và 31.'}},
    {t:'Kiểm tra một số có phải số nguyên tố',
     h:`<p>Chia số đó lần lượt cho 2; 3; 5; 7; 11; … Dừng khi <b>bình phương</b> của số chia lớn hơn số đang xét.</p>
        <p>Số 97: không chia hết cho 2; 3; 5; 7. Vì $11^2 = 121 > 97$ nên dừng, 97 là số nguyên tố.</p>`,
     hoi:{q:'Để biết 91 có phải số nguyên tố, chia thử đến số nào thì biết ngay?',o:['3','5','7','11'],d:2,g:'$91 = 7*13$ nên 91 là hợp số.'}},
    {t:'Phân tích ra thừa số nguyên tố',
     h:`<p>Là viết số đó thành <b>tích các thừa số nguyên tố</b>. Làm theo cột: chia cho ước nguyên tố nhỏ nhất, đến khi thương bằng 1.</p>
        ${bang(['Số bị chia','60','30','15','5'],[['Ước nguyên tố','2','2','3','5']])}
        <p>$60 = 2*2*3*5 = 2^2*3*5$. Kết quả chỉ có một, dù bắt đầu chia từ số nào.</p>`,
     saiHay:'Dừng lại ở $60 = 4*15$. Số 4 và 15 chưa phải số nguyên tố.',
     hoi:{q:'$72$ phân tích ra thừa số nguyên tố là',o:['$8*9$','$2^3*3^2$','$2^2*3^3$','$2^3*9$'],d:1,g:'$72 = 8*9 = 2^3*3^2$; hai cách viết còn chứa 8 hoặc 9 chưa xong.'}},
    {t:'Đếm số ước',
     h:`<p>Nếu $n = p^x*q^y$ ($p$, $q$ là hai số nguyên tố khác nhau) thì $n$ có $(x + 1)*(y + 1)$ ước.</p><p>$72 = 2^3*3^2$ có $(3 + 1)*(2 + 1) = 12$ ước.</p>`,
     hoi:{q:'Số $5^4$ có bao nhiêu ước?',o:['4','5','20','2'],d:1,g:'Các ước: $1$; $5$; $5^2$; $5^3$; $5^4$, gồm $4 + 1 = 5$ ước.'}},
  ],
  nhoNhanh:[['Số nguyên tố','Đúng hai ước'],['Số 0, số 1','Không là số nguyên tố, không là hợp số'],['Phân tích','Mọi thừa số đều là số nguyên tố'],['Số ước','Cộng 1 vào mỗi số mũ rồi nhân']],
  dang:[
    {t:'Nhận biết số nguyên tố, hợp số',ids:['k6-10-prime','k6x-10-count','m6f-10-check','t6m-10-sum','ds6-10-prime','ds6f-10-claim'],
     nhan:'Hỏi số nào là số nguyên tố, có bao nhiêu số nguyên tố nhỏ hơn…',
     cach:['Loại số 0, 1 và các số chẵn lớn hơn 2.','Loại số tận cùng 5 (trừ 5), số có tổng các chữ số chia hết cho 3 (trừ 3).','Số còn lại chia thử cho 7; 11; 13; …'],
     vd:{de:'Trong các số 57; 59; 119; 133, số nào là số nguyên tố?',giai:['57 có tổng chữ số 12 nên chia hết cho 3.','$119 = 7*17$, $133 = 7*19$.','59 không chia hết cho 2; 3; 5; 7 và $11^2 > 59$ nên là số nguyên tố.']},
     sai:'Chỉ thử với 2, 3, 5 rồi kết luận 119 là số nguyên tố.'},
    {t:'Phân tích ra thừa số nguyên tố',ids:['k6-10-fact','m6f-10-fix','t6f-10-small'],
     nhan:'Yêu cầu phân tích; hoặc tìm ước nguyên tố nhỏ nhất, lớn nhất.',
     cach:['Chia lần lượt cho 2; 3; 5; 7; … đến khi thương là 1.','Gộp thừa số bằng nhau thành luỹ thừa.','Nhân lại để kiểm tra.'],
     vd:{de:'Phân tích 504 ra thừa số nguyên tố.',giai:['$504 : 2 = 252$; $252 : 2 = 126$; $126 : 2 = 63$.','$63 : 3 = 21$; $21 : 3 = 7$; $7 : 7 = 1$.','$504 = 2^3*3^2*7$.']},
     sai:'Để sót hợp số trong tích, ví dụ $2^3*63$.'},
    {t:'Số ước và bài toán xếp hàng',ids:['k6nc-10-ndiv','t6-10-ndiv','t6f-10-rows'],
     nhan:'Hỏi số ước, số ước nguyên tố, số cách xếp thành các hàng đều nhau.',
     cach:['Phân tích ra thừa số nguyên tố.','Số ước nguyên tố: đếm các số nguyên tố khác nhau.','Số ước: cộng 1 vào mỗi số mũ rồi nhân.','Xếp hàng: bỏ các ước trái điều kiện.'],
     vd:{de:'Xếp 28 bạn thành các hàng đều nhau, nhiều hơn 1 hàng và mỗi hàng nhiều hơn 1 bạn. Có mấy cách?',giai:['$28 = 2^2*7$ có $(2 + 1)*(1 + 1) = 6$ ước.','Bỏ ước 1 và 28.','Có 4 cách: 2; 4; 7; 14 hàng.']},
     sai:'Nhầm “số ước” với “số ước nguyên tố”: 28 có 6 ước nhưng chỉ có 2 ước nguyên tố.'},
  ],
  giai:{'k6-10-prime':['*'],'k6x-10-count':['*'],'m6f-10-check':['*'],'t6m-10-sum':['*'],'k6-10-fact':['Chia lần lượt cho các số nguyên tố 2; 3; 5; 7; … đến khi thương bằng 1.','*'],'m6f-10-fix':['Chia lần lượt cho các số nguyên tố đến khi thương bằng 1.','*'],'t6f-10-small':['*'],'k6nc-10-ndiv':['*'],'t6f-10-rows':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
