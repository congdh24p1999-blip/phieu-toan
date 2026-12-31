/* Bài học: Khoa học tự nhiên 7, Bài 30. Trao đổi nước và chất dinh dưỡng ở thực vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(30,{
  moTa:'Rễ hút nước và muối khoáng, mạch gỗ, mạch rây vận chuyển các chất, thoát hơi nước và cách tưới bón hợp lí.',
  mucTieu:['Mô tả được đường đi của nước từ đất lên lá.','Phân biệt được mạch gỗ và mạch rây.','Nêu được vai trò của thoát hơi nước, cách tưới bón hợp lí.'],
  lyThuyet:[
    {t:'Hút và vận chuyển các chất',
     h:'<p>Nước và muối khoáng trong đất vào <b>lông hút</b> của rễ, qua phần vỏ rễ rồi vào mạch gỗ.</p>'+y([['Mạch gỗ','đưa nước, muối khoáng từ rễ <b>lên</b> thân, lá (dòng đi lên)'],['Mạch rây','đưa chất hữu cơ từ lá <b>đến</b> các bộ phận khác (dòng đi xuống)']]),
     saiHay:'Nhầm mạch gỗ với mạch rây. Gỗ: nước đi lên. Rây: chất hữu cơ từ lá đi nuôi cây.',
     hoi:{q:'Chất hữu cơ do lá tạo ra được vận chuyển nhờ',o:['lông hút','mạch gỗ','khí khổng','mạch rây'],d:3,g:'Mạch rây đưa chất hữu cơ đến nơi cần.'}},
    {t:'Thoát hơi nước ở lá',
     h:'<p>Khoảng 98% lượng nước rễ hút lên thoát ra ngoài qua <b>khí khổng</b>. Việc này không lãng phí:</p><ul><li>Tạo lực hút kéo nước và khoáng từ rễ lên lá.</li><li>Làm mát lá khi nắng nóng.</li><li>Khí khổng mở để carbon dioxide đi vào cho quang hợp.</li></ul>',
     hoi:{q:'Lực chính kéo nước từ rễ lên lá là do',o:['trọng lực','thoát hơi nước ở lá','gió thổi vào thân','rễ quang hợp'],d:1,g:'Nước thoát ra ở lá thì kéo cột nước bên dưới lên.'}},
    {t:'Tưới nước, bón phân hợp lí',
     h:'<ul><li>Lượng nước tưới tuỳ loài cây, giai đoạn, loại đất và thời tiết.</li><li>Tưới lúc sáng sớm hoặc chiều mát, tránh giữa trưa nắng gắt.</li><li>Bón phân đúng loại, đúng lượng, đúng lúc, đúng cách.</li><li>Khi cấy cây con đi nơi khác, tỉa bớt lá và che nắng để giảm thoát hơi nước.</li></ul>',
     hoi:{q:'Vì sao tỉa bớt lá khi chuyển cây đi trồng nơi khác?',o:['Để giảm thoát hơi nước','Để cây quang hợp nhiều hơn','Để rễ dài hơn ngay','Để cây ra hoa'],d:0,g:'Rễ bị tổn thương nên hút nước kém, phải giảm mất nước.'}},
  ],
  nhoNhanh:[['Hút nước','Lông hút ở rễ'],['Mạch gỗ','Nước, khoáng đi lên'],['Mạch rây','Chất hữu cơ từ lá đi nuôi cây'],['Thoát hơi nước','Qua khí khổng, khoảng 98% nước hút vào'],['Tác dụng','Kéo nước lên, làm mát lá'],['Tưới cây','Sáng sớm hoặc chiều mát']],
  dang:[
    {t:'Vận chuyển các chất, tưới bón',ids:['tn2','dd','vd','zg','ht','zd'],
     nhan:'Hỏi đường đi của nước, vai trò từng bộ phận, giải thích việc chăm cây.',
     cach:['Xác định chất đang nói đến: nước, khoáng hay chất hữu cơ.','Gắn với mạch gỗ hoặc mạch rây.'],
     vd:{de:'Bóc một khoanh vỏ quanh cành, lâu ngày mép vỏ phía trên phình to. Vì sao?',giai:['Mạch rây nằm ở phần vỏ bị cắt.','Chất hữu cơ từ lá xuống bị ứ lại ở mép trên.']},
     sai:'Cho rằng thoát hơi nước chỉ có hại.'},
    {t:'Tính lượng nước thoát ra',ids:['th'],
     nhan:'Cho lượng nước rễ hút và phần trăm thoát ra.',
     cach:['Phần giữ lại = 100% − phần thoát ra.','Nhân với lượng nước hút vào.'],
     vd:{de:'Cây hút 500 g nước, thoát ra 98%. Giữ lại bao nhiêu?',giai:['Giữ lại 2%.','500 · 2% = 10 g.']},
     sai:'Tính phần thoát ra trong khi đề hỏi phần giữ lại.'},
  ],
  giai:{th:'Tính phần trăm nước được giữ lại trước.'},
},7);
