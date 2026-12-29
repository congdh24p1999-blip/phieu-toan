/* Bài học: Toán 9, Bài 11. Tỉ số lượng giác của góc nhọn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,am,can,f}=require('./ki-hieu.js'),{phang,bang}=require('./hinh.js');
const g=s=>'∠'+i(s),AB=i('AB'),AC=i('AC'),BC=i('BC'),A=i('A'),B=i('B'),C=i('C'),al=i('α');
const tg=(ten,o={})=>phang(ten,{A:[0,0],B:[4,0],C:[0,3]},{noi:['AB','AC','BC'],vuong:['BAC'],w:250,...o});
module.exports={
  mon:'toan',lop:9,bai:11,ch:4,sim:'tiso',
  moTa:'Định nghĩa sin, côsin, tang, côtang của góc nhọn, bảng góc đặc biệt, hai góc phụ nhau, dùng máy tính tìm góc; có mô phỏng tam giác vuông.',
  mucTieu:['Viết đúng bốn tỉ số lượng giác của một góc nhọn trong tam giác vuông.','Nhớ giá trị ở 30°, 45°, 60° và quan hệ của hai góc phụ nhau.','Dùng tỉ số lượng giác và máy tính để tìm cạnh, tìm góc.'],
  lyThuyet:[
    {t:'Bốn tỉ số lượng giác',
     h:`<p>Tam giác ${i('ABC')} vuông tại ${A}. Nhìn từ góc nhọn ${B}: ${AC} là <b>cạnh đối</b>, ${AB} là <b>cạnh kề</b>, ${BC} là cạnh huyền.</p>${tg('Tam giác ABC vuông tại A, góc B',{goc:[['ABC','',30]],dam:['AC'],chu:[[2,-0.38,'kề'],[-.3,1.5,'đối'],[2.55,1.75,'huyền']]})}
        ${bang(['sin','đối : huyền'],[['cos','kề : huyền'],['tan','đối : kề'],['cot','kề : đối']])}
        <p>Tỉ số chỉ phụ thuộc số đo góc, không phụ thuộc tam giác to hay nhỏ. Sin và côsin của góc nhọn luôn nằm giữa 0 và 1; cot ${al} = ${f(1,`tan ${al}`)}.</p>`,
     saiHay:`Giữ nguyên cạnh đối, cạnh kề khi chuyển sang góc ${C}. Với góc ${C} thì ${AB} là cạnh đối, ${AC} là cạnh kề.`,
     hoi:{q:`Tam giác ${i('ABC')} vuông tại ${A}. Tỉ số ${f(AB,AC)} bằng`,o:[`tan ${B}`,`cot ${B}`,`cot ${C}`,`sin ${C}`],d:1,g:`Nhìn từ ${B}: ${AB} là cạnh kề, ${AC} là cạnh đối. Kề chia đối là cot ${B} (cũng bằng tan ${C}).`}},
    {t:'Góc đặc biệt',
     h:`${bang(['','30°','45°','60°'],[['sin',f(1,2),f(can(2),2),f(can(3),2)],['cos',f(can(3),2),f(can(2),2),f(1,2)],['tan',f(can(3),3),'1',can(3)],['cot',can(3),'1',f(can(3),3)]])}
        <p>Mẹo nhớ hàng sin: ${f(can(1),2)}, ${f(can(2),2)}, ${f(can(3),2)}. Hàng cos là hàng sin đọc ngược lại. tan = sin : cos.</p>`,
     hoi:{q:'Góc nhọn có côsin bằng 0,5 là',o:['30°','45°','60°','50°'],d:2,g:`cos 60° = ${f(1,2)}. Còn sin 30° = ${f(1,2)}.`}},
    {t:'Hai góc phụ nhau',
     h:`<p>Hai góc có tổng bằng 90° thì <b>sin góc này bằng côsin góc kia, tang góc này bằng côtang góc kia</b>.</p>
        <p>Trong tam giác vuông, ${g('B')} + ${g('C')} = 90° và cạnh đối của góc này là cạnh kề của góc kia, nên sin ${B} = cos ${C}, tan ${B} = cot ${C}.</p>
        <p>Ví dụ sin 65° = cos 25°, tan 72° = cot 18°.</p>`,
     saiHay:'Lấy hiệu với 180°. Hai góc phụ nhau có tổng 90°, không phải 180°.',
     hoi:{q:'cos 52° bằng',o:['sin 52°','sin 38°','cos 38°','sin 128°'],d:1,g:'90° − 52° = 38° nên cos 52° = sin 38°.'}},
    {t:'Dùng máy tính cầm tay',
     h:`<ul><li>Để máy ở đơn vị độ. Tính sin 40° thì bấm sin rồi 40, được 0,6427…</li><li>Máy không có phím cot: tính cot 40° bằng ${f(1,'tan 40°')} hoặc tan 50°.</li><li>Biết tỉ số, tìm góc: dùng chức năng ngược của phím sin, cos, tan (thường là SHIFT rồi phím đó).</li></ul>
        <p>Ví dụ tan ${al} = 0,75 thì ${al} ≈ 36,87°, tức là khoảng 36°52′ (1° = 60′).</p>`,
     saiHay:'Để máy ở đơn vị radian. Thử sin 30°: ra 0,5 là đúng chế độ độ.',
     hoi:{q:'Đổi 25,5° ra độ và phút:',o:['25°5′','25°50′','25°30′','25°55′'],d:2,g:'0,5° = 0,5 · 60′ = 30′.'}},
  ],
  nhoNhanh:[['sin','đối : huyền'],['cos','kề : huyền'],['tan','đối : kề'],['cot','kề : đối'],['Hai góc phụ nhau','sin góc này = cos góc kia, tan góc này = cot góc kia'],['Góc nhọn','sin, cos nằm giữa 0 và 1']],
  dang:[
    {t:'Viết và tính tỉ số lượng giác',ids:['k9-11-def','k9o-11-ratio','k9o-11-num','k9-11-calc','k9q-11-prop','ds9-11-def'],
     nhan:'Cho tam giác vuông với chữ hoặc với độ dài, hỏi sin, cos, tan, cot của một góc.',
     cach:['Tìm góc vuông để biết cạnh huyền.','Đứng ở góc đang xét, chỉ ra cạnh đối và cạnh kề.','Thiếu cạnh thì dùng định lí Pythagore.','Lập tỉ số.'],
     vd:{de:`Tam giác ${i('ABC')} vuông tại ${A}, ${AB} = 9 cm, ${AC} = 12 cm. Tính bốn tỉ số lượng giác của góc ${C}.`,hinh:tg('Tam giác vuông tại A có AB bằng 9, AC bằng 12',{goc:[['ACB','',26]],chu:[[2,-.38,'9'],[-.4,1.4,'12']]}),
       giai:[`${BC} = ${can('81 + 144')} = 15 (cm).`,`Với góc ${C}: cạnh đối ${AB} = 9, cạnh kề ${AC} = 12.`,`sin ${C} = ${f(9,15)} = ${f(3,5)}, cos ${C} = ${f(12,15)} = ${f(4,5)}, tan ${C} = ${f(9,12)} = ${f(3,4)}, cot ${C} = ${f(4,3)}.`]},
     sai:`Cho rằng cạnh huyền luôn tên là ${BC}. Tam giác vuông tại ${B} thì cạnh huyền là ${AC}.`},
    {t:'Góc đặc biệt và góc phụ nhau',ids:['k9-11-val','k9q-11-inv','k9-11-comp','h9-11-phu','t9p-11-spec','ds9-11-val'],
     nhan:'Có các góc 30°, 45°, 60°, hoặc hai góc có tổng 90°; đề thường ghi “không dùng máy tính”.',
     cach:['Thay giá trị của góc đặc biệt.','Các góc còn lại: tìm cặp phụ nhau để đổi sin ↔ cos, tan ↔ cot rồi rút gọn.'],
     vd:{de:`Không dùng máy tính, tính ${i('P')} = 4 sin 30° ${am} tan 45° + ${f('tan 28°','cot 62°')}.`,
       giai:[`4 sin 30° = 4 · ${f(1,2)} = 2; tan 45° = 1.`,`28° + 62° = 90° nên tan 28° = cot 62°, thương bằng 1.`,`${i('P')} = 2 ${am} 1 + 1 = 2.`]},
     sai:'Đổi sin thành cos nhưng giữ nguyên góc. Phải đổi cả góc thành góc phụ.'},
    {t:'Tìm cạnh, tìm góc',ids:['h9-11-canh','h9-11-goc'],
     nhan:'Biết một tỉ số và một cạnh, hoặc biết hai cạnh hỏi góc.',
     cach:['Viết tỉ số có chứa cạnh (góc) cần tìm và cạnh đã biết.','Tìm cạnh: nhân chéo. Tìm góc: tính tỉ số rồi bấm máy tìm góc.','Làm tròn ở bước cuối.'],
     vd:{de:`Tam giác ${i('ABC')} vuông tại ${A}, ${AC} = 7 cm, ${BC} = 11 cm. Tính số đo góc ${B} (làm tròn đến độ).`,
       giai:[`${AC} là cạnh đối của góc ${B}, ${BC} là cạnh huyền nên dùng sin.`,`sin ${B} = ${f(7,11)}, bấm máy được ${g('B')} ≈ 39,52° ≈ 40°.`]},
     sai:'Tính tỉ số ra số thập phân, làm tròn sớm rồi mới tìm góc nên lệch kết quả.'},
  ],
  giai:{
    'k9-11-def':['*'],'k9o-11-ratio':['*'],'k9o-11-num':['*'],'k9-11-calc':['*'],'k9q-11-prop':['*'],'k9-11-val':['*'],'k9q-11-inv':['*'],'k9-11-comp':['*'],'t9p-11-spec':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
