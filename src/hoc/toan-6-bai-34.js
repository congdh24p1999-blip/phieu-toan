/* Bài học: Toán 6, Bài 34. Đoạn thẳng. Độ dài đoạn thẳng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const D=phang('Đoạn thẳng AB có điểm M nằm giữa, AM = 3 cm, MB = 5 cm',{A:[0,0],M:[1.5,0],B:[4,0],p:[0,-.4],q:[0,.4]},{noi:['AB'],an:['p','q'],lech:{A:[0,-15],M:[0,-15],B:[0,-15]},chu:[[.75,-.32,'3 cm'],[2.75,-.32,'5 cm']],w:300});
module.exports=bai({
  mon:'toan',lop:6,bai:34,ch:8,
  moTa:'Đoạn thẳng, đo độ dài, so sánh, cộng độ dài đoạn thẳng; có hình vẽ, ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Phân biệt được đoạn thẳng, tia, đường thẳng.','Đo và so sánh được độ dài các đoạn thẳng.','Dùng được hệ thức $AM + MB = AB$.'],
  lyThuyet:[
    {t:'Đoạn thẳng',
     h:`<p><b>Đoạn thẳng $AB$</b> gồm hai điểm $A$, $B$ và các điểm nằm giữa $A$ và $B$. $A$, $B$ là hai <b>đầu mút</b>.</p>
        <ul><li>Đoạn thẳng: bị chặn ở hai đầu, đo được độ dài.</li><li>Tia: bị chặn ở gốc.</li><li>Đường thẳng: không bị chặn ở đầu nào.</li></ul>`,
     hoi:{q:'Hình nào có độ dài xác định?',o:['Tia $AB$','Đường thẳng $AB$','Đoạn thẳng $AB$','Cả ba hình'],d:2,g:'Tia và đường thẳng kéo dài mãi nên không có độ dài.'}},
    {t:'Độ dài đoạn thẳng',
     h:`<p>Đặt thước dọc theo đoạn thẳng, vạch 0 trùng một đầu mút, đọc số ở đầu mút kia. Hai đoạn thẳng có cùng độ dài thì <b>bằng nhau</b>.</p>
        <p>So sánh hai đoạn thẳng là so sánh độ dài của chúng, sau khi đổi về <b>cùng đơn vị</b>: 1 dm = 10 cm, 1 cm = 10 mm.</p>
        <p>Nếu đầu mút không ở vạch 0: lấy số lớn trừ số nhỏ.</p>`,
     hoi:{q:'$A$ ở vạch 2 cm, $B$ ở vạch 9,5 cm. $AB$ dài',o:['9,5 cm','11,5 cm','8,5 cm','7,5 cm'],d:3,g:'$9,5 - 2 = 7,5$ (cm).'}},
    {t:'Khi nào AM + MB = AB',
     h:`${D}<p>Nếu $M$ <b>nằm giữa</b> $A$ và $B$ thì $AM + MB = AB$. Ở hình trên $AB = 3 + 5 = 8$ cm.</p>
        <p>Trên tia $Ox$ có $OA < OB$ thì $A$ nằm giữa $O$ và $B$, nên $AB = OB - OA$.</p>`,
     saiHay:'Cộng $OA + OB$ khi hai điểm ở trên <b>cùng một tia</b>. Chỉ cộng khi $O$ nằm giữa, tức là $A$, $B$ ở trên hai tia đối nhau.',
     hoi:{q:'Trên tia $Ox$ lấy $OA = 3$ cm, $OB = 7$ cm. $AB$ bằng',o:['10 cm','4 cm','3 cm','21 cm'],d:1,g:'$A$ nằm giữa $O$ và $B$: $AB = 7 - 3 = 4$ cm.'}},
  ],
  nhoNhanh:[['$M$ giữa $A$ và $B$','$AM + MB = AB$'],['Cùng một tia','Lấy hiệu'],['Hai tia đối nhau','Lấy tổng'],['So sánh','Đổi cùng đơn vị']],
  dang:[
    {t:'Tính độ dài bằng cộng, trừ đoạn thẳng',ids:['k6-34-len','m6g-34-sum','t6-35-opp','t6l-34-sum','ds6m-34-btw','ds6g-34-circ'],
     nhan:'Có điểm nằm giữa, hoặc hai điểm trên cùng một tia, trên hai tia đối nhau.',
     cach:['Vẽ hình, xác định <b>điểm nào nằm giữa</b>.','Viết hệ thức cộng đoạn thẳng.','Thay số rồi tính.'],
     vd:{de:'Trên đường thẳng $xy$ lấy $O$; $A$ thuộc tia $Ox$, $OA = 6$ cm; $B$ thuộc tia $Oy$, $OB = 2$ cm. Tính $AB$.',giai:['$Ox$, $Oy$ đối nhau nên $O$ nằm giữa $A$ và $B$.','$AB = OA + OB = 6 + 2 = 8$ (cm).']},
     sai:'Không vẽ hình, đoán điểm nằm giữa.'},
    {t:'Đo, đổi đơn vị, so sánh',ids:['m6g-34-cmp','m6m-34-unit','t6g-34-ruler','t6g-34-steps'],
     nhan:'Các độ dài khác đơn vị; thước gãy; đo bằng bước chân.',
     cach:['Đổi hết ra một đơn vị.','Thước gãy: số ở đầu này trừ số ở đầu kia.','Bước chân: số bước nhân độ dài mỗi bước.'],
     vd:{de:'So sánh $AB = 0,8$ dm và $CD = 75$ mm.',giai:['$AB = 0,8$ dm = 80 mm.','$80 > 75$ nên $AB > CD$.']},
     sai:'So sánh 0,8 với 75 mà không đổi đơn vị.'},
    {t:'Đếm số đoạn thẳng',ids:['k6-32-count'],
     nhan:'Cho nhiều điểm, hỏi số đoạn thẳng nối từng cặp điểm.',
     cach:['Mỗi điểm nối với $n - 1$ điểm còn lại.','Mỗi đoạn được đếm hai lần: $n*(n - 1) : 2$.'],
     vd:{de:'Có 5 điểm trên một đường thẳng. Có bao nhiêu đoạn thẳng?',giai:['$5*4 : 2 = 10$ đoạn thẳng.','Số đoạn thẳng không phụ thuộc các điểm có thẳng hàng hay không.']},
     sai:'Chỉ đếm 4 đoạn nối các điểm cạnh nhau.'},
  ],
  giai:{'k6-34-len':['*'],'m6g-34-sum':['*'],'t6-35-opp':['*'],'t6l-34-sum':['*'],'m6g-34-cmp':['Đổi về cùng đơn vị.','*','=>'],'m6m-34-unit':['*','=>'],'t6g-34-ruler':['Vạch 0 đã mất nên lấy số ở đầu này trừ số ở đầu kia.','*'],'t6g-34-steps':['Lấy số bước nhân với độ dài mỗi bước.','*'],'k6-32-count':['*']},
  bo:['t6-32-count'],
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
