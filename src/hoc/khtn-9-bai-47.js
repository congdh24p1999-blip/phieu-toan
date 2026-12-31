/* Bài học: Khoa học tự nhiên 9, Bài 47. Di truyền học với con người */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(47,{
  moTa:'Tính trạng ở người, bệnh và tật di truyền, vai trò của di truyền học với hôn nhân và kế hoạch sinh con.',
  mucTieu:['Kể được một số bệnh, tật di truyền và nguyên nhân.','Giải thích được vì sao cấm kết hôn gần.','Tính được xác suất con mắc bệnh do gene lặn.'],
  lyThuyet:[
    {t:'Bệnh và tật di truyền ở người',
     h:y([['Hội chứng Down','ba nhiễm sắc thể số 21'],['Hội chứng Turner','nữ chỉ có một nhiễm sắc thể X'],['Bạch tạng','đột biến gene lặn trên nhiễm sắc thể thường'],['Câm điếc bẩm sinh','đột biến gene lặn'],['Tật thừa ngón, dính ngón, hở môi','đột biến gene hoặc nhiễm sắc thể']])+'<p>Lao phổi, cúm là bệnh truyền nhiễm, không phải bệnh di truyền.</p>',
     hoi:{q:'Hội chứng Down có nguyên nhân là',o:['nhiễm virus','thừa một nhiễm sắc thể số 21','thiếu nhiễm sắc thể X','thiếu vitamin'],d:1,g:'Tế bào có 47 nhiễm sắc thể.'}},
    {t:'Di truyền học với hôn nhân',
     h:'<p>Luật cấm kết hôn giữa những người có họ trong phạm vi <b>ba đời</b> vì các allele lặn có hại dễ gặp nhau ở trạng thái đồng hợp, làm tăng khả năng sinh con mắc bệnh. Pháp luật cũng cấm lựa chọn giới tính thai nhi.</p>',
     hoi:{q:'Kết hôn gần làm tăng khả năng con bị bệnh vì',o:['tạo gene mới','làm mất nhiễm sắc thể','allele lặn dễ ở trạng thái đồng hợp','con sinh thiếu tháng'],d:2,g:'Người cùng họ hàng dễ mang cùng allele lặn.'}},
    {t:'Phòng tránh',
     h:'<ul><li>Bảo vệ môi trường, tránh chất phóng xạ, hoá chất độc.</li><li>Khám sức khoẻ tiền hôn nhân, tư vấn di truyền, sàng lọc trước sinh.</li><li>Tuổi mẹ cao (trên 35) làm tăng nguy cơ con mắc hội chứng Down.</li></ul><p>Bệnh do gene lặn: bố mẹ Aa × Aa bình thường vẫn có thể sinh con bệnh aa với xác suất 25%.</p>',
     saiHay:'Cho rằng bố mẹ bình thường thì con chắc chắn không mắc bệnh di truyền.',
     hoi:{q:'Bố mẹ đều Aa (a gây bệnh), xác suất con bị bệnh là',o:['25%','50%','75%','0%'],d:0,g:'aa chiếm 1/4.'}},
  ],
  nhoNhanh:[['Down','47 nhiễm sắc thể, ba chiếc số 21'],['Turner','45 nhiễm sắc thể, một chiếc X'],['Aa × Aa','25% con bệnh aa'],['Aa × aa','50% con bệnh aa'],['Cấm kết hôn','Trong phạm vi ba đời']],
  dang:[
    {t:'Bệnh di truyền, xác suất con mắc bệnh',ids:['ng','bt','ud','xs','zg','zd'],
     nhan:'Phân loại bệnh, nêu biện pháp phòng tránh, tính phần trăm con bệnh.',
     cach:['Bệnh do vi khuẩn, virus: loại khỏi nhóm bệnh di truyền.','Bệnh gene lặn: viết kiểu gene bố mẹ, tính tỉ lệ aa.','Bố mẹ bình thường có con aa thì cả hai đều Aa.'],
     vd:{de:'Mẹ bạch tạng (aa), bố AA. Con có bị bạch tạng không?',giai:['aa × AA cho 100% Aa.','Con không bị bệnh nhưng mang allele a.']},
     sai:'Tính người Aa là người bệnh khi bệnh do gene lặn.'},
  ],
  giai:{xs:'Con bệnh có kiểu gene aa, nhận a từ cả bố và mẹ.'},
},9);
