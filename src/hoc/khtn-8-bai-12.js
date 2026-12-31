/* Bài học: Khoa học tự nhiên 8, Bài 12. Phân bón hoá học */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(12,{
  moTa:'Các loại phân bón hoá học, vai trò với cây trồng, cách bón đúng và tính hàm lượng dinh dưỡng.',
  mucTieu:['Phân biệt được phân đạm, lân, kali, NPK.','Nêu được cách bón phân an toàn, ít gây ô nhiễm.','Tính được lượng nguyên tố dinh dưỡng trong phân.'],
  lyThuyet:[
    {t:'Phân bón cung cấp gì cho cây?',
     h:y([['Đa lượng','N, P, K: cây cần nhiều'],['Trung lượng','Ca, Mg, S'],['Vi lượng','Zn, Fe, Mn, Cu, B…: cần rất ít nhưng không thể thiếu']])+'<p>Phân bón hoá học bù lại lượng chất dinh dưỡng mà cây lấy đi từ đất.</p>',
     hoi:{q:'Nguyên tố nào là nguyên tố vi lượng?',o:['Nitrogen','Potassium','Phosphorus','Zinc'],d:3,g:'Cây chỉ cần lượng zinc rất nhỏ.'}},
    {t:'Các loại phân bón',
     h:bang(['Loại','Cung cấp','Chất thường gặp','Tác dụng'],[['Phân đạm','N','(NH2)2CO, NH4NO3, (NH4)2SO4','lá xanh, cây lớn nhanh'],['Phân lân','P','Ca(H2PO4)2, Ca3(PO4)2','rễ khoẻ, ra hoa, tạo quả'],['Phân kali','K','KCl, K2SO4','chống rét, chịu hạn, củ quả ngọt'],['NPK','N, P, K','hỗn hợp','bổ sung cả ba']]),
     hoi:{q:'Urea (NH2)2CO là',o:['phân lân','phân đạm','phân kali','phân vi lượng'],d:1,g:'Urea chứa nitrogen.'}},
    {t:'Bón phân đúng cách',
     h:'<p>Bốn đúng: <b>đúng loại, đúng lúc, đúng liều, đúng cách</b>. Bón thừa thì phân trôi xuống ao hồ, tảo phát triển mạnh, nước thiếu oxygen làm cá chết; rau còn tồn dư nitrate.</p><p>Giảm ô nhiễm: bón đủ, không bón trước cơn mưa to, tăng dùng phân hữu cơ.</p>',
     saiHay:'Bón đạm ngay trước khi thu hoạch rau cho rau xanh. Rau còn tồn dư nitrate, có hại cho người ăn.',
     hoi:{q:'Phân lân nung chảy hợp nhất với',o:['đất chua','đất kiềm','đất trung tính','đất cát ven biển'],d:0,g:'Phân này có tính kiềm nên vừa bón phân vừa khử chua.'}},
  ],
  nhoNhanh:[['Đạm','N: urea, ammonium nitrate'],['Lân','P: rễ, hoa, quả'],['Kali','K: chống chịu, tăng đường'],['NPK 16–8–8','% N, % P2O5, % K2O'],['Bốn đúng','Loại, lúc, liều, cách'],['Đạm nhiều N nhất','Urea, khoảng 46,7% N']],
  dang:[
    {t:'Phân loại, vai trò, cách bón',ids:['pb','dam','vl','dung','loai','vt','soN','nb','tt','hc','dem','urea','huuco'],
     nhan:'Cho công thức hoặc việc làm, hỏi loại phân, vai trò, đúng sai.',
     cach:['Nhìn công thức: có N là đạm, có P là lân, có K là kali.','Việc làm đúng phải theo bốn đúng.'],
     vd:{de:'KNO3 cung cấp nguyên tố dinh dưỡng nào?',giai:['Có K và N.','Cung cấp cả kali và đạm.']},
     sai:'Nhầm P là potassium. P là phosphorus, potassium là K.'},
    {t:'Tính hàm lượng dinh dưỡng',ids:['pt','klN','can','npk','quydoi','tap','tron','tinh'],
     nhan:'Cho phần trăm nguyên tố, hỏi khối lượng dinh dưỡng hoặc lượng phân cần bón.',
     cach:['Phần trăm N = khối lượng N trong 1 mol : M · 100%.','Biết lượng phân thì <b>nhân</b> phần trăm.','Biết lượng dinh dưỡng cần có thì <b>chia</b> phần trăm.'],
     vd:{de:'Cần 23 kg N, dùng urea chứa 46% N. Cần bao nhiêu kg urea?',giai:['23 : 46% = 50 kg.']},
     sai:'Nhân phần trăm khi tính lượng phân cần dùng.'},
  ],
  giai:{dam:'Chọn chất có chứa nitrogen. =>',vl:'Bỏ N, P, K và Ca, Mg, S. =>',dung:'Chọn việc làm đúng liều, đúng loại, đúng lúc, đúng cách. =>',pt:'Lấy khối lượng nguyên tố trong 1 mol chia khối lượng mol.',klN:'Nhân khối lượng phân với phần trăm nitrogen.',can:'Tính lượng nitrogen cần, rồi chia cho phần trăm nitrogen trong phân.',npk:'Số đầu tiên là phần trăm nitrogen.',quydoi:'Tính theo lượng nitrogen bằng nhau.',tap:'Tính khối lượng urea nguyên chất trước.',tron:'Khối lượng nitrogen chia tổng khối lượng hỗn hợp.'},
},8);
