/* Bài học: Khoa học tự nhiên 7, Bài 25. Hô hấp tế bào */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(25,{
  moTa:'Hô hấp tế bào diễn ra ở ti thể, phương trình, ý nghĩa và mối quan hệ hai chiều với quang hợp.',
  mucTieu:['Viết được phương trình hô hấp tế bào dạng chữ.','So sánh được quang hợp và hô hấp tế bào.','Giải thích được vì sao cần hô hấp để sống.'],
  lyThuyet:[
    {t:'Hô hấp tế bào',
     h:'<p>Trong <b>ti thể</b>, tế bào phân giải chất hữu cơ với oxygen, tạo carbon dioxide, nước và giải phóng năng lượng.</p>'+giua('Glucose + Oxygen -> Carbon dioxide + Nước + Năng lượng (ATP và nhiệt)')+'<p>Hô hấp diễn ra ở mọi tế bào sống, <b>cả ngày lẫn đêm</b>.</p>',
     saiHay:'Cây chỉ hô hấp vào ban đêm. Ban ngày cây vẫn hô hấp, chỉ là quang hợp mạnh hơn nên khó thấy.',
     hoi:{q:'Hô hấp tế bào diễn ra chủ yếu ở',o:['lục lạp','nhân','ti thể','khí khổng'],d:2,g:'Ti thể là nơi giải phóng năng lượng.'}},
    {t:'Quan hệ với quang hợp',
     h:bang(['','Quang hợp','Hô hấp tế bào'],[['Nơi diễn ra','lục lạp','ti thể'],['Nguyên liệu','nước, carbon dioxide','glucose, oxygen'],['Sản phẩm','glucose, oxygen','carbon dioxide, nước'],['Năng lượng','tích trữ','giải phóng'],['Khi nào','khi có ánh sáng','mọi lúc']])+'<p>Sản phẩm của quá trình này là nguyên liệu của quá trình kia.</p>',
     hoi:{q:'Quá trình nào tạo ra glucose?',o:['Quang hợp','Hô hấp tế bào','Thoát hơi nước','Bài tiết'],d:0,g:'Hô hấp thì ngược lại, phân giải glucose.'}},
    {t:'Liên hệ thực tế',
     h:'<ul><li>Vận động nhiều: hô hấp tăng để đủ năng lượng, ta thở nhanh, người nóng lên.</li><li>Ban đêm cây không quang hợp, chỉ hô hấp, lấy oxygen và thải carbon dioxide; phòng ngủ đóng kín không nên để nhiều cây.</li><li>Hơi thở làm đục nước vôi trong vì có carbon dioxide.</li></ul>',
     hoi:{q:'Ban đêm, cây trong phòng kín',o:['thải ra nhiều oxygen','lấy oxygen, thải carbon dioxide','không trao đổi khí','lấy carbon dioxide, thải oxygen'],d:1,g:'Không có ánh sáng thì chỉ còn hô hấp.'}},
  ],
  nhoNhanh:[['Bào quan','Ti thể'],['Nguyên liệu','Glucose, oxygen'],['Sản phẩm','Carbon dioxide, nước, năng lượng'],['Thời gian','Cả ngày lẫn đêm'],['Năng lượng','Hoá năng thành ATP và nhiệt'],['Ngược với quang hợp','Phân giải chất hữu cơ']],
  dang:[
    {t:'Bản chất hô hấp tế bào',ids:['hh','zp','zc','vd','hd'],
     nhan:'Hỏi nơi diễn ra, nguyên liệu, sản phẩm, đặc điểm, ví dụ đời sống.',
     cach:['Nhớ phương trình.','Loại các ý thuộc quang hợp: cần ánh sáng, tạo glucose, ở lục lạp.'],
     vd:{de:'Vì sao khi rét ta hay run?',giai:['Cơ co liên tục, hô hấp tăng.','Toả thêm nhiệt giữ ấm cơ thể.']},
     sai:'Lẫn hô hấp tế bào với hít thở. Hít thở chỉ đưa khí vào và ra.'},
    {t:'So sánh với quang hợp',ids:['ss'],
     nhan:'Hỏi một chất là nguyên liệu hay sản phẩm của quá trình nào.',
     cach:['Viết hai phương trình cạnh nhau.','Vế trái của cái này là vế phải của cái kia.'],
     vd:{de:'Oxygen là gì trong mỗi quá trình?',giai:['Sản phẩm của quang hợp.','Nguyên liệu của hô hấp tế bào.']},
     sai:'Đổi ngược vai trò của carbon dioxide.'},
  ],
  giai:{zp:'Bỏ các ý thuộc về quang hợp. =>'},
},7);
