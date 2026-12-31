/* Bài học: Khoa học tự nhiên 7, Bài 24. Thực hành: Chứng minh quang hợp ở cây xanh */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(24,{
  moTa:'Hai thí nghiệm: tinh bột tạo thành trong quang hợp và quang hợp giải phóng oxygen; mục đích từng bước.',
  mucTieu:['Nêu được các bước của hai thí nghiệm.','Giải thích được mục đích từng thao tác.','Rút ra được kết luận từ kết quả.'],
  lyThuyet:[
    {t:'Thí nghiệm tạo tinh bột',
     h:'<ol><li>Để chậu cây trong bóng tối khoảng 2 ngày để lá <b>dùng hết tinh bột</b> cũ.</li><li>Bịt một phần lá bằng băng giấy đen, đem ra chỗ sáng 4 đến 6 giờ.</li><li>Ngắt lá, bỏ băng giấy, đun sôi trong nước để làm chết tế bào.</li><li>Đun cách thuỷ trong cồn để <b>tẩy diệp lục</b>, rồi rửa bằng nước ấm.</li><li>Nhúng vào dung dịch <b>iodine</b>.</li></ol><p>Kết quả: phần được chiếu sáng có màu <b>xanh tím</b>, phần bị bịt thì không.</p>',
     hoi:{q:'Dung dịch iodine dùng để nhận biết',o:['oxygen','tinh bột','diệp lục','nước'],d:1,g:'Tinh bột gặp iodine có màu xanh tím.'}},
    {t:'Thí nghiệm giải phóng oxygen',
     h:'<p>Úp ống nghiệm đầy nước lên rong đuôi chó trong hai cốc nước. Cốc A để trong tối, cốc B để ngoài sáng khoảng 6 giờ.</p><ul><li>Cốc B có bọt khí, khí đọng ở đáy ống nghiệm.</li><li>Đưa que đóm còn tàn đỏ vào ống B thì que <b>bùng cháy</b>: khí đó là oxygen.</li><li>Cốc A không có khí như vậy.</li></ul>',
     hoi:{q:'Que đóm còn tàn đỏ bùng cháy chứng tỏ khí thu được là',o:['nitrogen','carbon dioxide','hơi nước','oxygen'],d:3,g:'Oxygen duy trì sự cháy.'}},
    {t:'Đối chứng và an toàn',
     h:'<p>Mỗi thí nghiệm có phần <b>đối chứng</b> chỉ khác một điều kiện là ánh sáng: phần lá bị bịt, cốc để trong tối. Nhờ vậy mới kết luận được cần ánh sáng.</p><p>Cồn dễ cháy nên phải đun <b>cách thuỷ</b>, không đun trực tiếp trên lửa.</p>',
     saiHay:'Bỏ bước để cây trong tối. Khi đó cả lá còn tinh bột cũ và chỗ nào cũng chuyển xanh tím.',
     hoi:{q:'Để cây trong tối trước thí nghiệm nhằm',o:['lá hết tinh bột có sẵn','lá xanh đậm hơn','cây hút nhiều nước','lá có thêm diệp lục'],d:0,g:'Không quang hợp, cây dùng hết tinh bột đã dự trữ.'}},
  ],
  nhoNhanh:[['Để trong tối','Dùng hết tinh bột cũ'],['Băng giấy đen','Che ánh sáng một phần lá'],['Đun trong cồn','Tẩy diệp lục'],['Iodine','Tinh bột thành màu xanh tím'],['Tàn đóm bùng cháy','Khí oxygen'],['Đun cồn','Phải đun cách thuỷ']],
  dang:[
    {t:'Các bước và kết quả hai thí nghiệm',ids:['tn','zg','zk','zd'],
     nhan:'Hỏi mục đích của một thao tác, hiện tượng quan sát được, kết luận.',
     cach:['Đặt câu hỏi: bỏ bước này thì sai ở đâu?','So phần thí nghiệm với phần đối chứng, tìm điều kiện khác nhau.'],
     vd:{de:'Nếu quên tẩy diệp lục rồi nhỏ iodine thì sao?',giai:['Màu xanh của diệp lục che mất màu xanh tím.','Khó quan sát kết quả.']},
     sai:'Kết luận phần lá bị bịt có màu xanh tím. Phần đó không tạo tinh bột.'},
  ],
  giai:{},
},7);
