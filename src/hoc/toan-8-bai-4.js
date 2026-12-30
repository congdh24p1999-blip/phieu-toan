/* Bài học: Toán 8, Bài 4. Phép nhân đa thức. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:4,ch:1,
  moTa:'Nhân đơn thức với đa thức, nhân hai đa thức, chứng tỏ biểu thức không phụ thuộc vào biến, tìm x, bài diện tích; có câu tự luyện chấm ngay.',
  mucTieu:['Nhân được đơn thức với đa thức, đa thức với đa thức.','Rút gọn biểu thức có phép nhân.','Dùng phép nhân để tìm x và lập công thức diện tích.'],
  lyThuyet:[
    {t:'Nhân đơn thức với đa thức',
     h:`<p>Nhân đơn thức với <b>từng hạng tử</b> của đa thức rồi cộng các tích lại, giống như $a(b + c) = ab + ac$.</p>
        <p>Ví dụ $-2x(3x^2 - xy + 4) = -6x^3 + 2x^2y - 8x$.</p>`,
     saiHay:'Quên nhân dấu trừ với các hạng tử sau. $-2x*(-xy)$ là $+2x^2y$.',
     hoi:{q:'$3x(x - 2y)$ bằng',o:['$3x^2 - 2y$','$3x^2 - 6xy$','$3x^2 - 6y$','$3x - 6xy$'],d:1,g:'$3x*x = 3x^2$ và $3x*(-2y) = -6xy$.'}},
    {t:'Nhân hai đa thức',
     h:`<p>Nhân <b>mỗi hạng tử</b> của đa thức này với <b>từng hạng tử</b> của đa thức kia, rồi thu gọn.</p>
        <p>Ví dụ $(x + 3)(x - 5) = x^2 - 5x + 3x - 15 = x^2 - 2x - 15$.</p>
        ${phang('Hình chữ nhật cạnh a + b và c + d chia thành bốn phần',{A:[0,0],B:[4.6,0],C:[4.6,2.8],D:[0,2.8],E:[2.9,0],F:[2.9,2.8],G:[0,1.1],H:[4.6,1.1]},{noi:['AB','BC','CD','DA','EF','GH'],an:['A','B','C','D','E','F','G','H'],chu:[[1.45,-.4,'a'],[3.75,-.4,'b'],[-.35,.45,'d'],[-.35,1.85,'c'],[1.45,1.8,'ac'],[3.75,1.8,'bc'],[1.45,.4,'ad'],[3.75,.4,'bd']],w:290})}
        <p>Nhìn hình: $(a + b)(c + d) = ac + ad + bc + bd$. Hai đa thức có 2 và 2 hạng tử thì trước khi thu gọn có $2*2 = 4$ tích.</p>`,
     saiHay:'Chỉ nhân đầu với đầu, cuối với cuối: $(x + 3)(x - 5) = x^2 - 15$ là thiếu hai tích ở giữa.',
     hoi:{q:'$(x - 1)(x + 4)$ bằng',o:['$x^2 - 4$','$x^2 + 5x - 4$','$x^2 + 3x - 4$','$x^2 - 3x - 4$'],d:2,g:'$x^2 + 4x - x - 4 = x^2 + 3x - 4$.'}},
    {t:'Biểu thức không phụ thuộc vào biến',
     h:`<p>Rút gọn xong mà không còn biến thì giá trị của biểu thức là một số, <b>dù biến nhận giá trị nào</b>.</p>
        <p>Ví dụ $x(x + 2) - (x - 1)(x + 3) = x^2 + 2x - (x^2 + 2x - 3) = 3$ với mọi $x$.</p>`,
     saiHay:'Trừ một tích mà bỏ ngoặc luôn. Nhân xong giữ kết quả trong ngoặc, sau đó mới đổi dấu.',
     hoi:{q:'Giá trị của $x(x - 3) - x^2 + 3x + 7$ tại $x = 2027$ là',o:['0','7','2027','2034'],d:1,g:'$x^2 - 3x - x^2 + 3x + 7 = 7$, không phụ thuộc vào $x$.'}},
  ],
  nhoNhanh:[['$a(b + c)$','$ab + ac$'],['$(a + b)(c + d)$','$ac + ad + bc + bd$'],['Trừ một tích','Để kết quả trong ngoặc rồi đổi dấu'],['Không phụ thuộc biến','Rút gọn xong chỉ còn số']],
  dang:[
    {t:'Nhân đa thức, tìm hệ số',ids:['c1-mulmono','c1-mulpoly','m8p-4-xy','tln-c1-mul','ds-poly-op','ds8p-4-exp'],
     nhan:'Yêu cầu nhân, khai triển, hoặc tìm hệ số trong kết quả.',
     cach:['Lấy lần lượt từng hạng tử của đa thức thứ nhất nhân với cả đa thức thứ hai.','Viết kết quả kèm dấu.','Thu gọn các hạng tử đồng dạng.'],
     vd:{de:'Tính $(2x - y)(x + 3y)$.',giai:['$2x$ nhân với cả ngoặc: $2x^2 + 6xy$.','$-y$ nhân với cả ngoặc: $-xy - 3y^2$.','Cộng lại: $2x^2 + 5xy - 3y^2$.']},
     sai:'Quên thu gọn hai tích ở giữa.'},
    {t:'Rút gọn, tìm số chưa biết',ids:['tln-c1-const','k8nc-4-solve','tln-c1-noterm','k8n2-4-coef'],
     nhan:'Có “với mọi x”, “không phụ thuộc vào x”, “không chứa hạng tử bậc nhất”, “tìm x”.',
     cach:['Khai triển và thu gọn theo luỹ thừa của $x$.','“Không chứa hạng tử nào” thì cho hệ số của hạng tử đó bằng 0.','Hai đa thức bằng nhau với mọi $x$ thì các hệ số tương ứng bằng nhau.'],
     vd:{de:'Tìm số $a$ để $(x + a)(x - 7)$ không chứa hạng tử bậc nhất của $x$.',giai:['Khai triển: $x^2 - 7x + ax - 7a = x^2 + (a - 7)x - 7a$.','Hệ số của $x$ là $a - 7$, cho bằng 0.','$a = 7$.']},
     sai:'Khai triển thiếu tích $ax$.'},
    {t:'Bài diện tích',ids:['m8p-4-area','tln-c1-garden'],
     nhan:'Hình có kích thước là đa thức, thêm bớt chiều dài, chiều rộng.',
     cach:['Viết từng kích thước mới, đặt trong ngoặc.','Diện tích bằng dài nhân rộng, khai triển.','Hỏi phần tăng (giảm) thì lấy lớn trừ bé.'],
     vd:{de:'Hình vuông cạnh $x$ (m) được kéo dài một cạnh thêm 3 m, cạnh kia bớt 1 m. Diện tích thay đổi bao nhiêu khi $x = 10$?',giai:['Diện tích mới: $(x + 3)(x - 1) = x^2 + 2x - 3$.','Phần tăng: $x^2 + 2x - 3 - x^2 = 2x - 3$.','Khi $x = 10$: tăng 17 m².']},
     sai:'Viết $x + 3*x - 1$, quên đặt ngoặc.'},
  ],
  giai:{
    'c1-mulmono':['*'],'c1-mulpoly':['*'],'m8p-4-xy':['*'],'tln-c1-mul':['Nhân mỗi hạng tử của đa thức thứ nhất với cả đa thức thứ hai rồi thu gọn.','*'],'tln-c1-const':['Khai triển từng tích rồi trừ, nhớ đổi dấu.','*'],
    'k8nc-4-solve':['Nhân đơn thức vào ngoặc, các hạng tử chứa $x^2$ triệt tiêu.','*'],'tln-c1-noterm':['*'],'k8n2-4-coef':['*'],'m8p-4-area':['Diện tích bằng chiều dài nhân chiều rộng, nhân hai đa thức rồi thu gọn.','*'],'tln-c1-garden':['Lấy diện tích lúc đầu trừ diện tích lúc sau.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
