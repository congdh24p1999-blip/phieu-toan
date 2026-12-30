/* Bài học: Toán 6, Bài 7. Thứ tự thực hiện các phép tính. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:7,ch:1,
  moTa:'Thứ tự thực hiện các phép tính khi có và không có dấu ngoặc, tính giá trị biểu thức, bài toán thực tế; câu tự luyện chấm ngay.',
  mucTieu:['Tính đúng thứ tự với biểu thức không có ngoặc.','Tính đúng thứ tự các loại ngoặc.','Lập được biểu thức cho bài toán thực tế.'],
  lyThuyet:[
    {t:'Biểu thức không có dấu ngoặc',
     h:`<ul><li>Chỉ có cộng, trừ (hoặc chỉ có nhân, chia): làm <b>từ trái sang phải</b>.</li><li>Có nhiều loại phép tính: <b>luỹ thừa</b> → <b>nhân và chia</b> → <b>cộng và trừ</b>.</li></ul>
        <p>$60 : 5*3 = 12*3 = 36$.</p><p>$5*3^2 - 18 : 6 = 5*9 - 3 = 45 - 3 = 42$.</p>`,
     saiHay:'$60 : 5*3 = 60 : 15 = 4$. Nhân và chia ngang hàng nhau, phải làm từ trái sang phải.',
     hoi:{q:'$20 - 8 : 4 + 3$ bằng',o:['6','21','15','9'],d:1,g:'$8 : 4 = 2$, rồi $20 - 2 + 3 = 21$.'}},
    {t:'Biểu thức có dấu ngoặc',
     h:`<p>Làm trong ngoặc trước, theo thứ tự <b>( ) → [ ] → { }</b>. Trong mỗi ngoặc vẫn theo thứ tự luỹ thừa, nhân chia, cộng trừ.</p>
        <p>$80 - [130 - (12 - 4)^2] = 80 - [130 - 64] = 80 - 66 = 14$.</p>`,
     saiHay:'$(3 + 2)^2 = 3^2 + 2^2 = 13$. Phải cộng trong ngoặc trước: $5^2 = 25$.',
     hoi:{q:'$2*[15 - (4 + 5)]$ bằng',o:['12','32','21','6'],d:0,g:'$4 + 5 = 9$; $15 - 9 = 6$; $2*6 = 12$.'}},
    {t:'Biểu thức có chữ',
     h:`<p>Thay chữ bằng số đã cho rồi tính theo đúng thứ tự.</p><p>Với $a = 3$: $2*a^2 + 5 = 2*3^2 + 5 = 2*9 + 5 = 23$.</p>`,
     saiHay:'$2*3^2 = 6^2 = 36$. Luỹ thừa làm trước phép nhân.',
     hoi:{q:'Với $x = 4$, biểu thức $50 - 3*x$ bằng',o:['188','38','46','62'],d:1,g:'$50 - 3*4 = 50 - 12 = 38$.'}},
  ],
  nhoNhanh:[['Không ngoặc','Luỹ thừa → nhân, chia → cộng, trừ'],['Cùng loại','Từ trái sang phải'],['Có ngoặc','( ) → [ ] → { }'],['Có chữ','Thay số rồi tính']],
  dang:[
    {t:'Biểu thức không có ngoặc',ids:['k6x-7-rule','k6-7-order','m6r-7-order','t6-7-calc','ds6-7-expr'],
     nhan:'Biểu thức có nhiều phép tính nối tiếp, có thể có luỹ thừa.',
     cach:['Tính luỹ thừa.','Tính các tích, thương từ trái sang phải.','Cuối cùng cộng, trừ từ trái sang phải.'],
     vd:{de:'Tính $2^4*3 - 36 : 9*2$.',giai:['$2^4 = 16$.','$16*3 = 48$; $36 : 9*2 = 4*2 = 8$.','$48 - 8 = 40$.']},
     sai:'Tính $9*2 = 18$ trước rồi lấy $36 : 18$.'},
    {t:'Biểu thức có ngoặc, có chữ',ids:['m6f-7-nest','t6x-7-expr','t6f-7-ab','t6f-7-pow','ds6f-7-order'],
     nhan:'Có một hoặc nhiều lớp ngoặc; hoặc cho giá trị của chữ.',
     cach:['Thay chữ bằng số (nếu có).','Tính ngoặc trong cùng rồi ra dần.','Mỗi dòng viết lại cả biểu thức, thay phần vừa tính.'],
     vd:{de:'Tính {20 + [60 − (5 + 2)<sup>2</sup>]} : 31.',giai:['$(5 + 2)^2 = 7^2 = 49$.','$60 - 49 = 11$.','$20 + 11 = 31$; $31 : 31 = 1$.']},
     sai:'Bỏ ngoặc rồi tính từ trái sang phải.'},
    {t:'Bài toán thực tế',ids:['m6f-7-floor','t6f-7-tv'],
     nhan:'Nhiều khoản tiền cộng lại, hoặc tính trung bình cộng.',
     cach:['Viết một biểu thức cho cả bài.','Trung bình cộng: tổng tất cả chia cho số lượng, tổng phải đặt trong ngoặc.','Tính theo đúng thứ tự, ghi đơn vị.'],
     vd:{de:'Ba tháng đầu mỗi tháng bán 120 xe, ba tháng sau bán tất cả 480 xe. Trung bình mỗi tháng bán bao nhiêu xe?',giai:['$(120*3 + 480) : 6$','$= (360 + 480) : 6 = 840 : 6 = 140$ (xe).']},
     sai:'Lấy $(120 + 480) : 2$, quên rằng 480 là của ba tháng.'},
  ],
  giai:{'k6x-7-rule':['*','=>'],'k6-7-order':['*'],'m6r-7-order':['*'],'t6-7-calc':['Nhân, chia trước; cộng, trừ sau. Có luỹ thừa thì tính luỹ thừa đầu tiên.','*'],'m6f-7-nest':['*'],'t6x-7-expr':['*'],'t6f-7-ab':['Thay số rồi tính trong ngoặc trước.','*'],'t6f-7-pow':['*'],'m6f-7-floor':['Tính tiền từng loại gỗ và tiền công rồi cộng lại.','*'],'t6f-7-tv':['Lấy tổng số ti vi của 12 tháng chia cho 12.','*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
