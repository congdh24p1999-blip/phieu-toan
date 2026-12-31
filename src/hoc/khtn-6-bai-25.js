/* Bài học: Khoa học tự nhiên 6, Bài 25. Hệ thống phân loại sinh vật */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(25,{
  moTa:'Vì sao phải phân loại, các bậc phân loại từ loài đến giới, năm giới sinh vật và cách gọi tên loài.',
  mucTieu:['Xếp được các bậc phân loại theo thứ tự.','Nêu được đặc điểm năm giới sinh vật.','Hiểu tên khoa học của loài.'],
  lyThuyet:[
    {t:'Các bậc phân loại',
     h:giua('Loài → Chi (giống) → Họ → Bộ → Lớp → Ngành → Giới')+'<p>Loài là bậc nhỏ nhất. Bậc càng lớn thì càng <b>nhiều loài</b>, các loài càng khác nhau.</p>',
     hoi:{q:'Bậc nằm ngay trên chi là',o:['loài','bộ','họ','lớp'],d:2,g:'Theo thứ tự: loài, chi, họ.'}},
    {t:'Năm giới sinh vật',
     h:bang(['Giới','Đặc điểm','Đại diện'],[['Khởi sinh','đơn bào, <b>nhân sơ</b>','vi khuẩn'],['Nguyên sinh','đa số đơn bào, nhân thực','trùng roi, tảo'],['Nấm','nhân thực, dị dưỡng, không di chuyển','nấm rơm, nấm men'],['Thực vật','đa bào, tự dưỡng nhờ quang hợp','rêu, lúa, thông'],['Động vật','đa bào, dị dưỡng, di chuyển được','ong, cá, hổ']]),
     saiHay:'Xếp nấm vào giới Thực vật. Nấm không có diệp lục, không tự tạo chất dinh dưỡng.',
     hoi:{q:'Vi khuẩn lam thuộc giới',o:['Khởi sinh','Thực vật','Nguyên sinh','Nấm'],d:0,g:'Vi khuẩn lam có tế bào nhân sơ.'}},
    {t:'Tên của loài',
     h:y([['Tên khoa học','tên chi viết trước (viết hoa), tên loài viết sau: <i>Panthera tigris</i> (hổ)'],['Tên địa phương','tên người dân mỗi vùng gọi: heo, lợn']])+'<p>Hai loài có <b>từ đầu giống nhau</b> thì cùng chi, có họ hàng gần.</p>',
     hoi:{q:'Trong tên <i>Apis cerana</i>, từ <i>Apis</i> là tên',o:['loài','họ','giới','chi'],d:3,g:'Từ đầu là tên chi.'}},
  ],
  nhoNhanh:[['Bậc nhỏ nhất','Loài'],['Bậc lớn nhất','Giới'],['Khởi sinh','Vi khuẩn, nhân sơ'],['Nấm','Dị dưỡng, không di chuyển'],['Tên khoa học','Tên chi rồi tên loài'],['Cùng từ đầu','Cùng chi']],
  dang:[
    {t:'Bậc phân loại, tên khoa học',ids:['pl','bac','ten'],
     nhan:'Hỏi thứ tự các bậc, bậc nào nhiều loài, hai loài cùng chi không.',
     cach:['Viết dãy bảy bậc rồi tra.','So từ đầu trong tên khoa học.'],
     vd:{de:'Hổ (Panthera tigris) và mèo nhà (Felis catus) có cùng chi không?',giai:['Từ đầu khác nhau: Panthera và Felis.','Không cùng chi.']},
     sai:'Cho loài là bậc lớn nhất.'},
    {t:'Xếp sinh vật vào giới',ids:['gi','zp','zc','zd'],
     nhan:'Cho tên hoặc đặc điểm sinh vật, hỏi thuộc giới nào.',
     cach:['Nhân sơ: Khởi sinh.','Đa bào có diệp lục: Thực vật. Đa bào di chuyển, dị dưỡng: Động vật.','Không diệp lục, không di chuyển: Nấm. Đơn bào nhân thực: thường là Nguyên sinh.'],
     vd:{de:'Trùng giày thuộc giới nào?',giai:['Đơn bào, có nhân thật.','Giới Nguyên sinh.']},
     sai:'Đếm vi khuẩn lam vào giới Thực vật vì nó quang hợp được.'},
  ],
  giai:{zp:'Giới Thực vật gồm rêu, dương xỉ, cây có hạt. Vi khuẩn lam không thuộc giới này. =>'},
},6);
