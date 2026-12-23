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
     TA(b, {hậu tố:[mức, r=>({d, p:[[câu hỏi, [[bước, điểm], …]], …], k})]}) tự luận 1 điểm
   ================================================================ */
/* ---- Phần của môn Toán mà bộ máy chung nhắc tới nhưng trang Vật lí không dùng ---- */
const TH_KI={},TH_KIT={},TH_CHU={},TH_CHB={},TH_DE={},thKhung=()=>({}),thCh=()=>1,thHK=()=>1;
const LES_CH_END={},chMaTran=q=>q.ch;

/* ---- Tên bài, nhóm bài (SGK Vật lí 11, Kết nối tri thức với cuộc sống) ---- */
const LESSON_TITLES={11:{1:'Dao động điều hoà',2:'Mô tả dao động điều hoà',3:'Vận tốc, gia tốc trong dao động điều hoà',4:'Bài tập về dao động điều hoà',
  5:'Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà',6:'Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng',7:'Bài tập về sự chuyển hoá năng lượng trong dao động điều hoà',
  8:'Mô tả sóng',9:'Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ',10:'Thực hành: Đo tần số của sóng âm',11:'Sóng điện từ',12:'Giao thoa sóng',13:'Sóng dừng',14:'Bài tập về sóng',15:'Thực hành: Đo tốc độ truyền âm',
  16:'Lực tương tác giữa hai điện tích',17:'Khái niệm điện trường',18:'Điện trường đều',19:'Thế năng điện',20:'Điện thế',21:'Tụ điện',
  22:'Cường độ dòng điện',23:'Điện trở. Định luật Ohm',24:'Nguồn điện',25:'Năng lượng và công suất điện',26:'Thực hành: Đo suất điện động và điện trở trong của pin điện hoá'}};
/* Mỗi chương chia hai nhóm bài để đề phủ đều nội dung */
const CHL={1:'Chương I. Dao động (Bài 1 – 4)',2:'Chương I. Dao động (Bài 5 – 7)',3:'Chương II. Sóng (Bài 8 – 11)',4:'Chương II. Sóng (Bài 12 – 15)',
  5:'Chương III. Điện trường (Bài 16 – 18)',6:'Chương III. Điện trường (Bài 19 – 21)',7:'Chương IV. Dòng điện. Mạch điện (Bài 22 – 24)',8:'Chương IV. Dòng điện. Mạch điện (Bài 25 – 26)'};
const lNhom=b=>b<=4?1:b<=7?2:b<=11?3:b<=15?4:b<=18?5:b<=21?6:b<=24?7:8;

/* ---- Viết số, đơn vị, biểu thức ---- */
const so=x=>{const t=+(+x).toPrecision(9);let s=String(Math.abs(t));if(/e/.test(s))s=Math.abs(t).toFixed(12).replace(/0+$/,'').replace(/\.$/,'');return(t<0?MINUS:'')+s.replace('.',',').replace(/^(\d+)(\d{3})(?=,|$)/,'$1&nbsp;$2')};
const lam=(x,n)=>{const p=10**n;return Math.round((x+Number.EPSILON*Math.sign(x))*p)/p};
const mu10=(a,n)=>`${a===1?'':so(a)+'·'}10${sup(n<0?MINUS+(-n):n)}`;
const gan=(a,b,e=1e-6)=>Math.abs(a-b)<=e*Math.max(1e-12,Math.abs(a),Math.abs(b));
const hoa1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const DV=(x,u)=>so(x)+(u?(u==='°'||u==='%'?'':' ')+u:'');
const sub=s=>`<sub>${s}</sub>`;
const PI='π',OM=I('ω'),LA=I('λ'),PH=I('φ');
/* k·π: 1 → π; 4 → 4π; 0,5 → π/2 */
const kpi=k=>{const n=Math.abs(k),g=k<0?MINUS:'';for(const d of[1,2,3,4,5,6,8,9,12])if(gan(n*d,Math.round(n*d))){const m=Math.round(n*d);if(!m)return'0';const t=(m===1?'':m)+PI;return g+(d===1?t:fr(t,d))}return g+so(n)+PI};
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
  reg(kind,`l11-${les[0]}-${suf}`,lNhom(les[0]),lv,gen,{g:11,les,hk:les[0]>15?2:1,gw:true,grp:grp||`l11-${les[0]}-${suf}`,...(kind==='tl'?{role:'a'}:{}),...(ex||{})});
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
    const L=[].concat(lv),id=`l11-${[].concat(b)[0]}-${suf}`,f0=r=>{const q=f(r);if(q.tr!=null&&gan(lam(q.a,q.tr),q.a))q.tr=null;return q}; /* đáp số vừa khít thì không nhắc làm tròn */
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
  const id=`l11-${[].concat(b)[0]}-${suf}`;
  lreg('nlc',b,suf+'d',lv,r=>{const L=r.shuffle(P);return mkTxt(r,{stem:`Phát biểu nào sau đây về ${cd} là <b>đúng</b>?`,correct:L[0][0],wrongs:L.slice(1).map(p=>p[1]),sol:L[0][2]})},id);
  lreg('nlc',b,suf+'s',lv,r=>{const L=r.shuffle(P);return mkTxt(r,{stem:`Phát biểu nào sau đây về ${cd} là <b>sai</b>?`,correct:L[0][1],wrongs:L.slice(1).map(p=>p[0]),sol:L[0][2]})},id);
  lreg('ds',b,suf+'ds',lv,r=>mkDS(r,{stem:`Xét tính đúng, sai của các phát biểu sau về ${cd}:`,items:r.shuffle(P).slice(0,4).map(([t,f,why])=>({t,f,why}))}),id);
}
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
/* Điện tích, điểm trên một đường thẳng. P: [[vị trí 0–1, tên, dấu +1/−1 hoặc 0 (điểm)]], kc: [[từ, đến, chữ]] */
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
