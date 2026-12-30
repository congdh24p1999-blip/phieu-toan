/* Bài học: Toán 8, Bài 38. Hình chóp tam giác đều. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{tuDien,phang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:8,bai:38,ch:10,
  moTa:'Hình chóp tam giác đều: đỉnh, mặt, cạnh, đường cao, trung đoạn; diện tích xung quanh và thể tích; có hình vẽ và câu tự luyện.',
  mucTieu:['Chỉ được đỉnh, mặt đáy, mặt bên, đường cao, trung đoạn.','Tính được diện tích xung quanh.','Tính được thể tích và các độ dài liên quan.'],
  lyThuyet:[
    {t:'Nhận biết hình chóp tam giác đều',
     h:`${tuDien('Hình chóp tam giác đều A.BCD với đường cao AO và trung đoạn AM',(P,t)=>({P:{M:t(P.C,P.D),O:t(P.B,t(P.C,P.D),2/3)},mo:['BM','AO'],dam:['AM']}))}
        <p>Trong hình: đỉnh $A$, đáy $BCD$ là <b>tam giác đều</b>, ba mặt bên là ba <b>tam giác cân</b> bằng nhau có chung đỉnh $A$.</p>
        <ul><li>4 mặt, 6 cạnh (3 cạnh bên bằng nhau, 3 cạnh đáy bằng nhau), 4 đỉnh.</li><li><b>Đường cao</b> $AO$: $O$ là trọng tâm của đáy.</li><li><b>Trung đoạn</b> $AM$: đường cao kẻ từ đỉnh của một mặt bên, $M$ là trung điểm cạnh đáy.</li></ul>`,
     saiHay:'Nhầm trung đoạn với đường cao của hình chóp. Trung đoạn nằm trên mặt bên, đường cao nằm bên trong hình.',
     hoi:{q:'Mặt bên của hình chóp tam giác đều luôn là',o:['tam giác đều','tam giác vuông','hình thang','tam giác cân'],d:3,g:'Các cạnh bên bằng nhau nên mặt bên là tam giác cân, chỉ là tam giác đều khi cạnh bên bằng cạnh đáy.'}},
    {t:'Diện tích xung quanh',
     h:`<p>Diện tích xung quanh bằng <b>nửa chu vi đáy nhân với trung đoạn</b>:</p><p style="text-align:center;font-size:1.1em">$S_{xq} = p*d$, với $p = [3a|2]$</p>
        <p>Có thể tính bằng 3 lần diện tích một mặt bên: $3*[1|2]*a*d$. Diện tích toàn phần cộng thêm diện tích đáy.</p>`,
     saiHay:'Dùng cả chu vi đáy thay vì nửa chu vi.',
     hoi:{q:'Cạnh đáy 6 cm, trung đoạn 5 cm. Diện tích xung quanh bằng',o:['90 cm²','45 cm²','30 cm²','15 cm²'],d:1,g:'$p = [3*6|2] = 9$, $9*5 = 45$.'}},
    {t:'Thể tích',
     h:`<p style="text-align:center;font-size:1.1em">$V = [1|3]*S*h$</p><p>$S$ là diện tích đáy, $h$ là chiều cao. Đáy là tam giác đều cạnh $a$ có đường cao $[a√3|2]$ nên $S = [a^2√3|4]$.</p>`,
     saiHay:'Quên nhân $[1|3]$, hoặc lấy trung đoạn thay cho chiều cao.',
     hoi:{q:'Diện tích đáy 12 cm², chiều cao 7 cm. Thể tích bằng',o:['84 cm³','42 cm³','28 cm³','19 cm³'],d:2,g:'$[1|3]*12*7 = 28$.'}},
    {t:'Tìm độ dài bằng định lí Pythagore',
     h:`<p>Trong mặt bên $ACD$ cân tại $A$, $AM ⊥ CD$ và $M$ là trung điểm $CD$:</p><p style="text-align:center">(cạnh bên)² = (trung đoạn)² + (nửa cạnh đáy)²</p>`,
     hoi:{q:'Cạnh bên 13, cạnh đáy 10. Trung đoạn bằng',o:['12','$√69$','8','$√269$'],d:0,g:'$√(13^2 - 5^2) = 12$.'}},
  ],
  nhoNhanh:[['Đáy; mặt bên','Tam giác đều; tam giác cân'],['$S_{xq}$','Nửa chu vi đáy · trung đoạn'],['$S_{tp}$','$S_{xq}$ + diện tích đáy'],['$V$','$[1|3]$ · diện tích đáy · chiều cao'],['Trung đoạn','Dùng Pythagore với nửa cạnh đáy']],
  dang:[
    {t:'Nhận biết đỉnh, mặt, cạnh',ids:['m8l-38-elem','m8l-38-face','m8l-38-foot','ds8l-38-prop'],
     nhan:'Hỏi số mặt, số cạnh, hình dạng mặt bên, chân đường cao.',
     cach:['Đáy là tam giác đều, mặt bên là tam giác cân.','Chân đường cao trùng trọng tâm đáy.'],
     vd:{de:'Hình chóp tam giác đều $S.ABC$ có $SA = 7$, $AB = 5$. Tính tổng độ dài các cạnh.',giai:['3 cạnh bên: $3*7 = 21$.','3 cạnh đáy: $3*5 = 15$.','Tổng: 36.']},
     sai:'Cho rằng cả bốn mặt đều là tam giác đều.'},
    {t:'Diện tích',ids:['m8l-38-sxq','m8-10-sxq','m8l-38-apo','t8l-38-sxq','t8l-38-stp','t8l-38-paint'],
     nhan:'Hỏi diện tích xung quanh, toàn phần, trung đoạn, tiền sơn hoặc vải.',
     cach:['Tìm trung đoạn (nếu cho cạnh bên thì dùng Pythagore).','$S_{xq} = p*d$.','Toàn phần: cộng diện tích đáy.','Bài thực tế: xem có tính mặt đáy không.'],
     vd:{de:'Hình chóp tam giác đều có cạnh đáy 12 cm, cạnh bên 10 cm. Tính diện tích xung quanh.',giai:['Trung đoạn: $√(10^2 - 6^2) = 8$ (cm).','Nửa chu vi đáy: $[3*12|2] = 18$ (cm).','$S_{xq} = 18*8 = 144$ (cm²).']},
     sai:'Dùng cạnh bên thay cho trung đoạn.'},
    {t:'Thể tích, chiều cao',ids:['m8l-38-vol','m8-10-vol','t8l-38-vol','t8-10-vol','t8l-38-h','ds8l-38-calc'],
     nhan:'Hỏi thể tích, hoặc biết thể tích tìm chiều cao, diện tích đáy.',
     cach:['Tính diện tích đáy.','$V = [1|3]*S*h$.','Tìm ngược: $h = [3V|S]$.'],
     vd:{de:'Hình chóp tam giác đều có thể tích 60 cm³, diện tích đáy 15 cm². Tính chiều cao.',giai:['$h = [3V|S] = [3*60|15]$.','$h = 12$ (cm).']},
     sai:'Lấy $h = V : S$.'},
  ],
  giai:{'m8l-38-elem':['*'],'m8l-38-face':['*'],'m8l-38-foot':['*'],'m8l-38-sxq':['*'],'m8-10-sxq':['*'],'m8l-38-apo':['*'],'t8l-38-sxq':['*'],'t8l-38-stp':['*'],'t8l-38-paint':['*'],'m8l-38-vol':['*'],'m8-10-vol':['*'],'t8l-38-vol':['*'],'t8-10-vol':['*'],'t8l-38-h':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
