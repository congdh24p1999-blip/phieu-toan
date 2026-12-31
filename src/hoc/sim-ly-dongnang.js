/* Eđ = 1,5kT; p tỉ lệ với N·T, so với lúc 10 phân tử, 200 K */
moPhong({a:300,x:20,dap:[[400,20],[200,40],[600,20]],oa:v=>v+' K',ox:v=>v,
  ve(T,N){const E=2.07*T/100,p=N/10*T/200,v=6+Math.sqrt(T/200)*9,C=(y,w,m,t)=>`<text x="14" y="${y-7}" style="fill:var(--${m});font-weight:700">${t}</text><rect x="14" y="${y}" width="${w.toFixed(1)}" height="20" style="fill:var(--${m})"/>`;let s='';
    for(let i=0;i<N;i++){const x=Math.round(44+(i*.7549+.1)%1*262),y=Math.round(44+(i*.5698+.3)%1*116);s+=`<circle cx="${x}" cy="${y}" r="4" fill="var(--accent)"/>`+lM(x,y,v*(.7+(i*7%11)/11*.6),i*137%360,'accent').replace(/stroke-width:3/g,'stroke-width:1.8')}
    return{svg:`<rect x="14" y="14" width="322" height="176" rx="6" class="t"/><g>${s}</g>`+C(238,E/16.56*320,'accent',`Động năng trung bình ${xx(E,2)} ${simSo(E,2)} · 10⁻²¹ J`)+C(296,p/16*320,'pen',`Áp suất gấp ${simSo(p,2)} lần lúc 200 K, 10 phân tử`)
        +lD(350,'Mật độ phân tử gấp '+simSo(N/10)+' lần lúc đầu')+lD(376,'Nhiệt độ gấp '+simSo(T/200,2)+' lần lúc đầu'),
      chu:'Thêm phân tử chỉ làm <b>áp suất</b> tăng. Tăng nhiệt độ làm <b>cả động năng và áp suất</b> tăng. Áp suất tỉ lệ với tích của mật độ và nhiệt độ.'}},
  tt:[['Làm động năng trung bình gấp đôi lúc 200 K.',(T,N)=>T===400],['Giữ nhiệt độ 200 K, làm áp suất gấp 4 lần.',(T,N)=>T===200&&N===40],['Làm áp suất gấp 6 lần.',(T,N)=>gan(N*T,12000)]]});
