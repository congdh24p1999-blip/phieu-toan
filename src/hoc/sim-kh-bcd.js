/* Bình chia độ: thả các viên bi giống nhau vào 40 mL nước */
moPhong({a:3,x:4,dap:[[5,4],[5,6],[10,6]],oa:v=>v+' viên',ox:v=>v+' cm³',
  ve(n,v){const V=40+n*v,Y0=300,s=2.5,y=Y0-V*s,X=100,W=90,r=3.6*Math.cbrt(v)*1.45;let g='',b='';
    for(let i=0;i<=50;i++){const q=Y0-i*2*s,d=i%5===0;g+=lT(X,q,X+(d?22:12),q,d?'t':'l')+(d&&i?`<text x="${X-8}" y="${q+4}" text-anchor="end">${i*2}</text>`:'')}
    for(let i=0;i<n;i++){const c=4,k=i%c,m=(i/c)|0;b+=`<circle cx="${(X+W/2+(k-1.5)*r*2.05+(m%2?r*.5:-r*.5)).toFixed(1)}" cy="${(Y0-r-m*r*1.8).toFixed(1)}" r="${r.toFixed(1)}" style="fill:var(--accent);stroke:var(--ink);stroke-width:1"/>`}
    return{svg:`<rect x="${X}" y="${y.toFixed(1)}" width="${W}" height="${(Y0-y).toFixed(1)}" fill="#a9cbe8" opacity=".7"/>`+g+b+`<path d="M${X} 34V${Y0}H${X+W}V34" style="stroke:var(--ink);stroke-width:3;fill:none"/><path d="M${X-18} ${Y0+3}H${X+W+18}" style="stroke:var(--ink);stroke-width:5"/><text x="${X-8}" y="36" text-anchor="end">mL</text>`+lT(X+W,Y0-100,X+W+16,Y0-100,'l',lK)+lC(X+W+20,Y0-96,'lúc đầu 40 mL','muted','start')+(n?lT(X+W,y,X+W+16,y,'t')+lC(X+W+20,Math.min(y+5,Y0-114),`${V} mL`,'pen','start'):'')
      +lD(338,`Mực nước: 40 → ${V} mL`,'ink',15)+lD(364,`${n} viên bi: ${V} − 40 = ${V-40} cm³`,'accent',16)+(n?lD(390,`Mỗi viên: ${V-40} : ${n} = ${v} cm³`,'pen',15):''),
      chu:n?'Nước dâng lên đúng bằng <b>thể tích các viên bi chìm</b>. Thả nhiều viên rồi chia ra thì sai số nhỏ hơn.':'Chưa thả bi: ghi lại mực nước ban đầu, <b>40 mL</b>.'}},
  tt:[['Làm mực nước dâng tới vạch 60 mL.',(n,v)=>n*v===20],['Dùng bi 6 cm³, dâng nước thêm 30 cm³.',(n,v)=>v===6&&n===5],['Làm mực nước tới đúng vạch 100 mL.',(n,v)=>n*v===60]]});
