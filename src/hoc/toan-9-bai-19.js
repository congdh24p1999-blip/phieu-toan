/* Bài học: Toán 9, Bài 19. Phương trình bậc hai một ẩn. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,x,y,a,b,c,P2,f,am,D,D1,x1,x2,can}=require('./ki-hieu.js');
const PT=`${a}${P2} + ${b}${x} + ${c} = 0`;
module.exports={
  mon:'toan',lop:9,bai:19,ch:6,sim:'giao',
  moTa:'Công thức nghiệm, công thức nghiệm thu gọn, mô phỏng giao điểm parabol và đường thẳng, 5 dạng bài có cách giải.',
  mucTieu:[`Nhận ra phương trình bậc hai và đọc đúng hệ số ${a}, ${b}, ${c}.`,`Tính ${D} hoặc ${D1} để biết phương trình có mấy nghiệm, rồi giải.`,'Tìm giao điểm của parabol với đường thẳng, giải bài toán thực tế dẫn đến phương trình bậc hai.'],
  lyThuyet:[
    {t:'Phương trình bậc hai một ẩn',
     h:`<p>Là phương trình có dạng ${PT}, trong đó ${a}, ${b}, ${c} là các số đã cho và <b>${a} ≠ 0</b>.</p>
        <p>Hệ số lấy <b>kèm dấu</b> đứng trước nó. Phương trình 2${P2} ${am} 5${x} + 1 = 0 có ${a} = 2, ${b} = ${am}5, ${c} = 1.</p>`,
     saiHay:`Với 3${P2} ${am} 7 = 0, viết ${b} = ${am}7 là sai. Không có số hạng chứa ${x} nên ${b} = 0, còn ${c} = ${am}7.`,
     hoi:{q:`Phương trình ${P2} ${am} 4${x} = 0 có các hệ số là`,o:[`${a} = 1, ${b} = ${am}4, ${c} = 0`,`${a} = 1, ${b} = 4, ${c} = 0`,`${a} = 0, ${b} = ${am}4, ${c} = 1`,`${a} = 1, ${b} = 0, ${c} = ${am}4`],d:0,g:`Số đứng trước ${x} là ${am}4 nên ${b} = ${am}4; không có hệ số tự do nên ${c} = 0.`}},
    {t:`Hai trường hợp giải nhanh: thiếu ${b} hoặc thiếu ${c}`,
     h:`<ul><li><b>Thiếu ${c}</b> (${c} = 0): đặt ${x} làm nhân tử chung. Ví dụ 3${P2} ${am} 6${x} = 0 viết thành 3${x}(${x} ${am} 2) = 0, nên ${x} = 0 hoặc ${x} = 2.</li>
        <li><b>Thiếu ${b}</b> (${b} = 0): đưa về ${P2} = số. Ví dụ 2${P2} ${am} 18 = 0 viết thành ${P2} = 9, nên ${x} = 3 hoặc ${x} = ${am}3.</li></ul>
        <p>Phương trình như (${x} ${am} 1)<sup>2</sup> = 16 cũng làm như trường hợp thứ hai: ${x} ${am} 1 = 4 hoặc ${x} ${am} 1 = ${am}4.</p>`,
     saiHay:`Chia cả hai vế của 3${P2} = 6${x} cho ${x} rồi kết luận ${x} = 2. Làm vậy mất nghiệm ${x} = 0.`,
     hoi:{q:`Phương trình ${P2} + 9 = 0 có mấy nghiệm?`,o:['Vô nghiệm','1 nghiệm','2 nghiệm'],d:0,g:`${P2} = ${am}9 không xảy ra, vì bình phương của một số không bao giờ âm.`}},
    {t:'Công thức nghiệm',
     h:`<p>Với phương trình ${PT} (${a} ≠ 0), tính <b>${D} = ${b}<sup>2</sup> ${am} 4${a}${c}</b>:</p>
        <div class="cuon"><table class="gt"><tr><th scope="row">${D} > 0</th><td>Hai nghiệm phân biệt: ${x1} = ${f(`${am}${b} + ${can(D)}`,`2${a}`)}, ${x2} = ${f(`${am}${b} ${am} ${can(D)}`,`2${a}`)}</td></tr><tr><th scope="row">${D} = 0</th><td>Nghiệm kép: ${x1} = ${x2} = ${am}${f(b,`2${a}`)}</td></tr><tr><th scope="row">${D} < 0</th><td>Vô nghiệm</td></tr></table></div>
        <p>Nếu ${a} và ${c} <b>trái dấu</b> thì ${D} > 0, phương trình chắc chắn có hai nghiệm phân biệt.</p>`,
     saiHay:`Với ${b} = ${am}5, viết ${b}<sup>2</sup> = ${am}25. Đúng phải là (${am}5)<sup>2</sup> = 25.`,
     hoi:{q:`Phương trình ${P2} + 3${x} + 5 = 0 có ${D} bằng`,o:['29','11',`${am}11`,`${am}17`],d:2,g:`${D} = 3<sup>2</sup> ${am} 4 · 1 · 5 = 9 ${am} 20 = ${am}11 < 0. Phương trình vô nghiệm.`}},
    {t:`Công thức nghiệm thu gọn, khi ${b} chẵn`,
     h:`<p>Đặt ${b} = 2${b}′ và tính <b>${D1} = ${b}′<sup>2</sup> ${am} ${a}${c}</b>. Số sẽ nhỏ hơn 4 lần so với ${D} nên dễ tính.</p>
        <ul><li>${D1} > 0: hai nghiệm ${x1} = ${f(`${am}${b}′ + ${can(D1)}`,a)}, ${x2} = ${f(`${am}${b}′ ${am} ${can(D1)}`,a)};</li><li>${D1} = 0: nghiệm kép ${x1} = ${x2} = ${am}${f(`${b}′`,a)};</li><li>${D1} < 0: vô nghiệm.</li></ul>`,
     saiHay:`Trộn hai công thức: tính ${D1} nhưng lại chia cho 2${a}. Dùng ${D1} thì mẫu là ${a}, dùng ${D} thì mẫu là 2${a}.`,
     hoi:{q:`Phương trình ${P2} ${am} 6${x} + 5 = 0 có ${D1} bằng`,o:['16','4','14','31'],d:1,g:`${b}′ = ${am}3 nên ${D1} = (${am}3)<sup>2</sup> ${am} 1 · 5 = 4. Số 16 là ${D}, gấp 4 lần ${D1}.`}},
  ],
  nhoNhanh:[[`Thiếu ${c}`,`Đặt ${x} làm nhân tử chung, luôn có nghiệm ${x} = 0`],[`Thiếu ${b}`,`Đưa về ${P2} = số, lấy cả hai giá trị đối nhau`],[D,`${b}<sup>2</sup> ${am} 4${a}${c}; nghiệm chia cho 2${a}`],[`${D1} (${b} chẵn)`,`${b}′<sup>2</sup> ${am} ${a}${c}; nghiệm chia cho ${a}`],[`${a}, ${c} trái dấu`,'Luôn có hai nghiệm phân biệt']],
  dang:[
    {t:'Nhận dạng phương trình, xác định hệ số',ids:['k9-19-which','k9p-19-std','ds9-19-eq'],thi:0,
     nhan:`Đề hỏi phương trình nào là bậc hai, hoặc yêu cầu đưa về dạng ${PT}.`,
     cach:['Khai triển, chuyển hết sang vế trái và thu gọn.',`Kiểm tra số mũ cao nhất của ${x} là 2 và hệ số của ${P2} khác 0.`,`Đọc ${a}, ${b}, ${c} kèm dấu; số hạng nào không có thì hệ số bằng 0.`],
     vd:{de:`Đưa phương trình (${x} ${am} 3)<sup>2</sup> = 2${x} + 1 về dạng ${PT} và nêu các hệ số.`,
       giai:[`Khai triển vế trái: ${P2} ${am} 6${x} + 9 = 2${x} + 1.`,`Chuyển vế, đổi dấu: ${P2} ${am} 6${x} ${am} 2${x} + 9 ${am} 1 = 0.`,`Thu gọn: ${P2} ${am} 8${x} + 8 = 0. Vậy ${a} = 1, ${b} = ${am}8, ${c} = 8.`]},
     sai:'Chuyển vế mà quên đổi dấu, hoặc đọc hệ số khi chưa thu gọn.'},
    {t:`Tính ${D}, ${D1} và xét số nghiệm`,ids:['k9-19-delta','k9-19-dp','k9-19-count'],thi:1,
     nhan:'Đề hỏi giá trị của biệt thức, hoặc hỏi phương trình có mấy nghiệm mà không cần giải.',
     cach:[`Ghi ra ${a}, ${b}, ${c}. Nếu ${b} chẵn, tính ${D1} cho gọn.`,'Thay số, số âm phải để trong ngoặc.',`So với 0: lớn hơn 0 thì hai nghiệm phân biệt, bằng 0 thì nghiệm kép, nhỏ hơn 0 thì vô nghiệm.`],
     vd:{de:`Phương trình 2${P2} ${am} 3${x} + 4 = 0 có mấy nghiệm?`,
       giai:[`${a} = 2, ${b} = ${am}3, ${c} = 4.`,`${D} = (${am}3)<sup>2</sup> ${am} 4 · 2 · 4 = 9 ${am} 32 = ${am}23.`,`${D} < 0 nên phương trình vô nghiệm.`]},
     sai:`Khi ${c} âm, ${am}4${a}${c} thành số dương. Nhiều bạn vẫn trừ nên sai ${D}.`},
    {t:'Giải phương trình bậc hai',ids:['k9-19-solve','t9-19-root','ds9-19-solve','h9-19-khuyet'],thi:5,
     nhan:'Đề yêu cầu giải phương trình, tìm tập nghiệm, nghiệm lớn nhất hoặc nhỏ nhất.',
     cach:[`Thiếu ${b} hoặc thiếu ${c}: giải nhanh, không cần ${D}.`,`Đủ ba hệ số: tính ${D} (hoặc ${D1}), rồi dùng công thức nghiệm.`,'Thay một nghiệm vào phương trình ban đầu để thử lại, hoặc bấm máy kiểm tra.'],
     vd:{de:`Giải phương trình 2${P2} + ${x} ${am} 6 = 0.`,
       giai:[`${a} = 2, ${b} = 1, ${c} = ${am}6. ${D} = 1<sup>2</sup> ${am} 4 · 2 · (${am}6) = 49 > 0, ${can(D)} = 7.`,`${x1} = ${f(`${am}1 + 7`,4)} = ${f(3,2)}; ${x2} = ${f(`${am}1 ${am} 7`,4)} = ${am}2.`,`Thử lại với ${x} = ${am}2: 2 · 4 ${am} 2 ${am} 6 = 0, đúng. Vậy phương trình có hai nghiệm ${f(3,2)} và ${am}2.`]},
     sai:`Chia mỗi ${can(D)} cho 2${a} mà quên chia ${am}${b}. Cả tử số ${am}${b} ± ${can(D)} đều phải chia.`},
    {t:'Giao điểm của parabol và đường thẳng',ids:['h9-19-giao','k9n5-18-cut'],thi:0,
     nhan:`Đề cho parabol ${y} = ${a}${P2} và một đường thẳng, hỏi số điểm chung hoặc toạ độ giao điểm.`,
     cach:[`Viết phương trình hoành độ giao điểm: cho hai vế phải bằng nhau.`,`Chuyển về dạng bậc hai. Số nghiệm chính là số điểm chung.`,`Giải ra ${x}, rồi thay vào hàm số để tìm ${y}.`],
     vd:{de:`Tìm toạ độ giao điểm của parabol ${y} = ${P2} và đường thẳng ${y} = ${x} + 2.`,
       giai:[`Phương trình hoành độ giao điểm: ${P2} = ${x} + 2, tức là ${P2} ${am} ${x} ${am} 2 = 0.`,`${D} = (${am}1)<sup>2</sup> ${am} 4 · 1 · (${am}2) = 9 > 0, nên ${x} = 2 hoặc ${x} = ${am}1: có hai giao điểm.`,`${x} = 2 thì ${y} = 4; ${x} = ${am}1 thì ${y} = 1. Hai giao điểm là (2; 4) và (${am}1; 1).`]},
     sai:`Tìm được ${x} rồi dừng. Giao điểm là một điểm nên phải có đủ cả ${x} và ${y}.`},
    {t:'Bài toán thực tế dẫn đến phương trình bậc hai',ids:['t9p-19-throw','t9p-19-garden','t9p-19-box','k9p-19-pho'],
     nhan:'Đề cho sẵn công thức (độ cao, doanh thu) hoặc cho diện tích, thể tích và hỏi một kích thước.',
     cach:['Gọi ẩn, ghi điều kiện của ẩn ngay từ đầu.','Thay số liệu vào công thức để có phương trình bậc hai, rồi giải.','Đối chiếu từng nghiệm với điều kiện, loại nghiệm không hợp, trả lời kèm đơn vị.'],
     vd:{de:`Một vật được ném lên từ mặt đất, độ cao sau ${i('t')} giây là ${i('h')} = 20${i('t')} ${am} 5${i('t')}<sup>2</sup> (mét). Sau bao lâu vật ở độ cao 15 m?`,
       giai:[`Cho ${i('h')} = 15, với ${i('t')} > 0: 20${i('t')} ${am} 5${i('t')}<sup>2</sup> = 15.`,`Chuyển vế và chia cho 5: ${i('t')}<sup>2</sup> ${am} 4${i('t')} + 3 = 0. ${D1} = (${am}2)<sup>2</sup> ${am} 3 = 1 nên ${i('t')} = 1 hoặc ${i('t')} = 3.`,`Cả hai đều thoả mãn: vật ở độ cao 15 m sau 1 giây (lúc bay lên) và sau 3 giây (lúc rơi xuống).`]},
     sai:'Giữ cả nghiệm âm của độ dài, thời gian; hoặc ngược lại, loại nhầm một nghiệm dương vẫn hợp lí.'},
  ],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
