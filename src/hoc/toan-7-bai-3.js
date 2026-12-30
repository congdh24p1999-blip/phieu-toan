/* Bài học: Toán 7, Bài 3. Luỹ thừa với số mũ tự nhiên của một số hữu tỉ. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:3,ch:1,
  moTa:'Luỹ thừa của số hữu tỉ, nhân chia hai luỹ thừa cùng cơ số, luỹ thừa của luỹ thừa, tìm số mũ và so sánh; có câu tự luyện.',
  mucTieu:['Tính được luỹ thừa của số hữu tỉ, nhất là với cơ số âm.','Dùng đúng ba công thức: nhân, chia cùng cơ số, luỹ thừa của luỹ thừa.','Tìm được số mũ, so sánh được hai luỹ thừa lớn.'],
  lyThuyet:[
    {t:'Luỹ thừa với số mũ tự nhiên',
     h:`<p>$x^(n)$ là <b>tích của $n$ thừa số $x$</b>, với $n$ là số tự nhiên lớn hơn 1. Quy ước $x^1 = x$ và $x^0 = 1$ ($x ≠ 0$).</p>
        <p>Luỹ thừa của một tích và một thương:</p><p style="text-align:center;font-size:1.1em">$(x*y)^(n) = x^(n)*y^(n)$; &nbsp; $([x|y])^(n) = [x^(n)|y^(n)]$</p>
        <p>Cơ số âm: số mũ <b>chẵn</b> ra số dương, số mũ <b>lẻ</b> ra số âm. $(-[1|2])^2 = [1|4]$, $(-[1|2])^3 = -[1|8]$.</p>`,
     saiHay:'Nhầm $(-2)^4$ với $-2^4$. Có ngoặc thì $(-2)^4 = 16$, không ngoặc thì $-2^4 = -16$.',
     hoi:{q:'$(-[2|3])^3$ bằng',o:['$[8|27]$','$-[6|9]$','$-[8|27]$','$-[8|3]$'],d:2,g:'Số mũ lẻ nên kết quả âm; $2^3 = 8$, $3^3 = 27$.'}},
    {t:'Nhân, chia hai luỹ thừa cùng cơ số',
     h:`<p style="text-align:center;font-size:1.1em">$x^(m)*x^(n) = x^(m + n)$; &nbsp; $x^(m) : x^(n) = x^(m - n)$ ($x ≠ 0$, $m ≥ n$)</p><p>Giữ nguyên cơ số, <b>nhân thì cộng số mũ, chia thì trừ số mũ</b>.</p>`,
     saiHay:'$2^3*2^4 = 4^7$ hoặc $2^12$. Cơ số giữ nguyên và số mũ cộng lại, kết quả là $2^7$.',
     hoi:{q:'$(-0,5)^6 : (-0,5)^2$ bằng',o:['$(-0,5)^3$','$(-0,5)^4$','$1^4$','$(-0,5)^8$'],d:1,g:'$6 - 2 = 4$, giữ nguyên cơ số.'}},
    {t:'Luỹ thừa của luỹ thừa',
     h:`<p style="text-align:center;font-size:1.1em">$(x^(m))^(n) = x^(m*n)$</p><p>Nhờ công thức này có thể đưa về cùng cơ số: $4^5 = (2^2)^5 = 2^10$, $9^3 = (3^2)^3 = 3^6$.</p>
        ${bang(['Gặp','Làm gì với số mũ'],[['Nhân cùng cơ số','Cộng'],['Chia cùng cơ số','Trừ'],['Luỹ thừa của luỹ thừa','Nhân']])}`,
     saiHay:'Cộng số mũ khi gặp $(x^3)^2$. Đó là $x^3*x^3 = x^6$, tức là nhân 3 với 2.',
     hoi:{q:'$8^4$ viết dưới dạng luỹ thừa cơ số 2 là',o:['$2^7$','$2^12$','$2^32$','$2^81$'],d:1,g:'$8 = 2^3$ nên $8^4 = (2^3)^4 = 2^12$.'}},
  ],
  nhoNhanh:[['Nhân cùng cơ số','Cộng số mũ'],['Chia cùng cơ số','Trừ số mũ'],['Luỹ thừa của luỹ thừa','Nhân số mũ'],['Cơ số âm','Mũ chẵn ra dương, mũ lẻ ra âm'],['$x^0$','Bằng 1 khi $x ≠ 0$']],
  dang:[
    {t:'Tính giá trị luỹ thừa',ids:['m7-1-powval','m7h-3-val','ds7-pow'],
     nhan:'Cơ số là phân số hoặc số âm, số mũ nhỏ.',
     cach:['Xét dấu theo số mũ chẵn hay lẻ.','Luỹ thừa cả tử lẫn mẫu.'],
     vd:{de:'Tính $(-[3|4])^2$ và $(1[1|2])^3$.',giai:['$(-[3|4])^2 = [9|16]$ vì số mũ chẵn.','$1[1|2] = [3|2]$ nên $(1[1|2])^3 = [27|8]$.']},
     sai:'Chỉ luỹ thừa tử mà quên mẫu.'},
    {t:'Viết gọn thành một luỹ thừa',ids:['m7-1-pow','m7x-3-rule','m7h-3-prod','ds7h-3-rules'],
     nhan:'Nhân, chia các luỹ thừa cùng cơ số, hoặc có ngoặc luỹ thừa của luỹ thừa.',
     cach:['Kiểm tra các luỹ thừa đã cùng cơ số chưa.','Chọn đúng công thức: cộng, trừ hay nhân số mũ.','Cơ số âm hoặc phân số thì giữ trong ngoặc.'],
     vd:{de:'Viết $([2|5])^3*([2|5])^4 : ([2|5])^2$ dưới dạng một luỹ thừa.',giai:['Cùng cơ số $[2|5]$ nên cộng, trừ số mũ: $3 + 4 - 2 = 5$.','Kết quả là $([2|5])^5$.']},
     sai:'Nhân hai luỹ thừa mà lại nhân số mũ.'},
    {t:'Đưa về cùng cơ số, tìm số mũ',ids:['t7-1-pow','t7h-3-findn','t7h-3-calc'],
     nhan:'Có các cơ số 2, 4, 8 hoặc 3, 9, 27; hỏi số tự nhiên $n$.',
     cach:['Đổi hết về cơ số nhỏ nhất: $4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$.','Gộp thành một luỹ thừa.','Hai luỹ thừa cùng cơ số (khác 0, 1, −1) bằng nhau thì số mũ bằng nhau.'],
     vd:{de:'Tìm số tự nhiên $n$, biết $2^5*4^3 : 2^2 = 2^(n)$.',giai:['$4^3 = (2^2)^3 = 2^6$.','Vế trái bằng $2^(5 + 6 - 2) = 2^9$.','Vậy $n = 9$.']},
     sai:'Coi $4^3 = 2*2^3$.'},
    {t:'So sánh hai luỹ thừa lớn',ids:['k7nc-3-cmp','ds7nc-3-pow'],
     nhan:'Số mũ hàng trăm, không tính trực tiếp được.',
     cach:['Tìm ước chung của hai số mũ.','Viết cả hai về <b>cùng số mũ</b> nhờ $(x^(m))^(n)$.','Cùng số mũ, cơ số dương lớn hơn thì luỹ thừa lớn hơn.'],
     vd:{de:'So sánh $3^200$ và $2^300$.',giai:['$3^200 = (3^2)^100 = 9^100$.','$2^300 = (2^3)^100 = 8^100$.','$9 > 8$ nên $3^200 > 2^300$.']},
     sai:'Thấy số mũ lớn hơn là kết luận ngay luỹ thừa lớn hơn.'},
  ],
  giai:{
    'm7-1-powval':['*'],'m7h-3-val':['*'],'m7-1-pow':['*'],'m7x-3-rule':['Áp dụng công thức luỹ thừa cùng cơ số hoặc luỹ thừa của luỹ thừa.','*','=>'],'m7h-3-prod':['*'],
    't7-1-pow':['*'],'t7h-3-findn':['*'],'t7h-3-calc':['*'],'k7nc-3-cmp':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
