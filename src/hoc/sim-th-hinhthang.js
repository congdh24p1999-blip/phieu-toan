/* Diện tích hình thang: ghép hai hình bằng nhau */
moPhong({a:4,x:5,dap:[[2,6],[6,5],[8,4]],oa:v=>v+' cm',ox:v=>v+' cm',
  ve(b,h){const a=8,u=18,x0=26,y0=290,X=v=>x0+v*u,Y=v=>y0-v*u,P=l=>'M'+l.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')+'Z',t=(a-b)/2;
    return{svg:`<path class="c" style="fill:var(--accent);fill-opacity:.35" d="${P([[0,0],[a,0],[a-t,h],[t,h]])}"/><path class="p" stroke-dasharray="6 5" style="stroke-width:2;fill:var(--pen);fill-opacity:.14" d="${P([[a,0],[a+b,0],[2*a-t,h],[a-t,h]])}"/>`+tL(X(t),Y(h),X(t),Y(0),'t','stroke-dasharray="5 4"')
      +tT(X(a/2),y0+22,'8 cm')+tT(X(a+b/2),y0+22,b+' cm')+tT(X(a/2),Y(h)-10,b+' cm')+tT(X(a-t+a/2),Y(h)-10,'8 cm')+tT(X(t)+24,Y(h/2)+5,h+' cm')+tT(175,350,`Hình ghép có đáy 8 + ${b} = ${8+b} (cm), chiều cao ${h} cm`,''),
      chu:`Hai hình thang: (8 + ${b}) × ${h} = ${(8+b)*h} (cm²).<br>Một hình thang: (8 + ${b}) × ${h} : 2 = <b>${tN((8+b)*h/2)} cm²</b>.`}},
  tt:[['Tạo hình thang có đáy bé 2 cm, chiều cao 6 cm.',(b,h)=>b===2&&h===6],['Tạo hình thang có diện tích 35 cm².',(b,h)=>(8+b)*h===70],['Kéo đáy bé bằng đáy lớn. Hình thang trở thành hình gì?',b=>b===8]]});
