/* Cập nhật bảng "Ngân hàng dạng câu" trong can-cu.html theo số dạng thật trong src/core.js.
   Chạy sau khi dựng src/core.js (build.sh gọi tự động): node tools/bang-dang.js */
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.join(__dirname,'..');
vm.runInThisContext(fs.readFileSync(path.join(ROOT,'src/core.js'),'utf8')+';globalThis.__bd={T};');
const {T}=globalThis.__bd,KINDS=['nlc','ds','tln','tl'],c={};
for(const k of KINDS)for(const id in T[k]){const g=/^tn-/.test(id)?'tn':String(T[k][id].g||8);(c[g]=c[g]||{nlc:0,ds:0,tln:0,tl:0})[k]++}
const n=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const sum=o=>KINDS.reduce((s,k)=>s+o[k],0);
const rows=['1','2','3','4','5','6','7','8','9','10','11','12','tn'].filter(g=>c[g]).map(g=>`            <tr><td>${g==='tn'?'Riêng cho ôn thi TN THPT':'Lớp '+g}</td>${KINDS.map(k=>`<td>${n(c[g][k])}</td>`).join('')}<td>${n(sum(c[g]))}</td></tr>`);
const tot={nlc:0,ds:0,tln:0,tl:0};for(const g in c)for(const k of KINDS)tot[k]+=c[g][k];
const f=path.join(ROOT,'can-cu.html');let h=fs.readFileSync(f,'utf8');
const re=/(<section id="ngan-hang"[\s\S]*?<tbody>\n)[\s\S]*?(\n\s*<\/tbody>\s*<tfoot><tr><td>Tổng<\/td>)[\s\S]*?(<\/tr><\/tfoot>)/;
if(!re.test(h)){console.error('Không tìm thấy bảng ngân hàng dạng câu trong can-cu.html');process.exit(1)}
h=h.replace(re,(m,a,b,e)=>a+rows.join('\n')+b+KINDS.map(k=>`<td>${n(tot[k])}</td>`).join('')+`<td>${n(sum(tot))}</td>`+e);
if(c.tn)h=h.replace(/cộng với \d+ dạng riêng ở dòng cuối/,`cộng với ${sum(c.tn)} dạng riêng ở dòng cuối`);
fs.writeFileSync(f,h);console.log('bảng dạng câu:',n(sum(tot)),'dạng');
