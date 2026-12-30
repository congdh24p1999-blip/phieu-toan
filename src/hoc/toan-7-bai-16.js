/* Bài học: Toán 7, Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:16,ch:4,sim:'trungtruc',
  moTa:'Tam giác cân, tam giác đều, đường trung trực của đoạn thẳng và tính chất; tính góc, có mô phỏng và câu tự luyện chấm ngay.',
  mucTieu:['Nêu được tính chất hai góc ở đáy, cách nhận biết tam giác cân, tam giác đều.','Tính được các góc của tam giác cân.','Dùng được tính chất điểm nằm trên đường trung trực.'],
  lyThuyet:[
    {t:'Tam giác cân',
     h:`<p><b>Tam giác cân</b> là tam giác có hai cạnh bằng nhau. Tam giác $ABC$ cân tại $A$ thì $AB = AC$ là hai <b>cạnh bên</b>, $BC$ là <b>cạnh đáy</b>, $∠B$ và $∠C$ là hai <b>góc ở đáy</b>.</p>
        ${phang('Tam giác ABC cân tại A',{A:[1,2.2],B:[0,0],C:[2,0]},{noi:['BC'],dam:['AB','AC'],goc:[['ABC','',18],['ACB','',18]],w:170})}
        <ul><li>Trong tam giác cân, hai góc ở đáy <b>bằng nhau</b>.</li><li>Ngược lại, tam giác có <b>hai góc bằng nhau</b> thì cân tại đỉnh của góc còn lại.</li></ul>`,
     saiHay:'Cân tại $A$ mà cho $∠A = ∠B$. Hai góc bằng nhau là hai góc <b>không</b> ở đỉnh cân.',
     hoi:{q:'Tam giác $MNP$ cân tại $N$. Hai góc bằng nhau là',o:['$∠N$ và $∠M$','$∠M$ và $∠P$','$∠N$ và $∠P$','cả ba góc'],d:1,g:'Cân tại $N$ thì hai góc ở đáy là $∠M$, $∠P$.'}},
    {t:'Tính góc của tam giác cân, tam giác đều',
     h:`<p>Tam giác $ABC$ cân tại $A$:</p><ul><li>Biết góc ở đỉnh: $∠B = ∠C = [180° - ∠A|2]$.</li><li>Biết góc ở đáy: $∠A = 180° - 2∠B$.</li></ul>
        <p><b>Tam giác đều</b> có ba cạnh bằng nhau, ba góc bằng nhau và mỗi góc bằng 60°. Tam giác cân có một góc 60° là tam giác đều.</p>`,
     saiHay:'Tính góc ở đỉnh bằng $180° - ∠B$, quên rằng có <b>hai</b> góc ở đáy.',
     hoi:{q:'Tam giác cân có góc ở đỉnh bằng 40°. Mỗi góc ở đáy bằng',o:['40°','140°','70°','100°'],d:2,g:'$(180° - 40°) : 2 = 70°$.'}},
    {t:'Đường trung trực của đoạn thẳng',
     h:`<p><b>Đường trung trực</b> của đoạn thẳng là đường thẳng <b>vuông góc</b> với đoạn thẳng tại <b>trung điểm</b> của nó.</p>
        ${phang('Đường trung trực d của đoạn thẳng AB, điểm M thuộc d',{A:[-1.6,0],B:[1.6,0],H:[0,0],M:[0,1.6],d:[0,2.4],k:[0,-.8]},{noi:['AB'],dam:['dk'],mo:['MA','MB'],an:['k'],vuong:['MHB'],lech:{H:[-13,14],M:[15,-2],d:[13,4]},w:230})}
        <ul><li>Điểm nằm trên đường trung trực thì <b>cách đều hai mút</b>: $MA = MB$.</li><li>Điểm cách đều hai mút của đoạn thẳng thì nằm trên đường trung trực của đoạn thẳng đó.</li></ul>`,
     saiHay:'Chỉ đi qua trung điểm hoặc chỉ vuông góc là chưa đủ. Phải có cả hai.',
     hoi:{q:'$M$ nằm trên đường trung trực của $AB$, $MA = 7$ cm. Khi đó',o:['$MB = 3,5$ cm','$AB = 7$ cm','$AB = 14$ cm','$MB = 7$ cm'],d:3,g:'$MA = MB$. Không suy ra được độ dài $AB$.'}},
    {t:'Đường từ đỉnh cân xuống đáy',
     h:`<p>Tam giác $ABC$ cân tại $A$, $H$ là trung điểm của $BC$. Khi đó $ΔABH = ΔACH$ (c.c.c), nên:</p><ul><li>$AH ⊥ BC$;</li><li>$AH$ là tia phân giác của $∠A$;</li><li>$AH$ là đường trung trực của $BC$.</li></ul>
        <p>Trong tam giác cân, chỉ cần biết $AH$ có một tính chất trong số đó thì có cả các tính chất còn lại.</p>`,
     hoi:{q:'Tam giác $ABC$ cân tại $A$, $AH ⊥ BC$ tại $H$, $BC = 12$ cm. $BH$ bằng',o:['12 cm','4 cm','6 cm','24 cm'],d:2,g:'$H$ là trung điểm của $BC$ nên $BH = 6$ cm.'}},
  ],
  nhoNhanh:[['Cân tại $A$','$AB = AC$, $∠B = ∠C$'],['Góc ở đáy','(180° − góc ở đỉnh) : 2'],['Tam giác đều','Cân và có một góc 60°'],['Trung trực','Vuông góc tại trung điểm; mọi điểm cách đều hai mút']],
  dang:[
    {t:'Tính góc của tam giác cân',ids:['m7-4-isos','t7h-16-ang','t7-4-ang','t7-4-iso','ds7-iso'],
     nhan:'Biết một góc trong, một góc ngoài hoặc hiệu hai góc.',
     cach:['Xem góc đã cho là góc ở đỉnh hay góc ở đáy.','Áp dụng công thức tương ứng.','Có góc ngoài thì đổi về góc trong bằng 180° trừ đi, hoặc dùng tính chất góc ngoài.'],
     vd:{de:'Tam giác $ABC$ cân tại $A$, góc ngoài tại $B$ bằng 125°. Tính $∠A$.',giai:['$∠B = 180° - 125° = 55°$, nên $∠C = 55°$.','$∠A = 180° - 2*55° = 70°$.']},
     sai:'Đề chỉ nói “tam giác cân có một góc 50°” mà chỉ xét một trường hợp. 50° có thể là góc ở đỉnh hoặc ở đáy.'},
    {t:'Tính chất, dấu hiệu nhận biết',ids:['m7-4-equil','ds7-theory4'],
     nhan:'Hỏi khẳng định đúng, sai về tam giác cân, đều, vuông.',
     cach:['Đối chiếu từng câu với tính chất đã học.','Câu nghi ngờ thì thử một tam giác cụ thể.'],
     vd:{de:'“Tam giác có hai góc bằng 60° là tam giác đều” đúng hay sai?',giai:['Góc thứ ba bằng $180° - 60° - 60° = 60°$.','Ba góc bằng nhau nên tam giác đều. Khẳng định đúng.']},
     sai:'Cho rằng tam giác cân luôn có ba góc nhọn.'},
    {t:'Đường trung trực của đoạn thẳng',ids:['m7-4-trung','m7h-16-perp','ds7h-16-perp'],
     nhan:'Có điểm nằm trên đường trung trực, hỏi khoảng cách tới hai mút.',
     cach:['Điểm trên đường trung trực: hai khoảng cách bằng nhau.','Giao với đoạn thẳng là trung điểm: chia đôi độ dài.'],
     vd:{de:'$d$ là đường trung trực của $AB = 8$ cm, $M ∈ d$, $MA = 5$ cm. Tính chu vi tam giác $MAB$.',giai:['$MB = MA = 5$ cm.','Chu vi: $5 + 5 + 8 = 18$ (cm).']},
     sai:'Nhầm $MA$ với nửa $AB$.'},
    {t:'Kẻ đường từ đỉnh cân',ids:['t7h-15-iso','ds7h-15-iso','ds7nc-16-iso'],
     nhan:'Tam giác cân tại $A$, có $AH ⊥ BC$ hoặc $M$ là trung điểm của $BC$.',
     cach:['Chứng minh hai tam giác nhỏ bằng nhau.','Suy ra trung điểm, tia phân giác, vuông góc.','Tính nửa cạnh đáy hoặc nửa góc ở đỉnh.'],
     vd:{de:'Tam giác $ABC$ cân tại $A$, $∠BAC = 80°$, $M$ là trung điểm của $BC$. Tính $∠BAM$ và $∠AMB$.',giai:['$ΔABM = ΔACM$ (c.c.c).','$∠BAM = ∠CAM = 40°$.','$∠AMB = ∠AMC$, hai góc kề bù nên cùng bằng 90°.']},
     sai:'Dùng tính chất này khi tam giác không cân.'},
  ],
  giai:{'m7-4-isos':['*'],'t7h-16-ang':['*'],'t7-4-ang':['*'],'t7-4-iso':['*'],'m7-4-trung':['*'],'m7h-16-perp':['*','=>'],'t7h-15-iso':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
