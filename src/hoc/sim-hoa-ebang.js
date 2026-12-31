{const uoc=(a,b)=>b?uoc(b,a%b):a;
moPhong({a:1,x:1,dap:[[4,3],[8,6],[2,2]],
  ve(a,x){const c=3*a,n=4*x,g=Math.max(-14,Math.min(14,(n-c)*1.6)),cx=175,cy=190,R=120,[u,v]=[Math.cos(g*Math.PI/180),Math.sin(g*Math.PI/180)],A=[cx-R*u,cy-R*v],B=[cx+R*u,cy+R*v];let s='';
    for(let i=0;i<a;i++)s+=`<circle cx="${22+(i%4)*32}" cy="${30+Math.floor(i/4)*34}" r="13" fill="var(--line)"/><text class="n" x="${22+(i%4)*32}" y="${35+Math.floor(i/4)*34}" text-anchor="middle" style="font-size:13px">Al</text>`;
    for(let i=0;i<x;i++){const X=218+(i%3)*46,Y=30+Math.floor(i/3)*34;s+=`<circle cx="${X}" cy="${Y}" r="10" fill="var(--accent-soft)"/><circle cx="${X+15}" cy="${Y}" r="10" fill="var(--accent-soft)"/><text class="n" x="${X+7.5}" y="${Y+5}" text-anchor="middle" style="font-size:13px">O₂</text>`}
    const chong=(P,m,l)=>{let t='';for(let i=0;i<m;i++)t+=`<circle cx="${(P[0]-30+(i%6)*12).toFixed(1)}" cy="${(P[1]-9-Math.floor(i/6)*12).toFixed(1)}" r="5" fill="var(--${l})"/>`;return t+lT(P[0]-40,P[1],P[0]+40,P[1],'t')};
    s+=lT(A[0],A[1],B[0],B[1],'t')+`<path d="M${cx} ${cy}l-20 62h40z" fill="var(--muted)"/>`+chong(A,c,'pen')+chong(B,n,'accent')+lC(A[0],A[1]+26,`nhường ${c}`,'pen')+lC(B[0],B[1]+26,`nhận ${n}`,'accent');
    const b=c===n,k=b?uoc(a,x):1;
    return{svg:s+lD(296,`Al nhường: ${a} · 3 = ${c} electron`,'pen',16)+lD(322,`O₂ nhận: ${x} · 4 = ${n} electron`,'accent',16)+lD(362,b?`${a}Al + ${x}O₂ → ${a/2}Al₂O₃`:'Chưa thăng bằng electron',b?'ok':'ink',19)+(b&&k>1?lD(390,`Rút gọn cho ${k}: ${a/k}Al + ${x/k}O₂ → ${a/2/k}Al₂O₃`,'ink',15):''),
      chu:b?(k>1?'Đã thăng bằng, nhưng hệ số còn <b>rút gọn</b> được.':'Electron nhường <b>bằng</b> electron nhận, hệ số đã tối giản.'):c>n?`Thừa ${c-n} electron nhường: cần thêm O₂ hoặc bớt Al.`:`Thiếu ${n-c} electron nhường: cần thêm Al hoặc bớt O₂.`}},
  tt:[['Tìm hệ số tối giản để electron nhường bằng electron nhận.',(a,x)=>a===4&&x===3],['Tìm một bộ hệ số khác cũng thăng bằng.',(a,x)=>a===8&&x===6],['Đặt hệ số để số electron O₂ có thể nhận nhiều hơn số Al nhường đúng 2.',(a,x)=>4*x-3*a===2]]});}
