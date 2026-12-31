/* Bài học: Khoa học tự nhiên 7, Bài 23. Một số yếu tố ảnh hưởng đến quang hợp */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(23,{
  sim:'kh-rong',
  moTa:'Ánh sáng, nước, carbon dioxide và nhiệt độ ảnh hưởng đến quang hợp; vận dụng khi trồng cây.',
  mucTieu:['Nêu được bốn yếu tố ảnh hưởng đến quang hợp.','Phân biệt cây ưa sáng và cây ưa bóng.','Giải thích được một số biện pháp trồng trọt.'],
  lyThuyet:[
    {t:'Ánh sáng',
     h:'<p>Ánh sáng mạnh lên thì quang hợp tăng, nhưng chỉ đến một mức; quá mạnh thì quang hợp giảm.</p>'+y([['Cây ưa sáng','sống nơi quang đãng: ngô, lúa, phi lao, thông, dừa, hoa giấy'],['Cây ưa bóng','cần ít ánh sáng, sống dưới tán cây khác: lá lốt, trầu không, dương xỉ, vạn niên thanh']]),
     hoi:{q:'Cây nào thích hợp trồng dưới tán cây to?',o:['Lá lốt','Ngô','Lúa','Phi lao'],d:0,g:'Lá lốt là cây ưa bóng.'}},
    {t:'Carbon dioxide và nước',
     h:'<p><b>Carbon dioxide</b> là nguyên liệu. Không khí có khoảng 0,03% đến 0,04%. Tăng lên một chút thì quang hợp tăng, nhưng quá cao (khoảng 0,2%) cây có thể bị ngộ độc.</p><p><b>Nước</b> vừa là nguyên liệu, vừa quyết định khí khổng đóng hay mở. Thiếu nước, khí khổng đóng, carbon dioxide không vào được, quang hợp giảm.</p>',
     saiHay:'Càng nhiều carbon dioxide càng tốt. Quá nhiều lại hại cây.',
     hoi:{q:'Cây thiếu nước thì quang hợp giảm vì',o:['lá hút nhiều oxygen hơn','rễ ngừng hô hấp','khí khổng đóng lại','ánh sáng yếu đi'],d:2,g:'Khí khổng đóng nên carbon dioxide khó vào lá.'}},
    {t:'Nhiệt độ và ứng dụng',
     h:'<p>Đa số cây quang hợp tốt ở khoảng <b>25 °C đến 35 °C</b>. Dưới 10 °C hoặc trên 40 °C thì quang hợp giảm hoặc ngừng.</p><ul><li>Trồng với khoảng cách hợp lí để lá không che nhau.</li><li>Che nắng cho cây khi trời quá gắt, ủ ấm gốc khi rét.</li><li>Trồng xen cây ưa sáng với cây ưa bóng để tận dụng ánh sáng.</li></ul>',
     hoi:{q:'Nhiệt độ thích hợp nhất cho quang hợp của đa số cây là',o:['0 °C đến 10 °C','45 °C đến 55 °C','10 °C đến 15 °C','25 °C đến 35 °C'],d:3,g:'Quá lạnh hoặc quá nóng đều làm quang hợp giảm.'}},
  ],
  nhoNhanh:[['Bốn yếu tố','Ánh sáng, nước, carbon dioxide, nhiệt độ'],['Ưa sáng','Ngô, lúa, thông, phi lao'],['Ưa bóng','Lá lốt, trầu không, dương xỉ'],['Thiếu nước','Khí khổng đóng, quang hợp giảm'],['Nhiệt độ tốt nhất','25 °C đến 35 °C'],['Trên 40 °C','Quang hợp giảm hoặc ngừng']],
  dang:[
    {t:'Các yếu tố ảnh hưởng, đọc đồ thị',ids:['yt','zc','dt','zd'],
     nhan:'Hỏi quang hợp thay đổi thế nào khi tăng ánh sáng, nhiệt độ, carbon dioxide.',
     cach:['Hầu hết theo quy luật: tăng đến một mức rồi dừng hoặc giảm.','Đọc đồ thị: tìm đỉnh cao nhất.'],
     vd:{de:'Đèn rất sáng nhưng bình thiếu carbon dioxide, tăng đèn thêm có ích không?',giai:['Yếu tố đang thiếu là carbon dioxide.','Tăng đèn không làm quang hợp tăng thêm nhiều.']},
     sai:'Cho rằng càng nóng cây quang hợp càng mạnh.'},
    {t:'Cây ưa sáng, ưa bóng và trồng trọt',ids:['us','ud','zg'],
     nhan:'Xếp loại cây hoặc giải thích một biện pháp trồng trọt.',
     cach:['Cây sống dưới tán rừng, trồng trong nhà: ưa bóng.','Gắn biện pháp với một trong bốn yếu tố.'],
     vd:{de:'Tỉa bớt cây con mọc dày để làm gì?',giai:['Cây không che khuất nhau.','Mỗi cây nhận đủ ánh sáng, nước.']},
     sai:'Đem cây ưa bóng phơi nắng cả ngày.'},
  ],
  giai:{us:'Cây sống nơi quang đãng là cây ưa sáng. =>'},
},7);
