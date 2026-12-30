/* Bài học: Toán 8, Bài 6. Hiệu hai bình phương. Bình phương của một tổng hay một hiệu. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:6,ch:2,sim:'binhphuong',
  moTa:'Ba hằng đẳng thức đầu tiên: bình phương của một tổng, của một hiệu, hiệu hai bình phương; tính nhanh, giá trị nhỏ nhất, có mô phỏng và câu tự luyện.',
  mucTieu:['Nhớ và nhận ra ba hằng đẳng thức đầu tiên.','Khai triển, thu gọn và viết ngược lại được.','Dùng để tính nhanh, tìm giá trị nhỏ nhất.'],
  lyThuyet:[
    {t:'Hằng đẳng thức là gì',
     h:`<p>Đẳng thức đúng với <b>mọi giá trị của biến</b> gọi là hằng đẳng thức. $2(x + 1) = 2x + 2$ là hằng đẳng thức; $2x = x + 1$ thì không, vì chỉ đúng khi $x = 1$.</p>
        <p>Các hằng đẳng thức sau đây dùng với $A$, $B$ là số, đơn thức hay cả một biểu thức.</p>`,
     hoi:{q:'Đẳng thức nào là hằng đẳng thức?',o:['$x + 2 = 5$','$x^2 = 4$','$x(x - 1) = x^2 - x$','$3x = 2x$'],d:2,g:'Khai triển vế trái được đúng vế phải, nên đúng với mọi $x$. Ba đẳng thức kia chỉ đúng với một vài giá trị.'}},
    {t:'Hiệu hai bình phương',
     h:`<p style="text-align:center;font-size:1.1em">$A^2 - B^2 = (A - B)(A + B)$</p>
        <ul><li>Đọc từ phải sang trái để nhân nhanh: $(x - 5)(x + 5) = x^2 - 25$.</li><li>Đọc từ trái sang phải để viết thành tích: $4x^2 - 9 = (2x)^2 - 3^2 = (2x - 3)(2x + 3)$.</li></ul>`,
     saiHay:'Áp dụng cho tổng hai bình phương. $x^2 + 25$ không viết được thành $(x + 5)(x - 5)$.',
     hoi:{q:'$(3x - y)(3x + y)$ bằng',o:['$3x^2 - y^2$','$9x^2 - y^2$','$9x^2 + y^2$','$9x^2 - 6xy + y^2$'],d:1,g:'$A = 3x$, $B = y$ nên được $(3x)^2 - y^2 = 9x^2 - y^2$.'}},
    {t:'Bình phương của một tổng',
     h:`<p style="text-align:center;font-size:1.1em">$(A + B)^2 = A^2 + 2AB + B^2$</p>
        <p>Đọc là: bình phương số thứ nhất, cộng <b>hai lần tích</b>, cộng bình phương số thứ hai.</p>
        <p>Ví dụ $(2x + 3y)^2 = (2x)^2 + 2*2x*3y + (3y)^2 = 4x^2 + 12xy + 9y^2$.</p>`,
     saiHay:'Viết $(A + B)^2 = A^2 + B^2$, thiếu $2AB$. Thử số: $(3 + 4)^2 = 49$, còn $3^2 + 4^2 = 25$.',
     hoi:{q:'$(x + 6)^2$ bằng',o:['$x^2 + 36$','$x^2 + 6x + 36$','$x^2 + 12x + 36$','$x^2 + 12x + 12$'],d:2,g:'$x^2 + 2*x*6 + 6^2 = x^2 + 12x + 36$.'}},
    {t:'Bình phương của một hiệu',
     h:`<p style="text-align:center;font-size:1.1em">$(A - B)^2 = A^2 - 2AB + B^2$</p>
        <p>Chỉ hạng tử ở giữa mang dấu trừ, $B^2$ luôn mang dấu cộng.</p>
        <p>Muốn viết ngược, tìm hai bình phương rồi <b>kiểm tra hạng tử giữa</b>: $x^2 - 10x + 25$ có $x^2$, $5^2$ và $2*x*5 = 10x$ nên bằng $(x - 5)^2$.</p>`,
     saiHay:'Viết $(x - 5)^2 = x^2 - 10x - 25$.',
     hoi:{q:'$4x^2 - 4x + 1$ bằng',o:['$(2x - 1)^2$','$(4x - 1)^2$','$(2x + 1)^2$','$(2x - 1)(2x + 1)$'],d:0,g:'$4x^2 = (2x)^2$, $1 = 1^2$, $2*2x*1 = 4x$, dấu trừ nên là $(2x - 1)^2$.'}},
  ],
  nhoNhanh:[['Hiệu hai bình phương','$A^2 - B^2 = (A - B)(A + B)$'],['Bình phương của tổng','$(A + B)^2 = A^2 + 2AB + B^2$'],['Bình phương của hiệu','$(A - B)^2 = A^2 - 2AB + B^2$'],['Tổng hai bình phương','$A^2 + B^2 = (A + B)^2 - 2AB$']],
  dang:[
    {t:'Khai triển, viết thành tích hay bình phương',ids:['c2-square','c2-diffsq','c2-fill','tln-c2-complete','ds-alg1','ds-alg2'],
     nhan:'Cho dạng tích hoặc luỹ thừa cần khai triển, hoặc cho ba hạng tử cần viết gọn, điền chỗ trống.',
     cach:['Nhận dạng: hai hạng tử với dấu trừ là hiệu hai bình phương, ba hạng tử là bình phương của tổng hay hiệu.','Chỉ rõ $A$ và $B$, đặt trong ngoặc khi bình phương.','Kiểm tra hạng tử giữa có đúng bằng $2AB$.'],
     vd:{de:'Viết $9x^2 + 30xy + 25y^2$ dưới dạng bình phương.',giai:['$9x^2 = (3x)^2$ và $25y^2 = (5y)^2$.','Kiểm tra: $2*3x*5y = 30xy$, đúng.','Kết quả: $(3x + 5y)^2$.']},
     sai:'Bình phương $2x$ thành $2x^2$. Đúng là $(2x)^2 = 4x^2$.'},
    {t:'Tính nhanh',ids:['c2-quick','tln-c2-quick','tln-c2-sub'],
     nhan:'Số gần số tròn chục, tròn trăm, hoặc hiệu hai bình phương của hai số lớn.',
     cach:['Bình phương một số: viết thành số tròn cộng hoặc trừ một số nhỏ.','Hiệu hai bình phương: đưa về hiệu nhân tổng.','Tính giá trị biểu thức: viết gọn thành bình phương rồi mới thay số.'],
     vd:{de:'Tính nhanh $198^2$ và $64^2 - 36^2$.',giai:['$198^2 = (200 - 2)^2 = 40 000 - 800 + 4 = 39 204$.','$64^2 - 36^2 = (64 - 36)(64 + 36) = 28*100 = 2 800$.']},
     sai:'$198^2 = 200^2 - 2^2$. Đó là $(200 - 2)(200 + 2)$, không phải $198^2$.'},
    {t:'Biết tổng (hiệu) và tích',ids:['k8n2-6-sq','tln-c2-diff','t8n2-6-pow4'],
     nhan:'Cho $x + y$ hoặc $x - y$ cùng với $xy$, hỏi $x^2 + y^2$, $(x + y)^2$…',
     cach:['$x^2 + y^2 = (x + y)^2 - 2xy = (x - y)^2 + 2xy$.','$(x + y)^2 = (x - y)^2 + 4xy$.','Thay số, không cần tìm $x$, $y$.'],
     vd:{de:'Cho $x + y = 5$ và $xy = 3$. Tính $x^2 + y^2$ và $(x - y)^2$.',giai:['$x^2 + y^2 = 5^2 - 2*3 = 19$.','$(x - y)^2 = (x + y)^2 - 4xy = 25 - 12 = 13$.']},
     sai:'Lấy $x^2 + y^2 = (x + y)^2$.'},
    {t:'Giá trị nhỏ nhất',ids:['tln-c2-min','t8nc-6-min','t8n2-6-zero'],
     nhan:'Có “giá trị nhỏ nhất”, hoặc tổng các bình phương bằng 0.',
     cach:['Tách hằng số để tạo bình phương: $x^2 + 2kx = (x + k)^2 - k^2$.','Bình phương luôn không âm, nên biểu thức nhỏ nhất khi bình phương bằng 0.','Tổng các bình phương bằng 0 thì từng bình phương bằng 0.'],
     vd:{de:'Tìm giá trị nhỏ nhất của $A = x^2 - 6x + 11$.',giai:['$A = (x^2 - 6x + 9) + 2 = (x - 3)^2 + 2$.','$(x - 3)^2 ≥ 0$ nên $A ≥ 2$.','$A$ nhỏ nhất bằng 2 khi $x = 3$.']},
     sai:'Trả lời giá trị nhỏ nhất là 3. Số 3 là giá trị của $x$, không phải của $A$.'},
  ],
  giai:{
    'c2-square':['*'],'c2-diffsq':['*','=>'],'c2-fill':['*'],'tln-c2-complete':['*'],'c2-quick':['*'],'tln-c2-quick':['Dùng hiệu hai bình phương: hiệu nhân tổng.','*'],'tln-c2-sub':['Viết gọn thành bình phương trước khi thay số.','*'],
    'k8n2-6-sq':['Biến đổi để chỉ còn hiệu và tích đã biết.','*'],'tln-c2-diff':['*'],'t8n2-6-pow4':['Tính tổng hai bình phương trước, rồi bình phương thêm một lần.','*'],
    'tln-c2-min':['Tách hằng số để tạo thành bình phương của một tổng hoặc hiệu.','*'],'t8nc-6-min':['Nhóm riêng phần chứa $x$ và phần chứa $y$, mỗi phần tạo một bình phương.','*'],'t8n2-6-zero':['Viết vế trái thành tổng hai bình phương. Tổng bằng 0 nên từng bình phương bằng 0.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
