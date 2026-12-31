/* Bài học: Khoa học tự nhiên 9, Bài 45. Di truyền liên kết */
const {bai,bang,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(45,{
  moTa:'Thí nghiệm của Morgan trên ruồi giấm, khái niệm di truyền liên kết và ứng dụng trong chọn giống.',
  mucTieu:['Mô tả được thí nghiệm của Morgan.','Giải thích được di truyền liên kết, phân biệt với phân li độc lập.','Nêu được ứng dụng của di truyền liên kết.'],
  lyThuyet:[
    {t:'Thí nghiệm của Morgan',
     h:'<p>Lai ruồi thân xám, cánh dài với thân đen, cánh cụt (đều thuần chủng): F1 100% thân xám, cánh dài. Cho <b>ruồi đực F1</b> lai phân tích với ruồi cái thân đen, cánh cụt:</p>'+giua('1 thân xám, cánh dài : 1 thân đen, cánh cụt')+'<p>Chỉ có 2 loại kiểu hình thay vì 4 loại như phân li độc lập.</p>',
     hoi:{q:'Lai phân tích ruồi đực F1 cho tỉ lệ',o:['3 : 1','1 : 1','9 : 3 : 3 : 1','1 : 1 : 1 : 1'],d:1,g:'Ruồi đực F1 chỉ tạo hai loại giao tử.'}},
    {t:'Giải thích',
     h:'<p>Gene quy định màu thân và gene quy định dạng cánh cùng nằm trên <b>một nhiễm sắc thể</b> nên phân li cùng nhau về giao tử. <b>Di truyền liên kết</b> là hiện tượng nhóm tính trạng được di truyền cùng nhau do các gene cùng nằm trên một nhiễm sắc thể.</p>',
     hoi:{q:'Các gene liên kết với nhau vì',o:['cùng nằm trên một nhiễm sắc thể','cùng là gene trội','ở hai cặp nhiễm sắc thể khác nhau','cùng quy định một tính trạng'],d:0,g:'Nhiễm sắc thể đi về đâu thì các gene trên đó đi theo.'}},
    {t:'So sánh, ứng dụng',
     h:bang(['Dị hợp hai cặp gene','Phân li độc lập','Liên kết hoàn toàn'],[['Số loại giao tử','4','2'],['Lai phân tích','1 : 1 : 1 : 1','1 : 1'],['Biến dị tổ hợp','nhiều','hạn chế']])+'<p>Ứng dụng: chọn những nhóm tính trạng tốt luôn đi kèm nhau trong chọn giống.</p>',
     saiHay:'Thấy hai cặp tính trạng là áp ngay 9 : 3 : 3 : 1.',
     hoi:{q:'So với phân li độc lập, di truyền liên kết',o:['tạo nhiều biến dị tổ hợp hơn','làm gene biến mất','luôn cho 9 : 3 : 3 : 1','hạn chế biến dị tổ hợp'],d:3,g:'Số loại giao tử ít hơn.'}},
  ],
  nhoNhanh:[['Đối tượng','Ruồi giấm'],['Nguyên nhân','Gene cùng nằm trên một nhiễm sắc thể'],['Lai phân tích','1 : 1'],['Biến dị tổ hợp','Hạn chế'],['Ứng dụng','Chọn nhóm tính trạng tốt đi kèm']],
  dang:[
    {t:'Nhận biết di truyền liên kết',ids:['lk','ss','zk','zc','zv','mg','zd'],
     nhan:'Cho kết quả lai phân tích hai cặp tính trạng, hỏi quy luật di truyền.',
     cach:['Lai phân tích cơ thể dị hợp hai cặp gene.','4 loại kiểu hình bằng nhau: phân li độc lập.','2 loại kiểu hình bằng nhau: liên kết hoàn toàn.'],
     vd:{de:'Lai phân tích thu 400 con, liên kết hoàn toàn. Mỗi loại kiểu hình có bao nhiêu con?',giai:['Tỉ lệ 1 : 1 nên mỗi loại 400 : 2 = 200 con.']},
     sai:'Nói thân đen luôn đi với cánh dài. Trong thí nghiệm, thân đen đi cùng cánh cụt.'},
  ],
},9);
