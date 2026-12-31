/* Bài học: Khoa học tự nhiên 9, Bài 35. Khai thác nhiên liệu hoá thạch. Nguồn carbon. Chu trình carbon và sự ấm lên toàn cầu */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(35,{
  moTa:'Khai thác nhiên liệu hoá thạch, nguồn carbon, chu trình carbon, nguyên nhân và cách hạn chế nóng lên toàn cầu.',
  mucTieu:['Nêu được các dạng tồn tại của carbon trong tự nhiên.','Trình bày được chu trình carbon.','Đề xuất được biện pháp giảm phát thải CO2, methane.'],
  lyThuyet:[
    {t:'Nhiên liệu hoá thạch và nguồn carbon',
     h:'<p>Than, dầu mỏ, khí thiên nhiên cung cấp phần lớn năng lượng của thế giới nhưng có hạn và gây ô nhiễm.</p><p>Carbon có ở dạng <b>đơn chất</b> (than chì, kim cương), <b>hợp chất vô cơ</b> (CO2, muối carbonate) và <b>hợp chất hữu cơ</b> (trong sinh vật, dầu mỏ, methane).</p>',
     hoi:{q:'Carbon trong đá vôi tồn tại ở dạng',o:['đơn chất','hợp chất hữu cơ','hợp chất vô cơ','khí'],d:2,g:'CaCO3 là muối carbonate.'}},
    {t:'Chu trình carbon',
     h:'<ul><li>CO2 từ khí quyển vào cây qua <b>quang hợp</b>.</li><li>Carbon theo thức ăn đi vào động vật.</li><li>Trở lại khí quyển qua <b>hô hấp</b>, phân huỷ xác sinh vật, <b>đốt nhiên liệu</b>, núi lửa.</li></ul><p>Methane sinh ra từ ruộng lúa ngập nước, bãi rác, chăn nuôi và cũng là khí nhà kính.</p>',
     hoi:{q:'Quá trình lấy CO2 ra khỏi khí quyển là',o:['quang hợp','hô hấp','cháy rừng','đốt than'],d:0,g:'Cây dùng CO2 để tạo chất hữu cơ.'}},
    {t:'Sự ấm lên toàn cầu',
     h:'<p>CO2, CH4 tăng làm hiệu ứng nhà kính mạnh lên, Trái Đất ấm lên: băng tan, nước biển dâng, thời tiết cực đoan. Thoả thuận Paris đặt mục tiêu giữ mức tăng dưới 2 °C, cố gắng ở 1,5 °C.</p><p>Biện pháp: tiết kiệm năng lượng, dùng năng lượng tái tạo, trồng rừng, đi xe công cộng.</p>',
     saiHay:'Cho rằng hiệu ứng nhà kính hoàn toàn có hại. Nếu không có nó Trái Đất quá lạnh; vấn đề là nó <b>tăng quá mức</b>.',
     hoi:{q:'Biện pháp giúp giảm CO2 trong khí quyển là',o:['phá rừng','dùng nhiều than hơn','đốt rác nhựa','trồng thêm rừng'],d:3,g:'Cây hấp thụ CO2 khi quang hợp.'}},
  ],
  nhoNhanh:[['Lấy CO2','Quang hợp'],['Thải CO2','Hô hấp, phân huỷ, đốt nhiên liệu'],['Khí nhà kính','CO2, CH4'],['Thoả thuận Paris','Dưới 2 °C'],['Đốt carbon','12 g C cho 44 g CO2']],
  dang:[
    {t:'Chu trình carbon, biến đổi khí hậu',ids:['nl','nk','cb','nt','nb','ct','gt','dem','kn'],
     nhan:'Hỏi hoạt động nào thải CO2, dạng tồn tại của carbon, biện pháp giảm phát thải.',
     cach:['Có đốt nhiên liệu hoặc nung đá vôi: thải CO2.','Cây quang hợp, trồng rừng: hấp thụ CO2.'],
     vd:{de:'Vì sao sản xuất xi măng thải nhiều CO2?',giai:['Phải nung đá vôi: CaCO3 phân huỷ sinh ra CO2.','Đốt than để cấp nhiệt cũng sinh ra CO2.']},
     sai:'Cho rằng đi xe đạp thải CO2 như xe máy.'},
    {t:'Tính lượng CO2, nhiệt lượng',ids:['than','me','nsn','tuong','xe','nh'],
     nhan:'Cho khối lượng than, methane, năng suất toả nhiệt hoặc quãng đường xe đi.',
     cach:['m(CO2) = m(C) · 44 : 12.','Nhiệt lượng = khối lượng · năng suất toả nhiệt.','Hai nhiên liệu toả nhiệt bằng nhau: tích khối lượng và năng suất toả nhiệt bằng nhau.'],
     vd:{de:'Đốt 6 kg carbon thải bao nhiêu kg CO2?',giai:['6 · 44 : 12 = 22 kg.']},
     sai:'Quên phần tạp chất không cháy trong than.'},
  ],
  giai:{than:'Tính khối lượng carbon trước.',me:'1 mol methane cho 1 mol CO2.',nsn:'Đổi kg ra g rồi nhân năng suất toả nhiệt.',tuong:'Nhiệt lượng toả ra bằng nhau.',xe:'Nhân lượng CO2 mỗi km với quãng đường và số ngày.'},
},9);
