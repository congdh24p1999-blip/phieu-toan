/* Bài học: Khoa học tự nhiên 6, Bài 2. An toàn trong phòng thực hành */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(2,{
  moTa:'Các quy định an toàn, kí hiệu cảnh báo và cách xử lí khi gặp sự cố trong phòng thực hành.',
  mucTieu:['Nêu được các quy định an toàn khi học trong phòng thực hành.','Đọc được các kí hiệu cảnh báo.','Biết xử lí khi bị hoá chất dính vào tay, vỡ ống nghiệm, cháy.'],
  lyThuyet:[
    {t:'Được làm và không được làm',
     h:bang(['Được làm','Không được làm'],[['Đọc kĩ nội quy, làm theo hướng dẫn','Ăn uống, đùa nghịch, chạy nhảy'],['Đeo kính, găng tay khi dùng hoá chất','Nếm, ngửi trực tiếp hoá chất'],['Buộc tóc gọn, mặc gọn gàng','Tự ý trộn các hoá chất'],['Bỏ chất thải đúng nơi, rửa tay sau khi làm','Đổ hoá chất thừa vào bồn rửa']]),
     hoi:{q:'Hoá chất còn thừa sau thí nghiệm nên',o:['đổ vào bồn rửa','đổ lại vào lọ cũ','bỏ vào nơi quy định','mang về nhà'],d:2,g:'Đổ vào bồn rửa gây ô nhiễm, đổ lại lọ cũ làm bẩn hoá chất.'}},
    {t:'Kí hiệu cảnh báo',
     h:y([['Hình tròn, viền đỏ, nền trắng','<b>cấm</b> làm'],['Hình tam giác, nền vàng, viền đen','<b>nguy hiểm</b>, phải cẩn thận'],['Hình tròn, nền xanh','<b>bắt buộc</b> thực hiện, ví dụ phải đeo găng tay'],['Hình chữ nhật, nền xanh hoặc đỏ','chỉ dẫn, ví dụ lối thoát hiểm']]),
     saiHay:'Nhầm biển tam giác vàng là biển cấm. Biển đó chỉ báo khu vực có nguy hiểm.',
     hoi:{q:'Biển tam giác nền vàng có hình ngọn lửa cho biết',o:['chất dễ cháy','được phép đốt lửa','cấm vào','nơi để bình cứu hoả'],d:0,g:'Tam giác vàng luôn là cảnh báo nguy hiểm.'}},
    {t:'Xử lí tình huống',
     h:bang(['Tình huống','Việc làm đầu tiên'],[['Hoá chất dính vào tay','Rửa ngay dưới vòi nước chảy nhiều lần'],['Vỡ ống nghiệm','Báo thầy cô, dùng chổi và hót rác, không nhặt tay trần'],['Có người bị điện giật','Ngắt nguồn điện, không kéo bằng tay không'],['Đèn cồn đang cháy','Tắt bằng cách đậy nắp, không thổi']])+'<p>Trong mọi trường hợp, hãy <b>báo ngay cho giáo viên</b>.</p>',
     hoi:{q:'Vì sao không kéo người bị điện giật bằng tay trần?',o:['Vì làm người đó đau','Vì mất thời gian','Vì làm hỏng ổ điện','Vì ta cũng bị điện giật'],d:3,g:'Cơ thể người dẫn điện.'}},
  ],
  nhoNhanh:[['Tròn viền đỏ','Cấm'],['Tam giác vàng','Cảnh báo nguy hiểm'],['Tròn nền xanh','Bắt buộc làm'],['Dính hoá chất','Rửa dưới vòi nước chảy'],['Tắt đèn cồn','Đậy nắp'],['Miệng ống nghiệm','Hướng về phía không có người']],
  dang:[
    {t:'Kí hiệu cảnh báo',ids:['kh','cam','ngh','kk','dem2','d1'],
     nhan:'Cho hình dạng, màu nền của biển, hỏi ý nghĩa.',
     cach:['Nhìn hình dạng và màu trước: tròn đỏ là cấm, tam giác vàng là nguy hiểm, tròn xanh là bắt buộc.','Sau đó mới xem hình vẽ bên trong.'],
     vd:{de:'Biển tròn nền xanh vẽ chiếc kính nghĩa là gì?',giai:['Tròn xanh: bắt buộc.','Phải đeo kính bảo vệ mắt.']},
     sai:'Chỉ nhìn hình vẽ bên trong mà quên màu và hình dạng biển.'},
    {t:'Quy định và cách xử lí',ids:['qd','bon','dc','tat','voi','toc','ph','dn','dem','dem1','dem3','d2'],
     nhan:'Hỏi việc nên làm, không nên làm hoặc bước đầu tiên khi có sự cố.',
     cach:['Loại các việc có thể làm hại mình hoặc người khác.','Khi có sự cố: xử lí ngay chỗ nguy hiểm rồi báo giáo viên.'],
     vd:{de:'Đang đun nước trong ống nghiệm, nên hướng miệng ống về đâu?',giai:['Nước sôi có thể bắn ra.','Hướng về phía không có người.']},
     sai:'Thổi tắt đèn cồn. Lửa có thể bén vào cồn bên trong.'},
  ],
  giai:{dem:'Loại các việc nguy hiểm, bị cấm trong phòng thực hành. =>'},
},6);
