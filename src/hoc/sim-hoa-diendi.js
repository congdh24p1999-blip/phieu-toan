/* điện tích trung bình tính từ pKa: Gly 2,34; 9,60. Lys 2,18; 8,95; 10,53. Glu 2,19; 4,25; 9,67 */
{const C=[['Glycine','Gly',[2.34],[9.6]],['Lysine','Lys',[2.18],[8.95,10.53]],['Glutamic acid','Glu',[2.19,4.25],[9.67]]],
  dt=(i,p)=>C[i][3].reduce((s,k)=>s+1/(1+10**(p-k)),0)-C[i][2].reduce((s,k)=>s+1/(1+10**(k-p)),0),yen=q=>Math.abs(q)<.15,
  sq=q=>yen(q)?'≈ 0':(q>0?'+':'−')+simSo(Math.abs(q),1);
moPhong({a:0,x:1,dap:[[2,3],[1,9.5],[0,6]],oa:v=>C[v][0],ox:v=>simSo(v,1),
  ve(a,p){let s=`<rect x="30" y="52" width="290" height="190" rx="6" style="fill:var(--accent-soft)"/><rect x="14" y="44" width="16" height="206" rx="3" style="fill:var(--accent)"/><rect x="320" y="44" width="16" height="206" rx="3" style="fill:var(--pen)"/>`+lC(24,34,'cực âm (−)','accent','start')+lC(330,34,'cực dương (+)','pen','end')+lT(175,52,175,242,'l',lK);
    C.forEach(([,k],i)=>{const q=dt(i,p),x=175-q*62,y=86+i*62,m=yen(q)?'ok':q>0?'accent':'pen';
      if(Math.abs(x-175)>32)s+=lM(175,y,Math.abs(x-175)-20,x<175?180:0,m);
      s+=`<circle cx="${x.toFixed(1)}" cy="${y}" r="18" style="fill:var(--surface);stroke:var(--${i===a?'ink':m});stroke-width:${i===a?4:2}"/><text x="${x.toFixed(1)}" y="${y+5}" text-anchor="middle" style="font-weight:700;font-size:14px;fill:var(--${m})">${k}</text>`});
    s+=`<text x="175" y="266" text-anchor="middle">vạch xuất phát</text>`;
    const q=dt(a,p),v=yen(q);
    return{svg:s+lD(306,`pH = ${simSo(p,1)}`,'ink',19)+lD(336,`${C[a][0]}: điện tích trung bình ${sq(q)}`,'ink',15.5)+lD(366,v?'Hầu như không di chuyển':q>0?'Dạng cation, đi về cực âm':'Dạng anion, đi về cực dương',v?'ok':q>0?'accent':'pen',16)+`<text x="14" y="396">Điểm càng xa vạch thì đi càng nhanh</text>`,
      chu:v?`Ở pH này ${C[a][0]} có điện tích dương và âm <b>cân bằng nhau</b> nên điện trường không kéo đi.`:q>0?'Môi trường nhiều H⁺: nhóm –NH₂ nhận H⁺ thành –NH₃⁺, phân tử mang điện <b>dương</b>.':'Môi trường ít H⁺: nhóm –COOH mất H⁺ thành –COO⁻, phân tử mang điện <b>âm</b>.'}},
  tt:[['Glutamic acid: tìm pH để chất này gần như đứng yên.',(a,p)=>a===2&&yen(dt(2,p))],['Lysine: tìm pH để chất này gần như đứng yên.',(a,p)=>a===1&&yen(dt(1,p))],['Chọn pH tách được ba chất: Lys về cực âm, Glu về cực dương, Gly đứng yên.',(a,p)=>dt(1,p)>.6&&dt(2,p)<-.6&&yen(dt(0,p))]]});}
