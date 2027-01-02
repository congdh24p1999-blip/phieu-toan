/* Dựng trang bài học (lý thuyết, mô phỏng, các dạng, tự luyện) từ src/hoc/<môn>-<lớp>-bai-<n>.js ra ../hoc/<môn>-<lớp>/bai-<n>.html
   Chạy sau build.sh: node tools/ghep-hoc.js            dựng trang thật
                      node tools/ghep-hoc.js --xem <thư mục>   bản xem thử tự đứng một mình (kèm ngân hàng câu hỏi)
   Một bài khai báo: mucTieu, lyThuyet [{t,h,hinh?,saiHay?,hoi{q,o,d,g}}], nhoNhanh, sim (tên file sim-<tên>.js, bỏ trống nếu bài không cần),
   giai {mã dạng: các bước} cho dạng chưa có lời giải từng bước trong ngân hàng (xem src/hoc/buoc-giai.js); bo [mã dạng] của ngân hàng cố ý không đưa vào bài (cần kiến thức bài sau); pi [mã dạng] câu làm tròn có π, chấm đúng cả khi thay π ≈ 3,14; hinh là tên trong HINH hoặc HTML từ src/hoc/hinh.js,
   dang [{t, ids (mã dạng trong ngân hàng), thi? (số đề vào 10 có dạng này, xem THI), nhan, cach, vd{de,giai,hinh?}, sai}], tuLuyen {nlc,ds,tln}.
   Dạng câu chỉ dùng ở trang bài học: src/hoc/cau-<môn>-<lớp>.js. Trang mục lục của lớp: ../hoc/<môn>-<lớp>/index.html.
   Môn nào cũng dùng được: khai môn trong hoc-kho.js. Vật lí, Hoá học, Sinh học, Khoa học tự nhiên: ki-hieu-<môn>.js (công thức), sim-ly-khai.js (chữ, khoảng kéo), sim-ly-chung.js (hàm vẽ).
   Dừng dựng khi mã dạng không có, dạng không thuộc bài, hoặc có dạng chấm máy của riêng bài chưa xếp vào nhóm nào. */
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
let acorn;try{acorn=require('acorn')}catch(e){acorn=require(require('child_process').execSync('npm root -g').toString().trim()+'/acorn')}
const GOC=path.join(__dirname,'..'),SRC=path.join(GOC,'src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8'),XEM=process.argv[2]==='--xem'?path.resolve(process.argv[3]):'';
const {kho,dsHoc,lopKho}=require('./hoc-kho.js');
const cauRieng=(m,l)=>{const f=`hoc/cau-${m}-${l}.js`;return fs.existsSync(path.join(SRC,f))?rd(f):''};
/* lấy nguyên hàm từ mã nguồn trang chính để hai nơi chấm và hiển thị giống nhau */
const ham=(f,ten)=>{const s=rd(f),n=acorn.parse(s,{ecmaVersion:'latest'}).body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===ten);if(!n)throw new Error(`ghep-hoc: ${f} không còn hàm ${ten}`);return s.slice(n.start,n.end)};
const DUNG=[ham('online.js','qzNum'),ham('ui.js','optClass'),ham('ui.js','veCan'),ham('ui.js','prettyMath')].join('\n');
/* căn viết liền (√12, √(a² + b²)) trong phần chữ của trang: đổi sang dấu căn có gạch ngang, bỏ qua <head>, <style>, <script> */
const VE=vm.runInThisContext('('+ham('ui.js','veCan')+')'),canTrang=s=>s.split(/(<head>[\s\S]*?<\/head>|<script[\s\S]*?<\/script>)/).map((p,i)=>i%2?p:VE(p)).join('');
/* góc viết như trong đề: ∠ABC thành ABC có dấu mũ */
const gocMu=(()=>{const f=vm.runInThisContext('(()=>{'+ham('ui.js','veCan')+ham('ui.js','prettyMath')+'return prettyMath})()');return h=>VE(h).replace(/∠\s*(<i>[^<]*<\/i>|[A-Z]{1,3})/g,m=>f(m))})();
const HEAD=rd('head.html'),MAU=HEAD.match(/:root \{[\s\S]*?\n\}\n:root\[data-theme="dark"\] \{[\s\S]*?\n\}/)[0],
  KH=HEAD.split('\n').filter(l=>/^\.(hw|fr|ol|ig|vc|rt|cb|hz|cs|ss|lm|figure)\b/.test(l)).join('\n').replace('border-bottom:1px solid #000','border-bottom:1px solid currentColor');
const PHONG=HEAD.match(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/)[0];
const BASE=rd('sitegen.py').match(/^BASE = '([^']+)'/m)[1];
const V=f=>'?v='+crypto.createHash('sha1').update(fs.readFileSync(path.join(GOC,f))).digest('hex').slice(0,8);
/* hình tĩnh */
const truc=(w,h,ox,oy)=>`<path d="M4 ${oy}H${w-6}M${ox} ${h-4}V8" stroke="var(--muted)" stroke-width="1.5"/><path d="M${w-4} ${oy}l-8 -4v8zM${ox} 4l-4 8h8z" fill="var(--muted)"/><g fill="currentColor" font-size="14" font-style="italic" font-family="Times New Roman,serif"><text x="${w-14}" y="${oy-8}">x</text><text x="${ox+9}" y="15">y</text></g>`;
const par=(ox,oy,ux,uy,a,b)=>{let d='';for(let i=0;i<=48;i++){const u=-b+2*b*i/48;d+=(i?'L':'M')+(ox+u*ux).toFixed(1)+' '+(oy-a*u*u*uy).toFixed(1)}return d};
const cham_=(x,y,s,dx,dy,c)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ok)"/><text x="${x+dx}" y="${y+dy}" text-anchor="${c||'middle'}" fill="currentColor" font-size="14">${s}</text>`;
const HINH={
  haiParabol:()=>`<div class="haip">${[1,-1].map(k=>{const oy=k>0?150:30;return`<figure style="margin:0"><svg viewBox="0 0 200 180" role="img" aria-label="Parabol khi a ${k>0?'dương, nằm trên':'âm, nằm dưới'} trục hoành">${truc(200,180,100,oy)}<path d="${par(100,oy,30,20,k*.9,2.55)}" fill="none" stroke="var(--accent)" stroke-width="3"/><path d="M52 ${oy-k*46}H148" stroke="var(--ok)" stroke-dasharray="5 4" stroke-width="1.5"/><circle cx="52" cy="${oy-k*46}" r="4.5" fill="var(--ok)"/><circle cx="148" cy="${oy-k*46}" r="4.5" fill="var(--ok)"/><text x="${k>0?112:88}" y="${oy+(k>0?18:-9)}" fill="currentColor" font-size="14" font-style="italic" text-anchor="middle">O</text></svg><figcaption><i>a</i> ${k>0?'> 0: phía trên <i>Ox</i>, <i>O</i> thấp nhất':'< 0: phía dưới <i>Ox</i>, <i>O</i> cao nhất'}</figcaption></figure>`}).join('')}</div>`,
  cong:()=>`<div class="cong"><svg viewBox="0 0 440 262" role="img" aria-label="Cổng parabol rộng 8 m, cao 4 m; xe tải rộng 4 m đi chính giữa">${truc(440,250,220,40)}<path d="M20 232H420" stroke="currentColor" stroke-width="2.5"/><path d="${par(220,40,45,48,-.25,4)}" fill="none" stroke="var(--accent)" stroke-width="4"/>
<rect x="130" y="97.6" width="180" height="134.4" fill="var(--accent-soft)" stroke="var(--muted)" stroke-width="1.5"/><text x="220" y="172" text-anchor="middle" fill="currentColor" font-size="14">Xe tải 4 m × 2,8 m</text><path d="M310 40V88" stroke="var(--pen)" stroke-width="2" stroke-dasharray="5 4"/>${cham_(310,88,'(2; −1)',12,2,'start')}${cham_(400,232,'(4; −4)',0,20)}${cham_(40,232,'(−4; −4)',0,20)}<text x="207" y="33" fill="currentColor" font-size="14" font-style="italic">O</text></svg></div>`,
};
const SIM={parabol:`<p class="dan">Kéo hệ số <i>a</i> và điểm M, xem công thức với hình thay đổi cùng lúc. Có thể chạm thẳng vào hình để dời M.</p>
<div class="mp"><svg id="sim" viewBox="0 0 350 430" role="img" aria-label="Đồ thị hàm số y = ax² thay đổi theo hệ số a"></svg><div class="dk">
<label for="simA"><span>Hệ số <i>a</i> = <output id="oA"></output></span><input type="range" id="simA" min="-3" max="3" step="0.25"></label>
<label for="simX"><span>Hoành độ của M: <i>x</i> = <output id="oX"></output></span><input type="range" id="simX" min="-6" max="6" step="0.5"></label>
<p class="tinh" id="simT" aria-live="polite"></p><p>Để ý: <i>a</i> càng gần 0, parabol càng mở rộng.</p>
<div class="tt"><b>Thử thách</b><ol id="simTT"></ol><button type="button" class="nut phu" id="simMoi">Đổi thử thách</button></div></div></div>`};
SIM.giao=`<p class="dan">Parabol <i>y</i> = <i>x</i><sup>2</sup> đứng yên, em kéo đường thẳng <i>y</i> = <i>mx</i> + <i>n</i>. Số điểm chung luôn khớp với dấu của Δ.</p>
<div class="mp"><svg id="sim" viewBox="0 0 350 430" role="img" aria-label="Parabol y = x² và đường thẳng y = mx + n thay đổi"></svg><div class="dk">
<label for="simA"><span>Hệ số góc <i>m</i> = <output id="oA"></output></span><input type="range" id="simA" min="-4" max="4" step="1"></label>
<label for="simX"><span>Hệ số tự do <i>n</i> = <output id="oX"></output></span><input type="range" id="simX" min="-5" max="8" step="0.25"></label>
<p class="tinh" id="simT" aria-live="polite"></p>
<div class="tt"><b>Thử thách</b><ol id="simTT"></ol><button type="button" class="nut phu" id="simMoi">Làm lại từ đầu</button></div></div></div>`;
/* mô phỏng hai thanh kéo dùng khung chung sim-chung.js: [lời dẫn, tên hình, nhãn A, [min,max,step], nhãn X, [min,max,step], chữ nút] */
/* phần tử thứ 8 (nếu có): thanh kéo tự chạy khi bấm nút Chạy, simA hoặc simX */
const KEO={
  boichung:['Hai con ếch cùng xuất phát từ số 0 và nhảy đều. Đổi độ dài bước nhảy, xem chúng gặp nhau lần đầu ở số nào.','Các bước nhảy đều trên tia số và chỗ gặp nhau đầu tiên','Bước của ếch ở trên','2,8,1','Bước của ếch ở dưới','2,12,1','Làm lại từ đầu'],
  congnguyen:['Từ số 0 đi một đoạn theo số thứ nhất, rồi đi tiếp theo số thứ hai. Số dương đi sang phải, số âm đi sang trái.','Phép cộng hai số nguyên trên trục số','Số thứ nhất','-8,8,1','Số thứ hai','-8,8,1','Làm lại từ đầu'],
  binhhanh:['Hình bình hành có cạnh đáy 8 cm. Kéo nghiêng mà giữ nguyên chiều cao, xem diện tích và chu vi thay đổi thế nào.','Hình bình hành cắt ghép thành hình chữ nhật','Chiều cao','2,8,1','Độ nghiêng','0,8,1','Làm lại từ đầu'],
  gapgiay:['Đường nét đứt là nếp gấp. Hình viền đỏ là hình sau khi lật qua nếp gấp. Xoay nếp gấp tới khi hai hình trùng khít.','Một hình phẳng và ảnh của nó khi lật qua nếp gấp','Hình','1,7,1','Nếp gấp nghiêng','0,165,15','Làm lại từ đầu'],
  nuavong:['Hình viền đỏ quay quanh điểm O. Hình nào quay đúng nửa vòng (180°) mà trùng khít với hình cũ thì có tâm đối xứng.','Một hình phẳng quay quanh điểm O','Hình','1,7,1','Quay một góc','0,360,15','Làm lại từ đầu'],
  phansobang:['Thanh trên chia 6 phần bằng nhau. Chia nhỏ mỗi phần ở thanh dưới, phần tô màu có thay đổi không?','Hai thanh bằng nhau biểu diễn hai phân số bằng nhau','Số phần tô màu','1,5,1','Chia mỗi phần thành','1,6,1','Làm lại từ đầu'],
  tiaox:['B nằm trên tia Ox. A nằm trên tia Ox hoặc trên tia đối của nó. M là trung điểm của AB. Dời A và B, xem khi nào cộng, khi nào trừ.','Hai điểm A, B và trung điểm M trên đường thẳng đi qua O','Điểm A','-6,12,1','Điểm B','1,12,1','Làm lại từ đầu'],
  dongho:['Đổi giờ và phút, xem góc giữa hai kim. Để ý kim giờ cũng nhích dần khi kim phút chạy.','Mặt đồng hồ và góc giữa kim giờ, kim phút','Giờ','1,12,1','Phút','0,55,5','Làm lại từ đầu'],
  gieoxucxac:['Máy gieo xúc xắc và đếm số lần ra từng mặt. Chọn một mặt rồi tăng số lần gieo, xem xác suất thực nghiệm thay đổi ra sao.','Số lần xuất hiện của sáu mặt xúc xắc','Số lần gieo','10,1000,10','Mặt có số chấm','1,6,1','Gieo lại từ đầu'],
  songsong:['Đường thẳng <i>c</i> cắt <i>a</i> tại A và cắt <i>b</i> tại B. Đổi góc tại A, rồi nghiêng <i>b</i> xem hai góc so le trong còn bằng nhau không.','Đường thẳng c cắt hai đường thẳng a và b','Góc tại A','50,130,5','Độ nghiêng của <i>b</i>','-20,20,5','Làm lại từ đầu'],
  tonggoc:['Đổi góc B và góc C. Máy tính góc A và góc ngoài tại C.','Tam giác ABC với góc ngoài tại C','Góc B','20,120,5','Góc C','20,120,5','Làm lại từ đầu'],
  gocxen:['AB = 6 cm giữ nguyên. Vẽ góc B rồi quay cung tròn tâm A, bán kính AC để tìm C trên tia Bx. Ba số liệu ấy có vẽ ra một tam giác duy nhất không?','Vẽ tam giác khi biết AB, góc B và cạnh AC','Góc B','30,60,5','Cạnh AC','3,7,0.5','Làm lại từ đầu'],
  trungtruc:['Đường thẳng d là đường trung trực của đoạn AB = 8 cm. Di chuyển M rồi so MA với MB.','Điểm M và đường trung trực d của đoạn thẳng AB','M cách AB','0,8,1','M so với d','-4,4,1','Làm lại từ đầu'],
  tilenghich:['Hai cạnh của hình chữ nhật là <i>x</i> và <i>y</i> với <i>xy</i> = <i>a</i>. Đổi <i>x</i> xem <i>y</i> thay đổi ra sao.','Hình chữ nhật có hai cạnh x, y và diện tích a','Hệ số tỉ lệ <i>a</i>','12,36,12','Giá trị <i>x</i>','3,12,1','Làm lại từ đầu'],
  tuibi:['Các viên bi cùng kích thước, lấy ngẫu nhiên một viên. Đổi số bi, xem xác suất lấy được bi đỏ chạy trên thang từ 0 đến 1.','Túi bi đỏ, bi xanh và thang xác suất','Bi đỏ','0,10,1','Bi xanh','0,10,1','Làm lại từ đầu'],
  bacanh:['AB = 8 cm giữ nguyên. Quay cung tròn tâm A bán kính AC và cung tròn tâm B bán kính BC. Hai cung gặp nhau thì có tam giác.','Vẽ tam giác khi biết ba cạnh','Cạnh AC','1,10,1','Cạnh BC','1,10,1','Làm lại từ đầu'],
  trongtam:['Dời đỉnh A, giữ BC = 10 cm. Ba đường trung tuyến AM, BN, CP có luôn đi qua cùng một điểm không?','Tam giác ABC với ba đường trung tuyến và trọng tâm G','Vị trí ngang của A','-2,12,1','Chiều cao của A','3,14,1','Làm lại từ đầu'],
  trucam:['H là trực tâm (ba đường cao), O là giao điểm ba đường trung trực. Đổi góc B, góc C xem H và O nằm ở đâu.','Tam giác ABC với trực tâm H và giao điểm O của ba đường trung trực','Góc B','30,100,5','Góc C','30,100,5','Làm lại từ đầu'],
  langtru:['Lăng trụ đứng có đáy là tam giác với ba cạnh 3 cm, 4 cm, 5 cm. Kéo “Mở ra” để trải các mặt bên.','Hình lăng trụ đứng tam giác và hình khai triển các mặt bên','Chiều cao','2,12,1','Mở ra','0,100,5','Làm lại từ đầu'],
  pythagore:['Đổi hai cạnh góc vuông. Số trong mỗi hình vuông là diện tích của nó, so tổng hai hình nhỏ với hình lớn.','Ba hình vuông dựng trên ba cạnh của tam giác vuông','Cạnh góc vuông thứ nhất','2,8,1','Cạnh góc vuông thứ hai','2,8,1','Làm lại từ đầu'],
  phoicanh:['Kéo tỉ số để phóng to hoặc thu nhỏ ngôi nhà từ tâm O. Dời tâm O xem hình mới nằm ở đâu.','Ngôi nhà và hình đồng dạng phối cảnh với tâm O','Tỉ số','0.25,2.5,0.25','Vị trí tâm O','0,10,1','Làm lại từ đầu'],
  khaichop:['Kéo “Gập lại” để gấp hình khai triển thành hình chóp tứ giác đều. Trung đoạn giữ nguyên 10 cm.','Hình khai triển và hình chóp tứ giác đều','Cạnh đáy','4,16,2','Gập lại','0,100,5','Làm lại từ đầu'],
  hesogoc:['Đổi hệ số góc <i>a</i> và số <i>b</i> của đường thẳng <i>y</i> = <i>ax</i> + <i>b</i>. So với đường thẳng d: <i>y</i> = 2<i>x</i> + 1 vẽ nét đứt.','Đường thẳng y = ax + b và đường thẳng d: y = 2x + 1','Hệ số góc <i>a</i>','-3,3,0.5','Số <i>b</i>','-3,3,1','Làm lại từ đầu'],
  thucnghiem:['Hộp có 10 viên bi. Mỗi lần lấy một viên, ghi màu rồi trả lại. Tăng số lần lấy, xem xác suất thực nghiệm thay đổi ra sao.','Xác suất thực nghiệm lấy được bi đỏ theo số lần lấy','Số lần lấy','10,1000,10','Số bi đỏ','1,9,1','Lấy lại từ đầu'],
  thales:['M chạy trên cạnh AB, đường thẳng qua M song song với BC cắt AC tại N. Đổi độ dài AM rồi dời đỉnh A.','Tam giác ABC với MN song song BC','Đoạn AM','1,9,1','Vị trí đỉnh A','0,9,1','Làm lại từ đầu'],
  phangiac:['AD là đường phân giác của tam giác ABC, BC = 10 cm. Đổi AB và AC, so tỉ số DB : DC với AB : AC.','Tam giác ABC có đường phân giác AD','Cạnh AB','4,12,1','Cạnh AC','4,16,1','Làm lại từ đầu'],
  tugiacdb:['Hình bình hành ABCD có AB = 6 cm. Đổi góc A và cạnh AD, xem lúc nào nó thành hình chữ nhật, hình thoi, hình vuông.','Hình bình hành ABCD với hai đường chéo','Góc A','40,140,10','Cạnh AD','3,9,1','Làm lại từ đầu'],
  binhphuong:['Hình vuông lớn có cạnh <i>a</i> + <i>b</i>. Đổi <i>a</i> và <i>b</i>, xem diện tích chia thành những phần nào.','Hình vuông cạnh a + b chia thành bốn phần','Số <i>a</i>','1,9,1','Số <i>b</i>','1,9,1','Làm lại từ đầu'],
  hethang:['Mỗi phương trình bậc nhất hai ẩn là một đường thẳng. d₁ đứng yên, em đổi hai hệ số của d₂: <i>y</i> = <i>ax</i> + <i>b</i> rồi xem hệ có mấy nghiệm.','Hai đường thẳng d₁ và d₂ trên mặt phẳng toạ độ','Hệ số <i>a</i>','-3,3,0.5','Hệ số <i>b</i>','-4,5,0.5','Làm lại từ đầu'],
  tiso:['Tam giác ABC vuông tại A. Đổi góc B, đổi cạnh huyền rồi xem tỉ số nào thay đổi, tỉ số nào giữ nguyên.','Tam giác ABC vuông tại A với góc B thay đổi','Góc B','10,75,5','Cạnh huyền BC','4,10,1','Làm lại từ đầu'],
  quat:['Đổi số đo cung và bán kính, xem độ dài cung và diện tích hình quạt thay đổi thế nào.','Hình quạt tròn tâm O','Số đo cung','10,360,10','Bán kính R','2,10,1','Làm lại từ đầu'],
  dttron:['Đổi khoảng cách từ tâm O đến đường thẳng <i>a</i> và bán kính, rồi so sánh hai số đó.','Đường thẳng a và đường tròn tâm O','Khoảng cách <i>d</i> từ O đến <i>a</i>','0,8,0.5','Bán kính R','2,7,0.5','Làm lại từ đầu'],
  haitron:['Đường tròn (O) có bán kính 5 cm. Đổi khoảng cách hai tâm và bán kính của (O′), xem năm vị trí của hai đường tròn.','Hai đường tròn (O) và (O′)','Đoạn nối tâm OO′','0,12,0.5','Bán kính R′','1,7,0.5','Làm lại từ đầu'],
  xucxac:['Chọn tổng số chấm cần xét, xem các kết quả thuận lợi trên bảng 36 ô. Kéo thanh thứ hai để máy gieo thử nhiều lần rồi so tần số tương đối với xác suất.','Bảng 36 kết quả khi gieo hai con xúc xắc','Tổng số chấm','2,12,1','Số lần gieo thử','0,2000,100','Gieo lại từ đầu'],
  goc:['Kéo điểm C chạy trên đường tròn (chạm thẳng vào hình cũng được) và đổi số đo cung nhỏ AB. Xem khi nào ∠ACB giữ nguyên, khi nào thay đổi.','Góc nội tiếp ACB chắn cung AB','Số đo cung nhỏ AB','20,180,10','Vị trí của C','0,355,5','Làm lại từ đầu'],
  tamgiac:['Đổi hai góc B và C, xem tâm đường tròn ngoại tiếp O và tâm đường tròn nội tiếp I di chuyển ra sao.','Tam giác ABC cùng đường tròn ngoại tiếp tâm O và đường tròn nội tiếp tâm I','Góc B','20,100,5','Góc C','20,100,5','Làm lại từ đầu'],
  tugiac:['A, B, C cố định trên đường tròn. Kéo D vào trong, ra ngoài hoặc đúng trên đường tròn rồi xem tổng hai góc đối ∠B và ∠D.','Tứ giác ABCD với A, B, C nằm trên đường tròn','Hướng của D','235,305,5','D nằm','65,140,5','Làm lại từ đầu'],
  quay:['Chọn số cạnh rồi quay đa giác đều quanh tâm O, thuận chiều kim đồng hồ. Tìm các góc quay làm hình trùng khít với chính nó.','Đa giác đều quay quanh tâm O','Số cạnh','3,6,1','Góc quay','0,360,6','Làm lại từ đầu'],
  khaitrien:['Đổi bán kính đáy <i>r</i> và đường sinh <i>l</i>, xem mặt xung quanh của hình nón trải phẳng ra thành hình quạt nào.','Hình nón và hình khai triển mặt xung quanh','Bán kính đáy <i>r</i>','1,6,0.5','Đường sinh <i>l</i>','7,12,0.5','Làm lại từ đầu'],
  nuamp:['Dời điểm M, thay toạ độ của M vào vế trái rồi xem M nằm phía nào của đường thẳng d.','Đường thẳng x + 2y = 4 chia mặt phẳng toạ độ thành hai nửa','Hoành độ của M','-5,5,0.5','Tung độ của M','-5,5,0.5','Làm lại từ đầu'],
  nuatron:['Mỗi góc từ 0° đến 180° ứng với một điểm trên nửa đường tròn đơn vị: hoành độ là côsin, tung độ là sin.','Nửa đường tròn đơn vị với hai góc α và β','Góc α','0,180,5','Góc β','0,180,5','Làm lại từ đầu'],
  hailuc:['Vectơ <i>u</i> có độ dài 5. Đổi độ dài của <i>v</i> và góc giữa hai vectơ, xem độ dài của tổng.','Tổng của hai vectơ u, v theo quy tắc hình bình hành','Góc giữa <i>u</i> và <i>v</i>','0,180,5','Độ dài của <i>v</i>','1,6,0.5','Làm lại từ đầu'],
  tichvh:['Vectơ <i>a</i> có độ dài 5. Đổi góc và độ dài của <i>b</i>, xem tích vô hướng dương, âm hay bằng 0.','Hai vectơ a, b chung gốc và hình chiếu của b lên a','Góc (<i>a</i>, <i>b</i>)','0,180,5','Độ dài của <i>b</i>','1,6,0.5','Làm lại từ đầu'],
  dinhpar:['Parabol <i>y</i> = <i>ax</i><sup>2</sup> + <i>bx</i> + 1 luôn đi qua điểm (0; 1). Đổi <i>a</i> và <i>b</i>, xem đỉnh di chuyển.','Parabol y = ax² + bx + 1 cùng đỉnh và trục đối xứng','Hệ số <i>a</i>','-2,2,0.5','Hệ số <i>b</i>','-4,4,1','Làm lại từ đầu'],
  tamthuc:['Đồ thị của <i>f</i>(<i>x</i>) = <i>a</i>(<i>x</i><sup>2</sup> − 2<i>x</i> + <i>c</i>). Đổi <i>a</i>, <i>c</i>, đối chiếu phần trên, phần dưới trục hoành với bảng dấu ở cuối hình.','Đồ thị tam thức bậc hai và dấu của nó trên trục số','Hệ số <i>a</i>','-1,1,2','Số <i>c</i>','-3,4,1','Làm lại từ đầu'],
  elip:['Elip có <i>a</i> = 5. Đổi <i>b</i> rồi cho M chạy một vòng, cộng hai khoảng cách từ M đến hai tiêu điểm.','Elip với hai tiêu điểm F₁, F₂ và điểm M','Số <i>b</i>','1,5,0.5','Vị trí của M','0,360,10','Làm lại từ đầu'],
  luonggiac:['Điểm M bắt đầu từ A(1; 0), quay góc α rồi quay thêm một số vòng. Hoành độ của M là côsin, tung độ là sin.','Đường tròn lượng giác và điểm M biểu diễn góc α','Góc α','0,360,15','Số vòng quay thêm','-2,2,1','Làm lại từ đầu'],
  songsin:['Đồ thị <i>y</i> = <i>A</i> sin <i>bx</i>. Đổi <i>A</i> để kéo sóng cao, thấp; đổi <i>b</i> để sóng dày, thưa.','Đồ thị hàm số y = A sin bx trên đoạn từ 0 đến 4π','Số <i>A</i>','0.5,3,0.5','Số <i>b</i>','0.5,3,0.5','Làm lại từ đầu'],
  ptsin:['Nghiệm của phương trình sin <i>x</i> = <i>m</i> là hoành độ giao điểm của đồ thị <i>y</i> = sin <i>x</i> với đường thẳng <i>y</i> = <i>m</i>. Kéo đường thẳng và đổi đoạn cần xét.','Đồ thị y = sin x và đường thẳng y = m','Số <i>m</i>','-1.5,1.5,0.25','Xét đoạn từ 0 đến','1,4,1','Làm lại từ đầu'],
  capso:['Hai cấp số cùng có số hạng đầu bằng 1. Một dãy mỗi bước cộng thêm <i>d</i>, một dãy mỗi bước nhân với <i>q</i>.','Tám số hạng đầu của cấp số cộng và cấp số nhân','Công sai <i>d</i>','1,10,1','Công bội <i>q</i>','0.5,3,0.5','Làm lại từ đầu'],
  chieu:['Hình vuông ABCD được chiếu xuống mặt phẳng (P). Đổi độ nghiêng của hình vuông và hướng của tia chiếu, xem tính chất nào giữ nguyên.','Hình vuông ABCD và hình chiếu A′B′C′D′ trên mặt phẳng (P)','Độ nghiêng của hình vuông','0,90,15','Tia chiếu lệch so với phương đứng','-45,45,15','Làm lại từ đầu'],
  dayso:['Mỗi chấm là một số hạng. Chọn độ rộng ε của dải quanh số 2, rồi tìm xem từ số hạng nào trở đi mọi chấm đều nằm trong dải.','Các số hạng của dãy số tiến dần về 2','Số ε','0.2,1.6,0.1','Xét từ số hạng thứ','1,20,1','Làm lại từ đầu'],
  lientuc:['Hàm số có hai công thức nối nhau tại <i>x</i> = 1. Kéo nhánh bên phải lên xuống và đổi giá trị <i>f</i>(1) để đồ thị liền nét.','Đồ thị hàm số cho bằng hai công thức, nối nhau tại x = 1','Nhánh phải <i>y</i> = <i>x</i> + <i>k</i>, <i>k</i>','-2,2,0.5','Giá trị <i>f</i>(1)','-1,4,0.5','Làm lại từ đầu'],
  mulog:['Đổi cơ số <i>a</i>, xem đồ thị hàm số mũ và hàm số lôgarit cùng thay đổi. M chạy trên đồ thị mũ, N chạy trên đồ thị lôgarit.','Đồ thị hàm số mũ và hàm số lôgarit cùng cơ số','Cơ số <i>a</i>','0.25,4,0.25','Hoành độ của M','-3,3,0.5','Làm lại từ đầu'],
  gocmat:['Hình chóp S.ABCD có đáy là hình vuông, SA vuông góc với đáy. Đổi chiều cao và cạnh đáy, xem góc của hai cạnh bên với đáy.','Hình chóp S.ABCD có SA vuông góc với đáy','Chiều cao SA','1,8,0.5','Cạnh đáy AB','3,7,0.5','Làm lại từ đầu'],
  doclap:['Hai người bắn độc lập, A là biến cố người thứ nhất trúng, B là biến cố người thứ hai trúng. Hình vuông cạnh 1 được chia theo hai xác suất, mỗi phần diện tích là một trường hợp.','Hình vuông cạnh 1 chia thành bốn phần theo hai xác suất','Xác suất của A','0.1,1,0.1','Xác suất của B','0.1,1,0.1','Làm lại từ đầu'],
  tieptuyen:['M cố định trên đồ thị, N cách M một đoạn <i>h</i> theo phương ngang. Giảm <i>h</i> về 0, xem cát tuyến MN tiến tới đường thẳng nào.','Parabol y = x²/2, cát tuyến MN và tiếp tuyến tại M','Hoành độ của M','-2,2,0.5','Khoảng <i>h</i>','0,2,0.1','Làm lại từ đầu'],
  dondieu:['Đồ thị của <i>y</i> = <i>x</i><sup>3</sup>/3 − <i>kx</i>. Cho M chạy từ trái sang phải, xem độ dốc của tiếp tuyến đổi dấu ở đâu.','Đồ thị hàm số bậc ba, tiếp tuyến tại M và trục dấu của đạo hàm','Số <i>k</i>','-1,4,1','Hoành độ của M','-3,3,0.5','Làm lại từ đầu'],
  tiemcan:['Đồ thị của <i>y</i> = (<i>ax</i> + 3) : (<i>x</i> − 1). Kéo M lại gần <i>x</i> = 1 rồi kéo ra xa, theo dõi khoảng cách tới hai tiệm cận.','Đồ thị hàm số bậc nhất trên bậc nhất cùng hai tiệm cận','Hệ số <i>a</i>','-3,4,1','Hoành độ của M','-6,9,0.2','Làm lại từ đầu'],
  hopgiay:['Cắt bốn góc của tấm bìa hình vuông rồi gập thành hộp không nắp. Đổi cạnh <i>x</i> của góc bị cắt, xem thể tích thay đổi.','Tấm bìa cắt bốn góc, chiếc hộp gập được và đồ thị thể tích theo x','Cạnh tấm bìa','18,30,6','Cạnh cắt <i>x</i>','0.5,14,0.5','Làm lại từ đầu'],
  oxyz:['Điểm M có tung độ 3. Đổi hoành độ và cao độ, xem hình chiếu H của M trên mặt phẳng (Oxy) và các khoảng cách.','Điểm M và hình chiếu H của nó trên mặt phẳng Oxy trong hệ trục Oxyz','Hoành độ <i>x</i>','-3,6,1','Cao độ <i>z</i>','-3,6,1','Làm lại từ đầu'],
  dientich:['Chia hình dưới đồ thị <i>y</i> = <i>x</i>² từ 0 đến <i>b</i> thành nhiều cột chữ nhật. Tăng số cột, xem tổng diện tích tiến tới đâu.','Các cột chữ nhật xấp xỉ diện tích dưới parabol y = x²','Cận trên <i>b</i>','1,4,0.5','Số cột','2,60,1','Làm lại từ đầu'],
  tronxoay:['Quay đồ thị <i>y</i> = √<i>x</i> từ 0 đến <i>b</i> quanh trục <i>Ox</i>. Kéo mặt cắt màu đỏ, xem diện tích của nó và thể tích cả khối.','Khối tròn xoay sinh bởi đồ thị y = √x quay quanh trục Ox và một mặt cắt hình tròn','Khối kéo tới <i>b</i>','1,6,0.5','Mặt cắt tại <i>x</i>','0.5,6,0.5','Làm lại từ đầu'],
  matcau:['Kéo mặt phẳng (P) ra xa tâm I của mặt cầu. Khi nào (P) cắt, tiếp xúc, không chạm mặt cầu?','Mặt cầu tâm I và mặt phẳng (P) cách tâm một khoảng d','Bán kính <i>R</i>','5,10,1','Khoảng cách <i>d</i>','0,12,1','Làm lại từ đầu'],
  bayes:['Một xét nghiệm phát hiện đúng 90% người bệnh. Đổi tỉ lệ mắc bệnh và tỉ lệ báo nhầm, xem một người dương tính có khả năng mắc bệnh bao nhiêu.','Một nghìn ô vuông chia theo bệnh, khoẻ, dương tính, âm tính','Tỉ lệ mắc bệnh','1,50,1','Tỉ lệ báo nhầm','0.5,20,0.5','Làm lại từ đầu']};
Object.assign(KEO,require('../src/hoc/sim-th-khai.js'),require('../src/hoc/sim-ly-khai.js'),require('../src/hoc/sim-hoa-khai.js'),require('../src/hoc/sim-sinh-khai.js'),require('../src/hoc/sim-kh-khai.js'));
for(const k in KEO){const [d,t,a,ra,x,rx,n,chay]=KEO[k],th=(id,o,l,r)=>{const [p,q,s]=r.split(',');return`<label for="${id}"><span>${l}: <output id="${o}"></output></span><input type="range" id="${id}" min="${p}" max="${q}" step="${s}"></label>`};
  SIM[k]=`<p class="dan">${d}</p>
<div class="mp"><svg id="sim" viewBox="0 0 350 430" role="img" aria-label="${t}"></svg><div class="dk">
${th('simA','oA',a,ra)}
${th('simX','oX',x,rx)}${chay?`<button type="button" class="nut phu" id="simChay" data-cho="${chay}">Chạy</button>`:''}
<p class="tinh" id="simT" aria-live="polite"></p>
<div class="tt"><b>Thử thách</b><ol id="simTT"></ol><button type="button" class="nut phu" id="simMoi">${n}</button></div></div></div>`}
/* hình của ngân hàng (nền trắng, nét đen) đổi sang màu của trang; hinh:'@hinhNem(…)' */
const mauSinh=(mon,h)=>mon==='sinh'?h.replace(/#(222|444)/g,'currentColor').replace(/#bbb/g,'var(--accent-soft)'):h;   /* hình môn Sinh học vẽ bằng nét #222 */
const hinhNH=(mon,ma)=>`<div class="cong">${mauSinh(mon,kho(mon).hinh(ma)).replace(/#000/g,'currentColor').replace(/#fff/g,'var(--surface)').replace(/#(ddd|ccc|999|eee)/g,'var(--line)').replace('<svg','<svg fill="currentColor"')}</div>`;
const simJS=k=>(KEO[k]?rd('hoc/sim-chung.js'):'')+(/^(ly|hoa|sinh|kh)-/.test(k)?rd('hoc/sim-ly-chung.js'):/^th-/.test(k)?rd('hoc/sim-th-chung.js'):'')+(k.includes('@')?`const BIEN='${k.split('@')[1]}';`:'')+rd(`hoc/sim-${k.split('@')[0]}.js`),hinhTinh=(h,mon)=>!h?'':h[0]==='<'?h:h[0]==='@'?hinhNH(mon,h.slice(1)):HINH[h]();
/* số đề vào 10 đã đếm: đọc bản chép lại trên huongnghiep.hocmai.vn (12/2026), mỗi đề đếm một lần cho một dạng */
/* 29/12/2026: tạm không hiện vì mới đếm trên bản chép lại; so với đề gốc của Sở xong thì đổi HIEN_THI thành true */
const HIEN_THI=false;
const THI=!HIEN_THI?{}:{'toan-9':{n:10,ten:'đề thi vào lớp 10 năm 2026',nguon:'Hà Nội, Đà Nẵng, Nghệ An, Bắc Ninh, Hà Tĩnh, Hưng Yên, Lạng Sơn, Quảng Trị, Thái Nguyên, Tuyên Quang'}};
const MD={NB:'Nhận biết',TH:'Thông hiểu',VD:'Vận dụng',VDC:'Vận dụng cao'},THU=['NB','TH','VD','VDC'];
/* lớp 1, 2: hình minh hoạ và nút đọc to (src/hoc/be/), chung một tệp hoc/be.js; hình của câu hỏi nhanh, ví dụ do BE.hinh chọn khi bài chưa khai `hinh` */
const laBe=B=>B.mon==='toan'&&B.lop<=2,BE_=require('../src/hoc/be/hinh-be.js')(require('../src/hoc/be/bieu-tuong.js'),require('../src/hoc/hinh-th.js'));
const HB=require('../src/hoc/be/hinh-bai.js')(BE_),hinhRieng=(B,k)=>(laBe(B)?HB:laVe(B)?H35:{})[`${B.lop}-${B.bai}.${k}`];
/* lớp 3 – 5: hình lý thuyết ở hinh-th35.js; hình, phép tính đặt cột trong lời giải do hinh-cau-35.js dựng từ số liệu của câu, chung một tệp hoc/ve.js */
const laVe=B=>B.mon==='toan'&&B.lop>=3&&B.lop<=5,VE_=require('../src/hoc/hinh-cau-35.js')(require('../src/hoc/ve-35.js')),H35=require('../src/hoc/hinh-th35.js');
const hinhVe=(B,x)=>{const r=VE_.hinh(x);return{truoc:r.lo?'':r.so,sau:(r.lo?r.so:'')+r.tinh,tinh:r.tinh}};
const veJS=()=>`const BE=(()=>{const H_=(()=>{${rd('hoc/hinh-th.js').replace(/module\.exports=/,'return')}})(),V=(()=>{${rd('hoc/ve-35.js').replace("require('./hinh-th.js')",'H_').replace(/module\.exports=/,'return')}})();
${boMod(rd('hoc/hinh-cau-35.js'))}return taoV35(V)})();
`;
const boMod=s=>s.replace(/^(if\(typeof module.*)?module\.exports=.*$/m,'');
const beJS=()=>`const BE=(()=>{${boMod(rd('hoc/be/bieu-tuong.js'))}${boMod(rd('hoc/be/hinh-be.js'))}const H=(()=>{${mauBe({mon:'toan',lop:1},rd('hoc/hinh-th.js').replace(/fill="var\(--\$\{n<a\?'accent':'pen'\}\)"/,`fill="\${n<a?'#2f86d6':'var(--pen)'}"`)).replace(/module\.exports=/,'return')}})();
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+Object.keys(BE_HINH).map(k=>'<symbol id="be-'+k+'" viewBox="0 0 32 32">'+BE_HINH[k]+'</symbol>').join('')+'</svg>');
return taoBE(BE_HINH,H)})();
${rd('hoc/be/doc-to.js')}`;
/* chấm tròn của hinh-th.js tô nâu theo màu trang; trang của bé tô xanh cho dễ thấy */
const mauBe=(B,h)=>laBe(B)?h.replace(/(<circle[^>]*r="(?:7\.5|9\.5|11|12)" fill=")var\(--accent\)/g,'$1#2f86d6'):h;
const hinhBe=(B,x)=>laBe(B)?BE_.hinh({lop:B.lop,bai:B.bai,...x}):{truoc:'',sau:''};
const boThe=s=>s.replace(/<[^>]+>/g,'');
function dung(B){
  const {T,LESSON_TITLES,dsBai,tenCh,ten:MONT,xuong,trang}=kho(B.mon),loai=id=>['nlc','ds','tln'].find(k=>T[k][id]);
  const loi=[],co=new Set(B.dang.flatMap(d=>d.ids));
  for(const id of co){const k=loai(id);if(!k)loi.push(`không có dạng chấm máy ${id}`);else if(!(T[k][id].les||[]).includes(B.bai)||(T[k][id].g||8)!==B.lop)loi.push(`${id} không thuộc bài ${B.bai}`)}
  for(const k of ['nlc','ds','tln'])for(const id in T[k]){const t=T[k][id];if((t.g||8)===B.lop&&!t.ext&&(t.les||[]).length&&(B.th?new RegExp(`^th${B.lop}-${B.bai}(?!\\d)`).test(id):Math.max(...t.les)===B.bai)&&!(B.bo||[]).includes(id)&&!Object.values(BAI).some(b=>b.mon===B.mon&&b.dang.some(d=>d.ids.includes(id))))loi.push(`dạng ${id} chưa xếp vào nhóm nào`)}
  for(const id in B.giai||{})if(!co.has(id))loi.push(`giai: ${id} không có trong bài`);
  B.lyThuyet.forEach(p=>{if(!(p.hoi.d<p.hoi.o.length))loi.push('câu hỏi nhanh thiếu đáp án: '+boThe(p.t))});
  if(loi.length)throw new Error(`Bài ${B.lop}-${B.bai}: `+loi.join('; '));
  const ten=LESSON_TITLES[B.lop][B.bai],L=dsBai(B.lop),ch=L.find(l=>l.n===B.bai).ch,CH=tenCh(B.lop,ch),goc=XEM?'':'../../',K=`${B.mon}-${B.lop}`,TH=THI[K],co_=new Set(CO[K]),tep=n=>`bai-${n}.html`,vi=L.findIndex(l=>l.n===B.bai),bx=[L[vi-1],L[vi+1]].map(l=>l&&co_.has(l.n)?l:null);
  const muc=d=>{const m=[...new Set(d.ids.map(id=>T[loai(id)][id].lv))].sort((a,b)=>THU.indexOf(a)-THU.indexOf(b));return m.map((x,i)=>i?MD[x].toLowerCase():MD[x]).join(', ')};
  const cap=r=>({truoc:Array.isArray(r)?r[0]:r,sau:Array.isArray(r)?r[1]:''}),hb=B.lyThuyet.map((p,i)=>hinhRieng(B,'h'+i)!=null?cap(hinhRieng(B,'h'+i)):hinhBe(B,{de:p.hoi.q,giai:[p.hoi.g],dap:p.hoi.o[p.hoi.d]})),hv=B.dang.map((d,i)=>{const r=hinhRieng(B,'d'+i);return d.vd.hinh!=null?{truoc:hinhTinh(d.vd.hinh,B.pm||B.mon),sau:laVe(B)?hinhVe(B,d.vd).tinh||'':''}:r!=null?cap(r):laVe(B)?hinhVe(B,d.vd):hinhBe(B,{de:d.vd.de,giai:d.vd.giai})});
  const D={mon:B.mon,lop:B.lop,bai:B.bai,kho:trang?['kho.js'+(XEM?'':V(`hoc/${K}/kho.js`))]:[`mon/${B.mon}.js`,`lop/${B.lop}.js`].map(f=>goc+f+(XEM?'':V(f))),hoi:B.lyThuyet.map((p,i)=>({d:p.hoi.d,g:gocMu(p.hoi.g)+hb[i].sau})),dang:B.dang.map(d=>d.ids),tenDang:B.dang.map(d=>d.t),tu:B.tuLuyen,giai:B.giai,pi:B.pi,rieng:B.mon!=='toan'?undefined:B.dang.some(d=>d.ids.some(id=>{const t=T[loai(id)][id];return t.hoc||t.themGiai}))||B.lop===6||undefined};
  const CD=B.lop<=5?'Chủ đề':'Chương',thu=`Bài ${B.bai}. ${ten}`,PHAN=[['ly','Lý thuyết'],...(B.sim?[['mp','Mô phỏng']]:[]),['dg','Dạng bài'],['tu','Tự luyện']];
  const o=(k,i,t)=>`<li><a href="#${k}${i}" aria-label="${boThe(t)}"><b>${i+1}</b><span>${t}</span></a></li>`,tiep=k=>{const n=PHAN[PHAN.findIndex(p=>p[0]===k)+1];return`<div class="tiep"><a class="nut" href="#${n[0]}">Tiếp: ${n[1]}</a></div>`};
  return`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>${thu} – ${MONT} ${B.lop}</title>
<meta name="description" content="${MONT} ${B.lop}, bài ${B.bai}: ${B.moTa}">
${XEM?`<meta name="claude:search" content="Bài học mẫu ${MONT} ${B.lop}, bài ${B.bai}: ${B.moTa} Trang học và ôn tập cho học sinh.">`:''}<meta name="viewport" content="width=device-width,initial-scale=1">
${XEM?'':`<link rel="canonical" href="${BASE}hoc/${K}/bai-${B.bai}.html">`}
${PHONG}
<style>
${MAU}
${rd('hoc/hoc.css')}${laBe(B)?rd('hoc/be/be.css'):''}${KH}
</style>
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
</head>
<body${B.lop<=2?' class="nho-tuoi"':''}>
<header class="tren"><div class="dau bai"><a class="ten" href="${XEM?MUC_LUC:goc+(trang||'')}">${xuong}</a><button type="button" class="mucnut" aria-expanded="false"><span>${thu}</span></button>
<nav class="buoc" aria-label="Các phần của bài">${PHAN.map(([k,t])=>`<a href="#${k}">${t}</a>`).join('')}</nav></div></header>
<div class="khung">
<div class="ben"><nav class="muc" aria-label="Các bài trong ${CD.toLowerCase()}"><h2>${MONT} ${B.lop} · ${CD} ${CH.so}</h2><ol>${L.filter(l=>l.ch===ch).map(l=>`<li>${co_.has(l.n)?`<a href="${tep(l.n)}"${l.n===B.bai?' aria-current="page"':''}>Bài ${l.n}. ${l.title}</a>`:`<div class="chua">Bài ${l.n}. ${l.title}</div>`}</li>`).join('')}</ol><a class="het" href="${MUC_LUC}">Tất cả các ${B.lop<=5?'chủ đề':'chương'}</a></nav>
<nav class="trong" aria-label="Trong phần đang xem"><h2></h2><ol data-cho="ly">${[...B.lyThuyet.map(p=>p.t),'Nhớ nhanh trước khi kiểm tra'].map((t,i)=>o('ly',i,t)).join('')}</ol><ol data-cho="dg">${B.dang.map((d,i)=>o('dg',i,d.t)).join('')}</ol><ol data-cho="tu"></ol><p id="tuDem"></p></nav></div>
<main>
<section class="phan" id="ly"><div class="mo"><p class="cap">${MONT} ${B.lop} · ${CD} ${CH.so} · Bài ${B.bai}</p><h1>${ten}</h1><ul>${B.mucTieu.map(m=>`<li>${m}</li>`).join('')}</ul></div><h2>Lý thuyết trọng tâm</h2>${laBe(B)?'<p class="dan co-g">Bấm hình cái loa để nghe đọc.</p><p class="dan khong-g">Máy này chưa có giọng đọc tiếng Việt nên chưa nghe đọc được. Trên điện thoại, mở trang bằng Chrome hoặc Safari; trên máy tính, mở bằng Microsoft Edge.</p>':''}<p class="dan">Đọc từng ý rồi trả lời một câu hỏi nhanh để chắc là đã hiểu.</p>
${B.lyThuyet.map((p,i)=>`<div class="lt" id="ly${i}"><h3>${i+1}. ${p.t}</h3>${p.h}${p.hinh?hinhTinh(p.hinh,B.pm||B.mon):hinhRieng(B,i)||''}${p.saiHay?`<div class="sai"><b>Hay sai:</b> ${p.saiHay}</div>`:''}<div class="hoi"><p><b>Hỏi nhanh.</b> ${p.hoi.q}</p>${hb[i].truoc}<div class="da">${p.hoi.o.map(o=>`<button type="button">${o}</button>`).join('')}</div><p class="kq" role="status"></p></div></div>`).join('\n')}
<div class="lt" id="ly${B.lyThuyet.length}"><h3>${B.lyThuyet.length+1}. Nhớ nhanh trước khi kiểm tra</h3><table class="nho">${B.nhoNhanh.map(([p,q])=>`<tr><th scope="row">${p}</th><td>${q}</td></tr>`).join('')}</table></div>${tiep('ly')}</section>
${B.sim?`<section class="phan" id="mp"><h2>Mô phỏng</h2>${SIM[B.sim]}${tiep('mp')}</section>`:''}
<section class="phan" id="dg" aria-label="Các dạng bài và cách giải">
${B.dang.map((d,i)=>`<div class="dg" id="dg${i}"><h2>Dạng ${i+1}. ${d.t}</h2><p class="mucdo">${muc(d)}</p><div class="ruot">${TH&&d.thi?`<p class="gap">Gặp ở <b>${d.thi}/${TH.n}</b> đề vào lớp 10 đã đếm</p>`:''}
<div><h3>${B.mon==='toan'&&B.lop<=2?'Em sẽ gặp':'Nhận ra dạng này'}</h3><p>${d.nhan}</p></div><div><h3>Cách giải</h3><ol>${d.cach.map(c=>`<li>${c}</li>`).join('')}</ol></div>
<div class="vd"><h3>Ví dụ mẫu</h3><p>${d.vd.de}</p>${hv[i].truoc}<div class="hang" hidden><button type="button" class="nut phu mo-buoc">Xem bước giải đầu tiên</button></div><ol class="bg">${d.vd.giai.map((g,j,L)=>`<li>${g}${j===L.length-1?hv[i].sau:''}</li>`).join('')}</ol></div>
<div class="sai" style="margin:0"><b>Hay sai:</b> ${d.sai}</div><div><h3>Luyện dạng này</h3><p>Trả lời đúng hai câu liền là đạt.</p><div class="hang"><button type="button" class="nut bat">Lấy câu để luyện</button></div><div class="luyen"></div></div></div>
<div class="tiep">${i?`<a class="nut phu" href="#dg${i-1}">Dạng ${i}</a>`:''}${i<B.dang.length-1?`<a class="nut phu" href="#dg${i+1}">Tiếp: Dạng ${i+2}</a>`:'<a class="nut phu" href="#tu">Tiếp: Tự luyện cả bài</a>'}</div></div>`).join('\n')}</section>
<section class="phan" id="tu"><h2>Tự luyện và chấm điểm</h2><p class="dan">${B.tuLuyen.so} câu trải đều các dạng của bài. Nộp bài là có điểm và lời giải từng câu; mỗi lần đặt lại là một bộ câu mới.</p><button type="button" class="nut" id="tuBat">Bắt đầu làm bài</button><div id="tuBox"></div>
<nav class="ke" aria-label="Bài trước, bài sau">${bx.map((l,i)=>l?`<a href="${tep(l.n)}"><span>${i?'Bài tiếp theo':'Bài trước'}</span>Bài ${l.n}. ${l.title}</a>`:'').join('')||''}<a href="${MUC_LUC}"><span>Tất cả các bài</span>Mục lục ${MONT} ${B.lop}</a></nav></section>
</main></div>
${laBe(B)||laVe(B)?`<script src="../${laBe(B)?'be':'ve'}.js${XEM?'':V(`hoc/${laBe(B)?'be':'ve'}.js`)}"></script>
`:''}<script>const HOC=${JSON.stringify(D).replace(/</g,'\\u003c')};
${DUNG}
${rd('hoc/buoc-giai.js')}function themCau(){${D.rieng?cauRieng(B.mon,B.lop):''}}
${rd('hoc/hoc.js')}${B.sim?simJS(B.sim):''}</script>
${DEM}</body></html>
`;}
/* đếm lượt mở trang như các trang khác; bản xem thử không đếm */
const DEM=XEM?'':`<script>window.goatcounter={path:function(p){return p.split('?')[0]}};{const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://xuongdetoan1.goatcounter.com/count';document.head.appendChild(s)}</script>\n`;
/* trang mục lục: bài nào có trang thì có link và tiến độ, bài chưa soạn ghi rõ, vẫn luyện được ở Tự luyện */
const MUC_LUC=XEM?'index.html':'./';
/* mục lục có đủ hai kì thì chia hai nhóm theo hk1Lop (hoc-kho.js), chương gập lại cho gọn */
function mucLuc(mon,lop){
  const cd=lop<=5?'chủ đề':'chương',K=`${mon}-${lop}`,{dsBai,tenCh,hk1Lop,nhomLop,ten:MONT,xuong,trang}=kho(mon),co=new Set(CO[K]),L=dsBai(lop),so=c=>tenCh(lop,c).so,chs=[...new Set(L.map(l=>l.ch))],goc=XEM?'':'../../',coCh=chs.filter(c=>L.some(l=>l.ch===c&&co.has(l.n))),doan=coCh.length>1?`các ${cd} ${so(coCh[0])} đến ${so(coCh[coCh.length-1])}`:`${cd} ${so(coCh[0])}`,het=co.size===L.length,h1=hk1Lop(lop),nh=nhomLop(lop),hai=!!nh||h1&&coCh[0]<=h1&&coCh[coCh.length-1]>h1,TL=trang?`<a href="${XEM?'#mo':goc+trang+'?lop='+lop}">trang tạo đề ${MONT}</a>`:`<a href="${XEM?'#mo':goc+'?tuluyen=1'}">Tự luyện</a>`;
  const the=l=>co.has(l.n)?`<li><a class="bai" href="bai-${l.n}.html" data-bai="${l.n}"><b>Bài ${l.n}. ${l.title}</b><span class="tt" data-tt>Chưa học</span></a></li>`:`<li class="chua">Bài ${l.n}. ${l.title}</li>`;
  const cu=c=>{const ls=L.filter(l=>l.ch===c),n=ls.filter(l=>co.has(l.n)).length;return`<details${n&&!hai?' open':''}><summary>${lop<=5?'Chủ đề':'Chương'} ${so(c)}. ${tenCh(lop,c).ten}<span>${n?`${n} bài`:'chưa có trang học'}</span></summary><ol>${ls.map(the).join('')}</ol></details>`};
  return`<!doctype html>
<html lang="vi" class="hub">
<head>
<meta charset="utf-8">
<title>Học ${MONT} ${lop} theo từng bài – ${xuong}</title>
<meta name="description" content="Học ${MONT} ${lop} theo từng bài sách Kết nối tri thức: lý thuyết trọng tâm, các dạng bài và cách giải, câu tự luyện chấm ngay có lời giải.">
${XEM?`<meta name="claude:search" content="Trang học ${MONT} ${lop} theo từng bài: mục lục có tiến độ, mỗi bài có lý thuyết trọng tâm, các dạng bài và cách giải, câu tự luyện chấm ngay. Trang ôn tập cho học sinh.">`:''}<meta name="viewport" content="width=device-width,initial-scale=1">
${XEM?'':`<link rel="canonical" href="${BASE}hoc/${K}/">`}
${PHONG}
<style>
${MAU}
${rd('hoc/hoc.css')}</style>
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
</head>
<body>
<header class="tren"><div class="dau"><a class="ten" href="${XEM?'#mo':goc+(trang||'')}">${xuong}</a><a class="ve" href="${XEM?'#mo':goc+(trang?trang+'?lop='+lop:'?tuluyen=1')}">${trang?'Tạo đề':'Tự luyện'}</a></div></header>
<main class="ml" id="mo"><h1>Học ${MONT} ${lop} theo từng bài</h1><p class="dan">Mỗi bài có lý thuyết trọng tâm, các dạng bài kèm cách giải và phần tự luyện chấm ngay. ${het?`Đủ ${co.size} bài của cả năm, chọn ${cd} để xem các bài. Muốn làm cả đề kiểm tra thì sang ${TL}.`:`Đang có ${co.size} bài của ${doan}; các bài khác em vẫn luyện câu hỏi được ở ${TL}.`}</p>
${hai?(nh?nh.map(([t,c],i)=>[t,chs.filter(k=>k<=c&&(!i||k>nh[i-1][1]))]):[['Học kì I',chs.filter(c=>c<=h1)],['Học kì II',chs.filter(c=>c>h1)]]).map(([t,cs])=>`<h2>${t}</h2>\n${cs.map(cu).join('\n')}`).join('\n'):[...chs].sort((p,q)=>coCh.includes(q)-coCh.includes(p)||p-q).map(cu).join('\n')}
${{'toan-12':1,'ly-12':1,'hoa-12':1,'sinh-12':1}[K]&&!XEM?`<p class="dan">Ôn thi tốt nghiệp THPT: <a href="${goc}on-thi-tot-nghiep${{ly:'-vat-li',hoa:'-hoa-hoc',sinh:'-sinh-hoc'}[mon]||''}.html">làm đề thử, xem chủ đề nào cần học lại</a>. Thi riêng: <a href="${goc}danh-gia-nang-luc.html">đề đánh giá năng lực, đánh giá tư duy</a>.</p>\n`:K==='toan-9'&&!XEM?`<p class="dan">Ôn thi vào lớp 10: <a href="${goc}on-thi-vao-10.html">làm đề thử theo kiểu đề của tỉnh em, xem chủ đề nào cần học lại</a>.</p>\n`:''}<p class="nho-chu">Kết quả học chỉ lưu trên máy này.</p></main>
<script>{let M={};try{M=JSON.parse(localStorage.getItem('xdt-hoc')||'{}')||{}}catch(e){}
const N=${JSON.stringify(Object.fromEntries(Object.entries(BAI).filter(([k])=>k.startsWith(K+'-')).map(([k,B])=>[B.bai,[B.lyThuyet.length,B.dang.length]])))};
document.querySelectorAll('[data-bai]').forEach(a=>{const n=a.dataset.bai,T=M['${K}-'+n];if(!T)return;const dem=o=>Object.keys(o||{}).length,[l,d]=N[n],e=a.querySelector('[data-tt]'),x=[];
  const ly=dem(T.ly),dg=dem(T.dang);if(ly)x.push(ly>=l?'xong lý thuyết':'lý thuyết '+ly+'/'+l);if(dg)x.push('đạt '+dg+'/'+d+' dạng');if(T.best!=null)x.push('điểm cao nhất '+String(T.best).replace('.',','));
  if(x.length){a.closest('details').open=true;const s=x.join(' · ');e.textContent=s[0].toUpperCase()+s.slice(1);if(dg>=d&&T.best>=8)a.classList.add('xong')}});}</script>
${DEM}</body></html>
`;}
/* mục lục rút gọn của các môn khác Toán cho trang Tự luyện (src/tuluyen.js): hoc/muc-luc.json. Toán đã có tên bài trong ngân hàng của trang */
function mucLucGon(){
  const R={};for(const K in CO){const [mon,l]=K.split('-'),lop=+l;if(mon==='toan')continue;
    const {dsBai,tenCh,hk1Lop,nhomLop}=kho(mon),co=new Set(CO[K]),L=dsBai(lop).filter(b=>co.has(b.n));
    R[K]={hk1:hk1Lop(lop),nhom:nhomLop(lop),ch:Array.from({length:Math.max(...L.map(b=>b.ch))},(_,i)=>{const c=tenCh(lop,i+1);return[c.so,c.ten]}),bai:L.map(b=>[b.n,b.ch,b.title])}}
  return JSON.stringify(R)}
/* giữ dấu trừ với phân số, số có dấu cách hàng nghìn và "x = 2" trên cùng một dòng (chỉ phần chữ, không đụng mã) */
const lien=h=>gocMu(h).replace(/−(<span class="fr"><span>(?:(?!<span).)*?<\/span><span>(?:(?!<span).)*?<\/span><\/span>)/g,'<span class="lien">−$1</span>').replace(/(\d) (?=\d{3}(?!\d))/g,'$1&nbsp;').replace(/(<\/i>|<\/sub>|<\/sup>|′) ([=≠>]) (?=−?\d)/g,'$1&nbsp;$2&nbsp;');
/* Toán lớp 1 – 5: số và đơn vị không rời nhau khi xuống dòng */
const lienDv=s=>s.replace(/(\d) (?=(?:km|dam|dm|cm|mm|m|ha|kg|g|ml|l|tấn|tạ|yến|giờ|phút|giây)(?![\p{L}\d]))/gu,'$1&nbsp;');
const lienTrang=(h,dv)=>{const i=h.indexOf('<main>'),j=h.indexOf('</main>');return h.slice(0,i)+h.slice(i,j).split(/(<svg[\s\S]*?<\/svg>)/).map((s,k)=>k%2?s:dv?lienDv(lien(s)):lien(s)).join('')+h.slice(j)};
const LOC=(process.argv.find(a=>a.startsWith('--loc='))||'').slice(6);   /* --loc=toan-5: chỉ dựng các bài có tên bắt đầu như vậy, để thử nhanh */
const BAI={},CO={};
for(const [,B] of dsHoc()){const K=`${B.mon}-${B.lop}`;BAI[`${K}-${B.bai}`]=B;(CO[K]=CO[K]||[]).push(B.bai)}
const ghi=(K,ten,h)=>{const ra=XEM?path.join(XEM,ten):path.join(GOC,'hoc',K,ten);fs.mkdirSync(path.dirname(ra),{recursive:true});fs.writeFileSync(ra,h);console.log('bài học',path.relative(GOC,ra),Math.round(h.length/1024)+' KB')};
if(CO['toan-1']){if(XEM)fs.writeFileSync(path.join(XEM,'be.js'),beJS());else ghi('.','be.js',beJS())}
if(!XEM)ghi('.','muc-luc.json',mucLucGon());
if(CO['toan-3']){if(XEM)fs.writeFileSync(path.join(XEM,'ve.js'),veJS());else ghi('.','ve.js',veJS())}
/* môn khác Toán: ngân hàng rút gọn của lớp nằm cạnh các bài (hoc/<môn>-<lớp>/kho.js), ghi trước để lấy số phiên bản */
for(const K in CO){const [m,l]=K.split('-');if(m!=='toan'&&K.startsWith(LOC))ghi(K,'kho.js',lopKho(m,+l))}
for(const B of Object.values(BAI).filter(B=>`${B.mon}-${B.lop}-bai-${B.bai}`.startsWith(LOC))){ghi(`${B.mon}-${B.lop}`,`bai-${B.bai}.html`,lienTrang(canTrang(mauBe(B,dung(B))),B.mon==='toan'&&B.lop<=5));
  if(XEM&&B.mon==='toan')for(const k of [`mon/${B.mon}.js`,`lop/${B.lop}.js`]){fs.mkdirSync(path.join(XEM,path.dirname(k)),{recursive:true});fs.copyFileSync(path.join(GOC,k),path.join(XEM,k))}}
for(const K in CO){const [m,l]=K.split('-');if(LOC&&!LOC.startsWith(K))continue;ghi(K,'index.html',mucLuc(m,+l))}
