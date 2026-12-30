/* Bài học: Toán 8, Bài 16. Đường trung bình của tam giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const TG={A:[1.5,2.8],B:[0,0],C:[4.2,0],M:[.75,1.4],N:[2.85,1.4]};
module.exports=bai({
  mon:'toan',lop:8,bai:16,ch:4,
  moTa:'Đường trung bình của tam giác: định nghĩa, tính chất, cách nhận ra và dùng để tính độ dài, chu vi; có câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra đường trung bình của tam giác.','Dùng tính chất: song song và bằng nửa cạnh thứ ba.','Tính độ dài, chu vi khi có nhiều trung điểm.'],
  lyThuyet:[
    {t:'Định nghĩa và tính chất',
     h:`<p><b>Đường trung bình</b> của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác. Mỗi tam giác có ba đường trung bình.</p>${phang('MN là đường trung bình của tam giác ABC',TG,{noi:['AB','AC','BC'],dam:['MN'],w:240,lech:{M:[-15,-2],N:[15,-2]}})}
        <p>Đường trung bình <b>song song với cạnh thứ ba và bằng nửa cạnh ấy</b>: $MN ∥ BC$, $MN = [1|2]BC$.</p>`,
     saiHay:'Nhầm đường trung bình với đường trung tuyến. Trung tuyến nối đỉnh với trung điểm cạnh đối.',
     hoi:{q:'$M$, $N$ là trung điểm của $AB$, $AC$ và $MN = 7$ cm. $BC$ bằng',o:['3,5 cm','7 cm','14 cm','21 cm'],d:2,g:'$BC = 2*MN = 14$ cm.'}},
    {t:'Đi qua trung điểm và song song',
     h:`<p>Đường thẳng đi qua <b>trung điểm một cạnh</b> và <b>song song với cạnh thứ hai</b> thì đi qua trung điểm của cạnh thứ ba.</p>
        <p>Đây là trường hợp riêng của định lí Thalès: $[AM|MB] = 1$ nên $[AN|NC] = 1$.</p>`,
     hoi:{q:'$M$ là trung điểm $AB$, $MN ∥ BC$ ($N$ thuộc $AC$), $AC = 10$ cm. $NC$ bằng',o:['10 cm','5 cm','20 cm','chưa đủ dữ kiện'],d:1,g:'$N$ là trung điểm của $AC$ nên $NC = 5$ cm.'}},
    {t:'Dùng cho tứ giác và hình thang',
     h:`<p><b>Hình thang</b> $ABCD$ ($AB ∥ CD$), $M$, $N$ là trung điểm hai cạnh bên. Kẻ đường chéo $BD$ cắt $MN$ tại $I$. Áp dụng đường trung bình cho tam giác $ABD$ và $BCD$: $MI = [AB|2]$, $IN = [CD|2]$.</p>${phang('Hình thang ABCD, đoạn MN nối trung điểm hai cạnh bên cắt BD tại I',{A:[1,2.4],B:[2.8,2.4],C:[4.6,0],D:[0,0],M:[.5,1.2],N:[3.7,1.2],I:[1.4,1.2]},{noi:['AB','BC','CD','DA'],mo:['BD'],dam:['MN'],w:250,lech:{I:[4,-14],M:[-15,0],N:[15,0]}})}
        <p>Vậy $MN = [AB + CD|2]$. Trong bài kiểm tra lớp 8, nên viết lại hai dòng chứng minh này trước khi dùng.</p>`,
     saiHay:'Lấy $MN$ bằng nửa đáy lớn.',
     hoi:{q:'Hình thang có hai đáy 6 cm và 10 cm. Đoạn nối trung điểm hai cạnh bên dài',o:['5 cm','16 cm','4 cm','8 cm'],d:3,g:'$(6 + 10) : 2 = 8$ (cm).'}},
  ],
  nhoNhanh:[['Đường trung bình','Nối trung điểm hai cạnh'],['Tính chất','Song song và bằng nửa cạnh thứ ba'],['Trung điểm + song song','Suy ra trung điểm'],['Tam giác nối ba trung điểm','Chu vi bằng nửa chu vi ban đầu']],
  dang:[
    {t:'Tính độ dài, chu vi',ids:['c4-midline','tln-c4-mid','t8p-16-par','m8p-16-perim','ds-midline'],
     nhan:'Có hai trung điểm của hai cạnh tam giác, hoặc một trung điểm kèm đường song song.',
     cach:['Chỉ ra đoạn thẳng là đường trung bình của tam giác nào.','Đoạn đó bằng nửa cạnh thứ ba.','Ba trung điểm: mỗi cạnh tam giác nhỏ bằng nửa cạnh tam giác lớn.'],
     vd:{de:'Tam giác $ABC$ có $AB = 8$, $BC = 12$, $CA = 10$ (cm). $M$, $N$ là trung điểm $AB$, $AC$. Tính chu vi hình thang $BMNC$.',giai:['$MN = BC : 2 = 6$ (cm).','$MB = 4$ cm, $NC = 5$ cm.','Chu vi: $4 + 6 + 5 + 12 = 27$ (cm).']},
     sai:'Nhân đôi khi phải chia đôi và ngược lại.'},
    {t:'Tứ giác, hình thang có nhiều trung điểm',ids:['m8p-16-quad','t8n2-16-two','k8n2-16-mid','ds8n2-16-trap'],
     nhan:'Có trung điểm các cạnh của tứ giác hoặc của hình thang.',
     cach:['Kẻ đường chéo để chia thành các tam giác.','Trong mỗi tam giác, tìm đường trung bình.','Cộng các đoạn lại.'],
     vd:{de:'Tứ giác $ABCD$ có $AC = 8$ cm, $BD = 6$ cm. $M$, $N$, $P$, $Q$ là trung điểm $AB$, $BC$, $CD$, $DA$. Tứ giác $MNPQ$ là hình gì, chu vi bằng bao nhiêu?',hinh:phang('Tứ giác ABCD và tứ giác MNPQ nối trung điểm các cạnh',{A:[.8,2.8],B:[3.6,3],C:[4.6,0],D:[0,.2],M:[2.2,2.9],N:[4.1,1.5],P:[2.3,.1],Q:[.4,1.5]},{noi:['AB','BC','CD','DA'],mo:['AC','BD'],dam:['MN','NP','PQ','QM'],w:250}),
         giai:['Tam giác $ABC$: $MN ∥ AC$, $MN = 4$ cm. Tam giác $ADC$: $PQ ∥ AC$, $PQ = 4$ cm.','$MN$ và $PQ$ song song, bằng nhau nên $MNPQ$ là hình bình hành.','Tương tự $NP = BD : 2 = 3$ cm. Chu vi: $2(4 + 3) = 14$ (cm).']},
     sai:'Áp dụng tính chất đường trung bình của tam giác thẳng cho tứ giác.'},
  ],
  giai:{
    'c4-midline':['*'],'tln-c4-mid':['*'],'t8p-16-par':['*'],'m8p-16-perim':['*'],'m8p-16-quad':['*'],'t8n2-16-two':['*'],
    'k8n2-16-mid':['Kẻ đường chéo, dùng đường trung bình của hai tam giác thì được $MN = [AB + CD|2]$.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
