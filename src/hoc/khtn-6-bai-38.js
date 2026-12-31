/* Bài học: Khoa học tự nhiên 6, Bài 38. Đa dạng sinh học */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(38,{
  moTa:'Đa dạng sinh học là gì, khác nhau giữa các môi trường, vai trò, nguyên nhân suy giảm và cách bảo vệ.',
  mucTieu:['Nêu được khái niệm và biểu hiện của đa dạng sinh học.','So sánh đa dạng ở các môi trường.','Nêu được nguyên nhân suy giảm và cách bảo vệ.'],
  lyThuyet:[
    {t:'Đa dạng sinh học',
     h:'<p>Đa dạng sinh học là sự phong phú về <b>số loài, số cá thể trong loài và môi trường sống</b>.</p>'+bang(['Môi trường','Đa dạng','Sinh vật tiêu biểu'],[['Rừng mưa nhiệt đới, biển nhiệt đới','rất cao','san hô, cá hề, nhiều loài cây'],['Hoang mạc','thấp','lạc đà, xương rồng'],['Vùng cực','thấp','gấu trắng, chim cánh cụt']]),
     hoi:{q:'Vì sao hoang mạc có ít loài?',o:['Vì nhiều người ở','Vì có nhiều cây','Vì đất tốt','Vì nóng, khô, ít nước'],d:3,g:'Ít loài chịu được điều kiện khắc nghiệt.'}},
    {t:'Vai trò',
     h:y([['Với tự nhiên','giữ cân bằng, điều hoà khí hậu, bảo vệ đất và nước'],['Với con người','lương thực, thuốc, nguyên liệu, du lịch']])+'<p>Các loài liên quan với nhau: một loài mất đi thì loài ăn nó hoặc sống nhờ nó cũng bị ảnh hưởng.</p>',
     hoi:{q:'Rừng đầu nguồn có vai trò',o:['giữ nước, hạn chế lũ','làm tăng lũ','làm khô đất','giảm oxygen'],d:0,g:'Tán và rễ cây giữ nước mưa.'}},
    {t:'Suy giảm và cách bảo vệ',
     h:bang(['Nguyên nhân','Cách bảo vệ'],[['Phá rừng, cháy rừng','Trồng rừng, bảo vệ rừng'],['Săn bắt động vật hoang dã','Cấm săn bắt, buôn bán'],['Ô nhiễm môi trường','Xử lí rác, nước thải'],['Du nhập loài lạ','Kiểm soát loài ngoại lai']])+'<p>Lập <b>vườn quốc gia, khu bảo tồn</b> như Cúc Phương, Cát Tiên.</p>',
     saiHay:'Mua động vật hoang dã về nuôi vì thương chúng. Có người mua thì vẫn có người săn bắt.',
     hoi:{q:'Việc nào bảo vệ đa dạng sinh học?',o:['Nuôi nhốt chim rừng','Không mua đồ làm từ ngà voi','Phá rừng làm nương','Thả rùa tai đỏ xuống hồ'],d:1,g:'Không ai mua thì bớt săn voi.'}},
  ],
  nhoNhanh:[['Đa dạng sinh học','Số loài, số cá thể, môi trường sống'],['Đa dạng cao','Rừng, biển nhiệt đới'],['Đa dạng thấp','Hoang mạc, vùng cực'],['Nguyên nhân giảm','Phá rừng, săn bắt, ô nhiễm'],['Bảo vệ','Vườn quốc gia, trồng rừng'],['Mất một loài','Ảnh hưởng loài khác']],
  dang:[
    {t:'Khái niệm, đa dạng theo môi trường',ids:['dd','mt','zg','sl'],
     nhan:'Hỏi nơi nào đa dạng, sinh vật đặc trưng, hậu quả khi mất loài.',
     cach:['Khí hậu thuận lợi thì nhiều loài.','Mỗi vùng nhớ một, hai loài đặc trưng.'],
     vd:{de:'Gấu trắng sống ở đâu, nhờ đặc điểm gì?',giai:['Sống ở vùng Bắc Cực.','Lông dày, lớp mỡ dày giữ ấm.']},
     sai:'Cho rằng đa dạng chỉ là có nhiều con vật.'},
    {t:'Bảo vệ đa dạng sinh học',ids:['bv','zc'],
     nhan:'Cho dãy việc làm, hỏi việc nào có lợi.',
     cach:['Việc giữ rừng, giữ môi trường sạch, không săn bắt: có lợi.','Loại việc xả thải, phá rừng, buôn bán động vật.'],
     vd:{de:'Trong: trồng rừng, săn thú, lập khu bảo tồn, có mấy việc bảo vệ?',giai:['Săn thú làm giảm số loài.','Có 2 việc.']},
     sai:'Coi nuôi nhốt chim rừng tại nhà là bảo vệ.'},
  ],
  giai:{bv:'Loại các việc gây ô nhiễm, phá rừng, săn bắt. =>'},
},6);
