/* Bài học: Khoa học tự nhiên 6, Bài 18. Tế bào – Đơn vị cơ bản của sự sống */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(18,{
  moTa:'Tế bào là đơn vị cơ bản của sự sống, hình dạng, kích thước tế bào và đổi đơn vị micrômét.',
  mucTieu:['Nêu được vì sao tế bào là đơn vị cơ bản của sự sống.','Nêu được ví dụ về hình dạng, kích thước tế bào.','Đổi được µm và mm trong bài tính đơn giản.'],
  lyThuyet:[
    {t:'Đơn vị cơ bản của sự sống',
     h:'<p>Mọi cơ thể sống đều được cấu tạo từ <b>tế bào</b>. Tế bào thực hiện đủ các quá trình sống: trao đổi chất, lớn lên, sinh sản, cảm ứng.</p><p>Có cơ thể chỉ gồm một tế bào (vi khuẩn, trùng roi), có cơ thể gồm rất nhiều tế bào (con voi, cây bàng).</p>',
     hoi:{q:'Cơ thể nào chỉ gồm một tế bào?',o:['Con kiến','Cây rêu','Trùng giày','Con giun đất'],d:2,g:'Trùng giày là sinh vật đơn bào.'}},
    {t:'Hình dạng tế bào',
     h:bang(['Tế bào','Hình dạng','Hợp với'],[['Hồng cầu','hình đĩa','chạy trong mạch máu, chở oxygen'],['Tế bào thần kinh','hình sao, sợi dài','truyền tín hiệu'],['Tế bào vảy hành','nhiều cạnh, xếp sát nhau','che phủ, bảo vệ'],['Tế bào cơ','hình sợi','co, dãn']]),
     hoi:{q:'Sợi dài của tế bào thần kinh giúp nó',o:['truyền tín hiệu đi xa','chứa nhiều nước','quang hợp','chở oxygen'],d:0,g:'Hình dạng phù hợp với chức năng.'}},
    {t:'Kích thước tế bào',
     h:'<p>Đa số tế bào rất nhỏ, phải dùng <b>kính hiển vi</b>. Một số ít thấy được bằng mắt thường: trứng cá, tép bưởi, lòng đỏ trứng gà.</p>'+y([['Vi khuẩn','khoảng 1 đến 5 µm'],['Tế bào động vật, thực vật','khoảng 10 đến 100 µm'],['Đổi đơn vị','1 mm = 1 000 µm']]),
     saiHay:'Nghĩ voi to vì tế bào của voi to. Voi có <b>nhiều tế bào hơn</b>, còn từng tế bào thì xấp xỉ của chuột.',
     hoi:{q:'Sắp theo thứ tự lớn dần:',o:['trứng cá, vi khuẩn, tế bào lá','tế bào lá, vi khuẩn, trứng cá','trứng cá, tế bào lá, vi khuẩn','vi khuẩn, tế bào lá, trứng cá'],d:3,g:'Vi khuẩn nhỏ nhất, trứng cá thấy được bằng mắt thường.'}},
  ],
  nhoNhanh:[['Tế bào','Đơn vị cơ bản của sự sống'],['Đơn bào','Cơ thể có một tế bào'],['Kích thước','Đa số phải dùng kính hiển vi'],['1 mm','1 000 µm'],['Hồng cầu','Hình đĩa'],['Voi to hơn chuột','Vì nhiều tế bào hơn']],
  dang:[
    {t:'Khái niệm, hình dạng, kích thước',ids:['kn','hd','hs','ss','zc','th','zd'],
     nhan:'Hỏi vai trò của tế bào, hình dạng ứng với tế bào nào, so sánh kích thước.',
     cach:['Gắn hình dạng với chức năng.','Nhớ thứ tự: vi khuẩn, tế bào động vật và thực vật, trứng cá, trứng gà.'],
     vd:{de:'Vì sao gọi tế bào là đơn vị cơ bản của sự sống?',giai:['Mọi cơ thể đều cấu tạo từ tế bào.','Tế bào thực hiện đủ các quá trình sống.']},
     sai:'Cho rằng mọi tế bào đều phải dùng kính hiển vi mới thấy.'},
    {t:'Tính với kích thước tế bào',ids:['xep'],
     nhan:'Cho chiều dài một tế bào và chiều dài cả hàng.',
     cach:['Đổi về cùng đơn vị µm.','Lấy chiều dài hàng chia cho chiều dài một tế bào.'],
     vd:{de:'Tế bào dài 20 µm xếp nối nhau thành hàng 1 mm. Có bao nhiêu tế bào?',giai:['1 mm = 1 000 µm.','1 000 : 20 = 50 tế bào.']},
     sai:'Đổi 1 mm = 100 µm.'},
  ],
  giai:{xep:'Đổi mm ra µm rồi chia cho chiều dài một tế bào.'},
},6);
