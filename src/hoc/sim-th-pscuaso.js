/* Tìm phân số của 24 quả cam */
{const M=[2,3,4,6,8,12];
moPhong({a:1,x:1,dap:[[1,2],[2,3],[4,5]],oa:v=>M[v]+' phần',ox:v=>v+' phần',chan:(i,t)=>[i,Math.min(M[i],t)],
  ve(i,t){const m=M[i],n=24/m,cot=m<=4?m:m===6?3:4,hang=m/cot,W=300/cot,H=(m<=4?230:210)/hang,o=n>6?3:n>3?2:n>2?3:n;let s='';
    for(let k=0;k<m;k++){const x=25+(k%cot)*W,y=40+Math.floor(k/cot)*H;s+=tO(x+3,y+3,W-6,H-6,k<t?'accent':'',.18,'rx="10"');const R=Math.ceil(n/o),b=Math.min(28,(W-14)/o,(H-12)/R);for(let j=0;j<n;j++)s+=tC(x+W/2+(j%o-(o-1)/2)*b,y+H/2+(Math.floor(j/o)-(R-1)/2)*b,b*.4,k<t?'pen':'muted',k<t?.9:.45)}
    return{svg:s+tT(175,320,`${t}/${m} của 24 quả là ${n*t} quả`),chu:`Chia 24 quả thành ${m} phần bằng nhau: 24 : ${m} = ${n} (quả).<br>${t} phần: ${n} × ${t} = ${n*t}.<br>Viết gọn: 24 × ${tF(t,m)} = <b>${n*t}</b> (quả).`}},
  tt:[[`Tìm ${tF(2,3)} của 24 quả.`,(i,t)=>i===1&&t===2],[`Tìm ${tF(3,4)} của 24 quả.`,(i,t)=>i===2&&t===3],[`Tìm ${tF(5,8)} của 24 quả.`,(i,t)=>i===4&&t===5]]});}
