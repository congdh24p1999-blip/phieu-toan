/* Bài học: Toán 7, Bài 34. Sự đồng quy của ba đường trung tuyến, ba đường phân giác. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang,bang}=require('./hinh.js');
const A=[1.4,2.6],B=[0,0],C=[3.6,0],k=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],
  chan=(P,X,Y)=>{const u=[Y[0]-X[0],Y[1]-X[1]],t=((P[0]-X[0])*u[0]+(P[1]-X[1])*u[1])/(u[0]**2+u[1]**2);return k(X,Y,t)},
  I=[1.5736,.9399],d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]),a=d(B,C),b=d(C,A),c=d(A,B);
module.exports=bai({
  mon:'toan',lop:7,bai:34,ch:9,sim:'trongtam',
  moTa:'Ba đường trung tuyến và trọng tâm, ba đường phân giác và điểm cách đều ba cạnh của tam giác; có mô phỏng và tự luyện.',
  mucTieu:['Vẽ được trung tuyến, phân giác; nhận ra trọng tâm.','Dùng tỉ số $[2|3]$ để tính các đoạn trên trung tuyến.','Tính được góc tạo bởi các đường phân giác.'],
  lyThuyet:[
    {t:'Ba đường trung tuyến, trọng tâm',
     h:`<p><b>Đường trung tuyến</b> là đoạn thẳng nối một đỉnh với <b>trung điểm</b> của cạnh đối diện. Mỗi tam giác có ba đường trung tuyến.</p>
        ${phang('Ba đường trung tuyến AM, BN, CP cắt nhau tại trọng tâm G',{A,B,C,M:k(B,C),N:k(C,A),P:k(A,B),G:[5/3,2.6/3]},{noi:['AB','BC','CA'],dam:['AM'],mo:['BN','CP'],lech:{G:[15,-7],M:[0,17],N:[14,-4],P:[-14,-4]},w:240})}
        <p>Ba đường trung tuyến cùng đi qua một điểm $G$, gọi là <b>trọng tâm</b>. Trọng tâm cách mỗi đỉnh một khoảng bằng $[2|3]$ độ dài trung tuyến đi qua đỉnh ấy:</p><p>$[GA|MA] = [GB|NB] = [GC|PC] = [2|3]$.</p>`,
     saiHay:'Nhầm $GM = [2|3]AM$. Đoạn dài là đoạn nối với <b>đỉnh</b>: $GA = [2|3]AM$, $GM = [1|3]AM$, $GA = 2GM$.',
     hoi:{q:'Trung tuyến $AM = 18$ cm, $G$ là trọng tâm. $GA$ bằng',o:['6 cm','9 cm','12 cm','27 cm'],d:2,g:'$GA = [2|3]*18 = 12$ (cm).'}},
    {t:'Ba đường phân giác',
     h:`<p><b>Đường phân giác</b> từ đỉnh $A$ là đoạn thẳng từ $A$ đến cạnh đối diện, chia góc $A$ thành hai góc bằng nhau.</p>
        ${phang('Ba đường phân giác cắt nhau tại I, I cách đều ba cạnh',{A,B,C,I,D:chan(I,B,C),E:chan(I,C,A),F:chan(I,A,B)},{noi:['AB','BC','CA'],mo:['AI','BI','CI'],dam:['ID','IE','IF'],vuong:['IDC','IEC','IFB'],lech:{I:[-9,-13],D:[0,17],E:[14,-4],F:[-14,-4]},w:240})}
        <p>Ba đường phân giác cùng đi qua một điểm $I$. Điểm này <b>cách đều ba cạnh</b>: $ID = IE = IF$.</p>`,
     saiHay:'Nói $I$ cách đều ba <b>đỉnh</b>. Cách đều ba đỉnh là giao điểm ba đường trung trực (Bài 35).',
     hoi:{q:'$I$ là giao điểm ba đường phân giác, khoảng cách từ $I$ đến $AB$ là 3 cm. Khoảng cách từ $I$ đến $AC$ là',o:['3 cm','6 cm','1,5 cm','chưa tính được'],d:0,g:'$I$ cách đều ba cạnh.'}},
    {t:'Góc tạo bởi hai đường phân giác',
     h:`<p>$I$ là giao điểm các đường phân giác của tam giác $ABC$. Trong tam giác $BIC$:</p><p>$∠BIC = 180° - [∠B + ∠C|2] = 180° - [180° - ∠A|2]$.</p><p>Ví dụ $∠A = 70°$: $∠B + ∠C = 110°$ nên $∠BIC = 180° - 55° = 125°$.</p>`,
     hoi:{q:'$∠IBC = 20°$, $∠ICB = 35°$. $∠A$ bằng',o:['$125°$','$55°$','$110°$','$70°$'],d:3,g:'$∠B = 40°$, $∠C = 70°$ nên $∠A = 70°$.'}},
  ],
  nhoNhanh:[['Trọng tâm','Giao điểm ba đường trung tuyến'],['Từ đỉnh','$GA = [2|3]AM = 2GM$'],['Giao điểm ba phân giác','Cách đều ba cạnh'],['Vẽ nhanh','Chỉ cần vẽ hai đường, đường thứ ba tự đi qua']],
  dang:[
    {t:'Tính đoạn thẳng nhờ trọng tâm',ids:['m7i-34-ratio','m7-9-centroid','m7r-34-gm','t7-9-centroid','t7i-34-gm','ds7-9-center','ds7i-34-g'],
     nhan:'Biết trung tuyến hoặc một phần của nó, tính phần còn lại.',
     cach:['Chia trung tuyến thành 3 phần: đỉnh đến $G$ là 2 phần, $G$ đến trung điểm là 1 phần.','Tìm độ dài 1 phần.','Nhân lên.'],
     vd:{de:'$G$ là trọng tâm tam giác $ABC$, trung tuyến $BN$ có $GN = 2,5$ cm. Tính $BG$ và $BN$.',giai:['$GN$ là 1 phần, $BG$ là 2 phần: $BG = 5$ cm.','$BN = 3*2,5 = 7,5$ (cm).']},
     sai:'$BG = 2,5*[2|3]$.'},
    {t:'Tính chất ba đường phân giác',ids:['m7i-34-bis','m7r-34-bis','t7i-34-bic'],
     nhan:'Hỏi khoảng cách tới các cạnh, hoặc góc tại $I$.',
     cach:['Khoảng cách từ $I$ đến ba cạnh bằng nhau.','Tính góc: đổi nửa góc ra cả góc, dùng tổng 180°.'],
     vd:{de:'Tam giác $ABC$ có $∠B = 50°$, $∠C = 60°$, hai phân giác của $∠B$, $∠C$ cắt nhau tại $I$. Tính $∠BIC$ và $∠BAI$.',giai:['$∠BIC = 180° - 25° - 30° = 125°$.','$∠A = 70°$, $AI$ là phân giác của $∠A$ nên $∠BAI = 35°$.']},
     sai:'Quên chia đôi góc $B$, góc $C$.'},
    {t:'Kết hợp bất đẳng thức tam giác',ids:['ds7n5-33-side'],
     nhan:'Có hai cạnh, trung tuyến và trọng tâm trong cùng bài.',
     cach:['Tìm khoảng của cạnh thứ ba.','Dùng tỉ số trọng tâm cho từng đoạn.','Xét từng khẳng định riêng.'],
     vd:{de:'Tam giác $ABC$ có $AB = 6$, $AC = 10$, $M$ là trung điểm của $BC$. $BM$ có thể bằng 8 không?',giai:['$4 < BC < 16$ nên $2 < BM < 8$.','$BM$ không thể bằng 8.']},
     sai:'Quên chia đôi khi chuyển từ $BC$ sang $BM$.'},
  ],
  giai:{'m7i-34-ratio':['*','=>'],'m7-9-centroid':['*'],'m7r-34-gm':['*'],'t7-9-centroid':['*'],'t7i-34-gm':['*'],'m7i-34-bis':['*','=>'],'m7r-34-bis':['*'],'t7i-34-bic':['*']},
  bo:['m7-9-equi','ds7-9-stat'],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
