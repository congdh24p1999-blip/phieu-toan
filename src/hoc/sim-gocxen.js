/* Hai cạnh và một góc không xen giữa: AB = 6, góc B, cạnh AC. Cung tròn tâm A bán kính AC cắt tia Bx ở 0, 1 hoặc 2 điểm */
{
const dem=(b,m)=>{const s=6*Math.sin(b*Math.PI/180),c=6*Math.cos(b*Math.PI/180),d=m*m-s*s;return d<-1e-9?[]:d<1e-9?[c]:[c-Math.sqrt(d),c+Math.sqrt(d)].filter(v=>v>1e-9)};
moPhong({a:45,x:6.5,dap:[[40,4.5],[50,3],[40,7]],oa:v=>v+'°',ox:v=>simSo(v)+' cm',
  ve(b,m){const u=26,B=[30,290],[p,q]=simD(b),A=[B[0]+6*u*p,B[1]+6*u*q],K=dem(b,m),f=z=>z.map(v=>v.toFixed(1)).join(' '),P=K.map(v=>[B[0]+v*u,B[1]]);
    return{svg:`<clipPath id="gxC"><rect x="4" y="4" width="342" height="400"/></clipPath><g clip-path="url(#gxC)"><circle class="p" stroke-dasharray="6 5" cx="${A[0].toFixed(1)}" cy="${A[1].toFixed(1)}" r="${m*u}"/></g><path class="t" d="M${f(B)}H345"/><path class="t" d="M${f(A)}L${f(B)}"/><path class="t" d="${simCung(...B,22,0,b)}"/>`
      +P.map((C,i)=>`<path class="${i?'c':'d'}" d="M${f(A)}L${f(C)}"/>`).join('')+simCham(...A,'A','var(--ink)')+simCham(...B,'B','var(--ink)',-6,24)+P.map((C,i)=>simCham(...C,P.length>1?'C'+'₁₂'[i]:'C',i?'var(--accent)':'var(--ok)',0,24)).join('')+`<text class="n" x="338" y="280" text-anchor="middle">x</text>`,
      chu:`AB = 6 cm, góc B = ${b}°, AC = ${simSo(m)} cm. Góc B <b>không</b> xen giữa AB và AC.<br>`+(K.length>1?`Vẽ được <b>hai</b> tam giác khác nhau: BC₁ ≈ ${simSo(K[0])} cm, BC₂ ≈ ${simSo(K[1])} cm. Ba yếu tố này chưa đủ để hai tam giác bằng nhau.`:K.length?`Vẽ được <b>một</b> tam giác, BC ≈ ${simSo(K[0])} cm.`:'<b>Không</b> vẽ được tam giác: AC quá ngắn, cung tròn không chạm tia Bx.')}},
  tt:[['Kéo để vẽ được hai tam giác khác nhau từ cùng ba số liệu.',(b,m)=>dem(b,m).length===2],['Kéo để không vẽ được tam giác nào.',(b,m)=>!dem(b,m).length],['Tìm trường hợp chỉ vẽ được một tam giác. So AC với AB.',(b,m)=>dem(b,m).length===1]]});
}
