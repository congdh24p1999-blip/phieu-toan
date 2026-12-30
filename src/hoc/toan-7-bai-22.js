/* Bài học: Toán 7, Bài 22. Đại lượng tỉ lệ thuận. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:22,ch:6,
  moTa:'Đại lượng tỉ lệ thuận, hệ số tỉ lệ, tính chất và các bài toán thực tế; có phương pháp giải, ví dụ và câu tự luyện.',
  mucTieu:['Nhận biết hai đại lượng tỉ lệ thuận, tìm được hệ số tỉ lệ.','Dùng tính chất để điền bảng, tính giá trị tương ứng.','Giải được bài toán thực tế về tỉ lệ thuận.'],
  lyThuyet:[
    {t:'Định nghĩa',
     h:`<p>Nếu $y = kx$ ($k$ là hằng số khác 0) thì ta nói <b>$y$ tỉ lệ thuận với $x$ theo hệ số tỉ lệ $k$</b>.</p>
        <p>Khi đó $x = [1|k]y$, nên $x$ cũng tỉ lệ thuận với $y$ theo hệ số tỉ lệ $[1|k]$.</p>`,
     saiHay:'Nhầm chiều của hệ số. “$y$ tỉ lệ thuận với $x$ theo hệ số $k$” là $k = y : x$, không phải $x : y$.',
     hoi:{q:'$y$ tỉ lệ thuận với $x$, khi $x = 4$ thì $y = 10$. Hệ số tỉ lệ của $y$ đối với $x$ là',o:['$0,4$','$40$','$6$','$2,5$'],d:3,g:'$k = y : x = 10 : 4 = 2,5$.'}},
    {t:'Tính chất',
     h:`<p>Hai đại lượng tỉ lệ thuận thì <b>tỉ số</b> hai giá trị tương ứng không đổi:</p><p>$[y_1|x_1] = [y_2|x_2] = … = k$</p><p>và tỉ số hai giá trị của đại lượng này bằng tỉ số hai giá trị tương ứng của đại lượng kia: $[y_1|y_2] = [x_1|x_2]$.</p>
        ${bang(['$x$','2','3','5'],[['$y$','8','12','20']])}
        <p>Trong bảng: $8 : 2 = 12 : 3 = 20 : 5 = 4$ nên $y$ tỉ lệ thuận với $x$.</p>`,
     saiHay:'Thấy $x$ tăng, $y$ tăng rồi kết luận tỉ lệ thuận. Phải kiểm tra <b>tỉ số</b> có không đổi không: tuổi của hai anh em cùng tăng nhưng không tỉ lệ thuận.',
     hoi:{q:'$x$ gấp 3 lần thì $y$ (tỉ lệ thuận với $x$)',o:['gấp 3 lần','giảm 3 lần','tăng thêm 3','không đổi'],d:0,g:'$y = kx$ nên $x$ gấp bao nhiêu lần, $y$ gấp bấy nhiêu lần.'}},
    {t:'Giải bài toán tỉ lệ thuận',
     h:`<p>5 lít xăng đi được 80 km. Đi 200 km cần bao nhiêu lít?</p>${bang(['Cách','Làm'],[['Rút về đơn vị','1 km cần $5 : 80 = 0,0625$ lít; 200 km cần $12,5$ lít'],['Tỉ lệ thức','$[x|200] = [5|80]$ nên $x = 12,5$']])}<p>Cách dùng tỉ lệ thức gọn hơn khi rút về đơn vị ra số lẻ.</p>`,
     hoi:{q:'3 m vải giá 210 nghìn đồng. 5 m vải cùng loại giá',o:['126 nghìn đồng','350 nghìn đồng','212 nghìn đồng','420 nghìn đồng'],d:1,g:'1 m giá 70 nghìn đồng, 5 m giá 350 nghìn đồng.'}},
  ],
  nhoNhanh:[['Công thức','$y = kx$'],['Hệ số','$k = y : x$, không đổi'],['Chiều ngược','$x$ theo $y$: hệ số $[1|k]$'],['Dấu hiệu','Gấp bao nhiêu lần, gấp bấy nhiêu lần']],
  dang:[
    {t:'Tìm hệ số tỉ lệ, giá trị tương ứng',ids:['m7-6-thuan-def','m7m-22-k','m7i-22-table','m7i-22-inv','ds7-6-thuan','ds7m-22-table'],
     nhan:'Cho một cặp giá trị của $x$, $y$, hỏi $k$ hoặc $y$ khi biết $x$.',
     cach:['Tính $k = y : x$.','Viết công thức $y = kx$.','Thay số để tìm giá trị còn lại.'],
     vd:{de:'$y$ tỉ lệ thuận với $x$, khi $x = 6$ thì $y = -9$. Tính $y$ khi $x = 10$.',giai:['$k = -9 : 6 = -1,5$.','$y = -1,5*10 = -15$.']},
     sai:'Tính $k = 6 : (-9)$.'},
    {t:'Bài toán thực tế',ids:['m7-6-thuan-calc','t7m-22-price','t7-6-thuan','ds7i-22-mass'],
     nhan:'Số tiền và số hàng, quãng đường và xăng, khối lượng và thể tích.',
     cach:['Nêu rõ hai đại lượng tỉ lệ thuận.','Lập tỉ lệ thức, để cùng đơn vị ở cùng vị trí.','Tính và ghi đơn vị.'],
     vd:{de:'2,5 kg cam ép được 1,2 lít nước. Muốn có 6 lít nước cần bao nhiêu kilôgam cam?',giai:['Khối lượng cam tỉ lệ thuận với lượng nước ép: $[x|6] = [2,5|1,2]$.','$x = 6*2,5 : 1,2 = 12,5$ (kg).']},
     sai:'Lập tỉ lệ thức lẫn lộn: $[x|6] = [1,2|2,5]$.'},
    {t:'Chia phần tỉ lệ thuận',ids:['t7-6-three','t7i-22-share'],
     nhan:'Chia tổng cho nhiều lớp, nhiều người, tỉ lệ thuận với số học sinh, số giờ làm.',
     cach:['Gọi các phần là $x$, $y$, $z$.','Lập dãy tỉ số bằng nhau với các số tỉ lệ.','Cộng tử, cộng mẫu để tìm giá trị chung.'],
     vd:{de:'Thưởng 780 nghìn đồng cho hai tổ theo số ngày công 5 và 8. Mỗi tổ được bao nhiêu?',giai:['$[x|5] = [y|8] = [780|13] = 60$.','Hai tổ được 300 và 480 nghìn đồng.']},
     sai:'Chia đều tổng cho số tổ.'},
  ],
  giai:{'m7-6-thuan-def':['*'],'m7m-22-k':['*'],'m7i-22-table':['*'],'m7i-22-inv':['*'],'m7-6-thuan-calc':['*'],'t7m-22-price':['*'],'t7-6-thuan':['*'],'t7-6-three':['Gọi số học sinh của ba lớp là x, y, z.','*'],'t7i-22-share':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
