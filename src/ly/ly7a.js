/* ================================================================
   Vật lí 7 (phần Vật lí của Khoa học tự nhiên 7): Bài 1, Chương III Tốc độ (Bài 8 – 11)
   Đối chiếu SGK Khoa học tự nhiên 7 (Kết nối tri thức, bản đọc trên taphuan.nxbgd.vn, 12/2026).
   Số liệu tốc độ tối đa, khoảng cách an toàn ở Bài 11 lấy theo Hình 11.1, Hình 11.2, Bảng 11.1 của SGK và luôn được cho sẵn trong đề.
   Mỗi file lớp 7 nằm trong một khối { } nên hằng số không trùng với lớp khác.
   ================================================================ */
LY_G=7;
{
const v_=I('v'),s_=I('s'),t_=I('t');
const gio=(h,m)=>`${h} giờ${m?` ${m} phút`:''}`;
/* ---------------- Bài 1. Phương pháp và kĩ năng học tập môn Khoa học tự nhiên ---------------- */
const KN=[
  ['Kĩ năng quan sát là dùng một hoặc nhiều giác quan để thu nhận thông tin về sự vật, hiện tượng.','Kĩ năng quan sát chỉ dùng mắt, không dùng các giác quan khác.','Có thể quan sát bằng một hoặc nhiều giác quan: nhìn, nghe, sờ…'],
  ['Xếp các sự vật có đặc điểm giống nhau vào cùng một nhóm là kĩ năng phân loại.','Xếp các sự vật có đặc điểm giống nhau vào cùng một nhóm là kĩ năng dự báo.','Dự báo là đề xuất điều gì sẽ xảy ra.'],
  ['Kĩ năng liên kết giúp xác định mối quan hệ mới giữa các sự vật, hiện tượng dựa vào những điều đã biết.','Kĩ năng liên kết là dùng dụng cụ để xác định độ lớn của một đại lượng.','Dùng dụng cụ xác định độ lớn của một đại lượng là kĩ năng đo.'],
  ['Kĩ năng dự báo là đề xuất điều gì sẽ xảy ra dựa trên quan sát, hiểu biết và suy luận.','Kĩ năng dự báo là đoán điều sẽ xảy ra mà không cần căn cứ nào.','Dự báo phải dựa trên quan sát, kiến thức và suy luận.'],
  ['Trước khi đo cần ước lượng giá trị cần đo để chọn dụng cụ phù hợp.','Khi đo không cần ước lượng vì dụng cụ nào cũng cho kết quả như nhau.','Mỗi dụng cụ có giới hạn đo và độ chia nhỏ nhất riêng.'],
  ['Các kĩ năng quan sát, phân loại, liên kết, đo, dự báo là kĩ năng tiến trình.','Kĩ năng tiến trình chỉ gồm kĩ năng đo.','Kĩ năng tiến trình cơ bản gồm quan sát, phân loại, liên kết, đo và dự báo.']];
const DCH=[
  ['Cổng quang điện có vai trò như công tắc điều khiển đóng, mở đồng hồ đo thời gian hiện số.','Cổng quang điện dùng để đo khối lượng của vật.','Cổng quang điện điều khiển đồng hồ đo thời gian hiện số.'],
  ['Cổng quang điện có một bộ phận phát tia hồng ngoại và một bộ phận thu tia hồng ngoại.','Cổng quang điện chỉ có bộ phận phát ra âm thanh.','Vật đi qua chắn tia hồng ngoại nên cổng quang gửi tín hiệu tới đồng hồ.'],
  ['Ở chế độ A ↔ B, đồng hồ đo thời gian vật đi từ cổng quang A đến cổng quang B.','Ở chế độ A ↔ B, đồng hồ đo thời gian vật đi hết cả máng, kể cả ngoài hai cổng quang.','Đồng hồ mở khi vật qua cổng A và đóng khi vật qua cổng B.'],
  ['Nút RESET đưa số hiển thị của đồng hồ về 0.','Nút RESET dùng để chọn chế độ làm việc của đồng hồ.','Nút MODE dùng để chọn chế độ làm việc.'],
  ['Thang đo 99,99 s – 0,01 s có giới hạn đo 99,99 s và độ chia nhỏ nhất 0,01 s.','Thang đo 99,99 s – 0,01 s có giới hạn đo 0,01 s và độ chia nhỏ nhất 99,99 s.','Số lớn là giới hạn đo, số nhỏ là độ chia nhỏ nhất.'],
  ['Khi thời gian cần đo lớn hơn 10 s phải chọn thang đo 99,99 s – 0,01 s.','Khi thời gian cần đo lớn hơn 10 s phải chọn thang đo 9,999 s – 0,001 s.','Thang 9,999 s chỉ đo được thời gian nhỏ hơn 10 s.']];
LT(1,'kn','NB','các kĩ năng học tập môn Khoa học tự nhiên',KN);
LT(1,'dh','TH','cổng quang điện và đồng hồ đo thời gian hiện số',DCH);
const BUOC=['Đề xuất vấn đề cần tìm hiểu','Đưa ra dự đoán khoa học để giải quyết vấn đề','Lập kế hoạch kiểm tra dự đoán','Thực hiện kế hoạch kiểm tra dự đoán','Viết báo cáo, thảo luận và trình bày báo cáo'];
HD(1,{
  b1:['NB','Bước đầu tiên của phương pháp tìm hiểu tự nhiên là','đề xuất vấn đề cần tìm hiểu.',['viết báo cáo và thảo luận.','thực hiện kế hoạch kiểm tra dự đoán.','lập kế hoạch kiểm tra dự đoán.'],'Trước hết phải quan sát và đặt câu hỏi cho vấn đề nảy sinh.'],
  lai:['TH','Khi thực hiện kế hoạch mà kết quả không phù hợp với dự đoán, người nghiên cứu cần','quay lại bước đưa ra dự đoán khoa học.',['sửa số liệu cho đúng với dự đoán.','bỏ qua kết quả và viết báo cáo ngay.','kết luận rằng dự đoán vẫn đúng.'],'Kết quả trái với dự đoán thì phải đưa ra dự đoán khác rồi kiểm tra lại.'],
  ms:['TH','Nhận định “Diện tích tiếp xúc càng lớn thì lực ma sát trượt càng lớn” được nêu ra trước khi làm thí nghiệm. Nhận định này thuộc bước nào của phương pháp tìm hiểu tự nhiên?','Đưa ra dự đoán khoa học.',['Đề xuất vấn đề cần tìm hiểu.','Thực hiện kế hoạch kiểm tra dự đoán.','Viết báo cáo.'],'Đây là câu trả lời tạm thời cho câu hỏi đã nêu, cần được kiểm tra bằng thí nghiệm.'],
  may:['TH','Nhìn thấy mây đen kéo đến, gió mạnh, Lan nói: “Trời sắp mưa”. Lan đã sử dụng kĩ năng nào?','Kĩ năng dự báo.',['Kĩ năng đo.','Kĩ năng phân loại.','Kĩ năng viết báo cáo.'],'Dựa vào quan sát và hiểu biết để nói về điều sẽ xảy ra là dự báo.'],
  xep:['NB','Xếp các con vật vào hai nhóm “có xương sống” và “không có xương sống” là sử dụng kĩ năng','phân loại.',['đo.','dự báo.','thuyết trình.'],'Xếp nhóm dựa vào đặc điểm chung là phân loại.'],
  do:['NB','Dụng cụ nào sau đây dùng để điều khiển đóng, mở đồng hồ đo thời gian hiện số?','Cổng quang điện.',['Cân điện tử.','Kính hiển vi.','Nhiệt kế.'],'Cổng quang điện được nối với đồng hồ đo thời gian hiện số.'],
  mode:['TH','Để đo thời gian viên bi đi từ cổng quang A đến cổng quang B, cần chọn chế độ làm việc của đồng hồ bằng nút','MODE.',['RESET.','công tắc điện.','THANG ĐO.'],'Nút MODE dùng để chọn chế độ làm việc, ở đây là chế độ A ↔ B.'],
  bc:['NB','Phần nào sau đây <b>không</b> thuộc mẫu báo cáo thực hành?','Tiểu sử các thành viên trong nhóm.',['Mục đích thí nghiệm.','Các bước tiến hành.','Kết quả.'],'Báo cáo gồm mục đích, chuẩn bị, các bước tiến hành, kết quả, trả lời câu hỏi.']
});
const TT=[['Dùng thước đo chiều dài chiếc bàn','Kĩ năng đo'],['Xếp các vật thành nhóm dẫn điện và nhóm không dẫn điện','Kĩ năng phân loại'],['Nhìn và ghi lại hình dạng, màu sắc của một chiếc lá','Kĩ năng quan sát'],['Dựa vào nhiệt độ nhiều năm qua để nói về nhiệt độ năm tới','Kĩ năng dự báo'],['Dùng hiểu biết về sự bay hơi, ngưng tụ của nước để giải thích vòng tuần hoàn của nước','Kĩ năng liên kết']];
NX(1,{
  ti:['TH',r=>{const L=r.shuffle(TT),x=L[0];return{q:`Hoạt động “${x[0]}” thể hiện rõ nhất kĩ năng nào?`,a:x[1]+'.',w:L.slice(1).map(y=>y[1]+'.'),s:`${x[0]}: ${x[1].toLowerCase()}.`}}],
  bk:['NB',r=>{const i=r.int(0,3);return{q:`Trong phương pháp tìm hiểu tự nhiên, bước nào được thực hiện ngay sau bước “${BUOC[i]}”?`,a:BUOC[i+1]+'.',w:BUOC.filter((_,j)=>j!==i&&j!==i+1).map(x=>x+'.'),s:`Thứ tự các bước: ${BUOC.map((x,j)=>`(${j+1}) ${x.toLowerCase()}`).join('; ')}.`}}]
});
const nho=(r,m,e)=>r.shuffle([m-e,m,m+e]);
BT(1,{
  tbm:['NB',r=>{const m=r.int(20,60)*10,e=r.pick([2,4,5]),L=nho(r,m,e);return{d:`Ba lần cân một cuốn sách bằng cân điện tử cho kết quả: ${L.map(x=>x+' g').join('; ')}.`,h:'khối lượng trung bình của cuốn sách',a:m,u:'g',w:[L.reduce((a,b)=>a+b)/2,m+2*e+10,m-2*e-10],s:`(${L.join(' + ')})/3 = ${m} g.`}}],
  tbt:['TH',r=>{const m=r.int(12,45)/10,e=r.pick([.1,.2,.3]),L=nho(r,m,e).map(x=>+x.toFixed(2));return{d:`Ba lần đo thời gian viên bi lăn hết máng nghiêng cho kết quả: ${L.map(x=>so(x)+' s').join('; ')}.`,h:'thời gian trung bình',a:m,u:'s',w:[3*m,m/3,1.5*m],s:`(${L.map(so).join(' + ')})/3 = ${so(m)} s.`}}],
  lech:['TH',r=>{const m=r.int(25,60)*10,e=r.pick([3,5,6,8]),L=nho(r,m,e);return{d:`Ba lần đo khối lượng một vật cho kết quả: ${L.map(x=>x+' g').join('; ')}. Giá trị trung bình là ${m} g.`,h:'độ chênh lệch lớn nhất giữa một lần đo và giá trị trung bình',a:e,u:'g',w:[2*e,e+2,e/2],s:`${m+e} − ${m} = ${m} − ${m-e} = ${e} g.`}}],
  ds:['NB',r=>{const a=r.int(2,8)*10,b=r.pick([20,30,40,50]);return{d:`Một xe đồ chơi đi qua cổng quang A lúc đồng hồ đo thời gian hiện số bắt đầu chạy từ 0. Khi xe qua cổng quang B, đồng hồ dừng ở số 0,${a+5}. Đồng hồ có độ chia nhỏ nhất 0,01 s.`,h:'thời gian xe đi từ A đến B',a:(a+5)/100,u:'s',w:[a+5,(a+5)/10,(a+5)/1000],s:`Đồng hồ hiện số giây nên thời gian là 0,${a+5} s.`}}]
});
DEM(1,'dem1','TH','các kĩ năng học tập môn Khoa học tự nhiên',KN);
DEM(1,'dem2','VD','cổng quang điện và đồng hồ đo thời gian hiện số',DCH);
DB(1,{
  d1:['TH',()=>({d:'Một nhóm học sinh tìm hiểu: “Độ lớn lực ma sát trượt có phụ thuộc vào diện tích tiếp xúc không?”. Nhóm kéo đều một khối gỗ trên mặt bàn, lần lượt cho tiếp xúc bằng mặt lớn và mặt nhỏ, đọc số chỉ lực kế và thấy hai số chỉ bằng nhau.',i:[
    ['Câu hỏi nhóm đặt ra thuộc bước đề xuất vấn đề cần tìm hiểu.','Câu hỏi nhóm đặt ra thuộc bước viết báo cáo.','Đặt câu hỏi cho vấn đề nảy sinh là bước 1.'],
    ['Khi đọc số chỉ lực kế, nhóm đã sử dụng kĩ năng đo.','Khi đọc số chỉ lực kế, nhóm đã sử dụng kĩ năng phân loại.','Dùng dụng cụ để xác định độ lớn của lực là kĩ năng đo.'],
    ['Kết quả cho thấy lực ma sát trượt không phụ thuộc vào diện tích tiếp xúc.','Kết quả cho thấy diện tích tiếp xúc càng lớn thì lực ma sát trượt càng lớn.','Hai số chỉ bằng nhau khi diện tích khác nhau.'],
    ['Nhóm cần dùng cùng một khối gỗ và cùng một mặt bàn trong hai lần đo.','Nhóm nên dùng hai khối gỗ có khối lượng khác nhau trong hai lần đo.','Chỉ thay đổi diện tích tiếp xúc, giữ nguyên các yếu tố khác thì mới so sánh được.']]})],
  d2:['VD',r=>{const m=r.int(30,50)*10,e=r.pick([2,4,6]);return{d:`Một học sinh cân cuốn sách ba lần bằng cân điện tử, được ${m-e} g; ${m} g; ${m+e} g.`,i:[
    [`Khối lượng trung bình của cuốn sách là ${m} g.`,`Khối lượng trung bình của cuốn sách là ${m+e} g.`,`(${m-e} + ${m} + ${m+e})/3 = ${m} g.`],
    ['Cần đo nhiều lần rồi lấy giá trị trung bình để kết quả đáng tin cậy hơn.','Đo nhiều lần làm kết quả kém chính xác hơn đo một lần.','Lấy trung bình nhiều lần đo giúp giảm ảnh hưởng của sai sót trong từng lần đo.'],
    ['Trước khi đo nên ước lượng khối lượng cuốn sách để chọn cân phù hợp.','Có thể chọn cân có giới hạn đo 200 g để cân cuốn sách này.','Khối lượng cuốn sách lớn hơn 200 g nên phải chọn cân có giới hạn đo lớn hơn.'],
    [`Lần đo lệch nhiều nhất so với giá trị trung bình là ${e} g.`,`Lần đo lệch nhiều nhất so với giá trị trung bình là ${2*e} g.`,`${m+e} − ${m} = ${e} g.`]]}}]
});
TA(1,{
  t1:['TH',()=>({d:'Bạn An muốn tìm hiểu xem muối ăn, đường và đá vôi (dạng bột) có tan trong nước không.',p:[
    ['Nêu một dự đoán khoa học của bạn An.',[['Nêu được dự đoán hợp lí, ví dụ: muối ăn và đường tan, đá vôi không tan trong nước',.5]]],
    ['Đề xuất cách làm thí nghiệm để kiểm tra dự đoán đó.',[['Cho cùng một lượng nước vào ba ống nghiệm, thêm vào mỗi ống khoảng 1 g một chất rồi lắc đều',.25],['Quan sát chất nào tan, so sánh với dự đoán và rút ra kết luận',.25]]]]})],
  t2:['VD',r=>{const m=r.int(12,30)/10,e=.1,L=nho(r,m,e).map(x=>+x.toFixed(2));return{d:`Đo thời gian viên bi lăn từ cổng quang A đến cổng quang B ba lần, đồng hồ hiện số cho kết quả: ${L.map(x=>so(x)+' s').join('; ')}.`,p:[
    ['Tính thời gian trung bình.',[['Cộng ba kết quả rồi chia cho 3',.25],[`(${L.map(so).join(' + ')})/3 = ${so(m)} s`,.25]]],
    ['Nêu vai trò của cổng quang A và cổng quang B trong phép đo.',[['Khi bi qua cổng A, đồng hồ bắt đầu chạy',.25],['Khi bi qua cổng B, đồng hồ dừng lại',.25]]]]}}]
});

/* ---------------- Bài 8. Tốc độ chuyển động ---------------- */
LT(8,'kn','NB','tốc độ chuyển động',[
  ['Tốc độ cho biết sự nhanh, chậm của chuyển động.','Tốc độ cho biết hướng của chuyển động.','Tốc độ chỉ đặc trưng cho sự nhanh, chậm.'],
  ['Tốc độ được xác định bằng quãng đường đi được trong một đơn vị thời gian.','Tốc độ được xác định bằng thời gian đi hết một quãng đường bất kì.','v = s/t: quãng đường chia cho thời gian đi quãng đường đó.'],
  ['Trong cùng một khoảng thời gian, vật nào đi được quãng đường dài hơn thì chuyển động nhanh hơn.','Trong cùng một khoảng thời gian, vật nào đi được quãng đường ngắn hơn thì chuyển động nhanh hơn.','Cùng thời gian, quãng đường dài hơn thì tốc độ lớn hơn.'],
  ['Trên cùng một quãng đường, vật nào đi hết ít thời gian hơn thì chuyển động nhanh hơn.','Trên cùng một quãng đường, vật nào đi hết nhiều thời gian hơn thì chuyển động nhanh hơn.','Cùng quãng đường, thời gian ngắn hơn thì tốc độ lớn hơn.'],
  ['Đơn vị đo tốc độ là m/s và km/h.','Đơn vị đo tốc độ là m·s và km·h.','v = s/t nên đơn vị tốc độ là đơn vị độ dài chia cho đơn vị thời gian.'],
  ['1 m/s = 3,6 km/h.','1 km/h = 3,6 m/s.','1 km/h = 1 000 m/3 600 s = 1/3,6 m/s nên 1 m/s = 3,6 km/h.']]);
LT(8,'yn','TH','công thức và ý nghĩa của tốc độ',[
  [`Quãng đường đi được tính theo công thức ${s_} = ${v_}·${t_}.`,`Quãng đường đi được tính theo công thức ${s_} = ${v_}/${t_}.`,'Từ v = s/t suy ra s = v·t.'],
  [`Thời gian đi tính theo công thức ${t_} = ${s_}/${v_}.`,`Thời gian đi tính theo công thức ${t_} = ${v_}/${s_}.`,'Từ v = s/t suy ra t = s/v.'],
  ['Nói xe máy có tốc độ 40 km/h nghĩa là trung bình mỗi giờ xe đi được 40 km.','Nói xe máy có tốc độ 40 km/h nghĩa là xe đi 1 km hết 40 giờ.','km/h cho biết số kilômét đi được trong 1 giờ.'],
  ['Với cùng tốc độ, thời gian đi gấp đôi thì quãng đường đi được gấp đôi.','Với cùng tốc độ, thời gian đi gấp đôi thì quãng đường đi được giảm một nửa.','s = v·t: v không đổi thì s tỉ lệ thuận với t.'],
  ['Muốn so sánh tốc độ của hai vật phải đổi về cùng một đơn vị.','Có thể so sánh tốc độ của hai vật bằng số đo mà không cần chú ý đến đơn vị.','Ví dụ 10 m/s = 36 km/h lớn hơn 20 km/h.'],
  ['Trên cùng một quãng đường, tốc độ tăng gấp đôi thì thời gian đi giảm một nửa.','Trên cùng một quãng đường, tốc độ tăng gấp đôi thì thời gian đi cũng tăng gấp đôi.','t = s/v: s không đổi thì t tỉ lệ nghịch với v.']]);
HD(8,{
  ct:['NB',`Gọi ${s_} là quãng đường vật đi được trong thời gian ${t_}. Tốc độ của vật được tính bằng công thức`,`${v_} = ${fr(s_,t_)}.`,[`${v_} = ${fr(t_,s_)}.`,`${v_} = ${s_}·${t_}.`,`${v_} = ${s_} + ${t_}.`],'Tốc độ bằng quãng đường chia cho thời gian đi quãng đường đó.'],
  dvi:['NB','Đơn vị nào sau đây là đơn vị đo tốc độ?','km/h.',['km·h.','s/m.','kg/h.'],'Tốc độ = quãng đường/thời gian nên đơn vị là km/h, m/s…'],
  dl:['NB','Đại lượng nào cho biết sự nhanh, chậm của chuyển động?','Tốc độ.',['Quãng đường.','Thời gian.','Khối lượng.'],'Tốc độ là quãng đường đi được trong một đơn vị thời gian.'],
  yn:['TH','Tốc độ của một ô tô là 60 km/h. Điều đó cho biết','trung bình mỗi giờ ô tô đi được 60 km.',['ô tô đi 1 km hết 60 giờ.','ô tô luôn đi được 60 km.','ô tô chuyển động trong 60 giờ.'],'Tốc độ bằng quãng đường đi được trong một đơn vị thời gian.'],
  ss:['TH','Để biết hai bạn chạy cùng một quãng đường ai nhanh hơn, chỉ cần so sánh','thời gian chạy của hai bạn.',['chiều cao của hai bạn.','khối lượng của hai bạn.','hướng chạy của hai bạn.'],'Cùng quãng đường, ai chạy hết ít thời gian hơn thì nhanh hơn.'],
  bc:['TH','Trên cùng một đường đua, vận động viên về đích đầu tiên (xuất phát cùng lúc) là người có','tốc độ lớn nhất.',['thời gian chạy lớn nhất.','quãng đường chạy dài nhất.','quãng đường chạy ngắn nhất.'],'Cùng quãng đường, thời gian ngắn nhất thì tốc độ lớn nhất.']
});
const TD=[['Con rùa',.055],['Người đi bộ',1.5],['Người đi xe đạp',4],['Ô tô',14],['Máy bay dân dụng',200]];
const DM=[[18,5],[36,10],[54,15],[72,20],[90,25],[108,30]];
BT(8,{
  v:['NB',r=>{const v=r.int(2,9),t=r.pick([10,15,20,25,30,40,50,60]);return{d:`Một bạn chạy được ${v*t} m trong ${t} s.`,h:'tốc độ của bạn đó',a:v,u:'m/s',w:[t/v,v*t,v+1],s:`v = s/t = ${v*t}/${t} = ${v} m/s.`}}],
  vk:['NB',r=>{const v=r.pick([30,35,40,45,50,55,60]),t=r.pick([1.5,2,2.5,3,4]);return{d:`Một ô tô đi được ${so(v*t)} km trong ${so(t)} giờ.`,h:'tốc độ của ô tô',a:v,u:'km/h',w:[v*t,v*t*t,v/2],s:`v = s/t = ${so(v*t)}/${so(t)} = ${v} km/h.`}}],
  s:['NB',r=>{const v=r.pick([10,12,15,36,40,45,50]),t=r.pick([.5,1.5,2,3]);return{d:`Một xe chuyển động với tốc độ ${v} km/h trong ${so(t)} giờ.`,h:'quãng đường xe đi được',a:v*t,u:'km',w:[v/t,v+t,2*v*t],s:`s = v·t = ${v}·${so(t)} = ${so(v*t)} km.`}}],
  t:['TH',r=>{const v=r.pick([4,5,10,12,15,40,50]),t=r.pick([.5,1.5,2,2.5,3]);return{d:`Một người đi hết quãng đường ${so(v*t)} km với tốc độ ${v} km/h.`,h:'thời gian đi',a:t,u:'giờ',w:[v*v*t,1/t,t+1],s:`t = s/v = ${so(v*t)}/${v} = ${so(t)} giờ.`}}],
  ph:['TH',r=>{const [v,p]=r.pick([[12,20],[12,15],[12,10],[15,20],[10,30],[10,12],[12,25],[15,12],[15,16],[4,15],[4,30],[5,12]]);return{d:`Bạn B đi từ nhà đến trường với tốc độ ${v} km/h hết ${p} phút.`,h:'quãng đường từ nhà bạn B đến trường',a:v*p/60,u:'km',w:[v*p,v*p/100,v*p/30],s:`${p} phút = ${p}/60 giờ; s = ${v}·${p}/60 = ${so(v*p/60)} km.`}}],
  dk:['NB',r=>{const [k,m]=r.pick(DM);return{d:`Một xe chạy với tốc độ ${k} km/h.`,h:'tốc độ của xe tính theo đơn vị m/s',a:m,u:'m/s',w:[k*3.6,k,k/10],s:`${k} km/h = ${k}/3,6 = ${m} m/s.`}}],
  dm:['NB',r=>{const m=r.pick([1,2,3,4,5,10,15,20,25]);return{d:`Một vật chuyển động với tốc độ ${m} m/s.`,h:'tốc độ của vật tính theo đơn vị km/h',a:+(m*3.6).toFixed(1),u:'km/h',w:[m/3.6,m*10,m*36],s:`${m} m/s = ${m}·3,6 = ${so(m*3.6)} km/h.`}}],
  gd:['TH',r=>{const h=r.pick([6,7]),m=r.pick([15,20,30,35]),[p,v]=r.pick([[30,10],[30,12],[20,12],[15,12],[20,15],[40,12]]),m2=m+p;return{d:`Một bạn đi xe đạp rời nhà lúc ${gio(h,m)}, đến trường lúc ${gio(h+Math.floor(m2/60),m2%60)}. Quãng đường từ nhà đến trường dài ${so(v*p/60)} km.`,h:'tốc độ của bạn đó',a:v,u:'km/h',w:[v*p/60/p*100,v/2,v*1.5],s:`t = ${p} phút = ${p}/60 giờ; v = s/t = ${so(v*p/60)}·60/${p} = ${v} km/h.`}}],
  tb:['VD',r=>{const [v1,t1,v2,t2]=r.pick([[40,1,60,3],[30,1,45,2],[50,2,40,3],[60,1,45,2],[40,2,50,3],[30,2,40,2],[60,2,50,2],[45,2,30,1]]),v=(v1*t1+v2*t2)/(t1+t2);return{d:`Một ô tô đi ${t1} giờ đầu với tốc độ ${v1} km/h, ${t2} giờ sau với tốc độ ${v2} km/h.`,h:'tốc độ trung bình của ô tô trên cả quãng đường',a:v,u:'km/h',w:[gan(v,(v1+v2)/2)?v1+v2:(v1+v2)/2,v1+v2,Math.min(v1,v2)],s:`s = ${v1}·${t1} + ${v2}·${t2} = ${v1*t1+v2*t2} km; t = ${t1+t2} giờ; v = ${v1*t1+v2*t2}/${t1+t2} = ${so(v)} km/h.`}}],
  ga:['VDC',r=>{const [a,b]=r.pick([[40,50],[45,55],[40,60],[30,50],[12,18],[35,45]]),t=r.pick([.5,1.5,2,2.5,3]);return{d:`Hai xe xuất phát cùng lúc từ hai địa điểm cách nhau ${so((a+b)*t)} km, đi ngược chiều để gặp nhau với tốc độ ${a} km/h và ${b} km/h.`,h:'thời gian từ lúc xuất phát đến khi hai xe gặp nhau',a:t,u:'giờ',w:[(a+b)*t/a,(a+b)*t/(b-a),t/2],s:`Mỗi giờ hai xe lại gần nhau ${a} + ${b} = ${a+b} km; t = ${so((a+b)*t)}/${a+b} = ${so(t)} giờ.`}}],
  du:['VDC',r=>{const a=r.pick([30,40,45]),b=a+r.pick([10,15,20]),t=r.pick([.5,1,1.5,2]);return{d:`Một xe máy chạy với tốc độ ${a} km/h, phía sau cách nó ${so((b-a)*t)} km có một ô tô chạy cùng chiều với tốc độ ${b} km/h.`,h:'thời gian để ô tô đuổi kịp xe máy',a:t,u:'giờ',w:[(b-a)*t/b,(b-a)*t/(a+b),2*t],s:`Mỗi giờ ô tô lại gần xe máy thêm ${b} − ${a} = ${b-a} km; t = ${so((b-a)*t)}/${b-a} = ${so(t)} giờ.`}}]
});
NX(8,{
  nh:['TH',r=>{const L=r.shuffle(TD).slice(0,4),S=L.slice().sort((x,y)=>y[1]-x[1]),to=r.chance(.5),x=to?S[0]:S[3];return{q:`Cho tốc độ: ${L.map(y=>`${y[0].toLowerCase()} ${so(y[1])} m/s`).join('; ')}. Chuyển động nào ${to?'nhanh':'chậm'} nhất?`,a:x[0]+'.',w:L.filter(y=>y!==x).map(y=>y[0]+'.'),s:`Cùng đơn vị m/s, tốc độ ${to?'lớn':'nhỏ'} nhất là ${so(x[1])} m/s.`}}],
  dv:['VD',r=>{const L=r.shuffle(DM),a=L[0],b=L[1],n=a[1]>b[1];return{q:`Xe A chạy với tốc độ ${a[0]} km/h, xe B chạy với tốc độ ${b[1]} m/s. Phát biểu nào sau đây đúng?`,a:`Xe ${n?'A':'B'} chạy nhanh hơn.`,w:[`Xe ${n?'B':'A'} chạy nhanh hơn.`,'Hai xe chạy nhanh như nhau.','Không so sánh được vì khác đơn vị.'],s:`${a[0]} km/h = ${a[1]} m/s; ${a[1]} m/s ${n?'>':'<'} ${b[1]} m/s.`}}],
  ch:['TH',r=>{const T=r.shuffle([12,13,14,15,16,17]).slice(0,4),q=r.pick(['nhanh','chậm']),x=q==='nhanh'?Math.min(...T):Math.max(...T),N=['An','Bình','Cường','Dũng'];return{q:`Bốn bạn cùng chạy 60 m với thời gian: ${T.map((t,i)=>`${N[i]} ${t} s`).join('; ')}. Bạn nào chạy ${q} nhất?`,a:N[T.indexOf(x)]+'.',w:N.filter((_,i)=>T[i]!==x).map(n=>n+'.'),s:`Cùng quãng đường 60 m, thời gian ${q==='nhanh'?'ngắn':'dài'} nhất (${x} s) thì chạy ${q} nhất.`}}]
});
DEM(8,'dem','TH','tốc độ chuyển động',[
  ['Tốc độ cho biết sự nhanh, chậm của chuyển động.','Tốc độ cho biết hướng của chuyển động.','tốc độ không cho biết hướng.'],
  ['1 m/s = 3,6 km/h.','1 km/h = 3,6 m/s.','1 m/s = 3,6 km/h.'],
  ['36 km/h bằng 10 m/s.','36 km/h bằng 129,6 m/s.','36/3,6 = 10 m/s.'],
  ['Đi 100 m trong 20 s thì tốc độ là 5 m/s.','Đi 100 m trong 20 s thì tốc độ là 2 000 m/s.','100/20 = 5 m/s.'],
  ['Cùng quãng đường, đi càng ít thời gian thì tốc độ càng lớn.','Cùng quãng đường, đi càng nhiều thời gian thì tốc độ càng lớn.','v = s/t, t lớn hơn thì v nhỏ hơn.'],
  ['Đi với tốc độ 12 km/h trong nửa giờ thì được 6 km.','Đi với tốc độ 12 km/h trong nửa giờ thì được 24 km.','12·0,5 = 6 km.']]);
DB(8,{
  d1:['TH',r=>{const [a,ta,b,tb]=r.pick([[120,30,150,50],[180,30,200,40],[200,50,150,30],[100,25,120,24],[240,40,250,50]]),va=a/ta,vb=b/tb,n=va>vb;return{d:`Bạn A chạy ${a} m hết ${ta} s, bạn B chạy ${b} m hết ${tb} s.`,i:[
    [`Tốc độ của bạn A là ${so(va)} m/s.`,`Tốc độ của bạn A là ${so(ta/a)} m/s.`,`${a}/${ta} = ${so(va)} m/s.`],
    [`Tốc độ của bạn B là ${so(vb*3.6)} km/h.`,`Tốc độ của bạn B là ${so(vb)} km/h.`,`${b}/${tb} = ${so(vb)} m/s = ${so(vb*3.6)} km/h.`],
    [`Bạn ${n?'A':'B'} chạy nhanh hơn.`,`Bạn ${n?'B':'A'} chạy nhanh hơn.`,`${so(va)} m/s ${n?'>':'<'} ${so(vb)} m/s.`],
    [`Nếu giữ nguyên tốc độ, trong 60 s bạn A chạy được ${so(va*60)} m.`,`Nếu giữ nguyên tốc độ, trong 60 s bạn A chạy được ${so(va*30)} m.`,`s = v·t = ${so(va)}·60 = ${so(va*60)} m.`]]}}],
  d2:['VD',r=>{const [v,p]=r.pick([[12,30],[12,20],[10,30],[15,20],[12,15]]),h=r.pick([6,7]),m=r.pick([10,15,20,25]),s=v*p/60;return{d:`Bạn Nam đi xe đạp từ nhà lúc ${gio(h,m)} và đến trường lúc ${gio(h,m+p)}. Quãng đường từ nhà đến trường dài ${so(s)} km.`,i:[
    [`Thời gian Nam đi từ nhà đến trường là ${p} phút.`,`Thời gian Nam đi từ nhà đến trường là ${p+10} phút.`,`${h} giờ ${m+p} phút − ${h} giờ ${m} phút = ${p} phút.`],
    [`Tốc độ của Nam là ${v} km/h.`,`Tốc độ của Nam là ${so(v/2)} km/h.`,`v = ${so(s)}·60/${p} = ${v} km/h.`],
    [`Nếu đi với tốc độ ${so(v/2)} km/h thì Nam đi hết ${2*p} phút.`,`Nếu đi với tốc độ ${so(v/2)} km/h thì Nam đi hết ${so(p/2)} phút.`,'Tốc độ giảm một nửa thì thời gian đi cùng quãng đường tăng gấp đôi.'],
    [`Tốc độ của Nam nhỏ hơn tốc độ 5 m/s.`,`Tốc độ của Nam lớn hơn tốc độ 5 m/s.`,`5 m/s = 18 km/h > ${v} km/h.`]]}}],
  d3:['VD',r=>{const [a,b]=r.pick([[40,60],[45,55],[30,50],[40,50]]),t=r.pick([1,1.5,2]),d=(a+b)*t;return{d:`Hai xe xuất phát cùng lúc từ A và B cách nhau ${so(d)} km, đi ngược chiều nhau. Xe đi từ A có tốc độ ${a} km/h, xe đi từ B có tốc độ ${b} km/h.`,i:[
    [`Sau mỗi giờ, hai xe lại gần nhau thêm ${a+b} km.`,`Sau mỗi giờ, hai xe lại gần nhau thêm ${b-a} km.`,`Hai xe đi ngược chiều: ${a} + ${b} = ${a+b} km.`],
    [`Hai xe gặp nhau sau ${so(t)} giờ.`,`Hai xe gặp nhau sau ${so(2*t)} giờ.`,`${so(d)}/${a+b} = ${so(t)} giờ.`],
    [`Chỗ gặp nhau cách A ${so(a*t)} km.`,`Chỗ gặp nhau cách A ${so(b*t)} km.`,`Xe đi từ A đi được ${a}·${so(t)} = ${so(a*t)} km.`],
    ['Chỗ gặp nhau gần A hơn B.','Chỗ gặp nhau gần B hơn A.','Xe đi từ A chậm hơn nên đi được quãng đường ngắn hơn.']]}}]
});
TA(8,{
  t1:['TH',r=>{const [a,ta,b,tb]=r.pick([[120,30,140,40],[180,30,200,40],[150,30,120,20],[100,25,150,30]]),va=a/ta,vb=b/tb;return{d:`Bạn A chạy ${a} m hết ${ta} s. Bạn B chạy ${b} m hết ${tb} s.`,p:[
    ['Tính tốc độ của mỗi bạn.',[[`Bạn A: v = ${a}/${ta} = ${so(va)} m/s`,.25],[`Bạn B: v = ${b}/${tb} = ${so(vb)} m/s`,.25]]],
    ['Bạn nào chạy nhanh hơn? Vì sao?',[[`Bạn ${va>vb?'A':'B'} chạy nhanh hơn`,.25],['Vì có tốc độ lớn hơn',.25]]]]}}],
  t2:['VD',r=>{const [v,s]=r.pick([[4.8,2.4],[4,2],[5,2.5],[4,1],[5,1]]),h=r.pick([7,8]),m=r.pick([5,10,15,20]),p=Math.round(s/v*60),m2=m+p;return{d:`Lúc ${gio(h,m)}, bạn A đi bộ từ nhà đến siêu thị với tốc độ ${so(v)} km/h. Quãng đường dài ${so(s)} km.`,p:[
    ['Tính thời gian bạn A đi từ nhà đến siêu thị.',[['t = s/v',.25],[`t = ${so(s)}/${so(v)} = ${so(s/v)} giờ = ${p} phút`,.25]]],
    ['Bạn A đến siêu thị lúc mấy giờ?',[[`${gio(h,m)} + ${p} phút`,.25],[`= ${gio(h+Math.floor(m2/60),m2%60)}`,.25]]]]}}],
  t3:['VDC',r=>{const [v1,v2]=r.pick([[12,15],[10,15],[12,18],[30,45]]),t=r.pick([.5,1,1.5]),s=2*v1*v2*t/(v1+v2);const S=v1*v2/r.pick([3,6].filter(k=>v1*v2/k%1===0));return{d:`Một người đi từ A đến B dài ${so(S)} km với tốc độ ${v1} km/h, rồi đi ngay từ B về A với tốc độ ${v2} km/h.`,p:[
    ['Tính thời gian đi và thời gian về.',[[`Thời gian đi: ${so(S)}/${v1} = ${so(S/v1)} giờ`,.25],[`Thời gian về: ${so(S)}/${v2} = ${so(S/v2)} giờ`,.25]]],
    ['Tính tốc độ trung bình trên cả quãng đường đi và về.',[[`Tổng quãng đường ${so(2*S)} km, tổng thời gian ${so(S/v1+S/v2)} giờ`,.25],[`v = ${so(2*S)}/${so(S/v1+S/v2)} = ${so(2*v1*v2/(v1+v2))} km/h`,.25]]]],k:()=>gan(2*S/(S/v1+S/v2),2*v1*v2/(v1+v2))}}]
});

/* ---------------- Bài 9. Đo tốc độ ---------------- */
LT(9,'dc','NB','dụng cụ và cách đo tốc độ',[
  ['Để đo tốc độ cần đo độ dài quãng đường và thời gian đi quãng đường đó.','Để đo tốc độ chỉ cần đo thời gian chuyển động.','v = s/t nên phải biết cả s và t.'],
  ['Dụng cụ đo tốc độ gắn trên ô tô, xe máy gọi là tốc kế.','Dụng cụ đo tốc độ gắn trên ô tô, xe máy gọi là lực kế.','Lực kế dùng để đo lực.'],
  ['Trong phòng thực hành thường chọn quãng đường trước rồi đo thời gian sau.','Trong phòng thực hành không cần xác định quãng đường.','Chọn trước quãng đường s, đo thời gian t vật đi hết quãng đường đó.'],
  ['Độ dài quãng đường được đo bằng thước.','Độ dài quãng đường được đo bằng đồng hồ bấm giây.','Đồng hồ bấm giây đo thời gian.'],
  ['Nên thực hiện phép đo 3 lần rồi lấy giá trị trung bình.','Chỉ cần đo một lần vì các lần đo luôn cho kết quả giống nhau.','Lấy trung bình nhiều lần đo để giảm sai số.'],
  ['Thiết bị bắn tốc độ dùng để kiểm tra tốc độ của phương tiện giao thông đường bộ.','Thiết bị bắn tốc độ dùng để đo khối lượng của xe.','Thiết bị ghi thời gian xe chạy qua hai vạch mốc để tính tốc độ.']]);
LT(9,'cd','TH','đo tốc độ trong phòng thực hành và trên đường',[
  ['Dùng cổng quang điện đo thời gian chính xác hơn dùng đồng hồ bấm giây.','Dùng đồng hồ bấm giây đo thời gian chính xác hơn dùng cổng quang điện.','Bấm đồng hồ bằng tay bị trễ, cổng quang tự động đóng, mở đồng hồ.'],
  ['Khi đo bằng hai cổng quang, quãng đường là khoảng cách giữa hai cổng quang.','Khi đo bằng hai cổng quang, quãng đường là chiều dài cả máng nghiêng.','Đồng hồ chỉ đo thời gian vật đi giữa hai cổng quang.'],
  ['Phải bấm đồng hồ đúng lúc vật bắt đầu rời vạch xuất phát và đúng lúc vật tới vạch đích.','Có thể bấm đồng hồ trước khi vật chuyển động vài giây.','Bấm không đúng lúc làm sai thời gian đo được.'],
  ['Camera bắn tốc độ tính tốc độ từ khoảng cách hai vạch mốc và thời gian ô tô chạy qua hai vạch đó.','Camera bắn tốc độ tính tốc độ từ màu sơn và kích thước ô tô.','v = s/t, s là khoảng cách hai vạch mốc.'],
  ['Nam châm điện trong thí nghiệm dùng để giữ rồi thả viên bi sắt.','Nam châm điện trong thí nghiệm dùng để đo thời gian.','Ngắt điện thì nam châm điện thả viên bi.'],
  ['Nếu bấm dừng đồng hồ muộn thì tốc độ tính được nhỏ hơn tốc độ thực.','Nếu bấm dừng đồng hồ muộn thì tốc độ tính được lớn hơn tốc độ thực.','Thời gian đo được dài hơn thực tế nên v = s/t nhỏ hơn.']]);
HD(9,{
  tk:['NB','Dụng cụ đo tốc độ gắn trên xe máy, ô tô là','tốc kế.',['nhiệt kế.','lực kế.','ampe kế.'],'Kim (hoặc số) của tốc kế cho biết tốc độ của xe.'],
  bo:['NB','Để đo tốc độ chuyển động của một vật cần các dụng cụ','thước đo độ dài và đồng hồ.',['cân và thước đo độ dài.','nhiệt kế và đồng hồ.','cân và nhiệt kế.'],'Thước đo quãng đường, đồng hồ đo thời gian.'],
  tt:['TH','Các bước đo tốc độ bằng đồng hồ bấm giây: (1) tính tốc độ v = s/t; (2) đo thời gian vật đi từ vạch xuất phát đến vạch đích; (3) đo quãng đường giữa hai vạch; (4) nhận xét kết quả. Thứ tự hợp lí là','(3), (2), (1), (4).',['(1), (2), (3), (4).','(2), (1), (3), (4).','(4), (3), (2), (1).'],'Đo quãng đường, đo thời gian, tính tốc độ rồi nhận xét.'],
  cq:['TH','Trong thí nghiệm đo tốc độ, dùng cổng quang điện và đồng hồ đo thời gian hiện số có ưu điểm là','đo thời gian chính xác hơn vì không phải bấm bằng tay.',['không cần đo quãng đường.','không cần nguồn điện.','không cần tính tốc độ.'],'Cổng quang tự động mở và đóng đồng hồ khi vật đi qua.'],
  ab:['TH','Đồng hồ đo thời gian hiện số được chọn ở chế độ A ↔ B. Đồng hồ bắt đầu chạy khi','vật đi qua cổng quang A.',['vật đi qua cổng quang B.','ta cắm điện cho đồng hồ.','vật dừng lại.'],'Vật qua cổng A thì đồng hồ mở, qua cổng B thì đồng hồ đóng.'],
  muon:['VD','Khi đo tốc độ của xe đồ chơi, bạn An bấm dừng đồng hồ chậm hơn lúc xe tới đích. Tốc độ bạn An tính được','nhỏ hơn tốc độ thực.',['lớn hơn tốc độ thực.','bằng tốc độ thực.','bằng 0.'],'t đo được lớn hơn thực tế nên v = s/t nhỏ hơn.'],
  bt:['NB','Thiết bị “bắn tốc độ” được cảnh sát giao thông dùng để','kiểm tra tốc độ của các phương tiện giao thông.',['đo khối lượng của xe.','đo chiều dài con đường.','đo độ to của tiếng còi xe.'],'Mục đích là phát hiện phương tiện chạy quá tốc độ quy định.']
});
const BTD=tich([5,6,8,10],[.25,.4,.5,.2,.8]).map(([s,t])=>[s,t,s/t]).filter(x=>tk(x[2],+(x[2]*3.6).toFixed(2))&&x[2]<=30&&x[2]>=8);
const BI=tich([20,30,40,50,60],[.2,.25,.4,.5,.8]).map(([s,t])=>[s,t,s/t/100]).filter(x=>tk(x[2]));
BT(9,{
  tntb:['NB',r=>{const m=r.pick([2,2.5,3,4]),e=r.pick([.1,.2]),L=nho(r,m,e).map(x=>+x.toFixed(2));return{d:`Ba lần đo thời gian ô tô đồ chơi chạy hết mặt dốc cho kết quả: ${L.map(x=>so(x)+' s').join('; ')}.`,h:'thời gian trung bình',a:m,u:'s',w:[3*m,m/3,m+1],s:`(${L.map(so).join(' + ')})/3 = ${so(m)} s.`}}],
  tnv:['TH',r=>{const m=r.pick([2,2.5,4]),e=r.pick([.1,.2]),L=nho(r,m,e).map(x=>+x.toFixed(2)),s=r.pick([50,60,80]);return{d:`Ô tô đồ chơi chạy trên mặt dốc từ vạch xuất phát đến vạch đích dài ${s} cm. Ba lần đo thời gian cho kết quả: ${L.map(x=>so(x)+' s').join('; ')}.`,h:'tốc độ trung bình của ô tô',a:s/m,u:'cm/s',w:[s*m,m/s*100,s/(3*m)],s:`t = ${so(m)} s; v = s/t = ${s}/${so(m)} = ${so(s/m)} cm/s.`}}],
  tncq:['TH',r=>{const [s,t,v]=r.pick(BI);return{d:`Hai cổng quang điện đặt cách nhau ${s} cm. Đồng hồ đo thời gian hiện số ở chế độ A ↔ B chỉ ${so(t)} s khi viên bi đi qua hai cổng quang.`,h:'tốc độ của viên bi giữa hai cổng quang',a:v,u:'m/s',w:[v*100,s*t/100,v/10],s:`s = ${s} cm = ${so(s/100)} m; v = ${so(s/100)}/${so(t)} = ${so(v)} m/s.`}}],
  cam:['TH',r=>{const [s,t,v]=r.pick(BTD);return{d:`Camera của thiết bị bắn tốc độ ghi được thời gian một ô tô chạy qua hai vạch mốc cách nhau ${s} m là ${so(t)} s.`,h:'tốc độ của ô tô',a:v,u:'m/s',w:[s*t,v*3.6,v/2],s:`v = s/t = ${s}/${so(t)} = ${so(v)} m/s.`}}],
  camk:['VD',r=>{const [s,t,v]=r.pick(BTD);return{d:`Camera của thiết bị bắn tốc độ ghi được thời gian một ô tô chạy qua hai vạch mốc cách nhau ${s} m là ${so(t)} s.`,h:'tốc độ của ô tô tính theo km/h',a:+(v*3.6).toFixed(2),u:'km/h',w:[v,v/3.6,v*10],s:`v = ${s}/${so(t)} = ${so(v)} m/s = ${so(v*3.6)} km/h.`}}],
  gh:['VDC',r=>{const [k,m]=r.pick([[36,10],[72,20],[90,25]]),s=r.pick([5,10]);return{d:`Hai vạch mốc của thiết bị bắn tốc độ cách nhau ${s} m. Tốc độ giới hạn của cung đường là ${k} km/h.`,h:'thời gian ngắn nhất để ô tô chạy qua hai vạch mốc mà không vượt quá tốc độ giới hạn',a:s/m,u:'s',w:[s/k,m/s,s*m/100],s:`${k} km/h = ${m} m/s; t = s/v = ${s}/${m} = ${so(s/m)} s.`}}],
  ch:['NB',r=>{const t=r.pick([8,10,12,15]),s=r.pick([60,120]);return{d:`Trong giờ Giáo dục thể chất, một bạn chạy ${s} m hết ${t} s.`,h:'tốc độ của bạn đó',a:s/t,u:'m/s',w:[t/s*100,s-t,s/t/2],s:`v = ${s}/${t} = ${so(s/t)} m/s.`}}]
});
NX(9,{
  vp:['VD',r=>{const [s,t,v]=r.pick(BTD),k=+(v*3.6).toFixed(1),g=r.pick([50,60,80].filter(x=>Math.abs(x-k)>1)),o=k>g;return{q:`Thiết bị bắn tốc độ ghi được thời gian một ô tô chạy qua hai vạch mốc cách nhau ${s} m là ${so(t)} s. Tốc độ giới hạn của cung đường là ${g} km/h. Kết luận nào đúng?`,a:`Tốc độ của ô tô là ${so(k)} km/h, ${o?'vượt quá':'không vượt quá'} tốc độ giới hạn.`,w:[`Tốc độ của ô tô là ${so(v)} km/h, không vượt quá tốc độ giới hạn.`,`Tốc độ của ô tô là ${so(k)} km/h, ${o?'không vượt quá':'vượt quá'} tốc độ giới hạn.`,`Tốc độ của ô tô là ${so(s*t)} km/h, không vượt quá tốc độ giới hạn.`],s:`v = ${s}/${so(t)} = ${so(v)} m/s = ${so(k)} km/h ${o?'>':'<'} ${g} km/h.`}}],
  nh:['TH',r=>{const T=r.shuffle([1.8,2,2.2,2.5,2.7,3]).slice(0,4),to=r.chance(.5),x=to?Math.min(...T):Math.max(...T);return{q:`Bốn xe đồ chơi cùng chạy hết đoạn đường 60 cm. Thời gian đo được: ${T.map((t,i)=>`xe ${i+1}: ${so(t)} s`).join('; ')}. Xe nào chạy ${to?'nhanh':'chậm'} nhất?`,a:`Xe ${T.indexOf(x)+1}.`,w:[1,2,3,4].filter(i=>i!==T.indexOf(x)+1).map(i=>`Xe ${i}.`),s:`Cùng quãng đường, thời gian ${to?'ngắn':'dài'} nhất thì chạy ${to?'nhanh':'chậm'} nhất.`}}]
});
DEM(9,'dem','TH','đo tốc độ',[
  ['Tốc kế là dụng cụ đo tốc độ.','Tốc kế là dụng cụ đo thời gian.','đồng hồ mới đo thời gian.'],
  ['Khi đo tốc độ cần đo quãng đường và thời gian.','Khi đo tốc độ chỉ cần đo quãng đường.','phải đo cả thời gian.'],
  ['Cổng quang điện giúp đo thời gian chính xác hơn bấm đồng hồ bằng tay.','Bấm đồng hồ bằng tay chính xác hơn dùng cổng quang điện.','bấm bằng tay bị trễ.'],
  ['Nên đo nhiều lần rồi lấy giá trị trung bình.','Chỉ nên đo một lần để tránh sai số.','lấy trung bình nhiều lần đo mới giảm được sai số.'],
  ['Thiết bị bắn tốc độ giúp phát hiện xe chạy quá tốc độ.','Thiết bị bắn tốc độ giúp xe chạy nhanh hơn.','thiết bị chỉ dùng để kiểm tra tốc độ.'],
  ['Quãng đường 60 cm bằng 0,6 m.','Quãng đường 60 cm bằng 6 m.','60 cm = 0,6 m.']]);
DB(9,{
  d1:['TH',r=>{const m=r.pick([2,2.5,4]),e=.1,s=r.pick([50,60,80]);return{d:`Một nhóm đo tốc độ của ô tô đồ chơi trên mặt dốc. Quãng đường từ vạch xuất phát đến vạch đích là ${s} cm. Ba lần đo thời gian được ${so(m-e)} s; ${so(m)} s; ${so(m+e)} s.`,i:[
    [`Thời gian trung bình là ${so(m)} s.`,`Thời gian trung bình là ${so(3*m)} s.`,`(${so(m-e)} + ${so(m)} + ${so(m+e)})/3 = ${so(m)} s.`],
    [`Tốc độ trung bình của ô tô là ${so(s/m)} cm/s.`,`Tốc độ trung bình của ô tô là ${so(s*m)} cm/s.`,`v = ${s}/${so(m)} = ${so(s/m)} cm/s.`],
    ['Quãng đường được đo bằng thước, thời gian được đo bằng đồng hồ bấm giây.','Quãng đường được đo bằng đồng hồ bấm giây, thời gian được đo bằng thước.','Thước đo độ dài, đồng hồ đo thời gian.'],
    [`Lần đo có thời gian ${so(m-e)} s ứng với tốc độ lớn nhất.`,`Lần đo có thời gian ${so(m-e)} s ứng với tốc độ nhỏ nhất.`,'Cùng quãng đường, thời gian ngắn nhất thì tốc độ lớn nhất.']]}}],
  d2:['VD',r=>{const [s,t,v]=r.pick(BTD.filter(x=>Math.abs(x[2]*3.6-60)>1)),k=+(v*3.6).toFixed(1),o=k>60;return{d:`Camera của thiết bị bắn tốc độ ghi được thời gian một ô tô chạy từ vạch mốc 1 đến vạch mốc 2 cách nhau ${s} m là ${so(t)} s. Tốc độ giới hạn của cung đường là 60 km/h.`,i:[
    [`Tốc độ của ô tô là ${so(v)} m/s.`,`Tốc độ của ô tô là ${so(s*t)} m/s.`,`${s}/${so(t)} = ${so(v)} m/s.`],
    [`Tốc độ của ô tô bằng ${so(k)} km/h.`,`Tốc độ của ô tô bằng ${so(v)} km/h.`,`${so(v)}·3,6 = ${so(k)} km/h.`],
    [`Ô tô ${o?'đã':'không'} vượt quá tốc độ giới hạn.`,`Ô tô ${o?'không':'đã'} vượt quá tốc độ giới hạn.`,`${so(k)} km/h ${o?'>':'<'} 60 km/h.`],
    ['Ô tô chạy càng nhanh thì thời gian chạy qua hai vạch mốc càng ngắn.','Ô tô chạy càng nhanh thì thời gian chạy qua hai vạch mốc càng dài.','t = s/v, s không đổi nên v tăng thì t giảm.']]}}]
});
TA(9,{
  t1:['TH',()=>({d:'Trong phòng thực hành có: một ô tô đồ chơi, tấm gỗ phẳng làm mặt dốc, thước đo, đồng hồ bấm giây, bút dạ.',p:[
    ['Nêu cách đo tốc độ của ô tô đồ chơi chạy trên mặt dốc.',[['Kẻ vạch xuất phát, vạch đích; dùng thước đo quãng đường s giữa hai vạch',.25],['Thả xe, dùng đồng hồ đo thời gian t từ vạch xuất phát đến vạch đích; đo 3 lần, lấy trung bình; tính v = s/t',.25]]],
    ['Vì sao dùng cổng quang điện và đồng hồ đo thời gian hiện số cho kết quả chính xác hơn?',[['Bấm đồng hồ bằng tay có thể sớm hoặc muộn so với lúc xe qua vạch',.25],['Cổng quang tự động đóng, mở đồng hồ đúng lúc vật đi qua',.25]]]]})],
  t2:['VD',r=>{const [s,t,v]=r.pick(BTD.filter(x=>Math.abs(x[2]*3.6-60)>1)),k=+(v*3.6).toFixed(1);return{d:`Thiết bị bắn tốc độ ghi được một ô tô chạy từ vạch mốc 1 sang vạch mốc 2 cách nhau ${s} m trong ${so(t)} s.`,p:[
    ['Tính tốc độ của ô tô theo m/s và km/h.',[[`v = ${s}/${so(t)} = ${so(v)} m/s`,.25],[`v = ${so(v)}·3,6 = ${so(k)} km/h`,.25]]],
    ['Tốc độ giới hạn của cung đường là 60 km/h. Ô tô có vượt quá tốc độ giới hạn không?',[[`So sánh: ${so(k)} km/h ${k>60?'>':'<'} 60 km/h`,.25],[`Ô tô ${k>60?'đã':'không'} vượt quá tốc độ giới hạn`,.25]]]]}}],
  t3:['VDC',r=>{const s=r.pick([50,60,80]),t=r.pick([2,2.5,4]),e=.5;return{d:`Một học sinh đo tốc độ của xe đồ chơi trên đoạn đường ${s} cm bằng đồng hồ bấm giây. Thời gian thực xe chạy là ${so(t)} s nhưng bạn bấm dừng muộn ${so(e)} s.`,p:[
    ['Tính tốc độ thực của xe.',[['v = s/t',.25],[`v = ${s}/${so(t)} = ${so(s/t)} cm/s`,.25]]],
    ['Tốc độ bạn đó tính được lớn hơn hay nhỏ hơn tốc độ thực? Nêu một cách hạn chế sai số này.',[[`Thời gian đo được là ${so(t+e)} s, lớn hơn thời gian thực nên tốc độ tính được nhỏ hơn tốc độ thực`,.25],['Dùng cổng quang điện với đồng hồ hiện số (hoặc đo nhiều lần, lấy trung bình; chọn quãng đường dài hơn)',.25]]]]}}]
});

/* ---------------- Bài 10. Đồ thị quãng đường – thời gian ---------------- */
const dST=(P,ten,nx='t (h)',ny='s (km)')=>dtGap(P,ny,{nx,ten});
LT(10,'dt','NB','đồ thị quãng đường – thời gian',[
  ['Trục nằm ngang (trục Ot) biểu diễn thời gian.','Trục nằm ngang (trục Ot) biểu diễn quãng đường.','Trục Os thẳng đứng biểu diễn quãng đường, trục Ot nằm ngang biểu diễn thời gian.'],
  ['Trục thẳng đứng (trục Os) biểu diễn quãng đường đi được.','Trục thẳng đứng (trục Os) biểu diễn tốc độ.','Trục Os biểu diễn quãng đường đi được theo một tỉ xích thích hợp.'],
  ['Đồ thị quãng đường – thời gian của chuyển động có tốc độ không đổi là một đường thẳng.','Đồ thị quãng đường – thời gian của chuyển động có tốc độ không đổi là một đường tròn.','Quãng đường tỉ lệ thuận với thời gian nên đồ thị là đường thẳng.'],
  ['Khi đồ thị là đoạn thẳng song song với trục thời gian thì vật đứng yên.','Khi đồ thị là đoạn thẳng song song với trục thời gian thì vật chuyển động với tốc độ không đổi khác 0.','Thời gian tăng mà quãng đường không tăng nên vật không chuyển động.'],
  ['Để vẽ đồ thị, trước hết cần lập bảng ghi quãng đường đi được theo thời gian.','Để vẽ đồ thị, trước hết cần đo khối lượng của vật.','Đồ thị được vẽ từ bảng số liệu s và t.'],
  ['Từ đồ thị có thể tìm được quãng đường, thời gian và tốc độ của chuyển động.','Từ đồ thị chỉ tìm được thời gian, không tìm được tốc độ.','Biết s và t trên đồ thị thì tính được v = s/t.']]);
LT(10,'doc','TH','cách đọc đồ thị quãng đường – thời gian',[
  ['Đoạn đồ thị nằm nghiêng cho biết vật đang chuyển động.','Đoạn đồ thị nằm nghiêng cho biết vật đang đứng yên.','Quãng đường tăng theo thời gian nên vật chuyển động.'],
  ['Trên cùng một hệ trục, đoạn đồ thị dốc hơn ứng với tốc độ lớn hơn.','Trên cùng một hệ trục, đoạn đồ thị dốc hơn ứng với tốc độ nhỏ hơn.','Dốc hơn nghĩa là cùng thời gian đi được quãng đường dài hơn.'],
  ['Hai xe xuất phát cùng chỗ, cùng lúc, đi cùng tốc độ thì có đồ thị trùng nhau.','Hai xe xuất phát cùng chỗ, cùng lúc, đi cùng tốc độ thì có đồ thị vuông góc với nhau.','Cùng thời gian đi được cùng quãng đường nên các điểm trùng nhau.'],
  ['Điểm O ứng với lúc khởi hành: s = 0, t = 0.','Điểm O ứng với lúc xe đến nơi.','Gốc toạ độ là lúc khởi hành.'],
  ['Từ một điểm trên đồ thị kẻ đường vuông góc xuống trục Ot sẽ đọc được thời gian.','Từ một điểm trên đồ thị kẻ đường vuông góc xuống trục Ot sẽ đọc được tốc độ.','Trục Ot ghi thời gian.'],
  ['Tốc độ trên một đoạn đường bằng quãng đường đi được trong đoạn đó chia cho thời gian đi đoạn đó.','Tốc độ trên một đoạn đường bằng thời gian chia cho quãng đường.','v = s/t.']]);
HD(10,{
  tr:['NB','Trong đồ thị quãng đường – thời gian, trục thẳng đứng Os dùng để biểu diễn','quãng đường đi được.',['thời gian.','tốc độ.','khối lượng.'],'Trục Os biểu diễn quãng đường, trục Ot biểu diễn thời gian.'],
  dy:['NB','Đồ thị quãng đường – thời gian có một đoạn song song với trục thời gian. Trong khoảng thời gian đó, vật','đứng yên.',['chuyển động nhanh dần.','chuyển động chậm dần.','chuyển động với tốc độ lớn nhất.'],'Quãng đường không thay đổi theo thời gian nên vật không chuyển động.'],
  th:['NB','Đồ thị quãng đường – thời gian của một vật chuyển động với tốc độ không đổi, khởi hành từ O, có dạng','đoạn thẳng nằm nghiêng đi qua O.',['đoạn thẳng song song với trục Ot.','đoạn thẳng song song với trục Os.','đường tròn tâm O.'],'Quãng đường tỉ lệ thuận với thời gian.'],
  kd:['TH','Đồ thị quãng đường – thời gian <b>không</b> cho biết','khối lượng của vật chuyển động.',['quãng đường vật đi được.','thời gian vật đi.','tốc độ của vật.'],'Đồ thị chỉ liên hệ s và t, từ đó tính được v.'],
  doc:['TH','Trên cùng một hệ trục, đồ thị của xe A dốc hơn đồ thị của xe B. Hai xe đi từ O với tốc độ không đổi. Kết luận nào đúng?','Xe A chạy nhanh hơn xe B.',['Xe A chạy chậm hơn xe B.','Hai xe chạy nhanh như nhau.','Xe B đứng yên.'],'Cùng một thời gian, xe A đi được quãng đường dài hơn.'],
  bu:['TH','Khi vẽ đồ thị quãng đường – thời gian, việc cần làm trước tiên là','lập bảng ghi quãng đường đi được theo thời gian.',['nối các điểm biểu diễn.','tính khối lượng của vật.','nhận xét về đồ thị.'],'Lập bảng, vẽ hai trục, xác định các điểm rồi nối các điểm.']
});
const CD=tich([30,40,45,50,60],[1,2,3],[.5,1],[20,30,40,60]).filter(([v,a,n,w])=>v!==w).map(([v,a,n,w])=>({v,a,n,w,P:[[0,0],[a,v*a],[a+n,v*a],[a+n+1,v*a+w]]}));
const CM=tich([10,12,15,40,50,60],[2,3,4]).map(([v,t])=>({v,t}));
BT(10,{
  v:['NB',r=>{const {v,t}=r.pick(CM);return{d:`Đồ thị quãng đường – thời gian của một xe được cho như hình vẽ.${dST([[0,0],[t,v*t]],['','A'])}`,h:'tốc độ của xe',a:v,u:'km/h',w:[v*t,t/v*100,v/2],s:`Sau ${t} giờ xe đi được ${v*t} km; v = ${v*t}/${t} = ${v} km/h.`}}],
  s1:['NB',r=>{const c=r.pick(CD);return{d:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ.${dST(c.P,['','A','B','C'])}`,h:`quãng đường ô tô đi được sau ${c.a} giờ đầu`,a:c.v*c.a,u:'km',w:[c.v*c.a+c.w,c.w,c.v*c.a/2+5],s:`Điểm A trên đồ thị: t = ${c.a} giờ, s = ${c.v*c.a} km.`}}],
  ng:['NB',r=>{const c=r.pick(CD);return{d:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ.${dST(c.P,['','A','B','C'])}`,h:'thời gian ô tô dừng lại nghỉ',a:c.n,u:'giờ',w:[c.a,c.a+c.n,c.a+c.n+1],s:`Đoạn AB song song với trục thời gian: ${so(c.a+c.n)} − ${c.a} = ${so(c.n)} giờ.`}}],
  v2:['TH',r=>{const c=r.pick(CD);return{d:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ.${dST(c.P,['','A','B','C'])}`,h:'tốc độ của ô tô trên đoạn đường ứng với đoạn BC',a:c.w,u:'km/h',w:[c.v,lam((c.v*c.a+c.w)/(c.a+c.n+1),1),c.v*c.a+c.w],s:`Từ B đến C: s = ${c.v*c.a+c.w} − ${c.v*c.a} = ${c.w} km, t = 1 giờ; v = ${c.w} km/h.`}}],
  tb:['VD',r=>{const c=r.pick(CD.filter(c=>tk((c.v*c.a+c.w)/(c.a+c.n+1))));const v=(c.v*c.a+c.w)/(c.a+c.n+1);return{d:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ.${dST(c.P,['','A','B','C'])}`,h:'tốc độ trung bình của ô tô trong cả hành trình (tính cả thời gian nghỉ)',a:v,u:'km/h',w:[(c.v*c.a+c.w)/(c.a+1),(c.v+c.w)/2,c.v],s:`v = ${c.v*c.a+c.w}/${so(c.a+c.n+1)} = ${so(v)} km/h.`}}],
  tl:['TH',r=>{const v=r.pick([20,30,40,50,60]),t=r.pick([3,4]),x=r.pick([1.5,2.5,.5]);return{d:`Bảng ghi quãng đường đi được theo thời gian của một xe chuyển động với tốc độ không đổi: sau 1 giờ đi ${v} km, sau 2 giờ đi ${2*v} km, sau ${t} giờ đi ${t*v} km.`,h:`quãng đường xe đi được sau ${so(x)} giờ`,a:v*x,u:'km',w:[v*(x+1),v,2*v*x+5],s:`v = ${v} km/h; s = ${v}·${so(x)} = ${so(v*x)} km.`}}],
  ca:['VDC',r=>{const [a,b,h]=r.pick([[30,50,2],[40,60,2],[40,50,2],[12,18,2],[20,45,2],[30,40,3],[10,15,2]]);return{d:`Hình vẽ là đồ thị quãng đường – thời gian của hai xe khởi hành cùng lúc, cùng nơi, đi cùng chiều.${dtQT({xm:h,ym:b*h,nx:'t (h)',ny:'s (km)',giong:true,L:[{p:[[0,0],[h,a*h]]},{p:[[0,0],[h,b*h]]}],diem:[[h,a*h,'A',5,12],[h,b*h,'B',5,-4]],tx:[[h,h]],ty:[[a*h,a*h],[b*h,b*h]]})}`,h:'khoảng cách giữa hai xe sau 1 giờ',a:b-a,u:'km',w:[(b-a)*h,a+b,b],s:`Tốc độ hai xe: ${a*h}/${h} = ${a} km/h và ${b*h}/${h} = ${b} km/h. Sau 1 giờ hai xe cách nhau ${b} − ${a} = ${b-a} km.`}}]
});
NX(10,{
  dd:['TH',r=>{const c=r.pick(CD);return{q:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ. Mô tả nào sau đây đúng?${dST(c.P,['','A','B','C'])}`,a:`Ô tô đi ${c.a} giờ, nghỉ ${so(c.n)} giờ rồi đi tiếp 1 giờ.`,w:[`Ô tô đi liên tục trong ${so(c.a+c.n+1)} giờ, không nghỉ.`,`Ô tô nghỉ ${c.a} giờ, đi ${so(c.n)} giờ rồi nghỉ tiếp 1 giờ.`,`Ô tô đi ${c.a} giờ, quay về chỗ xuất phát rồi nghỉ 1 giờ.`],s:`Đoạn OA: đi ${c.a} giờ; đoạn AB song song trục thời gian: nghỉ ${so(c.n)} giờ; đoạn BC: đi tiếp 1 giờ.`}}],
  nh:['VD',r=>{const c=r.pick(CD),n=c.v>c.w;return{q:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ. So sánh nào đúng?${dST(c.P,['','A','B','C'])}`,a:`Trên đoạn ${n?'OA':'BC'} ô tô chạy nhanh hơn trên đoạn ${n?'BC':'OA'}.`,w:[`Trên đoạn ${n?'BC':'OA'} ô tô chạy nhanh hơn trên đoạn ${n?'OA':'BC'}.`,'Trên đoạn AB ô tô chạy nhanh nhất.','Trên cả ba đoạn ô tô chạy nhanh như nhau.'],s:`OA: ${c.v*c.a}/${c.a} = ${c.v} km/h; AB: đứng yên; BC: ${c.w}/1 = ${c.w} km/h.`}}]
});
DEM(10,'dem','TH','đồ thị quãng đường – thời gian',[
  ['Trục Ot biểu diễn thời gian.','Trục Ot biểu diễn quãng đường.','trục Ot biểu diễn thời gian.'],
  ['Đoạn đồ thị song song với trục Ot ứng với lúc vật đứng yên.','Đoạn đồ thị song song với trục Ot ứng với lúc vật chạy nhanh nhất.','quãng đường không đổi nên vật đứng yên.'],
  ['Đồ thị của chuyển động có tốc độ không đổi là đường thẳng.','Đồ thị của chuyển động có tốc độ không đổi là đường gấp khúc.','quãng đường tỉ lệ thuận với thời gian.'],
  ['Từ đồ thị có thể tính được tốc độ.','Từ đồ thị không thể tính được tốc độ.','đọc s và t rồi tính v = s/t.'],
  ['Đoạn đồ thị dốc hơn ứng với tốc độ lớn hơn.','Đoạn đồ thị dốc hơn ứng với tốc độ nhỏ hơn.','cùng thời gian đi được quãng đường dài hơn.'],
  ['Từ đồ thị có thể biết quãng đường đi được sau một thời gian mà không cần dùng công thức.','Muốn biết quãng đường đi được từ đồ thị thì phải biết khối lượng của vật.','chỉ cần đọc số trên trục Os.']]);
DB(10,{
  d1:['TH',r=>{const c=r.pick(CD);return{d:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ.${dST(c.P,['','A','B','C'])}`,i:[
    [`Trong ${c.a} giờ đầu, ô tô đi được ${c.v*c.a} km.`,`Trong ${c.a} giờ đầu, ô tô đi được ${c.v*c.a+c.w} km.`,`Điểm A ứng với t = ${c.a} giờ, s = ${c.v*c.a} km.`],
    [`Tốc độ của ô tô trên đoạn OA là ${c.v} km/h.`,`Tốc độ của ô tô trên đoạn OA là ${c.v+10} km/h.`,`${c.v*c.a}/${c.a} = ${c.v} km/h.`],
    [`Ô tô dừng lại trong ${so(c.n)} giờ.`,'Ô tô không dừng lại lần nào.',`Đoạn AB song song với trục thời gian, dài ${so(c.n)} giờ.`],
    [`Trên đoạn BC ô tô chạy ${c.w>c.v?'nhanh':'chậm'} hơn trên đoạn OA.`,`Trên đoạn BC ô tô chạy ${c.w>c.v?'chậm':'nhanh'} hơn trên đoạn OA.`,`Tốc độ trên BC là ${c.w} km/h, trên OA là ${c.v} km/h.`]]}}],
  d2:['VD',r=>{const [a,b]=r.pick([[30,50],[40,60],[40,50],[12,18],[30,45]]),h=2;return{d:`Hai xe khởi hành cùng lúc từ O, đi cùng chiều. Đồ thị quãng đường – thời gian của xe thứ nhất là đoạn OA, của xe thứ hai là đoạn OB.${dtQT({xm:h,ym:b*h,nx:'t (h)',ny:'s (km)',giong:true,L:[{p:[[0,0],[h,a*h]]},{p:[[0,0],[h,b*h]]}],diem:[[h,a*h,'A',5,12],[h,b*h,'B',5,-4]],tx:[[h,h]],ty:[[a*h,a*h],[b*h,b*h]]})}`,i:[
    [`Tốc độ của xe thứ nhất là ${a} km/h.`,`Tốc độ của xe thứ nhất là ${a*h} km/h.`,`${a*h}/${h} = ${a} km/h.`],
    ['Xe thứ hai chạy nhanh hơn xe thứ nhất.','Xe thứ nhất chạy nhanh hơn xe thứ hai.','Đồ thị OB dốc hơn OA.'],
    [`Sau 1 giờ, hai xe cách nhau ${b-a} km.`,`Sau 1 giờ, hai xe cách nhau ${(b-a)*h} km.`,`${b} − ${a} = ${b-a} km.`],
    [`Nếu giữ nguyên tốc độ, sau 3 giờ xe thứ hai đi được ${3*b} km.`,`Nếu giữ nguyên tốc độ, sau 3 giờ xe thứ hai đi được ${b*h+3} km.`,`${b}·3 = ${3*b} km.`]]}}]
});
TA(10,{
  t1:['TH',r=>{const c=r.pick(CD);return{d:`Đồ thị quãng đường – thời gian của một ô tô được cho như hình vẽ.${dST(c.P,['','A','B','C'])}`,p:[
    ['Mô tả bằng lời chuyển động của ô tô.',[[`${c.a} giờ đầu ô tô đi được ${c.v*c.a} km, sau đó dừng ${so(c.n)} giờ`,.25],[`1 giờ cuối ô tô đi thêm ${c.w} km`,.25]]],
    [`Tính tốc độ của ô tô trong ${c.a} giờ đầu.`,[['v = s/t',.25],[`v = ${c.v*c.a}/${c.a} = ${c.v} km/h`,.25]]]]}}],
  t2:['VD',r=>{const v=r.pick([30,40,50,60]);return{d:`Bảng ghi quãng đường đi được theo thời gian của một ô tô: 1 giờ: ${v} km; 2 giờ: ${2*v} km; 3 giờ: ${2*v} km; 4 giờ: ${3*v} km.`,p:[
    ['Vẽ đồ thị quãng đường – thời gian của ô tô.',[['Vẽ đúng hai trục Os, Ot có ghi đơn vị và tỉ xích thích hợp',.25],[`Vẽ đúng ba đoạn: O đến (2; ${2*v}); (2; ${2*v}) đến (3; ${2*v}); (3; ${2*v}) đến (4; ${3*v})`,.25]]],
    ['Ô tô dừng lại trong khoảng thời gian nào? Tính tốc độ của ô tô trong 2 giờ đầu.',[['Ô tô dừng từ cuối giờ thứ 2 đến cuối giờ thứ 3',.25],[`v = ${2*v}/2 = ${v} km/h`,.25]]]]}}],
  t3:['VDC',r=>{const s1=r.pick([600,900,1200]),s2=r.pick([600,800,1000]);return{d:`Bạn A đi bộ từ nhà đến công viên. Trong 15 phút đầu A đi được ${so(s1)} m thì đứng lại nói chuyện 5 phút, sau đó đi tiếp ${so(s2)} m trong 10 phút thì đến nơi.`,p:[
    ['Vẽ đồ thị quãng đường – thời gian của bạn A.',[['Vẽ đúng hai trục, ghi đơn vị phút và mét',.25],[`Vẽ đúng ba đoạn qua các điểm (0; 0), (15; ${so(s1)}), (20; ${so(s1)}), (30; ${so(s1+s2)})`,.25]]],
    ['Tính tốc độ (m/phút) của A trong 15 phút đầu và trong 10 phút cuối. Đoạn nào A đi nhanh hơn?',[[`${so(s1)}/15 = ${so(s1/15)} m/phút; ${so(s2)}/10 = ${so(s2/10)} m/phút`,.25],[s1/15===s2/10?'Hai đoạn đi nhanh như nhau':`A đi nhanh hơn trong ${s2/10>s1/15?'10 phút cuối':'15 phút đầu'}`,.25]]]]}}]
});

/* ---------------- Bài 11. Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông ---------------- */
const AT=[
  ['Xe chạy càng nhanh thì quãng đường từ lúc phanh đến lúc dừng càng dài.','Xe chạy càng nhanh thì quãng đường từ lúc phanh đến lúc dừng càng ngắn.','Tốc độ lớn thì cần quãng đường dài hơn để dừng xe.'],
  ['Khi trời mưa, đường trơn, cần giảm tốc độ.','Khi trời mưa, đường trơn, cần chạy nhanh hơn để khỏi ướt.','Đường trơn làm quãng đường phanh dài hơn, dễ gây tai nạn.'],
  ['Tốc độ càng lớn thì khoảng cách an toàn với xe trước càng phải lớn.','Tốc độ càng lớn thì có thể đi càng gần xe trước.','Tốc độ lớn thì cần nhiều khoảng cách hơn để kịp dừng xe.'],
  ['Phải tuân thủ quy định về tốc độ tối đa trên từng cung đường.','Trên đường vắng có thể chạy với tốc độ tuỳ ý.','Tốc độ tối đa được quy định để bảo đảm an toàn, phải tuân thủ cả khi đường vắng.'],
  ['Xe chạy quá tốc độ khi va chạm thường gây hậu quả nặng nề hơn.','Hậu quả của va chạm không liên quan gì đến tốc độ của xe.','Tốc độ càng lớn thì lực va chạm càng mạnh.'],
  ['Người lái xe chạy nhanh có ít thời gian hơn để xử lí khi gặp chướng ngại vật.','Người lái xe chạy nhanh có nhiều thời gian hơn để xử lí khi gặp chướng ngại vật.','Cùng khoảng cách tới chướng ngại vật, tốc độ lớn thì thời gian tới nơi ngắn.']];
LT(11,'at','NB','ảnh hưởng của tốc độ trong an toàn giao thông',AT);
LT(11,'qd','TH','các quy định bảo đảm an toàn giao thông',[
  ['Các loại xe khác nhau có thể có tốc độ tối đa cho phép khác nhau.','Mọi loại xe đều có tốc độ tối đa cho phép như nhau.','Xe tải nặng, xe kéo rơ moóc khó dừng hơn nên tốc độ tối đa thấp hơn.'],
  ['Biển báo khoảng cách trên đường cao tốc giúp lái xe ước lượng khoảng cách với xe trước.','Biển báo khoảng cách trên đường cao tốc cho biết chiều dài của con đường.','Nhờ các biển này, lái xe giữ được khoảng cách an toàn.'],
  ['Trên đường cao tốc, tốc độ tối đa khi có mưa nhỏ hơn khi không có mưa.','Trên đường cao tốc, tốc độ tối đa khi có mưa lớn hơn khi không có mưa.','Mưa làm đường trơn, tầm nhìn kém nên phải chạy chậm hơn.'],
  ['Quy tắc “3 giây” dùng để ước tính khoảng cách an toàn với xe phía trước.','Quy tắc “3 giây” nghĩa là phải dừng xe 3 giây trước khi rẽ.','Khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).'],
  ['Gần trường học, khu đông dân cư thường quy định tốc độ thấp hơn.','Gần trường học, khu đông dân cư xe được phép chạy nhanh hơn.','Nơi đông người qua lại cần đi chậm để kịp xử lí.'],
  ['Người đi xe đạp cũng phải chú ý tốc độ để bảo đảm an toàn.','Quy tắc an toàn về tốc độ chỉ cần thiết với ô tô.','Đi xe đạp quá nhanh cũng có thể gây tai nạn.']]);
HD(11,{
  mua:['NB','Khi trời mưa, người lái xe cần','giảm tốc độ và giữ khoảng cách xa hơn với xe trước.',['tăng tốc độ để về nhà sớm.','đi sát xe trước để dễ quan sát.','giữ nguyên tốc độ như khi trời khô ráo.'],'Đường trơn làm xe khó dừng lại.'],
  bb:['NB','Biển báo tròn, viền đỏ, nền trắng, ở giữa ghi số 60 cho biết','tốc độ tối đa cho phép là 60 km/h.',['tốc độ tối thiểu là 60 km/h.','còn 60 km nữa là đến nơi.','khoảng cách an toàn là 60 m.'],'Đây là biển hạn chế tốc độ tối đa.'],
  gc:['TH','Trên đường cao tốc, biển báo ghi tốc độ tối đa 120 km/h khi trời không mưa và 100 km/h khi trời mưa vì khi mưa','đường trơn, tầm nhìn kém nên xe khó dừng kịp.',['xe chạy tốn nhiều xăng hơn.','động cơ xe yếu đi.','đường dài hơn.'],'Giảm tốc độ để có đủ thời gian, khoảng cách phanh.'],
  kc:['TH','Vì sao phải giữ khoảng cách an toàn giữa hai xe chạy nối nhau?','Để xe sau có đủ thời gian và khoảng cách phanh khi xe trước dừng đột ngột.',['Để xe sau chạy nhanh hơn xe trước.','Để tiết kiệm nhiên liệu cho xe trước.','Để giảm tiếng ồn của động cơ.'],'Từ lúc phát hiện đến lúc xe dừng hẳn, xe sau còn đi thêm một đoạn.'],
  hs:['TH','Việc làm nào của học sinh đi xe đạp là an toàn?','Đi đúng phần đường và giảm tốc độ khi qua ngã tư.',['Buông cả hai tay khi xuống dốc.','Đi dàn hàng ba trên đường.','Đạp thật nhanh để vượt đèn đỏ.'],'Phải tuân thủ luật giao thông và giữ tốc độ hợp lí.'],
  nn:['NB','Nguyên nhân nào sau đây làm tăng nguy cơ tai nạn giao thông?','Chạy quá tốc độ cho phép.',['Đi đúng làn đường.','Giữ khoảng cách an toàn.','Chấp hành tín hiệu đèn giao thông.'],'Chạy quá tốc độ thì khó xử lí kịp và va chạm mạnh hơn.'],
  ta:['TH','Xe tải nặng thường có tốc độ tối đa cho phép thấp hơn xe con vì xe tải nặng','khó dừng lại hơn khi phanh.',['có màu sơn tối hơn.','có ít bánh xe hơn.','chạy bằng nhiên liệu khác.'],'Xe càng nặng thì càng khó dừng nên phải chạy chậm hơn.']
});
const KCAT='Bảng khoảng cách an toàn tối thiểu giữa hai xe: 60 km/h: 35 m; trên 60 đến 80 km/h: 55 m; trên 80 đến 100 km/h: 70 m; trên 100 đến 120 km/h: 100 m.',kcat=v=>v===60?35:v<=80?55:v<=100?70:100;
BT(11,{
  q3:['NB',r=>{const m=r.pick([15,20,25,30]);return{d:`Theo quy tắc “3 giây”, khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s). Một ô tô chạy trên đường cao tốc với tốc độ ${m} m/s.`,h:'khoảng cách an toàn với xe phía trước',a:3*m,u:'m',w:[m/3,m+3,m],s:`${m}·3 = ${3*m} m.`}}],
  q3k:['TH',r=>{const [k,m]=r.pick([[54,15],[72,20],[90,25],[108,30]]);return{d:`Theo quy tắc “3 giây”, khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s). Một ô tô chạy trên đường cao tốc với tốc độ ${k} km/h.`,h:'khoảng cách an toàn với xe phía trước',a:3*m,u:'m',w:[3*k,k,m],s:`${k} km/h = ${m} m/s; ${m}·3 = ${3*m} m.`}}],
  bg:['TH',r=>{const v=r.pick([60,65,70,75,85,90,95,105,110,115]);return{d:`${KCAT} Một ô tô chạy với tốc độ ${v} km/h.`,h:'khoảng cách an toàn tối thiểu theo bảng',a:kcat(v),u:'m',w:[35,55,70,100].filter(x=>x!==kcat(v)),s:`${v} km/h ${v===60?'ứng với dòng 60 km/h':v<=80?'thuộc khoảng trên 60 đến 80 km/h':v<=100?'thuộc khoảng trên 80 đến 100 km/h':'thuộc khoảng trên 100 đến 120 km/h'}: ${kcat(v)} m.`}}],
  px:['VD',r=>{const [k,m]=r.pick([[36,10],[54,15],[72,20],[90,25]]),t=r.pick([.5,1,1.5,2]);return{d:`Người lái xe cần ${so(t)} s để đạp phanh kể từ lúc nhìn thấy chướng ngại vật. Trong thời gian đó, xe vẫn chạy với tốc độ ${k} km/h.`,h:'quãng đường xe đi được trong thời gian đó',a:m*t,u:'m',w:[k*t,m/t===m*t?2*m:m/t,m*t+10],s:`${k} km/h = ${m} m/s; s = ${m}·${so(t)} = ${so(m*t)} m.`}}],
  vuot:['VDC',r=>{const [s,t]=r.pick([[1,45],[1,40],[2,90],[1.5,60],[3,120],[2,80]]),k=s*3600/t,g=r.pick([50,60].filter(x=>x<k-1));return{d:`Trên cung đường có tốc độ tối đa cho phép ${g} km/h, một ô tô chạy ${so(s)} km hết ${t} s.`,h:'phần tốc độ ô tô đã vượt quá quy định',a:k-g,u:'km/h',w:[k,k-g+10,g-(k-g)],s:`v = ${so(s)} km : (${t}/3600) giờ = ${so(k)} km/h; vượt ${so(k)} − ${g} = ${so(k-g)} km/h.`}}],
  dung:['VD',r=>{const m=r.pick([10,12,15,20]),p=r.pick([12,15,20,25,30]);return{d:`Một xe đang chạy với tốc độ ${m} m/s. Sau khi nhìn thấy chướng ngại vật 1 s người lái mới đạp phanh, từ lúc phanh xe đi thêm ${p} m thì dừng.`,h:'quãng đường xe đi từ lúc người lái nhìn thấy chướng ngại vật đến khi dừng hẳn',a:m+p,u:'m',w:[p,m,m*p/10],s:`${m}·1 + ${p} = ${m+p} m.`}}]
});
NX(11,{
  tra:['TH',r=>{const v=r.pick([65,70,75,85,90,95,105,110,115]),x=kcat(v);return{q:`${KCAT} Ô tô chạy với tốc độ ${v} km/h cần giữ khoảng cách tối thiểu là`,a:`${x} m.`,w:[35,55,70,100].filter(y=>y!==x).map(y=>`${y} m.`),s:`Tra bảng với tốc độ ${v} km/h: ${x} m.`}}],
  bd:['TH',r=>{const T=[['Ô tô buýt',60],['Xe gắn máy',50],['Ô tô khách trên 30 chỗ',70],['Ô tô khách đến 30 chỗ',80]],L=r.shuffle(T),to=r.chance(.5),S=T.slice().sort((a,b)=>a[1]-b[1]),x=to?S[3]:S[0];return{q:`Một biển báo trên đường bộ không có dải phân cách cứng, ngoài khu vực đông dân cư ghi tốc độ tối đa: ${L.map(y=>`${y[0].toLowerCase()} ${y[1]} km/h`).join('; ')}. Loại xe nào có tốc độ tối đa cho phép ${to?'lớn':'nhỏ'} nhất?`,a:x[0]+'.',w:T.filter(y=>y!==x).map(y=>y[0]+'.'),s:`So sánh các số trên biển: ${x[1]} km/h là ${to?'lớn':'nhỏ'} nhất.`}}]
});
DEM(11,'dem1','TH','ảnh hưởng của tốc độ trong an toàn giao thông',AT);
DEM(11,'dem2','NB','an toàn giao thông',[
  ['Phải chấp hành tín hiệu đèn giao thông.','Khi vội có thể vượt đèn đỏ.','vượt đèn đỏ rất dễ gây tai nạn.'],
  ['Phải đi đúng làn đường, phần đường quy định.','Có thể đi ngược chiều nếu đường vắng.','đi ngược chiều là vi phạm và nguy hiểm.'],
  ['Khi chuyển hướng cần giảm tốc độ và báo hiệu.','Khi chuyển hướng cần tăng tốc độ cho nhanh.','phải giảm tốc độ, quan sát rồi mới chuyển hướng.'],
  ['Không được chạy quá tốc độ tối đa cho phép.','Chỉ cần đi đúng làn thì có thể chạy quá tốc độ.','phải tuân thủ cả quy định về tốc độ.'],
  ['Cần giữ khoảng cách an toàn với xe phía trước.','Nên bám sát xe phía trước để đi nhanh hơn.','bám sát thì không kịp phanh.']]);
DB(11,{
  d1:['TH',r=>{const [k,m]=r.pick([[72,20],[90,25],[108,30]]);return{d:`Một ô tô chạy trên đường cao tốc với tốc độ ${k} km/h. Theo quy tắc “3 giây”, khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).`,i:[
    [`Tốc độ của ô tô bằng ${m} m/s.`,`Tốc độ của ô tô bằng ${so(k*3.6)} m/s.`,`${k}/3,6 = ${m} m/s.`],
    [`Khoảng cách an toàn với xe phía trước khoảng ${3*m} m.`,`Khoảng cách an toàn với xe phía trước khoảng ${m} m.`,`${m}·3 = ${3*m} m.`],
    ['Nếu ô tô chạy nhanh hơn thì phải giữ khoảng cách lớn hơn.','Nếu ô tô chạy nhanh hơn thì có thể giữ khoảng cách nhỏ hơn.','Khoảng cách an toàn tỉ lệ thuận với tốc độ.'],
    ['Khi trời mưa, người lái xe cần giảm tốc độ.','Khi trời mưa, người lái xe không cần thay đổi tốc độ.','Đường trơn, tầm nhìn kém nên phải chạy chậm hơn.']]}}],
  d2:['VD',r=>{const [k,m]=r.pick([[36,10],[54,15],[72,20]]),p=r.pick([12,15,20,25]),d=r.pick([20,30,40,50].filter(x=>x!==m+p)),o=d<m+p;return{d:`Một xe chạy với tốc độ ${k} km/h thì người lái nhìn thấy một chướng ngại vật cách xe ${d} m. Sau 1 s người lái mới đạp phanh, từ lúc phanh xe đi thêm ${p} m thì dừng.`,i:[
    [`Trước khi phanh, xe đi thêm được ${m} m.`,`Trước khi phanh, xe đi thêm được ${k} m.`,`${k} km/h = ${m} m/s, trong 1 s xe đi ${m} m.`],
    [`Từ lúc nhìn thấy chướng ngại vật đến khi dừng, xe đi ${m+p} m.`,`Từ lúc nhìn thấy chướng ngại vật đến khi dừng, xe đi ${p} m.`,`${m} + ${p} = ${m+p} m.`],
    [`Xe ${o?'va vào':'dừng lại trước'} chướng ngại vật.`,`Xe ${o?'dừng lại trước':'va vào'} chướng ngại vật.`,`${m+p} m ${o?'>':'<'} ${d} m.`],
    ['Nếu xe chạy chậm hơn thì quãng đường xe đi trong 1 s trước khi phanh ngắn hơn.','Nếu xe chạy chậm hơn thì quãng đường xe đi trong 1 s trước khi phanh dài hơn.','s = v·t: v nhỏ hơn thì s nhỏ hơn.']]}}]
});
TA(11,{
  t1:['TH',()=>({d:'Trên đường cao tốc có biển ghi: tốc độ tối đa 120 km/h khi trời không mưa, 100 km/h khi trời mưa.',p:[
    ['Vì sao tốc độ tối đa khi trời mưa nhỏ hơn khi trời không mưa?',[['Trời mưa đường trơn nên quãng đường phanh dài hơn',.25],['Tầm nhìn kém nên cần chạy chậm để kịp xử lí',.25]]],
    ['Nêu hai việc học sinh cần làm để bảo đảm an toàn khi đi xe đạp đến trường.',[['Nêu được một việc đúng (ví dụ: đi đúng phần đường, chấp hành đèn tín hiệu)',.25],['Nêu được việc thứ hai (ví dụ: không phóng nhanh, giảm tốc độ khi qua ngã tư, khi trời mưa)',.25]]]]})],
  t2:['VD',r=>{const [k,m]=r.pick([[54,15],[72,20],[90,25],[108,30]]);return{d:`Một ô tô chạy trên đường cao tốc với tốc độ ${k} km/h. Theo quy tắc “3 giây”, khoảng cách an toàn (m) = tốc độ (m/s) × 3 (s).`,p:[
    ['Tính khoảng cách an toàn với xe phía trước.',[[`${k} km/h = ${m} m/s`,.25],[`Khoảng cách: ${m}·3 = ${3*m} m`,.25]]],
    ['Vì sao xe chạy càng nhanh thì càng phải giữ khoảng cách lớn với xe phía trước?',[['Trong thời gian người lái phản ứng, xe chạy nhanh đi được quãng đường dài hơn',.25],['Quãng đường từ lúc phanh đến khi dừng cũng dài hơn nên cần khoảng cách lớn để không va chạm',.25]]]]}}],
  t3:['VDC',r=>{const [k,m]=r.pick([[36,10],[54,15],[72,20]]),[k2,m2]=[[18,5],[36,10],[54,15]][[36,54,72].indexOf(k)],d=m*r.pick([2,3]);return{d:`Một ô tô chạy với tốc độ ${k} km/h thì người lái phát hiện một em nhỏ băng qua đường cách xe ${d} m.`,p:[
    ['Nếu không phanh, sau bao lâu xe tới chỗ em nhỏ?',[[`${k} km/h = ${m} m/s`,.25],[`t = ${d}/${m} = ${so(d/m)} s`,.25]]],
    [`Nếu xe chạy với tốc độ ${k2} km/h thì thời gian đó là bao nhiêu? Rút ra nhận xét về ảnh hưởng của tốc độ.`,[[`${k2} km/h = ${m2} m/s; t = ${d}/${m2} = ${tk(d/m2)?so(d/m2):'khoảng '+so(lam(d/m2,1))} s`,.25],['Tốc độ càng nhỏ thì người lái càng có nhiều thời gian để xử lí, càng an toàn',.25]]]]}}]
});
}
