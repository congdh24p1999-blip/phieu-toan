/* Bài học: Toán 8, Bài 11. Hình thang cân. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const HT={A:[1.2,2.2],B:[3.2,2.2],C:[4.4,0],D:[0,0]};
module.exports=bai({
  mon:'toan',lop:8,bai:11,ch:3,
  moTa:'Hình thang, hình thang cân: tính chất về góc, cạnh bên, đường chéo và dấu hiệu nhận biết; cách tính góc, độ dài; có câu tự luyện.',
  mucTieu:['Nhận ra hình thang, hình thang cân.','Dùng được tính chất: góc kề đáy, cạnh bên, đường chéo.','Biết hai cách chứng minh một hình thang là hình thang cân.'],
  lyThuyet:[
    {t:'Hình thang, hình thang cân',
     h:`<p><b>Hình thang</b> là tứ giác có hai cạnh đối song song. Hai cạnh song song gọi là hai đáy, hai cạnh kia là hai cạnh bên.</p>
        <p><b>Hình thang cân</b> là hình thang có hai góc kề một đáy bằng nhau.</p>${phang('Hình thang cân ABCD đáy AB, CD',HT,{noi:['BC','DA'],dam:['AB','CD'],goc:[['ADC','',24],['BCD','',24]],w:250})}
        <p>Hình thang $ABCD$ có $AB ∥ CD$ thì hai góc kề một cạnh bên bù nhau: ∠A + ∠D = 180°, ∠B + ∠C = 180°.</p>`,
     saiHay:'Lấy ∠A = ∠C trong hình thang cân. ∠A và ∠C là hai góc đối, chúng bù nhau.',
     hoi:{q:'Hình thang cân $ABCD$ ($AB ∥ CD$) có ∠D = 50°. Số đo ∠A là',o:['50°','130°','140°','40°'],d:1,g:'∠A và ∠D kề cạnh bên $AD$ nên bù nhau: 180° − 50° = 130°.'}},
    {t:'Tính chất của hình thang cân',
     h:`<ul><li>Hai cạnh bên bằng nhau: $AD = BC$.</li><li>Hai đường chéo bằng nhau: $AC = BD$.</li></ul>${phang('Hình thang cân ABCD có hai đường chéo bằng nhau cắt nhau tại O',{...HT,O:[2.2,1.512]},{noi:['AB','BC','CD','DA'],dam:['AC','BD'],w:250,lech:{O:[0,-13]}})}
        <p>Gọi $O$ là giao điểm hai đường chéo thì $OA = OB$, $OC = OD$, vì tam giác $OAB$ và tam giác $OCD$ cân tại $O$.</p>`,
     saiHay:'Cho rằng $O$ là trung điểm của mỗi đường chéo. Điều này chỉ đúng với hình bình hành.',
     hoi:{q:'Hình thang cân $ABCD$ ($AB ∥ CD$) có $AC = 8$ cm, $BC = 5$ cm. Khẳng định nào đúng?',o:['$BD = 5$ cm','$AD = 8$ cm','$AB = CD$','$AD = 5$ cm'],d:3,g:'Hai cạnh bên bằng nhau: $AD = BC = 5$ cm. Hai đường chéo bằng nhau: $BD = AC = 8$ cm.'}},
    {t:'Dấu hiệu nhận biết',
     h:`<p>Một <b>hình thang</b> là hình thang cân nếu có một trong hai điều sau:</p>
        <ul><li>hai góc kề một đáy bằng nhau;</li><li>hai đường chéo bằng nhau.</li></ul>
        <p>Khi chứng minh, luôn nêu trước vì sao tứ giác đó là hình thang (có hai cạnh song song), rồi mới dùng một trong hai dấu hiệu.</p>`,
     saiHay:'Kết luận “hình thang có hai cạnh bên bằng nhau là hình thang cân”. Hình bình hành cũng là hình thang có hai cạnh bên bằng nhau, nhưng nói chung không cân.',
     hoi:{q:'Hình nào chắc chắn là hình thang cân?',o:['Hình thang có hai cạnh bên bằng nhau','Tứ giác có hai đường chéo bằng nhau','Hình thang có hai đường chéo bằng nhau','Hình thang có một góc vuông'],d:2,g:'Đây là dấu hiệu nhận biết. Tứ giác có hai đường chéo bằng nhau chưa chắc đã là hình thang.'}},
  ],
  nhoNhanh:[['Kề một đáy','Hai góc bằng nhau'],['Kề một cạnh bên','Hai góc bù nhau'],['Cạnh bên','Bằng nhau'],['Đường chéo','Bằng nhau, không cắt nhau tại trung điểm'],['Chứng minh','Hình thang + hai góc kề đáy (hoặc hai đường chéo) bằng nhau']],
  dang:[
    {t:'Tính góc',ids:['c3-trap','m8m-11-angle','tln-c3-trap','t8m-11-ang','t8r-11-ratio','t8m-11-bis','ds-trap'],
     nhan:'Cho một góc, hoặc tổng, hiệu, tỉ số hai góc của hình thang cân.',
     cach:['Hai góc kề cạnh bên: tổng 180°.','Hai góc kề một đáy: bằng nhau.','Có tia phân giác hoặc cạnh bằng nhau: dùng góc so le trong và tam giác cân.'],
     vd:{de:'Hình thang cân $ABCD$ ($AB ∥ CD$) có ∠A = 3∠D. Tính các góc.',giai:['∠A + ∠D = 180° nên 4∠D = 180°, ∠D = 45°.','∠A = 3 · 45° = 135°.','Hình thang cân nên ∠C = ∠D = 45°, ∠B = ∠A = 135°.']},
     sai:'Nhầm góc kề đáy với góc kề cạnh bên.'},
    {t:'Tính độ dài, nhận biết',ids:['m8m-11-side','m8r-11-diag','m8m-11-sign','ds8m-11-props'],
     nhan:'Cho chu vi, độ dài đáy, các đoạn trên đường chéo, hoặc hỏi khẳng định đúng.',
     cach:['Cạnh bên = (chu vi − hai đáy) : 2.','Đường chéo này bằng đường chéo kia: $BD = AC = OA + OC$.','Nhớ $OA = OB$, không phải $OA = OC$.'],
     vd:{de:'Hình thang cân có hai đáy 4 cm, 10 cm, chu vi 24 cm. Tính cạnh bên.',giai:['Tổng hai cạnh bên: 24 − 4 − 10 = 10 (cm).','Hai cạnh bên bằng nhau nên mỗi cạnh dài 5 cm.']},
     sai:'Quên chia đôi tổng hai cạnh bên.'},
    {t:'Chứng minh hình thang cân (em tự làm, máy không chấm)',ids:['m8m-11-sign'],
     nhan:'Yêu cầu “chứng minh tứ giác … là hình thang cân”.',
     cach:['Bước 1: chỉ ra hai cạnh song song (góc đồng vị, so le trong bằng nhau).','Bước 2: chỉ ra hai góc kề một đáy bằng nhau, hoặc hai đường chéo bằng nhau.','Kết luận, ghi rõ dấu hiệu đã dùng.'],
     vd:{de:'Tam giác $ABC$ cân tại $A$. Lấy $D$ trên $AB$, $E$ trên $AC$ sao cho $AD = AE$. Chứng minh $BDEC$ là hình thang cân.',hinh:phang('Tam giác ABC cân tại A, D trên AB, E trên AC',{A:[2,3.2],B:[0,0],C:[4,0],D:[1.2,1.92],E:[2.8,1.92]},{noi:['AB','AC','BC'],dam:['DE'],w:220,lech:{D:[-15,-2],E:[15,-2]}}),
         giai:['Tam giác $ADE$ cân tại $A$ nên ∠ADE = (180° − ∠A) : 2.','Tam giác $ABC$ cân tại $A$ nên ∠ABC = (180° − ∠A) : 2.','Suy ra ∠ADE = ∠ABC, hai góc ở vị trí đồng vị nên $DE ∥ BC$: $BDEC$ là hình thang.','∠DBC = ∠ECB (tam giác $ABC$ cân) nên hình thang $BDEC$ là hình thang cân.']},
     sai:'Dùng hai cạnh bên bằng nhau $BD = CE$ để kết luận hình thang cân.'},
  ],
  giai:{
    'c3-trap':['*'],'m8m-11-angle':['*'],'tln-c3-trap':['*'],'t8m-11-ang':['*'],'t8r-11-ratio':['*'],'t8m-11-bis':['*'],'m8m-11-side':['*'],'m8r-11-diag':['*'],'m8m-11-sign':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
