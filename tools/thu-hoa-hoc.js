/* Thử trang Hoá học (hoa-hoc.html) qua trình duyệt thật: các lớp 6 – 12: đề bốn kì (lớp 6, 7 chỉ học kì I) × ba độ khó × hai cấu trúc, phiếu từng bài, Word, in A4,
   link mở sẵn, làm bài online, điện thoại; không còn chữ của trang Toán lọt sang đề.
   Chạy: node tools/thu-hoa-hoc.js   (sau src/build.sh). Ảnh, PDF, Word lưu ở src/out/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const {chromium,devices}=pw;
const PAGE='file://'+path.resolve(__dirname,'../hoa-hoc.html'),OUT=path.resolve(__dirname,'../src/out');fs.mkdirSync(OUT,{recursive:true});
const fails=[];const fail=m=>{fails.push(m);console.log('  LỖI',m)};
const setRadio=(pg,name,v)=>pg.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e||e.disabled)return false;e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));return true},[name,String(v)]);
async function word(pg,id,label){
  const [d]=await Promise.all([pg.waitForEvent('download',{timeout:60000}),pg.click('#'+id)]);
  const f=path.join(OUT,d.suggestedFilename());await d.saveAs(f);const b=fs.readFileSync(f);
  if(/Toan|VatLi/.test(d.suggestedFilename()))fail(`${label}: tên file ${d.suggestedFilename()}`);
  if(b.length<3000||b.slice(0,2).toString()!=='PK')fail(`${label}: file Word lỗi`);else console.log('  Word',label,d.suggestedFilename(),Math.round(b.length/1024),'KB');
}
async function pdf(pg,ten){await pg.emulateMedia({media:'print'});const f=path.join(OUT,ten+'.pdf');await pg.pdf({path:f,preferCSSPageSize:true,format:'A4'});await pg.emulateMedia({media:'screen'});
  return (fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length}
const les=(pg,l)=>pg.evaluate(l=>{document.querySelectorAll('#lesBox input').forEach(e=>{const want=e.value===String(l);if(e.checked!==want){e.checked=want;e.dispatchEvent(new Event('change',{bubbles:true}))}});return document.querySelectorAll('#examOut .q').length},l);
(async()=>{
  const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:1300,height:1000},acceptDownloads:true}),pg=await ctx.newPage();
  const errs=[];const nghe=p=>{p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::|Failed to load resource/.test(m.text()))errs.push(m.text())})};nghe(pg);
  await pg.goto(PAGE);await pg.waitForTimeout(500);
  for(const g of [6,7,8,9,10,11,12]){
  const MONG=g<10?'KHTN (PHẦN HOÁ HỌC)':'HOÁ HỌC';
  await setRadio(pg,'mode','exam');if(!await setRadio(pg,'grade',g))fail('thiếu lớp '+g);await pg.waitForTimeout(200);
  console.log('Lớp '+g+': đề kiểm tra');
  for(const [t,ten] of [['gk1','GIỮA HỌC KÌ I'],['ck1','CUỐI HỌC KÌ I'],['gk2','GIỮA HỌC KÌ II'],['ck2','CUỐI HỌC KÌ II']])if(g>7||t.endsWith('1'))for(const [s,n] of [['chuan',21],['tn',28]])for(const d of ['co_ban','chuan','nang_cao']){
    if(!await setRadio(pg,'term',t))fail('thiếu kì '+t);await pg.selectOption('#struct',s);await setRadio(pg,'diff',d);await pg.waitForTimeout(200);
    const r=await pg.evaluate(()=>({q:document.querySelectorAll('#examOut .q').length,t:document.querySelector('#examOut').textContent,k:document.querySelector('#keyOut').textContent,mx:document.querySelectorAll('#mxOut table').length,m:document.querySelector('#mxOut').textContent}));
    if(r.q!==n||!r.t.includes(ten)||!r.t.includes('MÔN: '+MONG+' – LỚP '+g)||r.k.length<400||r.mx<2)fail(`đề ${g}${t} ${s} ${d}: ${r.q} câu, ${r.mx} bảng`);
    for(const [ten2,x] of [['đề',r.t],['đáp án',r.k],['ma trận',r.m]]){if(/Toán|TOÁN|Vật lí|VẬT LÍ|undefined|NaN(?!O)|\[object/.test(x))fail(`${ten2} ${g}${t} ${s} ${d}: lọt "${x.match(/.{20}(Toán|TOÁN|undefined|NaN(?!O)|\[object).{10}/)?.[0]}"`)}
    if(s==='chuan'){await pg.click('#tabExam');console.log('  ',g,t,s,d,await pdf(pg,`hoa${g}-de-${t}-${d}`),'trang A4')}
  }
  for(const t of g<8?['tn','gk2','ck2']:g<12?['tn']:[])if(await setRadio(pg,'term',t))fail('chưa có kì '+t+' mà vẫn chọn được');
  await setRadio(pg,'term','ck1');await pg.selectOption('#struct','chuan');await setRadio(pg,'diff','chuan');await pg.waitForTimeout(200);
  await word(pg,'wordExam','đề');await word(pg,'wordKey','đáp án');await word(pg,'wordMx','ma trận');
  await pg.click('#tabExam');await pg.screenshot({path:path.join(OUT,`hoa${g}-de.png`)});
  console.log('Lớp '+g+': phiếu bài tập');
  await setRadio(pg,'mode','ws');await setRadio(pg,'wsn',10);await pg.waitForTimeout(200);
  const L=await pg.evaluate(()=>[...document.querySelectorAll('#lesBox input')].map(e=>e.value));if(L.length!==({6:9,7:6,8:12,9:18,10:23,11:25,12:30})[g])fail(`số bài lớp ${g}: ${L.length}`);
  {const t=await pg.evaluate(()=>document.querySelector('#lesBox').textContent);if(!({6:/Chương II\. Chất quanh ta/,7:/Chương I\. Nguyên tử/,8:/Chương I\. Phản ứng hoá học/,9:/Chương VI\. Kim loại/,10:/Chương 1\. Cấu tạo nguyên tử/,11:/Chương 1\. Cân bằng hoá học/,12:/Chương 1\. Ester – Lipid/})[g].test(t)||!({6:/Chương IV\./,7:/Chương II\./,8:/Chương II\./,9:/Chương X\./,10:/Chương 7\./,11:/Chương 6\./,12:/Chương 8\./})[g].test(t)||/lượng giác|Cấp số|dao động/i.test(t))fail('tên chương ở mục chọn bài: '+t.slice(0,120))}
  let nt=[];for(const l of L){const n=await les(pg,l);if(n<10)fail(`phiếu bài ${l}: ${n} câu`);nt.push(await pdf(pg,`hoa${g}-phieu-${l}`))}console.log('   phiếu 10 câu, số trang A4 theo bài:',nt.join(' '));
  await word(pg,'wordExam','phiếu');await word(pg,'wordKey','đáp án phiếu');await pg.screenshot({path:path.join(OUT,`hoa${g}-phieu.png`)});
  }
  await require('./thu-tot-nghiep.js')(br,'hoa',fail);
  console.log('Link mở sẵn, làm bài online');
  {const u=await pg.evaluate(()=>deLink());if(!/hoa-hoc\.html\?/.test(u))fail('link đề: '+u);
    const a=await pg.evaluate(()=>document.querySelector('#examOut').textContent.length),p=await (await br.newContext()).newPage();nghe(p);await p.goto(PAGE+u.slice(u.indexOf('?')));await p.waitForTimeout(500);
    if(await p.evaluate(()=>document.querySelector('#examOut').textContent.length)!==a)fail('đề mở từ link khác đề gốc');await p.context().close()}
  {await setRadio(pg,'mode','exam');await setRadio(pg,'term','gk1');await pg.waitForTimeout(200);const u=await pg.evaluate(()=>qzLink({time:45,sol:true}));
    if(u){if(!/hoa-hoc\.html\?/.test(u))fail('link online: '+u);const c=await br.newContext({...devices['iPhone 13']}),p=await c.newPage();nghe(p);await p.goto(PAGE+u.slice(u.indexOf('?')));await p.waitForTimeout(600);
      const t=await p.evaluate(()=>document.body.innerText);if(!/Hoá học/.test(t)||/Toán/.test(t.replace(/Xưởng đề Toán/g,'')))fail('trang làm bài: '+t.slice(0,200));await p.screenshot({path:path.join(OUT,'hoa-online.png')});console.log('  trang làm bài mở được');await c.close()}else fail('không lấy được link làm bài online')}
  console.log('Chọn phạm vi bài khi ra đề');
  {const c=await br.newContext({viewport:{width:1300,height:1000}}),p=await c.newPage();nghe(p);await p.goto(PAGE+'?lop=11&ki=gk1');await p.waitForTimeout(400);
    const tt=q=>q.evaluate(()=>({a:document.querySelector('#pvA').value,b:document.querySelector('#pvB').value,t:document.querySelector('#examOut').textContent,q:document.querySelectorAll('#examOut .q').length})),goc=await tt(p);
    await p.selectOption('#pvA','1');await p.selectOption('#pvB','6');await p.waitForTimeout(300);const r=await tt(p),u=await p.evaluate(()=>[deLink(),qzLink({time:45,sol:true})]);
    if(r.a!=='1'||r.b!=='6'||r.q!==21||r.t===goc.t)fail('đổi phạm vi bài mà đề không đổi theo');
    if(!/bk=1-6/.test(u[0]))fail('link đề thiếu phạm vi bài: '+u[0]);
    for(const [i,x] of u.entries()){const d=await br.newContext(),q=await d.newPage();nghe(q);await q.goto(PAGE+x.slice(x.indexOf('?')));await q.waitForTimeout(500);
      if(i){if(!(await q.evaluate(()=>document.body.innerText)).includes('Bài 1 – 6'))fail('trang làm bài online không ghi phạm vi bài')}else if((await tt(q)).t!==r.t)fail('mở link phạm vi bài ra đề khác');await d.close()}
    await p.click('#pvMac');await p.waitForTimeout(300);const v=await tt(p);if(v.a!==goc.a||v.b!==goc.b||v.t!==goc.t)fail('nút về phạm vi của kì không trả lại đề gốc');await c.close()}
  console.log('Điện thoại');
  {const c=await br.newContext({...devices['iPhone 13']}),m=await c.newPage();nghe(m);
    await m.goto(PAGE);await m.waitForTimeout(400);
    for(const g of [6,7,8,9,10,11,12]){await setRadio(m,'grade',g);await m.waitForTimeout(100);
      const h=await m.evaluate(()=>{const e=document.querySelector('#gradeHint'),r=document.createRange();r.selectNodeContents(e);return{t:e.textContent,d:new Set([...r.getClientRects()].map(x=>Math.round(x.top))).size}});
      if(!new RegExp(` ${g}[,:].*Bài \\d`).test(h.t)||h.d!==1)fail(`dòng phạm vi lớp ${g}: "${h.t}", ${h.d} dòng`)}
    for(const mode of ['exam','ws']){await m.goto(PAGE);await m.waitForTimeout(400);await setRadio(m,'mode',mode);await m.waitForTimeout(300);
      if(await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail(`điện thoại (${mode}): tràn ngang`);await m.screenshot({path:path.join(OUT,`hoa-dien-thoai-${mode}.png`)})}}
  if(errs.length)fail('lỗi JavaScript: '+[...new Set(errs)].slice(0,5).join(' | '));
  await br.close();console.log(fails.length?`${fails.length} lỗi`:'Trang Hoá học: không có lỗi');process.exit(fails.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
