/* Bài học: Toán 8, Bài 7. Lập phương của một tổng. Lập phương của một hiệu. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:7,ch:2,
  moTa:'Lập phương của một tổng, lập phương của một hiệu: khai triển, viết ngược, tính giá trị; mỗi dạng có cách giải và câu tự luyện.',
  mucTieu:['Khai triển được lập phương của một tổng, một hiệu.','Nhận ra bốn hạng tử là một lập phương.','Dùng để rút gọn và tính nhanh.'],
  lyThuyet:[
    {t:'Lập phương của một tổng',
     h:`<p style="text-align:center;font-size:1.1em">$(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$</p>
        <p>Dễ nhớ: hệ số 1; 3; 3; 1. Số mũ của $A$ giảm dần 3; 2; 1; 0, số mũ của $B$ tăng dần 0; 1; 2; 3.</p>
        <p>Ví dụ $(x + 2)^3 = x^3 + 3*x^2*2 + 3*x*2^2 + 2^3 = x^3 + 6x^2 + 12x + 8$.</p>`,
     saiHay:'$(A + B)^3 = A^3 + B^3$. Thử số: $(1 + 2)^3 = 27$, còn $1^3 + 2^3 = 9$.',
     hoi:{q:'$(x + 1)^3$ bằng',o:['$x^3 + 1$','$x^3 + x^2 + x + 1$','$x^3 + 3x^2 + 3x + 1$','$x^3 + 3x + 1$'],d:2,g:'$A = x$, $B = 1$: hệ số lần lượt 1; 3; 3; 1.'}},
    {t:'Lập phương của một hiệu',
     h:`<p style="text-align:center;font-size:1.1em">$(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$</p>
        <p>Dấu xen kẽ cộng, trừ, cộng, trừ: hạng tử nào có số mũ của $B$ <b>lẻ</b> thì mang dấu trừ.</p>
        <p>Ví dụ $(2x - 1)^3 = (2x)^3 - 3*(2x)^2*1 + 3*2x*1 - 1 = 8x^3 - 12x^2 + 6x - 1$.</p>`,
     saiHay:'Quên lập phương hệ số: $(2x)^3 = 8x^3$, không phải $2x^3$.',
     hoi:{q:'Hệ số của $x^2$ trong khai triển $(x - 4)^3$ là',o:['$-4$','$12$','$-12$','$48$'],d:2,g:'$-3*x^2*4 = -12x^2$.'}},
    {t:'Viết ngược lại và so sánh dấu',
     h:`<p>Bốn hạng tử, có hai lập phương ở hai đầu thì thử viết ngược:</p>
        <p>$x^3 - 9x^2 + 27x - 27$: hai đầu là $x^3$ và $3^3$; kiểm tra $3*x^2*3 = 9x^2$ và $3*x*3^2 = 27x$. Vậy bằng $(x - 3)^3$.</p>
        ${bang(['Đổi chỗ trong ngoặc','Kết quả'],[['$(B - A)^2$','bằng $(A - B)^2$'],['$(B - A)^3$','bằng $-(A - B)^3$']])}`,
     saiHay:'Coi $(2 - x)^3 = (x - 2)^3$. Mũ lẻ thì đổi chỗ phải đổi dấu.',
     hoi:{q:'$x^3 + 6x^2 + 12x + 8$ bằng',o:['$(x + 2)^3$','$(x + 8)^3$','$(x + 3)^3$','$(x - 2)^3$'],d:0,g:'$8 = 2^3$, $3*x^2*2 = 6x^2$, $3*x*4 = 12x$.'}},
  ],
  nhoNhanh:[['$(A + B)^3$','$A^3 + 3A^2B + 3AB^2 + B^3$'],['$(A - B)^3$','$A^3 - 3A^2B + 3AB^2 - B^3$'],['Hệ số','1; 3; 3; 1'],['Đổi chỗ, mũ 3','$(B - A)^3 = -(A - B)^3$']],
  dang:[
    {t:'Khai triển lập phương',ids:['m8x-7-expand','m8m-7-xy','m8l-7-exp','t8l-7-coef','ds8l-7-cube'],
     nhan:'Cho $(…)^3$, yêu cầu khai triển hoặc tìm một hệ số.',
     cach:['Chỉ rõ $A$, $B$, đặt trong ngoặc.','Viết đủ bốn hạng tử với hệ số 1; 3; 3; 1.','Dấu trừ: đan dấu bắt đầu từ cộng.'],
     vd:{de:'Khai triển $(3x - 2y)^3$.',giai:['$A = 3x$, $B = 2y$.','$(3x)^3 - 3*(3x)^2*2y + 3*3x*(2y)^2 - (2y)^3$.','$= 27x^3 - 54x^2y + 36xy^2 - 8y^3$.']},
     sai:'Quên bình phương hoặc lập phương hệ số của $x$.'},
    {t:'Viết thành lập phương',ids:['m8m-7-back','m8l-7-form','ds8r-7-cube'],
     nhan:'Cho đa thức bốn hạng tử, hai đầu là hai lập phương.',
     cach:['Tìm $A$, $B$ từ hai hạng tử đầu và cuối.','Kiểm tra hai hạng tử giữa: $3A^2B$ và $3AB^2$.','Dấu đan xen thì là hiệu, toàn cộng thì là tổng.'],
     vd:{de:'Viết $8x^3 + 12x^2 + 6x + 1$ dưới dạng lập phương.',giai:['$8x^3 = (2x)^3$, $1 = 1^3$.','$3*(2x)^2*1 = 12x^2$ và $3*2x*1^2 = 6x$, đều đúng.','Kết quả: $(2x + 1)^3$.']},
     sai:'Không kiểm tra hai hạng tử giữa.'},
    {t:'Rút gọn, tính giá trị',ids:['t8x-7-fast','t8l-7-val','t8m-7-simpl','tln-c2-sub'],
     nhan:'Cho biểu thức và giá trị của $x$, số thay vào thường lớn hoặc lẻ.',
     cach:['Tìm hằng đẳng thức ẩn trong biểu thức.','Viết gọn rồi thay số.','Tổng, hiệu hai lập phương thì khai triển và thu gọn trước.'],
     vd:{de:'Tính giá trị của $x^3 + 3x^2 + 3x + 1$ tại $x = 99$.',giai:['Biểu thức bằng $(x + 1)^3$.','Tại $x = 99$: $100^3 = 1 000 000$.']},
     sai:'Thay thẳng số vào từng hạng tử rồi tính tay.'},
  ],
  giai:{
    'm8x-7-expand':['*'],'m8m-7-xy':['*'],'m8l-7-exp':['*','=>'],'t8l-7-coef':['Khai triển theo hệ số 1; 3; 3; 1.','*'],'m8m-7-back':['*'],'m8l-7-form':['*'],'t8x-7-fast':['*'],'t8l-7-val':['Nhận ra lập phương rồi mới thay số.','*'],
    't8m-7-simpl':['Hai khai triển chỉ khác dấu ở hai hạng tử, trừ đi thì hai hạng tử triệt tiêu.','*'],'tln-c2-sub':['Viết gọn bằng hằng đẳng thức trước khi thay số.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
