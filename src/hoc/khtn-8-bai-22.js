/* Bài học: Khoa học tự nhiên 8, Bài 22. Mạch điện đơn giản */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(22,{
  moTa:'Các bộ phận của mạch điện, kí hiệu, sơ đồ mạch điện, chiều dòng điện và thiết bị bảo vệ.',
  mucTieu:['Đọc và vẽ được sơ đồ mạch điện đơn giản.','Chỉ được chiều dòng điện trong mạch.','Nêu được công dụng của cầu chì, cầu dao tự động, rơle, chuông điện.'],
  lyThuyet:[
    {t:'Mạch điện và sơ đồ mạch điện',
     h:'<p>Mạch điện đơn giản gồm nguồn điện, công tắc, thiết bị tiêu thụ điện và dây nối. <b>Mạch kín</b> mới có dòng điện. Công tắc mở thì mạch hở, đèn tắt.</p><p>Sơ đồ mạch điện dùng <b>kí hiệu</b> thay cho hình thật để vẽ nhanh, ai cũng đọc được.</p>',
     hoi:{q:'Công tắc đang mở thì',o:['mạch kín, đèn sáng','mạch hở, đèn tắt','pin hết điện','đèn sáng yếu'],d:1,g:'Mạch bị ngắt tại công tắc.'}},
    {t:'Chiều dòng điện',
     h:'<p>Quy ước: dòng điện đi từ <b>cực dương</b> của nguồn, qua dây dẫn và thiết bị điện, về <b>cực âm</b>.</p><p>Trong kí hiệu pin, vạch dài mảnh là cực dương, vạch ngắn là cực âm.</p>',
     saiHay:'Vẽ mũi tên ra từ cực âm. Đó là chiều đi của electron, ngược với chiều quy ước.',
     hoi:{q:'Ở mạch ngoài, dòng điện có chiều',o:['từ cực âm đến cực dương','đổi chiều liên tục','từ cực dương đến cực âm','tuỳ vào bóng đèn'],d:2,g:'Đó là quy ước.'}},
    {t:'Thiết bị bảo vệ và chuông điện',
     h:y([['Cầu chì','dây chì nóng chảy và đứt khi dòng điện quá lớn, phải thay dây mới'],['Cầu dao tự động','tự ngắt mạch khi dòng điện quá lớn, bật lại được'],['Rơle','dùng dòng điện này để đóng ngắt mạch khác'],['Chuông điện','kêu khi có dòng điện chạy qua']])+'<p>Lắp mạch khi công tắc <b>mở</b>, kiểm tra xong mới đóng. Không nối thẳng hai cực của pin.</p>',
     hoi:{q:'Khi bị chập điện, thiết bị ngắt mạch là',o:['cầu dao tự động','công tắc đèn','chuông điện','ổ cắm'],d:0,g:'Cầu chì hoặc cầu dao tự động làm việc này.'}},
  ],
  nhoNhanh:[['Mạch kín','Có dòng điện'],['Chiều dòng điện','Từ cực dương, qua thiết bị, về cực âm'],['Cầu chì','Đứt khi dòng điện quá lớn'],['Cầu dao tự động','Tự ngắt, bật lại được'],['Lắp mạch','Khi công tắc mở'],['Nối tắt hai cực pin','Pin nóng, mau hỏng']],
  dang:[
    {t:'Đọc sơ đồ, kí hiệu, chiều dòng điện',ids:['md','sodo','kin','kh','sang','chieu','bp','d1','d2'],
     nhan:'Có hình sơ đồ hoặc kí hiệu, hỏi tên bộ phận, đèn có sáng, chiều dòng điện.',
     cach:['Tìm nguồn, xác định cực dương (vạch dài).','Đi từ cực dương theo dây dẫn về cực âm.','Gặp chỗ hở thì không có dòng điện.'],
     vd:{de:'Mạch có hai công tắc nối tiếp, một đóng một mở. Đèn có sáng không?',giai:['Còn một chỗ hở nên mạch hở.','Đèn không sáng.']},
     sai:'Nhầm công tắc đóng (nối liền) với công tắc mở (có khe hở).'},
    {t:'Thiết bị bảo vệ, lắp mạch an toàn',ids:['bv','sut','chi','tn','dem','d3'],
     nhan:'Hỏi tác dụng của cầu chì, cầu dao tự động, thứ tự lắp mạch.',
     cach:['Thiết bị bảo vệ mắc nối tiếp, ngắt khi dòng điện quá lớn.','Vẽ sơ đồ, lắp khi công tắc mở, kiểm tra, rồi mới đóng.'],
     vd:{de:'Vì sao không thay dây chì bằng dây đồng to?',giai:['Dây đồng to không đứt khi dòng điện quá lớn.','Mạch không được bảo vệ, dễ cháy.']},
     sai:'Thay dây chì đứt mà chưa tìm chỗ chập điện.'},
  ],
},8);
