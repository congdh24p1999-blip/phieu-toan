/* ================================================================
   Phần nền môn Sinh học, ghép sau mon-nen.js, sinh-bai.js. Hai trang dùng chung các file sinh<lớp><chữ>.js:
     sinh-hoc.html (tools/ghep-sinh.js): lớp 6 – 12;  khoa-hoc-tu-nhien.html (tools/ghep-khtn.js): lớp 6 – 9, ghép trong một khối riêng.
   Nội dung theo SGK Khoa học tự nhiên 6 – 9, Sinh học 10 – 12, bộ Kết nối tri thức với cuộc sống.
   Cách đăng kí dạng câu LT, HD, NX, BT, DB, DEM, TA: xem đầu file ../mon-nen.js. Thêm riêng cho phần Sinh (dấu chấm cuối phương án tự thêm; câu hỏi kết thúc bằng “?” thì phương án tự viết hoa):
     KP(b, hậu tố, mức, chủ đề, [[câu đúng, câu sai, giải thích], …])       kho phát biểu → câu đúng, câu sai, Đúng – Sai, đếm số phát biểu đúng (tối thiểu 5 dòng)
     CH(b, {hậu tố:[mức, [[câu hỏi, đáp án, [nhiễu…], giải thích], …]]})     kho câu hỏi cùng loại, mỗi lần lấy một câu
     PL(b, hậu tố, mức, {n:'Loài', p:'là động vật có xương sống', kp, g}, [đúng…], [sai…])   phân loại → “… nào …”, “… nào không …”, đếm
     BG(b, hậu tố, mức, {a:'câu hỏi có #', b:'câu hỏi ngược có #', c:'chủ đề', p:'# … @'}, [[A, B], …])   bảng ghép A – B → hỏi B, hỏi A, Đúng – Sai (p: câu ghép # là A, @ là B)
     DT(b, {hậu tố:[mức, dữ kiện, [[đúng, sai, giải thích] × 4 trở lên]]})  câu Đúng – Sai có tình huống
     CTL(b, {hậu tố:[mức, dữ kiện, [[câu hỏi, [[ý, điểm], …]], …]]})          tự luận 1 điểm
   ================================================================ */
let LY_G=6;
const MA_MON='s',HK1_CUOI={6:30,7:33,8:37,9:41,10:15,11:13,12:18};
const lNhom=b=>NHOM_S[LY_G].findIndex(x=>b<=x[0])+1;   /* trang Khoa học tự nhiên tính lại nhóm bài ở khtn-nen.js (khReg) */
/* viết công thức hoá học có chỉ số dưới; F1, F2 thành F có chỉ số dưới; ^ là chỉ số trên: K^+, Ca^2+, X^A, I^{A} */
/* số ở cuối phép tính: dấu ≈ chỉ khi có làm tròn */
const ganS=(v,n)=>`${Math.abs(lam(v,n)-v)<1e-9?'=':'≈'} ${so(lam(v,n))}`;
const cxS=s=>s.replace(/\^?(?<![\d.,])(14C|1[45]N)\b/g,m=>`<sup>${m.slice(-3,-1)}</sup>${m.slice(-1)}`).replace(/(?<![A-Za-z])(C6H12O6|H2O2|H2CO3|CO2|H2O|O2|N2O|N2|NH3|HNO3|H2S|SO2|CH4|NO2|H2)\b|\b(HCO3|NO3|NO2|NH4|PO4|SO4)(?=\^)|\bF[1-4]\b/g,m=>m.replace(/(\d+)/g,'<sub>$1</sub>')).replace(/\^(?:\{([^}]*)\}|(\d?[+−-]|[A-Za-z0-9]))/g,(m,a,b)=>`<sup>${(a||b).replace('-','−')}</sup>`).replace(/->/g,'→');
const VIET_CT=o=>{if(typeof o==='string')return o.split(/(<svg[\s\S]*?<\/svg>)/).map((p,i)=>i%2?p:cxS(p)).join('');if(Array.isArray(o))return o.map(VIET_CT);if(o&&typeof o==='object'&&Object.getPrototypeOf(o)===Object.prototype){for(const k in o)if(typeof o[k]!=='function'&&k!=='kind'&&k!=='unit')o[k]=VIET_CT(o[k])}return o};
const chamS=s=>/[.?!…]$|<\/svg><\/div>$/.test(s)?s:s+'.',paS=(q,x)=>chamS(/\?$/.test(q)?hoa1(x):x);
const muc=lv=>[].concat(lv);
function CH(b,o){for(const [suf,[lv,L]] of Object.entries(o))lreg('nlc',b,suf,lv,r=>{const [q,a,w,s]=r.pick(L);return mkTxt(r,{stem:q,correct:paS(q,a),wrongs:r.shuffle(w).map(x=>paS(q,x)),sol:chamS(s||a)})})}
function KP(b,suf,lv,cd,P){LT(b,suf,lv,cd,P);const n0=Object.keys(T.tln).length;DEM(b,suf+'m',lv,cd,P);const t=T.tln[`s${LY_G}-${[].concat(b)[0]}-${suf}m`];t.grp=`s${LY_G}-${[].concat(b)[0]}-${suf}`}
function PL(b,suf,lv,o,D,S){
  const id=`s${LY_G}-${[].concat(b)[0]}-${suf}`,n=o.n||'Sinh vật',nt=n.charAt(0).toLowerCase()+n.slice(1),L=muc(lv),p=o.p,kp=o.kp||(/^là /.test(p)?'<b>không</b> phải '+p:'<b>không</b> '+p),g=o.g?chamS(o.g)+' ':'';
  const C=x=>x.join(x.some(d=>/, /.test(d)||d.length>26)?'; ':', ');
  if(S.length>2)lreg('nlc',b,suf,L[0],r=>{const d=r.pick(D);return mkTxt(r,{stem:`${n} nào sau đây ${p}?`,correct:chamS(hoa1(d)),wrongs:r.shuffle(S).map(x=>chamS(hoa1(x))),sol:`${g}${n} thoả mãn: ${d}.`})},id);
  if(D.length>2)lreg('nlc',b,suf+'k',L[0],r=>{const d=r.pick(S);return mkTxt(r,{stem:`${n} nào sau đây ${kp}?`,correct:chamS(hoa1(d)),wrongs:r.shuffle(D).map(x=>chamS(hoa1(x))),sol:`${g}${n} cần tìm: ${d}.`})},id);
  if(D.length+S.length>5)lreg('tln',b,suf+'t',L[1]||L[0],r=>{const k=r.int(Math.max(1,6-S.length),Math.min(D.length,5)),x=r.shuffle(D).slice(0,k),A=r.shuffle([...x,...r.shuffle(S).slice(0,6-k)]);
    return{kind:'tln',stem:`Cho các ${nt} sau: ${C(A)}. Có bao nhiêu ${nt} ${p}?`,ans:k,unit:'',sol:`${g}Các ${nt} thoả mãn: ${C(A.filter(y=>x.includes(y)))}.`}},id);
}
function BG(b,suf,lv,o,R){
  if(R.length<4)throw new Error(`Bảng ghép s${LY_G}-${b}-${suf} cần ít nhất 4 dòng`);
  const id=`s${LY_G}-${[].concat(b)[0]}-${suf}`,L=muc(lv),kt=(q,x)=>hoa1(q.split('#').join(x)),gt=([a,c])=>o.p?hoa1(chamS(o.p.replace('#',a).replace('@',c))):`${hoa1(a)}: ${chamS(c)}`,khac=(c,k)=>[...new Set(R.filter(x=>x[k]!==c[k]).map(x=>x[1-k]))].filter(x=>x!==c[1-k]&&!R.some(y=>y[k]===c[k]&&y[1-k]===x));
  if(o.a&&new Set(R.map(x=>x[1])).size>3)lreg('nlc',b,suf+'a',L[0],r=>{const c=r.pick(R),q=kt(o.a,c[0]);return mkTxt(r,{stem:q,correct:paS(q,c[1]),wrongs:r.shuffle(khac(c,0)).map(x=>paS(q,x)),sol:gt(c)})},id);
  if(o.b)lreg('nlc',b,suf+'b',L[0],r=>{const c=r.pick(R),q=kt(o.b,c[1]);return mkTxt(r,{stem:q,correct:paS(q,c[0]),wrongs:r.shuffle(khac(c,1)).map(x=>paS(q,x)),sol:gt(c)})},id);
  if(o.p)lreg('ds',b,suf+'c',L[1]||L[0],r=>mkDS(r,{stem:`Xét tính đúng, sai của các phát biểu sau về ${o.c}:`,items:r.shuffle(R).slice(0,4).map(c=>{const s=r.pick(khac(c,0)),v=x=>hoa1(chamS(o.p.replace('#',c[0]).replace('@',x)));return{t:v(c[1]),f:v(s),why:gt(c)}})}),id);
}
function DT(b,o){for(const [suf,[lv,d,P]] of Object.entries(o))lreg('ds',b,suf,lv,r=>mkDS(r,{stem:`${d} Xét tính đúng, sai của các phát biểu sau:`,items:(P.length>4?r.shuffle(P).slice(0,4):P).map(([t,f,why])=>({t,f,why}))}))}
function CTL(b,o){for(const [suf,[lv,d,p]] of Object.entries(o)){const t=p.flatMap(x=>x[1]).reduce((a,x)=>a+x[1],0);if(Math.abs(t-1)>1e-9)throw new Error(`Tự luận s${LY_G}-${b}-${suf}: tổng ${t} điểm`);TA(b,{[suf]:[lv,()=>({d,p})]})}}
