/* Bài học: Toán 6, Bài 36. Góc. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang,hai,dg}=require('./hinh.js');
const G=hai(phang('Góc xOy có đỉnh O',{O:[0,0],x:[3,0],y:dg(50,2.6)},{noi:['Ox','Oy'],tia:['x','y'],goc:[['xOy','',26]],lech:{O:[-12,8]},w:175}),phang('Góc bẹt xOy',{x:[-1.6,0],O:[0,0],y:[1.6,0],a:[0,-.5],b:[0,1.2]},{noi:['xy'],tia:['x','y'],an:['a','b'],lech:{x:[0,-14],O:[0,20],y:[0,-14]},w:175}));
const T=phang('Điểm M nằm trong góc xOy',{O:[0,0],x:[3.2,0],y:dg(60,2.9),M:[1.7,1.05],N:[2.2,-.7]},{noi:['Ox','Oy'],tia:['x','y'],mo:['OM'],lech:{O:[-12,8],M:[14,-4],N:[14,4]},w:220});
module.exports=bai({
  mon:'toan',lop:6,bai:36,ch:8,
  moTa:'Góc, đỉnh và cạnh của góc, cách đọc tên góc, góc bẹt, điểm trong của góc, đếm số góc; có hình vẽ và câu tự luyện chấm ngay.',
  mucTieu:['Đọc và viết đúng tên góc, chỉ ra đỉnh và hai cạnh.','Nhận ra góc bẹt, điểm nằm trong góc.','Đếm được số góc tạo bởi nhiều tia chung gốc.'],
  lyThuyet:[
    {t:'Góc',
     h:`${G}<p><b>Góc</b> là hình gồm hai tia chung gốc. Gốc chung là <b>đỉnh</b>, hai tia là hai <b>cạnh</b>. Góc $xOy$ kí hiệu ∠$xOy$, đọc với <b>đỉnh ở giữa</b>; cũng viết ∠$yOx$ hoặc ∠$O$.</p>
        <p>Lấy $M$ trên $Ox$, $N$ trên $Oy$ (khác $O$) thì ∠$xOy$ còn gọi là ∠$MON$.</p>
        <p><b>Góc bẹt</b> là góc có hai cạnh là hai tia đối nhau.</p>`,
     saiHay:'Viết ∠$OMN$ cho góc có đỉnh $O$. Chữ ở giữa mới là đỉnh, ∠$OMN$ có đỉnh $M$.',
     hoi:{q:'Góc $ABC$ có đỉnh và hai cạnh là',o:['đỉnh $A$, cạnh $AB$, $AC$','đỉnh $C$, cạnh $CA$, $CB$','đỉnh $B$, cạnh $BA$, $BC$','đỉnh $B$, cạnh $AB$, $AC$'],d:2,g:'Chữ ở giữa là $B$; hai cạnh là hai tia gốc $B$.'}},
    {t:'Điểm trong của góc',
     h:`${T}<p>Trong hình, $M$ nằm trong góc $xOy$ nên là <b>điểm trong</b> của góc; $N$ không là điểm trong.</p>
        <p>Nếu $A$ thuộc tia $Ox$, $B$ thuộc tia $Oy$ ($A$, $B$ khác $O$) thì mọi điểm nằm giữa $A$ và $B$ đều là điểm trong của góc $xOy$ (góc không bẹt).</p>`,
     hoi:{q:'Điểm nào không phải là điểm trong của góc $xOy$?',o:['Điểm nằm trên cạnh $Ox$','Điểm nằm giữa hai cạnh','Điểm nằm giữa $A$ trên $Ox$ và $B$ trên $Oy$ ($A$, $B$ khác $O$)','Không có điểm nào như vậy'],d:0,g:'Điểm nằm trên cạnh của góc không là điểm trong.'}},
    {t:'Đếm số góc',
     h:`<p>Từ $n$ tia chung gốc phân biệt, mỗi cặp tia tạo một góc nên có $n*(n - 1) : 2$ góc.</p><p>4 tia: $4*3 : 2 = 6$ góc.</p>`,
     hoi:{q:'3 tia chung gốc phân biệt tạo thành mấy góc?',o:['2','3','6','9'],d:1,g:'$3*2 : 2 = 3$.'}},
  ],
  nhoNhanh:[['Góc','Hai tia chung gốc'],['Tên góc','Đỉnh viết ở giữa'],['Góc bẹt','Hai cạnh là hai tia đối nhau'],['$n$ tia','$n*(n - 1) : 2$ góc']],
  dang:[
    {t:'Đọc tên, đỉnh, cạnh của góc',ids:['k6x-36-name','m6g-36-vertex','m6g-36-flat','m6l-36-vertex','m6l-36-name','ds6g-36-ang','ds6l-36-in','ds6r-36-name'],
     nhan:'Cho tên góc hỏi đỉnh, cạnh; cho đỉnh, cạnh hỏi tên góc; hỏi điểm trong.',
     cach:['Chữ ở giữa là đỉnh.','Hai cạnh là hai tia đi từ đỉnh qua hai chữ còn lại.','Hỏi điểm trong thì vẽ hình.'],
     vd:{de:'Viết các cách gọi tên góc có đỉnh $K$, hai cạnh $KA$ và $KB$.',giai:['Đỉnh $K$ viết ở giữa: ∠$AKB$ hoặc ∠$BKA$.','Khi chỉ có một góc đỉnh $K$, viết gọn ∠$K$.']},
     sai:'Viết ∠$KAB$.'},
    {t:'Đếm số góc',ids:['m6l-36-count','t6-32-count','t6g-36-cnt','t6l-36-count'],
     nhan:'Cho số tia chung gốc, số nan quạt, hỏi số góc.',
     cach:['Mỗi tia ghép với $n - 1$ tia còn lại.','Mỗi góc đếm hai lần nên chia 2.','Đọc kĩ: đề hỏi số góc, số đoạn thẳng hay số đường thẳng.'],
     vd:{de:'Vẽ 8 tia chung gốc phân biệt. Có bao nhiêu góc?',giai:['$8*7 : 2 = 28$ góc.']},
     sai:'Chỉ đếm các góc giữa hai tia cạnh nhau.'},
    {t:'Vạch số nằm trong góc trên đồng hồ',ids:['t6g-36-clock'],
     nhan:'Hỏi có bao nhiêu vạch chỉ số nằm trong góc giữa hai kim.',
     cach:['Vị trí kim phút: số phút chia 5.','Kim giờ đã đi quá số chỉ giờ một phần.','Chọn phía góc nhỏ rồi đếm các số nằm giữa.'],
     vd:{de:'Lúc 2 giờ 25 phút, có mấy vạch số nằm giữa hai kim?',giai:['Kim phút ở số 5; kim giờ ở giữa số 2 và số 3.','Các số nằm giữa: 3 và 4.','Có 2 vạch.']},
     sai:'Coi kim giờ chỉ đúng số 2.'},
  ],
  giai:{'k6x-36-name':['*','=>'],'m6g-36-vertex':['*','=>'],'m6g-36-flat':['*'],'m6l-36-vertex':['*','=>'],'m6l-36-name':['*'],'m6l-36-count':['*'],'t6-32-count':['*'],'t6g-36-cnt':['*'],'t6l-36-count':['*'],'t6g-36-clock':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
