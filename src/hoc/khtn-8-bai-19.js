/* Bài học: Khoa học tự nhiên 8, Bài 19. Đòn bẩy và ứng dụng */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(19,{
  sim:'ly-don',
  moTa:'Cấu tạo, phân loại đòn bẩy, điều kiện cân bằng và ứng dụng trong dụng cụ, cơ thể người.',
  mucTieu:['Chỉ ra được điểm tựa và hai điểm đặt lực.','Phân loại được đòn bẩy loại 1, loại 2.','Tính được lực, khoảng cách khi đòn bẩy cân bằng.'],
  lyThuyet:[
    {t:'Cấu tạo của đòn bẩy',
     h:'<p>Đòn bẩy là vật cứng quay được quanh một <b>điểm tựa O</b>. Trên đòn bẩy có lực của vật $F_1$ và lực của tay $F_2$. Khoảng cách từ O tới giá của mỗi lực là cánh tay đòn $d_1$, $d_2$.</p>'+giua('$F_1*d_1 = F_2*d_2$')+'<p>Tay đặt xa điểm tựa hơn vật bao nhiêu lần thì lực nhỏ đi bấy nhiêu lần.</p>',
     hoi:{q:'Vật nặng 200 N cách O 10 cm, tay đặt cách O 50 cm. Lực của tay là',o:['1 000 N','200 N','20 N','40 N'],d:3,g:'200 · 10 : 50 = 40 N.'}},
    {t:'Các loại đòn bẩy',
     h:y([['Loại 1','O nằm <b>giữa</b> hai lực: kéo, kìm, bập bênh, xà beng, đầu người'],['Loại 2, lợi về lực','O ở một đầu, vật ở giữa: xe cút kít, cái bật nắp chai, kẹp vỡ hạt'],['Loại 2, không lợi về lực','O ở một đầu, tay ở giữa: cần câu, đũa, cánh tay gập khuỷu']]),
     hoi:{q:'Xe cút kít là đòn bẩy',o:['loại 1','loại 2, không lợi về lực','loại 2, lợi về lực','không phải đòn bẩy'],d:2,g:'Trục bánh xe là điểm tựa ở một đầu, hàng ở giữa, tay ở đầu kia.'}},
    {t:'Vận dụng',
     h:'<p>Muốn đỡ tốn lực: đặt điểm tựa <b>gần vật</b>, tay đặt <b>xa điểm tựa</b>. Lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về quãng đường. Cần câu, cánh tay không lợi về lực nhưng lợi về quãng đường và tốc độ di chuyển.</p>',
     saiHay:'Nghĩ đòn bẩy nào cũng cho lợi về lực.',
     hoi:{q:'Dùng búa nhổ đinh, nên cầm ở',o:['cuối cán, xa đầu búa','sát đầu búa','giữa cán','đầu búa'],d:0,g:'Cánh tay đòn của lực tay càng dài càng nhẹ.'}},
  ],
  nhoNhanh:[['Cân bằng','$F_1*d_1 = F_2*d_2$'],['Loại 1','Điểm tựa ở giữa'],['Loại 2','Điểm tựa ở một đầu'],['Lợi về lực','Khi $d_2 > d_1$'],['Lợi về lực','Thì thiệt về quãng đường']],
  dang:[
    {t:'Nhận biết, phân loại, dùng đòn bẩy',ids:['cb','ud','ph','bua','nc','dau','tay','cau','nang','loai','chon','hv','loi','dem','d1','d2','d3'],
     nhan:'Cho dụng cụ, hỏi điểm tựa, loại đòn bẩy, có lợi về lực không.',
     cach:['Tìm điểm đứng yên khi dụng cụ quay: đó là O.','Tìm chỗ vật tác dụng lực, chỗ tay tác dụng lực.','O ở giữa là loại 1. O ở một đầu: ai xa O hơn?'],
     vd:{de:'Cái kéo là đòn bẩy loại mấy?',giai:['Điểm tựa là chốt kéo, nằm giữa tay và vật bị cắt.','Loại 1.']},
     sai:'Lấy chỗ tay cầm làm điểm tựa.'},
    {t:'Tính lực và khoảng cách',ids:['F','P','d','bb','xe','thanh'],
     nhan:'Cho ba trong bốn đại lượng $F_1, d_1, F_2, d_2$.',
     cach:['Xác định đúng khoảng cách tính <b>từ điểm tựa</b>.','Thay vào $F_1*d_1 = F_2*d_2$.','Đề cho khối lượng thì đổi ra trọng lượng.'],
     vd:{de:'Vật 300 N cách O 20 cm. Tay dùng lực 100 N. Tay phải cách O bao nhiêu?',giai:['$d_2$ = 300 · 20 : 100 = 60 cm.']},
     sai:'Lấy chiều dài cả thanh làm cánh tay đòn.'},
  ],
  giai:{F:'Thay số vào $F_1*d_1 = F_2*d_2$.',P:'Thay số vào $F_1*d_1 = F_2*d_2$.',d:'Thay số vào $F_1*d_1 = F_2*d_2$.',bb:'Lực là trọng lượng của mỗi bạn, $P = 10*m$.',xe:'Điểm tựa ở trục bánh xe, đổi khối lượng ra trọng lượng.',thanh:'Tìm tỉ số hai cánh tay đòn rồi dùng tổng chiều dài.'},
},8);
