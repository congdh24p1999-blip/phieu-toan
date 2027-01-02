/* Toán tiền lớp 1: phần bấm của trang toan-tien-lop-1.html (danh sách bài → một bài: xem, chơi, phiếu in, cùng bố mẹ).
   Kết quả chỉ lưu trên máy (localStorage xdt-be5: {số bài: {tên phần: số sao}}). Giọng đọc là giọng tiếng Việt có sẵn của máy. */
const {BAI}=require('./bai.js'),K=require('./cau.js'),V=require('./ve.js'),F=require('./phieu.js'),HINH=require('./hinh.js');
const $=(s,g=document)=>g.querySelector(s),$$=(s,g=document)=>[...g.querySelectorAll(s)],KHOA='xdt-be5',NHANH=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---- biểu tượng ---- */
const vien=v=>v.replace(/fill="(#[0-9a-f]+)"/gi,'fill="#fff" stroke="#333" stroke-width=".7"');
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(HINH).map(([k,v])=>`<symbol id="b5-${k}" viewBox="0 0 32 32">${v}</symbol><symbol id="o5-${k}" viewBox="0 0 32 32">${vien(v)}</symbol>`).join('')}</defs></svg>`);
/* ---- lưu, đếm lượt ---- */
let LUU={};try{LUU=JSON.parse(localStorage.getItem(KHOA)||'{}')||{}}catch(e){}
const ghi=()=>{try{localStorage.setItem(KHOA,JSON.stringify(LUU))}catch(e){}};
const daDem=new Set(),dem=p=>{if(daDem.has(p))return;daDem.add(p);try{window.goatcounter.count({path:p,title:p.split('/')[0],event:true})}catch(e){}};
/* ---- tiếng ---- */
const S=window.speechSynthesis;let giong=null,tieng=true;try{tieng=localStorage.getItem('xdt-be5-tieng')!=='0'}catch(e){}
const tim=()=>{if(!S)return;const L=S.getVoices().filter(v=>/^vi/i.test(v.lang));giong=L.find(v=>/natural|online|google|linh|enhanced/i.test(v.name))||L[0]||null;if(giong||cho)document.documentElement.classList.toggle('khong-giong',!giong)};
let cho=!S;if(!S)document.documentElement.classList.add('khong-giong');tim();setTimeout(()=>{cho=true;tim()},1500);/* máy nạp giọng chậm: đợi rồi mới báo là không có giọng */
/* iPhone chỉ cho đọc sau lần chạm đầu tiên */
addEventListener('click',()=>{if(S&&giong&&tieng){const u=new SpeechSynthesisUtterance(' ');u.volume=0;S.speak(u)}},{once:true,capture:true});
if(S&&S.addEventListener)S.addEventListener('voiceschanged',tim);
let hen=0;const im=()=>{clearTimeout(hen);if(S)S.cancel()};
function doc(s,cham=0){im();if(!tieng||!giong||!s)return;hen=setTimeout(()=>{for(const x of String(s).split(/(?<=[.?!:])\s+/)){const u=new SpeechSynthesisUtterance(x);u.voice=giong;u.lang=giong.lang;u.rate=.88;S.speak(u)}},cham||40)}
let AC=null;const not=(L)=>{if(!tieng)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();L.forEach(([h,t],i)=>{const o=AC.createOscillator(),g=AC.createGain(),b=AC.currentTime+t;o.type='sine';o.frequency.value=h;g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(.16,b+.02);g.gain.exponentialRampToValueAtTime(.001,b+.3);o.connect(g).connect(AC.destination);o.start(b);o.stop(b+.32)})}catch(e){}};
const keuDung=()=>not([[660,0],[880,.12]]),keuSai=()=>not([[300,0]]),keuXong=()=>not([[523,0],[659,.12],[784,.24],[1047,.36]]);
const LOA='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 9.500V14.500H7.500L12.500 19V5L7.500 9.500Z" fill="currentColor"/><path d="M15.500 9Q17.500 12 15.500 15M18 6.500Q22 12 18 17.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const SAO=(n,z=22)=>Array.from({length:3},(_,i)=>`<svg viewBox="0 0 32 32" width="${z}" height="${z}" aria-hidden="true"${i<n?'':' class="mo0"'}><use href="#${i<n?'b5':'o5'}-sao"/></svg>`).join('');
/* ---- trang danh sách ---- */
const phan=B=>B.choi.length,saoBai=B=>{const T=LUU[B.n]||{};return B.choi.filter((_,i)=>T['c'+i]).length};
function veNha(){
  $$('[data-bai]').forEach(a=>{const B=BAI[a.dataset.bai-1],k=saoBai(B),e=$('.tt',a);e.textContent=k?`${k}/${phan(B)} trò`:'';a.classList.toggle('xong',k===phan(B))});
  const da=BAI.filter(B=>LUU[B.n]),cuoi=BAI.find(B=>B.n===LUU.cuoi),ke=cuoi&&saoBai(cuoi)===phan(cuoi)?BAI.find(B=>B.n>cuoi.n&&saoBai(B)<phan(B))||BAI[0]:cuoi||BAI[0],a=$('#vao');
  a.href='#bai-'+ke.n;a.textContent=da.length?`Học tiếp bài ${ke.n}`:'Bắt đầu bài 1';
}
/* ---- trang một bài ---- */
let B=null,PHAN=[],o=0;
const sk=$('#san');
function moBai(n,k){
  B=BAI[n-1];LUU.cuoi=n;LUU[n]=LUU[n]||{};ghi();dem('be5-bai/'+n);
  PHAN=[['xem','Xem'],...B.choi.map(([t],i)=>['c'+i,t]),['in','Phiếu in'],['nha','Cùng bố mẹ']];
  $('#tenBai').innerHTML=`<small>Bài ${B.n}</small> ${B.ten}`;document.title=`Bài ${B.n}. ${B.ten} – Toán tiền lớp 1`;
  $('#phan').innerHTML=PHAN.map(([m,t])=>`<a href="#bai-${n}/${m}" data-m="${m}"><span class="bt">${m[0]==='c'?SAO(LUU[n][m]||0,13):`<svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><use href="#b5-${{xem:'sachmo',in:'butmau',nha:'nha'}[m]}"/></svg>`}</span>${t}</a>`).join('');
  chonPhan(k);
}
function chonPhan(k){
  o=Math.max(0,PHAN.findIndex(p=>p[0]===k));const m=PHAN[o][0];im();document.body.classList.remove('xemphieu');
  $$('#phan a').forEach((a,i)=>{i===o?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  const c=$('#phan a[aria-current]'),w=$('#phan');w.scrollLeft=c.offsetLeft-w.offsetLeft-(w.clientWidth-c.offsetWidth)/2;scrollTo(0,0);
  m==='xem'?veXem(0):m==='in'?vePhieu():m==='nha'?veBoMe():new TroChoi(+m.slice(1));
}
const keTiep=()=>PHAN[o+1]?`#bai-${B.n}/${PHAN[o+1][0]}`:B.n<BAI.length?'#bai-'+(B.n+1):'#';
const hoi=t=>`<div class="hoi"><button type="button" class="loa" aria-label="Nghe lại">${LOA}</button><p>${t}</p></div>`;
const noi=t=>{$('.loa',sk).onclick=()=>doc(t);doc(t,250)};
function veXem(i){
  const [h,t]=B.xem[i],cuoi=i===B.xem.length-1;
  sk.innerHTML=`<div class="canh to">${h}</div>${hoi(t)}<div class="nuts">${i?'<button type="button" class="nut phu" data-lui>Lùi lại</button>':'<span></span>'}<span class="cham">${B.xem.map((_,j)=>`<i${j===i?' class="dang"':''}></i>`).join('')}</span>${cuoi?`<a class="nut" href="${keTiep()}">Chơi thôi</a>`:'<button type="button" class="nut" data-tiep>Xem tiếp</button>'}</div>`;
  vietSo($('.canh',sk));demDuoc(sk);noi(t);
  const a=$('[data-lui]',sk),b=$('[data-tiep]',sk);if(a)a.onclick=()=>veXem(i-1);if(b)b.onclick=()=>veXem(i+1);
  if(cuoi){LUU[B.n].xem=1;ghi()}
}
/* chữ số tự viết từng nét */
function vietSo(g){if(NHANH)return;let t=.3;$$('.viet path',g).forEach(p=>{p.setAttribute('pathLength','1');const d=Math.max(.35,p.getTotalLength()/230);p.style.cssText=`stroke-dasharray:1.02;stroke-dashoffset:1.02;animation:viet ${d}s ${t}s linear forwards`;t+=d+.12})}
/* chạm từng hình để đếm */
function demDuoc(g){$$('.canh .vat',g).forEach(v=>v.addEventListener('click',()=>{const c=v.closest('svg'),n=$$('.stt',c).length;if($('.stt',v)){if(n===$$('.vat',c).length)$$('.stt',c).forEach(x=>x.remove());return}ganSo(v,n+1);doc(String(n+1))}))}
function ganSo(v,n){const [x,y]=v.dataset.c.split(' ').map(Number),u=$('use,rect,path',v),r=Math.min(15,Math.max(10,(+u.getAttribute('width')||30)*.3));v.insertAdjacentHTML('beforeend',`<g class="stt"><circle cx="${x}" cy="${y}" r="${r}" fill="#c2382b" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+r*.37}" text-anchor="middle" font-size="${r*1.15}" font-weight="700" fill="#fff">${n}</text></g>`)}

/* ---- trò chơi ---- */
class TroChoi{
  constructor(i){this.i=i;[this.ten,this.g,this.sl]=B.choi[i];window.BE5.tro=this;this.r=K.boc(Math.random);this.k=0;this.loi=0;this.da=new Set();this.cau()}
  sinh(){let q,c=0;const [g,a]=this.g[this.g.length>1?this.r.int(0,this.g.length-1):0];
    if(g==='to'){const L=a.so;return K.C.to(this.r,{so:[L.length>=this.sl&&L.length>3?this.r.chon(L.filter(n=>!this.da.has('to'+n))):L[this.k%L.length]]})}
    do q=K.C[g](this.r,a||{});while(this.da.has(q.ma)&&c++<30);return q}
  cau(){
    const q=this.q=this.sinh();this.da.add(q.ma);this.sai=0;this.xongCau=false;
    sk.innerHTML=`<p class="tro"><b>${this.ten}</b><span class="cham">${Array.from({length:this.sl},(_,j)=>`<i class="${j<this.k?'x':j===this.k?'dang':''}"></i>`).join('')}</span></p>${hoi(q.noi)}<div id="bang"></div><div class="duoi"><p class="loi" role="status"></p><button type="button" class="nut" id="tiep" hidden>${this.k+1<this.sl?'Tiếp':'Xong'}</button></div>`;
    sk.dataset.k=q.k;this.b=$('#bang');this.tr=$('.loi',sk);$('#tiep').onclick=()=>{this.k++;this.k<this.sl?this.cau():this.het()};
    this[q.k](q);noi(q.noi);
  }
  nhac(s,doc_=1){this.tr.textContent=s;this.tr.className='loi goi';if(doc_)doc(s)}
  lech(e){this.sai++;this.loi++;keuSai();if(e){e.classList.remove('lac');void e.offsetWidth;e.classList.add('lac')}this.nhac(this.q.goi)}
  dung(){if(this.xongCau)return;this.xongCau=true;keuDung();this.tr.textContent=this.q.giai;this.tr.className='loi tot';doc(this.q.giai,350);const t=$('#tiep');t.hidden=false;t.focus({preventScroll:true});const y=t.getBoundingClientRect();if(y.bottom>innerHeight)t.scrollIntoView({block:'end',behavior:NHANH?'auto':'smooth'})}
  het(){const s=this.loi<=1?3:this.loi<=4?2:1,T=LUU[B.n];T['c'+this.i]=Math.max(T['c'+this.i]||0,s);ghi();dem(`be5-xong/${B.n}-${this.i+1}`);keuXong();const a=$(`#phan a[data-m="c${this.i}"] .bt`);a.innerHTML=SAO(T['c'+this.i],13);
    const het=saoBai(B)===phan(B),lo=het?`Bé đã chơi hết các trò của bài ${B.n}.`:'Bé làm tốt lắm!';
    sk.innerHTML=`<div class="khen"><div class="sao">${SAO(s,76)}</div><h2>${lo}</h2><div class="nuts giua"><button type="button" class="nut phu" id="lai">Chơi lại</button><a class="nut" href="${keTiep()}">${PHAN[o+1][0]==='in'?'Xem phiếu in':'Trò tiếp theo'}</a></div></div>`;$('#lai').onclick=()=>new TroChoi(this.i);doc(lo)}
  luoi(L,c=''){const q=this.q,n=L.length,cl=q.doc?'doc':q.to?'to':'n'+(n>=10?5:n>4?'8':n);return`<div class="o ${cl} ${c}">${L.map((x,i)=>`<button type="button" data-i="${i}" aria-label="${x.t}">${x.h}</button>`).join('')}</div>`}
  chon(q){
    this.b.innerHTML=(q.hinh?`<div class="canh">${q.hinh}</div>`:'')+this.luoi(q.o);if(q.dem)demDuoc(this.b);
    $$('.o button',this.b).forEach((e,i)=>e.onclick=()=>{if(this.xongCau||e.disabled)return;
      if(!q.o[i].d){e.disabled=true;this.lech(e);if(this.sai>1)$$('.o button',this.b)[q.o.findIndex(x=>x.d)].classList.add('chi');return}
      e.classList.remove('chi');e.classList.add('dung');if(q.sau)$('.canh',this.b).innerHTML=q.sau;
      if(q.dem){$$('.canh .stt',this.b).forEach(x=>x.remove());$$('.canh .vat',this.b).forEach((v,j)=>ganSo(v,j+1))}
      if(q.to&&q.o[i].n)$$('.vat',e).forEach((v,j)=>ganSo(v,j+1));this.dung()})}
  tim(q){let con=q.o.filter(x=>x.d).length;this.b.innerHTML=this.luoi(q.o);$$('.o button',this.b).forEach((e,i)=>e.onclick=()=>{if(this.xongCau||e.disabled)return;e.disabled=true;if(!q.o[i].d)return this.lech(e);e.classList.add('dung');con--;if(con)keuDung();else this.dung()})}
  xep(q){const T=q.o.map(x=>x.v).sort((a,b)=>a-b);let k=0;this.b.innerHTML=this.luoi(q.o);$$('.o button',this.b).forEach((e,i)=>e.onclick=()=>{if(this.xongCau||e.disabled)return;if(q.o[i].v!==T[k]){this.lech(e);if(this.sai>1)$$('.o button',this.b)[q.o.findIndex(x=>x.v===T[k])].classList.add('chi');return}e.disabled=true;e.classList.remove('chi');e.classList.add('dung');if(!q.ma.includes('x'))e.insertAdjacentHTML('beforeend',`<b class="hang">${k+1}</b>`);k++;if(k<T.length)keuDung();else this.dung()})}
  lay(q){
    let n=0;const ic=k=>`<svg viewBox="0 0 32 32"><use href="#b5-${k}"/></svg>`,t=V.ten(q.vat);
    const ve=()=>{const kho=q.kho-n;this.b.innerHTML=(q.hang?`<div class="doi" style="--n:${Math.min(5,Math.max(q.n,q.kho>5?5:q.n))}">${Array.from({length:Math.max(q.n,n)},(_,i)=>`<div><span>${i<q.n?ic(q.hang):''}</span><button type="button" ${i<n?`data-bo aria-label="Trả lại ${t}"`:'disabled aria-label="Còn trống"'}>${i<n?ic(q.vat):''}</button></div>`).join('')}</div>`
      :`<div class="ro" aria-label="Trong rổ">${Array.from({length:n},()=>`<button type="button" data-bo aria-label="Bỏ ${t} ra">${ic(q.vat)}</button>`).join('')||'<em>Rổ đang trống</em>'}</div>`)+`<div class="kho">${Array.from({length:kho},()=>`<button type="button" data-lay aria-label="Lấy ${t}">${ic(q.vat)}</button>`).join('')}</div><div class="nuts giua"><button type="button" class="nut" id="kt"${n?'':' disabled'}>Đủ rồi</button></div>`;
      const gan=(s,d)=>$$(s,this.b).forEach(e=>e.onclick=()=>{if(this.xongCau)return;n+=d;ve();doc(String(n))});gan('[data-lay]',1);gan('[data-bo]',-1);
      $('#kt').onclick=()=>{if(this.xongCau)return;if(n!==q.n){this.sai++;this.loi++;keuSai();this.nhac(n<q.n?'Còn thiếu. '+q.goi:'Nhiều quá rồi, bé bỏ bớt ra nhé. '+q.goi);return}$('#kt').hidden=true;$$('.kho button,.ro button,.doi button',this.b).forEach(x=>x.disabled=true);this.dung()}};ve()}
  noi(q){
    let a=null,con=q.trai.length;const M=['#2f86d6','#e0702a','#3f9a57','#8a5fc0'];
    this.b.innerHTML=`<div class="noi"><svg class="day" aria-hidden="true"></svg>${['trai','phai'].map(s=>`<div class="${s}">${q[s].map((x,i)=>`<button type="button" data-s="${s}" data-i="${i}" aria-label="${x.t}">${x.h}</button>`).join('')}</div>`).join('')}</div>`;
    const g=$('.noi',this.b),D=[],ve=()=>{const R=g.getBoundingClientRect();$('.day',g).innerHTML=D.map(([x,y,m])=>{const p=x.getBoundingClientRect(),r=y.getBoundingClientRect();return`<path d="M${p.right-R.left} ${p.top-R.top+p.height/2}L${r.left-R.left} ${r.top-R.top+r.height/2}" stroke="${m}" stroke-width="7" stroke-linecap="round"/>`}).join('')};
    this.veLai=ve;
    $$('button',g).forEach(e=>e.onclick=()=>{if(e.disabled||this.xongCau)return;if(!a||a.dataset.s===e.dataset.s){if(a)a.classList.remove('chon');a=e;e.classList.add('chon');return}
      const k=x=>q[x.dataset.s][x.dataset.i].k,b=a;a=null;b.classList.remove('chon');if(k(b)!==k(e))return this.lech(e);
      const m=M[q.trai.length-con];[b,e].forEach(x=>{x.disabled=true;x.classList.add('dung');x.style.borderColor=m});D.push(b.dataset.s==='trai'?[b,e,m]:[e,b,m]);ve();con--;if(con)keuDung();else this.dung()})}
  tach(q){
    const P=Array.from({length:q.n},()=>0),da=[];const ic=`<svg viewBox="0 0 32 32"><use href="#b5-${q.vat}"/></svg>`,t=V.ten(q.vat);
    const ve=()=>{const d=[0,1].map(j=>P.filter(x=>x===j).length);this.b.innerHTML=`<div class="hai">${[0,1].map(j=>`<div><div class="dia">${P.map((x,i)=>x===j?`<button type="button" data-i="${i}" aria-label="Chuyển ${t} sang đĩa kia">${ic}</button>`:'').join('')}</div><b>${d[j]}</b></div>`).join('')}</div><div class="nuts giua"><button type="button" class="nut" id="kt"${d[0]&&d[1]?'':' disabled'}>Chia xong</button></div><p class="cach">${da.length?'Đã chia: '+da.map(([a,b])=>`<b>${a} và ${b}</b>`).join(', '):''}${da.length<q.cach?` <span>còn ${q.cach-da.length} cách nữa</span>`:''}</p>`;
      $$('[data-i]',this.b).forEach(e=>e.onclick=()=>{if(this.xongCau)return;P[e.dataset.i]^=1;ve()});
      $('#kt').onclick=()=>{if(this.xongCau)return;if(da.some(([a])=>a===d[0]))return this.nhac(`Cách ${d[0]} và ${d[1]} bé chia rồi. Bé thử chia khác đi nhé.`);da.push(d);if(da.length===q.cach){ve();$('#kt').hidden=true;$$('.dia button',this.b).forEach(x=>x.disabled=true);return this.dung()}keuDung();ve();this.nhac(`${q.n} gồm ${d[0]} và ${d[1]}. Bé chia một cách khác nhé.`)}};ve()}
  to(q){
    const w=V.rongSo(q.so)+16,net=V.cacSo(q.so).flatMap(([c,dx])=>V.NET[c].map(p=>({dx,L:V.diem(p,5).map(([x,y])=>[x+dx,y])})));let n=0,i=0,ve=false;
    this.b.innerHTML=`<div class="canh to-so"><svg viewBox="-8 -6 ${w} 152" role="img" aria-label="Số ${q.so} để bé tô">${V.soMau(q.so,0,0,140)}<g class="muc" fill="none" stroke="#2f86d6" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"></g><circle class="dich" r="6" fill="#fff" stroke="#c2382b" stroke-width="3"/></svg></div><div class="nuts giua"><button type="button" class="nut phu" id="mau">Xem cách viết</button></div>`;
    const s=$('svg',this.b),muc=$('.muc',s),dich=$('.dich',s),ke=()=>{const p=net[n]&&net[n].L[Math.min(i,net[n].L.length-1)];if(p){dich.setAttribute('cx',p[0]);dich.setAttribute('cy',p[1])}else dich.remove()};
    const d=(L)=>'M'+L.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+(L.length===1?'l.1 0':'');const moi=()=>{muc.insertAdjacentHTML('beforeend','<path/>')};moi();ke();
    const toi=e=>{const m=s.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m),x=[p.x,p.y];let dat=false;
      while(n<net.length){const L=net[n].L;let b=-1;for(let j=i;j<Math.min(L.length,i+5);j++)if(Math.hypot(L[j][0]-x[0],L[j][1]-x[1])<17)b=j;if(b<0)break;i=b+1;dat=true;muc.lastChild.setAttribute('d',d(L.slice(0,i)));if(i>=L.length){n++;i=0;if(n<net.length){moi();const q_=net[n].L[0];if(Math.hypot(q_[0]-x[0],q_[1]-x[1])>17){ve=false;keuDung()}}else{ke();ve=false;return this.dung()}}else break}
      if(dat)ke();return dat};
    s.addEventListener('pointerdown',e=>{if(this.xongCau)return;e.preventDefault();ve=true;try{s.setPointerCapture(e.pointerId)}catch(x){}if(!toi(e)){dich.classList.remove('nhay');void dich.getBoundingClientRect();dich.classList.add('nhay');this.tr.textContent=this.q.goi;this.tr.className='loi goi'}});
    s.addEventListener('pointermove',e=>{if(ve&&!this.xongCau)for(const x of e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e])if(ve)toi(x)});for(const t of ['pointerup','pointercancel'])s.addEventListener(t,()=>ve=false);
    $('#mau').onclick=()=>{$('.viet',s)?.remove();s.insertAdjacentHTML('beforeend',`<g class="viet">${V.so(q.so,0,0,140,{mau:'#55b06a',day:9})}</g>`);vietSo(s);setTimeout(()=>$('.viet',s)?.remove(),NHANH?1200:4200)}}
}
addEventListener('resize',()=>{const s=$('.noi .day');if(s)s.innerHTML=''});
/* ---- phiếu in, lời cho bố mẹ ---- */
const so2=n=>String(n).padStart(2,'0');
function vePhieu(){
  const L=B.phieu.map((_,p)=>F.trang(B,p));document.body.classList.add('xemphieu');
  sk.innerHTML=`<div class="inp"><div><h2>Phiếu in bài ${B.n}</h2><p>${B.phieu.length} trang A4. Bé chỉ tô, nối, khoanh và vẽ thêm. Bố mẹ đọc lời dặn cho bé nghe.</p></div><div class="nuts"><a class="nut" href="phieu-tien-lop-1/bai-${so2(B.n)}.pdf" download data-tai="${B.n}">Tải PDF</a><button type="button" class="nut phu" id="in">In ngay</button></div></div><div class="to2">${L.map(x=>x.s).join('')}</div><details class="dap"><summary>Đáp án để bố mẹ dò</summary>${L.map((x,i)=>x.dap?`<p><b>Phiếu ${i+1}.</b> ${x.dap}</p>`:'').join('')}</details><p class="tron"><a href="phieu-tien-lop-1/toan-tien-lop-1-tron-bo.pdf" download data-tai="tron-bo">Tải trọn bộ phiếu của 30 bài (PDF)</a></p>`;
  $('#in').onclick=()=>{dem('be5-in/'+B.n);print()};
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-tai]');if(a)dem('be5-tai/'+a.dataset.tai)});
function veBoMe(){const ke=BAI[B.n];sk.innerHTML=`<div class="bome"><h2>Cùng bố mẹ</h2><p>${B.mt}</p><p>Bé học tốt nhất khi cầm đồ vật thật. Bố mẹ thử với bé:</p><ul>${B.nha.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="nuts"><a class="nut phu" href="#">Các bài khác</a>${ke?`<a class="nut" href="#bai-${ke.n}">Bài ${ke.n}: ${ke.ten}</a>`:''}</div>`}
/* ---- đường dẫn, nút tiếng ---- */
/* cho tools/xuat-phieu-be5.js, tools/thu-be5.js */
window.BE5={BAI,F,K,V};
const TD=document.title;
function di(){const m=location.hash.match(/^#bai-(\d+)(?:\/(\w+))?$/),co=m&&BAI[m[1]-1];im();document.body.classList.toggle('trong',!!co);$('#nha').hidden=!!co;$('#bai').hidden=!co;
  if(!co){document.body.classList.remove('xemphieu');B=null;document.title=TD;veNha();if(!location.hash||m)scrollTo(0,0);return}
  if(B&&B.n===+m[1])chonPhan(m[2]||'xem');else moBai(+m[1],m[2]||'xem')}
addEventListener('hashchange',di);addEventListener('pagehide',im);
const nutTieng=$('#tieng'),veTieng=()=>{nutTieng.setAttribute('aria-pressed',tieng);nutTieng.innerHTML=LOA+`<span>${tieng?'Tiếng: bật':'Tiếng: tắt'}</span>`};nutTieng.onclick=()=>{tieng=!tieng;if(!tieng)im();try{localStorage.setItem('xdt-be5-tieng',tieng?'1':'0')}catch(e){}veTieng()};veTieng();
/* chạm lại mục đang mở: làm lại từ đầu */
$('#phan').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('aria-current')&&a.hash===location.hash){e.preventDefault();chonPhan(a.dataset.m)}});
di();
