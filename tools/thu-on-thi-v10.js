/* Thử trang Ôn thi vào lớp 10 môn Toán (on-thi-vao-10.html) bằng trình duyệt: node tools/thu-on-thi-v10.js   (sau src/build.sh)
   Chọn tỉnh thì đổi đúng kiểu đề, tải lại vẫn nhớ; kiểu đề nào cũng mở được; làm đề, nộp, điểm từng chủ đề cộng đúng bằng điểm bài và trang gợi ý đúng chủ đề mất nhiều điểm;
   bài tự luận làm ra giấy chưa tự chấm thì không tính vào chủ đề, tự chấm xong thì tính. Ảnh ở src/out/on-thi-v10/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const GOC=path.resolve(__dirname,'..'),OUT=path.join(GOC,'src/out/on-thi-v10'),TRANG='on-thi-vao-10.html',fails=[],fail=m=>{fails.push(m);console.log('  LỖI',m)};
fs.mkdirSync(OUT,{recursive:true});
const LOAI={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const may=http.createServer((q,r)=>{let f=path.join(GOC,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':LOAI[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const vn=x=>String(Math.round(x*100)/100).replace('.',',');
async function thu(br,U,ten,o){
  const c=await br.newContext(o),p=await c.newPage(),loi=[];p.on('pageerror',e=>/ViewTransition/.test(e.message)||loi.push(e.message));p.setDefaultTimeout(15000);
  await p.route(u=>u.hostname!=='localhost',r=>r.abort());
  const anh=k=>p.screenshot({path:`${OUT}/${ten}-${k}.png`,fullPage:true}),dung=(dk,m)=>dk||fail(`${ten}: ${m}`);
  const tran=async k=>dung(!await p.evaluate(()=>Math.max(innerWidth,document.documentElement.scrollWidth)>screen.width),k+' tràn ngang');
  const mo=async()=>{await p.goto('about:blank');await p.goto(U+TRANG)},link=async i=>new URL(await p.getAttribute(i,'href'),U).searchParams;
  const vao=async()=>{await p.waitForSelector('#qzGo');if(await p.$('#qzName'))await p.fill('#qzName','An');await p.click('#qzGo');await p.waitForSelector('#qzSubmit')};
  const kq=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('xdt-v10')||'[]'));
  /* sai hết câu của các chương trong `sai`, đúng các câu còn lại (câu tự luận ra giấy để trống), rồi nộp */
  const lam=async sai=>{await vao();return p.evaluate(sai=>{QZ.m.items.forEach((it,i)=>{const s=sai.includes(it.q.ch);if(it.kind!=='tl')QZ.s.ans[i]=it.kind==='nlc'?(s?(it.q.ans+1)%4:it.q.ans):it.kind==='ds'?it.q.items.map(x=>s?!x.truth:x.truth):s?'':fmtAns(it.q.ans)});
    qzSave();qzSubmit(true);const tong={};QZ.m.items.forEach(it=>{const g={8:7,9:5}[it.q.ch]||it.q.ch;tong[g]=(tong[g]||0)+it.pts});return{sc:qzScore().sc10,tong,ntl:QZ.m.items.filter(it=>it.kind==='tl').length,n:QZ.m.items.length}},sai)};
  const truoc=()=>p.$$eval('.truoc a',l=>l.map(a=>a.getAttribute('href')+' '+a.querySelector('small').textContent));

  /* lần đầu vào trang */
  await mo();await tran('trang ôn thi');await anh('1-lan-dau');
  dung(!await p.isVisible('#ket-qua'),'chưa làm đề mà có phần Nên ôn trước');
  for(const h of new Set(await p.$$eval('a[href^="hoc/"]',l=>l.map(a=>a.getAttribute('href')))))dung(fs.existsSync(path.join(GOC,h)),'thiếu trang '+h);
  dung(await p.$$eval('.cd li a',l=>l.length)===32,'các chủ đề chưa gồm đủ 32 bài Toán 9');
  /* chọn tỉnh: đổi kiểu đề, đường dẫn, số điểm chủ đề */
  for(const [t,k,ph,tl] of [['Nghệ An','tl100','120',1],['Khánh Hòa','chuan','120',1],['Tuyên Quang','mc40','90',0],['TP.HCM','tlhcm','120',1]]){
    await p.selectOption('#tinh',t);const Q=await link('#lamDe'),R=await link('#tungCau');
    dung(await p.inputValue('#kieu')===k&&Q.get('s')===k&&Q.get('t')===ph&&R.get('s')===k&&R.get('luyen')==='1'&&!R.get('t'),`${t}: sai kiểu đề`);
    dung(await p.isVisible('#tlm')===!!tl,`${t}: phần Bài tự luận hiện sai`)}
  dung(/14 câu hỏi/.test(await p.textContent('#tinhTa'))&&await p.textContent('#cd-3 .kq')==='không có','TP.HCM: thiếu lưu ý năm 2027 hoặc sai số điểm chủ đề');
  await tran('trang ôn thi khi chọn TP.HCM');await p.reload();dung(await p.inputValue('#tinh')==='TP.HCM'&&await p.inputValue('#kieu')==='tlhcm','tải lại không nhớ tỉnh');
  await p.selectOption('#tinh','khac');dung(await p.isVisible('#tinhTa'),'Tỉnh khác: thiếu hướng dẫn');
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await tran('trang ôn thi khi mở hết');await anh('2-mo-het');
  const nho=await p.$$eval('.ott a,.ott select,.cd a,summary,.muc span',l=>l.filter(e=>!e.closest('p')&&e.offsetHeight&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent.trim().slice(0,40)));
  dung(!nho.length,'nút thấp hơn 44 px: '+nho.join(', '));

  /* đề kiểu mặc định, mức Nâng cao, máy chấm hết: sai cả chương 5, 9 (đường tròn) và 3 (căn) */
  await p.evaluate(()=>localStorage.clear());await mo();await p.click('.muc label:has(input[value=nang_cao])');await p.click('#lamDe');await p.waitForSelector('#qzGo');
  const Q=new URL(p.url()).searchParams;dung(Q.get('d')==='nang_cao'&&Q.get('k')==='tn'&&Q.get('g')==='9'&&Q.get('s')==='tn37','đường dẫn đề thử sai: '+p.url());
  dung(await p.getAttribute('.qzback','href')===TRANG,'nút quay lại không về trang ôn thi');
  const b=await lam([3,5,9]);await p.waitForSelector('.qztbl.cd');await tran('trang kết quả');await anh('3-ket-qua');
  dung(b.n===18&&b.ntl===0&&Math.abs(Object.values(b.tong).reduce((x,y)=>x+y,0)-10)<1e-9,'đề thử không đủ 18 câu, 10 điểm');
  const dg=await p.$$eval('.qztbl.cd tbody tr',l=>l.map(r=>({h:r.querySelector('a').getAttribute('href'),d:r.cells[1].textContent.split('/').map(x=>+x.replace(',','.'))})));
  dung(dg[0].h===TRANG+'#cd-5'&&dg[1].h===TRANG+'#cd-3'&&dg[0].d[0]===0,'bảng điểm chủ đề sai: '+JSON.stringify(dg.slice(0,2)));
  dung(Math.abs(dg.reduce((a,x)=>a+x.d[0],0)-b.sc)<.011&&Math.abs(dg.reduce((a,x)=>a+x.d[1],0)-10)<.011,'điểm chủ đề không cộng bằng điểm bài');
  await p.click('.qztbl.cd tbody tr:first-child a');await p.waitForSelector('#cd-5[open]');
  dung((await truoc()).join()===`#cd-5 mất ${vn(b.tong[5])} điểm,#cd-3 mất ${vn(b.tong[3])} điểm`,'gợi ý sai: '+(await truoc()).join());
  await p.evaluate(()=>localStorage.setItem('xdt-hoc',JSON.stringify({'toan-9-29':{ly:{0:1},dang:{},best:8.5}})));await mo();await tran('trang ôn thi có kết quả');await anh('4-co-ket-qua');
  dung(/Điểm cao nhất 8,5/.test(await p.textContent('#cd-5')),'không ghi tiến độ bài học');

  /* đề toàn tự luận làm ra giấy: chưa tự chấm thì chưa tính, tự chấm đủ thì tính */
  await p.evaluate(()=>localStorage.clear());await mo();await p.selectOption('#tinh','Hà Nội');await p.click('#tlm label:has(input[value=g])');await p.click('#lamDe');
  const g=await lam([]);dung(g.ntl===9&&g.n===9,'đề Hà Nội làm ra giấy phải giữ 9 câu tự luận');await p.waitForSelector('.qzrb');
  let L=await kq();dung(L[0].u===9&&L[0].nd===0&&!Object.keys(L[0].ch).length,'chưa tự chấm mà đã tính điểm chủ đề');
  const de=p.url();await mo();dung(/chưa tự chấm/.test(await p.textContent('#ket-qua'))&&!(await truoc()).length,'không nhắc tự chấm phần tự luận');await anh('5-chua-tu-cham');
  await p.goto(de);await p.click('#qzSee');await p.waitForSelector('.qzrb');
  await p.evaluate(()=>document.querySelectorAll('.qzrb input').forEach(e=>{const i=+e.dataset.i;if(QZ.m.items[i].q.ch!==3)e.click()}));
  L=await kq();dung(!L[0].u&&L[0].nd===9&&Math.abs(L[0].sc-10+g.tong[3])<.011&&L[0].ch[3][0]===0,'tự chấm xong mà điểm chủ đề không cập nhật: '+JSON.stringify(L[0]));
  await mo();dung((await truoc()).join()===`#cd-3 mất ${vn(g.tong[3])} điểm`,'gợi ý sau khi tự chấm sai: '+(await truoc()).join());

  /* luyện một chủ đề; làm dở */
  for(const [s,n,loai] of [['.btnlink:not(.alt)',10,0],['.btnlink.alt',5,1]]){await mo();await p.click('#cd-10 summary');await p.click('#cd-10 '+s);await p.waitForSelector('#qzGo');
    dung(await p.getAttribute('.qzback','href')===TRANG&&await p.evaluate(()=>QZ.m.items.length)===n&&await p.evaluate(()=>QZ.m.items.every(it=>it.q.ch===10)),`luyện chủ đề ${n} câu: sai số câu hoặc nút quay lại`);
    dung(await p.evaluate(()=>QZ.m.items.filter(it=>it.kind==='tl').length)===(loai?n:0),'luyện chủ đề: sai loại câu')}
  await mo();await p.click('#tungCau');await vao();await mo();dung(await p.isVisible('#doDang'),'không nhắc đề đang làm dở');
  if(loi.length)fail(ten+': '+[...new Set(loi)].join(' | '));await c.close();
}
may.listen(0,async()=>{
  const U=`http://localhost:${may.address().port}/`,br=await pw.chromium.launch();
  await Promise.all([['may-tinh',{viewport:{width:1280,height:900}}],['dien-thoai',{viewport:{width:360,height:780},isMobile:true,hasTouch:true}]].map(([t,o])=>thu(br,U,t,o).catch(e=>fail(t+': '+e.message))));
  await br.close();may.close();console.log(fails.length?`${fails.length} lỗi`:'Trang ôn thi vào lớp 10: không có lỗi');process.exit(fails.length?1:0)});
