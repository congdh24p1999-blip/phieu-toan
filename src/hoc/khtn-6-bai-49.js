/* Bài học: Khoa học tự nhiên 6, Bài 49. Năng lượng hao phí */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(49,{
  moTa:'Năng lượng hữu ích và năng lượng hao phí, dạng hao phí thường gặp, cách giảm và cách tính.',
  mucTieu:['Phân biệt được năng lượng hữu ích và hao phí.','Nêu được cách giảm hao phí.','Tính được năng lượng hao phí và phần trăm.'],
  lyThuyet:[
    {t:'Hữu ích và hao phí',
     h:'<p>Khi dùng thiết bị, chỉ một phần năng lượng đúng mục đích là <b>hữu ích</b>, phần còn lại là <b>hao phí</b>, thường ở dạng <b>nhiệt</b>, đôi khi là âm thanh.</p>'+bang(['Thiết bị','Hữu ích','Hao phí'],[['Đèn','ánh sáng','nhiệt'],['Quạt','động năng của gió','nhiệt, tiếng ồn'],['Ấm điện','nhiệt làm nóng nước','nhiệt làm nóng vỏ, không khí'],['Ô tô','động năng','nhiệt, tiếng ồn']]),
     saiHay:'Cho rằng nhiệt luôn là hao phí. Với bếp, bàn là, lò sưởi thì nhiệt là phần hữu ích.',
     hoi:{q:'Với thiết bị nào nhiệt là năng lượng hữu ích?',o:['Bàn là','Quạt điện','Đèn học','Ti vi'],d:0,g:'Bàn là cần nóng để làm phẳng áo.'}},
    {t:'Cách tính',
     h:giua('Năng lượng ban đầu = hữu ích + hao phí')+'<p>Phần trăm hao phí = hao phí : ban đầu · 100%.</p>',
     hoi:{q:'Máy nhận 500 J, hữu ích 400 J. Hao phí chiếm',o:['80%','100%','40%','20%'],d:3,g:'Hao phí 100 J; 100 : 500 = 20%.'}},
    {t:'Giảm hao phí',
     h:y([['Đun nấu','đậy nắp nồi, dùng ấm điện thay bếp củi'],['Thắp sáng','dùng đèn LED'],['Đi xe đạp','tra dầu xích, bơm lốp đủ căng']]),
     hoi:{q:'Đậy nắp nồi khi đun nước giúp',o:['nước có vị ngon','nước sôi ở 80 °C','giảm nhiệt toả ra ngoài','nồi nhẹ hơn'],d:2,g:'Ít nhiệt thoát ra không khí hơn nên nước mau sôi.'}},
  ],
  nhoNhanh:[['Hữu ích','Đúng mục đích sử dụng'],['Hao phí','Thường là nhiệt'],['Ban đầu','Hữu ích + hao phí'],['Đèn','Hữu ích là ánh sáng'],['Lò sưởi, bàn là','Hữu ích là nhiệt'],['Giảm hao phí','Đậy nắp nồi, đèn LED, tra dầu']],
  dang:[
    {t:'Phân biệt hữu ích và hao phí, cách giảm',ids:['tb','dg','den','qu','dun','led','xd','nap','hi','nh','dem','dem1','dem2','d1','d2'],
     nhan:'Cho thiết bị, hỏi phần nào hữu ích, phần nào hao phí; cách giảm.',
     cach:['Hỏi: người ta dùng thiết bị này để làm gì?','Phần năng lượng phục vụ việc đó là hữu ích, còn lại là hao phí.'],
     vd:{de:'Máy bơm nước: phần nào hao phí?',giai:['Mục đích là đẩy nước lên.','Nhiệt làm nóng vỏ máy, tiếng ồn là hao phí.']},
     sai:'Coi gió của quạt là hao phí.'},
    {t:'Tính phần hao phí',ids:['hp','sl','sang','soi','pt','ss'],
     nhan:'Cho năng lượng nhận vào và một phần, hỏi phần kia hoặc phần trăm.',
     cach:['Hao phí = ban đầu − hữu ích.','Cho “cứ 100 J” thì tính số lần của 100 J.'],
     vd:{de:'Cứ 100 J điện, đèn LED toả 20 J nhiệt. Dùng 300 J thì hao phí bao nhiêu?',giai:['300 gấp 3 lần 100.','20 · 3 = 60 J.']},
     sai:'Lấy phần hữu ích trả lời cho câu hỏi về hao phí.'},
  ],
  giai:{hp:'Hao phí bằng năng lượng nhận vào trừ phần hữu ích.',sang:'Tính phần ánh sáng trong mỗi 100 J trước.',soi:'Tính xem điện năng gấp mấy lần 100 J.',pt:'Lấy phần nhiệt toả ra môi trường chia cho nhiệt do bếp cung cấp.',ss:'So phần nhiệt toả ra của hai đèn.',dem:'Tìm phần năng lượng không đúng mục đích sử dụng. =>'},
},6);
