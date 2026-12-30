/* Bài học: Toán 8, Bài 35. Định lí Pythagore và ứng dụng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:35,ch:9,sim:'pythagore',
  moTa:'Định lí Pythagore và định lí đảo, tính cạnh, đường chéo, đường cao; bài toán cái thang, khoảng cách; có mô phỏng và câu tự luyện.',
  mucTieu:['Tính được cạnh còn lại của tam giác vuông.','Dùng định lí đảo để nhận ra tam giác vuông.','Áp dụng cho đường chéo, đường cao, bài toán thực tế.'],
  lyThuyet:[
    {t:'Định lí Pythagore',
     h:`${phang('Tam giác ABC vuông tại A, cạnh huyền BC',{A:[0,0],B:[0,2.4],C:[3.2,0]},{noi:['AB','AC'],dam:['BC'],vuong:['BAC'],w:220,lech:{A:[-12,8],B:[-12,-4],C:[12,8]}})}
        <p>Trong tam giác vuông, bình phương cạnh huyền bằng <b>tổng</b> các bình phương của hai cạnh góc vuông: $△ABC$ vuông tại $A$ thì $BC^2 = AB^2 + AC^2$.</p>
        <ul><li>Tìm cạnh huyền: cộng rồi lấy căn.</li><li>Tìm cạnh góc vuông: <b>trừ</b> rồi lấy căn: $AB^2 = BC^2 - AC^2$.</li></ul>`,
     saiHay:'Cộng khi tìm cạnh góc vuông. Cạnh huyền phải là cạnh dài nhất, kiểm tra lại sau khi tính.',
     hoi:{q:'Tam giác vuông có cạnh huyền 13, một cạnh góc vuông 5. Cạnh còn lại bằng',o:['8','18','12','$√194$'],d:2,g:'$13^2 - 5^2 = 144 = 12^2$.'}},
    {t:'Định lí đảo',
     h:`<p>Nếu bình phương của một cạnh bằng tổng các bình phương của hai cạnh kia thì tam giác đó là <b>tam giác vuông</b>. Góc vuông nằm đối diện cạnh dài nhất.</p>
        <p>Cách thử: lấy cạnh <b>dài nhất</b> bình phương, so với tổng bình phương hai cạnh kia.</p>
        <p>Nên thuộc: (3; 4; 5), (5; 12; 13), (8; 15; 17), (7; 24; 25) và các bộ gấp lên như 6; 8; 10.</p>`,
     hoi:{q:'Bộ ba nào là ba cạnh của tam giác vuông?',o:['4; 5; 6','5; 6; 8','2; 3; 4','9; 12; 15'],d:3,g:'$9^2 + 12^2 = 225 = 15^2$.'}},
    {t:'Ứng dụng tính độ dài',
     h:`<ul><li>Đường chéo hình chữ nhật cạnh $a$, $b$: $√(a^2 + b^2)$. Đường chéo hình vuông cạnh $a$: $a√2$.</li><li>Đường cao của tam giác cân: chân đường cao là trung điểm đáy.</li><li>Đường cao $AH$ của tam giác vuông: tính diện tích hai cách, $AH*BC = AB*AC$.</li><li>Trong hai đường xiên kẻ từ một điểm, đường xiên nào có hình chiếu dài hơn thì dài hơn.</li></ul>`,
     saiHay:'Trong tam giác cân đáy 10, quên chia đôi đáy khi tính đường cao.',
     hoi:{q:'Tam giác cân có cạnh bên 10, đáy 12. Đường cao ứng với đáy bằng',o:['$√244$','8','$√44$','6'],d:1,g:'Nửa đáy là 6: $√(10^2 - 6^2) = 8$.'}},
  ],
  nhoNhanh:[['Pythagore','$BC^2 = AB^2 + AC^2$ (vuông tại $A$)'],['Cạnh góc vuông','$AB^2 = BC^2 - AC^2$'],['Đảo','Thử với cạnh dài nhất'],['Bộ số','(3; 4; 5), (5; 12; 13), (8; 15; 17)'],['Đường cao','$AH*BC = AB*AC$']],
  dang:[
    {t:'Tính cạnh tam giác vuông',ids:['m8-9-pyth','m8-9-pyth2','t8-9-pyth','ds8-9-pyth'],
     nhan:'Cho hai cạnh của tam giác vuông, tính cạnh thứ ba, chu vi, diện tích.',
     cach:['Xác định cạnh huyền (đối diện góc vuông).','Tìm cạnh huyền thì cộng, tìm cạnh góc vuông thì trừ.','Lấy căn, so lại: cạnh huyền dài nhất.'],
     vd:{de:'Tam giác $ABC$ vuông tại $A$, $AB = 8$, $BC = 17$. Tính $AC$.',giai:['$AC^2 = BC^2 - AB^2 = 289 - 64 = 225$.','$AC = 15$.']},
     sai:'Quên lấy căn, trả lời 225.'},
    {t:'Nhận ra tam giác vuông',ids:['m8-9-inv'],
     nhan:'Cho ba cạnh, hỏi tam giác có vuông không.',
     cach:['Bình phương cạnh dài nhất.','Cộng bình phương hai cạnh còn lại rồi so.'],
     vd:{de:'Tam giác có ba cạnh 10; 24; 26 có phải tam giác vuông không?',giai:['$26^2 = 676$.','$10^2 + 24^2 = 100 + 576 = 676$.','Bằng nhau nên là tam giác vuông.']},
     sai:'Kiểm tra $10 + 24 = 26$.'},
    {t:'Đường chéo, đường cao, thực tế',ids:['m8-9-diag','m8-9-sqdiag','m8-9-isoh','m8-9-ladder','m8-9-pythr','t8-9-pythr','ds8n5-36-alt'],
     nhan:'Đường chéo, tam giác cân, cái thang dựa tường, khoảng cách giữa hai điểm.',
     cach:['Vẽ hình, tìm tam giác vuông có cạnh cần tính.','Ghi độ dài đã biết, xác định cạnh huyền.','Áp dụng định lí, làm tròn đúng yêu cầu.'],
     vd:{de:'Thang dài 5 m dựa vào tường, chân thang cách tường 1,4 m. Đầu thang cách mặt đất bao nhiêu mét?',giai:['Thang là cạnh huyền.','$h^2 = 5^2 - 1,4^2 = 25 - 1,96 = 23,04$.','$h = 4,8$ (m).']},
     sai:'Coi chiều cao tường là cạnh huyền.'},
  ],
  giai:{'m8-9-pyth':['*'],'m8-9-pyth2':['*'],'t8-9-pyth':['*'],'m8-9-inv':['*'],'m8-9-diag':['*'],'m8-9-sqdiag':['*'],'m8-9-isoh':['*'],'m8-9-ladder':['*'],'m8-9-pythr':['*'],'t8-9-pythr':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
