/* Bài học: Khoa học tự nhiên 9, Bài 20. Tách kim loại và việc sử dụng hợp kim */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(20,{
  moTa:'Các phương pháp tách kim loại, hợp kim, sản xuất gang, thép và bài toán hiệu suất.',
  mucTieu:['Chọn đúng phương pháp tách kim loại theo mức độ hoạt động.','Phân biệt được gang, thép, đuy-ra, inox.','Tính được khối lượng kim loại có hiệu suất.'],
  lyThuyet:[
    {t:'Tách kim loại',
     h:y([['Hoạt động mạnh (Na, Mg, Al)','<b>điện phân nóng chảy</b>: 2Al2O3 -> 4Al + 3O2'],['Hoạt động trung bình (Zn, Fe)','<b>nhiệt luyện</b>: dùng C, CO khử oxide, vd Fe2O3 + 3CO ->{t°} 2Fe + 3CO2'],['Hoạt động yếu (Ag, Au)','<b>thuỷ luyện</b>: hoà tan rồi dùng kim loại mạnh hơn đẩy ra']])+'<p>Quặng thường gặp: bauxite (Al), hematite (Fe), sphalerite ZnS (Zn). Trước khi tách phải làm giàu quặng.</p>',
     hoi:{q:'Nhôm được tách từ Al2O3 bằng phương pháp',o:['nhiệt luyện','điện phân nóng chảy','thuỷ luyện','chưng cất'],d:1,g:'Nhôm hoạt động mạnh, C và CO không khử được Al2O3.'}},
    {t:'Hợp kim',
     h:'<p>Hợp kim là vật liệu có một kim loại cơ bản và các kim loại hoặc phi kim khác. Hợp kim thường <b>cứng, bền hơn</b> kim loại thành phần.</p>'+y([['Gang','sắt với carbon từ 2% đến 5%, giòn'],['Thép','sắt với carbon dưới 2%, dẻo, bền'],['Inox','thép có thêm Cr, Ni, khó gỉ'],['Đuy-ra','nhôm với Cu, Mn, Mg; nhẹ, bền, làm vỏ máy bay']]),
     hoi:{q:'Hợp kim của sắt chứa 0,8% carbon là',o:['gang','đuy-ra','bauxite','thép'],d:3,g:'Carbon dưới 2% là thép.'}},
    {t:'Sản xuất gang, thép',
     h:'<p><b>Gang:</b> trong lò cao, than cốc cháy cấp nhiệt và tạo CO; CO khử oxide sắt thành sắt; đá vôi giúp tách xỉ.</p><p><b>Thép:</b> oxi hoá bớt C, Si, Mn… trong gang. Khí thải CO, CO2, SO2 phải được xử lí.</p>',
     saiHay:'Cho rằng luyện thép là thêm carbon vào gang. Thật ra là làm <b>giảm</b> carbon.',
     hoi:{q:'Trong lò cao, chất trực tiếp khử oxide sắt là',o:['CO','O2','CaCO3','CO2'],d:0,g:'Than cốc tạo CO, CO khử oxide sắt.'}},
  ],
  nhoNhanh:[['Na, Mg, Al','Điện phân nóng chảy'],['Zn, Fe','Nhiệt luyện với C, CO'],['Ag, Au','Thuỷ luyện'],['Gang, thép','C 2 – 5%; dưới 2%'],['Hiệu suất','Thực tế = lí thuyết · H%']],
  dang:[
    {t:'Phương pháp tách, hợp kim',ids:['tk','dpnc','lahk','qu','pp','hk','nb','al','gt','uu','c','dem','lo'],
     nhan:'Hỏi phương pháp, tên quặng, thành phần và ứng dụng hợp kim.',
     cach:['Xem kim loại đứng đâu trong dãy hoạt động.','Mạnh: điện phân nóng chảy. Trung bình: nhiệt luyện. Yếu: thuỷ luyện.','Phần trăm carbon = m(C) : m(hợp kim) · 100%.'],
     vd:{de:'Mẫu hợp kim sắt 40 g chứa 1,2 g carbon. Đó là gang hay thép?',giai:['1,2 : 40 · 100% = 3%.','Trong khoảng 2 – 5%: gang.']},
     sai:'Tách nhôm bằng CO như tách sắt.'},
    {t:'Tính khối lượng kim loại, hiệu suất',ids:['fe','co','nhom','gang','zn','so2'],
     nhan:'Cho khối lượng quặng, phần trăm oxide, hiệu suất.',
     cach:['Khối lượng oxide = khối lượng quặng · phần trăm.','Tính lượng kim loại theo phương trình (dùng tỉ lệ khối lượng, giữ nguyên đơn vị tấn).','Nhân với hiệu suất.'],
     vd:{de:'Từ 20 tấn quặng chứa 80% Fe2O3, hiệu suất 90%. Tính khối lượng sắt.',giai:['Fe2O3: 20 · 0,8 = 16 tấn.','160 tấn Fe2O3 cho 112 tấn Fe nên 16 tấn cho 11,2 tấn.','Thực tế: 11,2 · 0,9 = 10,08 tấn.']},
     sai:'Chia cho hiệu suất khi tính <b>sản phẩm</b>. Chỉ chia khi tính lượng nguyên liệu cần dùng.'},
  ],
  giai:{dpnc:'Chọn kim loại đứng từ Al trở về trước. =>',lahk:'Hợp kim phải có kim loại cơ bản. =>',fe:'1 mol Fe2O3 cho 2 mol Fe.',co:'Đọc hệ số của CO trong phương trình.',nhom:'Dùng tỉ lệ 102 phần Al2O3 cho 54 phần Al rồi nhân hiệu suất.',gang:'Tính lượng Fe2O3 trong quặng trước.',zn:'Bảo toàn nguyên tố kẽm: 1 mol ZnS cho 1 mol Zn.',c:'Lấy khối lượng carbon chia khối lượng mẫu.'},
},9);
