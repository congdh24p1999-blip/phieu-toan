/* Thử trang Tự luyện (?tuluyen=1) bằng trình duyệt: node tools/thu-tu-luyen.js   (sau src/build.sh)
   Lớp có trang bài học: học từng bài là phần chính, tiến độ và nút học tiếp đúng, khung tạo phiếu gập sẵn mà vẫn dùng được.
   Môn khác Toán (Khoa học tự nhiên 6 – 9; Vật lí, Hoá học, Sinh học 10 – 12): hàng chọn môn, mục lục đủ bài, nhớ môn, link từ trang tạo đề của môn.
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
    {const co=(await p.$$eval('input[name=mon]',l=>l.map(e=>e.value))).join(),can=g<6?'':g<10?'toan,khtn':'toan,ly,hoa,sinh';if(co!==can)fail(`${ten} lớp ${g}: hàng chọn môn là "${co}", cần "${can}"`)}
    if(co){
      const L=await p.$$eval('.tuhoc li a',l=>l.map(a=>a.getAttribute('href')));
      if(L.length!==HOC[g])fail(`${ten} lớp ${g}: ${L.length} bài, cần ${HOC[g]}`);
      for(const h of L)if(!fs.existsSync(path.join(GOC,h)))fail('thiếu trang '+h);
      if(await p.$$eval('.tuhoc details[open]',l=>l.length)!==1)fail(`${ten} lớp ${g}: cần mở sẵn đúng một chương`);
      if(await p.$('.tutiep'))fail(`${ten} lớp ${g}: chưa học bài nào mà có nút học tiếp`)}
    if(!!await p.$('.tuwrap a[href="on-thi-vao-10.html"]')!==(g===9))fail(`${ten} lớp ${g}: lối vào ôn thi vào lớp 10`);
    if(g>7)await p.screenshot({path:`${OUT}/${ten}-lop-${g}.png`,fullPage:true})}
  /* môn khác Toán: đủ bài như thư mục hoc/, tiến độ riêng từng môn, đổi lớp giữ môn, tải lại vẫn nhớ */
  const chonMon=async m=>{await p.evaluate(m=>{const e=document.querySelector(`input[name=mon][value="${m}"]`);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))},m);await p.waitForSelector(m==='toan'?'#tuGo':'.tuhoc li a[href^="hoc/'+m+'-"]',{state:'attached'})};
  const doiLop=async(g,m)=>{await p.evaluate(g=>{const e=document.querySelector(`input[name=g][value="${g}"]`);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))},g);await p.waitForSelector(`.tuhoc li a[href^="hoc/${m}-${g}/"]`,{state:'attached'})};
  const TEN={ly:'Vật lí',hoa:'Hoá học',sinh:'Sinh học',khtn:'Khoa học tự nhiên'};
  for(const [m,cac] of [['khtn',[6,7,8,9]],['ly',[10,11,12]],['hoa',[10,11,12]],['sinh',[10,11,12]]]){
    await lop(cac[0]);await chonMon(m);
    for(const g of cac){if(g!==cac[0])await doiLop(g,m);await tran(`${m} ${g}`);
      const L=await p.$$eval('.tuhoc li a',l=>l.map(a=>a.getAttribute('href'))),can=fs.readdirSync(path.join(GOC,`hoc/${m}-${g}`)).filter(f=>/^bai-/.test(f)).map(f=>`hoc/${m}-${g}/${f}`);
      if([...L].sort().join()!==can.sort().join())fail(`${ten} ${m} ${g}: ${L.length} bài, cần ${can.length}`);
      if(await p.$$eval('.tuhoc details[open]',l=>l.length)!==1)fail(`${ten} ${m} ${g}: cần mở sẵn đúng một chương`);
      if(await chu('#tuHocH')!==`Học ${TEN[m]} ${g} theo từng bài`||await p.$('#tuGo'))fail(`${ten} ${m} ${g}: sai phần học từng bài`);
      if(!!await p.$('.tuwrap a[href^="on-thi-tot-nghiep"]')!==(g===12))fail(`${ten} ${m} ${g}: lối vào ôn thi tốt nghiệp`)}
    await p.screenshot({path:`${OUT}/${ten}-${m}.png`,fullPage:true});await chonMon('toan')}
  await lop(10);await chonMon('hoa');await p.goto(U+'?tuluyen=1');await p.waitForSelector('.tuhoc');if(!/Hoá học 10/.test(await chu('#tuHocH')))fail(ten+': tải lại không nhớ môn Hoá học');
  await p.evaluate(()=>{const e=document.querySelector('input[name=g][value="3"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForSelector('#tuGo',{state:'attached'});if(!/Toán 3/.test(await chu('#tuHocH')))fail(ten+': lớp 3 phải về Toán');
  await doiLop(8,'khtn');
  await p.goto(U+'?mon=ly&lop=11');await p.waitForSelector('.sitefoot a[href*="tuluyen=1"]');await p.click('.tcnav a[href*="tuluyen=1"]');await p.waitForSelector('.tuhoc');if(!/Vật lí 11/.test(await chu('#tuHocH'))||!/\?tuluyen=1$/.test(p.url()))fail(ten+': bấm Tự luyện ở trang Vật lí 11 không mở Vật lí 11');
  await p.evaluate(()=>localStorage.setItem('xdt-hoc',JSON.stringify({'ly-11-2':{best:9}})));await p.reload();await p.waitForSelector('.tuhoc');if(!/Học bài kế: Bài 3\./.test(await chu('.tutiep')))fail(ten+': Vật lí 11 không gợi ý Bài 3');
  await p.evaluate(()=>localStorage.removeItem('xdt-hoc'));await chonMon('toan');
  /* mất mạng khi tải mục lục: có lối vào trang học của môn */
  await p.route('**/hoc/muc-luc.json',r=>r.abort());await p.reload();await p.waitForSelector('#tuGo',{state:'attached'});await p.evaluate(()=>{const e=document.querySelector('input[name=mon][value="sinh"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))});
  await p.waitForSelector('.qzcard a[href="hoc/sinh-11/"]');await p.unroute('**/hoc/muc-luc.json');await chonMon('toan');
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
  await Promise.all([thu(br,U,'may-tinh',{viewport:{width:1280,height:900}}),
    thu(br,U,'dien-thoai',{viewport:{width:360,height:780},isMobile:true,hasTouch:true})]);
  await br.close();may.close();console.log(fails.length?`${fails.length} lỗi`:'Trang Tự luyện: không có lỗi');process.exit(fails.length?1:0)});
