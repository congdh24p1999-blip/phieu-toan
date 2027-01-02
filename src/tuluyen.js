/* ================================================================
   Trang “Tự luyện” cho học sinh (?tuluyen=1). Lớp đã có trang bài học (TU_HOC): học từng bài
   là phần chính, tự tạo phiếu ôn hay đề nằm trong khung gập ở dưới; lớp 6 trở lên chọn thêm môn (TU_MONS). Lớp khác: chọn bài học hoặc đề,
   mức độ rồi luyện ngay ở chế độ làm bài online (online.js), không cần đường dẫn của giáo viên.
   Lựa chọn và lịch sử làm bài chỉ lưu trên máy học sinh.
   ================================================================ */
const TU_KEY='xdt-tuluyen';
const TU_KT={gk1:'Giữa kì I',ck1:'Cuối kì I',gk2:'Giữa kì II',ck2:'Cuối kì II'};
const TU_V10=[['chuan','Trắc nghiệm + tự luận','Khung đề có trắc nghiệm, đúng – sai, trả lời ngắn và tự luận như nhiều tỉnh năm 2026.'],
  ['tl100','100% tự luận kiểu Hà Nội','5 bài tự luận theo hình thức đề Hà Nội 2026.'],
  ['tlhcm','100% tự luận kiểu TP.HCM','8 bài tự luận, nhiều bài toán thực tế, theo hình thức đề TP.HCM 2026.'],
  ['mc40','40 câu trắc nghiệm','Toàn bộ là câu nhiều phương án lựa chọn.']];
/* lớp đã có đủ trang bài học (../hoc/toan-<lớp>/, dựng bằng tools/ghep-hoc.js): chương cuối của học kì I */
const TU_HOC={1:5,2:7,3:7,4:7,5:6,6:5,7:5,8:5,9:5,10:5,11:5,12:3};
/* các môn có trang học từng bài của mỗi lớp; mục lục môn khác Toán ở ../hoc/muc-luc.json (tools/ghep-hoc.js ghi), chỉ tải khi chọn môn đó */
const TU_TEN={toan:'Toán',khtn:'Khoa học tự nhiên',ly:'Vật lí',hoa:'Hoá học',sinh:'Sinh học'};
const TU_TRANG={khtn:'khoa-hoc-tu-nhien.html',ly:'vat-li.html',hoa:'hoa-hoc.html',sinh:'sinh-hoc.html'};
const TU_ON={toan:'on-thi-tot-nghiep.html',ly:'on-thi-tot-nghiep-vat-li.html',hoa:'on-thi-tot-nghiep-hoa-hoc.html',sinh:'on-thi-tot-nghiep-sinh-hoc.html'};
const tuMons=g=>g<=5?['toan']:g<=9?['toan','khtn']:['toan','ly','hoa','sinh'];
/* môn đang học ở lớp g: lớp 6 – 9 thì Lí, Hoá, Sinh nằm trong Khoa học tự nhiên; môn không có ở lớp đó thì về Toán */
const tuMon=g=>{const L=tuMons(g);return L.includes(TU.mon)?TU.mon:TU.mon!=='toan'&&L.includes('khtn')?'khtn':'toan'};
let TU_ML=null,TU_ML_CHO=null;
function tuMucLuc(){return TU_ML_CHO||(TU_ML_CHO=fetch('hoc/muc-luc.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>TU_ML=j).catch(e=>{TU_ML_CHO=null;throw e}))}
let TU={};
function tuLoad(){let o={};try{o=JSON.parse(localStorage.getItem(TU_KEY)||'{}')||{}}catch(e){}
  TU=Object.assign({g:9,mon:'toan',what:'bai',les:{},n:10,d:'chuan',mode:'luyen',tl:'tln',k:'gk1',s:'chuan'},o);
  /* link từ trang tạo đề của môn khác: ?tuluyen=1&mon=ly&lop=11 */
  const Q=new URLSearchParams(location.search),m=Q.get('mon'),l=+Q.get('lop');if(Object.hasOwn(TU_TEN,m))TU.mon=m;if(l)TU.g=l;
  if(!(TU.g>=1&&TU.g<=12))TU.g=9;if(!Object.hasOwn(TU_TEN,TU.mon))TU.mon='toan'}
function tuSave(){try{localStorage.setItem(TU_KEY,JSON.stringify(TU))}catch(e){}}
function tuHasTN(g){return g===9||g===12}
function tuTerms(g){return Object.keys(TU_KT).filter(k=>termOK(termOf(g,k)))}
function tuLes(g){const all=wsLessons(g).map(l=>l.n);return(TU.les[g]||[]).filter(n=>all.includes(n))}
/* tham số đường dẫn bài làm ứng với lựa chọn hiện tại; null nếu chưa đủ */
function tuParams(){
  const g=TU.g,P=new URLSearchParams({lam:'1',tu:'1'});let time=90,hasTL=true;
  if(TU.what==='bai'){const les=tuLes(g);if(!les.length)return null;
    P.set('m','ws');P.set('g',g);P.set('les',les.join('.'));P.set('n',TU.n);P.set('wk','mix');time=TU.n*3;hasTL=!(g===12&&les.every(n=>n>100))}
  else if(TU.what==='tn'&&tuHasTN(g)){P.set('g',g);P.set('k','tn');const s=g===9?TU.s:'chuan';P.set('s',s);time=g===9?120:90;hasTL=g===9&&s!=='mc40'}
  else{const ks=tuTerms(g),k=ks.includes(TU.k)?TU.k:ks[0];P.set('g',g);P.set('k',k);P.set('s','chuan');if(g<=5)time=g===1?35:40}
  P.set('d',TU.d);P.set('c',String(100+Math.floor(Math.random()*900)));
  if(TU.mode==='luyen')P.set('luyen','1');else P.set('t',time);
  P.set('sol','1');if(hasTL&&TU.tl==='g')P.set('tl','g');
  return P;
}
function tuSeg(name,opts,val){
  return`<div class="seg tuseg" role="radiogroup">${opts.map(([v,t,dis])=>`<label${dis?' class="off"':''}><input type="radio" name="${name}" value="${v}"${String(v)===String(val)?' checked':''}${dis?' disabled':''}>${t}</label>`).join('')}</div>`;
}
function tuCards(name,opts,val){
  return`<div class="tucards" role="radiogroup">${opts.map(([v,t,d])=>`<label class="tucard"><input type="radio" name="${name}" value="${v}"${v===val?' checked':''}><b>${t}</b>${d?`<span>${d}</span>`:''}</label>`).join('')}</div>`;
}
function tuLesBox(){
  const g=TU.g,L=wsLessons(g),sel=new Set(tuLes(g)),names=WS_CH_NAMES[g]||{},chs=[...new Set(L.map(l=>l.ch))];
  return`<div class="tules">${chs.map(c=>{const ls=L.filter(l=>l.ch===c),on=ls.some(l=>sel.has(l.n));
    return`<details${on?' open':''}><summary>${c===100?'Ôn thi tốt nghiệp theo chuyên đề':`${g<=5?'Chủ đề '+c:'Chương '+ROM10[c]}. ${esc(names[c]||'')}`}${on?` <span class="tucnt">${ls.filter(l=>sel.has(l.n)).length} bài</span>`:''}</summary>${ls.map(l=>`<label><input type="checkbox" name="les" value="${l.n}"${sel.has(l.n)?' checked':''}><span>${lesLb(l.n)}. ${esc(l.title)}</span></label>`).join('')}</details>`}).join('')}</div>`;
}
/* mục lục bài học kèm tiến độ (hoc.js ghi vào xdt-hoc trên máy học sinh); mở sẵn chương đang học, chưa học bài nào thì chương đầu của học kì này */
function tuHoc(){
  const g=TU.g,mon=tuMon(g),ten=TU_TEN[mon],K=`${mon}-${g}`,D=mon==='toan'?null:TU_ML[K];
  const L=D?D.bai.map(([n,ch,title])=>({n,ch,title})):wsLessons(g).filter(l=>l.n<100),chs=[...new Set(L.map(l=>l.ch))];
  const tenCh=c=>D?`Chương ${D.ch[c-1][0]}. ${esc(D.ch[c-1][1])}`:`${g<=5?'Chủ đề '+c:'Chương '+ROM10[c]}. ${esc((WS_CH_NAMES[g]||{})[c]||'')}`,tenBai=l=>`${D?'Bài '+l.n:lesLb(l.n)}. ${esc(l.title)}`;
  const thang=new Date().getMonth()+1,hk1=D?D.hk1:TU_HOC[g],nhom=D&&D.nhom?D.nhom.map(([t,c],i)=>[t,chs.filter(k=>k<=c&&(!i||k>D.nhom[i-1][1]))]):[['Học kì I',chs.filter(c=>c<=hk1)],['Học kì II',chs.filter(c=>c>hk1)]];
  let M={};try{M=JSON.parse(localStorage.getItem('xdt-hoc')||'{}')||{}}catch(e){}
  const td=n=>M[`${K}-${n}`],xong=n=>(td(n)||{}).best>=8,da=Object.keys(M).map(k=>k.match(`^${K}-(\\d+)$`)).filter(Boolean).map(m=>L.findIndex(l=>l.n===+m[1])).filter(i=>i>=0);
  let t=da.length?L[da[da.length-1]]:null;if(t&&xong(t.n))t=L.slice(L.indexOf(t)+1).find(l=>!xong(l.n))||null;   /* bài mở gần nhất; đã nắm chắc thì sang bài kế */
  const ch=t?t.ch:D&&D.nhom?chs[0]:chs.find(c=>thang<8?c>hk1:c<=hk1),link=n=>`hoc/${K}/bai-${n}.html`;
  const tt=n=>{const T=td(n);return!T?'':T.best!=null?`Điểm cao nhất ${String(T.best).replace('.',',')}`:'Đang học'};
  const chuong=c=>{const ls=L.filter(l=>l.ch===c),k=ls.filter(l=>xong(l.n)).length;return`<details${c===ch?' open':''}><summary><span>${tenCh(c)}</span><small>${k?`${k}/`:''}${ls.length} bài</small></summary><ul>${ls.map(l=>`<li><a href="${link(l.n)}"${xong(l.n)?' class="xong"':''}><span>${tenBai(l)}</span><small>${tt(l.n)}</small></a></li>`).join('')}</ul></details>`};
  return`<section class="tuhoc" aria-labelledby="tuHocH"><h2 id="tuHocH">Học ${ten} ${g} theo từng bài</h2>
    <p class="qzsub">Mỗi bài có lý thuyết trọng tâm, các dạng bài và cách giải, rồi câu tự luyện máy chấm ngay.</p>
    ${t?`<a class="btn tutiep" href="${link(t.n)}">${td(t.n)?'Học tiếp':'Học bài kế'}: ${tenBai(t)}</a>`:''}
    ${nhom.map(([t,cs])=>`<h3>${t}</h3>${cs.map(chuong).join('')}`).join('')}</section>`;
}
/* khung tạo phiếu, đề ở lớp đã có trang bài học: gập sẵn, đang dùng dở thì mở lại */
const TU_MO='xdt-tuphieu';
const tuMo=v=>{try{if(v===undefined)return sessionStorage.getItem(TU_MO)==='1';sessionStorage.setItem(TU_MO,v?'1':'0')}catch(e){}return false};
function tuHistHTML(){
  const L=qzHist();if(!L.length)return'';
  const ago=t=>{const m=Math.round((Date.now()-t)/60000);return m<1?'vừa xong':m<60?m+' phút trước':m<1440?Math.round(m/60)+' giờ trước':new Date(t).toLocaleDateString('vi-VN')};
  return`<section class="qzcard tuhist" aria-labelledby="tuH"><h2 id="tuH" class="qzh2">Bài em đã làm gần đây</h2><ul>${L.map(x=>`<li><a href="${esc(x.q)}"><b>${esc(x.t)}</b><span>${esc(x.s)} · mã ${esc(x.c)}${x.p?' · luyện tập':''}</span></a><span class="tures">${x.done?(x.sc!=null?`<b>${pts(x.sc)}</b>/10${x.p&&x.nd<x.nt?` · ${x.nd}/${x.nt} câu`:''}`:x.tot?`${pts(x.got)}/${pts(x.tot)} đ`:'chưa làm câu nào'):'đang làm'}<small>${ago(x.at)}</small></span></li>`).join('')}</ul><button type="button" class="linkbtn" id="tuClr">Xoá lịch sử trên máy này</button></section>`;
}
/* đầu khung: chọn lớp, chọn môn */
function tuDau(g,mon){
  const L=tuMons(g),chu=g<=5?'Lớp 1 – 5 có môn Toán. Từ lớp 6 có thêm Khoa học tự nhiên; từ lớp 10 có thêm Vật lí, Hoá học, Sinh học.':g<=9?'Khoa học tự nhiên gồm cả phần Vật lí, Hoá học và Sinh học.':'';
  document.title=`Tự luyện ${TU_TEN[mon]} – Xưởng đề ${TU_TEN[mon]}`;
  return`<h1>Tự luyện ${TU_TEN[mon]}</h1>
      <p class="qzsub">Chọn lớp, chọn môn rồi học, luyện ngay trên điện thoại hoặc máy tính. Có lời giải từng câu, không cần tài khoản.</p>
      <div class="tuf"><span class="tul">Lớp</span>${tuSeg('g',[1,2,3,4,5,6,7,8,9,10,11,12].map(x=>[x,String(x)]),g)}</div>
      ${L.length>1?`<div class="tuf"><span class="tul">Môn</span>${tuSeg('mon',L.map(m=>[m,TU_TEN[m]]),mon)}</div>`:''}
      ${chu?`<p class="qzsmall muted">${chu}</p>`:''}
      ${g===1?'<p class="qznote goiy">Bé 5 tuổi, chưa vào lớp 1? Sang <a href="toan-tien-lop-1.html"><b>Toán tiền lớp 1</b></a>: bé chạm tay đếm, tô, nối, có phiếu in.</p>':''}`;
}
function tuOnTN(mon){return`<p class="qznote goiy">Ôn thi tốt nghiệp THPT môn ${TU_TEN[mon]}: <a href="${TU_ON[mon]}"><b>làm đề thử, xem điểm từng chủ đề</b></a> và mở đúng bài cần học lại. Thi HSA, V-ACT, TSA: <a href="danh-gia-nang-luc.html"><b>đề đánh giá năng lực, tư duy</b></a>.</p>`}
const tuOnV10=()=>`<p class="qznote goiy">Ôn thi vào lớp 10 môn Toán: <a href="on-thi-vao-10.html"><b>làm đề thử theo kiểu đề của tỉnh em, xem điểm từng chủ đề</b></a> và mở đúng bài cần học lại.</p>`;
/* môn khác Toán: mục lục học từng bài; đề kiểm tra thì sang trang tạo đề của môn */
function tuRenderMon(g,mon,root){
  const con=()=>TU.g===g&&tuMon(g)===mon,ve=giua=>{root.innerHTML=`<div class="qzwrap tuwrap">
    ${tuBar()}
    <div class="qzcard">
      ${tuDau(g,mon)}
      ${giua}
    </div>
  </div>`;tuNhan(root)};
  if(!TU_ML){ve('<p>Đang tải danh sách bài…</p>');
    tuMucLuc().then(()=>{if(con())tuRender()},()=>{if(con())ve(`<p>Không tải được danh sách bài. Em kiểm tra mạng rồi tải lại trang, hoặc mở <a href="hoc/${mon}-${g}/">trang ${TU_TEN[mon]} ${g}</a>.</p>`)});return}
  ve(`${tuHoc()}${g===12?tuOnTN(mon):''}<p class="qznote goiy">Muốn làm cả đề kiểm tra thì sang <a href="${TU_TRANG[mon]}?lop=${g}"><b>trang tạo đề ${TU_TEN[mon]} ${g}</b></a>.</p>`);
}
function tuRender(){
  const g=TU.g,mon=tuMon(g),root=document.getElementById('qz');
  if(mon!=='toan')return tuRenderMon(g,mon,root);
  if(typeof lopHas==='function'&&!lopHas(g)){root.innerHTML=`<div class="qzwrap"><div class="qzcard"><p>Đang tải dữ liệu lớp ${g}…</p></div></div>`;
    lopLoad(g).then(()=>{if(TU.g===g&&tuMon(g)===mon)tuRender()},()=>{if(TU.g===g&&tuMon(g)===mon)root.innerHTML=`<div class="qzwrap"><div class="qzcard"><p>Không tải được dữ liệu lớp ${g}. Em kiểm tra kết nối mạng rồi tải lại trang nhé.</p></div></div>`});return}
  const hoc=!!TU_HOC[g],whats=[['bai',hoc?'Phiếu ôn nhiều bài':'Theo bài học','Chọn một hay vài bài trong SGK, luyện từ dễ đến khó.'],['kt','Đề kiểm tra trên lớp','Đề giữa kì, cuối kì theo đúng chương trình.']];
  if(g===9)whats.push(['tn','Ôn thi vào lớp 10','Đề ôn theo hình thức đề tuyển sinh các tỉnh năm 2026.']);
  if(g===12)whats.push(['tn','Ôn thi tốt nghiệp THPT','Đề theo cấu trúc đề thi tốt nghiệp chính thức.']);
  if(TU.what==='tn'&&!tuHasTN(g))TU.what='kt';
  const ks=tuTerms(g);if(!ks.includes(TU.k))TU.k=ks[0];
  let body='';
  if(TU.what==='bai'){const nSel=tuLes(g).length;
    body=`<div class="tuf"><span class="tul" id="tuLesL">Chọn bài${nSel?` (đã chọn ${nSel})`:''}</span>${tuLesBox()}</div>
      <div class="tuf"><span class="tul">Số câu</span>${tuSeg('n',[[10,'10 câu'],[15,'15 câu'],[20,'20 câu']],TU.n)}</div>`}
  else if(TU.what==='kt')body=`<div class="tuf"><span class="tul">Kì kiểm tra</span>${tuSeg('k',Object.keys(TU_KT).map(k=>[k,g<=5&&k==='ck2'?'Cuối năm':TU_KT[k],!ks.includes(k)]),TU.k)}</div>`;
  else if(g===9)body=`<div class="tuf"><span class="tul">Hình thức đề</span>${tuCards('s',TU_V10,TU.s)}</div>`;
  const P=tuParams(),showTL=P?!(P.get('k')==='tn'&&(g===12||P.get('s')==='mc40'))&&!(g===12&&TU.what==='bai'&&tuLes(g).every(n=>n>100)):true;
  const phieu=`<div class="tuf"><span class="tul">Em muốn luyện</span>${tuCards('what',whats,TU.what)}</div>
      ${body}
      <div class="tuf"><span class="tul">Mức độ</span>${tuSeg('d',[['co_ban','Cơ bản'],['chuan','Chuẩn'],['nang_cao','Nâng cao']],TU.d)}</div>
      <div class="tuf"><span class="tul">Cách làm</span>${tuCards('mode',[['luyen','Luyện từng câu','Bấm Kiểm tra là biết đúng sai, xem lời giải, làm thêm câu cùng dạng.'],['thi','Thi thử','Có hẹn giờ như làm bài thật, nộp xong mới có điểm và lời giải.']],TU.mode)}</div>
      ${showTL?`<div class="tuf"><span class="tul">Câu tự luận (nếu có)</span>${tuCards('tl',[['tln','Đổi thành câu trả lời ngắn','Gõ đáp số, máy chấm ngay. Hợp khi chỉ có điện thoại.'],['g','Làm ra giấy rồi tự chấm','Giữ đúng câu tự luận như đề thật; xong bài em đối chiếu với hướng dẫn chấm.']],TU.tl)}</div>`:''}
      <p class="qzerr" id="tuErr" role="alert" hidden>Em chọn ít nhất một bài học nhé.</p>
      <div class="qzbtns"><button type="button" class="btn tugo" id="tuGo">Bắt đầu</button></div>
      <p class="qzsmall muted">Mỗi lần bấm Bắt đầu là một bộ câu hỏi mới. Bài làm và lịch sử chỉ lưu trên máy này.</p>
      ${g===9||g===12?`<p class="qzsmall">Muốn có thêm phiếu in ra giấy, có lời giải chi tiết? Xem <a href="ban-phieu.html#toan-${g}">phiếu ôn thi ${g===9?'vào lớp 10':'tốt nghiệp THPT'} có lời giải</a>.</p>`:''}`;
  const ngay=`<p class="qznote goiy">Chưa biết luyện gì? Làm <a href="?moingay=${g}"><b>5 câu Toán hôm nay</b></a> của lớp ${g}: mỗi ngày một bộ 5 câu mới, ôn lại các bài đã học.</p>`;
  const onTN=g===12?tuOnTN('toan'):g===9?tuOnV10():'';
  root.innerHTML=`<div class="qzwrap tuwrap">
    ${tuBar()}
    <div class="qzcard">
      ${tuDau(g,mon)}
      ${hoc?tuHoc()+onTN+ngay:ngay+phieu}
    </div>
    ${hoc?`<details class="qzcard tuphu" id="tuPhu"${tuMo()?' open':''}><summary><b>Tự tạo phiếu ôn hoặc làm đề kiểm tra</b><span>Ghép nhiều bài thành một phiếu, đề giữa kì, cuối kì${g===9?', ôn thi vào lớp 10':g===12?', ôn thi tốt nghiệp THPT':''}.</span></summary>${phieu}</details>`:''}
    ${tuHistHTML()}
  </div>`;
  tuNhan(root);
}
/* gắn tên nhóm (Lớp, Môn, Em muốn luyện, Mức độ…) cho từng nhóm lựa chọn để trình đọc màn hình đọc được */
function tuNhan(root){
  root.querySelectorAll('.tuf').forEach((f,k)=>{const l=f.querySelector('.tul'),g=f.querySelector('[role="radiogroup"],.tules');if(!l||!g)return;
    if(!l.id)l.id='tuL'+k;if(!g.getAttribute('role'))g.setAttribute('role','group');g.setAttribute('aria-labelledby',l.id)});
}
function tuInit(){
  const Q=new URLSearchParams(location.search);if(Q.get('tuluyen')!=='1')return false;
  document.body.dataset.view='quiz';const root=document.getElementById('qz');root.hidden=false;
  tuLoad();if(Q.has('mon')||Q.has('lop')){tuSave();history.replaceState(null,'','?tuluyen=1')}   /* đã nhớ lớp, môn: bỏ khỏi đường dẫn để tải lại trang không đè lựa chọn mới */
  tuRender();
  root.addEventListener('change',e=>{const t=e.target;if(!t.name)return;
    if(t.name==='les'){const g=TU.g,s=new Set(tuLes(g));t.checked?s.add(+t.value):s.delete(+t.value);TU.les[g]=[...s].sort((a,b)=>a-b);tuSave();
      const l=document.getElementById('tuLesL');if(l)l.textContent=`Chọn bài${s.size?` (đã chọn ${s.size})`:''}`;document.getElementById('tuErr').hidden=true;
      const d=t.closest('details'),c=d&&d.querySelectorAll('input:checked').length,sm=d&&d.querySelector('summary');
      if(sm){let b=sm.querySelector('.tucnt');if(c){if(!b){b=document.createElement('span');b.className='tucnt';sm.append(' ',b)}b.textContent=c+' bài'}else if(b)b.remove()}
      return}
    TU[t.name]=['g','n'].includes(t.name)?+t.value:t.value;tuSave();
    const y=window.scrollY;tuRender();window.scrollTo(0,y);const f=root.querySelector(`input[name="${t.name}"][value="${t.value}"]`);if(f)f.focus({preventScroll:true})});
  root.addEventListener('toggle',e=>{if(e.target.id==='tuPhu')tuMo(e.target.open)},true);
  root.addEventListener('click',e=>{
    if(e.target.id==='tuGo'){const P=tuParams();if(!P){const er=document.getElementById('tuErr');er.hidden=false;er.scrollIntoView({block:'center'});return}
      if(typeof trackEv==='function')trackEv(`tu-luyen-bat-dau/${TU.mode}-${TU.g}-${TU.what==='kt'?P.get('k'):TU.what}${P.get('tl')?'-tlg':''}`);
      location.search=P.toString()}
    if(e.target.id==='tuClr'){if(!confirm('Xoá danh sách bài em đã làm gần đây trên máy này? Không lấy lại được.'))return;try{localStorage.removeItem('xdt-hist')}catch(_){}const h=document.querySelector('.tuhist');if(h)h.remove()}
  });
  return true;
}
tuInit();
/* ở chế độ làm bài, tự luyện: tiêu đề chính là tên bài; tên trang (đang ẩn) không còn là thẻ h1 */
if(document.body.dataset.view==='quiz'){const h=document.querySelector('h1.brand');if(h){const d=document.createElement('div');d.className=h.className;d.innerHTML=h.innerHTML;h.replaceWith(d)}}
/* thanh đầu trang chung, đánh dấu mục Tự luyện */
function tuBar(){const b=document.querySelector('.app .tcbar');if(!b)return'';const c=b.cloneNode(true);c.querySelectorAll('.tcnav a').forEach(a=>{a.removeAttribute('aria-current');if(/tuluyen=1/.test(a.getAttribute('href')))a.setAttribute('aria-current','page')});return c.outerHTML}
