/* Bài học: Sinh học 11, Bài 1. Khái quát về trao đổi chất và chuyển hoá năng lượng */
const {bai,bang,y}=require('./ki-hieu-sinh.js');
module.exports=bai(1,{
  moTa:'Vai trò của trao đổi chất và chuyển hoá năng lượng, các giai đoạn, phương thức tự dưỡng và dị dưỡng.',
  mucTieu:['Nêu được vai trò và dấu hiệu đặc trưng của trao đổi chất.','Mô tả được các giai đoạn chuyển hoá năng lượng trong sinh giới.','Phân biệt được đồng hoá với dị hoá, tự dưỡng với dị dưỡng.'],
  lyThuyet:[
    {t:'Dấu hiệu đặc trưng của trao đổi chất',
     h:'<p>Cơ thể luôn: <b>thu nhận</b> chất từ môi trường → <b>vận chuyển</b> → <b>biến đổi</b> kèm chuyển hoá năng lượng → <b>thải</b> chất không cần → <b>điều hoà</b>. Nhờ đó sinh vật có nguyên liệu, năng lượng để tồn tại, lớn lên, sinh sản.</p>',
     hoi:{q:'Hệ cơ quan đưa O2 và chất dinh dưỡng tới tế bào là',o:['hệ tiêu hoá','hệ tuần hoàn','hệ bài tiết','hệ thần kinh'],d:1,g:'Máu là phương tiện vận chuyển.'}},
    {t:'Đồng hoá và dị hoá',
     h:`${bang(['','Đồng hoá','Dị hoá'],[['Bản chất','tổng hợp chất phức tạp từ chất đơn giản','phân giải chất phức tạp thành chất đơn giản'],['Năng lượng','tích luỹ','giải phóng'],['Ví dụ','quang hợp, tổng hợp protein','hô hấp tế bào, tiêu hoá']])}<p>Hai mặt này gắn liền, diễn ra đồng thời trong tế bào.</p>`,
     hoi:{q:'Quá trình nào là dị hoá?',o:['Quang hợp','Tổng hợp protein','Tạo glycogen','Hô hấp tế bào'],d:3,g:'Hô hấp phân giải glucose, giải phóng năng lượng.'}},
    {t:'Ba giai đoạn chuyển hoá năng lượng',
     h:'<p><b>Tổng hợp</b>: quang năng thành hoá năng trong chất hữu cơ → <b>phân giải</b>: hoá năng trong chất hữu cơ thành hoá năng trong ATP → <b>huy động năng lượng</b>: ATP dùng cho hoạt động sống.</p><p>Ở mỗi bước một phần năng lượng mất đi dưới dạng <b>nhiệt</b>, nên năng lượng đi theo một chiều.</p>',
     saiHay:'Cho rằng toàn bộ năng lượng trong thức ăn chuyển thành ATP. Phần lớn thành nhiệt.',
     hoi:{q:'Chạy bộ thấy nóng người vì',o:['ánh nắng','máu loãng ra','chuyển hoá tăng, toả nhiều nhiệt','cơ thể nhận nhiệt từ đất'],d:2,g:'Phân giải chất hữu cơ mạnh hơn thì toả nhiệt nhiều hơn.'}},
    {t:'Tự dưỡng và dị dưỡng',
     h:`${y([['Quang tự dưỡng','dùng ánh sáng, tổng hợp chất hữu cơ từ chất vô cơ: thực vật, tảo, vi khuẩn lam'],['Hoá tự dưỡng','dùng năng lượng từ phản ứng oxi hoá chất vô cơ: vi khuẩn nitrate hoá'],['Dị dưỡng','lấy chất hữu cơ có sẵn: động vật, nấm, phần lớn vi khuẩn']])}<p>Sinh vật tự dưỡng cung cấp chất hữu cơ, O2 và điều hoà khí hậu cho sinh giới.</p>`,
     hoi:{q:'Sinh vật nào là dị dưỡng?',o:['Nấm rơm','Tảo lục','Rêu','Vi khuẩn lam'],d:0,g:'Nấm không có diệp lục, hấp thụ chất hữu cơ có sẵn.'}},
  ],
  nhoNhanh:[['Đồng hoá','Tổng hợp, tích luỹ năng lượng'],['Dị hoá','Phân giải, giải phóng năng lượng'],['Năng lượng','Ánh sáng → chất hữu cơ → ATP → nhiệt'],['Tự dưỡng','Tự tổng hợp chất hữu cơ'],['Dị dưỡng','Dùng chất hữu cơ có sẵn']],
  dang:[
    {t:'Phương thức dinh dưỡng, vai trò hệ cơ quan',ids:['l','c'],
     nhan:'Hỏi sinh vật tự dưỡng hay dị dưỡng, hệ cơ quan nào làm gì.',
     cach:['Có diệp lục hoặc oxi hoá chất vô cơ để tổng hợp: tự dưỡng.','Hệ tiêu hoá – hô hấp thu nhận, hệ tuần hoàn vận chuyển, hệ bài tiết thải, hệ thần kinh – nội tiết điều hoà.'],
     vd:{de:'Dây tơ hồng (không có diệp lục, sống bám) là tự dưỡng hay dị dưỡng?',giai:['Không quang hợp được.','Hút chất hữu cơ của cây chủ nên là dị dưỡng.']},
     sai:'Cho rằng mọi thực vật và nấm đều tự dưỡng.'},
    {t:'Chuyển hoá năng lượng, đồng hoá, dị hoá',ids:['p','b','q1','q2','d1'],
     nhan:'Hỏi dạng năng lượng trước và sau, sơ đồ dòng năng lượng.',
     cach:['Quang hợp: quang năng thành hoá năng.','Hô hấp: hoá năng trong chất hữu cơ thành hoá năng trong ATP và nhiệt.','Co cơ: hoá năng của ATP thành cơ năng.'],
     vd:{de:'Đom đóm phát sáng là chuyển hoá năng lượng từ dạng nào sang dạng nào?',giai:['Dùng ATP nên dạng đầu là hoá năng.','Phát sáng là quang năng.']},
     sai:'Cho rằng năng lượng quay vòng như vật chất.'},
  ],
},11);
