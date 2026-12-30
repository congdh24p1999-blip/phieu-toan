/* Bài học: Toán 6, Bài 6. Luỹ thừa với số mũ tự nhiên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:6,ch:1,
  moTa:'Luỹ thừa với số mũ tự nhiên, nhân và chia hai luỹ thừa cùng cơ số, luỹ thừa của 10; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Tính được giá trị một luỹ thừa.','Nhân, chia được hai luỹ thừa cùng cơ số.','Viết được số thành tổng dùng luỹ thừa của 10.'],
  lyThuyet:[
    {t:'Luỹ thừa là gì',
     h:`<p>$a^n$ là tích của $n$ thừa số $a$ ($n$ khác 0). $a$ là <b>cơ số</b>, $n$ là <b>số mũ</b>.</p><p>$2^5 = 2*2*2*2*2 = 32$.</p>
        <p>$a^2$ đọc là $a$ bình phương, $a^3$ đọc là $a$ lập phương. Quy ước $a^1 = a$ và $a^0 = 1$ (với $a ≠ 0$).</p>`,
     saiHay:'$2^5 = 2*5 = 10$. Số mũ cho biết <b>số thừa số</b>, không phải số để nhân.',
     hoi:{q:'$4^3$ bằng',o:['12','81','64','43'],d:2,g:'$4*4*4 = 64$.'}},
    {t:'Những luỹ thừa nên thuộc',
     h:`${bang(['$2^n$','$2^2 = 4$','$2^3 = 8$','$2^4 = 16$'],[['','$2^5 = 32$','$2^6 = 64$','$2^(10) = 1 024$'],['$3^n$','$3^2 = 9$','$3^3 = 27$','$3^4 = 81$'],['$5^n$','$5^2 = 25$','$5^3 = 125$','$5^4 = 625$']])}
        <p>Số chính phương là bình phương của một số tự nhiên: 0; 1; 4; 9; 16; 25; 36; 49; 64; 81; 100; 121; 144…</p>`,
     hoi:{q:'Số 81 <b>không</b> bằng luỹ thừa nào?',o:['$9^2$','$3^4$','$81^1$','$27^3$'],d:3,g:'$27^3$ là ba thừa số 27, lớn hơn 81 rất nhiều.'}},
    {t:'Nhân, chia hai luỹ thừa cùng cơ số',
     h:`<ul><li>Nhân: giữ cơ số, <b>cộng</b> số mũ. $a^m*a^n = a^(m + n)$.</li><li>Chia: giữ cơ số, <b>trừ</b> số mũ. $a^m : a^n = a^(m - n)$ với $a ≠ 0$, $m ≥ n$.</li></ul>
        <p>$5^3*5^4 = 5^7$; $7^9 : 7^6 = 7^3$.</p>`,
     saiHay:'Nhân số mũ: $5^3*5^4 = 5^(12)$. Hoặc nhân cả cơ số: $25^7$. Cả hai đều sai.',
     hoi:{q:'$3^8 : 3^2$ bằng',o:['$3^4$','$3^6$','$1^6$','$3^(10)$'],d:1,g:'Giữ cơ số 3, số mũ $8 - 2 = 6$.'}},
    {t:'Luỹ thừa của 10',
     h:`<p>$10^n$ là số 1 theo sau bởi $n$ chữ số 0: $10^3 = 1 000$; $10^6 = 1 000 000$.</p>
        <p>Viết số thành tổng: $4 702 = 4*10^3 + 7*10^2 + 2$.</p>`,
     hoi:{q:'Số 100 000 bằng',o:['$10^6$','$10^4$','$100^5$','$10^5$'],d:3,g:'Có 5 chữ số 0 sau chữ số 1.'}},
  ],
  nhoNhanh:[['$a^n$','Tích của $n$ thừa số $a$'],['Nhân cùng cơ số','Cộng số mũ'],['Chia cùng cơ số','Trừ số mũ'],['$a^0$','Bằng 1 khi $a ≠ 0$']],
  dang:[
    {t:'Tính và viết luỹ thừa',ids:['k6-6-val','m6f-6-write','m6f-6-ten','m6f-6-expand'],
     nhan:'Hỏi giá trị, viết tích thành luỹ thừa, viết số theo luỹ thừa của 10.',
     cach:['Đếm số thừa số bằng nhau để có số mũ.','Tính giá trị thì nhân lần lượt.','Theo luỹ thừa của 10: hàng nghìn ứng với $10^3$, trăm với $10^2$, chục với $10^1$.'],
     vd:{de:'Viết $6*6*6*6$ thành luỹ thừa. Viết 50 308 thành tổng dùng luỹ thừa của 10.',giai:['Có 4 thừa số 6 nên bằng $6^4$.','$50 308 = 5*10^4 + 3*10^2 + 8$.']},
     sai:'Quên bỏ các hàng có chữ số 0 và ghi nhầm số mũ.'},
    {t:'Nhân, chia hai luỹ thừa cùng cơ số',ids:['k6-6-rule','t6f-6-two','m6f-6-sun','ds6-6-pow','ds6f-6-rule'],
     nhan:'Hai luỹ thừa có cùng cơ số, dấu nhân hoặc chia ở giữa.',
     cach:['Kiểm tra cùng cơ số chưa.','Nhân thì cộng số mũ, chia thì trừ số mũ.','Kết quả yêu cầu “dưới dạng luỹ thừa” thì để nguyên, không tính ra số.'],
     vd:{de:'Viết $2^3*2^5 : 2^4$ dưới dạng một luỹ thừa.',giai:['$2^3*2^5 = 2^8$.','$2^8 : 2^4 = 2^4$.']},
     sai:'$2^3 + 2^5 = 2^8$. Quy tắc cộng số mũ chỉ dùng cho phép <b>nhân</b>.'},
    {t:'Tìm $x$ trong luỹ thừa, so sánh',ids:['t6-6-x','k6nc-6-pow','ds6-6-cmp'],
     nhan:'$x$ nằm ở cơ số hoặc ở số mũ.',
     cach:['Viết hai vế thành hai luỹ thừa cùng cơ số (hoặc cùng số mũ).','Cùng cơ số thì cho hai số mũ bằng nhau, và ngược lại.','Có $2^(x + 1)$ thì tách $2^x*2$.'],
     vd:{de:'Tìm $x$, biết $3^(x) = 81$ và $x^3 = 125$.',giai:['$81 = 3^4$ nên $x = 4$ ở câu đầu.','$125 = 5^3$ nên $x = 5$ ở câu sau.']},
     sai:'Lấy $81 : 3 = 27$ rồi trả lời 27.'},
    {t:'Tổng các số lẻ liên tiếp',ids:['t6f-6-odd'],
     nhan:'Tổng $1 + 3 + 5 + …$ bắt đầu từ 1.',
     cach:['Đếm có bao nhiêu số lẻ: (số cuối + 1) : 2.','Tổng của $n$ số lẻ đầu tiên bằng $n^2$.'],
     vd:{de:'Tính $1 + 3 + 5 + … + 19$.',giai:['Số số hạng: $(19 + 1) : 2 = 10$.','Tổng bằng $10^2 = 100$.']},
     sai:'Lấy số cuối bình phương.'},
  ],
  giai:{'k6-6-val':['*'],'m6f-6-write':['*'],'m6f-6-ten':['*'],'m6f-6-expand':['Viết từng chữ số khác 0 nhân với giá trị của hàng.','*'],'k6-6-rule':['*'],'t6f-6-two':['Dùng quy tắc nhân, chia hai luỹ thừa cùng cơ số.','*'],'m6f-6-sun':['*','=>'],'t6-6-x':['*'],'k6nc-6-pow':['*'],'t6f-6-odd':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
