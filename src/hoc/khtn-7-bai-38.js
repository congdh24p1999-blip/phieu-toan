/* Bài học: Khoa học tự nhiên 7, Bài 38. Thực hành: Quan sát, mô tả sự sinh trưởng và phát triển ở một số sinh vật */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(38,{
  moTa:'Trồng cây, đo chiều cao, quan sát vòng đời động vật và ghi chép để thấy sinh trưởng, phát triển.',
  mucTieu:['Nêu được các bước theo dõi sự lớn lên của cây.','Lập được bảng và tính được độ tăng chiều cao.','Nhận ra được dấu hiệu sinh trưởng và phát triển.'],
  lyThuyet:[
    {t:'Theo dõi cây đậu',
     h:'<ol><li>Gieo hạt đã nảy mầm vào chậu đất ẩm, để nơi đủ sáng.</li><li>Tưới bằng vòi phun sương hằng ngày.</li><li>Cứ vài ngày đo chiều cao thân bằng <b>thước có vạch mm</b>, đếm số lá.</li><li>Ghi vào bảng cùng ngày đo.</li></ol>',
     hoi:{q:'Đo chiều cao cây con nên dùng',o:['cân','nhiệt kế','thước có vạch chia đến mm','kính lúp'],d:2,g:'Cây con lớn thêm mỗi ngày một ít nên cần thước chia nhỏ.'}},
    {t:'Xử lí số liệu',
     h:giua('Độ tăng = chiều cao lần sau − chiều cao lần trước')+giua('Tăng trung bình mỗi ngày = độ tăng : số ngày')+'<p>Nên theo dõi nhiều cây rồi lấy trung bình để kết quả đáng tin hơn.</p>',
     saiHay:'Mỗi lần đo ở một chỗ khác nhau. Phải đo từ mặt đất đến đỉnh ngọn, lần nào cũng vậy.',
     hoi:{q:'Ngày 3 cây cao 5 cm, ngày 9 cao 11 cm. Mỗi ngày tăng trung bình',o:['1 cm','6 cm','11 cm','0,5 cm'],d:0,g:'(11 − 5) : (9 − 3) = 1.'}},
    {t:'Quan sát động vật',
     h:'<p>Xem băng hình hoặc nuôi quan sát vòng đời của gà, ếch, bướm, muỗi. Ghi lại hình dạng ở mỗi giai đoạn.</p><p>Gà con nở ra đã giống gà trưởng thành. Sâu bướm thì <b>khác hẳn</b> con bướm, phải qua giai đoạn nhộng.</p>',
     hoi:{q:'Con non khác hẳn con trưởng thành gặp ở',o:['gà','mèo','lợn','bướm'],d:3,g:'Sâu và bướm khác nhau hoàn toàn.'}},
  ],
  nhoNhanh:[['Đo cây','Từ mặt đất đến đỉnh ngọn'],['Dụng cụ','Thước có vạch mm'],['Tưới cây con','Phun sương'],['Độ tăng','Lần sau trừ lần trước'],['Phát triển','Ra lá, ra hoa, mọc chân'],['Bướm','Sâu khác hẳn con trưởng thành']],
  dang:[
    {t:'Cách làm và nhận xét kết quả',ids:['th','zg','zp','zc','zd'],
     nhan:'Hỏi dụng cụ, mục đích thao tác, dấu hiệu là sinh trưởng hay phát triển.',
     cach:['Số đo tăng: sinh trưởng.','Bộ phận mới xuất hiện: phát triển.'],
     vd:{de:'Vì sao tưới bằng vòi phun sương?',giai:['Nước rơi nhẹ, làm ẩm đất.','Không làm bật gốc cây non.']},
     sai:'Chỉ theo dõi một cây rồi kết luận cho tất cả.'},
    {t:'Tính độ tăng chiều cao',ids:['do'],
     nhan:'Cho bảng chiều cao theo ngày.',
     cach:['Chọn đúng hai lần đo đề hỏi.','Trừ hai chiều cao, chia số ngày nếu hỏi trung bình.'],
     vd:{de:'Ngày 2: 4 cm, ngày 6: 9 cm, ngày 10: 16 cm. Từ ngày 6 đến ngày 10 tăng bao nhiêu?',giai:['16 − 9 = 7 cm.']},
     sai:'Lấy nhầm lần đo đầu tiên khi đề hỏi giữa hai ngày khác.'},
  ],
  giai:{do:'Lấy chiều cao lần sau trừ chiều cao lần trước.',zp:'Phân biệt thay đổi số đo với sự xuất hiện bộ phận mới. =>'},
},7);
