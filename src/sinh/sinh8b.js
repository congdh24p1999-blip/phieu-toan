/* ================================================================
   Khoa học tự nhiên 8 (phần Sinh học) – Chương VIII Sinh vật và môi trường, Bài 41 – 47, SGK Kết nối tri thức
   ================================================================ */
LY_G=8;
{
/* ---------------- Bài 41. Môi trường và các nhân tố sinh thái ---------------- */
KP(41,'mt','NB','môi trường và các nhân tố sinh thái',[
  ['Môi trường sống là nơi sống của sinh vật, gồm tất cả các nhân tố bao quanh sinh vật.','Môi trường sống chỉ gồm đất và nước.','Môi trường gồm cả nhân tố vô sinh và hữu sinh.'],
  ['Có bốn loại môi trường sống chủ yếu: trên cạn, dưới nước, trong đất và môi trường sinh vật.','Chỉ có hai loại môi trường sống là trên cạn và dưới nước.','Giun đất sống trong đất, giun đũa sống trong môi trường sinh vật.'],
  ['Ánh sáng, nhiệt độ, độ ẩm là các nhân tố sinh thái vô sinh.','Ánh sáng, nhiệt độ, độ ẩm là các nhân tố sinh thái hữu sinh.','Nhân tố hữu sinh là các sinh vật, trong đó có con người.'],
  ['Con người là nhân tố sinh thái hữu sinh có tác động mạnh đến môi trường.','Con người là nhân tố sinh thái vô sinh.','Con người tác động có ý thức, quy mô lớn.'],
  ['Giới hạn sinh thái là khoảng giá trị của một nhân tố sinh thái mà trong đó sinh vật tồn tại và phát triển được.','Giới hạn sinh thái là số lượng cá thể tối đa của một loài.','Vượt ngoài giới hạn này sinh vật sẽ chết.'],
  ['Trong khoảng thuận lợi, sinh vật sinh trưởng và phát triển tốt nhất.','Ở điểm gây chết, sinh vật sinh trưởng tốt nhất.','Càng xa khoảng thuận lợi, sinh vật càng yếu.']]);
PL(41,'vs',['NB','TH'],{n:'Nhân tố',p:'là nhân tố vô sinh',kp:'là nhân tố hữu sinh',g:'Nhân tố vô sinh là yếu tố không sống; nhân tố hữu sinh là các sinh vật và tác động của chúng'},['ánh sáng','nhiệt độ không khí','độ ẩm đất','gió','lượng mưa'],['cỏ dại trong ruộng lúa','sâu ăn lá','vi khuẩn trong đất','con người','chim bắt sâu']);
BG(41,'ms',['NB','TH'],{a:'Môi trường sống của # là',b:'Sinh vật nào sau đây có môi trường sống là #?',c:'môi trường sống của sinh vật',p:'Môi trường sống của # là @'},[
  ['cá chép','môi trường dưới nước'],['chim bồ câu','môi trường trên cạn'],['giun đất','môi trường trong đất'],['giun đũa','môi trường sinh vật (ruột người)']]);
CH(41,{us:['TH',[
  ['Cây ưa sáng thường có đặc điểm','lá nhỏ, dày, màu xanh nhạt, mọc nơi quang đãng',['lá to, mỏng, màu xanh đậm, mọc dưới tán cây','không có lá','sống hoàn toàn dưới nước'],'Cây ưa bóng thường có lá to, mỏng, xanh đậm.'],
  ['Gấu ở vùng Bắc Cực có lớp mỡ dưới da dày và bộ lông rậm là để thích nghi với','nhiệt độ thấp',['ánh sáng mạnh','độ ẩm cao','gió nhẹ'],'Lớp mỡ và lông giúp giữ nhiệt.']]]});
{
const GH=[['cá rô phi ở Việt Nam',5.6,42,30],['cá chép ở Việt Nam',2,44,28],['một loài cá nhiệt đới',10,38,27],['một loài tôm',12,36,28]];
BT(41,{gh:['TH',r=>{const [t,a,b]=r.pick(GH);return{d:`${hoa1(t)} chỉ sống được khi nhiệt độ nước từ ${so(a)} °C đến ${b} °C.`,h:'khoảng chênh lệch giữa giới hạn trên và giới hạn dưới về nhiệt độ của loài này',a:b-a,u:'°C',w:[a+b,(a+b)/2,b],s:`${b} − ${so(a)} = ${so(b-a)} °C.`}}]});
DB(41,{ca:['VD',r=>{const [t,a,b,o]=r.pick(GH);return{d:`${hoa1(t)} có giới hạn sinh thái về nhiệt độ từ ${so(a)} °C đến ${b} °C, phát triển tốt nhất ở khoảng ${o} °C.`,i:[[`Giới hạn dưới về nhiệt độ của loài này là ${so(a)} °C.`,`Giới hạn dưới về nhiệt độ của loài này là ${o} °C.`,`Giới hạn dưới là nhiệt độ thấp nhất loài còn sống được: ${so(a)} °C.`],[`Ở nhiệt độ ${b+3} °C, loài này sẽ chết.`,`Ở nhiệt độ ${b+3} °C, loài này sinh trưởng tốt nhất.`,`${b+3} °C vượt giới hạn trên ${b} °C.`],[`Nuôi ở khoảng ${o} °C cho năng suất cao nhất.`,`Nuôi ở khoảng ${Math.ceil(a)+1} °C cho năng suất cao nhất.`,`${o} °C nằm trong khoảng thuận lợi.`],['Nhiệt độ nước là một nhân tố sinh thái vô sinh.','Nhiệt độ nước là một nhân tố sinh thái hữu sinh.','Nhiệt độ là yếu tố không sống của môi trường.']]}}]});
}
CTL(41,{gh:['VD','Loài cá A sống được ở nhiệt độ 10 °C – 38 °C, loài cá B sống được ở nhiệt độ 18 °C – 32 °C.',[
  ['Giới hạn sinh thái là gì?',[['Là khoảng giá trị xác định của một nhân tố sinh thái, trong đó sinh vật tồn tại và phát triển được.',.25]]],
  ['Loài nào có giới hạn sinh thái về nhiệt độ rộng hơn? Ở vùng có nhiệt độ nước trong năm từ 12 °C đến 30 °C nên nuôi loài nào? Vì sao?',[['Loài A có giới hạn rộng hơn (28 °C so với 14 °C).',.25],['Nên nuôi loài A.',.25],['Vì khoảng 12 °C – 30 °C nằm trong giới hạn của loài A, còn loài B sẽ chết khi nhiệt độ dưới 18 °C.',.25]]]]]});
/* ---------------- Bài 42. Quần thể sinh vật ---------------- */
KP(42,'qt','NB','quần thể sinh vật',[
  ['Quần thể sinh vật là tập hợp các cá thể cùng loài, cùng sống trong một không gian, thời gian nhất định, có khả năng sinh sản.','Quần thể sinh vật là tập hợp các cá thể thuộc nhiều loài khác nhau.','Nhiều loài khác nhau là quần xã.'],
  ['Kích thước quần thể là số lượng cá thể (hoặc khối lượng, năng lượng) phân bố trong khoảng không gian của quần thể.','Kích thước quần thể là chiều cao trung bình của các cá thể.','Kích thước quần thể tính bằng số lượng cá thể.'],
  ['Mật độ cá thể là số lượng cá thể trên một đơn vị diện tích hay thể tích.','Mật độ cá thể là tỉ lệ giữa số cá thể đực và cái.','Tỉ lệ đực, cái là tỉ lệ giới tính.'],
  ['Các nhóm tuổi trong quần thể gồm: trước sinh sản, sinh sản và sau sinh sản.','Quần thể chỉ có một nhóm tuổi duy nhất.','Biểu diễn bằng tháp tuổi.'],
  ['Phân bố theo nhóm là kiểu phân bố phổ biến trong tự nhiên.','Phân bố đều là kiểu phân bố duy nhất trong tự nhiên.','Có ba kiểu: đều, theo nhóm, ngẫu nhiên.'],
  ['Tỉ lệ giới tính ảnh hưởng đến khả năng sinh sản của quần thể.','Tỉ lệ giới tính không ảnh hưởng đến khả năng sinh sản của quần thể.','Tỉ lệ đực, cái phù hợp giúp quần thể sinh sản tốt.']]);
PL(42,'vd',['TH','TH'],{n:'Tập hợp',p:'là một quần thể sinh vật',g:'Quần thể gồm các cá thể cùng loài, cùng nơi sống, cùng thời gian, có khả năng sinh sản tạo thế hệ mới'},['các cây thông nhựa trên một quả đồi','đàn voi rừng ở Vườn quốc gia Yok Đôn','các con cá rô phi đơn loài trong một cái hồ','các cây cọ trên một đồi ở Phú Thọ'],['các con cá trong một cái ao nhiều loài','các con chim trong một khu rừng','các cây cỏ trên một cánh đồng','các con côn trùng trong vườn']);
BT(42,{
  md:[['TH','TH'],r=>{const s=r.pick([2,4,5,8,10,20]),m=r.int(3,30);return{d:`Trong một khu rừng rộng ${s} ha có ${s*m} cây lim.`,h:'mật độ cá thể của quần thể lim',a:m,u:'cây/ha',w:[s*m,m*2,s*m*s],s:`${s*m} : ${s} = ${m} cây/ha.`}}],
  sl:['VD',r=>{const v=r.pick([50,100,200,250]),m=r.int(2,9);return{d:`Mật độ cá trắm cỏ thích hợp trong ao là ${m} con/100 m². Một ao có diện tích ${v*10} m².`,h:'số cá trắm cỏ nên thả vào ao',a:v*10*m/100,u:'con',w:[v*m,v*10/m,v*10*m/1000],s:`${so(v*10)} : 100 · ${m} = ${so(v*m/10)} con.`}}],
  bd:['VD',r=>{const N=r.int(4,20)*100,b=r.pick([12,15,20]),d=r.pick([4,5,8]);return{d:`Một quần thể có ${so(N)} cá thể. Trong một năm, tỉ lệ sinh là ${b}%, tỉ lệ tử là ${d}%, không có xuất cư và nhập cư.`,h:'số cá thể của quần thể sau một năm',a:N*(100+b-d)/100,u:'',w:[N*(100+b)/100,N*(100+b+d)/100,N*(100-d)/100],s:`${so(N)} + ${so(N)} · (${b}% − ${d}%) = ${so(N*(100+b-d)/100)}.`}}]
});
DT(42,{th:['VD','Trên một đảo nhỏ có quần thể hươu 200 con: 90 con ở nhóm tuổi trước sinh sản, 80 con ở nhóm tuổi sinh sản, 30 con ở nhóm tuổi sau sinh sản. Diện tích đảo là 50 ha.',[
  ['Mật độ quần thể hươu là 4 con/ha.','Mật độ quần thể hươu là 50 con/ha.','200 : 50 = 4.'],
  ['Nhóm tuổi trước sinh sản chiếm 45%.','Nhóm tuổi trước sinh sản chiếm 90%.','90 : 200 = 45%.'],
  ['Quần thể này đang có xu hướng tăng số lượng.','Quần thể này đang suy giảm vì nhóm tuổi sau sinh sản chiếm đa số.','Nhóm trước sinh sản nhiều nhất, tháp tuổi dạng phát triển.'],
  ['Nếu số lượng hươu tăng quá mức, cá thể sẽ cạnh tranh nhau về thức ăn.','Số lượng hươu tăng bao nhiêu cũng không ảnh hưởng đến thức ăn.','Nguồn sống trên đảo có hạn.']]]});
CTL(42,{bv:['VD','Quần thể voi rừng ở một khu bảo tồn giảm từ 60 cá thể (năm 2010) xuống còn 42 cá thể (năm 2020).',[
  ['Tính tỉ lệ phần trăm số voi bị giảm sau 10 năm.',[['(60 − 42) : 60 · 100% = 30%.',.25]]],
  ['Nêu hai nguyên nhân có thể làm quần thể voi giảm.',[['Rừng bị thu hẹp, mất nơi ở và nguồn thức ăn.',.25],['Săn bắt trái phép, xung đột với con người, dịch bệnh.',.25]]],
  ['Đề xuất một biện pháp bảo vệ quần thể voi.',[['Bảo vệ và mở rộng rừng, lập hành lang di chuyển, nghiêm cấm săn bắt, tuyên truyền cho người dân.',.25]]]]]});
/* ---------------- Bài 43. Quần xã sinh vật ---------------- */
KP(43,'qx','NB','quần xã sinh vật',[
  ['Quần xã sinh vật là tập hợp các quần thể thuộc nhiều loài khác nhau, cùng sống trong một không gian và thời gian nhất định.','Quần xã sinh vật là tập hợp các cá thể cùng loài.','Các cá thể cùng loài tạo thành quần thể.'],
  ['Quần xã có số lượng loài và số cá thể mỗi loài càng lớn thì độ đa dạng càng cao.','Quần xã càng ít loài thì độ đa dạng càng cao.','Độ đa dạng thể hiện mức độ phong phú về loài.'],
  ['Loài ưu thế có số lượng cá thể nhiều, hoạt động mạnh, đóng vai trò quan trọng trong quần xã.','Loài ưu thế là loài có ít cá thể nhất trong quần xã.','Ví dụ: lúa trong quần xã ruộng lúa.'],
  ['Loài đặc trưng là loài chỉ có ở một quần xã hoặc có số lượng nhiều hơn hẳn các loài khác.','Loài đặc trưng là loài có mặt như nhau ở mọi quần xã.','Ví dụ: cọ là loài đặc trưng của đồi cọ Phú Thọ.'],
  ['Các loài trong quần xã có mối quan hệ gắn bó với nhau.','Các loài trong quần xã sống tách biệt, không ảnh hưởng nhau.','Ví dụ: quan hệ thức ăn, nơi ở.']]);
BG(43,'dt',['TH','TH'],{b:'Loài nào sau đây là loài đặc trưng của #?',a:'# là loài đặc trưng của quần xã nào sau đây?',c:'loài đặc trưng của quần xã',p:'# là loài đặc trưng của @'},[
  ['gấu trắng','quần xã Bắc Cực'],['lạc đà','quần xã sa mạc'],['cây đước','quần xã rừng ngập mặn'],['san hô','quần xã rạn san hô']]);
CH(43,{bv:['TH',[
  ['Biện pháp nào sau đây giúp bảo vệ đa dạng sinh học trong quần xã?','lập vườn quốc gia, khu bảo tồn thiên nhiên',['nhập nuôi tràn lan các loài ngoại lai','đốt rừng làm nương rẫy','khai thác hết các loài có giá trị'],'Bảo vệ nơi sống và các loài quý hiếm.'],
  ['Quần xã nào sau đây có độ đa dạng cao nhất?','rừng mưa nhiệt đới',['ruộng lúa','sa mạc','đồng rêu hàn đới'],'Khí hậu nóng ẩm tạo điều kiện cho nhiều loài sinh sống.'],
  ['Ốc bươu vàng du nhập vào nước ta gây hại vì','sinh sản nhanh, phá hoại lúa và cạnh tranh với các loài bản địa',['làm tăng độ đa dạng của ruộng lúa','là thức ăn của lúa','tiêu diệt hết sâu hại'],'Đây là loài ngoại lai xâm hại.']]]});
CTL(43,{ss:['TH','Cho hai quần xã: rừng nhiệt đới và ruộng lúa.',[
  ['Quần xã nào có độ đa dạng cao hơn? Vì sao?',[['Rừng nhiệt đới có độ đa dạng cao hơn.',.25],['Vì có nhiều loài hơn và cấu trúc phân tầng phức tạp, nhiều loại thức ăn, nơi ở.',.25]]],
  ['Vì sao quần xã ruộng lúa dễ bùng phát sâu bệnh hơn?',[['Ruộng lúa có ít loài, lúa chiếm đa số nên sâu hại lúa có nguồn thức ăn dồi dào.',.25],['Thiên địch ít nên khả năng khống chế sâu hại kém.',.25]]]]]});
/* ---------------- Bài 44. Hệ sinh thái ---------------- */
KP(44,'hs','NB','hệ sinh thái',[
  ['Hệ sinh thái gồm quần xã sinh vật và môi trường sống của chúng.','Hệ sinh thái chỉ gồm các sinh vật, không có yếu tố môi trường.','Thành phần gồm hữu sinh và vô sinh.'],
  ['Sinh vật sản xuất là sinh vật có khả năng tự tổng hợp chất hữu cơ.','Sinh vật sản xuất là sinh vật ăn thực vật.','Sinh vật ăn thực vật là sinh vật tiêu thụ.'],
  ['Sinh vật phân giải phân huỷ xác và chất thải của sinh vật thành chất vô cơ.','Sinh vật phân giải tự tổng hợp chất hữu cơ nhờ ánh sáng.','Ví dụ: vi khuẩn, nấm.'],
  ['Chuỗi thức ăn là dãy các loài có quan hệ dinh dưỡng với nhau, loài này ăn loài đứng trước.','Chuỗi thức ăn là tập hợp các cá thể cùng loài.','Mỗi loài là một mắt xích.'],
  ['Lưới thức ăn gồm các chuỗi thức ăn có nhiều mắt xích chung.','Lưới thức ăn chỉ gồm một chuỗi thức ăn.','Một loài thường tham gia nhiều chuỗi thức ăn.'],
  ['Năng lượng trong hệ sinh thái truyền theo một chiều và giảm dần qua các bậc dinh dưỡng.','Năng lượng trong hệ sinh thái tăng dần qua các bậc dinh dưỡng.','Phần lớn năng lượng mất đi dưới dạng nhiệt.'],
  ['Nguồn năng lượng của hệ sinh thái chủ yếu là ánh sáng mặt trời.','Nguồn năng lượng của hệ sinh thái chủ yếu do động vật tạo ra.','Sinh vật sản xuất hấp thụ ánh sáng để quang hợp.']]);
PL(44,'sx',['NB','TH'],{n:'Sinh vật',p:'là sinh vật sản xuất',g:'Sinh vật sản xuất tự tổng hợp được chất hữu cơ, chủ yếu là thực vật và tảo'},['cây lúa','tảo lục','cỏ','cây ngô'],['châu chấu','nấm rơm','vi khuẩn phân giải','ếch','rắn','diều hâu']);
{
const CTA=[['Lúa','Chuột','Rắn','Đại bàng'],['Cỏ','Châu chấu','Ếch','Rắn','Đại bàng'],['Tảo lục','Tôm nhỏ','Cá rô','Chim bói cá'],['Cây ngô','Sâu ăn lá','Chim sâu','Diều hâu'],['Cỏ','Thỏ','Cáo','Hổ'],['Lá cây','Sâu','Gà rừng','Cáo','Hổ']],mt=A=>A.join(' → ');
NX(44,{
  ct:['TH',r=>{const A=r.pick(CTA),n=A.length,k=r.int(1,n-2),d=r.shuffle(A.slice());return{q:'Sơ đồ nào sau đây biểu diễn đúng một chuỗi thức ăn?',a:mt(A)+'.',w:[[...A].reverse(),[A[1],A[0],...A.slice(2)],[...A.slice(0,n-2),A[n-1],A[n-2]],[A[n-1],...A.slice(0,n-1)]].map(x=>mt(x)+'.'),s:`Chuỗi thức ăn bắt đầu bằng sinh vật sản xuất (${A[0].toLowerCase()}), loài đứng sau ăn loài đứng trước.`}}],
  bd:['TH',r=>{const A=r.pick(CTA),k=r.int(1,A.length-1),T=['sinh vật tiêu thụ bậc 1','sinh vật tiêu thụ bậc 2','sinh vật tiêu thụ bậc 3','sinh vật tiêu thụ bậc 4'];return{q:`Trong chuỗi thức ăn: ${mt(A)}, ${A[k].toLowerCase()} là`,a:T[k-1]+'.',w:['sinh vật sản xuất.','sinh vật phân giải.',...T.filter((x,i)=>i!==k-1).map(x=>x+'.')],s:`${A[0]} là sinh vật sản xuất; ${A.slice(1).map((x,i)=>`${x.toLowerCase()} là sinh vật tiêu thụ bậc ${i+1}`).join('; ')}.`}}],
  mx:['VD',r=>{const A=r.pick(CTA.filter(x=>x.length>=4)),k=r.int(1,A.length-2);return{q:`Trong chuỗi thức ăn: ${mt(A)}, nếu ${A[k].toLowerCase()} bị tiêu diệt gần hết thì trong thời gian đầu`,a:`số lượng ${A[k-1].toLowerCase()} tăng, số lượng ${A[k+1].toLowerCase()} giảm.`,w:[`số lượng ${A[k-1].toLowerCase()} giảm, số lượng ${A[k+1].toLowerCase()} tăng.`,`số lượng ${A[k-1].toLowerCase()} và ${A[k+1].toLowerCase()} đều tăng.`,'không loài nào bị ảnh hưởng.'],s:`${A[k]} ăn ${A[k-1].toLowerCase()} và là thức ăn của ${A[k+1].toLowerCase()}.`}}]
});
}
BT(44,{
  hs:[['VD','VD'],r=>{const a=r.int(2,9)*1000,h=r.pick([10,12,15,8]);return{d:`Trong một chuỗi thức ăn, sinh vật sản xuất tích luỹ ${so(a)} kcal. Sinh vật tiêu thụ bậc 1 chỉ tích luỹ được ${h}% năng lượng của bậc dinh dưỡng trước nó.`,h:'năng lượng tích luỹ ở sinh vật tiêu thụ bậc 1',a:a*h/100,u:'kcal',w:[a/h,a*h/1000,a*(100-h)/100],s:`${so(a)} · ${h}% = ${so(a*h/100)} kcal.`}}],
  h2:['VDC',r=>{const a=r.int(2,9)*10000;return{d:`Sinh vật sản xuất trong một hệ sinh thái tích luỹ ${so(a)} kcal. Mỗi bậc dinh dưỡng chỉ tích luỹ được khoảng 10% năng lượng của bậc liền trước.`,h:'năng lượng tích luỹ ở sinh vật tiêu thụ bậc 2',a:a/100,u:'kcal',w:[a/10,a/1000,a/5],s:`Bậc 1: ${so(a)} · 10% = ${so(a/10)} kcal; bậc 2: ${so(a/10)} · 10% = ${so(a/100)} kcal.`}}]
});
DT(44,{lt:['VD','Một lưới thức ăn gồm: cỏ là thức ăn của thỏ, châu chấu; châu chấu là thức ăn của chim sâu; thỏ là thức ăn của cáo; chim sâu là thức ăn của cáo; cáo chết được vi khuẩn phân giải.',[
  ['Cỏ là sinh vật sản xuất.','Cỏ là sinh vật tiêu thụ bậc 1.','Cỏ tự tổng hợp chất hữu cơ.'],
  ['Thỏ và châu chấu đều là sinh vật tiêu thụ bậc 1.','Thỏ và châu chấu đều là sinh vật phân giải.','Chúng ăn trực tiếp cỏ.'],
  ['Cáo là mắt xích chung của hai chuỗi thức ăn.','Cáo chỉ thuộc một chuỗi thức ăn.','Cỏ → thỏ → cáo; cỏ → châu chấu → chim sâu → cáo.'],
  ['Vi khuẩn trả lại chất vô cơ cho môi trường.','Vi khuẩn là sinh vật sản xuất trong lưới thức ăn này.','Vi khuẩn là sinh vật phân giải.'],
  ['Nếu cỏ bị cháy hết, thỏ và châu chấu sẽ thiếu thức ăn.','Nếu cỏ bị cháy hết, các loài khác không bị ảnh hưởng.','Cỏ là mắt xích đầu tiên.']]]});
CTL(44,{ct:['VD','Trong một hệ sinh thái đồng ruộng có: lúa, sâu ăn lá, chuột, ếch, rắn, diều hâu, vi khuẩn.',[
  ['Viết hai chuỗi thức ăn có thể có trong hệ sinh thái này.',[['Lúa → chuột → rắn → diều hâu.',.25],['Lúa → sâu ăn lá → ếch → rắn → diều hâu. (Chuỗi khác hợp lí vẫn cho điểm.)',.25]]],
  ['Nếu con người bắt hết rắn thì năng suất lúa có thể bị ảnh hưởng thế nào? Giải thích.',[['Năng suất lúa có thể giảm.',.25],['Vì rắn ăn chuột, khi mất rắn số lượng chuột tăng mạnh, phá hoại lúa.',.25]]]]],
  tp:['TH','Một cái ao có rong, tảo, tôm, cá, ốc, vi khuẩn, nước, bùn và ánh sáng mặt trời.',[
  ['Xếp các thành phần trên vào thành phần vô sinh và thành phần hữu sinh.',[['Vô sinh: nước, bùn, ánh sáng.',.25],['Hữu sinh: rong, tảo, tôm, cá, ốc, vi khuẩn.',.25]]],
  ['Chỉ ra sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân giải.',[['Sinh vật sản xuất: rong, tảo; sinh vật tiêu thụ: tôm, cá, ốc.',.25],['Sinh vật phân giải: vi khuẩn.',.25]]]]]});
/* ---------------- Bài 45. Sinh quyển ---------------- */
KP(45,'sq','NB','sinh quyển và các khu sinh học',[
  ['Sinh quyển gồm toàn bộ sinh vật trên Trái Đất cùng các nhân tố vô sinh của môi trường.','Sinh quyển chỉ gồm lớp không khí bao quanh Trái Đất.','Sinh quyển gồm lớp đất, lớp không khí, lớp nước có sinh vật sống.'],
  ['Các khu sinh học được chia thành khu sinh học trên cạn, nước ngọt và biển.','Các khu sinh học chỉ có trên cạn.','Có ba nhóm khu sinh học chủ yếu.'],
  ['Rừng mưa nhiệt đới có khí hậu nóng ẩm và thảm thực vật phân thành nhiều tầng.','Rừng mưa nhiệt đới có khí hậu lạnh, thực vật chủ yếu là rêu.','Rêu là thực vật chủ yếu ở đồng rêu hàn đới.'],
  ['Khu sinh học nước ngọt gồm khu vực nước đứng và khu vực nước chảy.','Khu sinh học nước ngọt gồm biển và đại dương.','Ao, hồ là nước đứng; sông, suối là nước chảy.'],
  ['Vùng biển ven bờ thường có sinh vật phong phú hơn vùng khơi.','Vùng khơi luôn có sinh vật phong phú hơn vùng biển ven bờ.','Ven bờ có nhiều ánh sáng và chất dinh dưỡng.']]);
BG(45,'kh',['TH','TH'],{a:'Khu sinh học # có đặc điểm nào sau đây?',b:'Khu sinh học nào sau đây có đặc điểm: #?',c:'các khu sinh học',p:'Khu sinh học #: @'},[
  ['đồng rêu hàn đới','quanh năm lạnh giá, thực vật chủ yếu là rêu, địa y'],['rừng lá kim phương bắc','mùa đông dài, tuyết phủ, chủ yếu là cây lá kim'],['rừng mưa nhiệt đới','nóng ẩm quanh năm, rừng có nhiều tầng'],['sa mạc','rất khô hạn, thực vật thấp nhỏ, lá thường tiêu biến thành gai']]);
CTL(45,{sq:['TH','Trên Trái Đất có nhiều khu sinh học khác nhau.',[
  ['Sinh quyển là gì? Kể tên ba nhóm khu sinh học chủ yếu.',[['Sinh quyển là toàn bộ sinh vật sống trên Trái Đất cùng với các nhân tố vô sinh của môi trường.',.25],['Khu sinh học trên cạn, khu sinh học nước ngọt, khu sinh học biển.',.25]]],
  ['Vì sao rừng mưa nhiệt đới có nhiều loài sinh vật hơn sa mạc?',[['Rừng mưa nhiệt đới có nhiệt độ, độ ẩm cao, nhiều ánh sáng, thức ăn dồi dào.',.25],['Sa mạc khô hạn, nhiệt độ khắc nghiệt nên ít loài thích nghi được.',.25]]]]]});
/* ---------------- Bài 46. Cân bằng tự nhiên ---------------- */
KP(46,'cb','NB','cân bằng tự nhiên',[
  ['Cân bằng tự nhiên là trạng thái ổn định tự nhiên của các cấp độ tổ chức sống.','Cân bằng tự nhiên là trạng thái số lượng cá thể không bao giờ thay đổi.','Số lượng dao động quanh mức ổn định.'],
  ['Khống chế sinh học là hiện tượng số lượng cá thể của quần thể này bị kìm hãm bởi quần thể khác.','Khống chế sinh học là việc con người phun thuốc trừ sâu.','Ví dụ: số lượng thỏ và linh miêu khống chế lẫn nhau.'],
  ['Phá rừng, khai thác tài nguyên quá mức gây mất cân bằng tự nhiên.','Phá rừng giúp duy trì cân bằng tự nhiên.','Hoạt động của con người là nguyên nhân chủ yếu.'],
  ['Sử dụng thiên địch là ứng dụng hiện tượng khống chế sinh học.','Sử dụng thuốc trừ sâu hoá học là ứng dụng hiện tượng khống chế sinh học.','Ví dụ: dùng bọ rùa diệt rệp.'],
  ['Khi quần thể tăng quá đông, thiếu thức ăn, một số cá thể chết hoặc di cư làm mật độ giảm.','Khi quần thể tăng quá đông, số cá thể sinh ra luôn tăng thêm mãi.','Quần thể có khả năng tự điều chỉnh.']]);
CH(46,{ud:['VD',[
  ['Thả ong mắt đỏ vào ruộng ngô để diệt sâu đục thân. Biện pháp này là','sử dụng thiên địch',['sử dụng thuốc hoá học','trồng xen canh','bón phân cân đối'],'Ong mắt đỏ đẻ trứng vào trứng sâu, làm sâu không nở được.'],
  ['Ưu điểm của việc dùng thiên địch so với thuốc trừ sâu hoá học là','không gây ô nhiễm, an toàn cho con người',['diệt sạch mọi côn trùng trong một giờ','luôn làm tăng số lượng sâu hại','không cần hiểu biết về loài'],'Thuốc hoá học tồn dư trong đất, nước, nông sản.'],
  ['Khi số lượng linh miêu tăng thì số lượng thỏ tuyết giảm, sau đó số lượng linh miêu giảm theo vì','linh miêu thiếu thức ăn',['linh miêu ăn cỏ thay thỏ','thỏ tuyết ăn linh miêu','khí hậu nóng lên đột ngột'],'Hai quần thể khống chế lẫn nhau.']]]});
DT(46,{ch:['VD','Ở một vùng, người dân bắt rắn và mèo rừng để bán. Vài năm sau, chuột phá hoại mùa màng nghiêm trọng.',[
  ['Rắn và mèo rừng là thiên địch của chuột.','Rắn và mèo rừng là thức ăn của chuột.','Chúng ăn chuột, giữ số lượng chuột ở mức ổn định.'],
  ['Chuột tăng nhanh do không còn bị khống chế.','Chuột tăng nhanh do rắn sinh sản nhiều.','Đây là hiện tượng mất cân bằng tự nhiên.'],
  ['Bảo vệ rắn, mèo rừng giúp hạn chế chuột một cách lâu dài.','Nên bắt hết rắn còn lại để bảo vệ mùa màng.','Khôi phục thiên địch giúp lập lại cân bằng.'],
  ['Hoạt động của con người là nguyên nhân gây mất cân bằng trong trường hợp này.','Nguyên nhân gây mất cân bằng trong trường hợp này là núi lửa.','Do săn bắt quá mức.']]]});
CTL(46,{nn:['VD','Cân bằng tự nhiên ở nhiều nơi đang bị phá vỡ.',[
  ['Nêu hai nguyên nhân do con người gây mất cân bằng tự nhiên.',[['Phá rừng, săn bắt động vật hoang dã, khai thác tài nguyên quá mức.',.25],['Gây ô nhiễm môi trường, du nhập loài ngoại lai.',.25]]],
  ['Nêu hai biện pháp duy trì cân bằng tự nhiên.',[['Bảo vệ, trồng rừng; cấm săn bắt động vật quý hiếm; kiểm soát loài ngoại lai.',.25],['Hạn chế ô nhiễm, dùng thiên địch thay thuốc hoá học, tuyên truyền bảo vệ môi trường.',.25]]]]]});
/* ---------------- Bài 47. Bảo vệ môi trường ---------------- */
KP(47,'bv','NB','ô nhiễm môi trường và biến đổi khí hậu',[
  ['Ô nhiễm môi trường là sự biến đổi tính chất của môi trường không phù hợp tiêu chuẩn, ảnh hưởng xấu đến con người và sinh vật.','Ô nhiễm môi trường là sự gia tăng số loài sinh vật.','Chủ yếu do hoạt động của con người.'],
  ['Đốt nhiên liệu hoá thạch thải ra nhiều carbon dioxide, góp phần gây biến đổi khí hậu.','Đốt nhiên liệu hoá thạch làm giảm lượng carbon dioxide trong khí quyển.','Carbon dioxide là khí nhà kính.'],
  ['Sử dụng năng lượng sạch như gió, mặt trời giúp giảm ô nhiễm không khí.','Sử dụng than đá thay năng lượng mặt trời giúp giảm ô nhiễm không khí.','Đốt than thải nhiều khí độc và bụi.'],
  ['Biến đổi khí hậu là sự thay đổi giá trị trung bình của các yếu tố khí hậu trong thời gian dài.','Biến đổi khí hậu là sự thay đổi thời tiết từ sáng đến chiều.','Tính theo nhiều thập kỉ hoặc dài hơn.'],
  ['Trồng rừng ngập mặn ven biển là biện pháp thích ứng với biến đổi khí hậu.','Chặt rừng ngập mặn ven biển là biện pháp thích ứng với biến đổi khí hậu.','Rừng ngập mặn chắn sóng, chống xói lở.'],
  ['Lạm dụng thuốc bảo vệ thực vật gây ô nhiễm đất, nước.','Lạm dụng thuốc bảo vệ thực vật làm đất sạch hơn.','Hoá chất tồn dư tích luỹ trong đất, nước, nông sản.']]);
PL(47,'vl',['NB','TH'],{n:'Việc làm',p:'góp phần bảo vệ môi trường',kp:'gây ô nhiễm hoặc suy thoái môi trường',g:'Bảo vệ môi trường bằng cách giảm chất thải, tiết kiệm tài nguyên, bảo vệ sinh vật'},['phân loại rác tại nguồn','trồng cây xanh','đi xe buýt thay xe máy','xử lí nước thải trước khi thải ra sông','dùng túi vải thay túi nylon'],['đốt rơm rạ ngoài đồng','xả rác xuống kênh mương','chặt phá rừng đầu nguồn','lạm dụng thuốc trừ sâu','vứt pin cũ xuống đất']);
CH(47,{ud:['VD',[
  ['Để hạn chế ô nhiễm không khí ở thành phố, biện pháp nào sau đây hiệu quả lâu dài?','phát triển phương tiện công cộng, dùng năng lượng sạch',['tăng số xe máy cá nhân','đốt rác ngay trong khu dân cư','xây thêm nhà máy nhiệt điện than trong thành phố'],'Giảm lượng khí thải từ giao thông và sản xuất.'],
  ['Cần bảo vệ động vật hoang dã có nguy cơ tuyệt chủng vì','mỗi loài có vai trò trong hệ sinh thái, mất đi sẽ gây mất cân bằng',['chúng có thể thay thế vật nuôi','chúng không có vai trò gì','chúng làm giảm đa dạng sinh học'],'Bảo vệ loài là bảo vệ đa dạng sinh học.'],
  ['Hậu quả của biến đổi khí hậu đối với vùng Đồng bằng sông Cửu Long là','nước biển dâng, xâm nhập mặn',['nhiệt độ giảm quanh năm','động đất thường xuyên','băng tuyết phủ kín'],'Băng tan làm mực nước biển dâng.']]]});
BT(47,{rac:['VD',r=>{const p=r.pick([4,5,6]),k=r.pick([.8,.9,1.2]),q=r.pick([20,25,30,40]);return{d:`Một gia đình có ${p} người, mỗi người thải ra trung bình ${so(k)} kg rác một ngày. Nhờ phân loại, ${q}% lượng rác được tái chế.`,h:'khối lượng rác được tái chế của gia đình trong 30 ngày',a:p*k*30*q/100,u:'kg',w:[p*k*30,p*k*30*(100-q)/100,k*30*q/100],s:`${p} · ${so(k)} · 30 = ${so(p*k*30)} kg; ${so(p*k*30)} · ${q}% = ${so(p*k*30*q/100)} kg.`}}]});
DT(47,{on:['VD','Một con sông chảy qua khu công nghiệp có nước đen, mùi hôi, cá chết hàng loạt.',[
  ['Nước thải công nghiệp chưa xử lí có thể là nguyên nhân gây ô nhiễm.','Cá chết là nguyên nhân đầu tiên làm nước sông ô nhiễm.','Chất thải độc hại làm cá chết.'],
  ['Cá chết có thể do nước thiếu oxygen và có chất độc.','Cá chết do nước có quá nhiều oxygen.','Chất hữu cơ phân huỷ làm giảm oxygen trong nước.'],
  ['Cần xử lí nước thải trước khi xả ra sông.','Nên pha loãng nước thải rồi tiếp tục xả ra sông mà không xử lí.','Phải xử lí đạt tiêu chuẩn.'],
  ['Dùng nước sông này để tưới rau có thể gây hại cho người ăn.','Dùng nước sông này để tưới rau giúp rau sạch hơn.','Kim loại nặng, chất độc tích luỹ trong rau.']]]});
CTL(47,{tr:['VDC','Rác thải nhựa đang là vấn đề nghiêm trọng ở nhiều địa phương.',[
  ['Nêu hai tác hại của rác thải nhựa đối với môi trường và sinh vật.',[['Khó phân huỷ, tồn tại rất lâu trong đất, nước, gây ô nhiễm; đốt nhựa sinh khí độc.',.25],['Sinh vật nuốt phải hoặc bị mắc kẹt có thể chết; hạt vi nhựa theo chuỗi thức ăn vào cơ thể người.',.25]]],
  ['Đề xuất hai việc học sinh có thể làm để giảm rác thải nhựa.',[['Hạn chế dùng đồ nhựa một lần; dùng bình nước, túi vải nhiều lần.',.25],['Phân loại, thu gom rác nhựa để tái chế; tuyên truyền cho bạn bè, gia đình.',.25]]]]]});
}
