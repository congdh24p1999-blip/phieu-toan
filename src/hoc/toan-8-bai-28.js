/* Bài học: Toán 8, Bài 28. Hàm số bậc nhất và đồ thị của hàm số bậc nhất. Viết lại theo SGK Kết nối tri thức, tập 2.
   Bỏ hai dạng về đồng biến, nghịch biến: SGK Kết nối tri thức lớp 8 chưa dạy hai khái niệm này */
const {bai}=require('./ki-hieu.js'),{doThi}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:28,ch:7,
  moTa:'Hàm số bậc nhất y = ax + b, cách vẽ đồ thị, giao điểm với hai trục, viết công thức từ hai điểm và từ bài thực tế; có câu tự luyện.',
  mucTieu:['Nhận ra hàm số bậc nhất và các hệ số $a$, $b$.','Vẽ được đồ thị bằng hai điểm.','Tìm được giao điểm với hai trục, viết được công thức hàm số.'],
  lyThuyet:[
    {t:'Hàm số bậc nhất',
     h:`<p><b>Hàm số bậc nhất</b> cho bởi công thức $y = ax + b$ với $a ≠ 0$. Ví dụ $y = -3x + 2$ có $a = -3$, $b = 2$; $y = 5x$ có $a = 5$, $b = 0$.</p>`,
     saiHay:'Đọc sai hệ số khi viết ngược: $y = 4 - x$ có $a = -1$, $b = 4$.',
     hoi:{q:'Hàm số nào là hàm số bậc nhất?',o:['$y = x^2 + 1$','$y = [2|x]$','$y = 1 - 2x$','$y = 7$'],d:2,g:'$y = -2x + 1$ có $a = -2 ≠ 0$.'}},
    {t:'Vẽ đồ thị',
     h:`<p>Đồ thị của $y = ax + b$ ($a ≠ 0$) là <b>một đường thẳng</b>, nên chỉ cần tìm hai điểm:</p>
        <ul><li>cho $x = 0$ được $y = b$: điểm $P(0; b)$ trên $Oy$;</li><li>cho $y = 0$ được $x = -[b|a]$: điểm $Q(-[b|a]; 0)$ trên $Ox$.</li></ul>${doThi('Đồ thị hàm số y = 2x + 2 đi qua (0; 2) và (−1; 0)',{x:[-3.4,3],y:[-2,4],u:32,ham:[[t=>2*t+2,-2,1]],diem:[[0,2,'P',14,0],[-1,0,'Q',-13,-8]],vx:[-1],vy:[2],chu:[[2,3.2,'y = 2x + 2']]})}
        <p>Khi $b = 0$, đồ thị $y = ax$ đi qua gốc $O$ và điểm $(1; a)$.</p>`,
     saiHay:'Cho $y = 0$ rồi ghi nhầm thành điểm $(0; -[b|a])$ trên trục tung.',
     hoi:{q:'Đồ thị $y = 3x - 6$ cắt trục $Ox$ tại',o:['$(0; -6)$','$(-2; 0)$','$(-6; 0)$','$(2; 0)$'],d:3,g:'$3x - 6 = 0$ khi $x = 2$.'}},
    {t:'Tìm công thức của hàm số',
     h:`<p>Biết đường thẳng $y = ax + b$ đi qua hai điểm: thay toạ độ từng điểm vào công thức, trừ hai đẳng thức để tìm $a$, rồi tìm $b$.</p>
        <p>Ví dụ qua $A(1; 5)$, $B(3; 9)$: $a + b = 5$, $3a + b = 9$. Trừ được $2a = 4$, $a = 2$, $b = 3$. Vậy $y = 2x + 3$.</p>
        <p>Bài thực tế: phần <b>cố định</b> (phí ban đầu) là $b$, phần <b>thay đổi theo $x$</b> (giá mỗi km, mỗi tháng) là $a$.</p>`,
     hoi:{q:'Thuê xe mất 50 nghìn đồng ban đầu và 20 nghìn đồng mỗi giờ. Tiền thuê $x$ giờ là',o:['$y = 50x + 20$','$y = 20x + 50$','$y = 70x$','$y = 20x - 50$'],d:1,g:'Phần thay đổi là $20x$, phần cố định là 50.'}},
    {t:'Tam giác tạo với hai trục toạ độ',
     h:`<p>Đồ thị cắt $Ox$ tại $A$, cắt $Oy$ tại $B$ thì tam giác $OAB$ vuông tại $O$, diện tích bằng $[1|2]*OA*OB$, trong đó $OA$, $OB$ là <b>độ dài</b> nên luôn dương.</p>${doThi('Đồ thị y = −x + 3 cắt hai trục tại A(3; 0), B(0; 3)',{x:[-1.5,4.4],y:[-1.2,4.2],u:32,mien:[[[0,0],[3,0],[0,3]]],ham:[[t=>-t+3,-1,4]],diem:[[3,0,'A',6,-12],[0,3,'B',14,-4]],vx:[3],vy:[3]})}`,
     saiHay:'Để nguyên số âm khi tính độ dài: $OA = -4$.',
     hoi:{q:'Diện tích tam giác $OAB$ trong hình ($A(3; 0)$, $B(0; 3)$) bằng',o:['9','3','4,5','6'],d:2,g:'$3*3 : 2 = 4,5$.'}},
  ],
  nhoNhanh:[['Hàm số bậc nhất','$y = ax + b$, $a ≠ 0$'],['Cắt $Oy$','$(0; b)$'],['Cắt $Ox$','$(-[b|a]; 0)$'],['Qua hai điểm','Thay toạ độ, trừ để tìm $a$'],['Thực tế','Cố định là $b$, thay đổi là $ax$']],
  dang:[
    {t:'Hệ số, điểm, giao điểm với trục',ids:['m8-7-coefs','m8-7-axis','m8-7-point','t8-7-fx'],
     nhan:'Hỏi hệ số $a$, $b$, điểm trên đồ thị, điểm cắt $Ox$, $Oy$.',
     cach:['Đưa về dạng $y = ax + b$.','Cắt $Oy$: cho $x = 0$. Cắt $Ox$: cho $y = 0$.'],
     vd:{de:'Tìm giao điểm của $y = -2x + 8$ với hai trục.',giai:['$x = 0$ thì $y = 8$: cắt $Oy$ tại $(0; 8)$.','$y = 0$ thì $x = 4$: cắt $Ox$ tại $(4; 0)$.']},
     sai:'Đổi chỗ hai giao điểm.'},
    {t:'Viết công thức, bài thực tế',ids:['m8-7-line2pts','m8-7-fnreal'],
     nhan:'Biết đường thẳng qua hai điểm, hoặc cho phí cố định và phí theo số lượng.',
     cach:['Qua hai điểm: $a = [y_B - y_A|x_B - x_A]$, rồi thay một điểm để tìm $b$.','Thực tế: xác định phần cố định và phần thay đổi.'],
     vd:{de:'Đường thẳng $y = ax + b$ đi qua $A(0; -1)$ và $B(2; 5)$. Tìm $a$, $b$.',giai:['Qua $A(0; -1)$ nên $b = -1$.','Qua $B$: $2a - 1 = 5$ nên $a = 3$.','$y = 3x - 1$.']},
     sai:'Lấy tỉ số ngược $[x_B - x_A|y_B - y_A]$.'},
    {t:'Vị trí hai đường thẳng, diện tích, điểm cố định',ids:['m8-7-cross','m8-7-cut','k8nc-28-par','m8-7-area','t8-7-area','t8-7-vdc','t8-7-fixed'],
     nhan:'Hỏi hoành độ giao điểm, song song, diện tích tam giác $OAB$, điểm luôn đi qua.',
     cach:['Giao điểm: cho hai vế phải bằng nhau.','Song song: $a$ bằng nhau, $b$ khác nhau (học kĩ ở Bài 29).','Diện tích: tìm hai giao điểm với trục, lấy độ dài dương.','Điểm cố định: gom các hạng tử chứa $m$, cho thừa số nhân với $m$ bằng 0.'],
     vd:{de:'Tìm điểm mà đường thẳng $y = mx - 2m + 3$ luôn đi qua với mọi $m$.',giai:['Viết lại: $y = m(x - 2) + 3$.','$x = 2$ thì $y = 3$, không phụ thuộc $m$.','Điểm cố định là $(2; 3)$.']},
     sai:'Thay một giá trị $m$ rồi kết luận cho mọi $m$.'},
  ],
  bo:['m8-7-incdec','m8-7-mono'],
  giai:{
    'm8-7-coefs':['*'],'m8-7-axis':['*'],'m8-7-point':['*'],'t8-7-fx':[['Tính f',['Thay giá trị của $x$ vào công thức.','*']],['',['Cho $y$ bằng giá trị đã biết rồi giải phương trình tìm $x$.','*']]],
    'm8-7-line2pts':['*'],'m8-7-fnreal':['*'],'m8-7-cross':['So sánh hệ số $a$ và $b$ của hai đường thẳng.','*'],'m8-7-cut':['*'],'k8nc-28-par':['*'],'m8-7-area':['*'],'t8-7-area':['*'],'t8-7-vdc':['*'],'t8-7-fixed':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:0,tln:5},
});
