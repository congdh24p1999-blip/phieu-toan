/* Bài học: Toán 8, Bài 3. Phép cộng và phép trừ đa thức. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:3,ch:1,
  moTa:'Cộng, trừ đa thức nhiều biến, quy tắc bỏ ngoặc, tìm đa thức chưa biết, bài chu vi; mỗi dạng có cách giải và câu tự luyện.',
  mucTieu:['Cộng, trừ được hai hay nhiều đa thức.','Bỏ ngoặc đúng dấu.','Tìm được đa thức chưa biết trong một đẳng thức.'],
  lyThuyet:[
    {t:'Cộng hai đa thức',
     h:`<ol><li>Viết hai đa thức trong ngoặc, nối bằng dấu cộng.</li><li>Bỏ ngoặc: trước ngoặc là dấu cộng thì <b>giữ nguyên dấu</b>.</li><li>Nhóm và cộng các hạng tử đồng dạng.</li></ol>
        <p>Ví dụ $(x^2 - 3xy) + (2x^2 + xy - 1) = x^2 - 3xy + 2x^2 + xy - 1 = 3x^2 - 2xy - 1$.</p>`,
     hoi:{q:'$(2x - y) + (x + 3y)$ bằng',o:['$3x + 2y$','$3x + 4y$','$x - 4y$','$3x - 2y$'],d:0,g:'$2x + x = 3x$; $-y + 3y = 2y$.'}},
    {t:'Trừ hai đa thức',
     h:`<p>Trước ngoặc là dấu trừ thì khi bỏ ngoặc phải <b>đổi dấu tất cả các hạng tử</b> trong ngoặc.</p>
        <p>Ví dụ $(4x^2 + xy) - (x^2 - 2xy + 5) = 4x^2 + xy - x^2 + 2xy - 5 = 3x^2 + 3xy - 5$.</p>`,
     saiHay:'Chỉ đổi dấu hạng tử đầu tiên trong ngoặc. Ở ví dụ trên, $-2xy$ phải thành $+2xy$ và $+5$ phải thành $-5$.',
     hoi:{q:'$(3x - 2) - (x - 5)$ bằng',o:['$2x - 7$','$2x + 3$','$2x - 3$','$4x - 7$'],d:1,g:'$3x - 2 - x + 5 = 2x + 3$.'}},
    {t:'Tính chất và cách tìm đa thức chưa biết',
     h:`<p>Phép cộng đa thức có tính chất giao hoán, kết hợp như cộng số, nên được đổi chỗ và nhóm tuỳ ý. Cũng vì thế:</p>
        <ul><li>$P + Q = R$ thì $Q = R - P$.</li><li>$P - Q = R$ thì $P = R + Q$ và $Q = P - R$.</li><li>Biết $P + Q$ và $P - Q$: cộng lại được $2P$, trừ đi được $2Q$.</li></ul>`,
     saiHay:'$P - Q = R$ mà lấy $Q = R - P$. Thử với số: $5 - 2 = 3$ thì $2 = 5 - 3$.',
     hoi:{q:'Biết $M + (x^2 - y) = 3x^2$. Đa thức $M$ là',o:['$4x^2 - y$','$2x^2 - y$','$2x^2 + y$','$2x^2$'],d:2,g:'$M = 3x^2 - (x^2 - y) = 3x^2 - x^2 + y = 2x^2 + y$.'}},
  ],
  nhoNhanh:[['Dấu cộng trước ngoặc','Bỏ ngoặc, giữ nguyên dấu'],['Dấu trừ trước ngoặc','Đổi dấu mọi hạng tử'],['$P + Q = R$','$Q = R - P$'],['Biết tổng và hiệu','Cộng lại được $2P$']],
  dang:[
    {t:'Cộng, trừ đa thức',ids:['c1-addsub','m8m-3-add','m8x-3-sub','m8m-3-deg','t8m-3-coef','ds8m-3-ops','ds8p-3-abc'],
     nhan:'Cho hai, ba đa thức, yêu cầu tính tổng, hiệu, tìm hệ số hoặc bậc của kết quả.',
     cach:['Đặt mỗi đa thức trong một cặp ngoặc.','Bỏ ngoặc, đổi dấu sau dấu trừ.','Cộng các hạng tử đồng dạng. Chỉ hỏi một hệ số thì chỉ cần tính nhóm đó.'],
     vd:{de:'Cho $A = 2x^2 - xy + 3$ và $B = x^2 + 4xy - y^2$. Tính $A - B$.',giai:['$A - B = (2x^2 - xy + 3) - (x^2 + 4xy - y^2)$.','$= 2x^2 - xy + 3 - x^2 - 4xy + y^2$.','$= x^2 - 5xy + y^2 + 3$.']},
     sai:'Không viết ngoặc cho đa thức bị trừ nên quên đổi dấu.'},
    {t:'Tìm đa thức chưa biết',ids:['m8m-3-findQ','m8p-3-half'],
     nhan:'Đẳng thức có một đa thức chưa biết, hoặc cho tổng và hiệu của hai đa thức.',
     cach:['Coi mỗi đa thức như một số, suy ra phép tính cần làm.','Cho cả $P + Q$ và $P - Q$ thì cộng hai vế để được $2P$.','Thử lại bằng cách thay vào đẳng thức ban đầu.'],
     vd:{de:'Tìm đa thức $Q$, biết $(x^2 - 2xy) - Q = 3x^2 + y^2$.',giai:['$Q$ là số trừ nên $Q = (x^2 - 2xy) - (3x^2 + y^2)$.','$Q = x^2 - 2xy - 3x^2 - y^2$.','$Q = -2x^2 - 2xy - y^2$.']},
     sai:'Lấy hiệu cộng với số bị trừ.'},
    {t:'Tính giá trị, bài chu vi',ids:['t8x-3-val','t8l-3-sum','t8m-3-perim'],
     nhan:'Tính tổng, hiệu tại giá trị cho trước, hoặc tính chu vi hình có cạnh là đa thức.',
     cach:['Rút gọn tổng, hiệu trước.','Thay số vào kết quả đã rút gọn.','Bài có đơn vị thì ghi đơn vị.'],
     vd:{de:'Hình chữ nhật có chiều dài $2x + y$ (cm), chiều rộng $x - y$ (cm). Tính chu vi khi $x = 5$, $y = 2$.',giai:['Nửa chu vi: $(2x + y) + (x - y) = 3x$.','Chu vi: $6x$ (cm).','Khi $x = 5$: $6*5 = 30$ (cm).']},
     sai:'Thay số ngay từ đầu, phải tính hai lần nên dễ nhầm.'},
  ],
  giai:{
    'c1-addsub':['*'],'m8m-3-add':['*'],'m8x-3-sub':['*'],'m8m-3-deg':['Tính hiệu trước, để ý các hạng tử triệt tiêu.','*'],'t8m-3-coef':['Bỏ ngoặc, đổi dấu các hạng tử của $B$, rồi cộng các hạng tử đồng dạng.','*'],
    'm8m-3-findQ':['Muốn tìm một số hạng, lấy tổng trừ đi số hạng kia.','*'],'m8p-3-half':['*'],'t8x-3-val':['Tính tổng (hiệu) hai đa thức trước rồi mới thay số.','*'],'t8l-3-sum':['Bỏ ngoặc, cộng các hạng tử đồng dạng rồi mới thay số.','*'],'t8m-3-perim':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
