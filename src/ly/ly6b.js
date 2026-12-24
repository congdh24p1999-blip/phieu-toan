/* ================================================================
   Vật lí 6 (phần Vật lí của Khoa học tự nhiên 6): Chương I Mở đầu về Khoa học tự nhiên, Bài 5 – 8 (các phép đo)
   Hình: hinhThuoc, hinhCDH, hinhDHo, hinhNKe ở ly-nen.js. GHĐ: giới hạn đo, ĐCNN: độ chia nhỏ nhất.
   ================================================================ */
LY_G=6;
{
const duoi=(n,L,r)=>r.shuffle(L).slice(0,n);
/* ---------------- Bài 5. Đo chiều dài ---------------- */
LT(5,'dv','NB','đơn vị và dụng cụ đo chiều dài',[
  ['Đơn vị đo chiều dài trong hệ đo lường hợp pháp của nước ta là mét (m).','Đơn vị đo chiều dài trong hệ đo lường hợp pháp của nước ta là kilôgam (kg).','Kilôgam là đơn vị đo khối lượng.'],
  ['Giới hạn đo của thước là chiều dài lớn nhất ghi trên thước.','Giới hạn đo của thước là chiều dài giữa hai vạch chia liên tiếp.','Chiều dài giữa hai vạch chia liên tiếp là độ chia nhỏ nhất.'],
  ['Độ chia nhỏ nhất của thước là chiều dài giữa hai vạch chia liên tiếp trên thước.','Độ chia nhỏ nhất của thước là chiều dài lớn nhất ghi trên thước.','Chiều dài lớn nhất ghi trên thước là giới hạn đo.'],
  ['Người ta dùng thước để đo chiều dài.','Người ta dùng cân để đo chiều dài.','Cân dùng để đo khối lượng.'],
  ['1 km bằng 1 000 m.','1 km bằng 100 m.','kilô nghĩa là 1 000.'],
  ['1 m bằng 100 cm.','1 m bằng 10 cm.','1 m = 10 dm = 100 cm = 1 000 mm.']]);
const CDO=[
  ['Cần ước lượng chiều dài cần đo để chọn thước thích hợp.','Không cần ước lượng, dùng thước nào cũng được.','Chọn thước có giới hạn đo và độ chia nhỏ nhất phù hợp.'],
  ['Đặt thước dọc theo chiều dài cần đo, vạch số 0 ngang với một đầu của vật.','Đặt thước chéo so với chiều dài cần đo.','Đặt chéo thì kết quả đo sai.'],
  ['Mắt nhìn theo hướng vuông góc với cạnh thước ở đầu kia của vật.','Mắt nhìn xiên từ bên trái để đọc kết quả.','Nhìn xiên làm đọc sai kết quả.'],
  ['Kết quả đo được ghi theo độ chia nhỏ nhất của thước.','Kết quả đo được ghi tuỳ ý, không cần theo độ chia nhỏ nhất.','Đọc và ghi theo vạch chia gần nhất với đầu kia của vật.'],
  ['Dùng thước dây để đo vòng eo thuận tiện hơn thước thẳng cứng.','Dùng thước thẳng cứng để đo vòng eo thuận tiện hơn thước dây.','Thước dây mềm, ôm theo được đường cong.'],
  ['Có thể đo thể tích vật rắn không thấm nước, bỏ lọt bình chia độ bằng cách thả chìm vật vào nước.','Không thể đo thể tích hòn đá vì hòn đá có hình dạng không đều.','Thể tích phần nước dâng lên bằng thể tích của vật.']];
LT(5,'cd','TH','cách đo chiều dài và đo thể tích',CDO);
HD(5,{
  dvi:['NB','Đơn vị đo chiều dài hợp pháp của nước ta là','mét (m).',['kilôgam (kg).','giây (s).','lít (L).'],'Các đơn vị khác thường dùng: km, dm, cm, mm.'],
  ghd:['NB','Giới hạn đo của thước là','chiều dài lớn nhất ghi trên thước.',['chiều dài giữa hai vạch chia liên tiếp.','chiều dài nhỏ nhất ghi trên thước.','bề rộng của thước.'],'Viết tắt là GHĐ.'],
  vai:['TH','Để đo chu vi miệng cốc, dụng cụ thích hợp nhất là','thước dây.',['thước kẻ thẳng 20 cm.','thước cuộn 30 m.','cân đồng hồ.'],'Thước dây mềm, quấn được quanh miệng cốc.'],
  san:['TH','Để đo chiều dài sân trường, dụng cụ thích hợp nhất là','thước cuộn có giới hạn đo 30 m.',['thước kẻ có giới hạn đo 30 cm.','thước dây có giới hạn đo 1,5 m.','thước kẹp.'],'Sân trường dài hàng chục mét nên cần thước có giới hạn đo lớn.'],
  bt:['TH','Khi đo thể tích hòn đá bằng bình tràn và bình chứa, thể tích hòn đá bằng','thể tích nước tràn từ bình tràn sang bình chứa.',['thể tích của bình tràn.','thể tích nước còn lại trong bình tràn.','thể tích của bình chứa.'],'Hòn đá chiếm chỗ bao nhiêu thì nước tràn ra bấy nhiêu.'],
  sai:['TH','Nguyên nhân nào sau đây gây ra sai số khi đo chiều dài?','Đặt mắt nhìn xiên khi đọc kết quả.',['Chọn thước có độ chia nhỏ nhất phù hợp.','Đặt vạch số 0 trùng với đầu của vật.','Đặt thước dọc theo chiều dài của vật.'],'Mắt phải nhìn vuông góc với cạnh thước.'],
  mh:['NB','Màn hình ti vi, điện thoại thường được đo bằng đơn vị','inch.',['năm ánh sáng.','dặm.','mét khối.'],'1 inch = 2,54 cm.']
});
const VTH=[['chiều dài quyển sách giáo khoa','thước kẻ có GHĐ 30 cm, ĐCNN 1 mm'],['chiều dài phòng học','thước cuộn có GHĐ 10 m, ĐCNN 1 cm'],['vòng ngực của cơ thể','thước dây có GHĐ 1,5 m, ĐCNN 1 mm'],['đường kính ngoài của ống nhỏ','thước kẹp có GHĐ 150 mm, ĐCNN 0,1 mm']];
const UL=[['chiều cao cửa ra vào phòng học','2 m',['2 cm','20 m','200 m']],['chiều dài bút chì mới','17 cm',['17 mm','17 dm','17 m']],['bề dày đồng xu','2 mm',['2 cm','2 dm','2 m']],['chiều dài sân bóng đá','100 m',['100 cm','100 km','10 dm']],['quãng đường từ Hà Nội đến Hải Phòng','120 km',['120 m','120 dm','12 m']]];
NX(5,{
  ch:['TH',r=>{const x=r.pick(VTH);return{q:`Để đo ${x[0]}, thước nào phù hợp nhất?`,a:hoa1(x[1])+'.',w:VTH.filter(y=>y!==x).map(y=>hoa1(y[1])+'.'),s:`Chọn thước có giới hạn đo lớn hơn kích thước cần đo, độ chia nhỏ nhất và hình dạng phù hợp: ${x[1]}.`}}],
  ul:['NB',r=>{const x=r.pick(UL);return{q:`Giá trị nào sau đây gần đúng nhất với ${x[0]}?`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:`${hoa1(x[0])} vào khoảng ${x[1]}.`}}],
  dk:['VD',r=>{const L=[[15.3,'0,1 cm',['0,2 cm','0,5 cm','1 cm']],[12.7,'0,1 cm',['0,2 cm','0,5 cm','1 cm']],[15.4,'0,2 cm',['0,5 cm','1 cm','0,3 cm']],[14.2,'0,2 cm',['0,5 cm','1 cm','0,3 cm']],[14.5,'0,5 cm',['0,2 cm','0,3 cm','1 cm']],[17.5,'0,5 cm',['0,2 cm','0,4 cm','1 cm']]];const x=r.pick(L);return{q:`Kết quả đo chiều dài một vật được ghi đúng là ${so(x[0])} cm. Độ chia nhỏ nhất của thước đã dùng có thể là`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:`Kết quả đo phải là bội của độ chia nhỏ nhất: ${so(x[0])} chia hết cho ${x[1].split(' ')[0]}, không chia hết cho các giá trị còn lại.`}}]
});
const DDV=[['km','m',1000],['m','cm',100],['m','mm',1000],['m','dm',10],['dm','cm',10],['cm','mm',10]];
BT(5,{
  doi:['NB',r=>{const [a,b,k]=r.pick(DDV),x=r.pick([.5,1.2,1.5,2.5,3,4.5,.8,2]);return{d:`Một vật có chiều dài ${so(x)} ${a}.`,h:`chiều dài của vật tính theo ${b}`,a:+(x*k).toFixed(4),u:b,w:[x*k*10,x*k/10,x*k*100],s:`1 ${a} = ${so(k)} ${b}; ${so(x)}·${so(k)} = ${so(x*k)} ${b}.`}}],
  dn:['TH',r=>{const [a,b,k]=r.pick(DDV),x=r.pick([.5,1.2,1.5,2.5,3,4.5,.8]);return{d:`Một đoạn dài ${so(+(x*k).toFixed(4))} ${b}.`,h:`độ dài đoạn đó tính theo ${a}`,a:x,u:a,w:[x*10,x/10,x*100],s:`${so(+(x*k).toFixed(4))}/${so(k)} = ${so(x)} ${a}.`}}],
  tnd:['NB',r=>{const x=r.int(12,68)/10;return{d:`Dùng thước đo chiều dài một vật như hình vẽ, vạch chia nhỏ nhất của thước ứng với 1 mm.${hinhThuoc(x,1)}`,h:'chiều dài của vật',a:x,u:'cm',w:[x+.5,Math.abs(x-.5),x*10],s:`Đầu kia của vật ngang với vạch ${so(x)} cm.`}}],
  tnv:['TH',r=>{const a=r.pick([40,50,60,70]),b=r.pick([12,15,18,20,24,30]);return{d:`Bình chia độ đang chứa ${a} mL nước. Thả chìm hòn đá vào bình thì mực nước dâng lên đến vạch ${a+b} mL.`,h:'thể tích hòn đá',a:b,u:'cm³',w:[a+b,a,2*a+b],s:`${a+b} − ${a} = ${b} mL = ${b} cm³.`}}],
  tnt:['VD',r=>{const n=r.pick([5,10,20]),v=r.pick([2,3,4,5,6]),a=r.pick([30,40,50]);return{d:`Bình chia độ đang chứa ${a} mL nước. Thả chìm ${n} viên bi giống nhau vào bình thì mực nước dâng lên đến vạch ${a+n*v} mL.`,h:'thể tích một viên bi',a:v,u:'cm³',w:[n*v,(a+n*v)/n,v*2],s:`(${a+n*v} − ${a})/${n} = ${v} cm³.`}}],
  day:['VD',r=>{const n=r.pick([100,200,250]),h=r.pick([1,1.5,2,2.5,.8]);return{d:`Một quyển sách có ${2*n} trang (${n} tờ giấy). Đo bề dày của ruột sách được ${so(h)} cm.`,h:'bề dày của một tờ giấy',a:+(h*10/n).toFixed(4),u:'mm',w:[h/n,h*10/(2*n),h*100/n],s:`${so(h)} cm = ${so(h*10)} mm; ${so(h*10)}/${n} = ${so(+(h*10/n).toFixed(4))} mm.`}}],
  inch:['TH',r=>{const n=r.pick([10,20,30,40,50]);return{d:`1 inch bằng 2,54 cm. Một ti vi có đường chéo màn hình ${n} inch.`,h:'đường chéo màn hình',a:+(n*2.54).toFixed(2),u:'cm',w:[n/2.54,n*2.54*10,n+2.54],s:`${n}·2,54 = ${so(+(n*2.54).toFixed(2))} cm.`}}],
  buoc:['VDC',r=>{const b=r.pick([40,50,60]),n=r.pick([150,200,250,300,120]);return{d:`Mỗi bước chân của bạn An dài khoảng ${b} cm. An đi hết chiều dài sân trường được ${n} bước.`,h:'chiều dài sân trường',a:b*n/100,u:'m',w:[b*n/1000,b*n/10,n/b*10],s:`${b}·${n} = ${so(b*n)} cm = ${so(b*n/100)} m.`}}]
});
DEM(5,'dem1','TH','cách đo chiều dài và thể tích',CDO);
DB(5,{
  tn1:['TH',r=>{const x=r.int(21,64)/10;return{d:`Dùng thước đo chiều dài một vật như hình vẽ. Hai vạch chia liên tiếp trên thước cách nhau 1 mm.${hinhThuoc(x,1)}`,i:[
    ['Độ chia nhỏ nhất của thước là 1 mm.','Độ chia nhỏ nhất của thước là 1 cm.','Độ chia nhỏ nhất là khoảng cách giữa hai vạch chia liên tiếp.'],
    [`Chiều dài của vật là ${so(x)} cm.`,`Chiều dài của vật là ${so(x+1)} cm.`,`Đầu kia của vật ngang vạch ${so(x)} cm.`],
    [`Chiều dài của vật bằng ${so(x*10)} mm.`,`Chiều dài của vật bằng ${so(x*100)} mm.`,`${so(x)}·10 = ${so(x*10)} mm.`],
    ['Khi đọc kết quả, mắt cần nhìn vuông góc với cạnh thước.','Khi đọc kết quả, mắt có thể nhìn xiên.','Nhìn xiên làm đọc sai vạch chia.']]}}],
  d2:['VD',r=>{const a=r.pick([40,50,60]),b=r.pick([15,20,25]),c=r.pick([10,30]);return{d:`Một bình chia độ có GHĐ 100 mL, đang chứa ${a} mL nước. Thả chìm một hòn sỏi vào thì mực nước ở vạch ${a+b} mL.`,i:[
    [`Thể tích hòn sỏi là ${b} cm³.`,`Thể tích hòn sỏi là ${a+b} cm³.`,`${a+b} − ${a} = ${b} mL = ${b} cm³.`],
    ['1 mL bằng 1 cm³.','1 mL bằng 1 dm³.','1 L = 1 dm³ = 1 000 cm³ nên 1 mL = 1 cm³.'],
    ['Khi đọc, mắt phải nhìn ngang với mực nước trong bình.','Khi đọc, mắt phải nhìn từ trên miệng bình xuống.','Nhìn ngang mực chất lỏng thì đọc mới đúng.'],
    [`Nếu thả thêm một hòn sỏi giống hệt thì mực nước ở vạch ${a+2*b} mL.`,`Nếu thả thêm một hòn sỏi giống hệt thì mực nước vẫn ở vạch ${a+b} mL.`,`${a+b} + ${b} = ${a+2*b} mL.`]]}}]
});
TA(5,{
  t1:['TH',r=>{const x=r.pick([1.2,1.5,2.4]),y=r.pick([35,45,60]);return{d:'',p:[
    [`Đổi đơn vị: ${so(x)} km = … m; ${y} mm = … cm.`,[[`${so(x)} km = ${so(x*1000)} m`,.25],[`${y} mm = ${so(y/10)} cm`,.25]]],
    ['Nêu cách đo chiều dài quyển sách bằng thước kẻ.',[['Ước lượng, chọn thước phù hợp; đặt thước dọc theo chiều dài sách, vạch 0 ngang với một đầu',.25],['Mắt nhìn vuông góc với thước, đọc và ghi kết quả theo độ chia nhỏ nhất',.25]]]]}}],
  t2:['VD',r=>{const a=r.pick([45,50,55]),b=r.pick([12,18,24]);return{d:`Có bình chia độ, nước và một hòn đá nhỏ không thấm nước. Lúc đầu bình chứa ${a} mL nước, khi thả chìm hòn đá mực nước ở vạch ${a+b} mL.`,p:[
    ['Tính thể tích hòn đá.',[['Thể tích hòn đá bằng thể tích nước dâng lên',.25],[`${a+b} − ${a} = ${b} mL = ${b} cm³`,.25]]],
    ['Nếu hòn đá không bỏ lọt bình chia độ thì đo thể tích của nó thế nào?',[['Dùng bình tràn đổ đầy nước, thả chìm hòn đá vào, hứng nước tràn ra',.25],['Đổ nước tràn ra vào bình chia độ, thể tích nước này bằng thể tích hòn đá',.25]]]]}}],
  t3:['VDC',()=>({d:'Cho một thước kẻ có ĐCNN 1 mm và một quyển vở 100 tờ.',p:[
    ['Vì sao không thể đo trực tiếp bề dày một tờ giấy bằng thước này?',[['Một tờ giấy mỏng hơn 1 mm nhiều',.25],['Nhỏ hơn độ chia nhỏ nhất của thước nên không đọc được',.25]]],
    ['Nêu cách xác định bề dày một tờ giấy.',[['Đo bề dày của cả 100 tờ giấy (không tính bìa)',.25],['Chia kết quả cho 100',.25]]]]})]
});

/* ---------------- Bài 6. Đo khối lượng ---------------- */
LT(6,'dv','NB','đơn vị và dụng cụ đo khối lượng',[
  ['Đơn vị đo khối lượng trong hệ đo lường hợp pháp của nước ta là kilôgam (kg).','Đơn vị đo khối lượng trong hệ đo lường hợp pháp của nước ta là mét (m).','Mét là đơn vị đo chiều dài.'],
  ['Người ta dùng cân để đo khối lượng.','Người ta dùng bình chia độ để đo khối lượng.','Bình chia độ đo thể tích chất lỏng.'],
  ['1 tấn bằng 1 000 kg.','1 tấn bằng 100 kg.','100 kg là 1 tạ.'],
  ['1 kg bằng 1 000 g.','1 kg bằng 100 g.','100 g là 1 lạng.'],
  ['1 lạng bằng 100 g.','1 lạng bằng 10 g.','1 kg = 10 lạng nên 1 lạng = 100 g.'],
  ['Khối lượng là số đo lượng chất của một vật.','Khối lượng là số đo độ dài của một vật.','Khối lượng đo bằng cân; độ dài đo bằng thước.']]);
const CCD=[
  ['Trước khi cân phải điều chỉnh để kim cân chỉ đúng vạch số 0.','Trước khi cân không cần quan tâm đến vị trí của kim cân.','Kim lệch khỏi vạch 0 thì kết quả cân sai.'],
  ['Cần ước lượng khối lượng vật để chọn cân có GHĐ phù hợp.','Có thể cân vật nặng hơn GHĐ của cân.','Cân quá giới hạn đo làm hỏng cân.'],
  ['Mắt nhìn vuông góc với mặt cân ở chỗ đầu kim khi đọc kết quả.','Mắt nhìn xiên vào mặt cân khi đọc kết quả.','Nhìn xiên thì đọc sai số chỉ.'],
  ['Phải để cân ở vị trí bằng phẳng, vững chắc.','Có thể để cân nghiêng khi cân.','Cân nghiêng cho kết quả sai.'],
  ['Nút TARE trên cân điện tử dùng để đưa số chỉ về 0, trừ khối lượng của bát đựng.','Nút TARE trên cân điện tử dùng để tắt cân.','Nhấn TARE khi đã đặt bát lên thì cân chỉ khối lượng thứ cho thêm vào.'],
  ['Khi cân hoá chất cần đựng trong giấy hoặc cốc, không đổ trực tiếp lên đĩa cân.','Khi cân hoá chất nên đổ trực tiếp lên đĩa cân.','Hoá chất làm hỏng, bẩn đĩa cân.']];
LT(6,'cd','TH','cách dùng cân',CCD);
HD(6,{
  dvi:['NB','Đơn vị đo khối lượng hợp pháp của nước ta là','kilôgam (kg).',['mét (m).','lít (L).','giây (s).'],'Các đơn vị khác: mg, g, lạng, yến, tạ, tấn.'],
  hop:['TH','Trên hộp sữa có ghi “Khối lượng tịnh 380 g”. Con số này cho biết','khối lượng của sữa trong hộp.',['khối lượng của cả hộp và sữa.','khối lượng của vỏ hộp.','thể tích của sữa trong hộp.'],'Khối lượng tịnh là khối lượng phần chứa bên trong, không kể vỏ.'],
  bien:['TH','Trên một cây cầu có biển báo ghi 10T. Con số này cho biết','xe có khối lượng trên 10 tấn không được đi qua.',['xe phải chạy với tốc độ 10 km/h.','cầu dài 10 m.','chỉ có 10 xe được đi qua.'],'T là tấn; biển hạn chế khối lượng của xe.'],
  y:['TH','Khi mua thịt ở chợ, người bán thường dùng loại cân nào?','Cân đồng hồ.',['Cân tiểu li.','Cân ô tô.','Cân y tế.'],'Cân đồng hồ có giới hạn đo vài kilôgam, dùng ở chợ rất tiện.'],
  tl:['TH','Để cân khối lượng chiếc nhẫn vàng nên dùng','cân tiểu li (cân điện tử có ĐCNN rất nhỏ).',['cân tạ.','cân đồng hồ có GHĐ 60 kg.','cân y tế.'],'Nhẫn vàng rất nhẹ và quý nên cần cân có độ chia nhỏ nhất rất nhỏ.'],
  sai:['TH','Thao tác nào sau đây <b>sai</b> khi dùng cân đồng hồ?','Đọc kết quả khi kim còn đang dao động.',['Chỉnh kim về vạch số 0 trước khi cân.','Đặt vật nhẹ nhàng lên đĩa cân.','Mắt nhìn vuông góc với mặt cân.'],'Phải đợi kim đứng yên rồi mới đọc.'],
  tu:['NB','Nút TARE trên cân điện tử dùng để','đưa số hiển thị về 0 khi đã đặt vật đựng lên cân.',['chọn đơn vị đo.','bật đèn chiếu sáng.','in kết quả.'],'Nút UNITS mới dùng để chọn đơn vị.']
});
const CAN=[['một viên thuốc','cân điện tử có GHĐ 200 g, ĐCNN 0,01 g'],['một túi cam khoảng 3 kg','cân đồng hồ có GHĐ 5 kg, ĐCNN 20 g'],['một học sinh lớp 6','cân y tế có GHĐ 120 kg, ĐCNN 100 g'],['một xe tải chở hàng','cân ô tô có GHĐ 60 tấn, ĐCNN 10 kg']];
NX(6,{
  ch:['TH',r=>{const x=r.pick(CAN);return{q:`Để đo khối lượng của ${x[0]}, cân nào phù hợp nhất?`,a:hoa1(x[1])+'.',w:CAN.filter(y=>y!==x).map(y=>hoa1(y[1])+'.'),s:'Chọn cân có giới hạn đo lớn hơn khối lượng cần đo và độ chia nhỏ nhất phù hợp.'}}],
  ul:['NB',r=>{const T=[['quả trứng gà','60 g',['60 mg','6 kg','60 kg']],['một học sinh lớp 6','38 kg',['38 g','3,8 kg','38 tạ']],['quyển sách Khoa học tự nhiên 6','350 g',['350 mg','35 kg','350 kg']],['chiếc xe máy','110 kg',['110 g','11 tấn','1,1 kg']],['bao gạo lớn','50 kg',['50 g','5 tấn','50 mg']]],x=r.pick(T);return{q:`Khối lượng của ${x[0]} khoảng bao nhiêu?`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:`${hoa1(x[0])} có khối lượng vào khoảng ${x[1]}.`}}],
  ss:['TH',r=>{const T=[['0,5 kg',500],['4 lạng',400],['650 g',650],['0,3 kg',300],['7 lạng',700],['850 g',850]],L=duoi(4,T,r),to=r.chance(.5),x=L.slice().sort((a,b)=>a[1]-b[1])[to?3:0];return{q:`Khối lượng nào sau đây ${to?'lớn':'nhỏ'} nhất?`,a:x[0]+'.',w:L.filter(y=>y!==x).map(y=>y[0]+'.'),s:`Đổi ra gam: ${L.map(y=>`${y[0]} = ${y[1]} g`).filter(z=>!/^(\d+ g) = \1$/.test(z)).join('; ')||'các số đã cùng đơn vị'}. ${to?'Lớn':'Nhỏ'} nhất là ${x[0]}.`}}]
});
const DKL=[['kg','g',1000],['tấn','kg',1000],['tạ','kg',100],['lạng','g',100],['g','mg',1000],['kg','lạng',10]];
BT(6,{
  doi:['NB',r=>{const [a,b,k]=r.pick(DKL),x=r.pick([.5,1.2,1.5,2.5,3,4.5,.8,2]);return{d:`Một vật có khối lượng ${so(x)} ${a}.`,h:`khối lượng của vật tính theo ${b}`,a:+(x*k).toFixed(4),u:b,w:[x*k*10,x*k/10,x*k*100],s:`1 ${a} = ${so(k)} ${b}; ${so(x)}·${so(k)} = ${so(x*k)} ${b}.`}}],
  tncan:['NB',r=>{const x=[1.25,1.75,2.25,2.75,3.25,3.75,1.5,3.5,.75][r.int(0,8)];return{d:`Kim của cân đồng hồ chỉ như hình vẽ khi đặt túi hoa quả lên cân. Trên mặt cân, 1 kg được chia thành 20 khoảng bằng nhau.${hinhCDH(5,.05,1,x)}`,h:'khối lượng của túi hoa quả',a:x,u:'kg',w:[x+.5,Math.abs(x-.5)||x+1,x*10],s:`Mỗi khoảng ứng với 1/20 = 0,05 kg. Kim chỉ ${so(x)} kg.`}}],
  bi:['TH',r=>{const v=r.pick([150,200,250]),m=r.pick([350,400,450,480,520]);return{d:`Cân một cái bát không được ${v} g, cân bát đựng gạo được ${m+v} g.`,h:'khối lượng gạo trong bát',a:m,u:'g',w:[m+v,v,m+2*v],s:`${m+v} − ${v} = ${m} g.`}}],
  tui:['VD',r=>{const n=r.pick([4,5,8,10,20]),m=r.pick([150,200,250,400,500]);return{d:`Chia đều ${so(n*m/1000)} kg đường vào ${n} túi.`,h:'khối lượng đường trong mỗi túi',a:m,u:'g',w:[n*m,m/10,m*2],s:`${so(n*m/1000)} kg = ${so(n*m)} g; ${so(n*m)}/${n} = ${m} g.`}}],
  tap:['TH',r=>{const n=r.pick([10,20,25,40,50]),m=r.pick([2,3,4,5,6]);return{d:`Cân ${n} chiếc kẹp giấy giống nhau được ${n*m} g.`,h:'khối lượng của một chiếc kẹp giấy',a:m,u:'g',w:[n*m,n/m,2*m],s:`${n*m}/${n} = ${m} g.`}}],
  cau:['VDC',r=>{const x=r.pick([3,4,5]),b=r.pick([50,100]),n=r.pick([40,50,60]);return{d:`Một xe tải khi không chở hàng có khối lượng ${x} tấn, chở ${n} bao xi măng, mỗi bao ${b} kg.`,h:'khối lượng của cả xe và hàng',a:x+n*b/1000,u:'tấn',w:[n*b/1000,x+n*b/100,x+n*b/10000],s:`Hàng: ${n}·${b} = ${so(n*b)} kg = ${so(n*b/1000)} tấn; tổng ${x} + ${so(n*b/1000)} = ${so(x+n*b/1000)} tấn.`}}]
});
DEM(6,'dem1','TH','cách dùng cân',CCD);
DB(6,{
  tn1:['TH',r=>{const x=r.pick([1.25,1.75,2.25,2.75,3.25,3.75]);return{d:`Dùng cân đồng hồ để cân một túi khoai, kim cân chỉ như hình vẽ. Trên mặt cân, 1 kg được chia thành 20 khoảng bằng nhau.${hinhCDH(5,.05,1,x)}`,i:[
    ['Giới hạn đo của cân là 5 kg.','Giới hạn đo của cân là 1 kg.','Số lớn nhất ghi trên mặt cân là 5.'],
    ['Độ chia nhỏ nhất của cân là 50 g.','Độ chia nhỏ nhất của cân là 1 kg.','1 kg chia thành 20 khoảng: 1 000/20 = 50 g.'],
    [`Khối lượng của túi khoai là ${so(x)} kg.`,`Khối lượng của túi khoai là ${so(x+1)} kg.`,`Kim chỉ ${so(x)} kg.`],
    ['Trước khi cân phải chỉnh để kim chỉ vạch số 0.','Không cần chỉnh kim về vạch số 0 trước khi cân.','Kim lệch khỏi vạch 0 làm kết quả sai.']]}}],
  d2:['VD',r=>{const v=r.pick([120,150,200]),m=r.pick([250,300,350]);return{d:`Bạn Mai đặt một cái cốc lên cân điện tử, cân chỉ ${v} g. Mai nhấn nút TARE rồi rót nước vào cốc, cân chỉ ${m} g.`,i:[
    [`Khối lượng của cốc là ${v} g.`,`Khối lượng của cốc là ${m} g.`,'Số chỉ ban đầu khi chỉ có cốc.'],
    ['Sau khi nhấn nút TARE, cân chỉ 0 g.',`Sau khi nhấn nút TARE, cân vẫn chỉ ${v} g.`,'TARE đưa số hiển thị về 0.'],
    [`Khối lượng nước trong cốc là ${m} g.`,`Khối lượng nước trong cốc là ${m-v} g.`,'Sau khi nhấn TARE, cân chỉ khối lượng nước rót thêm.'],
    [`Khối lượng của cả cốc và nước là ${m+v} g.`,`Khối lượng của cả cốc và nước là ${m} g.`,`${v} + ${m} = ${m+v} g.`]]}}]
});
TA(6,{
  t1:['TH',r=>{const x=r.pick([1.5,2.4,3.2]),y=r.pick([4,6,8]);return{d:'',p:[
    [`Đổi đơn vị: ${so(x)} tấn = … kg; ${y} lạng = … g.`,[[`${so(x)} tấn = ${so(x*1000)} kg`,.25],[`${y} lạng = ${y*100} g`,.25]]],
    ['Nêu các bước chính khi dùng cân đồng hồ để cân một túi hoa quả.',[['Ước lượng, chọn cân phù hợp; chỉnh kim về vạch số 0; đặt túi hoa quả lên đĩa cân',.25],['Đợi kim đứng yên, mắt nhìn vuông góc với mặt cân, đọc và ghi kết quả',.25]]]]}}],
  t2:['VD',r=>{const v=r.pick([300,400,500]),n=r.pick([10,12,20]),g=r.pick([150,200,250]);return{d:`Một giỏ đựng ${n} quả cam giống nhau có khối lượng ${so((v+n*g)/1000)} kg. Giỏ không nặng ${v} g.`,p:[
    ['Tính khối lượng của cam trong giỏ.',[[`${so((v+n*g)/1000)} kg = ${so(v+n*g)} g`,.25],[`${so(v+n*g)} − ${v} = ${so(n*g)} g`,.25]]],
    ['Tính khối lượng trung bình của một quả cam.',[['Lấy khối lượng cam chia cho số quả',.25],[`${so(n*g)}/${n} = ${g} g`,.25]]]]}}],
  t3:['VDC',()=>({d:'Có 9 viên bi giống hệt nhau về bề ngoài, trong đó có một viên nặng hơn, các viên còn lại nặng bằng nhau. Chỉ có một cân hai đĩa, không có quả cân.',p:[
    ['Lần cân thứ nhất nên làm thế nào?',[['Chia thành 3 nhóm, mỗi nhóm 3 viên, đặt 2 nhóm lên hai đĩa cân',.25],['Đĩa nào nặng hơn thì viên nặng ở nhóm đó; cân thăng bằng thì viên nặng ở nhóm còn lại',.25]]],
    ['Lần cân thứ hai làm thế nào để tìm được viên nặng?',[['Lấy 2 trong 3 viên của nhóm có viên nặng đặt lên hai đĩa cân',.25],['Đĩa nào nặng hơn thì đó là viên nặng; cân thăng bằng thì viên còn lại là viên nặng',.25]]]]})]
});

/* ---------------- Bài 7. Đo thời gian ---------------- */
LT(7,'dv','NB','đơn vị và dụng cụ đo thời gian',[
  ['Đơn vị đo thời gian trong hệ đo lường hợp pháp của nước ta là giây (s).','Đơn vị đo thời gian trong hệ đo lường hợp pháp của nước ta là mét (m).','Mét là đơn vị đo chiều dài.'],
  ['1 giờ bằng 3 600 giây.','1 giờ bằng 60 giây.','1 giờ = 60 phút = 3 600 giây.'],
  ['1 ngày có 24 giờ.','1 ngày có 12 giờ.','Một ngày đêm có 24 giờ.'],
  ['Người ta dùng đồng hồ để đo thời gian.','Người ta dùng nhiệt kế để đo thời gian.','Nhiệt kế đo nhiệt độ.'],
  ['Đồng hồ bấm giây thích hợp để đo thời gian chạy 100 m.','Đồng hồ treo tường không có kim giây thích hợp để đo thời gian chạy 100 m.','Cần đồng hồ có độ chia nhỏ nhất nhỏ, dễ bấm bắt đầu và dừng.'],
  ['1 phút bằng 60 giây.','1 phút bằng 100 giây.','Phút, giây đổi theo 60.']]);
const DT=[
  ['Trước khi đo bằng đồng hồ bấm giây phải nhấn nút Reset để đưa về số 0.','Đồng hồ bấm giây luôn tự về số 0 khi bắt đầu đo.','Không đưa về 0 thì kết quả bị cộng thêm lần đo trước.'],
  ['Nhấn nút Start để bắt đầu, nhấn nút Stop để kết thúc phép đo.','Nhấn nút Stop để bắt đầu, nhấn nút Start để kết thúc phép đo.','Start: bắt đầu, Stop: dừng.'],
  ['Cần ước lượng khoảng thời gian cần đo để chọn đồng hồ thích hợp.','Loại đồng hồ nào cũng dùng được cho mọi phép đo thời gian.','Đồng hồ có GHĐ, ĐCNN khác nhau.'],
  ['Bấm đồng hồ chậm so với lúc bắt đầu thì thời gian đo được ngắn hơn thực tế.','Bấm đồng hồ chậm so với lúc bắt đầu thì thời gian đo được dài hơn thực tế.','Đồng hồ bắt đầu chạy muộn nên đo thiếu.'],
  ['Đo nhiều lần rồi lấy giá trị trung bình giúp kết quả đáng tin cậy hơn.','Đo nhiều lần làm kết quả kém tin cậy hơn.','Lấy trung bình giảm ảnh hưởng sai sót của mỗi lần đo.'],
  ['Đồng hồ cát có thể dùng để đo một khoảng thời gian định sẵn.','Đồng hồ cát cho biết chính xác giờ trong ngày.','Đồng hồ cát chỉ đo khoảng thời gian cát chảy hết.']];
LT(7,'dt','TH','cách đo thời gian',DT);
HD(7,{
  dvi:['NB','Đơn vị đo thời gian hợp pháp của nước ta là','giây (s).',['kilôgam (kg).','mét (m).','độ C (°C).'],'Các đơn vị khác: phút, giờ, ngày…'],
  bam:['TH','Để đo thời gian chạy 100 m của học sinh, dụng cụ thích hợp nhất là','đồng hồ bấm giây.',['đồng hồ treo tường.','đồng hồ cát.','đồng hồ mặt trời.'],'Đồng hồ bấm giây có độ chia nhỏ nhất nhỏ, dễ bắt đầu và dừng.'],
  mt:['TH','Đồng hồ mặt trời xác định giờ dựa vào','bóng của một vật dưới ánh nắng.',['tiếng gà gáy.','lượng cát chảy.','sức căng của lò xo.'],'Bóng của vật đổi hướng khi Mặt Trời dịch chuyển trên bầu trời.'],
  re:['NB','Nút Reset trên đồng hồ bấm giây dùng để','đưa đồng hồ về số 0.',['bắt đầu đo.','tắt đồng hồ.','cộng dồn các lần đo.'],'Phải đưa đồng hồ về 0 trước mỗi lần đo.'],
  tt:['TH','Các thao tác dùng đồng hồ bấm giây: (1) nhấn Stop khi kết thúc; (2) nhấn Reset đưa về 0; (3) nhấn Start khi bắt đầu. Thứ tự đúng là','(2), (3), (1).',['(1), (2), (3).','(3), (2), (1).','(1), (3), (2).'],'Đưa về 0, bắt đầu, kết thúc.'],
  cn:['TH','Trong cuộc đua xe đạp, trọng tài bấm đồng hồ muộn hơn lúc xuất phát. Thời gian ghi được','ngắn hơn thời gian thực.',['dài hơn thời gian thực.','bằng thời gian thực.','gấp đôi thời gian thực.'],'Đồng hồ bắt đầu chạy muộn nên thiếu khoảng thời gian đầu.']
});
const KTG=[['chạy 60 m','10 giây',['10 phút','10 giờ','10 ngày']],['một tiết học','45 phút',['45 giây','45 giờ','4 giờ 5 phút']],['đánh răng','3 phút',['3 giây','3 giờ','3 ngày']],['ngủ ban đêm','8 giờ',['8 phút','8 giây','8 ngày']],['nấu chín cơm bằng nồi điện','40 phút',['40 giây','4 giây','40 giờ']]];
const CDN=[['đun sôi ấm nước','đồng hồ đeo tay'],['bơi 50 m của vận động viên','đồng hồ bấm giây'],['tan hết viên thuốc sủi trong nước','đồng hồ bấm giây'],['làm hết bài kiểm tra 45 phút','đồng hồ treo tường']];
NX(7,{
  ul:['NB',r=>{const x=r.pick(KTG);return{q:`Thời gian để ${x[0]==='một tiết học'?'học một tiết ở trường':x[0]} khoảng bao nhiêu?`,a:x[1]+'.',w:x[2].map(y=>y+'.'),s:`Ước lượng trong thực tế: khoảng ${x[1]}.`}}],
  ss:['TH',r=>{const T=[['1,5 giờ',90],['80 phút',80],['5 000 giây',5000/60],['1 giờ 40 phút',100],['1 giờ 15 phút',75],['4 200 giây',70]],L=duoi(4,T,r),to=r.chance(.5),x=L.slice().sort((a,b)=>a[1]-b[1])[to?3:0];return{q:`Khoảng thời gian nào sau đây ${to?'dài':'ngắn'} nhất?`,a:x[0]+'.',w:L.filter(y=>y!==x).map(y=>y[0]+'.'),s:`Đổi ra phút rồi so sánh: 1,5 giờ = 90 phút; 1 giờ = 60 phút; 60 giây = 1 phút. ${to?'Dài':'Ngắn'} nhất là ${x[0]}.`}}]
});
BT(7,{
  gp:['NB',r=>{const x=r.pick([.5,1.5,2,2.5,3,.25,1.2,.75]);return{d:`Một buổi học kéo dài ${so(x)} giờ.`,h:'thời gian đó tính theo phút',a:x*60,u:'phút',w:[x*100,x*3600,x*30],s:`${so(x)}·60 = ${so(x*60)} phút.`}}],
  pg:['NB',r=>{const x=r.pick([1.5,2,2.5,3,5,10,12]);return{d:`Một bài hát dài ${so(x)} phút.`,h:'thời lượng bài hát tính theo giây',a:x*60,u:'s',w:[x*100,x*6,x*3600],s:`${so(x)}·60 = ${so(x*60)} s.`}}],
  dg:['TH',r=>{const p=r.pick([15,30,45,90,75,120,150]);return{d:`Một bạn đi dã ngoại hết ${p} phút.`,h:'thời gian đó tính theo giờ',a:p/60,u:'giờ',w:[p/100,p/30,p*60],s:`${p}/60 = ${so(p/60)} giờ.`}}],
  kt:['TH',r=>{const h=r.pick([6,7,8,13,14]),m=r.pick([10,15,20,25,35,40]),p=r.pick([25,35,45,50,55]),e=m+p;return{d:`Một bạn bắt đầu làm bài lúc ${h} giờ ${m} phút và làm xong lúc ${h+Math.floor(e/60)} giờ${e%60?` ${e%60} phút`:''}.`,h:'thời gian bạn đó làm bài',a:p,u:'phút',w:[p+10,p+60,100-p===p?p-5:100-p],s:`Từ ${h} giờ ${m} phút đến ${h+Math.floor(e/60)} giờ${e%60?` ${e%60} phút`:''} là ${p} phút.`}}],
  tntb:['VD',r=>{const m=r.int(120,180)/10,e=r.pick([.1,.2,.3]),L=r.shuffle([m-e,m,m+e]).map(x=>+x.toFixed(1));return{d:`Ba lần đo thời gian một bạn chạy 80 m được: ${L.map(x=>so(x)+' s').join('; ')}.`,h:'thời gian trung bình',a:m,u:'s',w:[3*m,m+1,m/3],s:`(${L.map(so).join(' + ')})/3 = ${so(m)} s.`}}],
  mach:['VD',r=>{const n=r.pick([18,19,20,21,22]);return{d:`Trong 15 giây, một bạn đếm được ${n} nhịp mạch đập.`,h:'số nhịp mạch đập trong 1 phút (coi như mạch đập đều)',a:4*n,u:'nhịp',w:[15*n,2*n,n+45],s:`1 phút = 60 s, gấp 4 lần 15 s: 4·${n} = ${4*n} nhịp.`}}],
  nuoc:['VDC',r=>{const n=r.pick([20,30,40,50]),h=r.pick([1,2,5,10]);return{d:`Một vòi nước rò rỉ, mỗi phút chảy mất ${n} mL.`,h:`lượng nước bị mất trong ${h} giờ`,a:n*60*h/1000,u:'L',w:[n*h/1000*10,n*60*h/100,n*h*6/1000],s:`${h} giờ = ${h*60} phút; ${n}·${h*60} = ${so(n*60*h)} mL = ${so(n*60*h/1000)} L.`}}]
});
DEM(7,'dem1','TH','cách đo thời gian',DT);
DB(7,{
  d1:['TH',r=>{const h=r.pick([7,8]),m=r.pick([5,10,15,30]),p=r.pick([20,40,50]),e=m+p;return{d:`Hình vẽ là mặt đồng hồ lúc bắt đầu và lúc kết thúc một buổi tập thể dục buổi sáng.${hinhDHo([[h,m,'Bắt đầu'],[h+Math.floor(e/60),e%60,'Kết thúc']])}`,i:[
    [`Buổi tập bắt đầu lúc ${h} giờ ${m} phút.`,`Buổi tập bắt đầu lúc ${h} giờ ${m+5} phút.`,'Kim ngắn chỉ giờ, kim dài chỉ phút.'],
    [`Buổi tập kéo dài ${p} phút.`,`Buổi tập kéo dài ${p+10} phút.`,`Từ ${h} giờ ${m} phút đến ${h+Math.floor(e/60)} giờ${e%60?` ${e%60} phút`:''} là ${p} phút.`],
    [`Thời gian tập bằng ${so(p*60)} giây.`,`Thời gian tập bằng ${so(p*100)} giây.`,`${p}·60 = ${so(p*60)} giây.`],
    ['Dùng đồng hồ treo tường để đo thời gian buổi tập là phù hợp.','Phải dùng đồng hồ bấm giây có độ chia 0,01 giây mới đo được thời gian buổi tập.','Khoảng thời gian hàng chục phút không cần độ chính xác 0,01 giây.']]}}],
  tn1:['VD',r=>{const m=r.int(130,170)/10,e=.2;return{d:`Dùng đồng hồ bấm giây đo thời gian một bạn chạy 80 m ba lần được: ${so(+(m-e).toFixed(1))} s; ${so(m)} s; ${so(+(m+e).toFixed(1))} s.`,i:[
    [`Thời gian trung bình là ${so(m)} s.`,`Thời gian trung bình là ${so(m+e)} s.`,`Lấy tổng ba lần đo chia cho 3 được ${so(m)} s.`],
    ['Trước mỗi lần đo phải nhấn nút Reset.','Trước mỗi lần đo không cần nhấn nút Reset.','Phải đưa đồng hồ về 0.'],
    ['Lần đo có thời gian ngắn nhất là lần bạn đó chạy nhanh nhất.','Lần đo có thời gian dài nhất là lần bạn đó chạy nhanh nhất.','Cùng quãng đường, thời gian ngắn thì chạy nhanh.'],
    ['Nếu bấm Start muộn thì thời gian đo được ngắn hơn thực tế.','Nếu bấm Start muộn thì thời gian đo được dài hơn thực tế.','Đồng hồ chạy muộn nên đo thiếu.']]}}],
  d2:['NB',()=>({d:'Trong bếp có đồng hồ cát chảy hết trong 3 phút và một đồng hồ treo tường.',i:[
    ['Đồng hồ cát giúp đo khoảng thời gian 3 phút.','Đồng hồ cát cho biết bây giờ là mấy giờ.','Đồng hồ cát chỉ đo được khoảng thời gian cát chảy hết.'],
    ['Lật đồng hồ cát 2 lần liên tiếp thì đo được 6 phút.','Lật đồng hồ cát 2 lần liên tiếp thì đo được 5 phút.','2·3 = 6 phút.'],
    ['3 phút bằng 180 giây.','3 phút bằng 300 giây.','3·60 = 180 giây.'],
    ['Đồng hồ treo tường cho biết giờ trong ngày.','Đồng hồ treo tường dùng để đo khối lượng.','Đồng hồ dùng để đo thời gian.']]})]
});
TA(7,{
  t1:['TH',r=>{const x=r.pick([1.5,2.5]),y=r.pick([3,4,5]);return{d:'',p:[
    [`Đổi đơn vị: ${so(x)} giờ = … phút; ${y} phút = … giây.`,[[`${so(x)} giờ = ${so(x*60)} phút`,.25],[`${y} phút = ${y*60} giây`,.25]]],
    ['Nêu cách dùng đồng hồ bấm giây để đo thời gian một bạn chạy 60 m.',[['Nhấn Reset đưa đồng hồ về 0; nhấn Start khi bạn bắt đầu chạy',.25],['Nhấn Stop khi bạn tới đích; đọc và ghi kết quả',.25]]]]}}],
  t2:['VD',r=>{const h=r.pick([6,7]),m=r.pick([20,25,30]),p=r.pick([15,20,25]);return{d:`Bạn Hoa cần có mặt ở trường lúc ${h+1} giờ. Thời gian đi từ nhà đến trường là ${p} phút.`,p:[
    ['Hoa phải ra khỏi nhà muộn nhất lúc mấy giờ?',[[`Lấy ${h+1} giờ trừ ${p} phút`,.25],[`Muộn nhất lúc ${h} giờ ${60-p} phút`,.25]]],
    [`Nếu Hoa ra khỏi nhà lúc ${h} giờ ${m} phút thì đến trường sớm bao nhiêu phút?`,[[`Đến trường lúc ${h} giờ ${m+p} phút`,.25],[`Sớm ${60-m-p} phút`,.25]]]]}}]
});

/* ---------------- Bài 8. Đo nhiệt độ ---------------- */
LT(8,'nd','NB','nhiệt độ và nhiệt kế',[
  ['Nhiệt độ là số đo độ nóng, lạnh của một vật.','Nhiệt độ là số đo lượng chất của một vật.','Số đo lượng chất là khối lượng.'],
  ['Dụng cụ đo nhiệt độ là nhiệt kế.','Dụng cụ đo nhiệt độ là lực kế.','Lực kế dùng để đo lực.'],
  ['Trong thang Celsius, nhiệt độ của nước đá đang tan là 0 °C.','Trong thang Celsius, nhiệt độ của nước đá đang tan là 32 °C.','32 là số ứng với nước đá đang tan trong thang Fahrenheit.'],
  ['Trong thang Celsius, nhiệt độ của hơi nước đang sôi là 100 °C.','Trong thang Celsius, nhiệt độ của hơi nước đang sôi là 212 °C.','212 là số ứng với nước đang sôi trong thang Fahrenheit.'],
  ['Nhiệt độ thấp hơn 0 °C gọi là độ âm.','Không có nhiệt độ nào thấp hơn 0 °C.','Ví dụ ngăn đông tủ lạnh có nhiệt độ khoảng −18 °C.'],
  ['Vật càng nóng thì nhiệt độ của vật càng cao.','Vật càng nóng thì nhiệt độ của vật càng thấp.','Nhiệt độ cho biết mức độ nóng, lạnh.']]);
const NK=[
  ['Nhiệt kế dùng chất lỏng hoạt động dựa trên sự nở vì nhiệt của chất lỏng.','Nhiệt kế dùng chất lỏng hoạt động dựa trên sự bay hơi của chất lỏng.','Nóng lên chất lỏng nở ra, dâng lên trong ống.'],
  ['Chất lỏng trong ống nhiệt kế dâng lên khi nhiệt độ tăng.','Chất lỏng trong ống nhiệt kế hạ xuống khi nhiệt độ tăng.','Chất lỏng nở ra khi nóng lên.'],
  ['Trước khi đo thân nhiệt bằng nhiệt kế y tế thuỷ ngân phải vẩy cho thuỷ ngân tụt xuống dưới vạch 35 °C.','Đo thân nhiệt bằng nhiệt kế y tế thuỷ ngân không cần vẩy nhiệt kế.','Mực thuỷ ngân của lần đo trước vẫn còn giữ lại.'],
  ['Nhiệt kế hồng ngoại đo được nhiệt độ cơ thể mà không cần chạm vào người.','Nhiệt kế hồng ngoại phải ngậm trong miệng mới đo được.','Chỉ cần hướng nhiệt kế về phía trán.'],
  ['Không dùng nhiệt kế y tế để đo nhiệt độ nước đang sôi.','Có thể dùng nhiệt kế y tế để đo nhiệt độ nước đang sôi.','Nhiệt kế y tế chỉ đo được đến khoảng 42 °C.'],
  ['Khi nhiệt kế thuỷ ngân bị vỡ, không được dùng tay nhặt thuỷ ngân.','Khi nhiệt kế thuỷ ngân bị vỡ, có thể dùng tay gom thuỷ ngân lại.','Thuỷ ngân rất độc.']];
LT(8,'nk','TH','nguyên tắc hoạt động và cách dùng nhiệt kế',NK);
HD(8,{
  dvi:['NB','Đơn vị đo nhiệt độ thường dùng ở Việt Nam là','độ C (°C).',['mét (m).','độ F (°F).','kilôgam (kg).'],'Thang nhiệt độ Celsius được dùng phổ biến ở nước ta.'],
  ng:['NB','Nhiệt kế dùng chất lỏng hoạt động dựa trên hiện tượng','nở vì nhiệt của chất lỏng.',['nóng chảy của chất rắn.','chất lỏng bay hơi.','ánh sáng truyền thẳng.'],'Chất lỏng nở ra khi nóng, co lại khi lạnh.'],
  sot:['TH','Bạn An đo thân nhiệt được 38,5 °C. Kết luận nào đúng?','An đang bị sốt.',['Thân nhiệt của An bình thường.','Thân nhiệt của An thấp hơn bình thường.','Nhiệt kế không đo được thân nhiệt.'],'Thân nhiệt bình thường khoảng 37 °C.'],
  yt:['TH','Dụng cụ thích hợp nhất để đo nhiệt độ cơ thể người là','nhiệt kế y tế.',['nhiệt kế có GHĐ từ −20 °C đến 30 °C.','nhiệt kế đo nhiệt độ lò nung.','cân y tế.'],'Nhiệt kế y tế đo được từ 35 °C đến 42 °C, chia đến 0,1 °C.'],
  tay:['TH','Vì sao không nên dùng tay để xác định nhiệt độ của nước?','Cảm giác nóng, lạnh của tay không chính xác và có thể bị bỏng.',['Tay luôn cho kết quả chính xác hơn nhiệt kế.','Tay làm nước lạnh đi rất nhiều.','Nước không có nhiệt độ.'],'Cảm giác của tay còn tuỳ thuộc tay vừa chạm vật nóng hay lạnh.'],
  vo:['TH','Khi làm vỡ nhiệt kế thuỷ ngân trong phòng, việc cần làm là','báo người lớn, mở cửa thông thoáng, không chạm tay vào thuỷ ngân.',['dùng tay gom các hạt thuỷ ngân.','dùng máy hút bụi hút thuỷ ngân.','lau bằng tay trần rồi rửa tay.'],'Thuỷ ngân độc, dễ bay hơi.'],
  th:['NB','Nhiệt độ của nước đang sôi trong thang Celsius (ở điều kiện thường) là','100 °C.',['0 °C.','37 °C.','212 °C.'],'0 °C là nhiệt độ nước đá đang tan, 100 °C là nhiệt độ hơi nước đang sôi.']
});
const NDK=[['nước đang sôi','nhiệt kế có GHĐ từ 0 °C đến 110 °C'],['không khí trong phòng','nhiệt kế treo tường có GHĐ từ −20 °C đến 50 °C'],['cơ thể người','nhiệt kế y tế có GHĐ từ 35 °C đến 42 °C'],['bàn là đang nóng','nhiệt kế kim loại có GHĐ từ 0 °C đến 400 °C']];
NX(8,{
  ch:['TH',r=>{const x=r.pick(NDK);return{q:`Để đo nhiệt độ của ${x[0]}, nên dùng loại nhiệt kế nào?`,a:hoa1(x[1])+'.',w:NDK.filter(y=>y!==x).map(y=>hoa1(y[1])+'.'),s:'Chọn nhiệt kế có giới hạn đo chứa nhiệt độ cần đo và phù hợp với mục đích sử dụng.'}}],
  sx:['TH',r=>{const T=[['Hà Nội',r.int(15,19)],['Đà Lạt',r.int(9,13)],['Cần Thơ',r.int(28,32)],['Sa Pa',r.pick([-2,-1,2,3])],['Huế',r.int(21,25)]],L=duoi(4,T,r),n=r.chance(.5),x=L.slice().sort((a,b)=>a[1]-b[1])[n?3:0];return{q:`Nhiệt độ ở bốn nơi vào một buổi sáng mùa đông: ${L.map(y=>`${y[0]} ${so(y[1])} °C`).join('; ')}. Nơi nào ${n?'nóng':'lạnh'} nhất?`,a:x[0]+'.',w:L.filter(y=>y!==x).map(y=>y[0]+'.'),s:`${x[0]} có nhiệt độ ${n?'cao':'thấp'} nhất (${so(x[1])} °C).`}}]
});
BT(8,{
  tnd:['NB',r=>{const v=r.pick([12,18,24,26,32,34,38,42]);return{d:`Nhiệt kế trong hình vẽ có độ chia nhỏ nhất 2 °C.${hinhNKe(0,50,2,10,v)}`,h:'số chỉ của nhiệt kế',a:v,u:'°C',w:[v+2,v-2,v+10],s:`Mực chất lỏng ngang vạch ${v} °C.`}}],
  cl:['TH',r=>{const a=r.int(15,24),b=a+r.int(5,14);return{d:`Trong một ngày, nhiệt độ thấp nhất là ${a} °C và nhiệt độ cao nhất là ${b} °C.`,h:'độ chênh lệch nhiệt độ trong ngày',a:b-a,u:'°C',w:[a+b,b,a],s:`${b} − ${a} = ${b-a} °C.`}}],
  am:['VD',r=>{const a=r.int(2,18),b=r.int(5,28);return{d:`Ngăn đông của tủ lạnh có nhiệt độ −${a} °C, ngoài phòng nhiệt độ là ${b} °C.`,h:'độ chênh lệch giữa hai nhiệt độ đó',a:a+b,u:'°C',w:[Math.abs(b-a)||b+a+10,a,b],s:`Từ −${a} °C đến 0 °C là ${a} độ, từ 0 °C đến ${b} °C là ${b} độ: ${a} + ${b} = ${a+b} °C.`}}],
  tb:['TH',r=>{const m=r.int(20,30),e=r.int(2,5),L=[m-e,m+e+1,m-1];return{d:`Nhiệt độ đo được trong ngày: 6 giờ là ${L[0]} °C, 14 giờ là ${L[1]} °C, 22 giờ là ${L[2]} °C.`,h:'nhiệt độ trung bình của ba lần đo',a:m,u:'°C',w:[m+3,L[1],m-3],s:`(${L.join(' + ')})/3 = ${m} °C.`}}],
  tnn:['TH',r=>{const t0=r.pick([20,25,30]),k=r.pick([5,6,8,10]),n=r.pick([3,4,5]);return{d:`Đun nước, nhiệt độ ban đầu là ${t0} °C. Coi như cứ mỗi phút nhiệt độ tăng thêm ${k} °C.`,h:`nhiệt độ của nước sau ${n} phút`,a:t0+k*n,u:'°C',w:[k*n,t0+k,t0*n],s:`${t0} + ${k}·${n} = ${t0+k*n} °C.`}}],
  f:['VDC',r=>{const c=r.pick([10,20,25,30,35,40,50,100]);return{d:'Đổi nhiệt độ từ thang Celsius sang thang Fahrenheit theo quy tắc: lấy số đo °C nhân với 1,8 rồi cộng 32.',h:`số đo theo thang Fahrenheit của nhiệt độ ${c} °C`,a:c*1.8+32,u:'°F',w:[c*1.8,c+32,(c+32)*1.8],s:`${c}·1,8 + 32 = ${so(c*1.8+32)} °F.`}}],
  c:['VDC',r=>{const c=r.pick([10,20,25,30,35,40]);return{d:'Muốn đổi nhiệt độ từ thang Fahrenheit sang thang Celsius, lấy số đo °F trừ 32 rồi chia cho 1,8.',h:`số đo theo thang Celsius của nhiệt độ ${so(c*1.8+32)} °F`,a:c,u:'°C',w:[c*1.8,c+32,c*2+5],s:`(${so(c*1.8+32)} − 32)/1,8 = ${c} °C.`}}]
});
DEM(8,'dem1','TH','nhiệt kế',NK);
DB(8,{
  tn1:['TH',r=>{const v=r.pick([18,24,26,32,34]);return{d:`Một nhiệt kế rượu treo trong phòng chỉ như hình vẽ, độ chia nhỏ nhất là 2 °C.${hinhNKe(0,50,2,10,v)}`,i:[
    [`Nhiệt độ trong phòng là ${v} °C.`,`Nhiệt độ trong phòng là ${v+4} °C.`,`Mực chất lỏng ngang vạch ${v}.`],
    ['Giới hạn đo lớn nhất của nhiệt kế này là 50 °C.','Nhiệt kế này đo được nhiệt độ 100 °C.','Số lớn nhất ghi trên nhiệt kế là 50.'],
    ['Khi phòng nóng lên, mực chất lỏng dâng lên.','Khi phòng nóng lên, mực chất lỏng hạ xuống.','Chất lỏng nở ra khi nóng lên.'],
    ['Không dùng được nhiệt kế này để đo nhiệt độ nước đang sôi.','Có thể dùng nhiệt kế này để đo nhiệt độ nước đang sôi.','Nước sôi ở khoảng 100 °C, vượt quá giới hạn đo.']]}}],
  d2:['VD',r=>{const a=r.pick([38,38.5,39]);return{d:`Bạn Bình bị mệt, đo thân nhiệt bằng nhiệt kế y tế được ${so(a)} °C.`,i:[
    ['Bình đang bị sốt.','Thân nhiệt của Bình bình thường.','Thân nhiệt bình thường khoảng 37 °C.'],
    [`Thân nhiệt của Bình cao hơn bình thường khoảng ${so(a-37)} °C.`,`Thân nhiệt của Bình cao hơn bình thường khoảng ${so(a-35)} °C.`,`${so(a)} − 37 = ${so(a-37)} °C.`],
    ['Khi đo ở nách cần kẹp chặt nhiệt kế và chờ khoảng 3 phút.','Khi đo ở nách chỉ cần chạm nhiệt kế vào da rồi đọc ngay.','Cần chờ để nhiệt kế nóng bằng cơ thể.'],
    ['Trước khi đo bằng nhiệt kế thuỷ ngân, cần vẩy cho mực thuỷ ngân xuống dưới 35 °C.','Trước khi đo bằng nhiệt kế thuỷ ngân, cần nhúng nhiệt kế vào nước sôi.','Nước sôi 100 °C làm hỏng nhiệt kế y tế.']]}}]
});
TA(8,{
  t1:['TH',()=>({d:'Em dùng nhiệt kế y tế thuỷ ngân để đo thân nhiệt của mình.',p:[
    ['Nêu các bước đo.',[['Lau sạch nhiệt kế, vẩy cho thuỷ ngân tụt xuống dưới vạch 35 °C',.25],['Đặt nhiệt kế vào nách, kẹp chặt, chờ khoảng 3 phút rồi lấy ra đọc nhiệt độ',.25]]],
    ['Vì sao không dùng nhiệt kế này để đo nhiệt độ nước sôi?',[['Nhiệt kế y tế chỉ đo được đến khoảng 42 °C',.25],['Nước sôi khoảng 100 °C, vượt quá giới hạn đo nên làm vỡ nhiệt kế',.25]]]]})],
  t2:['VD',r=>{const L=[r.int(16,19),r.int(24,27),r.int(28,32),r.int(20,23)];return{d:`Bảng nhiệt độ ngoài trời: 6 giờ: ${L[0]} °C; 10 giờ: ${L[1]} °C; 14 giờ: ${L[2]} °C; 20 giờ: ${L[3]} °C.`,p:[
    ['Nhiệt độ cao nhất, thấp nhất trong các lần đo là bao nhiêu, vào lúc nào?',[[`Cao nhất ${L[2]} °C lúc 14 giờ`,.25],[`Thấp nhất ${L[0]} °C lúc 6 giờ`,.25]]],
    ['Tính độ chênh lệch nhiệt độ lớn nhất giữa các lần đo.',[['Lấy nhiệt độ cao nhất trừ nhiệt độ thấp nhất',.25],[`${L[2]} − ${L[0]} = ${L[2]-L[0]} °C`,.25]]]]}}]
});
}
