/* Bài học: Toán 9, Bài 21. Giải bài toán bằng cách lập phương trình. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,x,P2,f,am,D,D1,can}=require('./ki-hieu.js');
module.exports={
  mon:'toan',lop:9,bai:21,ch:6,
  moTa:'Ba bước lập phương trình, bảng tóm tắt đại lượng, 5 dạng: diện tích, chuyển động, năng suất, tăng trưởng phần trăm, tìm số.',
  mucTieu:['Làm đủ ba bước: lập phương trình, giải, đối chiếu điều kiện rồi trả lời.','Lập bảng tóm tắt để thấy ngay hai vế của phương trình.','Giải được bài toán diện tích, chuyển động, năng suất, tăng trưởng phần trăm.'],
  lyThuyet:[
    {t:'Ba bước giải bài toán bằng cách lập phương trình',
     h:`<ol><li><b>Lập phương trình.</b> Chọn ẩn và đặt điều kiện cho ẩn; biểu diễn các đại lượng chưa biết theo ẩn; lập phương trình theo mối quan hệ trong đề.</li><li><b>Giải phương trình.</b></li><li><b>Trả lời.</b> Nghiệm nào thoả mãn điều kiện của ẩn thì nhận, không thì loại, rồi kết luận đúng điều đề hỏi.</li></ol>
        <p>Thường chọn ẩn là chính đại lượng đề hỏi. Ẩn phải có đơn vị.</p>`,
     saiHay:'Gọi ẩn không có đơn vị, không có điều kiện, hoặc giải xong quên trả lời. Bài tự luận mất điểm ở những chỗ này dù kết quả đúng.',
     hoi:{q:`Gọi ${x} (m) là chiều dài của hình chữ nhật, chiều rộng kém chiều dài 5 m. Điều kiện của ${x} là`,o:[`${x} > 0`,`${x} > 5`,`${x} < 5`,`${x} ≠ 0`],d:1,g:`Chiều rộng ${x} ${am} 5 phải dương nên ${x} > 5.`}},
    {t:'Lập bảng tóm tắt trước khi viết phương trình',
     h:`<p>Mỗi dạng có một công thức nối ba đại lượng. Kẻ bảng hai dòng cho hai tình huống, điền ẩn vào, ô còn lại tính từ công thức.</p>
        <div class="cuon"><table class="gt"><tr><th>Dạng</th><th>Công thức</th><th>Phương trình thường lấy từ</th></tr><tr><td>Chuyển động</td><td>thời gian = ${f('quãng đường','vận tốc')}</td><td>chênh lệch thời gian</td></tr><tr><td>Năng suất</td><td>số ngày = ${f('tổng sản phẩm','số làm mỗi ngày')}</td><td>chênh lệch số ngày</td></tr><tr><td>Diện tích</td><td>dài × rộng</td><td>diện tích đã cho</td></tr></table></div>`,
     hoi:{q:`Đi quãng đường 60 km với vận tốc ${x} (km/h) thì hết bao nhiêu giờ?`,o:[`60${x}`,f(x,60),f(60,x),`60 ${am} ${x}`],d:2,g:'Thời gian bằng quãng đường chia cho vận tốc.'}},
    {t:'Lấy cái lớn trừ cái nhỏ',
     h:`<p>Cùng một quãng đường, đi <b>nhanh hơn</b> thì tốn <b>ít thời gian hơn</b>. Vì vậy khi viết phương trình, lấy thời gian đi chậm trừ thời gian đi nhanh:</p>
        <p style="text-align:center;font-size:1.1em">${f(120,x)} ${am} ${f(120,`${x} + 10`)} = 1.</p>
        <p>Đơn vị hai vế phải giống nhau: 30 phút đổi thành 0,5 giờ, 20 phút thành ${f(1,3)} giờ.</p>`,
     saiHay:`Viết ${f(120,`${x} + 10`)} ${am} ${f(120,x)} = 1. Vế trái là số âm nên phương trình này không có nghiệm dương.`,
     hoi:{q:'Đến sớm hơn dự định 45 phút. Vế phải của phương trình (tính theo giờ) là',o:['45','0,45',f(3,4),f(4,3)],d:2,g:`45 phút = ${f(45,60)} giờ = ${f(3,4)} giờ.`}},
    {t:'Tăng liên tiếp theo phần trăm',
     h:`<p>Một đại lượng ban đầu là ${i('A')}, mỗi năm tăng thêm ${x} (viết dưới dạng số thập phân, chẳng hạn 5% = 0,05). Sau 1 năm có ${i('A')}(1 + ${x}), sau 2 năm có:</p>
        <p style="text-align:center;font-size:1.1em">${i('A')}(1 + ${x})<sup>2</sup>.</p>
        <p>Dùng cho gửi tiền có nhập lãi vào vốn, dân số, sản lượng.</p>`,
     saiHay:`Viết sau 2 năm có ${i('A')}(1 + 2${x}). Năm thứ hai tăng trên số đã tăng ở năm thứ nhất, không phải trên ${i('A')}.`,
     hoi:{q:'Gửi 100 triệu đồng, lãi suất 10% mỗi năm, lãi nhập vào vốn. Sau 2 năm có bao nhiêu triệu đồng?',o:['110','120','121','220'],d:2,g:'100 · 1,1<sup>2</sup> = 121 (triệu đồng).'}},
  ],
  nhoNhanh:[['Bước 1','Ẩn có đơn vị và điều kiện'],['Chuyển động','Thời gian đi chậm trừ thời gian đi nhanh'],['Dòng nước','Xuôi dòng cộng, ngược dòng trừ vận tốc dòng nước'],['Năng suất','Số ngày dự định trừ số ngày thực tế'],['Tăng 2 năm',`${i('A')}(1 + ${x})<sup>2</sup>`],['Bước 3','Loại nghiệm không hợp, trả lời đúng câu hỏi']],
  dang:[
    {t:'Diện tích, kích thước hình chữ nhật',ids:['k9-21-model','m9r-21-area','t9-21-rect','ds9-21-word'],thi:1,
     nhan:'Có mảnh vườn, sân, tấm bìa; cho quan hệ giữa dài và rộng cùng với diện tích.',
     cach:['Gọi chiều rộng là ẩn (m), điều kiện dương. Biểu diễn chiều dài theo ẩn.','Lập phương trình: rộng nhân dài bằng diện tích.','Giải, nhận nghiệm dương. Xem đề hỏi chiều rộng, chiều dài hay chu vi.'],
     vd:{de:'Sân bóng hình chữ nhật có chiều dài hơn chiều rộng 40 m, diện tích 4 500 m². Tính chu vi sân.',
       giai:[`Gọi ${x} (m) là chiều rộng, ${x} > 0. Chiều dài là ${x} + 40 (m).`,`Diện tích 4 500 m² nên ${x}(${x} + 40) = 4 500, tức là ${P2} + 40${x} ${am} 4 500 = 0.`,`${D1} = 20<sup>2</sup> + 4 500 = 4 900, ${can(D1)} = 70. ${x} = 50 (nhận) hoặc ${x} = ${am}90 (loại).`,`Sân rộng 50 m, dài 90 m. Chu vi: 2(50 + 90) = 280 (m).`]},
     sai:'Tìm xong chiều rộng thì dừng, trong khi đề hỏi chu vi.'},
    {t:'Chuyển động',ids:['k9-21-move','t9-21-move','ds9-21-move','h9-21-boat'],thi:2,
     nhan:'Có quãng đường, vận tốc, đến sớm hoặc muộn; hoặc ca nô xuôi dòng, ngược dòng.',
     cach:['Gọi vận tốc cần tìm là ẩn (km/h), điều kiện dương. Có dòng nước thì ẩn lớn hơn vận tốc dòng nước.','Viết hai khoảng thời gian: quãng đường chia vận tốc.','Lấy thời gian dài hơn trừ thời gian ngắn hơn bằng chênh lệch, đổi ra giờ.','Khử mẫu, giải, đối chiếu điều kiện.'],
     vd:{de:'Quãng đường 120 km. Nếu tăng vận tốc thêm 10 km/h thì xe đến sớm hơn 1 giờ. Tính vận tốc ban đầu.',
       giai:[`Gọi ${x} (km/h) là vận tốc ban đầu, ${x} > 0. Vận tốc sau khi tăng là ${x} + 10 (km/h).`,`Đến sớm hơn 1 giờ nên ${f(120,x)} ${am} ${f(120,`${x} + 10`)} = 1.`,`Khử mẫu: 120(${x} + 10) ${am} 120${x} = ${x}(${x} + 10), thu gọn được ${P2} + 10${x} ${am} 1 200 = 0.`,`${D1} = 5<sup>2</sup> + 1 200 = 1 225, ${can(D1)} = 35. ${x} = 30 (nhận) hoặc ${x} = ${am}40 (loại).`,'Vận tốc ban đầu của xe là 30 km/h.']},
     sai:'Để nguyên phút ở vế phải trong khi vế trái tính bằng giờ.'},
    {t:'Năng suất, công việc',ids:['h9-21-work'],thi:1,
     nhan:'Dự định làm một số sản phẩm, thực tế mỗi ngày làm thêm nên xong sớm.',
     cach:['Gọi số sản phẩm mỗi ngày theo dự định là ẩn, điều kiện nguyên dương.','Số ngày bằng tổng sản phẩm chia cho số làm mỗi ngày; viết cho dự định và thực tế.','Số ngày dự định trừ số ngày thực tế bằng số ngày xong sớm.'],
     vd:{de:'Một xưởng dự định may 600 áo. Thực tế mỗi ngày may thêm 10 áo nên xong sớm 2 ngày. Theo dự định mỗi ngày may bao nhiêu áo?',
       giai:[`Gọi ${x} (áo) là số áo may mỗi ngày theo dự định, ${x} nguyên dương. Thực tế mỗi ngày may ${x} + 10 áo.`,`${f(600,x)} ${am} ${f(600,`${x} + 10`)} = 2.`,`Khử mẫu, thu gọn: ${P2} + 10${x} ${am} 3 000 = 0. ${D1} = 25 + 3 000 = 3 025, ${can(D1)} = 55.`,`${x} = 50 (nhận) hoặc ${x} = ${am}60 (loại). Theo dự định mỗi ngày xưởng may 50 áo.`]},
     sai:'Bỏ sót chi tiết “còn làm vượt thêm một số sản phẩm”. Khi đó tổng thực tế khác tổng dự định nên tử số của hai phân số khác nhau.'},
    {t:'Tăng trưởng phần trăm, lãi nhập vốn',ids:['h9-21-rate'],thi:0,
     nhan:'Có lãi suất, tỉ lệ tăng, “sau 2 năm”, tỉ lệ mỗi năm như nhau.',
     cach:[`Gọi tỉ lệ mỗi năm là ${x}, viết dưới dạng số thập phân, ${x} > 0.`,`Lập phương trình ${i('A')}(1 + ${x})<sup>2</sup> = giá trị sau 2 năm.`,`Chia cho ${i('A')} rồi lấy căn. Không cần khai triển.`,'Đổi kết quả về phần trăm.'],
     vd:{de:'Gửi 200 triệu đồng, lãi nhập vào vốn hằng năm, sau 2 năm nhận 224,72 triệu đồng. Tính lãi suất mỗi năm.',
       giai:[`Gọi ${x} là lãi suất mỗi năm (dạng số thập phân), ${x} > 0.`,`200(1 + ${x})<sup>2</sup> = 224,72, suy ra (1 + ${x})<sup>2</sup> = 1,1236.`,`1 + ${x} = 1,06 hoặc 1 + ${x} = ${am}1,06. Vì ${x} > 0 nên ${x} = 0,06.`,'Lãi suất là 6% mỗi năm.']},
     sai:`Khai triển rồi tính ${D} với số thập phân dài, dễ bấm nhầm.`},
    {t:'Tìm số',ids:['k9-21-num'],thi:0,
     nhan:'Cho tích và mối quan hệ của hai số: liên tiếp, hơn kém nhau.',
     cach:['Gọi số nhỏ là ẩn. Hai số tự nhiên liên tiếp hơn kém nhau 1; hai số chẵn (hoặc lẻ) liên tiếp hơn kém nhau 2.','Lập phương trình theo tích, giải, đối chiếu với loại số đề yêu cầu.'],
     vd:{de:'Tích hai số tự nhiên lẻ liên tiếp bằng 143. Tìm hai số đó.',
       giai:[`Gọi số nhỏ là ${x} (${x} là số tự nhiên lẻ), số lớn là ${x} + 2.`,`${x}(${x} + 2) = 143, tức là ${P2} + 2${x} ${am} 143 = 0. ${D1} = 1 + 143 = 144, ${can(D1)} = 12.`,`${x} = 11 (nhận) hoặc ${x} = ${am}13 (loại). Hai số cần tìm là 11 và 13.`]},
     sai:`Gọi hai số lẻ liên tiếp là ${x} và ${x} + 1.`},
  ],
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
