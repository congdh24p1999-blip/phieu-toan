/* Bài học: Khoa học tự nhiên 9, Bài 25. Nguồn nhiên liệu */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(25,{
  moTa:'Dầu mỏ, khí thiên nhiên, các loại nhiên liệu và cách sử dụng nhiên liệu an toàn, tiết kiệm.',
  mucTieu:['Nêu được thành phần của dầu mỏ, khí thiên nhiên, khí mỏ dầu.','Phân loại được nhiên liệu theo thể tồn tại.','Nêu được cách để nhiên liệu cháy hoàn toàn, an toàn.'],
  lyThuyet:[
    {t:'Dầu mỏ và khí thiên nhiên',
     h:'<ul><li><b>Dầu mỏ</b> là chất lỏng sánh, màu nâu đen, nhẹ hơn nước, không tan trong nước; là <b>hỗn hợp</b> nhiều hydrocarbon nên không có nhiệt độ sôi nhất định.</li><li><b>Khí thiên nhiên</b> chứa chủ yếu methane (khoảng 95%); <b>khí mỏ dầu</b> cũng chủ yếu là methane nhưng tỉ lệ thấp hơn, lẫn các alkane khác.</li></ul><p>Chưng cất dầu mỏ tách ra khí hoá lỏng, xăng, dầu hoả, dầu diesel, nhựa đường.</p>',
     hoi:{q:'Thành phần chính của khí thiên nhiên là',o:['butane','methane','hydrogen','ethylene'],d:1,g:'Methane chiếm khoảng 95%.'}},
    {t:'Phân loại nhiên liệu',
     h:y([['Rắn','than, củi'],['Lỏng','xăng, dầu hoả, dầu diesel, ethanol'],['Khí','khí thiên nhiên, khí gas, hydrogen, biogas']])+'<p>Nhiên liệu khí dễ cháy hoàn toàn nhất vì dễ trộn đều với không khí. Than, dầu mỏ, khí thiên nhiên là nhiên liệu <b>hoá thạch</b>, có hạn.</p>',
     hoi:{q:'Nhiên liệu nào không phải nhiên liệu hoá thạch?',o:['Xăng','Than đá','Dầu diesel','Khí biogas'],d:3,g:'Biogas tạo ra khi ủ chất thải hữu cơ.'}},
    {t:'Dùng nhiên liệu an toàn, hiệu quả',
     h:'<ul><li>Cung cấp đủ không khí.</li><li>Tăng diện tích tiếp xúc: chẻ nhỏ củi, đập nhỏ than, phun xăng thành sương.</li><li>Điều chỉnh lượng nhiên liệu vừa với nhu cầu.</li></ul><p>Không đốt than trong phòng kín: thiếu oxygen sinh ra CO không màu, không mùi, gây ngạt.</p>',
     saiHay:'Dập đám cháy xăng, dầu bằng nước. Xăng dầu nổi lên trên và cháy lan rộng hơn; phải dùng cát, chăn ướt hoặc bình chữa cháy.',
     hoi:{q:'Đun than trong phòng kín nguy hiểm vì sinh ra',o:['CO','O2','N2','H2O'],d:0,g:'CO rất độc.'}},
  ],
  nhoNhanh:[['Dầu mỏ','Hỗn hợp hydrocarbon, không có nhiệt độ sôi nhất định'],['Khí thiên nhiên','Khoảng 95% methane'],['Cháy tốt nhất','Nhiên liệu khí'],['Cháy hoàn toàn','Đủ không khí, tăng tiếp xúc'],['Than trong phòng kín','Ngộ độc CO']],
  dang:[
    {t:'Dầu mỏ, phân loại và sử dụng nhiên liệu',ids:['nl','ht','long','sp','the','nb','at','hd','ph','dem','mo','bep'],
     nhan:'Hỏi thành phần, sản phẩm chưng cất, loại nhiên liệu, biện pháp an toàn.',
     cach:['Hoá thạch: than, dầu, khí thiên nhiên và sản phẩm chế biến từ chúng.','Không hoá thạch: củi, rơm rạ, ethanol, biogas, hydrogen từ nước.'],
     vd:{de:'Vì sao phải chẻ nhỏ củi khi nhóm bếp?',giai:['Củi nhỏ có diện tích tiếp xúc với không khí lớn hơn.','Củi cháy nhanh và hoàn toàn hơn.']},
     sai:'Xếp ethanol, biogas vào nhiên liệu hoá thạch.'},
    {t:'Tính nhiệt lượng, lượng khí',ids:['than','v','qtn','nc','q'],
     nhan:'Cho phần trăm chất cháy, nhiệt toả ra của 1 mol hoặc 1 g nhiên liệu.',
     cach:['Lấy phần cháy được = lượng nhiên liệu · phần trăm.','Đổi ra mol rồi nhân nhiệt toả ra của 1 mol.','Nếu chỉ một phần nhiệt có ích: nhiệt cần toả ra = nhiệt có ích : phần trăm.'],
     vd:{de:'Đun nước cần 1 000 kJ, 40% nhiệt có ích, 1 g gas toả 50 kJ. Cần bao nhiêu gas?',giai:['Nhiệt cần toả ra: 1 000 : 0,4 = 2 500 kJ.','2 500 : 50 = 50 g.']},
     sai:'Nhân với 40% thay vì chia khi tính lượng nhiên liệu.'},
  ],
  giai:{than:'Chỉ carbon cháy, đổi ra mol trước.',v:'1 mol methane cho 1 mol CO2 nên thể tích hai khí bằng nhau.',qtn:'Tính thể tích methane rồi đổi ra mol.',nc:'Tính nhiệt lượng nước nhận, rồi suy ra nhiệt gas phải toả.',ph:'Loại các nhiên liệu từ sinh khối và hydrogen. =>'},
},9);
