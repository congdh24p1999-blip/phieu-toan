/* Elip có a = 5: đổi b, dời M, tổng MF₁ + MF₂ luôn bằng 10 */
{
const k=29,ox=175,oy=185;
moPhong({a:4,x:50,dap:[[3,50],[3,90],[5,50]],oa:v=>simSo(v),ox:v=>v+'°',
  ve(b,g){const c=Math.sqrt(25-b*b),t=g*Math.PI/180,mx=5*Math.cos(t),my=b*Math.sin(t),X=v=>ox+v*k,Y=v=>oy-v*k,p=Math.hypot(mx+c,my),q=10-p,s=v=>simSo(v,2),d=Math.abs(c*100-Math.round(c*100))<1e-6?'=':'≈';
    return{svg:`<path class="t" d="M8 ${oy}H342M${ox} 345V20"/><ellipse class="c" cx="${ox}" cy="${oy}" rx="${5*k}" ry="${b*k}"/>${`<path class="d" d="M${X(-c).toFixed(1)} ${oy}L${X(mx).toFixed(1)} ${Y(my).toFixed(1)}"/><path class="p" d="M${X(c).toFixed(1)} ${oy}L${X(mx).toFixed(1)} ${Y(my).toFixed(1)}"/>`}${c?simCham(X(-c),oy,'F₁','var(--ok)',0,24)+simCham(X(c),oy,'F₂','var(--pen)',0,24):simCham(ox,oy,'F₁ ≡ F₂','var(--ok)',0,24)}${simCham(X(mx),Y(my),'M','var(--accent)',Math.cos(t)*18,-Math.sin(t)*18+5)}<text x="14" y="372" style="fill:var(--ok);font-size:15px">MF₁ ≈ ${s(p)}</text><text x="130" y="372" style="fill:var(--pen);font-size:15px">MF₂ ≈ ${s(q)}</text><text x="14" y="402" style="fill:var(--ink);font-weight:700;font-size:16px">MF₁ + MF₂ = 10 = 2a</text>`,
      chu:`<i>a</i> = 5, <i>b</i> = ${b}, <i>c</i> = √(25 − ${b*b}) ${d} ${s(c)}, tiêu cự 2<i>c</i> ${d} <b>${s(2*c)}</b>.<br>${b===5?'<i>b</i> = <i>a</i>: hai tiêu điểm trùng nhau, hình trở thành đường tròn bán kính 5.':'M chạy trên elip thì từng đoạn MF₁, MF₂ thay đổi nhưng tổng không đổi.'}`}},
  tt:[['Đổi <i>b</i> để tiêu cự bằng 8.',b=>b===3],['Đưa M tới vị trí có MF₁ = MF₂.',(b,g)=>b<5&&(g===90||g===270)],['Đổi <i>b</i> để elip trở thành đường tròn.',b=>b===5]]});
}
