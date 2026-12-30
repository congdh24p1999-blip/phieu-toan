/* Thuyền sang sông rộng 60 m, mũi vuông góc với bờ */
moPhong({a:4,x:2,dap:[[4,3],[3,3],[6,2]],oa:v=>v+' m/s',ox:v=>v+' m/s',
  ve(a,u){const k=2.2,X=40,Y=250,t=60/a,s=u*t,v=Math.hypot(a,u),q=11,px=X+s*k/2,py=Y-30*k;let g='';for(let i=0;i<4;i++)for(let j=0;j<6;j++)g+=lT(24+j*54+(i%2)*20,Y-18-i*32,46+j*54+(i%2)*20,Y-18-i*32,'l');
    return{svg:`<rect x="10" y="${Y-60*k}" width="330" height="${60*k}" style="fill:var(--accent-soft)"/>`+g+lNen(10,340,Y)+lT(10,Y-60*k,340,Y-60*k,'t')+lT(X,Y,X,Y-60*k,'l','stroke-dasharray="5 5"')+lT(X,Y,X+s*k,Y-60*k,'t','stroke-dasharray="7 5"')+(s?lM(X,Y-60*k-14,s*k,0,'muted')+lC(X+s*k/2,Y-60*k-22,`trôi ${simSo(s)} m`):'')
        +lM(px,py,a*q,90,'ok','',14)+lM(px,py,u*q,0,'muted')+lM(px,py,v*q,Math.atan2(a,u)*180/Math.PI,'pen')+`<circle cx="${px}" cy="${py}" r="6" fill="var(--ink)"/>`
        +lD(300,`Mũi thuyền: ${a} m/s (xanh), nước: ${u} m/s (xám)`)+lD(326,`So với bờ (đỏ): v = √(${a}² + ${u}²) ${xx(v)} ${simSo(v)} m/s`,'pen',15)+lD(356,`Thời gian sang sông: 60 : ${a} = ${simSo(t)} s`)+lD(382,`Đoạn bị trôi: ${u} · ${simSo(t)} = ${simSo(s)} m`),
      chu:u?`Nước chảy nhanh hay chậm thì thời gian sang sông vẫn là <b>${simSo(t)} s</b>, chỉ đoạn bị trôi thay đổi.`:'Nước đứng yên: thuyền sang đúng điểm đối diện.'}},
  tt:[['Làm cho tốc độ so với bờ đúng 5 m/s.',(a,u)=>gan(Math.hypot(a,u),5)&&u>0],['Làm cho đoạn bị trôi đúng bằng bề rộng sông.',(a,u)=>a===u],['Nước đang chảy 2 m/s, sang sông nhanh nhất có thể.',(a,u)=>a===6&&u===2]]});
