/* Bài học: Khoa học tự nhiên 7, Bài 39. Sinh sản vô tính ở sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(39,{
  moTa:'Các hình thức sinh sản vô tính ở thực vật, động vật và ứng dụng giâm, chiết, ghép, nuôi cấy mô.',
  mucTieu:['Nêu được khái niệm sinh sản vô tính.','Nhận ra được bộ phận sinh sản sinh dưỡng của cây.','Phân biệt được giâm, chiết, ghép, nuôi cấy mô.'],
  lyThuyet:[
    {t:'Sinh sản vô tính là gì?',
     h:'<p>Là hình thức sinh sản <b>không có sự kết hợp</b> của giao tử đực và giao tử cái. Con sinh ra giống nhau và <b>giống cơ thể mẹ</b>.</p>'+y([['Ở động vật: nảy chồi','thuỷ tức'],['Phân mảnh','giun dẹp, sao biển'],['Trinh sản','ong: trứng không thụ tinh nở thành ong đực'],['Phân đôi (sinh vật đơn bào)','vi khuẩn, trùng roi, trùng biến hình']]),
     hoi:{q:'Con sinh ra từ sinh sản vô tính',o:['giống cơ thể mẹ','khác hẳn cơ thể mẹ','luôn có cả đặc điểm bố và mẹ','không sống được'],d:0,g:'Không có sự kết hợp giao tử nên không có đặc điểm mới.'}},
    {t:'Sinh sản sinh dưỡng ở thực vật',
     h:'<p>Cây mới mọc từ rễ, thân, lá của cây mẹ:</p>'+y([['Rễ củ','khoai lang'],['Thân củ','khoai tây'],['Thân rễ','gừng, nghệ, cỏ tranh'],['Thân bò','rau má, dâu tây'],['Lá','lá bỏng (sống đời)']]),
     saiHay:'Coi củ khoai tây là rễ. Củ khoai tây là thân, trên củ có các mắt chồi.',
     hoi:{q:'Cây rau má sinh sản sinh dưỡng bằng',o:['lá','rễ củ','thân củ','thân bò'],d:3,g:'Mỗi mấu thân chạm đất mọc rễ, thành cây mới.'}},
    {t:'Ứng dụng',
     h:y([['Giâm cành','cắt cành cắm xuống đất ẩm cho ra rễ: mía, sắn, rau muống'],['Chiết cành','làm cho cành ra rễ ngay trên cây mẹ rồi mới cắt: cam, bưởi, vải'],['Ghép cành','gắn cành hoặc mắt của cây này lên gốc cây khác'],['Nuôi cấy mô','từ một mẫu mô nhỏ tạo hàng loạt cây con sạch bệnh']])+'<p>Lợi ích: nhân nhanh, giữ nguyên đặc tính tốt của cây mẹ, mau ra quả.</p>',
     hoi:{q:'Cành ra rễ khi còn ở trên cây mẹ là',o:['giâm cành','ghép cành','chiết cành','gieo hạt'],d:2,g:'Bọc đất quanh chỗ khoanh vỏ, ra rễ rồi mới cắt.'}},
  ],
  nhoNhanh:[['Vô tính','Không có kết hợp giao tử'],['Con','Giống cơ thể mẹ'],['Thuỷ tức','Nảy chồi'],['Vi khuẩn','Phân đôi'],['Khoai tây, khoai lang','Thân củ, rễ củ'],['n lần phân đôi','2 nhân với chính nó n lần']],
  dang:[
    {t:'Hình thức và ứng dụng',ids:['vt','cq','dv','ud','gc'],
     nhan:'Hỏi hình thức sinh sản của một loài, bộ phận sinh sản của cây, so sánh giâm, chiết, ghép.',
     cach:['Ở cây: xem cây con mọc từ rễ, thân hay lá.','Giâm: cắt trước, ra rễ sau. Chiết: ra rễ trước, cắt sau.'],
     vd:{de:'Trồng mía bằng cách cắm từng đoạn thân xuống đất là cách nào?',giai:['Cắt thân trước rồi mới ra rễ.','Giâm cành.']},
     sai:'Nhầm giâm cành với chiết cành.'},
    {t:'Tính số vi khuẩn sau nhiều lần phân đôi',ids:['ch'],
     nhan:'Cho số lần phân đôi hoặc thời gian mỗi lần.',
     cach:['Mỗi lần phân đôi, số vi khuẩn gấp đôi.','Sau n lần: 2^n.'],
     vd:{de:'Một vi khuẩn cứ 20 phút phân đôi một lần. Sau 2 giờ có bao nhiêu?',giai:['120 : 20 = 6 lần.','2^6 = 64 vi khuẩn.']},
     sai:'Lấy 2 nhân 6 thành 12.'},
  ],
  giai:{ch:'Mỗi lần phân đôi, số lượng gấp đôi.'},
},7);
