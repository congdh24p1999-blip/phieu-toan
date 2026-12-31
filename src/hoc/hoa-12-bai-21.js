/* Bài học: Hoá học 12, Bài 21. Hợp kim */
const {bai}=require('./ki-hieu-hoa.js');
module.exports=bai(21,{
  moTa:'Khái niệm, tính chất, thành phần và ứng dụng của hợp kim; gang, thép, hợp kim của nhôm.',
  mucTieu:['Nêu được khái niệm và lí do dùng hợp kim.','Phân biệt được gang và thép.','Nêu được thành phần, ứng dụng một số hợp kim.','Tính được thành phần phần trăm trong hợp kim.'],
  lyThuyet:[
    {t:'Khái niệm và tính chất',
     h:'<p>Hợp kim là vật liệu kim loại chứa <b>một kim loại cơ bản</b> và một số kim loại khác hoặc phi kim.</p><p>Tính chất hoá học tương tự các kim loại thành phần, tính chất vật lí khác nhiều: <b>cứng hơn</b>, kém dẻo hơn, dẫn điện kém hơn, thường nóng chảy ở nhiệt độ thấp hơn.</p>',
     hoi:{q:'So với kim loại thành phần, hợp kim thường',o:['mềm hơn','dẫn điện tốt hơn','nhẹ hơn','cứng hơn'],d:3,g:'Nguyên tử lạ làm các lớp nguyên tử khó trượt lên nhau.'}},
    {t:'Gang và thép',
     h:'<table class="nho"><tr><th scope="row">Gang</th><td>Fe với <b>2 – 5% C</b>; giòn; đúc bệ máy, ống dẫn nước, luyện thép</td></tr><tr><th scope="row">Thép</th><td>Fe với <b>dưới 2% C</b>; dẻo, bền; xây dựng, chế tạo máy</td></tr><tr><th scope="row">Thép không gỉ</th><td>thêm Cr, Ni; dụng cụ y tế, đồ bếp</td></tr></table><p>Luyện thép: oxi hoá bớt C, Si, S, P, Mn trong gang.</p>',
     hoi:{q:'Hàm lượng carbon trong thép là',o:['trên 5%','2 – 5%','dưới 2%','không có'],d:2,g:'Gang chứa nhiều carbon hơn thép.'}},
    {t:'Các hợp kim khác',
     h:'<table class="nho"><tr><th scope="row">Duralumin</th><td>Al, Cu, Mg, Mn: nhẹ, cứng, làm thân máy bay</td></tr><tr><th scope="row">Đồng thau</th><td>Cu – Zn</td></tr><tr><th scope="row">Đồng thiếc (đồng thanh)</th><td>Cu – Sn: đúc tượng, chuông</td></tr><tr><th scope="row">Vàng tây</th><td>Au với Ag, Cu. Vàng 18K: 18/24 = 75% vàng</td></tr></table>',
     saiHay:'Nhầm đồng thau (Cu – Zn) với đồng thiếc (Cu – Sn).',
     hoi:{q:'Duralumin là hợp kim của',o:['iron','aluminium','copper','zinc'],d:1,g:'Nhẹ và cứng nên dùng trong hàng không.'}},
  ],
  nhoNhanh:[['Gang','2 – 5% C'],['Thép','Dưới 2% C'],['Inox','Fe, Cr, Ni'],['Duralumin','Al, Cu, Mg, Mn'],['Đồng thau','Cu – Zn'],['Vàng 18K','75% vàng']],
  dang:[
    {t:'Thành phần, tính chất, ứng dụng',ids:['hk','pl','tp','ud','th','tn1','ds','dem'],
     nhan:'Hỏi tên hợp kim, công dụng, hiện tượng khi cho vào acid.',
     cach:['Nhớ kim loại cơ bản của từng hợp kim.','Xét từng kim loại thành phần khi cho vào acid.'],
     vd:{de:'Cho gang vào HCl dư còn lại chất rắn gì?',giai:['Fe tan hết.','Còn carbon màu đen.']},
     sai:'Cho rằng hợp kim tan hoàn toàn trong HCl.'},
    {t:'Tính thành phần hợp kim',ids:['zn','vang','thep','c'],
     nhan:'Cho khối lượng hợp kim, khí H2, kết tủa CaCO3.',
     cach:['Đồng thau trong HCl: chỉ Zn phản ứng.','Đốt thép: n(C) = n(CO2) = n(CaCO3).'],
     vd:{de:'Đốt 5 g thép được 0,5 g CaCO3. Tính %C.',giai:['n(C) = 0,005 mol, m = 0,06 g.','1,2%.']},
     sai:'Tính cả Cu phản ứng với HCl.'},
  ],
  giai:{zn:'Chỉ Zn phản ứng với HCl.',vang:'Vàng 24K là vàng nguyên chất, số K chia cho 24 ra phần vàng.',thep:'Cộng phần trăm hai kim loại rồi nhân khối lượng thép.',c:'Bảo toàn carbon: số mol C bằng số mol CaCO3.'},
},12);
