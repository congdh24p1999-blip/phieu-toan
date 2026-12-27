/* Các trang có đề đọc ngay (de-thi-hoc-ki-2-toan-1…12, de-on-tn, de-on-vao-10): đủ câu, câu nào cũng có lời giải, link và file có thật,
   không tràn ngang trên điện thoại, đếm lượt tải, lời mời xem bộ phiếu sau khi tải. Thêm phần gọn đầu trang và lời mời ở trang tạo đề.
   Chạy sau src/build.sh:  node tools/thu-de-doc.js */
const path=require('path'),fs=require('fs'),cp=require('child_process');
const ROOT=path.resolve(__dirname,'..'),U=f=>'file://'+path.join(ROOT,f);
let pw;try{pw=require('playwright')}catch(e){pw=require(cp.execSync('npm root -g').toString().trim()+'/playwright')}
const loi=[],fail=m=>{loi.push(m);console.log('  LỖI',m)};
const TRANG=[...Array.from({length:12},(_,i)=>[`de-thi-hoc-ki-2-toan-${i+1}.html`,i+1,'ck2',i<1?12:i<5?11:i<9?21:22]),['de-on-tn.html',12,'tn',22],['de-on-vao-10.html',9,'tn',18]];
(async()=>{
  const br=await pw.chromium.launch(),chan=c=>c.route(/^https?:/,r=>r.abort());
  const dt=await br.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true}),mt=await br.newContext({viewport:{width:1300,height:900},colorScheme:'dark'});await chan(dt);await chan(mt);dt.setDefaultTimeout(8000);mt.setDefaultTimeout(8000);
  const smap=fs.readFileSync(path.join(ROOT,'sitemap.xml'),'utf8'),tieuDe={};
  const thu=async([f,g,ki,n])=>{
    const p=await dt.newPage();p.on('pageerror',e=>fail(`${f}: ${e.message}`));await p.goto(U(f)+(ki==='tn'?'#xem-de':''));/* trang bộ đề: phần đọc đề nằm trong ô chọn, link #xem-de mở sẵn */
    const r=await p.evaluate(()=>{const id=[...document.querySelectorAll('[id]')].map(e=>e.id);
      return{t:document.title,mt:document.querySelector('meta[name=description]').content,cau:document.querySelectorAll('.dexem .q').length,trong:[...document.querySelectorAll('.dexem .q')].filter(q=>!q.querySelector('.giai>div').textContent.trim()||q.querySelector('.qs').textContent.trim().length<6).map(q=>q.id),
        trung:id.filter((x,i)=>id.indexOf(x)!==i),xau:(document.querySelector('.dexem').textContent.match(/NaN|undefined|Infinity|Báo lỗi/g)||[]).length,h:[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))}});
    if(r.cau!==n)fail(`${f}: ${r.cau} câu, cần ${n}`);if(r.trong.length)fail(`${f}: trống ở ${r.trong}`);if(r.trung.length)fail(`${f}: trùng id ${r.trung}`);if(r.xau)fail(`${f}: có NaN, undefined…`);
    if(tieuDe[r.t]||tieuDe[r.mt])fail(`${f}: trùng tiêu đề hoặc mô tả với trang khác`);tieuDe[r.t]=tieuDe[r.mt]=1;
    if(!smap.includes('/'+f+'<'))fail(`${f}: chưa có trong sitemap`);
    for(const h of new Set(r.h)){if(/^(https?:|\/|mailto)/.test(h))continue;const [tep,neo]=h.split('#'),q=tep.split('?')[0].replace(/^\.\//,'')||(tep?'index.html':f);
      if(!fs.existsSync(path.join(ROOT,q)))fail(`${f}: link ${h} không có`);else if(neo&&!fs.readFileSync(path.join(ROOT,q),'utf8').includes(`id="${neo}"`))fail(`${f}: ${h} không có mục này`)}
    const rong=()=>p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
    let w=await rong();if(w[0]>361)fail(`${f}: điện thoại tràn ngang ${w}`);
    await p.click('#moHet');const mo=await p.evaluate(()=>[document.querySelectorAll('.giai[open]').length,document.querySelector('#moHet').textContent].join());if(mo!==n+',Đóng hết lời giải')fail(`${f}: nút mở hết lời giải: ${mo}`);
    w=await rong();if(w[0]>361)fail(`${f}: mở lời giải thì tràn ngang ${w}`);
    /* phần tử trong đề lòi ra khỏi khung giấy */
    const loiRa=await p.evaluate(()=>{const k=document.querySelector('.dexem').getBoundingClientRect();return[...document.querySelectorAll('.dexem .q *')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.right>k.right+1&&!e.closest('.figure,svg,table')}).map(e=>e.closest('.q').id)});if(loiRa.length)fail(`${f}: chữ lòi khung ở ${[...new Set(loiRa)]}`);
    const ev=await p.evaluate(()=>{const o=[];window.goatcounter.count=x=>o.push(x.path);addEventListener('click',e=>e.preventDefault());document.querySelector('.nutde a[download]').click();const a=document.querySelector('.moibar a');if(a)a.click();return[o.join(),a&&a.getAttribute('href'),document.querySelectorAll('.moibar').length]});
    const can=g<6?[`tai-pdf/${g}-${ki}`,null,0]:[`tai-pdf/${g}-${ki},moi-phieu/${g}-${ki}`,`ban-phieu.html#toan-${g}`,1];if(JSON.stringify(ev)!==JSON.stringify(can))fail(`${f}: bấm tải ra ${JSON.stringify(ev)}, cần ${JSON.stringify(can)}`);
    if(g>5){w=await rong();if(w[0]>361)fail(`${f}: lời mời làm tràn ngang ${w}`);await p.click('.moibar button');if(await p.locator('.moibar').count())fail(`${f}: không đóng được lời mời`)}
    await p.close();const m=await mt.newPage();await m.goto(U(f)+(ki==='tn'?'#xem-de':''));const c=await m.evaluate(()=>{const s=getComputedStyle(document.querySelector('.dexem'));return s.backgroundColor+s.color});if(c!=='rgb(255, 255, 255)rgb(0, 0, 0)')fail(`${f}: nền tối làm đổi màu tờ đề (${c})`);await m.close();
    console.log('  ',f,n,'câu')};
  const viec=[...TRANG];await Promise.all([0,1,2].map(async()=>{while(viec.length)await thu(viec.shift())}));

  console.log('Trang tạo đề: gọn trên điện thoại, lời mời sau khi tải');
  const p=await dt.newPage();p.on('pageerror',e=>fail(e.message));await p.goto(U('index.html')+'?lop=9&ki=ck1');await p.waitForSelector('#examOut .q');
  const y=await p.evaluate(()=>[document.querySelector('#examOut .sheet').getBoundingClientRect().top+scrollY,document.querySelector('#themDet').open,document.documentElement.scrollWidth]);
  if(y[0]>1800)fail(`tờ đề bắt đầu ở ${y[0]} px, cần dưới 1800`);if(y[1])fail('bước 3 chưa gập trên điện thoại');if(y[2]>361)fail(`trang tạo đề tràn ngang ${y[2]}`);console.log('   tờ đề bắt đầu ở',Math.round(y[0]),'px');
  await p.click('#themDet>summary');if(!await p.isVisible('#nvSeg'))fail('mở phần thêm mà không thấy số mã đề');
  await p.click('.xemde');await p.waitForTimeout(700);if(await p.evaluate(()=>document.querySelector('#deRa').getBoundingClientRect().top)>5)fail('link Xem đề không cuộn tới đề');
  const taiWord=async()=>{await Promise.all([p.waitForEvent('download'),p.click('#wordExam')]);await p.waitForTimeout(1500)};
  await taiWord();if(await p.locator('.moibar a[href="ban-phieu.html#toan-9"]').count()!==1)fail('tải Word xong không thấy lời mời');
  const che=await p.evaluate(()=>{const a=document.querySelector('.moibar').getBoundingClientRect(),b=document.querySelector('.actions').getBoundingClientRect();return a.bottom>b.top});if(che)fail('lời mời che nút In, Word');
  await p.click('.moibar button');await taiWord();if(await p.locator('.moibar').count())fail('lời mời hiện lại trong cùng một ngày');
  const m=await mt.newPage();await m.goto(U('index.html')+'?lop=3&ki=ck1');await m.waitForSelector('#examOut .q');if(!await m.isVisible('#nvSeg'))fail('màn hình rộng: bước 3 phải mở sẵn');if(await m.isVisible('.xemde'))fail('màn hình rộng: không cần link Xem đề');
  await Promise.all([m.waitForEvent('download'),m.click('#wordExam')]);await m.waitForTimeout(1500);if(await m.locator('.moibar').count())fail('lớp 3 chưa có bộ phiếu mà vẫn mời');
  await br.close();console.log(loi.length?`${loi.length} lỗi`:'Đề đọc trên trang: không có lỗi');process.exit(loi.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
