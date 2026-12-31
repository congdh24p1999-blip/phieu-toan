/* Bài học: Khoa học tự nhiên 8, Bài 18. Tác dụng làm quay của lực. Moment lực */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(18,{
  moTa:'Tác dụng làm quay của lực, moment lực và cách làm vật quay dễ hơn.',
  mucTieu:['Nêu được khi nào lực làm vật quay.','Nêu được tác dụng làm quay phụ thuộc vào độ lớn của lực và khoảng cách tới trục.','Giải thích được cách đặt lực khi mở cửa, vặn ốc.'],
  lyThuyet:[
    {t:'Khi nào lực làm vật quay?',
     h:'<p>Lực làm vật quay quanh một trục khi <b>giá của lực không đi qua trục quay và không song song với trục</b>. Đẩy cửa ở sát bản lề, hoặc đẩy thẳng vào bản lề thì cửa gần như không quay.</p><p>Giá của lực là đường thẳng chứa vectơ lực.</p>',
     hoi:{q:'Lực không làm quay cánh cửa khi',o:['đặt ở tay nắm cửa','có giá đi qua bản lề','vuông góc với cánh cửa','đặt ở giữa cánh cửa'],d:1,g:'Giá đi qua trục quay thì không có tác dụng làm quay.'}},
    {t:'Moment lực',
     h:'<p>Moment lực đặc trưng cho <b>tác dụng làm quay</b> của lực. Moment lực càng lớn khi lực càng lớn và giá của lực càng xa trục quay:</p>'+giua('$M = F*d$')+'<p>$d$ là khoảng cách từ trục quay đến giá của lực (m), $M$ tính bằng N·m.</p>',
     saiHay:'Đo $d$ tới điểm đặt lực trong mọi trường hợp. Chỉ đúng khi lực vuông góc với thanh.',
     hoi:{q:'Lực 20 N có giá cách trục 0,3 m. Moment lực là',o:['60 N·m','20,3 N·m','6 N·m','0,6 N·m'],d:2,g:'20 · 0,3 = 6.'}},
    {t:'Vận dụng',
     h:'<ul><li>Tay nắm cửa đặt xa bản lề nhất.</li><li>Cờ lê cán dài vặn ốc nhẹ hơn; nên cầm ở cuối cán, đẩy vuông góc với cán.</li><li>Vòi nước tay gạt, vô lăng, bàn đạp xe đều dựa vào tác dụng làm quay.</li></ul>',
     hoi:{q:'Ốc quá chặt, cách nào giúp vặn dễ hơn?',o:['Nối dài cán cờ lê','Cầm sát con ốc','Kéo dọc theo cán','Dùng cờ lê ngắn hơn'],d:0,g:'Tăng khoảng cách thì moment lực tăng.'}},
  ],
  nhoNhanh:[['Moment lực','$M = F*d$'],['$d$','Khoảng cách từ trục đến giá của lực'],['Giá qua trục','Không làm quay'],['Muốn quay dễ','Đặt lực xa trục, vuông góc'],['Đơn vị','N·m']],
  dang:[
    {t:'Nhận biết tác dụng làm quay',ids:['q','ud','dl','yt','qv','tn','co','xd','kc','bv','vt','tl','ss','dem','d1','d2','d3'],
     nhan:'Hỏi vị trí đặt lực, trường hợp nào vật quay, so sánh moment.',
     cach:['Tìm trục quay.','Vẽ giá của lực, xem cách trục bao xa.','So tích $F*d$ của các trường hợp.'],
     vd:{de:'Lực 10 N cách trục 0,4 m và lực 20 N cách trục 0,1 m. Lực nào làm quay mạnh hơn?',giai:['10 · 0,4 = 4 N·m; 20 · 0,1 = 2 N·m.','Lực thứ nhất.']},
     sai:'Chỉ so độ lớn của lực, quên khoảng cách.'},
    {t:'Tính theo công thức moment lực',ids:['M','F','d','cua','noi'],
     nhan:'Cho lực và khoảng cách, hoặc đổi vị trí đặt lực.',
     cach:['Đổi cm ra m.','$M = F*d$.','Cùng tác dụng làm quay thì $F_1*d_1 = F_2*d_2$.'],
     vd:{de:'Đẩy ở chỗ cách bản lề 80 cm cần 15 N. Đẩy ở chỗ cách 40 cm cần bao nhiêu?',giai:['15 · 80 = $F$ · 40.','$F$ = 30 N.']},
     sai:'Cho rằng đẩy gần bản lề hơn thì cần lực nhỏ hơn.'},
  ],
  giai:{M:'Đổi cm ra m rồi nhân.',F:'Suy ra $F = [M|d]$.',d:'Suy ra $d = [M|F]$ rồi đổi ra cm.',cua:'Moment lực cần để mở cửa không đổi.',noi:'Tính moment lực cũ rồi chia cho khoảng cách mới.'},
},8);
