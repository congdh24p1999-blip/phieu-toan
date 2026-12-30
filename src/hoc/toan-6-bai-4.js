/* Bài học: Toán 6, Bài 4. Phép cộng và phép trừ số tự nhiên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:4,ch:1,
  moTa:'Tính chất của phép cộng, phép trừ số tự nhiên, tính hợp lí, tìm số chưa biết và bài toán thực tế; câu tự luyện chấm ngay.',
  mucTieu:['Dùng được tính chất giao hoán, kết hợp để tính nhanh.','Tìm được số chưa biết trong phép cộng, phép trừ.','Giải được bài toán thực tế có cộng, trừ.'],
  lyThuyet:[
    {t:'Phép cộng và tính chất',
     h:`<p>$a + b = c$: $a$, $b$ là <b>số hạng</b>, $c$ là <b>tổng</b>.</p><ul><li>Giao hoán: $a + b = b + a$.</li><li>Kết hợp: $(a + b) + c = a + (b + c)$.</li><li>Cộng với 0: $a + 0 = a$.</li></ul>
        <p>Nhờ hai tính chất đầu, em được đổi chỗ và nhóm các số hạng <b>tuỳ ý</b> để có số tròn chục, tròn trăm.</p>`,
     hoi:{q:'Tính $117 + 68 + 23$ nhanh nhất bằng cách nhóm',o:['$(117 + 68) + 23$','$117 + (68 + 23)$','$(117 + 23) + 68$','không nhóm được'],d:2,g:'$117 + 23 = 140$ là số tròn chục, $140 + 68 = 208$.'}},
    {t:'Phép trừ',
     h:`<p>$a - b = c$: $a$ là <b>số bị trừ</b>, $b$ là <b>số trừ</b>, $c$ là <b>hiệu</b>. Trong tập hợp số tự nhiên, phép trừ $a - b$ chỉ thực hiện được khi $a ≥ b$.</p>
        <p>Tìm số chưa biết:</p><ul><li>$x + b = c$ thì $x = c - b$</li><li>$x - b = c$ thì $x = c + b$</li><li>$a - x = c$ thì $x = a - c$</li></ul>`,
     saiHay:'$a - x = c$ mà tính $x = a + c$. Số trừ bằng số bị trừ <b>trừ</b> hiệu.',
     hoi:{q:'Tìm $x$, biết $250 - x = 80$.',o:['330','170','180','70'],d:1,g:'$x = 250 - 80 = 170$.'}},
    {t:'Tính hợp lí',
     h:`<p>Tách một số để tạo số tròn: $89 + 76 = 89 + 11 + 65 = 100 + 65 = 165$.</p>
        <p>Tổng nhiều số cách đều: ghép số đầu với số cuối. $1 + 2 + … + 10$ có 5 cặp, mỗi cặp bằng 11, tổng bằng 55.</p>`,
     hoi:{q:'$35 + 97 + 65 + 3$ bằng',o:['200','190','210','199'],d:0,g:'$(35 + 65) + (97 + 3) = 100 + 100 = 200$.'}},
  ],
  nhoNhanh:[['Giao hoán, kết hợp','Đổi chỗ, nhóm tuỳ ý'],['Số bị trừ','Hiệu cộng số trừ'],['Số trừ','Số bị trừ trừ hiệu'],['Tính nhanh','Ghép thành số tròn']],
  dang:[
    {t:'Tính nhanh bằng tính chất',ids:['m6f-4-fill','t6f-4-quick','t6-4-sum','ds6f-4-prop'],
     nhan:'Có chữ “tính hợp lí”, “tính nhanh”, hoặc tổng nhiều số cách đều.',
     cach:['Tìm hai số có chữ số tận cùng cộng lại bằng 10.','Nhóm chúng trước.','Tổng cách đều: số số hạng = (cuối − đầu) : khoảng cách + 1; tổng = (đầu + cuối) · số số hạng : 2.'],
     vd:{de:'Tính $S = 4 + 7 + 10 + … + 61$.',giai:['Khoảng cách là 3, số số hạng: $(61 - 4) : 3 + 1 = 20$.','$S = (4 + 61)*20 : 2 = 650$.']},
     sai:'Đếm thiếu một số hạng vì quên cộng 1.'},
    {t:'Tìm số chưa biết',ids:['m6f-4-x','ds6r-4-eq'],
     nhan:'Có $x$ trong phép cộng hoặc phép trừ.',
     cach:['Xem $x$ là số hạng, số bị trừ hay số trừ.','Dùng đúng quy tắc của vai trò đó.','Thay lại để thử.'],
     vd:{de:'Tìm $x$, biết $(x + 24) - 51 = 100$.',giai:['$x + 24 = 100 + 51 = 151$.','$x = 151 - 24 = 127$.','Thử lại: $127 + 24 - 51 = 100$.']},
     sai:'Coi $x$ trong $300 - x$ là số bị trừ.'},
    {t:'Bài toán thực tế',ids:['m6f-4-pop','m6f-4-airport','t6r-4-shop'],
     nhan:'Dân số tăng, giảm; số lượng các phần và tổng; “nhiều hơn”, “ít hơn”.',
     cach:['Viết ra số đã biết và số cần tìm.','“Tăng, nhiều hơn” thì cộng; “giảm, ít hơn, còn lại” thì trừ.','Kiểm tra kết quả có hợp lí với đề không.'],
     vd:{de:'Buổi sáng cửa hàng bán 145 kg gạo, buổi chiều bán ít hơn buổi sáng 38 kg. Cả ngày bán bao nhiêu?',giai:['Buổi chiều: $145 - 38 = 107$ (kg).','Cả ngày: $145 + 107 = 252$ (kg).']},
     sai:'Trả lời 107 kg, là số của riêng buổi chiều.'},
  ],
  giai:{'m6f-4-fill':['*'],'t6f-4-quick':['Nhóm các số có tổng tròn chục, tròn trăm.','*'],'t6-4-sum':['*'],'m6f-4-x':['*'],'m6f-4-pop':['*','=>'],'m6f-4-airport':['Lấy tổng trừ đi hai số đã biết.','*'],'t6r-4-shop':['*']},
  bo:['k6-4-quick','k6nc-4-odd','ds6-4-real'],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
