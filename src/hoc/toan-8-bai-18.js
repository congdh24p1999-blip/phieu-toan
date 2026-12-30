/* Bài học: Toán 8, Bài 18. Thu thập và phân loại dữ liệu. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:18,ch:5,
  moTa:'Thu thập dữ liệu trực tiếp, gián tiếp, tính đại diện; phân loại số liệu rời rạc, số liệu liên tục; tìm giá trị không hợp lí; có câu tự luyện.',
  mucTieu:['Chọn được cách thu thập dữ liệu phù hợp.','Phân biệt số liệu rời rạc và số liệu liên tục.','Phát hiện dữ liệu không hợp lí, mẫu không đại diện.'],
  lyThuyet:[
    {t:'Thu thập dữ liệu',
     h:`<ul><li><b>Trực tiếp:</b> quan sát, làm thí nghiệm, lập phiếu hỏi, phỏng vấn.</li><li><b>Gián tiếp:</b> lấy từ nguồn có sẵn như sách, báo, trang web.</li></ul>
        <p>Muốn kết luận cho cả một nhóm lớn, dữ liệu phải có <b>tính đại diện</b>: người được hỏi có ở mọi bộ phận của nhóm và được chọn ngẫu nhiên.</p>`,
     saiHay:'Hỏi các bạn trong câu lạc bộ bóng đá rồi kết luận “đa số học sinh toàn trường thích bóng đá”.',
     hoi:{q:'Muốn biết thời gian ngủ của học sinh cả trường, nên hỏi',o:['các bạn lớp mình','các bạn học giỏi','một số bạn chọn ngẫu nhiên ở mỗi lớp','các bạn khối 9'],d:2,g:'Có mặt ở mọi lớp và chọn ngẫu nhiên thì mới đại diện cho toàn trường.'}},
    {t:'Phân loại dữ liệu',
     h:`<ul><li><b>Không là số</b> (dữ liệu định tính): là tên, mức độ. Ví dụ môn thể thao yêu thích, mức độ hài lòng.</li><li><b>Số liệu rời rạc:</b> thường do đếm. Ví dụ số anh chị em, số bàn thắng.</li><li><b>Số liệu liên tục:</b> thường do đo. Ví dụ chiều cao, cân nặng, thời gian.</li></ul>
        <p>Số liệu <b>liên tục</b> có thể nhận mọi giá trị trong một khoảng nào đó. Số liệu không liên tục gọi là <b>rời rạc</b>. Dữ liệu là số còn gọi là dữ liệu định lượng.</p>
        <p>Dữ liệu không là số lại có hai kiểu: sắp thứ tự được (kém, trung bình, khá, tốt) và không sắp thứ tự được (tên màu, tên môn).</p>`,
     saiHay:'Thấy ghi bằng số là gọi liên tục. Số học sinh vắng chỉ có thể là 0; 1; 2;… nên là rời rạc.',
     hoi:{q:'Dữ liệu nào là số liệu liên tục?',o:['Số quyển sách đã đọc','Màu áo','Số bàn thắng','Thời gian chạy 100 m'],d:3,g:'Thời gian đo được, có thể là 14,2 giây; 14,25 giây… Số sách, số bàn thắng thì đếm từng đơn vị.'}},
    {t:'Dữ liệu không hợp lí',
     h:`<p>Kiểm tra dữ liệu trước khi dùng:</p><ul><li>giá trị có nằm trong phạm vi thực tế không (chiều cao 1 600 cm là vô lí);</li><li>số lượng có là số tự nhiên không;</li><li>tổng có khớp không: tổng các tỉ lệ phải bằng 100%, tổng số người không vượt sĩ số.</li></ul>`,
     hoi:{q:'Cân nặng (kg) của năm bạn lớp 8: 45; 52; 4,8; 50; 47. Giá trị không hợp lí là',o:['45','4,8','52','47'],d:1,g:'Học sinh lớp 8 không thể nặng 4,8 kg, có lẽ ghi nhầm dấu phẩy của 48.'}},
  ],
  nhoNhanh:[['Trực tiếp','Quan sát, thí nghiệm, phiếu hỏi, phỏng vấn'],['Gián tiếp','Sách, báo, trang web'],['Rời rạc','Đếm'],['Liên tục','Đo'],['Đại diện','Đủ các bộ phận, chọn ngẫu nhiên']],
  dang:[
    {t:'Phân loại dữ liệu',ids:['c5-type','m8x-18-type','t8x-18-count','t8m-18-cont','ds-datatype','ds8x-18-class'],
     nhan:'Hỏi dữ liệu là số hay không, rời rạc hay liên tục, đếm số dữ liệu mỗi loại.',
     cach:['Hỏi câu trả lời có phải là số không.','Là số: do đếm thì rời rạc, do đo thì liên tục.','Thử hỏi “có thể nhận giá trị ở giữa hai số liền nhau không”.'],
     vd:{de:'Phân loại: (1) số con trong gia đình; (2) nhiệt độ lúc 7 giờ; (3) quê quán.',giai:['(3) không phải là số.','(1) đếm được từng đơn vị: số liệu rời rạc.','(2) đo được, nhận mọi giá trị trong một khoảng: số liệu liên tục.']},
     sai:'Coi “mức độ hài lòng” là số liệu vì có thứ tự.'},
    {t:'Chọn cách thu thập, tính đại diện',ids:['m8m-18-method','m8m-18-rep','m8m-18-sample','ds8m-18-survey'],
     nhan:'Hỏi cách lấy dữ liệu, hoặc nhận xét về nhóm người được hỏi.',
     cach:['Dữ liệu đã có người công bố: lấy từ nguồn có sẵn.','Ý kiến, thói quen: phiếu hỏi hoặc phỏng vấn. Số lượng nhìn thấy được: quan sát, đếm.','Nhóm được hỏi chỉ gồm một kiểu người thì không đại diện.'],
     vd:{de:'Để biết học sinh toàn trường có thích đọc sách không, An hỏi 30 bạn đang ngồi ở thư viện. Cách này có hợp lí không?',giai:['Các bạn ở thư viện thường đã thích đọc sách.','Nhóm này không đại diện cho toàn trường nên kết luận không đáng tin.','Nên chọn ngẫu nhiên vài bạn ở mỗi lớp.']},
     sai:'Cho rằng cứ hỏi nhiều người là đại diện.'},
    {t:'Tìm chỗ không hợp lí',ids:['m8x-18-valid','m8m-18-bad','t8m-18-badcount','t8m-18-missing','ds8m-18-table'],
     nhan:'Cho dãy số hoặc bảng, hỏi giá trị nào sai, tổng có khớp không.',
     cach:['So từng giá trị với phạm vi thực tế.','Cộng lại: mỗi người chọn đúng một thứ thì tổng phải bằng số người, tổng tỉ lệ bằng 100%.'],
     vd:{de:'Lớp có 40 bạn, mỗi bạn chọn một môn: Toán 15, Văn 12, Anh 18. Số liệu có hợp lí không?',giai:['Tổng: 15 + 12 + 18 = 45.','45 lớn hơn 40 trong khi mỗi bạn chỉ chọn một môn, nên số liệu không hợp lí.']},
     sai:'Chỉ nhìn từng số mà không cộng tổng.'},
  ],
  giai:{
    'c5-type':['*','=>'],'m8x-18-type':['*'],'t8x-18-count':['Xét từng dữ liệu: câu trả lời có phải là số không?','*'],'t8m-18-cont':['Trước hết bỏ các dữ liệu không là số. Với số liệu: đếm được thì rời rạc, đo được thì liên tục.','*'],'m8m-18-method':['*'],'m8m-18-rep':['*'],'m8m-18-sample':['*'],
    'm8x-18-valid':['*'],'m8m-18-bad':['So từng giá trị với phạm vi thực tế.','*'],'t8m-18-badcount':['*'],'t8m-18-missing':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
