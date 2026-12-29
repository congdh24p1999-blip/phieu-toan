/* Bài học: Toán 9, Bài 16. Vị trí tương đối của đường thẳng và đường tròn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,a,am,can,f,mu,O}=require('./ki-hieu.js'),{phang,vong,bang,dg}=require('./hinh.js');
const g=s=>'∠'+i(s),R=i('R'),d=i('d'),A=i('A'),B=i('B'),M=i('M'),H=i('H'),AB=i('AB'),MA=i('MA'),MB=i('MB'),MO=i('MO'),OM=i('OM'),OA=i('OA'),OB=i('OB'),OH=i('OH'),AH=i('AH');
const goc=Math.acos(1/2)*180/Math.PI,hai=(ten,o={})=>phang(ten,{O:[0,0],M:[2,0],A:dg(goc),B:dg(-goc)},{tron:[['O',1]],noi:['MA','MB','OA','OB'],vuong:['OAM','OBM'],w:270,tam:[.3,0],lech:{O:[-15,0]},...o});
module.exports={
  mon:'toan',lop:9,bai:16,ch:5,sim:'dttron',
  moTa:'Ba vị trí của đường thẳng và đường tròn, dấu hiệu nhận biết tiếp tuyến, hai tiếp tuyến cắt nhau; có mô phỏng thay đổi khoảng cách.',
  mucTieu:['So sánh khoảng cách từ tâm với bán kính để biết vị trí của đường thẳng.','Nhận ra và chứng minh một đường thẳng là tiếp tuyến.','Dùng tính chất hai tiếp tuyến cắt nhau để tính độ dài, góc, diện tích.'],
  lyThuyet:[
    {t:'Ba vị trí tương đối',
     h:`<p>Gọi ${d} là khoảng cách từ tâm ${O} đến đường thẳng ${a}, ${R} là bán kính.</p>${bang(['Vị trí','Số điểm chung','Hệ thức'],[['cắt nhau','2',`${d} < ${R}`],['tiếp xúc','1',`${d} = ${R}`],['không giao nhau','0',`${d} > ${R}`]])}
        <p>Khi tiếp xúc, ${a} gọi là <b>tiếp tuyến</b>, điểm chung gọi là <b>tiếp điểm</b>.</p>`,
     saiHay:`Đề cho đường kính 8 cm mà so ${d} với 8. Phải so với bán kính 4 cm.`,
     hoi:{q:`Đường tròn đường kính 12 cm, đường thẳng ${a} cách tâm 6 cm. ${a} và đường tròn`,o:['cắt nhau','tiếp xúc nhau','không giao nhau','trùng nhau'],d:1,g:`${R} = 6 cm = ${d}.`}},
    {t:'Tính chất và dấu hiệu của tiếp tuyến',
     h:`<ul><li><b>Tính chất:</b> tiếp tuyến vuông góc với bán kính đi qua tiếp điểm.</li><li><b>Dấu hiệu:</b> đường thẳng đi qua một điểm của đường tròn và vuông góc với bán kính đi qua điểm đó thì là tiếp tuyến.</li></ul>${phang('Tiếp tuyến a vuông góc với bán kính OA tại A',{O:[0,0],A:dg(-90),P:[-1.5,-1],Q:[1.5,-1]},{tron:[['O',1]],noi:['OA'],dam:['PQ'],vuong:['OAQ'],an:['P','Q'],chu:[[1.35,-.82,'a']],w:240,lech:{A:[0,17],O:[0,-13]}})}
        <p>Muốn chứng minh ${i('d')} là tiếp tuyến tại ${A} cần đủ hai ý: ${A} thuộc đường tròn, và ${i('d')} ⊥ ${OA} tại ${A}.</p>`,
     saiHay:`Chỉ chứng minh ${i('d')} vuông góc với một bán kính. Nếu không vuông góc tại đầu nằm trên đường tròn thì ${i('d')} vẫn cắt đường tròn.`,
     hoi:{q:`${MA} là tiếp tuyến của (${O}) tại ${A}. Khẳng định đúng là`,o:[`${MA} ⊥ ${OM}`,`${MA} ⊥ ${OA}`,`${OA} ⊥ ${OM}`,`${MA} = ${OA}`],d:1,g:`Góc vuông nằm ở tiếp điểm ${A}. Tam giác ${i('OAM')} vuông tại ${A}, cạnh huyền là ${OM}.`}},
    {t:'Hai tiếp tuyến cắt nhau',
     h:`<p>Hai tiếp tuyến của (${O}) tại ${A} và ${B} cắt nhau tại ${M} thì:</p><ul><li>${MA} = ${MB};</li><li>${MO} là tia phân giác của góc ${i('AMB')};</li><li>${i('OM')} là tia phân giác của góc ${i('AOB')}.</li></ul>${hai('Hai tiếp tuyến MA và MB cắt nhau tại M',{mo:['OM'],dam:['MA','MB']})}
        <p>Suy ra ${OM} là đường trung trực của ${AB}, và ${g('AMB')} + ${g('AOB')} = 180°.</p>`,
     hoi:{q:`${MA}, ${MB} là hai tiếp tuyến, ${g('AMB')} = 50°. Số đo góc ${i('AMO')} là`,o:['50°','25°','130°','65°'],d:1,g:`${MO} là phân giác của góc ${i('AMB')} nên ${g('AMO')} = 25°.`}},
    {t:'Tính toán với tiếp tuyến',
     h:`<p>Mọi phép tính đều quay về tam giác ${i('OAM')} vuông tại ${A}:</p><ul><li>Độ dài: ${mu(MA)} = ${mu(OM)} ${am} ${mu(R)}.</li><li>Góc: sin ${i('AMO')} = ${f(R,OM)}, tan ${i('AMO')} = ${f(R,MA)}.</li><li>Dây ${AB}: gọi ${H} là giao điểm của ${AB} và ${OM}, ${AH} ⊥ ${OM} nên ${AH} · ${OM} = ${MA} · ${OA} (cùng bằng hai lần diện tích tam giác ${i('OAM')}). ${AB} = 2${AH}.</li></ul>`,
     hoi:{q:`(${O}; 5 cm), ${OM} = 13 cm, tiếp tuyến ${MA} dài`,o:['8 cm','12 cm',`${can(194)} cm`,'18 cm'],d:1,g:`${can('169 − 25')} = 12 (cm).`}},
  ],
  nhoNhanh:[['Cắt, tiếp xúc, không giao',`${d} < ${R}, ${d} = ${R}, ${d} > ${R}`],['Tiếp tuyến','Vuông góc với bán kính tại tiếp điểm'],['Hai tiếp tuyến cắt nhau',`${MA} = ${MB}, ${MO} là phân giác`],['Độ dài tiếp tuyến',can(`${mu(OM)} ${am} ${mu(R)}`)],['Hai góc',`${g('AMB')} + ${g('AOB')} = 180°`]],
  dang:[
    {t:'Xét vị trí tương đối',ids:['k9-16-pos','ds9-13-circ'],
     nhan:'Cho bán kính và khoảng cách từ tâm đến đường thẳng, hoặc cho số điểm chung.',
     cach:['Đổi ra bán kính, cùng đơn vị.',`So sánh ${d} với ${R}.`,'Đọc bảng: nhỏ hơn thì cắt, bằng thì tiếp xúc, lớn hơn thì không giao.'],
     vd:{de:`Trên mặt phẳng toạ độ cho ${i('I')}(3; 2) và đường tròn (${i('I')}; 2). Xét vị trí của đường tròn với hai trục toạ độ.`,
       giai:[`Khoảng cách từ ${i('I')} đến trục hoành bằng 2 = ${R}: đường tròn tiếp xúc với trục hoành.`,`Khoảng cách từ ${i('I')} đến trục tung bằng 3 > 2: đường tròn không giao với trục tung.`]},
     sai:'Lấy hoành độ làm khoảng cách đến trục hoành. Khoảng cách đến trục hoành là giá trị tuyệt đối của tung độ.'},
    {t:'Tính độ dài với tiếp tuyến',ids:['k9-16-tan','t9-16-tan','h9-16-doan','n9-v-kite','ds9-16-tan'],
     nhan:`Có ${MA}, ${MB} là tiếp tuyến, hỏi ${MA}, ${OM}, dây ${AB} hoặc diện tích.`,
     cach:[`Ghi ${OA} ⊥ ${MA}.`,`Dùng định lí Pythagore trong tam giác ${i('OAM')}, cạnh huyền là ${OM}.`,`Dây ${AB}: tính đường cao ${AH} rồi nhân đôi. Diện tích ${i('MAOB')}: hai lần diện tích tam giác ${i('OAM')}.`],
     vd:{de:`Từ ${M} kẻ hai tiếp tuyến ${MA}, ${MB} đến (${O}; 6 cm), ${OM} = 10 cm. Tính ${MA}, ${AB} và diện tích tứ giác ${i('MAOB')}.`,hinh:hai('Hai tiếp tuyến MA, MB, dây AB',{mo:['OM','AB']}),
       giai:[`Tam giác ${i('OAM')} vuông tại ${A}: ${MA} = ${can('100 − 36')} = 8 (cm).`,`${OM} là trung trực của ${AB}, cắt ${AB} tại ${H}: ${AH} = ${f('8 · 6',10)} = 4,8 (cm), ${AB} = 9,6 cm.`,`${i('S')} = 2 · ${f('8 · 6',2)} = 48 (cm²).`]},
     sai:`Coi ${MA} là cạnh huyền nên tính ${MA} = ${can(`${mu(10)} + ${mu(6)}`)}.`},
    {t:'Tính góc với hai tiếp tuyến',ids:['h9-16-goc','t9-16-angle'],
     nhan:`Hỏi góc ${i('AMB')}, góc ${i('AOB')}, hoặc cho hai độ dài hỏi góc.`,
     cach:[`Biết một trong hai góc ${i('AMB')}, ${i('AOB')}: góc kia bằng 180° trừ đi.`,`Biết độ dài: tính góc ${i('AMO')} bằng tỉ số lượng giác rồi nhân đôi.`],
     vd:{de:`${MA}, ${MB} là hai tiếp tuyến của (${O}; 5 cm), ${OM} = 10 cm. Tính ${g('AMB')} và số đo cung nhỏ ${AB}.`,
       giai:[`sin ${i('AMO')} = ${f(5,10)} = ${f(1,2)} nên ${g('AMO')} = 30°.`,`${g('AMB')} = 2 · 30° = 60°.`,`${g('AOB')} = 180° ${am} 60° = 120°. Cung nhỏ ${AB} có số đo 120°.`]},
     sai:`Quên nhân đôi: mới tính được nửa góc ${i('AMB')}.`},
  ],
  giai:{
    'k9-16-pos':['*'],'k9-16-tan':['*'],'t9-16-tan':['*'],'n9-v-kite':['*'],'t9-16-angle':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
