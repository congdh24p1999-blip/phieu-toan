/* ================= Chỉnh khung chọn đề theo môn đang mở (ghép sau mx.js, trước ui.js) ================= */
(function(){
  const $1=s=>document.querySelector(s);
  document.querySelectorAll('.tenmon').forEach(e=>e.textContent=MON.ten);
  /* đổi môn: mang theo lớp, kì, loại tài liệu, tên trường sang môn kia (môn không có lớp đó thì giữ lớp đã chọn lần trước) */
  $1('#monBar').addEventListener('click',e=>{
    const a=e.target.closest('a');if(!a)return;const m=a.dataset.mon,D=MON_DS[m];
    if(m===MON_MD&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();return}
    try{const k='xuong-de-thi-v1'+D.ls,o=JSON.parse(localStorage.getItem(k)||'{}')||{};
      if(D.lop.includes(state.grade))Object.assign(o,{grade:state.grade,kind:state.kind,kp:state.kp,ks:state.ks});
      o.mode=state.mode;for(const f of ['dept','school','year'])if(state[f])o[f]=state[f];
      localStorage.setItem(k,JSON.stringify(o))}catch(_){}
  });
  if(!MON.ls)return;
  /* link Tự luyện ở trang tạo đề môn khác: mở đúng môn, đúng lớp đang chọn */
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="tuluyen=1"]');if(a)a.href=`./?tuluyen=1&mon=${MON_MD}&lop=${+new URLSearchParams(location.search).get('g')||state.grade}`},true);
  $1('#gradeSeg').innerHTML=MON.lop.map(g=>`<label><input type="radio" name="grade" value="${g}">${g}</label>`).join('');
  $1('#gradeSeg').insertAdjacentHTML('afterend','<p class="hint" id="gradeHint"></p>');
  $1('#termSeg').parentElement.insertAdjacentHTML('afterend',`<div class="field only-exam" id="pvField" role="group" aria-labelledby="pvLbl">${MON.oPhamVi}</div>`);
  $1('#ext').closest('label').hidden=true;   /* câu mở rộng chỉ có ở môn Toán */
  $1('#dept').placeholder='Sở GD&ĐT, ví dụ: Sở GD&ĐT Nghệ An';
})();
