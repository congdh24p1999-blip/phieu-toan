/* Bài học: Toán 6, Bài 17. Phép chia hết. Ước và bội của một số nguyên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:17,ch:3,
  moTa:'Phép chia hết hai số nguyên, ước và bội của số nguyên gồm cả số âm, tìm x; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Chia được hai số nguyên trong trường hợp chia hết.','Tìm đủ các ước, bội của một số nguyên, cả âm lẫn dương.','Tìm được số nguyên $x$ chưa biết.'],
  lyThuyet:[
    {t:'Phép chia hết hai số nguyên',
     h:`<p>Cho $a$, $b$ là số nguyên, $b ≠ 0$. Nếu có số nguyên $q$ sao cho $a = b*q$ thì $a : b = q$ và $a ⋮ b$.</p>
        <p>Dấu của thương giống quy tắc nhân: <b>cùng dấu được dương, khác dấu được âm</b>.</p><ul><li>$180 : (-9) = -20$.</li><li>$(-36) : (-4) = 9$.</li></ul>`,
     hoi:{q:'$(-63) : 7$ bằng',o:['9','$-9$','$-56$','$-8$'],d:1,g:'$7*(-9) = -63$.'}},
    {t:'Ước của một số nguyên',
     h:`<p>$a ⋮ b$ thì $b$ là ước của $a$. Tìm ước của số nguyên: tìm các ước dương rồi <b>thêm các số đối</b>.</p>
        <p>Ước dương của 6: 1; 2; 3; 6. Các ước của 6 là $±1$; $±2$; $±3$; $±6$, có 8 ước. Số $-6$ có các ước giống hệt số 6.</p>`,
     saiHay:'Chỉ liệt kê ước dương. Ở ℤ, mỗi ước dương kéo theo một ước âm.',
     hoi:{q:'Số $-5$ có bao nhiêu ước nguyên?',o:['2','1','4','5'],d:2,g:'$±1$ và $±5$.'}},
    {t:'Bội của một số nguyên',
     h:`<p>Các bội của $b$ là $b$ nhân với 0; $±1$; $±2$; $±3$; …</p><p>Các bội của 4 lớn hơn $-10$ và nhỏ hơn 10: $-8$; $-4$; 0; 4; 8.</p>`,
     hoi:{q:'Số nào là bội của $-7$?',o:['$-1$','20','$-17$','$-21$'],d:3,g:'$-21 = (-7)*3$.'}},
  ],
  nhoNhanh:[['Chia','Cùng dấu dương, khác dấu âm'],['Ước nguyên','Gấp đôi số ước dương'],['Bội','Nhân với 0; ±1; ±2; …'],['Tìm $x$','Chuyển phép tính ngược, thử lại']],
  dang:[
    {t:'Chia hai số nguyên, bài thực tế',ids:['m6f-17-q','t6r-17-temp','ds6-17-div'],
     nhan:'Tính thương của hai số nguyên; mỗi giờ nhiệt độ thay đổi bao nhiêu.',
     cach:['Chia phần số tự nhiên.','Đặt dấu theo quy tắc cùng dấu, khác dấu.','Thử lại bằng phép nhân.'],
     vd:{de:'Trong 6 phút, tàu ngầm lặn xuống đều, độ cao thay đổi $-150$ m. Mỗi phút độ cao thay đổi bao nhiêu?',giai:['$(-150) : 6 = -25$.','Mỗi phút độ cao thay đổi $-25$ m, tức là lặn xuống 25 m.']},
     sai:'Bỏ mất dấu trừ của kết quả.'},
    {t:'Tìm ước, bội nguyên',ids:['k6-17-div','k6x-17-divs','m6f-17-pair','m6r-17-mult','t6f-17-m4','t6f-17-sumdiv','ds6f-17-mult'],
     nhan:'Hỏi tập hợp ước, số ước nguyên, các bội trong một khoảng có số âm.',
     cach:['Ước: viết ước dương, thêm số đối.','Đề hỏi “ước nguyên” hay “ước nguyên dương” thì đếm khác nhau.','Bội trong khoảng: liệt kê từ số âm qua 0 đến số dương.'],
     vd:{de:'Tìm các ước của $-10$ và các bội của 6 nằm giữa $-15$ và 15.',giai:['Ước dương của 10: 1; 2; 5; 10. Các ước của $-10$: $±1$; $±2$; $±5$; $±10$.','Bội của 6 nằm giữa $-15$ và 15: $-12$; $-6$; 0; 6; 12.']},
     sai:'Quên số 0 khi liệt kê bội.'},
    {t:'Tìm số nguyên $x$, tổng các số nguyên',ids:['t6-17-x'],
     nhan:'$ax + b = c$, hoặc tổng các số nguyên trong một khoảng.',
     cach:['Chuyển $b$ sang trước: $ax = c - b$.','Chia cho $a$, chú ý dấu.','Tính tổng thì ghép các cặp số đối nhau.'],
     vd:{de:'Tìm số nguyên $x$, biết $-4*x + 7 = 31$.',giai:['$-4*x = 31 - 7 = 24$.','$x = 24 : (-4) = -6$.','Thử lại: $-4*(-6) + 7 = 24 + 7 = 31$.']},
     sai:'Lấy $31 + 7$ ở bước đầu.'},
  ],
  giai:{'m6f-17-q':['*'],'t6r-17-temp':['*'],'k6-17-div':['*'],'k6x-17-divs':['*','=>'],'m6f-17-pair':['*'],'m6r-17-mult':['*','=>'],'t6f-17-m4':['*'],'t6f-17-sumdiv':['*'],'t6-17-x':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
