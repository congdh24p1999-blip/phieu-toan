/* Tìm hai số khi biết tổng và hiệu: hai đoạn thẳng */
moPhong({a:40,x:8,dap:[[40,10],[50,14],[30,0]],
  ve(t,h){const b=(t-h)/2,l=b+h,u=250/38,x0=55,D=(y,k,m,v)=>tL(x0,y,x0+k*u,y,m)+tL(x0,y-9,x0,y+9,m)+tL(x0+k*u,y-9,x0+k*u,y+9,m)+tT(x0+k*u/2,y-16,v);
    let s=tT(26,95,'Lớn','')+tT(26,185,'Bé','')+D(90,b,'c',b)+D(180,b,'c',b)+tL(x0+b*u,60,x0+b*u,195,'t','stroke-dasharray="5 4"');
    if(h)s+=tL(x0+b*u,90,x0+l*u,90,'p')+tL(x0+l*u,81,x0+l*u,99,'p')+tT(x0+(b+l)/2*u,122,h,'n','style="fill:var(--pen)"');
    return{svg:s+tT(175,260,`Tổng ${t}, hiệu ${h}`)+tT(175,300,`Bớt phần đỏ thì còn hai đoạn bằng nhau: ${t} − ${h} = ${t-h}`,''),
      chu:`Số bé: (${t} − ${h}) : 2 = <b>${b}</b>.<br>Số lớn: (${t} + ${h}) : 2 = <b>${l}</b>.<br>Thử lại: ${l} + ${b} = ${t}; ${l} − ${b} = ${h}.`}},
  tt:[['Tổng 40, hiệu 10. Tìm hai số.',(t,h)=>t===40&&h===10],['Tổng 50, hiệu 14. Số lớn là số nào?',(t,h)=>t===50&&h===14],['Tổng 30, hai số bằng nhau. Hiệu là bao nhiêu?',(t,h)=>t===30&&h===0]]});
