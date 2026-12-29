/* Bài học: Toán 9, Bài 2. Giải hệ hai phương trình bậc nhất hai ẩn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,y,a,b,c,m,am,he,giua,f}=require('./ki-hieu.js');
const u=i('u'),v=i('v');
module.exports={
  mon:'toan',lop:9,bai:2,ch:1,
  moTa:'Phương pháp thế, phương pháp cộng đại số, số nghiệm của hệ, hệ có tham số và hệ giải bằng cách đặt ẩn phụ; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Giải được hệ bằng phương pháp thế và phương pháp cộng đại số, biết chọn cách nhanh hơn.','Nhận ra hệ vô nghiệm, hệ có vô số nghiệm.','Tìm tham số và giải hệ có ẩn ở mẫu bằng cách đặt ẩn phụ.'],
  lyThuyet:[
    {t:'Phương pháp thế',
     h:`<ol><li>Từ một phương trình, biểu diễn một ẩn theo ẩn kia rồi thế vào phương trình còn lại, được phương trình một ẩn.</li><li>Giải phương trình một ẩn đó, suy ra nghiệm của hệ.</li></ol>
        <p>Ví dụ ${he(`${x} ${am} 2${y} = 1`,`3${x} + ${y} = 10`)}: phương trình thứ nhất cho ${x} = 2${y} + 1. Thế vào phương trình thứ hai: 3(2${y} + 1) + ${y} = 10, tức là 7${y} = 7, ${y} = 1. Suy ra ${x} = 3. Hệ có nghiệm (3; 1).</p>
        <p>Nên dùng khi có ẩn mang hệ số 1 hoặc ${am}1, vì rút ẩn đó ra không sinh phân số.</p>`,
     saiHay:`Quên dấu ngoặc khi thế. 3(2${y} + 1) = 6${y} + 3, không phải 6${y} + 1.`,
     hoi:{q:`Với hệ ${he(`2${x} + ${y} = 7`,`3${x} ${am} 4${y} = 5`)}, cách rút ẩn thuận tiện nhất là`,o:[`${x} = ${f(`7 ${am} ${y}`,2)}`,`${y} = 7 ${am} 2${x}`,`${x} = ${f(`5 + 4${y}`,3)}`,`${y} = ${f(`3${x} ${am} 5`,4)}`],d:1,g:`Ẩn ${y} ở phương trình thứ nhất có hệ số 1 nên rút ra không có phân số.`}},
    {t:'Phương pháp cộng đại số',
     h:`<ol><li>Làm cho hệ số của một ẩn trong hai phương trình <b>bằng nhau hoặc đối nhau</b>, bằng cách nhân hai vế mỗi phương trình với một số thích hợp khác 0.</li><li>Đối nhau thì cộng, bằng nhau thì trừ từng vế để còn một ẩn.</li><li>Giải ra ẩn đó rồi thay lại để tìm ẩn kia.</li></ol>
        <p>Ví dụ ${he(`3${x} + 2${y} = 7`,`2${x} ${am} 3${y} = ${am}4`)}: nhân phương trình thứ nhất với 3, phương trình thứ hai với 2 được ${he(`9${x} + 6${y} = 21`,`4${x} ${am} 6${y} = ${am}8`)}. Cộng từng vế: 13${x} = 13, ${x} = 1. Suy ra ${y} = 2.</p>`,
     saiHay:'Nhân vế trái mà quên nhân vế phải. Khi trừ từng vế, trừ cả số âm: 5 − (−8) = 13.',
     hoi:{q:`Để khử ${y} trong hệ ${he(`5${x} + 3${y} = 1`,`2${x} + 3${y} = ${am}5`)}, ta`,o:['cộng từng vế hai phương trình','trừ từng vế hai phương trình','nhân phương trình thứ hai với 3','nhân phương trình thứ nhất với 2'],d:1,g:`Hệ số của ${y} bằng nhau (cùng là 3) nên trừ: 3${x} = 6, ${x} = 2.`}},
    {t:'Hệ có thể có mấy nghiệm',
     h:`<p>Sau khi khử một ẩn, nhìn phương trình còn lại:</p><ul><li>Dạng ${i('k')}${x} = số, với ${i('k')} ≠ 0: hệ có <b>một nghiệm</b>.</li><li>0${x} = số khác 0: không có giá trị nào thoả mãn, hệ <b>vô nghiệm</b>.</li><li>0${x} = 0: đúng với mọi ${x}, hệ có <b>vô số nghiệm</b>. Nghiệm viết theo một phương trình của hệ.</li></ul>
        <p>Ví dụ ${he(`${x} + 2${y} = 3`,`2${x} + 4${y} = 7`)}: nhân phương trình thứ nhất với 2 rồi trừ được 0${x} + 0${y} = ${am}1. Hệ vô nghiệm.</p>`,
     hoi:{q:`Hệ ${he(`${x} ${am} 3${y} = 2`,`${am}2${x} + 6${y} = ${am}4`)} có`,o:['một nghiệm','vô nghiệm','vô số nghiệm','hai nghiệm'],d:2,g:`Nhân phương trình thứ nhất với ${am}2 được đúng phương trình thứ hai, nên hai phương trình có chung mọi nghiệm.`}},
    {t:'Kiểm tra bằng máy tính cầm tay',
     h:`<p>Vào chức năng giải hệ hai phương trình bậc nhất hai ẩn, nhập lần lượt các hệ số ${a}, ${b}, ${c} của từng phương trình rồi đọc ${x} và ${y}.</p>
        <p>Muốn nhập đúng, trước hết phải đưa cả hai phương trình về dạng ${a}${x} + ${b}${y} = ${c}. Ví dụ 2${x} = 3${y} ${am} 1 phải viết lại thành 2${x} ${am} 3${y} = ${am}1.</p><p>Bài tự luận vẫn phải trình bày cách khử ẩn, máy chỉ để kiểm tra kết quả.</p>`,
     hoi:{q:`Phương trình 4${y} = 5 ${am} ${x} được nhập vào máy với các hệ số ${a}, ${b}, ${c} là`,o:[`4; ${am}1; 5`,`1; 4; 5`,`${am}1; 4; 5`,`4; 1; 5`],d:1,g:`Chuyển vế: ${x} + 4${y} = 5 nên ${a} = 1, ${b} = 4, ${c} = 5.`}},
  ],
  nhoNhanh:[['Có hệ số 1 hoặc −1','Dùng phương pháp thế'],['Hệ số đối nhau','Cộng từng vế'],['Hệ số bằng nhau','Trừ từng vế'],[`0${x} = số khác 0`,'Vô nghiệm'],[`0${x} = 0`,'Vô số nghiệm'],['Ẩn ở mẫu','Đặt ẩn phụ, nhớ điều kiện mẫu khác 0']],
  dang:[
    {t:'Giải hệ phương trình',ids:['k9-2-solve','t9-2-sum','t9o-2-sys','t9o-2-sub','t9p-2-dec','ds9-2-sys','ds9-2-subst','ds9p-2-add'],
     nhan:'Đề yêu cầu giải hệ, hoặc hỏi tổng, hiệu, tích hai số trong nghiệm.',
     cach:['Hệ số thập phân hoặc phân số: nhân lên cho nguyên trước.','Có hệ số 1 hoặc −1 thì thế. Không có thì cộng đại số, chọn ẩn cần nhân số nhỏ hơn.','Tìm được một ẩn, thay vào phương trình đơn giản hơn để tìm ẩn kia.','Thử lại nghiệm vào cả hai phương trình ban đầu.'],
     vd:{de:`Giải hệ phương trình ${he(`4${x} + 3${y} = 6`,`6${x} + 5${y} = 8`)}.`,
       giai:[`Hệ số của ${x} là 4 và 6, bội chung nhỏ nhất là 12. Nhân phương trình thứ nhất với 3, phương trình thứ hai với 2: ${he(`12${x} + 9${y} = 18`,`12${x} + 10${y} = 16`)}.`,`Trừ từng vế: ${am}${y} = 2, nên ${y} = ${am}2.`,`Thay vào phương trình thứ nhất: 4${x} + 3 · (${am}2) = 6, 4${x} = 12, ${x} = 3.`,`Thử lại: 6 · 3 + 5 · (${am}2) = 8, đúng. Hệ có nghiệm (3; ${am}2).`]},
     sai:`Viết nghiệm sai thứ tự. Tìm được ${y} trước vẫn phải viết (${x}; ${y}).`},
    {t:'Xét số nghiệm của hệ',ids:['k9-2-count','k9p-2-none'],
     nhan:'Đề hỏi hệ có mấy nghiệm, hoặc hỏi tham số bằng bao nhiêu thì hệ vô nghiệm.',
     cach:['Nhân để hai phương trình có cùng hệ số của một ẩn.','Nếu hệ số của ẩn kia cũng giống nhau: so vế phải. Khác nhau thì vô nghiệm, giống nhau thì vô số nghiệm.','Nếu hệ số của ẩn kia khác nhau: hệ có một nghiệm.'],
     vd:{de:`Tìm ${m} để hệ ${he(`2${x} ${am} ${y} = 1`,`${m}${x} + 3${y} = 5`)} vô nghiệm.`,
       giai:[`Nhân phương trình thứ nhất với ${am}3 để hệ số của ${y} bằng 3: ${am}6${x} + 3${y} = ${am}3.`,`Trừ phương trình này cho phương trình thứ hai: (${am}6 ${am} ${m})${x} = ${am}8.`,`Hệ vô nghiệm khi ${am}6 ${am} ${m} = 0, tức là ${m} = ${am}6. Khi đó 0${x} = ${am}8 không xảy ra.`]},
     sai:'Tìm được giá trị làm hai vế trái giống nhau rồi kết luận ngay, không so vế phải. Vế phải cũng giống thì hệ có vô số nghiệm.'},
    {t:'Tìm hệ số khi biết nghiệm của hệ',ids:['k9-2-param','t9-1-m'],
     nhan:'Đề cho sẵn nghiệm, chữ số chưa biết nằm ở hệ số.',
     cach:['Thay nghiệm vào từng phương trình.','Mỗi phương trình cho một chữ số thì giải riêng. Hai chữ cùng nằm trong mỗi phương trình thì được một hệ mới, giải hệ đó.'],
     vd:{de:`Tìm ${a}, ${b} để hệ ${he(`${a}${x} + ${b}${y} = 4`,`${b}${x} ${am} ${a}${y} = 7`)} có nghiệm (2; ${am}1).`,
       giai:[`Thay ${x} = 2, ${y} = ${am}1: ${he(`2${a} ${am} ${b} = 4`,`${a} + 2${b} = 7`)}.`,`Từ phương trình thứ nhất: ${b} = 2${a} ${am} 4. Thế vào: ${a} + 2(2${a} ${am} 4) = 7, tức là 5${a} = 15, ${a} = 3.`,`${b} = 2 · 3 ${am} 4 = 2. Vậy ${a} = 3, ${b} = 2.`]},
     sai:`${am}${a}${y} với ${y} = ${am}1 là +${a}. Hay bị viết thành ${am}${a}.`},
    {t:'Hệ có ẩn ở mẫu: đặt ẩn phụ',ids:['h9-2-anphu'],
     nhan:`Ẩn nằm dưới mẫu, và cùng một mẫu xuất hiện ở cả hai phương trình.`,
     cach:['Viết điều kiện các mẫu khác 0.',`Đặt ${u}, ${v} bằng hai phân thức có tử là 1, được hệ bậc nhất.`,`Giải hệ ẩn ${u}, ${v}.`,'Quay lại tìm ẩn ban đầu rồi đối chiếu điều kiện.'],
     vd:{de:`Giải hệ phương trình ${he(`${f(1,`${x} ${am} 2`)} + ${f(2,y)} = 2`,`${f(3,`${x} ${am} 2`)} ${am} ${f(2,y)} = 2`)}.`,
       giai:[`Điều kiện: ${x} ≠ 2, ${y} ≠ 0. Đặt ${u} = ${f(1,`${x} ${am} 2`)}, ${v} = ${f(1,y)}, ta có ${he(`${u} + 2${v} = 2`,`3${u} ${am} 2${v} = 2`)}.`,`Cộng từng vế: 4${u} = 4, ${u} = 1. Suy ra ${v} = ${f(1,2)}.`,`${f(1,`${x} ${am} 2`)} = 1 nên ${x} = 3; ${f(1,y)} = ${f(1,2)} nên ${y} = 2.`,`Thoả mãn điều kiện. Hệ có nghiệm (3; 2).`]},
     sai:`Dừng ở ${u}, ${v} rồi ghi đó là nghiệm của hệ ban đầu.`},
  ],
  giai:{
    'k9-2-count':['*'],'k9p-2-none':['Làm cho hệ số của một ẩn ở hai phương trình giống nhau rồi so sánh.','*'],'k9-2-param':['Nghiệm của hệ thoả mãn cả hai phương trình.','*'],'t9-1-m':['Cặp số là nghiệm nên thay vào phương trình.','*'],
    't9o-2-sys':['Hệ số của y đối nhau nên cộng từng vế để khử y.','*'],'t9o-2-sub':['Đã biết x nên thế luôn vào phương trình thứ hai.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
