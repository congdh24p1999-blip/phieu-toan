/* Bài học: Khoa học tự nhiên 7, Bài 13. Độ to và độ cao của âm */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(13,{
  sim:'kh-am',
  moTa:'Biên độ quyết định độ to, tần số quyết định độ cao của âm; đọc hình sóng âm trên dao động kí.',
  mucTieu:['Nêu được quan hệ giữa độ to và biên độ, độ cao và tần số.','Tính được tần số dao động.','So sánh được hai âm từ hình trên dao động kí.'],
  lyThuyet:[
    {t:'Biên độ và độ to',
     h:'<p><b>Biên độ dao động</b> là khoảng cách lớn nhất từ vị trí cân bằng đến điểm xa nhất mà vật tới. Biên độ càng lớn, âm càng <b>to</b>.</p><p>Gõ trống mạnh hơn, gảy đàn mạnh hơn thì âm to hơn.</p>',
     hoi:{q:'Muốn tiếng trống to hơn, ta',o:['gõ nhanh hơn','gõ mạnh hơn','căng mặt trống hơn','dùng trống nhỏ hơn'],d:1,g:'Gõ mạnh làm biên độ dao động lớn hơn.'}},
    {t:'Tần số và độ cao',
     h:'<p><b>Tần số</b> là số dao động trong một giây, đơn vị <b>héc (Hz)</b>.</p>'+giua('Tần số = số dao động : thời gian (s)')+'<p>Tần số càng lớn, âm càng <b>cao</b> (bổng); tần số càng nhỏ, âm càng <b>thấp</b> (trầm). Tai người thường nghe được từ 20 Hz đến 20 000 Hz.</p>',
     saiHay:'Âm cao là âm to. Tiếng muỗi vo ve rất cao nhưng rất nhỏ.',
     hoi:{q:'Vật thực hiện 300 dao động trong 2 s. Tần số là',o:['600 Hz','300 Hz','150 Hz','2 Hz'],d:2,g:'300 : 2 = 150.'}},
    {t:'Hình sóng âm trên dao động kí',
     h:y([['Đường cong nhô cao hơn','biên độ lớn hơn, âm to hơn'],['Các đỉnh dày hơn (nhiều dao động hơn)','tần số lớn hơn, âm cao hơn']])+'<p>Hai âm có thể cao như nhau mà to nhỏ khác nhau, hoặc ngược lại.</p>',
     hoi:{q:'Hai đường biểu diễn nhô cao bằng nhau, đường 1 có nhiều đỉnh hơn. Âm 1',o:['cao hơn, to như nhau','to hơn, cao như nhau','thấp hơn','nhỏ hơn'],d:0,g:'Biên độ bằng nhau nên to như nhau, tần số lớn hơn nên cao hơn.'}},
  ],
  nhoNhanh:[['Độ to','Do biên độ'],['Độ cao','Do tần số'],['1 Hz','1 dao động trong 1 giây'],['Tai người','20 Hz đến 20 000 Hz'],['Dây đàn căng hơn','Âm cao hơn'],['Gảy mạnh hơn','Âm to hơn']],
  dang:[
    {t:'Độ to, độ cao của âm',ids:['to','cao','hz','tph','cph','tru','dan','tai','bk','muo','not','ngh','dem','d1'],
     nhan:'Hỏi yếu tố quyết định độ to, độ cao, so sánh hai âm theo tần số.',
     cach:['To, nhỏ thì nghĩ đến biên độ.','Cao, thấp thì nghĩ đến tần số.','Nghe được: so với khoảng 20 đến 20 000 Hz.'],
     vd:{de:'Âm 100 Hz và âm 900 Hz, âm nào trầm hơn?',giai:['Tần số nhỏ hơn thì trầm hơn.','Âm 100 Hz.']},
     sai:'Nói âm 900 Hz to hơn. Tần số không cho biết độ to.'},
    {t:'Hình trên dao động kí và tính tần số',ids:['hai','f','n','t','ph','ct','d2'],
     nhan:'Cho hình sóng âm, hoặc số dao động và thời gian.',
     cach:['Đổi phút ra giây.','Tần số = số dao động : số giây.','Số dao động = tần số · số giây.'],
     vd:{de:'Dây đàn dao động 440 Hz. Trong 5 s có bao nhiêu dao động?',giai:['440 · 5 = 2 200 dao động.']},
     sai:'Để nguyên phút khi tính ra Hz.'},
  ],
  giai:{f:'Lấy số dao động chia số giây.',n:'Lấy tần số nhân số giây. =>',t:'Lấy số dao động chia tần số.',ph:'Đổi phút ra giây trước.',ct:'Tính tần số của từng con rồi trừ nhau.'},
},7);
