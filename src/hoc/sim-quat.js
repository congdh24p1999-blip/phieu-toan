/* Cung và hình quạt: đổi số đo cung n° và bán kính R */
{
const X=175,Y=205,ps=(a,b)=>{const g=(m,n)=>n?g(n,m%n):m,d=g(a,b);a/=d;b/=d;return(a===1?'':a)+'π'+(b===1?'':' : '+b)};
moPhong({a:60,x:6,dap:[[180,6],[90,8],[60,6]],oa:v=>v+'°',ox:v=>v+' cm',
  ve(n,R){const r=R*16,P=g=>{const [c,s]=simD(g);return[X+r*c,Y+r*s]},A=P(0),B=P(n),[mx,my]=simD(n/2);
    return{svg:`<circle cx="${X}" cy="${Y}" r="${r}" class="t"/>${n===360?`<circle cx="${X}" cy="${Y}" r="${r}" style="fill:var(--accent-soft)"/><circle cx="${X}" cy="${Y}" r="${r}" class="p" style="stroke-width:6"/>`:`<path d="${simCung(X,Y,r,0,n)}L${X} ${Y}Z" style="fill:var(--accent-soft)"/><path d="${simCung(X,Y,r,0,n)}" class="p" style="stroke-width:6"/>`}<path class="c" d="M${A}L${X} ${Y}L${B}"/>${simCham(X,Y,'O','var(--muted)',-mx*18,-my*18+5)}<text class="n" x="${(X+mx*r*.62).toFixed(1)}" y="${(Y+my*r*.62+5).toFixed(1)}" text-anchor="middle">${n}°</text><text x="175" y="405" text-anchor="middle">Cung tô đỏ chiếm ${simSo(n/3.6)}% đường tròn</text>`,
      chu:`Độ dài cung: l = n : 180 · πR = ${ps(n*R,180)} ≈ <b>${simSo(n*R*Math.PI/180)}</b> cm.<br>Diện tích hình quạt: S = n : 360 · πR² = ${ps(n*R*R,360)} ≈ <b>${simSo(n*R*R*Math.PI/360)}</b> cm².`}},
  tt:[['Kéo để cung là nửa đường tròn.',n=>n===180],['Với R = 8 cm, kéo để độ dài cung bằng 4π cm.',(n,R)=>R===8&&n===90],['Kéo để độ dài cung bằng đúng 2π cm và R = 6 cm.',(n,R)=>R===6&&n===60]]});
}
