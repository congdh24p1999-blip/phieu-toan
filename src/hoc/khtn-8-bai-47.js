/* Bài học: Khoa học tự nhiên 8, Bài 47. Bảo vệ môi trường */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(47,{
  moTa:'Tác động của con người, ô nhiễm môi trường, biến đổi khí hậu và biện pháp bảo vệ môi trường.',
  mucTieu:['Nêu được nguyên nhân, hậu quả của ô nhiễm môi trường.','Nêu được biến đổi khí hậu và cách thích ứng.','Đề xuất được việc làm bảo vệ môi trường ở nhà, ở trường.'],
  lyThuyet:[
    {t:'Ô nhiễm môi trường',
     h:'<p>Ô nhiễm là khi tính chất vật lí, hoá học, sinh học của môi trường bị thay đổi, gây hại cho người và sinh vật.</p>'+y([['Chất thải sinh hoạt, công nghiệp','khí CO, SO2, CO2, bụi; rác nhựa'],['Hoá chất bảo vệ thực vật','thấm vào đất, nước, tích tụ trong thức ăn'],['Chất phóng xạ','gây đột biến, ung thư'],['Vi sinh vật gây bệnh','từ rác bệnh viện, xác động vật, phân chưa xử lí']]),
     hoi:{q:'Lạm dụng thuốc trừ sâu gây ô nhiễm do',o:['chất phóng xạ','hoá chất','tiếng ồn','ánh sáng'],d:1,g:'Thuốc tồn lại trong đất, nước, nông sản.'}},
    {t:'Biến đổi khí hậu',
     h:'<p>Biến đổi khí hậu là sự thay đổi các giá trị trung bình của yếu tố khí hậu (nhiệt độ, lượng mưa) <b>trong thời gian dài, nhiều thập kỉ</b>. Nguyên nhân chính: khí nhà kính từ đốt nhiên liệu hoá thạch, chặt phá rừng.</p><p>Hậu quả: nước biển dâng, xâm nhập mặn ở Đồng bằng sông Cửu Long, hạn hán, bão lũ mạnh hơn.</p>',
     saiHay:'Coi một ngày nắng nóng bất thường là biến đổi khí hậu. Đó là thời tiết.',
     hoi:{q:'Nguyên nhân chính của biến đổi khí hậu hiện nay là',o:['trồng nhiều cây','Mặt Trăng chuyển động','dùng năng lượng gió','khí nhà kính do con người thải ra'],d:3,g:'CO2 từ than, dầu, khí đốt tăng nhanh.'}},
    {t:'Bảo vệ môi trường',
     h:'<ul><li>Giảm rác, <b>phân loại tại nguồn</b>, tái sử dụng, tái chế; dùng túi vải.</li><li>Đi xe buýt, xe đạp; tiết kiệm điện, nước.</li><li>Trồng cây, bảo vệ động vật hoang dã.</li><li>Xử lí nước thải, khí thải; dùng năng lượng sạch.</li></ul>',
     hoi:{q:'Việc làm bảo vệ môi trường là',o:['phân loại rác tại nhà','đốt rác nhựa','đổ dầu mỡ xuống cống','dùng nhiều túi nylon'],d:0,g:'Rác phân loại mới tái chế được.'}},
  ],
  nhoNhanh:[['Bốn tác nhân ô nhiễm','Chất thải, hoá chất, phóng xạ, vi sinh vật'],['Khí nhà kính','CO2, CH4…'],['Biến đổi khí hậu','Tính theo nhiều thập kỉ'],['Hậu quả ở Đồng bằng sông Cửu Long','Xâm nhập mặn'],['Rác','Giảm, tái sử dụng, tái chế']],
  dang:[
    {t:'Ô nhiễm, biến đổi khí hậu',ids:['bv','ud','zg','on'],
     nhan:'Hỏi nguyên nhân, loại ô nhiễm, hậu quả, biện pháp lâu dài.',
     cach:['Tìm tác nhân: hoá chất, phóng xạ, vi sinh vật hay khí thải.','Biện pháp hiệu quả là giảm từ nguồn.'],
     vd:{de:'Vì sao không nên đốt rác nhựa?',giai:['Đốt nhựa sinh khí độc như dioxin.','Gây ô nhiễm không khí, hại sức khoẻ.']},
     sai:'Nhầm thời tiết từng ngày với khí hậu.'},
    {t:'Việc làm bảo vệ môi trường, tính lượng rác',ids:['vl','rac'],
     nhan:'Cho danh sách việc làm, hoặc số người, lượng rác mỗi ngày.',
     cach:['Tổng rác = số người · lượng rác mỗi người · số ngày.','Lượng tái chế = tổng rác · phần trăm.'],
     vd:{de:'4 người, mỗi người 0,8 kg rác mỗi ngày. 30 ngày có bao nhiêu kg?',giai:['4 · 0,8 · 30 = 96 kg.']},
     sai:'Quên nhân số ngày.'},
  ],
  giai:{vl:'Chọn các việc làm giảm rác, giảm khí thải hoặc trồng cây. =>',rac:'Tính tổng lượng rác trước rồi nhân phần trăm.'},
},8);
