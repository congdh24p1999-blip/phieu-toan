/* Bài học: Khoa học tự nhiên 6, Bài 29. Virus */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(29,{
  moTa:'Virus có cấu tạo thế nào, khác vi khuẩn ra sao, các bệnh do virus, đường lây và cách phòng.',
  mucTieu:['Mô tả được hình dạng, cấu tạo của virus.','Phân biệt virus với vi khuẩn.','Kể được bệnh do virus, đường lây và cách phòng.'],
  lyThuyet:[
    {t:'Virus là gì?',
     h:'<p>Virus <b>chưa có cấu tạo tế bào</b>, nhỏ hơn vi khuẩn rất nhiều, phải dùng kính hiển vi điện tử. Virus chỉ nhân lên khi ở <b>trong tế bào sống</b>.</p>'+y([['Hình dạng','xoắn, khối, hỗn hợp'],['Cấu tạo','<b>vỏ protein</b> bọc <b>lõi vật chất di truyền</b>; một số có thêm vỏ ngoài']]),
     hoi:{q:'Virus gồm',o:['màng, tế bào chất, nhân','chỉ có nhân','lõi vật chất di truyền và vỏ protein','thành tế bào và lục lạp'],d:2,g:'Virus không có cấu tạo tế bào.'}},
    {t:'Virus khác vi khuẩn',
     h:bang(['','Virus','Vi khuẩn'],[['Cấu tạo tế bào','không','có, nhân sơ'],['Sống độc lập','không','có'],['Kháng sinh','<b>không có tác dụng</b>','có tác dụng'],['Phòng bệnh','vaccine','vaccine, vệ sinh']]),
     saiHay:'Uống kháng sinh để trị cúm. Kháng sinh không diệt được virus.',
     hoi:{q:'Biện pháp phòng bệnh do virus hiệu quả nhất là',o:['uống kháng sinh','tập thể dục buổi tối','uống nhiều nước ngọt','tiêm vaccine'],d:3,g:'Vaccine giúp cơ thể chuẩn bị sẵn để chống lại virus.'}},
    {t:'Bệnh do virus và đường lây',
     h:bang(['Bệnh','Đường lây'],[['Cúm, sởi, quai bị, thuỷ đậu, COVID-19','hô hấp: ho, hắt hơi, giọt bắn'],['Sốt xuất huyết','muỗi vằn đốt'],['Dại','vết cắn của chó, mèo bị dại'],['Viêm gan B, HIV','máu, từ mẹ sang con'],['Tay chân miệng','tiếp xúc, ăn uống']])+'<p>Bị chó lạ cắn: rửa vết cắn bằng xà phòng dưới vòi nước rồi đi tiêm phòng ngay.</p>',
     hoi:{q:'Diệt muỗi, bọ gậy giúp phòng bệnh',o:['sốt xuất huyết','cúm','dại','viêm gan B'],d:0,g:'Muỗi vằn truyền virus sốt xuất huyết.'}},
  ],
  nhoNhanh:[['Virus','Chưa có cấu tạo tế bào'],['Cấu tạo','Vỏ protein và lõi di truyền'],['Nhân lên','Chỉ trong tế bào sống'],['Kháng sinh','Không diệt được virus'],['Phòng bệnh','Tiêm vaccine'],['Bệnh','Cúm, sởi, quai bị, dại, sốt xuất huyết']],
  dang:[
    {t:'Cấu tạo virus, so với vi khuẩn',ids:['vr','ss'],
     nhan:'Hỏi thành phần cấu tạo, lí do kháng sinh không có tác dụng.',
     cach:['Từ khoá: chưa có tế bào, phải sống nhờ tế bào khác.'],
     vd:{de:'Virus có phải sinh vật đơn bào không?',giai:['Virus không có tế bào.','Không phải đơn bào.']},
     sai:'Xếp virus vào giới Khởi sinh cùng vi khuẩn.'},
    {t:'Bệnh do virus, đường lây, cách phòng',ids:['bv','pb','zg','dich'],
     nhan:'Cho dãy bệnh hoặc hỏi đường lây của một bệnh.',
     cach:['Loại các bệnh vi khuẩn: tả, lao, uốn ván.','Biết đường lây thì chọn được cách phòng.'],
     vd:{de:'Đeo khẩu trang phòng được bệnh nào: cúm hay sốt xuất huyết?',giai:['Cúm lây qua giọt bắn, sốt xuất huyết qua muỗi.','Phòng được cúm.']},
     sai:'Cho rằng uốn ván do virus. Bệnh này do vi khuẩn.'},
  ],
  giai:{bv:'Loại các bệnh do vi khuẩn như tả, lao, uốn ván. =>'},
},6);
