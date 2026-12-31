/* Bài học: Khoa học tự nhiên 7, Bài 15. Năng lượng ánh sáng. Tia sáng, vùng tối */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(15,{
  sim:'kh-bongtoi',
  moTa:'Ánh sáng là một dạng năng lượng; cách vẽ tia sáng, ba loại chùm sáng, vùng tối và vùng tối không hoàn toàn.',
  mucTieu:['Nêu được ví dụ ánh sáng mang năng lượng.','Nhận ra chùm song song, hội tụ, phân kì.','Giải thích và vẽ được vùng tối.'],
  lyThuyet:[
    {t:'Ánh sáng mang năng lượng',
     h:'<p>Ánh sáng làm nóng vật, giúp cây quang hợp, làm pin quang điện phát điện. Vậy ánh sáng là một dạng năng lượng, có thể chuyển hoá thành nhiệt năng, hoá năng, điện năng.</p>',
     hoi:{q:'Đèn năng lượng mặt trời đổi năng lượng ánh sáng thành',o:['hoá năng của thức ăn','điện năng','năng lượng âm','thế năng'],d:1,g:'Pin quang điện biến quang năng thành điện năng.'}},
    {t:'Tia sáng và chùm sáng',
     h:'<p>Trong không khí, ánh sáng truyền theo đường thẳng. Tia sáng được biểu diễn bằng <b>đường thẳng có mũi tên</b> chỉ hướng truyền.</p>'+y([['Chùm song song','các tia không giao nhau trên đường truyền'],['Chùm hội tụ','các tia gặp nhau trên đường truyền'],['Chùm phân kì','các tia loe rộng ra']]),
     saiHay:'Nhầm hội tụ với phân kì. Hãy đi theo chiều mũi tên: chụm lại là hội tụ, loe ra là phân kì.',
     hoi:{q:'Chùm sáng phát ra từ một bóng đèn nhỏ, không có chụp là chùm',o:['song song','hội tụ','phân kì','không có tia nào'],d:2,g:'Các tia đi ra mọi phía nên loe rộng.'}},
    {t:'Vùng tối',
     h:'<p>Vật cản chắn ánh sáng tạo ra vùng không nhận được ánh sáng ở phía sau.</p>'+y([['Nguồn sáng hẹp (đèn pin nhỏ)','chỉ có <b>vùng tối</b>, ranh giới rõ nét'],['Nguồn sáng rộng (đèn ống, Mặt Trời)','có vùng tối và <b>vùng tối không hoàn toàn</b> bao quanh, ranh giới mờ']])+'<p>Nhật thực xảy ra khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất, bóng của Mặt Trăng in lên Trái Đất.</p>',
     hoi:{q:'Vùng nhận được ánh sáng từ một phần của nguồn sáng rộng gọi là',o:['vùng tối không hoàn toàn','vùng tối','vùng sáng','vùng phản xạ'],d:0,g:'Chỉ nhận một phần nên sáng mờ.'}},
  ],
  nhoNhanh:[['Ánh sáng','Là một dạng năng lượng'],['Tia sáng','Đường thẳng có mũi tên'],['Chùm hội tụ','Các tia gặp nhau'],['Chùm phân kì','Các tia loe rộng ra'],['Nguồn hẹp','Bóng rõ nét'],['Nguồn rộng','Có thêm vùng tối không hoàn toàn']],
  dang:[
    {t:'Năng lượng ánh sáng, tia sáng, chùm sáng',ids:['as','ts','nn','pin','ch','ch3','mt','dem2','d1'],
     nhan:'Hỏi hiện tượng chứng tỏ ánh sáng mang năng lượng, tên chùm sáng trong hình.',
     cach:['Tìm biểu hiện: nóng lên, phát điện, có phản ứng hoá học.','Nhìn chùm sáng theo chiều mũi tên.'],
     vd:{de:'Phơi thóc ngoài nắng, năng lượng ánh sáng chuyển thành dạng nào?',giai:['Thóc nóng lên và khô.','Quang năng thành nhiệt năng.']},
     sai:'Vẽ tia sáng không có mũi tên.'},
    {t:'Vùng tối và cách tính bóng',ids:['vt','ph','lop','nt','gan','vm','vh','bo','bg','man','dem1','d2','d3'],
     nhan:'Hỏi vùng nào trên màn, vì sao bóng mờ, hoặc tính chiều cao theo bóng nắng.',
     cach:['Xác định nguồn sáng hẹp hay rộng.','Cùng lúc, chiều cao và bóng nắng tỉ lệ thuận.','Đĩa và vùng tối trên màn: tỉ số bằng tỉ số khoảng cách đến nguồn.'],
     vd:{de:'Cọc cao 1 m có bóng 0,8 m. Cùng lúc, cây có bóng 4 m cao bao nhiêu?',giai:['4 : 0,8 = 5 lần.','Cây cao 1 · 5 = 5 m.']},
     sai:'Với màn chắn, lấy khoảng cách từ đĩa đến màn thay cho khoảng cách từ nguồn đến màn.'},
  ],
  giai:{mt:'Lấy quãng đường chia tốc độ, chú ý đổi triệu km.',bo:'Bóng nắng tỉ lệ thuận với chiều cao.',bg:'Tính xem bóng dài gấp mấy lần chiều cao.',man:'Lập tỉ số khoảng cách từ nguồn đến màn và từ nguồn đến đĩa.'},
},7);
