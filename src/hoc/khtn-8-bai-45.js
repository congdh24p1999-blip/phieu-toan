/* Bài học: Khoa học tự nhiên 8, Bài 45. Sinh quyển */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(45,{
  moTa:'Khái niệm sinh quyển, các khu sinh học trên cạn, nước ngọt, nước mặn và đặc điểm khí hậu, sinh vật.',
  mucTieu:['Nêu được sinh quyển là gì.','Phân biệt được các khu sinh học chính.','Giải thích được sự thích nghi của sinh vật với từng khu.'],
  lyThuyet:[
    {t:'Sinh quyển',
     h:'<p>Sinh quyển là <b>toàn bộ sinh vật sống trên Trái Đất cùng với các nhân tố vô sinh của môi trường</b>. Gồm lớp đất, lớp không khí và lớp nước đại dương có sinh vật sống.</p>',
     hoi:{q:'Sinh quyển gồm',o:['chỉ các loài động vật','toàn bộ sinh vật và môi trường sống của chúng','chỉ đại dương','chỉ rừng'],d:1,g:'Cả phần sống và phần không sống.'}},
    {t:'Khu sinh học trên cạn',
     h:bang(['Khu sinh học','Đặc điểm'],[['Đồng rêu hàn đới','lạnh quanh năm, chủ yếu là rêu, địa y; gấu trắng, tuần lộc'],['Rừng lá kim phương bắc','mùa đông dài, nhiều tuyết; thông, tùng'],['Rừng ôn đới','bốn mùa rõ, cây lá rộng rụng lá theo mùa'],['Rừng mưa nhiệt đới','nóng ẩm, rừng nhiều tầng, đa dạng nhất'],['Sa mạc','rất khô, cây thấp, lá biến thành gai; lạc đà']])+'<p>Khí hậu (nhiệt độ, độ ẩm) là yếu tố chính tạo nên sự khác nhau.</p>',
     hoi:{q:'Khu sinh học đa dạng nhất là',o:['sa mạc','đồng rêu hàn đới','rừng lá kim','rừng mưa nhiệt đới'],d:3,g:'Nhiệt độ cao, mưa nhiều quanh năm.'}},
    {t:'Khu sinh học dưới nước',
     h:y([['Nước ngọt','nước đứng (ao, hồ, đầm) và nước chảy (sông, suối)'],['Nước mặn','vùng ven bờ và vùng khơi. Sinh vật phân tầng: tầng nước mặt, tầng giữa, tầng đáy']])+'<p>Tầng mặt có ánh sáng nên có thực vật nổi. Đáy biển sâu tối, không có thực vật quang hợp.</p>',
     saiHay:'Xếp sông vào khu sinh học trên cạn. Sông thuộc khu sinh học nước ngọt.',
     hoi:{q:'Đáy biển sâu gần như không có thực vật vì',o:['không có ánh sáng','nước quá mặn','có nhiều cá','nhiệt độ quá cao'],d:0,g:'Không có ánh sáng thì không quang hợp được.'}},
  ],
  nhoNhanh:[['Sinh quyển','Sinh vật + nhân tố vô sinh trên Trái Đất'],['Yếu tố quyết định','Khí hậu'],['Đa dạng nhất','Rừng mưa nhiệt đới'],['Sa mạc','Lá biến thành gai'],['Hàn đới','Rêu, địa y'],['Nước ngọt','Nước đứng, nước chảy']],
  dang:[
    {t:'Đặc điểm các khu sinh học',ids:['sq','kh','zp'],
     nhan:'Cho tên khu, hỏi khí hậu, sinh vật; hoặc phân loại trên cạn, dưới nước.',
     cach:['Đi từ cực về xích đạo: đồng rêu, lá kim, ôn đới, nhiệt đới.','Sông, hồ, biển thuộc khu dưới nước.'],
     vd:{de:'Khu nào mùa đông dài, nhiều tuyết, cây lá kim?',giai:['Rừng lá kim phương bắc.']},
     sai:'Cho rằng rừng mưa nhiệt đới có rêu là chủ yếu.'},
    {t:'Giải thích sự thích nghi',ids:['zc','zv','zd'],
     nhan:'Hỏi vì sao sinh vật có đặc điểm đó.',
     cach:['Tìm khó khăn chính của môi trường: lạnh, khô hay thiếu sáng.','Đặc điểm nào giúp vượt qua khó khăn đó.'],
     vd:{de:'Vì sao lá xương rồng biến thành gai?',giai:['Sa mạc rất khô.','Lá thành gai giảm thoát hơi nước.']},
     sai:'Giải thích gai chỉ để chống động vật ăn.'},
  ],
  giai:{zp:'Bỏ các khu vực nước như sông, hồ, biển. =>'},
},8);
