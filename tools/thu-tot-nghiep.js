/* Thử đề ôn thi tốt nghiệp (lớp 12, kì tn) ở trang Vật lí, Hoá học, Sinh học qua trình duyệt thật: ba độ khó, chữ trên đề, Word, in A4, link mở sẵn, làm bài online, điện thoại.
   thu-vat-li.js, thu-hoa-hoc.js, thu-sinh-hoc.js gọi phần này; chạy riêng cho nhanh: node tools/thu-tot-nghiep.js ly|hoa|sinh   (sau src/build.sh). Đề, đáp án, Word lưu ở src/out/. */
const path=require('path'),fs=require('fs');
const M={ly:{trang:'vat-li.html',hoa:'VẬT LÍ',ten:'Vật lí',la:/Toán|TOÁN|Hoá học 1|undefined|NaN|\[object/},hoa:{trang:'hoa-hoc.html',hoa:'HOÁ HỌC',ten:'Hoá học',la:/Toán|TOÁN|Vật lí|VẬT LÍ|undefined|NaN(?!O)|\[object/},
  sinh:{trang:'sinh-hoc.html',hoa:'SINH HỌC',ten:'Sinh học',la:/Toán|TOÁN|Vật lí 1|VẬT LÍ|HOÁ HỌC|undefined|NaN(?!O)|\[object/}};
module.exports=async function thuTN(br,ma,fail){
  const m=M[ma],PAGE='file://'+path.resolve(__dirname,'..',m.trang),OUT=path.resolve(__dirname,'../src/out');fs.mkdirSync(OUT,{recursive:true});
  const {devices}=(()=>{try{return require('playwright')}catch(e){return require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}})();
  const errs=[],mo=async(q,o={})=>{const c=await br.newContext({viewport:{width:1300,height:1000},acceptDownloads:true,...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(PAGE+q);await p.waitForTimeout(500);return p};
  const chon=(p,n,v)=>p.evaluate(([n,v])=>{const e=document.querySelector(`input[name=${n}][value="${v}"]`);if(!e||e.disabled)return false;e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));return true},[n,v]);
  const pdf=async(p,ten)=>{await p.emulateMedia({media:'print'});const f=path.join(OUT,ten+'.pdf');await p.pdf({path:f,preferCSSPageSize:true,format:'A4'});await p.emulateMedia({media:'screen'});return(fs.readFileSync(f).toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length};
  console.log('Đề ôn thi tốt nghiệp '+m.ten);
  const p=await mo('?lop=12&ki=tn&ma=101');
  for(const d of ['co_ban','chuan','nang_cao']){await chon(p,'diff',d);await p.waitForTimeout(250);
    const r=await p.evaluate(()=>({q:document.querySelectorAll('#examOut .q').length,t:document.querySelector('#examOut').innerText,k:document.querySelector('#keyOut').textContent,mx:document.querySelectorAll('#mxOut table').length,m:document.querySelector('#mxOut').textContent,pv:document.querySelector('#pvField').offsetParent!==null,st:document.querySelector('#struct').disabled,h:document.querySelector('#diffHint').textContent,s:document.querySelector('#structHint').textContent,tg:document.querySelector('#time').value}));
    if(r.q!==28)fail(`đề ôn tốt nghiệp ${d}: ${r.q} câu`);
    for(const x of ['ĐỀ ÔN THI TỐT NGHIỆP THPT','MÔN: '+m.hoa,'50 phút','từ câu 1 đến câu 18','từ câu 1 đến câu 4','từ câu 1 đến câu 6',...(ma==='hoa'?['Cho biết nguyên tử khối: H = 1']:[])])if(!r.t.replace(/\u00a0/g,' ').includes(x))fail(`đề ôn tốt nghiệp ${d}: thiếu “${x}”`);
    if(/MÔN: .*LỚP/.test(r.t))fail('đề ôn tốt nghiệp còn ghi lớp ở dòng môn');
    if(r.mx<2||!r.m.includes(`(${m.ten} 11)`)||!r.m.includes('50 phút'))fail(`ma trận đề ôn tốt nghiệp ${d}`);
    if(/Nhận biết được các khái niệm, kí hiệu/.test(r.m))fail('ma trận đề ôn tốt nghiệp: có bài chưa có yêu cầu cần đạt riêng');
    if(r.pv||!r.st||r.tg!=='50'||!/đề thật/.test(r.h)||!/18/.test(r.s))fail(`ô chọn ở đề ôn tốt nghiệp ${d}: ${JSON.stringify({pv:r.pv,st:r.st,tg:r.tg,h:r.h,s:r.s})}`);
    for(const [n,x] of [['đề',r.t],['đáp án',r.k],['ma trận',r.m]])if(m.la.test(x))fail(`${n} ôn tốt nghiệp ${d}: lọt "${x.match(new RegExp('.{0,20}(?:'+m.la.source+').{0,10}'))[0]}"`);
    const so=[];for(const [t,n] of [['tabExam','de'],['tabKey','dap-an'],['tabMx','ma-tran']]){await p.click('#'+t);so.push(await pdf(p,`${ma}-tn-${d}-${n}`))}console.log('  ',d,'số trang A4 (đề, đáp án, ma trận):',so.join(', '))}
  await chon(p,'diff','chuan');await p.click('#tabExam');await p.waitForTimeout(200);await p.screenshot({path:path.join(OUT,ma+'-tn.png')});
  for(const id of ['wordExam','wordKey','wordMx']){const [d]=await Promise.all([p.waitForEvent('download',{timeout:60000}),p.click('#'+id)]),f=path.join(OUT,d.suggestedFilename());await d.saveAs(f);const b=fs.readFileSync(f);if(/Toan/.test(f)||b.length<3000||b.slice(0,2).toString()!=='PK')fail('Word ôn tốt nghiệp: '+f);else console.log('   Word',path.basename(f))}
  const u=await p.evaluate(()=>[deLink(),qzLink({time:50,sol:true})]),t0=await p.evaluate(()=>document.querySelector('#examOut').textContent);
  {const q=await mo(u[0].slice(u[0].indexOf('?')));if(await q.evaluate(()=>document.querySelector('#examOut').textContent)!==t0)fail('link đề ôn tốt nghiệp ra đề khác');await q.context().close()}
  {const q=await mo(u[1].slice(u[1].indexOf('?')),devices['iPhone 13']),t=await q.evaluate(()=>document.body.innerText);if(!/Đề ôn thi tốt nghiệp THPT/.test(t)||!/50 phút/.test(t))fail('làm bài online đề ôn tốt nghiệp: '+t.slice(0,150));await q.screenshot({path:path.join(OUT,ma+'-tn-online.png')});await q.context().close()}
  /* đổi lớp: chỉ lớp 12 có ô “Ôn thi TN THPT”; quay về kì khác thì phạm vi bài và 45 phút trở lại */
  await chon(p,'term','ck1');await p.waitForTimeout(200);{const r=await p.evaluate(()=>[document.querySelector('#pvField').offsetParent!==null,document.querySelector('#time').value,document.querySelector('#examOut').innerText.includes('45 phút')]);if(!r[0]||r[1]!=='45'||!r[2])fail('từ đề ôn tốt nghiệp về cuối kì I: '+r)}
  await chon(p,'term','tn');await chon(p,'grade','11');await p.waitForTimeout(200);if(await p.evaluate(()=>document.querySelector('input[name=term][value=tn]').parentElement.offsetParent!==null||document.querySelectorAll('#examOut .q').length===0))fail('lớp 11 còn hiện ô ôn tốt nghiệp hoặc không ra đề');
  await p.context().close();
  {const q=await mo('?lop=12&ki=tn',devices['iPhone 13']);if(await q.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))fail('điện thoại, đề ôn tốt nghiệp: tràn ngang');await q.screenshot({path:path.join(OUT,ma+'-tn-dien-thoai.png')});await q.context().close()}
  if(errs.length)fail('đề ôn tốt nghiệp, lỗi JavaScript: '+[...new Set(errs)].slice(0,3).join(' | '));
};
if(require.main===module)(async()=>{let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
  const br=await pw.chromium.launch(),L=[];await module.exports(br,process.argv[2]||'ly',x=>{L.push(x);console.log('  LỖI',x)});await br.close();console.log(L.length+' lỗi');process.exit(L.length?1:0)})();
