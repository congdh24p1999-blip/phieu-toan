/* Bài học: Khoa học tự nhiên 9, Bài 16. Vòng năng lượng trên Trái Đất. Năng lượng hoá thạch */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(16,{
  moTa:'Vòng năng lượng trên Trái Đất, nguồn gốc năng lượng của các vật và ưu, nhược điểm của năng lượng hoá thạch.',
  mucTieu:['Mô tả được vòng năng lượng trên Trái Đất.','Nêu được ưu điểm, nhược điểm của năng lượng hoá thạch.','Giải thích được vì sao cần hạn chế dùng nhiên liệu hoá thạch.'],
  lyThuyet:[
    {t:'Vòng năng lượng trên Trái Đất',
     h:'<p>Năng lượng trên Trái Đất chủ yếu đến từ <b>Mặt Trời</b>. Cây quang hợp chuyển năng lượng ánh sáng thành hoá năng; động vật, con người lấy hoá năng từ thức ăn. Mặt Trời làm nước bay hơi, thành mây, mưa, sông; làm không khí nóng lạnh khác nhau tạo ra gió. Cuối cùng năng lượng toả ra môi trường dưới dạng nhiệt.</p>',
     hoi:{q:'Năng lượng của gió có nguồn gốc từ',o:['lõi Trái Đất','Mặt Trăng','Mặt Trời','than đá'],d:2,g:'Mặt Trời làm các vùng không khí nóng lên khác nhau nên sinh ra gió.'}},
    {t:'Năng lượng hoá thạch',
     h:'<p>Than mỏ, dầu mỏ, khí thiên nhiên hình thành từ xác sinh vật bị chôn vùi hàng triệu năm. Năng lượng của chúng cũng bắt nguồn từ Mặt Trời.</p>'+y([['Ưu điểm','toả nhiều nhiệt, dễ vận chuyển, lưu trữ, có sẵn công nghệ khai thác'],['Nhược điểm','trữ lượng có hạn, không kịp tái tạo; đốt sinh ra khí CO₂, SO₂, NO₂, bụi']]),
     hoi:{q:'Vì sao than đá được coi là năng lượng không tái tạo?',o:['Cần hàng triệu năm mới hình thành','Không cháy hết','Có màu đen','Chỉ có ở nước ngoài'],d:0,g:'Tốc độ khai thác nhanh hơn rất nhiều tốc độ hình thành.'}},
    {t:'Tác động tới môi trường và giá cả',
     h:y([['CO₂','tăng hiệu ứng nhà kính, Trái Đất nóng lên'],['SO₂, NO₂','gây mưa acid'],['CO','rất độc, sinh ra khi cháy thiếu oxygen']])+'<p>Mỏ dễ khai thác cạn dần, phải khoan sâu hơn nên chi phí tăng, giá nhiên liệu tăng theo.</p>',
     saiHay:'Cho rằng CO₂ gây mưa acid là chính. Nguyên nhân chính là SO₂ và NO₂.',
     hoi:{q:'Khí nào là nguyên nhân chính làm tăng hiệu ứng nhà kính?',o:['Oxygen','Nitrogen','Hydrogen','Carbon dioxide'],d:3,g:'CO₂ giữ nhiệt, làm Trái Đất nóng lên.'}},
  ],
  nhoNhanh:[['Nguồn năng lượng chính','Mặt Trời'],['Nhiên liệu hoá thạch','Than mỏ, dầu mỏ, khí thiên nhiên'],['Hiệu ứng nhà kính','CO₂'],['Mưa acid','SO₂, NO₂'],['Nhiệt điện','Hoá năng, nhiệt năng, cơ năng, điện năng']],
  dang:[
    {t:'Vòng năng lượng, ưu và nhược điểm',ids:['vong','ht','khi','uu','gia','dien','mua','mt','d1','d2','dem'],
     nhan:'Hỏi nguồn gốc năng lượng, khí thải gây hại, lí do giá nhiên liệu tăng.',
     cach:['Truy ngược chuỗi năng lượng: hầu hết về tới Mặt Trời.','Ghép đúng khí với tác hại: CO₂ – nóng lên; SO₂, NO₂ – mưa acid; CO – ngộ độc.'],
     vd:{de:'Chỉ ra nguồn gốc năng lượng khi em chạy bộ.',giai:['Cơ năng của em lấy từ hoá năng của thức ăn.','Thức ăn từ cây xanh, cây lấy năng lượng ánh sáng mặt trời.']},
     sai:'Nói nhiên liệu hoá thạch “không liên quan” tới Mặt Trời.'},
    {t:'Tính nhiệt lượng, lượng khí thải',ids:['Q','co2'],
     nhan:'Cho nhiệt lượng toả ra của 1 kg nhiên liệu, hoặc lượng CO₂ ứng với 1 kWh.',
     cach:['Nhiệt lượng = nhiệt toả ra của 1 kg · khối lượng.','Lượng CO₂ giảm = số kWh tiết kiệm · lượng CO₂ mỗi kWh.'],
     vd:{de:'1 kg dầu hoả toả 46 MJ. Cần đốt bao nhiêu để có 92 MJ?',giai:['92 : 46 = 2 kg.']},
     sai:'Quên đổi oát ra kilôoát khi tính số kWh.'},
  ],
  giai:{Q:'Nhân nhiệt lượng toả ra của 1 kg với khối lượng.',co2:'Tính phần công suất giảm được, đổi ra kW rồi nhân số giờ.'},
},9);
