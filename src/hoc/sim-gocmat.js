/* S.ABCD đáy hình vuông, SA ⊥ đáy: góc của SB, SC với đáy theo chiều cao SA */
{
const g=(h,k)=>Math.atan(h/k)*180/Math.PI,V2=Math.SQRT2;
moPhong({a:4,x:4,dap:[[5,5],[7,5],[8,4]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(h,c){const A=[120,250],D=[120+c*24,250],B=[120-c*11,250+c*15],C=[B[0]+c*24,B[1]],S=[120,250-h*24],d=(...p)=>'M'+p.map(q=>q.map(t=>t.toFixed(1)).join(' ')).join('L'),b=g(h,c),e=g(h,c*V2),ten=(p,s,dx,dy)=>`<text class="n" x="${p[0]+dx}" y="${p[1]+dy}" text-anchor="middle">${s}</text>`;
    const goc=(O,P,Q,r)=>{const f=T=>{const l=Math.hypot(T[0]-O[0],T[1]-O[1]);return[O[0]+(T[0]-O[0])*r/l,O[1]+(T[1]-O[1])*r/l]},p=f(P),q=f(Q);return`M${p.map(t=>t.toFixed(1)).join(' ')}A${r} ${r} 0 0 ${(P[0]-O[0])*(Q[1]-O[1])-(P[1]-O[1])*(Q[0]-O[0])>0?1:0} ${q.map(t=>t.toFixed(1)).join(' ')}`};
    return{svg:`<path d="${d(A,B,C,D)}Z" fill="var(--accent-soft)"/><path class="t" stroke-dasharray="6 5" d="${d(S,A)}${d(B,A,D)}${d(A,C)}"/><path class="t" d="${d(S,D,C,B)}"/><path class="c" d="${d(S,B)}"/><path class="d" d="${d(S,C)}"/><path class="c" style="stroke-width:2" d="${goc(B,A,S,26)}"/><path class="d" style="stroke-width:2" d="${goc(C,A,S,34)}"/>${ten(S,'S',0,-8)}${ten(A,'A',-12,0)}${ten(B,'B',-10,14)}${ten(C,'C',10,16)}${ten(D,'D',13,4)}
<text x="18" y="400" style="fill:var(--accent);font-weight:700;font-size:15px">Góc (SB, đáy) = góc SBA ≈ ${simSo(b)}°</text><text x="18" y="422" style="fill:var(--ok);font-weight:700;font-size:15px">Góc (SC, đáy) = góc SCA ≈ ${simSo(e)}°</text>`,
      chu:`AB = ${simSo(c)}, AC = ${simSo(c)}√2 ≈ ${simSo(c*V2,2)}.<br>tan SBA = SA : AB = ${simSo(h/c,2)}.<br>tan SCA = SA : AC ≈ ${simSo(h/c/V2,2)}.<br>AC dài hơn AB nên góc của SC luôn nhỏ hơn góc của SB.`}},
  tt:[['Chỉnh để góc giữa SB và đáy bằng 45°.',(h,c)=>h===c],['Giữ đáy bằng 5, tìm SA để góc giữa SC và đáy gần 45° nhất.',(h,c)=>c===5&&h===7],['Tạo hình có góc giữa SB và đáy lớn hơn 60°.',(h,c)=>g(h,c)>60]]});
}
