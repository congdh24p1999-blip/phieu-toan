/* Khung ba đề: HSA, V-ACT, TSA (chỉ các phần trang làm được). Sửa khung rồi chạy node tools/xuat-dgnl.js để xuất lại đề. */
/* nhóm chủ đề để báo điểm: chương của SGK -> nhóm */
const CD={ds:'Mệnh đề, bất phương trình, số học',hs:'Hàm số, giới hạn, đạo hàm',ml:'Cấp số, mũ và lôgarit',lg:'Lượng giác, hệ thức lượng',tp:'Nguyên hàm, tích phân',kg:'Hình học không gian',td:'Vectơ và phương pháp toạ độ',tk:'Đếm, xác suất, thống kê',
  ly:'Vật lí',hoa:'Hoá học',sinh:'Sinh học',xh:'Dữ liệu kinh tế, xã hội, đời sống',logic:'Suy luận logic',solieu:'Phân tích số liệu'};
const TOAN={10:['','ds','ds','lg','td','tk','hs','td','tk','tk'],11:['','lg','ml','tk','kg','hs','ml','kg','tk','hs'],12:['','hs','td','tk','tp','td','tk']};
/* [lớp, chương, số câu chọn một, số câu điền] */
const HSA_TOAN=[[10,1,1,0],[10,3,1,0],[10,5,0,1],[10,6,1,0],[10,7,1,0],[10,8,0,1],[11,1,2,0],[11,2,1,1],[11,3,1,0],[11,4,1,0],[11,5,0,1],[11,6,1,1],[11,7,2,2],[11,8,1,0],[11,9,1,1],[12,1,6,3],[12,2,2,1],[12,3,1,0],[12,4,4,1],[12,5,4,1],[12,6,1,1]];
const VACT_TOAN=[[10,1,1,0],[10,3,1,0],[10,6,1,0],[10,7,1,0],[10,8,1,0],[10,9,1,0],[11,1,1,0],[11,2,1,0],[11,4,1,0],[11,5,1,0],[11,6,1,0],[11,7,2,0],[11,8,1,0],[11,9,1,0],[12,1,3,0],[12,2,1,0],[12,4,2,0],[12,5,2,0]];
/* TSA: [lớp, chương, loại]; 'so-mot', 'so-dien', 'keo' lấy câu soạn riêng */
const TSA_TOAN=[[10,8,'mot'],[10,6,'mot'],[11,1,'mot'],[11,2,'mot'],[11,6,'mot'],[11,7,'mot'],[11,7,'mot'],[12,1,'mot'],[12,1,'mot'],[12,4,'mot'],[12,5,'mot'],[11,8,'mot'],['so-mot'],['so-mot'],
  [10,7,'nhieu'],[11,2,'nhieu'],[11,6,'nhieu'],[12,1,'nhieu'],[12,4,'nhieu'],
  [11,7,'ds'],[11,9,'ds'],[12,1,'ds'],[12,2,'ds'],[12,5,'ds'],[12,6,'ds'],
  ['keo'],['keo'],['keo'],['keo'],['keo'],
  [10,8,'dien'],[10,5,'dien'],[11,2,'dien'],[11,5,'dien'],[11,7,'dien'],[12,1,'dien'],[12,1,'dien'],[12,4,'dien'],[12,5,'dien'],['so-dien']];
/* phần Khoa học của HSA: số câu lấy từ ngân hàng theo lớp: [chọn một, điền]; cộng một chùm 3 câu */
const HSA_KH=[['ly',17,{10:[2,0],11:[4,0],12:[6,2]}],['hoa',17,{10:[2,0],11:[4,0],12:[6,2]}],['sinh',16,{10:[1,0],11:[4,0],12:[6,2]}]];
const SO_DE=5;
const KY={
  hsa:{ten:'Đánh giá năng lực ĐHQG Hà Nội',ngan:'HSA',phan:{toan:{ten:'Toán học và xử lí số liệu',so:50,phut:75},khoahoc:{ten:'Khoa học (Vật lí, Hoá học, Sinh học)',so:50,phut:60}}},
  vact:{ten:'Đánh giá năng lực ĐHQG TP.HCM',ngan:'V-ACT',phan:{toan:{ten:'Toán học',so:30,phut:40},khoahoc:{ten:'Tư duy khoa học',so:30,phut:35}}},
  tsa:{ten:'Đánh giá tư duy Đại học Bách khoa Hà Nội',ngan:'TSA',phan:{toan:{ten:'Tư duy Toán học',so:40,phut:60},khoahoc:{ten:'Tư duy Khoa học, giải quyết vấn đề',so:40,phut:60}}}};
module.exports={CD,TOAN,HSA_TOAN,VACT_TOAN,TSA_TOAN,HSA_KH,KY,SO_DE};
