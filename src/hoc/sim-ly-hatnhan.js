/* Hạt nhân Z proton, N neutron; BEN: số neutron của các đồng vị bền */
moPhong({a:2,x:1,dap:[[6,8],[2,2],[8,10]],
  ve(Z,N){const TEN=['','hydrogen','helium','lithium','beryllium','boron','carbon','nitrogen','oxygen','fluorine','neon'],K=['','H','He','Li','Be','B','C','N','O','F','Ne'],BEN=[[],[0,1],[1,2],[3,4],[5],[5,6],[6,7],[7,8],[8,9,10],[10],[10,11,12]],A=Z+N,ben=BEN[Z].includes(N),R=1.2*Math.cbrt(A);let s='';const O=[];
    for(let i=0;i<A;i++){const r=A<2?0:16*Math.sqrt(i+.35),g=i*2.39996;O.push([175+r*Math.cos(g),130+r*Math.sin(g),r])}
    /* xen kẽ proton, neutron cho đều */
    let p=0;O.forEach(([x,y],i)=>{const la=Math.round((i+1)*Z/A)>p;if(la)p++;s=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14.5" style="fill:var(--${la?'pen':'accent'});stroke:var(--surface);stroke-width:1.5"/><text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" text-anchor="middle" style="fill:var(--surface);font-weight:700">${la?'p':'n'}</text>`+s});
    return{svg:s+`<text x="40" y="282" style="fill:var(--ink);font-size:44px;font-weight:700">${K[Z]}</text><text x="34" y="256" text-anchor="end" style="font-size:20px;fill:var(--ok);font-weight:700">${A}</text><text x="34" y="288" text-anchor="end" style="font-size:20px;fill:var(--pen);font-weight:700">${Z}</text>`
        +`<text x="130" y="262" style="font-size:17px;fill:var(--ink);font-weight:700">${TEN[Z]}-${A}</text><text x="130" y="284" style="fill:var(--${ben?'ok':'muted'});font-weight:700">${ben?'đồng vị bền':'không bền hoặc không tồn tại'}</text>`
        +lD(330,`Số khối A = Z + N = ${Z} + ${N} = ${A}`,'ok',16)+lD(356,`Điện tích hạt nhân: +${Z===1?'':Z}e`,'pen',16)+lD(382,`Bán kính ≈ ${simSo(R)} · 10⁻¹⁵ m`,'ink',16),
      chu:`Đổi số <b>proton</b> thì sang nguyên tố khác. Đổi số <b>neutron</b> thì vẫn là ${TEN[Z]}, chỉ là đồng vị khác.`}},
  tt:[['Tạo hạt nhân carbon-14.',(Z,N)=>Z===6&&N===8],['Tạo hạt α (helium-4).',(Z,N)=>Z===2&&N===2],['Tạo đồng vị oxygen có số khối 18.',(Z,N)=>Z===8&&N===10]]});
