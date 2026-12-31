/* Bài học: Khoa học tự nhiên 8, Bài 30. Khái quát về cơ thể người */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(30,{
  moTa:'Các phần của cơ thể, các hệ cơ quan, vai trò của từng hệ và sự phối hợp giữa chúng.',
  mucTieu:['Kể được các phần của cơ thể người.','Nêu được vai trò chính của từng hệ cơ quan.','Lấy được ví dụ về sự phối hợp của các hệ cơ quan.'],
  lyThuyet:[
    {t:'Các phần của cơ thể',
     h:'<p>Cơ thể gồm <b>đầu, cổ, thân, hai tay, hai chân</b>. Bên ngoài là da, dưới da là mỡ, cơ và xương. <b>Cơ hoành</b> chia thân thành hai khoang:</p>'+y([['Khoang ngực','tim, phổi'],['Khoang bụng','dạ dày, ruột, gan, tuỵ, thận, bóng đái, cơ quan sinh sản']]),
     hoi:{q:'Cơ quan nằm trong khoang ngực là',o:['gan','dạ dày','phổi','thận'],d:2,g:'Tim và phổi nằm trên cơ hoành.'}},
    {t:'Các hệ cơ quan',
     h:bang(['Hệ','Vai trò chính'],[['Vận động','nâng đỡ, tạo hình, giúp cơ thể di chuyển'],['Tuần hoàn','vận chuyển chất dinh dưỡng, oxygen, hormone, chất thải'],['Hô hấp','lấy O2, thải CO2'],['Tiêu hoá','biến thức ăn thành chất dinh dưỡng, thải phân'],['Bài tiết','lọc và thải chất độc, chất thừa'],['Thần kinh','thu nhận, xử lí thông tin, điều khiển cơ thể'],['Các giác quan','nhận biết sự vật'],['Nội tiết','điều hoà hoạt động bằng hormone'],['Sinh dục','duy trì nòi giống']]),
     hoi:{q:'Hệ nào vận chuyển oxygen đến các tế bào?',o:['Hệ tuần hoàn','Hệ hô hấp','Hệ tiêu hoá','Hệ bài tiết'],d:0,g:'Phổi lấy oxygen, còn máu mang oxygen đi khắp cơ thể.'}},
    {t:'Các hệ cơ quan phối hợp với nhau',
     h:'<p>Các hệ hoạt động <b>thống nhất</b> dưới sự điều khiển của hệ thần kinh và hệ nội tiết. Khi chạy: cơ cần nhiều năng lượng nên tim đập nhanh, thở gấp, toát mồ hôi.</p>',
     saiHay:'Coi tuyến giáp, tuyến yên thuộc hệ thần kinh. Chúng thuộc hệ nội tiết.',
     hoi:{q:'Khi chạy, tim đập nhanh hơn để',o:['làm mát cơ thể','nghỉ ngơi','tiêu hoá thức ăn','đưa nhiều oxygen, chất dinh dưỡng đến cơ'],d:3,g:'Cơ đang làm việc cần nhiều năng lượng.'}},
  ],
  nhoNhanh:[['Cơ hoành','Ngăn khoang ngực và khoang bụng'],['Khoang ngực','Tim, phổi'],['Tuần hoàn','Vận chuyển'],['Bài tiết','Thải chất độc, chất thừa'],['Điều khiển chung','Hệ thần kinh và hệ nội tiết']],
  dang:[
    {t:'Vai trò và sự phối hợp của các hệ cơ quan',ids:['kq','hq','zc','zd'],
     nhan:'Cho tên hệ, hỏi vai trò, hoặc cho hoạt động, hỏi hệ nào tham gia.',
     cach:['Gắn mỗi hệ với một động từ: vận chuyển, trao đổi khí, tiêu hoá, thải, điều khiển.','Hoạt động nào cũng cần nhiều hệ phối hợp.'],
     vd:{de:'Hệ cơ quan nào thải khí CO2 ra ngoài?',giai:['CO2 theo máu về phổi rồi thở ra.','Hệ hô hấp.']},
     sai:'Nhầm hệ tiêu hoá là hệ bài tiết vì có thải phân.'},
    {t:'Vị trí các cơ quan',ids:['ph','zp'],
     nhan:'Hỏi cơ quan nằm ở khoang nào.',
     cach:['Trên cơ hoành: tim, phổi.','Dưới cơ hoành: các cơ quan còn lại trong bụng.'],
     vd:{de:'Gan nằm ở đâu?',giai:['Dưới cơ hoành: khoang bụng.']},
     sai:'Xếp dạ dày vào khoang ngực.'},
  ],
  giai:{zp:'Bỏ tim và phổi ra khỏi danh sách. =>'},
},8);
