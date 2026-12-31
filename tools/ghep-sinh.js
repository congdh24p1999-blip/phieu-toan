/* Ghép phần Sinh học (../mon/sinh.js, dùng ở mọi trang và ở ../sinh-hoc.html) từ bộ máy chung của trang Toán và ngân hàng câu hỏi trong src/sinh/ (phần ghép chung ở ghep-mon.js).
   ghep-trang.js gọi file này. Đầu ra: src/core-sinh.js (cho các bộ kiểm tra: đặt biến môi trường CORE=core-sinh.js) và mon/sinh.js. */
module.exports=require('./ghep-mon.js')({
  ma:'sinh',thuMuc:'sinh',trang:'sinh-hoc.html',ten:'Sinh học',dai:'6 – 12',nutLop:[6,7,8,9,10,11,12],lop:[6,7,8,9,10,11,12],
  nen:['sinh-bai.js','sinh-nen.js','sinh-hinh.js'],cuoi:['sinh-khung.js','sinh-yccd.js','sinh-yccd2.js'],
  chuong:'for(const g in NHOM_S)WS_CH_NAMES[g]=tenNhomS(+g);',
  moTa:'Tạo đề kiểm tra giữa kì, cuối kì, đề ôn thi tốt nghiệp THPT và phiếu bài tập Sinh học 6 – 12 (Kết nối tri thức), có đáp án, hướng dẫn chấm, ma trận, xuất Word, in khổ A4. Miễn phí.',
  MON:`const MON_HOC={ten:'Sinh học',hoa:'SINH HỌC',file:'SinhHoc',xuong:'Xưởng đề Sinh học',trang:'sinh-hoc.html',ls:'-sinh',ev:'sinh-',lop:[6,7,8,9,10,11,12],phut:45,chDu:true,
  /* dòng phạm vi dưới ô chọn lớp, hiện theo lớp đang chọn */
  phamVi:{6:'KHTN 6, phần Sinh: Bài 18 – 39',7:'KHTN 7, phần Sinh: Bài 21 – 42',8:'KHTN 8, phần Sinh: Bài 30 – 47',9:'KHTN 9, phần Sinh: Bài 36 – 51',10:'SGK Sinh học 10: Bài 1 – 26',11:'SGK Sinh học 11: Bài 1 – 29',12:'SGK Sinh học 12: Bài 1 – 35'},
  hoc:{6:'hoc/khtn-6/',7:'hoc/khtn-7/',8:'hoc/khtn-8/',9:'hoc/khtn-9/',10:'hoc/sinh-10/',11:'hoc/sinh-11/',12:'hoc/sinh-12/'}, /* lớp đã có trang học từng bài (ghep-hoc.js) */
  /* thành phần năng lực sinh học theo Chương trình môn Sinh học 2018; câu của bài thực hành là “tìm hiểu thế giới sống” */
  nl:(q,l)=>/^(Thực hành|Dự án)/.test(LESSON_TITLES[+((/^s(\\d+)-/.exec(q.id||'')||[])[1]||0)]?.[q.les[0]]||'')?'TH':l<2?'NT':'VD',nlTxt:'NT – nhận thức sinh học; TH – tìm hiểu thế giới sống; VD – vận dụng kiến thức, kĩ năng đã học',
  monLop:Object.fromEntries([6,7,8,9].map(g=>[g,{ten:'Khoa học tự nhiên (phần Sinh học)',hoa:'KHTN (PHẦN SINH HỌC)',ct:'Khoa học tự nhiên',nlTxt:'NT – nhận thức khoa học tự nhiên; TH – tìm hiểu tự nhiên; VD – vận dụng kiến thức, kĩ năng đã học'}])),
  hintTN:{co_ban:'Dễ hơn đề thật: NB\u00a035% · TH\u00a048% · VD\u00a018%',chuan:'Gần đề thật: NB\u00a030% · TH\u00a033% · VD\u00a035% · VDC\u00a03%',nang_cao:'Khó hơn đề thật: NB\u00a020% · TH\u00a023% · VD\u00a053% · VDC\u00a05%'},
  vdc:'“vận dụng cao” ở đây là bài cần thêm một bước suy luận, không phải bài thi học sinh giỏi',de:'Tạo đề kiểm tra Sinh học'};`
});
