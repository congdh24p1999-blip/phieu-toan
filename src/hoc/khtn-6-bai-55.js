/* Bài học: Khoa học tự nhiên 6, Bài 55. Ngân Hà */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(55,{
  moTa:'Ngân Hà là gì, hình dạng, vị trí của hệ Mặt Trời trong Ngân Hà và đơn vị năm ánh sáng.',
  mucTieu:['Nêu được Ngân Hà là gì và hình dạng của nó.','Chỉ được vị trí hệ Mặt Trời trong Ngân Hà.','Dùng được đơn vị năm ánh sáng.'],
  lyThuyet:[
    {t:'Ngân Hà',
     h:'<p>Ngân Hà là tập hợp <b>hàng trăm tỉ thiên thể</b> liên kết với nhau bằng <b>lực hấp dẫn</b>. Nhìn từ trên xuống, Ngân Hà có dạng <b>xoắn ốc</b>.</p>',
     hoi:{q:'Lực giữ các sao trong Ngân Hà với nhau là',o:['lực hấp dẫn','lực ma sát','lực đàn hồi','lực đẩy của gió'],d:0,g:'Mọi vật có khối lượng đều hút nhau.'}},
    {t:'Hệ Mặt Trời ở đâu trong Ngân Hà?',
     h:'<p>Hệ Mặt Trời nằm ở <b>gần rìa</b> một vòng xoắn, cách tâm khoảng 26 nghìn năm ánh sáng, và quay quanh tâm mỗi giây khoảng 220 km.</p><p>Vì ta ở bên trong nên chỉ thấy một phần Ngân Hà như <b>dải sáng mờ</b> vắt ngang bầu trời, rõ nhất vào đêm không Trăng, xa ánh đèn.</p>',
     saiHay:'Cho rằng Mặt Trời ở tâm Ngân Hà. Mặt Trời chỉ là một trong hàng trăm tỉ ngôi sao.',
     hoi:{q:'Xếp theo kích thước lớn dần:',o:['Ngân Hà, hệ Mặt Trời, Trái Đất','Trái Đất, Ngân Hà, hệ Mặt Trời','hệ Mặt Trời, Trái Đất, Ngân Hà','Trái Đất, hệ Mặt Trời, Ngân Hà'],d:3,g:'Trái Đất thuộc hệ Mặt Trời, hệ Mặt Trời thuộc Ngân Hà.'}},
    {t:'Năm ánh sáng',
     h:'<p>Năm ánh sáng là <b>quãng đường</b> ánh sáng đi trong một năm, khoảng 9,5 nghìn tỉ km. Đường kính Ngân Hà khoảng 100 nghìn năm ánh sáng.</p>',
     hoi:{q:'Năm ánh sáng là đơn vị đo',o:['thời gian','tốc độ','chiều dài','khối lượng'],d:2,g:'Tên có chữ “năm” nhưng đó là một quãng đường.'}},
  ],
  nhoNhanh:[['Ngân Hà','Hàng trăm tỉ thiên thể'],['Hình dạng','Xoắn ốc'],['Hệ Mặt Trời','Gần rìa một vòng xoắn'],['Lực liên kết','Lực hấp dẫn'],['Năm ánh sáng','Đơn vị đo chiều dài'],['Từ Trái Đất','Thấy một dải sáng mờ']],
  dang:[
    {t:'Ngân Hà và vị trí hệ Mặt Trời',ids:['nh','cd','lg','xo','vt','dr','qs','ll','kt','dv','th','dem1','d1','d2'],
     nhan:'Hỏi hình dạng, vị trí, điều kiện quan sát, đơn vị phù hợp.',
     cach:['Nhớ thứ bậc: Trái Đất, hệ Mặt Trời, Ngân Hà.','Khoảng cách giữa các sao: năm ánh sáng.'],
     vd:{de:'Vì sao ở thành phố khó thấy dải Ngân Hà?',giai:['Ánh đèn làm trời sáng.','Dải sáng mờ bị lấn át.']},
     sai:'Cho rằng nhìn thấy trọn hình xoắn ốc từ Trái Đất.'},
    {t:'Tính với năm ánh sáng, chuyển động trong Ngân Hà',ids:['na','nas','tg','ta','vd','vg','day'],
     nhan:'Cho khoảng cách theo năm ánh sáng, tốc độ, chu kì, mô hình.',
     cach:['Cách n năm ánh sáng thì ánh sáng đi mất n năm.','Đổi ra km: nhân 9,5 nghìn tỉ.','Mô hình: tìm 1 cm ứng với bao nhiêu.'],
     vd:{de:'Sao cách ta 8 năm ánh sáng. Ánh sáng ta thấy tối nay rời sao từ bao giờ?',giai:['Ánh sáng đi mất 8 năm.','Từ 8 năm trước.']},
     sai:'Dùng đường kính thay cho bán kính khi tính khoảng cách đến rìa.'},
  ],
  giai:{nas:'Nhân số năm ánh sáng với 9,5.',tg:'Cách bao nhiêu năm ánh sáng thì ánh sáng đi mất bấy nhiêu năm.',ta:'Tính bán kính của Ngân Hà trước.',vg:'Nhân thời gian một vòng với số vòng.',day:'Tính xem 1 cm trên mô hình ứng với bao nhiêu năm ánh sáng.'},
},6);
