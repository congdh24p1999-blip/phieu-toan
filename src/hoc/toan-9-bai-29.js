/* Bài học: Toán 9, Bài 29. Tứ giác nội tiếp. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,a,O,can}=require('./ki-hieu.js'),{phang,vong}=require('./hinh.js');
const g=s=>`∠${i(s)}`,ABCD=i('ABCD'),A=i('A'),B=i('B'),C=i('C'),D=i('D'),R=i('R');
/* tam giác nhọn ABC, đường cao BE, CF, trực tâm H */
const cao=(()=>{const A=[1.8,4],B=[0,0],C=[5,0],ch=(P,Q,X)=>{const d=[Q[0]-P[0],Q[1]-P[1]],t=((X[0]-P[0])*d[0]+(X[1]-P[1])*d[1])/(d[0]**2+d[1]**2);return[P[0]+t*d[0],P[1]+t*d[1]]},E=ch(A,C,B),F=ch(A,B,C);return{A,B,C,E,F,H:[1.8,1.8*3.2/4],M:[2.5,0]}})();
module.exports={
  mon:'toan',lop:9,bai:29,ch:9,sim:'tugiac',
  moTa:'Tổng hai góc đối bằng 180°, nhận ra và chứng minh tứ giác nội tiếp, đường tròn ngoại tiếp hình chữ nhật, hình vuông; có mô phỏng.',
  mucTieu:['Tính góc của tứ giác nội tiếp từ tổng hai góc đối.','Biết cách chứng minh bốn điểm cùng thuộc một đường tròn.','Tìm tâm và bán kính đường tròn ngoại tiếp hình chữ nhật, hình vuông.'],
  lyThuyet:[
    {t:'Tứ giác nội tiếp và tính chất hai góc đối',
     h:`<p>Tứ giác có <b>bốn đỉnh nằm trên một đường tròn</b> gọi là tứ giác nội tiếp. Trong tứ giác nội tiếp, tổng hai góc đối bằng 180°:</p><p style="text-align:center;font-size:1.1em">${g('A')} + ${g('C')} = ${g('B')} + ${g('D')} = 180°.</p>${phang('Tứ giác ABCD nội tiếp đường tròn tâm O',vong({A:150,B:215,C:320,D:55}),{tron:[['O',1]],dam:['AB','BC','CD','DA'],goc:[['BAD',''],['BCD','']],w:230})}
        <p>Lí do: hai góc ${A} và ${C} chắn hai cung ghép lại thành cả đường tròn, nên tổng của chúng bằng 360° : 2.</p>`,
     hoi:{q:`Tứ giác ${ABCD} nội tiếp đường tròn, ${g('A')} = 75°. Khi đó ${g('C')} bằng`,o:['75°','105°','150°','15°'],d:1,g:'180° − 75° = 105°.'}},
    {t:'Góc ngoài bằng góc trong ở đỉnh đối diện',
     h:`<p>Kéo dài cạnh ${i('BC')} về phía ${C} đến ${i('E')}. Góc ngoài ${g('DCE')} kề bù với ${g('BCD')}, mà ${g('BCD')} + ${g('A')} = 180°, nên <b>${g('DCE')} = ${g('A')}</b>.</p>
        <p>Dùng ý này để chuyển một góc từ đỉnh này sang đỉnh đối diện mà không cần tính.</p>`,
     hoi:{q:`Tứ giác ${ABCD} nội tiếp, góc ngoài tại đỉnh ${B} bằng 82°. Số đo ${g('D')} là`,o:['98°','82°','90°','41°'],d:1,g:`Góc ngoài tại ${B} bằng góc trong tại đỉnh đối diện là ${D}.`}},
    {t:'Hình chữ nhật và hình vuông',
     h:`<p>Hình chữ nhật và hình vuông có hai góc đối đều vuông nên luôn nội tiếp đường tròn. Tâm là giao điểm hai đường chéo, bán kính bằng <b>nửa đường chéo</b>.</p>${phang('Hình chữ nhật nội tiếp đường tròn',vong({A:145,B:215,C:325,D:35}),{tron:[['O',1]],dam:['AB','BC','CD','DA'],mo:['AC','BD'],w:220,lech:{O:[0,-14]}})}
        <p>Hình vuông cạnh ${a} có ${R} = ${`<span class="fr"><span>${a}${can(2)}</span><span>2</span></span>`}.</p>`,
     saiHay:'Hình bình hành, hình thoi nói chung không nội tiếp được: hai góc đối bằng nhau nhưng tổng chưa chắc bằng 180°.',
     hoi:{q:'Hình nào sau đây luôn nội tiếp được một đường tròn?',o:['Hình thoi','Hình bình hành','Hình thang cân','Hình thang vuông'],d:2,g:'Hình thang cân có hai góc kề một đáy bằng nhau, suy ra hai góc đối bù nhau.'}},
    {t:'Chứng minh bốn điểm cùng thuộc một đường tròn',
     h:`<p>Cách trong sách và hay gặp nhất: tìm <b>hai tam giác vuông chung cạnh huyền</b>. Mỗi tam giác vuông nội tiếp đường tròn có đường kính là cạnh huyền, nên cả bốn đỉnh cùng nằm trên một đường tròn.</p>${phang('Tam giác ABC với hai đường cao BE, CF; đường tròn đường kính BC',cao,{tron:[['M',2.5,'ok']],noi:['AB','AC','BC'],dam:['BE','CF'],vuong:['BEC','CFB'],lech:{H:[0,17],M:[0,14],E:[15,-4],F:[-15,-4]},w:270})}
        <p>Tam giác ${i('ABC')} có hai đường cao ${i('BE')}, ${i('CF')}: hai tam giác ${i('BEC')} và ${i('BFC')} vuông, chung cạnh huyền ${i('BC')}. Vậy ${i('BCEF')} nội tiếp đường tròn đường kính ${i('BC')}, tâm là trung điểm ${i('M')} của ${i('BC')}.</p>`,
     saiHay:'Thấy tổng hai góc đối bằng 180° rồi kết luận ngay. Sách Kết nối tri thức chỉ nêu chiều ngược lại: tứ giác nội tiếp thì tổng hai góc đối bằng 180°. Khi chứng minh, em nên chỉ ra đường tròn đi qua bốn điểm.',
     hoi:{q:`Trong hình trên, tứ giác ${i('AEHF')} nội tiếp đường tròn có đường kính là`,o:[i('AH'),i('EF'),i('BC'),i('AB')],d:0,g:`${g('AEH')} = ${g('AFH')} = 90°: hai tam giác vuông chung cạnh huyền ${i('AH')}.`}},
  ],
  nhoNhanh:[['Tứ giác nội tiếp','Bốn đỉnh cùng nằm trên một đường tròn'],['Hai góc đối','Tổng bằng 180°'],['Góc ngoài','Bằng góc trong ở đỉnh đối diện'],['Hình chữ nhật, hình vuông',`Tâm là giao điểm hai đường chéo, ${R} = nửa đường chéo`],['Để chứng minh','Hai tam giác vuông chung cạnh huyền']],
  dang:[
    {t:'Tính góc trong tứ giác nội tiếp',ids:['k9-29-quad','t9-29-quad','h9-29-ngoai','ds9-29-quad'],
     nhan:'Tứ giác có bốn đỉnh trên đường tròn, cho một hoặc hai góc.',
     cach:['Đánh dấu hai cặp góc đối: '+`${A} với ${C}, ${B} với ${D}.`,'Lấy 180° trừ góc đã biết.','Nếu góc bị đường chéo chia đôi thì cộng hai phần lại trước.'],
     vd:{de:`Tứ giác ${ABCD} nội tiếp đường tròn, ${g('A')} = 2${g('C')} và ${g('B')} = 70°. Tính các góc còn lại.`,
       giai:[`${g('A')} + ${g('C')} = 180°, mà ${g('A')} = 2${g('C')} nên 3${g('C')} = 180°.`,`${g('C')} = 60°, ${g('A')} = 120°.`,`${g('D')} = 180° − ${g('B')} = 180° − 70° = 110°.`]},
     sai:'Lấy 180° trừ góc kề thay vì góc đối.'},
    {t:'Hình chữ nhật, hình vuông nội tiếp',ids:['h9-29-hcn'],
     nhan:'Hình chữ nhật hoặc hình vuông nằm trong đường tròn, hỏi bán kính, cạnh, diện tích.',
     cach:['Vẽ một đường chéo: đó là đường kính.','Dùng định lí Pythagore trong tam giác vuông tạo bởi đường chéo và hai cạnh.','Tính theo câu hỏi. Bán kính bằng nửa đường chéo.'],
     vd:{de:'Từ một tấm tôn hình tròn bán kính 25 cm, người ta cắt ra hình chữ nhật có bốn đỉnh trên mép tròn và chiều rộng 30 cm. Tính diện tích hình chữ nhật.',
       giai:['Đường chéo hình chữ nhật là đường kính: 2 · 25 = 50 (cm).',`Chiều dài: ${can('50² − 30²')} = ${can(1600)} = 40 (cm).`,'Diện tích: 40 · 30 = 1200 (cm²).']},
     sai:'Dùng bán kính 25 cm làm đường chéo.'},
    {t:'Nhận ra và chứng minh tứ giác nội tiếp',ids:['k9-29-which','h9-29-cm','ds9-29-tan'],
     nhan:'Có đường cao, tiếp tuyến, tức là có nhiều góc vuông. Đây thường là câu a của bài hình thi vào lớp 10. Máy chỉ chấm được câu chọn và câu đáp số; bài chứng minh em viết ra vở rồi nhờ thầy cô xem.',
     cach:['Tìm hai góc vuông cùng nhìn một đoạn thẳng. Đoạn đó là cạnh huyền chung.','Viết: tam giác thứ nhất vuông nên ba đỉnh thuộc đường tròn đường kính là cạnh huyền; tam giác thứ hai cũng vậy.','Kết luận bốn điểm cùng thuộc một đường tròn, nêu rõ tâm là trung điểm cạnh huyền.'],
     vd:{de:`Từ điểm ${i('M')} nằm ngoài đường tròn (${O}) kẻ hai tiếp tuyến ${i('MA')}, ${i('MB')} (${A}, ${B} là tiếp điểm). Chứng minh tứ giác ${i('MAOB')} nội tiếp và chỉ ra tâm của đường tròn đó.`,hinh:phang('Hai tiếp tuyến MA, MB của đường tròn tâm O',{O:[0,0],M:[2.2,0],A:[1/2.2,Math.sqrt(1-1/4.84)],B:[1/2.2,-Math.sqrt(1-1/4.84)]},{tron:[['O',1]],dam:['MA','MB'],noi:['OA','OB'],mo:['OM'],vuong:['OAM','OBM'],w:290}),
       giai:[`${i('MA')} là tiếp tuyến tại ${A} nên ${i('OA')} ⊥ ${i('MA')}: tam giác ${i('MAO')} vuông tại ${A}, do đó ${i('M')}, ${A}, ${O} thuộc đường tròn đường kính ${i('MO')}.`,`Tương tự, tam giác ${i('MBO')} vuông tại ${B} nên ${i('M')}, ${B}, ${O} thuộc đường tròn đường kính ${i('MO')}.`,`Vậy bốn điểm ${i('M')}, ${A}, ${O}, ${B} cùng thuộc đường tròn đường kính ${i('MO')}, tứ giác ${i('MAOB')} nội tiếp. Tâm là trung điểm của ${i('MO')}.`]},
     sai:'Kết luận mà không ghi lí do từng góc vuông.'},
  ],
  giai:{
    'k9-29-quad':['Xác định góc đối diện với góc đã cho.','*'],
    't9-29-quad':['Cộng hai góc nhỏ để được cả góc B, rồi dùng tổng hai góc đối.','*'],
    'k9-29-which':['Xét tổng hai góc đối của từng hình. Hình thoi, hình bình hành có hai góc đối bằng nhau nhưng không chắc bằng 90°.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
