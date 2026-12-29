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
  HOC.dang.forEach((_,i)=>{const e=$(`#dg${i} .mucdo`);if(e){e.dataset.g=e.dataset.g||e.textContent;e.textContent=e.dataset.g+(TD.dang[i]?' · đã đạt':'')}});
}
/* đếm lượt (GoatCounter, không cookie, không gửi bài làm): hoc-luyen/9-bai18, hoc-nop/9-bai18, hoc-doi-cau/9-bai18 */
const daDem=new Set(),dem1=n=>{if(daDem.has(n))return;daDem.add(n);try{window.goatcounter.count({path:`${n}/${HOC.lop}-bai${HOC.bai}`,title:n,event:true})}catch(e){}};
/* ---- tải ngân hàng câu hỏi ---- */
let nap=null;
const taiJS=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error(u));document.head.append(s)});
const napKho=()=>nap=nap||HOC.kho.reduce((p,u)=>p.then(()=>taiJS(u)),Promise.resolve()).then(themCau).catch(e=>{nap=null;throw e});
const LOI='<p class="sai">Chưa tải được câu hỏi. Em kiểm tra mạng rồi bấm lại nhé.</p>';
const daGap=new Set();
function sinh(kind,id){
  const t=T[kind][id];let q;
  for(let k=0;k<12;k++){q=t.gen(new RNG(`hoc|${id}|${Math.random()}`));if(!daGap.has(q.stem+JSON.stringify(q.opts||q.items||'')))break}
  daGap.add(q.stem+JSON.stringify(q.opts||q.items||''));
  return{kind,id,q,lv:t.lv,a:kind==='ds'?[]:null,xong:false};
}
const loai=id=>['nlc','ds','tln'].find(k=>T[k][id]);
/* ---- chấm: thang điểm câu đúng – sai như đề thi (1 ý 0,1; 2 ý 0,25; 3 ý 0,5; 4 ý 1) ---- */
function cham(c){
  if(c.kind==='nlc')return c.a===c.q.ans?1:0;
  if(c.kind==='ds')return[0,.1,.25,.5,1][c.q.items.filter((x,i)=>c.a[i]===x.truth).length];
  const v=qzNum(c.a);return Number.isFinite(v)&&Math.abs(v-c.q.ans)<1e-6*Math.max(1,Math.abs(c.q.ans))?1:0;
}
const duLam=c=>c.kind==='ds'?c.q.items.every((_,i)=>c.a[i]!=null):c.a!=null&&String(c.a).trim()!=='';
const donVi=q=>q.unit?(/^[A-Za-zÀ-ỹ]/.test(q.unit)?' ':'')+q.unit:'';
/* lời giải trong ngân hàng viết ẩn x, y bằng chữ thường: cho nghiêng như trong đề */
const ngh=h=>{let t='';return String(h).split(/(<[^>]+>)/).map(s=>{if(s[0]==='<'){t=s;return s}return t==='<i>'?s:s.replace(/(?<![\p{L}&])[xy](?!\p{L})/gu,'<i>$&</i>')}).join('')};
function veCau(c,so){
  const q=c.q,k=c.xong,d=k?cham(c):0,tt=k?(d===1?'Đúng':d>0?`Đúng ${q.items.filter((x,i)=>c.a[i]===x.truth).length}/4 ý`:duLam(c)?'Chưa đúng':'Bỏ trống'):'';
  let h=`<div class="so">${so}<span>${tt}</span></div><div>${q.stem}</div>`;
  if(c.kind==='nlc')h+=`<div class="pa ${optClass(q.opts)}">${q.opts.map((o,j)=>`<button type="button" data-a="${j}" aria-pressed="${c.a===j}" class="${k?(j===q.ans?'key':c.a===j?'wr':''):c.a===j?'on':''}"${k?' disabled':''}><b>${'ABCD'[j]}</b><span>${o}</span></button>`).join('')}</div>`;
  if(c.kind==='ds')h+=q.items.map((x,j)=>`<div class="y"><div><b>${'abcd'[j]})</b> ${x.text}</div><div class="dsn">${[true,false].map(v=>`<button type="button" data-j="${j}" data-v="${v?1:0}" aria-pressed="${c.a[j]===v}" class="${c.a[j]===v?'on ':''}${k&&x.truth===v?'key':''}"${k?' disabled':''}>${v?'Đúng':'Sai'}</button>`).join('')}</div>${k?`<div class="ly">${ngh(x.why)}</div>`:''}</div>`).join('');
  if(c.kind==='tln')h+=`<div class="tln"><label for="${c.ma}">Đáp số</label><input id="${c.ma}" type="text" inputmode="decimal" autocomplete="off"${k?' disabled':''}>${q.unit?`<span>${donVi(q).trim()}</span>`:''}${k?'':'<button type="button" data-dau aria-label="Đổi dấu đáp số">±</button>'}</div>`;
  if(k&&c.kind!=='ds')h+=`<div class="giai"><b>Lời giải.</b> ${c.kind==='tln'?`Đáp số: <b>${fmtAns(q.ans)}${donVi(q)}</b>. `:`Chọn <b>${'ABCD'[q.ans]}</b>. `}${q.giai?`<ol>${q.giai.map(g=>`<li>${ngh(g)}</li>`).join('')}</ol>`:ngh(q.sol)}${c.cua!=null&&d<1?`<p><a href="#dg${c.cua}">Xem cách giải dạng này</a></p>`:''}</div>`;
  return prettyMath(h).replace(/\((\d+)\)(?=²|<sup>)/g,'$1');   /* (2)² viết gọn thành 2² */
}
let dem=0;
function theCau(c,so,nut){   /* thẻ câu hỏi, tự vẽ lại khi trả lời */
  c.ma='o'+(++dem);const el=document.createElement('section');el.className='cau';
  const ve=()=>{el.innerHTML=veCau(c,so);el.classList.toggle('d',c.xong&&cham(c)===1);el.classList.toggle('s',c.xong&&cham(c)<1);const i=$('input',el);if(i&&c.a!=null)i.value=c.a;if(nut)el.append(nut(c,ve))};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||c.xong)return;
    const giu=s=>{ve();$(s,el)?.focus({preventScroll:true})};
    if(b.dataset.a){c.a=+b.dataset.a;giu(`[data-a="${b.dataset.a}"]`)}
    else if(b.dataset.j){c.a[+b.dataset.j]=b.dataset.v==='1';giu(`[data-j="${b.dataset.j}"][data-v="${b.dataset.v}"]`)}
    else if('dau' in b.dataset){const i=$('input',el);i.value=/^[-−]/.test(i.value)?i.value.slice(1):'-'+i.value;c.a=i.value;i.focus()}
    el.dispatchEvent(new Event('tra-loi',{bubbles:true}))});
  el.addEventListener('input',e=>{c.a=e.target.value;el.dispatchEvent(new Event('tra-loi',{bubbles:true}))});
  c.ve=ve;ve();return el;
}
/* ---- câu hỏi nhanh trong phần lý thuyết ---- */
$$('.hoi').forEach((h,i)=>h.addEventListener('click',e=>{const b=e.target.closest('.da button');if(!b)return;
  const j=[...b.parentNode.children].indexOf(b),D=HOC.hoi[i],kq=$('.kq',h);
  $$('.da button',h).forEach((x,k)=>x.className=k===j?(j===D.d?'dung':'lech'):'');
  kq.innerHTML=j===D.d?`<b>Đúng.</b> ${D.g}`:'Chưa đúng, em đọc lại phần trên rồi chọn lại.';
  if(j===D.d){TD.ly[i]=1;luu()}}));
/* ---- bước giải ví dụ: mở từng bước ---- */
$$('.vd').forEach(v=>{const L=$$('.bg li',v),b=$('.mo-buoc',v);let n=0;L.forEach(l=>l.hidden=true);b.hidden=false;
  b.onclick=()=>{L[n++].hidden=false;b.textContent=n<L.length?'Xem bước tiếp theo':'';b.hidden=n>=L.length}});
/* ---- luyện từng dạng: đúng 2 câu liên tiếp là đạt ---- */
HOC.dang.forEach((ids,i)=>{const box=$(`#dg${i} .luyen`),b=$(`#dg${i} .bat`);let lien=0,k=Math.floor(Math.random()*ids.length);
  const moi=async()=>{try{await napKho()}catch(e){box.innerHTML=LOI;return}
    const id=ids[k++%ids.length],c=sinh(loai(id),id);b.hidden=true;box.innerHTML='';
    box.append(theCau(c,'Luyện dạng này',(c,ve)=>{const d=document.createElement('div');d.className='hang';
      const n=document.createElement('button');n.type='button';n.className='nut'+(c.xong?' phu':'');n.textContent=c.xong?'Đổi câu mới':'Kiểm tra';
      n.onclick=()=>{if(c.xong){moi();return}if(!duLam(c))return;c.xong=true;lien=cham(c)===1?lien+1:0;ve();if(lien>=2&&!TD.dang[i]){TD.dang[i]=1;luu()}};
      d.append(n);if(c.xong){const s=document.createElement('p');s.style.alignSelf='center';s.textContent=lien>=2?'Em đã nắm được dạng này.':lien===1?'Đúng thêm một câu nữa là đạt dạng này.':'Xem lại phương pháp giải rồi thử câu mới nhé.';d.append(s)}return d}))};
  b.onclick=()=>{dem1('hoc-luyen');moi()}});
/* ---- tự luyện cả bài ---- */
const TL=$('#tuBox');let DE=[];
function chonDe(){
  const cua=id=>HOC.dang.findIndex(d=>d.includes(id)),R=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]),dung=HOC.dang.map(()=>0),D=[];
  for(const k of ['ds','tln','nlc']){const L=R(HOC.dang.flat().filter(id=>T[k][id]));
    for(let n=0;n<HOC.tu[k]&&L.length;n++){L.sort((p,q)=>dung[cua(p)]-dung[cua(q)]);const id=L.shift();dung[cua(id)]++;const c=sinh(k,id);c.cua=cua(id);D.push(c)}}   /* rải đều các dạng của bài */
  const tt={nlc:0,ds:1,tln:2};return D.sort((p,q)=>tt[p.kind]-tt[q.kind]||LV[p.lv]-LV[q.lv]);
}
async function deMoi(ds){
  try{await napKho()}catch(e){TL.innerHTML=LOI;$('#tuBat').hidden=false;return}
  $('#tuBat').hidden=true;DE=ds||chonDe();veDe();
}
function veDe(){
  TL.innerHTML='<div id="tuDiem" role="status"></div>';DE.forEach((c,i)=>TL.append(theCau(c,'Câu '+(i+1))));
  const h=document.createElement('div');h.className='hang';h.innerHTML='<button type="button" class="nut" id="nop">Nộp bài</button><button type="button" class="nut phu" id="lai">Đặt lại, đổi câu mới</button>';TL.append(h);
  const p=document.createElement('p');p.className='nho-chu';p.id='tuDem';TL.append(p);demCau();
  $('#nop').onclick=nop;$('#lai').onclick=()=>{dem1('hoc-doi-cau');deMoi();$('#tu').scrollIntoView()};
}
function demCau(){const p=$('#tuDem');if(p)p.textContent=`Đã trả lời ${DE.filter(duLam).length}/${DE.length} câu. Câu bỏ trống tính 0 điểm.`}
TL.addEventListener('tra-loi',demCau);
function nop(){
  dem1('hoc-nop');DE.forEach(c=>{c.xong=true;c.ve()});const s=DE.reduce((t,c)=>t+cham(c),0),d=Math.round(s/DE.length*100)/10;
  TD.best=Math.max(TD.best||0,d);TD.n=(TD.n||0)+1;luu();
  const theo=HOC.dang.map((ids,i)=>{const L=DE.filter(c=>ids.includes(c.id));return{i,n:L.length,ok:L.filter(c=>cham(c)===1).length}}).filter(x=>x.n),yeu=theo.filter(x=>x.ok<x.n);
  $('#tuDiem').innerHTML=`<div class="diem"><div class="to">${String(d).replace('.',',')}<small>/10</small></div><div><b>${d>=8?'Em nắm chắc bài này.':d>=5?'Gần được rồi, còn vài chỗ cần xem lại.':'Em nên học lại phương pháp giải trước khi làm đề mới.'}</b><ul>${theo.map(x=>`<li><span>${HOC.tenDang[x.i]}</span><span>${x.ok}/${x.n} câu${x.ok<x.n?` · <a href="#dg${x.i}">học lại</a>`:''}</span></li>`).join('')}</ul></div></div>`;
  $('#nop').hidden=true;$('#tuDem').textContent=`Điểm cao nhất của em ở bài này: ${String(TD.best).replace('.',',')}. Kết quả chỉ lưu trên máy này.`;$('#lai').className='nut';
  if(yeu.length){const b=document.createElement('button');b.type='button';b.className='nut phu';b.id='laiSai';b.textContent='Chỉ làm lại dạng sai, số khác';b.onclick=()=>{deMoi(DE.filter(c=>cham(c)<1).map(c=>Object.assign(sinh(c.kind,c.id),{cua:c.cua})));$('#tu').scrollIntoView()};$('#lai').after(b)}
  $('#tu').scrollIntoView();
}
$('#tuBat').onclick=()=>deMoi();
/* link tới một dạng thì mở dạng đó ra */
const moDang=()=>{const e=/^#dg\d+$/.test(location.hash)&&$(location.hash);if(e)e.open=true};addEventListener('hashchange',moDang);moDang();
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#dg"]');if(a&&$(a.getAttribute('href')).tagName==='DETAILS')$(a.getAttribute('href')).open=true});
/* thanh bước: đánh dấu phần đang xem */
const BUOC=$$('.buoc a'),danhDau=()=>{const y=innerHeight*.35;let k=0;BUOC.forEach((a,i)=>{if($(a.getAttribute('href')).getBoundingClientRect().top<y)k=i});BUOC.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',danhDau,{passive:true});danhDau();
$('.mucnut').onclick=e=>{const m=$('.muc');e.target.setAttribute('aria-expanded',m.classList.toggle('mo-ra'))};
addEventListener('sim-dat',()=>{if(!TD.sim){TD.sim=1;luu()}});
veTD();
}
