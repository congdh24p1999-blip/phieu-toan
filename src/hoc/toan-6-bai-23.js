/* Bài học: Toán 6, Bài 23. Mở rộng phân số. Phân số bằng nhau. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:23,ch:6,sim:'phansobang',
  moTa:'Phân số có tử và mẫu là số nguyên, hai phân số bằng nhau, tính chất cơ bản, rút gọn về tối giản; có mô phỏng và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra phân số có tử, mẫu là số nguyên.','Kiểm tra được hai phân số bằng nhau.','Rút gọn được phân số về tối giản.'],
  lyThuyet:[
    {t:'Mở rộng khái niệm phân số',
     h:`<p>Với $a$, $b$ là số nguyên, $b ≠ 0$, ta gọi $[a|b]$ là một <b>phân số</b>; $a$ là tử số, $b$ là mẫu số. Phân số là kết quả của phép chia $a : b$.</p>
        <p>$[-2|5]$; $[3|-7]$; $[0|4]$; $[-8|-3]$ đều là phân số. Số nguyên $n$ viết thành $[n|1]$.</p>`,
     saiHay:'Cho $[2,5|3]$ hay $[4|0]$ là phân số. Tử và mẫu phải là <b>số nguyên</b>, mẫu khác 0.',
     hoi:{q:'Cách viết nào không phải phân số?',o:['$[-7|9]$','$[0|5]$','$[6|0]$','$[4|-3]$'],d:2,g:'Mẫu số phải khác 0.'}},
    {t:'Hai phân số bằng nhau',
     h:`<p>$[a|b] = [c|d]$ nếu $a*d = b*c$ (<b>nhân chéo</b>).</p><p>$[-3|5] = [6|-10]$ vì $(-3)*(-10) = 30$ và $5*6 = 30$.</p>`,
     hoi:{q:'Tìm số nguyên $x$, biết $[x|12] = [-3|4]$.',o:['9','$-9$','$-16$','$-1$'],d:1,g:'$x*4 = 12*(-3) = -36$ nên $x = -9$.'}},
    {t:'Tính chất cơ bản và rút gọn',
     h:`<ul><li>Nhân cả tử và mẫu với cùng một số nguyên khác 0, được phân số bằng nó.</li><li>Chia cả tử và mẫu cho cùng một ước chung, được phân số bằng nó.</li></ul>
        <p>Phân số mẫu âm đổi thành mẫu dương: $[3|-7] = [-3|7]$.</p>
        <p>Muốn có <b>phân số tối giản</b>, chia tử và mẫu cho ƯCLN của chúng: $[-24|36] = [-24 : 12|36 : 12] = [-2|3]$.</p>`,
     saiHay:'Cộng cùng một số vào tử và mẫu: $[1|2] = [1 + 3|2 + 3]$. Chỉ được nhân hoặc chia.',
     hoi:{q:'Phân số tối giản của $[-18|45]$ là',o:['$[-6|15]$','$[-2|5]$','$[2|5]$','$[-9|22]$'],d:1,g:'ƯCLN(18, 45) = 9. $[-6|15]$ còn rút gọn được cho 3.'}},
  ],
  nhoNhanh:[['Phân số','Tử, mẫu nguyên, mẫu khác 0'],['Bằng nhau','Nhân chéo'],['Rút gọn','Chia cho ƯCLN'],['Mẫu âm','Đổi dấu cả tử và mẫu']],
  dang:[
    {t:'Nhận biết phân số',ids:['k6-23-def','m6g-23-div','m6g-23-part'],
     nhan:'Hỏi cách viết nào là phân số, viết phép chia thành phân số, phần tô màu.',
     cach:['Tử và mẫu phải là số nguyên, mẫu khác 0.','Số bị chia là tử, số chia là mẫu.','Phần tô màu: số phần tô là tử, tổng số phần là mẫu.'],
     vd:{de:'Viết $(-4) : 9$ dưới dạng phân số. Tô 5 trong 8 phần bằng nhau ứng với phân số nào?',giai:['$(-4) : 9 = [-4|9]$.','Phần tô màu: $[5|8]$.']},
     sai:'Lấy số phần <b>chưa tô</b> làm mẫu.'},
    {t:'Phân số bằng nhau, tìm số chưa biết',ids:['k6-23-eq','m6g-23-x','m6g-23-pos','t6l-23-x','t6m-23-num','ds6-23-eq','ds6g-23-prop'],
     nhan:'Hỏi phân số nào bằng phân số đã cho; tìm $x$ ở tử hoặc mẫu.',
     cach:['Tìm $x$: nhân chéo rồi chia.','Kiểm tra bằng nhau: nhân chéo hoặc rút gọn cả hai.','Cả tử và mẫu cùng âm thì đổi thành cùng dương.'],
     vd:{de:'Tìm số nguyên $x$, biết $[15|x] = [-5|7]$.',giai:['$15*7 = x*(-5)$.','$x = 105 : (-5) = -21$.']},
     sai:'Nhân ngang tử với tử, mẫu với mẫu.'},
    {t:'Rút gọn về phân số tối giản',ids:['k6-23-simp','t6g-23-simp'],
     nhan:'Yêu cầu rút gọn, hoặc tính $a + b$ với $[a|b]$ tối giản.',
     cach:['Tìm ƯCLN của tử và mẫu (bỏ dấu âm).','Chia cả hai cho ƯCLN.','Để dấu âm ở tử hoặc trước phân số.'],
     vd:{de:'Rút gọn $[-42|70]$.',giai:['ƯCLN(42, 70) = 14.','$[-42|70] = [-42 : 14|70 : 14] = [-3|5]$.']},
     sai:'Dừng ở $[-21|35]$ khi vẫn còn chia được cho 7.'},
  ],
  giai:{'k6-23-def':['*','=>'],'m6g-23-div':['*'],'m6g-23-part':['*'],'k6-23-eq':['*'],'m6g-23-x':['Hai phân số bằng nhau thì hai tích chéo bằng nhau.','*'],'m6g-23-pos':['*'],'t6l-23-x':['*'],'t6m-23-num':['*'],'k6-23-simp':['*'],'t6g-23-simp':['*']},
  tuLuyen:{so:8,nlc:5,ds:1,tln:2},
});
