/* Bài học: Khoa học tự nhiên 8, Bài 42. Quần thể sinh vật */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(42,{
  moTa:'Khái niệm quần thể, mật độ, tỉ lệ giới tính, nhóm tuổi, kiểu phân bố và bảo vệ quần thể.',
  mucTieu:['Nhận ra được quần thể sinh vật.','Nêu được các đặc trưng cơ bản của quần thể.','Tính được mật độ, kích thước quần thể.'],
  lyThuyet:[
    {t:'Quần thể là gì?',
     h:'<p>Quần thể là tập hợp các cá thể <b>cùng loài</b>, sống trong cùng khoảng không gian, vào cùng thời gian, có khả năng <b>sinh sản</b> tạo thế hệ mới.</p><p>Vd: các cây thông nhựa trên một quả đồi. “Các con chim trong rừng” không phải vì gồm nhiều loài.</p>',
     hoi:{q:'Tập hợp nào là quần thể?',o:['Các con cá trong hồ','Cỏ và châu chấu trên đồng','Đàn voi trong một khu rừng','Côn trùng trong vườn'],d:2,g:'Cùng loài, cùng nơi, cùng thời gian.'}},
    {t:'Đặc trưng của quần thể',
     h:y([['Mật độ','số cá thể trên một đơn vị diện tích hoặc thể tích'],['Tỉ lệ giới tính','tỉ lệ đực, cái, ảnh hưởng tới sinh sản'],['Thành phần nhóm tuổi','trước sinh sản, sinh sản, sau sinh sản; vẽ bằng tháp tuổi'],['Kiểu phân bố','theo nhóm, đều, ngẫu nhiên']])+'<p>Tháp tuổi đáy rộng: quần thể <b>phát triển</b>; đáy vừa phải: ổn định; đáy hẹp: suy giảm.</p>',
     saiHay:'Kiểu phân bố thường gặp nhất là theo nhóm, không phải phân bố đều.',
     hoi:{q:'Tháp tuổi có đáy hẹp cho thấy quần thể',o:['suy giảm','phát triển','ổn định','mới hình thành'],d:0,g:'Ít cá thể non thay thế.'}},
    {t:'Kích thước và bảo vệ quần thể',
     h:'<p>Số cá thể thay đổi do <b>sinh, tử, nhập cư, xuất cư</b>:</p>'+giua('số sau = số đầu + sinh − tử + nhập cư − xuất cư')+'<p>Bảo vệ: giữ môi trường sống tự nhiên, khai thác hợp lí, lập khu bảo tồn, kiểm soát dịch bệnh.</p>',
     hoi:{q:'Yếu tố làm giảm số cá thể của quần thể là',o:['sinh sản','nhập cư','thức ăn dồi dào','xuất cư'],d:3,g:'Cá thể rời đi nơi khác.'}},
  ],
  nhoNhanh:[['Quần thể','Cùng loài, cùng nơi, cùng thời gian, sinh sản được'],['Mật độ','Số cá thể : diện tích'],['Ba nhóm tuổi','Trước, đang, sau sinh sản'],['Đáy tháp rộng','Phát triển'],['Phân bố hay gặp nhất','Theo nhóm']],
  dang:[
    {t:'Nhận biết quần thể và đặc trưng',ids:['qt','vd','th'],
     nhan:'Cho tập hợp sinh vật hoặc tháp tuổi, hỏi có phải quần thể, xu hướng.',
     cach:['Kiểm tra: có đúng một loài không?','Tên chung như “chim”, “cá”, “cây cỏ” thường gồm nhiều loài.'],
     vd:{de:'Các cây lúa trong một thửa ruộng có phải quần thể không?',giai:['Cùng loài, cùng nơi, cùng thời gian, sinh sản được.','Là quần thể.']},
     sai:'Coi cá trong ao là một quần thể khi ao có nhiều loài cá.'},
    {t:'Tính mật độ, số cá thể',ids:['md','sl','bd'],
     nhan:'Cho diện tích, số lượng, tỉ lệ sinh, tử.',
     cach:['Mật độ = số cá thể : diện tích.','Số sau một năm = số đầu · (1 + tỉ lệ sinh − tỉ lệ tử).'],
     vd:{de:'Quần thể 1 000 con, sinh 12%, tử 5%. Sau một năm có bao nhiêu con?',giai:['1 000 · (12% − 5%) = 70.','1 000 + 70 = 1 070 con.']},
     sai:'Trả lời 70, là số tăng thêm chứ không phải số sau một năm.'},
  ],
  giai:{vd:'Bỏ các tập hợp gồm nhiều loài. =>',md:'Chia số cá thể cho diện tích.',sl:'Tính xem diện tích ao gấp mấy lần diện tích trong mật độ.',bd:'Tính số tăng thêm rồi cộng với số ban đầu.'},
},8);
