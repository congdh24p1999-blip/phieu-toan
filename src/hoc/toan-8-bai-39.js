/* Bài học: Toán 8, Bài 39. Hình chóp tứ giác đều. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{chopDeu}=require('./hinh.js');
const H=(ten,o={})=>chopDeu(ten,(P,t)=>({P:{O:t(P.A,P.C),M:t(P.C,P.D)},mo:['AC','BD','SO','OM'],dam:['SM'],...o}));
module.exports=bai({
  mon:'toan',lop:8,bai:39,ch:10,sim:'khaichop',
  moTa:'Hình chóp tứ giác đều: các yếu tố, diện tích xung quanh, toàn phần, thể tích, bài toán kim tự tháp, mái nhà; có mô phỏng gập hình.',
  mucTieu:['Chỉ được các yếu tố của hình chóp tứ giác đều.','Tính được diện tích xung quanh, toàn phần, thể tích.','Dùng định lí Pythagore để tìm chiều cao, trung đoạn, cạnh bên.'],
  lyThuyet:[
    {t:'Nhận biết hình chóp tứ giác đều',
     h:`${H('Hình chóp tứ giác đều S.ABCD với đường cao SO và trung đoạn SM')}
        <p>Đáy $ABCD$ là <b>hình vuông</b>, bốn mặt bên là bốn <b>tam giác cân</b> bằng nhau chung đỉnh $S$. Có 5 mặt, 8 cạnh, 5 đỉnh.</p>
        <ul><li><b>Đường cao</b> $SO$: $O$ là giao điểm hai đường chéo của đáy.</li><li><b>Trung đoạn</b> $SM$: $M$ là trung điểm của cạnh đáy.</li></ul>`,
     hoi:{q:'Hình chóp tứ giác đều có bao nhiêu cạnh?',o:['5','4','8','6'],d:2,g:'4 cạnh bên và 4 cạnh đáy.'}},
    {t:'Diện tích xung quanh, toàn phần',
     h:`<p style="text-align:center;font-size:1.1em">$S_{xq} = p*d = 2a*d$</p><p>$a$ là cạnh đáy, $d$ là trung đoạn, $p = 2a$ là nửa chu vi đáy. Diện tích toàn phần: $S_{tp} = S_{xq} + a^2$.</p>`,
     saiHay:'Lấy $4a*d$: đó là diện tích bốn hình chữ nhật, gấp đôi bốn tam giác.',
     hoi:{q:'Cạnh đáy 10 cm, trung đoạn 12 cm. Diện tích xung quanh bằng',o:['120 cm²','480 cm²','400 cm²','240 cm²'],d:3,g:'$2*10*12 = 240$.'}},
    {t:'Thể tích',
     h:`<p style="text-align:center;font-size:1.1em">$V = [1|3]*S*h = [1|3]*a^2*h$</p><p>Hình chóp có thể tích bằng <b>một phần ba</b> hình lăng trụ cùng đáy, cùng chiều cao.</p>`,
     hoi:{q:'Cạnh đáy 6 cm, chiều cao 5 cm. Thể tích bằng',o:['180 cm³','60 cm³','90 cm³','30 cm³'],d:1,g:'$[1|3]*36*5 = 60$.'}},
    {t:'Hai tam giác vuông cần nhớ',
     h:`<ul><li>$△SOM$ vuông tại $O$: $SM^2 = SO^2 + OM^2$ với $OM = [a|2]$.</li><li>$△SMC$ vuông tại $M$: $SC^2 = SM^2 + MC^2$ với $MC = [a|2]$.</li></ul>
        <p>Ví dụ $a = 12$, $SO = 8$: $SM = √(8^2 + 6^2) = 10$.</p>`,
     saiHay:'Dùng cả cạnh đáy $a$ thay cho $[a|2]$.',
     hoi:{q:'Cạnh đáy 6, chiều cao 4. Trung đoạn bằng',o:['5','$√52$','7','$√7$'],d:0,g:'$√(4^2 + 3^2) = 5$.'}},
  ],
  nhoNhanh:[['Đáy; chân đường cao','Hình vuông; giao điểm hai đường chéo'],['$S_{xq}$','$2a*d$'],['$S_{tp}$','$2a*d + a^2$'],['$V$','$[1|3]*a^2*h$'],['Trung đoạn','$d^2 = h^2 + ([a|2])^2$']],
  dang:[
    {t:'Nhận biết các yếu tố',ids:['m8-10-elem','m8-10-face'],
     nhan:'Hỏi số mặt, số cạnh, hình dạng đáy, mặt bên.',
     cach:['Đáy là hình vuông, mặt bên là tam giác cân bằng nhau.'],
     vd:{de:'Hình chóp tứ giác đều có tổng độ dài các cạnh là 64 cm, cạnh bên 9 cm. Tính cạnh đáy.',giai:['4 cạnh bên: $4*9 = 36$ (cm).','4 cạnh đáy: $64 - 36 = 28$ (cm).','Cạnh đáy: 7 cm.']},
     sai:'Nhầm số cạnh với số mặt.'},
    {t:'Diện tích xung quanh, toàn phần',ids:['m8-10-sxq','t8-10-sxq','m8-10-stp','m8-10-lat','t8-10-cost'],
     nhan:'Hỏi diện tích xung quanh, toàn phần, tiền vải, tiền sơn.',
     cach:['Tìm trung đoạn $d$; cho chiều cao thì $d = √(h^2 + ([a|2])^2)$.','$S_{xq} = 2a*d$, toàn phần cộng $a^2$.','Bài thực tế: mái nhà, lều thường không tính đáy.'],
     vd:{de:'Hình chóp tứ giác đều có cạnh đáy 16 cm, chiều cao 6 cm. Tính diện tích toàn phần.',hinh:H('Hình chóp tứ giác đều S.ABCD, SO = 6, OM = 8'),giai:['$OM = 8$ (cm), $SM = √(6^2 + 8^2) = 10$ (cm).','$S_{xq} = 2*16*10 = 320$ (cm²).','$S_{tp} = 320 + 16^2 = 576$ (cm²).']},
     sai:'Dùng chiều cao thay cho trung đoạn.'},
    {t:'Thể tích, chiều cao, bài thực tế',ids:['m8-10-vol','t8-10-vol','m8-10-apo','m8-10-h','m8-10-real','t8-10-real','t8-10-vdc','ds8-10-pyr'],
     nhan:'Hỏi thể tích, chiều cao, trung đoạn; bài kim tự tháp, đống cát, hộp quà.',
     cach:['Xác định đã biết gì trong $a$, $h$, $d$.','Dùng Pythagore để tìm đại lượng thiếu.','$V = [1|3]*a^2*h$; tìm ngược $h = [3V|a^2]$.'],
     vd:{de:'Kim tự tháp dạng hình chóp tứ giác đều có cạnh đáy 230 m, cao 147 m. Tính thể tích.',giai:['$V = [1|3]*230^2*147$.','$= 52 900*49 = 2 592 100$ (m³).']},
     sai:'Lấy cạnh đáy nhân 4 thay vì bình phương.'},
  ],
  giai:{'m8-10-elem':['*'],'m8-10-face':['*'],'m8-10-sxq':['*'],'t8-10-sxq':['*'],'m8-10-stp':['*'],'m8-10-lat':['*'],'t8-10-cost':['*'],'m8-10-vol':['*'],'t8-10-vol':['*'],'m8-10-apo':['*'],'m8-10-h':['*'],'m8-10-real':['*'],'t8-10-real':['*'],'t8-10-vdc':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
