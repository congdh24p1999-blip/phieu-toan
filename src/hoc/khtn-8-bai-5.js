/* Bài học: Khoa học tự nhiên 8, Bài 5. Định luật bảo toàn khối lượng và phương trình hoá học */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(5,{
  moTa:'Định luật bảo toàn khối lượng, cách lập phương trình hoá học và ý nghĩa của phương trình.',
  mucTieu:['Phát biểu và áp dụng được định luật bảo toàn khối lượng.','Lập được phương trình hoá học theo ba bước.','Đọc được tỉ lệ số mol, số phân tử từ phương trình.'],
  lyThuyet:[
    {t:'Định luật bảo toàn khối lượng',
     h:'<p>Trong một phản ứng hoá học, <b>tổng khối lượng các sản phẩm bằng tổng khối lượng các chất phản ứng</b>. Lí do: số nguyên tử của mỗi nguyên tố giữ nguyên.</p><p>Vd: đốt 3 g magnesium được 5 g magnesium oxide thì đã dùng 5 − 3 = 2 g oxygen.</p>',
     saiHay:'Thấy cốc nhẹ đi khi có khí bay ra rồi kết luận khối lượng không bảo toàn. Phải tính cả khối lượng khí.',
     hoi:{q:'Nung 10 g đá vôi được 5,6 g vôi sống và khí carbon dioxide. Khối lượng khí là',o:['15,6 g','4,4 g','5,6 g','10 g'],d:1,g:'10 − 5,6 = 4,4 g.'}},
    {t:'Lập phương trình hoá học',
     h:'<ol><li>Viết sơ đồ phản ứng với công thức đúng.</li><li>Đặt <b>hệ số</b> trước các công thức để số nguyên tử mỗi nguyên tố hai vế bằng nhau.</li><li>Viết phương trình hoàn chỉnh.</li></ol>'+giua('4Al + 3O2 → 2Al2O3')+'<p>Không được sửa chỉ số trong công thức đã viết đúng.</p>',
     hoi:{q:'Hệ số của O2 trong phương trình 2Mg + ?O2 → 2MgO là',o:['4','3','2','1'],d:3,g:'Vế phải có 2 nguyên tử O, vừa đủ 1 phân tử oxygen.'}},
    {t:'Ý nghĩa của phương trình',
     h:'<p>Hệ số cho biết <b>tỉ lệ số phân tử, cũng là tỉ lệ số mol</b>, không phải tỉ lệ khối lượng.</p><p>4Al + 3O2 → 2Al2O3: cứ 4 mol Al phản ứng với 3 mol O2 tạo 2 mol Al2O3, tức 108 g Al cần 96 g O2.</p>',
     hoi:{q:'Theo phương trình N2 + 3H2 → 2NH3, 1 mol N2 phản ứng vừa đủ với',o:['3 mol H2','1 mol H2','2 mol H2','6 mol H2'],d:0,g:'Đọc hệ số: 1 và 3.'}},
  ],
  nhoNhanh:[['Bảo toàn khối lượng','Tổng trước = tổng sau'],['Cân bằng','Chỉ thêm hệ số, không đổi chỉ số'],['Hệ số','Tỉ lệ số mol'],['Có khí bay ra (cốc hở)','Cốc nhẹ đi đúng bằng khối lượng khí'],['Mẹo cân bằng','Làm chẵn số nguyên tử O trước']],
  dang:[
    {t:'Bảo toàn khối lượng',ids:['bt','tt','tn1','kl','oxi','nung','khi','tap','kl2','dem','tncan','than'],
     nhan:'Cho khối lượng tất cả các chất trừ một chất.',
     cach:['Viết phản ứng dạng chữ.','Tổng khối lượng trước = tổng khối lượng sau.','Chuyển vế để tìm chất còn lại.'],
     vd:{de:'Đốt 6,4 g đồng được 8 g copper(II) oxide. Tính khối lượng oxygen.',giai:['8 − 6,4 = 1,6 g.']},
     sai:'Quên khối lượng chất khí, ví dụ carbon dioxide bay đi.'},
    {t:'Lập và đọc phương trình hoá học',ids:['cb','tong','tile','dien','chu','nb','hs','tlm','nt','al','hat'],
     nhan:'Yêu cầu cân bằng, tính tổng hệ số, điền chất, đọc tỉ lệ.',
     cach:['Đếm số nguyên tử từng nguyên tố hai vế.','Cân bằng kim loại và nhóm nguyên tử trước, H và O sau.','Kiểm tra lại toàn bộ rồi rút gọn hệ số.'],
     vd:{de:'Cân bằng: Fe + Cl2 → FeCl3.',giai:['Vế phải có 3 Cl, vế trái có 2 Cl: lấy bội chung là 6.','2Fe + 3Cl2 → 2FeCl3.']},
     sai:'Viết hệ số vào giữa công thức hoặc sửa O2 thành O.'},
  ],
  giai:{kl:'Lấy tổng khối lượng đã biết ở một vế trừ khối lượng chất còn lại.',oxi:'Khối lượng tăng thêm chính là khối lượng oxygen.',nung:'Khối lượng giảm đi là khối lượng khí.',hs:'Đếm số nguyên tử hai vế rồi thêm hệ số.',tlm:'Dùng tỉ lệ khối lượng đề cho.',nt:'Số nguyên tử C, H hai vế phải bằng nhau.',tap:'Khối lượng giảm là khối lượng khí CO2 bay đi.',khi:'Khối lượng khí bằng tổng ban đầu trừ khối lượng còn lại.',kl2:'Oxide nặng hơn kim loại đúng bằng khối lượng oxygen.'},
},8);
