/* Bài học: Khoa học tự nhiên 8, Bài 34. Hệ hô hấp ở người */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(34,{
  moTa:'Cấu tạo, chức năng hệ hô hấp, trao đổi khí, tác hại của khói thuốc lá và hô hấp nhân tạo.',
  mucTieu:['Kể được các cơ quan của hệ hô hấp.','Mô tả được sự trao đổi khí ở phổi và ở tế bào.','Nêu được tác hại của thuốc lá và cách sơ cứu người ngừng thở.'],
  lyThuyet:[
    {t:'Các cơ quan hô hấp',
     h:y([['Đường dẫn khí','mũi, họng, thanh quản, khí quản, phế quản: dẫn khí, làm <b>ấm, ẩm, sạch</b> không khí'],['Hai lá phổi','có hàng triệu <b>phế nang</b> bọc bởi mao mạch dày đặc, là nơi trao đổi khí']])+'<p>Hít vào: cơ liên sườn ngoài và cơ hoành co, lồng ngực rộng ra. Thở ra: các cơ dãn, lồng ngực thu lại.</p>',
     hoi:{q:'Nơi trao đổi khí giữa không khí và máu là',o:['khí quản','phế nang','thanh quản','mũi'],d:1,g:'Phế nang có thành mỏng, nhiều mao mạch.'}},
    {t:'Trao đổi khí',
     h:'<p>Khí khuếch tán từ nơi có nồng độ <b>cao</b> tới nơi có nồng độ <b>thấp</b>.</p>'+y([['Ở phổi','O2 từ phế nang vào máu, CO2 từ máu ra phế nang'],['Ở tế bào','O2 từ máu vào tế bào, CO2 từ tế bào vào máu']]),
     saiHay:'Nhớ ngược chiều O2 ở phổi. Phổi lấy O2 cho máu.',
     hoi:{q:'Ở tế bào, khí CO2 đi',o:['từ máu vào tế bào','từ phế nang vào máu','không di chuyển','từ tế bào vào máu'],d:3,g:'Tế bào hô hấp tạo ra CO2.'}},
    {t:'Bảo vệ hệ hô hấp',
     h:'<ul><li><b>Khói thuốc lá:</b> CO chiếm chỗ của O2 trong hồng cầu, nicotine gây nghiện, tar gây ung thư phổi.</li><li>Đeo khẩu trang nơi bụi, giữ vệ sinh, trồng cây, tập thở sâu. Thở sâu giúp nhiều khí mới tới phế nang hơn.</li><li><b>Người ngừng thở:</b> khai thông đường thở, hô hấp nhân tạo (hà hơi thổi ngạt), kết hợp ấn tim nếu tim ngừng, gọi 115.</li></ul>',
     hoi:{q:'Khí CO trong khói thuốc gây hại vì',o:['chiếm chỗ của O2 trong hồng cầu','làm sạch phổi','tăng lượng O2 trong máu','diệt vi khuẩn'],d:0,g:'Máu chở được ít oxygen hơn.'}},
  ],
  nhoNhanh:[['Phế nang','Nơi trao đổi khí'],['Ở phổi','O2 vào máu, CO2 ra ngoài'],['Ở tế bào','O2 vào tế bào, CO2 vào máu'],['Hít vào','Cơ hoành co, lồng ngực rộng ra'],['CO','Chiếm chỗ O2 trong hồng cầu'],['Thở sâu','Nhiều khí tới phế nang hơn']],
  dang:[
    {t:'Cấu tạo, trao đổi khí, bảo vệ hô hấp',ids:['hh','tl','sc','zg'],
     nhan:'Hỏi chức năng, chiều đi của khí, tác hại khói thuốc, sơ cứu.',
     cach:['Khí luôn đi từ nơi nồng độ cao tới nơi nồng độ thấp.','Sơ cứu: thông đường thở trước, thổi ngạt sau.'],
     vd:{de:'Vì sao nên thở bằng mũi?',giai:['Mũi có lông, chất nhầy, nhiều mao mạch.','Không khí được làm sạch, ấm, ẩm trước khi vào phổi.']},
     sai:'Dốc ngược nạn nhân đuối nước quá lâu, làm chậm hô hấp nhân tạo.'},
    {t:'Tính lượng khí hô hấp',ids:['tk','hi'],
     nhan:'Cho số nhịp thở và thể tích mỗi nhịp.',
     cach:['Khí hít vào mỗi phút = số nhịp · thể tích mỗi nhịp.','Khí tới phế nang: lấy thể tích mỗi nhịp trừ phần nằm ở đường dẫn khí trước khi nhân.'],
     vd:{de:'Thở 15 nhịp mỗi phút, mỗi nhịp 500 mL, 150 mL ở đường dẫn khí. Tính khí tới phế nang mỗi phút.',giai:['15 · (500 − 150) = 5 250 mL = 5,25 L.']},
     sai:'Chỉ trừ 150 mL một lần cho cả phút.'},
  ],
  giai:{tk:'Nhân số nhịp với thể tích mỗi nhịp rồi đổi ra lít.',hi:'Trừ phần khí nằm ở đường dẫn khí trong mỗi nhịp.'},
},8);
