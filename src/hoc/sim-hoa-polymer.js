{const P=[['Polyethylene','PE','H',28,'CH₂=CH₂'],['Polypropylene','PP','CH₃',42,'CH₂=CH–CH₃'],['Poly(vinyl chloride)','PVC','Cl',62.5,'CH₂=CHCl'],['Polystyrene','PS','C₆H₅',104,'CH₂=CH–C₆H₅']],so=v=>simSo(v).replace(/\B(?=(\d{3})+$)/g,' ');
moPhong({a:0,x:1000,dap:[[0,5000],[2,12000],[3,3000]],oa:v=>P[v][1],ox:v=>so(v),
  ve(a,n){const [t,k,R,M,mo]=P[a],m=M*n;let s=`<text class="n" x="14" y="26">Monomer: ${mo}</text>`;
    const nut=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="13" style="fill:var(--${c})"/><text x="${x}" y="${y+5}" text-anchor="middle" style="font-weight:700;font-size:14px;fill:var(--surface)">C</text>`;
    [60,175,290].forEach(x=>{s+=lT(x-18,64,x+18,64,'t')+lT(x-18,71,x+18,71,'t')+nut(x-20,68,'muted')+nut(x+20,68,'accent')+lT(x+20,81,x+20,92,'t')+`<text x="${x+20}" y="107" text-anchor="middle" style="fill:var(--accent);font-weight:700">${R}</text>`});
    s+=`<text x="175" y="136" text-anchor="middle">mở liên kết đôi, nối lại với nhau</text>`+lM(320,122,34,-90,'pen');
    s+=lT(8,192,342,192,'t');for(let i=0;i<4;i++){const x=50+i*83;s+=nut(x-20,192,'muted')+nut(x+20,192,'accent')+lT(x+20,205,x+20,216,'t')+`<text x="${x+20}" y="231" text-anchor="middle" style="fill:var(--accent);font-weight:700">${R}</text>`}
    s+=`<path d="M10 172h-5v66h5M88 172h5v66h-5" class="t"/><text x="50" y="256" text-anchor="middle" style="fill:var(--pen);font-weight:700">1 mắt xích</text>`;
    const w=Math.min(1,m/2080000)*318;s+=`<rect x="16" y="284" width="318" height="16" rx="8" style="fill:var(--line)"/><rect x="16" y="284" width="${Math.max(5,w).toFixed(1)}" height="16" rx="8" style="fill:var(--accent)"/>`;
    return{svg:s+lD(328,t,'ink',17)+lD(354,`Khối lượng 1 mắt xích: ${simSo(M,1)}`,'ink',15.5)+lD(380,`Độ polymer hoá n = ${so(n)}`,'ink',15.5)+lD(408,`Phân tử khối = ${simSo(M,1)} · ${so(n)} = ${so(m)}`,'accent',15.5),
      chu:`Bốn mắt xích trong hình chỉ là một đoạn rất ngắn. Mạch thật gồm <b>${so(n)}</b> mắt xích nối tiếp.`}},
  tt:[['Tạo mạch PE có phân tử khối 140 000.',(a,n)=>a===0&&n===5000],['Tạo mạch PVC có phân tử khối 750 000.',(a,n)=>a===2&&n===12000],['Tạo mạch PS có phân tử khối 312 000.',(a,n)=>a===3&&n===3000]]});}
