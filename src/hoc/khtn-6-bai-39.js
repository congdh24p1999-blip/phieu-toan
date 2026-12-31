/* Bài học: Khoa học tự nhiên 6, Bài 39. Tìm hiểu sinh vật ngoài thiên nhiên */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(39,{
  moTa:'Chuẩn bị và cách tìm hiểu sinh vật ngoài thiên nhiên, làm bộ sưu tập ảnh, vai trò và đặc điểm thích nghi.',
  mucTieu:['Biết chuẩn bị dụng cụ và giữ an toàn.','Nhận ra nhóm của sinh vật gặp được.','Nêu được vai trò, đặc điểm thích nghi của sinh vật.'],
  lyThuyet:[
    {t:'Chuẩn bị và giữ an toàn',
     h:y([['Dụng cụ','kính lúp, ống nhòm, panh kẹp, găng tay, máy ảnh, sổ ghi'],['An toàn','đi theo nhóm, giày kín, mũ, không nếm quả lạ'],['Panh, găng tay','giữ con vật có thể đốt, cắn']]),
     hoi:{q:'Dùng panh kẹp khi quan sát sâu róm để',o:['sâu không chạy','không bị lông sâu gây ngứa','sâu lớn nhanh','chụp ảnh đẹp'],d:1,g:'Lông sâu róm gây ngứa, rát.'}},
    {t:'Quan sát và ghi chép',
     h:'<p>Chụp ảnh, ghi: tên (hoặc đặt tạm), nơi gặp, đặc điểm, nhóm phân loại, vai trò. Làm bộ sưu tập <b>bằng ảnh</b> thay vì ép xác.</p><p>Ra về nhớ <b>thu gom rác</b>, thả lại động vật.</p>',
     saiHay:'Hái nhiều hoa, bắt nhiều côn trùng để có bộ sưu tập đẹp.',
     hoi:{q:'Cách làm bộ sưu tập thân thiện nhất là',o:['ép nhiều hoa hiếm','ướp xác bướm','bắt chim non','chụp ảnh rồi ghi chú'],d:3,g:'Sinh vật không bị hại.'}},
    {t:'Vai trò và thích nghi',
     h:bang(['Sinh vật','Vai trò, đặc điểm'],[['Ong, bướm','thụ phấn cho hoa'],['Chim, sóc','phát tán hạt'],['Giun đất','làm đất tơi xốp'],['Bèo, hoa súng','thân, lá có khoang khí nên nổi trên nước'],['Xương rồng','lá thành gai, bớt mất nước']]),
     hoi:{q:'Chim ăn quả giúp cây bằng cách',o:['phát tán hạt đi xa','làm rụng lá','quang hợp hộ cây','hút nước cho cây'],d:0,g:'Hạt theo phân chim rơi xuống nơi khác.'}},
  ],
  nhoNhanh:[['Panh, găng tay','Giữ con vật dễ gây ngứa, đốt'],['Bộ sưu tập','Nên làm bằng ảnh'],['Rác','Thu gom, bỏ đúng nơi'],['Ong, bướm','Thụ phấn'],['Chim','Phát tán hạt'],['Hạt trần','Hạt lộ trên vảy nón']],
  dang:[
    {t:'Chuẩn bị, thao tác, ý thức bảo vệ',ids:['th','rac','zg','zd'],
     nhan:'Hỏi dụng cụ dùng làm gì, việc nên làm.',
     cach:['Ưu tiên việc an toàn cho mình và không hại sinh vật.'],
     vd:{de:'Gặp quả mọng lạ, có nên nếm thử?',giai:['Có thể là quả độc.','Không nếm, chỉ chụp ảnh.']},
     sai:'Đi một mình vào rừng để quan sát yên tĩnh.'},
    {t:'Phân nhóm, vai trò, thích nghi',ids:['zk','zc'],
     nhan:'Hỏi sinh vật thuộc nhóm nào, có ích gì.',
     cach:['Áp dụng dấu hiệu nhóm đã học: nón, hoa, lông vũ, chân khớp.'],
     vd:{de:'Cây có lá hình kim, hạt nằm trên vảy nón thuộc ngành nào?',giai:['Hạt lộ, không có quả.','Ngành Hạt trần.']},
     sai:'Cho rằng con vật nhỏ như giun không có ích.'},
  ],
  giai:{},
},6);
