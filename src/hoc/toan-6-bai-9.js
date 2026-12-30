/* Bài học: Toán 6, Bài 9. Dấu hiệu chia hết. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:9,ch:2,
  moTa:'Dấu hiệu chia hết cho 2, 5, 9, 3; tìm chữ số thích hợp, lập số chia hết; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra số chia hết cho 2, 5, 3, 9 mà không cần chia.','Tìm được chữ số để số chia hết theo yêu cầu.','Dùng dấu hiệu chia hết trong bài toán thực tế.'],
  lyThuyet:[
    {t:'Dấu hiệu chia hết cho 2, cho 5',
     h:`<p>Chỉ cần nhìn <b>chữ số tận cùng</b>:</p><ul><li>Chia hết cho 2: tận cùng là 0; 2; 4; 6; 8.</li><li>Chia hết cho 5: tận cùng là 0 hoặc 5.</li><li>Chia hết cho <b>cả 2 và 5</b>: tận cùng là 0.</li></ul>`,
     hoi:{q:'Số nào chia hết cho 5 nhưng không chia hết cho 2?',o:['1 230','552','1 345','2 021'],d:2,g:'Tận cùng là 5 thì chia hết cho 5 và là số lẻ.'}},
    {t:'Dấu hiệu chia hết cho 9, cho 3',
     h:`<p>Xét <b>tổng các chữ số</b>:</p><ul><li>Tổng chia hết cho 9 thì số chia hết cho 9.</li><li>Tổng chia hết cho 3 thì số chia hết cho 3.</li></ul>
        <p>Số 4 572 có tổng $4 + 5 + 7 + 2 = 18$, chia hết cho cả 9 và 3. Số 123 có tổng 6, chia hết cho 3 nhưng không chia hết cho 9.</p>`,
     saiHay:'Nhìn chữ số tận cùng để xét chia hết cho 3. Số 13 tận cùng là 3 mà không chia hết cho 3.',
     hoi:{q:'Khẳng định nào đúng?',o:['Số chia hết cho 9 thì chia hết cho 3','Số chia hết cho 3 thì chia hết cho 9','Số tận cùng là 9 thì chia hết cho 9','Số chẵn thì không chia hết cho 3'],d:0,g:'9 chia hết cho 3 nên số chia hết cho 9 cũng chia hết cho 3. Chiều ngược lại sai: 6 chia hết cho 3 mà không chia hết cho 9.'}},
    {t:'Kết hợp nhiều dấu hiệu',
     h:`<ul><li>Chia hết cho cả 2, 5, 9: tận cùng là 0 và tổng các chữ số chia hết cho 9.</li><li>Chia hết cho cả 2 và 9: là số chẵn, tổng các chữ số chia hết cho 9. Khi đó số chia hết cho 18.</li></ul>
        <p>Khi tìm chữ số chưa biết, xét điều kiện về <b>chữ số tận cùng trước</b>, tổng các chữ số sau.</p>`,
     hoi:{q:'Thay * để số 41* chia hết cho cả 2 và 3.',o:['0','4','1','2'],d:1,g:'$4 + 1 + 4 = 9$ chia hết cho 3 và tận cùng 4 là số chẵn. Chữ số 1 cho tổng 6 nhưng 411 là số lẻ.'}},
  ],
  nhoNhanh:[['Cho 2','Tận cùng 0; 2; 4; 6; 8'],['Cho 5','Tận cùng 0; 5'],['Cho 9, cho 3','Tổng các chữ số'],['Cho cả 2 và 5','Tận cùng 0']],
  dang:[
    {t:'Nhận biết số chia hết',ids:['k6-9-sign','k6x-9-all','ds6-9-sign','ds6f-9-four','m6f-9-group','t6f-9-team'],
     nhan:'Cho một số, hỏi chia hết cho 2, 3, 5, 9 hay không; hoặc chia đều thành nhóm.',
     cach:['Nhìn chữ số tận cùng để xét 2 và 5.','Cộng các chữ số để xét 3 và 9.','Bài thực tế: chia đều được khi số chia hết; nếu không thì tìm số dư.'],
     vd:{de:'Số 2 475 chia hết cho những số nào trong các số 2; 3; 5; 9?',giai:['Tận cùng là 5: chia hết cho 5, không chia hết cho 2.','Tổng $2 + 4 + 7 + 5 = 18$: chia hết cho 9 và cho 3.','Chia hết cho 3; 5; 9.']},
     sai:'Kết luận chia hết cho 3 vì có chữ số 3 trong số.'},
    {t:'Tìm chữ số thích hợp',ids:['k6-9-digit','m6f-9-star','k6n5-9-pair'],
     nhan:'Có dấu * hoặc chữ $a$, $b$ thay cho chữ số.',
     cach:['Điều kiện chia hết cho 2, 5 thì xác định chữ số tận cùng trước.','Cộng các chữ số đã biết, tìm phần thiếu để được bội của 3 hoặc 9.','Liệt kê hết khả năng từ 0 đến 9; chữ số đầu khác 0.'],
     vd:{de:'Tìm chữ số $a$ để số có dạng 5$a$4 chia hết cho 9.',giai:['Tổng các chữ số: $5 + a + 4 = 9 + a$.','$9 + a$ chia hết cho 9 khi $a = 0$ hoặc $a = 9$.','Được hai số 504 và 594.']},
     sai:'Chỉ tìm được $a = 0$ mà bỏ sót $a = 9$.'},
    {t:'Đếm số, lập số thoả mãn',ids:['t6-9-count','t6r-9-not','t6f-9-make'],
     nhan:'Hỏi có bao nhiêu số trong một khoảng chia hết cho…; lập số từ các chữ số cho trước.',
     cach:['Chia hết cho cả 3 và 5 thì đếm bội của 15; cho cả 2 và 5 thì đếm bội của 10.','“Chia hết cho 2 nhưng không cho 5”: lấy số các số chẵn trừ số các số tận cùng 0.','Lập số: chọn chữ số tận cùng trước.'],
     vd:{de:'Từ 1 đến 100 có bao nhiêu số chia hết cho 2 nhưng không chia hết cho 5?',giai:['Số chẵn: $(100 - 2) : 2 + 1 = 50$ số.','Trong đó chia hết cho cả 2 và 5 (tận cùng 0): 10 số.','$50 - 10 = 40$ số.']},
     sai:'Lấy số các bội của 2 trừ số các bội của 5.'},
  ],
  giai:{'k6-9-sign':['*','=>'],'k6x-9-all':['*'],'m6f-9-group':['*','=>'],'t6f-9-team':['*'],'k6-9-digit':['*'],'m6f-9-star':['*'],'k6n5-9-pair':['*'],'t6-9-count':['*'],'t6r-9-not':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
