/* Bài học: Toán 9, Bài 9. Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,a,b,m,am,mu,giua,can,f}=require('./ki-hieu.js');
const A=i('A'),B=i('B'),P=i('P'),r=can(x);
module.exports={
  mon:'toan',lop:9,bai:9,ch:3,
  moTa:'Đưa thừa số ra ngoài, vào trong dấu căn, trục căn thức ở mẫu, rút gọn biểu thức chứa căn và câu hỏi phụ; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Đưa thừa số ra ngoài, vào trong dấu căn; cộng trừ các căn giống nhau.','Khử căn ở mẫu bằng biểu thức liên hợp.','Rút gọn biểu thức chứa căn và trả lời câu hỏi phụ, dạng hay gặp trong đề vào lớp 10.'],
  lyThuyet:[
    {t:'Đưa thừa số ra ngoài, vào trong dấu căn',
     h:`<ul><li><b>Ra ngoài:</b> với ${b} ≥ 0 thì ${can(`${mu(a)}${b}`)} = |${a}|${can(b)}. Ví dụ ${can(75)} = ${can('25 · 3')} = 5${can(3)}.</li>
        <li><b>Vào trong:</b> với ${a} ≥ 0 thì ${a}${can(b)} = ${can(`${mu(a)}${b}`)}; với ${a} < 0 thì ${a}${can(b)} = ${am}${can(`${mu(a)}${b}`)}.</li></ul>
        <p>Đưa vào trong để so sánh: 3${can(5)} = ${can(45)}, 5${can(2)} = ${can(50)} nên 3${can(5)} < 5${can(2)}.</p>
        <p>Đưa ra ngoài để cộng trừ: chỉ cộng được các căn có <b>cùng số dưới dấu căn</b>. ${can(75)} ${am} ${can(12)} = 5${can(3)} ${am} 2${can(3)} = 3${can(3)}.</p>`,
     saiHay:`Đưa số âm vào trong dấu căn: ${am}2${can(3)} = ${can(12)}. Đúng phải là ${am}${can(12)}.`,
     hoi:{q:`2${can(5)} + ${can(20)} bằng`,o:[`3${can(5)}`,`4${can(5)}`,`2${can(25)}`,`3${can(25)}`],d:1,g:`${can(20)} = 2${can(5)} nên tổng bằng 4${can(5)}.`}},
    {t:'Khử mẫu dưới dấu căn',
     h:`<p>Muốn biểu thức dưới dấu căn không còn mẫu, nhân cả tử và mẫu để mẫu thành bình phương:</p>
        <p style="text-align:center">${can(f(3,5))} = ${can(f('3 · 5','5 · 5'))} = ${f(can(15),5)}.</p><p>Mẫu có chữ thì để ý dấu: với ${a} > 0, ${can(f(2,a))} = ${f(can(`2${a}`),a)}.</p>`,
     hoi:{q:`${can(f(7,2))} bằng`,o:[f(can(7),2),f(can(14),2),can(14),f(can(14),4)],d:1,g:`${can(f('7 · 2','2 · 2'))} = ${f(can(14),2)}.`}},
    {t:'Trục căn thức ở mẫu',
     h:`<ul><li>Mẫu là một căn: nhân cả tử và mẫu với chính căn đó. ${f(6,can(3))} = ${f(`6${can(3)}`,3)} = 2${can(3)}.</li>
        <li>Mẫu là tổng hoặc hiệu: nhân với <b>biểu thức liên hợp</b>, tức là đổi dấu ở giữa. ${f(4,`${can(5)} ${am} 1`)} = ${f(`4(${can(5)} + 1)`,`5 ${am} 1`)} = ${can(5)} + 1.</li></ul>
        <p>Mẫu mất căn vì (${can(a)} ${am} ${can(b)})(${can(a)} + ${can(b)}) = ${a} ${am} ${b}.</p>`,
     saiHay:'Nhân mẫu với biểu thức liên hợp mà quên nhân tử.',
     hoi:{q:`Biểu thức liên hợp của ${can(7)} + 2 là`,o:[`2 + ${can(7)}`,`${can(7)} ${am} 2`,`${am}${can(7)} ${am} 2`,`7 ${am} 4`],d:1,g:`(${can(7)} + 2)(${can(7)} ${am} 2) = 7 ${am} 4 = 3.`}},
    {t:'Rút gọn biểu thức chứa căn',
     h:`<ol><li>Phân tích các mẫu thành nhân tử. Với ${x} ≥ 0 thì ${x} ${am} 4 = (${r} ${am} 2)(${r} + 2), ${x} ${am} ${r} = ${r}(${r} ${am} 1).</li><li>Tìm điều kiện: dưới dấu căn không âm, các mẫu khác 0.</li><li>Quy đồng, thu gọn tử, phân tích tử thành nhân tử rồi rút gọn.</li></ol>
        <p>Coi ${r} như một chữ ${i('t')} thì phép tính giống hệt phân thức lớp 8: ${x} = ${mu(i('t'))}.</p>`,
     saiHay:'Tính giá trị của biểu thức tại một số mà không kiểm tra điều kiện trước.',
     hoi:{q:`Với ${x} ≥ 0, ${x} ≠ 9, ${f(`${x} ${am} 9`,`${r} ${am} 3`)} bằng`,o:[`${r} ${am} 3`,`${r} + 3`,`${x} + 3`,'3'],d:1,g:`Tử bằng (${r} ${am} 3)(${r} + 3).`}},
  ],
  nhoNhanh:[['Ra ngoài dấu căn',`${can(`${mu(a)}${b}`)} = |${a}|${can(b)}`],['Vào trong dấu căn','Bình phương số dương, dấu âm để ngoài'],['Cộng trừ căn','Phải cùng số dưới dấu căn'],['Mẫu có tổng, hiệu','Nhân với biểu thức liên hợp'],[`${x} ${am} ${mu(a)}`,`(${r} ${am} ${a})(${r} + ${a})`],['Trước khi thay số','Kiểm tra điều kiện']],
  dang:[
    {t:'Cộng, trừ các căn, đưa vào trong dấu căn',ids:['h9-9-vao','k9-9-sum','t9-9-sum','t9-8-calc','ds9-9-rad'],
     nhan:`Biểu thức chỉ có số, gồm nhiều căn như ${can(12)}, ${can(27)}, ${can(48)}.`,
     cach:['Đưa thừa số ra ngoài để các căn có cùng số dưới dấu căn.','Cộng trừ các hệ số, giữ nguyên phần căn.'],
     vd:{de:`Rút gọn ${A} = 2${can(18)} ${am} ${can(50)} + 3${can(8)}.`,
       giai:[`${can(18)} = 3${can(2)}, ${can(50)} = 5${can(2)}, ${can(8)} = 2${can(2)}.`,`${A} = 6${can(2)} ${am} 5${can(2)} + 6${can(2)} = 7${can(2)}.`]},
     sai:`Cộng các số dưới dấu căn: ${can(2)} + ${can(8)} không bằng ${can(10)}.`},
    {t:'Trục căn thức ở mẫu',ids:['k9-9-ration','h9-9-truc'],
     nhan:'Mẫu có căn.',
     cach:['Mẫu một căn: nhân với căn đó. Mẫu tổng, hiệu: nhân với biểu thức liên hợp.','Tính mẫu bằng hiệu hai bình phương.','Rút gọn tử với mẫu.'],
     vd:{de:`Rút gọn ${B} = ${f(6,`3 ${am} ${can(3)}`)} ${am} ${f(3,can(3))}.`,
       giai:[`${f(6,`3 ${am} ${can(3)}`)} = ${f(`6(3 + ${can(3)})`,`9 ${am} 3`)} = 3 + ${can(3)}.`,`${f(3,can(3))} = ${can(3)}.`,`${B} = 3 + ${can(3)} ${am} ${can(3)} = 3.`]},
     sai:`Lấy liên hợp của 3 ${am} ${can(3)} là ${can(3)} ${am} 3. Đó chỉ là số đối, mẫu vẫn còn căn.`},
    {t:'Rút gọn rồi tính giá trị, tìm x',ids:['k9-9-expr','n9-v-radform','t9-9-expr','ds9-9-expr'],
     nhan:`Biểu thức chứa ${r}, kèm điều kiện; câu sau hỏi giá trị tại một số hoặc tìm ${x}. Đây là bài quen thuộc trong đề vào lớp 10.`,
     cach:['Phân tích mẫu, tìm mẫu chung.','Quy đồng, thu gọn, rút gọn phân thức.',`Tính giá trị: kiểm tra điều kiện rồi thay ${r}. Tìm ${x}: giải ra ${r} trước, phải có ${r} ≥ 0, rồi bình phương.`],
     vd:{de:`Cho ${P} = ${f(r,`${r} + 2`)} + ${f(`${x} + 4`,`${x} ${am} 4`)} ${am} ${f(2,`${r} ${am} 2`)} với ${x} ≥ 0, ${x} ≠ 4. Rút gọn ${P} rồi tìm ${x} để ${P} = ${f(2,3)}.`,
       giai:[`Mẫu chung (${r} ${am} 2)(${r} + 2) = ${x} ${am} 4.`,`Tử: ${r}(${r} ${am} 2) + ${x} + 4 ${am} 2(${r} + 2) = ${x} ${am} 2${r} + ${x} + 4 ${am} 2${r} ${am} 4 = 2${x} ${am} 4${r} = 2${r}(${r} ${am} 2).`,`${P} = ${f(`2${r}`,`${r} + 2`)}.`,`${P} = ${f(2,3)} khi 6${r} = 2${r} + 4, ${r} = 1, ${x} = 1. Giá trị này thoả mãn điều kiện.`]},
     sai:`Tìm được ${r} = 3 rồi trả lời ${x} = 3. Phải bình phương: ${x} = 9.`},
    {t:'Câu phân loại: giá trị nguyên, giá trị nhỏ nhất',ids:['t9-9-int','t9nc-9-int','t9nc-9-min','ds9-9-min'],
     nhan:`Hỏi có bao nhiêu ${x} để biểu thức nguyên, hoặc tìm giá trị nhỏ nhất.`,
     cach:[`Giá trị nguyên: tách thành số nguyên cộng ${f(i('k'),`${r} + ${a}`)}, cho mẫu là ước của ${i('k')}.`,`Loại các ước làm ${r} âm.`,`Giá trị nhỏ nhất: đặt ${i('t')} = ${r} ≥ 0 rồi viết thành bình phương.`],
     vd:{de:`Tìm các số chính phương ${x} để ${B} = ${f(`2${r} + 9`,`${r} + 1`)} nhận giá trị nguyên.`,
       giai:[`${B} = ${f(`2(${r} + 1) + 7`,`${r} + 1`)} = 2 + ${f(7,`${r} + 1`)}.`,`${x} là số chính phương nên ${r} + 1 là số nguyên dương, phải là ước của 7: bằng 1 hoặc 7.`,`${r} = 0 hoặc ${r} = 6, nên ${x} = 0 hoặc ${x} = 36.`]},
     sai:`Lấy cả ước âm: ${r} + 1 = ${am}7 thì ${r} = ${am}8, không có số nào như vậy.`},
  ],
  giai:{
    'k9-9-sum':['*'],'t9-8-calc':['*'],'k9-9-ration':['*'],'k9-9-expr':['*'],'n9-v-radform':['*'],'t9-9-expr':['*'],'t9-9-int':['*'],'t9nc-9-int':['*'],'t9nc-9-min':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
