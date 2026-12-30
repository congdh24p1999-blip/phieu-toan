/* Bài học: Toán 8, Bài 21. Phân thức đại số. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:21,ch:6,
  moTa:'Phân thức đại số, hai phân thức bằng nhau, điều kiện xác định, giá trị của phân thức, tìm x nguyên để phân thức nguyên; có câu tự luyện.',
  mucTieu:['Nhận ra phân thức, tử thức và mẫu thức.','Tìm được điều kiện xác định, tính được giá trị.','Biết tìm x để phân thức bằng 0, nhận giá trị nguyên.'],
  lyThuyet:[
    {t:'Phân thức đại số',
     h:`<p><b>Phân thức đại số</b> là biểu thức có dạng $[A|B]$, trong đó $A$, $B$ là hai đa thức và $B$ khác đa thức 0. $A$ là tử thức, $B$ là mẫu thức.</p>
        <p>Ví dụ $[x + 1|x - 2]$, $[3x^2|y]$. Mỗi đa thức, mỗi số cũng là phân thức với mẫu bằng 1.</p>`,
     saiHay:'Coi $[x + 1|√x]$ là phân thức. Mẫu có căn của biến nên không phải đa thức.',
     hoi:{q:'Biểu thức nào <b>không</b> phải phân thức?',o:['$[x|x^2 + 1]$','$5x - 2$','$[√x + 1|x]$','$[7|y]$'],d:2,g:'Tử thức $√x + 1$ không phải đa thức.'}},
    {t:'Hai phân thức bằng nhau',
     h:`<p style="text-align:center;font-size:1.1em">$[A|B] = [C|D]$ khi $A*D = B*C$</p>
        <p>Ví dụ $[x - 1|x^2 - 1] = [1|x + 1]$ vì $(x - 1)(x + 1) = x^2 - 1$.</p>`,
     hoi:{q:'$[2|x]$ bằng phân thức nào?',o:['$[2 + x|2x]$','$[2x|x^2]$','$[4|x]$','$[2|x^2]$'],d:1,g:'$2*x^2 = x*2x$.'}},
    {t:'Điều kiện xác định và giá trị',
     h:`<ul><li><b>Điều kiện xác định:</b> mẫu thức khác 0.</li><li><b>Giá trị</b> tại một giá trị của biến: kiểm tra điều kiện rồi thay số.</li><li><b>Phân thức bằng 0:</b> tử thức bằng 0 <b>và</b> mẫu thức khác 0.</li></ul>
        <p>Ví dụ $[x - 3|x + 2]$ xác định khi $x ≠ -2$, bằng 0 khi $x = 3$, tại $x = 0$ có giá trị $-[3|2]$.</p>`,
     saiHay:'Cho tử bằng 0 mà quên xem mẫu. $[x^2 - 4|x + 2]$ bằng 0 khi $x = 2$; còn $x = -2$ làm mẫu bằng 0 nên phải loại.',
     hoi:{q:'Điều kiện xác định của $[x + 1|x - 5]$ là',o:['$x ≠ -1$','$x ≠ 5$','$x ≠ -5$','$x ≠ 0$'],d:1,g:'$x - 5 ≠ 0$ khi $x ≠ 5$.'}},
    {t:'Tìm x nguyên để phân thức nguyên',
     h:`<p>Với $x$ nguyên, $[k|x + a]$ ($k$ là số nguyên khác 0) là số nguyên khi $x + a$ là <b>ước của $k$</b>, tính cả ước âm.</p>
        <p>Nếu tử còn chứa $x$ thì tách ra: $[x + 5|x + 1] = 1 + [4|x + 1]$, rồi xét ước của 4.</p>`,
     saiHay:'Chỉ lấy ước dương, bỏ mất một nửa số đáp án.',
     hoi:{q:'Có bao nhiêu số nguyên $x$ để $[3|x - 1]$ là số nguyên?',o:['2','3','4','6'],d:2,g:'$x - 1$ thuộc {1; −1; 3; −3}, có 4 giá trị.'}},
  ],
  nhoNhanh:[['Phân thức','$[A|B]$ với $A$, $B$ là đa thức, $B$ khác 0'],['Bằng nhau','$A*D = B*C$'],['Xác định','Mẫu thức khác 0'],['Bằng 0','Tử bằng 0 và mẫu khác 0'],['Nguyên','Mẫu là ước của tử (cả ước âm)']],
  dang:[
    {t:'Nhận biết, điều kiện xác định',ids:['m8-6-def','m8-6-cond','t8-6-cond','m8-6-eq','ds8-6-def'],
     nhan:'Hỏi biểu thức nào là phân thức, phân thức xác định khi nào, bằng phân thức nào.',
     cach:['Kiểm tra tử, mẫu có phải đa thức không.','Cho mẫu thức khác 0 rồi tìm $x$.','Hai phân thức bằng nhau: nhân chéo để thử.'],
     vd:{de:'Tìm điều kiện xác định của $[2x + 1|3x - 6]$.',giai:['$3x - 6 ≠ 0$.','$3x ≠ 6$ nên $x ≠ 2$.']},
     sai:'Cho tử thức khác 0.'},
    {t:'Tính giá trị, tìm x để phân thức bằng 0',ids:['t8-6-val','m8-6-val','m8-6-zero'],
     nhan:'Cho giá trị của $x$, hoặc cho giá trị của phân thức.',
     cach:['Tìm điều kiện xác định trước.','Tính giá trị: thay số, nên phân tích tử để rút gọn trước nếu được.','Bằng 0: giải tử bằng 0, loại giá trị làm mẫu bằng 0.'],
     vd:{de:'Tìm $x$ để $[x^2 - 9|x - 3] = 0$.',giai:['Điều kiện: $x ≠ 3$.','$x^2 - 9 = (x - 3)(x + 3) = 0$ khi $x = 3$ hoặc $x = -3$.','Loại $x = 3$. Vậy $x = -3$.']},
     sai:'Ghi cả hai nghiệm mà không đối chiếu điều kiện.'},
    {t:'Giá trị nguyên, giá trị lớn nhất',ids:['m8-6-int','t8-6-int','ds8-6-int','t8-6-max'],
     nhan:'Có “số nguyên $x$”, “giá trị nguyên”, “giá trị lớn nhất”.',
     cach:['Giá trị nguyên: mẫu là ước của số ở tử, liệt kê cả ước âm.','Giá trị lớn nhất của $[k|M]$ với $k > 0$, $M > 0$: tìm giá trị nhỏ nhất của $M$ bằng cách tạo bình phương.'],
     vd:{de:'Tìm giá trị lớn nhất của $A = [6|x^2 + 4x + 7]$.',giai:['$x^2 + 4x + 7 = (x + 2)^2 + 3 ≥ 3$.','Mẫu dương và nhỏ nhất bằng 3 nên $A ≤ [6|3] = 2$.','$A$ lớn nhất bằng 2 khi $x = -2$.']},
     sai:'Tìm giá trị lớn nhất của mẫu.'},
  ],
  giai:{
    'm8-6-def':['*'],'m8-6-cond':['*'],'t8-6-cond':['*'],'m8-6-eq':['*'],'t8-6-val':['*'],'m8-6-val':['*'],'m8-6-zero':['*'],'m8-6-int':['*'],'t8-6-int':['*'],'t8-6-max':['Tử là số dương, nên phân thức lớn nhất khi mẫu nhỏ nhất.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
