
/* ================= Giao diện ================= */
const LS_KEY='xuong-de-thi-v1'+MON.ls;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function defYear(){const d=new Date(),y=d.getFullYear();return d.getMonth()>=7?`${y} – ${y+1}`:`${y-1} – ${y}`}
function loadState(){try{return JSON.parse(localStorage.getItem(LS_KEY)||'{}')}catch(e){return{}}}
function saveState(){try{localStorage.setItem(LS_KEY,JSON.stringify(state))}catch(e){}}
/* Kì thi mở sẵn theo ngày trong năm: 1/8 – 14/11 giữa kì I, 15/11 – 17/1 cuối kì I (học kì I kết thúc trước 18/1),
   18/1 – 31/3 giữa kì II, 1/4 – 31/7 cuối kì II. */
function kiTheoNgay(d=new Date()){const n=(d.getMonth()+1)*100+d.getDate();return n>=1115||n<118?'ck1':n<401?'gk2':n<801?'ck2':'gk1'}
/* Link mở sẵn đề (nút “Chép link đề này”):
     ?lop=9&ki=ck1                  đủ để mở đúng lớp, đúng kì
     thêm kho= (co_ban|nang_cao), ct= (cấu trúc), cs= (cấu trúc tự chọn: n1_p1_n2_n3_p3_n4), ma= (mã đề), nv= (số mã hoán vị), rong=1 (câu mở rộng)
     bk= (phạm vi bài của đề ở trang Vật lí, Hoá học, ví dụ 1-6; trang Khoa học tự nhiên L1-6.H18-19.S36-38)
     phiếu bài tập: ?lop=7&phieu=1&bai=3.4&so=10&loai=mix
     tu= nơi đăng link (zalo, fb1…), chỉ để thống kê.
   Mục không ghi trong link lấy giá trị mặc định, để ai mở cũng thấy cùng một đề. Giá trị sai được sửa ở phần kiểm tra ngay bên dưới. */
const LINK_KEYS=['lop','ki','bk','kho','ct','cs','ma','nv','rong','phieu','bai','so','loai','tu'];
function linkState(q){
  const P=new URLSearchParams(q);if(!P.has('lop')||P.get('lam')==='1'||P.get('tuluyen')==='1'||P.has('moingay'))return null;
  const o={grade:+P.get('lop'),kind:P.get('ki')||kiTheoNgay(),diff:P.get('kho')||'chuan',struct:P.get('ct')||'chuan',code:P.get('ma')||'101',nv:+P.get('nv')||1,ext:P.get('rong')==='1',
    mode:P.get('phieu')==='1'?'ws':'exam',wsn:+P.get('so')||10,wsk:P.get('loai')||'mix',tab:'exam'};
  if(P.get('cs')){const v=P.get('cs').split('_').map(Number);o.cs={};['n1','p1','n2','n3','p3','n4'].forEach((k,i)=>o.cs[k]=v[i])}
  o.bk=MON.ls?pvDoc(P.get('bk')):null;
  if(P.get('bai'))o.bai=P.get('bai').split('.').map(Number).filter(n=>n>0);
  return o;
}
/* Tham số của link mở lại đúng đề hoặc phiếu đang xem; bỏ mục trùng mặc định cho link ngắn */
function linkParams(){
  const p=new URLSearchParams({lop:state.grade});
  if(state.mode==='ws'){p.set('phieu','1');p.set('bai',wsSel().join('.'));if(state.wsn!==10)p.set('so',state.wsn);if(state.wsk!=='mix')p.set('loai',state.wsk)}
  else{p.set('ki',state.kind);if(pvDang())p.set('bk',pvDang().join('-'));if(state.struct!=='chuan')p.set('ct',state.struct);if(state.struct==='custom')p.set('cs',['n1','p1','n2','n3','p3','n4'].map(k=>state.cs[k]).join('_'));if(state.nv>1)p.set('nv',state.nv)}
  if(state.diff!=='chuan')p.set('kho',state.diff);if(state.ext)p.set('rong','1');
  p.set('ma',state.code);return p;
}
const SAVED=loadState(),LINK=linkState(location.search);
const state=Object.assign({grade:8,kind:'gk1',code:'101',nv:1,dept:'',school:'',year:defYear(),time:MON.phut||90,sol:true,tab:'exam',diff:'chuan',struct:'chuan',cs:null,ext:false,mode:'exam',les:{},wsn:10,wsk:'mix'},SAVED,LINK||{});
if(!['exam','ws'].includes(state.mode))state.mode='exam';
if(!state.les||typeof state.les!=='object')state.les={};
if(LINK){if(LINK.bai)state.les[LINK.grade]=LINK.bai;delete state.bai}
/* pv: phạm vi bài tự chọn theo từng lớp, kì ({'11gk1':[1,6]}; trang Khoa học tự nhiên: {'9gk1':['L1-6.H18-19']}, day: 'ss' dạy song song, 'nt' nối tiếp); link không ghi phạm vi thì dùng phạm vi mặc định */
if(!state.pv||typeof state.pv!=='object')state.pv={};
if(LINK){const k=''+LINK.grade+LINK.kind;if(LINK.bk)state.pv[k]=LINK.bk;else if(MON.day)state.pv[k]=['ss'];else delete state.pv[k];delete state.bk}
if(![10,15,20,30].includes(+state.wsn))state.wsn=10;state.wsn=+state.wsn;
if(!['mix','nlc','ds','tln','tl'].includes(state.wsk))state.wsk='mix';
if(state.term&&!loadState().kind){state.kind=/ck1/.test(state.term)?'ck1':'gk1'}   /* tương thích bản cũ */
delete state.term;
/* kp = 1: thầy cô đã tự bấm chọn kì, giữ nguyên lựa chọn đó. Chưa tự chọn thì kì đi theo ngày; kì đến từ link được giữ tới hết mùa thi (ks).
   Bản cũ không ghi kp và luôn lưu sẵn “Giữa kì I”, nên “Giữa kì I” của bản cũ coi như chưa chọn. */
{const k=kiTheoNgay();
 if(LINK)state.kp=0;
 else if(!SAVED.kp&&!SAVED.ks){if(state.kind==='gk1')state.kind=k;else state.kp=1}
 else if(!SAVED.kp&&SAVED.ks!==k)state.kind=k;
 state.ks=k}
/* đã nhận link thì bỏ các mục đó khỏi thanh địa chỉ, để thầy cô đổi đề rồi tải lại trang không bị quay về đề trong link */
if(LINK)try{const u=new URL(location.href);LINK_KEYS.forEach(k=>u.searchParams.delete(k));history.replaceState(null,'',u)}catch(e){}
if(!(state.grade>=1&&state.grade<=12))state.grade=8;
if(MON.lop&&!MON.lop.includes(state.grade))state.grade=MON.lop[0];   /* môn chỉ có một số lớp */
if(!['gk1','ck1','gk2','ck2','tn'].includes(state.kind))state.kind='gk1';
Object.defineProperty(state,'term',{get(){const t=state.grade===8?state.kind:state.grade+state.kind,v=MON.ls&&(state.pv[''+state.grade+state.kind]||(MON.day&&[state.day]));return Array.isArray(v)?pvTerm(t,...v):t},enumerable:false});
function pvDang(){const b=MON.ls&&BLUEPRINT[state.term];return b&&b.pv||null}   /* [bài đầu, bài cuối] nếu đang dùng phạm vi tự chọn */
/* Chỉ lớp có đề học kì II mới chọn được kì II; các lớp khác quay về kì I tương ứng */
const termOf=(g,k)=>g===8?k:g+k;
const termOK=t=>!!BLUEPRINT[t]||(t==='9tn'&&!MON.ls);   /* 9tn: đề ôn thi vào lớp 10 (v10.js) */
function fixKind(){
  if(state.grade<=3){state.kind=/2$/.test(state.kind)?'ck2':'ck1';return}   /* lớp 1, 2, 3: cuối học kì I hoặc cuối năm */
  if(!termOK(state.term))state.kind=state.kind==='tn'?'ck1':state.kind.replace('2','1');if(!termOK(state.term))state.kind='gk1'}
fixKind();
const ROM10=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
if(!DIFFS[state.diff])state.diff='chuan';
if(!(state.struct==='custom'||state.struct==='tl100'||state.struct==='tlhcm'||STRUCTS[state.struct]))state.struct='chuan';
if(!state.cs||typeof state.cs!=='object')state.cs={...STRUCTS.chuan};
['n1','n2','n3','n4','p1','p3'].forEach(k=>state.cs[k]=+state.cs[k]);
let lastGoodStruct=STRUCTS.chuan;
/* Cấu trúc đang dùng; nếu ô tuỳ chỉnh chưa hợp lệ thì giữ khung hợp lệ gần nhất. */
function curStruct(){
  const s=state.struct==='custom'?state.cs:STRUCTS[state.struct]||STRUCTS.chuan;
  if(!structCheck(s)){lastGoodStruct={...s};return lastGoodStruct}
  return lastGoodStruct;
}
state.code=String(state.code||'').replace(/\D/g,'').slice(0,3)||'101';
state.nv=Math.min(4,Math.max(1,+state.nv||1));
state.time=Math.min(180,Math.max(15,+state.time||90));
if(!['key','mx'].includes(state.tab))state.tab='exam';

const pts=n=>String(Math.round(n*100)/100).replace('.',',');
const LET='ABCD';
const dots=(n)=>'…'.repeat(n);

function optClass(opts){
  if(opts.some(o=>o.indexOf('class="fr"')>=0))return 'c2';
  const m=Math.max(...opts.map(o=>strip(o).length));
  return m<=12?'c4':m<=34?'c2':'c1';
}
/* bp.phut: thời gian riêng của kì (đề ôn tốt nghiệp Vật lí, Hoá học: 50 phút), dùng khi thầy cô chưa sửa ô thời gian */
function gioDe(bp){return bp&&bp.phut&&state.time===MON.phut?bp.phut:state.time}
function partTitles(bp){
  const nN=bp.nlc.length,nD=bp.ds.length,nT=bp.tln.length,nL=bp.tl.length;
  const p1=nN*bp.pn,p2=nD*4*PTS.dsItem,p3=nT*bp.pt,p4=tlTotal(bp);
  const rom={},R=['I','II','III','IV'];let r=0;
  [['nlc',nN],['ds',nD],['tln',nT],['tl',nL]].forEach(([k,n])=>{if(n>0)rom[k]=R[r++]});
  /* ma trận trường kiểu đề tốt nghiệp (pp): mỗi phần đánh số lại từ câu 1, nhãn câu dạng I.3, II.1, III.2 */
  const pp=!!(bp.phan||bp.mx&&bp.mx.phan),s2=pp?1:nN+1,s3=pp?1:nN+nD+1,s4=pp?1:nN+nD+nT+1,st={nlc:1,ds:s2,tln:s3,tl:s4};
  return{nN,nD,nT,nL,p1,p2,p3,p4,rom,s2,s3,s4,pp,lab:(k,i)=>pp?`${rom[k]}.${i+1}`:st[k]+i};
}
function examHTML(v,bp,idx){
  if(bp.th)return thExamHTML(v,bp,idx);
  const P=partTitles(bp);
  let n=0,h=`<article class="sheet exam${idx>0?' pb':''}">`;
  h+=`<header class="eh"><div class="l">
    <div>${state.dept?esc(state.dept.toUpperCase()):bp.v10?'SỞ GIÁO DỤC VÀ ĐÀO TẠO '+dots(8):bp.grade>=10?'SỞ GD&amp;ĐT '+dots(12):'PHÒNG GD&amp;ĐT '+dots(12)}</div>
    <div class="school">${state.school?'TRƯỜNG '+bp.school+' '+esc(state.school):'TRƯỜNG '+bp.school+' '+dots(12)}</div>
    <div class="rule"></div>
    <div class="code">Mã đề: ${esc(v.code)}</div>
  </div><div class="r">
    <div class="title">${bp.title}</div>
    <div class="sub">NĂM HỌC ${esc(state.year||dots(8))}</div>
    <div class="sub">${bp.v10?'MÔN: TOÁN':'MÔN: '+monL(bp.grade).hoa+(bp.phut?'':' – LỚP '+bp.grade)}</div>
    <div><i>Thời gian làm bài: ${bp.v10&&state.time===90?120:gioDe(bp)} phút (không kể thời gian phát đề)</i></div>
  </div></header>
  <div class="nameline"><span>Họ và tên: ${dots(18)}</span><span>Lớp: ${dots(6)}</span><span>SBD: ${dots(6)}</span></div>`;
  if(bp.cho)h+=`<p class="cho"><i>${bp.cho}</i></p>`;
  if(P.nN)h+=`<div class="part">PHẦN ${P.rom.nlc}. Câu trắc nghiệm nhiều phương án lựa chọn. (${pts(P.p1)} điểm)<small>Thí sinh trả lời từ câu 1 đến câu ${P.nN}. Mỗi câu hỏi thí sinh chỉ chọn một phương án.</small></div>`;
  v.nlc.forEach(q=>{
    n++;
    h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> ${q.stem}</div><div class="opts ${optClass(q.opts)}">${q.opts.map((o,i)=>`<div><b>${LET[i]}.</b> ${o}</div>`).join('')}</div></div>`;
  });
  if(P.pp)n=0;
  if(P.nD)h+=`<div class="part">PHẦN ${P.rom.ds}. Câu trắc nghiệm đúng sai. (${pts(P.p2)} điểm)<small>Thí sinh trả lời từ câu ${P.s2} đến câu ${P.s2+P.nD-1}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</small></div>`;
  v.ds.forEach(q=>{
    n++;
    h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> ${q.stem}</div><ol class="ys">${q.items.map((it,i)=>`<li><b>${'abcd'[i]})</b> ${it.text}</li>`).join('')}</ol></div>`;
  });
  if(P.pp)n=0;
  if(P.nT)h+=`<div class="part">PHẦN ${P.rom.tln}. Câu trắc nghiệm trả lời ngắn. (${pts(P.p3)} điểm)<small>Thí sinh trả lời từ câu ${P.s3} đến câu ${P.s3+P.nT-1}. Chỉ ghi kết quả, không cần trình bày lời giải.</small></div>`;
  v.tln.forEach(q=>{
    n++;
    h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> ${q.stem}</div></div>`;
  });
  if(P.pp)n=0;
  if(P.nL)h+=`<div class="part">PHẦN ${P.rom.tl}. Tự luận. (${pts(P.p4)} điểm)<small>Thí sinh trình bày lời giải từ câu ${P.s4} đến câu ${P.s4+P.nL-1}.</small></div>`;
  v.tl.forEach(q=>{
    n++;
    const sp=q.parts.length>1&&q.parts[0].html.includes('<br>')?q.parts[0].html.split('<br>'):null;
    h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> (${pts(q.parts.reduce((a,p)=>a+p.pts,0))} điểm)${sp?' '+sp[0]:''}</div>`;
    q.parts.forEach((p,j)=>{const ph=j===0&&sp?sp.slice(1).join('<br>'):p.html;h+=q.parts.length>1?`<div class="tl-part"><b>${'abcd'[j]})</b> ${ph} <i>(${pts(p.pts)} điểm)</i></div>`:`<div class="tl-part">${ph}</div>`});
    h+='</div>';
  });
  h+=`<div class="endmark">— HẾT —</div><p class="endnote">Thí sinh không được sử dụng tài liệu. Cán bộ coi thi không giải thích gì thêm.</p><div class="brandline">${MON.xuong} · Mã đề ${esc(v.code)}</div></article>`;
  return h;
}
const UNIT_TXT=u=>u&&/^[A-Za-zÀ-ỹĐđ]/.test(u)?' '+u:(u||'');
function keyHTML(base,vs,bp){
  if(bp.th)return thKeyHTML(base,vs,bp);
  const P=partTitles(bp),tot=P.p1+P.p2+P.p3+P.p4;
  let h=`<article class="sheet key"><div class="kh"><h2>Đáp án và hướng dẫn chấm</h2><p><b>${bp.title}</b> · ${bp.mon} · Năm học ${esc(state.year)}</p><p>Tổng điểm: ${pts(tot)}</p></div>`;
  vs.forEach(v=>{
    h+=`<section class="kblock"><h3>Mã đề ${esc(v.code)}</h3>`;
    if(P.nN)h+=`<div class="ksmall"><b>Phần ${P.rom.nlc}</b> (${pts(P.p1)} đ, mỗi câu ${pts(bp.pn)} đ)</div><table class="kt"><tr class="hi"><th>Câu</th>${v.nlc.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr><tr><th>ĐA</th>${v.nlc.map(q=>`<td><b>${LET[q.ans]}</b></td>`).join('')}</tr></table>`;
    if(P.nD)h+=`<div class="ksmall"><b>Phần ${P.rom.ds}</b> (${pts(P.p2)} đ). Mỗi câu: đúng 1 ý được 0,1 đ; 2 ý được 0,25 đ; 3 ý được 0,5 đ; cả 4 ý được 1,0 đ.</div><table class="kt"><tr class="hi"><th>Câu</th><th>a)</th><th>b)</th><th>c)</th><th>d)</th></tr>${v.ds.map((q,i)=>`<tr><th>${P.s2+i}</th>${q.items.map(it=>`<td><b>${it.truth?'Đúng':'Sai'}</b></td>`).join('')}</tr>`).join('')}</table>`;
    if(P.nT)h+=`<div class="ksmall"><b>Phần ${P.rom.tln}</b> (${pts(P.p3)} đ, mỗi câu ${pts(bp.pt)} đ)</div><table class="kt"><tr class="hi"><th>Câu</th>${v.tln.map((_,i)=>`<th>${P.s3+i}</th>`).join('')}</tr><tr><th>ĐA</th>${v.tln.map(q=>`<td><b>${fmtAns(q.ans)}${UNIT_TXT(q.unit)}</b></td>`).join('')}</tr></table>`;
    h+='</section>';
  });
  const v0=vs[0];
  /* Ghi chú các câu mở rộng (ngoài SGK) để giáo viên chủ động dặn học sinh */
  const exts=[...v0.nlc.map((q,i)=>[P.lab('nlc',i),q]),...v0.ds.map((q,i)=>[P.lab('ds',i),q]),...v0.tln.map((q,i)=>[P.lab('tln',i),q]),...v0.tl.map((q,i)=>[P.lab('tl',i),q])].filter(([,q])=>q.ext);
  if(exts.length)h+=`<section class="ksec"><p class="ksmall"><b>Lưu ý câu mở rộng</b> (theo mã đề ${esc(v0.code)}): ${exts.map(([n,q])=>`Câu ${n} – ${q.ext}`).join('; ')}.</p></section>`;
  if(P.nL)h+=`<section class="ksec"><h3>Phần ${P.rom.tl}. Tự luận (${pts(P.p4)} điểm)</h3><p class="ksmall">Mọi cách giải đúng khác đều cho điểm tối đa của ý đó. Điểm toàn bài không làm tròn.</p>`;
  v0.tl.forEach((q,i)=>{
    h+=`<div class="lg"><div class="qs"><b>Câu ${P.s4+i}</b> (${pts(q.parts.reduce((a,p)=>a+p.pts,0))} điểm)</div>`;
    q.parts.forEach((p,j)=>{h+=q.parts.length>1?`<div class="why"><b>${'abcd'[j]})</b> (${pts(p.pts)} điểm) ${q.sol[j]}</div>`:`<div class="why">${q.sol[j]}</div>`});
    h+='</div>';
  });
  if(P.nL)h+='</section>';
  if(state.sol&&P.nN+P.nD+P.nT>0){
    h+=`<section class="ksec"><h3>Lời giải chi tiết phần trắc nghiệm (theo mã đề ${esc(v0.code)})</h3>`;
    const ph=(k,t)=>P.pp&&v0[k].length?`<p class="ksmall"><b>Phần ${P.rom[k]}. ${t}</b></p>`:'';
    h+=ph('nlc','Nhiều phương án lựa chọn');
    v0.nlc.forEach((q,i)=>{
      h+=`<div class="lg"><div class="qs"><b>Câu ${i+1}.</b> ${q.stem} <b>Đáp án ${LET[q.ans]}:</b> ${q.opts[q.ans]}</div><div class="why small">${q.sol}</div></div>`;
    });
    h+=ph('ds','Đúng sai');
    v0.ds.forEach((q,i)=>{
      h+=`<div class="lg"><div class="qs"><b>Câu ${P.s2+i}.</b> ${q.stem}</div>${q.items.map((it,j)=>`<div class="why small"><b>${'abcd'[j]}) ${it.truth?'Đúng':'Sai'}.</b> ${it.why}</div>`).join('')}</div>`;
    });
    h+=ph('tln','Trả lời ngắn');
    v0.tln.forEach((q,i)=>{
      h+=`<div class="lg"><div class="qs"><b>Câu ${P.s3+i}.</b> ${q.stem} <b>Đáp án: ${fmtAns(q.ans)}${UNIT_TXT(q.unit)}</b></div><div class="why small">${q.sol}</div></div>`;
    });
    h+='</section>';
  }
  const m=matrixOf(base);
  const cols=[['nlc','nN','(câu)',1],['ds','nD','(ý)',4],['tln','nT','(câu)',1],['tl','nL','(câu)',1]].filter(c=>P[c[1]]>0);
  h+=`<section class="ksec"><h3>Tóm tắt ma trận của đề này</h3><p class="ksmall noprint">Ma trận và bản đặc tả đầy đủ theo mẫu Công văn 7991 ở thẻ <b>Ma trận</b>.</p><table class="kt mx"><tr class="hi"><th class="l">${bp.tn?'Chủ đề':'Chương'}</th>${cols.map(c=>`<th>Phần ${P.rom[c[0]]}<br>${c[2]}</th>`).join('')}<th>Điểm</th><th>Tỉ lệ</th></tr>`;
  bp.chapters.forEach(c=>{const r=m.rows[c];h+=`<tr><td class="l">${bp.tn?`Chủ đề ${c-100}`:chLb(bp,c)}${bp.tn?'. '+bp.chName[c]:''}</td>${cols.map(k=>`<td>${r[k[0]]}</td>`).join('')}<td>${pts(r.pts)}</td><td>${Math.round(r.pts*10)}%</td></tr>`});
  h+=`<tr class="hi"><td class="l"><b>Tổng</b></td>${cols.map(k=>`<td>${P[k[1]]*k[3]}</td>`).join('')}<td>${pts(tot)}</td><td>100%</td></tr></table>`;
  const lvTxt=['NB','TH','VD','VDC'].map(k=>`${LV_NAME[k]} ${pts(m.pt[k])} đ (${Math.round(m.pt[k]*10)}%)`).join(' · ');
  h+=`<p class="ksmall">Mức độ nhận thức (độ khó ${DIFFS[base.diff].name}): ${lvTxt}. Mức độ do người soạn gán cho từng dạng câu, có thể khác với phân loại của trường; ${MON.vdc}.</p></section>`;
  /* Đối chiếu câu hỏi với bài học trong SGK (theo mã đề đầu tiên) */
  const byL={};[...v0.nlc.map((q,i)=>[P.lab('nlc',i),q]),...v0.ds.map((q,i)=>[P.lab('ds',i),q]),...v0.tln.map((q,i)=>[P.lab('tln',i),q]),...v0.tl.map((q,i)=>[P.lab('tl',i),q])].forEach(([n,q])=>(q.les||[]).forEach(l=>{(byL[l]=byL[l]||[]).push(n)}));
  const ls=Object.keys(byL).map(Number).sort((a,b)=>a-b);
  if(!bp.tn&&ls.length&&typeof LESSON_TITLES!=='undefined'&&LESSON_TITLES[bp.grade])h+=`<section class="ksec"><h3>Đối chiếu với bài học trong SGK ${monL(bp.grade).ten} ${bp.grade}</h3><p class="ksmall">Theo mã đề ${esc(v0.code)}; một câu có thể dùng kiến thức của nhiều bài.</p><table class="kt mx"><tr class="hi"><th class="l">Bài học</th><th class="l">Câu</th></tr>${ls.map(l=>`<tr><td class="l">Bài ${l}. ${LESSON_TITLES[bp.grade][l]}</td><td class="l">${[...new Set(byL[l])].join(', ')}</td></tr>`).join('')}</table></section>`;
  return h+'</article>';
}

/* Kí hiệu toán học theo sách giáo khoa: góc viết có dấu mũ (Â, ABC với mũ rộng), song song ∥. */
/* Căn viết liền trong chữ (√(a² + b²), √12, √x, ∛V…) đổi sang dấu căn có gạch ngang phủ hết biểu thức; bỏ qua hình SVG và thuộc tính của thẻ.
   Chỉ đổi lúc hiện ra trang nên ngân hàng câu hỏi và các bài kiểm tra vẫn đọc chữ như cũ. */
function veCan(h){
  if(!/[√∛∜]/.test(h))return h;
  const the=(s,i)=>s.indexOf('>',i)+1;
  /* vị trí ngay sau dấu đóng ngoặc (hoặc thẻ đóng) khớp với chỗ mở tại i; −1 nếu không khớp hay thẻ bên trong chưa đóng */
  const dong=(s,i,mo)=>{let n=0,t=0;for(;i<s.length;){
    if(s[i]==='<'){const j=the(s,i);if(!j)return -1;if(s[i+1]==='/')t--;else if(!/^<(?:br|img)/.test(s.slice(i,i+4)))t++;i=j;if(t<0)return -1;if(!mo&&!t)return i;continue}
    if(mo){if(s[i]==='(')n++;else if(s[i]===')'&&!--n)return t?-1:i+1}i++}return -1};
  const can=(k,x)=>k==='√'?`<span class="rt">√<span class="ov">${x}</span></span>`:`<span class="cb"><sup>${k==='∛'?3:4}</sup><span class="rt">√<span class="ov">${x}</span></span></span>`;
  const doi=s=>{let o='',i=0;while(i<s.length){
    if(s[i]==='<'){const j=/^<svg/.test(s.slice(i,i+4))?s.indexOf('</svg>',i)+6:the(s,i);if(j<=i)return o+s.slice(i);o+=s.slice(i,j);i=j;continue}
    if(!'√∛∜'.includes(s[i])||s.startsWith('<span class="ov"',i+1)){o+=s[i++];continue}
    const k=s[i],r=s.slice(i+1);let j=-1,x='';
    if(r[0]==='('){j=dong(r,0,true);x=r.slice(1,j-1)}
    else if(/^<span class="(?:fr|ol|vc)/.test(r)){j=dong(r,0);x=r.slice(0,j)}
    else{const m=r.match(/^(?:\d+(?:[.,]\d+)*(?:(?:&nbsp;|\u00a0| )\d{3}(?!\d))*|(?:<i>[^<]{1,3}<\/i>|[A-ZΔ]{1,3}|(?![fgh]\()[a-zα-ω](?![a-zà-ỹ]))(?:<sub>[^<]*<\/sub>|[₀-₉′])*(?:[²³]|<sup>\d<\/sup>)?)/);if(m){j=m[0].length;x=m[0]}}
    if(j<0){o+=s[i++];continue}
    o+=can(k,doi(x));i+=1+j}return o};
  return doi(h);
}
function prettyMath(h){
  const hat=x=>{const t=x.replace(/<[^>]+>/g,'');return `<span class="hw ${t.length>1?'hn':'h1'}"><i>${t}</i></span>`;};
  return veCan(h)
    .replace(/∠\s*(<i>[^<]*<\/i>|[A-Za-z]{1,3})/g,(m,x)=>hat(x))
    .replace(/(\s)\/\/(\s)/g,'$1∥$2')
    /* dấu trừ đứng ngay trước phân số: tách ra một chút cho dễ nhìn */
    .replace(/−<span class="fr">/g,'−<span class="fr ng">');
}


/* ---- Lịch sử đề đã tạo (chỉ lưu trong trình duyệt này) ---- */
const HIST_KEY='xuong-de-thi-hist-v1'+MON.ls,HIST_MAX=60;
function loadHist(){try{const a=JSON.parse(localStorage.getItem(HIST_KEY)||'[]');return Array.isArray(a)?a.filter(h=>h&&Array.isArray(h.fp)):[]}catch(e){return[]}}
function saveHist(a){try{localStorage.setItem(HIST_KEY,JSON.stringify(a.slice(0,HIST_MAX)))}catch(e){}}
function recordHist(ex){
  const a=loadHist().filter(h=>!(h.t===histKey(ex)&&h.d===ex.diff&&h.c===ex.base));
  a.unshift({t:histKey(ex),d:ex.diff,c:ex.base,fp:examFP(ex)});saveHist(a);
}
/* dòng so sánh với các đề đã tạo: chỉ hiện (kèm nút xoá) khi có đề để so */
function setHist(t){const h=$('#histHint');h.textContent=t;h.hidden=!t;$('#clearHist').hidden=!t}
function histNote(ex){
  const all=loadHist().filter(h=>h.t===histKey(ex)&&!(h.d===ex.diff&&h.c===ex.base));
  if(!all.length)return'';
  const o=overlapOf(ex,all);
  return `Trùng ${o.exact}/${o.n} câu với ${all.length} đề đã tạo.`;
}

/* NB: nhận biết, TH: thông hiểu, VD: vận dụng, VDC: vận dụng cao (cách viết tắt quen thuộc với giáo viên) */
const DIFF_HINT7={co_ban:'NB\u00a033–50% · TH\u00a035–53% · VD\u00a015–25% · không có VDC',chuan:'Theo CV 7991: NB\u00a033–40% · TH\u00a030–38% · VD\u00a020% · VDC\u00a010%',nang_cao:'NB\u00a010% · TH\u00a013–23% · VD\u00a043–53% · VDC\u00a025%'};
const DIFF_HINT_TN={co_ban:'Dễ hơn đề thật, nhiều câu NB và TH.',chuan:'Sát đề thật; câu cuối Phần III là xác suất VDC.',nang_cao:'Khó hơn đề thật; 2 câu cuối Phần III là xác suất VDC.'};
const DIFF_HINT_TH={co_ban:'Mức 1: 6 đ · Mức 2: 3 đ · Mức 3: 1 đ',chuan:'Mức 1: 5 đ · Mức 2: 3 đ · Mức 3: 2 đ',nang_cao:'Mức 1: 4 đ · Mức 2: 3 đ · Mức 3: 3 đ'};
const DIFF_HINT11={co_ban:'NB\u00a027–45% · TH\u00a030–58% · VD\u00a015–25% · không có VDC',chuan:'Gần CV 7991: NB\u00a027–40% · TH\u00a030–43% · VD\u00a020% · VDC\u00a010%',nang_cao:'NB\u00a010% · TH\u00a013–27% · VD\u00a038–53% · VDC\u00a025%'};
/* Toán 10, 11, 12 kiểu thi tốt nghiệp (không tự luận): DIFFS12TN trong core3.js */
const DIFF_HINT12TN={co_ban:'NB\u00a045% · TH\u00a040% · VD\u00a015% · không có VDC',chuan:'Theo CV 7991: NB\u00a040% · TH\u00a030% · VD\u00a030%',nang_cao:'NB\u00a010% · TH\u00a013–23% · VD\u00a063–73% · VDC\u00a05%'};
const DIFF_HINT={co_ban:'NB\u00a040–45% · TH\u00a035–40% · VD\u00a020% · không có VDC',chuan:'Theo CV 7991: NB\u00a038–40% · TH\u00a030–33% · VD\u00a020% · VDC\u00a010%',nang_cao:'NB\u00a010% · TH\u00a013–23% · VD\u00a043–53% · VDC\u00a025%'};

/* ================= Phiếu bài tập theo bài học ================= */
function wsSel(){/* các bài đang chọn của lớp hiện tại (hợp lệ) */
  const all=wsLessons(state.grade).map(l=>l.n);
  if(!Array.isArray(state.les[state.grade])){/* lần đầu: chọn sẵn bài đầu tiên có từ 10 dạng câu */
    const L=wsLessons(state.grade),f=L.find(l=>l.count>=10)||L[0];return[f.n];
  }
  return state.les[state.grade].map(Number).filter(n=>all.includes(n));
}
function renderLessonBox(){
  const L=wsLessons(state.grade),sel=new Set(wsSel()),names=WS_CH_NAMES[state.grade];
  const chs=[...new Set(L.map(l=>l.ch))];
  const mo=chs.find(c=>L.some(l=>l.ch===c&&sel.has(l.n)));/* mở sẵn chương đầu tiên có bài đang chọn; name="chuong": mở chương này thì chương kia tự đóng */
  const ten=c=>esc(names[c]).replace(/Bài (\d+) – (?=\d)/g,'Bài\u00a0$1\u00a0–\u00a0');/* "(Bài 2 – 4)" không bị ngắt giữa chừng */
  $('#lesBox').innerHTML=chs.map(c=>{const ls=L.filter(l=>l.ch===c);
    return`<details name="chuong"${c===mo?' open':''}><summary><span>${c===100?'Ôn thi tốt nghiệp THPT (theo đề chính thức 2025)':MON.chDu?ten(c):`${state.grade<=5?'Chủ đề '+c:'Chương '+ROM10[c]}. ${ten(c)}`}</span><span class="dachon"></span></summary>${ls.map(l=>`<label><input type="checkbox" value="${l.n}"${sel.has(l.n)?' checked':''}><span>${lesLb(l.n)}. ${esc(l.title)} <span class="cnt">(${l.count} dạng)</span></span></label>`).join('')}</details>`}).join('');
  lesSum();
}
const lesDv=les=>les.every(n=>n>100)?'chuyên đề':les.some(n=>n>100)?'mục':'bài';
/* dòng tóm tắt trên ô chọn bài và số bài đã chọn của từng chương */
function lesSum(){
  const les=wsSel(),e=$('#lesSum');
  e.textContent=!les.length?'Bấm để chọn bài':les.length===1?`${lesLb(les[0])}. ${LESSON_TITLES[state.grade][les[0]]}`:`Đã chọn ${les.length} ${lesDv(les)}`;
  e.parentNode.classList.toggle('trong',!les.length);
  document.querySelectorAll('#lesBox details').forEach(d=>{const c=[...d.querySelectorAll('input:checked')].map(i=>+i.value);d.querySelector('.dachon').textContent=c.length?`${c.length} ${lesDv(c)}`:''});
}
const lesLb=n=>n>100?`Chuyên đề ${n-100}`:`Bài ${n}`;
const wsIsTN=les=>les.length&&les.every(n=>n>100);
function wsTitleLes(g,les){
  return les.length<=2?les.map(n=>`${lesLb(n)}. ${LESSON_TITLES[g][n]}`).join('; '):(wsIsTN(les)?`Chuyên đề ${les.map(n=>n-100).join(', ')}`:les.map(lesLb).join(', '));
}
function wsHTML(w){
  const g=w.grade;let n=0;
  let h=`<article class="sheet exam ws">`;
  h+=`<header class="eh"><div class="l">
    <div>${state.dept?esc(state.dept.toUpperCase()):(g>=10?'SỞ':'PHÒNG')+' GD&amp;ĐT '+dots(12)}</div>
    <div class="school">${'TRƯỜNG '+(g>=10?'THPT':g>=6?'THCS':'TIỂU HỌC')+' '+(state.school?esc(state.school):dots(12))}</div>
    <div class="rule"></div>
    <div class="code">Mã phiếu: ${esc(w.code)}</div>
  </div><div class="r">
    <div class="title">${wsIsTN(w.lessons)?'PHIẾU ÔN THI TỐT NGHIỆP THPT':'PHIẾU BÀI TẬP'}</div>
    <div class="sub">MÔN: ${monL(g).hoa} – LỚP ${g}</div>
    <div><i>${esc(wsTitleLes(g,w.lessons))}</i></div>
  </div></header>
  <div class="nameline"><span>Họ và tên: ${dots(18)}</span><span>Lớp: ${dots(6)}</span><span>Ngày: ${dots(6)}</span></div>`;
  const R=['I','II','III','IV'];let r=0;
  if(w.nlc.length){h+=`<div class="part">${R[r++]}. Trắc nghiệm nhiều phương án lựa chọn<small>Khoanh tròn chữ cái đứng trước phương án đúng.</small></div>`;
    w.nlc.forEach(q=>{n++;h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> ${q.stem}</div><div class="opts ${optClass(q.opts)}">${q.opts.map((o,i)=>`<div><b>${LET[i]}.</b> ${o}</div>`).join('')}</div></div>`})}
  if(w.ds.length){h+=`<div class="part">${R[r++]}. Trắc nghiệm đúng sai<small>Ghi Đ (đúng) hoặc S (sai) vào cuối mỗi ý a), b), c), d).</small></div>`;
    w.ds.forEach(q=>{n++;h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> ${q.stem}</div><ol class="ys">${q.items.map((it,i)=>`<li><b>${'abcd'[i]})</b> ${it.text} …</li>`).join('')}</ol></div>`})}
  if(w.tln.length){h+=`<div class="part">${R[r++]}. Trả lời ngắn<small>Ghi kết quả vào chỗ trống.</small></div>`;
    w.tln.forEach(q=>{n++;h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b> ${q.stem}</div><div class="ansline">Đáp số: ${dots(14)}</div></div>`})}
  if(w.tl.length){h+=`<div class="part">${R[r++]}. Tự luận<small>Trình bày lời giải.</small></div>`;
    w.tl.forEach(q=>{n++;
      const sp=q.parts.length>1&&q.parts[0].html.includes('<br>')?q.parts[0].html.split('<br>'):null;
      h+=`<div class="q" data-id="${q.id||''}"><div class="qs"><b>Câu ${n}.</b>${sp?' '+sp[0]:''}</div>`;
      q.parts.forEach((p,j)=>{const ph=j===0&&sp?sp.slice(1).join('<br>'):p.html;h+=q.parts.length>1?`<div class="tl-part"><b>${'abcd'[j]})</b> ${ph}</div>`:`<div class="tl-part">${ph}</div>`});
      h+='</div>'})}
  h+=`<div class="endmark">— HẾT —</div><div class="brandline">${MON.xuong} · Phiếu ${esc(w.code)}</div></article>`;
  return h;
}
function wsKeyHTML(w){
  const g=w.grade,s2=w.nlc.length+1,s3=s2+w.ds.length,s4=s3+w.tln.length;
  let h=`<article class="sheet key"><div class="kh"><h2>Đáp án phiếu bài tập</h2><p><b>${monL(g).ten} ${g}</b> · ${esc(wsTitleLes(g,w.lessons))} · Mã phiếu ${esc(w.code)}</p></div>`;
  if(w.nlc.length)h+=`<div class="ksmall"><b>Trắc nghiệm nhiều phương án</b></div><table class="kt"><tr class="hi"><th>Câu</th>${w.nlc.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr><tr><th>ĐA</th>${w.nlc.map(q=>`<td><b>${LET[q.ans]}</b></td>`).join('')}</tr></table>`;
  if(w.ds.length)h+=`<div class="ksmall"><b>Trắc nghiệm đúng sai</b></div><table class="kt"><tr class="hi"><th>Câu</th><th>a)</th><th>b)</th><th>c)</th><th>d)</th></tr>${w.ds.map((q,i)=>`<tr><th>${s2+i}</th>${q.items.map(it=>`<td><b>${it.truth?'Đ':'S'}</b></td>`).join('')}</tr>`).join('')}</table>`;
  if(w.tln.length)h+=`<div class="ksmall"><b>Trả lời ngắn</b></div><table class="kt"><tr class="hi"><th>Câu</th>${w.tln.map((_,i)=>`<th>${s3+i}</th>`).join('')}</tr><tr><th>ĐA</th>${w.tln.map(q=>`<td><b>${fmtAns(q.ans)}${UNIT_TXT(q.unit)}</b></td>`).join('')}</tr></table>`;
  const exts=[...w.nlc.map((q,i)=>[i+1,q]),...w.ds.map((q,i)=>[s2+i,q]),...w.tln.map((q,i)=>[s3+i,q]),...w.tl.map((q,i)=>[s4+i,q])].filter(([,q])=>q.ext);
  if(exts.length)h+=`<p class="ksmall"><b>Lưu ý câu mở rộng:</b> ${exts.map(([n,q])=>`Câu ${n} – ${q.ext}`).join('; ')}.</p>`;
  if(w.tl.length){h+=`<section class="ksec"><h3>Hướng dẫn giải phần tự luận</h3>`;
    w.tl.forEach((q,i)=>{h+=`<div class="lg"><div class="qs"><b>Câu ${s4+i}</b></div>`;q.parts.forEach((p,j)=>{h+=q.parts.length>1?`<div class="why"><b>${'abcd'[j]})</b> ${q.sol[j]}</div>`:`<div class="why">${q.sol[j]}</div>`});h+='</div>'});
    h+='</section>'}
  if(state.sol&&w.nlc.length+w.ds.length+w.tln.length>0){
    h+=`<section class="ksec"><h3>Lời giải chi tiết phần trắc nghiệm</h3>`;
    w.nlc.forEach((q,i)=>{h+=`<div class="lg"><div class="qs"><b>Câu ${i+1}.</b> <b>Đáp án ${LET[q.ans]}:</b> ${q.opts[q.ans]}</div><div class="why small">${q.sol}</div></div>`});
    w.ds.forEach((q,i)=>{h+=`<div class="lg"><div class="qs"><b>Câu ${s2+i}.</b></div>${q.items.map((it,j)=>`<div class="why small"><b>${'abcd'[j]}) ${it.truth?'Đúng':'Sai'}.</b> ${it.why}</div>`).join('')}</div>`});
    w.tln.forEach((q,i)=>{h+=`<div class="lg"><div class="qs"><b>Câu ${s3+i}.</b> <b>Đáp án: ${fmtAns(q.ans)}${UNIT_TXT(q.unit)}</b></div><div class="why small">${q.sol}</div></div>`});
    h+='</section>'}
  /* phân bố theo bài và mức độ */
  const all=[...w.nlc,...w.ds,...w.tln,...w.tl],byL={},lv={NB:0,TH:0,VD:0,VDC:0};
  all.forEach(q=>{lv[q.lv]++;q.les.filter(l=>w.lessons.includes(l)).forEach(l=>byL[l]=(byL[l]||0)+1)});
  h+=`<section class="ksec"><h3>Thống kê phiếu</h3><p class="ksmall">${w.lessons.map(l=>`${lesLb(l)}: ${byL[l]||0} câu`).join(' · ')}.</p><p class="ksmall">Mức độ: ${['NB','TH','VD','VDC'].filter(k=>lv[k]).map(k=>`${LV_NAME[k]} ${lv[k]} câu`).join(' · ')}.</p></section>`;
  return h+'</article>';
}
function renderWS(){
  const les=wsSel();
  if(!les.length){
    const msg='<article class="sheet"><p style="text-align:center;margin:40px 0">Hãy chọn ít nhất một bài học ở cột bên trái để tạo phiếu.</p></article>';
    $('#examOut').innerHTML=msg;setQA(null);$('#keyOut').innerHTML=msg;$('#lesHint').textContent='Chưa chọn bài nào.';$('#wsWarn').textContent='';
    setModeLabels();return;
  }
  const w=buildWS({grade:state.grade,lessons:les,n:state.wsn,kind:state.wsk,diff:state.diff,code:state.code,ext:state.ext});setQA(w.qa);
  $('#examOut').innerHTML=prettyMath(wsHTML(w));
  wsPrintFit();
  $('#keyOut').innerHTML=prettyMath(wsKeyHTML(w));
  const got=w.nlc.length+w.ds.length+w.tln.length+w.tl.length,tot=Object.values(w.pools).reduce((a,b)=>a+b,0);
  $('#lesHint').textContent=`${les.length>1?les.map(lesLb).join(', ')+'. ':''}Có ${tot} dạng câu.`;
  const ww=[];
  if(got<state.wsn)ww.push(`Chỉ tạo được ${got} câu với lựa chọn này.`);
  if(w.repeats)ww.push(`Các bài đã chọn chưa đủ dạng câu khác nhau nên có ${w.repeats} câu cùng dạng với câu khác (khác số liệu). Chọn thêm bài${state.wsk==='mix'?' hoặc giảm số câu':', giảm số câu hoặc chọn “Trộn các loại”'} để ít lặp hơn.`);
  $('#wsWarn').textContent=ww.join(' ');
  $('#diffHint').textContent={co_ban:'Chủ yếu câu NB, TH.',chuan:'Câu NB, TH, VD.',nang_cao:'Câu TH, VD, VDC.'}[state.diff]+' Xếp từ dễ đến khó.';
  const wsName=wsIsTN(les)?'Phiếu ôn thi TN THPT':`Phiếu bài tập ${monL(state.grade).ten} ${state.grade}`;
  setMeta(`${wsName} · ${got} câu · mã phiếu ${state.code}`);
  setPrintTitle(`${wsName} – mã ${state.code}`);
  $('#tagline').textContent='Tạo phiếu bài tập '+MON.ten+' theo từng bài học trong SGK, có đáp án và lời giải. Mỗi mã phiếu là một phiếu khác.';
  $('#noteTxt').textContent='Phiếu do máy tạo, thầy cô đọc lướt trước khi phát cho học sinh.';setHist('');
}
/* Phiếu bài tập in A4 (vùng in 182 × 271 mm): nếu thu chữ từ 12pt xuống tối thiểu 10,5pt mà bớt được
   một trang thì thu; khoảng trống còn lại ở trang cuối chia cho các câu tự luận làm chỗ làm bài (dòng chấm).
   Đo trên một bản sao ẩn có cùng khổ và kiểu chữ khi in. */
const WS_PAGE_H=271/25.4*96-12;
function wsPrintFit(){
  const sh=document.querySelector('#examOut .sheet.ws');if(!sh)return;
  sh.style.removeProperty('--fs');sh.querySelectorAll('.wsp').forEach(e=>e.remove());
  const box=document.createElement('div');box.className='printsim';const sim=sh.cloneNode(true);box.appendChild(sim);document.body.appendChild(box);
  try{
    const kids=[...sim.children];
    /* chiều cao mỗi khối = khoảng cách giữa hai đầu khối liền nhau (đã tính lề gộp) */
    const paginate=()=>{const T=kids.map(c=>c.getBoundingClientRect().top),E=sim.getBoundingClientRect().bottom;
      const hOf=c=>{const i=kids.indexOf(c);return (i+1<kids.length?T[i+1]:E)-T[i]};
      let p=1,y=0,last=[];
      for(let i=0;i<kids.length;i++){let h=hOf(kids[i]),u=[i];
        if(kids[i].classList.contains('part')&&kids[i+1]){h+=hOf(kids[i+1]);u.push(i+1);i++}/* tiêu đề phần đi liền câu đầu */
        if(y+h>WS_PAGE_H&&y>0){p++;y=h;last=u}else{y+=h;last.push(...u)}}
      return{p,y,last}};
    let best=paginate(),fs=12;
    for(const f of [11.5,11,10.5]){sim.style.setProperty('--fs',f+'pt');sim.style.setProperty('--lh',f<11.5?1.3:1.34);const r=paginate();if(r.p<best.p){best=r;fs=f;break}}
    if(fs!==12){sh.style.setProperty('--fs',fs+'pt');sh.style.setProperty('--lh',fs<11.5?1.3:1.34)}else{sim.style.removeProperty('--fs');sim.style.removeProperty('--lh')}
    const lineH=fs*96/72*1.6,tl=best.last.map(i=>kids[i]).filter(k=>k.classList.contains('q')&&k.querySelector('.tl-part'));
    if(tl.length){const free=WS_PAGE_H-best.y-24,n=Math.min(10,Math.floor(free/tl.length/lineH));
      if(n>=2){const real=[...sh.children];for(const k of tl){const q=real[kids.indexOf(k)];const d=document.createElement('div');d.className='wsp';d.style.height=(n*lineH).toFixed(1)+'px';q.appendChild(d)}}}
  }finally{box.remove()}
}
function setModeLabels(){
  $('#copyLink').textContent=state.mode==='ws'?'Chép link phiếu này':'Chép link đề này';
  document.querySelectorAll('input[name=mode]').forEach(i=>i.checked=i.value===state.mode);
  const ws=state.mode==='ws';document.body.dataset.mode=state.mode;
  $('#ext').closest('label').hidden=state.grade<=5;/* tiểu học không có câu mở rộng */
  $('#codeLbl').textContent=ws?'Mã phiếu':'Mã đề';
  $('#newBtn').textContent=ws?'Đổi phiếu khác':'Đổi đề khác';
  $('#tabExam').textContent=ws?'Phiếu':'Đề thi';
  $('#printExam').textContent=$('#wordExam').textContent=ws?'Phiếu':'Đề thi';
  $('#printExam').setAttribute('aria-label',ws?'In phiếu':'In đề thi');
  $('#wordExam').setAttribute('aria-label',ws?'Tải Word phiếu':'Tải Word đề thi');
}

/* dạng câu của mỗi lớp nằm ở file lop/<lớp>.js: đổi sang lớp chưa tải thì tải xong mới vẽ */
function lopWait(){const g=state.grade;if(typeof lopHas!=='function'||lopHas(g))return false;
  const msg=t=>{$('#examOut').innerHTML=`<p class="lopload">${t}</p>`;$('#keyOut').innerHTML='';$('#mxOut').innerHTML='';if(state.mode==='ws')$('#lesBox').innerHTML=''};
  msg(`Đang tải dữ liệu lớp ${g}…`);
  lopLoad(g).then(()=>{if(state.grade===g)render()},()=>{if(state.grade===g)msg(`Không tải được dữ liệu lớp ${g}. Thầy cô kiểm tra kết nối mạng rồi tải lại trang.`)});
  return true}
function render(){
  setModeLabels();
  if(lopWait())return;
  structOpts();pvOpts();
  if(state.mode==='ws'){renderLessonBox();renderWS();return}
  if(isV10()){renderV10();return}
  const err=state.struct==='custom'?structCheck(state.cs):'';
  let st=curStruct(),bp,ex;const base=state.code;
  ALLOW_EXT=!!state.ext;CUR_DIFF=state.diff;
  try{bp=bpOf(state.term,st);ex=buildExam(state.term,base,state.diff,st)}
  catch(e){st=STRUCTS.chuan;lastGoodStruct=st;bp=bpOf(state.term,st);ex=buildExam(state.term,base,state.diff,st)}
  setQA(ex.qa);
  if(ex.bp)bp=ex.bp;   /* đề ôn thi vào 10 có thể thay hai câu tự luận bằng một bài hình 2 điểm */
  const vs=[...Array(state.nv).keys()].map(v=>makeVariant(ex,v));
  $('#examOut').innerHTML=prettyMath(vs.map((v,i)=>examHTML(v,bp,i)).join(''));
  $('#keyOut').innerHTML=prettyMath(keyHTML(ex,vs,bp));
  $('#mxOut').innerHTML=prettyMath(bp.th?thMxHTML(ex,vs[0],bp):mxHTML(ex,vs[0],bp));
  $('#diffHint').textContent=bp.mx?'Mức độ từng câu cố định theo ma trận của trường; đổi độ khó chỉ đổi số liệu.':bp.th?DIFF_HINT_TH[state.diff]:bp.tn?(MON.hintTN||DIFF_HINT_TN)[state.diff]:(oBon(bp)?DIFF_HINT12TN:bp.grade===8&&!bp.d11?DIFF_HINT:bp.grade===6||bp.grade===7||bp.grade===9?DIFF_HINT7:DIFF_HINT11)[state.diff];
  setHist(histNote(ex));
  {const cs=vs.map(v=>v.code),run=cs.length>2&&cs.every((c,i)=>+c===+cs[0]+i);setMeta(`${bp.short}${bp.pv?' · '+bp.scope:''} · ${DIFFS[state.diff].name} · mã đề ${run?cs[0]+'–'+cs[cs.length-1]:cs.join(', ')}`)}
  setPrintTitle(`Đề ${bp.mon} ${bp.short}${bp.pv?` (${bp.scope})`:''} – mã ${vs[0].code}`);
  $('#tagline').textContent=(bp.th?`Tạo đề kiểm tra Toán lớp ${bp.grade} ${bp.grade>3?'giữa kì, cuối kì':'cuối học kì I, cuối năm'}`:MON.de)+' có đáp án và hướng dẫn chấm. Mỗi lần bấm là một đề khác, in thẳng ra khổ A4.';
  const sh=$('#structHint'),sw=$('#structWarn');
  sh.textContent=(bp.mx?(bp.mx.phan?`Ma trận cuối kì I của ${bp.mx.name}: ${bp.mx.nlc.length+bp.mx.ds.length+bp.mx.tln.length} câu (${bp.mx.nlc.length+4*bp.mx.ds.length+bp.mx.tln.length} lệnh hỏi) đúng chương, mức độ, năng lực. `:`Ma trận cuối kì I của ${bp.mx.name}: câu C1 – C${bp.mx.nlc.length+bp.mx.ds.length+bp.mx.tln.length+bp.mx.tl.length} đúng bài, đúng mức độ. `):state.struct==='custom'?'Tự chọn: ':'')+structParts(st)+'.'+(bp.g3?' Bài hình (3 ý) 2 đ thay 2 câu tự luận.':'')+(isVao10()&&v10Prov(state.struct)?` Như đề ${v10Prov(state.struct)}.`:'');
  sw.textContent=err?`Chưa áp dụng: ${err} Đề vẫn dùng khung hợp lệ gần nhất.`:(bp.warn&&bp.warn.length?'Lưu ý: '+bp.warn.join('; ')+'.':'');
  $('#csBox').hidden=state.struct!=='custom'||!!bp.tn;
  /* Đề ôn thi tốt nghiệp luôn theo cấu trúc đề chính thức, không đổi cấu trúc */
  $('#struct').disabled=!!bp.tn;
  if(bp.tn){sh.textContent='Theo đề chính thức: '+structParts(STRUCTS.tn)+'.';sw.textContent=''}
  $('#struct').hidden=!!bp.th;
  if(bp.th){sh.textContent=`${bp.nlc.length} câu trắc nghiệm ${pts(bp.nlc.length*bp.pn)} đ · ${bp.tl.length} câu tự luận ${pts(tlTotal(bp))} đ. Khung tham khảo theo 3 mức của Thông tư 27/2020.`;sw.textContent='';$('#csBox').hidden=true}
  $('#noteTxt').textContent='Đề do máy tạo, thầy cô đọc lướt trước khi in.';
  termRadios();
}
/* Lối tắt tới bộ đề ôn có sẵn của đúng lớp, đúng kì đang chọn */
function boDe(){
  const g=state.grade,b=MON.ls?null:state.kind==='tn'?(g===12?['de-on-tn/Toan12_TN_tron-bo.zip','de-on-tn.html','ôn thi tốt nghiệp']:g===9?['de-on-vao-10/Toan9_V10_tron-bo.zip','de-on-vao-10.html','ôn thi vào lớp 10']:null):{ck1:[`de-on-hk1/Toan${g}_HK1_tron-bo.zip`,`de-on-hk1.html#lop-${g}`,`ôn cuối kì I Toán ${g}`],ck2:[`de-on-hk2/Toan${g}_HK2_tron-bo.zip`,`de-on-hk2.html#lop-${g}`,`ôn ${g<6?'cuối năm':'cuối kì II'} Toán ${g}`]}[state.kind];
  const el=$('#boDe');el.hidden=!b;
  if(!el.hidden)el.innerHTML=`Cần đề có sẵn? <a href="${b[0]}" download id="boDeZip">Tải trọn bộ đề ${b[2]}</a> (PDF, Word) hoặc <a href="${b[1]}">xem từng đề</a>.`;
}
function termRadios(){
  boDe();
  document.querySelectorAll('input[name=term]').forEach(i=>{const ok=termOK(termOf(state.grade,i.value));i.disabled=!ok;i.parentElement.classList.toggle('off',!ok)});
  $('#ck2Lbl').textContent=state.grade<=5?'Cuối năm':'Cuối kì II';
  $('#tnLbl').textContent=state.grade===9&&!MON.ls?'Ôn thi vào 10':'Ôn thi TN THPT';
  if(MON.ls){$('#tnLbl').parentElement.hidden=!termOK(termOf(state.grade,'tn'));   /* Vật lí, Hoá học: chỉ lớp 12 có đề ôn tốt nghiệp */
    if(document.activeElement!==$('#time')){$('#time').value=gioDe(state.mode!=='ws'&&BLUEPRINT[state.term]);hdSum()}}
}
function renderV10(){
  const ex=buildV10(state.code,state.diff,state.struct),bp=v10BP();setQA(ex.qa);
  $('#examOut').innerHTML=prettyMath(v10HTML(ex));
  $('#keyOut').innerHTML=prettyMath(v10KeyHTML(ex));
  $('#mxOut').innerHTML=prettyMath(mxHTML(ex,{code:ex.code,nlc:[],ds:[],tln:[],tl:ex.tl},bp));
  $('#diffHint').textContent={co_ban:'Dạng dễ nhất mỗi ý, hợp học sinh trung bình.',chuan:'Mức thường gặp trong đề thật, không có VDC.',nang_cao:'Nhiều câu VD, VDC, hợp học sinh khá giỏi.'}[state.diff];
  setHist('');
  setMeta(`Ôn thi vào lớp 10 · ${DIFFS[state.diff].name} · mã đề ${ex.code}`);
  setPrintTitle(`Đề ôn thi vào lớp 10 môn Toán – mã ${ex.code}`);
  $('#tagline').textContent='Tạo đề kiểm tra Toán lớp 1 – 12 có đáp án và hướng dẫn chấm. Mỗi lần bấm là một đề khác, in thẳng ra khổ A4.';
  const hcm=state.struct==='tlhcm';$('#structHint').textContent=(hcm?'8 bài như đề TP.HCM 2026: hàm số y = ax², Viète, thống kê – xác suất, 3 bài thực tế, hình khối, hình phẳng.':'5 bài như đề Hà Nội 2026: thống kê – xác suất, căn thức, phương trình và Viète, hình học, câu vận dụng.')+' 120 phút.';$('#structWarn').textContent='';
  $('#csBox').hidden=true;$('#struct').disabled=$('#struct').hidden=false;
  $('#noteTxt').textContent=(hcm?'Theo mẫu đề tuyển sinh lớp 10 TP.HCM 2026':'Theo mẫu đề tuyển sinh lớp 10 Hà Nội 2026')+'. Đề do máy tạo, thầy cô đọc lướt trước khi in.';
  termRadios();
}
function syncInputs(){
  document.querySelectorAll('input[name=grade]').forEach(i=>i.checked=+i.value===state.grade);
  if(MON.phamVi){const h=(MON.hoc||{})[state.grade],e=$('#gradeHint');e.textContent=MON.phamVi[state.grade]||'';   /* môn khác Toán: bài học đã có của lớp đang chọn */
    if(h)e.insertAdjacentHTML('beforeend',`. <a href="${h}">Học từng bài</a>`)}
  document.querySelectorAll('input[name=term]').forEach(i=>i.checked=i.value===state.kind);
  document.querySelectorAll('input[name=diff]').forEach(i=>i.checked=i.value===state.diff);
  document.querySelectorAll('input[name=nv]').forEach(i=>i.checked=+i.value===state.nv);
  $('#dept').value=state.dept;$('#school').value=state.school;$('#year').value=state.year;$('#time').value=isTH()?thTime(BLUEPRINT[state.term]):gioDe(state.mode!=='ws'&&BLUEPRINT[state.term]);hdSum();
  $('#code').value=state.code;$('#sol').checked=!!state.sol;$('#ext').checked=!!state.ext;
  structOpts();
  document.querySelectorAll('input[name=mode]').forEach(i=>i.checked=i.value===state.mode);
  document.querySelectorAll('input[name=wsn]').forEach(i=>i.checked=+i.value===state.wsn);
  $('#wsk').value=state.wsk;
  ['n1','n2','n3','n4'].forEach(k=>$('#cs_'+k).value=state.cs[k]);
  $('#cs_p1').value=String(state.cs.p1);$('#cs_p3').value=String(state.cs.p3);
}
function setTab(t){
  if(t==='mx'&&state.mode==='ws')t='exam';
  state.tab=t;document.body.dataset.tab=t;document.body.dataset.print=t;
  $('#tabExam').setAttribute('aria-selected',t==='exam');$('#tabKey').setAttribute('aria-selected',t==='key');$('#tabMx').setAttribute('aria-selected',t==='mx');
  saveState();
}
function update(){saveState();render()}
/* Thanh in/tải: nhắc lại đề đang chọn (lấy từ dòng #meta) + tóm tắt phần Thông tin đầu đề khi thu gọn */
new MutationObserver(()=>{const m=$('#meta').textContent;$('#pick').textContent=(/Toán|Vật lí|Hoá học|Khoa học tự nhiên|lớp/i.test(m)?'':MON.ten+' '+state.grade+' · ')+m}).observe($('#meta'),{childList:true,characterData:true,subtree:true});
function hdSum(){const t=isTH()?thTime(BLUEPRINT[state.term]):gioDe(state.mode!=='ws'&&BLUEPRINT[state.term]),a=[state.school&&('Trường '+state.school),state.year,t&&(t+' phút')].filter(Boolean);$('#hdSum').textContent=a.join(', ')}
['#dept','#school','#year','#time'].forEach(id=>$(id).addEventListener('input',hdSum));
$('#hdDet').open=!!state.hdOpen;
/* Màn rộng: khung thiết lập luôn vừa chiều cao còn lại của cửa sổ để thanh In/Word ở đáy luôn nhìn thấy */
(function(){const pn=$('.panel');let q=0;
  function fit(){q=0;if(innerWidth<960){pn.style.maxHeight='';return}const t=Math.max(12,pn.getBoundingClientRect().top);pn.style.maxHeight=Math.max(320,innerHeight-t-12)+'px'}
  const req=()=>{if(!q)q=requestAnimationFrame(fit)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);fit()})();
$('#hdDet').addEventListener('toggle',()=>{state.hdOpen=$('#hdDet').open;saveState()});
document.querySelectorAll('input[name=grade]:not([disabled])').forEach(i=>i.addEventListener('change',()=>{state.grade=+i.value;fixKind();update();syncInputs()}));
document.querySelectorAll('input[name=term]').forEach(i=>i.addEventListener('change',()=>{state.kind=i.value;state.kp=1;update()}));
document.querySelectorAll('input[name=diff]').forEach(i=>i.addEventListener('change',()=>{state.diff=i.value;update()}));
document.querySelectorAll('input[name=nv]').forEach(i=>i.addEventListener('change',()=>{state.nv=+i.value;update()}));
$('#dept').addEventListener('input',e=>{state.dept=e.target.value;update()});
$('#school').addEventListener('input',e=>{state.school=e.target.value;update()});
$('#year').addEventListener('input',e=>{state.year=e.target.value;update()});
$('#time').addEventListener('input',e=>{const v=+e.target.value;if(v>=15&&v<=180){state.time=v;update()}});
$('#code').addEventListener('input',e=>{const c=e.target.value.replace(/\D/g,'').slice(0,3);e.target.value=c;if(c.length===3){state.code=c;update()}});
$('#code').addEventListener('blur',e=>{if(e.target.value.length!==3)e.target.value=state.code});
$('#sol').addEventListener('change',e=>{state.sol=e.target.checked;update()});
$('#ext').addEventListener('change',e=>{state.ext=e.target.checked;update()});
/* Danh sách cấu trúc; với đề ôn thi vào lớp 10 ghi kèm tỉnh đã dùng cấu trúc đó (năm 2026) và thêm lựa chọn 100% tự luận */
const V10_STRUCT_NAME={chuan:'12 nhiều lựa chọn + 2 đúng/sai + 4 trả lời ngắn + 3 tự luận (như Khánh Hòa 2026)',tn:'Toàn trắc nghiệm: 12 + 4 đúng/sai + 6 trả lời ngắn (như Hải Phòng, Lào Cai 2026)',tn37:'12 nhiều lựa chọn (3 đ) + tự luận 7 đ (như Sơn La, Quảng Ninh, Phú Thọ 2026)',tn46:'16 nhiều lựa chọn (4 đ) + tự luận 6 đ (như Quảng Trị 2026)',ct:'20 nhiều lựa chọn (4 đ) + 2 đúng/sai + tự luận 4 đ (như Cần Thơ 2026)',mc40:'Toàn trắc nghiệm 40 câu nhiều lựa chọn, 90 phút (như Tuyên Quang 2026)',ls8:'8 nhiều lựa chọn (2 đ) + tự luận 8 đ (như Lạng Sơn, Ninh Bình, Thanh Hóa, Hà Tĩnh 2026)'};
/* khung không thấy tỉnh nào dùng năm 2026: ẩn ở đề ôn thi vào 10 (vẫn tạo được bằng “Tự chọn số câu và điểm”) */
function setMeta(t){const m=$('#meta');m.textContent=t;m.title=t}
/* Dòng xác nhận tự kiểm dưới thanh tiêu đề: ghi đúng số câu đã qua kiểm tra của đề đang xem */
function setQA(qa){const el=$('#qaNote');if(!el)return;if(!qa||!qa.n){el.textContent='';return}
  const more=' <a href="can-cu.html#cach-tao" target="_blank" rel="noopener">Cách kiểm tra</a>';
  if(qa.bad){el.className='qanote warn noprint';el.innerHTML=`<b>⚠ ${qa.bad}/${qa.n} câu chưa qua tự kiểm.</b> Thầy cô bấm “Đổi đề khác” hoặc báo lỗi đề này.${more}`;return}
  el.className='qanote noprint';
  el.innerHTML=`<b>✓ Đã tự kiểm tra ${qa.n}/${qa.n} câu:</b> số liệu hợp lệ, phương án không trùng${qa.deep?`; ${qa.deep} câu được tính lại đáp án bằng cách độc lập`:''}.${more}`}
const V10_HIDE=new Set(['tn55']);
/* nhãn ngắn trong ô Cấu trúc đề (vừa một dòng); chi tiết số câu, điểm hiện ở dòng gợi ý bên dưới */
const STRUCT_SHORT={chuan:'Trắc nghiệm 7 đ + tự luận 3 đ',tn:'Kiểu thi tốt nghiệp THPT',tn46:'Trắc nghiệm 4 đ + tự luận 6 đ',ds3:'Trắc nghiệm 4 đ + đúng/sai 3 đ + tự luận 3 đ',tn55:'Trắc nghiệm 5 đ + tự luận 5 đ',tn37:'Trắc nghiệm 3 đ + tự luận 7 đ',ct:'Trắc nghiệm 6 đ + tự luận 4 đ',mc40:'Toàn trắc nghiệm, 40 câu',ls8:'Trắc nghiệm 2 đ + tự luận 8 đ'};
const V10_SHORT={tn:'Toàn trắc nghiệm (12 + 4 + 6)'};
function v10Prov(k){const m=/\(như ([^)]*?)( \d{4})?\)/.exec(V10_STRUCT_NAME[k]||'');return m?m[1].split(', ')[0]+(m[2]||''):''}
function structParts(st){const a=[];
  if(st.n1)a.push(`${st.n1} nhiều lựa chọn ${pts(st.n1*st.p1)} đ`);
  if(st.n2)a.push(`${st.n2} đúng/sai ${pts(st.n2*4*PTS.dsItem)} đ`);
  if(st.n3)a.push(`${st.n3} trả lời ngắn ${pts(st.n3*st.p3)} đ`);
  if(st.n4)a.push(`${st.n4} tự luận ${pts(st.n4)} đ`);
  return a.map(x=>x.replace(/ /g,'\u00a0')).join(' · ')}   // mỗi phần không bị ngắt giữa chừng
function isVao10(){return state.mode!=='ws'&&state.grade===9&&state.kind==='tn'}
/* ma trận riêng của trường chỉ hiện ở đúng lớp, kì của ma trận đó (đề kiểm tra, không phải phiếu, không phải ôn vào 10) */
const mxOpts=()=>state.mode==='ws'||isVao10()?[]:Object.keys(SCHOOL_MX).filter(k=>SCHOOL_MX[k].term===state.term);
function structOpts(){
  const v=isVao10(),mo=mxOpts();
  if(STRUCTS[state.struct]&&STRUCTS[state.struct].mx&&!mo.includes(state.struct))state.struct='chuan';
  if(!v&&(state.struct==='tl100'||state.struct==='tlhcm'||state.struct==='mc40'||state.struct==='ls8'))state.struct='chuan';
  if(v&&V10_HIDE.has(state.struct))state.struct='chuan';
  const html=(v?'<option value="tl100">100% tự luận, 5 bài (Hà Nội)</option><option value="tlhcm">100% tự luận, 8 bài (TP.HCM)</option><option value="mc40">'+STRUCT_SHORT.mc40+'</option><option value="ls8">'+STRUCT_SHORT.ls8+'</option>':'')+STRUCT_ORDER.filter(k=>!(v&&V10_HIDE.has(k))).map(k=>`<option value="${k}">${esc(v&&V10_SHORT[k]||STRUCT_SHORT[k]||STRUCTS[k].name)}</option>`).join('')+mo.map(k=>`<option value="${k}">Ma trận ${esc(SCHOOL_MX[k].name)}</option>`).join('')+'<option value="custom">Tự chọn số câu và điểm…</option>';
  const tnM=!!MON.ls&&state.mode!=='ws'&&state.kind==='tn'&&state.grade===12; /* Vật lí, Hoá học: đề ôn tốt nghiệp chỉ có một cấu trúc */
  const key=v+'|'+mo.join(',')+(tnM?'|tn':'');
  const el=$('#struct');if(el.dataset.v!==key){el.innerHTML=tnM?'<option value="">18 + 4 đúng/sai + 6 trả lời ngắn</option>':html;el.dataset.v=key}
  el.value=tnM?'':state.struct;
  el.classList.toggle('mxsel',!!(STRUCTS[state.struct]&&STRUCTS[state.struct].mx));
}
structOpts();
/* Phạm vi bài của đề (chỉ có ở trang Vật lí, Hoá học): hai ô chọn bài đầu, bài cuối; chưa chọn thì theo kì */
function pvOpts(){
  if(MON.day){pvKhtn();return}   /* trang Khoa học tự nhiên: ba khoảng bài, khtn/khtn-ui.js */
  const A=$('#pvA'),B=$('#pvB');if(!A||state.mode==='ws')return;
  const g=state.grade,t0=termOf(g,state.kind);if(!BLUEPRINT[t0])return;
  $('#pvField').hidden=!!BLUEPRINT[t0].tn;if(BLUEPRINT[t0].tn)return;
  if(A.dataset.g!==String(g)){const h=pvBai(g).map(l=>`<option value="${l}">Bài ${l}. ${esc(LESSON_TITLES[g][l])}</option>`).join('');A.innerHTML=B.innerHTML=h;A.dataset.g=g}
  const v=pvDang()||pvMac(t0);A.value=v[0];B.value=v[1];$('#pvMac').hidden=!pvDang();
}
if($('#pvA')){
  const doi=e=>{let a=+$('#pvA').value,b=+$('#pvB').value;if(a>b){if(e.target.id==='pvA')b=a;else a=b}state.pv[''+state.grade+state.kind]=[a,b];state.kp=1;update()};
  $('#pvA').addEventListener('change',doi);$('#pvB').addEventListener('change',doi);
  $('#pvMac').addEventListener('click',()=>{delete state.pv[''+state.grade+state.kind];update();$('#pvA').focus()});
}
$('#struct').addEventListener('change',e=>{
  const v=e.target.value;
  if(v==='custom'&&state.struct!=='custom')state.cs={...curStruct()};
  state.struct=v;syncInputs();update();
});
['n1','n2','n3','n4'].forEach(k=>$('#cs_'+k).addEventListener('input',e=>{state.cs[k]=e.target.value===''?NaN:+e.target.value;update()}));
['p1','p3'].forEach(k=>$('#cs_'+k).addEventListener('change',e=>{state.cs[k]=+e.target.value;update()}));
$('#newBtn').addEventListener('click',()=>{
  if(typeof lopHas==='function'&&!lopHas(state.grade))return;
  if(state.mode==='ws'||isV10()){let c=String(100+Math.floor(Math.random()*880));if(c===state.code)c=String(100+(+c-100+1)%880);state.code=c;syncInputs();update();return}
  const b=pickFreshCode(state.term,state.diff,loadHist(),150,Math.random,curStruct());
  let c=b?b.c:String(100+Math.floor(Math.random()*880));
  if(c===state.code)c=String(100+(+c-100+1)%880);
  state.code=c;recordHist(buildExam(state.term,c,state.diff,curStruct()));syncInputs();update();
});
/* khung chọn đề chỉ cuộn dọc: nếu trình duyệt lỡ cuộn ngang (do phóng to, phông chữ khác…) thì đưa về 0 */
{const pn=document.querySelector('.panel');if(pn)pn.addEventListener('scroll',()=>{if(pn.scrollLeft)pn.scrollLeft=0},{passive:true})}
$('#clearHist').addEventListener('click',()=>{if(confirm('Xoá lịch sử các đề đã tạo trong trình duyệt này? Các mã đề vẫn tái tạo được.')){saveHist([]);update()}});
$('#tabExam').addEventListener('click',()=>setTab('exam'));
$('#tabKey').addEventListener('click',()=>setTab('key'));
$('#tabMx').addEventListener('click',()=>setTab('mx'));
/* Tiêu đề trang (thẻ <title>) giữ cố định để Google hiển thị đúng tên trang; tên đề, mã đề
   chỉ đặt làm tiêu đề trong lúc in, để tên file khi "Lưu thành PDF" vẫn là tên đề như trước. */
var PRINT_TITLE,PAGE_TITLE;   /* không gán giá trị đầu: render() có thể đã chạy trước dòng này */
function setPrintTitle(t){PRINT_TITLE=t}
function printTitleOn(){if(!PRINT_TITLE||document.body.dataset.view==='quiz')return;if(document.title!==PRINT_TITLE)PAGE_TITLE=document.title;document.title=PRINT_TITLE}
window.addEventListener('beforeprint',printTitleOn);
window.addEventListener('afterprint',()=>{if(PAGE_TITLE&&document.title===PRINT_TITLE)document.title=PAGE_TITLE});
function doPrint(what){
  if(state.mode==='ws')wsPrintFit();
  if(state.mode!=='ws')try{recordHist(buildExam(state.term,state.code,state.diff,curStruct()))}catch(e){}
  document.body.dataset.print=what;
  printTitleOn();
  const back=()=>{document.body.dataset.print=state.tab;window.removeEventListener('afterprint',back)};
  window.addEventListener('afterprint',back);
  window.print();
}
$('#printExam').addEventListener('click',()=>doPrint('exam'));
$('#printKey').addEventListener('click',()=>doPrint('key'));
$('#printMx').addEventListener('click',()=>doPrint('mx'));
/* Tải file Word: dùng đúng nội dung đang hiển thị */
async function doWord(what,btn){
  const old=btn.textContent;btn.disabled=true;btn.textContent='Đang tạo…';
  try{
    if(state.mode!=='ws')try{recordHist(buildExam(state.term,state.code,state.diff,curStruct()))}catch(e){}
    const kindTxt=isVao10()?'OnThiVao10':{gk1:'GK1',ck1:'CK1',gk2:'GK2',ck2:'CK2',tn:'OnThiTN'}[state.kind]||state.kind;
    const nm=state.mode==='ws'?`${what==='exam'?'Phieu':'DapAnPhieu'}_${MON.file}${state.grade}_${wsIsTN(wsSel())?'OnThiTN_ChuyenDe'+wsSel().map(n=>n-100).join('-'):'Bai'+wsSel().join('-')}_ma${state.code}.docx`:`${{exam:'De',key:'DapAn',mx:'MaTran_DacTa'}[what]}_${MON.file}${state.grade}_${kindTxt}${pvDang()?'_Bai'+pvDang().join('-'):''}_ma${state.code}.docx`;
    await DOCX.save($({exam:'#examOut',key:'#keyOut',mx:'#mxOut'}[what]),nm,{landscape:what==='mx'});
  }catch(e){alert('Chưa tạo được file Word: '+e.message)}
  finally{btn.disabled=false;btn.textContent=old}
}
$('#wordExam').addEventListener('click',e=>doWord('exam',e.currentTarget));
$('#wordKey').addEventListener('click',e=>doWord('key',e.currentTarget));
$('#wordMx').addEventListener('click',e=>doWord('mx',e.currentTarget));
document.querySelectorAll('input[name=mode]').forEach(i=>i.addEventListener('change',()=>{state.mode=i.value;if(state.mode==='ws'&&state.tab==='mx')setTab('exam');update()}));
document.querySelectorAll('input[name=wsn]').forEach(i=>i.addEventListener('change',()=>{state.wsn=+i.value;update()}));
$('#wsk').addEventListener('change',e=>{state.wsk=e.target.value;update()});
$('#lesBox').addEventListener('change',e=>{
  if(!e.target.matches('input[type=checkbox]'))return;
  state.les[state.grade]=[...document.querySelectorAll('#lesBox input:checked')].map(i=>+i.value);
  saveState();lesSum();renderWS();/* không vẽ lại danh sách để giữ nguyên các chương đang mở */
});
$('#lesNone').addEventListener('click',()=>{document.querySelectorAll('#lesBox input').forEach(i=>i.checked=false);state.les[state.grade]=[];saveState();lesSum();renderWS()});
/* đóng ô chọn bài: nút Xong, phím Esc, hoặc bấm ra ngoài */
const lesDong=()=>{$('#lesDet').open=false};
$('#lesDet').addEventListener('toggle',()=>{if($('#lesDet').open)$('#lesDet').scrollIntoView({block:'nearest'})});/* thấy cả nút Xong */
$('#lesDone').addEventListener('click',()=>{lesDong();$('#lesDet>summary').focus({preventScroll:true});$('#lesDet').scrollIntoView({block:'nearest'})});
$('#lesDet').addEventListener('keydown',e=>{if(e.key==='Escape'){lesDong();$('#lesDet>summary').focus()}});
document.addEventListener('click',e=>{if($('#lesDet').open&&!e.target.closest('#lesDet'))lesDong()});
/* trang làm bài online (?lam=1) không vẽ trang tạo đề */
if(!['lam','tuluyen'].some(k=>new URLSearchParams(location.search).get(k)==='1')&&!new URLSearchParams(location.search).has('moingay')){syncInputs();setTab(state.tab);render();hdSum();}
/* điện thoại: gập phần ít dùng của bước 3 cho tờ đề lên cao; màn hình rộng luôn mở */
{const nho=matchMedia('(max-width:640px)'),gap=()=>{$('#themDet').open=!nho.matches};gap();nho.addEventListener?nho.addEventListener('change',gap):nho.addListener(gap)}
