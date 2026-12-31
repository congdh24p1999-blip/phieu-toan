/* Sóng ngang truyền từ O, v = 20 cm/s */
moPhong({a:1.5,x:1,dap:[[2,.5],[2,1],[1,1]],oa:v=>simSo(v)+' Hz',ox:v=>simSo(v,2)+' s',
  ve(f,t){const X=30,k=7.5,Y=110,B=52,v=20,L=v/f,u=x=>x<=v*t+1e-9?Math.sin(2*Math.PI*f*(t-x/v)):0,Q=276,kt=145,uM=u(10),fr=Math.min(40,v*t);let g='';for(let i=0;i<=40;i+=10)g+=lT(X+i*k,Y+B+8,X+i*k,Y+B+14,'t')+`<text x="${X+i*k}" y="${Y+B+28}" text-anchor="middle">${i}</text>`;
    /* đỉnh sóng đầu và đỉnh kế để đo bước sóng: x = v(t − (n+1/4)/f) */let d=[];for(let n=0;n<12;n++){const x=v*(t-(n+.25)/f);if(x>=0&&x<=40)d.push(x)}
    const o=Math.sin(2*Math.PI*f*t);
    return{svg:lT(X,Y,X+40*k,Y,'l',lK)+lDt(u,0,40,x=>X+x*k,y=>Y-y*B,'c','',240)+g+`<text x="346" y="${Y+B+46}" text-anchor="end">khoảng cách tới O (cm)</text>`+(fr<40?lT(X+fr*k,Y-B,X+fr*k,Y+B,'l',lK):'')
        +(d.length>1?lT(X+d[1]*k,Y-B-14,X+d[0]*k,Y-B-14,'d')+lT(X+d[1]*k,Y-B-20,X+d[1]*k,Y-B,'l')+lT(X+d[0]*k,Y-B-20,X+d[0]*k,Y-B,'l')+lC(X+(d[0]+d[1])/2*k,Y-B-22,'λ','ok'):'')
        +`<circle cx="${X}" cy="${(Y-o*B).toFixed(1)}" r="7" fill="var(--ink)"/>`+lC(X-16,Y+5,'O','ink')+lT(X+75,Y-B-4,X+75,Y+B+4,'l','stroke-dasharray="2 4"')+`<circle cx="${X+75}" cy="${(Y-uM*B).toFixed(1)}" r="7" fill="var(--pen)"/>`+lC(X+89,Y+B+4,'M','pen')
        +lT(X,Q,X+2*kt+14,Q,'t')+lT(X,Q+38,X,Q-44,'t')+`<text x="${X+6}" y="${Q-40}">li độ của M theo thời gian</text><text x="${X+kt}" y="${Q+44}" text-anchor="middle">1 s</text><text x="${X+2*kt}" y="${Q+44}" text-anchor="middle">2 s</text>`+lT(X+kt,Q-28,X+kt,Q+28)+lT(X+2*kt,Q-28,X+2*kt,Q+28)+(t?lDt(z=>z<.5?0:Math.sin(2*Math.PI*f*(z-.5)),0,t,z=>X+z*kt,y=>Q-y*28,'p'):'')
        +lD(352,`Bước sóng: λ = 20 : ${simSo(f)} ${xx(L)} ${simSo(L)} cm`,'ok',16)+lD(378,`Sóng đã đi: 20 · ${simSo(t,2)} = ${simSo(v*t)} cm`)+lD(402,`Chu kì: T = 1 : ${simSo(f)} ${xx(1/f,2)} ${simSo(1/f,2)} s`),
      chu:t<.5?'Sóng <b>chưa tới M</b> nên M còn đứng yên.':gan(t,.5)?'Sóng vừa tới M: M bắt đầu dao động, trễ hơn O 0,5 s.':f===1||f===3?'M cách O một số lẻ lần nửa bước sóng: M và O <b>ngược pha</b>.':f===2||f===4?'M cách O một số nguyên lần bước sóng: M và O <b>cùng pha</b>.':'M chỉ dao động lên xuống tại chỗ, không chạy theo sóng.'}},
  tt:[['Tìm lúc sóng vừa truyền tới M.',(f,t)=>gan(t,.5)],['Chọn tần số để bước sóng đúng 10 cm.',f=>f===2],['Chọn tần số để M dao động ngược pha với O, rồi xem hai chấm.',(f,t)=>(f===1||f===3)&&t>.5]]});
