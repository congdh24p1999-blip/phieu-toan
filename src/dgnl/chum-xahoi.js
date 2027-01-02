/* Chùm "suy luận khoa học" phần xã hội, kinh tế, công nghệ của V-ACT: đọc dữ liệu và suy luận, không cần kiến thức Sử, Địa. Số liệu giả định, ghi rõ trong đề. */
const {CHUM,f,fx,tron,i_,ps,M,MS,N,D,S,K,bang,duong,cot}=require('./nen.js');
const GD='<p class="nguon">Số liệu giả định để ra đề.</p>';

CHUM('xh','dansu','Cơ cấu dân số theo tuổi','',r=>{
  const [a,b]=r.pick([[[30,62,8],[20,66,14]],[[32,60,8],[22,64,14]],[[28,62,10],[18,64,18]]]),pt=x=>tron((x[0]+x[2])/x[1]*100,1),N0=r.pick([50,80]),N1=N0*1.25;
  return{nl:`<p>Bảng ghi cơ cấu dân số của một quốc gia ở hai thời điểm. Tỉ số phụ thuộc là số người dưới 15 tuổi và từ 65 tuổi trở lên tính trên 100 người từ 15 đến 64 tuổi.</p>`+bang(['Năm','Tổng số dân (triệu)','0 – 14 tuổi (%)','15 – 64 tuổi (%)','Từ 65 tuổi (%)'],[['2000',f(N0),...a],['2025',f(N1),...b]])+GD,
  q:[
    MS(r,'Tỉ số phụ thuộc năm 2025 gần nhất với',pt(b),[pt(a),100-b[1],b[1],pt(b)+15],`(${b[0]} + ${b[2]})/${b[1]}·100 ≈ ${f(pt(b),1)}.`,{k:1}),
    MS(r,'Số người từ 65 tuổi trở lên năm 2025 nhiều hơn năm 2000 khoảng',tron(N1*b[2]/100-N0*a[2]/100,2),[N1*(b[2]-a[2])/100,N1*b[2]/100,N0*(b[2]-a[2])/100],`${f(N1)}·${b[2]}% − ${f(N0)}·${a[2]}% = ${f(N1*b[2]/100)} − ${f(N0*a[2]/100)} = ${f(N1*b[2]/100-N0*a[2]/100)} triệu người.`,{dv:'triệu người'}),
    M(r,'Xu hướng nào được thể hiện rõ nhất qua bảng số liệu?','Dân số già đi: tỉ lệ trẻ em giảm, tỉ lệ người cao tuổi tăng.',['Dân số trẻ lại: tỉ lệ trẻ em tăng.','Cơ cấu dân số theo tuổi không thay đổi.','Số dân giảm do tỉ lệ sinh giảm.'],`Nhóm 0 – 14 tuổi giảm từ ${a[0]}% còn ${b[0]}%, nhóm từ 65 tuổi tăng từ ${a[2]}% lên ${b[2]}%.`),
    M(r,'Từ xu hướng trên, nhu cầu nào của quốc gia này được dự đoán tăng nhanh nhất trong các năm tới?','Dịch vụ y tế và chăm sóc người cao tuổi.',['Trường mầm non và tiểu học.','Khoa sản và dịch vụ tiêm chủng cho trẻ em.','Sách giáo khoa bậc phổ thông.'],'Nhóm tuổi tăng nhanh nhất là từ 65 tuổi trở lên.')]}});

CHUM('xh','cungcau','Cung, cầu và giá cân bằng','',r=>{
  const a=r.pick([100,120]),b=r.pick([2,4]),pcb=r.pick([15,20]),k=r.pick([1,2]),P=[10,15,20,25,30],qd=p=>a-b*(p-pcb)-20,qs=p=>a+k*b/1*(p-pcb)-20,e=qd(pcb);
  return{nl:`<p>Bảng ghi lượng thịt lợn người mua muốn mua (lượng cầu) và người bán muốn bán (lượng cung) mỗi ngày ở một chợ đầu mối ứng với từng mức giá.</p>`+bang(['Giá (chục nghìn đồng/kg)',...P],[['Lượng cầu (tạ)',...P.map(p=>f(qd(p)))],['Lượng cung (tạ)',...P.map(p=>f(qs(p)))]])+GD,
  q:[
    MS(r,'Giá cân bằng (lượng cung bằng lượng cầu) là',pcb*10,P.filter(p=>p!==pcb).slice(0,3).map(p=>p*10),`Ở mức giá ${pcb*10} nghìn đồng/kg, lượng cung và lượng cầu đều bằng ${f(e)} tạ.`,{dv:'nghìn đồng/kg',k:0}),
    MS(r,`Nếu giá bị giữ ở mức 300 nghìn đồng/kg, mỗi ngày thị trường`,tron(qs(30)-qd(30)),[qd(30),qs(30),(qs(30)-qd(30))/2],`Lượng cung ${f(qs(30))} tạ, lượng cầu ${f(qd(30))} tạ: dư thừa ${f(qs(30)-qd(30))} tạ.`,{k:0,dv:'tạ (dư thừa)'}),
    M(r,'Dịch bệnh làm số lợn xuất chuồng giảm mạnh, nhu cầu mua không đổi. Trong ngắn hạn, giá cân bằng sẽ','tăng, lượng mua bán giảm.',['giảm, lượng mua bán tăng.','tăng, lượng mua bán tăng.','không đổi, lượng mua bán giảm.'],'Ở mỗi mức giá lượng cung ít hơn trước nên thiếu hàng, giá bị đẩy lên và người mua giảm lượng mua.'),
    M(r,'Giá thịt gà (hàng có thể dùng thay thịt lợn) giảm sâu. Tác động dễ thấy nhất tới thị trường thịt lợn là','lượng cầu thịt lợn ở mỗi mức giá giảm.',['lượng cầu thịt lợn ở mỗi mức giá tăng.','lượng cung thịt lợn lập tức tăng.','thị trường thịt lợn không bị ảnh hưởng.'],'Một phần người mua chuyển sang thịt gà.')].map((q,i)=>i===1?{...q,d:'Nếu giá bị giữ ở mức 300 nghìn đồng/kg, mỗi ngày thị trường dư thừa bao nhiêu?',p:q.p.map(x=>x.replace(' (dư thừa)',''))}:q)}});

CHUM('xh','hoavon','Điểm hoà vốn của một quán nhỏ','',r=>{
  const [cd,gia,bd]=r.pick([[24,30,18],[30,35,20],[18,25,13]]),n=cd*1000/(gia-bd),sp=n+500;
  return{nl:`<p>Hai bạn trẻ mở quán bán trà trái cây. Chi phí chia làm hai loại: chi phí cố định mỗi tháng (thuê mặt bằng, lương, khấu hao) và chi phí biến đổi tính theo từng cốc (nguyên liệu, cốc, ống hút).</p>`+bang(['Khoản','Giá trị'],[['Chi phí cố định mỗi tháng',cd+' triệu đồng'],['Chi phí biến đổi mỗi cốc',f(bd*1000)+' đồng'],['Giá bán mỗi cốc',f(gia*1000)+' đồng']])+GD,
  q:[
    MS(r,'Mỗi tháng quán phải bán ít nhất bao nhiêu cốc để không lỗ?',n,[cd*1000/gia,cd*1000/bd,n*1.5],`Mỗi cốc đóng góp ${gia} − ${bd} = ${gia-bd} nghìn đồng để bù chi phí cố định: ${f(cd*1000)}/${gia-bd} = ${f(n)} cốc.`,{dv:'cốc',k:0}),
    MS(r,`Nếu tháng đó bán được ${f(sp)} cốc thì quán lãi`,500*(gia-bd)/1000,[sp*gia/1000-cd,sp*(gia-bd)/1000,500*gia/1000],`Vượt điểm hoà vốn 500 cốc, mỗi cốc lãi ${gia-bd} nghìn đồng: 500·${gia-bd} = ${f(500*(gia-bd))} nghìn đồng = ${f(500*(gia-bd)/1000)} triệu đồng.`,{dv:'triệu đồng',k:1}),
    M(r,'Thay đổi nào chắc chắn làm số cốc hoà vốn giảm, khi các yếu tố khác giữ nguyên?','Thương lượng để giảm tiền thuê mặt bằng.',['Giảm giá bán để thu hút khách.','Mua thêm máy pha trà làm tăng khấu hao.','Dùng cốc giấy đắt hơn cốc nhựa.'],'Số cốc hoà vốn = chi phí cố định/(giá bán − chi phí biến đổi). Giảm chi phí cố định thì số cốc giảm.'),
    M(r,`Một quán bên cạnh giảm giá còn ${f((gia-5)*1000)} đồng. Trước khi giảm giá theo, thông tin nào hai bạn cần nhất?`,'Số cốc dự kiến bán thêm được nếu giảm giá.',['Số năm quán bên cạnh đã hoạt động.','Màu sắc biển hiệu của quán bên cạnh.','Tổng số quán trà trong cả nước.'],'Giảm giá làm lãi trên mỗi cốc giảm, chỉ có lợi khi lượng bán tăng đủ nhiều.')]}});

CHUM('xh','laisuat','Lạm phát và sức mua','',r=>{
  const [g0,g1]=r.pick([[200,212],[250,260],[400,420]]),lp=(g1/g0-1)*100,L0=10,t=r.pick([8,10]),L1=L0*(1+t/100),th=tron((L1/L0/(g1/g0)-1)*100,1);
  return{nl:`<p>Để theo dõi giá cả, cơ quan thống kê tính tiền mua cùng một giỏ hàng hoá cố định qua các năm. Tỉ lệ tăng của số tiền này được dùng làm tỉ lệ lạm phát.</p>`+bang(['Năm','Giá giỏ hàng (nghìn đồng)','Lương tháng của anh Nam (triệu đồng)'],[['2025',g0,f(L0)],['2026',g1,f(L1)]])+GD,
  q:[
    MS(r,'Tỉ lệ lạm phát năm 2026 so với năm 2025 là',lp,[g1-g0,lp/2,t,lp+3],`(${g1} − ${g0})/${g0} = ${f(lp)}%.`,{dv:'%',k:1}),
    MS(r,'Sức mua từ tiền lương của anh Nam (số giỏ hàng mua được) thay đổi khoảng bao nhiêu phần trăm?',th,[t,lp,t+lp],`Năm 2025 mua được 10 000/${g0} = ${f(10000/g0)} giỏ; năm 2026 mua được ${f(L1*1000)}/${g1} ≈ ${f(L1*1000/g1)} giỏ, tăng khoảng ${f(th,1)}%.`,{dv:'%',k:1}),
    M(r,`Một người gửi tiết kiệm với lãi suất ${f(lp-1)}%/năm trong năm 2026. Nhận định nào đúng?`,'Số tiền tăng nhưng mua được ít hàng hơn trước.',['Số tiền giảm nên mua được ít hàng hơn.','Số tiền tăng và mua được nhiều hàng hơn trước.','Sức mua giữ nguyên vì có lãi.'],`Lãi suất thấp hơn lạm phát (${f(lp)}%) nên sức mua giảm.`),
    M(r,'Vì sao giỏ hàng dùng để so sánh giữa các năm phải có cùng thành phần và số lượng?','Để chênh lệch số tiền chỉ phản ánh thay đổi của giá.',['Để người dân mua sắm tiết kiệm hơn.','Để tổng số tiền luôn không đổi.','Để tính được lợi nhuận của người bán.'],'Nếu số lượng hàng thay đổi thì không biết số tiền tăng do giá hay do mua nhiều hơn.')]}});

CHUM('xh','nangluong','Cơ cấu nguồn điện','',r=>{
  const [a,b]=r.pick([[[50,30,15,5],[45,25,10,20]],[[48,32,17,3],[40,28,12,20]],[[52,30,13,5],[44,24,12,20]]]),t0=200,t1=r.pick([260,300]),T=['Than','Thuỷ điện','Khí','Điện gió, mặt trời'];
  return{nl:`<p>Biểu đồ thể hiện tỉ trọng các nguồn điện của một quốc gia. Tổng sản lượng năm 2018 là ${t0} tỉ kWh, năm 2026 là ${t1} tỉ kWh.</p>`+cot(['Than','Thuỷ điện','Khí','Gió, mặt trời'],[{ten:'2018',v:a},{ten:'2026',v:b}],[0,60,20],'Tỉ trọng (%)','Tỉ trọng nguồn điện năm 2018: '+T.map((x,i)=>x+' '+a[i]+'%').join(', ')+'; năm 2026: '+T.map((x,i)=>x+' '+b[i]+'%').join(', '))+GD,
  q:[
    MS(r,'Sản lượng điện gió, mặt trời năm 2026 gấp bao nhiêu lần năm 2018?',t1*b[3]/(t0*a[3]),[b[3]/a[3],t1/t0,b[3]-a[3]],`${t1}·${b[3]}% = ${f(t1*b[3]/100)} tỉ kWh, so với ${t0}·${a[3]}% = ${f(t0*a[3]/100)} tỉ kWh: gấp ${f(t1*b[3]/(t0*a[3]))} lần.`,{dv:'lần',k:1}),
    M(r,'Nhận định nào về điện than trong giai đoạn này là đúng?','Tỉ trọng giảm nhưng sản lượng tăng.',['Tỉ trọng và sản lượng đều giảm.','Tỉ trọng tăng, sản lượng giảm.','Tỉ trọng và sản lượng đều tăng.'],`Sản lượng từ ${t0}·${a[0]}% = ${f(t0*a[0]/100)} lên ${t1}·${b[0]}% = ${f(t1*b[0]/100)} tỉ kWh.`),
    M(r,'Khi tỉ trọng điện gió, mặt trời tăng cao, vấn đề kĩ thuật nào cần giải quyết trước nhất?','Lưu trữ hoặc có nguồn dự phòng, vì sản lượng thay đổi theo thời tiết.',['Tăng lượng than nhập khẩu cho các tấm pin.','Giảm nhiệt độ của gió trước khi vào tua-bin.','Xử lí khí SO<sub>2</sub> thoát ra từ tua-bin gió.'],'Điện mặt trời không có vào ban đêm, điện gió phụ thuộc gió, trong khi nhu cầu điện diễn ra liên tục.'),
    MS(r,`Nếu mỗi kWh điện than phát thải 0,9 kg CO<sub>2</sub> thì lượng CO<sub>2</sub> từ điện than năm 2026 khoảng`,t1*b[0]/100*.9,[t1*b[0]/100,t0*a[0]/100*.9,t1*.9],`${f(t1*b[0]/100)}·10⁹·0,9 kg = ${f(t1*b[0]/100*.9,1)}·10⁹ kg = ${f(t1*b[0]/100*.9,1)} triệu tấn.`,{dv:'triệu tấn',k:1})]}});

CHUM('xh','khihau','Đọc biểu đồ nhiệt độ, lượng mưa','',r=>{
  const k=r.pick([0,1,2]),mua=[[20,30,45,90,190,240,290,310,260,130,45,25],[15,20,40,80,170,230,300,330,270,140,60,20],[25,25,50,95,200,250,280,320,240,120,50,20]][k],nd=[[16,17,20,24,27,29,29,28,27,25,21,18],[15,17,20,24,27,29,29,28,27,24,21,17],[17,18,21,24,28,30,29,29,27,25,22,18]][k],hN=r.pick([100,120]),mm=mua.reduce((a,b)=>a+b,0),mx=Math.max(...mua),thang=mua.indexOf(mx)+1,mk=mua.filter(x=>x<100).length,L=hN*mx/1000*.8;
  return{nl:`<p>Số liệu trung bình nhiều năm của một trạm khí tượng. Tháng mưa nhiều là tháng có lượng mưa từ 100 mm trở lên.</p>`+bang(['Tháng',1,2,3,4,5,6,7,8,9,10,11,12],[['Nhiệt độ (°C)',...nd],['Mưa (mm)',...mua]])+GD,
  q:[
    MS(r,'Mùa mưa nhiều ở trạm này kéo dài',12-mk,[mk,12-mk-1,12-mk+2],`Các tháng có lượng mưa từ 100 mm là tháng 5 đến tháng 10: ${12-mk} tháng.`,{dv:'tháng',k:0}),
    MS(r,'Biên độ nhiệt năm (chênh lệch giữa tháng nóng nhất và tháng lạnh nhất) là',Math.max(...nd)-Math.min(...nd),[Math.max(...nd),Math.round(nd.reduce((a,b)=>a+b)/12),Math.max(...nd)-Math.min(...nd)-3],`${Math.max(...nd)} − ${Math.min(...nd)} = ${Math.max(...nd)-Math.min(...nd)} °C.`,{dv:'°C',k:0}),
    MS(r,`Một gia đình hứng nước mưa từ mái nhà có diện tích hứng ${hN} m², thu được 80% lượng mưa. Trong tháng ${thang} thu được khoảng`,L,[hN*mx/1000,L/10,L*1.5],`${mx} mm = ${f(mx/1000,3)} m. V = ${hN}·${f(mx/1000,3)}·80% = ${f(L)} m³.`,{dv:'m³'}),
    M(r,'Cây trồng cần nhiều nước vào giai đoạn đầu và cần khô ráo khi thu hoạch, thời gian sinh trưởng 4 đến 5 tháng. Nên gieo trồng vào khoảng','cuối tháng 6.',['đầu tháng 11.','đầu tháng 1.','đầu tháng 4.'],'Gieo cuối tháng 6 thì giai đoạn đầu rơi vào tháng 7, 8 nhiều mưa, thu hoạch vào tháng 11 khô ráo. Gieo đầu tháng 4 thì thu hoạch vào tháng 8, 9, mưa còn nhiều.')]}});

CHUM('xh','nhanqua','Tương quan và quan hệ nhân quả','',r=>{
  const [n1,n2]=r.pick([[400,600],[300,700],[500,500]]),p1=r.pick([60,65]),p2=r.pick([40,45]);
  return{nl:`<p>Một nhóm nghiên cứu hỏi ${f(n1+n2)} học sinh lớp 12 về thói quen ăn sáng và kết quả học tập.</p>`+bang(['Nhóm','Số học sinh','Đạt loại khá, giỏi'],[['Ăn sáng hằng ngày',n1,p1+'%'],['Không ăn sáng đều',n2,p2+'%']])+`<p>Một tờ báo giật tít: “Ăn sáng hằng ngày làm học sinh học giỏi hơn”.</p>`+GD,
  q:[
    M(r,'Nhận xét nào về tít báo là hợp lí nhất?','Chưa đủ căn cứ, vì khảo sát chỉ cho thấy hai yếu tố đi cùng nhau.',['Chính xác, vì số học sinh tham gia lớn.','Chính xác, vì hai tỉ lệ khác nhau rõ rệt.','Sai, vì ăn sáng chắc chắn không ảnh hưởng đến học tập.'],'Khảo sát quan sát cho biết tương quan, không chứng minh được nguyên nhân. Có thể có yếu tố thứ ba như điều kiện gia đình, giờ ngủ.'),
    MS(r,'Trong toàn bộ học sinh được hỏi, tỉ lệ đạt loại khá, giỏi là',(n1*p1+n2*p2)/(n1+n2),[(p1+p2)/2===(n1*p1+n2*p2)/(n1+n2)?p1+5:(p1+p2)/2,p1-p2,p1,p2],`(${n1}·${p1}% + ${n2}·${p2}%)/${f(n1+n2)} = ${f(n1*p1/100+n2*p2/100)}/${f(n1+n2)} = ${f((n1*p1+n2*p2)/(n1+n2))}%.`,{dv:'%',k:1}),
    M(r,'Cách làm nào giúp kiểm tra tốt nhất việc ăn sáng có tác động đến kết quả học tập hay không?','Chia ngẫu nhiên học sinh thành hai nhóm, một nhóm được cung cấp bữa sáng, rồi so sánh sự thay đổi kết quả.',['Hỏi thêm 10 000 học sinh bằng đúng phiếu khảo sát cũ.','Chỉ hỏi những học sinh đạt loại giỏi.','Hỏi ý kiến phụ huynh về lợi ích của bữa sáng.'],'Chia ngẫu nhiên làm các yếu tố khác phân bố đều ở hai nhóm.'),
    M(r,'Thông tin nào, nếu đúng, làm yếu kết luận của tờ báo nhiều nhất?','Học sinh ăn sáng đều phần lớn cũng ngủ đủ giấc và có góc học tập riêng.',['Học sinh ăn sáng đều thích nhiều món khác nhau.','Khảo sát được thực hiện vào tháng 10.','Số học sinh nam và nữ tham gia gần bằng nhau.'],'Ngủ đủ giấc, điều kiện học tập có thể là nguyên nhân thật của kết quả tốt hơn.')]}});

CHUM('xh','xetnghiem','Đánh giá một bộ xét nghiệm nhanh','toan-12/19',r=>{
  const [b,se,sp]=r.pick([[2,95,90],[5,90,90],[4,95,95]]),N0=10000,bn=N0*b/100,kh=N0-bn,tp=bn*se/100,fp=kh*(100-sp)/100,pp=tp/(tp+fp)*100;
  return{nl:`<p>Một bệnh có tỉ lệ mắc ${b}% trong cộng đồng. Bộ xét nghiệm nhanh cho kết quả dương tính ở ${se}% số người mắc bệnh và cho kết quả âm tính ở ${sp}% số người không mắc bệnh. Dùng bộ xét nghiệm này cho 10 000 người được chọn ngẫu nhiên.</p>`+GD,
  q:[
    MS(r,'Dự kiến có bao nhiêu người không mắc bệnh nhưng kết quả dương tính?',fp,[tp,kh*sp/100,bn*(100-se)/100],`Không mắc bệnh: ${f(kh)} người; dương tính giả: ${100-sp}%·${f(kh)} = ${f(fp)} người.`,{dv:'người',k:0}),
    MS(r,'Một người có kết quả dương tính. Xác suất người đó thực sự mắc bệnh gần nhất với',pp,[se,100-pp,b,sp],`Dương tính thật ${f(tp)}, dương tính giả ${f(fp)}: ${f(tp)}/${f(tp+fp)} ≈ ${f(pp,1)}%.`,{dv:'%',k:1}),
    M(r,'Phần lớn kết quả dương tính là dương tính giả chủ yếu vì','số người không mắc bệnh lớn hơn rất nhiều số người mắc bệnh.',['bộ xét nghiệm bỏ sót phần lớn người bệnh.','số người được xét nghiệm quá ít.','người mắc bệnh thường không đi xét nghiệm.'],'Tỉ lệ nhỏ tính trên nhóm rất đông vẫn cho nhiều ca dương tính giả.'),
    M(r,'Cách dùng nào của bộ xét nghiệm này là hợp lí nhất?','Sàng lọc ban đầu, người dương tính được làm thêm xét nghiệm chính xác hơn.',['Kết luận ngay người dương tính mắc bệnh và điều trị.','Chỉ xét nghiệm cho người chắc chắn không mắc bệnh.','Bỏ qua mọi kết quả âm tính vì không đáng tin.'],'Kết quả âm tính ở đây khá đáng tin, còn dương tính cần được khẳng định lại.')]}});
