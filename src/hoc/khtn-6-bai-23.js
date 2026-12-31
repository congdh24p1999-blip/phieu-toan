/* Bài học: Khoa học tự nhiên 6, Bài 23. Tổ chức cơ thể đa bào */
const {bai,y,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(23,{
  moTa:'Các cấp tổ chức của cơ thể đa bào từ tế bào, mô, cơ quan, hệ cơ quan đến cơ thể.',
  mucTieu:['Kể được các cấp tổ chức theo thứ tự.','Gọi đúng tên mô, cơ quan, hệ cơ quan ở người và cây.','Nêu được sự phối hợp giữa các hệ cơ quan.'],
  lyThuyet:[
    {t:'Năm cấp tổ chức',
     h:giua('Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể')+bang(['Cấp','Là gì','Ví dụ'],[['Mô','nhiều tế bào giống nhau cùng làm một việc','mô cơ tim, mô biểu bì lá'],['Cơ quan','nhiều mô hợp lại','tim, dạ dày, lá'],['Hệ cơ quan','nhiều cơ quan cùng phối hợp','hệ tuần hoàn, hệ rễ']]),
     saiHay:'Gọi trái tim là mô. Tim gồm nhiều loại mô nên là cơ quan.',
     hoi:{q:'Dạ dày thuộc cấp tổ chức nào?',o:['Mô','Cơ quan','Tế bào','Hệ cơ quan'],d:1,g:'Dạ dày gồm nhiều mô khác nhau.'}},
    {t:'Hệ cơ quan ở người',
     h:bang(['Hệ','Cơ quan chính'],[['Tuần hoàn','tim, mạch máu'],['Hô hấp','mũi, khí quản, phổi'],['Tiêu hoá','miệng, thực quản, dạ dày, ruột, gan'],['Bài tiết','thận, bàng quang'],['Thần kinh','não, tuỷ sống, dây thần kinh']]),
     hoi:{q:'Phổi thuộc hệ',o:['tuần hoàn','bài tiết','thần kinh','hô hấp'],d:3,g:'Phổi lấy oxygen và thải carbon dioxide.'}},
    {t:'Hệ cơ quan ở cây',
     h:y([['Hệ rễ','rễ: hút nước và chất khoáng'],['Hệ chồi','thân, lá, hoa, quả: nâng đỡ, vận chuyển, quang hợp, sinh sản']])+'<p>Các hệ cơ quan phối hợp với nhau: một hệ hỏng thì cả cơ thể bị ảnh hưởng.</p>',
     hoi:{q:'Hoa thuộc hệ nào của cây?',o:['Hệ chồi','Hệ rễ','Hệ tuần hoàn','Hệ tiêu hoá'],d:0,g:'Hệ chồi gồm thân, lá, hoa, quả.'}},
  ],
  nhoNhanh:[['Thứ tự','Tế bào, mô, cơ quan, hệ cơ quan, cơ thể'],['Mô','Nhiều tế bào giống nhau'],['Cơ quan','Nhiều mô'],['Hệ tuần hoàn','Tim, mạch máu'],['Hệ chồi','Thân, lá, hoa, quả'],['Hệ rễ','Rễ']],
  dang:[
    {t:'Các cấp tổ chức',ids:['tc','tt','cd','zc'],
     nhan:'Hỏi cấp liền trên, liền dưới hoặc một bộ phận thuộc cấp nào.',
     cach:['Viết dãy năm cấp theo thứ tự.','Bộ phận có hình dạng riêng, gồm nhiều mô: cơ quan.'],
     vd:{de:'Nhiều tế bào biểu bì lá xếp sát nhau cùng bảo vệ lá là cấp nào?',giai:['Các tế bào giống nhau, cùng chức năng.','Đó là mô.']},
     sai:'Đảo thứ tự mô và cơ quan.'},
    {t:'Cơ quan và chức năng',ids:['hq','zg','ch'],
     nhan:'Hỏi cơ quan thuộc hệ nào, có chức năng gì.',
     cach:['Nghĩ tới việc cơ quan đó làm, rồi tìm hệ có việc đó.'],
     vd:{de:'Thận làm gì, thuộc hệ nào?',giai:['Thận lọc máu tạo nước tiểu.','Thuộc hệ bài tiết.']},
     sai:'Xếp gan vào hệ tuần hoàn. Gan thuộc hệ tiêu hoá.'},
  ],
  giai:{},
},6);
