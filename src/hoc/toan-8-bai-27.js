/* Bài học: Toán 8, Bài 27. Khái niệm hàm số và đồ thị của hàm số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang,doThi}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:27,ch:7,
  moTa:'Khái niệm hàm số, tính giá trị hàm số, mặt phẳng toạ độ, đồ thị của hàm số, điểm thuộc đồ thị; có hình vẽ và câu tự luyện.',
  mucTieu:['Nhận ra khi nào $y$ là hàm số của $x$.','Tính được giá trị của hàm số, đọc được toạ độ điểm.','Kiểm tra được một điểm có thuộc đồ thị không.'],
  lyThuyet:[
    {t:'Khái niệm hàm số',
     h:`<p>$y$ là <b>hàm số</b> của biến $x$ nếu <b>mỗi giá trị của $x$ chỉ ứng với đúng một giá trị của $y$</b>. Viết $y = f(x)$; $f(2)$ là giá trị của $y$ khi $x = 2$.</p>${bang(['$x$','1','2','3','4'],[['$y$','5','7','7','9']])}
        <p>Bảng trên cho $y$ là hàm số của $x$. Hai giá trị $x$ khác nhau được phép có cùng một giá trị $y$.</p>`,
     saiHay:'Thấy $y$ lặp lại là kết luận không phải hàm số. Chỉ khi một giá trị của $x$ có <b>hai</b> giá trị của $y$ thì mới không phải.',
     hoi:{q:'Cho $f(x) = 3x - 5$. $f(-1)$ bằng',o:['$-2$','$-8$','2','$-15$'],d:1,g:'$3*(-1) - 5 = -8$.'}},
    {t:'Mặt phẳng toạ độ',
     h:`<p>Điểm $M(x_0; y_0)$: số đứng trước là <b>hoành độ</b>, đọc trên trục $Ox$; số đứng sau là <b>tung độ</b>, đọc trên trục $Oy$.</p>${doThi('Các điểm A(3; 2), B(−2; 1), C(0; −2) trên mặt phẳng toạ độ',{x:[-3.4,4.4],y:[-3,3],u:32,doan:[[3,0,3,2,'muted',1],[0,2,3,2,'muted',1],[-2,0,-2,1,'muted',1],[0,1,-2,1,'muted',1]],diem:[[3,2,'A'],[-2,1,'B',-12],[0,-2,'C']],vx:[-2,3],vy:[1,2,-2]})}
        <p>Trong hình: $A(3; 2)$, $B(-2; 1)$, $C(0; -2)$. Điểm trên trục $Ox$ có tung độ 0, điểm trên trục $Oy$ có hoành độ 0.</p>`,
     saiHay:'Đảo hoành độ và tung độ: $(3; 2)$ khác $(2; 3)$.',
     hoi:{q:'Điểm nào nằm trên trục tung?',o:['$(4; 0)$','$(1; 1)$','$(-3; 0)$','$(0; -3)$'],d:3,g:'Điểm trên trục tung có hoành độ bằng 0.'}},
    {t:'Đồ thị của hàm số',
     h:`<p><b>Đồ thị</b> của hàm số $y = f(x)$ là tập hợp tất cả các điểm $(x; f(x))$.</p>
        <p>Muốn biết điểm $M(x_0; y_0)$ có thuộc đồ thị không: thay $x_0$ vào công thức, nếu được đúng $y_0$ thì thuộc.</p>
        <p>Ví dụ $y = 2x - 1$: điểm $(3; 5)$ thuộc đồ thị vì $2*3 - 1 = 5$; điểm $(1; 2)$ không thuộc vì $2*1 - 1 = 1 ≠ 2$.</p>`,
     hoi:{q:'Điểm nào thuộc đồ thị hàm số $y = -2x + 3$?',o:['$(1; 1)$','$(1; 5)$','$(0; -2)$','$(3; 0)$'],d:0,g:'$-2*1 + 3 = 1$, đúng bằng tung độ.'}},
  ],
  nhoNhanh:[['Hàm số','Mỗi $x$ có đúng một $y$'],['$f(a)$','Thay $x = a$ vào công thức'],['Toạ độ','Hoành độ trước, tung độ sau'],['Thuộc đồ thị','Thay $x_0$ được đúng $y_0$']],
  dang:[
    {t:'Nhận biết hàm số, tính giá trị',ids:['m8-7-fnrule','m8n-27-table','m8-7-fnval','m8-7-isfn','t8-7-fx','t8n-27-fval','t8p-27-param','ds8p-27-fn'],
     nhan:'Cho bảng giá trị hoặc công thức, hỏi có phải hàm số, tính $f(a)$, tìm hệ số.',
     cach:['Bảng: tìm xem có giá trị $x$ nào ứng với hai giá trị $y$ khác nhau.','Tính $f(a)$: thay $x = a$, số âm đặt trong ngoặc.','Biết $f(a) = c$: thay vào được phương trình, giải tìm ẩn.'],
     vd:{de:'Cho $f(x) = ax + 3$ và $f(2) = -1$. Tìm $a$ rồi tính $f(-1)$.',giai:['$2a + 3 = -1$ nên $a = -2$.','$f(-1) = -2*(-1) + 3 = 5$.']},
     sai:'Nhầm “tính $f(5)$” với “tìm $x$ để $f(x) = 5$”.'},
    {t:'Điểm và đồ thị',ids:['m8-7-point','ds8n-27-points','t8n-27-area','k8nc-27-cut'],
     nhan:'Hỏi điểm thuộc đồ thị, diện tích tam giác, giao điểm hai đường thẳng.',
     cach:['Thay hoành độ vào công thức rồi so với tung độ.','Diện tích: chọn cạnh nằm trên trục toạ độ làm đáy, chiều cao là khoảng cách tới trục đó.','Giao điểm: cho hai vế phải bằng nhau để tìm $x$, rồi thay vào tìm $y$.'],
     vd:{de:'Cho $A(-2; 0)$, $B(4; 0)$, $C(1; 3)$. Tính diện tích tam giác $ABC$.',hinh:doThi('Tam giác ABC với A(−2; 0), B(4; 0), C(1; 3)',{x:[-3,5],y:[-1,4],u:30,doan:[[-2,0,4,0],[4,0,1,3],[1,3,-2,0],[1,0,1,3,'muted',1]],diem:[[-2,0,'A',-8,-12],[4,0,'B',6,-12],[1,3,'C']],vx:[-2,1,4]}),giai:['$AB$ nằm trên trục $Ox$: $AB = 4 - (-2) = 6$.','Chiều cao từ $C$ tới $Ox$ là 3.','Diện tích: $6*3 : 2 = 9$.']},
     sai:'Tính $AB = 4 - 2 = 2$, quên rằng $A$ có hoành độ âm.'},
  ],
  giai:{
    'm8-7-fnrule':['*'],'m8n-27-table':['*'],'m8-7-fnval':['Thay giá trị của $x$ vào công thức.','*'],'m8-7-isfn':['*'],'t8n-27-fval':['Tính từng giá trị rồi mới cộng.','*'],'t8p-27-param':['Thay $x$ và $y$ đã biết vào công thức.','*'],
    't8-7-fx':[['Tính f',['Thay giá trị của $x$ vào công thức.','*']],['',['Cho $y$ bằng giá trị đã biết rồi giải phương trình tìm $x$.','*']]],'m8-7-point':['*'],'t8n-27-area':['*'],'k8nc-27-cut':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
