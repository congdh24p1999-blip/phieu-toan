/* Bài học: Toán 7, Bài 12. Tổng các góc trong một tam giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const T=phang('Tam giác ABC có góc ngoài tại C là góc ACx',{A:[1.2,2.2],B:[0,0],C:[3,0],x:[4.3,0]},{noi:['AB','AC','BC'],dam:['Cx'],goc:[['ABC','70°',16],['BAC','50°',14],['ACx','120°',18]],w:260});
module.exports=bai({
  mon:'toan',lop:7,bai:12,ch:4,sim:'tonggoc',
  moTa:'Tổng ba góc của tam giác bằng 180°, hai góc nhọn của tam giác vuông, góc ngoài; có mô phỏng và câu tự luyện chấm ngay.',
  mucTieu:['Tính được góc thứ ba khi biết hai góc.','Dùng được tính chất hai góc nhọn của tam giác vuông.','Tính được góc ngoài của tam giác.'],
  lyThuyet:[
    {t:'Tổng ba góc bằng 180°',
     h:`<p><b>Tổng ba góc trong một tam giác bằng 180°.</b> Với tam giác $ABC$: $∠A + ∠B + ∠C = 180°$.</p>
        <p>Vì sao: qua $A$ kẻ đường thẳng song song với $BC$. Hai góc so le trong bằng $∠B$ và $∠C$ ghép với $∠A$ thành một góc bẹt.</p>
        <p>Phân loại theo góc lớn nhất: <b>tam giác nhọn</b> (ba góc nhọn), <b>tam giác vuông</b> (một góc vuông), <b>tam giác tù</b> (một góc tù).</p>`,
     saiHay:'Cho rằng tam giác có thể có hai góc tù hoặc hai góc vuông. Khi đó tổng đã từ 180° trở lên.',
     hoi:{q:'Tam giác $ABC$ có $∠A = 35°$, $∠B = 45°$. Tam giác này là',o:['tam giác nhọn','tam giác vuông','tam giác tù','tam giác cân'],d:2,g:'$∠C = 180° - 35° - 45° = 100°$, là góc tù.'}},
    {t:'Tam giác vuông',
     h:`<p>Trong tam giác vuông, cạnh đối diện góc vuông là <b>cạnh huyền</b>, hai cạnh kia là <b>cạnh góc vuông</b>.</p><p><b>Hai góc nhọn của tam giác vuông phụ nhau</b>, tức là có tổng bằng 90°.</p>`,
     saiHay:'Dùng tổng 180° cho hai góc nhọn. Góc vuông đã lấy mất 90° rồi.',
     hoi:{q:'Tam giác $MNP$ vuông tại $N$, $∠M = 37°$. Số đo $∠P$ là',o:['53°','143°','63°','37°'],d:0,g:'$90° - 37° = 53°$.'}},
    {t:'Góc ngoài của tam giác',
     h:`<p>Góc <b>kề bù</b> với một góc của tam giác gọi là <b>góc ngoài</b> tại đỉnh đó.</p>${T}
        <p>Mỗi góc ngoài <b>bằng tổng hai góc trong không kề với nó</b>: $∠ACx = ∠A + ∠B$. Trong hình, $120° = 50° + 70°$.</p>
        <p>Suy ra góc ngoài lớn hơn mỗi góc trong không kề với nó.</p>`,
     saiHay:'Cộng nhầm cả góc trong kề với góc ngoài.',
     hoi:{q:'Tam giác $ABC$ có góc ngoài tại $A$ bằng 110°, $∠B = 40°$. Số đo $∠C$ là',o:['70°','30°','150°','60°'],d:0,g:'$110° = ∠B + ∠C$ nên $∠C = 110° - 40° = 70°$.'}},
  ],
  nhoNhanh:[['Ba góc','Tổng 180°'],['Tam giác vuông','Hai góc nhọn có tổng 90°'],['Góc ngoài','Bằng tổng hai góc trong không kề']],
  dang:[
    {t:'Tính góc thứ ba, góc ngoài',ids:['m7-4-sum','m7-4-right','m7-4-ext','ds7-tri','ds7h-12-tri'],
     nhan:'Biết hai góc (hoặc một góc và góc vuông), hỏi góc còn lại hay góc ngoài.',
     cach:['Hỏi góc trong: 180° trừ hai góc đã biết. Tam giác vuông: 90° trừ góc nhọn.','Hỏi góc ngoài: cộng hai góc trong không kề, không cần tính góc thứ ba.'],
     vd:{de:'Tam giác $ABC$ có $∠A = 62°$, $∠C = 48°$. Tính $∠B$ và góc ngoài tại đỉnh $B$.',giai:['$∠B = 180° - 62° - 48° = 70°$.','Góc ngoài tại $B$ bằng $62° + 48° = 110°$.','Kiểm tra: $70° + 110° = 180°$.']},
     sai:'Góc ngoài tại $B$ mà lại cộng cả $∠B$.'},
    {t:'Các góc cho theo tỉ lệ, theo hiệu',ids:['m7h-12-ratio','m7m-12-ratio','t7h-12-right','t7-4-ext'],
     nhan:'Cho $∠A = 2∠B$, hoặc các góc theo $x$, hoặc hiệu hai góc.',
     cach:['Biểu diễn mọi góc theo một ẩn.','Thay vào tổng 180° (tam giác vuông: 90°; góc ngoài: tổng hai góc trong).','Tìm ẩn rồi tính đúng góc đề hỏi.'],
     vd:{de:'Tam giác $ABC$ có $∠A = 2∠C$, $∠B = 3∠C$. Tính ba góc.',giai:['$2∠C + 3∠C + ∠C = 180°$ nên $6∠C = 180°$.','$∠C = 30°$, $∠A = 60°$, $∠B = 90°$.']},
     sai:'Tìm ra $∠C$ rồi dừng, trong khi đề hỏi góc lớn nhất.'},
    {t:'Góc tạo bởi tia phân giác',ids:['t7h-12-adc','ds7n5-12-bis'],
     nhan:'Tia phân giác của một góc cắt cạnh đối diện tại $D$, hỏi $∠ADB$, $∠ADC$.',
     cach:['Tính góc bị chia đôi trước.','Xét tam giác nhỏ có chứa góc cần tìm.','Dùng tổng 180° hoặc góc ngoài.'],
     vd:{de:'Tam giác $ABC$ có $∠B = 70°$, $∠C = 30°$. Tia phân giác của $∠A$ cắt $BC$ tại $D$. Tính $∠ADC$.',giai:['$∠A = 180° - 70° - 30° = 80°$, $∠DAC = 40°$.','Trong tam giác $ADC$: $∠ADC = 180° - 40° - 30° = 110°$.']},
     sai:'Dùng $∠B$ cho tam giác $ADC$, trong khi $B$ không phải đỉnh của tam giác đó.'},
  ],
  giai:{'m7-4-sum':['*'],'m7-4-right':['*'],'m7-4-ext':['*'],'m7h-12-ratio':['*'],'m7m-12-ratio':['Tổng ba góc bằng 180°.','*'],'t7h-12-right':['*'],'t7-4-ext':['Góc ngoài bằng tổng hai góc trong không kề với nó.','*'],'t7h-12-adc':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
