/* Kiểm tra câu hỏi của các trang bài học: node tools/kiem-tra-hoc.js [số lần, mặc định 400] [đầu tên file, vd toan-7]
   Mọi dạng chấm máy có trong bài: sinh được câu, tự kiểm (chk) đúng, phương án không trùng, lời giải từng bước không có chữ lạ
   và nhắc tới đáp số; dạng riêng (src/hoc/cau-*.js) phải có giai. Thoát mã 1 nếu có lỗi. */
const fs=require('fs'),path=require('path'),vm=require('vm'),SRC=path.join(__dirname,'../src'),N=+process.argv[2]||400,LOC=process.argv[3]||'';
vm.runInThisContext(fs.readFileSync(path.join(SRC,'hoc/buoc-giai.js'),'utf8'));
const {kho,chuan}=require('./hoc-kho.js');
const chu=s=>String(s).replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,'[$1/$2]').replace(/<sub>(\d+)<\/sub>/g,(m,d)=>[...d].map(c=>'₀₁₂₃₄₅₆₇₈₉'[c]).join('')).replace(/<sup>(\d+)<\/sup>/g,(m,d)=>[...d].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')).replace(/(<span class="rows"><span>.*?<\/span>)(?=<span>)/g,'$1 & ').replace(/<\/?[a-z][^<>]*>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>'),gon=s=>chu(s).replace(/&nbsp;|[\s.]/g,'').toLowerCase();
/* đáp án là câu chữ hoặc hai giá trị: lời giải diễn đạt khác nên chỉ xem bằng mắt */
const CHU=new Set(['l11-26-Udo','m8m-10-concept','m8m-11-sign','m8l-13-sign','m8l-14-sq','m8p-15-rev','m8x-18-type','m8m-18-method','m8m-18-rep','m8m-18-sample','m8x-18-valid','m8m-18-bad','m8n-26-motion','m8n-27-table','m8-7-coefs','m8-7-fnreal','m8n-30-list','m8-8-certain','m8-8-forecast','m8p-34-gg','m8-9-inv','m8-9-rcase','m8n-37-which','m8l-38-face','m8l-38-foot','c1-coef','k12-9-theory','k12k-9-prop','k12k-9-which','k12-10-cmp','k12-11-check','k12-14-icpt','k12-15-pos','k12-17-gen','k12-17-which','k12-6-box-false','k12-1-graph-ext','k12-1-rat','k12q-1-ext','k12-3-lim','k12-4-sign','k12k-4-res','k12-5-vel','k9-18-prop','k9-20-sum','k9-20-root','h9-19-giao','m9l-25-what','k9-25-list','m9l-25-coin2','k9-27-semi','k9-28-circum','k9-28-R','k9-28-pos','k9-29-which','k9-30-def','k9q-31-rot','k9p-1-model','k9p-1-axis','k9-4-prod','k9p-4-sq','k9-4-cond','k9o-5-true','k9-5-prop','m9l-5-mul','k9-6-which','k9p-7-approx','k9-11-def','k9o-11-ratio','k9q-11-prop','k9q-12-rel','k9o-13-def','k9-13-pos','k9-13-sym','k9o-13-symm','k9p-15-pizza','k9-17-pos','n9-v-mix','k9o-6-solset',
  'k10-12-rel','k10j-13-choose','k10-14-cmp','k10-15-dom','k10j-15-range','k10-15-pt','k10-16-vertex','k10-16-sign','k10-16-find','k10j-18-cond','k10-19-vec','k10j-19-axis','k10-19-par','k10-2-list','k10-20-pos','k10-20-inter','k10-21-gen','k10-21-eq','k10-22-which','k10-22-par','k10-22-find','k10j-22-ellA','k10j-26-comp','k10q-26-fav','k10-1-conv','k10-1-isprop','k10-1-neg','k10-4-which','k10-5-sign','k10-8-pgram','k10-9-decomp','k10-9-mid','k10i-1-var','k10i-7-dir','k10i-7-qty','k10i-9-k','m10x-7-equal',
  'k1-angfam','k1-sign','h4-trap-gd','h4-cheo','h4-gt-par','h4-trap-gt','k11x-13-cond','k11z-13-prop','k11z-13-prism','k11x-14-prop','k11z-14-keep','k11z-14-point','k11x-14-draw','k11z-14-shape','k11z-14-hex','k5-qn','k5-contfn','k11z-17-disc','k11z-17-sqrt','m11-6-root','k11y-2-sumprod','m11-6-domain2','k11p-20-dom','m11-6-mono','m11l-22-def','m11z-7-perpprop','m11l-23-cond','m11l-23-mid','m11-7-perp-lines','m11y-7-foot','m11z-8-indep','k1-domshift','k11p-3-osc','m11l-31-defn','m11l-31-vel','m11-9-tfun','m11-9-table','m11-9-eq','m11-9-quot','m11-9-composite','k1-eqbasic','k2-recur','k2-csc-list','k2-csc-d','k2-csc-un']),
  KHONG=new Set(['h7-3-viet','h7-7-don','s9-36-zp','s9-36-zpk','s9-37-kg','s9-37-ng','s9-37-gt','s12-8-bb','s12-8-q2','s12-9-cb','l12-23-N','l11-10-ss','l11-10-sst','l11-15-ss','l11-15-sst','l11-26-ssd','l11-26-ssdt','l11-18-lech','l11-20-ss','l11-24-I','m6g-32-sym','k6-9-sign','k6-9-digit','t6f-7-pow','t6f-16-dart','t6f-2-candy','m7i-28-check','m8-7-line2pts','t8m-8-fast','k12-1-rat','k12q-12-const','k12-14-on','k12-14-cross','k12-14-dist','t12-6-dot','k12-8-len','k12n5-8-pt','m12q-9-q1','t12-9-q','k12-9-dq','t12-9-dq','k12-3-bbt','k9-1-which','k9p-1-axis','h9-1-tinh','h9-1-he','k9-2-count','t10i-10-G','k10-11-dot','k10-20-dist','t10-21-R','k10-10-len','h10-21-dk','m11n5-3-max','t11y-9-deflim','t11l-31-avg','t11l-31-yint','m11-9-tangent','t3-med','t11y-9-quart','t11p-9-q1','t3-mode']);   /* số 0 trong đề là cố ý: 3x + 0y = 9 */
let loi=0,dang=0;const dem={},bao=m=>{loi++;const k=m.split(/[ :]/)[0];if((dem[k]=(dem[k]||0)+1)<=2)console.log('LỖI',m)};
for(const f of fs.readdirSync(path.join(SRC,'hoc')).filter(f=>/-bai-\d+\.js$/.test(f)&&f.startsWith(LOC))){const B=chuan(require(path.join(SRC,'hoc',f))),{T,RNG,fmtAns}=kho(B.mon),LY=B.mon!=='toan',HOA=['hoa','sinh'].includes(B.pm||B.mon);
  for(const id of B.dang.flatMap(d=>d.ids)){const k=['nlc','ds','tln'].find(k=>T[k][id]),t=T[k]&&T[k][id];if(!t){bao(`${f}: không có ${id}`);continue}dang++;
    const de=new Set();
    for(let i=0;i<N;i++){let q;try{q=t.gen(new RNG(`h${i}`))}catch(e){bao(`${id}: ${e.message}`);break}
      de.add(q.stem+JSON.stringify(q.items||q.opts||''));
      if(q.chk&&!q.chk())bao(`${id} #${i}: chk sai: ${chu(q.stem)}`);
      if(k==='nlc'&&new Set(q.opts.map(o=>/<svg/.test(o)?o:KHONG.has(id)?chu(o):gon(o))).size<4)bao(`${id} #${i}: phương án trùng`);
      if(k==='tln'&&!Number.isFinite(q.ans))bao(`${id} #${i}: đáp số lạ`);
      if(k==='ds')continue;
      q.giai=buocGiai(q,(B.giai||{})[id]);if(!q.giai){if(LY&&k==='nlc'&&!T.tln[id+'t'])break;if(LY&&/<br>1\. /.test(q.stem))break;if(HOA&&/ nào sau đây |^Cho các .* Có bao nhiêu /.test(chu(q.stem)))break;   /* Hoá học: câu phân loại, đếm chất */bao(`${id}: thiếu giai`);break}   /* môn khác Toán: câu lí thuyết dùng sol sẵn có */
      const g=q.giai.map(chu),all=chu(q.stem)+' '+g.join(' ');
      if(/undefined|NaN(?!O)|Infinity|null|[+−] ?0(?![,\d])(?!:)|--|−−|[+−] [+−]|(?<![\d,])1[xm](?![a-zà-ỹ])/.test(KHONG.has(id)?'':all.replace(/> 0|= 0|− 0(?= =)/g,'').replace(LY?/− 0(?=\))/g:/$^/,'').replace(HOA?/(?<=[A-Za-z\d₀-₉])[+−] (?=\+ )/g:/$^/,' ')))   /* Hoá học: điện tích ion đứng trước dấu cộng, vd RCOO− + Ca2+ */
        bao(`${id} #${i}: chữ lạ: ${all.slice(0,400)}`);
      if(HOA&&k==='nlc'&&!T.tln[id+'t'])continue;   /* đáp án là chữ, công thức: xem bằng mắt */
      const a=k==='tln'?fmtAns(q.ans):HOA?chu(q.opts[q.ans]).match(/^[+−]?[\d,\s]*/)[0]:chu(q.opts[q.ans]).replace(/ (nghìn đồng|km|cm[²³]?|m|N)$/,'');
      if(!CHU.has(id)&&!gon(g.join(' ')).includes(gon(a)))bao(`${id} #${i}: lời giải không ra đáp số ${a}: ${g[g.length-1]}`);
    }
    if(t.hoc&&de.size<Math.min(N,60)/2)bao(`${id}: chỉ có ${de.size} đề khác nhau`);
  }}
console.log(`${dang} dạng × ${N} câu, ${loi} lỗi`);process.exit(loi?1:0);
