/* Φ = 0,1cosωt (Wb), e = 0,1ω·sinωt (V) */
moPhong({a:1,x:.1,dap:[[1,.25],[2,.125],[1,.5]],oa:v=>simSo(v)+' vòng/s',ox:v=>simSo(v,3)+' s',
  ve(n,t){const w=2*Math.PI*n,al=w*t,F=.1*Math.cos(al),e=.1*w*Math.sin(al),E=.1*w,X=44,k=140,d=((n*t*360)%360+360)%360,[c,s]=simD(d),cx=100,cy=72,M=[['Φ (Wb)',z=>.1*Math.cos(w*z),.1,198,'accent','c',F],['e (V)',z=>.1*w*Math.sin(w*z),1.2566,298,'pen','p',e]];let g='';
    for(const y of [22,47,72,97,122])g+=lT(14,y,186,y,'l')+lM(172,y,14,0,'muted');
    M.forEach(([T,f,m,Y,mau,l,v])=>{for(let j=1;j<=4;j++)g+=lT(X+j*k/2,Y-36,X+j*k/2,Y+36);g+=lT(X,Y,X+2*k+12,Y,'t')+lT(X,Y+40,X,Y-42,'t')+`<text x="${X+6}" y="${Y-40}" style="fill:var(--${mau});font-weight:700">${T}</text>`+lDt(f,0,2,z=>X+z*k,z=>Y-z*34/m,l,'',240)+`<circle cx="${(X+t*k).toFixed(1)}" cy="${(Y-v*34/m).toFixed(1)}" r="6" fill="var(--${mau})"/>`});
    const cu=gan(Math.abs(Math.sin(al)),1),kh=gan(Math.abs(Math.cos(al)),1);
    return{svg:g+lT(X+t*k,154,X+t*k,338,'t',lK)+lT(cx-48*s,cy+48*c,cx+48*s,cy-48*c,'c','style="stroke-width:6"')+lM(cx,cy,46,d,'ok','n')+`<circle cx="${cx}" cy="${cy}" r="5" fill="var(--ink)"/>`+lC(196,28,'B','muted','start')+`<text x="204" y="66">góc giữa n và B:</text><text class="n" x="204" y="90">${simSo(d,1)}°</text>`
        +[.5,1,1.5,2].map(j=>`<text x="${X+j*k}" y="352" text-anchor="middle">${simSo(j)}</text>`).join('')+`<text x="14" y="352">t (s)</text>`
        +lD(382,`Φ ${xx(F,3)} ${simSo(F,3)} Wb`,'accent',16)+lD(407,`e ${xx(e,2)} ${simSo(e,2)} V, cực đại ≈ ${simSo(E,2)} V`,'pen',16),
      chu:cu?'Mặt khung <b>song song</b> đường sức: từ thông bằng 0, suất điện động có độ lớn <b>cực đại</b>.':kh?'Mặt khung <b>vuông góc</b> đường sức: từ thông có độ lớn cực đại, suất điện động <b>bằng 0</b>.':'Quay nhanh hơn thì đồ thị e vừa dày hơn vừa <b>cao hơn</b>, còn từ thông cực đại không đổi.'}},
  tt:[['Tìm lúc từ thông bằng 0 và đọc độ lớn của suất điện động.',(n,t)=>gan(Math.cos(2*Math.PI*n*t),0)],['Làm suất điện động đạt giá trị lớn nhất có thể.',(n,t)=>n===2&&gan(Math.abs(Math.sin(4*Math.PI*t)),1)],['Sau khi khung đã quay, tìm lúc suất điện động bằng 0.',(n,t)=>t>0&&gan(Math.sin(2*Math.PI*n*t),0)]]});
