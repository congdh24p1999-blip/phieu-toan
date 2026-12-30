/* Bài học: Toán 6, Bài 30. Làm tròn và ước lượng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:30,ch:7,
  moTa:'Quy tắc làm tròn số thập phân dương đến một hàng, ước lượng kết quả phép tính; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Làm tròn được số đến một hàng cho trước.','Ước lượng được kết quả để kiểm tra phép tính.'],
  lyThuyet:[
    {t:'Quy tắc làm tròn',
     h:`<p>Làm tròn số thập phân dương đến một hàng nào đó (gọi là hàng làm tròn):</p>
        <ol><li>Nhìn chữ số <b>ngay bên phải</b> hàng làm tròn.</li><li>Nhỏ hơn 5: giữ nguyên chữ số hàng làm tròn. Từ 5 trở lên: tăng thêm 1.</li><li>Các chữ số bên phải: bỏ đi nếu ở phần thập phân, thay bằng 0 nếu ở phần số nguyên.</li></ol>
        <p>$24,037$ đến hàng phần mười là 24,0; $2 657$ đến hàng trăm là 2 700.</p>`,
     saiHay:'Bỏ bớt chữ số ở phần nguyên: 2 657 đến hàng trăm thành 27. Phải giữ các số 0: 2 700.',
     hoi:{q:'Làm tròn 85,163 đến hàng phần trăm được',o:['85,16','85,17','85,2','100'],d:0,g:'Chữ số bên phải hàng phần trăm là 3, nhỏ hơn 5.'}},
    {t:'Hàng phần mười khác hàng chục',
     h:`<p>Trong số 473,592:</p><ul><li>Hàng chục là 7, làm tròn được 470.</li><li>Hàng đơn vị là 3, làm tròn được 474.</li><li>Hàng phần mười là 5, làm tròn được 473,6.</li><li>Hàng phần trăm là 9, làm tròn được 473,59.</li></ul>`,
     hoi:{q:'Làm tròn 6 482,7 đến hàng chục được',o:['6 482','6 483','6 480','6 500'],d:2,g:'Chữ số hàng đơn vị là 2, nhỏ hơn 5.'}},
    {t:'Ước lượng',
     h:`<p>Làm tròn từng số rồi tính nhẩm để biết kết quả <b>khoảng bao nhiêu</b>.</p><p>$20,9*5,1 ≈ 21*5 = 105$. Nếu máy tính cho 1 065,9 thì chắc chắn đã bấm sai dấu phẩy.</p>`,
     hoi:{q:'$39,8*9,97$ vào khoảng',o:['40','4 000','49','400'],d:3,g:'$40*10 = 400$.'}},
  ],
  nhoNhanh:[['Nhìn','Chữ số ngay bên phải'],['Dưới 5','Giữ nguyên'],['Từ 5 trở lên','Cộng thêm 1'],['Phần nguyên','Thay bằng số 0, không bỏ']],
  dang:[
    {t:'Làm tròn đến một hàng',ids:['k6-30-round','m6g-30-dec','m6g-30-int','t6-30-est','t6m-30-ten','ds6-30-round','ds6g-30-pop'],
     nhan:'Yêu cầu làm tròn đến hàng nghìn, chục, phần mười, phần trăm…',
     cach:['Gạch chân chữ số ở hàng làm tròn.','Nhìn đúng một chữ số ngay bên phải.','Gặp 9 cộng 1 thì viết 0 và nhớ 1 sang trái.'],
     vd:{de:'Làm tròn 12,596 đến hàng phần trăm và 348 712 đến hàng nghìn.',giai:['12,5<u>9</u>6: bên phải là 6 nên 9 tăng thêm 1, được 12,60 = 12,6.','34<u>8</u> 712: bên phải là 7 nên được 349 000.']},
     sai:'Làm tròn dồn nhiều lần: 2,446 thành 2,45 rồi thành 2,5. Đến hàng phần mười phải là 2,4.'},
    {t:'Ước lượng kết quả',ids:['k6-30-est','m6g-30-est','t6m-30-est'],
     nhan:'“Làm tròn … rồi ước lượng tích, tổng”.',
     cach:['Làm tròn từng số đến hàng đề yêu cầu.','Tính với các số đã làm tròn.'],
     vd:{de:'Ước lượng tổng $287 + 512 + 94$ bằng cách làm tròn đến hàng chục.',giai:['$287 ≈ 290$; $512 ≈ 510$; $94 ≈ 90$.','Tổng ≈ $290 + 510 + 90 = 890$.']},
     sai:'Tính đúng trước rồi mới làm tròn kết quả.'},
    {t:'Chia rồi làm tròn',ids:['t6g-30-div'],
     nhan:'Phép chia không hết, yêu cầu làm tròn kết quả.',
     cach:['Chia đến <b>dư một chữ số</b> so với hàng làm tròn.','Nhìn chữ số cuối đó để làm tròn.'],
     vd:{de:'Tính $4,7 : 6$, làm tròn đến hàng phần trăm.',giai:['$4,7 : 6 = 0,783…$','Chữ số hàng phần nghìn là 3, nhỏ hơn 5: kết quả ≈ 0,78.']},
     sai:'Dừng ở hai chữ số thập phân mà không xem chữ số thứ ba.'},
  ],
  giai:{'k6-30-round':['*'],'m6g-30-dec':['*'],'m6g-30-int':['*'],'t6-30-est':['Nhìn chữ số ngay bên phải hàng làm tròn: nhỏ hơn 5 thì giữ nguyên, từ 5 trở lên thì cộng thêm 1.','*'],'t6m-30-ten':['*'],'k6-30-est':['*'],'m6g-30-est':['*'],'t6m-30-est':['*'],'t6g-30-div':['*']},
  bo:['ds6m-30-pi'],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
