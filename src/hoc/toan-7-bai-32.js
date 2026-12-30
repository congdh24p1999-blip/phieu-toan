/* Bài học: Toán 7, Bài 32. Quan hệ giữa đường vuông góc và đường xiên. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const H=(ten,P,o)=>phang(ten,{A:[0,2],H:[0,0],p:[-2.2,0],q:[3.2,0],...P},{noi:['pq'],an:['p','q'],vuong:['AHq'],lech:{H:[0,17]},chu:[[3,.22,'d']],w:240,...o});
module.exports=bai({
  mon:'toan',lop:7,bai:32,ch:9,
  moTa:'Đường vuông góc, đường xiên, khoảng cách từ một điểm đến đường thẳng, so sánh các đường xiên; tự luyện chấm máy.',
  mucTieu:['Nhận biết đường vuông góc, chân đường vuông góc, đường xiên.','So sánh đường vuông góc với đường xiên, so sánh hai đường xiên.','Tìm được khoảng cách từ một điểm đến một đường thẳng.'],
  lyThuyet:[
    {t:'Đường vuông góc và đường xiên',
     h:`<p>Từ điểm $A$ không nằm trên đường thẳng $d$, kẻ $AH ⊥ d$ tại $H$, lấy $M$ trên $d$, $M$ khác $H$.</p>${H('Đường vuông góc AH và đường xiên AM từ A đến đường thẳng d',{M:[2.2,0]},{dam:['AH'],mo:['AM'],lech:{H:[0,17],M:[0,17]}})}
        <ul><li>$AH$ là <b>đoạn vuông góc</b> (đường vuông góc), $H$ là <b>chân</b> đường vuông góc.</li><li>$AM$ là một <b>đường xiên</b>.</li><li>Độ dài $AH$ là <b>khoảng cách</b> từ $A$ đến $d$.</li></ul>`,
     hoi:{q:'Tam giác $ABC$ vuông tại $B$. Khoảng cách từ $A$ đến đường thẳng $BC$ là',o:['$AC$','$BC$','$AB$','$AB + BC$'],d:2,g:'$AB ⊥ BC$ tại $B$.'}},
    {t:'Đường vuông góc ngắn nhất',
     h:`<p><b>Định lí.</b> Trong các đường xiên và đường vuông góc kẻ từ một điểm nằm ngoài đường thẳng đến đường thẳng đó, <b>đường vuông góc là đường ngắn nhất</b>.</p>
        <p>Lí do: tam giác $AHM$ vuông tại $H$, $AM$ là cạnh huyền nên $AM > AH$.</p>`,
     saiHay:'Coi khoảng cách là độ dài một đoạn bất kì nối điểm với đường thẳng. Phải là đoạn <b>vuông góc</b>.',
     hoi:{q:'Khoảng cách từ $A$ đến $d$ là 6 cm. Độ dài nào không thể là độ dài một đường xiên kẻ từ $A$ đến $d$?',o:['6,1 cm','5 cm','10 cm','7 cm'],d:1,g:'Đường xiên phải dài hơn 6 cm.'}},
    {t:'So sánh hai đường xiên',
     h:`${H('Hai đường xiên AM và AN, H là chân đường vuông góc',{M:[1.2,0],N:[2.6,0]},{dam:['AN'],noi:['pq','AH','AM'],lech:{H:[0,17],M:[0,17],N:[0,17]}})}
        <p>Đường xiên có chân <b>ở xa $H$ hơn</b> thì dài hơn: $HM < HN$ thì $AM < AN$, và ngược lại. Hai chân cách đều $H$ thì hai đường xiên bằng nhau.</p>
        <p>Trong một số tài liệu, đoạn $HM$ được gọi là <b>hình chiếu</b> của đường xiên $AM$ trên $d$.</p>`,
     saiHay:'Nhìn bằng mắt vị trí $M$, $N$ mà quên so khoảng cách tới $H$. $M$, $N$ nằm hai phía của $H$ vẫn so $HM$ với $HN$.',
     hoi:{q:'$AH ⊥ d$, $HB = 4$ cm, $HC = 3$ cm ($B$, $C$ hai phía của $H$). Khi đó',o:['$AB < AC$','$AB = AC$','không so sánh được','$AB > AC$'],d:3,g:'$HB > HC$ nên $AB > AC$.'}},
  ],
  nhoNhanh:[['Khoảng cách','Độ dài đoạn vuông góc'],['Ngắn nhất','Đường vuông góc'],['$HM < HN$','$AM < AN$'],['Hai cạnh góc vuông','Mỗi cạnh là khoảng cách từ đỉnh đến cạnh kia']],
  dang:[
    {t:'Nhận ra đoạn ngắn nhất, khoảng cách',ids:['m7i-32-short','t7x-32-short','t7i-32-dist','ds7m-32-rule','t7m-32-count'],
     nhan:'Hỏi đoạn ngắn nhất, khoảng cách từ điểm đến đường thẳng, độ dài có thể của đường xiên.',
     cach:['Tìm đoạn có kí hiệu vuông góc.','Đường xiên phải dài hơn hẳn đường vuông góc.'],
     vd:{de:'Tam giác $ABC$ vuông tại $A$, $AB = 8$, $AC = 15$, $BC = 17$ (cm). Tìm khoảng cách từ $B$ đến đường thẳng $AC$.',giai:['$BA ⊥ AC$ tại $A$.','Khoảng cách là $BA = 8$ cm.']},
     sai:'Trả lời 17 cm.'},
    {t:'So sánh các đường xiên',ids:['m7x-32-cmp','m7i-32-proj','m7i-32-mid','t7m-32-near','ds7i-32-river','ds7n5-32-obl'],
     nhan:'Cho khoảng cách từ chân $H$ tới các điểm trên $d$.',
     cach:['Xác định $H$ là chân đường vuông góc.','So sánh $HB$, $HC$, …','Suy ra thứ tự các đường xiên, nhớ $AH$ nhỏ nhất.'],
     vd:{de:'Tam giác $ABC$ vuông tại $A$, $D$ nằm giữa $A$ và $B$. So sánh $CA$, $CD$, $CB$.',giai:['$CA ⊥ AB$, $A$ là chân đường vuông góc.','$AD < AB$ nên $CD < CB$.','$CA < CD < CB$.']},
     sai:'So sánh bằng hình vẽ không đúng tỉ lệ.'},
  ],
  giai:{'m7i-32-short':['*','=>'],'t7x-32-short':['*'],'t7i-32-dist':['*'],'t7m-32-count':['*'],'m7x-32-cmp':['Đoạn từ H đến B, từ H đến C là hình chiếu của hai đường xiên AB, AC trên d.','*'],'m7i-32-proj':['*'],'m7i-32-mid':['*','=>'],'t7m-32-near':['*']},
  bo:['m7-9-perp'],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
