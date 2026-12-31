/* Bài học: Khoa học tự nhiên 9, Bài 44. Nhiễm sắc thể giới tính và cơ chế xác định giới tính */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(44,{
  moTa:'Nhiễm sắc thể giới tính, cơ chế xác định giới tính ở người và các yếu tố ảnh hưởng.',
  mucTieu:['Phân biệt được nhiễm sắc thể thường và nhiễm sắc thể giới tính.','Giải thích được tỉ lệ nam : nữ xấp xỉ 1 : 1.','Nêu được yếu tố ảnh hưởng đến phân hoá giới tính.'],
  lyThuyet:[
    {t:'Nhiễm sắc thể giới tính',
     h:'<p>Nhiễm sắc thể giới tính mang gene quy định giới tính và một số tính trạng khác; khác nhau giữa hai giới.</p>'+y([['Người, thú, ruồi giấm','cái XX, đực XY'],['Chim, bướm, tằm','đực ZZ, cái ZW'],['Châu chấu','cái XX, đực XO']]),
     saiHay:'Cho rằng loài nào cũng cái XX, đực XY. Ở gà thì ngược lại: trống ZZ, mái ZW.',
     hoi:{q:'Cặp nhiễm sắc thể giới tính của gà mái là',o:['XX','XY','ZW','ZZ'],d:2,g:'Ở chim, con cái có hai nhiễm sắc thể giới tính khác nhau.'}},
    {t:'Cơ chế xác định giới tính ở người',
     h:'<p>Mẹ XX chỉ cho một loại trứng 22A + X. Bố XY cho hai loại tinh trùng 22A + X và 22A + Y bằng nhau.</p>'+giua('XX × XY → 1 XX : 1 XY')+'<p>Tinh trùng mang X thụ tinh cho con gái, mang Y cho con trai. Tỉ lệ trai : gái xấp xỉ 1 : 1.</p>',
     hoi:{q:'Con trai được tạo thành khi trứng kết hợp với',o:['tinh trùng mang Y','tinh trùng mang X','tinh trùng không có nhiễm sắc thể','trứng khác'],d:0,g:'Hợp tử XY phát triển thành con trai.'}},
    {t:'Yếu tố ảnh hưởng',
     h:'<p>Giới tính còn chịu ảnh hưởng của hormone và môi trường: nhiệt độ ấp trứng của rùa, cường độ ánh sáng với cây thầu dầu. Con người dùng hiểu biết này để điều chỉnh tỉ lệ đực, cái ở vật nuôi.</p><p>Lựa chọn giới tính thai nhi bị <b>pháp luật nghiêm cấm</b>.</p>',
     hoi:{q:'Yếu tố ảnh hưởng tới giới tính của rùa khi ấp trứng là',o:['tiếng ồn','màu cát','độ mặn','nhiệt độ'],d:3,g:'Nhiệt độ ấp làm thay đổi tỉ lệ đực, cái.'}},
  ],
  nhoNhanh:[['Người','Nữ XX, nam XY'],['Chim','Trống ZZ, mái ZW'],['Trứng người','22A + X'],['Tinh trùng','22A + X hoặc 22A + Y'],['Tỉ lệ','1 : 1']],
  dang:[
    {t:'Cơ chế xác định giới tính',ids:['gt','tt','ud','th','zg','zp'],
     nhan:'Hỏi bộ nhiễm sắc thể của giao tử, tỉ lệ giới tính, yếu tố ảnh hưởng.',
     cach:['Xác định loài thuộc kiểu XX/XY hay ZZ/ZW.','Bên có hai nhiễm sắc thể khác nhau quyết định giới tính con.','Số con mỗi giới theo lí thuyết: tổng : 2.'],
     vd:{de:'Một trại dự kiến có 300 bê con. Theo lí thuyết có bao nhiêu bê đực?',giai:['Tỉ lệ 1 : 1 nên 300 : 2 = 150 con.']},
     sai:'Cho rằng sinh con trai hay gái là do mẹ quyết định.'},
  ],
  giai:{th:'Tỉ lệ đực : cái theo lí thuyết là 1 : 1.'},
},9);
