/* Bài học: Khoa học tự nhiên 8, Bài 24. Cường độ dòng điện và hiệu điện thế */
const {bai}=require('./ki-hieu-khtn.js');
module.exports=bai(24,{
  moTa:'Cường độ dòng điện, hiệu điện thế, đơn vị, cách mắc ampe kế, vôn kế và an toàn điện.',
  mucTieu:['Nêu được ý nghĩa và đơn vị của cường độ dòng điện, hiệu điện thế.','Mắc đúng ampe kế, vôn kế.','Đổi được đơn vị A, mA, V, kV.'],
  lyThuyet:[
    {t:'Cường độ dòng điện',
     h:'<p>Cường độ dòng điện ($I$) cho biết dòng điện <b>mạnh hay yếu</b>. Đơn vị: ampe (A); 1 A = 1 000 mA. Cùng một bóng đèn, $I$ càng lớn đèn càng sáng.</p><p>Đo bằng <b>ampe kế</b>, mắc <b>nối tiếp</b> với thiết bị, chốt dương nối về phía cực dương của nguồn.</p>',
     hoi:{q:'0,25 A bằng',o:['25 mA','250 mA','2,5 mA','2 500 mA'],d:1,g:'Nhân 1 000.'}},
    {t:'Hiệu điện thế',
     h:'<p>Nguồn điện tạo ra giữa hai cực của nó một <b>hiệu điện thế</b> ($U$). Đơn vị: vôn (V); 1 kV = 1 000 V.</p><p>Đo bằng <b>vôn kế</b>, mắc <b>song song</b> với thiết bị. Số vôn ghi trên thiết bị là hiệu điện thế định mức: dùng đúng số đó thì thiết bị chạy bình thường, thấp hơn thì yếu, cao hơn dễ hỏng.</p>',
     saiHay:'Mắc ampe kế thẳng vào hai cực của pin. Dòng điện rất lớn làm hỏng ampe kế và pin.',
     hoi:{q:'Vôn kế đo hiệu điện thế hai đầu đèn phải mắc',o:['nối tiếp với đèn','ở bất kì đâu','nối tiếp với pin','song song với đèn'],d:3,g:'Hai chốt vôn kế nối vào hai đầu đèn.'}},
    {t:'Nguồn điện và an toàn',
     h:'<p>Pin ghép nối tiếp thì hiệu điện thế cộng lại: 3 pin 1,5 V được 4,5 V. Điện gia đình 220 V rất nguy hiểm: không cắm điện khi tay ướt, không chạm dây trần, chỉ thực hành với nguồn dưới 40 V.</p>',
     hoi:{q:'Ghép nối tiếp 4 pin 1,5 V được bộ pin',o:['6 V','1,5 V','5,5 V','4 V'],d:0,g:'4 · 1,5 = 6 V.'}},
  ],
  nhoNhanh:[['Cường độ dòng điện','$I$, đơn vị A, đo bằng ampe kế'],['Hiệu điện thế','$U$, đơn vị V, đo bằng vôn kế'],['Ampe kế','Mắc nối tiếp'],['Vôn kế','Mắc song song'],['1 A; 1 kV','1 000 mA; 1 000 V'],['Pin nối tiếp','Cộng hiệu điện thế']],
  dang:[
    {t:'Khái niệm, cách mắc dụng cụ, an toàn',ids:['dl','an','kh','dc','dct','hpin','manh','anto','ng','sang','sd','chon','dem','d1','d2','d3'],
     nhan:'Hỏi ý nghĩa, dụng cụ đo, cách mắc, đèn sáng mạnh hay yếu.',
     cach:['Đo $I$: ampe kế nối tiếp. Đo $U$: vôn kế song song.','Chọn giới hạn đo nhỏ nhất mà vẫn lớn hơn giá trị cần đo.'],
     vd:{de:'Đèn ghi 6 V mắc vào nguồn 9 V thì sao?',giai:['Hiệu điện thế lớn hơn mức ghi trên đèn.','Đèn sáng quá mức, dễ cháy.']},
     sai:'Đổi chỗ cách mắc của ampe kế và vôn kế.'},
    {t:'Đổi đơn vị, đọc số chỉ, ghép pin',ids:['ma','am','mv','pin','soPin','kim'],
     nhan:'Cho số đo, số vạch, số pin.',
     cach:['A ra mA nhân 1 000; mA ra A chia 1 000.','Giá trị một vạch = giới hạn đo : số khoảng chia.','Số chỉ = số vạch · giá trị một vạch.'],
     vd:{de:'Ampe kế 3 A chia 30 khoảng, kim ở vạch 12. Đọc số chỉ.',giai:['Mỗi khoảng: 3 : 30 = 0,1 A.','12 · 0,1 = 1,2 A.']},
     sai:'Đọc luôn số vạch làm số chỉ.'},
  ],
  giai:{ma:'1 A bằng 1 000 mA.',am:'Chia cho 1 000.',mv:'Đổi giữa các đơn vị liền nhau: nhân hoặc chia 1 000.',pin:'Pin nối tiếp thì cộng hiệu điện thế.',soPin:'Chia hiệu điện thế cần có cho hiệu điện thế một pin.',kim:'Tính giá trị của một khoảng chia trước.'},
},8);
