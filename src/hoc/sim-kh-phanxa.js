/* Phản xạ trên gương phẳng: tia tới cố định, có thể quay gương */
moPhong({a:40,x:0,dap:[[0,0],[45,0],[40,10]],oa:v=>v+'°',ox:v=>v+'°',
  ve(a,q){const i=a+q,X=175,Y=235,R=150,n=90-q,s1=simD(90+a),r=n-i,s2=simD(r),g=simD(-q),N=simD(n);let s='';
    const A=[X-150*g[0],Y-150*g[1]],B=[X+150*g[0],Y+150*g[1]];s+=lT(...A,...B,'c');for(let k=-140;k<=145;k+=15){const x=X+k*g[0],y=Y+k*g[1];s+=lT(x,y,x-6-3*g[1],y+9,'l')}
    s+=lT(X,Y,X+185*N[0],Y+185*N[1],'t',lK)+lC(X+200*N[0],Y+200*N[1]+4,'N','muted');
    const S=[X+R*s1[0],Y+R*s1[1]];s+=`<path class="p" d="M${S[0].toFixed(1)} ${S[1].toFixed(1)}L${X} ${Y}"/>`+lM(S[0],S[1],R*.55,a-90,'pen')+(i?lM(X,Y,R,r,'ok'):lM(X,Y,R*.45,r,'ok'));
    s+=lC(S[0]-10,S[1]-6,'S','pen','end')+(i?lC(X+(R+14)*s2[0],Y+(R+14)*s2[1]+5,'R','ok'):'')+lC(X-4,Y+28,'I','ink');
    if(i>5){s+=`<path class="t" d="${simCung(X,Y,50,n,n+i)}"/><path class="t" d="${simCung(X,Y,58,n-i,n)}"/>`;const m1=simD(n+i/2),m2=simD(n-i/2);s+=lC(X+70*m1[0],Y+70*m1[1]+5,'i','pen')+lC(X+78*m2[0],Y+78*m2[1]+5,'i′','ok')}
    s+=lD(324,`Góc tới i = ${i}°, góc phản xạ i′ = ${i}°`,'ink',17)+lD(350,`Góc giữa hai tia: ${2*i}°`,'accent',16)+lD(376,`Tia tới hợp với gương góc ${90-i}°`,'pen',15);
    return{svg:s,chu:!i?'Chiếu vuông góc với gương: tia phản xạ <b>quay lại đường cũ</b>.':q?`Quay gương ${q}° thì góc tới tăng ${q}°, còn tia phản xạ quay đi <b>${2*q}°</b>.`:'Dù đổi góc nào, góc phản xạ luôn <b>bằng</b> góc tới.'}},
  tt:[['Làm cho tia phản xạ quay lại đúng đường cũ.',(a,q)=>a+q===0],['Làm cho hai tia vuông góc với nhau.',(a,q)=>a+q===45],['Tia tới ban đầu 40°, quay gương 10° và xem tia phản xạ lệch đi bao nhiêu.',(a,q)=>a===40&&q===10]]});
