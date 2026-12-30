/* Bài học: Toán 8, Bài 1. Đơn thức. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:1,ch:1,
  moTa:'Đơn thức, đơn thức thu gọn, hệ số, bậc, đơn thức đồng dạng; cách thu gọn, cộng trừ và tính giá trị, có câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra đơn thức, chỉ được hệ số, phần biến và bậc.','Thu gọn được đơn thức.','Cộng, trừ được các đơn thức đồng dạng.'],
  lyThuyet:[
    {t:'Đơn thức là gì',
     h:`<p><b>Đơn thức</b> là biểu thức chỉ gồm <b>một số</b>, hoặc <b>một biến</b>, hoặc <b>tích giữa các số và các biến</b>.</p>
        ${bang(['Là đơn thức','Không là đơn thức'],[['$5$; &nbsp; $x$','$x + 1$ (có phép cộng)'],['$-3x^2y$','$2x - y$ (có phép trừ)'],['$[2|3]xy^3$','$[2|x]$ (chia cho biến)']])}`,
     saiHay:'Thấy phân số là loại ngay. $[2|3]x$ vẫn là đơn thức vì mẫu là số; chỉ khi biến nằm ở mẫu mới không phải.',
     hoi:{q:'Biểu thức nào là đơn thức?',o:['$x - 2y$','$-[1|2]xy^2$','$[3|y]$','$x^2 + 1$'],d:1,g:'$-[1|2]xy^2$ là tích của số $-[1|2]$ với các biến. Các biểu thức kia có phép cộng, trừ hoặc chia cho biến.'}},
    {t:'Đơn thức thu gọn, hệ số và bậc',
     h:`<p><b>Đơn thức thu gọn</b> chỉ có một số nhân với các biến, mỗi biến viết một lần dưới dạng luỹ thừa. Ví dụ $2x*3x^2y$ chưa thu gọn, $6x^3y$ là đã thu gọn.</p>
        <p>Trong $-7x^3y^2$:</p><ul><li><b>Hệ số</b> là phần số: $-7$.</li><li><b>Phần biến</b> là $x^3y^2$.</li><li><b>Bậc</b> là tổng số mũ của các biến: $3 + 2 = 5$.</li></ul>
        <p>Số khác 0 là đơn thức bậc 0. Số 0 cũng là đơn thức nhưng <b>không có bậc</b>.</p>`,
     saiHay:'Tính bậc mà quên biến không ghi số mũ. $xy^2$ có bậc $1 + 2 = 3$, không phải 2.',
     hoi:{q:'Đơn thức $4x^2yz$ có bậc là',o:['2','3','4','8'],d:2,g:'Số mũ của $x$, $y$, $z$ lần lượt là 2, 1, 1. Bậc là $2 + 1 + 1 = 4$.'}},
    {t:'Thu gọn đơn thức',
     h:`<ol><li>Nhân các số với nhau, để ý dấu.</li><li>Gom các luỹ thừa của cùng một biến: giữ nguyên biến, <b>cộng số mũ</b>.</li></ol>
        <p>Ví dụ $(-2x^2y)*5xy^3 = (-2*5)*(x^2*x)*(y*y^3) = -10x^3y^4$.</p>`,
     saiHay:'Nhân số mũ thay vì cộng. $x^2*x^3 = x^5$, còn $(x^2)^3$ mới là $x^6$.',
     hoi:{q:'Thu gọn $3xy^2*(-2x^2y)$ được',o:['$-6x^3y^3$','$-6x^2y^2$','$x^3y^3$','$6x^3y^3$'],d:0,g:'$3*(-2) = -6$; $x*x^2 = x^3$; $y^2*y = y^3$.'}},
    {t:'Đơn thức đồng dạng, cộng và trừ',
     h:`<p>Hai đơn thức <b>đồng dạng</b> khi có hệ số khác 0 và <b>cùng phần biến</b>. $3x^2y$ và $-5x^2y$ đồng dạng; $3x^2y$ và $3xy^2$ thì không.</p>
        <p>Cộng, trừ các đơn thức đồng dạng: <b>cộng, trừ hệ số, giữ nguyên phần biến</b>.</p>
        <p>Ví dụ $3x^2y - 5x^2y + x^2y = (3 - 5 + 1)x^2y = -x^2y$.</p>`,
     saiHay:'Cộng luôn số mũ: $2x^2 + 3x^2 = 5x^4$ là sai, phải là $5x^2$.',
     hoi:{q:'$7xy^2 - 9xy^2$ bằng',o:['$-2$','$-2xy^2$','$2xy^2$','$-2x^2y^4$'],d:1,g:'$7 - 9 = -2$, phần biến $xy^2$ giữ nguyên.'}},
  ],
  nhoNhanh:[['Đơn thức','Chỉ có phép nhân và luỹ thừa của biến'],['Bậc','Tổng số mũ của các biến'],['Nhân đơn thức','Nhân hệ số, cộng số mũ'],['Đồng dạng','Cùng phần biến, hệ số khác 0'],['Cộng, trừ','Cộng, trừ hệ số, giữ phần biến']],
  dang:[
    {t:'Nhận ra đơn thức, hệ số, bậc',ids:['m8m-1-isMono','c1-coef','m8m-1-deg'],
     nhan:'Hỏi biểu thức nào là đơn thức, hoặc hỏi hệ số, bậc.',
     cach:['Tìm phép cộng, phép trừ, phép chia cho biến. Có một trong ba thì không phải đơn thức.','Hệ số là phần số đứng trước, lấy cả dấu.','Bậc: cộng số mũ của tất cả các biến, biến không ghi số mũ tính là 1.'],
     vd:{de:'Tìm hệ số và bậc của đơn thức $-[3|4]xy^3z^2$.',giai:['Hệ số là $-[3|4]$.','Số mũ của $x$, $y$, $z$ lần lượt là 1, 3, 2.','Bậc là $1 + 3 + 2 = 6$.']},
     sai:'Bỏ sót dấu trừ của hệ số.'},
    {t:'Thu gọn đơn thức',ids:['m8m-1-collapse','t8x-1-deg','ds8m-1-mono'],
     nhan:'Đơn thức có nhiều số hoặc một biến xuất hiện nhiều lần.',
     cach:['Xác định dấu của tích, rồi nhân các số.','Gom từng biến, cộng số mũ.','Thu gọn xong mới đọc hệ số và bậc.'],
     vd:{de:'Thu gọn đơn thức $A = [1|2]x^3y*(-6xy^2)*x$ rồi tìm bậc của $A$.',giai:['Nhân các số: $[1|2]*(-6) = -3$.','Gom biến: $x^3*x*x = x^5$ và $y*y^2 = y^3$.','$A = -3x^5y^3$, bậc $5 + 3 = 8$.']},
     sai:'Đọc hệ số khi chưa thu gọn.'},
    {t:'Đơn thức đồng dạng, cộng và trừ',ids:['c1-like','m8x-1-like','m8m-1-sumlike','ds8r-1-like'],
     nhan:'Hỏi đơn thức nào đồng dạng, hoặc cho tổng các đơn thức có cùng phần biến.',
     cach:['Thu gọn từng đơn thức nếu cần.','So phần biến: phải giống cả biến lẫn số mũ của từng biến.','Cộng, trừ hệ số; nhớ $xy^2$ có hệ số 1.'],
     vd:{de:'Tính $4x^2y^3 - x^2y^3 + [1|2]x^2y^3$.',giai:['Cả ba đơn thức đều có phần biến $x^2y^3$.','Cộng hệ số: $4 - 1 + [1|2] = [7|2]$.','Kết quả là $[7|2]x^2y^3$.']},
     sai:'Coi $-xy^2$ có hệ số 0. Hệ số của nó là $-1$.'},
    {t:'Tính giá trị, bài thực tế',ids:['t8m-1-val','t8m-1-sum','t8m-1-box'],
     nhan:'Cho giá trị của biến, hoặc yêu cầu viết đơn thức biểu thị diện tích, thể tích.',
     cach:['Thu gọn trước khi thay số.','Thay số âm thì đặt trong ngoặc.','Tính luỹ thừa trước, nhân sau.'],
     vd:{de:'Tính giá trị của $B = 2xy^2 + 3xy^2$ tại $x = -2$, $y = 3$.',giai:['Thu gọn: $B = 5xy^2$.','Thay số: $B = 5*(-2)*3^2 = 5*(-2)*9$.','$B = -90$.']},
     sai:'Tính $5*(-2)*3$ rồi mới bình phương. Số mũ 2 chỉ thuộc về $y$.'},
  ],
  giai:{
    'm8m-1-isMono':['Xem từng biểu thức có phép cộng, phép trừ hay phép chia cho biến không.','*','=>'],'c1-coef':['*'],'m8m-1-deg':['*'],'m8m-1-collapse':['*'],
    't8x-1-deg':['Nhân các hệ số, rồi cộng số mũ của cùng một biến.','*'],'c1-like':['*','Tìm đơn thức có đúng phần biến đó, hệ số có thể khác.','=>'],'m8x-1-like':['*','Hệ số có thể khác nhau, chỉ cần so phần biến.','=>'],'m8m-1-sumlike':['*'],
    't8m-1-val':['*'],'t8m-1-sum':['Các đơn thức đồng dạng nên cộng hệ số trước rồi mới thay số.','*'],'t8m-1-box':['Thể tích hình hộp chữ nhật bằng dài nhân rộng nhân cao.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
