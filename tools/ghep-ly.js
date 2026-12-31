/* Ghép phần Vật lí (../mon/ly.js, dùng ở mọi trang và ở ../vat-li.html) từ bộ máy chung của trang Toán và ngân hàng câu hỏi trong src/ly/ (phần ghép chung ở ghep-mon.js).
   ghep-trang.js gọi file này. Đầu ra: src/core-ly.js (cho các bộ kiểm tra: đặt biến môi trường CORE=core-ly.js) và mon/ly.js. */
module.exports=require('./ghep-mon.js')({
  ma:'ly',thuMuc:'ly',trang:'vat-li.html',ten:'Vật lí',dai:'6 – 12',nutLop:[6,7,8,9,10,11,12],
  lop:[11,12,10,9,8,7,6], /* lớp 11, 12 trước, lớp 10, 9, 8, 7, 6 sau (dùng lại các kí hiệu khai báo ở lớp 11, 12) */
  nen:['ly-nen.js'],cuoi:['ly-khung.js','ly-yccd.js'],
  chuong:'WS_CH_NAMES[6]=CHL6;WS_CH_NAMES[7]=CHL7;WS_CH_NAMES[8]=CHL8;WS_CH_NAMES[9]=CHL9;WS_CH_NAMES[10]=CHL10;WS_CH_NAMES[11]=CHL;WS_CH_NAMES[12]=CHL12;',
  moTa:'Tạo đề kiểm tra giữa kì, cuối kì, đề ôn thi tốt nghiệp THPT và phiếu bài tập Vật lí 6 – 12 (Kết nối tri thức), có đáp án, hướng dẫn chấm, ma trận, xuất Word, in khổ A4. Miễn phí.',
  MON:`const MON_HOC={ten:'Vật lí',hoa:'VẬT LÍ',file:'VatLi',xuong:'Xưởng đề Vật lí',trang:'vat-li.html',ls:'-ly',ev:'ly-',lop:[6,7,8,9,10,11,12],phut:45,chDu:true,
  /* dòng phạm vi dưới ô chọn lớp, hiện theo lớp đang chọn */
  phamVi:{6:'KHTN 6, phần Lí: Bài 1 – 8 và 40 – 55',7:'KHTN 7, phần Lí: Bài 1 và 8 – 20',8:'KHTN 8, phần Lí: Bài 1 và 13 – 29',9:'KHTN 9, phần Lí: Bài 1 – 17',10:'SGK Vật lí 10: Bài 1 – 34',11:'SGK Vật lí 11: Bài 1 – 26',12:'SGK Vật lí 12: Bài 1 – 25'},
  hoc:{10:'hoc/ly-10/',11:'hoc/ly-11/',12:'hoc/ly-12/'},onTN:'on-thi-tot-nghiep-vat-li.html', /* lớp đã có trang học từng bài (ghep-hoc.js); trang ôn thi tốt nghiệp (on_thi_tn.py) */
  /* thành phần năng lực vật lí theo Chương trình môn Vật lí 2018 */
  nl:(q,l)=>/^l6-[1-8]-|^l7-(1|9|20)-|^l8-(1|14|25|27)-|^l9-(1|9)-|^l[6-9]-\\d+-tn|^l10-(3|6|11|22|30)-|^l11-(10|15|26)-|^l1[02]-\\d+-tn/.test(q.id||'')?'TH':l<2?'NT':'VD',nlTxt:'NT – nhận thức vật lí; TH – tìm hiểu thế giới tự nhiên dưới góc độ vật lí; VD – vận dụng kiến thức, kĩ năng đã học',
  monLop:Object.fromEntries([6,7,8,9].map(g=>[g,{ten:'Khoa học tự nhiên (phần Vật lí)',hoa:'KHTN (PHẦN VẬT LÍ)',ct:'Khoa học tự nhiên',nlTxt:'NT – nhận thức khoa học tự nhiên; TH – tìm hiểu tự nhiên; VD – vận dụng kiến thức, kĩ năng đã học'}])),
  hintTN:{co_ban:'Dễ hơn đề thật: NB\u00a035% · TH\u00a048% · VD\u00a018%',chuan:'Gần đề thật: NB\u00a030% · TH\u00a033% · VD\u00a035% · VDC\u00a03%',nang_cao:'Khó hơn đề thật: NB\u00a020% · TH\u00a023% · VD\u00a053% · VDC\u00a05%'},
  vdc:'“vận dụng cao” ở đây là bài cần thêm một bước suy luận, không phải bài thi học sinh giỏi',de:'Tạo đề kiểm tra Vật lí'};`
});
