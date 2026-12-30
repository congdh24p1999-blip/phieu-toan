/* Bài học: Toán 8, Bài 37. Hình đồng dạng. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:37,ch:9,sim:'phoicanh',
  moTa:'Hình đồng dạng phối cảnh, tâm phối cảnh, hình phóng to và thu nhỏ, bản đồ, mô hình, ảnh; có mô phỏng và câu tự luyện.',
  mucTieu:['Nhận ra hai hình đồng dạng phối cảnh và tâm phối cảnh.','Tính được độ dài, chu vi, diện tích khi phóng to, thu nhỏ.','Áp dụng cho bản đồ, mô hình, ảnh chụp.'],
  lyThuyet:[
    {t:'Hình đồng dạng phối cảnh',
     h:`${phang('Tam giác A′B′C′ là hình phóng to của tam giác ABC từ tâm O',{O:[0,0],A:[1.5,1.3],B:[1.7,-.2],C:[2.4,.5],'A′':[3,2.6],'B′':[3.4,-.4],'C′':[4.8,1]},{noi:['AB','BC','CA'],dam:[['A′','B′'],['B′','C′'],['C′','A′']],mo:[['O','A′'],['O','B′'],['O','C′']],w:300,lech:{O:[-12,4],A:[-6,-11],B:[0,15],C:[4,-10],'A′':[0,-11],'B′':[4,15],'C′':[14,3]}})}
        <p>Lấy điểm $O$, trên tia $OA$ lấy $A′$ sao cho $OA′ = k*OA$, làm như vậy với mọi điểm của hình. Hình mới <b>đồng dạng phối cảnh</b> với hình cũ, $O$ là <b>tâm phối cảnh</b>.</p>
        <ul><li>$k > 1$: hình phóng to. $k < 1$: hình thu nhỏ.</li><li>Cạnh tương ứng song song hoặc nằm trên cùng một đường thẳng, $A′B′ = k*AB$.</li></ul>`,
     saiHay:'Lấy $AA′ = k*OA$. Phải đo từ tâm: $OA′ = k*OA$.',
     hoi:{q:'$O$ là tâm phối cảnh, $OA = 3$, $OA′ = 7,5$, $AB = 4$. $A′B′$ bằng',o:['8,5','10','1,6','7,5'],d:1,g:'$k = 7,5 : 3 = 2,5$ nên $A′B′ = 4*2,5 = 10$.'}},
    {t:'Hai hình đồng dạng',
     h:`<p>Hai hình <b>đồng dạng</b> nếu hình này bằng hình kia hoặc bằng một hình phóng to, thu nhỏ của hình kia. Chúng có cùng <b>hình dạng</b>, có thể khác kích thước.</p>
        <ul><li>Luôn đồng dạng: hai hình vuông, hai hình tròn, hai tam giác đều.</li><li>Chưa chắc đồng dạng: hai hình chữ nhật, hai hình thoi, hai tam giác cân.</li></ul>
        <p>Hai hình chữ nhật đồng dạng khi tỉ số chiều dài bằng tỉ số chiều rộng.</p>`,
     hoi:{q:'Hình chữ nhật 6 × 4 đồng dạng với hình chữ nhật',o:['8 × 6','12 × 10','9 × 6','7 × 5'],d:2,g:'$[6|9] = [4|6]$.'}},
    {t:'Tỉ lệ bản đồ, mô hình',
     h:`<ul><li>Tỉ lệ 1 : 50 000: 1 cm trên bản đồ là 50 000 cm = 0,5 km ngoài thực tế.</li><li>Tỉ số chu vi bằng $k$, tỉ số diện tích bằng $k^2$.</li></ul>`,
     saiHay:'Đổi đơn vị sai. 1 km = 100 000 cm.',
     hoi:{q:'Bản đồ tỉ lệ 1 : 200 000. Hai điểm cách nhau 3 cm trên bản đồ, thực tế cách nhau',o:['6 km','60 km','0,6 km','600 m'],d:0,g:'3 · 200 000 = 600 000 cm = 6 km.'}},
  ],
  nhoNhanh:[['Tâm $O$','$OA′ = k*OA$'],['Cạnh','$A′B′ = k*AB$'],['Chu vi; diện tích','$k$; $k^2$'],['Luôn đồng dạng','Hình vuông, hình tròn, tam giác đều'],['1 km','100 000 cm']],
  dang:[
    {t:'Nhận ra hình đồng dạng, tính theo tâm phối cảnh',ids:['m8-9-simfig','m8n-37-which','m8-9-homo','m8n-37-homo','ds8n-37-homo','ds8x-37-sim'],
     nhan:'Hỏi cặp hình nào luôn đồng dạng; cho tâm $O$ và tỉ số.',
     cach:['Hình luôn đồng dạng chỉ cần một số đo để xác định (cạnh hoặc bán kính).','Tính $k = [OA′|OA]$.','Độ dài mới = độ dài cũ · $k$.'],
     vd:{de:'Hình $H′$ là hình phóng to của $H$ với tâm $O$, tỉ số 3. $OB = 5$, $CD = 2$. Tính $OB′$, $C′D′$.',giai:['$OB′ = 3*5 = 15$.','$C′D′ = 3*2 = 6$.']},
     sai:'Cho rằng mọi hình chữ nhật đều đồng dạng.'},
    {t:'Bản đồ, mô hình, ảnh',ids:['m8x-37-map','m8n-37-scale','m8n-37-perim','t8x-37-ratio','t8n-37-dist','t8n-37-model','t8n-37-photo'],
     nhan:'Có tỉ lệ bản đồ, mô hình, ảnh phóng to hoặc thu nhỏ.',
     cach:['Đưa về cùng đơn vị.','Tính tỉ số $k$ từ một cặp độ dài tương ứng.','Độ dài và chu vi nhân $k$, diện tích nhân $k^2$.'],
     vd:{de:'Ảnh 9 cm × 12 cm được phóng to để cạnh ngắn dài 15 cm. Tính diện tích ảnh sau khi phóng.',giai:['$k = [15|9] = [5|3]$.','Cạnh dài: $12*[5|3] = 20$ (cm).','Diện tích: 15 · 20 = 300 (cm²).']},
     sai:'Lấy diện tích cũ nhân $k$.'},
  ],
  giai:{'m8-9-simfig':['*'],'m8n-37-which':['*'],'m8-9-homo':['*'],'m8n-37-homo':['*','=>'],'m8x-37-map':['*'],'m8n-37-scale':['*'],'m8n-37-perim':['*'],'t8x-37-ratio':['*'],'t8n-37-dist':['*'],'t8n-37-model':['*'],'t8n-37-photo':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
