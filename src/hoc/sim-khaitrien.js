/* Hình nón và hình khai triển: bán kính đáy r, đường sinh l */
{
const g=(r,l)=>360*r/l;
moPhong({a:3,x:10,dap:[[5,10],[2,8],[4,10]],oa:v=>simSo(v)+' cm',ox:v=>simSo(v)+' cm',
  ve(r,l){const U=13,h=Math.sqrt(l*l-r*r),cx=175,d=175,rx=r*U,ry=rx*.28,n=g(r,l),qx=175,L=l*14.25,qy=228+(n>180?-L*Math.cos(n/2*Math.PI/180):0),a1=270-n/2,a2=270+n/2,p1=simD(a1),p2=simD(a2);
    const qt=n>=359?'':`<path d="M${qx} ${qy}L${qx+L*p1[0]} ${qy+L*p1[1]}A${L} ${L} 0 ${n>180?1:0} 0 ${qx+L*p2[0]} ${qy+L*p2[1]}Z" class="c" style="fill:var(--accent-soft)"/><path d="${simCung(qx,qy,L,a1,a2)}" class="p" style="stroke-width:5"/>`;
    return{svg:`<path d="M${cx-rx} ${d}L${cx} ${d-h*U}L${cx+rx} ${d}" class="c" style="fill:var(--accent-soft)"/><ellipse cx="${cx}" cy="${d}" rx="${rx}" ry="${ry}" class="p" style="fill:var(--surface)"/><path d="M${cx} ${d-h*U}V${d}H${cx+rx}" class="t" style="stroke-dasharray:5 4"/><text class="n" x="${cx+rx/2}" y="${d-5}" text-anchor="middle">r</text><text class="n" x="${cx-rx/2-14}" y="${d-h*U/2}" text-anchor="middle">l</text><text x="10" y="22">Hình nón</text><text x="10" y="220">Mặt xung quanh trải phẳng</text>${qt}`,
      chu:`Cung của hình quạt (đỏ) dài bằng chu vi đáy: 2π · ${simSo(r)} = ${simSo(2*r)}π cm.<br>Góc của hình quạt: ${simSo(r)} : ${simSo(l)} · 360° ${Number.isInteger(n*10)?'=':'≈'} <b>${simSo(n)}°</b>.<br>S<sub>xq</sub> = π<i>rl</i> = <b>${simSo(r*l,2)}π</b> cm².`}},
  tt:[['Kéo để mặt xung quanh trải ra là nửa hình tròn.',(r,l)=>g(r,l)===180],['Kéo để hình quạt có góc 90°.',(r,l)=>g(r,l)===90],['Kéo để diện tích xung quanh bằng 40π cm².',(r,l)=>r*l===40]]});
}
