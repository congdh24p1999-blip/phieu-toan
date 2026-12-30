/* Bài học: Toán 8, Bài 31. Cách tính xác suất của biến cố bằng tỉ số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:31,ch:8,
  moTa:'Kết quả đồng khả năng, tính xác suất bằng tỉ số, gieo hai xúc xắc, thêm bi vào hộp; cách giải và câu tự luyện chấm ngay.',
  mucTieu:['Biết khi nào các kết quả là đồng khả năng.','Tính được xác suất bằng tỉ số.','Tìm ngược số vật khi biết xác suất.'],
  lyThuyet:[
    {t:'Công thức tính xác suất',
     h:`<p>Khi các kết quả có thể là <b>đồng khả năng</b>:</p><p style="text-align:center;font-size:1.05em">$P(E) = $ <span class="fr"><span>số kết quả thuận lợi cho <i>E</i></span><span>số kết quả có thể</span></span></p>
        <p>Trình bày bốn bước: đếm kết quả có thể; nêu lí do đồng khả năng; đếm kết quả thuận lợi; lập tỉ số.</p>`,
     saiHay:'Quên kiểm tra đồng khả năng. Túi có 3 bi đỏ, 1 bi xanh thì xác suất lấy bi đỏ là $[3|4]$, không phải $[1|2]$.',
     hoi:{q:'Hộp có 12 thẻ đánh số 1 đến 12. Xác suất rút được thẻ ghi số chia hết cho 4 là',o:['$[1|3]$','$[1|4]$','$[3|4]$','$[1|12]$'],d:1,g:'4; 8; 12: có 3 kết quả, $[3|12] = [1|4]$.'}},
    {t:'Giá trị của xác suất',
     h:`<ul><li>Xác suất luôn từ 0 đến 1.</li><li>Biến cố <b>không thể</b>: xác suất 0. Biến cố <b>chắc chắn</b>: xác suất 1.</li><li>Xác suất để $E$ <b>không</b> xảy ra bằng $1 - P(E)$.</li></ul>`,
     hoi:{q:'Số nào không thể là xác suất của một biến cố?',o:['0,9','$[3|7]$','0','$[5|4]$'],d:3,g:'$[5|4] > 1$.'}},
    {t:'Gieo hai lần',
     h:`<p>Gieo xúc xắc hai lần: mỗi kết quả là một cặp có thứ tự, có 6 · 6 = <b>36</b> kết quả đồng khả năng. $(1; 2)$ và $(2; 1)$ là hai kết quả khác nhau.</p>
        <p>Tung đồng xu hai lần có 4 kết quả: SS, SN, NS, NN. Tung ba lần có 8 kết quả.</p>`,
     saiHay:'Coi các tổng 2; 3; …; 12 là đồng khả năng. Tổng 7 có 6 cặp, tổng 2 chỉ có 1 cặp.',
     hoi:{q:'Tung đồng xu hai lần. Xác suất có đúng một mặt sấp là',o:['$[1|2]$','$[1|4]$','$[1|3]$','$[3|4]$'],d:0,g:'SN và NS: $[2|4] = [1|2]$.'}},
  ],
  nhoNhanh:[['Xác suất','Thuận lợi : có thể, khi đồng khả năng'],['Khoảng giá trị','Từ 0 đến 1'],['Không xảy ra','$1 - P(E)$'],['Hai lần gieo xúc xắc','36 kết quả'],['Số vật màu $A$','Tổng · xác suất']],
  dang:[
    {t:'Tính xác suất một lần thử',ids:['m8-8-certain','m8-8-range','m8-8-prob','m8-8-balls','m8-8-wheel','m8-8-class','m8-8-twodig','t8-8-prob','ds8-8-dice','ds8-8-box'],
     nhan:'Rút thẻ, lấy bi, quay vòng quay, chọn một người, chọn một số.',
     cach:['Đếm số kết quả có thể (tổng số vật).','Đếm số kết quả thuận lợi.','Lập tỉ số, rút gọn.'],
     vd:{de:'Chọn ngẫu nhiên một số có hai chữ số. Tính xác suất số đó chia hết cho 9.',giai:['Có 90 số từ 10 đến 99, đồng khả năng.','18; 27; …; 99: (99 − 18) : 9 + 1 = 10 số.','Xác suất: $[10|90] = [1|9]$.']},
     sai:'Lấy bi đỏ chia cho số bi còn lại thay vì chia cho tổng.'},
    {t:'Gieo hai lần',ids:['m8-8-dice2','m8-8-coin','t8-8-two'],
     nhan:'Gieo xúc xắc hoặc tung đồng xu nhiều lần liên tiếp.',
     cach:['Số kết quả có thể: 36 với hai lần gieo xúc xắc; $2^n$ với $n$ lần tung đồng xu.','Liệt kê các cặp có thứ tự.','Lập tỉ số.'],
     vd:{de:'Gieo xúc xắc hai lần. Tính xác suất tổng số chấm bằng 5.',giai:['Có 36 kết quả đồng khả năng.','Thuận lợi: (1; 4), (2; 3), (3; 2), (4; 1), có 4 kết quả.','Xác suất: $[4|36] = [1|9]$.']},
     sai:'Đếm (1; 4) và (4; 1) là một.'},
    {t:'Biết xác suất, tìm số vật',ids:['m8-8-compl','m8-8-add','t8-8-add'],
     nhan:'Cho xác suất, hỏi trong hộp có bao nhiêu hoặc phải thêm bao nhiêu.',
     cach:['Số vật = tổng · xác suất.','Bài “thêm vào”: gọi số thêm là $x$, cả tử và mẫu cùng tăng $x$.','Giải phương trình, trả lời.'],
     vd:{de:'Hộp có 5 bi đỏ, 1 bi xanh. Thêm bao nhiêu bi xanh để xác suất lấy bi xanh bằng $[1|2]$?',giai:['Thêm $x$ bi xanh: có $1 + x$ bi xanh trong $6 + x$ bi.','$[1 + x|6 + x] = [1|2]$ nên $2 + 2x = 6 + x$.','$x = 4$.']},
     sai:'Chỉ tăng số bi xanh mà quên tổng số bi cũng tăng.'},
  ],
  giai:{
    'm8-8-certain':['*'],'m8-8-range':['*'],'m8-8-prob':['*'],'m8-8-balls':['*'],'m8-8-wheel':['*'],'m8-8-class':['*'],'m8-8-twodig':['*'],'t8-8-prob':['*'],'m8-8-dice2':['*'],'m8-8-coin':['*'],'t8-8-two':['*'],'m8-8-compl':['*'],'m8-8-add':['*'],'t8-8-add':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
