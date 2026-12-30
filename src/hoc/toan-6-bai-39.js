/* Bài học: Toán 6, Bài 39. Bảng thống kê và biểu đồ tranh. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:39,ch:9,
  moTa:'Đọc và lập bảng thống kê, biểu đồ tranh, tìm giá trị của một biểu tượng; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Đọc và lập được bảng thống kê.','Đọc được biểu đồ tranh theo chú thích.','Tính được số biểu tượng cần vẽ.'],
  lyThuyet:[
    {t:'Bảng thống kê',
     h:`<p>Bảng thống kê trình bày dữ liệu gọn theo từng loại, giúp tra cứu và so sánh nhanh.</p>
        ${bang(['Môn','Bơi','Cờ vua','Bóng đá'],[['Số bạn','8','5','12']])}
        <p>Khi lập bảng: liệt kê các loại, kiểm đếm từng loại, rồi <b>cộng lại so với tổng</b>.</p>`,
     hoi:{q:'Theo bảng trên, có tất cả bao nhiêu bạn?',o:['12','20','25','24'],d:2,g:'$8 + 5 + 12 = 25$.'}},
    {t:'Biểu đồ tranh',
     h:`<p>Dùng <b>biểu tượng</b> để thể hiện số lượng. <b>Chú thích</b> cho biết mỗi biểu tượng ứng với bao nhiêu.</p>
        ${bang(['Lớp','Số cây'],[['6A','★★★★'],['6B','★★★'],['6C','★★★★★★']])}<p>★ = 5 cây. Lớp 6A trồng $4*5 = 20$ cây.</p>`,
     saiHay:'Đếm số biểu tượng rồi trả lời luôn, quên nhân với giá trị ở chú thích.',
     hoi:{q:'Theo biểu đồ trên, lớp 6C trồng nhiều hơn lớp 6B bao nhiêu cây?',o:['3','15','30','9'],d:1,g:'$(6 - 3)*5 = 15$ cây.'}},
    {t:'Vẽ biểu đồ tranh',
     h:`<p>Chọn giá trị một biểu tượng là <b>ước chung</b> của các số liệu để số biểu tượng là số nguyên. Số biểu tượng = số lượng : giá trị một biểu tượng.</p><p>Số liệu 12; 20; 8: chọn ★ = 4 thì vẽ 3; 5; 2 biểu tượng.</p>`,
     hoi:{q:'Biểu diễn 35 xe, mỗi biểu tượng ứng với 7 xe. Cần vẽ',o:['7 biểu tượng','42 biểu tượng','28 biểu tượng','5 biểu tượng'],d:3,g:'$35 : 7 = 5$.'}},
  ],
  nhoNhanh:[['Đọc biểu đồ tranh','Số biểu tượng · giá trị'],['Vẽ','Số lượng : giá trị'],['Chú thích','Đọc đầu tiên'],['Lập bảng','Cộng lại so với tổng']],
  dang:[
    {t:'Đọc biểu đồ tranh, bảng thống kê',ids:['k6-39-pict','m6m-39-total','t6x-39-pict','t6l-39-pict','t6x-38-tally','t6g-39-letters','ds6-39-table','ds6x-39-pict','ds6g-39-msg'],
     nhan:'Hỏi số lượng của một loại, tổng số, lớn nhất hơn nhỏ nhất bao nhiêu.',
     cach:['Đọc chú thích.','Đếm biểu tượng ở đúng hàng.','Nhân với giá trị một biểu tượng, rồi mới cộng hoặc trừ.'],
     vd:{de:'★ = 6 quyển. Tổ 1 có ★★★, tổ 2 có ★★★★★. Tổng số quyển là bao nhiêu?',giai:['Có $3 + 5 = 8$ biểu tượng.','Tổng: $8*6 = 48$ (quyển).']},
     sai:'Cộng số biểu tượng rồi quên nhân.'},
    {t:'Tìm giá trị hoặc số biểu tượng',ids:['m6g-39-icons','m6g-39-key','m6m-39-icon'],
     nhan:'Chú thích bị mờ; hỏi cần vẽ bao nhiêu biểu tượng.',
     cach:['Chú thích mờ: lấy số lượng đã biết chia cho số biểu tượng của hàng đó.','Cần vẽ: số lượng chia cho giá trị một biểu tượng.'],
     vd:{de:'Hàng “Thứ Hai” có ★★★★ ứng với 32 xe. Hàng “Thứ Ba” có ★★★★★★★. Thứ Ba có bao nhiêu xe?',giai:['Mỗi ★ ứng với $32 : 4 = 8$ xe.','Thứ Ba: $7*8 = 56$ xe.']},
     sai:'Lấy 32 cộng thêm 3 biểu tượng.'},
  ],
  giai:{'k6-39-pict':['*'],'m6m-39-total':['*'],'t6x-39-pict':['*'],'t6l-39-pict':['*'],'t6x-38-tally':['*'],'t6g-39-letters':['*'],'m6g-39-icons':['*'],'m6g-39-key':['*'],'m6m-39-icon':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
