/* Bài học: Toán 6, Bài 41. Biểu đồ cột kép. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{cotKep}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:41,ch:9,
  moTa:'Đọc và vẽ biểu đồ cột kép, so sánh hai bộ dữ liệu cùng loại; có hình vẽ và câu tự luyện chấm ngay.',
  mucTieu:['Đọc được biểu đồ cột kép.','So sánh được hai bộ dữ liệu cùng loại.','Biết cách vẽ biểu đồ cột kép.'],
  lyThuyet:[
    {t:'Biểu đồ cột kép',
     h:`${cotKep('Biểu đồ cột kép số học sinh giỏi Toán và Ngữ văn của bốn lớp',['6A','6B','6C','6D'],[[12,15,9,14],[10,8,13,14]],['Toán','Ngữ văn'],{max:20,buoc:5,dung:'Số học sinh'})}
        <p>Để so sánh <b>hai bộ dữ liệu cùng loại</b>, ghép hai biểu đồ cột vào một. Mỗi nhóm có hai cột cạnh nhau, <b>màu khác nhau</b>, có chú thích từng màu.</p>`,
     hoi:{q:'Lớp nào có số học sinh giỏi hai môn bằng nhau?',o:['6A','6B','6C','6D'],d:3,g:'Lớp 6D: cả hai cột đều là 14.'}},
    {t:'Đọc biểu đồ cột kép',
     h:`<p>Xem <b>chú thích màu trước</b>, rồi chọn cách so sánh:</p><ul><li>Trong một nhóm: so hai cột cạnh nhau (6B: Toán 15, Ngữ văn 8, chênh lệch 7).</li><li>Giữa các nhóm: chỉ so các cột <b>cùng màu</b> (giỏi Toán nhiều nhất là 6B).</li></ul>`,
     saiHay:'Tìm lớp nhiều học sinh giỏi Toán nhất mà lại nhìn cột cao nhất trong cả biểu đồ, không phân biệt màu.',
     hoi:{q:'Theo biểu đồ trên, chênh lệch hai môn lớn nhất ở lớp',o:['6A','6B','6C','6D'],d:1,g:'6A: 2; 6B: 7; 6C: 4; 6D: 0.'}},
    {t:'Vẽ biểu đồ cột kép',
     h:`<p>Làm như biểu đồ cột, thêm hai việc: hai cột của một nhóm vẽ sát nhau, và tô hai màu theo đúng thứ tự ở mọi nhóm, có chú thích.</p>`,
     hoi:{q:'Nên dùng biểu đồ cột kép khi',o:['chỉ có một bộ số liệu','so sánh số nam và số nữ của từng lớp','muốn biết tên các bạn trong lớp','dữ liệu không phải là số'],d:1,g:'Đó là hai bộ dữ liệu cùng loại theo từng lớp.'}},
  ],
  nhoNhanh:[['Đọc trước','Chú thích màu'],['Trong nhóm','So hai cột cạnh nhau'],['Giữa các nhóm','So cột cùng màu'],['Tổng một nhóm','Cộng hai cột']],
  dang:[
    {t:'Đọc, so sánh trong từng nhóm',ids:['k6-41-dbar','k6x-41-cmp','m6g-41-month','m6g-41-gap','m6m-41-tot','t6m-41-more','ds6g-41-grade','ds6m-41-read'],
     nhan:'Hỏi nhóm nào nam nhiều hơn nữ, chênh lệch lớn nhất, tổng một nhóm.',
     cach:['Đọc chú thích để biết màu nào là gì.','Ghi từng cặp số ra nháp.','Tính hiệu hoặc tổng của từng cặp rồi so sánh.'],
     vd:{de:'Số nam, nữ: 6A có 20 và 18; 6B có 17 và 21; 6C có 19 và 19. Lớp nào nữ nhiều hơn nam?',giai:['6A: $18 < 20$; 6B: $21 > 17$; 6C: bằng nhau.','Chỉ có lớp 6B.']},
     sai:'Tính cả nhóm bằng nhau vào “nhiều hơn”.'},
    {t:'Tính tổng, hiệu của hai bộ dữ liệu',ids:['t6-41-dbar','t6x-41-diff','t6g-41-sum','t6g-41-miss','ds6-41-dbar'],
     nhan:'Hỏi cả bốn ngày lớp này hơn lớp kia bao nhiêu; tìm số liệu bị mất.',
     cach:['Cộng riêng từng màu.','Lấy hiệu hai tổng, ít hơn thì kết quả âm.','Số liệu bị mất: lấy tổng trừ các số đã biết.'],
     vd:{de:'Ba ngày, lớp 6A góp 12; 15; 9 quyển, lớp 6B góp 10; 18; 14 quyển. 6A góp nhiều hơn 6B bao nhiêu quyển (ít hơn thì ghi số âm)?',giai:['6A: $12 + 15 + 9 = 36$; 6B: $10 + 18 + 14 = 42$.','$36 - 42 = -6$, tức là ít hơn 6 quyển.']},
     sai:'Lấy số lớn trừ số nhỏ mà không để ý đề hỏi ai hơn ai.'},
  ],
  giai:{'k6-41-dbar':[['bốn lớp',['Chỉ đọc các cột cùng loại ở cả bốn lớp rồi cộng.','*']],['',['Đọc hai cột của lớp đó rồi cộng.','*']]],'k6x-41-cmp':['*'],'m6g-41-month':[['nhiều quạt trần nhất',['Chỉ so các cột quạt trần với nhau.','*']],['',['Chỉ so các cột quạt cây với nhau.','*']]],'m6g-41-gap':['*'],'m6m-41-tot':['*'],'t6m-41-more':['*'],'t6-41-dbar':['Cộng riêng số liệu của từng lớp rồi lấy hiệu.','*'],'t6x-41-diff':['*'],'t6g-41-sum':['*'],'t6g-41-miss':[['bạn nữ .mỗi',['Tổng số bạn nữ trừ số bạn nữ ở các môn đã biết.','*']],['',['Tổng số bạn nam trừ số bạn nam ở các môn đã biết.','*']]]},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
