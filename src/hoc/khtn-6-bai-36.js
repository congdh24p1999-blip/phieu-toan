/* Bài học: Khoa học tự nhiên 6, Bài 36. Động vật */
const {bai,y,bang}=require('./ki-hieu-khtn.js');
module.exports=bai(36,{
  moTa:'Phân biệt động vật có và không có xương sống, đặc điểm các nhóm, tác hại của một số động vật.',
  mucTieu:['Phân biệt động vật có xương sống và không có xương sống.','Nhận biết các nhóm qua đặc điểm.','Nêu được vai trò, tác hại của động vật.'],
  lyThuyet:[
    {t:'Động vật không xương sống',
     h:bang(['Nhóm','Đặc điểm','Ví dụ'],[['Ruột khoang','đối xứng toả tròn, có tua','sứa, hải quỳ, thuỷ tức'],['Giun','cơ thể dài, mềm','giun đất, giun đũa, sán'],['Thân mềm','cơ thể mềm, thường có vỏ đá vôi','ốc, trai, mực'],['Chân khớp','<b>chân phân đốt</b>, bộ xương ngoài','tôm, nhện, châu chấu']]),
     hoi:{q:'Nhện thuộc nhóm',o:['chân khớp','thân mềm','giun','ruột khoang'],d:0,g:'Chân nhện phân đốt, khớp động với nhau.'}},
    {t:'Động vật có xương sống',
     h:bang(['Nhóm','Đặc điểm','Ví dụ'],[['Cá','sống dưới nước, thở bằng mang','cá chép, cá đuối'],['Lưỡng cư','da trần ẩm, vừa nước vừa cạn','ếch, cóc'],['Bò sát','da khô có vảy sừng','rắn, thằn lằn, rùa'],['Chim','<b>lông vũ</b>, đẻ trứng','bồ câu, cánh cụt'],['Thú','<b>lông mao</b>, nuôi con bằng sữa','mèo, dơi, cá heo']]),
     saiHay:'Xếp dơi vào Chim, cá voi vào Cá. Cả hai nuôi con bằng sữa nên là Thú.',
     hoi:{q:'Cá heo thuộc nhóm',o:['Cá','Lưỡng cư','Thú','Bò sát'],d:2,g:'Cá heo thở bằng phổi, nuôi con bằng sữa.'}},
    {t:'Vai trò và tác hại',
     h:y([['Có ích','thức ăn, sức kéo, thụ phấn cho cây, diệt sâu bọ'],['Có hại','truyền bệnh (muỗi, chuột), kí sinh (giun, sán), phá mùa màng (ốc bươu vàng)']])+'<p>Đa số loài động vật là <b>không xương sống</b>.</p>',
     hoi:{q:'Tẩy giun định kì để phòng',o:['muỗi truyền bệnh','ốc bươu vàng','chuột','động vật kí sinh trong ruột'],d:3,g:'Giun đũa, giun kim sống kí sinh trong ruột người.'}},
  ],
  nhoNhanh:[['Chân khớp','Chân phân đốt, xương ngoài'],['Thân mềm','Ốc, trai, mực'],['Lưỡng cư','Da trần, ẩm'],['Bò sát','Da khô, vảy sừng'],['Chim','Lông vũ, đẻ trứng'],['Thú','Lông mao, nuôi con bằng sữa']],
  dang:[
    {t:'Có xương sống hay không',ids:['dv','xs'],
     nhan:'Cho dãy động vật, hỏi có mấy con không xương sống.',
     cach:['Năm nhóm có xương sống: cá, lưỡng cư, bò sát, chim, thú.','Không thuộc năm nhóm này là không xương sống.'],
     vd:{de:'Trong: tôm, rắn, sứa, ếch, có mấy con không xương sống?',giai:['Rắn (bò sát), ếch (lưỡng cư) có xương sống.','Có 2 con: tôm, sứa.']},
     sai:'Cho tôm có xương sống vì vỏ cứng. Đó là xương ngoài.'},
    {t:'Nhận nhóm qua đặc điểm',ids:['nh','dd','dh','tn'],
     nhan:'Cho tên hoặc mô tả, hỏi nhóm.',
     cach:['Nhìn lớp phủ: vảy, da trần, vảy sừng, lông vũ, lông mao.','Xem cách nuôi con, cách thở.'],
     vd:{de:'Con vật da khô có vảy sừng, thở bằng phổi thuộc nhóm nào?',giai:['Vảy sừng, da khô.','Bò sát.']},
     sai:'Dựa vào nơi sống hoặc biết bay để xếp nhóm.'},
  ],
  giai:{xs:'Loại các con thuộc cá, lưỡng cư, bò sát, chim, thú. =>'},
},6);
