/* Biểu đồ cột: số cây bốn lớp trồng được */
moPhong({a:10,x:14,dap:[[18,14],[15,10],[15,14]],oa:v=>v+' cây',ox:v=>v+' cây',
  ve(b,c){const V=[12,b,c,9],L=['4A','4B','4C','4D'],y0=320,z=13,m=Math.max(...V),n=Math.min(...V),T=V.reduce((s,v)=>s+v,0);let s='';for(let k=0;k<=20;k+=5)s+=tL(42,y0-k*z,338,y0-k*z,'l')+tT(26,y0-k*z+5,k,'');
    V.forEach((v,i)=>{const x=62+i*70;s+=tO(x,y0-v*z,40,v*z,i===1?'accent':i===2?'pen':'ok',.55)+tT(x+20,y0-v*z-7,v)+tT(x+20,y0+20,L[i],'')});
    const ai=k=>V.map((v,i)=>v===k?L[i]:'').filter(Boolean).join(', ');
    return{svg:tT(80,38,'Số cây (cây)','')+s+tL(42,y0,338,y0,'t'),chu:`Nhiều nhất: lớp ${ai(m)} (${m} cây). Ít nhất: lớp ${ai(n)} (${n} cây).<br>Cả bốn lớp: 12 + ${b} + ${c} + 9 = <b>${T}</b> (cây).`}},
  tt:[['Kéo để lớp 4B trồng được nhiều cây nhất.',(b,c)=>b>c&&b>12],['Lớp 4B trồng nhiều hơn lớp 4C đúng 5 cây.',(b,c)=>b-c===5],['Cả bốn lớp trồng được 50 cây.',(b,c)=>b+c===29]]});
