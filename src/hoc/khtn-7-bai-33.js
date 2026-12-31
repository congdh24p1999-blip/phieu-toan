/* Bài học: Khoa học tự nhiên 7, Bài 33. Cảm ứng ở sinh vật và tập tính ở động vật */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(33,{
  moTa:'Khái niệm cảm ứng, tập tính bẩm sinh và tập tính học được, ý nghĩa của tập tính với động vật.',
  mucTieu:['Nêu được khái niệm và ví dụ về cảm ứng.','Phân biệt được tập tính bẩm sinh và học được.','Nêu được ý nghĩa của một số tập tính.'],
  lyThuyet:[
    {t:'Cảm ứng ở sinh vật',
     h:'<p>Cảm ứng là phản ứng của sinh vật với <b>kích thích</b> từ môi trường, giúp sinh vật thích nghi để tồn tại.</p>'+y([['Thực vật','thường chậm, khó thấy: ngọn cây hướng về phía sáng, rễ hướng nước; có trường hợp nhanh: lá trinh nữ cụp khi bị chạm'],['Động vật','nhanh, đa dạng: chạm tay vào vật nóng thì rụt lại']]),
     saiHay:'Coi cành cây gãy khi có bão là cảm ứng. Đó là tác động cơ học, cây không tự phản ứng.',
     hoi:{q:'Hiện tượng nào là cảm ứng?',o:['Lá trinh nữ cụp khi bị chạm','Quả rơi do bị hái','Cành gãy do gió bão','Lá bị sâu ăn'],d:0,g:'Lá tự phản ứng lại kích thích.'}},
    {t:'Tập tính ở động vật',
     h:'<p>Tập tính là chuỗi phản ứng của động vật trả lời kích thích từ môi trường.</p>'+bang(['','Bẩm sinh','Học được'],[['Có từ đâu','sinh ra đã có, di truyền','qua học tập, rút kinh nghiệm'],['Đặc điểm','đặc trưng cho loài','thay đổi theo từng cá thể'],['Ví dụ','nhện giăng tơ, chim non há miệng đòi ăn, ve sầu kêu','chó bắt tay theo lệnh, vẹt nói tiếng người']]),
     hoi:{q:'Tập tính nào là học được?',o:['Nhện giăng tơ','Chim di cư','Chó làm xiếc','Ve sầu kêu mùa hè'],d:2,g:'Phải được người dạy nhiều lần.'}},
    {t:'Ý nghĩa của tập tính',
     h:y([['Săn mồi, trốn kẻ thù','để sống sót'],['Đánh dấu lãnh thổ','bảo vệ thức ăn, nơi ở'],['Di cư','tránh rét, tìm thức ăn'],['Sống bầy đàn','cùng kiếm ăn, tự vệ'],['Ve vãn, ấp trứng, chăm con','duy trì nòi giống']]),
     hoi:{q:'Chim di cư về phương nam khi mùa đông đến để',o:['ngủ đông','bảo vệ lãnh thổ','khoe tiếng hót','tránh rét và tìm thức ăn'],d:3,g:'Phương nam ấm hơn và nhiều thức ăn hơn.'}},
  ],
  nhoNhanh:[['Cảm ứng','Phản ứng với kích thích từ môi trường'],['Thực vật','Thường chậm'],['Bẩm sinh','Sinh ra đã có'],['Học được','Qua học tập, rút kinh nghiệm'],['Đánh dấu lãnh thổ','Bảo vệ thức ăn, nơi ở'],['Di cư','Tránh rét, tìm thức ăn']],
  dang:[
    {t:'Cảm ứng và ý nghĩa',ids:['cu','tv','kt','zc','zd'],
     nhan:'Hỏi hiện tượng nào là cảm ứng, kích thích là gì, tập tính có lợi ích gì.',
     cach:['Hỏi: sinh vật có tự phản ứng lại không?','Có thì tìm kích thích: ánh sáng, nước, va chạm, nhiệt độ…'],
     vd:{de:'Cây bàng rụng lá khi rét. Kích thích là gì?',giai:['Nhiệt độ thấp, ngày ngắn của mùa đông.']},
     sai:'Coi mọi thay đổi của cây đều là cảm ứng.'},
    {t:'Tập tính bẩm sinh, học được',ids:['bs','cho'],
     nhan:'Cho danh sách tập tính, hỏi số tập tính bẩm sinh hoặc học được.',
     cach:['Con vật mới sinh, chưa ai dạy mà làm được: bẩm sinh.','Phải dạy, phải thử nhiều lần: học được.'],
     vd:{de:'Mèo con rình bắt chuột thành thạo sau khi được mẹ dạy là loại nào?',giai:['Có quá trình tập luyện.','Tập tính học được, trên nền bản năng săn mồi.']},
     sai:'Xếp tiếng nói của vẹt vào bẩm sinh.'},
  ],
  giai:{tv:'Loại các hiện tượng do lực bên ngoài tác động trực tiếp. =>',bs:'Con vật tự làm được mà không cần dạy là bẩm sinh. =>'},
},7);
