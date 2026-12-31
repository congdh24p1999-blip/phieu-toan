/* Bài học: Khoa học tự nhiên 8, Bài 31. Hệ vận động ở người */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(31,{
  moTa:'Cấu tạo, chức năng của xương, khớp, cơ và cách bảo vệ hệ vận động, sơ cứu gãy xương.',
  mucTieu:['Nêu được cấu tạo hệ vận động phù hợp với chức năng.','Giải thích được tay, chân cử động như một đòn bẩy.','Nêu được cách phòng loãng xương, cong vẹo cột sống và sơ cứu gãy xương.'],
  lyThuyet:[
    {t:'Bộ xương và khớp',
     h:'<p>Bộ xương gồm <b>xương đầu, xương thân, xương chi</b>. Xương có <b>chất hữu cơ</b> (làm xương đàn hồi) và <b>chất khoáng</b>, chủ yếu là calcium (làm xương cứng).</p>'+y([['Khớp bất động','xương sọ'],['Khớp bán động','các đốt sống'],['Khớp động','khuỷu tay, đầu gối, vai']]),
     hoi:{q:'Khớp nào là khớp động?',o:['Khớp giữa các xương sọ','Khớp khuỷu tay','Khớp giữa các đốt sống','Khớp xương hàm trên'],d:1,g:'Khuỷu tay gập duỗi dễ dàng.'}},
    {t:'Cơ và sự vận động',
     h:'<p>Cơ bám vào xương qua gân. Cơ <b>co ngắn lại và phình to</b> thì kéo xương chuyển động quanh khớp. Khi gấp khuỷu tay: cơ hai đầu ở mặt trước co, cơ ba đầu ở mặt sau dãn.</p><p>Xương là đòn bẩy, <b>khớp là điểm tựa</b>, cơ tạo ra lực.</p>',
     hoi:{q:'Khi gấp khuỷu tay, cơ hai đầu',o:['dãn ra','không đổi','bị đứt','co lại, phồng lên'],d:3,g:'Cơ hai đầu kéo cẳng tay lên.'}},
    {t:'Bảo vệ hệ vận động',
     h:'<ul><li>Ăn đủ calcium, protein, vitamin D; tập thể dục vừa sức; ngồi thẳng, đeo ba lô hai vai.</li><li><b>Loãng xương:</b> xương giòn, dễ gãy, hay gặp ở người già.</li><li><b>Bong gân:</b> chườm lạnh, băng ép, nghỉ ngơi, không xoa dầu nóng.</li><li><b>Gãy xương:</b> giữ nguyên tư thế, dùng nẹp cố định qua hai khớp ở hai đầu chỗ gãy, đưa tới cơ sở y tế.</li></ul>',
     saiHay:'Tự nắn lại xương gãy. Đầu xương có thể đâm vào mạch máu, dây thần kinh.',
     hoi:{q:'Gặp người bị gãy xương cẳng tay, nên',o:['cố định bằng nẹp rồi đưa đi bệnh viện','nắn lại cho thẳng','xoa dầu nóng','cho cử động nhẹ'],d:0,g:'Phải giữ chỗ gãy không di lệch thêm.'}},
  ],
  nhoNhanh:[['Chất khoáng','Làm xương cứng'],['Chất hữu cơ','Làm xương đàn hồi'],['Cơ co','Ngắn lại, phình to, kéo xương'],['Khớp','Điểm tựa của đòn bẩy'],['Bong gân','Chườm lạnh, nghỉ ngơi'],['Gãy xương','Cố định, không nắn']],
  dang:[
    {t:'Cấu tạo và hoạt động',ids:['vd','db','zg'],
     nhan:'Hỏi vai trò xương, loại khớp, thí nghiệm đốt xương, ngâm xương trong acid.',
     cach:['Đốt xương: mất chất hữu cơ, xương giòn.','Ngâm trong acid: mất chất khoáng, xương dẻo.','Gắn vận động với đòn bẩy: xương, khớp, cơ.'],
     vd:{de:'Ngâm xương đùi gà trong giấm vài ngày, xương uốn cong được. Vì sao?',giai:['Acid hoà tan chất khoáng.','Còn lại chất hữu cơ nên xương mềm dẻo.']},
     sai:'Đảo vai trò của chất hữu cơ và chất khoáng.'},
    {t:'Bảo vệ hệ vận động, sơ cứu',ids:['bv','zp','zc','hs'],
     nhan:'Cho thói quen hoặc tình huống tai nạn, hỏi việc nên làm.',
     cach:['Thói quen tốt: đúng tư thế, vừa sức, đủ chất.','Tai nạn: giữ yên, không xoa bóp, không nắn.'],
     vd:{de:'Đeo ba lô lệch một vai lâu ngày có hại gì?',giai:['Cột sống chịu lực lệch.','Dễ bị cong vẹo cột sống.']},
     sai:'Xoa dầu nóng ngay khi bong gân, làm sưng nặng thêm.'},
  ],
  giai:{zp:'Chọn thói quen đúng tư thế, vừa sức, đủ chất. =>'},
},8);
