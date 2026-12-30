/* Bài học: Toán 6, Bài 38. Dữ liệu và thu thập dữ liệu. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:38,ch:9,
  moTa:'Dữ liệu, số liệu, giá trị không hợp lí, các cách thu thập dữ liệu; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Phân biệt được số liệu với dữ liệu không phải là số.','Phát hiện được giá trị không hợp lí.','Chọn được cách thu thập dữ liệu phù hợp.'],
  lyThuyet:[
    {t:'Dữ liệu và số liệu',
     h:`<p>Thông tin thu được như số, chữ, hình ảnh gọi là <b>dữ liệu</b>. Dữ liệu dạng <b>số</b> gọi là <b>số liệu</b>.</p>
        <ul><li>Số liệu: chiều cao, điểm kiểm tra, số con trong nhà.</li><li>Không là số liệu: màu tóc, nơi sinh, môn học yêu thích.</li></ul>`,
     hoi:{q:'Dữ liệu nào là số liệu?',o:['Tên các bạn trong tổ','Nhóm máu','Cân nặng của các bạn','Loại quả yêu thích'],d:2,g:'Cân nặng ghi bằng số.'}},
    {t:'Giá trị không hợp lí',
     h:`<p>Trong dữ liệu có thể lẫn giá trị <b>không hợp lí</b> do ghi nhầm hoặc hiểu sai yêu cầu. Kiểm tra bằng cách hỏi: giá trị này có <b>đúng loại</b> không, có <b>xảy ra được</b> không?</p>
        <p>Nhiệt độ cơ thể 5 người: 36,5; 36,8; 63,7; 37,1; 36,6. Giá trị 63,7 không hợp lí, có thể do ghi nhầm từ 36,7.</p>`,
     hoi:{q:'Dãy số con trong mỗi gia đình: 2; 1; 1,5; 3. Giá trị không hợp lí là',o:['2','1','3','1,5'],d:3,g:'Số con phải là số tự nhiên.'}},
    {t:'Thu thập dữ liệu',
     h:bang(['Cách làm','Dùng khi'],[['Quan sát','Đếm xe, ghi thời tiết'],['Làm thí nghiệm','Đo nhiệt độ, gieo xúc xắc'],['Lập phiếu hỏi','Hỏi sở thích, ý kiến'],['Tìm nguồn có sẵn','Dân số, diện tích, tỉ số trận đấu']]),
     hoi:{q:'Muốn biết các bạn trong lớp thích loại sách nào, em nên',o:['làm thí nghiệm','lập phiếu hỏi','tra Internet','quan sát ngoài đường'],d:1,g:'Sở thích của từng bạn chỉ biết khi hỏi các bạn.'}},
  ],
  nhoNhanh:[['Số liệu','Dữ liệu là số'],['Không hợp lí','Sai loại hoặc không thể xảy ra'],['Sở thích','Phiếu hỏi, phỏng vấn'],['Số liệu chung','Sách báo, Internet']],
  dang:[
    {t:'Phân loại dữ liệu, tìm giá trị không hợp lí',ids:['k6-38-type','m6l-38-num','k6x-38-bad','m6g-38-bad','ds6x-38-valid','ds6m-38-type'],
     nhan:'Hỏi dữ liệu nào là số liệu; hỏi giá trị nào không hợp lí.',
     cach:['Trả lời được bằng một con số đo, đếm thì là số liệu.','Kiểm tra từng giá trị: đúng loại, đúng khoảng cho phép.'],
     vd:{de:'Tìm giá trị không hợp lí: số học sinh vắng của lớp 40 em trong 5 ngày là 1; 0; 2; 45; 3.',giai:['Số vắng không thể nhiều hơn sĩ số 40.','Giá trị không hợp lí là 45.']},
     sai:'Cho 0 là giá trị không hợp lí. Ngày không ai vắng là bình thường.'},
    {t:'Chọn cách thu thập',ids:['k6x-38-way','m6g-38-method'],
     nhan:'Cho nội dung cần biết, hỏi cách thu thập phù hợp nhất.',
     cach:['Thông tin nằm ở đâu: trong đầu mọi người, ngoài thực tế hay trong sách báo?','Chọn cách tương ứng: hỏi, quan sát hoặc thí nghiệm, tra nguồn có sẵn.'],
     vd:{de:'Để biết số lần ra mặt 6 chấm khi gieo xúc xắc 50 lần, em làm thế nào?',giai:['Phải tự gieo và ghi lại.','Cách phù hợp: làm thí nghiệm.']},
     sai:'Dùng phiếu hỏi cho các số liệu đo đạc.'},
    {t:'Kiểm đếm, tìm số liệu thiếu',ids:['t6x-38-tally','t6g-38-news','t6g-38-miss','t6g-39-letters','ds6g-38-sib'],
     nhan:'Đếm số lần xuất hiện trong dãy; bảng thống kê có ô bị mất.',
     cach:['Đếm: gạch bỏ từng giá trị đã đếm, cứ 5 gạch thành một nhóm.','Ô bị mất: lấy tổng trừ các số đã biết.','Đếm xong mọi loại thì cộng lại để kiểm tra.'],
     vd:{de:'Lớp 38 em xếp loại Tốt, Khá, Đạt. Tốt 15 em, Khá 17 em. Số em xếp loại Đạt là bao nhiêu?',giai:['$38 - 15 - 17 = 6$ (em).']},
     sai:'Đếm sót vì không đánh dấu giá trị đã đếm.'},
  ],
  giai:{'k6-38-type':['*','=>'],'m6l-38-num':['*','=>'],'k6x-38-bad':['*'],'m6g-38-bad':['*'],'k6x-38-way':['*','=>'],'m6g-38-method':['Xem thông tin đó có được bằng cách hỏi, quan sát, làm thí nghiệm hay đã có sẵn.','*'],'t6x-38-tally':['*'],'t6g-38-news':['*'],'t6g-38-miss':['Lấy tổng số trừ các số đã biết.','*'],'t6g-39-letters':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
