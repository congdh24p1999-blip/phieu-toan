/* Bài học: Khoa học tự nhiên 8, Bài 14. Thực hành xác định khối lượng riêng */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(14,{
  moTa:'Đo khối lượng, thể tích để tìm khối lượng riêng của khối hộp, chất lỏng và vật không đều.',
  mucTieu:['Chọn đúng dụng cụ cho từng loại vật.','Nêu được trình tự đo và tính khối lượng riêng.','Giải thích được một số sai số thường gặp.'],
  lyThuyet:[
    {t:'Nguyên tắc chung',
     h:'<p>Cần đo <b>hai đại lượng</b>: khối lượng bằng cân, thể tích bằng thước hoặc ống đong. Rồi tính $D = [m|V]$. Nên đo nhiều lần và lấy <b>giá trị trung bình</b>.</p>'+y([['Khối hộp chữ nhật','đo ba cạnh, $V = a*b*c$'],['Chất lỏng','cân ống đong rỗng, cân ống có chất lỏng, trừ nhau'],['Vật không đều, chìm trong nước','đo thể tích nước dâng lên']]),
     hoi:{q:'Để đo thể tích hòn sỏi ta dùng',o:['thước thẳng','cân','nhiệt kế','ống đong có nước'],d:3,g:'Hòn sỏi có hình dạng không đều.'}},
    {t:'Đo thể tích vật không đều',
     h:'<ol><li>Rót nước vào ống đong, đọc thể tích $V_1$.</li><li>Buộc chỉ, thả nhẹ cho vật <b>chìm hẳn</b>, đọc $V_2$.</li><li>$V = V_2 − V_1$.</li></ol><p>Đọc số khi mắt ngang với đáy mặt cong của nước.</p>',
     hoi:{q:'Nước ở vạch 50 cm³, thả sỏi vào thì lên 65 cm³. Thể tích sỏi là',o:['65 cm³','15 cm³','115 cm³','50 cm³'],d:1,g:'65 − 50 = 15.'}},
    {t:'Sai số thường gặp',
     h:y([['Cân sỏi khi còn ướt','khối lượng lớn hơn thật nên $D$ lớn hơn thật'],['Nước bắn ra ngoài khi thả','thể tích đo được nhỏ hơn thật nên $D$ lớn hơn thật'],['Sỏi chưa chìm hết','thể tích nhỏ hơn thật nên $D$ lớn hơn thật']]),
     saiHay:'Thả sỏi vào nước trước rồi mới cân. Nên cân khi sỏi còn khô.',
     hoi:{q:'Vì sao nên cân hòn sỏi trước khi thả vào nước?',o:['Để sỏi khô, khối lượng đúng','Để nước không bẩn','Để cân không hỏng','Vì sỏi tan trong nước'],d:0,g:'Nước bám vào làm khối lượng tăng.'}},
  ],
  nhoNhanh:[['Khối hộp','Thước và cân'],['Sỏi','Cân, ống đong, nước'],['Chất lỏng','Cân và ống đong'],['Thể tích sỏi','Mực nước sau trừ mực nước trước'],['Đo trực tiếp chất lỏng','Tỉ trọng kế']],
  dang:[
    {t:'Dụng cụ, trình tự, sai số',ids:['dc','tn','tn1','tn2','tn3','tn4','tn5','ttk','tndem','tnd1','tnd2'],
     nhan:'Hỏi cần dụng cụ gì, làm theo thứ tự nào, kết quả lệch ra sao.',
     cach:['Xác định vật thuộc loại nào: khối hộp, chất lỏng, vật không đều.','Sai số: xem $m$ hay $V$ bị lệch, rồi suy ra $D$ qua phép chia.'],
     vd:{de:'Đo thể tích sỏi bị nhỏ hơn thật. $D$ tính được thế nào?',giai:['$D = [m|V]$, mẫu số nhỏ hơn nên $D$ lớn hơn thật.']},
     sai:'Nghĩ thể tích đo nhỏ thì $D$ cũng nhỏ.'},
    {t:'Tính từ số liệu đo',ids:['tnV','tnsoi','tnnuoc','tngo','tntb','tntran'],
     nhan:'Cho số chỉ của cân và vạch nước.',
     cach:['Thể tích sỏi: lấy hiệu hai mực nước.','Khối lượng chất lỏng: lấy hiệu hai lần cân.','Thay vào công thức.'],
     vd:{de:'Ống đong rỗng 100 g, có 50 mL dầu thì nặng 140 g. Tính $D$ của dầu.',giai:['Khối lượng dầu: 40 g.','$D$ = 40 : 50 = 0,8 g/mL.']},
     sai:'Quên trừ khối lượng ống đong rỗng.'},
  ],
  giai:{tnV:'Lấy mực nước sau trừ mực nước trước.',tnsoi:'Tìm thể tích sỏi từ hai mực nước.',tnnuoc:'Trừ khối lượng ống rỗng.',tngo:'Nhân ba cạnh để có thể tích.',tntb:'Tính thể tích trung bình trước.',tntran:'Tính khối lượng nước tràn ra, từ đó suy ra thể tích vật.'},
},8);
