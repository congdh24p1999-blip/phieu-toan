/* Bài học: Khoa học tự nhiên 6, Bài 24. Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(24,{
  moTa:'Quan sát sinh vật đơn bào trong nước ao, mô tả cơ quan của cây xanh và cơ thể người.',
  mucTieu:['Nêu được cách làm tiêu bản nước ao và chọn dụng cụ.','Chỉ được các cơ quan của một cây.','Xếp được cơ quan của người vào đúng hệ.'],
  lyThuyet:[
    {t:'Quan sát cơ thể đơn bào',
     h:'<p>Khuấy nhẹ nước ao, nhỏ một giọt lên lam kính, đậy lamen, thấm nước thừa rồi soi bằng <b>kính hiển vi</b>. Bỏ thêm vài sợi bông để sinh vật bơi chậm lại.</p><p>Có thể gặp trùng roi, trùng giày, trùng biến hình.</p>',
     hoi:{q:'Vì sao phải dùng kính hiển vi để xem trùng giày?',o:['Vì nó có màu','Vì nó bơi nhanh','Vì nó sống dưới nước','Vì nó quá nhỏ'],d:3,g:'Mắt thường không thấy rõ được.'}},
    {t:'Quan sát cơ quan của cây',
     h:y([['Hệ rễ','chùm rễ dưới gốc hành, củ cà rốt'],['Hệ chồi','thân, lá, hoa, quả']])+'<p>Cây lớn nên nhìn bằng mắt thường.</p>',
     saiHay:'Coi củ hành là rễ. Rễ hành là chùm sợi ở dưới, phần củ do bẹ lá tạo thành.',
     hoi:{q:'Phần rễ của cây hành là',o:['củ hành','chùm sợi trắng ở dưới gốc','lá hình ống','hoa hành'],d:1,g:'Chùm sợi đó hút nước cho cây.'}},
    {t:'Cơ quan của người',
     h:bang(['Hệ','Cơ quan','Chức năng'],[['Tiêu hoá','thực quản, dạ dày, ruột, gan','biến đổi thức ăn, hấp thụ chất dinh dưỡng'],['Hô hấp','khí quản, phổi','lấy oxygen, thải carbon dioxide'],['Tuần hoàn','tim, mạch máu','vận chuyển các chất']]),
     hoi:{q:'Cơ quan nào không thuộc hệ tiêu hoá?',o:['Não','Ruột non','Dạ dày','Thực quản'],d:0,g:'Não thuộc hệ thần kinh.'}},
  ],
  nhoNhanh:[['Nước ao','Có trùng roi, trùng giày'],['Đơn bào','Soi bằng kính hiển vi'],['Sợi bông','Làm sinh vật bơi chậm lại'],['Rễ hành','Chùm sợi dưới gốc'],['Hệ tiêu hoá','Thực quản, dạ dày, ruột, gan'],['Hệ hô hấp','Khí quản, phổi']],
  dang:[
    {t:'Thao tác thực hành và quan sát',ids:['th','qs','cq','zc','zd'],
     nhan:'Hỏi dụng cụ, thao tác, bộ phận thấy được trên mẫu.',
     cach:['Đơn bào: kính hiển vi. Cây, con vật: mắt thường, kính lúp.'],
     vd:{de:'Muốn trùng giày bơi chậm lại để dễ nhìn thì làm gì?',giai:['Cho vài sợi bông vào giọt nước.','Sợi bông cản đường bơi.']},
     sai:'Lấy nước máy để tìm sinh vật đơn bào.'},
    {t:'Cơ quan và hệ cơ quan ở người',ids:['zp','zg'],
     nhan:'Cho dãy cơ quan, hỏi có mấy cơ quan thuộc một hệ.',
     cach:['Đi theo đường của thức ăn: miệng, thực quản, dạ dày, ruột non, ruột già.','Gan giúp tiêu hoá nên cũng tính.'],
     vd:{de:'Trong: tim, dạ dày, phổi, ruột già, có mấy cơ quan tiêu hoá?',giai:['Tim thuộc tuần hoàn, phổi thuộc hô hấp.','Có 2 cơ quan.']},
     sai:'Quên gan thuộc hệ tiêu hoá.'},
  ],
  giai:{zp:'Theo đường đi của thức ăn từ miệng xuống. Gan cũng thuộc hệ tiêu hoá. =>'},
},6);
