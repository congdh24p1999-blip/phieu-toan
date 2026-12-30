/* Bài học: Toán 7, Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,dg}=require('./hinh.js');
const KB=phang('Hai góc kề bù xOz và zOy',{x:[-2.4,0],O:[0,0],y:[2.4,0],z:dg(60,2.2)},{noi:['xy'],dam:['Oz'],goc:[['yOz','1',22],['xOz','2',30]],lech:{O:[0,14]},w:250}),
  DD=phang('Hai đường thẳng cắt nhau tại O tạo thành hai cặp góc đối đỉnh',{x:[-2,-.95],a:[2,.95],y:[-2,.95],b:[2,-.95],O:[0,0]},{noi:['xa','yb'],goc:[['xOy','1',24],['aOb','3',24]],chu:[[0,.72,'2'],[0,-.72,'4']],lech:{O:[0,-17]},an:['x','a','y','b'],w:240}),
  PG=phang('Tia Oz là tia phân giác của góc xOy',{O:[0,0],x:dg(0,2.8),y:dg(70,2.6),z:dg(35,2.8)},{noi:['Ox','Oy'],dam:['Oz'],goc:[['xOz','35°',34],['zOy','35°',44]],w:220});
module.exports=bai({
  mon:'toan',lop:7,bai:8,ch:3,
  moTa:'Hai góc kề bù, hai góc đối đỉnh, tia phân giác của một góc; cách tính số đo góc và câu tự luyện có lời giải từng bước.',
  mucTieu:['Nhận ra hai góc kề bù, hai góc đối đỉnh trên hình.','Tính được góc nhờ tính chất kề bù, đối đỉnh.','Dùng tia phân giác để tính góc.'],
  lyThuyet:[
    {t:'Hai góc kề bù',
     h:`<p>Hai góc <b>kề bù</b> là hai góc có một cạnh chung, hai cạnh còn lại là <b>hai tia đối nhau</b>.</p>${KB}
        <p>Hai góc kề bù có <b>tổng số đo bằng 180°</b>. Trong hình, $∠xOz + ∠zOy = 180°$.</p>`,
     saiHay:'Thấy tổng 180° là gọi kề bù. Hai góc ở hai nơi khác nhau có tổng 180° chỉ là <b>bù nhau</b>, không kề nhau.',
     hoi:{q:'$∠xOz$ và $∠zOy$ kề bù, $∠xOz = 124°$. Số đo $∠zOy$ là',o:['124°','66°','56°','34°'],d:2,g:'$180° - 124° = 56°$.'}},
    {t:'Hai góc đối đỉnh',
     h:`<p>Hai góc <b>đối đỉnh</b> là hai góc mà mỗi cạnh của góc này là tia đối của một cạnh của góc kia. Hai đường thẳng cắt nhau tạo thành hai cặp góc đối đỉnh: góc 1 và góc 3, góc 2 và góc 4.</p>${DD}
        <p><b>Hai góc đối đỉnh thì bằng nhau.</b></p>`,
     saiHay:'Nói ngược lại: hai góc bằng nhau thì đối đỉnh. Hai góc 60° vẽ ở hai chỗ khác nhau không đối đỉnh.',
     hoi:{q:'Hai đường thẳng cắt nhau, một góc bằng 40°. Ba góc còn lại là',o:['40°; 140°; 140°','40°; 40°; 140°','140°; 140°; 140°','50°; 40°; 50°'],d:0,g:'Góc đối đỉnh bằng 40°, hai góc kề bù với nó bằng 140°.'}},
    {t:'Tia phân giác của một góc',
     h:`<p><b>Tia phân giác</b> của một góc là tia nằm giữa hai cạnh của góc và tạo với hai cạnh ấy <b>hai góc bằng nhau</b>.</p>${PG}
        <p>$Oz$ là tia phân giác của $∠xOy$ thì $∠xOz = ∠zOy = [∠xOy|2]$.</p>`,
     saiHay:'Chỉ cần $∠xOz = ∠zOy$ là đủ. Còn phải có tia $Oz$ <b>nằm giữa</b> hai tia $Ox$, $Oy$.',
     hoi:{q:'$Oz$ là tia phân giác của $∠xOy$, $∠xOz = 32°$. Số đo $∠xOy$ là',o:['16°','32°','148°','64°'],d:3,g:'$∠xOy = 2*32° = 64°$.'}},
  ],
  nhoNhanh:[['Kề bù','Chung một cạnh, hai cạnh kia đối nhau; tổng 180°'],['Đối đỉnh','Bằng nhau'],['Tia phân giác','Chia góc thành hai góc bằng nhau']],
  dang:[
    {t:'Tính góc kề bù, đối đỉnh',ids:['m7-3-kebu','m7-3-dd','m7h-8-cross','ds7-angle'],
     nhan:'Hai đường thẳng cắt nhau hoặc hai góc kề bù, biết một góc.',
     cach:['Vẽ hình, đánh dấu góc đã biết.','Góc cần tìm đối đỉnh với nó thì bằng nó.','Kề bù với nó thì lấy 180° trừ đi.'],
     vd:{de:'Hai đường thẳng $mn$ và $pq$ cắt nhau tại $O$, $∠mOp = 72°$. Tính $∠nOq$ và $∠mOq$.',hinh:phang('Hai đường thẳng mn và pq cắt nhau tại O',{m:[-2,-.9],n:[2,.9],p:[-1.2,1.5],q:[1.2,-1.5],O:[0,0]},{noi:['mn','pq'],goc:[['mOp','72°',20]],lech:{O:[3,18]},w:230}),
         giai:['$∠nOq$ đối đỉnh với $∠mOp$ nên $∠nOq = 72°$.','$∠mOq$ kề bù với $∠mOp$ nên $∠mOq = 180° - 72° = 108°$.']},
     sai:'Nhầm cặp kề bù thành đối đỉnh khi không vẽ hình.'},
    {t:'Tính góc nhờ tia phân giác',ids:['m7-3-pg','t7m-8-bis','m7m-8-adjbis'],
     nhan:'Có tia phân giác, biết cả góc hoặc nửa góc.',
     cach:['Biết cả góc thì chia 2, biết nửa góc thì nhân 2.','Góc bị chia chưa biết thì tính nó trước (thường nhờ kề bù).'],
     vd:{de:'$∠xOy$ và $∠yOz$ kề bù, $∠xOy = 50°$, $Ot$ là tia phân giác của $∠yOz$. Tính $∠yOt$.',giai:['$∠yOz = 180° - 50° = 130°$.','$∠yOt = 130° : 2 = 65°$.']},
     sai:'Chia đôi luôn góc 50° cho sẵn.'},
    {t:'Kết hợp kề bù và phân giác',ids:['t7-3-pg','t7h-8-bis','ds7h-8-ang','ds7n5-8-bis'],
     nhan:'Có hai góc kề bù và một hoặc hai tia phân giác, hỏi góc ghép.',
     cach:['Tính các góc nhỏ trước.','Góc cần tìm bằng tổng các góc ghép lại, hoặc bằng 180° trừ góc kề bù với nó.','Nhớ kết quả hay gặp: hai tia phân giác của hai góc kề bù <b>vuông góc</b> với nhau.'],
     vd:{de:'$∠xOy = 110°$ và $∠yOz$ kề bù với nó. $Om$, $On$ lần lượt là tia phân giác của hai góc. Tính $∠mOn$.',giai:['$∠mOy = 110° : 2 = 55°$.','$∠yOz = 180° - 110° = 70°$ nên $∠yOn = 35°$.','$∠mOn = 55° + 35° = 90°$.']},
     sai:'Lấy hiệu hai góc trong khi tia chung $Oy$ nằm giữa. Khi đó phải lấy tổng.'},
  ],
  giai:{'m7-3-kebu':['*'],'m7-3-dd':['*'],'m7h-8-cross':['*'],'m7-3-pg':['Tia phân giác chia góc thành hai góc bằng nhau.','*'],'t7m-8-bis':['Tia phân giác chia góc thành hai góc bằng nhau.','*'],'m7m-8-adjbis':['*'],'t7-3-pg':['*'],'t7h-8-bis':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
