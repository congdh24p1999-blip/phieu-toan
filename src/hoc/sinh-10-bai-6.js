/* Bài học: Sinh học 10, Bài 6. Thực hành: Nhận biết một số phân tử sinh học */
const {bai,bang}=require('./ki-hieu-sinh.js');
module.exports=bai(6,{
  moTa:'Nhận biết đường khử, tinh bột, protein, lipid bằng thuốc thử; vai trò của ống đối chứng.',
  mucTieu:['Chọn đúng thuốc thử cho từng loại phân tử.','Mô tả đúng hiện tượng dương tính.','Giải thích được vai trò của ống đối chứng.','Suy luận được dung dịch chứa chất gì từ kết quả thử.'],
  lyThuyet:[
    {t:'Bảng thuốc thử cần nhớ',
     h:`${bang(['Chất','Thuốc thử','Hiện tượng'],[['Đường khử (glucose, fructose, maltose, lactose)','Benedict, đun nóng','kết tủa đỏ gạch'],['Tinh bột','iodine','xanh tím'],['Protein','Biuret (CuSO<sub>4</sub> trong môi trường kiềm)','tím'],['Lipid','ethanol rồi thêm nước (nhũ tương)','váng, nhũ trắng đục']])}`,
     hoi:{q:'Dung dịch iodine chuyển xanh tím khi gặp',o:['glucose','protein','tinh bột','dầu ăn'],d:2,g:'Iodine chui vào trong vòng xoắn của tinh bột.'}},
    {t:'Vì sao chỉ đường khử phản ứng với Benedict',
     h:'<p>Đường khử có nhóm khử tự do nên khử Cu^{2+} trong thuốc thử thành Cu<sub>2</sub>O màu đỏ gạch. <b>Sucrose</b> không phải đường khử nên không cho kết tủa. Phản ứng này cần <b>đun nóng</b>.</p>',
     saiHay:'Cho rằng mọi loại đường đều phản ứng với Benedict. Dung dịch đường mía thì không.',
     hoi:{q:'Chất nào không cho kết tủa đỏ gạch với Benedict?',o:['Sucrose','Glucose','Maltose','Fructose'],d:0,g:'Sucrose không có tính khử.'}},
    {t:'Phép thử nhũ tương',
     h:'<p>Lipid tan trong ethanol nhưng không tan trong nước. Lắc dầu với ethanol rồi thêm nước: các giọt dầu nhỏ tách ra, lơ lửng thành <b>nhũ tương trắng đục</b>.</p>',
     hoi:{q:'Thêm nước vào dung dịch dầu trong ethanol thì thấy',o:['màu tím','màu xanh tím','kết tủa đỏ gạch','trắng đục'],d:3,g:'Dầu không tan trong nước nên tạo giọt nhỏ lơ lửng.'}},
    {t:'Ống đối chứng',
     h:'<p>Làm song song một ống chứa <b>nước cất</b> và thuốc thử. Ống này không đổi màu thì mới chắc rằng màu ở ống kia do chất cần tìm gây ra, không phải do thuốc thử.</p>',
     hoi:{q:'Ống đối chứng trong phép thử Benedict chứa',o:['glucose và Benedict','nước cất và Benedict','glucose và iodine','chỉ có glucose'],d:1,g:'Chỉ khác ống thí nghiệm ở chỗ không có đường.'}},
  ],
  nhoNhanh:[['Benedict','Đường khử, đỏ gạch, phải đun'],['Iodine','Tinh bột, xanh tím'],['Biuret','Protein, tím'],['Nhũ tương','Lipid, trắng đục'],['Sucrose','Không phản ứng với Benedict']],
  dang:[
    {t:'Thuốc thử và hiện tượng',ids:['th','mt','mau','dd','gt'],
     nhan:'Cho thuốc thử hỏi chất, cho mẫu hỏi màu, hỏi vai trò ống đối chứng.',
     cach:['Nhớ bốn cặp: Benedict – đường khử, iodine – tinh bột, Biuret – protein, nhũ tương – lipid.','Mẫu thực phẩm: nho, chuối chín có đường khử; cơm, khoai có tinh bột; trứng, sữa, đậu có protein; lạc, vừng có lipid.'],
     vd:{de:'Nhỏ iodine lên lát khoai tây thấy gì?',giai:['Khoai tây chứa nhiều tinh bột.','Lát khoai chuyển màu xanh tím.']},
     sai:'Quên bước đun nóng ở phép thử Benedict.'},
    {t:'Suy luận chất có trong dung dịch',ids:['vd','bt'],
     nhan:'Cho kết quả của nhiều phép thử, hỏi ống nào chứa chất gì.',
     cach:['Lập bảng: mỗi ống một dòng, mỗi thuốc thử một cột.','Phép thử dương tính cho biết có chất gì, âm tính thì loại chất đó.'],
     vd:{de:'Dung dịch không đổi màu với iodine, có màu tím với Biuret. Dung dịch chứa gì?',giai:['Âm tính với iodine: không có tinh bột.','Dương tính với Biuret: có protein.']},
     sai:'Bỏ qua kết quả âm tính.'},
  ],
},10);
