/* Bài học: Khoa học tự nhiên 6, Bài 3. Sử dụng kính lúp */
const {bai,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(3,{
  moTa:'Cấu tạo, công dụng của kính lúp, cách quan sát, bảo quản và bài tính kích thước ảnh.',
  mucTieu:['Nêu được cấu tạo và công dụng của kính lúp.','Biết cách dùng và bảo quản kính lúp.','Tính được kích thước ảnh khi biết số lần phóng to.'],
  lyThuyet:[
    {t:'Kính lúp dùng để làm gì?',
     h:'<p>Kính lúp là tấm kính lồi, <b>dày ở giữa, mỏng ở rìa</b>, thường phóng to ảnh từ 3 đến 20 lần.</p><p>Dùng để nhìn vật nhỏ mà mắt thường khó thấy rõ: gân lá, con kiến, vân tay, chữ in nhỏ, linh kiện đồng hồ. Vật quá nhỏ như tế bào vảy hành thì phải dùng kính hiển vi.</p>',
     hoi:{q:'Vật nào nên quan sát bằng kính lúp?',o:['Vi khuẩn','Ngôi sao','Ngọn núi','Con kiến'],d:3,g:'Vi khuẩn quá nhỏ, còn hai vật kia ở quá xa.'}},
    {t:'Cách dùng',
     h:'<p>Đặt kính gần sát vật, mắt nhìn vào mặt kính, rồi <b>từ từ dịch kính ra xa vật</b> đến khi thấy rõ.</p>',
     saiHay:'Dùng kính lúp nhìn Mặt Trời. Ánh sáng bị gom lại sẽ làm hỏng mắt.',
     hoi:{q:'Nhìn chữ qua kính lúp thấy mờ, em nên',o:['nhắm một mắt','dịch kính lại gần hoặc ra xa trang sách','lau trang sách','đổi chỗ ngồi'],d:1,g:'Phải chỉnh khoảng cách giữa kính và vật.'}},
    {t:'Bảo quản và tính toán',
     h:'<p>Lau kính bằng khăn mềm hoặc giấy chuyên dụng, nước sạch; để nơi khô, tránh làm xước mặt kính.</p>'+giua('Kích thước ảnh = kích thước vật × số lần phóng to')+'<p>Kính ghi 10× phóng to 10 lần. Con bọ dài 2 mm nhìn thấy dài 20 mm.</p>',
     hoi:{q:'Hạt cát 0,5 mm nhìn qua kính 8× thấy ảnh dài',o:['4 mm','8,5 mm','16 mm','40 mm'],d:0,g:'0,5 · 8 = 4 mm.'}},
  ],
  nhoNhanh:[['Hình dạng','Dày ở giữa, mỏng ở rìa'],['Phóng to','Khoảng 3 đến 20 lần'],['Cách dùng','Đặt gần vật rồi dịch ra xa'],['Kích thước ảnh','Vật × số lần phóng to'],['Lau kính','Khăn mềm, nước sạch'],['Không được','Nhìn Mặt Trời qua kính']],
  dang:[
    {t:'Cấu tạo, công dụng, cách dùng kính lúp',ids:['kl','sd','qs','ct','th','la','mt','dc','so','ch','dem','dem1','d1','d2'],
     nhan:'Hỏi vật nào nên soi bằng kính lúp, thao tác đúng, cách bảo quản.',
     cach:['Vật nhỏ nhưng mắt thường còn thấy: dùng kính lúp.','Vật quá nhỏ: dùng kính hiển vi. Vật ở xa: không dùng kính lúp.','Kính ghi số càng lớn thì ảnh càng to.'],
     vd:{de:'Trong ba vật: vân tay, vi khuẩn, máy bay đang bay, vật nào hợp với kính lúp?',giai:['Vi khuẩn quá nhỏ, máy bay ở xa.','Chọn vân tay.']},
     sai:'Đặt vật thật xa kính rồi nhìn.'},
    {t:'Tính kích thước ảnh, kích thước vật',ids:['pt','tl','k'],
     nhan:'Cho hai trong ba số: kích thước vật, kích thước ảnh, số lần phóng to.',
     cach:['Tìm ảnh: nhân.','Tìm vật hoặc số lần phóng to: chia.','Ảnh phải lớn hơn vật, dùng để kiểm tra lại.'],
     vd:{de:'Ảnh con rệp dài 18 mm qua kính 12×. Con rệp dài bao nhiêu?',giai:['Vật = ảnh : số lần phóng to.','18 : 12 = 1,5 mm.']},
     sai:'Nhân thay vì chia khi tìm kích thước thật, ra con rệp dài 216 mm.'},
  ],
  giai:{pt:'Kích thước ảnh bằng kích thước vật nhân số lần phóng to.',tl:'Kích thước thật bằng kích thước ảnh chia số lần phóng to.',k:'Số lần phóng to bằng kích thước ảnh chia kích thước vật.',dem:'Chọn vật nhỏ mà mắt thường còn nhìn thấy. =>'},
},6);
