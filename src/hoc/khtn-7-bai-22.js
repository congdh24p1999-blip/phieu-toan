/* Bài học: Khoa học tự nhiên 7, Bài 22. Quang hợp ở thực vật */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(22,{
  moTa:'Phương trình quang hợp, vai trò của lá và lục lạp, ý nghĩa của quang hợp với sự sống.',
  mucTieu:['Viết được phương trình tổng quát của quang hợp dạng chữ.','Nêu được đặc điểm của lá phù hợp với quang hợp.','Giải thích được vai trò của quang hợp.'],
  lyThuyet:[
    {t:'Quang hợp là gì?',
     h:'<p>Cây dùng năng lượng ánh sáng, được <b>diệp lục</b> trong lục lạp hấp thụ, để tổng hợp chất hữu cơ từ nước và carbon dioxide, đồng thời thải oxygen.</p>'+giua('Nước + Carbon dioxide -> Glucose + Oxygen')+'<p style="text-align:center;margin-top:0">(điều kiện: ánh sáng, diệp lục)</p>'+'<p>Nhiều phân tử glucose liên kết thành <b>tinh bột</b>, chất dự trữ của cây.</p>',
     hoi:{q:'Sản phẩm của quang hợp là',o:['nước và carbon dioxide','glucose và carbon dioxide','glucose và oxygen','oxygen và nước'],d:2,g:'Chất hữu cơ và khí oxygen.'}},
    {t:'Lá phù hợp với quang hợp',
     h:y([['Phiến lá mỏng, rộng','thu nhận nhiều ánh sáng'],['Lục lạp chứa diệp lục','hấp thụ năng lượng ánh sáng'],['Khí khổng ở biểu bì','cho carbon dioxide vào, oxygen và hơi nước ra'],['Gân lá','đưa nước đến lá, đưa chất hữu cơ đi nơi khác']])+'<p>Xương rồng có lá biến thành gai nên thân màu xanh quang hợp thay lá.</p>',
     hoi:{q:'Carbon dioxide vào lá chủ yếu qua',o:['gân lá','khí khổng','cuống lá','lục lạp'],d:1,g:'Khí khổng là cửa trao đổi khí của lá.'}},
    {t:'Trao đổi chất và năng lượng trong quang hợp',
     h:'<p>Hai quá trình luôn diễn ra cùng nhau:</p>'+y([['Trao đổi chất','nước, carbon dioxide thành glucose và oxygen'],['Chuyển hoá năng lượng','quang năng thành hoá năng tích trữ trong glucose']])+'<p>Quang hợp tạo thức ăn cho hầu hết sinh vật, cung cấp oxygen, giữ lượng carbon dioxide trong không khí không tăng cao.</p>',
     saiHay:'Nghĩ rằng cây lấy thức ăn hữu cơ từ đất. Rễ chỉ hút nước và muối khoáng, chất hữu cơ do cây tự làm ra.',
     hoi:{q:'Năng lượng tích trữ trong glucose có nguồn gốc từ',o:['nhiệt trong đất','nước','gió','ánh sáng'],d:3,g:'Quang năng đã chuyển thành hoá năng.'}},
  ],
  nhoNhanh:[['Nguyên liệu','Nước, carbon dioxide'],['Sản phẩm','Glucose (tinh bột), oxygen'],['Điều kiện','Ánh sáng, diệp lục'],['Bào quan','Lục lạp'],['Cửa trao đổi khí','Khí khổng'],['Năng lượng','Quang năng thành hoá năng']],
  dang:[
    {t:'Phương trình và vai trò của quang hợp',ids:['qh','pt','vd','zp'],
     nhan:'Hỏi nguyên liệu, sản phẩm, sinh vật nào quang hợp được, ý nghĩa thực tế.',
     cach:['Nguyên liệu ở vế trái: nước, carbon dioxide.','Có diệp lục (màu xanh lục) thì quang hợp được.'],
     vd:{de:'Vì sao nấm không quang hợp được?',giai:['Nấm không có diệp lục.','Nấm phải lấy chất hữu cơ có sẵn.']},
     sai:'Cho rằng chỉ lá mới quang hợp. Thân non màu xanh cũng quang hợp.'},
    {t:'Vai trò của lá, thí nghiệm',ids:['la','rong'],
     nhan:'Ghép bộ phận của lá với chức năng, đọc kết quả thí nghiệm với rong đuôi chó.',
     cach:['Hỏi bộ phận đó giúp thu ánh sáng, trao đổi khí hay vận chuyển.','Bọt khí trong thí nghiệm là oxygen.'],
     vd:{de:'Vì sao lá thường có mặt trên xanh đậm hơn mặt dưới?',giai:['Mặt trên nhận nhiều ánh sáng nên có nhiều lục lạp hơn.']},
     sai:'Nhầm gân lá là nơi quang hợp. Gân lá chủ yếu vận chuyển.'},
  ],
  giai:{zp:'Tìm sinh vật có diệp lục. =>'},
},7);
