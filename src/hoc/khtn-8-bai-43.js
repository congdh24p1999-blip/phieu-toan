/* Bài học: Khoa học tự nhiên 8, Bài 43. Quần xã sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(43,{
  moTa:'Khái niệm quần xã, độ đa dạng, loài ưu thế, loài đặc trưng và bảo vệ đa dạng sinh học.',
  mucTieu:['Phân biệt được quần xã với quần thể.','Nêu được độ đa dạng, loài ưu thế, loài đặc trưng.','Nêu được biện pháp bảo vệ đa dạng sinh học.'],
  lyThuyet:[
    {t:'Quần xã sinh vật',
     h:'<p>Quần xã là tập hợp các <b>quần thể thuộc nhiều loài khác nhau</b>, cùng sống trong một không gian xác định, vào thời gian nhất định, gắn bó với nhau.</p><p>Vd: tất cả sinh vật trong một cái ao gồm cá mè, cá trắm, tôm, tảo, vi khuẩn.</p>',
     hoi:{q:'Tập hợp nào là quần xã?',o:['Đàn trâu trong làng','Các sinh vật trong một khu rừng','Cây lúa trên ruộng','Cá chép trong ao'],d:1,g:'Có nhiều loài cùng sống.'}},
    {t:'Đặc trưng của quần xã',
     h:y([['Độ đa dạng','số lượng loài và số cá thể mỗi loài. Môi trường thuận lợi thì đa dạng cao, vd rừng mưa nhiệt đới'],['Loài ưu thế','có nhiều cá thể, sinh khối lớn, <b>quyết định</b> chiều hướng của quần xã. Vd lúa trong ruộng lúa'],['Loài đặc trưng','chỉ có ở một quần xã, hoặc có nhiều hơn hẳn nơi khác. Vd cây cọ ở đồi Phú Thọ']]),
     saiHay:'Cho rằng loài ưu thế là loài to nhất hoặc hiếm nhất.',
     hoi:{q:'Loài ưu thế trong quần xã ruộng lúa là',o:['ếch','rắn nước','cỏ bợ','lúa'],d:3,g:'Lúa có số lượng nhiều nhất, chi phối các loài khác.'}},
    {t:'Bảo vệ đa dạng sinh học',
     h:'<ul><li>Bảo vệ môi trường sống, lập vườn quốc gia, khu bảo tồn.</li><li>Cấm săn bắt, buôn bán động vật hoang dã.</li><li>Trồng rừng, tuyên truyền.</li><li>Không thả loài <b>ngoại lai xâm hại</b> như ốc bươu vàng, rùa tai đỏ: chúng sinh sản nhanh, lấn át loài bản địa.</li></ul>',
     hoi:{q:'Ốc bươu vàng gây hại vì',o:['sinh sản nhanh, phá lúa, cạnh tranh loài bản địa','ăn hết sâu hại','làm nước trong hơn','là thức ăn của vịt'],d:0,g:'Đó là loài ngoại lai xâm hại.'}},
  ],
  nhoNhanh:[['Quần thể','Một loài'],['Quần xã','Nhiều quần thể khác loài'],['Loài ưu thế','Nhiều, chi phối quần xã'],['Loài đặc trưng','Chỉ có hoặc có nhiều hơn hẳn ở quần xã đó'],['Độ đa dạng cao','Quần xã ổn định hơn']],
  dang:[
    {t:'Khái niệm, phân biệt quần thể với quần xã',ids:['qx','zp','zc'],
     nhan:'Cho tập hợp sinh vật, hỏi có phải quần xã.',
     cach:['Đếm số loài: một loài là quần thể, nhiều loài là quần xã.'],
     vd:{de:'Các cây thông trên đồi là quần thể hay quần xã?',giai:['Chỉ một loài.','Quần thể.']},
     sai:'Thấy đông cá thể là cho rằng quần xã.'},
    {t:'Loài đặc trưng, bảo vệ đa dạng',ids:['dt','bv','zd'],
     nhan:'Cho loài, hỏi quần xã; hỏi biện pháp bảo vệ, tác hại loài ngoại lai.',
     cach:['Nghĩ tới nơi loài đó chỉ có hoặc có rất nhiều.','Biện pháp đúng là giữ được môi trường sống của nhiều loài.'],
     vd:{de:'Cây đước là loài đặc trưng của quần xã nào?',giai:['Đước mọc nhiều ở vùng ven biển ngập mặn.','Quần xã rừng ngập mặn.']},
     sai:'Thả rùa tai đỏ phóng sinh ra hồ.'},
  ],
  giai:{zp:'Bỏ các tập hợp chỉ có một loài. =>'},
},8);
