/* Bài học: Toán 8, Bài 36. Các trường hợp đồng dạng của hai tam giác vuông. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:36,ch:9,
  moTa:'Các trường hợp đồng dạng của hai tam giác vuông, đường cao ứng với cạnh huyền, bóng nắng, tỉ số diện tích; có câu tự luyện.',
  mucTieu:['Nhớ ba dấu hiệu đồng dạng của tam giác vuông.','Dùng đường cao ứng với cạnh huyền để tính độ dài.','Giải được bài đo chiều cao, so sánh diện tích.'],
  lyThuyet:[
    {t:'Ba dấu hiệu',
     h:`<p>Hai tam giác vuông đã có sẵn một cặp góc bằng nhau, nên chỉ cần thêm <b>một</b> trong các điều kiện:</p>
        <ul><li>một góc nhọn bằng nhau (g.g);</li><li>hai cạnh góc vuông tỉ lệ (c.g.c);</li><li>cạnh huyền và một cạnh góc vuông tỉ lệ.</li></ul>`,
     hoi:{q:'Tam giác vuông có hai cạnh góc vuông 3; 4 đồng dạng với tam giác vuông có',o:['hai cạnh góc vuông 6; 9','hai cạnh góc vuông 4; 5','hai cạnh góc vuông 9; 12','cạnh huyền 10 và một cạnh 5'],d:2,g:'$[3|9] = [4|12]$.'}},
    {t:'Đường cao ứng với cạnh huyền',
     h:`${phang('Tam giác ABC vuông tại A, đường cao AH',{A:[1.44,1.92],B:[0,0],C:[4,0],H:[1.44,0]},{noi:['AB','AC','BC'],dam:['AH'],vuong:['BAC','AHC'],lech:{H:[0,16],A:[0,-12],B:[-10,10],C:[10,10]}})}
        <p>$△ABC$ vuông tại $A$, đường cao $AH$. Ba tam giác vuông $HBA$, $HAC$, $ABC$ đôi một đồng dạng (g.g), suy ra:</p>
        <ul><li>$AH^2 = HB*HC$</li><li>$AB^2 = BH*BC$, $AC^2 = CH*BC$</li><li>$AH*BC = AB*AC$</li></ul>`,
     saiHay:'Viết $AH^2 = AB*AC$. Đúng là $AH^2 = HB*HC$.',
     hoi:{q:'$HB = 4$, $HC = 9$. $AH$ bằng',o:['36','6','6,5','13'],d:1,g:'$AH^2 = 4*9 = 36$.'}},
    {t:'Tỉ số diện tích',
     h:`<p>Hai tam giác đồng dạng theo tỉ số $k$ thì tỉ số hai đường cao tương ứng bằng $k$, tỉ số diện tích bằng $k^2$.</p><p>Ví dụ $k = [2|3]$, diện tích tam giác lớn 27 thì diện tích tam giác nhỏ là $27*[4|9] = 12$.</p>`,
     saiHay:'Nhân diện tích với $k$.',
     hoi:{q:'Tỉ số diện tích hai tam giác đồng dạng là $[16|25]$. Tỉ số đồng dạng là',o:['$[16|25]$','$[8|12,5]$','$[256|625]$','$[4|5]$'],d:3,g:'$([4|5])^2 = [16|25]$.'}},
  ],
  nhoNhanh:[['g.g','Một cặp góc nhọn bằng nhau'],['c.g.c','Hai cạnh góc vuông tỉ lệ'],['Cạnh huyền','Cạnh huyền và một cạnh góc vuông tỉ lệ'],['Đường cao $AH$','$AH^2 = HB*HC$'],['Diện tích','Tỉ số $k^2$']],
  dang:[
    {t:'Nhận ra tam giác vuông đồng dạng',ids:['m8-9-rcase','m8-9-rcase2','m8-9-hrt'],
     nhan:'Cho hai tam giác vuông với một số góc hoặc cạnh; hoặc tam giác vuông có đường cao.',
     cach:['Kiểm tra góc nhọn, hoặc tỉ số hai cạnh góc vuông, hoặc tỉ số cạnh huyền và cạnh góc vuông.','Tam giác vuông có đường cao $AH$: tìm góc nhọn chung.','Viết đúng thứ tự đỉnh.'],
     vd:{de:'$△ABC$ vuông tại $A$ có $AB = 6$, $BC = 10$. $△DEF$ vuông tại $D$ có $DE = 9$, $EF = 15$. Hai tam giác có đồng dạng không?',giai:['$[AB|DE] = [6|9] = [2|3]$, $[BC|EF] = [10|15] = [2|3]$.','Cạnh huyền và một cạnh góc vuông tỉ lệ nên $△ABC ∽ △DEF$.']},
     sai:'So cạnh huyền của tam giác này với cạnh góc vuông của tam giác kia.'},
    {t:'Đường cao ứng với cạnh huyền',ids:['t8-9-height','ds8n5-36-alt','t8-9-vdc'],
     nhan:'Có tam giác vuông và đường cao $AH$.',
     cach:['Biết $HB$, $HC$: $AH^2 = HB*HC$.','Biết $AB$, $AC$: tính $BC$ bằng Pythagore, rồi $AH = [AB*AC|BC]$.','Biết $AB$, $BC$: $BH = [AB^2|BC]$.'],
     vd:{de:'$△ABC$ vuông tại $A$, đường cao $AH$, $AB = 15$, $AC = 20$. Tính $AH$ và $BH$.',giai:['$BC = √(15^2 + 20^2) = 25$.','$AH = [15*20|25] = 12$.','$BH = [15^2|25] = 9$.']},
     sai:'Nhầm $BH$ với $CH$. Cạnh ngắn hơn có hình chiếu ngắn hơn.'},
    {t:'Bóng nắng, diện tích',ids:['m8-9-shadow','t8-9-shadow','m8-9-area','t8-9-area'],
     nhan:'Đo chiều cao bằng bóng, hoặc hỏi tỉ số diện tích.',
     cach:['Bóng nắng: chiều cao và bóng tỉ lệ với nhau.','Diện tích: tỉ số là $k^2$; biết tỉ số diện tích thì lấy căn để có $k$.'],
     vd:{de:'$△ABC ∽ △DEF$ với $[AB|DE] = [3|2]$, diện tích $△DEF$ bằng 20. Tính diện tích $△ABC$.',giai:['Tỉ số diện tích: $([3|2])^2 = [9|4]$.','Diện tích $△ABC$: $20*[9|4] = 45$.']},
     sai:'Lấy $20*[3|2] = 30$.'},
  ],
  giai:{'m8-9-rcase':['*'],'m8-9-rcase2':['*'],'m8-9-hrt':['*'],'t8-9-height':['*'],'t8-9-vdc':['*'],'m8-9-shadow':['*'],'t8-9-shadow':['*'],'m8-9-area':['*'],'t8-9-area':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
