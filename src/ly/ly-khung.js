/* ================= Khung đề Vật lí (ghép sau core3.js) ================= */
/* Kiểu thi tốt nghiệp THPT môn Vật lí từ năm 2025: 18 + 4 đúng/sai + 6 trả lời ngắn, câu trả lời ngắn 0,25 điểm */
Object.assign(STRUCTS.tn,{name:'Kiểu thi tốt nghiệp THPT môn Vật lí: 18 + 4 đúng/sai + 6 trả lời ngắn',n1:18,p1:.25,n2:4,n3:6,p3:.25,n4:0});
for(const k of ['pbnt','ql1']){delete STRUCTS[k];delete SCHOOL_MX[k]}
for(const k of Object.keys(BLUEPRINT))delete BLUEPRINT[k];
const GL11={grade:11,school:'THPT',mon:'Vật lí 11',chName:CHL,tlQ:[1,1,1],pn:PTS.nlc,pt:PTS.tln,sk:'',
  note:'Cấu trúc tham khảo theo mẫu của Công văn 7991: 12 câu nhiều lựa chọn (3 đ), 2 câu đúng/sai (2 đ), 4 câu trả lời ngắn (2 đ), 3 câu tự luận (3 đ).'};
Object.assign(BLUEPRINT,{
  '11gk1':{...GL11,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Chương I. Dao động (Bài 1 – 7)',chapters:[1,2],
    nlc:[1,1,1,1,1,1,1,2,2,2,2,2],ds:[1,2],tln:[1,2,1,2],tl:[{role:'a',chs:[1]},{role:'a',chs:[2]},{role:'a',chs:[1,2]}]},
  '11ck1':{...GL11,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Chương I, II (Bài 1 – 15)',chapters:[1,2,3,4],
    nlc:[1,1,2,2,3,3,3,3,4,4,4,4],ds:[[1,2],[3,4]],tln:[1,3,2,4],tl:[{role:'a',chs:[1,2]},{role:'a',chs:[3]},{role:'a',chs:[4]}]},
  '11gk2':{...GL11,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Chương III. Điện trường (Bài 16 – 21)',chapters:[5,6],
    nlc:[5,5,5,5,5,5,6,6,6,6,6,6],ds:[5,6],tln:[5,6,5,6],tl:[{role:'a',chs:[5]},{role:'a',chs:[6]},{role:'a',chs:[5,6]}]},
  '11ck2':{...GL11,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Chương III, IV (Bài 16 – 26)',chapters:[5,6,7,8],
    nlc:[5,5,6,6,7,7,7,7,7,8,8,8],ds:[[5,6],[7,8]],tln:[5,7,6,8],tl:[{role:'a',chs:[5,6]},{role:'a',chs:[7]},{role:'a',chs:[8]}]}
});
const GL12={...GL11,grade:12,mon:'Vật lí 12',chName:CHL12};
Object.assign(BLUEPRINT,{
  '12gk1':{...GL12,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Chương I. Vật lí nhiệt (Bài 1 – 7)',chapters:[1,2],
    nlc:[1,1,1,1,1,2,2,2,2,2,2,2],ds:[1,2],tln:[1,2,1,2],tl:[{role:'a',chs:[1]},{role:'a',chs:[2]},{role:'a',chs:[1,2]}]},
  '12ck1':{...GL12,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Chương I, II (Bài 1 – 13)',chapters:[1,2,3,4],
    nlc:[1,1,2,2,3,3,3,3,4,4,4,4],ds:[[1,2],[3,4]],tln:[1,3,2,4],tl:[{role:'a',chs:[1,2]},{role:'a',chs:[3]},{role:'a',chs:[4]}]},
  '12gk2':{...GL12,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Chương III. Từ trường (Bài 14 – 20)',chapters:[5,6],
    nlc:[5,5,5,5,5,5,6,6,6,6,6,6],ds:[5,6],tln:[5,6,5,6],tl:[{role:'a',chs:[5]},{role:'a',chs:[6]},{role:'a',chs:[5,6]}]},
  '12ck2':{...GL12,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Chương III, IV (Bài 14 – 25)',chapters:[5,6,7,8],
    nlc:[5,5,6,6,7,7,7,7,8,8,8,8],ds:[[5,6],[7,8]],tln:[5,7,6,8],tl:[{role:'a',chs:[5,6]},{role:'a',chs:[7]},{role:'a',chs:[8]}]}
});
/* Lớp 10: giữa kì I hết Bài 9, cuối kì I hết Bài 20; Bài 21, 22 tính vào học kì II (theo cách chia của nhiều trường) */
const GL10={...GL11,grade:10,mon:'Vật lí 10',chName:CHL10};
Object.assign(BLUEPRINT,{
  '10gk1':{...GL10,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Chương I, II (Bài 1 – 9)',chapters:[1,2,3],
    nlc:[1,1,1,2,2,2,2,2,3,3,3,3],ds:[2,3],tln:[1,2,3,3],tl:[{role:'a',chs:[1,2]},{role:'a',chs:[2]},{role:'a',chs:[3]}]},
  '10ck1':{...GL10,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Chương I, II, III (Bài 1 – 20)',chapters:[1,2,3,4,5,6],
    nlc:[1,2,2,3,4,4,5,5,5,6,6,6],ds:[[2,3,4],[5,6]],tln:[3,4,5,6],tl:[{role:'a',chs:[3,4]},{role:'a',chs:[5]},{role:'a',chs:[6]}]},
  '10gk2':{...GL10,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Bài 21 – 27 (Moment lực; Chương IV. Năng lượng, công, công suất)',chapters:[7,8,9],
    nlc:[7,7,7,8,8,8,8,9,9,9,9,9],ds:[[7,8],9],tln:[7,8,9,9],tl:[{role:'a',chs:[7]},{role:'a',chs:[8]},{role:'a',chs:[9]}]},
  '10ck2':{...GL10,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Bài 21 – 34',chapters:[7,8,9,10,11,12],
    nlc:[7,8,9,9,10,10,10,11,11,11,12,12],ds:[[8,9],[10,11,12]],tln:[9,10,11,12],tl:[{role:'a',chs:[8,9]},{role:'a',chs:[10]},{role:'a',chs:[11,12]}]}
});
/* Lớp 9 (phần Vật lí của Khoa học tự nhiên 9): giữa kì I hết Bài 6, cuối kì I hết Chương II; học kì II từ Chương III. Các trường chia khác nhau, đây là cách chia theo chương */
const GL9={...GL11,grade:9,school:'THCS',mon:'Khoa học tự nhiên 9 (phần Vật lí)',chName:CHL9};
Object.assign(BLUEPRINT,{
  '9gk1':{...GL9,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Bài 1 – 6 (Năng lượng cơ học; khúc xạ, phản xạ toàn phần)',chapters:[1,2,3],
    nlc:[1,2,2,2,2,2,3,3,3,3,3,3],ds:[2,3],tln:[2,3,2,3],tl:[{role:'a',chs:[2]},{role:'a',chs:[3]},{role:'a',chs:[2,3]}]},
  '9ck1':{...GL9,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Chương I, II (Bài 1 – 10)',chapters:[1,2,3,4],
    nlc:[1,2,2,2,3,3,3,4,4,4,4,4],ds:[[2,3],4],tln:[2,3,4,4],tl:[{role:'a',chs:[2]},{role:'a',chs:[3]},{role:'a',chs:[4]}]},
  '9gk2':{...GL9,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Chương III. Điện (Bài 11 – 13)',chapters:[5,6],
    nlc:[5,5,5,5,5,5,5,6,6,6,6,6],ds:[5,6],tln:[5,6,5,6],tl:[{role:'a',chs:[5]},{role:'a',chs:[6]},{role:'a',chs:[5,6]}]},
  '9ck2':{...GL9,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Chương III, IV, V (Bài 11 – 17)',chapters:[5,6,7,8],
    nlc:[5,5,6,6,7,7,7,7,8,8,8,8],ds:[[5,6],[7,8]],tln:[5,6,7,8],tl:[{role:'a',chs:[5,6]},{role:'a',chs:[7]},{role:'a',chs:[8]}]}
});
/* Lớp 8 (phần Vật lí của Khoa học tự nhiên 8, chỉ có Bài 1 và Bài 13 – 29): giữa kì I hết Bài 16, cuối kì I hết Chương IV; học kì II là Chương V, VI. Mã kì của lớp 8 không có số lớp ở đầu (như trang Toán); d11: dùng thang mức độ chung với các lớp khác của môn Vật lí */
const GL8={...GL11,grade:8,school:'THCS',mon:'Khoa học tự nhiên 8 (phần Vật lí)',chName:CHL8,d11:true};
Object.assign(BLUEPRINT,{
  gk1:{...GL8,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Bài 1, Bài 13 – 16 (Khối lượng riêng; áp suất)',chapters:[1,2,3],
    nlc:[1,2,2,2,2,2,3,3,3,3,3,3],ds:[2,3],tln:[2,3,2,3],tl:[{role:'a',chs:[2]},{role:'a',chs:[3]},{role:'a',chs:[2,3]}]},
  ck1:{...GL8,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Bài 1, Chương III, IV (Bài 13 – 19)',chapters:[1,2,3,4,5],
    nlc:[1,2,2,3,3,3,4,4,5,5,5,5],ds:[[2,3],[4,5]],tln:[2,3,4,5],tl:[{role:'a',chs:[2,3]},{role:'a',chs:[4]},{role:'a',chs:[5]}]},
  gk2:{...GL8,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Chương V. Điện (Bài 20 – 25)',chapters:[6,7],
    nlc:[6,6,6,6,6,6,7,7,7,7,7,7],ds:[6,7],tln:[6,7,6,7],tl:[{role:'a',chs:[6]},{role:'a',chs:[7]},{role:'a',chs:[6,7]}]},
  ck2:{...GL8,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Chương V, VI (Bài 20 – 29)',chapters:[6,7,8,9],
    nlc:[6,6,7,7,8,8,8,9,9,9,9,9],ds:[[6,7],[8,9]],tln:[6,7,8,9],tl:[{role:'a',chs:[6,7]},{role:'a',chs:[8]},{role:'a',chs:[9]}]}
});
const YCCD={};
/* Lớp 7 (phần Vật lí của Khoa học tự nhiên 7: Bài 1, Bài 8 – 20): giữa kì I hết Chương III, cuối kì I hết Chương IV; học kì II là Chương V, VI. Lớp 6 (Bài 1 – 8, Bài 40 – 55): học kì I là phần đo lường của Chương I, học kì II là Chương VIII, IX, X */
const GL7={...GL11,grade:7,school:'THCS',mon:'Khoa học tự nhiên 7 (phần Vật lí)',chName:CHL7},GL6={...GL11,grade:6,school:'THCS',mon:'Khoa học tự nhiên 6 (phần Vật lí)',chName:CHL6};
Object.assign(BLUEPRINT,{
  '7gk1':{...GL7,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Bài 1, Chương III. Tốc độ (Bài 8 – 11)',chapters:[1,2,3],
    nlc:[1,1,2,2,2,2,2,3,3,3,3,3],ds:[2,3],tln:[2,3,2,3],tl:[{role:'a',chs:[2]},{role:'a',chs:[3]},{role:'a',chs:[2,3]}]},
  '7ck1':{...GL7,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Bài 1, Chương III, IV (Bài 8 – 14)',chapters:[1,2,3,4,5],
    nlc:[1,2,2,3,3,4,4,4,4,5,5,5],ds:[[2,3],[4,5]],tln:[2,3,4,5],tl:[{role:'a',chs:[2,3]},{role:'a',chs:[4]},{role:'a',chs:[5]}]},
  '7gk2':{...GL7,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Chương V. Ánh sáng (Bài 15 – 17)',chapters:[6,7],
    nlc:[6,6,6,6,7,7,7,7,7,7,7,7],ds:[6,7],tln:[6,7,7,7],tl:[{role:'a',chs:[6]},{role:'a',chs:[7]},{role:'a',chs:[7]}]},
  '7ck2':{...GL7,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Chương V, VI (Bài 15 – 20)',chapters:[6,7,8,9],
    nlc:[6,6,7,7,7,8,8,8,8,9,9,9],ds:[[6,7],[8,9]],tln:[6,7,8,9],tl:[{role:'a',chs:[6,7]},{role:'a',chs:[8]},{role:'a',chs:[9]}]},
  '6gk1':{...GL6,hk:1,short:'Giữa học kì I',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ I',scope:'Chương I (Bài 1 – 6)',chapters:[1,2],
    nlc:[1,1,1,1,1,1,2,2,2,2,2,2],ds:[1,2],tln:[1,2,2,2],tl:[{role:'a',chs:[1]},{role:'a',chs:[2]},{role:'a',chs:[2]}]},
  '6ck1':{...GL6,hk:1,short:'Cuối học kì I',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ I',scope:'Chương I (Bài 1 – 8)',chapters:[1,2,3],
    nlc:[1,1,1,1,2,2,2,2,3,3,3,3],ds:[[1,2],3],tln:[1,2,3,3],tl:[{role:'a',chs:[1]},{role:'a',chs:[2]},{role:'a',chs:[3]}]},
  '6gk2':{...GL6,hk:2,short:'Giữa học kì II',title:'ĐỀ KIỂM TRA GIỮA HỌC KÌ II',scope:'Chương VIII. Lực trong đời sống (Bài 40 – 45)',chapters:[4,5],
    nlc:[4,4,4,4,4,4,5,5,5,5,5,5],ds:[4,5],tln:[4,5,4,5],tl:[{role:'a',chs:[4]},{role:'a',chs:[5]},{role:'a',chs:[4,5]}]},
  '6ck2':{...GL6,hk:2,short:'Cuối học kì II',title:'ĐỀ KIỂM TRA CUỐI HỌC KÌ II',scope:'Chương VIII, IX, X (Bài 40 – 55)',chapters:[4,5,6,7,8,9],
    nlc:[4,4,5,5,6,6,7,7,8,8,9,9],ds:[[4,5],[6,7,8,9]],tln:[[4,5],[6,7],8,9],tl:[{role:'a',chs:[4,5]},{role:'a',chs:[6,7]},{role:'a',chs:[8,9]}]}
});
/* Đề ôn thi tốt nghiệp: phân bố chủ đề theo đề chính thức năm 2026 (mã 0211: nhiệt 4, khí 6, từ 5, hạt nhân 3 câu Phần I; mỗi mạch 1 câu Phần II; từ, khí, hạt nhân mỗi mạch 2 câu Phần III),
   thêm 1 câu lớp 11 và 1 câu lớp 10 ở Phần I vì đề năm 2025 và đề minh hoạ có một ít kiến thức hai lớp này */
khungTN({mon:'Vật lí',scope:'Lớp 12 là chính (khoảng 95% số lệnh hỏi), có lớp 10 và lớp 11',boLt:['ds','tln'],
  chuDe:{101:'Vật lí nhiệt',102:'Khí lí tưởng',103:'Từ trường',104:'Vật lí hạt nhân',105:'Dao động, sóng, điện trường, dòng điện (lớp 11)',106:'Động học, động lực học, năng lượng (lớp 10)'},
  mix:{101:[[12,1],[12,2]],102:[[12,3],[12,4]],103:[[12,5],[12,6]],104:[[12,7],[12,8]],105:[[11,1],[11,2],[11,3],[11,4],[11,5],[11,6],[11,7],[11,8]],106:[[10,2],[10,3],[10,4],[10,5],[10,6],[10,8],[10,9],[10,10],[10,11]]},
  nlc:[101,101,101,101,102,102,102,102,102,103,103,103,103,104,104,104,105,106],ds:[101,102,103,104],tln:[101,102,102,103,[103,104],104]});
