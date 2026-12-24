/* Ghép trang Hoá học (../hoa-hoc.html) từ bộ máy chung của trang Toán và ngân hàng câu hỏi trong src/hoa/ (phần ghép chung ở ghep-mon.js).
   Chạy trong build.sh, sau ghep-ly.js. Đầu ra: src/core-hoa.js (cho các bộ kiểm tra: đặt biến môi trường CORE=core-hoa.js) và hoa-hoc.html (chưa nén). */
require('./ghep-mon.js')({
  ma:'hoa',thuMuc:'hoa',trang:'hoa-hoc.html',ten:'Hoá học',dai:'9 – 12',nutLop:[9,10,11,12],lop:[9,10,11,12],
  nen:['hoa-nen.js'],cuoi:['hoa-khung.js','hoa-yccd.js'],
  chuong:'WS_CH_NAMES[9]=CHH9;WS_CH_NAMES[10]=CHH10;WS_CH_NAMES[11]=CHH11;WS_CH_NAMES[12]=CHH12;',
  moTa:'Tạo đề kiểm tra giữa kì, cuối kì và phiếu bài tập Hoá học 9 – 12 (Kết nối tri thức), có đáp án, hướng dẫn chấm, ma trận, xuất Word, in khổ A4. Miễn phí.',
  ghiChu:'Hiện có phần Hoá học của Khoa học tự nhiên 9 (Bài 18 – 35), Hoá học 10 (Bài 1 – 23), Hoá học 11 (Bài 1 – 25), Hoá học 12 (Bài 1 – 30), cả năm.',
  MON:`const MON_HOC={ten:'Hoá học',hoa:'HOÁ HỌC',file:'HoaHoc',xuong:'Xưởng đề Hoá học',trang:'hoa-hoc.html',ls:'-hoa',ev:'hoa-',lop:[9,10,11,12],phut:45,chDu:true,
  /* thành phần năng lực hoá học theo Chương trình môn Hoá học 2018; hậu tố bắt đầu bằng tn là câu về thí nghiệm, thực hành */
  nl:(q,l)=>/^h(9|1[0-2])-\\d+-tn/.test(q.id||'')?'TH':l<2?'NT':'VD',nlTxt:'NT – nhận thức hoá học; TH – tìm hiểu thế giới tự nhiên dưới góc độ hoá học; VD – vận dụng kiến thức, kĩ năng đã học',
  monLop:{9:{ten:'Khoa học tự nhiên (phần Hoá học)',hoa:'KHTN (PHẦN HOÁ HỌC)',ct:'Khoa học tự nhiên',nlTxt:'NT – nhận thức khoa học tự nhiên; TH – tìm hiểu tự nhiên; VD – vận dụng kiến thức, kĩ năng đã học'}},
  vdc:'“vận dụng cao” ở đây là bài cần thêm một bước suy luận, không phải bài thi học sinh giỏi',de:'Tạo đề kiểm tra Hoá học'};`
});
