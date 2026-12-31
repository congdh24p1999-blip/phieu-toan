/* đồng vị bền của 10 nguyên tố đầu: [Z] → các số neutron */
{const KH='H He Li Be B C N O F Ne'.split(' '),TEN='hydrogen helium lithium beryllium boron carbon nitrogen oxygen fluorine neon'.split(' '),BEN=[[0,1],[1,2],[3,4],[5],[5,6],[6,7],[7,8],[8,9,10],[10],[10,11,12]];
moPhong({a:6,x:6,dap:[[6,8],[8,9],[1,1]],
  ve(Z,N){const cx=175,cy=165;let s='';const n=Z+N,L=[];for(let i=0;i<n;i++){const r=9.5*Math.sqrt(i+.4),g=i*2.39996;L.push([cx+r*Math.cos(g),cy+r*Math.sin(g)])}
    /* rải proton đều trong hạt nhân */
    let p=0;L.forEach(([x,y],i)=>{const la=Math.round((i+1)*Z/n)>p;if(la)p++;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" style="fill:var(--${la?'pen':'muted'});stroke:var(--surface);stroke-width:1.5"/>`});
    [[Math.min(Z,2),82],[Z-2,130]].forEach(([k,R])=>{if(k<=0)return;s+=`<circle class="l" cx="${cx}" cy="${cy}" r="${R}"/>`;for(let i=0;i<k;i++){const [c,d]=simD(90+360*i/k);s+=`<circle cx="${(cx+R*c).toFixed(1)}" cy="${(cy+R*d).toFixed(1)}" r="6" fill="var(--accent)"/>`}});
    const ben=BEN[Z-1].includes(N);
    return{svg:s+`<text x="292" y="38" text-anchor="end" style="font-size:19px;fill:var(--ink)">${n}</text><text x="292" y="62" text-anchor="end" style="font-size:19px;fill:var(--ink)">${Z}</text><text x="296" y="58" style="font-size:36px;font-weight:700;fill:var(--ink)">${KH[Z-1]}</text>`
        +`<circle cx="20" cy="322" r="7" fill="var(--pen)"/><text x="33" y="327">proton: ${Z}</text><circle cx="130" cy="322" r="7" fill="var(--muted)"/><text x="143" y="327">neutron: ${N}</text><circle cx="248" cy="322" r="6" fill="var(--accent)"/><text x="260" y="327">electron: ${Z}</text>`
        +lD(362,`Số khối A = ${Z} + ${N} = ${n}`,'ink',16)+lD(388,`Khối lượng ≈ ${n} amu`,'ink',16)+lD(414,ben?'Đồng vị bền trong tự nhiên':'Không phải đồng vị bền',ben?'ok':'pen',15),
      chu:`Nguyên tử <b>${TEN[Z-1]}</b>. Đổi số neutron thì vẫn là nguyên tố này, chỉ thành đồng vị khác; đổi số proton thì thành nguyên tố khác.`}},
  tt:[['Dựng đồng vị carbon có số khối 14.',(Z,N)=>Z===6&&N===8],['Dựng nguyên tử có 8 electron và số khối 17.',(Z,N)=>Z===8&&N===9],['Dựng đồng vị của hydrogen có số khối 2.',(Z,N)=>Z===1&&N===1]]});}
