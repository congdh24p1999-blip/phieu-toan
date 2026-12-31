/* Bài học: Khoa học tự nhiên 9, Bài 34. Khai thác đá vôi. Công nghiệp silicate */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(34,{
  moTa:'Đá vôi và ứng dụng, sản xuất vôi, đồ gốm, thuỷ tinh, xi măng cùng tác động môi trường.',
  mucTieu:['Nêu được nguồn đá vôi và ứng dụng.','Trình bày được nguyên liệu, công đoạn chính làm gốm, thuỷ tinh, xi măng.','Tính được bài nung vôi có hiệu suất.'],
  lyThuyet:[
    {t:'Đá vôi',
     h:'<p>Thành phần chính là CaCO3. Dùng làm đường, đổ bê tông, sản xuất xi măng, khử chua đất, sản xuất vôi:</p>'+giua('CaCO3 ->{t°} CaO + CO2')+'<p>Hang động và thạch nhũ: nước có CO2 hoà tan đá vôi thành Ca(HCO3)2, về sau lại phân huỷ tạo kết tủa CaCO3.</p>',
     hoi:{q:'Nung đá vôi thu được vôi sống có công thức',o:['Ca(OH)2','CaCO3','CaO','CaSO4'],d:2,g:'Ca(OH)2 là vôi tôi.'}},
    {t:'Công nghiệp silicate',
     h:bang(['Sản phẩm','Nguyên liệu','Công đoạn chính'],[['Gốm, sứ','đất sét, thạch anh, feldspar','nhào, tạo hình, phơi, nung'],['Thuỷ tinh','cát trắng, đá vôi, soda','nấu chảy ở nhiệt độ cao, tạo hình'],['Xi măng','đá vôi, đất sét, phụ gia','nung thành clanhke, nghiền với thạch cao']]),
     hoi:{q:'Nguyên liệu sản xuất thuỷ tinh gồm cát trắng, đá vôi và',o:['đất sét','soda','thạch cao','than'],d:1,g:'Soda là Na2CO3.'}},
    {t:'Tác động môi trường',
     h:'<p>Khai thác đá làm thay đổi cảnh quan, sinh bụi, tiếng ồn. Nung vôi, xi măng thải nhiều CO2. Cần lọc bụi, dùng lò kín, trồng cây phục hồi sau khai thác.</p>',
     saiHay:'Cho rằng lò vôi thủ công vô hại vì chỉ dùng đá. Khí CO2, CO và bụi rất nguy hiểm.',
     hoi:{q:'Khí thải nhiều nhất khi nung vôi là',o:['O2','Cl2','NH3','CO2'],d:3,g:'CO2 sinh ra từ phản ứng phân huỷ và từ việc đốt than.'}},
  ],
  nhoNhanh:[['Nung vôi','100 g CaCO3 cho 56 g CaO, 44 g CO2'],['Vôi sống, vôi tôi','CaO; Ca(OH)2'],['Thuỷ tinh','Cát trắng, đá vôi, soda'],['Xi măng','Đá vôi, đất sét'],['Khối lượng giảm khi nung','Là khối lượng CO2 bay đi']],
  dang:[
    {t:'Nguyên liệu, công đoạn, hiện tượng',ids:['sil','ung','ng','hd','nb','tn1','gt','dem','voi','mt'],
     nhan:'Hỏi nguyên liệu từng ngành, ứng dụng đá vôi, phản ứng tạo hang động.',
     cach:['Gốm: đất sét. Thuỷ tinh: cát trắng. Xi măng: đá vôi và đất sét.','Hoà tan đá vôi: tạo Ca(HCO3)2. Tạo nhũ: phản ứng ngược lại.'],
     vd:{de:'Vì sao tượng đài bằng cẩm thạch bị mòn khi có mưa acid?',giai:['Cẩm thạch là CaCO3.','CaCO3 tác dụng với acid trong nước mưa.']},
     sai:'Nhầm vôi sống với đá vôi.'},
    {t:'Bài tính nung vôi, sản xuất',ids:['da','giam','cao','tl','tt','co2','xm','nung'],
     nhan:'Cho khối lượng đá vôi, độ tinh khiết, hiệu suất hoặc độ giảm khối lượng.',
     cach:['Nhân phần trăm CaCO3 trước.','Dùng tỉ lệ 100 : 56 : 44.','Tính sản phẩm: nhân hiệu suất. Tính đá vôi cần dùng: chia hiệu suất.','Độ giảm khối lượng = khối lượng CO2.'],
     vd:{de:'Nung 200 kg CaCO3, hiệu suất 80%. Tính khối lượng CaO.',giai:['Lí thuyết: 200 · 56 : 100 = 112 kg.','Thực tế: 112 · 0,8 = 89,6 kg.']},
     sai:'Coi chất rắn sau nung chỉ gồm CaO, quên đá vôi chưa phân huỷ và tạp chất.'},
  ],
  giai:{da:'100 kg CaCO3 cho 56 kg CaO.',giam:'Khối lượng giảm là khối lượng CO2 bay đi.',cao:'Dùng tỉ lệ 100 : 56 rồi nhân hiệu suất.',tl:'Tính lượng CaO theo lí thuyết trước.',tt:'Phản ứng theo tỉ lệ mol 1 : 1.',co2:'100 kg CaCO3 cho 44 kg CO2.',xm:'Nhân với phần trăm thạch cao.'},
},9);
