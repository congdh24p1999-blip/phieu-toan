/* Trang Đề đánh giá năng lực, đánh giá tư duy: chọn kì thi, làm bài, chấm, xem lại, in đề.
   Mở phần làm bài bằng ?de=<hsa-1>&phan=<toan|khoahoc>[&mon=ly]; dữ liệu đề: dgnl/<mã>.json (tools/xuat-dgnl.js). sitegen.py chèn sẵn CD (tên chủ đề), qzNum, prettyMath. */
(function(){
  const $=(s,g)=>(g||document).querySelector(s),$$=(s,g)=>[...(g||document).querySelectorAll(s)],LAM=$('#lam'),KHO='xdt-dgnl';
  const doc=()=>{try{const x=JSON.parse(localStorage.getItem(KHO)||'{}');return{bai:x.bai||{},diem:x.diem||{}}}catch(e){return{bai:{},diem:{}}}},ghi=f=>{const x=doc();f(x);try{localStorage.setItem(KHO,JSON.stringify(x))}catch(e){}};
  const dem=(p,t)=>{try{window.goatcounter.count({path:'dgnl/'+p,title:t||'dgnl',event:true})}catch(e){}};
  const PM=h=>prettyMath(h||''),vn=x=>String(Math.round(x*1e6)/1e6).replace('.',',').replace('-','−'),LT='ABCDEF';
  const MON={ly:'Vật lí',hoa:'Hoá học',sinh:'Sinh học'};

  /* ---- trang giới thiệu: ba thẻ kì thi, kết quả đã làm ---- */
  const T=$$('.ky button');
  function chonKy(k,luu){if(!T.some(b=>b.dataset.ky===k))k='hsa';T.forEach(b=>{const c=b.dataset.ky===k;b.setAttribute('aria-selected',c);b.tabIndex=c?0:-1});$$('.kt').forEach(s=>{s.hidden=s.id!==k});if(luu)history.replaceState(null,'','#'+k)}
  T.forEach((b,i)=>{b.onclick=()=>chonKy(b.dataset.ky,1);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=T[(i+d+T.length)%T.length];n.focus();n.click()}}});
  function veKQ(){const S=doc();$$('[data-bai]').forEach(e=>{const m=e.dataset.bai,d=S.diem[m],l=e.querySelector('.kq'),a=e.querySelector('.lam');
    if(d&&d.length){const c=d[d.length-1];l.hidden=false;l.textContent=`Lần gần nhất: đúng ${c.d}/${c.n} câu`}else l.hidden=true;
    if(a)a.textContent=S.bai[m]?'Làm tiếp':d&&d.length?'Làm lại':'Làm bài'})}

  /* ---- chấm một câu: {xong, dung, y: [đúng từng ý]} ---- */
  const bang=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function cham(q,t){
    if(q.k==='mot')return{xong:t!=null,dung:t===q.a};
    if(q.k==='nhieu')return{xong:!!(t&&t.length),dung:!!t&&bang([...t].sort(),[...q.a].sort())};
    if(q.k==='ds')return{xong:!!t&&q.a.every((_,i)=>t[i]!=null),co:!!t&&t.some(x=>x!=null),dung:!!t&&q.a.every((x,i)=>t[i]===x)};
    if(q.k==='dien'){const x=qzNum(t);return{xong:!!(t&&String(t).trim()),hong:!!(t&&String(t).trim())&&!Number.isFinite(x),dung:Number.isFinite(x)&&Math.abs(x-q.a)<=(q.sai||0)+1e-6*Math.max(1,Math.abs(q.a))}}
    return{xong:!!t&&q.a.every((_,i)=>t[i]!=null),co:!!t&&t.some(x=>x!=null),dung:!!t&&bang(q.a.map((_,i)=>t[i]),q.a)}}

  /* ---- làm bài ---- */
  let E,P,CAU,MA,S,DH=null,xem=false,nham=0,loc=false;
  const HD={mot:'Chọn một phương án',nhieu:'Chọn mọi phương án đúng',ds:'Chọn đúng hoặc sai cho từng ý',dien:'Điền đáp số',keo:'Chạm vào thẻ để đưa vào ô trống, chạm vào ô để lấy thẻ ra'};
  const ve_=document.createElement('a');
  async function mo(ma,phan,mon,inDe){
    document.body.classList.add('dang-lam');LAM.hidden=false;LAM.innerHTML='<p role="status">Đang mở đề…</p>';
    try{const r=await fetch(`dgnl/${ma}.json?v=${LAM.dataset.v}`);if(!r.ok)throw 0;E=await r.json()}catch(e){LAM.innerHTML='<p role="alert">Chưa mở được đề. Em kiểm tra mạng rồi tải lại trang, hoặc <a href="danh-gia-nang-luc.html">chọn đề khác</a>.</p>';return}
    P=E.phan.find(p=>p.id===phan)||E.phan[0];CAU=P.cau.filter(q=>!mon||q.c===mon);let phut=P.phut;if(mon)phut=20;
    MA=`${ma}-${P.id}${mon?'-'+mon:''}`;const ten=mon?MON[mon]:P.ten;document.title=`${E.ngan} đề ${E.so}: ${ten} – Xưởng đề Toán`;
    P={...P,ten,phut,mon};if(inDe)return veIn(true);
    const cu=doc().bai[MA];S=cu&&cu.t&&cu.t.length===CAU.length?cu:{t:CAU.map(()=>null),co:[],con:phut*60,i:0};
    if(cu){chay();return}
    LAM.innerHTML=`<p><a href="danh-gia-nang-luc.html#${E.ky}">Về danh sách đề</a></p><h1>${E.ngan} đề ${E.so}: ${ten}</h1><p>${CAU.length} câu, ${phut} phút. ${ghiChu()}</p><p>Hết giờ máy tự nộp bài. Đóng trang giữa chừng thì bài làm và số phút còn lại vẫn được giữ trên máy này.</p>${cuMon('hoa')?NTK:''}<div class="di"><button class="chinh" id="bd">Bắt đầu làm bài</button><button id="inDe">In đề ra giấy</button></div>`;
    $('#bd').onclick=()=>{dem(MA+'/bat-dau');chay()};$('#inDe').onclick=()=>veIn()}
  const cuMon=m=>CAU.some(q=>q.c===m);
  const NTK='<p class="chu">Câu Hoá học cho nguyên tử khối: H = 1; C = 12; N = 14; O = 16; Na = 23; Mg = 24; Al = 27; P = 31; S = 32; Cl = 35,5; K = 39; Ca = 40; Cr = 52; Mn = 55; Fe = 56; Cu = 64; Zn = 65; Br = 80; Ag = 108; I = 127; Ba = 137.</p>';
  const ghiChu=()=>({hsa:'Mỗi câu đúng được 1 điểm, sai không bị trừ.',vact:'Sai không bị trừ điểm nên em đừng bỏ trống câu nào.',tsa:'Câu nhiều ý chỉ được tính khi đúng hết các ý.'})[E.ky];
  const luu=()=>{if(!xem)ghi(x=>{x.bai[MA]=S})};
  const gio=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  function chay(){
    xem=false;nham=0;luu();LAM.innerHTML=`<div class="tren"><b>${E.ngan} đề ${E.so}<small>${P.ten}</small></b><span class="gio" role="timer" aria-label="Thời gian còn lại"></span><button class="chinh" id="nop">Nộp bài</button></div><div id="hoi"></div><div class="khung hai"><div class="cau" id="cau"></div><details class="bang" open><summary>Bảng câu hỏi</summary><div class="so"></div><p class="chu" id="dem"></p></details></div>`;
    if(innerWidth<900)$('.bang').open=false;
    $('#nop').onclick=hoiNop;clearInterval(DH);let moc=Date.now();const tich=()=>{const n=Math.floor((Date.now()-moc)/1000);if(n>0){moc+=n*1000;S.con=Math.max(0,S.con-n)}const g=$('.gio');if(!g)return clearInterval(DH);g.textContent=gio(S.con);g.classList.toggle('gap',S.con<300);if(S.con%5===0)luu();if(S.con<=0)nop(true)};
    tich();DH=setInterval(tich,1000);ve()}
  function hoiNop(){const c=CAU.filter((q,i)=>!cham(q,S.t[i]).xong).length,h=$('#hoi');
    h.innerHTML=`<div class="hoi" role="alertdialog" aria-label="Nộp bài"><p>${c?`Em còn ${c} câu chưa làm xong. `:'Em đã làm hết các câu. '}Nộp bài bây giờ?</p><div class="di"><button class="chinh" id="co">Nộp bài</button><button id="ko">Làm tiếp</button></div></div>`;$('#co').onclick=()=>nop();$('#ko').onclick=()=>{h.innerHTML='';$('#nop').focus()};$('#co').focus();h.scrollIntoView({block:'center'})}
  function bangSo(){
    $('.so').innerHTML=CAU.map((q,i)=>{const k=cham(q,S.t[i]),c=xem?(k.dung?'dung':'sai'):(k.xong||k.co?'da':'');return`<button class="${c}${!xem&&S.co.includes(i)?' co':''}" ${i===S.i?'aria-current="true"':''} data-i="${i}" aria-label="Câu ${i+1}${xem?(k.dung?', đúng':k.xong?', sai':', chưa làm'):(k.xong?', đã làm':k.co?', làm dở':'')+(S.co.includes(i)?', xem lại':'')}">${i+1}</button>`}).join('');
    $$('.so button').forEach(b=>b.onclick=()=>{S.i=+b.dataset.i;ve(1);if(innerWidth<900)$('.bang').open=false});
    const d=CAU.filter((q,i)=>cham(q,S.t[i]).xong).length;$('#dem').textContent=xem?'Gạch ngang là câu sai hoặc chưa làm.':`Đã làm ${d}/${CAU.length} câu.${S.co.length?' Chấm tròn là câu cần xem lại.':''}`}
  const nl=q=>{if(q.n==null)return'';const i=CAU.map((x,j)=>x.n===q.n?j+1:0).filter(Boolean);return`<div class="nl"><h3>${E.nl[q.n].ten} <small class="chu">(dùng cho câu ${i[0]}${i.length>1?' – '+i[i.length-1]:''})</small></h3>${PM(E.nl[q.n].nl)}</div>`};
  const oTrong=(q,t,f)=>PM(q.d).replace(/\{\{(\d)\}\}/g,(_,i)=>f(+i));
  function ve(cuon){
    const i=S.i,q=CAU[i],t=S.t[i],C=$('#cau'),k=cham(q,t);let h=nl(q)+`<h2>Câu ${i+1} <small>${xem?CD[q.c]:HD[q.k]}</small></h2>`;
    if(q.k!=='keo')h+=`<div class="de-cau">${PM(q.d)}</div>`;
    if(q.k==='mot'||q.k==='nhieu'){const nh=q.k==='nhieu',D=j=>nh?q.a.includes(j):q.a===j,co=j=>nh?(t||[]).includes(j):t===j;
      h+=`<ul class="pa">${q.p.map((p,j)=>`<li><label class="${co(j)?'chon ':''}${xem?(D(j)?'kqd':co(j)?'kqs':''):''}"><input type="${nh?'checkbox':'radio'}" name="pa" value="${j}" ${co(j)?'checked':''} ${xem?'disabled':''}><b>${LT[j]}</b><span class="nd">${PM(p)}</span>${xem?D(j)?`<em>${co(j)||!k.xong?'Đúng':'Đáp án đúng'}</em>`:co(j)?'<em>Em chọn</em>':'':''}</label>${xem&&nh?`<p class="vs">${PM(q.g[j])}</p>`:''}</li>`).join('')}</ul>`}
    if(q.k==='ds')h+=`<div class="y-ds">${q.p.map((p,j)=>`<div><span class="nd">${LT[j].toLowerCase()}) ${PM(p)}</span>${xem?'':`<span class="ds" role="radiogroup" aria-label="Ý ${LT[j].toLowerCase()}">${[[true,'Đúng'],[false,'Sai']].map(([v,n])=>`<label><input type="radio" name="y${j}" value="${+v}" ${t&&t[j]===v?'checked':''}><span>${n}</span></label>`).join('')}</span>`}${xem?`<p class="vs"><b class="${t&&t[j]===q.a[j]?'d':'s'}">${q.a[j]?'Đúng':'Sai'}</b>${t&&t[j]!=null?t[j]===q.a[j]?', em chọn đúng. ':', em chọn nhầm. ':', em chưa chọn. '}${PM(q.g[j])}</p>`:''}</div>`).join('')}</div>`;
    if(q.k==='dien')h+=`<div class="dien"><input id="dien" type="text" autocomplete="off" inputmode="text" aria-label="Đáp số" value="${String(t||'').replace(/"/g,'&quot;')}" ${xem?'disabled':''}>${q.dv?`<span>${q.dv}</span>`:''}<small>${xem?'':'Ví dụ: 2,5 hoặc −3 hoặc 1/4'}</small></div>${xem?`<p class="vs"><b class="${k.dung?'d':'s'}">${k.dung?'Đúng':k.xong?'Chưa đúng':'Em chưa làm'}.</b> Đáp số: ${vn(q.a)}${q.dv?' '+q.dv:''}${q.sai?` (chấp nhận lệch ${vn(q.sai)})`:''}</p>`:''}`;
    if(q.k==='keo'){const T=t||[];h+=`<div class="de-cau">${oTrong(q,T,j=>`<button type="button" class="o${T[j]!=null?' co':''}${!xem&&j===nham&&T[j]==null?' nham':''}${xem?T[j]===q.a[j]?' kqd':' kqs':''}" data-o="${j}" ${xem?'disabled':''} aria-label="Ô trống ${j+1}">${T[j]!=null?PM(q.p[T[j]]):'&nbsp;'}</button>`)}</div>`+(xem?`<p class="vs"><b class="${k.dung?'d':'s'}">${k.dung?'Đúng':k.co?'Chưa đúng':'Em chưa làm'}.</b> Đáp án lần lượt: ${q.a.map(x=>PM(q.p[x])).join('; ')}</p>`:`<div class="the">${q.p.map((p,j)=>`<button type="button" draggable="true" data-t="${j}" class="${T.includes(j)?'het':''}">${PM(p)}</button>`).join('')}</div>`)}
    if(xem&&!Array.isArray(q.g))h+=`<div class="giai"><p><b>Lời giải.</b> ${PM(q.g)}</p></div>`;
    if(xem&&q.h)h+=`<p><a href="hoc/${q.h}.html">Học lại: ${E.bai[q.h]}</a></p>`;
    h+=`<div class="di"><button id="tr" ${i?'':'disabled'}>Câu trước</button><button class="chinh" id="sau" ${i<CAU.length-1?'':'disabled'}>Câu sau</button><span class="gian"></span>${xem?'':`<button id="co_" aria-pressed="${S.co.includes(i)}">${S.co.includes(i)?'Bỏ đánh dấu':'Đánh dấu xem lại'}</button>`}</div>`;
    C.innerHTML=h;bangSo();
    $('#tr').onclick=()=>{S.i--;nham=0;ve(1)};$('#sau').onclick=()=>{S.i++;nham=0;ve(1)};
    if(!xem){$('#co_').onclick=()=>{S.co=S.co.includes(i)?S.co.filter(x=>x!==i):[...S.co,i];luu();ve()};gan(q,i,C)}
    if(cuon){const y=LAM.getBoundingClientRect().top+scrollY;if(scrollY>y)scrollTo(0,y)}}
  function gan(q,i,C){
    const dat=v=>{S.t[i]=v;luu()};
    if(q.k==='mot')$$('.pa input').forEach(e=>e.onchange=()=>{dat(+e.value);$$('.pa label').forEach(l=>l.classList.toggle('chon',l.contains(e)));bangSo()});
    if(q.k==='nhieu')$$('.pa input').forEach(e=>e.onchange=()=>{dat($$('.pa input').filter(x=>x.checked).map(x=>+x.value));e.closest('label').classList.toggle('chon',e.checked);bangSo()});
    if(q.k==='ds')$$('.ds input').forEach(e=>e.onchange=()=>{const t=q.a.map((_,j)=>(S.t[i]||[])[j]??null);t[+e.name.slice(1)]=e.value==='1';dat(t);bangSo()});
    if(q.k==='dien'){const o=$('#dien'),s=$('.dien small'),soat=()=>{const k=cham(q,o.value);s.classList.toggle('loi',k.hong);s.textContent=k.hong?'Chỉ gõ số, ví dụ 2,5 hoặc −3 hoặc 1/4':'Ví dụ: 2,5 hoặc −3 hoặc 1/4'};o.oninput=()=>{dat(o.value);s.classList.contains('loi')&&soat();bangSo()};o.onblur=soat;o.onkeydown=e=>{if(e.key==='Enter'&&S.i<CAU.length-1){S.i++;ve(1)}}}
    if(q.k==='keo'){
      const bo=(the,o)=>{const t=q.a.map((_,j)=>(S.t[i]||[])[j]??null),c=t.indexOf(the);if(c>=0)t[c]=null;t[o]=the;dat(t);nham=t.indexOf(null);if(nham<0)nham=0;ve()};
      $$('.the button').forEach(b=>{b.onclick=()=>{const t=S.t[i]||[];let o=t[nham]==null?nham:q.a.findIndex((_,j)=>t[j]==null);if(o>=0)bo(+b.dataset.t,o)};b.ondragstart=e=>{e.dataTransfer.setData('text/plain',b.dataset.t);e.dataTransfer.effectAllowed='move'}});
      $$('.o').forEach(b=>{const j=+b.dataset.o;b.onclick=()=>{const t=q.a.map((_,z)=>(S.t[i]||[])[z]??null);t[j]=null;dat(t.every(x=>x==null)?null:t);nham=j;ve()};b.ondragover=e=>{e.preventDefault();b.classList.add('nham')};b.ondragleave=()=>b.classList.remove('nham');b.ondrop=e=>{e.preventDefault();const x=e.dataTransfer.getData('text/plain');if(/^\d$/.test(x))bo(+x,j)}})}}
  function nop(het){
    clearInterval(DH);const d=CAU.filter((q,i)=>cham(q,S.t[i]).dung).length;S.da=P.phut*60-S.con;ghi(x=>{delete x.bai[MA];(x.diem[MA]=x.diem[MA]||[]).push({d,n:CAU.length,l:Date.now()});x.diem[MA]=x.diem[MA].slice(-10)});dem(MA+'/nop');xem=true;S.i=Math.max(0,CAU.findIndex((q,i)=>!cham(q,S.t[i]).dung));ketQua(d,het)}
  function ketQua(d,het){
    const n=CAU.length,nhom={};CAU.forEach((q,i)=>{const x=nhom[q.c]=nhom[q.c]||{n:0,d:0};x.n++;x.d+=cham(q,S.t[i]).dung});
    const on={};CAU.forEach((q,i)=>{if(q.h&&!cham(q,S.t[i]).dung)on[q.h]=(on[q.h]||0)+1});const L=Object.entries(on).sort((a,b)=>b[1]-a[1]).slice(0,6);
    const y={hsa:`Phần này của đề thật cũng tính 1 điểm mỗi câu. Đây là ${P.ten.toLowerCase()===P.ten?'':'một phần của bài thi, '}chưa phải điểm cả bài 150 điểm.`,vact:'Điểm thi thật không tính bằng số câu đúng mà theo độ khó của từng câu (IRT), nên trang không quy ra thang 1200.',tsa:'Điểm thi thật tính theo độ khó của từng câu (IRT), nên trang không quy ra thang 100. Câu nhiều ý phải đúng hết mới được tính.'}[E.ky];
    LAM.innerHTML=`<p><a href="danh-gia-nang-luc.html#${E.ky}">Về danh sách đề</a></p><h1>${E.ngan} đề ${E.so}: ${P.ten}</h1>${het?'<p role="status">Hết giờ, máy đã nộp bài.</p>':''}<div class="diem"><b>${d}/${n}</b><span>câu đúng, làm trong ${Math.max(1,Math.round(S.da/60))} phút</span></div><p class="chu">${y}</p>
      <section><h2>Kết quả từng chủ đề</h2><ul class="cd-kq">${Object.entries(nhom).sort((a,b)=>a[1].d/a[1].n-b[1].d/b[1].n).map(([c,x])=>`<li><span>${CD[c]}</span><span class="n">${x.d}/${x.n}</span><span class="th"><i style="width:${Math.round(x.d/x.n*100)}%"></i></span></li>`).join('')}</ul></section>
      ${L.length?`<section><h2>Bài nên học lại trước</h2><ul class="on">${L.map(([h,c])=>`<li><a href="hoc/${h}.html">${E.bai[h]}</a> <span class="chu">(sai ${c} câu)</span></li>`).join('')}</ul></section>`:''}
      <section id="xemlai"><h2>Xem lại từng câu</h2><div class="khung hai"><div class="cau" id="cau"></div><details class="bang" open><summary>Bảng câu hỏi</summary><div class="so"></div><p class="chu" id="dem"></p></details></div></section>
      <div class="di"><button id="lai">Làm lại đề này</button><button id="inDa">In đề kèm đáp án</button></div>`;
    $('#lai').onclick=()=>{S={t:CAU.map(()=>null),co:[],con:P.phut*60,i:0};scrollTo(0,0);chay()};$('#inDa').onclick=()=>veIn();ve();scrollTo(0,0)}

  /* ---- in đề: đề trước, đáp án và lời giải ở trang sau ---- */
  function veIn(chi){
    const dai=s=>s.replace(/<svg.*?<\/svg>/gs,'').replace(/<[^>]+>/g,'').length;let n=-1;
    const de=CAU.map((q,i)=>{let h='';if(q.n!=null&&q.n!==n){n=q.n;h+=nl(q)}
      const m=Math.max(0,...(q.p||[]).map(dai)),c=m<14?'c4':m<42?'':'c1';
      h+=`<div class="ci"><b>Câu ${i+1}.</b> ${q.k==='keo'?oTrong(q,[],()=>'<span class="oi">&nbsp;</span>'):PM(q.d)}`;
      if(q.k==='mot'||q.k==='nhieu')h+=`<div class="pi ${c}">${q.p.map((p,j)=>`<span><b>${LT[j]}.</b> ${PM(p)}</span>`).join('')}</div>`;
      if(q.k==='ds')h+=`<div class="pi c1">${q.p.map((p,j)=>`<span>${LT[j].toLowerCase()}) ${PM(p)} (Đúng / Sai)</span>`).join('')}</div>`;
      if(q.k==='dien')h+=`<div>Đáp số: <span class="oi">&nbsp;</span> ${q.dv||''}</div>`;
      if(q.k==='keo')h+=`<div class="the">${q.p.map(p=>`<span>${PM(p)}</span>`).join('')}</div>`;
      return h+'</div>'}).join('');
    const da=CAU.map((q,i)=>`<div class="ci"><b>Câu ${i+1}.</b> ${q.k==='mot'?LT[q.a]:q.k==='nhieu'?q.a.map(x=>LT[x]).join(', '):q.k==='ds'?q.a.map((x,j)=>LT[j].toLowerCase()+') '+(x?'Đúng':'Sai')).join('; '):q.k==='dien'?vn(q.a)+(q.dv?' '+q.dv:''):q.a.map(x=>PM(q.p[x])).join('; ')}. ${Array.isArray(q.g)?q.g.map((g,j)=>`${q.k==='ds'?LT[j].toLowerCase()+')':LT[j]+'.'} ${PM(g)}`).join(' '):PM(q.g)}</div>`).join('');
    let D=$('.in',LAM);if(!D){D=document.createElement('div');D.className='in';LAM.append(D)}
    D.innerHTML=`<h2>${E.ten}: đề luyện số ${E.so}</h2><p>${P.ten}: ${CAU.length} câu, ${P.phut} phút. Đề luyện của Xưởng đề Toán, không phải đề chính thức.</p>${cuMon('hoa')?NTK:''}${de}<h2 style="break-before:page">Đáp án và lời giải</h2>${da}`;
    document.body.classList.add('co-in');dem(MA+'/in');print()}

  const Q=new URLSearchParams(location.search),de=Q.get('de');
  if(de&&/^(hsa|vact|tsa)-\d$/.test(de))mo(de,Q.get('phan'),MON[Q.get('mon')]&&/^hsa/.test(de)?Q.get('mon'):'');
  else{chonKy(location.hash.slice(1)||'hsa');veKQ();addEventListener('hashchange',()=>chonKy(location.hash.slice(1)))}
})();
