/* Bài học: Toán 9, Bài 12. Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,a,b,c,am,can,f,mu,giua}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const g=s=>'∠'+i(s),AB=i('AB'),AC=i('AC'),BC=i('BC'),AH=i('AH'),BH=i('BH'),CH=i('CH'),A=i('A'),B=i('B'),C=i('C'),h=i('h');
module.exports={
  mon:'toan',lop:9,bai:12,ch:4,
  moTa:'Tính cạnh góc vuông theo cạnh huyền và góc, giải tam giác vuông, đo chiều cao tháp, thang, dốc, bài hai lần ngắm; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['Tính được cạnh góc vuông từ cạnh huyền hoặc từ cạnh góc vuông kia.','Giải tam giác vuông khi biết hai yếu tố, trong đó có ít nhất một cạnh.','Đổi bài thực tế (tháp, thang, dốc, bóng nắng) thành tam giác vuông.'],
  lyThuyet:[
    {t:'Cạnh góc vuông và cạnh huyền',
     h:`<p>Từ định nghĩa sin và côsin, nhân chéo ta được: mỗi cạnh góc vuông bằng <b>cạnh huyền nhân sin góc đối</b> hoặc <b>nhân côsin góc kề</b>.</p>${phang('Tam giác vuông tại A có ba cạnh a, b, c',{A:[0,0],B:[4,0],C:[0,3]},{noi:['AB','AC','BC'],vuong:['BAC'],goc:[['ABC','',28],['ACB','',22]],w:250,chu:[[2,-.38,'c'],[-.28,1.45,'b'],[2.25,1.7,'a']]})}
        ${giua(`${b} = ${a} · sin ${B} = ${a} · cos ${C}, &nbsp; ${c} = ${a} · sin ${C} = ${a} · cos ${B}.`)}`,
     saiHay:'Nhân cạnh huyền với tang. Tang chỉ nối hai cạnh góc vuông với nhau.',
     hoi:{q:`Tam giác ${i('ABC')} vuông tại ${A}, ${BC} = 10 cm, ${g('B')} = 30°. Độ dài ${AC} là`,o:['5 cm',`5${can(3)} cm`,'20 cm',`${f(`10${can(3)}`,3)} cm`],d:0,g:`${AC} đối diện góc ${B} nên ${AC} = 10 · sin 30° = 5 (cm).`}},
    {t:'Hai cạnh góc vuông',
     h:`<p>Mỗi cạnh góc vuông bằng <b>cạnh góc vuông kia nhân tang góc đối</b> hoặc <b>nhân côtang góc kề</b>.</p>${giua(`${b} = ${c} · tan ${B} = ${c} · cot ${C}, &nbsp; ${c} = ${b} · tan ${C} = ${b} · cot ${B}.`)}
        <p>Muốn tìm cạnh huyền thì chia: ${a} = ${f(b,`sin ${B}`)} = ${f(c,`cos ${B}`)}.</p>
        <p>Không cần học thuộc hết: chỉ cần chỉ ra cạnh đối, kề, huyền của góc đã biết, rồi chọn tỉ số có đúng hai cạnh đang xét.</p>`,
     hoi:{q:`Tam giác ${i('ABC')} vuông tại ${A}, ${AB} = 6 cm, ${g('B')} = 60°. Độ dài ${AC} là`,o:['3 cm',`2${can(3)} cm`,`6${can(3)} cm`,'12 cm'],d:2,g:`${AC} = ${AB} · tan 60° = 6${can(3)} (cm).`}},
    {t:'Giải tam giác vuông',
     h:`<p>Giải tam giác vuông là tìm tất cả các cạnh và góc còn lại khi biết hai yếu tố, trong đó có ít nhất một cạnh.</p>
        <ul><li><b>Biết hai cạnh:</b> tìm cạnh thứ ba bằng Pythagore, tìm một góc bằng tỉ số lượng giác, góc kia bằng 90° trừ đi.</li><li><b>Biết một cạnh và một góc:</b> tìm góc kia trước, rồi dùng hệ thức để tìm hai cạnh.</li></ul>
        <p>Ví dụ ${AB} = 5, ${g('B')} = 35°: ${g('C')} = 55°, ${AC} = 5 tan 35° ≈ 3,5, ${BC} = ${f(5,'cos 35°')} ≈ 6,1.</p>`,
     saiHay:'Lấy số vừa làm tròn để tính tiếp. Nên tính từ số liệu của đề để sai số không cộng dồn.',
     hoi:{q:'Biết hai yếu tố nào thì <b>không</b> giải được tam giác vuông?',o:['Hai cạnh góc vuông','Cạnh huyền và một góc nhọn','Hai góc nhọn','Một cạnh góc vuông và một góc nhọn'],d:2,g:'Biết ba góc thì chỉ biết hình dạng, tam giác to nhỏ tuỳ ý.'}},
    {t:'Đưa bài thực tế về tam giác vuông',
     h:`<ul><li><b>Góc nâng</b> là góc tạo bởi tia ngắm lên đỉnh và phương nằm ngang.</li><li>Mắt người quan sát cao hơn mặt đất thì cộng thêm chiều cao đó.</li><li>Thang dựa tường, băng chuyền, con dốc: chiều dài của chúng là cạnh huyền.</li><li>Bóng nắng: chiều cao vật và bóng trên mặt đất là hai cạnh góc vuông.</li></ul>${phang('Ngắm đỉnh tháp với góc nâng',{A:[0,0],B:[5,0],C:[5,2.9],D:[5,-.8]},{noi:['AB','AC','BC','BD'],vuong:['ABC'],goc:[['BAC','',42]],chu:[[1.75,.3,'góc nâng']],an:['A','B','C','D'],w:280})}`,
     saiHay:'Quên cộng chiều cao của mắt hoặc của giá đỡ máy đo.',
     hoi:{q:'Thang dài 4 m dựa vào tường, tạo với mặt đất góc 65°. Chân thang cách tường',o:['4 · sin 65°','4 · cos 65°','4 · tan 65°','4 : cos 65°'],d:1,g:'Khoảng cách từ chân thang tới tường là cạnh kề của góc 65°, thang là cạnh huyền.'}},
  ],
  nhoNhanh:[['Cạnh góc vuông từ cạnh huyền','× sin góc đối, × cos góc kề'],['Cạnh góc vuông từ cạnh góc vuông','× tan góc đối, × cot góc kề'],['Tìm cạnh huyền','Lấy cạnh góc vuông chia cho sin hoặc cos'],['Hai góc nhọn','Tổng bằng 90°'],['Thang, dốc, băng chuyền','Là cạnh huyền']],
  dang:[
    {t:'Tính cạnh, giải tam giác vuông',ids:['k9q-12-rel','k9-12-side','h9-12-giai','t9-11-calc','t9-12-per','ds9-12-tri','ds9-12-solve','ds9n5-12-tri'],
     nhan:'Cho tam giác vuông với một cạnh và một góc, hoặc một cạnh và một tỉ số lượng giác.',
     cach:['Đứng ở góc đã biết, gọi tên cạnh đã biết và cạnh cần tìm: đối, kề hay huyền.','Chọn tỉ số có đúng hai cạnh đó: đối và huyền thì sin, kề và huyền thì cos, đối và kề thì tan.','Giải ra cạnh cần tìm.'],
     vd:{de:`Tam giác ${i('ABC')} vuông tại ${A} có ${BC} = 14 cm, ${g('C')} = 40°. Tính ${AB}, ${AC} (làm tròn đến hàng phần mười).`,
       giai:[`${AB} là cạnh đối của góc ${C}: ${AB} = 14 · sin 40° ≈ 9,0 (cm).`,`${AC} là cạnh kề của góc ${C}: ${AC} = 14 · cos 40° ≈ 10,7 (cm).`,`Kiểm tra: ${mu(9)} + ${mu('10,7')} ≈ 195,5, gần ${mu(14)} = 196.`]},
     sai:'Tính cạnh huyền bằng cách nhân với sin. Kết quả nhỏ hơn cạnh góc vuông là biết ngay đã sai.'},
    {t:'Chiều cao, thang, dốc',ids:['k9-12-height','t9-12-height','t9-12-angle','t9o-12-slope','ds9-12-real'],
     nhan:'Có góc nâng, bóng nắng, thang dựa tường, dốc nghiêng.',
     cach:['Vẽ tam giác vuông, ghi số liệu lên hình.','Xác định cạnh đã biết là đối, kề hay huyền.','Dùng hệ thức rồi cộng thêm chiều cao mắt nếu có.'],
     vd:{de:'Đứng cách gốc cây 18 m, một bạn cao 1,5 m (tính đến mắt) nhìn ngọn cây với góc nâng 32°. Cây cao bao nhiêu mét?',
       giai:['Phần cây cao hơn tầm mắt là cạnh đối của góc 32°, khoảng cách 18 m là cạnh kề.','18 · tan 32° ≈ 11,25 (m).','Chiều cao cây: 11,25 + 1,5 ≈ 12,7 (m).']},
     sai:'Coi tia ngắm là khoảng cách 18 m. Tia ngắm là cạnh huyền, còn 18 m nằm ngang.'},
    {t:'Hai lần ngắm',ids:['h9-12-hai','n9-v-balloon'],
     nhan:'Có hai góc nâng: hai người đứng hai chỗ, hoặc một vật bay lên được nhìn hai lần.',
     cach:['Có hai tam giác vuông chung một cạnh. Gọi cạnh chung là ẩn nếu chưa biết.','Biểu diễn hai đoạn trên cùng một đường thẳng theo ẩn.','Lấy hiệu (cùng phía) hoặc tổng (khác phía) để lập phương trình.'],
     vd:{de:`Hai bạn đứng ở hai phía của một cột ăng-ten, cách nhau 50 m, nhìn đỉnh cột với góc nâng 35° và 50° (tính từ mặt đất). Cột cao bao nhiêu mét?`,
       giai:[`Gọi ${h} (m) là chiều cao cột. Khoảng cách từ mỗi bạn tới chân cột là ${h} · cot 35° và ${h} · cot 50°.`,`Hai bạn ở hai phía nên ${h}(cot 35° + cot 50°) = 50.`,`${h} = ${f(50,'cot 35° + cot 50°')} ≈ ${f(50,'2,2672')} ≈ 22,1 (m).`]},
     sai:'Lấy trung bình hai góc nâng rồi tính. Chiều cao không tỉ lệ với số đo góc.'},
  ],
  giai:{
    'k9q-12-rel':['*'],'k9-12-side':['*'],'t9-11-calc':['*'],'t9-12-per':['*'],'k9-12-height':['*'],'t9-12-height':['Chiều cao và bóng là hai cạnh góc vuông, chiều cao đối diện với góc đã cho nên dùng tan.','*'],'t9-12-angle':['Thang là cạnh huyền, độ cao chạm tường là cạnh đối của góc tạo với mặt đất.','*'],'t9o-12-slope':['*'],'n9-v-balloon':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
