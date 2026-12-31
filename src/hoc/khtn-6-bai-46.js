/* Bài học: Khoa học tự nhiên 6, Bài 46. Năng lượng và sự truyền năng lượng */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(46,{
  moTa:'Năng lượng là khả năng tác dụng lực, sự truyền năng lượng, nhiên liệu và đổi đơn vị jun, calo.',
  mucTieu:['Nêu được mối liên hệ giữa năng lượng và khả năng tác dụng lực.','Chỉ ra được năng lượng truyền từ vật nào sang vật nào.','Đổi được J, kJ, cal.'],
  lyThuyet:[
    {t:'Năng lượng',
     h:'<p>Mọi hoạt động, mọi biến đổi đều cần năng lượng. Năng lượng đặc trưng cho <b>khả năng tác dụng lực</b>: năng lượng càng nhiều, lực có thể tác dụng càng mạnh và <b>thời gian tác dụng càng dài</b>.</p><p>Gió nhẹ chỉ làm lay lá, bão có thể làm đổ cây.</p>',
     hoi:{q:'Trường hợp nào có nhiều năng lượng nhất?',o:['Gió nhẹ','Gió mát','Bão','Trời lặng gió'],d:2,g:'Bão làm đổ được cây cối, nhà cửa.'}},
    {t:'Truyền năng lượng',
     h:y([['Nhờ tác dụng lực','gió làm quay chong chóng, chân sút bóng'],['Nhờ truyền nhiệt','bếp làm nóng ấm nước, bàn là làm nóng áo'],['Nhờ ánh sáng','Mặt Trời cho cây quang hợp']]),
     hoi:{q:'Bàn là làm nóng quần áo nhờ',o:['truyền nhiệt','tác dụng lực','âm thanh','nam châm'],d:0,g:'Áo tiếp xúc với mặt bàn là nóng.'}},
    {t:'Nhiên liệu và đơn vị',
     h:'<p>Nhiên liệu là vật liệu khi cháy <b>giải phóng năng lượng</b>, tạo ra nhiệt và ánh sáng: xăng, than, gỗ, gas, cồn.</p>'+y([['Đơn vị','jun (J)'],['1 kJ','1 000 J'],['1 cal','4,2 J'],['1 J','năng lượng để nâng vật nặng 1 N lên cao 1 m']]),
     saiHay:'Coi đá, sắt nung đỏ là nhiên liệu. Chúng chỉ nóng lên, không cháy.',
     hoi:{q:'2,5 kJ bằng',o:['25 J','250 J','0,0025 J','2 500 J'],d:3,g:'2,5 · 1 000 = 2 500.'}},
  ],
  nhoNhanh:[['Năng lượng','Khả năng tác dụng lực'],['Đơn vị','jun (J)'],['1 kJ','1 000 J'],['1 cal','4,2 J'],['Nhiên liệu','Cháy giải phóng năng lượng'],['Truyền năng lượng','Bằng lực, nhiệt, ánh sáng']],
  dang:[
    {t:'Năng lượng, sự truyền năng lượng, nhiên liệu',ids:['nl','tn1','dt','nlu','dv','cay','gio','am','ns','ca','ss','dem','dem1','dem2','d1','d2'],
     nhan:'Hỏi năng lượng truyền bằng cách nào, trường hợp nào nhiều năng lượng hơn, chất nào là nhiên liệu.',
     cach:['Tìm vật cho và vật nhận năng lượng.','Có đẩy, kéo: tác dụng lực. Có nóng lên: truyền nhiệt.','Cháy được: nhiên liệu.'],
     vd:{de:'Quả bóng lăn nhanh và quả bóng lăn chậm, quả nào có nhiều năng lượng hơn?',giai:['Bóng nhanh va mạnh hơn, lăn xa hơn.','Quả lăn nhanh.']},
     sai:'Cho không khí là nhiên liệu. Không khí chỉ giúp sự cháy.'},
    {t:'Đổi đơn vị và tính năng lượng',ids:['kj','jk','cal','nang','an'],
     nhan:'Cho số J, kJ, cal hoặc năng lượng nâng vật, chạy bộ.',
     cach:['kJ ra J: nhân 1 000. J ra kJ: chia 1 000. cal ra J: nhân 4,2.','Nâng vật: năng lượng (J) = trọng lượng (N) · độ cao (m).'],
     vd:{de:'Nâng vật nặng 20 N lên cao 3 m cần bao nhiêu jun?',giai:['1 N lên 1 m cần 1 J.','20 · 3 = 60 J.']},
     sai:'Chia cho 4,2 khi đổi cal ra J.'},
  ],
  giai:{jk:'Đổi J ra kJ thì chia 1 000.',cal:'Đổi cal ra J thì nhân 4,2.',nang:'Nhân trọng lượng với độ cao.',an:'Lấy năng lượng bữa sáng chia cho năng lượng tiêu thụ mỗi phút.',dem:'Chọn chất cháy được, toả nhiệt và ánh sáng. =>'},
},6);
