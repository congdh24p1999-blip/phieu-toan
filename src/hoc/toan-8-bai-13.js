/* Bài học: Toán 8, Bài 13. Hình chữ nhật. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const CN={A:[0,2.3],B:[3.8,2.3],C:[3.8,0],D:[0,0]},O={O:[1.9,1.15]};
module.exports=bai({
  mon:'toan',lop:8,bai:13,ch:3,
  moTa:'Hình chữ nhật: hai đường chéo bằng nhau, dấu hiệu nhận biết, đường trung tuyến của tam giác vuông; cách tính độ dài, tính góc; có câu tự luyện.',
  mucTieu:['Nhớ tính chất hai đường chéo của hình chữ nhật.','Dùng được đường trung tuyến ứng với cạnh huyền.','Biết cách chứng minh một tứ giác là hình chữ nhật.'],
  lyThuyet:[
    {t:'Định nghĩa và tính chất',
     h:`<p><b>Hình chữ nhật</b> là tứ giác có bốn góc vuông. Hình chữ nhật cũng là hình bình hành và là hình thang cân, nên có đủ tính chất của cả hai hình đó.</p>${phang('Hình chữ nhật ABCD, hai đường chéo cắt nhau tại O',{...CN,...O},{noi:['AB','BC','CD','DA'],dam:['AC','BD'],vuong:['DAB','BCD'],w:250,lech:{O:[0,-14]}})}
        <p>Hai đường chéo <b>bằng nhau</b> và cắt nhau tại <b>trung điểm của mỗi đường</b>: $OA = OB = OC = OD$.</p>`,
     saiHay:'Cho rằng hai đường chéo của hình chữ nhật vuông góc. Điều đó chỉ đúng khi nó là hình vuông.',
     hoi:{q:'Hình chữ nhật $ABCD$ có $AC = 10$ cm, $O$ là giao điểm hai đường chéo. $OB$ bằng',o:['10 cm','20 cm','5 cm','2,5 cm'],d:2,g:'$BD = AC = 10$ cm, $O$ là trung điểm của $BD$ nên $OB = 5$ cm.'}},
    {t:'Đường trung tuyến của tam giác vuông',
     h:`<p>Trong tam giác vuông, <b>đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền</b>.</p>${phang('Tam giác ABC vuông tại A, trung tuyến AM; điểm D để ABDC là hình chữ nhật',{A:[0,0],B:[0,2.3],C:[3.6,0],M:[1.8,1.15],D:[3.6,2.3]},{noi:['AB','AC','BC'],dam:['AM'],mo:['MD','BD','CD'],vuong:['BAC'],w:240,lech:{M:[2,-15]}})}
        <p>Lí do: vẽ thêm $D$ để $ABDC$ là hình chữ nhật thì $AD = BC$, mà $AM = AD : 2$ nên $AM = BC : 2$.</p>
        <p>Ngược lại, tam giác có đường trung tuyến bằng nửa cạnh tương ứng thì vuông ở đỉnh đó.</p>`,
     saiHay:'Dùng tính chất này cho đường trung tuyến kẻ từ đỉnh góc nhọn.',
     hoi:{q:'Tam giác $ABC$ vuông tại $A$, trung tuyến $AM = 4$ cm. $BC$ bằng',o:['2 cm','4 cm','6 cm','8 cm'],d:3,g:'$BC = 2*AM = 8$ cm.'}},
    {t:'Dấu hiệu nhận biết',
     h:`<ul><li><b>Tứ giác</b> có ba góc vuông.</li><li><b>Hình bình hành</b> có một góc vuông.</li><li><b>Hình bình hành</b> có hai đường chéo bằng nhau.</li></ul>
        <p>Cách hay dùng: chứng minh tứ giác là hình bình hành trước, rồi thêm một góc vuông hoặc hai đường chéo bằng nhau.</p>`,
     saiHay:'Viết “tứ giác có hai đường chéo bằng nhau là hình chữ nhật”. Phải là <b>hình bình hành</b> có hai đường chéo bằng nhau.',
     hoi:{q:'Hình bình hành cần thêm điều gì để là hình chữ nhật?',o:['Hai cạnh kề bằng nhau','Một góc vuông','Hai đường chéo vuông góc','Các góc đối bằng nhau'],d:1,g:'Có một góc vuông thì ba góc còn lại cũng vuông.'}},
  ],
  nhoNhanh:[['Đường chéo','Bằng nhau, cắt nhau tại trung điểm'],['$OA, OB, OC, OD$','Đều bằng nửa đường chéo'],['Tam giác vuông','Trung tuyến = nửa cạnh huyền'],['Chứng minh','Hình bình hành + góc vuông, hoặc + hai đường chéo bằng nhau']],
  dang:[
    {t:'Tính độ dài',ids:['c3-prop','m8l-13-med','tln-c3-median','t8l-13-diag','tln-c3-perim','ds-rect','ds8l-13-prop','ds8r-13-rect'],
     nhan:'Cho đường chéo, nửa đường chéo, trung tuyến của tam giác vuông, chu vi.',
     cach:['Đường chéo: $AC = BD = 2*OA$.','Tam giác vuông: trung tuyến = cạnh huyền : 2.','Chu vi và hiệu hai cạnh: tìm hai cạnh bằng tổng và hiệu.'],
     vd:{de:'Tam giác $ABC$ vuông tại $A$, $M$ là trung điểm $BC$, $AM = 6,5$ cm, $AB = 5$ cm. Tính chu vi tam giác $ABM$.',giai:['$AM = BC : 2$ và $BM = BC : 2$ nên $BM = AM = 6,5$ cm.','Chu vi: $5 + 6,5 + 6,5 = 18$ (cm).']},
     sai:'Lấy $OB$ bằng cả đường chéo.'},
    {t:'Tính góc',ids:['k8n2-13-diag','t8l-13-ang'],
     nhan:'Cho góc giữa hai đường chéo, hoặc góc giữa đường chéo và cạnh.',
     cach:['$OA = OB = OC = OD$ nên các tam giác $OAB$, $OBC$… đều cân tại $O$.','Tính góc ở đỉnh hoặc góc ở đáy của tam giác cân.','Hai góc kề nhau tại $O$ bù nhau.'],
     vd:{de:'Hình chữ nhật $ABCD$ có ∠OAB = 35°. Tính ∠AOB và ∠OAD.',hinh:phang('Hình chữ nhật ABCD có góc OAB bằng 35 độ',{A:[0,2.52],B:[3.6,2.52],C:[3.6,0],D:[0,0],O:[1.8,1.26]},{noi:['AB','BC','CD','DA'],dam:['AC','BD'],goc:[['OAB','35°',26]],w:240,lech:{O:[0,16]}}),
         giai:['Tam giác $OAB$ cân tại $O$ nên ∠OBA = 35°.','∠AOB = 180° − 2 · 35° = 110°.','∠OAD = 90° − 35° = 55°.']},
     sai:'Coi ∠AOB = 90°.'},
    {t:'Nhận biết và chứng minh (phần chứng minh em tự làm)',ids:['m8l-13-sign'],
     nhan:'Hỏi khẳng định đúng, hoặc yêu cầu chứng minh hình chữ nhật.',
     cach:['Chọn dấu hiệu theo dữ kiện: có nhiều góc vuông thì đếm đủ ba góc.','Có trung điểm thì chứng minh hình bình hành trước.','Máy chỉ chấm câu nhận biết, bài chứng minh em so với lời giải mẫu.'],
     vd:{de:'Tam giác $ABC$ vuông tại $A$, $M$ thuộc $BC$. Kẻ $MD ⊥ AB$, $ME ⊥ AC$. Chứng minh $AM = DE$.',hinh:phang('Tam giác ABC vuông tại A, M trên BC, MD vuông góc AB, ME vuông góc AC',{A:[0,0],B:[0,2.6],C:[3.9,0],M:[1.5,1.6],D:[0,1.6],E:[1.5,0]},{noi:['AB','AC','BC','MD','ME'],dam:['AM','DE'],vuong:['BAC','ADM','AEM'],w:240,lech:{M:[8,-13],D:[-14,0],E:[0,15]}}),
         giai:['Tứ giác $ADME$ có ∠A = ∠D = ∠E = 90° nên là hình chữ nhật (ba góc vuông).','Hai đường chéo của hình chữ nhật bằng nhau, vậy $AM = DE$.']},
     sai:'Mới có hai góc vuông đã kết luận hình chữ nhật.'},
  ],
  giai:{
    'c3-prop':['*'],'m8l-13-med':['*'],'tln-c3-median':['*'],'t8l-13-diag':['*'],'tln-c3-perim':['*'],'k8n2-13-diag':['*'],'t8l-13-ang':['*'],
    'm8l-13-sign':['Hình chữ nhật: tứ giác có ba góc vuông; hình bình hành có một góc vuông; hình bình hành có hai đường chéo bằng nhau.','Hai cạnh kề bằng nhau hay hai đường chéo vuông góc là dấu hiệu của hình thoi, không phải hình chữ nhật.'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
