/* Bài học: Khoa học tự nhiên 6, Bài 50. Năng lượng tái tạo */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(50,{
  moTa:'Nguồn năng lượng tái tạo và không tái tạo, ưu nhược điểm, sử dụng ở địa phương và bài tính điện năng.',
  mucTieu:['Phân loại được nguồn năng lượng.','Nêu được ưu, nhược điểm của năng lượng tái tạo.','Tính được điện năng từ pin mặt trời, lượng than tiết kiệm.'],
  lyThuyet:[
    {t:'Tái tạo và không tái tạo',
     h:bang(['Tái tạo','Không tái tạo'],[['Có sẵn, <b>liên tục được bổ sung</b>','Hình thành hàng triệu năm, <b>dùng hết là hết</b>'],['Mặt trời, gió, nước chảy, sóng, địa nhiệt, sinh khối','Than đá, dầu mỏ, khí tự nhiên']]),
     hoi:{q:'Nguồn nào không tái tạo?',o:['Dầu mỏ','Gió','Sóng biển','Địa nhiệt'],d:0,g:'Dầu mỏ hình thành trong hàng triệu năm.'}},
    {t:'Ưu và nhược điểm',
     h:bang(['Nguồn','Ưu điểm','Nhược điểm'],[['Mặt trời','không cạn, sạch','ban đêm, trời mưa không có'],['Gió','sạch','phụ thuộc gió'],['Thuỷ điện','rẻ, ổn định','cần hồ lớn, ảnh hưởng rừng'],['Địa nhiệt','ổn định','chỉ có ở vài nơi'],['Sinh khối (biogas, rơm)','tận dụng chất thải','khi đốt vẫn có khói']]),
     saiHay:'Nghĩ biogas là năng lượng hoá thạch. Biogas làm từ chất thải nên là sinh khối, tái tạo được.',
     hoi:{q:'Nhược điểm của điện mặt trời là',o:['sẽ cạn kiệt','gây khói bụi','phụ thuộc thời tiết','tốn than'],d:2,g:'Không có nắng thì không phát điện.'}},
    {t:'Chọn nguồn phù hợp',
     h:y([['Nắng quanh năm','điện mặt trời'],['Ven biển nhiều gió','điện gió'],['Sông suối dốc','thuỷ điện'],['Suối nước nóng','địa nhiệt']]),
     hoi:{q:'Vùng ven biển gió mạnh quanh năm nên làm',o:['điện than','điện gió','địa nhiệt','điện khí'],d:1,g:'Tận dụng nguồn có sẵn tại chỗ.'}},
  ],
  nhoNhanh:[['Tái tạo','Mặt trời, gió, nước, địa nhiệt, sinh khối'],['Không tái tạo','Than, dầu mỏ, khí tự nhiên'],['Nguồn lớn nhất','Mặt Trời'],['Ưu điểm','Không cạn, ít ô nhiễm'],['Điện mặt trời','Phụ thuộc thời tiết'],['Biogas','Năng lượng sinh khối']],
  dang:[
    {t:'Phân loại, ưu nhược điểm',ids:['tt','ud','kn','kt','goc','dia','bio','uu','nh','pl','nm','vt','dem','dem0','dem1','dem2','d1','d2'],
     nhan:'Cho dãy nguồn năng lượng hoặc nhà máy điện, hỏi loại nào.',
     cach:['Hỏi: dùng rồi có được bổ sung nhanh không?','Than, dầu, khí tự nhiên là ba nguồn không tái tạo.'],
     vd:{de:'Nhà máy nhiệt điện khí dùng nguồn nào?',giai:['Đốt khí tự nhiên.','Không tái tạo.']},
     sai:'Cho địa nhiệt là không tái tạo vì lấy từ lòng đất.'},
    {t:'Tính điện năng và nhiên liệu',ids:['ty','pin','tl','than'],
     nhan:'Cho phần trăm, số tấm pin, lượng than ứng với điện năng.',
     cach:['Cộng phần trăm các nguồn tái tạo.','Nhân số tấm với điện năng mỗi tấm.','Than: tính số lần rồi nhân.'],
     vd:{de:'8 tấm pin, mỗi tấm 1,2 kWh mỗi ngày. Một ngày được bao nhiêu?',giai:['8 · 1,2','= 9,6 kWh.']},
     sai:'Quên nhân với số ngày trong tháng.'},
  ],
  giai:{ty:'Cộng tỉ lệ của thuỷ điện, điện mặt trời và điện gió.',pin:'Nhân số tấm với điện năng mỗi tấm.',tl:'Tính lượng điện lấy từ lưới mỗi ngày rồi nhân số ngày.',than:'Tính xem điện năng gấp mấy lần rồi nhân lượng than.',dem:'Loại than đá, dầu mỏ, khí tự nhiên. =>',dem0:'Tìm nhà máy đốt than, dầu, khí. =>'},
},6);
