/* Bài học: Khoa học tự nhiên 6, Bài 21. Thực hành: Quan sát và phân biệt một số loại tế bào */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(21,{
  moTa:'Cách làm tiêu bản vảy hành, quan sát trứng cá, và nhận ra điểm khác nhau giữa các tế bào.',
  mucTieu:['Nêu được các bước làm tiêu bản tế bào biểu bì vảy hành.','Phân biệt được tế bào vảy hành và tế bào trứng cá.','Tính được kích thước thật từ ảnh qua kính.'],
  lyThuyet:[
    {t:'Làm tiêu bản vảy hành',
     h:'<p>1. Dùng dao mổ rạch một ô vuông nhỏ ở <b>mặt trong</b> vảy hành. 2. Dùng kim mũi mác, panh lột lớp biểu bì mỏng. 3. Nhỏ <b>một giọt nước cất</b> lên lam kính, trải mẫu vào. 4. <b>Đậy lamen từ từ</b>, một cạnh chạm trước, để tránh bọt khí. 5. Thấm nước thừa, đưa lên kính hiển vi.</p>',
     hoi:{q:'Đậy lamen từ từ để',o:['tránh có bọt khí','làm khô mẫu','nhuộm màu','kính không vỡ'],d:0,g:'Bọt khí che mất tế bào.'}},
    {t:'Quan sát tế bào trứng cá',
     h:'<p>Trứng cá to nên quan sát bằng <b>mắt thường hoặc kính lúp</b>. Cho trứng vào đĩa petri với ít nước, dùng thìa khuấy nhẹ để tách rời.</p>',
     saiHay:'Cho rằng tế bào nào cũng phải dùng kính hiển vi.',
     hoi:{q:'Dụng cụ đủ để quan sát trứng cá chép là',o:['kính hiển vi điện tử','kính thiên văn','kính lúp','nhiệt kế'],d:2,g:'Trứng cá nhìn được bằng mắt thường.'}},
    {t:'So sánh và tính kích thước',
     h:bang(['','Vảy hành','Trứng cá'],[['Hình dạng','nhiều cạnh, xếp sát nhau','hình cầu'],['Thành tế bào','có','không']])+giua('Kích thước thật = kích thước ảnh : độ phóng đại'),
     hoi:{q:'Ảnh tế bào dài 4 mm ở độ phóng đại 200 lần. Tế bào dài',o:['800 mm','0,2 mm','0,002 mm','0,02 mm'],d:3,g:'4 : 200 = 0,02.'}},
  ],
  nhoNhanh:[['Giọt nước cất','Giữ mẫu không khô, trải phẳng'],['Lamen','Đậy từ từ, tránh bọt khí'],['Vảy hành','Phải dùng kính hiển vi'],['Trứng cá','Mắt thường, kính lúp'],['Kích thước thật','Ảnh : độ phóng đại'],['Khác nhau','Vảy hành có thành tế bào']],
  dang:[
    {t:'Các bước và dụng cụ thực hành',ids:['th','nh','dc','zg','zc','zd'],
     nhan:'Hỏi mục đích từng thao tác, dụng cụ dùng làm gì.',
     cach:['Nhớ thứ tự: tách mẫu, nhỏ nước, trải mẫu, đậy lamen, thấm nước, soi.'],
     vd:{de:'Vì sao chỉ lấy lớp biểu bì mỏng?',giai:['Mẫu mỏng thì ánh sáng đi qua được.','Nhìn rõ từng tế bào.']},
     sai:'Lấy cả miếng vảy hành dày đặt lên lam kính.'},
    {t:'Độ phóng đại và kích thước thật',ids:['pd','kt'],
     nhan:'Cho số ghi trên thị kính, vật kính, kích thước ảnh.',
     cach:['Độ phóng đại = thị kính · vật kính.','Kích thước thật = ảnh : độ phóng đại.'],
     vd:{de:'Thị kính 10x, vật kính 10x, ảnh dài 5 mm. Vật dài bao nhiêu?',giai:['Độ phóng đại 10 · 10 = 100.','5 : 100 = 0,05 mm.']},
     sai:'Nhân kích thước ảnh với độ phóng đại.'},
  ],
  giai:{pd:'Nhân số ghi trên thị kính với số ghi trên vật kính.'},
},6);
