/* Nút đọc to cho trang học lớp 1, 2: dùng giọng tiếng Việt có sẵn trên máy (speechSynthesis), không gửi gì ra ngoài.
   Máy không có giọng tiếng Việt thì ẩn nút, hiện một dòng chỉ cách nghe. */
const DOC=(()=>{
  /* đổi kí hiệu toán thành chữ để máy đọc đúng */
  const DV={kg:'ki lô gam',l:'lít',cm:'xăng ti mét',dm:'đề xi mét',km:'ki lô mét',m:'mét',đ:'đồng'};
  const chu=s=>String(s).replace(/[\u00a0\u202f]/g,' ').replace(/(\d) (?=\d{3}(?!\d))/g,'$1').replace(/, …/g,'').replace(/=\s*\?/g,'bằng bao nhiêu?').replace(/□|☐/g,' ô trống ').replace(/…|\.{3}/g,' chỗ chấm ')
    .replace(/(\d)\s*(kg|cm|dm|km|l|m|đ)(?![\p{L}\d])/gu,(_,n,d)=>`${n} ${DV[d]}`).replace(/(?<![\p{L}\d])(kg|cm|dm|km)(?![\p{L}\d])/gu,d=>DV[d]).replace(/chỗ chấm\s+(l|m)(?!\p{L})/gu,(_,d)=>`chỗ chấm ${DV[d]}`)
    .replace(/(\d|ô trống|chỗ chấm|\p{L}) : (?=\d|ô trống|chỗ chấm|\s)/gu,'$1 chia ').replace(/\s*×\s*/g,' nhân ').replace(/\s*\+\s*/g,' cộng ').replace(/\s*−\s*| - (?=\d)/g,' trừ ').replace(/\s*<\s*/g,' bé hơn ').replace(/\s*>\s*/g,' lớn hơn ').replace(/\s*=\s*/g,' bằng ')
    .replace(/xăng-ti-mét/g,'xăng ti mét').replace(/đề-xi-mét/g,'đề xi mét').replace(/ki-lô-/g,'ki lô ').replace(/[“”"'()]/g,' ').replace(/\s+([.,;:?!])/g,'$1').replace(/\s+/g,' ').replace(/([.?!:;,])(?: ?[.:])+(?= |$)/g,'$1').trim();
  /* chữ của một phần tử, bỏ hình vẽ, nút, phần đang ẩn */
  const boc=e=>{const c=e.cloneNode(true);c.querySelectorAll('br').forEach(x=>x.replaceWith('. '));c.querySelectorAll('svg,pre,.doc,.chub,[hidden],.bo-doc,button:not(.doc-chu)').forEach(x=>x.remove());c.querySelectorAll('li,p,h3,div,tr,th,td').forEach(x=>x.append('. '));return c.textContent.replace(/([.?!:;,…])\s*(?:\.\s*)+/g,'$1 ').replace(/(?:\s*\.\s*){2,}/g,'. ').replace(/^[\s.]+/,'')};
  const S=window.speechSynthesis;let giong=null,dang=null,hen=0;
  const tim=()=>{if(!S)return;const L=S.getVoices().filter(v=>/^vi/i.test(v.lang));giong=L.find(v=>/natural|online|google|linh|enhanced/i.test(v.name))||L[0]||null;document.documentElement.classList.toggle('co-giong',!!giong);if(giong)document.documentElement.classList.remove('khong-giong')};
  const dung=()=>{clearTimeout(hen);if(S)S.cancel();if(dang){dang.nut.classList.remove('dang');dang.nut.setAttribute('aria-label','Đọc to');dang.vung?.classList.remove('dang-doc');dang=null}};
  function doc(nut,vung,s){
    const lai=dang&&dang.nut===nut;dung();if(lai||!giong)return;
    const L=chu(s).split(/(?<=[.?!:;])\s+/).filter(x=>/[\p{L}\d]/u.test(x)),toi=dang={nut,vung};if(!L.length){dang=null;return}
    nut.classList.add('dang');nut.setAttribute('aria-label','Dừng đọc');vung?.classList.add('dang-doc');
    hen=setTimeout(()=>L.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x);u.voice=giong;u.lang=giong.lang;u.rate=.85;if(i===L.length-1)u.onend=()=>{if(dang===toi)dung()};u.onerror=()=>{if(dang===toi)dung()};S.speak(u)}),60);
  }
  const LOA='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9.500V14.500H7.500L12.500 19V5L7.500 9.500Z" fill="currentColor"/><path class="song" d="M15.500 9Q17.500 12 15.500 15M18 6.500Q22 12 18 17.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const nut=k=>`<button type="button" class="doc" data-doc="${k}" aria-label="Đọc to" title="Đọc to">${LOA}</button>`;
  /* mỗi loại nút đọc phần nào */
  const pa=L=>[...L].map((b,i)=>`${'ABCD'[i]}: ${boc(b.querySelector('span')||b)}`).join('. ');
  const DOAN={ly:e=>{const c=e.cloneNode(true);c.querySelectorAll('.hoi').forEach(x=>x.remove());return boc(c)},hoi:e=>boc(e.querySelector('p'))+'. '+[...e.querySelectorAll('.da button')].map(boc).join('. ')+'. '+boc(e.querySelector('.kq')),vd:e=>boc(e),muc:e=>boc(e),
    cau:e=>{const c=e.querySelector('.de').cloneNode(true);c.querySelectorAll('svg').forEach(x=>x.replaceWith(' hình vẽ '));return boc(c)+'. '+pa(e.querySelectorAll('.pa button'))+[...e.querySelectorAll('.y>div:first-child')].map(boc).join('. ')},giai:e=>boc(e)};
  const VUNG={ly:'.lt',hoi:'.hoi',vd:'.vd',muc:'.ruot>div',cau:'.cau',giai:'.giai'};
  document.addEventListener('click',e=>{const b=e.target.closest('button.doc');if(!b){if(dang&&e.target.closest('a[href^="#"],.nut'))dung();return}e.stopPropagation();const k=b.dataset.doc,v=b.closest(VUNG[k]);doc(b,v,DOAN[k](v))},true);
  addEventListener('pagehide',dung);
  const q=(s,k)=>document.querySelectorAll(s).forEach(h=>h.insertAdjacentHTML('beforeend',nut(k)));
  q('.lt>h3','ly');q('.hoi>p:first-child','hoi');q('.vd>h3','vd');q('.ruot>div:not(.vd):not(.sai)>h3','muc');document.querySelectorAll('.luyen').forEach(x=>x.parentNode.querySelector('h3>.doc')?.remove());
  tim();if(S&&S.addEventListener)S.addEventListener('voiceschanged',tim);
  setTimeout(()=>{tim();if(!giong)document.documentElement.classList.add('khong-giong')},2500);
  return{nut,chu,dung};
})();
