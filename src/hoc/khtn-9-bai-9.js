/* Bài học: Khoa học tự nhiên 9, Bài 9. Thực hành đo tiêu cự của thấu kính hội tụ */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(9,{
  moTa:'Cách đo tiêu cự của thấu kính hội tụ bằng phương pháp tạo ảnh cao bằng vật và xử lí số liệu.',
  mucTieu:['Nêu được cơ sở của phép đo.','Nêu được các bước tiến hành.','Tính được tiêu cự trung bình từ bảng số liệu.'],
  lyThuyet:[
    {t:'Cơ sở của phép đo',
     h:'<p>Vật đặt cách thấu kính hội tụ $d = 2*f$ thì ảnh thật cao <b>bằng vật</b> và $d′ = 2*f$. Khi đó khoảng cách từ vật đến màn là $d + d′ = 4*f$, nên</p>'+giua('$f = [d + d′|4]$'),
     hoi:{q:'Ảnh cao bằng vật, vật cách màn 60 cm. Tiêu cự là',o:['30 cm','60 cm','20 cm','15 cm'],d:3,g:'60 : 4 = 15 cm.'}},
    {t:'Dụng cụ và các bước',
     h:'<p>Dụng cụ: nguồn sáng, khe chữ F (vật), thấu kính hội tụ, màn chắn, giá quang học có thước.</p><ol><li>Đặt thấu kính ở giữa, vật và màn ở <b>sát thấu kính</b>, cách đều hai bên.</li><li>Dịch vật và màn ra xa dần những khoảng <b>bằng nhau</b> tới khi ảnh rõ nét.</li><li>Kiểm tra ảnh có cao bằng vật không, đọc $d + d′$.</li><li>Đo lại ít nhất 3 lần, tính trung bình.</li></ol>',
     hoi:{q:'Dấu hiệu dừng dịch chuyển và ghi số đo là ảnh',o:['to nhất','sáng nhất','rõ nét và cao bằng vật','cùng chiều với vật'],d:2,g:'Chỉ khi ảnh cao bằng vật mới dùng được công thức chia 4.'}},
    {t:'Sai số và cách giảm',
     h:'<p>Sai số do xác định ảnh chưa thật nét, vật, thấu kính, màn chưa vuông góc với trục, đọc thước lệch. Cách giảm: đo nhiều lần rồi lấy trung bình, đặt mắt vuông góc khi đọc thước.</p>',
     hoi:{q:'Lấy trung bình nhiều lần đo để',o:['giảm sai số','tăng tiêu cự','ảnh sáng hơn','khỏi cần thước'],d:0,g:'Các sai lệch ngẫu nhiên bù trừ bớt cho nhau.'}},
  ],
  nhoNhanh:[['Ảnh bằng vật','$d = d′ = 2*f$'],['Công thức','$f = (d + d′) : 4$'],['Lúc đầu','Vật và màn sát thấu kính, cách đều'],['Kết quả','Lấy trung bình nhiều lần đo']],
  dang:[
    {t:'Cơ sở, dụng cụ, các bước đo',ids:['cs','tnlam','ct','dc','dau','kt','ss','d1'],
     nhan:'Hỏi thứ tự thao tác, dụng cụ cần có, nguyên nhân sai số.',
     cach:['Nhớ ảnh phải rõ nét và cao bằng vật.','Dụng cụ đều là dụng cụ quang học, không cần ampe kế, nhiệt kế.'],
     vd:{de:'Vì sao phải dịch vật và màn những khoảng bằng nhau?',giai:['Ta cần $d = d′$.','Khi đó ảnh rõ nét thì cũng cao bằng vật.']},
     sai:'Ghi số đo ngay khi ảnh vừa rõ mà chưa kiểm tra chiều cao.'},
    {t:'Tính tiêu cự từ số liệu',ids:['f','dd','tb','tb4','d2'],
     nhan:'Cho khoảng cách vật – màn hoặc bảng nhiều lần đo.',
     cach:['Mỗi lần đo: $f = (d + d′) : 4$.','Trung bình cộng các giá trị.','Biết $f$ thì khoảng cách vật – màn là $4*f$.'],
     vd:{de:'Ba lần đo $d + d′$: 41 cm, 40 cm, 39 cm. Tính tiêu cự trung bình.',giai:['Trung bình: (41 + 40 + 39) : 3 = 40 cm.','$f$ = 40 : 4 = 10 cm.']},
     sai:'Chia 2 thay vì chia 4.'},
  ],
  giai:{f:'Ảnh cao bằng vật nên khoảng cách vật – màn bằng $4*f$.',dd:'Ảnh cao bằng vật: $d = d′ = 2*f$.',tb:'Cộng ba giá trị rồi chia 3.',tb4:'Tính khoảng cách trung bình trước rồi chia 4.'},
},9);
