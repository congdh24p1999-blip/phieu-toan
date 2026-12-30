/* Bài học: Toán 8, Bài 12. Hình bình hành. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const BH={A:[1.1,2.1],B:[4.5,2.1],C:[3.4,0],D:[0,0]},O={O:[2.25,1.05]};
module.exports=bai({
  mon:'toan',lop:8,bai:12,ch:3,
  moTa:'Hình bình hành: tính chất về cạnh, góc, đường chéo, năm dấu hiệu nhận biết, cách tính và cách trình bày chứng minh; có câu tự luyện.',
  mucTieu:['Nhớ tính chất về cạnh, góc, đường chéo của hình bình hành.','Chọn đúng dấu hiệu để chứng minh một tứ giác là hình bình hành.','Tính được góc, cạnh, đoạn trên đường chéo.'],
  lyThuyet:[
    {t:'Định nghĩa và tính chất',
     h:`<p><b>Hình bình hành</b> là tứ giác có các cạnh đối song song: $AB ∥ CD$, $AD ∥ BC$.</p>${phang('Hình bình hành ABCD có hai đường chéo cắt nhau tại O',{...BH,...O},{noi:['AB','BC','CD','DA'],mo:['AC','BD'],w:260,lech:{O:[0,-14]}})}
        <ul><li><b>Cạnh:</b> các cạnh đối bằng nhau, $AB = CD$, $AD = BC$.</li><li><b>Góc:</b> các góc đối bằng nhau, ∠A = ∠C, ∠B = ∠D. Hai góc kề một cạnh bù nhau.</li><li><b>Đường chéo:</b> cắt nhau tại trung điểm của mỗi đường, $OA = OC$, $OB = OD$.</li></ul>`,
     saiHay:'Cho rằng hai đường chéo của hình bình hành bằng nhau. Chúng chỉ cắt nhau tại trung điểm, còn độ dài thường khác nhau.',
     hoi:{q:'Hình bình hành $ABCD$ có ∠B = 110°. Số đo ∠C là',o:['110°','70°','80°','250°'],d:1,g:'∠B và ∠C kề cạnh $BC$ nên bù nhau: 180° − 110° = 70°.'}},
    {t:'Dấu hiệu nhận biết',
     h:`<p>Tứ giác là hình bình hành nếu có <b>một</b> trong các điều sau:</p>
        <ol><li>các cạnh đối song song;</li><li>các cạnh đối bằng nhau;</li><li>một cặp cạnh đối <b>song song và bằng nhau</b>;</li><li>các góc đối bằng nhau;</li><li>hai đường chéo cắt nhau tại trung điểm của mỗi đường.</li></ol>`,
     saiHay:'Ghép nhầm: “hai cạnh đối song song, hai cạnh đối kia bằng nhau”. Hình thang cân cũng có điều đó.',
     hoi:{q:'Tứ giác $ABCD$ nào chắc chắn là hình bình hành?',o:['$AB ∥ CD$ và $AD = BC$','$AC = BD$','$AB = CD$ và $AB ∥ CD$','∠A = ∠C = 90°'],d:2,g:'Một cặp cạnh đối vừa song song vừa bằng nhau.'}},
    {t:'Chọn dấu hiệu nào khi chứng minh',
     h:`<ul><li>Đề có <b>trung điểm của đoạn thẳng cắt nhau</b>: dùng dấu hiệu đường chéo.</li><li>Đề có sẵn một hình bình hành khác, hoặc có cạnh song song và trung điểm: dùng một cặp cạnh song song và bằng nhau.</li><li>Đề cho các đường thẳng kẻ song song: dùng các cạnh đối song song.</li><li>Đề có tam giác bằng nhau: thường ra các cạnh đối bằng nhau.</li></ul>`,
     hoi:{q:'$M$ là trung điểm chung của hai đoạn thẳng $AC$ và $BD$ (không cùng nằm trên một đường thẳng). Khi đó $ABCD$ là hình bình hành vì',o:['có các góc đối bằng nhau','có hai đường chéo cắt nhau tại trung điểm mỗi đường','có một cặp cạnh song song','có hai đường chéo bằng nhau'],d:1,g:'$AC$ và $BD$ là hai đường chéo của tứ giác $ABCD$, $M$ là trung điểm của cả hai.'}},
  ],
  nhoNhanh:[['Cạnh đối','Song song và bằng nhau'],['Góc đối','Bằng nhau'],['Góc kề một cạnh','Bù nhau'],['Đường chéo','Cắt nhau tại trung điểm mỗi đường'],['Hay dùng nhất','Một cặp cạnh đối song song và bằng nhau']],
  dang:[
    {t:'Tính góc',ids:['c3-para','m8l-12-ang','t8l-12-diff','ds-para','ds8l-12-prop'],
     nhan:'Cho một góc, hoặc hiệu, tỉ số hai góc của hình bình hành.',
     cach:['Góc đối thì bằng nhau, góc kề thì bù nhau.','Cho hiệu hai góc kề: tổng của chúng luôn là 180°.'],
     vd:{de:'Hình bình hành $ABCD$ có ∠A = 2∠B. Tính các góc.',giai:['∠A + ∠B = 180° nên 3∠B = 180°, ∠B = 60°.','∠A = 120°.','∠C = ∠A = 120°, ∠D = ∠B = 60°.']},
     sai:'Lấy hai góc kề bằng nhau.'},
    {t:'Tính độ dài, chu vi',ids:['tln-c3-len','t8l-12-perim','tln-c3-perim','m8r-12-half','ds8nc-12-pgram'],
     nhan:'Cho chu vi, một cạnh, hiệu hai cạnh, hoặc độ dài đường chéo.',
     cach:['Nửa chu vi = $AB + BC$.','Biết thêm hiệu thì dùng tổng và hiệu.','$O$ là trung điểm mỗi đường chéo nên $OA = AC : 2$.','Có tia phân giác: góc so le trong cho ra tam giác cân.'],
     vd:{de:'Hình bình hành $ABCD$ có $AB = 7$ cm, $AD = 4$ cm. Phân giác ∠A cắt $CD$ tại $E$. Tính $CE$.',hinh:phang('Hình bình hành ABCD, tia phân giác góc A cắt CD tại E',{A:[1.2,3.8],B:[8.2,3.8],C:[7,0],D:[0,0],E:[4,0]},{noi:['AB','BC','CD','DA'],dam:['AE'],goc:[['DAE','',18],['EAB','',24]],w:260}),
         giai:['$AB ∥ CD$ nên ∠DEA = ∠EAB (so le trong).','∠DAE = ∠EAB (phân giác), suy ra ∠DAE = ∠DEA: tam giác $ADE$ cân tại $D$.','$DE = AD = 4$ cm, $CD = AB = 7$ cm.','$CE = 7 − 4 = 3$ (cm).']},
     sai:'Dùng cả chu vi thay cho nửa chu vi.'},
    {t:'Nhận biết và chứng minh (phần chứng minh em tự làm)',ids:['m8l-12-sign'],
     nhan:'Hỏi tứ giác nào là hình bình hành, hoặc yêu cầu chứng minh.',
     cach:['Nhìn dữ kiện để chọn một trong năm dấu hiệu.','Chứng minh đủ các điều kiện của dấu hiệu đó.','Kết luận kèm lí do. Máy chỉ chấm câu nhận biết, bài chứng minh em viết ra vở rồi so với lời giải mẫu.'],
     vd:{de:'Cho hình bình hành $ABCD$. $E$, $F$ lần lượt là trung điểm của $AD$, $BC$. Chứng minh $BE = DF$.',hinh:phang('Hình bình hành ABCD với trung điểm E của AD, F của BC',{...BH,E:[.55,1.05],F:[3.95,1.05]},{noi:['AB','BC','CD','DA'],dam:['BE','DF'],w:250}),
         giai:['$AD ∥ BC$ và $AD = BC$ (hình bình hành).','$DE = AD : 2$, $BF = BC : 2$ nên $DE = BF$; lại có $DE ∥ BF$.','Tứ giác $BEDF$ có một cặp cạnh đối song song và bằng nhau nên là hình bình hành.','Vậy $BE = DF$ (cạnh đối).']},
     sai:'Chỉ nêu $DE = BF$ mà quên $DE ∥ BF$.'},
  ],
  bo:['c3-prop'],
  giai:{
    'c3-para':['*'],'m8l-12-ang':['*'],'t8l-12-diff':['*'],'tln-c3-len':['*'],'t8l-12-perim':['*'],'tln-c3-perim':['*'],'m8r-12-half':['*'],
    'm8l-12-sign':['Đối chiếu từng phương án với năm dấu hiệu nhận biết hình bình hành.','*','=>'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
