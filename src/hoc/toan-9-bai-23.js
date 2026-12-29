/* Bài học: Toán 9, Bài 23. Bảng tần số tương đối và biểu đồ tần số tương đối. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,a,m,f,am}=require('./ki-hieu.js'),{bang,cot,quat,hai}=require('./hinh.js');
const n=i('n'),ff=i('f');
module.exports={
  mon:'toan',lop:9,bai:23,ch:7,
  moTa:'Tính tần số tương đối, tìm số liệu còn thiếu, đọc và vẽ biểu đồ hình quạt tròn, ước lượng xác suất.',
  mucTieu:['Tính được tần số tương đối và lập bảng tần số tương đối.','Đổi qua lại giữa phần trăm, số lượng và góc của hình quạt.','Dùng tần số tương đối để ước lượng xác suất.'],
  lyThuyet:[
    {t:'Tần số tương đối',
     h:`<p>Giá trị có tần số ${m} trong mẫu dữ liệu cỡ ${n} thì có <b>tần số tương đối</b></p><p style="text-align:center;font-size:1.1em">${ff} = ${f(m,n)} · 100%.</p>
        <p>Ví dụ lớp 9A có 40 bạn, 14 bạn đi xe đạp. Tần số tương đối của “đi xe đạp” là ${f(14,40)} · 100% = 35%.</p>
        <p>Dùng phần trăm thì so sánh được hai nhóm có số người khác nhau.</p>`,
     hoi:{q:'Lớp 9B có 32 bạn, 8 bạn đi bộ. Tần số tương đối của “đi bộ” là',o:['8%','25%','4%','40%'],d:1,g:`${f(8,32)} · 100% = 25%.`}},
    {t:'Bảng tần số tương đối',
     h:`<p>Khảo sát 40 bạn lớp 9A về phương tiện đến trường:</p>${bang(['Phương tiện','Đi bộ','Xe đạp','Xe buýt','Xe máy'],[['Tần số',8,14,6,12],['Tần số tương đối','20%','35%','15%','30%']])}
        <p>Tổng các tần số tương đối bằng 100%. Nếu có làm tròn thì tổng có thể lệch một chút.</p>`,
     saiHay:'Chia cho tổng các giá trị thay vì chia cho cỡ mẫu. Mẫu số luôn là số tất cả số liệu.',
     hoi:{q:`Bảng tần số tương đối có bốn giá trị: 10%, 45%, ${a}%, 25%. Khi đó ${a} bằng`,o:['80','20','25','15'],d:1,g:`${a} = 100 ${am} (10 + 45 + 25) = 20.`}},
    {t:'Biểu đồ tần số tương đối',
     h:`<p>Có thể vẽ biểu đồ cột hoặc biểu đồ hình quạt tròn. Cả hình tròn 360° ứng với 100%, nên giá trị có tần số tương đối ${ff} ứng với hình quạt có góc <b>360° · ${ff}</b>.</p>${quat('Biểu đồ hình quạt về phương tiện đến trường',[['Đi bộ',20],['Xe đạp',35],['Xe buýt',15],['Xe máy',30]])}
        <p>Hình quạt “Đi bộ” có góc 360° · 20% = 72°.</p>`,
     saiHay:'Nếu mỗi người được chọn nhiều phương án thì tổng vượt quá 100%, không vẽ được biểu đồ hình quạt.',
     hoi:{q:'Hình quạt ứng với tần số tương đối 15% có góc bằng',o:['15°','54°','27°','150°'],d:1,g:'360° · 15% = 54°.'}},
    {t:'Ước lượng xác suất',
     h:`<p>Khi lặp lại phép thử nhiều lần, tần số tương đối của một kết quả gần với xác suất của kết quả đó. Vì thế người ta lấy tần số tương đối để <b>ước lượng</b> xác suất.</p>
        <p>Ví dụ: trong 50 ngày theo dõi có 18 ngày mưa. Xác suất một ngày có mưa được ước lượng là ${f(18,50)} = 0,36.</p>`,
     hoi:{q:'Ném một chiếc đinh ghim 200 lần, có 130 lần mũi hướng lên. Ước lượng xác suất mũi hướng lên là',o:['0,5','1,3','0,65','0,35'],d:2,g:`${f(130,200)} = 0,65.`}},
  ],
  nhoNhanh:[['Tần số tương đối',`${ff} = ${f(m,n)} · 100%`],['Tổng các tần số tương đối','100%'],['Từ phần trăm ra số lượng','Cỡ mẫu nhân với phần trăm'],['Góc của hình quạt',`360° · ${ff}`],['Ước lượng xác suất','Bằng tần số tương đối']],
  dang:[
    {t:'Tính tần số tương đối',ids:['k9-23-rel','t9-23-rel','t9p-23-shirt','ds9-23-rel','t9p-23-labor','k9p-23-spin','k9p-23-rain'],
     nhan:'Đề cho số lượng và hỏi tỉ lệ phần trăm, hoặc hỏi ước lượng xác suất.',
     cach:['Tìm cỡ mẫu: đề cho sẵn, hoặc cộng tất cả các tần số.','Tìm tần số của giá trị được hỏi. Câu hỏi gộp nhiều giá trị thì cộng tần số trước.','Chia tần số cho cỡ mẫu. Cần phần trăm thì nhân với 100%, cần xác suất thì để phân số hoặc số thập phân.'],
     vd:{de:'Bảng cho biết thời tiết trong 60 ngày. Tính tần số tương đối của “Mưa to” và ước lượng xác suất một ngày có mưa.',hinh:bang(['Thời tiết','Không mưa','Mưa nhỏ','Mưa to'],[['Số ngày',33,18,9]]),
       giai:['Cỡ mẫu là 60 ngày.',`Tần số tương đối của “Mưa to”: ${f(9,60)} · 100% = 15%.`,'Ngày có mưa gồm mưa nhỏ và mưa to: 18 + 9 = 27 ngày.',`Xác suất một ngày có mưa được ước lượng là ${f(27,60)} = 0,45.`]},
     sai:'Câu hỏi “có mưa” mà chỉ tính một loại mưa.'},
    {t:'Tìm số liệu còn thiếu, đổi phần trăm ra số lượng',ids:['k9-23-sum','t9-23-miss','t9p-23-vote'],
     nhan:'Bảng ghi phần trăm, có một ô để chữ, hoặc hỏi số bạn ứng với một phần trăm.',
     cach:[`Ô còn thiếu: lấy 100 ${am} tổng các phần trăm đã biết.`,'Số lượng: lấy cỡ mẫu nhân với phần trăm.','Thử lại: số người phải là số nguyên.'],
     vd:{de:`Khảo sát 80 học sinh về môn thể thao yêu thích. Có bao nhiêu bạn chọn bơi?`,hinh:bang(['Môn','Bóng đá','Cầu lông','Bơi','Cờ vua'],[['Tần số tương đối','40%','22,5%',`${a}%`,'12,5%']]),
       giai:[`${a} = 100 ${am} (40 + 22,5 + 12,5) = 25.`,'Số bạn chọn bơi: 80 · 25% = 20 (bạn).']},
     sai:`Dừng ở ${a} = 25 rồi trả lời 25 bạn. Đề hỏi số bạn nên còn phải nhân với cỡ mẫu.`},
    {t:'Đọc biểu đồ hình quạt, biểu đồ cột',ids:['k9-23-pie','t9-23-pie','k9n5-23-pie','ds9p-23-pie','ds9-v-bar'],
     nhan:'Đề cho biểu đồ hình quạt hoặc cột, hỏi số lượng, tỉ lệ hoặc góc của hình quạt.',
     cach:['Đọc phần trăm của phần cần tìm trên biểu đồ.','Số lượng = cỡ mẫu · phần trăm. Góc = 360° · phần trăm.','Biết góc thì làm ngược: phần trăm = góc : 360° · 100%.'],
     vd:{de:'Có 240 học sinh được hỏi về loại sách yêu thích, trong đó 60 bạn chọn truyện tranh. Tính góc của hình quạt “Truyện tranh”.',
       giai:[`Tần số tương đối: ${f(60,240)} · 100% = 25%.`,'Góc của hình quạt: 360° · 25% = 90°.']},
     sai:'Lấy luôn số phần trăm làm số độ: 25% ứng với 90°, không phải 25°.'},
  ],
  giai:{
    'k9-23-rel':['Lấy tần số của giá trị đó chia cho cỡ mẫu rồi nhân với 100%.','*'],
    't9-23-rel':['Lấy tần số của giá trị đó chia cho cỡ mẫu rồi nhân với 100%.','*'],
    't9p-23-shirt':['Tần số tương đối bằng số bạn mặc cỡ áo đó chia cho số học sinh cả lớp, nhân với 100%.','*'],
    't9p-23-labor':['Cỡ mẫu là tổng số lao động. Người không làm nông nghiệp gồm hai lĩnh vực còn lại nên cộng hai số đó trước.','*'],
    'k9p-23-spin':['Lặp lại nhiều lần thì tần số tương đối dùng để ước lượng xác suất: số lần ra màu đó chia cho tổng số lần quay.','*'],
    'k9p-23-rain':['Ngày có mưa gồm cả mưa nhỏ và mưa to nên cộng hai tần số trước, rồi chia cho tổng số ngày.','*'],
    'k9-23-sum':['Các tần số tương đối cộng lại phải đủ 100%.','*'],
    't9-23-miss':['Tìm phần trăm còn thiếu trước, sau đó đổi ra số lượng bằng cách nhân với cỡ mẫu.','*'],
    't9p-23-vote':['Đổi phần trăm ra số lượng: lấy cỡ mẫu nhân với phần trăm.','*'],
    'k9-23-pie':['Đọc phần trăm của hình quạt cần tìm rồi nhân với cỡ mẫu.','*'],
    't9-23-pie':['Đọc phần trăm của hình quạt cần tìm rồi nhân với cỡ mẫu.','*'],
    'k9n5-23-pie':['Cả hình tròn 360° ứng với 100%, nên góc bằng 360° nhân với tần số tương đối.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
