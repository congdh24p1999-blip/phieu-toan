/* Bài học: Khoa học tự nhiên 6, Bài 33. Thực hành: Quan sát các loại nấm */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(33,{
  moTa:'Quan sát nấm mốc bằng kính hiển vi và nấm quả thể như nấm rơm; nhận ra các bộ phận.',
  mucTieu:['Nêu được các bước quan sát nấm mốc.','Chỉ được các bộ phận của nấm quả thể.','Biết giữ an toàn khi thực hành với nấm.'],
  lyThuyet:[
    {t:'Quan sát nấm mốc',
     h:'<p>1. <b>Đeo khẩu trang, găng tay</b> để không hít bào tử. 2. Dùng kim mũi mác lấy một ít sợi mốc. 3. Đặt vào giọt nước trên lam kính. 4. Đậy lamen, thấm nước thừa. 5. Soi kính hiển vi: thấy <b>sợi nấm</b> và bào tử.</p>',
     hoi:{q:'Đeo khẩu trang khi quan sát nấm mốc để',o:['nấm không chết','tránh hít phải bào tử','nhìn rõ hơn','nấm mọc nhanh'],d:1,g:'Bào tử nhẹ, dễ bay, có thể gây dị ứng.'}},
    {t:'Quan sát nấm quả thể',
     h:bang(['Bộ phận','Vai trò'],[['Mũ nấm','che chở phiến nấm'],['Phiến nấm','mang bào tử'],['Cuống nấm','nâng đỡ mũ nấm'],['Sợi nấm','mọc sâu trong rơm, <b>hút nước và chất dinh dưỡng</b>']])+'<p>Nấm rơm to nên nhìn bằng mắt thường hoặc kính lúp.</p>',
     saiHay:'Gọi sợi nấm là rễ. Nấm không phải thực vật, không có rễ.',
     hoi:{q:'Bào tử của nấm rơm nằm ở',o:['cuống nấm','sợi nấm','trong đất','phiến nấm'],d:3,g:'Phiến nấm ở mặt dưới mũ nấm.'}},
    {t:'Chọn dụng cụ',
     h:y([['Mắt thường, kính lúp','nấm rơm, nấm hương, nấm sò'],['Kính hiển vi','nấm mốc (thấy sợi và bào tử), nấm men']]),
     hoi:{q:'Muốn thấy từng tế bào nấm men phải dùng',o:['kính hiển vi','mắt thường','kính lúp','kính thiên văn'],d:0,g:'Nấm men đơn bào, chỉ vài µm.'}},
  ],
  nhoNhanh:[['Nấm mốc','Soi bằng kính hiển vi'],['Nấm rơm','Mắt thường, kính lúp'],['Phiến nấm','Mang bào tử'],['Sợi nấm','Hút chất dinh dưỡng'],['An toàn','Đeo khẩu trang, găng tay'],['Nấm men','Đơn bào']],
  dang:[
    {t:'Các bước và an toàn khi thực hành',ids:['th','zk','zc','zd'],
     nhan:'Hỏi thao tác, dụng cụ, mẫu vật phù hợp.',
     cach:['Nấm nhỏ: làm tiêu bản, soi kính hiển vi. Nấm to: quan sát trực tiếp.','Luôn rửa tay sau khi làm.'],
     vd:{de:'Có nên thổi vào mẩu bánh mì mốc cho bớt bụi?',giai:['Thổi làm bào tử bay ra.','Không nên.']},
     sai:'Bỏ qua khẩu trang vì nghĩ mốc bánh mì vô hại.'},
    {t:'Bộ phận của nấm',ids:['bp','zg'],
     nhan:'Hỏi tên và chức năng từng bộ phận.',
     cach:['Từ trên xuống: mũ, phiến, cuống, sợi nấm.'],
     vd:{de:'Cắt bỏ hết sợi nấm trong rơm thì nấm ra sao?',giai:['Sợi nấm hút nước, chất dinh dưỡng.','Nấm không lớn được.']},
     sai:'Cho rằng cuống nấm hút chất dinh dưỡng từ rơm.'},
  ],
  giai:{},
},6);
