/* Bài học: Khoa học tự nhiên 7, Bài 27. Thực hành: Hô hấp ở thực vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(27,{
  moTa:'Thí nghiệm với hạt nảy mầm: chứng minh hô hấp hút oxygen, thải carbon dioxide và toả nhiệt.',
  mucTieu:['Nêu được các bước chuẩn bị hạt nảy mầm.','Giải thích được hiện tượng ở nước vôi trong.','Chỉ ra được vai trò của chuông đối chứng.'],
  lyThuyet:[
    {t:'Chuẩn bị hạt nảy mầm',
     h:'<ol><li>Chọn hạt chắc, bỏ hạt lép, hạt mọt.</li><li>Ngâm nước ấm khoảng 40 °C để hạt hút đủ nước.</li><li>Ủ trong bông ẩm, giữ khoảng 30 °C đến 35 °C đến khi nứt nanh.</li></ol><p>Hạt đang nảy mầm hô hấp rất mạnh nên dễ quan sát.</p>',
     hoi:{q:'Dùng hạt đang nảy mầm làm thí nghiệm vì',o:['hạt không còn sống','hô hấp diễn ra mạnh','hạt quang hợp mạnh','hạt không cần oxygen'],d:1,g:'Hô hấp mạnh thì kết quả rõ.'}},
    {t:'Phát hiện carbon dioxide',
     h:'<p>Hai chuông thuỷ tinh kín, mỗi chuông có một cốc nước vôi trong. Chuông A có hạt nảy mầm, chuông B không có hạt.</p>'+y([['Chuông A','nước vôi trong có <b>lớp váng trắng đục dày</b>'],['Chuông B','rất ít váng']])+'<p>Hạt nảy mầm thải ra carbon dioxide.</p>',
     hoi:{q:'Nước vôi trong vẩn đục do gặp khí',o:['oxygen','nitrogen','carbon dioxide','hơi nước'],d:2,g:'Đây là cách nhận biết carbon dioxide.'}},
    {t:'Oxygen, nhiệt và đối chứng',
     h:'<ul><li>Đưa ngọn nến đang cháy vào bình có hạt nảy mầm để lâu: nến <b>tắt</b> vì hạt đã dùng hết oxygen.</li><li>Cắm nhiệt kế vào hạt nảy mầm: nhiệt độ <b>tăng</b> vì hô hấp toả nhiệt.</li></ul><p>Chuông không có hạt là mẫu <b>đối chứng</b>, cho biết sự thay đổi là do hạt gây ra.</p>',
     saiHay:'Dùng hạt luộc chín cho nhanh. Hạt đã chết thì không hô hấp.',
     hoi:{q:'Chuông không có hạt dùng để',o:['làm hạt nóng lên','tạo oxygen','giữ ẩm cho hạt','so sánh, đối chứng'],d:3,g:'Mọi điều kiện giống nhau, chỉ khác có hạt hay không.'}},
  ],
  nhoNhanh:[['Hạt nảy mầm','Hô hấp mạnh'],['Nước vôi trong đục','Có carbon dioxide'],['Nến tắt','Hết oxygen'],['Nhiệt độ tăng','Hô hấp toả nhiệt'],['Điều kiện nảy mầm','Đủ nước, oxygen, nhiệt độ thích hợp'],['Đối chứng','Chuông không có hạt']],
  dang:[
    {t:'Các bước, hiện tượng, điều kiện nảy mầm',ids:['tn','zg','zp','zc','zd'],
     nhan:'Hỏi mục đích thao tác, hiện tượng quan sát, điều kiện để hạt nảy mầm.',
     cach:['Đủ ba điều kiện bên ngoài: nước, oxygen, nhiệt độ. Hạt phải còn sống, chắc khoẻ.','Gắn hiện tượng với chất: đục nước vôi là carbon dioxide, tắt nến là hết oxygen.'],
     vd:{de:'Hạt ngâm chìm trong nước nhiều ngày không nảy mầm. Vì sao?',giai:['Hạt thiếu oxygen để hô hấp.','Không đủ năng lượng để nảy mầm.']},
     sai:'Cho rằng hạt cần ánh sáng mới nảy mầm. Đa số hạt không cần.'},
  ],
  giai:{zp:'Hạt cần còn sống, đủ nước, oxygen và nhiệt độ thích hợp. =>'},
},7);
