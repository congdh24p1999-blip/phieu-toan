/* ================================================================
   Khoa học tự nhiên 9 (phần Sinh học) – Chương XII Di truyền nhiễm sắc thể (Bài 42 – 46), XIII Di truyền học với con người và đời sống (Bài 47, 48), XIV Tiến hoá (Bài 49 – 51), SGK Kết nối tri thức
   ================================================================ */
LY_G=9;
{
/* bộ nhiễm sắc thể 2n theo SGK, Bảng 42.1 */
const NST=[['người',46],['tinh tinh',48],['gà',78],['cà chua',24],['ruồi giấm',8],['đậu Hà Lan',14],['ngô',20],['lúa nước',24],['bắp cải',18]];
/* ---------------- Bài 42. Nhiễm sắc thể và bộ nhiễm sắc thể ---------------- */
KP(42,'ns','NB','nhiễm sắc thể',[
  ['Nhiễm sắc thể là cấu trúc mang gene nằm trong nhân tế bào.','Nhiễm sắc thể là cấu trúc dự trữ nước của tế bào.','Các gene xếp theo chiều dọc trên nhiễm sắc thể.'],
  ['Nhiễm sắc thể ở sinh vật nhân thực được cấu tạo từ DNA và protein histone.','Nhiễm sắc thể ở sinh vật nhân thực được cấu tạo từ lipid và tinh bột.','DNA quấn quanh protein histone tạo sợi nhiễm sắc.'],
  ['Mỗi nhiễm sắc thể kép gồm hai chromatid chị em gắn với nhau ở tâm động.','Mỗi nhiễm sắc thể kép gồm hai nhiễm sắc thể khác nguồn gốc gắn ở hai đầu.','Hai chromatid chị em được tạo ra từ một nhiễm sắc thể đơn.'],
  ['Trong tế bào sinh dưỡng, nhiễm sắc thể tồn tại thành từng cặp tương đồng.','Trong tế bào sinh dưỡng, mỗi nhiễm sắc thể chỉ có một chiếc.','Đó là bộ nhiễm sắc thể lưỡng bội 2n.'],
  ['Giao tử có bộ nhiễm sắc thể đơn bội (n).','Giao tử có bộ nhiễm sắc thể lưỡng bội (2n).','Số lượng giảm một nửa so với tế bào sinh dưỡng.'],
  ['Mỗi loài có bộ nhiễm sắc thể đặc trưng về số lượng, hình dạng, cấu trúc.','Mọi loài đều có số lượng nhiễm sắc thể bằng nhau.','Ví dụ: người 2n = 46, ruồi giấm 2n = 8.'],
  ['Số lượng nhiễm sắc thể không phản ánh trình độ tiến hoá của loài.','Loài có càng nhiều nhiễm sắc thể thì càng tiến hoá.','Gà có 2n = 78 nhưng không tiến hoá hơn người (2n = 46).']]);
NX(42,{sl:['NB',r=>{const [t,n]=r.pick(NST),k=r.int(0,1);return{q:k?`Bộ nhiễm sắc thể lưỡng bội của ${t} là 2n = ${n}. Số nhiễm sắc thể trong giao tử của loài này là`:`Giao tử của ${t} có n = ${n/2} nhiễm sắc thể. Bộ nhiễm sắc thể lưỡng bội của loài này là`,a:k?`${n/2}.`:`2n = ${n}.`,w:(k?[n,2*n,n/4===Math.floor(n/4)?n/4:n/2+2,n/2+1]:[n/2,2*n,n+2]).map(x=>k?`${x}.`:`2n = ${x}.`),s:`Giao tử có bộ nhiễm sắc thể n = ${n}/2 = ${n/2}.`}}]});
BT(42,{cap:['NB',r=>{const [t,n]=r.pick(NST);return{d:`Tế bào sinh dưỡng của ${t} có 2n = ${n} nhiễm sắc thể.`,h:'số cặp nhiễm sắc thể tương đồng',a:n/2,u:'cặp',w:[n,2*n,n/2+1],s:`${n} : 2 = ${n/2} cặp.`}}]});
HD(42,{
  ki:['NB','Hình dạng nhiễm sắc thể quan sát được rõ nhất ở kì nào của quá trình phân bào?','Kì giữa.',['Kì trung gian.','Kì cuối.','Kì đầu, khi màng nhân mới tan.'],'Ở kì giữa, nhiễm sắc thể co xoắn cực đại, tập trung ở mặt phẳng xích đạo.'],
  tb:['TH','Trong thực hành quan sát tiêu bản nhiễm sắc thể, nên chọn vật kính theo thứ tự nào sau đây?','Vật kính 10x trước, sau đó chuyển sang vật kính có độ phóng đại lớn hơn.',['Vật kính 100x trước, sau đó chuyển sang 10x.','Chỉ dùng kính lúp cầm tay.','Dùng vật kính nào trước cũng được, không cần chỉnh nét.'],'Độ phóng đại nhỏ giúp tìm vị trí tế bào cần quan sát.']
});
CTL(42,{bb:['TH','Ở ruồi giấm, bộ nhiễm sắc thể lưỡng bội 2n = 8.',[
  ['Phân biệt bộ nhiễm sắc thể lưỡng bội và bộ nhiễm sắc thể đơn bội.',[['Lưỡng bội (2n): các nhiễm sắc thể tồn tại thành cặp tương đồng, có ở tế bào sinh dưỡng.',.25],['Đơn bội (n): chỉ có một chiếc của mỗi cặp, có ở giao tử.',.25]]],
  ['Cho biết số nhiễm sắc thể trong tế bào da, tế bào trứng của ruồi giấm và hợp tử của loài này.',[['Tế bào da: 8; tế bào trứng: 4.',.25],['Hợp tử: 8.',.25]]]]]});
/* ---------------- Bài 43. Nguyên phân và giảm phân ---------------- */
KP(43,'np','NB','nguyên phân và giảm phân',[
  ['Nguyên phân tạo ra hai tế bào con có bộ nhiễm sắc thể giống nhau và giống tế bào mẹ.','Nguyên phân tạo ra bốn tế bào con có số nhiễm sắc thể giảm một nửa.','Bốn tế bào con với n nhiễm sắc thể là kết quả của giảm phân.'],
  ['Giảm phân tạo ra bốn tế bào con có số nhiễm sắc thể giảm một nửa so với tế bào mẹ.','Giảm phân tạo ra hai tế bào con có bộ nhiễm sắc thể giống tế bào mẹ.','Đó là kết quả của nguyên phân.'],
  ['Giảm phân gồm hai lần phân bào liên tiếp nhưng nhiễm sắc thể chỉ nhân đôi một lần.','Giảm phân gồm một lần phân bào và nhiễm sắc thể nhân đôi hai lần.','Vì vậy số nhiễm sắc thể giảm đi một nửa.'],
  ['Nguyên phân xảy ra ở tế bào sinh dưỡng và tế bào sinh dục sơ khai.','Nguyên phân chỉ xảy ra ở tế bào sinh dục giai đoạn chín.','Tế bào sinh dục giai đoạn chín thực hiện giảm phân.'],
  ['Giảm phân và thụ tinh tạo ra các biến dị tổ hợp ở loài sinh sản hữu tính.','Nguyên phân tạo ra các biến dị tổ hợp ở loài sinh sản vô tính.','Trong giảm phân, các cặp gene phân li và tổ hợp lại.'],
  ['Nguyên phân, giảm phân và thụ tinh giúp duy trì bộ nhiễm sắc thể đặc trưng của loài.','Giảm phân làm số nhiễm sắc thể của loài giảm một nửa sau mỗi thế hệ.','Thụ tinh khôi phục lại bộ nhiễm sắc thể 2n.']]);
BG(43,'ss',['TH','TH'],{b:'Đặc điểm nào sau đây chỉ có ở #?',a:'Đặc điểm “#” là của quá trình nào sau đây?',c:'nguyên phân, giảm phân, thụ tinh, tái bản',p:'Đặc điểm “#” là của @'},[
  ['từ một tế bào mẹ tạo hai tế bào con giống hệt mẹ','nguyên phân'],['từ một tế bào mẹ (2n) tạo bốn tế bào con (n)','giảm phân'],['giao tử đực kết hợp với giao tử cái tạo thành hợp tử','thụ tinh'],['một phân tử DNA tạo ra hai phân tử DNA giống nhau','tái bản DNA']]);
BT(43,{
  tb:[['TH','TH'],r=>{const a=r.int(1,5),k=r.int(2,5);return{d:`Có ${a} tế bào sinh dưỡng cùng nguyên phân liên tiếp ${k} lần.`,h:'tổng số tế bào con được tạo thành',a:a*2**k,u:'',w:[a*2*k,2**k+a,a*2**(k+1)],s:`${a} · 2${sup(k)} = ${a*2**k}.`}}],
  ns:['VD',r=>{const [t,n]=r.pick(NST.filter(x=>x[1]<50)),k=r.int(2,4);return{d:`Một tế bào sinh dưỡng của ${t} (2n = ${n}) nguyên phân liên tiếp ${k} lần.`,h:'tổng số nhiễm sắc thể trong các tế bào con (ở trạng thái chưa nhân đôi)',a:n*2**k,u:'',w:[n*k,n*2**(k-1),n*2*k],s:`Số tế bào con: 2${sup(k)} = ${2**k}; tổng số nhiễm sắc thể: ${2**k} · ${n} = ${so(n*2**k)}.`}}],
  mt:['VDC',r=>{const [t,n]=r.pick(NST.filter(x=>x[1]<50)),k=r.int(2,4);return{d:`Một tế bào của ${t} (2n = ${n}) nguyên phân liên tiếp ${k} lần.`,h:'số nhiễm sắc thể đơn môi trường nội bào cung cấp',a:n*(2**k-1),u:'',w:[n*2**k,n*(2**k+1),n*k],s:`${n} · (2${sup(k)} − 1) = ${so(n*(2**k-1))}.`}}],
  tt:['TH',r=>{const a=r.int(5,60);return{d:`Có ${a} tế bào sinh tinh giảm phân bình thường.`,h:'số tinh trùng được tạo ra',a:4*a,u:'',w:[a,2*a,8*a],s:`Mỗi tế bào sinh tinh tạo 4 tinh trùng: ${a} · 4 = ${4*a}.`}}],
  tr:['VD',r=>{const a=r.int(5,60);return{d:`Có ${a} tế bào sinh trứng giảm phân bình thường.`,h:'số trứng được tạo ra',a,u:'',w:[4*a,2*a,3*a],s:`Mỗi tế bào sinh trứng chỉ tạo 1 trứng (và 3 thể cực): ${a} trứng.`}}]
});
CH(43,{ud:['VD',[
  ['Nuôi cấy mô thực vật tạo ra nhiều cây con giống nhau là ứng dụng của','nguyên phân',['giảm phân','thụ tinh','đột biến gene'],'Các tế bào con giống tế bào mẹ về bộ nhiễm sắc thể.'],
  ['Vết thương ở da liền lại nhờ quá trình nào sau đây?','nguyên phân của các tế bào da',['giảm phân của các tế bào da','thụ tinh','dịch mã trong hồng cầu'],'Nguyên phân tạo tế bào mới thay thế tế bào bị tổn thương.'],
  ['Các con sinh ra từ cùng cặp bố mẹ (trừ sinh đôi cùng trứng) không giống hệt nhau chủ yếu do','giảm phân tạo giao tử khác nhau và thụ tinh kết hợp ngẫu nhiên',['nguyên phân tạo các tế bào khác nhau','bố mẹ thay đổi kiểu gene','thức ăn khác nhau'],'Tạo ra nhiều biến dị tổ hợp.']]]});
DB(43,{gp:['VD',r=>{const [t,n]=r.pick(NST);return{d:`Một tế bào sinh tinh của một loài có 2n = ${n} giảm phân bình thường.`,i:[['Kết quả tạo ra 4 tinh trùng.','Kết quả tạo ra 2 tinh trùng.','Một tế bào sinh tinh qua hai lần phân bào tạo 4 tế bào con.'],[`Mỗi tinh trùng có ${n/2} nhiễm sắc thể.`,`Mỗi tinh trùng có ${n} nhiễm sắc thể.`,`n = ${n} : 2 = ${n/2}.`],['Nhiễm sắc thể nhân đôi một lần trước giảm phân I.','Nhiễm sắc thể nhân đôi hai lần trong quá trình này.','Nhân đôi một lần, phân chia hai lần.'],[`Hợp tử tạo thành khi tinh trùng này kết hợp với trứng bình thường có ${n} nhiễm sắc thể.`,`Hợp tử tạo thành khi tinh trùng này kết hợp với trứng bình thường có ${n/2} nhiễm sắc thể.`,`${n/2} + ${n/2} = ${n}.`]]}}]});
TA(43,{tn:['VD',r=>{const [t,n]=r.pick(NST.filter(x=>x[1]<50)),k=r.int(3,5);return{d:`Một tế bào sinh dưỡng của ${t} (2n = ${n}) nguyên phân liên tiếp ${k} lần.`,p:[['Tính số tế bào con và số nhiễm sắc thể trong mỗi tế bào con.',[[`Số tế bào con: 2${sup(k)} = ${2**k}.`,.25],[`Mỗi tế bào con có ${n} nhiễm sắc thể.`,.25]]],['Nêu hai điểm khác nhau giữa nguyên phân và giảm phân.',[['Nguyên phân gồm một lần phân bào, tạo 2 tế bào con; giảm phân gồm hai lần phân bào, tạo 4 tế bào con.',.25],['Tế bào con của nguyên phân có 2n nhiễm sắc thể, giống tế bào mẹ; của giảm phân có n nhiễm sắc thể, khác nhau.',.25]]]]}}]});
CTL(43,{mq:['TH','Bộ nhiễm sắc thể của mỗi loài sinh sản hữu tính được duy trì ổn định qua các thế hệ.',[
  ['Trình bày vai trò của nguyên phân, giảm phân và thụ tinh trong việc duy trì bộ nhiễm sắc thể của loài.',[['Giảm phân tạo giao tử có bộ nhiễm sắc thể n.',.25],['Thụ tinh kết hợp hai giao tử n tạo hợp tử 2n.',.25],['Nguyên phân giúp hợp tử phát triển thành cơ thể, mọi tế bào sinh dưỡng đều có 2n nhiễm sắc thể.',.25]]],
  ['Lấy một ví dụ ứng dụng nguyên phân trong thực tiễn.',[['Nuôi cấy mô, giâm cành, chiết cành để nhân nhanh giống cây trồng.',.25]]]]]});
/* ---------------- Bài 44. Nhiễm sắc thể giới tính và cơ chế xác định giới tính ---------------- */
KP(44,'gt','NB','nhiễm sắc thể giới tính và cơ chế xác định giới tính',[
  ['Ở người, nữ có cặp nhiễm sắc thể giới tính XX, nam có cặp XY.','Ở người, nữ có cặp nhiễm sắc thể giới tính XY, nam có cặp XX.','Nữ giới: 44A + XX; nam giới: 44A + XY.'],
  ['Trong tế bào sinh dưỡng của người có 22 cặp nhiễm sắc thể thường và 1 cặp nhiễm sắc thể giới tính.','Trong tế bào sinh dưỡng của người có 23 cặp nhiễm sắc thể đều là nhiễm sắc thể giới tính.','Tổng cộng 23 cặp.'],
  ['Ở chim, con đực có cặp ZZ, con cái có cặp ZW.','Ở chim, con đực có cặp ZW, con cái có cặp ZZ.','Ngược với người: con cái ở chim cho hai loại trứng.'],
  ['Ở người, con trai hay con gái phụ thuộc vào tinh trùng mang X hay Y thụ tinh với trứng.','Ở người, con trai hay con gái chỉ do người mẹ quyết định.','Trứng của mẹ luôn mang X.'],
  ['Giới tính của sinh vật còn chịu ảnh hưởng của hormone và môi trường ngoài.','Giới tính của mọi sinh vật chỉ phụ thuộc nhiễm sắc thể, không yếu tố nào ảnh hưởng được.','Ví dụ: nhiệt độ ấp trứng ảnh hưởng đến giới tính của rùa con.'],
  ['Ở loài ong mật, con đực phát triển từ trứng không được thụ tinh.','Ở loài ong mật, con đực phát triển từ trứng được thụ tinh.','Ong đực có bộ nhiễm sắc thể đơn bội (n).']]);
CH(44,{
  tt:['TH',[
    ['Trong phép lai XX × XY ở người, theo lí thuyết tỉ lệ con trai : con gái là','1 : 1',['3 : 1','1 : 2','2 : 1'],'Bố cho hai loại tinh trùng X và Y với tỉ lệ bằng nhau.'],
    ['Giao tử nào sau đây được tạo ra từ cơ thể nam giới bình thường?','22A + X và 22A + Y',['44A + XY','chỉ 22A + X','chỉ 22A + Y'],'Cặp XY phân li tạo hai loại tinh trùng.'],
    ['Tế bào trứng bình thường của người có bộ nhiễm sắc thể là','22A + X',['22A + Y','44A + XX','44A + XY'],'Nữ XX chỉ tạo một loại trứng mang X.']]],
  ud:['VD',[
    ['Hiểu biết về cơ chế xác định giới tính giúp người chăn nuôi','điều chỉnh tỉ lệ đực, cái phù hợp mục đích sản xuất',['làm mọi vật nuôi đều có cặp XY','làm vật nuôi không cần sinh sản','tăng số nhiễm sắc thể của vật nuôi'],'Ví dụ: tạo nhiều bê cái để lấy sữa, nhiều tằm đực để lấy tơ.'],
    ['Lựa chọn giới tính thai nhi bị nghiêm cấm vì','gây mất cân bằng giới tính, ảnh hưởng xấu đến xã hội',['làm giảm số nhiễm sắc thể của người','làm trẻ sinh ra không có nhiễm sắc thể giới tính','không thể xác định được giới tính thai nhi'],'Mất cân bằng giới tính dẫn đến nhiều hệ luỵ xã hội.']]]
});
BT(44,{th:['TH',r=>{const N=r.int(4,30)*20;return{d:`Trong một đàn vật nuôi có cơ chế xác định giới tính XX (cái), XY (đực), dự kiến có ${N} con non được sinh ra.`,h:'theo lí thuyết, số con đực',a:N/2,u:'con',w:[N/4,N*3/4,N],s:`Tỉ lệ đực : cái là 1 : 1 nên số con đực: ${N} : 2 = ${N/2}.`}}]});
CTL(44,{cc:['VD','Trong một gia đình đã có hai con gái, người chồng trách vợ không sinh được con trai.',[
  ['Viết sơ đồ minh hoạ cơ chế xác định giới tính ở người.',[['P: XX (mẹ) × XY (bố); G: X; X, Y.',.25],['F<sub>1</sub>: 1 XX (con gái) : 1 XY (con trai).',.25]]],
  ['Người chồng nói như vậy có đúng không? Vì sao?',[['Không đúng.',.25],['Mẹ chỉ cho trứng mang X; con trai hay con gái phụ thuộc vào tinh trùng mang Y hay X của bố, sự kết hợp là ngẫu nhiên.',.25]]]]]});
/* ---------------- Bài 45. Di truyền liên kết ---------------- */
KP(45,'lk','NB','di truyền liên kết',[
  ['Di truyền liên kết là hiện tượng các gene cùng nằm trên một nhiễm sắc thể có xu hướng di truyền cùng nhau.','Di truyền liên kết là hiện tượng các gene nằm trên các nhiễm sắc thể khác nhau luôn di truyền cùng nhau.','Các gene trên các nhiễm sắc thể khác nhau thì phân li độc lập.'],
  ['Morgan phát hiện hiện tượng di truyền liên kết khi nghiên cứu ruồi giấm.','Mendel phát hiện hiện tượng di truyền liên kết khi nghiên cứu ruồi giấm.','Mendel nghiên cứu trên đậu Hà Lan.'],
  ['Trong thí nghiệm của Morgan, tính trạng thân xám luôn di truyền cùng cánh dài.','Trong thí nghiệm của Morgan, tính trạng thân xám luôn di truyền cùng cánh cụt.','Thân đen di truyền cùng cánh cụt.'],
  ['Di truyền liên kết đảm bảo sự di truyền bền vững của từng nhóm tính trạng.','Di truyền liên kết luôn tạo ra rất nhiều biến dị tổ hợp.','Liên kết gene hạn chế sự xuất hiện biến dị tổ hợp.'],
  ['Trong chọn giống, người ta vận dụng di truyền liên kết để chọn nhóm tính trạng tốt đi cùng nhau.','Di truyền liên kết không có ứng dụng gì trong chọn giống.','Có thể chuyển các gene tốt vào cùng một nhiễm sắc thể.']]);
CH(45,{ss:['TH',[
  ['Cho ruồi đực F<sub>1</sub> thân xám, cánh dài (dị hợp hai cặp gene liên kết) lai phân tích, Morgan thu được tỉ lệ kiểu hình','1 thân xám, cánh dài : 1 thân đen, cánh cụt',['1 : 1 : 1 : 1','9 : 3 : 3 : 1','3 thân xám, cánh dài : 1 thân đen, cánh cụt'],'Ruồi đực F<sub>1</sub> chỉ cho hai loại giao tử vì các gene liên kết.'],
  ['Điểm khác nhau cơ bản giữa di truyền liên kết và phân li độc lập là','vị trí các cặp gene: cùng nằm trên một cặp hay trên các cặp nhiễm sắc thể khác nhau',['số lượng cá thể con','loài sinh vật nghiên cứu','thời gian sinh trưởng của loài'],'Vị trí gene quyết định cách phân li khi giảm phân.'],
  ['Khi lai phân tích cơ thể dị hợp hai cặp gene, dấu hiệu cho thấy hai cặp gene liên kết hoàn toàn là đời con có','2 loại kiểu hình, tỉ lệ 1 : 1',['4 loại kiểu hình, tỉ lệ 1 : 1 : 1 : 1','1 loại kiểu hình','4 loại kiểu hình, tỉ lệ 9 : 3 : 3 : 1'],'Phân li độc lập cho 4 loại kiểu hình tỉ lệ bằng nhau.']]]});
DT(45,{mg:['VD','Ở ruồi giấm, thân xám (B) trội so với thân đen (b), cánh dài (V) trội so với cánh cụt (v). Lai ruồi thuần chủng thân xám, cánh dài với thân đen, cánh cụt được F<sub>1</sub>; cho ruồi đực F<sub>1</sub> lai với ruồi cái thân đen, cánh cụt thu được 1 thân xám, cánh dài : 1 thân đen, cánh cụt.',[
  ['Ruồi F<sub>1</sub> có kiểu hình thân xám, cánh dài.','Ruồi F<sub>1</sub> có kiểu hình thân đen, cánh dài.','F<sub>1</sub> mang tính trạng trội.'],
  ['Ruồi đực F<sub>1</sub> chỉ tạo hai loại giao tử.','Ruồi đực F<sub>1</sub> tạo bốn loại giao tử với tỉ lệ bằng nhau.','Ruồi cái đồng hợp lặn chỉ cho một loại giao tử, đời con có hai loại kiểu hình.'],
  ['Gene quy định màu thân và gene quy định chiều dài cánh cùng nằm trên một nhiễm sắc thể.','Gene quy định màu thân và gene quy định chiều dài cánh nằm trên hai cặp nhiễm sắc thể khác nhau.','Nếu khác cặp, tỉ lệ sẽ là 1 : 1 : 1 : 1.'],
  ['Phép lai giữa ruồi đực F<sub>1</sub> và ruồi thân đen, cánh cụt là phép lai phân tích.','Phép lai giữa ruồi đực F<sub>1</sub> và ruồi thân đen, cánh cụt là phép lai giữa hai dòng thuần chủng.','Lai với cơ thể mang tính trạng lặn.']]]});
CTL(45,{pb:['VD','Cho cơ thể dị hợp hai cặp gene lai phân tích.',[
  ['Nêu tỉ lệ kiểu hình đời con khi hai cặp gene phân li độc lập và khi hai cặp gene liên kết hoàn toàn.',[['Phân li độc lập: 1 : 1 : 1 : 1 (4 loại kiểu hình).',.25],['Liên kết hoàn toàn: 1 : 1 (2 loại kiểu hình).',.25]]],
  ['Giải thích sự khác nhau và nêu một ý nghĩa của di truyền liên kết.',[['Phân li độc lập: cơ thể dị hợp cho 4 loại giao tử; liên kết hoàn toàn: các gene trên cùng nhiễm sắc thể đi cùng nhau nên chỉ cho 2 loại giao tử.',.25],['Ý nghĩa: giúp nhóm tính trạng tốt luôn di truyền cùng nhau, có lợi cho chọn giống.',.25]]]]]});
/* ---------------- Bài 46. Đột biến nhiễm sắc thể ---------------- */
KP(46,'db','NB','đột biến nhiễm sắc thể',[
  ['Đột biến nhiễm sắc thể là những biến đổi về cấu trúc hoặc số lượng nhiễm sắc thể.','Đột biến nhiễm sắc thể là sự thay thế một cặp nucleotide trong gene.','Thay thế một cặp nucleotide là đột biến gene.'],
  ['Đột biến cấu trúc nhiễm sắc thể gồm mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn.','Đột biến cấu trúc nhiễm sắc thể gồm thể lệch bội và thể đa bội.','Lệch bội, đa bội là đột biến số lượng.'],
  ['Đột biến lệch bội làm thay đổi số lượng nhiễm sắc thể ở một hoặc một số cặp tương đồng.','Đột biến lệch bội làm tăng đều số lượng ở tất cả các cặp nhiễm sắc thể.','Tăng đều ở tất cả các cặp là đa bội.'],
  ['Bộ nhiễm sắc thể 3n là của cơ thể tam bội.','Bộ nhiễm sắc thể 2n + 1 là của cơ thể tam bội.','2n + 1 là thể lệch bội.'],
  ['Thể đa bội ở thực vật thường có cơ quan sinh dưỡng to, sinh trưởng khoẻ.','Thể đa bội ở thực vật luôn nhỏ và yếu hơn thể lưỡng bội.','Tế bào lớn, tổng hợp chất hữu cơ mạnh.'],
  ['Người có ba nhiễm sắc thể số 21 thì mắc hội chứng Down.','Người chỉ có một nhiễm sắc thể số 21 thì mắc hội chứng Down.','Bộ nhiễm sắc thể là 2n + 1 = 47.']]);
NX(46,{ct:['TH',r=>{const [D,a,s]=r.pick([['ABDE•FGH','Mất đoạn.','Mất đoạn C.'],['ABCBCDE•FGH','Lặp đoạn.','Đoạn BC lặp lại hai lần.'],['ADCBE•FGH','Đảo đoạn.','Đoạn BCD bị đảo thành DCB.'],['MNOCDE•FGH','Chuyển đoạn.','Đoạn MNO từ nhiễm sắc thể khác chuyển đến thay đoạn AB.']]),A=['Mất đoạn.','Lặp đoạn.','Đảo đoạn.','Chuyển đoạn.'];return{q:`Một nhiễm sắc thể ban đầu có trình tự các đoạn ABCDE•FGH (• là tâm động). Sau đột biến, trình tự là ${D}. Đây là dạng đột biến nào sau đây?`,a,w:A.filter(x=>x!==a),s}}]});
BT(46,{
  lb:[['TH','TH'],r=>{const [t,n]=r.pick(NST),[k,d]=r.pick([['có thêm một chiếc ở một cặp (2n + 1)',1],['thiếu một chiếc ở một cặp (2n − 1)',-1]]);return{d:`Loài ${t} có 2n = ${n}. Một thể đột biến lệch bội ${k}.`,h:'số nhiễm sắc thể trong tế bào sinh dưỡng của thể đột biến này',a:n+d,u:'',w:[n-d,n,n/2+d],s:`${n} ${d>0?'+':MINUS} 1 = ${n+d}.`}},'tln'],
  db:['VD',r=>{const [t,n]=r.pick(NST.filter(x=>!['người','tinh tinh','gà'].includes(x[0]))),k=r.pick([3,4]);return{d:`Loài ${t} có 2n = ${n}.`,h:`số nhiễm sắc thể trong tế bào sinh dưỡng của thể ${k===3?'tam bội (3n)':'tứ bội (4n)'} thuộc loài này`,a:n/2*k,u:'',w:[n*k,n+k,n/2*(k===3?4:3)],s:`n = ${n/2}; ${k}n = ${k} · ${n/2} = ${n/2*k}.`}}]
});
CH(46,{ud:['VD',[
  ['Dưa hấu tam bội (3n) được ưa chuộng vì','quả to, ngọt, không hạt',['có nhiều hạt','cây nhỏ hơn bình thường','không cần ánh sáng'],'Thể tam bội thường không tạo giao tử bình thường nên không có hạt.'],
  ['Đột biến lệch bội ở người thường gây hậu quả nặng nề vì','làm mất cân bằng hệ gene',['làm tăng đều tất cả các gene','không ảnh hưởng đến gene','chỉ làm thay đổi một nucleotide'],'Nhiều gene trên nhiễm sắc thể thừa hoặc thiếu cùng lúc.'],
  ['Để thu được cây dâu tằm có lá to, nhiều lá, người ta thường tạo giống','tam bội',['đơn bội','lệch bội 2n − 1','mất đoạn nhiễm sắc thể'],'Thể tam bội có cơ quan sinh dưỡng lớn.']]]});
CTL(46,{ss:['TH','Đột biến nhiễm sắc thể gồm đột biến cấu trúc và đột biến số lượng.',[
  ['Phân biệt đột biến lệch bội và đột biến đa bội. Mỗi loại cho một ví dụ.',[['Lệch bội: thay đổi số lượng ở một hoặc một số cặp nhiễm sắc thể, ví dụ hội chứng Down (2n + 1).',.25],['Đa bội: tăng đều số lượng ở tất cả các cặp, ví dụ chuối 3n, dưa hấu 3n.',.25]]],
  ['Nêu một ý nghĩa và một tác hại của đột biến nhiễm sắc thể.',[['Ý nghĩa: tạo giống cây trồng năng suất cao, cung cấp nguyên liệu cho tiến hoá, chọn giống.',.25],['Tác hại: gây bệnh, hội chứng di truyền, giảm sức sống, vô sinh.',.25]]]]]});
/* ---------------- Bài 47. Di truyền học với con người ---------------- */
KP(47,'ng','NB','di truyền học với con người',[
  ['Thừa một nhiễm sắc thể số 21 gây ra hội chứng Down.','Thiếu một nhiễm sắc thể giới tính X gây ra hội chứng Down.','Thiếu một nhiễm sắc thể X là hội chứng Turner.'],
  ['Hội chứng Turner thường do thiếu một nhiễm sắc thể giới tính X.','Thừa một nhiễm sắc thể số 21 gây ra hội chứng Turner.','Người bệnh có bề ngoài là nữ, thường không có con.'],
  ['Bệnh bạch tạng là bệnh di truyền do đột biến gene.','Bệnh bạch tạng là bệnh lây do vi khuẩn.','Người bệnh có da, tóc trắng, mắt nhạt màu.'],
  ['Luật Hôn nhân và gia đình cấm kết hôn giữa những người có họ trong phạm vi ba đời.','Luật Hôn nhân và gia đình khuyến khích kết hôn giữa những người có họ hàng gần.','Kết hôn gần làm tăng khả năng biểu hiện bệnh do gene lặn.'],
  ['Chất phóng xạ, thuốc trừ sâu, thuốc diệt cỏ có thể làm tăng tần số đột biến ở người.','Chất phóng xạ, thuốc trừ sâu giúp giảm tần số đột biến ở người.','Đây là các tác nhân gây bệnh di truyền.'],
  ['Phụ nữ sinh con sau 35 tuổi có nguy cơ sinh con mắc hội chứng Down cao hơn.','Tuổi của mẹ không liên quan đến nguy cơ sinh con mắc hội chứng Down.','Tuổi mẹ càng cao, sự phân li nhiễm sắc thể càng dễ rối loạn.']]);
PL(47,'bt',['TH','TH'],{n:'Trường hợp',p:'là bệnh, tật hoặc hội chứng di truyền',g:'Bệnh, tật di truyền do đột biến gene hoặc đột biến nhiễm sắc thể'},['hội chứng Down','bệnh bạch tạng','tật thừa ngón tay','câm điếc bẩm sinh','hội chứng Turner'],['bệnh cúm','bệnh lao phổi','bệnh sốt rét','bệnh sởi','bệnh tả']);
CH(47,{ud:['VD',[
  ['Bố và mẹ đều bình thường nhưng sinh con bị bạch tạng (do gene lặn a trên nhiễm sắc thể thường). Kiểu gene của bố mẹ là','Aa × Aa',['AA × AA','AA × Aa','AA × aa'],'Con aa nhận một allele a từ mỗi bên, bố mẹ bình thường nên đều là Aa.'],
  ['Kết hôn gần huyết thống dễ sinh con mắc bệnh di truyền vì','các gene lặn có hại dễ gặp nhau ở thể đồng hợp',['làm xuất hiện nhiễm sắc thể mới','làm giảm số nhiễm sắc thể của con','làm mọi gene lặn biến mất'],'Người cùng huyết thống dễ mang cùng gene lặn có hại.'],
  ['Biện pháp nào sau đây giúp hạn chế bệnh, tật di truyền ở người?','bảo vệ môi trường, khám sức khoẻ và tư vấn trước khi sinh con',['kết hôn gần huyết thống','sinh con sau 40 tuổi','sử dụng nhiều thuốc trừ sâu'],'Hạn chế tác nhân đột biến và phát hiện sớm nguy cơ.']]]});
BT(47,{xs:['VD',r=>{const [x,p,t]=r.pick([['Aa × Aa',25,'1/4 aa'],['Aa × aa',50,'1/2 aa']]),k=r.int(0,1);return{d:`Bệnh bạch tạng ở người do allele lặn a trên nhiễm sắc thể thường gây ra, allele A quy định bình thường. Một cặp vợ chồng có kiểu gene ${x}.`,h:`xác suất sinh con ${k?'không bị bệnh':'bị bệnh'}`,a:k?100-p:p,u:'%',w:[25,75,50,100,12.5].filter(z=>z!==(k?100-p:p)),s:`${x} cho ${t}, tức ${p}% con bị bệnh${k?`, ${100-p}% con không bị bệnh`:''}.`}}]});
CTL(47,{hn:['VDC','Bệnh câm điếc bẩm sinh do gene lặn d trên nhiễm sắc thể thường quy định, D quy định bình thường. Một cặp vợ chồng bình thường có con đầu lòng bị câm điếc bẩm sinh.',[
  ['Xác định kiểu gene của cặp vợ chồng và xác suất sinh con thứ hai bị bệnh.',[['Con bị bệnh dd nhận d từ cả bố và mẹ, bố mẹ bình thường nên đều có kiểu gene Dd.',.25],['Dd × Dd → 1/4 dd: xác suất con thứ hai bị bệnh là 25%.',.25]]],
  ['Vì sao pháp luật cấm kết hôn giữa những người có họ trong phạm vi ba đời?',[['Người cùng huyết thống dễ mang cùng gene lặn có hại.',.25],['Khi kết hôn, con dễ nhận hai gene lặn này, tỉ lệ mắc bệnh, tật di truyền tăng.',.25]]]]]});
/* ---------------- Bài 48. Ứng dụng công nghệ di truyền vào đời sống ---------------- */
KP(48,'cn','NB','ứng dụng công nghệ di truyền',[
  ['Cây trồng biến đổi gene được tạo ra bằng cách chuyển gene mong muốn vào hệ gene của cây.','Cây trồng biến đổi gene được tạo ra bằng cách tưới nhiều phân bón.','Gene đích được cài vào thể truyền (vector) rồi đưa vào tế bào cây.'],
  ['Plasmid thường được dùng làm thể truyền (vector) trong công nghệ di truyền.','Ribosome thường được dùng làm thể truyền (vector) trong công nghệ di truyền.','Plasmid là phân tử DNA nhỏ, dạng vòng ở vi khuẩn.'],
  ['Vi khuẩn mang gene insulin của người được dùng để sản xuất insulin chữa bệnh tiểu đường.','Insulin chữa bệnh tiểu đường chỉ có thể lấy trực tiếp từ người hiến tặng.','Nhờ công nghệ di truyền, insulin được sản xuất với lượng lớn.'],
  ['Phân tích DNA giúp xác định huyết thống và truy tìm tội phạm.','Phân tích DNA không có ứng dụng gì trong pháp y.','Hệ gene của mỗi người có tính đặc trưng.'],
  ['Có thể tạo vi khuẩn biến đổi gene phân giải dầu tràn để làm sạch môi trường.','Vi khuẩn biến đổi gene chỉ gây ô nhiễm, không dùng được để làm sạch môi trường.','Vi khuẩn này tổng hợp enzyme phân giải chất ô nhiễm.'],
  ['Ứng dụng công nghệ di truyền cần tuân thủ các quy định về an toàn sinh học và đạo đức sinh học.','Ứng dụng công nghệ di truyền không cần tuân theo quy định nào.','Nhân bản vô tính người là hành vi bị phản đối.']]);
BG(48,'lv',['TH','TH'],{a:'Thành tựu “#” thuộc lĩnh vực ứng dụng nào sau đây của công nghệ di truyền?',b:'Thành tựu nào sau đây của công nghệ di truyền thuộc lĩnh vực #?',c:'ứng dụng của công nghệ di truyền',p:'Thành tựu “#” thuộc lĩnh vực @'},[
  ['tạo giống bông kháng sâu','nông nghiệp'],['sản xuất vaccine mRNA phòng COVID-19','y tế'],['so sánh dấu vết DNA ở hiện trường với nghi phạm','pháp y'],['dùng vi khuẩn chuyển gene phân giải xăng dầu bị rò rỉ','làm sạch môi trường']]);
CH(48,{dd:['VD',[
  ['Lo ngại nào sau đây về cây trồng biến đổi gene là có cơ sở khoa học cần xem xét?','gene chuyển có thể phát tán sang cây hoang dại, ảnh hưởng đa dạng sinh học',['cây biến đổi gene biến thành động vật','ăn vào thì người cũng bị chuyển thành cây','cây biến đổi gene không có DNA'],'Vì vậy cần đánh giá an toàn trước khi trồng rộng rãi.'],
  ['Ghi nhãn sản phẩm có thành phần biến đổi gene nhằm','giúp người tiêu dùng có thông tin để lựa chọn',['làm sản phẩm ngon hơn','cấm mọi người sử dụng','tăng thời hạn sử dụng'],'Đây là yêu cầu về minh bạch thông tin.']]]});
CTL(48,{gm:['VD','Lúa vàng là giống lúa được chuyển gene tổng hợp β-carotene (tiền vitamin A).',[
  ['Nêu hai lợi ích của cây trồng biến đổi gene.',[['Tăng năng suất, chất lượng dinh dưỡng, ví dụ lúa vàng giúp phòng thiếu vitamin A.',.25],['Kháng sâu bệnh, chịu hạn, giảm sử dụng thuốc trừ sâu.',.25]]],
  ['Nêu hai vấn đề cần quan tâm khi sử dụng cây trồng biến đổi gene.',[['Ảnh hưởng lâu dài đến sức khoẻ cần được đánh giá; cần ghi nhãn rõ ràng.',.25],['Nguy cơ phát tán gene ra môi trường, giảm đa dạng sinh học.',.25]]]]]});
/* ---------------- Bài 49. Khái niệm tiến hoá và các hình thức chọn lọc ---------------- */
KP(49,'cl','NB','tiến hoá và các hình thức chọn lọc',[
  ['Tiến hoá sinh học là sự thay đổi các đặc tính di truyền của quần thể sinh vật qua các thế hệ.','Tiến hoá sinh học là sự thay đổi của một cá thể trong đời sống của nó.','Tiến hoá xảy ra ở quần thể, qua nhiều thế hệ.'],
  ['Chọn lọc nhân tạo do con người tiến hành theo nhu cầu của mình.','Chọn lọc nhân tạo do môi trường tự nhiên tiến hành.','Kết quả: giống vật nuôi, cây trồng phù hợp nhu cầu con người.'],
  ['Trong chọn lọc tự nhiên, cá thể thích nghi hơn có khả năng sống sót và sinh sản cao hơn.','Trong chọn lọc tự nhiên, mọi cá thể đều sống sót và sinh sản như nhau.','Đặc điểm thích nghi dần phổ biến trong quần thể.'],
  ['Các giống cải bắp, súp lơ, su hào được tạo ra từ cây mù tạc hoang dại nhờ chọn lọc nhân tạo.','Các giống cải bắp, súp lơ, su hào là kết quả của chọn lọc tự nhiên, không do con người.','Con người chọn theo các hướng khác nhau: lá, hoa, thân…'],
  ['Chọn lọc tự nhiên là nhân tố hình thành đặc điểm thích nghi của sinh vật.','Chọn lọc tự nhiên làm sinh vật kém thích nghi dần với môi trường.','Cá thể kém thích nghi bị đào thải.']]);
PL(49,'nt',['TH','TH'],{n:'Trường hợp',p:'là kết quả của chọn lọc nhân tạo',kp:'là kết quả của chọn lọc tự nhiên',g:'Chọn lọc nhân tạo do con người, chọn lọc tự nhiên do môi trường'},['gà công nghiệp lớn nhanh, nhiều thịt','các giống lúa năng suất cao','nhiều giống chó cảnh khác nhau','các loại cải bắp, súp lơ, su hào'],['vi khuẩn kháng thuốc kháng sinh','bướm bạch dương màu đen tăng ở vùng nhiều bụi than','sâu ăn lá có màu xanh lục giống lá cây','côn trùng kháng thuốc trừ sâu']);
CH(49,{bm:['VD',[
  ['Ở vùng công nghiệp nước Anh thế kỉ XIX, số bướm bạch dương màu đen tăng dần vì','bướm đen khó bị chim phát hiện trên thân cây phủ bụi than',['bụi than nhuộm đen bướm trắng','bướm đen bay nhanh hơn chim','chim chỉ thích ăn bướm đen'],'Chọn lọc tự nhiên giữ lại các cá thể có màu nguỵ trang tốt.'],
  ['Dùng cùng một loại thuốc trừ sâu nhiều năm thì thuốc kém hiệu quả dần vì','các cá thể có sẵn gene kháng thuốc sống sót và sinh sản nhiều hơn',['sâu tự học cách tránh thuốc','thuốc làm mọi con sâu tạo ra gene kháng thuốc theo ý muốn','sâu không còn ăn lá cây'],'Đột biến kháng thuốc có sẵn trong quần thể, thuốc chỉ đóng vai trò chọn lọc.']]]});
CTL(49,{ks:['VDC','Trong bệnh viện, một số chủng vi khuẩn kháng lại nhiều loại thuốc kháng sinh.',[
  ['Giải thích sự hình thành quần thể vi khuẩn kháng thuốc theo chọn lọc tự nhiên.',[['Trong quần thể vi khuẩn có sẵn một số ít cá thể mang gene kháng thuốc.',.25],['Khi dùng kháng sinh, vi khuẩn không kháng thuốc bị tiêu diệt; vi khuẩn kháng thuốc sống sót, sinh sản nhanh và trở nên phổ biến.',.25]]],
  ['Nêu hai việc cần làm để hạn chế vi khuẩn kháng thuốc.',[['Chỉ dùng kháng sinh khi có chỉ định của bác sĩ, đúng liều, đủ thời gian.',.25],['Không tự ý mua thuốc, không lạm dụng kháng sinh trong chăn nuôi; giữ vệ sinh để phòng bệnh.',.25]]]]]});
/* ---------------- Bài 50. Cơ chế tiến hoá ---------------- */
KP(50,'cc','NB','cơ chế tiến hoá',[
  ['Theo Darwin, biến dị cá thể phát sinh vô hướng trong quá trình sinh sản.','Theo Darwin, sinh vật luôn chủ động biến đổi theo hướng thích nghi với môi trường.','Quan niệm sinh vật chủ động biến đổi là của Lamarck.'],
  ['Theo Darwin, chọn lọc tự nhiên tích luỹ biến dị có lợi, đào thải biến dị có hại.','Theo Lamarck, chọn lọc tự nhiên là cơ chế chính của tiến hoá.','Lamarck cho rằng đặc điểm tập nhiễm trong đời cá thể được di truyền.'],
  ['Lamarck cho rằng loài hươu cổ dài hình thành do hươu vươn cổ ăn lá trên cao qua nhiều thế hệ.','Darwin cho rằng loài hươu cổ dài hình thành do hươu vươn cổ ăn lá trên cao.','Theo Darwin, hươu có cổ dài sẵn được chọn lọc giữ lại.'],
  ['Theo thuyết tiến hoá tổng hợp hiện đại, quần thể là đơn vị của tiến hoá.','Theo thuyết tiến hoá tổng hợp hiện đại, cá thể là đơn vị của tiến hoá.','Tiến hoá nhỏ làm biến đổi tần số allele, tần số kiểu gene của quần thể.'],
  ['Đột biến và biến dị tổ hợp là nguồn biến dị di truyền của quần thể.','Các vết sẹo trên cơ thể là nguồn biến dị di truyền của quần thể.','Vết sẹo không di truyền.'],
  ['Các nhân tố tiến hoá gồm đột biến, di – nhập gene, chọn lọc tự nhiên, yếu tố ngẫu nhiên, giao phối không ngẫu nhiên.','Chỉ có đột biến là nhân tố tiến hoá.','Các nhân tố này làm thay đổi vốn gene của quần thể.'],
  ['Tiến hoá lớn hình thành các đơn vị phân loại trên loài.','Tiến hoá lớn diễn ra trong thời gian ngắn, ở phạm vi hẹp của một quần thể.','Quá trình diễn ra trong phạm vi hẹp, thời gian ngắn là tiến hoá nhỏ.']]);
BG(50,'nt',['TH','TH'],{a:'Hiện tượng “#” là ví dụ về nhân tố tiến hoá nào sau đây?',b:'Hiện tượng nào sau đây là ví dụ về #?',c:'các nhân tố tiến hoá',p:'Hiện tượng “#” là ví dụ về @'},[
  ['cháy rừng làm chết ngẫu nhiên phần lớn cá thể của quần thể','yếu tố ngẫu nhiên'],['một nhóm cá thể từ quần thể khác đến nhập đàn và giao phối','di – nhập gene'],['cá thể có màu lẫn với môi trường sống sót nhiều hơn','chọn lọc tự nhiên'],['xuất hiện allele mới do biến đổi cấu trúc gene','đột biến']]);
CTL(50,{ss:['VD','Loài hươu cao cổ ngày nay được cho là có nguồn gốc từ loài hươu cổ ngắn.',[
  ['Giải thích sự hình thành loài hươu cao cổ theo Lamarck.',[['Khi lá ở thấp khan hiếm, hươu phải vươn cổ để ăn lá trên cao nên cổ dài dần ra.',.25],['Đặc điểm cổ dài được di truyền và tích luỹ qua các thế hệ.',.25]]],
  ['Giải thích sự hình thành loài hươu cao cổ theo Darwin.',[['Trong quần thể có sẵn các cá thể có cổ dài, ngắn khác nhau do biến dị cá thể.',.25],['Cá thể cổ dài ăn được lá trên cao nên sống sót, sinh sản nhiều hơn, qua nhiều thế hệ hình thành loài hươu cao cổ.',.25]]]]]});
/* ---------------- Bài 51. Sự phát sinh và phát triển sự sống trên Trái Đất ---------------- */
KP(51,'ps','NB','sự phát sinh và phát triển sự sống trên Trái Đất',[
  ['Sự sống phát sinh qua ba giai đoạn: tiến hoá hoá học, tiến hoá tiền sinh học, tiến hoá sinh học.','Sự sống phát sinh chỉ qua một giai đoạn là tiến hoá sinh học.','Hai giai đoạn đầu dẫn đến hình thành tế bào sơ khai.'],
  ['Trong tiến hoá hoá học, các chất hữu cơ đơn giản được tạo thành từ chất vô cơ.','Trong tiến hoá hoá học, tế bào nhân thực được hình thành.','Tế bào nhân thực hình thành ở giai đoạn tiến hoá sinh học.'],
  ['Giai đoạn tiến hoá tiền sinh học hình thành nên các tế bào sơ khai.','Giai đoạn tiến hoá tiền sinh học hình thành nên loài người.','Tế bào sơ khai được bao bởi lớp màng phospholipid kép.'],
  ['Sinh vật nhân sơ xuất hiện trước sinh vật nhân thực.','Sinh vật nhân thực xuất hiện trước sinh vật nhân sơ.','Sinh vật nhân thực tiến hoá từ sinh vật nhân sơ.'],
  ['Sinh vật đa bào tiến hoá từ sinh vật nhân thực đơn bào.','Sinh vật đa bào tiến hoá trực tiếp từ virus.','Sinh vật đa bào đầu tiên là tảo nhỏ.'],
  ['Loài người hiện đại có tên khoa học là <i>Homo sapiens</i>.','Loài người hiện đại có tên khoa học là <i>Homo habilis</i>.','<i>Homo habilis</i> là người khéo léo, thuộc nhóm người cổ.']]);
CH(51,{ng:['TH',[
  ['Trình tự các giai đoạn phát sinh loài người theo sách giáo khoa là','người tối cổ → người cổ đại → người cận đại → người hiện đại',['người cổ đại → người tối cổ → người hiện đại → người cận đại','người cận đại → người cổ đại → người tối cổ → người hiện đại','người hiện đại → người cận đại → người cổ đại → người tối cổ'],'Người tối cổ: <i>Australopithecus</i>; người hiện đại: <i>Homo sapiens</i>.'],
  ['Thí nghiệm của Miller và Urey (1953) chứng minh','chất hữu cơ có thể được tạo thành từ chất vô cơ',['tế bào nhân thực sinh ra từ virus','loài người có nguồn gốc từ khỉ','DNA có cấu trúc xoắn kép'],'Phóng điện qua hỗn hợp khí tương tự khí quyển nguyên thuỷ thu được amino acid.'],
  ['Đặc điểm nào sau đây có ở người hiện đại <i>Homo sapiens</i>?','biết chế tạo nhiều công cụ tinh xảo, có nền văn hoá phức tạp',['chỉ đi bằng bốn chân','chưa biết dùng công cụ','sống hoàn toàn dưới nước'],'Họ sống thành bộ lạc, có mầm mống mĩ thuật, tôn giáo.'],
  ['Trong lịch sử phát triển sự sống, nhóm sinh vật nào sau đây xuất hiện sớm nhất?','vi khuẩn (sinh vật nhân sơ)',['tảo đa bào','cá','thực vật có hoa'],'Tế bào nhân sơ hình thành từ tế bào sơ khai.']]]});
DT(51,{hd:['TH','Quá trình phát sinh sự sống được mô tả theo sơ đồ: Chất vô cơ → (1) Chất hữu cơ đơn giản → (2) Tế bào sơ khai → (3) Sinh vật nhân sơ → Sinh vật nhân thực.',[
  ['Từ chất vô cơ đến chất hữu cơ là giai đoạn tiến hoá hoá học.','Từ chất vô cơ đến chất hữu cơ là giai đoạn tiến hoá sinh học.','Năng lượng từ sấm sét, tia tử ngoại, núi lửa giúp tổng hợp chất hữu cơ.'],
  ['Tế bào sơ khai được hình thành trong giai đoạn tiến hoá tiền sinh học.','Tế bào sơ khai được hình thành trong giai đoạn tiến hoá sinh học, sau sinh vật nhân thực.','Tế bào sơ khai xuất hiện trước sinh vật nhân sơ.'],
  ['Chọn lọc tự nhiên có vai trò trong sự hình thành và phát triển của sinh vật.','Chọn lọc tự nhiên không có vai trò gì trong quá trình này.','Chọn lọc tự nhiên tác động từ giai đoạn tiền sinh học.'],
  ['Sinh vật nhân thực đầu tiên là cơ thể đơn bào.','Sinh vật nhân thực đầu tiên là động vật có xương sống.','Sinh vật đa bào xuất hiện sau.']]]});
CTL(51,{gd:['TH','Sự sống trên Trái Đất được hình thành và phát triển qua thời gian rất dài.',[
  ['Nêu ba giai đoạn của quá trình phát sinh, phát triển sự sống và kết quả của từng giai đoạn.',[['Tiến hoá hoá học: tạo ra các chất hữu cơ từ chất vô cơ.',.25],['Tiến hoá tiền sinh học: tạo ra các tế bào sơ khai.',.25],['Tiến hoá sinh học: từ tế bào sơ khai hình thành sinh vật nhân sơ, nhân thực và thế giới sinh vật ngày nay.',.25]]],
  ['Vì sao nói các loài sinh vật ngày nay có chung nguồn gốc?',[['Vì chúng đều được cấu tạo từ tế bào, có vật chất di truyền là DNA, dùng chung bảng mã di truyền.',.25]]]]]});
}
