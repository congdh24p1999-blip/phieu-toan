/* ================================================================
   Báo lỗi đề (Google Form) và thống kê lượt dùng (GoatCounter)
   Chỉ bật khi đã điền cấu hình bên dưới; để trống thì trang chạy như cũ.
   ================================================================ */
const SITE_CFG={
  /* Link form Google: phần trước "?" của link điền sẵn, ví dụ https://docs.google.com/forms/d/e/1FAIpQL.../viewform */
  form:'https://docs.google.com/forms/d/e/1FAIpQLScG0zNoYADPOzP44gIzj9ZEDqCIFE1xIKhIAtqUeOQQf_vBPw/viewform',
  /* Mã ô "Thông tin đề" trong link điền sẵn, ví dụ entry.123456789 */
  formInfo:'entry.1958293446',
  /* Tên tài khoản GoatCounter, ví dụ "xuongdetoan" ứng với https://xuongdetoan.goatcounter.com */
  goat:'xuongdetoan1'
};
/* ---------- Báo lỗi ---------- */
function bugInfo(){
  const st=state.struct==='custom'?'tự chọn '+['n1','n2','n3','n4'].map(k=>state.cs[k]).join('-'):state.struct;
  return `${MON.ls?MON.ten+' · ':''}Lớp ${state.grade} · ${$('#meta').textContent} · cấu trúc ${st}${state.ext?' · có câu mở rộng':''}${state.mode==='ws'?' · số câu '+state.wsn+' · loại '+state.wsk:''}`;
}
function bugUrl(){
  if(!SITE_CFG.form)return '';
  const q=new URLSearchParams({usp:'pp_url'});if(SITE_CFG.formInfo)q.set(SITE_CFG.formInfo,bugInfo());
  return SITE_CFG.form+'?'+q.toString();
}
(function(){
  if(!SITE_CFG.form)return;
  const mk=(cls,txt)=>{const a=document.createElement('a');a.className=cls;a.textContent=txt;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',txt.replace(/\s*→$/,'')+' (mở tab mới)');
    a.addEventListener('click',()=>{a.href=bugUrl();track('bao-loi');if(!SITE_CFG.formInfo)copyInfo()});a.href=bugUrl();return a};
  $('.stagehead').appendChild(mk('buglink','Báo lỗi đề này'));
  const f=$('.foot');if(f){const s=document.createElement('span');s.className='footsep';s.textContent='Thấy câu sai hoặc chưa hợp lý?';f.appendChild(s);f.appendChild(mk('','Gửi báo lỗi →'))}
})();
/* Báo lỗi từng câu: mỗi câu trong đề/phiếu có link nhỏ (không in, không vào Word) gửi kèm mã đề, số câu và mã dạng câu.
   Không cần máy chủ: dùng chung Google Form, điền sẵn ô "Thông tin đề". */
function qBugInfo(q){
  const sh=q.closest('.sheet'),code=sh&&sh.querySelector('.code'),b=q.querySelector('.qs b');
  const cau=b?b.textContent.replace(/[^\d]/g,''):'?';
  return `${bugInfo()} · ${code?'câu của mã '+code.textContent.replace(/[^\d]/g,''):'phiếu bài tập'} · câu ${cau} · dạng ${q.dataset.id}`;
}
function qBugLinks(){
  if(!SITE_CFG.form)return;
  document.querySelectorAll('#examOut .q[data-id]').forEach(q=>{
    if(!q.dataset.id||q.querySelector('.qbug'))return;
    const a=document.createElement('a');a.className='qbug noprint';a.textContent='Báo lỗi câu này';a.target='_blank';a.rel='noopener';a.href=SITE_CFG.form;
    /* mỗi link một tên riêng cho trình đọc màn hình (21 link cùng chữ "Báo lỗi câu này" không phân biệt được) */
    {const b=q.querySelector('.qs b'),n=b?b.textContent.replace(/[^\d]/g,''):'';a.setAttribute('aria-label',`Báo lỗi câu ${n||'này'} (mở tab mới)`)}
    a.addEventListener('click',()=>{const t=qBugInfo(q);const u=new URLSearchParams({usp:'pp_url'});if(SITE_CFG.formInfo)u.set(SITE_CFG.formInfo,t);a.href=SITE_CFG.form+'?'+u.toString();track('bao-loi-cau');if(!SITE_CFG.formInfo)copyInfo(t)});
    const qs=q.querySelector(".qs")||q;qs.insertBefore(a,qs.firstChild);
  });
}
(function(){const o=$('#examOut');if(!o||!SITE_CFG.form)return;new MutationObserver(qBugLinks).observe(o,{childList:true});qBugLinks()})();
/* Form chưa có ô điền sẵn: chép thông tin đề vào bộ nhớ tạm để người dùng dán vào form */
function copyInfo(info){
  const t=info||bugInfo();
  toast('Thông tin đề: '+t+'. Hãy ghi vào ô đầu tiên của form.');
  try{navigator.clipboard.writeText(t).then(()=>toast('Đã chép thông tin đề: '+t+'. Hãy dán vào ô đầu tiên của form.'),()=>{})}catch(e){}
}
/* Dòng báo ngắn ở đáy màn hình */
function toast(m){
  let n=$('#bugToast');if(!n){n=document.createElement('div');n.id='bugToast';n.className='bugtoast noprint';n.setAttribute('role','status');document.body.appendChild(n)}
  n.textContent=m;n.classList.add('on');clearTimeout(n._t);n._t=setTimeout(()=>n.classList.remove('on'),9000);
}
/* ---------- Chép link mở lại đúng đề hoặc phiếu đang xem ---------- */
const deLink=()=>QZ_BASE+'?'+linkParams().toString();
$('#copyLink').addEventListener('click',()=>{
  const u=deLink(),ok=()=>toast(`Đã chép link ${state.mode==='ws'?'phiếu':'đề'} này. Dán vào Zalo, Messenger hoặc Facebook để gửi.`);
  const cu=()=>{const t=document.createElement('textarea');t.value=u;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();let r=false;try{r=document.execCommand('copy')}catch(e){}t.remove();r?ok():toast('Trình duyệt không cho chép. Link: '+u)};
  track('chep-link');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,cu);else cu();
});
$('#boDe').addEventListener('click',e=>{if(e.target.closest('#boDeZip'))track('tai-zip')});
/* ---------- Thống kê (GoatCounter: không dùng cookie) ---------- */
function track(name){
  if(!SITE_CFG.goat||!window.goatcounter||!window.goatcounter.count)return;
  try{window.goatcounter.count({path:`${name}/${MON.ev}${state.mode==='ws'?'phieu-':''}${state.grade}-${state.kind}`,title:name,event:true})}catch(e){}
}
/* sự kiện tự đặt đường dẫn (trang làm bài, tự luyện); không gửi họ tên hay bài làm */
function trackEv(path){
  if(!SITE_CFG.goat||!window.goatcounter||!window.goatcounter.count)return;
  try{window.goatcounter.count({path,title:path.split('/')[0],event:true})}catch(e){}
}
(function(){
  if(!SITE_CFG.goat)return;
  /* lượt xem trang: bỏ phần ?… của đường dẫn (có thể chứa địa chỉ thu điểm của giáo viên), chỉ ghi loại trang; môn khác Toán ghi theo tên trang của môn, kể cả khi mở bằng ?mon= */
  const Q=new URLSearchParams(location.search),view=Q.get('lam')==='1'?(Q.get('luyen')==='1'?'luyen':'lam-bai'):Q.get('tuluyen')==='1'?'tu-luyen':'';
  window.goatcounter=Object.assign(window.goatcounter||{},{path:p=>(MON.trang?p.split('?')[0].replace(/[^/]*$/,MON.trang):p.split('?')[0])+view});
  const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.dataset.goatcounter=`https://${SITE_CFG.goat}.goatcounter.com/count`;document.head.appendChild(s);
  /* mở từ link chia sẻ: đếm theo lớp, kì và nơi đăng (tu=), không gửi gì khác */
  if(LINK)s.addEventListener('load',()=>{const tu=(Q.get('tu')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,20);trackEv(`mo-link/${MON.ev}${state.mode==='ws'?'phieu-':''}${state.grade}-${state.kind}${tu?'/'+tu:''}`)});
  [['#printExam','in-de'],['#printKey','in-dap-an'],['#wordExam','word-de'],['#wordKey','word-dap-an'],['#printMx','in-ma-tran'],['#wordMx','word-ma-tran']].forEach(([id,n])=>{const b=$(id);if(b)b.addEventListener('click',()=>track(n))});
})();
/* ---------- Mời xem bộ phiếu có lời giải ngay sau khi in hoặc tải Word (Toán 6 – 12, mỗi ngày nhiều nhất một lần) ----------
   Bản cho các trang đề ôn tải sẵn ở src/sitegen.py (GC_ON); kiểu .moibar trong head.html. */
{
  const BO={6:'học kì II',7:'học kì II',8:'học kì II',9:'ôn thi vào 10',10:'học kì II',11:'học kì II',12:'ôn thi tốt nghiệp'};
  const moi=()=>{
    const g=state.grade,ngay=new Date().toDateString();if(MON.ten!=='Toán'||!BO[g]||document.querySelector('.moibar'))return;
    try{if(localStorage.getItem('xdt-moi')===ngay)return;localStorage.setItem('xdt-moi',ngay)}catch(e){}
    const d=document.createElement('div');d.className='moibar noprint';d.setAttribute('role','status');
    d.innerHTML=`<p>Muốn học sinh luyện chắc từng chủ đề? <a href="ban-phieu.html#toan-${g}">Xem bộ phiếu Toán ${g} ${BO[g]}, có lời giải từng bước</a></p><button type="button" aria-label="Đóng lời mời">×</button>`;
    d.querySelector('button').onclick=()=>d.remove();d.querySelector('a').onclick=()=>trackEv(`moi-phieu/${g}-${state.kind}`);
    document.body.appendChild(d)};
  let in_=false;
  ['#printExam','#printKey'].forEach(i=>$(i).addEventListener('click',()=>{in_=true}));
  addEventListener('afterprint',()=>{if(in_){in_=false;moi()}});
  ['#wordExam','#wordKey'].forEach(i=>$(i).addEventListener('click',()=>setTimeout(moi,1200)));
}
