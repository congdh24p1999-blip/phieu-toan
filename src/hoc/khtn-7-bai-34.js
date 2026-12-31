/* Bài học: Khoa học tự nhiên 7, Bài 34. Vận dụng hiện tượng cảm ứng ở sinh vật vào thực tiễn */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(34,{
  sim:'sinh-huongsang',
  moTa:'Dùng hiểu biết về cảm ứng để trồng trọt, chăn nuôi, bắt sâu hại và rèn thói quen tốt.',
  mucTieu:['Nêu được ứng dụng cảm ứng trong trồng trọt, chăn nuôi.','Nêu được các bước hình thành thói quen tốt.','Giải thích được một số biện pháp quen thuộc.'],
  lyThuyet:[
    {t:'Trong trồng trọt',
     h:y([['Tính hướng sáng','trồng xen canh, xoay chậu cây bên cửa sổ, tạo dáng cây cảnh'],['Tính hướng nước','tưới rãnh để rễ mọc rộng'],['Tính hướng chất dinh dưỡng','bón phân sâu để rễ ăn sâu'],['Tính hướng tiếp xúc','làm giàn cho bầu, bí, mướp'],['Tập tính của động vật','bẫy đèn bắt côn trùng, bù nhìn đuổi chim']]),
     hoi:{q:'Làm giàn cho cây mướp là dựa vào tính',o:['hướng sáng','hướng tiếp xúc','hướng nước','hướng hoá'],d:1,g:'Tua cuốn chạm vào giàn thì quấn lấy.'}},
    {t:'Trong chăn nuôi',
     h:'<ul><li>Gõ kẻng gọi cá, gà về ăn đúng giờ.</li><li>Tập cho chó, mèo đi vệ sinh đúng chỗ, làm việc theo lệnh.</li><li>Nghe nhạc, thắp đèn cho gà đẻ nhiều hơn.</li></ul><p>Các tập tính này hình thành nhờ <b>lặp lại nhiều lần</b> và <b>phần thưởng</b>.</p>',
     hoi:{q:'Gõ kẻng trước mỗi lần cho cá ăn, lâu dần nghe kẻng cá nổi lên. Đây là',o:['tập tính bẩm sinh','tính hướng sáng','phản ứng ngẫu nhiên','tập tính học được'],d:3,g:'Hình thành do lặp lại nhiều lần.'}},
    {t:'Rèn thói quen tốt ở người',
     h:'<p>Thói quen là tập tính học được. Muốn có thói quen tốt:</p><ol><li>Chọn việc cụ thể, vừa sức.</li><li>Nhắc nhở bản thân làm đúng giờ.</li><li><b>Lặp lại</b> đều đặn nhiều ngày.</li><li>Tự khen, tự điều chỉnh.</li></ol>',
     saiHay:'Chờ có hứng mới làm. Thói quen đến từ lặp lại, không đến từ hứng thú.',
     hoi:{q:'Yếu tố quan trọng nhất để hình thành thói quen là',o:['lặp lại nhiều lần','có năng khiếu bẩm sinh','có nhiều tiền','làm một lần thật lâu'],d:0,g:'Phản ứng được củng cố nhờ lặp lại.'}},
  ],
  nhoNhanh:[['Làm giàn','Hướng tiếp xúc'],['Bẫy đèn','Côn trùng bay về phía ánh sáng'],['Bù nhìn','Chim sợ người'],['Tưới rãnh','Hướng nước'],['Dạy vật nuôi','Lặp lại, có thưởng'],['Thói quen tốt','Tập tính học được']],
  dang:[
    {t:'Giải thích ứng dụng',ids:['ud','cu','ht','zp','zc','zd'],
     nhan:'Cho một biện pháp, hỏi dựa vào hiện tượng cảm ứng hay tập tính nào.',
     cach:['Tìm kích thích: ánh sáng, nước, tiếp xúc, âm thanh.','Tìm phản ứng của cây hoặc con vật.'],
     vd:{de:'Trồng ngô xen đậu dựa vào điều gì?',giai:['Ngô ưa sáng, cây cao.','Đậu thấp hơn, dùng phần ánh sáng còn lại.']},
     sai:'Gán mọi biện pháp cho tính hướng sáng.'},
  ],
  giai:{zp:'Chọn việc làm có dùng phản ứng của sinh vật với kích thích. =>'},
},7);
