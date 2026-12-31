/* Bài học: Khoa học tự nhiên 9, Bài 40. Dịch mã và mối quan hệ từ gene đến tính trạng */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(40,{
  sim:'sinh-dichma',
  moTa:'Mã di truyền, quá trình dịch mã tổng hợp protein và mối quan hệ từ gene, RNA, protein đến tính trạng.',
  mucTieu:['Nêu được khái niệm mã di truyền.','Mô tả được diễn biến dịch mã.','Trình bày được mối quan hệ gene, protein, tính trạng.'],
  lyThuyet:[
    {t:'Mã di truyền',
     h:'<p>Cứ <b>ba nucleotide</b> liền nhau trên mRNA (một <b>codon</b>) mã hoá một amino acid. Có 64 codon: 61 codon mã hoá amino acid, 3 codon kết thúc <b>UAA, UAG, UGA</b>. Codon mở đầu là <b>AUG</b>.</p><p>Nhiều codon có thể cùng mã hoá một amino acid; hầu hết sinh vật dùng chung bộ mã di truyền.</p>',
     hoi:{q:'Codon mở đầu là',o:['UAA','AUG','UGA','UAG'],d:1,g:'Ba codon còn lại là codon kết thúc.'}},
    {t:'Dịch mã',
     h:'<p>Dịch mã là tổng hợp chuỗi polypeptide từ thông tin trên mRNA, diễn ra ở <b>ribosome</b>. tRNA mang amino acid tới, khớp bộ ba đối mã với codon theo nguyên tắc bổ sung. Ribosome dịch chuyển từng codon, gặp codon kết thúc thì dừng.</p>',
     saiHay:'Tính codon kết thúc vào số amino acid. Codon kết thúc không mã hoá amino acid nào.',
     hoi:{q:'Dịch mã xảy ra ở',o:['nhân tế bào','màng tế bào','không bào','ribosome'],d:3,g:'Ribosome là nơi tổng hợp protein.'}},
    {t:'Từ gene đến tính trạng',
     h:giua('Gene → mRNA → protein → tính trạng')+'<p>Trình tự nucleotide của gene quy định trình tự nucleotide của mRNA, từ đó quy định trình tự amino acid của protein. Protein tham gia cấu trúc, hoạt động của tế bào và biểu hiện thành tính trạng.</p><p>Tính trạng còn chịu ảnh hưởng của môi trường.</p>',
     hoi:{q:'Trình tự đúng là',o:['gene, mRNA, protein, tính trạng','protein, gene, mRNA, tính trạng','mRNA, gene, tính trạng, protein','tính trạng, protein, gene, mRNA'],d:0,g:'Phiên mã rồi tới dịch mã.'}},
  ],
  nhoNhanh:[['Codon','3 nucleotide'],['Mở đầu','AUG'],['Kết thúc','UAA, UAG, UGA'],['Số amino acid vừa tổng hợp','Số codon − 1'],['Gene ở vi khuẩn','Số nucleotide gấp đôi mRNA']],
  dang:[
    {t:'Mã di truyền, diễn biến dịch mã',ids:['dm','bc','vd','gt','zd'],
     nhan:'Hỏi codon mở đầu, kết thúc, vai trò các RNA, dịch một đoạn mRNA.',
     cach:['Chia mRNA thành từng bộ ba từ trái sang.','Tra bảng codon đề cho.','Dừng ở codon kết thúc.'],
     vd:{de:'AUG – Met, UUU – Phe. Dịch AUG–UUU–UAA.',giai:['Met – Phe; UAA kết thúc.']},
     sai:'Tách bộ ba lệch một nucleotide.'},
    {t:'Tính số codon, amino acid, nucleotide',ids:['aa','cd','ng'],
     nhan:'Cho số nucleotide mRNA hoặc gene, hỏi số amino acid và ngược lại.',
     cach:['Số codon = số nucleotide mRNA : 3.','Số amino acid = số codon − 1.','Đi ngược: cộng 1, nhân 3, nhân 2.'],
     vd:{de:'mRNA có vùng mã hoá 300 nucleotide. Chuỗi polypeptide vừa tổng hợp có bao nhiêu amino acid?',giai:['300 : 3 = 100 codon.','100 − 1 = 99 amino acid.']},
     sai:'Lấy số nucleotide của <b>gene</b> chia 3, quên chia 2.'},
  ],
  giai:{aa:'Trừ codon kết thúc.',cd:'Mỗi codon gồm 3 nucleotide.',ng:'Cộng thêm codon kết thúc rồi tính ngược lên gene.'},
},9);
