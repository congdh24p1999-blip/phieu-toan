/* Thử trang Khoa học tự nhiên (khoa-hoc-tu-nhien.html) qua trình duyệt thật: lớp 6 – 9: đề bốn kì × ba độ khó × hai cấu trúc, ô phạm vi (dạy song song, nối tiếp, tự chọn),
   phiếu từng bài phần Sinh, Word, in A4, link mở sẵn, làm bài online, điện thoại; không còn chữ của trang khác lọt sang đề.
   Chạy: node tools/thu-khtn.js [lớp]   (sau src/build.sh). Ảnh, PDF, Word lưu ở src/out/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const {chromium,devices}=pw;
const PAGE='file://'+path.resolve(__dirname,'../khoa-hoc-tu-nhien.html'),OUT=path.resolve(__dirname,'../src/out');fs.mkdirSync(OUT,{recursive:true});
const LOP=process.argv[2]?[+process.argv[2]]:[6,7,8,9],fails=[];const fail=m=>{fails.push(m);console.log('  LỖI',m)};
const setRadio=(pg,name,v)=>pg.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e||e.disabled)return false;e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));return true},[name,String(v)]);
async function word(pg,id,label){
  const [d]=await Promise.all([pg.waitForEvent('download',{timeout:60000}),pg.click('#'+id)]);
  const f=path.join(OUT,d.suggestedFilename());await d.saveAs(f);const b=fs.readFileSync(f);
  if(!/KHTN/.test(d.suggestedFilename()))fail(`${label}: tên file ${d.suggestedFilename()}`);
  if(b.length<3000||b.slice(0,2).toString()!=='PK')fail(`${label}: file Word lỗi`);else console.log('  Word',label,d.suggestedFilename(),Math.round(b.length/1024),'KB');
}
async function pdf(pg,ten){await pg.emulateMedia({media:'print'});const f=path.join(OUT,ten+'.pdf');await pg.pdf({path:f,preferCSSPageSize:true,format:'A4'});await pg.emulateMedia({media:'screen'});
  return (fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length}
const xem=pg=>pg.evaluate(()=>({q:document.querySelectorAll('#examOut .q').length,t:document.querySelector('#examOut').textContent,k:document.querySelector('#keyOut').textContent,mx:document.querySelectorAll('#mxOut table').length,m:document.querySelector('#mxOut').textContent,d:document.querySelector('#pvDiem').textContent,day:document.querySelector('#pvDay').value}));
(async()=>{
  const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:1300,height:1000},acceptDownloads:true}),pg=await ctx.newPage();
  const errs=[];const nghe=p=>{p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::|Failed to load resource/.test(m.text()))errs.push(m.text())})};nghe(pg);
  await pg.goto(PAGE);await pg.waitForTimeout(500);
  for(const g of LOP){
    await setRadio(pg,'mode','exam');if(!await setRadio(pg,'grade',g))fail('thiếu lớp '+g);await pg.waitForTimeout(200);
    console.log('Lớp '+g+': đề kiểm tra');
    for(const [t,ten] of [['gk1','GIỮA HỌC KÌ I'],['ck1','CUỐI HỌC KÌ I'],['gk2','GIỮA HỌC KÌ II'],['ck2','CUỐI HỌC KÌ II']])for(const [s,n] of [['chuan',21],['ds3',22]])for(const d of ['co_ban','chuan','nang_cao']){
      if(!await setRadio(pg,'term',t))fail('thiếu kì '+t);await pg.selectOption('#struct',s);await setRadio(pg,'diff',d);await pg.waitForTimeout(150);
      const r=await xem(pg);
      if(r.q!==n||!r.t.includes(ten)||!r.t.includes('MÔN: KHOA HỌC TỰ NHIÊN – LỚP '+g)||r.k.length<400||r.mx<2)fail(`đề ${g}${t} ${s} ${d}: ${r.q} câu, ${r.mx} bảng`);
      if(!/Lí Bài.*Hoá Bài.*Sinh Bài.*Điểm: Lí .* đ, Hoá .* đ, Sinh .* đ/.test(r.d))fail(`dòng phạm vi ${g}${t}: ${r.d}`);
      if(!/Điểm theo phân môn: Lí/.test(r.m))fail(`ma trận ${g}${t} thiếu điểm theo phân môn`);
      for(const [ten2,x] of [['đề',r.t],['đáp án',r.k],['ma trận',r.m]])if(/Toán|TOÁN|PHẦN VẬT LÍ|PHẦN HOÁ|undefined|NaN(?!O)|\[object/.test(x))fail(`${ten2} ${g}${t} ${s} ${d}: lọt "${x.match(/.{0,20}(Toán|TOÁN|PHẦN VẬT LÍ|PHẦN HOÁ|undefined|NaN(?!O)|\[object).{0,10}/)[0]}"`);
      if(s==='chuan'){await pg.click('#tabExam');console.log('  ',g,t,d,await pdf(pg,`khtn${g}-de-${t}-${d}`),'trang A4 ·',r.d)}
    }
    if(await setRadio(pg,'term','tn'))fail('có kì tn');
    await setRadio(pg,'term','ck1');await pg.selectOption('#struct','chuan');await setRadio(pg,'diff','chuan');await pg.waitForTimeout(200);
    await word(pg,'wordExam','đề');await word(pg,'wordKey','đáp án');await word(pg,'wordMx','ma trận');
    await pg.click('#tabMx').catch(()=>{});await pg.screenshot({path:path.join(OUT,`khtn${g}-mt.png`)});await pg.click('#tabExam');await pg.screenshot({path:path.join(OUT,`khtn${g}-de.png`)});
    console.log('Lớp '+g+': phiếu bài tập');
    await setRadio(pg,'mode','ws');await setRadio(pg,'wsn',10);await pg.waitForTimeout(200);
    const L=await pg.evaluate(()=>[...document.querySelectorAll('#lesBox input')].map(e=>+e.value));if(L.length!==({6:55,7:42,8:47,9:51})[g])fail(`số bài lớp ${g}: ${L.length}`);
    for(const l of L){const n=await pg.evaluate(l=>{document.querySelectorAll('#lesBox input').forEach(e=>{const want=+e.value===l;if(e.checked!==want){e.checked=want;e.dispatchEvent(new Event('change',{bubbles:true}))}});return document.querySelectorAll('#examOut .q').length},l);if(n<10)fail(`phiếu lớp ${g} bài ${l}: ${n} câu`)}
    await word(pg,'wordExam','phiếu');await setRadio(pg,'mode','exam');
  }
  console.log('Phạm vi bài, link');
  {const g=LOP[LOP.length-1],c=await br.newContext({viewport:{width:1300,height:1000}}),p=await c.newPage();nghe(p);await p.goto(PAGE+`?lop=${g}&ki=gk1`);await p.waitForTimeout(400);
    const goc=await xem(p);if(goc.day!=='ss')fail('mở đầu không phải dạy song song');
    const moLink=async(u,ten,t)=>{const d=await br.newContext(),q=await d.newPage();nghe(q);await q.goto(PAGE+u.slice(u.indexOf('?')));await q.waitForTimeout(500);const r=await xem(q);if(r.t!==t)fail(`mở link ${ten} ra đề khác`);await d.close();return r};
    await p.selectOption('#pvDay','nt');await p.waitForTimeout(300);const nt=await xem(p);if(nt.t===goc.t||nt.day!=='nt')fail('chọn dạy nối tiếp mà đề không đổi');
    if((await moLink(await p.evaluate(()=>deLink()),'nối tiếp',nt.t)).day!=='nt')fail('link nối tiếp không hiện đúng ô chọn');
    await setRadio(p,'term','ck2');await p.waitForTimeout(200);if((await xem(p)).day!=='nt')fail('đổi kì thì mất lựa chọn nối tiếp');
    await p.reload();await p.waitForTimeout(400);await setRadio(p,'term','gk1');
    await p.selectOption('#pvDay','tc');await p.waitForTimeout(200);if(await p.isHidden('#pvHang'))fail('tự chọn mà không hiện các ô bài');
    const S=await p.evaluate(()=>[...document.querySelectorAll('#pvAS option')].map(o=>o.value));
    await p.selectOption('#pvAS',S[1]);await p.waitForTimeout(200);await p.selectOption('#pvBS',S[4]);await p.waitForTimeout(200);await p.selectOption('#pvAL','0').catch(()=>{});await p.waitForTimeout(300);
    const r=await xem(p),u=await p.evaluate(()=>[deLink(),qzLink({time:45,sol:true})]);
    if(r.q!==21||!r.d.includes(`Sinh Bài ${S[1]} – ${S[4]}`)||r.d.includes('Lí Bài'))fail('phạm vi tự chọn: '+r.d);
    if(!/bk=[LHS]/.test(u[0]))fail('link đề thiếu phạm vi bài: '+u[0]);await moLink(u[0],'tự chọn',r.t);
    {const d=await br.newContext({...devices['iPhone 13']}),q=await d.newPage();nghe(q);await q.goto(PAGE+u[1].slice(u[1].indexOf('?')));await q.waitForTimeout(600);const x=await q.evaluate(()=>document.body.innerText);
      if(!x.includes(`Sinh Bài ${S[1]} – ${S[4]}`)||!/Khoa học tự nhiên/.test(x)||/Toán/.test(x.replace(/Xưởng đề Toán/g,'')))fail('trang làm bài online: '+x.slice(0,200));await q.screenshot({path:path.join(OUT,'khtn-online.png')});await d.close()}
    for(const a of ['pvAH','pvAS'])await p.selectOption('#'+a,'0').catch(()=>{});await p.waitForTimeout(200);if((await xem(p)).q!==21)fail('bỏ hết phân môn mà đề hỏng');
    await p.screenshot({path:path.join(OUT,'khtn-pham-vi.png')});
    await p.selectOption('#pvDay','ss');await p.waitForTimeout(300);if((await xem(p)).t!==goc.t)fail('quay về dạy song song không ra đề gốc');await c.close()}
  console.log('Điện thoại');
  {const c=await br.newContext({...devices['iPhone 13']}),m=await c.newPage();nghe(m);await m.goto(PAGE);await m.waitForTimeout(400);
    for(const g of LOP){await setRadio(m,'grade',g);await m.waitForTimeout(100);
      const h=await m.evaluate(()=>{const e=document.querySelector('#gradeHint'),r=document.createRange();r.selectNodeContents(e);return{t:e.textContent,d:new Set([...r.getClientRects()].map(x=>Math.round(x.top))).size}});if(!h.t.includes('KHTN '+g)||h.d!==1)fail(`dòng phạm vi lớp ${g}: "${h.t}", ${h.d} dòng`)}
    for(const mode of ['exam','ws']){await setRadio(m,'mode',mode);if(mode==='exam')await m.evaluate(()=>{const e=document.querySelector('#pvDay');e.value='tc';e.dispatchEvent(new Event('change',{bubbles:true}))});await m.waitForTimeout(300);
      if(await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail(`điện thoại (${mode}): tràn ngang`);await m.screenshot({path:path.join(OUT,`khtn-dien-thoai-${mode}.png`)})}}
  if(errs.length)fail('lỗi JavaScript: '+[...new Set(errs)].slice(0,5).join(' | '));
  await br.close();console.log(fails.length?`${fails.length} lỗi`:'Trang Khoa học tự nhiên: không có lỗi');process.exit(fails.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
