/* Bài học: Khoa học tự nhiên 9, Bài 36. Khái quát về di truyền học */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(36,{
  moTa:'Khái niệm di truyền, biến dị, các thuật ngữ, kí hiệu trong di truyền học và thí nghiệm của Mendel.',
  mucTieu:['Phân biệt được di truyền và biến dị.','Hiểu các thuật ngữ: tính trạng, kiểu hình, kiểu gene, allele, thuần chủng.','Nêu được vì sao Mendel chọn đậu hà lan.'],
  lyThuyet:[
    {t:'Di truyền và biến dị',
     h:'<p><b>Di truyền</b> là hiện tượng truyền đạt tính trạng của bố mẹ, tổ tiên cho con cháu. <b>Biến dị</b> là hiện tượng con khác bố mẹ và khác nhau về nhiều chi tiết. Hai hiện tượng song song, gắn liền với sinh sản.</p><p>Mendel là người đặt nền móng cho di truyền học. Ông cho rằng tính trạng do <b>nhân tố di truyền</b> (nay gọi là gene) quy định, chúng <b>không hoà trộn</b> vào nhau.</p>',
     hoi:{q:'Con có mắt nâu giống mẹ là hiện tượng',o:['biến dị','đột biến','di truyền','tiến hoá'],d:2,g:'Tính trạng của mẹ được truyền cho con.'}},
    {t:'Các thuật ngữ',
     h:y([['Tính trạng','đặc điểm hình thái, cấu tạo, sinh lí, ví dụ màu hoa'],['Cặp tính trạng tương phản','hai trạng thái trái ngược: hoa tím, hoa trắng'],['Allele','các trạng thái khác nhau của cùng một gene: A và a'],['Kiểu gene','tổ hợp các gene, ví dụ Aa'],['Kiểu hình','tổ hợp các tính trạng, ví dụ hoa tím'],['Thể đồng hợp','AA, aa'],['Thể dị hợp','Aa'],['Dòng thuần chủng','đồng hợp, con cháu giống bố mẹ']]),
     saiHay:'Coi kiểu hình trội là chắc chắn AA. Kiểu gene Aa cũng cho kiểu hình trội.',
     hoi:{q:'Kiểu gene nào là dị hợp?',o:['AA','aa','bb','Aa'],d:3,g:'Hai allele của gene khác nhau.'}},
    {t:'Kí hiệu và thí nghiệm của Mendel',
     h:'<p>P: bố mẹ; ×: phép lai; G: giao tử; F1, F2: đời con thứ nhất, thứ hai.</p><p>Đậu hà lan thuận lợi vì <b>tự thụ phấn nghiêm ngặt</b>, có nhiều cặp tính trạng tương phản, vòng đời ngắn, nhiều hạt.</p>',
     hoi:{q:'Kí hiệu P trong phép lai chỉ',o:['cặp bố mẹ','giao tử','đời con','phép lai'],d:0,g:'P là chữ cái đầu của parentes, nghĩa là bố mẹ.'}},
  ],
  nhoNhanh:[['Di truyền','Truyền tính trạng cho con cháu'],['Biến dị','Con khác bố mẹ, khác nhau'],['Đồng hợp','AA, aa'],['Dị hợp','Aa'],['Thuần chủng','Đồng hợp mọi cặp gene đang xét']],
  dang:[
    {t:'Khái niệm, kí hiệu, kiểu gene thuần chủng',ids:['dt','tn','kh','tp','zp','zd'],
     nhan:'Hỏi định nghĩa, kí hiệu, đếm kiểu gene thuần chủng.',
     cach:['Kiểu gene là chữ cái, kiểu hình là đặc điểm quan sát được.','Xét từng cặp: hai chữ giống hệt nhau (cả hoa, thường) là đồng hợp.','Thuần chủng: <b>mọi</b> cặp đều đồng hợp.'],
     vd:{de:'Trong AABB, AaBB, aabb, kiểu gene nào thuần chủng?',giai:['AaBB có cặp Aa dị hợp nên loại.','AABB và aabb thuần chủng.']},
     sai:'Chọn cả kiểu gene chỉ có một cặp đồng hợp.'},
  ],
},9);
