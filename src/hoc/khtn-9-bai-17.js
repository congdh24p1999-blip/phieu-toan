/* Bài học: Khoa học tự nhiên 9, Bài 17. Một số dạng năng lượng tái tạo */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(17,{
  moTa:'Năng lượng mặt trời, gió, sóng biển, dòng sông, sinh khối; ưu nhược điểm và cách sử dụng hiệu quả năng lượng.',
  mucTieu:['Kể tên được các dạng năng lượng tái tạo.','Nêu được ưu điểm, nhược điểm của từng dạng.','Đề xuất được biện pháp sử dụng hiệu quả năng lượng.'],
  lyThuyet:[
    {t:'Các dạng năng lượng tái tạo',
     h:y([['Mặt trời','pin mặt trời: năng lượng ánh sáng thành điện năng'],['Gió','tua bin gió: động năng của gió thành điện năng'],['Dòng sông','thuỷ điện: thế năng của nước thành động năng rồi thành điện năng'],['Sóng biển, thuỷ triều','làm quay tua bin phát điện'],['Sinh khối','củi, rơm, khí biogas từ chất thải chăn nuôi']])+'<p>Đây là các nguồn có sẵn trong tự nhiên, được bổ sung liên tục.</p>',
     hoi:{q:'Nguồn nào không phải năng lượng tái tạo?',o:['Gió','Khí thiên nhiên','Sóng biển','Ánh sáng mặt trời'],d:1,g:'Khí thiên nhiên là nhiên liệu hoá thạch.'}},
    {t:'Ưu điểm và nhược điểm',
     h:'<p><b>Ưu điểm chung:</b> hầu như không cạn, ít phát thải khi vận hành.</p>'+y([['Điện mặt trời','không phát điện ban đêm, giảm khi nhiều mây; phải xử lí pin hỏng'],['Điện gió','phụ thuộc gió, gây tiếng ồn, chi phí lắp đặt cao'],['Thuỷ điện','thay đổi hệ sinh thái, phải di dời dân, ảnh hưởng hạ lưu'],['Đốt củi, rơm','sinh khói bụi; ủ biogas sạch hơn']]),
     saiHay:'Cho rằng năng lượng tái tạo hoàn toàn không ảnh hưởng tới môi trường.',
     hoi:{q:'Nhược điểm của điện mặt trời là',o:['sinh nhiều CO₂ khi phát điện','cạn kiệt nhanh','không phát điện vào ban đêm','gây mưa acid'],d:2,g:'Không có ánh sáng thì pin không phát điện.'}},
    {t:'Sử dụng hiệu quả năng lượng',
     h:'<ul><li>Chọn thiết bị tiết kiệm điện, tắt khi không dùng.</li><li>Tận dụng ánh sáng, gió tự nhiên; sơn tường màu sáng.</li><li>Đi phương tiện công cộng, xe đạp.</li><li>Phân loại, tái chế rác thải.</li></ul>',
     hoi:{q:'Việc nào giúp tiết kiệm năng lượng?',o:['Mở cửa khi bật điều hoà','Để tivi chạy khi ngủ','Đun nước không đậy nắp','Đi xe buýt thay cho xe máy riêng'],d:3,g:'Nhiều người dùng chung một xe nên tốn ít nhiên liệu hơn.'}},
  ],
  nhoNhanh:[['Tái tạo','Mặt trời, gió, sóng, dòng sông, sinh khối'],['Thuỷ điện','Thế năng, động năng, điện năng'],['Biogas','Ủ chất thải trong hầm kín'],['Công suất pin','Diện tích · năng lượng mỗi m² · hiệu suất']],
  dang:[
    {t:'Nhận biết, đánh giá các nguồn năng lượng',ids:['tt','uunh','tk','tb','nao','vung','thuy','mat','sinh','viec','d1','d2','d3','dem'],
     nhan:'Hỏi nguồn nào tái tạo, ưu nhược điểm, thiết bị dùng để khai thác.',
     cach:['Tái tạo: được bổ sung liên tục. Hoá thạch, urani: không tái tạo.','Nhược điểm thường là phụ thuộc thời tiết, chi phí đầu tư, tác động tới hệ sinh thái.'],
     vd:{de:'Nơi nắng nhiều, gió mạnh, xa sông nên chọn nguồn nào?',giai:['Không có dòng sông nên không làm thuỷ điện.','Chọn điện mặt trời và điện gió.']},
     sai:'Xếp than đá vào năng lượng tái tạo vì “có trong tự nhiên”.'},
    {t:'Tính công suất, điện năng, thời gian hoàn vốn',ids:['P','W','gio','nam'],
     nhan:'Cho diện tích pin, hiệu suất, số giờ nắng hoặc tiền lắp đặt.',
     cach:['Năng lượng nhận mỗi giây = diện tích · năng lượng mỗi m².','Nhân với phần trăm chuyển hoá được.','Thời gian hoàn vốn = chi phí : số tiền tiết kiệm mỗi tháng.'],
     vd:{de:'Tấm pin 10 m², mỗi m² nhận 1 000 J mỗi giây, hiệu suất 20%. Tính công suất.',giai:['Mỗi giây nhận 10 000 J.','Công suất = 10 000 · 0,2 = 2 000 W = 2 kW.']},
     sai:'Quên nhân hiệu suất.'},
  ],
  giai:{P:'Tính năng lượng nhận trong 1 giây rồi nhân phần trăm.',W:'Nhân công suất (kW) với số giờ và số ngày.',gio:'Chỉ một phần động năng của gió thành điện năng.',nam:'Tính số tiền tiết kiệm mỗi tháng trước.'},
},9);
