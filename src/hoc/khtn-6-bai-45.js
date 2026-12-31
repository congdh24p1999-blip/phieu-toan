/* Bài học: Khoa học tự nhiên 6, Bài 45. Lực cản của nước */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(45,{
  moTa:'Lực cản của nước, phụ thuộc diện tích mặt cản; lực cản không khí và ứng dụng trong đời sống.',
  mucTieu:['Nêu được lực cản của nước và chiều của nó.','Nêu được yếu tố ảnh hưởng đến lực cản.','Giải thích được vài ứng dụng.'],
  lyThuyet:[
    {t:'Lực cản của nước',
     h:'<p>Vật chuyển động trong nước chịu <b>lực cản</b>, ngược chiều chuyển động. Đi bộ dưới nước khó hơn trên cạn vì nước cản mạnh hơn không khí.</p>',
     hoi:{q:'Tàu chạy sang phải. Lực cản của nước hướng',o:['sang phải','sang trái','lên trên','xuống dưới'],d:1,g:'Lực cản luôn ngược chiều chuyển động.'}},
    {t:'Phụ thuộc vào gì?',
     h:y([['Diện tích mặt cản','càng <b>lớn</b> thì lực cản càng lớn'],['Hình dạng','<b>thuôn, nhọn</b> thì lực cản nhỏ'],['Tốc độ','đi càng nhanh lực cản càng lớn']]),
     saiHay:'Cho rằng lực cản chỉ phụ thuộc vật nặng hay nhẹ. Cùng tờ giấy, để phẳng rơi chậm hơn vo tròn.',
     hoi:{q:'Vật có hình dạng nào chịu lực cản nhỏ nhất khi đi trong nước?',o:['tấm phẳng rộng','khối lập phương','cái ô mở','thuôn dài như con cá'],d:3,g:'Nước dễ chảy qua hai bên.'}},
    {t:'Ứng dụng',
     h:bang(['Giảm lực cản','Tăng lực cản'],[['Tàu ngầm, máy bay thuôn dài','Dù mở rộng để rơi chậm'],['Đồ bơi bó sát, cúi rạp người khi đua xe','Chân vịt, bàn tay khép khi bơi']]),
     hoi:{q:'Mở dù khi nhảy khỏi máy bay để',o:['tăng lực cản, rơi chậm lại','giảm lực cản','bay lên cao','che nắng'],d:0,g:'Diện tích lớn nên không khí cản mạnh.'}},
  ],
  nhoNhanh:[['Lực cản','Ngược chiều chuyển động'],['Diện tích lớn','Lực cản lớn'],['Hình thuôn','Lực cản nhỏ'],['Nước và không khí','Nước cản mạnh hơn'],['Dù','Tăng lực cản'],['Tàu ngầm','Hình giống cá để giảm lực cản']],
  dang:[
    {t:'Lực cản và ứng dụng',ids:['cn','ud','lon','ch','ca','du','di','gi','gl','ss','dem','dem1','d1'],
     nhan:'Hỏi yếu tố ảnh hưởng, giải thích hiện tượng, đếm số cách giảm lực cản.',
     cach:['So diện tích mặt cản và hình dạng.','Thuôn, bó sát, cúi người: giảm. Rộng, xoè ra: tăng.'],
     vd:{de:'Vì sao người đua xe đạp cúi rạp người?',giai:['Phần người hứng gió nhỏ lại.','Lực cản không khí giảm.']},
     sai:'Xếp dù vào nhóm giảm lực cản.'},
    {t:'Tính từ kết quả thí nghiệm',ids:['tnk','tnd','tntb','bo','tn1'],
     nhan:'Cho số chỉ lực kế khi có nước, không có nước hoặc tốc độ đi.',
     cach:['Phần tăng thêm do nước = số chỉ khi có nước − khi chưa có nước.','Thời gian = quãng đường : quãng đường đi mỗi giây.'],
     vd:{de:'Lực kế chỉ 0,5 N khi chưa có nước, 1,3 N khi có nước. Nước cản thêm bao nhiêu?',giai:['1,3 − 0,5','= 0,8 N.']},
     sai:'Lấy số chỉ khi có nước làm lực cản của nước.'},
  ],
  giai:{tnk:'Lấy số chỉ khi có nước trừ số chỉ khi chưa có nước.',tnd:'Lấy lực kéo khi dùng tấm lớn chia cho lực kéo khi dùng tấm nhỏ.',tntb:'Cộng ba lần đo rồi chia 3.',bo:'Tính thời gian đi trên cạn và dưới nước.',dem:'Chọn trường hợp hình thuôn, bó sát hoặc thu nhỏ mặt cản. =>'},
},6);
