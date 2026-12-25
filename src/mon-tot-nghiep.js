/* ================================================================
   Đề ôn thi tốt nghiệp THPT của trang Vật lí, Hoá học (mã kì 12tn). Ghép sau mon-pham-vi.js, xem tools/ghep-mon.js.
   Dùng lại dạng câu của lớp 10, 11, 12; mỗi chủ đề (101, 102, …) gom một số nhóm bài, khai báo ở ly-khung.js, hoa-khung.js bằng khungTN.
   Cấu trúc theo Quyết định 764/QĐ-BGDĐT: 18 câu nhiều lựa chọn, 4 câu đúng/sai, 6 câu trả lời ngắn, 50 phút, mỗi phần đánh số lại từ câu 1.
   ================================================================ */
/* Mức độ từng phần (nb, vd tính trên 12 câu như các khung khác: 14/1.5 nghĩa là 14 trong 18 câu).
   Đề thật khoảng 40% Biết – 30% Hiểu – 30% Vận dụng tính theo lệnh hỏi; câu đúng/sai ở đây xếp mức theo ý khó nhất nên tỉ lệ Biết ghi trên trang thấp hơn. */
Object.assign(DIFFS_TN,{
  co_ban:{name:'Cơ bản',nb:14/1.5,ds:['TH','TH','TH','VD'],tln:['TH','TH','TH','VD','VD','VD'],tl:[]},
  chuan:{name:'Chuẩn',nb:12/1.5,vd:2/1.5,ds:['TH','TH','VD','VD'],tln:['TH','VD','VD','VD','VD','VDC'],tl:[]},
  nang_cao:{name:'Nâng cao',nb:8/1.5,vd:5/1.5,ds:['TH','VD','VD','VD'],tln:['VD','VD','VD','VD','VDC','VDC'],tl:[]}
});
/* o: {mon, chuDe:{101:tên,…}, mix:{101:[[lớp, nhóm bài],…]}, nlc, ds, tln (mã chủ đề từng câu, mảng = một trong các chủ đề), boLt, scope}
   boLt: các phần không lấy câu chỉ gồm phát biểu lí thuyết rời (cờ lt, xem mon-nen.js), vì đề thật luôn có tình huống, thí nghiệm hoặc số liệu
   cho: dòng số liệu cho sẵn ở đầu đề (Hoá học: nguyên tử khối)
   rai: mức độ các câu Phần II, III và câu vận dụng Phần I đổi chỗ theo mã đề; trong một chủ đề ưu tiên bài chưa có câu */
function khungTN(o){
  BLUEPRINT['12tn']={grade:12,school:'THPT',mon:o.mon,chName:o.chuDe,mix:o.mix,scope:o.scope,hk:0,tn:true,rai:true,phan:true,phut:50,boLt:o.boLt,
    short:'Ôn thi tốt nghiệp THPT',title:'ĐỀ ÔN THI TỐT NGHIỆP THPT',chapters:Object.keys(o.chuDe).map(Number),
    nlc:o.nlc,ds:o.ds,tln:o.tln,tl:[],tlQ:[],cho:o.cho||'',pn:.25,pt:.25,sk:'',
    note:'Cấu trúc đề thi tốt nghiệp THPT từ năm 2025: Phần I 18 câu × 0,25 đ; Phần II 4 câu đúng/sai (mỗi câu tối đa 1 đ); Phần III 6 câu × 0,25 đ, đáp án ghi không quá 4 kí tự.'};
}
