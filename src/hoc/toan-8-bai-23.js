/* Bài học: Toán 8, Bài 23. Phép cộng và phép trừ phân thức đại số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:23,ch:6,
  moTa:'Cộng, trừ phân thức cùng mẫu và khác mẫu, phân thức đối, lỗi dấu khi trừ; rút gọn rồi tính giá trị; có câu tự luyện.',
  mucTieu:['Cộng, trừ được phân thức cùng mẫu.','Quy đồng để cộng, trừ phân thức khác mẫu.','Rút gọn biểu thức và tính giá trị.'],
  lyThuyet:[
    {t:'Cộng, trừ hai phân thức cùng mẫu',
     h:`<p style="text-align:center;font-size:1.1em">$[A|M] + [B|M] = [A + B|M]$, $[A|M] - [B|M] = [A - B|M]$</p>
        <p>Khi trừ, đặt tử thức thứ hai trong ngoặc: $[2x + 1|x - 3] - [x - 4|x - 3] = [2x + 1 - (x - 4)|x - 3] = [x + 5|x - 3]$.</p>`,
     saiHay:'Quên ngoặc nên chỉ đổi dấu hạng tử đầu: $2x + 1 - x - 4$.',
     hoi:{q:'$[3x|x + 1] - [x - 2|x + 1]$ bằng',o:['$[2x - 2|x + 1]$','$[2x + 2|x + 1]$','$[4x - 2|x + 1]$','$2x$'],d:1,g:'$3x - (x - 2) = 2x + 2$. Rút gọn tiếp được 2.'}},
    {t:'Cộng, trừ hai phân thức khác mẫu',
     h:`<ol><li>Phân tích các mẫu, tìm mẫu thức chung.</li><li>Quy đồng.</li><li>Cộng, trừ các tử.</li><li>Rút gọn kết quả nếu được.</li></ol>
        <p>Ví dụ $[1|x - 1] + [1|x + 1] = [x + 1 + x - 1|(x - 1)(x + 1)] = [2x|x^2 - 1]$.</p>`,
     saiHay:'Cộng tử với tử, mẫu với mẫu: $[1|x] + [1|2] ≠ [2|x + 2]$.',
     hoi:{q:'$[1|x] + [1|2]$ bằng',o:['$[2|x + 2]$','$[1|2x]$','$[2|2x]$','$[x + 2|2x]$'],d:3,g:'Mẫu thức chung $2x$: $[2|2x] + [x|2x]$.'}},
    {t:'Phân thức đối, dấu của mẫu',
     h:`<p>Phân thức đối của $[A|B]$ là $-[A|B] = [-A|B] = [A|-B]$. Trừ một phân thức là cộng với phân thức đối.</p>
        <p>Hai mẫu đối nhau thì đổi dấu một phân thức: $[x|x - 1] + [1|1 - x] = [x|x - 1] - [1|x - 1] = 1$.</p>`,
     hoi:{q:'$[x^2|x - 2] + [4|2 - x]$ bằng',o:['$x + 2$','$x - 2$','$[x^2 + 4|x - 2]$','$[x^2 + 4|2 - x]$'],d:0,g:'$[x^2 - 4|x - 2] = x + 2$ (với $x ≠ 2$).'}},
  ],
  nhoNhanh:[['Cùng mẫu','Cộng, trừ tử, giữ nguyên mẫu'],['Khác mẫu','Quy đồng trước'],['Khi trừ','Đặt tử thứ hai trong ngoặc'],['Mẫu đối nhau','Đổi dấu một phân thức'],['Cuối cùng','Rút gọn kết quả']],
  dang:[
    {t:'Cộng, trừ phân thức',ids:['m8-6-add','m8-6-sub','m8-6-opp','m8-6-common','m8-6-adddiff','t8-6-sum','ds8r-23-add'],
     nhan:'Yêu cầu tính tổng, hiệu, tìm mẫu thức chung hoặc phân thức đối.',
     cach:['So hai mẫu: giống nhau, đối nhau hay khác hẳn.','Quy đồng nếu khác mẫu.','Trừ thì mở ngoặc đổi dấu mọi hạng tử.'],
     vd:{de:'Tính $[3|x - 2] - [2|x + 2]$.',giai:['Mẫu thức chung: $(x - 2)(x + 2)$.','$[3(x + 2) - 2(x - 2)|x^2 - 4]$.','$= [3x + 6 - 2x + 4|x^2 - 4] = [x + 10|x^2 - 4]$.']},
     sai:'$-2(x - 2)$ viết thành $-2x - 4$.'},
    {t:'Rút gọn, tính giá trị',ids:['t8r-23-val','ds8n5-23-frac','m8n5-22-val','t8-6-abc'],
     nhan:'Biểu thức có nhiều phân thức kèm giá trị của biến, hoặc kèm hệ thức cho trước.',
     cach:['Tìm điều kiện xác định.','Rút gọn thành một phân thức.','Thay số, hoặc dùng hệ thức đã cho.','Hay gặp: $a + b + c = 0$ thì $a^3 + b^3 + c^3 = 3abc$.'],
     vd:{de:'Rút gọn $P = [x|x - 3] - [9|x^2 - 3x]$ rồi tính tại $x = 6$.',giai:['Điều kiện: $x ≠ 0$, $x ≠ 3$.','$P = [x^2 - 9|x(x - 3)] = [x + 3|x]$.','Tại $x = 6$: $P = [9|6] = 1,5$.']},
     sai:'Thay số khi chưa kiểm tra điều kiện xác định.'},
  ],
  giai:{
    'm8-6-add':['*'],'m8-6-sub':['*'],'m8-6-opp':['*'],'m8-6-common':['*'],'m8-6-adddiff':['*'],'t8-6-sum':['*'],'t8r-23-val':['*'],'t8-6-abc':['*'],
    'm8n5-22-val':[['5x ≠|≠ [0-9]*y|= [0-9]+y',['Rút $x$ theo $y$ từ hệ thức đã cho rồi thay vào phân thức.','*']],['',['Bình phương hai vế để xuất hiện $x^2 + [1|x^2]$, rồi bình phương thêm lần nữa.','*']]],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
