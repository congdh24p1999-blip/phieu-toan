/* Kiểm tra từng dạng câu: sinh thử N lần (mặc định 150), báo lỗi khi
   – sinh câu bị lỗi, hàm kiểm tra chk() không đúng,
   – câu nhiều lựa chọn có phương án trùng, câu đúng/sai có ý trùng,
   – câu trả lời ngắn có đáp án không phải số,
   – 6 câu đầu của mỗi dạng còn kí hiệu thô chưa đổi ($, ^, _2, [a|b], √{ …) sẽ hiện nguyên trên trang,
   – câu có NaN, undefined, Infinity; câu đúng/sai có cả 4 ý cùng Đ hoặc cùng S.
   Chạy: node tools/kiem-tra-mau.js [N] [đầu mã dạng, vd l12-]   (sau khi chạy src/build.sh để có src/core.js). Thoát mã 1 nếu có lỗi.
   PHAN=2/4: chỉ kiểm phần thứ 2 trong 4 phần, để chạy song song (tools/kiem-tra-tat-ca.js tự chia). */
const fs=require('fs'),vm=require('vm'),path=require('path');
vm.runInThisContext(fs.readFileSync(path.join(__dirname,'../src',process.env.CORE||'core.js'),'utf8')+';globalThis.__a={T,RNG};');
const {T,RNG}=globalThis.__a,N=+process.argv[2]||150,DAU=process.argv[3]||'',[PI,PN]=(process.env.PHAN||'1/1').split('/').map(Number);let tot=0,cnt=0,stt=0;
/* kí hiệu gõ thô sót lại sau khi bỏ hình vẽ và thẻ HTML */
const THO=/.{0,20}(?:\$|\^|\[[^\]\[]*\|[^\[]*\]|√\{|(?:^|\s)~\w|_\{|_\d|→\{|\*\*|&(?!lt;|gt;|nbsp;|amp;)[a-z]+;).{0,20}/;
const tho=o=>{if(typeof o==='string')return(o.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,'').match(THO)||[])[0]||'';if(o&&typeof o==='object')for(const k in o){const t=tho(o[k]);if(t)return t}return''};
for(const kind of ['nlc','ds','tln','tl'])for(const id in T[kind]){if(!id.startsWith(DAU)||stt++%PN!==PI-1)continue;cnt++;let bad=0;const m=new Set();
  for(let s=1;s<=N;s++){let q;try{q=T[kind][id].gen(new RNG(s*7+3))}catch(e){bad++;m.add(e.message.slice(0,80));continue}
    const h=JSON.stringify(q);if(/NaN(?!O)|undefined|Infinity|\[object/.test(h)){bad++;m.add('NaN/undefined trong câu');continue}
    if(s<7){const t=tho(q);if(t){bad++;m.add('kí hiệu thô: '+t)}}
    let ok;try{ok=q.chk?q.chk():true}catch(e){ok='ERR '+e.message}
    if(ok!==true){bad++;m.add('chk '+ok)}
    if(kind==='nlc'&&new Set(q.opts).size!==4){bad++;m.add('phương án trùng')}
    if(kind==='ds'&&new Set(q.items.map(i=>i.text)).size!==4){bad++;m.add('ý đúng/sai trùng')}
    if(kind==='ds'){const t=q.items.filter(i=>i.truth).length;if(t<1||t>3){bad++;m.add('đúng/sai toàn Đ hoặc toàn S')}}
    if(kind==='tln'&&!Number.isFinite(q.ans)){bad++;m.add('đáp án không phải số')}}
  if(bad){tot+=bad;console.log('LỖI',kind,id,bad,[...m].slice(0,2).join(' | '))}}
console.log(`Đã kiểm tra ${cnt} dạng × ${N} lần: ${tot} lỗi`);process.exit(tot?1:0);
