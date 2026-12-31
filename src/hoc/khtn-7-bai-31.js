/* Bài học: Khoa học tự nhiên 7, Bài 31. Trao đổi nước và chất dinh dưỡng ở động vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(31,{
  moTa:'Con đường của thức ăn và nước trong cơ thể người, hai vòng tuần hoàn và cách giữ gìn hệ tiêu hoá.',
  mucTieu:['Mô tả được đường đi của thức ăn trong ống tiêu hoá.','Phân biệt được vòng tuần hoàn lớn và nhỏ.','Nêu được thói quen ăn uống tốt.'],
  lyThuyet:[
    {t:'Thu nhận và tiêu hoá thức ăn',
     h:'<p>Miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn.</p>'+y([['Miệng','nghiền nhỏ, trộn với nước bọt'],['Dạ dày','co bóp, trộn thức ăn với dịch vị'],['Ruột non','tiêu hoá hoàn toàn và <b>hấp thụ</b> phần lớn chất dinh dưỡng vào máu'],['Ruột già','hấp thụ thêm nước, tạo phân']]),
     saiHay:'Chất dinh dưỡng hấp thụ chủ yếu ở dạ dày. Nơi hấp thụ chính là ruột non.',
     hoi:{q:'Chất dinh dưỡng được hấp thụ vào máu chủ yếu ở',o:['ruột non','dạ dày','thực quản','ruột già'],d:0,g:'Ruột non dài, có rất nhiều lông ruột.'}},
    {t:'Nước vào, nước ra',
     h:'<p>Động vật và người lấy nước qua thức ăn và uống, thải nước qua nước tiểu, mồ hôi, hơi thở và phân. Nhu cầu nước tuỳ loài, cỡ cơ thể, tuổi, thời tiết và mức vận động.</p>',
     hoi:{q:'Khi nào cơ thể cần uống nhiều nước hơn?',o:['Khi ngủ','Khi trời lạnh, ngồi yên','Khi vận động mạnh, trời nóng','Khi vừa uống nước xong'],d:2,g:'Lúc đó cơ thể mất nhiều nước qua mồ hôi.'}},
    {t:'Vận chuyển các chất ở người',
     h:'<p>Máu chảy theo hai vòng tuần hoàn:</p>'+y([['Vòng tuần hoàn phổi (nhỏ)','tim → phổi → tim: nhận oxygen, thải carbon dioxide'],['Vòng tuần hoàn cơ thể (lớn)','tim → các cơ quan → tim: đưa oxygen, chất dinh dưỡng đến tế bào, nhận chất thải và carbon dioxide']])+'<p>Máu giàu oxygen có màu đỏ tươi, nghèo oxygen có màu đỏ thẫm.</p>',
     hoi:{q:'Máu đến phổi để',o:['lấy chất dinh dưỡng','nhận nước tiểu','tạo phân','nhận oxygen, thải carbon dioxide'],d:3,g:'Trao đổi khí diễn ra ở phế nang.'}},
  ],
  nhoNhanh:[['Hấp thụ dinh dưỡng','Chủ yếu ở ruột non'],['Hấp thụ thêm nước','Ruột già'],['Dạ dày','Co bóp, trộn với dịch vị'],['Vòng nhỏ','Tim – phổi – tim'],['Vòng lớn','Tim – cơ quan – tim'],['Nước thải ra','Nước tiểu, mồ hôi, hơi thở, phân']],
  dang:[
    {t:'Tiêu hoá, tuần hoàn, thói quen ăn uống',ids:['dv','ck','vs','zp','th'],
     nhan:'Hỏi chức năng cơ quan, đường đi của máu, thói quen tốt hay xấu.',
     cach:['Đi theo thứ tự ống tiêu hoá.','Vòng tuần hoàn: xem máu đi đến phổi hay đến các cơ quan.'],
     vd:{de:'Máu rời phổi về tim có màu gì?',giai:['Máu vừa nhận oxygen.','Màu đỏ tươi.']},
     sai:'Lẫn ruột non với ruột già.'},
    {t:'Tính lượng máu tim đẩy đi',ids:['tim'],
     nhan:'Cho nhịp tim và thể tích máu mỗi nhịp.',
     cach:['Thể tích một phút = số nhịp · thể tích mỗi nhịp.','Nhân với số phút, đổi mL ra L.'],
     vd:{de:'Tim đập 80 lần/phút, mỗi lần đẩy 70 mL. Một phút đẩy bao nhiêu lít?',giai:['80 · 70 = 5 600 mL = 5,6 L.']},
     sai:'Quên đổi mL ra lít.'},
  ],
  giai:{tim:'Nhân số nhịp với thể tích mỗi nhịp và số phút rồi đổi ra lít.',zp:'Chọn thói quen giúp tiêu hoá tốt, bỏ thói quen gây hại. =>'},
},7);
