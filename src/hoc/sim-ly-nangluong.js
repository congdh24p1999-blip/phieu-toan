/* Con lắc lò xo k = 100 N/m: W = 5A² (mJ, A tính bằng cm) */
moPhong({a:6,x:6,dap:[[6,0],[6,3],[8,0]],oa:v=>v+' cm',ox:v=>simSo(v)+' cm',chan:(A,x)=>[A,Math.max(-A,Math.min(A,x))],
  ve(A,x){const X=190,k=12,Y=54,B=312,ke=.36,W=5*A*A,t=5*x*x,d=W-t,vx=X+x*k,L=vx-15-18,n=10;let z=`M18 ${Y}h6`;const b=(L-12)/n;for(let i=0;i<n;i++)z+=`L${(24+b*(i+.25)).toFixed(1)} ${Y-9}L${(24+b*(i+.75)).toFixed(1)} ${Y+9}`;z+=`L${(vx-21).toFixed(1)} ${Y}h6`;
    const e=v=>v*ke,cot=(cx,v,m)=>`<rect x="${cx}" y="${(B-e(v)).toFixed(1)}" width="14" height="${e(v).toFixed(1)}" style="fill:var(--${m})"/>`;
    let g='';for(let i=-10;i<=10;i+=5)g+=lT(X+i*k,B,X+i*k,B+5,'t')+`<text x="${X+i*k}" y="${B+19}" text-anchor="middle">${simSo(i)}</text>`;
    return{svg:lT(18,Y-24,18,Y+18,'t')+lNen(18,340,Y+17)+`<path class="t" d="${z}"/><rect x="${vx-15}" y="${Y-15}" width="30" height="30" rx="4" style="fill:var(--accent)"/>`+lT(X,Y-24,X,B,'l',lK)
        +g+lT(X-11*k,B,X+11*k,B,'t')+`<text x="346" y="${B+36}" text-anchor="end">li độ x (cm)</text>`+lDt(()=>W,-A,A,v=>X+v*k,v=>B-e(v),'t')+lDt(v=>5*v*v,-A,A,v=>X+v*k,v=>B-e(v),'d')+lDt(v=>W-5*v*v,-A,A,v=>X+v*k,v=>B-e(v),'p')
        +lT(vx,Y+18,vx,B,'t',lK)+`<circle cx="${vx}" cy="${(B-e(t)).toFixed(1)}" r="6" fill="var(--ok)"/><circle cx="${vx}" cy="${(B-e(d)).toFixed(1)}" r="6" fill="var(--pen)"/>`+cot(24,t,'ok')+cot(24,0,'pen')+`<rect x="24" y="${(B-e(W)).toFixed(1)}" width="14" height="${e(d).toFixed(1)}" style="fill:var(--pen)"/>`+lC(31,B-e(W)-8,'W','ink')
        +lD(370,`Thế năng: ½ · 100 · ${simSo(Math.abs(x)/100,2)}² = ${t} mJ`,'ok')+lD(392,`Động năng: ${W} − ${t} = ${d} mJ`,'pen')+lD(414,`Cơ năng: ${W} mJ`),
      chu:Math.abs(x)===A?'Ở biên: động năng bằng 0, thế năng bằng <b>cơ năng</b>.':x===0?'Ở vị trí cân bằng: thế năng bằng 0, động năng bằng <b>cơ năng</b>.':gan(d,3*t)?'Li độ bằng nửa biên độ: động năng gấp <b>3 lần</b> thế năng.':'Đường xanh là thế năng, đường đỏ là động năng. Cộng lại luôn bằng cơ năng.'}},
  tt:[['Đưa vật tới chỗ động năng lớn nhất.',(A,x)=>x===0],['Tìm chỗ động năng bằng 3 lần thế năng.',(A,x)=>x!==0&&gan(Math.abs(x)*2,A)],['Chọn biên độ để cơ năng bằng 320 mJ.',A=>A===8]]});
