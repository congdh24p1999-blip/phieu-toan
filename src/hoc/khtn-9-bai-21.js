/* Bài học: Khoa học tự nhiên 9, Bài 21. Sự khác nhau cơ bản giữa phi kim và kim loại */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(21,{
  moTa:'Ứng dụng của carbon, lưu huỳnh, chlorine và sự khác nhau giữa phi kim với kim loại.',
  mucTieu:['Nêu được ứng dụng của một số phi kim quan trọng.','So sánh được tính chất vật lí, hoá học của phi kim và kim loại.','Tính được bài đốt cháy phi kim.'],
  lyThuyet:[
    {t:'Một số phi kim quan trọng',
     h:y([['Than chì','dẫn điện, mềm: điện cực, ruột bút chì'],['Kim cương','rất cứng: mũi khoan, dao cắt kính, trang sức'],['Than hoạt tính','hấp phụ tốt: khử mùi, lọc nước, mặt nạ phòng độc'],['Lưu huỳnh','lưu hoá cao su, sản xuất sulfuric acid, diêm'],['Chlorine','khử trùng nước, sản xuất nhựa PVC, chất tẩy rửa']]),
     hoi:{q:'Than hoạt tính dùng khử mùi tủ lạnh nhờ',o:['dẫn điện','cứng','hấp phụ','cháy được'],d:2,g:'Bề mặt than hoạt tính giữ lại các phân tử gây mùi.'}},
    {t:'Khác nhau về tính chất vật lí',
     h:bang(['','Kim loại','Phi kim'],[['Dẫn điện, dẫn nhiệt','tốt','thường không dẫn (trừ than chì)'],['Tính dẻo','có','không, thường giòn'],['Ánh kim','có','thường không'],['Thể ở điều kiện thường','rắn (trừ thuỷ ngân)','rắn (C, S, P), lỏng (Br2), khí (O2, N2, Cl2)']]),
     hoi:{q:'Phi kim ở thể lỏng trong điều kiện thường là',o:['bromine','chlorine','lưu huỳnh','oxygen'],d:0,g:'Bromine là chất lỏng màu nâu đỏ.'}},
    {t:'Khác nhau về tính chất hoá học',
     h:y([['Khi phản ứng với nhau','kim loại <b>nhường</b> electron tạo ion dương, phi kim <b>nhận</b> electron tạo ion âm'],['Với oxygen','kim loại thường tạo <b>oxide base</b>, phi kim thường tạo <b>oxide acid</b>']])+giua('S + O2 ->{t°} SO2;  4P + 5O2 ->{t°} 2P2O5'),
     saiHay:'Viết ion của lưu huỳnh là S^2+. S nhận 2 electron nên là S^2-.',
     hoi:{q:'Oxide nào là oxide acid?',o:['CaO','Na2O','MgO','SO2'],d:3,g:'Oxide của phi kim thường là oxide acid.'}},
  ],
  nhoNhanh:[['Than chì','Phi kim dẫn điện'],['Chlorine','Khử trùng nước, PVC'],['Kim loại','Nhường electron, oxide base'],['Phi kim','Nhận electron, oxide acid'],['Fe và Cl2','2Fe + 3Cl2 -> 2FeCl3']],
  dang:[
    {t:'Phân biệt phi kim, kim loại, ứng dụng',ids:['pk','oa','phi','ud','ion','bang','nb','tn1','ss','phan','dem','xy'],
     nhan:'Hỏi ứng dụng, thể tồn tại, loại oxide, ion tạo thành.',
     cach:['Dấu hiệu nhanh nhất: dẫn điện và tính dẻo.','Oxide của phi kim tan trong nước tạo acid, làm quỳ tím hoá đỏ.','Số electron nhận = 8 − số nhóm (nhóm A).'],
     vd:{de:'Chất rắn X giòn, không dẫn điện, cháy tạo khí làm quỳ tím ẩm hoá đỏ. X là kim loại hay phi kim?',giai:['Giòn, không dẫn điện: phi kim.','Oxide tạo acid: phù hợp với phi kim, ví dụ lưu huỳnh.']},
     sai:'Coi than chì là kim loại vì dẫn điện.'},
    {t:'Bài tính đốt cháy, tạo muối',ids:['so2','p','cl','hp','car'],
     nhan:'Cho khối lượng phi kim hoặc kim loại phản ứng với chlorine.',
     cach:['Tính số mol chất đã cho (có tạp chất thì nhân phần trăm trước).','Lấy tỉ lệ mol theo phương trình.','Đổi ra khối lượng hoặc thể tích.'],
     vd:{de:'Đốt 3,2 g lưu huỳnh trong oxygen dư. Tính thể tích SO2 (đkc).',giai:['n(S) = 3,2 : 32 = 0,1 mol.','n(SO2) = 0,1 mol, V = 2,479 L.']},
     sai:'Lấy 4P cho 4 mol P2O5. Đúng ra 4 mol P cho 2 mol P2O5.'},
  ],
  giai:{oa:'Chọn các phi kim như C, S, P. =>',phi:'Loại các kim loại ra khỏi danh sách. =>',so2:'1 mol phi kim cho 1 mol oxide.',p:'4 mol P cho 2 mol P2O5.',cl:'Có thể cộng khối lượng kim loại với khối lượng chlorine.',phan:'Loại các kim loại. =>',hp:'Chỉ phần carbon nguyên chất cháy.'},
},9);
