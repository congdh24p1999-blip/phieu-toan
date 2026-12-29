/* Đồ thị y = A sin(bx): biên độ và chu kì */
{
const ox=20,oy=200,ux=310/(4*Math.PI),uy=45,mau={'0.5':'4π','1':'2π','1.5':'4π/3','2':'π','2.5':'4π/5','3':'2π/3'};
moPhong({a:1,x:1,dap:[[3,1],[1,2],[2,0.5]],oa:v=>simSo(v),ox:v=>simSo(v),
  ve(A,b){let d='',e='';for(let i=0;i<=240;i++){const x=4*Math.PI*i/240;d+=(i?'L':'M')+(ox+x*ux).toFixed(1)+' '+(oy-A*Math.sin(b*x)*uy).toFixed(1);e+=(i?'L':'M')+(ox+x*ux).toFixed(1)+' '+(oy-Math.sin(x)*uy).toFixed(1)}
    const T=2*Math.PI/b,xt=ox+T*ux,Aa=simSo(A),hs=A===1?'':Aa;
    return{svg:`${[-3,-2,-1,1,2,3].map(i=>`<path class="l" d="M${ox} ${oy-i*uy}H334"/><text x="${ox-4}" y="${oy-i*uy+4}" text-anchor="end">${i<0?'−'+-i:i}</text>`).join('')}${[1,2,3,4].map(i=>`<path class="l" d="M${(ox+i*Math.PI*ux).toFixed(1)} ${oy-5}v10"/><text x="${(ox+i*Math.PI*ux).toFixed(1)}" y="354" text-anchor="middle">${i===1?'':i}π</text>`).join('')}<path class="t" d="M${ox} ${oy}H342M${ox} ${oy+150}V${oy-150}"/>
<path d="${e}" fill="none" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/><rect x="${ox}" y="${oy-A*uy}" width="${(T*ux).toFixed(1)}" height="${2*A*uy}" fill="var(--accent-soft)" opacity=".5"/><path class="c" d="${d}"/>
<path class="d" d="M${ox} 372H${xt.toFixed(1)}M${ox} 365v14M${xt.toFixed(1)} 365v14"/><text x="${((ox+xt)/2).toFixed(1)}" y="396" text-anchor="middle" style="fill:var(--ok);font-weight:700;font-size:15px">chu kì ${mau[b]}</text><text x="334" y="424" text-anchor="end">nét đứt: y = sin x</text>`,
      chu:`<i>y</i> = ${hs}${hs?' ':''}sin ${b===1?'':simSo(b)}<i>x</i><br>Tập giá trị: <b>[−${Aa}; ${Aa}]</b>.<br>Chu kì: 2π : ${simSo(b)} = <b>${mau[b]}</b>${mau[b].includes('/')?` ≈ ${simSo(T,2)}`:''}.`}},
  tt:[['Tạo hàm số có giá trị lớn nhất bằng 3.',A=>A===3],['Tạo hàm số có chu kì π.',(A,b)=>b===2],['Tạo hàm số có tập giá trị [−2; 2] và chu kì 4π.',(A,b)=>A===2&&b===.5]]});
}
