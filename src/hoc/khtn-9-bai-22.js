/* Bài học: Khoa học tự nhiên 9, Bài 22. Giới thiệu về hợp chất hữu cơ */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(22,{
  moTa:'Khái niệm hợp chất hữu cơ, công thức phân tử, công thức cấu tạo và phân loại hydrocarbon, dẫn xuất.',
  mucTieu:['Nhận ra hợp chất hữu cơ trong một dãy chất.','Phân biệt được công thức phân tử và công thức cấu tạo.','Phân loại được hydrocarbon và dẫn xuất của hydrocarbon.'],
  lyThuyet:[
    {t:'Hợp chất hữu cơ là gì?',
     h:'<p>Hợp chất hữu cơ là hợp chất của <b>carbon</b>, trừ CO, CO2, muối carbonate (như CaCO3) và một số chất khác. Hoá học hữu cơ là ngành nghiên cứu các hợp chất này.</p><p>Hợp chất hữu cơ có trong cơ thể sinh vật, lương thực, thuốc, nhựa, xăng…</p>',
     saiHay:'Thấy có carbon là xếp vào hữu cơ. CO2, Na2CO3 là hợp chất vô cơ.',
     hoi:{q:'Chất nào là hợp chất hữu cơ?',o:['CaCO3','CO2','C2H5OH','NaCl'],d:2,g:'CO2 và muối carbonate là ngoại lệ, thuộc hợp chất vô cơ.'}},
    {t:'Công thức phân tử, công thức cấu tạo',
     h:'<ul><li><b>Công thức phân tử</b> cho biết thành phần nguyên tố và số nguyên tử, ví dụ C2H6O.</li><li><b>Công thức cấu tạo</b> cho biết trật tự và cách liên kết, ví dụ CH3–CH2–OH.</li></ul><p>Trong hợp chất hữu cơ, C có hoá trị IV, O hoá trị II, H hoá trị I. Cùng công thức phân tử nhưng cấu tạo khác nhau thì là các chất khác nhau: CH3–CH2–OH và CH3–O–CH3.</p>',
     hoi:{q:'Hoá trị của carbon trong hợp chất hữu cơ là',o:['I','II','III','IV'],d:3,g:'Mỗi nguyên tử carbon tạo bốn liên kết.'}},
    {t:'Phân loại',
     h:y([['Hydrocarbon','chỉ gồm C và H: CH4, C2H4, C6H6'],['Dẫn xuất của hydrocarbon','ngoài C còn có O, N, Cl…: C2H5OH, CH3Cl, CH3NH2']]),
     hoi:{q:'Chất nào là hydrocarbon?',o:['C4H10','CH3Cl','CH3COOH','C6H12O6'],d:0,g:'Chỉ có C và H.'}},
  ],
  nhoNhanh:[['Hữu cơ','Hợp chất của carbon, trừ CO, CO2, muối carbonate…'],['Hydrocarbon','Chỉ có C, H'],['Dẫn xuất','Có thêm O, N, Cl…'],['Hoá trị','C: IV, O: II, H: I'],['Phần trăm khối lượng','Số nguyên tử · khối lượng nguyên tử : khối lượng phân tử · 100%']],
  dang:[
    {t:'Nhận biết, phân loại, đọc công thức',ids:['hc','hco','hyd','dx','ctpt','day','hinh','cung','nb','ud','dem2','lk','dem','ba'],
     nhan:'Cho dãy chất, hỏi chất nào là hữu cơ, hydrocarbon, dẫn xuất; đếm liên kết, so công thức phân tử.',
     cach:['Loại chất không có C, rồi loại CO, CO2, muối carbonate.','Chỉ C và H: hydrocarbon. Có nguyên tố khác: dẫn xuất.','So công thức phân tử: đếm tổng C, H, O của từng chất.'],
     vd:{de:'CH3–CH2–CH2–OH có công thức phân tử là gì?',giai:['C: 3; H: 3 + 2 + 2 + 1 = 8; O: 1.','C3H8O.']},
     sai:'Quên nguyên tử H trong nhóm OH.'},
    {t:'Tính toán về thành phần, đốt cháy',ids:['ngt','pt','tim','dot','pt2'],
     nhan:'Cho phần trăm khối lượng hoặc khối lượng CO2, H2O khi đốt cháy.',
     cach:['Từ CO2: n(C) = n(CO2). Từ H2O: n(H) = 2 · n(H2O).','Khối lượng O trong chất = m(chất) − m(C) − m(H).','Số nguyên tử = số mol nguyên tố : số mol chất.'],
     vd:{de:'Đốt 0,1 mol hydrocarbon X được 0,3 mol CO2 và 0,4 mol H2O. Tìm X.',giai:['C: 0,3 : 0,1 = 3.','H: 2 · 0,4 : 0,1 = 8.','X là C3H8.']},
     sai:'Lấy n(H) bằng n(H2O), quên mỗi phân tử nước có 2 nguyên tử H.'},
  ],
  giai:{ngt:'Tìm số mol của X, rồi số mol C và H từ CO2 và H2O.',dem2:'Loại hợp chất không chứa C, loại CO, CO2 và muối carbonate. =>',pt:'Tính khối lượng mol của X trước.',lk:'Đếm liên kết đơn, nhớ mỗi C có bốn liên kết.',tim:'Lấy phần khối lượng của C chia cho 12.',dot:'Số mol CO2 bằng số mol nguyên tử C.'},
},9);
