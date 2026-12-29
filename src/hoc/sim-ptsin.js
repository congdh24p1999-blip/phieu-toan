/* Đếm nghiệm của sin x = m trên đoạn [0; nπ] bằng giao điểm */
{
const ox=22,oy=190,ux=308/(4*Math.PI),uy=95;
const ng=(m,n)=>{if(Math.abs(m)>1)return[];const a=Math.asin(m),o=[];for(let k=-1;k<4;k++)for(const b of [a,Math.PI-a]){const x=b+2*Math.PI*k;if(x>-1e-9&&x<n*Math.PI+1e-9&&!o.some(z=>Math.abs(z-x)<1e-6))o.push(Math.max(0,x))}return o.sort((p,q)=>p-q)};
moPhong({a:0.25,x:2,dap:[[1.25,2],[1,2],[0.5,4],[0,2]],oa:v=>simSo(v,2),ox:v=>(v===1?'':v)+'π',
  ve(m,n){let d='';for(let i=0;i<=240;i++){const x=4*Math.PI*i/240;d+=(i?'L':'M')+(ox+x*ux).toFixed(1)+' '+(oy-Math.sin(x)*uy).toFixed(1)}
    const L=ng(m,n),y=oy-m*uy,xe=ox+n*Math.PI*ux;
    return{svg:`<rect x="${ox}" y="${oy-140}" width="${(xe-ox).toFixed(1)}" height="280" fill="var(--accent-soft)" opacity=".55"/><path class="l" d="M${ox} ${oy-uy}H334M${ox} ${oy+uy}H334"/><path class="t" d="M${ox} ${oy}H342M${ox} ${oy+145}V${oy-145}"/><text x="${ox-5}" y="${oy-uy+4}" text-anchor="end">1</text><text x="${ox-3}" y="${oy+uy+4}" text-anchor="end">−1</text>${[1,2,3,4].map(i=>`<text x="${(ox+i*Math.PI*ux).toFixed(1)}" y="354" text-anchor="middle">${i===1?'':i}π</text>`).join('')}
<path class="c" d="${d}"/><path class="p" d="M${ox} ${y.toFixed(1)}H338"/><text x="334" y="${(y-8).toFixed(1)}" text-anchor="end" style="fill:var(--pen);font-weight:700;font-size:15px">y = ${simSo(m,2)}</text>${L.map(x=>`<path class="l" d="M${(ox+x*ux).toFixed(1)} ${y.toFixed(1)}V${oy}" stroke-dasharray="4 3"/><circle cx="${(ox+x*ux).toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="var(--ok)"/>`).join('')}
<text x="18" y="376" style="font-size:15px">Đoạn đang xét: [0; ${n===1?'':n}π]</text><text x="18" y="402" style="fill:var(--ok);font-weight:700;font-size:16px">${L.length?L.length+' nghiệm':'không có nghiệm'}</text>`,
      chu:`Phương trình sin <i>x</i> = ${simSo(m,2)} trên đoạn [0; ${n===1?'':n}π]: <b>${L.length} nghiệm</b>.<br>${Math.abs(m)>1?'|m| &gt; 1: đường thẳng không cắt đồ thị, phương trình vô nghiệm.':L.length?`x ≈ ${L.map(v=>simSo(v,2)).join('; ')}.`:'Đồ thị cắt đường thẳng nhưng ở ngoài đoạn đang xét.'}<br>${Math.abs(m)===1?'Đường thẳng chạm đúng đỉnh sóng nên mỗi chu kì chỉ có một nghiệm.':Math.abs(m)<1?'Mỗi chu kì 2π có hai nghiệm.':''}`}},
  tt:[['Tìm giá trị m để phương trình vô nghiệm.',m=>Math.abs(m)>1],['Tìm m để trên đoạn [0; 2π] chỉ có đúng 1 nghiệm.',(m,n)=>n===2&&ng(m,n).length===1],['Tạo trường hợp có 4 nghiệm trên đoạn [0; 4π].',(m,n)=>n===4&&ng(m,n).length===4],['Tìm m để trên đoạn [0; 2π] có 3 nghiệm.',(m,n)=>n===2&&ng(m,n).length===3]]});
}
