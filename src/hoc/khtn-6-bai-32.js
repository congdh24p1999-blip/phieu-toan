/* Bài học: Khoa học tự nhiên 6, Bài 32. Nấm */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(32,{
  moTa:'Đặc điểm của nấm, nấm đảm và nấm túi, vai trò, bệnh do nấm và cách phòng.',
  mucTieu:['Nêu được đặc điểm và hình dạng của nấm.','Phân biệt nấm đảm, nấm túi.','Kể được vai trò, bệnh do nấm và cách phòng.'],
  lyThuyet:[
    {t:'Đặc điểm của nấm',
     h:'<p>Nấm là sinh vật <b>nhân thực</b>, đơn bào (nấm men) hoặc đa bào (nấm rơm), <b>dị dưỡng</b>, sinh sản bằng <b>bào tử</b>. Nấm thích nơi ấm, ẩm.</p>'+y([['Nấm đảm','bào tử ở trên đảm: nấm rơm, nấm hương, nấm sò, linh chi'],['Nấm túi','bào tử nằm trong túi: nấm men, một số nấm mốc']]),
     hoi:{q:'Nấm khác thực vật ở chỗ',o:['sống trên cạn','có tế bào','không có diệp lục','sinh sản được'],d:2,g:'Không có diệp lục nên nấm không quang hợp.'}},
    {t:'Vai trò',
     h:y([['Trong tự nhiên','phân giải xác sinh vật, làm sạch môi trường'],['Làm thức ăn','nấm rơm, nấm hương'],['Chế biến','nấm men làm bánh mì, rượu, bia; nấm mốc làm tương'],['Làm thuốc','kháng sinh penicillin, linh chi']])+'<p>Địa y là dạng cộng sinh giữa nấm và tảo hoặc vi khuẩn lam.</p>',
     saiHay:'Ăn nấm dại lạ vì thấy đẹp. Nhiều nấm độc có màu sặc sỡ, cũng có loại trông rất bình thường.',
     hoi:{q:'Bột mì nở phồng khi làm bánh là nhờ',o:['nấm men','nấm rơm','vi khuẩn lao','tảo'],d:0,g:'Nấm men sinh ra khí carbon dioxide.'}},
    {t:'Bệnh do nấm',
     h:y([['Ở người','hắc lào, lang ben, nước ăn chân'],['Ở cây, quả','mốc cam, mốc lá']])+'<p>Phòng bệnh: giữ da khô, sạch, không dùng chung khăn, quần áo với người bệnh; giữ đồ dùng khô ráo.</p>',
     hoi:{q:'Bệnh nào do nấm gây ra?',o:['Sởi','Lao phổi','Cúm','Lang ben'],d:3,g:'Sởi, cúm do virus, lao do vi khuẩn.'}},
  ],
  nhoNhanh:[['Nấm','Nhân thực, dị dưỡng'],['Sinh sản','Bằng bào tử'],['Nấm đảm','Nấm rơm, nấm hương, linh chi'],['Nấm túi','Nấm men'],['Bệnh do nấm','Hắc lào, lang ben, nước ăn chân'],['Địa y','Nấm cộng sinh với tảo']],
  dang:[
    {t:'Đặc điểm, phân loại, vai trò của nấm',ids:['na','bq','zq','mr'],
     nhan:'Hỏi nấm khác thực vật thế nào, nấm nào là nấm đảm, công dụng.',
     cach:['Nấm có mũ, cuống thường là nấm đảm.','Nấm men và nhiều nấm mốc là nấm túi.'],
     vd:{de:'Trong: nấm men, nấm sò, nấm hương, có mấy nấm đảm?',giai:['Nấm men là nấm túi.','Có 2 nấm đảm.']},
     sai:'Xếp nấm vào nhóm tự dưỡng.'},
    {t:'Bệnh do nấm và cách phòng',ids:['ud','zp','zc'],
     nhan:'Cho dãy bệnh, hỏi bệnh nào do nấm; cách phòng.',
     cach:['Bệnh ngoài da, ngứa, thành mảng: thường do nấm.','Loại cúm, sởi, thuỷ đậu (virus), tả, lao (vi khuẩn).'],
     vd:{de:'Vì sao phải lau khô kẽ chân sau khi tắm?',giai:['Nấm phát triển mạnh ở nơi ẩm.','Giữ khô để tránh nước ăn chân.']},
     sai:'Coi thuỷ đậu là bệnh do nấm vì nó ở ngoài da.'},
  ],
  giai:{zp:'Loại các bệnh do virus và vi khuẩn. =>',zq:'Nấm men và nấm mốc làm tương là nấm túi. =>'},
},6);
