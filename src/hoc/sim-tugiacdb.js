/* Hình bình hành ABCD có AB = 6 cm; đổi góc A và cạnh AD để thành hình chữ nhật, hình thoi, hình vuông */
{
moPhong({a:60,x:4,dap:[[90,8],[60,6],[90,6]],oa:v=>v+'°',ox:v=>v+' cm',
  ve(g,d){const k=22,[c,s]=simD(-g),v=[d*c,d*s],P=[[0,0],[6,0],[6+v[0],v[1]],v],cx=(6+v[0])/2,cy=v[1]/2,Q=P.map(p=>[175+(p[0]-cx)*k,215+(p[1]-cy)*k]),L=(p,q)=>`M${p.map(z=>z.toFixed(1))}L${q.map(z=>z.toFixed(1))}`,ac=Math.hypot(6+v[0],v[1]),bd=Math.hypot(6-v[0],v[1]);
    const ten=g===90&&d===6?'hình vuông':g===90?'hình chữ nhật':d===6?'hình thoi':'hình bình hành',go=Math.round(2*Math.asin(Math.min(1,Math.sqrt(Math.max(0,(36-(ac/2-bd/2)**2)/(ac*bd)))))*180/Math.PI),nho=Math.min(go,180-go);
    return{svg:`<path d="${L(Q[0],Q[1])}L${Q[2].map(z=>z.toFixed(1))}L${Q[3].map(z=>z.toFixed(1))}Z" style="fill:var(--accent-soft);stroke:var(--ink);stroke-width:2.4"/><path class="c" d="${L(Q[0],Q[2])}"/><path class="d" d="${L(Q[1],Q[3])}"/>`
        +Q.map((q,i)=>{const e=[q[0]-175,q[1]-215],l=Math.hypot(...e);return`<text class="n" x="${(q[0]+e[0]/l*16).toFixed(1)}" y="${(q[1]+e[1]/l*16+5).toFixed(1)}" text-anchor="middle">${'ABCD'[i]}</text>`}).join('')+`<text class="n" x="175" y="24" text-anchor="middle">${ten[0].toUpperCase()+ten.slice(1)}</text>`,
      chu:`AB = 6 cm, AD = ${d} cm, ∠A = ${g}°: <b>${ten}</b>.<br>Hai đường chéo: AC ≈ ${simSo(ac)} cm, BD ≈ ${simSo(bd)} cm${g===90?', <b>bằng nhau</b>':', không bằng nhau'}.<br>Góc giữa hai đường chéo: ${d===6?'<b>90°</b>':'khoảng '+nho+'°'}.`}},
  tt:[['Kéo thành hình chữ nhật nhưng không phải hình vuông. So sánh AC với BD.',(g,d)=>g===90&&d!==6],['Kéo thành hình thoi nhưng không phải hình vuông. Hai đường chéo cắt nhau thế nào?',(g,d)=>g!==90&&d===6],['Kéo thành hình vuông.',(g,d)=>g===90&&d===6]]});
}
