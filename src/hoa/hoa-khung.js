/* ================= Khung đề Hoá học (ghép sau core3.js) ================= */
/* Kiểu thi tốt nghiệp THPT môn Hoá học từ năm 2025: 18 + 4 đúng/sai + 6 trả lời ngắn, câu trả lời ngắn 0,25 điểm */
Object.assign(STRUCTS.tn,{name:'Kiểu thi tốt nghiệp THPT môn Hoá học: 18 + 4 đúng/sai + 6 trả lời ngắn',n1:18,p1:.25,n2:4,n3:6,p3:.25,n4:0});
for(const k of ['pbnt','ql1']){delete STRUCTS[k];delete SCHOOL_MX[k]}
for(const k of Object.keys(BLUEPRINT))delete BLUEPRINT[k];
const YCCD={};
const DE_TEN={gk1:['Giữa học kì I','ĐỀ KIỂM TRA GIỮA HỌC KÌ I'],ck1:['Cuối học kì I','ĐỀ KIỂM TRA CUỐI HỌC KÌ I'],gk2:['Giữa học kì II','ĐỀ KIỂM TRA GIỮA HỌC KÌ II'],ck2:['Cuối học kì II','ĐỀ KIỂM TRA CUỐI HỌC KÌ II']};
/* Mã kì của lớp 8 không có số lớp ở đầu (như trang Toán, Vật lí); d11: dùng thang mức độ chung với các lớp khác */
const khungHoa=(g,chName,L)=>{for(const [k,scope,chapters,nlc,ds,tln,tl] of L)BLUEPRINT[g===8?k:g+k]={grade:g,...(g===8?{d11:true}:{}),school:g<10?'THCS':'THPT',mon:g<10?`Khoa học tự nhiên ${g} (phần Hoá học)`:'Hoá học '+g,chName,tlQ:[1,1,1],pn:PTS.nlc,pt:PTS.tln,sk:'',
  note:'Cấu trúc tham khảo theo mẫu của Công văn 7991: 12 câu nhiều lựa chọn (3 đ), 2 câu đúng/sai (2 đ), 4 câu trả lời ngắn (2 đ), 3 câu tự luận (3 đ).',
  hk:+k[2],short:DE_TEN[k][0],title:DE_TEN[k][1],scope,chapters,nlc,ds,tln,tl:tl.map(chs=>({role:'a',chs}))}};
/* Ranh giới các kì chia theo chương; các trường có thể dạy nhanh, chậm khác nhau */
/* Lớp 6, 7: phần Hoá học của Khoa học tự nhiên nằm trọn trong nửa đầu sách nên chỉ có đề học kì I */
khungHoa(6,CHH6,[
  ['gk1','Chương II (Bài 9 – 11)',[1,2],[1,1,1,1,1,1,1,1,2,2,2,2],[1,2],[1,1,2,2],[[1],[1],[2]]],
  ['ck1','Chương II, III, IV (Bài 9 – 17)',[1,2,3,4],[1,1,1,2,3,3,3,3,3,4,4,4],[[1,2,3],4],[1,2,3,4],[[1,2],[3],[4]]]]);
khungHoa(7,CHH7,[
  ['gk1','Chương I (Bài 2 – 4)',[1,2],[1,1,1,1,1,1,1,2,2,2,2,2],[1,2],[1,1,1,2],[[1],[1],[2]]],
  ['ck1','Chương I, II (Bài 2 – 7)',[1,2,3,4],[1,1,1,2,2,3,3,3,3,4,4,4],[[1,2],[3,4]],[1,3,4,4],[[1,2],[3],[4]]]]);
/* Lớp 8: học kì I hết Chương I; học kì II là Chương II (acid, base, oxide, muối, phân bón) */
khungHoa(8,CHH8,[
  ['gk1','Bài 1 – 4 (Phản ứng hoá học; mol; dung dịch và nồng độ)',[1,2],[1,1,1,1,1,2,2,2,2,2,2,2],[1,2],[1,2,2,2],[[1],[2],[2]]],
  ['ck1','Mở đầu và Chương I (Bài 1 – 7)',[1,2,3,4],[1,1,2,2,2,3,3,3,3,4,4,4],[[1,2],[3,4]],[2,3,3,4],[[2],[3],[4]]],
  ['gk2','Bài 8 – 10 (Acid; base, thang pH; oxide)',[5,6],[5,5,5,5,5,5,5,5,6,6,6,6],[5,6],[5,5,5,6],[[5],[5],[6]]],
  ['ck2','Chương II (Bài 8 – 12)',[5,6,7,8],[5,5,5,5,6,6,7,7,7,7,8,8],[[5,6],7],[5,6,7,8],[[5],[6,7],[7,8]]]]);
/* Lớp 9 (phần Hoá học của Khoa học tự nhiên 9): học kì I hết Chương VII; giữa kì II dừng ở Bài 30 vì Chương IX dài */
khungHoa(9,CHH9,[
  ['gk1','Chương VI (Bài 18 – 21)',[1,2],[1,1,1,1,1,1,1,2,2,2,2,2],[1,2],[1,1,2,2],[[1],[2],[1,2]]],
  ['ck1','Chương VI, VII (Bài 18 – 25)',[1,2,3,4],[1,1,2,2,2,3,3,3,3,4,4,4],[[1,2],[3,4]],[1,2,3,4],[[1],[2],[3,4]]],
  ['gk2','Bài 26 – 30 (Ethylic alcohol và acetic acid; lipid, carbohydrate)',[5,6],[5,5,5,5,5,5,6,6,6,6,6,6],[5,6],[5,5,6,6],[[5],[5],[6]]],
  ['ck2','Chương VIII, IX, X (Bài 26 – 35)',[5,6,7,8],[5,5,5,6,6,6,7,7,7,8,8,8],[[5,6],[7,8]],[5,6,7,8],[[5],[6,7],[8]]]]);
khungHoa(10,CHH10,[
  ['gk1','Chương 1, 2 (Bài 1 – 9)',[1,2,3,4],[1,1,1,2,2,2,3,3,3,4,4,4],[[1,2],[3,4]],[1,2,3,4],[[1,2],[3],[4]]],
  ['ck1','Chương 1, 2, 3, 4 (Bài 1 – 16)',[1,2,3,4,5,6,7],[1,2,3,4,5,5,6,6,6,7,7,7],[[1,2,3,4],[5,6,7]],[[1,2],5,6,7],[[3,4],[5,6],[7]]],
  ['gk2','Chương 5, 6 (Bài 17 – 20)',[8,9],[8,8,8,8,8,8,9,9,9,9,9,9],[8,9],[8,9,8,9],[[8],[9],[8,9]]],
  ['ck2','Chương 5, 6, 7 (Bài 17 – 23)',[8,9,10],[8,8,8,9,9,9,10,10,10,10,10,10],[[8,9],10],[8,9,10,10],[[8],[9],[10]]]]);
khungHoa(11,CHH11,[
  ['gk1','Chương 1, 2 (Bài 1 – 9)',[1,2,3],[1,1,1,1,2,2,2,2,3,3,3,3],[1,[2,3]],[1,1,2,3],[[1],[2],[3]]],
  ['ck1','Chương 1, 2, 3 (Bài 1 – 14)',[1,2,3,4,5],[1,1,2,2,3,3,4,4,4,5,5,5],[[1,2,3],[4,5]],[1,[2,3],4,5],[[1],[2,3],[5]]],
  ['gk2','Chương 4 (Bài 15 – 18)',[6,7],[6,6,6,6,6,6,6,6,7,7,7,7],[6,7],[6,6,6,7],[[6],[6],[7]]],
  ['ck2','Chương 4, 5, 6 (Bài 15 – 25)',[6,7,8,9],[6,6,6,7,8,8,8,8,9,9,9,9],[[6,7,8],9],[[6,7],8,8,9],[[6,7],[8],[9]]]]);
khungHoa(12,CHH12,[
  ['gk1','Chương 1, 2, 3 (Bài 1 – 11)',[1,2,3],[1,1,1,1,2,2,2,2,3,3,3,3],[[1,2],3],[1,2,3,3],[[1],[2],[3]]],
  ['ck1','Chương 1 – 5 (Bài 1 – 17)',[1,2,3,4,5],[1,1,2,2,3,3,4,4,4,5,5,5],[[1,2,3],[4,5]],[[1,2],3,4,5],[[1,2],[3],[5]]],
  ['gk2','Chương 6 (Bài 18 – 23)',[6,7],[6,6,6,6,6,6,6,7,7,7,7,7],[6,7],[6,6,6,7],[[6],[6],[7]]],
  ['ck2','Chương 6, 7, 8 (Bài 18 – 30)',[6,7,8,9],[6,6,7,7,8,8,8,8,9,9,9,9],[8,9],[[6,7],8,8,9],[[6,7],[8],[9]]]]);
/* Đề ôn thi tốt nghiệp: lớp 12 là chính như đề chính thức năm 2025, 2026; lớp 10, 11 khoảng 20% số lệnh hỏi
   (đề minh hoạ 10%; đề năm 2026 nhiều hơn, có câu cân bằng hoá học, chuẩn độ, tổng hợp ammonia) */
khungTN({mon:'Hoá học',cho:'Cho biết nguyên tử khối: '+['H','Li','C','N','O','F','Na','Mg','Al','P','S','Cl','K','Ca','Cr','Mn','Fe','Co','Ni','Cu','Zn','Br','Ag','Ba','Pt'].map(e=>`${e}\u00a0=\u00a0${so(NTK[e])}`).join('; ')+'.',scope:'Lớp 12 là chính (khoảng 80% số lệnh hỏi), có lớp 10 và lớp 11',boLt:['ds'],
  chuDe:{101:'Ester – lipid. Carbohydrate',102:'Hợp chất chứa nitrogen. Polymer',103:'Pin điện và điện phân',104:'Đại cương về kim loại. Nguyên tố nhóm IA, IIA',105:'Kim loại chuyển tiếp dãy thứ nhất và phức chất',
    106:'Cân bằng hoá học. Nitrogen – sulfur (lớp 11)',107:'Đại cương hoá học hữu cơ. Hydrocarbon, alcohol, phenol, hợp chất carbonyl, carboxylic acid (lớp 11)',108:'Cấu tạo nguyên tử, bảng tuần hoàn, liên kết, năng lượng và tốc độ phản ứng, halogen (lớp 10)'},
  mix:{101:[[12,1],[12,2]],102:[[12,3],[12,4]],103:[[12,5]],104:[[12,6],[12,7],[12,8]],105:[[12,9]],106:[[11,1],[11,2],[11,3]],107:[[11,4],[11,5],[11,6],[11,7],[11,8],[11,9]],108:[[10,1],[10,2],[10,3],[10,4],[10,5],[10,6],[10,7],[10,8],[10,9],[10,10]]},
  nlc:[101,101,101,101,102,102,102,102,103,103,104,104,104,105,105,106,107,108],ds:[[101,102],[103,104],[104,105],[101,102,106,107]],tln:[101,102,103,104,105,[106,107,108]]});
