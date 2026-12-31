/* Bài học: Khoa học tự nhiên 8, Bài 26. Năng lượng nhiệt và nội năng */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(26,{
  moTa:'Chuyển động của phân tử, nội năng và quan hệ với nhiệt độ, cách làm thay đổi nội năng.',
  mucTieu:['Nêu được các phân tử chuyển động không ngừng.','Nêu được khái niệm năng lượng nhiệt, nội năng.','Giải thích được hiện tượng bằng chuyển động phân tử.'],
  lyThuyet:[
    {t:'Phân tử chuyển động không ngừng',
     h:'<p>Vật chất cấu tạo từ các phân tử, nguyên tử; giữa chúng có khoảng cách. Chúng <b>chuyển động không ngừng</b>. Nhiệt độ càng cao, chuyển động càng <b>nhanh</b>.</p><p>Bằng chứng: hạt phấn hoa trong nước chuyển động hỗn loạn vì bị các phân tử nước va đập từ mọi phía không đều nhau.</p>',
     hoi:{q:'Nhỏ mực vào cốc nước nào thì mực lan nhanh nhất?',o:['Nước 10 °C','Nước 25 °C','Nước 40 °C','Nước 80 °C'],d:3,g:'Nhiệt độ cao, phân tử chuyển động nhanh.'}},
    {t:'Nội năng',
     h:'<p><b>Nội năng</b> của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật. Nhiệt độ tăng thì động năng của các phân tử tăng nên nội năng tăng.</p><p>Khi nước đang sôi, nhiệt độ không tăng nữa; năng lượng nhận được dùng để tách các phân tử ra xa nhau.</p>',
     saiHay:'Coi nội năng là năng lượng do cả vật chuyển động. Đó là động năng của vật.',
     hoi:{q:'Nhiệt độ của vật tăng thì',o:['phân tử chuyển động nhanh hơn, nội năng tăng','phân tử to ra','khối lượng vật tăng','phân tử đứng yên'],d:0,g:'Động năng của các phân tử tăng.'}},
    {t:'Làm thay đổi nội năng',
     h:'<p>Có hai cách:</p>'+y([['Truyền nhiệt','đun nước, thả đá vào nước ấm'],['Thực hiện công','xoa hai tay, cưa gỗ, đóng đinh, cọ xát']])+'<p>Vật nóng truyền năng lượng cho vật lạnh: nội năng vật nóng giảm, nội năng vật lạnh tăng.</p>',
     hoi:{q:'Cưa gỗ làm lưỡi cưa nóng lên là do',o:['truyền nhiệt từ gỗ','thực hiện công khi cọ xát','ánh nắng','lưỡi cưa dẫn điện'],d:1,g:'Cọ xát làm phân tử chuyển động nhanh hơn.'}},
  ],
  nhoNhanh:[['Phân tử','Chuyển động không ngừng'],['Nóng hơn','Chuyển động nhanh hơn'],['Nội năng','Động năng + thế năng của các phân tử'],['Thay đổi nội năng','Truyền nhiệt hoặc thực hiện công'],['Nước đang sôi','Nhiệt độ không tăng, nội năng vẫn tăng']],
  dang:[
    {t:'Chuyển động phân tử',ids:['pt','bk','cl','dau','kq','chon','d1'],
     nhan:'Hỏi hạt phấn hoa, mực lan, mùi thơm bay, muối ngấm.',
     cach:['Hiện tượng tự lan ra là do phân tử chuyển động.','Cốc nóng hơn thì lan nhanh hơn.'],
     vd:{de:'Vì sao mở lọ nước hoa, cả phòng thấy thơm?',giai:['Phân tử nước hoa chuyển động không ngừng.','Chúng xen vào giữa các phân tử không khí rồi lan khắp phòng.']},
     sai:'Coi cát bay, bụi bay theo gió là chuyển động của phân tử.'},
    {t:'Nội năng và sự thay đổi nội năng',ids:['gt','dn','soi','cx','nn','cach','dem','d2','d3'],
     nhan:'Hỏi nội năng tăng hay giảm, vì sao vật nóng lên.',
     cach:['Nhiệt độ tăng: nội năng tăng. Nhiệt độ giảm: nội năng giảm.','Xét có vật nóng truyền nhiệt không, hay do cọ xát, va đập.'],
     vd:{de:'Thả thìa lạnh vào cốc nước nóng. Nội năng của thìa thay đổi thế nào?',giai:['Thìa nhận nhiệt, nóng lên.','Nội năng của thìa tăng.']},
     sai:'Cho rằng nhiệt độ không đổi thì nội năng không đổi. Khi sôi, nội năng vẫn tăng.'},
  ],
},8);
