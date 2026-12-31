/* V = T/(100p) lít */
moPhong({a:1,x:300,dap:[[1,400],[2,600],[1.5,300]],oa:v=>simSo(v)+' atm',ox:v=>`${v} K (${simSo(v-273,0)} °C)`,
  ve(p,T){const V=T/100/p,X=150,B=310,kx=.29,ky=38,h=V*38;let s='',g='';
    for(let i=0;i<14;i++)s+=`<circle cx="${(27+(i*.7549+.2)%1*62).toFixed(1)}" cy="${(B-9-(i*.5698+.5)%1*(h-18)).toFixed(1)}" r="3.6" fill="var(--accent)"/>`;
    for(let i=1;i<=6;i++)g+=lT(X,B-i*ky,X+185,B-i*ky)+`<text x="${X-6}" y="${B-i*ky+4}" text-anchor="end">${i}</text>`;for(const i of [200,400,600])g+=`<text x="${X+i*kx}" y="${B+16}" text-anchor="middle">${i}</text>`;
    const n=Math.round((p-1)*2);let q='';for(let i=0;i<=n;i++)q+=`<rect x="${44+i%2*3}" y="${(B-h-20-i*9).toFixed(1)}" width="28" height="8" rx="2" fill="var(--ok)"/>`;
    return{svg:`<rect x="18" y="${(B-h).toFixed(1)}" width="80" height="${h.toFixed(1)}" style="fill:var(--accent);opacity:.12"/>`+lT(18,40,18,B,'t')+lT(98,40,98,B,'t')+lT(18,B,98,B,'t')+`<rect x="18" y="${(B-h-11).toFixed(1)}" width="80" height="11" fill="var(--muted)"/>`+q+s
        +g+lTr(X,B,185,6.4*ky,'T (K)','V (lít)')+lT(X,B,X+200*kx,B-2/p*ky,'t',lK)+lT(X+200*kx,B-2/p*ky,X+600*kx,B-6/p*ky,'c')+`<circle cx="${(X+T*kx).toFixed(1)}" cy="${(B-V*ky).toFixed(1)}" r="7" fill="var(--pen)"/>`
        +lD(374,`V ${xx(V,2)} ${simSo(V,2)} lít`,'pen',16)+lD(400,`V : T ${xx(1/p,2)} ${simSo(1/p,2)} lít cho mỗi 100 K`,'accent',16),
      chu:'Thể tích tăng đều theo <b>nhiệt độ tuyệt đối</b>; kéo dài đường thẳng thì đi qua gốc 0 K. '+(p>1?'Áp suất lớn hơn thì đường ít dốc hơn.':'')}},
  tt:[['Ở áp suất 1 atm, đun để khí có thể tích 4 lít.',(p,T)=>p===1&&T===400],['Ở áp suất 2 atm, đun để khí có thể tích 3 lít.',(p,T)=>p===2&&T===600],['Giữ khí ở 300 K, chọn áp suất để thể tích là 2 lít.',(p,T)=>T===300&&p===1.5]]});
