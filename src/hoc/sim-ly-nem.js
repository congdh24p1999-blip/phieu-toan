/* Ném xiên từ mặt đất, g = 10 m/s² */
moPhong({a:30,x:16,dap:[[45,20],[60,20],[90,10]],oa:v=>v+'°',ox:v=>v+' m/s',
  ve(g,v){const k=7.4,X=26,Y=250,r=g*Math.PI/180,vx=v*Math.cos(r),vy=v*Math.sin(r),T=2*vy/10,H=vy*vy/20,L=g===90?0:v*v*Math.sin(2*r)/10,P=t=>[X+vx*t*k,Y-(vy*t-5*t*t)*k],f=p=>p.map(z=>z.toFixed(1)).join(' ');let d='',c='';
    for(let i=0;i<=40;i++)d+=(i?'L':'M')+f(P(T*i/40));for(let t=.5;t<T;t+=.5){const [x,y]=P(t);c+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="var(--accent)" opacity=".55"/>`}
    let th='';for(let i=0;i<=40;i+=10)th+=lT(X+i*k,Y,X+i*k,Y+6,'t')+`<text x="${X+i*k}" y="${Y+22}" text-anchor="middle">${i}${i===40?' m':''}</text>`;const [hx,hy]=P(T/2);
    return{svg:lT(10,Y,340,Y,'t')+th+`<path class="c" d="${d}"/>`+c+lT(hx,hy,hx,Y,'l','stroke-dasharray="5 5"')+lC(Math.max(64,hx),hy-10,`H ${xx(H)} ${simSo(H)} m`,'ok')+lM(X,Y,v*3.2,g,'pen')+(L?`<circle cx="${(X+L*k).toFixed(1)}" cy="${Y}" r="5" fill="var(--accent)"/>`:'')
        +lD(306,`Tầm cao H = ${v}² · sin²${g}° : 20 ${xx(H)} ${simSo(H)} m`,'ok',15)+lD(334,`Tầm xa L = ${v}² · sin${2*g}° : 10 ${xx(L)} ${simSo(L)} m`,'accent',15)+lD(362,`Thời gian bay ${xx(T,2)} ${simSo(T,2)} s`)+lD(388,'Các chấm cách nhau 0,5 s.','muted',13),
      chu:g===45?'Góc 45°: cùng tốc độ thì đây là lúc <b>ném xa nhất</b>.':g===90?'Ném thẳng đứng: tầm xa bằng 0, tầm cao lớn nhất.':g>=10&&90-g!==g&&g%5===0?`Góc ${g}° và góc ${90-g}° cho <b>cùng tầm xa</b>. Góc lớn hơn thì bay cao và lâu hơn.`:''}},
  tt:[['Ném xa nhất với tốc độ 20 m/s.',(g,v)=>g===45&&v===20],['Tốc độ 20 m/s: tìm góc khác 30° mà vẫn xa bằng góc 30°.',(g,v)=>g===60&&v===20],['Ném thẳng đứng để vật lên cao đúng 5 m.',(g,v)=>g===90&&v===10]]});
