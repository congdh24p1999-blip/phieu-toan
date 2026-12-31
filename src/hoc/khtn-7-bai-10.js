/* Bài học: Khoa học tự nhiên 7, Bài 10. Đồ thị quãng đường – thời gian */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(10,{
  sim:'kh-dothi',
  moTa:'Vẽ và đọc đồ thị quãng đường – thời gian, nhận ra lúc vật đứng yên và tính tốc độ từ đồ thị.',
  mucTieu:['Vẽ được đồ thị từ bảng số liệu.','Đọc được quãng đường, thời gian, lúc dừng nghỉ.','Tính và so sánh được tốc độ trên các đoạn đồ thị.'],
  lyThuyet:[
    {t:'Vẽ đồ thị',
     h:'<ol><li>Lập bảng quãng đường đi được theo thời gian.</li><li>Vẽ hai trục vuông góc: trục nằm ngang Ot chỉ thời gian, trục thẳng đứng Os chỉ quãng đường.</li><li>Đánh dấu các điểm có trong bảng.</li><li>Nối các điểm.</li></ol><p>Điểm O là lúc khởi hành: s = 0, t = 0.</p>',
     hoi:{q:'Trục nằm ngang của đồ thị quãng đường – thời gian biểu diễn',o:['quãng đường','thời gian','tốc độ','khối lượng'],d:1,g:'Trục ngang Ot là thời gian.'}},
    {t:'Đọc đồ thị',
     h:y([['Đoạn thẳng nằm nghiêng','chuyển động với tốc độ không đổi'],['Đoạn song song với trục thời gian','đứng yên'],['Đoạn dốc hơn','nhanh hơn']])+'<p>Muốn biết quãng đường lúc t: từ điểm t trên trục ngang kẻ thẳng lên gặp đồ thị, rồi kẻ ngang sang trục Os.</p>',
     saiHay:'Nhìn đồ thị như hình con đường. Đoạn nằm ngang không phải đường bằng phẳng mà là lúc xe dừng.',
     hoi:{q:'Đồ thị có đoạn nằm ngang từ 1 giờ đến 1,5 giờ. Trong khoảng đó, xe',o:['chạy chậm dần','chạy đều','quay về','đứng yên'],d:3,g:'Thời gian vẫn trôi mà quãng đường không tăng.'}},
    {t:'Tính tốc độ từ đồ thị',
     h:'<p>Chọn hai điểm trên cùng một đoạn thẳng:</p>'+giua('$v = [quãng đường đi thêm|thời gian đi thêm]$')+'<p>Tốc độ trung bình cả chuyến = tổng quãng đường : tổng thời gian, <b>tính cả lúc nghỉ</b> nếu đề không nói khác.</p>',
     hoi:{q:'Trên đồ thị, từ lúc 1 giờ đến 3 giờ quãng đường tăng từ 40 km lên 100 km. Tốc độ là',o:['30 km/h','33 km/h','50 km/h','60 km/h'],d:0,g:'(100 − 40) : (3 − 1) = 30.'}},
  ],
  nhoNhanh:[['Trục ngang','Thời gian t'],['Trục đứng','Quãng đường s'],['Đoạn nằm ngang','Đứng yên'],['Càng dốc','Càng nhanh'],['Tốc độ một đoạn','Phần s tăng chia phần t tăng'],['Hai xe gặp nhau','Hai đường cắt nhau']],
  dang:[
    {t:'Hiểu và đọc đồ thị',ids:['dt','doc','tr','dy','th','kd','bu','dd','nh','dem','d1'],
     nhan:'Hỏi ý nghĩa các trục, dạng đồ thị, mô tả chuyển động theo hình.',
     cach:['Xem trục nào là s, trục nào là t.','Đi dọc đồ thị từ trái sang phải: nghiêng là đi, ngang là nghỉ.','Đoạn dốc hơn là nhanh hơn.'],
     vd:{de:'Đồ thị gồm đoạn nghiêng 0 – 2 h, đoạn ngang 2 – 3 h, đoạn nghiêng 3 – 4 h. Mô tả chuyển động.',giai:['Đi 2 giờ, nghỉ 1 giờ, đi tiếp 1 giờ.']},
     sai:'Cho rằng đoạn cao hơn là nhanh hơn. Phải nhìn độ dốc.'},
    {t:'Tính toán từ đồ thị, bảng số liệu',ids:['v','s1','ng','v2','tb','tl','ca','d2'],
     nhan:'Hỏi tốc độ, quãng đường, thời gian nghỉ, khoảng cách hai xe.',
     cach:['Đọc toạ độ hai đầu đoạn thẳng cần tính.','Lấy hiệu quãng đường, hiệu thời gian.','Chia để có tốc độ.'],
     vd:{de:'Đoạn BC đi từ (2 h; 80 km) đến (3 h; 120 km). Tính tốc độ trên đoạn này.',giai:['s = 120 − 80 = 40 km, t = 1 h.','v = 40 km/h.']},
     sai:'Lấy 120 : 3 cho đoạn BC. Đó là tốc độ trung bình tính từ đầu.'},
  ],
  giai:{v:'Chọn một điểm trên đồ thị, đọc s và t.',s1:'Từ thời điểm đã cho kẻ thẳng lên gặp đồ thị rồi đọc quãng đường.',ng:'Tìm đoạn nằm ngang rồi trừ hai thời điểm.',v2:'Lấy quãng đường đi thêm chia thời gian đi thêm.',tb:'Lấy cả quãng đường chia cả thời gian, kể cả lúc nghỉ.',tl:'Tính tốc độ từ bảng trước.',ca:'Đọc đồ thị để tính tốc độ từng xe.'},
},7);
