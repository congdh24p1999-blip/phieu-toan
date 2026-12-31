/* Lưới 100 ô: số thập phân (stp) hoặc tỉ số phần trăm (pt) */
{const PT=BIEN==='pt';
moPhong({a:3,x:4,dap:PT?[[2,5],[5,0],[0,7]]:[[4,7],[0,6],[5,0]],oa:v=>v+' cột',ox:v=>v+' ô',
  ve(c,o){const n=c*10+o,z=30,x0=25,y0=40;let s='';for(let i=0;i<100;i++)s+=tO(x0+Math.floor(i/10)*z,y0+(i%10)*z,z,z,i<c*10?'accent':i<n?'pen':'',i<c*10?.5:.6);
    return{svg:s+tT(175,24,`Tô ${n} trong 100 ô`)+tT(175,372,PT?`${n}%`:tN(n/100,2),'n','style="font-size:26px"'),
      chu:PT?`${tF(n,100)} = <b>${n}%</b>, viết dưới dạng số thập phân là ${tN(n/100,2)}.<br>Còn lại ${100-n}% chưa tô.`:`${c} cột là ${c} phần mười, ${o} ô là ${o} phần trăm.<br>${tF(n,100)} = <b>${tN(n/100,2)}</b>${o===0&&c?`, cũng bằng ${tF(c,10)}`:''}.`}},
  tt:PT?[[`Tô ${tF(1,4)} số ô. Đó là bao nhiêu phần trăm?`,(c,o)=>c===2&&o===5],['Tô 50% số ô.',(c,o)=>c===5&&o===0],['Tô 7% số ô. Viết dưới dạng số thập phân là số nào?',(c,o)=>c===0&&o===7]]
    :[['Tạo số 0,47.',(c,o)=>c===4&&o===7],['Tạo số 0,06.',(c,o)=>c===0&&o===6],['Tạo số bằng 0,5.',(c,o)=>c===5&&o===0]]});}
