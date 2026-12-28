/* Thử trang qua trình duyệt thật (Playwright, Chromium), thay cho các script ui*.py, wstest.py, wordtest.py.
   Kiểm tra:
   – trang mở không lỗi JavaScript;
   – đề kiểm tra: mọi lớp × mọi kì có đề, đáp án, ma trận; tải Word đề, đáp án, ma trận;
   – phiếu bài tập: mọi bài học của lớp 1 – 12 tạo được phiếu 10 câu; tải Word phiếu và đáp án;
   – in A4: một số phiếu 10 câu một bài vừa 1 trang (wsPrintFit thu chữ khi cần; tiểu học nhiều hình chỉ cảnh báo);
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
  /* lớp 1: chỉ có cuối kì I và cuối năm, 12 câu, in vừa 2 trang; tham số cấu trúc của cấp 2, 3 không dùng */
  await setRadio(pg,'grade',1);await pg.waitForTimeout(150);
  for(const t of ['gk1','gk2','tn'])if(await setRadio(pg,'term',t))fail('lớp 1 không có kì '+t);
  for(const [t,ten] of [['ck1','CUỐI HỌC KÌ I'],['ck2','CUỐI NĂM HỌC']])for(const d of ['co_ban','chuan','nang_cao']){
    await setRadio(pg,'term',t);await setRadio(pg,'diff',d);await pg.waitForTimeout(150);
    const r=await pg.evaluate(()=>({q:document.querySelectorAll('#examOut .q').length,t:document.querySelector('#examOut .title').textContent,k:document.querySelector('#keyOut').textContent.length,mx:document.querySelectorAll('#mxOut table').length,s:document.querySelector('#struct').hidden,time:/35 phút/.test(document.querySelector('#examOut').textContent),lbl:document.querySelector('#ck2Lbl').textContent,x:/undefined|NaN|null/.test(document.querySelector('#examOut').textContent+document.querySelector('#keyOut').textContent+document.querySelector('#mxOut').textContent)}));
    if(r.q!==12||!r.t.includes(ten)||r.k<400||r.mx!==2||!r.s||!r.time||r.lbl!=='Cuối năm'||r.x)fail(`đề lớp 1 ${t} ${d}: ${JSON.stringify(r)}`);
    await pg.click('#tabExam');await pg.emulateMedia({media:'print'});const f=path.join(OUT,`de-1-${t}-${d}.pdf`);await pg.pdf({path:f,preferCSSPageSize:true,format:'A4'});await pg.emulateMedia({media:'screen'});
    const n=(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;if(n>2)warn(`đề lớp 1 ${t} ${d} in ra ${n} trang`)}
  await word(pg,'wordExam','đề 1 ck2');await word(pg,'wordKey','đáp án 1 ck2');await word(pg,'wordMx','ma trận 1 ck2');await setRadio(pg,'diff','chuan');
  /* lớp 2 – 5: lớp 2, 3 có cuối kì I, cuối năm; lớp 4, 5 thêm giữa kì; 11 câu, 40 phút */
  for(const g of [2,3,4,5]){await setRadio(pg,'grade',g);await pg.waitForTimeout(400);
    for(const [t,ten] of [['gk1','GIỮA HỌC KÌ I'],['ck1','CUỐI HỌC KÌ I'],['gk2','GIỮA HỌC KÌ II'],['ck2','CUỐI NĂM HỌC'],['tn','']])for(const d of ['co_ban','chuan','nang_cao']){
      const co=await setRadio(pg,'term',t),can=t==='ck1'||t==='ck2'||(g>3&&t!=='tn');if(co!==can)fail(`lớp ${g} kì ${t}: ${co?'không được có':'thiếu'}`);if(!co)continue;
      await setRadio(pg,'diff',d);await pg.waitForTimeout(150);
      const r=await pg.evaluate(()=>({q:document.querySelectorAll('#examOut .q').length,t:document.querySelector('#examOut .title').textContent,k:document.querySelector('#keyOut').textContent.length,mx:document.querySelectorAll('#mxOut table').length,s:document.querySelector('#struct').hidden,time:/40 phút/.test(document.querySelector('#examOut').textContent),l:document.querySelector('#examOut').textContent.includes('LỚP '+state.grade),lbl:document.querySelector('#ck2Lbl').textContent}));
      if(r.q!==11||!r.t.includes(ten)||r.k<400||r.mx!==2||!r.s||!r.time||!r.l||r.lbl!=='Cuối năm')fail(`đề lớp ${g} ${t} ${d}: ${JSON.stringify(r)}`);
      await pg.click('#tabExam');await pg.emulateMedia({media:'print'});const f=path.join(OUT,`de-${g}-${t}-${d}.pdf`);await pg.pdf({path:f,preferCSSPageSize:true,format:'A4'});await pg.emulateMedia({media:'screen'});
      const n=(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;if(n>2)warn(`đề lớp ${g} ${t} ${d} in ra ${n} trang`)}
    await word(pg,'wordExam',`đề ${g} ck2`);await word(pg,'wordKey',`đáp án ${g} ck2`);await word(pg,'wordMx',`ma trận ${g} ck2`);await setRadio(pg,'diff','chuan')}
  await setRadio(pg,'grade',8);await setRadio(pg,'term','ck2');await pg.waitForTimeout(200);if(await pg.evaluate(()=>document.querySelector('#struct').hidden||document.querySelector('#ck2Lbl').textContent!=='Cuối kì II'))fail('lớp 8: ô cấu trúc hoặc nhãn kì chưa trở lại');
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
  /* ô chọn bài: lúc đầu đóng, bấm mới xổ; một chương mở một lúc; tóm tắt đúng; Xong, Esc, bấm ra ngoài đều đóng */
  {await setRadio(pg,'grade',6);await pg.waitForTimeout(150);
    const x=()=>pg.evaluate(()=>({mo:document.querySelector('#lesDet').open,thay:document.querySelector('#lesBox').checkVisibility({contentVisibilityAuto:true}),ch:document.querySelectorAll('#lesBox details[open]').length,s:document.querySelector('#lesSum').textContent,n:document.querySelectorAll('#lesBox input:checked').length}));
    const can=async(ten,f)=>{const r=await x();if(!f(r))fail(`ô chọn bài, ${ten}: ${JSON.stringify(r)}`)};
    await can('lúc đầu',r=>!r.mo&&!r.thay&&r.n===1&&/^Bài \d+\. ./.test(r.s));
    await pg.click('#lesDet>summary');await can('bấm mở',r=>r.mo&&r.thay&&r.ch===1);
    await pg.click('#lesBox details:nth-child(2)>summary');await can('mở chương hai',r=>r.ch===1);
    await pg.click('#lesBox details:nth-child(2) label');await can('chọn thêm bài',r=>r.mo&&r.n===2&&r.s==='Đã chọn 2 bài');
    await pg.click('#lesDone');await can('nút Xong',r=>!r.mo&&r.n===2);
    await pg.click('#lesDet>summary');await pg.keyboard.press('Escape');await can('phím Esc',r=>!r.mo);
    await pg.click('#lesDet>summary');await pg.click('#sec2');await can('bấm ra ngoài',r=>!r.mo);
    await pg.click('#lesDet>summary');await pg.click('#lesNone');await can('bỏ chọn tất cả',r=>r.mo&&!r.n&&r.s==='Bấm để chọn bài');await pg.click('#lesDone')}
  for(const g of [1,2,3,4,5,6,7,8,9,10,11,12]){await setRadio(pg,'grade',g);await pg.waitForTimeout(150);
    const les=await pg.evaluate(()=>[...document.querySelectorAll('#lesBox input')].map(e=>e.value));let bad=0;
    for(const l of les){
      const n=await pg.evaluate(l=>{document.querySelectorAll('#lesBox input').forEach(e=>{const want=e.value===l;if(e.checked!==want){e.checked=want;e.dispatchEvent(new Event('change',{bubbles:true}))}});return document.querySelectorAll('#examOut .q').length},l);
      if(n<10){bad++;fail(`phiếu lớp ${g} bài ${l}: chỉ ${n} câu`)}}
    console.log('  lớp',g,les.length,'bài',bad?bad+' bài lỗi':'đủ');
  }
  await setRadio(pg,'grade',8);await pg.waitForTimeout(150);
  await word(pg,'wordExam','phiếu lớp 8');await word(pg,'wordKey','đáp án phiếu lớp 8');
  await setRadio(pg,'grade',2);await pg.waitForTimeout(150);
  for(const g of [2,3,4,5]){await setRadio(pg,'grade',g);await pg.waitForTimeout(150);await word(pg,'wordExam','phiếu lớp '+g);await word(pg,'wordKey','đáp án phiếu lớp '+g)}

  console.log('In A4: phiếu 10 câu một bài (các phiếu này phải vừa 1 trang)');
  for(const [g,l] of [[6,1],[6,6],[8,1],[8,6],[1,4],[2,29],[3,50],[4,31],[5,50]]){
    await setRadio(pg,'grade',g);await pg.waitForTimeout(150);
    await pg.evaluate(l=>{document.querySelectorAll('#lesBox input').forEach(e=>{const want=e.value===String(l);if(e.checked!==want){e.checked=want;e.dispatchEvent(new Event('change',{bubbles:true}))}})},l);
    await pg.click('#tabExam');await pg.emulateMedia({media:'print'});
    const f=path.join(OUT,`phieu-${g}-${l}.pdf`);await pg.pdf({path:f,format:'A4'});await pg.emulateMedia({media:'screen'});
    const pages=(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
    console.log('  lớp',g,'bài',l,pages,'trang');if(pages>1)(g<=5?warn:fail)(`phiếu 10 câu lớp ${g} bài ${l} in ra ${pages} trang`);/* tiểu học nhiều hình vẽ (đồng hồ, đồ vật) nên có thể sang trang 2 */
  }
  await pg.screenshot({path:path.join(OUT,'thu-giao-dien.png')});

  console.log('Kì theo ngày, link mở sẵn đề, lối tắt bộ đề ôn');
  {
    /* phần này kiểm tra lựa chọn được giữ sau khi tải lại, nên mở qua http như trang thật: với file://, Chromium có lúc làm mất localStorage, sessionStorage khi tải lại trang */
    const GOC=path.resolve(__dirname,'..'),sv=require('http').createServer((q,r)=>{const f=path.join(GOC,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'})[path.extname(f)]||'application/octet-stream'});r.end(b)})});
    await new Promise(ok=>sv.listen(0,'127.0.0.1',ok));sv.unref();const TRANG=`http://127.0.0.1:${sv.address().port}/index.html`;
    const mo=async(q,o={})=>{const c=await br.newContext({viewport:{width:1300,height:1000}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
      await p.clock.setFixedTime(new Date((o.ngay||'2026-12-22')+'T10:00:00'));
      if(o.luu)await p.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('xuong-de-thi-v1',s)}},JSON.stringify(o.luu));
      await p.goto(TRANG+q);await p.waitForTimeout(500);return p};
    const xem=p=>p.evaluate(()=>({g:state.grade,k:state.kind,d:state.diff,s:state.struct,c:state.code,nv:state.nv,m:state.mode,w:state.mode==='ws'?wsSel().join('.')+'/'+state.wsn+'/'+state.wsk:'',term:(document.querySelector('input[name=term]:checked')||{}).value,q:location.search,sc:state.school}));
    const dung=(ten,r,w)=>{for(const k in w)if(r[k]!==w[k])fail(`${ten}: ${k} = ${r[k]}, cần ${w[k]}`)};
    for(const [ngay,k] of [['2026-08-01','gk1'],['2026-11-14','gk1'],['2026-11-15','ck1'],['2027-01-17','ck1'],['2027-01-18','gk2'],['2027-03-31','gk2'],['2027-04-01','ck2'],['2027-07-31','ck2']]){
      const p=await mo('',{ngay});dung('ngày '+ngay,await xem(p),{k,term:k,g:8});await p.context().close()}
    /* người dùng cũ: chưa chọn kì thì theo ngày, đã chọn thì giữ */
    let p=await mo('',{luu:{grade:9,kind:'gk1',code:'101',school:'Nguyễn Du'}});dung('bản cũ, giữa kì I',await xem(p),{g:9,k:'ck1',sc:'Nguyễn Du'});
    await setRadio(p,'term','gk1');await p.reload();await p.waitForTimeout(400);dung('đã tự chọn giữa kì I',await xem(p),{g:9,k:'gk1'});await p.context().close();
    p=await mo('',{luu:{grade:9,kind:'ck2',code:'101'}});dung('bản cũ, cuối kì II',await xem(p),{k:'ck2'});await p.context().close();
    /* link ngắn, link đủ mục, link phiếu, link sai */
    p=await mo('?lop=9&ki=ck1&tu=zalo',{luu:{grade:7,kind:'gk2',kp:1,diff:'nang_cao',code:'555',school:'Nguyễn Du'}});dung('link ngắn',await xem(p),{g:9,k:'ck1',term:'ck1',d:'chuan',c:'101',q:'',sc:'Nguyễn Du'});
    await setRadio(p,'grade',6);await p.waitForTimeout(600);await p.reload();await p.waitForTimeout(400);dung('đổi lớp sau khi mở link rồi tải lại',await xem(p),{g:6,k:'ck1'});await p.context().close();
    for(const [ten,luu] of [['đề nâng cao, 3 mã',{grade:12,kind:'gk2',kp:1,diff:'nang_cao',code:'347',nv:3,ext:true}],['đề ma trận trường',{grade:12,kind:'ck1',kp:1,struct:'ql1',code:'258'}],['đề vào 10',{grade:9,kind:'tn',kp:1,struct:'tl100',code:'207'}],
      ['cấu trúc tự chọn',{grade:8,kind:'ck1',kp:1,struct:'custom',cs:{n1:16,n2:1,n3:4,n4:3,p1:0.25,p3:0.25},code:'120'}],['phiếu bài tập',{grade:7,mode:'ws',les:{7:[3,4]},wsn:15,wsk:'nlc',code:'412'}],['đề lớp 2',{grade:2,kind:'ck1',kp:1,code:'305'}],['đề lớp 4',{grade:4,kind:'gk2',kp:1,diff:'nang_cao',code:'415'}],['phiếu lớp 5',{grade:5,mode:'ws',les:{5:[36,41]},wsn:15,code:'127'}],['đề lớp 1',{grade:1,kind:'ck2',kp:1,diff:'nang_cao',code:'205'}],['phiếu lớp 2',{grade:2,mode:'ws',les:{2:[5]},code:'130'}]]){
      const a=await mo('',{luu}),u=await a.evaluate(()=>deLink()),b=await mo(u.slice(u.indexOf('?')));
      const de=x=>x.evaluate(()=>[document.querySelector('#examOut').textContent.replace(/PHÒNG GD.*?Mã đề/s,''),document.querySelector('#keyOut').textContent.length].join('|'));
      const [x,y]=[await xem(a),await xem(b)];for(const k of ['g','k','d','s','c','nv','m','w'])if(x.m==='exam'||k!=='k')if(x[k]!==y[k])fail(`link ${ten}: ${k} ${x[k]} ≠ ${y[k]} (${u})`);
      if(await de(a)!==await de(b))fail(`link ${ten}: đề mở từ link khác đề gốc (${u})`);else console.log('  link',ten,'đúng đề');
      await a.context().close();await b.context().close()}
    p=await mo('?lop=15&ki=abc&kho=x&ct=y&ma=&nv=9&bai=z');dung('link sai',await xem(p),{g:8,d:'chuan',s:'chuan',c:'101',nv:4});if(await nQ(p)<10)fail('link sai: không ra đề');
    /* lối tắt: đủ lớp, đủ kì, file và mục trên trang có thật */
    const ROOT=path.resolve(__dirname,'..');
    for(const g of [1,2,3,4,5,6,7,8,9,10,11,12]){await setRadio(p,'grade',g);for(const t of ['ck1','ck2','tn']){if(!await setRadio(p,'term',t))continue;await p.waitForTimeout(120);
      const L=await p.evaluate(()=>{const e=document.querySelector('#boDe');return e.hidden?null:[...e.querySelectorAll('a')].map(a=>a.getAttribute('href'))});
      if(!L||L.length!==2){fail(`lối tắt lớp ${g} ${t}: thiếu`);continue}
      if(!fs.existsSync(path.join(ROOT,L[0])))fail(`lối tắt lớp ${g} ${t}: không có ${L[0]}`);
      const [h,n]=L[1].split('#'),s=fs.readFileSync(path.join(ROOT,h),'utf8');if(n&&!s.includes(`id="${n}"`))fail(`lối tắt lớp ${g} ${t}: ${L[1]} không có mục này`);}}
    await setRadio(p,'grade',8);await setRadio(p,'term','gk2');await p.waitForTimeout(150);if(await p.isVisible('#boDe'))fail('lối tắt không nên hiện ở giữa kì');
    await p.context().close();
    /* 5 câu mỗi ngày: đủ 12 lớp, đúng lớp, đúng 5 câu */
    for(const g of [1,2,3,4,5,9]){p=await mo('?moingay='+g);await p.waitForTimeout(300);const t=await p.evaluate(()=>document.body.innerText),q=new URL(p.url()).searchParams;
      if(+q.get('g')!==g||!t.includes('5 câu Toán mỗi ngày')||!new RegExp(`Toán ${g} ·`).test(t)||!/\b5 câu\b/.test(t)||q.get('les').split('.').length!==5||/NaN|undefined/.test(t))fail(`5 câu mỗi ngày lớp ${g}: ${p.url().slice(-120)} | ${t.slice(0,160)}`);await p.context().close()}
    /* nút chép link và sự kiện đếm lượt tải ở trang đề ôn */
    {const c=await br.newContext({viewport:{width:1300,height:1000}});const q=await c.newPage();await q.addInitScript(()=>{window.__c='';try{Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__c=t;return Promise.resolve()}}})}catch(e){}});
      await q.goto(PAGE);await q.waitForTimeout(400);await q.click('#copyLink');await q.waitForTimeout(100);
      const r=await q.evaluate(()=>[window.__c,document.querySelector('#bugToast').textContent]);if(!/\/phieu-toan\/\?lop=8&ki=\w+&ma=101$/.test(r[0])||!/Đã chép link đề/.test(r[1]))fail('nút Chép link: '+r.join(' | '));
      for(const [f,sel,w] of [['de-on-hk1.html','a[href$="Toan9_De3.pdf"]','tai-pdf/9-ck1'],['de-on-hk1.html','a[href$="Toan6_De1.docx"]','tai-word/6-ck1'],['de-on-hk1.html','a[href$="Toan2_De5.pdf"]','tai-pdf/2-ck1'],['de-on-hk2.html','a[href$="Toan11_HK2_tron-bo.zip"]','tai-zip/11-ck2'],['de-on-tn.html','a[href$="2027.pdf"]','tai-pdf/12-tn'],['de-on-vao-10.html','a[href$="2027.pdf"]','tai-pdf/9-tn'],['de-on-vao-10.html','a[href$="tron-bo.zip"]','tai-zip/9-tn']]){
        await q.goto('file://'+path.join(ROOT,f));
        const ev=await q.evaluate(s=>{const o=[];window.goatcounter.count=x=>o.push(x.path);const a=document.querySelector(s);addEventListener('click',e=>e.preventDefault());a.click();return o.join()},sel);
        if(ev!==w)fail(`${f}: đếm lượt tải ra "${ev}", cần "${w}"`)}
      /* trang đề ôn học kì: chọn lớp nào chỉ hiện lớp đó, link #lop-9 mở thẳng lớp 9, tắt JavaScript vẫn đủ 12 lớp */
      const hien=()=>q.evaluate(()=>[...document.querySelectorAll('.lop')].filter(x=>x.offsetHeight).map(x=>x.id).join()+'|'+document.querySelector('#chonLop').value+'|'+document.querySelector('#cau-truc').open);
      for(const f of ['de-on-hk1.html','de-on-hk2.html']){const u='file://'+path.join(ROOT,f),can=async(ten,w)=>{const r=await hien();if(r!==w)fail(`${f}, ${ten}: ${r}, cần ${w}`)};
        await q.goto('about:blank');await q.goto(u);await can('mới mở','||false');
        await q.selectOption('#chonLop','4');await can('chọn lớp 4','lop-4|4|false');if(!q.url().endsWith('#lop-4'))fail(`${f}: địa chỉ không đổi theo lớp (${q.url()})`);
        await q.reload();await can('tải lại','lop-4|4|false');
        await q.goto('about:blank');await q.goto(u+'#lop-9');await can('link #lop-9','lop-9|9|false');
        await q.evaluate(()=>{location.hash='#lop-12'});await q.waitForTimeout(50);await can('đổi sang #lop-12','lop-12|12|false');
        await q.goto('about:blank');await q.goto(u+'#cau-truc');await can('link #cau-truc','||true')}
      /* hai trang bộ 15 đề: mới mở chỉ có nút tải và ô chọn; chọn mức nào chỉ hiện mức đó, link tới mức, phần đọc đề, từng câu mở đúng chỗ */
      for(const f of ['de-on-tn.html','de-on-vao-10.html']){const u='file://'+path.join(ROOT,f),can=async(ten,w)=>{const r=await q.evaluate(()=>[...document.querySelectorAll('.lop')].filter(x=>x.offsetHeight).map(x=>x.id).join()+'|'+document.querySelector('#chonPhan').value+'|'+document.querySelector('#cau-truc').open);if(r!==w)fail(`${f}, ${ten}: ${r}, cần ${w}`)};
        await q.goto('about:blank');await q.goto(u);await can('mới mở','||false');if(await q.locator('#tai-ve a[download]:visible').count()!==2)fail(`${f}: thiếu nút tải cả bộ`);
        if(await q.locator('.dsde li').count()!==15||await q.locator('.dsde a[download]').count()!==30)fail(`${f}: không đủ 15 đề`);
        await q.selectOption('#chonPhan','muc-chuan');await can('chọn Chuẩn','muc-chuan|muc-chuan|false');if(!q.url().endsWith('#muc-chuan'))fail(`${f}: địa chỉ không đổi theo mức (${q.url()})`);
        await q.reload();await can('tải lại','muc-chuan|muc-chuan|false');
        await q.evaluate(()=>{location.hash='#xem-de'});await q.waitForTimeout(50);await can('đổi sang #xem-de','xem-de|xem-de|false');
        await q.goto('about:blank');await q.goto(u+'#cau-5');await can('link #cau-5','xem-de|xem-de|false');const y=await q.evaluate(()=>document.querySelector('#cau-5').getBoundingClientRect().top);if(y<-5||y>900)fail(`${f}: link #cau-5 không cuộn tới câu 5 (${y})`);
        await q.goto('about:blank');await q.goto(u+'#cau-truc');await can('link #cau-truc','||true')}
      /* trang bán phiếu: chọn bộ nào chỉ hiện bộ đó, link #toan-9 và link cũ #gia mở thẳng bộ Toán 9, lời nhắn mua đổi theo bộ, đếm nút Zalo đúng bộ */
      {const u='file://'+path.join(ROOT,'ban-phieu.html'),can=async(ten,w)=>{const r=await q.evaluate(()=>[...document.querySelectorAll('.lop')].filter(x=>x.offsetHeight).map(x=>x.id).join()+'|'+document.querySelector('#chonBo').value+'|'+document.querySelector('#loiNhan').textContent);if(r!==w)fail(`ban-phieu.html, ${ten}: ${r}, cần ${w}`)};
        const m9='toan-9|toan-9|“Mua bộ phiếu Toán 9 ôn vào 10”',m7='toan-7|toan-7|“Mua bộ phiếu Toán 7 học kỳ II”';
        await q.goto('about:blank');await q.goto(u);await can('mới mở','||“Mua bộ phiếu Toán 9 ôn vào 10”');if(await q.locator('.lop').count()!==7||!await q.isVisible('#cach-mua'))fail('ban-phieu.html: thiếu bộ phiếu hoặc phần Cách mua');
        if(await q.locator('.lop',{hasText:/Phạm vi:|Chưa có trong bộ:|Lưu ý phạm vi:/}).count()!==7||await q.locator('.lop .phieu li').count()!==49||await q.locator('#cach-mua .gia tr').count()!==3||await q.locator('#hoi-truoc-khi-mua details').count()!==7||await q.locator('.zqr svg').count()!==1)fail('ban-phieu.html: thiếu dòng phạm vi, đủ 42 phiếu và 7 dòng đề thi thử, bảng giá, phần Hỏi trước khi mua hoặc mã QR Zalo');
        await q.selectOption('#chonBo','toan-7');await can('chọn Toán 7',m7);if(!q.url().endsWith('#toan-7'))fail('ban-phieu.html: địa chỉ không đổi theo bộ');await q.reload();await can('tải lại',m7);
        const ev=await q.evaluate(()=>{const o=[];window.goatcounter.count=x=>o.push(x.path);addEventListener('click',e=>e.preventDefault());for(const s of ['#toan-7','#cach-mua','#tang-phieu'])document.querySelector(s+' a[href^="https://zalo.me/"]').click();return o.join()});if(ev!=='nhan-zalo/toan-7,nhan-zalo/cach-mua,nhan-zalo/tang-phieu')fail('ban-phieu.html: đếm nút Zalo ra '+ev);
        for(const h of ['#toan-9','#gia']){await q.goto('about:blank');await q.goto(u+h);await can('link '+h,m9)}
        await q.evaluate(()=>{location.hash='#toan-7'});await q.waitForTimeout(50);await can('đổi sang #toan-7',m7)}
      await c.close();
      const k=await br.newContext({javaScriptEnabled:false}),n=await k.newPage();for(const f of ['de-on-hk1.html','de-on-hk2.html']){await n.goto('file://'+path.join(ROOT,f));if(!await n.locator('#lop-1').isVisible()||!await n.locator('#lop-12').isVisible()||await n.locator('#chonLop').isVisible())fail(`${f}: tắt JavaScript phải hiện đủ các lớp`)}
      for(const f of ['de-on-tn.html','de-on-vao-10.html']){await n.goto('file://'+path.join(ROOT,f));if(await n.locator('.lop:visible').count()!==4||await n.locator('#chonPhan').isVisible())fail(f+': tắt JavaScript phải hiện đủ các mức đề và phần đọc đề')}
      await n.goto('file://'+path.join(ROOT,'ban-phieu.html'));if(!await n.locator('#toan-6').isVisible()||!await n.locator('#toan-12').isVisible()||await n.locator('#chonBo').isVisible())fail('ban-phieu.html: tắt JavaScript phải hiện đủ các bộ');
      await k.close()}
  }

  console.log('Điện thoại');
  const mc=await br.newContext({...devices['iPhone 13']});const m=await mc.newPage();m.on('pageerror',e=>errs.push(e.message));
  for(const mode of ['exam','ws']){
    await m.goto(PAGE);await m.waitForTimeout(400);await setRadio(m,'mode',mode);await m.waitForTimeout(300);if(mode==='ws')await m.click('#lesDet>summary');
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
