/* Bài học: Toán 8, Bài 30. Kết quả có thể và kết quả thuận lợi. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:8,bai:30,ch:8,
  moTa:'Kết quả có thể của hành động, thực nghiệm; kết quả thuận lợi cho biến cố; cách đếm không sót, không trùng; có câu tự luyện.',
  mucTieu:['Liệt kê, đếm được các kết quả có thể.','Chỉ ra được các kết quả thuận lợi cho một biến cố.','Đếm nhanh bằng công thức số số hạng.'],
  lyThuyet:[
    {t:'Kết quả có thể',
     h:`<p>Có những hành động không đoán trước được kết quả, nhưng biết hết các kết quả <b>có thể</b> xảy ra. Ví dụ gieo một con xúc xắc: 6 kết quả có thể là 1; 2; 3; 4; 5; 6 chấm.</p>
        <p>Lấy một viên bi từ túi có 3 bi đỏ và 2 bi xanh: mỗi viên bi là một kết quả, nên có <b>5</b> kết quả có thể, không phải 2.</p>`,
     saiHay:'Đếm theo màu: “đỏ hoặc xanh, có 2 kết quả”.',
     hoi:{q:'Lớp có 15 nam, 20 nữ. Chọn ngẫu nhiên một bạn. Số kết quả có thể là',o:['2','15','20','35'],d:3,g:'Mỗi bạn là một kết quả: 15 + 20 = 35.'}},
    {t:'Kết quả thuận lợi',
     h:`<p>Kết quả có thể làm cho biến cố $E$ xảy ra gọi là <b>kết quả thuận lợi</b> cho $E$.</p>
        <p>Ví dụ gieo xúc xắc, $E$: “Số chấm là số nguyên tố”. Các kết quả thuận lợi là 2; 3; 5, có 3 kết quả.</p>`,
     saiHay:'Coi 1 là số nguyên tố, hoặc quên số 2.',
     hoi:{q:'Gieo xúc xắc. Số kết quả thuận lợi cho “Số chấm là ước của 6” là',o:['3','4','2','6'],d:1,g:'1; 2; 3; 6: có 4 kết quả.'}},
    {t:'Đếm nhanh, không sót',
     h:`<ul><li>Các số tự nhiên từ $a$ đến $b$: có $b - a + 1$ số.</li><li>Dãy số cách đều (chẵn, chia hết cho 5…): (số cuối − số đầu) : khoảng cách + 1.</li><li>Số có hai chữ số: từ 10 đến 99, có 90 số.</li><li>Điều kiện về chữ số: liệt kê theo chữ số hàng chục.</li></ul>`,
     saiHay:'Quên cộng 1: từ 5 đến 12 có 8 số, không phải 7.',
     hoi:{q:'Có bao nhiêu số từ 10 đến 40 chia hết cho 5?',o:['6','8','7','30'],d:2,g:'10; 15; …; 40: (40 − 10) : 5 + 1 = 7.'}},
  ],
  nhoNhanh:[['Kết quả có thể','Mọi kết quả có thể xảy ra, đếm từng vật'],['Kết quả thuận lợi','Làm cho biến cố xảy ra'],['Từ $a$ đến $b$','$b - a + 1$ số'],['Số nguyên tố trên xúc xắc','2; 3; 5']],
  dang:[
    {t:'Đếm kết quả có thể',ids:['m8-8-space','m8n-30-count'],
     nhan:'Hỏi “có bao nhiêu kết quả có thể”.',
     cach:['Hỏi: mỗi lần làm thì nhận được một cái gì?','Đếm từng vật, từng người, từng số, không đếm theo loại.'],
     vd:{de:'Chọn ngẫu nhiên một số tự nhiên từ 15 đến 42. Có bao nhiêu kết quả có thể?',giai:['42 − 15 + 1 = 28.']},
     sai:'Lấy 42 − 15 = 27.'},
    {t:'Đếm kết quả thuận lợi',ids:['m8-8-fav','m8n-30-fav','m8n-30-list','m8p-30-two','t8-8-count','t8-8-out','t8n-30-digits','t8n-30-coin','t8n-30-sunday','ds8n-30-class','ds8p-30-dice'],
     nhan:'Có tên biến cố, hỏi số kết quả thuận lợi hoặc yêu cầu liệt kê.',
     cach:['Viết ra điều kiện của biến cố.','Liệt kê theo thứ tự từ bé đến lớn, hoặc dùng công thức dãy cách đều.','Soát lại số đầu và số cuối.'],
     vd:{de:'Chọn một số có hai chữ số. Đếm kết quả thuận lợi cho “Tổng hai chữ số bằng 6”.',giai:['Hàng chục từ 1 đến 6: 15; 24; 33; 42; 51; 60.','Có 6 kết quả.']},
     sai:'Quên số tận cùng bằng 0 hoặc thêm số 06.'},
  ],
  giai:{
    'm8-8-space':['*'],'m8n-30-count':['*'],'m8-8-fav':['*'],'m8n-30-fav':['*'],'m8n-30-list':['*'],'m8p-30-two':['*'],'t8-8-count':['*'],'t8n-30-digits':['Liệt kê theo chữ số hàng chục, từ 1 đến 9.','*'],'t8n-30-coin':['*'],'t8n-30-sunday':['Cùng một thứ thì cách nhau 7 ngày.','*'],
    't8-8-out':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
