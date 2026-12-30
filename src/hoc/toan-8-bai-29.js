/* Bài học: Toán 8, Bài 29. Hệ số góc của đường thẳng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{doThi}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:29,ch:7,sim:'hesogoc',
  moTa:'Hệ số góc, góc tạo bởi đường thẳng với trục Ox, điều kiện hai đường thẳng song song, trùng nhau, cắt nhau; có mô phỏng và câu tự luyện.',
  mucTieu:['Đọc được hệ số góc và góc với trục $Ox$.','Biết điều kiện để hai đường thẳng song song, cắt nhau, trùng nhau.','Tìm được đường thẳng thoả mãn điều kiện cho trước.'],
  lyThuyet:[
    {t:'Hệ số góc',
     h:`<p>Trong $y = ax + b$ ($a ≠ 0$), $a$ gọi là <b>hệ số góc</b> của đường thẳng.</p>
        <ul><li>$a > 0$: đường thẳng đi lên từ trái sang phải, tạo với $Ox$ một <b>góc nhọn</b>.</li><li>$a < 0$: đường thẳng đi xuống, tạo với $Ox$ một <b>góc tù</b>.</li></ul>${doThi('Hai đường thẳng y = 2x + 1 đi lên và y = −x + 1 đi xuống',{x:[-3.4,3.4],y:[-2,4],u:32,ham:[[t=>2*t+1,-1.6,1.6],[t=>-t+1,-3,3,'ok']],diem:[[0,1,'']],vy:[1],chu:[[2.4,3.4,'y = 2x + 1'],[-2.75,2.35,'y = −x + 1']]})}`,
     saiHay:'Đọc hệ số góc khi chưa đưa về dạng $y = ax + b$. Với $2y = 6x + 4$ phải chia cho 2: $y = 3x + 2$, hệ số góc là 3.',
     hoi:{q:'Hệ số góc của đường thẳng $y = 5 - 4x$ là',o:['5','4','$-4$','$-5$'],d:2,g:'$y = -4x + 5$ nên $a = -4$.'}},
    {t:'Song song, trùng nhau, cắt nhau',
     h:`<p>Cho $d$: $y = ax + b$ và $d′$: $y = a′x + b′$ ($a$, $a′$ khác 0).</p>
        <ul><li><b>Song song:</b> $a = a′$ và $b ≠ b′$.</li><li><b>Trùng nhau:</b> $a = a′$ và $b = b′$.</li><li><b>Cắt nhau:</b> $a ≠ a′$. Nếu thêm $b = b′$ thì cắt nhau ngay trên trục tung.</li></ul>`,
     saiHay:'Tìm $m$ để hai đường thẳng song song mà không kiểm tra $b ≠ b′$.',
     hoi:{q:'Đường thẳng nào song song với $y = 3x - 1$?',o:['$y = -3x - 1$','$y = 3x + 4$','$y = 3x - 1$','$y = x - 1$'],d:1,g:'Cùng hệ số góc 3, $4 ≠ -1$.'}},
    {t:'Tìm đường thẳng theo điều kiện',
     h:`<ul><li>Song song với $y = 2x + 1$: $a = 2$, $b ≠ 1$.</li><li>Đi qua điểm $M(x_0; y_0)$: thay toạ độ $M$ vào để tìm $b$.</li></ul>
        <p>Ví dụ đường thẳng song song với $y = 2x + 1$ và đi qua $M(1; 5)$: $y = 2x + b$, $5 = 2*1 + b$, $b = 3$ (khác 1). Vậy $y = 2x + 3$.</p>`,
     hoi:{q:'Đường thẳng $y = -x + b$ đi qua $(2; 4)$. $b$ bằng',o:['2','6','$-2$','4'],d:1,g:'$4 = -2 + b$ nên $b = 6$.'}},
  ],
  nhoNhanh:[['Hệ số góc','Số $a$ trong $y = ax + b$'],['$a > 0$; $a < 0$','Góc nhọn; góc tù'],['Song song','$a = a′$, $b ≠ b′$'],['Cắt nhau','$a ≠ a′$'],['Cắt trên $Oy$','$a ≠ a′$, $b = b′$']],
  dang:[
    {t:'Hệ số góc, góc với trục Ox',ids:['m8-7-slope','t8n-29-slope','m8-7-angle','m8-7-acute','ds8-7-fn'],
     nhan:'Hỏi hệ số góc, góc nhọn hay tù, tìm $m$ để góc nhọn, góc tù.',
     cach:['Đưa về $y = ax + b$.','Góc nhọn: $a > 0$. Góc tù: $a < 0$.','Hệ số có $m$: giải bất đẳng thức bằng cách chuyển vế.'],
     vd:{de:'Tìm $m$ để $y = (m - 2)x + 1$ tạo với $Ox$ góc nhọn.',giai:['Cần $m - 2 > 0$.','$m > 2$.']},
     sai:'Nhìn dấu của $b$ thay vì dấu của $a$.'},
    {t:'Vị trí hai đường thẳng',ids:['m8-7-par','t8n-29-par','m8n-29-same','ds8-7-lines','ds8n-29-two'],
     nhan:'Cho hai đường thẳng, hỏi song song, cắt nhau, tìm $m$.',
     cach:['So hai hệ số góc.','Bằng nhau thì so tiếp $b$ và $b′$.','Có $m$: cho hệ số góc bằng nhau, tìm $m$, rồi kiểm tra $b ≠ b′$.'],
     vd:{de:'Tìm $m$ để $y = (2m - 1)x + 3$ song song với $y = 5x - 2$.',giai:['$2m - 1 = 5$ nên $m = 3$.','$3 ≠ -2$, thoả mãn. Vậy $m = 3$.']},
     sai:'Bỏ bước kiểm tra $b ≠ b′$.'},
    {t:'Đi qua điểm, giao điểm',ids:['t8n-29-pass','m8-7-par2','m8-7-cut','t8n-29-inter'],
     nhan:'Đường thẳng đi qua một điểm, hoặc hỏi toạ độ giao điểm.',
     cach:['Đi qua điểm: thay toạ độ để tìm $b$.','Giao điểm: giải $ax + b = a′x + b′$ tìm $x$, thay vào tìm $y$.','Đọc kĩ đề hỏi hoành độ hay tung độ.'],
     vd:{de:'Tìm giao điểm của $y = 2x - 1$ và $y = -x + 5$.',giai:['$2x - 1 = -x + 5$ nên $3x = 6$, $x = 2$.','$y = 2*2 - 1 = 3$.','Giao điểm $(2; 3)$.']},
     sai:'Trả lời hoành độ khi đề hỏi tung độ.'},
  ],
  giai:{
    'm8-7-slope':['*'],'t8n-29-slope':['*'],'m8-7-angle':['*'],'m8-7-acute':['*'],'m8-7-par':['*'],'t8n-29-par':['*'],'m8n-29-same':['*','=>'],'t8n-29-pass':['*'],'m8-7-par2':['*'],'m8-7-cut':['*'],'t8n-29-inter':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
