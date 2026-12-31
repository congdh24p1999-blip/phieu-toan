/* Bài học: Khoa học tự nhiên 8, Bài 15. Áp suất trên một bề mặt */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(15,{
  moTa:'Áp lực, áp suất, công thức tính áp suất và cách làm tăng, giảm áp suất trong đời sống.',
  mucTieu:['Nhận ra được áp lực.','Tính được áp suất, áp lực, diện tích bị ép.','Giải thích được cách tăng, giảm áp suất.'],
  lyThuyet:[
    {t:'Áp lực',
     h:'<p>Áp lực là lực ép có phương <b>vuông góc với mặt bị ép</b>. Vật đặt trên mặt nằm ngang thì áp lực bằng trọng lượng của vật: $F = P = 10*m$.</p>',
     hoi:{q:'Lực nào là áp lực?',o:['Lực kéo xe trên đường','Trọng lực của quả táo đang rơi','Lực của tủ ép lên sàn nhà','Lực ma sát của lốp xe'],d:2,g:'Lực ép vuông góc với mặt sàn.'}},
    {t:'Áp suất',
     h:'<p>Áp suất là độ lớn áp lực trên một đơn vị diện tích bị ép:</p>'+giua('$p = [F|S]$')+'<p>$F$ tính bằng N, $S$ tính bằng m², $p$ tính bằng Pa (1 Pa = 1 N/m²). 1 kPa = 1 000 Pa; 1 bar = 100 000 Pa; <b>1 cm² = 0,0001 m²</b>.</p>',
     saiHay:'Để diện tích ở cm² mà vẫn ghi kết quả là Pa.',
     hoi:{q:'Áp lực 100 N lên diện tích 0,5 m² gây áp suất',o:['200 Pa','50 Pa','100,5 Pa','500 Pa'],d:0,g:'100 : 0,5 = 200.'}},
    {t:'Tăng, giảm áp suất',
     h:y([['Muốn tăng','tăng áp lực hoặc <b>giảm diện tích</b>: mài sắc dao, đầu đinh nhọn'],['Muốn giảm','giảm áp lực hoặc <b>tăng diện tích</b>: ván trượt tuyết, bánh xe máy kéo rộng, lót ván trên đất mềm']]),
     hoi:{q:'Lưỡi dao được mài mỏng để',o:['giảm áp lực','giảm áp suất','tăng diện tích bị ép','tăng áp suất'],d:3,g:'Diện tích nhỏ thì áp suất lớn, dễ cắt.'}},
  ],
  nhoNhanh:[['Áp lực','Lực ép vuông góc với mặt bị ép'],['Áp suất','$p = [F|S]$'],['Đơn vị','Pa = N/m²'],['1 cm²','0,0001 m²'],['Diện tích nhỏ','Áp suất lớn'],['Vật trên mặt ngang','Áp lực bằng trọng lượng']],
  dang:[
    {t:'Hiểu áp lực, áp suất; vận dụng',ids:['al','td','ct','dv','luc','dem','mot','tang','ong','tuyet','ss','tl','doi','d1','d2','d3'],
     nhan:'Hỏi khái niệm, tình huống tăng giảm áp suất, so sánh.',
     cach:['Xác định áp lực và diện tích tiếp xúc.','Cùng áp lực: diện tích nhỏ hơn thì áp suất lớn hơn.','Áp suất tỉ lệ thuận với $F$, tỉ lệ nghịch với $S$.'],
     vd:{de:'Đứng một chân so với đứng hai chân, áp suất lên sàn thế nào?',giai:['Áp lực như cũ, diện tích giảm một nửa.','Áp suất tăng gấp đôi.']},
     sai:'Cho rằng đứng một chân thì áp lực tăng. Áp lực vẫn bằng trọng lượng.'},
    {t:'Tính áp suất, áp lực, diện tích',ids:['p','F','S','cm','xe','nguoi','ban','hop','them'],
     nhan:'Cho hai trong ba đại lượng, hoặc cho khối lượng và số chân tiếp xúc.',
     cach:['Đổi diện tích ra m².','Áp lực bằng trọng lượng nếu mặt nằm ngang.','Nhân diện tích với số chân, số bánh tiếp xúc.'],
     vd:{de:'Người 50 kg đứng hai chân, mỗi bàn chân 200 cm². Tính áp suất.',giai:['$F$ = 500 N; $S$ = 400 cm² = 0,04 m².','$p$ = 500 : 0,04 = 12 500 Pa.']},
     sai:'Quên nhân diện tích với số chân bàn.'},
  ],
  giai:{p:'Dùng công thức $p = [F|S]$.',F:'Suy ra $F = p*S$.',S:'Suy ra $S = [F|p]$.',cm:'Đổi cm² ra m² trước.',xe:'Áp lực bằng trọng lượng của xe.',nguoi:'Đổi diện tích ra m², áp lực bằng trọng lượng.',ban:'Tính tổng diện tích của bốn chân.',hop:'Áp suất lớn nhất khi đặt mặt nhỏ nhất xuống dưới.',them:'Lấy áp suất tối đa nền chịu được để tính diện tích.'},
},8);
