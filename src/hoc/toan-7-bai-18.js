/* Bài học: Toán 7, Bài 18. Biểu đồ hình quạt tròn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{quat,bang}=require('./hinh.js');
const Q=quat('Phương tiện đến trường của học sinh: xe đạp 50%, đi bộ 25%, xe buýt 15%, khác 10%',[['Xe đạp',50],['Đi bộ',25],['Xe buýt',15],['Khác',10]]);
module.exports=bai({
  mon:'toan',lop:7,bai:18,ch:5,
  moTa:'Đọc biểu đồ hình quạt tròn, tính số lượng từ tỉ lệ phần trăm và ngược lại, vẽ biểu đồ; câu tự luyện chấm máy.',
  mucTieu:['Đọc được thông tin từ biểu đồ hình quạt tròn.','Đổi qua lại giữa tỉ lệ phần trăm và số lượng.','Tìm được tổng số khi biết một phần.'],
  lyThuyet:[
    {t:'Biểu đồ hình quạt tròn',
     h:`<p>Biểu đồ hình quạt tròn dùng để <b>so sánh các phần trong toàn bộ dữ liệu</b>. Cả hình tròn là 100%, mỗi hình quạt là tỉ lệ của một phần.</p>${Q}
        <p>Đọc từ hình: đi xe đạp nhiều nhất (50%, đúng nửa hình tròn), đi bộ chiếm 25% (một phần tư).</p>`,
     saiHay:'Coi số phần trăm là số học sinh. 25% không phải là 25 bạn, trừ khi tổng đúng bằng 100 bạn.',
     hoi:{q:'Biểu đồ có ba phần đã biết 40%, 35%, 10%. Phần còn lại là',o:['25%','15%','5%','85%'],d:1,g:'$100% - 40% - 35% - 10% = 15%$.'}},
    {t:'Từ phần trăm ra số lượng và ngược lại',
     h:`${bang(['Biết','Tính'],[['Tổng $N$ và tỉ lệ $p%$','Số lượng = $N*p%$'],['Số lượng $n$ và tổng $N$','Tỉ lệ = $[n|N]*100%$'],['Số lượng $n$ và tỉ lệ $p%$','Tổng = $n : p%$']])}
        <p>Khảo sát 120 bạn theo biểu đồ trên: đi bộ có $120*25% = 30$ (bạn).</p>`,
     saiHay:'Tìm tổng mà lại nhân: 30 bạn ứng với 25% thì tổng là $30 : 0,25 = 120$, không phải $30*0,25$.',
     hoi:{q:'18 bạn ứng với 15%. Tổng số bạn là',o:['120','270','2,7','108'],d:0,g:'$18 : 15% = 18*100 : 15 = 120$.'}},
    {t:'Vẽ biểu đồ hình quạt tròn',
     h:`<ol><li>Tính tỉ lệ phần trăm của từng phần, kiểm tra tổng bằng 100%.</li><li>Đổi ra góc: cả hình tròn 360° ứng với 100%, nên <b>1% ứng với 3,6°</b>.</li><li>Dùng thước đo góc chia hình tròn, tô màu và ghi chú giải.</li></ol>`,
     hoi:{q:'Phần chiếm 25% được vẽ bằng hình quạt có góc',o:['25°','45°','90°','100°'],d:2,g:'$25*3,6° = 90°$.'}},
  ],
  nhoNhanh:[['Cả hình tròn','100%, ứng với 360°'],['Số lượng','Tổng nhân tỉ lệ'],['Tổng','Số lượng chia tỉ lệ'],['Chênh lệch','Lấy hiệu tỉ lệ rồi nhân tổng']],
  dang:[
    {t:'Đọc biểu đồ',ids:['m7h-18-miss','m7h-18-most','m7m-18-pct','ds7h-18-read','ds7m-18-read'],
     nhan:'Hỏi phần nhiều nhất, ít nhất, hoặc tỉ lệ bị che.',
     cach:['So các số phần trăm (hoặc độ lớn hình quạt).','Tỉ lệ còn thiếu: lấy 100% trừ các phần đã biết.'],
     vd:{de:'Theo biểu đồ ở phần lý thuyết, bao nhiêu phần trăm học sinh <b>không</b> đi xe đạp?',giai:['Xe đạp chiếm 50%.','Không đi xe đạp: $100% - 50% = 50%$.']},
     sai:'Đọc nhầm chú giải màu.'},
    {t:'Tính số lượng, chênh lệch, tỉ số',ids:['m7-5-pie','m7m-18-diff','t7-5-pie','t7h-18-diff','t7h-18-ratio'],
     nhan:'Biết tổng số, hỏi số lượng một phần hoặc hơn kém bao nhiêu.',
     cach:['Số lượng = tổng · tỉ lệ.','Hỏi hơn kém: trừ hai tỉ lệ trước rồi mới nhân tổng.','Hỏi gấp mấy lần: chia hai tỉ lệ, không cần tổng.'],
     vd:{de:'Khảo sát 80 bạn: Bóng đá 45%, Cầu lông 30%. Bóng đá hơn Cầu lông bao nhiêu bạn?',giai:['Hiệu tỉ lệ: $45% - 30% = 15%$.','$80*15% = 12$ (bạn).']},
     sai:'Trả lời 15 bạn.'},
    {t:'Tìm tổng số',ids:['t7-5-total','t7h-18-total','t7-5-diff'],
     nhan:'Biết số lượng của một phần (hoặc chênh lệch hai phần) và tỉ lệ, hỏi tổng.',
     cach:['Xác định số bạn đã cho ứng với bao nhiêu phần trăm.','Lấy số bạn chia cho tỉ lệ đó.','Thử lại bằng cách nhân ngược.'],
     vd:{de:'Số bạn chọn Văn nghệ (40%) nhiều hơn chọn Cờ vua (15%) là 50 bạn. Có bao nhiêu bạn được khảo sát?',giai:['50 bạn ứng với $40% - 15% = 25%$.','Tổng: $50 : 25% = 200$ (bạn).']},
     sai:'Chia 50 cho 40%.'},
  ],
  giai:{'m7h-18-miss':['*'],'m7h-18-most':['*'],'m7m-18-pct':['*'],'m7-5-pie':['Số học sinh = tổng số nhân với tỉ lệ phần trăm.','*'],'m7m-18-diff':['Đọc tỉ lệ của hai phần rồi lấy hiệu.','*'],'t7-5-pie':['Tính số bạn của từng phần rồi trừ.','*'],'t7h-18-diff':['Tính số bạn của từng phần rồi trừ.','*'],'t7h-18-ratio':['Tổng số học sinh như nhau nên chỉ cần chia hai tỉ lệ.','*'],'t7-5-total':['*'],'t7h-18-total':['*'],'t7-5-diff':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
