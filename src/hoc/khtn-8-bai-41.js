/* Bài học: Khoa học tự nhiên 8, Bài 41. Môi trường và các nhân tố sinh thái */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(41,{
  sim:'sinh-gioihan',
  moTa:'Môi trường sống, nhân tố vô sinh, hữu sinh, giới hạn sinh thái và sự thích nghi.',
  mucTieu:['Phân biệt được bốn loại môi trường sống.','Phân loại được nhân tố vô sinh, hữu sinh, con người.','Tính và giải thích được giới hạn sinh thái.'],
  lyThuyet:[
    {t:'Môi trường sống',
     h:y([['Trên cạn','chim bồ câu, trâu, cây xoài'],['Dưới nước','cá, tôm, rong'],['Trong đất','giun đất, chuột chũi'],['Sinh vật','giun đũa trong ruột người, tầm gửi trên thân cây']]),
     hoi:{q:'Môi trường sống của giun đũa là',o:['trên cạn','dưới nước','sinh vật','trong đất'],d:2,g:'Giun đũa kí sinh trong ruột người.'}},
    {t:'Nhân tố sinh thái',
     h:y([['Vô sinh','ánh sáng, nhiệt độ, độ ẩm, gió, đất, nước'],['Hữu sinh','động vật, thực vật, vi sinh vật xung quanh; <b>con người</b> được xét riêng vì có tác động lớn và có ý thức']])+'<p>Sinh vật thích nghi: cây ưa sáng lá nhỏ, dày, xanh nhạt; cây ưa bóng lá to, mỏng, xanh đậm. Thú xứ lạnh có lông rậm, mỡ dày.</p>',
     hoi:{q:'Nhân tố nào là nhân tố hữu sinh?',o:['Sâu ăn lá','Độ ẩm','Ánh sáng','Gió'],d:0,g:'Sâu là sinh vật.'}},
    {t:'Giới hạn sinh thái',
     h:'<p>Giới hạn sinh thái là <b>khoảng giá trị của một nhân tố vô sinh</b> mà sinh vật còn tồn tại được. Vd: cá rô phi ở Việt Nam sống được từ 5,6 °C đến 42 °C, phát triển tốt nhất quanh 30 °C. Ra ngoài khoảng này thì chết.</p>',
     saiHay:'Nhầm giới hạn sinh thái với điểm cực thuận. Cực thuận chỉ là mức tốt nhất nằm trong giới hạn.',
     hoi:{q:'Loài A sống được từ 10 °C đến 35 °C. Ở 38 °C loài A sẽ',o:['phát triển tốt nhất','sinh sản nhanh','không ảnh hưởng','chết'],d:3,g:'38 °C vượt giới hạn trên.'}},
  ],
  nhoNhanh:[['Bốn môi trường','Cạn, nước, đất, sinh vật'],['Vô sinh','Không sống: ánh sáng, nhiệt độ, độ ẩm'],['Hữu sinh','Các sinh vật; con người xét riêng'],['Giới hạn sinh thái','Từ giới hạn dưới tới giới hạn trên'],['Cây ưa sáng','Lá nhỏ, dày, xanh nhạt']],
  dang:[
    {t:'Môi trường, nhân tố sinh thái, thích nghi',ids:['mt','vs','ms','us'],
     nhan:'Cho tên nhân tố hoặc sinh vật, hỏi thuộc nhóm nào, thích nghi ra sao.',
     cach:['Nhân tố là vật sống thì hữu sinh, không sống thì vô sinh.','Kí sinh trong cơ thể khác thì môi trường là sinh vật.'],
     vd:{de:'Vì sao cây trong rừng rậm thường có lá to, mỏng?',giai:['Ánh sáng dưới tán yếu.','Lá to, mỏng giúp nhận được nhiều ánh sáng hơn.']},
     sai:'Xếp con người vào nhân tố vô sinh.'},
    {t:'Giới hạn sinh thái',ids:['gh','ca'],
     nhan:'Cho giới hạn trên, giới hạn dưới về nhiệt độ.',
     cach:['Khoảng chênh lệch = giới hạn trên − giới hạn dưới.','Khoảng rộng hơn thì phân bố rộng hơn.'],
     vd:{de:'Loài X: 2 – 44 °C, loài Y: 5,6 – 42 °C. Loài nào phân bố rộng hơn?',giai:['X rộng 42 °C, Y rộng 36,4 °C.','Loài X.']},
     sai:'Chỉ so giới hạn trên mà quên giới hạn dưới.'},
  ],
  giai:{vs:'Bỏ các nhân tố là sinh vật. =>',gh:'Lấy giới hạn trên trừ giới hạn dưới.'},
},8);
