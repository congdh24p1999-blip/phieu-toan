/* Bài học: Toán 8, Bài 20. Phân tích số liệu thống kê dựa vào biểu đồ. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{cot}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:20,ch:5,
  moTa:'Đọc biểu đồ cho đúng: gốc trục đứng, khoảng chia trục ngang; tính mức tăng, tỉ lệ tăng, gộp hai nhóm; có câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra biểu đồ dễ gây hiểu lầm.','Rút được nhận xét đúng từ biểu đồ.','Tính được mức tăng, tỉ lệ tăng và tỉ lệ khi gộp nhóm.'],
  lyThuyet:[
    {t:'Xem gốc của trục đứng',
     h:`<p>Hai biểu đồ sau vẽ cùng một dữ liệu: tỉ lệ học sinh khá, giỏi hai năm là 81% và 82%.</p>${cot('Trục đứng bắt đầu từ 80',['Năm trước','Năm nay'],[81,82],{min:80,max:82.5,buoc:1,dung:'Gốc trục là 80 (%)'})}${cot('Trục đứng bắt đầu từ 0',['Năm trước','Năm nay'],[81,82],{max:100,buoc:20,dung:'Gốc trục là 0 (%)'})}
        <p>Ở hình đầu, cột sau cao gấp đôi cột trước dù số liệu chỉ hơn 1%. <b>Khi gốc trục đứng khác 0, tỉ lệ chiều cao các cột không bằng tỉ lệ số liệu.</b></p>`,
     saiHay:'So chiều cao cột bằng mắt mà không đọc số trên trục.',
     hoi:{q:'Biểu đồ cột có trục đứng bắt đầu từ 50. Cột A cao gấp đôi cột B. Khẳng định nào đúng?',o:['Số liệu của A gấp đôi của B','Số liệu của A lớn hơn của B','Số liệu của A bằng của B','Không so sánh được A và B'],d:1,g:'Cột cao hơn vẫn ứng với số lớn hơn, nhưng không thể nói gấp đôi vì trục không bắt đầu từ 0.'}},
    {t:'Xem khoảng chia của trục ngang',
     h:`<p>Trong biểu đồ đoạn thẳng, nếu các mốc thời gian <b>không cách đều nhau</b> (ví dụ 2010, 2015, 2016, 2020) mà vẫn vẽ cách đều thì độ dốc không phản ánh đúng tốc độ tăng, giảm.</p>
        <p>Trước khi kết luận “tăng nhanh”, hãy chia mức tăng cho số năm.</p>`,
     hoi:{q:'Từ 2010 đến 2015 tăng 50, từ 2015 đến 2016 tăng 20. Trung bình mỗi năm, giai đoạn nào tăng nhanh hơn?',o:['2010 đến 2015','2015 đến 2016','Bằng nhau','Không xác định được'],d:1,g:'50 : 5 = 10 mỗi năm, còn giai đoạn sau 20 mỗi năm.'}},
    {t:'Mức tăng và tỉ lệ tăng',
     h:`<p>Mức tăng = số sau − số trước. <b>Tỉ lệ tăng</b> = mức tăng : số trước · 100%.</p>
        <p>Ví dụ từ 40 lên 50: mức tăng 10, tỉ lệ tăng 10 : 40 = 25%. Từ 100 lên 115: mức tăng 15 nhưng tỉ lệ tăng chỉ 15%.</p>`,
     saiHay:'Chia cho số sau: 10 : 50 = 20%.',
     hoi:{q:'Số khách từ 200 lên 250. Tỉ lệ tăng là',o:['20%','50%','25%','125%'],d:2,g:'50 : 200 = 25%.'}},
    {t:'Gộp hai nhóm',
     h:`<p>Tỉ lệ khi gộp <b>không</b> phải trung bình cộng hai tỉ lệ, trừ khi hai nhóm có số người bằng nhau. Hãy đưa về số người rồi cộng.</p>
        <p>Ví dụ lớp A 40 bạn, 50% thích Toán; lớp B 10 bạn, 100% thích Toán. Gộp lại: (20 + 10) : 50 = 60%, không phải 75%.</p>`,
     hoi:{q:'Nhóm 1 có 30 người, 20% chọn A. Nhóm 2 có 10 người, 60% chọn A. Gộp lại, tỉ lệ chọn A là',o:['40%','30%','80%','35%'],d:1,g:'Số người chọn A: 6 + 6 = 12, tổng 40 người: 12 : 40 = 30%.'}},
  ],
  nhoNhanh:[['Trước khi so cột','Xem gốc trục đứng có là 0 không'],['Trước khi so độ dốc','Xem các mốc có cách đều không'],['Tỉ lệ tăng','Mức tăng : số trước · 100%'],['Gộp nhóm','Cộng số người, không cộng tỉ lệ']],
  dang:[
    {t:'Đọc và so sánh số liệu',ids:['c5-bar','tln-c5-bar','ds-data','tln-c5-line'],
     nhan:'Cho biểu đồ cột hoặc đoạn thẳng, hỏi tổng, hiệu, nhiều nhất, ít nhất.',
     cach:['Đọc số ghi trên cột, không ước lượng bằng mắt.','Ghi ra nháp thành bảng rồi tính.'],
     vd:{de:'Biểu đồ dưới đây cho biết số học sinh giỏi. Lớp nhiều nhất hơn lớp ít nhất bao nhiêu bạn?',hinh:cot('Số học sinh giỏi của bốn lớp',['8A','8B','8C','8D'],[18,12,25,20],{max:30,buoc:5,dung:'Số học sinh'}),giai:['Nhiều nhất: 8C với 25 bạn. Ít nhất: 8B với 12 bạn.','Hơn 25 − 12 = 13 bạn.']},
     sai:'Đọc nhầm nhãn của cột bên cạnh.'},
    {t:'Tỉ lệ phần trăm, tỉ lệ tăng',ids:['c5-pie','tln-c5-pie','k8n2-20-pie','tln-c5-percent','t8n2-20-grow','ds-pie','ds8nc-20-data','ds8n2-20-table'],
     nhan:'Có biểu đồ quạt, hoặc hỏi tăng bao nhiêu phần trăm.',
     cach:['Biểu đồ quạt: số lượng = tổng · tỉ lệ.','Tỉ lệ tăng: chia cho số của kì trước.','So sánh nhiều năm: tính từng năm rồi mới chọn.'],
     vd:{de:'Doanh thu ba năm: 80, 100, 120 (triệu đồng). Năm nào có tỉ lệ tăng cao hơn?',giai:['Năm thứ hai: 20 : 80 = 25%.','Năm thứ ba: 20 : 100 = 20%.','Năm thứ hai có tỉ lệ tăng cao hơn, dù mức tăng bằng nhau.']},
     sai:'So mức tăng thay cho tỉ lệ tăng.'},
    {t:'Gộp hai nhóm',ids:['t8n2-20-mix'],
     nhan:'Cho tỉ lệ ở hai nhóm và tỉ lệ khi gộp, hỏi số người.',
     cach:['Gọi số người chưa biết là $x$.','Số người của từng nhóm cộng lại bằng tỉ lệ gộp nhân tổng số người.','Giải tìm $x$.'],
     vd:{de:'Lớp A có 30 bạn, 20% biết bơi. Ở lớp B tỉ lệ này là 50%. Gộp hai lớp thì 35% biết bơi. Lớp B có bao nhiêu bạn?',giai:['Gọi số bạn lớp B là $x$: $0,2*30 + 0,5x = 0,35(30 + x)$.','$6 + 0,5x = 10,5 + 0,35x$.','$0,15x = 4,5$ nên $x = 30$.']},
     sai:'Lấy trung bình cộng hai tỉ lệ khi hai lớp khác sĩ số.'},
  ],
  giai:{
    'c5-bar':['Đọc số ghi trên từng cột rồi cộng.','*'],'tln-c5-bar':['Tìm cột cao nhất và cột thấp nhất rồi lấy hiệu.','*'],'tln-c5-line':['*'],'c5-pie':['*'],'tln-c5-pie':['*'],'k8n2-20-pie':['*'],'tln-c5-percent':['Lấy số học sinh của nhóm chia cho tổng số học sinh.','*'],'t8n2-20-grow':['Tỉ lệ tăng = (số năm sau − số năm trước) : số năm trước.','*'],'t8n2-20-mix':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
