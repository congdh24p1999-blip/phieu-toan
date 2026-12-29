/* Dựng trang bài học (lý thuyết, mô phỏng, các dạng, tự luyện) từ src/hoc/<môn>-<lớp>-bai-<n>.js ra ../hoc/<môn>-<lớp>/bai-<n>.html
   Chạy sau build.sh: node tools/ghep-hoc.js            dựng trang thật
                      node tools/ghep-hoc.js --xem <thư mục>   bản xem thử tự đứng một mình (kèm ngân hàng câu hỏi)
   Một bài khai báo: mucTieu, lyThuyet [{t,h,hinh?,saiHay?,hoi{q,o,d,g}}], nhoNhanh, sim (tên file sim-<tên>.js, bỏ trống nếu bài không cần),
   dang [{t, ids (mã dạng trong ngân hàng), nhan, cach, vd{de,giai,hinh?}, sai}], tuLuyen {nlc,ds,tln}.
   Dừng dựng khi mã dạng không có, dạng không thuộc bài, hoặc có dạng chấm máy của riêng bài chưa xếp vào nhóm nào. */
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto');
let acorn;try{acorn=require('acorn')}catch(e){acorn=require(require('child_process').execSync('npm root -g').toString().trim()+'/acorn')}
const GOC=path.join(__dirname,'..'),SRC=path.join(GOC,'src'),rd=f=>fs.readFileSync(path.join(SRC,f),'utf8'),XEM=process.argv[2]==='--xem'?path.resolve(process.argv[3]):'';
vm.runInThisContext(rd('core.js')+';globalThis.__h={T,LESSON_TITLES,wsLessons,WS_CH_NAMES,ROM10:typeof ROM10!=="undefined"?ROM10:null};');
const {T,LESSON_TITLES,wsLessons,WS_CH_NAMES}=globalThis.__h,ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
/* lấy nguyên hàm từ mã nguồn trang chính để hai nơi chấm và hiển thị giống nhau */
const ham=(f,ten)=>{const s=rd(f),n=acorn.parse(s,{ecmaVersion:'latest'}).body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===ten);if(!n)throw new Error(`ghep-hoc: ${f} không còn hàm ${ten}`);return s.slice(n.start,n.end)};
const DUNG=[ham('online.js','qzNum'),ham('ui.js','optClass'),ham('ui.js','prettyMath')].join('\n');
const HEAD=rd('head.html'),MAU=HEAD.match(/:root \{[\s\S]*?\n\}\n:root\[data-theme="dark"\] \{[\s\S]*?\n\}/)[0],
  KH=HEAD.split('\n').filter(l=>/^\.(hw|fr|ol|ig|vc|rt|hz|figure)\b/.test(l)).join('\n').replace('border-bottom:1px solid #000','border-bottom:1px solid currentColor');
const PHONG=HEAD.match(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/)[0];
const V=f=>'?v='+crypto.createHash('sha1').update(fs.readFileSync(path.join(GOC,f))).digest('hex').slice(0,8);
/* hình tĩnh */
const truc=(w,h,ox,oy)=>`<path d="M4 ${oy}H${w-6}M${ox} ${h-4}V8" stroke="var(--muted)" stroke-width="1.5"/><path d="M${w-4} ${oy}l-8 -4v8zM${ox} 4l-4 8h8z" fill="var(--muted)"/><g fill="currentColor" font-size="14" font-style="italic" font-family="Times New Roman,serif"><text x="${w-14}" y="${oy-8}">x</text><text x="${ox+9}" y="15">y</text></g>`;
const par=(ox,oy,ux,uy,a,b)=>{let d='';for(let i=0;i<=48;i++){const u=-b+2*b*i/48;d+=(i?'L':'M')+(ox+u*ux).toFixed(1)+' '+(oy-a*u*u*uy).toFixed(1)}return d};
const cham_=(x,y,s,dx,dy,c)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="var(--ok)"/><text x="${x+dx}" y="${y+dy}" text-anchor="${c||'middle'}" fill="currentColor" font-size="14">${s}</text>`;
const HINH={
  haiParabol:()=>`<div class="haip">${[1,-1].map(k=>{const oy=k>0?150:30;return`<figure style="margin:0"><svg viewBox="0 0 200 180" role="img" aria-label="Parabol khi a ${k>0?'dương, nằm trên':'âm, nằm dưới'} trục hoành">${truc(200,180,100,oy)}<path d="${par(100,oy,30,20,k*.9,2.55)}" fill="none" stroke="var(--accent)" stroke-width="3"/><path d="M52 ${oy-k*46}H148" stroke="var(--ok)" stroke-dasharray="5 4" stroke-width="1.5"/><circle cx="52" cy="${oy-k*46}" r="4.5" fill="var(--ok)"/><circle cx="148" cy="${oy-k*46}" r="4.5" fill="var(--ok)"/><text x="${k>0?112:88}" y="${oy+(k>0?18:-9)}" fill="currentColor" font-size="14" font-style="italic" text-anchor="middle">O</text></svg><figcaption><i>a</i> ${k>0?'> 0: phía trên <i>Ox</i>, <i>O</i> thấp nhất':'< 0: phía dưới <i>Ox</i>, <i>O</i> cao nhất'}</figcaption></figure>`}).join('')}</div>`,
  cong:()=>`<div class="cong"><svg viewBox="0 0 440 262" role="img" aria-label="Cổng parabol rộng 8 m, cao 4 m; xe tải rộng 4 m đi chính giữa">${truc(440,250,220,40)}<path d="M20 232H420" stroke="currentColor" stroke-width="2.5"/><path d="${par(220,40,45,48,-.25,4)}" fill="none" stroke="var(--accent)" stroke-width="4"/>
<rect x="130" y="97.6" width="180" height="134.4" fill="var(--accent-soft)" stroke="var(--muted)" stroke-width="1.5"/><text x="220" y="172" text-anchor="middle" fill="currentColor" font-size="14">Xe tải 4 m × 2,8 m</text><path d="M310 40V88" stroke="var(--pen)" stroke-width="2" stroke-dasharray="5 4"/>${cham_(310,88,'(2; −1)',12,2,'start')}${cham_(400,232,'(4; −4)',0,20)}${cham_(40,232,'(−4; −4)',0,20)}<text x="207" y="33" fill="currentColor" font-size="14" font-style="italic">O</text></svg></div>`,
};
const SIM={parabol:`<p class="dan">Kéo hệ số <i>a</i> và điểm M, xem công thức với hình thay đổi cùng lúc. Có thể chạm thẳng vào hình để dời M.</p>
<div class="mp"><svg id="sim" viewBox="0 0 350 430" role="img" aria-label="Đồ thị hàm số y = ax² thay đổi theo hệ số a"></svg><div class="dk">
<label for="simA"><span>Hệ số <i>a</i> = <output id="oA"></output></span><input type="range" id="simA" min="-3" max="3" step="0.25"></label>
<label for="simX"><span>Hoành độ của M: <i>x</i> = <output id="oX"></output></span><input type="range" id="simX" min="-6" max="6" step="0.5"></label>
<p class="tinh" id="simT" aria-live="polite"></p><p>Để ý: <i>a</i> càng gần 0, parabol càng mở rộng.</p>
<div class="tt"><b>Thử thách</b><ol id="simTT"></ol><button type="button" class="nut phu" id="simMoi">Đổi thử thách</button></div></div></div>`};
const MD={NB:'Nhận biết',TH:'Thông hiểu',VD:'Vận dụng',VDC:'Vận dụng cao'},THU=['NB','TH','VD','VDC'];
const loai=id=>['nlc','ds','tln'].find(k=>T[k][id]),boThe=s=>s.replace(/<[^>]+>/g,'');
function dung(B){
  const loi=[],co=new Set(B.dang.flatMap(d=>d.ids));
  for(const id of co){const k=loai(id);if(!k)loi.push(`không có dạng chấm máy ${id}`);else if(!(T[k][id].les||[]).includes(B.bai)||(T[k][id].g||8)!==B.lop)loi.push(`${id} không thuộc bài ${B.bai}`)}
  for(const k of ['nlc','ds','tln'])for(const id in T[k]){const t=T[k][id];if((t.g||8)===B.lop&&!t.ext&&(t.les||[]).length&&Math.max(...t.les)===B.bai&&!co.has(id))loi.push(`dạng ${id} chưa xếp vào nhóm nào`)}
  B.lyThuyet.forEach(p=>{if(!(p.hoi.d<p.hoi.o.length))loi.push('câu hỏi nhanh thiếu đáp án: '+boThe(p.t))});
  if(loi.length)throw new Error(`Bài ${B.lop}-${B.bai}: `+loi.join('; '));
  const ten=LESSON_TITLES[B.lop][B.bai],L=wsLessons(B.lop).filter(l=>l.n<100),chs=[...new Set(L.map(l=>l.ch))],goc=XEM?'':'../../';
  const muc=d=>{const m=[...new Set(d.ids.map(id=>T[loai(id)][id].lv))].sort((a,b)=>THU.indexOf(a)-THU.indexOf(b));return m.map((x,i)=>i?MD[x].toLowerCase():MD[x]).join(', ')};
  const D={mon:B.mon,lop:B.lop,bai:B.bai,kho:[`mon/${B.mon}.js`,`lop/${B.lop}.js`].map(f=>goc+f+(XEM?'':V(f))),hoi:B.lyThuyet.map(p=>({d:p.hoi.d,g:p.hoi.g})),dang:B.dang.map(d=>d.ids),tenDang:B.dang.map(d=>d.t),tu:B.tuLuyen};
  const thu=`Bài ${B.bai}. ${ten}`;
  return`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>${thu} – Toán ${B.lop}</title>
<meta name="description" content="Toán ${B.lop}, bài ${B.bai}: ${B.moTa}">
${XEM?`<meta name="claude:search" content="Bài học mẫu Toán ${B.lop}, bài ${B.bai}: ${B.moTa} Trang học và ôn tập cho học sinh.">`:''}<meta name="viewport" content="width=device-width,initial-scale=1">
${PHONG}
<style>
${MAU}
${rd('hoc/hoc.css')}${KH}
</style>
<script>try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}</script>
</head>
<body>
<header class="dau"><a href="${XEM?'#mo':goc}">Xưởng đề Toán</a><a class="ve" href="${XEM?'#mo':goc+'?tuluyen=1'}">Tự luyện</a></header>
<div class="khung">
<nav class="muc" aria-label="Mục lục Toán ${B.lop}"><button type="button" class="mucnut" aria-expanded="false">Mục lục Toán ${B.lop}</button><h2>Toán ${B.lop}</h2>
${chs.map(c=>`<details${c===B.ch?' open':''}><summary>Chương ${ROM[c]}. ${WS_CH_NAMES[B.lop][c]||''}</summary><ol>${L.filter(l=>l.ch===c).map(l=>`<li${l.n===B.bai?' aria-current="page"':''}>Bài ${l.n}. ${l.title}</li>`).join('')}</ol></details>`).join('')}</nav>
<main>
<div class="mo" id="mo"><p class="cap">Toán ${B.lop} · Chương ${ROM[B.ch]} · Bài ${B.bai}</p><h1>${ten}</h1><ul>${B.mucTieu.map(m=>`<li>${m}</li>`).join('')}</ul></div>
<nav class="buoc" aria-label="Các phần của bài"><a href="#ly">Lý thuyết</a>${B.sim?'<a href="#mp">Mô phỏng</a>':''}<a href="#dg">Dạng bài</a><a href="#tu">Tự luyện</a></nav>
<section class="phan" id="ly"><h2>Lý thuyết trọng tâm</h2><p class="dan">Đọc từng ý rồi trả lời một câu hỏi nhanh để chắc là đã hiểu.</p>
${B.lyThuyet.map(p=>`<div class="lt"><h3>${p.t}</h3>${p.h}${p.hinh?HINH[p.hinh]():''}${p.saiHay?`<div class="sai"><b>Hay sai:</b> ${p.saiHay}</div>`:''}<div class="hoi"><p><b>Hỏi nhanh.</b> ${p.hoi.q}</p><div class="da">${p.hoi.o.map(o=>`<button type="button">${o}</button>`).join('')}</div><p class="kq" role="status"></p></div></div>`).join('\n')}
<div class="lt"><h3>Nhớ nhanh trước khi kiểm tra</h3><table class="nho">${B.nhoNhanh.map(([p,q])=>`<tr><th scope="row">${p}</th><td>${q}</td></tr>`).join('')}</table></div></section>
${B.sim?`<section class="phan" id="mp"><h2>Mô phỏng</h2>${SIM[B.sim]}</section>`:''}
<section class="phan" id="dg"><h2>Các dạng bài và cách giải</h2><p class="dan">Mỗi dạng có cách nhận ra, các bước giải, một ví dụ mẫu và câu luyện chấm ngay.</p>
${B.dang.map((d,i)=>`<details class="dg" id="dg${i}"${i?'':' open'}><summary><span>Dạng ${i+1}. ${d.t}</span><span class="mucdo">${muc(d)}</span></summary><div class="ruot">
<div><h4>Nhận ra dạng này</h4><p>${d.nhan}</p></div><div><h4>Cách giải</h4><ol>${d.cach.map(c=>`<li>${c}</li>`).join('')}</ol></div>
<div class="vd"><h4>Ví dụ mẫu</h4><p>${d.vd.de}</p>${d.vd.hinh?HINH[d.vd.hinh]():''}<ol class="bg">${d.vd.giai.map(g=>`<li>${g}</li>`).join('')}</ol><div class="hang"><button type="button" class="nut phu mo-buoc" hidden>Xem bước giải đầu tiên</button></div></div>
<div class="sai" style="margin:0"><b>Hay sai:</b> ${d.sai}</div><div><button type="button" class="nut bat">Luyện dạng này</button><div class="luyen"></div></div></div></details>`).join('\n')}</section>
<section class="phan" id="tu"><h2>Tự luyện và chấm điểm</h2><p class="dan">${B.tuLuyen.so} câu trải đều các dạng của bài. Nộp bài là có điểm và lời giải từng câu; mỗi lần đặt lại là một bộ câu mới.</p><button type="button" class="nut" id="tuBat">Bắt đầu làm bài</button><div id="tuBox"></div></section>
</main></div>
<script>const HOC=${JSON.stringify(D).replace(/</g,'\\u003c')};
${DUNG}
${rd('hoc/hoc.js')}${B.sim?rd(`hoc/sim-${B.sim}.js`):''}</script>
</body></html>
`;}
const F=fs.readdirSync(path.join(SRC,'hoc')).filter(f=>/-bai-\d+\.js$/.test(f));
for(const f of F){const B=require(path.join(SRC,'hoc',f)),h=dung(B);
  const ra=XEM?path.join(XEM,'index.html'):path.join(GOC,'hoc',`${B.mon}-${B.lop}`,`bai-${B.bai}.html`);
  fs.mkdirSync(path.dirname(ra),{recursive:true});fs.writeFileSync(ra,h);
  if(XEM)for(const k of [`mon/${B.mon}.js`,`lop/${B.lop}.js`]){fs.mkdirSync(path.join(XEM,path.dirname(k)),{recursive:true});fs.copyFileSync(path.join(GOC,k),path.join(XEM,k))}
  console.log('bài học',path.relative(GOC,ra),Math.round(h.length/1024)+' KB')}
