/* Bài học: Khoa học tự nhiên 8, Bài 39. Da và điều hoà thân nhiệt ở người */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(39,{
  moTa:'Cấu tạo, chức năng của da, bệnh về da, thân nhiệt và cách chống nóng, chống lạnh.',
  mucTieu:['Nêu được cấu tạo ba lớp và chức năng của da.','Giải thích được cơ thể điều hoà thân nhiệt thế nào.','Nêu được cách phòng, sơ cứu cảm nóng, cảm lạnh.'],
  lyThuyet:[
    {t:'Da',
     h:y([['Lớp biểu bì','tầng sừng, tầng tế bào sống có hạt sắc tố'],['Lớp bì','tuyến mồ hôi, tuyến nhờn, lông, thụ cảm, mạch máu'],['Lớp mỡ dưới da','cách nhiệt, chống va đập, dự trữ năng lượng']])+'<p>Chức năng: <b>bảo vệ</b>, điều hoà thân nhiệt, cảm giác, bài tiết mồ hôi.</p><p>Bệnh hay gặp: hắc lào, lang ben (do <b>nấm</b>), mụn trứng cá. Phòng: tắm rửa sạch, không dùng chung khăn, quần áo.</p>',
     hoi:{q:'Hắc lào, lang ben do sinh vật nào gây ra?',o:['Virus','Nấm','Giun','Ruồi'],d:1,g:'Nấm da phát triển ở nơi ẩm ướt, kém vệ sinh.'}},
    {t:'Thân nhiệt và cơ chế điều hoà',
     h:'<p>Thân nhiệt người bình thường khoảng <b>36,5 – 37,5 °C</b>.</p>'+bang(['','Trời nóng','Trời lạnh'],[['Mạch máu dưới da','dãn ra, da ửng hồng','co lại, da tái'],['Mồ hôi','tăng tiết','giảm tiết'],['Cơ','','run để sinh nhiệt']])+'<p>Hệ thần kinh và hệ nội tiết điều khiển các phản ứng này.</p>',
     hoi:{q:'Khi trời lạnh, mạch máu dưới da',o:['dãn ra','không đổi','co lại','vỡ ra'],d:2,g:'Máu đến da ít hơn nên bớt mất nhiệt.'}},
    {t:'Chống nóng, chống lạnh',
     h:'<ul><li><b>Cảm nóng:</b> đưa vào chỗ mát, nới quần áo, chườm mát, cho uống nước.</li><li><b>Cảm lạnh:</b> giữ ấm, thay đồ ướt, uống nước ấm.</li><li><b>Sốt cao:</b> mặc thoáng, chườm ấm, uống nhiều nước, dùng thuốc theo chỉ dẫn; không ủ kín.</li></ul>',
     saiHay:'Tắm nước lạnh ngay khi đang ra nhiều mồ hôi. Dễ bị cảm đột ngột.',
     hoi:{q:'Khi sốt cao, không nên',o:['ủ kín bằng chăn dày','uống nhiều nước','mặc quần áo thoáng','chườm ấm'],d:0,g:'Ủ kín làm nhiệt không thoát ra được.'}},
  ],
  nhoNhanh:[['Ba lớp của da','Biểu bì, bì, mỡ dưới da'],['Thân nhiệt','Khoảng 36,5 – 37,5 °C'],['Trời nóng','Mạch dãn, đổ mồ hôi'],['Trời lạnh','Mạch co, run'],['Tuyến nhờn','Giữ da, tóc mềm mại'],['Sốt cao','Không ủ kín']],
  dang:[
    {t:'Cấu tạo, bệnh về da',ids:['da','zg','nh'],
     nhan:'Hỏi vai trò từng bộ phận của da, nguyên nhân bệnh.',
     cach:['Biểu bì bảo vệ; bì chứa tuyến và thụ cảm; mỡ cách nhiệt.','Bệnh do nấm, vi khuẩn: giữ vệ sinh, không dùng chung đồ.'],
     vd:{de:'Vì sao người béo thường chịu lạnh tốt hơn?',giai:['Lớp mỡ dưới da dày.','Mỡ dẫn nhiệt kém nên giữ nhiệt tốt.']},
     sai:'Nặn mụn trứng cá bằng tay bẩn, dễ nhiễm trùng.'},
    {t:'Điều hoà thân nhiệt',ids:['ud','zp','zc'],
     nhan:'Cho thời tiết, hỏi phản ứng của cơ thể, việc nên làm.',
     cach:['Nóng: tăng toả nhiệt.','Lạnh: giảm toả nhiệt, tăng sinh nhiệt.'],
     vd:{de:'Vì sao khi trời lạnh người ta hay run?',giai:['Cơ co liên tục sinh thêm nhiệt.','Thân nhiệt được giữ ổn định.']},
     sai:'Cho rằng mạch máu dưới da co khi trời nóng.'},
  ],
  giai:{zp:'Xác định đề hỏi phản ứng khi nóng hay khi lạnh. =>'},
},8);
