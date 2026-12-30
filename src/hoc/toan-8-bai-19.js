/* Bài học: Toán 8, Bài 19. Biểu diễn dữ liệu bằng bảng, biểu đồ. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang,cot,quat}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:19,ch:5,
  moTa:'Chọn biểu đồ tranh, cột, cột kép, đoạn thẳng hay hình quạt tròn cho phù hợp; chuyển dữ liệu giữa bảng và biểu đồ; có câu tự luyện.',
  mucTieu:['Chọn được loại biểu đồ phù hợp với dữ liệu.','Chuyển được dữ liệu từ bảng sang biểu đồ và ngược lại.','Tính được số lượng, tỉ lệ phần trăm, góc ở tâm của biểu đồ hình quạt.'],
  lyThuyet:[
    {t:'Chọn biểu đồ nào',
     h:`<ul><li><b>Biểu đồ tranh:</b> số lượng của vài đối tượng, vẽ ít biểu tượng.</li><li><b>Biểu đồ cột:</b> so sánh số lượng của nhiều đối tượng.</li><li><b>Biểu đồ cột kép:</b> so sánh hai nhóm số liệu trên cùng các đối tượng.</li><li><b>Biểu đồ đoạn thẳng:</b> sự thay đổi theo thời gian, nhất là khi có nhiều thời điểm.</li><li><b>Biểu đồ hình quạt tròn:</b> tỉ lệ của từng phần so với toàn thể.</li></ul>`,
     saiHay:'Dùng biểu đồ đoạn thẳng để nối các quốc gia hay các môn học với nhau. Đoạn thẳng chỉ có nghĩa khi trục ngang là thời gian.',
     hoi:{q:'Nhiệt độ từng giờ trong một ngày nên biểu diễn bằng',o:['biểu đồ hình quạt tròn','biểu đồ đoạn thẳng','biểu đồ tranh','biểu đồ cột kép'],d:1,g:'Đây là đại lượng thay đổi theo thời gian, có nhiều thời điểm.'}},
    {t:'Biểu đồ cột và biểu đồ đoạn thẳng',
     h:`<p>Cùng một bảng số lượng sách mượn mỗi ngày:</p>${bang(['Thứ','2','3','4','5'],[['Sách','20','35','30','45']])}
        ${cot('Biểu đồ cột số sách mượn mỗi ngày',['Hai','Ba','Tư','Năm'],[20,35,30,45],{max:50,buoc:10,dung:'Số sách'})}${cot('Biểu đồ đoạn thẳng số sách mượn mỗi ngày',['Hai','Ba','Tư','Năm'],[20,35,30,45],{max:50,buoc:10,dung:'Số sách',duong:true})}
        <p>Cột cho thấy ngày nào nhiều, ngày nào ít. Đoạn thẳng cho thấy lúc nào tăng, lúc nào giảm.</p>`,
     hoi:{q:'Theo biểu đồ, số sách giảm so với ngày liền trước vào',o:['thứ Ba','thứ Tư','thứ Năm','không ngày nào'],d:1,g:'Từ 35 xuống 30, đoạn thẳng đi xuống.'}},
    {t:'Biểu đồ hình quạt tròn',
     h:`<p>Cả hình tròn là 100%, ứng với 360°. Vì vậy <b>1% ứng với 3,6°</b>.</p>${quat('Môn thể thao yêu thích của 40 học sinh',[['Bóng đá',50],['Cầu lông',25],['Bơi',15],['Cờ vua',10]])}
        <ul><li>Tỉ lệ = số lượng : tổng · 100%.</li><li>Số lượng = tổng · tỉ lệ. Ví dụ 40 học sinh, 15% chọn bơi: 40 · 15% = 6 học sinh.</li><li>Góc ở tâm = 360° · tỉ lệ. Phần 25% có góc 90°.</li></ul>`,
     saiHay:'Coi 25% là góc 25°.',
     hoi:{q:'Hình quạt có góc ở tâm 72° biểu diễn tỉ lệ',o:['72%','25%','18%','20%'],d:3,g:'72 : 360 = 0,2 = 20%.'}},
  ],
  nhoNhanh:[['Theo thời gian','Đoạn thẳng'],['So sánh','Cột, cột kép'],['Tỉ lệ so với cả nhóm','Hình quạt tròn'],['1%','Góc 3,6°'],['Số lượng','Tổng · tỉ lệ phần trăm']],
  dang:[
    {t:'Chọn biểu đồ, đọc bảng',ids:['c5-chart','tln-c5-total'],
     nhan:'Hỏi nên dùng biểu đồ nào, hoặc cộng số liệu trong bảng.',
     cach:['Hỏi: muốn so sánh, muốn xem thay đổi hay muốn xem tỉ lệ?','Hai nhóm số liệu trên cùng các đối tượng: cột kép.'],
     vd:{de:'Có bảng số học sinh nam, nữ của từng lớp khối 8. Nên dùng biểu đồ nào?',giai:['Mỗi lớp có hai số liệu là nam và nữ, cần đặt cạnh nhau để so sánh.','Dùng biểu đồ cột kép.']},
     sai:'Thấy có phần trăm là chọn hình quạt, kể cả khi đó là tỉ lệ của nhiều nhóm khác nhau.'},
    {t:'Tính với biểu đồ hình quạt tròn',ids:['c5-pie','tln-c5-pie','k8n2-20-pie','t8n2-19-pie','tln-c5-percent','ds-pie','ds8nc-20-data'],
     nhan:'Cho tỉ lệ phần trăm hoặc góc ở tâm cùng tổng số, hoặc cùng số lượng của một phần.',
     cach:['Đổi góc ra tỉ lệ: góc : 360°.','Chưa biết tổng: tổng = số lượng : tỉ lệ.','Số lượng phần khác = tổng · tỉ lệ của phần đó.'],
     vd:{de:'Trong biểu đồ hình quạt, phần “Xe đạp” có góc 144° ứng với 20 bạn, phần “Đi bộ” chiếm 30%. Có bao nhiêu bạn đi bộ?',giai:['Tỉ lệ xe đạp: 144 : 360 = 40%.','Tổng số bạn: 20 : 40% = 50.','Số bạn đi bộ: 50 · 30% = 15.']},
     sai:'Lấy 30% của 20.'},
    {t:'Đọc biểu đồ cột, đoạn thẳng',ids:['c5-bar','tln-c5-line','ds-data','ds8n2-20-table'],
     nhan:'Có biểu đồ, hỏi tổng, hiệu, mức tăng.',
     cach:['Ghi số liệu của từng cột, từng điểm.','Hỏi mức tăng: lấy năm sau trừ năm trước.','Tỉ lệ tăng: mức tăng chia cho số của năm trước.'],
     vd:{de:'Số cây trồng được: 2022 là 120, 2023 là 150, 2024 là 165. Năm nào tăng nhiều hơn so với năm trước?',giai:['2023 tăng 150 − 120 = 30 cây.','2024 tăng 165 − 150 = 15 cây.','Năm 2023 tăng nhiều hơn.']},
     sai:'Nhầm năm có số lớn nhất với năm tăng nhiều nhất.'},
  ],
  giai:{
    'c5-chart':['*'],'tln-c5-total':['Cộng số học sinh ở mọi cột của bảng.','*'],'c5-pie':['*'],'tln-c5-pie':['*'],'k8n2-20-pie':['*'],'t8n2-19-pie':['*'],'tln-c5-percent':['Lấy số học sinh của nhóm chia cho tổng số học sinh.','*'],'c5-bar':['Đọc số ghi trên từng cột rồi cộng.','*'],'tln-c5-line':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
