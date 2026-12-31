/* Bài học: Khoa học tự nhiên 7, Bài 37. Ứng dụng sinh trưởng và phát triển ở sinh vật vào thực tiễn */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(37,{
  moTa:'Các yếu tố bên trong, bên ngoài ảnh hưởng đến sinh trưởng, phát triển và ứng dụng trong trồng trọt, chăn nuôi.',
  mucTieu:['Nêu được các yếu tố ảnh hưởng đến sinh trưởng, phát triển.','Giải thích được biện pháp trong trồng trọt, chăn nuôi.','Biết dùng chất kích thích đúng cách.'],
  lyThuyet:[
    {t:'Các yếu tố ảnh hưởng',
     h:y([['Bên trong','đặc điểm di truyền của loài, hormone, giới tính, tuổi'],['Nhiệt độ','mỗi loài có khoảng nhiệt độ thích hợp; cá rô phi khoảng 30 °C'],['Ánh sáng','cần cho quang hợp; động vật nhận nhiệt, tạo vitamin D'],['Nước, chất dinh dưỡng','thiếu thì chậm lớn, còi cọc']]),
     hoi:{q:'Yếu tố nào là yếu tố bên trong?',o:['Ánh sáng','Hormone','Nhiệt độ','Độ ẩm'],d:1,g:'Hormone do chính cơ thể tạo ra.'}},
    {t:'Ứng dụng trong trồng trọt',
     h:'<ul><li>Chất kích thích: nhúng cành giâm cho nhanh ra rễ, kích thích ra hoa, làm quả chín.</li><li>Chất ức chế: giữ khoai tây, hành tỏi lâu nảy mầm.</li><li>Bấm ngọn cho ra nhiều cành (cây ăn quả), tỉa cành cho thân cao thẳng (cây lấy gỗ).</li><li>Trồng trong nhà kính để chủ động nhiệt độ, ánh sáng.</li></ul>',
     hoi:{q:'Với cây lấy gỗ, người ta thường',o:['bấm ngọn sớm','cho thiếu nước','ngắt hết lá','tỉa cành, không bấm ngọn'],d:3,g:'Để thân cao, thẳng.'}},
    {t:'Ứng dụng trong chăn nuôi, diệt côn trùng',
     h:'<ul><li>Cho ăn đủ chất, giữ ấm chuồng mùa đông: vật nuôi không tốn nhiều năng lượng chống rét nên mau lớn.</li><li>Tắm nắng lúc sáng sớm giúp tạo vitamin D, chắc xương.</li><li>Diệt côn trùng ở giai đoạn dễ nhất: diệt bọ gậy bằng cách dọn nước đọng.</li></ul>',
     saiHay:'Càng nhiều hormone càng tốt. Lạm dụng gây hại cho vật nuôi và người ăn.',
     hoi:{q:'Diệt muỗi hiệu quả nhất ở giai đoạn',o:['bọ gậy trong nước đọng','muỗi đang bay','không giai đoạn nào','muỗi già'],d:0,g:'Chúng tập trung trong nước, dễ diệt.'}},
  ],
  nhoNhanh:[['Bên trong','Di truyền, hormone, tuổi'],['Bên ngoài','Nhiệt độ, ánh sáng, nước, dinh dưỡng'],['Bấm ngọn','Ra nhiều cành, nhiều quả'],['Tỉa cành','Thân cao, thẳng'],['Tắm nắng sớm','Tạo vitamin D'],['Diệt muỗi','Dọn nước đọng, diệt bọ gậy']],
  dang:[
    {t:'Yếu tố ảnh hưởng và ứng dụng',ids:['yt','ud','zg','zp','ca','zd'],
     nhan:'Hỏi biện pháp dựa vào yếu tố nào, nhằm mục đích gì.',
     cach:['Xác định biện pháp tác động vào nhiệt, ánh sáng, nước, dinh dưỡng hay hormone.','Suy ra ảnh hưởng đến tốc độ lớn.'],
     vd:{de:'Vì sao mùa đông cần cho gia súc ăn nhiều hơn?',giai:['Con vật mất nhiều nhiệt để giữ ấm.','Ăn thêm để bù năng lượng, không bị chậm lớn.']},
     sai:'Xếp tuổi, hormone vào yếu tố bên ngoài.'},
  ],
  giai:{zp:'Bỏ các yếu tố thuộc về chính cơ thể sinh vật. =>'},
},7);
