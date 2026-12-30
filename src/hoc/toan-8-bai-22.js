/* Bài học: Toán 8, Bài 22. Tính chất cơ bản của phân thức đại số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:22,ch:6,
  moTa:'Tính chất cơ bản, quy tắc đổi dấu, rút gọn phân thức và quy đồng mẫu thức; các lỗi rút gọn hay gặp; có câu tự luyện chấm ngay.',
  mucTieu:['Dùng được tính chất cơ bản và quy tắc đổi dấu.','Rút gọn được phân thức bằng cách phân tích thành nhân tử.','Quy đồng được mẫu thức của hai phân thức.'],
  lyThuyet:[
    {t:'Tính chất cơ bản',
     h:`<ul><li>Nhân cả tử và mẫu với cùng một đa thức khác 0: $[A|B] = [A*M|B*M]$.</li><li>Chia cả tử và mẫu cho cùng một nhân tử chung: $[A:N|B:N] = [A|B]$.</li></ul>
        <p>Giống hệt phân số, chỉ khác là số được thay bằng đa thức.</p>`,
     hoi:{q:'$[x|x + 1] = [?|(x + 1)(x - 2)]$. Dấu ? là',o:['$x - 2$','$x$','$x(x - 2)$','$x(x + 1)$'],d:2,g:'Mẫu được nhân với $x - 2$ nên tử cũng nhân với $x - 2$.'}},
    {t:'Quy tắc đổi dấu',
     h:`<p>Đổi dấu <b>cả tử và mẫu</b> thì được phân thức bằng phân thức đã cho: $[A|B] = [-A|-B]$.</p>
        <p>Hay dùng nhất: $a - b = -(b - a)$, nên $[a - b|b - a] = -1$.</p>`,
     saiHay:'Chỉ đổi dấu tử: $[x - 1|2 - x]$ không bằng $[1 - x|2 - x]$.',
     hoi:{q:'$[x - 3|3 - x]$ (với $x ≠ 3$) bằng',o:['1','0','$-1$','$x$'],d:2,g:'$3 - x = -(x - 3)$ nên phân thức bằng $-1$.'}},
    {t:'Rút gọn phân thức',
     h:`<ol><li>Phân tích tử và mẫu thành nhân tử.</li><li>Tìm nhân tử chung, đổi dấu nếu cần.</li><li>Chia cả tử và mẫu cho nhân tử chung.</li></ol>
        <p>Ví dụ $[x^2 - 4|x^2 + 2x] = [(x - 2)(x + 2)|x(x + 2)] = [x - 2|x]$.</p>`,
     saiHay:'Gạch bỏ từng hạng tử: $[x^2 + 3|x + 3]$ không rút gọn được thành $x$. Chỉ gạch được <b>nhân tử</b>, không gạch được hạng tử của một tổng.',
     hoi:{q:'Rút gọn $[2x + 6|x^2 - 9]$ được',o:['$[2|x + 3]$','$[2|x - 3]$','$[2x|x^2 - 3]$','$[1|x - 3]$'],d:1,g:'$[2(x + 3)|(x - 3)(x + 3)] = [2|x - 3]$.'}},
    {t:'Quy đồng mẫu thức',
     h:`<ol><li>Phân tích các mẫu thành nhân tử, tìm mẫu thức chung.</li><li>Tìm nhân tử phụ: mẫu thức chung chia cho từng mẫu.</li><li>Nhân cả tử và mẫu của mỗi phân thức với nhân tử phụ.</li></ol>
        <p>Ví dụ $[1|x - 1]$ và $[2|x^2 - 1]$ có mẫu thức chung $(x - 1)(x + 1)$: $[1|x - 1] = [x + 1|x^2 - 1]$.</p>`,
     hoi:{q:'Mẫu thức chung đơn giản nhất của $[1|2x]$ và $[1|x^2]$ là',o:['$2x^3$','$x^2$','$2x$','$2x^2$'],d:3,g:'Hệ số: 2. Biến $x$: lấy số mũ lớn nhất là 2.'}},
  ],
  nhoNhanh:[['Nhân, chia','Cả tử và mẫu với cùng một đa thức khác 0'],['Đổi dấu','$[A|B] = [-A|-B]$'],['Rút gọn','Phân tích thành nhân tử rồi mới gạch'],['Không được','Gạch hạng tử của một tổng']],
  dang:[
    {t:'Tính chất cơ bản, đổi dấu',ids:['m8-6-prop','m8-6-sign'],
     nhan:'Điền đa thức còn thiếu để hai phân thức bằng nhau, hoặc đổi dấu.',
     cach:['So hai mẫu: mẫu mới bằng mẫu cũ nhân với gì?','Nhân tử với đúng đa thức đó.','Đổi dấu thì đổi mọi hạng tử của cả tử và mẫu.'],
     vd:{de:'Tìm $P$ biết $[x + 2|x - 1] = [P|(x - 1)(x + 3)]$.',giai:['Mẫu được nhân với $x + 3$.','$P = (x + 2)(x + 3) = x^2 + 5x + 6$.']},
     sai:'Chỉ nhân mẫu, để nguyên tử.'},
    {t:'Rút gọn phân thức',ids:['m8-6-simpl','m8-6-sign2','m8-6-cube','m8-6-two','ds8-6-simpl','ds8r-22-simp'],
     nhan:'Có chữ “rút gọn”.',
     cach:['Phân tích tử và mẫu: đặt nhân tử chung, hằng đẳng thức.','Chia cả tử và mẫu cho nhân tử chung.','Thấy $a - b$ và $b - a$ thì đổi dấu.'],
     vd:{de:'Rút gọn $[x^2 - 6x + 9|9 - x^2]$.',giai:['Tử: $(x - 3)^2$.','Mẫu: $(3 - x)(3 + x) = -(x - 3)(x + 3)$.','Kết quả: $-[x - 3|x + 3] = [3 - x|x + 3]$.']},
     sai:'Gạch $x^2$ ở tử với $x^2$ ở mẫu.'},
    {t:'Tính giá trị sau khi rút gọn',ids:['t8-6-simplval','m8n5-22-val','m8-6-val','m8-6-zero','t8-6-val'],
     nhan:'Cho giá trị của biến, hoặc cho một hệ thức giữa $x$ và $y$.',
     cach:['Rút gọn rồi mới thay số.','Cho $ax = by$: rút $x$ theo $y$, thay vào, $y$ sẽ triệt tiêu.','Cho $x + [1|x]$ hoặc $x - [1|x]$: bình phương hai vế.'],
     vd:{de:'Cho $x = 2y$, $y ≠ 0$. Tính $[3x + y|x - y]$.',giai:['Thay $x = 2y$: $[6y + y|2y - y] = [7y|y]$.','$= 7$.']},
     sai:'Cho $y$ một giá trị rồi quên rằng kết quả phải đúng với mọi $y$.'},
  ],
  giai:{
    'm8-6-prop':['*'],'m8-6-sign':['*'],'m8-6-simpl':['*'],'m8-6-sign2':['*'],'m8-6-cube':['*'],'m8-6-two':['*'],'t8-6-simplval':['*'],'m8-6-val':['*'],'m8-6-zero':['*'],'t8-6-val':['*'],
    'm8n5-22-val':[['5x ≠|≠ [0-9]*y|= [0-9]+y',['Rút $x$ theo $y$ từ hệ thức đã cho rồi thay vào phân thức.','*']],['',['Bình phương hai vế để xuất hiện $x^2 + [1|x^2]$, rồi bình phương thêm lần nữa.','*']]],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
