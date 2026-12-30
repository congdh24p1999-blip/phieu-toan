/* Định lí Thalès: MN song song với BC, M chạy trên AB; đổi vị trí đỉnh A, tỉ số vẫn giữ */
{
moPhong({a:6,x:4,dap:[[5,4],[8,4],[8,9]],oa:v=>simSo(v)+' cm',ox:v=>v,
  ve(m,p){const AB=10,A=[40+p*27,60],B=[45,330],C=[305,330],t=m/AB,P=(X,k)=>[A[0]+(X[0]-A[0])*k,A[1]+(X[1]-A[1])*k],M=P(B,t),N=P(C,t),f=q=>q.map(z=>z.toFixed(1)).join(' '),AC=Math.hypot(C[0]-A[0],C[1]-A[1])/Math.hypot(B[0]-A[0],B[1]-A[1])*AB,BC=260/Math.hypot(B[0]-A[0],B[1]-A[1])*AB;
    return{svg:`<path class="t" d="M${f(A)}L${f(B)}L${f(C)}Z"/><path class="c" d="M${f(M)}L${f(N)}"/><path class="d" d="M${f(A)}L${f(M)}M${f(A)}L${f(N)}"/><path class="p" d="M${f(M)}L${f(B)}M${f(N)}L${f(C)}"/>`+[[A,'A',0,-12],[B,'B',-6,20],[C,'C',6,20],[M,'M',-16,2],[N,'N',16,2]].map(([q,n,dx,dy])=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4" style="fill:var(--ink)"/><text class="n" x="${(q[0]+dx).toFixed(1)}" y="${(q[1]+dy).toFixed(1)}" text-anchor="middle">${n}</text>`).join('')+'<text x="175" y="385" text-anchor="middle">MN song song với BC, AB = 10 cm</text>',
      chu:`AM = ${simSo(m)} cm, MB = ${simSo(AB-m)} cm: AM : MB = <b>${simSo(m/(AB-m),2)}</b><br>AN ≈ ${simSo(AC*t,2)} cm, NC ≈ ${simSo(AC*(1-t),2)} cm: AN : NC = <b>${simSo(m/(AB-m),2)}</b><br>MN : BC ≈ ${simSo(BC*t,2)} : ${simSo(BC,2)} = <b>${simSo(t,2)}</b>, đúng bằng AM : AB.`}},
  tt:[['Kéo M về trung điểm của AB. N nằm ở đâu, MN bằng mấy phần BC?',m=>m===5],['Kéo để AM : MB = 4. Đọc tỉ số MN : BC, nó có bằng 4 không?',m=>m===8],['Giữ AM = 8 cm, dời đỉnh A sang vị trí 9. Các tỉ số có đổi không?',(m,p)=>m===8&&p===9]]});
}
