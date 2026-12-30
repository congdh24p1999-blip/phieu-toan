/* Bài học: Toán 6, Bài 26. Phép nhân và phép chia phân số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:26,ch:6,
  moTa:'Nhân, chia phân số, phân số nghịch đảo, tính hợp lí, tìm x; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Nhân, chia được hai phân số.','Tìm được phân số nghịch đảo.','Tìm được $x$ trong phép nhân, chia phân số.'],
  lyThuyet:[
    {t:'Phép nhân phân số',
     h:`<p>Nhân tử với tử, mẫu với mẫu: $[a|b]*[c|d] = [a*c|b*d]$. Nên <b>rút gọn trước khi nhân</b>.</p>
        <p>$[-3|4]*[8|15] = [-3*8|4*15] = [-2|5]$.</p><p>Số nguyên coi như phân số mẫu 1: $20*[1|4] = [20|4] = 5$.</p>`,
     saiHay:'Quy đồng mẫu trước khi nhân. Chỉ cộng, trừ mới cần cùng mẫu.',
     hoi:{q:'$[-2|3]*[9|4]$ bằng',o:['$[-3|2]$','$[3|2]$','$[-18|7]$','$[-8|27]$'],d:0,g:'$[-18|12] = [-3|2]$.'}},
    {t:'Phân số nghịch đảo và phép chia',
     h:`<p>Hai phân số có tích bằng 1 là hai <b>phân số nghịch đảo</b> của nhau. Nghịch đảo của $[-13|11]$ là $[-11|13]$.</p>
        <p>Muốn chia cho một phân số, <b>nhân với nghịch đảo của số chia</b>: $[1|8] : [5|6] = [1|8]*[6|5] = [3|20]$.</p>`,
     saiHay:'Đảo ngược số bị chia. Chỉ đảo <b>số chia</b> (phân số đứng sau). Nghịch đảo giữ nguyên dấu, khác với số đối.',
     hoi:{q:'$[4|7] : [2|7]$ bằng',o:['$[8|49]$','2','$[1|2]$','$[2|7]$'],d:1,g:'$[4|7]*[7|2] = 2$.'}},
    {t:'Tính chất phân phối',
     h:`<p>$[5|9]*[7|13] + [5|9]*[6|13] = [5|9]*([7|13] + [6|13]) = [5|9]*1 = [5|9]$.</p>`,
     hoi:{q:'$[3|8]*[2|5] + [3|8]*[3|5]$ bằng',o:['$[5|8]$','1','$[9|40]$','$[3|8]$'],d:3,g:'$[3|8]*([2|5] + [3|5]) = [3|8]*1$.'}},
  ],
  nhoNhanh:[['Nhân','Tử nhân tử, mẫu nhân mẫu'],['Chia','Nhân với nghịch đảo số chia'],['Nghịch đảo','Tích bằng 1, giữ dấu'],['Số đối','Tổng bằng 0, đổi dấu']],
  dang:[
    {t:'Nhân, chia, nghịch đảo, số đối',ids:['k6-26-mul','m6r-26-inv','k6-23-inv','ds6-26-calc'],
     nhan:'Tính tích, thương của hai phân số; hỏi nghịch đảo hoặc số đối.',
     cach:['Phép chia thì đổi thành nhân với nghịch đảo.','Xác định dấu của kết quả.','Rút gọn chéo rồi nhân.'],
     vd:{de:'Tính $[-14|15] : [7|10]$.',giai:['$= [-14|15]*[10|7]$','$= [-14*10|15*7] = [-4|3]$.']},
     sai:'Nhầm số nghịch đảo với số đối.'},
    {t:'Tính giá trị, tìm $x$',ids:['k6-26-x','t6-25-calc','t6-26-x','ds6-26-x'],
     nhan:'Phân số nhân với $x$, có thể cộng thêm một phân số.',
     cach:['Chuyển số hạng tự do trước.','$x$ bằng tích chia cho thừa số đã biết.','Thay lại để thử.'],
     vd:{de:'Tìm $x$, biết $[2|3]*x - [1|2] = [5|6]$.',giai:['$[2|3]*x = [5|6] + [1|2] = [8|6] = [4|3]$.','$x = [4|3] : [2|3] = [4|3]*[3|2] = 2$.']},
     sai:'Lấy $[4|3]*[2|3]$ ở bước cuối.'},
    {t:'Bài toán quãng đường',ids:['t6r-26-speed'],
     nhan:'Biết vận tốc và thời gian là phân số của giờ.',
     cach:['Quãng đường = vận tốc · thời gian.','Nhân số nguyên với phân số.'],
     vd:{de:'Ô tô chạy 60 km/h trong $[3|4]$ giờ. Tính quãng đường.',giai:['$60*[3|4] = 45$ (km).']},
     sai:'Lấy vận tốc chia cho thời gian.'},
  ],
  giai:{'k6-26-mul':['*'],'m6r-26-inv':['Đổi chỗ tử và mẫu, giữ nguyên dấu.','*'],'k6-23-inv':[['^Phân số nghịch đảo',['Hai phân số nghịch đảo của nhau có tích bằng 1: đổi chỗ tử và mẫu.','*']],['',['Hai số đối nhau có tổng bằng 0, chỉ khác nhau dấu.','*']]],'k6-26-x':['*'],'t6-25-calc':['Thực hiện phép tính với phân số, rồi lấy tử chia cho mẫu.','*'],'t6-26-x':['*'],'t6r-26-speed':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
