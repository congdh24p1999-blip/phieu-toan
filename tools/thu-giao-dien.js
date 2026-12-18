/* Thử trang qua trình duyệt thật (Playwright, Chromium), thay cho các script ui*.py, wstest.py, wordtest.py.
   Kiểm tra:
   – trang mở không lỗi JavaScript;
   – đề kiểm tra: mọi lớp × mọi kì có đề, đáp án, ma trận; tải Word đề, đáp án, ma trận;
   – phiếu bài tập: mọi bài học của lớp 1, 2, 6 – 12 tạo được phiếu 10 câu; tải Word phiếu và đáp án;
   – in A4: một số phiếu 10 câu một bài vừa 1 trang (wsPrintFit thu chữ khi cần; lớp 1, 2 nhiều hình chỉ cảnh báo);
   – điện thoại (390 px): không tràn ngang, nút và link bấm được cao từ 44 px.
   Chạy: node tools/thu-giao-dien.js   (sau src/build.sh). Ảnh, file Word lưu ở src/out/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const {chromium,devices}=pw;
const PAGE='file://'+path.resolve(__dirname,'../index.html'),OUT=path.resolve(__dirname,'../src/out');fs.mkdirSync(OUT,{recursive:true});
const fails=[];const fail=m=>{fails.push(m);console.log('  LỖI',m)};
const warn=m=>console.log('  CẢNH BÁO',m);
/* đổi lớp thì trang tải file lop/<lớp>.js: chờ tải xong (tối đa 15 giây) */
const setRadio=async(pg,name,v)=>{const ok=await pg.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e||e.disabled)return false;e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));return true},[name,v]);
  if(ok&&name==='grade')await pg.waitForFunction(g=>typeof lopHas!=='function'||lopHas(g)&&!document.querySelector('.lopload'),v,{timeout:15000});return ok};
const nQ=pg=>pg.evaluate(()=>document.querySelectorAll('#examOut .q').length);
async function word(pg,id,label){
  const [d]=await Promise.all([pg.waitForEvent('download',{timeout:60000}),pg.click('#'+id)]);
  const f=path.join(OUT,d.suggestedFilename());await d.saveAs(f);const b=fs.readFileSync(f);
  if(b.length<3000||b.slice(0,2).toString()!=='PK')fail(`${label}: file Word lỗi (${b.length} byte)`);else console.log('  Word',label,Math.round(b.length/1024),'KB');
}
(async()=>{
  const br=await chromium.launch();
  const ctx=await br.newContext({viewport:{width:1300,height:1000},acceptDownloads:true});const pg=await ctx.newPage();
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/net::|Failed to load resource/.test(m.text()))errs.push(m.text())});
  await pg.goto(PAGE);await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(500);

  console.log('Đề kiểm tra');
  for(const g of [6,7,8,9,10,11,12]){await setRadio(pg,'grade',g);await pg.waitForTimeout(100);
    for(const t of ['gk1','ck1','gk2','ck2','tn']){if(!await setRadio(pg,'term',t))continue;await pg.waitForTimeout(150);
      const r=await pg.evaluate(()=>({q:document.querySelectorAll('#examOut .q').length,key:(document.querySelector('#keyOut')||{}).textContent?.length||0,mx:document.querySelectorAll('#mxOut table').length}));
      if(r.q<10||r.key<200||(t!=='tn'&&!r.mx))fail(`đề lớp ${g} ${t}: ${JSON.stringify(r)}`);}
  }
  await setRadio(pg,'grade',8);await setRadio(pg,'term','ck2');await pg.waitForTimeout(200);
  await word(pg,'wordExam','đề 8 ck2');await word(pg,'wordKey','đáp án 8 ck2');await word(pg,'wordMx','ma trận 8 ck2');

  console.log('Đề theo ma trận của trường');
  for(const [g,t,k,nq,nt] of [[9,'ck1','pbnt',21,2],[12,'ck1','ql1',22,3]]){
    await setRadio(pg,'grade',g);await setRadio(pg,'term',t);await pg.selectOption('#struct',k);await pg.waitForTimeout(250);
    const r=await pg.evaluate(()=>({q:document.querySelector('#examOut .sheet').querySelectorAll('.q').length,mx:document.querySelectorAll('#mxOut table').length,key:(document.querySelector('#keyOut')||{}).textContent?.length||0}));
    if(r.q!==nq||r.mx<nt||r.key<200)fail(`đề ma trận ${k}: ${JSON.stringify(r)}`);else console.log('  ',k,r.q,'câu,',r.mx,'bảng ma trận');
    if(k==='ql1'){await word(pg,'wordExam','đề ma trận '+k);await word(pg,'wordMx','ma trận '+k)}
  }
  await pg.selectOption('#struct','chuan');

  console.log('Phiếu bài tập');
  await setRadio(pg,'mode','ws');await setRadio(pg,'wsn',10);await pg.waitForTimeout(200);
  for(const g of [1,2,6,7,8,9,10,11,12]){await setRadio(pg,'grade',g);await pg.waitForTimeout(150);
    const les=await pg.evaluate(()=>[...document.querySelectorAll('#lesBox input')].map(e=>e.value));let bad=0;
    for(const l of les){
      const n=await pg.evaluate(l=>{document.querySelectorAll('#lesBox input').forEach(e=>{const want=e.value===l;if(e.checked!==want){e.checked=want;e.dispatchEvent(new Event('change',{bubbles:true}))}});return document.querySelectorAll('#examOut .q').length},l);
      if(n<10){bad++;fail(`phiếu lớp ${g} bài ${l}: chỉ ${n} câu`)}}
    console.log('  lớp',g,les.length,'bài',bad?bad+' bài lỗi':'đủ');
  }
  await setRadio(pg,'grade',8);await pg.waitForTimeout(150);
  await word(pg,'wordExam','phiếu lớp 8');await word(pg,'wordKey','đáp án phiếu lớp 8');
  await setRadio(pg,'grade',2);await pg.waitForTimeout(150);
  {const ex=await pg.evaluate(()=>({dis:document.querySelector('input[name=mode][value=exam]').disabled,mode:document.body.dataset.mode}));if(!ex.dis||ex.mode!=='ws')fail('lớp 2: chưa khoá chế độ đề kiểm tra '+JSON.stringify(ex))}
  await word(pg,'wordExam','phiếu lớp 2');await word(pg,'wordKey','đáp án phiếu lớp 2');

  console.log('In A4: phiếu 10 câu một bài (các phiếu này phải vừa 1 trang)');
  for(const [g,l] of [[6,1],[6,6],[8,1],[8,6],[1,4],[2,29]]){
    await setRadio(pg,'grade',g);await pg.waitForTimeout(150);
    await pg.evaluate(l=>{document.querySelectorAll('#lesBox input').forEach(e=>{const want=e.value===String(l);if(e.checked!==want){e.checked=want;e.dispatchEvent(new Event('change',{bubbles:true}))}})},l);
    await pg.click('#tabExam');await pg.emulateMedia({media:'print'});
    const f=path.join(OUT,`phieu-${g}-${l}.pdf`);await pg.pdf({path:f,format:'A4'});await pg.emulateMedia({media:'screen'});
    const pages=(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
    console.log('  lớp',g,'bài',l,pages,'trang');if(pages>1)(g<=2?warn:fail)(`phiếu 10 câu lớp ${g} bài ${l} in ra ${pages} trang`);/* lớp 1, 2 nhiều hình vẽ (đồng hồ, đồ vật) nên có thể sang trang 2 */
  }
  await pg.screenshot({path:path.join(OUT,'thu-giao-dien.png')});

  console.log('Điện thoại');
  const mc=await br.newContext({...devices['iPhone 13']});const m=await mc.newPage();m.on('pageerror',e=>errs.push(e.message));
  for(const mode of ['exam','ws']){
    await m.goto(PAGE);await m.waitForTimeout(400);await setRadio(m,'mode',mode);await m.waitForTimeout(300);
    const r=await m.evaluate(()=>{const over=document.documentElement.scrollWidth>innerWidth+1;
      const small=[...document.querySelectorAll('a[href],button,.seg label,.lesbox label,label.switch,summary')].filter(e=>{if(e.closest('.sheet,#examOut,#keyOut,#mxOut,p'))return false;/* link giữa câu chữ được miễn (WCAG 2.5.8) */const b=e.getBoundingClientRect();return b.width>0&&b.height>0&&getComputedStyle(e).visibility!=='hidden'&&b.height<43.5}).map(e=>(e.innerText||e.getAttribute('aria-label')||e.id).trim().slice(0,25)+' '+Math.round(e.getBoundingClientRect().height)+'px');
      return{over,small}});
    if(r.over)fail(`điện thoại (${mode}): tràn ngang`);
    if(r.small.length)fail(`điện thoại (${mode}): ${r.small.length} nút/link thấp hơn 44 px: ${r.small.slice(0,8).join('; ')}`);
    await m.screenshot({path:path.join(OUT,`dien-thoai-${mode}.png`)});
  }
  if(errs.length)fail('lỗi JavaScript: '+[...new Set(errs)].slice(0,5).join(' | '));
  await br.close();
  console.log(fails.length?`${fails.length} lỗi`:'Giao diện: không có lỗi');process.exit(fails.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
