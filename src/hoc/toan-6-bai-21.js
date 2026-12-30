/* Bài học: Toán 6, Bài 21. Hình có trục đối xứng. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,hai,bang}=require('./hinh.js');
const TC=phang('Hình thang cân có một trục đối xứng d',{A:[.8,1.7],B:[2.2,1.7],C:[3,0],D:[0,0],d:[1.5,2.2],e:[1.5,-.5]},{noi:['AB','BC','CD','DA'],dut:['de'],an:['A','B','C','D','d','e'],chu:[[1.72,2.12,'d']],w:170}),
  CN=phang('Hình chữ nhật có hai trục đối xứng',{A:[0,1.7],B:[3,1.7],C:[3,0],D:[0,0],d:[1.5,2.2],e:[1.5,-.5],m:[-.4,.85],n:[3.4,.85]},{noi:['AB','BC','CD','DA'],dut:['de','mn'],an:['A','B','C','D','d','e','m','n'],w:170});
module.exports=bai({
  mon:'toan',lop:6,bai:21,ch:5,sim:'gapgiay',
  moTa:'Trục đối xứng của một hình, số trục đối xứng của các hình đã học, chữ cái có trục đối xứng; có mô phỏng gấp giấy và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra hình có trục đối xứng.','Đếm được số trục đối xứng của các hình đã học.'],
  lyThuyet:[
    {t:'Trục đối xứng',
     h:`<p>Gấp hình theo đường thẳng $d$ mà hai phần <b>trùng khít</b> lên nhau thì hình <b>có trục đối xứng</b>, $d$ là trục đối xứng của hình.</p>${hai(TC,CN)}
        <p>Con bướm, chiếc lá, chữ A, tháp Eiffel nhìn từ phía trước đều có trục đối xứng.</p>`,
     saiHay:'Cho rằng đường chéo hình chữ nhật là trục đối xứng vì chia hình thành hai phần bằng nhau. Gấp theo đường chéo, hai phần <b>không trùng khít</b>.',
     hoi:{q:'Chữ cái nào có trục đối xứng?',o:['S','M','F','Z'],d:1,g:'Chữ M có trục đối xứng thẳng đứng ở giữa.'}},
    {t:'Số trục đối xứng của các hình đã học',
     h:bang(['Hình','Số trục'],[['Tam giác đều','3'],['Hình vuông','4'],['Lục giác đều','6'],['Hình chữ nhật','2'],['Hình thoi','2'],['Hình thang cân','1'],['Hình bình hành','0'],['Hình tròn','vô số']])+'<p>Chữ nhật, thoi, bình hành ở đây là các hình không đặc biệt.</p>',
     hoi:{q:'Trục đối xứng của hình thoi (không là hình vuông) là',o:['đường thẳng qua trung điểm hai cạnh đối','bốn cạnh của nó','không có','hai đường thẳng chứa hai đường chéo'],d:3,g:'Gấp theo mỗi đường chéo thì hai nửa trùng khít.'}},
    {t:'Tìm đủ các trục',
     h:`<ul><li><b>Hình chữ nhật</b>: hai đường thẳng đi qua trung điểm các cặp cạnh đối.</li><li><b>Hình thoi</b>: hai đường chéo.</li><li><b>Hình vuông</b>: có cả hai loại trên, $2 + 2 = 4$.</li><li><b>Tam giác đều</b>: mỗi đường đi qua một đỉnh và trung điểm cạnh đối diện.</li><li><b>Hình tròn</b>: mọi đường thẳng đi qua tâm.</li></ul>`,
     hoi:{q:'Tổng số trục đối xứng của hình vuông và lục giác đều là',o:['8','10','12','6'],d:1,g:'$4 + 6 = 10$.'}},
  ],
  nhoNhanh:[['Kiểm tra','Gấp lại, hai phần trùng khít'],['Đều 3, 4, 6 cạnh','Có 3, 4, 6 trục'],['Chữ nhật, thoi','2 trục'],['Bình hành','Không có trục']],
  dang:[
    {t:'Số trục đối xứng của một hình',ids:['k6-21-shape','m6f-21-axes','m6f-21-none','m6l-21-axcount','ds6x-21-axes','ds6f-21-axis','ds6l-21-axis'],
     nhan:'Hỏi hình có mấy trục, hình nào không có trục, đường nào là trục.',
     cach:['Vẽ nháp hình.','Thử gấp theo đường ngang, đường dọc, rồi hai đường chéo.','Đếm những cách gấp cho hai nửa trùng khít.'],
     vd:{de:'Vì sao hình bình hành (không là hình chữ nhật, hình thoi) không có trục đối xứng?',giai:['Gấp theo đường qua trung điểm hai cạnh đối: hai phần nghiêng lệch, không trùng.','Gấp theo đường chéo: hai cạnh kề không bằng nhau nên không trùng.','Vậy không có trục nào.']},
     sai:'Cho hình bình hành có 2 trục là hai đường chéo.'},
    {t:'Tính tổng số trục đối xứng',ids:['t6-21-axes','t6f-21-sum','t6l-21-sum'],
     nhan:'Cho hai, ba hình, hỏi tổng số trục đối xứng.',
     cach:['Ghi số trục của từng hình.','Cộng lại.'],
     vd:{de:'Tính tổng số trục đối xứng của hình thoi, tam giác đều và hình thang cân.',giai:['Hình thoi 2, tam giác đều 3, hình thang cân 1.','Tổng: $2 + 3 + 1 = 6$.']},
     sai:'Lấy số trục của hình thoi bằng 4 như hình vuông.'},
    {t:'Chữ cái có trục đối xứng',ids:['k6-21-letter','m6l-21-letter','t6x-21-letters'],
     nhan:'Cho các chữ cái in hoa, hỏi chữ nào có trục đối xứng.',
     cach:['Thử trục dọc: A, H, I, M, O, T, U, V, W, X, Y.','Thử trục ngang: B, C, D, E, H, I, K, O, X.','Không có trục: F, G, J, L, N, P, Q, R, S, Z.'],
     vd:{de:'Trong từ “HANOI”, chữ nào không có trục đối xứng?',giai:['H, A, O, I có trục dọc.','N gấp dọc hay ngang đều không trùng khít.','Chỉ có chữ N.']},
     sai:'Cho N, S, Z có trục đối xứng. Ba chữ này có <b>tâm</b> đối xứng, không có trục.'},
  ],
  giai:{'k6-21-shape':['*'],'m6f-21-axes':['*'],'m6f-21-none':['*','=>'],'m6l-21-axcount':['*'],'t6-21-axes':['*'],'t6f-21-sum':['*'],'t6l-21-sum':['*'],'k6-21-letter':['Thử gấp chữ theo đường dọc, đường ngang ở giữa.','*'],'m6l-21-letter':['Thử gấp chữ theo đường dọc, đường ngang ở giữa.','*'],'t6x-21-letters':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
