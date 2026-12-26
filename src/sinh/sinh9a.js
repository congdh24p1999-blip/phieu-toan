/* ================================================================
   Khoa học tự nhiên 9 (phần Sinh học) – Chương XI Di truyền học Mendel. Cơ sở phân tử của hiện tượng di truyền, Bài 36 – 41, SGK Kết nối tri thức
   ================================================================ */
LY_G=9;
{
/* tính trạng của đậu Hà Lan và cây khác: [tính trạng, trội, lặn, chữ gene, loài] */
const TT=[['màu hoa','hoa tím','hoa trắng','A','đậu Hà Lan'],['dạng hạt','hạt trơn','hạt nhăn','B','đậu Hà Lan'],['màu hạt','hạt vàng','hạt xanh','A','đậu Hà Lan'],['chiều cao cây','thân cao','thân thấp','D','đậu Hà Lan'],['màu quả','quả đỏ','quả vàng','A','cà chua'],['dạng quả','quả tròn','quả bầu dục','B','cà chua']];
const KG=(c,k)=>k===2?c+c:k===1?c+c.toLowerCase():c.toLowerCase()+c.toLowerCase();
/* kết quả phép lai một cặp gene: trả về số phần [AA, Aa, aa] trên 4 tổ hợp */
const LAI=(x,y)=>{const g=k=>k===2?[1,1]:k===1?[1,0]:[0,0],o=[0,0,0];for(const a of g(x))for(const b of g(y))o[2-a-b]++;return o};
const TIK=o=>{const d=o.filter(x=>x),m=Math.min(...d);return o.map(x=>x/m)};
/* ---------------- Bài 36. Khái quát về di truyền học ---------------- */
KP(36,'dt','NB','di truyền và biến dị',[
  ['Di truyền là quá trình truyền đặc điểm của sinh vật qua các thế hệ.','Di truyền là hiện tượng con sinh ra khác nhau và khác bố mẹ.','Con khác nhau và khác bố mẹ là biến dị.'],
  ['Biến dị là hiện tượng cá thể con mang đặc điểm khác nhau và khác bố mẹ.','Biến dị là hiện tượng con giống hệt bố mẹ.','Di truyền và biến dị là hai hiện tượng song song, gắn liền với sinh sản.'],
  ['Mendel được coi là người đặt nền móng cho di truyền học.','Darwin được coi là người đặt nền móng cho di truyền học.','Mendel công bố kết quả nghiên cứu trên cây đậu Hà Lan vào năm 1866.'],
  ['Mendel cho rằng mỗi tính trạng do một cặp nhân tố di truyền quy định.','Mendel cho rằng nhân tố di truyền của bố và mẹ hoà trộn vào nhau ở con.','Các nhân tố di truyền không hoà trộn vào nhau.'],
  ['Nhân tố di truyền theo cách gọi của Mendel chính là gene.','Nhân tố di truyền theo cách gọi của Mendel chính là protein.','Sau này gọi là gene, mỗi nhân tố là một allele.'],
  ['Trước khi lai, Mendel cho đậu Hà Lan tự thụ phấn qua nhiều thế hệ để tạo dòng thuần chủng.','Mendel dùng các cây đậu Hà Lan không thuần chủng để làm thế hệ P.','Các cây P thuần chủng về tính trạng nghiên cứu.']]);
BG(36,'tn',['NB','TH'],{a:'Trong di truyền học, # là',b:'Trong di truyền học, khái niệm nào sau đây được hiểu là #?',c:'các thuật ngữ di truyền',p:'# là @'},[
  ['kiểu gene','tổ hợp toàn bộ gene trong tế bào của cơ thể'],['kiểu hình','tổ hợp toàn bộ tính trạng của cơ thể'],['allele','các trạng thái biểu hiện khác nhau của cùng một gene'],['dòng thuần','các cơ thể đồng hợp về tất cả các cặp gene'],['tính trạng','đặc điểm về hình thái, cấu tạo, sinh lí của cơ thể']]);
CH(36,{
  kh:['NB',[
    ['Trong sơ đồ lai, kí hiệu P chỉ','cặp bố mẹ xuất phát',['giao tử','thế hệ con lai thứ nhất','phép lai'],'P là chữ viết tắt của parentes.'],
    ['Trong sơ đồ lai, kí hiệu G chỉ','giao tử',['cặp bố mẹ xuất phát','thế hệ con','cơ thể cái'],'G là chữ viết tắt của gamete.'],
    ['Trong sơ đồ lai, kí hiệu ♀ chỉ','cá thể cái (hoặc giao tử cái)',['cá thể đực (hoặc giao tử đực)','thế hệ con','phép lai'],'Kí hiệu ♂ chỉ cá thể đực.'],
    ['Trong sơ đồ lai, kí hiệu F<sub>1</sub> chỉ','thế hệ con thứ nhất',['cặp bố mẹ xuất phát','giao tử của bố mẹ','thế hệ con thứ hai'],'F là chữ viết tắt của filia.']]],
  tp:['TH',[
    ['Cặp tính trạng nào sau đây là cặp tính trạng tương phản?','hạt trơn và hạt nhăn',['hạt trơn và hoa tím','thân cao và hạt vàng','hoa trắng và quả đỏ'],'Hai trạng thái trái ngược nhau của cùng một loại tính trạng.'],
    ['Cơ thể nào sau đây là thể đồng hợp về cả hai cặp gene?','AAbb',['AaBb','AABb','Aabb'],'Đồng hợp: hai allele trong mỗi cặp giống nhau.'],
    ['Cơ thể nào sau đây dị hợp về cả hai cặp gene?','AaBb',['AAbb','AABb','aaBB'],'Dị hợp: hai allele trong cặp khác nhau.'],
    ['Đậu hà lan thuận lợi cho nghiên cứu di truyền vì','có nhiều cặp tính trạng tương phản, tự thụ phấn nghiêm ngặt, vòng đời ngắn',['không có hoa','chỉ có một tính trạng','thời gian sinh trưởng rất dài'],'Dễ tạo dòng thuần và theo dõi các thế hệ.']]]
});
CTL(36,{kn:['TH','Ở đậu Hà Lan, gene quy định màu hoa có hai allele: A quy định hoa tím trội hoàn toàn so với a quy định hoa trắng.',[
  ['Viết các kiểu gene có thể có và kiểu hình tương ứng.',[['AA: hoa tím; Aa: hoa tím.',.25],['aa: hoa trắng.',.25]]],
  ['Kiểu gene nào là thuần chủng? Vì sao?',[['AA và aa là thuần chủng.',.25],['Vì gồm hai allele giống nhau (đồng hợp).',.25]]]]]});
/* ---------------- Bài 37. Các quy luật di truyền của Mendel ---------------- */
KP(37,'ql','NB','các quy luật di truyền của Mendel',[
  ['Theo quy luật phân li, khi hình thành giao tử, các allele trong cặp phân li đồng đều về các giao tử.','Theo quy luật phân li, mỗi giao tử chứa cả hai allele của cặp.','Mỗi giao tử chỉ chứa một allele của cặp.'],
  ['Lai hai cơ thể thuần chủng khác nhau về một cặp tính trạng tương phản, F1 đồng tính.'.replace('F1','F<sub>1</sub>'),'Lai hai cơ thể thuần chủng khác nhau về một cặp tính trạng tương phản, F1 phân li theo tỉ lệ 3 : 1 về kiểu hình.'.replace('F1','F<sub>1</sub>'),'F<sub>1</sub> đồng tính, F<sub>2</sub> mới phân li 3 trội : 1 lặn.'],
  ['Lai phân tích là phép lai giữa cơ thể mang tính trạng trội chưa biết kiểu gene với cơ thể mang tính trạng lặn.','Lai phân tích là phép lai giữa hai cơ thể đều mang tính trạng lặn.','Dùng để xác định kiểu gene của cơ thể mang tính trạng trội.'],
  ['Trong lai phân tích, nếu đời con đồng tính trội thì cơ thể đem kiểm tra có kiểu gene đồng hợp.','Trong lai phân tích, nếu đời con đồng tính trội thì cơ thể đem kiểm tra có kiểu gene dị hợp.','AA × aa → 100% Aa; Aa × aa → 1 Aa : 1 aa.'],
  ['Theo quy luật phân li độc lập, các cặp allele phân li độc lập với nhau khi hình thành giao tử.','Theo quy luật phân li độc lập, các cặp allele luôn đi cùng nhau vào một giao tử.','Luôn đi cùng nhau là di truyền liên kết.'],
  ['Phép lai hai cặp tính trạng của Mendel cho F2 có tỉ lệ 9 : 3 : 3 : 1 về kiểu hình.'.replace('F2','F<sub>2</sub>'),'Phép lai hai cặp tính trạng của Mendel cho F2 có tỉ lệ 1 : 1 : 1 : 1 về kiểu hình.'.replace('F2','F<sub>2</sub>'),'Tích của (3 : 1)(3 : 1).']]);
NX(37,{
  kg:['TH',r=>{const [n,T,L,c,loai]=r.pick(TT),[x,y]=r.pick([[2,0],[1,1],[1,0],[2,1]]),o=TIK(LAI(x,y)),f=o=>o.map((v,i)=>v?`${v} ${KG(c,2-i)}`:'').filter(Boolean).join(' : '),D={'2,0':'100% '+KG(c,1),'1,1':f([1,2,1]),'1,0':f([0,1,1]),'2,1':f([1,1,0])},a=D[[x,y].join()];return{q:`Ở ${loai}, allele ${c} quy định ${T} trội hoàn toàn so với allele ${c.toLowerCase()} quy định ${L}. Phép lai ${KG(c,x)} × ${KG(c,y)} cho đời con có tỉ lệ kiểu gene là`,a:a+'.',w:[...Object.values(D),f([1,0,1])].filter(z=>z!==a).map(z=>z+'.'),s:`Mỗi bên cho giao tử: ${KG(c,x)} → ${x===1?`${c}, ${c.toLowerCase()}`:x===2?c:c.toLowerCase()}; ${KG(c,y)} → ${y===1?`${c}, ${c.toLowerCase()}`:y===2?c:c.toLowerCase()}. Đời con: ${a}.`}}],
  kh:['TH',r=>{const [n,T,L,c,loai]=r.pick(TT),[x,y,k]=r.pick([[2,0,0],[1,1,1],[1,0,2],[2,1,0]]),A=[`100% ${T}`,`3 ${T} : 1 ${L}`,`1 ${T} : 1 ${L}`,`100% ${L}`,`1 ${T} : 3 ${L}`];return{q:`Ở ${loai}, allele ${c} quy định ${T} trội hoàn toàn so với allele ${c.toLowerCase()} quy định ${L}. Phép lai ${KG(c,x)} × ${KG(c,y)} cho đời con có tỉ lệ kiểu hình là`,a:A[k]+'.',w:A.filter((z,i)=>i!==k).map(z=>z+'.'),s:`${KG(c,x)} × ${KG(c,y)} → ${LAI(x,y).map((v,i)=>v?`${v/4*100}% ${KG(c,2-i)}`:'').filter(Boolean).join(', ')}, tức ${A[k]}.`}}],
  ng:['VD',r=>{const [n,T,L,c,loai]=r.pick(TT),[k,t,a]=r.pick([[0,`3 ${T} : 1 ${L}`,`${KG(c,1)} × ${KG(c,1)}`],[1,`1 ${T} : 1 ${L}`,`${KG(c,1)} × ${KG(c,0)}`]]),W=[`${KG(c,2)} × ${KG(c,0)}`,`${KG(c,2)} × ${KG(c,1)}`,k?`${KG(c,1)} × ${KG(c,1)}`:`${KG(c,1)} × ${KG(c,0)}`,`${KG(c,0)} × ${KG(c,0)}`];return{q:`Ở ${loai}, ${T} (${c}) trội hoàn toàn so với ${L} (${c.toLowerCase()}). Đời con có tỉ lệ kiểu hình ${t} thì kiểu gene của bố mẹ là`,a:a+'.',w:W.map(z=>z+'.'),s:k?`Tỉ lệ 1 : 1 là kết quả của phép lai phân tích cơ thể dị hợp: ${a}.`:`Tỉ lệ 3 : 1 có 4 tổ hợp giao tử, mỗi bên cho 2 loại giao tử: ${a}.`}}],
  gt:['TH',r=>{const k=r.pick([['AaBb','AB, Ab, aB, ab'],['AABb','AB, Ab'],['AaBB','AB, aB'],['Aabb','Ab, ab'],['aaBb','aB, ab']]),A=['AB, Ab, aB, ab','AB, Ab','AB, aB','Ab, ab','aB, ab','Aa, Bb'];return{q:`Các cặp gene phân li độc lập. Cơ thể có kiểu gene ${k[0]} giảm phân bình thường tạo ra các loại giao tử là`,a:k[1]+'.',w:A.filter(z=>z!==k[1]).map(z=>z+'.'),s:`Mỗi giao tử nhận một allele của mỗi cặp: ${k[1]}.`}}]
});
BT(37,{
  f2:[['VD','TH'],r=>{const [n,T,L,c,loai]=r.pick(TT),N=r.int(5,40)*40,k=r.int(0,1);return{d:`Ở ${loai}, ${T} trội hoàn toàn so với ${L}. Cho cây F<sub>1</sub> dị hợp tự thụ phấn thu được ${so(N)} cây F<sub>2</sub>.`,h:`theo lí thuyết, số cây ${k?L:T} ở F<sub>2</sub>`,a:k?N/4:N*3/4,u:'cây',w:[k?N*3/4:N/4,N/2,N/3>0?N/16:0],s:`F<sub>2</sub> phân li 3 ${T} : 1 ${L}. Số cây ${k?L:T}: ${k?'1/4':'3/4'} · ${so(N)} = ${so(k?N/4:N*3/4)}.`}}],
  sg:['TH',r=>{const [k,n]=r.pick([['AaBb',2],['AABb',1],['AaBbDd',3],['AaBBDd',2],['aaBbDd',2],['AABbDD',1]]);return{d:`Các cặp gene phân li độc lập. Cơ thể có kiểu gene ${k} giảm phân bình thường.`,h:'số loại giao tử tối đa được tạo ra',a:2**n,u:'',w:[2**(n+1),2*n+1,n===1?1:2**(n-1)],s:`Có ${n} cặp gene dị hợp nên số loại giao tử là 2${sup(n)} = ${2**n}.`}}],
  tl:[['VDC','VD'],r=>{const [q,p,t]=r.pick([['mang hai tính trạng trội',56.25,'3/4 · 3/4 = 9/16'],['mang hai tính trạng lặn',6.25,'1/4 · 1/4 = 1/16'],['mang một tính trạng trội và một tính trạng lặn',37.5,'3/4 · 1/4 + 1/4 · 3/4 = 6/16'],['có kiểu gene AaBb',25,'2/4 · 2/4 = 4/16']]);return{d:'Mỗi gene quy định một tính trạng, trội hoàn toàn, các cặp gene phân li độc lập. Cho phép lai AaBb × AaBb.',h:`tỉ lệ phần trăm số cá thể con ${q}`,a:p,u:'%',w:[56.25,6.25,37.5,25,18.75,12.5].filter(z=>z!==p),...(ng4(p)&&String(p).length<=4?{}:{tr:1}),s:`Tỉ lệ: ${t} = ${so(p)}%.`}}],
  f16:['VD',r=>{const N=r.int(3,30)*160,[q,k]=r.pick([['hạt vàng, trơn',9],['hạt vàng, nhăn',3],['hạt xanh, trơn',3],['hạt xanh, nhăn',1]]);return{d:`Ở đậu Hà Lan, hạt vàng trội hoàn toàn so với hạt xanh, hạt trơn trội hoàn toàn so với hạt nhăn, hai cặp gene phân li độc lập. Cho F<sub>1</sub> dị hợp hai cặp gene tự thụ phấn thu được ${so(N)} hạt F<sub>2</sub>.`,h:`theo lí thuyết, số ${q} ở F<sub>2</sub>`,a:N*k/16,u:'hạt',w:[N/4,N/2,N*(k===9?3:9)/16,N*(k===1?3:1)/16],s:`F<sub>2</sub> phân li 9 : 3 : 3 : 1, ${q} chiếm ${k}/16: ${k}/16 · ${so(N)} = ${so(N*k/16)} hạt.`}}]
});
DB(37,{lp:['VD',r=>{const [n,T,L,c,loai]=r.pick(TT),k=r.int(0,1),N=r.int(10,40)*10;return{d:`Ở ${loai}, ${T} (allele ${c}) trội hoàn toàn so với ${L} (allele ${c.toLowerCase()}). Cho một cây ${T} lai phân tích, đời con thu được ${k?`${N} cây ${T} và ${N} cây ${L}`:`${2*N} cây đều ${T}`}.`,i:[[`Cây ${T} đem lai có kiểu gene ${KG(c,k?1:2)}.`,`Cây ${T} đem lai có kiểu gene ${KG(c,k?2:1)}.`,k?`Đời con phân li 1 : 1 nên cây đem lai dị hợp.`:'Đời con đồng tính trội nên cây đem lai đồng hợp.'],[`Cây còn lại trong phép lai có kiểu hình ${L}.`,`Cây còn lại trong phép lai có kiểu hình ${T}.`,'Lai phân tích là lai với cơ thể mang tính trạng lặn.'],[`Các cây ${T} ở đời con có kiểu gene ${KG(c,1)}.`,`Các cây ${T} ở đời con có kiểu gene ${KG(c,2)}.`,`Chúng nhận allele ${c.toLowerCase()} từ cây ${L}.`],[`Nếu cho cây ${T} ở đời con tự thụ phấn thì thế hệ sau có cả ${T} và ${L}.`,`Nếu cho cây ${T} ở đời con tự thụ phấn thì thế hệ sau chỉ có ${T}.`,`${KG(c,1)} tự thụ phấn cho 3 ${T} : 1 ${L}.`]]}}]});
TA(37,{
  sd:['VD',r=>{const [n,T,L,c,loai]=r.pick(TT);return{d:`Ở ${loai}, ${T} trội hoàn toàn so với ${L}. Cho cây ${T} thuần chủng lai với cây ${L} thu được F<sub>1</sub>, cho F<sub>1</sub> tự thụ phấn thu được F<sub>2</sub>.`,p:[['Quy ước gene và viết sơ đồ lai từ P đến F<sub>1</sub>.',[[`Quy ước: ${c}: ${T}; ${c.toLowerCase()}: ${L}.`,.25],[`P: ${KG(c,2)} × ${KG(c,0)}; G: ${c}; ${c.toLowerCase()}; F<sub>1</sub>: 100% ${KG(c,1)} (${T}).`,.25]]],['Viết sơ đồ lai từ F<sub>1</sub> đến F<sub>2</sub>, nêu tỉ lệ kiểu gene, kiểu hình ở F<sub>2</sub>.',[[`F<sub>1</sub> × F<sub>1</sub>: ${KG(c,1)} × ${KG(c,1)}; G: ${c}, ${c.toLowerCase()}; ${c}, ${c.toLowerCase()}. F<sub>2</sub>: 1 ${KG(c,2)} : 2 ${KG(c,1)} : 1 ${KG(c,0)}.`,.25],[`Tỉ lệ kiểu hình: 3 ${T} : 1 ${L}.`,.25]]]]}}],
  pt:['VDC',r=>{const [n,T,L,c,loai]=r.pick(TT);return{d:`Ở ${loai}, ${T} trội hoàn toàn so với ${L}. Một vườn ươm có cây ${T} nhưng chưa biết có thuần chủng hay không.`,p:[[`Trình bày cách xác định cây ${T} này có thuần chủng hay không.`,[[`Cho cây ${T} lai phân tích với cây ${L} (${KG(c,0)}).`,.25],[`Nếu đời con 100% ${T} thì cây đó thuần chủng (${KG(c,2)}); nếu đời con phân li 1 ${T} : 1 ${L} thì cây đó không thuần chủng (${KG(c,1)}).`,.25]]],['Viết sơ đồ lai của hai trường hợp.',[[`${KG(c,2)} × ${KG(c,0)} → 100% ${KG(c,1)} (${T}).`,.25],[`${KG(c,1)} × ${KG(c,0)} → 1 ${KG(c,1)} (${T}) : 1 ${KG(c,0)} (${L}).`,.25]]]]}}]
});
/* ---------------- Bài 38. Nucleic acid và gene ---------------- */
KP(38,'na','NB','nucleic acid và gene',[
  ['Nucleic acid gồm hai loại là DNA và RNA.','Nucleic acid gồm hai loại là protein và lipid.','Nucleic acid được cấu tạo từ C, H, O, N, P.'],
  ['DNA cấu tạo từ bốn loại đơn phân A, T, G, C.','DNA cấu tạo từ bốn loại đơn phân A, U, G, C.','Uracil (U) chỉ có ở RNA.'],
  ['DNA có cấu trúc xoắn kép gồm hai mạch polynucleotide song song, ngược chiều.','DNA có cấu trúc một mạch đơn duy nhất.','Mô hình do Watson và Crick đề xuất năm 1953.'],
  ['Trên DNA, A liên kết với T, G liên kết với C theo nguyên tắc bổ sung.','Trên DNA, A liên kết với G, T liên kết với C theo nguyên tắc bổ sung.','A – T bằng 2 liên kết hydrogen, G – C bằng 3 liên kết hydrogen.'],
  ['DNA có chức năng lưu giữ, bảo quản và truyền đạt thông tin di truyền.','DNA có chức năng dự trữ năng lượng cho tế bào.','Thông tin di truyền nằm ở trình tự nucleotide.'],
  ['RNA thường có cấu trúc một mạch, có đơn phân U thay cho T.','RNA thường có cấu trúc xoắn kép, có đơn phân T.','Bốn loại đơn phân của RNA: A, U, G, C.'],
  ['Gene là một đoạn của phân tử DNA mang thông tin mã hoá một sản phẩm nhất định.','Gene là một đoạn của phân tử protein.','Sản phẩm của gene là RNA hoặc chuỗi polypeptide.']]);
BG(38,'ar',['NB','TH'],{a:'Trong tế bào, # có chức năng nào sau đây?',b:'Loại phân tử nào sau đây có chức năng #?',c:'chức năng của các loại nucleic acid',p:'# có chức năng @'},[
  ['mRNA','truyền đạt thông tin di truyền, làm khuôn tổng hợp chuỗi polypeptide'],['tRNA','vận chuyển amino acid đến nơi tổng hợp protein'],['rRNA','cùng với protein cấu tạo nên ribosome'],['DNA','lưu giữ, bảo quản thông tin di truyền']]);
{
const BS={A:'T',T:'A',G:'C',C:'G'},MACH=r=>{for(;;){const m=Array.from({length:6},()=>r.pick(['A','T','G','C']));if(new Set(m).size>=3)return m}},v=m=>m.join('–');
NX(38,{bs:['TH',r=>{const m=MACH(r),b=m.map(x=>BS[x]);return{q:`Một đoạn mạch của phân tử DNA có trình tự nucleotide ${v(m)}. Trình tự nucleotide trên mạch bổ sung tương ứng là`,a:v(b)+'.',w:[v(m)+'.',v(b.map(x=>x==='T'?'U':x))+'.',v([...b].reverse())+'.',v(b.map(x=>x==='G'?'C':x==='C'?'G':x))+'.',v(m.map(x=>({A:'G',G:'A',T:'C',C:'T'})[x]))+'.'].filter(x=>x!==v(b)+'.'),s:`Theo nguyên tắc bổ sung: A – T, G – C. Mạch bổ sung: ${v(b)}.`}}]});
}
BT(38,{
  gc:[['TH','TH'],r=>{const N=r.int(8,30)*100,A=r.int(2,Math.floor(N/200)-1)*100,k=r.int(0,1);return{d:`Một gene có ${so(N)} nucleotide, trong đó có ${A} nucleotide loại A.`,h:`số nucleotide loại ${k?'T':'G'} của gene`,a:k?A:N/2-A,u:'',w:[N-A,k?N/2-A:A,N/2],s:k?`Theo nguyên tắc bổ sung: T = A = ${A}.`:`A + G = N/2 = ${so(N/2)} nên G = ${so(N/2)} − ${A} = ${so(N/2-A)}.`}}],
  pt:['VD',r=>{const a=r.pick([15,20,22,28,30,35]);return{d:`Trong một phân tử DNA, nucleotide loại A chiếm ${a}% tổng số nucleotide.`,h:'tỉ lệ phần trăm nucleotide loại C',a:50-a,u:'%',w:[a,100-a,100-2*a],s:`%A + %C = 50% nên %C = 50% − ${a}% = ${50-a}%.`}}],
  hd:['VDC',r=>{const A=r.int(2,9)*100,G=r.int(2,9)*100;return{d:`Một gene có ${A} nucleotide loại A và ${G} nucleotide loại G. Biết A liên kết với T bằng 2 liên kết hydrogen, G liên kết với C bằng 3 liên kết hydrogen.`,h:'số liên kết hydrogen của gene',a:2*A+3*G,u:'',w:[3*A+2*G===2*A+3*G?2*A+2*G+50:3*A+2*G,2*(A+G),A+G],s:`Số liên kết hydrogen: 2A + 3G = 2 · ${A} + 3 · ${G} = ${so(2*A+3*G)}.`}}],
  ck:['VD',r=>{const n=r.int(6,24)*10;return{d:`Một đoạn DNA có ${n} chu kì xoắn, mỗi chu kì xoắn dài 34 Å và gồm 10 cặp nucleotide.`,h:'tổng số nucleotide của đoạn DNA',a:n*20,u:'',w:[n*10,n*34,n*40],s:`Số cặp nucleotide: ${n} · 10 = ${so(n*10)}; số nucleotide: ${so(n*10)} · 2 = ${so(n*20)}.`}}]
});
DT(38,{ss:['TH','So sánh phân tử DNA và phân tử RNA.',[
  ['DNA thường gồm hai mạch, RNA thường gồm một mạch.','DNA gồm một mạch, RNA gồm hai mạch.','DNA có cấu trúc xoắn kép.'],
  ['DNA có đơn phân T, RNA có đơn phân U.','DNA có đơn phân U, RNA có đơn phân T.','U thay cho T ở RNA.'],
  ['Cả hai đều có cấu trúc đa phân, đơn phân là nucleotide.','Cả hai đều có đơn phân là amino acid.','Amino acid là đơn phân của protein.'],
  ['mRNA truyền đạt thông tin di truyền từ DNA đến ribosome.','mRNA vận chuyển amino acid đến ribosome.','Vận chuyển amino acid là chức năng của tRNA.']]]});
CTL(38,{ad:['VD','Xét nghiệm DNA được dùng để xác định quan hệ huyết thống, truy tìm tội phạm.',[
  ['Giải thích vì sao từ bốn loại nucleotide lại tạo ra được vô số phân tử DNA khác nhau.',[['Các phân tử DNA khác nhau về số lượng, thành phần các nucleotide.',.25],['Trình tự sắp xếp khác nhau của các nucleotide tạo ra vô số loại DNA.',.25]]],
  ['Vì sao có thể dùng DNA để xác định quan hệ huyết thống?',[['Hệ gene của mỗi cá thể có tính đặc trưng.',.25],['Con nhận một nửa DNA từ bố, một nửa từ mẹ nên có các đoạn DNA giống bố và giống mẹ.',.25]]]]],
  bt:['VDC','Một gene có 2 400 nucleotide, trong đó nucleotide loại A chiếm 20%.',[
  ['Tính số nucleotide mỗi loại của gene.',[['A = T = 2 400 · 20% = 480.',.25],['G = C = 2 400 : 2 − 480 = 720.',.25]]],
  ['Tính chiều dài của gene, biết mỗi chu kì xoắn gồm 10 cặp nucleotide và dài 34 Å.',[['Số cặp nucleotide: 1 200, số chu kì xoắn: 1 200 : 10 = 120.',.25],['Chiều dài: 120 · 34 = 4 080 Å.',.25]]]]]});
/* ---------------- Bài 39. Tái bản DNA và phiên mã tạo RNA ---------------- */
KP(39,'tb','NB','tái bản DNA và phiên mã',[
  ['Tái bản DNA tạo ra hai phân tử DNA giống nhau và giống DNA ban đầu.','Tái bản DNA tạo ra hai phân tử RNA giống nhau.','Tạo ra RNA là quá trình phiên mã.'],
  ['Trong tái bản DNA, cả hai mạch của DNA đều làm mạch khuôn.','Trong tái bản DNA, không có mạch nào làm khuôn.','Mỗi mạch khuôn tổng hợp một mạch mới bổ sung.'],
  ['Mỗi DNA con có một mạch của DNA mẹ và một mạch mới được tổng hợp.','Mỗi DNA con gồm hai mạch hoàn toàn mới.','Đây là nguyên tắc bán bảo toàn.'],
  ['Phiên mã là quá trình tổng hợp RNA dựa trên trình tự nucleotide của gene.','Phiên mã là quá trình tổng hợp protein dựa trên trình tự nucleotide của mRNA.','Tổng hợp protein từ mRNA là dịch mã.'],
  ['Trong phiên mã, chỉ một mạch của gene được dùng làm khuôn.','Trong phiên mã, cả hai mạch của gene cùng làm khuôn tạo một RNA.','RNA tổng hợp theo nguyên tắc bổ sung với mạch khuôn.'],
  ['Tái bản DNA giúp thông tin di truyền được truyền ổn định qua các thế hệ tế bào.','Tái bản DNA làm mất thông tin di truyền của tế bào.','Các tế bào con nhận DNA giống nhau.']]);
{
const PM={A:'U',T:'A',G:'C',C:'G'},v=m=>m.join('–'),MACH=r=>{for(;;){const m=Array.from({length:6},()=>r.pick(['A','T','G','C']));if(m.includes('A')&&m.includes('T')&&new Set(m).size>=3)return m}};
NX(39,{pm:['TH',r=>{const m=MACH(r),b=m.map(x=>PM[x]);return{q:`Một đoạn mạch khuôn của gene có trình tự ${v(m)}. Trình tự nucleotide của đoạn RNA được phiên mã từ mạch này là`,a:v(b)+'.',w:[v(b.map(x=>x==='U'?'T':x))+'.',v(m.map(x=>x==='T'?'U':x))+'.',v([...b].reverse())+'.',v(m)+'.',v(b.map(x=>x==='A'?'U':x==='U'?'A':x))+'.'].filter(x=>x!==v(b)+'.'),s:`Theo nguyên tắc bổ sung: A khuôn – U, T khuôn – A, G – C, C – G. RNA: ${v(b)}.`}}]});
}
BT(39,{
  sl:[['TH','TH'],r=>{const k=r.int(2,7);return{d:`Một phân tử DNA tái bản liên tiếp ${k} lần.`,h:'số phân tử DNA con được tạo thành',a:2**k,u:'',w:[2*k,2**(k+1),2**(k-1)],s:`2${sup(k)} = ${2**k} phân tử.`}}],
  mt:['VD',r=>{const N=r.int(5,30)*100,k=r.int(1,3);return{d:`Một gene có ${so(N)} nucleotide tái bản ${k===1?'một lần':`liên tiếp ${k} lần`}.`,h:'số nucleotide tự do môi trường cung cấp',a:N*(2**k-1),u:'',w:[N*2**k,N*(2**k+1),N*(2**k-1)/2],s:`${so(N)} · (2${sup(k)} − 1) = ${so(N*(2**k-1))}.`}}],
  ma:['VDC',r=>{const k=r.int(3,7);return{d:`Một phân tử DNA tái bản liên tiếp ${k} lần trong môi trường chỉ chứa các nucleotide mới.`,h:'số phân tử DNA con được cấu tạo hoàn toàn từ nucleotide mới',a:2**k-2,u:'',w:[2**k,2**k-1,2**(k-1)],s:`Tổng số DNA con: 2${sup(k)} = ${2**k}; có 2 phân tử chứa một mạch của DNA ban đầu nên còn ${2**k} − 2 = ${2**k-2}.`}}],
  rn:['TH',r=>{const N=r.int(6,30)*100;return{d:`Một gene ở vi khuẩn có ${so(N)} nucleotide phiên mã tạo ra một phân tử mRNA có chiều dài bằng gene.`,h:'số nucleotide của phân tử mRNA',a:N/2,u:'',w:[N,2*N,N/3],s:`mRNA chỉ gồm một mạch: ${so(N)} : 2 = ${so(N/2)}.`}}]
});
DT(39,{sd:['VD','Một gene có mạch khuôn chứa 200 A, 300 T, 400 G, 100 C. Gene phiên mã một lần tạo một phân tử mRNA có chiều dài bằng gene.',[
  ['mRNA có 200 nucleotide loại U.','mRNA có 300 nucleotide loại U.','U của mRNA bổ sung với A của mạch khuôn.'],
  ['mRNA có 300 nucleotide loại A.','mRNA có 200 nucleotide loại A.','A của mRNA bổ sung với T của mạch khuôn.'],
  ['mRNA có tổng số 1 000 nucleotide.','mRNA có tổng số 2 000 nucleotide.','200 + 300 + 400 + 100 = 1 000.'],
  ['mRNA không có nucleotide loại T.','mRNA có 300 nucleotide loại T.','RNA có U thay cho T.']]]});
CTL(39,{ss:['VD','Tái bản DNA và phiên mã đều diễn ra trong nhân tế bào nhân thực.',[
  ['Nêu hai điểm khác nhau giữa tái bản DNA và phiên mã.',[['Tái bản dùng cả hai mạch DNA làm khuôn; phiên mã chỉ dùng một mạch của gene.',.25],['Sản phẩm của tái bản là hai DNA; sản phẩm của phiên mã là RNA.',.25]]],
  ['Một đoạn mạch khuôn của gene có trình tự T–A–C–G–G–A–C–T–A. Viết trình tự mạch bổ sung của gene và trình tự đoạn mRNA được phiên mã.',[['Mạch bổ sung: A–T–G–C–C–T–G–A–T.',.25],['mRNA: A–U–G–C–C–U–G–A–U.',.25]]]]]});
/* ---------------- Bài 40. Dịch mã và mối quan hệ từ gene đến tính trạng ---------------- */
KP(40,'dm','NB','mã di truyền, dịch mã và mối quan hệ giữa gene và tính trạng',[
  ['Mã di truyền là mã bộ ba: ba nucleotide liền kề trên mRNA quy định một amino acid.','Mã di truyền là mã bộ hai: hai nucleotide liền kề quy định một amino acid.','Có 4³ = 64 bộ ba (codon).'],
  ['Trong 64 codon có 3 codon kết thúc không mã hoá amino acid.','Cả 64 codon đều mã hoá amino acid.','Ba codon kết thúc: UAA, UAG, UGA.'],
  ['Codon AUG là codon mở đầu và mã hoá methionine.','Codon AUG là codon kết thúc.','Dịch mã bắt đầu từ codon AUG.'],
  ['Dịch mã là quá trình tổng hợp chuỗi polypeptide dựa trên trình tự nucleotide của mRNA.','Dịch mã là quá trình tổng hợp mRNA dựa trên gene.','Tổng hợp mRNA là phiên mã.'],
  ['Dịch mã diễn ra tại ribosome.','Dịch mã diễn ra tại lục lạp của mọi tế bào.','Ribosome trượt trên mRNA, tRNA mang amino acid đến.'],
  ['Mối quan hệ giữa gene và tính trạng: gene (DNA) → mRNA → protein → tính trạng.','Mối quan hệ giữa gene và tính trạng: protein → mRNA → gene → tính trạng.','Trình tự nucleotide quy định trình tự amino acid của protein.'],
  ['Một amino acid có thể được mã hoá bởi nhiều codon khác nhau.','Mỗi amino acid chỉ được mã hoá bởi một codon duy nhất.','Có 61 codon mã hoá cho 20 loại amino acid.']]);
BT(40,{
  aa:['TH',r=>{const n=r.int(10,40)*10;return{d:`Vùng mã hoá của một phân tử mRNA có ${n} codon, kể cả codon mở đầu và codon kết thúc.`,h:'số amino acid trong chuỗi polypeptide vừa được tổng hợp (kể cả amino acid mở đầu)',a:n-1,u:'',w:[n,n-2,3*n],s:`Codon kết thúc không mã hoá amino acid: ${n} − 1 = ${n-1}.`}}],
  cd:['TH',r=>{const n=r.int(4,40)*15;return{d:`Vùng mã hoá của một phân tử mRNA có ${n} nucleotide.`,h:'số codon của vùng mã hoá',a:n/3,u:'',w:[n,n/6,2*n/3],s:`Mỗi codon gồm 3 nucleotide: ${n} : 3 = ${n/3}.`}}],
  ng:['VDC',r=>{const a=r.pick([99,149,199,249,299,399]);return{d:`Một chuỗi polypeptide vừa được tổng hợp có ${a} amino acid (kể cả amino acid mở đầu). Vùng mã hoá của gene ở vi khuẩn gồm các bộ ba liên tục, kể cả bộ ba kết thúc.`,h:'số nucleotide trên cả hai mạch của vùng mã hoá',a:(a+1)*6,u:'',w:[a*6,(a+1)*3,a*3],s:`Số codon: ${a} + 1 = ${a+1}; mRNA có ${(a+1)*3} nucleotide; gene có ${(a+1)*3} · 2 = ${so((a+1)*6)} nucleotide.`}}]
});
CH(40,{
  bc:['TH',[
    ['Bốn loại nucleotide tạo ra được bao nhiêu loại codon khác nhau?','64',['16','20','4'],'Mỗi codon gồm 3 nucleotide: 4³ = 64.'],
    ['Phân tử nào sau đây mang amino acid đến ribosome trong quá trình dịch mã?','tRNA',['mRNA','rRNA','DNA'],'Mỗi tRNA mang một amino acid và có bộ ba đối mã.'],
    ['Quá trình nào sau đây tạo ra sản phẩm là chuỗi polypeptide?','dịch mã',['tái bản DNA','phiên mã','nguyên phân'],'Chuỗi polypeptide là thành phần của protein.'],
    ['Trình tự nào sau đây trên mRNA làm kết thúc quá trình dịch mã?','UAA',['AUG','UUU','GGG'],'Ba codon kết thúc là UAA, UAG, UGA.']]],
  vd:['VD',[
    ['Biết các codon: AUG – Met, UUU – Phe, GGC – Gly, AAA – Lys. Đoạn mRNA AUG–GGC–UUU–AAA quy định trình tự amino acid là','Met – Gly – Phe – Lys',['Met – Phe – Gly – Lys','Lys – Phe – Gly – Met','Met – Gly – Lys – Phe'],'Đọc lần lượt từng codon từ trái sang phải.'],
    ['Hai người có trình tự nucleotide ở một gene khác nhau nhưng protein tạo ra vẫn giống nhau. Điều này có thể giải thích là do','nhiều codon khác nhau cùng mã hoá một amino acid',['gene không quy định protein','protein quy định ngược lại gene','mRNA không cần cho dịch mã'],'Mã di truyền có tính thoái hoá.']]]
});
DT(40,{gt:['TH','Cho sơ đồ: Gene (DNA) → (1) → mRNA → (2) → Protein → Tính trạng.',[
  ['Quá trình (1) là phiên mã.','Quá trình (1) là dịch mã.','Từ gene tạo mRNA.'],
  ['Quá trình (2) diễn ra ở ribosome.','Quá trình (2) diễn ra trong nhân, tạo ra DNA mới.','Quá trình (2) là dịch mã.'],
  ['Thay đổi trình tự nucleotide của gene có thể làm thay đổi tính trạng.','Thay đổi trình tự nucleotide của gene không bao giờ làm thay đổi tính trạng.','Gene thay đổi có thể làm protein thay đổi.'],
  ['Môi trường cũng có thể ảnh hưởng đến sự biểu hiện của tính trạng.','Môi trường không có ảnh hưởng gì đến sự biểu hiện của tính trạng.','Tính trạng là kết quả tương tác giữa gene và môi trường.']]]});
CTL(40,{qh:['VD','Một đoạn mRNA có trình tự: AUG–CCA–UUU–GGC–UAA.',[
  ['Đoạn mRNA này có bao nhiêu codon? Chuỗi polypeptide tương ứng có bao nhiêu amino acid? Vì sao?',[['Có 5 codon.',.25],['Có 4 amino acid vì UAA là codon kết thúc, không mã hoá amino acid.',.25]]],
  ['Trình bày mối quan hệ giữa gene và tính trạng.',[['Trình tự nucleotide của gene quy định trình tự nucleotide của mRNA, từ đó quy định trình tự amino acid của protein.',.25],['Protein tham gia cấu trúc, hoạt động của tế bào và biểu hiện thành tính trạng.',.25]]]]]});
/* ---------------- Bài 41. Đột biến gene ---------------- */
KP(41,'db','NB','đột biến gene',[
  ['Đột biến gene là những biến đổi trong cấu trúc của gene.','Đột biến gene là sự thay đổi số lượng nhiễm sắc thể.','Thay đổi số lượng nhiễm sắc thể là đột biến nhiễm sắc thể.'],
  ['Đột biến điểm chỉ liên quan đến một cặp nucleotide.','Đột biến điểm liên quan đến toàn bộ nhiễm sắc thể.','Gồm: mất, thêm, thay thế một cặp nucleotide.'],
  ['Đột biến gene có thể có lợi, có hại hoặc trung tính.','Mọi đột biến gene đều có hại.','Tuỳ thuộc tổ hợp gene và điều kiện môi trường.'],
  ['Đột biến gene tạo ra các allele mới, góp phần tạo nên đa dạng sinh học.','Đột biến gene làm mọi cá thể trong loài giống hệt nhau.','Đột biến cung cấp nguyên liệu cho tiến hoá và chọn giống.'],
  ['Tia phóng xạ, một số hoá chất độc hại có thể gây đột biến gene.','Ăn nhiều rau xanh là nguyên nhân chính gây đột biến gene.','Đây là các tác nhân đột biến của môi trường.'],
  ['Bệnh hồng cầu hình liềm ở người do đột biến gene gây ra.','Bệnh hồng cầu hình liềm ở người do thiếu sắt trong thức ăn.','Do thay thế một cặp T – A bằng một cặp A – T.']]);
NX(41,{dg:['TH',r=>{const S=Array.from({length:7},()=>r.pick(['A','T','G','C'])),i=r.int(2,4),k=r.int(0,2),B=x=>({A:'T',T:'A',G:'C',C:'G'})[x],D=S.slice();if(k===0)D.splice(i,1);else if(k===1)D.splice(i,0,r.pick(['A','T','G','C']));else D[i]=r.pick(['A','T','G','C'].filter(x=>x!==S[i]));const v=m=>m.join(''),A=['Mất một cặp nucleotide.','Thêm một cặp nucleotide.','Thay thế một cặp nucleotide.'];return{q:`Một đoạn mạch của gene ban đầu có trình tự ${v(S)}, sau đột biến là ${v(D)}. Đây là dạng đột biến nào sau đây?`,a:A[k],w:[...A.filter((x,j)=>j!==k),'Mất hai cặp nucleotide.'],s:`Trước đột biến có ${S.length} nucleotide trên mạch, sau đột biến có ${D.length}: ${A[k].toLowerCase()}`}}]});
BT(41,{
  hd:['VDC',r=>{const H=r.int(20,38)*100,[t,d]=r.pick([['mất một cặp A – T',-2],['mất một cặp G – C',-3],['thêm một cặp A – T',2],['thêm một cặp G – C',3],['thay thế một cặp A – T bằng một cặp G – C',1],['thay thế một cặp G – C bằng một cặp A – T',-1]]);return{d:`Một gene có ${so(H)} liên kết hydrogen bị đột biến ${t}. Biết A – T có 2 liên kết hydrogen, G – C có 3 liên kết hydrogen.`,h:'số liên kết hydrogen của gene đột biến',a:H+d,u:'',am:0,s:`${so(H)} ${d>0?'+':MINUS} ${Math.abs(d)} = ${so(H+d)}.`}},'tln'],
  nu:['VD',r=>{const N=r.int(12,30)*100,[t,d]=r.pick([['mất một cặp nucleotide',-2],['thêm một cặp nucleotide',2],['thay thế một cặp nucleotide này bằng một cặp nucleotide khác',0]]);return{d:`Một gene có ${so(N)} nucleotide bị đột biến ${t}.`,h:'tổng số nucleotide của gene đột biến',a:N+d,u:'',s:d?`Một cặp gồm 2 nucleotide: ${so(N)} ${d>0?'+':MINUS} 2 = ${so(N+d)}.`:`Thay thế cặp này bằng cặp khác không làm thay đổi tổng số nucleotide: ${so(N)}.`}},'tln']
});
CH(41,{ud:['VD',[
  ['Khi chụp X-quang, nhân viên y tế phải đứng sau tấm chắn chì vì','tia X có thể gây đột biến gene, ảnh hưởng sức khoẻ',['tia X làm da đen hơn','tia X gây ồn','tia X làm mờ ảnh chụp'],'Tia X là tác nhân gây đột biến.'],
  ['Đột biến gene thường có hại cho bản thân sinh vật vì','phá vỡ sự hài hoà của kiểu gene đã được chọn lọc lâu đời',['luôn làm tăng số lượng gene','luôn tạo ra tính trạng trội có lợi','làm sinh vật không cần thức ăn'],'Tuy nhiên có những đột biến có lợi trong điều kiện nhất định.']]]});
CTL(41,{yn:['TH','Giống ngô ngọt, một số giống lúa năng suất cao được tạo ra nhờ đột biến gene.',[
  ['Đột biến gene là gì? Kể tên ba dạng đột biến điểm.',[['Là những biến đổi trong cấu trúc của gene.',.25],['Mất một cặp, thêm một cặp, thay thế một cặp nucleotide.',.25]]],
  ['Nêu một ý nghĩa và một tác hại của đột biến gene.',[['Ý nghĩa: tạo allele mới, làm tăng đa dạng sinh học, là nguyên liệu cho chọn giống.',.25],['Tác hại: có thể gây bệnh, tật di truyền, ví dụ bệnh hồng cầu hình liềm, bạch tạng.',.25]]]]]});
}
