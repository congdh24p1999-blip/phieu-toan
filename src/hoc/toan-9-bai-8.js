/* Bài học: Toán 9, Bài 8. Khai căn bậc hai với phép nhân và phép chia. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,a,b,am,mu,giua,can,f}=require('./ki-hieu.js');
const A=i('A'),B=i('B');
module.exports={
  mon:'toan',lop:9,bai:8,ch:3,
  moTa:'Khai căn một tích, nhân các căn bậc hai, khai căn một thương, chia các căn bậc hai và bài toán thực tế; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Nhân, chia hai căn bậc hai.','Khai căn một tích, một thương để tính nhanh không cần máy.','Rút gọn căn thức chứa chữ, giải bài thực tế có công thức chứa căn.'],
  lyThuyet:[
    {t:'Căn bậc hai với phép nhân',
     h:`${giua(`${can(A)} · ${can(B)} = ${can(i('AB'))} &nbsp; (${A} ≥ 0, ${B} ≥ 0)`)}
        <p>Đọc từ trái sang phải là <b>nhân các căn</b>: ${can(2)} · ${can(32)} = ${can(64)} = 8.</p>
        <p>Đọc từ phải sang trái là <b>khai căn một tích</b>: ${can('36 · 25')} = ${can(36)} · ${can(25)} = 6 · 5 = 30.</p><p>Quy tắc đúng cho nhiều thừa số không âm.</p>`,
     saiHay:`Dùng cho tổng: ${can('36 + 64')} không bằng 6 + 8. Tính tổng trước: ${can(100)} = 10.`,
     hoi:{q:`${can(12)} · ${can(3)} bằng`,o:[can(15),'6','36','18'],d:1,g:`${can('12 · 3')} = ${can(36)} = 6.`}},
    {t:'Căn bậc hai với phép chia',
     h:`${giua(`${f(can(A),can(B))} = ${can(f(A,B))} &nbsp; (${A} ≥ 0, ${B} > 0)`)}
        <p>Chia hai căn: ${f(can(50),can(2))} = ${can(25)} = 5. Khai căn một thương: ${can(f(49,81))} = ${f(can(49),can(81))} = ${f(7,9)}.</p>
        <p>Số thập phân thì đổi ra phân số: ${can('0,64')} = ${can(f(64,100))} = ${f(8,10)} = 0,8.</p>`,
     saiHay:`Chỉ khai căn tử mà bỏ quên mẫu: ${can(f(5,9))} = ${f(can(5),3)}, không phải ${f(can(5),9)}.`,
     hoi:{q:`${f(can(108),can(3))} bằng`,o:['36','6',can(105),'9'],d:1,g:`${can(f(108,3))} = ${can(36)} = 6.`}},
    {t:'Căn thức chứa chữ',
     h:`<p>Khi có chữ, khai căn của bình phương phải qua dấu giá trị tuyệt đối:</p>
        <p style="text-align:center">${can(`25${mu(a)}`)} = ${can(25)} · ${can(mu(a))} = 5|${a}|.</p>
        <p>Đề cho ${a} ≥ 0 thì bằng 5${a}; cho ${a} < 0 thì bằng ${am}5${a}. Ví dụ với ${a} < 0: ${can(`3${a}`)} không xác định, nhưng ${can(`${am}3${a}`)} · ${can(`${am}27${a}`)} = ${can(`81${mu(a)}`)} = 9|${a}| = ${am}9${a}.</p>`,
     saiHay:`Viết ${can(`25${mu(a)}`)} = 5${a} khi đề chưa cho dấu của ${a}.`,
     hoi:{q:`Với ${a} < 0, ${can(`16${mu(a)}`)} bằng`,o:[`4${a}`,`${am}4${a}`,`16${a}`,`${am}16${a}`],d:1,g:`4|${a}| = ${am}4${a}, là một số dương vì ${a} âm.`}},
    {t:'Khai triển bình phương có căn',
     h:`<p>Các hằng đẳng thức vẫn dùng được với căn bậc hai, chỉ cần nhớ ${mu(`(${can(a)})`)} = ${a}:</p>
        <ul><li>${mu(`(${can(3)} + 2)`)} = 3 + 4${can(3)} + 4 = 7 + 4${can(3)}.</li><li>(${can(7)} ${am} ${can(5)})(${can(7)} + ${can(5)}) = 7 ${am} 5 = 2.</li></ul>
        <p>Dòng thứ hai cho một số nguyên, không còn căn. Bài 9 dùng đúng mẹo này để làm mất căn ở mẫu.</p>`,
     saiHay:`${mu(`(${can(3)} + 2)`)} = 3 + 4 = 7, quên hai lần tích.`,
     hoi:{q:`(${can(10)} ${am} 1)(${can(10)} + 1) bằng`,o:['99','9','11',`10 ${am} 2${can(10)}`],d:1,g:`${mu(`(${can(10)})`)} ${am} ${mu(1)} = 10 ${am} 1 = 9.`}},
  ],
  nhoNhanh:[[`${can(A)} · ${can(B)}`,`${can(i('AB'))}, với ${A}, ${B} ≥ 0`],[`${can(A)} : ${can(B)}`,`${can(f(A,B))}, với ${A} ≥ 0, ${B} > 0`],[can(`${A} + ${B}`),'Không tách được'],[can(mu(A)),`|${A}|`],['Số thập phân','Đổi ra phân số có mẫu 100']],
  dang:[
    {t:'Nhân, chia, khai căn số',ids:['k9-8-mul','k9o-8-prod','k9o-8-quot','m9l-8-mul','h9-8-nhan','ds9o-8-calc','ds9p-8-ab'],
     nhan:'Tích hoặc thương của các căn mà từng căn đứng riêng thì không khai được.',
     cach:['Gộp về một dấu căn: tích thành căn của tích, thương thành căn của thương.','Tính số dưới dấu căn. Số to thì tách thành các bình phương.','Nhân căn với một tổng: nhân lần lượt từng số hạng.'],
     vd:{de:`Tính: a) ${can('2,5')} · ${can(40)}; b) ${f(can(192),can(12))}; c) ${can(5)} · (${can(45)} ${am} ${can(20)}).`,
       giai:[`a) ${can('2,5 · 40')} = ${can(100)} = 10.`,`b) ${can(f(192,12))} = ${can(16)} = 4.`,`c) ${can('5 · 45')} ${am} ${can('5 · 20')} = ${can(225)} ${am} ${can(100)} = 15 ${am} 10 = 5.`]},
     sai:`Trừ dưới dấu căn: ${can(45)} ${am} ${can(20)} không bằng ${can(25)}.`},
    {t:'Tách thừa số chính phương, khai triển',ids:['k9-8-out','k9p-8-pow'],
     nhan:`Dưới dấu căn là số không chính phương như 27, 72; hoặc bình phương của một tổng có căn.`,
     cach:['Tìm ước chính phương lớn nhất: 4, 9, 16, 25, 36, 49, …','Khai căn thừa số đó, thừa số còn lại giữ dưới dấu căn.','Bình phương một tổng: đủ ba số hạng.'],
     vd:{de:`Viết ${can(72)} dưới dạng ${a}${can(b)} với ${b} nhỏ nhất và khai triển ${mu(`(3 ${am} ${can(2)})`)}.`,
       giai:[`72 = 36 · 2 nên ${can(72)} = ${can(36)} · ${can(2)} = 6${can(2)}.`,`${mu(`(3 ${am} ${can(2)})`)} = 9 ${am} 2 · 3 · ${can(2)} + 2 = 11 ${am} 6${can(2)}.`]},
     sai:`Dừng ở ${can(72)} = 3${can(8)}. Số 8 còn chứa thừa số chính phương 4.`},
    {t:'Bài thực tế có công thức chứa căn',ids:['t9p-8-rect','t9p-8-speed','t9p-8-ratio','k9p-8-tv'],
     nhan:'Cho công thức vận tốc, hiệu điện thế; kích thước màn hình; hoặc hỏi “gấp bao nhiêu lần”.',
     cach:['Thay số vào công thức, tính gọn dưới dấu căn rồi mới khai.','“Gấp bao nhiêu lần”: lập tỉ số hai giá trị, gộp dưới một dấu căn, phần chung sẽ rút gọn.','Để ý đơn vị và yêu cầu làm tròn.'],
     vd:{de:`Thời gian rơi tự do của một vật từ độ cao ${i('h')} (m) là ${i('t')} = ${can(f(i('h'),5))} (giây). Vật rơi từ độ cao 80 m mất bao lâu? Độ cao gấp 9 lần thì thời gian rơi gấp mấy lần?`,
       giai:[`${i('t')} = ${can(f(80,5))} = ${can(16)} = 4 (giây).`,`Độ cao 9${i('h')}: ${can(f(`9${i('h')}`,5))} = ${can(9)} · ${can(f(i('h'),5))} = 3${i('t')}.`,'Thời gian rơi gấp 3 lần.']},
     sai:'Trả lời gấp 9 lần. Độ cao nằm dưới dấu căn nên phải khai căn của 9.'},
  ],
  giai:{
    'k9-8-mul':['*'],'k9o-8-prod':['*'],'k9o-8-quot':['*'],'m9l-8-mul':['*'],'k9-8-out':['Tách số dưới dấu căn thành tích có một thừa số là số chính phương.','*'],'k9p-8-pow':['*'],
    't9p-8-rect':['*'],'t9p-8-speed':['*'],'t9p-8-ratio':['*'],'k9p-8-tv':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
