/* Bài học: Sinh học 10, Bài 1. Giới thiệu khái quát môn Sinh học */
const {bai,y}=require('./ki-hieu-sinh.js');
module.exports=bai(1,{
  moTa:'Đối tượng, mục tiêu, vai trò của sinh học, các ngành nghề liên quan, sinh học với phát triển bền vững và đạo đức.',
  mucTieu:['Nêu được đối tượng và các lĩnh vực nghiên cứu của sinh học.','Kể được vai trò của sinh học và các ngành nghề liên quan.','Giải thích được thế nào là phát triển bền vững và vai trò của sinh học.','Nhận ra việc làm vi phạm đạo đức trong nghiên cứu, ứng dụng sinh học.'],
  lyThuyet:[
    {t:'Sinh học nghiên cứu những gì',
     h:`<p>Đối tượng của sinh học là <b>thế giới sống</b> ở mọi cấp độ, từ phân tử, tế bào, cơ thể đến quần thể, quần xã, hệ sinh thái.</p>${y([['Di truyền học','tính di truyền và biến dị'],['Sinh học tế bào','cấu trúc, chức năng của tế bào'],['Vi sinh vật học','các sinh vật có kích thước hiển vi'],['Sinh thái học','quan hệ giữa sinh vật với sinh vật và với môi trường']])}<p>Môn Sinh học giúp hình thành <b>năng lực sinh học</b>: nhận thức, tìm hiểu thế giới sống và vận dụng vào đời sống.</p>`,
     hoi:{q:'Nghiên cứu quan hệ giữa cá, tảo và nước trong một cái ao thuộc lĩnh vực nào?',o:['Di truyền học','Sinh thái học','Sinh học tế bào','Vi sinh vật học'],d:1,g:'Đó là quan hệ giữa các sinh vật với nhau và với môi trường.'}},
    {t:'Vai trò và ngành nghề',
     h:'<ul><li><b>Y, dược</b>: chẩn đoán, chữa bệnh, sản xuất thuốc và vaccine.</li><li><b>Nông, lâm, ngư nghiệp</b>: tạo giống mới, tăng năng suất.</li><li><b>Pháp y</b>: xác định danh tính, quan hệ huyết thống từ DNA.</li><li><b>Công nghệ thực phẩm, môi trường</b>: lên men, xử lí chất thải bằng vi sinh vật.</li></ul><p>Sinh học ngày càng kết hợp với các ngành khác, ví dụ <b>tin sinh học</b>, công nghệ sinh học.</p>',
     hoi:{q:'Người giám định pháp y dùng DNA trong mẫu tóc để làm gì?',o:['Tạo giống cây mới','Sản xuất vaccine','Xử lí nước thải','Xác định danh tính một người'],d:3,g:'Trình tự DNA của mỗi người gần như là duy nhất.'}},
    {t:'Phát triển bền vững',
     h:'<p>Phát triển bền vững là đáp ứng nhu cầu của thế hệ <b>hiện tại</b> mà không làm tổn hại khả năng đáp ứng nhu cầu của các thế hệ <b>tương lai</b>. Cần hài hoà ba mặt: kinh tế, xã hội, môi trường.</p><p>Ví dụ: dùng thiên địch trừ sâu, trồng và bảo vệ rừng, xử lí rác bằng vi sinh vật, dùng năng lượng tái tạo.</p>',
     saiHay:'Nghĩ rằng phát triển bền vững là ngừng khai thác tài nguyên. Vẫn khai thác, nhưng ở mức tài nguyên kịp phục hồi.',
     hoi:{q:'Việc làm nào góp phần phát triển bền vững?',o:['Dùng thiên địch diệt sâu hại','Đánh cá bằng kích điện','Khai thác rừng nguyên sinh','Phun thuốc trừ sâu định kì dù không có sâu'],d:0,g:'Cách này giảm hoá chất mà vẫn bảo vệ được mùa màng.'}},
    {t:'Sinh học và đạo đức',
     h:'<p>Thành tựu sinh học chỉ được áp dụng khi <b>không trái với đạo đức xã hội</b> và pháp luật. Những việc bị phản đối hoặc cấm: nhân bản vô tính người, thử thuốc trên người khi họ chưa được biết thông tin và đồng ý.</p>',
     hoi:{q:'Trước khi thử nghiệm thuốc trên người, bắt buộc phải',o:['trả thật nhiều tiền','giấu kết quả','có sự tự nguyện của người được thử','chọn người đang bệnh nặng'],d:2,g:'Người tham gia phải được cho biết đầy đủ thông tin và tự nguyện.'}},
  ],
  nhoNhanh:[['Đối tượng','Thế giới sống ở mọi cấp độ'],['Bền vững','Đủ cho hiện tại, không hại tương lai'],['Ba mặt','Kinh tế, xã hội, môi trường'],['Pháp y','Phân tích DNA để xác định danh tính'],['Đạo đức','Không nhân bản vô tính người']],
  dang:[
    {t:'Đối tượng, lĩnh vực, vai trò của sinh học',ids:['sh','lv','vt'],
     nhan:'Hỏi lĩnh vực nào nghiên cứu nội dung nào, mục tiêu và vai trò của môn học.',
     cach:['Tìm từ khoá trong câu hỏi: gene, tế bào, vi khuẩn, môi trường…','Ghép từ khoá với tên lĩnh vực.','Câu “không phải vai trò”: loại các ý về sức khoẻ, lương thực, môi trường.'],
     vd:{de:'Lĩnh vực nào nghiên cứu cơ sở phân tử của các quá trình sống?',giai:['Từ khoá là “phân tử”.','Đó là sinh học phân tử.']},
     sai:'Cho rằng sinh học chỉ nghiên cứu sinh vật nhìn thấy được bằng mắt thường.'},
    {t:'Ngành nghề, phát triển bền vững, đạo đức',ids:['bv','ng','dd'],
     nhan:'Nêu một hoạt động hoặc nghề, hỏi có liên quan, có bền vững, có vi phạm đạo đức không.',
     cach:['Hoạt động bền vững: vừa có lợi kinh tế vừa giữ được tài nguyên, môi trường.','Hoạt động khai thác cạn kiệt, xả thải, dùng nhiều hoá chất là không bền vững.','Về đạo đức: xem con người có được tôn trọng, tự nguyện hay không.'],
     vd:{de:'Dùng phân bón vi sinh thay một phần phân hoá học có phù hợp với phát triển bền vững không?',giai:['Cây vẫn đủ dinh dưỡng nên giữ được năng suất.','Đất và nước ít bị ô nhiễm hơn.','Vì vậy đây là hoạt động bền vững.']},
     sai:'Chỉ nhìn lợi ích kinh tế trước mắt.'},
  ],
},10);
