/* Bài học: Sinh học 10, Bài 12. Truyền tin tế bào */
const {bai,bang,y}=require('./ki-hieu-sinh.js');
module.exports=bai(12,{
  moTa:'Các kiểu truyền tin giữa các tế bào, ba giai đoạn truyền tin, thụ thể trên màng và thụ thể nội bào.',
  mucTieu:['Phân biệt được các kiểu truyền tin giữa các tế bào.','Trình bày được ba giai đoạn của quá trình truyền tin.','Giải thích được vị trí thụ thể theo tính tan của tín hiệu.','Vận dụng giải thích bệnh do hỏng thụ thể.'],
  lyThuyet:[
    {t:'Tế bào nói chuyện với nhau bằng cách nào',
     h:`${y([['Tiếp xúc trực tiếp','phân tử bề mặt của hai tế bào gắn với nhau'],['Qua mối nối','cầu sinh chất (thực vật), mối nối truyền tin (động vật)'],['Cận tiết','phân tử tín hiệu tác động lên tế bào ở gần'],['Nội tiết','hormone theo máu tới tế bào ở xa'],['Synapse','chất dẫn truyền thần kinh qua khe synapse']])}`,
     hoi:{q:'Insulin từ tuyến tuỵ theo máu tới gan là kiểu truyền tin',o:['cận tiết','tiếp xúc trực tiếp','nội tiết','qua mối nối'],d:2,g:'Tín hiệu là hormone, đi xa theo máu.'}},
    {t:'Ba giai đoạn truyền tin',
     h:'<p><b>Tiếp nhận</b>: phân tử tín hiệu gắn đặc hiệu vào thụ thể → <b>Truyền tin nội bào</b>: chuỗi phân tử lần lượt hoạt hoá nhau, tín hiệu được khuếch đại → <b>Đáp ứng</b>: bật tắt gene, hoạt hoá enzyme, thay đổi hoạt động của tế bào.</p>',
     hoi:{q:'Giai đoạn đầu tiên là',o:['tiếp nhận tín hiệu','đáp ứng','truyền tin nội bào','khuếch đại'],d:0,g:'Tín hiệu phải gắn vào thụ thể thì tế bào mới biết.'}},
    {t:'Thụ thể nằm ở đâu',
     h:`${bang(['Tín hiệu','Qua được màng?','Thụ thể'],[['Tan trong nước: insulin, adrenaline, glucagon','không','trên màng tế bào'],['Tan trong lipid: testosterone, estrogen, cortisol, hormone tuyến giáp','có','bên trong tế bào']])}<p>Phức hợp hormone tan trong lipid – thụ thể thường vào nhân và điều khiển biểu hiện gene.</p>`,
     saiHay:'Cho rằng mọi hormone đều có thụ thể trên màng.',
     hoi:{q:'Testosterone có thụ thể ở',o:['trên màng tế bào','thành tế bào','ngoài dịch mô','bên trong tế bào'],d:3,g:'Testosterone là steroid, tan trong lipid nên đi qua màng.'}},
    {t:'Vì sao cùng tín hiệu mà đáp ứng khác nhau',
     h:'<p>Chỉ <b>tế bào đích</b> có thụ thể phù hợp mới trả lời. Các loại tế bào có con đường truyền tin khác nhau nên đáp ứng khác nhau: adrenaline làm tim đập nhanh, làm gan phân giải glycogen.</p><p>Thụ thể insulin bị hỏng thì tế bào không lấy được glucose, đường huyết vẫn cao dù đủ insulin.</p>',
     hoi:{q:'Tế bào không đáp ứng với một hormone vì',o:['quá nhỏ','không có thụ thể của hormone đó','không có nhân','ở gần tuyến nội tiết'],d:1,g:'Không có thụ thể thì không nhận được tín hiệu.'}},
  ],
  nhoNhanh:[['Ba giai đoạn','Tiếp nhận, truyền tin nội bào, đáp ứng'],['Tan trong nước','Thụ thể trên màng'],['Tan trong lipid','Thụ thể nội bào'],['Đi xa theo máu','Nội tiết'],['Đi gần','Cận tiết']],
  dang:[
    {t:'Kiểu truyền tin, các giai đoạn',ids:['p','b','q1','h1'],
     nhan:'Cho mô tả hỏi tên kiểu truyền tin, thứ tự giai đoạn.',
     cach:['Từ khoá “máu”: nội tiết; “gần”: cận tiết; “khe synapse”: thần kinh.','Thứ tự: gắn thụ thể, chuỗi truyền tin, đáp ứng.'],
     vd:{de:'Yếu tố sinh trưởng từ một tế bào kích thích tế bào bên cạnh phân chia là kiểu nào?',giai:['Tín hiệu tác động ở phạm vi gần.','Đó là truyền tin cận tiết.']},
     sai:'Nhầm cận tiết với tiếp xúc trực tiếp.'},
    {t:'Vị trí thụ thể, tình huống bệnh lí',ids:['l','q2','q3','d1'],
     nhan:'Hỏi hormone nào có thụ thể trong tế bào, hậu quả khi thụ thể hỏng.',
     cach:['Hormone bản chất protein, adrenaline: tan trong nước, thụ thể trên màng.','Hormone steroid và hormone tuyến giáp: thụ thể nội bào.','Hỏng thụ thể thì có tín hiệu cũng như không.'],
     vd:{de:'Người có đủ insulin nhưng thụ thể insulin hỏng, tiêm thêm insulin có hiệu quả không?',giai:['Insulin cần gắn vào thụ thể mới có tác dụng.','Thụ thể hỏng nên tiêm thêm gần như không giúp hạ đường huyết.']},
     sai:'Cho rằng bệnh tiểu đường nào cũng do thiếu insulin.'},
  ],
},10);
