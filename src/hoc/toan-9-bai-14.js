/* Bài học: Toán 9, Bài 14. Cung và dây của một đường tròn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,am,can,f,mu,O}=require('./ki-hieu.js'),{phang,vong,dg}=require('./hinh.js');
const g=s=>'∠'+i(s),sd='sđ&nbsp;',A=i('A'),B=i('B'),C=i('C'),H=i('H'),AB=i('AB'),CD=i('CD'),OA=i('OA'),OB=i('OB'),OH=i('OH'),AH=i('AH'),R=i('R');
module.exports={
  mon:'toan',lop:9,bai:14,ch:5,
  moTa:'Dây và đường kính, góc ở tâm, số đo cung, khoảng cách từ tâm đến dây; mỗi dạng có cách giải, ví dụ và câu tự luyện.',
  mucTieu:['Biết đường kính là dây lớn nhất.','Tính số đo cung nhỏ, cung lớn, nửa đường tròn từ góc ở tâm.','Tính độ dài dây, khoảng cách từ tâm đến dây.'],
  lyThuyet:[
    {t:'Dây và đường kính',
     h:`<p>Đoạn thẳng nối hai điểm của đường tròn gọi là <b>dây</b> (dây cung). Dây đi qua tâm là đường kính.</p><p><b>Trong các dây của một đường tròn, đường kính là dây lớn nhất.</b> Lí do: với dây ${AB} không qua tâm, tam giác ${i('OAB')} cho ${AB} < ${OA} + ${OB} = 2${R}.</p>`,
     hoi:{q:`Đường tròn bán kính 5 cm <b>không thể</b> có dây dài`,o:['3 cm','8 cm','10 cm','11 cm'],d:3,g:'Mọi dây đều không dài quá đường kính 10 cm.'}},
    {t:'Góc ở tâm và cung',
     h:`<p>Góc có đỉnh trùng với tâm đường tròn là <b>góc ở tâm</b>. Hai điểm ${A}, ${B} chia đường tròn thành hai cung. Cung nằm bên trong góc ${i('AOB')} là cung nhỏ, cung còn lại là cung lớn.</p>${phang('Góc ở tâm AOB và cung nhỏ AB',vong({A:200,B:310,M:255,N:75}),{tron:[['O',1]],cung:[['O',1,200,310]],noi:['OA','OB'],goc:[['AOB','110°',26]],w:230,lech:{O:[0,-13]}})}
        <p>Khi cần phân biệt, thêm một điểm ở giữa: cung ${i('AMB')} là cung nhỏ, cung ${i('ANB')} là cung lớn. ${A}, ${B} là hai đầu một đường kính thì mỗi cung là nửa đường tròn.</p>`,
     hoi:{q:'Góc nào là góc ở tâm?',o:['Góc có đỉnh nằm trên đường tròn','Góc có đỉnh nằm trong đường tròn','Góc có đỉnh trùng với tâm','Góc có hai cạnh là hai dây'],d:2,g:'Tên gọi đã nói vị trí của đỉnh. Góc có đỉnh trên đường tròn sẽ học ở Bài 27.'}},
    {t:'Số đo cung',
     h:`<ul><li>Cung nhỏ: bằng số đo góc ở tâm chắn cung đó.</li><li>Cung lớn: bằng 360° trừ số đo cung nhỏ có chung hai đầu.</li><li>Nửa đường tròn: 180°.</li></ul>
        <p>Nếu điểm ${C} nằm trên cung ${AB} thì ${sd}${AB} = ${sd}${i('AC')} + ${sd}${i('CB')}.</p>
        <p>Hai cung <b>của cùng một đường tròn</b> hoặc của hai đường tròn cùng bán kính bằng nhau khi có số đo bằng nhau.</p>`,
     saiHay:'Nói hai cung cùng 60° thì bằng nhau mà không để ý bán kính. Cung 60° của đường tròn to dài hơn.',
     hoi:{q:`${g('AOB')} = 95°. Số đo cung lớn ${AB} là`,o:['95°','85°','265°','190°'],d:2,g:'360° − 95° = 265°.'}},
    {t:'Khoảng cách từ tâm đến dây',
     h:`<p>Kẻ ${OH} vuông góc với dây ${AB}. Tam giác ${i('OAB')} cân tại ${O} nên ${H} là <b>trung điểm</b> của ${AB}.</p>${phang('OH vuông góc với dây AB tại trung điểm H',{...vong({A:215,B:325}),H:[0,dg(215)[1]]},{tron:[['O',1]],noi:['OA','OB'],dam:['AB'],mo:['OH'],vuong:['OHB'],w:230,lech:{O:[0,-13],H:[0,16]}})}
        <p>Tam giác ${i('OAH')} vuông tại ${H}: ${mu(OH)} + ${mu(AH)} = ${mu(R)}, với ${AH} = ${f(AB,2)}.</p><p>${OH} càng nhỏ thì ${AH} càng lớn: dây gần tâm hơn thì dài hơn.</p>`,
     saiHay:`Thay cả ${AB} vào định lí Pythagore. Cạnh của tam giác vuông là nửa dây.`,
     hoi:{q:`Đường tròn (${O}; 5 cm), dây ${AB} = 8 cm. Khoảng cách từ ${O} đến ${AB} là`,o:['3 cm','4 cm',`${can(39)} cm`,'6 cm'],d:0,g:`${AH} = 4, ${OH} = ${can('25 − 16')} = 3 (cm).`}},
  ],
  nhoNhanh:[['Dây lớn nhất','Đường kính'],['Số đo cung nhỏ','Bằng góc ở tâm'],['Số đo cung lớn','360° trừ cung nhỏ'],['Từ tâm kẻ vuông góc với dây','Đi qua trung điểm của dây'],['Độ dài dây',`2${can(`${mu(R)} ${am} ${mu(OH)}`)}`]],
  dang:[
    {t:'Tính số đo cung',ids:['k9-14-arc','k9o-14-central','m9l-14-arc','t9-14-arc','t9p-14-oab','h9-14-goc','ds9p-14-arc'],
     nhan:'Cho góc ở tâm, góc ở đáy tam giác cân, hoặc cho độ dài dây và bán kính.',
     cach:[`Tìm góc ở tâm. Biết ${g('OAB')} thì dùng tam giác cân: ${g('AOB')} = 180° ${am} 2 · ${g('OAB')}.`,`Biết dây và bán kính: dây bằng ${R} thì tam giác đều (60°); ${mu(AB)} = 2${mu(R)} thì góc 90°.`,'Cung nhỏ bằng góc ở tâm, cung lớn bằng 360° trừ cung nhỏ.'],
     vd:{de:`Cho đường tròn (${O}; 6 cm) và dây ${AB} = 6 cm. Tính số đo cung nhỏ và cung lớn ${AB}.`,
       giai:[`${OA} = ${OB} = ${AB} = 6 cm nên tam giác ${i('OAB')} đều, ${g('AOB')} = 60°.`,`Cung nhỏ ${AB}: 60°.`,`Cung lớn ${AB}: 360° ${am} 60° = 300°.`]},
     sai:'Đề hỏi cung lớn mà trả lời cung nhỏ.'},
    {t:'Độ dài dây, khoảng cách từ tâm',ids:['k9-14-chord','t9-14-chord','h9-14-ssong','ds9-14-chord','ds9o-14-chord'],
     nhan:'Có bán kính, độ dài dây, khoảng cách từ tâm; cho hai số hỏi số thứ ba.',
     cach:[`Kẻ ${OH} ⊥ ${AB}, nói rõ ${H} là trung điểm của ${AB}.`,'Dùng định lí Pythagore trong tam giác vuông có cạnh huyền là bán kính.','Hỏi độ dài dây thì nhớ nhân đôi.','Hai dây song song: xét tâm nằm giữa hay nằm cùng phía với hai dây.'],
     vd:{de:`Đường tròn (${O}; 13 cm) có hai dây song song ${AB} = 24 cm, ${CD} = 10 cm nằm về hai phía của ${O}. Tính khoảng cách giữa hai dây.`,
       giai:[`Khoảng cách từ ${O} đến ${AB}: ${can(`${mu(13)} ${am} ${mu(12)}`)} = 5 (cm).`,`Khoảng cách từ ${O} đến ${CD}: ${can(`${mu(13)} ${am} ${mu(5)}`)} = 12 (cm).`,`${O} nằm giữa hai dây nên khoảng cách bằng 5 + 12 = 17 (cm).`]},
     sai:'Quên chia đôi dây trước khi dùng định lí Pythagore.'},
    {t:'So sánh dây, đường kính',ids:['k9o-14-diam','k9-14-cmp'],
     nhan:'Hỏi dây nào dài hơn, dây lớn nhất dài bao nhiêu.',
     cach:['So khoảng cách từ tâm: gần tâm hơn thì dây dài hơn.','Dây qua tâm là đường kính, dài nhất.'],
     vd:{de:`Trong đường tròn (${O}; 9 cm), dây ${AB} cách tâm 4 cm, dây ${CD} dài 15 cm. Dây nào dài hơn?`,
       giai:[`${AB} = 2${can(`${mu(9)} ${am} ${mu(4)}`)} = 2${can(65)} ≈ 16,1 (cm).`,`16,1 > 15 nên ${AB} dài hơn ${CD}.`]},
     sai:'Nghĩ rằng cách tâm xa hơn thì dây dài hơn.'},
  ],
  giai:{
    'k9-14-arc':['*'],'k9o-14-central':['*'],'m9l-14-arc':['*'],'t9-14-arc':['*'],'t9p-14-oab':['*'],'k9-14-chord':['*'],'t9-14-chord':['*'],'k9o-14-diam':['*'],'k9-14-cmp':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
