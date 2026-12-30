/* Bài học: Toán 6, Bài 8. Quan hệ chia hết và tính chất. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:8,ch:2,
  moTa:'Quan hệ chia hết, cách tìm ước và bội, tính chất chia hết của một tổng; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Nhận ra quan hệ chia hết, dùng đúng kí hiệu ⋮.','Tìm được ước và bội của một số.','Biết một tổng có chia hết cho một số hay không mà không cần tính tổng.'],
  lyThuyet:[
    {t:'Quan hệ chia hết',
     h:`<p>Cho hai số tự nhiên $a$ và $b$ ($b ≠ 0$). Nếu có số tự nhiên $k$ sao cho $a = k*b$ thì $a$ <b>chia hết cho</b> $b$, viết $a ⋮ b$.</p>
        <p>$15 = 3*5$ nên $15 ⋮ 3$. Số 16 chia 3 dư 1 nên 16 không chia hết cho 3.</p>`,
     hoi:{q:'Khẳng định nào đúng?',o:['$6 ⋮ 24$','$24 ⋮ 6$','$25 ⋮ 6$','$24 ⋮ 9$'],d:1,g:'$24 = 4*6$. Số đứng trước dấu ⋮ là số bị chia.'}},
    {t:'Ước và bội',
     h:`<p>$a ⋮ b$ thì $b$ là <b>ước</b> của $a$, còn $a$ là <b>bội</b> của $b$. Kí hiệu Ư($a$) là tập hợp các ước, B($b$) là tập hợp các bội.</p>
        <ul><li>Tìm ước của 12: chia 12 lần lượt cho 1; 2; 3; … Ư(12) = {1; 2; 3; 4; 6; 12}.</li><li>Tìm bội của 5: nhân 5 với 0; 1; 2; … B(5) = {0; 5; 10; 15; …}.</li></ul>
        <p>Ước thường đi theo cặp: $12 = 1*12 = 2*6 = 3*4$.</p>`,
     saiHay:'Nhầm ước với bội. Ước của 12 <b>không lớn hơn</b> 12; bội khác 0 của 12 <b>không nhỏ hơn</b> 12.',
     hoi:{q:'Số nào là bội của 7?',o:['1','17','0','47'],d:2,g:'$0 = 7*0$ nên 0 là bội của mọi số khác 0.'}},
    {t:'Tính chất chia hết của một tổng',
     h:`<ul><li><b>Tất cả</b> số hạng đều chia hết cho $m$ thì tổng chia hết cho $m$.</li><li><b>Chỉ một</b> số hạng không chia hết cho $m$, các số hạng còn lại đều chia hết, thì tổng <b>không</b> chia hết cho $m$.</li></ul>
        <p>$24 + 48$ chia hết cho 6; $24 + 48 + 5$ không chia hết cho 6. Hiệu cũng có tính chất như vậy.</p>`,
     saiHay:'Có hai số hạng không chia hết thì kết luận tổng không chia hết. Ví dụ $5 + 7 = 12$ vẫn chia hết cho 6.',
     hoi:{q:'Tổng nào chia hết cho 8?',o:['$16 + 30$','$80 + 9$','$40 + 12$','$32 + 56$'],d:3,g:'32 và 56 đều chia hết cho 8.'}},
  ],
  nhoNhanh:[['$a ⋮ b$','$a$ là bội, $b$ là ước'],['Tìm ước','Chia cho 1; 2; 3; …'],['Tìm bội','Nhân với 0; 1; 2; …'],['Tổng','Đúng một số hạng không chia hết thì tổng không chia hết']],
  dang:[
    {t:'Tìm ước, tìm bội',ids:['m6f-8-bội','m6f-8-uoc','t6x-8-mult','t6f-8-bx','t6m-8-divgt','ds6x-8-div'],
     nhan:'Hỏi số nào là ước, là bội; có bao nhiêu bội trong một khoảng; ước lớn hơn một số.',
     cach:['Ước: viết các cặp số có tích bằng số đã cho.','Bội trong khoảng: tìm bội nhỏ nhất, lớn nhất rồi đếm cách đều.','Đọc kĩ dấu < hay ≤ và có lấy số 0 không.'],
     vd:{de:'Tìm các ước của 36 lớn hơn 8. Có bao nhiêu bội của 9 nhỏ hơn 100?',giai:['$36 = 1*36 = 2*18 = 3*12 = 4*9 = 6*6$. Ước lớn hơn 8: 9; 12; 18; 36.','Bội của 9 nhỏ hơn 100: 0; 9; …; 99.','Có $(99 - 0) : 9 + 1 = 12$ bội.']},
     sai:'Quên bội 0.'},
    {t:'Xét tổng, hiệu có chia hết không',ids:['k6-8-prop','k6x-8-sum','ds6f-8-sum','ds6m-8-sum'],
     nhan:'Có câu “không thực hiện phép tính”, hỏi tổng hoặc hiệu có chia hết cho một số.',
     cach:['Xét từng số hạng.','Tất cả chia hết thì tổng chia hết.','Đúng một số hạng không chia hết thì tổng không chia hết.','Từ hai số hạng không chia hết trở lên: cộng số dư lại rồi xét.'],
     vd:{de:'Không tính tổng, cho biết $A = 35 + 105 + 23$ có chia hết cho 5 không.',giai:['$35 ⋮ 5$, $105 ⋮ 5$.','23 không chia hết cho 5.','$A$ không chia hết cho 5.']},
     sai:'Thấy hai số hạng đầu chia hết là kết luận ngay.'},
    {t:'Chia đều thành nhóm',ids:['m6f-8-group','t6f-8-team'],
     nhan:'Chia đều số người hoặc đồ vật, hỏi số nhóm hoặc số người mỗi nhóm.',
     cach:['Số nhóm và số người mỗi nhóm đều là ước của tổng.','Viết hết các ước.','Bỏ các ước trái điều kiện (nhóm có 1 người, chỉ 1 nhóm…).'],
     vd:{de:'Chia đều 24 bạn thành các nhóm, mỗi nhóm từ 4 đến 10 bạn. Có mấy cách chia?',giai:['Ư(24) = {1; 2; 3; 4; 6; 8; 12; 24}.','Từ 4 đến 10 có 4; 6; 8.','Có 3 cách.']},
     sai:'Tính cả ước 1 và 24 khi đề không cho phép.'},
  ],
  giai:{'m6f-8-bội':['*'],'m6f-8-uoc':['*'],'t6x-8-mult':['*'],'t6f-8-bx':['*'],'t6m-8-divgt':['*'],'k6-8-prop':['*'],'k6x-8-sum':['*','=>'],'m6f-8-group':['*','=>'],'t6f-8-team':['*']},
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
