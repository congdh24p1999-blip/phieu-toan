/* p = T/(50V) atm */
moPhong({a:3,x:300,dap:[[2,500],[4,600],[6,300]],oa:v=>v+' lít',ox:v=>`${v} K (${simSo(v-273,0)} °C)`,
  ve(V,T){const p=T/50/V,X=46,B=330,kx=.45,ky=29,L=V*28,v=5+Math.sqrt(T/200)*7,[c,d]=simD(220-p*40),f=k=>`<g>${lT(X,B,X+200*kx,B-4/k*ky,'t',lK)}${lT(X+200*kx,B-4/k*ky,X+600*kx,B-12/k*ky,k===V?'c':'l')}</g>`;let s='',g='';
    for(let i=0;i<8;i++)s+=lM(26+(i*.7549+.1)%1*(L-24),32+(i*.5698+.3)%1*52,v,i*67%360,'accent');
    for(let i=1;i<=6;i++)g+=lT(X,B-i*ky,X+282,B-i*ky)+`<text x="${X-6}" y="${B-i*ky+4}" text-anchor="end">${i}</text>`;for(const i of [200,400,600])g+=`<text x="${X+i*kx}" y="${B+16}" text-anchor="middle">${i}</text>`;
    return{svg:`<rect x="14" y="14" width="${L}" height="88" rx="6" style="fill:var(--accent);opacity:.12"/><rect x="14" y="14" width="${L}" height="88" rx="6" class="t"/>`+s
        +lT(14+L,58,238,58,'t')+`<circle cx="280" cy="58" r="42" class="t" style="fill:var(--surface)"/>`+[0,1,2,3,4,5,6].map(i=>{const [a,b]=simD(220-i*40);return`<text x="${(280+31*a).toFixed(1)}" y="${(62+31*b).toFixed(1)}" text-anchor="middle" style="font-size:11px">${i}</text>`}).join('')+lT(280,58,280+22*c,58+22*d,'p')+`<circle cx="280" cy="58" r="4" fill="var(--pen)"/><text x="280" y="88" text-anchor="middle" style="font-size:11px">atm</text>`
        +g+lTr(X,B,282,6.3*ky,'T (K)','p (atm)')+f(V)+`<circle cx="${(X+T*kx).toFixed(1)}" cy="${(B-p*ky).toFixed(1)}" r="7" fill="var(--pen)"/>`
        +lD(388,`p ${xx(p,2)} ${simSo(p,2)} atm`,'pen',16)+lD(412,`p : T ${xx(2/V,2)} ${simSo(2/V,2)} atm cho mỗi 100 K`,'accent',16),
      chu:'Nóng hơn thì phân tử chạy nhanh hơn (mũi tên dài hơn), va mạnh hơn và nhiều hơn nên áp suất tăng. Bình <b>nhỏ</b> thì đường <b>dốc</b> hơn.'}},
  tt:[['Bình 2 lít: đun đến khi áp suất bằng 5 atm.',(V,T)=>V===2&&T===500],['Bình 4 lít: đun đến khi áp suất bằng 3 atm.',(V,T)=>V===4&&T===600],['Ở 300 K, chọn bình để áp suất chỉ còn 1 atm.',(V,T)=>V===6&&T===300]]});
