/* Bài học: Toán 7, Bài 27. Phép nhân đa thức một biến. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:27,ch:7,
  moTa:'Nhân đơn thức với đa thức, nhân hai đa thức một biến, bậc của tích, tìm x và bài toán diện tích; câu tự luyện chấm máy.',
  mucTieu:['Nhân được đơn thức với đa thức, đa thức với đa thức.','Tìm được bậc, một hệ số, tổng các hệ số của tích.','Dùng phép nhân để tìm $x$ và tính diện tích.'],
  lyThuyet:[
    {t:'Nhân đơn thức với đa thức',
     h:`<p>Nhân đơn thức với <b>từng hạng tử</b> của đa thức rồi cộng các kết quả. Nhân hai đơn thức: nhân hệ số với nhau, <b>cộng số mũ</b>.</p>
        <p>$-2x*(3x^2 - x + 5) = -6x^3 + 2x^2 - 10x$</p>`,
     saiHay:'Chỉ nhân với hạng tử đầu: $-2x(3x^2 - x) = -6x^3 - x$. Phải nhân với mọi hạng tử, kể cả dấu.',
     hoi:{q:'$3x^2*(x - 2)$ bằng',o:['$3x^3 - 2$','$3x^3 - 6x^2$','$3x^2 - 6x$','$3x^3 + 6x^2$'],d:1,g:'$3x^2*x = 3x^3$; $3x^2*(-2) = -6x^2$.'}},
    {t:'Nhân hai đa thức',
     h:`<p>Nhân <b>mỗi hạng tử</b> của đa thức này với <b>từng hạng tử</b> của đa thức kia rồi cộng các kết quả.</p>
        <p>$(x + 3)(2x - 5) = x*2x + x*(-5) + 3*2x + 3*(-5)$<br>$= 2x^2 - 5x + 6x - 15 = 2x^2 + x - 15$</p>
        ${phang('Hình chữ nhật có hai cạnh x + 3 và x + 2 chia thành bốn phần x², 2x, 3x, 6',{A:[0,0],B:[5,0],C:[5,4],D:[0,4],E:[3,0],F:[3,4],G:[0,2.4],H:[5,2.4]},{noi:['AB','BC','CD','DA'],mo:['EF','GH'],an:['A','B','C','D','E','F','G','H'],chu:[[1.5,1.2,'x²'],[4,1.2,'3x'],[1.5,3.2,'2x'],[4,3.2,'6'],[1.5,-.45,'x'],[4,-.45,'3'],[-.35,1.2,'x'],[-.35,3.2,'2']],w:210})}
        <p>Hình trên cho thấy $(x + 3)(x + 2) = x^2 + 2x + 3x + 6 = x^2 + 5x + 6$.</p>`,
     saiHay:'$(x + 3)(x + 2) = x^2 + 6$: thiếu hai tích ở giữa.',
     hoi:{q:'$(x - 1)(x + 4)$ bằng',o:['$x^2 - 4$','$x^2 + 5x - 4$','$x^2 - 3x - 4$','$x^2 + 3x - 4$'],d:3,g:'$x^2 + 4x - x - 4 = x^2 + 3x - 4$.'}},
    {t:'Bậc và tổng hệ số của tích',
     h:`<ul><li>Bậc của tích bằng <b>tổng các bậc</b> (hai đa thức khác 0).</li><li>Tổng các hệ số của đa thức $P(x)$ bằng $P(1)$, vì mọi lũy thừa của 1 đều bằng 1.</li></ul>
        <p>Tổng hệ số của $(2x - 1)(x + 4)$ là $(2 - 1)(1 + 4) = 5$, không cần nhân ra.</p>`,
     hoi:{q:'Tích của đa thức bậc 3 và đa thức bậc 2 có bậc',o:['5','6','3','1'],d:0,g:'$3 + 2 = 5$.'}},
  ],
  nhoNhanh:[['$x^m*x^n$','$x^(m + n)$'],['$(a + b)(c + d)$','$ac + ad + bc + bd$'],['Bậc của tích','Tổng các bậc'],['Tổng hệ số','$P(1)$']],
  dang:[
    {t:'Thực hiện phép nhân',ids:['m7i-27-mono','m7i-27-sq','m7-7-mul','ds7i-27-mul','ds7r-27-mul'],
     nhan:'Tính tích đơn thức với đa thức hoặc hai đa thức.',
     cach:['Nhân lần lượt, mang theo dấu.','Đếm số tích: 2 hạng tử nhân 3 hạng tử phải có 6 tích.','Thu gọn, sắp xếp.'],
     vd:{de:'Tính $(2x - 3)(x^2 + x - 4)$.',giai:['$= 2x^3 + 2x^2 - 8x - 3x^2 - 3x + 12$','$= 2x^3 - x^2 - 11x + 12$.']},
     sai:'$(-3)*(-4) = -12$, sai dấu.'},
    {t:'Bậc, hệ số, tổng các hệ số',ids:['m7i-27-deg','t7i-27-coef','t7-7-sumcoef','m7n5-26-coef'],
     nhan:'Không hỏi cả tích mà chỉ hỏi bậc, một hệ số hoặc tổng hệ số.',
     cach:['Bậc: cộng hai bậc.','Hệ số của $x^2$: chỉ gom những cặp có tổng số mũ bằng 2.','Tổng hệ số: thay $x = 1$.'],
     vd:{de:'Tìm hệ số của $x^2$ trong $(3x + 1)(x^2 - 2x + 5)$.',giai:['Các cặp cho $x^2$: $3x*(-2x) = -6x^2$ và $1*x^2 = x^2$.','Hệ số: $-6 + 1 = -5$.']},
     sai:'Bỏ sót một cặp.'},
    {t:'Tìm x, bài toán diện tích',ids:['t7r-27-solve','t7i-27-area'],
     nhan:'Có dấu bằng và các tích chứa $x$; hoặc diện tích theo $x$.',
     cach:['Nhân ra, thu gọn, các hạng tử $x^2$ thường triệt tiêu.','Đưa về $ax = b$.','Diện tích: có thể thay số vào từng cạnh trước rồi nhân.'],
     vd:{de:'Tìm $x$: $(x + 1)(x - 3) - x(x + 2) = 5$.',giai:['$x^2 - 2x - 3 - x^2 - 2x = 5$','$-4x - 3 = 5$, $-4x = 8$, $x = -2$.']},
     sai:'$-x(x + 2) = -x^2 + 2x$: quên đổi dấu hạng tử thứ hai.'},
  ],
  giai:{'m7i-27-mono':['*'],'m7i-27-sq':['*'],'m7-7-mul':['*'],'m7i-27-deg':['*'],'t7i-27-coef':['*'],'t7-7-sumcoef':['*'],'m7n5-26-coef':['*'],'t7r-27-solve':['*'],'t7i-27-area':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
