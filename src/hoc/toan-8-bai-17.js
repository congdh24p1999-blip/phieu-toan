/* Bài học: Toán 8, Bài 17. Tính chất đường phân giác của tam giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const TG={A:[1.125,1.984],B:[0,0],C:[4,0],D:[1.522,0]};
module.exports=bai({
  mon:'toan',lop:8,bai:17,ch:4,sim:'phangiac',
  moTa:'Đường phân giác của tam giác chia cạnh đối diện theo tỉ số hai cạnh kề; cách lập tỉ số, tính độ dài, tính chu vi; có mô phỏng và câu tự luyện.',
  mucTieu:['Viết đúng tỉ lệ thức của đường phân giác.','Tính được hai đoạn mà đường phân giác chia trên cạnh đối diện.','Kết hợp được với định lí Thalès đảo.'],
  lyThuyet:[
    {t:'Tính chất đường phân giác',
     h:`<p>Trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn <b>tỉ lệ với hai cạnh kề</b> hai đoạn ấy.</p>${phang('Tam giác ABC có đường phân giác AD',TG,{noi:['AB','AC','BC'],dam:['AD'],goc:[['BAD','',24],['DAC','',30]],w:250})}
        <p style="text-align:center;font-size:1.1em">$[DB|DC] = [AB|AC]$</p>
        <p>Cách nhớ: $DB$ kề với $AB$, $DC$ kề với $AC$. Cạnh nào dài hơn thì đoạn kề nó dài hơn.</p>`,
     saiHay:'Viết ngược $[DB|DC] = [AC|AB]$, hoặc cho rằng $D$ là trung điểm của $BC$.',
     hoi:{q:'$AD$ là phân giác, $AB = 6$, $AC = 9$, $DB = 2$. $DC$ bằng',o:['3','$[4|3]$','5','4'],d:0,g:'$[2|DC] = [6|9]$ nên $DC = 2*9 : 6 = 3$.'}},
    {t:'Tính hai đoạn khi biết cả cạnh',
     h:`<p>Biết $AB$, $AC$, $BC$: chia $BC$ thành $AB + AC$ phần bằng nhau, $DB$ chiếm $AB$ phần.</p>
        <p style="text-align:center">$DB = BC*[AB|AB + AC]$, $DC = BC*[AC|AB + AC]$</p>
        <p>Đây là tính chất dãy tỉ số bằng nhau: $[DB|AB] = [DC|AC] = [DB + DC|AB + AC]$.</p>`,
     saiHay:'Lấy $DB = BC*[AB|AC]$.',
     hoi:{q:'$AB = 4$, $AC = 6$, $BC = 5$, $AD$ là phân giác. $DB$ bằng',o:['2,5','3','2','$[10|3]$'],d:2,g:'$DB = 5*[4|10] = 2$.'}},
    {t:'Kết hợp với định lí Thalès đảo',
     h:`<p>Trung tuyến $AM$, phân giác của ∠AMB cắt $AB$ tại $D$, phân giác của ∠AMC cắt $AC$ tại $E$. Khi đó $[AD|DB] = [AM|MB]$ và $[AE|EC] = [AM|MC]$. Vì $MB = MC$ nên hai tỉ số bằng nhau, suy ra $DE ∥ BC$.</p>${phang('Tam giác ABC, trung tuyến AM, phân giác MD và ME',{A:[1.5,2.9],B:[0,0],C:[4,0],M:[2,0],D:[.893,1.727],E:[2.511,1.727]},{noi:['AB','AC','BC','AM'],dam:['MD','ME'],mo:['DE'],w:230,lech:{D:[-15,-2],E:[15,-2]}})}`,
     hoi:{q:'Trong hình trên, để suy ra $DE ∥ BC$ ta đã dùng',o:['đường trung bình','định lí Thalès đảo','tính chất tam giác cân','tính chất hình thang cân'],d:1,g:'Có $[AD|DB] = [AE|EC]$ thì $DE ∥ BC$ theo định lí Thalès đảo.'}},
  ],
  nhoNhanh:[['Tỉ lệ thức','$[DB|DC] = [AB|AC]$'],['Biết cả $BC$','$DB = BC*[AB|AB + AC]$'],['Biết hiệu $DC − DB$','Dùng dãy tỉ số bằng nhau'],['Kiểm tra','Cạnh dài hơn kề đoạn dài hơn']],
  dang:[
    {t:'Lập tỉ số, tính một độ dài',ids:['m8m-17-ratio','m8m-17-len','tln-c4-bis','t8m-17-side'],
     nhan:'Cho phân giác và ba trong bốn độ dài $AB$, $AC$, $DB$, $DC$.',
     cach:['Viết $[DB|DC] = [AB|AC]$.','Thay ba số đã biết, nhân chéo.'],
     vd:{de:'$AD$ là phân giác, $AB = 10$ cm, $DB = 4$ cm, $DC = 6$ cm. Tính $AC$.',giai:['$[AB|AC] = [DB|DC] = [4|6]$.','$AC = 10*6 : 4 = 15$ (cm).']},
     sai:'Đặt $DB$ tương ứng với $AC$.'},
    {t:'Biết cả cạnh hoặc hiệu hai đoạn',ids:['c4-bisector','k8n2-17-bis','t8m-17-diff','t8n2-17-diff','ds-bisect','ds8x-17-bis'],
     nhan:'Cho $BC$, hoặc cho hiệu $DC − DB$, cùng với $AB$, $AC$.',
     cach:['Viết $[DB|AB] = [DC|AC]$.','Dùng tính chất dãy tỉ số bằng nhau: cộng nếu biết $BC$, trừ nếu biết hiệu.','Tính từng đoạn, thử lại tổng.'],
     vd:{de:'$AB = 6$ cm, $AC = 8$ cm, $AD$ là phân giác, $DC − DB = 1$ cm. Tính $BC$.',giai:['$[DB|6] = [DC|8] = [DC − DB|8 − 6] = [1|2]$.','$DB = 3$ cm, $DC = 4$ cm.','$BC = 7$ cm.']},
     sai:'Chia đôi $BC$.'},
    {t:'Phân giác và đường song song',ids:['t8n2-17-de'],
     nhan:'Hai đường phân giác cùng kẻ từ một điểm trên cạnh, hỏi độ dài đoạn nối hai chân.',
     cach:['Viết tỉ số cho từng đường phân giác.','So sánh hai tỉ số để suy ra song song.','Dùng tỉ số $[DE|BC] = [AD|AB]$.'],
     vd:{de:'Tam giác $ABC$ có $BC = 8$ cm, trung tuyến $AM = 6$ cm. $MD$, $ME$ là phân giác của ∠AMB, ∠AMC. Tính $DE$.',giai:['$MB = MC = 4$ cm nên $[AD|DB] = [AE|EC] = [6|4] = [3|2]$, suy ra $DE ∥ BC$.','$[DE|BC] = [AD|AB] = [3|5]$.','$DE = 8*3 : 5 = 4,8$ (cm).']},
     sai:'Dùng $[DE|BC] = [AD|DB]$.'},
  ],
  giai:{
    'm8m-17-ratio':['*'],'m8m-17-len':['*'],'tln-c4-bis':['*'],'t8m-17-side':['*'],'c4-bisector':['*'],'k8n2-17-bis':['*'],'t8m-17-diff':['*'],'t8n2-17-diff':['*'],'t8n2-17-de':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
