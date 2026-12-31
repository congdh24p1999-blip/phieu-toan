/* Bài học: Khoa học tự nhiên 7, Bài 17. Ảnh của vật qua gương phẳng */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(17,{
  sim:'kh-guong',
  moTa:'Tính chất ảnh qua gương phẳng, cách dựng ảnh, vì sao chữ bị ngược và cách tính khoảng cách.',
  mucTieu:['Nêu được ba tính chất của ảnh qua gương phẳng.','Dựng được ảnh của một vật.','Tính được khoảng cách giữa vật, gương và ảnh.'],
  lyThuyet:[
    {t:'Tính chất của ảnh',
     h:'<ul><li>Là <b>ảnh ảo</b>: nhìn thấy trong gương nhưng không hứng được trên màn chắn.</li><li><b>Lớn bằng vật</b>, dù đứng gần hay xa.</li><li>Khoảng cách từ ảnh đến gương <b>bằng</b> khoảng cách từ vật đến gương.</li></ul>',
     saiHay:'Đứng xa gương thì ảnh nhỏ đi. Ảnh vẫn lớn bằng vật, chỉ là ta nhìn từ xa hơn.',
     hoi:{q:'Vật cách gương 25 cm. Vật cách ảnh',o:['25 cm','12,5 cm','50 cm','75 cm'],d:2,g:'25 + 25 = 50.'}},
    {t:'Dựng ảnh',
     h:'<p><b>Dùng tính đối xứng:</b> từ mỗi đầu của vật kẻ đường vuông góc với gương, lấy điểm ở phía sau gương cách đều gương. Nối các điểm được ảnh.</p><p><b>Dùng định luật phản xạ:</b> vẽ hai tia tới và hai tia phản xạ, kéo dài hai tia phản xạ về phía sau gương, chúng gặp nhau tại ảnh.</p>',
     hoi:{q:'Vật AB nghiêng, đầu B gần gương hơn đầu A. Ảnh A′B′ có',o:['A′ gần gương hơn','B′ gần gương hơn','hai đầu cách đều gương','ảnh nằm trước gương'],d:1,g:'Khoảng cách từ ảnh đến gương bằng khoảng cách từ vật đến gương.'}},
    {t:'Trái, phải đổi chỗ và ứng dụng',
     h:'<p>Giơ tay phải thì ảnh trông như giơ tay trái. Vì thế chữ AMBULANCE trên đầu xe cứu thương được viết ngược để tài xế phía trước nhìn gương chiếu hậu đọc được chữ xuôi.</p><p>Kính tiềm vọng đơn giản dùng <b>hai gương phẳng</b> để nhìn vật bị che khuất. Gương lớn làm căn phòng trông rộng hơn.</p>',
     hoi:{q:'Chữ nào nhìn qua gương vẫn giống hệt?',o:['P','F','R','A'],d:3,g:'Chữ A có trục đối xứng thẳng đứng.'}},
  ],
  nhoNhanh:[['Ảnh qua gương phẳng','Ảo, lớn bằng vật'],['Khoảng cách','Ảnh đến gương bằng vật đến gương'],['Vật đến ảnh','Gấp 2 lần vật đến gương'],['Dựng ảnh','Lấy đối xứng qua gương'],['Trái, phải','Đổi chỗ cho nhau'],['Kính tiềm vọng','Hai gương phẳng']],
  dang:[
    {t:'Tính chất ảnh, ứng dụng',ids:['tc','ud','ao','ta','cc','tv','hu','chon','chu','sod','dem','d1'],
     nhan:'Hỏi ảnh ảo là gì, chọn ảnh đúng trong hình, chữ nào không đổi khi soi gương.',
     cach:['Kiểm tra ba điều: ảo, bằng vật, cách đều gương.','Chữ có trục đối xứng thẳng đứng thì soi gương không đổi.'],
     vd:{de:'Trong các chữ M, N, S, chữ nào soi gương vẫn giống?',giai:['M có trục đối xứng thẳng đứng.','N, S thì không.','Chọn M.']},
     sai:'Nghĩ ảnh nằm ngay trên mặt gương.'},
    {t:'Tính khoảng cách',ids:['va','aa','nn','hh','lg','tam','dh','hai','d2'],
     nhan:'Cho khoảng cách đến gương, đến ảnh, người đi lại gần gương, đồng hồ trong gương.',
     cach:['Vật đến ảnh = 2 · (vật đến gương).','Người tiến 1 m thì khoảng cách đến ảnh giảm 2 m.','Đồng hồ: giờ thật + giờ trong gương = 12.'],
     vd:{de:'Đứng cách gương 3 m rồi lùi thêm 1 m. Ảnh cách mình bao xa?',giai:['Cách gương 4 m.','Cách ảnh 2 · 4 = 8 m.']},
     sai:'Lấy khoảng cách đến ảnh làm khoảng cách đến gương.'},
  ],
  giai:{va:'Ảnh và vật cách đều gương.',aa:'Cộng khoảng cách từ vật đến gương và từ gương đến ảnh.',nn:'Khoảng cách từ người đến ảnh gấp đôi khoảng cách đến gương.',hh:'Ảnh qua gương phẳng luôn lớn bằng vật.',lg:'Tính khoảng cách mới đến gương rồi nhân 2.',tam:'Người và ảnh cùng tiến lại gần gương.',dh:'Ảnh đổi trái và phải nên hai giờ đối xứng nhau qua trục 12 – 6.',hai:'Tính khoảng cách từ S đến từng ảnh, hai ảnh ở hai phía của S.'},
},7);
