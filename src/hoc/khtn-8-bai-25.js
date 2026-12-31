/* Bài học: Khoa học tự nhiên 8, Bài 25. Thực hành đo cường độ dòng điện và hiệu điện thế */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(25,{
  moTa:'Lắp mạch, đo cường độ dòng điện và hiệu điện thế, đọc số chỉ và xử lí lỗi thường gặp.',
  mucTieu:['Nêu được các bước đo dòng điện, hiệu điện thế.','Đọc được số chỉ của ampe kế, vôn kế có kim.','Tìm được nguyên nhân khi mạch không hoạt động đúng.'],
  lyThuyet:[
    {t:'Các bước thực hành',
     h:'<ol><li>Xem giới hạn đo, độ chia nhỏ nhất của dụng cụ.</li><li>Lắp mạch theo sơ đồ khi <b>công tắc mở</b>.</li><li>Kiểm tra: ampe kế nối tiếp, vôn kế song song, chốt dương về phía cực dương của nguồn.</li><li>Đóng công tắc, đọc số chỉ, mở công tắc.</li><li>Đo vài lần, lấy giá trị trung bình.</li></ol>',
     hoi:{q:'Khi đang lắp mạch, công tắc phải',o:['mở','đóng','đóng mở liên tục','nối tắt'],d:0,g:'Tránh dòng điện chạy khi mạch chưa được kiểm tra.'}},
    {t:'Đọc số chỉ',
     h:'<p>Độ chia nhỏ nhất (ĐCNN) = giới hạn đo : số khoảng chia. Số chỉ = số khoảng kim lệch · ĐCNN. Kết quả ghi phải là <b>bội của ĐCNN</b>.</p>',
     saiHay:'Ghi 0,25 A với ampe kế có ĐCNN 0,02 A.',
     hoi:{q:'Ampe kế thang 0,6 A chia 30 khoảng, kim lệch 10 khoảng. Số chỉ là',o:['10 A','0,02 A','0,2 A','2 A'],d:2,g:'Mỗi khoảng 0,02 A.'}},
    {t:'Khi mạch không hoạt động đúng',
     h:y([['Kim quay ngược','hai chốt bị nối ngược, đổi lại'],['Đèn tắt, ampe kế chỉ 0','mạch hở: dây lỏng, bóng cháy, công tắc hỏng'],['Kim vượt quá thang đo','ngắt mạch, chọn thang lớn hơn']])+'<p>Trong mạch nối tiếp, ampe kế đặt trước hay sau đèn đều chỉ <b>như nhau</b>.</p>',
     hoi:{q:'Kim ampe kế quay về phía trái vạch 0 vì',o:['pin quá yếu','bóng đèn bị cháy','dây nối quá dài','nối ngược hai chốt'],d:3,g:'Dòng điện vào chốt âm nên kim lệch ngược.'}},
  ],
  nhoNhanh:[['Lắp mạch','Công tắc mở'],['Kim quay ngược','Đổi lại hai chốt'],['ĐCNN','Giới hạn đo : số khoảng chia'],['Mạch nối tiếp','Dòng điện như nhau ở mọi chỗ'],['Tăng nguồn','Từ nhỏ đến lớn']],
  dang:[
    {t:'Thao tác, tìm lỗi mạch điện',ids:['qt','tnl','tndc','tnsai','tnkhong','tnhai','tncn','tnna','tnsd','tntt','tndem','tnd1','tnd2'],
     nhan:'Hỏi thứ tự làm, vì sao kim quay ngược, vôn kế đang đo gì.',
     cach:['Xem vôn kế nối vào hai đầu bộ phận nào thì đo hiệu điện thế của bộ phận đó.','Kiểm tra lần lượt: nguồn, công tắc, dây, bóng.'],
     vd:{de:'Đo dòng điện trước đèn được 0,3 A. Sau đèn là bao nhiêu?',giai:['Mạch nối tiếp, dòng điện như nhau.','0,3 A.']},
     sai:'Nghĩ dòng điện “hao đi” sau khi qua đèn.'},
    {t:'Xử lí số liệu',ids:['tb','tnkim','tnhd','tnd3'],
     nhan:'Cho các lần đo, số vạch, bảng số liệu.',
     cach:['Trung bình = tổng các lần đo : số lần.','Bảng tỉ lệ thuận: hiệu điện thế gấp bao nhiêu lần thì cường độ dòng điện gấp bấy nhiêu lần.'],
     vd:{de:'Ba lần đo: 0,20 A; 0,22 A; 0,21 A. Tính trung bình.',giai:['(0,20 + 0,22 + 0,21) : 3 = 0,21 A.']},
     sai:'Chỉ lấy lần đo đầu tiên làm kết quả.'},
  ],
  giai:{tb:'Cộng ba giá trị rồi chia 3.',tnkim:'Tính độ chia nhỏ nhất trước.',tnhd:'Cường độ dòng điện tỉ lệ thuận với hiệu điện thế.'},
},8);
