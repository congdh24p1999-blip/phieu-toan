/* Bài học: Khoa học tự nhiên 7, Bài 40. Sinh sản hữu tính ở sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(40,{
  moTa:'Sinh sản hữu tính ở cây có hoa và ở động vật: hoa, thụ phấn, thụ tinh, đẻ trứng và đẻ con.',
  mucTieu:['Nêu được các bộ phận sinh sản của hoa.','Sắp được thứ tự các giai đoạn sinh sản hữu tính.','So sánh được đẻ trứng và đẻ con.'],
  lyThuyet:[
    {t:'Khái niệm và cấu tạo hoa',
     h:'<p>Sinh sản hữu tính có sự kết hợp <b>giao tử đực và giao tử cái</b> tạo thành <b>hợp tử</b>, hợp tử phát triển thành cơ thể mới mang đặc điểm của cả bố và mẹ.</p>'+y([['Nhị (chỉ nhị, bao phấn)','bao phấn chứa hạt phấn mang giao tử đực'],['Nhuỵ (đầu, vòi, bầu)','bầu chứa noãn mang giao tử cái'],['Hoa đơn tính','chỉ có nhị hoặc nhuỵ: mướp, bí, ngô'],['Hoa lưỡng tính','có cả nhị và nhuỵ: bưởi, hoa hồng']]),
     hoi:{q:'Giao tử cái của cây có hoa nằm trong',o:['hạt phấn','đầu nhuỵ','noãn','cánh hoa'],d:2,g:'Noãn ở trong bầu nhuỵ.'}},
    {t:'Từ thụ phấn đến kết quả, tạo hạt',
     h:'<ol><li><b>Thụ phấn:</b> hạt phấn rơi lên đầu nhuỵ, nhờ gió, côn trùng, người.</li><li><b>Thụ tinh:</b> giao tử đực kết hợp với giao tử cái thành hợp tử.</li><li><b>Hình thành quả và hạt:</b> noãn thành hạt, bầu nhuỵ thành quả.</li></ol>',
     saiHay:'Coi thụ phấn là thụ tinh. Thụ phấn chỉ là hạt phấn đến được đầu nhuỵ.',
     hoi:{q:'Sau thụ tinh, bầu nhuỵ phát triển thành',o:['hạt','quả','nhị','cánh hoa'],d:1,g:'Noãn thành hạt, bầu thành quả.'}},
    {t:'Sinh sản hữu tính ở động vật',
     h:'<p>Tạo tinh trùng và trứng → thụ tinh thành hợp tử → phôi phát triển thành cơ thể mới.</p>'+y([['Đẻ trứng','cá, ếch, bò sát (đa số), chim, côn trùng'],['Đẻ con','phần lớn thú: phôi được nuôi bằng chất dinh dưỡng của mẹ qua nhau thai']])+'<p>Đẻ con có lợi thế: phôi được bảo vệ, đủ dinh dưỡng, ít phụ thuộc môi trường nên con non dễ sống.</p>',
     hoi:{q:'Ưu điểm của sinh sản hữu tính là',o:['tạo con đa dạng, dễ thích nghi','con giống hệt mẹ','không cần giao tử','chỉ cần một cơ thể'],d:0,g:'Con mang đặc điểm của cả bố và mẹ.'}},
  ],
  nhoNhanh:[['Hữu tính','Giao tử đực kết hợp giao tử cái'],['Nhị, nhuỵ','Bộ phận đực, bộ phận cái'],['Thứ tự','Tạo giao tử, thụ phấn, thụ tinh, tạo quả và hạt'],['Noãn, bầu','Thành hạt, thành quả'],['Đẻ con','Phần lớn thú'],['Con sinh ra','Đa dạng, dễ thích nghi']],
  dang:[
    {t:'Sinh sản hữu tính ở cây có hoa',ids:['ht','hoa','ss','zg','ong'],
     nhan:'Hỏi vai trò bộ phận của hoa, thứ tự giai đoạn, cách thụ phấn.',
     cach:['Vẽ nhanh bông hoa, ghi nhị và nhuỵ.','Hoa nhờ côn trùng: màu sặc sỡ, có mùi thơm. Hoa nhờ gió: hạt phấn nhiều, nhỏ, nhẹ.'],
     vd:{de:'Hoa bưởi thơm, có mật thường thụ phấn nhờ gì?',giai:['Mùi thơm và mật thu hút ong bướm.','Nhờ côn trùng.']},
     sai:'Cho rằng hạt phấn phát triển thành hạt.'},
    {t:'Sinh sản hữu tính ở động vật và người',ids:['dc','zc'],
     nhan:'Hỏi loài nào đẻ trứng, đẻ con, nơi phôi phát triển.',
     cach:['Thú đẻ con (trừ thú mỏ vịt, thú lông nhím).','Chim, ếch, cá, côn trùng phần lớn đẻ trứng.'],
     vd:{de:'Dơi đẻ trứng hay đẻ con?',giai:['Dơi là thú, không phải chim.','Đẻ con.']},
     sai:'Xếp dơi vào nhóm chim, cá heo vào nhóm cá.'},
  ],
  giai:{dc:'Phần lớn thú đẻ con. =>'},
},7);
