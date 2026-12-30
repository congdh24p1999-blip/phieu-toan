/* Định luật Ohm, đường đặc trưng vôn – ampe */
moPhong({a:10,x:4,dap:[[20,10],[5,10],[40,10]],oa:v=>v+' Ω',ox:v=>v+' V',
  ve(R,U){const I=U/R,X=50,B=322,ku=22,ki=66;let g='';for(let i=2;i<=12;i+=2)g+=lT(X+i*ku,B,X+i*ku,B-160)+`<text x="${X+i*ku}" y="${B+16}" text-anchor="middle">${i}</text>`;for(let i=.5;i<=2;i+=.5)g+=lT(X,B-i*ki,X+12*ku,B-i*ki)+`<text x="${X-6}" y="${B-i*ki+4}" text-anchor="end">${simSo(i)}</text>`;
    const hop=(x,y,w,m,t)=>`<rect x="${x-w/2}" y="${y-13}" width="${w}" height="26" style="fill:var(--surface);stroke:var(--${m});stroke-width:2"/>`+lC(x,y+5,t,m),may=(x,y,t,m)=>`<circle cx="${x}" cy="${y}" r="15" style="fill:var(--surface);stroke:var(--${m});stroke-width:3"/>`+lC(x,y+6,t,m),nut=x=>`<circle cx="${x}" cy="86" r="3.5" fill="var(--ink)"/>`;
    /* ampe kế nối tiếp, vôn kế mắc song song với điện trở */
    return{svg:`<path class="t" d="M30 86V32H320V86H30M108 86V126H242V86"/>`+hop(236,32,70,'muted','nguồn')+hop(175,86,90,'ink',`R = ${R} Ω`)+nut(108)+nut(242)+may(90,32,'A','pen')+lC(110,55,(gan(I,Math.round(I*100)/100)?'':'≈ ')+simSo(I,2)+' A','pen','start')+may(175,126,'V','accent')+lC(252,131,U+' V','accent','start')
        +g+lTr(X,B,12*ku+10,166,'U (V)','I (A)')+lT(X,B,X+12*ku,B-12/20*ki,'t','stroke-dasharray="6 5"')+lT(X,B,X+12*ku,B-12/R*ki,'c')+`<circle cx="${X+U*ku}" cy="${(B-I*ki).toFixed(1)}" r="7" fill="var(--pen)"/>`
        +lD(380,`I = U : R = ${U} : ${R} ${xx(I,3)} ${simSo(I,3)} A`,'pen',16),
      chu:R===20?'Trùng với đường so sánh 20 Ω.':R<20?'Điện trở nhỏ hơn 20 Ω: đường đặc trưng <b>dốc hơn</b>, cùng U thì dòng điện lớn hơn.':'Điện trở lớn hơn 20 Ω: đường đặc trưng <b>thoải hơn</b>, cùng U thì dòng điện nhỏ hơn.'}},
  tt:[['Đặt 10 V, chọn R để dòng điện đúng 0,5 A.',(R,U)=>U===10&&R===20],['Làm cho đường đặc trưng dốc nhất.',R=>R===5],['Với R = 40 Ω, tìm U để dòng điện đúng 0,25 A.',(R,U)=>R===40&&U===10]]});
