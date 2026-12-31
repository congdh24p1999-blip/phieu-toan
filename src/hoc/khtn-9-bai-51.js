/* Bài học: Khoa học tự nhiên 9, Bài 51. Sự phát sinh và phát triển sự sống trên Trái Đất */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(51,{
  moTa:'Sự phát sinh sự sống, tế bào đầu tiên, sinh vật nhân thực, đa bào, sự đa dạng của sinh giới và nguồn gốc loài người.',
  mucTieu:['Nêu được các giai đoạn phát sinh sự sống.','Trình bày được sự hình thành sinh vật nhân thực, đa bào.','Kể được các dạng người chính theo thứ tự.'],
  lyThuyet:[
    {t:'Phát sinh sự sống',
     h:'<ol><li><b>Tiến hoá hoá học:</b> chất vô cơ thành chất hữu cơ đơn giản rồi phức tạp. Thí nghiệm Miller – Urey (1953) chứng minh bước đầu này có thể xảy ra.</li><li><b>Tiến hoá tiền sinh học:</b> hình thành các tế bào sơ khai.</li><li><b>Tiến hoá sinh học:</b> từ tế bào đầu tiên tới các loài ngày nay.</li></ol>',
     hoi:{q:'Thí nghiệm Miller – Urey cho thấy',o:['chất hữu cơ có thể tạo từ chất vô cơ','cá sinh ra từ bùn','con người có trước khủng long','DNA là chất vô cơ'],d:0,g:'Hai ông thu được amino acid khi phóng điện qua hỗn hợp khí mô phỏng khí quyển cổ.'}},
    {t:'Từ nhân sơ tới đa bào',
     h:'<p>Sinh vật nhân sơ xuất hiện đầu tiên. Sinh vật nhân thực hình thành từ tế bào nhân sơ cổ: màng gấp nếp tạo nhân; vi khuẩn hiếu khí cộng sinh trở thành <b>ti thể</b>, vi khuẩn quang hợp trở thành <b>lục lạp</b>. Từ đơn bào nhân thực hình thành sinh vật đa bào rồi lên cạn.</p>',
     saiHay:'Cho rằng đa bào có trước đơn bào.',
     hoi:{q:'Lục lạp được cho là có nguồn gốc từ',o:['virus','nấm','vi khuẩn quang hợp','động vật nguyên sinh'],d:2,g:'Vi khuẩn quang hợp sống cộng sinh trong tế bào cổ.'}},
    {t:'Nguồn gốc loài người',
     h:'<p>Người và vượn người ngày nay có <b>tổ tiên chung</b>; tinh tinh là họ hàng gần nhất hiện còn sống. Thứ tự chính:</p>'+y([['Homo habilis','người khéo léo, bắt đầu chế tạo công cụ đá'],['Homo erectus','người đứng thẳng, biết dùng lửa'],['Homo neanderthalensis','sống theo bộ tộc, đã tuyệt chủng'],['Homo sapiens','người hiện đại, có ngôn ngữ, văn hoá phức tạp']]),
     hoi:{q:'Loài người ngày nay là',o:['Homo habilis','Homo erectus','Homo neanderthalensis','Homo sapiens'],d:3,g:'Homo sapiens là loài duy nhất còn lại trong chi Homo.'}},
  ],
  nhoNhanh:[['Ba giai đoạn','Hoá học, tiền sinh học, sinh học'],['Xuất hiện trước','Sinh vật nhân sơ'],['Ti thể','Từ vi khuẩn hiếu khí'],['Lục lạp','Từ vi khuẩn quang hợp'],['Gần người nhất','Tinh tinh']],
  dang:[
    {t:'Thứ tự và bằng chứng phát triển sự sống',ids:['ps','ng','zg','zk','zc','hd'],
     nhan:'Hỏi thứ tự xuất hiện, thí nghiệm, đặc điểm các dạng người.',
     cach:['Thứ tự: vô cơ, hữu cơ, tế bào nhân sơ, nhân thực đơn bào, đa bào.','Dạng người: habilis, erectus, neanderthalensis, sapiens.'],
     vd:{de:'Có phải người tiến hoá từ tinh tinh ngày nay không?',giai:['Không. Người và tinh tinh tách ra từ một tổ tiên chung.']},
     sai:'Cho rằng người là con cháu trực tiếp của tinh tinh.'},
  ],
},9);
