/* Bài học: Khoa học tự nhiên 9, Bài 46. Đột biến nhiễm sắc thể */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(46,{
  moTa:'Đột biến cấu trúc và đột biến số lượng nhiễm sắc thể: các dạng, ví dụ, ý nghĩa và tác hại.',
  mucTieu:['Nêu được khái niệm đột biến nhiễm sắc thể.','Nhận ra bốn dạng đột biến cấu trúc.','Tính được số nhiễm sắc thể của thể lệch bội, đa bội.'],
  lyThuyet:[
    {t:'Đột biến cấu trúc',
     h:'<p>Nhiễm sắc thể ban đầu ABCDE•FGH:</p>'+y([['Mất đoạn','ABDE•FGH: ngắn đi'],['Lặp đoạn','ABCBCDE•FGH: một đoạn xuất hiện nhiều lần'],['Đảo đoạn','ADCBE•FGH: một đoạn quay ngược 180°'],['Chuyển đoạn','đoạn đứt ra gắn vào vị trí khác hoặc nhiễm sắc thể khác']])+'<p>Ví dụ: mất đoạn ở nhiễm sắc thể số 5 gây hội chứng mèo kêu ở người.</p>',
     hoi:{q:'ABCDE•FGH thành ABDE•FGH là dạng',o:['lặp đoạn','đảo đoạn','mất đoạn','chuyển đoạn'],d:2,g:'Thiếu đoạn C.'}},
    {t:'Đột biến số lượng',
     h:y([['Lệch bội','thay đổi ở một hoặc vài cặp: 2n + 1, 2n − 1'],['Đa bội','cả bộ tăng: 3n (tam bội), 4n (tứ bội)']])+'<p>Hội chứng Down: có ba nhiễm sắc thể số 21 (2n + 1 = 47).</p><p>Cây đa bội tế bào to, cơ quan sinh dưỡng lớn; cây tam bội thường không hạt.</p>',
     saiHay:'Lẫn 2n + 1 với 3n. Loài 2n = 24 thì 2n + 1 = 25, còn 3n = 36.',
     hoi:{q:'Loài 2n = 14, thể tam bội có số nhiễm sắc thể là',o:['21','15','28','13'],d:0,g:'n = 7 nên 3n = 21.'}},
    {t:'Ý nghĩa và tác hại',
     h:'<p>Phần lớn có hại cho sinh vật vì làm mất cân bằng gene. Một số có lợi được dùng trong chọn giống: dưa hấu tam bội không hạt, dâu tằm tam bội lá to. Đột biến còn là nguyên liệu cho tiến hoá.</p>',
     hoi:{q:'Dưa hấu không hạt thường là thể',o:['lưỡng bội','đơn bội','tứ bội','tam bội'],d:3,g:'Thể 3n giảm phân không bình thường nên hầu như không tạo hạt.'}},
  ],
  nhoNhanh:[['Cấu trúc','Mất, lặp, đảo, chuyển đoạn'],['Lệch bội','2n ± 1'],['Đa bội','3n, 4n'],['Down','Ba nhiễm sắc thể số 21'],['Mèo kêu','Mất đoạn nhiễm sắc thể số 5']],
  dang:[
    {t:'Nhận dạng đột biến, tính số nhiễm sắc thể',ids:['db','ct','ud','zg','zc','lb','zd'],
     nhan:'So trình tự đoạn trước và sau, hoặc cho 2n hỏi số nhiễm sắc thể của thể đột biến.',
     cach:['So trình tự: thiếu chữ là mất, chữ lặp lại là lặp, thứ tự ngược là đảo, đổi chỗ hoặc thêm chữ lạ là chuyển.','Lệch bội: cộng trừ 1 vào 2n.','Đa bội: tính n rồi nhân 3, 4.'],
     vd:{de:'Ngô 2n = 20. Thể 2n − 1 và 4n có bao nhiêu nhiễm sắc thể?',giai:['2n − 1 = 19.','4n = 4 · 10 = 40.']},
     sai:'Nhầm đột biến nhiễm sắc thể với đột biến gene.'},
  ],
  giai:{db:[['bội (.n) thuộc loài',['Tìm n rồi nhân với số bộ nhiễm sắc thể.','**']],['',['**']]],lb:'Lệch bội chỉ thêm hoặc bớt một chiếc.'},
},9);
