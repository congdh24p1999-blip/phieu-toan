/* Bài học: Khoa học tự nhiên 8, Bài 32. Dinh dưỡng và tiêu hoá ở người */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(32,{
  moTa:'Chất dinh dưỡng, cơ quan tiêu hoá, quá trình tiêu hoá, vệ sinh ăn uống và an toàn thực phẩm.',
  mucTieu:['Kể được các cơ quan tiêu hoá và chức năng.','Nêu được cách phòng sâu răng, ngộ độc thực phẩm.','Tính được năng lượng khẩu phần đơn giản.'],
  lyThuyet:[
    {t:'Hệ tiêu hoá',
     h:y([['Ống tiêu hoá','miệng, hầu, thực quản, dạ dày, ruột non, ruột già, hậu môn'],['Tuyến tiêu hoá','tuyến nước bọt, tuyến vị, gan (tiết dịch mật), tuyến tuỵ, tuyến ruột']])+'<p>Tuyến tiêu hoá tiết dịch chứa enzyme. Gan, tuỵ, túi mật <b>không có thức ăn đi qua</b>.</p>',
     hoi:{q:'Cơ quan nào không thuộc ống tiêu hoá?',o:['Thực quản','Ruột già','Dạ dày','Gan'],d:3,g:'Gan là tuyến tiêu hoá, thức ăn không đi qua gan.'}},
    {t:'Quá trình tiêu hoá',
     h:y([['Miệng','nghiền nhỏ, một phần tinh bột biến thành đường nhờ amylase'],['Dạ dày','co bóp trộn thức ăn với dịch vị, protein bắt đầu được phân giải nhờ pepsin'],['Ruột non','tiêu hoá hoàn toàn và <b>hấp thụ</b> chất dinh dưỡng vào máu, nhờ nhiều nếp gấp, lông ruột, mao mạch'],['Ruột già','hấp thụ lại nước, tạo phân']]),
     saiHay:'Cho rằng dạ dày là nơi hấp thụ chất dinh dưỡng chính. Nơi đó là ruột non.',
     hoi:{q:'Chất dinh dưỡng được hấp thụ chủ yếu ở',o:['dạ dày','ruột non','ruột già','thực quản'],d:1,g:'Ruột non có diện tích bề mặt bên trong rất lớn.'}},
    {t:'Dinh dưỡng và an toàn thực phẩm',
     h:'<p>Khẩu phần cần đủ carbohydrate, protein, lipid, vitamin, chất khoáng, nước, chất xơ; phù hợp tuổi, giới tính, mức hoạt động.</p><ul><li>Phòng sâu răng: đánh răng đúng cách sau khi ăn và trước khi đi ngủ, bớt đồ ngọt.</li><li>An toàn thực phẩm: ăn chín, uống sôi, xem <b>hạn sử dụng</b>, để riêng đồ sống và chín.</li><li>Ngộ độc: nôn, đau bụng, tiêu chảy sau khi ăn; cần đến cơ sở y tế.</li></ul>',
     hoi:{q:'Khi mua thực phẩm đóng gói, cần xem trước hết',o:['hạn sử dụng','màu bao bì','quà tặng kèm','tên người bán'],d:0,g:'Thực phẩm quá hạn dễ gây ngộ độc.'}},
  ],
  nhoNhanh:[['Ống tiêu hoá','Miệng → thực quản → dạ dày → ruột non → ruột già'],['Tinh bột','Bắt đầu tiêu hoá ở miệng'],['Protein','Bắt đầu tiêu hoá ở dạ dày'],['Hấp thụ','Ruột non'],['1 g lipid','Khoảng 9 kcal'],['1 g carbohydrate, protein','Khoảng 4 kcal']],
  dang:[
    {t:'Cơ quan và quá trình tiêu hoá',ids:['th','od','vs','at','ka'],
     nhan:'Hỏi cơ quan nào, thức ăn biến đổi ở đâu, cách phòng bệnh.',
     cach:['Phân biệt ống tiêu hoá (thức ăn đi qua) và tuyến tiêu hoá (tiết dịch).','Gắn mỗi chất với nơi bắt đầu tiêu hoá.'],
     vd:{de:'Vì sao nhai kĩ no lâu?',giai:['Thức ăn được nghiền nhỏ, trộn đều với dịch tiêu hoá.','Cơ thể tiêu hoá, hấp thụ được nhiều hơn.']},
     sai:'Xếp túi mật, tuyến tuỵ vào ống tiêu hoá.'},
    {t:'Tính năng lượng, lượng ăn được',ids:['nl','tb'],
     nhan:'Cho số gam từng chất, hoặc tỉ lệ thải bỏ.',
     cach:['Năng lượng = 4 · carbohydrate + 4 · protein + 9 · lipid.','Lượng ăn được = lượng mua − lượng thải bỏ.'],
     vd:{de:'Suất ăn có 50 g carbohydrate, 10 g protein, 5 g lipid. Tính năng lượng.',giai:['4 · 50 + 4 · 10 + 9 · 5 = 285 kcal.']},
     sai:'Nhân lipid với 4.'},
  ],
  giai:{od:'Bỏ các tuyến tiêu hoá, túi mật vì thức ăn không đi qua. =>',nl:'Nhân số gam mỗi chất với năng lượng của 1 g rồi cộng lại.',tb:'Tính lượng thải bỏ trước.'},
},8);
