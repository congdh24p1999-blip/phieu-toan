/* Bài học: Toán 9, Bài 13. Mở đầu về đường tròn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,am,can,f,mu,O}=require('./ki-hieu.js'),{phang,vong,bang,dg}=require('./hinh.js');
const g=s=>'∠'+i(s),R=i('R'),M=i('M'),A=i('A'),B=i('B'),C=i('C'),OM=i('OM'),AB=i('AB'),AC=i('AC'),BC=i('BC'),d=i('d'),D=i('D');
module.exports={
  mon:'toan',lop:9,bai:13,ch:5,
  moTa:'Đường tròn, vị trí của điểm so với đường tròn, tâm đối xứng, trục đối xứng, đường tròn đi qua các đỉnh; mỗi dạng có cách giải và câu luyện.',
  mucTieu:['So sánh khoảng cách với bán kính để biết điểm nằm trong, trên hay ngoài đường tròn.','Biết tâm đối xứng, trục đối xứng của đường tròn.','Chứng minh nhiều điểm cùng thuộc một đường tròn và tính bán kính.'],
  lyThuyet:[
    {t:'Đường tròn và vị trí của điểm',
     h:`<p>Đường tròn tâm ${O} bán kính ${R}, kí hiệu (${O}; ${R}), là hình gồm <b>các điểm cách ${O} một khoảng bằng ${R}</b>.</p>${phang('Ba điểm A, M, B nằm trong, trên, ngoài đường tròn',{O:[0,0],A:dg(200,.55),M:dg(60),B:dg(-20,1.5)},{tron:[['O',1]],noi:['OM'],mo:['OA','OB'],w:250,tam:[0,0],chu:[[.1,.52,'R']],lech:{O:[0,17]}})}
        ${bang(['Vị trí của '+M,'So sánh'],[['trên đường tròn',`${OM} = ${R}`],['trong đường tròn',`${OM} < ${R}`],['ngoài đường tròn',`${OM} > ${R}`]])}
        <p>Hình tròn gồm cả đường tròn và các điểm bên trong.</p>`,
     saiHay:`Lấy đường kính để so sánh. Luôn so khoảng cách với <b>bán kính</b>.`,
     hoi:{q:`Đường tròn (${O}) có đường kính 10 cm, ${OM} = 7 cm. Điểm ${M} nằm`,o:['trong đường tròn','trên đường tròn','ngoài đường tròn',`trùng với ${O}`],d:2,g:'Bán kính là 5 cm, 7 > 5.'}},
    {t:'Tính đối xứng',
     h:`<ul><li>Đường tròn có <b>một tâm đối xứng</b>, đó là tâm của nó.</li><li>Đường tròn có <b>vô số trục đối xứng</b>: mọi đường thẳng đi qua tâm.</li></ul>
        <p>Vì vậy, ${A} thuộc (${O}) thì điểm đối xứng của ${A} qua ${O}, hoặc qua một đường thẳng đi qua ${O}, cũng thuộc (${O}).</p>`,
     hoi:{q:`Cho đường tròn (${O}) và đường thẳng ${d} <b>không</b> đi qua ${O}. Khẳng định đúng là`,o:[`${d} là trục đối xứng của đường tròn`,`${d} không phải trục đối xứng của đường tròn`,`đường tròn không có trục đối xứng`,'đường tròn chỉ có hai trục đối xứng'],d:1,g:'Chỉ các đường thẳng đi qua tâm mới là trục đối xứng.'}},
    {t:'Đường tròn đi qua các đỉnh',
     h:`<p>Muốn chứng minh nhiều điểm cùng thuộc một đường tròn, tìm một điểm <b>cách đều</b> tất cả các điểm đó.</p>
        <ul><li>Tam giác ${i('ABC')} vuông tại ${A}: trung điểm ${O} của cạnh huyền cách đều ba đỉnh, vì ${i('OA')} = ${f(1,2)}${BC}.</li><li>Hình chữ nhật ${i('ABCD')}: hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường, nên giao điểm ${O} cách đều bốn đỉnh.</li></ul>${phang('Hình chữ nhật ABCD và đường tròn đi qua bốn đỉnh',{O:[0,0],A:[-.8,.6],B:[.8,.6],C:[.8,-.6],D:[-.8,-.6]},{tron:[['O',1]],noi:['AB','BC','CD','DA'],mo:['AC','BD'],w:220,lech:{O:[0,-13]}})}`,
     saiHay:'Lấy cả đường chéo (hoặc cả cạnh huyền) làm bán kính. Bán kính chỉ bằng một nửa.',
     hoi:{q:'Hình chữ nhật có hai cạnh 3 cm và 4 cm. Đường tròn đi qua bốn đỉnh có bán kính',o:['5 cm','2,5 cm','3,5 cm','7 cm'],d:1,g:`Đường chéo ${can('9 + 16')} = 5 (cm), bán kính bằng một nửa.`}},
    {t:'Trên mặt phẳng toạ độ',
     h:`<p>Khoảng cách từ gốc ${O} đến điểm ${M}(${i('a')}; ${i('b')}) là ${OM} = ${can(`${mu(i('a'))} + ${mu(i('b'))}`)}, theo định lí Pythagore.</p>
        <p>Muốn nhanh, so sánh hai bình phương: ${mu(OM)} với ${mu(R)}. Ví dụ đường tròn (${O}; 5) và ${M}(${am}2; 4): ${mu(OM)} = 4 + 16 = 20 < 25 nên ${M} nằm trong đường tròn.</p>`,
     hoi:{q:`Điểm nào thuộc đường tròn (${O}; 13), ${O} là gốc toạ độ?`,o:['(5; 12)','(6; 7)','(10; 3)','(13; 1)'],d:0,g:`${mu(5)} + ${mu(12)} = 169 = ${mu(13)}.`}},
  ],
  nhoNhanh:[['Trong, trên, ngoài',`So sánh ${OM} với bán kính`],['Tâm đối xứng','Một, là tâm đường tròn'],['Trục đối xứng','Vô số, mọi đường thẳng qua tâm'],['Tam giác vuông','Bán kính bằng nửa cạnh huyền'],['Hình chữ nhật, hình vuông','Bán kính bằng nửa đường chéo']],
  dang:[
    {t:'Vị trí của điểm so với đường tròn',ids:['k9o-13-def','k9-13-pos','ds9p-13-pos','t9-13-pts','t9o-13-signal','ds9-13-pts'],
     nhan:'Cho bán kính và khoảng cách, hoặc cho toạ độ các điểm; bài phủ sóng, tầm phun.',
     cach:['Đổi đường kính ra bán kính nếu cần.','Tính khoảng cách từ tâm đến điểm, hoặc bình phương của nó.','So với bán kính (bình phương bán kính).'],
     vd:{de:`Trạm phát sóng đặt tại gốc toạ độ, phủ sóng tới 8 km (mỗi đơn vị trên trục là 1 km). Nhà ở ${A}(5; ${am}6) và ${B}(${am}4; 7) có nằm trong vùng phủ sóng không?`,
       giai:[`${mu(i('OA'))} = 25 + 36 = 61 < 64: nhà ${A} nằm trong vùng phủ sóng.`,`${mu(i('OB'))} = 16 + 49 = 65 > 64: nhà ${B} nằm ngoài.`]},
     sai:`Cộng hai toạ độ thay vì cộng hai bình phương: 5 + 6 = 11 > 8 rồi kết luận ${A} nằm ngoài.`},
    {t:'Tính đối xứng, dây lớn nhất',ids:['k9-13-sym','k9o-13-symm'],
     nhan:'Hỏi tâm, trục đối xứng, điểm đối xứng, hoặc dây dài nhất.',
     cach:['Đối xứng qua tâm hoặc qua đường thẳng đi qua tâm thì vẫn nằm trên đường tròn.','Điểm đối xứng của một điểm trên đường tròn qua tâm: hai điểm đó là hai đầu một đường kính.','Dây dài nhất là đường kính.'],
     vd:{de:`Cho đường tròn (${O}; 4 cm), ${A} thuộc đường tròn, ${B} đối xứng với ${A} qua ${O}. Tính ${AB}.`,
       giai:[`${i('OB')} = ${i('OA')} = 4 cm và ${O} là trung điểm của ${AB}.`,`${AB} là đường kính, ${AB} = 8 cm.`]},
     sai:'Nói đường tròn có một trục đối xứng là đường kính. Có vô số trục, và trục là đường thẳng chứa đường kính.'},
    {t:'Đường tròn đi qua các đỉnh',ids:['h9-13-vuong','k9-13-rect','m9p-13-sq','t9-13-rect','t9o-13-spray'],
     nhan:'Cho tam giác vuông, hình vuông, hình chữ nhật, hỏi bán kính đường tròn qua các đỉnh hoặc diện tích hình tròn đó.',
     cach:['Chỉ ra điểm cách đều các đỉnh.','Tính cạnh huyền hoặc đường chéo bằng định lí Pythagore.','Chia đôi để được bán kính.'],
     vd:{de:`Tam giác ${i('ABC')} có ${AB} = 5 cm, ${AC} = 12 cm, ${BC} = 13 cm. Chứng minh ba đỉnh cùng thuộc một đường tròn có tâm là trung điểm của ${BC} và tính bán kính.`,
       giai:[`${mu(5)} + ${mu(12)} = 169 = ${mu(13)} nên tam giác vuông tại ${A}.`,`${O} là trung điểm của cạnh huyền ${BC} nên ${i('OA')} = ${i('OB')} = ${i('OC')} = ${f(1,2)}${BC}.`,`Ba đỉnh thuộc đường tròn (${O}; 6,5 cm).`]},
     sai:'Dùng ngay tính chất trung tuyến mà chưa chứng minh tam giác vuông.'},
  ],
  pi:['t9-13-rect'],
  giai:{
    'k9o-13-def':['*'],'k9-13-pos':['*'],'t9-13-pts':['*'],'t9o-13-signal':['*'],'k9-13-sym':['*'],'k9o-13-symm':['*'],'k9-13-rect':['*'],'m9p-13-sq':['*'],'t9-13-rect':['Đường chéo hình chữ nhật là đường kính của hình tròn.','*'],'t9o-13-spray':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
