/* Bài học: Sinh học 10, Bài 25. Một số bệnh do virus và các thành tựu nghiên cứu ứng dụng virus */
const {bai,y}=require('./ki-hieu-sinh.js');
module.exports=bai(25,{
  moTa:'Phương thức lây truyền, một số bệnh do virus như HIV, cúm, cách phòng bệnh và ứng dụng của virus.',
  mucTieu:['Nêu được phương thức lây truyền của virus ở người, động vật, thực vật.','Trình bày được diễn biến nhiễm HIV, bệnh cúm và cách phòng.','Giải thích được vì sao virus RNA nhiều biến thể.','Kể được ứng dụng của virus.'],
  lyThuyet:[
    {t:'Virus lây truyền thế nào',
     h:`${y([['Lây ngang','hô hấp, tiêu hoá, máu, tình dục, vết trầy xước, vật trung gian (muỗi)'],['Lây dọc','mẹ truyền sang con'],['Ở thực vật','qua vết thương, côn trùng, dụng cụ; giữa các tế bào qua cầu sinh chất; qua hạt, cành giống']])}`,
     hoi:{q:'Virus lan từ tế bào này sang tế bào khác của cây qua',o:['khí khổng','mạch máu','thành tế bào','cầu sinh chất'],d:3,g:'Thành cellulose cản virus, chỉ có thể đi qua cầu sinh chất và mạch dẫn.'}},
    {t:'HIV và AIDS',
     h:'<p>HIV tấn công <b>tế bào T hỗ trợ (T CD4)</b>, làm hệ miễn dịch suy yếu dần. Khi số tế bào này xuống dưới <b>200 tế bào/mm<sup>3</sup></b> máu là giai đoạn <b>AIDS</b>, bệnh cơ hội xuất hiện.</p><p>Lây qua: <b>máu, tình dục, mẹ sang con</b>. Không lây qua bắt tay, ăn chung, muỗi đốt. Phối hợp nhiều thuốc kháng virus để giảm khả năng HIV kháng thuốc.</p>',
     saiHay:'Coi nhiễm HIV là AIDS. AIDS là giai đoạn cuối của nhiễm HIV.',
     hoi:{q:'HIV không lây qua',o:['ăn chung mâm','dùng chung kim tiêm','quan hệ tình dục không an toàn','mẹ sang con'],d:0,g:'HIV không sống lâu ngoài cơ thể và không lây qua đường ăn uống.'}},
    {t:'Cúm và biến thể mới',
     h:'<p>Virus cúm có gai H, N, lây qua <b>đường hô hấp</b>. Virus RNA có tốc độ đột biến cao vì enzyme sao chép RNA <b>không có khả năng sửa sai</b>, nên thường có biến thể mới và vaccine cúm phải cập nhật hằng năm.</p>',
     hoi:{q:'Virus RNA nhiều biến thể vì',o:['kích thước lớn','sống lâu ngoài môi trường','enzyme sao chép RNA không sửa sai','có vỏ ngoài'],d:2,g:'Sai sót tích luỹ nhanh qua mỗi lần nhân lên.'}},
    {t:'Phòng bệnh và ứng dụng',
     h:'<ul><li>Phòng: tiêm vaccine, vệ sinh, diệt vật trung gian, cách li người bệnh, giống cây sạch bệnh.</li><li>Kháng sinh <b>không</b> diệt được virus.</li><li>Ứng dụng: sản xuất vaccine, thuốc trừ sâu từ virus, thể thực khuẩn chữa bệnh nhiễm khuẩn, vector chuyển gene.</li></ul>',
     hoi:{q:'Bị cúm không nên tự uống kháng sinh vì',o:['kháng sinh đắt','kháng sinh không tác dụng với virus','kháng sinh làm sốt','cúm do vi khuẩn'],d:1,g:'Virus không có thành tế bào, ribosome để kháng sinh tác động.'}},
  ],
  nhoNhanh:[['HIV','Tấn công tế bào T hỗ trợ'],['AIDS','Dưới 200 tế bào T/mm³ máu'],['Ba đường lây HIV','Máu, tình dục, mẹ sang con'],['Virus RNA','Đột biến nhanh'],['Kháng sinh','Không diệt virus'],['Do virus','Cúm, sởi, dại, bại liệt, sốt xuất huyết']],
  dang:[
    {t:'Bệnh, đường lây',ids:['p','b','l'],
     nhan:'Hỏi bệnh nào do virus, lây qua đường nào.',
     cach:['Do virus: cúm, sởi, thuỷ đậu, dại, bại liệt, viêm gan B, sốt xuất huyết, tay chân miệng.','Do vi khuẩn: lao, tả, uốn ván, thương hàn. Do kí sinh trùng: sốt rét.'],
     vd:{de:'Sốt rét và sốt xuất huyết khác nhau thế nào về tác nhân?',giai:['Sốt rét do trùng sốt rét.','Sốt xuất huyết do virus Dengue. Cả hai đều do muỗi truyền.']},
     sai:'Xếp bệnh lao, bệnh tả vào nhóm do virus.'},
    {t:'Giải thích, đọc biểu đồ, xử lí tình huống',ids:['q1','q2','d1','d2'],
     nhan:'Biểu đồ số tế bào T và lượng HIV, tình huống mùa dịch.',
     cach:['Lượng virus tăng thì số tế bào T giảm.','Mỗi biện pháp chặn một khâu: nguồn bệnh, đường lây, người lành.'],
     vd:{de:'Đeo khẩu trang, mở cửa sổ phòng cúm nhờ tác động vào khâu nào?',giai:['Cúm lây qua giọt bắn đường hô hấp.','Hai việc này cắt đường lây.']},
     sai:'Cho rằng dùng nhiều thuốc là để virus chết hết ngay.'},
  ],
},10);
