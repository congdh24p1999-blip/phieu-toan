/* Bài học: Toán 9, Bài 5. Bất đẳng thức và tính chất. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,a,b,c,am,mu,f}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
const P=i('P');
module.exports={
  mon:'toan',lop:9,bai:5,ch:2,
  moTa:'Kí hiệu bất đẳng thức, tính chất bắc cầu, liên hệ với phép cộng và phép nhân, tìm giá trị lớn nhất, nhỏ nhất; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Đọc và viết đúng các kí hiệu >, <, ≥, ≤.','Dùng tính chất cộng, nhân để so sánh, biết khi nào phải đổi chiều.','Chứng minh bất đẳng thức đơn giản và tìm giá trị lớn nhất, nhỏ nhất.'],
  lyThuyet:[
    {t:'Kí hiệu và cách đọc',
     h:`<p>Hệ thức dạng ${a} > ${b}, ${a} < ${b}, ${a} ≥ ${b}, ${a} ≤ ${b} là bất đẳng thức; ${a} là vế trái, ${b} là vế phải.</p>${bang(['Lời','Kí hiệu'],[['không nhỏ hơn, ít nhất, tối thiểu','≥'],['không lớn hơn, nhiều nhất, tối đa','≤'],['lớn hơn, vượt quá','>'],['nhỏ hơn, dưới, chưa tới','<']])}
        <p>${a} ≥ ${b} nghĩa là ${a} > ${b} hoặc ${a} = ${b}. Vì vậy 5 ≥ 5 là khẳng định đúng.</p>`,
     saiHay:'Dịch “không lớn hơn” thành dấu <. Không lớn hơn thì vẫn có thể bằng, nên phải là ≤.',
     hoi:{q:`Biển báo ghi tốc độ tối đa 50 km/h. Tốc độ ${i('v')} được phép thoả mãn`,o:[`${i('v')} < 50`,`${i('v')} ≤ 50`,`${i('v')} ≥ 50`,`${i('v')} > 50`],d:1,g:'Đi đúng 50 km/h vẫn không vi phạm.'}},
    {t:'Cùng chiều và bắc cầu',
     h:`<p>${a} < ${b} và ${c} < ${i('d')} là hai bất đẳng thức <b>cùng chiều</b>; ${a} < ${b} và ${c} > ${i('d')} là <b>ngược chiều</b>.</p>
        <p>Bắc cầu: nếu ${a} < ${b} và ${b} < ${c} thì ${a} < ${c}. Nhờ vậy có thể so sánh qua một số trung gian. Ví dụ ${f(2025,2024)} > 1 và 1 > ${f(2023,2024)} nên ${f(2025,2024)} > ${f(2023,2024)}.</p>`,
     hoi:{q:`Biết ${a} < ${b} và ${c} < ${b}. So sánh ${a} và ${c}:`,o:[`${a} < ${c}`,`${a} > ${c}`,`${a} = ${c}`,'Chưa kết luận được'],d:3,g:`Cả hai đều nhỏ hơn ${b}, nhưng số nào lớn hơn thì chưa biết. Ví dụ ${b} = 5: ${a} = 1, ${c} = 2 hoặc ${a} = 2, ${c} = 1.`}},
    {t:'Cộng cùng một số',
     h:`<p>Cộng cùng một số vào hai vế thì bất đẳng thức <b>giữ nguyên chiều</b>:</p><p style="text-align:center">${a} < ${b} thì ${a} + ${c} < ${b} + ${c}.</p>
        <p>Đúng với mọi số ${c}, kể cả số âm, nên trừ hai vế cho cùng một số cũng giữ chiều.</p><p>Hệ quả hay dùng: ${a} < ${b} khi và chỉ khi ${a} ${am} ${b} < 0. Muốn so sánh hai biểu thức, xét dấu của hiệu.</p>`,
     hoi:{q:`Cho ${a} > ${b}. Khẳng định nào đúng?`,o:[`${a} ${am} 7 < ${b} ${am} 7`,`${a} ${am} 7 > ${b} ${am} 7`,`${a} + 7 < ${b} + 7`,`${a} ${am} 7 = ${b} ${am} 7`],d:1,g:`Trừ 7 tức là cộng ${am}7, chiều giữ nguyên.`}},
    {t:'Nhân với cùng một số',
     h:`<ul><li>Nhân hai vế với <b>số dương</b>: giữ nguyên chiều.</li><li>Nhân hai vế với <b>số âm</b>: đổi chiều.</li></ul>
        <p>2 < 3. Nhân với 4: 8 < 12. Nhân với ${am}4: ${am}8 > ${am}12.</p><p>Chia cho một số khác 0 là nhân với nghịch đảo của nó nên quy tắc giống hệt.</p>`,
     saiHay:`Nhân hai vế với ${a} khi chưa biết ${a} dương hay âm. Từ ${x} > 1 không suy ra được ${a}${x} > ${a}.`,
     hoi:{q:`Cho ${am}3${a} > ${am}3${b}. Khi đó`,o:[`${a} > ${b}`,`${a} < ${b}`,`${a} = ${b}`,'chưa kết luận được'],d:1,g:`Chia hai vế cho ${am}3, là số âm, nên đổi chiều.`}},
  ],
  nhoNhanh:[['Ít nhất','≥'],['Nhiều nhất','≤'],['Cộng, trừ','Giữ chiều'],['Nhân, chia số dương','Giữ chiều'],['Nhân, chia số âm','Đổi chiều'],['Bình phương',`${mu(i('A'))} ≥ 0 với mọi ${i('A')}`]],
  dang:[
    {t:'Viết, nhận ra bất đẳng thức đúng',ids:['k9o-5-read','k9o-5-true'],
     nhan:'Đề cho câu lời, hỏi kí hiệu; hoặc cho bốn bất đẳng thức số, hỏi cái nào đúng.',
     cach:['Gạch chân từ chỉ quan hệ rồi đổi ra dấu.','Với bất đẳng thức số: tính gọn hai vế rồi so sánh.','Hai vế bằng nhau thì dấu ≥, ≤ đúng, dấu >, < sai.'],
     vd:{de:`Viết thành bất đẳng thức: “Số tiền ${i('t')} (nghìn đồng) trong ví của An ít nhất là 50” và cho biết ${am}3 + 5 ≥ 2 đúng hay sai.`,
       giai:[`“Ít nhất là 50” nghĩa là 50 hoặc nhiều hơn: ${i('t')} ≥ 50.`,`${am}3 + 5 = 2 và 2 ≥ 2 đúng, vì dấu ≥ gồm cả trường hợp bằng.`]},
     sai:'Cho rằng 2 ≥ 2 là sai vì 2 không lớn hơn 2.'},
    {t:'So sánh hai biểu thức',ids:['k9-5-prop','k9-5-cmp','k9-5-mul','m9l-5-mul','ds9-5-prop','ds9p-5-num'],
     nhan:`Cho ${a} < ${b} hoặc ${a} > ${b}, hỏi so sánh hai biểu thức cùng dạng như ${am}2${a} + 1 và ${am}2${b} + 1.`,
     cach:['Bắt đầu từ bất đẳng thức đã cho.','Nhân với hệ số trước. Hệ số âm thì đổi chiều.','Cộng số hạng tự do sau. Không đổi chiều nữa.'],
     vd:{de:`Cho ${a} < ${b}. So sánh 5 ${am} 2${a} và 5 ${am} 2${b}.`,
       giai:[`Nhân hai vế của ${a} < ${b} với ${am}2 (số âm): ${am}2${a} > ${am}2${b}.`,`Cộng 5 vào hai vế: 5 ${am} 2${a} > 5 ${am} 2${b}.`]},
     sai:'Đổi chiều cả khi cộng số âm. Chỉ phép nhân, phép chia với số âm mới đổi chiều.'},
    {t:'Giá trị lớn nhất, nhỏ nhất khi biết khoảng của ẩn',ids:['t9p-5-lin','t9p-5-range','h9-5-tong'],
     nhan:`Cho ${a} ≥ một số hoặc ${x} nằm giữa hai số, hỏi giá trị lớn nhất hay nhỏ nhất của biểu thức bậc nhất.`,
     cach:['Biến đổi từ điều kiện của ẩn: nhân, rồi cộng.','Hai điều kiện cùng chiều thì cộng từng vế được.','Kiểm tra dấu bằng xảy ra khi nào rồi mới kết luận.'],
     vd:{de:`Cho ${am}1 ≤ ${x} ≤ 4. Tìm giá trị lớn nhất và nhỏ nhất của ${P} = 3 ${am} 2${x}.`,
       giai:[`Nhân các vế với ${am}2, đổi chiều: 2 ≥ ${am}2${x} ≥ ${am}8.`,`Cộng 3: 5 ≥ ${P} ≥ ${am}5.`,`${P} = 5 khi ${x} = ${am}1, ${P} = ${am}5 khi ${x} = 4.`,`Giá trị lớn nhất là 5, giá trị nhỏ nhất là ${am}5.`]},
     sai:`Thay ${x} lớn nhất để được ${P} lớn nhất. Hệ số của ${x} âm thì ngược lại.`},
    {t:'Giá trị nhỏ nhất nhờ bình phương',ids:['t9-5-min'],
     nhan:`Biểu thức bậc hai ${mu(x)} + ${i('p')}${x} + ${i('q')}, hỏi giá trị nhỏ nhất.`,
     cach:[`Lấy nửa hệ số của ${x} để lập bình phương: ${mu(x)} + ${i('p')}${x} = ${mu(`(${x} + ${f(i('p'),2)})`)} ${am} ${mu(`(${f(i('p'),2)})`)}.`,'Bình phương luôn lớn hơn hoặc bằng 0.','Nêu giá trị của ẩn để dấu bằng xảy ra.'],
     vd:{de:`Tìm giá trị nhỏ nhất của ${P} = ${mu(x)} ${am} 10${x} + 31.`,
       giai:[`${P} = ${mu(x)} ${am} 10${x} + 25 + 6 = ${mu(`(${x} ${am} 5)`)} + 6.`,`${mu(`(${x} ${am} 5)`)} ≥ 0 nên ${P} ≥ 6.`,`Dấu bằng xảy ra khi ${x} = 5. Giá trị nhỏ nhất là 6.`]},
     sai:'Trả lời giá trị nhỏ nhất là 5. Số 5 là giá trị của ẩn, không phải của biểu thức.'},
  ],
  giai:{
    'k9o-5-read':['*'],'k9o-5-true':['*'],'k9-5-prop':['*'],'k9-5-cmp':['*'],'k9-5-mul':['*'],'m9l-5-mul':['*'],
    't9p-5-lin':['*'],'t9p-5-range':['*'],'t9-5-min':['Viết biểu thức thành một bình phương cộng một số.','*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
