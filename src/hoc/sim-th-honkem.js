/* Hai hàng chấm tròn xếp thẳng nhau. BIEN hieu: hơn kém nhau mấy (lớp 2); ss: dấu >, <, = (lớp 1) */
{const K=BIEN==='ss';
moPhong({a:K?5:7,x:K?3:5,dap:K?[[7,4],[3,8],[6,6]]:[[9,5],[4,7],[6,6]],oa:v=>v,ox:v=>v,
  ve(a,b){const d=Math.abs(a-b),m=Math.min(a,b),X=i=>30+i*32;let s='';for(let i=0;i<m;i++)s+=tL(X(i),90,X(i),150,'c','style="stroke-width:1.6;stroke-dasharray:4 4"');
    for(let i=0;i<a;i++)s+=tC(X(i),75,13,i<m?'accent':'pen',.85);for(let i=0;i<b;i++)s+=tC(X(i),165,13,i<m?'ok':'pen',.85);
    if(d)s+=`<rect x="${X(m)-16}" y="${a>b?59:149}" width="${d*32}" height="32" rx="10" fill="none" stroke="var(--pen)" stroke-width="2"/>`;
    const D=a>b?'>':a<b?'&lt;':'=';
    return{svg:s+tT(175,275,K?`${a} ${D} ${b}`:d?`${Math.max(a,b)} − ${m} = ${d}`:`${a} = ${b}`,'n','style="font-size:34px"'),
      chu:'Nối mỗi chấm hàng trên với một chấm hàng dưới.<br>'+(d?`Hàng ${a>b?'trên':'dưới'} còn thừa ${d} chấm (đỏ).<br>`+(K?`Hàng trên ${a>b?'nhiều':'ít'} hơn hàng dưới: <b>${a} ${D} ${b}</b>, đọc là ${a} ${a>b?'lớn':'bé'} hơn ${b}.`:`<b>${Math.max(a,b)} hơn ${m} là ${d}</b>, ${m} kém ${Math.max(a,b)} là ${d}.`):`Không hàng nào thừa: hai hàng bằng nhau, <b>${a} = ${b}</b>.`)}},
  tt:K?[['Xếp hai hàng để có 7 > 4.',(a,b)=>a===7&&b===4],['Xếp hai hàng để có 3 &lt; 8.',(a,b)=>a===3&&b===8],['Xếp hai hàng để có 6 = 6.',(a,b)=>a===6&&b===6]]
    :[['Làm cho hàng trên hơn hàng dưới 4 chấm.',(a,b)=>a-b===4],['Làm cho hàng trên kém hàng dưới 3 chấm.',(a,b)=>b-a===3],['Làm cho hai hàng bằng nhau.',(a,b)=>a===b]]});}
