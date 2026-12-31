/* Bài học: Khoa học tự nhiên 6, Bài 48. Sự chuyển hoá năng lượng */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(48,{
  sim:'ly-conang',
  moTa:'Năng lượng chuyển từ dạng này sang dạng khác, định luật bảo toàn năng lượng và bài tính đơn giản.',
  mucTieu:['Chỉ ra được sự chuyển hoá năng lượng trong thiết bị, hiện tượng.','Phát biểu được định luật bảo toàn năng lượng.','Tính được phần năng lượng còn lại.'],
  lyThuyet:[
    {t:'Chuyển hoá năng lượng',
     h:bang(['Thiết bị, hiện tượng','Từ','Sang'],[['Quạt điện','điện năng','động năng (và nhiệt, âm)'],['Bàn là, bếp điện','điện năng','nhiệt năng'],['Ô tô chạy xăng','hoá năng','động năng, nhiệt năng, âm'],['Máy phát điện gió','động năng','điện năng'],['Xoa hai tay','động năng','nhiệt năng']]),
     hoi:{q:'Khi đèn pin sáng, năng lượng chuyển hoá theo thứ tự',o:['điện năng → hoá năng → ánh sáng','ánh sáng → điện năng → hoá năng','hoá năng → điện năng → ánh sáng','nhiệt năng → hoá năng → ánh sáng'],d:2,g:'Pin chứa hoá năng, tạo ra dòng điện, rồi đèn sáng.'}},
    {t:'Vật rơi, vật ném lên',
     h:y([['Đi xuống','thế năng hấp dẫn giảm, động năng tăng'],['Đi lên','động năng giảm, thế năng tăng'],['Điểm cao nhất','thế năng lớn nhất']])+'<p>Trong mô phỏng con lắc, vật chuyển động qua lại giữa hai dạng này.</p>',
     hoi:{q:'Quả bóng đang rơi thì',o:['thế năng tăng','động năng tăng','cả hai cùng tăng','cả hai cùng giảm'],d:1,g:'Bóng rơi càng lúc càng nhanh.'}},
    {t:'Định luật bảo toàn năng lượng',
     h:giua('Năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển từ dạng này sang dạng khác hoặc từ vật này sang vật khác.')+'<p>Quả bóng nảy lên thấp dần vì một phần năng lượng đã thành <b>nhiệt và âm</b>.</p>',
     saiHay:'Nói năng lượng của quả bóng “mất đi”. Nó chuyển sang mặt đất và không khí.',
     hoi:{q:'Đèn nhận 100 J, phát ra 30 J ánh sáng. Phần còn lại',o:['biến mất','quay về ổ điện','thành 130 J','thành 70 J nhiệt'],d:3,g:'Tổng năng lượng phải bằng 100 J.'}},
  ],
  nhoNhanh:[['Bảo toàn','Không tự sinh ra, không tự mất đi'],['Rơi xuống','Thế năng thành động năng'],['Quạt điện','Điện năng thành động năng'],['Thuỷ điện','Thế năng, động năng, điện năng'],['Bóng nảy thấp dần','Có phần thành nhiệt, âm'],['Tổng năng lượng','Trước = sau']],
  dang:[
    {t:'Nhận ra sự chuyển hoá',ids:['ch','tb','dl','xoa','vo','xich','tren','tdn','dc','ng','bg','dem1','dem2','d1','d2'],
     nhan:'Cho thiết bị hoặc chuyển động, hỏi dạng năng lượng nào thành dạng nào.',
     cach:['Hỏi: đưa vào năng lượng gì, lấy ra năng lượng gì?','Vật đi lên, đi xuống: xem độ cao và tốc độ.'],
     vd:{de:'Máy sấy tóc chuyển hoá năng lượng thế nào?',giai:['Cắm điện: điện năng.','Ra gió nóng: động năng và nhiệt năng.']},
     sai:'Viết ngược chiều mũi tên chuyển hoá.'},
    {t:'Tính theo bảo toàn năng lượng',ids:['den','roi','nay','say','pt','tncl'],
     nhan:'Cho năng lượng ban đầu và một phần, hỏi phần còn lại.',
     cach:['Viết: năng lượng ban đầu = tổng các phần lúc sau.','Lấy tổng trừ phần đã biết.'],
     vd:{de:'Vật có thế năng 50 J được thả rơi. Khi thế năng còn 20 J, động năng bao nhiêu? Bỏ qua lực cản.',giai:['Tổng luôn là 50 J.','50 − 20 = 30 J.']},
     sai:'Cộng thế năng còn lại vào thế năng ban đầu.'},
  ],
  giai:{den:'Tổng nhiệt và ánh sáng bằng điện năng nhận vào.',roi:'Thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu.',nay:'So thế năng ở độ cao ban đầu với thế năng ở điểm cao nhất sau khi nảy.',say:'Cộng tất cả các phần năng lượng máy tạo ra.',pt:'Lấy độ cao nảy lên chia cho độ cao ban đầu.',tncl:'Năng lượng truyền từ quả cầu này sang quả cầu kia, coi như không hao phí.'},
},6);
