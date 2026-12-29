/* Bài học: Toán 10, Bài 14. Các số đặc trưng đo độ phân tán. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,am,f,sub,can,giua}=require('./ki-hieu.js');
const n=i('n'),xt='<span class="ol"><i>x</i></span>',q=k=>i('Q')+sub(k),DQ='Δ'+sub('Q'),s2=i('s')+'<sup>2</sup>',s=i('s'),R=i('R');
const hop=`<div class="cong" style="max-width:400px"><svg viewBox="0 0 400 130" role="img" aria-label="Biểu đồ hộp với Q1 = 135, Q2 = 180, Q3 = 205, hai ngưỡng 30 và 310, hai giá trị bất thường 0 và 340"><g stroke="var(--accent)" stroke-width="2" fill="none"><rect x="155" y="34" width="70" height="36" fill="var(--accent-soft)"/><path d="M200 34V70M50 52H155M225 52H330M50 42V62M330 42V62"/></g><circle cx="20" cy="52" r="4.5" fill="var(--pen)"/><circle cx="360" cy="52" r="4.5" fill="var(--pen)"/><path d="M8 88H392" stroke="var(--muted)" stroke-width="1.5"/><g fill="currentColor" font-size="13" text-anchor="middle"><text x="20" y="107">0</text><text x="50" y="107">30</text><text x="155" y="107">135</text><text x="198" y="107">180</text><text x="232" y="107">205</text><text x="330" y="107">310</text><text x="362" y="107">340</text><text x="152" y="24">Q₁</text><text x="200" y="24">Q₂</text><text x="228" y="24">Q₃</text></g></svg></div>`;
module.exports={
  mon:'toan',lop:10,bai:14,ch:5,
  moTa:'Khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn, cách phát hiện giá trị bất thường và so sánh độ ổn định của hai mẫu số liệu.',
  mucTieu:['Tính được khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn.','Tìm được giá trị bất thường của mẫu số liệu.','So sánh được mẫu nào ổn định hơn.'],
  lyThuyet:[
    {t:'Khoảng biến thiên và khoảng tứ phân vị',
     h:`<ul><li>Khoảng biến thiên: ${R} = số lớn nhất ${am} số nhỏ nhất.</li><li>Khoảng tứ phân vị: ${DQ} = ${q(3)} ${am} ${q(1)}, là khoảng chứa 50% số liệu ở giữa.</li></ul><p>${R} chỉ dùng hai số ở hai đầu nên thay đổi mạnh khi có giá trị bất thường. ${DQ} thì không.</p>`,
     hoi:{q:`Mẫu 2; 4; 5; 7; 8; 10; 20 có ${DQ} bằng`,o:['18','6','5','8'],d:1,g:'Q₁ = 4, Q₃ = 10 nên Δ_Q = 6. Còn 18 là khoảng biến thiên.'}},
    {t:'Phương sai và độ lệch chuẩn',
     h:`<p>Phương sai là trung bình của bình phương các độ lệch so với ${xt}:</p>${giua(`${s2} = ${f(`(${x+sub(1)} ${am} ${xt})² + (${x+sub(2)} ${am} ${xt})² + … + (${x+sub('n')} ${am} ${xt})²`,n)}`)}<p>Độ lệch chuẩn ${s} = ${can(s2)}, cùng đơn vị với số liệu.</p><p>Hai số này càng nhỏ, số liệu càng tập trung quanh ${xt}, tức là càng <b>ổn định, đồng đều</b>.</p>`,
     saiHay:`Chia cho ${n} ${am} 1. Trong chương trình lớp 10, phương sai chia cho ${n}. Trên máy tính cầm tay chọn σ, không chọn s.`,
     hoi:{q:'Phương sai của mẫu 1; 3; 5 là',o:['2',f(8,3),'4','8'],d:1,g:'x̄ = 3, tổng bình phương độ lệch 4 + 0 + 4 = 8, chia 3 được 8/3.'}},
    {t:'Phát hiện giá trị bất thường',
     h:`<p>Giá trị <b>lớn hơn ${q(3)} + 1,5${DQ}</b> hoặc <b>nhỏ hơn ${q(1)} ${am} 1,5${DQ}</b> được xem là giá trị bất thường (nhiều đề gọi là giá trị ngoại lệ).</p><p>Hình dưới là biểu đồ hộp của lượng natri (mg) trong một số loại ngũ cốc: ${q(1)} = 135, ${q(3)} = 205, ${DQ} = 70. Hai ngưỡng là 135 ${am} 105 = 30 và 205 + 105 = 310, nên 0 và 340 là giá trị bất thường.</p>`,
     hinh:hop,
     hoi:{q:`${q(1)} = 10, ${q(3)} = 18. Số nào là giá trị bất thường?`,o:['0','28','30','31'],d:3,g:'Δ_Q = 8, hai ngưỡng −2 và 30. 31 > 30 là bất thường, còn 30 không lớn hơn 30.'}},
    {t:'So sánh hai mẫu số liệu',
     h:`<p>Khi hai mẫu có số trung bình bằng hoặc gần bằng nhau, mẫu nào có phương sai (độ lệch chuẩn) nhỏ hơn thì ổn định hơn.</p><p>Ví dụ: An được 7; 7; 8; 6, Bình được 4; 10; 9; 5. Cả hai có trung bình 7. ${s2} của An là 0,5, của Bình là 6,5. An học đều hơn.</p>`,
     hoi:{q:'Hai máy đóng gói cùng trung bình 500 g. Máy A có độ lệch chuẩn 2 g, máy B có độ lệch chuẩn 5 g. Kết luận đúng là',o:['Máy B đóng nặng hơn','Máy A đóng đều hơn','Máy B đóng đều hơn','Hai máy như nhau'],d:1,g:'Trung bình bằng nhau, độ lệch chuẩn nhỏ hơn là đều hơn.'}},
  ],
  nhoNhanh:[[R,'Lớn nhất trừ nhỏ nhất'],[DQ,`${q(3)} ${am} ${q(1)}`],['Phương sai',`Trung bình của (${x} ${am} ${xt})²`],['Độ lệch chuẩn','Căn của phương sai'],['Bất thường',`Ngoài [${q(1)} ${am} 1,5${DQ}; ${q(3)} + 1,5${DQ}]`],['Ổn định hơn','Phương sai nhỏ hơn']],
  dang:[
    {t:'Khoảng biến thiên, khoảng tứ phân vị',ids:['k10-14-range','k10j-14-theory','t10-14-iqr','t10j-14-five'],
     nhan:'Đề hỏi R hoặc khoảng tứ phân vị.',
     cach:['Sắp xếp số liệu.','R: lấy hai số ở hai đầu.','Khoảng tứ phân vị: tìm Q₁, Q₃ rồi trừ.'],
     vd:{de:'Tìm khoảng biến thiên và khoảng tứ phân vị của 6; 3; 9; 12; 5; 8; 4; 7.',giai:['Sắp xếp: 3; 4; 5; 6; 7; 8; 9; 12.',`${R} = 12 ${am} 3 = 9.`,`${q(1)} = 4,5, ${q(3)} = 8,5, ${DQ} = 4.`]},
     sai:'Lấy số cuối trừ số đầu của dãy chưa sắp xếp.'},
    {t:'Phương sai, độ lệch chuẩn, so sánh độ ổn định',ids:['k10-14-var','k10-14-cmp','t10-14-var'],
     nhan:'Đề hỏi phương sai, độ lệch chuẩn hoặc ai ổn định hơn.',
     cach:['Tính số trung bình.','Tính từng độ lệch, bình phương, cộng lại.','Chia cho n được phương sai, lấy căn được độ lệch chuẩn.'],
     vd:{de:'Tính phương sai và độ lệch chuẩn của 3; 5; 8; 4; 10, làm tròn đến hàng phần trăm.',giai:[`${xt} = 30 : 5 = 6.`,'Bình phương các độ lệch: 9; 1; 4; 4; 16, tổng 34.',`${s2} = 34 : 5 = 6,8; ${s} = ${can('6,8')} ≈ 2,61.`]},
     sai:'Cộng các độ lệch mà không bình phương. Tổng đó luôn bằng 0.'},
    {t:'Giá trị bất thường, bài tổng hợp',ids:['k10-14-out','ds10-14-disp','ds10-13-nb-stat','ds10j-14-trans','ds10n2-13-miss','ds10n5-14-lin'],
     nhan:'Đề hỏi giá trị bất thường, hoặc xét đúng sai nhiều số đặc trưng.',
     cach:['Tìm Q₁, Q₃, khoảng tứ phân vị.','Tính hai ngưỡng Q₁ − 1,5Δ_Q và Q₃ + 1,5Δ_Q.','Số nằm hẳn ngoài hai ngưỡng là giá trị bất thường.'],
     vd:{de:'Mẫu 21; 22; 23; 24; 25; 26; 40 có giá trị bất thường không?',giai:[`${q(1)} = 22, ${q(3)} = 26, ${DQ} = 4.`,`Hai ngưỡng: 22 ${am} 6 = 16 và 26 + 6 = 32.`,'40 > 32 nên 40 là giá trị bất thường.'.replace('>','&gt;')]},
     sai:'Nhân 1,5 với khoảng biến thiên thay vì khoảng tứ phân vị.'},
  ],
  giai:{
    'k10-14-range':['*'],'k10j-14-theory':['*'],'t10-14-iqr':['*'],'t10j-14-five':['Khoảng biến thiên chỉ cần giá trị lớn nhất và nhỏ nhất, khoảng tứ phân vị chỉ cần Q₁ và Q₃.','*'],
    'k10-14-var':['*'],'k10-14-cmp':['So số trung bình trước, bằng nhau thì so phương sai.','*'],'t10-14-var':['Tính số trung bình, phương sai rồi lấy căn.','*'],'k10-14-out':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
