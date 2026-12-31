/* ΔU = A + Q */
moPhong({a:100,x:50,dap:[[200,100],[50,-150],[100,-100]],oa:v=>simSo(v,0)+' J',ox:v=>simSo(v,0)+' J',
  ve(Q,A){const U=Q+A,py=100+A*.22,Y=270,k=.2,C=(x,v,m,n)=>`<rect x="${x-24}" y="${(v>0?Y-v*k:Y).toFixed(1)}" width="48" height="${Math.max(1,Math.abs(v)*k).toFixed(1)}" style="fill:var(--${m})"/>`+`<text class="n" x="${x}" y="${(v>0?Y-v*k-7:Y+(-v)*k+18).toFixed(1)}" text-anchor="middle" style="fill:var(--${m})">${simSo(v,0)} J</text><text class="n" x="${x}" y="${v>0?Y+18:Y-7}" text-anchor="middle" style="fill:var(--${m})">${n}</text>`;
    let d='';for(let i=0;i<16;i++)d+=`<circle cx="${32+(i*.7549+.2)%1*76}" cy="${(py+14+(i*.5698+.5)%1*(214-py)).toFixed(1)}" r="3.6" fill="var(--accent)"/>`;
    return{svg:`<rect x="22" y="${py.toFixed(1)}" width="96" height="${(240-py).toFixed(1)}" style="fill:var(--accent);opacity:.12"/>`+lT(22,40,22,240,'t')+lT(118,40,118,240,'t')+lT(22,240,118,240,'t')+`<rect x="22" y="${(py-10).toFixed(1)}" width="96" height="10" fill="var(--muted)"/>`+lT(70,py-10,70,py-42,'t')+d
        +(A?lM(94,A>0?py-48:py-14,32,A>0?-90:90,'ok')+`<text class="n" x="102" y="${(py-24).toFixed(1)}" style="fill:var(--ok)">A</text>`:'')+(Q?lM(70,Q>0?286:248,34,Q>0?90:-90,'pen')+`<text class="n" x="80" y="272" style="fill:var(--pen)">Q</text>`:'')
        +lT(140,Y,340,Y,'t')+C(172,Q,'pen','Q')+C(240,A,'ok','A')+C(308,U,'accent','ΔU')
        +lD(396,`ΔU = A + Q = ${simSo(A,0)} + ${Q<0?`(${simSo(Q,0)})`:Q} = ${simSo(U,0)} J`,'ink',16),
      chu:`${Q>0?'Khí nhận nhiệt':Q<0?'Khí truyền nhiệt ra ngoài':'Không trao đổi nhiệt'}, ${A>0?'bị nén nên nhận công':A<0?'nở ra nên thực hiện công':'pit-tông đứng yên nên công bằng 0'}. Nội năng <b>${U>0?'tăng':U<0?'giảm':'không đổi'}</b>.`}},
  tt:[['Làm nội năng tăng 300 J.',(Q,A)=>Q+A===300],['Khí nhận nhiệt mà nội năng vẫn giảm.',(Q,A)=>Q>0&&Q+A<0],['Khí nhận nhiệt mà nội năng không đổi.',(Q,A)=>Q>0&&Q+A===0]]});
