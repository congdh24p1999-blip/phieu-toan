/* Bài học: Toán 9, Bài 20. Định lí Viète và ứng dụng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,x,a,b,c,m,P2,f,am,D,D1,x1,x2,can}=require('./ki-hieu.js');
const PT=`${a}${P2} + ${b}${x} + ${c} = 0`,S=i('S'),P=i('P'),mu=(s,n=2)=>`${s}<sup>${n}</sup>`;
module.exports={
  mon:'toan',lop:9,bai:20,ch:6,
  moTa:'Tổng và tích hai nghiệm, nhẩm nghiệm, tính biểu thức của hai nghiệm, tìm hai số, bài toán tham số m; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Viết được tổng và tích hai nghiệm mà không cần giải phương trình.','Nhẩm nghiệm nhanh khi tổng các hệ số bằng 0; tìm hai số khi biết tổng và tích.',`Tính biểu thức của ${x1}, ${x2} và tìm tham số ${m}, không quên điều kiện có nghiệm.`],
  lyThuyet:[
    {t:'Định lí Viète',
     h:`<p>Nếu ${x1}, ${x2} là hai nghiệm của phương trình ${PT} (${a} ≠ 0) thì:</p>
        <p style="text-align:center;font-size:1.1em">${x1} + ${x2} = ${am}${f(b,a)}, &nbsp; ${x1}${x2} = ${f(c,a)}.</p>
        <p>Chỉ được dùng khi phương trình <b>có nghiệm</b>, tức là ${D} ≥ 0 (hoặc ${D1} ≥ 0). Phương trình ${P2} ${am} ${x} + 1 = 0 có ${D} = ${am}3 < 0: không có nghiệm nào, nên không có tổng và tích hai nghiệm.</p>`,
     saiHay:`Quên dấu trừ ở tổng. Với ${P2} ${am} 7${x} + 10 = 0 thì ${b} = ${am}7, nên ${x1} + ${x2} = 7, không phải ${am}7.`,
     hoi:{q:`Phương trình 2${P2} + 6${x} ${am} 8 = 0 có tổng hai nghiệm bằng`,o:['3',`${am}3`,`${am}4`,`${am}6`],d:1,g:`${a} = 2, ${b} = 6 nên tổng là ${am}${f(6,2)} = ${am}3. Số ${am}4 là tích hai nghiệm.`}},
    {t:'Nhẩm nghiệm khi tổng các hệ số bằng 0',
     h:`<ul><li>${a} + ${b} + ${c} = 0: hai nghiệm là ${x1} = 1 và ${x2} = ${f(c,a)}.</li><li>${a} ${am} ${b} + ${c} = 0: hai nghiệm là ${x1} = ${am}1 và ${x2} = ${am}${f(c,a)}.</li></ul>
        <p>Ví dụ ${P2} ${am} 6${x} + 5 = 0: 1 ${am} 6 + 5 = 0 nên hai nghiệm là 1 và 5.</p>
        <p>Khi đã biết một nghiệm, nghiệm kia tìm bằng tổng hoặc tích: phương trình ${P2} ${am} 7${x} + 12 = 0 có một nghiệm là 3 thì nghiệm kia là 7 ${am} 3 = 4.</p>`,
     hoi:{q:`Hai nghiệm của phương trình 3${P2} ${am} 5${x} ${am} 8 = 0 là`,o:[`1 và ${f(8,3)}`,`${am}1 và ${f(8,3)}`,`1 và ${am}${f(8,3)}`,`${am}1 và ${am}${f(8,3)}`],d:1,g:`${a} ${am} ${b} + ${c} = 3 + 5 ${am} 8 = 0 nên ${x1} = ${am}1, ${x2} = ${am}${f(`${am}8`,3)} = ${f(8,3)}.`}},
    {t:'Tìm hai số khi biết tổng và tích',
     h:`<p>Hai số có tổng ${S} và tích ${P} là hai nghiệm của phương trình <b>${P2} ${am} ${S}${x} + ${P} = 0</b>.</p>
        <p>Hai số đó tồn tại khi ${mu(S)} ${am} 4${P} ≥ 0.</p>
        <p>Ví dụ: mảnh vườn có nửa chu vi 20 m, diện tích 96 m² thì hai kích thước là nghiệm của ${P2} ${am} 20${x} + 96 = 0, tức là 12 m và 8 m.</p>`,
     saiHay:`Viết ${P2} + ${S}${x} + ${P} = 0. Trước ${S} là dấu trừ.`,
     hoi:{q:`Có hai số nào có tổng bằng 4 và tích bằng 5 không?`,o:['Có','Không có'],d:1,g:`${mu(4)} ${am} 4 · 5 = ${am}4 < 0 nên không có hai số như vậy.`}},
    {t:'Đưa biểu thức về tổng và tích',
     h:`<p>Đặt ${S} = ${x1} + ${x2}, ${P} = ${x1}${x2}. Bốn kết quả nên thuộc:</p>
        <ul><li>${mu(x1)} + ${mu(x2)} = ${mu(S)} ${am} 2${P}</li><li>${mu(`(${x1} ${am} ${x2})`)} = ${mu(S)} ${am} 4${P}</li><li>${mu(x1,3)} + ${mu(x2,3)} = ${mu(S,3)} ${am} 3${S}${P}</li><li>${f(1,x1)} + ${f(1,x2)} = ${f(S,P)} (khi ${P} ≠ 0)</li></ul>`,
     saiHay:`Viết ${mu(x1)} + ${mu(x2)} = ${mu(S)}. Bình phương của tổng còn có thêm 2${x1}${x2}, phải trừ đi.`,
     hoi:{q:`Phương trình ${P2} ${am} 5${x} + 1 = 0 có hai nghiệm ${x1}, ${x2}. Giá trị của ${mu(x1)} + ${mu(x2)} là`,o:['25','23','27','24'],d:1,g:`${S} = 5, ${P} = 1 nên ${mu(S)} ${am} 2${P} = 25 ${am} 2 = 23.`}},
  ],
  nhoNhanh:[['Trước khi dùng Viète',`Kiểm tra ${D} ≥ 0`],['Tổng, tích',`${x1} + ${x2} = ${am}${f(b,a)}, ${x1}${x2} = ${f(c,a)}`],[`${a} + ${b} + ${c} = 0`,`Nghiệm 1 và ${f(c,a)}`],[`${a} ${am} ${b} + ${c} = 0`,`Nghiệm ${am}1 và ${am}${f(c,a)}`],['Hai số tổng, tích',`Nghiệm của ${P2} ${am} ${S}${x} + ${P} = 0`]],
  dang:[
    {t:'Tính tổng và tích hai nghiệm',ids:['k9-20-sum','ds9-20-viete'],thi:1,
     nhan:`Đề hỏi thẳng ${x1} + ${x2}, ${x1}${x2}, thường là câu trắc nghiệm.`,
     cach:[`Ghi ${a}, ${b}, ${c} kèm dấu. Kiểm tra ${D} ≥ 0.`,`Tổng: lấy ${am}${b} chia cho ${a}. Tích: lấy ${c} chia cho ${a}.`],
     vd:{de:`Không giải phương trình, tính tổng và tích hai nghiệm của 2${P2} ${am} 7${x} + 3 = 0.`,
       giai:[`${a} = 2, ${b} = ${am}7, ${c} = 3. ${D} = 49 ${am} 24 = 25 > 0 nên phương trình có hai nghiệm.`,`${x1} + ${x2} = ${f(7,2)}; ${x1}${x2} = ${f(3,2)}.`]},
     sai:`Quên chia cho ${a} khi ${a} ≠ 1.`},
    {t:'Nhẩm nghiệm, tìm nghiệm còn lại',ids:['k9-20-root','h9-20-kia'],thi:3,
     nhan:`Tổng ${a} + ${b} + ${c} hoặc ${a} ${am} ${b} + ${c} bằng 0; hoặc đề cho sẵn một nghiệm.`,
     cach:[`Cộng thử ${a} + ${b} + ${c}, rồi ${a} ${am} ${b} + ${c}. Bằng 0 thì đọc ngay nghiệm.`,`Nếu cho sẵn một nghiệm: biết ${a}, ${b} thì dùng tổng, biết ${a}, ${c} thì dùng tích.`],
     vd:{de:`Phương trình ${P2} + ${m}${x} ${am} 15 = 0 có một nghiệm bằng 3. Tìm nghiệm còn lại và tìm ${m}.`,
       giai:[`Đã biết ${a} = 1, ${c} = ${am}15 nên dùng tích: ${x1}${x2} = ${am}15.`,`${x1} = 3 nên ${x2} = ${am}15 : 3 = ${am}5.`,`Tổng: 3 + (${am}5) = ${am}2 = ${am}${m}, suy ra ${m} = 2.`]},
     sai:`Trường hợp ${a} ${am} ${b} + ${c} = 0, nghiệm thứ hai là ${am}${f(c,a)}, hay bị quên dấu trừ.`},
    {t:'Tính biểu thức của hai nghiệm',ids:['k9-20-expr','k9n5-20-sym','t9-20-expr','h9-20-phan','t9-v-viete'],thi:4,
     nhan:`Có câu “không giải phương trình, tính giá trị biểu thức”, biểu thức không đổi khi đổi chỗ ${x1} và ${x2}.`,
     cach:[`Kiểm tra ${D} > 0, viết ${S} = ${x1} + ${x2} và ${P} = ${x1}${x2}.`,`Biến đổi biểu thức về ${S} và ${P}. Có mẫu thì quy đồng trước.`,'Thay số, số âm để trong ngoặc.',`Biểu thức lệch, chẳng hạn ${mu(x1)} + 3${x2}: dùng ${x1} là nghiệm để thay ${mu(x1)} bằng biểu thức bậc nhất.`],
     vd:{de:`Phương trình ${P2} ${am} 3${x} + 1 = 0 có hai nghiệm ${x1}, ${x2}. Không giải phương trình, tính ${i('Q')} = ${f(x1,x2)} + ${f(x2,x1)}.`,
       giai:[`${D} = 9 ${am} 4 = 5 > 0. Theo Viète: ${x1} + ${x2} = 3, ${x1}${x2} = 1.`,`Quy đồng: ${i('Q')} = ${f(`${mu(x1)} + ${mu(x2)}`,`${x1}${x2}`)}.`,`${mu(x1)} + ${mu(x2)} = ${mu(3)} ${am} 2 · 1 = 7. Vậy ${i('Q')} = ${f(7,1)} = 7.`]},
     sai:`Giải ra nghiệm có căn rồi thay số: đề ghi “không giải phương trình” thì cách làm này dễ mất điểm.`},
    {t:'Tìm hai số biết tổng và tích',ids:['k9-20-find','h9-20-hai'],thi:0,
     nhan:'Đề cho tổng và tích hai số, hoặc cho chu vi và diện tích hình chữ nhật.',
     cach:[`Tìm tổng ${S} và tích ${P}. Với hình chữ nhật, ${S} là <b>nửa</b> chu vi.`,`Lập phương trình ${P2} ${am} ${S}${x} + ${P} = 0 rồi giải.`,'Hai nghiệm là hai số cần tìm; chiều dài là số lớn hơn.'],
     vd:{de:'Hình chữ nhật có chu vi 34 m, diện tích 60 m². Tìm hai kích thước.',
       giai:[`Nửa chu vi là 17 m nên hai kích thước có tổng 17, tích 60.`,`Hai kích thước là nghiệm của ${P2} ${am} 17${x} + 60 = 0. ${D} = 289 ${am} 240 = 49, ${can(49)} = 7.`,`${x} = 12 hoặc ${x} = 5. Chiều dài 12 m, chiều rộng 5 m.`]},
     sai:'Lấy cả chu vi làm tổng hai kích thước.'},
    {t:`Tìm tham số ${m} để hai nghiệm thoả mãn điều kiện`,ids:['t9-20-m','ds9-20-param','t9nc-20-vi','t9nc-20-pos'],thi:3,
     nhan:`Phương trình chứa ${m}, đề cho một hệ thức giữa ${x1} và ${x2}, hoặc yêu cầu hai nghiệm dương, trái dấu.`,
     cach:[`Tìm điều kiện của ${m} để phương trình có nghiệm: ${D} ≥ 0 (hai nghiệm phân biệt thì ${D} > 0).`,`Viết tổng và tích theo ${m}.`,`Biến đổi hệ thức về tổng, tích để có phương trình ẩn ${m}, rồi giải.`,`<b>Đối chiếu</b> với điều kiện ở bước 1, loại giá trị không hợp.`],
     vd:{de:`Tìm ${m} để phương trình ${P2} ${am} 2(${m} + 1)${x} + ${mu(m)} + 3 = 0 có hai nghiệm ${x1}, ${x2} thoả mãn ${mu(x1)} + ${mu(x2)} = 22.`,
       giai:[`${D1} = ${mu(`(${m} + 1)`)} ${am} (${mu(m)} + 3) = 2${m} ${am} 2 ≥ 0 khi ${m} ≥ 1.`,`${x1} + ${x2} = 2(${m} + 1), ${x1}${x2} = ${mu(m)} + 3.`,`${mu(x1)} + ${mu(x2)} = 4${mu(`(${m} + 1)`)} ${am} 2(${mu(m)} + 3) = 2${mu(m)} + 8${m} ${am} 2.`,`2${mu(m)} + 8${m} ${am} 2 = 22, tức là ${mu(m)} + 4${m} ${am} 12 = 0, được ${m} = 2 hoặc ${m} = ${am}6.`,`Điều kiện ${m} ≥ 1 nên chỉ nhận ${m} = 2.`]},
     sai:`Không xét ${D} nên nhận cả ${m} = ${am}6. Bước đối chiếu điều kiện luôn phải viết ra.`},
  ],
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
