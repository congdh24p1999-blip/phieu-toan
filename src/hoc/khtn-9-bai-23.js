/* Bài học: Khoa học tự nhiên 9, Bài 23. Alkane */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(23,{
  sim:'hoa-alkane',
  moTa:'Hydrocarbon no mạch hở: công thức chung, tên gọi, phản ứng cháy và vai trò làm nhiên liệu của alkane.',
  mucTieu:['Nhận ra alkane và gọi tên một số alkane đơn giản.','Viết được phương trình đốt cháy alkane.','Tính được nhiệt lượng toả ra khi đốt gas.'],
  lyThuyet:[
    {t:'Khái niệm alkane',
     h:'<p>Hydrocarbon chỉ chứa C và H. <b>Alkane</b> là hydrocarbon mạch hở, phân tử chỉ có <b>liên kết đơn</b>, công thức chung C<sub>n</sub>H<sub>2n+2</sub> (n ≥ 1).</p>'+y([['CH4','methane'],['C2H6','ethane'],['C3H8','propane'],['C4H10','butane'],['C5H12','pentane']]),
     hoi:{q:'Chất nào là alkane?',o:['C2H4','C3H8','C6H6','C3H6'],d:1,g:'3 C thì alkane có 2 · 3 + 2 = 8 H.'}},
    {t:'Phản ứng cháy',
     h:'<p>Alkane cháy toả nhiều nhiệt, tạo CO2 và H2O:</p>'+giua('CH4 + 2O2 ->{t°} CO2 + 2H2O')+giua('2C4H10 + 13O2 ->{t°} 8CO2 + 10H2O')+'<p>Khi thiếu oxygen, sản phẩm có CO rất độc và muội than.</p>',
     hoi:{q:'Đốt cháy alkane trong oxygen dư thu được',o:['CO và H2','C và H2O','CO2 và H2','CO2 và H2O'],d:3,g:'C cháy thành CO2, H thành H2O.'}},
    {t:'Alkane làm nhiên liệu',
     h:'<p>Khí thiên nhiên chủ yếu là methane. Gas trong bình và bật lửa chủ yếu là propane và butane. Xăng, dầu, nến paraffin chứa các alkane có nhiều carbon hơn.</p><p><b>An toàn:</b> ngửi thấy mùi gas thì khoá van bình, mở cửa cho thoáng, không bật lửa và không bật tắt công tắc điện.</p>',
     saiHay:'Bật quạt điện để đuổi khí gas. Tia lửa ở công tắc có thể gây nổ.',
     hoi:{q:'Phát hiện rò rỉ gas, việc nên làm là',o:['khoá van, mở cửa','bật quạt điện','bật lửa kiểm tra','bật đèn tìm chỗ rò'],d:0,g:'Khoá nguồn khí và thông gió, tránh mọi tia lửa.'}},
  ],
  nhoNhanh:[['Alkane','Mạch hở, chỉ có liên kết đơn'],['Số nguyên tử H','2 · số C + 2'],['4 chất đầu','Methane, ethane, propane, butane'],['Cháy','Số mol CO2 nhỏ hơn số mol H2O'],['Gas','Propane và butane'],['Thiếu oxygen','Sinh ra CO độc']],
  dang:[
    {t:'Nhận biết, tên gọi, ứng dụng, an toàn',ids:['ak','la','ten','hinh','ct','chay','nb','tn1','ud','sh','dem','but','bang'],
     nhan:'Hỏi chất nào là alkane, tên, số nguyên tử H, cách dùng gas an toàn.',
     cach:['Kiểm tra số H = 2 · số C + 2.','Có dấu “=” trong công thức cấu tạo thì không phải alkane.'],
     vd:{de:'Alkane có 6 nguyên tử C có công thức phân tử là gì?',giai:['H: 2 · 6 + 2 = 14.','C6H14.']},
     sai:'Quên cộng 2 khi tính số nguyên tử H.'},
    {t:'Tính theo phản ứng cháy',ids:['v','o2','q1','qg','gas','tim'],
     nhan:'Cho lượng alkane đem đốt, hỏi thể tích khí, nhiệt lượng, hoặc cho CO2 rồi tìm alkane.',
     cach:['Tính số mol alkane.','n(CO2) = số C · n(alkane).','Nhiệt lượng = số mol · nhiệt toả ra của 1 mol.','Tìm alkane: số C = n(CO2) : n(alkane).'],
     vd:{de:'Đốt 0,1 mol propane C3H8. Tính thể tích CO2 (đkc).',giai:['n(CO2) = 3 · 0,1 = 0,3 mol.','V = 0,3 · 24,79 ≈ 7,44 L.']},
     sai:'Lấy nhiệt toả ra của 1 mol nhân thẳng với số gam.'},
  ],
  giai:{sh:'Số nguyên tử H của alkane bằng 2 lần số C cộng 2.',v:'Đọc hệ số của khí cần tìm trong phương trình.',o2:'Đọc hệ số của alkane và của O2 trong phương trình.',q1:'Đổi khối lượng alkane ra mol.',qg:'Chia nhiệt toả ra của 1 mol cho khối lượng 1 mol.',gas:'Tỉ lệ thể tích khí cũng là tỉ lệ số mol.',tim:'Số nguyên tử C bằng số mol CO2 chia số mol alkane.'},
},9);
