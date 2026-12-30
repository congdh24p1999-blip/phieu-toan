/* Bài học: Toán 6, Bài 18. Hình tam giác đều. Hình vuông. Hình lục giác đều. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,vong,hai}=require('./hinh.js');
const LG={O:[0,0],...vong({A:120,B:60,C:0,D:-60,E:-120,F:180})};
const TV=hai(phang('Tam giác đều ABC',{A:[1,1.732],B:[0,0],C:[2,0]},{noi:['AB','BC','CA'],goc:[['ABC','60°',18]],w:170}),phang('Hình vuông ABCD có hai đường chéo',{A:[0,2],B:[2,2],C:[2,0],D:[0,0]},{noi:['AB','BC','CD','DA'],mo:['AC','BD'],vuong:['ADC'],w:170}));
const HX=phang('Lục giác đều ABCDEF ghép từ sáu tam giác đều chung đỉnh O',LG,{noi:['AB','BC','CD','DE','EF','FA'],mo:['AD','BE','CF'],lech:{O:[0,20]},w:240});
module.exports=bai({
  mon:'toan',lop:6,bai:18,ch:4,
  moTa:'Đặc điểm cạnh, góc, đường chéo của tam giác đều, hình vuông, lục giác đều; có hình vẽ, ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Nêu được đặc điểm cạnh, góc, đường chéo của ba hình.','Tính được cạnh, chu vi, đường chéo chính.'],
  lyThuyet:[
    {t:'Tam giác đều và hình vuông',
     h:`${TV}<ul><li><b>Tam giác đều</b>: ba cạnh bằng nhau, ba góc bằng nhau và bằng 60°.</li><li><b>Hình vuông</b>: bốn cạnh bằng nhau, bốn góc bằng nhau và bằng 90°, hai đường chéo bằng nhau.</li></ul>`,
     hoi:{q:'Tam giác đều có chu vi 24 cm. Mỗi cạnh dài',o:['6 cm','12 cm','8 cm','4 cm'],d:2,g:'$24 : 3 = 8$ (cm).'}},
    {t:'Lục giác đều',
     h:`${HX}<ul><li>Sáu cạnh bằng nhau.</li><li>Sáu góc bằng nhau và bằng 120°.</li><li>Ba <b>đường chéo chính</b> $AD$, $BE$, $CF$ bằng nhau và cùng đi qua $O$.</li></ul>
        <p>Ghép sáu tam giác đều bằng nhau được một lục giác đều. Vì thế $OA = AB$ và đường chéo chính $AD = 2*AB$.</p>`,
     saiHay:'Coi $AC$ là đường chéo chính. Đường chéo chính nối hai đỉnh <b>đối diện</b> và đi qua tâm $O$; $AC$ là đường chéo phụ, ngắn hơn.',
     hoi:{q:'Lục giác đều cạnh 5 cm có đường chéo chính dài',o:['5 cm','10 cm','15 cm','30 cm'],d:1,g:'Đường chéo chính gấp đôi cạnh.'}},
    {t:'Cách vẽ nhanh',
     h:`<ul><li><b>Hình vuông cạnh 4 cm:</b> vẽ $AB = 4$ cm, kẻ hai đường vuông góc với $AB$ tại $A$ và $B$, lấy trên đó $AD = BC = 4$ cm, nối $CD$.</li><li><b>Tam giác đều cạnh 3 cm:</b> vẽ $AB = 3$ cm, dùng êke có góc 60° vẽ hai góc 60° tại $A$ và $B$, hai cạnh của góc cắt nhau tại $C$.</li></ul>`,
     hoi:{q:'Hai hình nào có mọi góc đều bằng nhau nhưng số đo góc khác nhau?',o:['Hình vuông và hình chữ nhật','Tam giác đều và lục giác đều','Hai tam giác đều to nhỏ khác nhau','Hai lục giác đều to nhỏ khác nhau'],d:1,g:'Góc của tam giác đều là 60°, của lục giác đều là 120°. Các cặp còn lại có số đo góc giống nhau.'}},
  ],
  nhoNhanh:[['Tam giác đều','3 cạnh, 3 góc 60°'],['Hình vuông','4 cạnh, 4 góc 90°'],['Lục giác đều','6 cạnh, 6 góc 120°'],['Đường chéo chính','Bằng 2 lần cạnh']],
  dang:[
    {t:'Nhận biết đặc điểm',ids:['k6-18-prop','k6x-18-hex','m6f-18-tri','m6f-18-hex','m6l-18-prop','ds6l-18-shape'],
     nhan:'Hỏi số đo góc, số cạnh, tính chất đường chéo.',
     cach:['Vẽ nháp hình và ghi tên đỉnh.','Nhớ ba số đo góc: 60°, 90°, 120°.','Đường chéo chính của lục giác nối hai đỉnh cách nhau ba cạnh.'],
     vd:{de:'Kể tên các đường chéo chính của lục giác đều $MNPQRS$.',giai:['Mỗi đỉnh nối với đỉnh cách nó ba cạnh.','$M$ nối $Q$, $N$ nối $R$, $P$ nối $S$.','Các đường chéo chính: $MQ$, $NR$, $PS$.']},
     sai:'Kể cả $MP$, là đường chéo phụ.'},
    {t:'Tính độ dài trong lục giác đều',ids:['m6l-18-hexdiag','t6x-18-hex','t6f-18-station','t6l-18-hexside','ds6f-18-hex'],
     nhan:'Biết cạnh, hỏi đường chéo chính hoặc khoảng cách từ tâm đến đỉnh, và ngược lại.',
     cach:['Khoảng cách từ tâm đến đỉnh bằng cạnh.','Đường chéo chính gấp đôi cạnh.','Chu vi bằng 6 lần cạnh.'],
     vd:{de:'Lục giác đều có đường chéo chính 26 cm. Tính cạnh và chu vi.',giai:['Cạnh: $26 : 2 = 13$ (cm).','Chu vi: $6*13 = 78$ (cm).']},
     sai:'Lấy chu vi bằng 3 lần đường chéo chính cộng thêm cạnh. Đúng là $6$ lần cạnh.'},
    {t:'Uốn dây, ghép hình',ids:['t6f-18-wire','t6f-18-tri'],
     nhan:'Đoạn dây uốn vừa hết thành một hình; hình lớn ghép từ nhiều hình nhỏ.',
     cach:['Độ dài dây chính là chu vi.','Cạnh bằng chu vi chia cho số cạnh.','Hình ghép: đếm mỗi cạnh lớn gồm mấy cạnh nhỏ.'],
     vd:{de:'Đoạn dây 72 cm uốn vừa hết thành một lục giác đều. Tính cạnh.',giai:['Chu vi lục giác là 72 cm.','Cạnh: $72 : 6 = 12$ (cm).']},
     sai:'Lấy số hình nhỏ nhân với cạnh nhỏ làm chu vi hình lớn.'},
  ],
  giai:{'k6-18-prop':['Nhớ lại đặc điểm cạnh, góc của hình.','=>'],'k6x-18-hex':['*','=>'],'m6f-18-tri':['*'],'m6f-18-hex':['*'],'m6l-18-prop':['*'],'m6l-18-hexdiag':['*'],'t6x-18-hex':['*'],'t6f-18-station':['*'],'t6l-18-hexside':['*'],'t6f-18-wire':['Độ dài đoạn dây là chu vi của hình.','*'],'t6f-18-tri':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
