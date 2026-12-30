/* Bài học: Toán 6, Bài 28. Số thập phân. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:28,ch:7,
  moTa:'Phân số thập phân, số thập phân âm, số đối, so sánh số thập phân; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Đổi được giữa phân số thập phân và số thập phân.','Nhận ra số thập phân âm, tìm được số đối.','So sánh được các số thập phân.'],
  lyThuyet:[
    {t:'Phân số thập phân và số thập phân',
     h:`<p><b>Phân số thập phân</b> có mẫu là 10; 100; 1 000; … Số chữ số ở phần thập phân bằng số chữ số 0 ở mẫu.</p>
        <p>$[-17|10] = -1,7$; $[34|100] = 0,34$; $[-25|1000] = -0,025$.</p>
        <p>Số thập phân gồm <b>phần số nguyên</b> bên trái dấu phẩy và <b>phần thập phân</b> bên phải.</p>`,
     saiHay:'$[25|1000] = 0,25$. Mẫu có ba chữ số 0 thì phần thập phân phải đủ ba chữ số: 0,025.',
     hoi:{q:'$[-9|100]$ bằng',o:['$-0,9$','$-9,00$','$-0,09$','$-0,009$'],d:2,g:'Mẫu 100 nên có hai chữ số ở phần thập phân.'}},
    {t:'Số thập phân âm, số đối',
     h:`<p>Các số như $-1,7$; $-0,025$ là <b>số thập phân âm</b>. Nhiệt độ $-38,83$ °C thấp hơn 0 °C là 38,83 độ.</p><p>2,3 và $-2,3$ là hai số <b>đối nhau</b>.</p>`,
     hoi:{q:'Số đối của $-4,05$ là',o:['4,05','$-4,05$','4,5','$-5,04$'],d:0,g:'Chỉ đổi dấu, giữ nguyên các chữ số.'}},
    {t:'So sánh hai số thập phân',
     h:`<ul><li>Số âm < 0 < số dương.</li><li>Hai số dương: so phần nguyên, rồi từng hàng phần mười, phần trăm…</li><li>Hai số âm: bỏ dấu “−”, số nào lớn hơn thì số âm đó <b>nhỏ hơn</b>.</li></ul>
        ${bang(['Số','Đơn vị','Phần mười','Phần trăm'],[['6,4','6','4','0'],['6,26','6','2','6']])}
        <p>$4 > 2$ ở hàng phần mười nên $6,4 > 6,26$; vì thế $-6,4 < -6,26$.</p>`,
     saiHay:'$6,26 > 6,4$ vì $26 > 4$. So từng hàng, hoặc viết 6,4 thành 6,40.',
     hoi:{q:'Khẳng định nào đúng?',o:['$-3,5 > -3,45$','$0,7 < 0,65$','$-2,1 > 0$','$-3,5 < -3,45$'],d:3,g:'$3,50 > 3,45$ nên $-3,5 < -3,45$.'}},
  ],
  nhoNhanh:[['Mẫu 10; 100; 1000','1; 2; 3 chữ số thập phân'],['Số đối','Chỉ đổi dấu'],['So sánh','Từng hàng, từ trái sang'],['Hai số âm','Ngược lại với hai số dương']],
  dang:[
    {t:'Đổi phân số và số thập phân',ids:['k6-28-frac','k6-28-opp','m6g-28-frac','m6g-28-tofr','t6m-28-frac','ds6g-28-part'],
     nhan:'Viết phân số dưới dạng số thập phân và ngược lại; hỏi số đối, phần nguyên, phần thập phân.',
     cach:['Đưa mẫu về 10; 100; 1 000 bằng cách nhân cả tử và mẫu.','Không đưa được ngay thì lấy tử chia cho mẫu.','Ngược lại: viết thành phân số thập phân rồi rút gọn.'],
     vd:{de:'Viết $[7|20]$ dưới dạng số thập phân; viết $-1,25$ dưới dạng phân số tối giản.',giai:['$[7|20] = [35|100] = 0,35$.','$-1,25 = [-125|100] = [-5|4]$.']},
     sai:'Viết $[7|20] = 7,20$.'},
    {t:'So sánh, sắp xếp',ids:['k6-28-cmp','k6x-28-order','m6g-28-freeze','m6g-28-cmp','ds6-28-dec'],
     nhan:'Hỏi số lớn nhất, nhỏ nhất, thứ tự tăng dần, nhiệt độ từ thấp đến cao.',
     cach:['Tách số âm và số dương.','Thêm chữ số 0 vào cuối để cùng số chữ số thập phân.','Số âm: bỏ dấu, so sánh rồi đảo chiều.'],
     vd:{de:'Sắp xếp tăng dần: 0,8; $-1,2$; 0,75; $-1,15$.',giai:['Số âm: $1,20 > 1,15$ nên $-1,2 < -1,15$.','Số dương: $0,75 < 0,80$.','Thứ tự: $-1,2$; $-1,15$; 0,75; 0,8.']},
     sai:'Xếp $-1,15$ trước $-1,2$.'},
    {t:'Số nguyên ở gần số thập phân',ids:['t6g-28-ints','t6m-28-int'],
     nhan:'Đếm số nguyên giữa hai số thập phân, tìm số nguyên liền kề.',
     cach:['Vẽ nháp trục số.','Tìm số nguyên nhỏ nhất và lớn nhất thoả mãn.','Đếm cả số 0.'],
     vd:{de:'Có bao nhiêu số nguyên $x$ thoả mãn $-3,2 < x < 4,7$?',giai:['Nhỏ nhất là $-3$, lớn nhất là 4.','Các số $-3$; $-2$; …; 4: có 8 số.']},
     sai:'Lấy $-4$ là số nguyên nhỏ nhất lớn hơn $-3,2$.'},
  ],
  giai:{'k6-28-frac':['Đưa mẫu về 10; 100; 1 000 hoặc lấy tử chia cho mẫu.','*'],'k6-28-opp':['*'],'m6g-28-frac':['Số chữ số ở phần thập phân bằng số chữ số 0 ở mẫu.','*'],'m6g-28-tofr':['*'],'t6m-28-frac':['*'],'k6-28-cmp':['Số âm nhỏ hơn số dương. Trong hai số âm, số nào bỏ dấu đi lớn hơn thì nhỏ hơn. Trong hai số dương thì so từng hàng từ trái sang phải.','*'],'k6x-28-order':['*'],'m6g-28-freeze':['*','=>'],'m6g-28-cmp':['*','=>'],'t6g-28-ints':['*'],'t6m-28-int':['*']},
  tuLuyen:{so:8,nlc:5,ds:1,tln:2},
});
