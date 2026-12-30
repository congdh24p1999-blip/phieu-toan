/* Phân số bằng nhau: chia nhỏ mỗi phần của thanh thì tử và mẫu cùng nhân với một số */
{
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,u=(a,b)=>b?u(b,a%b):a;
moPhong({a:2,x:1,dap:[[3,3],[4,4],[5,5]],oa:v=>v+' phần',ox:v=>v+' phần nhỏ',
  ve(a,k){const x0=22,W=306,thanh=(y,n,t)=>{let g='';for(let i=0;i<n;i++)g+=`<rect x="${(x0+i*W/n).toFixed(1)}" y="${y}" width="${(W/n).toFixed(1)}" height="78" fill="${i<t?'var(--accent)':'var(--surface)'}" fill-opacity="${i<t?.55:1}" stroke="var(--ink)" stroke-width="${n>18?1:1.6}"/>`;return g},d=u(a,6);
    return{svg:thanh(90,6,a)+thanh(250,6*k,a*k)+`<path class="p" style="stroke-width:2" stroke-dasharray="6 5" d="M${x0+a*W/6} 78V340"/><text class="n" x="175" y="68" text-anchor="middle">Tô ${a} trong 6 phần</text><text class="n" x="175" y="232" text-anchor="middle">Tô ${a*k} trong ${6*k} phần</text><text x="175" y="372" text-anchor="middle">Phần tô màu dài như nhau</text>`,
      chu:`${fr(a,6)} = ${fr(`${a} · ${k}`,`6 · ${k}`)} = <b>${fr(a*k,6*k)}</b><br>Nhân chéo: ${a} · ${6*k} = 6 · ${a*k} = ${6*a*k}.<br>Phân số tối giản: ${fr(a/d,6/d)}`}},
  tt:[[`Tạo phân số bằng ${fr(1,2)} có mẫu 18.`,(a,k)=>a===3&&k===3],[`Tạo phân số ${fr(16,24)}. Phân số tối giản bằng nó là gì?`,(a,k)=>a===4&&k===4],[`Tìm số cần điền vào ô trống: ${fr(5,6)} = ${fr('?',30)}.`,(a,k)=>a===5&&k===5]]});
}
