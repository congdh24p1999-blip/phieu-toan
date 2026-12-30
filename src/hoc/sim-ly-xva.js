/* Ba đồ thị x, v, a với ω = π rad/s */
moPhong({a:3,x:.2,dap:[[3,1.5],[3,1],[3,2]],oa:v=>v+' cm',ox:v=>simSo(v)+' s',
  ve(A,t){const w=Math.PI,X=44,k=70,B=40,x=A*Math.cos(w*t),v=-A*w*Math.sin(w*t),a=-A*w*w*Math.cos(w*t),
      M=[['x',x,5,z=>A*Math.cos(w*z),'accent','c','x (cm)'],['v',v,5*w,z=>-A*w*Math.sin(w*z),'ok','d','v (cm/s)'],['a',a,5*w*w,z=>-A*w*w*Math.cos(w*z),'pen','p','a (cm/s²)']];
    let s='';M.forEach(([n,g,m,f,mau,l,ten],i)=>{const Y=62+i*104;for(let j=1;j<=4;j++)s+=lT(X+j*k,Y-B,X+j*k,Y+B);s+=lT(X,Y,X+4*k+14,Y,'t')+lT(X,Y+B+4,X,Y-B-6,'t')+`<text x="${X+6}" y="${Y-B-2}" style="fill:var(--${mau});font-weight:700">${ten}</text>`+lDt(f,0,4,z=>X+z*k,z=>Y-z*B/m,l)+`<circle cx="${X+t*k}" cy="${(Y-g*B/m).toFixed(1)}" r="6" fill="var(--${mau})"/>`});
    const T=v=>simSo(v,1),S=Math.sign(Math.round(v*100)),D=Math.sign(Math.round(a*100));
    return{svg:lT(X+t*k,16,X+t*k,314,'t',lK)+s+[1,2,3,4].map(j=>`<text x="${X+j*k}" y="334" text-anchor="middle">${j}</text>`).join('')+`<text x="14" y="334">t (s)</text>`
        +lD(360,`x ${xx(x)} ${T(x)} cm`,'accent')+lD(384,`v ${xx(v)} ${T(v)} cm/s`,'ok')+lD(408,`a = −ω²x = −9,87 · x ≈ ${T(a)} cm/s²`,'pen'),
      chu:!S?'Ở biên: vận tốc bằng 0, gia tốc có độ lớn <b>lớn nhất</b>.':!D?'Qua vị trí cân bằng: tốc độ <b>lớn nhất</b>, gia tốc bằng 0.':S===D?'v và a cùng dấu: vật đang <b>nhanh dần</b>, về phía vị trí cân bằng.':'v và a trái dấu: vật đang <b>chậm dần</b>, đi ra biên.'}},
  tt:[['Tìm lúc vận tốc dương và lớn nhất.',(A,t)=>gan(t%2,1.5)],['Tìm lúc gia tốc dương và lớn nhất.',(A,t)=>gan(t%2,1)],['Tìm lúc vật trở lại biên dương lần đầu.',(A,t)=>gan(t,2)]]});
