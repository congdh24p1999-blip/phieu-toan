/* Bài học: Khoa học tự nhiên 9, Bài 39. Tái bản DNA và phiên mã tạo RNA */
const {bai,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(39,{
  moTa:'Quá trình tái bản DNA, phiên mã tạo RNA, nguyên tắc bổ sung và bán bảo toàn, bài tập tính số DNA con.',
  mucTieu:['Mô tả được tái bản DNA và ý nghĩa.','Mô tả được phiên mã, viết được trình tự RNA.','Tính được số DNA con và số nucleotide môi trường cung cấp.'],
  lyThuyet:[
    {t:'Tái bản DNA',
     h:'<ol><li>Hai mạch của DNA mẹ tách nhau ra.</li><li>Các nucleotide tự do liên kết với mỗi mạch khuôn theo nguyên tắc bổ sung.</li><li>Tạo ra hai DNA con giống DNA mẹ, mỗi DNA con có <b>một mạch cũ và một mạch mới</b>.</li></ol><p>Ý nghĩa: truyền chính xác thông tin di truyền qua các thế hệ tế bào và cơ thể.</p>',
     hoi:{q:'Mỗi DNA con sau một lần tái bản gồm',o:['hai mạch mới','hai mạch cũ','một mạch cũ, một mạch mới','các đoạn lẫn lộn'],d:2,g:'Đó là nguyên tắc giữ lại một nửa (bán bảo toàn).'}},
    {t:'Phiên mã',
     h:'<p>Phiên mã là tổng hợp RNA dựa trên <b>một mạch khuôn</b> của gene. Nguyên tắc bổ sung: A khuôn – <b>U</b>, T khuôn – A, G khuôn – C, C khuôn – G.</p>',
     saiHay:'Gặp A trên mạch khuôn mà viết T. Trên RNA phải là U.',
     hoi:{q:'Mạch khuôn T–A–C thì RNA là',o:['A–U–G','A–T–G','U–A–C','T–A–C'],d:0,g:'T – A, A – U, C – G.'}},
    {t:'So sánh hai quá trình',
     h:bang(['','Tái bản','Phiên mã'],[['Khuôn','cả hai mạch DNA','một mạch của gene'],['Nguyên liệu','A, T, G, C','A, U, G, C'],['Sản phẩm','hai DNA con','một RNA'],['Phạm vi','toàn bộ DNA','từng gene']]),
     hoi:{q:'Phiên mã khác tái bản ở điểm nào?',o:['Không cần khuôn','Tạo ra protein','Không theo nguyên tắc bổ sung','Chỉ dùng một mạch của gene làm khuôn'],d:3,g:'Tái bản dùng cả hai mạch.'}},
  ],
  nhoNhanh:[['Tái bản k lần','2ᵏ DNA con'],['Môi trường cung cấp','Số nucleotide của gene · (2ᵏ − 1)'],['DNA con hoàn toàn mới','2ᵏ − 2'],['Số nucleotide của mRNA','Nửa số nucleotide của gene'],['Bổ sung phiên mã','A–U, T–A, G–C, C–G']],
  dang:[
    {t:'Diễn biến, trình tự RNA',ids:['tb','pm','sd'],
     nhan:'Hỏi nguyên tắc, sản phẩm, hoặc viết RNA từ mạch khuôn.',
     cach:['Đọc kĩ đề cho mạch khuôn hay mạch bổ sung.','Từ mạch khuôn: thay A thành U, T thành A, G thành C, C thành G.'],
     vd:{de:'Mạch khuôn G–A–T–C cho RNA nào?',giai:['C–U–A–G.']},
     sai:'Lẫn phiên mã (tạo RNA) với dịch mã (tạo protein).'},
    {t:'Tính số DNA con, nucleotide',ids:['sl','mt','ma','rn'],
     nhan:'Có “tái bản liên tiếp k lần”.',
     cach:['Số DNA con = 2ᵏ (nhân thêm số DNA ban đầu nếu có nhiều).','Nucleotide môi trường = số nucleotide của gene · (2ᵏ − 1).','DNA con không chứa mạch cũ: 2ᵏ − 2.'],
     vd:{de:'Gene 1 000 nucleotide tái bản 3 lần. Môi trường cung cấp bao nhiêu nucleotide?',giai:['1 000 · (2³ − 1) = 7 000.']},
     sai:'Nhân với 2ᵏ, quên trừ gene ban đầu.'},
  ],
  giai:{sl:'Mỗi lần tái bản số phân tử tăng gấp đôi.',mt:'Trừ đi gene ban đầu.',ma:'Hai mạch cũ nằm ở hai phân tử DNA con.',rn:'mRNA dài bằng gene nhưng chỉ có một mạch.'},
},9);
