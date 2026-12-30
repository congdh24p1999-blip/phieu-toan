/* Bài học: Toán 6, Bài 5. Phép nhân và phép chia số tự nhiên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:5,ch:1,
  moTa:'Tính chất của phép nhân, phép chia hết và phép chia có dư, bài toán chia nhóm, xếp xe; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Dùng được tính chất phép nhân để tính nhanh.','Thực hiện được phép chia có dư và viết đúng $a = b*q + r$.','Giải được bài toán thực tế dùng phép chia có dư.'],
  lyThuyet:[
    {t:'Phép nhân và tính chất',
     h:`<ul><li>Giao hoán: $a*b = b*a$.</li><li>Kết hợp: $(a*b)*c = a*(b*c)$.</li><li>Phân phối với phép cộng: $a*(b + c) = a*b + a*c$.</li><li>$a*1 = a$; $a*0 = 0$.</li></ul>
        <p>Các tích nên thuộc: $2*5 = 10$; $4*25 = 100$; $8*125 = 1 000$.</p>`,
     hoi:{q:'$25*37*4$ bằng',o:['3 700','370','37 000','2 500'],d:0,g:'$(25*4)*37 = 100*37 = 3 700$.'}},
    {t:'Dùng tính chất phân phối',
     h:`<p>Hai chiều đều dùng được:</p><ul><li>Tách ra: $24*102 = 24*100 + 24*2 = 2 448$.</li><li>Gộp lại: $37*64 + 37*36 = 37*(64 + 36) = 3 700$.</li></ul>`,
     saiHay:'$24*102 = 24*100 + 2 = 2 402$. Phải nhân 24 với <b>cả hai</b> số hạng.',
     hoi:{q:'$18*73 + 18*27$ bằng',o:['1 818','1 800','18 000','1 908'],d:1,g:'$18*(73 + 27) = 18*100 = 1 800$.'}},
    {t:'Phép chia hết và phép chia có dư',
     h:`<p>Chia $a$ cho $b$ ($b ≠ 0$) được <b>thương</b> $q$ và <b>số dư</b> $r$:</p><p>$a = b*q + r$ với $0 ≤ r < b$.</p>
        <p>$r = 0$ là phép chia hết, $r ≠ 0$ là phép chia có dư. Ví dụ: $47 = 9*5 + 2$, thương là 5, số dư là 2.</p>`,
     saiHay:'Để số dư lớn hơn hoặc bằng số chia. $47 = 9*4 + 11$ là đẳng thức đúng nhưng 11 không phải số dư.',
     hoi:{q:'Chia 100 cho 12 được số dư là',o:['8','4','16','3'],d:1,g:'$100 = 12*8 + 4$ và $4 < 12$.'}},
  ],
  nhoNhanh:[['Tính nhanh','2·5, 4·25, 8·125'],['Phân phối','Nhân vào cả hai số hạng'],['Chia có dư','$a = b*q + r$, $r < b$'],['Xếp hết số người','Có dư thì cộng thêm 1']],
  dang:[
    {t:'Tính nhanh',ids:['k6-4-quick','m6m-5-fast','t6-4-sum','k6nc-4-odd'],
     nhan:'Tích nhiều số, hai tích có thừa số chung, hoặc tổng dãy số cách đều.',
     cach:['Tích: tìm cặp số cho 10, 100, 1 000.','Có thừa số chung thì đặt ra ngoài.','Dãy cách đều: đếm số số hạng rồi dùng (đầu + cuối) · số số hạng : 2.'],
     vd:{de:'Tính $125*49*8$ và $56*83 + 56*17$.',giai:['$125*49*8 = (125*8)*49 = 49 000$.','$56*83 + 56*17 = 56*(83 + 17) = 5 600$.']},
     sai:'Nhóm $25*8 = 100$. Đúng là 200.'},
    {t:'Phép chia có dư',ids:['k6-5-div','t6l-5-rem','t6m-5-dividend','ds6-5-div'],
     nhan:'Hỏi thương, số dư, hoặc cho thương và số dư, hỏi số bị chia.',
     cach:['Đặt tính chia, viết lại dạng $a = b*q + r$.','Kiểm tra $r < b$.','Tìm số bị chia: nhân thương với số chia rồi cộng số dư.'],
     vd:{de:'Chia 758 cho 24, tìm thương và số dư.',giai:['$24*31 = 744$ và $24*32 = 768 > 758$ nên thương là 31.','Số dư: $758 - 744 = 14$ (nhỏ hơn 24).','$758 = 24*31 + 14$.']},
     sai:'Quên cộng số dư khi tìm số bị chia.'},
    {t:'Bài toán xếp xe, đóng thùng, mua hàng',ids:['k6-5-real','t6-5-real','ds6-4-real','ds6m-5-book'],
     nhan:'Hỏi “cần ít nhất bao nhiêu” xe, thùng; hoặc “mua được nhiều nhất bao nhiêu”.',
     cach:['Thực hiện phép chia có dư.','Phải chứa hết (xe, thùng, ngày đọc sách): có dư thì lấy thương cộng 1.','Mua nhiều nhất: chỉ lấy thương, bỏ phần dư.'],
     vd:{de:'Có 290 học sinh, mỗi xe chở nhiều nhất 45 bạn. Cần ít nhất mấy xe?',giai:['$290 = 45*6 + 20$.','6 xe chở được 270 bạn, còn 20 bạn.','Cần thêm 1 xe, tất cả 7 xe.']},
     sai:'Trả lời 6 xe, còn 20 bạn không có chỗ.'},
  ],
  giai:{'k6-4-quick':['Đổi chỗ, nhóm các số cho kết quả tròn trăm, tròn nghìn.','*'],'m6m-5-fast':['*'],'t6-4-sum':['*'],'k6nc-4-odd':['Các số lẻ liền nhau cách nhau 2 đơn vị.','*'],'k6-5-div':['*'],'t6l-5-rem':['*'],'t6m-5-dividend':['*'],'k6-5-real':['*'],'t6-5-real':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
