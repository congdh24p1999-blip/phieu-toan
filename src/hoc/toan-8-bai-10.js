/* Bài học: Toán 8, Bài 10. Tứ giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const TG={A:[.8,2.6],B:[3.5,3],C:[4.4,0],D:[0,.2]};
module.exports=bai({
  mon:'toan',lop:8,bai:10,ch:3,
  moTa:'Tứ giác lồi, tổng bốn góc của tứ giác bằng 360°; cách tính góc còn thiếu, góc tỉ lệ, góc ngoài; có câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra tứ giác lồi, gọi đúng đỉnh, cạnh, góc, đường chéo.','Dùng tổng bốn góc bằng 360° để tính góc.','Tính được góc ngoài, góc tạo bởi hai tia phân giác.'],
  lyThuyet:[
    {t:'Tứ giác lồi',
     h:`<p>Tứ giác $ABCD$ gồm bốn đoạn thẳng $AB$, $BC$, $CD$, $DA$, trong đó không có hai đoạn nào cùng nằm trên một đường thẳng.</p>
        <p><b>Tứ giác lồi</b> là tứ giác luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào. Từ đây nói “tứ giác” là nói tứ giác lồi.</p>${phang('Tứ giác lồi ABCD với hai đường chéo AC, BD',TG,{noi:['AB','BC','CD','DA'],mo:['AC','BD'],w:240})}
        <ul><li>Hai đỉnh kề nhau: $A$ và $B$. Hai đỉnh đối nhau: $A$ và $C$.</li><li>Hai đường chéo: $AC$ và $BD$ (nối hai đỉnh đối nhau).</li></ul>`,
     saiHay:'Gọi tên tứ giác lộn xộn. Phải đọc các đỉnh theo vòng: tứ giác $ABCD$, không gọi là $ACBD$.',
     hoi:{q:'Tứ giác $MNPQ$ có hai đường chéo là',o:['$MN$ và $PQ$','$MP$ và $NQ$','$MQ$ và $NP$','$MN$ và $NP$'],d:1,g:'Đường chéo nối hai đỉnh đối nhau: $M$ với $P$, $N$ với $Q$.'}},
    {t:'Tổng các góc của một tứ giác',
     h:`<p style="text-align:center;font-size:1.1em">∠A + ∠B + ∠C + ∠D = 360°</p>
        <p>Vì sao: đường chéo $AC$ chia tứ giác thành hai tam giác, mỗi tam giác có tổng ba góc bằng 180°.</p>${phang('Đường chéo AC chia tứ giác ABCD thành hai tam giác',TG,{noi:['AB','BC','CD','DA'],dam:['AC'],w:240})}
        <p>Suy ra: tứ giác có ba góc vuông thì góc còn lại cũng vuông; không có tứ giác nào có cả bốn góc nhọn, hay cả bốn góc tù.</p>`,
     saiHay:'Lấy tổng 180° như tam giác.',
     hoi:{q:'Tứ giác $ABCD$ có ∠A = 90°, ∠B = 90°, ∠C = 70°. Số đo ∠D là',o:['110°','70°','90°','100°'],d:0,g:'∠D = 360° − 90° − 90° − 70° = 110°.'}},
    {t:'Góc ngoài và tia phân giác',
     h:`<ul><li><b>Góc ngoài</b> tại một đỉnh kề bù với góc của tứ giác ở đỉnh đó, nên bằng 180° trừ góc trong.</li><li>Hai tia phân giác của ∠C và ∠D cắt nhau tại $I$. Trong tam giác $ICD$: ∠CID = 180° − (∠C + ∠D) : 2.</li></ul>${phang('Hai tia phân giác của góc C và góc D cắt nhau tại I',{...TG,I:[2.08,1.71]},{noi:['AB','BC','CD','DA'],dam:['CI','DI'],w:240,lech:{I:[0,-14]}})}`,
     hoi:{q:'Tứ giác có một góc bằng 110°. Góc ngoài tại đỉnh đó bằng',o:['110°','250°','70°','20°'],d:2,g:'Kề bù: 180° − 110° = 70°.'}},
  ],
  nhoNhanh:[['Tổng bốn góc','360°'],['Đường chéo','Nối hai đỉnh đối nhau, có 2 đường'],['Góc ngoài','180° trừ góc trong'],['Góc tỉ lệ','Chia 360° cho tổng số phần']],
  dang:[
    {t:'Tính góc còn lại',ids:['c3-sumangle','tln-c3-sum','m8m-10-ext','t8m-10-kite','m8m-10-concept','ds-quad-sum','ds8m-10-angles','ds8r-10-def'],
     nhan:'Biết ba góc, hoặc biết hai góc và hai góc kia bằng nhau.',
     cach:['Lấy 360° trừ các góc đã biết.','Nếu hai góc còn lại bằng nhau thì chia đôi phần còn lại.','Hỏi góc ngoài: lấy 180° trừ góc trong.'],
     vd:{de:'Tứ giác $ABCD$ có $AB = AD$, $CB = CD$, ∠A = 100°, ∠C = 60°. Tính ∠B.',hinh:phang('Tứ giác ABCD có AB = AD, CB = CD',{A:[0,1.1],B:[1.31,0],C:[0,-2.27],D:[-1.31,0]},{noi:['AB','BC','CD','DA'],mo:['AC'],goc:[['BAD','100°',16],['BCD','60°',20]],w:190}),
         giai:['Hai tam giác $ABC$ và $ADC$ bằng nhau (c.c.c) nên ∠B = ∠D.','∠B + ∠D = 360° − 100° − 60° = 200°.','∠B = 200° : 2 = 100°.']},
     sai:'Trả lời góc trong khi đề hỏi góc ngoài.'},
    {t:'Góc tỉ lệ, biết tổng hoặc hiệu',ids:['k8nc-10-ratio','tln-c3-ratio','tln-c3-angles'],
     nhan:'Cho các góc tỉ lệ với các số, hoặc cho tổng, hiệu, góc này gấp mấy lần góc kia.',
     cach:['Góc tỉ lệ: cộng số phần, lấy 360° chia ra một phần.','Biết tổng và hiệu: góc lớn = (tổng + hiệu) : 2.','Góc này gấp $k$ lần góc kia: tổng ứng với $k + 1$ phần.'],
     vd:{de:'Tứ giác có bốn góc tỉ lệ với 2; 3; 3; 4. Tính góc lớn nhất.',giai:['Tổng số phần: 2 + 3 + 3 + 4 = 12.','Một phần: 360° : 12 = 30°.','Góc lớn nhất: 4 · 30° = 120°.']},
     sai:'Lấy 360° chia cho 4 rồi nhân với số phần.'},
    {t:'Hai tia phân giác',ids:['k8n2-10-bis','t8n2-10-bis'],
     nhan:'Hai tia phân giác của hai góc kề nhau cắt nhau, hỏi góc tạo thành.',
     cach:['Tính tổng hai góc có tia phân giác từ tổng 360°.','Chia đôi tổng đó.','Lấy 180° trừ đi.'],
     vd:{de:'Tứ giác $ABCD$ có ∠A = 110°, ∠B = 90°. Phân giác của ∠C và ∠D cắt nhau tại $I$. Tính ∠CID.',giai:['∠C + ∠D = 360° − 110° − 90° = 160°.','∠ICD + ∠IDC = 160° : 2 = 80°.','∠CID = 180° − 80° = 100°.']},
     sai:'Quên chia đôi tổng ∠C + ∠D.'},
  ],
  giai:{
    'c3-sumangle':['*'],'tln-c3-sum':['*'],'m8m-10-ext':['*'],'t8m-10-kite':['*'],'m8m-10-concept':['*'],'k8nc-10-ratio':['*'],'tln-c3-ratio':['*'],
    'tln-c3-angles':[['hình bình hành',['Hình bình hành có $AD ∥ BC$, hai góc trong cùng phía bù nhau.','*']],['',['*']]],'k8n2-10-bis':['*'],'t8n2-10-bis':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
