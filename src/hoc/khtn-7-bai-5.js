/* Bài học: Khoa học tự nhiên 7, Bài 5. Phân tử – Đơn chất – Hợp chất */
const {bai,y,giua}=require('./ki-hieu-khtn.js');
module.exports=bai(5,{
  moTa:'Phân biệt đơn chất với hợp chất, đọc mô hình phân tử và tính khối lượng phân tử.',
  mucTieu:['Phân biệt được đơn chất và hợp chất.','Kể được số nguyên tử mỗi nguyên tố trong phân tử.','Tính được khối lượng phân tử theo amu.'],
  lyThuyet:[
    {t:'Đơn chất và hợp chất',
     h:y([['Đơn chất','tạo nên từ <b>một</b> nguyên tố: khí O2, khí N2, Cu, Fe, than chì, kim cương'],['Hợp chất','tạo nên từ <b>hai nguyên tố trở lên</b>: H2O, CO2, NaCl, đường']])+'<p>Một nguyên tố có thể tạo nhiều đơn chất: carbon tạo than chì và kim cương, oxygen tạo O2 và ozone O3.</p>',
     saiHay:'Coi O2 là hợp chất vì có hai nguyên tử. Hai nguyên tử đó cùng một nguyên tố.',
     hoi:{q:'Chất nào là hợp chất?',o:['CO2','O3','Cl2','Al'],d:0,g:'CO2 có hai nguyên tố C và O.'}},
    {t:'Phân tử',
     h:'<p>Phân tử là hạt gồm một số nguyên tử gắn kết với nhau và mang đầy đủ tính chất hoá học của chất.</p><p>Đọc công thức: chỉ số ghi ở chân kí hiệu là số nguyên tử, chỉ số 1 không ghi. Phân tử nước H2O gồm 2 nguyên tử H và 1 nguyên tử O.</p>',
     hoi:{q:'Phân tử ammonia NH3 có tất cả bao nhiêu nguyên tử?',o:['3','2','4','1'],d:2,g:'1 nguyên tử N và 3 nguyên tử H.'}},
    {t:'Khối lượng phân tử',
     h:giua('Khối lượng phân tử = tổng khối lượng các nguyên tử trong phân tử')+'<p>Ví dụ CO2: 12 + 2 · 16 = 44 amu.</p><p>Khối lượng cần nhớ (amu): H 1; C 12; N 14; O 16; Na 23; P 31; S 32; Cl 35,5; Ca 40; Fe 56.</p>',
     hoi:{q:'Khối lượng phân tử của H2O là',o:['17 amu','18 amu','33 amu','10 amu'],d:1,g:'2 · 1 + 16 = 18.'}},
  ],
  nhoNhanh:[['Đơn chất','Một nguyên tố'],['Hợp chất','Từ hai nguyên tố trở lên'],['Chỉ số','Số nguyên tử trong phân tử'],['Khối lượng phân tử','Cộng khối lượng mọi nguyên tử'],['O2, O3','Hai đơn chất của oxygen'],['Hợp chất hữu cơ','Thường chứa carbon: glucose, methane']],
  dang:[
    {t:'Đơn chất hay hợp chất',ids:['dc','don','hop','hinh','nb','th','dem','ozo'],
     nhan:'Cho công thức, tên chất hoặc hình các quả cầu, hỏi loại chất.',
     cach:['Đếm số loại nguyên tố, không đếm số nguyên tử.','Trong hình: các quả cầu cùng màu, cùng cỡ là một nguyên tố.'],
     vd:{de:'N2 và NO, chất nào là đơn chất?',giai:['N2 chỉ có nguyên tố N.','NO có N và O.','N2 là đơn chất.']},
     sai:'Thấy có chỉ số là cho rằng hợp chất.'},
    {t:'Khối lượng phân tử và số nguyên tử',ids:['tph','nang','ptk','songt','sslan','tim','gap','hinhd','glu'],
     nhan:'Hỏi thành phần phân tử, khối lượng, so sánh nặng nhẹ hoặc tìm nguyên tố X.',
     cach:['Nhân khối lượng nguyên tử với chỉ số.','Cộng tất cả lại.','Tìm X: lấy khối lượng phân tử trừ phần đã biết.'],
     vd:{de:'Phân tử gồm 1 nguyên tử X và 2 nguyên tử O, khối lượng 44 amu. Tìm X.',giai:['X = 44 − 2 · 16 = 12 amu.','X là carbon.']},
     sai:'Quên nhân với chỉ số.'},
  ],
  giai:{don:'Đếm số nguyên tố trong mỗi chất. =>',hop:'Chọn chất có từ hai nguyên tố trở lên. =>',ptk:'Nhân khối lượng từng nguyên tử với số nguyên tử rồi cộng lại.',songt:'Cộng các chỉ số, không ghi thì tính là 1.',sslan:'Tính khối lượng hai phân tử rồi chia cho nhau.',tim:'Lấy khối lượng phân tử trừ phần của các nguyên tử đã biết.',gap:'Tính khối lượng phân tử trước.'},
},7);
