/* Bài học: Toán 7, Bài 7. Tập hợp các số thực. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai,can}=require('./ki-hieu.js'),{trucDiem}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:7,ch:2,
  moTa:'Số thực, trục số thực, so sánh hai số thực, giá trị tuyệt đối và các bài tìm x; có câu tự luyện chấm ngay.',
  mucTieu:['Hiểu số thực gồm số hữu tỉ và số vô tỉ.','So sánh, sắp xếp được các số thực, kể cả có căn.','Tính giá trị tuyệt đối và tìm $x$ khi biết $|x|$.'],
  lyThuyet:[
    {t:'Số thực và trục số thực',
     h:`<p><b>Số hữu tỉ và số vô tỉ gọi chung là số thực.</b> Tập hợp các số thực kí hiệu là ℝ. Vậy ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.</p>
        <p>Mỗi số thực ứng với một điểm trên trục số, và mỗi điểm trên trục số ứng với một số thực.</p>${trucDiem('Trục số có các điểm −√2, 1/2 và √5',-2,3,[[-1.414,'−√2'],[.5,'1/2'],[2.236,'√5']])}
        <p>Mỗi số thực $a$ có số đối là $-a$. Số đối của ${can(5)} là −${can(5)}.</p>`,
     saiHay:'Cho rằng số vô tỉ không phải số thực, hoặc không có chỗ trên trục số.',
     hoi:{q:'Khẳng định nào <b>sai</b>?',o:[`${can(3)} ∈ ℝ`,`${can(3)} ∈ ℚ`,'$-2$ ∈ ℝ','0,(6) ∈ ℚ'],d:1,g:`3 không phải số chính phương nên ${can(3)} là số vô tỉ, không thuộc ℚ.`}},
    {t:'So sánh hai số thực',
     h:`<p>Đổi ra số thập phân rồi so từng hàng. Với hai số dương có thể so sánh qua căn: nếu $0 < a < b$ thì ${can('<i>a</i>')} < ${can('<i>b</i>')}.</p>
        <p>So sánh 3 và ${can(10)}: $3 = ${'√9'}$ mà 9 < 10 nên 3 < ${can(10)}.</p>`,
     saiHay:`So sánh hai số âm mà quên đảo chiều: 3 < ${can(10)} nên −3 > −${can(10)}.`,
     hoi:{q:`Số nào lớn nhất trong các số 2,2; ${can(5)}; $[9|4]$; 2?`,o:['2,2',can(5),'$[9|4]$','2'],d:2,g:`${can(5)} ≈ 2,236; $[9|4]$ = 2,25. Số lớn nhất là $[9|4]$.`}},
    {t:'Giá trị tuyệt đối',
     h:`<p>$|a|$ là <b>khoảng cách</b> từ điểm $a$ đến gốc $O$ trên trục số.</p><ul><li>$|a| = a$ nếu $a ≥ 0$.</li><li>$|a| = -a$ nếu $a < 0$.</li></ul>
        <p>Do đó $|a| ≥ 0$ với mọi $a$, và hai số đối nhau có giá trị tuyệt đối bằng nhau: $|-2,5| = |2,5| = 2,5$.</p>`,
     saiHay:'$|a| = -a$ thì tưởng kết quả âm. Khi $a < 0$, $-a$ là số dương.',
     hoi:{q:'$|-3| - |2|$ bằng',o:['$-5$','5','$-1$','1'],d:3,g:'$|-3| = 3$, $|2| = 2$, nên $3 - 2 = 1$.'}},
    {t:'Tìm x khi biết giá trị tuyệt đối',
     h:`<ul><li>$|x| = m$ với $m > 0$: $x = m$ <b>hoặc</b> $x = -m$.</li><li>$|x| = 0$: $x = 0$.</li><li>$|x| = m$ với $m < 0$: không có $x$ nào.</li><li>$|x| ≤ m$ với $m > 0$: $-m ≤ x ≤ m$.</li></ul>
        <p>Trong ngoặc là biểu thức thì làm tương tự: $|x - 1| = 4$ cho $x = 5$ hoặc $x = -3$.</p>`,
     saiHay:'$|x| = 3$ chỉ ghi $x = 3$, thiếu $x = -3$.',
     hoi:{q:'Có bao nhiêu giá trị $x$ thoả mãn $|x + 2| = -1$?',o:['0','1','2','Vô số'],d:0,g:'Giá trị tuyệt đối không âm nên không thể bằng $-1$.'}},
  ],
  nhoNhanh:[['Số thực','Gồm số hữu tỉ và số vô tỉ'],['$|a|$','Khoảng cách từ $a$ đến gốc $O$'],['$|x| = m$, $m > 0$','$x = m$ hoặc $x = -m$'],['So sánh có căn','Đưa số kia vào trong căn']],
  dang:[
    {t:'So sánh, sắp xếp số thực',ids:['m7-2-order','ds7-real'],
     nhan:'Dãy số có cả phân số, số thập phân và căn.',
     cach:['Đổi tất cả ra số thập phân, lấy 2 đến 3 chữ số.','Tách số âm và số dương.','Viết lại bằng số ban đầu, không viết số gần đúng.'],
     vd:{de:`Sắp xếp tăng dần: ${can(3)}; $[7|4]$; 1,7; −${can(2)}.`,giai:[`${can(3)} ≈ 1,732; $[7|4]$ = 1,75; −${can(2)} ≈ −1,414.`,`Thứ tự tăng dần: −${can(2)}; 1,7; ${can(3)}; $[7|4]$.`]},
     sai:`Làm tròn quá sớm: ${can(3)} ≈ 1,7 rồi cho là bằng 1,7.`},
    {t:'Tính giá trị tuyệt đối và căn',ids:['m7-2-abs','t7-2-sqrt','ds7m-7-abs'],
     nhan:'Biểu thức có dấu $| |$ và dấu căn.',
     cach:['Tính trong dấu $| |$ và dưới dấu căn trước.','Bỏ dấu $| |$: kết quả luôn không âm.','Cộng trừ như thường.'],
     vd:{de:`Tính |2 − 5| − 2${can(16)} + |−1|.`,giai:[`|2 − 5| = |−3| = 3; ${can(16)} = 4; |−1| = 1.`,'3 − 2·4 + 1 = −4.']},
     sai:'Đổi dấu từng số bên trong thay vì tính xong rồi mới bỏ dấu $| |$.'},
    {t:'Tìm x có giá trị tuyệt đối',ids:['m7-2-absx','t7m-7-absx','t7-2-abs','k7nc-7-abs','t7nc-7-abs'],
     nhan:'$|x| = m$, $|x + a| + b = c$, $|x| ≤ m$ hoặc tổng hai giá trị tuyệt đối.',
     cach:['Đưa về dạng $|…| = m$.','Xét hai trường hợp $m$ và $-m$.','Có điều kiện ($x$ âm, giá trị lớn nhất) thì chọn đúng số.'],
     vd:{de:'Tìm $x$, biết $|x - 3| + 2 = 7$.',giai:['$|x - 3| = 5$.','$x - 3 = 5$ hoặc $x - 3 = -5$.','$x = 8$ hoặc $x = -2$.']},
     sai:'Chuyển trường hợp âm sai: viết $x + 3 = 5$ thay vì $x - 3 = -5$.'},
    {t:'Đếm số chính phương',ids:['k7n5-6-sqrt','t7-2-count'],
     nhan:'Hỏi có bao nhiêu số tự nhiên $n$ để căn của $n$ là số hữu tỉ, trong một khoảng.',
     cach:['Căn của $n$ hữu tỉ khi và chỉ khi $n$ là số chính phương.','Tìm số tự nhiên lớn nhất có bình phương không vượt quá giới hạn.','Để ý đề có tính số 0 không.'],
     vd:{de:`Có bao nhiêu số tự nhiên $n$ từ 1 đến 100 để ${can('<i>n</i>')} là số hữu tỉ?`,giai:['$n$ là số chính phương: 1; 4; 9; …; 100.','Đó là bình phương của 1 đến 10, có 10 số.']},
     sai:'Quên hoặc thừa số 0.'},
  ],
  giai:{
    'm7-2-order':['*'],'m7-2-abs':['Số không âm thì giữ nguyên, số âm thì lấy số đối.','*'],'t7-2-sqrt':['Tính từng căn và giá trị tuyệt đối.','*'],'m7-2-absx':['Hai số đối nhau có cùng giá trị tuyệt đối.','*'],'t7m-7-absx':['*'],'t7-2-abs':['*'],
    'k7nc-7-abs':['*'],'t7nc-7-abs':['Tổng hai giá trị tuyệt đối không nhỏ hơn giá trị tuyệt đối của tổng.','*'],'k7n5-6-sqrt':['*'],'t7-2-count':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
