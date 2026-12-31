/* Bài học: Khoa học tự nhiên 9, Bài 32. Polymer */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(32,{
  sim:'hoa-polymer',
  moTa:'Khái niệm polymer, monomer, mắt xích; chất dẻo, tơ, cao su và cách dùng đồ nhựa hạn chế ô nhiễm.',
  mucTieu:['Nêu được khái niệm polymer, monomer, mắt xích.','Phân loại được polymer, nhận ra chất dẻo, tơ, cao su.','Đề xuất được cách giảm rác thải nhựa.'],
  lyThuyet:[
    {t:'Polymer là gì?',
     h:'<p><b>Polymer</b> có khối lượng phân tử rất lớn, do nhiều <b>mắt xích</b> liên kết với nhau. Phân tử nhỏ ban đầu gọi là <b>monomer</b>.</p>'+bang(['Polymer','Monomer','Mắt xích'],[['PE','CH2=CH2','–CH2–CH2–'],['PP','CH2=CH–CH3','–CH2–CH(CH3)–'],['PVC','CH2=CHCl','–CH2–CHCl–']])+'<p>Theo nguồn gốc: polymer thiên nhiên (tinh bột, cellulose, protein, cao su thiên nhiên) và polymer tổng hợp (PE, PP, PVC, nylon).</p>',
     hoi:{q:'Monomer tạo ra PE là',o:['CH2=CH–CH3','CH4','CH2=CH2','CH2=CHCl'],d:2,g:'PE là polyethylene.'}},
    {t:'Chất dẻo, tơ, cao su',
     h:y([['Chất dẻo','có tính dẻo, dễ tạo hình: PE, PP, PVC'],['Tơ','sợi dài, mảnh, bền: tơ tằm, bông, nylon'],['Cao su','có tính <b>đàn hồi</b>, không thấm nước: săm, lốp'],['Vật liệu composite','polymer trộn thêm sợi thuỷ tinh, carbon…: bền, nhẹ']]),
     hoi:{q:'Lốp xe làm bằng vật liệu có tính',o:['đàn hồi','dẫn điện','dễ tan trong nước','giòn'],d:0,g:'Đó là cao su.'}},
    {t:'Dùng đồ nhựa có trách nhiệm',
     h:'<p>PE, PP hầu như không phân huỷ sinh học, có thể tồn tại hàng trăm năm; đốt nhựa sinh khí độc. Nên giảm dùng, tái sử dụng, phân loại để tái chế.</p>',
     saiHay:'Đựng đồ ăn nóng trong túi nilon màu. Nhiệt làm chất phụ gia thôi ra thức ăn.',
     hoi:{q:'Cách xử lí rác nhựa nào nên làm?',o:['Đốt ngoài vườn','Đổ xuống sông','Chôn cạnh giếng','Phân loại để tái chế'],d:3,g:'Đốt sinh khí độc, vứt bừa bãi gây ô nhiễm lâu dài.'}},
  ],
  nhoNhanh:[['Số mắt xích','Khối lượng phân tử : khối lượng mắt xích'],['PE, PP, PVC','28; 42; 62,5 amu mỗi mắt xích'],['Trùng hợp','m(polymer) = m(monomer phản ứng)'],['Thiên nhiên','Tinh bột, cellulose, protein, cao su'],['Tổng hợp','PE, PP, PVC, nylon']],
  dang:[
    {t:'Khái niệm, phân loại, sử dụng',ids:['po','tn','cs','mo','mx','nb','tn1','gt','dem','th','pe'],
     nhan:'Hỏi monomer, mắt xích, polymer thiên nhiên hay tổng hợp, cách dùng đồ nhựa.',
     cach:['Từ monomer ra mắt xích: bỏ liên kết đôi, thêm gạch nối hai đầu.','Có sẵn trong sinh vật: polymer thiên nhiên.'],
     vd:{de:'Viết mắt xích của PP từ CH2=CH–CH3.',giai:['Mở liên kết đôi thành liên kết đơn, thêm hai đầu nối.','–CH2–CH(CH3)–']},
     sai:'Để nguyên liên kết đôi trong mắt xích.'},
    {t:'Tính số mắt xích, hiệu suất trùng hợp',ids:['mxp','pt','tr','trv','chai','nr'],
     nhan:'Cho khối lượng phân tử polymer hoặc hiệu suất.',
     cach:['Số mắt xích = khối lượng phân tử : khối lượng một mắt xích.','Hỏi polymer: nhân hiệu suất. Hỏi monomer cần dùng: chia hiệu suất.'],
     vd:{de:'Cần 9 tấn PE, hiệu suất 90%. Tính khối lượng ethylene.',giai:['9 : 0,9 = 10 tấn.']},
     sai:'Nhân hiệu suất khi tính nguyên liệu.'},
  ],
  giai:{mxp:'Tính khối lượng một mắt xích trước. =>',pt:'Nhân số monomer với khối lượng một monomer.',tr:'Khối lượng polymer bằng khối lượng monomer đã phản ứng.',trv:'Tính nguyên liệu nên chia cho hiệu suất.',chai:'Đổi gam ra kilôgam.'},
},9);
