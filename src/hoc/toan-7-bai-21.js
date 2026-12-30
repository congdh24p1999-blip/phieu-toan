/* Bài học: Toán 7, Bài 21. Tính chất của dãy tỉ số bằng nhau. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:7,bai:21,ch:6,
  moTa:'Tính chất của dãy tỉ số bằng nhau, tìm hai, ba số khi biết tổng hoặc hiệu, chia một số theo tỉ lệ; tự luyện chấm máy.',
  mucTieu:['Nhớ tính chất của dãy hai, ba tỉ số bằng nhau.','Tìm được các số khi biết tỉ số và tổng, hiệu, tích.','Chia được một đại lượng thành các phần tỉ lệ với các số cho trước.'],
  lyThuyet:[
    {t:'Tính chất của hai tỉ số bằng nhau',
     h:`<p>Từ $[a|b] = [c|d]$ suy ra</p><p><b>$[a|b] = [c|d] = [a + c|b + d] = [a - c|b - d]$</b> (các mẫu khác 0).</p>
        <p>Tử cộng thì mẫu cộng, tử trừ thì mẫu trừ, đúng thứ tự.</p>`,
     saiHay:'Tử lấy hiệu mà mẫu lấy tổng: $[x|5] = [y|3] = [x - y|5 + 3]$ là sai.',
     hoi:{q:'$[x|7] = [y|4]$ và $x - y = 6$. Mỗi tỉ số bằng',o:['$[6|11]$','$2$','$3$','$[1|2]$'],d:1,g:'$[x - y|7 - 4] = [6|3] = 2$.'}},
    {t:'Dãy ba tỉ số bằng nhau',
     h:`<p>$[a|b] = [c|d] = [e|f] = [a + c + e|b + d + f] = [a - c + e|b - d + f]$</p>
        <p>Khi $[x|2] = [y|3] = [z|5]$ ta còn viết $x : y : z = 2 : 3 : 5$, đọc là $x, y, z$ <b>tỉ lệ với</b> 2; 3; 5.</p>
        <p>Có hệ số đi kèm thì nhân cả tử và mẫu trước: $[x|2] = [2x|4]$.</p>`,
     saiHay:'Tổng là $x + y - z$ mà mẫu vẫn cộng cả ba. Dấu ở mẫu phải theo đúng dấu ở tử.',
     hoi:{q:'$[x|2] = [y|3] = [z|4]$ và $x + y - z = 5$. Khi đó $x$ bằng',o:['$10$','$5$','$[10|9]$','$2$'],d:0,g:'Tỉ số bằng $[5|2 + 3 - 4] = 5$ nên $x = 2*5 = 10$.'}},
    {t:'Chia theo tỉ lệ',
     h:`<ol><li>Gọi các phần là $x$, $y$, $z$; viết dãy tỉ số bằng nhau và tổng (hoặc hiệu).</li><li>Áp dụng tính chất để tìm giá trị chung.</li><li>Nhân ngược lại để có từng phần.</li><li>Thử lại tổng, trả lời.</li></ol>`,
     hoi:{q:'Chia 60 thành hai phần tỉ lệ với 1 và 4. Phần lớn là',o:['$15$','$12$','$45$','$48$'],d:3,g:'Mỗi phần nhỏ: $60 : 5 = 12$. Phần lớn: $4*12 = 48$.'}},
  ],
  nhoNhanh:[['Tử cộng, mẫu cộng','$[x|a] = [y|b] = [x + y|a + b]$'],['Tử trừ, mẫu trừ','$[x|a] = [y|b] = [x - y|a - b]$'],['Biết tích','Đặt giá trị chung là $k$'],['Thử lại','Cộng (trừ) các số tìm được']],
  dang:[
    {t:'Tìm hai số khi biết tổng hoặc hiệu',ids:['m7-6-seq','m7m-21-sum','m7m-21-diff','t7-6-seq','ds7-6-prop'],
     nhan:'Cho $[x|a] = [y|b]$ và $x + y$ hoặc $x - y$.',
     cach:['Chọn tổng hay hiệu theo đề.','Tính giá trị chung của các tỉ số.','Nhân với mẫu để có $x$, $y$.'],
     vd:{de:'Tìm $x$, $y$ biết $[x|9] = [y|4]$ và $x - y = 35$.',giai:['$[x|9] = [y|4] = [x - y|9 - 4] = [35|5] = 7$.','$x = 9*7 = 63$; $y = 4*7 = 28$.']},
     sai:'Tìm xong giá trị chung rồi dừng, coi đó là $x$.'},
    {t:'Chia một số thành các phần tỉ lệ',ids:['m7-6-parts','t7-6-three'],
     nhan:'Có chữ “tỉ lệ với”, biết tổng.',
     cach:['Lập dãy tỉ số bằng nhau.','Chia tổng cho tổng các số tỉ lệ.','Hỏi hơn kém thì lấy hiệu các phần.'],
     vd:{de:'Ba bạn góp vốn tỉ lệ với 2; 3; 5, tổng 900 nghìn đồng. Bạn góp nhiều nhất góp bao nhiêu?',giai:['$[x|2] = [y|3] = [z|5] = [900|10] = 90$.','Nhiều nhất: $5*90 = 450$ (nghìn đồng).']},
     sai:'Lấy 900 chia 3.'},
    {t:'Ba số, có hệ số hoặc điều kiện khác',ids:['k7nc-21-eq','t7n4-21-ratio','t7nc-21-xy','ds7n5-21-chain','ds7m-21-three'],
     nhan:'Đề cho $ax = by = cz$, cho $x + y - 2z$, hoặc cho tích $xy$.',
     cach:['$ax = by = cz$: chia cả ba cho bội chung của $a$, $b$, $c$ để thành dãy tỉ số.','Có hệ số: nhân tử và mẫu với hệ số đó.','Biết tích: đặt giá trị chung là $k$, thay vào tích để tìm $k$.'],
     vd:{de:'Tìm $x$, $y$ dương biết $[x|2] = [y|3]$ và $xy = 54$.',giai:['Đặt $[x|2] = [y|3] = k$ $(k > 0)$: $x = 2k$, $y = 3k$.','$6k^2 = 54$ nên $k^2 = 9$, $k = 3$.','$x = 6$, $y = 9$.']},
     sai:'Biết tích mà viết $[x|2] = [y|3] = [xy|6]$. Không có tính chất này.'},
  ],
  giai:{'m7-6-seq':['*'],'m7m-21-sum':['*'],'m7m-21-diff':['*'],'t7-6-seq':['*'],'m7-6-parts':['*'],'t7-6-three':['Gọi số học sinh của ba lớp là x, y, z.','*'],'k7nc-21-eq':['Chia các tích cho cùng một số để đưa về dãy tỉ số bằng nhau.','*'],'t7n4-21-ratio':['*'],'t7nc-21-xy':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
