/* Kiểm tra số làm tròn trong đề và lời giải: số đã làm tròn thì phải ghi "≈", không ghi "=".
   Thêm 27/12/2026 sau khi A Công báo tl12-19-bayes ghi "P(B) = 0·0,95 + 1·0,02 = 0,0219" (đúng: 0,002·0,95 + 0,998·0,02 = 0,02186).
   Nguyên nhân chung: fmt() chỉ giữ 2 chữ số thập phân. Mỗi dạng sinh N lần (mặc định 100), đọc chữ hiện ra ở đề, ý đúng, lời giải:
   1. "A = B" mà A, B đều là biểu thức số: tính lại hai vế, khác nhau là lỗi.
   2. "A ≈ B": B phải là A làm tròn đúng đến chữ số cuối của B (π tính bằng 3,14 hoặc giá trị đúng đều được).
      Bắt được lỗi trừ hai số đã làm tròn rồi ghi kết quả tính từ số chưa làm tròn (48,0 − 35,8 ≈ 12,3).
   3. Số bị fmt() cắt bớt chữ số, hoặc số qua Math.round(x·10ᵏ)/10ᵏ, hiện ra mà trước đó chưa có "≈", "khoảng", "xấp xỉ".
   Cách sửa: fmtAns() cho số ở bước giữa; soBang(v, k) tự chọn "=" hoặc "≈"; soThuong(p, q) cho thương hai số nguyên (core11a.js).
   Chạy: node tools/kiem-tra-lam-tron.js [N] [lớp hoặc mã dạng]   (sau src/build.sh). PHAN=2/4: chỉ kiểm phần 2 trong 4 phần. Thoát mã 1 nếu có lỗi. */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src',process.env.CORE||'core.js'),'utf8')+';globalThis.__a={T,RNG,fmt};');
const {T,RNG,fmt:fmt0}=globalThis.__a,N=+process.argv[2]||100,ONLY=process.argv[3],[PI,PN]=(process.env.PHAN||'1/1').split('/').map(Number);
/* Cố ý: ước lượng (45,1 ≈ 50), số thập phân viết dở (√7 = 2,645751...), π = 3,14 ± 0,002, mệnh đề sai để học sinh xét, thứ tự phép tính không đọc được bằng máy */
const CO_Y=new Set(['k6-30-est','t6m-30-est','t6m-30-ten','ds10i-12-pi','k10-12-abs','k10-1-truth','t10i-1-howmany',
  'k10-12-prec' /* đề cho số gần đúng a = 5,865649 */,'t6x-3-count' /* 1 + 2 + … + 9 */,'k12k-9-which' /* phân xưởng 1 ≈ … */,'k11p-18-root','t11p-18-expr' /* căn bậc ba, bậc bốn */,'tl9-32-paint' /* đề bài quy ước π = 3,14 */]);

/* ---- HTML → chữ thường, giữ cấu trúc phân số, căn, mũ để tính được ---- */
function doc(h){const re=/<(\/?)(span|sup|sub)([^>]*)>|<svg[\s\S]*?<\/svg>|<\/?[a-zA-Z][^>]*>|[^<]+|</g,goc={c:[]},st=[goc];let m;
  while((m=re.exec(h))){const top=st[st.length-1];
    if(m[2]){if(m[1]){if(st.length>1)st.pop()}else{const n={t:m[2],k:(m[3].match(/class="([^"]*)"/)||[,''])[1],c:[]};top.c.push(n);st.push(n)}}
    else if(m[0].startsWith('<svg'))top.c.push(' ');else if(/^<(br|\/(div|td|th|tr|li|p))/.test(m[0]))top.c.push(' ¶ ');
    else if(!/^<\/?[a-zA-Z]/.test(m[0]))top.c.push(m[0])}
  return goc}
function chu(n){if(typeof n==='string')return n;const ks=n.c.map(chu),j=ks.join('');
  if(n.k==='fr'){const q=n.c.filter(x=>x.t).map(chu);if(q.length===2)return `⟦(${q[0]})/(${q[1]})⟧`}
  if(n.k==='rt')return '√('+ks.slice(1).join('')+')';if(n.k==='rows')return ks.join(' ¶ ');
  return n.t==='sup'?`^(${j})`:n.t==='sub'?'_'+j:j}
const MU={'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6};
const plain=h=>chu(doc(String(h==null?'':h))).replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')
  .replace(/½/g,'⟦(1)/(2)⟧').replace(/[²³⁴⁵⁶]/g,x=>`^(${MU[x]})`).replace(/\s+/g,' ')
  .replace(/(\S):(?= |$)/g,'$1 ¦') /* dấu hai chấm của câu văn dính vào chữ trước, phép chia thì có dấu cách */
  .replace(/(?<![\d,])(\d+) ?⟦\((\d+)\)\/\((\d+)\)⟧/g,(x,a,b,c)=>+b<+c?`(${a}+${b}/${c})`:x).trim();
/* ---- máy tính nhỏ: số kiểu Việt Nam, 0,8(3), + − · × : / ^ √ % π ---- */
function tinh(src){const s=src.replace(/−/g,'-').replace(/×/g,'·').replace(/[⟦[]/g,'(').replace(/[⟧\]]/g,')'),tk=[];let i=0,m;
  while(i<s.length){const c=s[i],z=s.slice(i);if(c===' '){i++;continue}
    if(m=z.match(/^(\d+),(\d*)\((\d+)\)/)){tk.push(+m[1]+(m[2]?+('0.'+m[2]):0)+(+m[3])/(10**m[2].length*(10**m[3].length-1)));i+=m[0].length;continue}
    if(m=z.match(/^\d{1,3}(?:([ .])\d{3})(?:\1\d{3})*(?!\d)(,\d+)?/)||z.match(/^\d+(,\d+)?/)){tk.push(+m[0].replace(/[ .]/g,'').replace(',','.'));i+=m[0].length;continue}
    if('+-·:/^()√%'.includes(c)){tk.push(c);i++;continue}if(c==='π'){tk.push(Math.PI);i++;continue}return NaN}
  let p=0;const pk=()=>tk[p];
  const E=()=>{let v=Tm();while(pk()==='+'||pk()==='-'){const o=tk[p++],w=Tm();v=o==='+'?v+w:v-w}return v};
  const Tm=()=>{let v=U();for(;;){const k=pk();if(k==='·'||k===':'||k==='/'){p++;const w=U();v=k==='·'?v*w:v/w}else if(k==='('||k==='√'||k===Math.PI)v*=U();else if(typeof k==='number')throw 0;else return v}};
  const U=()=>pk()==='-'?(p++,-U()):Pw();
  const Pw=()=>{let b=A();for(;;){if(pk()==='^'){p++;b=b**(pk()==='-'?(p++,-A()):A())}else if(pk()==='%'){p++;b/=100}else return b}};
  const A=()=>{const k=tk[p++];if(typeof k==='number')return k;if(k==='('){const v=E();if(tk[p++]!==')')throw 0;return v}if(k==='√')return Math.sqrt(A());throw 0};
  try{const v=E();return p===tk.length&&Number.isFinite(v)?v:NaN}catch(e){return NaN}}
const KT='[\\d,.()⟦⟧\\[\\] +−·×:/^√π%-]',TRAI=new RegExp(`(${KT}+)$`),PHAI=new RegExp(`^(${KT}+)`),HAM=/(?:sin|cos|tan|cot|log|ln|lim|max|min)$/;
const DV=/^(?:m|g|l|s|J|N|W|A|V|K|C|đ|h|cm|dm|km|mm|kg|ml|ha)$/;
/* biểu thức số sát bên trái dấu = (null nếu dính biến, hàm số, tên đoạn thẳng…); bỏ đơn vị ở cuối: "= 5,03 dm³ = …" */
const DON=/\s+\(?((?:[cdkm]?m|kg|g|lít|giờ|phút)(?:\^\([23]\))?)\)?\s*$/;
function veTrai(t){t=t.replace(DON,'');
  const m=t.match(TRAI);if(!m)return null;let s=m[1];const truoc=t.slice(0,-s.length),w=(truoc.match(/[\p{L}\p{M}_′'°∠|₀-₉"]+$/u)||[''])[0];
  if(truoc&&!w&&!/[;¦"“]$/.test(truoc))return null;
  if(/(?:^|[ \d(])(?:giờ|ngày|phút|tấn|tạ|yến|kg|ha|km|m|dm)$/.test(truoc.trimEnd())&&/^ *[\d−]/.test(s))return null;/* 3 giờ 30 phút, 9 giờ − 3 giờ */
  if(w){/* sau một từ tiếng Việt thì nhận, sau biến/hàm/tên điểm thì chỉ nhận phần đứng sau dấu phẩy, chấm, chấm phẩy */
    const tu=/^[a-zà-ỹđ]{2,}$/i.test(w)&&/[aeiouyà-ỹ]/i.test(w)&&!HAM.test(w)&&!/^[A-Z]{2,}$/.test(w)&&/^ (?![+·×:/^) ])/.test(s);
    if(!tu){const k=s.search(/[,.;] /);if(k<0)return null;s=s.slice(k+1)}}
  for(;;){s=s.trim();if(/^[+·×:/^)%]/.test(s))return null;const v=tinh(s);if(!isNaN(v))return{s,v};const k=s.search(/[,.;] /);if(k<0)return null;s=s.slice(k+1)}}
function vePhai(t){const m=t.match(PHAI);if(!m)return null;let s=m[1];const sau=t.slice(s.length),w=(sau.match(/^[\p{L}\p{M}_′'∠|∛"]+/u)||[''])[0];
  if(/^(?:giờ|ngày|phút) \d/.test(sau)||w&&!(DV.test(w)&&(!/^[A-Z]/.test(w)||/ $/.test(s)))&&(w.length===1||HAM.test(w)||/^[A-Z]/.test(w)||/[_′'∠|∛]/.test(w))||/[+−·×:/^√-]\s*$/.test(s)||/^[…?□±!]/.test(sau)){const k=Math.max(...['. ',', ','; '].map(x=>s.lastIndexOf(x)));if(k<=0)return null;s=s.slice(0,k)}
  for(;;){s=s.replace(/[\s.,;(\[]+$/,'').trim();const v=tinh(s);if(s&&!isNaN(v))return{s,v};const k=Math.max(...['. ',', ','; ',' ('].map(x=>s.lastIndexOf(x)));if(k<=0)return null;s=s.slice(0,k)}}

/* ---- ghi lại số bị fmt() cắt và số qua Math.round trong lúc sinh đề ---- */
let catBot=[],tron=[];const mr=Math.round;
globalThis.fmt=function(n){const s=fmt0(n);if(typeof n==='number'&&Number.isFinite(n)&&!Number.isInteger(n)&&Math.abs(mr(n*100)/100-n)>1e-9)catBot.push([s,n]);return s};
const batRound=x=>{const r=mr(x);if(Math.abs(x-r)>1e-6&&Number.isFinite(x)&&tron.length<400)tron.push([x,r]);return r};
const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),TACH=/[=≈≠<>≤≥⟺⇔⇒⟹→¶¦…]/;
const daCo=(P,txt,i,c)=>{const re=new RegExp(`(?:≈|xấp xỉ|khoảng|gần bằng|gần đúng|cỡ) (?:là |bằng )?−?${esc(c)}(?!\\d|,\\d)`);for(const t of P){if(t===txt)return re.test(t.slice(0,i+c.length+3));if(re.test(t))return true}return false};
const loi=new Map(),bao=(id,k,ex)=>{if(CO_Y.has(id))return;const key=id+' | '+k;if(!loi.has(key))loi.set(key,{n:0,ex});loi.get(key).n++};
const NGHI=new Map();/* chỉ in khi chạy với NGHI=1: có thể trùng số ngẫu nhiên nên không tính là lỗi */
let cnt=0,stt=0,dt=0;
for(const kind of ['nlc','ds','tln','tl'])for(const id in T[kind]){const t=T[kind][id];if(ONLY&&String(t.g||8)!==ONLY&&id!==ONLY||stt++%PN!==PI-1)continue;cnt++;
  for(let s=1;s<=N;s++){catBot=[];tron=[];Math.round=batRound;let q;try{q=t.gen(new RNG('lt'+s))}catch(e){continue}finally{Math.round=mr}
    const P=[q.stem,...(q.items||[]).flatMap(i=>[i.truth?i.text:'',i.why]),...(q.parts||[]).map(p=>p.html),...(Array.isArray(q.sol)?q.sol:[q.sol])].map(plain).filter(Boolean);
    for(const x of P){let m;const re=/[=≈]/g;
      while((m=re.exec(x))){const T0=x.slice(0,m.index).split(TACH).pop(),T1=x.slice(m.index+1).split(TACH)[0],quanh=x.slice(Math.max(0,m.index-80),m.index+50);
        if(/□|\?/.test(T0)||/^[^a-zà-ỹ]*\(dư/.test(T1)||/^[−\d ,]*(…|\.\.\.)/.test(x.slice(m.index+1))||/vô lí/.test(x.slice(m.index,m.index+120)))continue;
        const a=veTrai(T0),b=vePhai(T1);if(!b)continue;
        /* đổi đơn vị (5 dm = 50 cm) thì không so số */const d0=(T0.match(DON)||[])[1],d1=(T1.slice(T1.indexOf(b.s)+b.s.length).match(/^\s*\(?((?:[cdkm]?m|kg|g|ha|l|lít|tấn|tạ|yến|giờ|phút|giây|ngày)(?![\p{L}])(?:\^\([23]\))?)/u)||[])[1];if(d0&&d0!==d1)continue;
        if(a){dt++;if(m[0]==='='){if(Math.abs(a.v-b.v)>1e-7*Math.max(1e-3,Math.abs(a.v)))bao(id,'hai vế "=" khác nhau',quanh)}
          else if(/^[−-]?[\d ]+(,\d+)?$/.test(b.s)){const v2=/π/.test(a.s)?tinh(a.s.replace(/π/g,'(3,14)')):a.v,d=Math.min(Math.abs(a.v-b.v),Math.abs(v2-b.v)),k=(b.s.match(/,(\d+)/)||[,''])[1].length;
            if(d>.5*10**-k*1.0001+1e-9)bao(id,'"≈" làm tròn sai',quanh+` {${a.v}}`)}}
        /* 3b. số qua Math.round đứng ngay sau "=", vế trái không tính lại được */
        else if(m[0]==='='&&/,/.test(b.s)&&/^[−-]?\d+,\d+$/.test(b.s)){const g=Math.abs(b.v),k=b.s.split(',')[1].length;
          for(const [y,r] of tron)if(Math.abs(Math.abs(r)-g*10**k)<1e-9&&!daCo(P,x,m.index,b.s.replace(/^[−-]/,''))){
            if(!NGHI.has(id))NGHI.set(id,`${y} → ${quanh}`);break}}}
      /* 3a */ for(const [h,n] of catBot){const m2=new RegExp(`(?<![\\d,.])${esc(h)}(?!\\d|,\\d|\\(\\d+\\))`).exec(x);if(m2&&!daCo(P,x,m2.index,h))bao(id,'số bị fmt() cắt bớt chữ số',`${n} → ${x.slice(Math.max(0,m2.index-80),m2.index+40)}`)}}
  }}
for(const [k,e] of [...loi].sort())console.log(`LỖI ${k} (${e.n}/${N}) :: ${e.ex}`);
if(process.env.NGHI)for(const [k,e] of NGHI)console.log(`NGHI ${k} :: ${e}`);
console.log(`Đã kiểm tra số làm tròn ${cnt} dạng × ${N} lần, ${dt} đẳng thức: ${loi.size} lỗi`);
process.exit(loi.size?1:0);
