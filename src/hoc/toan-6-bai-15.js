/* Bài học: Toán 6, Bài 15. Quy tắc dấu ngoặc. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:15,ch:3,
  moTa:'Quy tắc bỏ dấu ngoặc có dấu cộng, dấu trừ đằng trước, tính hợp lí tổng nhiều số nguyên; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Bỏ được dấu ngoặc đúng quy tắc.','Đổi chỗ, nhóm các số hạng để tính nhanh.'],
  lyThuyet:[
    {t:'Bỏ dấu ngoặc',
     h:`<ul><li>Trước ngoặc là dấu <b>“+”</b>: bỏ ngoặc, <b>giữ nguyên</b> dấu các số hạng.</li><li>Trước ngoặc là dấu <b>“−”</b>: bỏ ngoặc, <b>đổi dấu tất cả</b> các số hạng bên trong.</li></ul>
        <p>$12 + (5 - 8) = 12 + 5 - 8$</p><p>$12 - (5 - 8) = 12 - 5 + 8$</p>`,
     saiHay:'Chỉ đổi dấu số hạng đầu: $12 - (5 - 8) = 12 - 5 - 8$. Số $-8$ cũng phải đổi thành $+8$.',
     hoi:{q:'$a - (b + c - d)$ bằng',o:['$a - b + c - d$','$a - b - c - d$','$a - b - c + d$','$a + b + c - d$'],d:2,g:'Đổi dấu cả ba số hạng: $-b$, $-c$, $+d$.'}},
    {t:'Tổng đại số',
     h:`<p>Dãy các phép cộng, trừ số nguyên có thể viết gọn không cần dấu cộng và ngoặc: $(-3) + 7 - (-5)$ viết thành $-3 + 7 + 5$.</p>
        <p>Khi đó được <b>đổi chỗ</b> các số hạng <b>kèm theo dấu của chúng</b>, hoặc đặt ngoặc để nhóm. Đặt ngoặc mà trước ngoặc là dấu “−” thì cũng phải đổi dấu các số hạng trong ngoặc.</p>`,
     hoi:{q:'$45 - 28 - 12$ bằng',o:['$45 - (28 - 12)$','$45 - (28 + 12)$','$45 + (28 - 12)$','$(45 - 28) + 12$'],d:1,g:'Đặt ngoặc sau dấu trừ thì $-12$ đổi thành $+12$ ở trong ngoặc.'}},
    {t:'Tính hợp lí',
     h:`<p>Bỏ ngoặc rồi tìm hai số đối nhau hoặc hai số cho kết quả tròn.</p>
        <p>$(98 - 478) - (98 + 70) = 98 - 478 - 98 - 70 = (98 - 98) - 478 - 70 = -548$.</p>`,
     hoi:{q:'$885 - (885 - 79)$ bằng',o:['$-79$','1 691','79','0'],d:2,g:'$885 - 885 + 79 = 79$.'}},
  ],
  nhoNhanh:[['Dấu + trước ngoặc','Giữ nguyên dấu'],['Dấu − trước ngoặc','Đổi dấu tất cả'],['Đổi chỗ','Mang theo dấu đứng trước'],['Tính nhanh','Ghép hai số đối nhau']],
  dang:[
    {t:'Bỏ ngoặc và tính',ids:['k6-15-brk','m6m-15-open','m6m-15-val','t6l-15-brk','ds6f-15-brk','ds6m-15-rule','ds6-14-calc'],
     nhan:'Biểu thức có ngoặc, trong ngoặc có số lặp lại ở ngoài ngoặc.',
     cach:['Nhìn dấu đứng trước từng ngoặc.','Bỏ ngoặc đúng quy tắc.','Ghép các số đối nhau rồi tính phần còn lại.'],
     vd:{de:'Tính $(215 - 63) - (215 - 163)$.',giai:['$= 215 - 63 - 215 + 163$','$= (215 - 215) + (163 - 63)$','$= 0 + 100 = 100$.']},
     sai:'Viết $-(215 - 163) = -215 - 163$.'},
    {t:'Tính hợp lí tổng nhiều số',ids:['t6-14-calc','t6f-15-quick','t6-15-quick'],
     nhan:'Dãy cộng, trừ dài; các số gần bằng nhau; dấu cộng và trừ xen kẽ.',
     cach:['Nhóm các số gần bằng nhau, một cộng một trừ.','Dãy $1 - 2 + 3 - 4 + …$: nhóm từng cặp rồi đếm số cặp.'],
     vd:{de:'Tính $S = 1 - 2 + 3 - 4 + … + 99 - 100$.',giai:['Mỗi cặp $(1 - 2)$, $(3 - 4)$, … bằng $-1$.','Có $100 : 2 = 50$ cặp.','$S = -50$.']},
     sai:'Đếm 100 cặp thay vì 50 cặp.'},
    {t:'Tính giá trị biểu thức có chữ, trục số',ids:['t6f-15-x','m6f-15-axis'],
     nhan:'Cho giá trị của $x$ rồi tính; hỏi số ứng với một điểm trên trục số.',
     cach:['Bỏ ngoặc trước hoặc thay số trước đều được.','Thay số âm thì đặt trong ngoặc.'],
     vd:{de:'Tính $(-30) - (x - 12)$ với $x = -8$.',giai:['$(-30) - (x - 12) = -30 - x + 12 = -18 - x$.','Với $x = -8$: $-18 - (-8) = -18 + 8 = -10$.']},
     sai:'Thay $x = -8$ mà quên ngoặc: $-18 - 8 = -26$.'},
  ],
  giai:{'k6-15-brk':['Trước ngoặc là dấu “−” thì đổi dấu các số hạng trong ngoặc.','*'],'m6m-15-open':['*'],'m6m-15-val':['Bỏ ngoặc, đổi dấu các số hạng trong ngoặc.','*'],'t6l-15-brk':['Bỏ ngoặc rồi ghép hai số đối nhau.','*'],'t6-14-calc':['Viết gọn thành tổng, bỏ ngoặc.','*'],'t6f-15-quick':['Nhóm các số gần bằng nhau.','*'],'t6-15-quick':['*'],'t6f-15-x':['*'],'m6f-15-axis':['Bên phải gốc O là số dương, bên trái là số âm.','*','=>']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
