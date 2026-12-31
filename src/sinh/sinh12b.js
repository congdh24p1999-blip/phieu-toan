/* ================================================================
   Sinh học 12 – Các quy luật di truyền, đột biến nhiễm sắc thể (Bài 8 – 14), Chương 3 (Bài 15 – 17), Chương 4. Di truyền quần thể (Bài 18), SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=12;
{
const i_=s=>`<i>${s}</i>`,Xg=(...a)=>a.map(c=>c==='Y'?'Y':`X<sup>${c}</sup>`).join(''),LK=(a,b)=>`<i>${a}</i>/<i>${b}</i>`;
const giao=g=>[g[0],g[1]],lai1=(p,q)=>{const o={};for(const a of giao(p))for(const b of giao(q)){const k=[a,b].sort().join('');o[k]=(o[k]||0)+.25}return o};
const troi=(p,q)=>Object.entries(lai1(p,q)).reduce((s,[k,v])=>s+(k[0]<'a'?v:0),0);
const LOC=['A','B','D'],kg=(c,t)=>({2:c+c,1:c+c.toLowerCase(),0:c.toLowerCase().repeat(2)}[t]);
const ps=(a,b)=>{const g=(x,y)=>y?g(y,x%y):x,d=g(a,b);return`${a/d}/${b/d}`};
/* ---------------- Bài 8. Học thuyết di truyền Mendel ---------------- */
KP(8,'p','NB','học thuyết di truyền Mendel',[
  ['Mỗi tính trạng do một cặp nhân tố di truyền quy định.','Mỗi tính trạng do một nhân tố di truyền duy nhất quy định.','Trong tế bào sinh dưỡng, nhân tố di truyền tồn tại thành cặp.'],
  ['Khi giảm phân, các allele của một cặp phân li đồng đều về các giao tử.','Khi giảm phân, cả hai allele của một cặp cùng đi về một giao tử.','Mỗi giao tử chỉ chứa một allele của cặp.'],
  ['Phép lai phân tích là lai cá thể mang tính trạng trội với cá thể mang tính trạng lặn.','Phép lai phân tích là lai hai cá thể cùng mang tính trạng trội.','Dùng để xác định kiểu gene của cá thể mang tính trạng trội.'],
  ['Các cặp gene nằm trên các cặp nhiễm sắc thể khác nhau phân li độc lập.','Các cặp gene nằm trên cùng một nhiễm sắc thể luôn phân li độc lập.','Gene trên cùng một nhiễm sắc thể di truyền liên kết.'],
  ['Mendel dùng toán xác suất để phân tích kết quả lai.','Mendel chỉ quan sát, không thống kê kết quả lai.','Nhờ đó ông tìm ra các quy luật di truyền.'],
  ['Biến dị tổ hợp xuất hiện do sự tổ hợp lại các gene của bố mẹ.','Biến dị tổ hợp xuất hiện do đột biến gene.','Đời con có kiểu hình khác bố mẹ.'],
  ['Cơ sở tế bào học của quy luật phân li là sự phân li của cặp nhiễm sắc thể tương đồng trong giảm phân.','Cơ sở tế bào học của quy luật phân li là sự nhân đôi nhiễm sắc thể trong nguyên phân.','Các allele nằm trên cặp nhiễm sắc thể tương đồng.']]);
BG(8,'b',['NB','TH'],{a:'Trội lặn hoàn toàn, phép lai # cho đời con có tỉ lệ kiểu hình',b:'Trội lặn hoàn toàn, phép lai nào sau đây cho đời con có tỉ lệ kiểu hình #?',c:'tỉ lệ kiểu hình của các phép lai một cặp tính trạng và hai cặp tính trạng',p:'Phép lai # cho tỉ lệ kiểu hình @'},[
  ['Aa × Aa','3 : 1'],['Aa × <i>aa</i>','1 : 1'],['AaBb × AaBb (phân li độc lập)','9 : 3 : 3 : 1'],['AaBb × <i>aabb</i> (phân li độc lập)','1 : 1 : 1 : 1'],['AaBb × Aabb (phân li độc lập)','3 : 3 : 1 : 1']]);
CH(8,{
  q1:['TH',[
    ['Để xác định cây hoa đỏ (trội) có thuần chủng hay không, cách đơn giản là','cho cây lai phân tích hoặc tự thụ phấn',['quan sát màu hoa kĩ hơn','đo chiều cao cây','đếm số cánh hoa'],'Đời con phân tính thì cây không thuần chủng.'],
    ['Điều kiện để hai cặp gene phân li độc lập là','nằm trên hai cặp nhiễm sắc thể khác nhau',['cùng nằm trên một nhiễm sắc thể','nằm trong ti thể','cùng quy định một tính trạng'],'Các cặp nhiễm sắc thể phân li độc lập trong giảm phân.'],
    ['Lí do Mendel chọn đậu Hà Lan làm đối tượng nghiên cứu là','tự thụ phấn nghiêm ngặt, có nhiều tính trạng tương phản, vòng đời ngắn',['cây có nhiều nhiễm sắc thể','cây sống lâu năm','hoa chỉ thụ phấn nhờ gió'],'Dễ tạo dòng thuần và theo dõi tính trạng.']]],
  q2:['VD',[
    ['Bố mẹ đều có da bình thường sinh con đầu bị bạch tạng (do allele lặn trên nhiễm sắc thể thường). Xác suất sinh con tiếp theo bị bệnh là','1/4',['1/2','3/4','0'],'Bố mẹ đều có kiểu gene Aa.'],
    ['Lai hai cây đều hoa đỏ thu được 302 cây hoa đỏ, 98 cây hoa trắng. Kiểu gene của bố mẹ là','Aa × Aa',['AA × Aa','Aa × <i>aa</i>','AA × <i>aa</i>'],'Tỉ lệ xấp xỉ 3 : 1.'],
    ['Lai cây thân cao với cây thân thấp thu được 50% cây cao, 50% cây thấp. Kiểu gene của bố mẹ là','Aa × <i>aa</i>',['AA × <i>aa</i>','Aa × Aa','<i>aa</i> × <i>aa</i>'],'Đây là kết quả của phép lai phân tích cá thể dị hợp.']]]});
BT(8,{
  n1:[['TH','TH'],r=>{const t=r.shuffle([1,1,1,0,2]).slice(0,4),L=['A','B','D','E'],n=t.filter(x=>x===1).length;return{d:`Các cặp gene phân li độc lập, không xảy ra đột biến. Một cơ thể có kiểu gene ${i_(L.map((c,i)=>kg(c,t[i])).join(''))}.`,h:'số loại giao tử tối đa cơ thể này tạo ra',a:2**n,u:'loại',w:[2*n===2**n?16:2*n,2**(n+1),2**(n-1)||3],s:`Có ${n} cặp gene dị hợp nên có 2${sup(n)} = ${2**n} loại giao tử.`}}],
  n2:[['VD','VD'],r=>{for(;;){const P=LOC.slice(0,2+r.int(0,1)).map(c=>r.pick([[1,1],[1,0],[1,1],[1,2]]).map(t=>kg(c,t))),pr=P.map(([x,y])=>troi(x,y)),v=pr.reduce((a,b)=>a*b,1),V=lam(v*100,2);if(v===1||V%1&&String(V).length>4)continue;const n=P.length;return{d:`Mỗi gene quy định một tính trạng, trội hoàn toàn, các gene phân li độc lập. Phép lai: ${i_(P.map(p=>p[0]).join(''))} × ${i_(P.map(p=>p[1]).join(''))}.`,h:`tỉ lệ cá thể mang kiểu hình trội về cả ${n} tính trạng ở đời con (tính theo %)`,a:V,u:'%',w:[100-V,V/2,lam(v*75,2)],s:`${P.map((p,i)=>`${i_(p[0])} × ${i_(p[1])} cho ${so(pr[i]*100)}% trội`).join('; ')}. Tỉ lệ: ${pr.map(x=>so(x)).join(' · ')} = ${so(v)} = ${so(V)}%.`,tr:null}}}],
  n3:[['VD','VD'],r=>{const P=LOC.map(c=>r.pick([[1,1],[1,0],[1,2],[1,1]])),K=P.map(([a,b])=>a===1&&b===1?3:2),H=P.map(([a,b])=>b===2?1:2),kh=r.int(0,1),v=(kh?H:K).reduce((a,b)=>a*b,1);return{d:`Các gene phân li độc lập, trội lặn hoàn toàn. Phép lai: ${i_(P.map((p,i)=>kg(LOC[i],p[0])).join(''))} × ${i_(P.map((p,i)=>kg(LOC[i],p[1])).join(''))}.`,h:kh?'số loại kiểu hình tối đa ở đời con':'số loại kiểu gene tối đa ở đời con',a:v,u:'loại',w:[(kh?K:H).reduce((a,b)=>a*b,1),v*2,v+3],s:`${kh?'Số loại kiểu hình':'Số loại kiểu gene'}: ${(kh?H:K).join(' · ')} = ${v}.`}}],
  n4:['VDC',r=>{const k=r.pick([1,2]),v=k===1?3*.25*.75**2:3*.0625*.75;return{d:'Ở người, bệnh bạch tạng do allele lặn a trên nhiễm sắc thể thường quy định. Một cặp vợ chồng đều có kiểu gene Aa dự định sinh 3 con.',h:`xác suất để có đúng ${k} con bị bệnh (làm tròn đến hàng phần trăm của 1)`,a:lam(v,2),u:'',w:[.25,.75,lam(v/3,2)],s:`Mỗi con bị bệnh với xác suất 1/4. Xác suất: 3 · ${k===1?'1/4 · (3/4)<sup>2</sup>':'(1/4)<sup>2</sup> · 3/4'} ≈ ${so(lam(v,2))}.`}}],
  n5:['VDC',r=>{const g=r.pick([['A_bb',3/16,'3 : 16'],['A_B_',9/16]]),c=g[0]==='A_bb'?[1,3]:[1,9];return{d:`Ở đậu Hà Lan, A quy định thân cao, a quy định thân thấp; B quy định hoa đỏ, b quy định hoa trắng; hai cặp gene phân li độc lập. Cho cây AaBb tự thụ phấn được F1. Lấy ngẫu nhiên một cây thân cao, hoa ${g[0]==='A_bb'?'trắng':'đỏ'} ở F1.`,h:'xác suất để cây này thuần chủng (làm tròn đến hàng phần trăm của 1)',a:lam(c[0]/c[1],2),u:'',w:[lam(c[0]/16,2),lam(g[1],2),lam(1-c[0]/c[1],2)],s:g[0]==='A_bb'?`Trong 3/16 cây A–bb có 1/16 cây AAbb. Xác suất: 1/3 ≈ 0,33.`:`Trong 9/16 cây A–B– có 1/16 cây AABB. Xác suất: 1/9 ≈ 0,11.`}}]});
DB(8,{d1:['VD',r=>{const k=r.pick([1,2,3]),N=16*r.pick([20,25,30,40]),a=N*9/16,b=N*3/16,d=N/16;return{d:`Ở một loài thực vật, lai cây thân cao, quả tròn thuần chủng với cây thân thấp, quả dài được F1 toàn cây thân cao, quả tròn. Cho F1 tự thụ phấn được F2 gồm ${so(a)} cây cao, tròn; ${b} cây cao, dài; ${b} cây thấp, tròn; ${d} cây thấp, dài.`,i:[
  ['Thân cao, quả tròn là các tính trạng trội.','Thân thấp, quả dài là các tính trạng trội.','F1 chỉ biểu hiện thân cao, quả tròn.'],
  ['Hai cặp gene phân li độc lập.','Hai cặp gene liên kết hoàn toàn.','F2 có tỉ lệ 9 : 3 : 3 : 1.'],
  ['Trong số cây thân cao, quả dài ở F2, cây thuần chủng chiếm 1/3.','Trong số cây thân cao, quả dài ở F2, cây thuần chủng chiếm 2/3.','1 AAbb : 2 Aabb.'],
  ['Cho F1 lai phân tích, đời con có 4 loại kiểu hình với tỉ lệ bằng nhau.','Cho F1 lai phân tích, đời con có 2 loại kiểu hình.','AaBb × <i>aabb</i> cho tỉ lệ 1 : 1 : 1 : 1.']]}}],
 d2:['TH',r=>({d:`Sơ đồ phả hệ về bệnh do một gene có hai allele quy định:${hinhPhaHe({n:[[1,0,'nam',0,1],[1,2,'nữ',0,2],[2,0,'nữ',1,3],[2,1,'nam',0,4],[2,2,'nữ',0,5]],c:[[0,1,[2,3,4]]],benh:'bị bệnh'})}`,i:[
  ['Allele gây bệnh là allele lặn.','Allele gây bệnh là allele trội.','Bố mẹ I-1, I-2 bình thường sinh con II-3 bị bệnh.'],
  ['Gene gây bệnh nằm trên nhiễm sắc thể thường.','Gene gây bệnh nằm trên vùng không tương đồng của nhiễm sắc thể X.','Nếu nằm trên X thì con gái bị bệnh phải có bố bị bệnh.'],
  ['Người I-1 và I-2 đều có kiểu gene dị hợp.','Người I-1 và I-2 đều có kiểu gene đồng hợp trội.','Cả hai đều truyền allele bệnh cho II-3.'],
  ['Xác suất người II-4 mang allele gây bệnh là 2/3.','Xác suất người II-4 mang allele gây bệnh là 1/4.','Trong số con bình thường: 1 AA : 2 Aa.']]})]});
CTL(8,{t1:['VD','Ở cà chua, quả đỏ trội hoàn toàn so với quả vàng, gene nằm trên nhiễm sắc thể thường.',[
  ['Cho cây quả đỏ dị hợp tự thụ phấn. Xác định tỉ lệ kiểu gene, kiểu hình ở đời con.',[['Tỉ lệ kiểu gene: 1 AA : 2 Aa : 1 aa.',.25],['Tỉ lệ kiểu hình: 3 quả đỏ : 1 quả vàng.',.25]]],
  ['Trình bày cách xác định một cây quả đỏ có thuần chủng hay không.',[['Lai phân tích: cho cây quả đỏ lai với cây quả vàng (hoặc cho tự thụ phấn).',.25],['Nếu đời con toàn quả đỏ thì cây thuần chủng; nếu có quả vàng thì cây dị hợp.',.25]]]]]});
/* ---------------- Bài 9. Mở rộng học thuyết Mendel ---------------- */
KP(9,'p','NB','mở rộng học thuyết Mendel',[
  ['Trội không hoàn toàn là kiểu hình của cá thể dị hợp ở mức trung gian giữa hai dạng đồng hợp.','Trội không hoàn toàn là kiểu hình của cá thể dị hợp giống hệt dạng đồng hợp trội.','Ví dụ: hoa đỏ × hoa trắng cho hoa hồng.'],
  ['Đồng trội là hai allele cùng biểu hiện ở cá thể dị hợp.','Đồng trội là chỉ một allele biểu hiện ở cá thể dị hợp.','Ví dụ: nhóm máu AB.'],
  ['Hệ nhóm máu ABO ở người do một gene có 3 allele quy định.','Hệ nhóm máu ABO ở người do 3 gene khác nhau quy định.','Các allele I<sup>A</sup>, I<sup>B</sup>, i.'],
  ['Tương tác gene thực chất là sự tương tác giữa sản phẩm của các gene.','Tương tác gene là các gene dính vào nhau trên nhiễm sắc thể.','Protein của các gene cùng tham gia tạo kiểu hình.'],
  ['Gene đa hiệu là một gene ảnh hưởng đến nhiều tính trạng.','Gene đa hiệu là nhiều gene cùng quy định một tính trạng.','Ví dụ: allele Hb<sup>S</sup> gây nhiều rối loạn.'],
  ['Tính trạng số lượng thường do nhiều gene tương tác cộng gộp.','Tính trạng số lượng luôn do một gene quy định.','Ví dụ: màu da, chiều cao ở người.'],
  ['Các cặp gene tương tác vẫn có thể phân li độc lập với nhau.','Các cặp gene tương tác không tuân theo sự phân li khi giảm phân.','Chỉ tỉ lệ kiểu hình thay đổi, ví dụ 9 : 7.']]);
BG(9,'b',['TH','VD'],{a:'Người nhóm máu # có thể có kiểu gene',b:'Kiểu gene “#” quy định nhóm máu nào?',c:'kiểu gene quy định nhóm máu ABO',p:'Người nhóm máu # có kiểu gene @'},[
  ['A','I<sup>A</sup>I<sup>A</sup> hoặc I<sup>A</sup>i'],['B','I<sup>B</sup>I<sup>B</sup> hoặc I<sup>B</sup>i'],['AB','I<sup>A</sup>I<sup>B</sup>'],['O','<i>ii</i>']]);
BG(9,'c',['TH','VD'],{a:'Tỉ lệ kiểu hình ở đời con của phép lai # là',b:'Tỉ lệ kiểu hình # ở đời con là kết quả của phép lai nào sau đây?',c:'tỉ lệ kiểu hình khi có trội không hoàn toàn, tương tác gene',p:'Phép lai # cho tỉ lệ kiểu hình @'},[
  ['Aa × Aa, trội không hoàn toàn','1 : 2 : 1'],['Aa × Aa, trội hoàn toàn','3 : 1'],['AaBb × AaBb, chỉ kiểu gene A–B– có hoa đỏ, còn lại hoa trắng','9 : 7'],['AaBb × AaBb, chỉ kiểu gene <i>aabb</i> có hạt trắng, còn lại hạt đỏ','15 : 1'],['AaBb × <i>aabb</i>, chỉ kiểu gene A–B– có hoa đỏ, còn lại hoa trắng','1 : 3']]);
CH(9,{
  q1:['VD',[
    ['Mẹ nhóm máu O, con nhóm máu A. Người bố <b>không thể</b> có nhóm máu','B',['A','AB','A hoặc AB'].slice(0,2).concat(['không xác định được']),'Con nhận i từ mẹ nên phải nhận I<sup>A</sup> từ bố.'],
    ['Bố nhóm máu AB, mẹ nhóm máu O. Con của họ có thể có nhóm máu','A hoặc B',['AB hoặc O','chỉ AB','chỉ O'],'I<sup>A</sup>I<sup>B</sup> × ii cho I<sup>A</sup>i và I<sup>B</sup>i.'],
    ['Ở hoa phấn, lai cây hoa hồng với cây hoa hồng được 25% đỏ, 50% hồng, 25% trắng. Muốn đời con toàn hoa hồng phải lai','cây hoa đỏ với cây hoa trắng',['cây hoa hồng với cây hoa hồng','cây hoa hồng với cây hoa đỏ','cây hoa hồng với cây hoa trắng'],'AA × <i>aa</i> cho 100% Aa.'],
    ['Lai hai dòng hoa trắng thuần chủng được F1 toàn hoa đỏ, F2 có 9 đỏ : 7 trắng. Màu hoa do','hai cặp gene tương tác bổ sung quy định',['một gene có hai allele trội lặn hoàn toàn quy định','một gene đồng trội quy định','gene trong ti thể quy định'],'F2 có 16 tổ hợp nên F1 dị hợp hai cặp gene.']]],
  q2:['TH',[
    ['Trong một quần thể, một gene có nhiều allele thì mỗi cơ thể lưỡng bội bình thường mang tối đa','2 allele của gene đó',['tất cả các allele của gene đó','1 allele của gene đó','4 allele của gene đó'],'Gene nằm trên cặp nhiễm sắc thể tương đồng.'],
    ['Màu da người do nhiều gene quy định theo kiểu cộng gộp nên','có nhiều mức độ đậm nhạt khác nhau',['chỉ có hai màu da','con luôn giống hệt bố','không chịu ảnh hưởng của môi trường'],'Càng nhiều gene thì càng nhiều kiểu hình trung gian.'],
    ['Allele Hb<sup>S</sup> gây hồng cầu hình liềm, dẫn đến đau khớp, tổn thương não, suy thận. Đây là ví dụ về','gene đa hiệu',['tương tác cộng gộp','đồng trội','trội không hoàn toàn'],'Một gene ảnh hưởng đến nhiều tính trạng.']]]});
BT(9,{
  n1:[['TH','TH'],r=>{const n=r.int(3,6);return{d:`Trong quần thể lưỡng bội, một gene trên nhiễm sắc thể thường có ${n} allele.`,h:'số loại kiểu gene tối đa về gene này',a:n*(n+1)/2,u:'loại',w:[n*n,2*n,n*(n-1)/2],s:`${n}(${n} + 1) : 2 = ${n*(n+1)/2} loại.`}}],
  n2:[['VD','VD'],r=>{const T=r.pick([['A–B– có hoa đỏ, các kiểu gene còn lại có hoa trắng','hoa trắng',7,'3 A–bb + 3 aaB– + 1 aabb'],['A–B– có hoa đỏ, các kiểu gene còn lại có hoa trắng','hoa đỏ',9,'9 A–B–'],['A–B– quả dẹt, A–bb và aaB– quả tròn, aabb quả dài','quả tròn',6,'3 A–bb + 3 aaB–']]),N=16*r.pick([10,20,25,30,40,50]);return{d:`Kiểu gene ${T[0]}; hai cặp gene phân li độc lập. Cho cây AaBb tự thụ phấn được ${so(N)} cây.`,h:`số cây có kiểu hình ${T[1]} theo lí thuyết`,a:N*T[2]/16,u:'cây',w:[N*3/4,N/4,N*(16-T[2])/16,N/16],s:`Tỉ lệ: ${T[3]} = ${T[2]}/16. Số cây: ${so(N)} · ${T[2]}/16 = ${so(N*T[2]/16)}.`}}],
  n3:['VDC',r=>{const base=r.pick([100,120,150]),d=r.pick([5,10]),k=r.int(1,5);return{d:`Chiều cao một loài cây do 3 cặp gene (A, a; B, b; D, d) phân li độc lập, tương tác cộng gộp. Mỗi allele trội làm cây cao thêm ${d} cm. Cây thấp nhất cao ${base} cm.`,h:`chiều cao của cây có ${k} allele trội`,a:base+k*d,u:'cm',w:[base+(k+1)*d,base+6*d-(k===5?10*d:0)+(k===6?d:0),base+(k-1)*d],s:`${base} + ${k} · ${d} = ${base+k*d} cm.`}}],
  n4:['VDC',r=>{const k=r.pick([1,2,3]),C=[1,6,15,20][k];return{d:'Chiều cao một loài cây do 3 cặp gene phân li độc lập, tương tác cộng gộp, mỗi allele trội làm cây cao thêm 5 cm. Cho cây dị hợp cả 3 cặp gene tự thụ phấn.',h:`tỉ lệ cây ở đời con mang đúng ${k} allele trội (tính theo %, làm tròn đến hàng phần mười)`,a:lam(C*100/64,1),u:'%',w:[lam(100/64,1),lam([1,3,3,1][k]*100/8,1),lam([6,15,20,15][k]*100/64,1)],s:`Số cách chọn ${k} allele trội trong 6 allele: ${C}. Tỉ lệ: ${C}/64 ≈ ${so(lam(C*100/64,1))}%.`}}]});
DB(9,{d1:['VD',r=>({d:'Ở một loài thực vật, màu hoa do hai cặp gene A, a và B, b phân li độc lập quy định. Sản phẩm của allele A chuyển chất trắng thành chất vàng, sản phẩm của allele B chuyển chất vàng thành chất đỏ; allele a, b không có chức năng. Cho cây dị hợp hai cặp gene tự thụ phấn.',i:[
  ['Cây có kiểu gene A–bb có hoa vàng.','Cây có kiểu gene A–bb có hoa trắng.','Có A nên tạo chất vàng, thiếu B nên không tạo chất đỏ.'],
  ['Cây có kiểu gene <i>aaB–</i> có hoa trắng.','Cây có kiểu gene <i>aaB–</i> có hoa đỏ.','Không có chất vàng để chuyển thành chất đỏ.'],
  ['Đời con có tỉ lệ 9 hoa đỏ : 3 hoa vàng : 4 hoa trắng.','Đời con có tỉ lệ 9 hoa đỏ : 7 hoa trắng.','4 hoa trắng gồm 3 aaB– và 1 aabb.'],
  ['Trong số cây hoa đỏ ở đời con, cây thuần chủng chiếm 1/9.','Trong số cây hoa đỏ ở đời con, cây thuần chủng chiếm 1/3.','1 AABB trong 9 A–B–.']]})],
 d2:['TH',r=>({d:'Trong một gia đình, bố nhóm máu A, mẹ nhóm máu B, con trai đầu nhóm máu O.',i:[
  ['Kiểu gene của bố là I<sup>A</sup>i.','Kiểu gene của bố là I<sup>A</sup>I<sup>A</sup>.','Con nhóm máu O nhận i từ cả bố và mẹ.'],
  ['Cặp vợ chồng này có thể sinh con nhóm máu AB.','Cặp vợ chồng này không thể sinh con nhóm máu AB.','I<sup>A</sup>i × I<sup>B</sup>i cho cả 4 nhóm máu.'],
  ['Xác suất sinh con nhóm máu O ở lần sinh tiếp theo là 25%.','Xác suất sinh con nhóm máu O ở lần sinh tiếp theo là 50%.','1/2 · 1/2 = 1/4.'],
  ['Allele I<sup>A</sup> và I<sup>B</sup> đồng trội với nhau.','Allele I<sup>A</sup> trội hoàn toàn so với I<sup>B</sup>.','Người I<sup>A</sup>I<sup>B</sup> có nhóm máu AB.']]})]});
CTL(9,{t1:['VD','Trên thực tế, nhiều tính trạng không tuân theo tỉ lệ 3 : 1 hay 9 : 3 : 3 : 1.',[
  ['Phân biệt trội không hoàn toàn và đồng trội, cho ví dụ.',[['Trội không hoàn toàn: dị hợp có kiểu hình trung gian, ví dụ hoa hồng ở hoa phấn.',.25],['Đồng trội: cả hai allele cùng biểu hiện, ví dụ nhóm máu AB.',.25]]],
  ['Bố nhóm máu AB, mẹ nhóm máu A có thể sinh con nhóm máu O không? Giải thích.',[['Không.',.25],['Con nhóm máu O có kiểu gene ii, phải nhận i từ cả bố và mẹ, trong khi bố I<sup>A</sup>I<sup>B</sup> không có allele i.',.25]]]]]});
/* ---------------- Bài 10. Di truyền giới tính và di truyền liên kết với giới tính ---------------- */
KP(10,'p','NB','di truyền giới tính và di truyền liên kết với giới tính',[
  ['Nhiễm sắc thể giới tính mang gene quy định giới tính và cả các gene khác.','Nhiễm sắc thể giới tính chỉ mang gene quy định giới tính.','Ví dụ: gene quy định màu mắt ở ruồi giấm nằm trên X.'],
  ['Ở người, nữ có cặp nhiễm sắc thể XX, nam có cặp XY.','Ở người, nữ có cặp nhiễm sắc thể XY, nam có cặp XX.','Ở chim, bướm: con đực ZZ, con cái ZW.'],
  ['Gene lặn trên X (vùng không tương đồng) di truyền chéo: bố truyền cho con gái, mẹ truyền cho con trai.','Gene lặn trên X (vùng không tương đồng) được bố truyền trực tiếp cho con trai.','Con trai nhận Y từ bố.'],
  ['Gene trên Y (vùng không tương đồng) di truyền thẳng từ bố cho con trai.','Gene trên Y (vùng không tương đồng) di truyền từ mẹ cho con gái.','Con gái không có Y.'],
  ['Khi gene liên kết với giới tính, kết quả lai thuận và lai nghịch thường khác nhau.','Khi gene liên kết với giới tính, kết quả lai thuận và lai nghịch luôn giống nhau.','Tỉ lệ kiểu hình ở hai giới cũng khác nhau.'],
  ['Morgan phát hiện di truyền liên kết với giới tính nhờ nghiên cứu ruồi giấm.','Mendel phát hiện di truyền liên kết với giới tính nhờ nghiên cứu đậu Hà Lan.','Tính trạng màu mắt đỏ, mắt trắng.'],
  ['Ở một số loài bò sát, nhiệt độ ấp trứng ảnh hưởng đến giới tính.','Ở mọi loài, giới tính chỉ do nhiễm sắc thể quyết định.','Ví dụ: rùa biển, cá sấu.']]);
BG(10,'b',['TH','VD'],{a:'Cặp nhiễm sắc thể giới tính ở # là',b:'Cặp nhiễm sắc thể giới tính “#” gặp ở nhóm nào sau đây?',c:'cơ chế xác định giới tính',p:'Ở #, cặp nhiễm sắc thể giới tính là @'},[
  ['người, thú, ruồi giấm','con cái XX, con đực XY'],['chim, bướm','con đực ZZ, con cái ZW'],['châu chấu','con cái XX, con đực XO'],['ong, kiến','không có; con cái 2n, con đực n']]);
CH(10,{
  q1:['VD',[
    ['Bệnh mù màu đỏ – lục do allele lặn trên X. Bố bình thường, mẹ mang allele bệnh nhưng không biểu hiện. Con của họ','có 50% số con trai bị bệnh, con gái không bị bệnh',['có 50% số con gái bị bệnh','tất cả con trai đều bị bệnh','không người con nào bị bệnh'],`${Xg('A','a')} × ${Xg('A','Y')}.`],
    ['Bệnh do allele lặn trên X thường gặp ở nam hơn nữ vì','nam chỉ cần một allele lặn đã biểu hiện bệnh',['nam có hai nhiễm sắc thể X','allele bệnh nằm trên Y','nữ không nhận allele bệnh'],'Nữ phải có hai allele lặn mới biểu hiện.'],
    ['Tật dính ngón tay 2 và 3 do gene trên Y. Người bố có tật này thì','tất cả con trai đều có tật',['một nửa số con trai có tật','tất cả con gái có tật','không người con nào có tật'],'Con trai luôn nhận Y từ bố.'],
    ['Ở gà, lông vằn (A) trội hoàn toàn so với lông không vằn (a), gene nằm trên Z. Muốn phân biệt gà trống, gà mái qua màu lông ngay khi mới nở, cần lai','gà trống không vằn với gà mái lông vằn',['gà trống lông vằn thuần chủng với gà mái không vằn','gà trống lông vằn với gà mái lông vằn','gà trống không vằn với gà mái không vằn'],'Z<sup>a</sup>Z<sup>a</sup> × Z<sup>A</sup>W cho con trống vằn, con mái không vằn.']]],
  q2:['TH',[
    ['Dấu hiệu nào cho thấy gene quy định tính trạng nằm trên nhiễm sắc thể X?','tỉ lệ kiểu hình khác nhau ở hai giới, lai thuận nghịch cho kết quả khác nhau',['con luôn có kiểu hình giống mẹ','tính trạng chỉ có ở con đực','tỉ lệ kiểu hình ở hai giới luôn bằng nhau'],'Con luôn giống mẹ là di truyền ngoài nhân.'],
    ['Tỉ lệ giới tính ở người xấp xỉ 1 : 1 vì','nam tạo hai loại tinh trùng X và Y với tỉ lệ bằng nhau',['nữ tạo hai loại trứng X và Y','trứng chỉ thụ tinh với tinh trùng Y','môi trường quyết định giới tính'],'Trứng luôn mang X.'],
    ['Ở ruồi giấm, con đực mắt trắng (allele lặn trên X) nhận allele mắt trắng từ','mẹ',['bố','cả bố và mẹ','đột biến ở ti thể'],'Con đực nhận X từ mẹ, Y từ bố.']]]});
BT(10,{
  n1:[['VD','VD'],r=>{const T=r.pick([['mẹ dị hợp, bố bình thường',25,'con trai bị bệnh',`${Xg('A','a')} × ${Xg('A','Y')} cho 1/4 ${Xg('a','Y')}`],['mẹ dị hợp, bố bị bệnh',50,'con bị bệnh',`${Xg('A','a')} × ${Xg('a','Y')} cho 1/4 ${Xg('a','a')} + 1/4 ${Xg('a','Y')}`],['mẹ dị hợp, bố bị bệnh',25,'con gái bị bệnh',`${Xg('A','a')} × ${Xg('a','Y')} cho 1/4 ${Xg('a','a')}`],['mẹ dị hợp, bố bình thường',75,'con không bị bệnh',`${Xg('A','a')} × ${Xg('A','Y')} chỉ có 1/4 ${Xg('a','Y')} bị bệnh`]]);return{d:`Bệnh mù màu đỏ – lục do allele lặn a nằm ở vùng không tương đồng trên nhiễm sắc thể X quy định. Một gia đình có ${T[0]}.`,h:`xác suất sinh ${T[2]}`,a:T[1],u:'%',w:[25,50,75,100,12.5].filter(x=>x!==T[1]),s:`${T[3]}: ${T[1]}%.`}}],
  n2:[['VDC','VDC'],r=>{const n=r.int(2,4);return{d:`Trong quần thể, một gene có ${n} allele nằm ở vùng không tương đồng của nhiễm sắc thể X.`,h:'số loại kiểu gene tối đa về gene này (tính cả hai giới)',a:n*(n+1)/2+n,u:'loại',w:[n*(n+1)/2,n*n+n+1,2*n+(n===3?0:3)],s:`Giới XX: ${n}(${n} + 1) : 2 = ${n*(n+1)/2}; giới XY: ${n}. Tổng: ${n*(n+1)/2+n}.`}}],
  n3:[['VD','VD'],r=>{const N=r.pick([200,240,320,400,480]);return{d:`Ở ruồi giấm, mắt đỏ (A) trội hoàn toàn so với mắt trắng (a), gene nằm trên X. Cho ruồi cái mắt đỏ dị hợp lai với ruồi đực mắt đỏ được ${N} ruồi con.`,h:'số ruồi đực mắt trắng theo lí thuyết',a:N/4,u:'con',w:[N/2,N*3/4,N/8],s:`${Xg('A','a')} × ${Xg('A','Y')} cho 1/4 ruồi đực mắt trắng: ${N} : 4 = ${N/4}.`}}]});
DB(10,{d1:['VD',r=>({d:`Sơ đồ phả hệ về bệnh mù màu đỏ – lục do một gene có hai allele nằm ở vùng không tương đồng trên nhiễm sắc thể X quy định:${hinhPhaHe({n:[[1,0,'nam',1,1],[1,2,'nữ',0,2],[2,0,'nam',0,3],[2,2,'nữ',0,4],[2,4,'nam',0,5],[3,2.3,'nam',1,6],[3,3.7,'nữ',0,7]],c:[[0,1,[2,3]],[4,3,[5,6]]],benh:'mù màu'})}`,i:[
  ['Người II-4 mang allele gây bệnh.','Người II-4 không mang allele gây bệnh.','Con gái nhận X mang allele bệnh từ bố I-1.'],
  ['Người II-3 không mang allele gây bệnh.','Người II-3 có thể mang allele gây bệnh nhưng không biểu hiện.','Nam giới chỉ có một X, bình thường nghĩa là không mang allele bệnh.'],
  ['Người III-6 nhận allele gây bệnh từ mẹ.','Người III-6 nhận allele gây bệnh từ bố.','Con trai nhận X từ mẹ, Y từ bố.'],
  ['Xác suất người III-7 mang allele gây bệnh là 50%.','Người III-7 chắc chắn không mang allele gây bệnh.','II-4 dị hợp truyền allele bệnh với xác suất 1/2.']]})],
 d2:['VD',r=>({d:'Morgan lai ruồi cái mắt đỏ thuần chủng với ruồi đực mắt trắng được F1 toàn mắt đỏ. Cho F1 giao phối với nhau được F2 có 3 mắt đỏ : 1 mắt trắng, tất cả ruồi mắt trắng đều là ruồi đực.',i:[
  ['Mắt đỏ trội hoàn toàn so với mắt trắng.','Mắt trắng trội hoàn toàn so với mắt đỏ.','F1 toàn mắt đỏ.'],
  ['Gene quy định màu mắt nằm trên nhiễm sắc thể X.','Gene quy định màu mắt nằm trên nhiễm sắc thể thường.','Tính trạng phân bố không đều ở hai giới.'],
  ['Ruồi cái F2 có hai loại kiểu gene về màu mắt.','Ruồi cái F2 chỉ có một loại kiểu gene về màu mắt.',`${Xg('A','A')} và ${Xg('A','a')}.`],
  ['Nếu lai ruồi cái mắt trắng với ruồi đực mắt đỏ thì F1 có ruồi đực mắt trắng.','Nếu lai ruồi cái mắt trắng với ruồi đực mắt đỏ thì F1 toàn mắt đỏ.',`${Xg('a','a')} × ${Xg('A','Y')} cho ${Xg('A','a')} và ${Xg('a','Y')}.`]]})]});
CTL(10,{t1:['VD','Bệnh máu khó đông ở người do allele lặn trên nhiễm sắc thể X quy định.',[
  ['Bố bị bệnh, mẹ bình thường không mang allele bệnh. Con của họ có ai bị bệnh không? Giải thích.',[['Không ai bị bệnh.',.25],['Con trai nhận X bình thường từ mẹ; con gái đều dị hợp nên không biểu hiện bệnh.',.25]]],
  ['Vì sao khi kết hôn, người con gái của gia đình trên nên được tư vấn di truyền?',[['Người con gái mang allele gây bệnh (dị hợp).',.25],['Một nửa số con trai của người này có nguy cơ bị bệnh.',.25]]]]]});
/* ---------------- Bài 11. Liên kết gene và hoán vị gene ---------------- */
KP(11,'p','NB','liên kết gene và hoán vị gene',[
  ['Các gene trên cùng một nhiễm sắc thể có xu hướng di truyền cùng nhau.','Các gene trên cùng một nhiễm sắc thể luôn phân li độc lập.','Chúng tạo thành một nhóm gene liên kết.'],
  ['Số nhóm gene liên kết của loài thường bằng số nhiễm sắc thể trong bộ đơn bội.','Số nhóm gene liên kết của loài thường bằng số nhiễm sắc thể trong bộ lưỡng bội.','Ruồi giấm 2n = 8 có 4 nhóm gene liên kết.'],
  ['Hoán vị gene do trao đổi chéo giữa hai chromatid không chị em trong cặp tương đồng.','Hoán vị gene do trao đổi chéo giữa hai chromatid chị em.','Xảy ra ở kì đầu giảm phân I.'],
  ['Tần số hoán vị gene không vượt quá 50%.','Tần số hoán vị gene luôn lớn hơn 50%.','Bằng tổng tỉ lệ các giao tử mang gene hoán vị.'],
  ['Hai gene càng xa nhau trên nhiễm sắc thể thì tần số hoán vị càng lớn.','Hai gene càng gần nhau trên nhiễm sắc thể thì tần số hoán vị càng lớn.','1% hoán vị ứng với 1 cM.'],
  ['Hoán vị gene làm tăng biến dị tổ hợp.','Liên kết hoàn toàn làm tăng biến dị tổ hợp.','Liên kết gene hạn chế biến dị tổ hợp.'],
  ['Bản đồ di truyền cho biết trật tự và khoảng cách tương đối giữa các gene.','Bản đồ di truyền cho biết trình tự nucleotide của từng gene.','Trình tự nucleotide có được nhờ giải trình tự DNA.']]);
CH(11,{
  q1:['TH',[
    ['Trong thí nghiệm của Morgan, ruồi đực F1 lai phân tích chỉ cho hai loại kiểu hình vì ở ruồi giấm đực','không xảy ra hoán vị gene',['hoán vị gene xảy ra với tần số 50%','các gene phân li độc lập','gene nằm trên Y'],'Hoán vị gene chỉ xảy ra ở ruồi giấm cái.'],
    ['Ý nghĩa của liên kết gene trong chọn giống là','chọn được các nhóm tính trạng tốt luôn di truyền cùng nhau',['tạo nhiều biến dị tổ hợp','làm tăng tần số đột biến','làm các gene phân li độc lập'],'Có thể dùng đột biến chuyển đoạn để đưa gene quý về cùng nhiễm sắc thể.'],
    [`Cơ thể có kiểu gene ${LK('AB','ab')} giảm phân không có hoán vị tạo ra các loại giao tử`,'AB và <i>ab</i>',['Ab và <i>aB</i>','AB, Ab, <i>aB</i>, <i>ab</i>','chỉ AB'],'Hai loại với tỉ lệ bằng nhau.'],
    ['Kết quả lai phân tích cơ thể dị hợp hai cặp gene cho 4 loại kiểu hình với tỉ lệ 41 : 41 : 9 : 9. Hiện tượng di truyền là','hoán vị gene',['phân li độc lập','liên kết hoàn toàn','tương tác gene'],'Tỉ lệ khác 1 : 1 : 1 : 1, hai kiểu hình tái tổ hợp chiếm tỉ lệ nhỏ.']]],
  q2:['VD',[
    ['Bốn gene A, B, C, D có tần số hoán vị: A–B 10%, B–C 5%, A–C 15%, C–D 8%, A–D 23%. Trật tự các gene là','ABCD',['ACBD','BACD','ABDC'],'A–C = A–B + B–C; A–D = A–C + C–D.'],
    [`Cơ thể có kiểu gene ${LK('Ab','aB')} giảm phân với tần số hoán vị 20%. Tỉ lệ giao tử AB là`,'10%',['20%','40%','25%'],'AB là giao tử hoán vị: 20% : 2.'],
    ['Muốn lập bản đồ di truyền của một nhiễm sắc thể, cần dựa vào','tần số hoán vị giữa các gene',['số lượng nucleotide của gene','khối lượng nhiễm sắc thể','số lượng ribosome'],'Tần số hoán vị phản ánh khoảng cách tương đối.']]]});
BT(11,{
  n1:[['TH','VD'],r=>{const f=r.int(4,20)*2,N=r.pick([200,400,500,1000]),hv=N*f/100,a=hv/2,b=(N-hv)/2;return{d:`Cho ruồi cái thân xám, cánh dài dị hợp hai cặp gene lai phân tích được ${so(N)} con: ${b} xám, dài; ${b} đen, cụt; ${a} xám, cụt; ${a} đen, dài.`,h:'tần số hoán vị gene',a:f,u:'%',w:[f/2,100-f,f*2>50?f+5:f*2],s:`f = (${a} + ${a}) : ${so(N)} · 100% = ${f}%.`}}],
  n2:[['VD','VD'],r=>{const f=r.pick([10,12,16,20,24,30,40]),d=r.int(0,1),lk=r.int(0,1),v=lk?(100-f)/2:f/2,g=d?['AB','ab','Ab']:['Ab','aB','AB'],G=lk?g[0]:g[2];return{d:`Một cơ thể có kiểu gene ${LK(g[0],g[1])} giảm phân có hoán vị gene với tần số ${f}%.`,h:`tỉ lệ giao tử ${i_(G)}`,a:v,u:'%',w:[lk?f/2:(100-f)/2,f===50?20:f,25],s:lk?`${i_(G)} là giao tử liên kết: (100% − ${f}%) : 2 = ${v}%.`:`${i_(G)} là giao tử hoán vị: ${f}% : 2 = ${v}%.`}}],
  n3:['VDC',r=>{const f=r.pick([20,40]),v=(100-f)/200,l=v*v,K=r.pick([0,1,2]),t=[l,.5+l,.25-l][K];return{d:`Ở một loài thực vật, A quy định thân cao, a thân thấp; B quy định hoa đỏ, b hoa trắng. Cho cây ${LK('AB','ab')} tự thụ phấn, hoán vị gene xảy ra ở cả hai giới với tần số ${f}%.`,h:`tỉ lệ cây ${['thân thấp, hoa trắng','thân cao, hoa đỏ','thân cao, hoa trắng'][K]} ở đời con (tính theo %)`,a:lam(t*100,2),u:'%',w:[lam((.5+l)*100,2),lam((.25-l)*100,2),lam(l*100,2),lam(v*100,2)].filter(x=>x!==lam(t*100,2)),s:`Giao tử ${i_('ab')} = ${so(v)}; cây thấp, trắng: ${so(v)} · ${so(v)} = ${so(lam(l,4))}${K?`. ${K===1?'Cao, đỏ: 0,5 +':'Cao, trắng: 0,25 −'} ${so(lam(l,4))} = ${so(lam(t,4))}`:''} = ${so(lam(t*100,2))}%.`}}],
  n4:['VDC',r=>{const f=r.pick([10,20,30,40]),n=r.pick([100,200,400,500,1000]);return{d:`Có ${so(n)} tế bào sinh tinh mang kiểu gene ${LK('AB','ab')} giảm phân, trong đó ${f}% số tế bào xảy ra trao đổi chéo giữa A và B.`,h:'tần số hoán vị gene',a:f/2,u:'%',w:[f,f/4,100-f],s:`Mỗi tế bào có trao đổi chéo tạo một nửa số giao tử hoán vị: ${f}% : 2 = ${f/2}%.`}}],
  n5:[['TH','TH'],r=>{const [l,n]=r.pick([['ngô',20],['đậu Hà Lan',14],['cà chua',24],['ruồi giấm',8],['lúa',24]]);return{d:`Bộ nhiễm sắc thể lưỡng bội của ${l} là 2n = ${n}.`,h:'số nhóm gene liên kết',a:n/2,u:'nhóm',w:[n,2*n,n/2-1],s:`Số nhóm gene liên kết bằng n = ${n/2}.`}},'nlc']});
DB(11,{d1:['VD',r=>{const f=r.pick([17,18,16,20]),h=f/2,l=(100-f)/2;return{d:`Ở ruồi giấm, thân xám (A) trội so với thân đen (a), cánh dài (B) trội so với cánh cụt (b). Lai ruồi thuần chủng xám, dài với ruồi đen, cụt được F1. Cho ruồi cái F1 lai phân tích được ${so(l)}% xám, dài; ${so(l)}% đen, cụt; ${so(h)}% xám, cụt; ${so(h)}% đen, dài.`,i:[
  ['Hai cặp gene cùng nằm trên một cặp nhiễm sắc thể.','Hai cặp gene phân li độc lập.','Tỉ lệ khác 1 : 1 : 1 : 1.'],
  [`Tần số hoán vị gene là ${f}%.`,`Tần số hoán vị gene là ${so(h)}%.`,`f = ${so(h)}% + ${so(h)}%.`],
  [`Kiểu gene của F1 là ${LK('AB','ab')}.`,`Kiểu gene của F1 là ${LK('Ab','aB')}.`,'F1 nhận giao tử AB và ab.'],
  ['Nếu cho ruồi đực F1 lai phân tích thì đời con có 2 loại kiểu hình.','Nếu cho ruồi đực F1 lai phân tích thì đời con có 4 loại kiểu hình.','Ruồi giấm đực không có hoán vị gene.']]}}],
 d2:['VD',r=>{const x=r.int(5,9),y=r.int(10,16);return{d:`Trên một nhiễm sắc thể có ba gene A, B, D. Tần số hoán vị giữa A và B là ${x}%, giữa B và D là ${y}%, giữa A và D là ${x+y}%.`,i:[
  ['Gene B nằm giữa gene A và gene D.','Gene A nằm giữa gene B và gene D.',`${x} + ${y} = ${x+y}.`],
  [`Khoảng cách giữa A và D trên bản đồ di truyền là ${x+y} cM.`,`Khoảng cách giữa A và D trên bản đồ di truyền là ${y-x} cM.`,'1% hoán vị ứng với 1 cM.'],
  ['Gene A và B ít xảy ra hoán vị hơn gene B và D.','Gene A và B dễ xảy ra hoán vị hơn gene B và D.','A và B gần nhau hơn.'],
  ['Ba gene thuộc cùng một nhóm gene liên kết.','Ba gene thuộc ba nhóm gene liên kết khác nhau.','Chúng cùng nằm trên một nhiễm sắc thể.']]}}]});
CTL(11,{t1:['VD','Morgan phát hiện liên kết gene và hoán vị gene ở ruồi giấm.',[
  ['Phân biệt liên kết gene hoàn toàn và hoán vị gene về cơ sở tế bào học và ý nghĩa.',[['Liên kết: các gene trên một nhiễm sắc thể cùng phân li về giao tử; duy trì nhóm tính trạng, hạn chế biến dị tổ hợp.',.25],['Hoán vị: trao đổi chéo giữa hai chromatid không chị em; tạo tổ hợp gene mới, tăng biến dị tổ hợp.',.25]]],
  [`Cơ thể ${LK('AB','ab')} có tần số hoán vị 10% tạo ra các loại giao tử với tỉ lệ nào?`,[['AB = ab = 45%.',.25],['Ab = aB = 5%.',.25]]]]]});
/* ---------------- Bài 12. Đột biến nhiễm sắc thể ---------------- */
KP(12,'p','NB','đột biến nhiễm sắc thể',[
  ['Đột biến cấu trúc nhiễm sắc thể gồm mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn.','Đột biến cấu trúc nhiễm sắc thể gồm lệch bội và đa bội.','Lệch bội, đa bội là đột biến số lượng.'],
  ['Bộ nhiễm sắc thể 2n + 1 là của thể ba.','Bộ nhiễm sắc thể 3n là của thể ba.','3n là thể tam bội.'],
  ['Đột biến lệch bội phát sinh do một hoặc một số cặp nhiễm sắc thể không phân li.','Đột biến lệch bội phát sinh do tất cả các cặp nhiễm sắc thể không phân li.','Tất cả các cặp không phân li tạo thể đa bội.'],
  ['Thừa một nhiễm sắc thể 21 gây hội chứng Down.','Mất đoạn nhiễm sắc thể 5 gây hội chứng Down.','Mất đoạn nhiễm sắc thể 5 gây hội chứng mèo kêu.'],
  ['Thể đa bội chẵn ở thực vật thường có cơ quan sinh dưỡng to, chống chịu tốt.','Thể đa bội chẵn ở thực vật thường nhỏ bé, kém phát triển.','Hàm lượng DNA tăng, tổng hợp chất hữu cơ mạnh.'],
  ['Thể đa bội lẻ thường không có khả năng sinh giao tử bình thường.','Thể đa bội lẻ luôn có quả nhiều hạt.','Ví dụ: chuối, dưa hấu tam bội không hạt.'],
  ['Thể dị đa bội (song nhị bội) được tạo ra nhờ lai xa kèm đa bội hoá.','Thể dị đa bội (song nhị bội) được tạo ra nhờ đột biến gene.','Mang bộ nhiễm sắc thể lưỡng bội của hai loài.'],
  ['Colchicine gây đa bội do ức chế hình thành thoi phân bào.','Colchicine gây đa bội do cắt đứt nhiễm sắc thể.','Nhiễm sắc thể nhân đôi nhưng không phân li.']]);
BG(12,'b',['NB','TH'],{a:'Bệnh, hội chứng # ở người do',b:'Bệnh, hội chứng nào sau đây ở người do #?',c:'bệnh do đột biến nhiễm sắc thể ở người',p:'Hội chứng # do @'},[
  ['Down','thừa một nhiễm sắc thể 21'],['Turner','thiếu một nhiễm sắc thể X ở nữ (XO)'],['Klinefelter','thừa một nhiễm sắc thể X ở nam (XXY)'],['mèo kêu','mất đoạn nhiễm sắc thể số 5'],['Patau','thừa một nhiễm sắc thể 13']]);
BG(12,'c',['TH','TH'],{a:'Dạng đột biến # làm cho',b:'Dạng đột biến cấu trúc nhiễm sắc thể nào làm cho #?',c:'hậu quả của đột biến cấu trúc nhiễm sắc thể',p:'Dạng đột biến # làm cho @'},[
  ['mất đoạn','số lượng gene trên nhiễm sắc thể giảm'],['lặp đoạn','một đoạn gene xuất hiện hai hay nhiều lần'],['đảo đoạn','trật tự gene trên một nhiễm sắc thể thay đổi, số lượng gene không đổi'],['chuyển đoạn tương hỗ','gene chuyển sang nhiễm sắc thể khác không tương đồng']]);
PL(12,'l',['NB','TH'],{n:'Dạng đột biến',p:'là đột biến số lượng nhiễm sắc thể',kp:'là đột biến cấu trúc nhiễm sắc thể',g:'Đột biến số lượng gồm lệch bội và đa bội'},['thể ba (2n + 1)','thể một (2n − 1)','thể tam bội (3n)','thể tứ bội (4n)'],['mất đoạn','lặp đoạn','đảo đoạn','chuyển đoạn']);
CH(12,{
  q1:['VD',[
    ['Nhiễm sắc thể ban đầu có trình tự ABCDE•FGH, sau đột biến là ABCDCDE•FGH. Dạng đột biến là','lặp đoạn',['đảo đoạn','mất đoạn','chuyển đoạn'],'Đoạn CD xuất hiện hai lần.'],
    ['Nhiễm sắc thể ban đầu có trình tự ABCDE•FGH, sau đột biến là ADCBE•FGH. Dạng đột biến là','đảo đoạn',['lặp đoạn','mất đoạn','chuyển đoạn'],'Đoạn BCD quay 180°.'],
    ['Để loại bỏ một gene không mong muốn khỏi nhiễm sắc thể cây trồng, có thể dùng đột biến','mất đoạn nhỏ',['lặp đoạn','đảo đoạn','đa bội'],'Mất đoạn nhỏ ít ảnh hưởng đến sức sống.'],
    ['Người phụ nữ trên 35 tuổi sinh con cần xét nghiệm trước sinh vì','nguy cơ rối loạn phân li nhiễm sắc thể trong tạo trứng tăng theo tuổi',['trứng mang nhiều virus hơn','thai luôn bị đột biến gene','bộ nhiễm sắc thể của mẹ thay đổi'],'Tỉ lệ sinh con mắc hội chứng Down tăng theo tuổi mẹ.']]],
  q2:['TH',[
    ['Lai xa giữa cải củ (2n = 18) và cải bắp (2n = 18) rồi đa bội hoá tạo thể song nhị bội có số nhiễm sắc thể là','36',['18','27','72'],'9 + 9 = 18, đa bội hoá thành 36.'],
    ['Con lai khác loài thường bất thụ vì','nhiễm sắc thể của hai loài không tương đồng nên không bắt cặp trong giảm phân',['con lai không có cơ quan sinh sản','con lai có quá nhiều gene lặn','con lai không nguyên phân được'],'Đa bội hoá giúp nhiễm sắc thể có cặp tương đồng.'],
    ['Dạng đột biến nhiễm sắc thể có vai trò lớn trong hình thành loài mới ở thực vật là','đa bội',['lệch bội','mất đoạn','lặp đoạn'],'Loài mới có thể hình thành nhanh nhờ đa bội hoá.']]]});
BT(12,{
  n1:[['TH','TH'],r=>{const [l,n]=r.pick([['cà độc dược',24],['ngô',20],['lúa',24],['đậu Hà Lan',14],['cà chua',24]]),[t,v,c]=r.pick([['thể ba',n+1,'2n + 1'],['thể một',n-1,'2n − 1'],['thể tam bội',n*1.5,'3n'],['thể tứ bội',2*n,'4n'],['thể bốn',n+2,'2n + 2']]);return{d:`Bộ nhiễm sắc thể lưỡng bội của ${l} là 2n = ${n}.`,h:`số nhiễm sắc thể trong tế bào sinh dưỡng của ${t}`,a:v,u:'nhiễm sắc thể',w:[n+1,n-1,n*1.5,2*n,n].filter(x=>x!==v),s:`${t[0].toUpperCase()+t.slice(1)} là ${c} = ${v}.`}}],
  n2:[['VDC','VDC'],r=>{const T=r.pick([['AAaa × <i>aaaa</i>','AAaa cho 1/6 AA : 4/6 Aa : 1/6 aa',1/6],['AAaa × AAaa','Mỗi bên cho 1/6 giao tử aa',1/36],['Aaaa × Aaaa','Mỗi bên cho 1/2 giao tử aa',1/4],['AAaa × Aaaa','AAaa cho 1/6 aa, Aaaa cho 1/2 aa',1/12]]),l=r.int(0,1),v=lam((l?1-T[2]:T[2])*100,1);return{d:`Ở một loài thực vật, quả đỏ (A) trội hoàn toàn so với quả vàng (a). Các cây tứ bội giảm phân cho giao tử 2n có khả năng thụ tinh. Phép lai: ${T[0]}.`,h:`tỉ lệ cây quả ${l?'đỏ':'vàng'} ở đời con (tính theo %, làm tròn đến hàng phần mười)`,a:v,u:'%',w:[lam(100-v,1),lam(T[2]*50,1)||5,lam(100/3,1),25].filter(x=>x!==v),s:`${T[1]}. Quả vàng (<i>aaaa</i>): ${ps(1,Math.round(1/T[2]))}${l?`; quả đỏ: 1 − ${ps(1,Math.round(1/T[2]))}`:''} ${ganS((l?1-T[2]:T[2])*100,1)}%.`}}],
  n3:[['VD','VD'],r=>{const n=r.int(5,12);return{d:`Một loài thực vật có bộ nhiễm sắc thể 2n = ${2*n}. Xét các thể ba đơn, mỗi thể thừa một nhiễm sắc thể ở một cặp.`,h:'số dạng thể ba tối đa của loài này',a:n,u:'dạng',w:[2*n,2*n+1,n+1],s:`Có n = ${n} cặp nhiễm sắc thể nên có ${n} dạng thể ba.`}}],
  n4:[['VD','VD'],r=>{const a=r.int(7,13),b=a+r.int(1,6);return{d:`Loài A có bộ nhiễm sắc thể 2n = ${2*a}, loài B có 2n = ${2*b}. Lai hai loài rồi đa bội hoá con lai tạo thể song nhị bội.`,h:'số nhiễm sắc thể trong tế bào sinh dưỡng của thể song nhị bội',a:2*(a+b),u:'nhiễm sắc thể',w:[a+b,4*a,4*b,2*a],s:`Con lai có ${a} + ${b} = ${a+b} nhiễm sắc thể; đa bội hoá thành ${2*(a+b)}.`}}]});
DB(12,{d1:['VD',r=>({d:'Loài lúa mì trồng <i>Triticum aestivum</i> (6n = 42) hình thành từ lai xa và đa bội hoá giữa ba loài đều có 2n = 14. Đầu tiên loài 1 lai với loài 2 rồi đa bội hoá thành loài có 4n = 28; loài này lai với loài 3 rồi đa bội hoá.',i:[
  ['Con lai giữa loài 1 và loài 2 trước khi đa bội hoá có 14 nhiễm sắc thể.','Con lai giữa loài 1 và loài 2 trước khi đa bội hoá có 28 nhiễm sắc thể.','7 + 7 = 14.'],
  ['Con lai trước đa bội hoá thường bất thụ.','Con lai trước đa bội hoá sinh sản hữu tính bình thường.','Nhiễm sắc thể không có cặp tương đồng.'],
  ['Lúa mì trồng mang bộ nhiễm sắc thể lưỡng bội của ba loài.','Lúa mì trồng mang bộ nhiễm sắc thể của một loài duy nhất.','3 · 14 = 42.'],
  ['Đa bội hoá là con đường hình thành loài mới ở thực vật.','Đa bội hoá không có vai trò trong hình thành loài.','Cách li sinh sản xuất hiện nhanh.']]})],
 d2:['TH',r=>{const V=[.6,.8,1.1,2.6,9.4];return{d:`Biểu đồ cho biết tỉ lệ trẻ sinh ra mắc hội chứng Down theo tuổi mẹ (số trẻ mắc trên 1&nbsp;000 trẻ, số liệu gần đúng).${hinhCot({x:['20','25','30','35','40'],y:[10,2],xl:'Tuổi mẹ',yl:'Số trẻ/1 000',v:V,so:true})}`,i:[
  ['Tỉ lệ sinh con mắc hội chứng Down tăng theo tuổi mẹ.','Tỉ lệ sinh con mắc hội chứng Down giảm theo tuổi mẹ.','Cột tuổi 40 cao nhất.'],
  ['Từ 35 tuổi, nguy cơ tăng rất nhanh.','Từ 35 tuổi, nguy cơ gần như không đổi.','Từ 2,6 lên 9,4 phần nghìn.'],
  ['Trẻ mắc hội chứng Down có 47 nhiễm sắc thể trong tế bào sinh dưỡng.','Trẻ mắc hội chứng Down có 45 nhiễm sắc thể trong tế bào sinh dưỡng.','Thừa một nhiễm sắc thể 21.'],
  ['Phụ nữ mang thai trên 35 tuổi nên làm xét nghiệm trước sinh.','Phụ nữ trẻ mang thai không cần khám thai.','Phát hiện sớm bất thường nhiễm sắc thể của thai.']]}}]});
CTL(12,{t1:['VD','Đột biến số lượng nhiễm sắc thể có nhiều ý nghĩa trong thực tiễn.',[
  ['Trình bày cơ chế hình thành thể ba ở người mắc hội chứng Down.',[['Cặp nhiễm sắc thể 21 không phân li trong giảm phân ở bố hoặc mẹ tạo giao tử n + 1.',.25],['Giao tử n + 1 kết hợp với giao tử n tạo hợp tử 2n + 1 có ba nhiễm sắc thể 21.',.25]]],
  ['Vì sao dưa hấu tam bội không có hạt? Nêu lợi ích của giống này.',[['Cây 3n giảm phân rối loạn, không tạo giao tử bình thường nên không hình thành hạt.',.25],['Quả to, ngọt, không hạt, có giá trị kinh tế cao.',.25]]]]]});
/* ---------------- Bài 13. Di truyền học người và di truyền y học ---------------- */
KP(13,'p','NB','di truyền học người và di truyền y học',[
  ['Phương pháp nghiên cứu phả hệ theo dõi sự di truyền một tính trạng qua các thế hệ trong gia đình.','Phương pháp nghiên cứu phả hệ gây đột biến ở người để quan sát kết quả.','Từ phả hệ suy ra tính trạng trội, lặn, gene trên nhiễm sắc thể nào.'],
  ['Di truyền y học tư vấn giúp dự đoán khả năng sinh con mắc bệnh di truyền.','Di truyền y học tư vấn giúp chữa khỏi mọi bệnh di truyền.','Từ đó có lời khuyên về kết hôn, sinh con.'],
  ['Liệu pháp gene là chữa bệnh bằng cách thay thế hoặc bổ sung gene lành.','Liệu pháp gene là chữa bệnh bằng thuốc kháng sinh.','Đưa gene lành vào tế bào người bệnh.'],
  ['Kết hôn gần làm tăng nguy cơ con mắc bệnh do allele lặn.','Kết hôn gần làm giảm nguy cơ con mắc bệnh do allele lặn.','Xác suất gặp nhau của hai allele lặn giống nhau tăng.'],
  ['Bệnh phenylketone niệu (PKU) do đột biến gene gây ra.','Bệnh phenylketone niệu (PKU) do thừa một nhiễm sắc thể.','Thiếu enzyme chuyển hoá phenylalanine.'],
  ['Phần lớn ung thư liên quan đến đột biến gene điều khiển phân chia tế bào.','Ung thư luôn di truyền từ bố mẹ sang con.','Đa số đột biến gây ung thư xảy ra ở tế bào sinh dưỡng.'],
  ['Chọc dò dịch ối, sinh thiết tua nhau thai là các phương pháp chẩn đoán trước sinh.','Chọc dò dịch ối, sinh thiết tua nhau thai là các phương pháp tránh thai.','Giúp phát hiện bất thường nhiễm sắc thể, gene của thai.']]);
BG(13,'b',['NB','TH'],{a:'Bệnh # ở người do',b:'Bệnh nào sau đây ở người do #?',c:'nguyên nhân một số bệnh di truyền ở người',p:'Bệnh # do @'},[
  ['bạch tạng','allele lặn trên nhiễm sắc thể thường'],['máu khó đông','allele lặn trên nhiễm sắc thể X'],['Down','thừa nhiễm sắc thể 21'],['Leigh','đột biến gene trong ti thể'],['Huntington','allele trội trên nhiễm sắc thể thường']]);
CH(13,{
  q1:['VD',[
    ['Người mắc bệnh phenylketone niệu cần','ăn kiêng thức ăn chứa nhiều phenylalanine từ nhỏ',['ăn nhiều thịt, trứng','tiêm vaccine','ghép tuỷ'],'Hạn chế phenylalanine tích tụ gây độc cho não.'],
    ['Một cặp vợ chồng bình thường, mỗi người đều có em ruột bị bạch tạng, bố mẹ hai bên bình thường. Xác suất cả hai vợ chồng cùng mang allele bệnh là','4/9',['1/4','2/3','1/9'],'Mỗi người mang allele bệnh với xác suất 2/3.'],
    ['Trong phả hệ, bố mẹ đều bị bệnh sinh con gái bình thường. Kết luận đúng là','bệnh do allele trội trên nhiễm sắc thể thường',['bệnh do allele lặn trên nhiễm sắc thể thường','bệnh do allele trội trên nhiễm sắc thể X','bệnh do gene trên Y'],'Nếu trội trên X, bố bị bệnh thì mọi con gái đều bị bệnh.'],
    ['Liệu pháp gene chữa bệnh suy giảm miễn dịch hoặc bệnh máu thường dùng tế bào nào để nhận gene lành?','tế bào gốc tạo máu trong tuỷ xương',['tế bào hồng cầu trưởng thành','tế bào thần kinh','tế bào trứng'],'Tế bào gốc phân chia lâu dài, tạo nhiều tế bào máu mang gene lành.']]],
  q2:['TH',[
    ['Khó khăn khi nghiên cứu di truyền người là','người sinh ít con, thế hệ kéo dài, không thể lai theo ý muốn',['người không có nhiễm sắc thể giới tính','người không có đột biến','người sinh sản vô tính'],'Vì vậy cần phương pháp phả hệ, trẻ đồng sinh, tế bào học, phân tử.'],
    ['Phương pháp nghiên cứu trẻ đồng sinh cùng trứng giúp xác định','vai trò của kiểu gene và môi trường đối với tính trạng',['số lượng nhiễm sắc thể của loài','trình tự nucleotide của gene','tuổi thọ của loài'],'Trẻ đồng sinh cùng trứng có kiểu gene giống nhau.'],
    ['Xét nghiệm karyotype thai nhi <b>không</b> phát hiện được bệnh nào?','bạch tạng',['hội chứng Down','hội chứng Turner','hội chứng Klinefelter'],'Bạch tạng do đột biến gene, phải xét nghiệm gene.']]]});
BT(13,{
  n1:[['VD','VD'],r=>{const K=r.pick([[2/3,2/3,'cả vợ và chồng đều bình thường, mỗi người có một em ruột bị bệnh, bố mẹ hai bên đều bình thường','2/3 · 2/3 · 1/4'],[2/3,1,'chồng bình thường có em ruột bị bệnh, bố mẹ chồng bình thường; vợ bình thường có mẹ bị bệnh','2/3 · 1 · 1/4']]),v=K[0]*K[1]/4;return{d:`Bệnh bạch tạng do allele lặn trên nhiễm sắc thể thường quy định. Một cặp vợ chồng có hoàn cảnh: ${K[2]}.`,h:'xác suất sinh con đầu lòng bị bệnh (làm tròn đến hàng phần trăm của 1)',a:lam(v,2),u:'',w:[.25,lam(K[0]*K[1],2),lam(v*2,2),.5],s:`Xác suất: ${K[3]} ≈ ${so(lam(v,2))}.`}}],
  n2:[['VDC','VDC'],r=>{const q=r.pick([100,50,20]),v=lam(1/(q*2+0)*0+ (2/3)*(2*(1/q)/(1+1/q))/4*100,2),h=lam(2*(1/q)/(1+1/q),4);return{d:`Bệnh do allele lặn trên nhiễm sắc thể thường quy định, tần số allele bệnh trong quần thể cân bằng di truyền là 1/${q}. Một người đàn ông bình thường có em gái bị bệnh (bố mẹ bình thường) lấy một người vợ bình thường từ quần thể này.`,h:'xác suất sinh con bị bệnh (tính theo %, làm tròn đến hàng phần trăm)',a:v,u:'%',w:[lam(v*1.5,2),lam(v*4,2),lam(v/2,2)],s:`Chồng dị hợp: 2/3. Vợ bình thường dị hợp: 2pq/(p² + 2pq) = ${ps(2,q+1)} ≈ ${so(h)}. Xác suất: 2/3 · ${ps(2,q+1)} · 1/4 ≈ ${so(v)}%.`}}]});
{
const PH=[
  {n:[[1,0,'nam',0,1],[1,1.2,'nữ',0,2],[1,3.4,'nam',0,3],[1,4.6,'nữ',1,4],[2,0,'nữ',1,5],[2,1.2,'nam',0,6],[2,3.4,'nữ',0,7],[2,4.6,'nam',0,8],[3,2.3,'nam',0,9]],c:[[0,1,[4,5]],[2,3,[6,7]],[5,6,[8]]],benh:'bị bệnh'}];
DB(13,{d1:['VD',r=>({d:`Sơ đồ phả hệ về một bệnh do gene có hai allele quy định, không phát sinh đột biến mới:${hinhPhaHe(PH[0])}`,i:[
  ['Bệnh do allele lặn trên nhiễm sắc thể thường quy định.','Bệnh do allele lặn trên nhiễm sắc thể X quy định.','Bố I-1 bình thường có con gái II-5 bị bệnh.'],
  ['Người II-7 chắc chắn có kiểu gene dị hợp.','Người II-7 có thể có kiểu gene đồng hợp trội.','Người này nhận allele bệnh từ mẹ I-4.'],
  ['Xác suất người II-6 có kiểu gene dị hợp là 2/3.','Xác suất người II-6 có kiểu gene dị hợp là 1/2.','II-6 bình thường, có bố mẹ đều dị hợp.'],
  ['Xác suất cặp II-6, II-7 sinh con bị bệnh là 1/6.','Xác suất cặp II-6, II-7 sinh con bị bệnh là 1/4.','2/3 · 1 · 1/4 = 1/6.']]})],
 d2:['TH',r=>({d:'Một phụ nữ mang thai ở tuổi 38 được bác sĩ tư vấn làm xét nghiệm sàng lọc trước sinh và chọc dò dịch ối để lập karyotype của thai.',i:[
  ['Lí do tư vấn là nguy cơ sinh con mắc hội chứng Down tăng theo tuổi mẹ.','Lí do tư vấn là mẹ lớn tuổi chắc chắn sinh con bị bệnh.','Nguy cơ tăng nhưng không phải chắc chắn.'],
  ['Karyotype cho biết số lượng và hình thái nhiễm sắc thể của thai.','Karyotype cho biết trình tự nucleotide của mọi gene.','Trình tự nucleotide phải giải trình tự DNA.'],
  ['Nếu thai có 47 nhiễm sắc thể, thừa một nhiễm sắc thể 21 thì thai mắc hội chứng Down.','Nếu thai có 45 nhiễm sắc thể thì thai mắc hội chứng Down.','Down là thể ba nhiễm sắc thể 21.'],
  ['Tế bào dùng để lập karyotype là tế bào của thai có trong dịch ối.','Tế bào dùng để lập karyotype là hồng cầu của mẹ.','Hồng cầu trưởng thành không có nhân.']]})]});
}
CTL(13,{t1:['VD','Di truyền y học giúp giảm bớt gánh nặng bệnh di truyền cho gia đình và xã hội.',[
  ['Vì sao Luật Hôn nhân và Gia đình cấm kết hôn trong phạm vi ba đời?',[['Người có họ hàng gần có khả năng mang cùng allele lặn gây bệnh.',.25],['Kết hôn gần làm tăng xác suất con có kiểu gene đồng hợp lặn, biểu hiện bệnh.',.25]]],
  ['Trình bày nguyên tắc của liệu pháp gene và một khó khăn khi thực hiện.',[['Đưa gene lành vào tế bào của người bệnh để thay thế hoặc bù cho gene bệnh.',.25],['Khó khăn: khó đưa gene vào đúng vị trí, có thể gây đột biến gene khác, chi phí cao, vấn đề đạo đức.',.25]]]]]});
/* ---------------- Bài 14. Thực hành: Quan sát một số dạng đột biến nhiễm sắc thể ---------------- */
KP(14,'p','NB','thực hành quan sát đột biến nhiễm sắc thể',[
  ['Nên quan sát nhiễm sắc thể ở tế bào đang ở kì giữa.','Nên quan sát nhiễm sắc thể ở tế bào đang ở kì trung gian.','Nhiễm sắc thể co xoắn cực đại, dễ đếm.'],
  ['Khi quan sát tiêu bản, dùng vật kính bội giác nhỏ trước, bội giác lớn sau.','Khi quan sát tiêu bản, dùng ngay vật kính 100x.','Tìm vùng có tế bào đang phân chia trước rồi phóng to.'],
  ['Đếm số nhiễm sắc thể của nhiều tế bào để kết quả đáng tin cậy.','Chỉ cần đếm số nhiễm sắc thể của một tế bào bất kì.','Một số tế bào có thể bị vỡ, mất nhiễm sắc thể.'],
  ['So sánh số nhiễm sắc thể đếm được với bộ 2n của loài để xác định dạng đột biến.','Chỉ cần nhìn màu nhiễm sắc thể để xác định dạng đột biến.','Ví dụ: 47 ở người là thể ba.'],
  ['Trong karyotype, nhiễm sắc thể được xếp thành cặp theo kích thước, hình dạng.','Trong karyotype, nhiễm sắc thể được xếp ngẫu nhiên.','Nhờ vậy dễ phát hiện cặp bất thường.'],
  ['Karyotype của người bệnh Turner có 45 nhiễm sắc thể.','Karyotype của người bệnh Turner có 47 nhiễm sắc thể.','Chỉ có một nhiễm sắc thể X.']]);
BG(14,'b',['TH','VD'],{a:'Karyotype người có # cho biết người đó',b:'Karyotype người có đặc điểm nào cho biết người đó #?',c:'nhận biết dạng đột biến qua karyotype người',p:'Karyotype có # cho biết người đó @'},[
  ['ba nhiễm sắc thể 21','mắc hội chứng Down'],['45 nhiễm sắc thể, một X','mắc hội chứng Turner'],['47 nhiễm sắc thể, XXY','mắc hội chứng Klinefelter'],['46 nhiễm sắc thể, nhiễm sắc thể 5 ngắn hơn bình thường','mắc hội chứng mèo kêu'],['46 nhiễm sắc thể, XX, cấu trúc bình thường','là nữ bình thường về nhiễm sắc thể']]);
CH(14,{
  q1:['VD',[
    ['Quan sát tế bào rễ của một cây có 2n = 14 đếm được 21 nhiễm sắc thể ở nhiều tế bào. Cây này là','thể tam bội',['thể ba','thể tứ bội','thể một'],'21 = 3 · 7.'],
    ['Quan sát tế bào rễ của một cây có 2n = 24 đếm được 25 nhiễm sắc thể ở nhiều tế bào. Cây này là','thể ba',['thể tam bội','thể một','thể tứ bội'],'25 = 24 + 1.'],
    ['Trên tiêu bản, một tế bào có 44 nhiễm sắc thể còn 29 tế bào khác có 46. Kết luận hợp lí là','người này có bộ nhiễm sắc thể bình thường, tế bào kia có thể bị mất nhiễm sắc thể khi làm tiêu bản',['người này là thể một kép','người này mắc hội chứng Turner','loài người có 2n = 44'],'Phải dựa vào số đông tế bào.']]],
  q2:['TH',[
    ['Mục đích của việc nhuộm tiêu bản nhiễm sắc thể là','làm nhiễm sắc thể bắt màu rõ để quan sát',['làm nhiễm sắc thể co ngắn','gây đột biến','làm tế bào phân chia'],'Có thể nhuộm Giemsa để thấy các băng sáng, tối.'],
    ['Quan sát khí khổng ở lá cây tứ bội so với cây lưỡng bội thường thấy','tế bào khí khổng to hơn',['tế bào khí khổng nhỏ hơn','không có khí khổng','khí khổng luôn đóng'],'Tế bào đa bội có kích thước lớn.'],
    ['Tế bào nào của người <b>không</b> dùng được để lập karyotype?','hồng cầu trưởng thành',['bạch cầu','tế bào dịch ối','tế bào da nuôi cấy'],'Hồng cầu trưởng thành không có nhân.']]],
  q3:['NB',[
    ['Vật kính nào của kính hiển vi thường dùng để đếm số nhiễm sắc thể?','40x hoặc 100x',['4x','0x','chỉ dùng thị kính'],'Nhiễm sắc thể rất nhỏ.'],
    ['Số nhiễm sắc thể trong tế bào sinh dưỡng của người bình thường là','46',['23','44','48'],'22 cặp thường và 1 cặp giới tính.'],
    ['Hội chứng Down được phát hiện trên karyotype nhờ có','ba chiếc nhiễm sắc thể 21',['hai chiếc nhiễm sắc thể 21','một chiếc nhiễm sắc thể X','nhiễm sắc thể 5 bị ngắn'],'Bình thường chỉ có hai chiếc.']]]});
BT(14,{n1:[['TH','TH'],r=>{const k=r.pick([[47,'thể ba'],[45,'thể một']]),n=r.int(3,9);return{d:`Quan sát tế bào của một người bệnh ở kì giữa nguyên phân đếm được ${k[0]} nhiễm sắc thể kép.`,h:'số chromatid trong tế bào này',a:2*k[0],u:'chromatid',w:[k[0],92,k[0]*4],s:`Mỗi nhiễm sắc thể kép có 2 chromatid: ${k[0]} · 2 = ${2*k[0]}.`}}]});
DB(14,{d1:['VD',r=>({d:`Một nhóm đếm số nhiễm sắc thể trong 50 tế bào rễ của bốn cây cùng loài (2n = 20):${hinhBangS([['Cây','1','2','3','4'],['Số nhiễm sắc thể ở đa số tế bào',20,21,30,40]])}`,i:[
  ['Cây 2 là thể ba.','Cây 2 là thể tam bội.','21 = 2n + 1.'],
  ['Cây 3 thường không có hạt hoặc rất ít hạt.','Cây 3 thường có rất nhiều hạt.','30 = 3n: giảm phân rối loạn.'],
  ['Cây 4 có thể được tạo ra bằng cách xử lí colchicine.','Cây 4 được tạo ra do đột biến gene.','40 = 4n: thoi phân bào bị ức chế.'],
  ['Cây 1 không mang đột biến số lượng nhiễm sắc thể.','Cây 1 chắc chắn không mang bất kì đột biến nào.','Đếm số lượng không phát hiện được đột biến gene, đột biến cấu trúc nhỏ.']]})]});
HD(14,{h1:['TH','Vì sao khi vẽ lại tiêu bản nhiễm sắc thể cần ghi rõ độ phóng đại?','Để biết kích thước thật và so sánh được giữa các hình.',['Để nhiễm sắc thể có màu đậm hơn.','Để đếm được số gene.','Để tiêu bản không bị khô.'],'Cùng một nhiễm sắc thể trông khác nhau ở độ phóng đại khác nhau.'],
 h2:['VD','Quan sát hai tiêu bản lá: lá A có tế bào khí khổng to và ít khí khổng trên cùng diện tích hơn lá B. Dự đoán nào hợp lí?','Lá A có thể lấy từ cây tứ bội.',['Lá A lấy từ cây đơn bội.','Lá B lấy từ cây tứ bội.','Hai lá lấy từ hai cây có cùng bộ nhiễm sắc thể 4n.'],'Tế bào đa bội to hơn; cần đếm nhiễm sắc thể để khẳng định.']});
CTL(14,{t1:['VD','Em quan sát ảnh karyotype của một người có 47 nhiễm sắc thể, trong đó có XXY.',[
  ['Xác định giới tính, dạng đột biến và tên hội chứng.',[['Nam giới (có Y), thể ba nhiễm sắc thể giới tính.',.25],['Hội chứng Klinefelter.',.25]]],
  ['Nêu một cơ chế hình thành dạng đột biến này.',[['Cặp nhiễm sắc thể giới tính của mẹ không phân li trong giảm phân tạo trứng XX (hoặc bố tạo tinh trùng XY).',.25],['Trứng XX kết hợp với tinh trùng Y tạo hợp tử XXY.',.25]]]]]});
/* ---------------- Bài 15. Di truyền gene ngoài nhân ---------------- */
KP(15,'p','NB','di truyền gene ngoài nhân',[
  ['Gene ngoài nhân nằm trong ti thể và lục lạp.','Gene ngoài nhân nằm trong ribosome và lysosome.','Ti thể, lục lạp có DNA riêng.'],
  ['Tính trạng do gene ngoài nhân quy định di truyền theo dòng mẹ.','Tính trạng do gene ngoài nhân quy định di truyền theo dòng bố.','Hợp tử nhận tế bào chất chủ yếu từ trứng.'],
  ['Lai thuận và lai nghịch cho kết quả khác nhau, con luôn giống mẹ.','Lai thuận và lai nghịch cho kết quả giống nhau.','Đặc điểm nhận biết di truyền ngoài nhân.'],
  ['DNA ti thể có dạng mạch kép, vòng.','DNA ti thể có dạng mạch đơn, thẳng.','Giống DNA vùng nhân của vi khuẩn.'],
  ['Một tế bào có thể chứa nhiều bản sao của DNA ti thể.','Mỗi tế bào chỉ có hai bản sao của DNA ti thể.','Mỗi tế bào có nhiều ti thể, mỗi ti thể có nhiều DNA.'],
  ['DNA ti thể được dùng để nghiên cứu nguồn gốc loài người theo dòng mẹ.','DNA ti thể được dùng để xác định quan hệ cha – con.','DNA ti thể chỉ truyền từ mẹ sang con.'],
  ['Bất dục đực tế bào chất được ứng dụng để tạo hạt lai.','Bất dục đực tế bào chất làm cây không tạo được hoa cái.','Không cần khử nhị ở cây làm mẹ.']]);
BG(15,'b',['TH','VD'],{a:'Đặc điểm di truyền của tính trạng do gene # quy định là',b:'Tính trạng có đặc điểm “#” do gene nằm ở đâu quy định?',c:'vị trí gene và đặc điểm di truyền',p:'Tính trạng do gene # quy định có đặc điểm @'},[
  ['trong ti thể, lục lạp','con có kiểu hình giống mẹ trong cả lai thuận và lai nghịch'],['trên nhiễm sắc thể thường','lai thuận và lai nghịch cho kết quả giống nhau'],['trên nhiễm sắc thể X (không có allele trên Y)','di truyền chéo, tỉ lệ kiểu hình khác nhau ở hai giới'],['trên nhiễm sắc thể Y (không có allele trên X)','di truyền thẳng từ bố cho con trai']]);
PL(15,'l',['TH','TH'],{n:'Đặc điểm',p:'là của gene ngoài nhân',kp:'là của gene trong nhân',g:'Gene ngoài nhân nằm trên DNA vòng của ti thể, lục lạp, không phân chia đều khi phân bào'},['di truyền theo dòng mẹ','nằm trên DNA dạng vòng','không được phân chia đều cho các tế bào con','có thể có hàng trăm bản sao trong tế bào'],['nằm trên nhiễm sắc thể','được phân chia đồng đều khi phân bào','tồn tại thành cặp allele ở tế bào lưỡng bội','tuân theo quy luật phân li của Mendel']);
CH(15,{
  q1:['VD',[
    ['Lai cây hoa phấn: ♀ cành lá xanh × ♂ cành lá trắng cho đời con toàn lá xanh; ♀ cành lá trắng × ♂ cành lá xanh cho đời con toàn lá trắng. Gene quy định màu lá nằm ở','lục lạp',['nhiễm sắc thể thường','nhiễm sắc thể X','ribosome'],'Đời con luôn giống mẹ.'],
    ['Người mẹ bị bệnh do đột biến gene ti thể, bố bình thường. Con của họ','đều có nguy cơ mắc bệnh, mức độ nặng nhẹ khác nhau',['chỉ con trai mắc bệnh','chỉ con gái mắc bệnh','không người con nào mắc bệnh'],'Mọi con đều nhận ti thể từ trứng.'],
    ['Người bố bị bệnh do đột biến gene ti thể, mẹ bình thường. Khả năng con bị bệnh này là','hầu như không có',['100%','50%','25%'],'Ti thể của tinh trùng hầu như không vào hợp tử.'],
    ['Để xác định mối quan hệ huyết thống theo dòng mẹ của hài cốt liệt sĩ, người ta so sánh','trình tự DNA ti thể với người thân họ ngoại',['nhóm máu với người cha','DNA nhiễm sắc thể Y với chị gái','số lượng ribosome'],'DNA ti thể bền, có nhiều bản sao, di truyền theo dòng mẹ.']]],
  q2:['TH',[
    ['Vì sao gene trong tế bào chất di truyền theo dòng mẹ?','khi thụ tinh, tinh trùng hầu như chỉ truyền nhân cho hợp tử',['tinh trùng không có nhân','trứng không có tế bào chất','bố không có ti thể'],'Tế bào chất của hợp tử chủ yếu từ trứng.'],
    ['Sự phân bố không đều ti thể đột biến khi phân bào làm cho','các tế bào, mô bị ảnh hưởng ở mức độ khác nhau',['mọi tế bào đều giống nhau','bệnh không biểu hiện','nhiễm sắc thể bị mất'],'Vì vậy bệnh ti thể biểu hiện rất đa dạng.'],
    ['Kĩ thuật thay thế ti thể giúp người mẹ mang bệnh ti thể sinh con khoẻ mạnh bằng cách','chuyển nhân trứng của mẹ sang trứng đã loại nhân của người hiến có ti thể bình thường',['tiêm ti thể vào máu mẹ','thay toàn bộ nhiễm sắc thể của mẹ','gây đột biến ngược ở ti thể'],'Con có gene nhân của bố mẹ, gene ti thể của người hiến trứng.']]]});
DT(15,{d1:['VD','Ở ngựa đực và lừa cái, người ta lai thuận nghịch: ngựa cái × lừa đực cho con la; lừa cái × ngựa đực cho con bác-đô, hai con lai khác nhau về hình dạng, sức làm việc.',[
  ['Con la nhận DNA ti thể từ ngựa.','Con la nhận DNA ti thể từ lừa.','Mẹ của con la là ngựa cái.'],
  ['Kết quả lai thuận nghịch khác nhau cho thấy tế bào chất của mẹ có ảnh hưởng đến con.','Kết quả lai thuận nghịch khác nhau chứng tỏ gene trong nhân không có vai trò.','Cả gene nhân và gene ngoài nhân đều có vai trò.'],
  ['Con la và con bác-đô có số lượng nhiễm sắc thể bằng nhau.','Con la có số nhiễm sắc thể gấp đôi con bác-đô.','Đều nhận n của ngựa và n của lừa.'],
  ['Con la thường bất thụ.','Con la sinh sản hữu tính bình thường.','Nhiễm sắc thể của ngựa và lừa không tương đồng.']]]});
BT(15,{n1:[['VD','VD'],r=>{const a=r.int(2,6)*50,b=r.int(2,5)*50;return{d:`Ở hoa phấn, màu lá do gene lục lạp quy định. Phép lai 1: ♀ lá xanh × ♂ lá trắng được ${a} cây con. Phép lai 2: ♀ lá trắng × ♂ lá xanh được ${b} hạt nảy mầm thành cây con.`,h:'tổng số cây con lá xanh của hai phép lai',a,u:'cây',w:[a+b,b===a?a/2:b,(a+b)/2],s:`Con giống mẹ: phép lai 1 cho ${a} cây lá xanh, phép lai 2 cho cây lá trắng.`}}]});
CTL(15,{t1:['VD','Gene trong tế bào chất có cách di truyền khác gene trong nhân.',[
  ['Nêu hai đặc điểm của di truyền ngoài nhân và giải thích.',[['Kết quả lai thuận nghịch khác nhau, con mang tính trạng của mẹ (di truyền theo dòng mẹ).',.25],['Do hợp tử nhận tế bào chất, ti thể, lục lạp chủ yếu từ trứng.',.25]]],
  ['Trình bày cách nhận biết một tính trạng do gene ngoài nhân hay gene trên nhiễm sắc thể X quy định.',[['Tiến hành lai thuận và lai nghịch, theo dõi kiểu hình ở cả hai giới.',.25],['Nếu con luôn giống mẹ ở cả hai giới thì gene ngoài nhân; nếu tỉ lệ kiểu hình khác nhau ở hai giới thì gene trên X.',.25]]]]]});
/* ---------------- Bài 16. Tương tác giữa kiểu gene với môi trường và thành tựu chọn giống ---------------- */
KP(16,'p','NB','tương tác giữa kiểu gene với môi trường và chọn giống',[
  ['Kiểu hình là kết quả tương tác giữa kiểu gene và môi trường.','Kiểu hình chỉ do môi trường quyết định.','Bố mẹ truyền cho con kiểu gene, không truyền tính trạng có sẵn.'],
  ['Thường biến là những biến đổi kiểu hình của cùng một kiểu gene do môi trường, không di truyền.','Thường biến là những biến đổi kiểu gene, di truyền được.','Ví dụ: cây rau mác thay đổi hình dạng lá theo môi trường.'],
  ['Mức phản ứng là tập hợp các kiểu hình của một kiểu gene ở các môi trường khác nhau.','Mức phản ứng là tập hợp các kiểu gene của một quần thể.','Mức phản ứng do kiểu gene quy định và di truyền được.'],
  ['Tính trạng số lượng thường có mức phản ứng rộng.','Tính trạng chất lượng thường có mức phản ứng rộng hơn tính trạng số lượng.','Ví dụ: năng suất, sản lượng sữa.'],
  ['Trong trồng trọt, giống quy định giới hạn năng suất, kĩ thuật quyết định năng suất cụ thể.','Trong trồng trọt, kĩ thuật tốt làm năng suất tăng vô hạn, không phụ thuộc vào giống.','Năng suất nằm trong mức phản ứng của giống.'],
  ['Ưu thế lai biểu hiện cao nhất ở F1 và giảm dần qua các thế hệ.','Ưu thế lai tăng dần qua các thế hệ tự thụ phấn.','Tỉ lệ dị hợp giảm dần.'],
  ['Lai hữu tính tạo ra nguồn biến dị tổ hợp cho chọn giống.','Lai hữu tính làm mất hết biến dị tổ hợp.','Từ biến dị tổ hợp chọn ra dạng mong muốn.']]);
BG(16,'b',['TH','VD'],{a:'Hiện tượng # là ví dụ về',b:'Hiện tượng nào sau đây là ví dụ về #?',c:'ảnh hưởng của môi trường đến kiểu hình và các loại biến dị',p:'Hiện tượng # là ví dụ về @'},[
  ['cây hoa cẩm tú cầu có màu hoa thay đổi theo độ pH của đất','thường biến'],['người bị bệnh hồng cầu hình liềm','đột biến gene'],['đời con có tổ hợp tính trạng khác bố mẹ','biến dị tổ hợp'],['con lai F1 có năng suất cao hơn cả bố và mẹ','ưu thế lai'],['cây cải tứ bội có lá to, dày','đột biến số lượng nhiễm sắc thể']]);
CH(16,{
  q1:['VD',[
    ['Thỏ Himalaya có lông trắng, riêng tai, chân, đuôi, mõm lông đen. Nếu cạo lông trắng ở lưng và buộc cục nước đá, lông mọc lại có màu','đen',['trắng','xám đều toàn thân','vàng'],'Nhiệt độ thấp giúp enzyme tổng hợp melanin hoạt động.'],
    ['Không nên dùng con lai F1 có ưu thế lai để làm giống vì','ở thế hệ sau ưu thế lai giảm, đời con phân tính',['F1 không sinh sản được','F1 có năng suất thấp','F1 là thể đột biến'],'Tỉ lệ dị hợp giảm, xuất hiện kiểu gene đồng hợp lặn.'],
    ['Một giống lúa cho năng suất tối đa 10 tấn/ha. Muốn vượt mức này, nông dân cần','thay bằng giống mới có mức phản ứng phù hợp',['bón thêm thật nhiều phân đạm','tưới thật nhiều nước','trồng thật dày'],'Kiểu gene quy định giới hạn năng suất.'],
    ['Để xác định mức phản ứng của một kiểu gene ở cây trồng, cần','trồng các cây có cùng kiểu gene trong các môi trường khác nhau',['trồng các cây khác kiểu gene trong cùng môi trường','trồng một cây duy nhất','gây đột biến cho cây'],'Có thể tạo cây cùng kiểu gene bằng giâm cành, nuôi cấy mô.']]],
  q2:['TH',[
    ['Trẻ bị bệnh PKU nếu được phát hiện sớm và ăn kiêng phù hợp vẫn phát triển bình thường. Điều này cho thấy','môi trường ảnh hưởng đến sự biểu hiện kiểu hình',['chế độ ăn làm thay đổi kiểu gene','bệnh PKU không do gene','thường biến di truyền được'],'Kiểu gene không đổi nhưng kiểu hình khác nhau.'],
    ['Quy trình tạo giống thuần dựa trên biến dị tổ hợp là','lai các dòng khác nhau → chọn tổ hợp gene mong muốn → tự thụ phấn hoặc giao phối gần để tạo dòng thuần',['tự thụ phấn → gây đột biến → lai khác loài','chọn tổ hợp gene → lai khác dòng → gây đa bội','gây đột biến → nhân bản vô tính'],'Dòng thuần ổn định về di truyền.'],
    ['Giống lúa ST25 của Việt Nam được tạo ra chủ yếu nhờ','lai tạo và chọn lọc qua nhiều thế hệ',['chuyển gene từ động vật','nhân bản vô tính','lai với ngô'],'Thành tựu chọn giống bằng lai hữu tính.']]]});
DB(16,{d1:['VD',r=>({d:`Trồng ba giống lúa A, B, C ở ba mức phân bón, năng suất (tấn/ha) như sau:${hinhBangS([['Mức phân bón','Thấp','Trung bình','Cao'],['Giống A','5,0','5,3','5,4'],['Giống B','3,2','6,1','8,5'],['Giống C','4,1','6,4','6,6']])}`,i:[
  ['Giống B có mức phản ứng rộng nhất về năng suất.','Giống A có mức phản ứng rộng nhất về năng suất.','Năng suất giống B dao động từ 3,2 đến 8,5 tấn/ha.'],
  ['Ở vùng đất nghèo, ít phân bón nên trồng giống A.','Ở vùng đất nghèo, ít phân bón nên trồng giống B.','Giống A cho năng suất cao nhất ở mức phân thấp.'],
  ['Sự khác nhau về năng suất của giống B ở ba mức phân bón là thường biến.','Sự khác nhau về năng suất của giống B ở ba mức phân bón là đột biến.','Cùng kiểu gene, khác môi trường.'],
  ['Mức phản ứng của mỗi giống do kiểu gene quy định.','Mức phản ứng của mỗi giống do lượng phân bón quy định.','Kiểu gene quy định khả năng phản ứng trước môi trường.']]})]});
BT(16,{n1:[['VD','VD'],r=>{const a=r.int(30,60)/10,b=r.int(30,60)/10,k=lam((a+b)/2+r.int(10,25)/10,1);return{d:`Dòng ngô thuần A cho năng suất ${so(a)} tấn/ha, dòng B cho ${so(b)} tấn/ha. Con lai F1 cho ${so(k)} tấn/ha. Ưu thế lai so với trung bình của bố mẹ là hiệu giữa năng suất F1 và năng suất trung bình của hai dòng bố mẹ.`,h:'mức ưu thế lai về năng suất',a:lam(k-(a+b)/2,2),u:'tấn/ha',w:[lam(k-Math.max(a,b),2),lam(k-Math.min(a,b)+.1,2),lam((a+b)/2,2)],s:`${so(k)} − (${so(a)} + ${so(b)}) : 2 = ${so(lam(k-(a+b)/2,2))} tấn/ha.`}}],
 n2:[['VD','VD'],r=>{const n=r.int(2,5);return{d:`Cho cây dị hợp Aa tự thụ phấn liên tiếp ${n} thế hệ để tạo dòng thuần.`,h:'tỉ lệ kiểu gene dị hợp ở thế hệ cuối (tính theo %)',a:100/2**n,u:'%',w:[100/2**(n-1),100-100/2**n,50/2**n],s:`100% · (1/2)${sup(n)} = ${so(100/2**n)}%.`,tr:n===5?2:n===4?2:null}}]});
CTL(16,{t1:['VD','Trong sản xuất nông nghiệp, giống, nước, phân, chăm sóc đều ảnh hưởng đến năng suất.',[
  ['Phân biệt thường biến và đột biến.',[['Thường biến: biến đổi kiểu hình do môi trường, đồng loạt, có hướng, không di truyền.',.25],['Đột biến: biến đổi vật chất di truyền, riêng lẻ, không định hướng, di truyền được.',.25]]],
  ['Vì sao cùng một giống lúa, hai gia đình thu được năng suất khác nhau?',[['Năng suất là kết quả tương tác giữa kiểu gene (giống) và môi trường, kĩ thuật chăm sóc.',.25],['Chăm sóc khác nhau tạo ra các thường biến khác nhau trong mức phản ứng của giống.',.25]]]]]});
/* ---------------- Bài 17. Thực hành: Thí nghiệm về thường biến ở cây trồng ---------------- */
KP(17,'p','NB','thí nghiệm về thường biến ở cây trồng',[
  ['Các cây thí nghiệm phải có kiểu gene giống nhau.','Các cây thí nghiệm phải có kiểu gene khác nhau.','Khi đó khác biệt kiểu hình là do môi trường.'],
  ['Có thể tạo các cây cùng kiểu gene bằng giâm cành từ một cây mẹ.','Có thể tạo các cây cùng kiểu gene bằng gieo hạt của cây lai F1.','Hạt của cây lai F1 có kiểu gene khác nhau.'],
  ['Mỗi lần thí nghiệm chỉ nên thay đổi một yếu tố môi trường.','Mỗi lần thí nghiệm nên thay đổi đồng thời nhiều yếu tố môi trường.','Để xác định đúng tác động của từng yếu tố.'],
  ['Biến đổi quan sát được trong thí nghiệm là thường biến, không di truyền.','Biến đổi quan sát được trong thí nghiệm là đột biến gene.','Đưa về điều kiện cũ, chồi mới có kiểu hình ban đầu.'],
  ['Cần đo các chỉ tiêu định lượng như chiều cao, số lá, diện tích lá.','Chỉ cần nhận xét bằng cảm tính cây xanh hay héo.','Số liệu giúp so sánh khách quan.'],
  ['Mỗi điều kiện nên có nhiều cây để tính giá trị trung bình.','Mỗi điều kiện chỉ cần một cây là đủ.','Giảm sai số ngẫu nhiên.']]);
BG(17,'b',['TH','VD'],{a:'Trong thí nghiệm về thường biến, việc # nhằm',b:'Trong thí nghiệm về thường biến, việc làm nào nhằm #?',c:'ý nghĩa các bước thí nghiệm về thường biến',p:'Việc # nhằm @'},[
  ['dùng các cành giâm từ một cây mẹ','bảo đảm các cây có cùng kiểu gene'],['trồng cây ở các điều kiện ánh sáng khác nhau','tạo ra môi trường khác nhau để so sánh kiểu hình'],['giữ nguyên lượng nước, phân, đất','loại trừ ảnh hưởng của các yếu tố khác'],['đo chiều cao cây định kì','thu số liệu để so sánh']]);
CH(17,{
  q1:['VD',[
    ['Trồng các cành rau muống cùng một gốc ở nơi có nắng và nơi râm. Cây nơi râm có thân dài, lá nhạt màu. Kết luận là','ánh sáng ảnh hưởng đến kiểu hình của cây',['ánh sáng làm thay đổi kiểu gene','cây nơi râm bị đột biến','kiểu gene hai nhóm khác nhau'],'Các cây có cùng kiểu gene.'],
    ['Để chứng minh sự khác nhau về màu lá trong thí nghiệm là thường biến, cần','chuyển cây về cùng một điều kiện và theo dõi lá mới mọc',['gây đột biến cho cây','lai hai cây với nhau','cắt bỏ rễ cây'],'Nếu lá mới giống nhau thì khác biệt trước đó do môi trường.'],
    ['Một nhóm gieo hạt đậu lấy từ nhiều cây khác nhau ở hai loại đất rồi kết luận về thường biến. Sai sót là','các hạt có thể khác nhau về kiểu gene',['không dùng kính hiển vi','gieo quá nhiều hạt','dùng hai loại đất'],'Khác biệt có thể do cả kiểu gene và môi trường.']]],
  q2:['TH',[
    ['Loại cây phù hợp để làm thí nghiệm thường biến vì dễ giâm cành là','khoai lang, rau muống',['lúa, ngô','cau, dừa','thông, bách'],'Tạo nhanh nhiều cây cùng kiểu gene.'],
    ['Cây dừa cạn, hoa cẩm tú cầu trồng ở đất chua và đất kiềm có thể khác nhau về màu hoa. Yếu tố tác động là','độ pH của đất',['thời gian chiếu sáng','gió','kiểu gene'],'Độ pH ảnh hưởng đến sắc tố hoa cẩm tú cầu.'],
    ['Trong báo cáo thí nghiệm, bảng số liệu nên có','giá trị trung bình của mỗi nhóm cây',['chỉ cây cao nhất','chỉ cây thấp nhất','tên người trồng'],'Giá trị trung bình đại diện cho cả nhóm.']]]});
BT(17,{n1:[['TH','TH'],r=>{const m=r.int(18,30),D=r.pick([[-2,-1,0,1,2],[-3,0,1,2,0],[-1,1,-2,2,0]]),v=r.shuffle(D.map(x=>m+x));return{d:`Chiều cao của 5 cây trồng nơi đủ sáng lần lượt là ${v.join('; ')} (cm).`,h:'chiều cao trung bình của nhóm cây này',a:m,u:'cm',w:[m+1,m-1,5*m],s:`(${v.join(' + ')}) : 5 = ${m} cm.`}}]});
DB(17,{d1:['VD',r=>{const a=r.int(38,44),b=r.int(24,29);return{d:`Giâm 40 đoạn thân từ một cây khoai lang, chia đều vào hai điều kiện, tưới nước và bón phân như nhau. Kết quả sau 4 tuần:${hinhBangS([['Chỉ tiêu (trung bình)','Đủ sáng','Che bóng'],['Chiều dài thân (cm)',b,a],['Diện tích một lá (cm²)',32,41],['Độ dày lá (mm)','0,42','0,27']])}`,i:[
  ['Hai nhóm cây có cùng kiểu gene.','Hai nhóm cây có kiểu gene khác nhau.','Các đoạn thân lấy từ một cây mẹ.'],
  ['Ở nơi che bóng, lá rộng và mỏng hơn.','Ở nơi che bóng, lá hẹp và dày hơn.','41 cm² so với 32 cm²; 0,27 mm so với 0,42 mm.'],
  ['Những khác biệt này là thường biến.','Những khác biệt này là đột biến.','Do ánh sáng khác nhau tác động lên cùng kiểu gene.'],
  ['Nếu đưa cây che bóng ra nơi đủ sáng, lá mới mọc sẽ nhỏ và dày hơn.','Nếu đưa cây che bóng ra nơi đủ sáng, lá mới mọc vẫn rộng và mỏng như cũ.','Kiểu hình thay đổi theo môi trường.']]}}]});
HD(17,{h1:['TH','Nhóm đối chứng trong thí nghiệm nghiên cứu ảnh hưởng của phân đạm đến màu lá là nhóm nào?','Nhóm cây được chăm sóc như nhau nhưng không bón thêm phân đạm.',['Nhóm cây được bón nhiều đạm nhất.','Nhóm cây khác loài.','Nhóm cây không được tưới nước.'],'Chỉ khác nhóm thí nghiệm ở yếu tố phân đạm.'],
 h2:['VD','Kết quả giữa các cây trong cùng một chậu chênh lệch nhau nhiều. Cách làm giảm sai số là gì?','Tăng số cây mỗi nhóm và lặp lại thí nghiệm.',['Chỉ chọn cây cao nhất để báo cáo.','Bỏ nhóm đối chứng.','Thay đổi loài cây.'],'Mẫu lớn giúp giá trị trung bình đáng tin cậy.']});
CTL(17,{t1:['VD','Em muốn chứng minh ánh sáng ảnh hưởng đến kiểu hình của cây rau muống.',[
  ['Nêu cách bố trí thí nghiệm.',[['Giâm nhiều đoạn thân từ một cây rau muống, chia thành hai nhóm, trồng nơi đủ sáng và nơi che bóng.',.25],['Các điều kiện đất, nước, phân bón giống nhau; đo chiều dài thân, diện tích lá sau 3 – 4 tuần.',.25]]],
  ['Dự đoán kết quả và rút ra kết luận.',[['Nơi che bóng: thân dài, lá mỏng, nhạt màu; nơi đủ sáng: thân ngắn hơn, lá dày, xanh đậm.',.25],['Cùng kiểu gene nhưng kiểu hình khác nhau do môi trường: đó là thường biến.',.25]]]]]});
/* ---------------- Bài 18. Di truyền học quần thể ---------------- */
KP(18,'p','NB','di truyền học quần thể',[
  ['Vốn gene là tập hợp các allele của tất cả các gene trong quần thể tại một thời điểm.','Vốn gene là tập hợp các gene trong một cá thể.','Vốn gene thể hiện qua tần số allele và tần số kiểu gene.'],
  ['Quần thể tự thụ phấn có tỉ lệ dị hợp giảm dần, đồng hợp tăng dần.','Quần thể tự thụ phấn có tỉ lệ dị hợp tăng dần qua các thế hệ.','Sau mỗi thế hệ, tỉ lệ dị hợp giảm một nửa.'],
  ['Tự thụ phấn làm thay đổi tần số kiểu gene nhưng không làm thay đổi tần số allele.','Tự thụ phấn làm thay đổi tần số allele qua mỗi thế hệ.','Chỉ cách sắp xếp allele vào kiểu gene thay đổi.'],
  ['Cấu trúc p<sup>2</sup> AA + 2pq Aa + q<sup>2</sup> aa = 1 là của quần thể cân bằng Hardy – Weinberg.','Cấu trúc p AA + pq Aa + q aa = 1 là của quần thể cân bằng Hardy – Weinberg.','p + q = 1.'],
  ['Quần thể ngẫu phối có tính đa dạng di truyền cao.','Quần thể tự thụ phấn có tính đa dạng di truyền cao hơn quần thể ngẫu phối.','Ngẫu phối tạo nhiều biến dị tổ hợp.'],
  ['Điều kiện nghiệm đúng định luật Hardy – Weinberg gồm quần thể lớn, ngẫu phối, không có đột biến, chọn lọc, di – nhập gene.','Định luật Hardy – Weinberg đúng cho mọi quần thể trong mọi điều kiện.','Trong tự nhiên khó đáp ứng đủ các điều kiện.'],
  ['Giao phối gần dễ làm xuất hiện các kiểu hình lặn có hại.','Giao phối gần làm tăng tỉ lệ dị hợp.','Đồng hợp lặn tăng gây thoái hoá giống.']]);
BG(18,'b',['TH','VD'],{a:'Quần thể có đặc điểm “#” thì',b:'Quần thể nào sau đây có đặc điểm #?',c:'đặc điểm di truyền của các kiểu quần thể',p:'Quần thể # thì @'},[
  ['tự thụ phấn qua nhiều thế hệ','phân hoá thành các dòng thuần có kiểu gene khác nhau'],['ngẫu phối, kích thước lớn, không có nhân tố tiến hoá tác động','tần số allele và tần số kiểu gene ổn định qua các thế hệ'],['ngẫu phối trong tự nhiên, có nhiều gene đa allele','có rất nhiều loại kiểu gene, đa dạng di truyền cao'],['động vật giao phối cận huyết','có tỉ lệ đồng hợp tăng, dễ biểu hiện bệnh do gene lặn']]);
CH(18,{
  q1:['TH',[
    ['Quần thể nào sau đây đang ở trạng thái cân bằng di truyền?','0,36 AA : 0,48 Aa : 0,16 aa',['0,50 AA : 0,50 aa','0,30 AA : 0,60 Aa : 0,10 aa','0,20 AA : 0,60 Aa : 0,20 aa'],'p = 0,6, q = 0,4: p<sup>2</sup> = 0,36; 2pq = 0,48; q<sup>2</sup> = 0,16.'],
    ['Từ một quần thể chưa cân bằng về một gene trên nhiễm sắc thể thường, sau bao nhiêu thế hệ ngẫu phối thì đạt cân bằng?','1 thế hệ',['2 thế hệ','5 thế hệ','không bao giờ'],'Khi tần số allele ở hai giới bằng nhau.'],
    ['Ý nghĩa của định luật Hardy – Weinberg trong y học là','ước tính tỉ lệ người mang allele lặn gây bệnh trong quần thể',['chữa bệnh di truyền','xác định giới tính thai nhi','tạo ra allele mới'],'Từ tỉ lệ người bệnh q<sup>2</sup> suy ra q và 2pq.']]],
  q2:['VD',[
    ['Trồng ngô (cây giao phấn) mà cho tự thụ phấn qua nhiều thế hệ thì năng suất giảm vì','tỉ lệ đồng hợp lặn có hại tăng',['tỉ lệ dị hợp tăng','xuất hiện đột biến đa bội','tần số allele trội tăng'],'Đó là hiện tượng thoái hoá giống.'],
    ['Lúa tự thụ phấn nhiều thế hệ mà không bị thoái hoá vì','các gene lặn có hại đã bị chọn lọc đào thải từ lâu',['lúa không có gene lặn','lúa luôn dị hợp','lúa sinh sản vô tính'],'Quần thể lúa gồm các dòng thuần không mang gene xấu.'],
    ['Trong vườn thú, để tránh thoái hoá do giao phối gần, người ta thường','trao đổi con đực, con cái giữa các vườn thú',['cho giao phối giữa anh chị em ruột','chỉ giữ lại một cặp bố mẹ','giảm khẩu phần ăn'],'Tăng tỉ lệ dị hợp, đa dạng di truyền.']]]});
BT(18,{
  n1:[['TH','TH'],r=>{const D=r.int(1,6),H=r.int(1,4)*2-0,R=20-D*2-H;const a=D/10,h=H/20,q=lam(1-a-h,2),p=lam(a+h/2,3);if(q<0)return BT.x;return{d:`Một quần thể có thành phần kiểu gene: ${so(a)} AA : ${so(h)} Aa : ${so(q)} aa.`,h:'tần số allele A',a:p,u:'',w:[a,lam(1-p,3),lam(a+h,2)],s:`p = ${so(a)} + ${so(h)} : 2 = ${so(p)}.`,tr:String(p).length>4?2:null}}],
  n2:[['VD','VD'],r=>{const q=r.pick([.1,.2,.3,.4,.5,.6]),K=r.int(0,2),p=1-q,v=[q*q,2*p*q,1-q*q][K];return{d:`Một quần thể ngẫu phối đang ở trạng thái cân bằng di truyền có tần số allele a là ${so(q)}. Allele A trội hoàn toàn.`,h:`tỉ lệ cá thể ${['mang kiểu hình lặn','có kiểu gene dị hợp','mang kiểu hình trội'][K]}`,a:lam(v,2),u:'',w:[lam(q*q,2),lam(2*p*q,2),lam(1-q*q,2),q,lam(p*p,2),lam(p*q,2)].filter(x=>x!==lam(v,2)),s:[`q<sup>2</sup> = ${so(lam(v,2))}.`,`2pq = 2 · ${so(lam(p,1))} · ${so(q)} = ${so(lam(v,2))}.`,`1 − q<sup>2</sup> = ${so(lam(v,2))}.`][K]}}],
  n3:[['VD','VD'],r=>{const k=r.pick([[1,.1],[4,.2],[9,.3],[16,.4],[25,.5]]),N=r.pick([1000,2000,5000]);return{d:`Trong một quần thể người cân bằng di truyền có ${so(N)} người, ${so(N*k[0]/100)} người bị bệnh do allele lặn trên nhiễm sắc thể thường.`,h:'tỉ lệ người bình thường mang allele bệnh trong quần thể (tính theo %)',a:lam(200*k[1]*(1-k[1]),1),u:'%',w:[k[0],100-k[0],lam(100*k[1],1),lam(100*k[1]*(1-k[1]),1)],s:`q<sup>2</sup> = ${so(k[0]/100)} nên q = ${so(k[1])}, p = ${so(lam(1-k[1],1))}. 2pq = ${so(lam(2*k[1]*(1-k[1]),2))} = ${so(lam(200*k[1]*(1-k[1]),1))}%.`}}],
  n4:['VDC',r=>{const h=r.pick([.4,.8,.6,.2]),n=r.int(2,3),a=r.pick([.1,.2]),d=lam(1-h-a,1),dn=h/2**n;return{d:`Thế hệ xuất phát (P) của một quần thể tự thụ phấn có ${so(d)} AA : ${so(h)} Aa : ${so(a)} aa.`,h:`tỉ lệ kiểu gene aa ở thế hệ F${n} (làm tròn đến hàng phần trăm của 1)`,a:lam(a+(h-dn)/2,2),u:'',w:[lam(d+(h-dn)/2,2)||.05,lam(dn,2),lam(a+h-dn,2),a],s:`Aa ở F${n}: ${so(h)} : ${2**n} = ${so(dn)}. aa = ${so(a)} + (${so(h)} − ${so(dn)}) : 2 = ${so(lam(a+(h-dn)/2,4))}.`}}],
  n5:['VDC',r=>{const D=r.pick([[.2,.4,.4],[.3,.4,.3],[.1,.6,.3],[.4,.4,.2]]),k=r.pick([0,1]);const p=lam(D[0]+D[1]/2,2),q=lam(1-p,2);const A=D[0]+D[1],p2=D[0]/A+D[1]/A/2,q2=1-p2;return{d:`Một quần thể động vật ngẫu phối có thế hệ xuất phát ${so(D[0])} AA : ${so(D[1])} Aa : ${so(D[2])} aa. ${k?'Các cá thể aa không có khả năng sinh sản; các kiểu gene khác sinh sản bình thường.':'Các kiểu gene có sức sống, khả năng sinh sản như nhau.'}`,h:'tỉ lệ kiểu gene aa ở thế hệ F1 (làm tròn đến hàng phần trăm của 1)',a:lam((k?q2:q)**2,2),u:'',w:[lam((k?q:q2)**2,2)||.02,D[2],lam(k?q2:q,2),lam((k?p2:p)**2,2)],s:k?`Cá thể sinh sản: ${so(lam(D[0]/A,3))} AA : ${so(lam(D[1]/A,3))} Aa nên q = ${so(lam(q2,3))}. aa = q<sup>2</sup> ${ganS(q2**2,2)}.`:`q = ${so(D[2])} + ${so(D[1])} : 2 = ${so(q)}. aa = q<sup>2</sup> ${ganS(q*q,2)}.`}}]});
DB(18,{d1:['VD',r=>{const q=r.pick([.2,.3,.4]),p=lam(1-q,1),a=lam(p*p,2),h=lam(2*p*q,2),d=lam(q*q,2);return{d:`Ở một loài động vật ngẫu phối, lông đen (A) trội hoàn toàn so với lông trắng (a), gene nằm trên nhiễm sắc thể thường. Một quần thể cân bằng di truyền có ${so(d*100)}% cá thể lông trắng.`,i:[
  [`Tần số allele a là ${so(q)}.`,`Tần số allele a là ${so(d)}.`,`q<sup>2</sup> = ${so(d)}.`],
  [`Cá thể lông đen dị hợp chiếm ${so(h*100)}% quần thể.`,`Cá thể lông đen dị hợp chiếm ${so(a*100)}% quần thể.`,`2pq = ${so(h)}.`],
  ['Nếu không có nhân tố tiến hoá tác động, tỉ lệ lông trắng ở thế hệ sau không đổi.','Dù không có nhân tố tiến hoá tác động, tỉ lệ lông trắng ở thế hệ sau vẫn giảm dần.','Quần thể duy trì trạng thái cân bằng.'],
  ['Nếu con lông trắng bị săn bắt nhiều, tần số allele a sẽ giảm.','Nếu con lông trắng bị săn bắt nhiều, tần số allele a sẽ tăng.','Chọn lọc chống lại kiểu hình lặn.']]}}],
 d2:['VD',r=>{const D=r.pick([[.2,.8,0],[.4,.4,.2],[.1,.8,.1]]);const f=n=>[lam(D[0]+(D[1]-D[1]/2**n)/2,3),lam(D[1]/2**n,3)];return{d:`Một quần thể thực vật tự thụ phấn có thế hệ xuất phát: ${so(D[0])} AA : ${so(D[1])} Aa : ${so(D[2])} aa.`,i:[
  [`Tần số allele A là ${so(lam(D[0]+D[1]/2,2))} và không đổi qua các thế hệ.`,'Tần số allele A tăng dần qua các thế hệ.','Tự thụ phấn không làm thay đổi tần số allele.'],
  [`Ở F1, kiểu gene Aa chiếm ${so(f(1)[1])}.`,`Ở F1, kiểu gene Aa vẫn chiếm ${so(D[1])}.`,'Tỉ lệ dị hợp giảm một nửa.'],
  [`Ở F2, kiểu gene AA chiếm ${so(f(2)[0])}.`,`Ở F2, kiểu gene AA chiếm ${so(D[0])}.`,`${so(D[0])} + (${so(D[1])} − ${so(f(2)[1])}) : 2 = ${so(f(2)[0])}.`],
  ['Qua nhiều thế hệ, quần thể phân hoá thành các dòng thuần.','Qua nhiều thế hệ, quần thể đạt cân bằng Hardy – Weinberg với tỉ lệ dị hợp cao.','Tỉ lệ dị hợp tiến dần về 0.']]}}]});
CTL(18,{t1:['VD','Một quần thể người cân bằng di truyền có tỉ lệ người bị bạch tạng (aa) là 1/10 000.',[
  ['Tính tần số allele a và tần số allele A.',[['q<sup>2</sup> = 1/10 000 nên q = 0,01.',.25],['p = 1 − 0,01 = 0,99.',.25]]],
  ['Tính tỉ lệ người bình thường mang allele bệnh và rút ra nhận xét.',[['2pq = 2 · 0,99 · 0,01 = 0,0198 (khoảng 2%).',.25],['Phần lớn allele bệnh tồn tại ở người dị hợp bình thường nên khó loại bỏ hoàn toàn khỏi quần thể.',.25]]]]]});
}
