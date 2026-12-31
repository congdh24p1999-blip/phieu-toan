/* Bài học: Khoa học tự nhiên 7, Bài 35. Thực hành: Cảm ứng ở sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(35,{
  moTa:'Làm thí nghiệm hướng sáng, hướng nước, hướng tiếp xúc ở cây và quan sát tập tính của động vật.',
  mucTieu:['Nêu được cách bố trí thí nghiệm hướng sáng, hướng nước.','Nhận ra được các kiểu cảm ứng ở thực vật.','Gọi đúng tên một số tập tính của động vật.'],
  lyThuyet:[
    {t:'Thí nghiệm hướng sáng',
     h:'<p>Hai chậu cây non giống nhau úp hai hộp giấy. Hộp A khoét lỗ <b>bên cạnh</b>, hộp B khoét lỗ <b>phía trên</b>.</p><p>Sau vài ngày, cây ở hộp A nghiêng về phía lỗ, cây ở hộp B mọc thẳng. Ngọn cây hướng về phía có ánh sáng.</p>',
     hoi:{q:'Cây trong hộp có lỗ ở bên cạnh sẽ',o:['mọc thẳng','mọc quay lưng với lỗ','nghiêng về phía lỗ','không mọc'],d:2,g:'Ngọn cây hướng về nguồn sáng.'}},
    {t:'Thí nghiệm hướng nước, hướng tiếp xúc',
     h:'<p><b>Hướng nước:</b> gieo hạt vào hai khay, một khay tưới đều, một khay chỉ đặt nguồn nước ở một bên. Rễ ở khay thứ hai mọc cong về phía có nước.</p><p><b>Hướng tiếp xúc:</b> trồng cây mướp, dưa cạnh que làm giàn, tua cuốn quấn quanh que.</p>',
     saiHay:'Tưới đều cả hai khay. Khi đó không thấy rễ hướng về phía nào.',
     hoi:{q:'Rễ cây mọc lan về phía có nước là tính',o:['hướng sáng','hướng nước','hướng tiếp xúc','hướng nhiệt'],d:1,g:'Kích thích là nước.'}},
    {t:'Quan sát tập tính động vật',
     h:y([['Săn mồi','hổ rình mồi, nhện giăng tơ'],['Bầy đàn','sói vây mồi, đàn cá bơi cùng nhau'],['Bảo vệ lãnh thổ','hổ đánh dấu bằng nước tiểu'],['Chăm sóc con non','gà mẹ ấp trứng, chim mớm mồi'],['Di cư','chim én, cá hồi']])+'<p>Có thể xem qua băng hình rồi ghi tên loài, tập tính và ý nghĩa.</p>',
     hoi:{q:'Chim mẹ mớm mồi cho con là tập tính',o:['săn mồi','di cư','bảo vệ lãnh thổ','chăm sóc con non'],d:3,g:'Giúp con non sống sót.'}},
  ],
  nhoNhanh:[['Lỗ bên cạnh hộp','Cây nghiêng về phía lỗ'],['Rễ','Hướng nước, hướng đất, hướng dinh dưỡng'],['Tua cuốn','Hướng tiếp xúc'],['Đối chứng','Chỉ khác một điều kiện'],['Sói vây mồi','Tập tính bầy đàn'],['Hổ đánh dấu','Bảo vệ lãnh thổ']],
  dang:[
    {t:'Thí nghiệm và gọi tên cảm ứng, tập tính',ids:['tn','zg','zh','zk'],
     nhan:'Hỏi kết quả, cách bố trí thí nghiệm hoặc tên cảm ứng, tập tính.',
     cach:['Tên cảm ứng của cây = “hướng” + tên kích thích.','Tên tập tính: nhìn mục đích của hành động.'],
     vd:{de:'Ngọn cây trong phòng mọc nghiêng ra cửa sổ là tính gì?',giai:['Kích thích là ánh sáng.','Tính hướng sáng.']},
     sai:'Đậy kín cả hai hộp trong thí nghiệm hướng sáng. Khi đó không có ánh sáng để so sánh.'},
  ],
  giai:{},
},7);
