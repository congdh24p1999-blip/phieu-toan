/* Bài học: Toán 10, Bài 26. Biến cố và định nghĩa cổ điển của xác suất. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,am,f}=require('./ki-hieu.js');
const A=i('A'),E=i('E'),Om='Ω',P=s=>`${i('P')}(${s})`,N=s=>`${i('n')}(${s})`,Ad=`<span class="ol">${A}</span>`;
module.exports={
  mon:'toan',lop:10,bai:26,ch:9,
  moTa:'Phép thử ngẫu nhiên, không gian mẫu, biến cố, biến cố đối, công thức cổ điển của xác suất và nguyên lí xác suất bé.',
  mucTieu:['Mô tả được không gian mẫu, đếm được số phần tử.','Phát biểu được biến cố đối.','Tính được xác suất trong các phép thử đơn giản.'],
  lyThuyet:[
    {t:'Không gian mẫu và biến cố',
     h:`<ul><li><b>Không gian mẫu</b> ${Om}: tập hợp tất cả các kết quả có thể xảy ra của phép thử.</li><li><b>Biến cố</b>: một tập con của ${Om}. Các phần tử của nó là các <b>kết quả thuận lợi</b>.</li><li>Biến cố chắc chắn là ${Om}, biến cố không thể là ∅.</li></ul><p>Ví dụ gieo một xúc xắc: ${Om} = {1; 2; 3; 4; 5; 6}. Biến cố “số chấm lớn hơn 4” là ${A} = {5; 6}.</p>`,
     hoi:{q:'Tung một đồng xu ba lần. Không gian mẫu có bao nhiêu phần tử?',o:['3','6','8','9'],d:2,g:'Mỗi lần 2 kết quả: 2 · 2 · 2 = 8.'}},
    {t:'Biến cố đối',
     h:`<p>Biến cố đối của ${E}, kí hiệu <span class="ol">${E}</span>, là biến cố “${E} không xảy ra”. Nó gồm mọi kết quả của ${Om} không thuộc ${E}.</p><p>Phủ định cho đúng:</p><ul><li>“có ít nhất một” ↔ “không có”</li><li>“tất cả đều” ↔ “có ít nhất một … không”</li><li>“lớn hơn 4” ↔ “nhỏ hơn hoặc bằng 4”</li></ul>`,
     saiHay:'Biến cố đối của “cả hai lần đều sấp” là “cả hai lần đều ngửa”. Sai: còn trường hợp một sấp một ngửa. Đúng phải là “có ít nhất một lần ngửa”.',
     hoi:{q:'Lấy 3 viên bi. Biến cố đối của “có ít nhất một viên đỏ” là',o:['Có đúng một viên đỏ','Cả ba viên đều đỏ','Không có viên đỏ nào','Có nhiều nhất một viên đỏ'],d:2,g:'Phủ định của “ít nhất một” là “không có”.'}},
    {t:'Định nghĩa cổ điển của xác suất',
     h:`<p>Khi các kết quả của ${Om} <b>đồng khả năng</b>:</p><p style="text-align:center;font-size:1.1em">${P(E)} = ${f(N(E),N(Om))}</p><ul><li>0 ≤ ${P(E)} ≤ 1, ${P(Om)} = 1, ${P('∅')} = 0</li><li>${P(`<span class="ol">${E}</span>`)} = 1 ${am} ${P(E)}</li></ul>`,
     hoi:{q:'Gieo hai xúc xắc. Có thể lấy Ω là các tổng 2; 3; …; 12 rồi tính P(tổng bằng 7) = 1/11 không?',o:['Được, vì có 11 tổng','Không, vì các tổng không đồng khả năng','Không, vì tổng 7 không xảy ra','Được, nếu xúc xắc cân đối'],d:1,g:'Tổng 7 có 6 cách, tổng 2 chỉ có 1 cách. Phải lấy Ω là 36 cặp số, P = 6/36 = 1/6.'}},
    {t:'Nguyên lí xác suất bé',
     h:`<p>Biến cố có xác suất <b>rất bé</b> thì trong một phép thử, thực tế có thể coi như không xảy ra. Mức nào là bé tuỳ từng tình huống: xác suất hỏng dù 0,1% vẫn là quá lớn, xác suất trễ xe 1% thì chấp nhận được.</p>`,
     hoi:{q:`${P(E)} = 0,35. Xác suất của biến cố đối là`,o:['0,35','0,65','1,35','0'],d:1,g:'1 − 0,35 = 0,65.'}},
  ],
  nhoNhanh:[[Om,'Tất cả các kết quả có thể'],['Kết quả thuận lợi','Kết quả làm biến cố xảy ra'],[P(E),`${N(E)} : ${N(Om)}`],['Biến cố đối',`Xác suất 1 ${am} ${P(E)}`],['Ít nhất một','Đối là không có'],['Điều kiện','Các kết quả đồng khả năng']],
  dang:[
    {t:'Không gian mẫu, biến cố, biến cố đối',ids:['k10-26-space','k10-26-comp','k10j-26-comp','k10q-26-fav','k10q-26-coins','t10j-26-count'],
     nhan:'Đề hỏi số phần tử, liệt kê kết quả thuận lợi, phát biểu biến cố đối.',
     cach:['Viết một kết quả của phép thử trông như thế nào (một số, một cặp số, một dãy S, N).','Đếm hoặc liệt kê.','Biến cố đối: phủ định cả câu, kiểm tra hai biến cố không trùng và phủ hết Ω.'],
     vd:{de:'Gieo xúc xắc hai lần. Liệt kê các kết quả thuận lợi cho biến cố “tổng số chấm bằng 5”.',giai:['Mỗi kết quả là cặp (lần 1; lần 2), không gian mẫu có 36 phần tử.','Các cặp có tổng 5: (1; 4), (2; 3), (3; 2), (4; 1).','Có 4 kết quả thuận lợi.']},
     sai:'Coi (1; 4) và (4; 1) là một. Lần gieo thứ nhất khác lần gieo thứ hai.'},
    {t:'Tính xác suất trong phép thử đơn giản',ids:['k10q-26-die','ds10-26-nb-prob','ds10j-26-kids','t10j-26-boxes','h10-26-the'],
     nhan:'Rút một thẻ, gieo một xúc xắc, tung vài đồng xu, rút mỗi hộp một thẻ.',
     cach:['Đếm n(Ω).','Đếm số kết quả thuận lợi.','Chia, rút gọn. Đề bảo làm tròn thì mới đổi ra số thập phân.'],
     vd:{de:'Hộp có 25 thẻ đánh số từ 1 đến 25. Rút một thẻ. Tính xác suất để số trên thẻ chia hết cho 4 hoặc chia hết cho 6.',giai:['Chia hết cho 4: 4; 8; 12; 16; 20; 24, có 6 số.','Chia hết cho 6: 6; 12; 18; 24, có 4 số. Trùng nhau: 12; 24.','Có 6 + 4 − 2 = 8 số. Xác suất 8 : 25 = 0,32.'.replace('−',am)]},
     sai:'Cộng 6 + 4 = 10 mà quên trừ hai số bị đếm hai lần.'},
  ],
  giai:{
    'k10-26-space':['*'],'k10-26-comp':['*'],'k10j-26-comp':['*'],'k10q-26-fav':['*'],'k10q-26-coins':['*'],'t10j-26-count':['*'],'k10q-26-die':['*'],'t10j-26-boxes':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
