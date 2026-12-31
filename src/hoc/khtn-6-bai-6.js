/* Bài học: Khoa học tự nhiên 6, Bài 6. Đo khối lượng */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(6,{
  moTa:'Đơn vị đo khối lượng, các loại cân, cách dùng cân đồng hồ, cân điện tử và đổi đơn vị.',
  mucTieu:['Đổi được các đơn vị đo khối lượng.','Chọn được loại cân phù hợp.','Dùng cân và đọc đúng kết quả.'],
  lyThuyet:[
    {t:'Khối lượng và đơn vị',
     h:'<p>Khối lượng cho biết lượng chất chứa trong vật. Đơn vị hợp pháp là <b>kilôgam (kg)</b>.</p>'+y([['1 tấn','10 tạ = 1 000 kg'],['1 yến','10 kg'],['1 kg','10 lạng = 1 000 g'],['1 lạng','100 g']])+'<p>Trên vỏ hộp ghi “khối lượng tịnh 380 g” là khối lượng của sữa bên trong, không tính vỏ hộp.</p>',
     hoi:{q:'3 lạng bằng',o:['30 g','300 g','3 000 g','0,03 kg'],d:1,g:'1 lạng = 100 g.'}},
    {t:'Các loại cân',
     h:bang(['Loại cân','Dùng để cân'],[['Cân đồng hồ','thịt, rau quả ở chợ'],['Cân y tế','người'],['Cân tiểu li, cân điện tử nhỏ','vàng, hoá chất'],['Cân ô tô','xe tải chở hàng']]),
     hoi:{q:'Để cân chiếc nhẫn vàng nên dùng',o:['cân y tế','cân ô tô','cân đồng hồ 60 kg','cân tiểu li'],d:3,g:'Nhẫn rất nhẹ nên cần cân có ĐCNN rất nhỏ.'}},
    {t:'Cách dùng cân',
     h:'<p><b>Cân đồng hồ:</b> ước lượng, chọn cân; chỉnh kim về số 0; đặt vật giữa đĩa cân; đợi kim đứng yên rồi mới đọc.</p><p><b>Cân điện tử:</b> đặt nơi phẳng, bật cân; đặt vật đựng lên, bấm <b>TARE</b> để đưa về 0 rồi mới cho vật cần cân vào.</p>',
     saiHay:'Đọc số khi kim còn dao động.',
     hoi:{q:'Nút TARE dùng để',o:['đưa số hiển thị về 0 khi đã đặt vật đựng','tắt cân','đổi sang lạng','khoá mặt cân'],d:0,g:'Nhờ vậy không phải trừ khối lượng cái bát.'}},
  ],
  nhoNhanh:[['Đơn vị','kilôgam (kg)'],['1 tấn','1 000 kg'],['1 lạng','100 g'],['Khối lượng tịnh','Khối lượng hàng, không tính vỏ'],['Biển 10T','Xe trên 10 tấn không được qua'],['TARE','Đưa cân về 0 khi có vật đựng']],
  dang:[
    {t:'Đơn vị, loại cân, cách cân',ids:['dv','cd','dvi','hop','bien','y','tl','sai','tu','ch','ul','dem1','d2'],
     nhan:'Hỏi loại cân phù hợp, ý nghĩa con số ghi trên vỏ hộp, biển báo.',
     cach:['Ước lượng khối lượng vật.','Chọn cân có GHĐ lớn hơn vật và ĐCNN đủ nhỏ.'],
     vd:{de:'Trên bao gạo ghi 10 kg. Con số này là gì?',giai:['Đó là khối lượng tịnh.','Gạo trong bao nặng 10 kg.']},
     sai:'Dùng cân y tế để cân vài gam thuốc.'},
    {t:'Đổi đơn vị, đọc cân, tính khối lượng',ids:['ss','doi','tncan','bi','tui','tap','cau','tn1'],
     nhan:'Cho số liệu cân, hỏi khối lượng một vật hoặc cả nhóm.',
     cach:['Đổi mọi số về cùng một đơn vị.','Cân cả vật đựng thì trừ vật đựng.','Vật quá nhẹ: cân nhiều vật giống nhau rồi chia.'],
     vd:{de:'Cân bát không được 200 g, bát đựng đường được 650 g. Đường nặng bao nhiêu?',giai:['Trừ khối lượng bát.','650 − 200 = 450 g.']},
     sai:'So sánh 7 lạng với 650 g mà không đổi về cùng đơn vị.'},
  ],
  giai:{doi:'Đổi ra đơn vị nhỏ hơn thì nhân, ra đơn vị lớn hơn thì chia.',tncan:'Tính xem mỗi khoảng trên mặt cân ứng với bao nhiêu kg.',bi:'Trừ khối lượng cái bát.',tui:'Đổi ra gam rồi chia cho số túi.',tap:'Chia khối lượng cả nhóm cho số chiếc.',cau:'Tính khối lượng hàng, đổi ra tấn rồi cộng khối lượng xe.'},
},6);
