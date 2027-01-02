/* Chùm câu hỏi Vật lí. Ngữ liệu tự soạn, số liệu mô phỏng theo định luật (ghi rõ trong đề khi cần). */
const {CHUM,f,fx,tron,i_,ps,mu,M,MS,N,D,S,K,bang,duong}=require('./nen.js');

CHUM('ly','roi','Đo gia tốc rơi tự do','ly-10/11',r=>{
  const g=r.pick([9.78,9.8,9.82]),H=[.2,.4,.6,.8],nh=()=>r.pick([-.002,-.001,0,.001,.002]);
  const B=H.map(h=>{const t=Math.sqrt(2*h/g);return[0,0,0].map(()=>tron(t+nh(),3))}),tb=B.map(x=>tron((x[0]+x[1]+x[2])/3,3)),j=r.pick([2,3]),gd=2*H[j]/tb[j]**2;
  return{nl:`<p>Một nhóm học sinh thả viên bi thép qua hai cổng quang điện. Đồng hồ đo thời gian hiện số bắt đầu chạy khi bi rời nam châm điện (vận tốc ban đầu bằng 0) và dừng khi bi qua cổng đặt cách điểm thả một khoảng ${i_('h')}. Mỗi khoảng cách đo ba lần.</p>`+
    bang([i_('h')+' (m)','Lần 1 (s)','Lần 2 (s)','Lần 3 (s)'],H.map((h,i)=>[f(h),...B[i].map(t=>fx(t,3))]))+`<p>Nhóm coi bi rơi tự do và tính gia tốc theo công thức ${i_('h')} = ${ps('1','2')}${i_('g')}${mu(i_('t'),2)}.</p>`,
  q:[
    M(r,'Nhóm muốn vẽ một đồ thị có dạng đường thẳng đi qua gốc toạ độ để kiểm tra công thức trên. Nhóm nên vẽ đồ thị biểu diễn',`${i_('h')} theo ${mu(i_('t'),2)}.`,[`${i_('h')} theo ${i_('t')}.`,`${mu(i_('h'),2)} theo ${i_('t')}.`,`${i_('h')} theo ${ps('1',i_('t'))}.`],`h = (g/2)·t² nên h tỉ lệ thuận với t². Vẽ h theo t² được đường thẳng qua gốc, độ dốc bằng g/2.`),
    MS(r,`Dùng thời gian trung bình của ba lần đo ở ${i_('h')} = ${f(H[j])} m, gia tốc rơi tự do nhóm tính được gần nhất với giá trị nào?`,gd,[gd/2,2*H[j]/tb[j],gd*1.1,gd*2],`Thời gian trung bình ≈ ${fx(tb[j],3)} s. g = 2h/t² = 2·${f(H[j])}/${fx(tb[j],3)}² ≈ ${f(gd)} m/s².`,{dv:'m/s²'}),
    S(`Thời gian rơi trung bình ở ${i_('h')} = ${f(H[1])} m bằng bao nhiêu giây (làm tròn đến hàng phần nghìn)?`,tb[1],`(${B[1].map(t=>fx(t,3)).join(' + ')})/3 ≈ ${fx(tb[1],3)} s.`,{dv:'s'}),
    MS(r,`Nếu đặt cổng quang cách điểm thả 1,6 m thì thời gian rơi dự đoán gần nhất với`,2*tb[1],[4*tb[1],1.5*tb[1],tb[1]+.4,Math.SQRT2*tb[1]],`1,6 m gấp 4 lần 0,4 m. Vì t tỉ lệ với căn bậc hai của h nên thời gian gấp 2 lần: 2·${fx(tb[1],3)} ≈ ${f(2*tb[1])} s.`,{dv:'s'}),
    N(r,'Những cách nào dưới đây giúp kết quả đo gia tốc chính xác hơn? (Chọn tất cả phương án đúng)',[
      ['Đo thời gian nhiều lần ở mỗi khoảng cách rồi lấy trung bình.',true,'Lấy trung bình làm giảm ảnh hưởng của sai số ngẫu nhiên.'],
      ['Tăng khoảng cách từ điểm thả đến cổng quang trong giới hạn của giá đỡ.',true,'Thời gian rơi dài hơn thì sai số tỉ đối của thời gian nhỏ hơn.'],
      ['Thay bi thép bằng quả bóng bàn.',false,'Bóng bàn nhẹ nên lực cản không khí ảnh hưởng nhiều, chuyển động không còn là rơi tự do.'],
      ['Chỉnh dây dọi để bi rơi đúng qua cổng quang theo phương thẳng đứng.',true,'Khoảng cách đo được mới đúng là quãng đường rơi.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      [`Trên đồ thị ${i_('h')} theo ${mu(i_('t'),2)}, độ dốc của đường thẳng bằng ${i_('g')}.`,false,'Độ dốc bằng g/2.'],
      [`Nếu đồng hồ chạy trước khi bi rời nam châm thì giá trị ${i_('g')} tính được nhỏ hơn giá trị thật.`,true,'Thời gian đo được lớn hơn thời gian rơi thật, mà g = 2h/t² nên g tính được nhỏ hơn.'],
      ['Dùng viên bi thép nặng gấp đôi, cùng kích thước thì thời gian rơi giảm một nửa.',false,'Gia tốc rơi tự do không phụ thuộc khối lượng nên thời gian rơi gần như không đổi.']]),
    K(r,'Kéo thẻ vào chỗ trống. Khi quãng đường rơi tăng lên 4 lần thì thời gian rơi tăng {{0}} lần và động năng của bi khi qua cổng quang tăng {{1}} lần.',['2','4'],['8','16','√2'],'t = √(2h/g) nên h tăng 4 lần thì t tăng 2 lần. Động năng bằng mgh nên tăng 4 lần.')]}});

CHUM('ly','young','Thí nghiệm giao thoa khe Young','ly-11/12',r=>{
  const L=r.pick([.5,.54,.56]),a=r.pick([.5,1]),DD=[1,1.5,2,2.5],I=DD.map(x=>tron(L*x/a,2)),b=3,i2=I[2];
  return{nl:`<p>Chiếu ánh sáng đơn sắc màu lục vào hai khe hẹp song song cách nhau ${i_('a')} = ${f(a)} mm. Thay đổi khoảng cách ${i_('D')} từ hai khe đến màn rồi đo khoảng vân ${i_('i')} (khoảng cách giữa hai vân sáng liên tiếp).</p>`+bang([i_('D')+' (m)',...DD.map(x=>f(x))],[[i_('i')+' (mm)',...I.map(x=>fx(x,2))]]),
  q:[
    M(r,`Từ bảng số liệu, khoảng vân ${i_('i')} phụ thuộc khoảng cách ${i_('D')} như thế nào?`,'Tỉ lệ thuận.',['Tỉ lệ nghịch.','Tỉ lệ với bình phương.','Không phụ thuộc.'],`Tỉ số i/D không đổi (${f(I[0]/DD[0])} mm/m ở mọi cột) nên i tỉ lệ thuận với D.`),
    MS(r,'Bước sóng của ánh sáng dùng trong thí nghiệm là',L*1000,[L*1000*2,L*500,L*1000+60,L*1000-40],`λ = ia/D = ${fx(I[2],2)}·10⁻³·${f(a)}·10⁻³/2 = ${f(L)}·10⁻⁶ m = ${f(L*1000)} nm.`,{dv:'nm',k:0}),
    S(`Khi ${i_('D')} = 2 m, vân sáng bậc ${b} cách vân sáng trung tâm bao nhiêu milimét?`,b*i2,`x = ${b}i = ${b}·${f(i2)} = ${f(b*i2)} mm.`,{dv:'mm'}),
    MS(r,`Nếu đặt màn cách hai khe 3,5 m thì khoảng vân là`,3.5*L/a,[3*L/a,4*L/a,3.5*L/a/2,2.5*L/a+.3],`i tỉ lệ thuận với D: i = 3,5·${f(L/a)} = ${f(3.5*L/a)} mm.`,{dv:'mm'}),
    N(r,'Những thay đổi nào dưới đây làm khoảng vân tăng, khi giữ nguyên các điều kiện khác? (Chọn tất cả phương án đúng)',[
      ['Dùng ánh sáng đỏ thay cho ánh sáng lục.',true,'Ánh sáng đỏ có bước sóng dài hơn nên i = λD/a tăng.'],
      ['Dùng hai khe gần nhau hơn.',true,'a giảm thì i tăng.'],
      ['Đưa màn lại gần hai khe.',false,'D giảm thì i giảm.'],
      ['Nhúng toàn bộ hệ vào nước.',false,'Trong nước bước sóng giảm n lần nên khoảng vân giảm.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Điểm cách vân sáng trung tâm 2,5 lần khoảng vân là một vân tối.',true,'Hiệu đường đi bằng 2,5λ (số bán nguyên lần bước sóng) nên hai sóng ngược pha.'],
      ['Nếu che kín một khe, trên màn vẫn có hệ vân giao thoa như cũ nhưng tối hơn.',false,'Mất một nguồn thì không còn giao thoa của hai sóng từ hai khe.'],
      ['Khi chiếu ánh sáng trắng, vân chính giữa có màu trắng.',true,'Tại đó mọi bước sóng đều cho vân sáng, chồng lên nhau thành màu trắng.'],
      ['Tăng cường độ nguồn sáng thì khoảng vân tăng.',false,'i = λD/a không phụ thuộc cường độ sáng; các vân chỉ sáng hơn.']]),
    K(r,'Kéo thẻ vào chỗ trống. Vẫn dùng ánh sáng lục, để khoảng vân còn một nửa có thể {{0}} khoảng cách hai khe, hoặc {{1}} khoảng cách từ hai khe đến màn.',['tăng gấp đôi','giảm một nửa'],['tăng gấp bốn','giữ nguyên'],'i = λD/a: muốn i còn một nửa thì a gấp đôi hoặc D còn một nửa.')]}});

CHUM('ly','phongxa','Đồng vị phóng xạ trong y học','ly-12/23',r=>{
  const A0=r.pick([400,640,800]),d=Array.from({length:13},(_,i)=>[i*2,A0*2**(-i/3)]),c=r.pick([150,200,300]);
  return{nl:`<p>Trong y học hạt nhân, một lượng nhỏ đồng vị phóng xạ được tiêm vào cơ thể để chụp hình cơ quan hoặc điều trị. Bảng dưới là ba đồng vị thường dùng; đồ thị là độ phóng xạ còn lại của một liều technetium <sup>99m</sup>Tc theo thời gian.</p>`+
    bang(['Đồng vị','Chu kì bán rã','Tia phát ra','Dùng để'],[['<sup>99m</sup>Tc','6 giờ','γ','Chụp xương, tim'],['<sup>18</sup>F','110 phút','β⁺','Chụp PET'],['<sup>131</sup>I','8 ngày','β⁻, γ','Điều trị tuyến giáp']])+
    duong([{ten:'',p:d,cham:false}],[0,24,6],[0,A0,A0/4],'Thời gian (giờ)','Độ phóng xạ (MBq)',`Độ phóng xạ của technetium giảm từ ${A0} MBq, cứ 6 giờ còn một nửa`),
  q:[
    M(r,'Đồ thị cho thấy chu kì bán rã của <sup>99m</sup>Tc đúng bằng 6 giờ vì sau mỗi 6 giờ',`độ phóng xạ còn lại bằng một nửa giá trị trước đó.`,[`độ phóng xạ giảm đi cùng một lượng ${f(A0/4)} MBq.`,'độ phóng xạ giảm còn một phần tư giá trị trước đó.','toàn bộ hạt nhân đã phân rã.'],`Từ ${A0} xuống ${A0/2} rồi ${A0/4} MBq, mỗi lần cách nhau 6 giờ.`),
    S('Sau 18 giờ, độ phóng xạ của liều technetium trên còn bao nhiêu MBq?',A0/8,`18 giờ = 3 chu kì: ${A0}/2³ = ${f(A0/8)} MBq.`,{dv:'MBq'}),
    MS(r,'Sau 24 giờ, phần trăm số hạt nhân <sup>99m</sup>Tc còn lại so với ban đầu là',6.25,[25,12.5,3.125],`24 giờ = 4 chu kì: 1/2⁴ = 1/16 = 6,25%.`,{dv:'%',k:3}),
    MS(r,`Bệnh viện cần ${c} MBq <sup>18</sup>F đúng lúc chụp. Đồng vị được sản xuất ở nơi khác và vận chuyển mất 220 phút. Độ phóng xạ lúc rời nơi sản xuất tối thiểu là`,4*c,[2*c,3*c,8*c],`220 phút = 2 chu kì nên cần gấp 2² = 4 lần: 4·${c} = ${f(4*c)} MBq.`,{dv:'MBq',k:0}),
    M(r,'Lí do chính khiến <sup>99m</sup>Tc được chọn để chụp hình thay vì <sup>131</sup>I là','chu kì bán rã ngắn và chỉ phát tia γ nên người bệnh nhận liều bức xạ nhỏ hơn.',['tia γ của nó không gây hại cho tế bào.','nó phân rã chậm nên dùng được nhiều ngày.','nó phát tia β⁻ xuyên qua cơ thể dễ hơn tia γ.'],'Máy chụp cần tia γ xuyên ra ngoài cơ thể. Tia β⁻ của iodine bị mô hấp thụ gần hết nên làm tăng liều, và chu kì 8 ngày làm thời gian chiếu xạ kéo dài.'),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Sau 12 giờ, 75% số hạt nhân <sup>99m</sup>Tc ban đầu đã phân rã.',true,'12 giờ là 2 chu kì, còn 25% nên đã phân rã 75%.'],
      ['Người bệnh sốt cao thì <sup>99m</sup>Tc phân rã nhanh hơn.',false,'Phóng xạ không phụ thuộc nhiệt độ, áp suất hay trạng thái hoá học.'],
      ['Sau 40 ngày, độ phóng xạ của <sup>131</sup>I còn khoảng 3% ban đầu.',true,'40 ngày = 5 chu kì: 1/32 ≈ 3,1%.'],
      ['Hai mẫu <sup>99m</sup>Tc và <sup>131</sup>I có cùng số hạt nhân thì độ phóng xạ bằng nhau.',false,'H = λN, chu kì của technetium ngắn hơn 32 lần nên độ phóng xạ lớn hơn 32 lần.']]),
    K(r,'Kéo thẻ vào chỗ trống. Sau 16 ngày, số hạt nhân <sup>131</sup>I còn lại bằng {{0}} và số hạt nhân đã phân rã bằng {{1}} số hạt nhân ban đầu.',['25%','75%'],['50%','12,5%','87,5%'],'16 ngày = 2 chu kì: còn 1/4 = 25%, đã phân rã 75%.')]}});

CHUM('ly','nhietdung','Xác định nhiệt dung riêng của chất lỏng','ly-12/4',r=>{
  const c=r.pick([1680,2100,2520]),P=210,T0=r.pick([20,25]),vn=6,vx=P*60/(.5*c),t=[0,1,2,3,4,5];
  return{nl:`<p>Hai bình cách nhiệt giống nhau, một bình đựng 0,5 kg nước, bình kia đựng 0,5 kg chất lỏng X. Mỗi bình có một dây nung công suất ${P} W. Đồ thị biểu diễn nhiệt độ theo thời gian nung. Bỏ qua nhiệt truyền cho bình và môi trường; nhiệt dung riêng của nước là 4200 J/(kg·K).</p>`+
    duong([{ten:'Chất lỏng X',p:t.map(x=>[x,T0+vx*x])},{ten:'Nước',p:t.map(x=>[x,T0+vn*x])}],[0,5,1],[T0,T0+vx*5,vx===15?15:vx===12?12:10],'Thời gian (phút)','Nhiệt độ (°C)',`Nhiệt độ của chất lỏng X tăng ${vx} °C mỗi phút, của nước tăng 6 °C mỗi phút`),
  q:[
    M(r,'So sánh nào về nhiệt dung riêng của chất lỏng X và nước là đúng?','X nhỏ hơn nước, vì nhận cùng nhiệt lượng nhưng nhiệt độ của X tăng nhiều hơn.',['X lớn hơn nước, vì nhiệt độ của X tăng nhanh hơn.','Hai chất bằng nhau, vì công suất nung như nhau.','Chưa so sánh được vì chưa biết khối lượng riêng của X.'],'Q = mcΔT. Cùng Q và m, ΔT lớn hơn thì c nhỏ hơn.'),
    MS(r,'Nhiệt dung riêng của chất lỏng X là',c,[4200*vx/6,4200/vx*4,c*1.5,c*.75],`Mỗi phút X nhận ${P}·60 = ${f(P*60)} J và nóng thêm ${f(vx)} °C: c = ${f(P*60)}/(0,5·${f(vx)}) = ${f(c)} J/(kg·K).`,{dv:'J/(kg·K)',k:0}),
    S('Trong 5 phút, mỗi dây nung cung cấp nhiệt lượng bao nhiêu kilôjun?',P*300/1000,`Q = Pt = ${P}·300 = ${f(P*300)} J = ${f(P*.3)} kJ.`,{dv:'kJ'}),
    MS(r,'Nếu tiếp tục nung, sau 8 phút kể từ lúc đầu nhiệt độ của nước là',T0+48,[T0+30,48,T0+vx*8>100?T0+40:T0+vx*8,T0+54],`Nước nóng thêm 6 °C mỗi phút: ${T0} + 6·8 = ${T0+48} °C.`,{dv:'°C',k:0}),
    N(r,'Những việc nào giúp kết quả đo nhiệt dung riêng gần giá trị thật hơn? (Chọn tất cả phương án đúng)',[
      ['Bọc thêm vật liệu cách nhiệt quanh bình.',true,'Giảm nhiệt truyền ra môi trường.'],
      ['Khuấy đều chất lỏng trong khi nung.',true,'Nhiệt độ đồng đều nên số chỉ nhiệt kế là nhiệt độ của cả khối chất lỏng.'],
      ['Đặt đầu nhiệt kế chạm vào dây nung.',false,'Nhiệt kế sẽ chỉ nhiệt độ của dây nung, cao hơn nhiệt độ chất lỏng.'],
      ['Nung đến khi chất lỏng sôi rồi mới đọc nhiệt độ.',false,'Khi sôi, nhiệt lượng dùng để hoá hơi, nhiệt độ không tăng nữa.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Trong cùng thời gian, hai bình nhận nhiệt lượng bằng nhau.',true,'Hai dây nung cùng công suất.'],
      ['Nếu dùng 1 kg nước thì nhiệt độ nước tăng 3 °C mỗi phút.',true,'Khối lượng gấp đôi, cùng nhiệt lượng thì độ tăng nhiệt độ còn một nửa.'],
      ['Nếu có nhiệt thất thoát ra môi trường mà vẫn tính theo công suất dây nung thì nhiệt dung riêng tính được nhỏ hơn giá trị thật.',false,'Nhiệt lượng tính vào lớn hơn nhiệt lượng chất lỏng thực nhận nên c tính được lớn hơn giá trị thật.']]),
    K(r,'Kéo thẻ vào chỗ trống. Nước có nhiệt dung riêng {{0}} đất nên ban ngày {{1}} nóng lên nhanh hơn. Vì vậy ở vùng ven biển, ban ngày gió thường thổi từ {{2}}.',['lớn hơn','đất liền','biển vào đất liền'],['nhỏ hơn','mặt biển','đất liền ra biển'],'Đất nóng nhanh hơn, không khí trên đất nóng bốc lên, không khí mát từ biển tràn vào.')]}});

CHUM('ly','boyle','Nén khí trong xilanh','ly-12/9',r=>{
  const [C,V]=r.pick([[5000,[50,40,25,20]],[6000,[60,50,40,30,20]],[4800,[48,40,30,24,20]]]),p=V.map((v,i)=>C/v),n=C*1e-3/(8.31*300)*1000,n1=tron(n,1),a=V[0],z=V[V.length-1];
  return{nl:`<p>Một xilanh kín chứa không khí nối với cảm biến áp suất. Người ta đẩy pit-tông thật chậm để nhiệt độ khí luôn bằng nhiệt độ phòng 27 °C, ghi áp suất ${i_('p')} ứng với từng thể tích ${i_('V')}.</p>`+bang([i_('V')+' (mL)',...V],[[i_('p')+' (kPa)',...p.map(x=>f(x))]])+`<p>Hằng số khí lí tưởng ${i_('R')} = 8,31 J/(mol·K).</p>`,
  q:[
    M(r,'Đồ thị nào dưới đây là một đường thẳng có đường kéo dài đi qua gốc toạ độ?',`${i_('p')} theo ${ps('1',i_('V'))}.`,[`${i_('p')} theo ${i_('V')}.`,`${i_('pV')} theo ${i_('p')}.`,`${ps('1',i_('p'))} theo ${ps('1',i_('V'))}.`],`Tích pV không đổi (= ${f(C)} kPa·mL) nên p = ${f(C)}·(1/V), tỉ lệ thuận với 1/V.`),
    MS(r,`Nếu tiếp tục nén chậm đến thể tích 10 mL thì áp suất khí là`,C/10,[p[p.length-1]+50,C/20*1.5,C/15,C/5],`p = ${f(C)}/10 = ${f(C/10)} kPa.`,{dv:'kPa',k:0}),
    S(`Lượng khí trong xilanh là ${i_('x')}·10⁻³ mol. Giá trị của ${i_('x')} bằng bao nhiêu (làm tròn đến hàng phần mười)?`,n1,`n = pV/(RT) = ${f(p[0])}·10³·${a}·10⁻⁶/(8,31·300) ≈ ${f(n1,1)}·10⁻³ mol.`),
    MS(r,`Ở thể tích ${z} mL, số phân tử khí trong mỗi mililit gấp bao nhiêu lần so với ở thể tích ${a} mL?`,a/z,[z/a,(a/z)**2,a/z+1,a/z*2],`Số phân tử không đổi nên mật độ tỉ lệ nghịch với thể tích: ${a}/${z} = ${f(a/z)}.`,{dv:'lần'}),
    N(r,'Theo mô hình động học phân tử, những điều nào xảy ra khi nén chậm khí ở nhiệt độ không đổi? (Chọn tất cả phương án đúng)',[
      ['Mật độ phân tử khí tăng.',true,'Cùng số phân tử trong thể tích nhỏ hơn.'],
      ['Số va chạm của phân tử lên mỗi đơn vị diện tích thành bình trong một giây tăng.',true,'Mật độ tăng nên va chạm dày hơn, đó là lí do áp suất tăng.'],
      ['Động năng tịnh tiến trung bình của phân tử tăng.',false,'Động năng trung bình chỉ phụ thuộc nhiệt độ, mà nhiệt độ không đổi.'],
      ['Khối lượng mỗi phân tử khí tăng.',false,'Phân tử không thay đổi.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Nếu đẩy pit-tông thật nhanh, ngay sau khi nén khí nóng hơn 27 °C.',true,'Khí nhận công mà chưa kịp truyền nhiệt ra ngoài nên nội năng, nhiệt độ tăng.'],
      [`Nếu khí bị rò ra ngoài trong lúc nén thì tích ${i_('pV')} đo được giảm dần.`,true,'pV = nRT, n giảm thì pV giảm.'],
      [`Nếu làm thí nghiệm ở phòng 17 °C với cùng lượng khí thì tích ${i_('pV')} không đổi so với ở 27 °C.`,false,'pV = nRT nên nhiệt độ thấp hơn thì tích nhỏ hơn.']]),
    K(r,'Kéo thẻ vào chỗ trống. Khi nén chậm khí đến khi thể tích còn một nửa, mật độ phân tử khí {{0}} còn động năng tịnh tiến trung bình của phân tử {{1}}.',['tăng gấp đôi','không đổi'],['giảm một nửa','tăng gấp bốn'],'Mật độ tỉ lệ nghịch với thể tích; động năng trung bình chỉ phụ thuộc nhiệt độ.')]}});

CHUM('ly','pin','Pin mới và pin đã dùng','ly-11/24',r=>{
  const [E1,r1,E2,r2]=r.pick([[1.6,.4,1.5,1.4],[1.56,.4,1.48,1.2],[1.6,.5,1.44,1.6]]),I=[0,.1,.2,.3,.4,.5],U=(E,x,i)=>tron(E-i*x,3),R=tron(E2/.4-r2,2),i0=.25;
  return{nl:`<p>Mắc lần lượt một pin mới và một pin cùng loại đã dùng nhiều giờ với biến trở, đo hiệu điện thế ${i_('U')} giữa hai cực khi cường độ dòng điện ${i_('I')} thay đổi.</p>`+
    bang([i_('I')+' (A)',...I.slice(1).map(x=>f(x))],[['Pin mới: '+i_('U')+' (V)',...I.slice(1).map(i=>fx(U(E1,r1,i),2))],['Pin đã dùng: '+i_('U')+' (V)',...I.slice(1).map(i=>fx(U(E2,r2,i),2))]])+`<p>Hiệu điện thế hai cực pin tính theo ${i_('U')} = ${i_('E')} − ${i_('I')}${i_('r')}, trong đó ${i_('E')} là suất điện động, ${i_('r')} là điện trở trong.</p>`,
  q:[
    M(r,`Trên đồ thị ${i_('U')} theo ${i_('I')}, suất điện động của pin được xác định từ`,`giao điểm của đường thẳng kéo dài với trục ${i_('U')}.`,[`giao điểm của đường thẳng kéo dài với trục ${i_('I')}.`,'độ dốc của đường thẳng.',`diện tích dưới đường thẳng.`],'Khi I = 0 thì U = E.'),
    MS(r,'Điện trở trong của pin đã dùng là',r2,[r1,r2+.5,E2/.5,r2/2],`Từ I = 0,1 A đến 0,5 A, U giảm ${fx(U(E2,r2,.1)-U(E2,r2,.5),2)} V nên r = ${fx(U(E2,r2,.1)-U(E2,r2,.5),2)}/0,4 = ${f(r2)} Ω.`,{dv:'Ω'}),
    S('Suất điện động của pin mới bằng bao nhiêu vôn?',E1,`r = (${fx(U(E1,r1,.1),2)} − ${fx(U(E1,r1,.5),2)})/0,4 = ${f(r1)} Ω. E = U + Ir = ${fx(U(E1,r1,.1),2)} + 0,1·${f(r1)} = ${f(E1)} V.`,{dv:'V'}),
    MS(r,'Muốn pin đã dùng cung cấp dòng điện 0,4 A, điện trở mạch ngoài phải bằng',R,[R+r2,R+.5,R*.8,r2],`Từ bảng, khi I = 0,4 A thì U = ${fx(U(E2,r2,.4),2)} V nên R = U/I = ${fx(U(E2,r2,.4),2)}/0,4 = ${f(R)} Ω.`,{dv:'Ω'}),
    N(r,'Những nhận xét nào phù hợp với bảng số liệu? (Chọn tất cả phương án đúng)',[
      ['Pin đã dùng có điện trở trong lớn hơn pin mới.',true,'Hiệu điện thế của pin đã dùng giảm nhanh hơn khi dòng điện tăng.'],
      ['Khi dòng điện rất nhỏ, hiệu điện thế hai pin chênh nhau không nhiều.',true,`Suất điện động là ${f(E1)} V và ${f(E2)} V.`],
      ['Đo hiệu điện thế khi pin không nối với mạch là đủ để biết pin còn tốt hay không.',false,'Khi để hở, hai pin gần bằng nhau; khác biệt chỉ rõ khi có dòng điện lớn.'],
      ['Hiệu điện thế hai cực pin không phụ thuộc cường độ dòng điện.',false,'U giảm khi I tăng ở cả hai pin.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      [`Khi ${i_('I')} = 0,5 A, công suất toả nhiệt bên trong pin đã dùng là ${f(.25*r2)} W.`,true,`P = I²r = 0,25·${f(r2)} = ${f(.25*r2)} W.`],
      ['Hai pin cùng cấp dòng điện 0,5 A thì công suất pin mới đưa ra mạch ngoài nhỏ hơn.',false,`P = UI, pin mới có U lớn hơn (${fx(U(E1,r1,.5),2)} V so với ${fx(U(E2,r2,.5),2)} V).`],
      ['Nối tắt hai cực thì dòng điện qua pin đã dùng lớn hơn qua pin mới.',false,`I = E/r: pin mới ${f(E1/r1,1)} A, pin đã dùng ${f(E2/r2,1)} A.`]]),
    K(r,'Kéo thẻ vào chỗ trống. Pin càng dùng lâu thì điện trở trong {{0}}. Lắp pin cũ vào đèn pin, đèn {{1}} vì một phần đáng kể điện năng biến thành nhiệt {{2}}.',['tăng','sáng yếu đi','bên trong pin'],['giảm','sáng hơn','trong dây tóc đèn'],'Điện trở trong tăng làm dòng điện giảm và phần toả nhiệt trong pin chiếm tỉ lệ lớn hơn.')]}});

CHUM('ly','camung','Nam châm rơi qua cuộn dây','ly-12/16',r=>{
  const e=r.pick([24,30,40]),NN=[200,400,600],HH=[[.2,1],[.45,1.5],[.8,2]];
  return{nl:`<p>Thả một thanh nam châm từ độ cao ${i_('h')} phía trên miệng cuộn dây có ${i_('N')} vòng, cực bắc ở phía dưới. Cảm biến ghi độ lớn cực đại của suất điện động cảm ứng (mV) khi nam châm đi vào cuộn dây.</p>`+bang([i_('N')+' (vòng)',...HH.map(h=>`${i_('h')} = ${f(h[0])} m`)],NN.map(n=>[n,...HH.map(h=>f(e*n/200*h[1]))]))+'<p>Bỏ qua lực cản không khí.</p>',
  q:[
    M(r,`So sánh các số trong cùng một hàng cho phép kết luận suất điện động cảm ứng cực đại`,'tăng khi tốc độ nam châm đi vào cuộn dây tăng.',['tỉ lệ thuận với độ cao thả nam châm.','tăng khi số vòng dây tăng.','không phụ thuộc tốc độ biến thiên từ thông.'],'Cùng hàng thì số vòng dây như nhau, chỉ độ cao thả (tức tốc độ khi tới cuộn dây) thay đổi. Độ cao gấp 4 thì suất điện động chỉ gấp 2 nên không tỉ lệ thuận với độ cao.'),
    MS(r,`Với cuộn dây 800 vòng và ${i_('h')} = 0,2 m, suất điện động cực đại dự đoán là`,4*e,[3*e,8*e,2*e,5*e],`Cột h = 0,2 m: suất điện động tỉ lệ thuận với số vòng. 800 vòng gấp 4 lần 200 vòng: 4·${e} = ${4*e} mV.`,{dv:'mV',k:0}),
    S(`Với cuộn dây 500 vòng và ${i_('h')} = 0,45 m, suất điện động cực đại dự đoán là bao nhiêu milivôn?`,e*2.5*1.5,`500 vòng gấp 2,5 lần 200 vòng: 2,5·${f(e*1.5)} = ${f(e*3.75)} mV.`,{dv:'mV'}),
    MS(r,`Muốn cuộn dây 200 vòng cho suất điện động cực đại ${3*e} mV, phải thả nam châm từ độ cao`,1.8,[.6,1.2,1.6],`Suất điện động gấp 3 lần so với h = 0,2 m nên tốc độ gấp 3, mà v² = 2gh nên độ cao gấp 9: 9·0,2 = 1,8 m.`,{dv:'m'}),
    M(r,'Lặp lại thí nghiệm với cực nam ở phía dưới, các điều kiện khác giữ nguyên. Khi nam châm đi vào cuộn dây, suất điện động cảm ứng','có độ lớn cực đại như cũ nhưng dòng điện đổi chiều.',['có độ lớn nhỏ hơn và chiều dòng điện như cũ.','bằng 0 vì cực nam không tạo ra từ thông.','có độ lớn như cũ và chiều dòng điện như cũ.'],'Từ thông đổi dấu nên dòng điện cảm ứng đổi chiều, tốc độ biến thiên không đổi.'),
    N(r,'Những thiết bị nào hoạt động dựa trên hiện tượng cảm ứng điện từ? (Chọn tất cả phương án đúng)',[
      ['Máy phát điện xoay chiều.',true,'Từ thông qua khung dây quay biến thiên tạo ra suất điện động.'],['Bếp từ.',true,'Dòng điện cảm ứng trong đáy nồi làm nồi nóng lên.'],['Sạc điện thoại không dây.',true,'Cuộn dây trong điện thoại nhận từ trường biến thiên của đế sạc.'],['Ấm đun nước bằng dây điện trở.',false,'Ấm dùng tác dụng nhiệt của dòng điện.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Khi nam châm rời khỏi cuộn dây, dòng điện cảm ứng ngược chiều với lúc đi vào.',true,'Lúc vào từ thông tăng, lúc ra từ thông giảm.'],
      ['Nam châm nằm yên trong lòng cuộn dây thì suất điện động lớn nhất vì từ thông lớn nhất.',false,'Từ thông không biến thiên thì không có suất điện động cảm ứng.'],
      ['Nối kín hai đầu cuộn dây thì nam châm rơi qua cuộn dây chậm hơn rơi tự do.',true,'Dòng điện cảm ứng sinh ra từ trường cản lại chuyển động của nam châm (định luật Lenz).']])]}});

CHUM('ly','phanh','Quãng đường dừng xe','ly-10/9',r=>{
  const a=r.pick([5,6.25,8]),v=[10,15,20,25],ph=(x,g)=>x*x/2/g;
  return{nl:`<p>Từ lúc thấy chướng ngại vật đến lúc đạp phanh, xe vẫn chạy đều trong 1 giây (thời gian phản ứng của người lái), sau đó chuyển động chậm dần đều đến khi dừng. Bảng ghi quãng đường xe đi trong hai giai đoạn.</p>`+bang(['Tốc độ (km/h)','Phản ứng (m)','Phanh, đường khô (m)','Phanh, đường ướt (m)'],v.map(x=>[f(x*3.6),x,f(ph(x,a)),f(ph(x,a/2))])),
  q:[
    M(r,'Quãng đường phanh trên đường khô phụ thuộc tốc độ ban đầu như thế nào?','Tỉ lệ với bình phương tốc độ.',['Tỉ lệ thuận với tốc độ.','Tỉ lệ nghịch với tốc độ.','Tăng thêm một lượng không đổi khi tốc độ tăng thêm 18 km/h.'],`Tốc độ từ 36 lên 72 km/h (gấp 2) thì quãng đường phanh từ ${f(ph(10,a))} lên ${f(ph(20,a))} m (gấp 4).`),
    MS(r,'Trên đường ướt, xe chạy 72 km/h cần tổng quãng đường bao nhiêu để dừng, kể từ lúc người lái thấy chướng ngại vật?',20+ph(20,a/2),[ph(20,a/2),20+ph(20,a),ph(20,a/2)+40,ph(20,a)+ph(20,a/2)],`20 + ${f(ph(20,a/2))} = ${f(20+ph(20,a/2))} m.`,{dv:'m'}),
    MS(r,'Ở tốc độ 108 km/h trên đường khô, quãng đường phanh dự đoán là',ph(30,a),[3*ph(10,a),2*ph(15,a),ph(25,a)+ph(10,a),ph(30,a)+30],`108 km/h gấp 3 lần 36 km/h nên quãng đường phanh gấp 9: 9·${f(ph(10,a))} = ${f(ph(30,a))} m.`,{dv:'m'}),
    S('Độ lớn gia tốc của xe khi phanh trên đường khô bằng bao nhiêu m/s²?',a,`a = v²/(2s) = 20²/(2·${f(ph(20,a))}) = ${f(a)} m/s².`,{dv:'m/s²'}),
    N(r,'Những việc nào làm giảm tổng quãng đường dừng xe? (Chọn tất cả phương án đúng)',[
      ['Giảm tốc độ khi trời mưa.',true,'Cả quãng đường phản ứng và quãng đường phanh đều giảm.'],['Không dùng điện thoại khi lái xe.',true,'Thời gian phản ứng ngắn hơn.'],['Thay lốp đã mòn.',true,'Lực ma sát giữa lốp và mặt đường lớn hơn, nhất là khi đường ướt.'],['Chở thêm hàng để xe bám đường hơn.',false,'Lực ma sát tăng nhưng khối lượng cũng tăng cùng tỉ lệ nên gia tốc không tăng.']]),
    D('Mỗi phát biểu sau đúng hay sai?',[
      ['Nếu người lái mệt, thời gian phản ứng là 2 giây, thì ở 72 km/h quãng đường dừng tăng thêm 20 m.',true,'Xe chạy thêm 1 giây với tốc độ 20 m/s.'],
      ['Động năng của xe ở 90 km/h gấp 2,5 lần động năng ở 36 km/h.',false,'Tốc độ gấp 2,5 lần nên động năng gấp 6,25 lần.'],
      ['Lực hãm trung bình trên đường ướt bằng một nửa lực hãm trên đường khô.',true,'Cùng tốc độ, quãng đường phanh gấp đôi nên gia tốc và lực hãm còn một nửa.']]),
    K(r,'Kéo thẻ vào chỗ trống. Khi tốc độ tăng gấp đôi, quãng đường phản ứng tăng {{0}} lần, quãng đường phanh tăng {{1}} lần.',['2','4'],['1,5','6','8'],'Quãng đường phản ứng tỉ lệ thuận với v, quãng đường phanh tỉ lệ với v².')]}});
