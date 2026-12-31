/* Bài học: Khoa học tự nhiên 8, Bài 7. Tốc độ phản ứng và chất xúc tác */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(7,{
  sim:'hoa-tocdo',
  moTa:'Tốc độ phản ứng, các yếu tố làm phản ứng nhanh hay chậm, chất xúc tác và ứng dụng.',
  mucTieu:['Nêu được tốc độ phản ứng là gì.','Giải thích được ảnh hưởng của nhiệt độ, nồng độ, diện tích bề mặt, chất xúc tác.','Vận dụng vào nấu ăn, bảo quản thực phẩm, sản xuất.'],
  lyThuyet:[
    {t:'Tốc độ phản ứng',
     h:'<p>Tốc độ phản ứng cho biết phản ứng xảy ra <b>nhanh hay chậm</b>. So sánh bằng cách đo lượng chất mất đi hoặc tạo thành trong cùng một khoảng thời gian.</p><p>Nhanh: cháy, nổ. Chậm: sắt gỉ, lên men.</p><p>Trên đồ thị thể tích khí theo thời gian, đường nào <b>dốc hơn</b> lúc đầu thì phản ứng nhanh hơn. Đoạn nằm ngang là lúc phản ứng đã dừng.</p>',
     hoi:{q:'Phản ứng nào chậm nhất?',o:['Pháo hoa nổ','Sắt bị gỉ','Cồn cháy','Kẽm tan trong acid'],d:1,g:'Sắt gỉ mất nhiều ngày, nhiều tháng.'}},
    {t:'Bốn yếu tố ảnh hưởng',
     h:y([['Nhiệt độ','tăng thì nhanh hơn. Vì thế thức ăn để tủ lạnh lâu hỏng'],['Nồng độ','tăng thì nhanh hơn'],['Diện tích bề mặt','chất rắn càng nhỏ, càng vụn thì càng nhanh'],['Chất xúc tác','làm nhanh hơn mà không bị mất đi']]),
     saiHay:'Nghĩ rằng đập nhỏ chất rắn thì thu được nhiều khí hơn. Chỉ nhanh hơn, lượng khí cuối cùng vẫn như cũ.',
     hoi:{q:'Để thức ăn trong tủ lạnh lâu hỏng hơn vì',o:['nồng độ oxygen tăng','có chất xúc tác','nhiệt độ thấp, phản ứng chậm lại','diện tích bề mặt giảm'],d:2,g:'Nhiệt độ giảm thì các phản ứng làm hỏng thức ăn chậm đi.'}},
    {t:'Chất xúc tác',
     h:'<p>Chất xúc tác làm tăng tốc độ phản ứng, sau phản ứng <b>khối lượng và tính chất hoá học không đổi</b>. Vd: MnO2 giúp H2O2 phân huỷ nhanh. Trong cơ thể, enzyme là chất xúc tác: amylase trong nước bọt biến tinh bột thành đường.</p>',
     hoi:{q:'Cho 1 g MnO2 làm xúc tác phân huỷ H2O2. Sau phản ứng, lượng MnO2 là',o:['0 g','0,5 g','2 g','1 g'],d:3,g:'Chất xúc tác không bị tiêu hao.'}},
  ],
  nhoNhanh:[['Tăng nhiệt độ','Nhanh hơn'],['Tăng nồng độ','Nhanh hơn'],['Nghiền nhỏ chất rắn','Nhanh hơn'],['Chất xúc tác','Nhanh hơn, không bị mất đi'],['Đồ thị dốc hơn','Phản ứng nhanh hơn'],['Đồ thị nằm ngang','Phản ứng đã dừng']],
  dang:[
    {t:'Yếu tố ảnh hưởng, vận dụng',ids:['td','tang','nhanh','yt','sx','kn','tn1','tt','dem','tnda','tnh2o2','tp','xt'],
     nhan:'Cho tình huống, hỏi yếu tố nào được vận dụng, phản ứng nào nhanh hơn.',
     cach:['Tìm xem hai trường hợp <b>khác nhau ở điểm nào</b>.','Ghép với một trong bốn yếu tố.','Muốn so sánh công bằng thì chỉ đổi một yếu tố, giữ nguyên các yếu tố khác.'],
     vd:{de:'Vì sao thanh củi được chẻ nhỏ thì dễ cháy hơn?',giai:['Củi nhỏ có diện tích tiếp xúc với oxygen lớn hơn.','Yếu tố: diện tích bề mặt.']},
     sai:'Nhầm quạt gió vào bếp là tăng nhiệt độ. Quạt gió là tăng lượng oxygen.'},
    {t:'Tính toán và đọc đồ thị tốc độ',ids:['dt','tb','lan','doc','nhiet','tgian','khoi','zn'],
     nhan:'Cho thể tích khí theo thời gian, hoặc quy luật tăng theo nhiệt độ.',
     cach:['Tốc độ trung bình = lượng khí : thời gian.','Cứ thêm 10 °C thì <b>nhân</b> thêm một lần (tăng 3 lần 10 °C, mỗi lần gấp 2 thì gấp 2 · 2 · 2 = 8).','Tốc độ tăng bao nhiêu lần thì thời gian giảm bấy nhiêu lần.'],
     vd:{de:'Cứ tăng 10 °C tốc độ gấp 2 lần. Từ 30 °C lên 50 °C tốc độ gấp mấy lần?',giai:['Tăng 20 °C là 2 lần 10 °C.','2 · 2 = 4 lần.']},
     sai:'Cộng thay vì nhân: 2 + 2 + 2 = 6 lần.'},
  ],
  giai:{xt:'Chất xúc tác không bị mất đi trong phản ứng.',tang:'Tìm các cách làm tăng nhiệt độ, nồng độ, diện tích bề mặt hoặc thêm chất xúc tác. =>',nhanh:'Phản ứng cháy, nổ là nhanh; gỉ, lên men là chậm. =>',tb:'Chia thể tích khí cho thời gian.',lan:'Cùng lượng chất, thời gian ngắn hơn bao nhiêu lần thì nhanh hơn bấy nhiêu lần.',doc:'Tìm chỗ đồ thị bắt đầu nằm ngang.',nhiet:'Đếm xem nhiệt độ tăng mấy lần 10 °C.',tgian:'Tốc độ tăng bao nhiêu lần thì thời gian giảm bấy nhiêu lần.',khoi:'Tính số khối nhỏ rồi tính tổng diện tích.',zn:'Tính số mol H2, đổi ra mL rồi chia thời gian.'},
},8);
