/* Trang bài học: câu hỏi nhanh, mô phỏng, luyện từng dạng, tự luyện chấm ngay.
   Ngân hàng câu hỏi (mon/toan.js, lop/<lớp>.js) chỉ tải khi học sinh tới phần cần dùng.
   Hàm chấm số, xếp phương án, viết kí hiệu lấy thẳng từ online.js, ui.js lúc dựng trang (tools/ghep-hoc.js). */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KHOA=`${HOC.mon}-${HOC.lop}-${HOC.bai}`,LV={NB:0,TH:1,VD:2,VDC:3};
/* ---- tiến độ: chỉ lưu trên máy học sinh ---- */
let TD={};try{TD=(JSON.parse(localStorage.getItem('xdt-hoc')||'{}')||{})[KHOA]||{}}catch(e){}
TD.ly=TD.ly||{};TD.dang=TD.dang||{};
const luu=()=>{try{const M=JSON.parse(localStorage.getItem('xdt-hoc')||'{}')||{};M[KHOA]=TD;localStorage.setItem('xdt-hoc',JSON.stringify(M))}catch(e){}veTD()};
function veTD(){
  const x={ly:HOC.hoi.every((_,i)=>TD.ly[i]),mp:!!TD.sim,dg:HOC.dang.every((_,i)=>TD.dang[i]),tu:(TD.best||0)>=8};
  for(const k in x)$(`.buoc a[href="#${k}"]`)?.classList.toggle('xong',x[k]);
  HOC.hoi.forEach((_,i)=>$(`.trong a[href="#ly${i}"]`).classList.toggle('xong',!!TD.ly[i]));
  HOC.dang.forEach((_,i)=>{$(`.trong a[href="#dg${i}"]`).classList.toggle('xong',!!TD.dang[i]);const e=$(`#dg${i} .mucdo`);e.dataset.g=e.dataset.g||e.textContent;e.textContent=e.dataset.g+(TD.dang[i]?' · đã đạt':'')});
}
/* đếm lượt (GoatCounter, không cookie, không gửi bài làm): hoc-luyen/9-bai18, hoc-nop/9-bai18, hoc-doi-cau/9-bai18; Vật lí: hoc-luyen/ly-10-bai9 */
const daDem=new Set(),dem1=n=>{if(daDem.has(n))return;daDem.add(n);try{window.goatcounter.count({path:`${n}/${HOC.mon==='toan'?'':HOC.mon+'-'}${HOC.lop}-bai${HOC.bai}`,title:n,event:true})}catch(e){}};
/* ---- tải ngân hàng câu hỏi ---- */
const BE_=typeof BE==='object'?BE:null,DOC_=typeof DOC==='object'?DOC:null;   /* BE: Toán lớp 1, 2 (hoc/be.js) và lớp 3 – 5 (hoc/ve.js, chỉ có BE.hinh); DOC: lớp 1, 2 */
let nap=null;
const taiJS=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error(u));document.head.append(s)});
const napKho=()=>nap=nap||HOC.kho.reduce((p,u)=>p.then(()=>taiJS(u)),Promise.resolve()).then(themCau).then(()=>{if(BE_&&BE_.ic&&typeof thIco==='function')thIco=(k,x,y)=>BE_.ic(k,x,y,30)}).catch(e=>{nap=null;throw e});
const LOI='<p class="sai">Chưa tải được câu hỏi. Em kiểm tra mạng rồi bấm lại nhé.</p>';
const daGap=new Set();
function sinh(kind,id){
  const t=T[kind][id];let q;
  for(let k=0;k<12;k++){q=t.gen(new RNG(`hoc|${id}|${Math.random()}`));if(!daGap.has(q.stem+JSON.stringify(q.opts||q.items||'')))break}
  if(HOC.giai)q.giai=buocGiai(q,HOC.giai[id]);
  daGap.add(q.stem+JSON.stringify(q.opts||q.items||''));
  if(BE_)try{q.be=BE_.hinh({de:q.stem,giai:q.giai||[q.sol],lop:HOC.lop,bai:HOC.bai,ma:id,dap:q.opts?q.opts[q.ans]:q.ans});   /* Toán lớp 1 – 5: hình minh hoạ của câu */
    const L=BE_.bieuTuong&&q.opts&&!/<svg/.test(q.stem+q.opts)?q.opts.map(o=>BE_.bieuTuong(BE_.chu(o))):[];if(L.length&&L.every(Boolean)&&new Set(L).size>1)q.opts=q.opts.map((o,i)=>BE_.nho(L[i])+o)}catch(e){}
  return{kind,id,q,lv:t.lv,a:kind==='ds'?[]:null,xong:false};
}
const loai=id=>['nlc','ds','tln'].find(k=>T[k][id]);
/* ---- chấm: thang điểm câu đúng – sai như đề thi (1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1) ---- */
function cham(c){
  if(c.kind==='nlc')return c.a===c.q.ans?1:0;
  if(c.kind==='ds')return[0,.1,.25,.5,1][c.q.items.filter((x,i)=>c.a[i]===x.truth).length];
  const v=qzNum(c.a),a=c.q.ans;if(!Number.isFinite(v))return 0;if(Math.abs(v-a)<1e-6*Math.max(1,Math.abs(a)))return 1;
  /* câu có π phải làm tròn: thay π ≈ 3,14 hay bấm nút π đều được */
  if(!HOC.pi||!HOC.pi.includes(c.id))return 0;const d=/hàng phần trăm/.test(c.q.stem)?.01:/hàng phần mười/.test(c.q.stem)?.1:1;return Math.abs(v-a*3.14/Math.PI)<=d*1.001?1:0;
}
const duLam=c=>c.kind==='ds'?c.q.items.every((_,i)=>c.a[i]!=null):c.a!=null&&String(c.a).trim()!=='';
const donVi=q=>q.unit?(/^[A-Za-zÀ-ỹ]/.test(q.unit)?' ':'')+q.unit:'';
/* lời giải trong ngân hàng viết ẩn x, y bằng chữ thường: cho nghiêng như trong đề */
const ngh=h=>{let t='';return String(h).split(/(<[^>]+>)/).map(s=>{if(s[0]==='<'){t=s;return s}return t==='<i>'?s:s.replace(/(?<![\p{L}&])[xy](?!\p{L})/gu,'<i>$&</i>')}).join('')};
function veCau(c,so){
  const q=c.q,k=c.xong,d=k?cham(c):0,tt=k?(d===1?'Đúng':d>0?`Đúng ${q.items.filter((x,i)=>c.a[i]===x.truth).length}/4 ý`:duLam(c)?'Chưa đúng':'Bỏ trống'):'';
  const tl=c.cua!=null,coH=q.be&&q.be.truoc,nd=DOC_?DOC_.nut('cau'):'';
  let h=`<div class="so">${so}${nd}<span>${tt}</span></div><div class="de">${q.stem}</div>`;
  if(coH)h+=tl&&!k&&!c.xem?'<div class="xemh"><button type="button" class="nut phu" data-xem>Xem hình gợi ý</button></div>':q.be.truoc;
  if(c.kind==='nlc')h+=`<div class="pa ${optClass(q.opts)}">${q.opts.map((o,j)=>`<button type="button" data-a="${j}" aria-pressed="${c.a===j}" class="${k?(j===q.ans?'key':c.a===j?'wr':''):c.a===j?'on':''}"${k?' disabled':''}><b>${'ABCD'[j]}</b><span>${o}</span></button>`).join('')}</div>`;
  if(c.kind==='ds')h+=q.items.map((x,j)=>`<div class="y"><div><b>${'abcd'[j]})</b> ${x.text}</div><div class="dsn">${[true,false].map(v=>`<button type="button" data-j="${j}" data-v="${v?1:0}" aria-pressed="${c.a[j]===v}" class="${c.a[j]===v?'on ':''}${k&&x.truth===v?'key':''}"${k?' disabled':''}>${v?'Đúng':'Sai'}</button>`).join('')}</div>${k?`<div class="ly">${ngh(x.why)}</div>`:''}</div>`).join('');
  if(c.kind==='tln')h+=`<div class="tln"><label for="${c.ma}">Đáp số</label><input id="${c.ma}" type="text" inputmode="decimal" autocomplete="off"${k?' disabled':''}>${q.unit?`<span>${donVi(q).trim()}</span>`:''}${k||HOC.mon==='toan'&&HOC.lop<=5?'':'<button type="button" data-dau aria-label="Đổi dấu đáp số">±</button>'}</div>`;
  if(k&&c.kind!=='ds')h+=`<div class="giai">${DOC_?DOC_.nut('giai'):''}<b>Lời giải.</b> ${c.kind==='tln'?`Đáp số: <b>${fmtAns(q.ans)}${donVi(q)}</b>. `:`Chọn <b>${'ABCD'[q.ans]}</b>. `}${q.giai?`<ol>${q.giai.map(g=>`<li>${ngh(g)}</li>`).join('')}</ol>`:`<div class="lg">${ngh(q.sol)}</div>`}${q.be?q.be.sau:''}${HOC.pi&&HOC.pi.includes(c.id)?'<p>Thay π ≈ 3,14 thì kết quả lệch một chút, máy vẫn tính đúng.</p>':''}${c.cua!=null&&d<1?`<p><a href="#dg${c.cua}">Xem cách giải dạng này</a></p>`:''}</div>`;
  return prettyMath(h).replace(/\((\d+)\)(?=²|<sup>)/g,'$1');   /* (2)² viết gọn thành 2² */
}
let dem=0;
function theCau(c,so,nut){   /* thẻ câu hỏi, tự vẽ lại khi trả lời */
  c.ma='o'+(++dem);const el=document.createElement('section');el.className='cau';
  const ve=()=>{el.innerHTML=veCau(c,so);el.classList.toggle('d',c.xong&&cham(c)===1);el.classList.toggle('s',c.xong&&cham(c)<1);const i=$('input',el);if(i&&c.a!=null)i.value=c.a;if(nut){const n=nut(c,ve),g=$('.giai',el);g?g.before(n):el.append(n)}};   /* nút đứng trên lời giải để bấm tiếp không phải tìm nút */
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||c.xong||b.classList.contains('doc'))return;
    if('xem' in b.dataset){c.xem=true;ve();return}
    const giu=s=>{ve();$(s,el)?.focus({preventScroll:true})};
    if(b.dataset.a){c.a=+b.dataset.a;giu(`[data-a="${b.dataset.a}"]`)}
    else if(b.dataset.j){c.a[+b.dataset.j]=b.dataset.v==='1';giu(`[data-j="${b.dataset.j}"][data-v="${b.dataset.v}"]`)}
    else if('dau' in b.dataset){const i=$('input',el);i.value=/^[-−]/.test(i.value)?i.value.slice(1):'-'+i.value;c.a=i.value;i.focus()}
    el.dispatchEvent(new Event('tra-loi',{bubbles:true}))});
  el.addEventListener('input',e=>{c.a=e.target.value;el.dispatchEvent(new Event('tra-loi',{bubbles:true}))});
  c.ve=ve;ve();return el;
}
if(DOC_)document.addEventListener('click',e=>{if(e.target.closest('.doc'))dem1('hoc-doc')},true);
/* ---- câu hỏi nhanh trong phần lý thuyết ---- */
$$('.hoi').forEach((h,i)=>h.addEventListener('click',e=>{const b=e.target.closest('.da button');if(!b)return;
  const j=[...b.parentNode.children].indexOf(b),D=HOC.hoi[i],kq=$('.kq',h);
  $$('.da button',h).forEach((x,k)=>x.className=k===j?(j===D.d?'dung':'lech'):'');
  kq.innerHTML=j===D.d?`<b>Đúng.</b> ${D.g}`:'Chưa đúng, em đọc lại phần trên rồi chọn lại.';
  if(j===D.d){TD.ly[i]=1;luu()}}));
/* ---- bước giải ví dụ: mở từng bước ---- */
$$('.vd').forEach(v=>{const L=$$('.bg li',v),b=$('.mo-buoc',v);let n=0;L.forEach(l=>l.hidden=true);b.parentNode.hidden=false;
  b.onclick=()=>{L[n++].hidden=false;b.textContent=`Xem bước tiếp theo (${n}/${L.length})`;b.parentNode.hidden=n>=L.length}});
/* ---- luyện từng dạng: đúng 2 câu liên tiếp là đạt ---- */
HOC.dang.forEach((ids,i)=>{const box=$(`#dg${i} .luyen`),b=$(`#dg${i} .bat`);let lien=0,k=Math.floor(Math.random()*ids.length);
  const moi=async()=>{try{await napKho()}catch(e){box.innerHTML=LOI;return}
    const id=ids[k++%ids.length],c=sinh(loai(id),id);b.hidden=true;box.innerHTML='';
    box.append(theCau(c,'Luyện dạng này',(c,ve)=>{const d=document.createElement('div');d.className='hang';
      const n=document.createElement('button');n.type='button';n.className='nut'+(c.xong?' phu':'');n.textContent=c.xong?'Đổi câu mới':'Kiểm tra';
      n.onclick=()=>{if(c.xong){moi();return}if(!duLam(c)){$('.nhac',d).textContent=c.kind==='ds'?'Em trả lời đủ bốn ý rồi bấm kiểm tra.':'Em trả lời rồi bấm kiểm tra.';return}c.xong=true;lien=cham(c)===1?lien+1:0;ve();if(lien>=2&&!TD.dang[i]){TD.dang[i]=1;luu()}};
      d.append(n);const s=document.createElement('p');s.className='nhac';d.append(s);if(c.xong)s.textContent=lien>=2?'Em đã nắm được dạng này.':lien===1?'Đúng thêm một câu nữa là đạt dạng này.':'Xem lại cách giải rồi thử câu mới nhé.';return d}))};
  b.onclick=()=>{dem1('hoc-luyen');moi()}});
/* ---- tự luyện cả bài ---- */
const TL=$('#tuBox');let DE=[];
function chonDe(){
  const cua=id=>HOC.dang.findIndex(d=>d.includes(id)),R=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]),dung=HOC.dang.map(()=>0),D=[];
  for(const k of ['ds','tln','nlc']){const co=HOC.dang.flat().filter(id=>T[k][id]);let L=R(co);
    for(let n=0;n<HOC.tu[k]&&co.length;n++){if(!L.length)L=R(co);   /* hết dạng thì lấy lại, số khác */
      L.sort((p,q)=>dung[cua(p)]-dung[cua(q)]);const id=L.shift();dung[cua(id)]++;const c=sinh(k,id);c.cua=cua(id);D.push(c)}}   /* rải đều các dạng của bài */
  const tt={nlc:0,ds:1,tln:2};return D.sort((p,q)=>tt[p.kind]-tt[q.kind]||LV[p.lv]-LV[q.lv]);
}
async function deMoi(ds){
  try{await napKho()}catch(e){TL.innerHTML=LOI;$('#tuBat').hidden=false;return}
  $('#tuBat').hidden=true;DE=ds||chonDe();veDe();
}
const oTu=$('.trong ol[data-cho=tu]'),dem2=$('#tuDem');
function veDe(){
  TL.innerHTML='<div id="tuDiem" role="status"></div>';DE.forEach((c,i)=>{const e=theCau(c,'Câu '+(i+1));e.id='cau'+i;TL.append(e)});
  oTu.innerHTML=DE.map((_,i)=>`<li><a href="#cau${i}" aria-label="Câu ${i+1}"><b>${i+1}</b></a></li>`).join('');
  const h=document.createElement('div');h.className='hang';h.id='tuNut';h.innerHTML='<button type="button" class="nut" id="nop">Nộp bài</button><button type="button" class="nut phu" id="lai">Đặt lại, đổi câu mới</button><p class="nhac" role="status"></p>';TL.append(h);
  $('#nop').onclick=nop;$('#lai').onclick=()=>{dem1('hoc-doi-cau');deMoi()};demCau();hien('tu',dg,0);
}
let nhac=false;
function demCau(){nhac=false;$('#tuNut .nhac').textContent='';dem2.innerHTML=`<span>Đã trả lời </span>${DE.filter(duLam).length}/${DE.length}<span> câu</span>`;$$('a',oTu).forEach((a,i)=>a.classList.toggle('lam',duLam(DE[i])))}
TL.addEventListener('tra-loi',demCau);
function nop(){
  const thieu=DE.map((c,i)=>duLam(c)?0:i+1).filter(Boolean);
  if(thieu.length&&!nhac){nhac=true;$('#tuNut .nhac').textContent=`Em chưa làm xong câu ${thieu.join(', ')}. Bấm Nộp bài lần nữa nếu vẫn muốn nộp.`;return}
  dem1('hoc-nop');DE.forEach(c=>{c.xong=true;c.ve()});const s=DE.reduce((t,c)=>t+cham(c),0),d=Math.round(s/DE.length*100)/10;
  TD.best=Math.max(TD.best||0,d);TD.n=(TD.n||0)+1;luu();
  const theo=HOC.dang.map((ids,i)=>{const L=DE.filter(c=>ids.includes(c.id));return{i,n:L.length,ok:L.filter(c=>cham(c)===1).length}}).filter(x=>x.n),yeu=theo.filter(x=>x.ok<x.n);
  $('#tuDiem').innerHTML=`<div class="diem"><div class="to">${String(d).replace('.',',')}<small>/10</small></div><div><b>${d>=8?'Em nắm chắc bài này.':d>=5?'Gần được rồi, còn vài chỗ cần xem lại.':'Em nên học lại cách giải trước khi làm đề mới.'}</b><ul>${theo.map(x=>`<li><span>${HOC.tenDang[x.i]}</span><span>${x.ok}/${x.n} câu${x.ok<x.n?` · <a href="#dg${x.i}">học lại</a>`:''}</span></li>`).join('')}</ul></div></div>`;
  $$('a',oTu).forEach((a,i)=>a.className=cham(DE[i])===1?'xong':'lech');dem2.innerHTML=`${DE.filter(c=>cham(c)===1).length}/${DE.length}<span> câu đúng</span>`;
  $('#nop').hidden=true;$('#tuNut .nhac').textContent=`Điểm cao nhất của em ở bài này: ${String(TD.best).replace('.',',')}. Kết quả chỉ lưu trên máy này.`;$('#lai').className='nut';
  if(yeu.length){const b=document.createElement('button');b.type='button';b.className='nut phu';b.id='laiSai';b.textContent='Chỉ làm lại dạng sai, số khác';b.onclick=()=>deMoi(DE.filter(c=>cham(c)<1).map(c=>Object.assign(sinh(c.kind,c.id),{cua:c.cua})));$('#lai').after(b)}
  $('#tuDiem').append($('#tuNut'));hien('tu',dg,0);   /* điểm và nút làm tiếp ở đầu, lời giải từng câu ở dưới */
}
$('#tuBat').onclick=()=>deMoi();
/* ---- mỗi lần chỉ hiện một phần (và một dạng); thanh trên, cột trái đứng yên; quay lại phần nào thì về đúng chỗ đang đọc ---- */
const PH=$$('.phan').map(e=>e.id),CHO={},TEN={ly:'Trong phần này',dg:'Các dạng',tu:'Câu hỏi'};let ph='',dg=0;
const noi=()=>ph==='dg'?'dg'+dg:ph,cuon=y=>scrollTo({top:y,behavior:'instant'});
function hien(p,d=dg,y){
  if(ph)CHO[noi()]=scrollY;ph=p;dg=d;
  PH.forEach(k=>$('#'+k).hidden=k!==p);$$('.dg').forEach((e,i)=>e.hidden=i!==d);
  $$('.buoc a').forEach(a=>a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  const co=TEN[p]&&(p!=='tu'||DE.length>0);$('.trong').hidden=!co;$('.trong h2').textContent=TEN[p]||'';$$('.trong ol').forEach(o=>o.hidden=o.dataset.cho!==p);dem2.hidden=p!=='tu';
  cuon(y??CHO[noi()]??0);soi();try{history.replaceState(null,'','#'+noi())}catch(e){}
}
/* đánh dấu ý, dạng, câu đang xem ở cột trái */
let khoa=null;
function soi(){
  const A=$$(`.trong ol[data-cho="${ph}"] a`);if(!A.length)return;let k=0;
  if(ph==='dg')k=dg;else if(khoa!=null)k=khoa;
  else{const y=(parseFloat(getComputedStyle($(A[0].getAttribute('href'))).scrollMarginTop)||0)+innerHeight*.2;A.forEach((a,i)=>{if($(a.getAttribute('href')).getBoundingClientRect().top<y)k=i})}
  if(A[k].hasAttribute('aria-current'))return;
  A.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  const B=$('.ben'),q=A[k].getBoundingClientRect(),w=B.getBoundingClientRect();if(w.height){if(q.bottom>w.bottom)B.scrollTop+=q.bottom-w.bottom+8;else if(q.top<w.top)B.scrollTop-=w.top-q.top+8}   /* màn thấp: mục đang xem luôn nằm trong cột trái */
}
addEventListener('scroll',soi,{passive:true});for(const t of ['wheel','touchmove','keydown'])addEventListener(t,()=>{khoa=null},{passive:true});
function toi(h){
  const m=/^#(ly|dg|cau)(\d+)$/.exec(h);khoa=null;
  if(PH.includes(h.slice(1))){hien(h.slice(1));return true}
  if(!m||!$(h))return false;
  if(m[1]==='dg'){hien('dg',+m[2]);return true}
  hien(m[1]==='ly'?'ly':'tu');khoa=+m[2];$(h).scrollIntoView({behavior:'instant'});soi();return true;
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&toi(a.getAttribute('href')))e.preventDefault()});
addEventListener('hashchange',()=>toi(location.hash));
const nutBai=$('.mucnut'),mucBai=$('.muc'),dongMuc=v=>{mucBai.classList.toggle('mo-ra',v);nutBai.setAttribute('aria-expanded',v)};
nutBai.onclick=()=>dongMuc(!mucBai.classList.contains('mo-ra'));
document.addEventListener('click',e=>{if(!e.target.closest('.muc,.mucnut'))dongMuc(false)});addEventListener('keydown',e=>{if(e.key==='Escape')dongMuc(false)});
addEventListener('sim-dat',()=>{if(!TD.sim){TD.sim=1;luu()}});
veTD();try{history.scrollRestoration='manual'}catch(e){}
if(!toi(location.hash))hien('ly',0,0);
}
