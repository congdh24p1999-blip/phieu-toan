/* Bài học: Toán 6, Bài 37. Số đo góc. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang,hai,dg}=require('./hinh.js');
const g=(ten,d,t)=>phang(ten,{O:[0,0],x:[1.7,0],y:dg(d,1.7),a:[-1.7,1.7],b:[1.7,1.7]},{noi:['Ox','Oy'],tia:['x','y'],...(d===90?{vuong:['xOy']}:d<180?{goc:[['xOy',t,18]]}:{}),an:['a','b'],lech:{O:[0,15],x:[0,15],y:d===180?[0,15]:[0,-14]},w:175});
module.exports=bai({
  mon:'toan',lop:6,bai:37,ch:8,sim:'dongho',
  moTa:'Số đo góc, cách dùng thước đo góc, góc nhọn, vuông, tù, bẹt, góc giữa hai kim đồng hồ; có mô phỏng và câu tự luyện chấm ngay.',
  mucTieu:['Đo được góc bằng thước đo góc.','Phân loại được góc nhọn, vuông, tù, bẹt.','Tính được góc giữa hai kim đồng hồ.'],
  lyThuyet:[
    {t:'Đo góc',
     h:`<ol><li>Đặt <b>tâm thước trùng đỉnh</b> của góc.</li><li>Xoay thước để một cạnh đi qua <b>vạch 0°</b>.</li><li>Cạnh kia đi qua vạch nào thì đó là số đo góc.</li></ol>
        <p>Mỗi góc có một số đo, không vượt quá 180°. Góc bẹt có số đo 180°. Viết ∠$xOy$ = 50°.</p>`,
     saiHay:'Đọc nhầm vòng số trên thước: góc rõ ràng nhọn mà đọc 130°. Hãy đọc theo vòng số có vạch 0° ở cạnh thứ nhất.',
     hoi:{q:'Một góc nhọn nằm đúng vạch có hai số 40 và 140. Số đo là',o:['140°','40°','180°','100°'],d:1,g:'Góc nhọn nhỏ hơn 90° nên chọn 40°.'}},
    {t:'Các góc đặc biệt',
     h:`${hai(g('Góc nhọn',50,'50°'),g('Góc vuông',90))}${hai(g('Góc tù',130,'130°'),g('Góc bẹt',180))}
        <ul><li><b>Góc nhọn</b>: lớn hơn 0° và nhỏ hơn 90°.</li><li><b>Góc vuông</b>: 90°.</li><li><b>Góc tù</b>: lớn hơn 90° và nhỏ hơn 180°.</li><li><b>Góc bẹt</b>: 180°.</li></ul><p>So sánh hai góc là so sánh số đo của chúng.</p>`,
     hoi:{q:'Góc 91° là góc',o:['nhọn','vuông','tù','bẹt'],d:2,g:'Lớn hơn 90° và nhỏ hơn 180°.'}},
    {t:'Góc giữa hai kim đồng hồ',
     h:`<ul><li>Hai số liền nhau trên mặt đồng hồ cách nhau 30° ($360° : 12$).</li><li>Mỗi phút kim phút quay 6°.</li><li>Mỗi phút kim giờ quay 0,5°, 30 phút quay 15°.</li></ul>
        <p>Lúc 4 giờ 30 phút: kim phút ở số 6 (180°), kim giờ ở giữa số 4 và số 5 ($4*30° + 15° = 135°$). Góc giữa hai kim: $180° - 135° = 45°$.</p>`,
     hoi:{q:'Lúc 3 giờ đúng, góc giữa hai kim là',o:['góc nhọn','góc vuông','góc tù','góc bẹt'],d:1,g:'$3*30° = 90°$.'}},
  ],
  nhoNhanh:[['Nhọn, vuông, tù, bẹt','< 90°; 90°; 90° đến 180°; 180°'],['Mỗi khoảng số','30°'],['Kim phút','6° một phút'],['Kim giờ','15° mỗi nửa giờ']],
  dang:[
    {t:'Đọc số đo, phân loại, so sánh góc',ids:['k6-36-type','k6-37-read','m6g-37-order','m6g-37-cmp','t6g-37-count','ds6-37-angle','ds6g-37-meas','ds6m-37-kind'],
     nhan:'Cho số đo hỏi loại góc, đếm góc nhọn, góc tù, sắp xếp các góc.',
     cach:['So với hai mốc 90° và 180°.','Bằng đúng 90° là vuông, bằng 180° là bẹt.','So sánh góc như so sánh số.'],
     vd:{de:'Trong các góc 89°, 90°, 100°, 179°, 180°, có mấy góc tù?',giai:['Góc tù lớn hơn 90° và nhỏ hơn 180°: 100°, 179°.','Có 2 góc tù.']},
     sai:'Đếm cả góc 90° và 180° vào góc tù.'},
    {t:'Góc giữa hai kim đồng hồ',ids:['k6-37-clock','m6g-37-clockt','t6-37-clock','t6m-37-min'],
     nhan:'Cho giờ, hỏi góc giữa hai kim; hỏi kim phút quay bao nhiêu độ.',
     cach:['Giờ đúng: đếm số khoảng giữa hai kim, nhân 30°.','Giờ rưỡi: tính riêng vị trí từng kim kể từ số 12.','Kết quả lớn hơn 180° thì lấy 360° trừ đi.'],
     vd:{de:'Tính góc giữa hai kim lúc 9 giờ 30 phút.',giai:['Kim phút ở số 6: 180°.','Kim giờ: $9*30° + 15° = 285°$.','Góc: $285° - 180° = 105°$.']},
     sai:'Coi kim giờ vẫn chỉ đúng số 9, ra 90°.'},
  ],
  giai:{'k6-36-type':['*'],'k6-37-read':['*'],'m6g-37-order':['So sánh số đo của các góc.','*','=>'],'m6g-37-cmp':['*'],'k6-37-clock':['*'],'m6g-37-clockt':['*'],'t6-37-clock':['*'],'t6m-37-min':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
