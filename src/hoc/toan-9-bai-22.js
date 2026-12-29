/* Bài học: Toán 9, Bài 22. Bảng tần số và biểu đồ tần số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,x,m,am}=require('./ki-hieu.js'),{bang,cot,hai}=require('./hinh.js');
const n=i('n');
module.exports={
  mon:'toan',lop:9,bai:22,ch:7,
  moTa:'Đếm tần số từ dãy số liệu, lập và đọc bảng tần số, đọc biểu đồ cột, biểu đồ đoạn thẳng, biểu đồ tranh.',
  mucTieu:['Đếm đúng tần số từ một dãy số liệu và lập được bảng tần số.','Từ bảng tần số tìm được cỡ mẫu, giá trị hay gặp nhất, số liệu còn thiếu.','Đọc được biểu đồ tần số dạng cột, dạng đoạn thẳng và biểu đồ tranh.'],
  lyThuyet:[
    {t:'Mẫu dữ liệu, cỡ mẫu, tần số',
     h:`<p>Ghi lại điểm kiểm tra của 12 bạn: 7, 8, 6, 8, 9, 7, 8, 10, 6, 8, 7, 9.</p>
        <ul><li>Dãy này là <b>mẫu dữ liệu</b>. Số các số liệu trong dãy là <b>cỡ mẫu</b>: ${n} = 12.</li><li><b>Tần số</b> của một giá trị là số lần giá trị đó xuất hiện. Điểm 8 xuất hiện 4 lần nên có tần số 4.</li></ul>
        <p>Số liệu không nhất thiết là số. Các mức Tốt, Khá, Trung bình cũng có tần số.</p>`,
     saiHay:'Lẫn giá trị với tần số. Trong câu “điểm 8 có tần số 4”, 8 là giá trị, 4 là số bạn được điểm đó.',
     hoi:{q:'Trong dãy điểm ở trên, tần số của điểm 7 là',o:['7','4','3','2'],d:2,g:'Điểm 7 xuất hiện ở vị trí thứ 1, thứ 6 và thứ 11, tức là 3 lần.'}},
    {t:'Bảng tần số',
     h:`<p>Ghi các giá trị khác nhau ở dòng trên, tần số tương ứng ở dòng dưới:</p>${bang(['Điểm','6','7','8','9','10'],[['Tần số',2,3,4,2,1]])}
        <p>Tổng các tần số luôn bằng cỡ mẫu: 2 + 3 + 4 + 2 + 1 = 12. Đây là cách kiểm tra xem mình có đếm sót không.</p>`,
     hoi:{q:'Bảng trên có 5 giá trị khác nhau. Cỡ mẫu là',o:['5','12','40','10'],d:1,g:'Cỡ mẫu là tổng các tần số, bằng 12, không phải số cột của bảng.'}},
    {t:'Biểu đồ tần số',
     h:`<p>Cùng một bảng tần số có thể vẽ thành biểu đồ cột hoặc biểu đồ đoạn thẳng. Trục ngang ghi các giá trị, trục đứng ghi tần số.</p>${hai(cot('Biểu đồ tần số dạng cột',[6,7,8,9,10],[2,3,4,2,1],{max:5,buoc:1,truc:'Điểm'}),cot('Biểu đồ tần số dạng đoạn thẳng',[6,7,8,9,10],[2,3,4,2,1],{max:5,buoc:1,truc:'Điểm',duong:true}))}
        <p>Cột cao nhất (hoặc điểm cao nhất) cho biết giá trị có tần số lớn nhất, ở đây là điểm 8.</p>`,
     saiHay:'Không phải biểu đồ cột nào cũng là biểu đồ tần số. Biểu đồ ghi nhiệt độ của 5 tỉnh có chiều cao cột là nhiệt độ, không phải số lần xuất hiện.',
     hoi:{q:'Nhìn biểu đồ trên, có bao nhiêu bạn được từ 9 điểm trở lên?',o:['2','3','7','9'],d:1,g:'Điểm 9 có 2 bạn, điểm 10 có 1 bạn, tổng cộng 3 bạn.'}},
  ],
  nhoNhanh:[['Tần số','Số lần một giá trị xuất hiện'],['Cỡ mẫu','Tổng các tần số'],['Giá trị hay gặp nhất','Có tần số lớn nhất, ứng với cột cao nhất'],['“Từ … trở lên”','Tính cả giá trị đó'],['“Lớn hơn”, “nhỏ hơn”','Không tính giá trị đó']],
  dang:[
    {t:'Đếm tần số từ dãy số liệu',ids:['k9-22-freq','t9p-22-catn','t9-22-mode','k9p-22-cat','ds9r-22-raw'],
     nhan:'Đề cho một dãy hoặc một bảng số liệu chưa đếm, hỏi tần số hoặc giá trị hay gặp nhất.',
     cach:['Viết sẵn các giá trị khác nhau, từ bé đến lớn.','Đọc lần lượt từng số liệu, mỗi số liệu ghi một vạch vào giá trị của nó. Năm vạch gộp thành một bó cho dễ đếm.','Cộng các tần số lại, phải bằng số số liệu đã cho.'],
     vd:{de:'Số con của 15 gia đình: 2, 1, 2, 0, 3, 2, 1, 2, 4, 1, 2, 3, 2, 1, 0. Lập bảng tần số và cho biết số con hay gặp nhất.',
       giai:['Các giá trị khác nhau: 0, 1, 2, 3, 4.',`Đếm từng giá trị: ${bang(['Số con',0,1,2,3,4],[['Tần số',2,4,6,2,1]])}`,'Kiểm tra: 2 + 4 + 6 + 2 + 1 = 15, đủ 15 gia đình.','Tần số lớn nhất là 6, ứng với 2 con. Gia đình có 2 con là nhiều nhất.']},
     sai:'Trả lời “giá trị có tần số lớn nhất là 6”. 6 là tần số, giá trị cần tìm là 2.'},
    {t:'Đọc bảng tần số, tìm số liệu còn thiếu',ids:['k9-22-N','t9-22-ge','t9p-22-miss','ds9-22-tab'],
     nhan:'Đề cho sẵn bảng tần số, hỏi cỡ mẫu, số bạn đạt từ một mức trở lên, hoặc một ô còn để chữ.',
     cach:['Xem dòng nào ghi giá trị, dòng nào ghi tần số.','Cỡ mẫu: cộng hết dòng tần số.','“Từ … trở lên”: chỉ cộng tần số của các giá trị thoả mãn.','Ô còn thiếu: lấy cỡ mẫu trừ đi tổng các tần số đã biết.'],
     vd:{de:`Bảng tần số về số giờ tự học của 40 học sinh còn thiếu một ô. Tìm ${m} và cho biết có bao nhiêu bạn tự học từ 3 giờ trở lên.`,hinh:bang(['Số giờ',1,2,3,4],[['Tần số',6,m,14,5]]),
       giai:[`Tổng các tần số bằng cỡ mẫu: 6 + ${m} + 14 + 5 = 40.`,`${m} = 40 ${am} (6 + 14 + 5) = 15.`,'Từ 3 giờ trở lên là 3 giờ và 4 giờ: 14 + 5 = 19 bạn.']},
     sai:'Cộng dòng giá trị thay vì dòng tần số, chẳng hạn lấy 3 + 4 = 7.'},
    {t:'Đọc biểu đồ tần số',ids:['k9-22-bar','t9-22-bar','k9p-22-pict','ds9p-22-car'],
     nhan:'Đề cho biểu đồ cột, biểu đồ đoạn thẳng hoặc biểu đồ tranh.',
     cach:['Đọc tên biểu đồ và hai trục để biết chiều cao cột chỉ cái gì.','Với biểu đồ tranh, xem một biểu tượng ứng với bao nhiêu.','Ghi tần số của từng giá trị ra nháp rồi mới tính theo câu hỏi.'],
     vd:{de:'Biểu đồ cho biết cỡ giày của các bạn nam trong lớp. Cỡ nào nhiều bạn đi nhất? Có bao nhiêu bạn đi giày cỡ nhỏ hơn 40?',hinh:cot('Biểu đồ tần số cỡ giày',[38,39,40,41],[3,7,8,2],{max:10,buoc:2,truc:'Cỡ giày'}),
       giai:['Cột cao nhất ứng với cỡ 40, có 8 bạn. Cỡ 40 nhiều bạn đi nhất.','Nhỏ hơn 40 là cỡ 38 và 39, không tính cỡ 40.','Số bạn: 3 + 7 = 10.']},
     sai:'Tính luôn cả giá trị ở mốc khi đề ghi “nhỏ hơn” hoặc “lớn hơn”.'},
  ],
  giai:{
    'k9-22-freq':['Tần số của một giá trị là số lần giá trị đó xuất hiện. Đọc lần lượt từng dòng của bảng, mỗi lần gặp thì ghi một vạch.','*'],
    't9p-22-catn':['Đọc lần lượt từ đầu đến cuối dãy, mỗi lần gặp mức cần đếm thì ghi một vạch.','*'],
    't9-22-mode':['Đếm tần số của từng giá trị rồi so sánh.','*'],
    'k9p-22-cat':['Đếm số lần xuất hiện của từng mức. Mức chiếm ưu thế là mức có tần số lớn nhất.','*'],
    'k9-22-N':['Cỡ mẫu là số tất cả các số liệu. Trong bảng tần số, cộng hết dòng tần số, không cộng dòng giá trị.','*'],
    't9-22-ge':['“Từ … trở lên” tính cả giá trị ở mốc. Chọn các cột có giá trị thoả mãn rồi cộng tần số của chúng.','*'],
    't9p-22-miss':['Cộng các tần số đã biết, rồi lấy cỡ mẫu trừ đi.','*'],
    'k9-22-bar':[['Cột cao nhất',['Trục đứng ghi tần số, nên giá trị có tần số lớn nhất ứng với cột cao nhất.','*']],['',['Đọc tần số ghi trên đầu mỗi cột. “Không nhỏ hơn” nghĩa là lớn hơn hoặc bằng, tính cả giá trị ở mốc.','*']]],
    't9-22-bar':['Chọn các cột có giá trị thoả mãn, đọc tần số trên đầu cột rồi cộng lại. “Nhỏ hơn” không tính giá trị ở mốc.','*'],
    'k9p-22-pict':['Đếm số biểu tượng ở dòng cần xem, rồi nhân với số lượng mà một biểu tượng biểu diễn.','*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
