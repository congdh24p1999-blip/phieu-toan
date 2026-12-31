/* Bài học: Khoa học tự nhiên 6, Bài 26. Khoá lưỡng phân */
const {bai,y}=require('./ki-hieu-khtn.js');
module.exports=bai(26,{
  moTa:'Khoá lưỡng phân là gì, cách xây dựng và cách tra để tìm tên hoặc nhóm của sinh vật.',
  mucTieu:['Nêu được cách xây dựng khoá lưỡng phân.','Tra được khoá lưỡng phân đơn giản.','Tính được số bước tách với n loài.'],
  lyThuyet:[
    {t:'Khoá lưỡng phân',
     h:'<p>Là cách phân loại dựa trên <b>từng cặp đặc điểm đối lập</b>, mỗi bước tách một nhóm thành <b>hai nhóm</b>, cho đến khi mỗi nhóm chỉ còn một loài.</p>',
     hoi:{q:'Mỗi bước của khoá lưỡng phân tách một nhóm thành',o:['ba nhóm','hai nhóm','nhiều nhóm tuỳ ý','từng con một'],d:1,g:'“Lưỡng phân” nghĩa là chia đôi.'}},
    {t:'Chọn cặp đặc điểm',
     h:'<p>Đặc điểm phải <b>đối lập và quan sát được</b>: có cánh – không có cánh, có xương sống – không có xương sống.</p>',
     saiHay:'Dùng “to – nhỏ”, “đẹp – xấu”. Các đặc điểm này mỗi người thấy một khác.',
     hoi:{q:'Cặp đặc điểm nào phù hợp?',o:['Đẹp – xấu','To – khá to','Dễ thương – dữ','Có vảy – không có vảy'],d:3,g:'Ai quan sát cũng cho cùng kết quả.'}},
    {t:'Ví dụ',
     h:'<p>Phân loại cá rô, chim sẻ, mèo, chuồn chuồn:</p>'+y([['Bước 1: có cánh?','có: chim sẻ, chuồn chuồn; không: cá rô, mèo'],['Bước 2: nhóm có cánh, một đôi hay hai đôi?','một đôi: chim sẻ; hai đôi: chuồn chuồn'],['Bước 3: nhóm không cánh, có chân?','có: mèo; không: cá rô']])+'<p>Với <b>n loài cần n − 1 lần tách</b>.</p>',
     hoi:{q:'Phân biệt 6 loài cần bao nhiêu lần tách nhóm?',o:['5','6','3','12'],d:0,g:'Mỗi lần tách thêm được một nhóm: 6 − 1 = 5.'}},
  ],
  nhoNhanh:[['Lưỡng phân','Chia đôi mỗi bước'],['Đặc điểm','Đối lập, quan sát được'],['Kết thúc','Mỗi nhóm còn một loài'],['n loài','n − 1 lần tách'],['Nên dùng','Có cánh – không cánh'],['Không dùng','Đẹp – xấu']],
  dang:[
    {t:'Tra khoá, chọn cặp đặc điểm',ids:['kl','tra','dd','zp','zc','zd'],
     nhan:'Cho nhóm sinh vật và đặc điểm, hỏi con nào hoặc cặp nào tách được.',
     cach:['Thử từng đặc điểm: có con thoả, có con không thì mới tách được.','Đi từng bước, loại dần.'],
     vd:{de:'Cặp nào tách được (nhện, cua)?',giai:['Cả hai đều không xương sống nên cặp “có xương sống” không dùng được.','Số chân khác nhau: 8 và 10.']},
     sai:'Chọn đặc điểm mà cả nhóm đều có.'},
    {t:'Tính số lần tách',ids:['buoc'],
     nhan:'Cho số loài, hỏi tổng số lần tách nhóm.',
     cach:['Lúc đầu có 1 nhóm, mỗi lần tách số nhóm tăng 1.','Cần n nhóm nên phải tách n − 1 lần.'],
     vd:{de:'Có 7 loài thì tách bao nhiêu lần?',giai:['Từ 1 nhóm lên 7 nhóm.','7 − 1 = 6 lần.']},
     sai:'Lấy số loài chia đôi.'},
  ],
  giai:{buoc:'Mỗi lần tách làm số nhóm tăng thêm 1.',zp:'Giữ lại các cặp đối lập mà ai quan sát cũng thấy như nhau. =>'},
},6);
