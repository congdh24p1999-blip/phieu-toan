/* Diện tích tam giác bằng nửa hình chữ nhật cùng đáy, cùng chiều cao */
moPhong({a:4,x:6,dap:[[0,6],[5,8],[9,8]],oa:v=>'cách B '+v+' cm',ox:v=>v+' cm',
  ve(k,h){const u=28,x0=35,y0=340,X=v=>x0+v*u,Y=v=>y0-v*u;
    return{svg:`<path d="M${X(0)} ${Y(0)}V${Y(h)}H${X(10)}V${Y(0)}Z" class="t" stroke-dasharray="6 5"/><path d="M${X(0)} ${Y(0)}L${X(k)} ${Y(h)}L${X(10)} ${Y(0)}Z" class="c" style="fill:var(--accent);fill-opacity:.3"/>`+tL(X(k),Y(h),X(k),Y(0),'p','style="stroke-width:2" stroke-dasharray="6 5"')
      +tT(X(k),Y(h)-10,'A')+tT(X(0)-12,Y(0)+16,'B')+tT(X(10)+12,Y(0)+16,'C')+tT(X(5),Y(0)+26,'10 cm')+tT(X(k)+(k>8?-22:24),Y(h/2)+5,h+' cm'),
      chu:`Hình chữ nhật: 10 × ${h} = ${10*h} (cm²).<br>Hình tam giác: 10 × ${h} : 2 = <b>${5*h} cm²</b>.${k===0||k===10?`<br>Đây là hình tam giác vuông, chiều cao chính là cạnh A${k?'C':'B'}.`:''}`}},
  tt:[['Kéo A để được hình tam giác vuông tại B.',k=>k===0],['Tạo hình tam giác có diện tích 40 cm².',(k,h)=>h===8],['Giữ chiều cao 8 cm, kéo A tới chỗ cách B 9 cm. Diện tích có đổi không?',(k,h)=>h===8&&k===9]]});
