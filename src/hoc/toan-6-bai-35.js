/* Bài học: Toán 6, Bài 35. Trung điểm của đoạn thẳng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const M=phang('M là trung điểm của đoạn thẳng AB',{A:[0,0],M:[2,0],B:[4,0],p:[0,-.35],q:[0,.4]},{noi:['AB'],an:['p','q'],lech:{A:[0,-15],M:[0,-15],B:[0,-15]},chu:[[1,-.05,'|'],[3,-.05,'|']],w:300});
module.exports=bai({
  mon:'toan',lop:6,bai:35,ch:8,sim:'tiaox',
  moTa:'Trung điểm của đoạn thẳng, tính độ dài nhờ trung điểm, trung điểm của hai đoạn liên tiếp; có mô phỏng và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra trung điểm của đoạn thẳng.','Tính được độ dài khi biết trung điểm.','Trình bày được lí do một điểm là trung điểm.'],
  lyThuyet:[
    {t:'Trung điểm của đoạn thẳng',
     h:`${M}<p>$M$ là <b>trung điểm</b> của $AB$ khi có <b>đủ hai điều kiện</b>: $M$ nằm giữa $A$, $B$ và $MA = MB$.</p><p>Khi đó $MA = MB = AB : 2$.</p>`,
     saiHay:'Chỉ có $MA = MB$ mà kết luận $M$ là trung điểm. $M$ có thể nằm ngoài đường thẳng $AB$, như đỉnh của tam giác cân.',
     hoi:{q:'$I$ là trung điểm của $CD$, $CD = 9$ cm. $CI$ bằng',o:['18 cm','4,5 cm','9 cm','3 cm'],d:1,g:'$9 : 2 = 4,5$ (cm).'}},
    {t:'Tìm trung điểm',
     h:`<ul><li>Dùng thước: đo $AB$, chia 2, đánh dấu từ $A$.</li><li>Gấp giấy hoặc gấp dây sao cho hai đầu mút trùng nhau.</li></ul>
        <p>Trên tia $Ox$ có $OA < OB$, $M$ là trung điểm của $AB$ thì $OM = OA + AM$ với $AM = (OB - OA) : 2$.</p>`,
     hoi:{q:'Trên tia $Ox$: $OA = 2$ cm, $OB = 8$ cm, $M$ là trung điểm của $AB$. $OM$ bằng',o:['3 cm','4 cm','6 cm','5 cm'],d:3,g:'$AB = 6$, $AM = 3$, $OM = 2 + 3 = 5$ cm.'}},
    {t:'Chứng tỏ một điểm là trung điểm',
     h:`<p>Trên tia $Ox$: $OA = 4$ cm, $OB = 8$ cm. $A$ có là trung điểm của $OB$ không?</p>
        <ol><li>$OA < OB$ nên $A$ <b>nằm giữa</b> $O$ và $B$.</li><li>$AB = OB - OA = 4$ cm nên $OA = AB$.</li><li>Đủ hai điều kiện: $A$ là trung điểm của $OB$.</li></ol>`,
     hoi:{q:'$B$ nằm giữa $A$ và $C$, $AB = 5$ cm, $AC = 9$ cm. $B$ có là trung điểm của $AC$ không?',o:['Có, vì $B$ nằm giữa','Có, vì $AB < AC$','Không, vì $BC = 4$ cm khác $AB$','Không đủ dữ kiện'],d:2,g:'$BC = 9 - 5 = 4$ cm, khác 5 cm.'}},
  ],
  nhoNhanh:[['Trung điểm','Nằm giữa và cách đều'],['Biết cả đoạn','Chia 2'],['Biết một nửa','Nhân 2'],['$M$, $N$ là trung điểm $AB$, $BC$ ($B$ ở giữa)','$MN = AC : 2$']],
  dang:[
    {t:'Tính độ dài nhờ trung điểm',ids:['k6-35-mid','m6g-35-def','m6m-35-ab','t6-34-len','t6g-35-half','m6g-34-sum','ds6m-35-opp'],
     nhan:'Biết $M$ là trung điểm, biết một độ dài, hỏi độ dài kia.',
     cach:['Biết cả đoạn thì chia 2; biết nửa đoạn thì nhân 2.','Chưa biết điểm nào nằm giữa thì vẽ hình trước.'],
     vd:{de:'$M$ là trung điểm của $AB$, $MB = 6,5$ cm. Tính $AB$.',giai:['$AB = 2*MB = 2*6,5 = 13$ (cm).']},
     sai:'Chia đôi khi đề đã cho nửa đoạn.'},
    {t:'Trung điểm trên tia, nhiều trung điểm',ids:['m6g-35-om','t6g-35-chain','t6m-35-two','ds6-35-mid','ds6g-35-seg'],
     nhan:'Có hai, ba điểm trên tia, trung điểm của trung điểm.',
     cach:['Vẽ hình, ghi độ dài từng đoạn.','Tính các nửa đoạn.','Xác định điểm nằm giữa rồi cộng hoặc trừ.'],
     vd:{de:'$C$ nằm giữa $A$ và $B$, $AC = 6$ cm, $CB = 10$ cm. $M$, $N$ là trung điểm của $AC$ và $CB$. Tính $MN$.',giai:['$MC = 6 : 2 = 3$ (cm); $CN = 10 : 2 = 5$ (cm).','$C$ nằm giữa $M$ và $N$ nên $MN = 3 + 5 = 8$ (cm).']},
     sai:'Lấy $OM = AB : 2$, quên cộng thêm $OA$.'},
  ],
  giai:{'k6-35-mid':['*'],'m6g-35-def':['*','=>'],'m6m-35-ab':['*'],'t6-34-len':['*'],'t6g-35-half':['*'],'m6g-34-sum':['*'],'m6g-35-om':['*'],'t6g-35-chain':[['Biết DB',['Gọi độ dài AD là một phần. D là trung điểm của AC nên AC gồm 2 phần; C là trung điểm của AB nên CB cũng gồm 2 phần.','DB = DC + CB gồm 3 phần. Lấy độ dài DB chia 3 được một phần.','*']],['',['Đi ngược từng trung điểm: từ CD tính AC, rồi từ AC tính AB.','*']]],'t6m-35-two':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
