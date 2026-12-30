/* Bài học: Toán 8, Bài 33. Hai tam giác đồng dạng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:33,ch:9,
  moTa:'Hai tam giác đồng dạng, tỉ số đồng dạng, tính cạnh, góc, chu vi; đường thẳng song song tạo tam giác đồng dạng; có câu tự luyện.',
  mucTieu:['Viết đúng thứ tự đỉnh, đọc đúng cạnh và góc tương ứng.','Tính được cạnh, góc, chu vi từ tỉ số đồng dạng.','Nhận ra tam giác đồng dạng khi có đường thẳng song song.'],
  lyThuyet:[
    {t:'Định nghĩa',
     h:`<p>$△A′B′C′ ∽ △ABC$ nếu:</p><ul><li>∠A′ = ∠A, ∠B′ = ∠B, ∠C′ = ∠C;</li><li>$[A′B′|AB] = [B′C′|BC] = [A′C′|AC] = k$.</li></ul>${phang('Tam giác nhỏ A′B′C′ đồng dạng với tam giác lớn ABC',{A:[1.2,2.4],B:[0,0],C:[3.2,0],'A′':[4.8,1.2],'B′':[4.2,0],'C′':[5.8,0]},{noi:['AB','BC','CA'],dam:[['A′','B′'],['B′','C′'],['C′','A′']],w:310,chu:[[2.2,-.42,''],[.3,1.35,'6'],[1.6,-.35,'8'],[4.2,.75,'3'],[5,-.35,'4']],lech:{A:[0,-11],B:[-9,12],C:[9,12],'A′':[0,-11],'B′':[-8,13],'C′':[8,13]}})}
        <p>$k$ là <b>tỉ số đồng dạng</b> của $△A′B′C′$ với $△ABC$. Trong hình $k = [3|6] = [1|2]$.</p>`,
     saiHay:'Viết sai thứ tự đỉnh. Thứ tự đỉnh cho biết đỉnh nào ứng với đỉnh nào, cạnh nào ứng với cạnh nào.',
     hoi:{q:'$△ABC ∽ △MNP$. Cạnh tương ứng với $BC$ là',o:['$MN$','$NP$','$MP$','$AC$'],d:1,g:'$B$ ứng với $N$, $C$ ứng với $P$.'}},
    {t:'Tính chất',
     h:`<ul><li>Hai tam giác bằng nhau thì đồng dạng với tỉ số 1.</li><li>$△A′B′C′ ∽ △ABC$ theo tỉ số $k$ thì $△ABC ∽ △A′B′C′$ theo tỉ số $[1|k]$.</li><li>Đồng dạng với tỉ số $k_1$ rồi $k_2$ thì tỉ số chung là $k_1*k_2$.</li><li>Tỉ số chu vi bằng $k$.</li></ul>`,
     saiHay:'Cho rằng góc cũng nhân với $k$. Góc tương ứng luôn <b>bằng nhau</b>.',
     hoi:{q:'$△ABC ∽ △DEF$ theo tỉ số $[2|5]$. $△DEF ∽ △ABC$ theo tỉ số',o:['$[2|5]$','$[5|2]$','$[4|25]$','1'],d:1,g:'Đổi vai trò hai tam giác thì tỉ số nghịch đảo.'}},
    {t:'Đường thẳng song song với một cạnh',
     h:`<p>Một đường thẳng cắt hai cạnh của tam giác và <b>song song</b> với cạnh thứ ba thì tạo ra một tam giác mới <b>đồng dạng</b> với tam giác đã cho.</p>${phang('MN song song với BC trong tam giác ABC',{A:[1.6,3],B:[0,0],C:[4,0],M:[.96,1.8],N:[2.56,1.8]},{noi:['AB','BC','CA'],dam:['MN'],lech:{M:[-14,2],N:[14,2]}})}
        <p>$MN ∥ BC$ thì $△AMN ∽ △ABC$, nên $[AM|AB] = [AN|AC] = [MN|BC]$. Định lí vẫn đúng khi đường thẳng cắt phần kéo dài của hai cạnh.</p>`,
     saiHay:'Viết $[MN|BC] = [AM|MB]$. Phải là $[AM|AB]$.',
     hoi:{q:'$MN ∥ BC$, $AM = 2$, $AB = 5$, $BC = 10$. $MN$ bằng',o:['5','2,5','4','25'],d:2,g:'$[MN|10] = [2|5]$ nên $MN = 4$.'}},
  ],
  nhoNhanh:[['Đồng dạng','Góc bằng nhau, cạnh tỉ lệ'],['Thứ tự đỉnh','Cho biết đỉnh, cạnh tương ứng'],['Tỉ số chu vi','Bằng $k$'],['Đổi vai trò','Tỉ số thành $[1|k]$'],['$MN ∥ BC$','$△AMN ∽ △ABC$']],
  dang:[
    {t:'Tỉ số đồng dạng, góc, tính chất',ids:['m8-9-ratio','m8r-33-sym','m8-9-angle','ds8-9-sim'],
     nhan:'Cho hai tam giác đồng dạng, hỏi tỉ số, góc, thứ tự đỉnh.',
     cach:['Viết các cặp đỉnh tương ứng theo thứ tự.','Tỉ số: cạnh của tam giác viết trước chia cho cạnh của tam giác viết sau.','Góc tương ứng bằng nhau, góc còn lại lấy 180° trừ đi.'],
     vd:{de:'$△ABC ∽ △DEF$, ∠A = 50°, ∠E = 70°. Tính ∠C.',giai:['∠B = ∠E = 70°.','∠C = 180° − 50° − 70° = 60°.']},
     sai:'Lấy tỉ số ngược: cạnh của tam giác viết sau chia cho cạnh của tam giác viết trước.'},
    {t:'Tính cạnh, chu vi',ids:['m8-9-sides','m8-9-perim','t8-9-sim','t8n-33-side','t8n-33-chain','ds8-9-ratio','ds8r-33-ratio'],
     nhan:'Cho tỉ số đồng dạng và một số cạnh hoặc chu vi.',
     cach:['Viết dãy tỉ số bằng nhau theo cạnh tương ứng.','Thay số, tính cạnh chưa biết.','Tỉ số chu vi bằng tỉ số đồng dạng.'],
     vd:{de:'$△ABC ∽ △MNP$, $AB = 4$, $BC = 6$, $CA = 8$, $MN = 6$. Tính chu vi tam giác $MNP$.',giai:['Tỉ số $[MN|AB] = [6|4] = 1,5$.','Chu vi $△ABC$: 4 + 6 + 8 = 18.','Chu vi $△MNP$: 18 · 1,5 = 27.']},
     sai:'Cộng thêm phần chênh lệch (6 − 4 = 2) vào từng cạnh.'},
    {t:'Đường thẳng song song',ids:['m8-9-par'],
     nhan:'Có $MN ∥ BC$ với $M$ trên $AB$, $N$ trên $AC$.',
     cach:['Từ song song suy ra $△AMN ∽ △ABC$.','Lập tỉ số $[AM|AB] = [AN|AC] = [MN|BC]$.'],
     vd:{de:'Tam giác $ABC$ có $MN ∥ BC$, $AM = 3$, $MB = 6$, $BC = 12$. Tính $MN$.',giai:['$AB = 3 + 6 = 9$.','$△AMN ∽ △ABC$ nên $[MN|12] = [3|9]$.','$MN = 4$.']},
     sai:'Dùng $MB$ thay cho $AB$.'},
  ],
  giai:{'m8-9-ratio':['*'],'m8r-33-sym':['*','=>'],'m8-9-angle':['*'],'m8-9-sides':['*'],'m8-9-perim':['*'],'t8-9-sim':['*'],'t8n-33-side':['*'],'t8n-33-chain':['*'],'m8-9-par':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
