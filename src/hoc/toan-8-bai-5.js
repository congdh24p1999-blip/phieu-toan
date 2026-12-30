/* Bài học: Toán 8, Bài 5. Phép chia đa thức cho đơn thức. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:5,ch:1,
  moTa:'Chia đơn thức cho đơn thức, chia đa thức cho đơn thức, điều kiện chia hết; mỗi dạng có cách giải và câu tự luyện chấm ngay.',
  mucTieu:['Biết khi nào đơn thức, đa thức chia hết cho một đơn thức.','Chia được đa thức cho đơn thức.','Tìm được số mũ để có phép chia hết.'],
  lyThuyet:[
    {t:'Chia đơn thức cho đơn thức',
     h:`<p>Đơn thức $A$ <b>chia hết</b> cho đơn thức $B$ ($B$ khác 0) khi mỗi biến của $B$ đều có trong $A$ với số mũ <b>không nhỏ hơn</b> số mũ trong $B$.</p>
        <p>Cách chia: hệ số chia hệ số; mỗi biến giữ nguyên, <b>trừ số mũ</b>.</p>
        <p>Ví dụ $15x^4y^3 : 5x^2y = 3x^2y^2$.</p>`,
     saiHay:'Chia số mũ: $x^6 : x^2 = x^3$ là sai, đúng là $x^4$.',
     hoi:{q:'$-8x^3y^2 : 2xy^2$ bằng',o:['$-4x^2$','$-4x^2y$','$-4x^3$','$-6x^2$'],d:0,g:'$-8 : 2 = -4$; $x^3 : x = x^2$; $y^2 : y^2 = 1$.'}},
    {t:'Kiểm tra chia hết',
     h:`${bang(['Phép chia','Chia hết?','Vì sao'],[['$6x^3y : 4x^2y$','Có','Số mũ của $x$: 3 ≥ 2; của $y$: 1 ≥ 1'],['$x^2y : xy^2$','Không','Số mũ của $y$: 1 < 2'],['$5x^4 : xy$','Không','$5x^4$ không có $y$']])}
        <p>Hệ số không ảnh hưởng: $6 : 4 = [3|2]$ vẫn được, vì hệ số có thể là phân số.</p>`,
     hoi:{q:'Đơn thức nào chia hết cho $3x^2y$?',o:['$9xy^3$','$5x^3y^2$','$x^2$','$12y^4$'],d:1,g:'Cần số mũ của $x$ từ 2 trở lên và của $y$ từ 1 trở lên. Chỉ $5x^3y^2$ thoả mãn.'}},
    {t:'Chia đa thức cho đơn thức',
     h:`<p>Đa thức chia hết cho đơn thức khi <b>mọi hạng tử</b> đều chia hết cho đơn thức đó. Khi ấy chia <b>từng hạng tử</b> rồi cộng các thương lại.</p>
        <p>Ví dụ $(6x^3y^2 - 9x^2y^3 + 3xy^2) : 3xy^2 = 2x^2 - 3xy + 1$.</p>`,
     saiHay:'Hạng tử chia cho chính nó thì bỏ mất. $3xy^2 : 3xy^2 = 1$, không phải 0.',
     hoi:{q:'$(4x^2y - 2xy) : 2xy$ bằng',o:['$2x$','$2x - 1$','$2x - 2$','$2x + 1$'],d:1,g:'$4x^2y : 2xy = 2x$ và $-2xy : 2xy = -1$.'}},
  ],
  nhoNhanh:[['$x^m : x^n$','$x^(m-n)$ với $m ≥ n$'],['Chia hết','Số mũ của từng biến trong $A$ không nhỏ hơn trong $B$'],['Đa thức chia đơn thức','Chia từng hạng tử'],['Chia cho chính nó','Được 1, không phải 0']],
  dang:[
    {t:'Chia đơn thức, chia đa thức cho đơn thức',ids:['m8m-5-monodiv','c1-divmono','m8m-5-polydiv','t8m-5-sumcoef','ds8x-5-div','ds8m-5-calc'],
     nhan:'Cho phép chia và hỏi thương, hoặc hỏi hệ số của thương.',
     cach:['Tách thành các phép chia hạng tử, giữ dấu của từng hạng tử.','Chia hệ số, trừ số mũ.','Thử lại: nhân thương với số chia phải ra số bị chia.'],
     vd:{de:'Tính $(10x^4y^3 - 5x^2y^2 + 15x^3y^2) : (-5x^2y^2)$.',giai:['$10x^4y^3 : (-5x^2y^2) = -2x^2y$.','$-5x^2y^2 : (-5x^2y^2) = 1$ và $15x^3y^2 : (-5x^2y^2) = -3x$.','Kết quả: $-2x^2y - 3x + 1$.']},
     sai:'Số chia âm mà quên đổi dấu các hạng tử.'},
    {t:'Tính giá trị của thương',ids:['tln-c1-div','t8x-5-val'],
     nhan:'Cho phép chia rồi hỏi giá trị tại một cặp số.',
     cach:['Thực hiện phép chia trước.','Thay số vào thương.'],
     vd:{de:'Tính giá trị của $(8x^3y - 4x^2y^2) : 4x^2y$ tại $x = 5$, $y = -2$.',giai:['Thương: $2x - y$.','Thay số: $2*5 - (-2) = 12$.']},
     sai:'Thay số vào biểu thức ban đầu nên phải tính những số rất lớn.'},
    {t:'Điều kiện chia hết',ids:['c1-divisible','m8m-5-cond','k8n2-5-div','t8n2-5-int'],
     nhan:'Hỏi đơn thức nào chia hết, hoặc tìm số tự nhiên $n$ để chia hết.',
     cach:['So số mũ của từng biến trong từng hạng tử.','Mỗi hạng tử cho một điều kiện của $n$, lấy $n$ thoả mãn tất cả.','Chia hết giữa hai số nguyên: tách thương nguyên, phần còn lại là một số, rồi xét ước.'],
     vd:{de:'Tìm số tự nhiên $n$ nhỏ nhất để $3x^(n)y^6 - x^5y^n$ chia hết cho $x^3y^2$.',giai:['Hạng tử thứ nhất: số mũ của $x$ cần $n ≥ 3$.','Hạng tử thứ hai: số mũ của $y$ cần $n ≥ 2$.','Phải đúng cả hai nên $n ≥ 3$. Số nhỏ nhất là 3.']},
     sai:'Chỉ xét một hạng tử.'},
  ],
  giai:{
    'm8m-5-monodiv':['*'],'c1-divmono':['*'],'m8m-5-polydiv':['*'],'t8m-5-sumcoef':['Chia từng hạng tử cho đơn thức.','*'],'tln-c1-div':['*'],'t8x-5-val':['*'],'c1-divisible':['*','=>'],'m8m-5-cond':['*'],'k8n2-5-div':['*'],
    't8n2-5-int':['Viết đa thức thứ nhất thành tích của đa thức thứ hai với một đa thức, cộng thêm một số.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
