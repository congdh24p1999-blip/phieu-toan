/* Bài học: Khoa học tự nhiên 7, Bài 3. Nguyên tố hoá học */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(3,{
  moTa:'Nguyên tố hoá học, số hiệu nguyên tử, cách viết và ghi nhớ kí hiệu của 20 nguyên tố đầu.',
  mucTieu:['Hiểu nguyên tố hoá học được xác định bởi số proton.','Viết và đọc đúng kí hiệu hoá học.','Tìm được nguyên tố khi biết số hạt hoặc khối lượng.'],
  lyThuyet:[
    {t:'Nguyên tố hoá học',
     h:'<p>Tập hợp những nguyên tử có <b>cùng số proton</b> trong hạt nhân là một nguyên tố hoá học. Số proton còn gọi là <b>số hiệu nguyên tử</b>.</p><p>Các nguyên tử của cùng nguyên tố có thể khác nhau số neutron. Ví dụ hydrogen có loại 0, 1 và 2 neutron, tính chất hoá học vẫn giống nhau.</p>',
     saiHay:'Cho rằng khối lượng bằng nhau là cùng nguyên tố. Chỉ nhìn số proton.',
     hoi:{q:'Hai nguyên tử nào cùng nguyên tố?',o:['(6p, 6n) và (7p, 7n)','(6p, 6n) và (6p, 8n)','(7p, 8n) và (8p, 7n)','(6p, 8n) và (8p, 6n)'],d:1,g:'Cùng có 6 proton.'}},
    {t:'Kí hiệu hoá học',
     h:'<p>Kí hiệu gồm một hoặc hai chữ cái, chữ đầu <b>in hoa</b>, chữ sau viết thường.</p>'+bang(['Số p','Tên','Kí hiệu','Số p','Tên','Kí hiệu'],[['1','hydrogen','H','11','sodium','Na'],['2','helium','He','12','magnesium','Mg'],['3','lithium','Li','13','aluminium','Al'],['4','beryllium','Be','14','silicon','Si'],['5','boron','B','15','phosphorus','P'],['6','carbon','C','16','sulfur','S'],['7','nitrogen','N','17','chlorine','Cl'],['8','oxygen','O','18','argon','Ar'],['9','fluorine','F','19','potassium','K'],['10','neon','Ne','20','calcium','Ca']]),
     hoi:{q:'Kí hiệu của potassium là',o:['P','Po','Pt','K'],d:3,g:'K lấy từ tên Latin kalium; P là phosphorus.'}},
    {t:'Kí hiệu lấy từ tên Latin',
     h:y([['Sắt (iron)','Fe'],['Đồng (copper)','Cu'],['Bạc (silver)','Ag'],['Vàng (gold)','Au'],['Chì (lead)','Pb'],['Thuỷ ngân (mercury)','Hg'],['Sodium','Na'],['Potassium','K']])+'<p>Trong cơ thể người, oxygen chiếm nhiều nhất về khối lượng. Cơ thể thiếu sắt thì thiếu máu, thiếu iodine thì dễ bị bướu cổ, calcium cần cho xương và răng.</p>',
     hoi:{q:'Fe là kí hiệu của',o:['sắt','fluorine','đồng','chì'],d:0,g:'Fe từ tên Latin ferrum.'}},
  ],
  nhoNhanh:[['Cùng nguyên tố','Cùng số proton'],['Số hiệu nguyên tử','Bằng số proton'],['Viết kí hiệu','Chữ đầu in hoa, chữ sau viết thường'],['Na, K','Sodium, potassium'],['Fe, Cu','Sắt, đồng'],['Thiếu iodine','Dễ bị bướu cổ']],
  dang:[
    {t:'Kí hiệu và tên nguyên tố',ids:['ng','mot','kh','tenn','viet','nb','tt','dem','kyh'],
     nhan:'Cho tên hỏi kí hiệu, cho kí hiệu hỏi tên, hỏi cách viết đúng hoặc vai trò.',
     cach:['Nhớ bảng 20 nguyên tố đầu.','Cẩn thận nhóm lấy từ tên Latin: Na, K, Fe, Cu, Ag, Au, Pb.','Kiểm tra chữ hoa, chữ thường.'],
     vd:{de:'Viết CO và Co khác nhau thế nào?',giai:['CO gồm hai kí hiệu: carbon và oxygen.','Co là một kí hiệu: cobalt.']},
     sai:'Viết NA hoặc na cho sodium. Đúng là Na.'},
    {t:'Xác định nguyên tố từ số hạt',ids:['cung','tim','sonto','sop','klN','nngt','tongx','iod','oxy','coth'],
     nhan:'Cho số p, số n, tổng số hạt hoặc khối lượng, hỏi nguyên tố hay số proton.',
     cach:['Đưa về số proton.','Tổng số hạt = 2p + n.','Khối lượng (amu) = p + n.','Tra số proton ra nguyên tố.'],
     vd:{de:'Nguyên tử có tổng 34 hạt, số neutron hơn số proton 1. Đó là nguyên tố nào?',giai:['2p + (p + 1) = 34 nên p = 11.','Sodium (Na).']},
     sai:'Đếm các nguyên tử khác số neutron là các nguyên tố khác nhau.'},
  ],
  giai:{mot:'Nhớ các kí hiệu chỉ có một chữ cái. =>',sop:'Số hiệu nguyên tử chính là số proton.',klN:'Nhân khối lượng một nguyên tử với số nguyên tử.',nngt:'Tính khối lượng của X trước, rồi lập phương trình cho p và n.',tongx:'Thay e = p và n theo p vào tổng số hạt.',iod:'Nhân lượng của một người trong một ngày với số người và số ngày.',sonto:'Chỉ đếm số giá trị khác nhau của số proton.'},
},7);
