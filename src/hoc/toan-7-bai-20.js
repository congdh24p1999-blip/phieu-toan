/* Bài học: Toán 7, Bài 20. Tỉ lệ thức. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:20,ch:6,
  moTa:'Tỉ lệ thức, tính chất tích chéo, lập tỉ lệ thức từ đẳng thức tích, tìm số chưa biết; có ví dụ và câu tự luyện chấm máy.',
  mucTieu:['Nhận biết hai tỉ số có lập thành tỉ lệ thức không.','Lập được bốn tỉ lệ thức từ một đẳng thức tích.','Tìm được số chưa biết trong tỉ lệ thức.'],
  lyThuyet:[
    {t:'Tỉ lệ thức',
     h:`<p><b>Tỉ lệ thức</b> là đẳng thức của hai tỉ số: $[a|b] = [c|d]$, còn viết $a : b = c : d$.</p>
        <p>Muốn biết hai tỉ số có lập thành tỉ lệ thức không, rút gọn cả hai rồi so sánh. Ví dụ $[6|9] = [2|3]$ và $[10|15] = [2|3]$ nên $[6|9] = [10|15]$.</p>`,
     hoi:{q:'Cặp tỉ số nào lập thành tỉ lệ thức?',o:['$[1|2]$ và $[3|5]$','$[4|6]$ và $[6|9]$','$[2|5]$ và $[5|2]$','$[3|4]$ và $[4|3]$'],d:1,g:'$[4|6] = [2|3]$ và $[6|9] = [2|3]$.'}},
    {t:'Tính chất tích chéo',
     h:`<p>Nếu $[a|b] = [c|d]$ thì <b>$ad = bc$</b>.</p><p>Nhờ tính chất này, biết ba số thì tìm được số thứ tư:</p>
        <p>$[x|b] = [c|d]$ thì $x = [bc|d]$.</p>`,
     saiHay:'Nhân ngang: $ac = bd$. Phải nhân <b>chéo</b>: tử bên này với mẫu bên kia.',
     hoi:{q:'$[x|6] = [5|3]$ thì $x$ bằng',o:['$2,5$','$15$','$3,6$','$10$'],d:3,g:'$3x = 6*5 = 30$ nên $x = 10$.'}},
    {t:'Lập tỉ lệ thức từ đẳng thức tích',
     h:`<p>Nếu $ad = bc$ (các số khác 0) thì có bốn tỉ lệ thức:</p>${bang(['1','2','3','4'],[['$[a|b] = [c|d]$','$[a|c] = [b|d]$','$[d|b] = [c|a]$','$[d|c] = [b|a]$']])}
        <p>Mẹo thử: nhân chéo tỉ lệ thức vừa viết, phải ra lại đẳng thức ban đầu.</p>`,
     saiHay:'Để hai số của cùng một tích ở cùng một tỉ số. Từ $3*8 = 4*6$ mà viết $[3|8] = [4|6]$ là sai.',
     hoi:{q:'Từ $2*15 = 5*6$ suy ra',o:['$[2|15] = [5|6]$','$[2|5] = [15|6]$','$[2|5] = [6|15]$','$[2|6] = [15|5]$'],d:2,g:'Nhân chéo $[2|5] = [6|15]$ được $2*15 = 5*6$.'}},
  ],
  nhoNhanh:[['Tỉ lệ thức','Đẳng thức của hai tỉ số'],['Tích chéo','$[a|b] = [c|d]$ thì $ad = bc$'],['Tìm $x$','Tích chéo đã biết chia cho số còn lại'],['Thử lại','Nhân chéo phải bằng nhau']],
  dang:[
    {t:'Nhận biết, lập tỉ lệ thức',ids:['m7i-20-is','m7-6-ratio','m7i-20-from','ds7i-20-prop','ds7m-20-prop'],
     nhan:'Hỏi hai tỉ số có bằng nhau không, hoặc tỉ lệ thức nào suy ra được.',
     cach:['Hai tỉ số số cụ thể: rút gọn rồi so sánh.','Có sẵn đẳng thức tích hoặc tỉ lệ thức: nhân chéo từng phương án, đúng tích là nhận.'],
     vd:{de:'Từ $[3|7] = [9|21]$, viết thêm hai tỉ lệ thức khác.',giai:['$3*21 = 7*9$.','$[3|9] = [7|21]$; $[21|7] = [9|3]$.']},
     sai:'Đổi chỗ hai số của cùng một tỉ số: $[7|3] = [9|21]$.'},
    {t:'Tìm số chưa biết',ids:['m7-6-findx','t7-6-x','t7i-20-dec','t7i-20-sq','t7i-20-lin'],
     nhan:'Tỉ lệ thức có $x$ ở một hoặc nhiều vị trí.',
     cach:['Nhân chéo để bỏ mẫu.','$x$ nằm trong tổng, hiệu thì tìm cả tổng, hiệu trước.','$x*x$ bằng một số thì xét điều kiện dấu của $x$.'],
     vd:{de:'Tìm $x$, biết $[x + 2|9] = [4|3]$.',giai:['$x + 2 = 9*4 : 3 = 12$.','$x = 10$.']},
     sai:'Nhân chéo mà không đặt $x + 2$ trong ngoặc.'},
    {t:'Bài toán thực tế',ids:['m7i-20-flag'],
     nhan:'Biết tỉ số hai kích thước và một kích thước, hỏi kích thước kia.',
     cach:['Viết tỉ số theo đúng thứ tự đề nêu.','Lập tỉ lệ thức với $x$ là số cần tìm.','Nhân chéo rồi tính.'],
     vd:{de:'Bản đồ tỉ lệ 1 : 500 000. Hai điểm cách nhau 6 cm trên bản đồ thì cách nhau bao nhiêu kilômét?',giai:['$[6|x] = [1|500 000]$ nên $x = 3 000 000$ (cm).','Đổi ra: 30 km.']},
     sai:'Đảo thứ tự rộng, dài.'},
  ],
  giai:{'m7i-20-is':['*','=>'],'m7-6-ratio':['*','=>'],'m7i-20-from':['*'],'m7-6-findx':['*'],'t7-6-x':['*'],'t7i-20-dec':['*'],'t7i-20-sq':['*'],'t7i-20-lin':['Nhân chéo rồi đưa các số có x về một vế.','*'],'m7i-20-flag':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
