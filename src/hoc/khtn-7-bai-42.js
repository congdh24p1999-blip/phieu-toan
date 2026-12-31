/* Bài học: Khoa học tự nhiên 7, Bài 42. Cơ thể sinh vật là một thể thống nhất */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(42,{
  moTa:'Tế bào, cơ thể và môi trường liên hệ chặt chẽ; các hoạt động sống phối hợp thành một thể thống nhất.',
  mucTieu:['Nêu được mối quan hệ giữa tế bào, cơ thể và môi trường.','Chỉ ra được sự phối hợp giữa các hoạt động sống.','Giải thích được tình huống về sức khoẻ.'],
  lyThuyet:[
    {t:'Tế bào, cơ thể, môi trường',
     h:'<p>Tế bào là đơn vị cấu tạo và chức năng của cơ thể. Môi trường cung cấp chất cho cơ thể, cơ thể đưa đến từng tế bào; tế bào trả chất thải ra để cơ thể thải ra môi trường.</p><p>Ở sinh vật đơn bào, một tế bào làm mọi việc của cơ thể.</p>',
     hoi:{q:'Đơn vị cấu tạo và chức năng của cơ thể sống là',o:['mô','tế bào','cơ quan','hệ cơ quan'],d:1,g:'Mọi hoạt động sống đều dựa trên hoạt động của tế bào.'}},
    {t:'Các hoạt động sống liên quan với nhau',
     h:y([['Trao đổi chất và chuyển hoá năng lượng','cung cấp nguyên liệu, năng lượng cho mọi hoạt động khác'],['Sinh trưởng, phát triển','nhờ trao đổi chất; lớn đến mức nào đó mới sinh sản được'],['Sinh sản','tạo thế hệ mới, duy trì loài'],['Cảm ứng','giúp cơ thể thích nghi với môi trường']])+'<p>Một hoạt động bị rối loạn thì các hoạt động khác cũng bị ảnh hưởng.</p>',
     hoi:{q:'Một con vật thiếu ăn lâu ngày sẽ',o:['chỉ ảnh hưởng tiêu hoá','sinh sản tốt hơn','lớn nhanh hơn','chậm lớn và sinh sản kém'],d:3,g:'Thiếu nguyên liệu và năng lượng cho mọi hoạt động.'}},
    {t:'Phối hợp khi vận động',
     h:'<p>Khi chạy: cơ co mạnh cần nhiều năng lượng → thở nhanh để lấy thêm oxygen → tim đập nhanh để đưa oxygen, chất dinh dưỡng đến cơ → toát mồ hôi để toả nhiệt.</p><p>Khi lạnh: run lên để sinh nhiệt, mạch máu dưới da co lại để giữ nhiệt.</p>',
     saiHay:'Xét riêng từng cơ quan. Khi chạy, nhiều hệ cơ quan cùng thay đổi một lúc.',
     hoi:{q:'Khi ta chạy, nhịp thở và nhịp tim',o:['cùng tăng','cùng giảm','nhịp thở tăng, nhịp tim giảm','không đổi'],d:0,g:'Hai hệ phối hợp để đưa đủ oxygen đến cơ.'}},
  ],
  nhoNhanh:[['Tế bào','Đơn vị cấu tạo, chức năng'],['Trao đổi chất','Nền tảng của mọi hoạt động sống'],['Khi chạy','Thở nhanh, tim nhanh, ra mồ hôi'],['Khi lạnh','Run để sinh nhiệt'],['Một phần bị hỏng','Cả cơ thể bị ảnh hưởng'],['Phòng béo phì','Ăn cân đối, vận động đều']],
  dang:[
    {t:'Sự thống nhất của cơ thể',ids:['tn','lq','zg','zk','zc','zd'],
     nhan:'Hỏi hiện tượng thuộc hoạt động sống nào, các cơ quan phối hợp ra sao.',
     cach:['Gọi tên hoạt động sống: trao đổi chất, sinh trưởng, sinh sản hay cảm ứng.','Tìm nguyên nhân và kết quả theo chuỗi.'],
     vd:{de:'Vì sao ăn thiếu chất lại hay ốm?',giai:['Thiếu nguyên liệu tạo tế bào và chất chống bệnh.','Sức đề kháng giảm.']},
     sai:'Coi các hoạt động sống là độc lập với nhau.'},
  ],
  giai:{},
},7);
