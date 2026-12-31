/* Bài học: Khoa học tự nhiên 8, Bài 21. Dòng điện, nguồn điện */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(21,{
  moTa:'Dòng điện, nguồn điện, vật dẫn điện, vật cách điện và an toàn khi dùng điện.',
  mucTieu:['Nêu được dòng điện là gì và kể được một số nguồn điện.','Phân loại được vật dẫn điện, vật cách điện.','Giải thích được vì sao mạch có dòng điện hoặc không.'],
  lyThuyet:[
    {t:'Dòng điện',
     h:'<p>Dòng điện là <b>dòng các hạt mang điện chuyển động có hướng</b>. Dấu hiệu nhận biết: đèn sáng, quạt quay, bếp nóng lên.</p><p>Dòng điện chạy qua kim loại là dòng các electron tự do chuyển động có hướng.</p>',
     hoi:{q:'Dòng điện là dòng các',o:['hạt mang điện chuyển động có hướng','nguyên tử đứng yên','hạt mang điện chuyển động hỗn loạn','phân tử không khí'],d:0,g:'Phải là hạt mang điện và chuyển động theo một hướng.'}},
    {t:'Nguồn điện',
     h:'<p>Nguồn điện cung cấp năng lượng để có dòng điện trong mạch. Mỗi nguồn (pin, acquy) có hai cực: <b>dương (+)</b> và <b>âm (−)</b>. Các nguồn: pin, acquy, pin Mặt Trời, máy phát điện.</p>',
     saiHay:'Coi bóng đèn, dây dẫn là nguồn điện. Đó là thiết bị tiêu thụ hoặc dẫn điện.',
     hoi:{q:'Vật nào là nguồn điện?',o:['Bóng đèn','Công tắc','Dây đồng','Acquy'],d:3,g:'Acquy có hai cực, tạo ra được dòng điện.'}},
    {t:'Vật dẫn điện và vật cách điện',
     h:y([['Dẫn điện','kim loại (bạc, đồng, nhôm, sắt), than chì, nước thường, cơ thể người'],['Cách điện','nhựa, cao su, sứ, thuỷ tinh, gỗ khô, không khí bình thường']])+'<p>Dây điện có lõi đồng để dẫn điện, vỏ nhựa để cách điện. Tay ướt không chạm vào ổ điện vì nước dẫn điện.</p>',
     hoi:{q:'Vật cách điện là',o:['dây đồng','ruột bút chì','thước nhựa','chìa khoá sắt'],d:2,g:'Nhựa không cho dòng điện đi qua.'}},
  ],
  nhoNhanh:[['Dòng điện','Hạt mang điện chuyển động có hướng'],['Nguồn điện','Có cực dương và cực âm'],['Dẫn điện','Kim loại, than chì, nước thường'],['Cách điện','Nhựa, sứ, cao su, gỗ khô'],['Vỏ dây điện','Nhựa cách điện']],
  dang:[
    {t:'Dòng điện, nguồn điện',ids:['dd','nguon','sang','volta','chanh','ch','d1'],
     nhan:'Hỏi khái niệm, thiết bị nào là nguồn, vì sao đèn không sáng.',
     cach:['Nguồn điện phải tự tạo ra dòng điện.','Đèn không sáng: kiểm tra pin, tiếp xúc, dây đứt, bóng cháy.'],
     vd:{de:'Quả chanh cắm một thanh đồng, một thanh kẽm có phải nguồn điện không?',giai:['Nó tạo ra dòng điện nhỏ khi nối với thiết bị.','Đó là một nguồn điện (pin đơn giản).']},
     sai:'Cho rằng cứ có pin là có dòng điện. Mạch phải kín.'},
    {t:'Vật dẫn điện, vật cách điện',ids:['cd','tay','kk','chon','nhom','hv','dem','d2'],
     nhan:'Hỏi vật nào dẫn, vật nào cách điện, đèn có sáng khi chèn vật vào mạch.',
     cach:['Kim loại và than chì dẫn điện.','Chèn vật dẫn vào khoảng hở thì đèn sáng, chèn vật cách điện thì không.'],
     vd:{de:'Nối khoảng hở của mạch bằng thước gỗ khô, đèn có sáng không?',giai:['Gỗ khô cách điện.','Đèn không sáng.']},
     sai:'Quên rằng than chì trong ruột bút chì dẫn điện dù không phải kim loại.'},
  ],
},8);
