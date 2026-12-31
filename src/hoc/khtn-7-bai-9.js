/* Bài học: Khoa học tự nhiên 7, Bài 9. Đo tốc độ */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(9,{
  moTa:'Đo tốc độ bằng thước và đồng hồ bấm giây, bằng cổng quang điện, và nguyên lí của thiết bị bắn tốc độ.',
  mucTieu:['Nêu được các bước đo tốc độ.','So sánh đồng hồ bấm giây với cổng quang điện.','Tính được tốc độ từ số liệu đo.'],
  lyThuyet:[
    {t:'Đo bằng thước và đồng hồ bấm giây',
     h:'<ol><li>Đo độ dài quãng đường s bằng thước.</li><li>Đo thời gian t vật đi hết quãng đường đó.</li><li>Đo vài lần, lấy giá trị trung bình.</li><li>Tính $v = [s|t]$.</li></ol><p>Bấm giây bằng tay luôn có sai số do phản xạ của người đo, nhất là khi thời gian ngắn.</p>',
     hoi:{q:'Vì sao nên đo thời gian nhiều lần?',o:['Để giảm sai số','Để vật chạy nhanh hơn','Để quãng đường dài ra','Để đồng hồ nóng máy'],d:0,g:'Lấy trung bình giúp giảm ảnh hưởng của một lần đo lệch.'}},
    {t:'Đo bằng cổng quang điện',
     h:'<p>Hai cổng quang nối với đồng hồ hiện số, để chế độ <b>A ↔ B</b>: vật qua cổng A thì đồng hồ chạy, qua cổng B thì dừng.</p><p>Khoảng cách hai cổng là s, số trên đồng hồ là t. Cách này chính xác hơn vì máy tự bấm.</p>',
     saiHay:'Quên đổi cm ra m khi tính tốc độ theo m/s.',
     hoi:{q:'Ở chế độ A ↔ B, đồng hồ dừng khi',o:['vật bắt đầu chạy','vật qua cổng A','vật qua cổng B','người đo bấm nút'],d:2,g:'A là lúc bắt đầu, B là lúc kết thúc.'}},
    {t:'Thiết bị bắn tốc độ',
     h:'<p>Camera ghi thời gian ô tô chạy qua <b>hai vạch mốc</b> có khoảng cách biết trước, máy tính ra tốc độ rồi so với tốc độ giới hạn.</p><p>Hai vạch cách nhau 10 m, xe qua hết 0,4 s: v = 10 : 0,4 = 25 m/s = 90 km/h.</p>',
     hoi:{q:'Hai vạch cách nhau 5 m, ô tô qua hết 0,25 s. Tốc độ là',o:['1,25 m/s','12,5 m/s','5,25 m/s','20 m/s'],d:3,g:'5 : 0,25 = 20.'}},
  ],
  nhoNhanh:[['Dụng cụ','Thước và đồng hồ'],['Tốc kế','Đo tốc độ trên xe'],['Chế độ A ↔ B','Thời gian từ cổng A đến cổng B'],['Bấm dừng muộn','t lớn hơn, v tính ra nhỏ hơn'],['Bắn tốc độ','Khoảng cách hai vạch chia thời gian'],['Đổi ra km/h','Nhân 3,6']],
  dang:[
    {t:'Dụng cụ và cách đo',ids:['dc','cd','tk','bo','tt','cq','ab','muon','bt','dem','d1'],
     nhan:'Hỏi dụng cụ, thứ tự các bước, ưu điểm từng cách, ảnh hưởng của bấm sớm hay muộn.',
     cach:['Luôn cần đo hai đại lượng: s và t.','Bấm muộn: t lớn lên nên v nhỏ đi. Bấm sớm thì ngược lại.'],
     vd:{de:'Bấm dừng đồng hồ sớm hơn lúc xe tới đích thì tốc độ tính được thế nào?',giai:['t đo được nhỏ hơn thực tế.','v = s/t lớn hơn tốc độ thực.']},
     sai:'Bấm muộn mà lại nghĩ tốc độ tính ra lớn hơn.'},
    {t:'Tính tốc độ từ số liệu đo',ids:['tntb','tnv','tncq','cam','camk','gh','ch','vp','nh','d2'],
     nhan:'Cho quãng đường và thời gian đo được, hỏi tốc độ, có vượt quá quy định không.',
     cach:['Tính thời gian trung bình nếu đo nhiều lần.','Đổi đơn vị cho khớp với đề hỏi.','Tính v rồi so với giới hạn.'],
     vd:{de:'Hai cổng quang cách nhau 50 cm, đồng hồ chỉ 0,25 s. Tính tốc độ theo m/s.',giai:['50 cm = 0,5 m.','v = 0,5 : 0,25 = 2 m/s.']},
     sai:'So 25 m/s với giới hạn 80 km/h mà không đổi đơn vị.'},
  ],
  giai:{tntb:'Cộng ba lần đo rồi chia 3.',tnv:'Tính thời gian trung bình trước.',tncq:'Đổi cm ra m.',cam:'Lấy khoảng cách hai vạch chia thời gian.',camk:'Tính ra m/s rồi nhân 3,6.',gh:'Đổi tốc độ giới hạn ra m/s rồi tính thời gian.',ch:'Lấy quãng đường chia thời gian.'},
},7);
