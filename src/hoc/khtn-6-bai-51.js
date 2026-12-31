/* Bài học: Khoa học tự nhiên 6, Bài 51. Tiết kiệm năng lượng */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(51,{
  moTa:'Vì sao phải tiết kiệm năng lượng, các biện pháp trong nhà, lớp học, giao thông và cách tính tiền điện.',
  mucTieu:['Nêu được lí do tiết kiệm năng lượng.','Kể được biện pháp tiết kiệm ở nhà, ở lớp.','Tính được điện năng và tiền điện tiết kiệm.'],
  lyThuyet:[
    {t:'Vì sao phải tiết kiệm?',
     h:y([['Đỡ tốn tiền','hoá đơn điện, xăng giảm'],['Giữ nguồn nhiên liệu','than, dầu, khí sẽ cạn'],['Bảo vệ môi trường','ít khói bụi, khí thải']]),
     hoi:{q:'Lí do nào không đúng?',o:['Giảm chi phí','Bớt ô nhiễm','Giữ tài nguyên','Làm thiết bị mau hỏng'],d:3,g:'Dùng hợp lí còn giúp thiết bị bền hơn.'}},
    {t:'Biện pháp',
     h:bang(['Nơi','Nên làm'],[['Ở nhà','tắt thiết bị khi không dùng; đèn LED; điều hoà 26–28 °C, đóng kín cửa; hạn chế mở tủ lạnh'],['Ở lớp','tận dụng ánh sáng tự nhiên, tắt đèn quạt khi ra về'],['Đi lại','đi bộ, xe đạp, xe buýt']])+'<p>Thiết bị dán nhãn <b>càng nhiều sao</b> càng tiết kiệm điện.</p>',
     hoi:{q:'Khi bật điều hoà nên',o:['đóng kín cửa','mở cửa sổ','để 18 °C','bật thêm lò sưởi'],d:0,g:'Hơi lạnh không thoát ra ngoài.'}},
    {t:'Tính điện năng, tiền điện',
     h:giua('Điện năng = điện năng mỗi giờ × số giờ')+giua('Tiền điện = số kWh × giá 1 kWh')+'<p>Tiết kiệm = điện dùng trước − điện dùng sau.</p>',
     saiHay:'Quên nhân số thiết bị hoặc số ngày.',
     hoi:{q:'Quạt dùng 0,05 kWh mỗi giờ. Chạy 10 giờ dùng hết',o:['5 kWh','0,5 kWh','50 kWh','0,005 kWh'],d:1,g:'0,05 · 10 = 0,5.'}},
  ],
  nhoNhanh:[['Đèn','Dùng đèn LED'],['Điều hoà','26–28 °C, đóng kín cửa'],['Tủ lạnh','Hạn chế mở cửa'],['Nhãn năng lượng','Nhiều sao là tiết kiệm'],['Tiền điện','Số kWh × giá'],['Giao thông','Đi bộ, xe đạp, xe buýt']],
  dang:[
    {t:'Biện pháp tiết kiệm',ids:['tk','bp','vs','led','dh','tl','gt','nl','bc','cs','dem','dem1','d1','d2'],
     nhan:'Hỏi việc nào nên làm, việc nào lãng phí; đếm số việc đúng.',
     cach:['Hỏi: việc này làm giảm hay tăng lượng điện, xăng, nước dùng?'],
     vd:{de:'Bật hết đèn lúc trời sáng rõ là tiết kiệm hay lãng phí?',giai:['Phòng đã đủ sáng.','Lãng phí điện.']},
     sai:'Để điều hoà 18 °C cho mau mát rồi quên chỉnh lại.'},
    {t:'Tính điện năng, tiền điện',ids:['kwh','tien','dt','tam','tho','ptx'],
     nhan:'Cho điện năng mỗi giờ, số giờ, giá điện.',
     cach:['Nhân lần lượt: thiết bị, giờ, ngày.','Phần trăm giảm = phần giảm : lúc đầu · 100.'],
     vd:{de:'Mỗi ngày tiết kiệm 1,5 kWh, giá 2 nghìn đồng mỗi kWh. Một tháng 30 ngày tiết kiệm bao nhiêu tiền?',giai:['1,5 · 30 = 45 kWh.','45 · 2 = 90 nghìn đồng.']},
     sai:'Chia phần giảm cho số điện tháng này thay vì tháng trước.'},
  ],
  giai:{kwh:'Nhân điện năng mỗi giờ với số giờ.',dt:'Tính phần điện tiết kiệm của một đèn mỗi giờ trước.',tam:'Nhân điện năng tiết kiệm mỗi ngày, số ngày và giá điện.',ptx:'Lấy phần điện giảm chia cho điện dùng tháng trước.',dem:'Chọn việc làm giảm lượng điện, nước, xăng phải dùng. =>'},
},6);
