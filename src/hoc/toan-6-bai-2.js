/* Bài học: Toán 6, Bài 2. Cách ghi số tự nhiên. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:6,bai:2,ch:1,
  moTa:'Hệ thập phân, giá trị của chữ số theo hàng, số La Mã từ 1 đến 30; có ví dụ giải từng bước và câu tự luyện chấm ngay.',
  mucTieu:['Nêu được giá trị của mỗi chữ số trong một số.','Viết được số thành tổng giá trị các chữ số.','Đọc và viết được số La Mã từ 1 đến 30.'],
  lyThuyet:[
    {t:'Hệ thập phân',
     h:`<p>Mọi số tự nhiên đều viết được bằng mười chữ số 0; 1; 2; …; 9. Cứ <b>10 đơn vị ở một hàng</b> thì bằng <b>1 đơn vị ở hàng liền trước</b> (bên trái).</p>
        <p>Cùng một chữ số, đứng ở hàng khác nhau thì có giá trị khác nhau. Trong số 32 019, chữ số 2 ở hàng nghìn nên có giá trị $2*1 000 = 2 000$.</p>`,
     saiHay:'Nói chữ số 2 của số 32 019 có giá trị bằng 2.',
     hoi:{q:'Trong số 58 471, chữ số 8 có giá trị bằng',o:['8','8 000','80 000','800'],d:1,g:'Từ phải sang trái: 1 đơn vị, 7 chục, 4 trăm, 8 nghìn. Giá trị là 8 000.'}},
    {t:'Viết số thành tổng giá trị các chữ số',
     h:`<p>$34 604 = 3*10 000 + 4*1 000 + 6*100 + 4$ (hàng chục là 0 nên không cần viết).</p>
        <p>Số có hai chữ số $a$, $b$ (với $a ≠ 0$) bằng $a*10 + b$. Số có ba chữ số $a$, $b$, $c$ bằng $a*100 + b*10 + c$.</p>
        <p><b>Số trăm</b> khác <b>chữ số hàng trăm</b>: số 34 604 có 346 trăm, còn chữ số hàng trăm là 6.</p>`,
     saiHay:'Bỏ mất hàng có chữ số 0: viết “5 nghìn và 3 chục” thành 53. Đúng là 5 030.',
     hoi:{q:'Số gồm 7 nghìn, 2 trăm và 5 đơn vị là',o:['725','7 250','7 205','70 205'],d:2,g:'Không có chục nào nên hàng chục là 0: 7 205.'}},
    {t:'Số La Mã',
     h:`<p>Dùng các chữ số I (1), V (5), X (10) và hai cụm IV (4), IX (9). Giá trị của số bằng <b>tổng giá trị các thành phần</b> của nó.</p>
        ${bang(['1–5','I','II','III','IV','V'],[['6–10','VI','VII','VIII','IX','X']])}
        <p>Thêm X vào trước được các số từ 11 đến 20, thêm XX được các số từ 21 đến 30. Ví dụ: XIV = 10 + 4 = 14; XXVII = 20 + 7 = 27.</p>`,
     saiHay:'Viết 9 là VIIII hoặc 14 là XIIII. Mỗi chữ I, X chỉ lặp nhiều nhất ba lần liền nhau; V không lặp lại.',
     hoi:{q:'Số 24 viết bằng số La Mã là',o:['XXVI','XXIIII','XIV','XXIV'],d:3,g:'$24 = 20 + 4$, viết là XX và IV.'}},
  ],
  nhoNhanh:[['Giá trị','Chữ số nhân với giá trị của hàng'],['Số trăm','Bỏ hai chữ số cuối'],['IV, IX','4 và 9'],['XX + …','Các số từ 21 đến 29']],
  dang:[
    {t:'Hàng và giá trị của chữ số',ids:['k6-2-digit','m6f-2-value','t6x-2-hund','t6f-2-hund','ds6x-2-num'],
     nhan:'Hỏi chữ số đứng ở hàng nào, có giá trị bao nhiêu; hỏi số chục, số trăm.',
     cach:['Đếm hàng từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn, trăm nghìn, triệu.','Giá trị = chữ số nhân với hàng của nó.','Hỏi “bao nhiêu trăm” thì bỏ hai chữ số cuối; hỏi “chữ số hàng trăm” thì chỉ lấy một chữ số.'],
     vd:{de:'Số 746 218 có chữ số hàng nghìn là bao nhiêu, có bao nhiêu nghìn?',giai:['Chữ số hàng nghìn là 6.','Bỏ ba chữ số cuối: có 746 nghìn.']},
     sai:'Nhầm “có bao nhiêu nghìn” với “chữ số hàng nghìn”.'},
    {t:'Lập số từ các chữ số, từ các hàng',ids:['k6x-2-compose','m6f-2-make','t6f-2-candy'],
     nhan:'Cho số trăm, số chục, số đơn vị hoặc cho các chữ số, yêu cầu viết số.',
     cach:['Viết lần lượt từ hàng cao nhất, hàng không có thì ghi 0.','Có điều kiện về giá trị của một chữ số thì đặt chữ số đó trước.','Chữ số đầu tiên phải khác 0.'],
     vd:{de:'Dùng các chữ số 0; 3; 8, viết số có ba chữ số khác nhau mà chữ số 3 có giá trị 30.',giai:['Chữ số 3 có giá trị 30 nên đứng ở hàng chục.','Chữ số 0 không đứng đầu nên hàng trăm là 8, hàng đơn vị là 0.','Số cần tìm là 830.']},
     sai:'Để chữ số 0 đứng đầu: 038.'},
    {t:'Đọc, viết, so sánh số La Mã',ids:['k6-2-roman','k6x-2-romanmax','m6f-2-toroman','ds6f-2-roman'],
     nhan:'Đổi số La Mã sang số thường hoặc ngược lại, hỏi số lớn nhất, nhỏ nhất.',
     cach:['Tách số thành các phần: X, XX rồi phần từ 1 đến 9.','Nhận ra IV = 4 và IX = 9 trước, rồi mới cộng các chữ còn lại.','So sánh thì đổi hết ra số thường.'],
     vd:{de:'Đọc các số XXIX và XVI, rồi so sánh.',giai:['XXIX = 20 + 9 = 29.','XVI = 10 + 5 + 1 = 16.','29 > 16 nên XXIX > XVI.']},
     sai:'Đọc IX thành 11. Chữ I đứng trước X là 9, đứng sau X mới là 11.'},
    {t:'Đếm số chữ số khi đánh số trang',ids:['t6x-3-digits','t6nc-2-pages'],
     nhan:'Viết các số từ 1 đến $n$, hỏi cần bao nhiêu chữ số; hoặc biết số chữ số, hỏi số trang.',
     cach:['Chia theo nhóm: 1–9 dùng 9 chữ số; 10–99 dùng $90*2 = 180$ chữ số; từ 100 trở đi mỗi số dùng 3 chữ số.','Tính từng nhóm rồi cộng.','Bài hỏi ngược: trừ đi 189, chia cho 3, rồi cộng 99.'],
     vd:{de:'Đánh số trang một cuốn sách 150 trang cần bao nhiêu chữ số?',giai:['Trang 1–9: 9 chữ số.','Trang 10–99: $90*2 = 180$ chữ số.','Trang 100–150: có $150 - 100 + 1 = 51$ trang, dùng $51*3 = 153$ chữ số.','Tổng: $9 + 180 + 153 = 342$ chữ số.']},
     sai:'Đếm từ 100 đến 150 chỉ có 50 trang.'},
  ],
  giai:{'k6-2-digit':['*'],'m6f-2-value':['*'],'t6x-2-hund':['*'],'t6f-2-hund':['*'],'k6x-2-compose':['*'],'m6f-2-make':['*'],'t6f-2-candy':['*'],
    'k6-2-roman':['Tách số thành phần chục và phần đơn vị.','*'],'k6x-2-romanmax':['*'],'m6f-2-toroman':['Tách số thành phần chục và phần đơn vị.','*'],'t6x-3-digits':['*'],'t6nc-2-pages':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
