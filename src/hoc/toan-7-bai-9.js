/* Bài học: Toán 7, Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,bang}=require('./hinh.js');
const S8=phang('Đường thẳng c cắt a tại A và cắt b tại B, tạo thành tám góc',{a:[0,2.2],m:[5,2.2],b:[0,0],n:[5,0],c:[3.9,3.5],k:[1.1,-1.3],A:[3.02,2.2],B:[1.8,0]},{noi:['am','bn'],dam:['ck'],an:['m','n','k'],lech:{A:[13,-26],B:[14,-26],a:[-12,0],b:[-12,0]},chu:[[2.72,2.5,'1'],[3.75,2.5,'2'],[3.2,1.85,'3'],[2.35,1.85,'4'],[1.5,.33,'1'],[2.5,.33,'2'],[2,-.35,'3'],[1.05,-.35,'4']],w:270});
module.exports=bai({
  mon:'toan',lop:7,bai:9,ch:3,
  moTa:'Góc so le trong, đồng vị, trong cùng phía; dấu hiệu nhận biết hai đường thẳng song song; bài tìm x và câu tự luyện chấm ngay.',
  mucTieu:['Gọi đúng tên các cặp góc so le trong, đồng vị, trong cùng phía.','Nhận biết hai đường thẳng song song nhờ các cặp góc.','Tìm điều kiện về góc để hai đường thẳng song song.'],
  lyThuyet:[
    {t:'Các cặp góc tạo bởi một đường thẳng cắt hai đường thẳng',
     h:`<p>Đường thẳng $c$ cắt $a$ tại $A$, cắt $b$ tại $B$.</p>${S8}
        <ul><li><b>So le trong:</b> $∠A_3$ và $∠B_1$; $∠A_4$ và $∠B_2$. Nằm giữa $a$ và $b$, khác phía đối với $c$.</li><li><b>Đồng vị:</b> $∠A_1$ và $∠B_1$; $∠A_2$ và $∠B_2$; $∠A_3$ và $∠B_3$; $∠A_4$ và $∠B_4$. Cùng một vị trí ở hai đỉnh.</li><li><b>Trong cùng phía:</b> $∠A_4$ và $∠B_1$; $∠A_3$ và $∠B_2$. Nằm giữa $a$ và $b$, cùng phía đối với $c$.</li></ul>`,
     saiHay:'Nhầm so le trong với trong cùng phía. So le là ở <b>hai bên</b> của đường thẳng $c$, như hình chữ Z.',
     hoi:{q:'Trong hình trên, góc đồng vị với $∠A_2$ là',o:['$∠B_4$','$∠B_2$','$∠B_1$','$∠A_4$'],d:1,g:'$∠A_2$ ở trên $a$, bên phải $c$. Ở đỉnh $B$, góc ở trên $b$, bên phải $c$ là $∠B_2$.'}},
    {t:'Dấu hiệu nhận biết hai đường thẳng song song',
     h:`<p>Đường thẳng $c$ cắt hai đường thẳng phân biệt $a$, $b$. Nếu trong các góc tạo thành có</p><ul><li>một cặp góc <b>so le trong bằng nhau</b>, hoặc</li><li>một cặp góc <b>đồng vị bằng nhau</b></li></ul><p>thì $a ∥ b$. Từ đó suy ra: một cặp góc <b>trong cùng phía bù nhau</b> (tổng 180°) thì cũng có $a ∥ b$.</p>`,
     saiHay:'Hai góc trong cùng phía <b>bằng nhau</b> thì kết luận song song. Phải là <b>bù nhau</b>.',
     hoi:{q:'Điều kiện nào cho biết $a ∥ b$?',o:['Hai góc so le trong bù nhau, khác 90°','Hai góc trong cùng phía đều bằng 60°','Hai góc đồng vị đều bằng 60°','Hai góc đối đỉnh bằng nhau'],d:2,g:'Một cặp góc đồng vị bằng nhau là đủ. Hai góc đối đỉnh thì lúc nào cũng bằng nhau nên không nói lên điều gì.'}},
    {t:'Cùng vuông góc với một đường thẳng',
     h:`<p>Hai đường thẳng <b>phân biệt cùng vuông góc</b> với một đường thẳng thứ ba thì song song với nhau, vì khi đó có cặp góc đồng vị cùng bằng 90°.</p>
        ${phang('Hai đường thẳng a và b cùng vuông góc với c',{a:[0,1.8],m:[4,1.8],b:[0,0],n:[4,0],c:[2,2.6],k:[2,-.8],H:[2,1.8],K:[2,0]},{noi:['am','bn'],dam:['ck'],an:['m','n','k','H','K'],vuong:['mHc','nKc'],lech:{a:[-12,0],b:[-12,0]},w:220})}
        <p>Cách vẽ hai đường thẳng song song bằng êke cũng dựa vào các dấu hiệu này.</p>`,
     hoi:{q:'$a ⊥ c$ và $b ⊥ c$, $a$ khác $b$. Khi đó',o:['$a ⊥ b$','$a$ cắt $b$','$a$ trùng $b$','$a ∥ b$'],d:3,g:'Có hai góc đồng vị cùng bằng 90° nên $a ∥ b$.'}},
  ],
  nhoNhanh:[['So le trong bằng nhau','Song song'],['Đồng vị bằng nhau','Song song'],['Trong cùng phía bù nhau','Song song'],['Cùng vuông góc với đường thứ ba','Song song']],
  dang:[
    {t:'Gọi tên cặp góc',ids:['m7-3-pair','m7r-9-count'],
     nhan:'Cho hình có 8 góc đánh số, hỏi cặp nào đồng vị, so le trong, trong cùng phía.',
     cach:['Bỏ hết góc nằm ngoài $a$, $b$ nếu hỏi góc “trong”.','Xem hai góc cùng bên hay khác bên đường cắt.','Đồng vị thì ở cùng một góc của ngã tư.'],
     vd:{de:'Dùng hình ở phần lý thuyết, kể tên hai cặp góc trong cùng phía.',giai:['Góc trong ở đỉnh $A$: $∠A_3$, $∠A_4$. Ở đỉnh $B$: $∠B_1$, $∠B_2$.','Cùng bên phải $c$: $∠A_3$ và $∠B_2$. Cùng bên trái $c$: $∠A_4$ và $∠B_1$.']},
     sai:'Lấy cả góc ngoài $∠A_1$, $∠A_2$ khi đề hỏi so le <b>trong</b>.'},
    {t:'Nhận biết hai đường thẳng song song',ids:['m7x-9-which','m7h-9-perp','m7h-9-not','m7l-9-sign','ds7x-9-sign','ds7h-9-pair'],
     nhan:'Cho số đo một cặp góc hoặc quan hệ vuông góc, hỏi $a$ và $b$ có song song không.',
     cach:['Xác định loại cặp góc.','So le trong, đồng vị: cần bằng nhau.','Trong cùng phía: cần tổng 180°.'],
     vd:{de:'$c$ cắt $a$ tại $A$, cắt $b$ tại $B$; hai góc trong cùng phía bằng 65° và 115°. Hỏi $a ∥ b$ không?',giai:['Hai góc trong cùng phía có tổng $65° + 115° = 180°$.','Chúng bù nhau nên $a ∥ b$.']},
     sai:'Không để ý loại cặp góc, cứ thấy bằng nhau là song song.'},
    {t:'Tìm số đo để song song',ids:['m7h-9-need','t7h-9-x','t7l-9-x','t7r-9-supp'],
     nhan:'Số đo góc còn chứa $x$, hoặc hỏi góc phải bằng bao nhiêu để $a ∥ b$.',
     cach:['Viết điều kiện: bằng nhau hoặc tổng 180°.','Thay biểu thức vào, tìm $x$ bằng quy tắc chuyển vế.','Thay lại $x$ để kiểm tra số đo góc hợp lí.'],
     vd:{de:'Hai góc so le trong bằng $(2x + 10)°$ và $(3x - 20)°$. Tìm $x$ để $a ∥ b$.',giai:['Cần $2x + 10 = 3x - 20$.','$x = 30$.','Khi đó hai góc cùng bằng 70°.']},
     sai:'Dùng điều kiện tổng 180° cho góc so le trong.'},
  ],
  giai:{'m7-3-pair':['So le trong: trong, khác phía. Đồng vị: cùng vị trí. Trong cùng phía: trong, cùng phía.','*'],'m7r-9-count':['*'],'m7x-9-which':['*','=>'],'m7h-9-perp':['*','=>'],'m7h-9-not':['*','=>'],'m7l-9-sign':['*','=>'],'m7h-9-need':['*'],'t7h-9-x':['*'],'t7l-9-x':['*'],'t7r-9-supp':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
