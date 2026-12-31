/* Bài học: Khoa học tự nhiên 7, Bài 19. Từ trường */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(19,{
  moTa:'Từ trường quanh nam châm, dòng điện và Trái Đất; từ phổ, đường sức từ và cách dùng la bàn.',
  mucTieu:['Biết từ trường tồn tại ở đâu và cách nhận biết.','Đọc được hình đường sức từ.','Dùng được la bàn để tìm phương hướng.'],
  lyThuyet:[
    {t:'Từ trường',
     h:'<p>Không gian xung quanh <b>nam châm</b>, xung quanh <b>dây dẫn có dòng điện</b> và xung quanh <b>Trái Đất</b> có từ trường. Từ trường tác dụng lực lên kim nam châm hoặc vật liệu từ đặt trong nó.</p><p>Thí nghiệm Oersted: cho dòng điện chạy qua dây dẫn đặt gần kim nam châm thì kim bị lệch đi.</p>',
     hoi:{q:'Dụng cụ đơn giản để nhận biết từ trường là',o:['nhiệt kế','ampe kế','kim nam châm','lực kế'],d:2,g:'Kim lệch khỏi hướng Bắc – Nam thì ở đó có từ trường khác tác dụng.'}},
    {t:'Từ phổ và đường sức từ',
     h:'<p><b>Từ phổ</b> là hình ảnh các đường mạt sắt quanh nam châm. Vẽ các đường nối theo mạt sắt được <b>đường sức từ</b>.</p><ul><li>Bên ngoài nam châm, đường sức từ đi <b>ra từ cực Bắc, vào cực Nam</b>.</li><li>Chỗ đường sức dày thì từ trường mạnh, chỗ thưa thì yếu.</li></ul>',
     saiHay:'Vẽ mũi tên đi ra từ cực Nam. Hãy nhớ: ra Bắc, vào Nam.',
     hoi:{q:'Từ trường của thanh nam châm mạnh nhất ở',o:['gần hai cực','chính giữa thanh','rất xa thanh','mọi nơi như nhau'],d:0,g:'Ở hai cực mạt sắt dày nhất.'}},
    {t:'Từ trường Trái Đất và la bàn',
     h:'<p>Trái Đất như một nam châm khổng lồ nên kim la bàn luôn chỉ hướng Bắc – Nam. Cực từ và cực địa lí không trùng nhau.</p><p>Kí hiệu trên la bàn: N bắc, S nam, E đông, W tây; NE đông bắc, SE đông nam, SW tây nam, NW tây bắc.</p><p>Cách dùng: đặt la bàn nằm ngang, xa nam châm và đồ sắt thép, xoay cho vạch N trùng đầu bắc của kim rồi đọc hướng.</p>',
     hoi:{q:'Trên la bàn, SE chỉ hướng',o:['tây nam','đông bắc','tây bắc','đông nam'],d:3,g:'S là nam, E là đông.'}},
  ],
  nhoNhanh:[['Có từ trường','Quanh nam châm, dòng điện, Trái Đất'],['Nhận biết','Kim nam châm'],['Đường sức từ','Ra cực Bắc, vào cực Nam'],['Đường sức dày','Từ trường mạnh'],['N, E, S, W','Bắc, đông, nam, tây'],['Dùng la bàn','Để xa nam châm, đồ sắt thép']],
  dang:[
    {t:'Từ trường, từ phổ, đường sức từ',ids:['tr','nb','oe','ra','ph','mn','cuc','man','tsl','dem2','d1','tn1'],
     nhan:'Hỏi ở đâu có từ trường, chiều đường sức, chỗ nào từ trường mạnh.',
     cach:['Mũi tên đi ra từ đầu nào thì đầu đó là cực Bắc.','Đếm độ dày của đường sức để so mạnh, yếu.'],
     vd:{de:'Đường sức từ đi vào đầu A của thanh nam châm. A là cực nào?',giai:['Đường sức đi vào cực Nam.','A là cực Nam.']},
     sai:'Cho rằng quanh dây dẫn có dòng điện thì không có từ trường.'},
    {t:'Từ trường Trái Đất, la bàn',ids:['ds','la','dl','kh','gc','hd','dem1','d2'],
     nhan:'Hỏi vì sao kim la bàn chỉ hướng Bắc – Nam, kí hiệu, góc giữa các hướng.',
     cach:['Vẽ nhanh tám hướng: N, NE, E, SE, S, SW, W, NW.','Hai hướng liền nhau lệch 45°.'],
     vd:{de:'Góc nhỏ nhất giữa hướng đông và hướng tây bắc là bao nhiêu?',giai:['Từ NW qua N, NE đến E có 3 khoảng.','3 · 45° = 135°.']},
     sai:'Đổi chỗ E (đông) và W (tây).'},
  ],
  giai:{gc:'Đếm số khoảng 45° giữa hai hướng.',tsl:'Lấy số đường sức ở hai vùng chia cho nhau.',hd:'So quãng đường đã đi với đường thẳng nối hai điểm.'},
},7);
