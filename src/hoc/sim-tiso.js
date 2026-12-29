/* Tỉ số lượng giác: tam giác ABC vuông tại A, đổi góc B và cạnh huyền BC; tỉ số chỉ phụ thuộc góc */
{
const tso=v=>(Math.abs(v*1000-Math.round(v*1000))<1e-6?'=':'≈')+` <b>${simSo(v,3)}`;
moPhong({a:35,x:8,dap:[[30,8],[45,8],[60,5]],oa:v=>v+'°',ox:v=>v+' cm',
  ve(g,h){const [c,s0]=simD(g),s=-s0,k=29,L=Math.min(290/(10*c),330/(10*s),k),bx=30,by=385,ax=bx+h*L*c,cy=by-h*L*s,nh=(x,y,t,m='middle')=>`<text class="n" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${m}">${t}</text>`;
    return{svg:`<path d="M${bx} ${by}L${ax.toFixed(1)} ${by}L${ax.toFixed(1)} ${cy.toFixed(1)}Z" style="fill:var(--accent-soft)"/><path class="d" d="M${bx} ${by}H${ax.toFixed(1)}"/><path class="p" d="M${ax.toFixed(1)} ${by}V${cy.toFixed(1)}"/><path class="c" d="M${bx} ${by}L${ax.toFixed(1)} ${cy.toFixed(1)}"/><path class="t" d="M${(ax-12).toFixed(1)} ${by}v-12h12"/><path class="t" d="${simCung(bx,by,30,0,g)}"/>${nh(bx-12,by+18,'B')}${nh(ax+10,by+18,'A')}${nh(ax+4,cy-9,'C')}<text x="12" y="24" style="fill:var(--ok);font-weight:700">Cạnh kề AB = ${simSo(h*c)} cm</text><text x="12" y="44" style="fill:var(--pen);font-weight:700">Cạnh đối AC = ${simSo(h*s)} cm</text><text x="12" y="64" style="fill:var(--accent);font-weight:700">Cạnh huyền BC = ${h} cm</text>`,
      chu:`sin B = đối : huyền ${tso(s)}</b><br>cos B = kề : huyền ${tso(c)}</b><br>tan B = đối : kề ${tso(s/c)}</b><br>cot B = kề : đối ${tso(c/s)}</b><br>Đổi độ dài cạnh huyền, bốn tỉ số này giữ nguyên.`}},
  tt:[['Kéo để cạnh đối bằng nửa cạnh huyền. Góc B bằng bao nhiêu?',g=>g===30],['Kéo để tan B = 1.',g=>g===45],['Để góc B = 60° rồi đổi cạnh huyền thành 5 cm. cos B có đổi không?',(g,h)=>g===60&&h===5]]});
}
