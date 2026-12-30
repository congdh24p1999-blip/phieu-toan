/* Bài học: Toán 7, Bài 15. Các trường hợp bằng nhau của tam giác vuông. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,hai}=require('./hinh.js');
const v=(A,B,C)=>phang(`Tam giác ${A}${B}${C} vuông tại ${A}`,{[A]:[0,0],[B]:[0,1.8],[C]:[2.5,0]},{noi:[A+B,A+C],dam:[B+C],vuong:[B+A+C],w:170});
module.exports=bai({
  mon:'toan',lop:7,bai:15,ch:4,
  moTa:'Bốn trường hợp bằng nhau của tam giác vuông, cách chọn, cách chứng minh và tính cạnh, góc; câu tự luyện chấm máy.',
  mucTieu:['Nhớ bốn trường hợp bằng nhau của hai tam giác vuông.','Phân biệt cạnh huyền với cạnh góc vuông để chọn đúng trường hợp.','Dùng để tính cạnh, góc và chứng minh.'],
  lyThuyet:[
    {t:'Ba trường hợp suy ra từ c.g.c và g.c.g',
     h:`<p>Hai tam giác vuông đã có sẵn một cặp góc bằng nhau (90°), nên chỉ cần <b>thêm hai yếu tố</b>, trong đó phải có ít nhất một cạnh.</p>${hai(v('A','B','C'),v('D','E','F'))}
        <ul><li><b>Hai cạnh góc vuông</b>: $AB = DE$, $AC = DF$.</li><li><b>Cạnh góc vuông, góc nhọn kề</b> cạnh ấy: $AB = DE$, $∠B = ∠E$.</li><li><b>Cạnh huyền, góc nhọn</b>: $BC = EF$, $∠B = ∠E$.</li></ul>`,
     saiHay:'Dùng cạnh góc vuông với góc nhọn <b>đối diện</b> rồi gọi là “góc nhọn kề”. Hãy đổi sang góc nhọn kia bằng cách lấy 90° trừ đi.',
     hoi:{q:'Hai tam giác vuông tại $A$, $D$ có $AC = DF$, $∠C = ∠F$. Trường hợp bằng nhau là',o:['cạnh huyền, góc nhọn','hai cạnh góc vuông','cạnh góc vuông, góc nhọn kề','chưa đủ dữ kiện'],d:2,g:'$AC$ là cạnh góc vuông, $∠C$ là góc nhọn kề cạnh $AC$.'}},
    {t:'Trường hợp cạnh huyền, cạnh góc vuông',
     h:`<p>Nếu <b>cạnh huyền và một cạnh góc vuông</b> của tam giác vuông này bằng cạnh huyền và một cạnh góc vuông của tam giác vuông kia thì hai tam giác vuông đó bằng nhau.</p>
        <p>Đây là trường hợp <b>đặc biệt</b> của tam giác vuông: hai cạnh và một góc không xen giữa vẫn đủ, vì góc đó là góc vuông.</p>`,
     saiHay:'Áp dụng cho tam giác thường. Phải có góc vuông mới dùng được.',
     hoi:{q:'Hai tam giác vuông tại $A$, $D$ có $BC = EF$. Thêm điều kiện nào để bằng nhau theo cạnh huyền, cạnh góc vuông?',o:['$∠B = ∠E$','$AB = DE$','$∠A = ∠D$','$BC = DE$'],d:1,g:'Cần một cặp cạnh góc vuông tương ứng: $AB = DE$ (hoặc $AC = DF$).'}},
    {t:'Chọn trường hợp',
     h:`<ul><li>Hai cạnh góc vuông: dùng <b>c.g.c</b>.</li><li>Một cạnh góc vuông và góc nhọn kề cạnh ấy: dùng <b>g.c.g</b>.</li><li>Cạnh huyền và góc nhọn: <b>cạnh huyền, góc nhọn</b>.</li><li>Cạnh huyền và một cạnh góc vuông: <b>cạnh huyền, cạnh góc vuông</b>.</li></ul>
        <p>Việc đầu tiên khi làm bài: xác định đỉnh góc vuông, từ đó biết đâu là <b>cạnh huyền</b> (cạnh đối diện góc vuông).</p>`,
     hoi:{q:'Tam giác $MNP$ vuông tại $P$. Cạnh huyền là',o:['$MN$','$MP$','$NP$','không xác định'],d:0,g:'Cạnh đối diện đỉnh góc vuông $P$ là $MN$.'}},
  ],
  nhoNhanh:[['Hai cạnh góc vuông','Bằng nhau'],['Cạnh góc vuông, góc nhọn kề','Bằng nhau'],['Cạnh huyền, góc nhọn','Bằng nhau'],['Cạnh huyền, cạnh góc vuông','Bằng nhau']],
  dang:[
    {t:'Nhận ra trường hợp, tìm điều kiện còn thiếu',ids:['m7x-15-case','m7h-15-which','m7l-15-case','m7x-15-need','m7h-15-need'],
     nhan:'Cho hai tam giác vuông và một, hai cặp yếu tố bằng nhau.',
     cach:['Tìm cạnh huyền của mỗi tam giác.','Gọi tên từng yếu tố đã cho: cạnh huyền, cạnh góc vuông, góc nhọn kề.','Ghép tên thành trường hợp.'],
     vd:{de:'$ΔABC$ vuông tại $A$, $ΔDEF$ vuông tại $D$, $∠C = ∠F$. Cần thêm gì để bằng nhau theo trường hợp cạnh huyền, góc nhọn?',giai:['Cạnh huyền của hai tam giác là $BC$ và $EF$.','Cần thêm $BC = EF$.']},
     sai:'Chọn $AC = DF$: khi đó là trường hợp cạnh góc vuông, góc nhọn kề.'},
    {t:'Tính cạnh, góc, chu vi',ids:['t7x-15-ang','t7h-15-perim','t7l-15-ang','t7m-15-ang','ds7x-15-right','ds7m-15-right'],
     nhan:'Hai tam giác vuông có đủ yếu tố bằng nhau, hỏi độ dài hoặc số đo góc còn lại.',
     cach:['Khẳng định hai tam giác bằng nhau, nêu trường hợp.','Lấy cạnh, góc tương ứng.','Góc nhọn còn lại bằng 90° trừ góc nhọn đã biết.'],
     vd:{de:'$ΔABC$ vuông tại $A$, $ΔDEF$ vuông tại $D$, $BC = EF$, $AB = DE$, $∠C = 28°$. Tính $∠E$.',giai:['$ΔABC = ΔDEF$ (cạnh huyền, cạnh góc vuông).','$∠F = ∠C = 28°$.','$∠E = 90° - 28° = 62°$.']},
     sai:'Lấy $∠E = ∠C$. Hai góc này không tương ứng.'},
  ],
  giai:{'m7x-15-case':['*'],'m7h-15-which':['*'],'m7l-15-case':['*','Yếu tố còn lại là một cặp cạnh góc vuông hoặc một cặp góc nhọn, đọc kĩ đề để gọi tên.','=>'],'m7x-15-need':['*'],'m7h-15-need':['*'],'t7x-15-ang':['*'],'t7h-15-perim':['*'],'t7l-15-ang':['*'],'t7m-15-ang':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
