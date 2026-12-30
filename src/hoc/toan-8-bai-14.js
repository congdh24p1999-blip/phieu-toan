/* Bài học: Toán 8, Bài 14. Hình thoi và hình vuông. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang}=require('./hinh.js');
const T={A:[-2.1,0],B:[0,1.4],C:[2.1,0],D:[0,-1.4],O:[0,0]};
module.exports=bai({
  mon:'toan',lop:8,bai:14,ch:3,sim:'tugiacdb',
  moTa:'Hình thoi, hình vuông: tính chất đường chéo, dấu hiệu nhận biết, so sánh các tứ giác đặc biệt, mô phỏng đổi hình; có câu tự luyện.',
  mucTieu:['Nhớ tính chất đường chéo của hình thoi, hình vuông.','Phân biệt được các tứ giác đặc biệt.','Tính góc, cạnh trong hình thoi và hình vuông.'],
  lyThuyet:[
    {t:'Hình thoi',
     h:`<p><b>Hình thoi</b> là tứ giác có bốn cạnh bằng nhau. Hình thoi là hình bình hành nên có đủ tính chất của hình bình hành. Ngoài ra:</p>${phang('Hình thoi ABCD, hai đường chéo vuông góc tại O',T,{noi:['AB','BC','CD','DA'],dam:['AC','BD'],vuong:['BOC'],w:230,lech:{O:[-10,-12]}})}
        <ul><li>hai đường chéo <b>vuông góc</b> với nhau;</li><li>mỗi đường chéo là <b>đường phân giác</b> của hai góc ở hai đầu.</li></ul>`,
     saiHay:'Cho rằng hai đường chéo của hình thoi bằng nhau.',
     hoi:{q:'Hình thoi $ABCD$ có ∠BAD = 60°. Số đo ∠BAC là',o:['60°','30°','120°','90°'],d:1,g:'$AC$ là phân giác của ∠BAD nên ∠BAC = 30°.'}},
    {t:'Hình vuông',
     h:`<p><b>Hình vuông</b> là tứ giác có bốn góc vuông và bốn cạnh bằng nhau. Hình vuông vừa là hình chữ nhật vừa là hình thoi.</p>${phang('Hình vuông ABCD với hai đường chéo',{A:[0,2.4],B:[2.4,2.4],C:[2.4,0],D:[0,0],O:[1.2,1.2]},{noi:['AB','BC','CD','DA'],dam:['AC','BD'],vuong:['COB'],w:190,lech:{O:[0,-15]}})}
        <p>Hai đường chéo bằng nhau, vuông góc, cắt nhau tại trung điểm mỗi đường và là phân giác các góc: đường chéo tạo với cạnh góc 45°.</p>`,
     hoi:{q:'Hình vuông $ABCD$ có $O$ là giao điểm hai đường chéo. Khẳng định nào <b>sai</b>?',o:['$OA = OB$','∠OAB = 45°','$AC ⊥ BD$','$AC = 2*AB$'],d:3,g:'$AC = 2*OA$, còn $OA < AB$ nên $AC$ nhỏ hơn $2*AB$.'}},
    {t:'Dấu hiệu nhận biết',
     h:`<p><b>Hình bình hành</b> thành <b>hình thoi</b> khi có thêm một trong ba điều:</p>
        <ul><li>hai cạnh kề bằng nhau;</li><li>hai đường chéo vuông góc;</li><li>một đường chéo là phân giác của một góc.</li></ul>
        <p><b>Hình chữ nhật</b> thành <b>hình vuông</b> khi có thêm:</p>
        <ul><li>hai cạnh kề bằng nhau, hoặc hai đường chéo vuông góc, hoặc một đường chéo là phân giác của một góc.</li></ul>
        <p><b>Hình thoi</b> thành <b>hình vuông</b> khi có thêm:</p>
        <ul><li>một góc vuông, hoặc hai đường chéo bằng nhau.</li></ul>`,
     saiHay:'“Tứ giác có hai đường chéo vuông góc là hình thoi” là sai, phải là hình bình hành có hai đường chéo vuông góc.',
     hoi:{q:'Hình chữ nhật có hai đường chéo vuông góc là',o:['hình thang vuông','hình vuông','chỉ là hình thoi','chưa kết luận được'],d:1,g:'Vừa là hình chữ nhật vừa có hai đường chéo vuông góc nên là hình vuông.'}},
    {t:'So sánh hai đường chéo',
     h:`<ul><li><b>Hình thang cân:</b> bằng nhau.</li><li><b>Hình bình hành:</b> cắt nhau tại trung điểm mỗi đường.</li><li><b>Hình chữ nhật:</b> cắt nhau tại trung điểm mỗi đường và bằng nhau.</li><li><b>Hình thoi:</b> cắt nhau tại trung điểm mỗi đường và vuông góc.</li><li><b>Hình vuông:</b> có cả ba điều trên.</li></ul>`,
     hoi:{q:'Hai đường chéo cắt nhau tại trung điểm mỗi đường, bằng nhau, nhưng không vuông góc. Đó là hình',o:['bình hành thường','thoi','chữ nhật','vuông'],d:2,g:'Cắt nhau tại trung điểm và bằng nhau là hình chữ nhật; không vuông góc nên không phải hình vuông.'}},
  ],
  nhoNhanh:[['Hình thoi','Đường chéo vuông góc, là phân giác'],['Hình vuông','Có mọi tính chất của chữ nhật và thoi'],['Bình hành thành thoi','Hai cạnh kề bằng nhau hoặc đường chéo vuông góc'],['Chữ nhật thành vuông','Hai cạnh kề bằng nhau hoặc đường chéo vuông góc'],['Thoi có góc 60°','Tách thành hai tam giác đều']],
  dang:[
    {t:'Tính góc, cạnh',ids:['c3-rhombus-angle','tln-c3-rhomb','t8p-14-angle','t8p-14-oab','ds-rhombus','ds8p-14-sq'],
     nhan:'Cho một góc hoặc cạnh của hình thoi, hỏi góc với đường chéo, độ dài đường chéo.',
     cach:['Hai góc kề một cạnh bù nhau.','Đường chéo chia đôi góc.','Hình thoi có góc 60°: đường chéo ngắn bằng cạnh.'],
     vd:{de:'Hình thoi $ABCD$ có cạnh 5 cm, ∠ABC = 120°. Tính ∠BAC và $BD$.',hinh:phang('Hình thoi ABCD có góc B bằng 120 độ',{A:[-1.732,0],B:[0,1],C:[1.732,0],D:[0,-1]},{noi:['AB','BC','CD','DA'],dam:['AC','BD'],goc:[['ABC','',16]],w:220}),
         giai:['∠BAD = 180° − 120° = 60°.','$AC$ là phân giác nên ∠BAC = 30°.','Tam giác $ABD$ có $AB = AD$ và góc 60° nên đều: $BD = 5$ cm.']},
     sai:'Lấy cả góc của hình thoi mà quên chia đôi.'},
    {t:'Nhận biết hình, chứng minh (phần chứng minh em tự làm)',ids:['c3-prop','c3-stmt-true','c3-stmt-false','m8l-14-sq','ds8n2-13-rect'],
     nhan:'Hỏi khẳng định đúng, sai về các tứ giác, hoặc hỏi tứ giác là hình gì.',
     cach:['Xem câu bắt đầu bằng “tứ giác” hay “hình bình hành”, “hình chữ nhật”.','Đối chiếu với các dấu hiệu nhận biết.','Nghi ngờ thì thử vẽ một hình không thoả mãn kết luận.','Bài chứng minh: chứng minh hình bình hành trước, rồi thêm điều kiện.'],
     vd:{de:'Hình chữ nhật $ABCD$ có $M$, $N$, $P$, $Q$ lần lượt là trung điểm $AB$, $BC$, $CD$, $DA$. Chứng minh $MNPQ$ là hình thoi.',hinh:phang('Hình chữ nhật ABCD và tứ giác MNPQ nối bốn trung điểm',{A:[0,2.4],B:[3.8,2.4],C:[3.8,0],D:[0,0],M:[1.9,2.4],N:[3.8,1.2],P:[1.9,0],Q:[0,1.2]},{noi:['AB','BC','CD','DA'],dam:['MN','NP','PQ','QM'],w:240}),
         giai:['Bốn tam giác vuông $AMQ$, $BMN$, $CPN$, $DPQ$ có các cạnh góc vuông bằng nửa chiều dài và nửa chiều rộng.','Chúng bằng nhau (hai cạnh góc vuông) nên $MQ = MN = PN = PQ$.','$MNPQ$ có bốn cạnh bằng nhau nên là hình thoi.']},
     sai:'Chọn “tứ giác có hai đường chéo bằng nhau là hình chữ nhật”.'},
  ],
  giai:{
    'c3-prop':['*'],'c3-rhombus-angle':['*'],'tln-c3-rhomb':['*'],'t8p-14-angle':['*'],'t8p-14-oab':['*'],
    'c3-stmt-true':['Đối chiếu từng khẳng định với tính chất hai đường chéo và các dấu hiệu nhận biết.','*'],'c3-stmt-false':['Đối chiếu từng khẳng định với tính chất hai đường chéo và các dấu hiệu nhận biết.','*'],
    'm8l-14-sq':['Hình vuông: hình chữ nhật có hai cạnh kề bằng nhau (hoặc hai đường chéo vuông góc), hình thoi có một góc vuông (hoặc hai đường chéo bằng nhau).','Các phương án còn lại thiếu điều kiện, chỉ mới ra hình bình hành, hình chữ nhật hoặc hình thoi.'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
