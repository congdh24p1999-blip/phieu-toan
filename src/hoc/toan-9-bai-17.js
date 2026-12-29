/* Bài học: Toán 9, Bài 17. Vị trí tương đối của hai đường tròn. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,am,can,f,mu,O}=require('./ki-hieu.js'),{phang,bang,hai:doi}=require('./hinh.js');
const g=s=>'∠'+i(s),R=i('R'),r=i('r'),O2='<i>O</i>′',d='<i>OO</i>′',A=i('A'),B=i('B'),C=i('C'),H=i('H'),AB=i('AB'),OA=i('OA'),OH=i('OH'),AH=i('AH');
const cat=(ten,o={})=>phang(ten,{O:[0,0],'O′':[2.1,0],A:[1.44,1.388],B:[1.44,-1.388],H:[1.44,0]},{tron:[['O',2],['O′',1.538]],w:290,tam:[1.44,0],lech:{O:[-12,-9],'O′':[16,-9],H:[-11,15]},...o});
module.exports={
  mon:'toan',lop:9,bai:17,ch:5,sim:'haitron',
  moTa:'Năm vị trí của hai đường tròn, hệ thức giữa đoạn nối tâm và hai bán kính, đoạn nối tâm và dây chung; có mô phỏng hai đường tròn.',
  mucTieu:['Nhận ra hai đường tròn cắt nhau, tiếp xúc, không giao nhau.','Dùng hệ thức giữa đoạn nối tâm với tổng và hiệu hai bán kính.','Tính dây chung, đoạn nối tâm.'],
  lyThuyet:[
    {t:'Hai đường tròn cắt nhau',
     h:`<p>Hai đường tròn (${O}; ${R}) và (${O2}; ${r}) có <b>hai điểm chung</b> ${A}, ${B} thì cắt nhau. ${AB} là dây chung, đoạn ${d} là đoạn nối tâm.</p>${cat('Hai đường tròn (O) và (O′) cắt nhau tại A và B',{an:['H'],dam:['AB'],noi:[['O','O′']]})}
        <p>Xảy ra khi khoảng cách hai tâm nằm giữa hiệu và tổng hai bán kính: ${R} ${am} ${r} < ${d} < ${R} + ${r} (với ${R} ≥ ${r}).</p>`,
     saiHay:`Chỉ kiểm tra ${d} < ${R} + ${r}. Hai đường tròn đựng nhau cũng có ${d} nhỏ hơn tổng, nên phải kiểm tra cả hiệu.`,
     hoi:{q:`Hai bán kính 6 cm và 2 cm, ${d} = 5 cm. Hai đường tròn`,o:['cắt nhau','tiếp xúc ngoài','đựng nhau','ở ngoài nhau'],d:0,g:'6 − 2 = 4 < 5 < 8 = 6 + 2.'}},
    {t:'Hai đường tròn tiếp xúc nhau',
     h:`<p>Có <b>đúng một điểm chung</b>, gọi là tiếp điểm. Tiếp điểm luôn <b>thẳng hàng với hai tâm</b>.</p>
        <ul><li>Tiếp xúc ngoài: ${d} = ${R} + ${r}, tiếp điểm nằm giữa hai tâm.</li><li>Tiếp xúc trong: ${d} = ${R} ${am} ${r} > 0, đường tròn nhỏ nằm trong đường tròn lớn.</li></ul>${doi(phang('Tiếp xúc ngoài',{O:[0,0],'O′':[1.6,0],A:[1,0]},{tron:[['O',1],['O′',.6]],noi:[['O','O′']],w:220,lech:{O:[0,17],'O′':[0,17],A:[-9,-10]}}),phang('Tiếp xúc trong',{O:[0,0],'O′':[.5,0],A:[1,0]},{tron:[['O',1],['O′',.5]],noi:['OA'],w:170,lech:{O:[0,17],'O′':[0,17],A:[13,0]}}))}`,
     saiHay:'Đề chỉ viết “tiếp xúc nhau” mà chỉ xét tiếp xúc ngoài. Khi đó có hai trường hợp.',
     hoi:{q:`(${O}; 8 cm) và (${O2}; 3 cm) tiếp xúc trong. ${d} bằng`,o:['11 cm','5 cm','8 cm','5,5 cm'],d:1,g:'8 − 3 = 5 (cm).'}},
    {t:'Hai đường tròn không giao nhau',
     h:`<ul><li>Ở ngoài nhau: ${d} > ${R} + ${r}.</li><li>Đường tròn lớn đựng đường tròn nhỏ: ${d} < ${R} ${am} ${r}. Đặc biệt ${d} = 0 thì hai đường tròn <b>đồng tâm</b>.</li></ul>${bang([d,'Vị trí','Điểm chung'],[[`< ${R} ${am} ${r}`,'đựng nhau','0'],[`= ${R} ${am} ${r}`,'tiếp xúc trong','1'],['ở giữa','cắt nhau','2'],[`= ${R} + ${r}`,'tiếp xúc ngoài','1'],[`> ${R} + ${r}`,'ngoài nhau','0']])}
        <p>Đọc bảng từ trên xuống như đang kéo hai đường tròn ra xa nhau dần.</p>`,
     hoi:{q:`Hai bán kính 7 cm và 4 cm, ${d} = 2 cm. Hai đường tròn`,o:['cắt nhau','ở ngoài nhau','tiếp xúc trong',`có một đường tròn đựng đường tròn kia`],d:3,g:'7 − 4 = 3 và 2 < 3.'}},
    {t:'Đoạn nối tâm và dây chung',
     h:`<p>Hai đường tròn cắt nhau tại ${A}, ${B}: ${OA} = ${i('OB')} và ${O2}${A} = ${O2}${B} nên ${O}, ${O2} đều cách đều ${A} và ${B}. Vậy <b>đường thẳng ${d} là đường trung trực của dây chung ${AB}</b>.</p>${cat('OO′ là đường trung trực của dây chung AB',{dam:['AB'],noi:['OA',['O′','A'],['O','O′']],vuong:['OHA']})}
        <p>Gọi ${H} là giao điểm thì ${AH} = ${f(AB,2)} và có hai tam giác vuông ${i('OAH')}, <i>O</i>′<i>AH</i> để tính toán.</p>`,
     hoi:{q:`(${O}; 5 cm) và (${O2}; 5 cm) cắt nhau tại ${A}, ${B}, ${AB} = 6 cm. ${d} bằng`,o:['4 cm','8 cm','10 cm','6 cm'],d:1,g:`${OH} = ${can('25 − 9')} = 4 và ${O2}${H} = 4, ${H} nằm giữa hai tâm nên ${d} = 8 (cm).`}},
  ],
  nhoNhanh:[['Bước đầu tiên','Tính tổng và hiệu hai bán kính'],['Bằng tổng','Tiếp xúc ngoài'],['Bằng hiệu','Tiếp xúc trong'],['Giữa hiệu và tổng','Cắt nhau, 2 điểm chung'],['Tiếp điểm','Thẳng hàng với hai tâm'],['Đoạn nối tâm','Trung trực của dây chung']],
  dang:[
    {t:'Xét vị trí của hai đường tròn',ids:['k9-17-pos','k9-17-cnt','ds9-17-two'],
     nhan:'Cho hai bán kính và khoảng cách hai tâm, hỏi vị trí hoặc số điểm chung.',
     cach:[`Tính ${R} + ${r} và ${R} ${am} ${r}.`,`Đặt ${d} vào vị trí của nó so với hai số này.`,'Đọc kết quả theo bảng năm vị trí.'],
     vd:{de:`Xét vị trí tương đối của (${O}; 9 cm) và (${O2}; 4 cm) khi ${d} lần lượt bằng 5 cm, 10 cm, 14 cm.`,
       giai:['Tổng hai bán kính 13 cm, hiệu 5 cm.',`${d} = 5 cm bằng hiệu: tiếp xúc trong.`,`${d} = 10 cm, 5 < 10 < 13: cắt nhau.`,`${d} = 14 cm > 13: ở ngoài nhau.`]},
     sai:'So khoảng cách hai tâm với từng bán kính riêng lẻ.'},
    {t:'Tìm đoạn nối tâm, tìm bán kính',ids:['k9-17-d','t9-17-d','m9p-17-in','m9p-17-cut','t9-17-int','t9p-17-three','ds9-17-tan'],
     nhan:'Biết vị trí tương đối, hỏi khoảng cách hai tâm có thể bằng bao nhiêu; ba đường tròn đôi một tiếp xúc.',
     cach:['Đổi vị trí thành đẳng thức hoặc bất đẳng thức.',`Cắt nhau: lấy các số nằm giữa hiệu và tổng, không lấy hai đầu.`,'Ba đường tròn tiếp xúc ngoài: cộng cả ba đẳng thức rồi chia đôi.'],
     vd:{de:`Ba đường tròn tâm ${A}, ${B}, ${C} đôi một tiếp xúc ngoài, ${AB} = 7 cm, ${i('BC')} = 9 cm, ${i('CA')} = 8 cm. Tính ba bán kính ${i('a')}, ${i('b')}, ${i('c')}.`,
       giai:[`${i('a')} + ${i('b')} = 7, ${i('b')} + ${i('c')} = 9, ${i('c')} + ${i('a')} = 8.`,`Cộng lại: 2(${i('a')} + ${i('b')} + ${i('c')}) = 24, nên ${i('a')} + ${i('b')} + ${i('c')} = 12.`,`${i('a')} = 12 ${am} 9 = 3, ${i('b')} = 12 ${am} 8 = 4, ${i('c')} = 12 ${am} 7 = 5 (cm).`]},
     sai:'Đếm cả hai đầu khi hỏi số giá trị nguyên để hai đường tròn cắt nhau.'},
    {t:'Dây chung của hai đường tròn cắt nhau',ids:['h9-17-day'],
     nhan:`Hai đường tròn cắt nhau tại ${A}, ${B}, có độ dài dây chung hoặc đoạn nối tâm.`,
     cach:[`${d} là trung trực của ${AB}, cắt ${AB} tại trung điểm ${H}.`,`Tính ${OH} và ${O2}${H} bằng định lí Pythagore.`,`Hai tâm khác phía với ${AB} thì cộng, cùng phía thì trừ.`],
     vd:{de:`(${O}; 10 cm) và (${O2}; 17 cm) cắt nhau tại ${A}, ${B}, ${AB} = 16 cm, hai tâm nằm <b>cùng phía</b> đối với ${AB}. Tính ${d}.`,
       giai:[`${AH} = 8 cm. ${OH} = ${can(`${mu(10)} ${am} ${mu(8)}`)} = 6 (cm).`,`${O2}${H} = ${can(`${mu(17)} ${am} ${mu(8)}`)} = 15 (cm).`,`Hai tâm cùng phía với ${AB} nên ${d} = 15 ${am} 6 = 9 (cm).`]},
     sai:'Không xem hai tâm nằm khác phía hay cùng phía, luôn lấy tổng.'},
  ],
  giai:{
    'k9-17-pos':['*'],'k9-17-cnt':['*'],'k9-17-d':['*'],'t9-17-d':['*'],'m9p-17-in':['*'],'m9p-17-cut':['*'],'t9-17-int':['*'],'t9p-17-three':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
