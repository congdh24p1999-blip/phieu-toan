/* Bài học: Khoa học tự nhiên 6, Bài 30. Nguyên sinh vật */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(30,{
  moTa:'Đặc điểm, hình dạng của nguyên sinh vật như trùng roi, trùng giày, tảo; vai trò và bệnh sốt rét, kiết lị.',
  mucTieu:['Nhận biết được vài nguyên sinh vật qua đặc điểm.','Nêu được vai trò của nguyên sinh vật.','Nêu được nguyên nhân, cách phòng sốt rét và kiết lị.'],
  lyThuyet:[
    {t:'Đặc điểm chung',
     h:'<p>Đa số là <b>đơn bào, nhân thực</b>, kích thước rất nhỏ, sống ở nơi có nước hoặc trong cơ thể sinh vật khác.</p>'+bang(['Đại diện','Đặc điểm'],[['Trùng roi','có roi, có lục lạp, màu xanh'],['Trùng giày','giống đế giày, di chuyển bằng lông bơi'],['Trùng biến hình','hình dạng không cố định, dùng chân giả'],['Tảo silic, tảo lục','có diệp lục, quang hợp được']]),
     hoi:{q:'Nguyên sinh vật nào có hình dạng thay đổi liên tục?',o:['Trùng roi','Tảo silic','Trùng giày','Trùng biến hình'],d:3,g:'Nó thò chân giả ra để di chuyển.'}},
    {t:'Vai trò',
     h:y([['Tảo','tạo oxygen, làm thức ăn cho động vật dưới nước'],['Tảo xoắn, rong biển','thực phẩm, làm thạch'],['Một số sống cộng sinh','giúp san hô, mối']])+'<p>Tảo phát triển quá nhiều khi ao hồ bị ô nhiễm sẽ làm nước thiếu oxygen, cá chết.</p>',
     hoi:{q:'Trong hồ, tảo có vai trò',o:['lấy hết ánh sáng của Mặt Trời','cung cấp oxygen và thức ăn','làm nước mặn hơn','diệt cá'],d:1,g:'Tảo quang hợp nên tạo ra oxygen.'}},
    {t:'Bệnh do nguyên sinh vật',
     h:bang(['Bệnh','Tác nhân, đường lây','Phòng'],[['Sốt rét','trùng sốt rét, do <b>muỗi Anophen</b> truyền','ngủ màn, diệt muỗi, bọ gậy'],['Kiết lị','trùng kiết lị, qua <b>ăn uống</b>','ăn chín uống sôi, rửa tay']]),
     saiHay:'Nhầm muỗi truyền sốt rét với sốt xuất huyết. Sốt rét: muỗi Anophen; sốt xuất huyết: muỗi vằn.',
     hoi:{q:'Trùng kiết lị vào cơ thể người qua',o:['đường tiêu hoá','vết muỗi đốt','đường hô hấp','ánh nắng'],d:0,g:'Do thức ăn, nước uống bị nhiễm bẩn.'}},
  ],
  nhoNhanh:[['Nguyên sinh vật','Đa số đơn bào, nhân thực'],['Trùng roi','Di chuyển bằng roi'],['Trùng biến hình','Dùng chân giả'],['Sốt rét','Muỗi Anophen truyền'],['Kiết lị','Lây qua ăn uống'],['Tảo','Tạo oxygen, thức ăn']],
  dang:[
    {t:'Nhận biết nguyên sinh vật',ids:['nsv','dc','hd','zp','zg'],
     nhan:'Cho hình dạng, cách di chuyển; hoặc dãy sinh vật cần phân loại.',
     cach:['Tên có chữ “trùng” hoặc tảo đơn bào thường là nguyên sinh vật.','Nấm men là nấm, vi khuẩn thuộc giới Khởi sinh.'],
     vd:{de:'Trong: nấm men, trùng roi, vi khuẩn lao, tảo silic, có mấy nguyên sinh vật?',giai:['Nấm men là nấm, vi khuẩn lao là vi khuẩn.','Có 2: trùng roi, tảo silic.']},
     sai:'Coi nấm men là nguyên sinh vật vì nó đơn bào.'},
    {t:'Vai trò, bệnh và cách phòng',ids:['bs','sr'],
     nhan:'Hỏi vai trò của tảo, cách phòng sốt rét, kiết lị.',
     cach:['Sốt rét: chống muỗi. Kiết lị: giữ vệ sinh ăn uống.'],
     vd:{de:'Vì sao ngủ màn phòng được sốt rét?',giai:['Trùng sốt rét do muỗi truyền.','Màn ngăn muỗi đốt.']},
     sai:'Cho rằng sốt rét lây khi nói chuyện.'},
  ],
  giai:{zp:'Loại nấm và vi khuẩn. =>'},
},6);
