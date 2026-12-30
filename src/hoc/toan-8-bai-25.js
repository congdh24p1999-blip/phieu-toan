/* Bài học: Toán 8, Bài 25. Phương trình bậc nhất một ẩn. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:25,ch:7,
  moTa:'Phương trình bậc nhất một ẩn, quy tắc chuyển vế và nhân, giải phương trình có ngoặc, có mẫu; số nghiệm và tham số; có câu tự luyện.',
  mucTieu:['Nhận ra phương trình bậc nhất một ẩn, kiểm tra được nghiệm.','Giải được phương trình có ngoặc, có mẫu là số.','Biết khi nào phương trình vô nghiệm, vô số nghiệm.'],
  lyThuyet:[
    {t:'Phương trình và nghiệm',
     h:`<p>Phương trình ẩn $x$ có dạng $A(x) = B(x)$. Số $x_0$ là <b>nghiệm</b> nếu thay vào thì hai vế bằng nhau. Giải phương trình là tìm <b>tất cả</b> các nghiệm.</p>
        <p>Ví dụ $x = 2$ là nghiệm của $3x - 1 = x + 3$ vì hai vế cùng bằng 5.</p>`,
     hoi:{q:'$x = -1$ là nghiệm của phương trình nào?',o:['$2x + 1 = 3$','$x + 3 = 2$','$3x = 3$','$x - 1 = 0$'],d:1,g:'$-1 + 3 = 2$, đúng.'}},
    {t:'Phương trình bậc nhất một ẩn',
     h:`<p>Có dạng <b>$ax + b = 0$ với $a ≠ 0$</b>. Cách giải: $ax = -b$, rồi $x = -[b|a]$. Phương trình bậc nhất luôn có <b>đúng một nghiệm</b>.</p>
        <p>Hai quy tắc được dùng: <b>chuyển vế</b> một hạng tử thì đổi dấu hạng tử đó; <b>nhân (chia) cả hai vế</b> với cùng một số khác 0.</p>`,
     saiHay:'Từ $3x = 6$ viết $x = 6 - 3$. Số 3 là thừa số nên phải chia: $x = 6 : 3 = 2$.',
     hoi:{q:'Nghiệm của $-2x + 8 = 0$ là',o:['$-4$','10','4','$-10$'],d:2,g:'$-2x = -8$ nên $x = 4$.'}},
    {t:'Đưa về dạng bậc nhất',
     h:`<ol><li>Có mẫu: nhân hai vế với mẫu chung để khử mẫu.</li><li>Có ngoặc: mở ngoặc.</li><li>Chuyển các hạng tử chứa $x$ sang một vế, số sang vế kia.</li><li>Thu gọn và chia cho hệ số của $x$.</li></ol>
        <p>Ví dụ $[x + 1|2] = [x - 1|3] + 1$. Nhân với 6: $3(x + 1) = 2(x - 1) + 6$, $3x + 3 = 2x + 4$, $x = 1$.</p>`,
     saiHay:'Khử mẫu mà quên nhân hạng tử không có mẫu (số 1 phải thành 6).',
     hoi:{q:'Khử mẫu $[x|2] - 1 = [x|5]$ được',o:['$5x - 1 = 2x$','$5x - 10 = 2x$','$2x - 10 = 5x$','$x - 10 = x$'],d:1,g:'Nhân mọi hạng tử với 10: $5x - 10 = 2x$.'}},
    {t:'Vô nghiệm, vô số nghiệm',
     h:`<p>Thu gọn mà ẩn biến mất thì nhìn đẳng thức còn lại:</p>
        <ul><li>$0x = 5$: không số nào thoả mãn, phương trình <b>vô nghiệm</b>.</li><li>$0x = 0$: số nào cũng thoả mãn, phương trình có <b>vô số nghiệm</b>.</li></ul>`,
     hoi:{q:'Phương trình $2(x + 1) = 2x + 3$',o:['có nghiệm $x = 1$','có nghiệm $x = 0$','có vô số nghiệm','vô nghiệm'],d:3,g:'$2x + 2 = 2x + 3$ dẫn tới $0x = 1$, vô lí.'}},
  ],
  nhoNhanh:[['Dạng','$ax + b = 0$, $a ≠ 0$'],['Nghiệm','$x = -[b|a]$'],['Chuyển vế','Đổi dấu'],['Khử mẫu','Nhân mọi hạng tử với mẫu chung'],['$0x = 5$; $0x = 0$','Vô nghiệm; vô số nghiệm']],
  dang:[
    {t:'Nhận biết, kiểm tra nghiệm',ids:['m8-7-isl','m8-7-root','m8-7-nsol'],
     nhan:'Hỏi phương trình nào là bậc nhất, số nào là nghiệm, có bao nhiêu nghiệm.',
     cach:['Bậc nhất: ẩn chỉ có số mũ 1, hệ số của $x$ khác 0, không có ẩn ở mẫu, chỉ một ẩn.','Kiểm tra nghiệm: thay số vào hai vế.','Đếm nghiệm: thu gọn hai vế rồi so sánh.'],
     vd:{de:'Phương trình $3(x - 2) = 3x - 6$ có bao nhiêu nghiệm?',giai:['Vế trái: $3x - 6$, giống hệt vế phải.','Hai vế bằng nhau với mọi $x$ nên có vô số nghiệm.']},
     sai:'Kết luận $0x = 0$ là vô nghiệm.'},
    {t:'Giải phương trình',ids:['m8-7-solve1','m8-7-solve2','m8-7-solve3','m8-7-solve4','t8-7-sol','t8-7-lin','t8-7-frac','ds8-7-eq'],
     nhan:'Yêu cầu giải phương trình có ngoặc, có mẫu.',
     cach:['Khử mẫu, mở ngoặc.','Chuyển vế đổi dấu, thu gọn.','Chia cho hệ số của $x$, thử lại vào đề.'],
     vd:{de:'Giải $[2x - 1|3] = [x + 2|4]$.',giai:['Nhân hai vế với 12: $4(2x - 1) = 3(x + 2)$.','$8x - 4 = 3x + 6$.','$5x = 10$, $x = 2$.','Thử lại: hai vế cùng bằng 1.']},
     sai:'Mở ngoặc có dấu trừ đằng trước mà không đổi dấu hạng tử sau.'},
    {t:'Tìm tham số m',ids:['m8-7-param','t8-7-param'],
     nhan:'Phương trình có chữ $m$, cho biết trước một nghiệm.',
     cach:['Thay nghiệm vào chỗ của $x$.','Được phương trình bậc nhất ẩn $m$, giải tìm $m$.'],
     vd:{de:'Tìm $m$ để $(m - 1)x + 4 = 2x$ có nghiệm $x = 2$.',giai:['Thay $x = 2$: $2(m - 1) + 4 = 4$.','$2(m - 1) = 0$ nên $m = 1$.']},
     sai:'Thay nhầm giá trị vào $m$.'},
  ],
  giai:{
    'm8-7-isl':['*'],'m8-7-root':['*'],'m8-7-nsol':['Mở ngoặc, thu gọn hai vế rồi so sánh.','*'],'m8-7-solve1':['Chuyển số sang vế phải, đổi dấu, rồi chia cho hệ số của $x$.','*'],'m8-7-solve2':['Chuyển các hạng tử chứa $x$ sang một vế, số sang vế kia, nhớ đổi dấu.','*'],
    'm8-7-solve3':['Mở ngoặc, rồi chuyển vế đổi dấu.','*'],'m8-7-solve4':['*'],'t8-7-sol':['Mở ngoặc, rồi chuyển vế đổi dấu.','*'],'t8-7-lin':['Mở ngoặc, rồi chuyển vế đổi dấu.','*'],'t8-7-frac':['*'],'m8-7-param':['*'],'t8-7-param':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
