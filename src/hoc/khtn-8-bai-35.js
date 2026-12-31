/* Bài học: Khoa học tự nhiên 8, Bài 35. Hệ bài tiết ở người */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(35,{
  moTa:'Chức năng bài tiết, cấu tạo thận và hệ bài tiết nước tiểu, bệnh thường gặp và cách phòng tránh.',
  mucTieu:['Nêu được các cơ quan bài tiết và sản phẩm.','Kể được các bộ phận của hệ bài tiết nước tiểu.','Nêu được thói quen bảo vệ thận.'],
  lyThuyet:[
    {t:'Bài tiết và các cơ quan bài tiết',
     h:'<p>Bài tiết là lọc và thải ra ngoài các <b>chất độc, chất thừa do tế bào tạo ra</b>.</p>'+y([['Phổi','carbon dioxide'],['Da','mồ hôi'],['Thận','nước tiểu (90% sản phẩm bài tiết hoà tan trong máu, trừ CO2)']]),
     saiHay:'Coi thải phân là bài tiết. Phân chủ yếu là thức ăn chưa tiêu hoá, thuộc hệ tiêu hoá.',
     hoi:{q:'Sản phẩm bài tiết chủ yếu của phổi là',o:['mồ hôi','nước tiểu','carbon dioxide','phân'],d:2,g:'CO2 được thải ra khi thở.'}},
    {t:'Hệ bài tiết nước tiểu',
     h:'<p>Gồm <b>hai quả thận, ống dẫn nước tiểu, bóng đái, ống đái</b>. Thận có phần vỏ, phần tuỷ và bể thận. Mỗi quả thận có khoảng <b>1 triệu đơn vị chức năng</b>, mỗi đơn vị gồm cầu thận và ống thận.</p>'+giua('thận → ống dẫn nước tiểu → bóng đái → ống đái')+'<p>Cầu thận lọc máu tạo nước tiểu đầu; ống thận hấp thụ lại chất cần thiết, tạo nước tiểu chính thức.</p>',
     hoi:{q:'Nơi chứa nước tiểu trước khi thải ra ngoài là',o:['bóng đái','cầu thận','ống thận','bể thận'],d:0,g:'Bóng đái dãn ra để chứa nước tiểu.'}},
    {t:'Bệnh và cách phòng',
     h:'<ul><li><b>Sỏi thận:</b> do chất khoáng kết tinh, dễ gặp khi uống ít nước, nhịn tiểu.</li><li><b>Viêm cầu thận</b>, <b>suy thận:</b> thận lọc máu kém; suy thận nặng phải chạy thận nhân tạo hoặc ghép thận.</li><li>Phòng bệnh: uống đủ nước, ăn nhạt, không nhịn tiểu, không tự ý dùng thuốc.</li></ul>',
     hoi:{q:'Thói quen tốt cho thận là',o:['ăn thật mặn','nhịn tiểu','uống ít nước','uống đủ nước'],d:3,g:'Đủ nước giúp hoà tan, thải chất thừa.'}},
  ],
  nhoNhanh:[['Phổi, da, thận','CO2, mồ hôi, nước tiểu'],['Đơn vị chức năng của thận','Cầu thận và ống thận'],['Cầu thận','Lọc máu'],['Ống thận','Hấp thụ lại chất cần thiết'],['Phòng sỏi thận','Uống đủ nước, không nhịn tiểu']],
  dang:[
    {t:'Cơ quan bài tiết, cấu tạo thận',ids:['bt','zg','ud','lm','zd'],
     nhan:'Hỏi chức năng từng bộ phận, sản phẩm bài tiết, lượng máu qua thận.',
     cach:['Đi theo đường của nước tiểu: thận, ống dẫn, bóng đái, ống đái.','Bài tính: đổi giờ ra phút.'],
     vd:{de:'Mỗi phút 1 L máu qua hai thận. Trong 2 giờ có bao nhiêu lít?',giai:['2 giờ = 120 phút.','120 L.']},
     sai:'Nhầm ống dẫn nước tiểu (thận tới bóng đái) với ống đái (bóng đái ra ngoài).'},
    {t:'Bảo vệ hệ bài tiết',ids:['zp'],
     nhan:'Cho danh sách thói quen, hỏi có bao nhiêu thói quen tốt.',
     cach:['Tốt: đủ nước, ăn nhạt, tiểu đúng lúc, giữ vệ sinh.','Xấu: mặn, ngọt nhiều, nhịn tiểu.'],
     vd:{de:'Uống nước ngọt thay nước lọc có tốt cho thận không?',giai:['Nhiều đường, phẩm màu làm thận làm việc nhiều hơn.','Không tốt.']},
     sai:'Nghĩ uống bất kì loại nước nào cũng như nhau.'},
  ],
  giai:{lm:'Đổi giờ ra phút trước.',zp:'Chọn các thói quen có lợi cho thận. =>'},
},8);
