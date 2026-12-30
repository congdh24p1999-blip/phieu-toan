/* Bài học: Toán 7, Bài 36. Hình hộp chữ nhật và hình lập phương. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{hop,bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:36,ch:10,
  moTa:'Hình hộp chữ nhật, hình lập phương: mặt, cạnh, đỉnh, diện tích xung quanh, thể tích và bài toán bể nước, sơn tường.',
  mucTieu:['Kể đúng số mặt, đỉnh, cạnh, đường chéo.','Tính được diện tích xung quanh, toàn phần, thể tích.','Giải được bài toán thực tế, đổi đúng đơn vị.'],
  lyThuyet:[
    {t:'Các yếu tố của hình hộp chữ nhật, hình lập phương',
     h:`${hop('Hình hộp chữ nhật ABCD.A′B′C′D′, một đường chéo AC′',()=>({mo:[['A','C′']],w:240}))}
        <p>Hình hộp chữ nhật có <b>6 mặt</b> (2 mặt đáy, 4 mặt bên) đều là hình chữ nhật, <b>8 đỉnh</b>, <b>12 cạnh</b>, <b>4 đường chéo</b>. Các cạnh bên song song và bằng nhau.</p>
        <p>Hình lập phương là hình hộp chữ nhật có 6 mặt đều là hình vuông.</p>`,
     saiHay:'Đường chéo của hình hộp ($AC′$) nối hai đỉnh <b>không cùng nằm trên một mặt</b>, khác với đường chéo của một mặt.',
     hoi:{q:'Hình hộp chữ nhật có bao nhiêu cạnh?',o:['6','8','10','12'],d:3,g:'4 cạnh đáy dưới, 4 cạnh đáy trên, 4 cạnh bên.'}},
    {t:'Diện tích và thể tích',
     h:`${bang(['','Hộp chữ nhật $a, b, c$','Lập phương $a$'],[['Xung quanh','$2(a + b)c$','$4a^2$'],['Toàn phần','$2(a + b)c + 2ab$','$6a^2$'],['Thể tích','$abc$','$a^3$']])}
        <p>Với $a$, $b$ là hai cạnh đáy, $c$ là chiều cao, các độ dài cùng đơn vị.</p>`,
     saiHay:'Diện tích toàn phần của bể <b>không nắp</b>: chỉ cộng <b>một</b> đáy.',
     hoi:{q:'Hình hộp chữ nhật kích thước 4 cm, 3 cm, 5 cm (cao). Diện tích xung quanh là',o:['$60$ cm²','$70$ cm²','$94$ cm²','$35$ cm²'],d:1,g:'$2*(4 + 3)*5 = 70$ (cm²).'}},
    {t:'Đơn vị và bài toán bể nước',
     h:`<ul><li>1 m³ = 1000 dm³ = 1000 lít; 1 lít = 1 dm³ = 1000 cm³.</li><li>Chiều cao mực nước = thể tích nước : diện tích đáy bể.</li><li>Thả vật chìm hẳn: thể tích vật = diện tích đáy · phần nước dâng lên.</li></ul>`,
     saiHay:'Lấy số lít chia thẳng cho cm². Phải đổi lít ra cm³ trước.',
     hoi:{q:'Bể có đáy 50 cm × 40 cm, đổ vào 30 lít nước. Mực nước cao',o:['15 cm','1,5 cm','60 cm','20 cm'],d:0,g:'30 lít = 30 000 cm³; $30 000 : 2000 = 15$.'}},
  ],
  nhoNhanh:[['Xung quanh','Chu vi đáy nhân chiều cao'],['Toàn phần','Xung quanh cộng hai đáy'],['Thể tích','Diện tích đáy nhân chiều cao'],['1 lít','1 dm³ = 1000 cm³']],
  dang:[
    {t:'Đếm yếu tố, tính theo công thức',ids:['m7-10-count','m7-10-volbox','m7-10-volcube','m7-10-sxqbox','m7-10-stpbox','ds7-10-box'],
     nhan:'Cho ba kích thước hoặc cạnh lập phương, hỏi diện tích, thể tích.',
     cach:['Gọi tên đại lượng cần tính.','Chọn công thức, thay số cùng đơn vị.','Diện tích ghi cm², thể tích ghi cm³.'],
     vd:{de:'Hộp quà hình hộp chữ nhật dài 20 cm, rộng 15 cm, cao 10 cm. Tính diện tích giấy vừa đủ bọc kín hộp.',giai:['Xung quanh: $2*(20 + 15)*10 = 700$ (cm²).','Hai đáy: $2*20*15 = 600$ (cm²).','Tất cả: 1300 cm².']},
     sai:'Quên hai đáy.'},
    {t:'Bài toán ngược',ids:['m7-10-cubefind','m7-10-boxfind','t7-10-cube'],
     nhan:'Biết thể tích hoặc diện tích, tìm cạnh, chiều cao.',
     cach:['Viết công thức với số chưa biết.','Lập phương: tìm $a$ từ $a^3$ hoặc từ $6a^2$.','Hộp: chiều cao = thể tích : diện tích đáy.'],
     vd:{de:'Hình lập phương có diện tích toàn phần 294 cm². Tính thể tích.',giai:['$6a^2 = 294$ nên $a^2 = 49$, $a = 7$ (cm).','$V = 7^3 = 343$ (cm³).']},
     sai:'Lấy $294 : 6 = 49$ làm cạnh.'},
    {t:'Bể nước, sơn tường',ids:['m7-10-unit','t7-10-liter','t7-10-paint','m7n5-37-tank'],
     nhan:'Hỏi số lít nước, mực nước, nước dâng, diện tích quét vôi.',
     cach:['Đổi về cùng đơn vị.','Vẽ hình, đánh dấu phần cần tính (có nắp, có cửa không).','Trừ phần không tính như cửa, mặt đáy.'],
     vd:{de:'Bể đáy 60 cm × 40 cm, thả một hòn đá chìm hẳn, nước dâng thêm 2 cm. Tính thể tích hòn đá.',giai:['Thể tích nước dâng: $60*40*2 = 4800$ (cm³).','Hòn đá: 4800 cm³ = 4,8 lít.']},
     sai:'Tính cả thể tích nước ban đầu.'},
  ],
  giai:{'m7-10-count':['*'],'m7-10-volbox':['*'],'m7-10-volcube':['*'],'m7-10-sxqbox':['*'],'m7-10-stpbox':['*'],'m7-10-cubefind':['*'],'m7-10-boxfind':['*'],'t7-10-cube':['*'],'m7-10-unit':['*'],'t7-10-liter':['*'],'t7-10-paint':['*'],'m7n5-37-tank':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
