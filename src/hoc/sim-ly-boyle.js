/* pV = T/50 (atm·lít): ở 300 K tích pV bằng 6 */
moPhong({a:300,x:6,dap:[[300,1.5],[600,6],[450,3]],oa:v=>v+' K',ox:v=>simSo(v)+' lít',
  ve(T,V){const K=T/50,p=K/V,L=V*34,X=44,kx=34,ky=25,B=330,c=(k,l,o)=>lDt(v=>k/v,Math.max(1.3,k/8.3),8.4,v=>X+v*kx,v=>B-v*ky,l,o);let s='',g='';
    for(let i=0;i<18;i++)s+=`<circle cx="${(26+(i*.7549+.1)%1*(L-14)).toFixed(1)}" cy="${(26+(i*.5698+.4)%1*54).toFixed(1)}" r="3.6" fill="var(--accent)"/>`;
    for(let i=2;i<=8;i+=2)g+=lT(X,B-i*ky,X+8.4*kx,B-i*ky)+`<text x="${X-7}" y="${B-i*ky+4}" text-anchor="end">${i}</text><text x="${X+i*kx}" y="${B+16}" text-anchor="middle">${i}</text>`;
    return{svg:lT(20,18,20,88,'t')+lT(20,18,312,18,'t')+lT(20,88,312,88,'t')+`<rect x="${(20+L).toFixed(1)}" y="18" width="10" height="70" fill="var(--muted)"/>`+lT(30+L,53,Math.min(340,30+L+44),53,'t')+s
        +g+lTr(X,B,8.4*kx,8.4*ky,'V (lít)','p (atm)')+(T>300?c(6,'t',lK):'')+c(K,'c')+lT(X,B-p*ky,X+V*kx,B-p*ky,'l',lK)+lT(X+V*kx,B,X+V*kx,B-p*ky,'l',lK)+`<circle cx="${(X+V*kx).toFixed(1)}" cy="${(B-p*ky).toFixed(1)}" r="7" fill="var(--pen)"/>`
        +lD(390,`p ${xx(p,2)} ${simSo(p,2)} atm`,'pen',16)+lD(414,`pV = ${simSo(K,2)} atm·lít`,'accent',16),
      chu:T===300?'Kéo thể tích: áp suất đổi nhưng tích pV <b>luôn bằng 6</b>. Điểm đỏ chạy trên một nhánh hypebol.':`Ở ${T} K, đường đẳng nhiệt nằm <b>phía trên</b> đường 300 K, tích pV lớn hơn.`}},
  tt:[['Ở 300 K, nén khí để áp suất bằng 4 atm.',(T,V)=>T===300&&V===1.5],['Ở 600 K, chọn thể tích để áp suất bằng 2 atm.',(T,V)=>T===600&&V===6],['Ở 450 K, làm cho áp suất bằng 3 atm.',(T,V)=>T===450&&V===3]]});
