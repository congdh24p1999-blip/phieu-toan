/* Bài học: Toán 8, Bài 8. Tổng và hiệu hai lập phương. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:8,ch:2,
  moTa:'Tổng hai lập phương, hiệu hai lập phương, bảy hằng đẳng thức đáng nhớ và cách dùng; có câu tự luyện chấm ngay.',
  mucTieu:['Viết được tổng, hiệu hai lập phương thành tích và ngược lại.','Phân biệt tổng hai lập phương với lập phương của một tổng.','Tính được giá trị khi biết tổng và tích của hai số.'],
  lyThuyet:[
    {t:'Tổng hai lập phương',
     h:`<p style="text-align:center;font-size:1.1em">$A^3 + B^3 = (A + B)(A^2 - AB + B^2)$</p>
        <p>$A^2 - AB + B^2$ gọi là <b>bình phương thiếu của hiệu</b>: giống $(A - B)^2$ nhưng chỉ có một lần $AB$.</p>
        <p>Ví dụ $x^3 + 8 = x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$.</p>`,
     saiHay:'Ghi nhầm $2AB$ ở ngoặc sau. $(x + 2)(x^2 - 4x + 4)$ không bằng $x^3 + 8$.',
     hoi:{q:'$x^3 + 27$ bằng',o:['$(x + 3)^3$','$(x + 3)(x^2 - 3x + 9)$','$(x + 3)(x^2 + 3x + 9)$','$(x + 3)(x^2 - 6x + 9)$'],d:1,g:'$27 = 3^3$. Ngoặc đầu cùng dấu cộng, hạng tử giữa của ngoặc sau là $-3x$.'}},
    {t:'Hiệu hai lập phương',
     h:`<p style="text-align:center;font-size:1.1em">$A^3 - B^3 = (A - B)(A^2 + AB + B^2)$</p>
        <p>Cách nhớ dấu: ngoặc đầu <b>cùng dấu</b> với đề, hạng tử giữa của ngoặc sau <b>trái dấu</b>, hạng tử cuối luôn là dấu cộng.</p>
        <p>Ví dụ $8x^3 - y^3 = (2x)^3 - y^3 = (2x - y)(4x^2 + 2xy + y^2)$.</p>`,
     hoi:{q:'$(x - 5)(x^2 + 5x + 25)$ bằng',o:['$x^3 - 25$','$x^3 + 125$','$(x - 5)^3$','$x^3 - 125$'],d:3,g:'Đúng dạng $(A - B)(A^2 + AB + B^2)$ với $A = x$, $B = 5$, nên bằng $x^3 - 5^3$.'}},
    {t:'Bảy hằng đẳng thức đáng nhớ',
     h:`<ol><li>$(A + B)^2 = A^2 + 2AB + B^2$</li><li>$(A - B)^2 = A^2 - 2AB + B^2$</li><li>$A^2 - B^2 = (A - B)(A + B)$</li><li>$(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$</li><li>$(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$</li><li>$A^3 + B^3 = (A + B)(A^2 - AB + B^2)$</li><li>$A^3 - B^3 = (A - B)(A^2 + AB + B^2)$</li></ol>
        <p>Khi biết tổng và tích của hai số, dùng: $x^3 + y^3 = (x + y)^3 - 3xy(x + y)$ và $x^3 - y^3 = (x - y)^3 + 3xy(x - y)$.</p>`,
     saiHay:'Lẫn $A^3 + B^3$ với $(A + B)^3$. Một bên có hai hạng tử, một bên khai triển ra bốn hạng tử.',
     hoi:{q:'Biết $x + y = 3$, $xy = 1$. Giá trị của $x^3 + y^3$ là',o:['27','24','18','9'],d:2,g:'$3^3 - 3*1*3 = 27 - 9 = 18$.'}},
  ],
  nhoNhanh:[['Tổng hai lập phương','$(A + B)(A^2 - AB + B^2)$'],['Hiệu hai lập phương','$(A - B)(A^2 + AB + B^2)$'],['Dấu','Cùng, trái, luôn cộng'],['Biết tổng và tích','$x^3 + y^3 = (x + y)^3 - 3xy(x + y)$']],
  dang:[
    {t:'Viết thành tích, rút gọn',ids:['c2-cubes','m8x-8-fact','m8m-8-which','ds-cube','ds8m-78-hdt'],
     nhan:'Hai hạng tử là hai lập phương, hoặc tích có một ngoặc là bình phương thiếu.',
     cach:['Viết từng hạng tử thành lập phương để thấy $A$, $B$.','Chọn công thức theo dấu của đề.','Kiểm tra: nhân ngược lại, các hạng tử giữa phải triệt tiêu.'],
     vd:{de:'Viết $27x^3 + 64$ thành tích.',giai:['$27x^3 = (3x)^3$, $64 = 4^3$.','$(3x + 4)[(3x)^2 - 3x*4 + 4^2]$.','$= (3x + 4)(9x^2 - 12x + 16)$.']},
     sai:'Ngoặc sau viết thành $(3x - 4)^2$.'},
    {t:'Tính giá trị của biểu thức',ids:['c2-value','t8x-8-val'],
     nhan:'Biểu thức khớp với một hằng đẳng thức và cho giá trị của $x$.',
     cach:['Viết gọn bằng hằng đẳng thức.','Thay số.'],
     vd:{de:'Tính $(x + 2)(x^2 - 2x + 4)$ tại $x = 10$.',giai:['Biểu thức bằng $x^3 + 8$.','Tại $x = 10$: $1000 + 8 = 1008$.']},
     sai:'Nhân hai ngoặc bằng số lớn thay vì viết gọn.'},
    {t:'Biết tổng (hiệu) và tích',ids:['k8n2-8-cube','tln-c2-sumprod','t8m-8-fast','t8m-78-diff','t8n2-6-pow4','ds8n2-8-sym'],
     nhan:'Cho $x + y$ (hoặc $x - y$) và $xy$, hỏi $x^3 + y^3$, $x^3 - y^3$, $x^4 + y^4$.',
     cach:['Viết $(x + y)^3$ thành $x^3 + y^3 + 3xy(x + y)$ rồi chuyển vế.','Với hiệu: $x^3 - y^3 = (x - y)^3 + 3xy(x - y)$.','Thay số, chú ý dấu khi tổng hay tích là số âm.'],
     vd:{de:'Cho $x - y = 2$ và $xy = 3$. Tính $x^3 - y^3$.',giai:['$x^3 - y^3 = (x - y)^3 + 3xy(x - y)$.','$= 2^3 + 3*3*2 = 8 + 18 = 26$.','Thử: $x = 3$, $y = 1$ cho $27 - 1 = 26$.']},
     sai:'Nhầm dấu của $3xy(x + y)$: tổng thì trừ, hiệu thì cộng.'},
  ],
  giai:{
    'c2-cubes':['*','=>'],'m8x-8-fact':['*','=>'],'m8m-8-which':['*','=>'],'c2-value':['*'],'t8x-8-val':['Đây là hiệu (tổng) hai lập phương viết dưới dạng tích.','*'],'k8n2-8-cube':['*'],'tln-c2-sumprod':['*'],'t8m-8-fast':['*'],'t8m-78-diff':['*'],
    't8n2-6-pow4':['Tính tổng hai bình phương trước, rồi bình phương thêm một lần.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
