/* Bài học: Toán 6, Bài 19. Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,hai,bang}=require('./hinh.js');
const v=(ten,P,o={})=>phang(ten,P,{noi:['AB','BC','CD','DA'],mo:['AC','BD'],w:175,lech:{O:[0,-14]},...o});
const H1=hai(v('Hình chữ nhật ABCD',{A:[0,1.7],B:[3,1.7],C:[3,0],D:[0,0],O:[1.5,.85]},{vuong:['ADC']}),v('Hình thoi ABCD',{A:[1.5,2],B:[3,1],C:[1.5,0],D:[0,1],O:[1.5,1]},{lech:{O:[14,-12]},vuong:['AOD']}));
const H2=hai(v('Hình bình hành ABCD',{A:[.9,1.6],B:[3.3,1.6],C:[2.4,0],D:[0,0],O:[1.65,.8]}),v('Hình thang cân ABCD',{A:[.8,1.7],B:[2.2,1.7],C:[3,0],D:[0,0]},{goc:[['ADC','',16],['BCD','',16]]}));
module.exports=bai({
  mon:'toan',lop:6,bai:19,ch:4,
  moTa:'Đặc điểm cạnh, góc, đường chéo của hình chữ nhật, hình thoi, hình bình hành, hình thang cân; có hình vẽ và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra bốn hình qua cạnh, góc, đường chéo.','Tính được độ dài nhờ tính chất đường chéo, cạnh bên.'],
  lyThuyet:[
    {t:'Hình chữ nhật và hình thoi',
     h:`${H1}<ul><li><b>Hình chữ nhật</b>: bốn góc bằng 90°, các cạnh đối bằng nhau, hai đường chéo <b>bằng nhau</b> và cắt nhau tại trung điểm mỗi đường.</li><li><b>Hình thoi</b>: bốn cạnh bằng nhau, các góc đối bằng nhau, hai đường chéo <b>vuông góc</b> với nhau và cắt nhau tại trung điểm mỗi đường.</li></ul>`,
     saiHay:'Cho rằng hai đường chéo hình thoi luôn bằng nhau. Chỉ đúng khi hình thoi là hình vuông.',
     hoi:{q:'Hình chữ nhật có $AC = 10$ cm, $O$ là giao điểm hai đường chéo. $OB$ bằng',o:['10 cm','20 cm','5 cm','không tính được'],d:2,g:'$BD = AC = 10$ cm, $OB = 10 : 2 = 5$ cm.'}},
    {t:'Hình bình hành và hình thang cân',
     h:`${H2}<ul><li><b>Hình bình hành</b>: các cạnh đối song song và bằng nhau, các góc đối bằng nhau, hai đường chéo cắt nhau tại trung điểm mỗi đường.</li><li><b>Hình thang cân</b>: hai cạnh đáy song song, hai cạnh bên bằng nhau, hai góc kề một đáy bằng nhau, hai đường chéo bằng nhau.</li></ul>`,
     hoi:{q:'Hình thang cân $ABCD$ ($AB$ và $CD$ là hai đáy) có $AD = 4$ cm. Độ dài nào chắc chắn bằng 4 cm?',o:['$AB$','$BC$','$CD$','$AC$'],d:1,g:'$BC$ là cạnh bên còn lại.'}},
    {t:'So sánh bốn hình qua đường chéo',
     h:bang(['Hình','Bằng nhau','Vuông góc'],[['Chữ nhật','có','không'],['Thoi','không','có'],['Bình hành','không','không'],['Thang cân','có','không']])+'<p>Bảng nói về các hình không đặc biệt. Hình vuông vừa là hình chữ nhật vừa là hình thoi nên có đủ cả hai.</p>',
     hoi:{q:'Tứ giác có bốn cạnh bằng nhau, một góc 70° là',o:['hình vuông','hình chữ nhật','hình thang cân','hình thoi'],d:3,g:'Bốn cạnh bằng nhau là hình thoi; góc 70° nên không là hình vuông.'}},
  ],
  nhoNhanh:[['Chữ nhật','Đường chéo bằng nhau'],['Thoi','Đường chéo vuông góc'],['Bình hành','Cạnh đối song song, bằng nhau'],['Thang cân','Cạnh bên, đường chéo bằng nhau']],
  dang:[
    {t:'Nhận biết hình qua đặc điểm',ids:['k6-19-prop','k6x-19-diag','m6f-19-prop','m6f-19-name','m6l-19-diag','ds6-19-prop','ds6x-19-quad'],
     nhan:'Cho đặc điểm, hỏi tên hình; hoặc cho hình, hỏi tính chất.',
     cach:['Xét cạnh trước: bốn cạnh bằng nhau hay chỉ cạnh đối bằng nhau?','Xét góc: có góc vuông không?','Xét đường chéo: bằng nhau hay vuông góc?'],
     vd:{de:'Hình nào có hai đường chéo vuông góc nhưng không bằng nhau?',giai:['Đường chéo vuông góc: hình thoi, hình vuông.','Hình vuông có đường chéo bằng nhau nên loại.','Đó là hình thoi (không là hình vuông).']},
     sai:'Nhầm tính chất đường chéo của hình thoi với hình chữ nhật.'},
    {t:'Tính độ dài đoạn thẳng, số đo góc',ids:['t6f-19-mid','t6l-19-rect','t6r-19-trap','ds6f-19-quad','ds6l-19-pgram'],
     nhan:'Biết đường chéo, cạnh, hỏi nửa đường chéo hoặc cạnh còn lại.',
     cach:['Vẽ nháp, ghi số đo lên hình.','Giao điểm hai đường chéo là trung điểm (chữ nhật, thoi, bình hành).','Đường chéo bằng nhau (chữ nhật, thang cân).'],
     vd:{de:'Hình bình hành $ABCD$ có $AB = 9$ cm, $BC = 5$ cm, $AC = 12$ cm, hai đường chéo cắt nhau tại $O$. Tính $CD$, $AD$, $OA$.',giai:['Cạnh đối bằng nhau: $CD = AB = 9$ cm, $AD = BC = 5$ cm.','$O$ là trung điểm của $AC$: $OA = 12 : 2 = 6$ (cm).']},
     sai:'Kết luận $OB = OA$ trong hình bình hành. Hai đường chéo của nó không bằng nhau.'},
    {t:'Đếm hình',ids:['t6f-19-hexcnt'],
     nhan:'Hỏi có bao nhiêu hình thang cân trong lục giác đều.',
     cach:['Cố định một đường chéo chính làm đáy lớn.','Đếm hình ở mỗi phía rồi nhân với số đường chéo chính.'],
     vd:{de:'Trong lục giác đều $ABCDEF$, đường chéo chính $AD$ tạo ra mấy hình thang cân có đáy lớn $AD$ và đáy nhỏ là một cạnh?',giai:['Phía trên: $ABCD$ với đáy nhỏ $BC$.','Phía dưới: $ADEF$ với đáy nhỏ $EF$.','Có 2 hình.']},
     sai:'Chỉ đếm một phía của đường chéo.'},
  ],
  giai:{'k6-19-prop':['Vẽ nháp hình, xét cạnh, góc, rồi hai đường chéo.','=>'],'k6x-19-diag':['*'],'m6f-19-prop':['*'],'m6f-19-name':['*'],'m6l-19-diag':['*'],'t6f-19-mid':['*'],'t6l-19-rect':['*'],'t6r-19-trap':['*'],'t6f-19-hexcnt':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
