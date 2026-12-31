/* Phân chia tế bào: a tế bào ban đầu, x lần phân chia */
moPhong({a:1,x:3,dap:[[1,5],[3,3],[4,4]],oa:v=>v+' tế bào',ox:v=>v+' lần',
  ve(a,n){const N=a*2**n,c=Math.ceil(Math.sqrt(N*1.35)),h=Math.ceil(N/c),s=Math.min(310/c,240/h,86),r=s*.43,x0=175-c*s/2,y0=140-h*s/2;let g='';
    for(let i=0;i<N;i++){const x=x0+(i%c+.5)*s,y=y0+(((i/c)|0)+.5)*s,m=(i/(N/a))|0;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="fill:var(--accent-soft);stroke:var(--${['accent','pen','ok','ink'][m]});stroke-width:${Math.max(1,r/9).toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*.33).toFixed(1)}" fill="var(--${['accent','pen','ok','ink'][m]})"/>`}
    const d=[];for(let i=0;i<=n;i++)d.push(a*2**i);
    return{svg:g+lD(300,`${n?`Sau ${n} lần phân chia`:'Lúc đầu'}: ${N} tế bào`,'accent',18)+(n?lD(326,a+' · '+Array(n).fill(2).join(' · ')+` = ${N}`,'pen',15):'')+lD(352,'Dãy số: '+d.join(', '),'ink',15)+lD(378,'Mỗi màu là con cháu của một tế bào ban đầu.','muted',13),
      chu:n?'Mỗi lần phân chia, số tế bào <b>gấp đôi</b>.'+(n>2?` Sau ${n} lần thì gấp ${2**n} lần, không phải ${2*n} lần.`:''):'Một tế bào mẹ phân chia thành <b>hai tế bào con</b>.'}},
  tt:[['Từ 1 tế bào, tạo ra 32 tế bào.',(a,n)=>a===1&&n===5],['Tạo ra đúng 24 tế bào.',(a,n)=>a*2**n===24],['Từ 4 tế bào, tạo ra 64 tế bào.',(a,n)=>a===4&&n===4]]});
