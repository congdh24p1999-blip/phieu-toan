/* Bài học: Khoa học tự nhiên 8, Bài 40. Sinh sản ở người */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(40,{
  moTa:'Hệ sinh dục nam, nữ, thụ tinh, thụ thai, kinh nguyệt, bệnh lây qua đường tình dục và sức khoẻ sinh sản.',
  mucTieu:['Kể được cơ quan sinh dục nam, nữ và chức năng.','Phân biệt được thụ tinh và thụ thai, giải thích hiện tượng kinh nguyệt.','Nêu được cách phòng tránh thai và bệnh lây qua đường tình dục.'],
  lyThuyet:[
    {t:'Cơ quan sinh dục',
     h:y([['Nam','tinh hoàn (sinh tinh trùng, hormone), mào tinh, ống dẫn tinh, túi tinh, tuyến tiền liệt, dương vật'],['Nữ','buồng trứng (sinh trứng, hormone), ống dẫn trứng, tử cung, âm đạo']]),
     hoi:{q:'Cơ quan sinh ra trứng là',o:['tử cung','ống dẫn trứng','tinh hoàn','buồng trứng'],d:3,g:'Buồng trứng còn tiết hormone sinh dục nữ.'}},
    {t:'Thụ tinh, thụ thai, kinh nguyệt',
     h:y([['Thụ tinh','trứng kết hợp với tinh trùng thành <b>hợp tử</b>, thường ở ống dẫn trứng'],['Thụ thai','phôi bám và làm tổ ở <b>lớp niêm mạc tử cung</b>'],['Kinh nguyệt','trứng không được thụ tinh, lớp niêm mạc tử cung bong ra gây chảy máu']])+'<p>Chu kì thường kéo dài 28 – 32 ngày, trứng rụng vào khoảng giữa chu kì.</p>',
     saiHay:'Coi thụ tinh và thụ thai là một. Thụ thai chỉ có khi phôi làm tổ được trong tử cung.',
     hoi:{q:'Sự thụ tinh thường diễn ra ở',o:['tử cung','ống dẫn trứng','buồng trứng','âm đạo'],d:1,g:'Trứng gặp tinh trùng ở khoảng 1/3 phía ngoài ống dẫn trứng.'}},
    {t:'Sức khoẻ sinh sản vị thành niên',
     h:'<ul><li>Bệnh lây qua đường tình dục: <b>lậu, giang mai, sùi mào gà, HIV/AIDS</b>.</li><li>HIV còn lây qua đường máu và từ mẹ sang con; không lây khi bắt tay, ăn chung.</li><li>Bao cao su dùng đúng cách vừa tránh thai vừa phòng bệnh. Thuốc tránh thai chỉ ngăn rụng trứng.</li><li>Mang thai sớm có hại cho sức khoẻ, việc học. Cần hỏi người lớn tin cậy, nhân viên y tế khi có thắc mắc.</li></ul>',
     hoi:{q:'HIV không lây qua',o:['bắt tay','dùng chung kim tiêm','quan hệ tình dục không an toàn','mẹ sang con'],d:0,g:'Tiếp xúc thông thường không làm lây HIV.'}},
  ],
  nhoNhanh:[['Tinh hoàn','Sinh tinh trùng'],['Buồng trứng','Sinh trứng'],['Thụ tinh','Ở ống dẫn trứng'],['Thụ thai','Phôi làm tổ ở tử cung'],['Rụng trứng','Khoảng ngày 14 của chu kì 28 ngày'],['Bao cao su','Tránh thai và phòng bệnh']],
  dang:[
    {t:'Cơ quan sinh dục, thụ tinh, kinh nguyệt',ids:['ss','cq','zd'],
     nhan:'Hỏi chức năng cơ quan, nơi diễn ra thụ tinh, thụ thai.',
     cach:['Trứng: buồng trứng → ống dẫn trứng → tử cung.','Kinh nguyệt chỉ xảy ra khi trứng không được thụ tinh.'],
     vd:{de:'Vì sao khi mang thai không có kinh nguyệt?',giai:['Phôi làm tổ trong tử cung, hormone giữ lớp niêm mạc.','Niêm mạc không bong ra.']},
     sai:'Cho rằng tử cung là nơi sinh ra trứng.'},
    {t:'Phòng bệnh, tránh thai',ids:['ud','zp','zc'],
     nhan:'Hỏi bệnh nào lây qua đường tình dục, biện pháp nào hiệu quả.',
     cach:['Nhớ nhóm bệnh: lậu, giang mai, sùi mào gà, HIV.','Biện pháp tạo vật cản mới phòng được bệnh.'],
     vd:{de:'Thuốc tránh thai hằng ngày có phòng được bệnh lậu không?',giai:['Thuốc chỉ ngăn trứng rụng.','Không phòng được bệnh lây qua đường tình dục.']},
     sai:'Xếp sốt rét, tiểu đường vào nhóm bệnh lây qua đường tình dục.'},
  ],
  giai:{zp:'Chọn bệnh do vi khuẩn, virus lây khi quan hệ tình dục. =>'},
},8);
