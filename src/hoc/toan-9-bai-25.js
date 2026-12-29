/* Bài học: Toán 9, Bài 25. Phép thử ngẫu nhiên và không gian mẫu. Viết lại theo SGK Kết nối tri thức, tập 2 */
const {i,a,b}=require('./ki-hieu.js'),{bang}=require('./hinh.js');
const O='Ω',nO=`${i('n')}(${O})`,cap=(p,q)=>`(${p}; ${q})`;
module.exports={
  mon:'toan',lop:9,bai:25,ch:8,
  moTa:'Nhận ra phép thử ngẫu nhiên, mô tả và đếm số phần tử của không gian mẫu bằng cách liệt kê hoặc lập bảng.',
  mucTieu:['Nhận ra phép thử ngẫu nhiên.','Mô tả được không gian mẫu bằng cách liệt kê hoặc lập bảng.','Đếm đúng khi rút có trả lại, không trả lại và khi lấy cùng lúc.'],
  lyThuyet:[
    {t:'Phép thử ngẫu nhiên',
     h:`<p>Gieo một con xúc xắc thì không đoán trước được số chấm, nhưng biết chắc nó là một trong các số 1, 2, 3, 4, 5, 6. Đó là <b>phép thử ngẫu nhiên</b> (gọi tắt là phép thử).</p>
        <ul><li>Kết quả không đoán trước được.</li><li>Biết trước tất cả các kết quả có thể xảy ra.</li></ul>`,
     hoi:{q:'Việc nào sau đây là phép thử ngẫu nhiên?',o:['Đo chiều dài bàn học','Rút một lá thăm từ hộp có 10 lá đánh số','Tính 15 + 27','Đếm số ngày của tháng 3'],d:1,g:'Rút thăm thì không biết trước ra số nào nhưng biết đó là một số từ 1 đến 10.'}},
    {t:'Không gian mẫu',
     h:`<p><b>Không gian mẫu</b> là tập hợp tất cả các kết quả có thể xảy ra của phép thử, kí hiệu ${O}. Số phần tử của nó viết là ${nO}.</p>
        <p>Gieo một xúc xắc: ${O} = {1; 2; 3; 4; 5; 6}, ${nO} = 6.</p>
        <p>Gieo một đồng xu hai lần, S là sấp, N là ngửa: ${O} = {SS; SN; NS; NN}, ${nO} = 4.</p>`,
     saiHay:'Coi SN và NS là một. SN là lần đầu sấp, lần sau ngửa; NS thì ngược lại. Đây là hai kết quả khác nhau.',
     hoi:{q:'Gieo một đồng xu ba lần thì không gian mẫu có bao nhiêu phần tử?',o:['6','8','9','3'],d:1,g:'SSS, SSN, SNS, SNN, NSS, NSN, NNS, NNN: 8 kết quả.'}},
    {t:'Lập bảng khi phép thử có hai bước',
     h:`<p>Phép thử gồm hai việc (gieo hai con xúc xắc, rút từ hai túi…) thì kẻ bảng: mỗi dòng là một kết quả của việc thứ nhất, mỗi cột là một kết quả của việc thứ hai. Mỗi ô là một phần tử của ${O}.</p>
        <p>Gieo một đồng xu và rút một thẻ trong ba thẻ 1, 2, 3:</p>${bang(['','1','2','3'],[['S',...[1,2,3].map(v=>cap('S',v))],['N',...[1,2,3].map(v=>cap('N',v))]])}
        <p>Bảng có 2 dòng, 3 cột nên ${nO} = 2 · 3 = 6.</p>`,
     hoi:{q:'Gieo hai con xúc xắc khác màu cùng lúc thì không gian mẫu có',o:['12 phần tử','36 phần tử','21 phần tử','6 phần tử'],d:1,g:'Bảng có 6 dòng, 6 cột nên có 36 ô.'}},
    {t:'Không trả lại thì phải xoá ô',
     h:`<p>Hộp có bốn thẻ 1, 2, 3, 4. Rút lần lượt hai thẻ, <b>không trả lại</b> thẻ đầu vào hộp. Hai thẻ không thể trùng số nên bỏ các ô trên đường chéo:</p>${bang(['',1,2,3,4],[1,2,3,4].map(p=>[p,...[1,2,3,4].map(q=>p===q?'×':cap(p,q))]))}
        <p>${nO} = 16 − 4 = 12. Nếu <b>trả lại</b> thẻ đầu thì giữ đủ 16 ô.</p>
        <p>Nếu lấy hai thẻ <b>cùng lúc</b> thì không phân biệt thẻ trước, thẻ sau: ${cap(1,2)} và ${cap(2,1)} là một. Khi đó chỉ còn 12 : 2 = 6 kết quả.</p>`,
     saiHay:'Đọc lướt nên bỏ qua các chữ “trả lại”, “không trả lại”, “cùng lúc”. Ba cách rút cho ba không gian mẫu khác nhau.',
     hoi:{q:'Hộp có 5 quả bóng đánh số. Lấy lần lượt 2 quả, không trả lại. Số phần tử của không gian mẫu là',o:['25','20','10','9'],d:1,g:'Bảng 5 dòng, 5 cột có 25 ô, bỏ 5 ô trùng số còn 20.'}},
  ],
  nhoNhanh:[['Không gian mẫu',`Tập hợp mọi kết quả có thể, kí hiệu ${O}`],['Hai việc, có trả lại','Số dòng nhân số cột'],['Không trả lại','Bỏ các ô trùng nhau'],['Lấy hai vật cùng lúc','Không kể thứ tự, chia đôi'],['Xếp ba bạn vào ba chỗ','6 cách']],
  dang:[
    {t:'Nhận ra phép thử, liệt kê không gian mẫu',ids:['m9l-25-what','k9-25-list','m9l-25-coin2','ds9l-25-omega'],
     nhan:'Đề hỏi việc nào là phép thử ngẫu nhiên, hoặc hỏi tập hợp nào là không gian mẫu.',
     cach:['Xem kết quả có đoán trước được không, có biết hết các khả năng không.','Quy ước kí hiệu cho từng kết quả, chẳng hạn S và N.','Liệt kê theo thứ tự: giữ nguyên lần thứ nhất, thay đổi lần thứ hai.'],
     vd:{de:'Gieo một đồng xu rồi gieo một con xúc xắc. Mô tả không gian mẫu.',
       giai:['Kí hiệu S là mặt sấp, N là mặt ngửa. Mỗi kết quả là một cặp (mặt đồng xu; số chấm).',`Đồng xu sấp: ${[1,2,3,4,5,6].map(v=>cap('S',v)).join(', ')}.`,`Đồng xu ngửa: ${[1,2,3,4,5,6].map(v=>cap('N',v)).join(', ')}.`,`Không gian mẫu gồm 12 kết quả trên: ${nO} = 12.`]},
     sai:'Liệt kê không theo thứ tự nên bỏ sót hoặc lặp lại.'},
    {t:'Đếm bằng bảng: hai việc, hoặc rút có trả lại',ids:['m9l-25-coindie','m9l-25-spin','k9-25-omega','t9-25-omega','t9l-25-dice2','t9l-25-ret','t9l-25-two'],
     nhan:'Phép thử gồm hai việc, kết quả việc này không ảnh hưởng số lựa chọn của việc kia.',
     cach:['Tách phép thử thành hai việc.','Đếm số kết quả của từng việc: đó là số dòng và số cột của bảng.','Số phần tử của không gian mẫu bằng số dòng nhân số cột.'],
     vd:{de:'Túi I có 3 viên bi khác màu: đỏ, xanh, vàng. Túi II có 4 thẻ ghi số 1, 2, 3, 4. Lấy ngẫu nhiên từ mỗi túi một vật. Không gian mẫu có bao nhiêu phần tử?',hinh:bang(['',1,2,3,4],['Đ','X','V'].map(p=>[p,...[1,2,3,4].map(q=>cap(p,q))])),
       giai:['Việc thứ nhất: lấy bi, có 3 kết quả, ứng với 3 dòng.','Việc thứ hai: lấy thẻ, có 4 kết quả, ứng với 4 cột.',`${nO} = 3 · 4 = 12.`]},
     sai:'Cộng thay vì nhân: 3 + 4 = 7.'},
    {t:'Không trả lại, lấy cùng lúc, xếp chỗ',ids:['m9l-25-pair','t9l-25-noret','t9l-25-pair','t9l-25-row','ds9l-25-ball'],
     nhan:'Có các chữ “không trả lại”, “cùng lúc”, “chọn hai bạn”, hoặc xếp người vào chỗ.',
     cach:['Đánh số hoặc đặt tên cho từng vật để phân biệt.','Rút lần lượt, không trả lại: kẻ bảng rồi bỏ các ô trùng.','Lấy cùng lúc, chọn hai bạn: không kể thứ tự nên chia đôi số ô còn lại.','Xếp chỗ: cố định bạn ngồi đầu, đổi chỗ các bạn còn lại.'],
     vd:{de:'Nhóm có 4 bạn An, Bình, Chi, Dũng. Chọn ngẫu nhiên hai bạn đi trực nhật. Mô tả không gian mẫu.',
       giai:['Viết tắt A, B, C, D. Chọn hai bạn thì không kể thứ tự: AB và BA là một.','Có bạn A: AB, AC, AD. Không có A, có B: BC, BD. Còn lại: CD.',`${O} = {AB; AC; AD; BC; BD; CD}, ${nO} = 6. Kiểm tra lại: 4 · 3 : 2 = 6.`]},
     sai:'Chọn hai bạn cùng làm một việc mà vẫn tính AB và BA là hai kết quả.'},
  ],
  giai:{
    'm9l-25-what':['*','Các việc đo, đếm, tính toán chỉ có sẵn một kết quả nên không phải phép thử ngẫu nhiên.'],
    'k9-25-list':[['đồng thời',['Lấy cùng lúc nên không có viên trước, viên sau.','*']],['',['Gieo lần lượt nên phải phân biệt lần một và lần hai: SN khác NS.','*']]],
    'm9l-25-coin2':['Gieo lần lượt nên phải phân biệt lần một và lần hai: SN khác NS.','*'],
    'm9l-25-coindie':['Kẻ bảng 2 dòng (S, N) và 6 cột (số chấm). Mỗi ô là một kết quả.','*'],
    'm9l-25-spin':['Mỗi lần quay là một việc. Kẻ bảng, dòng là kết quả lần một, cột là kết quả lần hai. Hai lần có thể ra cùng một số nên không bỏ ô nào.','*'],
    't9l-25-dice2':[['đồng xu',['Mỗi lần gieo có 2 kết quả, gieo ba lần: 2 · 2 · 2 = 8.','Liệt kê: SSS, SSN, SNS, SNN, NSS, NSN, NNS, NNN. Có 8 phần tử.']],['',['Kẻ bảng 6 dòng (lần một), 6 cột (lần hai). Mỗi ô là một kết quả.','*']]],
    't9l-25-ret':['Có trả lại nên lần thứ hai vẫn đủ các quả bóng, hai lần có thể trùng số. Kẻ bảng và giữ tất cả các ô.','*'],
    't9l-25-two':['Kẻ bảng: dòng là thẻ của túi thứ nhất, cột là thẻ của túi thứ hai.','*'],
    'm9l-25-pair':['Chọn hai bạn thì không kể thứ tự. Nếu kẻ bảng, bỏ các ô trùng rồi chia đôi.','*'],
    't9l-25-pair':['Chọn hai bạn thì không kể thứ tự. Nếu kẻ bảng, bỏ các ô trùng rồi chia đôi.','*'],
    't9l-25-noret':['Không trả lại nên hai thẻ không trùng số. Trong bảng, bỏ các ô trên đường chéo.','*'],
    't9l-25-row':['Cố định người ở vị trí đầu rồi đổi chỗ hai người còn lại, lần lượt với từng người.','*'],
  },
  tuLuyen:{so:8,nlc:3,ds:1,tln:4},
};
