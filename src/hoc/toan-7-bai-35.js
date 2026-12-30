/* Bài học: Toán 7, Bài 35. Sự đồng quy của ba đường trung trực, ba đường cao. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang,bang}=require('./hinh.js');
const A=[1.4,2.6],B=[0,0],C=[3.6,0],k=(p,q,t=.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],
  chan=(P,X,Y)=>{const u=[Y[0]-X[0],Y[1]-X[1]],t=((P[0]-X[0])*u[0]+(P[1]-X[1])*u[1])/(u[0]**2+u[1]**2);return k(X,Y,t)},O=[1.8,.7077];
module.exports=bai({
  mon:'toan',lop:7,bai:35,ch:9,sim:'trucam',
  moTa:'Ba đường trung trực, điểm cách đều ba đỉnh, ba đường cao và trực tâm của tam giác; có mô phỏng và câu tự luyện chấm máy.',
  mucTieu:['Biết giao điểm ba đường trung trực cách đều ba đỉnh.','Vẽ được đường cao, xác định trực tâm trong từng loại tam giác.','Phân biệt được bốn loại đường và bốn giao điểm trong tam giác.'],
  lyThuyet:[
    {t:'Ba đường trung trực',
     h:`<p>Đường trung trực của một cạnh gọi là <b>đường trung trực của tam giác</b>.</p>
        ${phang('Ba đường trung trực của tam giác ABC cắt nhau tại O',{A,B,C,M:k(B,C),N:k(C,A),P:k(A,B),O},{noi:['AB','BC','CA'],mo:['OM','ON','OP'],dam:['OA','OB','OC'],vuong:['OMC','ONC','OPB'],lech:{O:[14,13],M:[0,17],N:[14,-4],P:[-14,-4]},w:240})}
        <p>Ba đường trung trực cùng đi qua một điểm $O$. Điểm này <b>cách đều ba đỉnh</b>: $OA = OB = OC$.</p>`,
     saiHay:'Nghĩ $O$ luôn nằm trong tam giác. Tam giác vuông thì $O$ là <b>trung điểm cạnh huyền</b>, tam giác tù thì $O$ nằm ngoài.',
     hoi:{q:'$O$ là giao điểm ba đường trung trực, $OA = 6$ cm. $OB + OC$ bằng',o:['6 cm','12 cm','3 cm','18 cm'],d:1,g:'$OB = OC = OA = 6$ cm.'}},
    {t:'Ba đường cao, trực tâm',
     h:`<p><b>Đường cao</b> của tam giác là đoạn vuông góc kẻ từ một đỉnh đến <b>đường thẳng</b> chứa cạnh đối diện.</p>
        ${phang('Ba đường cao AD, BE, CF cắt nhau tại trực tâm H',{A,B,C,D:chan(A,B,C),E:chan(B,C,A),F:chan(C,A,B),H:[1.4,1.1846]},{noi:['AB','BC','CA'],dam:['AD','BE','CF'],vuong:['ADC','BEC','CFB'],lech:{H:[15,-9],D:[0,17],E:[15,-3],F:[-13,-5]},w:240})}
        <p>Ba đường cao (hay phần kéo dài) cùng đi qua một điểm $H$, gọi là <b>trực tâm</b>.</p>${bang(['Tam giác','Vị trí trực tâm'],[['Nhọn','nằm trong tam giác'],['Vuông','trùng đỉnh góc vuông'],['Tù','nằm ngoài tam giác']])}`,
     saiHay:'Tam giác tù: vẽ đường cao từ đỉnh góc nhọn vào trong tam giác. Phải <b>kéo dài</b> cạnh đối diện rồi mới hạ vuông góc.',
     hoi:{q:'Tam giác $ABC$ vuông tại $B$. Trực tâm là',o:['trung điểm $AC$','điểm nằm trong tam giác','đỉnh $B$','đỉnh $A$'],d:2,g:'$AB$, $CB$ chính là hai đường cao, cắt nhau tại $B$.'}},
    {t:'Bốn điểm đặc biệt',
     h:`${bang(['Đường','Giao điểm'],[['Trung tuyến','trọng tâm, cách đỉnh $[2|3]$ trung tuyến'],['Phân giác','cách đều ba <b>cạnh</b>'],['Trung trực','cách đều ba <b>đỉnh</b>'],['Đường cao','trực tâm']])}
        <p>Tam giác cân tại $A$: trung tuyến, phân giác, đường cao từ $A$ và trung trực của $BC$ nằm trên cùng một đường thẳng. Tam giác đều: bốn điểm trùng nhau.</p>`,
     hoi:{q:'Muốn đặt trạm xăng cách đều ba thị trấn không thẳng hàng, chọn giao điểm của ba đường',o:['trung tuyến','phân giác','cao','trung trực'],d:3,g:'Ba thị trấn là ba đỉnh, cần điểm cách đều ba đỉnh.'}},
  ],
  nhoNhanh:[['Trung trực','Giao điểm cách đều ba đỉnh'],['Đường cao','Giao điểm là trực tâm'],['Tam giác vuông','Trực tâm: đỉnh góc vuông; $O$: trung điểm cạnh huyền'],['$BH ⊥ AC$','$H$ là trực tâm thì $BH$ vuông góc với $AC$']],
  dang:[
    {t:'Gọi tên, tính chất các đường và giao điểm',ids:['m7x-35-name','m7i-35-o','m7i-35-hpos','m7i-35-alt','m7-9-concur','m7-9-def','ds7x-35-conc'],
     nhan:'Hỏi tên giao điểm, tính chất, vị trí của trực tâm.',
     cach:['Xác định đang nói về loại đường nào.','Nhớ cặp: phân giác với cạnh, trung trực với đỉnh.','Vị trí $H$ phụ thuộc góc lớn nhất.'],
     vd:{de:'Tam giác có ba góc 30°, 40°, 110°. Trực tâm nằm ở đâu?',giai:['Có góc 110° nên là tam giác tù.','Trực tâm nằm ngoài tam giác.']},
     sai:'Lẫn “cách đều ba cạnh” với “cách đều ba đỉnh”.'},
    {t:'Tính độ dài, góc với giao điểm ba trung trực',ids:['t7x-35-circ','t7i-35-aob','ds7r-35-right'],
     nhan:'Cho $O$ là giao điểm ba đường trung trực.',
     cach:['Viết $OA = OB = OC$.','Các tam giác $OAB$, $OBC$, $OCA$ cân tại $O$.','Tam giác vuông: $O$ là trung điểm cạnh huyền.'],
     vd:{de:'$O$ là giao điểm ba đường trung trực của tam giác nhọn $ABC$, $∠OBC = 25°$. Tính $∠BOC$.',giai:['$OB = OC$ nên $∠OCB = ∠OBC = 25°$.','$∠BOC = 180° - 2*25° = 130°$.']},
     sai:'Coi $OB$ là phân giác của góc $B$.'},
    {t:'Tính góc với đường cao, trực tâm',ids:['t7r-35-hbc','t7i-35-bhc','ds7i-35-iso'],
     nhan:'Cho $H$ là trực tâm, các đường cao; hỏi góc.',
     cach:['Tìm tam giác vuông tạo bởi đường cao.','Hai góc nhọn của tam giác vuông có tổng 90°.','Dùng góc đối đỉnh, tổng góc nếu cần.'],
     vd:{de:'Tam giác nhọn $ABC$ có $∠B = 65°$, trực tâm $H$. Tính $∠HAB$.',giai:['$AH ⊥ BC$ tại $D$, tam giác $ABD$ vuông tại $D$.','$∠HAB = 90° - 65° = 25°$.']},
     sai:'Lấy $∠HAB$ bằng nửa góc $A$. Đường cao không phải phân giác.'},
  ],
  giai:{'m7x-35-name':['*','=>'],'m7i-35-o':['*','=>'],'m7i-35-hpos':['*','=>'],'m7i-35-alt':['*','=>'],'t7x-35-circ':['*'],'t7i-35-aob':['*'],'t7r-35-hbc':['*'],'t7i-35-bhc':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
