/* Bài học: Khoa học tự nhiên 9, Bài 38. Nucleic acid và gene */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(38,{
  sim:'sinh-dna',
  moTa:'Cấu trúc, chức năng của DNA, RNA, nguyên tắc bổ sung, khái niệm gene và bài tính nucleotide.',
  mucTieu:['Mô tả được cấu trúc DNA và nguyên tắc bổ sung.','Phân biệt được ba loại RNA.','Tính được số nucleotide, số liên kết hydrogen.'],
  lyThuyet:[
    {t:'Cấu trúc của DNA',
     h:'<p>DNA (deoxyribonucleic acid) cấu tạo từ các đơn phân <b>nucleotide</b> gồm bốn loại A, T, G, C. DNA là chuỗi xoắn kép gồm hai mạch song song, ngược chiều.</p><p><b>Nguyên tắc bổ sung:</b> A liên kết với T bằng 2 liên kết hydrogen, G liên kết với C bằng 3 liên kết hydrogen. Mỗi chu kì xoắn dài 34 Å gồm 10 cặp nucleotide.</p>',
     hoi:{q:'Trên DNA, A liên kết với',o:['G','T','C','U'],d:1,g:'A – T và G – C.'}},
    {t:'Gene và chức năng của DNA',
     h:'<p><b>Gene</b> là một đoạn DNA mang thông tin quy định sản phẩm là chuỗi polypeptide hoặc RNA. DNA có chức năng lưu giữ, bảo quản và truyền đạt thông tin di truyền.</p><p>Số lượng, thành phần và trình tự sắp xếp nucleotide làm mỗi DNA có tính đặc trưng; vì vậy có thể xác định huyết thống, danh tính bằng phân tích DNA.</p>',
     hoi:{q:'Gene là',o:['một đoạn của phân tử DNA','một phân tử protein','một tế bào','một loại đường'],d:0,g:'Đoạn DNA mang thông tin di truyền xác định.'}},
    {t:'RNA',
     h:'<p>RNA thường chỉ có <b>một mạch</b>, đơn phân gồm A, <b>U</b>, G, C (không có T).</p>'+y([['mRNA','truyền thông tin từ DNA tới ribosome'],['tRNA','vận chuyển amino acid'],['rRNA','cấu tạo ribosome']]),
     saiHay:'Viết T trong trình tự RNA. RNA có U thay cho T.',
     hoi:{q:'Loại nucleotide chỉ có ở RNA là',o:['A','G','C','U'],d:3,g:'U là uracil.'}},
  ],
  nhoNhanh:[['Bổ sung','A với T (2 liên kết), G với C (3 liên kết)'],['Số lượng','A = T, G = C, A + G bằng nửa tổng số'],['Phần trăm','%A + %G = 50%'],['Liên kết hydrogen','2 · A + 3 · G'],['Chu kì xoắn','10 cặp, 34 Å'],['RNA','Một mạch, U thay T']],
  dang:[
    {t:'Cấu trúc, chức năng, mạch bổ sung',ids:['na','ar','bs','ss'],
     nhan:'Hỏi chức năng từng loại nucleic acid hoặc viết mạch bổ sung.',
     cach:['Thay lần lượt: A thành T, T thành A, G thành C, C thành G.','mRNA thông tin, tRNA vận chuyển, rRNA cấu tạo ribosome.'],
     vd:{de:'Viết mạch bổ sung của A–T–G–C.',giai:['T–A–C–G.']},
     sai:'Đảo ngược trình tự hoặc ghép A với G.'},
    {t:'Tính số nucleotide, liên kết hydrogen',ids:['gc','pt','hd','ck'],
     nhan:'Cho tổng số nucleotide, số A, phần trăm, số chu kì xoắn.',
     cach:['A + G bằng nửa tổng số nucleotide.','%A + %G = 50%.','Số liên kết hydrogen = 2 · A + 3 · G.','Tổng số nucleotide = số chu kì · 20.'],
     vd:{de:'Gene có 2 000 nucleotide, A chiếm 20%. Tính số G.',giai:['%G = 50% − 20% = 30%.','G = 2 000 · 0,3 = 600.']},
     sai:'Lấy A + G bằng cả tổng số thay vì một nửa.'},
  ],
  giai:{gc:'Trong gene A = T, G = C nên A + G bằng nửa tổng số nucleotide.',pt:'Hai loại không bổ sung với nhau cộng lại bằng 50%.',hd:'Cặp A – T có 2 liên kết hydrogen, cặp G – C có 3.',ck:'Mỗi chu kì xoắn có 10 cặp, tức 20 nucleotide.'},
},9);
