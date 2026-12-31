/* Thử trang Ôn thi tốt nghiệp môn Toán (on-thi-tot-nghiep.html), Vật lí (on-thi-tot-nghiep-vat-li.html), Hoá học (on-thi-tot-nghiep-hoa-hoc.html) và Sinh học (on-thi-tot-nghiep-sinh-hoc.html) bằng trình duyệt: node tools/thu-on-thi.js   (sau src/build.sh)
   Số câu mỗi chủ đề khớp khung đề; làm đề thử, nộp, điểm từng chủ đề cộng đúng bằng điểm bài; quay lại trang thì gợi ý đúng chủ đề
   mất nhiều điểm nhất; làm lại đề cũ không đổi kết quả. Ảnh ở src/out/on-thi/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const GOC=path.resolve(__dirname,'..'),OUT=path.join(GOC,'src/out/on-thi'),fails=[],fail=m=>{fails.push(m);console.log('  LỖI',m)};
fs.mkdirSync(OUT,{recursive:true});
const LOAI={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const may=http.createServer((q,r)=>{
  let f=path.join(GOC,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':LOAI[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
/* sai: hai chủ đề làm sai ở đề đầu; goiY: gợi ý phải ra; sai2: chủ đề làm sai thêm ở đề thứ hai (cùng sai[0]) */
const MON=[
  {ma:'toan',TRANG:'on-thi-tot-nghiep.html',ls:'',so:22,phut:90,ptln:.5,sai:[102,108],sai2:104,dau:'0,2',goiY:'#cd-102 mất 2 điểm,#cd-108 mất 0,25 điểm',kq:{102:'0/2',103:'1,75/1,75'},bai:'hoc/toan-12/bai-11.html',hoc:'toan-12-11',lam:'?'},
  {ma:'ly',TRANG:'on-thi-tot-nghiep-vat-li.html',ls:'-ly',so:28,phut:50,ptln:.25,sai:[102,105],sai2:101,dau:'0,2.75',goiY:'#cd-102 mất 2,75 điểm,#cd-105 mất 0,25 điểm',kq:{102:'0/2,75',101:'2,25/2,25'},bai:'hoc/ly-12/bai-8.html',hoc:'ly-12-8',lam:'vat-li.html?'},
  /* Hoá học: số điểm của chủ đề thay đổi theo đề nên không ghi sẵn dau, goiY, kq; tính từ chính đề đang làm */
  {ma:'hoa',TRANG:'on-thi-tot-nghiep-hoa-hoc.html',ls:'-hoa',so:28,phut:50,ptln:.25,sai:[101,108],sai2:104,bai:'hoc/hoa-12/bai-1.html',hoc:'hoa-12-1',lam:'hoa-hoc.html?'},
  {ma:'sinh',TRANG:'on-thi-tot-nghiep-sinh-hoc.html',ls:'-sinh',so:28,phut:50,ptln:.25,sai:[102,108],sai2:104,bai:'hoc/sinh-12/bai-7.html',hoc:'sinh-12-7',lam:'sinh-hoc.html?'}];
async function thu(br,U,M,ten,o){
  const TRANG=M.TRANG,[S1,S2]=M.sai;ten=M.ma+'-'+ten;
  const c=await br.newContext(o),p=await c.newPage(),loi=[];p.on('pageerror',e=>/ViewTransition/.test(e.message)||loi.push(e.message));p.setDefaultTimeout(15000);
  await p.route(u=>u.hostname!=='localhost',r=>r.abort());
  const anh=k=>p.screenshot({path:`${OUT}/${ten}-${k}.png`,fullPage:true}),dung=(dk,m)=>dk||fail(`${ten}: ${m}`);
  const tran=async k=>dung(!await p.evaluate(()=>Math.max(innerWidth,document.documentElement.scrollWidth)>screen.width),k+' tràn ngang');
  const mo=async(h='')=>{await p.goto('about:blank');await p.goto(U+TRANG+h)};
  const vao=async()=>{await p.waitForSelector('#qzGo');if(await p.$('#qzName'))await p.fill('#qzName','An');await p.click('#qzGo');await p.waitForSelector('#qzSubmit')};
  /* làm đề đang mở: sai hết các câu của chủ đề trong `sai`, đúng các câu còn lại, rồi nộp */
  const lam=async sai=>{await vao();return p.evaluate(sai=>{
    QZ.m.items.forEach((it,i)=>{const s=sai.includes(it.q.ch);QZ.s.ans[i]=it.kind==='nlc'?(s?(it.q.ans+1)%4:it.q.ans):it.kind==='ds'?it.q.items.map(x=>s?!x.truth:x.truth):s?'':fmtAns(it.q.ans)});
    qzSave();qzSubmit(true);const tong={};QZ.m.items.forEach(it=>tong[it.q.ch]=(tong[it.q.ch]||0)+it.pts);return{sc:qzScore().sc10,ma:QZ.m.info.code,tong}},sai)};
  const kq=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'[]'),'xdt-tn'+M.ls);

  /* lần đầu vào trang */
  await mo();await tran('trang ôn thi');await anh('1-lan-dau');
  dung(!await p.isVisible('#ket-qua'),'chưa làm đề mà có phần Nên ôn trước');
  const cd=await p.$$eval('.cd',l=>l.map(e=>({c:+e.dataset.cd,d:+e.dataset.d,cau:e.querySelector('summary small').textContent})));
  for(const h of new Set(await p.$$eval('a[href^="hoc/"]',l=>l.map(a=>a.getAttribute('href')))))dung(fs.existsSync(path.join(GOC,h)),'thiếu trang '+h);
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await tran('trang ôn thi khi mở hết');await anh('2-mo-het');
  const nho=await p.$$eval('.ott a,.cd a,summary,.muc span',l=>l.filter(e=>!e.closest('p')&&e.offsetHeight&&e.getBoundingClientRect().height<43.5).map(e=>e.textContent.trim().slice(0,40)));
  dung(!nho.length,'nút thấp hơn 44 px: '+nho.join(', '));

  /* đề thử mức Nâng cao, làm sai hết chủ đề 102 và 108 */
  await mo();await p.click('.muc label:has(input[value=nang_cao])');await p.click('#lamDe');await p.waitForSelector('#qzGo');
  const Q=new URL(p.url()).searchParams;dung(Q.get('d')==='nang_cao'&&Q.get('k')==='tn'&&Q.get('t')===String(M.phut),'đường dẫn đề thử sai: '+p.url());
  const bp=await p.evaluate(()=>{const b=BLUEPRINT['12tn'],o={};for(const c of b.chapters){const n=k=>b[k].filter(x=>x===c).length,m=k=>b[k].filter(x=>Array.isArray(x)&&x.includes(c)).length;o[c]=[n('nlc'),n('ds'),n('tln'),m('tln'),m('ds')]}return o});
  dung(cd.length===Object.keys(bp).length,'thiếu chủ đề');
  for(const x of cd){const[a,b,d,m,mb]=bp[x.c]||[],kh=(n,m)=>!m?n:n?`${n} hoặc ${n+m}`:`tối đa ${m}`,cau=[[a,'trắc nghiệm'],[kh(b,mb),'đúng sai'],[kh(d,m),'trả lời ngắn']].filter(y=>y[0]).map(y=>y.join(' ')).join(' · ');
    dung(x.cau===cau&&x.d===a*.25+b+d*M.ptln,`chủ đề ${x.c}: trang ghi “${x.cau}”, khung đề là “${cau}”`)}
  dung(await p.getAttribute('.qzback','href')===TRANG,'nút quay lại không về trang ôn thi');
  const b1=await lam(M.sai),vn=x=>String(Math.round(x*100)/100).replace('.',',');
  const DAU=M.dau||'0,'+b1.tong[S1],GOI=M.goiY||M.sai.map(c=>`#cd-${c} mất ${vn(b1.tong[c])} điểm`).join(),KQ=M.kq||{[S1]:'0/'+vn(b1.tong[S1]),[M.sai2]:vn(b1.tong[M.sai2])+'/'+vn(b1.tong[M.sai2])};
  dung(Math.abs(Object.values(b1.tong).reduce((a,x)=>a+x,0)-10)<1e-9,'điểm các chủ đề không cộng thành 10');
  await p.waitForSelector('.qztbl.cd');await tran('trang kết quả');await anh('3-ket-qua');
  const dg=await p.$$eval('.qztbl.cd tbody tr',l=>l.map(r=>({h:r.querySelector('a').getAttribute('href'),d:r.cells[1].textContent.split('/').map(x=>+x.replace(',','.'))})));
  dung(dg.length===cd.length&&dg[0].h===TRANG+'#cd-'+S1&&dg[0].d.join()===DAU,'bảng điểm chủ đề sai: '+JSON.stringify(dg[0]));
  const cong=k=>Math.round(dg.reduce((a,x)=>a+x.d[k],0)*100)/100;dung(cong(0)===b1.sc&&cong(1)===10,`điểm chủ đề cộng lại ${cong(0)}/${cong(1)}, bài được ${b1.sc}`);
  await p.click('.qztbl.cd tbody tr:first-child a');await p.waitForSelector(`#cd-${S1}[open]`);
  dung(await p.isVisible(`#cd-${S1} a[href="${M.bai}"]`),'bấm chủ đề mà không thấy bài học');
  const truoc=()=>p.$$eval('.truoc a',l=>l.map(a=>a.getAttribute('href')+' '+a.querySelector('small').textContent));
  dung((await truoc()).join()===GOI,'gợi ý sai: '+(await truoc()).join());
  for(const c in KQ){const k=await p.textContent(`#cd-${c} .kq`);dung(k===KQ[c],`điểm bên phải chủ đề ${c} sai: ${k}`)}

  /* làm lại đúng đề đó thì giữ kết quả lần đầu; đề khác thì cộng thêm */
  const L1=await kq();await p.goto(U+(M.lam.slice(0,-1))+L1[0].q);await p.waitForSelector('#qzRedo');await p.click('#qzRedo');await p.waitForSelector('#qzSubmit');
  await p.evaluate(()=>{QZ.m.items.forEach((it,i)=>QZ.s.ans[i]=it.kind==='nlc'?it.q.ans:it.kind==='ds'?it.q.items.map(x=>x.truth):fmtAns(it.q.ans));qzSubmit(true)});
  dung(JSON.stringify(await kq())===JSON.stringify(L1),'làm lại đề cũ làm đổi kết quả đã lưu');
  await p.goto(U+M.lam+`lam=1&tu=1&g=12&k=tn&s=chuan&d=chuan&c=345&t=${M.phut}&sol=1`);await lam([S1,M.sai2]);
  /* làm từng câu, mới kiểm tra 3 câu đầu rồi kết thúc */
  await mo();await p.click('#tungCau');await vao();
  await p.evaluate(()=>{for(let i=0;i<3;i++){QZ.s.ans[i]=QZ.m.items[i].q.ans;QZ.s.chk[i]=1}qzSave()});
  await mo();dung(await p.isVisible('#doDang'),'không nhắc đề đang làm dở');await anh('5-do-dang');await p.click('#doDang a');await vao();await p.evaluate(()=>qzSubmit(true));await p.waitForSelector('.qztbl.cd');
  const L3=await kq();dung(L3.length===3&&L3[0].p===1&&L3[0].nd===3,'không lưu đúng lượt làm từng câu');
  await p.evaluate(k=>localStorage.setItem('xdt-hoc',JSON.stringify({[k]:{ly:{0:1},dang:{},best:8.5}})),M.hoc);
  await mo();dung(!await p.isVisible('#doDang'),'đề xong rồi vẫn nhắc làm dở');await tran('trang ôn thi có kết quả');
  dung(/2 đề gần nhất/.test(await p.textContent('#ket-qua'))&&(await p.$$('.gan li')).length===3,'thiếu danh sách đề đã làm');
  dung(new RegExp('3/'+M.so).test(await p.textContent('.gan li:first-child'))&&!/\/10/.test(await p.textContent('.gan li:first-child b')),'lượt làm dở 3 câu không được ghi thang 10');
  dung((await truoc())[0].startsWith(`#cd-${S1} `),'gợi ý sau hai đề sai: '+(await truoc()).join());
  await p.click('.truoc li:first-child a');await p.waitForSelector(`#cd-${S1}[open]`);await anh('4-co-ket-qua');
  dung(/Điểm cao nhất 8,5/.test(await p.textContent('#cd-'+S1)),'không ghi tiến độ bài học');
  /* luyện một chủ đề */
  await p.click(`#cd-${S1} .btnlink`);await p.waitForSelector('#qzGo');dung(await p.getAttribute('.qzback','href')===TRANG,'luyện chủ đề: nút quay lại sai');
  dung(await p.evaluate(()=>QZ.m.items.length)===10,'luyện chủ đề không đủ 10 câu');
  if(loi.length)fail(ten+': '+[...new Set(loi)].join(' | '));await c.close();
}
/* môn khác Toán: bấm Nộp bài như học sinh, phải ra điểm và lời giải (từng hỏng vì online.js mượn hàm chỉ có trong ngân hàng Toán) */
async function nop(br,U,trang,q){
  const c=await br.newContext({viewport:{width:360,height:780},isMobile:true,hasTouch:true}),p=await c.newPage(),loi=[],ten='nộp bài '+trang+' '+q;p.on('pageerror',e=>loi.push(e.message));p.on('dialog',d=>d.accept());
  await p.goto(U+trang+'?lam=1&tu=1&s=chuan&d=chuan&c=345&t=45&sol=1&'+q);await p.waitForSelector('#qzGo');if(await p.$('#qzName'))await p.fill('#qzName','An');await p.click('#qzGo');await p.waitForSelector('#qzSubmit');
  await p.evaluate(()=>{QZ.m.items.forEach((it,i)=>{if(it.kind==='nlc')QZ.s.ans[i]=it.q.ans;else if(it.kind==='ds')QZ.s.ans[i]=it.q.items.map(x=>x.truth)});qzSave()});
  await p.click('#qzSubmit');await p.waitForFunction(()=>/Đạt [\d,]+\/[\d,]+ điểm/.test(document.body.innerText),null,{timeout:8000}).catch(()=>fail(ten+': không ra kết quả'));
  if(loi.length)fail(ten+': '+[...new Set(loi)].join(' | '));await c.close()}
const NOP=[['vat-li.html','g=11&k=ck1'],['hoa-hoc.html','g=12&k=tn'],['sinh-hoc.html','g=12&k=tn'],['khoa-hoc-tu-nhien.html','g=8&k=ck1']];
may.listen(0,async()=>{
  const U=`http://localhost:${may.address().port}/`,br=await pw.chromium.launch();
  await Promise.all([['may-tinh',{viewport:{width:1280,height:900}}],['dien-thoai',{viewport:{width:360,height:780},isMobile:true,hasTouch:true}]].flatMap(([t,o])=>MON.map(M=>thu(br,U,M,t,o).catch(e=>fail(M.ma+'-'+t+': '+e.message)))).concat(NOP.map(([t,q])=>nop(br,U,t,q).catch(e=>fail(t+': '+e.message)))));
  await br.close();may.close();console.log(fails.length?`${fails.length} lỗi`:'Trang ôn thi tốt nghiệp: không có lỗi');process.exit(fails.length?1:0)});
