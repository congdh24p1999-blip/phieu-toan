/* Bài học: Toán 6, Bài 3. Thứ tự trong tập hợp các số tự nhiên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{trucDiem}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:3,ch:1,
  moTa:'Tia số, so sánh hai số tự nhiên, số liền trước và liền sau, dấu ≤ và ≥; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['So sánh được hai số tự nhiên.','Tìm được số liền trước, số liền sau.','Đọc đúng dấu ≤, ≥ và đếm được các số trong một khoảng.'],
  lyThuyet:[
    {t:'Tia số và thứ tự',
     h:`<p>Mỗi số tự nhiên được biểu diễn bởi một điểm trên <b>tia số</b> gốc $O$.</p>${trucDiem('Tia số có các điểm 3 và 7',0,9,[[3,'a'],[7,'b']])}
        <p>Nếu $a < b$ thì điểm $a$ nằm <b>bên trái</b> điểm $b$ trên tia số nằm ngang.</p>
        <p><b>Tính chất bắc cầu:</b> nếu $a < b$ và $b < c$ thì $a < c$.</p>`,
     hoi:{q:'Trên tia số nằm ngang, điểm 25 nằm ở đâu so với điểm 18?',o:['Bên trái','Bên phải','Trùng nhau','Không xác định được'],d:1,g:'$25 > 18$ nên điểm 25 nằm bên phải.'}},
    {t:'So sánh hai số tự nhiên',
     h:`<ul><li>Số nào có <b>nhiều chữ số hơn</b> thì lớn hơn.</li><li>Số chữ số bằng nhau thì so từng hàng <b>từ trái sang phải</b>, dừng ở hàng đầu tiên khác nhau.</li></ul>
        <p>Ví dụ: 52 517 và 52 571 giống nhau đến hàng trăm; ở hàng chục $1 < 7$ nên 52 517 < 52 571.</p>`,
     hoi:{q:'Số nào lớn nhất?',o:['9 899','10 001','9 989','9 998'],d:1,g:'10 001 có 5 chữ số, ba số kia chỉ có 4 chữ số.'}},
    {t:'Số liền trước, liền sau',
     h:`<p>Mỗi số tự nhiên có đúng một <b>số liền sau</b> (cộng 1). Mọi số khác 0 có một <b>số liền trước</b> (trừ 1).</p>
        <p>Số 0 là số tự nhiên nhỏ nhất và không có số tự nhiên liền trước. Không có số tự nhiên lớn nhất.</p>
        <p>Ba số tự nhiên liên tiếp có dạng $n$; $n + 1$; $n + 2$.</p>`,
     saiHay:'Cho 1 là số tự nhiên nhỏ nhất.',
     hoi:{q:'Số liền trước của 7 000 là',o:['6 999','7 001','6 990','6 900'],d:0,g:'$7 000 - 1 = 6 999$.'}},
    {t:'Dấu ≤ và ≥',
     h:`<p>$a ≤ b$ nghĩa là $a < b$ <b>hoặc</b> $a = b$. $a ≥ b$ nghĩa là $a > b$ hoặc $a = b$.</p>
        <p>$3 ≤ x < 7$: $x$ nhận 3; 4; 5; 6. Lấy cả 3, không lấy 7.</p>`,
     saiHay:'Không để ý dấu bằng ở mỗi đầu nên đếm thừa hoặc thiếu một số.',
     hoi:{q:'Có bao nhiêu số tự nhiên $x$ thoả mãn $12 ≤ x < 20$?',o:['7','9','8','6'],d:2,g:'Từ 12 đến 19 có $19 - 12 + 1 = 8$ số.'}},
  ],
  nhoNhanh:[['Tia số','Số nhỏ hơn nằm bên trái'],['So sánh','Số chữ số trước, rồi từng hàng từ trái'],['Liền sau, liền trước','Cộng 1, trừ 1'],['≤, ≥','Lấy cả đầu mút']],
  dang:[
    {t:'So sánh, số liền trước, liền sau',ids:['k6-3-order','k6x-3-cmp','m6f-3-prev','m6f-3-height','ds6x-3-order','ds6f-3-axis'],
     nhan:'Hỏi khẳng định so sánh nào đúng, số liền trước hoặc liền sau, thứ tự trên tia số.',
     cach:['Đếm số chữ số trước.','Cùng số chữ số thì so từ hàng cao nhất.','Liền sau cộng 1, liền trước trừ 1; để ý khi phải nhớ qua hàng.'],
     vd:{de:'Tìm số liền sau của 38 999 và số liền trước của 38 000.',giai:['$38 999 + 1 = 39 000$.','$38 000 - 1 = 37 999$.']},
     sai:'Số liền trước của 38 000 viết thành 38 999.'},
    {t:'Đếm các số thoả mãn điều kiện',ids:['k6x-3-between','m6f-3-star','t6x-3-count'],
     nhan:'Cho $a < x ≤ b$, hỏi có bao nhiêu số $x$ hoặc liệt kê.',
     cach:['Xác định số nhỏ nhất và lớn nhất được lấy, chú ý dấu < hay ≤.','Số các số = lớn nhất − nhỏ nhất + 1.','Điều kiện về chữ số thì liệt kê theo từng chữ số hàng chục.'],
     vd:{de:'Có bao nhiêu số tự nhiên $x$ thoả mãn $25 < x ≤ 60$?',giai:['Số nhỏ nhất là 26, lớn nhất là 60.','$60 - 26 + 1 = 35$ số.']},
     sai:'Lấy cả 25 dù đề ghi dấu <.'},
    {t:'Số lớn nhất, nhỏ nhất lập từ các chữ số',ids:['m6f-3-four','t6r-3-maxmin'],
     nhan:'Yêu cầu số lớn nhất hoặc nhỏ nhất có một số chữ số khác nhau.',
     cach:['Số lớn nhất: chọn chữ số lớn nhất còn lại từ hàng cao xuống thấp.','Số nhỏ nhất: hàng đầu chọn chữ số nhỏ nhất <b>khác 0</b>, sau đó dùng 0 rồi tăng dần.'],
     vd:{de:'Từ các chữ số 0; 4; 7; 2, viết số nhỏ nhất và lớn nhất có bốn chữ số khác nhau.',giai:['Nhỏ nhất: hàng nghìn là 2 (khác 0), rồi 0; 4; 7. Được 2 047.','Lớn nhất: 7; 4; 2; 0. Được 7 420.']},
     sai:'Viết số nhỏ nhất là 0 247.'},
    {t:'Số tự nhiên liên tiếp, đếm chữ số',ids:['t6f-3-three','t6x-3-digits'],
     nhan:'Cho tổng ba số liên tiếp, hoặc hỏi số chữ số khi viết một dãy số.',
     cach:['Ba số liên tiếp có tổng $S$ thì số ở giữa bằng $S : 3$.','Đếm chữ số: chia nhóm số có 1, 2, 3 chữ số.'],
     vd:{de:'Ba số tự nhiên liên tiếp có tổng 96. Tìm ba số đó.',giai:['Số ở giữa: $96 : 3 = 32$.','Ba số là 31; 32; 33.']},
     sai:'Trả lời số ở giữa trong khi đề hỏi số nhỏ nhất hoặc lớn nhất.'},
  ],
  giai:{'k6-3-order':['*'],'k6x-3-cmp':['*'],'m6f-3-prev':['Liền sau thì cộng 1, liền trước thì trừ 1.','*'],'m6f-3-height':['*','=>'],'k6x-3-between':['*'],'m6f-3-star':['*','=>'],'t6x-3-count':['*'],'m6f-3-four':['*','=>'],'t6r-3-maxmin':['*'],'t6f-3-three':['*'],'t6x-3-digits':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
