/* Kiểm tra độ hợp lí của đề (không phải đáp án): các lỗi trình bày và số liệu mà mắt thường thấy ngay nhưng chk() không bắt.
   Thêm 12/2026 sau đợt rà tay toàn bộ 549 dạng lớp 7. Mỗi dạng sinh N lần (mặc định 60), kiểm tra trên chữ hiện ra
   (đề, phương án, ý đúng/sai, lời giải, đáp án tự luận):
   1. Đẳng thức thừa "X = X" trong một chuỗi biến đổi (vd "x = 16 = 16", "(5/9) = (5/9)") — chỉ xét hai vế là số/phân số giống hệt nhau.
   2. Dấu trừ gạch nối kiểu máy ("-30") thay cho dấu trừ "−" trong chữ hiện ra.
   3. Phân số có tử bằng mẫu hiện trong đề hoặc phương án ("4/4"), thừa số "1x", hạng tử "+ 0".
   4. Chữ viết tắt bị hạ thường do toLowerCase(): "lớp 7a", "t3" (tháng 3/thứ ba).
   5. Số trong ngoặc thừa sau phép toán: "x − (5)".
   6. Biến một chữ bị bọc ngoặc khi nhân: "(x)(x + 4)".
   7. Lời giải hay ý đúng/sai bị trống, hoặc còn "undefined", "NaN".
   8. Tam giác trong đề không tồn tại: ba cạnh vi phạm bất đẳng thức tam giác, hai góc cho trước có tổng ≥ 180°.
   Chạy: node tools/kiem-tra-hop-ly.js [N] [lớp]   (sau src/build.sh; CI chạy N = 40). Thoát mã 1 nếu có lỗi mới. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src/core.js'),'utf8')+';globalThis.__a={T,RNG};');
const {T,RNG}=globalThis.__a,N=+process.argv[2]||60,ONLY=process.argv[3];
function plain(h){
  let s=String(h==null?'':h).replace(/<svg[\s\S]*?<\/svg>/g,' ');
  s=s.replace(/<span class="fr"><span>([\s\S]*?)<\/span><span>([\s\S]*?)<\/span><\/span>/g,'⟦$1⁄$2⟧');
  s=s.replace(/<br\s*\/?>|<\/(?:div|td|th|tr|li|p)>/g,' ¶ ');
  return s.replace(/<sup>([\s\S]*?)<\/sup>/g,'^$1').replace(/<sub>([\s\S]*?)<\/sub>/g,'_$1').replace(/<\/?[a-zA-Z][^>]*>/g,'')
    .replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
}
const NUMQ=String.raw`[−-]?(?:\d+(?:[,.]\d+)?|⟦[^⟦⟧]{1,12}⁄[^⟦⟧]{1,12}⟧)`;
const RULES=[
  /* chỉ bắt "… = A = A" (A là số hoặc phân số, đứng riêng, không dính phép toán) */
  ['X = X',(t)=>{const re=new RegExp(`= (${NUMQ}) = (${NUMQ})(?![\\w⟦,.^_(·√%°]| ?[+−·:×/^]| ?\\()`,'g');let m;while((m=re.exec(t))){if(m[1]===m[2])return true;re.lastIndex=m.index+2}return false}],
  ['dấu trừ "-" kiểu máy',(t)=>/(^|[\s(;:=,[⟦⁄])-\d/.test(t)],
  ['phân số tử bằng mẫu',(t,k)=>k==='de'&&/⟦(\d+)⁄\1⟧/.test(t)],
  ['thừa số 1x / “x − 0”',(t)=>/(^|[\s(=])1[xy](?![\w(′])|(?<![\w′])[a-z] [+−] 0(?![\d,])/.test(t)],
  ['chữ viết tắt bị hạ thường',(t)=>/lớp \d+[a-zđ]\b|(^|\s)t\d{1,2}(?=[\s,.;)]|$)/.test(t)],
  ['số trong ngoặc thừa',(t)=>/[−+·] \(\d+(,\d+)?\)(?!\s*[\^²³])/.test(t)],
  ['biến bọc ngoặc khi nhân',(t)=>/\([a-z]\)\(/.test(t)],
  /* tam giác trong đề: ba cạnh phải thoả bất đẳng thức tam giác, hai góc cho trước có tổng nhỏ hơn 180° */
  ['tam giác không tồn tại',(t,k)=>{if(k!=='de')return false;const m=t.match(/tam giác ([A-Z])([A-Z])([A-Z])\b/);if(!m)return false;const [_,A,B,C]=m;
    const num=x=>x&&+x.replace(',','.');const side=(P,Q)=>num((t.match(new RegExp(`(?:${P}${Q}|${Q}${P}) = (\\d+(?:,\\d+)?) (?:cm|m|dm|mm|km)\\b`))||[])[1]);
    const a=side(B,C),b=side(A,C),c=side(A,B);if(a&&b&&c&&(a+b<=c||a+c<=b||b+c<=a))return true;
    const ang=P=>num((t.match(new RegExp(`∠(?:${P}|[A-Z]${P}[A-Z]) = (\\d+(?:,\\d+)?)°`))||[])[1]);const g=[ang(A),ang(B),ang(C)].filter(x=>x);
    return g.length>=2&&g.reduce((x,y)=>x+y,0)>=180+(g.length===3?0.001:0)&&!(g.length===3&&Math.abs(g[0]+g[1]+g[2]-180)<1e-9)}],
  ['undefined/NaN',(t)=>/undefined|NaN|\[object/.test(t)],
];
/* Lỗi trình bày đã có từ trước ở các lớp chưa rà tay (6, 8–12), ghi lại 12/2026 khi thêm công cụ này. CI không báo đỏ vì các mục này,
   chỉ báo khi xuất hiện lỗi MỚI; sửa xong mục nào thì xoá dòng đó. Lớp 7 đã rà tay nên không có mục nào. */
const CHO_SUA=new Set([
  'ds1-trigfun | số trong ngoặc thừa',
  'ds10-17-nb-sign | biến bọc ngoặc khi nhân',
  'ds10-17-tri | biến bọc ngoặc khi nhân',
  'ds10j-17-param | số trong ngoặc thừa',
  'ds10j-17-param | thừa số 1x / “x − 0”',
  'ds10j-18-lin | thừa số 1x / “x − 0”',
  'ds10j-19-param | thừa số 1x / “x − 0”',
  'ds10j-21-gen | số trong ngoặc thừa',
  'ds12-1-fp | biến bọc ngoặc khi nhân',
  'ds12-16-ang | thừa số 1x / “x − 0”',
  'ds12r-11-rule | phân số tử bằng mẫu',
  'ds9-20-viete | số trong ngoặc thừa',
  'ds9p-1-sys | thừa số 1x / “x − 0”',
  'ds9p-2-add | số trong ngoặc thừa',
  'k1-t-maxsin | số trong ngoặc thừa',
  'k10-1-truth | phân số tử bằng mẫu',
  'k10-15-val | thừa số 1x / “x − 0”',
  'k10-4-which | thừa số 1x / “x − 0”',
  'k10i-10-col | thừa số 1x / “x − 0”',
  'k10j-19-conv | thừa số 1x / “x − 0”',
  'k11p-20-dom | thừa số 1x / “x − 0”',
  'k12-1-cub-mono | biến bọc ngoặc khi nhân',
  'k12-11-trig | phân số tử bằng mẫu',
  'k12-12-poly | số trong ngoặc thừa',
  'k12-15-param | thừa số 1x / “x − 0”',
  'k12-16-ll | thừa số 1x / “x − 0”',
  'k12-16-lp | thừa số 1x / “x − 0”',
  'k12-3-vert | X = X',
  'k12n5-8-pt | thừa số 1x / “x − 0”',
  'k6-23-eq | phân số tử bằng mẫu',
  'k6-24-mixed | phân số tử bằng mẫu',
  'k8nc-27-cut | số trong ngoặc thừa',
  'k8nc-28-par | thừa số 1x / “x − 0”',
  'k9-1-which | thừa số 1x / “x − 0”',
  'k9-2-count | thừa số 1x / “x − 0”',
  'k9-2-param | thừa số 1x / “x − 0”',
  'k9-20-expr | số trong ngoặc thừa',
  'k9-20-root | số trong ngoặc thừa',
  'k9-9-ration | phân số tử bằng mẫu',
  'k9p-1-axis | thừa số 1x / “x − 0”',
  'k9p-10-val | số trong ngoặc thừa',
  'm11-9-product | biến bọc ngoặc khi nhân',
  'm11-9-quot | biến bọc ngoặc khi nhân',
  'm11-9-tangent | thừa số 1x / “x − 0”',
  'm11l-26-cube | phân số tử bằng mẫu',
  'm11n5-15-lim | thừa số 1x / “x − 0”',
  'm11n5-3-max | thừa số 1x / “x − 0”',
  'm6m-25-sub | phân số tử bằng mẫu',
  't10-1-count | biến bọc ngoặc khi nhân',
  't10-10-para | thừa số 1x / “x − 0”',
  't10i-1-howmany | phân số tử bằng mẫu',
  't10p-19-bis | thừa số 1x / “x − 0”',
  't11p-15-alt | phân số tử bằng mẫu',
  't11y-9-tanpar | số trong ngoặc thừa',
  't11z-13-sim | phân số tử bằng mẫu',
  't11z-17-radm | biến bọc ngoặc khi nhân',
  't6l-23-x | phân số tử bằng mẫu',
  't6m-24-between | phân số tử bằng mẫu',
  't9-4-prod | biến bọc ngoặc khi nhân',
  't9o-2-sys | thừa số 1x / “x − 0”',
  'tl10i-9-mid | phân số tử bằng mẫu',
  'tl10j-15-dom | thừa số 1x / “x − 0”',
  'tl10nc-21-chord | thừa số 1x / “x − 0”',
  'tl10x-17-param | số trong ngoặc thừa',
  'tl11-6-ineq | thừa số 1x / “x − 0”',
  'tl11-9-tangent | thừa số 1x / “x − 0”',
  'tl11-9-vdc | thừa số 1x / “x − 0”',
  'tl12-1-mono | biến bọc ngoặc khi nhân',
  'tl12-16-ang | thừa số 1x / “x − 0”',
  'tl5-cont | thừa số 1x / “x − 0”',
  'tl6m-25-x | phân số tử bằng mẫu',
  'tl9-18-fn | thừa số 1x / “x − 0”',
  'tl9-20-m | số trong ngoặc thừa',
  'tl9-4-eq | biến bọc ngoặc khi nhân',
  'tn-ds-tower | thừa số 1x / “x − 0”']);
const errs=new Map();const bad=(id,k,ex)=>{const key=id+' | '+k;if(!errs.has(key))errs.set(key,{n:0,ex});errs.get(key).n++};
let cnt=0;
for(const kind of ['nlc','ds','tln','tl'])for(const id in T[kind]){const t=T[kind][id];if(ONLY&&String(t.g)!==ONLY)continue;cnt++;
  for(let s=1;s<=N;s++){let q;try{q=t.gen(new RNG('hl'+s))}catch(e){bad(id,'lỗi khi sinh đề: '+e.message,'');break}
    const parts=[];const add=(h,k)=>parts.push([plain(h),k]);
    add(q.stem,'de');(q.opts||[]).forEach(o=>add(o,'de'));(q.items||[]).forEach(i=>{add(i.text,'de');add(i.why,'lg')});
    add(q.sol,'lg');if(q.title)add(q.title,'de');(q.parts||[]).forEach(p=>add(p.html,'de'));(Array.isArray(q.sol)?q.sol:[]).forEach(x=>add(x,'lg'));
    if(kind==='ds'&&(q.items||[]).some(i=>!plain(i.why)))bad(id,'ý đúng/sai không có lời giải','');
    for(const [name,f] of RULES)for(const [txt,k] of parts)if(txt&&f(txt,k)){bad(id,name,txt.slice(0,160));break}
  }}
const all=[...errs].sort(),list=all.filter(([k])=>!CHO_SUA.has(k)),old=all.length-list.length;
for(const [k,v] of list)console.log(`${k} (${v.n}/${N}) — ${v.ex}`);
console.log(`Đã kiểm tra ${cnt} dạng × ${N} lần: ${list.length} lỗi mới; ${old} lỗi cũ trong danh sách chờ sửa (CHO_SUA).`);
process.exit(list.length?1:0);
