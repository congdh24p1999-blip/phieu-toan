/* Bài học: Toán 8, Bài 34. Ba trường hợp đồng dạng của hai tam giác. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:34,ch:9,
  moTa:'Ba trường hợp đồng dạng cạnh – cạnh – cạnh, cạnh – góc – cạnh, góc – góc; đo chiều cao bằng bóng; có cách giải và câu tự luyện.',
  mucTieu:['Nhớ ba trường hợp đồng dạng.','Chọn đúng trường hợp để chứng minh.','Dùng tam giác đồng dạng để tính độ dài, đo chiều cao.'],
  lyThuyet:[
    {t:'Cạnh – cạnh – cạnh',
     h:`<p>Ba cạnh của tam giác này <b>tỉ lệ</b> với ba cạnh của tam giác kia thì hai tam giác đồng dạng (c.c.c).</p>
        <p>Cách thử: xếp ba cạnh mỗi tam giác từ bé đến lớn rồi lập ba tỉ số. Ví dụ 3; 4; 6 và 6; 8; 12: $[3|6] = [4|8] = [6|12]$, đồng dạng.</p>`,
     saiHay:'Chỉ thử hai tỉ số rồi kết luận.',
     hoi:{q:'Tam giác có ba cạnh 4; 5; 6 đồng dạng với tam giác có ba cạnh',o:['8; 9; 10','5; 6; 7','8; 10; 12','16; 25; 36'],d:2,g:'$[4|8] = [5|10] = [6|12]$.'}},
    {t:'Cạnh – góc – cạnh',
     h:`<p>Hai cạnh tỉ lệ và <b>góc xen giữa</b> hai cạnh đó bằng nhau thì hai tam giác đồng dạng (c.g.c).</p>${phang('Tam giác ABC có AB = 4, AC = 6 và điểm D, E trên hai cạnh',{A:[1.5,3],B:[0,0],C:[4.2,0],E:[2.4,2],D:[1,2]},{noi:['AB','BC','CA'],dam:['DE'],lech:{D:[-14,2],E:[14,2]}})}
        <p>Trong hình, nếu $[AD|AB] = [AE|AC]$ thì $△ADE ∽ △ABC$ vì có chung góc $A$.</p>`,
     saiHay:'Góc bằng nhau không nằm xen giữa hai cạnh tỉ lệ.',
     hoi:{q:'$△ABC$ và $△MNP$ có $[AB|MN] = [AC|MP]$. Cần thêm điều kiện nào để đồng dạng theo c.g.c?',o:['∠B = ∠N','∠C = ∠P','∠A = ∠N','∠A = ∠M'],d:3,g:'Góc xen giữa $AB$, $AC$ là góc $A$; xen giữa $MN$, $MP$ là góc $M$.'}},
    {t:'Góc – góc',
     h:`<p>Hai góc của tam giác này lần lượt bằng hai góc của tam giác kia thì hai tam giác đồng dạng (g.g). Đây là trường hợp <b>dùng nhiều nhất</b>.</p>
        <p>Các góc bằng nhau hay gặp: góc chung, góc vuông, hai góc đối đỉnh, góc so le trong, góc cho sẵn.</p>`,
     hoi:{q:'$△ABC$ có ∠A = 60°, ∠B = 50°. Tam giác nào đồng dạng với nó?',o:['Có hai góc 60° và 70°','Có hai góc 50° và 80°','Có hai góc 60° và 60°','Có hai góc 40° và 60°'],d:0,g:'Góc còn lại của $△ABC$ là 70°, nên tam giác có góc 60°, 70° đồng dạng với nó.'}},
    {t:'Diện tích, đường phân giác',
     h:`<ul><li>Tỉ số <b>diện tích</b> bằng <b>bình phương</b> tỉ số đồng dạng: $k^2$.</li><li>Tỉ số hai đường cao, hai đường trung tuyến, hai đường phân giác tương ứng bằng $k$.</li></ul>
        <p><b>Lưu ý:</b> SGK đưa các kết quả này ở phần bài tập, khi trình bày tự luận nên chứng minh lại.</p>`,
     saiHay:'Tỉ số cạnh là 3 mà ghi tỉ số diện tích cũng là 3. Đúng là 9.',
     hoi:{q:'Hai tam giác đồng dạng theo tỉ số $[1|3]$. Tỉ số diện tích là',o:['$[1|3]$','$[1|6]$','$[1|9]$','$[2|3]$'],d:2,g:'$([1|3])^2 = [1|9]$.'}},
  ],
  nhoNhanh:[['c.c.c','Ba cạnh tỉ lệ'],['c.g.c','Hai cạnh tỉ lệ, góc xen giữa bằng nhau'],['g.g','Hai cặp góc bằng nhau'],['Bóng nắng','Chiều cao : bóng bằng nhau, cùng thời điểm'],['Diện tích','Tỉ số là $k^2$']],
  dang:[
    {t:'Nhận ra trường hợp đồng dạng',ids:['m8-9-case','m8-9-check','m8p-34-name','m8p-34-gg','ds8-9-sim','ds8p-34-cgc'],
     nhan:'Cho số đo cạnh, góc; hỏi có đồng dạng không, theo trường hợp nào.',
     cach:['Biết ba cạnh: xếp từ bé đến lớn, lập ba tỉ số.','Biết hai cạnh và một góc: kiểm tra góc có xen giữa không.','Biết hai góc: tính góc thứ ba rồi so.','Viết đúng thứ tự đỉnh.'],
     vd:{de:'$△ABC$ có ∠A = 40°, ∠B = 80°; $△DEF$ có ∠D = 80°, ∠E = 60°. Hai tam giác có đồng dạng không?',giai:['∠C = 180° − 40° − 80° = 60°.','∠B = ∠D = 80°, ∠C = ∠E = 60°.','Vậy $△BCA ∽ △DEF$ (g.g), tức $△ABC ∽ △FDE$.']},
     sai:'Kết luận đúng nhưng viết sai thứ tự đỉnh.'},
    {t:'Tính độ dài',ids:['t8l-34-sas','t8-9-sim','t8-9-bis','ds8n5-34-sim'],
     nhan:'Cho hai tam giác có cạnh tỉ lệ hoặc góc bằng nhau, tính cạnh chưa biết, tỉ số diện tích.',
     cach:['Chỉ ra hai tam giác đồng dạng.','Viết dãy tỉ số cạnh tương ứng.','Có đường phân giác $AD$: dùng $[DB|DC] = [AB|AC]$.'],
     vd:{de:'Tam giác $ABC$ có $AB = 6$, $AC = 9$, $BC = 12$. Lấy $D$ trên $AB$, $E$ trên $AC$ sao cho $AD = 2$, $AE = 3$. Tính $DE$.',giai:['$[AD|AB] = [2|6] = [1|3]$, $[AE|AC] = [3|9] = [1|3]$, góc $A$ chung.','$△ADE ∽ △ABC$ (c.g.c) nên $[DE|BC] = [1|3]$.','$DE = 4$.']},
     sai:'Lập tỉ số giữa hai cạnh không tương ứng.'},
    {t:'Đo chiều cao bằng bóng nắng',ids:['m8-9-shadow','t8-9-shadow'],
     nhan:'Có cọc và bóng của cọc, cùng thời điểm đo bóng của cây, toà nhà.',
     cach:['Tia nắng song song nên hai tam giác vuông đồng dạng (g.g).','Chiều cao cây : bóng cây = chiều cao cọc : bóng cọc.','Thay số, để ý đơn vị.'],
     vd:{de:'Cọc cao 1,5 m có bóng dài 2 m. Cùng lúc đó bóng cây dài 12 m. Tính chiều cao cây.',giai:['Gọi chiều cao cây là $h$ (m).','$[h|12] = [1,5|2]$.','$h = 9$ (m).']},
     sai:'Nhân chéo sai: $h = 12*2 : 1,5$.'},
  ],
  giai:{'m8-9-case':['*'],'m8-9-check':['*'],'m8p-34-name':['*'],'m8p-34-gg':['*'],'t8l-34-sas':['*'],'t8-9-sim':['*'],'t8-9-bis':['*'],'m8-9-shadow':['*'],'t8-9-shadow':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
