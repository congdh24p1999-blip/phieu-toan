/* Bài học: Toán 8, Bài 2. Đa thức. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:2,ch:1,
  moTa:'Đa thức nhiều biến, thu gọn đa thức, tìm bậc, hệ số, tính giá trị; mỗi dạng có cách giải và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra đa thức và các hạng tử của nó.','Thu gọn được đa thức, tìm được bậc.','Tính được giá trị của đa thức khi biết giá trị của biến.'],
  lyThuyet:[
    {t:'Đa thức và hạng tử',
     h:`<p><b>Đa thức</b> là tổng của những đơn thức. Mỗi đơn thức trong tổng là một <b>hạng tử</b>, tính cả dấu đứng trước.</p>
        <p>Ví dụ $3x^2y - 5xy + 7$ có ba hạng tử là $3x^2y$; $-5xy$; $7$.</p>
        <p>Một đơn thức cũng là đa thức. Số 0 gọi là đa thức không.</p>`,
     saiHay:'Kể hạng tử mà bỏ dấu trừ. Trong $x - 4y$, hạng tử thứ hai là $-4y$.',
     hoi:{q:'Biểu thức nào <b>không</b> phải là đa thức?',o:['$x^2 - [y|3]$','$5$','$[x + 1|y]$','$-2xy$'],d:2,g:'$[x + 1|y]$ có phép chia cho biến $y$. Còn $[y|3] = [1|3]y$ là đơn thức.'}},
    {t:'Thu gọn đa thức',
     h:`<p>Đa thức <b>thu gọn</b> không còn hai hạng tử nào đồng dạng.</p>
        <ol><li>Tìm các hạng tử đồng dạng, nhóm chúng lại, mang theo dấu.</li><li>Cộng, trừ hệ số trong mỗi nhóm.</li></ol>
        <p>Ví dụ $2x^2 - 3xy + 5x^2 + xy - 4 = (2x^2 + 5x^2) + (-3xy + xy) - 4 = 7x^2 - 2xy - 4$.</p>`,
     saiHay:'Gộp $x^2y$ với $xy^2$. Hai đơn thức này không đồng dạng.',
     hoi:{q:'Thu gọn $4xy - x + 2xy + 3x$ được',o:['$6xy + 2x$','$8x^2y$','$6xy - 4x$','$6xy + 4x$'],d:0,g:'$4xy + 2xy = 6xy$; $-x + 3x = 2x$.'}},
    {t:'Bậc của đa thức',
     h:`<p>Bậc của đa thức là <b>bậc của hạng tử có bậc cao nhất trong dạng thu gọn</b>.</p>
        <p>Ví dụ $P = x^3y^2 + 4x^2 - x^3y^2 + xy$. Hai hạng tử $x^3y^2$ và $-x^3y^2$ triệt tiêu, còn $P = 4x^2 + xy$, bậc 2.</p>`,
     saiHay:'Tìm bậc khi chưa thu gọn. Nhìn vội ví dụ trên dễ trả lời bậc 5.',
     hoi:{q:'Bậc của đa thức $x^2y^2 + 3x^3 - 5y$ là',o:['2','3','4','8'],d:2,g:'Đa thức đã thu gọn. Các hạng tử có bậc 4; 3; 1 nên bậc của đa thức là 4.'}},
    {t:'Giá trị của đa thức',
     h:`<p>Thu gọn trước, rồi thay giá trị của biến vào và tính theo thứ tự: luỹ thừa, nhân, cộng trừ. Số âm luôn đặt trong ngoặc.</p>
        <p>Ví dụ $Q = x^2y - 2y$ tại $x = -3$, $y = 2$: $Q = (-3)^2*2 - 2*2 = 18 - 4 = 14$.</p>`,
     saiHay:'Viết $-3^2$ thay cho $(-3)^2$. $-3^2 = -9$ còn $(-3)^2 = 9$.',
     hoi:{q:'Giá trị của $x^2 - xy$ tại $x = -2$, $y = 1$ là',o:['$-6$','$-2$','$2$','$6$'],d:3,g:'$(-2)^2 - (-2)*1 = 4 + 2 = 6$.'}},
  ],
  nhoNhanh:[['Hạng tử','Lấy cả dấu đứng trước'],['Thu gọn','Không còn hai hạng tử đồng dạng'],['Bậc','Thu gọn trước, lấy bậc cao nhất'],['Tính giá trị','Thu gọn, thay số, số âm đặt trong ngoặc']],
  dang:[
    {t:'Nhận ra đa thức, tìm bậc',ids:['m8m-2-isPoly','c1-deg','tln-c1-deg','m8m-2-top','ds-poly-deg','ds8m-2-concept'],
     nhan:'Hỏi biểu thức nào là đa thức, bậc bao nhiêu, hạng tử nào có bậc cao nhất.',
     cach:['Biến ở mẫu thì không phải đa thức.','Tìm bậc: thu gọn trước, chú ý các hạng tử đối nhau triệt tiêu.','Tính bậc từng hạng tử rồi lấy số lớn nhất.'],
     vd:{de:'Tìm bậc của $M = 2x^3y - x^4 + xy^2 + x^4 - 6$.',giai:['$-x^4$ và $x^4$ triệt tiêu nên $M = 2x^3y + xy^2 - 6$.','Bậc của các hạng tử là 4; 3; 0.','Bậc của $M$ là 4.']},
     sai:'Cộng bậc của tất cả các hạng tử.'},
    {t:'Thu gọn đa thức, tìm hệ số',ids:['m8m-2-collapse','m8m-2-terms','tln-c1-coef','t8m-2-coef','ds8m-2-poly'],
     nhan:'Yêu cầu thu gọn, đếm hạng tử, hoặc tìm hệ số của một hạng tử.',
     cach:['Đánh dấu các hạng tử đồng dạng, mỗi nhóm một kiểu gạch chân.','Cộng hệ số của từng nhóm. Hạng tử như $xy$ có hệ số 1, $-xy$ có hệ số $-1$.','Viết kết quả, kiểm tra không còn hạng tử đồng dạng.'],
     vd:{de:'Thu gọn $N = 5x^2y - xy + 3 - 2x^2y + 4xy - 8$.',giai:['$5x^2y - 2x^2y = 3x^2y$.','$-xy + 4xy = 3xy$ và $3 - 8 = -5$.','$N = 3x^2y + 3xy - 5$.']},
     sai:'Khi đổi chỗ hạng tử thì để quên dấu trừ ở lại.'},
    {t:'Tính giá trị, bài thực tế',ids:['c1-eval','tln-c1-val','t8m-2-garden'],
     nhan:'Cho giá trị của biến, hoặc cho hình ghép, tiền mua hàng, yêu cầu lập đa thức.',
     cach:['Lập đa thức: viết từng phần thành đơn thức rồi cộng, trừ.','Thu gọn.','Thay số và tính.'],
     vd:{de:'Bút giá $x$ nghìn đồng một chiếc, vở giá $y$ nghìn đồng một quyển. An mua 3 bút, 5 vở; Bình mua 2 bút, 4 vở. Viết đa thức biểu thị tổng số tiền rồi tính khi $x = 4$, $y = 10$.',
       giai:['An trả $3x + 5y$, Bình trả $2x + 4y$ (nghìn đồng).','Tổng: $3x + 5y + 2x + 4y = 5x + 9y$.','Khi $x = 4$, $y = 10$: $5*4 + 9*10 = 110$ (nghìn đồng).']},
     sai:'Thay số âm mà không đặt ngoặc nên sai dấu ở luỹ thừa.'},
  ],
  giai:{
    'm8m-2-isPoly':['Tìm xem biểu thức nào có biến ở mẫu.','*','=>'],'c1-deg':['*'],'c1-eval':['*'],'tln-c1-deg':['*'],'m8m-2-top':['*'],'m8m-2-collapse':['*'],'m8m-2-terms':['*'],'tln-c1-coef':['*'],'t8m-2-coef':['*'],
    'tln-c1-val':['*'],'t8m-2-garden':['Diện tích còn lại bằng hình vuông cộng hình chữ nhật, trừ lối đi.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
