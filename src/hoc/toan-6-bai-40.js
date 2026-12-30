/* Bài học: Toán 6, Bài 40. Biểu đồ cột. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{cot}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:40,ch:9,
  moTa:'Đọc, vẽ biểu đồ cột, so sánh và tính tổng số liệu trên biểu đồ; có hình vẽ và câu tự luyện chấm ngay.',
  mucTieu:['Đọc được số liệu trên biểu đồ cột.','Biết các bước vẽ biểu đồ cột.','Rút ra được nhận xét từ biểu đồ.'],
  lyThuyet:[
    {t:'Đọc biểu đồ cột',
     h:`${cot('Biểu đồ cột số sách bốn tổ quyên góp',['Tổ 1','Tổ 2','Tổ 3','Tổ 4'],[15,20,10,25],{max:30,buoc:5,dung:'Số quyển'})}
        <p>Mỗi cột ứng với một loại. <b>Chiều cao</b> của cột cho biết số lượng. Cột cao nhất là số lượng lớn nhất. Số ghi trên đầu cột (nếu có) cho kết quả đúng nhất.</p>`,
     hoi:{q:'Theo biểu đồ, tổ 4 góp nhiều hơn tổ 3 bao nhiêu quyển?',o:['10','15','25','35'],d:1,g:'$25 - 10 = 15$.'}},
    {t:'Vẽ biểu đồ cột',
     h:`<ol><li>Vẽ hai trục vuông góc: trục ngang ghi các loại, trục đứng ghi số lượng với các vạch <b>cách đều</b>.</li><li>Vẽ các cột <b>rộng bằng nhau, cách đều nhau</b>, cao đúng bằng số liệu.</li><li>Ghi tên biểu đồ, tên trục, số liệu trên đầu cột.</li></ol>`,
     saiHay:'Chọn khoảng chia không đều trên trục đứng (0; 10; 15; 40), làm người đọc so sánh sai.',
     hoi:{q:'Số liệu lớn nhất là 48. Khoảng chia nào hợp lí cho trục đứng?',o:['Mỗi vạch 1','Mỗi vạch 100','Mỗi vạch 10','Các vạch tuỳ ý'],d:2,g:'Vạch 10 cho khoảng 5 vạch, vừa đủ dễ đọc.'}},
    {t:'Nhận xét từ biểu đồ',
     h:`<p>Các ý thường hỏi: lớn nhất, nhỏ nhất, chênh lệch, tổng, loại nào nhiều hơn một mức cho trước. Cột có chiều cao 0 nghĩa là số lượng bằng 0, không phải thiếu số liệu.</p>`,
     hoi:{q:'Theo biểu đồ ở trên, bốn tổ góp được tất cả',o:['60 quyển','65 quyển','75 quyển','70 quyển'],d:3,g:'$15 + 20 + 10 + 25 = 70$.'}},
  ],
  nhoNhanh:[['Chiều cao cột','Số lượng'],['Chênh lệch','Lấy hiệu hai cột'],['Tổng','Cộng tất cả các cột'],['Vẽ','Vạch chia cách đều']],
  dang:[
    {t:'Đọc và so sánh các cột',ids:['k6-40-bar','k6x-40-read','m6g-40-zero','m6g-40-tally','m6m-40-diff','t6g-40-more','ds6-40-bar','ds6g-40-study'],
     nhan:'Hỏi số lượng của một loại, loại này nhiều hơn loại kia bao nhiêu.',
     cach:['Đọc tên biểu đồ và đơn vị.','Tìm đúng cột, đọc số trên đầu cột.','So sánh thì lấy số lớn trừ số nhỏ.'],
     vd:{de:'Số xe bán được: tháng 1 là 18, tháng 2 là 25, tháng 3 là 13. Tháng bán nhiều nhất hơn tháng bán ít nhất bao nhiêu xe?',giai:['Nhiều nhất 25 (tháng 2), ít nhất 13 (tháng 3).','$25 - 13 = 12$ (xe).']},
     sai:'Đọc nhầm cột bên cạnh.'},
    {t:'Tính tổng, tìm cột còn thiếu',ids:['t6-40-bar','t6x-40-sum','t6g-40-week','t6g-40-miss'],
     nhan:'Hỏi tổng các cột, tổng hai ngày cuối tuần, chiều cao cột chưa vẽ.',
     cach:['Ghi số liệu từng cột ra nháp rồi cộng.','Cột còn thiếu: tổng đã cho trừ tổng các cột đã có.'],
     vd:{de:'Cả tuần đọc 200 trang, sáu ngày đầu đọc 30; 25; 40; 20; 35; 15 trang. Chủ nhật đọc bao nhiêu trang?',giai:['Sáu ngày đầu: $30 + 25 + 40 + 20 + 35 + 15 = 165$.','Chủ nhật: $200 - 165 = 35$ (trang).']},
     sai:'Bỏ sót một cột khi cộng.'},
  ],
  giai:{'k6-40-bar':[['bao nhiêu đơn vị',['Đọc hai cột rồi lấy số lớn trừ số nhỏ.','*']],['',['So chiều cao các cột với nhau.','*']]],'k6x-40-read':['*'],'m6g-40-zero':['*'],'m6g-40-tally':['*'],'m6m-40-diff':['*'],'t6g-40-more':['*'],'t6-40-bar':['Cộng số liệu của tất cả các cột.','*'],'t6x-40-sum':['Cộng số liệu của tất cả các cột.','*'],'t6g-40-week':[['cuối tuần',['Đọc cột Thứ Bảy và cột Chủ nhật rồi cộng.','*']],['',['Đọc năm cột từ Thứ Hai đến Thứ Sáu rồi cộng.','*']]],'t6g-40-miss':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
