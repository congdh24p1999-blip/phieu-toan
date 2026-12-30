/* Chuyển động tròn đều, T = 4 s, ngược chiều kim đồng hồ, bắt đầu từ bên phải */
moPhong({a:2,x:.5,dap:[[2,1],[2,2],[4,3]],oa:v=>simSo(v)+' m',ox:v=>simSo(v)+' s',
  ve(r,t){const w=Math.PI/2,v=w*r,g=90*t,k=32,X=175,Y=165,[c,s]=simD(g),px=X+r*k*c,py=Y+r*k*s,sd=w*t*r;
    return{svg:lT(X-150,Y,X+150,Y)+lT(X,Y-150,X,Y+150)+`<circle class="l" style="stroke:var(--muted)" cx="${X}" cy="${Y}" r="${r*k}"/>`+(t>0?(t>=4?`<circle class="c" cx="${X}" cy="${Y}" r="${r*k}"/>`:`<path class="c" d="${simCung(X,Y,r*k,0,g)}"/>`):'')+lT(X,Y,X+r*k,Y,'l')+lT(X,Y,px,py,'t')+lM(px,py,v*10,g+90,'ok','v',12)+lM(px,py,Math.min(r*k-6,w*w*r*8),g+180,'pen')+`<circle cx="${X}" cy="${Y}" r="3.5" fill="var(--ink)"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="var(--accent)"/>`
        +lD(346,`Góc quét: ${simSo(g,0)}°, tốc độ góc: 2π : 4 ≈ 1,57 rad/s`,'ink',14)+lD(372,`Tốc độ: v = 1,57 · ${simSo(r)} ≈ ${simSo(v,2)} m/s`,'ok',16)+lD(398,`Quãng đường: ≈ ${simSo(sd,2)} m`),
      chu:'Tốc độ không đổi nhưng <b>hướng vận tốc đổi liên tục</b>, luôn vuông góc với bán kính. Gia tốc luôn chỉ vào tâm.'}},
  tt:[['Cho vật quay đúng một phần tư vòng.',(r,t)=>gan(t,1)],['Kéo tới lúc vận tốc hướng thẳng xuống dưới.',(r,t)=>gan(t,2)],['Chọn bán kính để tốc độ gấp đôi khi r = 2 m.',r=>r===4]]});
