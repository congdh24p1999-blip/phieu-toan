/* Bài học: Khoa học tự nhiên 9, Bài 24. Alkene */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(24,{
  moTa:'Alkene, ethylene với liên kết đôi, phản ứng cộng bromine, trùng hợp, đốt cháy và ứng dụng.',
  mucTieu:['Nhận ra alkene và viết được công thức chung.','Viết được phương trình cháy, cộng bromine, trùng hợp của ethylene.','Phân biệt được ethylene với alkane bằng nước bromine.'],
  lyThuyet:[
    {t:'Alkene và ethylene',
     h:'<p><b>Alkene</b> là hydrocarbon mạch hở, phân tử có <b>một liên kết đôi C=C</b>, công thức chung C<sub>n</sub>H<sub>2n</sub> (n ≥ 2). Chất đầu dãy là <b>ethylene</b> CH2=CH2, tiếp theo là propylene CH2=CH–CH3.</p><p>Trong liên kết đôi có một liên kết kém bền, dễ đứt ra khi phản ứng.</p>',
     hoi:{q:'Alkene có 4 nguyên tử C thì có số nguyên tử H là',o:['8','10','6','4'],d:0,g:'Số H gấp đôi số C.'}},
    {t:'Tính chất hoá học của ethylene',
     h:'<ul><li><b>Cháy:</b> C2H4 + 3O2 ->{t°} 2CO2 + 2H2O.</li><li><b>Làm mất màu nước bromine (phản ứng cộng):</b> CH2=CH2 + Br2 -> CH2Br–CH2Br.</li><li><b>Trùng hợp:</b> nhiều phân tử ethylene cộng liên tiếp vào nhau tạo polyethylene (PE) gồm các mắt xích –CH2–CH2–.</li></ul>',
     saiHay:'Cho rằng methane cũng làm mất màu nước bromine. Alkane không có liên kết đôi nên không phản ứng.',
     hoi:{q:'Chất làm mất màu nước bromine là',o:['methane','ethane','ethylene','butane'],d:2,g:'Phân tử ethylene có liên kết đôi C=C.'}},
    {t:'Điều chế và ứng dụng',
     h:'<p>Trong phòng thí nghiệm: đun ethylic alcohol với H2SO4 đặc, C2H5OH ->{t°} C2H4 + H2O.</p><p>Ứng dụng: sản xuất nhựa PE, ethylic alcohol, acetic acid; kích thích quả mau chín.</p>',
     hoi:{q:'Trùng hợp ethylene thu được',o:['ethane','polyethylene','ethylic alcohol','propylene'],d:1,g:'Sản phẩm là PE, dùng làm túi nilon, màng bọc.'}},
  ],
  nhoNhanh:[['Alkene','Mạch hở, một liên kết đôi, số H gấp đôi số C'],['Thuốc thử','Nước bromine mất màu'],['Đốt cháy','n(CO2) = n(H2O)'],['Trùng hợp','Khối lượng polymer = khối lượng ethylene phản ứng'],['Mắt xích PE','–CH2–CH2–, 28 amu']],
  dang:[
    {t:'Nhận biết alkene, tính chất, phân biệt chất',ids:['ae','la','br','ct','sp','pb','nb','tn1','vd','dem','tn'],
     nhan:'Hỏi chất nào là alkene, chất nào làm mất màu nước bromine, sản phẩm phản ứng.',
     cach:['Tìm liên kết C=C.','Có C=C: cộng bromine, trùng hợp được.','Không có C=C: không làm mất màu nước bromine.'],
     vd:{de:'Nêu cách phân biệt hai bình khí propane và propylene.',giai:['Dẫn từng khí qua nước bromine.','Khí làm mất màu là propylene, khí còn lại là propane.']},
     sai:'Viết sản phẩm cộng bromine vẫn còn liên kết đôi.'},
    {t:'Bài tính về ethylene',ids:['brom','chay','hh','pe','n','ruou','so2'],
     nhan:'Có thể tích khí, khối lượng bromine, hiệu suất trùng hợp hoặc khối lượng phân tử PE.',
     cach:['Đổi thể tích ra mol: chia cho 24,79.','1 mol C2H4 phản ứng với 1 mol Br2.','Có hiệu suất thì nhân phần trăm vào sản phẩm.','Số mắt xích = khối lượng phân tử PE : 28.'],
     vd:{de:'Hỗn hợp 0,2 mol gồm CH4 và C2H4 phản ứng vừa đủ với 16 g Br2. Tính phần trăm thể tích C2H4.',giai:['n(Br2) = 16 : 160 = 0,1 mol nên n(C2H4) = 0,1 mol.','0,1 : 0,2 · 100% = 50%.']},
     sai:'Tính cả methane vào phản ứng với bromine.'},
  ],
  giai:{brom:'1 mol ethylene cộng 1 mol bromine.',chay:'1 mol ethylene cần 3 mol O2, tạo 2 mol CO2.',hh:'Chỉ ethylene phản ứng với bromine.',pe:'Khối lượng polymer bằng khối lượng ethylene đã phản ứng.',n:'Mỗi mắt xích –CH2–CH2– có khối lượng 28 amu. =>',ruou:'28 phần khối lượng ethylene tạo 46 phần ethylic alcohol.'},
},9);
