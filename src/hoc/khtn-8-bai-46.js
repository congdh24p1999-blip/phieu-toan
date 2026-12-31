/* Bài học: Khoa học tự nhiên 8, Bài 46. Cân bằng tự nhiên */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(46,{
  sim:'sinh-quanthe',
  moTa:'Khái niệm cân bằng tự nhiên, khống chế sinh học, nguyên nhân mất cân bằng và biện pháp bảo vệ.',
  mucTieu:['Nêu được cân bằng tự nhiên, khống chế sinh học.','Giải thích được sự tự điều chỉnh số lượng.','Nêu được nguyên nhân và biện pháp chống mất cân bằng.'],
  lyThuyet:[
    {t:'Cân bằng tự nhiên',
     h:'<p>Cân bằng tự nhiên là trạng thái <b>ổn định</b> của các cấp tổ chức sống (quần thể, quần xã, hệ sinh thái), phù hợp với điều kiện môi trường. Ổn định không phải là đứng yên: số lượng vẫn <b>dao động trong một phạm vi</b>.</p>',
     hoi:{q:'Cân bằng tự nhiên là trạng thái',o:['không bao giờ thay đổi','số lượng luôn tăng','ổn định, dao động trong một phạm vi','không có sinh vật chết'],d:2,g:'Số lượng lên xuống quanh một mức phù hợp.'}},
    {t:'Tự điều chỉnh và khống chế sinh học',
     h:y([['Trong quần thể','đông quá thì thiếu thức ăn, dịch bệnh, tử vong tăng, số lượng giảm trở lại'],['Khống chế sinh học','số lượng loài này bị <b>loài khác kìm hãm</b>. Vd linh miêu và thỏ tuyết']])+'<p>Ứng dụng: dùng <b>thiên địch</b> thay thuốc trừ sâu: ong mắt đỏ diệt sâu đục thân, cá ăn bọ gậy, mèo bắt chuột.</p>',
     hoi:{q:'Thả ong mắt đỏ vào ruộng để diệt sâu là',o:['dùng thuốc hoá học','trồng xen canh','bón phân hữu cơ','dùng thiên địch'],d:3,g:'Ong đẻ trứng kí sinh vào trứng sâu.'}},
    {t:'Mất cân bằng tự nhiên',
     h:'<p>Nguyên nhân: phá rừng, săn bắt quá mức, ô nhiễm, đưa loài ngoại lai xâm hại vào; thiên tai như núi lửa, cháy rừng.</p><p>Biện pháp: bảo vệ rừng, kiểm soát dân số và khai thác, giảm ô nhiễm, lập khu bảo tồn.</p>',
     saiHay:'Diệt hết rắn cho an toàn. Rắn ăn chuột, mất rắn thì chuột phá mùa màng.',
     hoi:{q:'Diệt hết rắn trên đồng lúa thì',o:['chuột tăng, phá lúa','lúa tốt hơn','chuột giảm','không ảnh hưởng'],d:0,g:'Chuột mất kẻ thù.'}},
  ],
  nhoNhanh:[['Cân bằng','Dao động trong phạm vi nhất định'],['Khống chế sinh học','Loài này kìm hãm loài kia'],['Thiên địch','Ong mắt đỏ, mèo, cá ăn bọ gậy'],['Mất cân bằng','Phá rừng, ô nhiễm, loài ngoại lai'],['Quần thể quá đông','Thiếu ăn, tử vong tăng, số lượng giảm']],
  dang:[
    {t:'Cân bằng tự nhiên, khống chế sinh học',ids:['cb','ud','zc','zg','ch'],
     nhan:'Hỏi giải thích sự tăng giảm số lượng hai loài, vai trò thiên địch.',
     cach:['Con mồi tăng thì vật ăn thịt tăng theo sau, rồi con mồi giảm, vật ăn thịt cũng giảm.','Thiên địch là loài ăn hoặc kí sinh trên loài gây hại.'],
     vd:{de:'Linh miêu tăng thì thỏ tuyết thay đổi thế nào?',giai:['Thỏ bị ăn nhiều hơn nên giảm.','Sau đó linh miêu thiếu ăn nên cũng giảm.']},
     sai:'Cho rằng hai loài cùng tăng, cùng giảm đúng một lúc.'},
    {t:'Nguyên nhân mất cân bằng, biện pháp',ids:['zp','zd'],
     nhan:'Cho danh sách hoạt động, hỏi hoạt động nào gây mất cân bằng.',
     cach:['Hoạt động làm giảm số loài hoặc phá nơi sống là gây mất cân bằng.','Trồng rừng, lập khu bảo tồn là bảo vệ.'],
     vd:{de:'Trồng rừng ngập mặn có tác dụng gì?',giai:['Tạo nơi sống cho nhiều loài, chắn sóng.','Giúp giữ cân bằng tự nhiên.']},
     sai:'Coi thả bất kì loài nào ra tự nhiên cũng là bảo vệ.'},
  ],
  giai:{zp:'Chọn hoạt động phá nơi sống hoặc làm giảm số loài. =>'},
},8);
