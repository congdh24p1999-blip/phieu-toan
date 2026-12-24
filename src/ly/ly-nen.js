/* ================================================================
   Xưởng đề Vật lí: phần nền, ghép sau core1.js, core2.js (đã bỏ các dạng Toán, xem tools/ghep-ly.js).
   Trang vat-li.html dùng chung bộ máy sinh đề, phiếu, ma trận, Word, làm bài online với trang Toán;
   mã đề của trang Toán không phụ thuộc vào các file trong thư mục này.
   Cách đăng kí dạng câu (b: bài học, số hoặc mảng [bài chính, bài khác cũng dùng được]):
     LT(b, hậu tố, mức, chủ đề, [[câu đúng, câu sai, giải thích], …])   kho phát biểu → “phát biểu đúng”, “phát biểu sai”, câu Đúng – Sai
     HD(b, {hậu tố:[mức, câu hỏi, đáp án, [nhiễu…], giải thích]})       câu hỏi lí thuyết, nhiều lựa chọn
     NX(b, {hậu tố:[mức, r=>({q, a, w, s})]})                           nhiều lựa chọn, phương án là chữ hoặc biểu thức
     BT(b, {hậu tố:[mức, r=>({d, h, a, u, w, s, tr, k})]})              bài toán có đáp số → nhiều lựa chọn và trả lời ngắn
        d dữ kiện, h đại lượng cần tìm, a đáp số, u đơn vị, w nhiễu, s lời giải, tr số chữ số thập phân cần làm tròn, k tự kiểm
     DB(b, {hậu tố:[mức, r=>({d, i:[[đúng, sai, giải thích] × 4], k})]}) câu Đúng – Sai có số liệu
     DEM(b, hậu tố, mức, chủ đề, [[câu đúng, câu sai, giải thích], …])  trả lời ngắn: đếm số phát biểu đúng trong 5 phát biểu
     TA(b, {hậu tố:[mức, r=>({d, p:[[câu hỏi, [[bước, điểm], …]], …], k})]}) tự luận 1 điểm
   ================================================================ */
/* ---- Phần của môn Toán mà bộ máy chung nhắc tới nhưng trang Vật lí không dùng ---- */
const TH_KI={},TH_KIT={},TH_CHU={},TH_CHB={},TH_DE={},thKhung=()=>({}),thCh=()=>1,thHK=()=>1;
const LES_CH_END={},chMaTran=q=>q.ch;

/* ---- Tên bài, nhóm bài (SGK Vật lí 10, 11, 12, Kết nối tri thức với cuộc sống; SGK Khoa học tự nhiên 8, 9, phần Vật lí) ---- */
const LESSON_TITLES={6:{1:'Giới thiệu về Khoa học tự nhiên',2:'An toàn trong phòng thực hành',3:'Sử dụng kính lúp',4:'Sử dụng kính hiển vi quang học',5:'Đo chiều dài',6:'Đo khối lượng',7:'Đo thời gian',8:'Đo nhiệt độ',
  40:'Lực là gì?',41:'Biểu diễn lực',42:'Biến dạng của lò xo',43:'Trọng lượng, lực hấp dẫn',44:'Lực ma sát',45:'Lực cản của nước',46:'Năng lượng và sự truyền năng lượng',47:'Một số dạng năng lượng',48:'Sự chuyển hoá năng lượng',49:'Năng lượng hao phí',50:'Năng lượng tái tạo',51:'Tiết kiệm năng lượng',
  52:'Chuyển động nhìn thấy của Mặt Trời. Thiên thể',53:'Mặt Trăng',54:'Hệ Mặt Trời',55:'Ngân Hà'},
7:{1:'Phương pháp và kĩ năng học tập môn Khoa học tự nhiên',8:'Tốc độ chuyển động',9:'Đo tốc độ',10:'Đồ thị quãng đường – thời gian',11:'Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông',
  12:'Sóng âm',13:'Độ to và độ cao của âm',14:'Phản xạ âm, chống ô nhiễm tiếng ồn',15:'Năng lượng ánh sáng. Tia sáng, vùng tối',16:'Sự phản xạ ánh sáng',17:'Ảnh của vật qua gương phẳng',18:'Nam châm',19:'Từ trường',20:'Chế tạo nam châm điện đơn giản'},
8:{1:'Sử dụng một số hoá chất, thiết bị cơ bản trong phòng thí nghiệm',13:'Khối lượng riêng',14:'Thực hành xác định khối lượng riêng',15:'Áp suất trên một bề mặt',16:'Áp suất chất lỏng. Áp suất khí quyển',17:'Lực đẩy Archimedes',
  18:'Tác dụng làm quay của lực. Moment lực',19:'Đòn bẩy và ứng dụng',20:'Hiện tượng nhiễm điện do cọ xát',21:'Dòng điện, nguồn điện',22:'Mạch điện đơn giản',23:'Tác dụng của dòng điện',24:'Cường độ dòng điện và hiệu điện thế',
  25:'Thực hành đo cường độ dòng điện và hiệu điện thế',26:'Năng lượng nhiệt và nội năng',27:'Thực hành đo năng lượng nhiệt bằng joulemeter',28:'Sự truyền nhiệt',29:'Sự nở vì nhiệt'},
 9:{1:'Nhận biết một số dụng cụ, hoá chất. Thuyết trình một vấn đề khoa học',2:'Động năng. Thế năng',3:'Cơ năng',4:'Công và công suất',5:'Khúc xạ ánh sáng',6:'Phản xạ toàn phần',7:'Lăng kính',8:'Thấu kính',
  9:'Thực hành đo tiêu cự của thấu kính hội tụ',10:'Kính lúp. Bài tập thấu kính',11:'Điện trở. Định luật Ohm',12:'Đoạn mạch nối tiếp, song song',13:'Năng lượng của dòng điện và công suất điện',14:'Cảm ứng điện từ. Nguyên tắc tạo ra dòng điện xoay chiều',
  15:'Tác dụng của dòng điện xoay chiều',16:'Vòng năng lượng trên Trái Đất. Năng lượng hoá thạch',17:'Một số dạng năng lượng tái tạo'},
 10:{1:'Làm quen với Vật lí',2:'Các quy tắc an toàn trong phòng thực hành Vật lí',3:'Thực hành tính sai số trong phép đo. Ghi kết quả đo',
  4:'Độ dịch chuyển và quãng đường đi được',5:'Tốc độ và vận tốc',6:'Thực hành: Đo tốc độ của vật chuyển động',7:'Đồ thị độ dịch chuyển – thời gian',8:'Chuyển động biến đổi. Gia tốc',9:'Chuyển động thẳng biến đổi đều',10:'Sự rơi tự do',11:'Thực hành: Đo gia tốc rơi tự do',12:'Chuyển động ném',
  13:'Tổng hợp và phân tích lực. Cân bằng lực',14:'Định luật 1 Newton',15:'Định luật 2 Newton',16:'Định luật 3 Newton',17:'Trọng lực và lực căng',18:'Lực ma sát',19:'Lực cản và lực nâng',20:'Một số ví dụ về cách giải các bài toán thuộc phần động lực học',21:'Moment lực. Cân bằng của vật rắn',22:'Thực hành: Tổng hợp lực',
  23:'Năng lượng. Công cơ học',24:'Công suất',25:'Động năng, thế năng',26:'Cơ năng và định luật bảo toàn cơ năng',27:'Hiệu suất',
  28:'Động lượng',29:'Định luật bảo toàn động lượng',30:'Thực hành: Xác định động lượng của vật trước và sau va chạm',
  31:'Động học của chuyển động tròn đều',32:'Lực hướng tâm và gia tốc hướng tâm',33:'Biến dạng của vật rắn',34:'Khối lượng riêng. Áp suất chất lỏng'},
 11:{1:'Dao động điều hoà',2:'Mô tả dao động điều hoà',3:'Vận tốc, gia tốc trong dao động điều hoà',4:'Bài tập về dao động điều hoà',
  5:'Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà',6:'Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng',7:'Bài tập về sự chuyển hoá năng lượng trong dao động điều hoà',
  8:'Mô tả sóng',9:'Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ',10:'Thực hành: Đo tần số của sóng âm',11:'Sóng điện từ',12:'Giao thoa sóng',13:'Sóng dừng',14:'Bài tập về sóng',15:'Thực hành: Đo tốc độ truyền âm',
  16:'Lực tương tác giữa hai điện tích',17:'Khái niệm điện trường',18:'Điện trường đều',19:'Thế năng điện',20:'Điện thế',21:'Tụ điện',
  22:'Cường độ dòng điện',23:'Điện trở. Định luật Ohm',24:'Nguồn điện',25:'Năng lượng và công suất điện',26:'Thực hành: Đo suất điện động và điện trở trong của pin điện hoá'},
 12:{1:'Cấu trúc của chất. Sự chuyển thể',2:'Nội năng. Định luật I của nhiệt động lực học',3:'Nhiệt độ. Thang nhiệt độ – nhiệt kế',4:'Nhiệt dung riêng',5:'Nhiệt nóng chảy riêng',6:'Nhiệt hoá hơi riêng',7:'Bài tập về vật lí nhiệt',
  8:'Mô hình động học phân tử chất khí',9:'Định luật Boyle',10:'Định luật Charles',11:'Phương trình trạng thái của khí lí tưởng',12:'Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ',13:'Bài tập về khí lí tưởng',
  14:'Từ trường',15:'Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ',16:'Từ thông. Hiện tượng cảm ứng điện từ',17:'Máy phát điện xoay chiều',18:'Ứng dụng hiện tượng cảm ứng điện từ',19:'Điện từ trường. Mô hình sóng điện từ',20:'Bài tập về từ trường',
  21:'Cấu trúc hạt nhân',22:'Phản ứng hạt nhân và năng lượng liên kết',23:'Hiện tượng phóng xạ',24:'Công nghiệp hạt nhân',25:'Bài tập về vật lí hạt nhân'}};
/* Mỗi chương chia hai nhóm bài để đề phủ đều nội dung */
const CHL={1:'Chương I. Dao động (Bài 1 – 4)',2:'Chương I. Dao động (Bài 5 – 7)',3:'Chương II. Sóng (Bài 8 – 11)',4:'Chương II. Sóng (Bài 12 – 15)',
  5:'Chương III. Điện trường (Bài 16 – 18)',6:'Chương III. Điện trường (Bài 19 – 21)',7:'Chương IV. Dòng điện. Mạch điện (Bài 22 – 24)',8:'Chương IV. Dòng điện. Mạch điện (Bài 25 – 26)'};
const CHL12={1:'Chương I. Vật lí nhiệt (Bài 1 – 3)',2:'Chương I. Vật lí nhiệt (Bài 4 – 7)',3:'Chương II. Khí lí tưởng (Bài 8 – 10)',4:'Chương II. Khí lí tưởng (Bài 11 – 13)',
  5:'Chương III. Từ trường (Bài 14 – 16)',6:'Chương III. Từ trường (Bài 17 – 20)',7:'Chương IV. Vật lí hạt nhân (Bài 21 – 22)',8:'Chương IV. Vật lí hạt nhân (Bài 23 – 25)'};
const CHL10={1:'Chương I. Mở đầu (Bài 1 – 3)',2:'Chương II. Động học (Bài 4 – 7)',3:'Chương II. Động học (Bài 8 – 9)',4:'Chương II. Động học (Bài 10 – 12)',
  5:'Chương III. Động lực học (Bài 13 – 16)',6:'Chương III. Động lực học (Bài 17 – 20)',7:'Chương III. Động lực học (Bài 21 – 22)',8:'Chương IV. Năng lượng, công, công suất (Bài 23 – 24)',9:'Chương IV. Năng lượng, công, công suất (Bài 25 – 27)',
  10:'Chương V. Động lượng (Bài 28 – 30)',11:'Chương VI. Chuyển động tròn đều (Bài 31 – 32)',12:'Chương VII. Biến dạng của vật rắn. Áp suất chất lỏng (Bài 33 – 34)'};
const CHL9={1:'Mở đầu (Bài 1)',2:'Chương I. Năng lượng cơ học (Bài 2 – 4)',3:'Chương II. Ánh sáng (Bài 5 – 6)',4:'Chương II. Ánh sáng (Bài 7 – 10)',5:'Chương III. Điện (Bài 11 – 12)',6:'Chương III. Điện (Bài 13)',
  7:'Chương IV. Điện từ (Bài 14 – 15)',8:'Chương V. Năng lượng với cuộc sống (Bài 16 – 17)'};
const CHL8={1:'Mở đầu (Bài 1)',2:'Chương III. Khối lượng riêng và áp suất (Bài 13 – 14)',3:'Chương III. Khối lượng riêng và áp suất (Bài 15 – 16)',4:'Chương III. Khối lượng riêng và áp suất (Bài 17)',5:'Chương IV. Tác dụng làm quay của lực (Bài 18 – 19)',
  6:'Chương V. Điện (Bài 20 – 22)',7:'Chương V. Điện (Bài 23 – 25)',8:'Chương VI. Nhiệt (Bài 26 – 27)',9:'Chương VI. Nhiệt (Bài 28 – 29)'};
const CHL7={1:'Mở đầu (Bài 1)',2:'Chương III. Tốc độ (Bài 8 – 9)',3:'Chương III. Tốc độ (Bài 10 – 11)',4:'Chương IV. Âm thanh (Bài 12 – 13)',5:'Chương IV. Âm thanh (Bài 14)',
  6:'Chương V. Ánh sáng (Bài 15)',7:'Chương V. Ánh sáng (Bài 16 – 17)',8:'Chương VI. Từ (Bài 18 – 19)',9:'Chương VI. Từ (Bài 20)'};
const CHL6={1:'Chương I. Mở đầu về Khoa học tự nhiên (Bài 1 – 4)',2:'Chương I. Mở đầu về Khoa học tự nhiên (Bài 5 – 6)',3:'Chương I. Mở đầu về Khoa học tự nhiên (Bài 7 – 8)',4:'Chương VIII. Lực trong đời sống (Bài 40 – 42)',5:'Chương VIII. Lực trong đời sống (Bài 43 – 45)',
  6:'Chương IX. Năng lượng (Bài 46 – 48)',7:'Chương IX. Năng lượng (Bài 49 – 51)',8:'Chương X. Trái Đất và bầu trời (Bài 52 – 53)',9:'Chương X. Trái Đất và bầu trời (Bài 54 – 55)'};
/* Bài cuối của từng nhóm (lớp 10, 9, 8, 7, 6); lớp 8 không có Bài 2 – 12, lớp 7 không có Bài 2 – 7, lớp 6 không có Bài 9 – 39 (Hoá học, Sinh học) */
const NHOM10=[3,7,9,12,16,20,22,24,27,30,32,34],NHOM9=[1,4,6,10,12,13,15,17],NHOM8=[1,14,16,17,19,22,25,27,29],NHOM7=[1,9,11,13,14,15,17,19,20],NHOM6=[4,6,8,42,45,48,51,53,55];
/* LY_G: lớp của các dạng đang đăng kí; ly12a.js đổi sang 12, ly10a.js đổi sang 10, ly9a.js đổi sang 9, ly8a.js đổi sang 8, ly7a.js, ly6a.js đổi sang 7, 6 (ghép theo thứ tự lớp 11, 12, 10, 9, 8, 7, 6) */
let LY_G=11;
/* Bài cuối của học kì I; lớp 10: nhiều trường dạy Bài 21, 22 ở học kì II */
const HK1_CUOI={6:8,7:14,8:19,9:10,10:20,11:15,12:13};
const lNhom=b=>LY_G<=10?({6:NHOM6,7:NHOM7,8:NHOM8,9:NHOM9}[LY_G]||NHOM10).findIndex(x=>b<=x)+1:LY_G===12?(b<=3?1:b<=7?2:b<=10?3:b<=13?4:b<=16?5:b<=20?6:b<=22?7:8):b<=4?1:b<=7?2:b<=11?3:b<=15?4:b<=18?5:b<=21?6:b<=24?7:8;

/* ---- Viết số, đơn vị, biểu thức ---- */
const so=x=>{const t=+(+x).toPrecision(9);let s=String(Math.abs(t));if(/e/.test(s))s=Math.abs(t).toFixed(12).replace(/0+$/,'').replace(/\.$/,'');return(t<0?MINUS:'')+s.replace('.',',').replace(/^\d{4,}/,m=>m.replace(/\B(?=(\d{3})+$)/g,'&nbsp;'))};
const lam=(x,n)=>{const p=10**n;return Math.round((x+Number.EPSILON*Math.sign(x))*p)/p};
const mu10=(a,n)=>`${a===1?'':so(a)+'·'}10${sup(n<0?MINUS+(-n):n)}`;
const gan=(a,b,e=1e-6)=>Math.abs(a-b)<=e*Math.max(1e-12,Math.abs(a),Math.abs(b));
const hoa1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const DV=(x,u)=>so(x)+(u?(u==='°'||u==='%'||u[0]==='·'?'':' ')+u:'');
const sub=s=>`<sub>${s}</sub>`;
const PI='π',OM=I('ω'),LA=I('λ'),PH=I('φ');
/* k·π: 1 → π; 4 → 4π; 0,5 → π/2 */
const kpi=k=>{const n=Math.abs(k),g=k<0?MINUS:'';for(const d of[1,2,3,4,5,6,8,9,12])if(gan(n*d,Math.round(n*d))){const m=Math.round(n*d);if(!m)return'0';const t=(m===1?'':so(m))+PI;return g+(d===1?t:fr(t,d))}return g+so(n)+PI};
/* pha ban đầu: [n, d] = nπ/d */
const PHA=[[0,1],[1,6],[1,4],[1,3],[1,2],[2,3],[3,4],[5,6],[1,1],[-1,6],[-1,4],[-1,3],[-1,2],[-2,3],[-3,4],[-5,6]];
const phv=p=>p[0]/p[1];
const cong=p=>{const v=phv(p);return!v?'':v>0?' + '+kpi(v):' '+MINUS+' '+kpi(-v)};
/* phương trình dao động: pt(5,4,[1,3]) → x = 5cos(4πt + π/3) (ω = kπ); wso: ω là số thường */
const cosn=(A,k,p,o={})=>`${A===1?'':so(A)}${o.f||'cos'}${phv(p)?'(':' '}${o.wso?so(k):kpi(k)}${I('t')}${cong(p)}${phv(p)?')':''}`;
const ptr=(A,k,p,o={})=>`${I(o.x||'x')} = ${cosn(A,k,p,o)} (${o.u||'cm'})`;
const cosPi=v=>{const c=Math.cos(v*Math.PI);return Math.abs(c)<1e-12?0:c};
const sinPi=v=>{const c=Math.sin(v*Math.PI);return Math.abs(c)<1e-12?0:c};
const TRON=['hàng đơn vị','hàng phần mười','hàng phần trăm','hàng phần nghìn'];

/* ---- Đăng kí ---- */
function lreg(kind,b,suf,lv,gen,grp,ex){
  const les=[].concat(b);
  const ma=`l${LY_G}-${les[0]}-${suf}`;if(T[kind][ma])throw new Error(`Mã dạng trùng: ${kind} ${ma} (dạng khai báo sau sẽ đè mất dạng trước)`);
  reg(kind,ma,lNhom(les[0]),lv,gen,{g:LY_G,les,hk:les[0]>HK1_CUOI[LY_G]?2:1,gw:true,grp:grp||ma,...(kind==='tl'?{role:'a'}:{}),...(ex||{})});
}
/* nhiễu dạng số: lấy theo thứ tự, bỏ giá trị trùng hoặc quá sát đáp số, thiếu thì thêm bội của đáp số */
function lNhieu(r,a,w,am,tr){
  const out=[],g3=x=>tr!=null?lam(x,tr):+x.toPrecision(3),ok=x=>Number.isFinite(x)&&(am||x>0)&&!gan(x,a,.02)&&!out.some(y=>gan(x,y,.02));
  for(const x of r.shuffle(w||[]).map(g3))if(out.length<3&&ok(x))out.push(x);
  for(const x of r.shuffle([2*a,a/2,1.5*a,4*a,a/4,3*a,2.5*a]).map(g3))if(out.length<3&&ok(x))out.push(x);
  return out;
}
function BT(b,o){
  for(const [suf,[lv,f,only]] of Object.entries(o)){
    const L=[].concat(lv),id=`l${LY_G}-${[].concat(b)[0]}-${suf}`,f0=r=>{const q=f(r);if(q.tr!=null&&gan(lam(q.a,q.tr),q.a))q.tr=null;return q}; /* đáp số vừa khít thì không nhắc làm tròn */
    if(only!=='tln')lreg('nlc',b,suf,L[0],r=>{const q=f0(r),a=q.tr!=null?lam(q.a,q.tr):q.a,w=lNhieu(r,a,q.w,q.am,q.tr);
      const all=[a,...w].sort((x,y)=>x-y);
      return{kind:'nlc',stem:`${q.d} ${q.nq||hoa1(q.h)+(q.tr!=null?' xấp xỉ bằng':' là')}`,opts:all.map(x=>DV(x,q.u)),ans:all.indexOf(a),fixed:true,sol:q.s,chk:q.k}},id);
    if(only!=='nlc')lreg('tln',b,suf+'t',L[1]||L[0],r=>{const q=f0(r),a=q.tr!=null?lam(q.a,q.tr):+q.a.toPrecision(9);
      return{kind:'tln',stem:`${q.d} ${hoa1(q.h)} ${/bằng$/.test(q.h)?'là':'bằng'} bao nhiêu${q.u?' '+(q.u==='°'?'độ':q.u==='%'?'phần trăm':q.u):''}?${q.tr!=null?` (Làm tròn kết quả đến ${TRON[q.tr]}.)`:''}`,ans:a,unit:q.u||'',sol:q.s,chk:q.k}},id);
  }
}
function NX(b,o){for(const [suf,[lv,f]] of Object.entries(o))lreg('nlc',b,suf,lv,r=>{const q=f(r);return mkTxt(r,{stem:q.q,correct:q.a,wrongs:q.w,sol:q.s,chk:q.k})})}
function HD(b,o){for(const [suf,[lv,q,a,w,s]] of Object.entries(o))lreg('nlc',b,suf,lv,r=>mkTxt(r,{stem:q,correct:a,wrongs:r.shuffle(w),sol:s}))}
function LT(b,suf,lv,cd,P){
  const id=`l${LY_G}-${[].concat(b)[0]}-${suf}`;
  lreg('nlc',b,suf+'d',lv,r=>{const L=r.shuffle(P);return mkTxt(r,{stem:`Phát biểu nào sau đây về ${cd} là <b>đúng</b>?`,correct:L[0][0],wrongs:L.slice(1).map(p=>p[1]),sol:L[0][2]})},id);
  lreg('nlc',b,suf+'s',lv,r=>{const L=r.shuffle(P);return mkTxt(r,{stem:`Phát biểu nào sau đây về ${cd} là <b>sai</b>?`,correct:L[0][1],wrongs:L.slice(1).map(p=>p[0]),sol:L[0][2]})},id);
  lreg('ds',b,suf+'ds',lv,r=>mkDS(r,{stem:`Xét tính đúng, sai của các phát biểu sau về ${cd}:`,items:r.shuffle(P).slice(0,4).map(([t,f,why])=>({t,f,why}))}),id);
}
/* Trả lời ngắn cho bài nặng lí thuyết: đếm số phát biểu đúng trong 5 phát biểu (P như LT) */
function DEM(b,suf,lv,cd,P){lreg('tln',b,suf,lv,r=>{const L=r.shuffle(P).slice(0,5),n=r.int(1,4),D=r.shuffle([0,1,2,3,4]).slice(0,n);
  return{kind:'tln',stem:`Cho các phát biểu sau về ${cd}:${L.map((p,i)=>`<br>${i+1}. ${p[D.includes(i)?0:1]}`).join('')}<br>Có bao nhiêu phát biểu đúng?`,ans:n,unit:'',sol:`Các phát biểu đúng: ${D.slice().sort().map(i=>i+1).join(', ')}. ${L.map((p,i)=>D.includes(i)?'':`Phát biểu ${i+1} sai: ${p[2]}`).filter(Boolean).join(' ')}`}})}
function DB(b,o){for(const [suf,[lv,f]] of Object.entries(o))lreg('ds',b,suf,lv,r=>{const q=f(r);
  return mkDS(r,{stem:`${q.d} Xét tính đúng, sai của các phát biểu sau:`,items:q.i.map(([t,f2,why,whyF])=>({t,f:f2,why,whyF})),chk:q.k})})}
function TA(b,o){for(const [suf,[lv,f]] of Object.entries(o))lreg('tl',b,suf,lv,r=>{const q=f(r),n=q.p.length;
  return{kind:'tl',title:'Tự luận',parts:q.p.map(([h,st],i)=>({pts:+st.reduce((a,s)=>a+s[1],0).toFixed(3),html:(i===0?q.d+(n>1?'<br>':' '):'')+h})),sol:q.p.map(p=>stepsHTML(p[1])),chk:q.k}})}

/* ---- Hình vẽ ---- */
/* Đồ thị theo t hoặc x. o: {f|[f…], tm (hết trục ngang), ym, tx:[[giá trị, nhãn]], ty:[[giá trị, nhãn]], nx, ny, w, h, y0 (trục ngang ở đáy), bac (đồ thị bậc thang), diem:[[x,y]], ten:[…]} */
function doThi(o){
  const W=o.w||330,H=o.h||165,l=40,rr=30,t=18,bt=o.y0?26:14,pw=W-l-rr,ph=H-t-bt,ym=o.ym*1.08;
  const X=v=>l+pw*v/o.tm,Y=v=>o.y0?t+ph*(1-v/ym):t+ph/2-ph/2*v/ym,R=v=>v.toFixed(1),ay=Y(0);
  let s=`<svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Đồ thị ${strip(o.ny)} theo ${strip(o.nx)}">`;
  (o.ty||[]).forEach(([v,n])=>{if(v)s+=`<line x1="${l}" y1="${R(Y(v))}" x2="${R(l+pw)}" y2="${R(Y(v))}" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>`;s+=`<text x="${l-5}" y="${R(Y(v)+3.5)}" font-size="10" text-anchor="end">${n}</text>`});
  (o.tx||[]).forEach(([v,n])=>{const g=[].concat(o.f)[0],e=o.tm/500,len=!o.y0&&g(v+e)<g(v-e)-1e-9&&Math.abs(g(v))<ym/9; /* chỗ đồ thị đi xuống qua trục: nhãn đặt phía trên để không bị nét đè */s+=`<line x1="${R(X(v))}" y1="${t}" x2="${R(X(v))}" y2="${t+ph}" stroke="#999" stroke-width="0.6" stroke-dasharray="3 3"/>`+(n?`<text x="${R(X(v)+(o.y0?0:3))}" y="${R(len?ay-5:ay+12)}" font-size="10" text-anchor="${o.y0?'middle':'start'}">${n}</text>`:'')});
  s+=`<line x1="${l}" y1="${R(ay)}" x2="${W-6}" y2="${R(ay)}" stroke="#000" stroke-width="1"/><path d="M${W-12},${R(ay-3)} L${W-5},${R(ay)} L${W-12},${R(ay+3)}" fill="none" stroke="#000" stroke-width="1"/>`;
  s+=`<line x1="${l}" y1="${t+ph+2}" x2="${l}" y2="7" stroke="#000" stroke-width="1"/><path d="M${l-3},13 L${l},6 L${l+3},13" fill="none" stroke="#000" stroke-width="1"/>`;
  s+=`<text x="${l+7}" y="12" font-size="10.5">${o.ny}</text><text x="${W-3}" y="${R(ay-7)}" font-size="10.5" text-anchor="end">${o.nx}</text>`;
  [].concat(o.f).forEach((f,i)=>{let d='';for(let k=0;k<=160;k++){const v=(o.xm||o.tm)*k/160;if(o.bac&&k&&f(v)!==f((o.xm||o.tm)*(k-1)/160))d+='L'+X((o.xm||o.tm)*(k-1)/160).toFixed(1)+','+Y(f(v)).toFixed(1)+' ';d+=(k?'L':'M')+X(v).toFixed(1)+','+Y(f(v)).toFixed(1)+' '}s+=`<path d="${d}" fill="none" stroke="#000" stroke-width="1.7"${i?' stroke-dasharray="6 3"':''}/>`});
  (o.diem||[]).forEach(([x,y,n,dy])=>{s+=`<circle cx="${R(X(x))}" cy="${R(Y(y))}" r="3" fill="#000"/><text x="${R(X(x)+5)}" y="${R(Y(y)+(dy||-5))}" font-size="11" font-weight="bold">${n}</text>`});
  return `<div class="figure">${s}</svg></div>`;
}
/* Sóng dừng trên dây: n số bó (có thể lẻ nửa bó), dau2: 'cd' cố định, 'td' tự do */
function hinhSD(n,dau2){
  const W=320,H=80,l=20,pw=280,y=40,a=20,P=g=>{let d='';for(let k=0;k<=200;k++){const x=k/200;d+=(k?'L':'M')+(l+pw*x).toFixed(1)+','+(y-g*a*Math.sin(n*Math.PI*x)).toFixed(1)+' '}return d};
  return `<div class="figure"><svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Sóng dừng trên dây"><line x1="${l}" y1="${y}" x2="${l+pw}" y2="${y}" stroke="#999" stroke-width="0.7" stroke-dasharray="3 3"/><path d="${P(1)}" fill="none" stroke="#000" stroke-width="1.7"/><path d="${P(-1)}" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="5 3"/><line x1="${l}" y1="22" x2="${l}" y2="58" stroke="#000" stroke-width="4"/>${dau2==='td'?'':`<line x1="${l+pw}" y1="22" x2="${l+pw}" y2="58" stroke="#000" stroke-width="4"/>`}</svg></div>`;
}

/* ---- Điện: kí hiệu, chọn số liệu ---- */
const E_=I('E'),q_=I('q'),Q_=I('Q'),U_=I('U'),C_=I('C'),R_=I('R'),I_=I('I'),r_=I('r'),EE=I('ℰ'),P_=I('P'),HS=I('H'),EPS=I('ε'),RO=I('ρ'),AL=I('α');
const mu=n=>'10'+sup(n<0?MINUS+(-n):n);
/* tích Descartes của các danh sách; ng4: số viết gọn không quá 4 kí tự (vừa ô trả lời ngắn) */
const tich=(...L)=>L.reduce((a,l)=>a.flatMap(x=>l.map(y=>[...x,y])),[[]]);
const ng4=x=>{const s=String(+Math.abs(x).toPrecision(9));return s.length<=4&&!/e/.test(s)&&x!==0};
const tk=(...x)=>x.every(ng4);
const dau=q=>(q>0?'+':MINUS)+so(Math.abs(q));
const svgH=(W,H,ten,s)=>`<div class="figure"><svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${ten}">${s}</svg></div>`;
const muiT=(x,y,a,k=5)=>{const f=t=>`${(x-k*1.6*Math.cos(a+t)).toFixed(1)},${(y-k*1.6*Math.sin(a+t)).toFixed(1)}`;return `<path d="M${f(.42)} L${x.toFixed(1)},${y.toFixed(1)} L${f(-.42)}" fill="none" stroke="#000" stroke-width="1.3"/>`};
/* Điện tích, điểm trên một đường thẳng. P: [[vị trí 0–1, tên, dấu +1/−1 hoặc 0 (điểm)]], kc: [[từ, đến, chữ]]; ten: [[vị trí, tên điểm, hướng]] */
function hinhTruc(P,kc){
  const W=320,H=78,l=30,pw=260,y=36,X=v=>l+pw*v;
  let s=`<line x1="${l-18}" y1="${y}" x2="${l+pw+18}" y2="${y}" stroke="#999" stroke-width="0.8" stroke-dasharray="4 3"/>`;
  for(const [v,n,d] of P)s+=d?`<circle cx="${X(v)}" cy="${y}" r="9" fill="#fff" stroke="#000" stroke-width="1.4"/><path d="M${X(v)-5},${y} h10${d>0?` M${X(v)},${y-5} v10`:''}" stroke="#000" stroke-width="1.5"/><text x="${X(v)}" y="${y-15}" font-size="12" text-anchor="middle">${n}</text>`:`<circle cx="${X(v)}" cy="${y}" r="3" fill="#000"/><text x="${X(v)}" y="${y-15}" font-size="12" text-anchor="middle">${n}</text>`;
  for(const [a,b,n] of kc||[])s+=`<line x1="${X(a)+2}" y1="${y+20}" x2="${X(b)-2}" y2="${y+20}" stroke="#000" stroke-width="0.8"/>${muiT(X(a)+1,y+20,Math.PI,3.5)}${muiT(X(b)-1,y+20,0,3.5)}<text x="${(X(a)+X(b))/2}" y="${y+35}" font-size="11" text-anchor="middle">${n}</text>`;
  return svgH(W,H,'Các điện tích trên một đường thẳng',s);
}
/* Đường sức của một điện tích điểm; ten: tên điện tích, dấu không ghi khi an = true */
function hinhDSuc(d,an){
  const W=170,H=150,x=85,y=75;let s='';
  for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,c=Math.cos(a),n=Math.sin(a);s+=`<line x1="${(x+12*c).toFixed(1)}" y1="${(y+12*n).toFixed(1)}" x2="${(x+66*c).toFixed(1)}" y2="${(y+66*n).toFixed(1)}" stroke="#000" stroke-width="1"/>`+(d>0?muiT(x+42*c,y+42*n,a):muiT(x+36*c,y+36*n,a+Math.PI))}
  s+=`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#000" stroke-width="1.5"/>`+(an?`<text x="${x}" y="${y+4}" font-size="12" text-anchor="middle">Q</text>`:`<path d="M${x-6},${y} h12${d>0?` M${x},${y-6} v12`:''}" stroke="#000" stroke-width="1.6"/>`);
  return svgH(W,H,'Đường sức điện của điện tích điểm',s);
}
/* Hai bản phẳng nằm ngang. o: tren (+1: bản trên tích điện dương), diem [[x 0–1, y 0–1, tên]], quy (+1 lệch xuống, −1 lệch lên), kc chữ ghi khoảng cách, an: không ghi dấu */
function hinhBan(o){
  const W=300,H=132,l=50,w=190,a=22,b=108,xs=[.12,.31,.5,.69,.88];let s='';
  for(const [y,d] of [[a,o.tren],[b,-o.tren]]){s+=`<line x1="${l}" y1="${y}" x2="${l+w}" y2="${y}" stroke="#000" stroke-width="3"/>`;if(!o.an)for(const v of xs)s+=`<text x="${l+w*v}" y="${y===a?a-7:b+15}" font-size="12" text-anchor="middle">${d>0?'+':MINUS}</text>`}
  for(const v of [.06,.24,.42,.6,.78,.96])s+=`<line x1="${l+w*v}" y1="${a+4}" x2="${l+w*v}" y2="${b-4}" stroke="#777" stroke-width="0.8"/>`+muiT(l+w*v,o.tren>0?68:62,o.tren>0?Math.PI/2:-Math.PI/2,3.6);
  for(const [x,y,n] of o.diem||[])s+=`<circle cx="${l+w*x}" cy="${a+(b-a)*y}" r="3" fill="#000"/><text x="${l+w*x+6}" y="${a+(b-a)*y-5}" font-size="12" font-weight="bold">${n}</text>`;
  if(o.quy){let d=`M${l-32},65 L${l},65 `;for(let k=1;k<=20;k++)d+=`L${(l+w*k/20).toFixed(1)},${(65+o.quy*30*(k/20)**2).toFixed(1)} `;s+=`<path d="${d}" fill="none" stroke="#000" stroke-width="1.8"/>${muiT(l-8,65,0)}`}
  if(o.kc)s+=`<line x1="${l+w+16}" y1="${a+1}" x2="${l+w+16}" y2="${b-1}" stroke="#000" stroke-width="0.8"/>${muiT(l+w+16,a+1,-Math.PI/2,3.5)}${muiT(l+w+16,b-1,Math.PI/2,3.5)}<text x="${l+w+21}" y="69" font-size="11">${o.kc}</text>`;
  return svgH(W,H,'Hai bản phẳng tích điện trái dấu',s);
}
/* Mạch điện kín: nguồn ở cạnh trên, cạnh dưới là danh sách phần tử nối tiếp; phần tử là tên điện trở hoặc mảng tên (mắc song song), 'A' là ampe kế, '~' + tên là biến trở. o.V: vôn kế giữa hai cực nguồn, o.K: khoá K, o.ng: chữ ở nguồn */
function hinhMach(L,o={}){
  const W=300,top=o.V?52:26,bot=top+72,x0=30,x1=270,H=bot+(L.some(Array.isArray)?40:26),xm=150,ln=(a,b,c,d,w)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#000" stroke-width="${w||1.2}"/>`,tx=(x,y,t)=>`<text x="${x}" y="${y}" font-size="12" text-anchor="middle">${t}</text>`,cham=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#000"/>`;
  let s=ln(x0,top,xm-4,top)+ln(xm+4,top,o.K?205:x1,top)+ln(xm-4,top-13,xm-4,top+13,1.3)+ln(xm+4,top-7,xm+4,top+7,3.2)+tx(xm-13,top-6,'+')+tx(xm+14,top-6,MINUS)+tx(xm,top+27,o.ng||'ℰ, r');
  if(o.K)s+=cham(205,top)+cham(229,top)+ln(205,top,227,top-10)+ln(229,top,x1,top)+tx(217,top+15,'K');
  if(o.V)s+=ln(100,top,100,18)+ln(100,18,138,18)+ln(162,18,195,18)+ln(195,18,195,top)+cham(100,top)+cham(195,top)+`<circle cx="150" cy="18" r="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`+tx(150,22.5,'V');
  s+=ln(x0,top,x0,bot)+ln(x1,top,x1,bot);
  const n=L.length,d=(x1-x0)/n,bien=(x,y,t)=>{const v=t[0]==='~',m=v?t.slice(1):t;return `<rect x="${x-20}" y="${y-6}" width="40" height="12" fill="#fff" stroke="#000" stroke-width="1.3"/>${v?ln(x-15,y+13,x+14,y-12)+muiT(x+14,y-12,-.71,3.5):''}${tx(x,y-(v?15:10),m)}`};
  let cur=x0;
  L.forEach((p,i)=>{const c=x0+d*(i+.5);
    if(Array.isArray(p)){const h=p.length===3?26:18,ys=p.length===3?[-h,0,h]:[-h,h];s+=ln(cur,bot,c-34,bot);for(const [j,t] of p.entries()){const y=bot+ys[j];s+=ln(c-34,y,c+34,y)+`<rect x="${c-20}" y="${y-6}" width="40" height="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`+tx(c,y+(p.length===3?4:p.length===2&&j?18:-10),t)}s+=ln(c-34,bot+ys[0],c-34,bot+ys[ys.length-1])+ln(c+34,bot+ys[0],c+34,bot+ys[ys.length-1]);cur=c+34}
    else if(p==='A'){s+=ln(cur,bot,c-12,bot)+`<circle cx="${c}" cy="${bot}" r="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`+tx(c,bot+4.5,'A');cur=c+12}
    else{s+=ln(cur,bot,c,bot)+bien(c,bot,p);cur=c+20}});
  s+=ln(cur,bot,x1,bot);
  return svgH(W,H,'Sơ đồ mạch điện',s);
}

/* ---- Vật lí 12: đồ thị quá trình, từ trường ---- */
/* Đồ thị không đi qua gốc: xm, ym (giá trị lớn nhất), L: [{f, a, b} hoặc {p: [[x, y], …]}] (gach: nét đứt, mui: mũi tên chỉ chiều), diem: [[x, y, tên, dx, dy]], giong: kẻ đường gióng từ các điểm, tx, ty: nhãn trục */
function dtQT(o){
  const W=o.w||290,H=o.h||185,l=46,rr=34,t=22,bt=28,pw=W-l-rr,ph=H-t-bt,X=v=>l+pw*v/(o.xm*1.1),Y=v=>t+ph*(1-v/(o.ym*1.1)),R=v=>v.toFixed(1);
  let s='';const nd=(a,b,c,d)=>`<line x1="${R(a)}" y1="${R(b)}" x2="${R(c)}" y2="${R(d)}" stroke="#999" stroke-width="0.7" stroke-dasharray="3 3"/>`;
  if(o.giong)for(const [x,y] of o.diem)s+=nd(X(x),Y(y),X(x),Y(0))+nd(X(x),Y(y),X(0),Y(y));
  for(const [v,n] of o.tx||[])s+=`<text x="${R(X(v))}" y="${R(Y(0)+14)}" font-size="10.5" text-anchor="middle">${n}</text>`;
  for(const [v,n] of o.ty||[])s+=`<text x="${l-5}" y="${R(Y(v)+3.5)}" font-size="10.5" text-anchor="end">${n}</text>`;
  s+=`<text x="${l-6}" y="${R(Y(0)+13)}" font-size="10.5" text-anchor="end">O</text><line x1="${l}" y1="${R(Y(0))}" x2="${W-8}" y2="${R(Y(0))}" stroke="#000" stroke-width="1"/>${muiT(W-7,Y(0),0,4)}<line x1="${l}" y1="${R(Y(0))}" x2="${l}" y2="8" stroke="#000" stroke-width="1"/>${muiT(l,7,-Math.PI/2,4)}`;
  s+=`<text x="${l+8}" y="14" font-size="11">${o.ny}</text><text x="${W-4}" y="${R(Y(0)-8)}" font-size="11" text-anchor="end">${o.nx}</text>`;
  for(const c of o.L){const P=c.p||Array.from({length:61},(_,k)=>{const x=c.a+(c.b-c.a)*k/60;return[x,c.f(x)]});
    s+=`<path d="${P.map(([x,y],k)=>(k?'L':'M')+R(X(x))+','+R(Y(y))).join(' ')}" fill="none" stroke="#000" stroke-width="${c.gach?1:1.7}"${c.gach?' stroke-dasharray="5 4"':''}/>`;
    if(c.mui){const k=c.p?0:30,[a,b]=[P[k],P[k+1]],x=c.p?(X(a[0])+X(b[0]))/2:X(b[0]),y=c.p?(Y(a[1])+Y(b[1]))/2:Y(b[1]),g=Math.atan2(Y(b[1])-Y(a[1]),X(b[0])-X(a[0]));s+=muiT(x+4*Math.cos(g),y+4*Math.sin(g),g,5.5)}
    if(c.ten){const [x,y]=P[P.length-1];s+=`<text x="${R(X(x)+4)}" y="${R(Y(y)+(c.dy||0))}" font-size="11">${c.ten}</text>`}}
  for(const [x,y,n,dx,dy] of o.diem||[])s+=`<circle cx="${R(X(x))}" cy="${R(Y(y))}" r="2.8" fill="#000"/><text x="${R(X(x)+(dx??6))}" y="${R(Y(y)+(dy??-6))}" font-size="11.5" font-weight="bold">${n}</text>`;
  return svgH(W,H,`Đồ thị ${strip(o.ny)} theo ${strip(o.nx)}`,s);
}
/* Chiều vuông góc mặt giấy: ⊙ hướng ra, ⊗ hướng vào */
const kiVG=(x,y,ra,k=5)=>`<circle cx="${x}" cy="${y}" r="${k}" fill="#fff" stroke="#000" stroke-width="1"/>`+(ra?`<circle cx="${x}" cy="${y}" r="${k/3}" fill="#000"/>`:`<path d="M${x-k*.65},${y-k*.65} l${k*1.3},${k*1.3} M${x-k*.65},${y+k*.65} l${k*1.3},${-k*1.3}" stroke="#000" stroke-width="1"/>`);
/* Dây dẫn thẳng nằm ngang trong từ trường đều vuông góc với mặt giấy. ra: cảm ứng từ hướng ra; phai: dòng điện sang phải; F: vẽ lực (+1 lên, −1 xuống) */
function hinhDayB(ra,phai,F){
  let s='';for(let i=0;i<6;i++)for(const y of [22,106])s+=kiVG(35+46*i,y,ra);
  s+=`<text x="294" y="26" font-size="12" font-style="italic">B</text><line x1="28" y1="64" x2="272" y2="64" stroke="#000" stroke-width="3"/>${muiT(phai?200:100,64,phai?0:Math.PI,8)}<text x="${phai?196:100}" y="52" font-size="12" font-style="italic">I</text>`;
  if(F)s+=`<line x1="150" y1="64" x2="150" y2="${F>0?32:96}" stroke="#000" stroke-width="1.6"/>${muiT(150,F>0?31:97,F>0?-Math.PI/2:Math.PI/2,5)}<text x="157" y="${F>0?44:92}" font-size="12" font-style="italic">F</text>`;
  return svgH(310,126,'Dây dẫn mang dòng điện trong từ trường đều',s);
}
/* Khung dây phẳng nhìn ngang trong từ trường đều nằm ngang; a: góc (độ) giữa pháp tuyến n và cảm ứng từ B */
function hinhKhungB(a){
  let s='';for(const y of [24,60,96])s+=`<line x1="20" y1="${y}" x2="280" y2="${y}" stroke="#777" stroke-width="0.9"/>${muiT(276,y,0,4)}`;
  const g=-a*Math.PI/180,cx=140,cy=60,k=46,ux=Math.sin(g),uy=-Math.cos(g),R=v=>v.toFixed(1);
  s+=`<line x1="${R(cx-k*ux)}" y1="${R(cy-k*uy)}" x2="${R(cx+k*ux)}" y2="${R(cy+k*uy)}" stroke="#000" stroke-width="4"/><line x1="${cx}" y1="${cy}" x2="${R(cx+52*Math.cos(g))}" y2="${R(cy+52*Math.sin(g))}" stroke="#000" stroke-width="1.5"/>${muiT(cx+53*Math.cos(g),cy+53*Math.sin(g),g,5)}<text x="${R(cx+62*Math.cos(g))}" y="${R(cy+62*Math.sin(g)+(a?-2:-7))}" font-size="12" font-style="italic">n</text><text x="284" y="28" font-size="12" font-style="italic">B</text>`;
  if(a)s+=`<path d="M${cx+22},${cy} A22,22 0 0 0 ${R(cx+22*Math.cos(g))},${R(cy+22*Math.sin(g))}" fill="none" stroke="#000" stroke-width="1"/><text x="${R(cx+30*Math.cos(g/2))}" y="${R(cy+30*Math.sin(g/2)+4)}" font-size="11">${a}°</text>`;
  return svgH(310,122,'Khung dây phẳng trong từ trường đều',s);
}
/* Đường sức từ quanh dây dẫn thẳng vuông góc mặt giấy; nguoc: đường sức ngược chiều kim đồng hồ; dong: 1 dòng điện hướng ra, −1 hướng vào, 0 không vẽ chiều dòng điện (chỉ ghi I) */
function hinhDayTron(nguoc,dong,anMui){
  let s='';const x=85,y=75;for(const R of [24,42,62]){s+=`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#000" stroke-width="1"/>`;if(!anMui)s+=muiT(x+(nguoc?-4:4),y-R,nguoc?Math.PI:0,4)+muiT(x+(nguoc?4:-4),y+R,nguoc?0:Math.PI,4)}
  s+=dong?kiVG(x,y,dong>0,8):`<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#000" stroke-width="1.2"/><text x="${x}" y="${y+4}" font-size="11" font-style="italic" text-anchor="middle">I</text>`;
  return svgH(170,150,'Đường sức từ quanh dây dẫn thẳng',s);
}
/* Ống dây nằm ngang; len: dòng điện ở mặt trước của ống hướng lên (khi đó cực Bắc ở đầu bên trái) */
function hinhOng(len){
  let s=`<rect x="60" y="28" width="180" height="52" fill="none" stroke="#777" stroke-width="0.9"/>`;
  for(let i=0;i<8;i++){const a=72+i*22;s+=`<line x1="${a-5}" y1="80" x2="${a+5}" y2="28" stroke="#000" stroke-width="2"/>`;if(i%2)s+=len?muiT(a+1,49,-1.38,5):muiT(a-1,59,1.76,5)}
  s+=`<line x1="67" y1="80" x2="67" y2="104" stroke="#000" stroke-width="1.4"/><line x1="231" y1="28" x2="231" y2="104" stroke="#000" stroke-width="1.4" stroke-dasharray="3 2"/><text x="46" y="59" font-size="13" font-weight="bold" text-anchor="middle">P</text><text x="254" y="59" font-size="13" font-weight="bold" text-anchor="middle">Q</text>`;
  return svgH(300,110,'Ống dây có dòng điện chạy qua',s);
}
/* Nam châm thẳng và vòng dây. cuc: cực gần vòng dây ('N' hoặc 'S'), lai: nam châm chuyển động lại gần vòng dây */
function hinhNC(cuc,lai){
  const k=cuc==='N'?'S':'N';
  let s=`<rect x="30" y="38" width="55" height="26" fill="#fff" stroke="#000" stroke-width="1.3"/><rect x="85" y="38" width="55" height="26" fill="#ccc" stroke="#000" stroke-width="1.3"/><text x="57" y="56" font-size="13" text-anchor="middle">${k}</text><text x="112" y="56" font-size="13" text-anchor="middle">${cuc}</text>`;
  s+=lai?`<line x1="60" y1="24" x2="112" y2="24" stroke="#000" stroke-width="1.3"/>${muiT(113,24,0,5)}`:`<line x1="60" y1="24" x2="112" y2="24" stroke="#000" stroke-width="1.3"/>${muiT(59,24,Math.PI,5)}`;
  s+=`<text x="86" y="17" font-size="12" font-style="italic" text-anchor="middle">v</text><ellipse cx="210" cy="51" rx="13" ry="34" fill="none" stroke="#000" stroke-width="2.4"/><line x1="146" y1="51" x2="270" y2="51" stroke="#999" stroke-width="0.7" stroke-dasharray="4 3"/>`;
  return svgH(290,96,'Nam châm và vòng dây dẫn kín',s);
}

/* ---- Vật lí 10: vectơ, lực, chuyển động ---- */
const vt=s=>`<span class="vc">${I(s)}</span>`;
const nX=(x,y,t,o='')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="12" ${o}>${t}</text>`,nG='text-anchor="middle"';
const dT=(a,b,c,d,w=1.2,o='')=>`<line x1="${(+a).toFixed(1)}" y1="${(+b).toFixed(1)}" x2="${(+c).toFixed(1)}" y2="${(+d).toFixed(1)}" stroke="#000" stroke-width="${w}"${o}/>`;
/* mũi tên từ (x, y), góc a (độ, ngược chiều kim đồng hồ so với phương ngang), dài l, tên n */
const mT=(x,y,a,l,n,w=1.8)=>{const g=-a*Math.PI/180,X=x+l*Math.cos(g),Y=y+l*Math.sin(g);return dT(x,y,X,Y,w)+muiT(X,Y,g,5)+(n?nX(X+11*Math.cos(g),Y+11*Math.sin(g)+4,n,nG+' font-style="italic"'):'')};
/* Các lực đặt lên một vật. L: [[góc (độ), độ dài, tên], …]; o.nen: vẽ mặt sàn nằm ngang, o.goc: [góc 1, góc 2, chữ] */
function hinhLuc(L,o={}){
  const x=130,y=o.nen?84:78;let s=o.nen?dT(20,y+16,240,y+16,1.2)+Array.from({length:14},(_,i)=>dT(26+i*16,y+16,20+i*16,y+22,.7)).join('')+`<rect x="${x-24}" y="${y-16}" width="48" height="32" fill="#fff" stroke="#000" stroke-width="1.3"/>`:'';
  for(const [a,l,n] of L)s+=mT(x,y,a,l,n);
  if(o.goc){const [a,b,c]=o.goc,f=(g,R)=>`${(x+R*Math.cos(g*Math.PI/180)).toFixed(1)},${(y-R*Math.sin(g*Math.PI/180)).toFixed(1)}`;s+=`<path d="M${f(a,20)} A20,20 0 0 0 ${f(b,20)}" fill="none" stroke="#000" stroke-width="0.9"/>`;const [u,v]=f((a+b)/2,o.nen?42:34).split(',');s+=nX(u,+v+4,c,nG+' font-size="11"')}
  s+=`<circle cx="${x}" cy="${y}" r="3" fill="#000"/>`;
  return svgH(260,L.some(([a])=>a>180&&a<360)?156:o.nen?112:96,'Các lực tác dụng lên vật',s);
}
/* Vật trên mặt phẳng nghiêng; a: góc nghiêng (độ, chỉ để vẽ), chu: chữ ghi góc, o.h, o.l: chữ ghi chiều cao, chiều dài */
function hinhNghieng(a,chu,o={}){
  const g=a*Math.PI/180,w=Math.min(200,96/Math.tan(g)),h=w*Math.tan(g),x0=40,y0=122,X=x0+w,k=.62,cx=x0+w*k,cy=y0-h*k,c=Math.cos(g),n=Math.sin(g),P=(u,v)=>`${(cx+u*c-v*n).toFixed(1)},${(cy-u*n-v*c).toFixed(1)}`;
  let s=`<path d="M${x0},${y0} L${X.toFixed(1)},${y0} L${X.toFixed(1)},${(y0-h).toFixed(1)} Z" fill="none" stroke="#000" stroke-width="1.6"/><path d="M${P(-15,0)} L${P(15,0)} L${P(15,19)} L${P(-15,19)} Z" fill="#ddd" stroke="#000" stroke-width="1.3"/>`;
  s+=`<path d="M${x0+30},${y0} A30,30 0 0 0 ${(x0+30*c).toFixed(1)},${(y0-30*n).toFixed(1)}" fill="none" stroke="#000" stroke-width="0.9"/>`+nX(x0+42*Math.cos(g/2),y0-42*Math.sin(g/2)+4,chu,nG);
  if(o.h)s+=nX(X+8,y0-h/2+4,o.h);if(o.l)s+=nX(x0+w*.3-10,y0-h*.3-14,o.l,nG);
  return svgH(280,134,'Vật trên mặt phẳng nghiêng',s);
}
/* Thanh có trục quay O. o.O: vị trí trục 0–1; L: [[vị trí 0–1, tên lực, hướng (−1 xuống, +1 lên)]]; kc: [[từ, đến, chữ]]; ten: [[vị trí, tên điểm, hướng]] */
function hinhDon(o){
  const l=30,w=240,y=60,X=v=>l+w*v;let s=`<rect x="${l}" y="${y-4}" width="${w}" height="8" fill="#ddd" stroke="#000" stroke-width="1.2"/>`;
  if(o.O!=null)s+=`<path d="M${X(o.O)},${y+4} l-10,18 h20 Z" fill="#fff" stroke="#000" stroke-width="1.3"/>`+nX(X(o.O),y-9,'O',nG);
  for(const [v,n,d] of o.L)s+=mT(X(v),d<0?y+4:y-4,d<0?-90:90,30,n);
  for(const [v,n,d] of o.ten||[])s+=nX(X(v),d<0?y+18:y-9,n,nG); /* tên điểm, d < 0: ghi dưới thanh */
  for(const [a,b,n] of o.kc||[])s+=dT(X(a)+2,129,X(b)-2,129,.8)+muiT(X(a)+1,129,Math.PI,3.5)+muiT(X(b)-1,129,0,3.5)+nX((X(a)+X(b))/2,144,n,nG)+dT(X(a),119,X(a),133,.5,' stroke-dasharray="2 3"')+dT(X(b),119,X(b),133,.5,' stroke-dasharray="2 3"');
  return svgH(300,o.kc?150:112,'Thanh chịu tác dụng của các lực',s);
}
/* Quỹ đạo chuyển động ném ngang, chữ ghi tốc độ đầu, độ cao, tầm xa */
function hinhNem(v,h,L){
  let d='';for(let k=0;k<=24;k++){const x=k/24;d+=(k?'L':'M')+(56+170*x).toFixed(1)+','+(26+92*x*x).toFixed(1)+' '}
  return svgH(280,146,'Quỹ đạo của vật ném ngang',`<path d="M24,26 H56 V118" fill="none" stroke="#000" stroke-width="1.5"/>${dT(24,118,262,118,1.5)}<path d="${d}" fill="none" stroke="#000" stroke-width="1.4" stroke-dasharray="5 3"/><circle cx="56" cy="26" r="4" fill="#000"/>${mT(60,26,0,40,v)}${nX(48,76,h,'text-anchor="end"')}${dT(58,130,224,130,.8)}${muiT(57,130,Math.PI,3.5)}${muiT(225,130,0,3.5)}${nX(141,143,L,nG)}`);
}
/* Vật chuyển động tròn đều ngược chiều kim đồng hồ, vị trí M ở góc a; L: [[góc so với phương ngang, tên]] các mũi tên vẽ tại M */
function hinhTron(a,L){
  const x=130,y=100,R=62,g=a*Math.PI/180,mx=x+R*Math.cos(g),my=y-R*Math.sin(g);
  return svgH(260,170,'Vật chuyển động tròn đều',`<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="#000" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2.5" fill="#000"/>${nX(x-10,y+14,'O')}${L.map(([b,n])=>mT(mx,my,b,28,n)).join('')}<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4" fill="#000"/>`);
}
/* Bình đựng chất lỏng, các điểm ở độ sâu khác nhau. D: [[x 0–1, độ sâu 0–1, tên]] */
function hinhBinh(D,chu){
  let s=`<path d="M60,16 V130 H220 V16" fill="none" stroke="#000" stroke-width="2"/>${dT(60,32,220,32,1)}`;for(let i=0;i<5;i++)for(let j=0;j<8;j++)s+=dT(68+j*19+(i%2)*8,44+i*18,76+j*19+(i%2)*8,44+i*18,.4);
  for(const [x,h,n] of D)s+=`<circle cx="${60+160*x}" cy="${32+98*h}" r="3.2" fill="#000"/>${nX(60+160*x+6,32+98*h-5,n,'font-weight="bold"')}`;
  return svgH(280,140,'Bình đựng chất lỏng',s+(chu?nX(228,36,chu):''));
}
/* Thước thẳng chia đến 1 mm hoặc 0,5 cm, đo vật từ vạch 0 đến vạch x (cm) */
function hinhThuoc(x,mm){
  const l=20,u=26,n=10;let s=`<rect x="${l-6}" y="46" width="${n*u+12}" height="34" fill="#fff" stroke="#000" stroke-width="1.2"/><rect x="${l}" y="26" width="${(x*u).toFixed(1)}" height="18" fill="#ccc" stroke="#000" stroke-width="1.1"/>`;
  const k=mm?10:2;for(let i=0;i<=n*k;i++){const big=i%k===0,half=mm&&i%5===0;s+=dT(l+i*u/k,46,l+i*u/k,46+(big?13:half?10:6),big?1:.6);if(big)s+=nX(l+i*u/k,73,i/k,nG+' style="font-size:10px"')}
  return svgH(310,90,'Đo chiều dài bằng thước',s+nX(l+n*u+8,42,'cm'));
}
/* Đồ thị gồm các đoạn thẳng: P: [[t, y], …] (y ≥ 0), nhãn trục đứng ny */
const dtGap=(P,ny,o={})=>{const u=[...new Set(P.map(p=>p[0]).filter(x=>x))],v=[...new Set(P.map(p=>p[1]).filter(x=>x))];return dtQT({xm:Math.max(...u),ym:Math.max(...v),nx:o.nx||'t (s)',ny,giong:true,L:[{p:P}],diem:P.map(([x,y],i)=>[x,y,(o.ten||[])[i]||'',5,-6]),tx:u.map(x=>[x,so(x)]),ty:v.map(x=>[x,so(x)])})};

/* ---- Vật lí 9: con lắc, khúc xạ, lăng kính, thấu kính ---- */
const sinD=g=>Math.sin(g*Math.PI/180),asinD=x=>Math.asin(x)*180/Math.PI;
const nI=(x,y,t,o='')=>nX(x,y,t,'font-style="italic" '+o);
/* Con lắc đơn dao động giữa A và B, vị trí thấp nhất O */
function hinhCL(){
  const x=130,y=14,L=92,a=.72,P=g=>[x+L*Math.sin(g),y+L*Math.cos(g)],[ax,ay]=P(-a),[bx,by]=P(a);
  return svgH(260,132,'Con lắc đơn dao động giữa hai vị trí A và B',`${dT(x-34,y,x+34,y,2)}${Array.from({length:7},(_,i)=>dT(x-28+i*10,y,x-22+i*10,y-7,.7)).join('')}${dT(x,y,ax,ay,1.3)}${dT(x,y,x,y+L,.8,' stroke-dasharray="4 3"')}${dT(x,y,bx,by,.8,' stroke-dasharray="4 3"')}<path d="M${ax.toFixed(1)},${ay.toFixed(1)} A${L},${L} 0 0 0 ${bx.toFixed(1)},${by.toFixed(1)}" fill="none" stroke="#000" stroke-width="0.9" stroke-dasharray="3 3"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="7" fill="#777" stroke="#000"/><circle cx="${x}" cy="${y+L}" r="6" fill="#fff" stroke="#000"/><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="6" fill="#fff" stroke="#000"/>${nX(ax-18,ay+4,'A',nG)}${nX(bx+18,by+4,'B',nG)}${nX(x,y+L+21,'O',nG)}`);
}
/* Tia sáng có mũi tên ở giữa */
const tiaS=(a,b,c,d,o='')=>dT(a,b,c,d,1.6,o)+(o?'':muiT(a+(c-a)*.55,b+(d-b)*.55,Math.atan2(d-b,c-a),4.5));
/* Khúc xạ tại mặt phân cách nằm ngang, tia tới từ phía trên bên trái. i, r: góc tới, góc khúc xạ (độ); o.tren, o.duoi: tên môi trường; o.goc: ghi kí hiệu góc; o.pxtp: chỉ có tia phản xạ; o.px: vẽ thêm tia phản xạ; o.so: [[góc, nhãn]…] các tia khúc xạ để chọn */
function hinhKX(i,r,o={}){
  const x=140,y=82,L=70,X=(g,l)=>x+l*sinD(g),Y=(g,l)=>y+l*Math.cos(g*Math.PI/180),cung=(g1,g2,R,d)=>{const f=g=>`${X(g,R).toFixed(1)},${(y+d*R*Math.cos(g*Math.PI/180)).toFixed(1)}`;return `<path d="M${f(g1)} A${R},${R} 0 0 ${d<0?(g2>g1?1:0):(g2>g1?0:1)} ${f(g2)}" fill="none" stroke="#000" stroke-width="0.9"/>`};
  let s=`<rect x="20" y="${y}" width="240" height="78" fill="#eee"/>${dT(20,y,260,y,1.4)}${dT(x,6,x,158,.9,' stroke-dasharray="5 4"')}${nX(x+5,14,'N')}${nX(x-16,157,'N′')}${tiaS(x-L*sinD(i),y-L*Math.cos(i*Math.PI/180),x,y)}${nX(x-L*sinD(i)-10,y-L*Math.cos(i*Math.PI/180)+4,'S',nG)}${nX(x+(o.pxtp||o.px?-9:6),y+(o.pxtp||o.px?13:-5),'I')}`;
  if(o.pxtp||o.px)s+=tiaS(x,y,x+L*sinD(i),y-L*Math.cos(i*Math.PI/180))+nX(x+L*sinD(i)+9,y-L*Math.cos(i*Math.PI/180)+4,'R',nG);
  if(!o.pxtp&&!o.so)s+=tiaS(x,y,X(r,L),Y(r,L))+nX(X(r,L)+9,Y(r,L)+4,'K',nG);
  for(const [g,n] of o.so||[])s+=tiaS(x,y,X(g,L),Y(g,L))+nX(X(g,L+10),Y(g,L+8)+3,n,nG);
  if(o.goc){s+=cung(-i,0,22,-1)+nI(x-31*sinD(i/2),y-31*Math.cos(i*Math.PI/360)+3,typeof o.goc==='object'?o.goc[0]:'i',nG);if(!o.pxtp&&!o.so)s+=cung(0,r,22,1)+nI(x+32*sinD(r/2)+2,y+32*Math.cos(r*Math.PI/360)+4,typeof o.goc==='object'?o.goc[1]:'r',nG)}
  if(o.tren)s+=nX(24,y-7,o.tren,'style="font-size:10.5px"');if(o.duoi)s+=nX(24,y+72,o.duoi,'style="font-size:10.5px"');
  return svgH(280,164,o.pxtp?'Tia sáng bị phản xạ toàn phần':'Tia sáng truyền qua mặt phân cách',s);
}
/* Lăng kính tam giác, tia tới SI, tia ló JR lệch về phía đáy. o.tan: chùm sáng trắng tách thành dải màu; o.an: không vẽ tia; o.goc: ghi góc A */
function hinhLK(o={}){
  let s=`<path d="M140,14 L74,124 L206,124 Z" fill="#eee" stroke="#000" stroke-width="1.5"/>${nX(140,10,'A',nG)}${nX(64,130,'B',nG)}${nX(216,130,'C',nG)}`;
  if(!o.an){s+=tiaS(28,109,101,79)+nX(20,113,'S',nG)+nX(92,75,'I',nG);
    if(o.tan){for(const [a,b] of [[71,92],[74,102],[77,112],[80,122]])s+=dT(101,79,140+(a-14)*.6,a,.8)+dT(140+(a-14)*.6,a,256,b,1.1);s+=dT(257,84,257,130,2.4)+nX(263,94,'đỏ')+nX(263,127,'tím')}
    else s+=tiaS(101,79,176,74)+tiaS(176,74,256,95)+nX(186,70,'J',nG)+nX(264,99,'R',nG)}
  if(o.goc)s+=`<path d="M131.8,27.7 A16,16 0 0 0 148.2,27.7" fill="none" stroke="#000" stroke-width="0.9"/>${nX(140,45,o.goc,nG)}`;
  return svgH(o.tan?300:280,142,'Đường truyền của ánh sáng qua lăng kính',s);
}
/* Thấu kính: trục đứng tại x, nửa chiều cao k; pk: phân kì */
const veTK=(x,y,k,pk)=>dT(x,y-k,x,y+k,1.7)+(pk?`<path d="M${x-5},${y-k-6} L${x},${y-k} L${x+5},${y-k-6} M${x-5},${y+k+6} L${x},${y+k} L${x+5},${y+k+6}" fill="none" stroke="#000" stroke-width="1.5"/>`:`<path d="M${x-5},${y-k+6} L${x},${y-k} L${x+5},${y-k+6} M${x-5},${y+k-6} L${x},${y+k} L${x+5},${y+k-6}" fill="none" stroke="#000" stroke-width="1.5"/>`);
/* Sự tạo ảnh của vật AB qua thấu kính. d, f (cm), h; o.pk: phân kì, o.an: chỉ vẽ vật và thấu kính */
function hinhTK(d,f,h,o={}){
  const F=o.pk?-f:f,d2=d*F/(d-F),h2=h*Math.abs(d2/d),tr=Math.max(d,f,d2<0&&!o.an?-d2:0)*1.12,ph=Math.max(f,!o.an&&d2>0?d2:0)*1.2+(o.an?0:f*.25),W=320,k=Math.min((W-36)/(tr+ph),14),x=18+tr*k,y0=16,cao=Math.max(h,d2<0&&!o.an?h2:0),dn=Math.max(!o.an&&d2>0?h2:0,h*.6),q=Math.min(3.2*k,46/h,62/cao,62/dn),K=Math.max(cao,dn)*q+6,y=y0+K,H=y+K+14;
  const X=v=>x+v*k,Y=v=>y-v*q,mt=(a,b,c)=>dT(X(a),Y(0),X(a),Y(b),2,c?' stroke-dasharray="4 3"':'')+muiT(X(a),Y(b),b>0?-Math.PI/2:Math.PI/2,4.5);
  let s=dT(8,y,W-6,y,.8)+veTK(x,y,K,o.pk)+mt(-d,h)+nX(X(-d),Y(0)+14,'A',nG)+nX(X(-d)-9,Y(h)+3,'B',nG)+`<circle cx="${X(-f).toFixed(1)}" cy="${y}" r="2.2"/><circle cx="${X(f).toFixed(1)}" cy="${y}" r="2.2"/>`+nX(X(-f),y+(Math.abs(d-f)*k<16?26:14),o.pk?'F':'F′',nG)+nX(X(f),y+14,o.pk?'F′':'F',nG)+nX(x+4,y+13,'O');
  if(!o.an){const nd=' stroke-dasharray="4 3"',xe=(W-14-x)/k,s1=(a,b,c,e)=>dT(X(a),Y(b),X(c),Y(e),1.2);
    s+=s1(-d,h,0,h)+muiT(X(-d*.5),Y(h),0,4);
    if(d2>0){s+=s1(0,h,d2,-h2)+s1(-d,h,d2,-h2)+muiT(X(d2*.5),Y(h-(h+h2)*.5),Math.atan2((h+h2)*q,d2*k),4)+mt(d2,-h2)+nX(X(d2),Y(0)-6,'A′',nG)+nX(X(d2)+11,Y(-h2)+4,'B′',nG)}
    else{const ex=Math.min(xe,f*1.1),l1=(o.pk?h+ex*h/f:h-ex*h/f);s+=s1(0,h,ex,l1)+s1(-d,h,ex,-ex*h/d)+dT(X(0),Y(h),X(d2),Y(h2),.9,nd)+(o.pk?'':dT(X(-d),Y(h),X(d2),Y(h2),.9,nd))+(o.pk?dT(X(d2),Y(h2),X(-f),Y(0),.9,nd):'')+mt(d2,h2,1)+nX(X(d2),Y(0)+(Math.abs(-d2-f)*k<16?26:14),'A′',nG)+nX(X(d2)-10,Y(h2)+3,'B′',nG)}}
  return svgH(W,Math.ceil(H),o.an?'Vật đặt trước thấu kính':'Ảnh của vật qua thấu kính',s);
}
/* Các tia ló có thể có của một tia tới. kieu: 'ss' song song với trục chính, 'qt' qua quang tâm; S: nhãn của [tia đúng, tia đi thẳng hoặc sai kiểu 1, sai 2, sai 3] */
function hinhTia(pk,kieu,S){
  const x=150,y=70,f=62;let s=dT(10,y,312,y,.8)+veTK(x,y,52,pk)+`<circle cx="${x-f}" cy="${y}" r="2.2"/><circle cx="${x+f}" cy="${y}" r="2.2"/>${nX(x-f,y+15,pk?'F':'F′',nG)}${nX(x+f,y+15,pk?'F′':'F',nG)}${nX(x-10,y+13,'O',nG)}`;
  const ra=(yy,g,n)=>{const L=n==='xx'?0:118,a=x+L,b=yy+L*g;s+=tiaS(x,yy,a,b)+nX(a+10,b+4,n,nG)};
  if(kieu==='ss'){const e=pk?22:34,yy=y-e;s+=tiaS(40,yy,x,yy);const m=e/f,c=pk?[-m,0,m,m*.35]:[m,0,-m*.4,m*.35];c.forEach((g,i)=>ra(yy,g,S[i]))}
  else{s+=tiaS(x-100,y-30,x,y);[.3,.52,-.1,-.32].forEach((g,i)=>ra(y,g,S[i]))}
  return svgH(320,140,'Tia sáng truyền qua thấu kính',s);
}

/* ---- Vật lí 8: áp lực, máy nén thuỷ lực, vật trong chất lỏng, đòn bẩy, nhiễm điện, mạch điện, băng kép ---- */
const netS=(x1,x2,y)=>dT(x1,y,x2,y,1.4)+Array.from({length:Math.floor((x2-x1)/12)},(_,i)=>dT(x1+8+i*12,y,x1+2+i*12,y+6,.7)).join('');
/* Các vật hình hộp đặt trên mặt bàn. L: [[rộng, cao, tên]] (px) */
function hinhHop(L){
  const d=300/L.length;let s=netS(6,304,96);
  L.forEach(([w,h,n],i)=>{const x=5+d*(i+.5);s+=`<rect x="${(x-w/2).toFixed(1)}" y="${96-h}" width="${w}" height="${h}" fill="#ddd" stroke="#000" stroke-width="1.3"/>`+nX(x,118,n,nG)});
  return svgH(310,124,'Các khối hộp đặt trên mặt bàn nằm ngang',s);
}
/* Máy nén thuỷ lực: pit-tông nhỏ bên trái, pit-tông lớn bên phải */
function hinhTL(a='F₁',b='F₂',s1='S₁',s2='S₂'){
  const f=(x,w,y)=>`<rect x="${x}" y="${y}" width="${w}" height="8" fill="#999" stroke="#000" stroke-width="1.1"/>`;
  return svgH(290,150,'Máy nén thuỷ lực',`<path d="M60,40 V128 H240 V40 M90,40 V108 H160 V40" fill="none" stroke="#000" stroke-width="1.8"/><path d="M61,66 H89 V109 H161 V66 H239 V127 H61 Z" fill="#e6e6e6"/>${f(61,28,58)}${f(161,78,58)}${mT(75,22,-90,30,'')}${nX(84,34,a)}${mT(200,56,90,34,'')}${nX(208,34,b)}${nX(52,66,s1,'text-anchor="end"')}${nX(248,66,s2)}`);
}
/* Ống đong đo thể tích vật rắn: mực nước v1 (chưa thả), v2 (đã thả vật), GHĐ m, ĐCNN c, đơn vị cm³ */
function hinhOD(v1,v2,m,c){
  const H=110,y0=136,Y=v=>y0-H*v/m,ong=(x,v,da)=>{let s=`<rect x="${x+1}" y="${Y(v).toFixed(1)}" width="38" height="${(H*v/m).toFixed(1)}" fill="#e4e4e4"/><path d="M${x},16 V${y0} H${x+40} V16" fill="none" stroke="#000" stroke-width="1.6"/>${dT(x,Y(v),x+40,Y(v),1.2)}`;
    for(let k=c;k<=m;k+=c){const to=k%(5*c)===0;s+=dT(x,Y(k),x+(to?14:8),Y(k),to?1.1:.6)+(k%(10*c)===0||(m/c<=20&&to)?nX(x-4,Y(k)+4,k,'text-anchor="end" style="font-size:10px"'):'')}
    return s+(da?`<ellipse cx="${x+22}" cy="${y0-9}" rx="11" ry="8" fill="#888" stroke="#000"/>${dT(x+22,y0-17,x+22,8,.7)}`:'')};
  return svgH(290,158,'Đo thể tích vật rắn bằng ống đong',ong(60,v1,0)+ong(190,v2,1)+nX(80,152,'Trước khi thả',nG)+nX(210,152,'Sau khi thả',nG)+nX(60,11,'cm³',nG+' style="font-size:10px"')+nX(190,11,'cm³',nG+' style="font-size:10px"'));
}
/* Vật trong bình chất lỏng. L: [[x 0–1, độ sâu của tâm vật 0–1, tên, bán kính]] */
function hinhNoi(L){
  let s=`<path d="M50,14 V130 H240 V14" fill="none" stroke="#000" stroke-width="2"/><rect x="51" y="38" width="188" height="91" fill="#eee"/>${dT(50,38,240,38,1)}`;
  for(const [x,h,n,k] of L){const X=50+190*x,Y=38+91*h;s+=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${k||13}" fill="#fff" stroke="#000" stroke-width="1.3"/>`+nX(X,Y+4,n,nG+' font-weight="bold"')}
  return svgH(290,138,'Các vật thả trong chất lỏng',s);
}
/* Đòn bẩy: O điểm tựa, L: [[vị trí 0–1, tên lực, hướng]], ten: tên điểm đặt lực; dùng lại hinhDon */
const hinhDB=(O,L,kc)=>hinhDon({O,L,kc});
/* Hai quả cầu nhẹ treo cạnh nhau. kieu: 'day' đẩy nhau, 'hut' hút nhau; a, b: chữ ghi trên quả cầu */
function hinhCau(kieu,a='',b=''){
  const g=kieu==='day'?20:-8,P=(x,k)=>{const X=x+k*70*sinD(g),Y=18+70*Math.cos(g*Math.PI/180);return dT(x,18,x+k*58*sinD(g),18+58*Math.cos(g*Math.PI/180),1)+dT(x,18,x,96,.6,' stroke-dasharray="3 3"')+`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="12" fill="#fff" stroke="#000" stroke-width="1.4"/>`+nX(X,Y+4,k<0?a:b,nG)};
  return svgH(220,108,kieu==='day'?'Hai quả cầu đẩy nhau':'Hai quả cầu hút nhau',dT(50,18,170,18,2)+P(86,-1)+P(134,1));
}
/* Kí hiệu một bộ phận của mạch điện, tâm (x, y), đặt trên dây nằm ngang; trả về [nửa bề rộng, hình]. Theo Bảng 22.1 SGK Khoa học tự nhiên 8 */
function kiMD(t,x,y){
  const tron=(k,c)=>`<circle cx="${x}" cy="${y}" r="${k}" fill="#fff" stroke="#000" stroke-width="1.3"/>`+c;
  if(t==='den')return[11,tron(11,`<path d="M${x-7.8},${y-7.8} l15.6,15.6 M${x-7.8},${y+7.8} l15.6,-15.6" stroke="#000" stroke-width="1.2"/>`)];
  if(t==='A'||t==='V')return[12,tron(12,nX(x,y+4.5,t,nG))];
  if(t==='R'||t==='bt')return[18,`<rect x="${x-18}" y="${y-6}" width="36" height="12" fill="#fff" stroke="#000" stroke-width="1.3"/>`+(t==='bt'?dT(x-14,y+13,x+14,y-13)+muiT(x+14,y-13,-.75,4):'')];
  if(t==='diot'||t==='led'||t==='diotN'||t==='ledN'){const k=/N$/.test(t)?-1:1;return[9,`<path d="M${x-7*k},${y-8} V${y+8} L${x+7*k},${y} Z" fill="#fff" stroke="#000" stroke-width="1.3"/>${dT(x-9,y,x+9,y,1)}${dT(x+7*k,y-8,x+7*k,y+8,1.6)}`+(/^led/.test(t)?dT(x-1,y-9,x+6,y-17,.9)+muiT(x+6,y-17,-.85,3.2)+dT(x+5,y-8,x+12,y-16,.9)+muiT(x+12,y-16,-.85,3.2):'')]}
  if(t==='kd')return[12,dT(x-12,y,x+12,y,1.2)+[-12,12].map(k=>`<circle cx="${x+k}" cy="${y}" r="2.2" fill="#000"/>`).join('')];
  if(t==='kmo')return[12,dT(x-12,y,x+10,y-11,1.2)+[-12,12].map(k=>`<circle cx="${x+k}" cy="${y}" r="2.2" fill="#000"/>`).join('')];
  if(t==='chuong')return[7,`<path d="M${x-7},${y} V${y-11} M${x+7},${y} V${y-11} M${x-12},${y-11} A12,12 0 0 1 ${x+12},${y-11} Z" fill="#fff" stroke="#000" stroke-width="1.3"/>`];
  if(t==='nguon'||t==='nguonN'){const k=t==='nguon'?1:-1;return[4,dT(x-4*k,y-12,x-4*k,y+12,1.3)+dT(x+4*k,y-6,x+4*k,y+6,3)+nX(x-12*k,y-6,'+',nG)+nX(x+13*k,y-6,MINUS,nG)]}
  return[0,''];
}
const hinhKH=t=>{const [w,s]=kiMD(t,60,26);return svgH(120,50,'Kí hiệu trong sơ đồ mạch điện',dT(20,26,60-w,26)+dT(60+w,26,100,26)+s)};
/* Mạch điện kín hình chữ nhật. tren, duoi: [[kí hiệu, chữ, chỉ số chỗ mắc vôn kế]…]; o.V: [i, chữ] vôn kế mắc song song với phần tử thứ i ở cạnh dưới; o.I: vẽ mũi tên chiều dòng điện (1: theo chiều kim đồng hồ) */
function hinhMD(tren,duoi,o={}){
  const W=300,x0=34,x1=266,y0=34,y1=104,H=o.V?154:136;let s=dT(x0,y0,x0,y1)+dT(x1,y0,x1,y1),vt=[];
  const canh=(L,y,d)=>{const n=L.length,q=(x1-x0)/n;let cur=x0;L.forEach(([t,c],i)=>{const x=x0+q*(i+.5),[w,h]=kiMD(t,x,y);s+=dT(cur,y,x-w,y)+h+(c?nX(x,(/^(bt|led|chuong)/.test(t)||d)&&!(d&&o.V&&o.V[0]===i)?y+(/^bt/.test(t)?26:24):y-16,c,nG):'');cur=x+w;if(d)vt.push(x)});s+=dT(cur,y,x1,y)};
  canh(tren,y0,0);canh(duoi,y1,1);
  if(o.V){const x=vt[o.V[0]],k=30;s+=dT(x-k,y1,x-k,y1+36)+dT(x+k,y1,x+k,y1+36)+dT(x-k,y1+36,x-12,y1+36)+dT(x+12,y1+36,x+k,y1+36)+kiMD('V',x,y1+36)[1]+[-k,k].map(z=>`<circle cx="${x+z}" cy="${y1}" r="2.2" fill="#000"/>`).join('')+(o.V[1]?nX(x+k+6,y1+40,o.V[1]):'')}
  if(o.I)s+=muiT(x1,o.I>0?74:64,o.I>0?Math.PI/2:-Math.PI/2,6)+nX(x1+8,73,'I','font-style="italic"');
  return svgH(W,H,'Sơ đồ mạch điện',s);
}
/* Băng kép: tr, du: tên kim loại ở trên, ở dưới; cong: 0 thẳng, 1 cong lên (hai đầu vênh lên), −1 cong xuống (hai đầu cụp xuống) */
function hinhBK(tr,du,cong=0,den=true){
  const f=(y,c)=>`<path d="M50,${y-cong*16} Q130,${y+cong*16} 210,${y-cong*16}" fill="none" stroke="${c}" stroke-width="9"/>`;
  return svgH(290,den?118:84,'Băng kép',f(40,'#bbb')+f(49,'#555')+nX(220,40-cong*16,tr)+nX(220,56-cong*16,du)+(den?`<path d="M122,112 h16 v-14 h-16 z" fill="#fff" stroke="#000" stroke-width="1.2"/><path d="M130,72 q9,14 0,24 q-9,-10 0,-24" fill="#fff" stroke="#000" stroke-width="1.1"/>`+nX(146,110,'đèn cồn'):''));
}

/* ---- Khoa học tự nhiên 6, 7: dao động kí, gương phẳng, chùm sáng, vùng tối, nam châm, dụng cụ đo, biểu diễn lực, lò xo, Mặt Trăng ---- */
/* Màn hình dao động kí đặt cạnh nhau. L: [[biên độ 0–1, số dao động, tên]] */
function hinhDK(L){
  const n=L.length,w=n>3?72:96,g=12,W=Math.max(n*(w+g)+g,130);let s='';
  L.forEach(([a,k,t],i)=>{const x=(n===1?(W-w)/2:g+i*(w+g)),y=48;let d='';for(let j=0;j<=200;j++)d+=(j?'L':'M')+(x+w*j/200).toFixed(1)+','+(y-34*a*Math.sin(2*Math.PI*k*j/200)).toFixed(1)+' ';
    s+=`<rect x="${x}" y="8" width="${w}" height="80" fill="none" stroke="#000" stroke-width="1.1"/>`+dT(x,y,x+w,y,.7,' stroke-dasharray="3 3"')+`<path d="${d}" fill="none" stroke="#000" stroke-width="1.5"/>`+(t?nX(x+w/2,104,t,nG):'')});
  return svgH(W,L.some(x=>x[2])?110:96,'Đường biểu diễn sóng âm trên màn hình dao động kí',s);
}
/* Phản xạ trên gương phẳng nằm ngang, góc tới i (độ). o.gt, o.gp, o.gm: chữ ghi góc tới, góc phản xạ, góc giữa tia tới và gương; o.an: không vẽ tia phản xạ; o.so: [[góc, nhãn]] các tia để chọn */
function hinhPX(i,o={}){
  const x=140,y=106,L=84,c=g=>Math.cos(g*Math.PI/180),X=(g,R=L)=>x+R*sinD(g),Y=(g,R=L)=>y-R*c(g),cung=(a,b,R)=>`<path d="M${X(a,R).toFixed(1)},${Y(a,R).toFixed(1)} A${R},${R} 0 0 1 ${X(b,R).toFixed(1)},${Y(b,R).toFixed(1)}" fill="none" stroke="#000" stroke-width="0.9"/>`,nh=(g,R,t)=>nX(X(g,R),Y(g,R)+4,t,nG+' font-size="11"');
  let s=dT(30,y,250,y,1.8)+Array.from({length:18},(_,k)=>dT(40+k*12,y,34+k*12,y+6,.7)).join('')+dT(x,12,x,y,.9,' stroke-dasharray="5 4"')+((o.so||[]).some(z=>z[0]>0&&z[0]<20)?nX(x-6,18,'N','text-anchor="end"'):nX(x+6,18,'N'))+nX(x,y+20,'I',nG)+tiaS(X(-i),Y(-i),x,y)+nX(X(-i)-9,Y(-i)+4,'S',nG);
  if(!o.an&&!o.so)s+=tiaS(x,y,X(i),Y(i))+nX(X(i)+10,Y(i)+4,'R',nG);
  for(const [g,n] of o.so||[])s+=tiaS(x,y,X(g),Y(g))+nX(X(g,L+11),Y(g,L+9)+4,n,nG);
  if(o.gt)s+=cung(-i,0,24)+nh(-i/2,i<35?46:37,o.gt);if(o.gp)s+=cung(0,i,28)+nh(i/2,i<35?50:41,o.gp);if(o.gm)s+=cung(-90,-i,24)+nh(-(90+i)/2,40,o.gm);
  return svgH(280,130,'Tia sáng phản xạ trên gương phẳng',s);
}
/* Vật AB trước gương phẳng thẳng đứng trên lưới ô vuông. d: khoảng cách (ô), h: chiều cao (ô); o.anh: vẽ ảnh; o.so: [[khoảng cách, chiều cao, nhãn]] các mũi tên để chọn */
function hinhAG(d,h,o={}){
  const k=13,n=10,x=n*k+10,H=6,y=H*k+8;let s='';
  for(let i=0;i<=2*n;i++)s+=dT(10+i*k,8,10+i*k,y,.35,' opacity=".5"');for(let j=0;j<=H;j++)s+=dT(10,8+j*k,10+2*n*k,8+j*k,.35,' opacity=".5"');
  const mt=(X,h2,da)=>dT(X,y,X,y-h2*k,2,da?' stroke-dasharray="4 3"':'')+muiT(X,y-h2*k,-Math.PI/2,4.5);
  s+=dT(x,2,x,y+6,2.4)+Array.from({length:7},(_,j)=>dT(x,8+j*13,x+6,2+j*13,.7)).join('')+nX(x,y+20,'Gương',nG)+mt(x-d*k,h)+nX(x-d*k,y+14,'A',nG)+nX(x-d*k-9,y-h*k+4,'B',nG);
  if(o.anh)s+=mt(x+d*k,h,1)+nX(x+d*k,y+14,'A′',nG)+nX(x+d*k+11,y-h*k+4,'B′',nG);
  for(const [d2,h2,t] of o.so||[])s+=mt(x+d2*k,h2,1)+nX(x+d2*k,y+14,t,nG);
  return svgH(2*n*k+20,y+26,'Vật trước gương phẳng',s);
}
/* Các chùm sáng. L: [['s' song song | 'h' hội tụ | 'p' phân kì, tên]] */
function hinhChum(L){
  const w=300/L.length;let s='';
  L.forEach(([k,t],i)=>{const x=5+w*i+12,X=x+w-26,a=k==='p'?3:22,b=k==='h'?3:k==='s'?22:22;for(const d of [-1,1])s+=tiaS(x,34+d*a,X,34+d*b);if(t)s+=nX((x+X)/2,78,t,nG)});
  return svgH(310,L.some(x=>x[1])?86:68,'Chùm sáng',s);
}
/* Vùng tối sau vật cản sáng, màn chắn bên phải; rong: nguồn sáng rộng. Nhãn 1: vùng tối, 2: vùng tối không hoàn toàn (hoặc vùng sáng), 3: vùng sáng */
function hinhVT(rong,nh=['1','2','3']){
  const y=74,xs=26,xv=106,xm=236,r=16,q=rong?10:0,f=(xm-xv)/(xv-xs),t=r+(r-q)*f,p=r+(r+q)*f;let s='';
  if(rong)s+=`<path d="M${xv},${y-r} L${xm},${(y-p).toFixed(1)} V${(y+p).toFixed(1)} L${xv},${y+r} Z" fill="#ddd"/>`;
  s+=`<path d="M${xv},${y-r} L${xm},${(y-t).toFixed(1)} V${(y+t).toFixed(1)} L${xv},${y+r} Z" fill="#999"/>`;
  for(const d of [-1,1]){s+=dT(xs,y+d*q,xm,y+d*t,1);if(rong)s+=dT(xs,y-d*q,xm,y+d*p,.8)}
  s+=(rong?`<rect x="${xs-6}" y="${y-q}" width="6" height="${2*q}" fill="#fff" stroke="#000" stroke-width="1.2"/>`:`<circle cx="${xs}" cy="${y}" r="3" fill="#000"/>`)+`<circle cx="${xv}" cy="${y}" r="${r}" fill="#444" stroke="#000"/>`+dT(xm,4,xm,144,2.6)+nX(xm+16,y+4,nh[0],nG+' font-weight="bold"');
  s+=rong?nX(xm+16,y-(t+p)/2+4,nh[1],nG+' font-weight="bold"')+nX(xm+16,14,nh[2]||'',nG+' font-weight="bold"'):nX(xm+16,18,nh[1],nG+' font-weight="bold"');
  s+=nX(xs-4,y+(rong?26:20),'Nguồn',nG+' style="font-size:10px"')+nX(xv,y+34,'Vật cản',nG+' style="font-size:10px"')+nX(xm-4,156,'Màn chắn',nG+' style="font-size:10px"');
  return svgH(276,162,rong?'Vùng tối do nguồn sáng rộng':'Vùng tối do nguồn sáng hẹp',s);
}
/* Các thanh nam châm thẳng đặt nối tiếp trên một đường thẳng. L: [[chữ đầu trái, chữ đầu phải]] */
function hinhTNC(L){
  const w=96,g=26,W=L.length*(w+g)+g;let s='';
  L.forEach(([a,b],i)=>{const x=g+i*(w+g);s+=`<rect x="${x}" y="14" width="${w/2}" height="26" fill="#fff" stroke="#000" stroke-width="1.3"/><rect x="${x+w/2}" y="14" width="${w/2}" height="26" fill="#fff" stroke="#000" stroke-width="1.3"/>`+nX(x+w/4,31.5,a,nG)+nX(x+3*w/4,31.5,b,nG)});
  return svgH(W,54,'Các thanh nam châm',s);
}
/* Đường sức từ của nam châm thẳng. a, b: chữ ở đầu trái, đầu phải; phai: đường sức đi ra từ đầu bên phải; o.diem: [[x, y, tên]] */
function hinhST(a,b,phai,o={}){
  const y=80,x1=105,x2=195;let s='';
  for(const [e,h] of [[14,26],[34,52],[60,84]])for(const d of [-1,1]){s+=`<path d="M${x2},${y+d*7} C${x2+e},${y+d*h} ${x1-e},${y+d*h} ${x1},${y+d*7}" fill="none" stroke="#000" stroke-width="1"/>`;const m=y+d*(7*.25+h*.75);s+=muiT(150+(phai?-4:4),m,phai?Math.PI:0,4.2)}
  s+=dT(x2,y,280,y,1)+dT(20,y,x1,y,1)+muiT(phai?244:234,y,phai?0:Math.PI,4.2)+muiT(phai?66:56,y,phai?0:Math.PI,4.2);
  s+=`<rect x="${x1}" y="${y-13}" width="45" height="26" fill="#fff" stroke="#000" stroke-width="1.4"/><rect x="150" y="${y-13}" width="45" height="26" fill="#fff" stroke="#000" stroke-width="1.4"/>`+nX(127,y+4.5,a,nG+' font-weight="bold"')+nX(173,y+4.5,b,nG+' font-weight="bold"');
  for(const [x,Y,n] of o.diem||[])s+=`<circle cx="${x}" cy="${Y}" r="3" fill="#000"/>`+nX(x+8,Y-4,n);
  return svgH(300,160,'Đường sức từ của nam châm thẳng',s);
}
/* Nam châm điện đơn giản: ống dây (1), lõi sắt (2), nguồn điện (3), công tắc (4); dong: công tắc đóng */
function hinhNCD(dong,nh=['1','2','3','4']){
  let s=`<rect x="52" y="34" width="176" height="16" fill="#ccc" stroke="#000" stroke-width="1.2"/>`;
  for(let i=0;i<9;i++)s+=dT(86+i*13,56,92+i*13,28,2.2);
  s+=dT(86,56,86,104)+dT(196,28,208,28,1.4)+dT(208,28,208,33)+dT(208,51,208,104)+dT(86,104,112,104)+dT(120,104,160,104)+dT(112,92,112,116,1.3)+dT(120,98,120,110,3)+`<circle cx="160" cy="104" r="2.2"/><circle cx="184" cy="104" r="2.2"/>`+(dong?dT(160,104,184,104,1.6):dT(160,104,181,93,1.6))+dT(184,104,208,104);
  s+=nX(140,20,nh[0],nG)+nX(240,46,nh[1],nG)+nX(116,132,nh[2],nG)+nX(172,124,nh[3],nG);
  return svgH(270,138,'Sơ đồ nam châm điện đơn giản',s);
}
/* Cân đồng hồ: giới hạn đo m, độ chia nhỏ nhất c, ghi số mỗi q, kim chỉ v */
function hinhCDH(m,c,q,v,u='kg'){
  const x=80,y=82,R=58,P=(t,r)=>{const g=2*Math.PI*t/m;return[x+r*Math.sin(g),y-r*Math.cos(g)]};let s=`<path d="M40,16 H120 M80,16 V24" stroke="#000" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${R}" fill="#fff" stroke="#000" stroke-width="1.6"/>`;
  const n=Math.round(m/c),k=Math.round(q/c);for(let i=0;i<n;i++){const to=i%k===0,[a,b]=P(i*c,R),[d,e]=P(i*c,R-(to?9:5));s+=dT(a,b,d,e,to?1.4:.7);if(to){const [f,g]=P(i*c,R-17);s+=nX(f,g+4,so(i*c),nG+' style="font-size:10.5px"')}}
  const [a,b]=P(v,R-6);s+=dT(x,y,a,b,1.8)+`<circle cx="${x}" cy="${y}" r="3.4"/>`+nX(x,y+20,u,nG+' style="font-size:10.5px"');
  return svgH(160,146,'Mặt cân đồng hồ',s);
}
/* Nhiệt kế thẳng đứng từ a đến b (°C), độ chia nhỏ nhất c, ghi số mỗi q, mực chất lỏng ở v */
function hinhNKe(a,b,c,q,v){
  const n=Math.round((b-a)/c),y0=164,H=140,Y=t=>y0-H*(t-a)/(b-a);let s=`<rect x="66" y="12" width="12" height="${y0}" rx="6" fill="#fff" stroke="#000" stroke-width="1.3"/><circle cx="72" cy="182" r="11" fill="#777" stroke="#000" stroke-width="1.3"/><rect x="69" y="${Y(v).toFixed(1)}" width="6" height="${(180-Y(v)).toFixed(1)}" fill="#777"/>`;
  for(let i=0;i<=n;i++){const t=a+i*c,to=Math.abs(t/q-Math.round(t/q))<1e-6;s+=dT(82,Y(t),to?96:90,Y(t),to?1.2:.7);if(to)s+=nX(101,Y(t)+4,so(+t.toFixed(3)),'style="font-size:10.5px"')}
  return svgH(150,198,'Nhiệt kế',s+nX(100,12,'°C','style="font-size:10.5px"'));
}
/* Đồng hồ kim. L: [[giờ, phút, chú thích]] */
function hinhDHo(L){
  const w=120,W=w*L.length+10;let s='';
  L.forEach(([h,m,t],i)=>{const x=5+w*(i+.5),y=54,P=(g,r)=>[x+r*Math.sin(g*Math.PI/180),y-r*Math.cos(g*Math.PI/180)];s+=`<circle cx="${x}" cy="${y}" r="46" fill="#fff" stroke="#000" stroke-width="1.6"/>`;
    for(let k=0;k<60;k++){const [a,b]=P(k*6,46),[c,d]=P(k*6,k%5?43:40);s+=dT(a,b,c,d,k%5?.6:1.3);if(k%5===0){const [e,f]=P(k*6,32);s+=nX(e,f+4,k?k/5:12,nG+' style="font-size:10px"')}}
    const [a,b]=P(h%12*30+m/2,22),[c,d]=P(m*6,37);s+=dT(x,y,a,b,3.2)+dT(x,y,c,d,1.6)+`<circle cx="${x}" cy="${y}" r="2.6"/>`+nX(x,118,t||'',nG)});
  return svgH(W,124,'Đồng hồ',s);
}
/* Biểu diễn lực bằng mũi tên theo tỉ xích. L: [[hướng độ (0 phải, 90 lên, 180 trái, 270 xuống), số đoạn, tên]]; k: chữ ghi độ lớn của một đoạn */
function hinhBDL(L,k){
  const u=17,x=150,co=a=>L.filter(z=>z[0]===a).reduce((m,z)=>Math.max(m,z[1]),0),len=co(90)*u,y=Math.max(24,len+20),H=Math.max(y+20,y+co(270)*u+18,56);let s=`<rect x="${x-10}" y="${y-8}" width="20" height="16" fill="#ddd" stroke="#000" stroke-width="1.2"/>`;
  for(const [a,n,t] of L){s+=mT(x,y,a,n*u,'',2);const c=Math.round(Math.cos(a*Math.PI/180)),d=-Math.round(Math.sin(a*Math.PI/180));for(let i=1;i<n;i++)s+=dT(x+c*i*u-d*4,y+d*i*u-c*4,x+c*i*u+d*4,y+d*i*u+c*4,1);if(t)s+=c?nX(x+c*(n<2?u+10:n*u-4),n<2?y+4:y-9,t,nG):nX(x+9,y+d*(n*u-6)+4,t)}
  s+=dT(14,H-10,14+u,H-10,1.8)+dT(14,H-14,14,H-6)+dT(14+u,H-14,14+u,H-6)+nX(18+u,H-6,k);
  return svgH(300,H,'Biểu diễn lực theo tỉ xích',s);
}
/* Lò xo treo thẳng đứng cạnh thước (cm). L: [[chiều dài, chú thích, có vật nặng]] */
function hinhLXo(L){
  const k=6.4,m=Math.max(...L.map(z=>z[0])),n=Math.ceil((m+1)/5)*5,W=80+L.length*70,y0=14;let s=dT(20,y0,W-10,y0,2.4)+`<rect x="28" y="${y0}" width="18" height="${(n*k+4).toFixed(1)}" fill="#fff" stroke="#000" stroke-width="1"/>`;
  for(let i=0;i<=n;i++)s+=dT(46,y0+i*k,46-(i%5?5:9),y0+i*k,i%5?.6:1.2)+(i%5?'':nX(24,y0+i*k+(i?4:11),i,'text-anchor="end" style="font-size:10px"'));
  L.forEach(([l,t,v],i)=>{const x=95+i*70,q=9,e=l*k;let d=`M${x},${y0} v3`;const b=(e-6)/q;for(let j=0;j<q;j++)d+=` L${x+9},${(y0+3+b*(j+.25)).toFixed(1)} L${x-9},${(y0+3+b*(j+.75)).toFixed(1)}`;d+=` L${x},${(y0+e-3).toFixed(1)} v3`;
    s+=`<path d="${d}" fill="none" stroke="#000" stroke-width="1.3"/>`+dT(50,y0+e,x+14,y0+e,.7,' stroke-dasharray="3 3"')+(v?`<rect x="${x-11}" y="${(y0+e).toFixed(1)}" width="22" height="16" fill="#999" stroke="#000"/>`:'')+nX(x,y0+n*k+32,t,nG+' style="font-size:11px"')});
  return svgH(W,Math.ceil(y0+n*k+38),'Lò xo treo cạnh thước đo',s);
}
/* Hình dạng nhìn thấy của Mặt Trăng (phần sáng để trắng). L: [[phần sáng 0–1, tên, 1 sáng bên phải | −1 sáng bên trái]] */
function hinhTrang(L){
  const w=74,R=25;let s='';
  L.forEach(([p,t,d=1],i)=>{const x=5+w*(i+.5),y=32;s+=`<circle cx="${x}" cy="${y}" r="${R}" fill="#555" stroke="#000" stroke-width="1.2"/>`;if(p>=1)s+=`<circle cx="${x}" cy="${y}" r="${R}" fill="#fff" stroke="#000" stroke-width="1.2"/>`;else if(p>0){const q=Math.abs(1-2*p)*R,k=d>0?1:0;s+=`<path d="M${x},${y-R} A${R},${R} 0 0 ${k} ${x},${y+R} A${q.toFixed(1)},${R} 0 0 ${p<.5?1-k:k} ${x},${y-R} Z" fill="#fff" stroke="#000" stroke-width="1"/>`}s+=nX(x,y+42,t,nG)});
  return svgH(w*L.length+10,80,'Hình dạng nhìn thấy của Mặt Trăng',s);
}
/* Trái Đất được Mặt Trời chiếu sáng từ bên trái. L: [[góc (độ, 180 là phía Mặt Trời), tên]] */
function hinhND(L){
  const x=170,y=62,R=44;let s=Array.from({length:5},(_,i)=>tiaS(14,22+i*20,104,22+i*20)).join('')+`<circle cx="${x}" cy="${y}" r="${R}" fill="#fff" stroke="#000" stroke-width="1.4"/><path d="M${x},${y-R} A${R},${R} 0 0 1 ${x},${y+R} Z" fill="#888" stroke="#000" stroke-width="1"/>`;
  for(const [g,n] of L){const a=g*Math.PI/180,X=x+R*Math.cos(a),Y=y-R*Math.sin(a);s+=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3.2"/>`+nX(X+13*Math.cos(a),Y-13*Math.sin(a)+4,n,nG+' font-weight="bold"')}
  return svgH(250,130,'Trái Đất được Mặt Trời chiếu sáng',s+nX(12,14,'Ánh sáng mặt trời','style="font-size:10.5px"'));
}
/* Hệ Mặt Trời: tám hành tinh theo thứ tự từ Mặt Trời ra xa, đánh số 1 – 8 */
function hinhHMT(){
  const r=[4,6,6,5,14,12,9,9];let s=`<path d="M0,8 A48,48 0 0 1 0,92 Z" fill="#ddd" stroke="#000" stroke-width="1.2"/>`+nX(4,54,'MT','style="font-size:10px"'),x=34;
  r.forEach((k,i)=>{x+=k+7;s+=`<circle cx="${x}" cy="50" r="${k}" fill="#fff" stroke="#000" stroke-width="1.3"/>`+(i===5?`<ellipse cx="${x}" cy="50" rx="${k+6}" ry="4" fill="none" stroke="#000" stroke-width="1"/>`:'')+nX(x,86,i+1,nG);x+=k+9});
  return svgH(330,96,'Các hành tinh trong hệ Mặt Trời',s);
}
