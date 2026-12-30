/* Bài học: Toán 8, Bài 9. Phân tích đa thức thành nhân tử. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:9,ch:2,
  moTa:'Phân tích đa thức thành nhân tử: đặt nhân tử chung, dùng hằng đẳng thức, nhóm hạng tử; ứng dụng tìm x và tính nhanh; có câu tự luyện.',
  mucTieu:['Biết phân tích đa thức thành nhân tử là gì.','Dùng được ba cách: đặt nhân tử chung, hằng đẳng thức, nhóm hạng tử.','Dùng kết quả để tìm x và tính nhanh.'],
  lyThuyet:[
    {t:'Phân tích thành nhân tử, đặt nhân tử chung',
     h:`<p><b>Phân tích đa thức thành nhân tử</b> là viết nó thành <b>tích</b> của những đa thức.</p>
        <p>Cách đầu tiên luôn thử là <b>đặt nhân tử chung</b>:</p>
        <ul><li>Hệ số: lấy ước chung lớn nhất.</li><li>Biến: lấy biến có mặt ở mọi hạng tử, với số mũ nhỏ nhất.</li></ul>
        <p>Ví dụ $6x^2y - 9xy^2 = 3xy(2x - 3y)$. Nhân tử chung có thể là cả một ngoặc: $x(x - 2) + 5(x - 2) = (x - 2)(x + 5)$.</p>`,
     saiHay:'Đặt nhân tử chung mà bỏ mất số 1: $x^2 + x = x(x + 1)$, không phải $x*x$.',
     hoi:{q:'$4x^2 - 8x$ phân tích thành',o:['$4(x^2 - 8x)$','$4x(x - 2)$','$4x(x - 8)$','$2x(2x - 8)$'],d:1,g:'Nhân tử chung là $4x$: $4x^2 = 4x*x$, $8x = 4x*2$.'}},
    {t:'Dùng hằng đẳng thức',
     h:`<p>Không còn nhân tử chung thì đếm hạng tử:</p>
        <ul><li><b>Hai hạng tử:</b> hiệu hai bình phương, tổng hoặc hiệu hai lập phương.</li><li><b>Ba hạng tử:</b> bình phương của một tổng, một hiệu.</li><li><b>Bốn hạng tử:</b> lập phương của một tổng, một hiệu, hoặc nhóm hạng tử.</li></ul>
        <p>Ví dụ $x^3 - 4x = x(x^2 - 4) = x(x - 2)(x + 2)$.</p>`,
     saiHay:'Dừng sớm. $x(x^2 - 4)$ vẫn còn phân tích được tiếp.',
     hoi:{q:'$2x^2 - 18$ phân tích hết thành',o:['$2(x^2 - 9)$','$2(x - 3)^2$','$(2x - 6)(x - 3)$','$2(x - 3)(x + 3)$'],d:3,g:'Đặt 2 làm nhân tử chung, rồi $x^2 - 9 = (x - 3)(x + 3)$.'}},
    {t:'Nhóm hạng tử',
     h:`<p>Bốn hạng tử không có nhân tử chung thì chia thành hai nhóm, sao cho <b>sau khi đặt nhân tử chung ở mỗi nhóm thì xuất hiện ngoặc giống nhau</b>.</p>
        <p>Ví dụ $x^2 - xy + 3x - 3y = x(x - y) + 3(x - y) = (x - y)(x + 3)$.</p>
        <p>Nhóm có dấu trừ đằng trước thì đổi dấu trong ngoặc: $x^2 + xy - 2x - 2y = x(x + y) - 2(x + y)$.</p>`,
     saiHay:'Đặt dấu trừ ra ngoài mà không đổi dấu: $-2x - 2y$ là $-2(x + y)$, không phải $-2(x - y)$.',
     hoi:{q:'$x^2 + 2x - xy - 2y$ phân tích thành',o:['$(x + 2)(x + y)$','$(x - 2)(x + y)$','$(x + 2)(x - y)$','$(x - 2)(x - y)$'],d:2,g:'$x(x + 2) - y(x + 2) = (x + 2)(x - y)$.'}},
    {t:'Ứng dụng: tìm x',
     h:`<p>Tích bằng 0 khi <b>có ít nhất một thừa số bằng 0</b>. Vì thế muốn tìm $x$ thì đưa hết về một vế, phân tích thành nhân tử, rồi cho từng nhân tử bằng 0.</p>
        <p>Ví dụ $x^2 = 5x$: $x^2 - 5x = 0$, $x(x - 5) = 0$, nên $x = 0$ hoặc $x = 5$.</p>`,
     saiHay:'Chia hai vế cho $x$ nên mất nghiệm $x = 0$.',
     hoi:{q:'Các giá trị $x$ thoả mãn $(x - 1)(x + 4) = 0$ là',o:['1 và 4','$-1$ và 4','1 và $-4$','$-1$ và $-4$'],d:2,g:'$x - 1 = 0$ cho $x = 1$; $x + 4 = 0$ cho $x = -4$.'}},
  ],
  nhoNhanh:[['Bước 1','Đặt nhân tử chung nếu có'],['Bước 2','Tìm hằng đẳng thức theo số hạng tử'],['Bước 3','Nhóm hạng tử để có ngoặc chung'],['Dừng khi','Không nhân tử nào phân tích tiếp được'],['Tích bằng 0','Từng nhân tử bằng 0']],
  dang:[
    {t:'Phân tích thành nhân tử',ids:['m8m-9-common','c2-factor','m8m-9-group','m8r-9-cube','ds-factor','ds8n2-9-fac','ds-alg2'],
     nhan:'Yêu cầu viết đa thức thành tích.',
     cach:['Tìm nhân tử chung trước.','Nhìn số hạng tử để chọn hằng đẳng thức hoặc nhóm.','Xem từng nhân tử còn phân tích tiếp được không.'],
     vd:{de:'Phân tích $3x^3 - 6x^2y + 3xy^2$ thành nhân tử.',giai:['Nhân tử chung là $3x$: $3x(x^2 - 2xy + y^2)$.','Trong ngoặc là bình phương của một hiệu.','Kết quả: $3x(x - y)^2$.']},
     sai:'Đặt nhân tử chung chưa hết, chẳng hạn chỉ lấy 3.'},
    {t:'Tìm x',ids:['k8n2-9-roots','tln-c2-root','t8m-9-solve'],
     nhan:'Cho đẳng thức bằng 0, hoặc hai bình phương bằng nhau.',
     cach:['Chuyển tất cả về một vế, vế kia bằng 0.','Phân tích thành tích.','Cho từng nhân tử bằng 0, rồi trả lời đúng câu hỏi (tổng, giá trị lớn nhất).'],
     vd:{de:'Tìm $x$, biết $(x + 1)^2 = 16$.',giai:['$(x + 1)^2 - 4^2 = 0$.','$(x + 1 - 4)(x + 1 + 4) = 0$, tức là $(x - 3)(x + 5) = 0$.','$x = 3$ hoặc $x = -5$.']},
     sai:'Từ $(x + 1)^2 = 16$ chỉ suy ra $x + 1 = 4$, bỏ sót $x + 1 = -4$.'},
    {t:'Tính nhanh',ids:['t8m-9-calc'],
     nhan:'Biểu thức số có thừa số chung hoặc hiệu hai bình phương.',
     cach:['Đặt thừa số chung hoặc dùng hằng đẳng thức để ra số tròn.','Nhân nhẩm.'],
     vd:{de:'Tính nhanh $37*63 + 37*37$.',giai:['Thừa số chung là 37: $37*(63 + 37)$.','$= 37*100 = 3 700$.']},
     sai:'Tính từng tích rồi mới cộng.'},
  ],
  giai:{
    'm8m-9-common':['*'],'c2-factor':['*'],'m8m-9-group':['*'],'m8r-9-cube':['Đặt nhân tử chung trước, phần còn lại là hiệu hai bình phương.','*'],'k8n2-9-roots':['Chuyển vế rồi dùng hiệu hai bình phương.','*'],'tln-c2-root':['*'],'t8m-9-solve':['*'],
    't8m-9-calc':['Dùng hằng đẳng thức hoặc thừa số chung để xuất hiện số tròn.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
