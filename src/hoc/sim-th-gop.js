/* Phạm vi 10 (lớp 1). BIEN may: mấy và mấy; cong: gộp lại; tru: bớt đi */
{const K=BIEN,R=K==='may'?[[10,4],[7,2],[8,4]]:K==='cong'?[[4,3],[5,5],[6,0]]:[[7,2],[10,4],[6,6]];
moPhong({a:K==='may'?6:K==='cong'?3:8,x:K==='may'?1:K==='cong'?2:3,dap:R,oa:v=>v,ox:v=>v,chan:(a,b)=>[a,Math.min(b,K==='cong'?10-a:a)],
  ve(a,b){const n=K==='cong'?a+b:a,k=K==='may'?b:K==='cong'?a:a-b,X=i=>63+(i%5)*56,Y=i=>60+Math.floor(i/5)*64;let s='',t,chu;
    for(let i=0;i<n;i++){const bot=K==='tru'&&i>=k;s+=tC(X(i),Y(i),22,i<k?'accent':'pen',bot?.3:.85)+(bot?tL(X(i)-17,Y(i)+17,X(i)+17,Y(i)-17,'p'):'')}
    if(K==='may'){s+=`<path d="M175 206L115 268M175 206L235 268" stroke="var(--ink)" stroke-width="2.4"/>`+[[175,200,a,'ink'],[115,275,k,'accent'],[235,275,a-k,'pen']].map(([x,y,v,m])=>`<circle cx="${x}" cy="${y}" r="25" fill="var(--surface)" stroke="var(--${m})" stroke-width="3"/>`+tT(x,y+9,v,'n','style="font-size:25px"')).join('');t='';chu=`${a} gồm <b>${k} và ${a-k}</b>.<br>${a} cũng gồm ${a-k} và ${k}.`}
    else if(K==='cong'){t=`${a} + ${b} = ${n}`;chu=`Có ${a} chấm, thêm ${b} chấm đỏ. Đếm tất cả: ${n}.<br><b>${t}</b>, và ${b} + ${a} = ${n}.${b&&a?'':'<br>Cộng với 0 thì số đó không đổi.'}`}
    else{t=`${a} − ${b} = ${k}`;chu=`Có ${a} chấm, bớt ${b} chấm (gạch chéo). Còn lại ${k}.<br><b>${t}</b>.${b===0?'<br>Bớt 0 thì vẫn còn nguyên.':k===0?'<br>Bớt hết thì còn 0.':''}`}
    return{svg:s+(t?tT(175,270,t,'n','style="font-size:36px"'):''),chu}},
  tt:K==='may'?[['Tách 10 thành 4 và 6.',(a,b)=>a===10&&(b===4||b===6)],['Tách 7 thành 2 và 5.',(a,b)=>a===7&&(b===2||b===5)],['Tách 8 thành hai phần bằng nhau.',(a,b)=>a===8&&b===4]]:R.map(([p,q])=>[`Tính ${p} ${K==='cong'?'+':'−'} ${q}.`,(a,b)=>a===p&&b===q])});}
