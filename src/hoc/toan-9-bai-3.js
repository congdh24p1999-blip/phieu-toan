/* Bài học: Toán 9, Bài 3. Giải bài toán bằng cách lập hệ phương trình. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {i,x,y,a,b,am,he,f}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
const u=i('u'),v=i('v');
module.exports={
  mon:'toan',lop:9,bai:3,ch:1,
  moTa:'Ba bước lập hệ phương trình, các loại bài mua bán, chuyển động, phần trăm, làm chung công việc, tìm số; mỗi loại có cách lập phương trình.',
  mucTieu:['Đặt ẩn kèm đơn vị và điều kiện, đổi mỗi dữ kiện thành một phương trình.','Lập và giải được các loại bài hay gặp: mua bán, chuyển động, phần trăm, công việc chung, tìm số.','Trả lời đúng câu hỏi của đề sau khi đối chiếu điều kiện.'],
  lyThuyet:[
    {t:'Ba bước giải',
     h:`<ol><li><b>Lập hệ phương trình.</b> Chọn hai ẩn, ghi đơn vị và điều kiện. Biểu diễn các đại lượng khác theo ẩn. Lập hai phương trình.</li><li><b>Giải hệ.</b></li><li><b>Trả lời.</b> Đối chiếu điều kiện rồi kết luận theo câu hỏi của đề.</li></ol>
        <p>Mẹo tìm phương trình: đọc từng câu của đề, câu nào chứa một sự so sánh hoặc một tổng thì câu đó cho một phương trình. Hai ẩn cần <b>hai</b> phương trình.</p>`,
     saiHay:'Đặt ẩn mà không ghi đơn vị và điều kiện. Bài tự luận mất điểm ở chính bước này.',
     hoi:{q:`Gọi ${x} là số học sinh của một lớp. Điều kiện của ${x} là`,o:[`${x} > 0`,`${x} là số nguyên dương`,`${x} ≠ 0`,`${x} ≥ 0`],d:1,g:'Số học sinh đếm được nên phải là số nguyên dương.'}},
    {t:'Bài chuyển động',
     h:`<p>Quãng đường = vận tốc × thời gian. Đổi phút ra giờ trước khi lập phương trình.</p>
        <ul><li>Hai xe đi <b>ngược chiều</b> và gặp nhau: tổng hai quãng đường bằng khoảng cách ban đầu.</li><li>Đi <b>cùng chiều</b> và đuổi kịp: hiệu hai quãng đường bằng khoảng cách ban đầu.</li><li>Trên sông, ${x} là vận tốc riêng, ${y} là vận tốc dòng nước: xuôi dòng ${x} + ${y}, ngược dòng ${x} ${am} ${y}.</li></ul>`,
     hoi:{q:`Hai xe cách nhau 180 km đi ngược chiều, gặp nhau sau 2 giờ. Gọi ${x}, ${y} (km/h) là vận tốc hai xe. Phương trình đúng là`,o:[`${x} + ${y} = 180`,`2(${x} + ${y}) = 180`,`2(${x} ${am} ${y}) = 180`,`${x} + ${y} = 360`],d:1,g:`Sau 2 giờ hai xe đi được 2${x} và 2${y} (km), cộng lại bằng 180 km.`}},
    {t:'Bài phần trăm',
     h:`<p>Vượt mức 15% nghĩa là làm thêm 0,15 lần kế hoạch, cả thảy được 1,15 lần. Giảm giá 20% thì còn 0,8 lần giá cũ.</p>${bang(['','Kế hoạch','Vượt mức','Thực tế'],[['Tổ I',x,`0,15${x}`,`1,15${x}`],['Tổ II',y,`0,1${y}`,`1,1${y}`]])}
        <p>Nên lập phương trình cho <b>phần tăng thêm</b>: 0,15${x} + 0,1${y} = phần vượt. Số nhỏ, đỡ tính nhầm.</p>
        <p>Pha trộn cũng vậy: 5 lít nước muối 4% chứa 0,04 · 5 = 0,2 lít muối. Lượng muối trước và sau khi trộn bằng nhau.</p>`,
     saiHay:'Cộng trừ các số phần trăm với nhau. 15% của tổ I và 10% của tổ II tính trên hai số khác nhau, không cộng thành 25%.',
     hoi:{q:`Áo giá ${x} đồng, giảm 30%. Số tiền phải trả là`,o:[`0,3${x}`,`${x} ${am} 30`,`0,7${x}`,`1,3${x}`],d:2,g:`${x} ${am} 0,3${x} = 0,7${x}.`}},
    {t:'Bài làm chung công việc',
     h:`<p>Coi cả công việc (hoặc cả bể nước) là 1. Người thứ nhất làm riêng xong trong ${x} giờ thì mỗi giờ làm được ${f(1,x)} công việc.</p>
        <p>Hai người cùng làm, 6 giờ xong: ${f(1,x)} + ${f(1,y)} = ${f(1,6)}. Người thứ nhất làm 3 giờ, người thứ hai làm 5 giờ được ${f(3,5)} công việc: ${f(3,x)} + ${f(5,y)} = ${f(3,5)}.</p>
        <p>Đặt ${u} = ${f(1,x)}, ${v} = ${f(1,y)} để có hệ bậc nhất.</p>`,
     saiHay:`Viết ${x} + ${y} = 6. Thời gian không cộng được với nhau, phần việc làm trong một giờ mới cộng được.`,
     hoi:{q:'Một vòi chảy riêng 12 giờ đầy bể. Trong 3 giờ vòi đó chảy được',o:['3 bể',`${f(1,4)} bể`,`${f(1,12)} bể`,'36 bể'],d:1,g:`Mỗi giờ được ${f(1,12)} bể, 3 giờ được ${f(3,12)} = ${f(1,4)} bể.`}},
  ],
  nhoNhanh:[['Mở bài','Đặt ẩn, đơn vị, điều kiện'],['Ngược chiều gặp nhau','Tổng quãng đường = khoảng cách'],['Trên sông','Xuôi: cộng, ngược: trừ vận tốc dòng nước'],['Vượt mức p%','Lập phương trình cho phần tăng thêm'],['Làm chung',`Mỗi giờ được ${f(1,x)} công việc`],['Số có hai chữ số',`10${a} + ${b}`]],
  dang:[
    {t:'Mua bán, đếm số lượng',ids:['k9-3-model','k9-3-word','t9-3-word','ds9-3-word','ds9n5-3-books'],
     nhan:'Có hai loại đồ vật (hoặc hai lớp, hai con vật), cho tổng số lượng và một tổng khác như số tiền, số chân.',
     cach:['Gọi hai số lượng là hai ẩn, điều kiện nguyên dương.','Phương trình thứ nhất: tổng số lượng.','Phương trình thứ hai: mỗi loại nhân với giá (số chân, số quyển) của nó rồi cộng lại.'],
     vd:{de:'Một đoàn 40 người mua vé vào bảo tàng hết 1 360 000 đồng. Vé người lớn 40 000 đồng, vé học sinh 20 000 đồng. Hỏi có bao nhiêu người lớn, bao nhiêu học sinh?',
       giai:[`Gọi ${x}, ${y} là số người lớn, số học sinh (${x}, ${y} nguyên dương).`,`Tổng số người: ${x} + ${y} = 40. Tổng tiền, tính theo nghìn đồng: 40${x} + 20${y} = 1360, chia hai vế cho 20: 2${x} + ${y} = 68.`,`Trừ từng vế: ${x} = 28. Suy ra ${y} = 12.`,'Thoả mãn điều kiện. Có 28 người lớn, 12 học sinh.']},
     sai:'Lẫn đơn vị đồng và nghìn đồng trong cùng một phương trình.'},
    {t:'Chuyển động',ids:['h9-3-xe'],
     nhan:'Có quãng đường, vận tốc, thời gian; hai xe hoặc ca nô xuôi, ngược dòng.',
     cach:['Gọi hai vận tốc là hai ẩn (km/h), điều kiện dương.','Một phương trình từ sự so sánh hai vận tốc, một phương trình từ quãng đường.','Đổi thời gian ra giờ.'],
     vd:{de:'Một ca nô xuôi dòng 75 km hết 2 giờ 30 phút, ngược dòng 60 km hết 2 giờ 30 phút. Tính vận tốc riêng của ca nô và vận tốc dòng nước.',
       giai:[`Gọi ${x}, ${y} (km/h) là vận tốc riêng của ca nô và vận tốc dòng nước (${x} > ${y} > 0). 2 giờ 30 phút = 2,5 giờ.`,`Xuôi dòng: ${x} + ${y} = 75 : 2,5 = 30. Ngược dòng: ${x} ${am} ${y} = 60 : 2,5 = 24.`,`Cộng từng vế: 2${x} = 54, ${x} = 27. Suy ra ${y} = 3.`,'Vận tốc riêng của ca nô 27 km/h, vận tốc dòng nước 3 km/h.']},
     sai:'Đổi 2 giờ 30 phút thành 2,3 giờ. 30 phút là nửa giờ, tức là 0,5 giờ.'},
    {t:'Phần trăm, giảm giá, pha trộn',ids:['h9-3-vuot','n9-v-sale','n9-v-mix'],
     nhan:'Có vượt mức, tăng, giảm bao nhiêu phần trăm, hoặc trộn hai dung dịch.',
     cach:['Đổi phần trăm ra số thập phân.','Kế hoạch và thực tế: lấy phương trình của phần tăng thêm hoặc phần giảm.','Pha trộn: tổng khối lượng cho một phương trình, lượng chất tan cho một phương trình.'],
     vd:{de:'Tháng trước hai tổ làm được 800 sản phẩm. Tháng này tổ I vượt 15%, tổ II vượt 20% nên cả hai tổ làm được 945 sản phẩm. Hỏi tháng trước mỗi tổ làm được bao nhiêu sản phẩm?',
       giai:[`Gọi ${x}, ${y} là số sản phẩm tháng trước của tổ I, tổ II (nguyên dương). ${x} + ${y} = 800.`,`Phần vượt: 0,15${x} + 0,2${y} = 945 ${am} 800 = 145.`,`Thế ${y} = 800 ${am} ${x}: 0,15${x} + 160 ${am} 0,2${x} = 145, tức là 0,05${x} = 15, ${x} = 300.`,'Tổ I làm 300, tổ II làm 500 sản phẩm.']},
     sai:'Lấy 15%, 20% của số sản phẩm tháng này. Phần trăm tính trên tháng trước.'},
    {t:'Làm chung công việc, vòi nước',ids:['h9-3-voi'],
     nhan:'Hai người, hai đội hoặc hai vòi cùng làm một việc; hỏi thời gian làm một mình.',
     cach:[`Gọi ${x}, ${y} là thời gian làm riêng, lớn hơn thời gian làm chung.`,`Mỗi giờ được ${f(1,x)}, ${f(1,y)} công việc. Lập hai phương trình.`,`Đặt ẩn phụ ${u}, ${v}, giải hệ, rồi nghịch đảo để ra ${x}, ${y}.`],
     vd:{de:'Hai người thợ cùng làm một công việc trong 12 giờ thì xong. Nếu người thứ nhất làm 4 giờ, người thứ hai làm 6 giờ thì được 40% công việc. Hỏi mỗi người làm một mình thì bao lâu xong?',
       giai:[`Gọi ${x}, ${y} (giờ) là thời gian người thứ nhất, người thứ hai làm một mình xong (${x}, ${y} > 12). Đặt ${u} = ${f(1,x)}, ${v} = ${f(1,y)}.`,`${he(`${u} + ${v} = ${f(1,12)}`,`4${u} + 6${v} = ${f(2,5)}`)}`,`Thế ${u} = ${f(1,12)} ${am} ${v}: ${f(1,3)} ${am} 4${v} + 6${v} = ${f(2,5)}, tức là 2${v} = ${f(1,15)}, ${v} = ${f(1,30)}.`,`${u} = ${f(1,12)} ${am} ${f(1,30)} = ${f(1,20)}.`,'Người thứ nhất làm một mình trong 20 giờ, người thứ hai trong 30 giờ.']},
     sai:`Tìm được ${u} = ${f(1,20)} rồi trả lời ngay là ${f(1,20)} giờ.`},
    {t:'Tìm số có hai chữ số',ids:['t9r-3-digits'],
     nhan:'Đề nói tới chữ số hàng chục, hàng đơn vị, đổi chỗ hai chữ số.',
     cach:[`Gọi ${a} là chữ số hàng chục, ${b} là chữ số hàng đơn vị. Số đó bằng 10${a} + ${b}.`,`Đổi chỗ hai chữ số được 10${b} + ${a}.`,`Hiệu của hai số luôn bằng 9(${a} ${am} ${b}).`],
     vd:{de:'Tìm số có hai chữ số, biết tổng hai chữ số bằng 11 và nếu đổi chỗ hai chữ số thì được số mới lớn hơn số cũ 27 đơn vị.',
       giai:[`Gọi số cần tìm có chữ số hàng chục ${a}, hàng đơn vị ${b}. ${a} + ${b} = 11.`,`(10${b} + ${a}) ${am} (10${a} + ${b}) = 27, tức là 9${b} ${am} 9${a} = 27, ${b} ${am} ${a} = 3.`,`Cộng từng vế: 2${b} = 14, ${b} = 7, ${a} = 4. Số cần tìm là 47.`]},
     sai:`Viết số đó là ${a}${b} rồi hiểu thành phép nhân.`},
  ],
  bo:['t9-3-work'],
  giai:{
    'k9-3-model':['Mỗi dữ kiện cho một phương trình: tổng số lượng, rồi tổng số tiền (số chân, số quyển).','*'],
    'n9-v-mix':['Lượng chất tan trong hỗn hợp bằng tổng lượng chất tan lấy từ hai thùng.','*'],
    't9r-3-digits':['*'],
  },
  tuLuyen:{so:8,nlc:2,ds:1,tln:5},
};
