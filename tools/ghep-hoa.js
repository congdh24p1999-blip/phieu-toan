/* Ghép phần Hoá học (../mon/hoa.js, dùng ở mọi trang và ở ../hoa-hoc.html) từ bộ máy chung của trang Toán và ngân hàng câu hỏi trong src/hoa/ (phần ghép chung ở ghep-mon.js).
   ghep-trang.js gọi file này. Đầu ra: src/core-hoa.js (cho các bộ kiểm tra: đặt biến môi trường CORE=core-hoa.js) và mon/hoa.js. */
module.exports=require('./ghep-mon.js')({
  ma:'hoa',thuMuc:'hoa',trang:'hoa-hoc.html',ten:'Hoá học',dai:'6 – 12',nutLop:[6,7,8,9,10,11,12],lop:[6,7,8,9,10,11,12],
  nen:['hoa-nen.js'],cuoi:['hoa-khung.js','hoa-yccd.js'],
  chuong:'WS_CH_NAMES[6]=CHH6;WS_CH_NAMES[7]=CHH7;WS_CH_NAMES[8]=CHH8;WS_CH_NAMES[9]=CHH9;WS_CH_NAMES[10]=CHH10;WS_CH_NAMES[11]=CHH11;WS_CH_NAMES[12]=CHH12;',
  moTa:'Tạo đề kiểm tra giữa kì, cuối kì, đề ôn thi tốt nghiệp THPT và phiếu bài tập Hoá học 6 – 12 (Kết nối tri thức), có đáp án, hướng dẫn chấm, ma trận, xuất Word, in khổ A4. Miễn phí.',
  MON:`const MON_HOC={ten:'Hoá học',hoa:'HOÁ HỌC',file:'HoaHoc',xuong:'Xưởng đề Hoá học',trang:'hoa-hoc.html',ls:'-hoa',ev:'hoa-',lop:[6,7,8,9,10,11,12],phut:45,chDu:true,
  /* dòng phạm vi dưới ô chọn lớp, hiện theo lớp đang chọn */
  phamVi:{6:'KHTN 6, phần Hoá: Bài 9 – 17 (chỉ học kì I)',7:'KHTN 7, phần Hoá: Bài 2 – 7 (chỉ học kì I)',8:'KHTN 8, phần Hoá: Bài 1 – 12',9:'KHTN 9, phần Hoá: Bài 18 – 35',10:'SGK Hoá học 10: Bài 1 – 23',11:'SGK Hoá học 11: Bài 1 – 25',12:'SGK Hoá học 12: Bài 1 – 30'},
  hoc:{6:'hoc/khtn-6/',7:'hoc/khtn-7/',8:'hoc/khtn-8/',9:'hoc/khtn-9/',10:'hoc/hoa-10/',11:'hoc/hoa-11/',12:'hoc/hoa-12/'}, /* lớp đã có trang học từng bài (ghep-hoc.js) */
  /* thành phần năng lực hoá học theo Chương trình môn Hoá học 2018; hậu tố bắt đầu bằng tn là câu về thí nghiệm, thực hành */
  nl:(q,l)=>/^h([6-9]|1[0-2])-\\d+-tn/.test(q.id||'')?'TH':l<2?'NT':'VD',nlTxt:'NT – nhận thức hoá học; TH – tìm hiểu thế giới tự nhiên dưới góc độ hoá học; VD – vận dụng kiến thức, kĩ năng đã học',
  monLop:Object.fromEntries([6,7,8,9].map(g=>[g,{ten:'Khoa học tự nhiên (phần Hoá học)',hoa:'KHTN (PHẦN HOÁ HỌC)',ct:'Khoa học tự nhiên',nlTxt:'NT – nhận thức khoa học tự nhiên; TH – tìm hiểu tự nhiên; VD – vận dụng kiến thức, kĩ năng đã học'}])),
  hintTN:{co_ban:'Dễ hơn đề thật: NB\u00a035% · TH\u00a048% · VD\u00a018%',chuan:'Gần đề thật: NB\u00a030% · TH\u00a033% · VD\u00a035% · VDC\u00a03%',nang_cao:'Khó hơn đề thật: NB\u00a020% · TH\u00a023% · VD\u00a053% · VDC\u00a05%'},
  vdc:'“vận dụng cao” ở đây là bài cần thêm một bước suy luận, không phải bài thi học sinh giỏi',de:'Tạo đề kiểm tra Hoá học'};`
});
