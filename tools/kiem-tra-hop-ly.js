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
   Thêm 13/12/2026 (rà tay lớp 6, 8–12): hệ số phân số chưa rút gọn (6x²/2), "có 0 số", "khoảng 0", "x − (−3)" trong lời giải,
   tỉ số "AM : MB = 4 : 2", diện tích tam giác đều không khớp cạnh, chiều cao hình chóp ≥ trung đoạn, vận tốc xe đạp/đi bộ phi thực tế.
   Chạy: node tools/kiem-tra-hop-ly.js [N] [lớp]   (sau src/build.sh; CI chạy N = 40). Thoát mã 1 nếu có lỗi mới. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src',process.env.CORE||'core.js'),'utf8')+';globalThis.__a={T,RNG};');
const {T,RNG}=globalThis.__a,N=+process.argv[2]||60,ONLY=process.argv[3];
function plain(h){
  let s=String(h==null?'':h).replace(/<svg[\s\S]*?<\/svg>/g,' ');
  s=s.replace(/<span class="fr"><span>([\s\S]*?)<\/span><span>([\s\S]*?)<\/span><\/span>/g,'⟦$1⁄$2⟧');
  s=s.replace(/<\/span>\s*<span>/g,' ¶ '); /* các dòng của hệ {…} */
  s=s.replace(/<br\s*\/?>|<\/(?:div|td|th|tr|li|p)>/g,' ¶ ');
  return s.replace(/<sup>([\s\S]*?)<\/sup>/g,'^$1').replace(/<sub>([\s\S]*?)<\/sub>/g,'_$1').replace(/<\/?[a-zA-Z][^>]*>/g,'')
    .replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
}
const NUMQ=String.raw`[−-]?(?:\d+(?:[,.]\d+)?|⟦[^⟦⟧]{1,12}⁄[^⟦⟧]{1,12}⟧)`;
const RULES=[
  /* chỉ bắt "… = A = A" (A là số hoặc phân số, đứng riêng, không dính phép toán) */
  ['X = X',(t)=>{const re=new RegExp(`= (${NUMQ}) = (${NUMQ})(?![\\w⟦,.^_(·√%°]| ?[+−·:×/^]| ?\\()`,'g');let m;while((m=re.exec(t))){if(m[1]===m[2])return true;re.lastIndex=m.index+2}return false}],
  ['dấu trừ "-" kiểu máy',(t)=>/(^|[\s(;:=,[⟦⁄])-\d/.test(t)],
  ['phân số tử bằng mẫu',(t,k)=>k==='de'&&/⟦([2-9]|\d\d+)⁄\1⟧/.test(t)],
  ['thừa số 1x / “x − 0”',(t)=>/(^|[\s(=])1[xy](?![\w(′])|(?<![\w′])[a-z] [+−] 0(?![\d,a-z])/.test(t)],
  ['chữ viết tắt bị hạ thường',(t)=>/(?<![Pp]hân )lớp \d+[a-zđ]\b|(^|\s)t\d{1,2}(?=[\s,.;)]|$)/.test(t)],
  ['số trong ngoặc thừa',(t)=>/[−+·] \(\d+(,\d+)?\)(?!\s*[\^²³])/.test(t)],
  ['biến bọc ngoặc khi nhân',(t)=>/\([a-z]\)\(/.test(t)],
  /* tam giác trong đề: ba cạnh phải thoả bất đẳng thức tam giác, hai góc cho trước có tổng nhỏ hơn 180° */
  ['tam giác không tồn tại',(t,k)=>{if(k!=='de')return false;const m=t.match(/tam giác ([A-Z])([A-Z])([A-Z])\b/);if(!m)return false;const [_,A,B,C]=m;
    const num=x=>x&&+x.replace(',','.');const side=(P,Q)=>num((t.match(new RegExp(`(?:${P}${Q}|${Q}${P}) = (\\d+(?:,\\d+)?) (?:cm|m|dm|mm|km)\\b`))||[])[1]);
    const a=side(B,C),b=side(A,C),c=side(A,B);if(a&&b&&c&&(a+b<=c||a+c<=b||b+c<=a))return true;
    const ang=P=>num((t.match(new RegExp(`∠(?:${P}|[A-Z]${P}[A-Z]) = (\\d+(?:,\\d+)?)°`))||[])[1]);const g=[ang(A),ang(B),ang(C)].filter(x=>x);
    return g.length>=2&&g.reduce((x,y)=>x+y,0)>=180+(g.length===3?0.001:0)&&!(g.length===3&&Math.abs(g[0]+g[1]+g[2]-180)<1e-9)}],
  ['undefined/NaN',(t)=>/undefined|NaN(?!O)|\[object/.test(t)],
  /* thêm 13/12/2026 khi rà tay lớp 6, 8–12 */
  ['hệ số phân số chưa rút gọn',(t)=>{const re=/⟦(\d+)([a-z](?:\^\d)?)⁄(\d+)⟧/g;let m;while((m=re.exec(t)))if(gcd(+m[1],+m[3])>1)return true;return false}],
  ['"có 0 số", "khoảng 0"',(t)=>/có (?:đúng )?0 (?:số|giá trị|nghiệm|phần tử)|khoảng 0(?![,\d])/.test(t)],
  ['"x − (−3)" trong lời giải',(t,k)=>k==='lg'&&/(?<![\wà-ỹÀ-Ỹ′])[xyt](?:_\w+)? [+−] \(−\d+(?:,\d+)?\)(?![\d^²³·])/.test(t)],
  /* số chia không hết in ra nguyên 9 chữ số (6,66666667 g): phải làm tròn hoặc chọn số liệu khác */
  ['số thập phân quá dài',t=>(t.match(/\d+(?: \d{3})*,\d+/g)||[]).some(x=>/,\d{5}/.test(x)&&x.replace(/[ ,]/g,'').replace(/^0+/,'').length>=7)],
  ['tỉ số chưa tối giản',(t,k)=>{if(k!=='de')return false;const re=/[A-Z]{2} : [A-Z]{2} = (\d+) : (\d+)(?![\d,:])/g;let m;while((m=re.exec(t)))if(gcd(+m[1],+m[2])>1)return true;return false}],
];
const gcd=(a,b)=>b?gcd(b,a%b):a;
/* Luật xét cả đề (gộp các phần): số liệu thực tế mâu thuẫn nhau */
const num=x=>+String(x).replace(',','.');
const RULES_DE=[
  /* tam giác đều cạnh a có diện tích ≈ a²√3/4 (lệch quá 10% là sai) */
  ['diện tích tam giác đều không khớp cạnh',(t)=>{const m=t.match(/(?:tam giác đều|chóp tam giác đều)[^¶]*?cạnh(?: đáy)? (\d+(?:,\d+)?) ?(?:cm|dm|m)\b[\s\S]*?diện tích(?: đáy| mỗi tấm| của mỗi tấm)?(?: khoảng)? (\d+(?:,\d+)?) ?(?:cm|dm|m)²/);
    if(!m)return false;const a=num(m[1]),S=num(m[2]),S0=a*a*Math.sqrt(3)/4;return Math.abs(S-S0)>0.1*S0}],
  /* hình chóp đều: chiều cao phải nhỏ hơn trung đoạn */
  ['chiều cao hình chóp ≥ trung đoạn',(t)=>{const d=t.match(/trung đoạn (?:khoảng )?(\d+(?:,\d+)?)/),h=t.match(/chiều cao (?:khoảng )?(\d+(?:,\d+)?) ?(?:cm|dm|m)\b/);return !!(d&&h&&/hình chóp/.test(t)&&num(h[1])>=num(d[1]))}],
  ['vận tốc phi thực tế',(t)=>{const m=t.match(/(xe đạp|đi bộ)[^¶.]{0,40}?vận tốc (?:trung bình )?(\d+(?:,\d+)?) km\/h/);return !!m&&num(m[2])>(m[1]==='đi bộ'?7:30)}],
];
/* Lỗi trình bày đã có từ trước ở các lớp chưa rà tay. Danh sách 75 mục ghi 12/2026 đã sửa hết khi rà lớp 6, 8–12 (13/12/2026):
   phần lớn nhờ tidyTxt() trong core1.js tự làm gọn "x − 0", "(x)(…)", "+ (12)", "1(…)". Thêm mục vào đây chỉ khi cố ý chưa sửa. */
const CHO_SUA=new Set([]);
/* Cố ý: lớp 4, 5 học phân số bằng 1 (4/4 = 1), dùng làm phương án và số liệu; nước đá tan ở khoảng 0 °C (lớp 3) */
const CO_Y=(id,k)=>(k==='phân số tử bằng mẫu'&&/^(th[45]-|de-[45])/.test(id))||(k==='số thập phân quá dài'&&!/^[lh]\d+-/.test(id))/* chỉ bắt môn Vật lí, Hoá học; Toán có bài về số thập phân vô hạn */||(id==='th3-33-do'&&k==='"có 0 số", "khoảng 0"');
const errs=new Map();const bad=(id,k,ex)=>{if(CO_Y(id,k))return;const key=id+' | '+k;if(!errs.has(key))errs.set(key,{n:0,ex});errs.get(key).n++};
let cnt=0;
for(const kind of ['nlc','ds','tln','tl'])for(const id in T[kind]){const t=T[kind][id];if(ONLY&&String(t.g)!==ONLY)continue;cnt++;
  for(let s=1;s<=N;s++){let q;try{q=t.gen(new RNG('hl'+s))}catch(e){bad(id,'lỗi khi sinh đề: '+e.message,'');break}
    const parts=[];const add=(h,k)=>parts.push([plain(h),k]);
    add(q.stem,'de');(q.opts||[]).forEach(o=>add(o,'de'));(q.items||[]).forEach(i=>{add(i.text,'de');add(i.why,'lg')});
    add(q.sol,'lg');if(q.title)add(q.title,'de');(q.parts||[]).forEach(p=>add(p.html,'de'));(Array.isArray(q.sol)?q.sol:[]).forEach(x=>add(x,'lg'));
    if(kind==='ds'&&(q.items||[]).some(i=>!plain(i.why)))bad(id,'ý đúng/sai không có lời giải','');
    for(const [name,f] of RULES)for(const [txt,k] of parts)if(txt&&f(txt,k)){bad(id,name,txt.slice(0,160));break}
    const de=parts.filter(([,k])=>k==='de').map(([x])=>x).join(' ¶ ');for(const [name,f] of RULES_DE)if(f(de)){bad(id,name,de.slice(0,160));}
  }}
const all=[...errs].sort(),list=all.filter(([k])=>!CHO_SUA.has(k)),old=all.length-list.length;
for(const [k,v] of list)console.log(`${k} (${v.n}/${N}) — ${v.ex}`);
console.log(`Đã kiểm tra ${cnt} dạng × ${N} lần: ${list.length} lỗi mới; ${old} lỗi cũ trong danh sách chờ sửa (CHO_SUA).`);
process.exit(list.length?1:0);
