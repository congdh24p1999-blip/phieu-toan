/* Bài học: Toán 7, Bài 1. Tập hợp các số hữu tỉ. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{trucDiem}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:1,ch:1,
  moTa:'Số hữu tỉ là gì, số đối, biểu diễn trên trục số, so sánh hai số hữu tỉ; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra một số có phải số hữu tỉ hay không, dùng đúng kí hiệu ∈, ∉.','Tìm được số đối, biểu diễn được số hữu tỉ trên trục số.','So sánh được hai số hữu tỉ.'],
  lyThuyet:[
    {t:'Số hữu tỉ là gì',
     h:`<p><b>Số hữu tỉ</b> là số viết được dưới dạng phân số $[a|b]$ với $a$, $b$ là số nguyên và $b ≠ 0$. Tập hợp các số hữu tỉ kí hiệu là ℚ.</p>
        <p>Số nguyên, số thập phân đã học và hỗn số đều là số hữu tỉ:</p><ul><li>$-7 = [-7|1]$</li><li>$0,6 = [6|10]$</li><li>$1[1|2] = [3|2]$</li></ul>
        <p>Quan hệ giữa các tập hợp: ℕ ⊂ ℤ ⊂ ℚ.</p>`,
     saiHay:'Nghĩ rằng $-5$ không phải số hữu tỉ vì nó là số nguyên. Mọi số nguyên đều viết được thành phân số có mẫu 1.',
     hoi:{q:'Khẳng định nào đúng?',o:['$[2|3]$ ∈ ℤ','$-4$ ∉ ℚ','$-1,2$ ∈ ℚ','$[1|2]$ ∈ ℕ'],d:2,g:'$-1,2 = [-12|10]$ là phân số nên $-1,2$ là số hữu tỉ.'}},
    {t:'Số đối',
     h:`<p>Mỗi số hữu tỉ $m$ có một số đối là $-m$. Hai số đối nhau có <b>tổng bằng 0</b>.</p>
        <p>Số đối của $[4|9]$ là $-[4|9]$; số đối của $-2,5$ là $2,5$; số đối của 0 là 0.</p>`,
     saiHay:'Nhầm số đối với số nghịch đảo. Số đối của $[4|9]$ là $-[4|9]$, còn $[9|4]$ là số nghịch đảo.',
     hoi:{q:'Số đối của $-[3|7]$ là',o:['$[7|3]$','$-[7|3]$','$[3|7]$','$-[3|7]$'],d:2,g:'$-[3|7] + [3|7] = 0$ nên số đối là $[3|7]$.'}},
    {t:'Biểu diễn trên trục số',
     h:`<p>Muốn biểu diễn $[3|2]$: chia mỗi đoạn đơn vị thành <b>2 phần bằng nhau</b> (theo mẫu), rồi đếm từ gốc sang phải <b>3 phần</b> (theo tử). Số âm thì đếm sang trái.</p>
        ${trucDiem('Trục số có điểm −1/2 và 3/2, mỗi đơn vị chia hai phần',-2,3,[[-.5,'−1/2'],[1.5,'3/2']],2)}
        <p>Hai số đối nhau nằm về hai phía của gốc $O$ và cách đều $O$.</p>`,
     hoi:{q:'Trên trục số, điểm biểu diễn $[7|3]$ nằm giữa hai số nguyên nào?',o:['1 và 2','2 và 3','3 và 4','7 và 8'],d:1,g:'$[6|3] = 2$ và $[9|3] = 3$, mà $6 < 7 < 9$ nên $2 < [7|3] < 3$.'}},
    {t:'So sánh hai số hữu tỉ',
     h:`<p>Viết hai số dưới dạng phân số có <b>cùng mẫu dương</b> rồi so sánh tử, hoặc đổi cả hai ra số thập phân.</p>
        <p>Trên trục số, nếu $a < b$ thì điểm $a$ nằm trước (bên trái) điểm $b$. Số âm < 0 < số dương.</p>
        <p>Ví dụ so sánh $-[2|3]$ và $-[3|4]$: $-[2|3] = [-8|12]$, $-[3|4] = [-9|12]$. Vì $-8 > -9$ nên $-[2|3] > -[3|4]$.</p>`,
     saiHay:'So sánh hai số âm như số dương. $[3|4] > [2|3]$ nhưng $-[3|4] < -[2|3]$.',
     hoi:{q:'Số nào nhỏ nhất?',o:['$-[1|2]$','$-0,7$','$[1|5]$','0'],d:1,g:'$-0,7 < -0,5 < 0 < 0,2$.'}},
  ],
  nhoNhanh:[['Số hữu tỉ','Viết được thành phân số, mẫu khác 0'],['Số đối','Đổi dấu, tổng bằng 0'],['Trục số','Mẫu là số phần chia, tử là số phần đếm'],['So sánh số âm','Phần số càng lớn thì số càng nhỏ']],
  dang:[
    {t:'Nhận biết số hữu tỉ, số đối',ids:['m7-1-set','m7h-1-belong','m7-1-opp','m7h-1-neg','ds7h-1-q','ds7r-1-q'],
     nhan:'Có kí hiệu ∈, ∉ với ℕ, ℤ, ℚ; hỏi số đối; hỏi số hữu tỉ âm, dương.',
     cach:['Rút gọn phân số trước nếu rút gọn được.','Viết được thành phân số thì thuộc ℚ. Phân số tối giản có mẫu khác 1 thì không thuộc ℤ.','Tử và mẫu cùng dấu là số dương, khác dấu là số âm.'],
     vd:{de:'Trong các số $-3$; $[6|-2]$; $[-4|-5]$; $0$; $2,1$, số nào là số nguyên, số nào là số hữu tỉ âm?',giai:['$[6|-2] = -3$; $[-4|-5] = [4|5]$.','Số nguyên: $-3$; $[6|-2]$; 0.','Số hữu tỉ âm: $-3$ và $[6|-2]$. Số 0 không âm cũng không dương.']},
     sai:'Thấy $[-4|-5]$ có dấu trừ nên cho là số âm.'},
    {t:'Vị trí trên trục số',ids:['m7h-1-axis','ds7-abs'],
     nhan:'Hỏi điểm biểu diễn nằm giữa hai số nguyên nào, bên trái hay bên phải gốc $O$.',
     cach:['Đổi phân số ra số thập phân hoặc hỗn số.','Tìm hai số nguyên liên tiếp kẹp số đó.','Số âm nằm bên trái $O$, số dương nằm bên phải $O$.'],
     vd:{de:'Điểm biểu diễn $-[7|4]$ nằm giữa hai số nguyên nào?',giai:['$-[7|4] = -1,75$.','$-2 < -1,75 < -1$.','Điểm đó nằm giữa $-2$ và $-1$.']},
     sai:'Với số âm, viết $-1,75$ nằm giữa $-1$ và 0.'},
    {t:'So sánh, sắp xếp',ids:['m7-1-cmp','m7h-1-max','m7h-1-whtr'],
     nhan:'Hỏi số lớn nhất, nhỏ nhất, hoặc so một tỉ số với các mức cho sẵn.',
     cach:['Tách riêng số âm và số dương.','Đổi hết ra số thập phân, hoặc quy đồng mẫu.','So từng nhóm; nhớ hai số âm thì đảo chiều.'],
     vd:{de:'Sắp xếp theo thứ tự tăng dần: $-[5|4]$; $0,3$; $-1,3$; $[1|3]$.',giai:['$-[5|4] = -1,25$ và $[1|3] = 0,333…$','Số âm: $-1,3 < -1,25$. Số dương: $0,3 < 0,333…$','Thứ tự tăng dần: $-1,3$; $-[5|4]$; $0,3$; $[1|3]$.']},
     sai:'So sánh $[1|3]$ với $0,3$ rồi coi hai số bằng nhau. $[1|3] = 0,333…$ lớn hơn.'},
    {t:'Đếm số nguyên trong một khoảng',ids:['t7x-1-int','t7h-1-count'],
     nhan:'Cho hai đầu là phân số, hỏi có bao nhiêu số nguyên $x$ ở giữa.',
     cach:['Đổi hai đầu ra số thập phân.','Nếu $x$ nằm trên tử thì nhân cả hai đầu với mẫu dương.','Liệt kê số nguyên nhỏ nhất và lớn nhất, nhớ đếm cả số 0.'],
     vd:{de:'Có bao nhiêu số nguyên $x$ thoả mãn $-[5|2] < x < [7|3]$?',giai:['$-[5|2] = -2,5$ và $[7|3] ≈ 2,33$.','$x$ nhận các giá trị $-2$; $-1$; 0; 1; 2.','Có 5 số nguyên.']},
     sai:'Lấy cả hai đầu mút khi đề ghi dấu < chứ không phải ≤.'},
  ],
  giai:{
    'm7-1-set':['Mọi số nguyên đều là số hữu tỉ; phân số tối giản có mẫu khác 1 thì không là số nguyên.','*'],'m7h-1-belong':['*','=>'],'m7-1-opp':['*'],'m7h-1-neg':['*','Xét dấu của từng số rồi chọn.','=>'],
    'm7h-1-axis':['*','=>'],'m7-1-cmp':['*'],'m7h-1-max':['*'],'m7h-1-whtr':['*'],'t7x-1-int':['*'],'t7h-1-count':['*'],
  },
  tuLuyen:{so:8,nlc:5,ds:1,tln:2},
});
