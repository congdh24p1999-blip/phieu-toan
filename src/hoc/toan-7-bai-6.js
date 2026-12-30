/* Bài học: Toán 7, Bài 6. Số vô tỉ. Căn bậc hai số học. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai,can}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
module.exports=bai({
  mon:'toan',lop:7,bai:6,ch:2,
  moTa:'Số vô tỉ, căn bậc hai số học, tính bằng máy tính cầm tay, nhận ra số hữu tỉ hay vô tỉ; câu tự luyện chấm máy có lời giải.',
  mucTieu:['Nhận biết được số vô tỉ.','Tính được căn bậc hai số học của số chính phương, số thập phân, phân số quen thuộc.','Dùng máy tính cầm tay rồi làm tròn kết quả.'],
  lyThuyet:[
    {t:'Số vô tỉ',
     h:`<p><b>Số vô tỉ</b> là số viết được dưới dạng số thập phân <b>vô hạn không tuần hoàn</b>. Tập hợp các số vô tỉ kí hiệu là 𝕀.</p>
        <ul><li>${can(2)} = 1,41421356…</li><li>π = 3,14159265…</li></ul><p>Các số này không viết được thành phân số.</p>`,
     saiHay:'Coi π = 3,14 hoặc $[22|7]$. Đó chỉ là số gần đúng; π là số vô tỉ.',
     hoi:{q:'Số nào là số vô tỉ?',o:['0,(12)','$-[5|7]$','1,010010001… (số chữ số 0 tăng dần)','2,5'],d:2,g:'Phần thập phân kéo dài mãi mà không có nhóm nào lặp lại nên là số vô tỉ.'}},
    {t:'Căn bậc hai số học',
     h:`<p>Căn bậc hai số học của số $a$ không âm, kí hiệu ${can('<i>a</i>')}, là số $x$ <b>không âm</b> sao cho $x^2 = a$.</p>
        <ul><li>${can(49)} = 7 vì $7^2 = 49$ và 7 > 0.</li><li>${can('0,36')} = 0,6.</li><li>${can('4/9')} = $[2|3]$.</li><li>${can(0)} = 0.</li></ul>
        <p>Số âm <b>không có</b> căn bậc hai số học.</p>`,
     saiHay:`Viết ${can(49)} = ±7. Căn bậc hai số học luôn không âm nên chỉ là 7.`,
     hoi:{q:`${can('0,09')} bằng`,o:['0,03','0,3','$±0,3$','0,81'],d:1,g:'$0,3^2 = 0,09$ và $0,3 > 0$.'}},
    {t:'Khi nào căn là số hữu tỉ',
     h:`<p>Căn bậc hai số học của số tự nhiên <b>không phải số chính phương</b> luôn là số vô tỉ. Căn của số chính phương là số tự nhiên.</p>
        ${bang(['$n$','1','4','9','16','25'],[['Căn','1','2','3','4','5']])}
        <p>Nên thuộc các số chính phương đến 20² = 400: 121, 144, 169, 196, 225, 256, 289, 324, 361, 400.</p>`,
     saiHay:`Thấy dấu căn là cho ngay là số vô tỉ. ${can(16)} = 4 là số hữu tỉ.`,
     hoi:{q:'Số nào là số hữu tỉ?',o:[can(8),can(20),can(81),can(5)],d:2,g:`81 = 9² nên ${can(81)} = 9. Ba số còn lại không phải số chính phương.`}},
    {t:'Tính gần đúng bằng máy tính',
     h:`<p>Bấm phím căn, nhập số, bấm “=”. Máy chỉ hiện một số hữu hạn chữ số nên kết quả thường là <b>gần đúng</b>, dùng dấu ≈.</p>
        <p>${can(10)} = 3,16227766… Làm tròn đến hàng phần trăm: ${can(10)} ≈ 3,16.</p>
        <p>Ứng dụng: hình vuông diện tích $S$ có cạnh ${can('<i>S</i>')}.</p>`,
     hoi:{q:'Mảnh đất hình vuông rộng 20 m². Cạnh của nó, làm tròn đến hàng phần mười, là',o:['4,4 m','4,5 m','10 m','5 m'],d:1,g:`${can(20)} = 4,472… ≈ 4,5.`}},
  ],
  nhoNhanh:[['Số vô tỉ','Thập phân vô hạn, không tuần hoàn'],['Căn bậc hai số học','Số không âm, bình phương lên bằng $a$'],['Căn của số chính phương','Là số tự nhiên'],['Cạnh hình vuông','Căn bậc hai của diện tích']],
  dang:[
    {t:'Nhận biết số vô tỉ, số hữu tỉ',ids:['m7-2-irr','m7h-6-irr','m7l-6-irr'],
     nhan:'Cho bốn số có căn, có chu kì, có π; hỏi số nào vô tỉ (hữu tỉ).',
     cach:['Tính những căn tính được.','Số thập phân hữu hạn, vô hạn tuần hoàn, phân số: hữu tỉ.','Căn của số không chính phương, π: vô tỉ.'],
     vd:{de:`Trong các số ${can(36)}; 0,(7); ${can(12)}; $-[3|5]$, số nào vô tỉ?`,giai:[`${can(36)} = 6 là số hữu tỉ.`,'0,(7) vô hạn tuần hoàn và $-[3|5]$ là phân số nên đều hữu tỉ.',`12 không phải số chính phương nên ${can(12)} là số vô tỉ.`]},
     sai:'Cho rằng số thập phân vô hạn nào cũng là số vô tỉ.'},
    {t:'Tính căn bậc hai số học',ids:['m7-2-sqrt','m7h-6-val','t7h-6-calc','ds7-sqrt','ds7h-6-sqrt'],
     nhan:'Tính một căn, hoặc biểu thức có vài căn.',
     cach:['Tính từng căn trước.','Số thập phân: đếm chữ số, $0,09 = 0,3^2$, $0,0049 = 0,07^2$.','Dưới dấu căn có phép tính thì tính trong căn trước.'],
     vd:{de:`Tính 2${can(25)} − ${can('9 + 16')} + ${can('0,04')}.`,giai:[`${can(25)} = 5; ${can('9 + 16')} = ${can(25)} = 5; ${can('0,04')} = 0,2.`,'2·5 − 5 + 0,2 = 5,2.']},
     sai:`Tách ${can('9 + 16')} thành 3 + 4 = 7.`},
    {t:'Tìm cạnh hình vuông',ids:['t7-2-sq','t7h-6-side','t7m-6-side'],
     nhan:'Cho diện tích mảnh đất hình vuông, hỏi cạnh.',
     cach:['Cạnh bằng căn bậc hai của diện tích.','Đọc kĩ yêu cầu làm tròn.','Hỏi chu vi thì nhân thêm 4.'],
     vd:{de:'Sân hình vuông rộng 144 m². Tính cạnh và chu vi.',giai:[`Cạnh: ${can(144)} = 12 (m).`,'Chu vi: 12·4 = 48 (m).']},
     sai:'Lấy diện tích chia 4. Đó là cách tìm cạnh từ <b>chu vi</b>.'},
  ],
  giai:{
    'm7-2-irr':['*'],'m7h-6-irr':['*','=>'],'m7l-6-irr':['*','=>'],'m7-2-sqrt':['*'],'m7h-6-val':['*'],'t7h-6-calc':['Tính từng căn rồi thay vào.','*'],
    't7-2-sq':['Cạnh hình vuông bằng căn bậc hai số học của diện tích.','*'],'t7h-6-side':['Cạnh hình vuông bằng căn bậc hai số học của diện tích.','*'],'t7m-6-side':['Cạnh hình vuông bằng căn bậc hai số học của diện tích.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
