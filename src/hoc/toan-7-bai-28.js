/* Bài học: Toán 7, Bài 28. Phép chia đa thức một biến. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:28,ch:7,
  moTa:'Chia đơn thức, chia đa thức cho đơn thức, đặt tính chia hai đa thức một biến, phép chia hết và có dư; tự luyện chấm máy.',
  mucTieu:['Chia được đơn thức, đa thức cho đơn thức.','Đặt tính chia hai đa thức, tìm thương và dư.','Tìm được hệ số để phép chia là phép chia hết.'],
  lyThuyet:[
    {t:'Chia đơn thức, chia đa thức cho đơn thức',
     h:`<p>$ax^m : bx^n = [a|b]x^(m - n)$ với $m ≥ n$: chia hệ số, <b>trừ số mũ</b>.</p><p>Chia đa thức cho đơn thức: chia <b>từng hạng tử</b> rồi cộng lại.</p>
        <p>$(6x^4 - 9x^3 + 3x^2) : 3x^2 = 2x^2 - 3x + 1$</p>`,
     saiHay:'$3x^2 : 3x^2 = 0$ là sai. Một số chia cho chính nó bằng <b>1</b>.',
     hoi:{q:'$(8x^3 - 4x) : 4x$ bằng',o:['$2x^2$','$2x^2 - 1$','$2x^3 - 1$','$4x^2 - 1$'],d:1,g:'$8x^3 : 4x = 2x^2$; $-4x : 4x = -1$.'}},
    {t:'Đặt tính chia hai đa thức',
     h:`<p>Chia $2x^2 + 7x + 3$ cho $x + 3$:</p>${bang(['Bước','Làm'],[['1. Chia hạng tử cao nhất','$2x^2 : x = 2x$'],['2. Nhân ngược rồi trừ','$2x^2 + 7x + 3 - 2x(x + 3) = x + 3$'],['3. Lặp lại với phần dư','$x : x = 1$, dư $x + 3 - (x + 3) = 0$']])}
        <p>Thương là $2x + 1$, dư 0. Dừng khi dư bằng 0 hoặc có bậc <b>nhỏ hơn</b> bậc của đa thức chia.</p>`,
     saiHay:'Đa thức bị chia khuyết bậc mà không chừa chỗ. $x^3 - 8$ nên viết $x^3 + 0x^2 + 0x - 8$ trước khi đặt tính.',
     hoi:{q:'Hạng tử đầu tiên của thương $(6x^3 + x - 1) : (2x^2 + 1)$ là',o:['$3x$','$3x^2$','$4x$','$3$'],d:0,g:'$6x^3 : 2x^2 = 3x$.'}},
    {t:'Chia có dư, chia hết',
     h:`<p>Chia $A$ cho $B$ (khác 0) được thương $Q$ và dư $R$ thì <b>$A = B*Q + R$</b>. Khi $R = 0$ ta có phép chia hết.</p>
        <p>Chia cho $x - a$ thì dư là một số. Thay $x = a$ vào $A = (x - a)Q + R$ được <b>$R = A(a)$</b>, một cách kiểm tra nhanh.</p>`,
     saiHay:'Chia cho $x + 2$ mà thay $x = 2$. Phải thay số làm $x + 2 = 0$, tức là $x = -2$.',
     hoi:{q:'Số dư khi chia $x^2 + 3x + 1$ cho $x - 1$ là',o:['$0$','$1$','$-1$','$5$'],d:3,g:'Thay $x = 1$: $1 + 3 + 1 = 5$.'}},
  ],
  nhoNhanh:[['$x^m : x^n$','$x^(m - n)$, $m ≥ n$'],['Chia có dư','$A = B*Q + R$'],['Khi nào dừng','Bậc của dư nhỏ hơn bậc của $B$'],['Chia cho $x - a$','Dư bằng $A(a)$']],
  dang:[
    {t:'Chia cho đơn thức',ids:['m7i-28-mono','m7x-28-mono'],
     nhan:'Số chia chỉ có một hạng tử.',
     cach:['Chia hệ số cho hệ số, chú ý dấu.','Trừ số mũ.','Đủ số hạng tử: đa thức có mấy hạng tử thì thương có bấy nhiêu.'],
     vd:{de:'Tính $(10x^5 - 15x^3 + 5x^2) : (-5x^2)$.',giai:['$10x^5 : (-5x^2) = -2x^3$; $-15x^3 : (-5x^2) = 3x$; $5x^2 : (-5x^2) = -1$.','Kết quả: $-2x^3 + 3x - 1$.']},
     sai:'Bỏ mất hạng tử $-1$.'},
    {t:'Chia hai đa thức, tìm thương',ids:['m7-7-div','m7i-28-quot','t7-7-div','ds7-7-div','ds7i-28-div'],
     nhan:'Số chia có từ hai hạng tử.',
     cach:['Sắp xếp giảm dần, bù hạng tử khuyết bằng hệ số 0.','Chia hạng tử cao nhất, nhân ngược, trừ.','Thử lại: thương nhân số chia cộng dư.'],
     vd:{de:'Chia $x^3 - 2x^2 - 5x + 6$ cho $x - 3$.',giai:['$x^3 : x = x^2$; trừ đi $x^3 - 3x^2$ còn $x^2 - 5x + 6$.','$x^2 : x = x$; trừ đi $x^2 - 3x$ còn $-2x + 6$.','$-2x : x = -2$; trừ đi $-2x + 6$ còn 0.','Thương: $x^2 + x - 2$.']},
     sai:'Khi trừ quên đổi dấu hạng tử thứ hai.'},
    {t:'Số dư, điều kiện chia hết',ids:['t7i-28-rem','t7i-28-m','m7i-28-check'],
     nhan:'Hỏi số dư, hỏi đa thức nào chia hết, tìm $m$ để chia hết.',
     cach:['Đặt tính tới khi còn dư là một số.','Hoặc thay số làm số chia bằng 0 vào đa thức bị chia.','Chia hết thì cho dư bằng 0 rồi tìm $m$.'],
     vd:{de:'Tìm $m$ để $2x^2 - 5x + m$ chia hết cho $x - 4$.',giai:['Thay $x = 4$: dư là $2*16 - 5*4 + m = 12 + m$.','Chia hết khi $12 + m = 0$, $m = -12$.']},
     sai:'Kết luận $m = 12$.'},
  ],
  giai:{'m7i-28-mono':['*','=>'],'m7x-28-mono':['*'],'m7-7-div':['*'],'m7i-28-quot':['*'],'t7-7-div':['*'],'t7i-28-rem':['*'],'t7i-28-m':['*'],'m7i-28-check':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
