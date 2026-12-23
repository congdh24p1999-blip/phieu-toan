/* ================================================================
   Đề kiểm tra lớp 1 – 5 (core01de.js, core25de.js): trang đề, trang đáp án, ma trận theo 3 mức của Thông tư 27/2020.
   Học sinh tiểu học làm bài ngay trên đề nên có khung Điểm – Nhận xét, chỗ viết câu trả lời; lớp 1 chữ to hơn.
   Chỉ dùng khai báo function (được nâng lên đầu) để ui.js gọi được ngay khi tải trang.
   ================================================================ */
function isTH(){return state.mode!=='ws'&&!!(BLUEPRINT[state.term]&&BLUEPRINT[state.term].th)}
/* thời gian: thầy cô chưa sửa ô thời gian (đang là 90 phút mặc định của cấp 2, 3) thì lấy thời gian của khung đề (35 phút ở lớp 1, 40 phút ở lớp 2 – 5) */
function thTime(bp){return state.time===90?bp.time:state.time}
function thMuc(q){return mxLvl(q.lv)}
function thPQ(q,bp){return q.kind==='tl'?qPts(q):bp.pn}
/* phương án là tranh rộng (dãy đồ vật, băng giấy) thì xếp hai cột để tranh không bị thu nhỏ hay rớt dòng */
function thOptClass(o){return o.some(x=>/<svg/.test(x)&&+(/width="([\d.]+)/.exec(x)||[0,0])[1]>110)?'c2':optClass(o)}
function thExamHTML(v,bp,idx){
  const P=partTitles(bp);let n=0;
  let h=`<article class="sheet exam th1${bp.grade>1?' th2':''}${bp.grade>3?' th4':''}${idx>0?' pb':''}"><header class="eh"><div class="l">
    <div>${state.dept?esc(state.dept.toUpperCase()):'UBND XÃ (PHƯỜNG) '+dots(9)}</div>
    <div class="school">TRƯỜNG ${bp.school} ${state.school?esc(state.school):dots(9)}</div>
    <div class="rule"></div>
    <div class="code">Mã đề: ${esc(v.code)}</div>
  </div><div class="r">
    <div class="title">${bp.title}</div>
    <div class="sub">NĂM HỌC ${esc(state.year||dots(8))}</div>
    <div class="sub">MÔN: TOÁN – LỚP ${bp.grade}</div>
    <div><i>Thời gian làm bài: ${thTime(bp)} phút</i></div>
  </div></header>
  <div class="nameline"><span>Họ và tên: ${dots(18)}</span><span>Lớp: ${bp.grade}${dots(4)}</span></div>
  <table class="dt thdiem" data-w="1,3"><tr><td><b>Điểm</b></td><td><b>Nhận xét của giáo viên</b></td></tr><tr><td>&nbsp;<br>&nbsp;</td><td>&nbsp;<br>&nbsp;</td></tr></table>`;
  h+=`<div class="part">PHẦN I. Trắc nghiệm (${pts(P.p1)} điểm)<small>Khoanh vào chữ đặt trước câu trả lời đúng.</small></div>`;
  v.nlc.forEach(q=>{n++;h+=`<div class="q" data-id="${q.id}"><div class="qs"><b>Câu ${n}.</b> (${pts(bp.pn)} điểm) ${q.stem}</div><div class="opts ${thOptClass(q.opts)}">${q.opts.map((o,i)=>`<div><b>${LET[i]}.</b> ${o}</div>`).join('')}</div></div>`});
  h+=`<div class="part">PHẦN II. Tự luận (${pts(P.p4)} điểm)</div>`;
  v.tl.forEach(q=>{n++;
    const a=q.parts[0].html.split('<br>'),one=q.parts.length===1;
    h+=`<div class="q" data-id="${q.id}"><div class="qs"><b>Câu ${n}.</b> (${pts(qPts(q))} điểm) ${a[0]}</div>`;
    q.parts.forEach((p,j)=>{h+=`<div class="tl-part">${one?'':`<b>${'abcd'[j]})</b> `}${j?p.html:a.slice(1).join('<br>')}</div>`});
    h+='</div>'});
  return h+`<div class="endmark">— HẾT —</div><div class="brandline">Xưởng đề Toán · Mã đề ${esc(v.code)}</div></article>`;
}
function thKeyHTML(base,vs,bp){
  const P=partTitles(bp),v0=vs[0];
  let h=`<article class="sheet key"><div class="kh"><h2>Đáp án và hướng dẫn chấm</h2><p><b>${bp.title}</b> · ${bp.mon} · Năm học ${esc(state.year)}</p><p>Tổng điểm: ${pts(P.p1+P.p4)}</p></div>`;
  vs.forEach(v=>{h+=`<section class="kblock"><h3>Mã đề ${esc(v.code)}</h3><div class="ksmall"><b>Phần I</b> (${pts(P.p1)} đ, mỗi câu ${pts(bp.pn)} đ)</div><table class="kt"><tr class="hi"><th>Câu</th>${v.nlc.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr><tr><th>ĐA</th>${v.nlc.map(q=>`<td><b>${LET[q.ans]}</b></td>`).join('')}</tr></table></section>`});
  h+=`<section class="ksec"><h3>Phần II. Tự luận (${pts(P.p4)} điểm)</h3><p class="ksmall">Cách làm đúng khác vẫn cho đủ điểm. Theo Thông tư 27/2020, bài kiểm tra chấm thang điểm 10, không cho điểm thập phân: cộng điểm các câu rồi làm tròn điểm toàn bài thành số nguyên.</p>`;
  v0.tl.forEach((q,i)=>{h+=`<div class="lg"><div class="qs"><b>Câu ${P.s4+i}</b> (${pts(qPts(q))} điểm). ${q.title}</div>`;
    q.parts.forEach((p,j)=>{h+=`<div class="why">${q.parts.length>1?`<b>${'abcd'[j]})</b> `:''}${q.sol[j]}</div>`});h+='</div>'});
  h+='</section>';
  if(state.sol){h+=`<section class="ksec"><h3>Giải thích phần trắc nghiệm (theo mã đề ${esc(v0.code)})</h3>`;
    v0.nlc.forEach((q,i)=>{h+=`<div class="lg"><div class="qs"><b>Câu ${i+1}.</b> ${q.stem} <b>Đáp án ${LET[q.ans]}:</b> ${q.opts[q.ans]}</div><div class="why small">${q.sol}</div></div>`});h+='</section>'}
  const p=[0,0,0];[...v0.nlc,...v0.tl].forEach(q=>p[thMuc(q)]+=thPQ(q,bp));
  h+=`<section class="ksec"><h3>Mức độ của đề</h3><p class="ksmall">Độ khó ${DIFFS[base.diff].name}: ${p.map((x,i)=>`Mức ${i+1} ${pts(x)} đ`).join(' · ')}. <span class="noprint">Bảng chi tiết ở thẻ <b>Ma trận</b>.</span> Mức độ do người soạn gán cho từng dạng câu, có thể khác cách phân loại của tổ chuyên môn.</p></section>`;
  return h+'</article>';
}
/* Ma trận: mạch kiến thức × 3 mức × (trắc nghiệm, tự luận); kèm bảng nội dung từng câu */
function thMxHTML(base,v,bp){
  const P=partTitles(bp),I=[...v.nlc,...v.tl].map((q,i)=>({q,n:i+1,m:thMach(q),l:thMuc(q),t:q.kind==='tl'?1:0,p:thPQ(q,bp)}));
  const c=(m,l,t)=>I.filter(x=>(m<0||x.m===m)&&(l<0||x.l===l)&&(t<0||x.t===t)),sum=a=>a.reduce((s,x)=>s+x.p,0);
  const cols=[0,1,2,-1].flatMap(l=>[0,1].map(t=>[l,t])),row=(ten,f)=>`<td class="l">${ten}</td>${cols.map(([l,t])=>`<td>${f(l,t)}</td>`).join('')}`;
  const sc=state.school?esc(state.school).toUpperCase():'';
  let h=`<article class="sheet mxs"><header class="mxh">${sc?`<p class="mxsc">TRƯỜNG TIỂU HỌC ${sc}</p>`:''}<h2>MA TRẬN VÀ BẢN ĐẶC TẢ ${esc(bp.title)}</h2><p><b>MÔN: TOÁN – LỚP ${bp.grade} – NĂM HỌC ${esc(state.year)}</b></p>
<p class="mxn">Ba mức theo Điều 7 Thông tư 27/2020/TT-BGDĐT. Số thứ tự câu ghi theo mã đề ${esc(v.code)}; thời gian làm bài ${thTime(bp)} phút.</p></header>
<h3>I. Ma trận đề kiểm tra</h3><div class="mxwrap"><table class="kt mxt" data-w="16,9,${Array(8).fill(9).join(',')}"><thead><tr class="hi"><th rowspan="2">Mạch kiến thức</th><th rowspan="2"></th>${['Mức 1','Mức 2','Mức 3','Tổng'].map(x=>`<th colspan="2">${x}</th>`).join('')}</tr><tr class="hi">${'<th>TN</th><th>TL</th>'.repeat(4)}</tr></thead><tbody>`;
  TH_MACH.forEach((ten,m)=>{if(!c(m,-1,-1).length)return;
    h+=`<tr><td class="l" rowspan="3"><b>${ten}</b></td>${row('Số câu',(l,t)=>c(m,l,t).length||'')}</tr><tr>${row('Câu số',(l,t)=>l<0?'':c(m,l,t).map(x=>x.n).join(', '))}</tr><tr>${row('Số điểm',(l,t)=>c(m,l,t).length?pts(sum(c(m,l,t))):'')}</tr>`});
  const all=sum(I);
  h+=`<tr class="hi"><td class="l" colspan="2"><b>Tổng số câu</b></td>${cols.map(([l,t])=>`<td><b>${c(-1,l,t).length||''}</b></td>`).join('')}</tr>
<tr class="hi"><td class="l" colspan="2"><b>Tổng số điểm</b></td>${cols.map(([l,t])=>`<td><b>${c(-1,l,t).length?pts(sum(c(-1,l,t))):''}</b></td>`).join('')}</tr>
<tr class="hi"><td class="l" colspan="2"><b>Tỉ lệ % điểm</b></td>${[0,1,2,-1].map(l=>`<td colspan="2"><b>${mxPctTxt(sum(c(-1,l,-1))*100/all)}%</b></td>`).join('')}</tr></tbody></table></div>
<h3>II. Bản đặc tả</h3><div class="mxwrap"><table class="kt mxt" data-w="5,14,26,37,8,10"><thead><tr class="hi"><th>Câu</th><th>Mạch kiến thức</th><th>Bài học (SGK Kết nối tri thức)</th><th>Yêu cầu cần đạt</th><th>Mức</th><th>Điểm</th></tr></thead><tbody>`;
  I.forEach(x=>{h+=`<tr><td>${x.n}</td><td class="l">${TH_MACH[x.m]}</td><td class="l">${x.q.les.map(l=>`Bài ${l}. ${LESSON_TITLES[bp.grade][l]}`).join('<br>')}</td><td class="l yc">${esc(x.q.yc)}</td><td>${x.l+1}</td><td>${pts(x.p)}</td></tr>`});
  return h+`</tbody></table></div><section class="mxnote"><p><b>Ghi chú</b></p><ul>
<li>TN: trắc nghiệm; TL: tự luận. ${TH_MACH.map((t,m)=>c(m,-1,-1).length?`${t} ${pts(sum(c(m,-1,-1)))} điểm`:'').filter(Boolean).join('; ')}.</li>
<li>Thông tư 27/2020 quy định đề gồm câu hỏi theo 3 mức nhưng không ấn định tỉ lệ điểm. Tỉ lệ, số câu ở đây là khung tham khảo; thầy cô chỉnh theo thống nhất của tổ chuyên môn (tải bản Word để sửa).</li>
<li>Mức độ do người soạn gán cho từng dạng câu, có thể khác cách phân loại của tổ chuyên môn.</li></ul></section></article>`;
}
