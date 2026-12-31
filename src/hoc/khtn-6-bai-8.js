/* Bài học: Khoa học tự nhiên 6, Bài 8. Đo nhiệt độ */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(8,{
  sim:'kh-nhietke',
  moTa:'Thang nhiệt độ Celsius, nguyên tắc hoạt động và cách dùng các loại nhiệt kế, đổi sang độ F.',
  mucTieu:['Nêu được thang nhiệt độ Celsius và nguyên tắc của nhiệt kế.','Chọn đúng nhiệt kế và biết đo nhiệt độ cơ thể.','Tính được độ chênh lệch nhiệt độ, đổi °C và °F.'],
  lyThuyet:[
    {t:'Nhiệt độ và thang Celsius',
     h:'<p>Nhiệt độ cho biết vật nóng hay lạnh đến mức nào. Ở Việt Nam dùng <b>độ C (°C)</b>. Trong thang này nước đá đang tan ở 0 °C, nước sôi ở 100 °C.</p><p>Tay chỉ cho cảm giác nóng, lạnh, không cho số đo chính xác.</p>',
     hoi:{q:'Nước đá đang tan có nhiệt độ',o:['100 °C','0 °C','32 °C','−10 °C'],d:1,g:'Đây là một mốc của thang Celsius.'}},
    {t:'Nhiệt kế',
     h:'<p>Nhiệt kế chất lỏng dựa trên <b>sự nở vì nhiệt của chất lỏng</b>: nóng lên thì cột chất lỏng dâng cao.</p>'+bang(['Loại','Dùng để'],[['Nhiệt kế y tế','đo thân nhiệt, từ 35 °C đến 42 °C'],['Nhiệt kế rượu','đo nhiệt độ không khí'],['Nhiệt kế điện tử, hồng ngoại','đo nhanh, an toàn'],['Nhiệt kế kim loại','đo nhiệt độ cao như bàn là']]),
     saiHay:'Dùng nhiệt kế y tế đo nước sôi. Nhiệt kế chỉ đo tới 42 °C nên sẽ vỡ.',
     hoi:{q:'Nhiệt kế rượu hoạt động nhờ',o:['rượu bay hơi','rượu đổi màu','rượu dẫn điện','rượu nở ra khi nóng lên'],d:3,g:'Rượu nở ra nên dâng lên trong ống.'}},
    {t:'Đo và tính',
     h:'<p>Đo thân nhiệt bằng nhiệt kế thuỷ ngân: vẩy cho thuỷ ngân tụt xuống, kẹp vào nách khoảng 3 phút rồi đọc. Trên 37,5 °C là có sốt.</p>'+y([['Chênh lệch nhiệt độ','lấy cao trừ thấp; −5 °C và 20 °C chênh 25 độ'],['Đổi ra °F','nhân 1,8 rồi cộng 32'],['Đổi ra °C','trừ 32 rồi chia 1,8']]),
     hoi:{q:'Từ −3 °C tăng lên 12 °C là tăng',o:['15 độ','9 độ','12 độ','36 độ'],d:0,g:'Từ −3 lên 0 là 3 độ, từ 0 lên 12 là 12 độ.'}},
  ],
  nhoNhanh:[['Đơn vị','°C'],['Nước đá tan, nước sôi','0 °C và 100 °C'],['Nguyên tắc','Chất lỏng nở vì nhiệt'],['Nhiệt kế y tế','35 °C đến 42 °C'],['Ra °F','× 1,8 rồi + 32'],['Vỡ nhiệt kế thuỷ ngân','Mở cửa, không chạm tay, báo người lớn']],
  dang:[
    {t:'Nhiệt độ và nhiệt kế',ids:['nd','nk','dvi','ng','sot','yt','tay','vo','th','ch','sx','dem1','d2'],
     nhan:'Hỏi mốc nhiệt độ, nguyên tắc nhiệt kế, chọn nhiệt kế.',
     cach:['Xem nhiệt độ cần đo khoảng bao nhiêu.','Chọn nhiệt kế có giới hạn đo chứa giá trị đó.'],
     vd:{de:'Đo nhiệt độ nước sôi, dùng nhiệt kế 0–50 °C được không?',giai:['Nước sôi ở 100 °C, vượt giới hạn 50 °C.','Không được, phải chọn loại đo trên 100 °C.']},
     sai:'Cho rằng 38,5 °C là bình thường.'},
    {t:'Đọc, tính và đổi nhiệt độ',ids:['tnd','cl','am','tb','tnn','f','c','tn1'],
     nhan:'Cho hình nhiệt kế hoặc số đo, hỏi chênh lệch, trung bình, đổi thang.',
     cach:['Đọc hình: tính giá trị một khoảng trước.','Có nhiệt độ âm thì đi qua số 0: cộng hai phần.','Đổi thang: đúng thứ tự phép tính.'],
     vd:{de:'Đổi 30 °C ra °F.',giai:['30 · 1,8 = 54.','54 + 32 = 86 °F.']},
     sai:'Cộng 32 trước rồi mới nhân 1,8.'},
  ],
  giai:{tnd:'Tính giá trị mỗi khoảng rồi xem mực chất lỏng ngang vạch nào.',cl:'Lấy nhiệt độ cao nhất trừ nhiệt độ thấp nhất.',am:'Tính từ nhiệt độ âm lên 0 °C rồi từ 0 °C lên.',tb:'Cộng các lần đo rồi chia cho số lần.',tnn:'Tính phần nhiệt độ tăng thêm rồi cộng với lúc đầu.',f:'Nhân 1,8 trước, cộng 32 sau.',c:'Trừ 32 trước, chia 1,8 sau.'},
},6);
