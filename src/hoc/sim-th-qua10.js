/* Cộng, trừ qua 10 bằng khung 10 ô. BIEN cong, tru */
{const K=BIEN==='cong',O=(t,i)=>[45+(i%5)*52+26,(t?210:40)+Math.floor(i/5)*52+26],khung=t=>Array.from({length:10},(_,i)=>tO(O(t,i)[0]-26,O(t,i)[1]-26,52,52,'')).join('');
moPhong({a:K?9:13,x:4,dap:K?[[9,5],[8,6],[7,7]]:[[13,5],[15,8],[12,9]],oa:v=>v,ox:v=>v,
  ve(a,b){let s=khung(0)+khung(1),chu,kq;
    if(K){kq=a+b;for(let i=0;i<a+b;i++)s+=tC(...O(i>9,i%10),19,i<a?'accent':'pen',.85);const t=10-a;
      chu=kq>10?`Tách ${b} = ${t} + ${b-t} để ${a} đủ 10.<br>${a} + ${t} = 10<br>10 + ${b-t} = <b>${kq}</b>`:`Khung trên ${kq===10?'vừa đủ 10':'chưa đầy'}.<br>${a} + ${b} = <b>${kq}</b>`}
    else{kq=a-b;const t=a-10;for(let i=0;i<a;i++){const [x,y]=O(i>9,i%10),bo=i>=a-b;s+=tC(x,y,19,bo?'pen':'accent',bo?.35:.85)+(bo?tL(x-15,y+15,x+15,y-15,'p'):'')}
      chu=b>t?`Tách ${b} = ${t} + ${b-t}. Bớt ${t} ở khung dưới trước cho còn 10.<br>${a} − ${t} = 10<br>10 − ${b-t} = <b>${kq}</b>`:`Khung dưới đủ để bớt ${b}.<br>${a} − ${b} = <b>${kq}</b>`}
    return{svg:s+tT(175,362,`${a} ${K?'+':'−'} ${b} = ${kq}`,'n','style="font-size:30px"'),chu}},
  tt:(K?[[9,5],[8,6],[7,7]]:[[13,5],[15,8],[12,9]]).map(([p,q])=>[`Tính ${p} ${K?'+':'−'} ${q}.`,(a,b)=>a===p&&b===q])});}
