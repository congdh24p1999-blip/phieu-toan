/* Bài học: Khoa học tự nhiên 7, Bài 21. Khái quát về trao đổi chất và chuyển hoá năng lượng */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(21,{
  moTa:'Trao đổi chất, chuyển hoá năng lượng là gì và vì sao sinh vật ngừng trao đổi chất thì chết.',
  mucTieu:['Nêu được khái niệm trao đổi chất và chuyển hoá năng lượng.','Kể được chất cơ thể lấy vào và thải ra.','Chỉ ra được sự chuyển hoá năng lượng trong ví dụ.'],
  lyThuyet:[
    {t:'Trao đổi chất',
     h:'<p>Trao đổi chất là quá trình cơ thể <b>lấy các chất từ môi trường</b>, biến đổi chúng thành chất cần thiết và tạo năng lượng, đồng thời <b>trả lại môi trường các chất thải</b>.</p>'+bang(['Sinh vật','Lấy vào','Thải ra'],[['Người, động vật','thức ăn, nước, oxygen','carbon dioxide, nước tiểu, mồ hôi, phân'],['Cây xanh khi quang hợp','nước, carbon dioxide','oxygen']]),
     hoi:{q:'Chất nào cơ thể người thải ra khi trao đổi chất?',o:['Oxygen','Tinh bột','Vitamin','Carbon dioxide'],d:3,g:'Carbon dioxide sinh ra khi hô hấp và được thở ra ngoài.'}},
    {t:'Chuyển hoá năng lượng',
     h:'<p>Là sự biến đổi năng lượng từ dạng này sang dạng khác trong cơ thể.</p>'+y([['Cây quang hợp','quang năng thành hoá năng'],['Người chạy bộ','hoá năng thành động năng và nhiệt năng'],['Đom đóm phát sáng','hoá năng thành quang năng']]),
     saiHay:'Nói cơ thể “sinh ra” năng lượng từ không có gì. Năng lượng chỉ chuyển từ dạng này sang dạng khác.',
     hoi:{q:'Khi quang hợp, cây chuyển',o:['quang năng thành hoá năng','hoá năng thành quang năng','nhiệt năng thành điện năng','động năng thành nhiệt năng'],d:0,g:'Năng lượng ánh sáng được tích trữ trong chất hữu cơ.'}},
    {t:'Vai trò',
     h:'<ul><li>Cung cấp nguyên liệu để cấu tạo và xây dựng tế bào, cơ thể.</li><li>Cung cấp năng lượng cho mọi hoạt động sống.</li><li>Loại bỏ chất thải ra khỏi cơ thể.</li></ul><p>Trao đổi chất dừng lại thì sinh vật chết.</p>',
     hoi:{q:'Sau khi chạy, người nóng và ra mồ hôi vì',o:['cơ thể hút nhiệt từ không khí','năng lượng chuyển hoá sinh ra nhiều nhiệt','cơ thể thiếu nước','tim ngừng đập'],d:1,g:'Một phần hoá năng của thức ăn thành nhiệt.'}},
  ],
  nhoNhanh:[['Trao đổi chất','Lấy chất cần, biến đổi, thải chất thừa'],['Lấy vào','Thức ăn, nước, oxygen'],['Thải ra','Carbon dioxide, mồ hôi, nước tiểu, phân'],['Quang hợp','Quang năng thành hoá năng'],['Vận động','Hoá năng thành động năng và nhiệt năng'],['Ngừng trao đổi chất','Sinh vật chết']],
  dang:[
    {t:'Khái niệm, chất lấy vào và thải ra',ids:['td','ch','zc','zd'],
     nhan:'Hỏi vai trò của trao đổi chất hoặc xếp các chất vào nhóm lấy vào, thải ra.',
     cach:['Hỏi: cơ thể cần chất này hay phải bỏ đi?','Thức ăn, nước uống, oxygen là lấy vào.'],
     vd:{de:'Trong protein, nước tiểu, oxygen, mồ hôi, chất nào được lấy vào?',giai:['Protein và oxygen.']},
     sai:'Xếp oxygen vào nhóm thải ra với người.'},
    {t:'Chuyển hoá năng lượng',ids:['nl','zg'],
     nhan:'Cho một hoạt động, hỏi năng lượng đổi từ dạng nào sang dạng nào.',
     cach:['Tìm dạng ban đầu: thường là hoá năng trong thức ăn, hoặc quang năng với cây.','Tìm biểu hiện: chuyển động, nóng lên, phát sáng.'],
     vd:{de:'Con mèo chạy, năng lượng chuyển hoá thế nào?',giai:['Hoá năng trong thức ăn thành động năng và nhiệt năng.']},
     sai:'Quên phần nhiệt năng luôn toả ra kèm theo.'},
  ],
  giai:{ch:'Đọc kĩ đề hỏi chất lấy vào hay chất thải ra. =>'},
},7);
