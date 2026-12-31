/* Bài học: Khoa học tự nhiên 8, Bài 36. Điều hoà môi trường trong của cơ thể người */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(36,{
  sim:'sinh-duonghuyet',
  moTa:'Môi trường trong của cơ thể, cân bằng môi trường trong và ý nghĩa của kết quả xét nghiệm.',
  mucTieu:['Nêu được môi trường trong gồm máu, nước mô, bạch huyết.','Giải thích được vai trò của việc giữ ổn định môi trường trong.','Đọc được kết quả xét nghiệm glucose, uric acid.'],
  lyThuyet:[
    {t:'Môi trường trong',
     h:'<p>Môi trường trong gồm <b>máu, nước mô và bạch huyết</b>. Tế bào lấy O2, chất dinh dưỡng và thải CO2, chất thải qua môi trường trong. Môi trường trong thông với bên ngoài qua hệ tiêu hoá, hô hấp, bài tiết và da.</p>',
     hoi:{q:'Môi trường trong của cơ thể gồm',o:['dịch vị, dịch mật','máu, nước mô, bạch huyết','nước tiểu, mồ hôi','chỉ có máu'],d:1,g:'Đó là các chất lỏng bao quanh, nuôi tế bào.'}},
    {t:'Cân bằng môi trường trong',
     h:'<p>Các chỉ số như nhiệt độ, nồng độ glucose, muối, pH được giữ <b>dao động trong một khoảng hẹp</b>. Lệch quá lâu sẽ gây bệnh.</p>'+y([['Glucose máu cao kéo dài','bệnh tiểu đường'],['Uric acid máu cao kéo dài','bệnh gout'],['Số lượng hồng cầu thấp','thiếu máu']]),
     hoi:{q:'Nồng độ uric acid trong máu cao kéo dài là dấu hiệu của',o:['bệnh tiểu đường','thiếu máu','bệnh cận thị','bệnh gout'],d:3,g:'Uric acid kết tinh ở khớp gây sưng đau.'}},
    {t:'Đọc kết quả xét nghiệm',
     h:'<p>So kết quả với <b>giá trị tham chiếu</b> ghi bên cạnh. Vd glucose lúc đói: 3,9 – 6,4 mmol/L. Cao hơn khoảng này thì cần khám thêm về tiểu đường.</p><p>Phòng gout: bớt nội tạng, hải sản, thịt đỏ, rượu bia. Phòng tiểu đường: bớt đồ ngọt, tập thể dục.</p>',
     saiHay:'Chỉ một lần xét nghiệm cao đã kết luận chắc chắn bị bệnh. Phải khám lại, làm thêm xét nghiệm.',
     hoi:{q:'Glucose lúc đói 5,0 mmol/L (tham chiếu 3,9 – 6,4) là',o:['bình thường','quá cao','quá thấp','bệnh gout'],d:0,g:'5,0 nằm trong khoảng tham chiếu.'}},
  ],
  nhoNhanh:[['Môi trường trong','Máu, nước mô, bạch huyết'],['Glucose cao','Tiểu đường'],['Uric acid cao','Gout'],['Ăn mặn','Khát nước để cân bằng lại muối'],['Đọc xét nghiệm','So với giá trị tham chiếu']],
  dang:[
    {t:'Khái niệm môi trường trong',ids:['mt','zk','zg'],
     nhan:'Hỏi thành phần, ý nghĩa của cân bằng, bệnh ứng với chỉ số.',
     cach:['Ghép chỉ số với bệnh: glucose với tiểu đường, uric acid với gout, hồng cầu với thiếu máu.','“Ổn định” là dao động trong khoảng hẹp, không phải đứng yên.'],
     vd:{de:'Môi trường trong có tách biệt với môi trường ngoài không?',giai:['Các chất ra vào qua tiêu hoá, hô hấp, bài tiết, da.','Không tách biệt.']},
     sai:'Coi dịch trong dạ dày là môi trường trong.'},
    {t:'Đọc xét nghiệm, vận dụng',ids:['xn','ud','zd'],
     nhan:'Cho số liệu xét nghiệm hoặc tình huống ăn uống.',
     cach:['So với khoảng tham chiếu: cao, thấp hay bình thường.','Suy ra bệnh có thể gặp và lời khuyên.'],
     vd:{de:'Uric acid 600 μmol/L (tham chiếu 210 – 420). Nên làm gì?',giai:['Cao hơn mức bình thường.','Bớt nội tạng, hải sản, thịt đỏ và đi khám.']},
     sai:'Tự mua thuốc uống khi thấy chỉ số lệch.'},
  ],
},8);
