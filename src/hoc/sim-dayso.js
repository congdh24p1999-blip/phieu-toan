/* Dãy số có giới hạn: u_n = 2 + 3/n (hoặc đan dấu), dải 2 ± ε, tìm từ số hạng nào thì nằm gọn trong dải */
{
const ox=34,oy=330,ux=10,uy=52,L=2,u=n=>L+3*(n%2?-1:1)/n;
moPhong({a:1,x:2,dap:[[1,4],[0.5,7],[0.2,16]],oa:v=>simSo(v),ox:v=>String(v),
  ve(e,N){const c=n=>[ox+n*ux,oy-u(n)*uy],ng=[];for(let n=N;n<=30;n++)if(Math.abs(u(n)-L)>=e-1e-9)ng.push(n);const n0=Math.floor(3/e+1e-9)+1;
    return{svg:`<rect x="${ox}" y="${(oy-(L+e)*uy).toFixed(1)}" width="305" height="${(2*e*uy).toFixed(1)}" fill="var(--accent-soft)"/><path class="t" d="M${ox} ${oy}H342M${ox} ${oy+62}V50"/><path class="c" style="stroke-width:2" d="M${ox} ${oy-L*uy}H340"/><text x="${ox-6}" y="${oy-L*uy+4}" text-anchor="end">2</text><text x="336" y="${(oy-(L+e)*uy-5).toFixed(1)}" text-anchor="end">2 + ε</text><text x="336" y="${(oy-(L-e)*uy+15).toFixed(1)}" text-anchor="end">2 − ε</text>
${Array.from({length:30},(_,i)=>i+1).map(n=>{const [x,y]=c(n),tr=Math.abs(u(n)-L)<e-1e-9;return`<circle cx="${x}" cy="${y.toFixed(1)}" r="${n<N?3:4}" fill="${tr?'var(--ok)':'var(--pen)'}" opacity="${n<N?.35:1}"/>`}).join('')}<path class="p" style="stroke-width:1.5" stroke-dasharray="5 4" d="M${ox+N*ux-5} ${oy}V70"/><text x="${ox+N*ux-2}" y="64">từ n = ${N}</text>${[1,10,20,30].map(n=>`<text x="${ox+n*ux}" y="${oy+18}" text-anchor="middle">${n}</text>`).join('')}<text x="18" y="418" style="font-size:15px">uₙ = 2 + 3 · (−1)ⁿ : n</text>`,
      chu:`Dải màu gồm các số cách 2 ít hơn ε = ${simSo(e)}.<br>${ng.length?`Từ n = ${N} trở đi vẫn còn số hạng nằm ngoài dải (n = ${ng.slice(0,4).join(', ')}${ng.length>4?', …':''}).`:`Từ n = ${N} trở đi, <b>mọi số hạng đều nằm trong dải</b>.`}<br>Dải hẹp đến đâu cũng tìm được n như vậy nên lim uₙ = 2.${ng.length?'':N===n0?' Đây là n nhỏ nhất làm được.':''}`}},
  tt:[['Với ε = 1, tìm n nhỏ nhất để từ đó mọi số hạng nằm trong dải.',(e,N)=>e===1&&N===4],['Thu ε còn 0,5 rồi tìm lại n nhỏ nhất.',(e,N)=>e===.5&&N===7],['Thu ε còn 0,2. n nhỏ nhất bằng bao nhiêu?',(e,N)=>e===.2&&N===16]]});
}
