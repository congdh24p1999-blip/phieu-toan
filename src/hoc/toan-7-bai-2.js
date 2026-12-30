/* Bài học: Toán 7, Bài 2. Cộng, trừ, nhân, chia số hữu tỉ. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js');
module.exports=bai({
  mon:'toan',lop:7,bai:2,ch:1,
  moTa:'Cộng, trừ, nhân, chia số hữu tỉ, quy tắc dấu ngoặc, tính hợp lí và bài toán thực tế; câu tự luyện có lời giải từng bước.',
  mucTieu:['Cộng, trừ, nhân, chia đúng hai số hữu tỉ, để ý dấu.','Dùng tính chất giao hoán, kết hợp, phân phối để tính nhanh.','Giải được bài toán thực tế có phân số, phần trăm, số âm.'],
  lyThuyet:[
    {t:'Cộng và trừ',
     h:`<p>Viết hai số dưới dạng <b>phân số cùng mẫu dương</b> rồi cộng, trừ tử:</p><p style="text-align:center;font-size:1.1em">$[a|m] + [b|m] = [a + b|m]$; &nbsp; $[a|m] - [b|m] = [a - b|m]$</p>
        <p>Ví dụ $[5|6] - [3|4] = [10|12] - [9|12] = [1|12]$.</p><p>Hai số đều là số thập phân thì tính luôn theo số thập phân: $-9,15 + 8,09 = -1,06$.</p>`,
     saiHay:'Cộng tử với tử, mẫu với mẫu: $[1|2] + [1|3] = [2|5]$ là sai. Kết quả đúng là $[5|6]$.',
     hoi:{q:'$-[1|4] + [2|3]$ bằng',o:['$[1|7]$','$[5|12]$','$-[11|12]$','$[11|12]$'],d:1,g:'$-[3|12] + [8|12] = [5|12]$.'}},
    {t:'Nhân và chia',
     h:`<p style="text-align:center;font-size:1.1em">$[a|b]*[c|d] = [a*c|b*d]$; &nbsp; $[a|b] : [c|d] = [a|b]*[d|c]$</p>
        <p>Dấu của kết quả: cùng dấu ra <b>dương</b>, khác dấu ra <b>âm</b>. Nên xác định dấu trước, rút gọn chéo rồi mới nhân.</p>
        <p>Ví dụ $-[6|5] : [3|10] = -[6|5]*[10|3] = -4$.</p>`,
     saiHay:'Đổi phép chia thành nhân nhưng quên lật phân số đứng sau, hoặc lật nhầm phân số đứng trước.',
     hoi:{q:'$[4|9] : (-[2|3])$ bằng',o:['$-[2|3]$','$[2|3]$','$-[8|27]$','$-[3|2]$'],d:0,g:'$[4|9]*(-[3|2]) = -[12|18] = -[2|3]$.'}},
    {t:'Quy tắc dấu ngoặc và tính hợp lí',
     h:`<ul><li>Trước ngoặc là dấu “+”: bỏ ngoặc, giữ nguyên dấu.</li><li>Trước ngoặc là dấu “−”: bỏ ngoặc, <b>đổi dấu tất cả</b> các số hạng bên trong.</li></ul>
        <p>Các tính chất hay dùng: đổi chỗ, nhóm các số hạng dễ cộng; đặt nhân tử chung $a*b + a*c = a*(b + c)$.</p>
        <p>Ví dụ $[2|7]*[5|9] + [2|7]*[4|9] = [2|7]*([5|9] + [4|9]) = [2|7]$.</p>`,
     saiHay:'Bỏ ngoặc có dấu trừ đằng trước mà chỉ đổi dấu số đầu tiên: $1 - ([1|2] - [1|3])$ phải là $1 - [1|2] + [1|3]$.',
     hoi:{q:'$[3|4] - ([3|4] - 0,2)$ bằng',o:['$-0,2$','1,3','0,2','1,5'],d:2,g:'Bỏ ngoặc: $[3|4] - [3|4] + 0,2 = 0,2$.'}},
  ],
  nhoNhanh:[['Cộng, trừ','Quy đồng, giữ mẫu, tính tử'],['Chia','Nhân với phân số đảo ngược của số chia'],['Dấu','Cùng dấu ra dương, khác dấu ra âm'],['Ngoặc có dấu trừ','Đổi dấu mọi số hạng bên trong']],
  dang:[
    {t:'Thực hiện phép tính',ids:['m7-1-add','m7m-2-div','m7m-2-sum','m7-1-muldiv','t7l-2-calc','ds7-q','ds7m-2-ops'],
     nhan:'Cho hai, ba phân số với các phép cộng, trừ, nhân, chia.',
     cach:['Viết hỗn số, số thập phân thành phân số.','Nhân, chia trước; cộng, trừ sau.','Rút gọn kết quả. Đề yêu cầu số thập phân thì chia tử cho mẫu.'],
     vd:{de:'Tính $A = [3|5] - [9|10] : (-[3|4])$.',giai:['Chia trước: $[9|10] : (-[3|4]) = [9|10]*(-[4|3]) = -[6|5]$.','$A = [3|5] - (-[6|5]) = [3|5] + [6|5]$.','$A = [9|5] = 1,8$.']},
     sai:'Trừ đi một số âm mà vẫn giữ dấu trừ.'},
    {t:'Bài toán thực tế',ids:['t7-1-shop','t7x-2-bag','t7h-1-temp'],
     nhan:'Mua bán có phân số và phần trăm, nhiệt độ âm, giới hạn khối lượng.',
     cach:['Gạch chân câu “của số tiền ban đầu” hay “của số còn lại”, hai câu khác nhau.','Tìm một phần của một số thì nhân.','Chênh lệch nhiệt độ: lấy số lớn trừ số nhỏ, nhớ trừ số âm thành cộng.'],
     vd:{de:'Có 60 nghìn đồng, mua vở hết $[1|3]$ số tiền, sau đó mua bút hết 25% số tiền còn lại. Còn bao nhiêu?',giai:['Mua vở: $60*[1|3] = 20$ (nghìn đồng), còn 40.','Mua bút: $40*25% = 10$ (nghìn đồng).','Còn lại $40 - 10 = 30$ (nghìn đồng).']},
     sai:'Tính 25% của 60 thay vì 25% của số còn lại.'},
    {t:'Tìm số nguyên để phân số nhận giá trị nguyên',ids:['t7n4-1-int'],
     nhan:'Hỏi có bao nhiêu số nguyên $n$ để một phân số chứa $n$ là số nguyên.',
     cach:['Tách tử thành bội của mẫu cộng một số.','Phân số nguyên khi mẫu là <b>ước</b> của số còn lại.','Đếm cả ước dương và ước âm.'],
     vd:{de:'Có bao nhiêu số nguyên $n$ để $[2n + 7|n + 1]$ là số nguyên?',giai:['$[2n + 7|n + 1] = [2(n + 1) + 5|n + 1] = 2 + [5|n + 1]$.','$n + 1$ là ước của 5: $n + 1$ ∈ {1; 5; −1; −5}.','$n$ ∈ {0; 4; −2; −6}, có 4 số.']},
     sai:'Chỉ lấy ước dương, bỏ mất một nửa số nghiệm.'},
  ],
  giai:{
    'm7-1-add':['Viết hai phân số cùng mẫu dương rồi cộng (trừ) tử.','*'],'m7m-2-div':['*'],'m7m-2-sum':['Tính lần lượt từ trái sang phải.','*'],'m7-1-muldiv':['*'],'t7l-2-calc':['Nhân trước, trừ sau.','*'],
    't7-1-shop':['*'],'t7x-2-bag':['*'],'t7h-1-temp':['*'],'t7n4-1-int':['*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
});
