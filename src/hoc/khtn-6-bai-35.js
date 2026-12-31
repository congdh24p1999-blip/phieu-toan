/* Bài học: Khoa học tự nhiên 6, Bài 35. Thực hành: Quan sát và phân biệt một số nhóm thực vật */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(35,{
  moTa:'Quan sát rêu, dương xỉ, thông, cây có hoa để nhận ra đặc điểm riêng của từng nhóm.',
  mucTieu:['Nêu được đặc điểm quan sát được ở từng nhóm.','Biết chọn dụng cụ để quan sát.','Nhận ra nhóm của cây lạ.'],
  lyThuyet:[
    {t:'Quan sát cái gì?',
     h:bang(['Cây','Dấu hiệu nhận ra'],[['Rêu','nhỏ, mọc thảm, rễ giả, có túi bào tử trên cuống dài'],['Dương xỉ','lá non <b>cuộn tròn</b>, mặt dưới lá già có <b>ổ túi bào tử</b> màu nâu'],['Thông','lá hình kim, có nón, hạt nằm trên vảy nón'],['Bí ngô, bưởi','có hoa, quả chứa hạt']]),
     hoi:{q:'Lá non cuộn tròn như vòi voi là đặc điểm của',o:['rêu','thông','bưởi','dương xỉ'],d:3,g:'Đây là dấu hiệu dễ nhận nhất của dương xỉ.'}},
    {t:'Dụng cụ',
     h:y([['Kính lúp','túi bào tử của rêu, ổ túi bào tử dương xỉ, hạt trên nón'],['Kính hiển vi','lát cắt thân, bào tử']])+'<p>Soi lát cắt ngang thân: rêu <b>không có</b> mạch dẫn, dương xỉ <b>có</b> mạch dẫn.</p>',
     hoi:{q:'Để biết cây có mạch dẫn hay không cần',o:['ngửi lá','soi lát cắt ngang thân','đếm số lá','đo chiều cao'],d:1,g:'Mạch dẫn nằm bên trong thân.'}},
    {t:'Cây sinh sản bằng gì?',
     h:y([['Bằng bào tử','rêu, dương xỉ'],['Bằng hạt','hạt trần (thông, vạn tuế), hạt kín (lúa, bưởi, bí ngô)']]),
     saiHay:'Nhầm ổ túi bào tử dưới lá dương xỉ với trứng sâu.',
     hoi:{q:'Cây nào không sinh sản bằng hạt?',o:['Rêu','Vạn tuế','Lúa','Thông'],d:0,g:'Rêu sinh sản bằng bào tử.'}},
  ],
  nhoNhanh:[['Lá non cuộn tròn','Dương xỉ'],['Chấm nâu dưới lá già','Ổ túi bào tử'],['Có nón','Hạt trần'],['Có hoa, quả','Hạt kín'],['Bào tử','Rêu, dương xỉ'],['Hạt','Hạt trần, hạt kín']],
  dang:[
    {t:'Thao tác và dấu hiệu quan sát',ids:['th','bt','zg','zd'],
     nhan:'Hỏi khi quan sát cây nào thì thấy gì.',
     cach:['Gắn mỗi nhóm với một dấu hiệu nổi bật trong bảng.'],
     vd:{de:'Tìm hạt thông ở đâu?',giai:['Tách một vảy của nón cái già.','Hạt nằm ngay trên vảy.']},
     sai:'Tìm hoa của cây dương xỉ.'},
    {t:'Nhận nhóm, cách sinh sản',ids:['zp','zc'],
     nhan:'Cho cây lạ với vài đặc điểm hoặc dãy cây, hỏi nhóm, cách sinh sản.',
     cach:['Có mạch, không hoa, không hạt: dương xỉ.','Đếm cây sinh sản bằng hạt: loại rêu và dương xỉ.'],
     vd:{de:'Trong: rêu, thông, lúa, dương xỉ, có mấy cây có hạt?',giai:['Rêu, dương xỉ dùng bào tử.','Có 2 cây.']},
     sai:'Quên cây hạt trần cũng sinh sản bằng hạt.'},
  ],
  giai:{zp:'Loại rêu và dương xỉ vì chúng sinh sản bằng bào tử. =>'},
},6);
