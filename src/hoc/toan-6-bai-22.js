/* Bài học: Toán 6, Bài 22. Hình có tâm đối xứng. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,hai,bang}=require('./hinh.js');
const BH=phang('Hình bình hành có tâm đối xứng O',{A:[.9,1.6],B:[3.3,1.6],C:[2.4,0],D:[0,0],O:[1.65,.8]},{noi:['AB','BC','CD','DA'],mo:['AC','BD'],lech:{O:[0,-15]},w:175}),
  DT=phang('Đoạn thẳng AB có tâm đối xứng là trung điểm O',{A:[0,.6],B:[3,.6],O:[1.5,.6],x:[0,0],y:[0,1.2]},{noi:['AB'],lech:{A:[0,-16],B:[0,-16],O:[0,-16]},an:['x','y'],w:175});
module.exports=bai({
  mon:'toan',lop:6,bai:22,ch:5,sim:'nuavong',
  moTa:'Tâm đối xứng của một hình, hình có tâm đối xứng, phân biệt tâm và trục đối xứng; có mô phỏng quay nửa vòng và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra hình có tâm đối xứng.','Chỉ ra được tâm đối xứng của các hình đã học.','Phân biệt được hình có trục và hình có tâm đối xứng.'],
  lyThuyet:[
    {t:'Tâm đối xứng',
     h:`<p>Quay hình <b>nửa vòng</b> (180°) quanh điểm $O$ mà hình lại <b>trùng khít</b> với chính nó ở vị trí cũ thì hình <b>có tâm đối xứng</b>, $O$ là tâm đối xứng.</p>${hai(DT,BH)}
        <p>Đoạn thẳng có tâm đối xứng là <b>trung điểm</b>; hình tròn có tâm đối xứng là tâm của nó.</p>`,
     saiHay:'Quay một phần ba vòng thấy tam giác đều trùng khít rồi kết luận nó có tâm đối xứng. Phải là <b>nửa vòng</b>.',
     hoi:{q:'Hình nào không có tâm đối xứng?',o:['Đoạn thẳng','Hình tròn','Tam giác đều','Hình vuông'],d:2,g:'Quay tam giác đều nửa vòng, đỉnh ở trên chuyển xuống dưới, không trùng hình cũ.'}},
    {t:'Tâm đối xứng của các hình đã học',
     h:`<ul><li>Hình bình hành, hình chữ nhật, hình thoi, hình vuông: tâm đối xứng là <b>giao điểm hai đường chéo</b>.</li><li>Lục giác đều: giao điểm ba đường chéo chính.</li><li>Tam giác đều, hình thang cân: <b>không có</b> tâm đối xứng.</li></ul>`,
     hoi:{q:'Hình bình hành $ABCD$ có tâm đối xứng $O$, $OA = 3$ cm. Độ dài $AC$ là',o:['3 cm','6 cm','9 cm','1,5 cm'],d:1,g:'$O$ là trung điểm của $AC$ nên $AC = 2*3 = 6$ cm.'}},
    {t:'So sánh trục và tâm đối xứng',
     h:bang(['Hình','Trục','Tâm'],[['Tam giác đều','có','không'],['Thang cân','có','không'],['Bình hành','không','có'],['Chữ nhật, thoi','có','có'],['Vuông, lục giác đều','có','có']]),
     hoi:{q:'Hình nào có tâm đối xứng nhưng không có trục đối xứng?',o:['Hình thoi','Hình bình hành (không đặc biệt)','Hình thang cân','Lục giác đều'],d:1,g:'Hình bình hành thường quay nửa vòng thì trùng, gấp lại thì không trùng.'}},
  ],
  nhoNhanh:[['Tâm đối xứng','Quay nửa vòng thì trùng khít'],['Trục đối xứng','Gấp lại thì trùng khít'],['Đoạn thẳng','Tâm là trung điểm'],['Tam giác đều, thang cân','Có trục, không có tâm']],
  dang:[
    {t:'Hình có tâm đối xứng',ids:['k6-22-shape','k6x-22-both','m6f-22-has','m6f-22-axnot','t6f-22-cnt','ds6-21-sym'],
     nhan:'Hỏi hình nào có tâm, vừa có trục vừa có tâm, có cái này mà không có cái kia.',
     cach:['Tưởng tượng quay hình nửa vòng: đỉnh trên xuống dưới, trái sang phải.','Loại ngay tam giác đều và hình thang cân.','Cần xét thêm trục thì nhớ: hình bình hành không có trục.'],
     vd:{de:'Trong các hình: thoi, thang cân, tam giác đều, bình hành, hình nào có cả trục và tâm đối xứng?',giai:['Có tâm: hình thoi, hình bình hành.','Hình bình hành không có trục, hình thoi có 2 trục.','Chỉ có hình thoi.']},
     sai:'Cho rằng hình có trục đối xứng thì có tâm đối xứng.'},
    {t:'Xác định tâm, tính độ dài',ids:['m6f-22-center','t6m-22-seg','ds6x-22-center','ds6f-22-center'],
     nhan:'Hỏi tâm đối xứng là điểm nào, hoặc cho khoảng cách từ tâm đến một điểm.',
     cach:['Tâm là giao điểm các đường chéo hoặc trung điểm đoạn thẳng.','Tâm là trung điểm nên hai khoảng cách bằng nhau.'],
     vd:{de:'Đoạn thẳng $MN = 17$ cm có tâm đối xứng $I$. Tính $IM$.',giai:['$I$ là trung điểm của $MN$.','$IM = 17 : 2 = 8,5$ (cm).']},
     sai:'Cho rằng $IM = MN$.'},
    {t:'Chữ cái có tâm đối xứng',ids:['k6-22-letter','t6x-22-letters'],
     nhan:'Cho các chữ cái in hoa, hỏi chữ nào có tâm đối xứng.',
     cach:['Lật ngược tờ giấy (quay nửa vòng) rồi đọc lại chữ.','Có tâm: H, I, N, O, S, X, Z.'],
     vd:{de:'Trong các chữ A, N, E, S, chữ nào có tâm đối xứng?',giai:['Quay nửa vòng, A và E bị ngược.','N và S vẫn là chính nó.','Hai chữ N, S có tâm đối xứng.']},
     sai:'Cho chữ A, M có tâm đối xứng vì trông cân đối. Chúng chỉ có trục.'},
  ],
  giai:{'k6-22-shape':['*'],'k6x-22-both':['*'],'m6f-22-has':['*','=>'],'m6f-22-axnot':['*','=>'],'m6f-22-center':['*','=>'],'t6m-22-seg':['*'],'k6-22-letter':['*'],'t6x-22-letters':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
