/* Bài học: Khoa học tự nhiên 8, Bài 28. Sự truyền nhiệt */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(28,{
  moTa:'Dẫn nhiệt, đối lưu, bức xạ nhiệt, hiệu ứng nhà kính và ứng dụng giữ nóng, giữ lạnh.',
  mucTieu:['Phân biệt được ba hình thức truyền nhiệt.','Kể được chất dẫn nhiệt tốt, dẫn nhiệt kém.','Giải thích được các ứng dụng trong đời sống.'],
  lyThuyet:[
    {t:'Dẫn nhiệt',
     h:'<p>Dẫn nhiệt là sự truyền năng lượng trực tiếp từ các phân tử có động năng lớn sang các phân tử có động năng nhỏ hơn qua <b>va chạm</b>. Chủ yếu xảy ra ở chất rắn.</p>'+y([['Dẫn nhiệt tốt','kim loại'],['Dẫn nhiệt kém','gỗ, nhựa, len, thuỷ tinh, nước; kém nhất là không khí']])+'<p>Chạm vào sắt thấy lạnh hơn gỗ dù cùng nhiệt độ, vì sắt lấy nhiệt của tay nhanh hơn.</p>',
     hoi:{q:'Tay cầm của nồi làm bằng nhựa vì nhựa',o:['nhẹ','dẫn nhiệt kém','dẫn điện tốt','rẻ tiền'],d:1,g:'Nhiệt khó truyền từ nồi ra tay.'}},
    {t:'Đối lưu và bức xạ nhiệt',
     h:'<p><b>Đối lưu:</b> truyền nhiệt nhờ các <b>dòng chất lỏng, chất khí</b>. Phần nóng nhẹ hơn đi lên, phần lạnh đi xuống. Vì thế đun nước từ đáy, lắp điều hoà trên cao.</p><p><b>Bức xạ nhiệt:</b> truyền nhiệt bằng <b>tia nhiệt</b>, đi được cả trong chân không. Nhờ đó nhiệt từ Mặt Trời tới được Trái Đất. Vật sẫm màu, xù xì hấp thụ tia nhiệt mạnh hơn vật sáng màu, nhẵn.</p>',
     saiHay:'Cho rằng chất rắn cũng có đối lưu. Chất rắn không tạo thành dòng được.',
     hoi:{q:'Nhiệt từ Mặt Trời tới Trái Đất bằng',o:['đối lưu','dẫn nhiệt','bức xạ nhiệt','cả ba cách'],d:2,g:'Giữa Mặt Trời và Trái Đất là chân không.'}},
    {t:'Hiệu ứng nhà kính và ứng dụng',
     h:'<ul><li>Khí CO₂, methane, hơi nước giữ lại bức xạ nhiệt làm Trái Đất ấm lên. Giảm bằng cách trồng cây, bớt dùng nhiên liệu hoá thạch.</li><li>Phích nước: chân không giữa hai lớp thuỷ tinh ngăn dẫn nhiệt, đối lưu; lớp tráng bạc phản xạ tia nhiệt; nút kín ngăn đối lưu.</li><li>Áo len, chim xù lông: giữ lớp không khí dẫn nhiệt kém.</li></ul>',
     hoi:{q:'Lớp tráng bạc trong phích nước để',o:['phản xạ tia nhiệt','dẫn nhiệt nhanh','làm phích đẹp','ngăn đối lưu'],d:0,g:'Hạn chế truyền nhiệt bằng bức xạ.'}},
  ],
  nhoNhanh:[['Dẫn nhiệt','Va chạm phân tử, chủ yếu ở chất rắn'],['Đối lưu','Dòng chất lỏng, chất khí'],['Bức xạ nhiệt','Tia nhiệt, qua được chân không'],['Màu sẫm','Hấp thụ nhiệt mạnh'],['Không khí đứng yên','Cách nhiệt tốt'],['Kim loại','Dẫn nhiệt tốt']],
  dang:[
    {t:'Nhận ra hình thức truyền nhiệt',ids:['ht','soi','dh','lo','dem1','d1','d2'],
     nhan:'Cho hiện tượng, hỏi nhiệt truyền bằng cách nào.',
     cach:['Có dòng chất lỏng, khí chuyển động: đối lưu.','Truyền qua khoảng trống bằng tia: bức xạ.','Truyền dọc theo vật rắn: dẫn nhiệt.'],
     vd:{de:'Cầm thìa kim loại nhúng trong cháo nóng thấy tay nóng dần. Đó là hình thức nào?',giai:['Nhiệt truyền dọc theo thìa rắn.','Dẫn nhiệt.']},
     sai:'Ngồi cạnh bếp lửa thấy nóng mà chọn đối lưu. Không khí nóng bay lên, còn nhiệt tới người chủ yếu bằng bức xạ.'},
    {t:'Dẫn nhiệt tốt, kém; giữ nóng, giữ lạnh',ids:['ud','sat','chim','leu','xang','ao','dan','mau','chat','sl','dem2','d3'],
     nhan:'Hỏi chọn vật liệu, màu sơn, cách giữ ấm.',
     cach:['Muốn truyền nhiệt nhanh: kim loại. Muốn giữ: vật xốp, chứa không khí.','Muốn ít hấp thụ nhiệt: màu trắng, bề mặt nhẵn.'],
     vd:{de:'Vì sao mặc nhiều áo mỏng ấm hơn một áo dày cùng độ dày?',giai:['Giữa các lớp áo có không khí.','Không khí dẫn nhiệt kém nên giữ ấm tốt hơn.']},
     sai:'Nghĩ áo len tự sinh ra nhiệt.'},
  ],
},8);
