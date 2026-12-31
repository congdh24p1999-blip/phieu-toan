/* Bài học: Khoa học tự nhiên 9, Bài 28. Lipid */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(28,{
  moTa:'Khái niệm lipid, công thức chất béo, phản ứng xà phòng hoá, vai trò của lipid và cách ăn chất béo hợp lí.',
  mucTieu:['Nêu được khái niệm lipid, chất béo.','Viết được phương trình xà phòng hoá.','Tính được khối lượng glycerol, xà phòng, năng lượng.'],
  lyThuyet:[
    {t:'Lipid và chất béo',
     h:'<p><b>Lipid</b> là hợp chất hữu cơ có trong tế bào sống, không tan trong nước, tan trong dung môi hữu cơ như xăng, dầu hoả. Lipid gồm chất béo, sáp…</p><p><b>Chất béo</b> là ester của glycerol C3H5(OH)3 với acid béo, công thức chung <b>(RCOO)3C3H5</b>, R thường là C17H35, C17H33, C15H31. Mỡ động vật thường rắn, dầu thực vật thường lỏng.</p>',
     hoi:{q:'Dầu ăn tan tốt trong',o:['nước','nước muối','giấm','xăng'],d:3,g:'Chất béo tan trong dung môi hữu cơ.'}},
    {t:'Phản ứng xà phòng hoá',
     h:'<p>Đun chất béo với dung dịch kiềm:</p>'+giua('(RCOO)3C3H5 + 3NaOH ->{t°} 3RCOONa + C3H5(OH)3')+'<p>Muối RCOONa của acid béo là thành phần chính của xà phòng.</p>',
     saiHay:'Quên hệ số 3 trước NaOH và muối.',
     hoi:{q:'Xà phòng hoá 1 mol chất béo cần số mol NaOH là',o:['1','3','2','6'],d:1,g:'Phân tử chất béo có ba nhóm ester.'}},
    {t:'Vai trò và sử dụng',
     h:'<p>Lipid cấu tạo màng tế bào, dự trữ và cung cấp năng lượng (1 g chất béo cho khoảng 38 kJ), hoà tan vitamin A, D, E, K.</p><p>Ăn cân đối dầu thực vật và mỡ động vật, tăng cá, hạt; hạn chế đồ chiên rán nhiều lần. Bảo quản kín, mát để tránh ôi.</p>',
     hoi:{q:'Vì sao không nên dùng lại dầu ăn đã rán nhiều lần?',o:['Sinh ra chất có hại','Dầu bị đông','Dầu tan trong nước','Dầu mất màu'],d:0,g:'Đun ở nhiệt độ cao nhiều lần, chất béo bị oxi hoá thành chất hại sức khoẻ.'}},
  ],
  nhoNhanh:[['Chất béo','(RCOO)3C3H5'],['Glycerol','C3H5(OH)3, 92 g/mol'],['Xà phòng hoá','1 mol chất béo cần 3 mol NaOH'],['Năng lượng','Khoảng 38 kJ mỗi gam'],['Bảo toàn khối lượng','m(béo) + m(NaOH) = m(muối) + m(glycerol)']],
  dang:[
    {t:'Khái niệm, tính chất, vai trò',ids:['li','tp','cb','xp','nb','tn1','sk','dem','so2'],
     nhan:'Hỏi chất nào là chất béo, thực phẩm giàu chất béo, sản phẩm xà phòng hoá.',
     cach:['Chất béo phải có dạng (RCOO)3C3H5.','CH3COOC2H5 là ester nhưng không phải chất béo.','Sản phẩm với NaOH: muối của acid béo và glycerol.'],
     vd:{de:'Dầu mỡ bôi trơn máy có phải chất béo không?',giai:['Không. Đó là hỗn hợp hydrocarbon từ dầu mỏ.','Chất béo là ester của glycerol với acid béo.']},
     sai:'Coi mọi chất nhờn đều là chất béo.'},
    {t:'Tính theo phản ứng xà phòng hoá, năng lượng',ids:['gly','naoh','bt','bx','nl','tinh'],
     nhan:'Cho khối lượng chất béo, NaOH hoặc glycerol.',
     cach:['Không biết công thức chất béo: dùng bảo toàn khối lượng.','Biết công thức: đổi ra mol, tỉ lệ 1 : 3 : 3 : 1.','Xà phòng chứa a% muối: m(xà phòng) = m(muối) : a%.'],
     vd:{de:'100 kg chất béo cần 12 kg NaOH, tạo 9,2 kg glycerol. Tính khối lượng muối.',giai:['m = 100 + 12 − 9,2 = 102,8 kg.']},
     sai:'Nhân với phần trăm muối khi tìm khối lượng xà phòng, đúng ra phải chia.'},
  ],
  giai:{gly:'1 mol chất béo tạo 1 mol glycerol.',naoh:'1 mol chất béo phản ứng với 3 mol NaOH.',bt:'Dùng định luật bảo toàn khối lượng.',bx:'Tính khối lượng muối, rồi suy ra khối lượng xà phòng.',nl:'Nhân số gam chất béo với năng lượng của 1 g.'},
},9);
