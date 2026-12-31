/* Bài học: Khoa học tự nhiên 7, Bài 28. Trao đổi khí ở sinh vật */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(28,{
  sim:'sinh-khikhong',
  moTa:'Khí khổng ở lá, các cơ quan trao đổi khí ở động vật và đường đi của khí ở người.',
  mucTieu:['Mô tả được hoạt động của khí khổng.','Ghép được động vật với cơ quan trao đổi khí.','Nêu được đường đi của khí trong hệ hô hấp người.'],
  lyThuyet:[
    {t:'Trao đổi khí và khí khổng',
     h:'<p>Trao đổi khí là việc cơ thể lấy oxygen hoặc carbon dioxide từ môi trường và thải khí kia ra, theo cơ chế <b>khuếch tán</b> từ nơi nồng độ cao đến nơi nồng độ thấp.</p><p>Ở thực vật, khí đi qua <b>khí khổng</b>, gồm hai tế bào hình hạt đậu. Tế bào hạt đậu no nước thì khí khổng <b>mở</b>, mất nước thì <b>đóng</b>.</p>',
     hoi:{q:'Khí khổng mở khi hai tế bào hạt đậu',o:['no nước','mất nước','chết đi','mất diệp lục'],d:0,g:'No nước, thành mỏng phía ngoài căng ra kéo khe mở.'}},
    {t:'Cơ quan trao đổi khí ở động vật',
     h:y([['Bề mặt cơ thể (da)','giun đất, thuỷ tức'],['Mang','cá, tôm, cua, trai'],['Hệ thống ống khí','châu chấu, ong, các côn trùng'],['Phổi','bò sát, chim, thú, người'],['Da và phổi','ếch, nhái']]),
     saiHay:'Cá voi, cá heo thở bằng mang. Chúng là thú nên thở bằng phổi.',
     hoi:{q:'Châu chấu trao đổi khí qua',o:['mang','phổi','da','hệ thống ống khí'],d:3,g:'Côn trùng có các ống khí mở ra bằng lỗ thở.'}},
    {t:'Trao đổi khí ở người',
     h:'<p>Khí hít vào: khoang mũi → hầu → thanh quản → khí quản → phế quản → <b>phế nang</b> ở phổi. Ở phế nang, oxygen đi vào máu, carbon dioxide từ máu đi ra rồi được thở ra.</p><p>Đun bếp than trong phòng kín rất nguy hiểm: oxygen giảm, khí carbon monoxide sinh ra gây ngạt.</p>',
     hoi:{q:'Ở người, trao đổi khí với máu diễn ra tại',o:['khí quản','khoang mũi','phế nang','thanh quản'],d:2,g:'Phế nang có thành mỏng và nhiều mao mạch.'}},
  ],
  nhoNhanh:[['Cơ chế','Khuếch tán: cao đến thấp'],['Khí khổng mở','Tế bào hạt đậu no nước'],['Cá, tôm','Mang'],['Côn trùng','Hệ thống ống khí'],['Giun đất','Bề mặt cơ thể (da)'],['Người','Phế nang trong phổi']],
  dang:[
    {t:'Khí khổng, đường đi của khí',ids:['tk','ud','zc','kk'],
     nhan:'Hỏi cơ chế, khí khổng đóng mở, thứ tự các bộ phận của đường hô hấp, giữ gìn sức khoẻ.',
     cach:['Khí luôn đi từ nơi nhiều đến nơi ít.','Quang hợp mạnh thì khí khổng cần mở để nhận carbon dioxide.'],
     vd:{de:'Trưa nắng gắt, thiếu nước, khí khổng thế nào?',giai:['Tế bào hạt đậu mất nước.','Khí khổng đóng, hạn chế thoát hơi nước.']},
     sai:'Đảo thứ tự khí quản và thanh quản.'},
    {t:'Cơ quan trao đổi khí của động vật',ids:['cq','zp'],
     nhan:'Cho tên động vật, hỏi nó trao đổi khí bằng gì.',
     cach:['Xếp con vật vào nhóm trước: cá, côn trùng, lưỡng cư, bò sát, chim, thú.','Rồi suy ra cơ quan.'],
     vd:{de:'Cá heo trao đổi khí bằng gì?',giai:['Cá heo là thú.','Bằng phổi.']},
     sai:'Xếp theo nơi sống: cứ ở nước là thở bằng mang.'},
  ],
  giai:{zp:'Xếp từng con vào nhóm động vật rồi suy ra cơ quan trao đổi khí. =>'},
},7);
