/* Kiểm tra góc vuông bằng ê ke (lớp 3 chưa dùng độ) */
moPhong({a:60,x:0,dap:[[90,0],[90,30],[120,0]],oa:v=>v<90?'hẹp hơn góc của ê ke':v===90?'vừa khít góc của ê ke':'rộng hơn góc của ê ke',ox:v=>v?'đã xoay':'chưa xoay',
  ve(g,r){const O=[165,235],D=(d,k)=>[O[0]+k*Math.cos((d+r)*Math.PI/180),O[1]-k*Math.sin((d+r)*Math.PI/180)],P=v=>v.map(t=>t.toFixed(1)).join(' '),v=g===90;
    const e=`<path d="M${P(O)}L${P(D(0,130))}L${P(D(90,130))}Z" fill="var(--ok)" fill-opacity=".22" stroke="var(--ok)" stroke-width="1.6"/><path d="M${P(D(0,16))}L${P(D(45,22.6))}L${P(D(90,16))}" fill="none" stroke="var(--ok)" stroke-width="2"/>`,A=D(0,160),B=D(g,160);
    return{svg:e+tL(...O,...A,'c','style="stroke-width:4"')+tL(...O,...B,'c','style="stroke-width:4"')+tC(...O,5,'ink',1)+tT(O[0]-4,O[1]+24,'O')+tT(Math.min(335,A[0]+6),A[1]+(r?-10:22),'A')+tT(B[0]+(g+r>90?-12:12),B[1]-4,'B')+tT(175,335,v?'Góc vuông':'Góc không vuông','n','style="font-size:22px"'),
      chu:`Góc đỉnh O; cạnh OA, OB. Tam giác xanh là ê ke, góc vuông của ê ke đặt vào đỉnh O.<br>${v?'Cả hai cạnh của góc trùng với hai cạnh của ê ke: <b>góc vuông</b>.':'Cạnh OB không trùng với cạnh ê ke: <b>góc không vuông</b>.'}`}},
  tt:[['Tạo góc vuông.',g=>g===90],['Xoay hình mà góc vẫn vuông.',(g,r)=>g===90&&r>0],['Tạo góc không vuông, rộng hơn góc của ê ke.',g=>g>90]]});
