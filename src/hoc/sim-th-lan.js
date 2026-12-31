/* Chu vi hình tròn là quãng đường lăn được một vòng */
moPhong({a:4,x:0,dap:[[4,100],[2,100],[8,50]],oa:v=>v+' cm',ox:v=>v+'%',
  ve(d,p){const u=11.6,x0=24+0*d,r=d/2*u,C=3.14*d,s0=C*p/100,y=250,X=v=>x0+28+v*u*1,cx=X(s0*Math.min(1,25/25.12)),g=p*3.6*Math.PI/180,mx=cx-r*Math.sin(g),my=y-r+r*Math.cos(g);let s=tL(X(0)-10,y,346,y,'t');
    for(let i=0;i<=25;i++)s+=tL(X(i),y,X(i),y+(i%5?6:11),'t')+(i%5?'':tT(X(i),y+27,i,''));
    s+=`<circle class="c" cx="${cx.toFixed(1)}" cy="${(y-r).toFixed(1)}" r="${r.toFixed(1)}" style="fill:var(--accent);fill-opacity:.15"/>`+tL(cx,y-r,mx,my,'t')+tC(mx,my,6,'pen',1)+(p?tL(X(0),y,cx,y,'p','style="stroke-width:5"'):'')+tT(175,320,p===100?'Lăn đúng một vòng':'Chấm đỏ chạm thước lần nữa là hết một vòng','');
    return{svg:s,chu:`Đường kính ${d} cm. Đã lăn được ${tN(s0,2)} cm.<br>${p===100?`Chu vi: 3,14 × ${d} = <b>${tN(C,2)} cm</b>, dài hơn 3 lần đường kính một chút.`:'Lăn tiếp cho hết một vòng để biết chu vi.'}`}},
  tt:[['Lăn hết một vòng hình tròn có đường kính 4 cm.',(d,p)=>d===4&&p===100],['Hình tròn có bán kính 1 cm lăn một vòng được bao nhiêu xăng-ti-mét?',(d,p)=>d===2&&p===100],['Hình tròn đường kính 8 cm lăn nửa vòng được bao nhiêu?',(d,p)=>d===8&&p===50]]});
