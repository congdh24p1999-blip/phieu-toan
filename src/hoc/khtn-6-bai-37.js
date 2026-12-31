/* Bài học: Khoa học tự nhiên 6, Bài 37. Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(37,{
  moTa:'Quan sát động vật ngoài thiên nhiên: dụng cụ, cách làm an toàn, cách di chuyển và ghi chép.',
  mucTieu:['Chọn được dụng cụ quan sát phù hợp.','Nêu được quy tắc an toàn, bảo vệ sinh vật.','Nhận ra nhóm và cách di chuyển của động vật.'],
  lyThuyet:[
    {t:'Chuẩn bị',
     h:y([['Ống nhòm','xem chim ở xa'],['Kính lúp','xem kiến, sâu bọ nhỏ'],['Vợt','bắt bướm, chuồn chuồn'],['Hộp có lỗ thoáng, máy ảnh, sổ','giữ tạm, ghi lại']]),
     hoi:{q:'Để xem chim trên ngọn cây cao nên dùng',o:['kính lúp','ống nhòm','kính hiển vi','vợt'],d:1,g:'Chim ở xa, không thể lại gần.'}},
    {t:'Quy tắc khi quan sát',
     h:'<p>Đi theo nhóm, giữ yên lặng, mặc quần áo dài, đội mũ. Không chạm vào con vật lạ. Quan sát xong thì <b>thả lại</b> nơi đã bắt. Ghi tên, nơi sống, số lượng, đặc điểm.</p>',
     saiHay:'Bắt hết con vật gặp được đem về nhà.',
     hoi:{q:'Sau khi quan sát chuồn chuồn bắt được, em nên',o:['ép khô','đem bán','thả lại chỗ cũ','bỏ vào túi kín'],d:2,g:'Bảo vệ sinh vật và môi trường sống.'}},
    {t:'Di chuyển và thích nghi',
     h:bang(['Động vật','Cách di chuyển'],[['Chim, bướm','bay bằng cánh'],['Cá','bơi bằng vây'],['Ếch, châu chấu','nhảy'],['Ốc sên','bò chậm nhờ chân ở mặt bụng'],['Rắn','trườn']])+'<p>Bọ que giống cành khô, châu chấu màu xanh lá: giúp <b>lẩn tránh kẻ thù</b>.</p>',
     hoi:{q:'Thân bọ que giống cành cây khô giúp nó',o:['lẩn tránh kẻ thù','bay nhanh','quang hợp','bơi giỏi'],d:0,g:'Kẻ thù khó nhận ra nó.'}},
  ],
  nhoNhanh:[['Ống nhòm','Xem vật ở xa'],['Kính lúp','Xem vật nhỏ'],['Vợt','Bắt bướm, chuồn chuồn'],['Quan sát xong','Thả lại nơi cũ'],['Ốc sên','Bò bằng chân bụng'],['Màu sắc giống môi trường','Lẩn tránh kẻ thù']],
  dang:[
    {t:'Dụng cụ, thao tác, an toàn',ids:['th','dc','zc','zd'],
     nhan:'Hỏi dụng cụ phù hợp, việc nên và không nên làm.',
     cach:['Vật xa: ống nhòm. Vật nhỏ: kính lúp. Bay nhanh: vợt.','Chọn việc không làm hại sinh vật, không gây nguy hiểm.'],
     vd:{de:'Gặp tổ ong khi đi quan sát, nên làm gì?',giai:['Ong có thể đốt.','Đứng xa, giữ yên lặng, báo thầy cô.']},
     sai:'Hò hét để con vật chạy ra.'},
    {t:'Phân nhóm, cách di chuyển',ids:['zg','zp'],
     nhan:'Cho dãy động vật, hỏi số con có xương sống hoặc cách di chuyển.',
     cach:['Có xương sống: cá, lưỡng cư, bò sát, chim, thú.'],
     vd:{de:'Trong: giun đất, ếch, chim sẻ, kiến, có mấy con có xương sống?',giai:['Giun đất, kiến không có xương sống.','Có 2 con.']},
     sai:'Bỏ sót thằn lằn, ếch vì chúng nhỏ.'},
  ],
  giai:{zp:'Tìm các con thuộc cá, lưỡng cư, bò sát, chim, thú. =>'},
},6);
