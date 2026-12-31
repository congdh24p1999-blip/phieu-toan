/* Bài học: Khoa học tự nhiên 7, Bài 26. Một số yếu tố ảnh hưởng đến hô hấp tế bào */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(26,{
  moTa:'Nhiệt độ, nước, oxygen và carbon dioxide ảnh hưởng đến hô hấp; cách bảo quản hạt, rau, quả.',
  mucTieu:['Nêu được các yếu tố ảnh hưởng đến hô hấp tế bào.','Chọn được cách bảo quản phù hợp từng loại nông sản.','Giải thích được vì sao phải cày xới, phơi khô.'],
  lyThuyet:[
    {t:'Các yếu tố ảnh hưởng',
     h:y([['Nhiệt độ','thích hợp khoảng 30 °C đến 35 °C; lạnh thì hô hấp giảm; quá nóng enzyme hỏng'],['Hàm lượng nước','hạt càng ẩm, hô hấp càng mạnh'],['Oxygen','thiếu oxygen (dưới 5%) thì hô hấp giảm'],['Carbon dioxide','nồng độ cao (3% đến 5%) ức chế hô hấp']]),
     hoi:{q:'Hạt khô để được lâu vì',o:['hạt khô hô hấp mạnh','hạt khô không có tinh bột','hạt khô cần nhiều oxygen','ít nước nên hô hấp rất yếu'],d:3,g:'Hô hấp yếu thì chất dự trữ ít bị tiêu hao.'}},
    {t:'Bảo quản nông sản',
     h:'<p>Nguyên tắc: <b>làm hô hấp giảm xuống mức thấp nhất</b> mà nông sản không hỏng.</p>'+y([['Bảo quản khô','các loại hạt: thóc, ngô, đỗ'],['Bảo quản lạnh','rau, quả, để ngăn mát'],['Khí carbon dioxide cao','kho kín, túi hút hết không khí']])+'<p>Khoai tây, hành, tỏi: để nơi tối, mát, thoáng khí.</p>',
     saiHay:'Cho rau vào ngăn đá. Nước trong tế bào đông lại làm vỡ tế bào, rau nát.',
     hoi:{q:'Cách bảo quản phù hợp nhất với thóc là',o:['phơi khô rồi cất nơi khô ráo','tưới ẩm','để ngăn đá','ngâm nước'],d:0,g:'Hạt cần bảo quản khô.'}},
    {t:'Hô hấp ở rễ',
     h:'<p>Rễ cần oxygen để hô hấp, lấy năng lượng hút nước và khoáng. Vì vậy phải <b>cày xới</b> cho đất tơi xốp và thoát nước khi ngập úng. Cây trên cạn ngập lâu thì rễ thiếu oxygen, thối và chết.</p>',
     hoi:{q:'Xới đất cho tơi xốp giúp rễ',o:['quang hợp tốt hơn','có đủ oxygen để hô hấp','tránh ánh sáng','hút carbon dioxide'],d:1,g:'Không khí vào được giữa các hạt đất.'}},
  ],
  nhoNhanh:[['Hạt','Phơi khô'],['Rau, quả','Để ngăn mát'],['Khoai tây, hành, tỏi','Tối, mát, thoáng khí'],['Nhiệt độ thấp','Hô hấp giảm'],['Nhiều carbon dioxide','Hô hấp giảm'],['Đất tơi xốp','Rễ đủ oxygen để hô hấp']],
  dang:[
    {t:'Yếu tố ảnh hưởng và bảo quản',ids:['yt','bq','ud','zp','zd'],
     nhan:'Hỏi biện pháp bảo quản, vì sao phơi khô, để lạnh, xới đất.',
     cach:['Bảo quản: tìm cách làm hô hấp giảm.','Trồng cây: tìm cách để rễ hô hấp tốt.'],
     vd:{de:'Vì sao đống thóc ẩm lại nóng lên?',giai:['Hạt ẩm hô hấp mạnh.','Hô hấp toả nhiệt nên đống thóc nóng.']},
     sai:'Nghĩ rằng bảo quản là làm hô hấp dừng hẳn. Với rau quả tươi, dừng hẳn là hỏng.'},
    {t:'Tính lượng carbon dioxide thải ra',ids:['hh'],
     nhan:'Cho cường độ hô hấp của 1 kg hạt trong 1 giờ và số lần tăng.',
     cach:['Nhân cường độ với số lần tăng.','Nhân với số kg và số giờ.'],
     vd:{de:'1 kg hạt thải 2 mg CO2 mỗi giờ. 5 kg hạt trong 3 giờ thải bao nhiêu?',giai:['2 · 5 · 3 = 30 mg.']},
     sai:'Quên nhân số giờ hoặc số kg.'},
  ],
  giai:{hh:'Nhân cường độ hô hấp với số lần tăng, số kg và số giờ.',zp:'Chọn cách làm giảm hô hấp của nông sản. =>'},
},7);
