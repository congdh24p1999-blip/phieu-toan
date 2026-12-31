/* Bài học: Sinh học 11, Bài 29. Một số ngành nghề liên quan đến sinh học cơ thể */
const {bai}=require('./ki-hieu-sinh.js');
module.exports=bai(29,{
  moTa:'Các nghề gắn với sinh học cơ thể: trồng trọt, chăn nuôi, y tế, và kiến thức cần có.',
  mucTieu:['Kể được các nghề liên quan đến sinh học cơ thể.','Nêu được kiến thức sinh học cần cho từng nghề.','Đối chiếu được sở thích, năng lực với ngành học.'],
  lyThuyet:[
    {t:'Nhóm trồng trọt',
     h:'<p>Kĩ sư trồng trọt, chọn giống, bảo vệ thực vật. Cần hiểu trao đổi nước, khoáng, quang hợp, quang chu kì, nhân giống.</p>',
     hoi:{q:'Người điều khiển hoa nở đúng dịp Tết cần kiến thức về',o:['tuần hoàn','quang chu kì','miễn dịch','tập tính'],d:1,g:'Thời gian chiếu sáng quyết định ra hoa ở nhiều loài.'}},
    {t:'Nhóm chăn nuôi, thuỷ sản, thú y',
     h:'<p>Kĩ sư chăn nuôi, bác sĩ thú y, kĩ sư nuôi trồng thuỷ sản. Cần hiểu tiêu hoá, sinh trưởng, sinh sản, miễn dịch và tập tính của vật nuôi.</p>',
     hoi:{q:'Người tiêm phòng, chữa bệnh cho gia súc là',o:['dược sĩ','kĩ sư trồng trọt','kĩ sư xây dựng','bác sĩ thú y'],d:3,g:'Thú y chăm sóc sức khoẻ động vật.'}},
    {t:'Nhóm y tế, sức khoẻ',
     h:'<p>Bác sĩ, điều dưỡng, dược sĩ, kĩ thuật viên xét nghiệm, chuyên gia dinh dưỡng, huấn luyện viên thể thao. Cần hiểu các hệ cơ quan và cân bằng nội môi.</p>',
     hoi:{q:'Người lên thực đơn cho bệnh nhân tiểu đường là',o:['chuyên gia dinh dưỡng','kĩ thuật viên điện','lập trình viên','kĩ sư cơ khí'],d:0,g:'Cần hiểu tiêu hoá và điều hoà glucose máu.'}},
    {t:'Chọn nghề',
     h:'<p>Xét ba điều: <b>sở thích</b>, <b>năng lực</b>, <b>nhu cầu xã hội</b>. Ngành y đòi hỏi học lâu, chịu áp lực; nông nghiệp công nghệ cao cần thêm tin học, tự động hoá.</p>',
     saiHay:'Chỉ chọn theo thu nhập hoặc theo bạn bè.',
     hoi:{q:'Căn cứ nên xét khi chọn nghề là',o:['theo bạn thân','chỉ mức lương','sở thích, năng lực và nhu cầu xã hội','ngành dễ đỗ nhất'],d:2,g:'Thiếu một trong ba thì khó gắn bó lâu dài.'}},
  ],
  nhoNhanh:[['Trồng trọt','Nước, khoáng, quang hợp, quang chu kì'],['Chăn nuôi','Tiêu hoá, sinh trưởng, sinh sản'],['Y tế','Các hệ cơ quan, nội môi'],['Chọn nghề','Sở thích, năng lực, nhu cầu xã hội']],
  dang:[
    {t:'Ghép nghề với kiến thức, tình huống',ids:['p','b','q1','q2','q3','l','h1','h2','d1','d2'],
     nhan:'Hỏi nghề nào cần kiến thức nào, tư vấn cho một bạn học sinh hoặc một địa phương.',
     cach:['Xác định đối tượng của nghề: cây, vật nuôi hay con người.','Chọn mảng kiến thức gắn với công việc chính.','Dự án sản xuất: xét điều kiện tự nhiên, kĩ thuật, đầu ra.'],
     vd:{de:'Bạn thích thí nghiệm và muốn tìm ra bệnh qua mẫu máu. Nghề nào hợp?',giai:['Công việc phân tích mẫu máu.','Kĩ thuật viên xét nghiệm y học.']},
     sai:'Cho rằng học sinh học chỉ có thể làm giáo viên hoặc bác sĩ.'},
  ],
},11);
