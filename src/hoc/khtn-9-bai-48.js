/* Bài học: Khoa học tự nhiên 9, Bài 48. Ứng dụng công nghệ di truyền vào đời sống */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(48,{
  moTa:'Ứng dụng công nghệ di truyền trong nông nghiệp, y tế, pháp y, môi trường và vấn đề đạo đức sinh học.',
  mucTieu:['Nêu được ứng dụng của công nghệ di truyền theo từng lĩnh vực.','Nhận ra sinh vật biến đổi gene.','Nêu được vấn đề đạo đức sinh học cần lưu ý.'],
  lyThuyet:[
    {t:'Công nghệ di truyền',
     h:'<p>Công nghệ di truyền gồm các kĩ thuật thao tác trên gene, ví dụ chuyển một gene mong muốn từ sinh vật này sang sinh vật khác. Sinh vật nhận gene được gọi là <b>sinh vật biến đổi gene (GMO)</b>.</p><p>Giống tạo bằng lai giống truyền thống, chiết cành, ghép cây <b>không</b> phải sinh vật biến đổi gene.</p>',
     hoi:{q:'Sinh vật nào là sinh vật biến đổi gene?',o:['Lợn lai kinh tế','Cây cam ghép','Dưa hấu tam bội','Ngô Bt kháng sâu'],d:3,g:'Ngô Bt được chuyển gene từ vi khuẩn.'}},
    {t:'Ứng dụng theo lĩnh vực',
     h:y([['Nông nghiệp','ngô Bt kháng sâu, lúa vàng giàu β-carotene, đu đủ kháng virus'],['Y tế','sản xuất insulin bằng vi khuẩn, vaccine, liệu pháp gene'],['Pháp y','phân tích DNA để tìm thủ phạm, xác định huyết thống'],['Môi trường','vi khuẩn phân giải dầu tràn, kim loại nặng']]),
     hoi:{q:'Dùng vi khuẩn sản xuất insulin là ứng dụng trong',o:['nông nghiệp','y tế','pháp y','môi trường'],d:1,g:'Insulin dùng chữa bệnh tiểu đường.'}},
    {t:'Đạo đức sinh học',
     h:'<p>Cần kiểm tra kĩ độ an toàn, ghi nhãn sản phẩm biến đổi gene, tránh gene phát tán ra tự nhiên. Không dùng công nghệ di truyền để nhân bản người, tạo vũ khí sinh học; phải bảo mật thông tin di truyền cá nhân.</p>',
     saiHay:'Cho rằng thực phẩm biến đổi gene nào cũng độc. Sản phẩm được cấp phép đã qua đánh giá an toàn; người dùng có quyền biết qua nhãn.',
     hoi:{q:'Ghi nhãn sản phẩm biến đổi gene nhằm',o:['cho người dùng biết để lựa chọn','cấm sử dụng','tăng giá','giảm chất lượng'],d:0,g:'Đó là quyền được thông tin của người tiêu dùng.'}},
  ],
  nhoNhanh:[['Sinh vật biến đổi gene','Được chuyển gene bằng công nghệ di truyền'],['Nông nghiệp','Ngô Bt, lúa vàng'],['Y tế','Insulin, vaccine'],['Pháp y','Phân tích DNA'],['Môi trường','Vi khuẩn xử lí dầu tràn']],
  dang:[
    {t:'Phân loại ứng dụng, đạo đức sinh học',ids:['cn','lv','dd','zp','zc','zd'],
     nhan:'Cho thành tựu, hỏi thuộc lĩnh vực nào, có phải biến đổi gene không.',
     cach:['Hỏi: có chuyển gene vào không? Có thì là sinh vật biến đổi gene.','Dựa vào mục đích để xếp lĩnh vực.'],
     vd:{de:'Đọc trình tự DNA từ sợi tóc ở hiện trường thuộc lĩnh vực nào?',giai:['Dùng tìm người liên quan vụ án.','Pháp y.']},
     sai:'Coi giống lai F1, cây ghép là sinh vật biến đổi gene.'},
  ],
},9);
