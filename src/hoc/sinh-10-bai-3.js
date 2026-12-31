/* Bài học: Sinh học 10, Bài 3. Các cấp độ tổ chức của thế giới sống */
const {bai,y}=require('./ki-hieu-sinh.js');
module.exports=bai(3,{
  moTa:'Các cấp độ tổ chức của thế giới sống, cấp độ cơ bản, đặc điểm chung của các cấp độ tổ chức sống.',
  mucTieu:['Sắp xếp được các cấp độ tổ chức sống từ thấp đến cao.','Chỉ ra được các cấp độ tổ chức sống cơ bản.','Phân biệt được quần thể, quần xã, hệ sinh thái qua ví dụ.','Giải thích được ba đặc điểm chung của các cấp độ tổ chức sống.'],
  lyThuyet:[
    {t:'Thang cấp độ tổ chức',
     h:'<p>Nguyên tử → phân tử → bào quan → <b>tế bào</b> → mô → cơ quan → hệ cơ quan → <b>cơ thể</b> → <b>quần thể</b> → <b>quần xã</b> → <b>hệ sinh thái</b> → sinh quyển.</p><p>Năm cấp in đậm là <b>cấp độ tổ chức sống cơ bản</b>: có đầy đủ đặc trưng của sự sống. Tế bào là đơn vị cơ sở của mọi cơ thể sống.</p>',
     saiHay:'Xếp mô, cơ quan, bào quan vào cấp độ cơ bản. Chúng không tồn tại độc lập được ngoài cơ thể.',
     hoi:{q:'Cấp độ nào là cấp độ tổ chức sống cơ bản?',o:['Mô','Bào quan','Phân tử','Tế bào'],d:3,g:'Tế bào trao đổi chất, sinh trưởng, sinh sản được.'}},
    {t:'Quần thể, quần xã, hệ sinh thái',
     h:`${y([['Quần thể','các cá thể <b>cùng loài</b>, cùng sống ở một nơi, một thời điểm, sinh sản được'],['Quần xã','nhiều <b>quần thể khác loài</b> cùng sống ở một nơi'],['Hệ sinh thái','quần xã và <b>môi trường vô sinh</b> của nó'],['Sinh quyển','toàn bộ hệ sinh thái trên Trái Đất']])}`,
     hoi:{q:'Tập hợp cá chép trong một ao là',o:['quần xã','hệ sinh thái','quần thể','cơ thể'],d:2,g:'Các con cá này cùng loài, cùng nơi sống.'}},
    {t:'Tổ chức theo nguyên tắc thứ bậc',
     h:'<p>Cấp dưới là nền tảng xây nên cấp trên. Cấp trên có thêm <b>đặc tính nổi trội</b> mà cấp dưới không có, nhờ các bộ phận tương tác với nhau. Ví dụ từng neuron không biết suy nghĩ, còn bộ não thì có.</p>',
     hoi:{q:'Đặc tính chỉ có ở cấp tổ chức cao hơn do các bộ phận tương tác gọi là',o:['đặc tính nổi trội','đặc tính trội','biến dị','cân bằng nội môi'],d:0,g:'Đây là hệ quả của nguyên tắc thứ bậc.'}},
    {t:'Hệ mở, tự điều chỉnh và tiến hoá',
     h:'<ul><li><b>Hệ thống mở, tự điều chỉnh</b>: luôn trao đổi vật chất, năng lượng với môi trường và giữ ổn định bên trong. Trời nóng thì toát mồ hôi để giữ thân nhiệt.</li><li><b>Liên tục tiến hoá</b>: thông tin di truyền truyền qua DNA nên sinh giới có chung nguồn gốc; đột biến và chọn lọc tự nhiên làm sinh giới đa dạng.</li></ul>',
     hoi:{q:'Trời lạnh, cơ thể run để sinh nhiệt. Đây là ví dụ về',o:['nguyên tắc thứ bậc','khả năng tự điều chỉnh','tiến hoá','đặc tính nổi trội'],d:1,g:'Cơ thể giữ nhiệt độ ổn định khi môi trường thay đổi.'}},
  ],
  nhoNhanh:[['Cấp cơ bản','Tế bào, cơ thể, quần thể, quần xã, hệ sinh thái'],['Quần thể','Cùng loài'],['Quần xã','Nhiều loài'],['Hệ sinh thái','Quần xã + môi trường vô sinh'],['Ba đặc điểm','Thứ bậc; hệ mở tự điều chỉnh; liên tục tiến hoá']],
  dang:[
    {t:'Nhận biết và sắp xếp cấp độ tổ chức',ids:['cd','kn','cb','tt'],
     nhan:'Hỏi định nghĩa, thứ tự hoặc cấp độ nào là cơ bản.',
     cach:['Thứ tự: phân tử, bào quan, tế bào, mô, cơ quan, hệ cơ quan, cơ thể, quần thể, quần xã, hệ sinh thái, sinh quyển.','Cấp cơ bản chỉ gồm 5 cấp, bắt đầu từ tế bào và bỏ mô, cơ quan, hệ cơ quan.'],
     vd:{de:'Xếp từ thấp đến cao: cơ thể, mô, tế bào, quần thể.',giai:['Tế bào tạo nên mô, mô tạo nên cơ quan rồi cơ thể.','Nhiều cơ thể cùng loài tạo nên quần thể.','Tế bào → mô → cơ thể → quần thể.']},
     sai:'Nhầm thứ tự quần thể và quần xã.'},
    {t:'Phân biệt quần thể, quần xã, hệ sinh thái; đặc điểm chung',ids:['vd','gt','ho'],
     nhan:'Cho ví dụ thực tế như ao, rừng, đàn cá.',
     cach:['Một loài: quần thể. Nhiều loài: quần xã. Thêm nước, đất, ánh sáng: hệ sinh thái.','Từ “cá trong ao”, “chim trong rừng” chung chung gồm nhiều loài nên không phải quần thể.','Ví dụ giữ ổn định bên trong là khả năng tự điều chỉnh.'],
     vd:{de:'Tập hợp cây cỏ trên một đồng cỏ có phải quần thể không?',giai:['“Cây cỏ” gồm nhiều loài khác nhau.','Vì vậy không phải quần thể.']},
     sai:'Thấy sống cùng nơi là kết luận ngay quần thể, quên điều kiện cùng loài.'},
  ],
},10);
