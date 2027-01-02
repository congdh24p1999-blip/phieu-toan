/* Kiểm tra đề đánh giá năng lực, tư duy.
   Phần 1: sinh mỗi chùm, mỗi câu soạn riêng trong src/dgnl/ N lần: đủ bốn phương án khác nhau, đáp án hợp lệ, đáp số gõ được, không còn kí hiệu thô.
   Phần 2: đọc các đề đã xuất trong dgnl/: đúng số câu, số phút từng phần, không câu nào lặp trong một đề, link bài học mở được.
   Chạy: node tools/kiem-tra-dgnl.js [N] [--in mã]   (--in: in một chùm ra dạng chữ để đọc soát) */
const fs=require('fs'),path=require('path'),GOC=path.resolve(__dirname,'..'),SRC=path.join(GOC,'src/dgnl');
const vm=require('vm');
const {RNG}=require(path.join(SRC,'rng.js')),{DS}=require(path.join(SRC,'nen.js'));
for(const x of fs.readdirSync(SRC))if(/^(chum|cau)-.*\.js$/.test(x))require(path.join(SRC,x));
const LOI=[],bao=m=>{LOI.push(m);if(LOI.length<60)console.log('  LỖI',m)};
const tho=s=>String(s).replace(/<sup>(.*?)<\/sup>/g,'^$1').replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,'($1)/($2)').replace(/<svg.*?<\/svg>/gs,'[hình]').replace(/<\/t[dh]>/g,' | ').replace(/<\/tr>/g,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ');
function soat(q,ten){
  const L=m=>bao(`${ten}: ${m} — ${tho(q.d).slice(0,90)}`),het=JSON.stringify(q);
  if(/undefined|NaN(?![O₂])|Infinity|null|\$\{/.test(het))L('có giá trị hỏng '+(het.match(/.{30}(undefined|NaN(?![O₂])|Infinity|null|\$\{).{20}/)||[''])[0]);
  if(/\d\.\d/.test([q.d,...(q.p||[]),...[].concat(q.g)].join(' ').replace(/<svg.*?<\/svg>/gs,'').replace(/<[^>]+>/g,' ')))L('số viết dấu chấm thập phân');
  if(/[+−] ?[+−]|− ?−/.test(tho(q.d).replace(/\^\d*[+−]/g,'')))L('dấu liền nhau');
  if(q.k==='mot'){if(q.p.length!==4)L('không đủ bốn phương án');if(new Set(q.p.map(x=>tho(x).trim())).size!==4&&new Set(q.p).size!==4)L('phương án trùng: '+q.p);if(!(q.a>=0&&q.a<4))L('đáp án hỏng')}
  else if(q.k==='nhieu'){if(!q.a.length||q.a.length>=q.p.length)L('số phương án đúng không hợp lệ: '+q.a.length);if(q.g.length!==q.p.length)L('thiếu lời giải ý')}
  else if(q.k==='ds'){if(q.a.length!==q.p.length||q.p.length<3)L('số ý lệch')}
  else if(q.k==='dien'){if(!Number.isFinite(q.a))L('đáp số hỏng');if(String(Math.abs(q.a)).length>8)L('đáp số quá dài: '+q.a)}
  else if(q.k==='keo'){const n=(q.d.match(/\{\{\d\}\}/g)||[]).length;if(n!==q.a.length||q.a.some(x=>!(x>=0&&x<q.p.length)))L('chỗ trống lệch');if(new Set(q.a).size!==q.a.length)L('một thẻ dùng hai lần')}
  else L('loại câu lạ '+q.k);
  if(!q.g||!String(q.g).length)L('thiếu lời giải');
}
module.exports={soat,tho};
if(require.main===module){
  const inn=process.argv.indexOf('--in');
  if(inn>0){for(const ma of process.argv.slice(inn+1)){const c=DS.find(x=>x.ma===ma),o=c.gen(new RNG('xem'));console.log(`\n### ${c.nhom}/${c.ma} ${c.ten}\n${tho(o.nl||'')}`);o.q.forEach((q,i)=>console.log(`\n${i+1} [${q.k}] ${tho(q.d)}\n${(q.p||[]).map((p,j)=>'   '+(q.k==='mot'?(j===q.a?'*':' '):q.k==='nhieu'?(q.a.includes(j)?'*':' '):q.k==='ds'?(q.a[j]?'Đ':'S'):' ')+' '+tho(p)+(Array.isArray(q.g)?'  ← '+tho(q.g[j]):'')).join('\n')}${q.k==='dien'||q.k==='keo'?'\n   = '+(q.k==='keo'?q.a.map(x=>q.p[x]).join(' ; '):q.a):''}\n   → ${Array.isArray(q.g)?'':tho(q.g)}`))}process.exit()}
  const N=+process.argv[2]||200;let n=0;
  for(const c of DS){if(DS.filter(x=>x.ma===c.ma).length>1)bao('trùng mã '+c.ma);const khac=new Set;for(let i=0;i<N;i++){let o;try{o=c.gen(new RNG('kt'+i))}catch(e){bao(`${c.ma}: ${e.message}`);break}o.q.forEach((q,j)=>{soat(q,`${c.ma}#${j+1}`);n++});khac.add((o.nl||'')+o.q[0].d)}
    if(khac.size<2)console.log(`  (chú ý) ${c.ma}: chỉ có ${khac.size} bộ số liệu`)}
  console.log(`${DS.length} chùm và câu soạn riêng, ${n} câu đã sinh, ${LOI.length} lỗi`);
  if(fs.existsSync(path.join(SRC,'kiem-de.js')))require(path.join(SRC,'kiem-de.js'))(bao,soat,tho,GOC);
  process.exit(LOI.length?1:0)}
