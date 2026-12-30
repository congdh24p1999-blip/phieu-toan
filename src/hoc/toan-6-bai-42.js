/* Bài học: Toán 6, Bài 42. Kết quả có thể và sự kiện trong trò chơi, thí nghiệm. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:42,ch:9,
  moTa:'Kết quả có thể, sự kiện chắc chắn, không thể, có thể xảy ra trong trò chơi, thí nghiệm; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Liệt kê được các kết quả có thể.','Phân biệt được sự kiện chắc chắn, không thể, có thể xảy ra.','Tìm được các kết quả làm cho sự kiện xảy ra.'],
  lyThuyet:[
    {t:'Kết quả có thể',
     h:`<p>Các kết quả <b>có thể xảy ra</b> của một trò chơi, thí nghiệm gọi là các kết quả có thể.</p>
        ${bang(['Thí nghiệm','Các kết quả có thể'],[['Tung một đồng xu','S (sấp); N (ngửa)'],['Gieo một xúc xắc','1; 2; 3; 4; 5; 6 chấm'],['Tung đồng xu hai lần','SS; SN; NS; NN']])}`,
     saiHay:'Bỏ sót SN hoặc NS khi tung hai lần. Lần một sấp, lần hai ngửa khác với lần một ngửa, lần hai sấp.',
     hoi:{q:'Hộp có 3 bút xanh, 2 bút đỏ. Lấy một bút, xem màu. Các kết quả có thể là',o:['xanh; đỏ','1; 2; 3; 4; 5','xanh; đỏ; vàng','chỉ xanh'],d:0,g:'Xem màu thì chỉ có hai khả năng.'}},
    {t:'Sự kiện',
     h:`<p>Mỗi sự kiện có thể <b>xảy ra</b> hoặc <b>không xảy ra</b>, tuỳ kết quả của thí nghiệm.</p>
        <ul><li><b>Chắc chắn xảy ra</b>: mọi kết quả đều thoả mãn. Gieo xúc xắc được số chấm nhỏ hơn 7.</li><li><b>Không thể xảy ra</b>: không kết quả nào thoả mãn. Gieo được 7 chấm.</li><li><b>Có thể xảy ra</b>: có kết quả thoả mãn, có kết quả không. Gieo được số chấm chẵn.</li></ul>`,
     hoi:{q:'Gieo xúc xắc được 5 chấm. Sự kiện nào đã xảy ra?',o:['Số chấm là số chẵn','Số chấm nhỏ hơn 4','Số chấm là số nguyên tố','Số chấm chia hết cho 3'],d:2,g:'5 là số nguyên tố.'}},
    {t:'Kết quả làm cho sự kiện xảy ra',
     h:`<p>Liệt kê tất cả kết quả có thể, rồi giữ lại những kết quả thoả mãn. Gieo xúc xắc, sự kiện “số chấm lớn hơn 4” xảy ra khi được 5 hoặc 6 chấm.</p>`,
     hoi:{q:'Rút một thẻ từ 1 đến 12. Có mấy kết quả làm cho “số chia hết cho 5” xảy ra?',o:['1','3','5','2'],d:3,g:'Số 5 và số 10.'}},
  ],
  nhoNhanh:[['Kết quả có thể','Mọi khả năng, không sót'],['Chắc chắn','Mọi kết quả đều đúng'],['Không thể','Không kết quả nào đúng'],['Tung 2 lần','SS; SN; NS; NN']],
  dang:[
    {t:'Liệt kê, đếm kết quả',ids:['k6-42-out','m6l-42-out','m6g-42-set','m6g-42-spin','t6x-42-fav','t6g-42-cards','t6m-42-spin'],
     nhan:'Hỏi tập hợp kết quả có thể, số kết quả làm cho sự kiện xảy ra.',
     cach:['Viết hết các kết quả có thể theo thứ tự.','Giữ lại kết quả thoả mãn.','Có chữ “không” thì đếm phần ngược lại rồi lấy tổng trừ đi.'],
     vd:{de:'Hộp có 20 thẻ từ 1 đến 20. Có bao nhiêu kết quả làm cho “số trên thẻ không chia hết cho 6” xảy ra?',giai:['Số chia hết cho 6: 6; 12; 18, có 3 số.','$20 - 3 = 17$ kết quả.']},
     sai:'Tính số 0 là một thẻ trong hộp.'},
    {t:'Sự kiện chắc chắn, không thể, có thể',ids:['k6x-42-event','ds6-42-event','ds6g-42-occur','ds6l-42-event'],
     nhan:'Hỏi sự kiện nào chắc chắn, không thể; với kết quả cho trước, sự kiện nào xảy ra.',
     cach:['Kiểm tra sự kiện với từng kết quả có thể.','Đúng hết: chắc chắn. Sai hết: không thể. Còn lại: có thể.'],
     vd:{de:'Rút một thẻ trong 9 thẻ ghi 1 đến 9. Xét sự kiện “số trên thẻ có một chữ số” và “số trên thẻ lớn hơn 9”.',giai:['Mọi số từ 1 đến 9 đều có một chữ số: chắc chắn xảy ra.','Không số nào lớn hơn 9: không thể xảy ra.']},
     sai:'Cho sự kiện rất dễ xảy ra là chắc chắn.'},
    {t:'Tính điểm trò chơi',ids:['t6g-42-game'],
     nhan:'Thắng được cộng điểm, thua bị trừ điểm.',
     cach:['Đếm số lần thắng, số lần thua.','Điểm = số lần thắng · điểm cộng − số lần thua · điểm trừ.','Kết quả có thể âm.'],
     vd:{de:'Gieo xúc xắc 6 lần được 2; 5; 5; 1; 6; 3. Ra 5 chấm được cộng 10 điểm, ngược lại trừ 4 điểm. Tính điểm.',giai:['2 lần ra 5 chấm, 4 lần không.','$2*10 - 4*4 = 20 - 16 = 4$ (điểm).']},
     sai:'Quên trừ điểm các lần không trúng.'},
  ],
  giai:{'k6-42-out':['*','=>'],'m6l-42-out':['*'],'m6g-42-set':['*','=>'],'m6g-42-spin':['*'],'t6x-42-fav':['*'],'t6g-42-cards':['*'],'t6m-42-spin':['*'],'k6x-42-event':['*','=>'],'t6g-42-game':['Mỗi lần trúng được cộng 10 điểm, mỗi lần không trúng bị trừ 5 điểm.','*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
