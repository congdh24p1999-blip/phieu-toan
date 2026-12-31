/* Bài học: Khoa học tự nhiên 7, Bài 20. Chế tạo nam châm điện đơn giản */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(20,{
  sim:'kh-ncdien',
  moTa:'Cấu tạo và cách làm nam châm điện, thay đổi lực từ, đổi cực và ứng dụng trong đời sống.',
  mucTieu:['Nêu được cấu tạo của nam châm điện.','Biết cách làm nam châm điện hút mạnh hơn và đổi cực.','So sánh được nam châm điện với nam châm vĩnh cửu.'],
  lyThuyet:[
    {t:'Cấu tạo và hoạt động',
     h:'<p>Nam châm điện gồm <b>ống dây dẫn</b> quấn quanh một <b>lõi sắt non</b>, nối với nguồn điện qua công tắc.</p><ul><li>Đóng điện: ống dây có từ trường, lõi sắt bị nhiễm từ và hút được sắt thép.</li><li>Ngắt điện: sắt non mất từ tính ngay, các vật rơi ra.</li></ul>',
     saiHay:'Dùng lõi thép. Thép giữ từ tính lâu nên ngắt điện rồi vẫn hút.',
     hoi:{q:'Ngắt điện, nam châm điện sẽ',o:['hút mạnh hơn','thôi hút sắt','đổi cực','nóng lên'],d:1,g:'Không có dòng điện thì lõi sắt non mất từ tính.'}},
    {t:'Thay đổi lực từ và đổi cực',
     h:y([['Hút mạnh hơn','tăng số pin (tăng dòng điện), quấn thêm nhiều vòng dây, dùng lõi sắt non'],['Đổi hai cực từ','đổi hai cực của nguồn điện']])+'<p>Khi đổi cực của pin, nam châm điện vẫn hút sắt như cũ, chỉ là cực Bắc và cực Nam đổi chỗ.</p>',
     hoi:{q:'Cách nào làm nam châm điện hút mạnh hơn?',o:['Bớt pin','Tháo lõi sắt','Quấn thêm vòng dây','Đổi cực pin'],d:2,g:'Nhiều vòng dây hơn thì từ trường mạnh hơn.'}},
    {t:'Nam châm điện và nam châm vĩnh cửu',
     h:bang(['','Nam châm điện','Nam châm vĩnh cửu'],[['Từ tính','có khi có dòng điện','luôn có'],['Độ mạnh','thay đổi được','khó thay đổi'],['Hai cực','đổi được','cố định']])+'<p>Ứng dụng: cần cẩu dọn rác sắt, chuông điện, loa, khoá cửa điện từ.</p>',
     hoi:{q:'Cần cẩu dùng nam châm điện vì',o:['ngắt điện là thả được sắt xuống','nhẹ hơn mọi nam châm','không cần điện','hút được cả đồng, nhôm'],d:0,g:'Muốn thả vật chỉ cần ngắt điện.'}},
  ],
  nhoNhanh:[['Cấu tạo','Ống dây quấn quanh lõi sắt non'],['Ngắt điện','Mất từ tính'],['Hút mạnh hơn','Tăng dòng điện, tăng số vòng dây'],['Đổi cực từ','Đổi cực nguồn điện'],['Lõi sắt non','Mất từ tính ngay khi ngắt điện'],['Ứng dụng','Cần cẩu, chuông điện, loa']],
  dang:[
    {t:'Cấu tạo, hoạt động, ứng dụng',ids:['nd','ss','ct','ng','ta','do','ld','li','ap','bph','tv','dem1','tn1','d1'],
     nhan:'Hỏi bộ phận, điều xảy ra khi đóng, ngắt, đổi cực pin, thêm vòng dây.',
     cach:['Tách riêng hai câu hỏi: hút mạnh hay yếu, cực nào ở đầu nào.','Độ mạnh do dòng điện và số vòng; tên cực do chiều dòng điện.'],
     vd:{de:'Tăng từ 1 pin lên 2 pin và đổi cực. Nam châm điện thay đổi thế nào?',giai:['Thêm pin: hút mạnh hơn.','Đổi cực pin: hai cực từ đổi chỗ.']},
     sai:'Đổi cực pin thì nam châm điện chuyển sang đẩy kẹp giấy. Nó vẫn hút.'},
    {t:'Tính từ số liệu thí nghiệm',ids:['tb','pin','lan','cau','day'],
     nhan:'Cho số ghim hút được, số vòng dây, số lượt nâng.',
     cach:['Trung bình: cộng lại rồi chia số lần.','Gấp mấy lần: chia hai số.','Đổi đơn vị trước khi tính.'],
     vd:{de:'Quấn 80 vòng dây, mỗi vòng dài 2,5 cm. Cần bao nhiêu mét dây?',giai:['80 · 2,5 = 200 cm.','200 cm = 2 m.']},
     sai:'Lẫn “hơn bao nhiêu” (lấy hiệu) với “gấp bao nhiêu lần” (lấy thương).'},
  ],
  giai:{tb:'Cộng ba lần rồi chia 3.',pin:'Lấy số ghim khi dùng nhiều pin trừ số ghim khi dùng 1 pin.',lan:'Lấy số ghim khi dùng nhiều pin chia số ghim khi dùng 1 pin.',cau:'Đổi tấn ra kg, tính số lượt.',day:'Nhân số vòng với chiều dài một vòng rồi đổi ra mét.'},
},7);
