/* Bài học: Toán 7, Bài 24. Biểu thức đại số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:24,ch:7,
  moTa:'Biểu thức số, biểu thức đại số, viết biểu thức theo lời văn và tính giá trị khi biết giá trị của biến; tự luyện chấm máy.',
  mucTieu:['Phân biệt biểu thức số và biểu thức đại số.','Viết được biểu thức đại số theo lời văn, theo tình huống.','Tính đúng giá trị của biểu thức, kể cả khi thay số âm.'],
  lyThuyet:[
    {t:'Biểu thức đại số',
     h:`<p><b>Biểu thức số</b> chỉ gồm số và phép tính: $3*(5 + 2)$.</p><p><b>Biểu thức đại số</b> có thêm chữ thay cho số: $2(a + b)$; $5x^2 - 1$. Các chữ đó gọi là <b>biến</b>.</p>
        <p>Quy ước viết gọn: $4*x$ viết là $4x$; $1*x$ viết là $x$; $(-1)*x$ viết là $-x$; $x*y$ viết là $xy$.</p>`,
     hoi:{q:'Biểu thức nào là biểu thức số?',o:['$2x + 1$','$a^2$','$7 - 3*2^2$','$5(m - 1)$'],d:2,g:'Chỉ có $7 - 3*2^2$ không chứa chữ.'}},
    {t:'Viết biểu thức theo lời văn',
     h:`${bang(['Lời văn','Biểu thức'],[['tổng $a$ và $b$','$a + b$'],['bình phương của tổng','$(a + b)^2$'],['tổng các bình phương','$a^2 + b^2$'],['nửa hiệu $x$ và $y$','$[x - y|2]$']])}
        <p>Từ đứng <b>trước</b> là phép tính làm <b>sau cùng</b>.</p>`,
     saiHay:'“Bình phương của tổng” viết thành $a^2 + b^2$. Tổng tính trước, bình phương sau nên cần ngoặc: $(a + b)^2$.',
     hoi:{q:'“Tích của $x$ và hiệu $y - 3$” viết là',o:['$xy - 3$','$x(y - 3)$','$x - 3y$','$(x - 3)y$'],d:1,g:'Hiệu $y - 3$ tính trước nên đặt trong ngoặc.'}},
    {t:'Giá trị của biểu thức',
     h:`<p>Thay mỗi biến bằng số đã cho rồi thực hiện phép tính. <b>Số âm phải đặt trong ngoặc.</b></p>
        <p>$3x^2 - 2x$ tại $x = -2$: $3*(-2)^2 - 2*(-2) = 3*4 + 4 = 16$.</p>`,
     saiHay:'Viết $-2^2 = 4$. Đúng là $(-2)^2 = 4$, còn $-2^2 = -4$.',
     hoi:{q:'Giá trị của $x^2 - 3x$ tại $x = -1$ là',o:['$4$','$-2$','$2$','$-4$'],d:0,g:'$(-1)^2 - 3*(-1) = 1 + 3 = 4$.'}},
  ],
  nhoNhanh:[['Biến','Chữ thay cho số trong biểu thức'],['$(a + b)^2$','Bình phương của tổng'],['$a^2 + b^2$','Tổng các bình phương'],['Thay số âm','Luôn đặt trong ngoặc']],
  dang:[
    {t:'Nhận biết, viết biểu thức',ids:['m7i-24-num','m7x-24-write','m7-7-expr','m7i-24-word','m7i-24-mean','ds7x-24-expr'],
     nhan:'Cho lời văn hoặc tình huống, chọn biểu thức đúng; hoặc hỏi biểu thức biểu thị gì.',
     cach:['Gạch chân các phép tính trong câu.','Xác định phép tính làm sau cùng.','Thử với số nhỏ, ví dụ $x = 2$, để kiểm tra.'],
     vd:{de:'Vé người lớn $a$ nghìn đồng, vé trẻ em bằng một nửa. Viết biểu thức tính tiền 2 người lớn và 3 trẻ em.',giai:['2 người lớn: $2a$. Một trẻ em: $[a|2]$.','Tất cả: $2a + 3*[a|2]$ (nghìn đồng).']},
     sai:'Giảm 20% mà viết $x - 20$.'},
    {t:'Tính giá trị của biểu thức',ids:['m7i-24-val','t7x-24-val','t7i-24-sq'],
     nhan:'Cho giá trị của biến, yêu cầu tính.',
     cach:['Thay số, số âm để trong ngoặc.','Tính lũy thừa trước, rồi nhân chia, sau cùng cộng trừ.'],
     vd:{de:'Tính $2x^2 - xy$ tại $x = -3$, $y = 4$.',giai:['$2*(-3)^2 - (-3)*4$','$= 18 + 12 = 30$.']},
     sai:'Tính $2*(-3)^2 = (-6)^2 = 36$. Lũy thừa phải làm trước.'},
    {t:'Bài toán thực tế',ids:['t7i-24-walk','ds7i-24-shop','ds7r-24-rect'],
     nhan:'Quãng đường, tiền mua hàng, chu vi, diện tích theo biến.',
     cach:['Viết biểu thức cho từng phần.','Cộng lại.','Thay số để tính, ghi đơn vị.'],
     vd:{de:'Hình chữ nhật có chiều rộng $x$ cm, chiều dài hơn chiều rộng 5 cm. Viết biểu thức tính chu vi và tính khi $x = 7$.',giai:['Chiều dài: $x + 5$. Chu vi: $2(x + x + 5) = 2(2x + 5)$.','Khi $x = 7$: $2*19 = 38$ (cm).']},
     sai:'Quên nhân 2 cả tổng.'},
  ],
  giai:{'m7i-24-num':['*','=>'],'m7x-24-write':['Xác định phép tính nào làm trước, phép tính nào làm sau cùng.','*'],'m7-7-expr':['Viết lần lượt từng đại lượng theo đề rồi nối bằng phép tính thích hợp.','=>'],'m7i-24-word':['Viết từng bước theo thứ tự đề mô tả.','*'],'m7i-24-mean':['*'],'m7i-24-val':['*'],'t7x-24-val':['Thay số, số âm đặt trong ngoặc.','*'],'t7i-24-sq':['*'],'t7i-24-walk':['Thay số vào biểu thức.','*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
