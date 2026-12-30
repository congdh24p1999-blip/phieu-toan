/* Bài học: Toán 6, Bài 43. Xác suất thực nghiệm. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:43,ch:9,sim:'gieoxucxac',
  moTa:'Xác suất thực nghiệm của một sự kiện, tính từ bảng kết quả, dự đoán số lần xảy ra; có mô phỏng gieo xúc xắc và câu tự luyện chấm ngay.',
  mucTieu:['Tính được xác suất thực nghiệm từ kết quả đã ghi.','Dùng được bảng thống kê để tính cho sự kiện gồm nhiều kết quả.','Dự đoán được số lần xảy ra.'],
  lyThuyet:[
    {t:'Khả năng xảy ra',
     h:`<p>Có sự kiện dễ xảy ra, có sự kiện khó xảy ra. Người ta dùng một số từ 0 đến 1 để đo: sự kiện không thể ứng với 0, sự kiện chắc chắn ứng với 1.</p>`,
     hoi:{q:'Số nào không thể là số đo khả năng xảy ra của một sự kiện?',o:['0','0,35','1','1,2'],d:3,g:'Số đo khả năng nằm từ 0 đến 1.'}},
    {t:'Xác suất thực nghiệm',
     h:`<p>Làm thí nghiệm $n$ lần, sự kiện $A$ xảy ra $k$ lần thì <b>xác suất thực nghiệm</b> của $A$ là</p><p>$[k|n]$ = số lần $A$ xảy ra : tổng số lần thực hiện.</p>
        <p>Tung đồng xu 50 lần, có 27 lần sấp. Xác suất thực nghiệm của “xuất hiện mặt sấp” là $[27|50] = 0,54$.</p>
        <p>Làm lại 50 lần khác, kết quả có thể khác đi. Xác suất thực nghiệm phụ thuộc vào lần làm.</p>`,
     saiHay:'Lấy số lần xảy ra chia cho số lần <b>không</b> xảy ra: $[27|23]$. Mẫu phải là tổng số lần.',
     hoi:{q:'Gieo xúc xắc 40 lần, 6 lần ra mặt 1 chấm. Xác suất thực nghiệm là',o:['$[1|6]$','$[3|20]$','$[6|34]$','6'],d:1,g:'$[6|40] = [3|20]$.'}},
    {t:'Tính từ bảng thống kê',
     h:`${bang(['Số chấm','1','2','3','4','5','6'],[['Số lần','8','7','9','6','12','8']])}
        <p>Tổng số lần gieo: 50. Sự kiện “số chấm là số chẵn” xảy ra $7 + 6 + 8 = 21$ lần nên xác suất thực nghiệm là $[21|50] = 0,42$.</p>`,
     hoi:{q:'Theo bảng, xác suất thực nghiệm của “số chấm lớn hơn 4” là',o:['0,4','0,24','0,2','0,52'],d:0,g:'$(12 + 8) : 50 = 0,4$.'}},
  ],
  nhoNhanh:[['Xác suất thực nghiệm','Số lần xảy ra : tổng số lần'],['Luôn','Từ 0 đến 1'],['Nhiều kết quả','Cộng số lần rồi mới chia'],['Dự đoán','Tổng số · xác suất thực nghiệm']],
  dang:[
    {t:'Tính xác suất thực nghiệm',ids:['k6-43-exp','m6g-43-gt','m6g-43-notred','m6r-43-defect','t6-43-exp','t6g-43-even','ds6-43-exp','ds6-43-coin','ds6g-43-seq'],
     nhan:'Cho số lần thực hiện và số lần xảy ra, hoặc bảng, dãy kết quả.',
     cach:['Tìm tổng số lần thực hiện.','Đếm số lần sự kiện xảy ra; có chữ “không” thì lấy tổng trừ đi.','Chia, rồi rút gọn hoặc đổi ra số thập phân.'],
     vd:{de:'Lấy bóng 25 lần: đỏ 9 lần, xanh 10 lần, vàng 6 lần. Tính xác suất thực nghiệm của “bóng lấy ra không là màu xanh”.',giai:['Số lần không xanh: $25 - 10 = 15$.','Xác suất thực nghiệm: $[15|25] = 0,6$.']},
     sai:'Lấy số màu làm mẫu: $[1|3]$.'},
    {t:'Tìm số lần, dự đoán',ids:['t6-43-pred','t6g-43-spin','t6g-43-back'],
     nhan:'Biết xác suất thực nghiệm, hỏi số lần xảy ra; dự đoán cho số lượng lớn hơn.',
     cach:['Số lần xảy ra = tổng số lần · xác suất thực nghiệm.','Dự đoán là con số <b>khoảng</b>, thực tế có thể lệch.'],
     vd:{de:'Kiểm tra 50 bóng đèn thấy 2 bóng hỏng. Dự đoán trong 2 000 bóng có khoảng bao nhiêu bóng hỏng?',giai:['Xác suất thực nghiệm bóng bị hỏng: $[2|50] = 0,04$.','Số bóng hỏng khoảng $2000*0,04 = 80$.']},
     sai:'Chia 2 000 cho 0,04.'},
  ],
  giai:{'k6-43-exp':['*'],'m6g-43-gt':['*'],'m6g-43-notred':['*'],'m6r-43-defect':['*'],'t6-43-exp':['Lấy số lần xảy ra chia cho tổng số lần thực hiện.','*'],'t6g-43-even':['*'],'t6-43-pred':['*'],'t6g-43-spin':['Đếm số gạch ở mỗi màu, mỗi nhóm có 5 gạch, rồi cộng lại.','*'],'t6g-43-back':['Số lần xảy ra bằng tổng số lần nhân với xác suất thực nghiệm.','*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
