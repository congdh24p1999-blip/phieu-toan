/* Bài học: Toán 7, Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,hai}=require('./hinh.js');
const tg=(A,B,C,dam,goc)=>phang(`Tam giác ${A}${B}${C}`,{[A]:[1,2],[B]:[0,0],[C]:[2.7,0]},{noi:[A+B,A+C,B+C],dam,goc,w:175});
module.exports=bai({
  mon:'toan',lop:7,bai:14,ch:4,sim:'gocxen',
  moTa:'Trường hợp bằng nhau cạnh góc cạnh và góc cạnh góc của tam giác, cách chọn trường hợp, chứng minh; có mô phỏng và tự luyện.',
  mucTieu:['Hiểu góc xen giữa hai cạnh, hai góc kề một cạnh.','Chọn đúng trường hợp c.g.c, g.c.g khi biết các yếu tố bằng nhau.','Dùng hai tam giác bằng nhau để tính cạnh, góc.'],
  lyThuyet:[
    {t:'Cạnh, góc, cạnh (c.g.c)',
     h:`<p>Nếu <b>hai cạnh và góc xen giữa</b> của tam giác này bằng hai cạnh và góc xen giữa của tam giác kia thì hai tam giác đó bằng nhau.</p>
        ${hai(tg('A','B','C',['BA','BC'],[['ABC','',18]]),tg('D','E','F',['ED','EF'],[['DEF','',18]]))}
        <p>Góc xen giữa hai cạnh $BA$ và $BC$ là $∠B$: tên góc là <b>đỉnh chung</b> của hai cạnh.</p>`,
     saiHay:'Dùng một góc không xen giữa. $AB = DE$, $BC = EF$, $∠A = ∠D$ thì <b>chưa</b> kết luận được, vì $∠A$ không nằm giữa $AB$ và $BC$.',
     hoi:{q:'Góc xen giữa hai cạnh $AC$ và $BC$ của tam giác $ABC$ là',o:['$∠A$','$∠B$','$∠C$','không có'],d:2,g:'Hai cạnh $AC$, $BC$ có đỉnh chung là $C$.'}},
    {t:'Góc, cạnh, góc (g.c.g)',
     h:`<p>Nếu <b>một cạnh và hai góc kề</b> của tam giác này bằng một cạnh và hai góc kề của tam giác kia thì hai tam giác đó bằng nhau.</p>
        ${hai(tg('A','B','C',['BC'],[['ABC','',16],['ACB','',22]]),tg('D','E','F',['EF'],[['DEF','',16],['DFE','',22]]))}
        <p>Hai góc kề cạnh $BC$ là $∠B$ và $∠C$: hai góc ở <b>hai đầu</b> của cạnh đó.</p>`,
     saiHay:'Có hai góc và một cạnh nhưng cạnh không nằm giữa. Hãy tính góc thứ ba bằng tổng 180° để đưa về g.c.g.',
     hoi:{q:'$∠A = ∠D$, $AC = DF$. Cần thêm gì để $ΔABC = ΔDEF$ (g.c.g)?',o:['$∠B = ∠E$','$AB = DE$','$BC = EF$','$∠C = ∠F$'],d:3,g:'Hai góc kề cạnh $AC$ là $∠A$ và $∠C$, còn thiếu cặp $∠C$, $∠F$.'}},
    {t:'Chọn trường hợp nào',
     h:`<ol><li>Đếm xem có mấy cặp cạnh, mấy cặp góc bằng nhau (kể cả cạnh chung, góc đối đỉnh, góc chung).</li><li>3 cạnh: c.c.c. 2 cạnh 1 góc: c.g.c nếu góc xen giữa. 1 cạnh 2 góc: g.c.g.</li></ol>
        <p>Hai đoạn $AB$, $CD$ cắt nhau tại trung điểm $O$ của mỗi đoạn: $OA = OB$, $∠AOC = ∠BOD$ (đối đỉnh), $OC = OD$ nên $ΔOAC = ΔOBD$ (c.g.c).</p>`,
     hoi:{q:'$ΔABC$ và $ΔADC$ có $AB = AD$, $∠BAC = ∠DAC$. Hai tam giác bằng nhau theo trường hợp',o:['c.c.c','c.g.c','g.c.g','chưa đủ dữ kiện'],d:1,g:'$AC$ là cạnh chung, góc tại $A$ xen giữa $AB$ (hoặc $AD$) và $AC$.'}},
  ],
  nhoNhanh:[['c.g.c','Hai cạnh và góc xen giữa'],['g.c.g','Một cạnh và hai góc ở hai đầu cạnh'],['Dữ kiện ẩn','Cạnh chung, góc chung, góc đối đỉnh'],['g.g.g','Không phải trường hợp bằng nhau']],
  dang:[
    {t:'Nhận ra trường hợp bằng nhau',ids:['m7-4-case','m7h-14-which','ds7x-14-case'],
     nhan:'Cho ba yếu tố bằng nhau, hỏi hai tam giác bằng nhau theo trường hợp nào.',
     cach:['Vẽ nhanh hai tam giác, đánh dấu các yếu tố.','Có góc thì xem góc đó xen giữa hai cạnh hay kề một cạnh.'],
     vd:{de:'$AB = DE$, $∠A = ∠D$, $∠B = ∠E$. Hai tam giác $ABC$ và $DEF$ có bằng nhau không?',giai:['Có một cặp cạnh $AB = DE$ và hai cặp góc.','$∠A$, $∠B$ là hai góc kề cạnh $AB$.','$ΔABC = ΔDEF$ (g.c.g).']},
     sai:'Đọc theo thứ tự đề ghi mà không nhìn hình.'},
    {t:'Tìm điều kiện còn thiếu',ids:['m7h-14-need','m7l-14-need','m7m-14-which'],
     nhan:'Đã có hai cặp bằng nhau, hỏi cần thêm cặp nào để bằng nhau theo trường hợp đã cho.',
     cach:['Viết trường hợp đề yêu cầu.','c.g.c: hai cạnh phải kẹp lấy góc đã cho.','g.c.g: hai góc phải ở hai đầu cạnh đã cho.'],
     vd:{de:'$∠B = ∠E$, $BC = EF$. Thêm điều kiện để $ΔABC = ΔDEF$ theo c.g.c.',giai:['Góc $B$ xen giữa $BA$ và $BC$.','Đã có $BC = EF$, cần thêm $BA = ED$.']},
     sai:'Chọn $AC = DF$, khi đó $∠B$ không xen giữa.'},
    {t:'Tính cạnh, góc nhờ hai tam giác bằng nhau',ids:['t7m-14-cgc','t7m-14-gcg','t7h-14-mid','ds7h-14-gcg'],
     nhan:'Cho đủ yếu tố để hai tam giác bằng nhau, hỏi cạnh hoặc góc còn lại.',
     cach:['Chứng tỏ hai tam giác bằng nhau, nêu trường hợp.','Tìm cạnh, góc tương ứng.','Hỏi góc thứ ba thì dùng tổng 180°.'],
     vd:{de:'$AB$ và $CD$ cắt nhau tại trung điểm $O$ của mỗi đoạn, $AC = 7$ cm. Tính $BD$ và chứng tỏ $AC ∥ BD$.',
         hinh:phang('Hai đoạn AB và CD cắt nhau tại trung điểm O',{A:[-1.6,1],B:[1.6,-1],C:[-1.6,-.9],D:[1.6,.9],O:[0,0]},{noi:['AB','CD'],dam:['AC','BD'],lech:{O:[0,-16]},w:220}),
         giai:['$OA = OB$, $∠AOC = ∠BOD$ (đối đỉnh), $OC = OD$ nên $ΔOAC = ΔOBD$ (c.g.c).','$BD = AC = 7$ cm.','$∠OAC = ∠OBD$ ở vị trí so le trong nên $AC ∥ BD$.']},
     sai:'Dùng $ΔOAC = ΔODB$, sai thứ tự đỉnh.'},
  ],
  giai:{'m7-4-case':['Đếm số cặp cạnh, cặp góc bằng nhau rồi xem chúng nằm ở vị trí nào trong tam giác.','*'],'m7h-14-which':['Đếm số cặp cạnh, cặp góc bằng nhau. Nếu có góc thì xem góc có xen giữa hai cạnh, cạnh có nằm giữa hai góc không.','*','=>'],'m7h-14-need':['*'],'m7l-14-need':['*'],'m7m-14-which':['*'],'t7m-14-cgc':['*'],'t7m-14-gcg':['*'],'t7h-14-mid':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
