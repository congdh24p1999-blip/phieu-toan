/* Bài học: Khoa học tự nhiên 9, Bài 50. Cơ chế tiến hoá */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(50,{
  sim:'sinh-chonloc',
  moTa:'Quan điểm của Lamarck, Darwin và thuyết tiến hoá tổng hợp hiện đại; các nhân tố tiến hoá.',
  mucTieu:['So sánh được quan điểm Lamarck và Darwin.','Kể được các nhân tố tiến hoá, nhận ra qua ví dụ.','Phân biệt được tiến hoá nhỏ và tiến hoá lớn.'],
  lyThuyet:[
    {t:'Lamarck và Darwin',
     h:bang(['','Lamarck','Darwin'],[['Nguyên nhân','môi trường thay đổi, sinh vật tự biến đổi theo','chọn lọc tự nhiên trên biến dị cá thể'],['Hươu cao cổ','vươn cổ nhiều nên cổ dài ra, truyền cho con','con cổ dài ăn được lá cao, sống sót nhiều hơn']])+'<p>Darwin viết “Nguồn gốc các loài”, cho rằng các loài có <b>chung nguồn gốc</b>. Đặc điểm có được do tập luyện không truyền cho con, nên cách giải thích của Lamarck không đúng.</p>',
     hoi:{q:'Người cho rằng chọn lọc tự nhiên là động lực của tiến hoá là',o:['Lamarck','Mendel','Morgan','Darwin'],d:3,g:'Darwin nêu trong “Nguồn gốc các loài”.'}},
    {t:'Thuyết tiến hoá tổng hợp hiện đại',
     h:'<p>Đơn vị tiến hoá là <b>quần thể</b>. Tiến hoá nhỏ làm thay đổi tần số allele, thành phần kiểu gene của quần thể, kết quả là hình thành loài mới. Tiến hoá lớn hình thành các đơn vị trên loài.</p>',
     saiHay:'Nói “một cá thể tiến hoá”. Cá thể không tiến hoá, quần thể mới tiến hoá.',
     hoi:{q:'Đơn vị của tiến hoá là',o:['cá thể','quần thể','tế bào','hệ sinh thái'],d:1,g:'Tần số allele là đặc trưng của quần thể.'}},
    {t:'Các nhân tố tiến hoá',
     h:y([['Đột biến','tạo allele mới'],['Di – nhập gene','cá thể, phấn hoa, hạt giống đi từ quần thể này sang quần thể khác'],['Chọn lọc tự nhiên','tăng allele thích nghi, là nhân tố định hướng'],['Yếu tố ngẫu nhiên','thiên tai, dịch bệnh làm đổi tần số allele đột ngột'],['Giao phối không ngẫu nhiên','thay đổi thành phần kiểu gene, thường tăng kiểu gene đồng hợp']]),
     hoi:{q:'Lũ lớn làm chết phần lớn cá thể bất kể đặc điểm là ví dụ về',o:['đột biến','di – nhập gene','yếu tố ngẫu nhiên','giao phối không ngẫu nhiên'],d:2,g:'Sống sót do may rủi, không do thích nghi.'}},
  ],
  nhoNhanh:[['Darwin','Chọn lọc tự nhiên, chung nguồn gốc'],['Đơn vị tiến hoá','Quần thể'],['Tạo allele mới','Đột biến'],['Định hướng','Chọn lọc tự nhiên'],['Phấn hoa bay sang','Di – nhập gene']],
  dang:[
    {t:'Nhận ra quan điểm, nhân tố tiến hoá',ids:['cc','nt','zg','zc','zv','zd'],
     nhan:'Cho hiện tượng, hỏi nhân tố nào; hỏi quan điểm của Lamarck, Darwin.',
     cach:['Biến đổi cấu trúc gene: đột biến.','Có cá thể, phấn, hạt đi vào hoặc đi ra: di – nhập gene.','Do rủi ro: yếu tố ngẫu nhiên. Do thích nghi: chọn lọc tự nhiên.'],
     vd:{de:'Cây lúa tự thụ phấn qua nhiều thế hệ là nhân tố nào?',giai:['Các cây không giao phấn ngẫu nhiên với nhau.','Giao phối không ngẫu nhiên.']},
     sai:'Coi dịch bệnh, cháy rừng luôn là chọn lọc tự nhiên.'},
  ],
},9);
