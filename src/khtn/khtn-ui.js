/* ================= Ô “Phạm vi bài” của trang Khoa học tự nhiên (ghép sau ui.js, được gọi từ pvOpts) ================= */
function pvKhtn(){
  const D=$('#pvDay');if(!D||state.mode==='ws')return;
  const g=state.grade,ki=state.kind,t0=termOf(g,ki);if(!BLUEPRINT[t0])return;
  const key=''+g+ki,ma=x=>khViet(khDoc(g,KH_KI[x][g][ki])),bp=BLUEPRINT[state.term],o=bp.pvO,cur=khViet(o);
  if(!D.dataset.ok){D.dataset.ok=1;
    D.addEventListener('change',()=>{const k=''+state.grade+state.kind;if(D.value==='tc'){state.pvTc=k;render();return}state.pvTc='';delete state.pv[k];state.day=D.value;state.kp=1;update()});
    for(const p of 'LHS')for(const d of 'AB')$('#pv'+d+p).addEventListener('change',()=>{
      const n={};for(const q of 'LHS'){let a=+$('#pvA'+q).value,b=+$('#pvB'+q).value;if(!a)continue;if(q===p&&d==='A'&&!b)b=a;if(a>b){if(d==='A')b=a;else a=b}n[q]=[a,b]}
      const k=''+state.grade+state.kind;if(!khViet(n)){pvKhtn();return}   /* phải còn ít nhất một phân môn */
      state.pv[k]=[khViet(n)];state.pvTc=k;state.kp=1;update()});
  }
  const tc=state.pvTc===key;D.value=tc?'tc':cur===ma('ss')?'ss':cur===ma('nt')?'nt':'tc';
  $('#pvHang').hidden=D.value!=='tc';
  for(const p of 'LHS'){const A=$('#pvA'+p),B=$('#pvB'+p);
    if(A.dataset.g!==String(g)){const h=khBaiPM(g,p).map(l=>`<option value="${l}">Bài ${l}. ${esc(LESSON_TITLES[g][l])}</option>`).join('');A.innerHTML='<option value="0">Không ra phần này</option>'+h;B.innerHTML=h;A.dataset.g=g}
    A.value=o[p]?o[p][0]:0;B.disabled=!o[p];B.value=o[p]?o[p][1]:'';B.parentElement.classList.toggle('mo',!o[p])}
  let d='';try{d=khDiem(bpOf(state.term,curStruct()))}catch(e){}
  $('#pvDiem').textContent=`${bp.scope}.${d?` Điểm: ${d}.`:''}`;
}
