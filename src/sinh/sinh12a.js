/* ================================================================
   Sinh học 12 – Chương 1. Di truyền phân tử (Bài 1 – 6), Bài 7, SGK Kết nối tri thức
   Hậu tố: như sinh10b.js
   ================================================================ */
LY_G=12;
{
const BS={A:'T',T:'A',G:'C',C:'G'},RN={A:'U',T:'A',G:'C',C:'G'},ch=r=>r.pick(['A','T','G','C']);
const phanSoS=(a,b)=>`${a}/${b}`;
const ma=(s)=>s.replace(/(...)/g,'$1 ').trim();
/* ---------------- Bài 1. DNA và cơ chế tái bản DNA ---------------- */
KP(1,'p','NB','DNA và cơ chế tái bản DNA',[
  ['DNA cấu tạo theo nguyên tắc đa phân, đơn phân là nucleotide.','DNA cấu tạo theo nguyên tắc đa phân, đơn phân là amino acid.','Bốn loại nucleotide là A, T, G, C.'],
  ['Hai mạch của phân tử DNA chạy song song và ngược chiều nhau.','Hai mạch của phân tử DNA chạy song song và cùng chiều nhau.','Một mạch 5′ → 3′, mạch kia 3′ → 5′.'],
  ['A liên kết với T bằng 2 liên kết hydrogen, G liên kết với C bằng 3 liên kết hydrogen.','A liên kết với T bằng 3 liên kết hydrogen, G liên kết với C bằng 2 liên kết hydrogen.','DNA giàu cặp G–C bền với nhiệt hơn.'],
  ['DNA tái bản theo nguyên tắc bổ sung và nguyên tắc bán bảo toàn.','DNA tái bản theo nguyên tắc bảo toàn hoàn toàn.','Mỗi DNA con có một mạch của DNA mẹ và một mạch mới.'],
  ['DNA polymerase tổng hợp mạch mới theo chiều 5′ → 3′.','DNA polymerase tổng hợp mạch mới theo chiều 3′ → 5′.','Vì vậy một mạch được tổng hợp liên tục, một mạch gián đoạn.'],
  ['Ở mỗi chạc tái bản, một mạch mới được tổng hợp gián đoạn thành các đoạn Okazaki.','Ở mỗi chạc tái bản, cả hai mạch mới đều được tổng hợp liên tục.','Các đoạn Okazaki được nối lại nhờ enzyme ligase.'],
  ['Tái bản DNA ở sinh vật nhân thực diễn ra tại nhiều điểm trên một phân tử DNA.','Tái bản DNA ở sinh vật nhân thực chỉ bắt đầu tại một điểm duy nhất trên mỗi phân tử DNA.','DNA vi khuẩn dạng vòng chỉ có một điểm khởi đầu tái bản.'],
  ['Trình tự nucleotide của DNA mang thông tin di truyền.','Số lượng đường deoxyribose của DNA mang thông tin di truyền.','Trình tự khác nhau quy định các sản phẩm khác nhau.']]);
BG(1,'b',['NB','TH'],{a:'Trong quá trình tái bản DNA, vai trò của # là',b:'Trong quá trình tái bản DNA, enzyme nào có vai trò #?',c:'vai trò của các enzyme trong tái bản DNA',p:'Trong tái bản DNA, vai trò của # là @'},[
  ['DNA polymerase','lắp các nucleotide tự do vào mạch mới theo nguyên tắc bổ sung'],['ligase','nối các đoạn Okazaki thành mạch liên tục'],['enzyme tháo xoắn (helicase)','tách hai mạch của phân tử DNA'],['RNA polymerase (primase)','tổng hợp đoạn RNA mồi']]);
PL(1,'l',['TH','TH'],{n:'Đặc điểm',p:'là của DNA',kp:'là của RNA',g:'DNA có đường deoxyribose, base T, thường hai mạch; RNA có đường ribose, base U, thường một mạch'},['có đường deoxyribose','có thymine','thường gồm hai mạch xoắn kép','lưu trữ thông tin di truyền ở hầu hết sinh vật'],['có đường ribose','có uracil','thường gồm một mạch','làm khuôn trực tiếp cho dịch mã']);
CH(1,{
  q1:['TH',[
    ['Enzyme nào nối các đoạn Okazaki với nhau?','ligase',['DNA polymerase','RNA polymerase','amylase'],'Ligase xúc tác hình thành liên kết phosphodiester.'],
    ['Vì sao một trong hai mạch mới phải tổng hợp gián đoạn?','DNA polymerase chỉ tổng hợp theo chiều 5′ → 3′ và hai mạch khuôn ngược chiều nhau',['một mạch khuôn bị hỏng','thiếu nucleotide tự do','hai mạch khuôn cùng chiều'],'Mạch khuôn 5′ → 3′ phải chờ tháo xoắn từng đoạn.'],
    ['Phân tử DNA mạch kép có số lượng nucleotide loại A luôn bằng loại','T',['G','C','U'],'Theo nguyên tắc bổ sung A = T, G = C.']]],
  q2:['VD',[
    ['Hai phân tử DNA cùng chiều dài. Phân tử 1 có 30% cặp G–C, phân tử 2 có 60% cặp G–C. Khi đun nóng','phân tử 2 tách mạch ở nhiệt độ cao hơn',['phân tử 1 tách mạch ở nhiệt độ cao hơn','hai phân tử tách mạch ở cùng nhiệt độ','cả hai không bao giờ tách mạch'],'Nhiều cặp G–C thì nhiều liên kết hydrogen hơn.'],
    ['Nguyên tắc bán bảo toàn được chứng minh bằng thí nghiệm nuôi <i>E. coli</i> trong môi trường <sup>15</sup>N rồi chuyển sang <sup>14</sup>N. Sau một thế hệ, DNA thu được','có một băng ở vị trí trung gian',['có hai băng nặng và nhẹ','chỉ có băng nặng','chỉ có băng nhẹ'],'Mỗi DNA có một mạch <sup>15</sup>N và một mạch <sup>14</sup>N.'],
    ['Phân tích một mẫu nucleic acid thấy A = 20%, T = 32%, G = 28%, C = 20%. Đây là','DNA mạch đơn',['DNA mạch kép','RNA mạch đơn','RNA mạch kép'],'Có T nên là DNA; A khác T nên không phải mạch kép.']]]});
BT(1,{
  n1:[['TH','TH'],r=>{const N=r.pick([1200,1500,1800,2000,2400,3000]),p=r.pick([15,20,30,35]);return{d:`Một gene có ${so(N)} nucleotide, trong đó nucleotide loại A chiếm ${p}%.`,h:'số nucleotide loại G của gene',a:N*(50-p)/100,u:'nucleotide',w:[N*p/100,N*(100-p)/100,N*(100-2*p)/100],s:`%G = 50% − ${p}% = ${50-p}%. Số G = ${so(N)} · ${50-p}% = ${so(N*(50-p)/100)}.`}}],
  n2:[['VD','VD'],r=>{const A=r.int(6,16)*50,G=r.int(6,16)*50+(r.int(0,1)?0:50),H=2*A+3*G;return{d:`Một gene có ${so(A)} nucleotide loại A và ${so(G)} nucleotide loại G.`,h:'số liên kết hydrogen của gene',a:H,u:'liên kết',w:[2*(A+G),3*A+2*G+(A===G?100:0),A+G],s:`H = 2A + 3G = 2 · ${so(A)} + 3 · ${so(G)} = ${so(H)}.`}}],
  n3:[['TH','VD'],r=>{const L=r.pick([204,255,306,408,510]);return{d:`Một gene có chiều dài ${L} nm; khoảng cách giữa hai cặp nucleotide kế tiếp là 0,34 nm.`,h:'tổng số nucleotide của gene',a:Math.round(L/.34)*2,u:'nucleotide',w:[Math.round(L/.34),L*10,Math.round(L/.34)*4],s:`Số cặp nucleotide: ${L} : 0,34 = ${so(Math.round(L/.34))}. Tổng số: ${so(Math.round(L/.34)*2)}.`}}],
  n4:[['VD','VD'],r=>{const k=r.int(3,6),n=r.pick([1,2,3,5]);return{d:`Chuyển ${n} vi khuẩn có vùng nhân chứa DNA chỉ gồm <sup>15</sup>N sang môi trường chỉ có <sup>14</sup>N, cho phân đôi ${k} lần liên tiếp.`,h:'số phân tử DNA vùng nhân chỉ chứa <sup>14</sup>N',a:n*(2**k-2),u:'phân tử',w:[n*2**k,2*n,n*(2**k-1)],s:`Tổng số DNA: ${n} · 2${sup(k)} = ${n*2**k}. Có ${2*n} phân tử còn một mạch <sup>15</sup>N. Còn lại ${n*(2**k-2)} phân tử.`}}],
  n5:['VDC',r=>{const k=r.int(2,3),A=r.pick([200,300,400,500]);return{d:`Một gene có A = ${A} nucleotide tái bản ${k} lần liên tiếp.`,h:'số nucleotide loại T môi trường nội bào cung cấp cho quá trình này',a:A*(2**k-1),u:'nucleotide',w:[A*2**k,A*k,A*(2**k-2)],s:`T = A = ${A}. Môi trường cung cấp: ${A} · (2${sup(k)} − 1) = ${so(A*(2**k-1))}.`}}]});
NX(1,{x1:['TH',r=>{let s='';for(let i=0;i<8;i++)s+=ch(r);const b=[...s].map(c=>BS[c]).join('');const w=[[...b].reverse().join(''),s,[...s].map(c=>RN[c]).join(''),b.slice(1)+b[0],[...s].reverse().join(''),b.slice(2)+b.slice(0,2)];return{q:`Một đoạn mạch DNA có trình tự 5′-${s}-3′. Trình tự của đoạn mạch bổ sung là`,a:`3′-${b}-5′`,w:w.filter((x,i,a)=>a.indexOf(x)===i&&x!==b).slice(0,3).map(x=>`3′-${x}-5′`),s:'A bổ sung với T, G bổ sung với C; hai mạch ngược chiều nhau.'}}]});
DT(1,{d1:['TH','Một phân tử DNA mạch kép ở vi khuẩn có 20% số nucleotide loại A.',[
  ['Số nucleotide loại T chiếm 20%.','Số nucleotide loại T chiếm 30%.','A = T.'],
  ['Số nucleotide loại G chiếm 30%.','Số nucleotide loại G chiếm 80%.','%G = 50% − 20% = 30%.'],
  ['Tỉ lệ (A + G) : (T + C) bằng 1.','Tỉ lệ (A + G) : (T + C) bằng 2.','A = T và G = C nên A + G = T + C.'],
  ['Phân tử DNA này có dạng vòng, một điểm khởi đầu tái bản.','Phân tử DNA này có dạng thẳng, nhiều điểm khởi đầu tái bản.','Đặc điểm của DNA vùng nhân ở vi khuẩn.']]],
 d2:['VD','Meselson và Stahl nuôi <i>E. coli</i> nhiều thế hệ trong môi trường chứa <sup>15</sup>N, sau đó chuyển sang môi trường chỉ chứa <sup>14</sup>N. DNA được tách ở các thế hệ và li tâm phân lớp theo khối lượng.',[
  ['Sau thế hệ thứ nhất, tất cả DNA có khối lượng trung gian.','Sau thế hệ thứ nhất, một nửa DNA nặng, một nửa DNA nhẹ.','Mỗi phân tử có một mạch <sup>15</sup>N và một mạch <sup>14</sup>N.'],
  ['Sau thế hệ thứ hai, một nửa số DNA có khối lượng trung gian.','Sau thế hệ thứ hai, tất cả DNA đều nhẹ.','Còn 2 trong 4 phân tử mang mạch <sup>15</sup>N.'],
  ['Kết quả ủng hộ mô hình tái bản bán bảo toàn.','Kết quả ủng hộ mô hình tái bản bảo toàn.','Mô hình bảo toàn không tạo ra DNA có khối lượng trung gian.'],
  ['Qua các thế hệ, tỉ lệ DNA nhẹ tăng dần.','Qua các thế hệ, tỉ lệ DNA nhẹ giảm dần.','Chỉ có 2 phân tử giữ mạch <sup>15</sup>N, tổng số phân tử tăng.']]]});
CTL(1,{t1:['TH','DNA có hai chức năng quan trọng là mang và truyền đạt thông tin di truyền.',[
  ['Nêu nguyên tắc bổ sung và nguyên tắc bán bảo toàn trong tái bản DNA.',[['Bổ sung: A liên kết với T, G liên kết với C.',.25],['Bán bảo toàn: mỗi DNA con gồm một mạch của DNA mẹ và một mạch mới tổng hợp.',.25]]],
  ['Vì sao hai DNA con giống nhau và giống DNA mẹ? Ý nghĩa của điều này?',[['Mạch mới được tổng hợp trên khuôn của mạch cũ theo nguyên tắc bổ sung.',.25],['Bảo đảm thông tin di truyền được truyền ổn định qua các thế hệ tế bào và cơ thể.',.25]]]]]});
/* ---------------- Bài 2. Gene, hệ gene và quá trình truyền đạt thông tin di truyền ---------------- */
KP(2,'p','NB','gene, phiên mã và dịch mã',[
  ['Gene là đoạn DNA mang thông tin mã hoá một chuỗi polypeptide hoặc một phân tử RNA.','Gene là đoạn protein mang thông tin mã hoá DNA.','Sản phẩm của gene có thể là tRNA, rRNA hoặc polypeptide.'],
  ['Mã di truyền có tính thoái hoá: nhiều bộ ba khác nhau cùng mã hoá một amino acid.','Mã di truyền có tính thoái hoá: một bộ ba mã hoá nhiều loại amino acid.','Mỗi bộ ba chỉ mã hoá một amino acid là tính đặc hiệu.'],
  ['Codon mở đầu trên mRNA là 5′-AUG-3′.','Codon mở đầu trên mRNA là 5′-UAA-3′.','UAA, UAG, UGA là các codon kết thúc.'],
  ['Trong phiên mã, mạch khuôn của gene có chiều 3′ → 5′.','Trong phiên mã, cả hai mạch của gene đều làm khuôn.','RNA được tổng hợp theo chiều 5′ → 3′.'],
  ['Dịch mã diễn ra tại ribosome.','Dịch mã diễn ra trong nhân tế bào.','Ribosome nằm ở tế bào chất.'],
  ['tRNA mang amino acid đến ribosome và có anticodon khớp với codon trên mRNA.','tRNA làm khuôn cho quá trình dịch mã.','mRNA làm khuôn cho dịch mã.'],
  ['Ở sinh vật nhân thực, mRNA sơ khai phải được cắt bỏ intron, nối các exon.','Ở vi khuẩn, mRNA phải được cắt bỏ exon trước khi dịch mã.','Gene của vi khuẩn không phân mảnh.'],
  ['Phiên mã ngược là quá trình tổng hợp DNA dựa trên khuôn RNA.','Phiên mã ngược là quá trình tổng hợp RNA dựa trên khuôn DNA.','Nhờ enzyme phiên mã ngược, ví dụ ở HIV.']]);
BG(2,'b',['NB','TH'],{a:'Trong quá trình truyền đạt thông tin di truyền, chức năng của # là',b:'Trong quá trình truyền đạt thông tin di truyền, phân tử nào có chức năng #?',c:'chức năng của các phân tử trong phiên mã, dịch mã',p:'Chức năng của # là @'},[
  ['mRNA','làm khuôn cho dịch mã'],['tRNA','vận chuyển amino acid tới ribosome'],['rRNA','tham gia cấu tạo ribosome'],['RNA polymerase','tổng hợp RNA dựa trên mạch khuôn của gene'],['enzyme phiên mã ngược','tổng hợp DNA từ khuôn RNA']]);
BG(2,'c',['TH','TH'],{a:'Đặc điểm # của mã di truyền nghĩa là',b:'Đặc điểm nào của mã di truyền thể hiện #?',c:'đặc điểm của mã di truyền',p:'Đặc điểm # nghĩa là @'},[
  ['tính đặc hiệu','mỗi bộ ba chỉ mã hoá một loại amino acid'],['tính thoái hoá','một amino acid có thể do nhiều bộ ba mã hoá'],['tính phổ biến','hầu hết các loài dùng chung một bộ mã di truyền'],['tính liên tục, không gối lên nhau','mã được đọc từ một điểm xác định theo từng bộ ba']]);
PL(2,'l',['TH','TH'],{n:'Đặc điểm',p:'là của phiên mã',kp:'là của dịch mã',g:'Phiên mã tạo RNA từ gene; dịch mã tạo chuỗi polypeptide từ mRNA'},['tạo ra phân tử RNA','cần RNA polymerase','dùng một mạch của gene làm khuôn','nguyên liệu là các ribonucleotide'],['tạo ra chuỗi polypeptide','diễn ra ở ribosome','nguyên liệu là amino acid','cần tRNA mang anticodon']);
CH(2,{
  q1:['TH',[
    ['Codon nào sau đây <b>không</b> mã hoá amino acid?','5′-UAG-3′',['5′-AUG-3′','5′-GGC-3′','5′-UUU-3′'],'UAA, UAG, UGA là tín hiệu kết thúc dịch mã.'],
    ['Anticodon 3′-UAC-5′ khớp với codon nào trên mRNA?','5′-AUG-3′',['5′-UAC-3′','5′-ATG-3′','5′-GUA-3′'],'A bổ sung với U, C bổ sung với G; hai mạch ngược chiều.'],
    ['Amino acid mở đầu chuỗi polypeptide ở sinh vật nhân thực là','methionine',['formyl methionine','valine','glycine'],'Ở vi khuẩn là formyl methionine.'],
    ['Nhiều ribosome cùng trượt trên một mRNA (polyribosome) có tác dụng','tăng hiệu suất tổng hợp protein',['tạo ra nhiều loại protein khác nhau','sửa chữa mRNA','ngừng dịch mã'],'Mỗi ribosome tạo một chuỗi polypeptide cùng loại.']]],
  q2:['VD',[
    ['Có thể chuyển gene mã hoá insulin của người vào vi khuẩn để sản xuất insulin vì mã di truyền có','tính phổ biến',['tính thoái hoá','tính đặc hiệu','tính gián đoạn'],'Vi khuẩn đọc bộ ba như tế bào người.'],
    ['Từ một gene phân mảnh ở người có thể tạo ra nhiều loại chuỗi polypeptide do','các exon được nối theo những cách khác nhau',['mã di truyền thay đổi','intron được dịch mã','ribosome đọc mRNA ngược chiều'],'Đó là cắt nối RNA thay thế.'],
    ['Một số thuốc điều trị HIV ức chế enzyme phiên mã ngược. Thuốc ngăn chặn quá trình','tổng hợp DNA từ RNA của virus',['tổng hợp protein của người','tái bản DNA của người','virus bám vào tế bào'],'Không có DNA thì virus không chèn được vào hệ gene người.']]]});
BT(2,{
  n1:[['VD','VD'],r=>{const x=r.int(10,49)*10;return{d:`Vùng mã hoá của một mRNA (từ codon mở đầu đến hết codon kết thúc) có ${so(3*x)} nucleotide.`,h:'số amino acid trong chuỗi polypeptide hoàn chỉnh (đã cắt amino acid mở đầu)',a:x-2,u:'amino acid',w:[x,x-1,3*x-2],s:`Số codon: ${so(3*x)} : 3 = ${x}. Bỏ codon kết thúc và amino acid mở đầu: ${x} − 2 = ${x-2}.`}}],
  n2:[['TH','VD'],r=>{const m=r.int(2,3),n=['A, U','A, U, G'][m-2];return{d:`Một mRNA nhân tạo chỉ được tổng hợp từ các loại nucleotide ${n}.`,h:'số loại codon tối đa có thể có trên mRNA này',a:m**3,u:'loại',w:[m*3,3**m+(m===3?37:0),64],s:`Mỗi vị trí trong codon có ${m} khả năng: ${m} · ${m} · ${m} = ${m**3}.`}}],
  n3:[['VD','VD'],r=>{const x=r.int(8,30)*10-1,k=r.int(2,6);return{d:`Một mRNA có ${so(3*(x+1))} nucleotide ở vùng mã hoá (gồm cả codon mở đầu và codon kết thúc). Có ${k} ribosome trượt qua một lần.`,h:'tổng số amino acid môi trường cung cấp cho quá trình dịch mã',a:x*k,u:'amino acid',w:[(x+1)*k,(x-1)*k,x],s:`Số codon mã hoá amino acid: ${x+1} − 1 = ${x}. Tổng: ${x} · ${k} = ${so(x*k)}.`}}],
  n4:['VDC',r=>{const a=r.int(1,4),u=r.int(1,4),S=a+u,q=r.pick([[3,0],[2,1],[1,2]]),p=(a/S)**q[0]*(u/S)**q[1]*[1,3,3][q[1]],T={0:'AAA',1:'gồm 2A và 1U',2:'gồm 1A và 2U'}[q[1]];return{d:`Một dung dịch có A và U với tỉ lệ ${a} : ${u}, dùng để tổng hợp ngẫu nhiên các mRNA nhân tạo.`,h:`tỉ lệ codon ${T} (làm tròn đến hàng phần trăm của 1)`,a:lam(p,2),u:'',w:[lam((a/S)**q[0]*(u/S)**q[1]/(q[1]?1:3),2)||.01,lam(1-p,2),lam(a/S,2)],s:`Tỉ lệ A = ${phanSoS(a,S)}, U = ${phanSoS(u,S)}. Tỉ lệ codon: ${q[1]?'3 · ':''}(${phanSoS(a,S)})${sup(q[0])}${q[1]?` · (${phanSoS(u,S)})${sup(q[1])}`:''} ≈ ${so(lam(p,2))}.`}}]});
NX(2,{x1:['TH',r=>{let s='TAC';for(let i=0;i<6;i++)s+=ch(r);const b=[...s].map(c=>RN[c]).join(''),d=[...s].map(c=>BS[c]).join('');return{q:`Mạch khuôn của một gene có đoạn 3′-${ma(s)}-5′. Đoạn mRNA được phiên mã từ mạch này là`,a:`5′-${ma(b)}-3′`,w:[`5′-${ma(d)}-3′`,`3′-${ma(b)}-5′`,`5′-${ma(s.replace(/T/g,'U'))}-3′`],s:'A – U, T – A, G – C, C – G; mRNA có chiều 5′ → 3′.'}}]});
DT(2,{d1:['VD','Ở sinh vật nhân thực, một gene có 4 exon và 3 intron được phiên mã, hoàn thiện mRNA rồi dịch mã.',[
  ['mRNA trưởng thành ngắn hơn mRNA sơ khai.','mRNA trưởng thành dài hơn mRNA sơ khai.','Các intron đã bị cắt bỏ.'],
  ['Phiên mã diễn ra trong nhân, dịch mã diễn ra ở tế bào chất.','Phiên mã và dịch mã cùng diễn ra trong nhân.','Ribosome nằm ở tế bào chất.'],
  ['Nếu có cách nối exon khác nhau, gene có thể tạo ra nhiều loại protein.','Mỗi gene phân mảnh chỉ tạo được một loại protein.','Đó là cắt nối RNA thay thế.'],
  ['Trình tự amino acid của protein do trình tự codon trên mRNA quyết định.','Trình tự amino acid của protein do tRNA quyết định.','Mỗi codon quy định một amino acid.']]],
 d2:['TH','Một chu trình dịch mã gồm các giai đoạn mở đầu, kéo dài và kết thúc chuỗi polypeptide.',[
  ['Ribosome trượt trên mRNA theo chiều 5′ → 3′.','Ribosome trượt trên mRNA theo chiều 3′ → 5′.','Codon mở đầu nằm gần đầu 5′.'],
  ['Mỗi lần dịch chuyển, ribosome đi một codon.','Mỗi lần dịch chuyển, ribosome đi một nucleotide.','Mỗi codon gồm 3 nucleotide.'],
  ['Khi ribosome gặp codon kết thúc, dịch mã dừng lại.','Khi ribosome gặp codon kết thúc, một amino acid đặc biệt được gắn vào.','Codon kết thúc không có tRNA tương ứng.'],
  ['Các amino acid nối với nhau bằng liên kết peptide.','Các amino acid nối với nhau bằng liên kết hydrogen.','Liên kết peptide do ribosome xúc tác hình thành.']]]});
CTL(2,{t1:['VD','Thông tin di truyền được truyền từ gene đến protein.',[
  ['Vẽ sơ đồ và giải thích mối quan hệ giữa DNA, RNA, protein.',[['DNA → (phiên mã) → mRNA → (dịch mã) → protein; DNA tự tái bản.',.25],['Trình tự nucleotide trên gene quy định trình tự nucleotide trên mRNA, từ đó quy định trình tự amino acid.',.25]]],
  ['Nêu hai điểm khác nhau giữa mRNA sơ khai và mRNA trưởng thành ở sinh vật nhân thực.',[['mRNA sơ khai có cả exon và intron; mRNA trưởng thành chỉ có các exon.',.25],['mRNA trưởng thành đã gắn mũ ở đầu 5′ và đuôi poly-A ở đầu 3′, đi ra tế bào chất.',.25]]]]]});
/* ---------------- Bài 3. Điều hoà biểu hiện gene ---------------- */
KP(3,'p','NB','điều hoà biểu hiện gene',[
  ['Điều hoà biểu hiện gene là điều hoà lượng sản phẩm của gene được tạo ra trong tế bào.','Điều hoà biểu hiện gene là làm thay đổi trình tự nucleotide của gene.','Thay đổi trình tự nucleotide là đột biến gene.'],
  ['Operon lac gồm promoter, operator và các gene cấu trúc lacZ, lacY, lacA.','Operon lac gồm promoter, operator, gene điều hoà và gene cấu trúc.','Gene điều hoà lacI nằm ngoài operon.'],
  ['Khi không có lactose, protein ức chế gắn vào operator làm phiên mã không xảy ra.','Khi không có lactose, protein ức chế gắn vào promoter làm phiên mã tăng.','RNA polymerase bị chặn lại.'],
  ['Khi có lactose, đồng phân của lactose gắn vào protein ức chế làm nó không gắn được vào operator.','Khi có lactose, lactose gắn vào RNA polymerase làm phiên mã dừng.','Các gene cấu trúc được phiên mã.'],
  ['Gene điều hoà lacI luôn được phiên mã dù có hay không có lactose.','Gene điều hoà lacI chỉ được phiên mã khi có lactose.','Protein ức chế được tạo ra thường xuyên.'],
  ['Các tế bào trong cơ thể có cùng hệ gene nhưng biểu hiện các gene khác nhau.','Các tế bào trong cơ thể có hệ gene khác nhau nên chức năng khác nhau.','Sự biểu hiện gene khác nhau tạo ra tế bào chuyên hoá.'],
  ['Điều hoà biểu hiện gene giúp tế bào tiết kiệm năng lượng và thích ứng với môi trường.','Điều hoà biểu hiện gene làm mọi gene luôn hoạt động tối đa.','Chỉ tổng hợp protein cần thiết vào lúc cần thiết.']]);
BG(3,'b',['NB','TH'],{a:'Trong điều hoà biểu hiện của operon lac, # là',b:'Trong điều hoà biểu hiện của operon lac, thành phần nào là #?',c:'vai trò các thành phần của operon lac',p:'Trong cơ chế này, # là @'},[
  ['promoter (P)','nơi RNA polymerase bám vào khởi đầu phiên mã'],['operator (O)','nơi protein ức chế liên kết ngăn cản phiên mã'],['gene cấu trúc lacZ, lacY, lacA','trình tự mã hoá protein tham gia vận chuyển, phân giải lactose'],['gene điều hoà lacI','trình tự mã hoá protein ức chế'],['đồng phân của lactose','chất gắn vào protein ức chế, làm thay đổi cấu hình của nó']]);
CH(3,{
  q1:['TH',[
    ['Vi khuẩn <i>E. coli</i> chỉ tổng hợp enzyme phân giải lactose khi','môi trường có lactose',['môi trường không có lactose','gene điều hoà ngừng hoạt động','tế bào phân đôi'],'Tránh lãng phí vật chất, năng lượng.'],
    ['Điều hoà biểu hiện gene ở vi khuẩn chủ yếu diễn ra ở giai đoạn','phiên mã',['tái bản','dịch mã','sau dịch mã'],'Kiểm soát việc bắt đầu phiên mã của operon.'],
    ['Tế bào tuyến tuỵ tổng hợp insulin còn tế bào da thì không vì','gene insulin ở tế bào da không được biểu hiện',['tế bào da không có gene insulin','tế bào da không có ribosome','gene insulin ở tế bào da bị đột biến'],'Các tế bào có cùng hệ gene, khác nhau ở gene được biểu hiện.']]],
  q2:['VD',[
    ['Đột biến làm hỏng operator, protein ức chế không gắn được. Hậu quả là','các gene cấu trúc được phiên mã liên tục, kể cả khi không có lactose',['các gene cấu trúc không bao giờ được phiên mã','gene điều hoà ngừng phiên mã','RNA polymerase không bám được'],'Không có gì cản trở RNA polymerase.'],
    ['Đột biến làm mất promoter của operon lac. Hậu quả là','các gene cấu trúc không được phiên mã dù có lactose',['các gene cấu trúc phiên mã liên tục','protein ức chế không được tạo ra','lactose không vào được môi trường nuôi'],'RNA polymerase không có nơi bám.'],
    ['Một số thuốc chữa ung thư tác động vào sự điều hoà biểu hiện của gene quy định','protein điều khiển phân chia tế bào',['hemoglobin','protein cơ','sắc tố da'],'Ung thư do phân chia tế bào mất kiểm soát.'],
    ['Ong thợ và ong chúa cùng phát triển từ trứng thụ tinh có kiểu gene tương tự nhưng ấu trùng ăn sữa ong chúa sẽ thành ong chúa. Điều này do','thức ăn làm thay đổi biểu hiện của gene',['thức ăn gây đột biến gene','ong chúa có thêm nhiễm sắc thể','ong thợ là đơn bội'],'Môi trường ảnh hưởng đến sự biểu hiện gene.']]],
  q3:['NB',[
    ['Hai nhà khoa học phát hiện cơ chế điều hoà operon lac là','Jacob và Monod',['Watson và Crick','Meselson và Stahl','Hardy và Weinberg'],'Công trình công bố năm 1961.'],
    ['Enzyme do gene lacZ mã hoá là','β-galactosidase',['amylase','pepsin','ligase'],'Enzyme phân giải lactose thành glucose và galactose.'],
    ['Protein ức chế của operon lac do gene nào mã hoá?','lacI',['lacZ','lacY','lacA'],'Gene điều hoà lacI nằm ngoài operon.']]]});
DB(3,{d1:['VD',r=>({d:`Nuôi bốn chủng <i>E. coli</i> trong hai môi trường và đo lượng mRNA của các gene cấu trúc lacZ, lacY, lacA:${hinhBangS([['Chủng','1','2','3','4'],['Có lactose','+','+','−','+'],['Không có lactose','−','+','−','+']])} Dấu + là có phiên mã, dấu − là không phiên mã. Chủng 1 là chủng bình thường.`,i:[
  ['Chủng 3 có thể bị đột biến hỏng promoter của operon lac.','Chủng 3 có thể bị đột biến làm mất gene điều hoà lacI.','RNA polymerase không bám được nên không phiên mã trong mọi trường hợp.'],
  ['Chủng 2 có thể bị đột biến hỏng gene điều hoà lacI.','Chủng 2 có thể bị đột biến hỏng promoter của operon lac.','Không có protein ức chế hoạt động nên phiên mã liên tục.'],
  ['Chủng 4 có thể bị đột biến ở operator làm protein ức chế không gắn được.','Chủng 4 không thể tạo ra enzyme phân giải lactose.','Operator hỏng thì phiên mã liên tục.'],
  ['Ở chủng 1, operon chỉ hoạt động khi có lactose.','Ở chủng 1, operon hoạt động cả khi không có lactose.','Đó là cơ chế điều hoà bình thường.']]})]});
DT(3,{d2:['TH','Khi chuyển <i>E. coli</i> từ môi trường không có lactose sang môi trường chỉ có lactose làm nguồn carbon, sau vài phút lượng β-galactosidase tăng rất nhiều.',[
  ['Đồng phân của lactose đã làm protein ức chế mất khả năng gắn vào operator.','Lactose đã gây đột biến gene lacZ.','Cấu hình của protein ức chế bị thay đổi.'],
  ['RNA polymerase bám vào promoter và phiên mã các gene cấu trúc.','RNA polymerase bám vào operator và ngừng phiên mã.','Promoter là nơi khởi đầu phiên mã.'],
  ['Khi lactose bị phân giải hết, operon ngừng hoạt động.','Khi lactose bị phân giải hết, operon hoạt động mạnh hơn.','Protein ức chế lại gắn vào operator.'],
  ['Ba gene lacZ, lacY, lacA được phiên mã cùng nhau thành một mRNA.','Ba gene lacZ, lacY, lacA được phiên mã thành ba mRNA ở ba thời điểm khác nhau.','Các gene trong operon dùng chung một promoter.']]]});
BT(3,{n1:[['VD','VD'],r=>{const k=r.int(3,12);return{d:`Trong một tế bào <i>E. coli</i> có lactose, operon lac phiên mã ${k} lần. Gene điều hoà lacI không thuộc operon.`,h:'tổng số lần phiên mã của ba gene lacZ, lacY, lacA',a:3*k,u:'lần',w:[k,4*k,5*k],s:`Ba gene cấu trúc nằm trong cùng operon nên mỗi gene được phiên mã ${k} lần. Tổng: 3 · ${k} = ${3*k} lần.`}}]});
CTL(3,{t1:['VD','Operon lac là ví dụ điển hình về điều hoà biểu hiện gene ở vi khuẩn.',[
  ['Mô tả hoạt động của operon lac khi môi trường có lactose.',[['Đồng phân của lactose gắn với protein ức chế làm nó không gắn được vào operator.',.25],['RNA polymerase bám vào promoter, phiên mã các gene cấu trúc; các enzyme được tạo ra để phân giải lactose.',.25]]],
  ['Nêu ý nghĩa của điều hoà biểu hiện gene.',[['Giúp tế bào chỉ tổng hợp protein khi cần, tiết kiệm vật chất và năng lượng.',.25],['Giúp sinh vật thích ứng với môi trường; là cơ sở của biệt hoá tế bào ở sinh vật đa bào.',.25]]]]]});
/* ---------------- Bài 4. Đột biến gene ---------------- */
KP(4,'p','NB','đột biến gene',[
  ['Đột biến điểm là đột biến liên quan đến một cặp nucleotide.','Đột biến điểm là đột biến làm thay đổi số lượng nhiễm sắc thể.','Gồm mất, thêm hoặc thay thế một cặp nucleotide.'],
  ['Thể đột biến là cá thể mang đột biến đã biểu hiện ra kiểu hình.','Thể đột biến là mọi cá thể mang allele đột biến.','Cá thể dị hợp mang allele lặn chưa phải thể đột biến.'],
  ['Mất hoặc thêm một cặp nucleotide gây đột biến dịch khung đọc.','Thay thế một cặp nucleotide gây đột biến dịch khung đọc.','Các codon từ điểm đột biến trở đi đều bị thay đổi.'],
  ['Tia UV, tia phóng xạ, hoá chất, virus có thể gây đột biến gene.','Chỉ tác nhân bên ngoài mới gây đột biến gene.','Sai sót ngẫu nhiên khi tái bản cũng gây đột biến.'],
  ['Đột biến gene là nguồn nguyên liệu sơ cấp của tiến hoá và chọn giống.','Đột biến gene luôn có hại và không có vai trò trong tiến hoá.','Đột biến gene tạo ra allele mới.'],
  ['Mức độ có lợi hay có hại của đột biến phụ thuộc vào môi trường và tổ hợp gene.','Mức độ có lợi hay có hại của đột biến không phụ thuộc vào môi trường.','Ví dụ: allele hồng cầu hình liềm giúp người dị hợp kháng sốt rét.'],
  ['Bệnh hồng cầu hình liềm do đột biến thay thế một cặp nucleotide.','Bệnh hồng cầu hình liềm do mất cả một nhiễm sắc thể.','Glutamic acid bị thay bằng valine ở chuỗi β-globin.']]);
BG(4,'b',['TH','VD'],{a:'Đột biến # làm cho gene',b:'Dạng đột biến điểm nào sau đây làm cho gene #?',c:'hậu quả của các dạng đột biến điểm đối với gene',p:'Đột biến # làm cho gene @'},[
  ['thay cặp A–T bằng cặp G–C','giữ nguyên chiều dài, tăng 1 liên kết hydrogen'],['thay cặp G–C bằng cặp A–T','giữ nguyên chiều dài, giảm 1 liên kết hydrogen'],['mất một cặp A–T','ngắn đi 0,34 nm, giảm 2 liên kết hydrogen'],['thêm một cặp G–C','dài thêm 0,34 nm, tăng 3 liên kết hydrogen'],['thay cặp A–T bằng cặp T–A','giữ nguyên chiều dài và số liên kết hydrogen']]);
BG(4,'c',['TH','VD'],{a:'Đột biến # là đột biến',b:'Đột biến # được gọi là gì?',c:'phân loại đột biến theo hậu quả với chuỗi polypeptide',p:'Đột biến # là đột biến @'},[
  ['đồng nghĩa (im lặng)','làm thay đổi codon nhưng không thay đổi amino acid'],['nhầm nghĩa (sai nghĩa)','làm thay đổi một amino acid trong chuỗi polypeptide'],['vô nghĩa','biến codon mã hoá amino acid thành codon kết thúc'],['dịch khung','thay đổi các codon từ vị trí đột biến trở về sau']]);
CH(4,{
  q1:['TH',[
    ['Đột biến thay thế cặp nucleotide ở vị trí thứ ba của codon thường ít gây hậu quả vì','mã di truyền có tính thoái hoá',['mã di truyền có tính phổ biến','codon chỉ có hai nucleotide','ribosome bỏ qua vị trí này'],'Nhiều codon khác nhau ở vị trí thứ ba cùng mã hoá một amino acid.'],
    ['Đột biến điểm nào sau đây thường gây hậu quả nghiêm trọng nhất?','mất một cặp nucleotide ở đầu vùng mã hoá',['mất một cặp nucleotide ở cuối vùng mã hoá','thay thế một cặp nucleotide ở giữa intron','thay thế một cặp nucleotide tạo codon đồng nghĩa'],'Toàn bộ khung đọc phía sau bị thay đổi.'],
    ['Chất 5-bromouracil (5BU) gây đột biến','thay cặp A–T bằng cặp G–C',['mất cặp A–T','thêm cặp G–C','đảo đoạn nhiễm sắc thể'],'5BU bắt cặp với A, sau đó với G.']]],
  q2:['VD',[
    ['Người lao động ở phòng chụp X-quang phải mặc áo chì nhằm','hạn chế tác động gây đột biến của tia phóng xạ',['giữ ấm cơ thể','tránh lây bệnh','tăng khả năng miễn dịch'],'Tia X là tác nhân vật lí gây đột biến.'],
    ['Allele lặn đột biến có hại vẫn tồn tại trong quần thể qua nhiều thế hệ vì','tồn tại ở cá thể dị hợp nên không bị chọn lọc đào thải',['luôn biểu hiện ra kiểu hình','làm tăng sức sống của mọi cá thể','không bị đột biến ngược'],'Chọn lọc tự nhiên tác động lên kiểu hình.'],
    ['Vi khuẩn kháng thuốc do đột biến gene lan nhanh khi dùng kháng sinh không đúng vì','thuốc diệt vi khuẩn mẫn cảm, vi khuẩn kháng thuốc sống sót và sinh sản',['thuốc trực tiếp tạo ra gene kháng thuốc','vi khuẩn học được cách kháng thuốc','vi khuẩn ngừng sinh sản'],'Đột biến kháng thuốc có trước, thuốc đóng vai trò chọn lọc.']]]});
BT(4,{
  n1:[['VD','VD'],r=>{const A=r.int(6,14)*50,G=r.int(6,14)*50,k=r.pick([0,1,2,3]),H=2*A+3*G,T=[['thay một cặp A–T bằng một cặp G–C',1],['thay một cặp G–C bằng một cặp A–T',-1],['mất một cặp A–T',-2],['thêm một cặp G–C',3]][k];return{d:`Allele A có ${so(A)} nucleotide loại adenine và ${so(G)} nucleotide loại guanine, bị đột biến ${T[0]} thành allele a.`,h:'số liên kết hydrogen của allele a',a:H+T[1],u:'liên kết',w:[H,H-T[1],H+T[1]*2+(T[1]===1?3:0)],s:`Allele A có 2 · ${so(A)} + 3 · ${so(G)} = ${so(H)} liên kết. Đột biến làm số liên kết ${T[1]>0?'tăng':'giảm'} ${Math.abs(T[1])}: ${so(H+T[1])}.`}}],
  n2:[['VD','VD'],r=>{const c=r.int(12,90),v=r.int(0,2),p=3*(c-1)+1+v,T=r.int(100,150);return{d:`Vùng mã hoá của một gene ở vi khuẩn có codon mở đầu ở vị trí nucleotide 1 – 3, gồm ${T} codon. Đột biến thay thế một cặp nucleotide ở vị trí ${p}.`,h:'vị trí của codon bị thay đổi (tính từ codon mở đầu là codon thứ nhất)',a:c,u:'',w:[c-1,c+1,p],s:`${p} : 3 = ${so(lam(p/3,2))} nên nucleotide này thuộc codon thứ ${c}.`}}],
  n3:['VDC',r=>{const N=r.pick([1200,1500,2400,3000]),p=r.pick([20,30,35]),A=N*p/100,G=N/2-A;return{d:`Gene D có ${so(N)} nucleotide, adenine chiếm ${p}%. Gene D bị đột biến thành gene d; gene d có cùng chiều dài nhưng ít hơn gene D một liên kết hydrogen.`,h:'số nucleotide loại G của gene d',a:G-1,u:'nucleotide',w:[G,G+1,A+1],s:`Gene D: A = ${so(A)}, G = ${so(G)}. Chiều dài không đổi, giảm 1 liên kết hydrogen là thay một cặp G–C bằng một cặp A–T. Gene d có G = ${so(G)} − 1 = ${so(G-1)}.`}}]});
DB(4,{d1:['VD',r=>({d:`Đoạn đầu vùng mã hoá của mRNA bình thường là 5′-AUG GAA UGC UUU UAA-3′. Cho biết: AUG – Met; GAA, GAG – Glu; UGC – Cys; UUU – Phe; UAA, UGA – kết thúc; GUA – Val; UUA – Leu. Xét các đột biến xảy ra độc lập trên gene.`,i:[
  ['Đột biến đổi codon GAA thành GAG không làm thay đổi chuỗi polypeptide.','Đột biến đổi codon GAA thành GAG làm chuỗi polypeptide ngắn đi.','GAA và GAG cùng mã hoá Glu.'],
  ['Đột biến đổi codon GAA thành GUA làm thay đổi một amino acid.','Đột biến đổi codon GAA thành GUA không làm thay đổi amino acid nào.','Glu bị thay bằng Val.'],
  ['Đột biến đổi codon UGC thành UGA làm chuỗi polypeptide ngắn lại.','Đột biến đổi codon UGC thành UGA làm chuỗi polypeptide dài thêm.','UGA là codon kết thúc.'],
  ['Mất một nucleotide ở codon thứ hai làm thay đổi các codon phía sau.','Mất một nucleotide ở codon thứ hai chỉ làm thay đổi codon thứ hai.','Khung đọc bị dịch chuyển.']]})]});
DT(4,{d2:['TH','Người có kiểu gene dị hợp Hb<sup>A</sup>Hb<sup>S</sup> có cả hồng cầu bình thường và hồng cầu có thể biến dạng hình liềm. Ở vùng có bệnh sốt rét, tỉ lệ người dị hợp cao.',[
  ['Allele Hb<sup>S</sup> được tạo ra do đột biến gene.','Allele Hb<sup>S</sup> được tạo ra do đột biến số lượng nhiễm sắc thể.','Thay thế một cặp nucleotide trong gene β-globin.'],
  ['Người dị hợp có khả năng chống chịu bệnh sốt rét tốt hơn.','Người dị hợp dễ mắc sốt rét nặng hơn.','Hồng cầu nhiễm kí sinh trùng dễ biến dạng và bị loại bỏ.'],
  ['Ví dụ này cho thấy đột biến có thể có lợi trong môi trường nhất định.','Ví dụ này cho thấy đột biến luôn có hại trong mọi môi trường.','Ở vùng không có sốt rét, allele này bất lợi.'],
  ['Người có kiểu gene Hb<sup>S</sup>Hb<sup>S</sup> bị bệnh hồng cầu hình liềm nặng.','Người có kiểu gene Hb<sup>S</sup>Hb<sup>S</sup> hoàn toàn khoẻ mạnh.','Tất cả hemoglobin đều bất thường.']]]});
CTL(4,{t1:['VD','Đột biến gene tạo ra các allele mới.',[
  ['Phân biệt đột biến thay thế và đột biến mất một cặp nucleotide về hậu quả với chuỗi polypeptide.',[['Thay thế: thường chỉ ảnh hưởng đến một codon, một amino acid.',.25],['Mất cặp: dịch khung đọc, thay đổi các amino acid từ vị trí đột biến trở đi.',.25]]],
  ['Nêu hai biện pháp hạn chế đột biến gene gây bệnh ở người.',[['Hạn chế tiếp xúc với tia phóng xạ, tia UV, hoá chất độc hại; dùng đồ bảo hộ.',.25],['Dùng thực phẩm an toàn, bảo vệ môi trường, không hút thuốc lá.',.25]]]]]});
/* ---------------- Bài 5. Công nghệ gene ---------------- */
KP(5,'p','NB','công nghệ gene',[
  ['DNA tái tổ hợp được tạo ra từ hai nguồn DNA khác nhau.','DNA tái tổ hợp được tạo ra từ protein của hai loài.','Thường gồm gene cần chuyển và vector.'],
  ['Enzyme giới hạn cắt DNA tại các trình tự nhận biết đặc hiệu.','Enzyme giới hạn nối các đoạn DNA với nhau.','Nối DNA là vai trò của ligase.'],
  ['Plasmid thường được dùng làm vector chuyển gene vào vi khuẩn.','Ribosome thường được dùng làm vector chuyển gene vào vi khuẩn.','Plasmid tự tái bản được trong tế bào vi khuẩn.'],
  ['Gene cần chuyển và vector phải được cắt bằng cùng một loại enzyme giới hạn.','Gene cần chuyển và vector phải được cắt bằng hai enzyme bất kì.','Tạo các đầu dính bổ sung với nhau.'],
  ['Sinh vật biến đổi gene (GMO) mang gene đã được con người làm biến đổi.','Sinh vật biến đổi gene là mọi sinh vật có đột biến tự nhiên.','Ví dụ: bông mang gene kháng sâu Bt.'],
  ['Để tạo động vật chuyển gene, thường tiêm gene vào hợp tử giai đoạn nhân non.','Để tạo động vật chuyển gene, thường cho con vật ăn gene cần chuyển.','Hợp tử được cấy vào con cái mang thai hộ.'],
  ['Vi khuẩn mang gene insulin của người được dùng để sản xuất insulin.','Vi khuẩn mang gene insulin của người được dùng để sản xuất vaccine cúm.','Giảm giá thành, sản xuất lượng lớn.']]);
BG(5,'b',['TH','VD'],{a:'Thành tựu # là kết quả của',b:'Thành tựu nào sau đây là kết quả của #?',c:'thành tựu của công nghệ gene và các phương pháp tạo giống khác',p:'Thành tựu # là kết quả của @'},[
  ['giống lúa “gạo vàng” tổng hợp β-carotene','chuyển gene vào thực vật'],['cừu sản xuất protein người trong sữa','chuyển gene vào động vật'],['vi khuẩn <i>E. coli</i> sản xuất insulin người','chuyển gene vào vi sinh vật'],['dưa hấu tam bội không hạt','gây đột biến đa bội'],['cừu Dolly','nhân bản vô tính']]);
BG(5,'c',['NB','TH'],{a:'Trong công nghệ DNA tái tổ hợp, vai trò của # là',b:'Trong công nghệ DNA tái tổ hợp, thành phần nào có vai trò #?',c:'các thành phần của công nghệ DNA tái tổ hợp',p:'Vai trò của # là @'},[
  ['enzyme giới hạn','cắt DNA tại trình tự xác định'],['ligase','nối gene cần chuyển với vector'],['vector','mang gene cần chuyển vào tế bào nhận'],['gene đánh dấu','giúp nhận biết tế bào đã nhận DNA tái tổ hợp']]);
CH(5,{
  q1:['TH',[
    ['Trình tự các bước tạo DNA tái tổ hợp và chuyển gene là','tách DNA → cắt và nối tạo DNA tái tổ hợp → chuyển vào tế bào nhận → chọn lọc tế bào mang DNA tái tổ hợp',['chuyển vào tế bào nhận → tách DNA → cắt nối → chọn lọc','cắt nối → chọn lọc → tách DNA → chuyển gene','chọn lọc → chuyển gene → tách DNA → cắt nối'],'Phải có DNA tái tổ hợp mới chuyển được vào tế bào.'],
    ['Gene kháng kháng sinh trên plasmid thường được dùng để','chọn lọc các tế bào đã nhận plasmid',['tiêu diệt tế bào đã nhận plasmid','cắt plasmid','tăng kích thước tế bào'],'Chỉ tế bào mang plasmid mới sống trên môi trường có kháng sinh.'],
    ['Khi tạo cây chuyển gene, sau khi chuyển gene vào tế bào cần','nuôi cấy tế bào để tái sinh thành cây',['cấy tế bào vào tử cung','tiêm tế bào vào hạt','cho tế bào thụ phấn'],'Dựa trên tính toàn năng của tế bào thực vật.']]],
  q2:['VD',[
    ['Trồng bông mang gene Bt có lợi ích','giảm lượng thuốc trừ sâu cần phun',['tăng số lượng sâu có ích','không cần tưới nước','bông có thể sống không cần ánh sáng'],'Cây tự tạo protein độc với sâu hại.'],
    ['Lo ngại nào sau đây về cây trồng biến đổi gene là có cơ sở khoa học cần theo dõi?','gene chuyển có thể phát tán sang cây dại họ hàng',['ăn cây chuyển gene làm người ăn bị chuyển gene ngay','cây chuyển gene không thể ra hoa','cây chuyển gene phát ra tia phóng xạ'],'Phát tán qua hạt phấn có thể tạo cỏ dại kháng thuốc.'],
    ['Để chuyển gene người vào <i>E. coli</i>, người ta thường dùng cDNA (tổng hợp từ mRNA trưởng thành) vì','vi khuẩn không cắt bỏ được intron',['cDNA có nhiều intron hơn','vi khuẩn không có ribosome','cDNA là protein'],'cDNA chỉ chứa các exon.']]]});
BT(5,{n1:[['VD','VD'],r=>{const k=r.int(2,7),v=r.int(0,1);return{d:v?`Một plasmid dạng vòng có ${k} vị trí nhận biết của enzyme EcoRI.`:`Một đoạn DNA mạch kép, thẳng có ${k} vị trí nhận biết của enzyme EcoRI.`,h:'số đoạn DNA tạo thành khi enzyme cắt hoàn toàn',a:v?k:k+1,u:'đoạn',w:[v?k+1:k,k-1||9,2*k+2],s:v?`DNA vòng: cắt ${k} vị trí tạo ${k} đoạn.`:`DNA thẳng: cắt ${k} vị trí tạo ${k} + 1 = ${k+1} đoạn.`}}],
 n2:[['VD','VD'],r=>{const n=r.int(4,20)*10,p0=r.pick([5,10,20]),p=n%20&&p0===5?10:p0;return{d:`Trong thí nghiệm chuyển gene vào ${so(n*10)} hợp tử chuột, có ${p}% hợp tử nhận được gene. Khi cấy vào chuột mẹ, 50% số hợp tử nhận gene phát triển thành chuột con.`,h:'số chuột con mang gene chuyển',a:n*10*p/200,u:'con',w:[n*10*p/100,n*5,n*10*p/400],s:`${so(n*10)} · ${p}% · 50% = ${so(n*p/20)} con.`}}]});
DT(5,{d1:['VD','Để tạo vi khuẩn <i>E. coli</i> sản xuất hormone sinh trưởng người, người ta cắt gene và plasmid (có gene kháng ampicillin) bằng cùng một enzyme giới hạn, nối lại rồi chuyển vào vi khuẩn mẫn cảm với ampicillin.',[
  ['Dùng cùng một enzyme giới hạn để tạo các đầu dính bổ sung.','Dùng cùng một enzyme giới hạn để nối các đoạn DNA.','Đầu dính bổ sung giúp gene và plasmid kết hợp với nhau.'],
  ['Vi khuẩn không nhận plasmid sẽ chết trên môi trường có ampicillin.','Vi khuẩn không nhận plasmid sẽ phát triển mạnh trên môi trường có ampicillin.','Chúng không có gene kháng thuốc.'],
  ['Mọi khuẩn lạc sống sót đều mang plasmid nhưng chưa chắc mang gene hormone.','Mọi khuẩn lạc sống sót chắc chắn mang gene hormone sinh trưởng.','Một số plasmid tự nối lại mà không có gene cần chuyển.'],
  ['Vi khuẩn mang gene người tổng hợp được hormone vì mã di truyền có tính phổ biến.','Vi khuẩn mang gene người tổng hợp được hormone vì mã di truyền có tính thoái hoá.','Vi khuẩn và người dùng chung bộ mã.']]],
 d2:['TH','Cây đu đủ chuyển gene kháng virus đốm vòng được trồng ở nhiều nơi, giúp phục hồi ngành trồng đu đủ sau dịch bệnh.',[
  ['Đây là ứng dụng của công nghệ gene trong tạo giống cây trồng.','Đây là ứng dụng của gây đột biến đa bội.','Cây mang gene của virus được đưa vào hệ gene.'],
  ['Tính kháng bệnh có thể truyền cho đời sau qua hạt.','Tính kháng bệnh không di truyền cho đời sau.','Gene chuyển nằm trong hệ gene của cây.'],
  ['Cần đánh giá an toàn trước khi trồng đại trà.','Không cần đánh giá an toàn vì cây không khác cây thường.','Theo dõi ảnh hưởng đến sức khoẻ và môi trường.'],
  ['Cây chuyển gene được tạo ra nhờ kết hợp kĩ thuật nuôi cấy tế bào.','Cây chuyển gene được tạo ra nhờ thụ phấn với virus.','Tế bào chuyển gene được tái sinh thành cây.']]]});
CTL(5,{t1:['VD','Công nghệ gene đem lại nhiều ứng dụng nhưng cũng gây tranh luận.',[
  ['Nêu các bước tạo vi khuẩn sản xuất insulin người.',[['Tách gene insulin và plasmid, cắt bằng cùng enzyme giới hạn, nối bằng ligase tạo plasmid tái tổ hợp.',.25],['Chuyển plasmid vào <i>E. coli</i>, chọn lọc, nuôi trong nồi lên men và tách chiết insulin.',.25]]],
  ['Nêu một lợi ích và một lo ngại về thực phẩm biến đổi gene.',[['Lợi ích: năng suất cao, kháng sâu bệnh, tăng giá trị dinh dưỡng.',.25],['Lo ngại: ảnh hưởng lâu dài đến sức khoẻ, đa dạng sinh học; cần ghi nhãn, đánh giá an toàn.',.25]]]]]});
/* ---------------- Bài 6. Thực hành: Tách chiết DNA ---------------- */
KP(6,'p','NB','thực hành tách chiết DNA',[
  ['Nghiền mẫu vật để phá vỡ thành tế bào và màng tế bào.','Nghiền mẫu vật để phân giải DNA thành nucleotide.','Giúp giải phóng các chất trong tế bào.'],
  ['Nước rửa bát (chất tẩy rửa) hoà tan lipid của màng tế bào, màng nhân.','Nước rửa bát làm kết tủa DNA.','Ethanol lạnh mới làm kết tủa DNA.'],
  ['Enzyme trong nước ép dứa phân giải protein liên kết với DNA.','Enzyme trong nước ép dứa phân giải DNA.','Bromelain là protease.'],
  ['DNA không tan trong ethanol lạnh nên kết tủa thành sợi trắng.','DNA tan hoàn toàn trong ethanol lạnh.','Dùng que tre vớt sợi DNA lên.'],
  ['Rót ethanol nhẹ nhàng theo thành ống nghiệm để tạo lớp nổi trên dịch lọc.','Rót ethanol thật mạnh và lắc đều ngay.','DNA kết tủa ở ranh giới giữa hai lớp.'],
  ['Cần lọc bỏ bã trước khi cho ethanol.','Không cần lọc vì bã giúp DNA kết tủa.','Dịch lọc chứa DNA, protein hoà tan.']]);
BG(6,'b',['NB','TH'],{a:'Trong thí nghiệm tách chiết DNA, vai trò của # là',b:'Trong thí nghiệm tách chiết DNA, chất nào có vai trò #?',c:'vai trò của các chất trong tách chiết DNA',p:'Vai trò của # là @'},[
  ['nước rửa bát','phá vỡ màng tế bào và màng nhân'],['nước ép dứa','phân giải protein liên kết với DNA'],['ethanol lạnh','làm kết tủa DNA'],['muối ăn','giúp DNA tách khỏi protein và dễ kết tụ'],['nước cất','hoà tan, chiết các chất từ mẫu đã nghiền']]);
CH(6,{
  q1:['VD',[
    ['Một nhóm quên cho nước ép dứa. Kết quả có thể là','DNA thu được lẫn nhiều protein',['không thu được chất kết tủa nào','DNA bị phân giải hết','DNA tan trong ethanol'],'Protein không bị phân giải.'],
    ['Để thu được nhiều DNA từ gan gà, nên','nghiền thật nhuyễn để phá vỡ nhiều tế bào',['luộc chín gan trước','để nguyên miếng gan','ngâm gan trong ethanol từ đầu'],'Nhiều tế bào vỡ thì giải phóng nhiều DNA.'],
    ['Không dùng hồng cầu người để tách chiết DNA vì','hồng cầu trưởng thành ở người không có nhân',['hồng cầu quá lớn','hồng cầu có thành tế bào','DNA hồng cầu không kết tủa'],'Muốn tách DNA từ máu người phải dùng bạch cầu.']]],
  q2:['TH',[
    ['Thứ tự các bước tách chiết DNA là','nghiền mẫu → xử lí chất tẩy rửa, lọc → xử lí enzyme phân giải protein → thêm ethanol lạnh → vớt DNA',['thêm ethanol lạnh → nghiền mẫu → lọc → vớt DNA','xử lí enzyme → thêm ethanol → nghiền mẫu → lọc','lọc → nghiền mẫu → vớt DNA → thêm ethanol'],'Phải giải phóng DNA khỏi tế bào trước khi kết tủa.'],
    ['Ethanol phải được làm lạnh trước khi dùng vì','DNA kết tủa tốt hơn và ít bị enzyme phân giải ở nhiệt độ thấp',['ethanol nóng không bay hơi','ethanol lạnh có màu trắng','DNA chỉ tồn tại ở 0 °C'],'Nhiệt độ thấp ức chế enzyme phân giải DNA.'],
    ['Sợi DNA quan sát được trong thí nghiệm có màu','trắng đục',['xanh lam','đỏ','tím'],'Nhiều phân tử DNA kết tụ thành sợi nhìn thấy được.']]],
  q3:['NB',[
    ['Enzyme trong nước ép dứa thuộc loại','protease',['amylase','lipase','cellulase'],'Bromelain phân giải protein.'],
    ['Mẫu vật nào sau đây phù hợp để tách chiết DNA?','gan lợn tươi, quả chuối',['dầu ăn','đường kính','nước lọc'],'Mẫu phải chứa nhiều tế bào có nhân.'],
    ['Dụng cụ dùng để vớt sợi DNA là','que tre hoặc đũa thuỷ tinh',['nam châm','kính lúp','nhiệt kế'],'Sợi DNA bám vào que khi xoay nhẹ.']]]});
BT(6,{n1:[['TH','TH'],r=>{const m=r.pick([20,40,50]),k=r.pick([.2,.3,.4,.5]),a=m*k*10;return{d:`Từ ${m} g mẫu chuối, một nhóm thu được ${so(a)} mg DNA thô.`,h:'khối lượng DNA thô thu được từ 1 g mẫu',a:a/m,u:'mg',w:[m/a,a/10,a/m*10],s:`${so(a)} : ${m} = ${so(a/m)} mg.`}}]});
DT(6,{d1:['VD','Bốn nhóm học sinh tách chiết DNA từ cùng khối lượng gan gà. Nhóm 1 làm đúng quy trình; nhóm 2 không dùng nước rửa bát; nhóm 3 dùng ethanol ở nhiệt độ phòng; nhóm 4 dùng gan đã luộc chín.',[
  ['Nhóm 1 thu được nhiều sợi DNA nhất.','Nhóm 4 thu được nhiều sợi DNA nhất.','Các bước đầy đủ giúp giải phóng và kết tủa DNA tốt.'],
  ['Ở nhóm 2, nhiều màng tế bào, màng nhân chưa bị phá vỡ.','Ở nhóm 2, DNA bị nước rửa bát phân giải.','Thiếu chất tẩy rửa hoà tan lipid màng.'],
  ['Ở nhóm 3, DNA kết tủa kém hơn nhóm 1.','Ở nhóm 3, DNA kết tủa nhiều gấp đôi nhóm 1.','Ethanol lạnh làm DNA kết tủa tốt hơn.'],
  ['Yếu tố giống nhau giữa các nhóm là loại mẫu và khối lượng mẫu.','Yếu tố giống nhau giữa các nhóm là quy trình thực hiện.','Mỗi nhóm khác nhóm 1 ở một điểm.']]]});
HD(6,{h1:['TH','Chất kết tủa thu được trong thí nghiệm có phải là DNA tinh khiết không?','Không, vẫn lẫn một phần protein, RNA và chất khác.',['Có, vì ethanol chỉ làm kết tủa DNA.','Có, vì đã lọc qua giấy lọc.','Không, vì đó hoàn toàn là protein.'],'Muốn DNA tinh khiết cần quy trình tinh sạch ở phòng thí nghiệm.'],
 h2:['VD','Muốn kiểm tra sản phẩm thu được có chứa DNA, cách nào phù hợp?','Dùng thuốc nhuộm đặc hiệu với DNA.',['Nhỏ dung dịch iodine.','Nhỏ nước vôi trong.','Đun với dung dịch Benedict.'],'Iodine nhận biết tinh bột, Benedict nhận biết đường khử.']});
CTL(6,{t1:['TH','Lớp em thực hành tách chiết DNA từ quả chuối.',[
  ['Giải thích vai trò của nước rửa bát và ethanol lạnh.',[['Nước rửa bát hoà tan lipid, phá vỡ màng tế bào và màng nhân, giải phóng DNA.',.25],['Ethanol lạnh làm DNA không tan, kết tủa thành sợi.',.25]]],
  ['Nêu hai lưu ý để thu được nhiều DNA.',[['Nghiền kĩ mẫu, dùng mẫu tươi.',.25],['Rót ethanol nhẹ theo thành ống, không lắc mạnh làm đứt sợi DNA.',.25]]]]]});
/* ---------------- Bài 7. Cấu trúc và chức năng của nhiễm sắc thể ---------------- */
KP(7,'p','NB','cấu trúc và chức năng của nhiễm sắc thể',[
  ['Nhiễm sắc thể ở sinh vật nhân thực gồm DNA và protein histone.','Nhiễm sắc thể ở sinh vật nhân thực chỉ gồm RNA và lipid.','DNA quấn quanh histone tạo nucleosome.'],
  ['Mỗi nucleosome gồm đoạn DNA quấn quanh lõi 8 phân tử histone.','Mỗi nucleosome gồm đoạn RNA quấn quanh 8 ribosome.','Đoạn DNA dài khoảng 147 cặp nucleotide.'],
  ['Nhiễm sắc thể co xoắn cực đại ở kì giữa, đường kính khoảng 700 nm.','Nhiễm sắc thể co xoắn cực đại ở kì trung gian, đường kính khoảng 10 nm.','Ở kì trung gian, nhiễm sắc thể ở dạng sợi mảnh.'],
  ['Locus là vị trí xác định của gene trên nhiễm sắc thể.','Locus là một dạng khác nhau của cùng một gene.','Các dạng khác nhau của một gene là allele.'],
  ['Tâm động là nơi thoi phân bào liên kết với nhiễm sắc thể.','Đầu mút là nơi thoi phân bào liên kết với nhiễm sắc thể.','Đầu mút bảo vệ nhiễm sắc thể.'],
  ['Mỗi loài có bộ nhiễm sắc thể đặc trưng về số lượng, hình dạng, cấu trúc.','Mọi loài đều có số lượng nhiễm sắc thể bằng nhau.','Số lượng nhiễm sắc thể không phản ánh trình độ tiến hoá.'],
  ['Sự phân li của nhiễm sắc thể trong giảm phân là cơ sở của các quy luật di truyền.','Sự phân li của nhiễm sắc thể trong giảm phân không liên quan đến sự di truyền của gene.','Gene nằm trên nhiễm sắc thể.']]);
BG(7,'b',['NB','TH'],{a:'Chức năng của # trên nhiễm sắc thể là',b:'Bộ phận nào của nhiễm sắc thể có chức năng #?',c:'chức năng các bộ phận của nhiễm sắc thể',p:'Chức năng của # là @'},[
  ['tâm động','liên kết với thoi phân bào, giúp nhiễm sắc thể di chuyển về hai cực'],['đầu mút','bảo vệ nhiễm sắc thể, giữ các nhiễm sắc thể không dính vào nhau'],['trình tự khởi đầu tái bản','nơi bắt đầu nhân đôi DNA'],['các gene','mang thông tin di truyền quy định sản phẩm']]);
CH(7,{
  q1:['TH',[
    ['Trình tự các mức xoắn của nhiễm sắc thể từ nhỏ đến lớn là','DNA → sợi cơ bản → sợi nhiễm sắc → chromatid',['chromatid → sợi nhiễm sắc → sợi cơ bản → DNA','sợi cơ bản → DNA → chromatid → sợi nhiễm sắc','sợi nhiễm sắc → DNA → sợi cơ bản → chromatid'],'Sợi cơ bản có đường kính khoảng 10 nm.'],
    ['Ý nghĩa của sự co xoắn nhiễm sắc thể trong phân bào là','giúp nhiễm sắc thể phân li dễ dàng, không bị rối, đứt',['giúp gene phiên mã mạnh','tăng chiều dài DNA','làm thay đổi trình tự gene'],'Khi co xoắn, gene hầu như không phiên mã.'],
    ['Các allele của cùng một gene nằm ở','cùng một locus trên cặp nhiễm sắc thể tương đồng',['hai locus khác nhau trên một nhiễm sắc thể','hai cặp nhiễm sắc thể khác nhau','ti thể và nhân'],'Mỗi chiếc của cặp tương đồng mang một allele.']]],
  q2:['VD',[
    ['Lập bộ nhiễm sắc thể (karyotype) của thai nhi giúp phát hiện','hội chứng Down',['bệnh cúm','bệnh hồng cầu hình liềm','bệnh bạch tạng'],'Down do thừa một nhiễm sắc thể 21; bệnh do đột biến gene không thấy được trên karyotype.'],
    ['Khi làm tiêu bản nhiễm sắc thể người, nên chọn tế bào đang ở','kì giữa nguyên phân',['kì trung gian','kì cuối','pha G0'],'Nhiễm sắc thể co xoắn cực đại, thấy rõ hình dạng.'],
    ['Đầu mút của nhiễm sắc thể ngắn dần sau mỗi lần phân bào liên quan đến','sự lão hoá của tế bào',['sự tăng số nhiễm sắc thể','sự thụ tinh','sự hình thành nucleosome'],'Khi đầu mút quá ngắn, tế bào ngừng phân chia.']]]});
BT(7,{n1:[['VD','VD'],r=>{const k=r.int(8,22),b=r.int(4,8)*10,a=k*147+(k-1)*b;return{d:`Một đoạn sợi cơ bản có ${k} nucleosome, mỗi nucleosome có 147 cặp nucleotide quấn quanh lõi histone, giữa hai nucleosome kế tiếp có đoạn nối dài ${b} cặp nucleotide.`,h:'số cặp nucleotide của đoạn sợi cơ bản này',a,u:'cặp',w:[k*147,k*(147+b),(k-1)*147+k*b],s:`${k} · 147 + ${k-1} · ${b} = ${so(a)} cặp nucleotide.`}}],
 n2:[['TH','VD'],r=>{const [l,n]=r.pick([['ruồi giấm',8],['đậu Hà Lan',14],['ngô',20],['lúa',24],['người',46]]),t=r.pick([['kì giữa của nguyên phân','chromatid',2],['kì sau của nguyên phân','nhiễm sắc thể đơn',2],['kì sau của giảm phân II','nhiễm sắc thể đơn',1],['kì giữa của giảm phân II','chromatid',1]]);return{d:`Bộ nhiễm sắc thể lưỡng bội của ${l} là 2n = ${n}.`,h:`số ${t[1]} trong một tế bào đang ở ${t[0]}`,a:n*t[2],u:t[1],w:[n*(3-t[2]),n/2,n*4],s:t[0].includes('II')?`Tế bào ở giảm phân II có n = ${n/2} nhiễm sắc thể kép, ứng với ${n} ${t[1]}.`:`Tế bào có ${n} nhiễm sắc thể kép, ứng với ${2*n} ${t[1]}.`}}],
 n3:['VDC',r=>{const q=r.int(5,9)*1000,k=r.pick([4,5,8,10]);return{d:`Một phân tử DNA dài ${so(q*k/10000)} cm được đóng gói trong một chromatid dài ${k} μm (1 cm = 10&nbsp;000 μm).`,h:'số lần chiều dài phân tử DNA được rút ngắn',a:q,u:'lần',w:[q/10,q*10,q/2],s:`${so(q*k/10000)} cm = ${so(q*k)} μm; ${so(q*k)} : ${k} = ${so(q)} lần.`}}]});
DT(7,{d1:['VD','Bộ nhiễm sắc thể của người 2n = 46, tinh tinh 2n = 48, gà 2n = 78, ruồi giấm 2n = 8.',[
  ['Số lượng nhiễm sắc thể không phản ánh mức độ tiến hoá của loài.','Loài có số nhiễm sắc thể càng nhiều thì càng tiến hoá.','Gà có nhiều nhiễm sắc thể hơn người.'],
  ['Trong tế bào sinh dưỡng của người, nhiễm sắc thể tồn tại thành 23 cặp.','Trong tế bào sinh dưỡng của người, nhiễm sắc thể tồn tại thành 46 cặp.','22 cặp thường và 1 cặp giới tính.'],
  ['Giao tử bình thường của ruồi giấm có 4 nhiễm sắc thể.','Giao tử bình thường của ruồi giấm có 8 nhiễm sắc thể.','n = 4.'],
  ['Các loài khác nhau còn ở hình dạng và trình tự gene trên nhiễm sắc thể.','Các loài chỉ khác nhau về số lượng nhiễm sắc thể.','Bộ nhiễm sắc thể đặc trưng cả về số lượng, hình dạng, cấu trúc.']]],
 d2:['TH','Quan sát một tế bào đang phân chia thấy các nhiễm sắc thể kép xếp một hàng ở mặt phẳng xích đạo; đếm được 24 nhiễm sắc thể kép. Loài này có bộ nhiễm sắc thể 2n = 24.',[
  ['Tế bào đang ở kì giữa của nguyên phân.','Tế bào đang ở kì giữa của giảm phân I.','Ở kì giữa I nhiễm sắc thể kép xếp hai hàng.'],
  ['Tế bào có 48 chromatid.','Tế bào có 24 chromatid.','Mỗi nhiễm sắc thể kép có 2 chromatid.'],
  ['Kết thúc lần phân bào này, mỗi tế bào con có 24 nhiễm sắc thể đơn.','Kết thúc lần phân bào này, mỗi tế bào con có 12 nhiễm sắc thể đơn.','Nguyên phân giữ nguyên bộ nhiễm sắc thể.'],
  ['Ở giai đoạn này nhiễm sắc thể co xoắn cực đại.','Ở giai đoạn này nhiễm sắc thể dãn xoắn cực đại.','Đường kính chromatid khoảng 700 nm.']]]});
CTL(7,{t1:['TH','Nhiễm sắc thể là vật chất di truyền ở cấp độ tế bào.',[
  ['Mô tả cấu trúc siêu hiển vi của nhiễm sắc thể.',[['Đơn vị cơ bản là nucleosome: đoạn DNA quấn quanh 8 phân tử histone; chuỗi nucleosome là sợi cơ bản khoảng 10 nm.',.25],['Sợi cơ bản xoắn nhiều bậc, đạt đường kính 700 nm ở kì giữa.',.25]]],
  ['Vì sao nói nhiễm sắc thể là cơ sở vật chất của các quy luật di truyền?',[['Gene nằm trên nhiễm sắc thể tại các locus xác định.',.25],['Gene phân li, tổ hợp theo sự phân li, tổ hợp của nhiễm sắc thể trong giảm phân và thụ tinh.',.25]]]]]});
}
