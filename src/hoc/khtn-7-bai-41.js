/* Bài học: Khoa học tự nhiên 7, Bài 41. Một số yếu tố ảnh hưởng và điều hoà, điều khiển sinh sản ở sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(41,{
  moTa:'Yếu tố ảnh hưởng đến sinh sản và cách điều khiển sinh sản ở cây trồng, vật nuôi.',
  mucTieu:['Nêu được các yếu tố ảnh hưởng đến sinh sản.','Nêu được một số cách điều khiển sinh sản.','Giải thích được mục đích từng biện pháp.'],
  lyThuyet:[
    {t:'Các yếu tố ảnh hưởng',
     h:y([['Bên trong','đặc điểm loài, tuổi, hormone'],['Ánh sáng','gà được chiếu sáng thêm đẻ nhiều trứng hơn; có cây chỉ ra hoa khi ngày dài hoặc ngày ngắn'],['Nhiệt độ','cá chép chỉ đẻ khi nước trên 15 °C'],['Gió, côn trùng','giúp cây thụ phấn'],['Dinh dưỡng, độ ẩm','thiếu thì ít hoa, ít quả, giảm số con']]),
     hoi:{q:'Người ta thắp đèn thêm giờ ở trại gà đẻ để',o:['gà ngủ sâu hơn','diệt vi khuẩn','gà ăn ít đi','gà đẻ nhiều trứng hơn'],d:3,g:'Ánh sáng kích thích gà đẻ trứng.'}},
    {t:'Điều khiển sinh sản ở thực vật',
     h:'<ul><li>Dùng hormone để cây ra hoa sớm, tạo quả không hạt.</li><li>Thụ phấn nhân tạo hoặc nuôi ong trong vườn để tăng số quả.</li><li>Điều chỉnh ánh sáng: thắp đèn cho thanh long ra hoa trái vụ.</li></ul>',
     hoi:{q:'Nuôi ong trong vườn cây ăn quả giúp',o:['cây to thân','tăng hiệu quả thụ phấn','diệt cỏ','giữ ẩm cho đất'],d:1,g:'Ong mang hạt phấn từ hoa này sang hoa khác.'}},
    {t:'Điều khiển sinh sản ở động vật',
     h:'<ul><li><b>Điều khiển số con:</b> dùng hormone, thụ tinh nhân tạo.</li><li><b>Điều khiển giới tính:</b> tách tinh trùng rồi thụ tinh nhân tạo. Nuôi lấy sữa, lấy trứng cần nhiều con cái; nuôi lấy thịt, lấy nhung hươu cần nhiều con đực.</li></ul>',
     saiHay:'Dùng hormone tuỳ ý. Phải đúng loại, đúng liều và theo hướng dẫn.',
     hoi:{q:'Đàn bò nuôi lấy sữa cần tăng tỉ lệ',o:['bò cái','bò đực','bê đực','bò già'],d:0,g:'Chỉ bò cái mới cho sữa.'}},
  ],
  nhoNhanh:[['Yếu tố bên ngoài','Ánh sáng, nhiệt độ, gió, dinh dưỡng'],['Yếu tố bên trong','Hormone, tuổi, loài'],['Thắp đèn cho gà','Đẻ nhiều trứng hơn'],['Nuôi ong','Tăng thụ phấn'],['Lấy sữa, trứng','Cần nhiều con cái'],['Thụ tinh nhân tạo','Tăng số con, chọn được giống tốt']],
  dang:[
    {t:'Yếu tố ảnh hưởng và biện pháp điều khiển',ids:['dk','ud','zg','zk','zd'],
     nhan:'Cho biện pháp hỏi mục đích, hoặc cho mục đích hỏi biện pháp.',
     cach:['Hỏi: muốn tăng số con, số quả hay muốn chọn giới tính?','Tìm biện pháp tác động đúng mục tiêu đó.'],
     vd:{de:'Vì sao phải thụ phấn bổ sung cho cây ngô, bầu, bí?',giai:['Thời tiết xấu hoặc ít ong làm nhiều hoa không được thụ phấn.','Thụ phấn thêm bằng tay thì đậu nhiều quả hơn.']},
     sai:'Nghĩ rằng nhiều con đực thì đàn gà cho nhiều trứng.'},
  ],
  giai:{},
},7);
