/* Thử trang Đề đánh giá năng lực, đánh giá tư duy (danh-gia-nang-luc.html) bằng trình duyệt: node tools/thu-dgnl.js   (sau src/build.sh)
   Trang giới thiệu: ba thẻ kì thi, link đề và bài học mở được, không tràn ngang. Mở mọi câu của 15 đề: không lỗi, không tràn ngang, hình có chữ.
   Làm bài: trả lời bằng tay đủ năm loại câu, tải lại vẫn giữ bài, nộp thì số câu đúng khớp, xem lại có lời giải, hết giờ tự nộp, bản in đủ câu và đáp án. Ảnh ở src/out/dgnl/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const GOC=path.resolve(__dirname,'..'),OUT=path.join(GOC,'src/out/dgnl'),TRANG='danh-gia-nang-luc.html',fails=[],fail=m=>{fails.push(m);if(fails.length<50)console.log('  LỖI',m)};
fs.mkdirSync(OUT,{recursive:true});
const LOAI={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const may=http.createServer((q,r)=>{let f=path.join(GOC,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':LOAI[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const DE=ma=>JSON.parse(fs.readFileSync(path.join(GOC,'dgnl',ma+'.json'),'utf8')),cau=(ma,ph,mon)=>DE(ma).phan.find(p=>p.id===ph).cau.filter(q=>!mon||q.c===mon);
async function thu(br,U,ten,o){
  const c=await br.newContext(o),p=await c.newPage(),loi=[];p.on('pageerror',e=>/ViewTransition/.test(e.message)||loi.push(e.message));p.setDefaultTimeout(15000);
  await p.route(u=>u.hostname!=='localhost',r=>r.abort());await p.addInitScript(()=>{window.print=()=>{window.daIn=(window.daIn||0)+1}});
  const anh=(k,f=true)=>p.screenshot({path:`${OUT}/${ten}-${k}.png`,fullPage:f}),dung=(dk,m)=>dk||fail(`${ten}: ${m}`);
  const rong=()=>p.evaluate(()=>Math.max(innerWidth,document.documentElement.scrollWidth)-screen.width),mo=async q=>{await p.goto('about:blank');await p.goto(U+TRANG+q)};
  const nho=()=>p.$$eval('.ky button,.de a,.de summary,#lam button,#lam .pa label,#lam .ds span',l=>l.filter(e=>e.offsetHeight&&e.getBoundingClientRect().height<43.5&&!e.closest('.de-cau')).map(e=>e.textContent.trim().slice(0,30)));
  /* ---- trang giới thiệu ---- */
  await mo('');for(const k of ['hsa','vact','tsa']){await p.click(`.ky button[data-ky=${k}]`);dung(await p.$$eval('.kt',l=>l.filter(x=>x.offsetHeight).map(x=>x.id).join())===k,'thẻ '+k+' mở sai phần');dung(await p.$$eval(`#${k} .lam`,l=>l.length)===10,k+': thiếu link làm bài');dung(await rong()<=0,'trang giới thiệu '+k+' tràn ngang');await anh('0-'+k)}
  dung(!(await nho()).length,'nút thấp hơn 44px: '+await nho());
  for(const h of new Set(await p.$$eval('a[href]',l=>l.map(a=>a.getAttribute('href')))))if(!/^(https?:|#|\?|mailto)/.test(h)){const f=h.split(/[?#]/)[0].replace(/^\.\//,'');dung(!f||fs.existsSync(path.join(GOC,f.endsWith('/')?f+'index.html':f)),'link hỏng '+h)}
  await mo('#tsa');dung(await p.isVisible('#tsa'),'mở #tsa không hiện phần TSA');
  /* ---- mở mọi câu của mọi đề, khi làm bài và khi xem lại ---- */
  const DL=[];for(const k of ['hsa','vact','tsa'])for(let i=1;i<=5;i++)for(const ph of ['toan','khoahoc'])DL.push([`${k}-${i}`,ph]);
  for(const [ma,ph] of DL){
    await mo(`?de=${ma}&phan=${ph}`);await p.click('#bd');const n=cau(ma,ph).length;
    const quet=()=>p.evaluate(async n=>{const L=[];for(let i=0;i<n;i++){document.querySelectorAll('.so button')[i].click();const C=document.querySelector('#cau'),m=document.querySelector('.bang');if(m&&innerWidth<900)m.open=false;
        if(document.documentElement.scrollWidth>screen.width)L.push('câu '+(i+1)+' tràn ngang');if(/undefined|NaN(?![O₂])|\{\{|\[object/.test(C.textContent))L.push('câu '+(i+1)+' chữ hỏng');
        for(const e of C.querySelectorAll('.nd'))if(e.scrollWidth>e.clientWidth+40)L.push('câu '+(i+1)+' phương án phải cuộn ngang '+(e.scrollWidth-e.clientWidth)+'px');
        for(const s of C.querySelectorAll('.bd')){const R=s.getBoundingClientRect();for(const t of s.querySelectorAll('text')){const r=t.getBoundingClientRect();if(r.left<R.left-2||r.right>R.right+2||r.bottom>R.bottom+2)L.push('câu '+(i+1)+' chữ ra ngoài hình: '+t.textContent)}}}return L},n);
    for(const x of await quet())fail(`${ten} ${ma} ${ph}: ${x}`);
    await p.click('#nop');await p.click('#co');for(const x of await quet())fail(`${ten} ${ma} ${ph} xem lại: ${x}`);
    dung(await p.textContent('.diem b')===`0/${n}`,`${ma} ${ph}: bài để trống phải 0/${n}`)}
  /* ---- làm bằng tay một đề TSA: đúng hết trừ ba câu đầu ---- */
  await p.evaluate(()=>localStorage.clear());await mo('?de=tsa-1&phan=toan');dung(!(await nho()).length,'nút thấp: '+await nho());await anh('1-mo-de');await p.click('#bd');
  const Q=cau('tsa-1','toan'),da={};
  for(let i=0;i<Q.length;i++){const q=Q[i],sai=i<3;
    if(q.k==='mot')await p.check(`.pa input[value="${sai?(q.a+1)%4:q.a}"]`);
    else if(q.k==='nhieu')for(const x of sai?[0,1,2,3]:q.a)await p.check(`.pa input[value="${x}"]`);
    else if(q.k==='ds')for(let j=0;j<q.a.length;j++)await p.click(`.ds label:has(input[name=y${j}][value="${+(sai?!q.a[j]:q.a[j])}"])`);
    else if(q.k==='dien')await p.fill('#dien',sai?'12345':String(q.a).replace('.',','));
    else{const t=sai?[...q.a].reverse():q.a;if(o.hasTouch||i%2)for(const x of t)await p.click(`.the [data-t="${x}"]`);else for(let j=0;j<t.length;j++)await p.dragAndDrop(`.the [data-t="${t[j]}"]`,`.o[data-o="${j}"]`)}
    if(!da[q.k]){da[q.k]=1;dung(await rong()<=0,q.k+' tràn ngang');const x=await nho();dung(!x.length,q.k+': nút thấp '+x);await anh('2-'+q.k)}
    if(i===1)await p.click('#co_');if(i<Q.length-1)await p.click('#sau')}
  dung(await p.$$eval('.so .da',l=>l.length)===40&&await p.$$eval('.so .co',l=>l.length)===1,'bảng câu hỏi đếm sai');
  await mo('?de=tsa-1&phan=toan');dung(await p.$$eval('.so .da',l=>l.length)===40,'tải lại mất bài đang làm');
  await p.click('#nop');await p.click('#co');const kq=await p.textContent('.diem b');dung(kq==='37/40','chấm sai: '+kq);await anh('3-ket-qua');
  await p.evaluate(()=>document.querySelector('.bang').open=true);await p.click('.so button >> nth=5');dung(await p.$$eval('.vs,.giai',l=>l.length)>0,'xem lại thiếu lời giải');
  await p.click('#inDa');dung(await p.evaluate(()=>window.daIn)===1&&await p.$$eval('.in .ci',l=>l.length)===80,'bản in thiếu câu');
  if(!o.hasTouch){await p.emulateMedia({media:'print'});await anh('5-in');await p.emulateMedia({media:'screen'})}
  await mo('#tsa');dung(/37\/40/.test(await p.textContent('[data-bai="tsa-1-toan"] .kq')),'trang giới thiệu không hiện kết quả');
  /* ---- làm riêng môn, hết giờ tự nộp, nền tối ---- */
  await mo('?de=hsa-2&phan=khoahoc&mon=hoa');await p.click('#bd');dung(await p.$$eval('.so button',l=>l.length)===17,'làm riêng Hoá học phải có 17 câu');
  await p.evaluate(()=>{const k='xdt-dgnl',x=JSON.parse(localStorage.getItem(k));x.bai['hsa-2-khoahoc-hoa'].con=2;localStorage.setItem(k,JSON.stringify(x));localStorage.setItem('theme','dark')});
  const con=await p.evaluate(()=>localStorage.getItem('xdt-dgnl'));await mo('?de=hsa-2&phan=khoahoc&mon=hoa');await p.waitForSelector('.diem',{timeout:8000});dung(/Hết giờ/.test(await p.textContent('#lam')),'hết giờ không báo');
  await mo('?de=vact-1&phan=khoahoc');await p.click('#bd');for(const i of [0,6,9,15,21]){await p.evaluate(i=>document.querySelectorAll('.so button')[i].click(),i);await anh('4-toi-'+i,false)}
  /* chụp mọi biểu đồ vẽ riêng, mỗi loại một lần, nền sáng */
  await p.evaluate(()=>localStorage.setItem('theme','light'));const thay=new Set;for(const [ma,ph] of DL.filter(x=>x[1]==='khoahoc')){const C=cau(ma,ph);for(let i=0;i<C.length;i++)if(C[i].n!=null&&/class="bd"/.test(DE(ma).nl[C[i].n].nl)&&!thay.has(C[i].id.split('#')[0])){thay.add(C[i].id.split('#')[0]);await mo(`?de=${ma}&phan=${ph}`);if(await p.$('#bd'))await p.click('#bd');await p.evaluate(i=>document.querySelectorAll('.so button')[i].click(),i);await p.locator('.nl').screenshot({path:`${OUT}/${ten}-hinh-${C[i].id.split('#')[0]}.png`})}}
  if(loi.length)fail(`${ten}: lỗi JS ${[...new Set(loi)].join(' | ')}`);await c.close()}
(async()=>{await new Promise(r=>may.listen(0,r));const U=`http://localhost:${may.address().port}/`,br=await pw.chromium.launch();
  await Promise.all([thu(br,U,'may-tinh',{viewport:{width:1280,height:850}}),thu(br,U,'dien-thoai',{viewport:{width:340,height:740},isMobile:true,hasTouch:true,deviceScaleFactor:2})].map(x=>x.catch(e=>fail(e.message.split('\n').slice(0,3).join(' ')))));
  await br.close();may.close();console.log(fails.length?`${fails.length} lỗi`:'Trang đánh giá năng lực: đạt');process.exit(fails.length?1:0)})();
