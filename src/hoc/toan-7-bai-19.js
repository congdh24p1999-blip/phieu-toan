/* Bài học: Toán 7, Bài 19. Biểu đồ đoạn thẳng. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{cot,bang}=require('./hinh.js');
const N=cot('Nhiệt độ trung bình các tháng: tháng 1 là 16, tháng 2 là 18, tháng 3 là 21, tháng 4 là 26, tháng 5 là 29, tháng 6 là 28 độ C',['T1','T2','T3','T4','T5','T6'],[16,18,21,26,29,28],{duong:true,max:30,buoc:5,dung:'°C',truc:'Tháng'});
module.exports=bai({
  mon:'toan',lop:7,bai:19,ch:5,
  moTa:'Đọc và vẽ biểu đồ đoạn thẳng, nhận ra xu thế tăng giảm, chọn loại biểu đồ phù hợp; có ví dụ và câu tự luyện chấm máy.',
  mucTieu:['Đọc được giá trị, xu thế tăng giảm trên biểu đồ đoạn thẳng.','Tính được mức tăng, giảm và phần trăm tăng.','Vẽ được biểu đồ đoạn thẳng, chọn đúng loại biểu đồ.'],
  lyThuyet:[
    {t:'Biểu đồ đoạn thẳng cho biết gì',
     h:`<p>Biểu đồ đoạn thẳng thường dùng để biểu diễn <b>sự thay đổi của một đại lượng theo thời gian</b>.</p>${N}
        <ul><li>Trục ngang: thời gian. Trục đứng: đại lượng đang xét.</li><li>Mỗi điểm là giá trị tại một thời điểm, các điểm liên tiếp nối bằng đoạn thẳng.</li></ul>
        <p>Đường đi <b>lên</b> là tăng, đi <b>xuống</b> là giảm, đoạn càng <b>dốc</b> thì thay đổi càng nhiều.</p>`,
     saiHay:'Thấy điểm cao nhất rồi nói “tăng nhiều nhất” ở đó. Tăng nhiều nhất là đoạn <b>dốc lên nhất</b>: trong hình là từ T3 đến T4 (+5), không phải T5.',
     hoi:{q:'Trong biểu đồ trên, khoảng thời gian nào nhiệt độ giảm?',o:['T1 đến T2','T3 đến T4','T4 đến T5','T5 đến T6'],d:3,g:'Từ 29 xuống 28, đường đi xuống.'}},
    {t:'Tính mức thay đổi',
     h:`<ul><li>Mức thay đổi = giá trị sau − giá trị trước.</li><li>Phần trăm tăng so với <b>trước</b> = (sau − trước) : trước · 100%.</li></ul>
        <p>Từ 40 lên 50 tăng $[50 - 40|40]*100% = 25%$.</p>`,
     saiHay:'Chia cho giá trị sau: $10 : 50 = 20%$. Phải chia cho giá trị được so sánh, đứng sau chữ “so với”.',
     hoi:{q:'Số khách từ 200 tăng lên 260. Tăng bao nhiêu phần trăm?',o:['60%','23%','30%','130%'],d:2,g:'$(260 - 200) : 200 = 0,3 = 30%$.'}},
    {t:'Vẽ biểu đồ, chọn loại biểu đồ',
     h:`<ol><li>Vẽ hai trục, chọn đơn vị để điểm cao nhất vừa khung.</li><li>Đánh dấu từng điểm theo bảng số liệu.</li><li>Nối các điểm liên tiếp, ghi tiêu đề và đơn vị.</li></ol>
        ${bang(['Muốn thấy','Dùng biểu đồ'],[['thay đổi theo thời gian','đoạn thẳng'],['tỉ lệ các phần','hình quạt tròn'],['so sánh số lượng','cột, cột kép']])}`,
     hoi:{q:'Để biểu diễn chiều cao của một cây đậu đo mỗi ngày, nên dùng',o:['biểu đồ hình quạt tròn','biểu đồ đoạn thẳng','biểu đồ tranh','bảng dữ liệu ban đầu'],d:1,g:'Đại lượng thay đổi theo thời gian.'}},
  ],
  nhoNhanh:[['Đường đi lên','Tăng'],['Đường đi xuống','Giảm'],['Đoạn dốc nhất','Thay đổi nhiều nhất'],['Phần trăm tăng','(Sau − trước) : trước']],
  dang:[
    {t:'Đọc giá trị lớn nhất, nhỏ nhất, tổng',ids:['m7-5-line','m7h-19-min','t7h-19-diff','t7h-19-sum','ds7h-19-read','ds7-line'],
     nhan:'Hỏi thời điểm cao nhất, thấp nhất, hiệu hai giá trị hoặc tổng.',
     cach:['Đọc số ghi tại từng điểm, viết ra nháp.','Tìm điểm cao nhất, thấp nhất.','Tính hiệu, tổng theo yêu cầu, nhớ đơn vị.'],
     vd:{de:'Theo biểu đồ ở phần lý thuyết, nhiệt độ cao nhất hơn thấp nhất bao nhiêu độ?',giai:['Cao nhất: 29 °C (T5). Thấp nhất: 16 °C (T1).','$29 - 16 = 13$ (°C).']},
     sai:'Trả lời giá trị trong khi đề hỏi thời điểm.'},
    {t:'Tăng, giảm nhiều nhất',ids:['m7x-19-rise','m7h-19-rise','t7-5-trend','t7h-19-down'],
     nhan:'Hỏi khoảng thời gian tăng nhiều nhất, số lần giảm.',
     cach:['Tính hiệu của từng cặp thời điểm liên tiếp.','Dấu + là tăng, dấu − là giảm.','So sánh các hiệu.'],
     vd:{de:'Số khách 5 ngày: 30; 45; 40; 62; 58. Ngày nào tăng nhiều nhất so với ngày trước?',giai:['Các hiệu: +15; −5; +22; −4.','Tăng nhiều nhất là +22, ở ngày thứ tư.']},
     sai:'Chọn ngày có số khách lớn nhất mà không tính hiệu.'},
    {t:'Phần trăm thay đổi, chọn loại biểu đồ',ids:['m7h-19-pct','m7-5-choose','m7h-18-fit'],
     nhan:'Hỏi tăng bao nhiêu phần trăm so với thời điểm trước, hoặc nên dùng loại biểu đồ nào.',
     cach:['Phần trăm tăng: lấy hiệu chia cho giá trị <b>được so sánh</b>.','Theo thời gian thì chọn đoạn thẳng, theo tỉ lệ thì chọn hình quạt tròn.'],
     vd:{de:'Tuần 1 cho mượn 50 quyển sách, tuần 2 cho mượn 65 quyển. Tuần 2 tăng bao nhiêu phần trăm so với tuần 1?',giai:['Tăng $65 - 50 = 15$ (quyển).','$15 : 50 = 0,3 = 30%$.']},
     sai:'Chia 15 cho 65.'},
  ],
  giai:{'m7-5-line':['Đọc số ghi tại từng điểm của đường gấp khúc.','*'],'m7h-19-min':['*'],'t7h-19-diff':['*'],'t7h-19-sum':['Đọc từng số liệu rồi cộng.','*'],'m7x-19-rise':['*'],'m7h-19-rise':['*'],'t7-5-trend':['*'],'t7h-19-down':['*'],'m7h-19-pct':['Phần trăm tăng = (sau − trước) : trước.','*'],'m7-5-choose':['*'],'m7h-18-fit':['*','=>']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
