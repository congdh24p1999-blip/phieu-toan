/* Bài học: Toán 9, Bài 30. Đa giác đều. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,a,O,f,can}=require('./ki-hieu.js'),{phang,vong,hai}=require('./hinh.js');
const g=s=>`∠${i(s)}`,n=i('n'),R=i('R');
const deu=(k,o={})=>{const T='ABCDEF'.slice(0,k).split('');return phang(`Đa giác đều ${k} cạnh nội tiếp đường tròn`,vong(Object.fromEntries(T.map((t,j)=>[t,90-360/k*j]))),{tron:[['O',1]],dam:T.map((t,j)=>t+T[(j+1)%k]),w:200,...o})};
module.exports={
  mon:'toan',lop:9,bai:30,ch:9,sim:'quay',
  moTa:'Góc của đa giác đều, bán kính đường tròn ngoại tiếp, phép quay giữ nguyên đa giác đều; có mô phỏng quay hình.',
  mucTieu:['Nhận ra đa giác đều và tính số đo mỗi góc.','Tính cạnh, bán kính của tam giác đều, hình vuông, lục giác đều.','Tìm các phép quay giữ nguyên một đa giác đều.'],
  lyThuyet:[
    {t:'Đa giác đều',
     h:`<p>Đa giác lồi có <b>tất cả các cạnh bằng nhau</b> và <b>tất cả các góc bằng nhau</b> gọi là đa giác đều. Phải đủ cả hai điều kiện.</p>
        <p>Các đỉnh của đa giác đều cùng nằm trên một đường tròn. Tâm ${O} của đường tròn đó gọi là tâm của đa giác đều.</p>${hai(deu(5),deu(6))}`,
     saiHay:'Hình thoi có bốn cạnh bằng nhau nhưng góc không bằng nhau; hình chữ nhật có bốn góc bằng nhau nhưng cạnh không bằng nhau. Cả hai đều không phải tứ giác đều. Tứ giác đều là hình vuông.',
     hoi:{q:'Hình nào là đa giác đều?',o:['Hình thoi','Hình chữ nhật','Hình vuông','Tam giác cân'],d:2,g:'Hình vuông có bốn cạnh bằng nhau và bốn góc bằng nhau.'}},
    {t:'Số đo góc của đa giác đều',
     h:`<p>Kẻ các đường chéo từ một đỉnh, đa giác ${n} cạnh chia thành ${n} − 2 tam giác, nên tổng các góc là (${n} − 2) · 180°. Mỗi góc của đa giác đều bằng</p><p style="text-align:center;font-size:1.1em">${f(`(${n} − 2) · 180°`,n)}.</p>
        <p>Góc ở tâm chắn một cạnh bằng ${f('360°',n)}. Hai góc này có tổng bằng 180°.</p>`,
     hoi:{q:'Mỗi góc của lục giác đều bằng',o:['60°','108°','120°','720°'],d:2,g:`${f('(6 − 2) · 180°',6)} = 120°. Số 720° là tổng sáu góc, 60° là góc ở tâm.`}},
    {t:'Cạnh và bán kính của ba hình hay gặp',
     h:`<p>Cho đường tròn ngoại tiếp bán kính ${R}:</p><ul><li>Lục giác đều: cạnh bằng ${R} (vì nối tâm với các đỉnh được sáu tam giác đều).</li><li>Hình vuông: cạnh bằng ${R}${can(2)}.</li><li>Tam giác đều: cạnh bằng ${R}${can(3)}.</li></ul>
        <p>Vì vậy vẽ lục giác đều rất nhanh: giữ nguyên khẩu độ compa bằng ${R}, đánh dấu liên tiếp sáu cung trên đường tròn.</p>`,
     hoi:{q:'Lục giác đều nội tiếp đường tròn bán kính 5 cm có chu vi',o:['15 cm','25 cm','30 cm',`30${can(3)} cm`],d:2,g:'Cạnh bằng bán kính, 6 · 5 = 30 (cm).'}},
    {t:'Phép quay giữ nguyên đa giác đều',
     h:`<p>Phép quay tâm ${O} góc α <b>thuận chiều</b> quay theo chiều kim đồng hồ, <b>ngược chiều</b> thì quay ngược chiều kim đồng hồ. Quay 0° hoặc 360° thì mọi điểm đứng yên.</p>
        <p>Phép quay tâm ${O} giữ nguyên đa giác đều ${n} cạnh khi góc quay là bội của ${f('360°',n)}. Với hình vuông: 90°, 180°, 270°, 360°. Với ngũ giác đều: 72°, 144°, 216°, 288°, 360°.</p>`,
     saiHay:`Lấy góc của đa giác làm góc quay. Ngũ giác đều có góc 108°, nhưng quay 108° thì hình không trùng với chính nó.`,
     hoi:{q:'Phép quay thuận chiều nào giữ nguyên lục giác đều?',o:['45°','90°','120°','100°'],d:2,g:'360° : 6 = 60°, và 120° = 2 · 60°.'}},
  ],
  nhoNhanh:[['Mỗi góc',f(`(${n} − 2) · 180°`,n)],['Góc ở tâm chắn một cạnh',f('360°',n)],['Lục giác đều',`Cạnh = ${R}`],['Hình vuông',`Cạnh = ${R}${can(2)}`],['Tam giác đều',`Cạnh = ${R}${can(3)}`],['Phép quay giữ nguyên hình',`Góc quay là bội của ${f('360°',n)}`]],
  dang:[
    {t:'Số đo góc, số cạnh của đa giác đều',ids:['k9-30-def','k9-30-poly','t9-30-ang','t9p-30-sides','ds9-30-poly','ds9p-30-penta'],
     nhan:'Cho số cạnh hỏi góc, hoặc cho góc hỏi số cạnh.',
     cach:[`Biết số cạnh: góc ở tâm 360° : ${n}, mỗi góc bằng 180° trừ góc ở tâm.`,`Biết mỗi góc: lấy 180° trừ đi để được góc ở tâm, rồi ${n} = 360° : góc ở tâm.`,'Cách này nhanh hơn thay vào công thức và ít nhầm hơn.'],
     vd:{de:'Một đa giác đều có mỗi góc bằng 135°. Đa giác đó có bao nhiêu cạnh?',
       giai:['Góc ở tâm chắn một cạnh: 180° − 135° = 45°.',`${n} = 360° : 45° = 8. Đa giác có 8 cạnh.`,`Thử lại: ${f('(8 − 2) · 180°',8)} = 135°.`]},
     sai:'Lấy 360° : 135° rồi thấy số lẻ.'},
    {t:'Cạnh, bán kính, diện tích',ids:['k9p-30-insc','t9p-30-rad','t9-30-hex','ds9-30-hex'],
     nhan:'Tam giác đều, hình vuông, lục giác đều nội tiếp hoặc ngoại tiếp đường tròn.',
     cach:['Nối tâm với hai đỉnh liền nhau để được một tam giác cân.','Lục giác đều: tam giác đó là tam giác đều. Hình vuông: tam giác vuông cân.','Diện tích lục giác đều bằng 6 lần diện tích tam giác đều cùng cạnh.'],
     vd:{de:'Lục giác đều có cạnh 4 cm. Tính bán kính đường tròn ngoại tiếp, bán kính đường tròn nội tiếp và diện tích lục giác.',hinh:deu(6,{mo:['OA','OB','OC','OD','OE','OF'],w:220}),
       giai:['Sáu tam giác có đỉnh O đều là tam giác đều cạnh 4 cm, nên bán kính đường tròn ngoại tiếp là 4 cm.',`Bán kính đường tròn nội tiếp là đường cao của tam giác đều: ${f(`4${can(3)}`,2)} = 2${can(3)} (cm).`,`Diện tích: 6 · ${f(1,2)} · 4 · 2${can(3)} = 24${can(3)} (cm²).`]},
     sai:'Nhầm bán kính ngoại tiếp với bán kính nội tiếp của lục giác đều.'},
    {t:'Phép quay giữ nguyên đa giác đều',ids:['k9-30-rot','t9p-30-nrot','t9p-30-wheel'],
     nhan:'Hỏi góc quay nào làm hình trùng với chính nó, hoặc quay để một đỉnh đến vị trí đỉnh khác.',
     cach:[`Tính 360° : ${n}, đó là góc quay để mỗi đỉnh đến đỉnh kế tiếp.`,'Góc quay giữ nguyên hình là bội của số này.','Quay để đỉnh này đến đỉnh kia: đếm số cạnh đi qua theo đúng chiều quay.'],
     vd:{de:`Lục giác đều ${i('ABCDEF')} tâm ${O} có các đỉnh xếp theo chiều kim đồng hồ. Phép quay thuận chiều tâm ${O} góc bao nhiêu độ biến ${i('A')} thành ${i('C')}? Khi đó ${i('E')} biến thành điểm nào?`,
       giai:['360° : 6 = 60°: quay thuận chiều 60° thì mỗi đỉnh đến đỉnh kế tiếp.',`Từ ${i('A')} đến ${i('C')} đi qua 2 cạnh nên góc quay là 2 · 60° = 120°.`,`${i('E')} cũng đi qua 2 cạnh: ${i('E')} đến ${i('F')} rồi đến ${i('A')}. Vậy ${i('E')} biến thành ${i('A')}.`]},
     sai:'Đếm ngược chiều quay nên ra 240° thay vì 120°.'},
  ],
  giai:{
    'k9-30-def':['Phải đủ cả hai điều kiện: các cạnh bằng nhau và các góc bằng nhau.','*'],
    'k9-30-poly':['*'],
    't9-30-ang':[['ở tâm chắn',['Các góc ở tâm chắn các cạnh bằng nhau và có tổng 360°.','*']],['',['Mỗi góc của đa giác đều n cạnh bằng (n − 2) · 180° : n.','*']]],
    't9p-30-sides':['Lấy 180° trừ đi góc của đa giác được góc ở tâm 360° : n, từ đó tìm n.','*'],
    'k9p-30-insc':['Tìm hệ thức giữa cạnh a và bán kính R của hình đó.','*'],
    't9p-30-rad':['Nối tâm với hai đỉnh liền nhau để tìm hệ thức giữa bán kính và cạnh.','*'],
    't9-30-hex':['Nối tâm với sáu đỉnh, lục giác đều chia thành 6 tam giác đều cùng cạnh.','*'],
    'k9-30-rot':['Lấy 360° chia cho số cạnh. Góc quay giữ nguyên đa giác phải là bội của số này.','*'],
    't9p-30-nrot':['Góc quay phải là bội của 360° : n. Đếm các bội từ góc nhỏ nhất đến 360°.','*'],
    't9p-30-wheel':['Tính góc giữa hai cabin liền kề, rồi đếm số khoảng phải đi theo đúng chiều quay.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
