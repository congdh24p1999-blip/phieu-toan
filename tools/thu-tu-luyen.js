/* Thử trang Tự luyện (?tuluyen=1) bằng trình duyệt: node tools/thu-tu-luyen.js   (sau src/build.sh)
   Lớp có trang bài học: học từng bài là phần chính, tiến độ và nút học tiếp đúng, khung tạo phiếu gập sẵn mà vẫn dùng được.
   Lớp khác: chọn bài, tạo phiếu như cũ. Ảnh ở src/out/tu-luyen/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const GOC=path.resolve(__dirname,'..'),OUT=path.join(GOC,'src/out/tu-luyen'),fails=[],fail=m=>{fails.push(m);console.log('  LỖI',m)};
fs.mkdirSync(OUT,{recursive:true});
const LOAI={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png'};
const may=http.createServer((q,r)=>{
  let f=path.join(GOC,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':LOAI[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
const HOC=Object.fromEntries(Object.entries({1:41,2:75,3:81,4:73,5:75,6:43,7:37,8:39,9:32,10:27,11:33,12:19}).filter(([g])=>fs.existsSync(path.join(__dirname,'../hoc/toan-'+g))));   /* số bài của lớp đã dựng trang học */
async function thu(br,U,ten,o){
  const c=await br.newContext(o),p=await c.newPage(),loi=[];p.on('pageerror',e=>/ViewTransition/.test(e.message)||loi.push(e.message));
  await p.route(u=>u.hostname!=='localhost',r=>r.abort());
  const chu=async s=>await p.$(s)?(await p.textContent(s)):'';
  const mo=async()=>{await p.goto(U+'?tuluyen=1');await p.waitForSelector('#tuGo',{state:'attached'})};
  const lop=async g=>{
    await p.evaluate(g=>{const e=document.querySelector(`input[name=g][value="${g}"]`);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))},g);
    await p.waitForFunction(g=>{const e=document.querySelector('input[name=g]:checked');return document.querySelector('#tuGo')&&e&&e.value===String(g)},g)};
  const tran=async k=>{if(await p.evaluate(()=>Math.max(innerWidth,document.documentElement.scrollWidth)>screen.width))fail(`${ten} ${k}: tràn ngang`)};
  await mo();
  for(let g=1;g<=12;g++){
    await lop(g);await tran('lớp '+g);const co=!!HOC[g];
    if(!!await p.$('.tuhoc')!==co)fail(`${ten} lớp ${g}: phần học từng bài ${co?'thiếu':'thừa'}`);
    if(await p.isVisible('#tuGo')===co)fail(`${ten} lớp ${g}: khung tạo phiếu ${co?'phải gập sẵn':'phải hiện sẵn'}`);
    for(const m of ['ly','hoa','sinh','khtn'])for(const l of m==='khtn'?[6,7,8,9]:[10,11,12])if(!!await p.$(`a[href="hoc/${m}-${l}/"]`)!==(g===l))fail(`${ten} lớp ${g}: lối vào trang học ${m}-${l} ${g===l?'thiếu':'thừa'}`);
    if(co){
      const L=await p.$$eval('.tuhoc li a',l=>l.map(a=>a.getAttribute('href')));
      if(L.length!==HOC[g])fail(`${ten} lớp ${g}: ${L.length} bài, cần ${HOC[g]}`);
      for(const h of L)if(!fs.existsSync(path.join(GOC,h)))fail('thiếu trang '+h);
      if(await p.$$eval('.tuhoc details[open]',l=>l.length)!==1)fail(`${ten} lớp ${g}: cần mở sẵn đúng một chương`);
      if(await p.$('.tutiep'))fail(`${ten} lớp ${g}: chưa học bài nào mà có nút học tiếp`)}
    if(g>7)await p.screenshot({path:`${OUT}/${ten}-lop-${g}.png`,fullPage:true})}
  /* học một phần Bài 2, rồi nắm chắc Bài 5: tiến độ và nút học tiếp */
  await lop(10);await p.evaluate(()=>document.querySelectorAll('.tuhoc details').forEach(d=>d.open=true));
  await p.click('.tuhoc li a[href$="/bai-2.html"]');await p.waitForSelector('.hoi');
  const d=await p.evaluate(()=>HOC.hoi[0].d);await (await p.$$('.hoi .da button'))[d].click();await mo();
  if(!/Học tiếp: Bài 2\./.test(await chu('.tutiep')))fail(ten+': không có nút học tiếp Bài 2');
  if(!/Đang học/.test(await chu('.tuhoc li a[href$="/bai-2.html"]')))fail(ten+': Bài 2 không ghi đang học');
  await p.evaluate(()=>{const M=JSON.parse(localStorage.getItem('xdt-hoc'));M['toan-10-5']={ly:{0:1},dang:{},best:8.5};localStorage.setItem('xdt-hoc',JSON.stringify(M))});await mo();
  if(!/Học bài kế: Bài 6\./.test(await chu('.tutiep')))fail(ten+': nắm chắc Bài 5 mà không gợi ý Bài 6');
  if(!/Điểm cao nhất 8,5/.test(await chu('.tuhoc li a[href$="/bai-5.html"]')))fail(ten+': Bài 5 không ghi điểm');
  await p.screenshot({path:`${OUT}/${ten}-dang-hoc.png`,fullPage:true});
  /* khung tạo phiếu: mở ra, đổi lựa chọn không tự gập, bắt đầu được, quay lại vẫn mở */
  await p.click('#tuPhu > summary');if(!await p.isVisible('#tuGo'))fail(ten+': không mở được khung tạo phiếu');
  await p.click('#tuPhu label:has(input[value=kt])');if(!await p.isVisible('#tuGo'))fail(ten+': đổi lựa chọn thì khung tạo phiếu tự gập');
  await tran('khung tạo phiếu');await p.screenshot({path:`${OUT}/${ten}-tao-phieu.png`,fullPage:true});
  await p.click('#tuGo');await p.waitForSelector('.qzback');if(!/lam=1/.test(p.url()))fail(ten+': bấm Bắt đầu mà không vào bài làm');
  await mo();if(!await p.isVisible('#tuGo'))fail(ten+': quay lại thì khung tạo phiếu bị gập');
  if(loi.length)fail(ten+': '+[...new Set(loi)].join(' | '));await c.close();
}
may.listen(0,async()=>{
  const U=`http://localhost:${may.address().port}/`,br=await pw.chromium.launch();
  await thu(br,U,'may-tinh',{viewport:{width:1280,height:900}});
  await thu(br,U,'dien-thoai',{viewport:{width:360,height:780},isMobile:true,hasTouch:true});
  await br.close();may.close();console.log(fails.length?`${fails.length} lỗi`:'Trang Tự luyện: không có lỗi');process.exit(fails.length?1:0)});
