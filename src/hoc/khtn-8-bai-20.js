/* Bài học: Khoa học tự nhiên 8, Bài 20. Hiện tượng nhiễm điện do cọ xát */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(20,{
  moTa:'Làm vật nhiễm điện bằng cọ xát, hai loại điện tích, giải thích bằng electron và ứng dụng.',
  mucTieu:['Nêu được cách làm vật nhiễm điện bằng cọ xát.','Giải thích được sự nhiễm điện bằng sự dịch chuyển electron.','Xác định được hai vật hút hay đẩy nhau.'],
  lyThuyet:[
    {t:'Nhiễm điện do cọ xát',
     h:'<p>Cọ xát một số vật với nhau thì chúng nhiễm điện: hút được vụn giấy, có thể phóng tia lửa điện. Có hai loại điện tích: <b>dương (+)</b> và <b>âm (−)</b>.</p>'+y([['Cùng dấu','đẩy nhau'],['Khác dấu','hút nhau']]),
     hoi:{q:'Hai vật nhiễm điện dương đặt gần nhau thì',o:['hút nhau','đẩy nhau','không tác dụng gì','lúc hút lúc đẩy'],d:1,g:'Cùng dấu thì đẩy nhau.'}},
    {t:'Giải thích bằng electron',
     h:'<p>Nguyên tử trung hoà điện: tổng điện tích âm của electron bằng điện tích dương của hạt nhân. Khi cọ xát, <b>electron</b> chuyển từ vật này sang vật kia:</p>'+y([['Vật nhận thêm electron','nhiễm điện âm'],['Vật mất bớt electron','nhiễm điện dương']])+'<p>Đũa nhựa cọ vào len: nhựa âm, len dương. Thuỷ tinh cọ vào lụa: thuỷ tinh dương, lụa âm.</p>',
     saiHay:'Nói điện tích dương chạy sang vật kia. Chỉ có electron dịch chuyển.',
     hoi:{q:'Sau khi cọ xát, vật nhiễm điện dương vì đã',o:['nhận thêm hạt nhân','nhận thêm electron','mất hạt nhân','mất bớt electron'],d:3,g:'Thiếu electron thì điện tích dương trội hơn.'}},
    {t:'Trong đời sống',
     h:'<ul><li>Trời hanh khô, chải tóc bằng lược nhựa thì tóc bị hút; các sợi tóc cùng dấu đẩy nhau nên dựng lên.</li><li>Cánh quạt điện bám bụi.</li><li>Xe chở xăng dầu có dây xích sắt để truyền điện tích xuống đất.</li><li>Sấm sét là sự phóng điện. Khi có dông không trú dưới cây cao.</li></ul>',
     hoi:{q:'Xe chở xăng có dây xích sắt chạm đất để',o:['truyền điện tích xuống đất','giảm tốc độ xe','xe đỡ xóc','báo hiệu cho xe khác'],d:0,g:'Tránh phát tia lửa điện gây cháy nổ.'}},
  ],
  nhoNhanh:[['Cùng dấu','Đẩy nhau'],['Khác dấu','Hút nhau'],['Nhận electron','Nhiễm điện âm'],['Mất electron','Nhiễm điện dương'],['Nhựa cọ len','Nhựa âm, len dương'],['Thuỷ tinh cọ lụa','Thuỷ tinh dương, lụa âm']],
  dang:[
    {t:'Giải thích sự nhiễm điện, hiện tượng thực tế',ids:['cx','e','toc','dung','bui','set','tranh','xich','trunghoa','dm','cos','dem','d1','d2'],
     nhan:'Hỏi vì sao vật hút bụi, tóc dựng lên, electron đi đâu.',
     cach:['Tìm hai vật cọ xát với nhau.','Xác định vật nào nhận, vật nào mất electron.','Hai vật cọ vào nhau luôn nhiễm điện khác dấu.'],
     vd:{de:'Cọ thước nhựa vào len, len nhiễm điện gì?',giai:['Nhựa nhận electron nên âm.','Len mất electron nên dương.']},
     sai:'Cho rằng hai vật cọ vào nhau nhiễm điện cùng dấu.'},
    {t:'Xác định dấu điện tích qua hút, đẩy',ids:['tndn','dau','hv','chuoi','gan','d3'],
     nhan:'Cho vật này hút hoặc đẩy vật kia, hỏi dấu điện tích.',
     cach:['Đẩy nhau: cùng dấu. Hút nhau (cả hai đều nhiễm điện): khác dấu.','Đi lần lượt từ vật đã biết dấu.'],
     vd:{de:'A dương, A hút B, B đẩy C (đều nhiễm điện). C nhiễm điện gì?',giai:['B khác dấu A: âm.','C cùng dấu B: âm.']},
     sai:'Quên rằng vật nhiễm điện cũng hút được vật chưa nhiễm điện.'},
  ],
},8);
