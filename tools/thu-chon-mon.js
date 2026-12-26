/* Thử phần chọn môn: Toán, Vật lí, Hoá học, Sinh học, Khoa học tự nhiên trên cùng một trang; đổi môn mang theo lớp, kì, tên trường;
   trang nhớ môn dùng lần trước; link cũ (vat-li.html?…, hoa-hoc.html?…, ?lop=…, ?lam=1…) vẫn mở đúng môn, đúng đề.
   Chạy: node tools/thu-chon-mon.js   (sau src/build.sh). Thoát mã 1 nếu có lỗi. */
const path=require('path'),fs=require('fs'),http=require('http');
let pw;try{pw=require('playwright')}catch(e){pw=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright')}
const {chromium,devices}=pw,GOC=path.resolve(__dirname,'..');
const fails=[],fail=m=>{fails.push(m);console.log('  LỖI',m)};
const KIEU={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
const TRANG={ly:'vat-li.html',hoa:'hoa-hoc.html',khtn:'khoa-hoc-tu-nhien.html',sinh:'sinh-hoc.html'},TEN={toan:'Toán',ly:'Vật lí',hoa:'Hoá học',khtn:'Khoa học tự nhiên',sinh:'Sinh học'};
(async()=>{
  /* mở qua http như trang thật: ./ phải ra index.html, localStorage giữ được giữa các lần tải */
  const sv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]).replace(/^\/phieu-toan\//,'/');if(u.endsWith('/'))u+='index.html';
    fs.readFile(path.join(GOC,u),(e,b)=>{r.writeHead(e?404:200,{'Content-Type':KIEU[path.extname(u)]||'application/octet-stream'});r.end(b)})});
  await new Promise(ok=>sv.listen(0,'127.0.0.1',ok));sv.unref();const U=`http://127.0.0.1:${sv.address().port}/phieu-toan/`;
  const br=await chromium.launch(),errs=[];
  const mo=async(q,o={})=>{const c=await br.newContext({viewport:{width:1300,height:900},...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(q+': '+e.message));await p.goto(U+q);await p.waitForTimeout(500);return p};
  const xem=p=>p.evaluate(()=>({mon:document.body.dataset.mon,h1:(document.querySelector('.brand')||{}).textContent,td:document.title,tab:[...document.querySelectorAll('#monBar [aria-current]')].map(a=>a.dataset.mon).join(),
    g:state.grade,k:state.kind,sc:state.school,m:state.mode,q:document.querySelectorAll('#examOut .q').length,de:document.querySelector('#examOut').textContent,lop:[...document.querySelectorAll('#gradeSeg input')].map(i=>i.value).join(),
    san:!!document.querySelector('.sanbar').offsetWidth,url:location.pathname.split('/').pop()+location.search,can:document.querySelector('link[rel=canonical]').href}));
  const dung=(ten,r,w)=>{for(const k in w)if(r[k]!==w[k])fail(`${ten}: ${k} = ${JSON.stringify(r[k])}, cần ${JSON.stringify(w[k])}`);
    if(r.tab!==r.mon||r.h1!=='Xưởng đề '+TEN[r.mon]||!r.td.startsWith('Xưởng đề '+TEN[r.mon]))fail(`${ten}: tên môn trên trang không khớp (${r.tab}, ${r.h1}, ${r.td})`);
    if(r.q<10||/undefined|NaN(?!O)|\[object/.test(r.de))fail(`${ten}: đề lỗi, ${r.q} câu`)};
  const bam=async(p,m)=>{await Promise.all([p.waitForNavigation(),p.click(`#monBar [data-mon=${m}]`)]);await p.waitForTimeout(500)};

  console.log('Đổi môn trên trang chung');
  let p=await mo('');dung('mở lần đầu',await xem(p),{mon:'toan',san:true});
  await p.evaluate(()=>{for(const [n,v] of [['grade','11'],['term','gk1']]){const e=document.querySelector(`input[name=${n}][value="${v}"]`);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))}
    const s=document.querySelector('#school');s.value='Nguyễn Du';s.dispatchEvent(new Event('input',{bubbles:true}))});await p.waitForTimeout(900);
  await bam(p,'ly');dung('sang Vật lí',await xem(p),{mon:'ly',g:11,k:'gk1',sc:'Nguyễn Du',san:false,lop:'6,7,8,9,10,11,12',url:'?mon=ly',can:'https://congdh24p1999-blip.github.io/phieu-toan/vat-li.html'});
  if(!/MÔN: VẬT LÍ – LỚP 11/.test((await xem(p)).de))fail('sang Vật lí: đề không ghi môn Vật lí 11');
  await bam(p,'hoa');dung('sang Hoá học',await xem(p),{mon:'hoa',g:11,k:'gk1',sc:'Nguyễn Du'});
  await bam(p,'sinh');dung('sang Sinh học',await xem(p),{mon:'sinh',g:11,k:'gk1',sc:'Nguyễn Du',lop:'6,7,8,9,10,11,12',url:'?mon=sinh',can:'https://congdh24p1999-blip.github.io/phieu-toan/sinh-hoc.html'});
  await bam(p,'khtn');{const r=await xem(p);dung('sang Khoa học tự nhiên',r,{mon:'khtn',sc:'Nguyễn Du',lop:'6,7,8,9'});if(!(r.g>=6&&r.g<=9))fail('Khoa học tự nhiên: lớp '+r.g)}
  await p.goto(U);await p.waitForTimeout(500);dung('nhớ môn lần trước',await xem(p),{mon:'khtn'});
  await p.goto(U+'?lop=9&ki=ck1');await p.waitForTimeout(500);dung('link Toán cũ khi lần trước dùng môn khác',await xem(p),{mon:'toan',g:9,k:'ck1'});
  await bam(p,'hoa');await bam(p,'toan');dung('về Toán',await xem(p),{mon:'toan',g:9,san:true});
  for(const q of ['?tuluyen=1','?moingay=9','?mon=ly&tuluyen=1']){await p.evaluate(()=>localStorage.setItem('xdt-mon','ly'));await p.goto(U+q);await p.waitForTimeout(500);
    if(await p.evaluate(()=>document.body.dataset.mon)!=='toan'||!/Toán/.test(await p.innerText('#qz')))fail(q+': không mở phần Toán');
    if(await p.evaluate(()=>localStorage.getItem('xdt-mon'))!=='ly')fail(q+': học sinh mở bài làm đổi mất môn đã nhớ')}
  await p.context().close();
  p=await mo('?mon=abc');dung('mon= sai',await xem(p),{mon:'toan'});await p.context().close();

  console.log('Link cũ và link ?mon= ra cùng một đề');
  for(const [m,q] of [['ly','lop=11&ki=gk1&bk=1-6&ma=235'],['ly','lop=12&ki=tn&ma=120'],['ly','lop=9&phieu=1&bai=3.4&so=15'],['hoa','lop=12&ki=tn'],['hoa','lop=8&ki=ck2&kho=nang_cao'],['sinh','lop=12&ki=tn&ma=120'],['sinh','lop=10&ki=ck1&bk=3-14'],['sinh','lop=7&phieu=1&bai=21.24&so=15'],['khtn','lop=9&ki=gk1&bk=L1-6.H18-19.S36-38'],['khtn','lop=7&ki=ck1']]){
    const a=await mo(`${TRANG[m]}?${q}`),b=await mo(`?mon=${m}&${q}`),x=await xem(a),y=await xem(b);dung(TRANG[m]+' '+q,x,{mon:m});dung('?mon='+m+' '+q,y,{mon:m});
    if(x.de!==y.de)fail(`${m} ${q}: hai link ra hai đề khác nhau`);
    /* “Cho học sinh làm online”: đường dẫn gửi đi và nút Mở thử đều phải mở đúng môn */
    if(m!=='ly'||!/tn/.test(q)){await b.click('#qzShareBtn');const r=await b.evaluate(()=>[document.querySelector('#qzLink').value,document.querySelector('#qzOpen').href]);
      for(const u of r)if(!u.includes('/phieu-toan/'+TRANG[m]+'?'))fail(`${m}: link làm online ${u.slice(0,90)}`);
      const c=await mo(r[1].slice(r[1].indexOf(TRANG[m]))),t=await c.innerText('#qz');if(!t.includes(TEN[m])&&!/Khoa học tự nhiên/.test(t)||/Không mở được/.test(t))fail(`${m}: trang làm bài: ${t.slice(0,120)}`);await c.context().close()}
    await a.context().close();await b.context().close()}

  console.log('Link ở đầu trang, chân trang; điện thoại; mất mạng');
  p=await mo('');for(const h of await p.evaluate(()=>[...document.querySelectorAll('.topbar a,.sitefoot a')].map(a=>a.getAttribute('href')))){const f=h.split(/[?#]/)[0]||'index.html';if(!fs.existsSync(path.join(GOC,f==='./'?'index.html':f)))fail('link hỏng: '+h)}
  await p.context().close();
  for(const m of Object.keys(TEN)){p=await mo('?mon='+m,devices['iPhone 13']);const r=await p.evaluate(()=>({tran:document.documentElement.scrollWidth>innerWidth+1,cao:Math.min(...[...document.querySelectorAll('#monBar a')].map(a=>a.offsetHeight)),dong:new Set([...document.querySelectorAll('#monBar a')].map(a=>a.offsetTop)).size}));
    if(r.tran||r.cao<44||r.dong!==1)fail(`điện thoại ${m}: ${JSON.stringify(r)}`);await p.context().close()}
  {const c=await br.newContext(),q=await c.newPage();await q.route('**/mon/ly.js*',r=>r.abort());await q.goto(U+'?mon=ly');await q.waitForTimeout(400);if(!/Không tải được dữ liệu/.test(await q.innerText('body')))fail('mất mạng: không báo cho người dùng');await c.close()}
  if(errs.length)fail('lỗi JavaScript: '+[...new Set(errs)].slice(0,5).join(' | '));
  await br.close();console.log(fails.length?`${fails.length} lỗi`:'Chọn môn: không có lỗi');process.exit(fails.length?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
