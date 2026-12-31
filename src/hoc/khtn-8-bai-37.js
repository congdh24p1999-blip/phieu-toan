/* Bài học: Khoa học tự nhiên 8, Bài 37. Hệ thần kinh và các giác quan ở người */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(37,{
  moTa:'Cấu tạo hệ thần kinh, cơ quan thị giác, thính giác, các tật về mắt và cách bảo vệ.',
  mucTieu:['Nêu được hai bộ phận của hệ thần kinh.','Nêu được cách mắt nhìn thấy vật, tai nghe được âm.','Nêu được cách khắc phục tật khúc xạ và bảo vệ mắt, tai.'],
  lyThuyet:[
    {t:'Hệ thần kinh',
     h:y([['Bộ phận trung ương','<b>não</b> và <b>tuỷ sống</b>'],['Bộ phận ngoại biên','dây thần kinh và hạch thần kinh']])+'<p>Hệ thần kinh điều khiển, điều hoà, phối hợp hoạt động của các cơ quan. Rượu, ma tuý gây hại cho hệ thần kinh. Đội mũ bảo hiểm để bảo vệ não.</p>',
     hoi:{q:'Bộ phận trung ương của hệ thần kinh gồm',o:['dây thần kinh','hạch thần kinh','não và tuỷ sống','các giác quan'],d:2,g:'Não và tuỷ sống xử lí thông tin.'}},
    {t:'Mắt và thị giác',
     h:giua('ánh sáng từ vật → giác mạc → đồng tử → thể thuỷ tinh → màng lưới → dây thần kinh thị giác → não')+'<p>Ảnh của vật hiện trên <b>màng lưới</b>. Đồng tử thu nhỏ khi sáng, dãn rộng khi tối.</p>'+y([['Cận thị','ảnh hiện trước màng lưới; đeo <b>kính phân kì</b>'],['Viễn thị','ảnh hiện sau màng lưới; đeo <b>kính hội tụ</b>'],['Loạn thị','giác mạc cong không đều; đeo kính loạn thị']]),
     hoi:{q:'Người cận thị cần đeo',o:['kính phân kì','kính hội tụ','kính lúp','kính râm'],d:0,g:'Kính phân kì đưa ảnh lùi về đúng màng lưới.'}},
    {t:'Tai và thính giác',
     h:giua('vành tai, ống tai → màng nhĩ → chuỗi xương tai → ốc tai → dây thần kinh thính giác → não')+'<p>Bảo vệ: không nghe tai nghe âm lượng lớn, không dùng vật nhọn ngoáy tai, giữ tai sạch.</p>',
     saiHay:'Cho rằng màng nhĩ cảm nhận âm thanh. Màng nhĩ chỉ rung, tế bào cảm thụ âm ở <b>ốc tai</b>.',
     hoi:{q:'Tế bào cảm thụ âm thanh nằm ở',o:['vành tai','màng nhĩ','ống tai','ốc tai'],d:3,g:'Ốc tai thuộc tai trong.'}},
  ],
  nhoNhanh:[['Trung ương thần kinh','Não, tuỷ sống'],['Ảnh của vật','Hiện trên màng lưới'],['Cận thị','Kính phân kì'],['Viễn thị','Kính hội tụ'],['Trời tối','Đồng tử dãn rộng'],['Cảm thụ âm','Ốc tai']],
  dang:[
    {t:'Hệ thần kinh',ids:['tk','nh'],
     nhan:'Hỏi cấu tạo, tác hại của rượu, ý nghĩa mũ bảo hiểm.',
     cach:['Trung ương: não, tuỷ sống. Ngoại biên: dây, hạch.','Triệu chứng loạng choạng, nói khó liên quan tới não.'],
     vd:{de:'Vì sao người say rượu dễ gây tai nạn?',giai:['Rượu làm não xử lí chậm, mất phối hợp động tác.','Phản ứng chậm nên dễ gây tai nạn.']},
     sai:'Coi hệ thần kinh chỉ có não.'},
    {t:'Mắt và tai',ids:['mt','tt','zg','zc','ct'],
     nhan:'Hỏi đường truyền ánh sáng, âm thanh; tật của mắt và cách khắc phục.',
     cach:['Cận: phân kì. Viễn: hội tụ.','Tai: đi từ ngoài vào trong theo thứ tự.'],
     vd:{de:'Đau mắt đỏ lây qua đường nào, phòng ra sao?',giai:['Lây khi tay, khăn dính dịch mắt của người bệnh.','Rửa tay, không dùng chung khăn mặt.']},
     sai:'Chọn kính hội tụ cho người cận thị.'},
  ],
},8);
