/* Bài học: Toán 7, Bài 37. Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{langTru,bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:37,ch:10,sim:'langtru',
  moTa:'Hình lăng trụ đứng tam giác, tứ giác: mặt bên, chiều cao, diện tích xung quanh, thể tích; có mô phỏng và câu tự luyện.',
  mucTieu:['Mô tả đúng đáy, mặt bên, cạnh bên, chiều cao.','Tính được diện tích xung quanh, thể tích lăng trụ đứng.','Tính ngược được chiều cao, diện tích đáy.'],
  lyThuyet:[
    {t:'Hình lăng trụ đứng',
     h:`${langTru('Hình lăng trụ đứng tam giác ABC.A′B′C′',()=>({w:210}))}
        <ul><li>Hai mặt đáy <b>song song</b> và bằng nhau.</li><li>Các mặt bên là <b>hình chữ nhật</b>.</li><li>Các cạnh bên song song, bằng nhau; độ dài một cạnh bên là <b>chiều cao</b> của lăng trụ.</li></ul>
        ${bang(['Đáy','Mặt','Đỉnh','Cạnh'],[['tam giác','5','6','9'],['tứ giác','6','8','12']])}
        <p>Hình hộp chữ nhật, hình lập phương cũng là lăng trụ đứng tứ giác.</p>`,
     saiHay:'Nhầm chiều cao của lăng trụ với chiều cao của <b>tam giác đáy</b>. Lăng trụ nằm nghiêng thì chiều cao vẫn là cạnh bên.',
     hoi:{q:'Mặt bên của lăng trụ đứng tam giác là hình gì?',o:['tam giác','hình chữ nhật','hình thang','hình thoi'],d:1,g:'Lăng trụ đứng có các mặt bên là hình chữ nhật.'}},
    {t:'Diện tích xung quanh',
     h:`<p>Trải các mặt bên ra được một hình chữ nhật có một cạnh là <b>chu vi đáy</b>, cạnh kia là <b>chiều cao</b>:</p><p><b>Diện tích xung quanh = chu vi đáy · chiều cao.</b></p>
        <p>Toàn phần: cộng thêm diện tích <b>hai</b> đáy.</p>`,
     hoi:{q:'Đáy là tam giác có ba cạnh 3; 4; 5 cm, chiều cao lăng trụ 10 cm. Diện tích xung quanh là',o:['60 cm²','132 cm²','600 cm²','120 cm²'],d:3,g:'$(3 + 4 + 5)*10 = 120$ (cm²).'}},
    {t:'Thể tích',
     h:`<p><b>Thể tích = diện tích đáy · chiều cao.</b></p>${bang(['Đáy','Diện tích đáy'],[['tam giác vuông','$[ab|2]$'],['tam giác thường','$[a*h_a|2]$'],['hình thang','$[(a + b)h|2]$']])}<p>Tam giác vuông: $a$, $b$ là hai cạnh góc vuông. Tam giác thường: $h_a$ là chiều cao ứng với cạnh $a$. Hình thang: $a$, $b$ là hai đáy, $h$ là chiều cao hình thang.</p>`,
     saiHay:'Quên chia 2 khi đáy là tam giác hoặc hình thang.',
     hoi:{q:'Đáy là tam giác vuông có hai cạnh góc vuông 6 cm, 5 cm; chiều cao lăng trụ 8 cm. Thể tích là',o:['240 cm³','88 cm³','120 cm³','40 cm³'],d:2,g:'$[6*5|2]*8 = 120$ (cm³).'}},
  ],
  nhoNhanh:[['Mặt bên','Hình chữ nhật'],['Chiều cao','Độ dài cạnh bên'],['Xung quanh','Chu vi đáy nhân chiều cao'],['Thể tích','Diện tích đáy nhân chiều cao']],
  dang:[
    {t:'Nhận biết, đếm yếu tố',ids:['m7i-37-count','m7i-37-face','m7-10-def','ds7-10-stat'],
     nhan:'Hỏi số mặt, đỉnh, cạnh hoặc khẳng định đúng, sai.',
     cach:['Vẽ nhanh hình.','Đáy có $n$ cạnh: $n + 2$ mặt, $2n$ đỉnh, $3n$ cạnh.'],
     vd:{de:'Lăng trụ đứng tứ giác có bao nhiêu mặt, đỉnh, cạnh?',giai:['$n = 4$: $4 + 2 = 6$ mặt, $2*4 = 8$ đỉnh, $3*4 = 12$ cạnh.']},
     sai:'Đếm thiếu hai mặt đáy.'},
    {t:'Tính diện tích xung quanh',ids:['m7-10-prismsxq','t7i-37-sxq'],
     nhan:'Cho độ dài các cạnh đáy và chiều cao.',
     cach:['Cộng các cạnh đáy ra chu vi.','Nhân với chiều cao lăng trụ.'],
     vd:{de:'Lều trại hình lăng trụ đứng tam giác, đáy có ba cạnh 2 m, 2 m, 3 m, chiều cao lăng trụ 4 m. Tính diện tích xung quanh.',giai:['Chu vi đáy: $2 + 2 + 3 = 7$ (m).','Xung quanh: $7*4 = 28$ (m²).']},
     sai:'Lấy diện tích đáy nhân chiều cao.'},
    {t:'Tính thể tích, tìm chiều cao',ids:['m7-10-prismvol','m7i-37-vol','t7-10-prism','t7i-37-trap','t7i-37-h','ds7-10-prism','ds7i-37-quad'],
     nhan:'Cho đáy là tam giác, hình thang; hoặc biết thể tích, hỏi chiều cao.',
     cach:['Tính diện tích đáy đúng công thức của hình đó.','Thể tích = đáy · cao.','Tìm ngược: chiều cao = thể tích : diện tích đáy.'],
     vd:{de:'Đoạn mương dài 50 m, mặt cắt là hình thang có hai đáy 2 m và 1,2 m, chiều cao 1 m. Tính thể tích đất phải đào.',giai:['Diện tích đáy: $(2 + 1,2)*1 : 2 = 1,6$ (m²).','Thể tích: $1,6*50 = 80$ (m³).']},
     sai:'Dùng chiều cao hình thang làm chiều cao lăng trụ.'},
    {t:'Bể cá, vật chìm trong nước',ids:['m7n5-37-tank'],
     nhan:'Thả vật vào bể, nước dâng thêm.',
     cach:['Thể tích vật bằng thể tích phần nước dâng.','Đổi cm³ ra lít: chia 1000.'],
     vd:{de:'Bể đáy 80 cm × 50 cm, thả vật vào nước dâng 1,5 cm. Thể tích vật là bao nhiêu lít?',giai:['$80*50*1,5 = 6000$ (cm³).','6 lít.']},
     sai:'Nhân với cả mực nước cũ.'},
  ],
  giai:{'m7i-37-count':['*'],'m7i-37-face':['*','=>'],'m7-10-prismsxq':['*'],'t7i-37-sxq':['*'],'m7-10-prismvol':['*'],'m7i-37-vol':['*'],'t7-10-prism':['*'],'t7i-37-trap':['*'],'t7i-37-h':['*'],'m7n5-37-tank':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
