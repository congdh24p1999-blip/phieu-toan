/* Bài học: Toán 6, Bài 1. Tập hợp. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:1,ch:1,
  moTa:'Tập hợp, phần tử, kí hiệu thuộc và không thuộc, hai cách mô tả một tập hợp, đếm số phần tử; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Dùng đúng kí hiệu ∈, ∉.','Viết được một tập hợp bằng hai cách.','Đếm được số phần tử của một tập hợp.'],
  lyThuyet:[
    {t:'Tập hợp và phần tử',
     h:`<p>Một <b>tập hợp</b> gồm những đối tượng nhất định, mỗi đối tượng là một <b>phần tử</b>. Tên tập hợp viết bằng chữ cái in hoa.</p>
        <p>Cho $A$ = {2; 4; 6; 8}:</p><ul><li>4 là phần tử của $A$, viết $4 ∈ A$ (4 thuộc $A$).</li><li>5 không là phần tử của $A$, viết $5 ∉ A$ (5 không thuộc $A$).</li></ul>`,
     saiHay:'Dùng ∈ giữa hai tập hợp. Kí hiệu này chỉ đứng giữa <b>một phần tử</b> và một tập hợp.',
     hoi:{q:'Cho $B$ = {a; b; c}. Cách viết nào đúng?',o:['a ∉ $B$','d ∈ $B$','c ∈ $B$','b ∉ $B$'],d:2,g:'c có trong dấu ngoặc của $B$ nên c ∈ $B$.'}},
    {t:'Hai cách mô tả một tập hợp',
     h:`<ul><li><b>Liệt kê các phần tử:</b> viết trong dấu { }, ngăn cách bằng dấu “;”, thứ tự tuỳ ý, mỗi phần tử chỉ viết <b>một lần</b>. Ví dụ $A$ = {0; 1; 2; 3}.</li>
        <li><b>Nêu dấu hiệu đặc trưng:</b> $A$ = {$x$ ∈ ℕ | $x < 4$}, đọc là “$A$ gồm các số tự nhiên $x$ sao cho $x$ nhỏ hơn 4”.</li></ul>`,
     saiHay:'Tập hợp các chữ cái của từ “HOA HOC” viết thành {H; O; A; H; O; C}. Chữ H và O chỉ được viết một lần: {H; O; A; C}.',
     hoi:{q:'Tập hợp các chữ cái của từ “TOAN HOC” có mấy phần tử?',o:['7','6','5','8'],d:1,g:'Các chữ khác nhau: T, O, A, N, H, C. Chữ O lặp lại chỉ tính một lần.'}},
    {t:'Hai tập hợp ℕ và ℕ*',
     h:`<p>ℕ = {0; 1; 2; 3; …} là tập hợp các <b>số tự nhiên</b>.</p><p>ℕ* = {1; 2; 3; …} là tập hợp các số tự nhiên <b>khác 0</b>.</p>
        <p>Vì thế {$x$ ∈ ℕ | $x < 3$} = {0; 1; 2}, còn {$x$ ∈ ℕ* | $x < 3$} = {1; 2}.</p>`,
     saiHay:'Quên số 0 khi đề cho $x$ ∈ ℕ.',
     hoi:{q:'Tập hợp {$x$ ∈ ℕ* | $x ≤ 4$} viết bằng cách liệt kê là',o:['{0; 1; 2; 3; 4}','{1; 2; 3}','{0; 1; 2; 3}','{1; 2; 3; 4}'],d:3,g:'ℕ* không có số 0, dấu ≤ thì lấy cả 4.'}},
    {t:'Đếm số phần tử',
     h:`<p>Các số viết theo thứ tự và <b>cách đều nhau</b> thì đếm bằng công thức:</p><p>Số phần tử = (số cuối − số đầu) : khoảng cách + 1.</p>
        <p>Các số chẵn từ 10 đến 50: $(50 - 10) : 2 + 1 = 21$ số.</p>`,
     saiHay:'Quên cộng 1. Từ 3 đến 7 có 5 số chứ không phải $7 - 3 = 4$ số.',
     hoi:{q:'Tập hợp các số tự nhiên từ 15 đến 40 có bao nhiêu phần tử?',o:['25','26','24','27'],d:1,g:'$40 - 15 + 1 = 26$.'}},
  ],
  nhoNhanh:[['Kí hiệu','Phần tử ∈ tập hợp'],['Liệt kê','Mỗi phần tử viết một lần'],['ℕ và ℕ*','ℕ có số 0, ℕ* không có'],['Số phần tử','(cuối − đầu) : khoảng cách + 1']],
  dang:[
    {t:'Dùng kí hiệu ∈, ∉',ids:['k6-1-set','t6f-1-in','ds6-1-set','ds6f-1-two'],
     nhan:'Cho một hoặc hai tập hợp, hỏi phần tử nào thuộc, không thuộc.',
     cach:['Tập hợp cho bằng dấu hiệu thì liệt kê ra trước.','Tìm từng phần tử trong danh sách: có thì ∈, không có thì ∉.'],
     vd:{de:'Cho $A$ = {$x$ ∈ ℕ | $x$ chia hết cho 3, $x < 15$}. Trong các số 0; 6; 10; 15, số nào thuộc $A$?',giai:['$A$ = {0; 3; 6; 9; 12}.','0 ∈ $A$, 6 ∈ $A$.','10 ∉ $A$ vì 10 không chia hết cho 3; 15 ∉ $A$ vì 15 không nhỏ hơn 15.']},
     sai:'Nhận cả số ở đầu mút khi đề ghi dấu <.'},
    {t:'Viết tập hợp bằng hai cách',ids:['k6-1-list','k6x-1-digits','m6f-1-desc','m6f-1-word','m6f-1-month'],
     nhan:'Cho dấu hiệu, yêu cầu liệt kê; hoặc cho danh sách, hỏi dấu hiệu đặc trưng.',
     cach:['Từ dấu hiệu sang liệt kê: xem $x$ ∈ ℕ hay ℕ*, xem dấu < hay ≤ ở hai đầu.','Từ liệt kê sang dấu hiệu: tìm điểm chung của các phần tử, rồi thử lại với phần tử đầu và cuối.','Phần tử lặp lại chỉ viết một lần.'],
     vd:{de:'Viết tập hợp $M$ = {$x$ ∈ ℕ | $7 < x ≤ 11$} bằng cách liệt kê các phần tử.',giai:['$7 < x$ nên bắt đầu từ 8.','$x ≤ 11$ nên lấy cả 11.','$M$ = {8; 9; 10; 11}.']},
     sai:'Viết {5; 7; 5; 1} cho tập hợp chữ số của số 5 751. Đúng là {5; 7; 1}.'},
    {t:'Đếm số phần tử của tập hợp số',ids:['k6-1-count','t6x-1-mult','t6f-1-dsum','ds6r-1-even'],
     nhan:'Hỏi tập hợp có bao nhiêu phần tử: số chẵn, số lẻ, bội của một số trong một khoảng.',
     cach:['Tìm số nhỏ nhất và số lớn nhất thật sự nằm trong tập hợp.','Tìm khoảng cách giữa hai số liền nhau.','Dùng công thức (cuối − đầu) : khoảng cách + 1.'],
     vd:{de:'Tập hợp các số tự nhiên lẻ lớn hơn 20 và nhỏ hơn 60 có bao nhiêu phần tử?',giai:['Số lẻ nhỏ nhất là 21, lớn nhất là 59.','Hai số lẻ liền nhau cách nhau 2 đơn vị.','$(59 - 21) : 2 + 1 = 20$ phần tử.']},
     sai:'Lấy 20 và 60 làm số đầu, số cuối dù chúng không thuộc tập hợp.'},
  ],
  giai:{'k6-1-set':['Phần tử có trong dấu ngoặc thì dùng ∈, không có thì dùng ∉.','*','=>'],'k6-1-list':['*','=>'],'k6x-1-digits':['*'],'m6f-1-desc':['*','=>'],'m6f-1-word':['*','=>'],'m6f-1-month':['*'],
    'k6-1-count':['*'],'t6x-1-mult':['*'],'t6f-1-dsum':['*'],'t6f-1-in':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
