/* Bài học: Khoa học tự nhiên 8, Bài 44. Hệ sinh thái */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(44,{
  sim:'sinh-hieusuat',
  moTa:'Hệ sinh thái, thành phần, chuỗi và lưới thức ăn, tháp sinh thái, vòng tuần hoàn các chất.',
  mucTieu:['Kể được thành phần vô sinh, hữu sinh của hệ sinh thái.','Viết được chuỗi thức ăn, xác định bậc dinh dưỡng.','Tính được năng lượng qua các bậc dinh dưỡng.'],
  lyThuyet:[
    {t:'Hệ sinh thái',
     h:'<p>Hệ sinh thái gồm <b>quần xã sinh vật</b> và <b>môi trường sống</b> của chúng.</p>'+y([['Sinh vật sản xuất','tự tổng hợp chất hữu cơ: cây xanh, tảo'],['Sinh vật tiêu thụ','động vật ăn thực vật, ăn động vật'],['Sinh vật phân giải','vi khuẩn, nấm: biến xác, chất thải thành chất vô cơ']])+'<p>Có hệ sinh thái tự nhiên (rừng, biển) và nhân tạo (đồng ruộng, bể cá).</p>',
     hoi:{q:'Sinh vật phân giải là',o:['cỏ','châu chấu','nấm','hổ'],d:2,g:'Nấm phân giải xác sinh vật.'}},
    {t:'Chuỗi và lưới thức ăn',
     h:'<p>Chuỗi thức ăn là dãy các loài có quan hệ <b>loài trước là thức ăn của loài sau</b>. Nhiều chuỗi có mắt xích chung tạo thành lưới thức ăn.</p>'+giua('cỏ → châu chấu → ếch → rắn → đại bàng')+'<p>Cỏ là sinh vật sản xuất; châu chấu là sinh vật tiêu thụ <b>bậc 1</b>; ếch là bậc 2; rắn là bậc 3.</p>',
     saiHay:'Vẽ mũi tên từ con ăn tới con bị ăn. Mũi tên phải chỉ tới <b>sinh vật ăn</b>.',
     hoi:{q:'Trong chuỗi lúa → chuột → rắn → diều hâu, rắn là sinh vật tiêu thụ',o:['bậc 2','bậc 1','bậc 3','bậc 4'],d:0,g:'Chuột bậc 1, rắn bậc 2.'}},
    {t:'Tháp sinh thái và năng lượng',
     h:'<p>Năng lượng đi từ sinh vật sản xuất lên các bậc trên và <b>giảm mạnh</b> qua mỗi bậc, chỉ còn khoảng 10%. Phần lớn mất đi do hô hấp, chất thải. Vì vậy chuỗi thức ăn thường ngắn, tháp năng lượng luôn có đáy rộng.</p><p>Các chất như carbon, nước thì được <b>tuần hoàn</b>: từ môi trường vào sinh vật rồi trở lại môi trường.</p>',
     hoi:{q:'Cỏ tích luỹ 10 000 kcal, mỗi bậc giữ lại 10%. Sinh vật tiêu thụ bậc 1 có',o:['10 000 kcal','100 kcal','9 000 kcal','1 000 kcal'],d:3,g:'10 000 · 10%.'}},
  ],
  nhoNhanh:[['Hệ sinh thái','Quần xã + môi trường sống'],['Sản xuất, tiêu thụ, phân giải','Cây xanh; động vật; nấm, vi khuẩn'],['Mũi tên trong chuỗi','Chỉ tới sinh vật ăn'],['Tiêu thụ bậc 1','Ăn sinh vật sản xuất'],['Năng lượng','Còn khoảng 10% sau mỗi bậc']],
  dang:[
    {t:'Thành phần hệ sinh thái',ids:['hs','sx'],
     nhan:'Cho danh sách sinh vật, hỏi thuộc nhóm nào.',
     cach:['Có quang hợp: sản xuất.','Ăn sinh vật khác: tiêu thụ.','Sống trên xác, chất thải: phân giải.'],
     vd:{de:'Nấm rơm có phải sinh vật sản xuất không?',giai:['Nấm không quang hợp.','Là sinh vật phân giải.']},
     sai:'Xếp nấm vào sinh vật sản xuất vì trông giống cây.'},
    {t:'Chuỗi, lưới thức ăn và năng lượng',ids:['ct','bd','mx','h2','lt'],
     nhan:'Hỏi chuỗi đúng, bậc tiêu thụ, một loài mất đi thì sao, năng lượng còn lại.',
     cach:['Chuỗi bắt đầu từ sinh vật sản xuất.','Mất một mắt xích: loài bị nó ăn tăng, loài ăn nó giảm.','Mỗi bậc nhân với 10%.'],
     vd:{de:'Trong chuỗi lá cây → sâu → chim sâu → rắn, chim sâu mất hết thì sao?',giai:['Sâu không bị ăn nên tăng.','Rắn thiếu thức ăn nên giảm.']},
     sai:'Nhầm bậc dinh dưỡng với bậc tiêu thụ: tiêu thụ bậc 1 là bậc dinh dưỡng thứ 2.'},
  ],
  giai:{sx:'Chọn các sinh vật quang hợp được. =>',hs:'Lấy năng lượng của bậc trước nhân với phần trăm đề cho.',h2:'Nhân 10% cho mỗi lần lên một bậc.'},
},8);
