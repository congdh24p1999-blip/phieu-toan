/* Bài học: Toán 9, Bài 1. Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,y,a,b,c,am,he,giua,f}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports={
  mon:'toan',lop:9,bai:1,ch:1,sim:'hethang',
  moTa:'Phương trình bậc nhất hai ẩn, nghiệm và đường thẳng biểu diễn nghiệm, hệ hai phương trình và nghiệm của hệ, có mô phỏng hai đường thẳng.',
  mucTieu:['Nhận ra phương trình, hệ phương trình bậc nhất hai ẩn.','Kiểm tra được một cặp số có phải là nghiệm hay không.','Viết nghiệm tổng quát, biết tập nghiệm là một đường thẳng.'],
  lyThuyet:[
    {t:'Phương trình bậc nhất hai ẩn',
     h:`<p>Phương trình bậc nhất hai ẩn ${x} và ${y} là hệ thức dạng <b>${a}${x} + ${b}${y} = ${c}</b>, trong đó ${a}, ${b}, ${c} là các số đã biết và ${a} ≠ 0 hoặc ${b} ≠ 0.</p>
        <p>Chỉ cần <b>một trong hai</b> hệ số khác 0. Vì vậy 0${x} + 2${y} = 6 vẫn là phương trình bậc nhất hai ẩn, còn 0${x} + 0${y} = 3 thì không.</p>
        <p>Cặp số (${x}<sub>0</sub>; ${y}<sub>0</sub>) là <b>nghiệm</b> nếu thay ${x} = ${x}<sub>0</sub>, ${y} = ${y}<sub>0</sub> thì hai vế bằng nhau. Ví dụ (2; ${am}1) là một nghiệm của 4${x} + 3${y} = 5 vì 4 · 2 + 3 · (${am}1) = 5.</p>`,
     saiHay:`Đổi chỗ hai số trong cặp. Số đứng trước luôn là ${x}, số đứng sau luôn là ${y}: (2; ${am}1) khác (${am}1; 2).`,
     hoi:{q:`Cặp số nào là nghiệm của phương trình 2${x} ${am} ${y} = 5?`,o:[`(1; 3)`,`(3; 1)`,`(${am}1; 7)`,`(2; 1)`],d:1,g:`2 · 3 ${am} 1 = 5. Với (1; 3): 2 · 1 ${am} 3 = ${am}1, không bằng 5.`}},
    {t:'Nghiệm tổng quát',
     h:`<p>Phương trình bậc nhất hai ẩn luôn có <b>vô số nghiệm</b>. Biểu diễn một ẩn theo ẩn kia để viết gọn tất cả các nghiệm.</p>
        <p>Ví dụ ${x} + 2${y} = 3: chuyển vế được ${y} = ${am}0,5${x} + 1,5. Nghiệm tổng quát là (${x}; ${am}0,5${x} + 1,5) với ${x} ∈ ℝ tuỳ ý. Cho ${x} giá trị nào thì có một nghiệm tương ứng:</p>${bang([x,`${am}1`,'0','1','3'],[[y,'2','1,5','1','0']])}`,
     hoi:{q:`Nghiệm tổng quát của phương trình 3${x} + ${y} = 2 là`,o:[`(${x}; 3${x} + 2)`,`(${x}; ${am}3${x} + 2)`,`(${x}; ${am}3${x} ${am} 2)`,`(${am}3${y} + 2; ${y})`],d:1,g:`Chuyển 3${x} sang vế phải và đổi dấu: ${y} = ${am}3${x} + 2.`}},
    {t:'Tập nghiệm là một đường thẳng',
     h:`<p>Các điểm có toạ độ (${x}; ${y}) thoả mãn ${a}${x} + ${b}${y} = ${c} nằm trên <b>một đường thẳng</b>. Muốn vẽ, lấy hai nghiệm bất kì rồi nối.</p>
        <ul><li>0${x} + ${y} = ${am}2, tức là ${y} = ${am}2: đường thẳng song song với trục hoành, cắt trục tung tại (0; ${am}2).</li><li>${x} + 0${y} = 3, tức là ${x} = 3: đường thẳng song song với trục tung, cắt trục hoành tại (3; 0).</li></ul>`,
     saiHay:`Nghĩ rằng ${x} = 3 song song với trục hoành vì có chữ ${x}. Mọi điểm của nó có hoành độ 3, nên nó thẳng đứng, song song với trục tung.`,
     hoi:{q:`Đường thẳng biểu diễn tập nghiệm của phương trình 0${x} + 2${y} = 8 là`,o:[`${x} = 4, song song với trục tung`,`${y} = 4, song song với trục hoành`,`${y} = 8, song song với trục hoành`,`${x} = 8, song song với trục tung`],d:1,g:`2${y} = 8 nên ${y} = 4. Mọi điểm có tung độ bằng 4.`}},
    {t:'Hệ hai phương trình bậc nhất hai ẩn',
     h:`<p>Ghép hai phương trình bậc nhất hai ẩn lại được một hệ:</p>${giua(he(`${a}${x} + ${b}${y} = ${c}`,`${a}′${x} + ${b}′${y} = ${c}′`))}
        <p>Nghiệm của hệ là cặp số thoả mãn <b>cả hai</b> phương trình, tức là toạ độ điểm chung của hai đường thẳng.</p>
        <p>Bài toán cổ “Quýt, cam mười bảy quả tươi, đem chia cho một trăm người cùng vui”: gọi ${x} là số cam, mỗi quả chia mười; ${y} là số quýt, mỗi quả chia ba. Ta có hệ ${he(`${x} + ${y} = 17`,`10${x} + 3${y} = 100`)}, nhận (7; 10) làm nghiệm.</p>`,
     saiHay:'Chỉ thử vào một phương trình rồi kết luận. Đúng phương trình thứ nhất mà sai phương trình thứ hai thì không phải nghiệm của hệ.',
     hoi:{q:`Cặp số (1; 2) có là nghiệm của hệ ${he(`${x} + ${y} = 3`,`2${x} ${am} ${y} = 1`)} không?`,o:['Có','Không'],d:1,g:`1 + 2 = 3 đúng, nhưng 2 · 1 ${am} 2 = 0 ≠ 1. Cặp số không thoả mãn phương trình thứ hai.`}},
  ],
  nhoNhanh:[['Dạng',`${a}${x} + ${b}${y} = ${c}, ${a} ≠ 0 hoặc ${b} ≠ 0`],['Số nghiệm của một phương trình','Vô số'],['Tập nghiệm','Một đường thẳng'],[`${y} = ${i('m')}`,'Song song hoặc trùng với trục hoành'],[`${x} = ${i('n')}`,'Song song hoặc trùng với trục tung'],['Nghiệm của hệ','Thoả mãn cả hai phương trình']],
  dang:[
    {t:'Nhận ra phương trình, kiểm tra nghiệm',ids:['k9-1-which','k9-1-sol','k9-1-syssol','t9p-1-pts','ds9-1-eq','ds9p-1-sys'],
     nhan:'Đề cho sẵn phương trình hoặc hệ và vài cặp số, hỏi cặp nào là nghiệm.',
     cach:[`Thay số đứng trước vào ${x}, số đứng sau vào ${y}, số âm để trong ngoặc.`,'Tính vế trái rồi so với vế phải.','Với hệ: phải đúng ở cả hai phương trình mới là nghiệm. Sai ở phương trình thứ nhất thì loại ngay, không cần thử tiếp.'],
     vd:{de:`Trong các cặp số (1; ${am}1), (4; 1), (${am}2; ${am}3), cặp nào là nghiệm của hệ ${he(`2${x} ${am} 3${y} = 5`,`${x} + ${y} = 5`)}?`,
       giai:[`(1; ${am}1): 2 · 1 ${am} 3 · (${am}1) = 5 đúng; 1 + (${am}1) = 0 ≠ 5. Loại.`,`(4; 1): 2 · 4 ${am} 3 · 1 = 5 đúng; 4 + 1 = 5 đúng. Nhận.`,`(${am}2; ${am}3): 2 · (${am}2) ${am} 3 · (${am}3) = 5 đúng; ${am}2 + (${am}3) = ${am}5 ≠ 5. Loại.`,'Nghiệm của hệ là (4; 1).']},
     sai:`Cả ba cặp đều thoả mãn phương trình thứ nhất. Dừng ở đó là chọn sai.`},
    {t:'Tìm hệ số khi biết một nghiệm',ids:['h9-1-tinh','k9-1-line','h9-1-he'],
     nhan:`Đề có chữ ${i('m')} (hoặc một chữ khác) và cho biết một nghiệm.`,
     cach:['Nghiệm thì thoả mãn phương trình: thay cặp số vào.',`Được một phương trình chỉ còn ẩn ${i('m')}. Giải phương trình đó.`],
     vd:{de:`Tìm ${i('m')} để (2; ${am}3) là một nghiệm của phương trình ${i('m')}${x} + 4${y} = ${am}6.`,
       giai:[`Thay ${x} = 2, ${y} = ${am}3: 2${i('m')} + 4 · (${am}3) = ${am}6.`,`2${i('m')} = ${am}6 + 12 = 6, nên ${i('m')} = 3.`]},
     sai:'Quên dấu ngoặc khi thay số âm.'},
    {t:'Viết nghiệm tổng quát, nhận ra đường thẳng',ids:['k9p-1-gen','k9p-1-axis','ds9-1-line'],
     nhan:'Đề hỏi “nghiệm tổng quát”, “tất cả các nghiệm”, hoặc hỏi đường thẳng biểu diễn tập nghiệm.',
     cach:[`Cả hai hệ số khác 0: rút ${y} theo ${x}, được ${y} = ${i('mx')} + ${i('n')}. Nghiệm tổng quát (${x}; ${i('mx')} + ${i('n')}).`,`Hệ số của ${x} bằng 0: ${y} là số cố định, nghiệm (${x}; số đó), đường thẳng nằm ngang.`,`Hệ số của ${y} bằng 0: ${x} là số cố định, nghiệm (số đó; ${y}), đường thẳng thẳng đứng.`],
     vd:{de:`Viết nghiệm tổng quát của phương trình 6${x} ${am} 2${y} = 4 và cho biết đường thẳng biểu diễn các nghiệm cắt hai trục toạ độ tại điểm nào.`,
       giai:[`${am}2${y} = ${am}6${x} + 4, nên ${y} = 3${x} ${am} 2.`,`Nghiệm tổng quát: (${x}; 3${x} ${am} 2) với ${x} ∈ ℝ tuỳ ý.`,`Cho ${x} = 0 được ${y} = ${am}2: đường thẳng cắt trục tung tại (0; ${am}2).`,`Cho ${y} = 0 được ${x} = ${f(2,3)}: đường thẳng cắt trục hoành tại (${f(2,3)}; 0).`]},
     sai:`Khi chia cho số âm chỉ đổi dấu một số hạng. Chia hai vế cho ${am}2 thì mọi số hạng đều đổi dấu.`},
    {t:'Nghiệm nguyên, lập hệ từ lời văn',ids:['t9r-1-count','k9p-1-model'],
     nhan:'Đề hỏi số nghiệm nguyên dương, hoặc cho một tình huống mua bán rồi hỏi hệ phương trình.',
     cach:['Nghiệm nguyên dương: rút ẩn có hệ số 1, cho ẩn kia lần lượt bằng 1, 2, 3, … tới khi hết dương.','Lập hệ: mỗi câu dữ kiện cho một phương trình, thường một phương trình đếm số lượng, một phương trình tính tiền.'],
     vd:{de:`Phương trình ${x} + 4${y} = 15 có bao nhiêu nghiệm (${x}; ${y}) với ${x}, ${y} là số nguyên dương?`,
       giai:[`${x} = 15 ${am} 4${y}. Vì ${x} ≥ 1 nên 4${y} ≤ 14, ${y} ≤ 3,5.`,`${y} = 1, 2, 3 thì ${x} = 11, 7, 3.`,'Có 3 nghiệm: (11; 1), (7; 2), (3; 3).']},
     sai:'Tính cả nghiệm có số 0. Số 0 không phải số nguyên dương.'},
  ],
  giai:{
    'k9-1-which':['*'],'k9-1-sol':['Thay từng cặp số vào vế trái, số đứng trước là x, số đứng sau là y.','*'],'k9-1-syssol':['Nghiệm của hệ phải thoả mãn cả hai phương trình.','*'],
    't9p-1-pts':['*'],'k9-1-line':[['Giá trị của m',['Nghiệm của phương trình thì thoả mãn phương trình, nên thay cặp số vào.','*']],['',['Rút y theo x để nhận ra đường thẳng.','*']]],
    'k9p-1-gen':['Rút y theo x.','*'],'k9p-1-axis':['Một hệ số bằng 0 nên chỉ còn một ẩn có giá trị cố định, ẩn kia tuỳ ý.','*'],
    't9r-1-count':['Rút ẩn có hệ số 1 theo ẩn kia rồi dùng điều kiện nguyên dương.','*'],'k9p-1-model':['Mỗi dữ kiện cho một phương trình.','*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
