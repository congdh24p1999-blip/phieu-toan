/* Bài học: Khoa học tự nhiên 7, Bài 29. Vai trò của nước và chất dinh dưỡng đối với sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(29,{
  moTa:'Cấu tạo, tính chất của nước, vai trò của nước và các nhóm chất dinh dưỡng với cây, động vật và người.',
  mucTieu:['Nêu được vai trò của nước với cơ thể sinh vật.','Kể được vai trò của các nhóm chất dinh dưỡng.','Tính được lượng nước cần uống mỗi ngày.'],
  lyThuyet:[
    {t:'Nước',
     h:'<p>Phân tử nước gồm 2 nguyên tử hydrogen và 1 nguyên tử oxygen, có <b>tính phân cực</b> nên hoà tan được nhiều chất.</p><ul><li>Thành phần chủ yếu của tế bào, chiếm khoảng 70% khối lượng cơ thể người.</li><li>Dung môi, môi trường vận chuyển các chất.</li><li>Nguyên liệu của quang hợp và nhiều phản ứng.</li><li>Điều hoà nhiệt độ cơ thể: toát mồ hôi, thoát hơi nước.</li></ul>',
     hoi:{q:'Nước chiếm khoảng bao nhiêu khối lượng cơ thể người?',o:['10%','30%','70%','99%'],d:2,g:'Phần lớn cơ thể là nước.'}},
    {t:'Chất dinh dưỡng ở động vật và người',
     h:y([['Carbohydrate','nguồn năng lượng chính: gạo, ngô, khoai'],['Protein','cấu tạo tế bào, cơ thể: thịt, cá, trứng, đậu'],['Lipid','dự trữ năng lượng, giữ ấm: mỡ, dầu, bơ'],['Vitamin, chất khoáng','cần ít nhưng không thể thiếu, điều hoà hoạt động: rau, quả, sữa']]),
     saiHay:'Bỏ hẳn chất béo để khoẻ. Cơ thể vẫn cần lipid với lượng vừa phải.',
     hoi:{q:'Nhóm nào giúp xây dựng cơ bắp?',o:['Carbohydrate','Protein','Vitamin','Nước'],d:1,g:'Protein là nguyên liệu cấu tạo tế bào.'}},
    {t:'Chất dinh dưỡng ở thực vật',
     h:'<p>Cây lấy muối khoáng từ đất. Cần nhiều: N, P, K, Ca, Mg, S; cần rất ít: Fe, Zn, Cu, B…</p>'+y([['Thiếu N','cây còi cọc, lá vàng'],['Thiếu P','lá nhỏ, màu lục đậm hoặc tía, rễ kém phát triển'],['Thiếu K','lá vàng, mép lá khô, nhiều chấm đỏ'],['Thiếu Mg','lá vàng vì Mg có trong diệp lục']]),
     hoi:{q:'Cây còi cọc, lá vàng nhạt thường do thiếu',o:['nitrogen','oxygen','carbon dioxide','ánh trăng'],d:0,g:'Nitrogen cần để tạo protein và diệp lục.'}},
  ],
  nhoNhanh:[['Nước','Khoảng 70% cơ thể người, dung môi, điều hoà nhiệt'],['Carbohydrate','Năng lượng'],['Protein','Xây dựng tế bào'],['Lipid','Dự trữ năng lượng, giữ ấm'],['Vitamin, khoáng','Điều hoà hoạt động'],['Tuổi học sinh','Khoảng 40 mL nước cho 1 kg mỗi ngày']],
  dang:[
    {t:'Vai trò của nước, chất dinh dưỡng',ids:['nd','vt','ud','zc','zd'],
     nhan:'Ghép chất với vai trò, thực phẩm với nhóm chất, dấu hiệu thiếu chất.',
     cach:['Nhớ một từ khoá cho mỗi nhóm: năng lượng, xây dựng, dự trữ, điều hoà.','Dấu hiệu thiếu ở cây: nhìn màu và cỡ lá.'],
     vd:{de:'Người bị tiêu chảy cần uống oresol để làm gì?',giai:['Bù nước và muối khoáng đã mất.']},
     sai:'Cho rằng vitamin cung cấp năng lượng.'},
    {t:'Tính lượng nước',ids:['nk','ml'],
     nhan:'Cho khối lượng cơ thể, hỏi lượng nước có trong cơ thể hoặc cần uống.',
     cach:['Khối lượng nước = khối lượng cơ thể · 70%.','Lượng cần uống = số mL cho 1 kg · số kg, đổi ra lít.'],
     vd:{de:'Bạn 45 kg cần 40 mL nước cho 1 kg mỗi ngày. Cần bao nhiêu lít?',giai:['40 · 45 = 1 800 mL = 1,8 L.']},
     sai:'Quên chia 1 000 khi đổi mL ra L.'},
  ],
  giai:{nk:'Nhân khối lượng cơ thể với tỉ lệ nước.',ml:'Nhân lượng nước cho 1 kg với khối lượng rồi đổi ra lít.'},
},7);
