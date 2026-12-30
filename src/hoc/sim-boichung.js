/* Bội chung nhỏ nhất: hai con ếch nhảy đều từ số 0, gặp nhau lần đầu ở BCNN */
{
const u=(a,b)=>b?u(b,a%b):a;
moPhong({a:4,x:6,dap:[[6,8],[5,7],[4,12]],
  ve(a,b){const M=a*b/u(a,b),N=M<=24?2*M:M,X=v=>24+v*302/N,y=205;
    const nhay=(k,s,l)=>{let d='';for(let i=0;i<N/k-1e-9;i++){const r=k*302/N/2,h=Math.min(78,r*1.1+14)*s;d+=`<path class="${l}" style="stroke-width:2.2" d="M${X(i*k).toFixed(1)} ${y}Q${X((i+.5)*k).toFixed(1)} ${(y-2*h).toFixed(1)} ${X((i+1)*k).toFixed(1)} ${y}"/>`}return d};
    let g='';for(let i=0;i<=N;i++)if(i%a===0||i%b===0)g+=`<path class="t" d="M${X(i).toFixed(1)} ${y-5}V${y+5}"/>`;
    const so=k=>[0,1,2,3,4].map(i=>i*k).join('; ')+'; …';
    return{svg:`<path class="t" d="M14 ${y}H340"/>${g}${nhay(a,1,'c')}${nhay(b,-1,'p')}`+[...Array(N/M)].map((_,i)=>simCham(X((i+1)*M),y,(i+1)*M,'var(--ok)',i===N/M-1?-4:0,-88)+`<path class="d" style="stroke-width:1.6" stroke-dasharray="4 4" d="M${X((i+1)*M).toFixed(1)} ${y-84}V${y}"/>`).join('')+`<text class="n" x="24" y="${y+26}" text-anchor="middle">0</text><text x="24" y="40" style="fill:var(--accent)">Ếch ở trên: mỗi bước ${a}</text><text x="24" y="390" style="fill:var(--pen)">Ếch ở dưới: mỗi bước ${b}</text>`,
      chu:`Bội của ${a}: ${so(a)}<br>Bội của ${b}: ${so(b)}<br>Gặp nhau lần đầu ở số <b>${M}</b>: BCNN(${a}, ${b}) = ${M}.<br>Tích ${a} · ${b} = ${a*b}, ${M===a*b?'bằng BCNN':'lớn hơn BCNN'}.`}},
  tt:[['Tìm hai bước nhảy khác nhau, không bước nào bằng 24, để gặp nhau lần đầu ở số 24.',(a,b)=>a!==b&&a*b/u(a,b)===24],['Tìm hai bước nhảy có BCNN bằng đúng tích của chúng.',(a,b)=>u(a,b)===1],['Tìm hai bước nhảy khác nhau mà BCNN bằng số lớn hơn.',(a,b)=>a!==b&&a*b/u(a,b)===Math.max(a,b)]]});
}
