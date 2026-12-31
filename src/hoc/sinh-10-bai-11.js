/* Bài học: Sinh học 10, Bài 11. Thực hành: Thí nghiệm co và phản co nguyên sinh */
const {bai}=require('./ki-hieu-sinh.js');
module.exports=bai(11,{
  moTa:'Thí nghiệm co và phản co nguyên sinh ở tế bào biểu bì lá thài lài tía, đóng mở khí khổng.',
  mucTieu:['Mô tả được các bước thí nghiệm.','Giải thích được co nguyên sinh, phản co nguyên sinh.','Dự đoán được kết quả khi đổi nồng độ hoặc dùng tế bào chết.'],
  lyThuyet:[
    {t:'Co nguyên sinh là gì',
     h:'<p>Đặt tế bào thực vật sống vào dung dịch <b>ưu trương</b>, nước đi ra, nguyên sinh chất co lại và <b>màng sinh chất tách khỏi thành tế bào</b>. Thay bằng nước cất, nước đi vào, tế bào trở lại như cũ: <b>phản co nguyên sinh</b>.</p>',
     hoi:{q:'Khi co nguyên sinh, phần nào co lại?',o:['Thành tế bào','Nguyên sinh chất','Cả tế bào và thành','Chỉ nhân'],d:1,g:'Thành tế bào cứng nên hầu như giữ nguyên.'}},
    {t:'Các bước tiến hành',
     h:'<ol style="padding-left:20px"><li>Tước lớp biểu bì mặt dưới lá, đặt vào giọt nước cất, đậy lamen, quan sát tế bào <b>bình thường</b>.</li><li>Nhỏ dung dịch muối ở một phía lamen, dùng <b>giấy thấm ở phía đối diện</b> để kéo dung dịch qua mẫu. Quan sát co nguyên sinh.</li><li>Làm tương tự với nước cất để quan sát phản co nguyên sinh.</li></ol>',
     hoi:{q:'Giấy thấm đặt ở phía đối diện để',o:['nhuộm tế bào','giữ lamen','lau kính','kéo dung dịch đi qua mẫu'],d:3,g:'Nhờ vậy thay được dung dịch mà không phải nhấc lamen.'}},
    {t:'Khí khổng cũng thay đổi',
     h:'<p>Tế bào hạt đậu có thành trong dày, thành ngoài mỏng. No nước thì cong ra, khí khổng <b>mở</b>; mất nước thì duỗi thẳng, khí khổng <b>đóng</b>. Vì vậy nhỏ dung dịch muối thì khí khổng đóng, nhỏ nước cất thì mở trở lại.</p>',
     hoi:{q:'Khí khổng mở khi tế bào hạt đậu',o:['trương nước','mất nước','chết','co nguyên sinh'],d:0,g:'Trương nước làm tế bào hạt đậu cong ra.'}},
    {t:'Yếu tố ảnh hưởng',
     h:'<ul><li>Dung dịch càng đặc, co nguyên sinh càng <b>nhanh và mạnh</b>.</li><li>Tế bào <b>đã chết</b> (đun sôi) không co nguyên sinh vì màng mất tính thấm chọn lọc.</li><li>Ngâm quá lâu trong dung dịch đặc, tế bào chết và không phản co được nữa.</li></ul>',
     saiHay:'Cho rằng tế bào nào cũng co nguyên sinh. Tế bào chết và tế bào động vật (không có thành) thì không.',
     hoi:{q:'Lát biểu bì đun sôi 5 phút rồi nhỏ dung dịch muối thì',o:['co nguyên sinh nhanh hơn','phản co nguyên sinh','không co nguyên sinh','khí khổng mở'],d:2,g:'Màng tế bào chết để cả nước và muối đi qua tự do.'}},
  ],
  nhoNhanh:[['Ưu trương','Co nguyên sinh, khí khổng đóng'],['Nước cất','Phản co nguyên sinh, khí khổng mở'],['Tế bào chết','Không co nguyên sinh'],['Dung dịch đặc hơn','Co nhanh hơn'],['Đối chứng','Tế bào trong nước cất lúc đầu']],
  dang:[
    {t:'Thao tác và mục đích',ids:['p','q1','q4','h1'],
     nhan:'Hỏi thứ tự bước, vì sao phải quan sát trước khi nhỏ muối, giấy thấm để làm gì.',
     cach:['Thứ tự: nước cất, dung dịch muối, nước cất.','Quan sát ban đầu để làm mốc so sánh.'],
     vd:{de:'Vì sao dùng lá thài lài tía thay cho lá thường?',giai:['Tế bào biểu bì to, có không bào màu tím.','Dễ thấy phần màu tím co lại, tách khỏi thành.']},
     sai:'Nhấc lamen ra để thay dung dịch làm mẫu xê dịch.'},
    {t:'Giải thích, dự đoán kết quả',ids:['b','q2','q3','d1','d2'],
     nhan:'Đổi nồng độ muối, đổi dung dịch theo thứ tự, dùng tế bào chết.',
     cach:['Xác định dung dịch ưu trương hay nhược trương so với tế bào.','Nước đi về phía đặc hơn.','Kiểm tra tế bào còn sống không.'],
     vd:{de:'Tiêu bản nhỏ NaCl 2% và NaCl 6%, cái nào co nguyên sinh nhanh hơn?',giai:['6% đặc hơn nên chênh lệch nồng độ lớn hơn.','Nước ra nhanh hơn: tiêu bản 6% co nhanh hơn.']},
     sai:'Nói thành tế bào co lại.'},
  ],
},10);
