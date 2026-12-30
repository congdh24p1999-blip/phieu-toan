/* Bài học: Toán 7, Bài 11. Định lí và chứng minh định lí. Viết lại theo SGK Kết nối tri thức, tập 1 */
const {bai}=require('./ki-hieu.js'),{phang,dg,bang}=require('./hinh.js');
const H=phang('Hai góc kề bù xOy, yOz với hai tia phân giác Om, On',{x:[2.4,0],z:[-2.4,0],O:[0,0],y:dg(64,2.2),m:dg(32,2.2),n:dg(122,2.2)},{noi:['xz','Oy'],dam:['Om','On'],lech:{O:[0,14]},w:250});
module.exports=bai({
  mon:'toan',lop:7,bai:11,ch:3,
  moTa:'Định lí là gì, giả thiết và kết luận, thế nào là chứng minh, phản ví dụ; cách trình bày một bài chứng minh và câu tự luyện.',
  mucTieu:['Chỉ ra được giả thiết, kết luận của một định lí.','Hiểu chứng minh là gì và biết cách trình bày.','Biết dùng một ví dụ để bác bỏ khẳng định sai.'],
  lyThuyet:[
    {t:'Định lí, giả thiết và kết luận',
     h:`<p><b>Định lí</b> là một khẳng định được suy ra từ những khẳng định đúng đã biết. Định lí thường được phát biểu dưới dạng <b>“Nếu … thì …”</b>.</p>
        <ul><li>Phần giữa từ “nếu” và từ “thì” là <b>giả thiết</b> (GT): điều đã cho.</li><li>Phần sau từ “thì” là <b>kết luận</b> (KL): điều phải suy ra.</li></ul>
        <p>“Hai góc đối đỉnh thì bằng nhau” viết đầy đủ là “<b>Nếu</b> hai góc đối đỉnh <b>thì</b> hai góc đó bằng nhau”.</p>`,
     saiHay:'Đảo giả thiết và kết luận. “Hai góc bằng nhau thì đối đỉnh” là một khẳng định khác, và nó sai.',
     hoi:{q:'Định lí “Hai góc kề bù thì có tổng bằng 180°” có giả thiết là',o:['Hai góc có tổng bằng 180°','Hai góc bằng nhau','Hai góc kề bù','Hai góc kề nhau'],d:2,g:'Phần trước từ “thì” là giả thiết.'}},
    {t:'Chứng minh định lí',
     h:`<p><b>Chứng minh</b> một định lí là dùng <b>lập luận</b> để từ giả thiết và những khẳng định đúng đã biết suy ra kết luận.</p>
        <p>Đo đạc trên hình không phải là chứng minh: đo chỉ cho kết quả gần đúng, trên một hình cụ thể.</p>
        <p>Trình bày:</p><ol><li>Vẽ hình, ghi GT và KL bằng kí hiệu.</li><li>Viết từng bước suy luận, mỗi bước kèm lí do trong ngoặc.</li><li>Kết thúc bằng đúng điều ở KL.</li></ol>`,
     saiHay:'Dùng luôn điều phải chứng minh ở giữa bài làm.',
     hoi:{q:'Chứng minh một định lí là',o:['đo trên hình rồi kết luận','vẽ thật nhiều hình để kiểm tra','lập luận từ giả thiết suy ra kết luận','cho một ví dụ đúng'],d:2,g:'Chỉ có lập luận mới bảo đảm đúng cho mọi trường hợp.'}},
    {t:'Một bài chứng minh mẫu',
     h:`<p><b>Định lí.</b> Hai tia phân giác của hai góc kề bù thì vuông góc với nhau.</p>${H}
        ${bang(['GT','$∠xOy$, $∠yOz$ kề bù; $Om$, $On$ là tia phân giác của $∠xOy$, $∠yOz$'],[['KL','$Om ⊥ On$']])}
        <p><b>Chứng minh.</b></p><ol><li>$∠xOy + ∠yOz = 180°$ (hai góc kề bù).</li><li>$∠mOy = [1|2]∠xOy$ và $∠yOn = [1|2]∠yOz$ (tính chất tia phân giác).</li><li>$∠mOn = ∠mOy + ∠yOn = [1|2](∠xOy + ∠yOz) = [1|2]*180° = 90°$.</li></ol><p>Vậy $Om ⊥ On$.</p>`,
     hoi:{q:'Ở bước 1, lí do để viết tổng bằng 180° là',o:['tính chất tia phân giác','hai góc đối đỉnh','hai góc kề bù','đo trên hình'],d:2,g:'Giả thiết cho hai góc kề bù, tính chất của chúng là tổng bằng 180°.'}},
    {t:'Bác bỏ một khẳng định sai',
     h:`<p>Muốn chứng tỏ khẳng định “Nếu A thì B” là <b>sai</b>, chỉ cần đưa ra <b>một ví dụ</b> trong đó A đúng mà B sai. Ví dụ đó gọi là phản ví dụ.</p>
        <p>“Hai góc bằng nhau thì đối đỉnh” sai, vì hai góc do tia phân giác tạo ra bằng nhau mà không đối đỉnh.</p>`,
     hoi:{q:'Chọn ví dụ cho thấy “Nếu $a > b$ thì $a^2 > b^2$” là sai.',o:['$a = 3$, $b = 2$','$a = 1$, $b = -2$','$a = 2$, $b = -1$','$a = -3$, $b = 1$'],d:1,g:'$1 > -2$ nhưng $1^2 = 1$ nhỏ hơn $(-2)^2 = 4$.'}},
  ],
  nhoNhanh:[['Giả thiết','Sau “nếu”, điều đã cho'],['Kết luận','Sau “thì”, điều phải suy ra'],['Chứng minh','Lập luận, không phải đo'],['Bác bỏ','Một phản ví dụ là đủ']],
  dang:[
    {t:'Giả thiết, kết luận, dạng “Nếu … thì …”',ids:['m7x-11-gtkl','m7x-11-ifthen','m7h-11-part','ds7x-11-thm'],
     nhan:'Cho một định lí, hỏi phần nào là giả thiết, kết luận hoặc cách viết lại.',
     cach:['Viết lại câu dưới dạng “Nếu … thì …”.','Trước “thì” là giả thiết, sau “thì” là kết luận.','Đọc lại xem ý nghĩa có bị đảo không.'],
     vd:{de:'Viết giả thiết, kết luận của định lí: “Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng còn lại”.',giai:['GT: $a ∥ b$, $c ⊥ a$.','KL: $c ⊥ b$.']},
     sai:'Ghi cả câu vào kết luận.'},
    {t:'Khẳng định đúng, khẳng định sai',ids:['m7-3-theory','m7h-11-true','m7h-11-counter'],
     nhan:'Hỏi phát biểu nào là định lí, hoặc tìm ví dụ chứng tỏ một khẳng định sai.',
     cach:['Nhớ lại tính chất đã học ở Bài 8, 9, 10.','Nghi ngờ câu nào thì thử vẽ một hình hoặc thay một cặp số làm nó sai.','Phản ví dụ phải thoả mãn giả thiết mà không thoả mãn kết luận.'],
     vd:{de:'Khẳng định “Hai góc có tổng 180° thì kề bù” đúng hay sai?',giai:['Lấy hai góc trong cùng phía của hai đường thẳng song song: tổng bằng 180°.','Hai góc đó khác đỉnh nên không kề nhau.','Khẳng định sai.']},
     sai:'Lấy ví dụ làm cả giả thiết lẫn kết luận đều sai.'},
    {t:'Suy luận để tính góc, chứng minh vuông góc',ids:['t7x-11-adj','t7h-11-kb','t7r-11-vert','ds7h-11-proof'],
     nhan:'Hai góc kề bù hoặc hai đường thẳng cắt nhau, cho hiệu hoặc tỉ số hai góc. Bài thi thường hỏi thêm câu chứng minh; máy chỉ chấm phần tính.',
     cach:['Viết tổng hai góc kề bù bằng 180°.','Kết hợp với hiệu hoặc tỉ số để tìm từng góc.','Góc đối đỉnh thì lấy bằng.'],
     vd:{de:'$∠xOy$ và $∠yOz$ kề bù, $∠xOy = 3∠yOz$. Tính hai góc.',giai:['$∠xOy + ∠yOz = 180°$ nên $4∠yOz = 180°$.','$∠yOz = 45°$ và $∠xOy = 135°$.']},
     sai:'Chia 180° cho 3 thay vì cho 4.'},
  ],
  giai:{'m7x-11-gtkl':['*'],'m7x-11-ifthen':['*','=>'],'m7h-11-part':['*','=>'],'m7h-11-true':['*','=>'],'m7h-11-counter':['Cần ví dụ có giả thiết đúng mà kết luận sai.','*'],'t7x-11-adj':['*'],'t7h-11-kb':['*'],'t7r-11-vert':['*']},
  tuLuyen:{so:8,nlc:4,ds:1,tln:3},
});
