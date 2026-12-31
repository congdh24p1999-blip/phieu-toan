/* Bài học: Khoa học tự nhiên 9, Bài 33. Sơ lược về hoá học vỏ Trái Đất và khai thác tài nguyên từ vỏ Trái Đất */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(33,{
  moTa:'Hàm lượng các nguyên tố trong vỏ Trái Đất, các dạng chất chủ yếu và khai thác tài nguyên hợp lí.',
  mucTieu:['Kể được các nguyên tố nhiều nhất trong vỏ Trái Đất.','Nêu được các dạng chất chính và ứng dụng.','Trình bày được lợi ích của khai thác tiết kiệm, tái chế.'],
  lyThuyet:[
    {t:'Thành phần vỏ Trái Đất',
     h:'<p>Vỏ Trái Đất là lớp ngoài cùng, rất mỏng so với bán kính Trái Đất. Nhiều nhất là <b>oxygen</b> (khoảng 46%), rồi đến <b>silicon</b> (khoảng 28%), nhôm (khoảng 8%), sắt (khoảng 5%), calcium (khoảng 4%).</p>',
     hoi:{q:'Hai nguyên tố nhiều nhất trong vỏ Trái Đất là',o:['Fe và Al','O và Si','Si và Fe','O và H'],d:1,g:'O khoảng 46%, Si khoảng 28%.'}},
    {t:'Các dạng chất chủ yếu',
     h:y([['Oxide','cát thạch anh SiO2, quặng bauxite Al2O3, quặng hematite Fe2O3'],['Muối','đá vôi CaCO3, muối mỏ NaCl, silicate'],['Nhiên liệu','than, dầu mỏ, khí thiên nhiên']]),
     hoi:{q:'Thành phần chính của cát trắng là',o:['CaCO3','NaCl','Al2O3','SiO2'],d:3,g:'Silicon dioxide, dùng làm thuỷ tinh.'}},
    {t:'Khai thác và sử dụng',
     h:'<p>Khai thác đem lại nguyên liệu, nhiên liệu, việc làm; nhưng tài nguyên <b>có hạn</b>, khai thác gây ô nhiễm, sạt lở, mất rừng.</p><p>Tái chế kim loại, giấy, nhựa giúp giữ tài nguyên, giảm năng lượng, giảm rác. Tái chế nhôm tốn ít năng lượng hơn rất nhiều so với sản xuất từ quặng.</p>',
     saiHay:'Cho rằng khoáng sản tự sinh ra kịp với tốc độ khai thác.',
     hoi:{q:'Lợi ích của tái chế vỏ lon nhôm là',o:['tiết kiệm quặng và năng lượng','làm nhôm nặng hơn','tạo ra nhiều CO2 hơn','không có lợi ích'],d:0,g:'Tránh được công đoạn điện phân tốn nhiều điện.'}},
  ],
  nhoNhanh:[['Nhiều nhất','O, Si, Al, Fe, Ca'],['Đá vôi, phấn, cẩm thạch','CaCO3'],['Cát thạch anh','SiO2'],['Bauxite','Al2O3'],['Dạng chất chủ yếu','Oxide và muối']],
  dang:[
    {t:'Thành phần, tài nguyên, phát triển bền vững',ids:['vo','cb','nl','bd','qg','nb','vd','dem','bang'],
     nhan:'Đọc biểu đồ hàm lượng, tên khoáng vật, biện pháp tiết kiệm tài nguyên.',
     cach:['Nhớ thứ tự O, Si, Al, Fe, Ca.','Ghép quặng với thành phần chính.'],
     vd:{de:'Đá phấn và đá hoa có điểm gì chung?',giai:['Thành phần chính đều là CaCO3.']},
     sai:'Cho rằng sắt là nguyên tố nhiều nhất trong vỏ Trái Đất.'},
    {t:'Tính hàm lượng, khối lượng kim loại',ids:['hl','tg','al','tc','kt'],
     nhan:'Có phần trăm khối lượng, khối lượng quặng, hiệu suất.',
     cach:['Khối lượng nguyên tố = khối lượng vỏ · phần trăm.','Từ quặng: nhân phần trăm oxide, đổi oxide ra kim loại, nhân hiệu suất.','Al2O3: 102 phần cho 54 phần Al.'],
     vd:{de:'100 kg vỏ Trái Đất có 8% nhôm chứa bao nhiêu nhôm?',giai:['100 · 0,08 = 8 kg.']},
     sai:'Bỏ qua phần trăm Al2O3 trong quặng.'},
  ],
  giai:{hl:'Nhân khối lượng với hàm lượng phần trăm.',tg:'Cộng hai hàm lượng.',al:'Tính Al2O3 trong quặng, rồi nhôm, rồi nhân hiệu suất.',tc:'Đổi gam ra kilôgam.'},
},9);
