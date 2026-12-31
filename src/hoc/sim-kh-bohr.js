/* Mô hình nguyên tử theo Bo cho 20 nguyên tố đầu: lớp electron, chu kì, nhóm */
moPhong({a:11,x:12,dap:[[6,6],[11,12],[10,10]],oa:v=>v,ox:v=>v,
  ve(Z,N){const T=['','hydrogen (H)','helium (He)','lithium (Li)','beryllium (Be)','boron (B)','carbon (C)','nitrogen (N)','oxygen (O)','fluorine (F)','neon (Ne)','sodium (Na)','magnesium (Mg)','aluminium (Al)','silicon (Si)','phosphorus (P)','sulfur (S)','chlorine (Cl)','argon (Ar)','potassium (K)','calcium (Ca)'][Z],
      L=[];let c=Z;for(const m of [2,8,8,2]){if(c<=0)break;L.push(Math.min(m,c));c-=m}
    const n=L.length,ng=L[n-1],nh=Z===2?'VIIIA':['','IA','IIA','IIIA','IVA','VA','VIA','VIIA','VIIIA'][ng],X=175,Y=160;let s='';
    L.forEach((e,i)=>{const r=56+i*31;s+=`<circle cx="${X}" cy="${Y}" r="${r}" class="${i===n-1?'c':'t'}"${i===n-1?'':' style="stroke:var(--line)"'}/>`;
      for(let j=0;j<e;j++){const g=(j*360/e-90+i*14)*Math.PI/180;s+=`<circle cx="${(X+r*Math.cos(g)).toFixed(1)}" cy="${(Y+r*Math.sin(g)).toFixed(1)}" r="6" fill="var(--${i===n-1?'accent':'muted'})"/>`}});
    s+=`<circle cx="${X}" cy="${Y}" r="32" style="fill:var(--accent-soft);stroke:var(--pen);stroke-width:2"/>`+`<text x="${X}" y="${Y-3}" text-anchor="middle" style="fill:var(--pen);font-weight:700">${Z} p</text><text x="${X}" y="${Y+15}" text-anchor="middle" style="font-weight:700">${N} n</text>`;
    s+=lD(338,`Nguyên tử ${T}`,'accent',18)+lD(362,`${Z} electron, xếp lớp: ${L.join(', ')}`,'ink',15)+lD(385,`Khối lượng ≈ ${Z} + ${N} = ${Z+N} amu`,'ink',15)+lD(408,`Chu kì ${n}, nhóm ${nh}`,'pen',15);
    return{svg:s,chu:Z===1&&N===0?'Hydrogen thường gặp <b>không có neutron</b>: hạt nhân chỉ là một proton.':`Có ${n} lớp electron nên ở chu kì ${n}. Lớp ngoài cùng có <b>${ng} electron</b>${ng===8||Z===2?', bền vững: đây là khí hiếm.':'.'} Đổi số neutron thì vẫn là nguyên tố cũ.`}},
  tt:[['Dựng nguyên tử carbon có khối lượng 12 amu.',(z,n)=>z===6&&n===6],['Dựng nguyên tử có 3 lớp electron, lớp ngoài cùng có 1 electron.',z=>z===11],['Tìm khí hiếm ở chu kì 2.',z=>z===10]]});
