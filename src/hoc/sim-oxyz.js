/* Điểm M(x; 3; z) trong hệ Oxyz: hình chiếu, khoảng cách tới (Oxy) và tới Oz */
{
const u=33,ox=150,oy=250,V=(x,y,z)=>[ox-x*u*.55+y*u,oy+x*u*.42-z*u];
moPhong({a:2,x:4,dap:[[4,2],[2,0],[-3,-2]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(a,z){const y=3,L=(p,q,c,d)=>`<path class="${c}" d="M${V(...p).map(t=>t.toFixed(1))}L${V(...q).map(t=>t.toFixed(1))}"${d?' stroke-dasharray="5 4"':''}/>`,O=[0,0,0],M=[a,y,z],H=[a,y,0],A=[a,0,0],B=[0,y,0],C=[0,0,z],
    chu=(p,t,dx,dy)=>{const q=V(...p);return`<text x="${q[0]+dx}" y="${q[1]+dy}" text-anchor="middle" style="font-size:15px;font-weight:700;font-style:italic">${t}</text>`},h=(p,q,r,s,o)=>`<path d="M${[p,q,r,s].map(t=>V(...t).map(k=>k.toFixed(1)).join(' ')).join('L')}Z" fill="var(--accent-soft)" opacity="${o}"/>`;
    return{svg:`${h(O,A,H,B,1)}${L([-4.6,0,0],[7.2,0,0],'t')}${L([0,-3.2,0],[0,5.4,0],'t')}${L([0,0,-3.8],[0,0,6.6],'t')}${chu([7.2,0,0],'x',-10,4)}${chu([0,5.4,0],'y',6,-9)}${chu([0,0,6.6],'z',13,8)}${chu(O,'O',-10,-6)}${L(A,H,'l',1)}${L(B,H,'l',1)}${L(C,M,'l',1)}${L(O,H,'d',1)}${L(H,M,'p')}${L(O,M,'c')}${simCham(...V(...A),'','var(--muted)')}${simCham(...V(...B),'','var(--muted)')}${simCham(...V(...C),'','var(--muted)')}${z?simCham(...V(...H),'H','var(--ok)',13,z>0?17:-8):''}${simCham(...V(...M),'M','var(--accent)',14,z<0?18:-9)}`,
      chu:`M(<b>${simSo(a)}; 3; ${simSo(z)}</b>), hình chiếu trên (Oxy): H(${simSo(a)}; 3; 0).<br>Cách (Oxy): MH = |z| = <b>${simSo(Math.abs(z))}</b> (đoạn đỏ).<br>Cách trục Oz: OH = √(x² + y²) = <b>${simSo(Math.hypot(a,3),2)}</b> (nét đứt xanh).<br>OM = √(x² + y² + z²) = <b>${simSo(Math.hypot(a,3,z),2)}</b>.`}},
  tt:[['Đưa M tới điểm (4; 3; 2).',(a,z)=>a===4&&z===2],['Đưa M nằm trên mặt phẳng (Oxy).',(a,z)=>z===0],['Đưa M tới điểm đối xứng với (3; 3; 2) qua trục Oy.',(a,z)=>a===-3&&z===-2]]});
}
