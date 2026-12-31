/* Bài học: Khoa học tự nhiên 9, Bài 49. Khái niệm tiến hoá và các hình thức chọn lọc */
const {bai,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(49,{
  moTa:'Khái niệm tiến hoá, chọn lọc nhân tạo, chọn lọc tự nhiên và vai trò hình thành đặc điểm thích nghi.',
  mucTieu:['Nêu được khái niệm tiến hoá.','Phân biệt được chọn lọc nhân tạo và chọn lọc tự nhiên.','Giải thích được sự hình thành đặc điểm thích nghi.'],
  lyThuyet:[
    {t:'Tiến hoá và chọn lọc nhân tạo',
     h:'<p><b>Tiến hoá sinh học</b> là quá trình thay đổi các đặc tính di truyền của quần thể sinh vật qua các thế hệ.</p><p><b>Chọn lọc nhân tạo:</b> con người giữ lại, nhân giống các cá thể mang đặc điểm mong muốn, loại bỏ cá thể không phù hợp. Từ mù tạc hoang dại, con người tạo ra bắp cải, súp lơ, su hào…</p>',
     hoi:{q:'Bắp cải, súp lơ, su hào được tạo ra nhờ',o:['chọn lọc nhân tạo','chọn lọc tự nhiên','động đất','di cư'],d:0,g:'Con người chọn theo các bộ phận khác nhau: lá, hoa, thân.'}},
    {t:'Chọn lọc tự nhiên',
     h:'<p>Trong quần thể luôn có biến dị di truyền. Cá thể mang biến dị <b>thích nghi</b> sống sót và sinh sản nhiều hơn, nên đặc điểm đó phổ biến dần.</p><p>Ví dụ: ở vùng nhiều bụi than, bướm bạch dương màu đen khó bị chim phát hiện nên tăng dần.</p>',
     saiHay:'Nói “sâu tự biến đổi để chống thuốc”. Thật ra trong quần thể <b>đã có sẵn</b> vài cá thể mang gene kháng thuốc, thuốc chỉ giữ chúng lại.',
     hoi:{q:'Sâu kháng thuốc tăng lên vì',o:['thuốc tạo ra sâu khoẻ','sâu tập chống thuốc','sâu kháng thuốc sống sót, sinh sản nhiều hơn','thuốc hết hạn'],d:2,g:'Gene kháng thuốc có sẵn được truyền cho đời sau.'}},
    {t:'So sánh hai hình thức',
     h:bang(['','Chọn lọc nhân tạo','Chọn lọc tự nhiên'],[['Tác nhân','con người','môi trường sống'],['Tiêu chí','lợi ích của con người','khả năng sống sót, sinh sản'],['Kết quả','giống vật nuôi, cây trồng','quần thể thích nghi'],['Tốc độ','nhanh hơn','thường chậm']]),
     hoi:{q:'Điểm giống nhau của hai hình thức chọn lọc là',o:['đều do con người','đều phục vụ con người','đều tạo giống cây trồng','đều dựa trên biến dị di truyền'],d:3,g:'Không có biến dị thì không có gì để chọn.'}},
  ],
  nhoNhanh:[['Tiến hoá','Thay đổi đặc tính di truyền của quần thể'],['Chọn lọc nhân tạo','Do con người'],['Chọn lọc tự nhiên','Do môi trường'],['Nguyên liệu','Biến dị di truyền'],['Kháng thuốc','Gene có sẵn, được giữ lại']],
  dang:[
    {t:'Phân biệt hai hình thức chọn lọc',ids:['cl','nt','bm','zk','zc','zd'],
     nhan:'Cho ví dụ, hỏi đó là chọn lọc nào, giải thích hiện tượng kháng thuốc.',
     cach:['Ai quyết định cá thể được giữ lại: con người hay môi trường?','Giải thích theo ba bước: có sẵn biến dị, cá thể thích nghi sống sót, truyền cho đời sau.'],
     vd:{de:'Vì sao phải uống kháng sinh đủ liều?',giai:['Dừng sớm thì vi khuẩn kháng thuốc còn sống sót.','Chúng sinh sản, làm bệnh khó chữa hơn.']},
     sai:'Giải thích đặc điểm thích nghi bằng “ý muốn” của sinh vật.'},
  ],
},9);
