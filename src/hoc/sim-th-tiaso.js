/* Số liền trước, số liền sau trên tia số trong phạm vi 100 */
moPhong({a:3,x:5,dap:[[6,0],[9,9],[1,0]],oa:v=>v,ox:v=>v,chan:(a,b)=>a+b?[a,b]:[0,1],
  ve(a,b){const n=a*10+b,lo=Math.max(0,Math.min(92,n-4)),X=k=>30+(k-lo)*36;let s=tL(12,170,338,170,'c')+`<path d="M338 164L348 170L338 176Z" fill="var(--accent)"/>`;
    for(let k=lo;k<=lo+8;k++)s+=tL(X(k),162,X(k),178,'c')+tT(X(k),202,k,Math.abs(k-n)<2?'n':'',Math.abs(k-n)<2?'style="font-size:19px"':'');
    s+=tC(X(n-1),170,8,'ok',.9)+tC(X(n),170,10,'accent',1)+tC(X(n+1),170,8,'pen',.9)+tT(X(n),142,n,'n','style="font-size:26px"');
    return{svg:s+tT(175,300,`${n-1}; ${n}; ${n+1}`,'n','style="font-size:30px"'),chu:`Số liền trước của ${n} là <b>${n-1}</b> (chấm xanh, bên trái): ${n} − 1 = ${n-1}.<br>Số liền sau của ${n} là <b>${n+1}</b> (chấm đỏ, bên phải): ${n} + 1 = ${n+1}.`}},
  tt:[['Tìm số có số liền trước là 59.',(a,b)=>a===6&&b===0],['Tìm số có số liền sau là 100.',(a,b)=>a===9&&b===9],['Tìm số bé nhất có hai chữ số.',(a,b)=>a===1&&b===0]]});
