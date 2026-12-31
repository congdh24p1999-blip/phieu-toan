/* Bài học: Khoa học tự nhiên 8, Bài 8. Acid */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(8,{
  moTa:'Khái niệm acid, tính chất hoá học, ứng dụng của hydrochloric acid, sulfuric acid, acetic acid và bài tập với kim loại.',
  mucTieu:['Nêu được khái niệm acid và gốc acid.','Viết được phương trình acid tác dụng với kim loại.','Nêu được cách pha loãng sulfuric acid an toàn.'],
  lyThuyet:[
    {t:'Acid là gì?',
     h:'<p>Phân tử acid có <b>nguyên tử hydrogen liên kết với gốc acid</b>. Khi tan trong nước, acid tạo ra ion H+.</p>'+bang(['Acid','Tên','Gốc acid'],[['HCl','hydrochloric acid','–Cl'],['H2SO4','sulfuric acid','=SO4'],['HNO3','nitric acid','–NO3'],['H3PO4','phosphoric acid','≡PO4'],['CH3COOH','acetic acid','–OOCCH3']]),
     hoi:{q:'Chất nào là acid?',o:['NaOH','NaCl','H2SO4','CaO'],d:2,g:'Có H liên kết với gốc sulfate.'}},
    {t:'Tính chất hoá học',
     h:'<ul><li>Làm <b>quỳ tím chuyển đỏ</b>.</li><li>Tác dụng với nhiều kim loại (Mg, Al, Zn, Fe…) tạo muối và khí H2:</li></ul>'+giua('Zn + 2HCl → ZnCl2 + H2')+giua('Fe + H2SO4 → FeSO4 + H2')+'<p>Với dung dịch HCl và H2SO4 loãng, sắt tạo muối <b>sắt hoá trị II</b>. Đồng, bạc không phản ứng.</p>',
     saiHay:'Viết Fe + HCl tạo FeCl3. Đúng là FeCl2.',
     hoi:{q:'Kim loại nào không tác dụng với dung dịch HCl?',o:['Cu','Zn','Mg','Fe'],d:0,g:'Đồng không đẩy được hydrogen ra khỏi acid.'}},
    {t:'Một số acid quan trọng',
     h:y([['HCl','tẩy gỉ thép, điều chế chất khác; có trong dịch vị dạ dày'],['H2SO4','sản xuất phân bón, chất tẩy rửa, tơ sợi, sơn'],['CH3COOH','có trong giấm ăn (khoảng 2 – 5%)']])+'<p><b>Pha loãng H2SO4 đặc:</b> rót từ từ <b>acid vào nước</b> và khuấy nhẹ. Tuyệt đối không làm ngược lại vì nước sôi đột ngột, acid bắn ra gây bỏng.</p>',
     hoi:{q:'Khi pha loãng sulfuric acid đặc phải',o:['rót nước vào acid','trộn nhanh hai chất','đun nóng acid trước','rót từ từ acid vào nước'],d:3,g:'Nước nhiều sẽ nhận nhiệt toả ra, không sôi bắn.'}},
  ],
  nhoNhanh:[['Quỳ tím','Chuyển đỏ'],['Acid + kim loại','Muối + H2'],['Sắt với HCl','Tạo FeCl2'],['Cu, Ag','Không phản ứng với HCl, H2SO4 loãng'],['Pha loãng H2SO4','Rót acid vào nước'],['Giấm ăn','Acetic acid']],
  dang:[
    {t:'Nhận biết acid, tên gọi, ứng dụng',ids:['ac','pl','chat','udl','ten','nh','goc','tc','tnpl','tt','soO','pt','dem','h2so4','giam'],
     nhan:'Hỏi chất nào là acid, tên, công thức muối, cách dùng an toàn.',
     cach:['Tìm H đứng đầu công thức, liên kết với gốc acid.','Lập công thức muối theo hoá trị của kim loại và gốc acid.'],
     vd:{de:'Viết công thức muối của Al (III) với gốc SO4 (II).',giai:['Quy tắc hoá trị: Al có 2, SO4 có 3.','Al2(SO4)3.']},
     sai:'Coi mọi chất có H là acid, ví dụ H2O, NH3.'},
    {t:'Acid tác dụng với kim loại',ids:['ptr','sp','h2','muoi','vdd','cph','du','kl','hh','tnzn','tinh'],
     nhan:'Cho khối lượng kim loại, hỏi khí, muối, lượng acid hoặc tên kim loại.',
     cach:['Viết phương trình, chú ý hệ số của HCl là 2 khi kim loại hoá trị II.','n(H2) = n(kim loại hoá trị II).','Tìm kim loại: M = m : n.'],
     vd:{de:'Hoà tan 4,8 g kim loại R hoá trị II trong HCl được 0,2 mol H2. R là gì?',giai:['n(R) = 0,2 mol.','M = 4,8 : 0,2 = 24, là Mg.']},
     sai:'Quên hệ số 2 của HCl nên tính thiếu một nửa lượng acid.'},
  ],
  giai:{pl:'Tìm chất có hydrogen liên kết với gốc acid. =>',chat:'Chọn các dung dịch chứa acid. =>',udl:'Chọn các ứng dụng của sulfuric acid. =>',h2:'Kim loại hoá trị II: số mol H2 bằng số mol kim loại.',muoi:'Số mol muối bằng số mol kim loại.',vdd:'1 mol kim loại hoá trị II cần 2 mol HCl.',cph:'Tính khối lượng HCl trước, sau đó tính khối lượng dung dịch.',soO:'Cộng các chỉ số, không ghi chỉ số là 1.',pt:'Lấy khối lượng nguyên tố trong 1 mol chia khối lượng mol.',du:'Xem acid hay kim loại hết trước.',kl:'Khối lượng mol bằng khối lượng chia số mol.',hh:'Tổng số mol hai kim loại bằng số mol H2.'},
},8);
