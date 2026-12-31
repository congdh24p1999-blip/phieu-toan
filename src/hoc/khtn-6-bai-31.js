/* Bài học: Khoa học tự nhiên 6, Bài 31. Thực hành: Quan sát nguyên sinh vật */
const {bai,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(31,{
  moTa:'Cách làm tiêu bản nước ao, quan sát trùng roi, trùng giày và phân biệt chúng.',
  mucTieu:['Nêu được các bước quan sát nguyên sinh vật.','Phân biệt trùng roi và trùng giày.','Xử lí được khi sinh vật bơi quá nhanh, ảnh mờ.'],
  lyThuyet:[
    {t:'Chuẩn bị mẫu',
     h:'<p>Lấy nước ao, nước cống rãnh, hoặc <b>ngâm rơm khô, lá cây trong nước vài ngày</b> để nuôi trùng giày. Dụng cụ: kính hiển vi, lam kính, lamen, ống nhỏ giọt, giấy thấm, sợi bông.</p>',
     hoi:{q:'Cách nuôi trùng giày đơn giản là',o:['ngâm rơm khô trong nước vài ngày','ngâm muối đặc','để đất khô ngoài nắng','đun sôi nước ao'],d:0,g:'Nước rơm có vi khuẩn làm thức ăn cho trùng giày.'}},
    {t:'Các bước quan sát',
     h:'<p>1. Nhỏ một giọt nước mẫu lên lam, thêm vài <b>sợi bông</b>. 2. Đậy lamen, <b>thấm bớt nước</b>. 3. Soi ở vật kính <b>10x</b> để tìm. 4. Chuyển sang <b>40x</b> để xem chi tiết. 5. Vẽ lại.</p>',
     saiHay:'Dùng ngay vật kính 40x. Vùng nhìn rất hẹp nên khó tìm thấy sinh vật.',
     hoi:{q:'Chuyển sang vật kính 40x để',o:['tìm sinh vật nhanh hơn','thấy rõ chi tiết','sinh vật bơi chậm','tiết kiệm điện'],d:1,g:'Phóng đại lớn hơn thì thấy rõ cấu tạo.'}},
    {t:'Phân biệt trùng roi và trùng giày',
     h:bang(['','Trùng roi','Trùng giày'],[['Hình dạng','hình thoi','hình đế giày'],['Di chuyển','roi','lông bơi quanh cơ thể'],['Màu','xanh, có lục lạp','không màu, không quang hợp']]),
     hoi:{q:'Thấy sinh vật màu xanh, hình thoi, có một sợi dài phía trước. Đó là',o:['trùng giày','trùng biến hình','vi khuẩn','trùng roi'],d:3,g:'Màu xanh do lục lạp, sợi dài là roi.'}},
  ],
  nhoNhanh:[['Mẫu','Nước ao, nước ngâm rơm'],['Sợi bông','Cản sinh vật bơi nhanh'],['Vật kính 10x','Tìm sinh vật'],['Vật kính 40x','Xem chi tiết'],['Trùng roi','Hình thoi, màu xanh, có roi'],['Trùng giày','Hình đế giày, lông bơi']],
  dang:[
    {t:'Thao tác thực hành',ids:['th','dc','zg','zc','zd'],
     nhan:'Hỏi dụng cụ, mục đích thao tác, cách khắc phục.',
     cach:['Nhớ thứ tự 10x rồi 40x.','Bơi nhanh: thêm sợi bông. Nước tràn: thấm bớt.'],
     vd:{de:'Quan sát không thấy sinh vật nào, nên làm gì?',giai:['Dịch tiêu bản, tìm lại ở vật kính 10x.','Nếu vẫn không có thì lấy giọt nước khác.']},
     sai:'Lấy nước máy đã khử trùng.'},
    {t:'Đặc điểm trùng roi, trùng giày',ids:['zp'],
     nhan:'Cho các đặc điểm, hỏi có mấy đặc điểm của một loài.',
     cach:['Đọc kĩ đề hỏi loài nào.','Trùng roi: xanh, roi, lục lạp. Trùng giày: đế giày, lông bơi.'],
     vd:{de:'“Có lục lạp, di chuyển bằng lông bơi, màu xanh”: có mấy đặc điểm của trùng roi?',giai:['Lông bơi là của trùng giày.','Có 2 đặc điểm.']},
     sai:'Lẫn roi với lông bơi.'},
  ],
  giai:{zp:'Nhớ lại hình dạng, màu sắc, cách di chuyển của loài đề hỏi. =>'},
},6);
