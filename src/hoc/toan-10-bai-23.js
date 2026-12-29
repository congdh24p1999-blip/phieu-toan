/* Bài học: Toán 10, Bài 23. Quy tắc đếm. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,am}=require('./ki-hieu.js');
const m=i('m'),n=i('n');
const cay=(()=>{const g=(x,y,t,c)=>`<text x="${x}" y="${y}" fill="${c||'currentColor'}" font-size="15" text-anchor="middle">${t}</text>`,L=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}" stroke="var(--muted)" stroke-width="1.5"/>`;let s=g(170,18,'Chọn áo rồi chọn quần');['Áo 1','Áo 2','Áo 3'].forEach((t,k)=>{const x=60+110*k;s+=L(170,26,x,52)+g(x,68,t,'var(--accent)');['Q1','Q2'].forEach((q,j)=>{const u=x-24+48*j;s+=L(x,74,u,100)+g(u,116,q)})});return `<div class="cong" style="max-width:340px"><svg viewBox="0 0 340 124" role="img" aria-label="Sơ đồ hình cây: 3 áo, mỗi áo có 2 quần, tất cả 6 nhánh">${s}</svg></div>`})();
module.exports={
  mon:'toan',lop:10,bai:23,ch:8,
  moTa:'Quy tắc cộng, quy tắc nhân, sơ đồ hình cây, đếm số tự nhiên có điều kiện và cách đếm phần bù.',
  mucTieu:['Biết khi nào cộng, khi nào nhân.','Đếm được số tự nhiên thoả mãn điều kiện về chữ số.','Biết chia trường hợp và đếm phần bù.'],
  lyThuyet:[
    {t:'Quy tắc cộng',
     h:`<p>Một công việc làm được theo <b>phương án này hoặc phương án kia</b>. Phương án thứ nhất có ${m} cách, phương án thứ hai có ${n} cách, không cách nào trùng nhau. Công việc có <b>${m} + ${n}</b> cách.</p><p>Ví dụ: chọn một món trong 4 món cơm hoặc 3 món phở có 4 + 3 = 7 cách.</p><p>Dấu hiệu: làm xong một phương án là <b>đã xong việc</b>.</p>`,
     hoi:{q:'Lớp có 18 nam, 20 nữ. Chọn một bạn làm lớp trưởng có',o:['360 cách','38 cách','20 cách','2 cách'],d:1,g:'Chọn nam hoặc nữ, một bạn là xong: 18 + 20 = 38.'}},
    {t:'Quy tắc nhân',
     h:`<p>Một công việc gồm <b>nhiều công đoạn liên tiếp</b>. Công đoạn thứ nhất có ${m} cách, với mỗi cách đó công đoạn thứ hai có ${n} cách. Công việc có <b>${m} · ${n}</b> cách.</p><p>Ví dụ: 3 áo, 2 quần, chọn một bộ có 3 · 2 = 6 cách.</p><p>Dấu hiệu: làm xong một công đoạn thì việc <b>chưa xong</b>.</p>`,
     hinh:cay,
     saiHay:'Thấy chữ “và” là cộng. Chọn một áo và một quần là hai công đoạn nên phải nhân.',
     hoi:{q:'Mật khẩu gồm 1 chữ cái (trong 26 chữ) rồi đến 1 chữ số. Có bao nhiêu mật khẩu?',o:['36','260','234','2 600'],d:1,g:'26 · 10 = 260.'}},
    {t:'Đếm số tự nhiên có điều kiện',
     h:`<ol><li>Vẽ các ô ứng với các hàng.</li><li><b>Ô nào có điều kiện thì chọn trước</b>: hàng đơn vị (chẵn, lẻ, chia hết cho 5), rồi chữ số đầu khác 0.</li><li>Các chữ số khác nhau: mỗi lần chọn thì số cách giảm đi 1.</li></ol><p>Ví dụ: từ 1; 2; 3; 4; 5 lập số chẵn có 3 chữ số khác nhau. Hàng đơn vị: 2 cách (2 hoặc 4). Hàng trăm: 4 cách, hàng chục: 3 cách. Có 2 · 4 · 3 = 24 số.</p>`,
     saiHay:'Có chữ số 0 mà quên điều kiện chữ số đầu khác 0.',
     hoi:{q:'Từ 0; 1; 2; 3 lập được bao nhiêu số có 2 chữ số khác nhau?',o:['12','9','16','6'],d:1,g:'Hàng chục khác 0: 3 cách. Hàng đơn vị: 3 cách. 3 · 3 = 9.'}},
    {t:'Chia trường hợp và đếm phần bù',
     h:`<p><b>Chia trường hợp</b> khi số cách ở bước sau phụ thuộc bước trước. Hay gặp nhất: số chẵn khác chữ số, có chữ số 0. Phải tách hàng đơn vị bằng 0 và khác 0.</p><p>Ví dụ: từ 0; 1; 2; 3; 4 lập số chẵn có 3 chữ số khác nhau. Đơn vị là 0: 4 · 3 = 12. Đơn vị là 2 hoặc 4: 2 · 3 · 3 = 18. Tổng 30 số.</p><p><b>Phần bù</b>: số cách thoả mãn = tất cả ${am} số cách không thoả mãn. Dùng khi phần không thoả mãn dễ đếm hơn.</p>`,
     hoi:{q:'Vẫn ví dụ trên, vì sao đơn vị là 2 hoặc 4 thì hàng trăm chỉ có 3 cách?',o:['Vì khác 0 và khác chữ số hàng đơn vị','Vì phải là số lẻ','Vì chỉ còn 3 chữ số','Vì phải nhỏ hơn 4'],d:0,g:'Năm chữ số, bỏ 0 và bỏ chữ số đã dùng ở hàng đơn vị, còn 3.'}},
  ],
  nhoNhanh:[['Phương án này hoặc kia','Cộng'],['Công đoạn này rồi đến kia','Nhân'],['Lập số','Chọn trước ô có điều kiện'],['Có chữ số 0','Chữ số đầu khác 0'],['Số chẵn, có 0','Tách đơn vị bằng 0 và khác 0'],['Đếm phần bù','Tất cả trừ phần không thoả mãn']],
  dang:[
    {t:'Dùng quy tắc cộng, quy tắc nhân',ids:['k10-23-rule','k10-23-road','m10r-23-menu','t10-23-rule','t10j-23-books','t10j-23-seq'],
     nhan:'Chọn đồ, chọn đường đi, chọn người, gieo đồng xu nhiều lần.',
     cach:['Hỏi: làm xong bước này đã xong việc chưa?','Chưa xong thì nhân. Xong rồi thì cộng với phương án khác.','“Hai loại khác nhau”: chia trường hợp theo cặp loại, trong mỗi cặp thì nhân, rồi cộng.'],
     vd:{de:'Giỏ có 4 quả cam, 3 quả táo, 5 quả lê (các quả khác nhau). Có bao nhiêu cách lấy 2 quả khác loại?',giai:['Cam và táo: 4 · 3 = 12.','Táo và lê: 3 · 5 = 15.','Cam và lê: 4 · 5 = 20.','Tổng: 12 + 15 + 20 = 47 cách.']},
     sai:'Nhân cả ba loại 4 · 3 · 5. Đó là số cách lấy 3 quả, mỗi loại một quả.'},
    {t:'Lập số tự nhiên có điều kiện',ids:['k10-23-num','k10j-23-digits','ds10j-23-num','t10-23-num'],
     nhan:'Đề có “lập được bao nhiêu số chẵn, số lẻ, chia hết cho 5, chữ số khác nhau”.',
     cach:['Xem có chữ số 0 không, các chữ số có phải khác nhau không.','Chọn hàng đơn vị theo điều kiện trước.','Có 0 trong các chữ số được chọn ở hàng đơn vị thì chia hai trường hợp.'],
     vd:{de:'Từ 0; 1; 2; 5; 6 lập được bao nhiêu số chia hết cho 5 có 3 chữ số khác nhau?',giai:['Hàng đơn vị là 0: hàng trăm 4 cách, hàng chục 3 cách, có 12 số.','Hàng đơn vị là 5: hàng trăm khác 0 và 5, có 3 cách; hàng chục 3 cách, có 9 số.','Tổng: 12 + 9 = 21 số.']},
     sai:'Nhân luôn 2 · 4 · 3. Khi đơn vị là 5 thì hàng trăm chỉ còn 3 cách.'},
  ],
  giai:{
    'k10-23-rule':['Phải chọn đủ các phần, lần lượt từng công đoạn, nên dùng quy tắc nhân.','*'],'k10-23-road':['*'],'m10r-23-menu':['*'],'t10-23-rule':['Chia trường hợp theo cặp môn, trong mỗi cặp dùng quy tắc nhân.','*'],'t10j-23-books':[['chọn hai cuốn',['Chia trường hợp theo cặp thể loại, trong mỗi cặp dùng quy tắc nhân.','*']],['',['*']]],'t10j-23-seq':['*'],
  },
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
};
