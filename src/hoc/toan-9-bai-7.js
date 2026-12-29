/* Bài học: Toán 9, Bài 7. Căn bậc hai và căn thức bậc hai. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,a,am,mu,giua,can}=require('./ki-hieu.js');
const A=i('A'),P=i('P');
module.exports={
  mon:'toan',lop:9,bai:7,ch:3,
  moTa:'Căn bậc hai, căn thức bậc hai, điều kiện xác định, hằng đẳng thức căn của bình phương bằng giá trị tuyệt đối; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Phân biệt căn bậc hai và căn bậc hai số học.','Tìm điều kiện để căn thức xác định.','Rút gọn căn của một bình phương, bỏ dấu giá trị tuyệt đối đúng dấu.'],
  lyThuyet:[
    {t:'Căn bậc hai của một số',
     h:`<p>Căn bậc hai của số không âm ${a} là số ${x} sao cho ${mu(x)} = ${a}.</p>
        <ul><li>Số <b>dương</b> ${a} có đúng hai căn bậc hai đối nhau: ${can(a)} (số dương) và ${am}${can(a)} (số âm).</li><li>Số 0 có một căn bậc hai là 0.</li><li>Số <b>âm</b> không có căn bậc hai.</li></ul>
        <p>Riêng ${can(a)} là căn bậc hai <b>số học</b>, luôn không âm. Ví dụ 49 có hai căn bậc hai là 7 và ${am}7, còn ${can(49)} = 7.</p>`,
     saiHay:`Viết ${can(49)} = ±7. Kí hiệu ${can('&nbsp;')} chỉ một số không âm duy nhất.`,
     hoi:{q:'Các căn bậc hai của 0,09 là',o:['0,3',`0,3 và ${am}0,3`,`0,03 và ${am}0,03`,`0,81`],d:1,g:`${mu('0,3')} = 0,09 và ${mu(`(${am}0,3)`)} = 0,09.`}},
    {t:'Căn thức bậc hai và điều kiện xác định',
     h:`<p>Biểu thức dạng ${can(A)}, với ${A} là một biểu thức đại số, gọi là căn thức bậc hai.</p>${giua(`${can(A)} xác định khi ${A} ≥ 0.`)}
        <p>Ví dụ ${can(`8 ${am} 2${x}`)} xác định khi 8 ${am} 2${x} ≥ 0, ${am}2${x} ≥ ${am}8, ${x} ≤ 4.</p>`,
     saiHay:`Cho ${x} ≥ 0 thay vì cho cả biểu thức dưới dấu căn không âm.`,
     hoi:{q:`${can(`3${x} + 6`)} xác định khi`,o:[`${x} ≥ 0`,`${x} ≥ ${am}2`,`${x} ≤ ${am}2`,`${x} > ${am}2`],d:1,g:`3${x} + 6 ≥ 0 nên ${x} ≥ ${am}2. Tại ${x} = ${am}2 căn thức bằng 0, vẫn xác định.`}},
    {t:'Căn của một bình phương',
     h:`${giua(`${can(mu(A))} = |${A}|`)}<ul><li>${A} ≥ 0 thì ${can(mu(A))} = ${A}.</li><li>${A} < 0 thì ${can(mu(A))} = ${am}${A}.</li></ul>
        <p>Ví dụ ${can(mu(`(${am}5)`))} = |${am}5| = 5. Với ${x} < 2: ${can(mu(`(${x} ${am} 2)`))} = |${x} ${am} 2| = 2 ${am} ${x}, vì ${x} ${am} 2 âm.</p>`,
     saiHay:`${can(mu(`(${am}5)`))} = ${am}5. Căn bậc hai số học không thể âm.`,
     hoi:{q:`${can(mu(`(1 ${am} ${can(3)})`))} bằng`,o:[`1 ${am} ${can(3)}`,`${can(3)} ${am} 1`,`1 + ${can(3)}`,'4'],d:1,g:`${can(3)} > 1 nên 1 ${am} ${can(3)} âm, giá trị tuyệt đối của nó là ${can(3)} ${am} 1.`}},
    {t:'Bình phương của căn, so sánh hai căn',
     h:`<ul><li>Với ${a} ≥ 0: ${mu(`(${can(a)})`)} = ${a}. Khác với ${can(mu(a))} = |${a}|, đúng cho mọi ${a}.</li><li>Với ${a}, ${i('b')} ≥ 0: ${a} < ${i('b')} thì ${can(a)} < ${can(i('b'))}.</li></ul>
        <p>So sánh 3 với ${can(11)}: 3 = ${can(9)} < ${can(11)}. Nhờ đó biết 3 ${am} ${can(11)} là số âm.</p>
        <p>Máy tính cầm tay cho ${can(11)} ≈ 3,3166. Đề yêu cầu làm tròn thì chỉ làm tròn ở bước cuối.</p>`,
     hoi:{q:`So sánh 4 và ${can(15)}:`,o:[`4 < ${can(15)}`,`4 > ${can(15)}`,`4 = ${can(15)}`,'Không so sánh được'],d:1,g:`4 = ${can(16)} và 16 > 15.`}},
  ],
  nhoNhanh:[['Số dương','Hai căn bậc hai đối nhau'],[can(a),'Luôn không âm'],[`${can(A)} xác định`,`${A} ≥ 0`],[can(mu(A)),`|${A}|`],['Bỏ dấu | |','Xét dấu biểu thức bên trong trước']],
  dang:[
    {t:'Tính căn bậc hai',ids:['k9-7-sqrt','k9p-7-approx','t9p-7-val','t9p-7-circle'],
     nhan:'Tính giá trị căn của số, tìm các căn bậc hai, tính giá trị căn thức tại một giá trị của ẩn, tìm độ dài từ diện tích.',
     cach:['“Căn bậc hai của” một số dương: hai giá trị. Có sẵn dấu căn: một giá trị.','Căn thức: thay số, tính gọn dưới dấu căn trước, rồi mới khai căn.','Diện tích cho trước: viết công thức, rút bình phương của độ dài, lấy căn dương.'],
     vd:{de:`Một mảnh sân hình vuông có diện tích 30 m². Tính cạnh sân (làm tròn đến hàng phần mười) và giá trị của ${can(`${mu(x)} ${am} 3${x}`)} tại ${x} = ${am}1.`,
       giai:[`Cạnh sân: ${can(30)} ≈ 5,5 (m). Cạnh là độ dài nên chỉ lấy giá trị dương.`,`Tại ${x} = ${am}1: ${mu(`(${am}1)`)} ${am} 3 · (${am}1) = 1 + 3 = 4, căn thức bằng ${can(4)} = 2.`]},
     sai:`${can('9 + 16')} = 3 + 4. Phải cộng trước: ${can(25)} = 5.`},
    {t:'Tìm điều kiện xác định',ids:['k9-7-cond','t9-7-cond','ds9r-7-cond'],
     nhan:'Đề hỏi căn thức xác định, có nghĩa khi nào; hoặc đếm số nguyên để biểu thức xác định.',
     cach:['Cho biểu thức dưới mỗi dấu căn lớn hơn hoặc bằng 0.','Căn nằm dưới mẫu thì phải lớn hơn 0.','Nhiều căn: lấy phần chung của các điều kiện.'],
     vd:{de:`Có bao nhiêu số nguyên ${x} để ${can(`${x} + 2`)} + ${can(`5 ${am} ${x}`)} xác định?`,
       giai:[`${x} + 2 ≥ 0 nên ${x} ≥ ${am}2.`,`5 ${am} ${x} ≥ 0 nên ${x} ≤ 5.`,`${am}2 ≤ ${x} ≤ 5: các số nguyên từ ${am}2 đến 5, có 5 ${am} (${am}2) + 1 = 8 số.`]},
     sai:'Đếm thiếu một số vì lấy hiệu hai đầu mà quên cộng 1.'},
    {t:'Rút gọn căn của bình phương',ids:['k9-7-abs','k9p-7-simp','k9p-7-sq','t9-7-sq','t9p-7-int','ds9p-7-abs'],
     nhan:`Dưới dấu căn là một bình phương, hoặc là ${mu(x)} ${am} 6${x} + 9 viết được thành bình phương.`,
     cach:['Viết biểu thức dưới dấu căn thành bình phương.',`Dùng ${can(mu(A))} = |${A}|.`,`Xét dấu ${A} theo điều kiện của đề, hoặc so sánh hai số, rồi bỏ dấu giá trị tuyệt đối.`],
     vd:{de:`Rút gọn ${P} = ${can(`${mu(x)} ${am} 6${x} + 9`)} + ${x} với ${x} < 3.`,
       giai:[`${mu(x)} ${am} 6${x} + 9 = ${mu(`(${x} ${am} 3)`)} nên căn thức bằng |${x} ${am} 3|.`,`${x} < 3 thì ${x} ${am} 3 < 0, |${x} ${am} 3| = 3 ${am} ${x}.`,`${P} = 3 ${am} ${x} + ${x} = 3.`]},
     sai:'Bỏ dấu giá trị tuyệt đối mà không nhìn điều kiện.'},
    {t:'Tìm x biết căn thức',ids:['h9-7-tim'],
     nhan:`Phương trình có dạng ${can(A)} = một số, hoặc căn của bình phương bằng một số.`,
     cach:['Vế phải âm: không có giá trị nào.',`Vế phải ${i('k')} ≥ 0: bình phương hai vế, ${A} = ${mu(i('k'))}.`,`Dạng ${can(mu(A))} = ${i('k')}: viết |${A}| = ${i('k')}, có hai trường hợp ${A} = ${i('k')} hoặc ${A} = ${am}${i('k')}.`],
     vd:{de:`Tìm ${x}, biết: a) ${can(`2${x} + 1`)} = 5; b) ${can(mu(`(${x} ${am} 1)`))} = 4.`,
       giai:[`a) 2${x} + 1 = 25, ${x} = 12.`,`b) |${x} ${am} 1| = 4 nên ${x} ${am} 1 = 4 hoặc ${x} ${am} 1 = ${am}4.`,`${x} = 5 hoặc ${x} = ${am}3.`]},
     sai:`Ở câu b chỉ tìm được ${x} = 5, sót trường hợp âm.`},
  ],
  giai:{
    'k9-7-sqrt':['*'],'k9p-7-approx':['*'],'t9p-7-val':['*'],'t9p-7-circle':['*'],'k9-7-cond':['*'],'t9-7-cond':['*'],'k9-7-abs':['*'],'k9p-7-simp':['*'],'k9p-7-sq':['*'],'t9-7-sq':['*'],'t9p-7-int':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
