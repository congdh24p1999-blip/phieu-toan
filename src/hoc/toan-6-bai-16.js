/* Bài học: Toán 6, Bài 16. Phép nhân số nguyên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:16,ch:3,
  moTa:'Quy tắc nhân hai số nguyên, dấu của một tích, tính chất phép nhân, tìm số chưa biết; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Nhân đúng hai số nguyên cùng dấu, khác dấu.','Biết dấu của tích nhiều số.','Tính nhanh nhờ tính chất phân phối.'],
  lyThuyet:[
    {t:'Nhân hai số nguyên',
     h:`<p>Nhân phần số tự nhiên với nhau, rồi đặt dấu:</p><ul><li><b>Khác dấu</b>: kết quả âm. $(-7)*5 = -35$.</li><li><b>Cùng dấu</b>: kết quả dương. $(-7)*(-5) = 35$.</li><li>Nhân với 0 được 0.</li></ul>
        ${bang(['·','$+$','$-$'],[['$+$','$+$','$-$'],['$-$','$-$','$+$']])}`,
     saiHay:'$(-7)*(-5) = -35$ do quen với phép cộng hai số âm.',
     hoi:{q:'$(-12)*4$ bằng',o:['48','$-48$','$-8$','$-16$'],d:1,g:'Khác dấu nên tích âm: $-(12*4) = -48$.'}},
    {t:'Dấu của tích nhiều số',
     h:`<p>Tích không có thừa số 0:</p><ul><li>Số thừa số âm là số <b>chẵn</b> thì tích dương.</li><li>Số thừa số âm là số <b>lẻ</b> thì tích âm.</li></ul>
        <p>$(-1)*(-2)*(-3) = -6$; $(-1)^4 = 1$; $(-1)^5 = -1$.</p>`,
     hoi:{q:'Tích $(-2)*3*(-5)*(-1)$ mang dấu gì?',o:['Dương','Bằng 0','Âm','Không biết được'],d:2,g:'Có 3 thừa số âm, là số lẻ.'}},
    {t:'Tính chất và tính nhanh',
     h:`<p>Phép nhân số nguyên có tính giao hoán, kết hợp, phân phối đối với phép cộng.</p>
        <p>$5*985 + 5*(-707) = 5*(985 - 707) = 5*278 = 1 390$.</p><p>$a*b = 0$ thì $a = 0$ hoặc $b = 0$.</p>`,
     hoi:{q:'$(-25)*17*4$ bằng',o:['1 700','$-1 700$','$-170$','$-425$'],d:1,g:'$(-25)*4 = -100$, rồi nhân 17 được $-1 700$.'}},
  ],
  nhoNhanh:[['Cùng dấu','Tích dương'],['Khác dấu','Tích âm'],['Nhiều thừa số','Đếm số thừa số âm: chẵn dương, lẻ âm'],['Tính nhanh','Đặt thừa số chung']],
  dang:[
    {t:'Dấu của tích',ids:['k6-16-sign','m6f-16-count','m6m-16-sign','ds6-16-sign','ds6f-16-mn'],
     nhan:'Hỏi tích mang dấu gì mà không cần tính.',
     cach:['Có thừa số 0 thì tích bằng 0.','Đếm số thừa số âm.','Chẵn thì dương, lẻ thì âm.'],
     vd:{de:'Không tính, cho biết dấu của $(-4)^7$ và $(-3)*(-8)*2$.',giai:['$(-4)^7$ có 7 thừa số âm, là số lẻ: tích âm.','$(-3)*(-8)*2$ có 2 thừa số âm, là số chẵn: tích dương.']},
     sai:'Đếm tổng số thừa số thay vì chỉ đếm thừa số âm.'},
    {t:'Tính giá trị, tính nhanh',ids:['k6-16-mul','m6f-16-quick','t6-16-calc','t6n4-16-alt','ds6-15-expr'],
     nhan:'Tích nhiều số nguyên, hai tích có thừa số chung, dãy cộng trừ xen kẽ.',
     cach:['Xác định dấu trước, nhân phần số sau.','Có thừa số chung thì đặt ra ngoài.','Nhân trước, cộng trừ sau.'],
     vd:{de:'Tính $(-37)*64 + (-37)*36$.',giai:['$= (-37)*(64 + 36)$','$= (-37)*100 = -3 700$.']},
     sai:'$-18 - 7 = -11$. Hai số cùng âm thì cộng phần số: $-25$.'},
    {t:'Tìm $x$, bài toán tính điểm',ids:['t6m-16-x','t6f-16-dart'],
     nhan:'Tìm thừa số chưa biết; trò chơi có điểm cộng, điểm trừ.',
     cach:['Thừa số chưa biết bằng tích chia cho thừa số đã biết, rồi thử lại dấu.','Tính điểm: số lần nhân với điểm mỗi lần, cộng tất cả.'],
     vd:{de:'Trả lời đúng được 5 điểm, sai bị trừ 2 điểm. Nam đúng 6 câu, sai 4 câu. Nam được mấy điểm?',giai:['$6*5 + 4*(-2) = 30 - 8 = 22$ (điểm).']},
     sai:'Cộng cả điểm của câu sai.'},
  ],
  giai:{'k6-16-sign':['*','=>'],'m6f-16-count':['*'],'m6m-16-sign':['*','=>'],'k6-16-mul':['*'],'m6f-16-quick':['Đặt thừa số chung ra ngoài ngoặc.','*'],'t6-16-calc':['Nhân trước, cộng trừ sau.','*'],'t6n4-16-alt':['*'],'t6m-16-x':['*','Thử lại: nhân thương vừa tìm với thừa số đã biết phải được tích đã cho.'],'t6f-16-dart':['Lấy số lần ném trúng nhân với điểm của mỗi vòng rồi cộng lại.','*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
