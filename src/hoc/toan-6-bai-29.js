/* Bài học: Toán 6, Bài 29. Tính toán với số thập phân. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:29,ch:7,
  moTa:'Cộng, trừ, nhân, chia số thập phân có dấu, tính hợp lí, bài toán mua bán và nhiệt độ; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Tính đúng dấu khi cộng, trừ, nhân, chia số thập phân.','Đặt đúng dấu phẩy trong kết quả.','Giải được bài toán mua bán, nhiệt độ, trung bình cộng.'],
  lyThuyet:[
    {t:'Cộng, trừ số thập phân',
     h:`<p>Quy tắc dấu giống số nguyên:</p><ul><li>Cùng âm: cộng hai số không dấu, đặt dấu “−”. $(-2,5) + (-0,25) = -(2,5 + 0,25) = -2,75$.</li><li>Khác dấu: lấy số lớn trừ số nhỏ, dấu theo số có phần không dấu lớn hơn. $(-1,4) + 2,1 = 2,1 - 1,4 = 0,7$.</li><li>Trừ là cộng với số đối: $3,2 - 5,7 = -(5,7 - 3,2) = -2,5$.</li></ul>
        <p>Khi đặt tính, viết <b>dấu phẩy thẳng cột</b>.</p>`,
     hoi:{q:'$-4,6 + 1,8$ bằng',o:['$-6,4$','2,8','$-2,8$','6,4'],d:2,g:'$4,6 - 1,8 = 2,8$, lấy dấu của $-4,6$.'}},
    {t:'Nhân số thập phân',
     h:`<p>Nhân như số tự nhiên, rồi tách phần thập phân: <b>số chữ số thập phân của tích bằng tổng</b> số chữ số thập phân của hai thừa số.</p>
        <p>$2,72*(-3,25)$: $272*325 = 88 400$, tách 4 chữ số được 8,84; khác dấu nên kết quả $-8,84$.</p>`,
     hoi:{q:'$(-0,3)*(-0,2)$ bằng',o:['0,6','0,06','$-0,06$','$-0,6$'],d:1,g:'$3*2 = 6$, tách hai chữ số thập phân; cùng dấu nên dương.'}},
    {t:'Chia số thập phân',
     h:`<p>Chuyển dấu phẩy của cả hai số sang phải cùng số chữ số để <b>số chia thành số nguyên</b>.</p><p>$5,24 : 1,31 = 524 : 131 = 4$; $(-4,625) : 1,25 = -(462,5 : 125) = -3,7$.</p>`,
     saiHay:'Chỉ bỏ dấu phẩy của số chia mà quên chuyển ở số bị chia.',
     hoi:{q:'$7,2 : (-0,9)$ bằng',o:['$-0,8$','8','$-8$','$-80$'],d:2,g:'$72 : 9 = 8$, khác dấu nên $-8$.'}},
    {t:'Tính hợp lí',
     h:`<p>Các tính chất giao hoán, kết hợp, phân phối vẫn đúng: $2,5*(4,1 - 3 - 2,5 + 1,4) = 2,5*(5,5 - 5,5) = 0$.</p>`,
     hoi:{q:'$6,3*7,8 + 6,3*2,2$ bằng',o:['63','630','6,3','49,14'],d:0,g:'$6,3*(7,8 + 2,2) = 6,3*10 = 63$.'}},
  ],
  nhoNhanh:[['Dấu','Như số nguyên'],['Cộng, trừ','Dấu phẩy thẳng cột'],['Nhân','Đếm tổng số chữ số thập phân'],['Chia','Đưa số chia về số nguyên']],
  dang:[
    {t:'Thực hiện phép tính',ids:['k6-29-calc','k6-29-div','m6g-29-mul','m6g-29-add','m6m-29-mul','t6-29-calc','ds6-29-calc','ds6g-29-ops'],
     nhan:'Tính tổng, hiệu, tích, thương, biểu thức có hai phép tính.',
     cach:['Nhân, chia trước; cộng, trừ sau.','Xác định dấu của kết quả.','Tính với số không dấu rồi đặt dấu phẩy.'],
     vd:{de:'Tính $-3,5 + (-1,2)*5$.',giai:['Nhân trước: $(-1,2)*5 = -6$.','$-3,5 + (-6) = -9,5$.']},
     sai:'Cộng $-3,5 + (-1,2)$ trước rồi mới nhân với 5.'},
    {t:'Mua bán, nhiệt độ, trung bình cộng',ids:['t6x-29-shop','t6l-29-shop','t6g-29-temp','t6g-29-avg'],
     nhan:'Tính tiền phải trả, tiền thừa; chênh lệch nhiệt độ; điểm trung bình.',
     cach:['Mua bán: cộng tiền từng loại, rồi lấy tiền đưa trừ đi.','Chênh lệch: số lớn trừ số nhỏ, chú ý số âm.','Trung bình cộng: tổng chia cho số số hạng.'],
     vd:{de:'Mua 4 quyển vở giá 12,5 nghìn đồng và 2 bút giá 7,2 nghìn đồng, đưa 100 nghìn đồng. Được trả lại bao nhiêu?',giai:['Tiền mua: $4*12,5 + 2*7,2 = 50 + 14,4 = 64,4$ (nghìn đồng).','Trả lại: $100 - 64,4 = 35,6$ (nghìn đồng).']},
     sai:'Nhiệt độ tăng từ $-4,5$ lên 7,9 mà tính $7,9 - 4,5$.'},
  ],
  giai:{'k6-29-div':['Nếu số chia là số thập phân thì chuyển dấu phẩy ở cả hai số để số chia thành số nguyên.','*'],'m6g-29-mul':['*','=>'],'m6m-29-mul':['*'],'t6-29-calc':['Nhân trước, cộng sau.','*'],'t6x-29-shop':['*'],'t6l-29-shop':['*'],'t6g-29-temp':['Lấy nhiệt độ cao trừ nhiệt độ thấp.','*'],'t6g-29-avg':['Lấy tổng điểm chia cho số bạn.','*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
