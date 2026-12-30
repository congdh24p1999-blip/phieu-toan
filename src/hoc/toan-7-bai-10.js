/* Bài học: Toán 7, Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const GAP=phang('Góc AOB nằm giữa hai đường thẳng song song a và b, kẻ Oz song song với a',{x:[0,2],A:[2.61,2],y:[0,0],B:[2.86,0],O:[1.3,.9],z:[3.6,.9]},{noi:['xA','yB'],dam:['AO','BO'],mo:['Oz'],goc:[['xAO','40°',18],['yBO','30°',22]],lech:{A:[4,-15],B:[4,16],x:[-10,-8],y:[-10,-8],O:[-14,0],z:[6,-10]},w:260});
module.exports=bai({
  mon:'toan',lop:7,bai:10,ch:3,sim:'songsong',
  moTa:'Tiên đề Euclid, tính chất hai đường thẳng song song, cách tính góc và kẻ thêm đường song song; có mô phỏng và câu tự luyện.',
  mucTieu:['Phát biểu được tiên đề Euclid.','Tính được các góc khi biết hai đường thẳng song song.','Biết kẻ thêm đường thẳng song song để tính góc gấp khúc.'],
  lyThuyet:[
    {t:'Tiên đề Euclid',
     h:`<p>Qua một điểm ở ngoài một đường thẳng, <b>chỉ có một</b> đường thẳng song song với đường thẳng đó.</p>
        <p>Hệ quả hay dùng: nếu qua $M$ có hai đường thẳng cùng song song với $a$ thì hai đường thẳng đó <b>trùng nhau</b>. Nhờ vậy chứng minh được ba điểm thẳng hàng.</p>`,
     saiHay:'Nhầm với “có vô số đường thẳng”. Vô số là khi không nói đi qua điểm nào.',
     hoi:{q:'Qua điểm $M$ nằm ngoài đường thẳng $a$ có mấy đường thẳng song song với $a$?',o:['0','1','2','Vô số'],d:1,g:'Đó là nội dung của tiên đề Euclid.'}},
    {t:'Tính chất của hai đường thẳng song song',
     h:`<p>Nếu một đường thẳng cắt <b>hai đường thẳng song song</b> thì:</p><ul><li>hai góc so le trong <b>bằng nhau</b>;</li><li>hai góc đồng vị <b>bằng nhau</b>;</li><li>hai góc trong cùng phía <b>bù nhau</b>.</li></ul>
        <p>So với Bài 9 thì chiều ngược lại: Bài 9 từ góc suy ra song song, bài này từ song song suy ra góc.</p>`,
     saiHay:'Dùng tính chất này khi đề <b>chưa cho</b> hai đường thẳng song song.',
     hoi:{q:'$a ∥ b$, một góc trong cùng phía bằng 105°. Góc trong cùng phía còn lại bằng',o:['105°','85°','15°','75°'],d:3,g:'Hai góc trong cùng phía bù nhau: $180° - 105° = 75°$.'}},
    {t:'Quan hệ vuông góc và song song',
     h:`<ul><li>$a ∥ b$ và $c ⊥ a$ thì $c ⊥ b$.</li><li>$a ⊥ c$ và $b ⊥ c$ ($a$ khác $b$) thì $a ∥ b$.</li><li>$a ∥ c$ và $b ∥ c$ ($a$ khác $b$) thì $a ∥ b$.</li></ul>`,
     saiHay:'$a ⊥ b$ và $b ⊥ c$ mà kết luận $a ⊥ c$. Đúng ra là $a ∥ c$.',
     hoi:{q:'$a ∥ b$, $b ∥ c$, $d ⊥ a$ (các đường thẳng phân biệt). Khi đó',o:['$d ∥ c$','$d ⊥ c$','$a ⊥ c$','$d ∥ b$'],d:1,g:'$a ∥ c$ nên $d ⊥ a$ suy ra $d ⊥ c$.'}},
    {t:'Kẻ thêm đường thẳng song song',
     h:`<p>Góc $AOB$ gấp khúc giữa hai đường thẳng song song thì <b>kẻ qua $O$ tia $Oz$ song song</b> với hai đường thẳng đó.</p>${GAP}
        <p>$∠AOz = ∠xAO = 40°$ và $∠BOz = ∠yBO = 30°$ (so le trong) nên $∠AOB = 70°$.</p>`,
     hoi:{q:'Trong hình trên, nếu $∠xAO = 50°$ và $∠AOB = 85°$ thì $∠yBO$ bằng',o:['135°','35°','45°','95°'],d:1,g:'$∠BOz = 85° - 50° = 35°$, bằng $∠yBO$ (so le trong).'}},
  ],
  nhoNhanh:[['Tiên đề Euclid','Qua một điểm ngoài đường thẳng chỉ có một đường song song'],['Song song thì','So le trong, đồng vị bằng nhau; trong cùng phía bù nhau'],['Góc gấp khúc','Kẻ thêm đường song song qua đỉnh góc']],
  dang:[
    {t:'Tính góc khi có hai đường thẳng song song',ids:['m7-3-par','t7-3-pair','t7m-9-same','ds7-par','ds7nc-10-par','ds7m-9-alt'],
     nhan:'Cho $a ∥ b$ và một góc, hỏi góc khác.',
     cach:['Tìm xem góc cần tính là so le trong, đồng vị hay trong cùng phía với góc đã biết.','Không phải ba loại đó thì đi vòng qua góc đối đỉnh hoặc kề bù.','Trong 8 góc chỉ có hai số đo, cộng lại bằng 180°.'],
     vd:{de:'$a ∥ b$, $c$ cắt $a$, $b$ tại $A$, $B$; $∠A_1 = 118°$. Tính $∠B_3$ (góc đối đỉnh với $∠B_1$).',giai:['$∠B_1 = ∠A_1 = 118°$ (đồng vị).','$∠B_3 = ∠B_1 = 118°$ (đối đỉnh).']},
     sai:'Cho rằng 8 góc đều bằng nhau.'},
    {t:'Cho hiệu hoặc tỉ số của hai góc trong cùng phía',ids:['t7-3-same'],
     nhan:'Biết $a ∥ b$ và hiệu (hoặc tỉ số) hai góc trong cùng phía.',
     cach:['Viết thêm điều kiện tổng bằng 180°.','Góc lớn = (tổng + hiệu) : 2, góc nhỏ = (tổng − hiệu) : 2.'],
     vd:{de:'$a ∥ b$, hai góc trong cùng phía hơn kém nhau 30°. Tính hai góc.',giai:['Tổng hai góc là 180°, hiệu là 30°.','Góc lớn: $(180° + 30°) : 2 = 105°$. Góc nhỏ: 75°.']},
     sai:'Quên rằng tổng bằng 180° nên thấy đề thiếu dữ kiện.'},
    {t:'Vuông góc và song song',ids:['m7-3-perp','t7-3-perp','ds7-3-perp','ds7-theory3'],
     nhan:'Có hai đường thẳng cùng vuông góc với một đường thẳng, hoặc hỏi quan hệ giữa ba đường thẳng.',
     cach:['Chứng tỏ hai đường thẳng song song trước (cùng vuông góc với đường thứ ba).','Sau đó mới dùng tính chất về góc.'],
     vd:{de:'$a ⊥ c$ tại $C$, $b ⊥ c$ tại $D$. Đường thẳng $d$ cắt $a$, $b$ tại $A$, $B$, $∠CAB = 128°$. Tính $∠ABD$.',giai:['$a$ và $b$ cùng vuông góc với $c$ nên $a ∥ b$.','$∠CAB$ và $∠ABD$ là hai góc trong cùng phía nên bù nhau.','$∠ABD = 180° - 128° = 52°$.']},
     sai:'Tính góc luôn mà không nêu lí do $a ∥ b$.'},
    {t:'Góc gấp khúc',ids:['t7-3-zig'],
     nhan:'Điểm $O$ nằm giữa hai đường thẳng song song, hỏi $∠AOB$.',
     cach:['Qua $O$ kẻ tia $Oz$ song song với $a$, khi đó cũng song song với $b$.','Chia góc $AOB$ thành hai góc nhỏ.','Mỗi góc nhỏ so le trong với một góc đã cho.'],
     vd:{de:'$a ∥ b$, $∠xAO = 35°$, $∠yBO = 48°$ ($O$ ở giữa như hình phần lý thuyết). Tính $∠AOB$.',giai:['Kẻ $Oz ∥ a$, suy ra $Oz ∥ b$.','$∠AOz = 35°$, $∠BOz = 48°$ (so le trong).','$∠AOB = 35° + 48° = 83°$.']},
     sai:'Lấy $180° - 35° - 48°$ như trong tam giác.'},
  ],
  giai:{'m7-3-par':['*'],'t7-3-pair':['*'],'t7m-9-same':['*'],'t7-3-same':[['bù nhau',['Vì $a ∥ b$, dùng tính chất của cặp góc trong cùng phía.','*']],['',['$a ∥ b$ nên hai góc trong cùng phía bù nhau.','*']]],'m7-3-perp':['*','=>'],'t7-3-perp':['*'],'t7-3-zig':['*']},
  tuLuyen:{so:8,nlc:2,ds:2,tln:4},
});
