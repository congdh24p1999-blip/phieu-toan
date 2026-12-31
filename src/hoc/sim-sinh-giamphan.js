{const K=['Kì đầu I','Kì giữa I','Kì sau I','Kì giữa II','Kì sau II','4 giao tử'],
nst=(x,y,h,m,kep,g,t)=>`<g transform="translate(${x} ${y})"><g transform="rotate(${g})" style="stroke:var(--${m});stroke-width:6;stroke-linecap:round;fill:none">${kep?`<path d="M-5 ${-h/2}Q0 0 -5 ${h/2}M5 ${-h/2}Q0 0 5 ${h/2}"/>`:`<path d="M0 ${-h/2}V${h/2}"/>`}<circle r="3.5" style="fill:var(--surface);stroke:var(--ink);stroke-width:1.5"/></g></g>`+(t?lC(x+(kep?17:13),y-h/2+4,t,m):'');
moPhong({a:1,x:0,dap:[[1,1],[2,1],[2,5],[1,3]],oa:v=>'kiểu '+v,ox:v=>K[v],
  ve(a,k){/* cặp dài A (xanh) a (đỏ); cặp ngắn B, b. Kiểu 1: A cùng phía B */
    const T=[['A','accent',46],[a===1?'B':'b',a===1?'accent':'pen',28]],D=[['a','pen',46],[a===1?'b':'B',a===1?'pen':'accent',28]];let s='';
    const E=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:var(--accent-soft);stroke:var(--muted);stroke-width:2"/>`,Y=[95,178];
    if(k<3){s+=E(175,136,k===2?155:120,108);
      if(k===1)s+=lT(175,34,175,240,'l',lK);
      [0,1].forEach(i=>{const d=k===0?11:k===1?17:98,y=k===0?[100,170][i]:Y[i];s+=nst(175-d,y,T[i][2],T[i][1],1,0,k?'':'' )+nst(175+d,y,D[i][2],D[i][1],1,0,'')+(k?lC(175-d-22,y+5,T[i][0],T[i][1])+lC(175+d+22,y+5,D[i][0],D[i][1]):'')});
      if(k===0)s+=lC(120,105,'A a','ink')+lC(120,175,'B b','ink')}
    else if(k<5){[[92,T],[258,D]].forEach(([x,L])=>{s+=E(x,136,76,108);if(k===3)s+=lT(x,40,x,232,'l',lK);[0,1].forEach(i=>{s+=k===3?nst(x,Y[i],L[i][2],L[i][1],1,0,L[i][0]):nst(x-34,Y[i],L[i][2]*.8,L[i][1],0,0,L[i][0])+nst(x+28,Y[i],L[i][2]*.8,L[i][1],0,0,L[i][0])})})}
    else{[T,T,D,D].forEach((L,j)=>{const x=48+j*85;s+=E(x,136,37,86);[0,1].forEach(i=>{s+=nst(x-8,Y[i],L[i][2]*.8,L[i][1],0,0,L[i][0])});s+=lC(x,246,L[0][0]+L[1][0],'ink')})}
    const N=['4 NST kép, từng cặp tiếp hợp','4 NST kép, xếp 2 hàng','4 NST kép, mỗi cực 2 NST kép','Mỗi tế bào: 2 NST kép, xếp 1 hàng','Mỗi tế bào: 4 NST đơn, mỗi cực 2','Mỗi giao tử: n = 2 NST đơn'][k],g=a===1?'AB và ab':'Ab và aB';
    return{svg:s+lD(288,K[k]+(k<3||k>4?' (2n = 4)':' (hai tế bào)'),'ink',18)+lD(316,N,'accent',15)+lD(344,k===5?'Giao tử: '+g:`Kiểu xếp ${a} sẽ cho giao tử ${g}`,'ok',16),
      chu:k===0?'NST tương đồng tiếp hợp; ở kì này có thể xảy ra trao đổi chéo giữa các chromatid không chị em (hình không vẽ).':k===1?'Hai cặp NST có <b>hai cách xếp</b> ngang nhau ở kì giữa I. Kéo thanh “Cách xếp” để đổi.':k===2?'Mỗi NST kép của cặp tương đồng đi về một cực: số NST <b>giảm một nửa</b>.':k<5?'Giảm phân II giống nguyên phân: NST kép xếp một hàng rồi tách chromatid.':`Một tế bào không trao đổi chéo chỉ cho <b>2 loại</b> giao tử ${g}. Xét nhiều tế bào thì có đủ 4 loại.`}},
  tt:[['Đưa về kì giữa I với A và B cùng phía.',(a,k)=>a===1&&k===1],['Đổi cách xếp để A cùng phía với b.',(a,k)=>a===2&&k===1],['Tạo các giao tử Ab và aB.',(a,k)=>a===2&&k===5],['Tìm kì NST kép xếp một hàng.',(a,k)=>k===3]]});}
