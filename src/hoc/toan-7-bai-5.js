/* Bài học: Toán 7, Bài 5. Làm quen với số thập phân vô hạn tuần hoàn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:5,ch:2,
  moTa:'Số thập phân hữu hạn, vô hạn tuần hoàn, chu kì, làm tròn theo độ chính xác cho trước; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Phân biệt số thập phân hữu hạn với số thập phân vô hạn tuần hoàn, chỉ được chu kì.','Biết trước một phân số có viết được thành số thập phân hữu hạn không.','Làm tròn đúng theo hàng hoặc theo độ chính xác.'],
  lyThuyet:[
    {t:'Số thập phân vô hạn tuần hoàn',
     h:`<p>Chia 5 cho 18 được $0,2777…$, chữ số 7 lặp lại mãi. Ta viết gọn $0,2(7)$; số trong ngoặc là <b>chu kì</b>.</p>
        <ul><li>$[4|5] = 0,8$: số thập phân <b>hữu hạn</b>.</li><li>$[7|22] = 0,31818… = 0,3(18)$: <b>vô hạn tuần hoàn</b>, chu kì 18.</li></ul>
        <p>Mọi số hữu tỉ đều viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.</p>`,
     saiHay:'Đặt ngoặc sai chỗ. $0,3181818…$ là $0,3(18)$, không phải $0,(318)$.',
     hoi:{q:'$1,4545…$ viết gọn là',o:['$1,(4)5$','$1,(45)$','$1,4(5)$','$1,(454)$'],d:1,g:'Nhóm 45 lặp lại ngay sau dấu phẩy nên chu kì là 45.'}},
    {t:'Phân số nào cho số thập phân hữu hạn',
     h:`<ol><li>Rút gọn phân số về <b>tối giản</b>, mẫu dương.</li><li>Phân tích mẫu ra thừa số nguyên tố.</li></ol>
        <p>Mẫu chỉ có thừa số <b>2 và 5</b> thì được số thập phân hữu hạn. Mẫu có thừa số nguyên tố khác 2 và 5 thì được số thập phân vô hạn tuần hoàn.</p>
        <p>Ví dụ $20 = 2^2*5$ nên $[7|20] = 0,35$ hữu hạn; $12 = 2^2*3$ nên $[5|12] = 0,41(6)$ vô hạn tuần hoàn.</p>`,
     saiHay:'Quên rút gọn. $[6|15]$ có mẫu $15 = 3*5$ nhưng $[6|15] = [2|5] = 0,4$ là số thập phân hữu hạn.',
     hoi:{q:'Phân số nào viết được thành số thập phân hữu hạn?',o:['$[1|6]$','$[5|9]$','$[9|24]$','$[2|11]$'],d:2,g:'$[9|24] = [3|8]$, mẫu $8 = 2^3$ nên viết được: 0,375.'}},
    {t:'Làm tròn theo độ chính xác',
     h:`<p>Làm tròn đến một hàng: nhìn chữ số <b>ngay sau</b> hàng đó. Từ 5 trở lên thì tăng 1, nhỏ hơn 5 thì giữ nguyên.</p>
        <p>Độ chính xác bằng <b>một nửa đơn vị</b> của hàng làm tròn:</p>
        ${bang(['Làm tròn đến','Độ chính xác'],[['hàng trăm','50'],['hàng chục','5'],['hàng đơn vị','0,5'],['hàng phần mười','0,05'],['hàng phần trăm','0,005']])}
        <p>Đề cho độ chính xác 0,05 thì làm tròn đến hàng phần mười.</p>`,
     saiHay:'Độ chính xác 0,05 mà làm tròn đến hàng phần trăm vì thấy hai chữ số sau dấu phẩy.',
     hoi:{q:'Làm tròn 3,14159 với độ chính xác 0,005 được',o:['3,1','3,142','3,14','3,15'],d:2,g:'0,005 ứng với hàng phần trăm; chữ số tiếp theo là 1 nên giữ nguyên: 3,14.'}},
  ],
  nhoNhanh:[['Chu kì','Nhóm chữ số lặp lại, viết trong ngoặc'],['Hữu hạn','Tối giản rồi, mẫu chỉ có 2 và 5'],['Độ chính xác','Nửa đơn vị hàng làm tròn'],['Làm tròn','Nhìn chữ số ngay sau: từ 5 thì tăng 1']],
  dang:[
    {t:'Viết phân số thành số thập phân, tìm chu kì',ids:['m7-2-repeat','m7h-5-write','m7h-5-period','t7x-5-digit','t7h-5-digit'],
     nhan:'Yêu cầu viết gọn bằng chu kì, hoặc hỏi chữ số thứ bao nhiêu sau dấu phẩy.',
     cach:['Đặt tính chia đến khi số dư lặp lại.','Nhóm chữ số lặp là chu kì.','Hỏi chữ số thứ $k$: bỏ phần không lặp, rồi chia cho số chữ số của chu kì, xem số dư.'],
     vd:{de:'Tìm chữ số thập phân thứ 20 của $[2|7] = 0,(285714)$.',giai:['Chu kì có 6 chữ số: 2, 8, 5, 7, 1, 4.','$20 = 6*3 + 2$, dư 2.','Chữ số thứ 20 là chữ số thứ 2 của chu kì, tức là 8.']},
     sai:'Số dư bằng 0 thì lấy chữ số đầu chu kì. Phải lấy chữ số <b>cuối</b> chu kì.'},
    {t:'Hữu hạn hay vô hạn tuần hoàn, so sánh',ids:['m7h-5-fin','m7h-5-cmp','ds7h-5-dec','ds7r-5-dec'],
     nhan:'Hỏi phân số nào viết được thành số thập phân hữu hạn; so $0,(4)$ với $0,4$.',
     cach:['Rút gọn, phân tích mẫu.','Khi so sánh, viết rõ thêm vài chữ số sau dấu phẩy.'],
     vd:{de:'So sánh $0,(36)$ và $0,363$.',giai:['$0,(36) = 0,363636…$','So từng hàng: ba chữ số đầu giống nhau, chữ số thứ tư là 6 so với 0.','$0,(36) > 0,363$.']},
     sai:'Coi $0,(36) = 0,36$.'},
    {t:'Làm tròn',ids:['m7-2-round','t7-2-prec','t7h-5-round','ds7-round'],
     nhan:'Đề cho hàng làm tròn hoặc cho độ chính xác.',
     cach:['Cho độ chính xác thì gấp đôi lên để ra hàng làm tròn: 0,05 → 0,1.','Nhìn chữ số ngay sau hàng đó.','Số vô hạn tuần hoàn thì viết rõ vài chữ số rồi làm tròn.'],
     vd:{de:'Làm tròn 12 591,27 với độ chính xác 50.',giai:['Độ chính xác 50 ứng với hàng trăm.','Chữ số ngay sau hàng trăm là 9, lớn hơn 5 nên tăng 1.','12 591,27 ≈ 12 600.']},
     sai:'Làm tròn nhiều lần liên tiếp: 2,447 thành 2,45 rồi 2,5. Làm tròn đến hàng phần mười một lần ra 2,4.'},
  ],
  giai:{
    'm7-2-repeat':['*'],'m7h-5-write':['*'],'m7h-5-period':['*'],'t7x-5-digit':['*'],'t7h-5-digit':['*'],
    'm7h-5-fin':['*','Rút gọn rồi phân tích mẫu của từng phân số.','=>'],'m7h-5-cmp':['*','=>'],'m7-2-round':['*'],'t7-2-prec':['*'],'t7h-5-round':['Viết rõ chu kì ra vài chữ số rồi làm tròn.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
