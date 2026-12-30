/* Hai đường thẳng a, b bị c cắt: đổi góc tại A và độ nghiêng của b, so góc so le trong, đồng vị, trong cùng phía */
{
moPhong({a:60,x:15,dap:[[120,0],[90,0],[60,10]],oa:v=>v+'°',ox:v=>(v<0?'−'+-v:v)+'°',
  ve(g,t){const k=85/Math.tan(g*Math.PI/180),A=[175+k,115],B=[175-k,285],B1=g-t,q=(P,d,l)=>{const [x,y]=simD(d);return`${(P[0]+x*l).toFixed(1)} ${(P[1]+y*l).toFixed(1)}`},
    nhan=(P,g1,g2,r,s)=>{const [x,y]=simD((g1+g2)/2);return`<text x="${(P[0]+x*r).toFixed(1)}" y="${(P[1]+y*r+5).toFixed(1)}" text-anchor="middle">${s}</text>`};
    return{svg:'<clipPath id="ssC"><rect x="4" y="6" width="342" height="390"/></clipPath><g clip-path="url(#ssC)">'+`<path class="t" d="M4 ${A[1]}H346"/><path class="t" d="M${q(B,t,400)}L${q(B,t+180,400)}"/><path class="t" d="M${q(A,g,300)}L${q(B,g+180,300)}"/>`
      +`<path class="c" d="${simCung(A[0],A[1],24,180,180+g)}"/><path class="d" d="${simCung(A[0],A[1],24,0,g)}"/><path class="c" d="${simCung(B[0],B[1],24,t,g)}"/></g>`
      +nhan(A,180,180+g,50,g+'°')+nhan(A,0,g,50,g+'°')+nhan(B,t,g,50,B1+'°')
      +`<text class="n" x="14" y="105">a</text><text class="n" x="14" y="${(B[1]+(B[0]-14)*Math.tan(t*Math.PI/180)-10).toFixed(1)}">b</text>`+simCham(...A,'A','var(--ink)',g<90?-14:15,-10)+simCham(...B,'B','var(--ink)',g<90?-14:15,24),
      chu:`Hai góc so le trong (màu đậm): <b>${g}°</b> và <b>${B1}°</b>.<br>Hai góc đồng vị: ${g}° và ${B1}°.<br>Tổng hai góc trong cùng phía: ${180-g}° + ${B1}° = ${180-t}°.<br>${t?`Hai góc so le trong khác nhau: a và b <b>cắt nhau</b> nếu kéo dài.`:'Hai góc so le trong bằng nhau: a và b <b>song song</b>.'}`}},
  tt:[['Kéo độ nghiêng của b để a song song với b. So hai góc so le trong.',(g,t)=>t===0],['Tạo hình để c vuông góc với cả a và b.',(g,t)=>g===90&&t===0],['Làm cho tổng hai góc trong cùng phía bằng 170°. Khi đó a và b có song song không?',(g,t)=>t===10]]});
}
