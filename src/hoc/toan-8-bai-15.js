/* Bài học: Toán 8, Bài 15. Định lí Thalès trong tam giác. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const TG={A:[1.5,3],B:[0,0],C:[4,0],M:[.9,1.8],N:[2.5,1.8]},V={noi:['AB','AC'],dam:['MN','BC'],w:230,lech:{M:[-15,-2],N:[15,-2]}};
module.exports=bai({
  mon:'toan',lop:8,bai:15,ch:4,sim:'thales',
  moTa:'Đoạn thẳng tỉ lệ, định lí Thalès, định lí Thalès đảo, tính độ dài và đo khoảng cách thực tế; có mô phỏng và câu tự luyện.',
  mucTieu:['Viết đúng các tỉ lệ thức khi có đường thẳng song song với một cạnh.','Tính được độ dài đoạn thẳng, giải được bài toán đo khoảng cách.','Dùng định lí đảo để chứng minh hai đường thẳng song song.'],
  lyThuyet:[
    {t:'Tỉ số của hai đoạn thẳng',
     h:`<p>Tỉ số của hai đoạn thẳng là tỉ số độ dài của chúng, <b>đo cùng một đơn vị</b>. Ví dụ $AB = 3$ cm, $CD = 5$ cm thì $[AB|CD] = [3|5]$.</p>
        <p>$AB$ và $CD$ <b>tỉ lệ</b> với $A′B′$ và $C′D′$ nếu $[AB|CD] = [A′B′|C′D′]$.</p>`,
     saiHay:'Lấy tỉ số khi hai độ dài khác đơn vị, chẳng hạn 2 dm và 5 cm viết thành 2 : 5. Đổi ra phải là 20 : 5 = 4.',
     hoi:{q:'$AB = 4$ dm, $CD = 20$ cm. Tỉ số $[AB|CD]$ bằng',o:['$[1|5]$','2','$[1|2]$','5'],d:1,g:'4 dm = 40 cm, 40 : 20 = 2.'}},
    {t:'Định lí Thalès',
     h:`<p>Đường thẳng <b>song song với một cạnh</b> và cắt hai cạnh còn lại của tam giác thì định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.</p>${phang('Tam giác ABC có MN song song với BC',TG,V)}
        <p>$MN ∥ BC$ thì $[AM|AB] = [AN|AC]$, $[AM|MB] = [AN|NC]$, $[MB|AB] = [NC|AC]$.</p>
        <p>Cách nhớ: hai vế viết theo cùng một kiểu, “trên : dưới” với “trên : dưới”, “trên : cả” với “trên : cả”.</p>`,
     saiHay:'Viết lệch kiểu: $[AM|MB] = [AN|AC]$. Một bên là “trên : dưới”, bên kia là “trên : cả”.',
     hoi:{q:'$MN ∥ BC$, $AM = 2$, $MB = 3$, $AN = 4$. Độ dài $NC$ là',o:['5','6','$[8|3]$','10'],d:1,g:'$[AM|MB] = [AN|NC]$ nên $NC = 4*3 : 2 = 6$.'}},
    {t:'Tỉ số có cả cạnh song song',
     h:`<p>Khi $MN ∥ BC$, đoạn $MN$ cũng theo cùng tỉ số:</p><p style="text-align:center;font-size:1.1em">$[AM|AB] = [AN|AC] = [MN|BC]$</p>
        <p>Lưu ý: tỉ số với $MN$, $BC$ phải đi cùng <b>$AM : AB$</b> (phần trên so với cả cạnh), không đi cùng $AM : MB$.</p>`,
     saiHay:'$[MN|BC] = [AM|MB]$. Khi $M$ là trung điểm, $AM : MB = 1$ mà $MN$ chỉ bằng nửa $BC$.',
     hoi:{q:'$MN ∥ BC$, $AM = 2$, $MB = 3$, $BC = 10$. Độ dài $MN$ là',o:['4','$[20|3]$','6','5'],d:0,g:'$AB = 5$, $[MN|10] = [2|5]$ nên $MN = 4$.'}},
    {t:'Định lí Thalès đảo',
     h:`<p>Nếu $M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$ và $[AM|MB] = [AN|NC]$ thì <b>$MN ∥ BC$</b>.</p>
        <p>Muốn chứng minh song song: tính hai tỉ số rồi so sánh.</p>`,
     hoi:{q:'$AM = 3$, $MB = 6$, $AN = 4$. $NC$ bằng bao nhiêu thì $MN ∥ BC$?',o:['7','2','8','12'],d:2,g:'Cần $[4|NC] = [3|6]$ nên $NC = 8$.'}},
  ],
  nhoNhanh:[['Trên : dưới','$[AM|MB] = [AN|NC]$'],['Trên : cả','$[AM|AB] = [AN|AC] = [MN|BC]$'],['Đảo','Hai tỉ số bằng nhau thì song song'],['Trước khi lập tỉ số','Đổi về cùng đơn vị']],
  dang:[
    {t:'Tính độ dài',ids:['c4-thales','m8p-15-whole','t8l-15-nc','tln-c4-thales','tln-c4-ratio','t8x-15-lake','c4-prop','ds-thales','ds8p-15-ratio'],
     nhan:'Có một đường thẳng song song với một cạnh, cho ba độ dài, hỏi độ dài thứ tư.',
     cach:['Xem đề cho phần dưới ($MB$) hay cả cạnh ($AB$).','Chọn tỉ lệ thức cùng kiểu, có chứa đoạn cần tìm.','Đoạn cần tìm nằm trên cạnh song song thì dùng $[AM|AB] = [MN|BC]$.','Nhân chéo rồi tính.'],
     vd:{de:'Tam giác $ABC$ có $MN ∥ BC$, $AM = 4$ cm, $MB = 2$ cm, $BC = 9$ cm. Tính $MN$.',hinh:phang('Tam giác ABC, MN song song BC',{A:[1.5,3],B:[0,0],C:[4,0],M:[.5,1],N:[3.17,1]},V),
         giai:['$AB = 4 + 2 = 6$ (cm).','$[MN|BC] = [AM|AB] = [4|6] = [2|3]$.','$MN = 9*2 : 3 = 6$ (cm).']},
     sai:'Dùng $AM : MB$ cho $MN : BC$.'},
    {t:'Chứng minh, nhận biết song song',ids:['m8p-15-rev'],
     nhan:'Cho đủ độ dài trên hai cạnh, hỏi $MN$ có song song với $BC$ không.',
     cach:['Tính hai tỉ số cùng kiểu trên hai cạnh.','Rút gọn rồi so sánh.','Bằng nhau thì song song theo định lí Thalès đảo.'],
     vd:{de:'$AM = 3$ cm, $AB = 7,5$ cm, $AN = 4$ cm, $NC = 6$ cm. Hỏi $MN ∥ BC$ không?',giai:['$MB = 7,5 − 3 = 4,5$ (cm).','$[AM|MB] = [3|4,5] = [2|3]$, $[AN|NC] = [4|6] = [2|3]$.','Hai tỉ số bằng nhau nên $MN ∥ BC$.']},
     sai:'So sánh $AM : AB$ với $AN : NC$.'},
    {t:'Tìm x, kẻ thêm đường song song',ids:['t8n2-15-eq','t8n2-15-pgram'],
     nhan:'Độ dài chứa ẩn, hoặc có nhiều đường song song trong một hình.',
     cach:['Lập tỉ lệ thức rồi nhân chéo để ra phương trình.','Có hai cặp cạnh song song thì chú ý hình bình hành: các cạnh đối bằng nhau.'],
     vd:{de:'$DE ∥ BC$, $AD = x$, $DB = x + 3$, $AE = 2$, $EC = 5$. Tìm $x$.',giai:['$[x|x + 3] = [2|5]$.','$5x = 2(x + 3)$, tức là $5x = 2x + 6$.','$3x = 6$ nên $x = 2$.']},
     sai:'Nhân chéo mà quên ngoặc: $5x = 2x + 3$.'},
  ],
  giai:{
    'c4-thales':['*'],'m8p-15-whole':['*'],'t8l-15-nc':['*'],'t8x-15-lake':['*'],'c4-prop':['*'],'m8p-15-rev':['*'],'t8n2-15-eq':['*'],'t8n2-15-pgram':['*'],'tln-c4-ratio':['*'],
    'tln-c4-thales':[['chu vi',['Đoạn nối trung điểm hai cạnh song song và bằng nửa cạnh thứ ba (tỉ số Thalès bằng $[1|2]$).','*']],['',['*']]],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
