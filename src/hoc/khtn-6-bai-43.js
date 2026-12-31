/* Bài học: Khoa học tự nhiên 6, Bài 43. Trọng lượng, lực hấp dẫn */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(43,{
  moTa:'Lực hấp dẫn, trọng lượng, phân biệt khối lượng với trọng lượng và cách tính trọng lượng.',
  mucTieu:['Nêu được khái niệm lực hấp dẫn, trọng lượng.','Phân biệt khối lượng và trọng lượng.','Tính được trọng lượng khi biết khối lượng.'],
  lyThuyet:[
    {t:'Lực hấp dẫn',
     h:'<p>Mọi vật có khối lượng đều <b>hút lẫn nhau</b>. Lực đó gọi là lực hấp dẫn. Hai quyển sách cũng hút nhau nhưng rất yếu; Trái Đất rất nặng nên lực hút của nó lên mọi vật thì ta thấy rõ.</p>',
     hoi:{q:'Thả tay, viên phấn rơi xuống là do',o:['gió đẩy','lực hút của Trái Đất','viên phấn mềm','lực đẩy của tay'],d:1,g:'Trái Đất hút mọi vật về phía nó.'}},
    {t:'Trọng lượng',
     h:'<p><b>Trọng lượng</b> (P) là độ lớn lực hút của Trái Đất lên vật, đo bằng <b>niutơn</b>. Lực này có phương <b>thẳng đứng</b>, chiều <b>từ trên xuống</b>.</p>'+giua('P = 10 · m')+'<p>P tính bằng N, m tính bằng <b>kg</b>. Quả cân 100 g có trọng lượng 1 N.</p>',
     saiHay:'Để nguyên gam rồi nhân 10. Vật 200 g = 0,2 kg có trọng lượng 2 N, không phải 2 000 N.',
     hoi:{q:'Túi gạo 5 kg có trọng lượng',o:['5 N','0,5 N','500 N','50 N'],d:3,g:'10 · 5 = 50.'}},
    {t:'Khối lượng khác trọng lượng',
     h:bang(['','Khối lượng','Trọng lượng'],[['Cho biết','lượng chất của vật','lực hút của Trái Đất lên vật'],['Đơn vị','kg','N'],['Lên Mặt Trăng','<b>không đổi</b>','<b>giảm</b> khoảng 6 lần']]),
     hoi:{q:'Một người 60 kg lên Mặt Trăng thì khối lượng',o:['vẫn 60 kg','còn 10 kg','bằng 0','tăng lên'],d:0,g:'Lượng chất trong người không đổi, chỉ có trọng lượng giảm.'}},
  ],
  nhoNhanh:[['Lực hấp dẫn','Lực hút giữa các vật có khối lượng'],['Trọng lượng','P = 10 · m'],['Đơn vị','P: N; m: kg'],['100 g','Nặng 1 N'],['Phương, chiều','Thẳng đứng, từ trên xuống'],['Lên Mặt Trăng','Khối lượng không đổi, trọng lượng giảm']],
  dang:[
    {t:'Lực hấp dẫn, khối lượng và trọng lượng',ids:['tl','ss','dn','hd','ch','dhv','ta','tr','le','dv','dem1','d1','d2'],
     nhan:'Hỏi khái niệm, phương chiều, cái gì đổi khi lên Mặt Trăng.',
     cach:['Đơn vị kg: khối lượng. Đơn vị N: trọng lượng.','Trọng lượng luôn hướng thẳng xuống.'],
     vd:{de:'Trên bao gạo ghi 10 kg. Đó là khối lượng hay trọng lượng?',giai:['Đơn vị là kg.','Đó là khối lượng, trọng lượng là 100 N.']},
     sai:'Nói “trọng lượng của em là 40 kg”.'},
    {t:'Tính trọng lượng, khối lượng',ids:['p','pg','m','hanh','xe','tnl'],
     nhan:'Cho khối lượng hỏi trọng lượng hoặc ngược lại.',
     cach:['Đổi khối lượng ra kg.','P = 10 · m; m = P : 10.','Ở nơi khác thì thay số 10 bằng số đề cho.'],
     vd:{de:'Vật có trọng lượng 35 N. Khối lượng là bao nhiêu?',giai:['m = P : 10','= 35 : 10 = 3,5 kg.']},
     sai:'Dùng số 10 cho vật ở trên Mặt Trăng.'},
  ],
  giai:{p:'Nhân khối lượng (kg) với 10.',pg:'Đổi gam ra kilôgam trước.',m:'Lấy trọng lượng chia cho 10.',hanh:'Nhân khối lượng với trọng lượng của 1 kg ở nơi đó.',xe:'Tính tổng khối lượng trước.',tnl:'Tính trọng lượng của một quả cân trước.'},
},6);
