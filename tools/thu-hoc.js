/* Thử trang bài học bằng trình duyệt: node tools/thu-hoc.js [trang.html ...]   (sau tools/ghep-hoc.js; không ghi trang nào thì thử mọi bài trong hoc/ và trang mục lục).
   PHAN=2/3: chỉ thử phần thứ 2 trong 3 phần, để chia ra nhiều máy (tools/kiem-tra-tat-ca.js).
   Bấm hết câu hỏi nhanh, thử thách mô phỏng, bước giải, luyện từng dạng, nộp bài, đặt lại; ở khổ máy tính và điện thoại.
   Ảnh ở src/out/hoc/. Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const [PI,PN]=(process.env.PHAN||'1/1').split('/').map(Number),phan=l=>l.filter((x,i)=>i%PN===PI-1);
const HOC_=path.join(__dirname,'../hoc'),TRANG=phan(process.argv.length>2?process.argv.slice(2).map(f=>path.resolve(f)):fs.readdirSync(HOC_).filter(d=>!/\./.test(d)).flatMap(d=>fs.readdirSync(path.join(HOC_,d)).filter(f=>/^bai-/.test(f)).map(f=>path.join(HOC_,d,f)))),OUT=path.resolve(__dirname,'../src/out/hoc');
fs.mkdirSync(OUT,{recursive:true});
const fails=[],fail=m=>{fails.push(m);console.log('  LỖI',m)};
/* điền một câu trả lời bất kì */
async function tra(card){
  const inp=await card.$('input');if(inp){await inp.fill('999');return}
  if(await card.$('.dsn')){const n=(await card.$$('.y')).length;for(let j=0;j<n;j++)await (await card.$(`[data-j="${j}"][data-v="1"]`)).click();return}
  await (await card.$('.pa button')).click();
}
async function chay(b,tr,may,o,toi){
  const TR='file://'+tr,bai=path.basename(tr,'.html'),ten=bai+'-'+may,fail=m=>{fails.push(m);console.log('  LỖI',ten+':',m)};
  const c=await b.newContext(o),p=await c.newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  await p.route(/^https?:/,r=>r.abort());await p.goto(TR);
  if(toi)await p.evaluate(()=>{document.documentElement.dataset.theme='dark'});
  await p.waitForTimeout(200);await p.screenshot({path:`${OUT}/${ten}-dau.png`});
  if(await p.evaluate(()=>scrollY))fail('mở trang mà không ở đầu trang');
  /* phần cố định: thanh trên, cột trái (máy tính) hoặc hàng số (điện thoại) không xê dịch khi cuộn, khi đổi phần, khi bấm trả lời; mỗi lần chỉ hiện một phần */
  const vt=()=>p.evaluate(()=>['.tren','.buoc','.ben','.muc','.khung main'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return[s,s.endsWith('main')?0:r.top,r.left,r.width].map(v=>v.toFixed?+v.toFixed(1):v).join(' ')}).join(' | ')),goc=await vt();
  const yen=async khi=>{const v=await vt();if(v!==goc)fail(`phần cố định xê dịch khi ${khi}: ${goc} -> ${v}`)};
  const phan=async k=>{await p.click(`.buoc a[href="#${k}"]`);const h=await p.$$eval('.phan',l=>l.filter(e=>!e.hidden).map(e=>e.id).join());if(h!==k)fail(`bấm ${k} mà hiện ${h}`);await yen('mở '+k)};
  for(const y of [30,90,400,1200]){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(40);await yen('cuộn '+y)}
  await p.evaluate(()=>scrollTo(0,500));const y0=await p.evaluate(()=>scrollY);await phan('dg');await phan('ly');if(await p.evaluate(()=>scrollY)!==y0)fail('quay lại phần cũ không về đúng chỗ');
  if(may==='dien-thoai'){await p.click('.mucnut');if(!await p.isVisible('.muc [aria-current]'))fail('không mở được danh sách bài');await p.screenshot({path:`${OUT}/${ten}-muc.png`});await p.click('.mucnut')}
  await p.click('.trong a[href="#ly2"]');if(await p.getAttribute('.trong a[href="#ly2"]','aria-current')!=='true')fail('mục đang xem không được đánh dấu');
  const che=await p.evaluate(()=>{const t=document.querySelector('#ly2 h3').getBoundingClientRect(),h=innerWidth>900?document.querySelector('.tren'):document.querySelector('.trong');return t.top-h.getBoundingClientRect().bottom});if(che<0||che>140&&await p.evaluate(()=>scrollY+innerHeight<document.documentElement.scrollHeight-2))fail('tiêu đề ý 3 nằm sai chỗ: '+che);
  await p.screenshot({path:`${OUT}/${ten}-ly.png`});
  /* câu hỏi nhanh: bấm sai rồi bấm đúng */
  for(const [i,h] of (await p.$$('.hoi')).entries()){
    const d=await p.evaluate(k=>HOC.hoi[k].d,i),n=await h.$$('.da button');
    await n[(d+1)%n.length].click();if(!/Chưa đúng/.test(await h.innerText()))fail('câu hỏi nhanh không báo sai');
    await n[d].click();if(!/Đúng\./.test(await h.innerText()))fail('câu hỏi nhanh không báo đúng');
  }
  if(!await p.$('.buoc a[href="#ly"].xong'))fail('chưa ghi xong phần lý thuyết');
  /* mô phỏng parabol: làm xong thử thách đầu */
  await yen('trả lời câu hỏi nhanh');
  if(await p.$('#sim')){
    await phan('mp');await p.screenshot({path:`${OUT}/${ten}-mp-trang.png`});
    const dat=(s,v)=>p.evaluate(([s,v])=>{const e=document.querySelector(s);e.value=v;e.dispatchEvent(new Event('input'))},[s,v]);
    const dap=await p.evaluate(()=>JSON.parse(document.querySelector('#sim').dataset.dap||'null')),giao=!dap&&await p.evaluate(()=>/giao điểm/.test(document.querySelector('#simT').textContent));
    if(dap)for(const [a,x] of dap){await dat('#simA',a);await dat('#simX',x);if(await p.evaluate(()=>/undefined|NaN(?!O)/.test(document.querySelector('.mp').innerHTML)))fail('mô phỏng có số lạ')}   /* khung chung: bấm theo lời giải của thử thách */
    else if(giao){await dat('#simA',2);await dat('#simX',-1);await dat('#simX',-3)}
    else{await dat('#simA',-0.5);await dat('#simX',4);await dat('#simX',-4)}
    if(!await p.$('.buoc a[href="#mp"].xong'))fail('thử thách mô phỏng không ghi nhận');
    await p.locator('.mp').screenshot({path:`${OUT}/${ten}-mp.png`});if(!giao&&!dap)await dat('#simA',0);await p.click('#simMoi');
  }
  /* từng dạng: mở hết bước giải, làm 6 câu */
  await phan('dg');
  const nd=await p.evaluate(()=>HOC.dang.length);
  for(let i=0;i<nd;i++){
    await p.click(`.trong a[href="#dg${i}"]`);if(await p.$$eval('.dg',l=>l.filter(e=>!e.hidden).length)!==1)fail('hiện nhiều dạng cùng lúc');await yen('mở dạng '+(i+1));if(i===1)await p.screenshot({path:`${OUT}/${ten}-dg.png`});
    for(let k=0;k<6&&await p.locator(`#dg${i} .mo-buoc`).isVisible();k++)await p.click(`#dg${i} .mo-buoc`);
    if(await p.$$eval(`#dg${i} .bg li`,l=>l.some(x=>x.hidden)))fail(`dạng ${i+1}: bước giải chưa mở hết`);
    await p.click(`#dg${i} .bat`);await p.waitForSelector(`#dg${i} .cau`);
    for(let k=0;k<6;k++){
      await tra(await p.$(`#dg${i} .cau`));await p.click(`#dg${i} .cau .nut`);
      const t=await p.innerText(`#dg${i} .cau`);if(!/Đúng|Chưa đúng/.test(t)||/undefined|NaN(?!O)/.test(t))fail(`dạng ${i+1}: chấm lạ: ${t.slice(0,120)}`);
      if(k<5)await p.click(`#dg${i} .cau .nut`);
    }
  }
  await p.locator(`#dg${nd-1}`).screenshot({path:`${OUT}/${ten}-dang-cuoi.png`});await yen('luyện dạng');
  /* tự luyện: làm bừa, nộp, đổi câu; câu mới phải khác */
  await phan('tu');await p.click('#tuBat');await p.waitForSelector('#tuBox .cau');
  const n=(await p.$$('#tuBox .cau')).length,so=await p.evaluate(()=>HOC.tu.so);if(n!==so)fail(`tự luyện có ${n} câu, cần ${so}`);
  const de1=await p.innerText('#tuBox');await p.screenshot({path:`${OUT}/${ten}-tu-dau.png`});
  await p.click('#nop');if(await p.$('.diem')||!/chưa làm xong/.test(await p.innerText('#tuNut')))fail('nộp bài còn câu trống mà không nhắc');
  for(const x of await p.$$('#tuBox .cau'))await tra(x);if((await p.$$('.trong .lam')).length!==so)fail('hàng số câu không ghi nhận câu đã làm');
  await p.click('#nop');await p.waitForSelector('.diem');await p.waitForTimeout(100);await yen('nộp bài');if(!await p.locator('.diem').isVisible()||await p.evaluate(()=>scrollY)>0)fail('nộp xong không thấy điểm');
  await p.screenshot({path:`${OUT}/${ten}-tu.png`});await p.locator('#tu').screenshot({path:`${OUT}/${ten}-tu-het.png`});
  if((await p.$$('#tuBox .giai')).length+(await p.$$('#tuBox .ly')).length<so)fail('thiếu lời giải sau khi nộp');
  if(await p.$('#laiSai')){await p.click('#laiSai');await p.waitForSelector('#nop')}
  await p.click('#lai');await p.waitForTimeout(300);if(de1===await p.innerText('#tuBox'))fail('đặt lại mà câu không đổi');
  /* mọi dạng của bài, mỗi dạng 25 câu kèm lời giải: không câu nào rộng hơn khung (đề ngẫu nhiên nên một lượt làm bài không đủ bắt) */
  if(may==='dien-thoai')for(const m of await p.evaluate(()=>{const e=document.createElement('section'),R=[];e.className='cau';document.querySelector('#tuBox').append(e);
    for(const id of new Set(HOC.dang.flat())){let d=0;for(let j=0;j<25;j++){const c=sinh(['nlc','ds','tln'].find(k=>T[k][id]),id);c.xong=true;c.ma='do';e.innerHTML=veCau(c,'Đo');d=Math.max(d,e.scrollWidth-e.clientWidth)}if(d>0)R.push(`${id} rộng hơn khung ${d}px`)}e.remove();return R}))fail(m);
  const rong=await p.evaluate(()=>[Math.max(innerWidth,document.documentElement.scrollWidth),screen.width]);if(rong[0]>rong[1])fail('tràn ngang '+rong);
  {const a=await p.$$eval('.phan',l=>l.filter(e=>!e.hidden)[0].id);if(a!=='tu')fail('đổi câu mà rời phần tự luyện')}
  await p.reload();await p.waitForTimeout(200);if(await p.evaluate(()=>scrollY))fail('tải lại trang bị cuộn lệch');if(!await p.$('.buoc a[href="#ly"].xong'))fail('tải lại trang mất tiến độ');
  if(loi.length)fail([...new Set(loi)].join(' | '));await c.close();
}
/* mục lục: học một phần rồi mở lại thì thấy tiến độ; link bài mở được; không tràn ngang */
async function mucLuc(b,f){
  const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),p=await c.newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+f);const n=await p.$$eval('[data-bai]',l=>l.map(a=>a.getAttribute('href')));
  if(!n.length)fail('mục lục không có bài nào');for(const h of n)if(!fs.existsSync(path.join(path.dirname(f),h)))fail('mục lục: thiếu trang '+h);
  if(await p.$('details:not([open]) [data-bai]'))await p.click('summary');   /* chương gập lại: bấm mở, đã học thì phải tự mở */
  await p.click('[data-bai]');await p.waitForSelector('.hoi');const d=await p.evaluate(()=>HOC.hoi[0].d);await (await p.$$('.hoi .da button'))[d].click();
  await p.goto('file://'+f);if(!/Lý thuyết 1\//.test(await p.innerText('[data-tt]')))fail('mục lục không hiện tiến độ');
  await p.screenshot({path:`${OUT}/muc-luc.png`});const tr=await p.evaluate(()=>[Math.max(innerWidth,document.documentElement.scrollWidth),screen.width]);if(tr[0]>tr[1])fail('mục lục tràn ngang '+tr);
  if(loi.length)fail('mục lục: '+loi.join(' | '));await c.close();
}
(async()=>{
  const b=await pw.chromium.launch(),viec=TRANG.flatMap(t=>[()=>chay(b,t,'may-tinh',{viewport:{width:1280,height:850}}),()=>chay(b,t,'dien-thoai',{viewport:{width:390,height:844},hasTouch:true,isMobile:true},true)]);
  if(process.argv.length<=2)for(const d of phan(fs.readdirSync(HOC_).filter(d=>!/\./.test(d))))viec.push(()=>mucLuc(b,path.join(HOC_,d,'index.html')));
  const tho=async()=>{while(viec.length)await viec.shift()()};await Promise.all([tho(),tho(),tho()]);
  await b.close();console.log(fails.length?`${fails.length} lỗi`:`trang bài học: ${TRANG.length} trang, đạt`);process.exit(fails.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
