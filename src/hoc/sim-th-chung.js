/* Dùng chung cho mô phỏng lớp 1 – 5: số có dấu phẩy và khoảng cách hàng nghìn, phân số, chữ, ô, mũi tên */
const tN=(v,n=3)=>{const [a,b]=String(Math.round(v*10**n)/10**n).split('.');return(a.length>3?a.replace(/\B(?=(\d{3})+$)/g,'\u00a0'):a)+(b?','+b:'')},tF=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,
  tT=(x,y,s,c='n',o='')=>`<text class="${c}" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="middle" ${o}>${s}</text>`,
  tO=(x,y,w,h,m,k=.5,o='')=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${(+w).toFixed(1)}" height="${(+h).toFixed(1)}" fill="${m?`var(--${m})`:'var(--surface)'}" fill-opacity="${m?k:1}" stroke="var(--ink)" stroke-width="1.2" ${o}/>`,
  tC=(x,y,r,m,k=.75)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="var(--${m})" fill-opacity="${k}"/>`,
  tL=(x,y,z,t,c='c',o='')=>`<path class="${c}" d="M${(+x).toFixed(1)} ${(+y).toFixed(1)}L${(+z).toFixed(1)} ${(+t).toFixed(1)}" ${o}/>`;
