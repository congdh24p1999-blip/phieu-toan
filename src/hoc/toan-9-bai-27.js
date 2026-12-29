/* Bài học: Toán 9, Bài 27. Góc nội tiếp. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,O,f}=require('./ki-hieu.js'),{phang,vong}=require('./hinh.js');
const g=s=>`∠${i(s)}`,A=i('A'),B=i('B'),C=i('C'),D=i('D'),AB=i('AB');
module.exports={
  mon:'toan',lop:9,bai:27,ch:9,sim:'goc',
  moTa:'Góc nội tiếp bằng nửa số đo cung bị chắn, các hệ quả, tính góc và chứng minh hai tam giác đồng dạng, có mô phỏng kéo điểm trên đường tròn.',
  mucTieu:['Nhận ra góc nội tiếp và cung bị chắn.','Tính góc nội tiếp từ số đo cung hoặc góc ở tâm và ngược lại.','Dùng góc nội tiếp chắn nửa đường tròn, hai góc cùng chắn một cung để tính và chứng minh.'],
  lyThuyet:[
    {t:'Góc nội tiếp là gì',
     h:`<p><b>Góc nội tiếp</b> có đỉnh nằm trên đường tròn, hai cạnh chứa hai dây của đường tròn đó. Phần đường tròn nằm bên trong góc là <b>cung bị chắn</b>.</p>${phang('Góc nội tiếp ACB chắn cung AB',vong({A:215,B:325,C:105}),{tron:[['O',1]],cung:[['O',1,215,325]],dam:['CA','CB'],goc:[['ACB','']],w:230})}
        <p>Trên hình, ${g('ACB')} là góc nội tiếp chắn cung ${AB} (cung tô đỏ, không chứa ${C}).</p>`,
     hoi:{q:`Góc có đỉnh trùng với tâm ${O} của đường tròn là`,o:['góc nội tiếp','góc ở tâm','cung bị chắn','dây cung'],d:1,g:'Góc nội tiếp có đỉnh nằm trên đường tròn, góc ở tâm có đỉnh là tâm.'}},
    {t:'Số đo góc nội tiếp',
     h:`<p>Góc nội tiếp bằng <b>nửa số đo cung bị chắn</b>. Cung nhỏ ${AB} có số đo bằng góc ở tâm ${g('AOB')}, nên khi góc nội tiếp chắn cung nhỏ thì nó bằng nửa góc ở tâm.</p>${phang('Góc nội tiếp 50 độ và góc ở tâm 100 độ cùng chắn cung AB',vong({A:220,B:320,C:100}),{tron:[['O',1]],cung:[['O',1,220,320]],dam:['CA','CB'],noi:['OA','OB'],goc:[['ACB','50°'],['AOB','100°',14]],w:240})}`,
     saiHay:`Nếu ${C} nằm trên cung nhỏ ${AB} thì góc ${i('ACB')} chắn cung <b>lớn</b>. Khi đó ${g('ACB')} = (360° − ${g('AOB')}) : 2, là góc tù, không phải nửa góc ở tâm.`,
     hoi:{q:`Cung nhỏ ${AB} có số đo 84°, ${C} thuộc cung lớn ${AB}. Số đo góc ${i('ACB')} là`,o:['84°','42°','168°','138°'],d:1,g:`Góc nội tiếp chắn cung nhỏ ${AB}: 84° : 2 = 42°.`}},
    {t:'Ba hệ quả hay dùng',
     h:`<ul><li>Hai góc nội tiếp <b>cùng chắn một cung</b> thì bằng nhau.</li><li>Hai góc nội tiếp chắn hai cung bằng nhau thì bằng nhau, và ngược lại.</li><li>Góc nội tiếp <b>chắn nửa đường tròn</b> là góc vuông.</li></ul>${phang('Góc ACB và góc ADB cùng chắn cung AB; AB là đường kính nên hai góc bằng 90 độ',vong({A:180,B:0,C:120,D:55}),{tron:[['O',1]],dam:['CA','CB'],noi:['AB','DA','DB'],vuong:['ACB','ADB'],w:250,lech:{O:[0,14]}})}
        <p>Trên hình, ${AB} là đường kính nên ${g('ACB')} = ${g('ADB')} = 90°. Gặp đường kính là nghĩ ngay tới góc vuông.</p>`,
     hoi:{q:`${AB} là đường kính, ${C} thuộc đường tròn, ${g('BAC')} = 35°. Số đo góc ${i('ABC')} là`,o:['35°','70°','55°','90°'],d:2,g:`${g('ACB')} = 90° nên ${g('ABC')} = 90° − 35° = 55°.`}},
    {t:'Hai dây cắt nhau: tìm hai tam giác đồng dạng',
     h:`<p>Hai dây ${AB} và ${i('CD')} cắt nhau tại ${i('X')} trong đường tròn. Nối ${i('AC')} và ${i('BD')}.</p>${phang('Hai dây AB và CD cắt nhau tại X',{...vong({A:200,B:35,C:150,D:285}),X:(()=>{const p=q=>[Math.cos(q*Math.PI/180),Math.sin(q*Math.PI/180)],[a,b,c,d]=[200,35,150,285].map(p),t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/((b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]));return[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]})()},{tron:[['O',1]],noi:['AB','CD'],dam:['AC','BD'],goc:[['CAX','',18],['XDB','',18]],an:['O'],lech:{X:[4,-14]},w:240})}
        <p>${g('CAB')} = ${g('CDB')} (cùng chắn cung ${i('BC')}), hai góc tại ${i('X')} đối đỉnh. Vậy △${i('AXC')} ∽ △${i('DXB')}, suy ra ${i('XA')} · ${i('XB')} = ${i('XC')} · ${i('XD')}.</p>`,
     saiHay:'Viết sai thứ tự đỉnh của hai tam giác đồng dạng nên tỉ số cạnh bị sai. Hai góc bằng nhau phải đứng ở vị trí tương ứng.',
     hoi:{q:`${i('XA')} = 6, ${i('XB')} = 4, ${i('XC')} = 3. Độ dài ${i('XD')} là`,o:['7','2','4,5','8'],d:3,g:`${i('XD')} = 6 · 4 : 3 = 8.`}},
  ],
  nhoNhanh:[['Góc nội tiếp','Nửa số đo cung bị chắn'],['Cùng chắn cung nhỏ','Góc nội tiếp = nửa góc ở tâm'],['Cùng chắn một cung','Hai góc nội tiếp bằng nhau'],['Có đường kính','Góc nội tiếp chắn nửa đường tròn bằng 90°'],['Hai dây cắt nhau',`${i('XA')} · ${i('XB')} = ${i('XC')} · ${i('XD')}`]],
  dang:[
    {t:'Tính góc nội tiếp, góc ở tâm, số đo cung',ids:['k9-27-ins','k9-27-semi','k9-27-center','t9-27-ang','ds9-27-ang'],
     nhan:`Đề cho góc ở tâm hoặc số đo cung và hỏi góc nội tiếp, hoặc cho ngược lại.`,
     cach:['Tìm đỉnh của góc nội tiếp, xem nó nằm trên cung nào.','Cung bị chắn là cung <b>không chứa</b> đỉnh đó.','Góc nội tiếp = số đo cung bị chắn : 2. Cung lớn = 360° − cung nhỏ.'],
     vd:{de:`Trên đường tròn (${O}) lấy hai điểm ${A}, ${B} sao cho ${g('AOB')} = 130°. ${C} thuộc cung lớn ${AB}, ${D} thuộc cung nhỏ ${AB}. Tính ${g('ACB')} và ${g('ADB')}.`,hinh:phang('Điểm C trên cung lớn, D trên cung nhỏ AB',vong({A:205,B:335,C:100,D:262}),{tron:[['O',1]],noi:['OA','OB','DA','DB'],dam:['CA','CB'],w:230}),
       giai:[`Cung nhỏ ${AB} có số đo bằng ${g('AOB')} = 130°.`,`${C} thuộc cung lớn nên ${g('ACB')} chắn cung nhỏ: ${g('ACB')} = 130° : 2 = 65°.`,`${D} thuộc cung nhỏ nên ${g('ADB')} chắn cung lớn, có số đo 360° − 130° = 230°.`,`${g('ADB')} = 230° : 2 = 115°. Để ý 65° + 115° = 180°.`]},
     sai:'Không xem đỉnh nằm ở cung nào, lúc nào cũng lấy nửa góc ở tâm.'},
    {t:'Có đường kính: dùng góc vuông',ids:['h9-27-dk'],
     nhan:'Đề có chữ “đường kính” và một điểm khác trên đường tròn.',
     cach:['Nối điểm đó với hai đầu đường kính, được góc 90°.','Dùng tam giác vuông: hai góc nhọn phụ nhau, hoặc định lí Pythagore.','Cần chuyển góc sang chỗ khác thì tìm hai góc cùng chắn một cung.'],
     vd:{de:`Cho đường tròn (${O}) đường kính ${AB}, ${C} thuộc đường tròn, ${g('ABC')} = 28°. ${D} thuộc cung ${AB} không chứa ${C}. Tính ${g('BDC')}.`,hinh:phang('Đường kính AB, C và D nằm hai phía',vong({A:180,B:0,C:124,D:250}),{tron:[['O',1]],noi:['AB','DB','DC'],dam:['CA','CB'],vuong:['ACB'],goc:[['CBA','28°',34]],w:250,lech:{O:[4,14]}}),
       giai:[`${AB} là đường kính nên ${g('ACB')} = 90°.`,`Tam giác ${i('ABC')} vuông tại ${C}: ${g('BAC')} = 90° − 28° = 62°.`,`${g('BDC')} và ${g('BAC')} cùng chắn cung ${i('BC')} nên ${g('BDC')} = 62°.`]},
     sai:`Cho rằng ${g('BDC')} = 90° vì thấy đường kính. Góc này chắn cung ${i('BC')}, không chắn nửa đường tròn.`},
    {t:'Góc tạo bởi hai dây cắt nhau',ids:['h9-27-day'],
     nhan:'Hai dây cắt nhau trong đường tròn, cho số đo hai cung, hỏi góc tại giao điểm.',
     cach:['Nối thêm một dây để góc cần tính là góc ngoài của một tam giác.','Tính hai góc trong của tam giác đó: đều là góc nội tiếp.','Góc ngoài bằng tổng hai góc trong không kề với nó.'],
     vd:{de:`Hai dây ${AB}, ${i('CD')} cắt nhau tại ${i('X')} trong đường tròn. Cung nhỏ ${i('AC')} có số đo 50°, cung nhỏ ${i('BD')} có số đo 80°. Tính ${g('AXC')}.`,
       giai:[`Nối ${i('AD')}. ${g('ADC')} chắn cung ${i('AC')} nên ${g('ADC')} = 25°.`,`${g('DAB')} chắn cung ${i('BD')} nên ${g('DAB')} = 40°.`,`${g('AXC')} là góc ngoài của tam giác ${i('AXD')}: ${g('AXC')} = 25° + 40° = 65°.`]},
     sai:'Lấy nửa số đo của một cung. Đỉnh góc nằm trong đường tròn, không nằm trên đường tròn, nên đây không phải góc nội tiếp.'},
  ],
  giai:{
    'k9-27-ins':['Tìm cung bị chắn: cung không chứa đỉnh của góc. Góc nội tiếp bằng nửa số đo cung đó.','*'],
    'k9-27-semi':['*'],
    'k9-27-center':[['cung nhỏ AB \\(hình',['Đỉnh nằm trên cung nhỏ AB nên góc nội tiếp chắn cung lớn AB.','*']],['Số đo góc ở tâm',['Góc ở tâm gấp đôi góc nội tiếp cùng chắn cung nhỏ.','*']],['',['Đỉnh nằm trên cung lớn AB nên góc nội tiếp chắn cung nhỏ, bằng nửa góc ở tâm.','*']]],
    't9-27-ang':['Xem C nằm trên cung nào. Góc nội tiếp chắn cung không chứa C.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
