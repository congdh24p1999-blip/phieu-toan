/* Bài học: Khoa học tự nhiên 9, Bài 37. Các quy luật di truyền của Mendel */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(37,{
  sim:'sinh-mendel',
  moTa:'Thí nghiệm lai một cặp, hai cặp tính trạng, quy luật phân li, phân li độc lập và phép lai phân tích.',
  mucTieu:['Phát biểu được quy luật phân li, phân li độc lập.','Viết được sơ đồ lai và tỉ lệ đời con.','Dùng được phép lai phân tích để tìm kiểu gene.'],
  lyThuyet:[
    {t:'Quy luật phân li',
     h:'<p>Lai hai dòng thuần chủng khác nhau một cặp tính trạng: F1 đồng tính trội, F2 phân li gần đúng <b>3 trội : 1 lặn</b>.</p><p>Mỗi tính trạng do một cặp allele quy định. Khi hình thành giao tử, hai allele của cặp <b>phân li đồng đều</b> về các giao tử, mỗi giao tử chỉ chứa một allele.</p>'+bang(['P','Kiểu gene đời con','Kiểu hình'],[['AA × aa','100% Aa','100% trội'],['Aa × Aa','1 AA : 2 Aa : 1 aa','3 trội : 1 lặn'],['Aa × aa','1 Aa : 1 aa','1 trội : 1 lặn'],['AA × Aa','1 AA : 1 Aa','100% trội']]),
     hoi:{q:'Phép lai Aa × Aa cho tỉ lệ kiểu hình',o:['3 : 1','1 : 1','100% trội','1 : 2 : 1'],d:0,g:'1 : 2 : 1 là tỉ lệ kiểu gene.'}},
    {t:'Phép lai phân tích',
     h:'<p>Lai cơ thể mang tính trạng trội chưa biết kiểu gene với cơ thể mang tính trạng <b>lặn</b> (aa).</p><ul><li>Con 100% trội: cơ thể đem lai là AA.</li><li>Con 1 trội : 1 lặn: cơ thể đem lai là Aa.</li></ul>',
     hoi:{q:'Lai phân tích cho con 1 : 1 thì cơ thể trội có kiểu gene',o:['đồng hợp trội','đồng hợp lặn','dị hợp','không xác định được'],d:2,g:'Aa × aa cho 1 Aa : 1 aa.'}},
    {t:'Quy luật phân li độc lập',
     h:'<p>Các cặp allele nằm trên các cặp nhiễm sắc thể khác nhau phân li độc lập khi hình thành giao tử. Cơ thể AaBb cho 4 loại giao tử AB, Ab, aB, ab bằng nhau.</p>'+giua('AaBb × AaBb: 9 A–B– : 3 A–bb : 3 aaB– : 1 aabb')+'<p>Tính nhanh: tỉ lệ chung bằng <b>tích</b> tỉ lệ từng cặp.</p>',
     saiHay:'Nhớ máy móc 9 : 3 : 3 : 1 cho mọi phép lai hai cặp gene. Tỉ lệ này chỉ đúng khi cả hai bên dị hợp hai cặp gene, trội hoàn toàn, phân li độc lập.',
     hoi:{q:'Cơ thể AaBB tạo số loại giao tử là',o:['1','4','3','2'],d:3,g:'Chỉ một cặp dị hợp: 2¹ = 2.'}},
  ],
  nhoNhanh:[['Aa × Aa','3 : 1'],['Aa × aa','1 : 1'],['AaBb × AaBb','9 : 3 : 3 : 1'],['Số loại giao tử','2ⁿ, n là số cặp gene dị hợp'],['Lai phân tích','Lai với cơ thể lặn']],
  dang:[
    {t:'Lai một cặp tính trạng',ids:['ql','kg','kh','ng','f2'],
     nhan:'Cho kiểu gene bố mẹ hỏi đời con, hoặc cho tỉ lệ đời con hỏi bố mẹ.',
     cach:['Viết giao tử của mỗi bên, ghép lại.','Con 3 : 1 suy ra Aa × Aa; con 1 : 1 suy ra Aa × aa.','Tính số cá thể: tổng · tỉ lệ.'],
     vd:{de:'Thu 400 cây F2 từ F1 dị hợp tự thụ phấn. Số cây mang tính trạng lặn?',giai:['Lặn chiếm 1/4.','400 : 4 = 100 cây.']},
     sai:'Lẫn tỉ lệ kiểu gene 1 : 2 : 1 với tỉ lệ kiểu hình 3 : 1.'},
    {t:'Hai cặp gene, số loại giao tử',ids:['gt','sg','tl','f16','lp'],
     nhan:'Có hai cặp chữ cái và cụm từ “phân li độc lập”.',
     cach:['Tách riêng từng cặp gene.','Tìm tỉ lệ của từng cặp.','Nhân các tỉ lệ với nhau.'],
     vd:{de:'AaBb × AaBb, tỉ lệ con aaB– là bao nhiêu?',giai:['aa: 1/4; B–: 3/4.','1/4 · 3/4 = 3/16.']},
     sai:'Cộng tỉ lệ hai cặp thay vì nhân.'},
  ],
  giai:{f2:'F1 dị hợp tự thụ phấn cho F2 3 trội : 1 lặn.',sg:'Đếm số cặp gene dị hợp n, số loại giao tử là 2ⁿ.',tl:'Xét riêng từng cặp gene rồi nhân.',f16:'F2 có tỉ lệ 9 : 3 : 3 : 1.'},
},9);
