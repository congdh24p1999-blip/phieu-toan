/* ================= Khung đề Sinh học (ghép sau core3.js, mon-pham-vi.js, mon-tot-nghiep.js) ================= */
/* Kiểu thi tốt nghiệp THPT môn Sinh học từ năm 2025: 18 + 4 đúng/sai + 6 trả lời ngắn, câu trả lời ngắn 0,25 điểm */
Object.assign(STRUCTS.tn,{name:'Kiểu thi tốt nghiệp THPT môn Sinh học: 18 + 4 đúng/sai + 6 trả lời ngắn',n1:18,p1:.25,n2:4,n3:6,p3:.25,n4:0});
for(const k of ['pbnt','ql1']){delete STRUCTS[k];delete SCHOOL_MX[k]}
for(const k of Object.keys(BLUEPRINT))delete BLUEPRINT[k];
const LESSON_TITLES=SINH_BAI;   /* giao diện dùng tên bài để ghi vào phiếu, ma trận */
const YCCD={};
const DE_TEN={gk1:['Giữa học kì I','ĐỀ KIỂM TRA GIỮA HỌC KÌ I'],ck1:['Cuối học kì I','ĐỀ KIỂM TRA CUỐI HỌC KÌ I'],gk2:['Giữa học kì II','ĐỀ KIỂM TRA GIỮA HỌC KÌ II'],ck2:['Cuối học kì II','ĐỀ KIỂM TRA CUỐI HỌC KÌ II']};
/* Phạm vi các kì [bài đầu, bài cuối]; các trường có thể dạy nhanh, chậm khác nhau (đổi được ở ô “Phạm vi bài”) */
const KI_S={6:[[18,24],[18,30],[31,35],[31,39]],7:[[21,26],[21,33],[34,39],[34,42]],8:[[30,33],[30,37],[38,43],[38,47]],9:[[36,38],[36,41],[42,45],[42,51]],10:[[1,9],[1,15],[16,21],[16,26]],11:[[1,9],[1,13],[14,21],[14,29]],12:[[1,10],[1,18],[19,25],[19,35]]};
const thS=(g,b)=>/^(Thực hành|Dự án)|thực hành/.test(SINH_BAI[g][b]);
/* Số câu của mỗi nhóm bài tính theo số bài: bài thực hành tính nửa; ở đề cuối kì, bài đã kiểm tra giữa kì tính nửa */
for(const g of [6,7,8,9,10,11,12])['gk1','ck1','gk2','ck2'].forEach((k,i)=>{
  const [a,z]=KI_S[g][i],gk=i%2?KI_S[g][i-1][1]:0,w={},cap={},N=NHOM_S[g];
  for(const b of Object.keys(SINH_BAI[g]).map(Number))if(b>=a&&b<=z){const c=N.findIndex(x=>b<=x[0])+1;w[c]=(w[c]||0)+(thS(g,b)?.5:1)*(b<=gk?.5:1);cap[c]=99}
  const C=Object.keys(w).map(Number),nl=apportion(12,w,cap).out,chia=n=>pvChia(C,w,cap,n).L;
  BLUEPRINT[g===8?k:g+k]={grade:g,...(g===8?{d11:true}:{}),school:g<10?'THCS':'THPT',mon:g<10?`Khoa học tự nhiên ${g} (phần Sinh học)`:'Sinh học '+g,chName:tenNhomS(g),tlQ:[1,1,1],pn:PTS.nlc,pt:PTS.tln,sk:'',
    note:'Cấu trúc tham khảo theo mẫu của Công văn 7991: 12 câu nhiều lựa chọn (3 đ), 2 câu đúng/sai (2 đ), 4 câu trả lời ngắn (2 đ), 3 câu tự luận (3 đ).',
    hk:i<2?1:2,short:DE_TEN[k][0],title:DE_TEN[k][1],scope:`Bài ${a} – ${z}`,chapters:C,nlc:C.flatMap(c=>Array(nl[c]).fill(c)),ds:chia(2),tln:chia(4),tl:chia(3).map(c=>({role:'a',chs:[].concat(c)}))};
});
/* Đề ôn thi tốt nghiệp: tỉ lệ chủ đề là ước lượng theo bài nhận định đề năm 2025, 2026 (lớp 12 hơn 80% số lệnh hỏi, còn lại lớp 10 và 11) */
khungTN({mon:'Sinh học',scope:'Lớp 12 là chính (hơn 80% số lệnh hỏi), có lớp 10 và lớp 11',boLt:['ds'],
  chuDe:{101:'Di truyền phân tử',102:'Nhiễm sắc thể và các quy luật di truyền',103:'Di truyền ngoài nhân. Mối quan hệ kiểu gene – môi trường – kiểu hình. Di truyền quần thể',104:'Tiến hoá',105:'Môi trường và quần thể sinh vật',106:'Quần xã, hệ sinh thái. Sinh thái học phục hồi và bảo tồn',107:'Sinh học cơ thể (lớp 11)',108:'Sinh học tế bào, vi sinh vật và virus (lớp 10)'},
  mix:{101:[[12,1],[12,2]],102:[[12,3],[12,4],[12,5],[12,6]],103:[[12,7],[12,8]],104:[[12,9],[12,10]],105:[[12,11]],106:[[12,12],[12,13],[12,14]],107:NHOM_S[11].map((_,i)=>[11,i+1]),108:NHOM_S[10].map((_,i)=>[10,i+1])},
  nlc:[101,101,101,102,102,102,102,103,104,104,104,105,105,106,106,107,107,108],ds:[[101,102],[102,103],[104,105,106],[107,108]],tln:[101,102,102,103,105,106]});
