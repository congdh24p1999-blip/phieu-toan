/* Kiểm tra trang Toán tiền lớp 1 (src/be5/, toan-tien-lop-1.html). Chạy sau src/build.sh: node tools/thu-be5.js
   1. Câu hỏi: mỗi trò sinh 200 câu, xem đúng một đáp án, số không quá 10, không có dấu phép tính, hình có thật, số vật vẽ ra khớp lời hỏi.
   2. Phiếu in: không trang nào tràn khổ A4, đủ file PDF.
   3. Trình duyệt: chơi hết mọi trò của 30 bài trên điện thoại hẹp, chạm sai thì không được tính đúng, không tràn ngang, in ra đúng số trang. */
const path=require('path'),fs=require('fs'),cp=require('child_process'),GOC=path.resolve(__dirname,'..');
const {BAI}=require('../src/be5/bai.js'),K=require('../src/be5/cau.js'),F=require('../src/be5/phieu.js'),HINH=require('../src/be5/hinh.js'),{ten}=require('../src/be5/ve.js');
let pw;try{pw=require('playwright')}catch(e){pw=require(cp.execSync('npm root -g').toString().trim()+'/playwright')}
const loi=[],daBao={},bao=s=>{const k=s.slice(0,40);daBao[k]=(daBao[k]||0)+1;if(daBao[k]<=2&&loi.length<60)loi.push(s)},dem=h=>(h.match(/class="vat"/g)||[]).length;
const hinhThieu=s=>[...s.matchAll(/#[bo]5-([\w]+)/g)].map(m=>m[1]).filter(k=>!HINH[k]);
const chuThuong=s=>s.replace(/<[^>]*>/g,' ');
/* ---- 1. câu hỏi ---- */
let nCau=0;const daDung=new Set();
for(const B of BAI){
  if(!B.ten||!B.mt||!HINH[B.ic]||!B.xem.length||B.choi.length<2||!B.nha.length||B.phieu.length!==2)bao(`Bài ${B.n} thiếu phần`);
  for(const [h,t] of B.xem)for(const k of hinhThieu(h))bao(`Bài ${B.n}, phần xem: không có hình ${k} (${t})`);
  B.choi.forEach(([t,G,sl],ic)=>G.forEach(([g,a],ig)=>{
    daDung.add(g);const r=K.may(B.n*1000+ic*10+ig+1),o=`Bài ${B.n} "${t}" (${g})`;if(!K.C[g])return bao(o+': không có hàm sinh câu');
    for(let i=0;i<200;i++){const q=K.C[g](r,a||{});nCau++;
      const het=[q.hinh,q.sau,...['o','trai','phai'].flatMap(k=>(q[k]||[]).map(x=>x.h))].filter(Boolean).join(''),loiNoi=[q.noi,q.giai,q.goi].join(' ');
      for(const k of [...hinhThieu(het),...[q.vat,q.hang].filter(k=>k&&!HINH[k])])bao(`${o}: không có hình ${k}`);
      if(/undefined|NaN|null|\[object/.test(het+loiNoi+q.ma))bao(`${o}: lỗi chữ ở câu "${q.noi}"`);
      if(/[+=<>−×]|\d\s*-\s*\d/.test(loiNoi)||/[+=−×]|&[lg]t;/.test(chuThuong(het)))bao(`${o}: có dấu phép tính ở câu "${q.noi}"`);
      if(g!=='goiSo'&&[...loiNoi.matchAll(/\d+/g)].some(m=>+m[0]>10))bao(`${o}: số quá 10 ở câu "${q.noi}"`);
      if(q.k==='chon'){const d=q.o.filter(x=>x.d);if(d.length!==1)bao(`${o}: ${d.length} đáp án ở câu "${q.noi}"`);if(q.o.length<2||new Set(q.o.map(x=>x.h)).size!==q.o.length)bao(`${o}: lựa chọn trùng nhau ở câu "${q.noi}"`);
        const n=d[0]&&d[0].n,v=dem(q.hinh||''),so=(q.noi.match(/\d+/g)||[]).map(Number);
        if(['dem','gop','doDai','rotCoc'].includes(g)&&v!==n)bao(`${o}: vẽ ${v} vật, đáp án ${n}`);
        if(g==='gop'&&so[0]+so[1]!==n)bao(`${o}: lời hỏi ${so}, đáp án ${n}`);
        if(g==='tachAn'&&(so[0]-so[1]!==n||v!==so[1]))bao(`${o}: lời hỏi ${so}, vẽ ${v}, đáp án ${n}`);
        if(['chonNhom','hon','nhat','bang'].includes(g)){const S=q.o.map(x=>dem(x.h)),x=dem(d[0].h);if(g==='chonNhom'&&x!==so[0]||g==='bang'&&x!==v||/^(hon|nhat)$/.test(g)&&x!==Math[/nhiều/.test(q.noi)?'max':'min'](...S)||S.filter(s=>s===x).length!==1)bao(`${o}: số vật ${S}, chọn ${x}, câu "${q.noi}"`)}
      }else if(q.k==='tim'){const d=q.o.filter(x=>x.d).length;if(!d||d===q.o.length)bao(`${o}: ô đúng ${d}/${q.o.length}`);const n=(q.giai.match(/\d+/)||[])[0];if(n&&+n!==d)bao(`${o}: lời nói ${n}, có ${d}`)}
      else if(q.k==='lay'){if(!(q.n>=1&&q.n<=10&&q.kho>q.n))bao(`${o}: lấy ${q.n} trong ${q.kho}`)}
      else if(q.k==='noi'){if(q.trai.length<2||q.trai.map(x=>x.k).sort().join()!==q.phai.map(x=>x.k).sort().join()||new Set(q.trai.map(x=>x.k)).size!==q.trai.length)bao(`${o}: cặp nối không khớp`);if(g==='noiSo'&&q.trai.some(x=>dem(x.h)!==x.k))bao(`${o}: số vật khác số cần nối`)}
      else if(q.k==='xep'){if(new Set(q.o.map(x=>x.v)).size!==q.o.length||q.o.length<3)bao(`${o}: thứ tự trùng nhau`)}
      else if(q.k==='tach'){if(q.n<2||q.cach>q.n-1)bao(`${o}: chia ${q.n} không đủ ${q.cach} cách`)}
      else if(q.k!=='to')bao(`${o}: kiểu câu lạ ${q.k}`)
    }}))}
const thua=Object.keys(K.C).filter(g=>!daDung.has(g));
/* ---- 2. phiếu in ---- */
let nTrang=0;for(const B of BAI)B.phieu.forEach((_,p)=>{const t=F.trang(B,p);nTrang++;if(t.y>1076)bao(`Phiếu bài ${B.n} trang ${p+1} tràn khổ giấy (${Math.round(t.y)})`);for(const k of hinhThieu(t.s))bao(`Phiếu bài ${B.n}: không có hình ${k}`);if(/undefined|NaN/.test(t.s+t.dap))bao(`Phiếu bài ${B.n} trang ${p+1}: lỗi chữ`)});
const PDF=[...BAI.map(B=>`bai-${String(B.n).padStart(2,'0')}.pdf`),'toan-tien-lop-1-tron-bo.pdf'];for(const f of PDF)if(!fs.existsSync(path.join(GOC,'phieu-tien-lop-1',f)))bao('Thiếu file phieu-tien-lop-1/'+f);
console.log(`Câu hỏi: ${nCau} câu, ${daDung.size} loại${thua.length?`, chưa dùng: ${thua}`:''}. Phiếu: ${nTrang} trang, ${PDF.length} file PDF.`);
/* ---- 3. trình duyệt ---- */
/* chạy trong trang: làm một câu (sai trước một lần nếu saiTruoc), trả lỗi nếu có */
const lamMotCau=async saiTruoc=>{
  const T=BE5.tro,q=T.q,b=document.querySelector('#bang'),$$=s=>[...b.querySelectorAll(s)],xong=()=>T.xongCau,E=[];
  const o=i=>$$('.o button')[i];
  if(document.documentElement.scrollWidth>innerWidth)E.push('tràn ngang');
  for(const e of document.querySelectorAll('#bang button:not(:disabled),#tiep:not([hidden]),.loa')){const r=e.getBoundingClientRect();if(r.width&&(r.width<44||r.height<44)){E.push(`nút nhỏ ${r.width|0}×${r.height|0}`);break}}
  if(saiTruoc){
    if(q.k==='chon')o(q.o.findIndex(x=>!x.d)).click();else if(q.k==='tim')o(q.o.findIndex(x=>!x.d)).click();else if(q.k==='xep')o(q.o.reduce((m,x,i)=>x.v>q.o[m].v?i:m,0)).click();
    else if(q.k==='lay'){$$('[data-lay]')[0].click();if(q.n>1)b.querySelector('#kt').click();$$('[data-bo]')[0].click()}
    else if(q.k==='noi'){const i=q.phai.findIndex(x=>x.k!==q.trai[0].k);$$('[data-s=trai]')[0].click();$$('[data-s=phai]')[i].click()}
    else if(q.k==='tach'){if(!b.querySelector('#kt').disabled)E.push('một đĩa trống mà vẫn bấm được Chia xong')}
    if(xong())E.push('chạm sai mà vẫn tính đúng');if(q.k!=='tach'&&q.k!=='to'&&!(q.k==='lay'&&q.n===1)&&!T.loi)E.push('chạm sai mà không báo');
  }
  if(q.k==='chon')o(q.o.findIndex(x=>x.d)).click();
  else if(q.k==='tim')q.o.forEach((x,i)=>x.d&&o(i).click());
  else if(q.k==='xep')q.o.map((x,i)=>[x.v,i]).sort((a,b)=>a[0]-b[0]).forEach(([,i])=>o(i).click());
  else if(q.k==='lay'){for(let i=0;i<q.n;i++)$$('[data-lay]')[0].click();b.querySelector('#kt').click()}
  else if(q.k==='noi')q.trai.forEach((x,i)=>{$$('[data-s=trai]')[i].click();$$('[data-s=phai]')[q.phai.findIndex(y=>y.k===x.k)].click()});
  else if(q.k==='tach')for(let c=0;c<q.cach;c++){$$('.dia')[0].querySelector('button').click();b.querySelector('#kt').click()}
  return{k:q.k,so:q.so,E,noi:q.noi}};
const chay=async(br,bai)=>{
  const ctx=await br.newContext({viewport:{width:360,height:640},hasTouch:true,reducedMotion:'reduce'}),p=await ctx.newPage();p.on('pageerror',e=>bao('Lỗi JavaScript: '+e.message));await p.route(/^https?:/,r=>r.abort());
  const U='file://'+path.join(GOC,'toan-tien-lop-1.html');await p.goto(U);let tro=0;
  for(const B of bai){
    for(const m of ['xem','in','nha']){await p.evaluate(h=>{location.hash=h},`bai-${B.n}/${m}`);await p.waitForFunction(m=>document.querySelector('#phan [aria-current]')?.dataset.m===m,m);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))bao(`Bài ${B.n}, phần ${m}: tràn ngang`);
      if(m==='xem')for(let i=1;i<B.xem.length;i++)await p.click('[data-tiep]')}
    for(let c=0;c<B.choi.length;c++){const o=`Bài ${B.n}, trò ${c+1}`;
      await p.evaluate(h=>{location.hash=h},`bai-${B.n}/c${c}`);await p.waitForFunction(([n,c])=>document.querySelector('#phan [aria-current]')?.dataset.m==='c'+c&&document.querySelector('#tenBai small').textContent===`Bài ${n}`,[B.n,c]);
      for(let i=0;i<B.choi[c][2];i++){const k=await p.evaluate(lamMotCau,i===0);k.E.forEach(e=>bao(`${o}: ${e} (${k.noi})`));
        if(k.k==='to'){/* tô bằng chuột theo nét mẫu; câu đầu: vạch ngang qua số thì không được tính */
          const D=await p.evaluate(()=>{const q=BE5.tro.q,s=document.querySelector('.to-so svg'),m=s.getScreenCTM();return BE5.V.cacSo(q.so).flatMap(([c,dx])=>BE5.V.NET[c].map(n=>BE5.V.diem(n,12).map(([x,y])=>{const p=new DOMPoint(x+dx,y).matrixTransform(m);return[p.x,p.y]})))});
          if(i===0){const [x,y]=D[0][0];await p.mouse.move(x-60,y+90);await p.mouse.down();await p.mouse.move(x+60,y+95,{steps:4});await p.mouse.up();if(await p.evaluate(()=>BE5.tro.xongCau))bao(o+': vạch bừa mà vẫn tính tô xong')}
          for(const L of D){await p.mouse.move(...L[0]);await p.mouse.down();for(const q of L.slice(1))await p.mouse.move(...q);await p.mouse.up()}}
        if(!await p.evaluate(()=>BE5.tro.xongCau)){bao(`${o}: làm đúng mà không qua được câu "${k.noi}"`);break}
        if(await p.evaluate(()=>{const r=document.querySelector('#tiep').getBoundingClientRect();return r.width<90||r.bottom>innerHeight+1}))bao(`${o}: nút Tiếp nằm ngoài màn hình`);
        await p.click('#tiep')}
      if(!await p.$('.khen'))bao(o+': không tới màn khen');tro++}
    const luu=await p.evaluate(n=>JSON.parse(localStorage.getItem('xdt-be5'))[n],B.n);if(B.choi.some((_,c)=>!(luu['c'+c]>=1)))bao(`Bài ${B.n}: không lưu sao`)}
  await ctx.close();return tro};
(async()=>{
  const br=await pw.chromium.launch(),N=6,T=await Promise.all(Array.from({length:N},(_,i)=>chay(br,BAI.filter((_,j)=>j%N===i))));
  for(const [w,h] of [[320,568],[820,1100],[1366,720]]){const p=await br.newPage({viewport:{width:w,height:h}});await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+path.join(GOC,'toan-tien-lop-1.html'));
    for(const s of ['','bai-7/c2','bai-10/c1','bai-28/c0','bai-9/in']){await p.evaluate(s=>{location.hash=s},s);await p.waitForTimeout(60);if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))bao(`Màn ${w}px #${s}: tràn ngang`)}
    if(w===1366){const so=((await p.pdf({preferCSSPageSize:true,printBackground:true})).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;if(so!==2)bao(`In phiếu bài 9 ra ${so} trang, phải là 2`)}await p.close()}
  await br.close();console.log(`Trình duyệt: chơi hết ${T.reduce((a,b)=>a+b)} trò của ${BAI.length} bài.`);
  console.log(loi.length?'LỖI:\n  '+loi.join('\n  '):'Đạt');process.exit(loi.length?1:0)})();
