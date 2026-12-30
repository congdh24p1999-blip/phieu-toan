/* Bài học: Toán 7, Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:7,bai:4,ch:1,
  moTa:'Thứ tự thực hiện các phép tính với số hữu tỉ, quy tắc chuyển vế, các kiểu bài tìm x; giải từng bước, câu tự luyện chấm ngay.',
  mucTieu:['Tính đúng thứ tự trong biểu thức có ngoặc, luỹ thừa.','Phát biểu và dùng được quy tắc chuyển vế.','Giải được các bài tìm $x$ một và nhiều bước.'],
  lyThuyet:[
    {t:'Thứ tự thực hiện các phép tính',
     h:`<ul><li><b>Không có ngoặc:</b> luỹ thừa, rồi nhân và chia, rồi cộng và trừ. Chỉ có cộng trừ (hoặc chỉ có nhân chia) thì tính từ trái sang phải.</li><li><b>Có ngoặc:</b> ( ) trước, rồi [ ], rồi { }.</li></ul>
        <p>Ví dụ $[1|2] + [3|4]*([1|3])^2 = [1|2] + [3|4]*[1|9] = [1|2] + [1|12] = [7|12]$.</p>`,
     saiHay:'Cộng trước vì thấy phép cộng đứng trước: $[1|2] + [3|4]*2$ không phải $[5|4]*2$.',
     hoi:{q:'$2 - [1|2]*4$ bằng',o:['6','0','$[3|2]$','$-6$'],d:1,g:'Nhân trước: $[1|2]*4 = 2$, rồi $2 - 2 = 0$.'}},
    {t:'Quy tắc chuyển vế',
     h:`<p>Khi chuyển một số hạng từ vế này sang vế kia của một đẳng thức, ta phải <b>đổi dấu số hạng đó</b>: dấu “+” đổi thành “−”, dấu “−” đổi thành “+”.</p>
        <p>$x + [2|5] = 1$ suy ra $x = 1 - [2|5] = [3|5]$.</p>`,
     saiHay:'Chuyển vế mà quên đổi dấu, hoặc đổi dấu cả những số hạng đứng yên.',
     hoi:{q:'$x - [1|3] = [1|6]$ thì $x$ bằng',o:['$-[1|6]$','$[1|2]$','$[1|9]$','$[1|18]$'],d:1,g:'$x = [1|6] + [1|3] = [1|6] + [2|6] = [1|2]$.'}},
    {t:'Tìm x nhiều bước',
     h:`<ol><li>Gom số hạng chứa $x$ về một vế, số về vế kia.</li><li>Rút gọn hai vế.</li><li>Chia cho hệ số của $x$.</li></ol>
        <p>Ví dụ $[2|3]x + 1 = [1|2]$: $[2|3]x = [1|2] - 1 = -[1|2]$, nên $x = -[1|2] : [2|3] = -[3|4]$.</p>
        <p>Với bình phương: $A^2 = m^2$ thì $A = m$ <b>hoặc</b> $A = -m$.</p>`,
     saiHay:'Chuyển vế hệ số nhân: từ $[2|3]x = -[1|2]$ viết $x = -[1|2] - [2|3]$. Hệ số nhân thì phải <b>chia</b>.',
     hoi:{q:'$3x - 0,5 = 1$ thì $x$ bằng',o:['0,5','1,5','$[1|6]$','$-1,5$'],d:0,g:'$3x = 1,5$ nên $x = 0,5$.'}},
  ],
  nhoNhanh:[['Thứ tự','Luỹ thừa, nhân chia, cộng trừ'],['Ngoặc','( ) rồi [ ] rồi { }'],['Chuyển vế','Đổi dấu số hạng'],['Hệ số của $x$','Chia, không chuyển vế'],['$A^2 = m^2$','$A = m$ hoặc $A = -m$']],
  dang:[
    {t:'Tính giá trị biểu thức',ids:['m7m-4-order','t7-1-expr','ds7-1-calc'],
     nhan:'Biểu thức có cả cộng trừ lẫn nhân chia, có thể có ngoặc, luỹ thừa.',
     cach:['Khoanh phép tính phải làm trước.','Mỗi dòng chỉ làm một lượt, chép lại phần chưa tính.','Kiểm tra dấu mỗi khi có số âm.'],
     vd:{de:'Tính $B = (0,75 - [1|4]) : ([1|2])^2 - 3$.',giai:['Trong ngoặc: $0,75 - 0,25 = 0,5$.','Luỹ thừa: $([1|2])^2 = [1|4]$, rồi chia $0,5 : [1|4] = 2$.','$B = 2 - 3 = -1$.']},
     sai:'Làm từ trái sang phải mà không để ý nhân chia đứng sau.'},
    {t:'Tìm x một bước',ids:['m7-1-solve','m7m-4-x','ds7m-4-move'],
     nhan:'Có dạng $x + a = b$ hoặc $x - a = b$.',
     cach:['Giữ $x$ một mình ở một vế.','Chuyển số hạng kia sang và đổi dấu.','Quy đồng rồi tính.'],
     vd:{de:'Tìm $x$, biết $x + [3|4] = -[1|2]$.',giai:['Chuyển vế: $x = -[1|2] - [3|4]$.','$x = -[2|4] - [3|4] = -[5|4]$.']},
     sai:'Viết $x = -[1|2] + [3|4]$.'},
    {t:'Tìm x nhiều bước',ids:['t7-1-x','t7-1-move','ds7n5-4-solve'],
     nhan:'$x$ có hệ số, nằm trong ngoặc hoặc có ở cả hai vế.',
     cach:['Có ngoặc nhân bên ngoài: chia hai vế cho hệ số trước.','Có $x$ hai vế: chuyển hết $x$ về một vế.','Thay lại $x$ vào đề để thử.'],
     vd:{de:'Tìm $x$, biết $[3|2]x - 1 = x + [1|4]$.',giai:['Chuyển vế: $[3|2]x - x = [1|4] + 1$.','$[1|2]x = [5|4]$.','$x = [5|4] : [1|2] = [5|2] = 2,5$.']},
     sai:'$[3|2]x - x$ tính thành $[3|2]$. Phải là $[1|2]x$.'},
    {t:'Tìm x trong bình phương',ids:['k7nc-3-sq'],
     nhan:'$(x + a)^2$ bằng một số chính phương hoặc phân số có tử, mẫu chính phương.',
     cach:['Viết vế phải thành bình phương $m^2$.','Xét hai trường hợp $x + a = m$ và $x + a = -m$.','Đề hỏi tổng thì cộng hai giá trị tìm được.'],
     vd:{de:'Tìm $x$, biết $(x - 1)^2 = [4|9]$.',giai:['$[4|9] = ([2|3])^2$.','$x - 1 = [2|3]$ hoặc $x - 1 = -[2|3]$.','$x = [5|3]$ hoặc $x = [1|3]$.']},
     sai:'Bỏ sót trường hợp âm.'},
  ],
  giai:{
    'm7m-4-order':['*'],'t7-1-expr':['Nhân, chia trước; cộng, trừ sau.','*'],'m7-1-solve':['Chuyển vế, nhớ đổi dấu.','*'],'m7m-4-x':['*'],'t7-1-x':['*'],'t7-1-move':['*'],'k7nc-3-sq':['Bình phương bằng nhau thì hai số bằng nhau hoặc đối nhau.','*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
