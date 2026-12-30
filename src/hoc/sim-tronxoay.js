/* Quay y = √x quanh Ox trên [0; b], xem mặt cắt tại x là hình tròn bán kính √x */
{
const ox=40,oy=215,u=46,k=58,X=t=>ox+t*u,R=t=>Math.sqrt(Math.max(t,0))*k,F=v=>v.toFixed(1);
moPhong({a:4,x:2,dap:[[6,4],[4,4],[2,2]],oa:v=>simSo(v),ox:v=>simSo(v),
  chan:(b,x)=>[b,Math.min(b,x)],
  ve(b,x){let t='',d='';for(let i=0;i<=60;i++){const s=b*i/60;t+=(i?'L':'M')+F(X(s))+' '+F(oy-R(s));d='L'+F(X(s))+' '+F(oy+R(s))+d}const e=(s,o)=>`<ellipse cx="${F(X(s))}" cy="${oy}" rx="${F(R(s)*.22)}" ry="${F(R(s))}" ${o}/>`,V=b*b/2;
    return{svg:`<path d="${t}${d}Z" fill="var(--accent-soft)" opacity=".75"/>${e(b,'fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"')}<path class="t" d="M10 ${oy}H344M${ox} 400V32"/>${[1,2,3,4,5,6].map(v=>`<path class="t" d="M${X(v)} ${oy-3}v6"/><text x="${X(v)}" y="${oy+18}" text-anchor="middle">${v}</text>`).join('')}<path class="c" d="${t}"/><path d="${t}" transform="matrix(1 0 0 -1 0 ${2*oy})" fill="none" stroke="var(--accent)" stroke-width="1.6"/>${e(x,'fill="var(--pen)" fill-opacity=".22" stroke="var(--pen)" stroke-width="2.4"')}<path class="p" d="M${F(X(x))} ${oy}V${F(oy-R(x))}"/><circle cx="${F(X(x))}" cy="${oy}" r="4" fill="var(--pen)"/><text class="n" x="${X(1.1)}" y="${oy-R(1.1)-16}" text-anchor="middle">y = √x</text><text x="338" y="${oy-8}" text-anchor="end" font-style="italic">x</text>`,
      chu:`Mặt cắt tại x = ${simSo(x)}: hình tròn bán kính √x ≈ ${simSo(Math.sqrt(x),2)}, diện tích π·(√x)² = <b>${simSo(x)}π</b>.<br>Khối từ 0 đến ${simSo(b)}: V = π · ${simSo(b)}² : 2 = <b>${simSo(V,3)}π</b> ≈ ${simSo(V*Math.PI,2)}.`}},
  tt:[['Tìm mặt cắt là hình tròn bán kính 2.',(b,x)=>x===4],['Chọn b để thể tích bằng 8π.',b=>b===4],['Đưa mặt cắt ra đúng đáy của khối, với b = 2.',(b,x)=>b===2&&x===2]]});
}
