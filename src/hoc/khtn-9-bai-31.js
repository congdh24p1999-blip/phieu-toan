/* Bài học: Khoa học tự nhiên 9, Bài 31. Protein */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(31,{
  moTa:'Thành phần, cấu tạo, tính chất đông tụ, cháy có mùi khét và vai trò của protein.',
  mucTieu:['Nêu được thành phần, cấu tạo của protein.','Mô tả được sự thuỷ phân, đông tụ, phân huỷ bởi nhiệt.','Phân biệt được tơ tằm, len với sợi bông, sợi tổng hợp.'],
  lyThuyet:[
    {t:'Thành phần và cấu tạo',
     h:'<p>Protein chứa C, H, O, <b>N</b>, có thể có S, P… Phân tử rất lớn, gồm nhiều đơn vị <b>amino acid</b> liên kết với nhau bằng liên kết peptide.</p><p>Có nhiều trong thịt, cá, trứng, sữa, đậu; tóc, móng, sừng, tơ tằm cũng là protein.</p>',
     hoi:{q:'Nguyên tố có trong protein mà không có trong chất béo là',o:['C','N','H','O'],d:1,g:'Protein chứa khoảng 16% nitrogen.'}},
    {t:'Tính chất',
     h:'<ul><li><b>Thuỷ phân</b> nhờ acid, base hoặc enzyme, tạo các amino acid.</li><li><b>Đông tụ</b> khi đun nóng hoặc thêm acid, base: riêu cua nổi, làm đậu phụ, sữa vón khi vắt chanh.</li><li><b>Đốt cháy</b> có mùi khét như tóc cháy, dùng để nhận ra tơ tằm, len.</li></ul>',
     hoi:{q:'Khi nấu canh cua, gạch cua nổi thành mảng là do',o:['protein tan ra','protein bay hơi','protein đông tụ','protein cháy'],d:2,g:'Nhiệt làm protein đông tụ.'}},
    {t:'Vai trò',
     h:'<p>Protein là thành phần cấu tạo tế bào; enzyme xúc tác phản ứng; hemoglobin vận chuyển oxygen; kháng thể bảo vệ cơ thể. Cần ăn đủ và đa dạng cả protein động vật, thực vật.</p>',
     saiHay:'Cho rằng ăn càng nhiều protein càng tốt. Thừa protein làm thận phải làm việc nhiều.',
     hoi:{q:'Hemoglobin có vai trò',o:['vận chuyển oxygen','dự trữ năng lượng','tạo khung cho cây','diệt vi khuẩn'],d:0,g:'Hemoglobin nằm trong hồng cầu.'}},
  ],
  nhoNhanh:[['Đơn vị cấu tạo','Amino acid, liên kết peptide'],['Luôn có','C, H, O, N'],['Đông tụ','Nhiệt, acid, base'],['Nhận biết','Đốt có mùi khét'],['Phần trăm nitrogen','Khoảng 16%']],
  dang:[
    {t:'Thành phần, tính chất, vai trò',ids:['pr','gp','cp','dt','vt','nb','tn1','gt','dem','tn'],
     nhan:'Hỏi thực phẩm, vật liệu giàu protein, hiện tượng đông tụ, vai trò.',
     cach:['Từ động vật (thịt, tơ tằm, lông, sừng) và họ đậu: giàu protein.','Vón cục khi gặp nóng, chua: đông tụ.','Cháy khét: protein.'],
     vd:{de:'Phân biệt khăn lụa tơ tằm với khăn sợi bông.',giai:['Đốt một sợi chỉ nhỏ ở mép khăn.','Có mùi khét như tóc cháy là tơ tằm.']},
     sai:'Coi nylon là protein vì cũng gọi là “tơ”.'},
    {t:'Tính lượng protein, nitrogen, amino acid',ids:['nit','khoi','nc','tr','pt'],
     nhan:'Có phần trăm nitrogen 16%, nhu cầu mỗi kg cơ thể hoặc số amino acid.',
     cach:['Khối lượng nitrogen = khối lượng protein · 16%; ngược lại thì chia.','Số vật phải là số nguyên: làm tròn lên.','n amino acid tạo n − 1 liên kết, tách n − 1 phân tử nước.'],
     vd:{de:'Mẫu thịt có 3,2 g nitrogen thì chứa bao nhiêu protein?',giai:['3,2 : 0,16 = 20 g.']},
     sai:'Nhân với 16% khi đi từ nitrogen ra protein.'},
  ],
  giai:{nit:'Nitrogen chiếm 16% khối lượng protein.',khoi:'Đi từ nitrogen ra protein thì chia cho 16%.',nc:'Nhân nhu cầu mỗi kg với khối lượng cơ thể.',tr:'Số quả trứng phải là số nguyên nên làm tròn lên.',pt:'Số liên kết ít hơn số đơn vị amino acid là 1.'},
},9);
