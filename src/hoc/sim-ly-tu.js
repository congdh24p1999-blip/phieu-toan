/* Tụ điện: Q = CU, W = ½QU */
moPhong({a:20,x:6,dap:[[30,20],[20,10],[50,10]],oa:v=>v+' μF',ox:v=>v+' V',
  ve(C,U){const Q=C*U,W=C*U*U/2000,X=56,B=322,ku=13,kq=.16,n=Math.round(Q/50);let g='',d='';for(let i=5;i<=20;i+=5)g+=lT(X+i*ku,B,X+i*ku,B-160)+`<text x="${X+i*ku}" y="${B+16}" text-anchor="middle">${i}</text>`;for(let i=200;i<=1000;i+=200)g+=lT(X,B-i*kq,X+20*ku,B-i*kq)+`<text x="${X-6}" y="${B-i*kq+4}" text-anchor="end">${i}</text>`;
    for(let i=0;i<n;i++){const x=175+(i-(n-1)/2)*12;d+=`<path d="M${x-4} 34h8M${x} 30v8" style="stroke:var(--pen);stroke-width:2"/><path d="M${x-4} 94h8" style="stroke:var(--accent);stroke-width:2"/>`}
    return{svg:`<rect x="50" y="44" width="250" height="7" style="fill:var(--pen)"/><rect x="50" y="77" width="250" height="7" style="fill:var(--accent)"/>`+lC(175,69,'lớp cách điện')+d+lT(175,44,175,44,'t')
        +(U?`<path d="M${X} ${B}L${X+U*ku} ${B}V${(B-Q*kq).toFixed(1)}Z" style="fill:var(--accent-soft)"/>`:'')+g+lTr(X,B,20*ku+10,166,'U (V)','Q (μC)')+lT(X,B,X+20*ku,B-20*C*kq,'c')+`<circle cx="${X+U*ku}" cy="${(B-Q*kq).toFixed(1)}" r="6" fill="var(--pen)"/>`
        +lD(378,`Điện tích: Q = ${C} · ${U} = ${Q} μC`,'pen',16)+lD(404,`Năng lượng: ½ · ${Q} · ${U} μJ = ${simSo(W,2)} mJ`,'accent',15),
      chu:U===0?'Chưa nạp điện: hai bản trung hoà.':'Tăng U thì Q tăng theo, còn <b>độ dốc</b> của đường thẳng, tức điện dung C, giữ nguyên. Phần tô là năng lượng.'}},
  tt:[['Nạp cho tụ điện tích 600 μC.',(C,U)=>C*U===600],['Tụ 20 μF: tìm hiệu điện thế để năng lượng bằng 1 mJ.',(C,U)=>C===20&&U===10],['Ở 10 V, chọn tụ tích được 500 μC.',(C,U)=>C===50&&U===10]]});
