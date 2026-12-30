/* Bài học: Toán 8, Bài 32. Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:32,ch:8,sim:'thucnghiem',
  moTa:'Xác suất thực nghiệm, vì sao thử càng nhiều càng gần xác suất, ước lượng và dự báo trong thực tế; có mô phỏng rút bi và câu tự luyện.',
  mucTieu:['Tính được xác suất thực nghiệm từ số liệu.','Dùng xác suất thực nghiệm để ước lượng xác suất.','Dự báo số lần xảy ra, số vật trong tập lớn.'],
  lyThuyet:[
    {t:'Xác suất thực nghiệm',
     h:`<p>Thực hiện $n$ lần, biến cố $E$ xảy ra $k$ lần thì <b>xác suất thực nghiệm</b> của $E$ là $[k|n]$.</p>
        <p>Ví dụ ném bóng 25 lần, vào rổ 15 lần: xác suất thực nghiệm của “bóng vào rổ” là $[15|25] = 0,6$.</p>`,
     saiHay:'Lấy $k$ chia cho số lần <b>không</b> xảy ra: 15 : 10.',
     hoi:{q:'Tung đồng xu 40 lần, có 18 lần sấp. Xác suất thực nghiệm của “mặt sấp” là',o:['0,5','0,45','0,55','0,18'],d:1,g:'$[18|40] = 0,45$. Đó là kết quả của lần thử này, không nhất thiết bằng 0,5.'}},
    {t:'Liên hệ với xác suất',
     h:`<p>Khi số lần thực hiện <b>càng lớn</b>, xác suất thực nghiệm càng gần xác suất của biến cố. Vì thế khi không tính được xác suất bằng tỉ số (tắc đường, sản phẩm lỗi, ném trúng rổ), ta <b>ước lượng</b> nó bằng xác suất thực nghiệm với số lần theo dõi đủ lớn.</p>`,
     saiHay:'Cho rằng tung đồng xu 10 lần thì phải có đúng 5 lần sấp.',
     hoi:{q:'Kết quả nào ước lượng xác suất đáng tin hơn?',o:['Thử 10 lần','Thử 50 lần','Thử 2 000 lần','Như nhau'],d:2,g:'Số lần thử càng lớn thì xác suất thực nghiệm càng gần xác suất.'}},
    {t:'Dự báo',
     h:`<p>Biết xác suất (hoặc ước lượng của nó) là $p$, thực hiện $N$ lần thì biến cố xảy ra <b>khoảng $N*p$</b> lần.</p>
        <p>Ví dụ kiểm tra 200 sản phẩm thấy 6 sản phẩm lỗi: $p ≈ [6|200] = 0,03$. Lô 5 000 sản phẩm có khoảng 5 000 · 0,03 = 150 sản phẩm lỗi.</p>
        <p>Đây là <b>ước lượng</b>, thực tế có thể lệch đôi chút nên nói “khoảng”.</p>`,
     hoi:{q:'Khảo sát 100 người có 35 người đi xe buýt. Trong 2 000 người, số người đi xe buýt khoảng',o:['350','1 300','700','35'],d:2,g:'$2 000*0,35 = 700$.'}},
  ],
  nhoNhanh:[['Xác suất thực nghiệm','$[k|n]$: số lần xảy ra : số lần thực hiện'],['Số lần càng lớn','Càng gần xác suất'],['Dự báo','Khoảng $N*p$ lần'],['Ước lượng số cá','Đã đánh dấu · bắt lại : số con có dấu']],
  dang:[
    {t:'Tính xác suất thực nghiệm',ids:['m8-8-exp1','m8n-32-freq','t8-8-exp','m8-8-exp2','ds8-8-exp','ds8n-32-shoot'],
     nhan:'Cho số lần thực hiện và số lần xảy ra, hoặc cho bảng kết quả.',
     cach:['Cộng số lần của mọi kết quả làm biến cố xảy ra.','Chia cho tổng số lần thực hiện.'],
     vd:{de:'Gieo xúc xắc 50 lần, số lần ra 1; 2; 3; 4; 5; 6 chấm là 7; 9; 8; 10; 6; 10. Tính xác suất thực nghiệm của “số chấm chẵn”.',giai:['Số lần ra 2, 4, 6 chấm: 9 + 10 + 10 = 29.','Xác suất thực nghiệm: $[29|50] = 0,58$.']},
     sai:'Đếm số mặt (3 mặt chẵn) thay vì số lần.'},
    {t:'Ước lượng, dự báo',ids:['m8-8-est','m8-8-forecast','m8n-32-est','t8-8-est','t8x-32-est','t8n-32-pct'],
     nhan:'Có chữ “ước lượng”, “dự đoán khoảng”.',
     cach:['Tính xác suất thực nghiệm (hoặc xác suất).','Nhân với số lần hoặc số vật cần dự báo.','Đề hỏi phần còn lại thì lấy tổng trừ đi.'],
     vd:{de:'Hộp có 20 viên bi đỏ và xanh. Lấy 1 viên, xem màu rồi trả lại, 200 lần có 70 lần đỏ. Ước lượng số bi đỏ.',giai:['Xác suất thực nghiệm lấy bi đỏ: $[70|200] = 0,35$.','Số bi đỏ khoảng $20*0,35 = 7$ viên.']},
     sai:'Trả lời số bi đỏ khi đề hỏi số bi xanh.'},
    {t:'Ước lượng số cá trong hồ',ids:['t8n-32-fish'],
     nhan:'Bắt, đánh dấu, thả lại, bắt tiếp rồi đếm số con có dấu.',
     cach:['Tỉ lệ cá có dấu trong lần bắt sau xấp xỉ tỉ lệ cá có dấu trong cả hồ.','Lập tỉ lệ thức rồi tính tổng số cá.'],
     vd:{de:'Đánh dấu 100 con cá rồi thả. Lần sau bắt 80 con, có 5 con mang dấu. Ước lượng số cá trong hồ.',giai:['Tỉ lệ cá có dấu: $[5|80] ≈ [100|N]$.','$N ≈ 100*80 : 5 = 1 600$ (con).']},
     sai:'Lấy 100 · 5 : 80.'},
  ],
  giai:{
    'm8-8-exp1':['*'],'m8n-32-freq':['*'],'t8-8-exp':['*'],'m8-8-exp2':['*'],'m8-8-est':['*'],'m8-8-forecast':['*'],'m8n-32-est':['*'],'t8-8-est':['*'],'t8x-32-est':['*'],'t8n-32-pct':['*'],'t8n-32-fish':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
