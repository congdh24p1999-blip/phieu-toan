/* Bài học: Toán 9, Bài 10. Căn bậc ba và căn thức bậc ba. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,a,b,am,mu,giua,ba,can}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
const A=i('A');
module.exports={
  mon:'toan',lop:9,bai:10,ch:3,
  moTa:'Căn bậc ba của một số, căn thức bậc ba, so sánh, tìm x và bài toán hình lập phương; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Tính căn bậc ba, kể cả của số âm.','Rút gọn và tính giá trị căn thức bậc ba.','Tìm x và giải bài toán về cạnh hình lập phương.'],
  lyThuyet:[
    {t:'Căn bậc ba của một số',
     h:`<p>Căn bậc ba của số ${a} là số ${x} thoả mãn ${mu(x,3)} = ${a}, kí hiệu ${ba(a)}.</p>
        <p><b>Mọi số</b> đều có <b>đúng một</b> căn bậc ba, cùng dấu với nó. ${ba(27)} = 3 vì ${mu(3,3)} = 27; ${ba(`${am}27`)} = ${am}3 vì ${mu(`(${am}3)`,3)} = ${am}27; ${ba(0)} = 0.</p>${bang([a,'1','2','3','4','5','6','7','8','9','10'],[[mu(a,3),'1','8','27','64','125','216','343','512','729','1000']])}`,
     saiHay:`Nói ${ba(`${am}8`)} không tồn tại. Đó là căn bậc hai; căn bậc ba của số âm vẫn có và là số âm.`,
     hoi:{q:`${ba(`${am}64`)} bằng`,o:[`${am}8`,`${am}4`,'4','Không tồn tại'],d:1,g:`${mu(`(${am}4)`,3)} = ${am}64.`}},
    {t:'So sánh căn bậc ba và căn bậc hai',
     h:bang(['','Căn bậc hai','Căn bậc ba'],[['Số âm','không có','có, là số âm'],['Số dương','hai căn đối nhau','một căn'],['Khử căn',`${can(mu(A))} = |${A}|`,`${ba(mu(A,3))} = ${A}`],['Điều kiện',`${A} ≥ 0`,'không cần']])+`<p>Với mọi ${a}: ${mu(`(${ba(a)})`,3)} = ${ba(mu(a,3))} = ${a}, không có dấu giá trị tuyệt đối.</p>`,
     hoi:{q:`${ba(mu(`(2 ${am} ${can(5)})`,3))} bằng`,o:[`${can(5)} ${am} 2`,`2 ${am} ${can(5)}`,`2 + ${can(5)}`,`|2 ${am} ${can(5)}|`],d:1,g:`Căn bậc ba của ${mu(A,3)} luôn bằng ${A}, giữ nguyên dấu.`}},
    {t:'So sánh và đưa thừa số vào trong',
     h:`<p>Căn bậc ba giữ thứ tự: ${a} < ${b} thì ${ba(a)} < ${ba(b)}.</p>
        <p>Muốn đưa một số vào trong dấu căn bậc ba thì <b>lập phương</b> số đó: 2${ba(5)} = ${ba(`${mu(2,3)} · 5`)} = ${ba(40)}.</p>
        <p>So sánh 3 và ${ba(25)}: 3 = ${ba(27)} > ${ba(25)}.</p>`,
     saiHay:`Đưa vào trong mà chỉ bình phương: 2${ba(5)} không bằng ${ba(20)}.`,
     hoi:{q:`Số nào lớn nhất?`,o:['4',ba(65),ba(60),`2${ba(7)}`],d:1,g:`4 = ${ba(64)}, 2${ba(7)} = ${ba(56)}. Lớn nhất là ${ba(65)}.`}},
    {t:'Căn thức bậc ba',
     h:`<p>Biểu thức dạng ${ba(A)}, với ${A} là biểu thức đại số, gọi là căn thức bậc ba. Căn thức này xác định với mọi giá trị làm cho ${A} xác định.</p>
        <p>Rút gọn bằng cách viết ${A} thành lập phương. Ví dụ ${mu(x,3)} + 6${mu(x)} + 12${x} + 8 = ${mu(`(${x} + 2)`,3)} nên căn bậc ba của nó bằng ${x} + 2.</p>
        <p>Nhắc lại: ${mu(`(${a} + ${b})`,3)} = ${mu(a,3)} + 3${mu(a)}${b} + 3${a}${mu(b)} + ${mu(b,3)}.</p>`,
     hoi:{q:`${ba(`27${mu(x,3)}`)} bằng`,o:[`9${x}`,`3${x}`,`3|${x}|`,`27${x}`],d:1,g:`27${mu(x,3)} = ${mu(`(3${x})`,3)}.`}},
  ],
  nhoNhanh:[['Mọi số','Có đúng một căn bậc ba'],['Căn bậc ba của số âm','Là số âm'],[ba(mu(A,3)),`${A}, không có dấu | |`],['Đưa vào trong','Lập phương thừa số'],['Hình lập phương thể tích V',`Cạnh bằng ${ba(i('V'))}`]],
  dang:[
    {t:'Tính và so sánh',ids:['k9-10-cube','k9-10-calc','t9-10-calc','k9-10-cmp','k9p-10-approx','ds9-7-sqrt','ds9-8-ops'],
     nhan:'Tính căn bậc ba của số, biểu thức cộng trừ các căn bậc ba, so sánh hai căn.',
     cach:['Nhớ lập phương của các số từ 1 đến 10.','Số âm: tính với số dương rồi thêm dấu âm.','So sánh: đưa hết vào trong một dấu căn bậc ba.'],
     vd:{de:`Tính ${A} = ${ba(125)} ${am} 2${ba(`${am}8`)} + ${ba('0,027')} và so sánh 3${ba(2)} với ${ba(50)}.`,
       giai:[`${ba(125)} = 5, ${ba(`${am}8`)} = ${am}2, ${ba('0,027')} = 0,3.`,`${A} = 5 ${am} 2 · (${am}2) + 0,3 = 9,3.`,`3${ba(2)} = ${ba('27 · 2')} = ${ba(54)} > ${ba(50)}.`]},
     sai:`Trừ số âm thành trừ: ${am}2 · (${am}2) = +4.`},
    {t:'Rút gọn, tính giá trị căn thức',ids:['k9p-10-cub','k9p-10-val','t9p-10-poly','ds9p-10-prop'],
     nhan:'Dưới dấu căn bậc ba là lập phương, hoặc đa thức bậc ba khai triển từ một lập phương.',
     cach:[`Nhận ra ${mu(`(${a} ± ${b})`,3)}: số hạng đầu và số hạng cuối là lập phương.`,'Thử lại hai số hạng giữa.','Rút gọn xong mới thay số.'],
     vd:{de:`Rút gọn rồi tính giá trị của ${ba(`${mu(x,3)} ${am} 9${mu(x)} + 27${x} ${am} 27`)} tại ${x} = ${am}4.`,
       giai:[`${mu(x,3)} và 27 = ${mu(3,3)}; 9${mu(x)} = 3 · ${mu(x)} · 3; 27${x} = 3 · ${x} · ${mu(3)}. Vậy đa thức bằng ${mu(`(${x} ${am} 3)`,3)}.`,`Căn thức bằng ${x} ${am} 3.`,`Tại ${x} = ${am}4: ${am}4 ${am} 3 = ${am}7.`]},
     sai:'Đổi kết quả âm thành dương vì nhầm với căn bậc hai.'},
    {t:'Tìm x, bài toán hình lập phương',ids:['t9-10-eq','t9p-10-box'],
     nhan:`Phương trình ${ba(A)} = một số, hoặc biết thể tích hình lập phương hỏi cạnh.`,
     cach:['Lập phương hai vế. Không cần điều kiện.','Thể tích hình lập phương bằng lập phương của cạnh nên cạnh bằng căn bậc ba của thể tích.'],
     vd:{de:`a) Tìm ${x}, biết ${ba(`4 ${am} ${x}`)} = ${am}3. b) Một bể kính hình lập phương chứa đầy được 50 lít nước. Tính cạnh của bể (đo trong lòng, làm tròn đến hàng phần mười, đơn vị dm).`,
       giai:[`a) 4 ${am} ${x} = ${am}27 nên ${x} = 31.`,`b) 50 lít = 50 dm³. Cạnh bằng ${ba(50)} ≈ 3,7 (dm).`]},
     sai:'Lấy căn bậc hai của thể tích.'},
  ],
  giai:{
    'k9-10-cube':['*'],'k9-10-calc':['*'],'t9-10-calc':['*'],'k9-10-cmp':['*'],'k9p-10-approx':['*'],'k9p-10-cub':['*'],'k9p-10-val':['*'],'t9p-10-poly':['*'],'t9-10-eq':['*'],'t9p-10-box':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
