/* Bài học: Khoa học tự nhiên 6, Bài 40. Lực là gì? */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(40,{
  moTa:'Lực là tác dụng đẩy hoặc kéo; lực làm biến đổi chuyển động, biến dạng vật; lực tiếp xúc và không tiếp xúc.',
  mucTieu:['Nêu được ví dụ về lực đẩy, lực kéo.','Chỉ ra được tác dụng của lực lên vật.','Phân biệt lực tiếp xúc và lực không tiếp xúc.'],
  lyThuyet:[
    {t:'Lực là gì?',
     h:'<p>Tác dụng <b>đẩy hoặc kéo</b> của vật này lên vật khác gọi là <b>lực</b>. Đẩy cửa, kéo xe, nam châm hút đinh đều có lực.</p>',
     hoi:{q:'Việc nào tác dụng lực kéo?',o:['Đẩy xe hàng','Ấn nút chuông','Sút bóng','Kéo ngăn bàn ra'],d:3,g:'Ngăn bàn đi về phía người kéo.'}},
    {t:'Lực gây ra điều gì?',
     h:bang(['Tác dụng','Ví dụ'],[['Đang đứng yên thì chuyển động','sút quả bóng nằm yên'],['Chuyển động nhanh lên, chậm lại, dừng','đạp phanh, đạp mạnh bàn đạp'],['Đổi hướng chuyển động','đánh trả quả cầu lông'],['Biến dạng','bóp méo hộp giấy, kéo dãn dây cao su']])+'<p>Một lực có thể gây ra cả hai: sút bóng làm bóng vừa méo vừa bay đi.</p>',
     saiHay:'Nghĩ lực chỉ có khi vật chuyển động. Đẩy tường, tường đứng yên nhưng vẫn có lực.',
     hoi:{q:'Dùng tay uốn cong thước nhựa, lực làm thước',o:['bay đi','biến dạng','đổi hướng','rơi xuống'],d:1,g:'Hình dạng của thước thay đổi.'}},
    {t:'Lực tiếp xúc và lực không tiếp xúc',
     h:y([['Lực tiếp xúc','vật gây ra lực <b>chạm</b> vào vật chịu lực: tay đẩy cửa, gió thổi buồm'],['Lực không tiếp xúc','<b>không cần chạm</b>: nam châm hút sắt từ xa, Trái Đất hút quả táo']]),
     hoi:{q:'Lực nào không cần tiếp xúc?',o:['Búa đóng đinh','Chân đá bóng','Trái Đất hút quả táo','Dây kéo xe'],d:2,g:'Quả táo ở trên cành vẫn bị Trái Đất hút.'}},
  ],
  nhoNhanh:[['Lực','Tác dụng đẩy hoặc kéo'],['Tác dụng','Biến đổi chuyển động, biến dạng'],['Phanh xe','Lực làm xe chậm lại'],['Lực tiếp xúc','Hai vật chạm nhau'],['Không tiếp xúc','Nam châm, lực hút Trái Đất'],['Sút bóng','Vừa biến dạng, vừa chuyển động']],
  dang:[
    {t:'Nhận biết lực và tác dụng của lực',ids:['lg','kn','bung','ph','dong','dk','ca2','td','dbd','dem1','d1'],
     nhan:'Cho một việc làm, hỏi lực đẩy hay kéo, gây ra tác dụng gì.',
     cach:['Xem hình dạng vật có đổi không: biến dạng.','Xem nhanh chậm, hướng đi có đổi không: biến đổi chuyển động.'],
     vd:{de:'Quả bóng bàn đập vào vợt rồi bật lại. Vợt gây ra tác dụng gì?',giai:['Bóng đang bay tới thì quay ngược lại.','Lực làm đổi hướng chuyển động.']},
     sai:'Chỉ kể một tác dụng khi vật vừa méo vừa chuyển động.'},
    {t:'Lực tiếp xúc, lực không tiếp xúc',ids:['tx','kt','tl','dem','dem2','d2'],
     nhan:'Cho các trường hợp, hỏi hoặc đếm lực tiếp xúc.',
     cach:['Tìm vật gây ra lực và vật chịu lực.','Hỏi: hai vật có chạm nhau không?'],
     vd:{de:'Gió thổi vào cánh buồm là lực tiếp xúc hay không?',giai:['Không khí chạm vào cánh buồm.','Là lực tiếp xúc.']},
     sai:'Coi gió là lực không tiếp xúc vì không nhìn thấy không khí.'},
  ],
  giai:{dem:'Hỏi: vật gây ra lực có chạm vào vật chịu lực không? =>',dbd:'Chọn việc làm thay đổi hình dạng của vật. =>'},
},6);
