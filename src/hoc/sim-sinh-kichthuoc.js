moPhong({a:4,x:1,dap:[[2,1],[6,1],[6,3]],oa:v=>v+' μm',
  ve(a,n){const S=6*a*a*n,V=a**3,W=70+a*9,x0=40,y0=265,d=W*.38,F=(x,y,dx,dy,ex,ey,m)=>`<path d="M${x} ${y}l${dx} ${dy}l${ex} ${ey}l${-dx} ${-dy}z" style="fill:var(--${m});stroke:var(--ink);stroke-width:1.5"/>`;let s='';const e=W/n,f=d/n;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){s+=F(x0+i*e,y0-j*e,e,0,0,-e,'accent-soft')+F(x0+i*e+j*f,y0-W-j*f,e,0,f,-f,'surface')+F(x0+W+i*f,y0-j*e-i*f,f,-f,0,-e,'line')}
    s+=lC(x0+W/2,y0+22,a+' μm','ink');
    const B=(y,t,v,mx,m)=>`<text x="14" y="${y}">${t}</text><rect x="150" y="${y-13}" width="${Math.max(3,Math.min(1,v/mx)*184).toFixed(1)}" height="16" rx="4" style="fill:var(--${m})"/>`,tl=S/V;
    s+=B(322,'S : V',tl,6,'ok');
    return{svg:s+lD(352,`${n**3} tế bào, cạnh ${simSo(a/n,2)} μm`,'ink',16)+lD(378,`S = ${simSo(S)} μm²; V = ${V} μm³`,'ink',15)+lD(406,`S : V ${xx(tl,2)} ${simSo(tl,2)}`,'ok',18),
      chu:n>1?`Tổng thể tích vẫn ${V} μm³ nhưng tổng diện tích gấp ${n} lần. Tế bào nhỏ có nhiều bề mặt hơn để trao đổi chất.`:'Cạnh tăng thì thể tích tăng nhanh hơn diện tích, tỉ lệ S : V giảm, trao đổi chất chậm lại.'}},
  tt:[['Tìm một tế bào không chia có S : V bằng 3.',(a,n)=>n===1&&a===2],['Tìm một tế bào không chia có S : V bằng 1.',(a,n)=>n===1&&a===6],['Giữ thể tích 216 μm³, chia nhỏ để S : V bằng 3.',(a,n)=>a===6&&n===3]]});
