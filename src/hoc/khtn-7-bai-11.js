/* Bài học: Khoa học tự nhiên 7, Bài 11. Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(11,{
  moTa:'Vì sao chạy nhanh thì nguy hiểm, khoảng cách an toàn, quy tắc 3 giây và các quy định về tốc độ.',
  mucTieu:['Giải thích được ảnh hưởng của tốc độ đến quãng đường dừng xe.','Tính được khoảng cách an toàn theo quy tắc 3 giây.','Đọc được biển báo tốc độ.'],
  lyThuyet:[
    {t:'Vì sao tốc độ cao nguy hiểm?',
     h:'<p>Khi thấy chướng ngại vật, xe chưa dừng ngay được:</p>'+giua('Quãng đường dừng = quãng đường lúc phản xạ + quãng đường phanh')+'<ul><li>Tốc độ càng lớn thì cả hai phần càng dài.</li><li>Đường trơn, sương mù, xe nặng thì phanh càng khó.</li><li>Va chạm ở tốc độ cao gây hậu quả nặng hơn.</li></ul>',
     hoi:{q:'Trời mưa, đường trơn, người lái xe nên',o:['chạy nhanh để mau về','bám sát xe trước','giảm tốc độ và giữ khoảng cách xa hơn','giữ nguyên tốc độ'],d:2,g:'Đường trơn làm quãng đường phanh dài ra.'}},
    {t:'Khoảng cách an toàn',
     h:'<p>Quy tắc “3 giây”:</p>'+giua('Khoảng cách an toàn (m) = tốc độ (m/s) · 3 (s)')+'<p>Trên cao tốc, luật quy định khoảng cách tối thiểu, ví dụ:</p>'+bang(['Tốc độ (km/h)','Khoảng cách tối thiểu'],[['60','35 m'],['trên 60 đến 80','55 m'],['trên 80 đến 100','70 m'],['trên 100 đến 120','100 m']]),
     saiHay:'Nhân tốc độ km/h với 3. Phải đổi ra m/s trước.',
     hoi:{q:'Xe chạy 20 m/s. Theo quy tắc 3 giây, khoảng cách an toàn là',o:['60 m','20 m','6,7 m','216 m'],d:0,g:'20 · 3 = 60.'}},
    {t:'Quy định và biển báo',
     h:'<ul><li>Biển tròn, viền đỏ, nền trắng, ghi số: <b>tốc độ tối đa</b> cho phép (km/h).</li><li>Tốc độ tối đa còn tuỳ loại đường, loại xe và thời tiết.</li><li>Học sinh đi xe đạp: đi đúng phần đường, không dàn hàng, giảm tốc độ và quan sát khi qua ngã tư.</li></ul>',
     hoi:{q:'Biển tròn viền đỏ ghi số 50 nghĩa là',o:['tốc độ tối thiểu 50 km/h','không chạy quá 50 km/h','còn 50 km nữa','khoảng cách 50 m'],d:1,g:'Viền đỏ là biển cấm: cấm chạy quá số ghi trên biển.'}},
  ],
  nhoNhanh:[['Tốc độ lớn','Quãng đường dừng dài, va chạm mạnh'],['Quy tắc 3 giây','Khoảng cách = v (m/s) · 3'],['Biển viền đỏ có số','Tốc độ tối đa'],['Trời mưa','Giảm tốc độ, tăng khoảng cách'],['Lúc phản xạ','Xe vẫn chạy với tốc độ cũ'],['km/h sang m/s','Chia 3,6']],
  dang:[
    {t:'Quy định và tình huống giao thông',ids:['at','qd','mua','bb','gc','kc','hs','nn','ta','bd','dem1','dem2','d1'],
     nhan:'Hỏi việc làm đúng, ý nghĩa biển báo, lí do của quy định.',
     cach:['Nghĩ xem việc đó làm quãng đường dừng dài ra hay ngắn đi.','Loại phương án chạy nhanh hơn hoặc bám sát hơn.'],
     vd:{de:'Vì sao xe tải nặng bị giới hạn tốc độ thấp hơn xe con?',giai:['Xe nặng khó dừng lại hơn khi phanh.','Chạy chậm hơn thì mới dừng kịp.']},
     sai:'Cho rằng đường vắng thì được chạy tốc độ tuỳ ý.'},
    {t:'Tính khoảng cách, quãng đường dừng xe',ids:['q3','q3k','bg','px','vuot','dung','tra','d2'],
     nhan:'Cho tốc độ, thời gian phản xạ hoặc bảng khoảng cách, hỏi quãng đường.',
     cach:['Đổi tốc độ ra m/s.','Quãng đường phản xạ = v · thời gian phản xạ.','Cộng thêm quãng đường phanh nếu đề hỏi đến khi dừng hẳn.'],
     vd:{de:'Xe chạy 72 km/h, phản xạ 1 s, phanh thêm 25 m. Từ lúc thấy vật cản đến lúc dừng, xe đi bao nhiêu mét?',giai:['72 km/h = 20 m/s, đi 20 m khi chưa phanh.','20 + 25 = 45 m.']},
     sai:'Quên quãng đường xe chạy trong lúc người lái chưa kịp phanh.'},
  ],
  giai:{q3:'Nhân tốc độ với 3 giây.',q3k:'Đổi km/h ra m/s trước.',bg:'Xem tốc độ nằm trong khoảng nào của bảng.',px:'Đổi ra m/s, lúc phản xạ xe vẫn chạy đều.',vuot:'Tính tốc độ của ô tô theo km/h.',dung:'Cộng quãng đường lúc phản xạ với quãng đường phanh.'},
},7);
