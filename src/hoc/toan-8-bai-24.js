/* Bài học: Toán 8, Bài 24. Phép nhân và phép chia phân thức đại số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:24,ch:6,
  moTa:'Nhân, chia phân thức đại số, phân thức nghịch đảo, rút gọn trước khi nhân; tính giá trị biểu thức; có câu tự luyện chấm ngay.',
  mucTieu:['Nhân, chia được hai phân thức.','Biết phân tích và rút gọn trước khi nhân.','Tính được giá trị của biểu thức có nhiều phép tính.'],
  lyThuyet:[
    {t:'Phép nhân',
     h:`<p style="text-align:center;font-size:1.1em">$[A|B]*[C|D] = [A*C|B*D]$</p>
        <p>Phân tích tử, mẫu thành nhân tử và <b>rút gọn trước</b> khi nhân cho gọn. Ví dụ $[x + 1|x - 3]*[x^2 - 9|2x + 2] = [(x + 1)(x - 3)(x + 3)|(x - 3)*2(x + 1)] = [x + 3|2]$.</p>`,
     saiHay:'Quy đồng mẫu như khi cộng. Phép nhân không cần quy đồng.',
     hoi:{q:'$[2x|y]*[y^2|4]$ bằng',o:['$[xy|2]$','$[2xy|4y]$','$[xy^2|2]$','$2xy$'],d:0,g:'$[2xy^2|4y] = [xy|2]$.'}},
    {t:'Phép chia',
     h:`<p>Phân thức nghịch đảo của $[C|D]$ là $[D|C]$ (với $C ≠ 0$). Chia cho một phân thức là <b>nhân với nghịch đảo</b> của nó:</p>
        <p style="text-align:center;font-size:1.1em">$[A|B] : [C|D] = [A|B]*[D|C]$</p>`,
     saiHay:'Nghịch đảo phân thức thứ nhất, hoặc nghịch đảo cả hai. Chỉ nghịch đảo phân thức đứng sau dấu chia.',
     hoi:{q:'$[x|3] : [x^2|6]$ bằng',o:['$[x^3|18]$','$[x|2]$','$[2|x]$','$2x$'],d:2,g:'$[x|3]*[6|x^2] = [2|x]$.'}},
    {t:'Biểu thức có nhiều phép tính',
     h:`<ul><li>Thứ tự: trong ngoặc trước, nhân chia trước, cộng trừ sau.</li><li>Phép nhân phân phối với phép cộng, dùng khi có nhân tử chung.</li><li>Chỉ kết luận giá trị sau khi đã xét điều kiện xác định.</li></ul>`,
     hoi:{q:'$(1 + [1|x])*[x|x + 1]$ (với $x ≠ 0$, $x ≠ -1$) bằng',o:['$x$','$[1|x]$','$x + 1$','1'],d:3,g:'$1 + [1|x] = [x + 1|x]$, nhân với $[x|x + 1]$ được 1.'}},
  ],
  nhoNhanh:[['Nhân','Tử nhân tử, mẫu nhân mẫu'],['Chia','Nhân với nghịch đảo'],['Trước khi nhân','Phân tích và rút gọn'],['Không cần','Quy đồng']],
  dang:[
    {t:'Nhân, chia phân thức',ids:['m8-6-mul','m8n-24-mul','m8n-24-mulpoly','m8n-24-inv','m8-6-div','m8n-24-div','ds8-6-theory','ds8-6-ops','ds8n-24-ops'],
     nhan:'Cho tích hoặc thương hai phân thức.',
     cach:['Chia thì đổi thành nhân với nghịch đảo.','Phân tích thành nhân tử.','Rút gọn nhân tử chung ở tử và mẫu.'],
     vd:{de:'Tính $[x^2 - 4|3x] : [x + 2|6x^2]$.',giai:['$= [x^2 - 4|3x]*[6x^2|x + 2]$.','$= [(x - 2)(x + 2)*6x^2|3x*(x + 2)]$.','$= 2x(x - 2)$.']},
     sai:'Gạch $x$ ở một hạng tử của $x^2 - 4$ với $3x$.'},
    {t:'Rút gọn rồi tính giá trị',ids:['t8-6-expr','t8x-24-val','t8n-24-mono','t8n-24-chain'],
     nhan:'Biểu thức $P$ là tích hoặc thương, kèm giá trị của biến.',
     cach:['Rút gọn hết mức.','Thay số.','Tích dài: tử của phân thức trước thường rút gọn với mẫu của phân thức sau.'],
     vd:{de:'Tính $P = [x + 1|x]*[x + 2|x + 1]*[x + 3|x + 2]$ tại $x = 6$.',giai:['Các nhân tử $x + 1$, $x + 2$ triệt tiêu.','$P = [x + 3|x]$.','Tại $x = 6$: $P = [9|6] = 1,5$.']},
     sai:'Thay số ngay từ đầu nên phải nhân các phân số cồng kềnh.'},
  ],
  giai:{
    'm8-6-mul':['*'],'m8n-24-mul':['*'],'m8n-24-mulpoly':['Phân tích các đa thức thành nhân tử rồi rút gọn.','*'],'m8n-24-inv':['*'],'m8-6-div':['*'],'m8n-24-div':['Chia cho một phân thức là nhân với phân thức nghịch đảo.','*'],
    't8-6-expr':['*'],'t8x-24-val':['*'],'t8n-24-mono':['*'],'t8n-24-chain':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
