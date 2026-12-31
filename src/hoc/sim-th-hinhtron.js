/* Hình tròn tâm O: bán kính OM ở mọi vị trí đều bằng nhau, đường kính MN gấp đôi bán kính */
moPhong({a:3,x:60,dap:[[4,60],[5,60],[2,0]],oa:v=>v+' cm',ox:v=>v===0?'nằm ngang':v===90?'thẳng đứng':'nghiêng',
  ve(r,g){const u=26,O=[175,165],D=k=>[O[0]+k*Math.cos(g*Math.PI/180),O[1]-k*Math.sin(g*Math.PI/180)],M=D(r*u),N=D(-r*u),P=D(r*u+15),Q=D(-r*u-15);
    return{svg:`<circle cx="175" cy="165" r="${r*u}" fill="var(--accent)" fill-opacity=".12" stroke="var(--ink)" stroke-width="2"/>`+tL(...O,...M,'c','style="stroke-width:4"')+tL(...O,...N,'p','style="stroke-width:3"')+tC(...O,5,'ink',1)+tC(...M,4,'ink',1)+tC(...N,4,'ink',1)+tT(P[0],P[1]+5,'M')+tT(Q[0],Q[1]+5,'N')+tT(O[0]+(g>45&&g<135?14:0),O[1]+(g>45&&g<135?5:22),'O')+tT(175,345,`OM = ${r} cm, MN = ${2*r} cm`),
      chu:`Tâm O, bán kính OM = ON = ${r} cm.<br>Đường kính MN = ${r} × 2 = <b>${2*r} cm</b>.<br>Quay đến đâu bán kính cũng dài như nhau; O là trung điểm của MN.`}},
  tt:[['Vẽ hình tròn có bán kính 4 cm.',r=>r===4],['Vẽ hình tròn có đường kính 10 cm.',r=>r===5],['Vẽ hình tròn có đường kính 4 cm, đường kính nằm ngang.',(r,g)=>r===2&&(g===0||g===180)]]});
