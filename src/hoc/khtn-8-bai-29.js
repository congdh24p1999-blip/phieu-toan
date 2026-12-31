/* Bài học: Khoa học tự nhiên 8, Bài 29. Sự nở vì nhiệt */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(29,{
  sim:'kh-nonhiet',
  moTa:'Sự nở vì nhiệt của chất rắn, chất lỏng, chất khí, băng kép, ứng dụng và tác hại.',
  mucTieu:['So sánh được mức độ nở của chất rắn, lỏng, khí.','Giải thích được khe hở ở đường ray, băng kép.','Tính được độ tăng thể tích, chiều dài đơn giản.'],
  lyThuyet:[
    {t:'Các chất nở vì nhiệt',
     h:'<p>Hầu hết các chất <b>nở ra khi nóng lên, co lại khi lạnh đi</b>. Chất khí nở nhiều nhất, rồi tới chất lỏng, chất rắn nở ít nhất.</p><ul><li>Các chất rắn khác nhau nở khác nhau: nhôm > đồng > sắt.</li><li>Các chất lỏng khác nhau nở khác nhau.</li><li>Các chất <b>khí</b> khác nhau nở gần như <b>giống nhau</b>.</li></ul>',
     hoi:{q:'Chất nào nở vì nhiệt nhiều nhất?',o:['Sắt','Nước','Rượu','Không khí'],d:3,g:'Chất khí nở nhiều hơn chất lỏng, chất rắn.'}},
    {t:'Nước nở đặc biệt',
     h:'<p>Khi tăng từ 0 °C đến 4 °C, nước <b>co lại</b>; trên 4 °C nước mới nở ra. Vì vậy nước ở <b>4 °C</b> có khối lượng riêng lớn nhất và chìm xuống đáy hồ, cá vẫn sống được dưới lớp băng.</p>',
     saiHay:'Cho rằng nước cứ nóng lên là nở. Trong khoảng 0 – 4 °C thì ngược lại.',
     hoi:{q:'Khối lượng riêng của nước lớn nhất ở',o:['0 °C','4 °C','20 °C','100 °C'],d:1,g:'Ở 4 °C thể tích nhỏ nhất.'}},
    {t:'Ứng dụng và tác hại',
     h:'<ul><li>Băng kép: hai thanh kim loại khác nhau gắn chặt. Khi <b>nóng</b>, băng cong về phía kim loại <b>nở ít hơn</b>. Dùng để tự ngắt điện ở bàn là.</li><li>Đường ray, bê tông phải có khe hở; ống dẫn có đoạn uốn cong.</li><li>Không đổ đầy nước khi đun, không bơm lốp quá căng khi trời nóng.</li></ul>',
     hoi:{q:'Khe hở giữa hai thanh ray để',o:['ray có chỗ nở ra khi nóng','tàu chạy êm hơn','tiết kiệm thép','nước mưa thoát'],d:0,g:'Không có khe hở thì ray bị cong khi trời nắng.'}},
  ],
  nhoNhanh:[['Nở nhiều đến ít','Khí, lỏng, rắn'],['Chất khí khác nhau','Nở gần như nhau'],['Nước 0 – 4 °C','Co lại khi nóng lên'],['Băng kép khi nóng','Cong về phía nở ít'],['Nhôm, đồng, sắt','Nhôm nở nhiều nhất'],['Nút lọ bị kẹt','Hơ nóng cổ lọ']],
  dang:[
    {t:'Giải thích hiện tượng, ứng dụng',ids:['n','ud','nut','bong','lop','nuoc','ho','day','ong','eif','bk','bk2','xep','bang','dem','d1','d2'],
     nhan:'Hỏi vì sao, băng kép cong về phía nào, chất nào nở nhiều hơn.',
     cach:['Xác định bộ phận nào nóng lên và nở ra trước.','Băng kép khi nóng: thanh nở nhiều dài hơn nên nằm phía ngoài.'],
     vd:{de:'Băng kép đồng và sắt khi nung nóng cong về phía nào?',giai:['Đồng nở nhiều hơn sắt.','Cong về phía thanh sắt.']},
     sai:'Hơ nóng cả nút và cổ lọ khi nút bị kẹt. Chỉ hơ cổ lọ.'},
    {t:'Tính độ nở',ids:['tang','Vs','ray','can','so','d3'],
     nhan:'Cho độ tăng của 1 000 cm³, 1 lít hoặc 1 m.',
     cach:['Độ tăng tỉ lệ thuận với thể tích (chiều dài) ban đầu.','Độ dài tăng thêm = độ nở của 1 m trên 1 °C · chiều dài · số độ tăng.','Hỏi thể tích sau: cộng thêm thể tích ban đầu.'],
     vd:{de:'1 000 cm³ nhôm nở thêm 3,45 cm³ khi tăng 50 °C. 2 000 cm³ nhôm nở thêm bao nhiêu?',giai:['2 · 3,45 = 6,9 cm³.']},
     sai:'Trả lời độ tăng khi đề hỏi thể tích sau khi nở.'},
  ],
  giai:{tang:'Độ tăng thể tích tỉ lệ thuận với thể tích ban đầu.',Vs:'Tính phần tăng thêm rồi cộng với thể tích ban đầu.',ray:'Nhân độ nở của 1 m với chiều dài và số độ tăng.',can:'Thể tích sau khi nở phải bằng sức chứa của can.',so:'Trừ hai độ tăng cho nhau.'},
},8);
