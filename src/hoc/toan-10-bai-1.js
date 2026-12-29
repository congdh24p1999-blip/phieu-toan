/* Bài học: Toán 10, Bài 1. Mệnh đề. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,am,f,can}=require('./ki-hieu.js');
const P=i('P'),Q=i('Q'),n=i('n'),R='ℝ',x2=x+'<sup>2</sup>',ov=s=>`<span class="ol">${s}</span>`;
module.exports={
  mon:'toan',lop:10,bai:1,ch:1,
  moTa:'Nhận biết mệnh đề, phủ định, mệnh đề kéo theo, mệnh đề đảo, mệnh đề tương đương và mệnh đề chứa kí hiệu ∀, ∃; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Nhận ra câu nào là mệnh đề, xét được mệnh đề đúng hay sai.','Viết được mệnh đề phủ định, mệnh đề đảo, dùng đúng “điều kiện cần”, “điều kiện đủ”.','Đọc, viết và phủ định được mệnh đề có kí hiệu ∀, ∃.'],
  lyThuyet:[
    {t:'Mệnh đề, mệnh đề chứa biến',
     h:`<p><b>Mệnh đề</b> là một câu khẳng định đúng hoặc sai. Một mệnh đề không thể vừa đúng vừa sai.</p><ul><li>“7 là số nguyên tố” là mệnh đề đúng, “12 chia hết cho 5” là mệnh đề sai. Sai vẫn là mệnh đề.</li><li>Câu hỏi, câu cảm thán, câu cầu khiến không phải mệnh đề.</li></ul>
        <p>Câu “${n} chia hết cho 2” chưa biết đúng hay sai vì còn phụ thuộc ${n}. Thay ${n} bằng một số cụ thể thì được một mệnh đề. Đó là <b>mệnh đề chứa biến</b>.</p>`,
     saiHay:'Thấy câu sai thì bảo “không phải mệnh đề”. Chỉ cần khẳng định được đúng hoặc sai là mệnh đề.',
     hoi:{q:'Câu nào là mệnh đề?',o:['Hôm nay trời đẹp quá!',`${x} + 1 = 5`,'9 là số nguyên tố','Bạn làm bài chưa?'],d:2,g:'“9 là số nguyên tố” khẳng định một điều sai, nên là mệnh đề sai. Câu có x chưa biết đúng sai.'}},
    {t:'Mệnh đề phủ định',
     h:`<p>Phủ định của ${P}, kí hiệu ${ov(P)}, nói điều trái ngược với ${P}. ${P} đúng thì ${ov(P)} sai và ngược lại.</p>
        <p>Phủ định các quan hệ hay gặp:</p><ul><li>“=” thành “≠”</li><li>“&gt;” thành “≤”, “&lt;” thành “≥”</li><li>“chia hết” thành “không chia hết”</li></ul>`,
     saiHay:'Phủ định của “&gt;” không phải là “&lt;”, vì còn trường hợp bằng nhau.',
     hoi:{q:'Phủ định của “π ≥ 3” là',o:['π ≤ 3','π < 3','π ≠ 3','π = 3'],d:1,g:'Trái ngược với “lớn hơn hoặc bằng” là “nhỏ hơn”.'}},
    {t:'Kéo theo, đảo, tương đương',
     h:`<ul><li>“Nếu ${P} thì ${Q}” kí hiệu ${P} ⇒ ${Q}. Mệnh đề này <b>chỉ sai khi ${P} đúng mà ${Q} sai</b>.</li><li>Mệnh đề đảo của ${P} ⇒ ${Q} là ${Q} ⇒ ${P}. Mệnh đề đúng chưa chắc có đảo đúng.</li><li>Cả hai chiều cùng đúng thì ${P} ⇔ ${Q}, đọc là “${P} khi và chỉ khi ${Q}”.</li></ul>
        <p>Khi ${P} ⇒ ${Q} đúng: ${P} là <b>điều kiện đủ</b> để có ${Q}, ${Q} là <b>điều kiện cần</b> để có ${P}.</p><p>Ví dụ: “${n} chia hết cho 6 ⇒ ${n} chia hết cho 3” đúng. Mệnh đề đảo sai, vì 9 chia hết cho 3 mà không chia hết cho 6.</p>`,
     saiHay:'Lẫn “cần” với “đủ”. Đứng trước mũi tên là đủ, đứng sau mũi tên là cần.',
     hoi:{q:'“Nếu tứ giác là hình vuông thì nó có bốn góc vuông”. Tứ giác là hình vuông là điều kiện gì để có bốn góc vuông?',o:['Điều kiện cần','Điều kiện đủ','Điều kiện cần và đủ','Không phải ba loại trên'],d:1,g:'Hình vuông đứng trước mũi tên nên là điều kiện đủ. Hình chữ nhật cũng có bốn góc vuông nên không phải điều kiện cần.'}},
    {t:'Kí hiệu ∀ và ∃',
     h:`<ul><li>“∀${x} ∈ ${R}, …” đọc là “với mọi ${x} thuộc ${R}”. Muốn bác bỏ chỉ cần <b>một</b> giá trị làm nó sai.</li><li>“∃${x} ∈ ${R}, …” đọc là “tồn tại ${x} thuộc ${R}”. Muốn khẳng định chỉ cần chỉ ra <b>một</b> giá trị đúng.</li></ul>
        <p>Khi phủ định, đổi cả hai chỗ: ∀ thành ∃ (∃ thành ∀) và phủ định phần tính chất.</p><p>Ví dụ: phủ định của “∀${x} ∈ ${R}, ${x2} ≥ 0” là “∃${x} ∈ ${R}, ${x2} &lt; 0”.</p>`,
     saiHay:'Chỉ đổi ∀ thành ∃ mà giữ nguyên phần sau, hoặc đổi cả “∈ ℝ” thành “∉ ℝ”.',
     hoi:{q:`Phủ định của “∃${x} ∈ ${R}, ${x2} = 2” là`,o:[`∀${x} ∈ ${R}, ${x2} = 2`,`∃${x} ∈ ${R}, ${x2} ≠ 2`,`∀${x} ∈ ${R}, ${x2} ≠ 2`,`∀${x} ∉ ${R}, ${x2} ≠ 2`],d:2,g:'Đổi ∃ thành ∀ và “=” thành “≠”, giữ nguyên x ∈ ℝ.'}},
  ],
  nhoNhanh:[['Mệnh đề','Câu khẳng định đúng hoặc sai'],[`${P} ⇒ ${Q}`,`Chỉ sai khi ${P} đúng, ${Q} sai`],['Đảo',`${Q} ⇒ ${P}`],['Đủ, cần',`${P} đủ để có ${Q}, ${Q} cần để có ${P}`],['Phủ định ∀','∃ và phủ định tính chất'],['Phủ định “&gt;”','“≤”']],
  dang:[
    {t:'Nhận biết mệnh đề và xét đúng sai',ids:['k10-1-isprop','k10-1-truth','k10i-1-var','ds10-1-nb-prop','t10i-1-howmany'],
     nhan:'Đề hỏi câu nào là mệnh đề, mệnh đề nào đúng, có bao nhiêu mệnh đề đúng.',
     cach:['Loại câu hỏi, câu cảm thán, câu cầu khiến và câu còn biến.','Với từng mệnh đề còn lại, tính hoặc đối chiếu kiến thức đã học để kết luận đúng, sai.','Mệnh đề chứa biến: thay giá trị vào rồi mới xét.'],
     vd:{de:`Trong các câu sau, có bao nhiêu mệnh đề, bao nhiêu mệnh đề đúng? a) 15 chia hết cho 4. b) ${x} &gt; 3. c) ${can(9)} là số hữu tỉ. d) Các em trật tự nhé!`,
       giai:['Câu d là câu cầu khiến, câu b còn biến x: không phải mệnh đề.','Câu a: 15 chia 4 dư 3, mệnh đề sai.',`Câu c: ${can(9)} = 3 là số hữu tỉ, mệnh đề đúng.`,'Có 2 mệnh đề, trong đó 1 mệnh đề đúng.']},
     sai:'Đếm cả câu chứa biến là mệnh đề.'},
    {t:'Phủ định, mệnh đề có kí hiệu ∀, ∃',ids:['k10-1-neg','k10-1-quant','ds10-1-prop','t10-1-count'],
     nhan:'Trong đề có kí hiệu ∀, ∃ hoặc cụm “mệnh đề phủ định”.',
     cach:['Phủ định: đổi ∀ với ∃, rồi phủ định tính chất phía sau.','Xét “∀”: tìm một giá trị làm sai, hay thử 0, 1, số âm và số thập phân giữa 0 và 1.','Xét “∃”: tìm một giá trị làm đúng.'],
     vd:{de:`Viết mệnh đề phủ định của “∀${x} ∈ ${R}, ${x2} &gt; ${x}” và cho biết mệnh đề ban đầu đúng hay sai.`,
       giai:[`Đổi ∀ thành ∃, “&gt;” thành “≤”: “∃${x} ∈ ${R}, ${x2} ≤ ${x}”.`,`Thử ${x} = ${f(1,2)}: ${x2} = ${f(1,4)} &lt; ${f(1,2)}.`,'Có một giá trị làm mệnh đề ban đầu sai, nên mệnh đề ban đầu sai, mệnh đề phủ định đúng.']},
     sai:`Chỉ thử vài số nguyên lớn thấy đúng rồi kết luận “∀${x}” đúng.`},
    {t:'Mệnh đề đảo, tương đương, điều kiện cần và đủ',ids:['k10-1-conv','k10i-1-equiv','k10i-1-convtrue','ds10i-1-impl','h10-1-candu'],
     nhan:'Đề có “Nếu … thì …”, “khi và chỉ khi”, “điều kiện cần”, “điều kiện đủ”.',
     cach:[`Tách rõ ${P} (sau “nếu”) và ${Q} (sau “thì”).`,`Mệnh đề đảo: đổi chỗ ${P} và ${Q}, không thêm chữ “không”.`,`Tương đương: xét riêng từng chiều. Một chiều sai là cả mệnh đề “khi và chỉ khi” sai.`],
     vd:{de:`Xét ${P}: “${x} = 3” và ${Q}: “${x2} = 9”. ${P} là điều kiện gì để có ${Q}?`,
       giai:[`${P} ⇒ ${Q}: nếu ${x} = 3 thì ${x2} = 9, đúng. Vậy ${P} là điều kiện đủ để có ${Q}.`,`${Q} ⇒ ${P}: ${x2} = 9 thì ${x} có thể bằng ${am}3, nên chiều đảo sai.`,`Vậy ${P} là điều kiện đủ nhưng không phải điều kiện cần để có ${Q}.`]},
     sai:`Lấy “Nếu không ${P} thì không ${Q}” làm mệnh đề đảo.`},
  ],
  giai:{
    'k10-1-isprop':['Tìm câu khẳng định được đúng hoặc sai, bỏ câu hỏi, câu cảm thán, câu còn biến.','*'],'k10-1-truth':['*'],'k10i-1-var':['Thay từng giá trị vào mệnh đề chứa biến.','*'],
    't10i-1-howmany':['Xét lần lượt từng mệnh đề, đánh dấu mệnh đề đúng.','*'],'k10-1-neg':['Đổi kí hiệu ∀ với ∃ và phủ định tính chất phía sau.','*'],'k10-1-quant':['Với ∃ thì tìm một giá trị đúng, với ∀ thì tìm một giá trị sai.','*'],
    't10-1-count':['P(x) đúng khi bất phương trình được thoả mãn. Phân tích vế trái thành nhân tử rồi xét dấu.','*'],
    'k10-1-conv':['Đổi chỗ phần sau “nếu” và phần sau “thì”.','*'],'k10i-1-equiv':['Kiểm tra cả hai chiều của từng mệnh đề.','*'],'k10i-1-convtrue':['Tìm ví dụ làm phần “nếu” đúng mà phần “thì” sai.','*'],
  },
  tuLuyen:{so:8,nlc:5,ds:1,tln:2},
};
