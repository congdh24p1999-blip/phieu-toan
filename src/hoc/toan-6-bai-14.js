/* Bài học: Toán 6, Bài 14. Phép cộng và phép trừ số nguyên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:14,ch:3,sim:'congnguyen',
  moTa:'Cộng hai số nguyên cùng dấu, khác dấu, trừ hai số nguyên, bài toán nhiệt độ và độ cao; có mô phỏng trục số và câu tự luyện chấm ngay.',
  mucTieu:['Cộng được hai số nguyên cùng dấu, khác dấu.','Đổi được phép trừ thành phép cộng với số đối.','Giải được bài toán về nhiệt độ, độ cao, thời gian.'],
  lyThuyet:[
    {t:'Cộng hai số nguyên cùng dấu',
     h:`<p>Hai số nguyên dương: cộng như số tự nhiên. Hai số nguyên âm: <b>cộng phần số tự nhiên rồi đặt dấu “−”</b> trước kết quả.</p><p>$(-12) + (-25) = -(12 + 25) = -37$.</p>`,
     saiHay:'$(-12) + (-25) = 37$ vì “âm với âm thành dương”. Quy tắc đó chỉ dùng cho phép nhân.',
     hoi:{q:'$(-8) + (-14)$ bằng',o:['22','$-6$','6','$-22$'],d:3,g:'$-(8 + 14) = -22$.'}},
    {t:'Cộng hai số nguyên khác dấu',
     h:`<p>Hai số đối nhau có tổng bằng 0. Hai số khác dấu không đối nhau: lấy phần số tự nhiên <b>lớn trừ nhỏ</b>, rồi đặt <b>dấu của số có phần số lớn hơn</b>.</p>
        <ul><li>$(-20) + 7 = -(20 - 7) = -13$.</li><li>$20 + (-7) = 20 - 7 = 13$.</li></ul>`,
     hoi:{q:'$(-15) + 40$ bằng',o:['25','$-25$','55','$-55$'],d:0,g:'$40 - 15 = 25$, lấy dấu của 40.'}},
    {t:'Trừ hai số nguyên',
     h:`<p><b>Trừ một số là cộng với số đối của nó</b>: $a - b = a + (-b)$.</p>
        <ul><li>$5 - 12 = 5 + (-12) = -7$.</li><li>$-3 - 58 = (-3) + (-58) = -61$.</li><li>$-34 - (-40) = -34 + 40 = 6$.</li></ul>`,
     saiHay:'$-34 - (-40) = -34 - 40 = -74$. Hai dấu trừ liền nhau đổi thành dấu cộng.',
     hoi:{q:'$6 - (-9)$ bằng',o:['$-3$','15','3','$-15$'],d:1,g:'$6 - (-9) = 6 + 9 = 15$.'}},
    {t:'Tính chất của phép cộng',
     h:`<p>Phép cộng số nguyên có tính giao hoán, kết hợp như số tự nhiên. Tính tổng nhiều số: nhóm các số dương với nhau, các số âm với nhau, hoặc nhóm hai số đối nhau.</p>
        <p>$(-53) + 98 + 53 = [(-53) + 53] + 98 = 98$.</p>`,
     hoi:{q:'$(-17) + 30 + (-13)$ bằng',o:['0','$-30$','60','26'],d:0,g:'$(-17) + (-13) = -30$, rồi $-30 + 30 = 0$.'}},
  ],
  nhoNhanh:[['Cùng âm','Cộng phần số, đặt dấu −'],['Khác dấu','Lớn trừ nhỏ, lấy dấu của số lớn'],['Trừ','Cộng với số đối'],['$a - (-b)$','$a + b$']],
  dang:[
    {t:'Cộng, trừ số nguyên',ids:['k6-14-add','m6f-14-sum','m6r-14-sum','t6-14-calc','ds6l-14-add'],
     nhan:'Tính tổng, hiệu của hai hay nhiều số nguyên.',
     cach:['Đổi phép trừ thành cộng với số đối.','Xem hai số cùng dấu hay khác dấu rồi dùng quy tắc.','Nhiều số: nhóm các số dương, nhóm các số âm.'],
     vd:{de:'Tính $(-45) - (-54) + 26 - 70$.',giai:['$= -45 + 54 + 26 - 70$','$= (54 + 26) - (45 + 70)$','$= 80 - 115 = -35$.']},
     sai:'Đổi dấu cả số đứng trước dấu trừ.'},
    {t:'Bài toán nhiệt độ, độ cao, thời gian',ids:['m6f-14-boat','m6l-14-temp','t6f-14-temp','t6l-14-sub','t6r-14-year','ds6-14-real'],
     nhan:'Nhiệt độ tăng, giảm; tàu nổi lên, lặn xuống; hai vật đi ngược chiều; năm trước Công nguyên.',
     cach:['Tăng, nổi lên thì cộng; giảm, lặn xuống thì trừ.','“Chênh lệch”, “cách nhau” là hiệu: lấy số lớn trừ số nhỏ.','Ghi đơn vị.'],
     vd:{de:'Buổi sáng $-6$ °C, trưa tăng 9 °C, tối giảm 11 °C so với buổi trưa. Tính nhiệt độ buổi tối.',giai:['Buổi trưa: $-6 + 9 = 3$ (°C).','Buổi tối: $3 - 11 = -8$ (°C).']},
     sai:'Lấy buổi tối trừ từ buổi sáng thay vì từ buổi trưa.'},
  ],
  giai:{'k6-14-add':['Trừ một số là cộng với số đối của số đó.','*'],
    'm6f-14-sum':['Đổi phép trừ thành cộng với số đối, rồi xem hai số cùng dấu hay khác dấu.','*'],
    'm6r-14-sum':['Nhóm các số dương với nhau, các số âm với nhau.','*'],'t6-14-calc':['Đổi phép trừ thành cộng với số đối.','*'],'m6f-14-boat':['*'],'m6l-14-temp':['Nhiệt độ tăng thì cộng, giảm thì trừ.','*','=>'],'t6f-14-temp':['Tăng thì cộng, giảm thì trừ, tính lần lượt.','*'],'t6l-14-sub':['Nổi lên thì cộng, lặn xuống thì trừ.','*'],'t6r-14-year':['*']},
  bo:['t6-17-x'],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
