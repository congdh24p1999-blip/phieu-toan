/* Bài học: Toán 7, Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{phang,bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:31,ch:9,
  moTa:'Góc đối diện cạnh lớn hơn thì lớn hơn và ngược lại; so sánh cạnh, góc, tìm cạnh lớn nhất của tam giác; tự luyện chấm máy.',
  mucTieu:['Xác định đúng góc đối diện với cạnh, cạnh đối diện với góc.','So sánh các góc khi biết cạnh, các cạnh khi biết góc.','Biết cạnh lớn nhất trong tam giác vuông, tam giác tù.'],
  lyThuyet:[
    {t:'Cạnh và góc đối diện',
     h:`${phang('Tam giác ABC với cạnh đối diện và góc đối diện',{A:[.9,1.9],B:[0,0],C:[3.4,0]},{noi:['AB','AC'],dam:['BC'],goc:[['BAC','',18]],w:220})}
        <p>Trong tam giác $ABC$: đối diện với góc $A$ là cạnh $BC$; đối diện với góc $B$ là cạnh $AC$; đối diện với góc $C$ là cạnh $AB$.</p>
        <p>Mẹo: cạnh đối diện với góc $A$ là cạnh <b>không có chữ $A$</b>.</p>`,
     hoi:{q:'Trong tam giác $MNP$, góc đối diện với cạnh $MP$ là',o:['$∠M$','$∠N$','$∠P$','$∠M$ và $∠P$'],d:1,g:'$MP$ không có chữ $N$.'}},
    {t:'Hai định lí',
     h:`<ul><li><b>Định lí 1.</b> Góc đối diện với cạnh lớn hơn là góc lớn hơn: $AC > AB$ thì $∠B > ∠C$.</li><li><b>Định lí 2.</b> Cạnh đối diện với góc lớn hơn là cạnh lớn hơn: $∠B > ∠C$ thì $AC > AB$.</li></ul>
        <p>Vì vậy thứ tự ba cạnh cũng là thứ tự ba góc đối diện.</p>`,
     saiHay:'So sánh góc <b>kề</b> cạnh thay vì góc đối diện: thấy $AB$ lớn nhất rồi trả lời góc $A$ lớn nhất. Đúng phải là góc $C$.',
     hoi:{q:'Tam giác $ABC$ có $AB = 5$, $BC = 8$, $CA = 6$. Khi đó',o:['$∠A > ∠B > ∠C$','$∠C > ∠A > ∠B$','$∠B > ∠A > ∠C$','$∠A > ∠C > ∠B$'],d:0,g:'$BC > CA > AB$ nên các góc đối diện $∠A > ∠B > ∠C$.'}},
    {t:'Tam giác vuông, tam giác tù',
     h:`${bang(['Tam giác','Cạnh lớn nhất'],[['Vuông','cạnh huyền (đối diện góc vuông)'],['Tù','cạnh đối diện góc tù'],['Cân tại $A$, $∠A < 60°$','hai cạnh bên']])}
        <p>Lí do: góc vuông hoặc góc tù luôn là góc lớn nhất, vì tổng hai góc còn lại không quá 90°.</p>`,
     hoi:{q:'Tam giác $ABC$ có $∠B = 100°$. Cạnh lớn nhất là',o:['$AB$','$BC$','không xác định','$AC$'],d:3,g:'$∠B$ tù nên là góc lớn nhất, cạnh đối diện là $AC$.'}},
  ],
  nhoNhanh:[['Đối diện góc $A$','Cạnh $BC$ (không có chữ $A$)'],['Cạnh lớn hơn','Góc đối diện lớn hơn'],['Góc lớn hơn','Cạnh đối diện lớn hơn'],['Biết hai góc','Tính góc thứ ba trước khi so sánh']],
  dang:[
    {t:'Biết ba cạnh, so sánh các góc',ids:['m7-9-angside','m7i-31-big','m7l-31-max','ds7m-31-cmp'],
     nhan:'Cho độ dài ba cạnh, hỏi góc lớn nhất, nhỏ nhất.',
     cach:['Xếp thứ tự ba cạnh.','Thay mỗi cạnh bằng góc đối diện, giữ nguyên thứ tự.'],
     vd:{de:'Tam giác $DEF$ có $DE = 7$, $EF = 4$, $DF = 9$. Xếp ba góc theo thứ tự tăng dần.',giai:['$EF < DE < DF$.','Góc đối diện: $∠D < ∠F < ∠E$.']},
     sai:'Viết góc theo chữ đầu của cạnh.'},
    {t:'Biết góc, so sánh các cạnh',ids:['m7-9-order','m7i-31-side','m7i-31-obt','t7m-31-big','ds7-9-ang','ds7i-31-tri'],
     nhan:'Cho hai góc của tam giác, hỏi thứ tự ba cạnh.',
     cach:['Tính góc thứ ba.','Xếp thứ tự ba góc.','Thay mỗi góc bằng cạnh đối diện.'],
     vd:{de:'Tam giác $ABC$ có $∠A = 80°$, $∠B = 45°$. So sánh ba cạnh.',giai:['$∠C = 180° - 80° - 45° = 55°$.','$∠B < ∠C < ∠A$ nên $AC < AB < BC$.']},
     sai:'So sánh khi mới biết hai góc.'},
    {t:'Tính góc trong tam giác',ids:['t7-9-ang','t7m-31-iso'],
     nhan:'Ba góc tỉ lệ với ba số, hoặc tam giác có hai cạnh bằng nhau.',
     cach:['Ba góc tỉ lệ: dùng dãy tỉ số bằng nhau với tổng 180°.','Hai cạnh bằng nhau thì hai góc đối diện bằng nhau.'],
     vd:{de:'Ba góc $A$, $B$, $C$ của tam giác tỉ lệ với 2; 3; 4. Cạnh nào lớn nhất?',giai:['$[∠A|2] = [∠B|3] = [∠C|4] = [180°|9] = 20°$.','$∠C = 80°$ lớn nhất nên cạnh $AB$ lớn nhất.']},
     sai:'Tính xong góc rồi quên đổi sang cạnh đối diện.'},
  ],
  giai:{'m7-9-angside':['*'],'m7i-31-big':['*'],'m7l-31-max':['*'],'m7-9-order':['*'],'m7i-31-side':['*','=>'],'m7i-31-obt':['*','=>'],'t7m-31-big':['*'],'t7-9-ang':['*'],'t7m-31-iso':['*']},
  tuLuyen:{so:8,nlc:4,ds:2,tln:2},
});
