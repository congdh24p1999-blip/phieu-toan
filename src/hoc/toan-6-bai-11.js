/* Bài học: Toán 6, Bài 11. Ước chung. Ước chung lớn nhất. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:6,bai:11,ch:2,
  moTa:'Ước chung, ước chung lớn nhất, rút gọn phân số về tối giản, bài toán chia đều nhiều nhất; có ví dụ và câu tự luyện chấm ngay.',
  mucTieu:['Tìm được ước chung và ƯCLN của hai hay ba số.','Rút gọn được phân số về tối giản.','Nhận ra bài toán thực tế cần dùng ƯCLN.'],
  lyThuyet:[
    {t:'Ước chung và ước chung lớn nhất',
     h:`<p><b>Ước chung</b> của hai hay nhiều số là ước của <b>tất cả</b> các số đó. <b>ƯCLN</b> là số lớn nhất trong các ước chung.</p>
        <p>Ư(24) = {1; 2; 3; 4; 6; 8; 12; 24}; Ư(28) = {1; 2; 4; 7; 14; 28}.</p><p>ƯC(24, 28) = {1; 2; 4} nên ƯCLN(24, 28) = 4.</p>
        <p>Nếu $a ⋮ b$ thì ƯCLN($a$, $b$) = $b$. Ví dụ ƯCLN(18, 6) = 6.</p>`,
     hoi:{q:'ƯCLN(45, 15) bằng',o:['45','5','15','3'],d:2,g:'$45 ⋮ 15$ nên ƯCLN là 15.'}},
    {t:'Tìm ƯCLN bằng phân tích ra thừa số nguyên tố',
     h:`<ol><li>Phân tích mỗi số ra thừa số nguyên tố.</li><li>Chọn các thừa số nguyên tố <b>chung</b>.</li><li>Lập tích, mỗi thừa số lấy <b>số mũ nhỏ nhất</b>.</li></ol>
        <p>$90 = 2*3^2*5$; $126 = 2*3^2*7$. ƯCLN(90, 126) = $2*3^2 = 18$.</p>
        <p>Các ước chung chính là các <b>ước của ƯCLN</b>: ƯC(90, 126) = Ư(18) = {1; 2; 3; 6; 9; 18}.</p>`,
     saiHay:'Lấy cả thừa số riêng 5 và 7. Đó là cách tìm BCNN.',
     hoi:{q:'ƯCLN của $2^3*3$ và $2^2*3^2$ là',o:['$2^3*3^2$','$2^2*3$','$2*3$','$2^2*3^2$'],d:1,g:'Thừa số chung 2 và 3, số mũ nhỏ nhất là 2 và 1.'}},
    {t:'Rút gọn về phân số tối giản',
     h:`<p>Phân số $[a|b]$ <b>tối giản</b> khi ƯCLN($a$, $b$) = 1. Muốn rút gọn về tối giản, chia cả tử và mẫu cho <b>ƯCLN</b> của chúng.</p>
        <p>ƯCLN(16, 40) = 8 nên $[16|40] = [16 : 8|40 : 8] = [2|5]$.</p>`,
     hoi:{q:'Phân số nào tối giản?',o:['$[9|15]$','$[14|21]$','$[8|9]$','$[10|25]$'],d:2,g:'ƯCLN(8, 9) = 1.'}},
  ],
  nhoNhanh:[['ƯCLN','Thừa số chung, số mũ nhỏ nhất'],['Ước chung','Là ước của ƯCLN'],['Tối giản','ƯCLN của tử và mẫu bằng 1'],['Chia đều nhiều nhất','Dùng ƯCLN']],
  dang:[
    {t:'Tìm ƯCLN, ước chung',ids:['k6-11-gcd','k6-11-uc','m6l-11-gcd','t6-11-gcd','t6m-11-cnt','ds6m-11-uc'],
     nhan:'Hỏi ƯCLN, tập hợp ước chung hoặc số ước chung.',
     cach:['Kiểm tra nhanh: số nhỏ có là ước của số lớn không?','Nếu không, phân tích ra thừa số nguyên tố, lấy thừa số chung với số mũ nhỏ nhất.','Cần tập hợp ước chung: liệt kê ước của ƯCLN.'],
     vd:{de:'Tìm ƯC(48, 60).',giai:['$48 = 2^4*3$; $60 = 2^2*3*5$.','ƯCLN(48, 60) = $2^2*3 = 12$.','ƯC(48, 60) = Ư(12) = {1; 2; 3; 4; 6; 12}.']},
     sai:'Trả lời ƯCLN khi đề hỏi <b>tập hợp</b> ước chung.'},
    {t:'Bài toán chia đều nhiều nhất',ids:['k6n5-11-gift','t6m-11-rows','ds6-11-real'],
     nhan:'Chia đều nhiều loại đồ vật thành các phần như nhau, hỏi được <b>nhiều nhất</b> bao nhiêu phần.',
     cach:['Số phần là ước chung của các số lượng.','Nhiều nhất thì lấy ƯCLN.','Tính số đồ vật mỗi phần: lấy từng số lượng chia cho ƯCLN.'],
     vd:{de:'Có 48 kẹo và 36 bánh, chia đều vào các túi sao cho túi nào cũng như nhau. Nhiều nhất được mấy túi, mỗi túi có gì?',giai:['Số túi là ước chung của 48 và 36.','ƯCLN(48, 36) = 12 nên nhiều nhất 12 túi.','Mỗi túi có $48 : 12 = 4$ kẹo và $36 : 12 = 3$ bánh.']},
     sai:'Dùng BCNN. Số túi không thể lớn hơn số bánh.'},
  ],
  giai:{'k6-11-gcd':['*'],'k6-11-uc':['*'],'m6l-11-gcd':['*'],'t6-11-gcd':['*'],'t6m-11-cnt':['*'],'k6n5-11-gift':['*'],'t6m-11-rows':['*']},
  bo:['k6nc-10-ndiv','t6-10-ndiv'],
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
