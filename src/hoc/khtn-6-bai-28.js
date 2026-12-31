/* Bài học: Khoa học tự nhiên 6, Bài 28. Thực hành: Làm sữa chua và quan sát vi khuẩn */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(28,{
  moTa:'Cách làm sữa chua, vì sao phải ủ ấm, giữ sạch và cách quan sát vi khuẩn lactic trong sữa chua.',
  mucTieu:['Nêu được các bước làm sữa chua và lí do.','Giải thích được vì sao sữa chua có vị chua.','Nêu được cách quan sát vi khuẩn bằng kính hiển vi.'],
  lyThuyet:[
    {t:'Các bước làm sữa chua',
     h:'<p>1. Pha sữa đặc với nước nóng, để nguội đến khoảng <b>50 °C</b>. 2. Cho hộp <b>sữa chua cái</b> vào, khuấy đều. 3. Rót vào lọ sạch, đậy nắp. 4. <b>Ủ ấm 6 đến 12 giờ</b>. 5. Để tủ lạnh.</p>',
     saiHay:'Cho sữa chua cái vào sữa đang sôi. Nhiệt độ cao làm vi khuẩn chết, sữa không đông.',
     hoi:{q:'Hộp sữa chua cái có vai trò',o:['làm ngọt sữa','cung cấp vi khuẩn lactic','làm nguội sữa','tạo màu trắng'],d:1,g:'Không có vi khuẩn thì sữa không lên men.'}},
    {t:'Vì sao chua và đông lại?',
     h:'<p>Vi khuẩn lactic biến đường trong sữa thành <b>lactic acid</b>. Acid làm sữa có vị chua và đông đặc lại. Ủ ấm để vi khuẩn sinh sôi nhanh; để lạnh thì chúng hoạt động chậm, sữa chua giữ được lâu.</p>',
     hoi:{q:'Để sữa chua trong tủ lạnh nhằm',o:['vi khuẩn hoạt động chậm lại','diệt hết vi khuẩn','làm sữa ngọt hơn','tăng số vi khuẩn'],d:0,g:'Nếu để ngoài, sữa chua tiếp tục chua thêm.'}},
    {t:'Quan sát vi khuẩn',
     h:'<p>Lấy một ít sữa chua hoà loãng với nước cất, nhỏ một giọt lên lam kính, đậy lamen, thấm nước thừa rồi soi bằng <b>kính hiển vi có độ phóng đại lớn</b>. Vi khuẩn có hình que hoặc hình cầu, rất nhỏ.</p>',
     hoi:{q:'Vì sao phải hoà loãng sữa chua trước khi soi?',o:['Để vi khuẩn lớn lên','Để có màu đẹp','Để diệt vi khuẩn','Để ánh sáng đi qua, dễ nhìn'],d:3,g:'Mẫu đặc quá thì tối và rối.'}},
  ],
  nhoNhanh:[['Sữa chua cái','Cung cấp vi khuẩn lactic'],['Nhiệt độ khi trộn','Khoảng 50 °C'],['Ủ','6 đến 12 giờ, giữ ấm'],['Vị chua','Do lactic acid'],['Lọ sạch','Tránh vi khuẩn có hại'],['Tủ lạnh','Giữ sữa chua không chua thêm']],
  dang:[
    {t:'Các bước làm sữa chua và lí do',ids:['sc','vi','zg','zd'],
     nhan:'Hỏi mục đích của ủ ấm, dùng lọ sạch, để lạnh.',
     cach:['Hỏi: việc này giúp vi khuẩn lactic sống tốt hay hạn chế vi khuẩn khác?'],
     vd:{de:'Mẻ sữa chua không đông, nguyên nhân có thể là gì?',giai:['Sữa quá nóng làm chết vi khuẩn, hoặc ủ không đủ ấm.','Vi khuẩn không tạo đủ acid.']},
     sai:'Lắc lọ liên tục trong lúc ủ.'},
    {t:'Quan sát vi khuẩn',ids:['qs','zk'],
     nhan:'Hỏi dụng cụ và thao tác soi vi khuẩn.',
     cach:['Vi khuẩn chỉ vài µm nên phải dùng độ phóng đại lớn.'],
     vd:{de:'Kính lúp 10 lần có thấy vi khuẩn không?',giai:['Vi khuẩn 2 µm phóng to 10 lần mới được 0,02 mm.','Không thấy được.']},
     sai:'Nhỏ quá nhiều nước làm vi khuẩn trôi khỏi vùng nhìn.'},
  ],
  giai:{},
},6);
