/* Thước đo góc: góc đỉnh O; cạnh OA, OB */
moPhong({a:50,x:100,dap:[[90,100],[120,100],[60,130]],oa:v=>v+'°',ox:v=>(v/10)+' cm',
  ve(g,r){const O=[175,265],D=(d,k)=>[O[0]+k*Math.cos(d*Math.PI/180),O[1]-k*Math.sin(d*Math.PI/180)],ten=g===0?'hai cạnh trùng nhau':g<90?'góc nhọn':g===90?'góc vuông':g<180?'góc tù':'góc bẹt';
    let s=`<path d="M45 265A130 130 0 0 1 305 265Z" fill="var(--surface)" stroke="var(--muted)" stroke-width="1.4"/>`;
    for(let d=0;d<=180;d+=10)s+=tL(...D(d,130),...D(d,d%30?122:116),'t');
    if(g)s+=`<path d="M175 265L${D(0,34).map(v=>v.toFixed(1)).join(' ')}A34 34 0 0 0 ${D(g,34).map(v=>v.toFixed(1)).join(' ')}Z" fill="var(--pen)" fill-opacity=".35"/>`;
    const A=D(0,r+35),B=D(g,r+35);s+=tL(...O,...A)+tL(...O,...B)+[0,30,60,90,120,150,180].map(d=>tT(D(d,103)[0],D(d,103)[1]+(d%180?5:-5),d,'')).join('')+tC(...O,5,'accent',1)+tT(175,290,'O')+tT(Math.min(330,A[0]+4),290,'A')+tT(B[0]+(g>90?-12:12),B[1]-6,'B');
    return{svg:s+tT(175,350,`${g}°`,'n','style="font-size:26px"'),chu:`Góc đỉnh O; cạnh OA, OB có số đo <b>${g}°</b>: ${ten}.<br>Kéo dài hay thu ngắn hai cạnh thì số đo góc không đổi.`}},
  tt:[['Tạo góc vuông.',g=>g===90],['Tạo góc tù có số đo 120°.',g=>g===120],['Để góc 60° rồi kéo hai cạnh dài nhất. Số đo góc có đổi không?',(g,r)=>g===60&&r===130]]});
