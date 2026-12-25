/* Tách mã các dạng câu theo lớp để trang chỉ tải lớp đang dùng.
   Đầu vào: src/core.js (build.sh ghép từ các file core*.js).
   Đầu ra:
     src/core-chung.js  phần dùng chung (hàm trợ giúp, cấu trúc đề, các dạng gắn nhiều lớp…), ghép vào mon/toan.js
     lop/<k>.js         các lệnh đăng kí dạng câu của lớp k (6…12, tn = ôn thi tốt nghiệp), trang tải khi cần
     src/lop-nap.js     đoạn mã nhỏ chèn vào trang: tải sẵn lớp đang chọn lúc mở trang (chỉ khi đang ở môn Toán)
   Cách tách: chạy core.js một lần, ghi lại câu lệnh cấp ngoài cùng nào đăng kí dạng nào. Câu lệnh chỉ đăng kí
   dạng của đúng một lớp (và không khai báo gì) chuyển sang lop/<lớp>.js; mọi câu lệnh khác giữ ở phần chung.
   Các vòng lặp chỉnh lại dạng sau khi đăng kí (gắn bài học, câu mở rộng, sửa bài học) không chạy được khi
   chưa tải đủ các lớp, nên bỏ khỏi phần chung; kết quả cuối của chúng (bài học, chương, học kì…) được ghi
   thẳng thành bảng sửa ở cuối mỗi file lớp, kèm thứ tự gốc của từng dạng để đề sinh ra giống hệt bản một file.
   Kiểm tra tương đương: node tools/kiem-tra-tach.js */
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
let acorn;for(const p of ['acorn','/opt/npm-tools/node_modules/acorn'])try{acorn=require(p);break}catch(e){}
if(!acorn){console.error('tach-lop: thiếu gói acorn (npm install --no-save acorn)');process.exit(1)}
let esbuild;for(const p of ['esbuild','/opt/npm-tools/node_modules/esbuild'])try{esbuild=require(p);break}catch(e){}

const SRC=path.resolve(__dirname,'../src'),ROOT=path.resolve(__dirname,'..'),LOP=path.join(ROOT,'lop');
const code=fs.readFileSync(path.join(SRC,'core.js'),'utf8');
const S=acorn.parse(code,{ecmaVersion:'latest',sourceType:'script'}).body;
const txt=i=>code.slice(S[i].start,S[i].end);
const gk=t=>String(t.g||8);
const DATA=t=>{const o={};for(const p of Object.keys(t))if(p!=='gen'&&p!=='_tidy'&&p!=='_o'&&typeof t[p]!=='function')o[p]=t[p];return o};

/* 1. Chạy core.js có đánh dấu từng câu lệnh, ghi lại câu lệnh đăng kí từng dạng */
let ins='',last=0;S.forEach((s,i)=>{ins+=code.slice(last,s.start)+`__S(${i});`+txt(i);last=s.end});ins+=code.slice(last);
const c1={console:{log(){},warn(){},error:console.error}};vm.createContext(c1);
vm.runInContext(`var __cur=-1,__rec=[],__px=false;function __S(i){__cur=i;if(__px)return;let ok=false;try{ok=typeof T==='object'}catch(e){}
  if(ok){__px=true;for(const k of Object.keys(T)){const o=T[k];T[k]=new Proxy(o,{set(t,p,v){__rec.push([__cur,k,p]);t[p]=v;return true}})}}}`,c1);
vm.runInContext(ins+';this.__T=T;',c1);
const TF=c1.__T,byS={},owner={};
for(const [i,k,id] of c1.__rec){(byS[i]=byS[i]||[]).push([k,id]);(owner[k+'|'+id]=owner[k+'|'+id]||new Set()).add(i)}

/* 2. Phân loại câu lệnh */
const KEYS=['1','2','3','4','5','6','7','8','9','10','11','12','tn'];
const cls=S.map((s,i)=>{
  const r=byS[i],decl=/Declaration$/.test(s.type);
  if(r&&!decl){const gs=new Set(r.map(([k,id])=>gk(TF[k][id])));
    if(gs.size===1&&r.every(([k,id])=>owner[k+'|'+id].size===1)&&KEYS.includes([...gs][0]))return [...gs][0];
    return 'chung'}
  /* vòng lặp chỉnh dạng sau đăng kí: không khai báo, không đăng kí, có đọc T */
  if(!r&&!decl&&/\bT\[|\bin T\b|\((T)\)|Object\.(values|keys|entries)\(T\b/.test(txt(i)))return 'sau';
  return 'chung';
});
/* Khai báo (hàm, hằng) chỉ dùng cho dạng của đúng một lớp tiểu học thì đi theo file của lớp đó, để phần chung nhẹ hơn.
   Tên nào có trong phần giao diện (các file src không thuộc core*.js) thì giữ ở phần chung. */
{const ID=/[A-Za-z_$][\w$]*/g,use=new Map(),names=S.map(s=>s.type==='FunctionDeclaration'?[s.id.name]:s.type==='VariableDeclaration'&&s.declarations.every(d=>d.id.type==='Identifier')?s.declarations.map(d=>d.id.name):null);
  S.forEach((s,i)=>{for(const w of new Set(txt(i).match(ID)||[])){if(!use.has(w))use.set(w,[]);use.get(w).push(i)}});
  const ui=new Set(fs.readdirSync(SRC).filter(f=>/\.(js|html)$/.test(f)&&!/^(core|page|lop-nap)/.test(f)).flatMap(f=>fs.readFileSync(path.join(SRC,f),'utf8').match(ID)||[]));
  for(let doi=true;doi;){doi=false;
    for(let i=S.length-1;i>=0;i--){if(cls[i]!=='chung'||!names[i]||byS[i]||names[i].some(n=>ui.has(n)))continue;
      const g=new Set(names[i].flatMap(n=>use.get(n).filter(j=>j!==i).map(j=>cls[j])));
      if(g.size===1&&/^[1-5]$/.test([...g][0])){cls[i]=[...g][0];doi=true}}}}
const post=S.map((s,i)=>i).filter(i=>cls[i]==='sau');
/* phần chung không được đọc dạng câu ngay lúc tải (dạng có thể chưa được tải) */
S.forEach((s,i)=>{if(cls[i]==='chung'&&/Declaration$/.test(s.type)&&/\bT\.(nlc|ds|tln|tl)\b|\bT\[['"]/.test(txt(i))&&s.type==='VariableDeclaration'){
  const t=txt(i);if(!/=>|function/.test(t.slice(0,t.search(/\bT[.[]/))))console.warn('tach-lop: cảnh báo, khai báo đọc T lúc tải:',t.slice(0,100))}});

/* 3. Ghép mã */
const PRE=`/* Tải dạng câu theo lớp (tools/tach-lop.js sinh ra) */
let LOP_SNAP=null;const LOP_HAS={};
function lopBegin(){LOP_SNAP={};for(const k in T)LOP_SNAP[k]=new Set(Object.keys(T[k]))}
function lopEnd(fix,ord){
  for(const k in T){const o=T[k],od=ord[k]||[];let j=0;for(const id of Object.keys(o))if(!(LOP_SNAP&&LOP_SNAP[k].has(id)))o[id]._o=od[j++]}
  for(const k in fix)for(const id in fix[k]){const t=T[k][id],f=fix[k][id];for(const p in f){if(p==='__del')f[p].forEach(q=>delete t[q]);else t[p]=f[p]}}
  for(const k in T){const o=T[k],ids=Object.keys(o).sort((a,b)=>o[a]._o-o[b]._o);for(const id of ids){const t=o[id];delete o[id];o[id]=t}}
  if(typeof MIX_CACHE==='object')for(const c in MIX_CACHE)delete MIX_CACHE[c];
  LOP_SNAP=null}
`;
const parts={chung:[]};KEYS.forEach(k=>parts[k]=[]);
S.forEach((s,i)=>{if(cls[i]!=='sau')parts[cls[i]].push(txt(i))});

/* 4. Bảng sửa: so dạng ở bản tách (chưa sửa) với bản một file */
const c2={console:{log(){},warn(){},error:console.error}};vm.createContext(c2);
vm.runInContext(PRE+parts.chung.join('\n')+'\n;this.__T=T;',c2);
const TS=c2.__T,ownerOf={};
const snap=()=>{const o={};for(const k in TS)o[k]=new Set(Object.keys(TS[k]));return o};
let before;
const added={chung:{}};for(const k in TS)added.chung[k]=Object.keys(TS[k]);
for(const g of KEYS){before=snap();vm.runInContext(parts[g].join('\n')+'\n;FIG.wrapAll();',c2);
  added[g]={};for(const k in TS)added[g][k]=Object.keys(TS[k]).filter(id=>!before[k].has(id))}
const pos={};for(const k in TF){pos[k]={};Object.keys(TF[k]).forEach((id,j)=>pos[k][id]=j)}
const fixOf={},ordOf={};
for(const g of ['chung',...KEYS]){const fx={},od={};
  for(const k in added[g]){od[k]=added[g][k].map(id=>pos[k][id]);
    for(const id of added[g][k]){const a=DATA(TS[k][id]),b=DATA(TF[k][id]),f={},del=[];
      for(const p of Object.keys(b))if(JSON.stringify(a[p])!==JSON.stringify(b[p]))f[p]=b[p];
      for(const p of Object.keys(a))if(!(p in b))del.push(p);
      if(del.length)f.__del=del;if(Object.keys(f).length)(fx[k]=fx[k]||{})[id]=f}}
  fixOf[g]=fx;ordOf[g]=od}
/* mọi dạng đều phải có mặt đúng một lần */
for(const k in TF){const n=Object.values(added).reduce((s,a)=>s+(a[k]||[]).length,0);if(n!==Object.keys(TF[k]).length)throw new Error(`tach-lop: ${k} có ${Object.keys(TF[k]).length} dạng nhưng bản tách có ${n}`)}

/* 5. Ghi file */
const min=s=>esbuild?esbuild.transformSync(s,{minify:true,legalComments:'none',charset:'utf8',target:'es2020'}).code:s;
fs.mkdirSync(LOP,{recursive:true});
for(const f of fs.readdirSync(LOP))if(/\.js$/.test(f))fs.unlinkSync(path.join(LOP,f));
const ver={},size={},RAW=path.join(SRC,'out','lop');fs.mkdirSync(RAW,{recursive:true});
for(const g of KEYS){
  const body=`lopBegin();\n${parts[g].join('\n')}\n;lopEnd(${JSON.stringify(fixOf[g])},${JSON.stringify(ordOf[g])});FIG.wrapAll();LOP_HAS[${JSON.stringify(g)}]=1;\n`;
  fs.writeFileSync(path.join(RAW,g+'.js'),body);/* bản chưa nén cho tools/kiem-tra-tach.js */
  const out=`/*! © 2026 Xưởng đề Toán – bảo lưu mọi quyền. */\n`+min(body);
  fs.writeFileSync(path.join(LOP,g+'.js'),out);ver[g]=crypto.createHash('sha1').update(out).digest('hex').slice(0,8);size[g]=out.length;
}
fs.writeFileSync(path.join(SRC,'core-chung.js'),PRE+parts.chung.join('\n')+`\n;lopEnd(${JSON.stringify(fixOf.chung)},${JSON.stringify(ordOf.chung)});\n`);
/* Lớp cần tải cho một lớp trên giao diện: lớp 12 dùng thêm dạng lớp 10, 11 và đề ôn thi tốt nghiệp */
fs.writeFileSync(path.join(SRC,'lop-nap.js'),`/* Tải dạng câu theo lớp (tools/tach-lop.js sinh ra) */
const LOP_V=${JSON.stringify(ver)};
const lopNeed=g=>+g===12?['12','10','11','tn']:[String(g)];
function lopHas(g){return MON_MD!=='toan'||lopNeed(g).every(k=>LOP_HAS[k])}
const LOP_WAIT={};
function lopLoad(g){return Promise.all(lopNeed(g).map(k=>LOP_HAS[k]?null:LOP_WAIT[k]||(LOP_WAIT[k]=new Promise((ok,no)=>{
  const s=document.createElement('script');s.src='lop/'+k+'.js?v='+LOP_V[k];s.onload=()=>LOP_HAS[k]?ok():no(new Error('lop '+k));s.onerror=()=>{delete LOP_WAIT[k];no(new Error('Không tải được dữ liệu lớp '+k))};document.head.appendChild(s)}))))}
/* Lúc mở trang: tải sẵn (chặn) lớp mà trang sẽ dùng ngay, để mọi phần khởi động chạy như bản một file */
(function(){if(MON_MD!=='toan')return;const P=new URLSearchParams(location.search),st=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}},ok=g=>g>=1&&g<=12;let g;
  if(P.has('moingay')){g=+P.get('moingay');if(!ok(g))g=+st('xdt-tuluyen').g;if(!ok(g))g=9}
  else if(P.get('lam')==='1'){g=+P.get('g')||8}
  else if(P.get('tuluyen')==='1'){g=+st('xdt-tuluyen').g;if(!ok(g))g=9}
  else g=+P.get('lop')||+st('xuong-de-thi-v1').grade;
  if(!ok(g))g=8;
  for(const k of lopNeed(g))document.write('<script src="lop/'+k+'.js?v='+LOP_V[k]+'"><\\/script>')})();
`);
console.log('tách lớp: phần chung',parts.chung.join('\n').length,'kí tự; bỏ',post.length,'vòng lặp chỉnh dạng (thay bằng bảng sửa); file lớp:',Object.entries(size).map(([k,v])=>k+' '+Math.round(v/1024)+' KB').join(', '));
