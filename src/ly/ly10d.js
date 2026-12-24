/* ================================================================
   Vật lí 10 – Chương III. Động lực học (Bài 21, 22), Chương IV. Năng lượng, công, công suất (Bài 23 – 27) (SGK Kết nối tri thức)
   ================================================================ */
const ML=I('M'),ALF=I('α'),HH_=I('H'),NM='N·m';
/* ---------------- Bài 21. Moment lực. Cân bằng của vật rắn ---------------- */
LT(21,'mm','NB','moment lực và ngẫu lực',[
  ['Moment lực đặc trưng cho tác dụng làm quay của lực.','Moment lực đặc trưng cho tác dụng làm biến dạng của lực.','Moment lực càng lớn, tác dụng làm quay càng mạnh.'],
  ['Cánh tay đòn của lực là khoảng cách từ trục quay đến giá của lực.','Cánh tay đòn của lực là khoảng cách từ trục quay đến điểm đặt của lực.','Phải lấy khoảng cách tới giá (đường thẳng chứa vectơ lực).'],
  ['Đơn vị của moment lực là N·m.','Đơn vị của moment lực là N/m.','M = F·d nên đơn vị là N·m.'],
  ['Lực có giá đi qua trục quay thì không làm vật quay quanh trục đó.','Lực có giá đi qua trục quay có tác dụng làm quay mạnh nhất.','Khi đó cánh tay đòn bằng 0 nên moment lực bằng 0.'],
  ['Ngẫu lực là hệ hai lực song song, ngược chiều, có độ lớn bằng nhau và cùng đặt vào một vật.','Ngẫu lực là hệ hai lực song song, cùng chiều, có độ lớn bằng nhau và cùng đặt vào một vật.','Hai lực của ngẫu lực phải ngược chiều.'],
  ['Ngẫu lực chỉ làm vật quay, không làm vật tịnh tiến.','Ngẫu lực làm vật vừa quay vừa tịnh tiến nhanh dần.','Tổng hai lực của ngẫu lực bằng 0.']]);
LT(21,'cb','TH','quy tắc moment lực và điều kiện cân bằng của vật rắn',[
  ['Vật có trục quay cố định cân bằng khi tổng các moment làm vật quay theo chiều kim đồng hồ bằng tổng các moment làm vật quay ngược chiều kim đồng hồ.','Vật có trục quay cố định chỉ cân bằng khi các lực tác dụng có độ lớn bằng nhau.','Điều kiện là các moment cân bằng, không phải các lực bằng nhau.'],
  ['Vật rắn cân bằng khi tổng các lực tác dụng lên vật bằng 0 và tổng các moment lực đối với một điểm bất kì bằng 0.','Vật rắn chắc chắn cân bằng khi tổng các lực tác dụng lên vật bằng 0.','Ngẫu lực có tổng lực bằng 0 nhưng vẫn làm vật quay.'],
  ['Dùng cờ lê có cán dài thì cần lực nhỏ hơn để vặn cùng một đai ốc.','Dùng cờ lê có cán dài thì cần lực lớn hơn để vặn cùng một đai ốc.','Cánh tay đòn lớn hơn thì lực nhỏ hơn với cùng moment.'],
  ['Tay nắm cửa được gắn xa bản lề để dễ mở cửa.','Tay nắm cửa được gắn gần bản lề để dễ mở cửa.','Xa bản lề thì cánh tay đòn lớn.'],
  ['Giữ nguyên lực, tăng cánh tay đòn 2 lần thì moment lực tăng 2 lần.','Giữ nguyên lực, tăng cánh tay đòn 2 lần thì moment lực giảm 2 lần.','M = F·d tỉ lệ thuận với d.'],
  ['Trên bập bênh cân bằng, người nặng hơn ngồi gần trục quay hơn.','Trên bập bênh cân bằng, người nặng hơn ngồi xa trục quay hơn.','P₁d₁ = P₂d₂ nên trọng lượng lớn thì khoảng cách nhỏ.']]);
HD(21,{
  ct:['NB','Moment của lực F có cánh tay đòn d đối với trục quay được tính bằng công thức',`${ML} = ${LF}${d_}.`,[`${ML} = ${fr(LF,d_)}.`,`${ML} = ${fr(d_,LF)}.`,`${ML} = ${LF}${d_}${sup(2)}.`],'Moment lực bằng tích của lực với cánh tay đòn.'],
  nl:['NB','Trường hợp nào sau đây là tác dụng của ngẫu lực?','Dùng hai tay xoay vô lăng ô tô.',['Kéo gầu nước từ giếng lên.','Đẩy xe hàng trên sàn.','Dùng tay ấn đầu bập bênh xuống.'],'Hai tay tác dụng lên vô lăng hai lực song song, ngược chiều, độ lớn gần bằng nhau.'],
  mnl:['NB','Ngẫu lực gồm hai lực có cùng độ lớn F, khoảng cách giữa hai giá là d. Moment của ngẫu lực là',`${ML} = ${LF}${d_}.`,[`${ML} = 2${LF}${d_}.`,`${ML} = ${fr(LF+d_,2)}.`,`${ML} = 0.`],'M = F·d₁ + F·d₂ = F(d₁ + d₂) = Fd.'],
  dan:['TH','Muốn nhổ đinh bằng búa dễ dàng hơn, nên','cầm vào đầu cuối của cán búa.',['cầm vào sát đầu búa.','dùng búa có cán ngắn hơn.','kéo theo phương dọc cán búa.'],'Cầm ở cuối cán thì cánh tay đòn lớn, moment lực lớn hơn với cùng một lực.']
});
const MM21=tich([10,20,25,30,40,50,60,80,100],[.2,.25,.3,.4,.5,.6,.8,1.2]).map(([f,d])=>[f,d,f*d]).filter(x=>tk(x[2]));
const BB21=tich([200,250,300,400,500,600],[.5,.8,1,1.2,1.5,2],[200,240,250,300,400,500]).filter(([p,d,q])=>p!==q&&tk(p*d/q)&&p*d/q<=3&&p*d/q>=.4);
BT(21,{
  M:['NB',r=>{const [f,d,m]=r.pick(MM21);return{d:`Một lực có độ lớn ${f} N tác dụng lên vật có trục quay cố định, cánh tay đòn của lực là ${so(100*d)} cm.`,h:'độ lớn moment của lực đối với trục quay',a:m,u:NM,w:[100*m,f/d,m/10],s:`M = Fd = ${f}·${so(d)} = ${so(m)} N·m.`}}],
  F:['TH',r=>{const [f,d,m]=r.pick(MM21);return{d:`Để vặn chặt một đai ốc cần moment lực ${so(m)} N·m. Người thợ dùng cờ lê, lực tác dụng vuông góc với cán, cách trục quay ${so(100*d)} cm.`,h:'độ lớn lực cần tác dụng',a:f,u:'N',w:[f/2,2*f,m*d],s:`F = M/d = ${so(m)}/${so(d)} = ${f} N.`}}],
  bb:['TH',r=>{const [p,d,q]=r.pick(BB21);return{d:`Hai bạn ngồi trên một bập bênh cân bằng nằm ngang, trục quay ở chính giữa. Bạn A có trọng lượng ${p} N ngồi cách trục ${so(d)} m, bạn B có trọng lượng ${q} N.`,h:'khoảng cách từ chỗ bạn B ngồi đến trục quay',a:p*d/q,u:'m',w:[d,q*d/p,2*d],s:`P₁d₁ = P₂d₂ nên d₂ = ${p}·${so(d)}/${q} = ${so(p*d/q)} m.`}}],
  ng:['TH',r=>{const [f,d]=r.pick(tich([5,10,12,15,20,25],[10,20,30,36,40]).filter(([f,d])=>tk(f*d/100)));return{d:`Hai tay người lái xe tác dụng lên vô lăng một ngẫu lực, mỗi lực có độ lớn ${f} N, khoảng cách giữa giá của hai lực là ${d} cm.`,h:'moment của ngẫu lực',a:f*d/100,u:NM,w:[f*d/50,f*d/200,f*d],s:`M = Fd = ${f}·${so(d/100)} = ${so(f*d/100)} N·m.`}}],
  don:['VD',r=>{const [a,b,p]=r.pick([[20,120,600],[20,100,500],[30,150,400],[25,100,800],[10,80,480],[40,160,1000]]);return{d:`Dùng đòn bẩy để nâng một tảng đá có trọng lượng ${so(p)} N. Tảng đá đè lên một đầu cách điểm tựa ${a} cm, người tác dụng lực thẳng đứng vào đầu kia cách điểm tựa ${so(b)} cm. Bỏ qua trọng lượng đòn bẩy.${hinhDon({O:a/(a+b),L:[[.02,'P',-1],[.98,'F',-1]],kc:[[.02,a/(a+b),a+' cm'],[a/(a+b),.98,b+' cm']]})}`,h:'độ lớn lực nhỏ nhất để nâng tảng đá',a:p*a/b,u:'N',w:[p*b/a,p,p*a/(a+b)],s:`F·${b} = ${so(p)}·${a} nên F = ${so(p*a/b)} N.`}}],
  thanh:['VD',r=>{const [L,x,p]=r.pick(tich([2,4,5],[.5,1,1.5,2],[200,300,400,600]).filter(([L,x,p])=>x<L&&x*2!==L&&tk(p*(L-x)/L)));return{d:`Một thanh nhẹ AB dài ${L} m được đỡ nằm ngang ở hai đầu A, B. Treo một vật có trọng lượng ${p} N vào điểm C cách A ${so(x)} m.${hinhDon({L:[[.02,'F₁',1],[Math.max(.12,x/L),'P',-1],[.98,'F₂',1]],ten:[[.02,'A',-1],[.98,'B',-1],[Math.max(.12,x/L),'C',1]]})}`,h:'độ lớn lực do giá đỡ tác dụng lên đầu A',a:p*(L-x)/L,u:'N',w:[p*x/L,p/2,p],s:`Lấy trục quay tại B: F₁·${L} = ${p}·${so(L-x)} nên F₁ = ${so(p*(L-x)/L)} N.`}}],
  dong:['VDC',r=>{const [L,P1,Q,x]=r.pick([[6,200,400,1],[4,100,300,1],[5,200,300,1],[8,300,400,1],[4,150,150,1],[6,100,400,1],[5,100,200,.5]]);return{d:`Một thanh đồng chất, tiết diện đều dài ${L} m, trọng lượng ${P1} N có thể quay quanh trục nằm ngang ở đầu A. Một vật có trọng lượng ${Q} N treo ở điểm cách A ${so(x)} m. Người ta giữ thanh nằm ngang bằng lực thẳng đứng hướng lên đặt ở đầu B.`,h:'độ lớn của lực giữ',a:(P1*L/2+Q*x)/L,u:'N',tr:1,w:[Q*x/L,P1/2,(P1*L+Q*x)/L],s:`F·${L} = ${P1}·${so(L/2)} + ${Q}·${so(x)} nên F = ${so(P1*L/2+Q*x)}/${L} ${tk((P1*L/2+Q*x)/L)?"=":"≈"} ${so(lam((P1*L/2+Q*x)/L,1))} N.`}}]
});
NX(21,{
  ld:['TH',r=>{const [k,n]=r.pick([[2,4],[3,2],[2,3],[4,2]]);return{q:`Tăng độ lớn của lực lên ${k} lần và tăng cánh tay đòn lên ${n} lần thì moment lực`,a:`tăng ${k*n} lần.`,w:[`tăng ${k+n} lần.`,`tăng ${Math.max(k,n)} lần.`,`giảm ${k*n} lần.`],s:`M = Fd tăng ${k}·${n} = ${k*n} lần.`}}]
});
DB(21,{
  d1:['TH',r=>{const [p,d,q]=r.pick(BB21);return{d:`Bập bênh có trục quay ở chính giữa. Bạn An (trọng lượng ${p} N) ngồi bên trái, cách trục ${so(d)} m. Bạn Bình (trọng lượng ${q} N) ngồi bên phải.`,i:[
    [`Moment trọng lực của An đối với trục quay là ${so(p*d)} N·m.`,`Moment trọng lực của An đối với trục quay là ${so(Math.round(p/d)+10)} N·m.`,`M = ${p}·${so(d)} = ${so(p*d)} N·m.`],
    [`Để bập bênh cân bằng nằm ngang, Bình phải ngồi cách trục ${so(p*d/q)} m.`,`Để bập bênh cân bằng nằm ngang, Bình phải ngồi cách trục ${so(p*d/q+.5)} m.`,`d₂ = ${so(p*d)}/${q} = ${so(p*d/q)} m.`],
    ['Khi Bình ngồi xa trục hơn vị trí cân bằng, bập bênh nghiêng về phía Bình.','Khi Bình ngồi xa trục hơn vị trí cân bằng, bập bênh nghiêng về phía An.','Moment trọng lực của Bình khi đó lớn hơn.'],
    ['Trọng lực của hai bạn làm bập bênh quay theo hai chiều ngược nhau.','Trọng lực của hai bạn làm bập bênh quay theo cùng một chiều.','Hai lực cùng hướng xuống nhưng ở hai phía của trục quay.']]}}],
  d2:['VD',r=>{const [f,d,m]=r.pick(MM21.filter(x=>x[2]>=8));return{d:`Người thợ dùng cờ lê vặn một bu lông, tác dụng lực ${f} N vuông góc với cán cờ lê, điểm đặt cách tâm bu lông ${so(100*d)} cm.`,i:[
    [`Moment lực đối với trục của bu lông là ${so(m)} N·m.`,`Moment lực đối với trục của bu lông là ${so(m*100)} N·m.`,`M = ${f}·${so(d)} = ${so(m)} N·m.`],
    [`Nếu dùng ống nối làm khoảng cách tăng gấp đôi thì chỉ cần lực ${so(f/2)} N để có cùng moment.`,`Nếu dùng ống nối làm khoảng cách tăng gấp đôi thì cần lực ${so(2*f)} N để có cùng moment.`,'F tỉ lệ nghịch với d khi M không đổi.'],
    ['Nếu lực có giá đi qua tâm bu lông thì không vặn được bu lông.','Nếu lực có giá đi qua tâm bu lông thì vặn bu lông dễ nhất.','Cánh tay đòn bằng 0 nên moment bằng 0.'],
    ['Nếu lực không vuông góc với cán (điểm đặt như cũ) thì cánh tay đòn giảm.','Nếu lực không vuông góc với cán (điểm đặt như cũ) thì cánh tay đòn tăng.','Khoảng cách từ trục đến giá của lực nhỏ hơn khoảng cách đến điểm đặt.']]}}]
});
TA(21,{
  t1:['TH',r=>{const [p,d,q]=r.pick(BB21);return{d:`Một bập bênh có trục quay ở chính giữa. Người bố có trọng lượng ${Math.max(p,q)} N, người con có trọng lượng ${Math.min(p,q)} N ngồi ở hai bên.`,p:[
    ['Phát biểu quy tắc moment lực. Ai phải ngồi gần trục quay hơn để bập bênh cân bằng?',[['Tổng các moment làm vật quay theo chiều kim đồng hồ bằng tổng các moment làm vật quay ngược chiều kim đồng hồ',.25],['Người bố nặng hơn nên phải ngồi gần trục hơn',.25]]],
    [`Người con ngồi cách trục 1,5 m. Tính moment trọng lực của người con và khoảng cách từ người bố đến trục (làm tròn đến hàng phần mười).`,[[`M = ${Math.min(p,q)}·1,5 = ${so(Math.min(p,q)*1.5)} N·m`,.25],[`d = ${so(Math.min(p,q)*1.5)}/${Math.max(p,q)} ≈ ${so(lam(Math.min(p,q)*1.5/Math.max(p,q),1))} m`,.25]]]]}}],
  t2:['VD',r=>{const [L,x,p]=r.pick([[4,1,400],[5,2,300],[2,.5,200],[5,1,600],[4,1.5,400]]);return{d:`Hai người khiêng một vật có trọng lượng ${p} N bằng một đòn tre nhẹ AB dài ${L} m, mỗi người đặt vai ở một đầu. Vật treo tại điểm cách đầu A ${so(x)} m.`,p:[
    ['Tính lực mà vai người ở đầu B chịu.',[[`Lấy trục quay tại A: F<sub>B</sub>·${L} = ${p}·${so(x)}`,.25],[`F<sub>B</sub> = ${so(p*x/L)} N`,.25]]],
    ['Tính lực mà vai người ở đầu A chịu và cho biết phải treo vật ở đâu để hai người chịu lực bằng nhau.',[[`F<sub>A</sub> = ${p} − ${so(p*x/L)} = ${so(p-p*x/L)} N`,.25],['Treo vật ở chính giữa đòn',.25]]]]}}]
});

/* ---------------- Bài 22. Thực hành: Tổng hợp lực ---------------- */
LT(22,'tn1','NB','thí nghiệm tổng hợp hai lực đồng quy',[
  ['Trong thí nghiệm tổng hợp hai lực đồng quy, độ lớn của các lực được đọc trên lực kế.','Trong thí nghiệm tổng hợp hai lực đồng quy, độ lớn của các lực được đọc trên thước đo góc.','Thước đo góc dùng để đo góc giữa hai lực.'],
  ['Khi dùng một lực kế thay cho hai lực kế, phải kéo dây cao su dãn đến đúng vị trí cũ.','Khi dùng một lực kế thay cho hai lực kế, có thể kéo dây cao su đến vị trí bất kì.','Dây cao su dãn như cũ thì hợp lực mới có tác dụng như hai lực thành phần.'],
  ['Hai lực kế và dây cao su cần nằm trong mặt phẳng song song với bảng.','Hai lực kế và dây cao su có thể nằm trong các mặt phẳng khác nhau.','Các lực phải đồng phẳng để dùng quy tắc hình bình hành.'],
  ['Cần biểu diễn các lực theo cùng một tỉ xích khi vẽ hình bình hành.','Mỗi lực được vẽ theo một tỉ xích riêng khi vẽ hình bình hành.','Cùng tỉ xích thì độ dài đường chéo mới cho độ lớn hợp lực.'],
  ['Cần lặp lại phép đo nhiều lần để giảm sai số ngẫu nhiên.','Chỉ cần đo một lần vì lực kế không có sai số.','Mọi phép đo đều có sai số.'],
  ['Trước khi đo cần chỉnh kim lực kế về vạch 0.','Trước khi đo không cần quan tâm vị trí ban đầu của kim lực kế.','Kim lệch vạch 0 gây sai số hệ thống.']]);
LT(22,'tn2','TH','thí nghiệm tổng hợp hai lực song song cùng chiều',[
  ['Hợp lực của hai lực song song cùng chiều có độ lớn bằng tổng độ lớn hai lực.','Hợp lực của hai lực song song cùng chiều có độ lớn bằng hiệu độ lớn hai lực.','F = F₁ + F₂.'],
  ['Hợp lực của hai lực song song cùng chiều song song và cùng chiều với hai lực đó.','Hợp lực của hai lực song song cùng chiều vuông góc với hai lực đó.','Hợp lực cùng hướng với các lực thành phần.'],
  ['Giá của hợp lực chia khoảng cách giữa giá hai lực thành những đoạn tỉ lệ nghịch với độ lớn hai lực.','Giá của hợp lực chia khoảng cách giữa giá hai lực thành những đoạn tỉ lệ thuận với độ lớn hai lực.','F₁/F₂ = d₂/d₁.'],
  ['Giá của hợp lực nằm gần lực có độ lớn lớn hơn.','Giá của hợp lực nằm gần lực có độ lớn nhỏ hơn.','Khoảng cách tỉ lệ nghịch với độ lớn lực.'],
  ['Hai lực song song cùng chiều bằng nhau có hợp lực đặt ở chính giữa.','Hai lực song song cùng chiều bằng nhau có hợp lực bằng 0.','F₁ = F₂ nên d₁ = d₂.'],
  ['Trong thí nghiệm, treo các quả cân ở một vị trí sao cho thanh trở lại đúng vị trí ban đầu để tìm điểm đặt của hợp lực.','Trong thí nghiệm, điểm đặt của hợp lực luôn chọn tại đầu thanh.','Thanh trở lại vị trí đánh dấu thì lực thay thế có tác dụng như hai lực ban đầu.']]);
HD(22,{
  dc:['NB','Dụng cụ nào sau đây <b>không</b> cần dùng trong thí nghiệm tổng hợp hai lực đồng quy?','Đồng hồ đo thời gian hiện số.',['Lực kế.','Thước đo góc.','Dây cao su và bảng thép.'],'Thí nghiệm đo lực và góc, không đo thời gian.'],
  hss:['TH','Sau thí nghiệm, độ lớn hợp lực đo được khác một ít so với giá trị tính theo quy tắc hình bình hành. Nguyên nhân hợp lí nhất là','có sai số khi đọc lực kế và đo góc.',['quy tắc hình bình hành không đúng với lực.','lực là đại lượng vô hướng.','dây cao su làm hợp lực luôn tăng gấp đôi.'],'Phép đo nào cũng có sai số, kết quả chỉ trùng nhau trong phạm vi sai số.'],
  ttu:['TH','Thứ tự hợp lí của thí nghiệm tổng hợp hai lực đồng quy là: (a) kéo dây cao su bằng hai lực kế, đánh dấu vị trí; (b) so sánh hợp lực đo được với giá trị tính; (c) kéo dây cao su bằng một lực kế đến vị trí đã đánh dấu.','(a), (c), (b).',['(b), (a), (c).','(c), (b), (a).','(a), (b), (c).'],'Đo hai lực thành phần, thay bằng một lực rồi so sánh.']
});
const SS22=tich([2,3,4,5,6,8,10],[1,2,3,4,5,6,8,10],[10,20,30,40,50,60]).filter(([a,b,d])=>a!==b&&tk(b*d/(a+b)));
BT(22,{
  F:['NB',r=>{const [a,b]=r.pick(tich([1,1.5,2,2.5,3,4],[.5,1,2,3,3.5]).filter(([a,b])=>a!==b));return{d:`Trong thí nghiệm tổng hợp hai lực song song cùng chiều, hai lực thành phần có độ lớn ${so(a)} N và ${so(b)} N.`,h:'độ lớn của hợp lực',a:a+b,u:'N',w:[Math.abs(a-b),a*b===a+b?a*b*2:a*b,(a+b)/2],s:`F = F₁ + F₂ = ${so(a)} + ${so(b)} = ${so(a+b)} N.`}}],
  vg:['TH',r=>{const [a,b,c]=r.pick([[3,4,5],[4,3,5],[1.5,2,2.5],[2,1.5,2.5],[2.4,1,2.6],[1.2,1.6,2],[.6,.8,1],[2.4,1.8,3]]);return{d:`Hai lực kế kéo dây cao su theo hai phương vuông góc với nhau, số chỉ lần lượt là ${so(a)} N và ${so(b)} N.`,h:'số chỉ của lực kế khi dùng một lực kế kéo dây cao su đến đúng vị trí đó',a:c,u:'N',w:[a+b,Math.abs(a-b),(a+b)/2],s:`F = √(F₁² + F₂²) = √(${so(a)}² + ${so(b)}²) = ${so(c)} N.`}}],
  d1:['TH',r=>{const [a,b,d]=r.pick(SS22);return{d:`Hai lực song song cùng chiều có độ lớn ${F1_} = ${a} N, ${F2_} = ${b} N, giá của chúng cách nhau ${d} cm.`,h:`khoảng cách từ giá của hợp lực đến giá của lực ${F1_}`,a:b*d/(a+b),u:'cm',w:[a*d/(a+b),d/2,d*b/a],s:`F₁d₁ = F₂d₂, d₁ + d₂ = ${d} cm nên d₁ = ${b}·${d}/(${a} + ${b}) = ${so(b*d/(a+b))} cm.`}}],
  tb:['TH',r=>{const g=r.pick([24,25,30,36]),L=r.pick([[0,1,-1],[1,1,-2],[0,2,-2],[1,0,-1]]).map(x=>lam((g+x)/10,1));return{d:`Trong thí nghiệm tổng hợp hai lực đồng quy, một học sinh đo độ lớn hợp lực ba lần được kết quả:${bang3(L,'N')}`,h:'giá trị trung bình của độ lớn hợp lực',a:g/10,u:'N',w:[g/10+.2,g/10-.2,3*g/10],s:`(${L.map(so).join(' + ')})/3 = ${so(g/10)} N.`}}],
  ss:['VD',r=>{const [lt,do_]=r.pick([[5,4.9],[5,5.2],[2.5,2.4],[4,4.1],[2,1.9],[4,3.8]]);const e=Math.abs(lt-do_)/lt*100;return{d:`Hợp lực của hai lực đồng quy tính theo quy tắc hình bình hành là ${so(lt)} N, còn giá trị đo bằng lực kế là ${so(do_)} N.`,h:'độ chênh lệch của giá trị đo so với giá trị tính',a:lam(e,4),u:'%',w:[e*2,e/2,Math.abs(lt-do_)],s:`|${so(do_)} − ${so(lt)}|/${so(lt)}·100% = ${so(lam(e,4))}%.`}}]
});
NX(22,{
  kl:['VD',r=>{const [a,b]=r.pick([[3,4],[1.5,2],[2,1.5]]),c=Math.hypot(a,b),k=r.pick([0,1]),x=k?c+.1:c+c*.4;return{q:`Hai lực kế kéo dây cao su theo hai phương vuông góc với các số chỉ ${so(a)} N và ${so(b)} N. Khi thay bằng một lực kế, học sinh đọc được ${so(lam(x,1))} N. Sai số của phép đo lực là 0,1 N. Nhận xét nào sau đây hợp lí?`,a:k?'Kết quả phù hợp với quy tắc hình bình hành trong phạm vi sai số.':'Kết quả lệch nhiều, cần kiểm tra lại vị trí dây cao su và góc giữa hai lực.',w:[k?'Kết quả chứng tỏ quy tắc hình bình hành sai.':'Kết quả phù hợp với quy tắc hình bình hành trong phạm vi sai số.','Hợp lực phải bằng tổng số chỉ hai lực kế.','Hợp lực phải bằng hiệu số chỉ hai lực kế.'],s:`Giá trị tính: √(${so(a)}² + ${so(b)}²) = ${so(c)} N, giá trị đo ${so(lam(x,1))} N.`}}]
});
DB(22,{
  ds1:['TH',r=>{const [a,b,c]=r.pick([[3,4,5],[4,3,5],[1.5,2,2.5],[2,1.5,2.5]]);return{d:`Một nhóm học sinh tổng hợp hai lực đồng quy: dùng hai lực kế kéo một dây cao su theo hai phương vuông góc với nhau, số chỉ là ${so(a)} N và ${so(b)} N, rồi thay bằng một lực kế.`,i:[
    ['Phải đánh dấu vị trí đầu dây cao su trước khi thay hai lực kế bằng một lực kế.','Không cần đánh dấu vị trí đầu dây cao su trước khi thay hai lực kế bằng một lực kế.','Lực thay thế phải làm dây dãn đến đúng vị trí cũ.'],
    [`Theo quy tắc hình bình hành, hợp lực có độ lớn ${so(c)} N.`,`Theo quy tắc hình bình hành, hợp lực có độ lớn ${so(a+b)} N.`,`√(${so(a)}² + ${so(b)}²) = ${so(c)} N.`],
    ['Khi thay bằng một lực kế, phương của lực kế trùng với đường chéo của hình bình hành.','Khi thay bằng một lực kế, phương của lực kế phải trùng với phương của lực nhỏ hơn.','Hợp lực có phương dọc theo đường chéo hình bình hành.'],
    ['Nếu giảm góc giữa hai lực (giữ nguyên độ lớn) thì hợp lực tăng.','Nếu giảm góc giữa hai lực (giữ nguyên độ lớn) thì hợp lực giảm.','Hai lực càng gần cùng hướng thì hợp lực càng lớn.']]}}],
  ds2:['VD',r=>{const [a,b,d]=r.pick(SS22);return{d:`Trong thí nghiệm tổng hợp hai lực song song cùng chiều, người ta treo vào hai điểm A và B của một thanh nhẹ các quả cân có trọng lượng ${a} N và ${b} N, AB = ${d} cm.`,i:[
    [`Hợp lực có độ lớn ${a+b} N.`,`Hợp lực có độ lớn ${Math.abs(a-b)} N.`,`F = ${a} + ${b} = ${a+b} N.`],
    ['Hợp lực hướng thẳng đứng xuống dưới.','Hợp lực hướng nằm ngang.','Hợp lực cùng chiều hai lực thành phần.'],
    [`Điểm đặt của hợp lực cách A ${so(b*d/(a+b))} cm.`,`Điểm đặt của hợp lực cách A ${so(lam(a*d/(a+b),2))} cm.`,`d₁ = ${b}·${d}/${a+b} = ${so(b*d/(a+b))} cm.`],
    [`Điểm đặt của hợp lực gần ${a>b?'A':'B'} hơn.`,`Điểm đặt của hợp lực gần ${a>b?'B':'A'} hơn.`,'Điểm đặt của hợp lực gần lực lớn hơn.']]}}]
});
TA(22,{
  t1:['TH',r=>{const [a,b,c]=r.pick([[3,4,5],[1.5,2,2.5],[1.2,1.6,2]]);return{d:'Một nhóm học sinh làm thí nghiệm tổng hợp hai lực đồng quy với bảng thép, hai lực kế, dây cao su và thước đo góc.',p:[
    ['Nêu hai bước chính để đo hợp lực bằng thực nghiệm.',[['Kéo dây cao su bằng hai lực kế, đánh dấu vị trí đầu dây, ghi số chỉ và góc giữa hai lực',.25],['Kéo dây cao su bằng một lực kế đến đúng vị trí đã đánh dấu, ghi số chỉ và phương của lực',.25]]],
    [`Hai lực kế vuông góc với nhau chỉ ${so(a)} N và ${so(b)} N. Tính hợp lực theo lí thuyết và nêu một nguyên nhân làm giá trị đo khác giá trị này.`,[[`F = √(${so(a)}² + ${so(b)}²) = ${so(c)} N`,.25],['Ví dụ: sai số khi đọc lực kế, khi đo góc, dây chưa về đúng vị trí cũ',.25]]]]}}],
  t2:['VD',r=>{const [a,b,d]=r.pick(SS22);return{d:`Trong thí nghiệm tổng hợp hai lực song song cùng chiều, thanh nhẹ chịu hai lực ${F1_} = ${a} N tại A và ${F2_} = ${b} N tại B, AB = ${d} cm.`,p:[
    ['Tính độ lớn hợp lực và khoảng cách từ điểm đặt O của hợp lực đến A.',[[`F = ${a} + ${b} = ${a+b} N`,.25],[`OA = ${b}·${d}/${a+b} = ${so(b*d/(a+b))} cm`,.25]]],
    ['Nêu cách kiểm tra kết quả bằng thí nghiệm.',[[`Bỏ các quả cân ở A và B, treo các quả cân có tổng trọng lượng ${a+b} N tại O`,.25],['Nếu thanh trở lại đúng vị trí đã đánh dấu thì kết quả đúng',.25]]]]}}]
});

/* ---------------- Bài 23. Năng lượng. Công cơ học ---------------- */
LT(23,'nl','NB','năng lượng và công cơ học',[
  ['Năng lượng không tự sinh ra và không tự mất đi, chỉ chuyển từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.','Năng lượng của một hệ kín giảm dần theo thời gian.','Đây là nội dung định luật bảo toàn năng lượng.'],
  ['Công là số đo phần năng lượng được truyền hoặc chuyển hoá khi có lực tác dụng làm vật dịch chuyển.','Công là đại lượng vectơ, cùng hướng với lực.','Công là đại lượng vô hướng.'],
  ['Đơn vị của công và năng lượng trong hệ SI là jun (J).','Đơn vị của công trong hệ SI là oát (W).','Oát là đơn vị của công suất.'],
  ['1 J là công của lực 1 N làm vật dịch chuyển 1 m theo hướng của lực.','1 J là công của lực 1 N tác dụng trong 1 s.','A = F·s: 1 J = 1 N·m.'],
  ['Lực vuông góc với hướng dịch chuyển thì không sinh công.','Lực vuông góc với hướng dịch chuyển sinh công lớn nhất.','cos90° = 0 nên A = 0.'],
  ['Công có thể dương, âm hoặc bằng không.','Công luôn có giá trị dương.','Dấu của công phụ thuộc vào góc giữa lực và hướng dịch chuyển.']]);
LT(23,'dau','TH','công của lực trong thực tế',[
  ['Khi vật trượt trên sàn, lực ma sát trượt thực hiện công âm.','Khi vật trượt trên sàn, lực ma sát trượt thực hiện công dương.','Lực ma sát ngược hướng dịch chuyển, góc giữa chúng bằng 180°.'],
  ['Khi vật rơi, trọng lực thực hiện công dương.','Khi vật rơi, trọng lực không thực hiện công.','Trọng lực cùng hướng dịch chuyển.'],
  ['Khi vật được nâng lên cao, trọng lực thực hiện công âm.','Khi vật được nâng lên cao, trọng lực thực hiện công dương.','Trọng lực ngược hướng dịch chuyển.'],
  ['Xách cặp đứng yên một chỗ thì lực xách không thực hiện công lên cặp.','Xách cặp đứng yên một chỗ càng lâu thì lực xách thực hiện công lên cặp càng lớn.','Không có dịch chuyển thì không có công.'],
  ['Khi vật trượt trên mặt phẳng ngang, trọng lực không thực hiện công.','Khi vật trượt trên mặt phẳng ngang, trọng lực thực hiện công âm.','Trọng lực vuông góc với hướng dịch chuyển.'],
  ['Khi góc giữa lực và hướng dịch chuyển là góc nhọn, lực thực hiện công dương.','Khi góc giữa lực và hướng dịch chuyển là góc nhọn, lực thực hiện công âm.','cosα > 0 khi α &lt; 90°.']]);
HD(23,{
  ct:['NB',`Lực không đổi F tác dụng lên vật làm vật dịch chuyển đoạn s theo hướng hợp với hướng của lực góc α. Công của lực là`,`${A_} = ${LF}${s_}cos${ALF}.`,[`${A_} = ${LF}${s_}sin${ALF}.`,`${A_} = ${fr(LF+'cosα',s_)}.`,`${A_} = ${LF}${s_}tan${ALF}.`],'Công bằng tích của lực, độ dịch chuyển và côsin góc giữa chúng.'],
  hgoc:['TH','Với cùng độ lớn của lực và độ dịch chuyển, công của lực lớn nhất khi góc giữa lực và hướng dịch chuyển bằng','0°.',['45°.','90°.','180°.'],'cos0° = 1 là giá trị lớn nhất.'],
  ch1:['TH','Khi quạt điện hoạt động, phần lớn năng lượng điện chuyển hoá thành','động năng của cánh quạt và không khí.',['năng lượng hoá học.','năng lượng ánh sáng.','thế năng đàn hồi.'],'Ngoài ra có một phần chuyển thành nhiệt năng hao phí.'],
  ch2:['TH','Trong quá trình pin Mặt Trời hoạt động, dạng năng lượng được chuyển hoá là','năng lượng ánh sáng thành năng lượng điện.',['năng lượng điện thành năng lượng ánh sáng.','năng lượng hoá học thành năng lượng điện.','động năng thành năng lượng điện.'],'Pin Mặt Trời nhận ánh sáng và tạo ra dòng điện.']
});
const GC23=[[0,1],[60,.5],[90,0],[120,-.5],[180,-1]];
BT(23,{
  A:['NB',r=>{const [F,s]=r.pick(tich([10,20,40,50,100,150,200],[2,3,4,5,8,10]));return{d:`Một người đẩy xe hàng bằng lực không đổi ${F} N theo phương ngang làm xe dịch chuyển ${s} m theo hướng của lực.`,h:'công của lực đẩy',a:F*s,u:'J',w:[F/s,F*s/2,F+s],s:`A = Fs = ${F}·${s} = ${so(F*s)} J.`}}],
  goc:['TH',r=>{const [F,s]=r.pick(tich([20,40,50,100,150,200],[4,5,6,10,12,20]).filter(([F,s])=>tk(F*s/2)));return{d:`Kéo một chiếc thùng trên sàn nằm ngang bằng dây hợp với phương ngang góc 60°, lực kéo là ${F} N, thùng đi được ${s} m.`,h:'công của lực kéo',a:F*s/2,u:'J',w:[F*s,.866*F*s,F*s/4],s:`A = Fscos60° = ${F}·${s}·0,5 = ${so(F*s/2)} J.`}}],
  P:['TH',r=>{const [m,h]=r.pick(tich([2,5,10,20,50],[1.5,2,3,4,5]));return{d:`Nâng một vật khối lượng ${m} kg lên đều theo phương thẳng đứng đến độ cao ${so(h)} m. ${GT}`,h:'công của lực nâng',a:10*m*h,u:'J',w:[m*h,10*m,5*m*h],s:`F = mg = ${10*m} N; A = Fh = ${10*m}·${so(h)} = ${so(10*m*h)} J.`}}],
  s:['TH',r=>{const [F,s]=r.pick(tich([20,25,40,50,80,200],[3,4,6,8,12,15]));return{d:`Một lực ${F} N kéo vật đi theo hướng của lực và thực hiện công ${so(F*s)} J.`,h:'quãng đường vật dịch chuyển',a:s,u:'m',w:[F*s/10,2*s,s/2],s:`s = A/F = ${so(F*s)}/${F} = ${s} m.`}}],
  ms:['VD',r=>{const [m,k,s]=r.pick(tich([5,10,20,50],[.1,.2,.25,.3],[2,4,5,10]).filter(([m,k,s])=>tk(10*m*k*s)));return{d:`Một vật khối lượng ${m} kg trượt trên mặt sàn nằm ngang được ${s} m. Hệ số ma sát trượt là ${so(k)}. ${GT}`,h:'độ lớn công của lực ma sát',a:10*m*k*s,u:'J',w:[m*k*s,10*m*s,10*m*k],s:`F<sub>ms</sub> = ${so(k)}·${m}·10 = ${so(10*m*k)} N; |A| = ${so(10*m*k)}·${s} = ${so(10*m*k*s)} J.`}}],
  a:['VD',r=>{const [m,a,t]=r.pick(tich([1,2,4,5],[1,2,3],[2,4,6]).filter(([m,a,t])=>tk(m*a*a*t*t/2)));return{d:`Một vật khối lượng ${m} kg đang đứng yên trên mặt phẳng ngang nhẵn thì chịu lực kéo không đổi ${m*a} N theo phương ngang.`,h:`công của lực kéo trong ${t} s đầu`,a:m*a*a*t*t/2,u:'J',w:[m*a*t,m*a*a*t*t,m*a*a*t],s:`a = ${so(a)} m/s²; s = at²/2 = ${so(a*t*t/2)} m; A = ${m*a}·${so(a*t*t/2)} = ${so(m*a*a*t*t/2)} J.`}}],
  ng:['VDC',r=>{const [m,L,k]=r.pick(tich([2,4,10,20],[2,3,5],[.1,.2,.3]));const F=10*m*(.5+k*Math.sqrt(3)/2);return{d:`Kéo đều một vật khối lượng ${m} kg lên hết mặt phẳng nghiêng dài ${L} m, góc nghiêng 30° bằng lực song song với mặt phẳng nghiêng. Hệ số ma sát trượt là ${so(k)}.${hinhNghieng(30,'30°',{l:L+' m'})}${GT}`,h:'công của lực kéo',a:F*L,tr:0,u:'J',w:[5*m*L,10*m*L,10*m*L*k*.866],s:`F = mgsin30° + μmgcos30° ≈ ${so(lam(F,1))} N; A = FL ≈ ${so(lam(F*L,0))} J.`}}]
});
NX(23,{
  da:['TH',r=>{const [g,c]=r.pick(GC23),t=c>0?'dương':c<0?'âm':'bằng 0';return{q:`Lực tác dụng lên vật hợp với hướng dịch chuyển của vật góc ${g}°. Công của lực này có giá trị`,a:`${t}.`,w:['dương','âm','bằng 0'].filter(x=>x!==t).map(x=>x+'.').concat(['chưa đủ dữ kiện để kết luận về dấu.']),s:`cos${g}° = ${so(c)} nên công ${t}.`}}]
});
DB(23,{
  d1:['TH',r=>{const [m,F,f,s]=r.pick([[10,40,20,5],[20,60,40,4],[8,30,16,10],[50,150,100,6],[5,20,10,8]]);return{d:`Một thùng hàng khối lượng ${m} kg được kéo trên sàn nằm ngang bằng lực ${F} N theo phương ngang, đi được ${s} m. Lực ma sát trượt là ${f} N.`,i:[
    [`Công của lực kéo là ${F*s} J.`,`Công của lực kéo là ${so(F/s)} J.`,`A = ${F}·${s} = ${F*s} J.`],
    [`Công của lực ma sát là −${f*s} J.`,`Công của lực ma sát là ${f*s} J.`,'Lực ma sát ngược hướng dịch chuyển nên công âm.'],
    ['Công của trọng lực bằng 0.',`Công của trọng lực là ${so(10*m*s)} J.`,'Trọng lực vuông góc với hướng dịch chuyển.'],
    [`Tổng công của các lực tác dụng lên thùng là ${so((F-f)*s)} J.`,`Tổng công của các lực tác dụng lên thùng là ${so((F+f)*s)} J.`,`${F*s} − ${f*s} = ${(F-f)*s} J.`]]}}],
  d2:['VD',r=>{const [m,h]=r.pick([[20,3],[15,4],[25,2],[30,5],[50,4]]);return{d:`Một người dùng dây kéo đều một thùng vữa khối lượng ${m} kg lên cao ${h} m theo phương thẳng đứng. Lấy ${G_} = 10 m/s², bỏ qua lực cản.`,i:[
    [`Lực kéo của người có độ lớn ${10*m} N.`,`Lực kéo của người có độ lớn ${m} N.`,`Kéo đều: F = mg = ${10*m} N.`],
    [`Công của lực kéo là ${so(10*m*h)} J.`,`Công của lực kéo là ${so(m*h)} J.`,`A = ${10*m}·${h} = ${so(10*m*h)} J.`],
    ['Công của trọng lực có giá trị âm.','Công của trọng lực có giá trị dương.','Trọng lực hướng xuống, vật đi lên.'],
    ['Nếu kéo chậm hơn (vẫn đều) thì công của lực kéo không đổi.','Nếu kéo chậm hơn (vẫn đều) thì công của lực kéo giảm.','Công không phụ thuộc thời gian thực hiện.']]}}]
});
TA(23,{
  t1:['TH',r=>{const [F,s]=r.pick([[40,10],[60,5],[100,8],[80,20],[50,12]]);return{d:`Một người kéo vali trên sàn nằm ngang bằng lực ${F} N theo phương hợp với phương ngang góc 60°, vali đi được ${s} m.`,p:[
    ['Viết công thức tính công và tính công của lực kéo.',[['A = Fscosα',.25],[`A = ${F}·${s}·cos60° = ${F*s/2} J`,.25]]],
    ['Trọng lực và lực đỡ của sàn có thực hiện công không? Vì sao?',[['Không thực hiện công',.25],['Vì hai lực này vuông góc với hướng dịch chuyển (cos90° = 0)',.25]]]]}}],
  t2:['VD',r=>{const [m,F,k,s]=r.pick([[10,30,.2,5],[20,70,.25,4],[5,20,.2,10],[40,150,.3,6]]),f=10*m*k;return{d:`Kéo một vật khối lượng ${m} kg trượt trên sàn nằm ngang bằng lực ${F} N theo phương ngang được ${s} m. Hệ số ma sát trượt là ${so(k)}, lấy ${G_} = 10 m/s².`,p:[
    ['Tính công của lực kéo và công của lực ma sát.',[[`A<sub>k</sub> = ${F}·${s} = ${F*s} J`,.25],[`A<sub>ms</sub> = −${so(k)}·${m}·10·${s} = −${so(f*s)} J`,.25]]],
    ['Tính phần công làm tăng động năng của vật. Phần công còn lại chuyển hoá thành dạng năng lượng nào?',[[`${F*s} − ${so(f*s)} = ${so(F*s-f*s)} J`,.25],['Chuyển hoá thành nhiệt năng làm nóng vật và sàn',.25]]]]}}]
});

/* ---------------- Bài 24. Công suất ---------------- */
LT(24,'cs','NB','công suất',[
  ['Công suất đặc trưng cho tốc độ sinh công.','Công suất đặc trưng cho độ lớn của lực.','Công suất cho biết công thực hiện nhanh hay chậm.'],
  ['Công suất đo bằng công sinh ra trong một đơn vị thời gian.','Công suất đo bằng công sinh ra trên một đơn vị quãng đường.','P = A/t.'],
  ['Đơn vị của công suất trong hệ SI là oát (W).','Đơn vị của công suất trong hệ SI là jun (J).','1 W = 1 J/s.'],
  ['Kilôoát giờ (kW·h) là đơn vị của công (năng lượng).','Kilôoát giờ (kW·h) là đơn vị của công suất.','1 kW·h = 1 kW · 1 h = 3,6·10⁶ J.'],
  ['Hai máy thực hiện cùng một công, máy nào làm nhanh hơn thì có công suất lớn hơn.','Hai máy thực hiện cùng một công thì luôn có công suất bằng nhau.','P = A/t, t nhỏ hơn thì P lớn hơn.'],
  ['Mã lực (HP, CV) là một đơn vị của công suất.','Mã lực (HP, CV) là một đơn vị của lực.','1 HP ≈ 746 W, 1 CV ≈ 736 W.']]);
LT(24,'fv','TH','liên hệ giữa công suất, lực và tốc độ',[
  ['Khi lực cùng hướng với vận tốc không đổi, công suất bằng tích của lực và tốc độ.','Khi lực cùng hướng với vận tốc không đổi, công suất bằng thương của lực và tốc độ.','P = A/t = Fs/t = Fv.'],
  ['Khi công suất động cơ không đổi, tốc độ càng nhỏ thì lực kéo càng lớn.','Khi công suất động cơ không đổi, tốc độ càng nhỏ thì lực kéo càng nhỏ.','F = P/v.'],
  ['Xe lên dốc thường về số thấp để tăng lực kéo.','Xe lên dốc thường về số thấp để tăng tốc độ tối đa.','Giảm tốc độ để lực kéo lớn hơn khi công suất động cơ gần như không đổi.'],
  ['Với lực kéo không đổi, tốc độ tăng gấp đôi thì công suất của lực kéo tăng gấp đôi.','Với lực kéo không đổi, tốc độ tăng gấp đôi thì công suất của lực kéo không đổi.','P = Fv tỉ lệ thuận với v.'],
  ['Hộp số của xe máy dùng để điều chỉnh lực kéo và tốc độ phù hợp với đường đi.','Hộp số của xe máy dùng để tăng khối lượng của xe.','Đổi tỉ số truyền làm thay đổi lực kéo và tốc độ.'],
  ['Máy bơm công suất lớn hơn đưa cùng lượng nước lên cùng độ cao trong thời gian ngắn hơn.','Máy bơm công suất lớn hơn thực hiện công lớn hơn khi đưa cùng lượng nước lên cùng độ cao.','Công có ích như nhau, thời gian khác nhau.']]);
HD(24,{
  ct:['NB','Công thức tính công suất trung bình là',`${P_} = ${fr(A_,t_)}.`,[`${P_} = ${A_}${t_}.`,`${P_} = ${fr(t_,A_)}.`,`${P_} = ${A_}${t_}${sup(2)}.`],'Công suất là công thực hiện trong một đơn vị thời gian.'],
  dv:['TH','Đơn vị nào sau đây <b>không</b> phải là đơn vị của công suất?','J·s.',['W.','kW.','J/s.','HP.','N·m/s.'],'1 W = 1 J/s = 1 N·m/s; J·s không phải đơn vị công suất.'],
  yn:['TH','Trên nhãn của một máy bơm có ghi 750 W. Con số này cho biết','trong mỗi giây hoạt động bình thường, máy tiêu thụ năng lượng 750 J.',['trong mỗi giờ hoạt động bình thường, máy tiêu thụ năng lượng 750 J.','máy tạo ra lực đẩy 750 N.','máy bơm được 750 lít nước mỗi giây.'],'1 W = 1 J/s.']
});
BT(24,{
  P:['NB',r=>{const [A,t]=r.pick(tich([600,900,1200,1800,2400,3000,6000],[5,10,15,20,30,40,60]).filter(([A,t])=>tk(A/t)));return{d:`Một máy thực hiện công ${so(A)} J trong ${t} s.`,h:'công suất của máy',a:A/t,u:'W',w:[A*t,2*A/t,A/t/2],s:`P = A/t = ${so(A)}/${t} = ${so(A/t)} W.`}}],
  nang:['TH',r=>{const [m,h,t]=r.pick(tich([10,20,40,50,100,200],[2,3,4,5,6,8],[4,5,8,10,20]).filter(([m,h,t])=>tk(10*m*h/t)));return{d:`Một người dùng ròng rọc kéo đều vật khối lượng ${m} kg lên cao ${h} m trong ${t} s. ${GT}`,h:'công suất của lực kéo',a:10*m*h/t,u:'W',w:[10*m*h,m*h/t,10*m*t/h],s:`P = mgh/t = ${m}·10·${h}/${t} = ${so(10*m*h/t)} W.`}}],
  Fv:['TH',r=>{const [F,v]=r.pick(tich([500,800,1000,1200,2000,2500],[36,54,72,90]).filter(([F,v])=>tk(F*v/3600)));return{d:`Ô tô chạy đều với tốc độ ${v} ${KMH}, lực kéo của động cơ là ${so(F)} N.`,h:'công suất của lực kéo',a:F*v/3600,u:'kW',w:[F*v/1000,F*v/7200,F/v],s:`v = ${so(v/3.6)} m/s; P = Fv = ${so(F)}·${so(v/3.6)} = ${so(F*v/3.6)} W = ${so(F*v/3600)} kW.`}}],
  t:['TH',r=>{const [P1,m,h]=r.pick(tich([200,400,500,800,1000],[20,50,100,200],[4,5,8,10]).filter(([P1,m,h])=>tk(10*m*h/P1)&&10*m*h/P1>=2));return{d:`Một động cơ có công suất ${so(P1)} W kéo đều một vật khối lượng ${m} kg lên cao ${h} m theo phương thẳng đứng. ${GT} Bỏ qua hao phí.`,h:'thời gian kéo vật lên',a:10*m*h/P1,u:'s',w:[m*h/P1,20*m*h/P1,P1/m],s:`t = mgh/P = ${m}·10·${h}/${so(P1)} = ${so(10*m*h/P1)} s.`}}],
  bom:['VD',r=>{const [V,h,p]=r.pick([[6,10,10],[3,12,5],[9,10,15],[4.5,12,10],[12,5,8],[6,8,20]]);return{d:`Một máy bơm đưa ${so(V)} m³ nước lên bể ở độ cao ${h} m trong ${p} phút. Khối lượng riêng của nước là ${so(1000)} kg/m³, lấy ${G_} = 10 ${MS2}. Bỏ qua hao phí.`,h:'công suất của máy bơm',a:1e4*V*h/60/p,u:'W',tr:tk(1e4*V*h/60/p)?null:0,w:[1e4*V*h/p/600,1e3*V*h/60/p,1e4*V*h/30/p],s:`m = ${so(1000*V)} kg; P = mgh/t = ${so(1000*V)}·10·${h}/${so(60*p)} = ${so(+(1e4*V*h/60/p).toFixed(1))} W.`}}],
  len:['VD',r=>{const [m,F,v]=r.pick([[1000,500,10],[1200,400,15],[1500,500,10],[2000,1000,10],[800,400,20]]);const P1=(F+.05*m*10)*v/1000;return{d:`Ô tô khối lượng ${so(m)} kg lên dốc với tốc độ không đổi ${v} ${MS}. Lực cản tổng cộng là ${so(F)} N, thành phần trọng lực dọc theo mặt dốc bằng 0,05 lần trọng lượng xe. ${GT}`,h:'công suất của lực kéo',a:P1,u:'kW',w:[F*v/1000,.5*m*v/1000,10*P1],s:`F<sub>k</sub> = ${so(F)} + 0,05·${so(m*10)} = ${so(F+.5*m)} N; P = ${so(F+.5*m)}·${v} = ${so(P1*1000)} W = ${so(P1)} kW.`}}],
  vmax:['VDC',r=>{const [n,Pw,F]=r.pick([['ô tô',80,2000],['ô tô',90,3000],['ô tô',75,2500],['máy kéo',60,4000],['máy kéo',54,6000],['tàu thuỷ nhỏ',100,20000]]),v=Pw*1000/F;return{d:`Động cơ của một chiếc ${n} có công suất tối đa ${Pw} kW. Khi chuyển động với tốc độ lớn nhất theo phương ngang, tổng lực cản tác dụng lên ${n} là ${so(F)} N.`,h:`tốc độ lớn nhất của ${n}`,a:v,u:MS,w:[v/2,2*v,3.6*v],s:`Khi tốc độ lớn nhất và không đổi, lực kéo bằng lực cản: v = P/F = ${so(Pw*1000)}/${so(F)} = ${so(v)} m/s.`}}]
});
NX(24,{
  ss:['TH',r=>{const [a,b,c,d]=r.pick([[600,10,900,20],[800,20,900,30],[1200,30,1000,20],[500,10,800,20],[600,20,900,25]]),x=a/b,y=c/d;return{q:`Máy 1 thực hiện công ${so(a)} J trong ${b} s, máy 2 thực hiện công ${so(c)} J trong ${d} s. So sánh nào sau đây đúng?`,a:x>y?'Máy 1 có công suất lớn hơn.':'Máy 2 có công suất lớn hơn.',w:[x>y?'Máy 2 có công suất lớn hơn.':'Máy 1 có công suất lớn hơn.','Hai máy có công suất bằng nhau.','Không đủ dữ kiện để so sánh.'],s:`P₁ = ${so(x)} W, P₂ = ${so(y)} W.`}}],
  kwh:['TH',r=>{const [P1,h]=r.pick([[2,3],[1.5,2],[.5,4],[1,5],[.1,10]]);return{q:`Một thiết bị có công suất ${so(P1)} kW hoạt động liên tục trong ${h} giờ. Năng lượng thiết bị tiêu thụ là`,a:`${so(P1*h)} kW·h.`,w:[`${so(P1*h*3600)} kW·h.`,`${so(+(P1/h).toPrecision(2))} kW·h.`,`${so(P1*h*1000)} kW·h.`],s:`A = Pt = ${so(P1)}·${h} = ${so(P1*h)} kW·h.`}}]
});
DB(24,{
  d1:['TH',r=>{const [m,h,t]=r.pick([[50,6,10],[60,5,20],[40,3,8],[45,4,12],[55,6,15]]);return{d:`Một học sinh khối lượng ${m} kg chạy đều lên cầu thang có độ cao tổng cộng ${h} m trong ${t} s. Lấy ${G_} = 10 m/s².`,i:[
    [`Công tối thiểu để nâng cơ thể lên độ cao đó là ${so(10*m*h)} J.`,`Công tối thiểu để nâng cơ thể lên độ cao đó là ${so(m*h)} J.`,`A = mgh = ${m}·10·${h} = ${so(10*m*h)} J.`],
    [`Công suất trung bình tương ứng là ${so(10*m*h/t)} W.`,`Công suất trung bình tương ứng là ${so(10*m*h*t)} W.`,`P = ${so(10*m*h)}/${t} = ${so(10*m*h/t)} W.`],
    ['Nếu đi bộ chậm lên cùng cầu thang thì công tối thiểu không đổi.','Nếu đi bộ chậm lên cùng cầu thang thì công tối thiểu nhỏ hơn.','mgh không phụ thuộc thời gian.'],
    ['Nếu đi bộ chậm lên cùng cầu thang thì công suất nhỏ hơn.','Nếu đi bộ chậm lên cùng cầu thang thì công suất không đổi.','Cùng công, thời gian dài hơn thì công suất nhỏ hơn.']]}}],
  d2:['VD',r=>{const [Pw,v]=r.pick([[30,20],[45,15],[60,30],[40,20],[50,25]]);return{d:`Một ô tô chạy đều trên đường nằm ngang với tốc độ ${v} m/s, công suất của lực kéo là ${Pw} kW.`,i:[
    [`Lực kéo có độ lớn ${so(Pw*1000/v)} N.`,`Lực kéo có độ lớn ${so(Pw*v)} N.`,`F = P/v = ${so(Pw*1000)}/${v} = ${so(Pw*1000/v)} N.`],
    ['Lực kéo cân bằng với tổng các lực cản.','Lực kéo lớn hơn tổng các lực cản.','Xe chạy đều nên hợp lực bằng 0.'],
    [`Trong 1 phút, lực kéo thực hiện công ${so(Pw*60)} kJ.`,`Trong 1 phút, lực kéo thực hiện công ${so(Pw)} kJ.`,`A = Pt = ${Pw}·60 = ${so(Pw*60)} kJ.`],
    ['Nếu công suất không đổi mà lực cản tăng thì tốc độ đều của xe giảm.','Nếu công suất không đổi mà lực cản tăng thì tốc độ đều của xe tăng.','v = P/F.']]}}]
});
TA(24,{
  t1:['TH',r=>{const [m,h,t]=r.pick([[200,6,10],[500,8,20],[100,9,15],[300,10,25],[400,5,16]]);return{d:`Một cần cẩu nâng đều kiện hàng khối lượng ${m} kg lên cao ${h} m trong ${t} s. Lấy ${G_} = 10 m/s².`,p:[
    ['Tính công của lực nâng.',[[`F = mg = ${so(10*m)} N`,.25],[`A = Fh = ${so(10*m)}·${h} = ${so(10*m*h)} J`,.25]]],
    ['Tính công suất của lực nâng. Muốn nâng nhanh gấp đôi thì công suất phải thay đổi thế nào?',[[`P = A/t = ${so(10*m*h)}/${t} = ${so(10*m*h/t)} W`,.25],['Công không đổi, thời gian giảm một nửa nên công suất tăng gấp đôi',.25]]]]}}],
  t2:['VD',r=>{const [Pw,v,u]=r.pick([[40,20,10],[60,20,8],[45,15,10],[50,20,5]]);return{d:`Động cơ của một ô tô có công suất không đổi ${Pw} kW.`,p:[
    [`Tính lực kéo khi xe chạy đều với tốc độ ${v} m/s và khi xe lên dốc với tốc độ ${u} m/s.`,[[`F₁ = P/v₁ = ${so(Pw*1000)}/${v} = ${so(Pw*1000/v)} N`,.25],[`F₂ = P/v₂ = ${so(Pw*1000)}/${u} = ${so(Pw*1000/u)} N`,.25]]],
    ['Vì sao khi lên dốc người lái thường về số thấp?',[['Khi lên dốc cần lực kéo lớn hơn để thắng thêm thành phần trọng lực dọc theo dốc',.25],['Công suất không đổi, F = P/v nên giảm tốc độ thì lực kéo tăng',.25]]]]}}]
});

/* ---------------- Bài 25. Động năng, thế năng ---------------- */
LT(25,'dn','NB','động năng',[
  ['Động năng là dạng năng lượng vật có được do chuyển động.','Động năng là dạng năng lượng vật có được do ở độ cao nhất định.','Năng lượng do vị trí trong trường trọng lực là thế năng.'],
  ['Động năng là đại lượng vô hướng, không âm.','Động năng là đại lượng vectơ, cùng hướng với vận tốc.','Wđ = mv²/2 ≥ 0.'],
  ['Khối lượng không đổi, tốc độ tăng gấp đôi thì động năng tăng gấp bốn.','Khối lượng không đổi, tốc độ tăng gấp đôi thì động năng tăng gấp đôi.','Động năng tỉ lệ với v².'],
  ['Động năng có tính tương đối, phụ thuộc vào vật được chọn làm mốc.','Động năng có giá trị như nhau với mọi vật làm mốc.','Vận tốc có tính tương đối nên động năng cũng vậy.'],
  ['Độ biến thiên động năng của vật bằng công của hợp lực tác dụng lên vật.','Độ biến thiên động năng của vật bằng hợp lực tác dụng lên vật.','A = Wđ₂ − Wđ₁.'],
  ['Hai vật cùng tốc độ, vật có khối lượng lớn hơn có động năng lớn hơn.','Hai vật cùng tốc độ thì luôn có động năng bằng nhau.','Động năng tỉ lệ thuận với khối lượng.']]);
LT(25,'theng','TH','thế năng trong trường trọng lực',[
  ['Thế năng của vật phụ thuộc vào việc chọn mốc thế năng.','Thế năng của vật không phụ thuộc vào việc chọn mốc thế năng.','Wt = mgh, h tính từ mốc.'],
  ['Độ chênh lệch thế năng giữa hai vị trí không phụ thuộc vào việc chọn mốc thế năng.','Độ chênh lệch thế năng giữa hai vị trí phụ thuộc vào việc chọn mốc thế năng.','Hiệu độ cao không đổi khi đổi mốc.'],
  ['Thế năng của vật có thể có giá trị âm.','Thế năng của vật luôn dương.','Vật ở thấp hơn mốc có thế năng âm.'],
  ['Công của lực nâng đều vật lên độ cao h bằng thế năng của vật ở độ cao đó (mốc tại mặt đất).','Công của lực nâng đều vật lên độ cao h bằng một nửa thế năng của vật ở độ cao đó (mốc tại mặt đất).','A = mgh = Wt.'],
  ['Khi vật rơi, thế năng của vật giảm và trọng lực thực hiện công dương.','Khi vật rơi, thế năng của vật giảm và trọng lực thực hiện công âm.','Công của trọng lực bằng độ giảm thế năng.'],
  ['Công của trọng lực chỉ phụ thuộc vào vị trí đầu và cuối, không phụ thuộc hình dạng đường đi.','Công của trọng lực càng lớn khi đường đi càng dài.','A = mg(h₁ − h₂).']]);
HD(25,{
  ct:['NB','Động năng của vật khối lượng m chuyển động với tốc độ v là',`${Wd} = ${fr(1,2)}${M_}${V_}${sup(2)}.`,[`${Wd} = ${M_}${V_}${sup(2)}.`,`${Wd} = ${fr(1,2)}${M_}${V_}.`,`${Wd} = 2${M_}${V_}${sup(2)}.`],'Động năng tỉ lệ với khối lượng và bình phương tốc độ.'],
  ctt:['NB','Thế năng của vật khối lượng m ở độ cao h so với mốc thế năng là',`${Wt} = ${M_}${G_}${h_}.`,[`${Wt} = ${fr(1,2)}${M_}${G_}${h_}.`,`${Wt} = ${M_}${h_}.`,`${Wt} = ${fr(M_+G_,h_)}.`],'Thế năng trong trường trọng lực bằng tích của trọng lượng và độ cao.'],
  ud:['TH','Búa máy đóng cọc hoạt động dựa vào việc chuyển hoá','thế năng của búa ở trên cao thành động năng khi rơi xuống.',['động năng của cọc thành thế năng của búa.','nhiệt năng của búa thành thế năng.','năng lượng ánh sáng thành động năng của búa.'],'Búa rơi từ độ cao h, thế năng chuyển thành động năng rồi truyền cho cọc.']
});
const DN25=tich([.2,.4,.5,1,2,4,5,8],[2,3,4,5,6,10,12,20]).map(([m,v])=>[m,v,m*v*v/2]).filter(x=>tk(x[2]));
BT(25,{
  d:['NB',r=>{const [m,v,W]=r.pick(DN25);return{d:`Một vật khối lượng ${so(m)} kg chuyển động với tốc độ ${v} ${MS}.`,h:'động năng của vật',a:W,u:'J',w:[2*W,m*v/2,m*v===W?4*W:m*v],s:`Wđ = mv²/2 = ${so(m)}·${v}²/2 = ${so(W)} J.`}}],
  xe:['TH',r=>{const [m,v]=r.pick(tich([800,1000,1200,1500,1600,2000],[36,54,72]).filter(([m,v])=>tk(m*(v/3.6)**2/2000)));const W=m*(v/3.6)**2/2000;return{d:`Một ô tô khối lượng ${so(m)} kg chạy với tốc độ ${v} ${KMH}.`,h:'động năng của ô tô',a:W,u:'kJ',w:[2*W,W*12.96,m*v/7200],s:`v = ${so(v/3.6)} m/s; Wđ = ${so(m)}·${so(v/3.6)}²/2 = ${so(W*1000)} J = ${so(W)} kJ.`}}],
  t:['NB',r=>{const [m,h]=r.pick(tich([.5,1,2,3,5,10,20],[2,3,4,5,8,12]));return{d:`Một vật khối lượng ${so(m)} kg ở độ cao ${h} m so với mặt đất. Chọn mốc thế năng tại mặt đất, lấy ${G_} = 10 ${MS2}.`,h:'thế năng của vật',a:10*m*h,u:'J',w:[m*h,5*m*h,10*m*h*2],s:`Wt = mgh = ${so(m)}·10·${h} = ${so(10*m*h)} J.`}}],
  v:['TH',r=>{const [m,v,W]=r.pick(DN25);return{d:`Một vật khối lượng ${so(m)} kg có động năng ${so(W)} J.`,h:'tốc độ của vật',a:v,u:MS,w:[v*v,v/2,2*v],s:`v = √(2Wđ/m) = √(2·${so(W)}/${so(m)}) = ${v} m/s.`}}],
  A:['VD',r=>{const [m,a,b]=r.pick(tich([1,2,4,5,.5],[2,3,4,5],[6,8,10,7]).filter(([m,a,b])=>tk(m*(b*b-a*a)/2)));return{d:`Một vật khối lượng ${so(m)} kg đang chuyển động với tốc độ ${a} ${MS} thì chịu tác dụng của lực làm tốc độ tăng lên ${b} ${MS}.`,h:'công của hợp lực tác dụng lên vật',a:m*(b*b-a*a)/2,u:'J',w:[m*(b-a)**2/2,m*(b*b-a*a),m*b*b/2],s:`A = m(v₂² − v₁²)/2 = ${so(m)}·(${b}² − ${a}²)/2 = ${so(m*(b*b-a*a)/2)} J.`}}],
  ham:['VD',r=>{const [m,v,s]=r.pick(tich([1000,1200,1500,2000],[10,15,20],[10,20,25,40,50]).filter(([m,v,s])=>tk(m*v*v/2000/s)&&v*v/2/s<=8));return{d:`Ô tô khối lượng ${so(m)} kg đang chạy với tốc độ ${v} ${MS} thì hãm phanh, đi thêm ${s} m thì dừng lại.`,h:'độ lớn lực hãm trung bình',a:m*v*v/2000/s,u:'kN',w:[m*v*v/1000/s,m*v/1000/s,m*v*v/4000/s],s:`Fs = mv²/2 nên F = ${so(m)}·${v}²/(2·${s}) = ${so(m*v*v/2/s)} N = ${so(m*v*v/2000/s)} kN.`}}],
  go:['VDC',r=>{const [m,v,d]=r.pick([[10,400,20],[20,300,10],[10,300,15],[8,500,25],[5,600,30],[20,200,8]]);const F=m*v*v/(2e4*d);return{d:`Viên đạn khối lượng ${m} g bay với tốc độ ${v} ${MS} xuyên vào tấm gỗ dày và dừng lại sau khi đi được ${d} cm.`,h:'độ lớn lực cản trung bình của gỗ',a:F,u:'kN',tr:tk(F)?null:1,w:[2*F,F/2,F*10],s:`F = mv²/(2d) = ${so(m/1000)}·${v}²/(2·${so(d/100)}) = ${so(+(F*1000).toFixed(0))} N${tk(F)?' = ':' ≈ '}${so(tk(F)?F:lam(F,1))} kN.`}}]
});
NX(25,{
  ld:['TH',r=>{const [k,n]=r.pick([[2,3],[2,2],[8,2],[4,2]]);return{q:`Một vật có khối lượng tăng ${k} lần và tốc độ giảm ${n} lần thì động năng của vật`,a:k===n*n?'không đổi.':k>n*n?`tăng ${so(k/n/n)} lần.`:`giảm ${so(+(n*n/k).toFixed(2))} lần.`,w:k===n*n?['tăng 2 lần.','giảm 2 lần.','tăng 4 lần.']:[`tăng ${k*n} lần.`,'không đổi.',`giảm ${n*n*k} lần.`],s:`Wđ tỉ lệ với mv²: thay đổi ${k}/${n}² lần.`}}],
  moc:['TH',r=>{const [m,h,g]=r.pick([[2,5,3],[1,10,6],[5,4,3],[3,8,5]]);return{q:`Vật khối lượng ${m} kg ở đáy một cái giếng sâu ${h} m. Chọn mốc thế năng tại miệng giếng, lấy ${G_} = 10 m/s². Thế năng của vật là`,a:`−${10*m*h} J.`,w:[`${10*m*h} J.`,'0 J.',`−${m*h} J.`],s:`Vật ở dưới mốc: h = −${h} m, Wt = −${10*m*h} J.`}}]
});
DB(25,{
  d1:['TH',r=>{const [m,h]=r.pick([[2,5],[1,8],[.5,6],[4,3],[3,10]]);return{d:`Một vật khối lượng ${so(m)} kg được nâng từ mặt đất lên độ cao ${h} m. Lấy ${G_} = 10 m/s².`,i:[
    [`Nếu chọn mốc tại mặt đất thì thế năng của vật ở độ cao đó là ${so(10*m*h)} J.`,`Nếu chọn mốc tại mặt đất thì thế năng của vật ở độ cao đó là ${so(m*h)} J.`,`Wt = ${so(m)}·10·${h} = ${so(10*m*h)} J.`],
    ['Nếu chọn mốc tại độ cao đó thì thế năng của vật ở mặt đất có giá trị âm.','Nếu chọn mốc tại độ cao đó thì thế năng của vật ở mặt đất có giá trị dương.','Mặt đất thấp hơn mốc.'],
    [`Độ tăng thế năng của vật là ${so(10*m*h)} J với mọi cách chọn mốc.`,'Độ tăng thế năng của vật phụ thuộc vào cách chọn mốc.','Hiệu thế năng chỉ phụ thuộc hiệu độ cao.'],
    [`Trong quá trình nâng, công của trọng lực là −${so(10*m*h)} J.`,`Trong quá trình nâng, công của trọng lực là ${so(10*m*h)} J.`,'Vật đi lên nên trọng lực thực hiện công âm.']]}}],
  d2:['VD',r=>{const [m,v,s]=r.pick([[1000,20,40],[1200,15,25],[1500,20,50],[2000,10,20],[1000,10,10]]),W=m*v*v/2;return{d:`Ô tô khối lượng ${so(m)} kg đang chạy với tốc độ ${v} m/s thì hãm phanh và dừng lại sau khi đi thêm ${s} m.`,i:[
    [`Động năng ban đầu của ô tô là ${so(W/1000)} kJ.`,`Động năng ban đầu của ô tô là ${so(W/500)} kJ.`,`${so(m)}·${v}²/2 = ${so(W)} J.`],
    [`Công của lực hãm là −${so(W/1000)} kJ.`,`Công của lực hãm là ${so(W/1000)} kJ.`,'Công của lực hãm bằng độ biến thiên động năng: 0 − Wđ.'],
    [`Lực hãm trung bình có độ lớn ${so(W/s)} N.`,`Lực hãm trung bình có độ lớn ${so(2*W/s)} N.`,`F = ${so(W)}/${s} = ${so(W/s)} N.`],
    [`Nếu tốc độ ban đầu gấp đôi, lực hãm như cũ thì quãng đường phanh là ${4*s} m.`,`Nếu tốc độ ban đầu gấp đôi, lực hãm như cũ thì quãng đường phanh là ${2*s} m.`,'Quãng đường phanh tỉ lệ với bình phương tốc độ.']]}}]
});
TA(25,{
  t1:['TH',r=>{const [m,v,h]=r.pick([[2,5,4],[1,8,5],[.5,10,6],[4,3,2],[3,4,10]]);return{d:`Một vật khối lượng ${so(m)} kg đang bay ở độ cao ${h} m so với mặt đất với tốc độ ${v} m/s. Chọn mốc thế năng tại mặt đất, lấy ${G_} = 10 m/s².`,p:[
    ['Tính động năng của vật.',[['Wđ = mv²/2',.25],[`Wđ = ${so(m)}·${v}²/2 = ${so(m*v*v/2)} J`,.25]]],
    ['Tính thế năng của vật.',[['Wt = mgh',.25],[`Wt = ${so(m)}·10·${h} = ${so(10*m*h)} J`,.25]]]]}}],
  t2:['VD',r=>{const [m,v,s]=r.pick([[1000,20,40],[1200,15,25],[1500,20,50],[2000,10,20]]);return{d:`Một ô tô khối lượng ${so(m)} kg đang chạy với tốc độ ${v} m/s thì hãm phanh, đi được ${s} m thì dừng lại.`,p:[
    ['Dùng mối liên hệ giữa công và động năng, tính độ lớn lực hãm trung bình.',[['−Fs = 0 − mv²/2',.25],[`F = ${so(m)}·${v}²/(2·${s}) = ${so(m*v*v/2/s)} N`,.25]]],
    [`Nếu xe chạy với tốc độ ${2*v} m/s và lực hãm như cũ thì quãng đường phanh là bao nhiêu? Rút ra lưu ý khi tham gia giao thông.`,[[`Động năng tăng 4 lần nên quãng đường phanh là 4·${s} = ${4*s} m`,.25],['Không chạy quá tốc độ, giữ khoảng cách an toàn với xe phía trước',.25]]]]}}]
});

/* ---------------- Bài 26. Cơ năng và định luật bảo toàn cơ năng ---------------- */
LT(26,'cn','NB','cơ năng và định luật bảo toàn cơ năng',[
  ['Cơ năng của vật bằng tổng động năng và thế năng của vật.','Cơ năng của vật bằng hiệu động năng và thế năng của vật.','W = Wđ + Wt.'],
  ['Khi vật chuyển động trong trường trọng lực chỉ chịu tác dụng của trọng lực thì cơ năng được bảo toàn.','Cơ năng của vật được bảo toàn trong mọi trường hợp.','Khi có ma sát, lực cản thì cơ năng thay đổi.'],
  ['Trong quá trình vật rơi tự do, thế năng chuyển hoá thành động năng.','Trong quá trình vật rơi tự do, động năng chuyển hoá thành thế năng.','Độ cao giảm, tốc độ tăng.'],
  ['Khi vật được ném lên cao, động năng chuyển hoá dần thành thế năng.','Khi vật được ném lên cao, cả động năng và thế năng đều tăng.','Tốc độ giảm dần, độ cao tăng dần.'],
  ['Khi có lực cản không khí, cơ năng của vật rơi giảm dần.','Khi có lực cản không khí, cơ năng của vật rơi tăng dần.','Một phần cơ năng chuyển thành nhiệt.'],
  ['Khi cơ năng bảo toàn, động năng giảm bao nhiêu thì thế năng tăng bấy nhiêu.','Khi cơ năng bảo toàn, động năng và thế năng luôn bằng nhau.','Tổng không đổi nên độ giảm của đại lượng này bằng độ tăng của đại lượng kia.']]);
LT(26,'ch','TH','sự chuyển hoá động năng và thế năng (bỏ qua lực cản)',[
  ['Con lắc dao động có động năng lớn nhất ở vị trí thấp nhất.','Con lắc dao động có động năng lớn nhất ở vị trí cao nhất.','Ở vị trí thấp nhất thế năng nhỏ nhất.'],
  ['Khi vật ném thẳng đứng lên tới điểm cao nhất, động năng của vật bằng không, thế năng lớn nhất.','Khi vật ném thẳng đứng lên tới điểm cao nhất, cơ năng của vật bằng không.','Cơ năng không đổi trong suốt quá trình.'],
  ['Tốc độ của vật khi chạm đất không phụ thuộc vào khối lượng của vật.','Vật nặng hơn chạm đất với tốc độ lớn hơn khi rơi từ cùng độ cao.','v = √(2gh).'],
  ['Hai vật ném từ cùng độ cao với cùng tốc độ, theo hai hướng khác nhau, chạm đất với cùng tốc độ.','Hai vật ném từ cùng độ cao với cùng tốc độ, theo hai hướng khác nhau, chạm đất với tốc độ khác nhau.','Cơ năng ban đầu trên một đơn vị khối lượng như nhau.'],
  ['Tàu lượn trên đường ray có tốc độ lớn nhất ở điểm thấp nhất của đường ray.','Tàu lượn trên đường ray có tốc độ lớn nhất ở điểm cao nhất của đường ray.','Thế năng nhỏ nhất thì động năng lớn nhất.'],
  ['Vật trượt không ma sát xuống dốc có cơ năng ở chân dốc bằng cơ năng ở đỉnh dốc.','Vật trượt không ma sát xuống dốc có cơ năng ở chân dốc lớn hơn cơ năng ở đỉnh dốc.','Không có ma sát nên cơ năng bảo toàn.']]);
HD(26,{
  ct:['NB','Biểu thức cơ năng của vật chuyển động trong trường trọng lực là',`${W_} = ${fr(1,2)}${M_}${V_}${sup(2)} + ${M_}${G_}${h_}.`,[`${W_} = ${fr(1,2)}${M_}${V_}${sup(2)} ${MINUS} ${M_}${G_}${h_}.`,`${W_} = ${M_}${V_}${sup(2)} + ${M_}${G_}${h_}.`,`${W_} = ${fr(1,2)}${M_}${V_} + ${M_}${G_}${h_}.`],'Cơ năng bằng tổng động năng và thế năng.'],
  gt:['TH','Quả bóng rơi xuống sàn, nảy lên nhưng không đạt độ cao ban đầu vì','một phần cơ năng chuyển hoá thành năng lượng khác như nhiệt, âm thanh.',['khối lượng của quả bóng giảm đi.','năng lượng tự mất đi khi va chạm.','trọng lực không còn tác dụng lên bóng.'],'Năng lượng toàn phần vẫn bảo toàn.'],
  td:['TH','Nhà máy thuỷ điện hoạt động dựa trên sự chuyển hoá','thế năng của nước thành động năng rồi thành điện năng.',['động năng của nước thành thế năng rồi thành điện năng.','nhiệt năng của nước thành điện năng.','hoá năng của nước thành điện năng.'],'Nước từ trên cao chảy xuống làm quay tua bin máy phát điện.']
});
const RH26=[[5,10],[1.8,6],[3.2,8],[.8,4],[7.2,12],[20,20],[.45,3],[1.25,5],[2.45,7],[4.05,9],[11.25,15]];
BT(26,{
  W:['NB',r=>{const [m,v,h]=r.pick(tich([.5,1,2,4],[2,4,6,10],[1,2,3,5]).filter(([m,v,h])=>tk(m*v*v/2+10*m*h)));return{d:`Một vật khối lượng ${so(m)} kg ở độ cao ${h} m có tốc độ ${v} ${MS}. Chọn mốc thế năng tại mặt đất, lấy ${G_} = 10 ${MS2}.`,h:'cơ năng của vật',a:m*v*v/2+10*m*h,u:'J',w:[Math.abs(m*v*v/2-10*m*h),m*v*v/2,10*m*h],s:`W = ${so(m)}·${v}²/2 + ${so(m)}·10·${h} = ${so(m*v*v/2)} + ${so(10*m*h)} = ${so(m*v*v/2+10*m*h)} J.`}}],
  roi:['TH',r=>{const [h,v]=r.pick(RH26);return{d:`Thả rơi tự do một vật từ độ cao ${so(h)} m so với mặt đất. ${GT}`,h:'tốc độ của vật ngay trước khi chạm đất',a:v,u:MS,w:[v/2,2*v,10*h],s:`mgh = mv²/2 nên v = √(2gh) = √(2·10·${so(h)}) = ${v} m/s.`}}],
  nem:['TH',r=>{const [h,v]=r.pick(RH26);return{d:`Ném một vật thẳng đứng lên cao từ mặt đất với tốc độ ${v} ${MS}. ${GT} Bỏ qua lực cản của không khí.`,h:'độ cao lớn nhất vật đạt được',a:h,u:'m',w:[2*h,v/10,h/2],s:`mv₀²/2 = mgh nên h = v₀²/(2g) = ${v}²/20 = ${so(h)} m.`}}],
  bn:['VD',r=>{const [H,k]=r.pick(tich([6,8,10,12,15,18,20,24],[1,2,3]).filter(([H,k])=>tk(H/(k+1))));return{d:`Thả rơi tự do một vật từ độ cao ${H} m. Chọn mốc thế năng tại mặt đất.`,h:`độ cao của vật khi động năng bằng ${k===1?'':k+' lần '}thế năng`,a:H/(k+1),u:'m',w:[H*k/(k+1)===H/(k+1)?H/4:H*k/(k+1),H/(k+2),H/k===H/(k+1)?H:H/k],s:`W = Wđ + Wt = ${k+1}Wt nên mgH = ${k+1}mgh, h = ${H}/${k+1} = ${so(H/(k+1))} m.`}}],
  cl:['VD',r=>{const [L,v]=r.pick([[.4,2],[.9,3],[1.6,4],[2.5,5],[.1,1],[3.6,6]]);return{d:`Con lắc gồm vật nhỏ treo vào dây dài ${so(L)} m. Kéo vật đến vị trí dây hợp với phương thẳng đứng góc 60° rồi thả nhẹ. Bỏ qua lực cản, lấy ${G_} = 10 ${MS2}.`,h:'tốc độ của vật khi qua vị trí thấp nhất',a:v,u:MS,w:[v*1.41,2*v,v/2],s:`h = L(1 − cos60°) = ${so(L/2)} m; v = √(2gh) = √(2·10·${so(L/2)}) = ${v} m/s.`}}],
  ms:['VD',r=>{const [m,h,v]=r.pick([[2,5,8],[1,4,6],[5,3,6],[10,2,4],[4,5,9],[2,3,4]]);return{d:`Vật khối lượng ${m} kg trượt không vận tốc ban đầu từ đỉnh dốc cao ${h} m, đến chân dốc có tốc độ ${v} ${MS}. ${GT}`,h:'độ lớn phần cơ năng đã giảm do ma sát',a:10*m*h-m*v*v/2,u:'J',w:[10*m*h,m*v*v/2,10*m*h+m*v*v/2],s:`${so(10*m*h)} − ${m}·${v}²/2 = ${so(10*m*h)} − ${so(m*v*v/2)} = ${so(10*m*h-m*v*v/2)} J.`}}],
  nh:['VDC',r=>{const [h,v0,v]=r.pick([[10,5,15],[15,10,20],[2.2,10,12],[1.8,8,10],[4,8,12],[3.2,6,10],[7.2,5,13]]);return{d:`Từ độ cao ${so(h)} m so với mặt đất, một vật được ném lên theo phương xiên với tốc độ ${v0} ${MS}. Bỏ qua lực cản của không khí, lấy ${G_} = 10 ${MS2}.`,h:'tốc độ của vật ngay trước khi chạm đất',a:v,u:MS,w:[v0+v/2,Math.sqrt(20*h),v0+Math.sqrt(20*h)],s:`v = √(v₀² + 2gh) = √(${v0}² + 2·10·${so(h)}) = ${v} m/s.`}}]
});
DB(26,{
  d1:['TH',r=>{const [h,v]=r.pick(RH26.filter(x=>x[1]%2===0)),m=r.pick([.5,1,2]),W=10*m*h;return{d:`Thả rơi tự do một vật khối lượng ${so(m)} kg từ độ cao ${so(h)} m. Chọn mốc thế năng tại mặt đất, lấy ${G_} = 10 m/s².`,i:[
    [`Cơ năng của vật là ${so(W)} J.`,`Cơ năng của vật là ${so(2*W)} J.`,`Lúc thả v = 0 nên W = mgh = ${so(W)} J.`],
    [`Ngay trước khi chạm đất, tốc độ của vật là ${v} m/s.`,`Ngay trước khi chạm đất, tốc độ của vật là ${v/2} m/s.`,`v = √(2·10·${so(h)}) = ${v} m/s.`],
    [`Khi vật ở độ cao ${so(h/2)} m, động năng bằng thế năng.`,`Khi vật ở độ cao ${so(h/2)} m, động năng gấp đôi thế năng.`,'Thế năng còn một nửa cơ năng, nửa còn lại là động năng.'],
    ['Trong quá trình rơi, động năng tăng, cơ năng không đổi.','Trong quá trình rơi, động năng tăng nên cơ năng tăng.','Thế năng giảm đúng bằng phần động năng tăng.']]}}],
  d2:['VD',r=>{const [m,h,v]=r.pick([[2,5,8],[2.5,4,6],[3,3,6],[4,2,4],[4.5,5,9]]),W=10*m*h,K=m*v*v/2;return{d:`Một học sinh khối lượng ${10*m} kg trượt từ đỉnh cầu trượt cao ${h} m, vận tốc ban đầu bằng 0, đến chân cầu trượt có tốc độ ${v} m/s. Chọn mốc thế năng tại chân cầu trượt, lấy ${G_} = 10 m/s².`,i:[
    [`Cơ năng của học sinh tại đỉnh cầu trượt là ${so(10*W)} J.`,`Cơ năng của học sinh tại đỉnh cầu trượt là ${so(W)} J.`,`mgh = ${10*m}·10·${h} = ${so(10*W)} J.`],
    [`Động năng tại chân cầu trượt là ${so(10*K)} J.`,`Động năng tại chân cầu trượt là ${so(20*K)} J.`,`${10*m}·${v}²/2 = ${so(10*K)} J.`],
    ['Cơ năng của học sinh không được bảo toàn do có ma sát.','Cơ năng của học sinh được bảo toàn trong quá trình trượt.',`Cơ năng giảm từ ${so(10*W)} J xuống ${so(10*K)} J.`],
    [`Công của lực ma sát là −${so(10*(W-K))} J.`,`Công của lực ma sát là −${so(10*K)} J.`,`${so(10*K)} − ${so(10*W)} = −${so(10*(W-K))} J.`]]}}]
});
TA(26,{
  t1:['TH',r=>{const [h,v]=r.pick(RH26.filter(x=>x[0]>1)),m=r.pick([.5,1,2]);return{d:`Một vật khối lượng ${so(m)} kg được ném thẳng đứng lên cao từ mặt đất với tốc độ ${v} m/s. Bỏ qua lực cản của không khí, lấy ${G_} = 10 m/s², mốc thế năng tại mặt đất.`,p:[
    ['Tính cơ năng của vật.',[['Tại mặt đất thế năng bằng 0 nên W = mv₀²/2',.25],[`W = ${so(m)}·${v}²/2 = ${so(m*v*v/2)} J`,.25]]],
    ['Tính độ cao lớn nhất vật đạt được.',[['Tại điểm cao nhất v = 0: mgh = W',.25],[`h = ${so(m*v*v/2)}/(${so(m)}·10) = ${so(h)} m`,.25]]]]}}],
  t2:['VD',r=>{const [m,h,L,v]=r.pick([[2,5,10,8],[1,4,8,6],[5,3,6,6],[10,2,4,4]]),W=10*m*h,K=m*v*v/2;return{d:`Một vật khối lượng ${m} kg trượt không vận tốc ban đầu từ đỉnh mặt phẳng nghiêng dài ${L} m, cao ${h} m. Đến chân mặt phẳng nghiêng, vật có tốc độ ${v} m/s. Lấy ${G_} = 10 m/s².`,p:[
    ['Cơ năng của vật có bảo toàn không? Tính phần cơ năng đã chuyển hoá thành nhiệt.',[[`Cơ năng đầu ${W} J, cơ năng cuối ${so(K)} J nên không bảo toàn`,.25],[`Phần chuyển hoá thành nhiệt: ${W} − ${so(K)} = ${so(W-K)} J`,.25]]],
    ['Tính độ lớn lực ma sát tác dụng lên vật.',[['Công của lực ma sát: −F<sub>ms</sub>·L = −'+so(W-K)+' J',.25],[`F<sub>ms</sub> = ${so(W-K)}/${L} = ${so((W-K)/L)} N`,.25]]]]}}]
});

/* ---------------- Bài 27. Hiệu suất ---------------- */
LT(27,'hs','NB','hiệu suất',[
  ['Hiệu suất là tỉ số giữa năng lượng có ích và năng lượng toàn phần.','Hiệu suất là tỉ số giữa năng lượng hao phí và năng lượng toàn phần.','H = Wci/Wtp·100%.'],
  ['Hiệu suất của máy trong thực tế luôn nhỏ hơn 100%.','Hiệu suất của máy trong thực tế có thể lớn hơn 100%.','Luôn có năng lượng hao phí.'],
  ['Hiệu suất không có đơn vị, thường viết dưới dạng phần trăm.','Hiệu suất có đơn vị là jun.','Hiệu suất là tỉ số của hai năng lượng.'],
  ['Hiệu suất cũng bằng tỉ số giữa công suất có ích và công suất toàn phần.','Hiệu suất bằng tích của công suất có ích và công suất toàn phần.','Chia cả hai năng lượng cho cùng thời gian.'],
  ['Năng lượng hao phí thường toả ra dưới dạng nhiệt làm nóng thiết bị và môi trường.','Năng lượng hao phí là năng lượng đã mất đi hoàn toàn khỏi tự nhiên.','Năng lượng bảo toàn, chỉ chuyển sang dạng không dùng được.'],
  ['Hiệu suất càng cao thì phần năng lượng hao phí càng nhỏ so với năng lượng toàn phần.','Hiệu suất càng cao thì phần năng lượng hao phí càng lớn so với năng lượng toàn phần.','Phần hao phí bằng 100% − H.']]);
HD(27,{
  ct:['NB',`Gọi W${sub('ci')}, W${sub('tp')}, W${sub('hp')} lần lượt là năng lượng có ích, năng lượng toàn phần và năng lượng hao phí. Biểu thức tính hiệu suất là`,`${HH_} = ${fr(W_+sub('ci'),W_+sub('tp'))}·100%.`,[`${HH_} = ${fr(W_+sub('tp'),W_+sub('ci'))}·100%.`,`${HH_} = ${fr(W_+sub('hp'),W_+sub('tp'))}·100%.`,`${HH_} = ${fr(W_+sub('hp'),W_+sub('ci'))}·100%.`],'Hiệu suất cho biết phần năng lượng có ích trong năng lượng cung cấp.'],
  den:['TH','Vì sao nên thay đèn sợi đốt bằng đèn LED?','Đèn LED có hiệu suất phát sáng cao hơn, tiết kiệm điện.',['Đèn LED có công suất lớn hơn khi cùng độ sáng.','Đèn sợi đốt không toả nhiệt.','Đèn LED không cần tiêu thụ điện năng.'],'Đèn sợi đốt biến phần lớn điện năng thành nhiệt.'],
  tang:['TH','Biện pháp nào sau đây làm tăng hiệu suất của máy cơ khí?','Tra dầu mỡ vào các chỗ tiếp xúc để giảm ma sát.',['Tăng khối lượng của vỏ máy.','Để các chi tiết bị gỉ sét.','Tăng ma sát ở các ổ trục.'],'Giảm ma sát thì giảm năng lượng hao phí.'],
  hhp:['NB','Khi động cơ điện kéo vật lên cao, năng lượng có ích là','phần năng lượng dùng để nâng vật lên.',['nhiệt năng làm nóng động cơ.','toàn bộ điện năng tiêu thụ.','năng lượng của tiếng ồn.'],'Mục đích sử dụng là nâng vật, phần còn lại là hao phí.']
});
const H27=tich([200,400,500,600,800,1000,2000],[20,25,30,40,60,75,80,90]).map(([t,h])=>[t,h,t*h/100]);
BT(27,{
  H:['NB',r=>{const [t,h,c]=r.pick(H27);return{d:`Một máy nhận năng lượng ${so(t)} J và sinh ra công có ích ${so(c)} J.`,h:'hiệu suất của máy',a:h,u:'%',w:[100-h===h?h/2:100-h,h/2,h/10],s:`H = ${so(c)}/${so(t)}·100% = ${h}%.`}}],
  ci:['TH',r=>{const [t,h,c]=r.pick(H27);return{d:`Một động cơ có hiệu suất ${h}% tiêu thụ năng lượng ${so(t)} J.`,h:'năng lượng có ích',a:c,u:'J',w:[t-c===c?c/2:t-c,t*100/h,c/10],s:`W<sub>ci</sub> = H·W<sub>tp</sub> = ${so(h/100)}·${so(t)} = ${so(c)} J.`}}],
  hp:['TH',r=>{const [t,h,c]=r.pick(H27);return{d:`Một động cơ có công suất toàn phần ${so(t)} W, hiệu suất ${h}%.`,h:'công suất hao phí của động cơ',a:t-c,u:'W',w:[c===t-c?c/2:c,t,(t-c)/10],s:`P<sub>hp</sub> = (1 − ${so(h/100)})·${so(t)} = ${so(t-c)} W.`}}],
  keo:['VD',r=>{const [m,h,H,A]=r.pick(tich([20,40,50,60,100],[2,3,4,5,6],[60,75,80,90,50]).map(([m,h,H])=>[m,h,H,1000*m*h/H]).filter(x=>tk(x[3])));return{d:`Dùng một hệ ròng rọc để kéo vật khối lượng ${m} kg lên cao ${h} m. Hiệu suất của hệ là ${H}%, lấy ${G_} = 10 ${MS2}.`,h:'công của lực kéo',a:A,u:'J',w:[10*m*h,10*m*h*H/100,2*A],s:`A<sub>ci</sub> = ${m}·10·${h} = ${so(10*m*h)} J; A = ${so(10*m*h)}/${so(H/100)} = ${so(A)} J.`}}],
  bom:['VD',r=>{const [Pw,H,h,V]=r.pick([[1.5,80,10,.72],[1,75,9,.5],[2,60,12,.6],[.5,80,8,.3],[1.2,75,6,.9],[2.5,80,20,.6]]);return{d:`Máy bơm có công suất ${so(Pw)} kW, hiệu suất ${H}% dùng để bơm nước lên độ cao ${h} m. Khối lượng riêng của nước là ${so(1000)} kg/m³, lấy ${G_} = 10 ${MS2}.`,h:'thể tích nước bơm được trong 1 phút',a:V,u:'m³',w:[V*1e4/H/100,V/60*10,V*2],s:`A<sub>ci</sub> = ${so(H/100)}·${so(Pw*1000)}·60 = ${so(H*Pw*600)} J; m = A<sub>ci</sub>/(gh) = ${so(1000*V)} kg, ứng với ${so(V)} m³.`}}],
  ng:['VD',r=>{const [m,h,L,F]=r.pick([[50,1,4,160],[60,1.2,4,200],[40,1,5,100],[100,1.5,6,300],[80,1,4,250],[30,2,5,150]]);const H=1000*m*h/F/L;return{d:`Dùng mặt phẳng nghiêng dài ${L} m để đưa vật khối lượng ${m} kg lên sàn xe cao ${so(h)} m, lực kéo dọc theo mặt phẳng nghiêng là ${F} N. ${GT}`,h:'hiệu suất của mặt phẳng nghiêng',a:H,u:'%',tr:tk(H)?null:0,w:[100-H,H/2,1000*h/L/10],s:`A<sub>ci</sub> = ${m}·10·${so(h)} = ${so(10*m*h)} J; A<sub>tp</sub> = ${F}·${L} = ${so(F*L)} J; H ${tk(H)?'=':'≈'} ${so(tk(H)?H:lam(H,0))}%.`}}],
  xang:['VDC',r=>{const [V,H,s]=r.pick([[5,25,100],[6,30,100],[8,25,100],[7,30,100],[10,20,100]]);const F=V*.7*46*H/100*1e6/(s*1000);return{d:`Một ô tô chạy đều ${s} km tiêu thụ hết ${V} lít xăng. Hiệu suất của động cơ là ${H}%. Mỗi kilôgam xăng khi cháy toả ra 46·10⁶ J, khối lượng riêng của xăng là 0,7 kg/lít.`,h:'lực kéo trung bình của động cơ',a:F,tr:0,u:'N',w:[F*100/H,F/.7,F/2],s:`Q = ${V}·0,7·46·10⁶ = ${so(V*32.2)}·10⁶ J; A = ${so(H/100)}Q; F = A/s ≈ ${so(lam(F,0))} N.`}}]
});
NX(27,{
  ss:['TH',r=>{const [a,b,c,d]=r.pick([[400,300,500,350],[1000,600,800,560],[200,150,300,240],[600,450,900,630]]),x=100*b/a,y=100*d/c;return{q:`Động cơ A nhận ${so(a)} J, sinh công có ích ${b} J. Động cơ B nhận ${so(c)} J, sinh công có ích ${d} J. Kết luận nào sau đây đúng?`,a:`Động cơ ${x>y?'A':'B'} có hiệu suất cao hơn.`,w:[`Động cơ ${x>y?'B':'A'} có hiệu suất cao hơn.`,'Hai động cơ có hiệu suất bằng nhau.','Hiệu suất của cả hai động cơ lớn hơn 100%.'],s:`H(A) = ${so(x)}%, H(B) = ${so(y)}%.`}}]
});
DEM(27,'dem','TH','hiệu suất và năng lượng hao phí',[
  ['Hiệu suất của pin Mặt Trời thường nhỏ hơn 50%.','Pin Mặt Trời biến toàn bộ năng lượng ánh sáng thành điện năng.','Hiệu suất pin Mặt Trời phổ biến khoảng 15% đến 25%.'],
  ['Nồi cơm điện khi nấu có một phần nhiệt toả ra môi trường là hao phí.','Nồi cơm điện có hiệu suất bằng 100%.','Phần nhiệt làm nóng vỏ nồi, không khí là hao phí.'],
  ['Động cơ xăng có phần lớn năng lượng của nhiên liệu chuyển thành nhiệt hao phí.','Động cơ xăng có toàn bộ năng lượng của nhiên liệu chuyển thành cơ năng.','Hiệu suất động cơ xăng khoảng 20% đến 30%.'],
  ['Dùng thiết bị có hiệu suất cao giúp tiết kiệm năng lượng.','Dùng thiết bị có hiệu suất cao làm tăng năng lượng hao phí.','Cùng năng lượng có ích thì năng lượng toàn phần cần dùng nhỏ hơn.'],
  ['Hiệu suất của mặt phẳng nghiêng tăng khi giảm ma sát.','Hiệu suất của mặt phẳng nghiêng tăng khi tăng ma sát.','Ma sát là nguyên nhân gây hao phí.'],
  ['Máy có hiệu suất 80% thì hao phí 20% năng lượng nhận vào.','Máy có hiệu suất 80% thì hao phí 80% năng lượng nhận vào.','Hao phí bằng 100% − H.']]);
DB(27,{
  d1:['TH',r=>{const [t,h,c]=r.pick(H27.filter(x=>x[1]!==50));return{d:`Một động cơ điện có công suất tiêu thụ ${so(t)} W, công suất có ích ${so(c)} W.`,i:[
    [`Hiệu suất của động cơ là ${h}%.`,`Hiệu suất của động cơ là ${100-h}%.`,`${so(c)}/${so(t)}·100% = ${h}%.`],
    [`Công suất hao phí là ${so(t-c)} W.`,`Công suất hao phí là ${so(t+c)} W.`,`${so(t)} − ${so(c)} = ${so(t-c)} W.`],
    [`Trong 10 s, động cơ tiêu thụ điện năng ${so(10*t)} J.`,`Trong 10 s, động cơ tiêu thụ điện năng ${so(10*c)} J.`,`A = Pt = ${so(t)}·10 = ${so(10*t)} J.`],
    ['Phần năng lượng hao phí chủ yếu làm nóng động cơ và môi trường.','Phần năng lượng hao phí biến mất, không chuyển thành dạng nào.','Năng lượng luôn bảo toàn.']]}}],
  d2:['VD',r=>{const [m,h,t,Pw]=r.pick([[200,6,10,1.5],[100,8,10,1],[300,4,10,1.6],[150,8,20,.8],[500,6,20,2]]),c=10*m*h,T=Pw*1000*t;return{d:`Động cơ có công suất tiêu thụ ${so(Pw)} kW kéo đều kiện hàng khối lượng ${m} kg lên cao ${h} m trong ${t} s. Lấy ${G_} = 10 m/s².`,i:[
    [`Công có ích để nâng kiện hàng là ${so(c)} J.`,`Công có ích để nâng kiện hàng là ${so(c/10)} J.`,`mgh = ${m}·10·${h} = ${so(c)} J.`],
    [`Năng lượng động cơ tiêu thụ là ${so(T)} J.`,`Năng lượng động cơ tiêu thụ là ${so(c)} J.`,`${so(Pw*1000)}·${t} = ${so(T)} J.`],
    [`Hiệu suất của động cơ là ${so(100*c/T)}%.`,`Hiệu suất của động cơ là ${so(100-100*c/T)}%.`,`${so(c)}/${so(T)}·100% = ${so(100*c/T)}%.`],
    ['Nếu giảm ma sát ở các bộ phận chuyển động thì hiệu suất tăng.','Nếu giảm ma sát ở các bộ phận chuyển động thì hiệu suất giảm.','Giảm ma sát làm giảm năng lượng hao phí.']]}}]
});
TA(27,{
  t1:['TH',r=>{const [m,h,t,Pw]=r.pick([[200,6,10,1.5],[100,8,10,1],[300,4,10,1.6],[150,8,20,.8],[500,6,20,2]]),c=10*m*h,T=Pw*1000*t;return{d:`Một động cơ có công suất tiêu thụ ${so(Pw)} kW kéo đều vật khối lượng ${m} kg lên cao ${h} m trong ${t} s. Lấy ${G_} = 10 m/s².`,p:[
    ['Tính công có ích và năng lượng động cơ tiêu thụ.',[[`A<sub>ci</sub> = mgh = ${so(c)} J`,.25],[`A<sub>tp</sub> = Pt = ${so(Pw*1000)}·${t} = ${so(T)} J`,.25]]],
    ['Tính hiệu suất của động cơ và nêu một nguyên nhân gây hao phí.',[[`H = ${so(c)}/${so(T)}·100% = ${so(100*c/T)}%`,.25],['Ma sát ở ổ trục, dây kéo hoặc toả nhiệt ở dây dẫn của động cơ',.25]]]]}}],
  t2:['VD',r=>{const [m,h,L,H]=r.pick([[60,1,3,80],[40,1.5,5,75],[100,1.2,4,80],[50,2,5,80]]);const F=1000*m*h/H/L;return{d:`Người ta dùng tấm ván dài ${L} m làm mặt phẳng nghiêng để đưa kiện hàng khối lượng ${m} kg lên sàn xe cao ${so(h)} m. Hiệu suất của mặt phẳng nghiêng là ${H}%, lấy ${G_} = 10 m/s².`,p:[
    ['Tính công có ích và công của lực kéo.',[[`A<sub>ci</sub> = ${m}·10·${so(h)} = ${so(10*m*h)} J`,.25],[`A = ${so(10*m*h)}/${so(H/100)} = ${so(1000*m*h/H)} J`,.25]]],
    ['Tính lực kéo và độ lớn lực ma sát.',[[`F = A/L = ${so(1000*m*h/H)}/${L} = ${so(F)} N`,.25],[`F<sub>ms</sub> = (${so(1000*m*h/H)} − ${so(10*m*h)})/${L} = ${so((1000*m*h/H-10*m*h)/L)} N`,.25]]]]}}]
});
