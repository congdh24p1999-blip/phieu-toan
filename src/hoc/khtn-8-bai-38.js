/* Bài học: Khoa học tự nhiên 8, Bài 38. Hệ nội tiết ở người */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(38,{
  moTa:'Các tuyến nội tiết, hormone, vai trò và một số bệnh liên quan.',
  mucTieu:['Phân biệt được tuyến nội tiết và tuyến ngoại tiết.','Nêu được chức năng của các tuyến nội tiết chính.','Nêu được cách phòng bệnh bướu cổ, tiểu đường.'],
  lyThuyet:[
    {t:'Tuyến nội tiết và hormone',
     h:y([['Tuyến nội tiết','tiết <b>hormone đi thẳng vào máu</b>: tuyến yên, tuyến giáp, tuyến trên thận…'],['Tuyến ngoại tiết','chất tiết theo ống dẫn: tuyến nước bọt, tuyến mồ hôi']])+'<p>Hormone chỉ cần <b>lượng rất nhỏ</b> đã có tác dụng. Tuyến tuỵ vừa nội tiết (hormone) vừa ngoại tiết (dịch tuỵ).</p>',
     hoi:{q:'Hormone được đưa đi khắp cơ thể nhờ',o:['ống dẫn','máu','dây thần kinh','ống tiêu hoá'],d:1,g:'Tuyến nội tiết không có ống dẫn.'}},
    {t:'Chức năng các tuyến chính',
     h:bang(['Tuyến','Chức năng'],[['Tuyến yên','tiết hormone tăng trưởng, điều khiển nhiều tuyến khác'],['Tuyến giáp','thyroxine: điều hoà trao đổi chất, chuyển hoá năng lượng'],['Tuyến cận giáp','điều hoà calcium trong máu'],['Tuyến tuỵ','insulin làm giảm, glucagon làm tăng glucose máu'],['Tuyến trên thận','điều hoà huyết áp, chống stress'],['Tuyến sinh dục','đặc điểm giới tính, sinh sản'],['Tuyến tùng','điều hoà nhịp thức ngủ']]),
     hoi:{q:'Hormone làm giảm nồng độ glucose trong máu là',o:['glucagon','thyroxine','hormone tăng trưởng','insulin'],d:3,g:'Insulin giúp tế bào lấy glucose và gan dự trữ glycogen.'}},
    {t:'Bệnh nội tiết',
     h:'<ul><li><b>Tiểu đường:</b> thiếu insulin hoặc insulin hoạt động kém. Phòng: bớt đồ ngọt, giữ cân nặng hợp lí, vận động.</li><li><b>Bướu cổ:</b> thiếu iodine, tuyến giáp phình to. Phòng: dùng muối iodine, ăn hải sản.</li><li><b>Khổng lồ, lùn:</b> tuyến yên tiết thừa hoặc thiếu hormone tăng trưởng lúc nhỏ.</li></ul>',
     saiHay:'Cho rằng bướu cổ do thiếu muối ăn. Nguyên nhân là thiếu <b>iodine</b>.',
     hoi:{q:'Bệnh bướu cổ có thể do thiếu',o:['iodine','calcium','insulin','vitamin C'],d:0,g:'Iodine cần để tạo thyroxine.'}},
  ],
  nhoNhanh:[['Tuyến nội tiết','Hormone đi thẳng vào máu'],['Tuyến yên','Tăng trưởng, điều khiển tuyến khác'],['Insulin','Giảm glucose máu'],['Glucagon','Tăng glucose máu'],['Thiếu iodine','Bướu cổ'],['Thiếu insulin','Tiểu đường']],
  dang:[
    {t:'Nhận biết tuyến và chức năng',ids:['nt','tu','zp'],
     nhan:'Hỏi tuyến nào là nội tiết, chức năng từng tuyến.',
     cach:['Có ống dẫn là ngoại tiết: nước bọt, mồ hôi, lệ, vị.','Ghép tuyến với hormone và tác dụng.'],
     vd:{de:'Tuyến mồ hôi có phải tuyến nội tiết không?',giai:['Mồ hôi theo ống dẫn ra bề mặt da.','Đó là tuyến ngoại tiết.']},
     sai:'Xếp tuyến nước bọt vào tuyến nội tiết.'},
    {t:'Bệnh nội tiết và vận dụng',ids:['ud','zc','zd'],
     nhan:'Cho triệu chứng hoặc tình huống, hỏi nguyên nhân, cách phòng.',
     cach:['Xác định hormone nào thừa hoặc thiếu.','Sau bữa ăn glucose tăng thì insulin tăng; lúc đói thì glucagon tăng.'],
     vd:{de:'Đói lâu mà glucose máu vẫn không giảm quá thấp, nhờ hormone nào?',giai:['Glucagon làm gan phân giải glycogen thành glucose.','Glucose máu được bù lại.']},
     sai:'Đảo vai trò của insulin và glucagon.'},
  ],
  giai:{zp:'Bỏ các tuyến có ống dẫn như tuyến nước bọt. =>'},
},8);
