/* ================================================================
   Nền dùng chung cho các trang môn khác Toán (vat-li.html, hoa-hoc.html): viết số, đăng kí dạng câu, khung hình SVG.
   Ghép sau core1.js, core2.js, trước file nền của môn (ly/ly-nen.js, hoa/hoa-nen.js), xem tools/ghep-mon.js.
   File nền của môn phải khai báo: MA_MON (chữ đầu mã dạng: l, h), LY_G (lớp của các dạng đang đăng kí), lNhom (bài → nhóm bài), HK1_CUOI (bài cuối học kì I theo lớp).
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
/* ---- Phần của môn Toán mà bộ máy chung nhắc tới nhưng các trang môn khác không dùng ---- */
const TH_KI={},TH_KIT={},TH_CHU={},TH_CHB={},TH_DE={},thKhung=()=>({}),thCh=()=>1,thHK=()=>1;
const LES_CH_END={},chMaTran=q=>q.ch;

/* ---- Viết số, đơn vị, biểu thức ---- */
const so=x=>{const t=+(+x).toPrecision(9);let s=String(Math.abs(t));if(/e/.test(s))s=Math.abs(t).toFixed(12).replace(/0+$/,'').replace(/\.$/,'');return(t<0?MINUS:'')+s.replace('.',',').replace(/^\d{4,}/,m=>m.replace(/\B(?=(\d{3})+$)/g,'&nbsp;'))};
const lam=(x,n)=>{const p=10**n;return Math.round((x+Number.EPSILON*Math.sign(x))*p)/p};
const mu10=(a,n)=>`${a===1?'':so(a)+'·'}10${sup(n<0?MINUS+(-n):n)}`;
const gan=(a,b,e=1e-6)=>Math.abs(a-b)<=e*Math.max(1e-12,Math.abs(a),Math.abs(b));
const hoa1=s=>/^(pH|[mrt]RNA)\b/.test(s)?s:s.charAt(0).toUpperCase()+s.slice(1);
const DV=(x,u)=>so(x)+(u?(u==='°'||u==='%'||u[0]==='·'?'':' ')+u:'');
const sub=s=>`<sub>${s}</sub>`;
const mu=n=>'10'+sup(n<0?MINUS+(-n):n);
/* tích Descartes của các danh sách; ng4: số viết gọn không quá 4 kí tự (vừa ô trả lời ngắn) */
const tich=(...L)=>L.reduce((a,l)=>a.flatMap(x=>l.map(y=>[...x,y])),[[]]);
const ng4=x=>{const s=String(+Math.abs(x).toPrecision(9));return s.length<=4&&!/e/.test(s)&&x!==0};
const tk=(...x)=>x.every(ng4);
const svgH=(W,H,ten,s)=>`<div class="figure"><svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${ten}">${s}</svg></div>`;

const TRON=['hàng đơn vị','hàng phần mười','hàng phần trăm','hàng phần nghìn'];
/* ---- Đăng kí ---- */
function lreg(kind,b,suf,lv,gen,grp,ex){
  const les=typeof BAI==='function'?BAI(b):[].concat(b); /* BAI: môn Hoá thêm bài ôn tập chương */
  const ma=`${MA_MON}${LY_G}-${les[0]}-${suf}`;if(T[kind][ma])throw new Error(`Mã dạng trùng: ${kind} ${ma} (dạng khai báo sau sẽ đè mất dạng trước)`);
  reg(kind,ma,lNhom(les[0]),lv,typeof VIET_CT==='function'?r=>VIET_CT(gen(r)):gen /* VIET_CT: đổi cách viết công thức hoá học sang HTML */,{g:LY_G,les,hk:les[0]>HK1_CUOI[LY_G]?2:1,gw:true,grp:grp||ma,...(kind==='tl'?{role:'a'}:{}),...(ex||{})});
}
/* nhiễu dạng số: lấy theo thứ tự, bỏ giá trị trùng hoặc quá sát đáp số, thiếu thì thêm bội của đáp số */
function lNhieu(r,a,w,am,tr){
  /* Sinh học: đáp số là số đếm thì nhiễu giữ đúng số nguyên, được phép chỉ lệch đáp số vài đơn vị (số bộ ba, số nhiễm sắc thể…) */
  const dem=MA_MON==='s'&&Number.isInteger(a),out=[],g3=x=>dem&&Number.isInteger(+x.toPrecision(9))?+x.toPrecision(9):tr!=null?lam(x,tr):+x.toPrecision(3),sat=(x,y)=>dem&&Number.isInteger(x)&&Number.isInteger(y)?x===y:gan(x,y,.02),ok=x=>Number.isFinite(x)&&(am||x>0)&&!sat(x,a)&&!out.some(y=>sat(x,y));
  for(const x of r.shuffle(w||[]).map(g3))if(out.length<3&&ok(x))out.push(x);
  for(const x of r.shuffle([2*a,a/2,1.5*a,4*a,a/4,3*a,2.5*a]).map(g3))if(out.length<3&&ok(x)&&(!dem||Number.isInteger(x)||a<4))out.push(x);
  return out;
}
/* Phiếu trả lời chỉ có 4 ô (kể cả dấu phẩy, dấu trừ): sinh lại đến khi đáp số vừa 4 ô, không được thì làm tròn thêm và ghi rõ trong lời giải */
function vua4(sinh){
  const vua=x=>ng4(x)&&(x>=0||String(x).length<=4),kt=q=>vua(q.tr!=null?lam(q.a,q.tr):+q.a.toPrecision(9));let q=sinh();
  for(let i=0;i<8&&!kt(q);i++)q=sinh();
  for(let i=0;i<60&&!kt(q);i++){const k=3-String(Math.trunc(Math.abs(q.a))).length-(q.a<0?1:0),t=Math.max(k,0);if(vua(lam(q.a,t))){q.s+=` Làm tròn đến ${TRON[t]}: ${so(lam(q.a,t))}.`;q.tr=t;break}q=sinh()}
  return q;
}
function BT(b,o){
  for(const [suf,[lv,f,only]] of Object.entries(o)){
    const L=[].concat(lv),id=`${MA_MON}${LY_G}-${[].concat(b)[0]}-${suf}`,f0=r=>{const q=f(r);if(q.tr!=null&&gan(lam(q.a,q.tr),q.a))q.tr=null;return q}; /* đáp số vừa khít thì không nhắc làm tròn */
    if(only!=='tln')lreg('nlc',b,suf,L[0],r=>{const q=f0(r),a=q.tr!=null?lam(q.a,q.tr):q.a,w=lNhieu(r,a,q.w,q.am,q.tr);
      const all=[a,...w].sort((x,y)=>x-y);
      return{kind:'nlc',stem:`${q.d} ${q.nq||hoa1(q.h)+(q.tr!=null?' xấp xỉ bằng':' là')}`,opts:all.map(x=>DV(x,q.u)),ans:all.indexOf(a),fixed:true,sol:q.s,chk:q.k}},id);
    if(only!=='nlc')lreg('tln',b,suf+'t',L[1]||L[0],r=>{const q=MA_MON==='h'?vua4(()=>f0(r)):f0(r),a=q.tr!=null?lam(q.a,q.tr):+q.a.toPrecision(9);
      return{kind:'tln',stem:`${q.d} ${/^thì /.test(q.h)?q.h:hoa1(q.h)} ${/bằng$/.test(q.h)?'là':'bằng'} bao nhiêu${q.u?' '+(q.u==='°'?'độ':q.u==='%'?'phần trăm':q.u):''}?${q.tr!=null?` (Làm tròn kết quả đến ${TRON[q.tr]}.)`:''}`,ans:a,unit:q.u||'',sol:q.s,chk:q.k}},id);
  }
}
function NX(b,o){for(const [suf,[lv,f]] of Object.entries(o))lreg('nlc',b,suf,lv,r=>{const q=f(r);return mkTxt(r,{stem:q.q,correct:q.a,wrongs:q.w,sol:q.s,chk:q.k})})}
function HD(b,o){for(const [suf,[lv,q,a,w,s]] of Object.entries(o))lreg('nlc',b,suf,lv,r=>mkTxt(r,{stem:q,correct:a,wrongs:r.shuffle(w),sol:s}))}
function LT(b,suf,lv,cd,P){
  const id=`${MA_MON}${LY_G}-${[].concat(b)[0]}-${suf}`;
  lreg('nlc',b,suf+'d',lv,r=>{const L=r.shuffle(P);return mkTxt(r,{stem:`Phát biểu nào sau đây về ${cd} là <b>đúng</b>?`,correct:L[0][0],wrongs:L.slice(1).map(p=>p[1]),sol:L[0][2]})},id);
  lreg('nlc',b,suf+'s',lv,r=>{const L=r.shuffle(P);return mkTxt(r,{stem:`Phát biểu nào sau đây về ${cd} là <b>sai</b>?`,correct:L[0][1],wrongs:L.slice(1).map(p=>p[0]),sol:L[0][2]})},id);
  lreg('ds',b,suf+'ds',lv,r=>mkDS(r,{stem:`Xét tính đúng, sai của các phát biểu sau về ${cd}:`,items:r.shuffle(P).slice(0,4).map(([t,f,why])=>({t,f,why}))}),id,{lt:true}); /* lt: chỉ gồm phát biểu lí thuyết rời */
}
/* Trả lời ngắn cho bài nặng lí thuyết: đếm số phát biểu đúng trong 5 phát biểu (P như LT) */
function DEM(b,suf,lv,cd,P){lreg('tln',b,suf,lv,r=>{const L=r.shuffle(P).slice(0,5),n=r.int(1,4),D=r.shuffle([0,1,2,3,4]).slice(0,n);
  return{kind:'tln',stem:`Cho các phát biểu sau về ${cd}:${L.map((p,i)=>`<br>${i+1}. ${p[D.includes(i)?0:1]}`).join('')}<br>Có bao nhiêu phát biểu đúng?`,ans:n,unit:'',sol:`Các phát biểu đúng: ${D.slice().sort().map(i=>i+1).join(', ')}. ${L.map((p,i)=>D.includes(i)?'':`Phát biểu ${i+1} sai: ${p[2]}`).filter(Boolean).join(' ')}`}},undefined,{lt:true})}
function DB(b,o){for(const [suf,[lv,f]] of Object.entries(o))lreg('ds',b,suf,lv,r=>{const q=f(r);
  return mkDS(r,{stem:`${q.d} Xét tính đúng, sai của các phát biểu sau:`,items:q.i.map(([t,f2,why,whyF])=>({t,f:f2,why,whyF})),chk:q.k})})}
function TA(b,o){for(const [suf,[lv,f]] of Object.entries(o))lreg('tl',b,suf,lv,r=>{const q=f(r),n=q.p.length;
  return{kind:'tl',title:'Tự luận',parts:q.p.map(([h,st],i)=>({pts:+st.reduce((a,s)=>a+s[1],0).toFixed(3),html:(i===0?q.d+(n>1?'<br>':' '):'')+h})),sol:q.p.map(p=>stepsHTML(p[1])),chk:q.k}})}
