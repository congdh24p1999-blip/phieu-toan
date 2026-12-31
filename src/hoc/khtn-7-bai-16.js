/* Bài học: Khoa học tự nhiên 7, Bài 16. Sự phản xạ ánh sáng */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(16,{
  sim:'kh-phanxa',
  moTa:'Định luật phản xạ ánh sáng, cách tính góc tới, góc phản xạ và phân biệt phản xạ với phản xạ khuếch tán.',
  mucTieu:['Phát biểu được định luật phản xạ ánh sáng.','Tính được các góc khi tia sáng gặp gương phẳng.','Phân biệt được phản xạ và phản xạ khuếch tán.'],
  lyThuyet:[
    {t:'Các tên gọi',
     h:'<p>Tia sáng gặp bề mặt nhẵn bóng bị hắt trở lại, đó là phản xạ ánh sáng.</p>'+y([['SI','tia tới; I là điểm tới'],['IR','tia phản xạ'],['IN','pháp tuyến, vuông góc với gương tại I'],['Góc SIN = i','góc tới'],['Góc NIR = i′','góc phản xạ'],['Mặt phẳng tới','chứa tia tới và pháp tuyến']]),
     saiHay:'Lấy góc giữa tia tới và mặt gương làm góc tới. Góc tới tính với <b>pháp tuyến</b>.',
     hoi:{q:'Tia tới hợp với mặt gương góc 30°. Góc tới bằng',o:['30°','90°','120°','60°'],d:3,g:'90° − 30° = 60°.'}},
    {t:'Định luật phản xạ ánh sáng',
     h:'<ul><li>Tia phản xạ nằm trong mặt phẳng tới.</li><li>Góc phản xạ bằng góc tới.</li></ul>'+giua('$i′ = i$')+'<p>Góc giữa tia tới và tia phản xạ bằng $2i$. Chiếu vuông góc với gương thì i = 0, tia sáng quay lại theo đường cũ.</p>',
     hoi:{q:'Góc tới 35° thì góc giữa tia tới và tia phản xạ là',o:['70°','35°','55°','145°'],d:0,g:'35° + 35° = 70°.'}},
    {t:'Phản xạ và phản xạ khuếch tán',
     h:y([['Phản xạ','bề mặt nhẵn như gương, mặt nước lặng; các tia phản xạ theo cùng một hướng, nhìn thấy ảnh'],['Phản xạ khuếch tán','bề mặt gồ ghề như tường, giấy, mặt nước gợn sóng; các tia hắt theo mọi hướng, không thấy ảnh']])+'<p>Nhờ phản xạ khuếch tán mà ta nhìn thấy các vật từ nhiều phía. Ở từng điểm nhỏ, định luật phản xạ vẫn đúng.</p>',
     hoi:{q:'Không soi được bóng mình trên tờ giấy trắng vì',o:['giấy không phản xạ ánh sáng','giấy phát sáng','mặt giấy gây phản xạ khuếch tán','giấy trong suốt'],d:2,g:'Mặt giấy không nhẵn, các tia bị hắt theo mọi hướng.'}},
  ],
  nhoNhanh:[['Định luật','$i′ = i$'],['Góc tới','Tính với pháp tuyến'],['Biết góc với gương','Lấy 90° trừ đi'],['Góc giữa hai tia','$2i$'],['Chiếu vuông góc','Quay lại đường cũ'],['Bề mặt gồ ghề','Phản xạ khuếch tán']],
  dang:[
    {t:'Tên gọi, định luật, phản xạ khuếch tán',ids:['dl','kt','go','mp','vg','ho','ma','te','chon','dem','d1'],
     nhan:'Hỏi khái niệm, chọn tia phản xạ đúng trong hình, giải thích vì sao thấy ảnh.',
     cach:['Kẻ pháp tuyến trước.','Tia phản xạ ở phía bên kia pháp tuyến, góc bằng góc tới.'],
     vd:{de:'Vì sao mặt hồ phẳng lặng soi được bóng cây?',giai:['Mặt nước phẳng như gương.','Các tia phản xạ theo cùng hướng nên thấy ảnh.']},
     sai:'Cho rằng phản xạ khuếch tán không tuân theo định luật phản xạ.'},
    {t:'Tính góc',ids:['gp','gg','sr','ng','gsr','qu','ha','d2','d3'],
     nhan:'Cho một góc, hỏi góc tới, góc phản xạ, góc giữa hai tia, có khi quay gương.',
     cach:['Xem góc đề cho tính với gương hay với pháp tuyến.','Nếu với gương: i = 90° − góc đó.','Góc giữa hai tia = 2i.'],
     vd:{de:'Tia tới và tia phản xạ tạo góc 80°. Tia tới hợp với gương góc bao nhiêu?',giai:['i = 80° : 2 = 40°.','Góc với gương: 90° − 40° = 50°.']},
     sai:'Quên chia 2 khi biết góc giữa hai tia.'},
  ],
  giai:{gp:'Áp dụng định luật phản xạ.',gg:'Góc đề cho là góc với mặt gương, đổi ra góc tới.',sr:'Góc giữa hai tia bằng tổng góc tới và góc phản xạ.',ng:'Góc tới bằng nửa góc giữa hai tia.',gsr:'Đổi ra góc tới rồi nhân 2.',qu:'Tính góc tới mới trước.',ha:'Vẽ hình, lần lượt xét từng gương.'},
},7);
