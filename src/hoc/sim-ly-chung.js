/* Đồ dùng chung của các mô phỏng Vật lí (sim-ly-*.js): mũi tên, chữ, số. Góc tính bằng độ, trục y của svg hướng xuống. */
const lT=(a,b,c,d,l='l',o='')=>`<path class="${l}" ${o} d="M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${d.toFixed(1)}"/>`,
  lC=(x,y,t,m='muted',n='middle',o='')=>`<text class="n" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${n}" style="fill:var(--${m})${o}">${t}</text>`,
  lD=(y,t,m='ink',c=15)=>`<text x="14" y="${y}" style="fill:var(--${m});font-size:${c}px${m==='ink'?'':';font-weight:700'}">${t}</text>`,
  /* mũi tên từ (a,b) dài L theo góc g, màu m, chữ t ở đầu mũi tên */
  lM=(a,b,L,g,m,t='',k=16)=>{if(L<3)return'';const [c,s]=simD(g),x=a+L*c,y=b+L*s,e=Math.min(11,L*.6),u=x-e*c,v=y-e*s,w=e*.55;return`<path d="M${a.toFixed(1)} ${b.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}" style="stroke:var(--${m});stroke-width:3;fill:none"/><path d="M${x.toFixed(1)} ${y.toFixed(1)}L${(u-w*s).toFixed(1)} ${(v+w*c).toFixed(1)}L${(u+w*s).toFixed(1)} ${(v-w*c).toFixed(1)}Z" style="fill:var(--${m})"/>${t?lC(x+k*c,y+k*s+5,t,m):''}`},
  /* hai trục toạ độ gốc (x0,y0), dài W, H */
  lTr=(x0,y0,W,H,tx,ty)=>lT(x0,y0,x0+W,y0,'t')+lT(x0,y0,x0,y0-H,'t')+`<path d="M${x0+W+6} ${y0}l-8 -4v8zM${x0} ${y0-H-6}l-4 8h8z" style="fill:var(--muted)"/>`+`<text x="${x0+W+4}" y="${y0+31}" text-anchor="end">${tx}</text><text x="${x0+8}" y="${y0-H+2}">${ty}</text>`,
  lXe=(x,y,m='accent')=>`<rect x="${(x-19).toFixed(1)}" y="${y-19}" width="38" height="13" rx="4" style="fill:var(--${m})"/><circle cx="${(x-10).toFixed(1)}" cy="${y-4}" r="4.5" fill="var(--ink)"/><circle cx="${(x+10).toFixed(1)}" cy="${y-4}" r="4.5" fill="var(--ink)"/>`,
  lNen=(x1,x2,y)=>{let s=lT(x1,y,x2,y,'t');for(let x=x1+6;x<x2;x+=12)s+=lT(x,y,x-6,y+7,'l');return s},
  /* đường cong y = f(x) với x từ a tới b; X, Y đổi ra toạ độ trên hình */
  lDt=(f,a,b,X,Y,l='c',o='',n=120)=>{let d='';for(let i=0;i<=n;i++){const v=a+(b-a)*i/n;d+=(i?'L':'M')+X(v).toFixed(1)+' '+Y(f(v)).toFixed(1)}return`<path class="${l}" ${o} d="${d}"/>`},
  lK='stroke-dasharray="5 5"',
  gan=(a,b)=>Math.abs(a-b)<1e-6,xx=(v,n=1)=>gan(v,Math.round(v*10**n)/10**n)?'=':'≈';
