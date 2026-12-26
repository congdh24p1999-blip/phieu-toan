/* Kiểm tra đáp án phần trắc nghiệm (nhiều lựa chọn, đúng/sai, trả lời ngắn) của mọi dạng câu, độc lập với hàm chk() của dạng.
   Thêm 12/2026 sau phản ánh "có câu trắc nghiệm lớp 7 đáp án sai". Mỗi dạng được sinh N lần (mặc định 150) và kiểm tra:
   1. Nhiều lựa chọn: không có phương án nhiễu cùng giá trị với đáp án (tính lại giá trị các phương án là số: phân số,
      hỗn số, số thập phân vô hạn tuần hoàn 0,8(3), căn, lũy thừa…). Ví dụ lỗi đã gặp: 0,83(3) và 0,8(3) cùng là 5/6;
      6/4 và 9/6; 2·2·3·5 và 2²·3·5; 5.625 lít (dấu chấm đọc thành 5625) và 5625 lít.
   2. Nhất quán: cùng một đề (kể cả hình vẽ) và cùng một phương án/ý thì lúc nào cũng cùng kết luận đúng/sai; trả lời ngắn
      cùng đề thì cùng đáp số. Bắt được các lỗi đáp án phụ thuộc vào thứ khác ngoài số liệu hiện trên đề
      (vd đề ghi 0,03 nhưng tính với 0,025; ý "điểm (−1; 3) thuộc đồ thị" lúc Đ lúc S).
   3. Số bị làm tròn khi hiện: fmt() chỉ giữ 2 chữ số thập phân. Nếu một số có nhiều chữ số hơn bị làm tròn rồi hiện trong
      đề, trong phương án đúng hay trong ý đúng của câu đúng/sai (không kèm "≈", "xấp xỉ", "khoảng") thì đề và đáp án lệch nhau.
   4. Đáp số trả lời ngắn hiện trên bảng đáp án (fmtAns) phải đúng bằng đáp số dùng để chấm.
   5. Không có số thập phân viết kiểu máy tính (2.5, 50.00000000000023) trong đề, phương án, ý đúng/sai.
   Chạy: node tools/kiem-tra-dap-an.js [N] [lớp]   (sau src/build.sh). Thoát mã 1 nếu có lỗi. PHAN=2/4: chỉ kiểm phần 2 trong 4 phần. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src',process.env.CORE||'core.js'),'utf8')+';globalThis.__a={T,RNG,fmt,fmtAns};');
const {T,RNG,fmtAns}=globalThis.__a,N=+process.argv[2]||150,ONLY=process.argv[3],[PI,PN]=(process.env.PHAN||'1/1').split('/').map(Number);
const fmt0=globalThis.__a.fmt;
/* Các dạng cố ý có phương án cùng giá trị nhưng khác cách viết: bài quy tròn (7,590 khác 7,59 vì cho biết độ chính xác),
   bài hỏi cách viết (phân tích ra thừa số nguyên tố: 2·45 không phải; kí hiệu khoa học: 51·10⁵ không đúng dạng a·10ᵐ) */
const SAME_VALUE_OK=new Set(['k10-12-prec','k10-12-round','m6g-30-dec','m6f-10-fix','k11p-18-sci',
  /* lớp 2: chọn đơn vị đo phù hợp (3 m, 3 km, 3 cm); hỏi cách viết thành phép nhân, không hỏi giá trị */
  'th2-57-uoc','th2-37-sai',
  /* lớp 3 – 5: chọn đơn vị đo phù hợp (50 g, 50 kg); kí hiệu đơn vị; hỏi dạng viết: phân số tối giản, phân số thập phân */
  'th3-30-vat','th3-31-vat','th3-51-doc','th4-7-ki','th4-17-vat','th5-15-vat','th5-46-chon','th5-47-chon','th4-56-tg','th5-4-la']);

/* ---- HTML → chữ thường; phân số giữ ngoặc để tính ---- */
function plain(h,forEval){
  /* hình vẽ: thay bằng mã băm để phương án là hình khác nhau thì chữ cũng khác nhau */
  let s=String(h==null?'':h).replace(/<svg[\s\S]*?<\/svg>/g,m=>{if(forEval)return ' ';let x=5381;for(let i=0;i<m.length;i++)x=(x*33^m.charCodeAt(i))>>>0;return ' [hình '+x.toString(36)+'] '});
  s=s.replace(/<span class="fr"><span>([\s\S]*?)<\/span><span>([\s\S]*?)<\/span><\/span>/g,forEval?'(($1)/($2))':'[$1]/[$2]');
  if(forEval)s=s.replace(/(\d)\(\(/g,'$1+(('); /* hỗn số 3 2/5 */
  return s.replace(/<sup>([\s\S]*?)<\/sup>/g,'^($1)').replace(/<sub>([\s\S]*?)<\/sub>/g,'_$1').replace(/<\/?[a-zA-Z][^>]*>/g,'')
    .replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
}
/* ---- máy tính nhỏ: số kiểu Việt Nam (dấu phẩy thập phân), 0,8(3), + − · : / ^ √ |…| ---- */
function evalNum(src){
  const s=src.replace(/−/g,'-').replace(/×/g,'·');const tk=[];let i=0;
  while(i<s.length){const c=s[i];if(c===' '){i++;continue}
    let m=s.slice(i).match(/^(\d+),(\d*)\((\d+)\)/);
    if(m){const b=m[2],p=m[3];tk.push(+m[1]+(b?+('0.'+b):0)+(+p)/(10**b.length*(10**p.length-1)));i+=m[0].length;continue}
    m=s.slice(i).match(/^\d+(,\d+)?/);if(m){tk.push(+m[0].replace(',','.'));i+=m[0].length;continue}
    if('+-·:/^()|√'.includes(c)){tk.push(c);i++;continue}
    if(c==='π'){tk.push(Math.PI);i++;continue}
    return NaN}
  let p=0,abs=0;const pk=()=>tk[p];
  const E=()=>{let v=Tm();while(pk()==='+'||pk()==='-'){const o=tk[p++],w=Tm();v=o==='+'?v+w:v-w}return v};
  const Tm=()=>{let v=U();for(;;){const k=pk();if(k==='·'||k===':'||k==='/'){p++;const w=U();v=k==='·'?v*w:v/w}else if(typeof k==='number'||k==='('||k==='√'||(k==='|'&&!abs))v*=U();else break}return v};
  const U=()=>pk()==='-'?(p++,-U()):pk()==='+'?(p++,U()):Pw();
  const Pw=()=>{const b=A();if(pk()==='^'){p++;return b**U()}return b};
  const A=()=>{const k=tk[p++];if(typeof k==='number')return k;if(k==='('){const v=E();if(tk[p++]!==')')throw 0;return v}
    if(k==='√')return Math.sqrt(Pw());if(k==='|'){abs++;const v=E();abs--;if(tk[p++]!=='|')throw 0;return Math.abs(v)}throw 0};
  try{const v=E();return p===tk.length&&Number.isFinite(v)?v:NaN}catch(e){return NaN}
}
const UNIT=/\s*(%|°C|°|(?:c|d|m|k)?m[²³]?|kg|g|tấn|lít|ml|nghìn đồng|triệu đồng|đồng|giờ|phút|giây|km\/h|m\/s|học sinh|người|quyển|cái|viên|bạn|lần|ngày|năm|tháng|tuổi|sản phẩm|chiếc|quả|con)\.?$/;
const optVal=(o,pre)=>{let s=plain(o,true).replace(/\.$/,'');if(pre){if(!s.startsWith(pre))return NaN;s=s.slice(pre.length)}
  s=s.replace(UNIT,'').trim();if(/\d \d|\d\.\d/.test(s))return NaN;return evalNum(s)};
const same=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(Math.abs(a),Math.abs(b),1e-300);

const errs=new Map();const bad=(id,k,ex)=>{const key=id+' | '+k;if(!errs.has(key))errs.set(key,{n:0,ex});errs.get(key).n++};
/* ghi lại chuỗi do fmt làm tròn (bỏ qua chuỗi số nguyên và chuỗi mà fmt cũng sinh ra từ một số đúng bằng nó) */
let hidden=[],exact=new Set();globalThis.fmt=function(n){const s=fmt0(n);if(typeof n==='number'&&Number.isFinite(n)&&!Number.isInteger(n)&&Math.abs(Math.round(n*100)/100-n)>1e-9){if(/,/.test(s))hidden.push(s)}else exact.add(s);return s};
const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const shows=(txt,s)=>new RegExp(`(?<![\\d,.]|≈ |xấp xỉ |khoảng |gần bằng )${esc(s)}(?![\\d]|,\\d)`).test(txt);
const svgOf=h=>(String(h).match(/<svg[\s\S]*?<\/svg>/g)||[]).join('');
let cnt=0,stt=0;
for(const kind of ['nlc','ds','tln'])for(const id in T[kind]){const t=T[kind][id];if(ONLY&&String(t.g||8)!==ONLY||stt++%PN!==PI-1)continue;cnt++;
  const seen=new Map();
  for(let s=1;s<=N;s++){hidden=[];exact=new Set();let q;try{q=t.gen(new RNG('da'+s))}catch(e){continue}
    const stem=plain(q.stem),key=String(q.stem)+(kind==='nlc'?'\u0001'+[...q.opts].sort().join('\u0003'):'');
    const vis=kind==='nlc'?[q.stem,q.opts[q.ans]]:kind==='ds'?[q.stem,...q.items.filter(i=>i.truth).map(i=>i.text)]:[q.stem];
    const all=kind==='nlc'?[q.stem,...q.opts]:kind==='ds'?[q.stem,...q.items.map(i=>i.text)]:[q.stem];
    /* 5 */ const raw=all.map(x=>plain(x)).join(' ¦ ');
    if(/\d\.\d{1,2}(?!\d)|[.,]\d*[1-9]0{6,}[1-9]|[1-9][.,]0{6,}[1-9]|\d[.,]\d*9{6,}/.test(raw.replace(/\d+\.\d+\.\d+|_\d+/g,'')))bad(id,'số viết kiểu máy tính (dấu chấm thập phân hoặc quá nhiều chữ số)',raw.slice(0,200));
    /* 3 */ if(hidden.length){const V=vis.map(x=>plain(x)).join(' ¦ ');const h=hidden.filter(x=>!exact.has(x)&&shows(V,x));if(h.length)bad(id,'số bị làm tròn hiện trong đề/đáp án: '+h[0],V.slice(0,200))}
    if(kind==='nlc'){
      /* 1 */ if(!SAME_VALUE_OK.has(id)){const ps=q.opts.map(o=>plain(o,true).match(/^([a-zA-Z]\s*=\s*)/));const pre=ps.every(m=>m&&m[1]===ps[0][1])?ps[0][1]:'';
        /* Sinh học: 3 : 3 : 1 : 1 là tỉ lệ kiểu hình, không phải phép chia */ const TL=/sinh|khtn/.test(process.env.CORE||''),v=q.opts.map(o=>TL&&/^\s*\d+(\s*:\s*\d+){2,}\s*\.?$/.test(plain(o))?NaN:optVal(o,pre));
        if(Number.isFinite(v[q.ans])&&v.some((x,j)=>j!==q.ans&&Number.isFinite(x)&&same(x,v[q.ans])))bad(id,'phương án nhiễu cùng giá trị với đáp án',stem.slice(0,120)+' || '+q.opts.map((o,j)=>(j===q.ans?'*':'')+plain(o)).join(' | '))}
      /* 2 */ q.opts.forEach((o,j)=>{const k2=key+'\u0002'+plain(o),v=j===q.ans;if(seen.has(k2)&&seen.get(k2)!==v)bad(id,'cùng đề, cùng phương án mà lúc đúng lúc sai',stem.slice(0,150)+' || '+plain(o));seen.set(k2,v)});
    }else if(kind==='ds'){
      q.items.forEach(it=>{const k2=key+'\u0002'+plain(it.text),v=!!it.truth;if(seen.has(k2)&&seen.get(k2)!==v)bad(id,'cùng đề, cùng ý mà lúc Đ lúc S',stem.slice(0,150)+' || '+plain(it.text));seen.set(k2,v)});
    }else{
      const a=String(q.ans);if(seen.has(key)&&seen.get(key)!==a)bad(id,'cùng đề mà khác đáp số',stem.slice(0,150)+` || ${seen.get(key)} / ${a}`);seen.set(key,a);
      /* 4 */ const back=+fmtAns(q.ans).replace(/−/g,'-').replace(',','.');if(!(Math.abs(back-q.ans)<1e-9))bad(id,`bảng đáp án hiện ${fmtAns(q.ans)} khác đáp số ${q.ans}`,stem.slice(0,150));
    }
  }
}
let tot=0;for(const [k,e] of errs){tot+=e.n;console.log(`LỖI ${k} (${e.n}/${N}) :: ${e.ex}`)}
console.log(`Đã kiểm tra đáp án ${cnt} dạng × ${N} lần: ${errs.size} dạng có lỗi`);process.exit(errs.size?1:0);
