/* Bài học: Toán 6, Bài 32. Điểm và đường thẳng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang,hai}=require('./hinh.js');
const DT=phang('Đường thẳng d đi qua A, B, không đi qua C',{x:[-.4,.32],y:[3.4,.68],A:[.6,.415],B:[2.3,.576],C:[1.6,1.5],z:[1.5,-.3]},{noi:['xy'],an:['x','y','z'],lech:{A:[0,-14],B:[0,-14],C:[14,-4]},chu:[[3.3,.86,'d']],w:240});
const CS=hai(phang('Hai đường thẳng cắt nhau tại I',{a:[0,0],b:[2.6,1.7],c:[0,1.5],d:[2.7,.2],I:[1.321,.864]},{noi:['ab','cd'],an:['a','b','c','d'],lech:{I:[0,-16]},w:170}),phang('Hai đường thẳng song song',{a:[0,.4],b:[2.6,.9],c:[0,1.2],d:[2.6,1.7]},{noi:['ab','cd'],an:['a','b','c','d'],w:170}));
module.exports=bai({
  mon:'toan',lop:6,bai:32,ch:8,
  moTa:'Điểm thuộc đường thẳng, ba điểm thẳng hàng, đường thẳng qua hai điểm, song song và cắt nhau, đếm đường thẳng; có hình và câu tự luyện chấm ngay.',
  mucTieu:['Dùng đúng kí hiệu ∈, ∉ cho điểm và đường thẳng.','Nhận ra ba điểm thẳng hàng, hai đường thẳng song song, cắt nhau, trùng nhau.','Đếm được số đường thẳng qua các cặp điểm.'],
  lyThuyet:[
    {t:'Điểm thuộc, không thuộc đường thẳng',
     h:`${DT}<p>Điểm đặt tên bằng chữ in hoa, đường thẳng bằng chữ thường. $A$ thuộc $d$ viết $A ∈ d$; $C$ không thuộc $d$ viết $C ∉ d$.</p>
        <p>Có <b>một và chỉ một</b> đường thẳng đi qua hai điểm phân biệt $A$, $B$, gọi là đường thẳng $AB$.</p>`,
     hoi:{q:'Có bao nhiêu đường thẳng đi qua một điểm $A$ cho trước?',o:['0','1','2','Vô số'],d:3,g:'Qua một điểm vẽ được vô số đường thẳng; qua hai điểm mới chỉ có một.'}},
    {t:'Ba điểm thẳng hàng',
     h:`<p>Ba điểm cùng thuộc một đường thẳng là ba điểm <b>thẳng hàng</b>. Muốn kiểm tra, vẽ đường thẳng qua hai điểm rồi xem điểm thứ ba có nằm trên đó không.</p>`,
     hoi:{q:'$A ∈ d$, $B ∈ d$, $C ∉ d$. Ba điểm $A$, $B$, $C$ phân biệt',o:['thẳng hàng','không thẳng hàng','trùng nhau','chưa kết luận được'],d:1,g:'Đường thẳng duy nhất qua $A$, $B$ là $d$, không chứa $C$.'}},
    {t:'Vị trí của hai đường thẳng',
     h:`${CS}<ul><li><b>Cắt nhau</b>: có đúng một điểm chung (giao điểm).</li><li><b>Song song</b>: không có điểm chung nào.</li><li><b>Trùng nhau</b>: có vô số điểm chung.</li></ul>`,
     saiHay:'Thấy hai nét vẽ chưa chạm nhau thì kết luận song song. Đường thẳng kéo dài mãi về hai phía, phải tưởng tượng kéo dài ra.',
     hoi:{q:'Hai đường thẳng có hai điểm chung phân biệt thì',o:['song song','cắt nhau','trùng nhau','vuông góc'],d:2,g:'Qua hai điểm chỉ có một đường thẳng nên chúng trùng nhau.'}},
  ],
  nhoNhanh:[['Qua hai điểm','Đúng một đường thẳng'],['Thẳng hàng','Cùng thuộc một đường thẳng'],['Cắt nhau','Một điểm chung'],['$n$ điểm, không ba điểm thẳng hàng','$n*(n - 1) : 2$ đường thẳng']],
  dang:[
    {t:'Kí hiệu, vị trí của điểm và đường thẳng',ids:['k6-32-belong','k6x-32-rel','m6g-32-sym','m6g-32-par','ds6g-32-rel','ds6m-32-pos'],
     nhan:'Hỏi kí hiệu, số điểm chung, ba điểm có thẳng hàng không.',
     cach:['Vẽ hình theo lời đề.','Điểm nằm trên đường thẳng thì dùng ∈.','Đếm số điểm chung để biết vị trí hai đường thẳng.'],
     vd:{de:'Cho $M ∈ a$, $N ∉ a$, $P ∈ a$ ($M$, $P$ khác nhau). Đường thẳng $MN$ và đường thẳng $a$ có vị trí thế nào?',giai:['$M$ là điểm chung của $MN$ và $a$.','$N ∉ a$ nên hai đường thẳng không trùng nhau.','$MN$ cắt $a$ tại $M$.']},
     sai:'Dùng kí hiệu ⊂ cho điểm. Điểm thì dùng ∈.'},
    {t:'Đếm số đường thẳng, giao điểm',ids:['k6-32-count','m6g-32-three','t6g-32-inter','t6l-32-col','t6m-32-mix','ds6m-32-lines'],
     nhan:'Cho nhiều điểm, hỏi vẽ được bao nhiêu đường thẳng, đoạn thẳng qua từng cặp điểm.',
     cach:['Không có ba điểm thẳng hàng: $n*(n - 1) : 2$.','Có $k$ điểm thẳng hàng: bớt $k*(k - 1) : 2$ đường, thêm lại 1 đường.','Số ít điểm thì vẽ hình đếm để kiểm tra.'],
     vd:{de:'Cho 6 điểm, có đúng 3 điểm thẳng hàng. Vẽ được bao nhiêu đường thẳng qua các cặp điểm?',giai:['Nếu không có ba điểm thẳng hàng: $6*5 : 2 = 15$.','3 điểm thẳng hàng tính ra $3*2 : 2 = 3$ đường nhưng thật ra chỉ là 1.','$15 - 3 + 1 = 13$ đường thẳng.']},
     sai:'Quên chia 2: đường thẳng $AB$ và $BA$ là một.'},
  ],
  giai:{'k6x-32-rel':['*'],'m6g-32-sym':['*','=>'],'m6g-32-par':['*'],'k6-32-count':['*'],'m6g-32-three':['*'],'t6g-32-inter':['*'],'t6l-32-col':['*'],'t6m-32-mix':['*']},
  bo:['t6-32-count'],
  tuLuyen:{so:8,nlc:5,ds:1,tln:2},
});
