/* Bài học: Toán 7, Bài 25. Đa thức một biến. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:25,ch:7,
  moTa:'Đơn thức, đa thức một biến, thu gọn, sắp xếp, bậc, hệ số cao nhất, hệ số tự do và nghiệm của đa thức; tự luyện chấm máy.',
  mucTieu:['Thu gọn, sắp xếp được đa thức một biến.','Chỉ ra đúng bậc, hệ số cao nhất, hệ số tự do.','Tính giá trị, kiểm tra được nghiệm của đa thức.'],
  lyThuyet:[
    {t:'Đơn thức và đa thức một biến',
     h:`<p><b>Đơn thức một biến</b> là tích của một số với một lũy thừa của biến: $5x^3$, $-x$, $7$. Trong $5x^3$, số 5 là <b>hệ số</b>, số mũ 3 là <b>bậc</b>.</p>
        <p><b>Đa thức một biến</b> là tổng của những đơn thức của <b>cùng một biến</b>, mỗi đơn thức gọi là một <b>hạng tử</b>.</p>
        <p>Số khác 0 là đa thức bậc 0. Số 0 cũng là đa thức nhưng <b>không có bậc</b>.</p>`,
     saiHay:'$x + [1|x]$ và $x + y$ không phải là đa thức một biến: một bên có biến ở mẫu, một bên có hai biến.',
     hoi:{q:'Biểu thức nào là đa thức một biến?',o:['$2x + 3y$','$x^2 - [5|x]$','$3 : x$','$t^2 - 4t + 1$'],d:3,g:'Chỉ có một biến $t$, số mũ nguyên dương.'}},
    {t:'Thu gọn, sắp xếp, bậc và hệ số',
     h:`<p>Thu gọn: cộng các hạng tử <b>cùng bậc</b>. Sắp xếp: viết theo lũy thừa <b>giảm dần</b> của biến.</p>
        <p>$P = 3x - 2x^3 + 7 + x^2 = -2x^3 + x^2 + 3x + 7$</p>
        ${bang(['Đại lượng','Của $P$'],[['Bậc (số mũ cao nhất)','3'],['Hệ số cao nhất','$-2$'],['Hệ số tự do','$7$']])}`,
     saiHay:'Hệ số cao nhất không phải là hệ số <b>lớn nhất</b>, mà là hệ số của hạng tử có bậc cao nhất. Ở trên là $-2$, không phải 7.',
     hoi:{q:'Hệ số cao nhất của $4x - 5x^2 + 9$ là',o:['$9$','$-5$','$4$','$5$'],d:1,g:'Bậc cao nhất là 2, hệ số của $x^2$ là $-5$.'}},
    {t:'Giá trị và nghiệm',
     h:`<p>$P(a)$ là giá trị của đa thức $P(x)$ tại $x = a$. Nếu <b>$P(a) = 0$</b> thì $a$ là một <b>nghiệm</b> của $P(x)$.</p>
        <p>$P(x) = x^2 - 4x + 3$: $P(1) = 1 - 4 + 3 = 0$, $P(3) = 9 - 12 + 3 = 0$ nên 1 và 3 là hai nghiệm.</p>
        <ul><li>Hệ số tự do bằng 0 thì $x = 0$ là nghiệm.</li><li>Đa thức có thể không có nghiệm: $x^2 + 1 > 0$ với mọi $x$.</li></ul>`,
     hoi:{q:'$x = -2$ là nghiệm của',o:['$x^2 + 4$','$x - 2$','$x^2 - 4$','$2x$'],d:2,g:'$(-2)^2 - 4 = 0$.'}},
  ],
  nhoNhanh:[['Bậc','Số mũ cao nhất sau khi thu gọn'],['Hệ số cao nhất','Hệ số của hạng tử bậc cao nhất'],['Hệ số tự do','Hạng tử không chứa biến, bằng $P(0)$'],['Nghiệm','Số $a$ làm $P(a) = 0$']],
  dang:[
    {t:'Nhận biết đa thức, sắp xếp',ids:['m7-7-polydef','m7-7-sort','ds7-7-def'],
     nhan:'Hỏi biểu thức nào là đa thức một biến, hoặc viết lại theo lũy thừa giảm dần.',
     cach:['Đếm số biến, xem biến có ở mẫu không.','Sắp xếp: mang theo dấu đứng trước mỗi hạng tử.'],
     vd:{de:'Sắp xếp $Q = 5 - x^4 + 3x^2 - 2x$ theo lũy thừa giảm dần.',giai:['Các bậc: 0; 4; 2; 1.','$Q = -x^4 + 3x^2 - 2x + 5$.']},
     sai:'Chuyển chỗ hạng tử mà quên dấu trừ.'},
    {t:'Bậc, hệ số cao nhất, hệ số tự do',ids:['m7-7-deg','ds7-7-poly','ds7-7-coef'],
     nhan:'Đa thức chưa sắp xếp, hỏi bậc hoặc hệ số.',
     cach:['Thu gọn trước.','Tìm số mũ lớn nhất.','Đọc hệ số kèm dấu.'],
     vd:{de:'Tìm bậc của $A = 2x^4 + x - 2x^4 + 6x^2$.',giai:['$2x^4 - 2x^4 = 0$ nên $A = 6x^2 + x$.','Bậc của $A$ là 2.']},
     sai:'Trả lời bậc 4 vì chưa thu gọn.'},
    {t:'Tính giá trị, tìm nghiệm',ids:['m7-7-eval','t7-7-eval','m7-7-root','t7-7-root','ds7-7-root'],
     nhan:'Cho $x$, tính $P(x)$; hỏi số nào là nghiệm; tìm hệ số khi biết nghiệm.',
     cach:['Thay số, số âm đặt trong ngoặc.','Kiểm tra nghiệm: thay vào, bằng 0 thì đúng.','Biết nghiệm $a$ thì viết $P(a) = 0$ rồi tìm hệ số.'],
     vd:{de:'Tìm $m$ để $x = 2$ là nghiệm của $P(x) = x^2 + mx - 10$.',giai:['$P(2) = 4 + 2m - 10 = 0$.','$2m = 6$ nên $m = 3$.']},
     sai:'Thay $x = 2$ vào nhưng cho $P(2) = 2$.'},
  ],
  giai:{'m7-7-polydef':['*'],'m7-7-sort':['*'],'m7-7-deg':['*'],'m7-7-eval':['*'],'m7-7-root':['*'],'t7-7-root':['*']},
  tuLuyen:{so:8,nlc:4,ds:2,tln:2},
});
