/* Bài học: Khoa học tự nhiên 9, Bài 41. Đột biến gene */
const {bai,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(41,{
  moTa:'Khái niệm, nguyên nhân, các dạng đột biến gene, ý nghĩa, tác hại và bài tính liên kết hydrogen.',
  mucTieu:['Nêu được khái niệm và các dạng đột biến gene.','Nhận ra dạng đột biến khi so trình tự.','Tính được thay đổi số nucleotide, số liên kết hydrogen.'],
  lyThuyet:[
    {t:'Khái niệm và nguyên nhân',
     h:'<p><b>Đột biến gene</b> là những biến đổi trong cấu trúc của gene, liên quan tới một hoặc một số cặp nucleotide.</p><p>Nguyên nhân: sai sót khi tái bản DNA, tác nhân vật lí (tia UV, tia X, phóng xạ), hoá học (dioxin, thuốc trừ sâu), sinh học (một số virus).</p>',
     hoi:{q:'Tác nhân nào dễ gây đột biến gene?',o:['Ánh sáng đèn LED','Tia X liều cao','Nước sạch','Rau xanh'],d:1,g:'Tia X có thể làm biến đổi DNA.'}},
    {t:'Các dạng đột biến',
     h:bang(['Dạng','Số nucleotide','Số liên kết hydrogen'],[['Mất cặp A – T','giảm 2','giảm 2'],['Mất cặp G – C','giảm 2','giảm 3'],['Thêm cặp A – T','tăng 2','tăng 2'],['Thêm cặp G – C','tăng 2','tăng 3'],['Thay A – T bằng G – C','không đổi','tăng 1'],['Thay G – C bằng A – T','không đổi','giảm 1']]),
     hoi:{q:'Thay cặp A – T bằng cặp G – C thì số liên kết hydrogen',o:['tăng 1','giảm 1','không đổi','tăng 3'],d:0,g:'Từ 2 lên 3 liên kết.'}},
    {t:'Ý nghĩa và tác hại',
     h:'<p>Đa số đột biến gene có hại hoặc trung tính, một số ít có lợi; mức độ còn tuỳ môi trường và tổ hợp gene. Đột biến gene tạo <b>allele mới</b>, là nguyên liệu cho tiến hoá và chọn giống.</p><p>Bệnh do đột biến gene: hồng cầu hình liềm, bạch tạng.</p>',
     saiHay:'Cho rằng đột biến nào cũng có hại.',
     hoi:{q:'Đột biến gene có vai trò với tiến hoá vì',o:['làm mọi cá thể giống nhau','luôn có lợi','làm gene biến mất','tạo ra allele mới'],d:3,g:'Có allele mới thì chọn lọc mới có cái để chọn.'}},
  ],
  nhoNhanh:[['Ba dạng','Mất, thêm, thay thế cặp nucleotide'],['Thay A – T bằng G – C','Tăng 1 liên kết hydrogen'],['Mất, thêm một cặp','Số nucleotide đổi 2'],['Vai trò','Tạo allele mới'],['Phòng tránh','Hạn chế tia UV, hoá chất độc']],
  dang:[
    {t:'Nhận dạng, nguyên nhân, ý nghĩa',ids:['db','dg','ud','zg','zc','zd'],
     nhan:'So hai trình tự trước và sau đột biến, hỏi nguyên nhân, vai trò.',
     cach:['Đếm số nucleotide: ít hơn là mất, nhiều hơn là thêm, bằng nhau là thay thế.','Dò từ trái sang để tìm vị trí khác đầu tiên.'],
     vd:{de:'ATGC đổi thành ATTC là dạng nào?',giai:['Cùng 4 nucleotide, vị trí thứ ba đổi G thành T.','Thay thế một cặp nucleotide.']},
     sai:'Thấy một chữ khác đã kết luận thay thế mà chưa đếm độ dài.'},
    {t:'Tính số liên kết hydrogen, số nucleotide',ids:['hd','nu'],
     nhan:'Cho số liên kết hydrogen hoặc số nucleotide ban đầu và dạng đột biến.',
     cach:['A – T: 2 liên kết; G – C: 3 liên kết.','Mất thì trừ, thêm thì cộng, thay thì lấy hiệu.','Một cặp gồm 2 nucleotide.'],
     vd:{de:'Gene có 3 000 liên kết hydrogen bị thay cặp G – C bằng A – T. Còn bao nhiêu?',giai:['3 000 − 3 + 2 = 2 999.']},
     sai:'Mất một cặp nucleotide mà chỉ trừ 1 nucleotide.'},
  ],
  giai:{hd:'So số liên kết hydrogen của cặp mất đi với cặp thêm vào.',nu:'Mỗi cặp có 2 nucleotide.'},
},9);
