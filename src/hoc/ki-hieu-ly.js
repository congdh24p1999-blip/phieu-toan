/* Kí hiệu khi viết bài học Vật lí. module.exports=bai(số bài, {…}): mọi đoạn $…$ trong bài được đổi thành công thức.
   Trong $…$: chữ cái in nghiêng (sin, cos, tan, ln, log để đứng), v_0, F_{ms}, v^2, 10^(-3), phân số [tử|mẫu], căn √{…}, vectơ ~F, ~F_1, dấu * thành ·, dấu - thành −.
   Đơn vị viết ngoài $…$: $v$ = 5 m/s. Hình lấy từ bộ vẽ của ngân hàng: hinh:'@hinhNem("v₀","h","L")' (hàm trong src/ly/ly-nen.js). */
const DUNG=/^(sin|cos|tan|max|min|ln|log)$/;
const bt=s=>{let t=s.replace(/(~?)([A-Za-zđ]+′*)/g,(m,v,w)=>v?`<span class="vc"><i>${w}</i></span>`:DUNG.test(w)?w:w.replace(/^(.*?)(sin|cos|tan)?$/,(m,a,b)=>b?`\x01${a}\x02 ${b}`:`\x01${w}\x02`)).replace(/-/g,'−').replace(/\*/g,'·')
    .replace(/_\{([^}]*)\}/g,(m,n)=>`<sub>${n.replace(/[\x01\x02]/g,'')}</sub>`).replace(/_(\d+|\x01[^\x02]*\x02)/g,'<sub>$1</sub>').replace(/\^(\d+|\x01[^\x02]*\x02|\([^)]*\))/g,(m,n)=>`<sup>${n.replace(/^\((.*)\)$/,'$1')}</sup>`);
  for(let k=0;k<4;k++)t=t.replace(/\[([^[\]|]*)\|([^[\]|]*)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>').replace(/√\{([^{}]*)\}/g,(m,n)=>n.includes('class="fr"')?`<span class="rt cao"><svg viewBox="0 0 10 40" preserveAspectRatio="none" aria-label="căn bậc hai"><path d="M0 24L2.5 21L5.5 39L10 .5"/></svg><span class="ov">${n}</span></span>`:`<span class="rt">√<span class="ov">${n}</span></span>`);
  return t.replace(/\x01/g,'<i>').replace(/\x02/g,'</i>')};
const doi=o=>typeof o==='string'?(o[0]==='@'?o:o.replace(/\$([^$]+)\$/g,(m,s)=>bt(s))):Array.isArray(o)?o.map(doi):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,doi(v)])):o;
/* kí hiệu hạt nhân: hn(235,92,'U'); Z âm viết hn(0,-1,'e') */
const hn=(A,Z,X)=>`<span style="white-space:nowrap"><sup>${A}</sup><sub>${String(Z).replace('-','−')}</sub>${X}</span>`;
module.exports={bt,hn,bai:(n,o,lop=10)=>({mon:'ly',lop,bai:n,...doi(o)})};
