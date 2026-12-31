/* Bài học: Khoa học tự nhiên 6, Bài 47. Một số dạng năng lượng */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(47,{
  moTa:'Nhận biết động năng, thế năng hấp dẫn, hoá năng, điện năng, nhiệt năng, năng lượng âm, ánh sáng.',
  mucTieu:['Gọi đúng tên các dạng năng lượng.','Chỉ ra dạng năng lượng của vật quen thuộc.','So sánh được động năng, thế năng trong trường hợp đơn giản.'],
  lyThuyet:[
    {t:'Các dạng năng lượng',
     h:bang(['Dạng','Có ở'],[['Động năng','vật đang <b>chuyển động</b>'],['Thế năng hấp dẫn','vật ở <b>trên cao</b>'],['Thế năng đàn hồi','lò xo, dây cao su bị kéo, nén'],['Hoá năng','thức ăn, pin, xăng, que diêm'],['Điện năng','dòng điện'],['Nhiệt năng','vật nóng'],['Năng lượng ánh sáng, âm','đèn, Mặt Trời; loa, trống']]),
     hoi:{q:'Quả dừa đang ở trên cây có',o:['động năng','thế năng hấp dẫn','năng lượng âm','điện năng'],d:1,g:'Quả dừa ở trên cao, đứng yên.'}},
    {t:'Nhiều hay ít?',
     h:y([['Động năng','cùng một vật, chạy càng nhanh thì động năng càng lớn'],['Thế năng hấp dẫn','cùng một vật, ở càng cao thì thế năng càng lớn']]),
     hoi:{q:'Cùng một viên gạch, đặt ở đâu có thế năng lớn nhất?',o:['Tầng 1','Mặt đất','Tầng 2','Tầng 5'],d:3,g:'Càng cao thì thế năng càng lớn.'}},
    {t:'Một vật có thể có nhiều dạng',
     h:'<p>Chim đang bay: có <b>động năng</b> và <b>thế năng hấp dẫn</b>. Ngọn nến đang cháy: hoá năng (trong sáp), nhiệt năng, ánh sáng.</p>',
     saiHay:'Cho rằng que diêm chưa cháy không có năng lượng. Nó có hoá năng tích trữ sẵn.',
     hoi:{q:'Máy bay đang bay trên trời có',o:['động năng và thế năng hấp dẫn','chỉ có động năng','chỉ có thế năng','không có năng lượng'],d:0,g:'Nó vừa chuyển động vừa ở trên cao.'}},
  ],
  nhoNhanh:[['Động năng','Do chuyển động'],['Thế năng hấp dẫn','Do ở trên cao'],['Hoá năng','Thức ăn, pin, xăng, que diêm'],['Điện năng','Do dòng điện'],['Càng nhanh','Động năng càng lớn'],['Càng cao','Thế năng càng lớn']],
  dang:[
    {t:'Gọi tên dạng năng lượng',ids:['dn','vd','dng','tng','hng','dg','chim','mt','loa','dv','ph','ddn','dhn','dem1','dem2','d1','d2'],
     nhan:'Cho vật hoặc hiện tượng, hỏi dạng năng lượng; đếm số vật có một dạng.',
     cach:['Hỏi lần lượt: có chuyển động không, ở trên cao không, có cháy hoặc ăn được không, có dòng điện không?'],
     vd:{de:'Dòng nước đang chảy từ thác xuống có dạng năng lượng nào?',giai:['Đang chảy: động năng.','Còn ở trên cao: thế năng hấp dẫn.']},
     sai:'Cho quả tạ trên giá có động năng vì nó nặng.'},
    {t:'So sánh, tính toán',ids:['cao','nh','kcal','tong','gap'],
     nhan:'So độ cao, tốc độ; tính năng lượng của thức ăn.',
     cach:['Cùng vật: so độ cao hoặc tốc độ.','Thức ăn: tính số lần của 100 g rồi nhân.'],
     vd:{de:'100 g bánh cho 380 kcal. Ăn 50 g được bao nhiêu?',giai:['50 g bằng nửa 100 g.','380 : 2 = 190 kcal.']},
     sai:'Quên chia cho 100 g.'},
  ],
  giai:{kcal:'Tính năng lượng của 1 g rồi nhân với khối lượng, hoặc dùng tỉ lệ.',tong:'Cộng năng lượng của ba bữa.',gap:'So độ cao gấp mấy lần thì thế năng gấp bấy nhiêu.',ddn:'Tìm vật đang chuyển động. =>',dhn:'Tìm thức ăn, nhiên liệu, pin. =>'},
},6);
