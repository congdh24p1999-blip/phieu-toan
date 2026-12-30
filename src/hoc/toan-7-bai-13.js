/* Bài học: Toán 7, Bài 13. Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,hai}=require('./hinh.js');
const t1=(A,B,C,w=170)=>phang(`Tam giác ${A}${B}${C}`,{[A]:[.9,1.9],[B]:[0,0],[C]:[2.6,0]},{noi:[A+B,A+C,B+C],w});
module.exports=bai({
  mon:'toan',lop:7,bai:13,ch:4,
  moTa:'Hai tam giác bằng nhau, đỉnh và cạnh tương ứng, trường hợp cạnh cạnh cạnh; cách trình bày chứng minh và câu tự luyện.',
  mucTieu:['Đọc đúng các cạnh, góc tương ứng từ kí hiệu $ΔABC = ΔMNP$.','Tính được cạnh, góc, chu vi nhờ hai tam giác bằng nhau.','Chứng minh được hai tam giác bằng nhau theo trường hợp c.c.c.'],
  lyThuyet:[
    {t:'Hai tam giác bằng nhau',
     h:`<p>Hai tam giác bằng nhau nếu chúng có <b>các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau</b>.</p>${hai(t1('A','B','C'),t1('M','N','P'))}
        <p>Viết $ΔABC = ΔMNP$ thì <b>thứ tự các đỉnh</b> cho biết sự tương ứng: $A ↔ M$, $B ↔ N$, $C ↔ P$. Do đó:</p>
        <ul><li>$AB = MN$, $BC = NP$, $AC = MP$;</li><li>$∠A = ∠M$, $∠B = ∠N$, $∠C = ∠P$.</li></ul>`,
     saiHay:'Viết sai thứ tự đỉnh. $ΔABC = ΔMNP$ và $ΔABC = ΔNMP$ là hai khẳng định khác nhau.',
     hoi:{q:'$ΔABC = ΔEFD$. Cạnh bằng $AC$ là',o:['$EF$','$FD$','$ED$','$AB$'],d:2,g:'$A ↔ E$, $C ↔ D$ nên $AC = ED$.'}},
    {t:'Trường hợp bằng nhau cạnh, cạnh, cạnh (c.c.c)',
     h:`<p>Nếu <b>ba cạnh</b> của tam giác này bằng ba cạnh của tam giác kia thì hai tam giác đó bằng nhau.</p>
        <p>Chỉ cần kiểm tra 3 cặp cạnh, sau đó được thêm 3 cặp góc bằng nhau.</p>
        <p>Lưu ý: ba cặp <b>góc</b> bằng nhau thì chưa đủ để hai tam giác bằng nhau; hai tam giác có thể to nhỏ khác nhau.</p>`,
     saiHay:'Dùng “góc góc góc” để kết luận hai tam giác bằng nhau.',
     hoi:{q:'$AB = DE$, $BC = EF$. Thêm điều kiện nào thì $ΔABC = ΔDEF$ (c.c.c)?',o:['$∠B = ∠E$','$AC = DF$','$AC = EF$','$∠A = ∠D$'],d:1,g:'Còn thiếu cặp cạnh $AC$ và $DF$.'}},
    {t:'Cách trình bày một bài chứng minh',
     h:`<p>Cho $AB = AC$, $DB = DC$. Chứng minh $∠BAD = ∠CAD$.</p>${phang('Tứ giác ABDC có AB bằng AC, DB bằng DC và đường chéo AD',{A:[0,2],B:[-1.5,0],C:[1.5,0],D:[0,-1.1]},{noi:['AB','AC','DB','DC'],dam:['AD'],w:200})}
        <p>Xét $ΔABD$ và $ΔACD$ có:</p><ul><li>$AB = AC$ (giả thiết);</li><li>$DB = DC$ (giả thiết);</li><li>$AD$ là cạnh chung.</li></ul><p>Vậy $ΔABD = ΔACD$ (c.c.c). Suy ra $∠BAD = ∠CAD$ (hai góc tương ứng).</p>`,
     saiHay:'Quên cạnh chung nên thấy thiếu dữ kiện.',
     hoi:{q:'Trong bài trên, từ hai tam giác bằng nhau còn suy ra được',o:['$∠ABD = ∠ACD$','$AB = BD$','$∠BAD = ∠ABD$','$AD = BC$'],d:0,g:'$B ↔ C$ nên $∠ABD$ và $∠ACD$ là hai góc tương ứng.'}},
  ],
  nhoNhanh:[['Thứ tự đỉnh','Cho biết cạnh, góc tương ứng'],['c.c.c','Ba cặp cạnh bằng nhau'],['Cạnh chung','Luôn được tính là một cặp cạnh bằng nhau'],['Hai tam giác bằng nhau','Chu vi bằng nhau']],
  dang:[
    {t:'Cạnh, góc tương ứng',ids:['m7-4-cong','m7h-13-corr','m7h-13-angle','t7h-13-x','ds7-cong','ds7m-13-corr'],
     nhan:'Cho $ΔABC = ΔDEF$, hỏi cạnh, góc nào bằng nhau hoặc số đo của chúng.',
     cach:['Viết hai tên tam giác thẳng cột, nối đỉnh cùng vị trí.','Cạnh cần tìm ghép từ hai đỉnh tương ứng.','Thiếu một góc thì dùng tổng ba góc.'],
     vd:{de:'$ΔABC = ΔKHI$, $∠B = 50°$, $∠I = 70°$, $AB = 6$ cm. Tính $∠K$ và $KH$.',giai:['$A ↔ K$, $B ↔ H$, $C ↔ I$.','$KH = AB = 6$ cm; $∠H = ∠B = 50°$.','$∠K = 180° - 50° - 70° = 60°$.']},
     sai:'Nhìn hình đoán cặp tương ứng mà không theo thứ tự đỉnh.'},
    {t:'Tính chu vi',ids:['t7-4-per','t7h-13-perim','t7l-13-perim'],
     nhan:'Hai tam giác bằng nhau, độ dài cho rải rác ở cả hai tam giác.',
     cach:['Chuyển hết các cạnh về cùng một tam giác.','Cộng ba cạnh.'],
     vd:{de:'$ΔABC = ΔMNP$, $AB = 5$ cm, $NP = 8$ cm, $AC = 9$ cm. Tính chu vi $ΔMNP$.',giai:['$MN = AB = 5$ cm, $MP = AC = 9$ cm.','Chu vi: $5 + 8 + 9 = 22$ (cm).']},
     sai:'Cộng cả ba số trong đề khi hai số ứng với cùng một cạnh.'},
    {t:'Chứng minh hai tam giác bằng nhau (c.c.c)',ids:['m7h-13-need','ds7h-13-ccc'],
     nhan:'Có sẵn hai cặp cạnh bằng nhau, thường có thêm cạnh chung.',
     cach:['Liệt kê ba cặp cạnh, mỗi cặp ghi lí do.','Kết luận bằng nhau, viết đúng thứ tự đỉnh.','Suy ra góc tương ứng bằng nhau nếu đề hỏi góc.'],
     vd:{de:'$M$ là trung điểm của $BC$, $AB = AC$. Chứng minh $AM ⊥ BC$.',giai:['Xét $ΔABM$ và $ΔACM$: $AB = AC$, $MB = MC$, $AM$ chung. Vậy $ΔABM = ΔACM$ (c.c.c).','$∠AMB = ∠AMC$ (hai góc tương ứng).','Hai góc này kề bù nên mỗi góc bằng 90°, tức là $AM ⊥ BC$.']},
     sai:'Kết luận $ΔABM = ΔCAM$, sai thứ tự đỉnh.'},
    {t:'Góc tạo bởi hai tia phân giác',ids:['t7n4-12-bis'],
     nhan:'Tia phân giác của $∠B$ và $∠C$ cắt nhau tại $I$, hỏi $∠BIC$.',
     cach:['Tính $∠B + ∠C = 180° - ∠A$.','Chia đôi tổng đó.','Lấy 180° trừ đi trong tam giác $BIC$.'],
     vd:{de:'$∠A = 60°$. Tính $∠BIC$.',giai:['$∠B + ∠C = 120°$.','$∠IBC + ∠ICB = 60°$.','$∠BIC = 180° - 60° = 120°$.']},
     sai:'Tìm từng góc $B$, $C$. Không cần, chỉ cần tổng của chúng.'},
  ],
  giai:{'m7-4-cong':['*'],'m7h-13-corr':['*'],'m7h-13-angle':['*'],'t7h-13-x':['*'],'t7-4-per':['Đưa ba cạnh về cùng một tam giác.','*'],'t7h-13-perim':['*'],'t7l-13-perim':['*'],'m7h-13-need':['*'],'t7n4-12-bis':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
