/* Bài học: Khoa học tự nhiên 8, Bài 27. Thực hành đo năng lượng nhiệt bằng joulemeter */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(27,{
  moTa:'Đo năng lượng nhiệt cung cấp cho nước bằng joulemeter, bố trí thí nghiệm và xử lí số liệu.',
  mucTieu:['Nêu được công dụng của joulemeter, nhiệt lượng kế, nhiệt kế.','Nêu được các bước thí nghiệm.','Tính được năng lượng nhiệt theo số liệu.'],
  lyThuyet:[
    {t:'Dụng cụ',
     h:y([['Joulemeter','đo năng lượng <b>điện</b> cung cấp cho dây đốt (J)'],['Nhiệt lượng kế','bình có vỏ cách nhiệt, chứa nước và dây đốt'],['Nhiệt kế','đo nhiệt độ nước'],['Cân','đo khối lượng nước']]),
     hoi:{q:'Số chỉ của joulemeter là',o:['nhiệt độ của nước','khối lượng nước','năng lượng điện đã cung cấp','thời gian đun'],d:2,g:'Đơn vị là jun.'}},
    {t:'Tiến hành',
     h:'<ol><li>Cho nước vào nhiệt lượng kế, <b>dây đốt ngập trong nước</b>, đo nhiệt độ đầu.</li><li>Nối dây đốt với joulemeter, đưa số chỉ về 0.</li><li>Bật nguồn, khuấy đều.</li><li>Đọc nhiệt độ và số chỉ joulemeter.</li></ol><p>Khuấy để nhiệt độ nước đều ở mọi chỗ.</p>',
     hoi:{q:'Trước khi bật nguồn phải chắc chắn',o:['dây đốt ngập trong nước','nước đang sôi','nhiệt kế để ngoài bình','bình không có nắp'],d:0,g:'Dây đốt ở ngoài nước sẽ quá nóng và cháy.'}},
    {t:'Xử lí số liệu',
     h:'<p>Năng lượng cần để làm nóng nước tăng khi <b>khối lượng nước</b> hoặc <b>độ tăng nhiệt độ</b> tăng:</p>'+giua('$Q = m*c*(t_2 − t_1)$')+'<p>Với nước $c$ = 4 200 J/(kg·K).</p><p>Số chỉ joulemeter thường lớn hơn $Q$ vì một phần nhiệt làm nóng bình và truyền ra ngoài.</p>',
     saiHay:'Thay luôn nhiệt độ cuối vào công thức. Phải dùng <b>độ tăng</b> nhiệt độ.',
     hoi:{q:'Đun 1 kg nước tăng thêm 10 °C cần',o:['4 200 J','420 J','420 000 J','42 000 J'],d:3,g:'1 · 4 200 · 10.'}},
  ],
  nhoNhanh:[['Joulemeter','Đo năng lượng điện'],['Khuấy nước','Cho nhiệt độ đều'],['Vỏ cách nhiệt','Giảm hao phí'],['Năng lượng làm nóng nước','$Q = m*c*(t_2 − t_1)$'],['Có hao phí','Số chỉ lớn hơn $Q$']],
  dang:[
    {t:'Dụng cụ, trình tự, hao phí',ids:['dc','sl','tnjm','tnnk','tnkhuay','tnhp','tnsai','tnthu','tnmuc','tntt','ss','tndem','tnd1','tnd2'],
     nhan:'Hỏi công dụng dụng cụ, thứ tự các bước, vì sao có sai lệch.',
     cach:['Ghép dụng cụ với đại lượng.','So năng lượng: nhân khối lượng với độ tăng nhiệt độ.'],
     vd:{de:'Đun 200 g nước tăng 10 °C và 100 g nước tăng 30 °C, trường hợp nào tốn nhiều nhiệt hơn?',giai:['200 · 10 = 2 000; 100 · 30 = 3 000.','Trường hợp sau.']},
     sai:'Chỉ so khối lượng, quên độ tăng nhiệt độ.'},
    {t:'Tính năng lượng nhiệt',ids:['Q','t','m','tnti','tnkl','hs'],
     nhan:'Cho khối lượng, nhiệt độ, số chỉ joulemeter.',
     cach:['Đổi g ra kg, kJ ra J.','Tính độ tăng nhiệt độ.','Có phần trăm có ích: $Q$ = số chỉ · phần trăm.'],
     vd:{de:'Đun 0,5 kg nước từ 20 °C đến 60 °C. Tính $Q$.',giai:['0,5 · 4 200 · 40 = 84 000 J = 84 kJ.']},
     sai:'Để khối lượng ở gam.'},
  ],
  giai:{Q:'Tính độ tăng nhiệt độ rồi thay vào công thức.',t:'Suy ra độ tăng nhiệt độ từ công thức.',m:'Đổi kJ ra J rồi suy ra khối lượng.',tnti:'Độ tăng nhiệt độ gấp bao nhiêu lần thì năng lượng gấp bấy nhiêu lần.',tnkl:'Khối lượng gấp bao nhiêu lần thì năng lượng gấp bấy nhiêu lần.',hs:'Tính nhiệt nước nhận được rồi chia cho phần có ích.'},
},8);
