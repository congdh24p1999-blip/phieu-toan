/* Bài học: Khoa học tự nhiên 7, Bài 14. Phản xạ âm, chống ô nhiễm tiếng ồn */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(14,{
  sim:'kh-vang',
  moTa:'Âm phản xạ, tiếng vang, đo độ sâu bằng siêu âm và các cách chống ô nhiễm tiếng ồn.',
  mucTieu:['Nhận ra vật phản xạ âm tốt, phản xạ âm kém.','Tính được khoảng cách nhờ âm phản xạ.','Nêu được ba cách chống ô nhiễm tiếng ồn.'],
  lyThuyet:[
    {t:'Phản xạ âm',
     h:'<p>Âm gặp vật cản bị dội lại gọi là <b>âm phản xạ</b>. Nghe được <b>tiếng vang</b> khi âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây.</p>'+y([['Phản xạ âm tốt','vật cứng, bề mặt nhẵn: tường gạch, mặt đá hoa, kính, thép'],['Phản xạ âm kém','vật mềm, xốp, gồ ghề: rèm nhung, xốp, len, thảm']]),
     hoi:{q:'Vật nào phản xạ âm kém?',o:['Mặt gương','Tường gạch','Tấm thép','Miếng xốp'],d:3,g:'Vật mềm, xốp hấp thụ âm.'}},
    {t:'Tính khoảng cách nhờ âm phản xạ',
     h:'<p>Âm đi đến vật cản rồi quay về, nên quãng đường âm đi gấp <b>2 lần</b> khoảng cách:</p>'+giua('$d = [v*t|2]$')+'<p>Tàu đo độ sâu biển, máy dò cá, dơi và cá heo định vị bằng siêu âm đều theo cách này. Siêu âm là âm có tần số trên 20 000 Hz.</p>',
     saiHay:'Lấy v · t làm độ sâu của biển. Đó là cả đường đi lẫn đường về.',
     hoi:{q:'Phát siêu âm xuống nước, 2 s sau nhận âm phản xạ. Tốc độ âm 1 500 m/s, độ sâu là',o:['1 500 m','3 000 m','750 m','6 000 m'],d:0,g:'1 500 · 2 : 2 = 1 500.'}},
    {t:'Chống ô nhiễm tiếng ồn',
     h:'<p>Tiếng ồn to, kéo dài làm hại sức khoẻ và sinh hoạt. Có ba cách giảm:</p>'+y([['Tác động vào nguồn âm','cấm bóp còi, lắp ống xả giảm thanh, bảo dưỡng máy'],['Phân tán âm trên đường truyền','trồng nhiều cây xanh'],['Ngăn âm truyền đến tai','xây tường chắn, lắp kính hai lớp, đeo nút tai']]),
     hoi:{q:'Trồng cây xanh ven đường để giảm tiếng ồn là cách',o:['tác động vào nguồn âm','bịt tai','phân tán âm trên đường truyền','làm âm to hơn'],d:2,g:'Âm gặp lá cây bị phản xạ theo nhiều hướng.'}},
  ],
  nhoNhanh:[['Vật cứng, nhẵn','Phản xạ âm tốt'],['Vật mềm, xốp','Phản xạ âm kém'],['Khoảng cách','$d = [v*t|2]$'],['Siêu âm','Trên 20 000 Hz'],['Tiếng vang','Âm phản xạ đến chậm hơn ít nhất 1/15 s'],['Chống ồn','Giảm ở nguồn, phân tán, ngăn lại']],
  dang:[
    {t:'Phản xạ âm và chống tiếng ồn',ids:['px','on','to','ke','ch','vg','doi','bp','sa','pl','bpn','dem1','dem2','d1','d2'],
     nhan:'Hỏi vật nào phản xạ âm tốt, biện pháp nào giảm tiếng ồn, ứng dụng siêu âm.',
     cach:['Cứng, nhẵn thì phản xạ tốt; mềm, xốp thì kém.','Biện pháp: hỏi xem nó tác động ở nguồn, trên đường truyền hay ở chỗ người nghe.'],
     vd:{de:'Đeo nút tai khi làm việc trong xưởng thuộc cách nào?',giai:['Không đổi nguồn âm.','Ngăn âm truyền đến tai.']},
     sai:'Coi kính, đá hoa là vật giảm vang trong phòng.'},
    {t:'Tính khoảng cách, thời gian nhờ âm phản xạ',ids:['bien','vach','tgb','cach','ca','ph','d3'],
     nhan:'Có tàu đo độ sâu, người hét trước vách núi, máy dò cá.',
     cach:['Quãng đường âm đi = v · t.','Khoảng cách = quãng đường đó chia 2.','Hỏi thời gian thì lấy 2 · d chia v.'],
     vd:{de:'Đứng cách vách núi 510 m, sau bao lâu nghe tiếng vang? (v = 340 m/s)',giai:['Âm đi 2 · 510 = 1 020 m.','t = 1 020 : 340 = 3 s.']},
     sai:'Quên chia 2 khi tìm khoảng cách, quên nhân 2 khi tìm thời gian.'},
  ],
  giai:{bien:'Âm đi xuống rồi quay lên nên quãng đường gấp đôi độ sâu.',vach:'Âm đi đến vách núi rồi quay về.',tgb:'Quãng đường âm đi gấp đôi độ sâu.',cach:'Tính quãng đường âm đi trong khoảng thời gian đó rồi chia 2.',ca:'Âm đi xuống rồi quay lên nên chia 2.',ph:'Âm đi đến tường rồi quay về.'},
},7);
